// Târgul de la Negreni's dates, the scenes of each part of the day, what lies
// on the blanket, the walk without a wide card, the weather's looks and the
// sprite rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("targul-de-la-negreni-ro"), I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, phase, o = {}) => ({ part, dayIndex, phase, rising: phase === "night" ? false : null, family: "clear", condition: "sunny", band: "mild", temperature: 13, ...o });

test("the weekend that ends with October's second Sunday, Thursday and Friday before, nothing after", () => {
  for (const [y, m, d] of [[2027, 10, 9], [2028, 10, 7], [2029, 10, 13], [2030, 10, 12], [2031, 10, 11]]) {
    const n = new Date(Date.UTC(y, m - 1, d));
    assert.equal(n.getUTCDay(), 6);
    const at = (k) => { const q = new Date(n.getTime() + k * 864e5); return beat(q.getUTCFullYear(), q.getUTCMonth() + 1, q.getUTCDate()); };
    assert.deepEqual(at(0), ["targul-de-la-negreni-ro", "day", 0]);
    assert.deepEqual(at(1), ["targul-de-la-negreni-ro", "day", 1]);
    assert.deepEqual(at(-2), ["targul-de-la-negreni-ro", "lead", 0]);
    assert.deepEqual(at(-1), ["targul-de-la-negreni-ro", "lead", 1]);
    assert.equal(at(-3), null);
    assert.equal(at(2), null);
  }
});

test("the table of scenes, day by day and part of the day", () => {
  const cells = (part, k) => [["night", { rising: true }], ["dawn"], ["morning"], ["afternoon"], ["dusk"], ["night"]].map(([p, o]) => I.sceneOf(ctx(part, k, p, o)).join("+"));
  assert.deepEqual(cells("lead", 0), ["field", "arrive", "lay-out", "lay-out+first-buyer", "covered", "covered"]);
  assert.deepEqual(cells("lead", 1), ["covered", "uncover", "lay-out", "lay-out+first-buyer", "covered", "covered"]);
  assert.deepEqual(cells("day", 0), ["covered", "uncover", "fair", "fair+train+beads", "fair", "covered"]);
  assert.deepEqual(cells("day", 1), ["covered", "uncover", "fair", "fair+train+beads", "pack", "field"]);
});

test("in turn: fair, train, beads", () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.planOf(ctx("day", 0, "afternoon"), n)), ["fair", "train", "beads", "fair", "train"]);
});

test("the row grows on the lead days", () => {
  const r = (k, p) => I.rowOf(ctx("lead", k, p));
  assert.equal(r(0, "morning").from.plates, 0);
  assert.equal(r(0, "morning").to.plates, 2);
  assert.deepEqual([r(0, "afternoon").to.plates, r(0, "afternoon").to.clock], [4, true]);
  assert.deepEqual([r(1, "morning").to.plates, r(1, "morning").to.cloth, r(1, "morning").to.chair], [4, true, true]);
  assert.deepEqual([r(1, "afternoon").to.plates, r(1, "afternoon").to.mill], [6, true]);
});

test("the weekend's row: one plate fewer a sale, never under two, the clock sold on Sunday, gone in pack", () => {
  const r = (k, p, st) => I.rowOf(ctx("day", k, p), st).to;
  assert.equal(r(0, "morning", {}).plates, 6);
  assert.equal(r(0, "morning", { plates: 4 }).plates, 4);
  assert.equal(r(0, "morning", { plates: 0 }).plates, 2);
  assert.equal(r(1, "afternoon", {}).clock, true);
  assert.equal(r(1, "afternoon", { clockSold: true }).clock, false);
  assert.equal(r(0, "afternoon", { clockSold: true }).clock, true);
  assert.equal(r(1, "dusk", {}).clock, false);
});

test("the walk without a wide card", () => {
  const w = (part, k, p, o) => I.walkOf(ctx(part, k, p, o));
  for (const p of ["morning", "afternoon", "dusk"]) assert.equal(w("day", 0, p), "buyers");
  assert.equal(w("day", 1, "dawn"), "seller");
  assert.equal(w("lead", 0, "dawn"), "seller");
  assert.equal(w("lead", 0, "morning"), "seller");
  assert.equal(w("lead", 1, "dusk"), "hedgehog");
  assert.equal(w("day", 0, "night"), "hedgehog");
  assert.equal(w("day", 0, "night", { rising: true }), "hedgehog");
});

test("weather: rain, storm, wind, frost, heat from 25 degrees", () => {
  const L = (o) => I.looksOf(ctx("day", 0, "morning", o));
  assert.equal(L({ family: "rain" }).rain, true);
  assert.equal(L({ family: "storm" }).storm, true);
  assert.equal(L({ family: "exceptional" }).storm, true);
  assert.equal(L({ condition: "windy" }).windy, true);
  assert.equal(L({ family: "snow" }).snow, true);
  assert.equal(L({ band: "freezing" }).frost, true);
  assert.equal(L({ temperature: 25 }).hot, true);
  assert.equal(L({ temperature: 24 }).hot, false);
});

test("every sheet's frames are one size, and nobody gets an umbrella", () => {
  for (const [name, a] of Object.entries(S.art)) {
    for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, name);
      assert.ok(f.every((r) => r.length === a.frames[0][0].length), name);
    }
    assert.ok(!/umbrella/i.test(name), name);
  }
});
