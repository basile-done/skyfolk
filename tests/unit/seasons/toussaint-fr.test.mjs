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
  test("on a narrow card: a short wall, fewer pots and lights, one to stand beside her, and the same scenes", () => {
    for (const c of ALL) {
      const p = I.plan(c, 390, I.SHORT), whole = I.plan(c, 390);
      assert.equal(p.scene, whole.scene);
      assert.ok(p.pots >= 1 && p.pots <= I.potSlots(I.SHORT) - (p.scene === "set" ? 1 : 0));
      assert.ok(p.candles <= I.candleSlots(I.SHORT) && p.candles > 0 === whole.candles > 0);
      if (p.scene === "set" || p.scene === "light") assert.deepEqual(p.cast, ["woman", "man"]);
      assert.equal(p.cast.length > 0, whole.cast.length > 0);
    }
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
  test("in every width the pots and candles stay on the wall, between its end pillar and the gate, one beside the other", () => {
    for (const W of [I.SHORT, 140, 160, 170, I.MIN_FULL, 180, 200, 220, I.FULL]) {
      const n = I.potSlots(W), wl = W - I.GW;
      for (let i = 0; i < n; i++) {
        assert.ok(I.potX(W, i) >= I.PIERW && I.potX(W, i) + I.POTW <= wl, `${W}: pot ${i}`);
        if (i) assert.ok(I.potX(W, i) >= I.potX(W, i - 1) + 20, `${W}: pots apart`);
      }
      const c = Array.from({ length: I.candleSlots(W) }, (_, i) => I.candleX(W, i));
      c.forEach((x, i) => { assert.ok(x >= I.PIERW && x + I.CANDLEW <= wl, `${W}: candle ${x}`); for (const y of c.slice(0, i)) assert.ok(Math.abs(x - y) >= I.CANDLEW + 4); });
      assert.deepEqual([I.potSlots(I.SHORT), I.potSlots(I.FULL)], [2, 4]);
    }
  });
  test("they start and end where nothing of them shows: past the pillars by half of the widest figure, pot and umbrella included", () => {
    const px = (n) => I.ART[n].frames[0][0].length * 2 + 4, half = px("woman") / 2;
    for (const kind of I.KINDS) {
      const right = Math.max(half, I.HELD[kind][0] * 2 + px(kind === "child" ? "smallPot" : "pot") - half, ...["front", "shoulder"].map((h) => I.umbrellaAt(kind, h)[0] + 38 - half));
      const left = Math.max(half, half - I.umbrellaAt(kind, "shoulder")[0]);
      assert.ok(I.OFF >= right && I.OFF >= left, `${kind}: ${left} ${right}`);
    }
    for (const W of [I.SHORT, I.FULL]) {
      assert.equal(I.EDGES(W)[0] - I.SPOT.start(W), I.OFF);
      assert.equal(I.SPOT.gate(W) - I.EDGES(W)[1], I.OFF);
    }
  });
});

describe("where the others stand, and which card the wall takes", () => {
  test("whoever is on the gate's side of the woman is clear of the gate's near pillar, and of what she kneels at", () => {
    for (const W of [I.SHORT, 150, I.MIN_FULL, 190, 210, I.FULL]) {
      const pillar = [W - I.GW, W - I.GW + 12], rights = [I.potX(W, I.potSlots(W) - 1) + I.POTW, ...Array.from({ length: I.candleSlots(W) }, (_, i) => I.candleX(W, i) + I.CANDLEW)];
      for (const right of rights) {
        const x = I.SPOT.ahead(W, right); // his body: 8 px to each side
        assert.ok(x - 8 >= right, `${W}: ${x} beside ${right}`);
        assert.ok(x + 8 <= pillar[0] + 2 || x - 8 >= pillar[1] - 2, `${W}: ${x} on the pillar ${pillar}`);
        assert.ok(x + 8 <= I.EDGES(W)[1], `${W}: ${x} in sight`);
      }
    }
  });
  test("a short wall on a blank spot before a whole one over a control; a whole one where there is room for it", () => {
    const c = (top, ink) => ({ el: {}, left: 0, top, width: 400, height: 100, l: 0, r: 400, room: 300, free: 200, ink });
    const bar = (l, r) => [{ l, r, t: 0, b: 1000, k: 1 }];
    const pick = (cards) => { const [a, W] = I.chooseCard({ owner: null }, cards); return [cards.indexOf(a), W]; };
    const near = c(200, bar(0, 400)), some = c(400, bar(150, 400));
    assert.deepEqual(pick([near, some]), [1, I.SHORT], "beside a control: the short wall, where it covers nothing");
    assert.deepEqual(pick([near, c(400, bar(190, 400))]), [1, I.MIN_FULL]);
    assert.deepEqual(pick([near, c(400, [])]), [1, I.FULL]);
    assert.deepEqual(pick([near]), [0, I.MIN_FULL], "nothing blank: the smallest whole one");
  });
});

