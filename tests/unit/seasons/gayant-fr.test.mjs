// Fêtes de Gayant (the Sunday, Monday and Tuesday after 5 July): the dates,
// the scene of each part, day and phase, what the weather changes, and the
// sprite rules (the giants' order of size, porters' feet under each hem, the
// shield's D the right way round both ways).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("gayant-fr");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("the dates", () => {
  test("2027–2031 and 2026 (5 July a Sunday): two days before, the Sunday to the Tuesday, the day after", () => {
    for (const [y, sun] of [[2026, 12], [2027, 11], [2028, 9], [2029, 8], [2030, 7], [2031, 6]]) {
      assert.equal(beat(y, 7, sun - 3), null, `${y}`);
      assert.deepEqual(beat(y, 7, sun - 2), ["gayant-fr", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 7, sun - 1), ["gayant-fr", "lead", 1], `${y}`);
      for (let i = 0; i < 3; i++) assert.deepEqual(beat(y, 7, sun + i), ["gayant-fr", "day", i], `${y} day ${i}`);
      assert.deepEqual(beat(y, 7, sun + 3), ["gayant-fr", "after", 0], `${y}`);
      assert.equal(beat(y, 7, sun + 4), null, `${y}`);
    }
  });
  test("the Sunday is always 6 to 12 July, 1950–2100", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y), [, m, d] = T.DAY.ymd(o.start);
      assert.equal(T.DAY.weekday(o.start), 0, `${y}`);
      assert.ok(m === 7 && d >= 6 && d <= 12, `${y}: ${m}/${d}`);
      assert.equal(o.end - o.start, 2, `${y}`);
    }
  });
  test("the facts and the previews", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 1]);
    assert.deepEqual(S.region, ["Hauts-de-France"]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.equal(S.name, "Fêtes de Gayant");
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2027-01-10" } })); return b && [b.id, b.part]; };
    assert.deepEqual(pick("gayant-fr:lead"), ["gayant-fr", "lead"]);
    assert.deepEqual(pick("gayant-fr"), ["gayant-fr", "day"]);
    assert.deepEqual(pick("gayant-fr:after"), ["gayant-fr", "after"]);
  });
});

const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
describe("the story", () => {
  test("a scene for every part, day and phase", () => {
    const want = [
      ["lead", 0, ["asleep", "waiting", "waiting", "waiting", "fairlamps", "fairlamps"]],
      ["day", 0, ["asleep", "asleep", "rigodon", "procession", "asleep", "asleep"]],
      ["day", 1, ["asleep", "asleep", "walk", "walk", "lanterns", "lanterns"]],
      ["day", 2, ["asleep", "asleep", "faircall", "faircall", "rentree", "rentree"]],
      ["after", 0, ["after", "after", "after", "after", "after", "after"]],
    ];
    for (const [part, dayIndex, scenes] of want) {
      CELLS.forEach(([phase, rising], i) => assert.equal(I.plan(ctx({ part, dayIndex, phase, rising })).scene, scenes[i], `${part} ${dayIndex} ${phase} ${rising}`));
    }
  });
  test("Sunday morning opens with the family coming out", () => {
    assert.equal(I.plan(ctx({})).opener, "sortie");
    for (const [phase, rising] of CELLS.filter(([p]) => p !== "morning")) assert.equal(I.plan(ctx({ phase, rising })).opener, null, phase);
    assert.equal(I.plan(ctx({ dayIndex: 1 })).opener, null);
  });
  test("the fair stands before, on Tuesday by day and after; its lamps from dusk; no crowd while the doors are shut", () => {
    assert.equal(I.plan(ctx({ part: "lead" })).fair, "day");
    assert.equal(I.plan(ctx({ part: "lead", phase: "dusk", rising: false })).fair, "lamps");
    assert.equal(I.plan(ctx({ dayIndex: 2 })).fair, "day");
    assert.equal(I.plan(ctx({ dayIndex: 0 })).fair, null);
    assert.equal(I.plan(ctx({ part: "after", phase: "night", rising: false })).fair, "lamps");
    assert.equal(I.plan(ctx({ part: "after" })).feather, true);
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).crowd, false);
    assert.equal(I.plan(ctx({})).crowd, true);
  });
  test("the weather: the cape streams in wind, the feathers droop in rain, a porter comes out in dry heat", () => {
    for (const condition of ["windy", "windy-variant"]) assert.equal(I.plan(ctx({ family: "partly", condition })).cape, true);
    assert.equal(I.plan(ctx({})).cape, false);
    assert.equal(I.plan(ctx({ family: "rain", condition: "rainy" })).droop, true);
    assert.equal(I.plan(ctx({ band: "hot" })).heat, true);
    for (const family of ["rain", "storm", "snow"]) assert.equal(I.plan(ctx({ family, band: "hot" })).heat, false, family);
    assert.ok(I.plan(ctx({ family: "storm" })).speed > I.plan(ctx({})).speed);
  });
  test("the shut doors alone leave the street empty for a while, longest at night and dawn; a scene with the giants does not", () => {
    const rest = (o) => I.plan(ctx(o)).rest;
    for (const [phase, rising] of [["night", true], ["dawn", true], ["night", false]]) assert.ok(rest({ phase, rising }) >= 10000, `${phase} ${rising}`);
    assert.ok(rest({ part: "after" }) >= 5000 && rest({ part: "after" }) < rest({ part: "after", phase: "night" }));
    assert.equal(rest({}), 0);
    assert.equal(rest({ dayIndex: 2, phase: "night", rising: false }), 0);
  });
  test("the giants' rows: nobody over another at 1280 and at 390, with room for the cape and for the porters", () => {
    const W = { gayant: 68, marie: 64, jacquot: 44, fillon: 44, binbin: 44 };
    assert.deepEqual(Object.keys(W).map((n) => (I.GIANT[n][0][0].length + 2) * 2), Object.values(W), "the widths on screen");
    for (const vw of [390, 1280]) for (const [cape, heat] of [[false, false], [true, false], [false, true]]) for (const d of [1, -1]) {
      const list = ["fillon", "marie", "gayant", "jacquot", "binbin"].map((name) => ({ name, w: W[name] }));
      const at = I.places({ cape, heat }, list, d, { mid: vw / 2, lo: 4, hi: vw - 4, gap: 14, swap: 1 });
      const gaps = list.slice(1).map((a, i) => at.get(a) - a.w / 2 - at.get(list[i]) - list[i].w / 2), at0 = `${vw} ${cape} ${heat} ${d}: ${gaps}`;
      assert.ok(gaps.every((g) => g >= 4), at0);
      assert.ok(at.get(list[0]) - list[0].w / 2 >= 4 && at.get(list[4]) + list[4].w / 2 <= vw - 4, at0);
      // gaps[1] is on Gayant's left, gaps[2] on his right
      if (cape) assert.ok(gaps[d > 0 ? 1 : 2] >= 26, `room for the cape behind him, ${at0}`);
      if (heat) assert.ok(gaps[d > 0 ? 2 : 1] >= 58, `room for the porters ahead of him, ${at0}`);
    }
  });
  test("a row of figures stays on a phone, in order", () => {
    const widths = [44, 44, 44, 64, 68];
    for (const W of [320, 390, 1280]) {
      const xs = I.lineUp(widths, W / 2, 4, W - 4);
      assert.deepEqual(xs, [...xs].sort((a, b) => a - b), `${W}`);
      assert.ok(xs[0] - (widths[0] * 0.62) / 2 >= 0 && xs[4] + (widths[4] * 0.62) / 2 <= W, `${W}: ${xs}`);
    }
  });
});

