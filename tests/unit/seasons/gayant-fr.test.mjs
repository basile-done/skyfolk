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
    // by day only (what the about file says), on each of the three days
    for (const dayIndex of [0, 1, 2]) {
      assert.equal(I.plan(ctx({ dayIndex, band: "hot", phase: "afternoon" })).heat, true);
      for (const phase of ["dusk", "night"]) assert.equal(I.plan(ctx({ dayIndex, band: "hot", phase, rising: false })).heat, false);
    }
    // the windmill turns faster in the wind
    assert.ok(I.plan(ctx({ condition: "windy" })).mill * 3 < I.plan(ctx({})).mill);
    assert.ok(I.plan(ctx({ family: "storm" })).speed > I.plan(ctx({})).speed);
  });
  test("the shut doors alone leave the street empty for a while, longest at night and dawn; a scene with the giants does not", () => {
    const rest = (o) => I.plan(ctx(o)).rest;
    for (const [phase, rising] of [["night", true], ["dawn", true], ["night", false]]) assert.ok(rest({ phase, rising }) >= 10000, `${phase} ${rising}`);
    // the walk home: the house stood over the cards, so they are free for a while
    assert.ok(rest({ dayIndex: 2, phase: "night", rising: false }) >= 5000);
    assert.ok(rest({ part: "after" }) >= 5000 && rest({ part: "after" }) < rest({ part: "after", phase: "night" }));
    assert.equal(rest({}), 0);
    assert.equal(rest({ dayIndex: 1, phase: "night", rising: false }), 0);
  });
  test("somebody comes by whenever the doors are shut, and only then", () => {
    for (const [part, days] of [["lead", 2], ["day", 3], ["after", 1]]) for (let dayIndex = 0; dayIndex < days; dayIndex++) for (const [phase, rising] of CELLS) {
      const P = I.plan(ctx({ part, dayIndex, phase, rising })), shut = ["asleep", "waiting", "fairlamps", "after"].includes(P.scene);
      if (shut) assert.ok(I.ART[P.passer], `${part} ${dayIndex} ${phase}: ${P.passer}`); else assert.equal(P.passer, null);
    }
    assert.equal(I.plan(ctx({ part: "lead" })).passer, "c0", "the child of the lead-up");
    for (const rising of [true, false]) { // no child is out in the small hours
      const small = I.plan(ctx({ phase: "night", rising })).passer;
      assert.equal(small, rising ? "p1" : "parent");
    }
  });
  test("the giants' rows: nobody over another at 1280 and at 390, with room for the cape and for the porters", () => {
    const W = { gayant: 68, marie: 64, jacquot: 44, fillon: 44, binbin: 44 };
    const CAPE_OUT = (I.CAPE[0][0].length + 2) * 2 - 28; // how far the cape flies out behind him
    assert.deepEqual(Object.keys(W).map((n) => (I.GIANT[n][0][0].length + 2) * 2), Object.values(W), "the widths on screen");
    for (const vw of [390, 1280]) for (const [cape, heat] of [[false, false], [true, false], [false, true], [true, true]]) for (const d of [1, -1]) {
      const list = ["fillon", "marie", "gayant", "jacquot", "binbin"].map((name) => ({ name, w: W[name] }));
      const at = I.places({ cape, heat }, list, d, { mid: vw / 2, lo: 4, hi: vw - 4, gap: 14, swap: 1 });
      const gaps = list.slice(1).map((a, i) => at.get(a) - a.w / 2 - at.get(list[i]) - list[i].w / 2), at0 = `${vw} ${cape} ${heat} ${d}: ${gaps}`;
      assert.ok(gaps.every((g) => g >= 4), at0);
      assert.ok(at.get(list[0]) - list[0].w / 2 >= 4 && at.get(list[4]) + list[4].w / 2 <= vw - 4, at0);
      // gaps[1] is on Gayant's left, gaps[2] on his right
      if (cape) assert.ok(gaps[d > 0 ? 1 : 2] >= CAPE_OUT, `room for the cape behind him, ${at0}`);
      if (heat) assert.ok(gaps[d > 0 ? 2 : 1] >= 58, `room for the porters ahead of him, ${at0}`);
    }
    // the dance on a phone, windy and hot: cape and porters on the same side
    const row = ["jacquot", "gayant", "marie", "fillon", "binbin"].map((name) => ({ name, w: W[name] }));
    const at = I.places({ cape: true, heat: true }, row, 1, { mid: 195, lo: 4, hi: 386, gap: 8, swap: -1 });
    assert.ok(at.get(row[1]) - 34 - at.get(row[0]) - 22 >= 58);
    // and the cape alone on the narrowest phone
    const thin = I.places({ cape: true, heat: false }, row, 1, { mid: 160, lo: 4, hi: 316, gap: 8, swap: -1 });
    assert.ok(thin.get(row[1]) - 34 - thin.get(row[0]) - 22 >= CAPE_OUT);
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
  // how many of the cells of rows y0…y1, columns x0…x1 are of the colours chs
  const count = (rows, chs, x0 = 0, x1 = 99, y0 = 0, y1 = 99) => rows.slice(y0, y1 + 1).reduce((n, r) => n + [...r.slice(x0, x1 + 1)].filter((c) => chs.includes(c)).length, 0);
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
  test("Gayant: an upright lance, a plumed helmet, a red cape edged with black, the shield", () => {
    for (const [name, frames] of Object.entries(I.GIANT).filter(([n]) => n.startsWith("gayant"))) for (const g of frames) {
      assert.ok(g.slice(3, 25).every((r) => r[3] === "a"), `${name}: the shaft straight up in column 3`);
      assert.ok(count(g, "h", 2, 4, 0, 2) >= 5, `${name}: its point`);
      assert.ok(count(g, "r", 14, 21, 1, 5) >= 15, `${name}: the plume`);
      assert.ok(count(g, "h", 11, 21, 6, 9) >= 15, `${name}: the helmet`);
      assert.ok(count(g, "G", 21, 29, 25, 37) >= 20 && count(g, "d", 22, 28, 28, 34) >= 12, `${name}: the shield and its D`);
    }
    // the cape: red, black at the edge, hanging beside him or flying behind him
    const hang = I.GIANT.gayant[0].slice(30, 41);
    for (const r of hang) assert.match(r, /^\.{3}a\.*k/, "edged with black");
    assert.ok(count(hang, "r", 0, 31) >= 20, `${count(hang, "r")}`);
    assert.equal(I.CAPE.length, 4);
    for (const c of I.CAPE) assert.ok(count(c, "r") >= 200 && count(c, "k") >= 40);
  });
  test("Marie: orange and black, white sleeves, a feathered hat and a feather fan", () => {
    for (const g of [...I.GIANT.marie, ...I.GIANT.marieWet]) {
      assert.ok(count(g, "O") >= 120 && count(g, "k", 3, 25, 16, 33) >= 40, "the dress");
      assert.ok(count(g, "n", 7, 10, 16, 19) >= 10 && count(g, "n", 18, 21, 16, 19) >= 10, "the sleeves");
      assert.ok(count(g, "r", 8, 20, 3, 7) >= 20 && count(g, "n", 5, 23, 0, 8) >= 20, "the hat and its feathers");
      assert.ok(count(g, "ng", 21, 29, 15, 21) >= 40 && count(g, "g", 21, 29, 15, 21) >= 5, "the fan, its feathers marked");
    }
    assert.notDeepEqual(I.GIANT.marie[0], I.GIANT.marieWet[0]);
  });
  test("Jacquot: a red doublet, a blue cape, a peacock feather; Fillon: a blue dress, a black hat, white feathers", () => {
    for (const g of I.GIANT.jacquot) assert.ok(count(g, "j", 12, 16, 0, 3) >= 8 && g[1][14] === "u" && count(g, "r", 6, 12, 14, 21) >= 20 && count(g, "u", 1, 17, 12, 20) >= 20);
    for (const g of I.GIANT.fillon) assert.ok(count(g, "u", 0, 19, 11, 21) >= 60 && count(g, "k", 4, 14, 2, 4) >= 18 && count(g, "n", 5, 14, 0, 1) >= 8);
  });
  test("Binbin: a white and blue bonnet, a blue and white dress, a rattle; the windmill turns", () => {
    for (const g of I.GIANT.binbin) {
      assert.ok(count(g, "n", 5, 13, 0, 4) >= 20 && count(g, "u", 5, 13, 3, 3) === 9, "the bonnet");
      assert.ok(count(g, "u", 0, 19, 12, 17) >= 25 && count(g, "n", 0, 19, 12, 17) >= 20, "the dress");
      assert.ok(count(g, "y", 15, 17, 9, 11) === 8, "the rattle");
    }
    assert.equal(I.WINDMILL.length, 2);
    assert.notDeepEqual(I.WINDMILL[0], I.WINDMILL[1]);
  });
});

