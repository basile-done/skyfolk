// Skyfolk 0.3.3, show file "sveti-trifun-rs": built from src/seasons/sveti-trifun-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "sveti-trifun-rs";
export const helpers = ["props","route","wind"];
export default function (K) {
"use strict";
const { $, CLAY_JUG, DATE, DECOR, LOOKS, PAL, blank, blankCost, blankFirst, byTop, cardLeg, cast, castPass, defineSeason, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, lazyArt, line, nod, onCardEl, onLeg, out, ownCard, pen, propLive, puff, px, rise, setDecor, shown, snowTop, stamp, sway, wearFrame, windOf } = K;
{ // the show's own code
// sveti-trifun-rs: Sveti Trifun, the winegrowers' day (Serbia, 14 February): the first vine of the year pruned and given wine
//
// What the sources record (they are named in the about file): growers go out
// to the bare vineyard, prune at least one vine and pour wine over it; the
// year's host carries the round patron-day bread there; a
// glass of wine is served among the vines and the growers go on to a cellar;
// one source has players at the cellars of Rajac. Snow or rain on the day is
// said to mean a fruitful year, clear weather a dry one.
// The show's own: the shears, the plain clay jug, the winter working clothes,
// the stakes, the cloth, the loaf's braided rim, the stone wall and the
// fiddle, and the empty vineyard outside the morning and the afternoon.
// Left out: the saint (no image of him in the vineyard), the clergy, the
// blessing and the cutting of the bread (a rite, not acted). Nobody drinks:
// a glass stays at the waist and the wine goes onto the plant.
//
// plan(ctx) decides: the morning → "pruning", the afternoon → "cellar",
// every other time → "resting". The omen is read from the real sky: snow or
// rain, the growers smile and nod; clear, they look up and shake their
// heads; any other sky, no sign. The bread comes first: no cane is cut before
// it lies on its cloth. The next sequence starts afresh, the old picture
// fading out over the new one: an empty cloth and an uncut vine again.

// ---- art
// Each letter of PAL, and: p shears' blade, q their handle; W wine, V its
// light; B bark, h bark lit, x the fresh cut, t stake; d a smile; m loaf
// crust, M its side, z glaze; E earth, F earth furrow; G stone, g is PAL's pale blue, I
// stone shade, L mortar light.
const ST_PAL = {
  ...PAL, p: "#dfe4ea", q: "#c0392b", W: "#8a2f6e", V: "#ad5590", d: "#b0604c", B: "#6e4a30", h: "#a57a50", x: "#f6e2a8", t: "#b59468",
  X: "#b0643a", Y: "#86492a", f: "#e9c38f", m: "#c87f37", M: "#8f5524", z: "#f0c57c", E: "#8a6440", F: "#6d4c30", G: "#a7a29a", I: "#77726c", L: "#c9c4bb",
};
// The cast's plain winter working clothes: H cap or scarf on the head, J
// jacket, j its shade, S neck scarf, T trousers, K hair.
const PEOPLE = {
  host: { H: "#5a3a22", J: "#66753a", j: "#4a5628", S: "#c9962e", T: "#44403c", K: "#4a3424" },
  pruner: { H: "#8e2320", J: "#3d6aa6", j: "#2b4c7c", S: "#d9d4c7", T: "#4a3b30", K: "#2e2a2a" },
  pourer: { H: "#3f7a57", J: "#8a5a36", j: "#66401f", S: "#3f7a57", T: "#3b3e48", K: "#8a5a2e" },
  fiddler: { H: "#2e2a2a", J: "#6b3a55", j: "#4f2940", S: "#e8e2d2", T: "#383430", K: "#77706a" },
};
const palOf = (who) => ({ ...ST_PAL, ...PEOPLE[who] });

// A grower, 30 × 22, facing right (the body stands on columns 6 to 17 of a
// 24-wide drawing, the rest is room for what is held out; col() gives the
// px from the middle of the figure to a column). The poses, by name:
const F = {
  JUMP: 4, STAND: 6, // walking 0 to 3; jumping 4; 5 slipping (unused: the core's place for it)
  OPEN: 7, SNIP: 8, // bent over the vine, the shears open and shut
  UP: 9, SHAKE: 10, // the head tipped back, a hand to the sky; the head shaken (10, 11)
  GLAD: 12, BOW: 13, // a smile to the front, and the same head bowed: a nod
  DIP: 14, // a small nod to a neighbour, seen from the side
  SET: 15, POUR: 16, // bent, both arms out low (the loaf set down); one arm out (the jug tipped)
};
const PAD = 3, col = (x) => 2 * x - 24;
const body = () => {
  const g = grid(24 + 2 * PAD, 22), [P, H, V] = pen(g);
  return [g, (x, y, c) => P(x + PAD, y, c), (x0, x1, y, c) => H(x0 + PAD, x1 + PAD, y, c), (x, y0, y1, c) => V(x + PAD, y0, y1, c)];
};
const HEADS = {
  side(P, H, V) { H(10, 13, 0, "H"); H(9, 14, 1, "H"); H(9, 15, 2, "H"); for (let y = 3; y <= 6; y++) H(10, 13, y, "s"); V(9, 3, 5, "K"); P(10, 3, "K"); P(12, 4, "k"); P(14, 5, "s"); },
  up(P, H) { // the cap slid back and low, the face to the sky
    H(8, 10, 0, "H"); H(7, 11, 1, "H"); H(7, 10, 2, "H"); H(7, 9, 3, "K"); H(8, 9, 4, "K"); P(9, 5, "K");
    P(12, 1, "s"); H(11, 14, 2, "s"); H(10, 13, 3, "s"); H(10, 14, 4, "s"); H(10, 13, 5, "s"); H(10, 12, 6, "s");
    P(12, 2, "k");
  },
  front(P, H, V, o) { H(10, 13, 0, "H"); H(9, 14, 1, "H"); H(8, 15, 2, "H"); for (let y = 3; y <= 6; y++) H(9, 14, y, "s"); V(9, 3, 4, "K"); V(14, 3, 4, "K"); P(10 + o.look, 4, "k"); P(12 + o.look, 4, "k"); },
  glad(P, H, V) { H(10, 13, 0, "H"); H(9, 14, 1, "H"); H(8, 15, 2, "H"); for (let y = 3; y <= 7; y++) H(9, 14, y, "s"); P(9, 3, "K"); P(14, 3, "K"); P(10, 4, "k"); P(13, 4, "k"); P(10, 6, "d"); P(13, 6, "d"); H(11, 12, 7, "d"); },
  bow(P, H) { H(10, 13, 3, "H"); H(9, 14, 4, "H"); H(8, 15, 5, "H"); for (let y = 6; y <= 8; y++) H(9, 14, y, "s"); P(10, 7, "k"); P(13, 7, "k"); },
  dip(P, H, V) { H(12, 15, 2, "H"); H(11, 16, 3, "H"); H(11, 17, 4, "H"); for (let y = 5; y <= 8; y++) H(12, 15, y, "s"); V(11, 5, 7, "K"); P(12, 5, "K"); P(14, 6, "k"); P(16, 7, "s"); },
};
// A list of cells [x, y] in one colour (a sleeve, the shears).
const cells = (P, list, c) => { for (const [x, y] of list) P(x, y, c); };
function bent(P, H, V) { // legs braced, the back over, the head low
  for (let y = 15; y <= 19; y++) { H(7, 8, y, "T"); H(11, 12, y, "T"); }
  H(6, 8, 20, "k"); H(6, 9, 21, "k"); H(11, 13, 20, "k"); H(11, 14, 21, "k");
  H(7, 11, 14, "T"); H(6, 10, 13, "T");
  H(6, 11, 12, "J"); H(7, 13, 11, "J"); H(8, 15, 10, "J"); H(9, 15, 9, "J"); H(11, 14, 8, "J");
  P(6, 12, "j"); P(7, 11, "j"); P(8, 10, "j"); P(9, 9, "j"); H(11, 12, 8, "j");
  H(15, 18, 6, "H"); H(14, 19, 7, "H"); H(14, 20, 8, "H");
  for (let y = 9; y <= 11; y++) H(16, 19, y, "s");
  V(15, 9, 11, "K"); P(16, 9, "K"); P(18, 10, "k"); H(15, 17, 12, "S");
}
function grower(o = {}) {
  const [g, P, H, V] = body();
  if (o.bend != null) { // both arms reaching down to the cane, the shears in the hands
    bent(P, H, V);
    cells(P, [[13, 11], [14, 11], [14, 12], [15, 12], [15, 13], [16, 13], [17, 14]], "j");
    H(17, 19, 14, "s"); P(18, 13, "s");
    P(20, 13, "q"); P(20, 15, "q"); P(19, 15, "q");
    if (o.bend) { H(21, 23, 14, "p"); }
    else { P(21, 14, "p"); P(22, 13, "p"); P(23, 12, "p"); P(22, 15, "p"); P(23, 16, "p"); }
    return out(g);
  }
  if (o.set) { // both arms out to the cloth
    bent(P, H, V);
    cells(P, [[13, 11], [13, 12], [14, 12], [14, 13], [15, 13], [15, 14], [16, 14], [17, 15], [18, 15], [19, 16], [16, 15], [17, 16], [18, 16]], "j");
    H(19, 21, 17, "s"); H(20, 21, 16, "s");
    return out(g);
  }
  for (let y = 8; y <= 14; y++) { H(9, 14, y, "J"); P(9, y, "j"); }
  H(10, 13, 7, "S"); P(9, 8, "S"); H(10, 13, 8, "S");
  (HEADS[o.head] || HEADS.side)(P, H, V, o);
  if (o.legs === "tuck") { H(9, 14, 15, "T"); H(9, 10, 16, "T"); H(13, 14, 16, "T"); H(8, 10, 17, "k"); H(13, 15, 17, "k"); }
  else {
    const [a, b] = o.legs || [0, 0];
    H(10, 13, 15, "T");
    for (let y = 15; y <= 19; y++) { const s = (y - 15) / 4; H(9 + Math.round(a * s), 10 + Math.round(a * s), y, "T"); H(13 + Math.round(b * s), 14 + Math.round(b * s), y, "T"); }
    H(9 + a, 11 + a, 20, "k"); H(9 + a, 11 + a, 21, "k"); H(13 + b, 15 + b, 20, "k"); H(13 + b, 15 + b, 21, "k");
  }
  switch (o.arm) {
    case "point": cells(P, [[14, 9], [15, 8], [16, 8], [16, 7], [17, 7], [17, 6], [18, 6], [18, 5]], "j"); P(19, 4, "s"); P(18, 4, "s"); P(19, 3, "s"); break;
    case "none": break; // the arm is drawn with what it holds
    case "out": H(14, 18, 10, "J"); P(19, 10, "s"); H(5, 9, 10, "J"); P(4, 10, "s"); break;
    default: V(11, 9, 13, "j"); H(11, 12, 14, "s");
  }
  return out(g);
}
const GROWER = [
  grower({ legs: [-2, 2] }), grower(), grower({ legs: [2, -2] }), grower(),
  grower({ legs: "tuck" }), grower({ legs: [-3, 3], arm: "out" }), grower(),
  grower({ bend: 0 }), grower({ bend: 1 }), grower({ head: "up", arm: "point" }), grower({ head: "front", look: 0 }), grower({ head: "front", look: 1 }),
  grower({ head: "glad" }), grower({ head: "bow" }), grower({ head: "dip" }), grower({ set: true }), grower({ arm: "none" }),
];
const SNOW = snowTop(GROWER, { rel: true });

// The pruned vine, 24 × 22 (52 × 48 px): a crooked stock with two short arms
// beside a thin stake. 0 uncut (four long canes), 1 to 3 that many canes cut,
// from the left, 4 pruned (short spurs, each with its pale fresh cut, the
// canes on the ground), 5 pruned and given wine.
const PRUNED = 4, WINED = 5;
const CANES = [
  [[7, 13], [5, 9], [4, 6], [1, 3]],
  [[9, 12], [10, 7], [8, 4], [8, 0]],
  [[14, 12], [13, 8], [15, 4], [15, 0]],
  [[17, 13], [19, 10], [20, 6], [23, 3]],
];
const SPURS = [[[7, 13], [6, 11], [6, 10]], [[9, 12], [9, 10], [9, 9]], [[14, 12], [14, 10], [14, 9]], [[17, 13], [19, 12], [19, 11]]];
const path = (grd, pts, ch) => { for (let i = 1; i < pts.length; i++) line(grd, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], ch); };
function vine(f) {
  const g = grid(24, 22), [P, H, V] = pen(g);
  V(17, 6, 21, "t"); // the stake
  path(g, [[12, 21], [11, 18], [13, 16], [11, 14], [12, 13]], "B");
  path(g, [[13, 21], [12, 18], [14, 16], [12, 14], [13, 13]], "B");
  path(g, [[11, 21], [11, 20]], "B");
  path(g, [[13, 20], [13, 19]], "h"); path(g, [[14, 16], [13, 15]], "h");
  path(g, [[7, 13], [9, 12], [11, 13], [14, 12], [17, 13]], "B");
  H(8, 15, 13, "B"); H(12, 13, 12, "h");
  CANES.forEach((c, i) => {
    if (i >= f) { path(g, c, "h"); P(c[2][0] - 1, c[2][1], "h"); }
    else { path(g, SPURS[i], "B"); P(SPURS[i][2][0], SPURS[i][2][1], "x"); }
  });
  if (f >= 1) { line(g, 1, 21, 7, 20, "h"); line(g, 3, 20, 5, 19, "h"); }
  if (f >= 2) line(g, 3, 21, 9, 21, "h");
  if (f >= 3) line(g, 16, 21, 23, 20, "h");
  if (f >= PRUNED) line(g, 18, 20, 20, 19, "h");
  if (f === WINED) { // the wine on the head of the stock, down the trunk, a little on the ground
    for (const [x, y] of [[10, 12], [11, 12], [12, 12], [13, 12], [11, 13], [12, 13], [13, 13], [14, 13], [15, 13], [12, 14], [12, 15], [13, 16], [12, 17], [12, 18], [12, 19], [9, 14], [14, 12], [15, 14]]) P(x, y, "W");
    P(12, 12, "V");
    H(10, 14, 21, "W"); P(12, 20, "W"); H(11, 12, 21, "V");
  }
  return out(g);
}
const VINE = [0, 1, 2, 3, PRUNED, WINED].map(vine);
const VINE_SNOW = snowTop(VINE, { maxRow: 13 });
// The other vines, unpruned, small (12 × 12): three shapes.
function small(k) {
  const g = grid(12, 12), [, , V] = pen(g);
  V(8, 3, 11, "t");
  path(g, [[5, 11], [6, 9], [5, 7], [6, 6]], "B");
  path(g, [[2, 7], [4, 6], [8, 6], [10, 7]], "B");
  const tips = [[[0, 2], [3, 0], [7, 0], [11, 3]], [[1, 1], [4, 2], [6, 0], [11, 1]], [[0, 4], [2, 0], [9, 1], [11, 4]]][k];
  [[2, 7], [4, 6], [7, 6], [10, 7]].forEach((a, i) => path(g, [a, tips[i]], "h"));
  return out(g);
}
const SMALL = [0, 1, 2].map(small);
const SMALL_SNOW = snowTop(SMALL, { maxRow: 6 });
// The round loaf, 16 × 9, seen a little from above: a braided rim of two
// shades round the top, a plain swirl in the middle.
const LOAF = [
  "....mmmmmmmm....",
  "..mzMzzMMzzMzm..",
  ".mzzmmmmmmmmzzm.",
  "mMmmmmmzzmmmmmMm",
  "mzzmmmzzzzmmmzzm",
  ".mMzmmmmmmmmzMm.",
  "MMmzzMzMMzMzzmMM",
  ".MMMMMMMMMMMMMM.",
  "...MMMMMMMMMM...",
];
// The cloth it is set on, 28 × 4: 0 lying; in a wind a pale stone near each
// corner (clear of the loaf), the corners down (1) and blown up (2).
const CLOTH = [
  ["............................", "............................", "..nnnnnnnnnnnnnnnnnnnnnnnn..", ".nqnnnnnnnnnnnnnnnnnnnnnnqn."],
  ["...LL..................LL...", "..LLLI................LLLI..", "..nnnnnnnnnnnnnnnnnnnnnnnn..", ".nqnnnnnnnnnnnnnnnnnnnnnnqn."],
  ["n..LL..................LL..n", "nnLLLI................LLLInn", ".qnnnnnnnnnnnnnnnnnnnnnnnnq.", "...nnnnnnnnnnnnnnnnnnnnnn..."],
];
// What a grower holds, drawn with the arm that holds it on the body's own
// frame grid, one frame a pose: whatever the body does (walks, looks up,
// nods, jumps), the hand and the thing stay together. None while bent (the
// shears are in the hands there, the loaf is on its way to the cloth).
const JUG = CLAY_JUG.map((r) => [...r].reverse().join("").replace(/T/g, "X").replace(/t/g, "Y")); // the core's plain clay jug, its handle to the hand
const TIPPED = Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, c) => JUG[7 - c][5 - r]).join("")); // turned to pour, its mouth forward
const GLASS = ["n...n", "nWWWn", "nWWWn", ".nnn.", "..n..", "..n..", ".nnn."];
const put = (P, rows, x, y) => rows.forEach((r, j) => [...r].forEach((c, i) => c !== "." && P(x + i, y + j, c)));
const HAND = [15, 14]; // where the held-out hand closes
const heldArm = (P) => { cells(P, [[12, 9], [12, 10], [12, 11], [13, 12], [14, 13]], "j"); P(HAND[0], HAND[1], "s"); P(HAND[0] + 1, HAND[1], "s"); };
const BENT = [F.OPEN, F.SNIP, F.SET];
const strip = (draw) => GROWER.map((_, f) => { const [g, P, H, V] = body(); if (!BENT.includes(f)) draw(P, H, V, f); return out(g); });
const HELD = {
  shears: strip((P) => { cells(P, [[17, 13], [16, 15], [17, 15]], "q"); cells(P, [[18, 14], [18, 15], [19, 15], [19, 16], [20, 16], [20, 17]], "p"); heldArm(P); }),
  jug: strip((P, H, V, f) => {
    if (f !== F.POUR) { put(P, JUG, 16, 11); return heldArm(P); }
    put(P, TIPPED, 18, 8); // held out before him, lower than the chin, the hand under it
    cells(P, [[12, 9], [13, 10], [14, 11], [15, 12], [16, 13], [13, 9], [14, 10], [15, 11], [16, 12], [17, 13]], "j");
    H(17, 20, 14, "s");
    return null;
  }),
  loaf: strip((P, H, V) => { put(P, LOAF, 11, 8); V(10, 9, 15, "j"); V(11, 14, 16, "j"); H(12, 14, 17, "s"); H(20, 22, 17, "s"); }), // on both hands, before the chest
  glass: strip((P) => { put(P, GLASS, 14, 10); heldArm(P); }), // at the waist
};
// The hand that holds the umbrella's shaft, behind the shoulder; it takes
// the place of the arm that hangs down. No outline of its own, so on the
// outlined grid (a pixel more on each side).
const GRIP = GROWER.map((_, f) => { const [g, P, H, V] = body(); if (!BENT.includes(f)) { V(11, 9, 13, "J"); H(11, 12, 14, "J"); cells(P, [[10, 10], [9, 11], [8, 11], [9, 12]], "j"); V(7, 9, 10, "s"); P(8, 10, "s"); } return stamp(blank(g[0].length + 2, 24), out(g), 1, 1); });
// The wine falling from the jug's mouth, two frames.
const STREAM = [
  ["VW...", ".WW..", ".VW..", "..WV.", "..WW.", "..VW.", "...W.", "...WV", "...W.", "..W.W"],
  ["WW...", ".WV..", ".WW..", "..VW.", "..WW.", "..WV.", "...W.", "...VW", "...W.", "..WW."],
];
// The player, facing right on the growers' grid: the fiddle under the chin,
// one hand at its neck, the other drawing the bow; 0 and 1 two bow strokes.
function fiddler(k) {
  const g = grower({ arm: "none" }).map((r) => [...r]), [p] = pen(g), P = (x, y, c) => p(x + PAD, y, c), d = k ? 3 : 0;
  cells(P, [[13, 7], [14, 7], [15, 7], [12, 8], [13, 8], [14, 8], [15, 8], [16, 8], [12, 9], [13, 9], [14, 9], [15, 9], [16, 9], [13, 10], [14, 10], [15, 10]], "M"); // the fiddle
  P(14, 8, "z");
  cells(P, [[17, 8], [18, 8], [19, 8], [20, 8], [21, 7]], "a"); // its neck
  cells(P, [[13, 11], [14, 11], [15, 11], [16, 11], [17, 11], [18, 10], [19, 10]], "j"); P(20, 9, "s"); P(19, 9, "s");
  for (let y = 3 - d; y <= 14 - d; y++) P(16, y, "t"); // the bow, across the strings
  cells(P, k ? [[10, 9], [10, 10], [11, 11], [12, 12], [13, 12], [14, 12]] : [[10, 9], [10, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 14]], "j"); P(15, 14 - d, "s"); P(16, 14 - d, "s");
  return out(g);
}
const FIDDLER = [fiddler(0), fiddler(1)];
const FIDDLER_SNOW = snowTop([grower(), grower()], { rel: true });
// A cut piece of cane, 6 × 4, and a note of music.
const CANE = ["....hh", "..hh.h", "hh....", ".h...."];
const NOTE = ["..yy..", "..y.y.", "..y..y", "..y...", "..y...", "yyy...", "yyy...", ".y...."];
// A plain stone wall, 40 × 18.
function wall() {
  const g = grid(40, 18), [, H, V] = pen(g);
  for (let y = 2; y <= 17; y++) H(0, 39, y, "G");
  for (let x = 0; x < 40; x++) if (x % 7 < 5) H(x, x, 1, "G");
  H(0, 39, 2, "L");
  for (const y of [6, 10, 14]) H(0, 39, y, "I");
  [[2, [8, 19, 27, 35]], [7, [4, 13, 23, 31]], [11, [9, 17, 28, 36]], [15, [5, 14, 22, 33]]].forEach(([y, xs]) => xs.forEach((x) => { V(x, y, Math.min(17, y + 2), "I"); V(x + 1, y, Math.min(17, y + 2), "L"); }));
  return out(g);
}
const WALL = [wall()];
const WALL_SNOW = snowTop(WALL, { maxRow: 3, thick: 2 });

