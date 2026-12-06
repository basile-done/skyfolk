// São Martinho (the chestnut roast): the three days on the calendar (the eve
// 10 November, the day 11 November, the day after 12 November), the scene
// of every part and phase, the far rider and the Seven Stars (only when the
// real sky is fair), the plan in every weather, and the sprite rules (the
// cloak the only red, no halo, a low fire, one smudge of two pixels, the
// wine a three-pixel thread at the tap).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "sao-martinho-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const wx = (family) => ({ family, condition: FAMILIES[family] });
// The six cells of a part: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (part, extra = {}) => CELLS.map(([phase, rising]) => ctx(part, { phase, rising, ...extra }));

describe("São Martinho on the calendar", () => {
  test("2027 to 2031: the eve 10 Nov, the day 11 Nov, the day after 12 Nov; nothing on 9 or 13 Nov", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 9), null, `${y}`);
      assert.deepEqual(beat(y, 11, 10), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 11, 11), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 11, 12), [ID, "after", 0], `${y}`);
      assert.equal(beat(y, 11, 13), null, `${y}`);
    }
  });
  test("the facts: fixed 11 Nov, one day before and after, Portugal, nationwide, snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 11, 11]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 1]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "São Martinho");
  });
  test("seasonal_preview picks each part", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part]; };
    for (const p of ["lead", "day", "after"]) assert.deepEqual(pick(`${ID}:${p}`), [ID, p]);
  });
});

describe("the story: a scene for every part and phase", () => {
  test("the 18 cells", () => {
    assert.deepEqual(cells("lead").map(I.sceneOf), ["watch", "gather", "gather", "score", "decorate", "watch"]);
    assert.deepEqual(cells("day").map(I.sceneOf), ["watch", "light", "tap", "roast", "share", "embers"]);
    assert.deepEqual(cells("after").map(I.sceneOf), ["lastWarm", "tidy", "tidy", "tidy", "ash", "ash"]);
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: null })), "embers", "an unknown rising is the evening");
  });
  test("the fire's frame for the phase: laid on the eve, lit on the day, dying the day after; never back", () => {
    assert.deepEqual(cells("lead").map(I.laidAt), [0, 0, 1, 2, 2, 2]);
    assert.deepEqual(cells("lead", wx("rain")).map(I.laidAt), [0, 0, 1, 9, 9, 9], "under the sack cloth from the afternoon");
    assert.deepEqual(cells("day").map(I.fireAt), [2, 2, 3, 6, 6, 7]);
    assert.deepEqual(cells("day", wx("snow")).map(I.fireAt), [9, 2, 3, 6, 6, 7]);
    assert.deepEqual(cells("day", wx("storm")).map(I.fireAt), [9, 9, 7, 7, 7, 7], "embers only; at dawn nobody has lit it yet");
    assert.deepEqual(cells("day", wx("exceptional")).map(I.fireAt), [2, 2, 7, 7, 7, 7]);
    assert.deepEqual(cells("after").map(I.afterAt), [7, 7, 7, 8, 8, 8]);
  });
  test("the children: two from a 260 px card, else one", () => {
    assert.deepEqual([120, 259, 260, 900].map(I.kidsFor), [1, 1, 2, 2]);
  });
  test("round the fire nobody stands on a prop: the basket and the jug beyond the children, the cones beyond the roaster", () => {
    const span = (c, w) => [c - w / 2, c + w / 2], clear = ([a, b], [c, d]) => b <= c || d <= a;
    for (const card of [200, 240, 260, 300, 358, 900]) for (const back of [0, 10, 16]) {
      const W = I.boxW(card), n = I.kidsFor(card), p = I.placesAt(W, n, back);
      assert.ok(W <= card - 12, `${card}: the box fits its card`);
      const kids = Array.from({ length: n }, (_, i) => span(p.kid(i), 28)), props = [[p.basket, p.basket + 24], [p.jug, p.jug + 16]];
      const grown = [span(p.roaster, 32)], cones = [0, 1, 2].map((i) => [p.cone(i), p.cone(i) + 20]);
      for (const q of [...props, ...cones]) assert.ok(q[0] >= 26 && q[1] <= W / 2 + 0.5, `${card} ${back}: inside the box, clear of the fire`);
      if (back) continue; // further back in the heat: squeezed on a narrow card
      for (const k of kids) for (const q of props) assert.ok(clear(k, q), `${card}: a child on a prop ${k} ${q}`);
      if (W >= 196) for (const g of grown) for (const q of cones) assert.ok(clear(g, q), `${card}: the roaster on a cone ${g} ${q}`);
    }
  });
  test("the special days of the phases rule: every cell has people and a fire frame; nothing waits", () => {
    for (const part of ["lead", "day", "after"]) for (const c of cells(part)) {
      const p = I.plan(c);
      assert.ok(typeof p.scene === "string" && p.scene, `${part} ${c.phase}`);
      assert.ok(Number.isInteger(p.fireF) && p.fireF >= 0 && p.fireF <= 9, `${part} ${c.phase}`);
    }
  });
});

