// Valborg: the date, which scene plays when, where people stand and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "valborg-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && b.part; };
const base = { family: "clear", band: "cool", condition: "sunny", temperature: 9, wet: 0, part: "day", lastPhase: "night" };
const at = (phase, o = {}) => ({ ...base, phase, rising: phase === "dawn" || phase === "morning", ...o });
const small = at("night", { rising: true });

describe(`${ID}: the calendar`, () => {
  test("30 April 2027 to 2031, with no lead-up and no afterglow", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) assert.deepEqual([beat(y, 4, 29), beat(y, 4, 30), beat(y, 5, 1)], [null, "day", null], String(y));
  });
});

describe(`${ID}: what plays`, () => {
  const run = (ctx, st, n) => Array.from({ length: n }, () => I.planOf(ctx, st).scene);
  test("the parts of the day", () => {
    assert.deepEqual([small, at("dawn"), at("morning"), at("afternoon"), at("dusk"), at("night", { rising: false })].map((c) => I.sceneOf(c)),
      ["walk", "pile", "pile", ["caps", "pile"], ["light", "fire"], ["fire", "embers"]]);
  });
  test("in turn in the afternoon, the first and then the rest at dusk and night", () => {
    assert.deepEqual([0, 1, 2, 3].map((aft) => I.planOf(at("afternoon"), { aft }).scene), ["caps", "pile", "caps", "pile"]);
    assert.deepEqual([0, 1, 2].map((dusk) => I.planOf(at("dusk"), { dusk }).scene), ["light", "fire", "fire"]);
    assert.deepEqual([0, 1, 2, 3, 4].map((night) => I.planOf(at("night"), { night }).scene), ["fire", "fire", "fire", "embers", "embers"]);
    assert.equal(I.planOf(at("night"), { embers: true }).scene, "embers"); // the fire does not come back
    assert.equal(run(at("night"), { night: 1 }, 1)[0], "fire");
  });
  test("the last light of a date without a dusk: pile, light, then fire with the caps on", () => {
    const c = at("afternoon", { lastPhase: "afternoon" });
    assert.deepEqual([0, 1, 2, 3].map((last) => I.planOf(c, { last }).scene), ["pile", "light", "fire", "fire"]);
    assert.equal(I.planOf(c, {}).to, "full");
    assert.deepEqual(I.sceneOf(c), ["pile", "light", "fire"]);
  });
  test("the pile by the part of the day, and the fire at night in any case", () => {
    assert.deepEqual([small, at("dawn"), at("morning"), at("afternoon"), at("dusk")].map((c) => I.planOf(c).to), ["b4", "knee", "hip", "grown", "full"]);
    assert.equal(I.planOf(small).from, "b3");
    assert.equal(I.planOf(at("night")).lit, true);
    assert.equal(I.planOf(at("morning"), { lit: true }).lit, true);
  });
});