const people = (who, frames = GROWER) => ({ frames, pal: palOf(who) });
const A = (frames, o = {}) => ({ frames, pal: ST_PAL, ...o }), over = (frames) => A(frames, { ring: false });
const ART = {
  host: people("host"), pruner: people("pruner"), pourer: people("pourer"), fiddler: people("fiddler", FIDDLER),
  hostLoaf: people("host", HELD.loaf), prunerShears: people("pruner", HELD.shears), pourerJug: people("pourer", HELD.jug),
  hostGlass: people("host", HELD.glass), prunerGlass: people("pruner", HELD.glass), pourerGlass: people("pourer", HELD.glass),
  hostGrip: { ...people("host", GRIP), ring: false }, prunerGrip: { ...people("pruner", GRIP), ring: false }, pourerGrip: { ...people("pourer", GRIP), ring: false },
  snow: over(SNOW), fiddlerSnow: over(FIDDLER_SNOW), vine: A(VINE), vineSnow: over(VINE_SNOW), small: A(SMALL), smallSnow: over(SMALL_SNOW),
  loaf: A([LOAF]), cloth: A(CLOTH), stream: A(STREAM), cane: A([CANE]), note: A([NOTE]), wall: A(WALL), wallSnow: over(WALL_SNOW),
};
const sprites = lazyArt(ART);