describe("the art and the content", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts; every row of a frame as wide as the frame", () => {
    const want = { woman: [18, 23, 20], man: [18, 23, 15], elder: [18, 23, 15], child: [18, 23, 15], pot: [13, 13, 45], smallPot: [9, 9, 15], arms: [18, 23, 8], pier: [7, 26, 2], candle: [5, 8, 2], gate: [30, 28, 6], wall: [16, 13, 3], path: [16, 2, 2] };
    for (const [n, w] of Object.entries(want)) {
      assert.deepEqual(size(n), w, n);
      for (const f of A[n].frames) for (const r of f) assert.equal(r.length, w[0], n);
    }
  });
  test("a child smaller than the grown-ups; the older woman grey-haired; a calm face: one eye and no mouth", () => {
    const top = (n) => A[n].frames[6].findIndex((r) => /[^.o]/.test(r));
    assert.ok(top("child") > top("elder") && top("elder") > top("man"));
    assert.ok(A.elder.frames[6].join("").includes("G"));
    for (const n of ["man", "elder", "child", "woman"]) A[n].frames.slice(0, 15).forEach((f, i) => {
      assert.equal(f.filter((r) => r.includes("ssks")).length, 1, `${n} ${i}: one eye`);
      assert.equal(f.filter((r) => /sksks/.test(r)).length, 0, `${n} ${i}: a profile`);
    });
  });
  test("five colours of chrysanthemum, plain, rimed and under snow", () => {
    assert.equal(new Set([0, 1, 2, 3, 4].map((c) => A.pot.frames[I.potFrame(c, 0, 0)].join(""))).size, 5);
    for (let c = 0; c < 5; c++) for (const look of [1, 2]) for (const turn of [0, 1, 2]) assert.ok(A.pot.frames[I.potFrame(c, turn, look)].join("").split("n").length > 6);
  });
  test("the pot turns in three pictures: from its side it is lower, its heads to one side and leaves on the other, and a leaf over the rim goes round", () => {
    const f = [0, 1, 2].map((t) => A.pot.frames[I.potFrame(4, t, 0)]);
    const top = (r) => r.findIndex((q) => /[^.]/.test(q)), bloom = (r) => r.slice(0, 9).flatMap((q) => [...q].flatMap((ch, x) => ("RV".includes(ch) ? [x] : [])));
    const mean = (l) => l.reduce((a, b) => a + b, 0) / l.length;
    assert.ok(top(f[2]) > top(f[1]) - 1 && top(f[2]) > top(f[0]), "lower from its side");
    assert.ok(Math.abs(mean(bloom(f[0])) - 6) < 0.5, "a full mound");
    assert.ok(mean(bloom(f[2])) < mean(bloom(f[1])) && mean(bloom(f[1])) < mean(bloom(f[0])), "the heads come round");
    const rim = f.map((r) => r[9].search(/[Le]/));
    assert.equal(rim[0], -1);
    assert.ok(rim[1] > 0 && rim[2] > rim[1], "the leaf over the rim moves");
    // no hard line between bloom and leaf: heads among the leaves, leaves among the heads
    assert.ok(bloom(f[2]).some((x) => x >= 8) && f[2].slice(1, 9).some((q) => /[eL]/.test(q.slice(1, 5))));
  });
  test("pots are held: against the body, clear of the feet, a hand on the clay or, under an umbrella, below it; the child's is smaller", () => {
    I.KINDS.forEach((kind, k) => {
      const [x, y] = I.HELD[kind], sp = A[kind === "child" ? "smallPot" : "pot"], h = sp.frames[0].length, clay = kind === "child" ? 3 : 4;
      assert.ok(x <= 10, `${kind}: against the coat`);
      assert.ok(y + h <= 20, `${kind}: clear of the ground`);
      const hand = (f) => A.arms.frames[f].flatMap((r, yy) => [...r].flatMap((ch, xx) => (ch === "s" ? [[xx, yy]] : [])));
      assert.ok(hand(k * 2).length >= 4 && hand(k * 2).every(([hx, hy]) => hx > x && hx < x + sp.frames[0][0].length && hy >= y + h - clay && hy < y + h), `${kind}: a hand on the clay`);
      assert.ok(hand(k * 2 + 1).some(([hx, hy]) => hy === y + h && hx > x), `${kind}: a hand under it`);
      const top = A[kind].frames[I.F.HOLD].findIndex((r) => /[^.]/.test(r));
      assert.ok(y >= top + 4, `${kind}: below the eyes`);
    });
  });
  test("umbrellas are held: a hand at the foot of the shaft, standing, bowing, walking and with a pot", () => {
    // the shaft: 2 px wide from 18 px in, its foot 2 px above the picture's end
    const skin = (rows, x, y) => { let n = 0; for (let j = 0; j < 4; j++) for (let i = -1; i <= 1; i++) if ((rows[y - j] || "")[x + i] === "s") n++; return n; };
    I.KINDS.forEach((kind, k) => {
      const cell = (how) => { const [x, y] = I.umbrellaAt(kind, how); return [(x + 18) / 2 - 1, (y + 36) / 2 - 2]; };
      for (const f of [I.F.UWALK, I.F.UWALK + 1, I.F.USTAND, I.F.UBOW]) assert.ok(skin(A[kind].frames[f], ...cell("front")) >= 2, `${kind} ${f}`);
      assert.ok(skin(A.arms.frames[k * 2 + 1], ...cell("shoulder")) >= 2, `${kind}: against the shoulder`);
      // (its picture has a 2 px border, the figure's another; the feet are 2 px over the pillars' foot)
      for (const how of ["front", "shoulder"]) assert.ok(50 - I.umbrellaAt(kind, how)[1] - 2 <= A.pier.frames[0].length * 2 + 2, "no higher than the wall's end pillar, so never cut in the open air");
    });
  });
  test("one candle, held still: unlit and lit only; the flame in the lit one alone", () => {
    assert.equal(A.candle.frames.length, 2);
    assert.ok(!/[Ff]/.test(A.candle.frames[0].join("")));
    assert.ok(/[Ff]/.test(A.candle.frames[1].join("")));
    assert.ok(!/\bglowHtml\b|GLOW_PULSE/.test(SRC), "no pulsing glow, under any name");
    assert.ok(!SRC.includes("run.glow("));
  });
  test("a candle has no eyes: no clear pixel between two drawn ones, which the outline would fill with dark", () => {
    for (const f of A.candle.frames) for (const r of f) assert.ok(!/[^.]\.+[^.]/.test(r), r);
    // nor in her hands: the glass whole there too
    for (const k of [I.F.UNLIT, I.F.FLAME, I.F.BOTH]) for (const r of A.woman.frames[k].slice(-5)) assert.match(r.slice(I.CX, I.CX + 5), /^[^.]{5}$/);
  });
  test("a hand shelters the flame: skin beside it on the near side, on both sides in wind", () => {
    const K = A.woman.frames;
    const flame = (f) => { const pts = []; f.forEach((r, y) => [...r].forEach((c, x) => { if (c === "F" || c === "f") pts.push([x, y]); })); return pts; };
    const skinBeside = (f, side) => flame(f).some(([x, y]) => [1, 2, 3].some((d) => f[y][x + side * d] === "s"));
    assert.equal(flame(K[I.F.UNLIT]).length, 0);
    assert.ok(skinBeside(K[I.F.FLAME], -1) && !skinBeside(K[I.F.FLAME], 1));
    assert.ok(skinBeside(K[I.F.BOTH], -1) && skinBeside(K[I.F.BOTH], 1));
    for (const f of [K[I.F.FLAME], K[I.F.BOTH]]) for (const [x] of flame(f)) assert.ok(x >= I.CX && x < I.CX + 5);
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
    // nor out with a hop on a scroll: the pass has a way out of its own (the browser test measures it)
    assert.match(SRC, /castPass\(run, \{[^\n]*halt: /);
    assert.equal(SRC.split("castPass(run").length, 2, "one pass, so no other way out");
  });
});