describe(`${ID}: weather`, () => {
  const w = (o) => I.weatherOf(at("dusk", o));
  test("the fire one step lower in rain, flat in a storm; snow only on the unlit pile; heat from 25 degrees", () => {
    assert.equal(I.pileState("full", true, w({}), false), "blaze");
    assert.equal(I.pileState("full", true, w({ family: "rain" }), false), "mid");
    assert.equal(I.pileState("full", true, w({ family: "storm" }), false), "flat");
    assert.equal(I.pileState("full", true, w({}), true), "slow");
    assert.equal(I.pileState("hip", false, w({ family: "snow" }), false), "hipn");
    assert.equal(I.pileState("full", true, w({ family: "snow" }), false), "blaze");
    assert.equal(w({ temperature: 24 }).hot, false);
    assert.equal(w({ temperature: 25 }).hot, true);
    assert.equal(w({ family: "rain" }).wear, "rain");
  });
  test("from the flames: one body on a small card, one and a half from 330 px, two from 400 px", () => {
    // the fire reaches 36 px from its middle, a body 8; a body is 16 px
    for (const [width, clear] of [[330, 24], [370, 24], [400, 32], [500, 32]]) {
      const sp = I.spotsOf(width, w({}), false);
      for (const n of ["old", "boy", "mother"]) assert.ok(sp[n] <= -44 - clear, `${width} ${n}`);
      for (const n of ["lighter", "curls", "alto", "red", "bass"]) assert.ok(sp[n] >= 44 + clear, `${width} ${n}`);
      assert.ok(sp.bass + I.pileAt(width, w({})) <= width - 12, `bass on a ${width} px card`);
      assert.ok(sp.mother + I.pileAt(width, w({})) >= 4, `mother on a ${width} px card`);
      // half behind one another, the old neighbour nearest the fire
      assert.ok(sp.old - sp.boy === 15 && sp.boy - sp.mother === 15);
    }
    const s = I.spotsOf(230, w({}), true);
    assert.ok(s.old <= -50 && s.boy <= -50 && s.red >= 50 && s.curls >= 50);
    assert.equal(s.alto, null);
    assert.equal(s.mother, null);
  });
  test("all upwind in a wind, a body farther from the flames in a storm", () => {
    for (const width of [330, 374, 500]) {
      const calm = I.spotsOf(width, w({ condition: "windy" }), false), storm = I.spotsOf(width, w({ family: "storm" }), false);
      for (const sp of [calm, storm]) for (const n of ["old", "boy", "mother", "lighter", "curls", "bass"]) assert.ok(sp[n] > 0, n);
      assert.equal(storm.old - calm.old, 44 - 36 + 16); // the flat fire reaches farther, and one body more
      assert.notEqual(calm.lighter, calm.boy);
      assert.ok(storm.bass + I.pileAt(width, w({ family: "storm" })) <= width - 4, `${width}`);
    }
  });
});

describe(`${ID}: sprites`, () => {
  test("every person has every pose; nothing is on the pile but brush", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      if (/^(curls|red|old|boy|mother|alto|bass|lighter)-/.test(name)) assert.equal(a.frames.length, I.POSES.length, name);
    }
    // the pile's frames hold only wood, green, ash, fire and snow
    for (const rows of I.ART.pile.frames) for (const r of rows) assert.match(r, /^[.oabcpketfEFhAHdnN]*$/);
  });
  test("the fire's light lies on one side of a figure, and the snow on its shoulders", () => {
    const at = (rows) => rows.flatMap((r) => [...r].map((c, x) => (c === "L" ? x : -1)).filter((x) => x >= 0));
    const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
    assert.ok(mean(at(I.ART["old-none-coat-litF"].frames[I.F.STAND])) > mean(at(I.ART["old-none-coat-litB"].frames[I.F.STAND])) + 2);
    const snow = I.ART["old-none-coat-snow"].frames[I.F.STAND];
    assert.match(snow[9].slice(5, 8), /[nN]/);
    assert.match(snow[9].slice(11, 14), /[nN]/);
  });
  test("every front face has two eyes and a mouth, the beard's too", () => {
    for (const who of ["bass", "alto", "red", "curls"]) {
      const rows = I.ART[`${who}-none-coat`].frames[I.F.FRONT];
      assert.ok(rows.some((r) => /k.k/.test(r)), `${who} eyes`);
      assert.ok(rows.join("").includes("m"), `${who} mouth`);
    }
  });
  test("the fire stands twice as high as a grown-up, the full pile a head above", () => {
    const high = (rows) => rows.length - rows.findIndex((r) => /[^.]/.test(r));
    const person = high(I.ART["mother-none-coat"].frames[I.F.STAND]);
    assert.ok(high(I.ART.pile.frames[I.STATES.full]) >= person + 4);
    assert.ok(high(I.ART.pile.frames[I.STATES.blaze[0]]) >= person * 2 - 4);
  });
});