// ---- the plan (pure): the scene of the time of day and what the sky does
function omenOf(ctx) {
  if (ctx.family === "rain" || ctx.family === "snow" || ctx.condition === "lightning-rainy") return "glad";
  return ctx.family === "clear" ? "worry" : null;
}
function sceneOf(ctx) {
  if (ctx.phase === "morning") return "pruning";
  return ctx.phase === "afternoon" ? "cellar" : "resting";
}
function plan(ctx) {
  const scene = sceneOf(ctx);
  return {
    scene,
    omen: scene === "resting" ? null : omenOf(ctx),
    vine: scene === "pruning" ? 0 : scene === "cellar" ? WINED : PRUNED, // the heart vine as the sequence starts
    cloth: scene === "pruning" ? (windOf(ctx) >= 2 ? 1 : 0) : null,
    snow: ctx.family === "snow",
    fog: ctx.family === "fog",
    wind: windOf(ctx),
  };
}

// ---- the vineyard on a card: a strip of earth, the far row behind it, the
// cloth (and the loaf, once set down) and the heart vine at the front. All
// positions are px in the box (W wide). The smallest one with room for the
// loaf, the vine and the growers fits a phone's two-column card; on a card
// (or in a gap) too small to work in, the pruned vine stands alone.
const H = 50, FAR = 10; // the earth strip's height: the far row stands on its far edge
const MIN_W = 150, MAX_W = 232, LONE_W = 56, INSET = 4;
const ROOM = 72; // px over the card that a grower under an umbrella needs
const geo = (W) => {
  if (W < MIN_W) return { W, vine: W / 2 };
  const vine = Math.round(116 + (46 * (W - MIN_W)) / (MAX_W - MIN_W)), cloth = vine - 70;
  return { W, vine, cloth, host: cloth - 34, pruner: vine - 30, pourer: vine + 30 };
};
// The near row: a vine at the left end of the box, where it stands clear of
// the host's place. None in a small vineyard, and none at the right end,
// where the one with the jug works.
const NEAR = 14, CLEAR = 20;
const nearRow = (G) => (G.host - NEAR >= CLEAR ? [NEAR] : []);
// The widest vineyard for a card, never wider than what the core can draw
// on it (its insets left out); 0: none.
const boxWidth = (cardW) => { const w = Math.min(MAX_W, Math.floor(cardW - 2 * INSET)); return w >= MIN_W ? w : w >= LONE_W ? LONE_W : 0; };
function farRow(W, vineX) {
  const xs = [];
  if (W >= MIN_W) for (let x = 2; x <= W - 26; x += 34) if (Math.abs(x + 12 - vineX) > 34) xs.push(x);
  return xs;
}
// A strip of earth (under snow) h px high along the foot of a box W × H px.
function earthHtml(W, H, h, snow, opacity) {
  const [a, b] = snow ? ["#f2f5fa", "#cfd8e6"] : [ST_PAL.E, ST_PAL.F];
  return `<div data-earth style="position:absolute;left:0;top:${H - h}px;width:${W}px;height:${h}px;opacity:${opacity};border-radius:6px 6px 0 0;`
    + `background:repeating-linear-gradient(180deg,${a} 0 3px,${b} 3px 5px)"></div>`;
}
function drawVineyard(box) {
  const S = sprites(), d = box.data, G = geo(d.W);
  let h = earthHtml(d.W, H, FAR, d.snow, d.fog ? 0.5 : 0.92);
  h += `<div data-far style="position:absolute;inset:0;opacity:${d.fog ? 0.28 : 0.72}">`;
  farRow(d.W, G.vine).forEach((x, i) => {
    h += `<div data-farvine style="position:absolute;left:${x}px;top:${H - FAR - S.small.h + 2}px;width:${S.small.w}px;height:${S.small.h}px">`
      + frameHtml(S.small, i % 3, 0, 0) + (d.snow ? frameHtml(S.smallSnow, i % 3, 0, 0) : "") + "</div>";
  });
  h += "</div>";
  if (d.cloth != null) {
    const cloth = (f, attrs) => frameHtml(S.cloth, f, G.cloth - S.cloth.w / 2, H - S.cloth.h + 1, { attrs });
    h += d.cloth ? cloth(1, 'data-cloth="1" data-flap') + cloth(2, "data-flap") : cloth(0, 'data-cloth="0"');
    if (d.loaf) h += frameHtml(S.loaf, 0, G.cloth - S.loaf.w / 2, H - S.loaf.h - 3, { attrs: "data-loaf" });
  }
  h += frameHtml(S.vine, d.f, G.vine - S.vine.w / 2, H - S.vine.h + 1, { attrs: `data-vine="${d.f}"` });
  if (d.snow) h += frameHtml(S.vineSnow, d.f, G.vine - S.vine.w / 2, H - S.vine.h + 1, { attrs: "data-vine-snow" });
  nearRow(G).forEach((x, i) => {
    h += frameHtml(S.small, i, x - S.small.w / 2, H - S.small.h + 2, { attrs: "data-nearvine" }) + (d.snow ? frameHtml(S.smallSnow, i, x - S.small.w / 2, H - S.small.h + 2) : "");
  });
  box.el.innerHTML = h;
  for (const v of box.el.querySelectorAll("[data-farvine]")) sway(v, d.wind, { k: d.wind >= 2 ? 1 : 0.5, origin: "50% 100%" });
  // the wind lifts the cloth's corners between the stones: its two pictures by turns
  box.el.querySelectorAll("[data-flap]").forEach((e, i) => e.animate([{ opacity: i ? 0 : 1 }, { opacity: i ? 1 : 0 }], { duration: 640, iterations: Infinity, easing: "steps(2, jump-none)" }));
}
// lone: the vine by itself, which nobody comes to work on: it is pruned.
const dataOf = (p, W) => (W < MIN_W ? { W, f: Math.max(PRUNED, p.vine), cloth: null, loaf: false, snow: p.snow, fog: p.fog, wind: p.wind }
  : { W, f: p.vine, cloth: p.cloth, loaf: false, snow: p.snow, fog: p.fog, wind: p.wind });
