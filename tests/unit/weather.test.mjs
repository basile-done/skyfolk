// Pure sky logic: feels-like, wind units, bands + hysteresis, phases,
// condition families, colour mixing, sky() and layersFor().
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, hass, paint } from "./env.mjs";

const { SF } = T;
const near = (a, b, eps = 1e-3) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

describe("feels-like (Steadman apparent temperature, BOM form)", () => {
  test("reference values (computed independently)", () => {
    near(SF.feelsLike(20, 50, 0), 19.8482);
    near(SF.feelsLike(30, 70, 2), 34.3683);
    near(SF.feelsLike(-5, 80, 5), -11.3879);
    near(SF.feelsLike(35, 30, 6 / 3.6), 35.379);
  });
  test("missing humidity counts as 50 %, missing wind as calm", () => {
    near(SF.feelsLike(0, NaN, NaN), -2.9927);
    assert.equal(SF.feelsLike(12, undefined, 3), SF.feelsLike(12, 50, 3));
    assert.equal(SF.feelsLike(12, 70, undefined), SF.feelsLike(12, 70, 0));
  });
  test("non-finite temperature passes through", () => {
    assert.ok(Number.isNaN(SF.feelsLike(NaN, 50, 1)));
    assert.equal(SF.feelsLike(Infinity, 50, 1), Infinity);
  });
  test("more wind feels colder, more humidity feels warmer", () => {
    assert.ok(SF.feelsLike(10, 60, 8) < SF.feelsLike(10, 60, 2));
    assert.ok(SF.feelsLike(28, 90, 1) > SF.feelsLike(28, 40, 1));
  });
});

describe("wind speed units → m/s", () => {
  test("every unit", () => {
    near(SF.windMs(36, "km/h"), 10);
    near(SF.windMs(10, "m/s"), 10);
    near(SF.windMs(10, "mph"), 4.4704);
    near(SF.windMs(10, "MPH"), 4.4704);
    near(SF.windMs(10, "kn"), 5.14444);
    near(SF.windMs(10, "knots"), 5.14444);
    near(SF.windMs(10, "ft/s"), 3.048);
  });
  test("default and unknown units are km/h; numbers in strings parse; junk is NaN", () => {
    near(SF.windMs(18), 5);
    near(SF.windMs(18, "furlongs"), 5);
    near(SF.windMs("18", "km/h"), 5);
    assert.ok(Number.isNaN(SF.windMs("calm", "km/h")));
    assert.ok(Number.isNaN(SF.windMs(undefined)));
  });
});

describe("temperature bands", () => {
  const D = SF.BANDS_DEFAULT, ORDER = SF.ORDER;
  test("default bounds are inclusive upper bounds", () => {
    assert.deepEqual(D, { freezing: 0, cold: 8, cool: 16, mild: 24, warm: 30 });
    const want = [[-40, "freezing"], [0, "freezing"], [0.01, "cold"], [8, "cold"], [8.01, "cool"], [16, "cool"], [16.01, "mild"], [24, "mild"], [24.01, "warm"], [30, "warm"], [30.01, "hot"], [55, "hot"]];
    for (const [t, b] of want) assert.equal(SF.band(t), b, `band(${t})`);
  });
  test("custom bounds override only the keys given", () => {
    assert.equal(SF.band(12, { freezing: -10, cold: 0, cool: 5, mild: 10, warm: 15 }), "warm");
    assert.equal(SF.band(22, { mild: 18, warm: 20 }), "hot");
    assert.equal(SF.band(7, { warm: 20 }), "cold");
    assert.equal(SF.band(3, {}), "cold");
    assert.equal(SF.band(3, null), "cold");
  });
  test("bounds are checked in order, so unordered bounds hide a band (documented quirk)", () => {
    // warm: 20 below the default mild: 24 -> 20..24 stays mild, above 24 is hot, warm never shows
    assert.equal(SF.band(22, { warm: 20 }), "mild");
    assert.equal(SF.band(25, { warm: 20 }), "hot");
  });
  test("0.5 °C hysteresis at every default boundary", () => {
    for (let i = 0; i < 5; i++) {
      const b = D[ORDER[i]], lo = ORDER[i], hi = ORDER[i + 1];
      // inside (b - 0.5, b + 0.5]: keep the current band if it is one of the two
      assert.equal(SF.bandStable(b + 0.5, null, lo), lo, `${lo}/${hi} keeps ${lo} at +0.5`);
      assert.equal(SF.bandStable(b - 0.49, null, hi), hi, `${lo}/${hi} keeps ${hi} at -0.49`);
      assert.equal(SF.bandStable(b, null, hi), hi);
      assert.equal(SF.bandStable(b, null, lo), lo);
      // just outside: switch
      assert.equal(SF.bandStable(b + 0.51, null, lo), hi, `${lo}→${hi} past +0.5`);
      assert.equal(SF.bandStable(b - 0.5, null, hi), lo, `${hi}→${lo} at -0.5`);
      // no (or an unrelated) current band: the plain band
      assert.equal(SF.bandStable(b, null, null), lo);
      assert.equal(SF.bandStable(b + 0.1, null, null), hi);
      const other = ORDER[(i + 3) % 6];
      if (other !== lo && other !== hi) assert.equal(SF.bandStable(b + 0.1, null, other), hi);
    }
  });
  test("hysteresis follows custom bounds", () => {
    const bounds = { cool: 20 };
    assert.equal(SF.bandStable(20.4, bounds, "cool"), "cool");
    assert.equal(SF.bandStable(20.6, bounds, "cool"), "mild");
    assert.equal(SF.bandStable(16.2, bounds, "cool"), "cool"); // 16 is no longer a boundary
  });
  test("a card keeps its band across small changes (hysteresis through set hass)", () => {
    const el = card({ feels_like: false });
    el.hass = hass("sunny", { temperature: 7 });
    assert.equal(el._sc.band, "cold");
    el.hass = hass("sunny", { temperature: 8.4 });
    assert.equal(el._sc.band, "cold", "still cold within 0.5 °C above the bound");
    el.hass = hass("sunny", { temperature: 8.6 });
    assert.equal(el._sc.band, "cool");
    el.hass = hass("sunny", { temperature: 7.6 });
    assert.equal(el._sc.band, "cool", "still cool within 0.5 °C below the bound");
    el.hass = hass("sunny", { temperature: 7.5 });
    assert.equal(el._sc.band, "cold");
  });
});

