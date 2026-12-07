// Skyfolk 0.3.0, show file "santo-amaro-pt": built from src/seasons/santo-amaro-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "santo-amaro-pt";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, bob, cardLeg, castPass, cell, defineSeason, evening, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, lampsLit, lazyArt, legDir, legOnCard, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, route, routeVia, shadesOn, snowTop, steadyGlowHtml, stretchLeg, walkRoute } = K;
{ // the show's own code
// santo-amaro-pt: Santo Amaro (Madeira, 15 Jan; one day: the lapinha is taken down in the morning, its oranges, wheat and greenery packed into a box; in the afternoon a neighbour, broom in hand, knocks and the cupboard's last honey biscuits are "swept"; at dusk the last broa and the empty tin; at night the doors close and the broom leans by them)
//
// "Varrer os armários": on Saint Amaro's day, the end of the Festa,
// neighbours go from house to house, broom in hand, to finish the last
// broas, cakes and liqueurs. Each sequence is one house on one card: its
// stepped stand (the lapinha, drawn as in A Festa but without the Child,
// who is not handled here) and its cupboard. The liqueur is a plain bottle
// with two tiny glasses that never leave the shelf: nobody drinks.

// ---- art
const SA_PAL = {
  ...PAL, O: "#f08a1c", Q: "#c96a10", G: "#6fae3a", D: "#2f6b3a", M: "#7a9a4a", W: "#f4f1e8", A: "#9a968e", T: "#b8623a",
  K: "#c9a063", C: "#4a2c1a", F: "#ffd98a", f: "#fff2c4", H: "#d9dde2",
  R: "#8a5a34", j: "#6a4226", m: "#5e3f2a", // cupboard wood, its panels, its inside
  B: "#c47e3a", q: "#e8b070", E: "#2a170c", // a broa, its honey light, the dark bolo de mel
  I: "#8e9aa8", i: "#c9d2dc", V: "#3f7a5a", // the tin, its rim; the plain bottle
  X: "#c49a62", x: "#9a7444", // the cardboard box
  h: "#b88a4a", Y: "#e0b84a", Z: "#8a6a2a", // the broom: handle, straw, its binding
  c: "#566a8c", // the neighbour's cap
};
const pal = (o) => ({ ...SA_PAL, ...o });
// hair, trousers, skirt and cap a step lighter than A Festa's, so they stay apart from a dark card
const VIZ_P = pal({ N: PAL.a, P: "#5a6b4a", S: "#5a6b4a", J: PAL.w, L: "#56545e" });
const DONA_P = pal({ N: "#6a4a36", P: "#7a3b52", S: "#7a3b52", J: PAL.w, L: "#5a5660" });

// A grown-up facing right, after A Festa's townsfolk (rewritten here: a
// show is its own file). o.w: the host (a woman, 18 × 21; else the
// neighbour, 20 × 22, room in front for the broom), dy: bent over,
// legs [a, b] | "tuck", arm (a path from the shoulder), broom: "hand" |
// "sweep" | "sweep2", munch: a full cheek, box: the cardboard box carried.
const ARMS = {
  side: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], carry: [[1, 1], [2, 2], [3, 2], [4, 2]], hold: [[1, 1], [2, 2], [3, 2]],
  low: [[1, 0], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5]], sweep: [[1, 0], [2, 1], [3, 2], [4, 3]],
  knock: [[1, 0], [2, -1], [3, -1], [4, -2]], reach: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
  up: [[1, 0], [2, -1], [3, -2], [4, -3]], wave: [[1, 0], [2, -1], [2, -2], [2, -3], [2, -4], [2, -5]],
};
function person(o = {}) {
  const w = !!o.w, ox = w ? 2 : 4, g = grid(w ? 18 : 20, w ? 21 : 22), [P, H, V] = pen(g), dy = o.dy || 0, X = (x) => x + ox;
  // the broom first: whatever of the body stands in front of it hides it
  // in the hand, head down and off the ground; with the hand busy, stood on its straw against him
  if (o.broom === "hand") {
    const up = (o.arm || "side") === "carry" ? 1 : 0, b = 17 - up;
    if (up) line(g, 18, 5, 17, b - 1, "h"); else line(g, 14, 7, 16, b - 1, "h");
    const c = up ? 17 : 16;
    P(c, b, "Z"); H(c - 1, c + 1, b + 1, "Y"); H(c - 1, c + 2, b + 2, "Y"); H(c - 2, c + 2, b + 3, "Y"); H(c - 1, c + 2, b + 4, "Y");
  }
  if (o.broom === "sweep" || o.broom === "sweep2") {
    const s = o.broom === "sweep2" ? 1 : 0;
    line(g, 14, 7, 17 - s, 17, "h"); H(16 - s, 18 - s, 18, "Z"); H(15 - s, 19 - s, 19, "Y"); H(14 - s, 19 - s, 20, "Y"); H(14 - s, 19, 21, "Y");
  }
  if (w) { H(X(2), X(3), 1 + dy, "N"); H(X(2), X(4), 2 + dy, "N"); H(X(5), X(9), 1 + dy, "N"); P(X(4), 3 + dy, "N"); P(X(4), 4 + dy, "N"); }
  else { H(X(5), X(9), dy, "c"); H(X(4), X(11), 1 + dy, "c"); P(X(4), 2 + dy, "N"); P(X(4), 3 + dy, "N"); }
  for (let y = 2; y <= 6; y++) H(X(5), X(10), y + dy, "s");
  const ey = 3 + dy;
  P(X(8), ey, "k"); P(X(10), ey, "k");
  if (o.munch) { P(X(11), 4 + dy, "s"); P(X(11), 5 + dy, "s"); P(X(10), 5 + dy, "a"); }
  if (w) {
    for (let y = 7 + dy; y <= 9 + dy; y++) H(X(3), X(10), y, "J");
    for (let y = 10 + dy; y <= 13; y++) H(X(4), X(9), y, "P");
    for (let y = 14; y <= 18; y++) H(X(3), X(10), y, "L");
    for (let y = Math.max(11, 10 + dy); y <= 17; y++) H(X(8), X(10), y, "W"); // the apron
  } else { H(X(6), X(9), 7 + dy, "J"); for (let y = 8 + dy; y <= 14; y++) H(X(4), X(9), y, "P"); }
  const lg = o.legs || [0, 0];
  if (w) { if (lg === "tuck") H(X(5), X(8), 19, "k"); else { const [a, b] = lg; P(X(5 + a), 19, "k"); P(X(8 + b), 19, "k"); H(X(4 + a), X(5 + a), 20, "a"); H(X(8 + b), X(9 + b), 20, "a"); } }
  else if (lg === "tuck") { H(X(5), X(9), 15, "L"); H(X(5), X(6), 16, "L"); H(X(8), X(9), 16, "L"); H(X(4), X(6), 17, "a"); H(X(8), X(10), 17, "a"); }
  else {
    const [a, b] = lg;
    for (let y = 15; y <= 20; y++) { const t = (y - 15) / 5, A = Math.round(a * t), B = Math.round(b * t); H(X(5 + A), X(6 + A), y, "L"); H(X(8 + B), X(9 + B), y, "L"); }
    H(X(5 + a), X(7 + a), 21, "a"); H(X(8 + b), X(10 + b), 21, "a");
  }
  const path = ARMS[o.arm || "side"];
  path.forEach(([dx, dy2], i) => P(X(9) + dx, 8 + dy + dy2, i === path.length - 1 ? "s" : "S"));
  if (o.box) { for (let y = 9; y <= 13; y++) H(X(11), X(15), y, y === 9 ? "x" : "X"); P(X(15), 11, "x"); P(X(11), 10, "s"); }
  return { rows: out(g), eye: dy ? null : ey };
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const sheet = (list) => { const s = list.map(person); return { frames: s.map((q) => q.rows), eyes: s.map((q) => q.eye) }; };
// the neighbour: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 knock, 8-9 sweep, 10 munch, 11 reach, 12 wave
function neighbour(broom) {
  const b = broom ? "hand" : null, arm = broom ? "carry" : "side";
  return sheet([
    ...W4.map((legs) => ({ legs, arm, broom: b })), { legs: "tuck", arm, broom: b }, { legs: [-2, 2], arm, broom: b }, { arm, broom: b },
    { arm: "knock", broom: b }, { arm: broom ? "sweep" : "low", broom: broom && "sweep" }, { arm: broom ? "sweep" : "low", broom: broom && "sweep2" },
    { arm, broom: b, munch: 1 }, { arm: "reach", broom: b }, { arm: "wave", broom: b },
  ]);
}
const VIZ = neighbour(true), VIZ_FREE = neighbour(false);
// the host: 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 the box carried, 9 bend, 10 reach up, 11 reach, 12 wave, 13 munch, 14 a slip with the box
const DONA = sheet([
  ...W4.map((legs) => ({ w: 1, legs })), { w: 1, legs: "tuck", arm: "reach" }, { w: 1, legs: [-2, 2], arm: "reach" }, { w: 1 },
  { w: 1, legs: [-1, 1], arm: "hold", box: 1 }, { w: 1, legs: [1, -1], arm: "hold", box: 1 }, { w: 1, dy: 4, arm: "low" }, { w: 1, arm: "up" },
  { w: 1, arm: "reach" }, { w: 1, arm: "wave" }, { w: 1, munch: 1 }, { w: 1, legs: [-2, 2], arm: "hold", box: 1 },
]);
const VF = { stand: 6, knock: 7, sweep: [8, 9], munch: 10, reach: 11, wave: 12 };
const DF = { stand: 6, carry: 7, bend: 9, up: 10, reach: 11, wave: 12, munch: 13, slip: 14 };

// The lapinha (42 × 30): A Festa's stepped stand (the table, three steps,
// the wicker arch) with no Child and no lamps, and the cardboard box beside
// it. Frames: 0 dressed, no box; 1 dressed, the box open; 2 the oranges in
// the box; 3 the wheat and the greenery in it too, the stand bare; 4 the box
// shut.
const LAP_TOP = 4;
const ORANGES = [[5, 20], [9, 20], [18, 20], [22, 20]], SAUCERS = [[7, 17], [19, 17], [10, 13], [16, 13]], BOX_AT = [35, 25];
function lapinha(f) {
  const g = grid(42, 34), [P, H, V] = pen(g), fruit = f <= 1, wheat = f <= 2;
  for (let y = 26; y <= 30; y++) H(1, 27, y, y === 30 ? "u" : "W");
  for (let x = 1; x <= 27; x += 2) { P(x, 30, "W"); if (x < 27) P(x + 1, 29, "u"); }
  H(1, 2, 26, "M"); H(26, 27, 26, "M");
  for (let y = 31; y <= 33; y++) { P(2, y, "b"); P(26, y, "b"); }
  [[3, 25, 22], [6, 22, 18], [9, 19, 14]].forEach(([a, b, y0]) => { for (let y = y0; y < y0 + 4; y++) H(a, b, y, y === y0 + 3 ? "A" : "W"); V(b, y0 + 1, y0 + 3, "A"); });
  for (let k = 0; k <= 120; k++) {
    const t = (Math.PI * k) / 120, x = Math.round(14 + 13 * Math.cos(t)), y = Math.round(25 - 20 * Math.sin(t));
    P(x, y, "K");
    if (wheat && k % 4 === 2) P(Math.round(14 + 14 * Math.cos(t)), Math.round(25 - 21 * Math.sin(t)), k % 12 === 2 ? "G" : "D");
  }
  if (fruit) for (const [x, y] of ORANGES) { H(x, x + 1, y, "O"); H(x, x + 1, y + 1, x % 2 ? "Q" : "O"); }
  if (wheat) {
    for (const [x, y] of SAUCERS) { H(x, x + 2, y, "T"); H(x, x + 2, y - 1, "G"); H(x, x + 2, y - 2, "G"); P(x + 1, y - 2, "D"); }
    P(14, 11, "D"); H(13, 15, 12, "D"); P(14, 13, "G");
  }
  if (f >= 1) {
    for (let y = 27; y <= 33; y++) { H(31, 39, y, y === 27 ? "x" : "X"); P(39, y, "x"); }
    H(33, 37, 30, "x");
    if (f === 4) H(31, 39, 26, "X");
    else { P(30, 26, "X"); P(29, 25, "X"); P(40, 26, "X"); P(41, 25, "X"); }
    if (f === 2 || f === 3) { P(33, 26, "O"); P(34, 26, "O"); P(36, 26, "Q"); P(37, 26, "O"); }
    if (f === 3) { H(32, 38, 26, "D"); H(33, 37, 25, "G"); P(35, 24, "D"); P(34, 26, "O"); P(37, 26, "O"); }
  }
  return out(g).slice(LAP_TOP);
}
const LAPINHA = [0, 1, 2, 3, 4].map(lapinha);

// The cupboard (26 × 30), two doors. Frames: 0 shut; 1 open: the tin with
// three broas, the bolo de mel on its plate, a plain bottle and two tiny
// glasses; 2 two broas; 3 one; 4 one, the cake gone (crumbs on the plate);
// 5 the tin tipped over, empty; 6 shut, the broom leaning on its right; 7
// on its left.
const BROAS = [[8, 8], [12, 8], [10, 6]];
function cupboard(f) {
  const g = grid(26, 30), [P, H, V] = pen(g), open = f >= 1 && f <= 5;
  H(4, 21, 0, "C"); H(3, 22, 1, "C"); H(3, 22, 2, "R");
  for (let y = 3; y <= 27; y++) { P(4, y, "C"); P(21, y, "C"); }
  H(4, 21, 28, "C"); P(5, 29, "C"); P(20, 29, "C");
  if (!open) {
    for (let y = 3; y <= 27; y++) { H(5, 20, y, "R"); P(12, y, "C"); }
    for (const [a, b] of [[6, 10], [14, 19]]) { H(a, b, 5, "j"); H(a, b, 25, "j"); V(a, 5, 25, "j"); V(b, 5, 25, "j"); }
    P(11, 15, "y"); P(13, 15, "y");
  } else {
    for (let y = 3; y <= 27; y++) { H(5, 20, y, "m"); H(2, 3, y, "R"); H(22, 23, y, "R"); }
    V(1, 4, 26, "C"); V(24, 4, 26, "C"); P(3, 15, "y"); P(22, 15, "y");
    H(5, 20, 14, "R"); H(5, 20, 15, "C"); H(5, 20, 27, "R");
    if (f <= 4) {
      H(8, 14, 10, "i"); for (let y = 11; y <= 13; y++) H(8, 14, y, "I"); H(8, 14, 12, "i");
      V(17, 8, 13, "i"); V(16, 9, 12, "I"); // the lid, on its edge
      BROAS.slice(0, [0, 3, 2, 1, 1][f]).forEach(([x, y]) => { H(x, x + 2, y, "B"); H(x, x + 2, y + 1, "B"); P(x + 1, y, "q"); });
    } else {
      // the tin on its side across the shelf: a long grey body with a light
      // band, its open mouth to the right (a light rim round the dark,
      // empty inside), the last crumbs spilled out in front of it
      for (let y = 8; y <= 13; y++) H(5, 14, y, y === 8 || y === 11 ? "i" : "I");
      V(15, 7, 13, "i"); V(18, 8, 12, "i"); H(16, 17, 7, "i"); H(16, 17, 13, "i");
      for (let y = 8; y <= 12; y++) H(16, 17, y, "k");
      P(19, 13, "q"); P(20, 12, "B");
    }
    H(6, 12, 26, "w"); P(5, 25, "w"); P(13, 25, "w");
    if (f <= 3) { H(8, 10, 22, "E"); for (let y = 23; y <= 25; y++) H(7, 11, y, "E"); P(8, 23, "q"); P(10, 23, "q"); P(9, 22, "q"); }
    else { P(8, 25, "E"); P(10, 25, "q"); }
    P(17, 17, "K"); V(17, 18, 19, "V"); for (let y = 20; y <= 26; y++) H(16, 18, y, "V"); P(16, 21, "v");
    for (const x of [13, 19]) { H(x, x + 1, 24, "g"); H(x, x + 1, 25, "g"); P(x, 26, "g"); P(x + 1, 26, "g"); }
  }
  if (f === 6) { line(g, 25, 5, 23, 23, "h"); P(23, 24, "Z"); H(22, 24, 25, "Y"); H(22, 25, 26, "Y"); H(21, 25, 27, "Y"); H(22, 25, 28, "Y"); }
  if (f === 7) { line(g, 0, 5, 2, 23, "h"); P(2, 24, "Z"); H(1, 3, 25, "Y"); H(0, 3, 26, "Y"); H(0, 4, 27, "Y"); H(0, 3, 28, "Y"); }
  return out(g);
}
const ARMARIO = [0, 1, 2, 3, 4, 5, 6, 7].map(cupboard);
// The window beside it (13 × 14): 0 by day, 1 lit, 2 misted, 3 misted and lit.
function janela(f) {
  const g = grid(13, 14), [P, H, V] = pen(g), lit = f % 2 === 1, mist = f >= 2;
  // misted: the panes white below their top rows (warm white when lit, so
  // the light still shows above it and through the streaks), an uneven
  // edge, clear streaks where drops ran down
  const clear = lit ? "F" : "v", fog = lit ? "W" : "H";
  for (let y = 1; y <= 11; y++) H(1, 11, y, mist && y >= 3 ? fog : clear);
  if (mist) { P(2, 3, clear); P(5, 3, clear); P(8, 3, clear); P(10, 3, clear); V(3, 5, 11, clear); V(9, 3, 9, clear); V(4, 9, 11, clear); P(8, 4, clear); V(10, 8, 11, clear); }
  H(0, 12, 0, "C"); H(0, 12, 12, "C"); V(0, 0, 12, "C"); V(12, 0, 12, "C"); V(6, 1, 11, "C"); H(1, 11, 6, "C");
  H(0, 12, 13, "A");
  return out(g);
}
const JANELA = [0, 1, 2, 3].map(janela);
const PROPS = {
  broa: [[".BB.", "BqqB", "BBqB", ".BB."]],
  migalha: [["Bq", "BB"]],
  laranja: [[".D.", "OOO", ".Q."]],
  pires: [["GDG", "GGG", "TTT"]],
  rama: [["D.G.D", ".DDD.", "..D.."]],
  fatia: [["E...", "EEq.", "EEEE"]],
};

const art = (frames, o) => ({ frames, pal: SA_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const shades = (sh, ox) => over(shadesOn(sh.frames, (g, i) => (sh.eyes[i] == null ? null : [sh.eyes[i], ox + 7, ox + 10])));
const ART = {
  vizinho: art(VIZ.frames, { pal: VIZ_P }), vizinhoLivre: art(VIZ_FREE.frames, { pal: VIZ_P }), dona: art(DONA.frames, { pal: DONA_P }),
  vizinhoSnow: over(snowTop(VIZ.frames, { rel: true, skip: "YhZ" })), vizinhoLivreSnow: over(snowTop(VIZ_FREE.frames, { rel: true })), donaSnow: over(snowTop(DONA.frames, { rel: true })),
  vizinhoShades: shades(VIZ, 4), vizinhoLivreShades: shades(VIZ_FREE, 4), donaShades: shades(DONA, 2),
  lapinha: art(LAPINHA), armario: art(ARMARIO), janela: art(JANELA),
  ...Object.fromEntries(Object.entries(PROPS).map(([k, f]) => [k, art(f)])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene per time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening).
const SCENE_OF = ["espreitar", "espreitar", "desmanchar", "visita", "ultima", "fechar"];
const sceneOf = (ctx) => SCENE_OF[cell(ctx)];
// What the stand and the cupboard show when the scene opens.
const LAP_AT = { espreitar: 0, desmanchar: 0, visita: 4, ultima: 4, fechar: 4 };
const CUP_AT = { espreitar: 0, desmanchar: 0, visita: 0, ultima: 0, fechar: 5 };
function plan(ctx) {
  const f = ctx.family, b = ctx.band, scene = sceneOf(ctx), wild = WILD(f);
  return {
    scene, wild, lap: LAP_AT[scene], cup: CUP_AT[scene],
    broas: wild ? 1 : 2, cake: !wild, shake: f === "rain" || f === "storm", appear: f === "fog",
    lit: lampsLit(ctx), mist: b === "freezing" || b === "cold" || f === "snow",
    slip: !!LOOKS.of(ctx).slip,
    main: scene === "desmanchar" ? "lapinha" : "armario",
  };
}
const windowOf = (P) => (P.mist ? 2 : 0) + (P.lit ? 1 : 0);

// ---- the house: one card, the stand on its left, the cupboard on its right
// GAP: between the cupboard and the window, on the host's side: room for her to stand clear of it
const BOTH = 280, ONE = 190, GAP = 34;
const cupW = (S) => S.janela.w + GAP + S.armario.w;
function houseCard(run, st) {
  const cards = DECOR.forDecor(run.owner), own = ownCard(run), o = { room: 76, own };
  for (const need of [BOTH, ONE]) {
    const c = pickCard(cards, need, { ...o, avoid: st.last ? [st.last] : [] }) || pickCard(cards, need, o);
    if (c) return c;
  }
  return null;
}
const deco = (run, spec, el) => run.decorate({ zone: "centre-top", inset: 4, sink: 2, pick: onCardEl(el), grow: fadeIn, leave: fadeOut, ...spec });
// wr: the window on the right of the cupboard (on the host's side, so the
// neighbour's broom never stands in front of it)
function setHouse(run, S, P, card, wr) {
  const both = card.width >= BOTH, h = {};
  if (both || P.main === "lapinha") {
    const sp = S.lapinha;
    h.lap = deco(run, { id: "lapinha", at: both ? 0.27 : 0.42, w: sp.w, h: sp.h, data: { f: P.lap }, draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); } }, card.el);
  }
  if (both || P.main === "armario") {
    const A = S.armario, J = S.janela, jy = 12;
    h.cup = deco(run, {
      id: "armario", at: both ? 0.7 : 0.5, w: cupW(S), h: A.h, data: { f: P.cup, w: windowOf(P), wr },
      draw: (box) => {
        const D = box.data, jx = wr ? A.w + GAP : 0, glow = D.w % 2 ? steadyGlowHtml(40, jx + J.w / 2, jy + J.h / 2, { opacity: 0.55 }) : "";
        box.el.innerHTML = glow + frameHtml(J, D.w, jx, jy) + frameHtml(A, D.f, cupOff(D, S), 0);
      },
    }, card.el);
  }
  return h;
}
// Viewport points: art pixel (x, y) of the stand or the cupboard (the ring adds one).
const lapPt = (d, [x, y]) => { const b = firstBox(d); return b && { x: b.x + (x + 1) * 2 + 1, y: b.y + (y + 1 - LAP_TOP) * 2 }; };
const cupOff = (data, S) => (data.wr ? 0 : S.janela.w + GAP);
const cupPt = (d, S, [x, y]) => { const b = firstBox(d); return b && { x: b.x + cupOff(d.data, S) + (x + 1) * 2 + 1, y: b.y + (y + 1) * 2 }; };
const cupCx = (d, S) => { const b = firstBox(d); return b && b.x + cupOff(d.data, S) + S.armario.w / 2; };
const lapCx = (d) => { const b = firstBox(d); return b && b.x + (14 + 1) * 2; };
const boxCx = (d) => { const b = firstBox(d); return b && b.x + (BOX_AT[0] + 1) * 2; };

// ---- the people
// home: the host at her own cupboard, indoors: no umbrella there
function dressOf(run, look, kind, S, home) {
  const v = kind !== "dona";
  return (el) => LOOKS.dress(run, el, look, { umbrella: home ? null : v ? [-3, -12] : [-5, -12], strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] }, glow: 60, mouth: v ? [10, 11] : [8, 11] });
}
const WHO = { dona: { name: "dona" }, vizinho: { name: "vizinho" } }; // data-sf-actor
function actor(X, kind, home = false) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  const o = { speed: 58 * k, cycle: 480 / k, dress: dressOf(run, look, kind, S, home) };
  return C.actor(S[kind], WHO[kind].name, o);
}
// a person fades in where they stand (at home, or out of the fog)
async function appear(X, a, x, d, ms = 700) {
  const { C, L } = X;
  C.place(a, x, L.y, d); C.pose(a, 6, d);
  return $(C.move(a.el, [{ ...C.at(a, x, L.y), opacity: 0 }, { ...C.at(a, x, L.y), opacity: 1 }], ms));
}
// a few steps back the way they came, a hop down, faded
async function leave(X, a, dir) {
  const { C, L } = X, x = onLeg(L, a.x + dir * 26);
  if (Math.abs(x - a.x) > 4 && !(await C.walk(a, L, x))) return false;
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + dir * 22, a.y + 30), opacity: 0 }], 520, "ease-in");
}
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 260));
const mouthOf = (a, host) => onActor(a, [host ? 26 : 30, 13]);
async function eat(X, a, sp, from) {
  const { C, S, run } = X, m = mouthOf(a, a === X.host);
  await $(C.toss(sp, 0, from, m, 16, 650));
  C.pose(a, a === X.host ? DF.munch : VF.munch);
  await $(C.wait(500));
  C.toss(S.migalha, 0, { x: m.x, y: m.y + 4 }, { x: m.x + a.d * 4, y: X.L.y }, 2, 600);
  bob(run, a, [0, 1, 0, 1, 0], 600);
  await $(C.wait(400));
  C.pose(a, 6);
  return true;
}
// the neighbour's broom sweeps the shelf (the broom only ever touches the cupboard's front)
const sweep = (X, ms = 900) => hold(X, X.viz, VF.sweep, ms, X.d);
async function knock(X) {
  const { C, viz, P, run } = X;
  if (P.shake) {
    const u = viz.el.querySelector('[data-look="umbrella"]');
    if (u) { bob(run, u, [0, -3, 3, -3, 3, 0], 700, "X"); await $(C.wait(800)); }
  }
  await hold(X, viz, [VF.knock, VF.stand], 1300, X.d);
  nod(run, viz);
  return $(C.wait(300));
}
const door = (X, f, ms = 700) => fadeFrame(X.run, X.h.cup, f, ms);

