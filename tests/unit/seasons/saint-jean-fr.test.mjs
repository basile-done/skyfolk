// The Feux de la Saint-Jean: the dates, which scene plays when, what the date
// remembers, the pile's steps, the fire by the part of the day, the green's
// widths and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "saint-jean-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && b.part; };
const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", band: "mild", condition: "sunny", temperature: 18, phase: "night", rising: false, ...o });
// small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const row = (st, o) => CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising, ...o }), st));
const scenes = (st, o) => row(st, o).map((p) => p.scene);
const LEAD = { part: "lead", dayIndex: 0 }, D24 = { dayIndex: 1 };

describe(`${ID}: the calendar`, () => {
  test("22 to 24 June, 2027 to 2031: one day of lead-up, two days, no afterglow", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) assert.deepEqual([21, 22, 23, 24, 25].map((d) => beat(y, 6, d)), [null, "lead", "day", "day", null], String(y));
  });
});

describe(`${ID}: what plays`, () => {
  test("the table of the three days, from a fresh date", () => {
    assert.deepEqual(scenes({}, LEAD), ["asleep", "asleep", "bring", "bring", "bring", "asleep"]);
    assert.deepEqual(scenes({}), ["asleep", "asleep", "bring", "top", "light", "ring"]);
    assert.deepEqual(scenes({}, D24), ["glow", "herbs", "ashes", "ashes", "hang", "hang"]);
  });
  test("light once; ring and jump, ashes and hang, in turn", () => {
    assert.deepEqual(I.sceneOf(ctx({ phase: "dusk" })), ["light", "ring"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night" })), ["ring", "jump"]);
    assert.deepEqual(I.sceneOf(ctx({ ...D24, phase: "afternoon" })), ["ashes", "hang"]);
  });
  test("a storm: no ring, no jump, everybody at the fire", () => {
    for (const phase of ["dusk", "night"]) for (const st of [{ lit: true }, { lit: true, last: "ring" }]) assert.equal(I.planOf(ctx({ phase, family: "storm" }), st).scene, "warm");
  });
  test("rain jumps, over embers only", () => {
    const p = I.planOf(ctx({ family: "rain" }), { last: "ring" });
    assert.equal(p.scene, "jump");
    assert.equal(p.fire, "emb");
  });
  test("the pile's steps", () => {
    const level = (o) => I.planOf(ctx(o)).level;
    assert.deepEqual(["morning", "afternoon", "dusk"].map((phase) => level({ ...LEAD, phase })), [1, 2, 3]);
    assert.equal(level({ phase: "morning" }), 3);
    assert.equal(level({ ...LEAD, phase: "night", rising: true }), 1);
    assert.equal(level({ ...LEAD, phase: "night" }), 3);
    assert.equal(level({ phase: "dawn", rising: true }), 3);
  });
  test("the fire: full at dusk, knee high at night, lower in rain and heat, leaning in the wind", () => {
    const fire = (o) => I.planOf(ctx(o), { lit: true }).fire;
    assert.equal(fire({ phase: "dusk" }), "full");
    assert.equal(fire({ phase: "night" }), "low");
    assert.equal(fire({ phase: "dusk", family: "rain" }), "mid");
    assert.equal(fire({ phase: "night", temperature: 27 }), "lower");
    assert.equal(fire({ phase: "dusk", condition: "windy" }), "fullR");
    for (const name of ["full", "mid", "low", "lower", "catch", "fullR", "lowR"]) assert.ok(Array.isArray(I.STATES[name]), name);
  });
  test("the bunch already hangs in the evening, not in the afternoon", () => {
    assert.equal(I.planOf(ctx({ ...D24, phase: "dusk" })).bunch, true);
    assert.equal(I.planOf(ctx({ ...D24, phase: "night" })).bunch, true);
    assert.equal(I.planOf(ctx({ ...D24, phase: "afternoon" }), { last: "ashes" }).bunch, false);
  });
});

describe(`${ID}: the green and the figures`, () => {
  test("none under 200 px, a ring from 260 px, the garden and door inside it", () => {
    assert.equal(I.stageOn(199), null);
    assert.equal(I.stageOn(240).ring, false);
    assert.equal(I.stageOn(374).ring, true);
    for (const w of [200, 240, 300, 374, 600]) {
      const st = I.stageOn(w), h = I.homeAt(st.w);
      assert.ok(h.bed >= 0 && h.door + 32 <= st.w && h.bed + h.step * 6 <= h.door, String(w));
    }
  });
  test("a ring of seven fits its green with a place to spare at each end", () => {
    for (const w of [260, 300, 374, 600]) {
      const st = I.stageOn(w);
      assert.equal(I.RING.length, 7);
      assert.ok(4 * st.gap + 16 <= st.half, String(w));
      assert.ok(I.ringLift(0, st.gap) > I.ringLift(3 * st.gap, st.gap));
    }
  });
  test("each walk's four frames stand side by side; a wind sheet and the bundle's poses are there", () => {
    for (const l of ["w", "f", "b", "c", "p", "d", "rn", "pl"]) assert.deepEqual([1, 2, 3].map((i) => I.F[`${l}${i}`] - I.F[`${l}0`]), [1, 2, 3], l);
    assert.ok(I.POSES.c0.load && !I.POSES.w0.load);
    for (let i = 0; i < 6; i++) assert.ok(Array.isArray(I.STATES[`burn${i}`]) && Array.isArray(I.STATES[`burn${i}R`]), String(i));
  });
  test("no veil, no saint: seven of the village, and the sheets all have every pose", () => {
    assert.deepEqual(Object.keys(I.FOLK).sort(), ["bo", "gf", "gi", "mo", "st", "ym", "yw"]);
    for (const k of Object.keys(I.FOLK)) assert.equal(I.ART[k].frames.length, Object.keys(I.POSES).length, k);
  });
});

describe(`${ID}: what is seen`, () => {
  test("the ring stands with a gap at the fire's middle, behind and in front", () => {
    assert.equal(I.RING_AT.length, I.RING.length);
    for (const deg of I.RING_AT) {
      assert.ok(Math.min(deg, 360 - deg) >= 30 && Math.abs(deg - 180) >= 30, String(deg));
      assert.equal(I.behind((deg * Math.PI) / 180), 0);
    }
    assert.ok(I.behind(Math.PI) > 0.999);
    assert.equal(I.behind(0), 0);
  });
  test("wood and ash change at once, flames cross-fade", () => {
    const first = (name) => [].concat(I.STATES[name])[0];
    assert.equal(I.fadeMs(first("p1"), "p2", 900), 0);
    assert.equal(I.fadeMs(first("p5"), "catch", 900), 0);
    assert.equal(I.fadeMs(first("burn5"), "full", 900), 0);
    assert.equal(I.fadeMs(first("full"), "emb", 900), 900);
    assert.equal(I.fadeMs(first("emb"), "low", 900), 900);
  });
  test("along the bottom: the dance on the night of the 23rd only", () => {
    assert.equal(I.dancesBelow(ctx({ phase: "dusk" })), true);
    assert.equal(I.dancesBelow(ctx({ phase: "night" })), true);
    for (const o of [{ phase: "night", rising: true }, { phase: "morning" }, { ...LEAD, phase: "dusk" }, { ...LEAD, phase: "night" }, { ...D24, phase: "night" }]) assert.equal(I.dancesBelow(ctx(o)), false, JSON.stringify(o));
  });
  test("the hill is low at its ends", () => {
    assert.equal(I.hillAt(0, 372), 20);
    assert.ok(I.hillAt(136, 372) <= 8);
  });
});