// The card where a thing up px tall hides the least of what is drawn above
// it, and how wide it is there: widths(card) lists the widths it may have,
// the widest first, and the first one with a spot free of text and controls
// is taken (a picture or a graph weighs less, docs: the core's ink), else
// the narrowest. → { card, w } or null.
const hardOf = (c) => (Array.isArray(c.ink) ? { ...c, ink: c.ink.filter((q) => q.k >= 1) } : c);
function quietest(list, widths, up, inset) {
  const fits = new Map(list.map((c) => {
    const ws = widths(c), cost = (w, k = c) => blankCost(k, { w, up, inset }), w = ws.find((v) => !cost(v, hardOf(c))) || ws[ws.length - 1];
    return [c, { w, hard: cost(w, hardOf(c)), all: cost(w) }];
  }));
  const by = (a, b) => { const x = fits.get(a), y = fits.get(b); return x.hard - y.hard || y.w - x.w || x.all - y.all; };
  const card = blankFirst(byTop(list).sort(by), list.length ? { w: Math.min(...[...fits.values()].map((v) => v.w)), up, inset } : null)[0];
  return card ? { card, w: fits.get(card).w } : null;
}
// A decoration of ours that still stands on a card; one left without its
// place (its card scrolled away or shrank) is taken down, so that a new
// one is put where there is room now.
function standing(run, k) {
  const W = run.trifun, d = propLive(W[k], true);
  if (d && (firstBox(d) || DECOR.state !== "shown")) return d;
  if (d) DECOR.remove(d, false);
  W[k] = null;
  return null;
}
const roomOver = (run, el, need) => DECOR.forPass(run.owner).find((c) => c.el === el && c.room >= need) || null;
// The place for a new vineyard: one the growers can work in, else (unless
// work: only such a one) one for the pruned vine alone.
function vineyardSpot(run, work) {
  const own = ownCard(run), all = DECOR.forDecor(run.owner).filter((c) => c.el !== own && c.top < innerHeight * 0.85);
  const withRoom = (w, room) => all.filter((c) => boxWidth(c.width) >= w && (c.room == null || c.room >= room));
  return quietest(withRoom(MIN_W, ROOM), (c) => [boxWidth(c.width), Math.min(190, boxWidth(c.width)), MIN_W], H - 2, INSET)
    || (work ? null : quietest(withRoom(LONE_W, H), () => [LONE_W], H - 2, INSET));
}
// The vineyard: the one kept for the window, moved only when the growers
// have no room on its card any more and there is another place; a vine alone
// makes way as soon as there is a place to work in.
function vineyardOn(run, p) {
  const W = run.trifun, d = standing(run, "vineyard");
  const lone = d && d.data.W < MIN_W, fine = d && (DECOR.state !== "shown" || (!lone && roomOver(run, W.home, ROOM))), spot = fine ? null : vineyardSpot(run, lone);
  if (d && (!spot || (spot.card.el === W.home && spot.w === d.data.W))) {
    const want = dataOf(p, d.data.W);
    if (Object.keys(want).some((k) => d.data[k] !== want[k])) { // the vineyard as this sequence starts, the old picture fading out over it
      Object.assign(d.data, want);
      fadeFrame(run, d, (d.data.round || 0) + 1, 900, "round");
    }
    return;
  }
  if (d) DECOR.retire(d);
  W.vineyard = null;
  if (!spot) return;
  W.home = spot.card.el;
  W.vineyard = run.decorate({
    id: "vineyard", zone: "centre-top", at: 0.5, w: spot.w, h: H, inset: INSET, sink: 2, data: dataOf(p, spot.w), pick: onCardEl(spot.card.el),
    draw: drawVineyard, grow: (b) => fadeIn(b, 900), leave: fadeOut,
  });
  standing(run, "vineyard");
}
// The plain stone wall on another card (the cellar's side of the story), with
// room left of it for the player: WALL_W × BOX_H px. Both stand on the far
// edge of a strip of earth, BACK px behind those who walk past. Only beside
// a vineyard the growers can walk from.
const BACK = 5, PLAYER_AT = 26, WALL_AT = 46, WALL_W = 130, BOX_H = 46, WALL_INSET = 10;
function wallOn(run) {
  const W = run.trifun, sp = sprites().wall;
  if (standing(run, "wall")) return;
  const list = DECOR.forDecor(run.owner).filter((c) => c.el !== W.home && c.el !== ownCard(run) && c.width >= WALL_W + 2 * WALL_INSET && (c.room == null || c.room >= ROOM));
  const spot = quietest(list, () => [WALL_W], BOX_H - 2, WALL_INSET);
  if (!spot) return;
  W.cellar = spot.card.el;
  W.wall = run.decorate({
    id: "cellar", zone: "top-right", w: WALL_W, h: BOX_H, inset: WALL_INSET, sink: 2, pick: onCardEl(spot.card.el), grow: (b) => fadeIn(b, 900), leave: fadeOut,
    draw: (box) => {
      const snow = (box.ctx || {}).family === "snow", y = BOX_H - sp.h - BACK;
      box.el.innerHTML = earthHtml(WALL_W, BOX_H, 8, snow, 0.92) + frameHtml(sp, 0, WALL_AT, y) + (snow ? frameHtml(sprites().wallSnow, 0, WALL_AT, y) : "");
    },
  });
  standing(run, "wall");
}
function setVine(run, f) {
  setDecor(run.trifun.vineyard, "f", f);
}