// One scene on the house's card: the route there, the actors, then act(X).
function routeTo(run, el, side) {
  const cards = DECOR.forPass(run.owner), card = cards.find((c) => c.el === el);
  if (!card) return null;
  const legs = routeVia(run, { cards, side, want: new Set([el]), max: 3, room: 56 }), k = legOnCard(legs, el);
  if (k < 0) return { legs: [cardLeg(card, side, 12)], k: 0 };
  return { legs: legs.slice(0, k + 1), k };
}
async function atHouse(X0, act) {
  const { run, side, P, r } = X0, look = LOOKS.of(X0.ctx), k0 = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs: r.legs, stand: 6, speed: 58 * k0, cycle: 480 / k0 }, async (C, legs) => {
    const L = legs[r.k], d = legDir(L), X = { ...X0, C, legs, k: r.k, L, d, look, slip: P.slip };
    stretchLeg(L, L.x0 - d * 200, L.x1 + d * 200, 8);
    await act(X);
  });
}
// the walk in along the route to x on the house's leg (one slip on ice, on an earlier leg)
const walkIn = (X, a, x) => walkRoute(X.C, X.legs, { a }, X.k, x, { slip: (m, g) => g < X.k && X.slip && !(X.slip = false) });
// the neighbour comes to the cupboard's door: along the cards, or out of the fog
async function arrive(X, x) {
  const { C, viz, d, P } = X;
  if (P.appear) {
    await appear(X, viz, onLeg(X.L, x - d * 40), d, 1600);
    await $(C.walk(viz, X.L, x));
  } else await $(walkIn(X, viz, x));
  C.pose(viz, 6, d);
  return true;
}
// at dusk and in the evening the neighbour is already at the door (the
// visit goes on): he fades in where he stands, or comes out of the fog
const there = (X, x) => (X.P.appear ? arrive(X, x) : appear(X, X.viz, x, X.d, 900));
// the stand and the cupboard's places on the leg: the neighbour before the door, the host past it
function places(X) {
  const { S, h, L, d } = X, cx = cupCx(h.cup, S), half = S.armario.w / 2;
  if (cx == null) return null;
  return { cx, viz: onLeg(L, cx - d * (half + 14)), host: onLeg(L, cx + d * (half + 6)) };
}

