// Sântoader's dates, the scenes of each part of the day, their turns, the
// weather's looks and the sprite rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("santoader-ro"), I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, phase, o = {}) => ({ part, phase, rising: phase === "night" ? false : null, family: "clear", condition: "sunny", band: "mild", temperature: 8, ...o });

test("Saturdays 2027-2031, the Friday before, nothing after", () => {
  for (const [y, m, d] of [[2027, 3, 20], [2028, 3, 4], [2029, 2, 24], [2030, 3, 16], [2031, 3, 1]]) {
    const n = new Date(Date.UTC(y, m - 1, d));
    assert.equal(n.getUTCDay(), 6);
    assert.deepEqual(beat(y, m, d), ["santoader-ro", "day", 0]);
    const at = (k) => { const q = new Date(n.getTime() + k * 864e5); return beat(q.getUTCFullYear(), q.getUTCMonth() + 1, q.getUTCDate()); };
    assert.deepEqual(at(-1), ["santoader-ro", "lead", 0]);
    assert.equal(at(-2), null);
    assert.equal(at(1), null);
  }
});

test("the Friday: the digging before sunrise, the steeping, the grooming, the stable", () => {
  const one = (phase, o) => I.sceneOf(ctx("lead", phase, o));
  assert.deepEqual(one("night", { rising: true }), ["stable"]);
  assert.deepEqual(one("dawn"), ["dig"]);
  assert.deepEqual(one("morning"), ["steep"]);
  assert.deepEqual(one("afternoon"), ["groom"]);
  assert.deepEqual(one("dusk"), ["groom"]);
  assert.deepEqual(one("night"), ["stable"]);
});

test("the Saturday: wash and parade in turn, parade and parting in turn, wash then the choosing at dusk", () => {
  const run = (phase) => [0, 1, 2, 3].map((n) => I.planOf(ctx("day", phase), n));
  assert.deepEqual(run("morning"), ["wash", "parade", "wash", "parade"]);
  assert.deepEqual(run("afternoon"), ["parade", "parting", "parade", "parting"]);
  assert.deepEqual(run("dusk"), ["wash", "best-horse", "best-horse", "best-horse"]);
  assert.deepEqual(run("dawn"), ["groom", "groom", "groom", "groom"]);
  assert.deepEqual(run("night"), ["plaits", "plaits", "plaits", "plaits"]);
  assert.deepEqual(I.sceneOf(ctx("day", "night", { rising: true })), ["stable"]);
});

test("the walk along the edge has the sister only on Saturday from morning to dusk", () => {
  assert.equal(I.withSister(ctx("day", "morning")), true);
  assert.equal(I.withSister(ctx("day", "dusk")), true);
  for (const c of [ctx("day", "dawn"), ctx("day", "night"), ctx("day", "night", { rising: true }), ctx("lead", "morning")]) assert.equal(I.withSister(c), false);
});

test("weather: hoods in rain and storm, wet and storm horses, sweat from 25 degrees", () => {
  const L = (o) => I.looksOf(ctx("day", "morning", o));
  assert.deepEqual([L({}).hood, L({}).horse, L({}).hot], [false, "dry", false]);
  assert.equal(L({ family: "rain", condition: "rainy" }).horse, "wet");
  assert.equal(L({ family: "rain" }).hood, true);
  assert.equal(L({ family: "storm" }).horse, "storm");
  assert.equal(L({ family: "exceptional" }).horse, "storm");
  assert.equal(L({ family: "cloudy", condition: "windy" }).horse, "wind");
  assert.equal(L({ family: "snow" }).snow, true);
  assert.equal(L({ temperature: 25 }).hot, true);
  assert.equal(L({ temperature: 24 }).hot, false);
});

test("the widths: the wash has a form from 170 px, the choosing from 240", () => {
  assert.deepEqual(I.need.wash, [360, 240, 170]);
  assert.deepEqual(I.need["best-horse"], [340, 240]);
  assert.deepEqual(I.need.groom, [200]);
});

test("every sheet's frames are one size", () => {
  for (const [name, a] of Object.entries(S.art)) for (const f of a.frames) {
    assert.equal(f.length, a.frames[0].length, name);
    assert.ok(f.every((r) => r.length === a.frames[0][0].length), name);
  }
});

test("under the eaves the mother's wall is the higher one", () => {
  for (const snow of ["", "Snow"]) assert.equal(S.art[`wallHigh${snow}`].frames[0].length, S.art[`wall${snow}`].frames[0].length + 9);
});

test("the parting is one pixel wide in a closed dark crown", () => {
  const f = S.art.parting.frames[3];
  const row = f.find((r) => r.includes("hhhshhhh"));
  assert.ok(row, "one skin pixel between the two sides");
  assert.ok(f.indexOf(f.find((r) => r.includes("ohhhhhho"))) < f.indexOf(row), "the crown is closed above it");
});

test("wishing, she looks from the held hair end down to it", () => {
  assert.notDeepEqual(S.art.elder.frames[12], S.art.elder.frames[21]);
});

test("the girl and the stool sit below the mother's face in every frame", () => {
  const face = (f) => f.slice(0, 12).map((r) => r.slice(11, 21)).join();
  const all = S.art.parting.frames;
  for (const [n, f] of all.entries()) assert.equal(face(f), face(all[0]), `frame ${n}`);
});

test("looking down at her hair she keeps a mouth and a chin clear of it", () => {
  for (const name of ["elder", "elderWind", "elderWet"]) {
    const f = S.art[name].frames[21], y = f.findIndex((r) => r.includes("m"));
    const x = f[y].indexOf("m");
    assert.equal(f[y].slice(x - 2, x + 2), "ssms", name);
    assert.equal(f[y + 1].slice(x - 1, x + 2), "sss", name);
  }
});