describe("time of day from sun.sun", () => {
  const sun = (elevation, rising, state = "above_horizon") => ({ state, attributes: { elevation, rising } });
  test("every threshold, rising and setting", () => {
    const cases = [[-6.01, true, "night"], [-6.01, false, "night"], [-6, true, "dawn"], [-6, false, "dusk"], [0, true, "dawn"], [7.99, true, "dawn"],
      [7.99, false, "dusk"], [8, true, "morning"], [8, false, "afternoon"], [60, true, "morning"], [60, false, "afternoon"], [-30, false, "night"]];
    for (const [el, r, want] of cases) assert.equal(SF.phase(sun(el, r)), want, `elevation ${el} rising ${r}`);
  });
  test("missing data", () => {
    assert.equal(SF.phase(null), "afternoon");
    assert.equal(SF.phase(undefined), "afternoon");
    assert.equal(SF.phase({ state: "below_horizon", attributes: {} }), "night");
    assert.equal(SF.phase({ state: "above_horizon" }), "afternoon");
    assert.equal(SF.phase({ state: "above_horizon", attributes: { elevation: "3", rising: true } }), "dawn", "numeric strings parse");
  });
  test("no sun entity: clear-night means night, anything else afternoon (through the card)", () => {
    assert.equal(card({}, hass("clear-night", { temperature: 10 }))._sc.phase, "night");
    assert.equal(card({}, hass("sunny", { temperature: 10 }))._sc.phase, "afternoon");
  });
});

describe("condition → family", () => {
  test("all 15 Home Assistant conditions", () => {
    const want = {
      sunny: "clear", "clear-night": "clear", partlycloudy: "partly", windy: "partly", "windy-variant": "partly", cloudy: "cloudy",
      rainy: "rain", pouring: "rain", hail: "rain", "snowy-rainy": "rain", lightning: "storm", "lightning-rainy": "storm",
      snowy: "snow", fog: "fog", exceptional: "exceptional",
    };
    assert.deepEqual({ ...SF.FAMILY }, want);
    for (const c of Object.keys(want)) {
      assert.ok(T.ICONS[c], `icon for ${c}`);
      assert.ok(T.LABELS[c], `label for ${c}`);
    }
  });
  test("unknown or unavailable conditions fall back to the cloudy sky", () => {
    assert.equal(SF.FAMILY.unavailable, undefined);
    assert.equal(T.seasonCtx({ _sc: { condition: "weird" }, _date: () => new Date() }).family, "cloudy");
    const { bg, html } = paint({}, "nonsense|afternoon|false|cool");
    assert.deepEqual({ bg, html }, (({ bg, html }) => ({ bg, html }))(paint({}, "cloudy|afternoon|false|cool")));
  });
});

describe("colour helpers", () => {
  test("hex ↔ rgb", () => {
    assert.deepEqual(SF.hex2rgb("#ff8000"), [255, 128, 0]);
    assert.deepEqual(SF.hex2rgb("#0B1A33"), [11, 26, 51]);
    assert.equal(SF.rgb2hex([255, 128, 0]), "#ff8000");
    assert.equal(SF.rgb2hex([300, -5, 127.5]), "#ff0080", "clamps and rounds");
    for (const h of ["#000000", "#ffffff", "#8fc5f3", "#123456"]) assert.equal(SF.rgb2hex(SF.hex2rgb(h)), h);
  });
  test("mix at 0, 1 and in between", () => {
    assert.equal(SF.mix("#102030", "#f0e0d0", 0), "#102030");
    assert.equal(SF.mix("#102030", "#f0e0d0", 1), "#f0e0d0");
    assert.equal(SF.mix("#000000", "#ffffff", 0.5), "#808080");
    assert.equal(SF.mix("#000000", "#ff0000", 0.25), "#400000");
    assert.equal(SF.mix("#ABCDEF", "#abcdef", 0.7), "#abcdef", "upper case input, lower case output");
  });
});