// ---- the growers
// holds: "Loaf", "Shears", "Jug" or "Glass", on the body's frame grid, so
// that it goes where the hand goes in every pose. umbrella: only for those
// with a hand free (the guests of the afternoon).
const UMB = [2, -16];
const WHO = { host: { name: "host" }, pruner: { name: "pruner" }, pourer: { name: "pourer" }, fiddler: { name: "fiddler" } };
function member(C, run, look, who, holds, o = {}) {
  const S = sprites();
  return C.actor(S[who], WHO[who].name, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: o.umbrella ? UMB : null, strips: { snow: o.snow || S.snow }, glow: 70, mouth: [6, 12] });
    if (o.umbrella && look.acc === "umbrella") run.wear(el, S[who + "Grip"], null, null, "grip");
    if (holds) run.wear(el, S[who + holds], null, null, holds.toLowerCase());
  } });
}
const heldBy = (a, look) => a.el.querySelector(`[data-look="${look}"]`);
// The near row again, as figures of the scene just where the vineyard draws
// it, so that those who walk between the rows pass behind it. On a halt the
// copies go at once (offRow): vines do not hop.
function frontRow(C, run, at, p) {
  const S = sprites();
  nearRow(at.G).forEach((x, i) => {
    const a = C.actor(S.small, "front-vine");
    C.pose(a, i);
    C.place(a, at.b.x + x, at.b.y + H, 1);
    if (p.snow) run.wear(a.el, S.smallSnow, 0, 0, "snow");
  });
}
const offRow = (C) => { for (const a of C.actors) if (a.el.dataset.sfActor === "front-vine") a.el.remove(); };
// The sky's sign: snow or rain and they smile and nod, pleased; a clear sky
// and they look up and shake their heads; else no sign.
async function sign(C, M, omen) {
  const show = async (f, ms) => { M.forEach((a) => C.pose(a, f)); return C.wait(ms); };
  const beats = omen === "glad" ? [[F.GLAD, 800], [F.BOW, 380], [F.GLAD, 380], [F.BOW, 380], [F.GLAD, 380], [F.BOW, 380], [F.GLAD, 900]]
    : omen ? [[F.UP, 1300], ...[0, 1, 0, 1, 0, 1].map((k) => [F.SHAKE + k, 260])] : [[F.STAND, 500]];
  for (const [f, ms] of beats) if (!(await show(f, ms))) return false;
  return show(F.STAND, 300);
}
// A cut cane drops from the shears to the ground.
function falls(C, x, y, d) {
  C.toss(sprites().cane, 0, { x, y }, { x: x + d * 8, y: y + 20 }, 6, 500, { spin: 80 * d });
}
// Where the vineyard stands now: its box, its places and the leg along its
// card, or null when the growers cannot walk there.
function vineyardAt(run) {
  const d = run.trifun.vineyard, b = propLive(d, true) && firstBox(d), c = b && d.data.W >= MIN_W && roomOver(run, run.trifun.home, ROOM);
  return c ? { b, G: geo(d.data.W), L: cardLeg(c, 1, 14) } : null;
}
// Where the one with the loaf comes in: at the left end of the vineyard's
// card when there is a stretch to walk before the cloth, else along another
// card whose near end he can hop from without crossing the cloth.
const STRETCH = 60;
function wayIn(run, at) {
  const L = at.L, to = at.b.x + at.G.host;
  if (to - L.x0 >= STRETCH) return null;
  const far = (g) => Math.abs(g.x1 - L.x0) + Math.abs(g.y - L.y);
  return DECOR.forPass(run.owner).filter((c) => c.el !== run.trifun.home && c.el !== ownCard(run) && c.room >= ROOM && c.width >= STRETCH + 40)
    .flatMap((c) => [cardLeg(c, 1, 14), cardLeg(c, -1, 14)]).filter((g) => g.x1 <= to + 8)
    .reduce((m, g) => (m && far(m) <= far(g) ? m : g), null);
}

