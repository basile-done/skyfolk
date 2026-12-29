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

describe("the sun computed in the browser (no sun.sun)", () => {
  // Reference elevations and hour angles from NOAA's solar calculator
  // (Meeus' formulas, computed independently of the card's own).
  const REF = [
    ["Paris, December sunrise", 48.8566, 2.3522, "2026-12-05T07:30:00Z", -0.48, -62.78],
    ["New York, July evening", 40.7128, -74.006, "2026-07-04T23:30:00Z", 9.4, 97.36],
    ["Sydney, January noon", -33.8688, 151.2093, "2026-01-15T02:00:00Z", 77.24, -1.11],
    ["Tromsø, midnight sun", 69.6492, 18.9553, "2026-06-21T22:40:00Z", 3.09, 178.48],
    ["Tromsø, polar night noon", 69.6492, 18.9553, "2026-12-21T10:40:00Z", -3.09, -0.56],
    ["Longyearbyen, polar night", 78.2232, 15.6267, "2026-12-21T10:00:00Z", -11.98, -13.88],
    ["McMurdo, midnight sun", -77.85, 166.67, "2026-12-21T12:00:00Z", 11.57, 167.15],
    ["Quito, equinox noon", -0.18, -78.47, "2026-03-20T17:14:00Z", 88.17, -1.81],
  ];
  test("elevation and rising agree with NOAA's calculator within 0.1°", () => {
    for (const [name, lat, lon, t, el, ha] of REF) {
      const r = SF.sunAt(lat, lon, Date.parse(t));
      near(r.elevation, el, 0.1);
      assert.equal(r.rising, ha < 0, `${name}: rising from solar midnight to solar noon`);
    }
  });
  test("next_midnight is the next solar midnight: the sun's lowest point, rising flips there", () => {
    for (const [name, lat, lon, t] of REF.filter((x) => Math.abs(x[1]) < 66)) {
      const at = Date.parse(t), r = SF.sunAt(lat, lon, at), m = Date.parse(r.next_midnight);
      assert.ok(m > at && m - at <= 864e5, `${name}: within a day`);
      assert.equal(SF.sunAt(lat, lon, m - 120e3).rising, false, `${name}: setting just before`);
      assert.equal(SF.sunAt(lat, lon, m + 120e3).rising, true, `${name}: rising just after`);
      for (const d of [-36e5, 36e5]) assert.ok(SF.sunAt(lat, lon, m + d).elevation > SF.sunAt(lat, lon, m).elevation, `${name}: lowest at midnight`);
      assert.ok(T.solarDate(r.next_midnight, at), `${name}: the solar date reads it`);
    }
  });
  // The phases a computed day passes through, every 5 minutes from one solar
  // midnight to the next, repeats collapsed; SF.rising agrees with SF.phase.
  const dayOf = (lat, lon, t) => {
    const start = Date.parse(SF.sunAt(lat, lon, Date.parse(t)).next_midnight) + 60e3, seq = [];
    for (let at = start; at < start + 864e5 - 120e3; at += 3e5) {
      const s = SF.sunAt(lat, lon, at), p = SF.phase({ state: "x", attributes: s }), r = SF.rising(p, { attributes: s });
      assert.equal(r, s.rising, `rising agrees at ${new Date(at).toISOString()}`);
      if (seq[seq.length - 1] !== p) seq.push(p);
    }
    return seq;
  };
  test("an ordinary day passes through every phase in order, and SF.rising agrees with each", () => {
    for (const [lat, lon, t] of [[48.8566, 2.3522, "2026-12-05T12:00:00Z"], [48.8566, 2.3522, "2026-06-21T12:00:00Z"], [40.7128, -74.006, "2026-03-20T12:00:00Z"], [-33.8688, 151.2093, "2026-07-01T12:00:00Z"], [0, 0, "2026-09-23T12:00:00Z"]])
      assert.deepEqual(dayOf(lat, lon, t), ["night", "dawn", "morning", "afternoon", "dusk", "night"], `${lat}, ${lon}, ${t}`);
  });
  test("polar day and night: the phases that never come do not come, the others keep their order", () => {
    assert.deepEqual(dayOf(69.6492, 18.9553, "2026-06-21T12:00:00Z"), ["dawn", "morning", "afternoon", "dusk"], "Tromsø's midnight sun: no night");
    assert.deepEqual(dayOf(69.6492, 18.9553, "2026-12-21T12:00:00Z"), ["night", "dawn", "dusk", "night"], "Tromsø's polar night: a twilight at noon, no day");
    assert.deepEqual(dayOf(78.2232, 15.6267, "2026-12-21T12:00:00Z"), ["night"], "Longyearbyen in December: night all day");
    assert.deepEqual(dayOf(78.2232, 15.6267, "2026-06-21T12:00:00Z"), ["morning", "afternoon"], "Longyearbyen in June: day all day");
    assert.deepEqual(dayOf(-77.85, 166.67, "2026-06-21T12:00:00Z"), ["night"], "McMurdo in June");
    for (const lat of [90, -90]) assert.ok(Number.isFinite(SF.sunAt(lat, 0, Date.parse("2026-06-21T12:00:00Z")).elevation), `the pole itself (${lat})`);
  });
  test("lastPhase: the phase a date ends in: night, dusk where no night comes, afternoon where no dusk does", () => {
    const at = (lat, y, m, d) => SF.lastPhase({ lat, lon: 15 }, new Date(y, m - 1, d, 12));
    assert.equal(at(69.65, 2027, 5, 15), "dusk", "Tromsø in May");
    assert.equal(at(69.65, 2027, 12, 21), "night", "Tromsø's polar night");
    assert.equal(at(78.22, 2027, 6, 21), "afternoon", "Longyearbyen's midnight sun, high all night");
    assert.equal(at(-77.85, 2027, 12, 21), "afternoon", "McMurdo");
    assert.equal(at(54.8, 2027, 6, 21), "night", "the north of Germany has a night");
    assert.equal(at(61, 2027, 6, 21), "dusk", "no night in the far north's June");
    assert.equal(at(61, 2027, 5, 1), "night");
    for (const [p, d] of [[null, new Date()], [{ lat: 70, lon: 15 }, null], [{ lat: 70, lon: 15 }, new Date(NaN)]]) assert.equal(SF.lastPhase(p, d), "night", "unknown: a night, as usual");
    const nowhere = card({}, { ...hass("sunny", { temperature: 3 }, { state: "above_horizon", attributes: { elevation: 3, rising: false } }), config: {} });
    assert.equal(T.seasonCtx(nowhere).lastPhase, "night", "a sun entity, no location");
    const north = card({}, { ...hass("sunny", { temperature: 3 }, { state: "above_horizon", attributes: { elevation: 30, rising: true } }), config: { latitude: 69.65, longitude: 18.96 } });
    north.setPreview({ date: "2027-05-15" });
    assert.equal(T.seasonCtx(north).lastPhase, "dusk", "known in the morning, from the location and the effective date");
    north.setPreview({ date: "2027-05-15", last_phase: "night" });
    assert.equal(T.seasonCtx(north).lastPhase, "night", "forced");
    north.setPreview({ date: "2027-12-15", last_phase: "noon" });
    assert.equal(T.seasonCtx(north).lastPhase, "night", "a value it does not know is ignored");
  });
  test("the card: sun.sun first; missing or unavailable, the sun computed from Home Assistant's location; neither, the clock sun", () => {
    const at = Date.parse("2026-12-21T15:00:00Z"), loc = { latitude: 48.8566, longitude: 2.3522 };
    const withSun = (sun, config) => ({ ...hass("sunny", { temperature: 3 }, sun), ...(config ? { config } : {}) });
    const real = Date.now;
    Date.now = () => at;
    try {
      const own = card({}, withSun({ state: "above_horizon", attributes: { elevation: 30, rising: true } }, loc))._sc;
      assert.deepEqual([own.phase, own.rising, own.sunComputed], ["morning", true, false], "an available sun.sun wins");
      for (const sun of [undefined, { state: "unavailable", attributes: {} }, { state: "unknown", attributes: {} }]) {
        const sc = card({}, withSun(sun, loc))._sc;
        assert.deepEqual([sc.phase, sc.phaseBy, sc.rising, sc.sunComputed], ["dusk", "sun", false, true], `sun.sun ${sun ? sun.state : "missing"}: Paris at dusk`);
      }
      const none = card({}, withSun(undefined))._sc;
      assert.deepEqual([none.phase, none.phaseBy, none.sunComputed], ["afternoon", "weather", false], "no config at all (not Home Assistant's hass): the afternoon, as before");
      for (const config of [{ country: "RO" }, { latitude: null, longitude: null }, { latitude: 0, longitude: 0 }, { latitude: "", longitude: 4 }]) {
        const sc = card({}, withSun(undefined, config))._sc;
        assert.deepEqual([sc.phaseBy, sc.sunComputed, sc.sunClock], ["sun", true, true], `no usable location (${JSON.stringify(config)}): the clock sun`);
      }
      assert.equal(own.sunClock, false, "the entity: no clock sun");
      assert.equal(card({}, withSun(undefined, loc))._sc.sunClock, false, "a location: the computed sun, not the clock's");
      assert.equal(card({ sun: "sun.other" }, withSun(undefined, loc))._sc.sunComputed, true, "a configured sun entity that is missing falls back too");
      const el = card({}, withSun(undefined, loc));
      assert.equal(el._date().getTime(), T.solarDate(SF.sunAt(48.8566, 2.3522, at).next_midnight, at).getTime(), "the date from the computed solar midnight");
      const ov = card({}, withSun(undefined, loc));
      ov.setPreview({ phase: "night", rising: true });
      assert.deepEqual([ov._sc.phase, ov._sc.rising], ["night", true], "a forced phase still wins");
      Date.now = () => Date.parse("2026-12-21T02:00:00Z");
      assert.deepEqual([card({}, withSun(undefined, loc))._sc.phase, card({}, withSun(undefined, loc))._sc.rising], ["night", true], "the small hours");
    } finally {
      Date.now = real;
    }
    assert.deepEqual(T.sunOf({ states: {}, config: loc }, "sun.sun", at).sun.attributes, SF.sunAt(48.8566, 2.3522, at));
  });
});

