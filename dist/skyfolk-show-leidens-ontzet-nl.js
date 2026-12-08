// Skyfolk 0.3.0, show file "leidens-ontzet-nl": built from src/seasons/leidens-ontzet-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "leidens-ontzet-nl";
export const helpers = ["route","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, WILD, blank, bob, cardLeg, castPass, cell, cycleTiles, defineSeason, evening, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, lampsLit, lazyArt, line, mirror, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, rise, setDecor, shadesOn, snowTop, stamp, steadyGlowHtml, tilesHtml, walkRoute, windOf } = K;
{ // the show's own code
// leidens-ontzet-nl: Leidens Ontzet (Zuid-Holland; 3 Oct with its eve: on the eve at dusk a flat-bottomed boat brings townsfolk up the canal to the long street table, where a neighbour ladles orange hutspot from a big pot; at night a child lifts the lid of an iron pot left by a dead fire in an empty camp, still steaming; on the day a queue at the weigh-house at dawn, each leaving with a herring and a white loaf, and the carousel at the fair from the afternoon; rain lets the water rise in the canal and round the camp, wind sends a gust)
//
// The relief of Leiden on 3 October, kept in the town every year. Each
// sequence is one scene on one card: its decorations (the canal and the
// table, the camp, the weigh-house, the carousel) and the people who come to
// them. Rain and wind replay the storm of that night from the real weather:
// the water rises a step at a time, a gust blows spray, ash or leaves.

// ---- art
const LO_PAL = {
  ...PAL, O: "#f08a24", q: "#c9661a", Q: "#e8dcc4", // hutspot, its shade; the earthenware bowl
  H: "#b9c4cc", G: "#5a6f84", B: "#f3e6c4", T: "#d9a85a", // the herring and its back; the white loaf and its crust
  I: "#3d4148", i: "#7b818a", V: "#3f78a8", R: "#8a5a34", j: "#5a3a20", W: "#f4f1e8", // iron; canal water; wood; cloth
  X: "#a8462f", x: "#843524", Z: "#ece6d8", K: "#2c2a33", // brick, mortar, white stone, dark openings
  E: "#8b8f94", A: "#a9a49b", C: "#3a2a1e", M: "#6f8f3a", F: "#ffd98a", Y: "#d9a520", // stones, ash, char, tufts; lamp light, gilt
};
// the people: P coat, p sleeve, c cap or scarf, N hair, L trousers or skirt
const WHO = {
  folkA: { P: "#2f4a7a", p: "#26406a", c: "#2f3440", N: "#6a4a36", L: "#3a3a44" },
  folkB: { P: "#4f7a4a", p: "#41683d", c: "#c94f3a", N: "#8a5a2a", L: "#5a4a6a" },
  folkC: { P: "#9a6a3a", p: "#80562e", c: "#56545e", N: "#3a2a20", L: "#45444e" },
  buur: { P: "#7a3b52", p: "#682f45", c: "#f4f1e8", N: "#c9a063", L: "#4a4650" },
  kind: { P: "#d0502e", p: "#b24224", c: "#2f6a8a", N: "#c9a063", L: "#3a3a44" },
};
const palOf = (k) => ({ ...LO_PAL, ...WHO[k] });

// A grown-up, 20 × 22, facing right. o: hat ("cap" | "scarf" | "hair"),
// skirt, apron, legs [a, b] | "tuck", arm (a path from the shoulder), item
// in the hand: ticket, goods (the loaf, the herring hanging), bowl, full,
// half, ladle, ladleIn, ladleUp; munch.
const ARMS = {
  side: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], carry: [[1, 1], [2, 2], [3, 2], [4, 2]], reach: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
  up: [[1, 0], [2, -1], [3, -2], [4, -3]], wave: [[1, 0], [2, -1], [2, -2], [2, -3], [2, -4], [2, -5]], low: [[1, 0], [2, 1], [3, 2], [4, 3], [5, 4]],
};
function item(P, H, V, g, k, hx, hy) {
  if (k === "ticket") { H(hx, hx + 1, hy - 1, "n"); H(hx, hx + 1, hy - 2, "n"); }
  if (k === "goods") { H(hx, hx + 1, hy - 2, "T"); H(hx - 1, hx + 2, hy - 1, "B"); P(hx, hy + 1, "H"); P(hx + 2, hy + 1, "H"); V(hx + 1, hy + 2, hy + 6, "H"); V(hx + 2, hy + 3, hy + 5, "G"); }
  if (k === "bowl" || k === "full" || k === "half") {
    H(hx - 1, hx + 2, hy, "Q"); H(hx, hx + 1, hy + 1, "Q");
    if (k !== "bowl") H(hx - 1, hx + 2, hy - 1, "O");
    if (k === "full") { P(hx, hy - 2, "O"); P(hx + 1, hy - 2, "q"); }
  }
  if (k === "ladle") { V(hx + 1, hy - 4, hy + 1, "i"); H(hx, hx + 2, hy + 2, "I"); }
  if (k === "ladleIn") { line(g, hx, hy, hx + 2, hy + 3, "i"); H(hx + 1, hx + 3, hy + 4, "I"); }
  if (k === "ladleUp") { line(g, hx, hy, hx + 2, hy - 2, "i"); H(hx + 2, hx + 4, hy - 3, "O"); H(hx + 2, hx + 4, hy - 2, "I"); }
}
function adult(o = {}) {
  const g = grid(20, 22), [P, H, V] = pen(g), X = (x) => x + 2, hat = o.hat || "cap";
  if (hat === "scarf") { H(X(5), X(9), 0, "c"); H(X(4), X(10), 1, "c"); V(X(4), 2, 6, "c"); P(X(3), 6, "c"); }
  else if (hat === "cap") { H(X(5), X(9), 0, "c"); H(X(4), X(11), 1, "c"); V(X(4), 2, 3, "N"); }
  else { H(X(5), X(9), 0, "N"); H(X(4), X(10), 1, "N"); V(X(4), 2, 4, "N"); }
  for (let y = 2; y <= 6; y++) H(X(5), X(10), y, "s");
  if (hat === "scarf") V(X(5), 2, 6, "c");
  P(X(8), 3, "k"); P(X(10), 3, "k");
  if (o.munch) P(X(10), 5, "a");
  H(X(6), X(9), 7, "P");
  for (let y = 8; y <= 14; y++) H(X(4), X(9), y, "P");
  if (o.apron) for (let y = 9; y <= 14; y++) H(X(7), X(9), y, "W");
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(X(5), X(9), 15, "L"); H(X(5), X(6), 16, "L"); H(X(8), X(9), 16, "L"); H(X(4), X(6), 17, "a"); H(X(8), X(10), 17, "a"); }
  else {
    const [a, b] = lg;
    for (let y = 15; y <= 20; y++) { const t = (y - 15) / 5, A = Math.round(a * t), B = Math.round(b * t); H(X(5 + A), X(6 + A), y, "L"); H(X(8 + B), X(9 + B), y, "L"); }
    H(X(5 + a), X(7 + a), 21, "a"); H(X(8 + b), X(10 + b), 21, "a");
  }
  if (o.skirt) for (let y = 13; y <= (lg === "tuck" ? 16 : 18); y++) H(X(4), X(10), y, "L");
  const path = ARMS[o.arm || "side"], last = path[path.length - 1];
  path.forEach(([dx, dy], i) => P(X(9) + dx, 8 + dy, i === path.length - 1 ? "s" : "p"));
  if (o.item) item(P, H, V, g, o.item, X(9) + last[0], 8 + last[1]);
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// the townsfolk: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 reach, 8 the ticket
// held up, 9-10 the herring and the loaf carried, 11 stood with them, 12 an
// empty bowl held out, 13 the bowl full, 14 eating, 15 wave, 16-17 the full bowl carried
const FF = { stand: 6, reach: 7, ticket: 8, goods: 9, holdGoods: 11, bowl: 12, full: 13, eat: 14, wave: 15, carryBowl: 16 };
const folk = (b) => [
  ...W4.map((legs) => ({ ...b, legs })), { ...b, legs: "tuck", arm: "reach" }, { ...b, legs: [-2, 2], arm: "up" }, b,
  { ...b, arm: "reach" }, { ...b, arm: "up", item: "ticket" }, { ...b, legs: [-1, 1], arm: "carry", item: "goods" }, { ...b, legs: [1, -1], arm: "carry", item: "goods" },
  { ...b, arm: "carry", item: "goods" }, { ...b, arm: "reach", item: "bowl" }, { ...b, arm: "carry", item: "full" }, { ...b, arm: "carry", item: "half", munch: 1 },
  { ...b, arm: "wave" }, { ...b, legs: [-1, 1], arm: "carry", item: "full" }, { ...b, legs: [1, -1], arm: "carry", item: "full" },
].map(adult);
const FOLK = { folkA: folk({ hat: "cap" }), folkB: folk({ hat: "scarf", skirt: 1 }), folkC: folk({ hat: "hair" }) };
// the neighbour at the pot: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 the ladle in the pot, 8 the ladle up, 9 wave
const BF = { stand: 6, dip: 7, up: 8, wave: 9 };
const BUUR = [
  ...W4.map((legs) => ({ legs, item: "ladle" })), { legs: "tuck", item: "ladle" }, { legs: [-2, 2], arm: "up" }, { item: "ladle" },
  { arm: "low", item: "ladleIn" }, { arm: "up", item: "ladleUp" }, { arm: "wave" },
].map((o) => adult({ hat: "cap", apron: 1, ...o }));

// The child, 14 × 16, facing right: 0-3 walk, 4 jump, 5 slip, 6 stand, 7
// bent to the pot, 8 the lid lifted high, 9 the lid held out, 10 a hop, 11 wave.
const KARMS = { side: [[1, 0], [1, 1], [1, 2]], reach: [[1, 0], [2, 0], [3, 0]], low: [[1, 0], [2, 1], [3, 2], [3, 3]], up: [[1, 0], [2, -1], [2, -2], [2, -3]], wave: [[1, 0], [1, -1], [2, -2], [2, -3]] };
function child(o = {}) {
  const g = grid(14, 16), [P, H, V] = pen(g), X = (x) => x + 1, dy = o.bend ? 1 : 0;
  H(X(3), X(6), dy, "c"); H(X(2), X(7), 1 + dy, "c");
  for (let y = 2; y <= 5; y++) H(X(3), X(7), y + dy, "s");
  P(X(2), 2 + dy, "N"); P(X(5), 3 + dy, "k"); P(X(7), 3 + dy, "k");
  for (let y = 6; y <= 10; y++) H(X(2), X(6), y, "P");
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(X(3), X(5), 11, "L"); H(X(2), X(3), 12, "a"); H(X(5), X(6), 12, "a"); }
  else {
    const [a, b] = lg;
    for (let y = 11; y <= 14; y++) { const t = (y - 11) / 3; P(X(3 + Math.round(a * t)), y, "L"); P(X(5 + Math.round(b * t)), y, "L"); }
    H(X(2 + a), X(3 + a), 15, "a"); H(X(5 + b), X(6 + b), 15, "a");
  }
  const path = KARMS[o.arm || "side"], [lx, ly] = path[path.length - 1], hx = X(6) + lx, hy = 7 + ly;
  path.forEach(([dx, dy2], i) => P(X(6) + dx, 7 + dy2, i === path.length - 1 ? "s" : "p"));
  if (o.lid === "up") { H(hx - 2, hx + 2, hy - 1, "I"); P(hx, hy - 2, "i"); }
  if (o.lid === "out") { V(hx + 1, hy - 2, hy + 2, "I"); P(hx + 2, hy, "i"); }
  return out(g);
}
const KF = { stand: 6, bend: 7, lidUp: 8, lidOut: 9, hop: 10, wave: 11 };
const KIND = [
  ...W4.map((legs) => ({ legs })), { legs: "tuck", arm: "up" }, { legs: [-2, 2], arm: "up" }, {},
  { bend: 1, arm: "low" }, { arm: "up", lid: "up" }, { arm: "reach", lid: "out" }, { legs: "tuck", arm: "wave" }, { arm: "wave" },
].map(child);