// ---- the morning: the loaf carried in, the vine pruned and given wine.
// The host keeps to the left of the cloth, the other two come and go on the
// right of it: nobody walks over the bread.
async function pruning(run, ctx, p) {
  vineyardOn(run, p);
  if (!(await run.settle(1500))) return;
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, at = vineyardAt(run), L = at && at.L, S = sprites();
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 68 * k, cycle: 480 / k, stand: F.STAND, halt: offRow }, async (C) => {
    const host = member(C, run, look, "host", "Loaf"), pruner = member(C, run, look, "pruner", "Shears"), pourer = member(C, run, look, "pourer", "Jug");
    if (!L) { // no card to walk on: they pass along the bottom of the screen
      await Promise.all([host, pruner, pourer].map((a, i) => C.wait(i * 1700).then((ok) => ok && C.stroll(a, 1, 11000))));
      return;
    }
    const x = (v) => at.b.x + v, G = at.G, y = L.y;
    frontRow(C, run, at, p);
    const hostIn = async () => {
      const L0 = wayIn(run, at);
      if (L0) {
        await $(C.drop(host, L0, L0.x1 - Math.sign(L0.x1 - L0.x0) * Math.min(130, Math.abs(L0.x1 - L0.x0)), Math.sign(L0.x1 - L0.x0)));
        await $(C.walk(host, L0, L0.x1));
        await $(C.jump(host, x(G.host), y, 30));
        C.land(host, L);
      } else {
        await $(C.drop(host, L, Math.max(L.x0, x(G.host) - 150), 1));
        await $(C.walk(host, L, x(G.host)));
      }
      C.pose(host, F.STAND, 1);
      await $(C.wait(300));
      // set down: he bends and the loaf goes from his hands onto the cloth
      C.pose(host, F.SET, 1);
      const from = { x: host.x + col(22), y: y - 7 }, to = { x: x(G.cloth), y: at.b.y + H - 3 };
      await $(C.toss(S.loaf, 0, from, to, 0, 500));
      setDecor(run.trifun.vineyard, "loaf", true);
      heldBy(host, "loaf").style.visibility = "hidden";
      await $(C.wait(400));
      C.pose(host, F.STAND, 1);
      return true;
    };
    const comeIn = async (a, to) => { // from the right, past the vine
      await $(C.drop(a, L, Math.min(L.x1, x(G.pourer) + 90), -1));
      return C.walk(a, L, onLeg(L, to));
    };
    const prune = async (bread) => {
      await $(C.wait(1500));
      await $(comeIn(pruner, x(G.pruner)));
      await $(bread); // the bread first: he waits until it lies on its cloth
      await $(C.wait(500));
      for (const [cut, dx] of [[1, 0], [2, 0], [3, 14], [4, 14]]) { // cane by cane; a step nearer for the two on the far arm
        if (pruner.x !== x(G.pruner) + dx) await $(C.walk(pruner, L, x(G.pruner) + dx));
        C.pose(pruner, F.OPEN, 1);
        await $(C.wait(600));
        C.pose(pruner, F.SNIP, 1);
        await $(C.wait(180));
        setVine(run, cut);
        falls(C, pruner.x + col(23), y - 20, cut < 3 ? -1 : 1);
        await $(C.wait(420));
      }
      await $(C.walk(pruner, L, x(G.pruner)));
      C.pose(pruner, F.STAND, 1);
      return C.wait(200);
    };
    const bread = hostIn();
    await $(Promise.all([bread, prune(bread)]).then((r) => r.every(Boolean)));
    // the wine, over the vine that was cut
    await $(comeIn(pourer, x(G.pourer)));
    C.pose(pourer, F.POUR, -1);
    await $(C.wait(400));
    const stream = wearFrame(pourer.el, S.stream, ...STREAM_AT, "wine");
    const flow = run.loop(stream.querySelector("img"), S.stream.w, 260, 2);
    const splash = () => puff(run, x(G.vine), y - 16, { n: 4, spread: 18, colour: ST_PAL.V, dy: 8 });
    splash();
    await $(C.wait(500));
    setVine(run, WINED);
    for (let i = 0; i < 4; i++) { splash(); await $(C.wait(450)); }
    flow.cancel();
    stream.remove();
    C.pose(pourer, F.STAND, -1);
    // a step back, or, at the card's end, turned away, so that the jug is clear of the vine
    const back = onLeg(L, x(G.pourer) + 12), clear = back - pourer.x >= 8;
    if (clear) await $(C.walk(pourer, L, back));
    C.pose(pourer, F.STAND, clear ? -1 : 1);
    await $(C.wait(700));
    await $(sign(C, [host, pruner, pourer], p.omen));
    await $(C.wait(900));
    // off the way they came; the loaf stays on its cloth until the next sequence
    const leave = async (a, to, d, wait) => { await $(C.wait(wait)); await $(C.walk(a, L, to)); return C.exit(a, d); };
    await $(Promise.all([leave(pourer, L.x1, 1, 0), leave(pruner, L.x1, 1, 500), leave(host, L.x0, -1, 300)]).then((r) => r.every(Boolean)));
  });
  await run.sleep(1500);
}
// The stream's place in a grower's box: from the tipped jug's mouth.
const STREAM_AT = [56, 18];

