// Urzelnlauf: the last Sunday of January, which scene plays when, what the
// weather changes, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("urzelnlauf-ro");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (phase, o = {}) => ({ part: "day", phase, rising: false, family: "clear", band: "cold", temperature: 2, condition: "sunny", ...o });

describe("Urzelnlauf on the calendar", () => {
  test("the sample dates", () => {
    for (const [y, m, d] of [[2027, 1, 31], [2028, 1, 30], [2029, 1, 28], [2030, 1, 27], [2031, 1, 26]]) assert.deepEqual(beat(y, m, d), ["urzelnlauf-ro", "day"], `${y}`);
  });
  test("one day only, always a Sunday in the last week of January", () => {
    for (let y = 1990; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end, o.start);
      assert.equal(T.DAY.weekday(o.start), 0, `${y}`);
      const [, m, d] = T.DAY.ymd(o.start);
      assert.ok(m === 1 && d >= 25, `${y}: ${T.DAY.iso(o.start)}`);
    }
    assert.equal(beat(2027, 1, 30), null);
    assert.equal(beat(2027, 2, 1), null);
  });
  test("the fields of the show", () => {
    assert.equal(S.name, "Urzelnlauf");
    assert.deepEqual(S.region, ["Transilvania"]);
  });
});

describe("the story", () => {
  test("the scenes of each part of the day", () => {
    assert.deepEqual(I.sceneOf(ctx("night", { rising: true })), ["street"]);
    assert.deepEqual(I.sceneOf(ctx("dawn")), ["fry"]);
    assert.deepEqual(I.sceneOf(ctx("morning")), ["run", "parade"]);
    assert.deepEqual(I.sceneOf(ctx("afternoon")), ["doughnut", "visit"]);
    assert.deepEqual(I.sceneOf(ctx("dusk")), ["visit"]);
    assert.deepEqual(I.sceneOf(ctx("night")), ["street"]);
  });
  test("run first then parade; doughnut and visit in turn; the half doughnut from the second", () => {
    assert.equal(I.planOf(ctx("morning")).scene, "run");
    assert.equal(I.planOf(ctx("morning"), { run: true }).scene, "parade");
    assert.equal(I.planOf(ctx("afternoon"), { aft: 1 }).scene, "visit");
    assert.equal(I.planOf(ctx("afternoon"), { aft: 2 }).scene, "doughnut");
    assert.equal(I.planOf(ctx("afternoon")).half, false);
    assert.equal(I.planOf(ctx("afternoon"), { dough: 1 }).half, true);
  });
  test("the mask hangs alone in the small hours, with the tail at night", () => {
    assert.equal(I.planOf(ctx("night", { rising: true })).tail, false);
    assert.equal(I.planOf(ctx("night")).tail, true);
  });
  test("weather: no crack in a storm, wet strips in rain, hoods, shirtsleeves, the mask lifted when mild", () => {
    assert.equal(I.planOf(ctx("morning", { family: "storm" })).crack, false);
    assert.equal(I.planOf(ctx("morning", { family: "exceptional" })).crack, false);
    const r = I.planOf(ctx("morning", { family: "rain" }));
    assert.deepEqual([r.v, r.folk, r.crack], ["wet", "hood", true]);
    assert.equal(I.planOf(ctx("morning", { temperature: 10 })).lift, true);
    assert.equal(I.planOf(ctx("morning", { temperature: 4 })).lift, false);
    assert.equal(I.planOf(ctx("morning", { temperature: 27 })).folk, "sleeves");
    assert.equal(I.planOf(ctx("morning", { band: "freezing" })).breath, true);
  });
});

describe("sprite rules", () => {
  test("every frame of a sprite has one size", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const sizes = new Set(a.frames.map((f) => `${f[0].length}x${f.length}`));
      assert.equal(sizes.size, 1, name);
    }
  });
  test("the parade's room holds the hoop at its highest", () => {
    assert.ok(I.NEED.parade[1] >= 2 * I.ART.hoop.frames[0].length);
  });
  test("the lash is a thin line in one rope brown, no outline round it", () => {
    for (const n of ["lash", "lashKid", "lashShort"]) {
      const top = I.ART[n].frames[2].slice(0, 40).join("");
      assert.ok(top.includes("e") && !top.includes("k"), n);
    }
  });
  test("the tray has one doughnut fewer after each is taken", () => {
    const rings = (f) => I.ART.tray.frames[f].join("").split("DD..DD").length - 1;
    assert.deepEqual([0, 1, 2, 3].map(rings), [0, 1, 2, 3]);
  });
  test("no skin on an Urzel", () => {
    for (const [name, a] of Object.entries(I.ART)) if (/^(tall|two|kid)_/.test(name)) for (const f of a.frames) assert.ok(!f.join("").includes("s"), name);
  });
});