// The crumbs swept off the card: a handful of them thrown from the broom's
// straw past the card's edge, falling a little way below its top and fading
// there, with a puff of dust (transform and opacity only).
function swept(X, a) {
  const { C, S, L, run } = X, out = -X.d, c = L.c, edge = c ? (out < 0 ? c.l : c.r) : a.x + out * 30;
  const from = { x: a.x + out * 16, y: L.y - 2 };
  puff(run, edge + out * 4, L.y - 2, { n: 12, spread: 20, colour: SA_PAL.q, dx: out * 14, dy: 6, ms: 900 });
  C.wait(250).then((ok) => ok && puff(run, edge + out * 10, L.y + 6, { n: 8, spread: 16, colour: SA_PAL.B, dx: out * 10, dy: 10, ms: 900 }));
  [[6, 14], [12, 24], [18, 18], [9, 32], [22, 28], [4, 26], [15, 40], [26, 36], [11, 46], [20, 50]].forEach(([dx, dy], i) => C.wait(i * 80).then((ok) => ok && C.toss(S.migalha, 0, from, { x: edge + out * dx, y: L.y + dy }, 12, 700 + i * 40, { keep: true })).then((el) => {
    if (el && el.isConnected) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  }));
}

// ---- the scenes
const SCENES = {
  // small hours and dawn: the host looks in on the full cupboard; the stand is still dressed
  espreitar: (X0) => atHouse(X0, async (X) => {
    const { C, S, h } = X, at = places(X);
    if (!at) return;
    const host = (X.host = actor(X, "dona", true));
    await appear(X, host, at.host, -X.d, 900);
    await hold(X, host, DF.reach, 700, -X.d);
    await door(X, 1);
    await hold(X, host, DF.stand, 1800, -X.d);
    nod(X.run, host);
    await $(C.wait(600));
    await hold(X, host, DF.reach, 600, -X.d);
    await door(X, 0);
    C.pose(host, 6, X.d);
    if (h.lap) await hold(X, host, DF.stand, 1200, Math.sign(lapCx(h.lap) - host.x) || -X.d);
    await $(C.wait(900));
    return $(leave(X, host, X.d));
  }),
  // morning: the lapinha comes down, one thing at a time into the box
  desmanchar: (X0) => atHouse(X0, async (X) => {
    const { C, S, h, L, run } = X, d = h.lap;
    if (!firstBox(d)) return;
    const host = (X.host = actor(X, "dona")), bx = boxCx(d), x = onLeg(L, bx + 26);
    host.carry = DF.carry;
    // on ice the slip comes on the house's own card, the box held tight: a
    // few steps in, clear of the stand, a 36 px slide with a wobble (as the
    // toolkit's slip) and a spray of frost at her feet, a rest, then on
    const s = Math.sign(x - L.x0) || 1, slipAt = X.slip && Math.abs(x - L.x0) > 90 ? onLeg(L, L.x0 + s * 14) : null;
    X.slip = false;
    await $(walkIn(X, host, slipAt != null ? slipAt : x));
    if (slipAt != null) {
      C.pose(host, DF.slip, s);
      const x0 = host.x;
      host.x = onLeg(L, x0 + s * 36);
      puff(run, x0, L.y - 1, { n: 6, spread: 12, colour: "#eef3fb", dx: -s * 8, ms: 600 });
      run.fx(host.el.sq, [0, -10, 8, -6, 3, 0].map((r) => ({ transform: `rotate(${r * s}deg)` })), { duration: 900, easing: "ease-in-out" });
      await $(C.move(host.el, [C.at(host, x0, host.y), C.at(host, host.x, host.y)], 700, "cubic-bezier(.2,.7,.3,1)"));
      await $(C.wait(700));
      await $(C.walk(host, L, x));
    }
    host.carry = null;
    await hold(X, host, DF.bend, 900, -1);
    await fadeFrame(run, d, 1, 600);
    const into = lapPt(d, BOX_AT), toss = async (sp, at, f) => {
      await hold(X, host, f, 400, -1);
      await $(C.toss(sp, 0, lapPt(d, at), into, 18, 700));
    };
    for (const o of ORANGES.slice(0, 2)) await toss(S.laranja, o, DF.reach);
    await fadeFrame(run, d, 2, 600);
    for (const s of SAUCERS.slice(0, 2)) await toss(S.pires, s, DF.reach);
    await toss(S.rama, [13, 6], DF.up);
    await fadeFrame(run, d, 3, 700);
    await hold(X, host, DF.bend, 900, -1);
    await fadeFrame(run, d, 4, 600);
    await hold(X, host, DF.stand, 1400, -1);
    nod(run, host);
    await $(C.wait(700));
    return $(leave(X, host, 1));
  }),
  // afternoon: the visit; the broom sweeps the shelf, the broas go one by one
  visita: (X0) => atHouse(X0, async (X) => {
    const { C, S, h, P, run } = X, at = places(X);
    if (!at) return;
    const host = (X.host = actor(X, "dona", true)), viz = (X.viz = actor(X, "vizinho"));
    await appear(X, host, at.host, -X.d, 900);
    await arrive(X, at.viz);
    await knock(X);
    await hold(X, host, DF.reach, 600, -X.d);
    await door(X, 1);
    C.pose(host, 6, -X.d);
    for (let i = 0; i < P.broas; i++) {
      await sweep(X);
      const from = cupPt(h.cup, S, BROAS[2 - i]);
      door(X, 2 + i, 400);
      await eat(X, viz, S.broa, from);
    }
    if (P.cake) {
      await hold(X, host, DF.reach, 700, -X.d);
      door(X, 4, 600);
      await Promise.all([eat(X, viz, S.fatia, cupPt(h.cup, S, [9, 23])), C.wait(300).then((ok) => ok && eat(X, host, S.fatia, cupPt(h.cup, S, [9, 23])))]);
    }
    await $(C.wait(500));
    await hold(X, host, DF.reach, 500, -X.d);
    await door(X, 0);
    await hold(X, viz, VF.stand, 600, X.d);
    nod(run, viz); nod(run, host);
    await $(C.wait(700));
    return $(Promise.all([leave(X, viz, -X.d), C.wait(400).then((ok) => ok && leave(X, host, X.d))]));
  }),
  // dusk: the last broa; both reach, the broom gets there first; the empty tin; the crumbs swept off the edge
  ultima: (X0) => atHouse(X0, async (X) => {
    const { C, S, h, L, run } = X, at = places(X);
    if (!at) return;
    const host = (X.host = actor(X, "dona", true)), viz = (X.viz = actor(X, "vizinho"));
    await Promise.all([appear(X, host, at.host, -X.d, 900), there(X, at.viz)]);
    await hold(X, host, DF.reach, 500, -X.d);
    await door(X, 4);
    await $(C.hold([[host, DF.reach, -X.d], [viz, VF.reach, X.d]], 1100, 400));
    C.pose(host, 6, -X.d);
    await sweep(X, 700);
    door(X, 5, 900);
    await eat(X, viz, S.broa, cupPt(h.cup, S, BROAS[0]));
    await $(C.wait(900)); // the tin, tipped and empty
    await $(C.hold([[host, DF.stand, -X.d], [viz, VF.stand, X.d]], 900, 900));
    bob(run, viz, [0, -2, 0, -2, 0], 700); bob(run, host, [0, -2, 0, -2, 0], 700);
    await $(C.wait(600));
    // the crumbs off the card's edge: back along the card to its end, a sweep, the crumbs over the edge
    await $(C.walk(viz, L, onLeg(L, L.x0 + X.d * 14)));
    await hold(X, viz, VF.sweep, 700, -X.d);
    swept(X, viz);
    await hold(X, viz, VF.sweep, 900, -X.d);
    C.pose(viz, 6, X.d);
    await $(C.wait(800));
    return $(Promise.all([leave(X, viz, -X.d), C.wait(500).then((ok) => ok && leave(X, host, X.d))]));
  }),
  // the evening: the last call, the tin empty; the doors close, the broom
  // leans by them, the neighbour goes home; then the house stays a while as
  // it is left for the night: the doors shut, the broom, the lit window
  fechar: (X0) => atHouse(X0, async (X) => {
    const { C, S, run } = X, at = places(X);
    if (!at) return;
    const host = (X.host = actor(X, "dona", true)), viz = (X.viz = actor(X, "vizinho"));
    await Promise.all([appear(X, host, at.host, -X.d, 900), there(X, at.viz)]);
    bob(run, viz, [0, -2, 0, -2, 0], 700);
    await $(C.hold([[host, DF.stand, -X.d], [viz, VF.stand, X.d]], 800, 800));
    await hold(X, host, DF.reach, 600, -X.d);
    await door(X, 0);
    C.pose(host, 6, -X.d);
    await hold(X, viz, VF.reach, 600, X.d);
    C.swap(viz, S.vizinhoLivre);
    const snow = viz.el.querySelector('[data-look="snow"]'), shade = viz.el.querySelector('[data-look="shades"]');
    if (snow) snow.src = S.vizinhoLivreSnow.url;
    if (shade) shade.src = S.vizinhoLivreShades.url;
    await door(X, X.d > 0 ? 7 : 6, 600);
    await $(C.hold([[host, DF.wave, -X.d], [viz, VF.wave, X.d]], 1300, 650));
    C.pose(host, 6, -X.d);
    await $(Promise.all([leave(X, viz, -X.d), C.wait(900).then((ok) => ok && leave(X, host, X.d))]));
    return C.wait(9000);
  }),
};
// No card to stand on: one of them walks along the bottom of the screen
// (until the morning the host, then with the box; from the afternoon the
// neighbour, the broom in hand).
function stroll(X0, look) {
  const { run, side, P } = X0, host = P.scene === "espreitar" || P.scene === "desmanchar";
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C, look }, a = actor(X, host ? "dona" : "vizinho");
    if (P.scene === "desmanchar") a.carry = DF.carry;
    await C.stroll(a, side, 11000);
  });
}

