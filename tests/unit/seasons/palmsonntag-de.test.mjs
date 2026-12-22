// Palmsonntag (Germany): the window on the calendar (Western Palm Sunday,
// one day), the scene of each part of the day, what the weather changes, and
// the sprite rules (the bundle on its pole taller than the child, the plain
// cross, the priest without a face, no donkey).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("palmsonntag-de");
const { ART, CROSS, PRIEST, CHURCH, LEAN, BEAR_W, BEAR_H, WET_W, WET_H, MODES, KINDS, bundle, bear, child, plan, flipFor } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const count = (f, ch) => f.join("").split(ch).length - 1;
const top = (rows) => rows.findIndex((r) => /[^.]/.test(r));
const bottom = (rows) => rows.length - 1 - [...rows].reverse().findIndex((r) => /[^.]/.test(r));
const ctx = (o = {}) => ({ part: "day", phase: "morning", family: "clear", band: "mild", condition: "sunny", ...o });
const SAMPLES = { 2027: [3, 21], 2028: [4, 9], 2029: [3, 25], 2030: [4, 14], 2031: [4, 6] };

describe("Palmsonntag on the calendar", () => {
  test("Palm Sunday, Western Easter − 7, in the research's sample years", () => {
    for (const [y, [m, d]] of Object.entries(SAMPLES)) {
      const n = T.DAY.num(+y, m, d);
      assert.deepEqual(beat(+y, m, d), ["palmsonntag-de", "day", 0], `${y}-${m}-${d}`);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
    }
  });
  test("one day: no lead-up and no afterglow", () => {
    for (const [y, [m, d]] of Object.entries(SAMPLES)) {
      const n = T.DAY.num(+y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: Saturday`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y}: Monday`);
    }
  });
  test("through the card with the others switched off; its own switch turns it off", () => {
    const at = (date, cfg = only("palmsonntag-de")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-21"), ["palmsonntag-de", "day"]);
    assert.equal(at("2027-03-21", { seasons: { ...only("palmsonntag-de").seasons, "palmsonntag-de": false } }), null);
  });
});

describe("Palmsonntag: the scene of each part of the day", () => {
  test("small hours and dawn wait, the morning goes to church, the afternoon is at home, dusk and night by the lamp", () => {
    const scene = (phase, rising) => plan(ctx({ phase, rising })).scene;
    assert.equal(scene("night", true), "waiting");
    assert.equal(scene("dawn"), "waiting");
    assert.equal(scene("morning"), "church");
    assert.equal(scene("afternoon"), "home");
    assert.equal(scene("dusk"), "lamp");
    assert.equal(scene("night", false), "lamp");
  });
  test("a grown-up looks in during the small hours, a child at dawn", () => {
    assert.equal(plan(ctx({ phase: "night", rising: true })).who, "mother");
    assert.equal(plan(ctx({ phase: "dawn" })).who, "girl");
  });
  test("weather: rain under an umbrella, snow held higher, wind streaming; a storm hurries", () => {
    const mode = (family, condition) => plan(ctx({ family, condition })).mode;
    assert.equal(mode("rain", "rainy"), "rain");
    assert.equal(mode("storm", "lightning-rainy"), "rain");
    assert.equal(mode("snow", "snowy"), "snow");
    assert.equal(mode("partly", "windy"), "wind");
    assert.equal(mode("clear", "sunny"), "calm");
    assert.equal(mode("fog", "fog"), "calm");
    assert.ok(plan(ctx({ family: "storm", condition: "lightning" })).speed > plan(ctx()).speed);
  });
  test("a door faces the side with room", () => {
    assert.equal(flipFor({ x: 300, w: 60 }, 0, 400, 130), false);
    assert.equal(flipFor({ x: 20, w: 60 }, 0, 400, 130), true);
  });
});

describe("Palmsonntag: sprites", () => {
  test("the bundle: silver catkins, box, coloured ribbons on a long pole", () => {
    for (const w of ["calm", "wind", "rain"]) {
      const b = bundle(w);
      assert.ok(count(b, "n") >= 8 && count(b, "Q") >= 15, `${w}: catkins and box`);
      for (const ch of ["r", "u", "y"]) assert.ok(count(b, ch) >= 3, `${w}: a ${ch} ribbon`);
      assert.ok(b.slice(26).every((r) => r[6] === "x"), `${w}: the pole`);
    }
  });
  test("the pole with its bundle is more than twice the child's height, in every weather", () => {
    const tall = child("boy");
    for (const w of ["calm", "wind", "rain"]) assert.ok(bundle(w).length > 2 * tall.length);
    assert.ok(LEAN.every((f) => bottom(f) - top(f) > 2 * tall.length));
  });
  test("every walker's frames: one size per weather; snow lifts the bundle; rain brings the umbrella", () => {
    for (const k of KINDS) for (const m of MODES) {
      const frames = ART[`${k}_${m}`].frames;
      assert.equal(frames.length, 7);
      for (const f of frames) assert.deepEqual([f[0].length, f.length], m === "rain" ? [WET_W, WET_H] : [BEAR_W, BEAR_H], `${k} ${m}`);
    }
    const pole = (m) => { const f = bear("boy", m, 5); return Math.max(...f.map((r, y) => (r[11] === "x" ? y : -1))); };
    assert.ok(pole("snow") < pole("calm"), "held higher in snow");
    assert.ok(count(bear("boy", "rain", 5).slice(0, 8), "u") > 40, "the umbrella over the bundle");
  });
  test("the cross is small and plain; the priest has no face detail; the church carries its cross; no donkey", () => {
    assert.deepEqual([CROSS[0].length, CROSS.length], [5, 7]);
    assert.ok(/^[.a]+$/.test(CROSS.join("")));
    assert.ok(PRIEST[0].every((r) => !r.includes("k")), "no eyes, no mouth");
    assert.ok(CHURCH.every((f) => count(f.slice(0, 3), "C") === 5));
    assert.ok(!Object.keys(ART).some((n) => /donkey|esel|christ/i.test(n)));
  });
});