describe("the far rider and the Seven Stars", () => {
  test("riderDue: only on the day, by daylight, in a fair sky", () => {
    for (const part of ["lead", "day", "after"]) for (const f of Object.keys(FAMILIES)) for (const [phase, rising] of CELLS) {
      const want = part === "day" && phase !== "night" && (f === "clear" || f === "partly");
      assert.equal(I.riderDue(ctx(part, { phase, rising, ...wx(f) }), {}), want, `${part} ${f} ${phase}`);
    }
  });
  test("riderDue's rhythm: first in the window, then every third sequence (every second just after rain)", () => {
    const c = ctx("day");
    assert.deepEqual([null, 0, 1, 2, 3, 4].map((n) => I.riderDue(c, { sinceRider: n })), [true, false, false, false, true, true]);
    assert.deepEqual([1, 2, 3].map((n) => I.riderDue({ ...c, wet: 2 }, { sinceRider: n })), [false, true, true], "ctx.wet: the puddles say it has just rained");
  });
  test("starsDue: only at night in a fair sky, first and every third sequence", () => {
    for (const f of Object.keys(FAMILIES)) for (const [phase, rising] of CELLS) {
      assert.equal(I.starsDue(ctx("after", { phase, rising, ...wx(f) })), phase === "night" && (f === "clear" || f === "partly"), `${f} ${phase}`);
    }
    assert.deepEqual([null, 1, 2, 3].map((n) => I.starsDue(ctx("lead", { phase: "night" }), { sinceStars: n })), [true, false, false, true]);
  });
  test("the closed umbrella by the cask: the day, a fair sky, the cards still wet (ctx.wet)", () => {
    assert.equal(I.brollyOf(ctx("day", { wet: 2 })), true);
    assert.equal(I.brollyOf(ctx("day", { wet: 0 })), false);
    assert.equal(I.brollyOf(ctx("day", { wet: 2, ...wx("rain") })), false, "still raining");
    assert.equal(I.brollyOf(ctx("lead", { wet: 2 })), false);
  });
});

