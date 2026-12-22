// Carnaval de Dunkerque: the window on the calendar (a lead day, then the
// Sunday, Monday and Tuesday before Ash Wednesday), the story's choices per
// part, time of day and weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "carnaval-de-dunkerque-fr";
const S = T.season(ID), I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (n) => { const b = T.resolveDate(n, [S]); return b && [b.id, b.part, b.dayIndex]; };
const day = (y, m, d) => T.DAY.num(y, m, d);
const FIRST = [[2027, 2, 7], [2028, 2, 27], [2029, 2, 11], [2030, 3, 3], [2031, 2, 23]];

describe("Carnaval de Dunkerque on the calendar", () => {
  test("the lead day, the three days and nothing after, in the five sample years", () => {
    for (const [y, m, d] of FIRST) {
      const n = day(y, m, d);
      assert.equal(beat(n - 2), null, `${y}: two days before`);
      assert.deepEqual(beat(n - 1), [ID, "lead", 0], `${y}: the Saturday`);
      for (const i of [0, 1, 2]) assert.deepEqual(beat(n + i), [ID, "day", i], `${y}: day ${i}`);
      assert.equal(beat(n + 3), null, `${y}: Ash Wednesday`);
    }
  });
  test("every year 2000–2100: three days from a Sunday", () => {
    for (let y = 2000; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end - o.start, 2, `${y}`);
      assert.equal(T.DAY.weekday(o.start), 0, `${y}: ${T.DAY.iso(o.start)}`);
    }
  });
  test("the facts: the French calendar, Hauts-de-France, the other names, snow caps; seasonal_preview picks each part", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Hauts-de-France"]);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.snowCaps, true);
    const pick = (pv) => { const b = T.seasonFor(card({ shows: { cultures: ["france"] }, seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead`), ["lead", 0]);
    assert.deepEqual(pick(`${ID}:day:2`), ["day", 2]);
  });
  test("La Chandeleur never meets the lead day or the three days, 2027 to 2031", () => {
    const C = T.season("chandeleur-fr");
    for (const [y, m, d] of FIRST) for (let k = -1; k <= 2; k++) assert.equal(T.resolveDate(day(y, m, d) + k, [C]), null, `${y}: ${k}`);
  });
});

describe("the story", () => {
  const PHASES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
  const ctx = (part, phase = "afternoon", rising = false, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase, rising, ...extra });
  const scenes = (part) => PHASES.map(([p, r]) => I.plan(ctx(part, p, r)).scene);
  test("the scene of each part and time of day", () => {
    assert.deepEqual(scenes("lead"), ["waiting", "waiting", "dressing", "dressing", "dressing", "dressing"]);
    assert.deepEqual(scenes("day"), ["quiet", "quiet", "gather", "herrings", "rigodon", "ball"]);
    for (const s of [...scenes("lead"), ...scenes("day")]) assert.ok(I.SCENES.includes(s), s);
    assert.equal(I.plan({ part: "day" }).scene, "herrings", "no phase: the afternoon");
  });
  test("the three days are told alike", () => {
    for (const [p, r] of PHASES) for (const i of [1, 2]) assert.equal(I.plan(ctx("day", p, r, { dayIndex: i })).scene, I.plan(ctx("day", p, r)).scene);
  });
  test("in the afternoon the march and the herrings take turns, the march first", () => {
    const P = I.plan(ctx("day"));
    assert.equal(P.opener, "march");
    assert.deepEqual([0, 1, 2, 3].map((n) => I.plan(ctx("day"), n).play), ["march", "herrings", "march", "herrings"]);
    assert.equal(I.plan(ctx("day", "dusk")).opener, undefined);
  });
  test("the weather: umbrellas when wet, hats held in a wind, steam in the cold, fewer herrings in a storm", () => {
    const w = (family, band = "mild", condition = "sunny") => I.plan(ctx("day", "afternoon", false, { family, band, condition }));
    assert.equal(w("rain", "mild", "rainy").wet, true);
    assert.equal(w("clear").wet, false);
    assert.ok(w("partly", "mild", "windy").wind >= 2);
    assert.equal(w("clear", "freezing").steam, true);
    assert.equal(w("clear", "cold").steam, true);
    assert.equal(w("clear", "hot").steam, false);
    assert.equal(w("clear", "freezing").breath, true);
    assert.ok(w("storm", "mild", "lightning").herrings < w("clear").herrings);
    assert.equal(w("storm", "mild", "lightning").hurry, true);
    assert.equal(w("snow", "cold", "snowy").snow, true);
  });
});

describe("the sprites", () => {
  test("faces are one plain skin tone; the only colour on one is a small dab on a cheek", () => {
    for (const w of I.KD_WHO) assert.ok(!w.cheek || ["p", "r"].includes(w.cheek), w.cheek);
    assert.equal(S.art.rev0.pal.s, "#f3c39c");
  });
  test("the ranks: walking, pushing, kneeling and reaching are all different pictures", () => {
    const f = (pose, o = {}) => I.kdBlock(6, pose, o).join("\n");
    const all = [f("link"), f("push"), f("hands"), f("kneel"), f("kneelUp"), f("up"), f("reach", { alt: 0 })];
    assert.equal(new Set(all).size, all.length);
  });
  test("every frame of a sheet has the same size", () => {
    for (const [k, d] of Object.entries(S.art)) for (const f of d.frames) assert.deepEqual([f.length, f[0].length], [d.frames[0].length, d.frames[0][0].length], k);
  });
});
