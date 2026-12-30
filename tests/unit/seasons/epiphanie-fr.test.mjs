// Épiphanie in France: the Sunday after 1 January; which scene plays when;
// who finds the bean; what the table holds in each part of the day; the
// weather's choices; the sprites (no king, no glass, no bottle, no umbrella).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "epiphanie-fr";
const S = T.season(ID);
const I = S.internals;
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (k, more) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[k][0], rising: CELLS[k][1], ...more });
const nodes = (k, st, more, small = false) => I.tableNodes(I.plan(ctx(k), st), I.weatherOf(ctx(k, more)), small);

describe("Épiphanie on the calendar", () => {
  test("the first Sunday after 1 January, 2027 to 2031, and that day only", () => {
    const want = { 2027: 3, 2028: 2, 2029: 7, 2030: 6, 2031: 5 };
    for (const [y, d] of Object.entries(want)) {
      const days = [];
      for (let n = T.DAY.num(+y, 1, 1); n <= T.DAY.num(+y, 1, 15); n++) {
        const [b] = T.resolveAll(n, [S]);
        if (b) days.push([T.DAY.ymd(n)[2], b.part]);
      }
      assert.deepEqual(days, [[d, "day"]], y);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version], ["Épiphanie", "0.3.4", 2]);
    assert.deepEqual(S.aka, ["galette des rois", "fête des Rois", "jour des Rois"]);
    assert.deepEqual([S.cultures, S.region, S.parts.lead.days, S.parts.after.days], [["france"], ["nationwide"], 0, 0]);
  });
});

describe("the plan", () => {
  test("one scene a part of the day; the crown from dusk, on the walk from the afternoon", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => I.plan(ctx(k)).scene), ["bake", "fetch", "wait", "share", "reign", "clear"]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => I.plan(ctx(k)).crown), [false, false, false, false, true, true]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => I.plan(ctx(k)).walkCrown), [false, false, false, true, true, true]);
  });
  test("the finder goes by turns: the child first", () => {
    assert.deepEqual([0, 1, 2, 3].map((finds) => I.plan(ctx(3), { finds }).finder), ["child", "gm", "child", "gm"]);
  });
});

describe("the table", () => {
  test("morning: the whole cake, the folded crown, no crown worn, no spare slice", () => {
    const n = nodes(2);
    assert.deepEqual([n.cake.o, n.cake.f, n.crownT.o, n.crownT.f, n.kid.crown, n.spare.o], [1, 0, 1, 0, false, 0]);
  });
  test("dusk and night, share seen or not: the crown worn, the spare slice on its plate, crumbs", () => {
    for (const k of [4, 5]) for (const st of [{}, { finds: 1 }]) {
      const n = nodes(k, st);
      assert.deepEqual([n.kid.crown, n.spare.o, n.cake.o], [true, 1, 0]);
      assert.ok(n["crumbs-kid"]);
    }
    assert.equal(nodes(4).spare.x, I.LAYOUT.full.plates.spare);
  });
  test("four at a table of 260 px or more; three below it, the cake cut in four", () => {
    const full = nodes(3), small = nodes(3, {}, {}, true);
    assert.ok(full.gm && full.father && full.sister && full.kid);
    assert.ok(!small.gm && small.father && small.sister && small.kid);
    assert.deepEqual([full.cake.s, small.cake.s], ["cake5", "cake4"]);
    assert.ok(2 * I.LAYOUT.full.w <= 260 && 2 * I.LAYOUT.small.w <= 200);
  });
});

describe("the weather", () => {
  test("the father's coat outdoors, by weather; no one has an umbrella", () => {
    const out = (more) => I.weatherOf(ctx(1, more)).out;
    assert.equal(out(), "coat");
    assert.equal(out({ family: "rain" }), "rain");
    assert.equal(out({ family: "storm" }), "rain");
    assert.equal(out({ family: "snow", band: "freezing" }), "snowman");
    assert.equal(out({ family: "wind", condition: "windy" }), "scarfed");
    assert.equal(out({ band: "hot" }), "shirt");
    assert.ok(I.weatherOf(ctx(1, { family: "storm" })).hurry);
  });
  test("hot: short sleeves at the table", () => {
    const n = nodes(2, {}, { band: "hot" });
    assert.deepEqual([n.gm.s, n.father.s, n.sister.s], ["gmShort", "fatherShort", "sisterShort"]);
  });
});

describe("the sprites", () => {
  test("no king, star, crib, infant, glass, bottle or umbrella among them", () => {
    for (const k of Object.keys(S.art)) assert.ok(!/king|mage|star|crib|infant|baby|glass|bottle|wine|cup|umbrella/i.test(k), k);
  });
  test("the cake is a dinner plate and a half wide; a slice leaves it", () => {
    assert.ok(S.art.cake5.frames[0][0].length >= 1.5 * S.art.slice.frames[0][0].length);
    const filled = (rows) => rows.join("").replace(/\./g, "").length;
    const c = S.art.cake5.frames;
    for (let k = 2; k < c.length; k++) assert.ok(filled(c[k]) < filled(c[k - 1]), String(k));
    assert.equal(filled(c[c.length - 1]), 0);
  });
  test("what is cut, served and eaten is in a fist: the knife, the server, a held slice", () => {
    const fist = (rows) => rows.some((r) => r.includes("SS"));
    assert.ok(fist(S.art.knife.frames[0]));
    for (const f of S.art.server.frames) assert.ok(fist(f));
    assert.deepEqual(S.art.slice.frames.map(fist), [false, true, true, false, true, true]);
  });
});