describe("the clock sun: no sun entity and no location (SF.clockSunAt)", () => {
  // Local clock times: the fixed day is the same in every time zone.
  const at = (h, m = 0) => new Date(2026, 11, 11, h, m).getTime();
  test("the curve: -45° at 01:00, 0° at 07:00 and 19:00, +45° at 13:00; civil twilight about 06:30 and 19:30", () => {
    for (const [h, el] of [[1, -45], [7, 0], [13, 45], [19, 0]]) near(SF.clockSunAt(at(h)).elevation, el, 1e-9);
    assert.ok(SF.clockSunAt(at(6, 25)).elevation < -6 && SF.clockSunAt(at(6, 35)).elevation > -6, "civil dawn about 06:30");
    assert.ok(SF.clockSunAt(at(19, 25)).elevation > -6 && SF.clockSunAt(at(19, 35)).elevation < -6, "civil dusk about 19:30");
  });
  test("rising from 01:00 to 13:00; next_midnight the next 01:00", () => {
    for (const [h, m, r] of [[0, 59, false], [1, 0, true], [6, 0, true], [12, 59, true], [13, 0, false], [18, 0, false], [23, 0, false]])
      assert.equal(SF.clockSunAt(at(h, m)).rising, r, `${h}:${m}`);
    assert.equal(Date.parse(SF.clockSunAt(at(0, 30)).next_midnight), at(1), "before 01:00: today's");
    assert.equal(Date.parse(SF.clockSunAt(at(1)).next_midnight), new Date(2026, 11, 12, 1).getTime(), "at 01:00: tomorrow's");
    assert.equal(Date.parse(SF.clockSunAt(at(22)).next_midnight), new Date(2026, 11, 12, 1).getTime());
    assert.ok(T.solarDate(SF.clockSunAt(at(22)).next_midnight, at(22)), "the solar date reads it");
  });
  test("the phases through SF.phase and SF.rising", () => {
    const ph = (h, m = 0) => { const s = SF.clockSunAt(at(h, m)), p = SF.phase({ state: "x", attributes: s }); return [p, SF.rising(p, { attributes: s })]; };
    assert.deepEqual(ph(3), ["night", true]);
    assert.deepEqual(ph(6, 45), ["dawn", true]);
    assert.deepEqual(ph(10), ["morning", true]);
    assert.deepEqual(ph(15), ["afternoon", false]);
    assert.deepEqual(ph(19, 15), ["dusk", false]);
    assert.deepEqual(ph(22), ["night", false]);
  });
  test("a usable location: SF.homePlace; (0, 0), missing or not a number: none", () => {
    assert.deepEqual(SF.homePlace({ latitude: 48.85, longitude: 2.35 }), { lat: 48.85, lon: 2.35 });
    assert.deepEqual(SF.homePlace({ latitude: "0", longitude: "7" }), { lat: 0, lon: 7 }, "one zero is a place");
    for (const c of [null, undefined, {}, { latitude: 0, longitude: 0 }, { latitude: null, longitude: 2 }, { latitude: "", longitude: "" }, { latitude: "x", longitude: 1 }, { latitude: Infinity, longitude: 1 }])
      assert.equal(SF.homePlace(c), null, JSON.stringify(c));
  });
  test("the card follows it, also with a sun entity when there is no location (exactly 0, 0, missing or not a number); a real location still follows the entity, else SF.sunAt", () => {
    const real = Date.now, t = at(10);
    Date.now = () => t;
    try {
      const h = (config) => ({ ...hass("sunny", { temperature: 3 }), config });
      assert.deepEqual(T.sunOf(h({ latitude: 0, longitude: 0 }), "sun.sun", t).sun.attributes, SF.clockSunAt(t));
      assert.deepEqual(T.sunOf(h({}), "sun.sun", t).sun.attributes, SF.clockSunAt(t));
      assert.deepEqual(T.sunOf(h({ latitude: 48.8566, longitude: 2.3522 }), "sun.sun", t).sun.attributes, SF.sunAt(48.8566, 2.3522, t));
      const el = card({}, h({}));
      assert.deepEqual([el._sc.phase, el._sc.rising, el._sc.sunComputed, el._sc.sunClock], ["morning", true, true, true], "10:00 on the clock: morning");
      // a sun entity with no location: it would place the sun at 0° N 0° E, so the clock sun
      const S = { state: "below_horizon", attributes: { elevation: -30, rising: false, next_midnight: new Date(t + 3600e3).toISOString() } };
      const hs = (config, sun = S) => ({ ...hass("sunny", { temperature: 3 }, sun), config });
      for (const config of [{ latitude: 0, longitude: 0 }, {}, { latitude: null, longitude: 5 }, { latitude: "x", longitude: 1 }, { country: "NL" }]) {
        const f = T.sunOf(hs(config), "sun.sun", t);
        assert.deepEqual([f.sun.attributes, f.computed, f.clock], [SF.clockSunAt(t), true, true], `a sun entity and ${JSON.stringify(config)}: the clock sun`);
        const c = card({}, hs(config));
        assert.deepEqual([c._sc.phase, c._sc.sunClock], ["morning", true], `${JSON.stringify(config)}: the card's phase from the clock, not the entity's night`);
        assert.equal(c._date().getTime(), T.solarDate(SF.clockSunAt(t).next_midnight, t).getTime(), `${JSON.stringify(config)}: the date from the clock sun's 01:00, never the entity's midnight`);
      }
      const paris = { latitude: 48.8566, longitude: 2.3522 };
      assert.deepEqual(T.sunOf(hs(paris), "sun.sun", t), { sun: S, computed: false, clock: false }, "a real location: the entity first");
      for (const off of [{ state: "unavailable", attributes: {} }, { state: "unknown", attributes: {} }, null]) {
        const f = T.sunOf(hs(paris, off), "sun.sun", t);
        assert.deepEqual([f.sun.attributes, f.computed, f.clock], [SF.sunAt(48.8566, 2.3522, t), true, false], `a real location, the entity ${off ? off.state : "missing"}: SF.sunAt as before`);
      }
      const noConfig = { ...hass("sunny", { temperature: 3 }, S) };
      assert.deepEqual(T.sunOf(noConfig, "sun.sun", t), { sun: S, computed: false, clock: false }, "no config at all: the entity, as before");
      assert.equal(el._date().getTime(), T.solarDate(SF.clockSunAt(t).next_midnight, t).getTime(), "the date from the clock sun's midnight");
    } finally {
      Date.now = real;
    }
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
