// Groundhog Day: the day alone on 2 February, the forecast read from the sky
// (a shadow under a clear or partly cloudy sky; a verdict at dawn, in the
// morning and the afternoon only), the scene per phase, the crowd's frames,
// the sprite rules and the burrow's geometry (an unnamed groundhog, handlers
// a step away who never hold it).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "groundhog-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CONDITIONS = ["sunny", "clear-night", "partlycloudy", "windy", "windy-variant", "cloudy", "rainy", "pouring", "hail", "snowy-rainy", "lightning", "lightning-rainy", "snowy", "fog", "exceptional"];
const FAMILY = { sunny: "clear", "clear-night": "clear", partlycloudy: "partly", windy: "partly", "windy-variant": "partly", cloudy: "cloudy", rainy: "rain", pouring: "rain", hail: "rain", "snowy-rainy": "rain", lightning: "storm", "lightning-rainy": "storm", snowy: "snow", fog: "fog", exceptional: "exceptional" };
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
const at = (phase, condition = "sunny", o = {}) => ({ part: "day", phase, condition, family: FAMILY[condition], band: "cold", rising: phase === "dawn" || phase === "morning", ...o });

describe("Groundhog Day on the calendar", () => {
  test("2 February only, every year; no lead-up, no afterglow", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 2, 1), null, `${y}-02-01`);
      assert.deepEqual(beat(y, 2, 2), [ID, "day", 0]);
      assert.equal(beat(y, 2, 3), null, `${y}-02-03`);
    }
    const b = T.resolveDate(T.DAY.num(2027, 2, 2), [S]);
    assert.deepEqual([b.partDays, b.daysToDay, b.daysFromDay], [1, 0, 0]);
  });
  test("the United States calendar, nationwide", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
  });
  test("through the card with the others switched off; seasons: { 'groundhog-day-us': false } turns it off", () => {
    const go = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(go("2027-02-02"), [ID, "day"]);
    assert.equal(go("2027-02-02", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("snow caps in snow", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
  });
});

describe("Groundhog Day: the card knows the sky", () => {
  test("a shadow (six more weeks of winter) under a clear or partly cloudy sky, whatever the phase; no shadow under any other", () => {
    for (const condition of CONDITIONS) for (const phase of PHASES) {
      const want = ["clear", "partly"].includes(FAMILY[condition]) ? "winter" : "spring";
      assert.equal(I.forecast(at(phase, condition)), want, `${condition} at ${phase}`);
    }
  });
  test("examples: sunny, windy and a clear night's state give a shadow; cloudy, rain, fog, snow, storm none", () => {
    for (const c of ["sunny", "partlycloudy", "windy", "windy-variant", "clear-night"]) assert.equal(I.forecast(at("morning", c)), "winter", c);
    for (const c of ["cloudy", "rainy", "fog", "snowy", "lightning-rainy", "exceptional"]) assert.equal(I.forecast(at("morning", c)), "spring", c);
  });
  test("dawn and morning always agree: a clear 2 February gives one verdict all morning (the clear night's state before sunrise too)", () => {
    for (const condition of CONDITIONS) {
      const dawn = I.plan(at("dawn", condition)).verdict, morning = I.plan(at("morning", condition)).verdict;
      assert.equal(dawn, morning, condition);
    }
    assert.equal(I.plan(at("dawn", "clear-night")).verdict, I.plan(at("morning", "sunny")).verdict);
  });
  test("a verdict at dawn, in the morning and the afternoon; none at dusk or at night", () => {
    for (const condition of CONDITIONS) {
      for (const phase of ["dawn", "morning", "afternoon"]) assert.ok(["winter", "spring"].includes(I.plan(at(phase, condition)).verdict), `${condition} ${phase}`);
      assert.equal(I.plan(at("dusk", condition)).verdict, null, `${condition} dusk`);
      for (const rising of [true, false, null]) assert.equal(I.plan(at("night", condition, { rising })).verdict, null);
    }
  });
  test("the band does not matter: a hot sunny morning still gives a shadow, a freezing grey one none", () => {
    assert.equal(I.forecast(at("morning", "sunny", { band: "hot" })), "winter");
    assert.equal(I.forecast(at("morning", "cloudy", { band: "freezing" })), "spring");
  });
});

describe("Groundhog Day: a scene for every phase", () => {
  test("small hours: the crowd waits with lanterns; the evening: asleep; rising unknown counts as the evening", () => {
    assert.deepEqual(I.plan(at("night", "clear-night", { rising: true })), { scene: "wait", crowd: true, handlers: false, lamps: true, verdict: null });
    assert.equal(I.plan(at("night", "clear-night", { rising: false })).scene, "sleep");
    assert.equal(I.plan(at("night", "cloudy", { rising: null })).scene, "sleep");
    assert.equal(I.plan(at("night", "cloudy", { rising: false })).crowd, false);
  });
  test("dawn and morning: the ceremony with handlers and crowd; lanterns at dawn and in fog", () => {
    const dawn = I.plan(at("dawn", "sunny")), morning = I.plan(at("morning", "cloudy")), fog = I.plan(at("morning", "fog"));
    assert.deepEqual([dawn.scene, dawn.handlers, dawn.crowd, dawn.lamps, dawn.verdict], ["ceremony", true, true, true, "winter"]);
    assert.deepEqual([morning.scene, morning.lamps, morning.verdict], ["ceremony", false, "spring"]);
    assert.equal(fog.lamps, true);
    assert.equal(dawn.side, 1, "the morning shadow falls one way");
  });
  test("afternoon: its own day and a replay, no crowd and no handlers; the shadow falls the other way", () => {
    const p = I.plan(at("afternoon", "sunny"));
    assert.deepEqual([p.scene, p.crowd, p.handlers, p.verdict, p.side, p.dusk], ["day", false, false, "winter", -1, false]);
  });
  test("dusk: its own day, then a yawn and to bed, no verdict", () => {
    const p = I.plan(at("dusk", "sunny"));
    assert.deepEqual([p.scene, p.crowd, p.handlers, p.verdict, p.dusk], ["day", false, false, null, true]);
  });
  test("every phase × condition × band × rising has a scene", () => {
    for (const condition of CONDITIONS) for (const phase of PHASES) for (const band of ["freezing", "cold", "mild", "hot"]) for (const rising of [true, false, null]) {
      const p = I.plan(at(phase, condition, { band, rising }));
      assert.ok(["wait", "ceremony", "day", "sleep"].includes(p.scene));
    }
  });
});

describe("Groundhog Day: the crowd", () => {
  test("lanterns while waiting, signs and groans for winter, signs and cheers for spring, umbrellas in rain", () => {
    assert.equal(I.folkFrame({ lamp: true, react: null }, 0, false), I.F_LAMP);
    assert.deepEqual([0, 1].map((j) => I.folkFrame({ react: "winter" }, j, false)), [I.F_SNOWSIGN, I.F_GROANS]);
    assert.deepEqual([0, 1].map((j) => I.folkFrame({ react: "spring" }, j, false)), [I.F_SPROUTSIGN, I.F_CHEERS]);
    assert.equal(I.folkFrame({ lamp: true, react: "spring" }, 0, true), I.F_HOLD);
  });
});

describe("Groundhog Day: sprites", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const even = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));
  test("every sprite's frames are one size", () => {
    for (const [k, a] of Object.entries(I.ART)) assert.ok(even(a.frames), k);
  });
  test("sizes and frame counts", () => {
    assert.deepEqual([size(I.HOG_UP), I.HOG_UP.length], [[12, 15], 5]);
    assert.deepEqual([size(I.HOG_WALK), I.HOG_WALK.length], [[18, 11], 6]);
    assert.deepEqual([size(I.MOUND_FRAMES), I.MOUND_FRAMES.length], [[30, 9], 2]);
    assert.deepEqual([size(I.HANDLER_FRAMES), I.HANDLER_FRAMES.length], [[11, 23], 5]);
    assert.deepEqual([size(I.FOLK_FRAMES), I.FOLK_FRAMES.length], [[11, 20], 7]);
    assert.deepEqual([size(I.WALKER), I.WALKER.length], [[11, 14], 6]);
    assert.deepEqual([size(I.SCROLL_FRAMES), I.SCROLL_FRAMES.length], [[9, 7], 3]);
    assert.deepEqual(size([I.SHADOW]), [28, 7]);
    assert.equal(I.ART.shadow.ring, false);
  });
  test("the scroll and the signs carry a pictogram: a snowflake for winter, a sprout for spring", () => {
    assert.ok(I.SCROLL_FRAMES[I.SCROLL_SNOW].join("").includes("v") && !I.SCROLL_FRAMES[I.SCROLL_SNOW].join("").includes("e"));
    assert.ok(I.SCROLL_FRAMES[I.SCROLL_SPROUT].join("").includes("e"));
    assert.ok(I.FOLK_FRAMES[I.F_SNOWSIGN].slice(0, 5).join("").includes("v"));
    assert.ok(I.FOLK_FRAMES[I.F_SPROUTSIGN].slice(0, 5).join("").includes("e"));
    assert.ok(I.STAKE.join("").includes("v"));
    assert.ok(I.SPROUT[1].join("").includes("e"));
  });
  test("the groundhog is brown; the hole is dark; the snowy mound keeps its hole", () => {
    assert.ok(I.HOG_UP.every((f) => f.join("").includes("b")));
    assert.ok(I.MOUND_FRAMES[0][0].includes("k"));
    assert.ok(I.MOUND_FRAMES[1][0].includes("k") && I.MOUND_FRAMES[1].join("").includes("n"));
  });
  test("handlers wear top hats and never hold the groundhog (no groundhog colours in their frames)", () => {
    for (const f of I.HANDLER_FRAMES) {
      assert.ok(f.join("").includes("h"), "a top hat");
      assert.ok(!/[bl]/.test(f.join("")), "no fur in a handler's frame");
    }
  });
  test("tall top hats: a crown of five rows above the band and the brim", () => {
    const f = I.HANDLER_FRAMES[0], crown = f.filter((r) => r === "...hhhhh...").length;
    assert.ok(crown >= 5, `crown rows: ${crown}`);
  });
  test("snow rests on top as overlays (the shared snowTop): on heads and hats, never on raised hands or the groundhog's paws", () => {
    for (const k of ["hogUpSnow", "hogSnow", "handlerSnow", "folkSnow", "walkerSnow"]) {
      const a = I.ART[k];
      assert.equal(a.ring, false, k);
      assert.ok(a.frames.every((f) => f.join("").includes("n")), `${k}: snow in every frame`);
    }
    // the stretch frame's raised paws (col 3 and 8, rows 0–2) carry no snow (overlay grid: +1 each way)
    const stretch = I.ART.hogUpSnow.frames[3];
    for (const [x, y] of [[3, 0], [8, 0]]) assert.equal(stretch[y + 1][x + 1], ".", `paw ${x},${y}`);
    // the hat-tipping hand (row 6, col 9) stays bare; the crown is white
    const tip = I.ART.handlerSnow.frames[1];
    assert.equal(tip[6 + 1][9 + 1], ".");
    assert.ok(tip[0 + 1].includes("n"));
  });
  test("the snowy mound: snow on its shoulders, the hole and its rim bare", () => {
    const [plain, snowy] = I.MOUND_FRAMES;
    for (let y = 0; y < 2; y++) assert.equal(snowy[y], plain[y], `row ${y}`);
    assert.ok(snowy.slice(2).join("").includes("n"));
    snowy.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== "n") assert.equal(ch, plain[y][x], `${x},${y}`); }));
  });
  test("the shadow is a groundhog's silhouette: ears, a round back, about one and a half times its length", () => {
    const sh = I.SHADOW, hog = I.HOG_UP[0];
    assert.ok(sh[0].replace(/\./g, "").length === 2, "two ears");
    assert.ok(sh[0].length >= 1.5 * (hog.length - 3), "long");
  });
});