describe("the hobby-horse, the doors", () => {
  const cells = (rows, ch) => rows.reduce((n, r) => n + [...r].filter((c) => c === ch).length, 0);
  test("the horse is draped in red and green in every frame; it walks on its first two, the third is the buck", () => {
    assert.equal(I.FOOL.length, 3);
    assert.equal(I.FOOL_STEPS, 2);
    assert.notDeepEqual(I.FOOL[0], I.FOOL[1]);
    for (const [f, g] of I.FOOL.entries()) {
      const drape = g.slice(13, 21);
      assert.ok(cells(drape, "r") >= 40 && cells(drape, "e") >= 40, `frame ${f}: red ${cells(drape, "r")}, green ${cells(drape, "e")}`);
      assert.ok(cells(g, "m") >= 15, `frame ${f}: the wicker head`);
    }
    // the buck: head and neck higher than in either step
    const head = (g) => g.findIndex((r) => /m/.test(r));
    assert.ok(head(I.FOOL[2]) <= head(I.FOOL[0]) - 3 && head(I.FOOL[2]) <= head(I.FOOL[1]) - 3);
  });
  test("the low door is far lower than Binbin", () => {
    assert.ok(I.LOW_DOOR_ROWS * 1.5 <= I.GIANT.binbin[0].length);
    const door = I.LOW_DOOR[0].filter((r) => /D{3}/.test(r.replace(/c|G/g, "D")));
    assert.equal(door.length, I.LOW_DOOR_ROWS);
  });
  test("the giants' house: a lamp on the wall, large and small; the door high enough for Gayant only on the large one", () => {
    for (const g of [...I.HOUSE, ...I.HOUSE_FAR]) assert.ok(cells(g, "F") + cells(g, "L") >= 8);
    assert.ok(I.HOUSE[1].filter((r) => /k{18}/.test(r)).length > I.GIANT.gayant[0].length);
    assert.ok(I.HOUSE_FAR[0].length < I.HOUSE[0].length / 2);
  });
});
