// Kwanzaa (United States): 26 December to 1 January; the order the candles
// are lit in on all seven evenings; one scene per date and time of day; the
// date's memory; the places beside the table; the colours.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "kwanzaa-us";
const S = T.season(ID);
const I = S.internals;
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (k, c, st) => I.plan(ctx({ dayIndex: k, phase: CELLS[c][0], rising: CELLS[c][1] }), st);

describe("Kwanzaa on the calendar", () => {
  test("2027 to 2031: seven days from 26 December to 1 January, nothing before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      const n = T.DAY.num(y, 12, 26), on = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.equal(on(-1), null, `${y}`);
      for (let k = 0; k < 7; k++) assert.deepEqual(on(k), [ID, "day", k], `${y}: day ${k}`);
      assert.equal(on(7), null, `${y}`);
      assert.deepEqual(T.resolveDate(T.DAY.num(y + 1, 1, 1), [S]).dayIndex, 6, `${y}: ends on 1 January`);
    }
  });
  test("the facts: the fixed rule, no lead or afterglow, the United States, a regional holiday, 0.3.4", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["African American communities"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.name, "Kwanzaa");
  });
  test("seasonal_preview picks a day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day:4`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 4]);
  });
});

describe("the candles", () => {
  // places left to right: three red, the black one, three green
  const LIT = [[3], [3, 0], [3, 0, 1], [3, 0, 1, 2], [3, 0, 1, 2, 4], [3, 0, 1, 2, 4, 5], [3, 0, 1, 2, 4, 5, 6]];
  test("black in the middle, red to the left, green to the right", () => {
    assert.deepEqual(I.COLOURS, [0, 0, 0, 1, 2, 2, 2]);
  });
  test("each of the seven evenings: black, then the reds from the outermost inwards, then the greens from the centre out, all relit", () => {
    for (let k = 0; k < 7; k++) {
      const P = at(k, 4, { lit: 7 });
      assert.equal(P.target, k + 1, `evening ${k + 1}`);
      assert.deepEqual(I.ORDER.slice(0, P.lit), LIT[k], `evening ${k + 1}`);
    }
  });
  test("by day and in the small hours nothing is lit; the ones lit on earlier evenings stand shorter", () => {
    for (let k = 0; k < 7; k++) for (const c of [0, 1, 2, 3]) {
      const P = at(k, c, { lit: 7 });
      assert.equal(P.lit, 0, `day ${k}, cell ${c}`);
      assert.deepEqual([0, 1, 2, 3, 4, 5, 6].filter((i) => I.shortened(i, P.day)).sort(), LIT[k].slice(0, -1).sort());
    }
  });
});