// The boat, 52 × 26: a flat-bottomed punt on the canal with two townsfolk
// aboard, one pushing the punting pole (0, 1); 2 empty, the pole laid down.
// Its lowest rows are the water it sits in. The people keep their own
// colours (letters mapped to digits in the boat's palette).
const remap = (rows, m) => rows.map((r) => [...r].map((ch) => m[ch] || ch).join(""));
const BOAT_PAL = { ...LO_PAL, 1: WHO.folkA.P, 2: WHO.folkA.p, 3: WHO.folkA.c, 4: WHO.folkA.N, 5: WHO.folkA.L, 6: WHO.folkC.P, 7: WHO.folkC.p, 8: WHO.folkC.c, 9: WHO.folkC.N, 0: WHO.folkC.L };
const BOAT_SEAT = 18, BOAT_POLE = 38; // the two aboard: their centres (art x)
function boat(f) {
  let rows = blank(52, 26);
  if (f < 2) {
    rows = stamp(rows, remap(FOLK.folkA[6], { P: "1", p: "2", c: "3", N: "4", L: "5" }), BOAT_SEAT - 10, 0);
    rows = stamp(rows, remap(FOLK.folkC[f ? 7 : 6], { P: "6", p: "7", c: "8", N: "9", L: "0" }), BOAT_POLE - 10, 0);
  }
  const g = rows.map((r) => [...r]), [P, H, V] = pen(g);
  if (f === 0) line(g, BOAT_POLE + 3, 4, BOAT_POLE + 8, 25, "j");
  if (f === 1) line(g, BOAT_POLE + 6, 3, BOAT_POLE + 12, 25, "j");
  if (f === 2) H(4, 47, 18, "j");
  H(0, 51, 19, "j"); H(1, 50, 20, "R"); H(2, 49, 21, "R"); H(3, 48, 22, "j"); H(5, 46, 23, "R");
  for (let x = 6; x < 48; x += 6) P(x, 21, "j");
  for (let y = 24; y <= 25; y++) H(0, 51, y, "V");
  for (let x = 2; x < 52; x += 7) { P(x, 24, "v"); P(x + 1, 24, "v"); }
  return out(g);
}
const BOAT = [0, 1, 2].map(boat);

