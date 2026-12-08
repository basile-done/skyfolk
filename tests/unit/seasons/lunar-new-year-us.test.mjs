// Lunar New Year in the United States: the window on the calendar (lead-up
// two days, the first day of the first lunar month, afterglow two days),
// checked against the published dates 2027–2031; the scene each part and
// phase plays (the cleaning, the strips at the door, the reunion dinner from
// dusk on the eve, the red envelope in the morning, the lion and the dragon
// from the afternoon, the visit on the second day, the lanterns); the
// weather's touches; the sprite and content rules (plain red strips and
// paper-cuts, no writing).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "lunar-new-year-us";
const S = T.season(ID);
const I = S.internals;
const { ART, ADULT, KID, LONG_HAIR, DRUMMER, LION, DRAGON, DOOR, TABLE, LINE, LANTERN, BARE, DECKED, OPEN, SEATED, AWAY, SCENERY, plan, weatherOf } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const c = (part, phase, o = {}) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });
const scene = (part, phase, o) => c(part, phase, o).scene;
// The research's sample dates (Hong Kong Observatory, Congressional Research Service).
const NEW_YEAR = { 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3], 2031: [1, 23] };

describe("lunar-new-year-us on the calendar", () => {
  test("the first day of the first lunar month, 2027–2031, with two days before and two after", () => {
    for (const [y, [m, d]] of Object.entries(NEW_YEAR)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const x = T.DAY.date(n + k); return beat(x.getFullYear(), x.getMonth() + 1, x.getDate()); };
      assert.equal(at(-3), null, `${y} -3`);
      assert.deepEqual(at(-2), ["lead", 0], `${y} -2`);
      assert.deepEqual(at(-1), ["lead", 1], `${y} the eve`);
      assert.deepEqual(at(0), ["day", 0], `${y} the day`);
      assert.deepEqual(at(1), ["after", 0], `${y} +1`);
      assert.deepEqual(at(2), ["after", 1], `${y} +2`);
      assert.equal(at(3), null, `${y} +3`);
    }
  });
  test("the countdown and the days since", () => {
    const a = T.resolveDate(T.DAY.num(2028, 1, 24), [S]), b = T.resolveDate(T.DAY.num(2028, 1, 25), [S]), e = T.resolveDate(T.DAY.num(2028, 1, 28), [S]);
    assert.deepEqual([a.partDays, a.daysToDay, b.daysToDay, e.daysFromDay], [2, 2, 1, 2]);
  });
  test("a regional United States show, with its other names and snow caps; through the card and switched off", () => {
    assert.equal(S.name, "Lunar New Year");
    assert.deepEqual(S.aka, ["Chinese New Year", "Tết", "Seollal"]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Chinese, Vietnamese, Korean Americans"]);
    assert.equal(S.since, "0.3.0");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2028-01-26"), [ID, "day"]);
    assert.deepEqual(at("2028-01-25"), [ID, "lead"]);
    assert.deepEqual(at("2028-01-28"), [ID, "after"]);
    assert.equal(at("2028-01-29"), null);
    assert.equal(at("2028-01-26", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("lunar-new-year-us: the scene per part and phase", () => {
  test("two days before: the cleaning, all day and night, the door still bare", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) assert.deepEqual(c("lead", phase, { daysToDay: 2, rising }), { scene: "clean", door: BARE });
  });
  test("the eve: the cleaning in its small hours, the strips by day, the reunion dinner from dusk", () => {
    const o = { daysToDay: 1, dayIndex: 1 };
    assert.equal(scene("lead", "night", { ...o, rising: true }), "clean");
    for (const phase of ["dawn", "morning", "afternoon"]) assert.deepEqual(c("lead", phase, o), { scene: "paste", door: BARE });
    for (const x of [{ phase: "dusk" }, { phase: "night", rising: false }, { phase: "night" }]) assert.deepEqual(c("lead", x.phase, { ...o, ...x }), { scene: "reunion", door: DECKED });
  });
  test("the day: the dinner runs on in the small hours, the red envelope at dawn and in the morning, the dance from the afternoon", () => {
    assert.equal(scene("day", "night", { rising: true }), "reunion");
    for (const phase of ["dawn", "morning"]) assert.deepEqual(c("day", phase), { scene: "envelopes", door: DECKED, best: true });
    for (const x of [{ phase: "afternoon" }, { phase: "dusk" }, { phase: "night", rising: false }]) assert.deepEqual(c("day", x.phase, x), { scene: "dance", door: DECKED, best: true });
  });
  test("the second day: the visit by day, the lanterns from dusk and in its small hours (the dance is the first day's only); the third day the lanterns", () => {
    const o = { daysFromDay: 1 };
    assert.equal(scene("after", "night", { ...o, rising: true }), "lanterns");
    for (const phase of PHASES) for (const rising of [null, true, false]) assert.notEqual(scene("after", phase, { ...o, rising }), "dance");
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(scene("after", phase, o), "visit");
    for (const phase of ["dusk", "night"]) assert.equal(scene("after", phase, o), "lanterns");
    for (const phase of PHASES) for (const rising of [null, true, false]) assert.equal(scene("after", phase, { daysFromDay: 2, dayIndex: 1, rising }), "lanterns");
  });
  test("the door is decked from the eve's dinner on, and every scene has its scenery", () => {
    for (const [part, o] of [["lead", { daysToDay: 1, dayIndex: 1 }], ["day", {}], ["after", { daysFromDay: 1 }], ["after", { daysFromDay: 2, dayIndex: 1 }]]) {
      for (const phase of ["dusk", "night"]) assert.equal(c(part, phase, o).door, DECKED, `${part} ${phase}`);
    }
    for (const part of ["lead", "day", "after"]) for (const phase of PHASES) for (const rising of [null, true, false]) {
      for (const o of [{ daysToDay: 2 }, { daysToDay: 1, dayIndex: 1 }, { daysFromDay: 1 }, { daysFromDay: 2, dayIndex: 1 }]) assert.ok(c(part, phase, { ...o, rising }).scene in SCENERY);
    }
    assert.deepEqual(SCENERY.reunion, ["table"]);
    assert.deepEqual(SCENERY.lanterns, ["lanterns"]);
  });
  test("the weather: dust when dry, snow in snowfall, nothing in rain; steam below the warm band; lit at dusk, night and in fog; no dragon in a storm", () => {
    const w = (o) => weatherOf({ family: "clear", band: "cool", phase: "afternoon", condition: "sunny", ...o });
    assert.equal(w({}).dust, "dust");
    assert.equal(w({ family: "snow", condition: "snowy" }).dust, "snow");
    for (const family of ["rain", "storm"]) assert.equal(w({ family }).dust, null);
    assert.equal(w({ band: "hot" }).steam, false);
    assert.equal(w({ band: "freezing" }).steam, true);
    assert.equal(w({}).lit, false);
    for (const o of [{ phase: "dusk" }, { phase: "night" }, { family: "fog", condition: "fog" }]) assert.equal(w(o).lit, true);
    assert.equal(w({ family: "storm", condition: "lightning-rainy" }).dragon, false);
    assert.equal(w({ family: "snow" }).dragon, true);
  });
});

describe("lunar-new-year-us: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(ADULT), ADULT.length, size(LONG_HAIR), size(KID), KID.length], [[12, 17], 8, [12, 17], [10, 14], 8]);
    assert.deepEqual([size(DRUMMER), size(LION), LION.length, size(DRAGON), DRAGON.length], [[15, 17], [24, 16], 8, [48, 26], 6]);
    assert.deepEqual([size(DOOR), DOOR.length, size(TABLE), TABLE.length, size([LINE]), size(LANTERN), LANTERN.length], [[20, 24], 6, [40, 20], 2, [40, 20], [7, 9], 2]);
  });
  test("the door: bare, then strip by strip, the banner and the paper-cut; open on a warm light", () => {
    const reds = (g) => g.join("").split("c").length - 1;
    for (let f = BARE; f < DECKED; f++) assert.ok(reds(DOOR[f + 1]) > reds(DOOR[f]), `stage ${f + 1}`);
    assert.equal(reds(DOOR[BARE]), 0);
    assert.ok(DOOR[OPEN].join("").includes("3") && !DOOR[DECKED].join("").includes("3"));
  });
  test("the strips and the paper-cut are plain red shapes with a gold edge: no other colour on them, no writing", () => {
    const added = new Set();
    DOOR[DECKED].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== DOOR[BARE][y][x]) added.add(ch); }));
    assert.deepEqual([...added].sort(), ["c", "d", "x"]);
  });
  test("the table: the parent's place empty and no fish while it is carried, then everyone seated with the fish", () => {
    const fish = (g) => g.join("").includes("5");
    assert.ok(fish(TABLE[SEATED]) && !fish(TABLE[AWAY]));
    assert.ok(TABLE[SEATED].join("").split("f").length > TABLE[AWAY].join("").split("f").length, "the parent's green top only when seated");
  });
  test("the dragon is carried: three poles and three pairs of feet in every frame", () => {
    for (const f of DRAGON) {
      const poles = new Set(f.flatMap((r) => [...r].map((ch, x) => (ch === "a" ? x : -1)).filter((x) => x >= 0)));
      assert.equal(poles.size, 3);
      assert.ok(f.slice(-5).join(" ").match(/kk/g).length >= 6, "two feet each");
    }
  });
  test("every palette letter used is defined", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in I.LN_PAL, `${k}: ${ch}`);
  });
});
