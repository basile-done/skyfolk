// Georgiritt (Germany, Bavaria): Easter Monday, no lead-up or afterglow; the
// scene per time of day; what the weather changes; the column of the ride;
// the dance's ring, step in and way off; the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "georgiritt-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Georgiritt on the calendar", () => {
  test("Easter Monday 2027 to 2031, and no day before or after", () => {
    for (const [y, m, d] of [[2027, 3, 29], [2028, 4, 17], [2029, 4, 2], [2030, 4, 22], [2031, 4, 14]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(T.resolveDate(T.DAY.num(y, m, d) - 1, [S]), null, `${y}: Easter Sunday`);
      assert.equal(T.resolveDate(T.DAY.num(y, m, d) + 1, [S]), null, `${y}: Tuesday`);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.deepEqual(S.aka, ["Traunsteiner Georgiritt"]);
    assert.equal(S.version, 4);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("one scene per time of day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["doze", "plait", "ride", "dance", "home", "late"]);
    assert.deepEqual([...I.SCENES], ["doze", "plait", "ride", "dance", "home", "late"]);
  });
  test("the weather: blankets, arcade, snow, heat, storm, lanterns", () => {
    for (const family of ["rain", "storm", "snow"]) assert.equal(I.plan(ctx({ family })).blanket, true, family);
    assert.equal(I.plan(ctx()).blanket, false);
    assert.equal(I.plan(ctx({ family: "rain" })).arcade, true);
    assert.ok(I.plan(ctx({ family: "snow", band: "freezing" })).speed < I.plan(ctx()).speed);
    assert.ok(I.plan(ctx({ band: "hot" })).speed < I.plan(ctx()).speed);
    assert.equal(I.plan(ctx({ band: "hot" })).stopAtFoot, true);
    assert.ok(I.plan(ctx({ family: "storm" })).gap < 1);
    assert.equal(I.plan(ctx({ family: "fog" })).lantern, true);
    assert.equal(I.plan(ctx({ family: "fog" })).lit, true);
    assert.equal(I.plan(ctx()).lantern, false);
  });
  test("the column: the led horse, two riders a horse apart, the team before its wagon", () => {
    for (const gap of [1, 0.88]) {
      const c = I.column(gap);
      assert.ok(c.horse > c.lead && c.team > c.rider2 + 40);
      // nose to tail a horse (44 px of its 48) is free before each rider
      assert.ok(c.rider1 - c.horse >= 48 + 40 && c.rider2 - c.rider1 >= 48 + 40, `${gap}`);
      assert.equal(c.wagon - c.team, 52);
    }
  });
  test("the ride keeps its slow walk on a card; without cards it crosses any screen in about a minute at most", () => {
    const { speed } = I.plan(ctx({ family: "snow", band: "freezing" }));
    assert.equal(I.rideSpeed(speed, 1600, true), speed);
    for (const w of [390, 1280, 1920, 3840]) {
      const len = w + 46 + I.column(1).rider2, v = I.rideSpeed(speed, len, false);
      assert.ok(v >= speed && v <= 70 && len / v <= 62, `${w} px: ${Math.round(len / v)} s`);
    }
  });
  test("the dance: the ring closes, turns once, steps in and back, and opens", () => {
    const o = { n: 6, rx: 80, ry: 20, way: 160, off: 160 }, L = I.ringLen(o.rx, o.ry);
    assert.equal(I.danceAt(0, o).closed, 0);
    assert.equal(I.danceAt(8, o).closed, 1);
    assert.equal(I.danceAt(8, o).step, 0);
    assert.equal(I.danceAt(12, o).step, 1);
    assert.equal(I.danceAt(I.BEATS.open, o).step, 0);
    assert.ok(Math.abs(I.danceAt(I.BEATS.turned, o).s - I.danceAt(I.BEATS.closed, o).s - L) < 1, "one full round");
    assert.ok(I.danceAt(I.BEATS.off, o).spot(5).x > o.off - 1, "the last one off");
    const xs = [0, 1, 2, 3, 4, 5].map((i) => I.danceAt(10.5, o).spot(i)); // standing: no dancer hides another
    for (let i = 0; i < 6; i++) { const a = xs[i], b = xs[(i + 1) % 6]; assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 20, `dancer ${i} apart from the next`); }
    const out = I.danceAt(10.5 - 0.3, o).spot(0), held = I.danceAt(12, o).spot(0); // half a step towards the middle
    const gone = Math.hypot(out.x, out.y) - Math.hypot(held.x, held.y);
    assert.ok(gone > 2 && gone < 10, `${gone}`);
  });
  test("the track climbs and never drops", () => {
    for (let x = 1; x < I.HILL.w; x++) assert.ok(I.trackAt(x) >= I.trackAt(x - 1), `${x}`);
    assert.ok(I.trackAt(I.HILL.w - 1) >= 8);
  });
});

describe("sprites", () => {
  test("every frame of a sprite has one size; the horse layers lie on the horse's outlined grid", () => {
    for (const [name, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, name);
      assert.ok(f.every((r) => r.length === a.frames[0][0].length), name);
    }
    const n = I.ART.horse0.frames.length;
    for (const k of ["loose0", "blow0", "braid0_4", "tail0_plait", "flowers5", "blanket", "rider", "hsnow"]) {
      assert.equal(I.ART[k].frames.length, n, k);
      assert.equal(I.ART[k].frames[0].length, I.ART.horse0.frames[0].length + 2, k);
    }
  });
  test("the mane: four sections from the ears down, five flowers on them in three colours", () => {
    assert.equal(I.CREST.length, 4);
    const cells = I.CREST.flat().map(String);
    assert.equal(I.FLOWERS.length, 5);
    for (const [x, y] of I.FLOWERS) assert.ok(cells.includes(String([x, y])), `${x},${y}`);
    assert.equal(new Set(I.FLOWERS.map((f) => f[2])).size, 3);
  });
});