describe("weather and temperature", () => {
  const all = [];
  for (const part of ["lead", "day", "after"]) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx(part, { phase, rising, band, ...wx(f) }));
  test("storm and exceptional: nothing thrown, no chase, the cask bunged; never a flame frame", () => {
    for (const c of all) {
      const p = I.plan(c), wild = c.family === "storm" || c.family === "exceptional";
      assert.deepEqual([p.lob, p.chase, p.tap], [!wild, !wild, !wild], `${c.part} ${c.family}`);
      if (wild) assert.ok(!I.isFlame(p.fireF), `${c.part} ${c.phase}: ${p.fireF}`);
    }
  });
  test("the fire's size: 0.8 in rain, 0.7 in a storm and in the heat; people further back when warm or hot", () => {
    assert.equal(I.plan(ctx("day", wx("rain"))).scale, 0.8);
    assert.equal(I.plan(ctx("day", wx("storm"))).scale, 0.7);
    assert.equal(I.plan(ctx("day", { band: "hot" })).scale, 0.7);
    assert.equal(I.plan(ctx("day")).scale, 1);
    assert.deepEqual(BANDS.map((band) => I.plan(ctx("day", { band })).back), [0, 0, 0, 0, 10, 16]);
  });
  test("the sack cloth only on the eve (and the day's small hours) in rain, storm or snow", () => {
    for (const c of all) {
      const wet = ["rain", "storm", "snow"].includes(c.family);
      const want = wet && (c.part === "lead" || (c.part === "day" && c.phase === "night" && c.rising === true));
      assert.equal(I.plan(c).cover, want, `${c.part} ${c.family} ${c.phase} ${c.rising}`);
    }
  });
  test("the sky look: a nod in a fair sky, a shrug in cloud and fog, a palm out in rain, storm, snow and exceptional weather", () => {
    const want = { clear: "nod", partly: "nod", cloudy: "shrug", fog: "shrug", rain: "palm", storm: "palm", snow: "palm", exceptional: "palm" };
    for (const f of Object.keys(FAMILIES)) assert.equal(I.plan(ctx("lead", wx(f))).look, want[f], f);
  });
  test("a lit frame only on the day and in the day after's first half", () => {
    for (const c of all) {
      const lit = I.litF(I.plan(c).fireF), i = c.phase === "night" && c.rising === true ? 0 : ["dawn", "morning"].includes(c.phase) ? 1 : 2;
      if (c.part === "lead") assert.equal(lit, false, `lead ${c.phase}`);
      if (c.part === "after") assert.equal(lit, i <= 1, `after ${c.phase} ${c.rising}`);
    }
  });
  test("the fire's glow: 70 by day, 90 at dusk and night; less in rain, more in fog; 40 for the dying embers", () => {
    assert.deepEqual(["morning", "dusk", "night"].map((phase) => I.plan(ctx("day", { phase })).glow), [70, 90, 90]);
    assert.equal(I.plan(ctx("day", { phase: "dusk", ...wx("rain") })).glow, 72);
    assert.equal(I.plan(ctx("day", wx("fog"))).glow, 91);
    assert.equal(I.plan(ctx("after", { phase: "morning", rising: true })).glow, 40);
  });
});