describe("the giants", () => {
  const height = (rows) => rows.length - rows.findIndex((r) => /[^.]/.test(r));
  test("in order of size, and all taller than the people", () => {
    const h = I.GIANTS.map((n) => height(I.GIANT[n][0]));
    assert.deepEqual(I.GIANTS, ["gayant", "marie", "jacquot", "fillon", "binbin"]);
    assert.deepEqual(h, [...h].sort((a, b) => b - a), `${h}`);
    assert.equal(new Set(h).size, 5);
    assert.ok(h[4] > height(I.PERSON[0]), `${h}`);
    assert.ok(h[0] >= 1.25 * h[1], "Gayant tallest by far");
  });
  test("porters' feet under a wicker skirt on each, stepping", () => {
    for (const n of I.GIANTS) {
      const [a, b] = I.GIANT[n];
      assert.match(a[a.length - 1], /k/, n);
      assert.ok(a.slice(-8).some((r) => /[mM]{6}/.test(r.replace(/k/g, ""))), `${n}: wicker`);
      assert.notDeepEqual(a, b, `${n}: the feet step`);
    }
  });
  test("Gayant's D reads the right way round facing either way", () => {
    const sheet = (d) => I.GIANT[I.sheetOf("gayant", { cape: false }, d)][0];
    const shield = (rows) => rows.slice(28, 35).map((r) => r.slice(22, 28).replace(/[^d]/g, "."));
    const onScreen = (rows) => rows.map((r) => [...r].reverse().join(""));
    assert.equal(I.sheetOf("gayant", { cape: false }, -1), "gayantL");
    assert.deepEqual(shield(sheet(1)), ["dddd..", ".d..d.", ".d...d", ".d...d", ".d...d", ".d..d.", "dddd.."]);
    assert.deepEqual(onScreen(shield(sheet(-1))), shield(sheet(1)));
    assert.equal(I.sheetOf("gayant", { cape: true }, -1), "gayantWindL");
    assert.equal(I.sheetOf("marie", { droop: true }, 1), "marieWet");
  });
  test("Binbin has plain level eyes (no squint)", () => {
    const r = I.GIANT.binbin[0][7];
    assert.equal(r[7], "k");
    assert.equal(r[11], "k");
    assert.equal((r.slice(6, 13).match(/k/g) || []).length, 2);
  });
});