// The canal's water, a tile 16 × 8: level 0 three rows, 1 five, 2 seven
// (the flood); two ripples each (frames level × 2 + ripple).
function water(level, r) {
  const g = grid(16, 8), [P, H] = pen(g), top = 5 - 2 * level;
  for (let y = top; y <= 7; y++) H(0, 15, y, "V");
  for (let x = r * 4; x < 16; x += 8) { H(x, x + 2, top, "v"); P(x + 5, top + 2, "v"); }
  return out(g);
}
const WATER = [0, 1, 2].flatMap((l) => [water(l, 0), water(l, 1)]);

// The long table, 44 × 18: a white cloth, bowls set out, a lantern, and the
// big pot of orange hutspot at its far end. 0 the lantern dark, 1 lit.
const POT_AT = [35, 2]; // the pot's mouth (art)
function table(lit) {
  const g = grid(44, 18), [P, H, V] = pen(g);
  H(0, 43, 9, "W"); H(0, 43, 10, "W"); H(0, 43, 11, "A");
  for (const x of [3, 39]) { V(x, 12, 17, "j"); V(x + 1, 12, 17, "R"); }
  H(32, 39, 1, "O"); H(30, 41, 2, "O"); P(34, 1, "q"); P(37, 2, "q");
  H(29, 42, 3, "i");
  for (let y = 4; y <= 8; y++) H(30, 41, y, "I");
  V(31, 4, 7, "i"); P(28, 5, "I"); P(43, 5, "I");
  for (const x of [4, 10, 16]) { H(x, x + 3, 7, "Q"); H(x + 1, x + 2, 8, "Q"); }
  V(24, 2, 2, "K"); H(23, 25, 3, "K"); for (let y = 4; y <= 7; y++) { P(22, y, "K"); P(26, y, "K"); H(23, 25, y, lit ? "F" : "u"); } H(22, 26, 8, "K");
  return out(g);
}
const TABLE = [table(0), table(1)];

