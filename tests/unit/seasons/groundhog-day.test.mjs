// Groundhog Day: the day alone on 2 February, the forecast read from the real
// sky (a shadow only while the sun is out), the scene per phase, the crowd's
// frames and the sprite rules (an unnamed groundhog, handlers who never hold it).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "groundhog-day";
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
  test("through the card with the others switched off; seasons: { groundhog-day: false } turns it off", () => {
    const go = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(go("2027-02-02"), [ID, "day"]);
    assert.equal(go("2027-02-02", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("snow caps in snow", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
  });
});

describe("Groundhog Day: the card knows if the sun is out", () => {
  test("a shadow (six more weeks of winter) only under a clear or partly cloudy sky with the sun up", () => {
    for (const condition of CONDITIONS) for (const phase of PHASES) {
      const want = phase !== "night" && condition !== "clear-night" && ["clear", "partly"].includes(FAMILY[condition]) ? "winter" : "spring";
      assert.equal(I.forecast(at(phase, condition)), want, `${condition} at ${phase}`);
    }
  });
  test("examples: sunny morning winter; cloudy, rain, fog, snow, storm spring; never a shadow at night", () => {
    assert.equal(I.forecast(at("morning", "sunny")), "winter");
    assert.equal(I.forecast(at("dawn", "partlycloudy")), "winter");
    for (const c of ["cloudy", "rainy", "fog", "snowy", "lightning-rainy", "exceptional"]) assert.equal(I.forecast(at("morning", c)), "spring", c);
    assert.equal(I.forecast(at("night", "sunny")), "spring");
    assert.equal(I.forecast(at("dawn", "clear-night")), "spring", "a clear night's state: the sun is not out yet");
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
  test("afternoon and dusk: its own day and a replay, no crowd and no handlers; the shadow falls the other way", () => {
    for (const phase of ["afternoon", "dusk"]) {
      const p = I.plan(at(phase, "sunny"));
      assert.deepEqual([p.scene, p.crowd, p.handlers, p.verdict, p.side, p.dusk], ["day", false, false, "winter", -1, phase === "dusk"]);
    }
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
    assert.deepEqual([size(I.HANDLER_FRAMES), I.HANDLER_FRAMES.length], [[11, 21], 5]);
    assert.deepEqual([size(I.FOLK_FRAMES), I.FOLK_FRAMES.length], [[11, 20], 7]);
    assert.deepEqual([size(I.WALKER), I.WALKER.length], [[11, 14], 6]);
    assert.deepEqual([size(I.SCROLL_FRAMES), I.SCROLL_FRAMES.length], [[9, 7], 3]);
    assert.deepEqual(size([I.SHADOW]), [22, 9]);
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
  test("snowOn whitens the top of every column, leaving the given colours bare", () => {
    assert.deepEqual(I.snowOn([[".a.", "aka"]]), [[".n.", "nkn"]]);
    assert.deepEqual(I.snowOn([[".k.", "aka"]], "k"), [[".k.", "nkn"]]);
  });
});

describe("Groundhog Day: content", () => {
  test("an unnamed groundhog: no names, no places, nothing from the film", () => {
    const src = readFileSync(new URL("../../../src/seasons/groundhog-day.js", import.meta.url), "utf8");
    for (const word of [/phil\b/i, /punxsutawney/i, /gobbler/i]) assert.ok(!word.test(src), String(word));
  });
});