// ---- one sequence: one house
async function show(run, ctx) {
  const S = sprites(), st = run.sa || (run.sa = { seq: 0, last: null });
  const seq = st.seq++, P = plan(ctx), side = seq % 2 ? -1 : 1, X0 = { run, S, ctx, P, st, side };
  if (!(await run.settle(1500))) return;
  // the house on a decoration's card; on a stand-in (no character may go there) it stays up while the stroll plays
  const card = houseCard(run, st), r = card && routeTo(run, card.el, side);
  if (!card) { await stroll(X0, LOOKS.of(ctx)); return run.sleep(1200); }
  st.last = card.el;
  const h = setHouse(run, S, P, card, r ? legDir(r.legs[r.k]) > 0 : side > 0);
  try {
    await (r ? SCENES[P.scene]({ ...X0, card, h, r }) : stroll(X0, LOOKS.of(ctx)));
    await run.sleep(1200);
  } finally {
    for (const d of Object.values(h)) if (d && !d.dead) DECOR.retire(d);
  }
}

defineSeason({
  id: "santo-amaro-pt",
  name: "Santo Amaro",
  since: "0.3.0",
  cultures: ["portugal"],
  date: DATE.fixed(1, 15),
  region: "Madeira",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the host", select: '[data-sf-actor="dona"]' },
    decor: { name: "the cupboard", id: "armario", min: 1 },
  },
  internals: {
    ART, sprites, VIZ, VIZ_FREE, DONA, VF, DF, LAPINHA, ARMARIO, JANELA, PROPS, ORANGES, SAUCERS, BROAS, BOX_AT,
    SCENE_OF, LAP_AT, CUP_AT, SCENES, sceneOf, plan, windowOf, BOTH, ONE,
  },
});
} // end of the show's own code
}