// The empty camp, 40 × 16: the iron pot on the left, a dead fire beyond it
// (a ring of stones, grey ash, charred sticks), a few tufts; no flame.
// Frames: level × 2 + lid off (the water round it at three levels).
const KPOT = [6, 6]; // the lid's knob (art)
function camp(level, off) {
  const g = grid(40, 16), [P, H, V] = pen(g);
  for (const [x, y] of [[14, 14], [15, 13], [36, 14], [37, 13], [38, 14], [0, 13]]) P(x, y, "M");
  H(20, 32, 13, "A"); P(19, 13, "E"); P(33, 13, "E");
  for (let x = 18; x <= 34; x++) P(x, 14, x % 3 ? "E" : "i");
  line(g, 21, 12, 30, 10, "C"); line(g, 23, 10, 29, 13, "C"); P(26, 12, "A"); P(24, 12, "A");
  H(1, 12, 8, "i");
  if (off) H(2, 11, 8, "q");
  else { H(3, 10, 7, "I"); H(4, 9, 6, "I"); H(6, 7, 5, "i"); }
  for (let y = 9; y <= 13; y++) H(2, 11, y, "I");
  V(4, 9, 12, "i"); P(1, 10, "I"); P(12, 10, "I"); P(3, 14, "I"); P(10, 14, "I"); P(3, 15, "I"); P(10, 15, "I");
  if (level >= 1) { H(0, 3, 15, "V"); H(36, 39, 15, "V"); P(0, 14, "V"); P(39, 14, "V"); P(1, 15, "v"); P(37, 15, "v"); }
  if (level >= 2) { H(0, 39, 15, "V"); H(0, 1, 14, "V"); H(34, 39, 14, "V"); for (let x = 2; x < 40; x += 6) P(x, 15, "v"); }
  return out(g);
}
const CAMP = [0, 1, 2].flatMap((l) => [camp(l, 0), camp(l, 1)]);

// The weigh-house, 36 × 38: a brick front under a white pediment, a door,
// windows, and the open hatch on its left where a helper hands out the
// herring and the loaves. Frames: reach (the helper's arm out) + 2 × lit.
const HATCH = [2, 23]; // the helper's hand, reaching out (art)
function waag(reach, lit) {
  const g = grid(36, 38), [P, H, V] = pen(g), glass = lit ? "F" : "K";
  for (let y = 0; y <= 7; y++) { const h = Math.round((y * 16) / 7) + 1; H(18 - h, 17 + h, y, "X"); P(18 - h, y, "Z"); P(17 + h, y, "Z"); }
  H(1, 34, 7, "Z"); H(1, 34, 8, "Z");
  for (let y = 9; y <= 35; y++) { H(2, 33, y, "X"); if (y % 3 === 0) for (let x = 4 + (y % 2) * 2; x < 32; x += 5) P(x, y, "x"); }
  for (let y = 9; y <= 35; y++) { H(2, 3, y, "Z"); H(32, 33, y, "Z"); }
  H(1, 34, 36, "E"); H(0, 35, 37, "E");
  H(7, 13, 10, "Z"); for (let y = 11; y <= 13; y++) { H(7, 13, y, glass); P(10, y, "Z"); } H(7, 13, 14, "Z");
  H(21, 29, 10, "Z"); for (let y = 11; y <= 15; y++) { H(21, 29, y, glass); P(25, y, "Z"); } H(21, 29, 16, "Z");
  H(22, 28, 21, "Z"); for (let y = 22; y <= 35; y++) { H(22, 28, y, "j"); P(25, y, "R"); } P(27, 29, "Y");
  H(4, 16, 16, "Z"); for (let y = 17; y <= 25; y++) H(5, 15, y, lit ? "l" : "K");
  H(10, 13, 17, "N"); for (let y = 18; y <= 20; y++) H(9, 13, y, "s"); P(9, 18, "N"); P(10, 19, "k");
  for (let y = 21; y <= 25; y++) H(8, 14, y, "P"); for (let y = 22; y <= 25; y++) H(9, 11, y, "W");
  if (reach) { H(3, 8, 22, "p"); P(2, 22, "s"); P(2, 23, "s"); } else { V(8, 22, 24, "p"); P(8, 25, "s"); }
  H(4, 16, 26, "Z"); H(4, 16, 27, "E");
  H(12, 15, 25, "B"); H(13, 14, 24, "T"); H(5, 7, 25, "H"); P(4, 25, "G");
  return out(g);
}
const WAAG = [waag(0, 0), waag(1, 0), waag(0, 1), waag(1, 1)];
const WAAG_PAL = { ...LO_PAL, ...WHO.folkC, P: "#4f5a6a", N: "#6a4a36" };

// The carousel, 40 × 34: a striped canopy with lamps under its rim, a gilt
// pole and three horses on theirs going round. Frames: the turn (12 steps
// of 30°) + 12 × a child riding the first horse + 24 × lit.
const HORSE = ["......w.", ".....www", "wrrwwww.", "wwwwww..", ".w...w..", "w.....w."];
const RIDER = ["98.", ".s.", "77.", "77."];
function carousel(rot, rider, lit) {
  let rows = blank(40, 34);
  const g0 = rows.map((r) => [...r]), [P, H, V] = pen(g0);
  P(19, 0, "Y"); P(20, 0, "Y");
  for (let y = 1; y <= 7; y++) { const h = 2 + Math.round(y * 2.6); for (let x = 20 - h; x < 20 + h; x++) P(x, y, Math.floor((x + 40) / 3) % 2 ? "r" : "n"); }
  for (let x = 0; x < 40; x++) { P(x, 8, x % 4 === 1 ? (lit ? "F" : "Y") : "r"); if (x % 4 < 2) P(x, 9, "r"); }
  H(0, 39, 30, "j"); H(1, 38, 31, "R"); H(2, 37, 32, "R"); H(3, 36, 33, "j");
  rows = out(g0);
  const horses = [0, 1, 2].map((k) => {
    const t = ((rot * 30 + k * 120) * Math.PI) / 180;
    return { k, x: Math.round(19.5 + 14 * Math.sin(t)), y: 20 + Math.round(1.5 * Math.sin(2 * t)), front: Math.cos(t) > 0 };
  });
  const draw = (hs) => {
    for (const h of hs) {
      const pole = blank(40, 34).map((r) => [...r]);
      for (let y = 10; y <= 29; y++) pole[y][h.x] = "Y";
      rows = stamp(rows, out(pole), 0, 0);
      const pic = h.front ? HORSE : mirror(HORSE);
      rows = stamp(rows, pic, h.x - 3, h.y);
      if (rider && h.k === 0) rows = stamp(rows, h.front ? RIDER : mirror(RIDER), h.x - 1 + (h.front ? 0 : 0), h.y - 4);
    }
  };
  draw(horses.filter((h) => !h.front));
  rows = stamp(rows, out(Array.from({ length: 34 }, (_, y) => Array.from({ length: 40 }, (_, x) => ((x === 19 || x === 20) && y >= 10 && y <= 29 ? "T" : ".")))), 0, 0);
  draw(horses.filter((h) => h.front));
  return rows;
}
const CAROUSEL = [0, 1].flatMap((lit) => [0, 1].flatMap((rider) => Array.from({ length: 12 }, (_, r) => carousel(r, rider, lit))));
const CAR_PAL = { ...LO_PAL, 7: WHO.kind.P, 8: WHO.kind.c, 9: WHO.kind.N };

