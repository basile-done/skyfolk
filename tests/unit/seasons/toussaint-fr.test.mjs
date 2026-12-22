// La Toussaint: the two dates on the calendar, the scene of every part of the
// day, the plan in every weather, and the art and content rules (the flowers
// in their pots, one still candle with a hand round it, a gate with nothing on
// top, nobody jumping, slipping or wearing sunglasses).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card } from "../env.mjs";

const ID = "toussaint-fr";
const S = T.season(ID);
const I = S.internals;
const SRC = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const ALL = [];
for (const [family, condition] of [...Object.entries(FAMILIES), ["partly", "windy"], ["cloudy", "windy-variant"]]) for (const band of BANDS) for (const phase of PHASES) for (const rising of [true, false, null]) for (const dayIndex of [0, 1]) ALL.push(ctx({ family, condition, band, phase, rising, dayIndex }));

describe("La Toussaint on the calendar", () => {
  test("2027 to 2031: 1 and 2 November; nothing on 31 October or 3 November", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 11, 1), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 11, 2), [ID, "day", 1], `${y}`);
      assert.equal(beat(y, 10, 31), null, `${y}`);
      assert.equal(beat(y, 11, 3), null, `${y}`);
    }
  });
  test("the facts: two fixed days, no lead-up or afterglow, France, nationwide, 0.3.4", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 11, 1, 11, 2]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.name, "La Toussaint");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual(b && [b.id, b.part], [ID, "day"]);
  });
});

describe("the story: every part of the day, the two days alike", () => {
  test("the scene of each part of the day; the small hours are the rising night", () => {
    const want = [["night", true, "small"], ["dawn", true, "early"], ["morning", true, "walk"], ["afternoon", false, "set"], ["dusk", false, "light"], ["night", false, "evening"], ["night", null, "evening"]];
    for (const [phase, rising, scene] of want) assert.equal(I.plan(ctx({ phase, rising })).scene, scene, `${phase} ${rising}`);
    for (const c of ALL.filter((c) => c.dayIndex === 1)) assert.deepEqual(I.plan(c), I.plan({ ...c, dayIndex: 0 }));
  });
  test("who comes: a family of several ages in the morning, nobody in the small hours", () => {
    const at = (phase, rising) => I.plan(ctx({ phase, rising })).cast;
    assert.deepEqual(at("morning", true), ["woman", "child", "man", "elder"]);
    assert.deepEqual(at("dawn", true), ["elder", "man"]);
    assert.deepEqual(at("night", false), ["man", "elder"]);
    assert.deepEqual(at("night", true), []);
    assert.equal(I.plan(ctx(), 390).cast.length, 3, "three on a phone");
    assert.ok(I.plan(ctx(), 390).cast.includes("child") && I.plan(ctx(), 390).cast.includes("elder"));
  });
  test("the set-down, the light: she is there in the afternoon and at dusk; candles burn only from evening to the small hours", () => {
    for (const c of ALL) {
      const p = I.plan(c);
      if (p.scene === "set" || p.scene === "light") assert.equal(p.cast[0], "woman");
      assert.equal(p.candles > 0, p.scene === "evening" || p.scene === "small", p.scene);
      assert.equal(p.gate, p.scene === "small" ? 0 : 2, "shut only in the small hours");
      assert.ok(p.pots >= 1 && p.pots <= 4);
    }
  });
});

describe("weather", () => {
  test("umbrellas in rain and storm; both hands round the flame in wind; a rime in frost and snow; a wider light in fog", () => {
    for (const c of ALL) {
      const p = I.plan(c), f = c.family;
      assert.equal(p.umbrella, f === "rain" || f === "storm", f);
      assert.equal(p.both, f === "storm" || c.condition.startsWith("windy"), c.condition);
      assert.equal(p.look, f === "snow" ? 2 : c.band === "freezing" ? 1 : 0, `${f} ${c.band}`);
      assert.equal(p.glow, f === "fog" ? 52 : 36);
      if (["storm", "exceptional"].includes(f)) assert.ok(p.cast.length <= 3);
    }
  });
});

describe("where things stand", () => {
  test("in every box width the pots and candles stay on the wall, left of the gate, one beside the other", () => {
    for (let w = 182; w <= 600; w += 7) {
      const W = I.boxW(w);
      assert.ok(W <= 240 && W <= w - 10);
      for (let i = 1; i < 4; i++) assert.ok(I.potX(W, i) >= I.potX(W, i - 1) + 20, `${W}: pots apart`);
      assert.ok(I.potX(W, 3) + 30 <= W - 60 + 4, `${W}: the pots end before the gate`);
      const c = [0, 1, 2].map((i) => I.candleX(W, i));
      assert.equal(new Set(c).size, 3);
      for (const x of c) assert.ok(x >= 0 && x + 14 <= W - 60 + 4, `${W}: candle ${x}`);
      assert.ok(I.SPOT.gate(W) > W - 60 && I.SPOT.near(W) < W - 60, `${W}: they stop short of the gate`);
    }
  });
});

