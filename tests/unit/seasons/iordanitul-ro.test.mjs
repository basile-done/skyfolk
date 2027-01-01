// Iordănitul's date, the scenes of each part of the day, which Ion, the
// height of the lift, the walk of the bottom edge and the sprite rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("iordanitul-ro"), I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (phase, o = {}) => ({ part: "day", phase, rising: phase === "night" ? false : null, family: "clear", condition: "sunny", band: "mild", temperature: 2, ...o });

test("7 January 2027-2031, and no day before or after", () => {
  for (const y of [2027, 2028, 2029, 2030, 2031]) {
    assert.deepEqual(beat(y, 1, 7), ["iordanitul-ro", "day"]);
    assert.equal(beat(y, 1, 6), null);
    assert.equal(beat(y, 1, 8), null);
  }
});

test("the scenes of each part of the day, the afternoon's in turn", () => {
  const run = (phase, o) => [0, 1, 2, 3].map((n) => I.planOf(ctx(phase, o), n));
  assert.deepEqual(run("night", { rising: true }), ["still", "still", "still", "still"]);
  assert.deepEqual(run("dawn"), ["gather", "gather", "gather", "gather"]);
  assert.deepEqual(run("morning"), ["lift", "lift", "lift", "lift"]);
  assert.deepEqual(run("afternoon"), ["lift", "girl", "thanks", "lift"]);
  assert.deepEqual(run("dusk"), ["dance", "dance", "dance", "dance"]);
  assert.deepEqual(run("night"), ["still", "still", "still", "still"]);
});

test("the stout Ion high in the morning, the old one to the chest; low in a storm, on a narrow card or under a low band", () => {
  assert.equal(I.ionOf(ctx("morning")), "ion1");
  assert.equal(I.ionOf(ctx("afternoon")), "ion2");
  assert.equal(I.highOf(ctx("morning"), 3, 120), true);
  assert.equal(I.highOf(ctx("afternoon"), 3, 120), false);
  assert.equal(I.highOf(ctx("morning", { family: "storm", condition: "lightning-rainy" }), 3, 120), false);
  assert.equal(I.highOf(ctx("morning"), 2, 120), false);
  assert.equal(I.highOf(ctx("morning"), 3, 80), false);
});

test("the walk: a lift by day, a crossing at dawn, the dog at night", () => {
  for (const p of ["morning", "afternoon", "dusk"]) assert.equal(I.walkOf(ctx(p)), "lift", p);
  assert.equal(I.walkOf(ctx("dawn")), "cross");
  assert.equal(I.walkOf(ctx("night")), "dog");
  assert.equal(I.walkOf(ctx("night", { rising: true })), "dog");
});

test("weather: hoods in rain, shirts from 25 degrees, open coats from 8", () => {
  const L = (o) => I.looksOf(ctx("morning", o));
  assert.equal(L({}).mode, "coat");
  assert.equal(L({ temperature: 8 }).mode, "open");
  assert.equal(L({ temperature: 24 }).mode, "open");
  assert.equal(L({ temperature: 25 }).mode, "shirt");
  assert.equal(L({ family: "rain" }).mode, "hood");
  assert.equal(L({ family: "exceptional" }).storm, true);
  assert.equal(L({ family: "snow" }).snow, true);
});

test("every sheet's frames are one size, and no umbrella anywhere", () => {
  for (const [name, a] of Object.entries(S.art)) {
    assert.doesNotMatch(name, /umbrella/);
    const f0 = a.frames[0];
    for (const f of a.frames) {
      assert.equal(f.length, f0.length, name);
      assert.ok(f.every((r) => r.length === f0[0].length), name);
    }
  }
});

test("the pail stands upright in every frame: its rim level", () => {
  for (const f of S.art.pail.frames) {
    const rim = f.findIndex((r) => r.includes("MMM"));
    assert.ok(rim > 0);
    assert.ok(f[f.length - 1].includes("NNN"));
  }
});

test("snow lies on shoulders, never on a cap or a head", () => {
  const snowy = Object.entries(S.art).filter(([n]) => /^(pail|knock|lad|drum|ion1|ion2|wife|girl|ring|lift\d\w+)Snow_/.test(n));
  assert.ok(snowy.length > 20);
  for (const [name, a] of snowy) {
    for (const f of a.frames) assert.ok(f.slice(0, name.startsWith("lift") ? 27 : 12).every((r) => !r.includes("n")), name);
  }
});

test("rain puts no hood on Ion: he keeps his fur cap", () => {
  const bare = (mode) => S.art[`ion1_${mode}0`].frames[0].slice(0, 11).join("");
  assert.equal(bare("hood"), bare("coat"));
});

test("every lift is the two-man lift", () => {
  const lifts = Object.keys(S.art).filter((n) => /^lift/.test(n));
  assert.ok(lifts.length > 0);
  assert.ok(lifts.every((n) => n.startsWith("lift2")), lifts.join());
});