describe("the story", () => {
  const rows = [["quiet", "lay", "lay", "crops", "light", "light"], ["quiet", "lay", "lay", "ready", "light", "feast"], ["quiet", "lay", "gifts", "enjoy", "light", "light"]];
  test("one scene per date and time of day", () => {
    for (let k = 0; k < 7; k++) assert.deepEqual([0, 1, 2, 3, 4, 5].map((c) => at(k, c).scene), rows[k < 5 ? 0 : k - 4], `day ${k}`);
  });
  test("children never in the small hours, a figure in every scene", () => {
    for (let k = 0; k < 7; k++) for (let c = 0; c < 6; c++) for (const seq of [0, 1]) {
      const cast = I.castOf(at(k, c), seq);
      assert.ok(cast.length, `day ${k} cell ${c}`);
      if (c === 0) assert.deepEqual(cast, ["mother"]);
    }
  });
  test("the date's memory: parcels handed over stay handed over, what was added stays", () => {
    assert.equal(at(6, 2).parcels, 2);
    assert.equal(at(6, 2, { given: 1 }).parcels, 1);
    assert.equal(at(6, 2, { given: 2 }).parcels, 0);
    for (const c of [3, 4, 5]) assert.equal(at(6, c).parcels, 0);
    for (let k = 0; k < 6; k++) assert.equal(at(k, 4).parcels, 2);
    assert.equal(at(2, 2).corn, false);
    assert.equal(at(2, 2, { corn: true }).corn, true);
    assert.equal(at(2, 3, { fruit: true }).fruit, true);
  });
  test("the drum: carried in on 31 December, there through the evening and the night after", () => {
    assert.equal(at(5, 3).drum, false);
    assert.equal(at(5, 3, { drum: true }).drum, true);
    for (const c of [4, 5]) assert.equal(at(5, c).drum, true);
    assert.equal(at(6, 0).drum, true);
    assert.equal(at(6, 1).drum, false);
    assert.equal(at(4, 5).drum, false);
  });
  test("wherever the drum stands, the table's box holds it", () => {
    // painted sizes (art px and the outline, at scale 2), as sprites() gives them
    const size = (a) => { const b = a.ring === false ? 0 : 2; return { w: (a.frames[0][0].length + b) * 2, h: (a.frames[0].length + b) * 2 }; };
    const S = { table: size(I.ART.table), drum: size(I.ART.drum) };
    for (let k = 0; k < 7; k++) for (let c = 0; c < 6; c++) for (const st of [{}, { drum: true }]) {
      const P = at(k, c, st);
      if (!P.drum) continue;
      assert.equal(I.widthOf(S, P), S.table.w + S.drum.w, `day ${k}, cell ${c}`);
      const x = +/left:(-?[\d.]+)px/.exec(I.extraHtml(S, "drum", P))[1];
      assert.ok(x >= 0 && x + S.drum.w <= I.widthOf(S, P), `day ${k}, cell ${c}: the drum inside the box`);
    }
  });
  test("the dishes: set on the mat in the afternoon of 31 December, there in the evening", () => {
    assert.equal(at(5, 3).bowls, false);
    assert.equal(at(5, 3, { bowls: true }).bowls, true);
    for (const c of [4, 5]) assert.equal(at(5, c).bowls, true);
    assert.equal(at(6, 0, { bowls: true }).bowls, false);
  });
});

describe("the places beside the table", () => {
  const list = ["a", "b", "c", "d"].map((name) => ({ name, w: 28 })), block = (l) => ({ l, r: l + 96 });
  const clear = (spot, b) => {
    const spans = Object.values(spot).map((p) => [p.x - 14, p.x + 14]).sort((m, n) => m[0] - n[0]);
    spans.forEach(([l, r], i) => {
      assert.ok(r <= b.l || l >= b.r, "beside the table");
      if (i) assert.ok(l >= spans[i - 1][1], "apart");
    });
  };
  test("at the left end, the middle and the right end of a card, from both sides: nobody on the table, nobody on another, all on the card", () => {
    for (const x of [0, 4, 152, 300, 304]) for (const first of [-1, 1]) {
      const spot = I.places(list, block(x), { l: 0, r: 400 }, first);
      assert.equal(Object.keys(spot).length, 4, `table at ${x}`);
      clear(spot, block(x));
      for (const p of Object.values(spot)) assert.ok(p.x - 14 >= 0 && p.x + 14 <= 400, `on the card, table at ${x}`);
    }
  });
  test("a narrow card keeps the first ones only", () => {
    const spot = I.places(list, block(32), { l: 0, r: 160 }, -1);
    assert.deepEqual(Object.keys(spot), ["a", "b"]);
    clear(spot, block(32));
  });
});

describe("the art", () => {
  test("every posed frame exists on every figure", () => {
    for (const [name, frames] of Object.entries(I.PEOPLE)) for (const f of Object.values(I.F)) assert.ok(frames[f], `${name} ${f}`);
  });
  test("red, black and green together on the candles only", () => {
    const has = (frames, pal, hex) => frames.some((f) => f.some((r) => [...r].some((ch) => pal[ch] === hex)));
    const pal = I.ART.candle.pal, three = [pal.R, pal.K, pal.G];
    assert.ok(three.every((h) => has(I.ART.candle.frames, pal, h)));
    for (const [name, a] of Object.entries(I.ART)) if (name !== "candle") assert.ok(!three.every((h) => has(a.frames, a.pal, h)), name);
  });
});