describe("sky()", () => {
  const hex = /^#[0-9a-f]{6}$/;
  test("every family × band × phase gives three valid stops and a gradient", () => {
    for (const f of Object.keys(SF.BASE)) for (const b of SF.ORDER) for (const p of SF.PHASES) {
      const s = SF.sky(f, b, p);
      assert.equal(s.stops.length, 3);
      for (const c of s.stops) assert.match(c, hex);
      assert.equal(s.css, `linear-gradient(180deg,${s.stops[0]} 0%,${s.stops[1]} 60%,${s.stops[2]} 100%)`);
      assert.equal(s.night, p === "night");
      assert.equal(s.lowSun, p === "dawn" || p === "dusk");
    }
  });
  test("cool band, strength 0: the base sky only (plus the phase tint)", () => {
    assert.deepEqual(SF.sky("clear", "cool", "afternoon", { phaseStrength: 0 }).stops, SF.BASE.clear);
  });
  test("band and phase parameters", () => {
    assert.equal(SF.sky("clear", "freezing", "afternoon").frost, 1);
    assert.equal(SF.sky("clear", "hot", "afternoon").shimmer, 1);
    assert.equal(SF.sky("clear", "warm", "afternoon").haze, 0.5);
    assert.equal(SF.sky("clear", "cool", "afternoon").drop, 1);
    assert.equal(SF.sky("clear", "freezing", "afternoon").sleet, 1);
  });
  test("night is darker than afternoon; dusk tints clear skies more than fog", () => {
    const lum = (h) => SF.hex2rgb(h).reduce((a, b) => a + b, 0);
    assert.ok(lum(SF.sky("clear", "cool", "night").stops[0]) < lum(SF.sky("clear", "cool", "afternoon").stops[0]) - 200);
    const d = (f) => lum(SF.sky(f, "cool", "dusk").stops[2]) - lum(SF.sky(f, "cool", "afternoon").stops[2]);
    assert.ok(Math.abs(d("clear")) > Math.abs(d("fog")));
  });
  test("strength multiplies the band mix (capped at 1)", () => {
    const a = SF.sky("clear", "hot", "afternoon", { bandStrength: 1 }).stops, b = SF.sky("clear", "hot", "afternoon", { bandStrength: 1.6 }).stops;
    assert.notDeepEqual(a, b);
    assert.deepEqual(SF.sky("clear", "hot", "afternoon", { bandStrength: 100 }).stops, SF.sky("clear", "hot", "afternoon", { bandStrength: 1e6 }).stops);
  });
});

describe("layersFor()", () => {
  const kinds = (cond, phase, band) => {
    const f = SF.FAMILY[cond] || "cloudy";
    return [...T.layersFor(cond, f, SF.sky(f, band, phase), band, 1).matchAll(/class="l ([\w-]+)/g)].map((m) => m[1]);
  };
  test("expected layers per family, phase and band", () => {
    for (const c of Object.keys(SF.FAMILY)) for (const phase of ["night", "dawn", "afternoon"]) for (const band of ["freezing", "cool", "hot"]) {
      const f = SF.FAMILY[c], have = kinds(c, phase, band), night = phase === "night", low = phase === "dawn";
      const want = [];
      if (f === "clear" || f === "partly") want.push(night ? "stars" : low ? "glow" : "sun");
      if (night && (f === "clear" || f === "partly")) want.push("moon");
      if (low && f !== "clear" && f !== "partly") want.push("glow");
      if (["partly", "cloudy", "rain", "storm", "snow"].includes(f)) want.push("cloud");
      if (f === "rain" || f === "storm") want.push("rain");
      if (f === "storm") want.push("flash");
      if (f === "snow" || c === "snowy-rainy" || c === "hail" || ((f === "rain" || f === "storm") && band === "freezing")) want.push("snow");
      if (f === "fog") want.push("fog");
      if (band === "freezing") want.push("frost");
      if (band === "hot") want.push("haze");
      if (band === "hot" && !night && f !== "rain" && f !== "storm") want.push("shimmer");
      assert.deepEqual([...new Set(have)].sort(), [...new Set(want)].sort(), `${c} ${phase} ${band}`);
    }
  });
  test("intensity speeds up the precipitation; windy clouds drift faster", () => {
    const f = "rain", sky = SF.sky(f, "cool", "afternoon");
    const fall = (i) => Number(/--sf-fall:([\d.]+)s/.exec(T.layersFor("rainy", f, sky, "cool", i))[1]);
    assert.equal(fall(1), 1.2);
    near(fall(1.5), 0.8, 0.005);
    const drift = (c) => /--sf-drift:([\d.]+)s/.exec(T.layersFor(c, "partly", SF.sky("partly", "cool", "afternoon"), "cool", 1))[1];
    assert.equal(drift("windy"), "35.00");
    assert.equal(drift("partlycloudy"), "90.00");
  });
});