// ---- the afternoon: among the vines with a glass, then on to the cellar wall
const NOTE_MS = 1700;
async function cellar(run, ctx, p) {
  vineyardOn(run, p);
  if (vineyardAt(run)) wallOn(run);
  if (!(await run.settle(1500))) return;
  const at = vineyardAt(run), L = at && at.L, W = run.trifun;
  if (!L && propLive(W.wall, true)) { DECOR.retire(W.wall); W.wall = null; } // no wall without a vineyard to walk from
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, S = sprites();
  const wl = propLive(W.wall, true), wb = wl && firstBox(wl), wc = wb && roomOver(run, W.cellar, ROOM), L2 = wc ? cardLeg(wc, 1, 14) : null;
  await castPass(run, { side: 1, legs: L ? (L2 ? [L, L2] : [L]) : null, speed: 64 * k, cycle: 480 / k, stand: F.STAND, halt: offRow }, async (C) => {
    // the player first: the others pass in front of him
    const fiddler = L && L2 ? member(C, run, look, "fiddler", null, { snow: S.fiddlerSnow }) : null;
    const M = ["host", "pruner", "pourer"].map((w) => member(C, run, look, w, "Glass", { umbrella: true }));
    if (!L) {
      await Promise.all(M.map((a, i) => C.wait(i * 1500).then((ok) => ok && C.stroll(a, 1, 11000))));
      return;
    }
    const x = (v) => at.b.x + v, G = at.G;
    frontRow(C, run, at, p);
    let playing = true;
    if (fiddler) { // one player by the wall, turned to those who come, the music rising from the fiddle now and then
      const fx = wb.x + PLAYER_AT, fy = L2.y - BACK;
      C.place(fiddler, fx, fy, -1);
      C.cycle(fiddler, 0, 2, 1100, -1);
      C.move(fiddler.el, [{ ...C.at(fiddler, fx, fy), opacity: 0 }, { ...C.at(fiddler, fx, fy), opacity: 1 }], 900);
      (async () => {
        while ((await C.wait(1100)) && playing) {
          const b = firstBox(wl);
          if (b) rise(run, b.el, S.note, PLAYER_AT - col(18), 22 - BACK, { up: 20, ms: NOTE_MS, dx: -4 - Math.random() * 8, cls: "tune" });
        }
      })();
    }
    const spots = [G.vine + 34, G.vine - 34, G.vine - 80].map((v) => onLeg(L, x(v))), faces = [-1, 1, 1];
    await $(Promise.all(M.map(async (a, i) => {
      await $(C.wait(i * 900));
      await $(C.drop(a, L, Math.max(L.x0, spots[i] - 110), 1));
      await $(C.walk(a, L, spots[i]));
      C.pose(a, F.STAND, faces[i]);
      return true;
    })).then((r) => r.every(Boolean)));
    for (const a of M) { // talk: one after another, a small nod; the glass stays at the waist
      await $(C.wait(300));
      C.pose(a, F.DIP);
      await $(C.wait(350));
      C.pose(a, F.STAND);
    }
    await $(C.wait(700));
    if (p.omen) await $(sign(C, M, p.omen));
    await $(C.wait(900));
    await $(Promise.all(M.map(async (a, i) => {
      await $(C.wait(i * 600));
      await $(C.walk(a, L, L.x1));
      if (L2) {
        await $(C.jump(a, L2.x0, L2.y, 30 + Math.abs(L2.x0 - a.x) * 0.15));
        C.land(a, L2);
        await $(C.walk(a, L2, L2.x1));
      }
      return C.exit(a, 1);
    })).then((r) => r.every(Boolean)));
    playing = false;
    if (fiddler) await $(C.wait(NOTE_MS)); // his last note goes before he does
    if (fiddler) await $(C.move(fiddler.el, [{ ...C.at(fiddler, fiddler.x, fiddler.y), opacity: 1 }, { ...C.at(fiddler, fiddler.x, fiddler.y), opacity: 0 }], 900));
  });
  await run.sleep(1500);
}