describe("the art and the content", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts; every row of a frame as wide as the frame", () => {
    const want = { woman: [18, 23, 15], man: [18, 23, 11], elder: [18, 23, 11], child: [18, 23, 11], pot: [13, 13, 30], candle: [5, 8, 2], gate: [30, 28, 6], wall: [16, 13, 3], path: [16, 2, 2] };
    for (const [n, w] of Object.entries(want)) {
      assert.deepEqual(size(n), w, n);
      for (const f of A[n].frames) for (const r of f) assert.equal(r.length, w[0], n);
    }
  });
  test("a child smaller than the grown-ups; the older woman grey-haired; a calm face: one eye and no mouth", () => {
    const top = (n) => A[n].frames[6].findIndex((r) => /[^.o]/.test(r));
    assert.ok(top("child") > top("elder") && top("elder") > top("man"));
    assert.ok(A.elder.frames[6].join("").includes("G"));
    for (const n of ["man", "elder", "child", "woman"]) A[n].frames.slice(0, 11).forEach((f, i) => {
      assert.equal(f.filter((r) => r.includes("ssks")).length, 1, `${n} ${i}: one eye`);
      assert.equal(f.filter((r) => /sksks/.test(r)).length, 0, `${n} ${i}: a profile`);
    });
  });
  test("five colours of chrysanthemum, plain, rimed and under snow, turned away and facing", () => {
    assert.equal(new Set([0, 1, 2, 3, 4].map((c) => A.pot.frames[I.potFrame(c, 0, 0)].join(""))).size, 5);
    for (let c = 0; c < 5; c++) {
      const plain = A.pot.frames[I.potFrame(c, 0, 0)].join(""), turned = A.pot.frames[I.potFrame(c, 1, 0)].join("");
      const count = (s, ch) => s.split(ch).length - 1;
      assert.ok(count(turned, "L") > count(plain, "L") + 10, "turned: leaves towards the path");
      for (const look of [1, 2]) assert.ok(count(A.pot.frames[I.potFrame(c, 0, look)].join(""), "n") > 5);
    }
  });
  test("one candle, held still: unlit and lit only; the flame in the lit one alone", () => {
    assert.equal(A.candle.frames.length, 2);
    assert.ok(!/[Ff]/.test(A.candle.frames[0].join("")));
    assert.ok(/[Ff]/.test(A.candle.frames[1].join("")));
    assert.ok(!SRC.includes("glowHtml(") || !/[^y]glowHtml\(/.test(SRC), "no pulsing glow");
    assert.ok(!SRC.includes("run.glow("));
  });
  test("a hand shelters the flame: skin beside it on the near side, on both sides in wind", () => {
    const K = A.woman.frames;
    const flame = (f) => { const pts = []; f.forEach((r, y) => [...r].forEach((c, x) => { if (c === "F" || c === "f") pts.push([x, y]); })); return pts; };
    const skinBeside = (f, side) => flame(f).some(([x, y]) => [1, 2, 3].some((d) => f[y][x + side * d] === "s"));
    assert.equal(flame(K[I.F.UNLIT]).length, 0);
    assert.ok(skinBeside(K[I.F.LIT], -1) && !skinBeside(K[I.F.LIT], 1));
    assert.ok(skinBeside(K[I.F.BOTH], -1) && skinBeside(K[I.F.BOTH], 1));
    for (const f of [K[I.F.LIT], K[I.F.BOTH]]) for (const [x] of flame(f)) assert.ok(x >= I.CX && x < I.CX + 5);
  });
  test("the gate is a gate with nothing like a cross on it: two stone pillars with level caps, bars, an iron arch; open leaves a way in", () => {
    const [shut, , open] = A.gate.frames;
    // above the pillar caps there is only the arch, a thin curve
    for (const f of A.gate.frames) {
      assert.ok(!/I/.test(f[0].slice(0, 6) + f[0].slice(24)));
      for (let y = 0; y < 6; y++) assert.ok(!/II I|IIIIIIIIII/.test(f[y]));
      for (let x = 6; x < 24; x++) assert.ok(f.slice(0, 7).filter((r) => r[x] === "I").length <= 3, `column ${x}`);
    }
    const gap = (f) => f.slice(19, 24).every((r) => r.slice(12, 18) === "......");
    assert.ok(gap(open), "a way in");
    assert.ok(!gap(shut));
  });
  test("nothing playful: no jump, slip or drop from above, no umbrella thrown, no sunglasses, no sweat", () => {
    for (const bad of ["C.jump(", "C.exit(", "C.drop(", "cardPass(", "slip: true", "shadesOn", "shades:", "C.lob(", "C.toss("]) assert.ok(!SRC.includes(bad), bad);
    assert.ok(SRC.includes("slip: false") && SRC.includes("sweat: false"));
  });
});
