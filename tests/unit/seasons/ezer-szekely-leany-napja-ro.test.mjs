// Ezer Székely Leány Napja: the date, which scene plays when, the weather's choices, the forms by width, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "ezer-szekely-leany-napja-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 22, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("the calendar", () => {
  test("the first Saturday of July, that day only", () => {
    for (const [y, m, d] of [[2027, 7, 3], [2028, 7, 1], [2029, 7, 7], [2030, 7, 6], [2031, 7, 5]]) assert.deepEqual(beat(y, m, d), [ID, "day"]);
    assert.equal(beat(2027, 7, 2), null);
    assert.equal(beat(2027, 7, 4), null);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Transilvania"]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["hill"], ["plaits"], ["square", "walk"], ["groups", "watch"], ["together", "picture", "hill"], ["hill"]]);
  });
  test("then in the morning and at dusk, in turn in the afternoon", () => {
    const run = (o, n) => Array.from({ length: n }, (_, i) => I.planOf(ctx(o), i).scene);
    assert.deepEqual(run({}, 3), ["square", "walk", "walk"]);
    assert.deepEqual(run({ phase: "afternoon", rising: false }, 4), ["groups", "watch", "groups", "watch"]);
    assert.deepEqual(run({ phase: "dusk", rising: false }, 4), ["together", "picture", "hill", "hill"]);
  });
  test("the ground is trodden from dusk, not in the small hours", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).trodden), [false, false, false, false, true, true]);
  });
  test("weather and warmth", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain" }).wet, true);
    assert.equal(p({ family: "exceptional" }).storm, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.deepEqual([p({ temperature: 9 }).cold, p({ temperature: 10 }).cold, p({ temperature: 24 }).hot, p({ temperature: 25 }).hot], [true, false, false, true]);
    assert.equal(I.lookOf("girl", p({ family: "rain" }), true), "r");
    assert.equal(I.lookOf("girl", p({ family: "rain" }), false), "", "bare-headed in the saddle");
    assert.equal(I.lookOf("lad", p({ family: "rain" }), false), "m", "mud at the boot tops");
    assert.equal(I.lookOf("girl", p({ temperature: 5 }), true), "s");
  });
  test("what the widths can carry", () => {
    assert.deepEqual([366, 280, 230, 85, 0].map(I.modeOf), ["saddle", "square", "small", "road", "road"]);
    assert.deepEqual(["square", "walk", "groups", "watch", "together", "picture", "hill", "plaits"].map((s) => I.formOf(s, "small")), ["pairs", "walk", "pairs", "road", "road", "road", "hill", "plaits"]);
    assert.equal(I.formOf("square", "square"), "square");
    assert.equal(I.formOf("groups", "road"), "road");
  });
});

describe("the pictures", () => {
  test("every front face has two eyes", () => {
    for (const who of ["girl", "girl2", "lad", "small", "mother"]) for (const v of I.VARIANTS[who]) {
      for (const [f, rows] of I.ART[`${who}_${v}`].frames.entries()) assert.ok(rows.some((r) => r.includes("ksk")), `${who}_${v} ${f}`);
    }
  });
  test("shawls are charcoal or dark brown, and nothing worn is blue: no flag's colours", () => {
    const rgb = (c) => [1, 3, 5].map((i) => parseInt(I.EZ_PAL[c].slice(i, i + 2), 16));
    const [r, g, b] = rgb("S");
    assert.ok(Math.max(r, g, b) < 110 && r >= g - 4 && r >= b - 4, "the shawl");
    for (const [name, a] of Object.entries(I.ART)) {
      if (name === "breath") continue;
      for (const c of new Set(a.frames.flat().join(""))) {
        if (c === "." || !/^#[0-9a-f]{6}$/i.test(I.EZ_PAL[c] || "")) continue;
        const [x, y, z] = rgb(c);
        assert.ok(!(z > x + 25 && z > y + 10), `${name}: ${c} ${I.EZ_PAL[c]} is blue`);
      }
    }
  });
  test("the ring is nine, one of them small; the path rises", () => {
    assert.equal(I.RING.length, 9);
    for (let i = 0; i < 4; i++) assert.ok(I.RING[i + 1][0] - I.RING[i][0] <= 28, "hands reach in the front row");
    for (let i = 5; i < 8; i++) assert.ok(I.RING[i][0] - I.RING[i + 1][0] <= 30, "and behind");
    assert.ok(I.climb(0, 366) < I.climb(100, 366) && I.climb(300, 366) === 18);
  });
});