// Little things that fly: a dollop of hutspot, a herring, a loaf, the ticket; steam and a leaf.
const PROPS = {
  hutspot: [[".OO.", "OqOO", ".OO."]],
  haring: [["G.GGG.", "HHHHHk", "G.HHH."]],
  brood: [[".TT.", "BBBB", "BBBB"]],
  kaart: [["nn", "nn"]],
};
const art = (frames, o) => ({ frames, pal: LO_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const shades = (frames, at) => over(shadesOn(frames, (f, i) => at(i)));
const ART = {
  ...Object.fromEntries(Object.entries(FOLK).flatMap(([k, f]) => [
    [k, art(f, { pal: palOf(k) })], [k + "Snow", over(snowTop(f, { rel: true }))], [k + "Shades", shades(f, () => [3, 9, 12])],
  ])),
  buur: art(BUUR, { pal: palOf("buur") }), buurSnow: over(snowTop(BUUR, { rel: true, skip: "iI" })), buurShades: shades(BUUR, () => [3, 9, 12]),
  kind: art(KIND, { pal: palOf("kind") }), kindSnow: over(snowTop(KIND, { rel: true, skip: "Ii" })), kindShades: shades(KIND, (i) => [i === KF.bend ? 4 : 3, 5, 8]),
  boot: art(BOAT, { pal: BOAT_PAL }), bootSnow: over(snowTop(BOAT, { rel: true, skip: "jV" })),
  water: art(WATER, { ring: false }), tafel: art(TABLE), kamp: art(CAMP), waag: art(WAAG, { pal: WAAG_PAL }), carrousel: art(CAROUSEL, { pal: CAR_PAL }),
  ...Object.fromEntries(Object.entries(PROPS).map(([k, f]) => [k, art(f)])),
  stoom: art([[".A.A.", "A.A..", ".A.A.", "..A.."]], { ring: false, pal: { ...LO_PAL, A: "#c8ccd2" } }),
  blad: art([["MY", "YM"]], { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The eve: at dusk the boat, then the table; in the evening the table opens
// the window, then the camp; its small hours (the night of 1 to 2 October)
// keep the table. The day: the small hours are still the night of 2 to 3
// October (the camp opens, then the queue at the weigh-house); the
// weigh-house at dawn and in the morning; the fair from the afternoon.
const DAY_OF = ["waag", "waag", "waag", "fair", "fair", "fair"];
function sceneOf(ctx) {
  if (ctx.part === "lead") return ctx.phase === "night" && evening(ctx) ? "camp" : "hutspot";
  return DAY_OF[cell(ctx)];
}
// the opener plays first: the boat at dusk (each time, inside the table's
// scene); the table, the camp once a window before the scene
function openerOf(ctx, scene) {
  if (ctx.part === "lead") return ctx.phase === "dusk" ? "boats" : scene === "camp" ? "hutspot" : null;
  return cell(ctx) === 0 ? "camp" : null;
}
function plan(ctx) {
  const f = ctx.family, scene = sceneOf(ctx), wind = windOf(ctx);
  return {
    scene, opener: openerOf(ctx, scene),
    flood: f === "rain" || f === "storm", gust: wind >= 2, still: WILD(f),
    lit: lampsLit(ctx), slip: !!LOOKS.of(ctx).slip,
  };
}
// How wide a card each scene needs (px), and the room above it.
const NEED = { hutspot: [170, 64], camp: [160, 48], waag: [170, 84], fair: [170, 76] }, CANAL_MIN = 300;

// ---- the scene's card and its places
function sceneCard(run, P, st) {
  const cards = DECOR.forPass(run.owner), own = ownCard(run), [need, room] = NEED[P.scene];
  return pickCard(cards, need, { room, own, avoid: st.last ? [st.last] : [] }) || pickCard(cards, need, { room, own });
}
// u: px from the card's end the scene enters at (s: 1 from the left)
const at = (X, u) => (X.s > 0 ? X.card.l + u : X.card.r - u);
function deco(X, id, sp, u, data, draw, o = {}) {
  const { run, card, s } = X, cx = s > 0 ? u : card.width - u;
  const d = run.decorate({ id, zone: "centre-top", at: cx / card.width, inset: 2, sink: o.sink != null ? o.sink : 2, w: o.w || sp.w, h: sp.h, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data, draw });
  X.decos.push(d);
  return d;
}
// the viewport point of art pixel (ax, ay) of a decoration drawn mirrored when the scene enters from the right
const artPt = (X, d, sp, [ax, ay]) => { const b = firstBox(d); return b && { x: X.s > 0 ? b.x + (ax + 1) * 2 + 1 : b.x + sp.w - (ax + 1) * 2 - 1, y: b.y + (ay + 1) * 2 }; };
const pic = (X, sp, f) => frameHtml(sp, f, 0, 0, { flip: X.s < 0 });

// ---- the people
const dressOf = (run, look, kind, S) => (el) => LOOKS.dress(run, el, look, {
  umbrella: kind === "kind" ? [-14, -14] : [-3, -12], strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] },
  glow: kind === "kind" ? 50 : 60, mouth: kind === "kind" ? [6, 8] : [10, 11],
});
const NAME = { kind: { name: "kind" }, buur: { name: "buur" }, folk: { name: "folk" } }; // data-sf-actor
function actor(X, kind) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  return C.actor(S[kind], (NAME[kind] || NAME.folk).name, { speed: (kind === "kind" ? 52 : 58) * k, cycle: 480 / k, dress: dressOf(run, look, kind, S) });
}
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 260));
// fades in where it stands
async function appear(X, a, x, d, ms = 800, y = X.L.y) {
  const { C } = X;
  C.place(a, x, y, d); C.pose(a, 6, d);
  return $(C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], ms));
}
// a few steps on, a hop down, faded
async function leave(X, a, dir) {
  const { C, L } = X, x = onLeg(L, a.x + dir * 30);
  if (Math.abs(x - a.x) > 4 && !(await C.walk(a, L, x))) return false;
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + dir * 22, a.y + 30), opacity: 0 }], 520, "ease-in");
}
// a walk along the scene's card; on ice the one slip of the scene on a long walk (walkRoute's)
const walkTo = (X, a, x) => $(walkRoute(X.C, [X.L], { a, g: 0 }, 0, x, { slip: () => X.slip && !(X.slip = false) }));
// steam off a pot: a few soft puffs rising
function steam(X, p, n = 3) {
  if (!p) return;
  for (let i = 0; i < n; i++) X.run.later(i * 420, () => rise(X.run, X.run.stage, X.S.stoom, p.x + (i % 2 ? 3 : -3), p.y, { up: 22, ms: 1700, clear: true }));
}
// a gust: something blown across with the wind (the scene's own replay of the storm)
function gust(X, x, y, colour, n = 10) {
  const w = X.s;
  puff(X.run, x, y, { n, spread: 16, colour, dx: w * 46, dy: -6, ms: 1200 });
  X.C.wait(300).then((ok) => ok && puff(X.run, x + w * 20, y - 4, { n: Math.ceil(n / 2), spread: 12, colour, dx: w * 40, dy: -2, ms: 1100 }));
}