describe("the art", () => {
  const A = I.ART, count = (rows, re) => rows.join("").split("").filter((c) => re.test(c)).length;
  test("sizes and frame counts", () => {
    const want = { roaster: [14, 22, 14], vintner: [14, 22, 14], kidA: [12, 17, 13], kidB: [12, 17, 13], bundle: [10, 5, 1], chestnut: [4, 4, 4], cone: [8, 8, 5], basket: [10, 7, 3], jug: [6, 8, 1], halfCloak: [4, 3, 1], brolly: [4, 13, 1], fire: [24, 14, 10], cask: [18, 17, 3], ridge: [60, 12, 1], rider: [12, 10, 8], pleiades: [9, 7, 1] };
    for (const [n, [w, h, k]] of Object.entries(want)) assert.deepEqual([A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length], [w, h, k], n);
  });
  test("the fire: rows 0-4 empty in every frame (low flames); no lit pixel in the sticks, the pile, the ash or under the cloth; LIT frames are litF", () => {
    I.FIRE.forEach((f, i) => {
      for (let y = 0; y < 5; y++) assert.match(f[y], /^\.+$/, `frame ${i} row ${y}`);
      assert.equal(I.LIT.test(f.join("")), I.litF(i), `frame ${i}`);
    });
    for (const i of [0, 1, 2, 8, 9]) assert.equal(I.LIT.test(I.FIRE[i].join("")), false, `frame ${i}`);
    assert.equal(count(I.FIRE[7], /[EF]/), 5, "the dying embers: five ember pixels");
  });
  test("the decorated cone has bands, not a face: no two lone dots of colour on one row", () => {
    const lone = (r, x) => r[x] !== "f" && r[x] !== "." && r[x - 1] !== r[x] && r[x + 1] !== r[x];
    for (const f of [1]) I.CONE[f].slice(3).forEach((r, y) => assert.ok([...r].filter((_, x) => lone(r, x)).length <= 1, `row ${y + 3}: ${r}`));
  });
  test("the cloak is the only red: r and d only in the rider and the half cloak", () => {
    for (const [n, d] of Object.entries(A)) {
      const red = d.frames.some((f) => /[rd]/.test(f.join("")));
      assert.equal(red, n === "rider" || n === "halfCloak", n);
    }
  });
  test("the rider: no halo (no yellow, white or cream), nothing above the helmet; the full cloak 12 px or more, the half 6 or fewer", () => {
    I.RIDER.forEach((f, i) => {
      assert.doesNotMatch(f.join(""), /[ywnfF]/, `frame ${i}`);
      const helmet = f.findIndex((r) => r.includes("A"));
      assert.ok(f.slice(0, helmet).every((r) => /^\.+$/.test(r)), `frame ${i}`);
      const red = count(f, /[rd]/);
      if (i <= 2) assert.ok(red >= 12, `frame ${i}: ${red}`);
      if (i >= 4) assert.ok(red <= 6 && red > 0, `frame ${i}: ${red}`);
    });
  });
  test("the wine: W only in the cask's frame 2, three pixels", () => {
    for (const [n, d] of Object.entries(A)) d.frames.forEach((f, i) => assert.equal(count(f, /W/), n === "cask" && i === 2 ? 3 : 0, `${n} ${i}`));
  });
  test("the soot: at most 2 pixels per frame, side by side on the near cheek, and on every frame of the children", () => {
    for (const [n, body] of [["kidSmudge", I.KID], ["roasterSmudge", I.ADULT]]) A[n].frames.forEach((f, i) => {
      const pts = [];
      f.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") pts.push([x, y, c]); }));
      assert.ok(pts.length <= 2, `${n} ${i}: ${pts.length}`);
      if (n === "kidSmudge") assert.equal(pts.length, 2, `${n} ${i}`);
      const e = I.eyesOf(body[i]);
      for (const [x, y, c] of pts) { assert.equal(c, "C"); assert.equal(y - 1, e[0] + 1); assert.ok(x - 1 > e[1], `${n} ${i}: right of the near eye`); }
      if (pts.length === 2) assert.equal(pts[0][1], pts[1][1]);
    });
  });
  test("the ridge is built from RIDGE_TOP: 60 tops within 0-11, the top pixel Q, R below it (trees aside)", () => {
    assert.equal(I.RIDGE_TOP.length, 60);
    assert.ok(I.RIDGE_TOP.every((t) => Number.isInteger(t) && t >= 0 && t <= 11));
    assert.equal(I.RIDGE_TOP[0], 11);
    assert.equal(Math.min(...I.RIDGE_TOP), I.RIDGE_TOP[I.CREST]);
    const treeCols = new Set(I.TREES.flatMap((x) => [x, x + 1, x + 2, x + 3]));
    for (let x = 0; x < 60; x++) {
      if (treeCols.has(x)) continue;
      const col = I.RIDGE.map((r) => r[x]).join(""), t = I.RIDGE_TOP[x];
      assert.equal(col, ".".repeat(t) + "Q" + "R".repeat(11 - t), `column ${x}`);
    }
  });
  test("the rider's path keeps him in the ridge's box (120 × 48)", () => {
    const sp = { w: 28, h: 24 };
    for (const [a, b] of [[7, I.CREST], [I.CREST, 53]]) for (const k of I.alongProfile(I.RIDGE_TOP, a, b, 12, sp, 24)) {
      const [x, y] = k.transform.match(/-?\d+/g).map(Number);
      assert.ok(x >= 0 && x + sp.w <= 120 && y >= 0 && y + sp.h <= 48, k.transform);
    }
  });
  test("names: nothing named for a saint, a halo, a beggar, a sword, a lantern, a goose, a drink, fireworks or a flag", () => {
    const bad = /saint|santo|halo|beggar|mendigo|sword|lantern|goose|drink|firework|rocket|flag/i;
    for (const n of [...Object.keys(A), ...Object.keys(I.AD), ...Object.keys(I.KD), ...Object.keys(I.FIRE_AT)]) assert.doesNotMatch(n, bad, n);
  });
});