// ---- the rest of the day: the vineyard empty, the pruned vine
async function resting(run, ctx, p) {
  vineyardOn(run, p);
  await run.sleep(9000);
}
const PLAY = { pruning, cellar, resting };

async function trifun(run, ctx) {
  run.trifun = run.trifun || {};
  const p = plan(ctx), W = run.trifun;
  if (p.scene !== "cellar" && propLive(W.wall, true)) { DECOR.retire(W.wall); W.wall = null; }
  await PLAY[p.scene](run, ctx, p);
}

defineSeason({
  id: "sveti-trifun-rs",
  name: "Sveti Trifun",
  since: "0.3.4",
  aka: ["Свети Трифун", "Trifundan", "Трифундан"],
  cultures: ["serbia"],
  date: DATE.fixed(2, 14),
  region: "Wine-growing districts",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: trifun,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the grower with shears", select: '[data-sf-actor="pruner"]' },
    decor: { name: "the vineyard", id: "vineyard", min: 1 },
  },
  internals: { ART, ST_PAL, PEOPLE, GROWER, VINE, SMALL, LOAF, CLOTH, GLASS, HELD, JUG, TIPPED, STREAM, CLAY_JUG, F, PRUNED, WINED, MIN_W, LONE_W, INSET, PAD, plan, sceneOf, omenOf, dataOf, geo, boxWidth, farRow, nearRow, CLEAR, sprites },
});
} // end of the show's own code
}