// ---- the scenes
function scene(X0, act) {
  const { run, card, s } = X0, L = cardLeg(card, s, 8);
  return castPass(run, { side: s, legs: [L], stand: 6 }, async (C) => {
    const X = { ...X0, C, L, slip: X0.P.slip };
    await act(X);
  });
}
const SCENES = {
  // the eve at dusk: the boat comes up the canal and the two aboard step off
  // to the long table, where the neighbour ladles hutspot into their bowls
  // (by night, and on a narrow card, the table without the canal)
  hutspot: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, card, s, L } = X, canal = P.opener === "boats" && card.width >= CANAL_MIN, T = S.tafel;
    const cw = canal ? Math.min(220, Math.round(card.width * 0.48)) : 0, ut = canal ? cw + 20 + T.w / 2 : Math.max(T.w / 2 + 48, card.width - T.w / 2 - 36);
    const tab = deco(X, "tafel", T, ut, { f: P.lit ? 1 : 0 }, (box) => {
      const D = box.data, lx = s > 0 ? 25 * 2 + 1 : T.w - 25 * 2 - 1;
      box.el.innerHTML = (D.f ? steadyGlowHtml(44, lx, 12, { opacity: 0.6 }) : "") + pic(X, T, D.f);
    });
    const wat = canal && deco(X, "canal", S.water, 6 + cw / 2, { f: 0 }, (box) => {
      box.el.innerHTML = tilesHtml(S.water, box.data.f * 2, cw, 0, 0);
      cycleTiles(box.el.firstChild, S.water, box.data.f * 2, 2, 1400);
    }, { w: cw, sink: 2 });
    const buur = actor(X, "buur"), ub = ut + T.w / 2 + 12;
    await appear(X, buur, at(X, ub), -s, 900);
    steam(X, artPt(X, tab, T, POT_AT));
    const A = actor(X, "folkA"), B = actor(X, "folkC"), g1 = ut - T.w / 2 - 12, g2 = g1 - 26;
    if (canal) {
      const bt = C.actor(S.boot, "boot", { dress: (el) => LOOKS.dress(run, el, X.look, { umbrella: [(BOAT_SEAT - 8) * 2, -16], strips: { snow: S.bootSnow }, glow: 80 }) });
      const yb = (lv) => L.y - 4 * lv, u0 = bt.w / 2 - 20, u1 = Math.max(u0 + 30, cw - bt.w / 2 + 6);
      C.place(bt, at(X, u0), yb(0), s); C.cycle(bt, 0, 2, 900, s);
      const rock = run.fx(bt.el.sq, [0, P.gust ? 4 : 1.5, 0, P.gust ? -4 : -1.5, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: P.gust ? 900 : 1800, iterations: Infinity });
      const glide = C.move(bt.el, [{ ...C.at(bt, at(X, u0), yb(0)), opacity: 0 }, { ...C.at(bt, at(X, u0 + 30), yb(0)), opacity: 1, offset: 0.2 }, { ...C.at(bt, at(X, u1), yb(0)), opacity: 1 }], 4200, "ease-out");
      if (P.gust) C.wait(1200).then((ok) => ok && gust(X, at(X, u0 + 60), L.y - 6, "#e6f0f8", 12));
      await $(glide);
      bt.x = at(X, u1); bt.y = yb(0);
      // the flood: the water rises a level, twice, and lifts the boat with it
      if (P.flood && wat) for (const lv of [1, 2]) {
        await fadeFrame(run, wat, lv, 900);
        await $(C.move(bt.el, [C.at(bt, bt.x, bt.y), C.at(bt, bt.x, yb(lv))], 700, "ease-in-out"));
        bt.y = yb(lv);
      }
      rock.cancel();
      const ua = u1 - bt.w / 2 + (BOAT_SEAT + 1) * 2, uc = u1 - bt.w / 2 + (BOAT_POLE + 1) * 2;
      await Promise.all([appear(X, A, at(X, ua), s, 400, bt.y - 6), appear(X, B, at(X, uc), s, 400, bt.y - 6)]);
      C.pose(bt, 2, s);
      await $(Promise.all([C.jump(A, at(X, ua + 14), L.y, 10), C.jump(B, at(X, uc + 12), L.y, 10)]));
      C.land(A, L); C.land(B, L);
    } else {
      await $(C.drop(B, L, at(X, 26), s));
      await $(C.drop(A, L, at(X, 14), s));
    }
    // the poler, ahead, to the place by the table; the one seated behind
    await Promise.all([walkTo(X, B, at(X, g1)), C.wait(300).then((ok) => ok && walkTo(X, A, at(X, g2)))]);
    for (const g of [B, A]) {
      await hold(X, g, FF.reach, 500, s);
      C.pose(g, FF.bowl, s);
      await hold(X, buur, BF.dip, 600, -s);
      C.pose(buur, BF.up, -s);
      const from = artPt(X, tab, T, POT_AT), to = onActor(g, [(15 + 1) * 2 + 1, 9 * 2]);
      if (from) await $(C.toss(S.hutspot, 0, from, to, 26, 750));
      C.pose(g, FF.full, s); C.pose(buur, BF.stand, -s);
      steam(X, artPt(X, tab, T, POT_AT), 2);
      await $(C.wait(300));
    }
    await $(C.hold([[A, [FF.eat, FF.full], s], [B, [FF.full, FF.eat], s]], 1800, 420));
    nod(run, A); nod(run, B);
    await hold(X, buur, BF.wave, 1200, -s);
    C.pose(buur, BF.stand, -s);
    A.carry = FF.carryBowl; B.carry = FF.carryBowl;
    await $(Promise.all([leave(X, A, -s), C.wait(300).then((ok) => ok && leave(X, B, -s))]));
    await $(C.wait(800));
    return $(leave(X, buur, s));
  }),
  // night: a child comes into the empty camp, lifts the lid of the iron pot
  // by the dead fire, finds it still steaming, and puts the lid back
  camp: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s, L } = X, K = S.kamp, uc = Math.max(K.w / 2 + 62, X.card.width * 0.6);
    const kamp = deco(X, "kamp", K, uc, { f: 0 }, (box) => { box.el.innerHTML = pic(X, K, box.data.f); });
    const frame = (level, off) => fadeFrame(run, kamp, level * 2 + (off ? 1 : 0), 500);
    let level = 0;
    const kid = actor(X, "kind"), upot = uc - K.w / 2 + (KPOT[0] + 1) * 2, ukid = upot - 16;
    await $(C.drop(kid, L, at(X, 20), s));
    if (P.flood) frame((level = 1), 0);
    await walkTo(X, kid, at(X, ukid));
    const ash = artPt(X, kamp, K, [26, 11]);
    if (P.gust && ash) gust(X, ash.x, L.y - 8, LO_PAL.A, 12);
    await hold(X, kid, KF.stand, 700, s);
    await hold(X, kid, KF.bend, 700, s);
    await frame(level, 1);
    C.pose(kid, KF.lidUp, s);
    steam(X, artPt(X, kamp, K, [KPOT[0], 8]), 4);
    await $(C.wait(1100));
    await hold(X, kid, KF.lidOut, 1300, s);
    bob(run, kid, [0, -3, 0, -3, 0], 700);
    if (P.flood) await frame((level = 2), 1);
    await $(C.wait(600));
    await hold(X, kid, KF.bend, 700, s);
    await frame(level, 0);
    C.pose(kid, KF.stand, s);
    await hold(X, kid, [KF.hop, KF.stand], 1000);
    await hold(X, kid, KF.wave, 900, -s);
    await $(C.wait(400));
    return $(leave(X, kid, -s));
  }),
  // dawn and morning: a queue at the weigh-house; each shows a ticket and
  // goes off with a herring and a white loaf
  waag: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s, L } = X, Wg = S.waag, uw = X.card.width - Wg.w / 2 - 8, lit = P.lit ? 2 : 0;
    const house = deco(X, "waag", Wg, uw, { f: lit }, (box) => {
      box.el.innerHTML = (box.data.f >= 2 ? steadyGlowHtml(46, s > 0 ? 11 * 2 : Wg.w - 11 * 2, 44, { opacity: 0.45 }) : "") + pic(X, Wg, box.data.f);
    });
    const q0 = uw - Wg.w / 2 - 10, Q = [q0, q0 - 32, q0 - 64].map((u) => Math.max(20, u));
    const line0 = ["folkB", "folkA", "folkC"].map((k) => actor(X, k));
    // they walk the queue in from the card's end, one after the other
    await $(Promise.all(line0.map((a, i) => C.wait(i * 900).then((ok) => ok && C.drop(a, L, at(X, 14), s)).then((ok) => ok && walkTo(X, a, at(X, Q[i]))))));
    const queue = [...line0];
    while (queue.length) {
      const a = queue[0];
      await hold(X, a, FF.ticket, 700, s);
      const hatch = artPt(X, house, Wg, HATCH);
      setDecor(house, "f", lit + 1);
      if (hatch) await $(C.toss(S.kaart, 0, onActor(a, [(15 + 1) * 2 + 1, 4 * 2]), hatch, 10, 450));
      C.pose(a, FF.reach, s);
      if (hatch) { await $(C.toss(S.haring, 0, hatch, onActor(a, [(14 + 1) * 2, 10 * 2]), 12, 550)); await $(C.toss(S.brood, 0, hatch, onActor(a, [(14 + 1) * 2, 10 * 2]), 12, 550)); }
      setDecor(house, "f", lit);
      C.pose(a, FF.holdGoods, s);
      nod(run, a);
      await $(C.wait(500));
      queue.shift();
      a.carry = FF.goods;
      const go = leave(X, a, -s);
      await Promise.all([go, ...queue.map((b, i) => C.wait(400).then((ok) => ok && walkTo(X, b, at(X, Q[i]))))]);
    }
    return $(C.wait(600));
  }),
  // afternoon, dusk and evening: the fair; a child rides the carousel two rounds while the parent waves
  fair: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s, L } = X, Cr = S.carrousel, uf = Math.max(Cr.w / 2 + 84, X.card.width * 0.62);
    const car = deco(X, "carrousel", Cr, uf, { rider: 0 }, (box) => {
      const f = box.data.rider * 12 + (P.lit ? 24 : 0);
      box.el.innerHTML = (P.lit ? steadyGlowHtml(Cr.w, Cr.w / 2, 18, { opacity: 0.4 }) : "") + tilesHtml(Cr, f, Cr.w, 0, 0, { style: s < 0 ? "transform:scaleX(-1)" : "" });
      if (!P.still) cycleTiles(box.el.lastElementChild, Cr, f, 12, 3000);
    });
    const kid = actor(X, "kind"), mum = actor(X, "folkB"), near = uf - Cr.w / 2;
    await $(C.drop(mum, L, at(X, 24), s));
    await $(C.drop(kid, L, at(X, 44), s));
    await Promise.all([walkTo(X, kid, at(X, near - 8)), C.wait(300).then((ok) => ok && walkTo(X, mum, at(X, near - 34)))]);
    if (P.gust) gust(X, at(X, uf), L.y - 60, LO_PAL.M, 12);
    if (P.still) {
      // a storm: the carousel stands; they look, and go
      await $(C.hold([[kid, KF.stand, s], [mum, FF.stand, s]], 1600, 800));
      nod(run, mum);
      await hold(X, kid, KF.wave, 900, -s);
      return $(Promise.all([leave(X, kid, -s), C.wait(300).then((ok) => ok && leave(X, mum, -s))]));
    }
    await hold(X, kid, KF.hop, 500, s);
    await $(C.jump(kid, at(X, near + 14), L.y - 4, 16, 4, 520));
    await $(C.move(kid.el, [{ ...C.at(kid, kid.x, kid.y), opacity: 1 }, { ...C.at(kid, kid.x, kid.y), opacity: 0 }], 300));
    setDecor(car, "rider", 1);
    await hold(X, mum, [FF.wave, FF.stand], 6000);
    setDecor(car, "rider", 0);
    C.place(kid, at(X, near + 14), L.y - 4, -s);
    await $(C.move(kid.el, [{ ...C.at(kid, kid.x, kid.y), opacity: 0 }, { ...C.at(kid, kid.x, kid.y), opacity: 1 }], 300));
    await $(C.jump(kid, at(X, near - 8), L.y, 16, 4, 520));
    C.land(kid, L);
    await hold(X, kid, [KF.hop, KF.stand], 900, -s);
    nod(run, mum);
    return $(Promise.all([leave(X, kid, -s), C.wait(400).then((ok) => ok && leave(X, mum, -s))]));
  }),
};
// No card to play on: one figure walks along the bottom of the screen.
const STROLL = { hutspot: ["folkA", FF.carryBowl], camp: ["kind", null], waag: ["folkC", FF.goods], fair: ["kind", null] };
function stroll(X0) {
  const { run, side, P } = X0, [kind, carry] = STROLL[P.scene];
  return castPass(run, { side, legs: null }, async (C) => {
    const a = actor({ ...X0, C }, kind);
    if (carry != null) a.carry = carry;
    await C.stroll(a, side, 11000);
  });
}

