// Martinisingen: 10 November only, at dusk and after; the scene of every
// time of day, the weather's choices, where the three children stand by a
// door, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "martinisingen-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dusk", rising: false, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Martinisingen on the calendar", () => {
  test("2027 to 2031: 10 November alone; nothing on the 9th or the 11th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 9), null, `${y}`);
      assert.deepEqual(beat(y, 11, 10), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 11, 11), null, `${y}`);
    }
  });
  test("the facts: one day at dusk and night; Germany, two regions; snow caps", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 11, 10]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Lower Saxony", "Bremen"]);
    assert.equal(S.snowCaps, true);
  });
});

describe("the story", () => {
  test("small hours: the cat; dusk and evening: the doors; other times: nothing", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene), ["sleep", "none", "none", "none", "doors", "doors"]);
  });
  test("bags: empty at dusk, begun in the evening, never emptied by a later look, two at most", () => {
    assert.equal(I.plan(ctx()).fill, 0);
    assert.equal(I.plan(ctx({ phase: "night" })).fill, 1);
    assert.equal(I.plan(ctx(), { fill: 2 }).fill, 2);
    assert.equal(I.plan(ctx({ phase: "night" }), { fill: 1 }).fill, 1);
    assert.equal(I.plan(ctx({ phase: "night" }), { fill: 9 }).fill, 2);
  });
  test("weather: lanterns held close in wind and rain, a quick visit in a storm, a slip only in dry frost, no stroll in the wet", () => {
    const p = (o) => I.plan(ctx(o));
    assert.equal(p({}).hold, "stick");
    assert.equal(p({ condition: "windy", family: "partly" }).hold, "wind");
    assert.equal(p({ condition: "windy", family: "partly" }).shield, true);
    assert.equal(p({ condition: "rainy", family: "rain" }).hold, "rain");
    // held close, the lantern is held by the raised front hand in rain and storm as in wind
    assert.equal(p({ condition: "rainy", family: "rain" }).shield, true);
    assert.equal(p({ condition: "lightning-rainy", family: "storm" }).shield, true);
    assert.equal(p({}).shield, false);
    assert.ok(p({ condition: "lightning-rainy", family: "storm" }).song < p({}).song);
    assert.equal(p({ band: "freezing" }).slip, true);
    assert.equal(p({ band: "freezing", family: "snow", condition: "snowy" }).slip, false);
    assert.equal(p({ phase: "night", rising: true }).stroll, true);
    assert.equal(p({ phase: "night", rising: true, family: "rain", condition: "rainy" }).stroll, false);
    assert.equal(p({ band: "hot" }).door, 1);
    assert.equal(p({ band: "warm" }).door, 1);
    assert.equal(p({}).door, 0);
    assert.ok(p({ family: "fog", condition: "fog" }).halo > p({}).halo);
  });
  test("by a door at either end or the middle of a card the children stand beside it, apart, on the card", () => {
    const c = { l: 0, r: 320 };
    for (const x0 of [6, 132, 258]) for (const prefer of [1, -1]) for (const gap of [36, 40]) {
      const line = I.lineFor(c, x0, 56, prefer, gap, gap === 36 ? 18 : 28);
      assert.ok(line, `${x0} ${prefer} ${gap}`);
      const xs = line.xs;
      for (const x of xs) {
        assert.ok(x - I.HALF >= c.l && x + I.HALF <= c.r, `on the card ${x0} ${prefer}: ${x}`);
        assert.ok(x + I.HALF <= x0 || x - I.HALF >= x0 + 56, `off the door ${x0} ${prefer}: ${x}`);
      }
      assert.ok(Math.abs(xs[1] - xs[0]) >= 32 && Math.abs(xs[2] - xs[1]) >= 32);
    }
    assert.equal(I.lineFor({ l: 0, r: 120 }, 30, 56, 1, 36, 18), null);
  });
});

describe("the sprites", () => {
  test("the lit beet has a face the unlit one has not: two round eyes and a small smile, no teeth or brows", () => {
    const [dark, lit] = I.BEET;
    const face = (rows) => rows.flatMap((r, y) => [...r].map((c, x) => (c === "A" ? `${x},${y}` : null))).filter(Boolean);
    assert.equal(face(dark).length, 0);
    // each eye a 2 × 2 block; the smile two corners and a 2-px bottom, narrower than the eyes' span
    const eyes = ["2,6", "3,6", "2,7", "3,7", "6,6", "7,6", "6,7", "7,7"], smile = ["3,9", "6,9", "4,10", "5,10"];
    assert.deepEqual(face(lit).sort(), [...eyes, ...smile].sort());
  });
  test("the beet is a pale sugar beet tapering to a root point, not a red one", () => {
    for (const rows of I.BEET) {
      const body = rows.join("");
      assert.ok(!/[zrd]/.test(body), "no red in the beet");
      assert.ok(body.split("x").length > 30, "a cream body");
      assert.equal(rows[12].replace(/\./g, "").length, 1, "one root tip");
      const wide = (y) => rows[y].replace(/[.ej]/g, "").length;
      assert.ok(wide(5) > wide(9) && wide(9) > wide(11), "shoulders broader than the root");
    }
    assert.equal(I.ART.beet.pal.x, "#efe0b4");
  });
  test("every posed frame is in the child's sheet", () => {
    for (const f of Object.values(I.KF)) assert.ok(f < I.KID.length, `${f}`);
    assert.equal(I.KID.length, 11);
    assert.equal(I.CAT.length, 6);
    assert.equal(I.DOOR.length, 5);
  });
});