describe("Groundhog Day: nobody handles the groundhog", () => {
  const overlap = (a0, a1, b0, b1) => a0 < b1 && b0 < a1;
  test("neither handler stands over the hole's window, in any weather and on any card wide enough", () => {
    for (const w of [150, 180, 240, 320, 480]) for (const condition of CONDITIONS) {
      const k = I.burrowAt({ w, h: 64, ctx: at("morning", condition) });
      const hole = [k.clipX, k.clipX + k.clipW];
      assert.ok(!overlap(k.ax, k.ax + k.hw, ...hole), `left handler, ${w}, ${condition}`);
      assert.ok(!overlap(k.bx, k.bx + k.hw, ...hole), `right handler, ${w}, ${condition}`);
      assert.ok(k.ax + k.hw <= k.mx && k.bx >= k.mx + I.sizeOf("mound").w, `both off the mound, ${w}, ${condition}`);
    }
  });
  test("in rain the umbrella hand stays with the handler, a step from the hole", () => {
    const k = I.burrowAt({ w: 240, h: 64, ctx: at("morning", "rainy") });
    assert.ok(k.hand[0] >= k.bx && k.hand[0] - (k.clipX + k.clipW) >= 20);
  });
  test("the shadow lies beside the mound, on the side away from the sun", () => {
    const k = I.burrowAt({ w: 320, h: 64 }), M = I.sizeOf("mound"), Sh = I.sizeOf("shadow");
    assert.ok(k.shadowAt(1)[0] >= k.mx + M.w / 2 && k.shadowAt(1)[0] + Sh.w > k.mx + M.w + 20);
    assert.ok(k.shadowAt(-1)[0] + Sh.w <= k.mx + M.w / 2 && k.shadowAt(-1)[0] < k.mx - 20);
  });
});

describe("Groundhog Day: content", () => {
  test("an unnamed groundhog: no names, no places, nothing from the film", () => {
    const src = readFileSync(new URL("../../../src/seasons/groundhog-day-us.js", import.meta.url), "utf8");
    for (const word of [/phil\b/i, /punxsutawney/i, /gobbler/i, /knob/i]) assert.ok(!word.test(src), String(word));
  });
});