// ---- one sequence: one scene on one card
async function show(run, ctx) {
  const S = sprites(), st = run.lo || (run.lo = { seq: 0, last: null, done: {} }), side = st.seq++ % 2 ? -1 : 1;
  // the window's opener (the table, the camp) plays once first, unless it has played already
  const P0 = plan(ctx), key = SCENES[P0.opener] && !st.done[P0.opener] ? P0.opener : P0.scene, P = { ...P0, scene: key };
  st.done[key] = true;
  const X0 = { run, S, ctx, P, side, s: side, look: LOOKS.of(ctx), decos: [] };
  if (!(await run.settle(1500))) return;
  const card = sceneCard(run, P, st);
  if (!card) { await stroll(X0); return run.sleep(1200); }
  st.last = card.el;
  try {
    await SCENES[P.scene]({ ...X0, card });
    await run.sleep(1200);
  } finally {
    for (const d of X0.decos) if (d && !d.dead) DECOR.retire(d);
  }
}

defineSeason({
  id: "leidens-ontzet-nl",
  name: "Leidens Ontzet",
  since: "0.3.0",
  cultures: ["netherlands"],
  date: DATE.fixed(10, 3),
  region: "Zuid-Holland",
  parts: { lead: { days: 1, phases: ["dusk", "night"] }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the child", select: '[data-sf-actor="kind"]' },
    decor: { name: "the carousel", id: "carrousel", min: 1 },
  },
  internals: {
    ART, sprites, FOLK, FF, BUUR, BF, KIND, KF, BOAT, WATER, TABLE, CAMP, WAAG, CAROUSEL, PROPS, HORSE,
    DAY_OF, NEED, CANAL_MIN, SCENES, sceneOf, plan,
  },
});
} // end of the show's own code
}
