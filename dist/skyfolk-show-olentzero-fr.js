// Skyfolk 0.3.3, show file "olentzero-fr": built from src/seasons/olentzero-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "olentzero-fr";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, WILD, better, blankFirst, boxesOf, cardLeg, cardPass, castPass, cell, defineSeason, diaryMark, diaryOf, fadeIn, fr, frameEl, frameHtml, grid, inkCost, lampsLit, lazyArt, legDir, legHop, line, onLeg, out, pen, propLive, puff, px, quietX, rise, routeStepIn, routeVia, setFrame, snowTop, spotNeed, sweat, wearFrame, windOf } = K;
{ // the show's own code
// olentzero-fr: Olentzero in the French Basque Country, 24 Dec (23 Dec: smoke from a charcoal stack high on the mountain while children stuff a straw figure and set a big beret on it; 24 Dec by day: four children carry the figure on a litter from door to door, a bigger one knocks, a householder puts something in the basket; at dusk the round goes on with a hand lamp and a stout man with a sack starts down the mountain path; at night he walks between the sleeping houses; small hours and dawn: the mountain and one thread of smoke)
//
// What the research entry "olentzero" records: a charcoal burner who comes
// down from the mountain on the night of 24 December, stout, in dark working
// clothes and a big beret, a pipe in his mouth, marked with soot, a sack on
// his back; a figure of him made of straw and rags carried on shoulders from
// house to house, sung at each door, for money or food for the Christmas meal;
// four children carrying it like a bed and a bigger one knocking, with laurel
// leaves and a hand lamp (one account). The show's own: the lead day, the
// basket, the cat, the sleeping houses, the hours and every weather. The soot is
// smudges on an ordinary face, the pipe is never lit, there is no fire near
// him or his figure, and nothing of the news he brings is drawn.
//
// plan() picks the scene per part and time of day:
//   smoke  the mountain with the charcoal stack, and a cat (small hours, dawn, the night of the 23rd);
//   stuff  23 Dec by day: two children stuff the figure and set the beret on it;
//   round  24 Dec, morning and afternoon: the litter goes to a door;
//   lamp   24 Dec, dusk: the round with a hand lamp, the man on the mountain path;
//   comes  24 Dec, night: he walks between the sleeping houses.

// ---- art
const OZ_PAL = {
  ...PAL,
  C: "#3b4258", c: "#262b3b", // his old coat and its shade
  B: "#1d2233", // the beret
  P: "#4a3b32", // trousers
  J: "#8a7658", j: "#62533c", // the sack and its folds
  K: "#15151a", // charcoal
  M: "#8b7d76", // a smudge of soot
  Z: "#d9907a", // a ruddy cheek
  y: "#e8c24a", Y: "#b8902a", // straw and its shade
  h: "#d8bd8c", H: "#b79a68", // the figure's sackcloth face
  W: "#a6784a", X: "#7a5330", // the litter's wood
  G: "#4f7a44", // laurel
  t: "#cfc4ae", T: "#a99d86", // canvas sheet
  F: "#f3eee2", f: "#d5cdbb", // whitewash
  R: "#a65f45", V: "#84472f", // roof tiles
  D: "#5f4129", U: "#47301d", // timber
  S: "#8f9096", N: "#6d6e75", // stone
  Q: "#ffb347", // lamplight
  g: "#9fb3bf", // a window pane by day
  E: "#c9702f", // a note of the song
  A: "#cfd2d8", // ash, smoke
  m: "#5f7360", I: "#4a5c4d", q: "#788b72", // the mountain
  p: "#cbb68c", // the path
  O: "#2a2320", // a dark inside
};

// Olentzero, 20 x 25, facing right: a sack of charcoal on his back, a big head
// under a big beret, an unlit pipe, a wide old coat over a stout belly.
// Frames: walk 0-3, jump 4, slip 5, stand 6.
const LEGS = [
  ["...PP.....PP...", "..PP.......PP..", ".aaa.......aaaa"], [".....PPPP......", ".....PP.PP.....", ".....aaa.aaa..."],
  ["....PP...PP....", "...PP.....PP...", "..aaa.....aaaa."], [".....PPPP......", "......PPPP.....", "......aaaaa...."],
  ["..PP.......PP..", ".aaa.......aaa.", "..............."], ["PP...........PP", "aaa.........aaa", "..............."],
  [".....PP..PP....", ".....PP..PP....", ".....aaa.aaa..."],
];
function olenFrame(legs, arm, low) {
  const g = grid(20, 25), [P, H, V] = pen(g);
  // the sack: tied at the neck, black lumps showing
  P(3, 6, "K"); H(2, 4, 7, "K"); H(2, 5, 8, "J"); H(3, 4, 9, "j");
  H(1, 6, 10, "J"); for (let y = 11; y <= 17; y++) H(0, 7, y, "J"); H(1, 6, 18, "J");
  V(2, 12, 16, "j"); P(4, 14, "j"); P(1, 15, "K");
  // the coat, wide at the belly
  H(8, 13, 12, "C"); H(7, 14, 13, "C");
  for (let y = 14; y <= 19; y++) H(6, y >= 15 && y <= 18 ? 16 : 15, y, "C");
  H(6, 15, 20, "c"); V(6, 14, 19, "c"); H(10, 11, 16, "c"); P(12, 18, "K"); P(8, 19, "M");
  // the rope of the sack over the shoulder
  P(7, 11, "a"); P(8, 12, "a"); P(9, 13, "a"); P(10, 14, "a");
  // the head: big, hair at the back, one eye, a nose, the pipe
  for (let y = 5; y <= 11; y++) H(8, 15, y, "s");
  V(7, 5, 9, "a"); V(8, 5, 8, "a"); P(9, 5, "a"); P(9, 7, "Z"); H(9, 14, 11, "s");
  P(13, 7, "k"); H(12, 13, 6, "a"); P(16, 8, "s");
  P(12, 9, "Z"); P(11, 9, "M"); P(11, 8, "M"); P(14, 5, "M");
  P(14, 10, "a"); P(15, 10, "a"); P(16, 10, "a"); H(17, 18, 10, "b"); H(17, 18, 9, "b"); P(17, 9, "X");
  // the beret, pulled low in wind
  const b = low ? 1 : 0;
  H(9, 14, 1 + b, "B"); H(7, 16, 2 + b, "B"); H(5, 17, 3 + b, "B"); H(6, 17, 4 + b, "B"); P(11, 0 + b, "B");
  // the near arm and its sooty hand
  if (arm === "up") { P(12, 14, "c"); P(14, 13, "c"); P(15, 12, "c"); P(13, 14, "c"); P(16, 11, "s"); }
  else { V(11, 14, 17, "c"); V(12, 14, 17, "c"); P(11, 18, "s"); P(12, 18, "M"); }
  LEGS[legs].forEach((row, i) => [...row].forEach((ch, x) => { if (ch !== ".") P(x + 3, 21 + i, ch); }));
  return out(g);
}
const olen = (low) => [...[0, 1, 2, 3, 4].map((l) => olenFrame(l, "down", low)), olenFrame(5, "up", low), olenFrame(6, "down", low)];

// Him far off on the mountain path, 11 x 14: the same beret, pipe, sack and
// coat. Two steps each: 0 as he is, 2 the beret pulled low in wind, 4 snow on
// the beret and the sack.
const FAR_WALK = [["....PPPP...", "...PP..PP..", "...PP...PP.", "..aaa...aaa"], ["....PPPP...", "....PPPP...", ".....PP....", "....aaaa..."]];
const FAR_TOP = [
  ["....BBB....", "..BBBBBBB..", "...asss....", "...asksbb..", "JJJ.sss....", "JJJJCCCC..."],
  ["...........", "....BBB....", "..BBBBBBB..", "...asksbb..", "JJJ.sss....", "JJJJCCCC..."],
  ["....nnn....", "..nnBBBnn..", "...asss....", "...asksbb..", "nnn.sss....", "JJJnCCCC..."],
];
const FAR = FAR_TOP.flatMap((top) => FAR_WALK.map((legs) => [...top, "JjJJCCCCC..", "JJJJCCCCCs.", "JjJ.CCCCC..", ".JJ.cccc...", ...legs]));
const farLook = (P) => (P.snow ? 4 : P.low ? 2 : 0);

// A child, 12 wide, facing right. Frames: walk 0-3, jump 4, slip 5, stand 6,
// knock 7, sing 8, stuff 9 (both arms out), up 10 (an arm raised), cheer 11.
const KLEGS = [
  ["...PP..PP...", "..PP....PP..", ".aaa....aaa."], ["....PPPP....", "....PP.PP...", "....aaaaaa.."], ["...PP..PP...", "...PP...PP..", "..aaa...aaa."], ["....PPPP....", ".....PPPP...", ".....aaaaa.."],
  ["..PP....PP..", ".aaa....aaa.", "............"], ["PP........PP", "aaa......aaa", "............"], ["....PP.PP...", "....PP.PP...", "....aaaaaaa."],
];
const KARMS = {
  down: [["c", 5, 9], ["c", 5, 10], ["s", 5, 11]], knock: [["c", 7, 8], ["c", 8, 8], ["c", 9, 7], ["s", 10, 7], ["s", 11, 7]],
  stuff: [["c", 7, 9], ["c", 8, 9], ["c", 9, 10], ["s", 10, 10], ["y", 11, 10], ["y", 11, 9], ["Y", 10, 11]],
  up: [["c", 9, 7], ["c", 10, 6], ["c", 10, 5], ["c", 10, 4], ["c", 10, 3], ["s", 10, 2]], cheer: [["c", 8, 7], ["c", 9, 6], ["s", 10, 5], ["c", 3, 8], ["c", 2, 7], ["s", 1, 6]],
};
function kidFrame(k, legs, arm, mouth, basket) {
  const g = grid(k.big ? 14 : 12, k.big ? 19 : 17), [P, H, V] = pen(g), e = k.big ? 2 : 0;
  H(3, 8, 0, k.A); H(2, 8, 1, k.A);
  for (let y = 2; y <= 6; y++) H(4, 8, y, "s");
  V(2, 2, 5, k.A); V(3, 2, 6, k.A); P(4, 2, k.A);
  if (k.long) V(2, 6, 8, k.A);
  P(7, 4, "k"); P(9, 4, "s"); P(6, 5, "Z"); if (mouth) P(8, 6, "k");
  H(3, 8, 7, k.S);
  for (let y = 8; y <= 12 + e; y++) H(3, 8, y, k.C);
  V(3, 8, 12 + e, k.D);
  for (const [c, x, y] of KARMS[arm]) P(x, y, c === "c" ? k.D : c);
  KLEGS[legs].forEach((row, i) => [...row].forEach((ch, x) => { if (ch !== ".") P(x, 13 + e + i, ch); }));
  if (basket) { // on the forearm, out in front
    H(8, 12, 11, "X"); P(8, 10, "X"); P(9, 9, "X"); P(10, 8, "X"); P(11, 9, "X"); P(12, 10, "X");
    H(8, 12, 12, "W"); H(8, 12, 13, "X"); H(9, 11, 14, "W");
  }
  return out(g);
}
const kidSheet = (k, basket) => [
  ...[0, 1, 2, 3, 4].map((l) => kidFrame(k, l, "down", false, basket)), kidFrame(k, 5, "cheer", false, basket), kidFrame(k, 6, "down", false, basket),
  kidFrame(k, 6, "knock", false, basket), kidFrame(k, 6, "down", true, basket), kidFrame(k, 6, "stuff", false, basket), kidFrame(k, 6, "up", false, basket), kidFrame(k, 6, "cheer", true, basket),
];
const KF = { stand: 6, knock: 7, sing: 8, stuff: 9, up: 10, cheer: 11 };
const KIDS = {
  knocker: { A: "a", S: "y", C: "J", D: "j", big: true },
  k1: { A: "a", S: "r", C: "u", D: "c" },
  k2: { A: "X", S: "v", C: "Y", D: "D" },
};
// The four bearers, two behind and two near: hair and coat.
const BEARERS = [{ A: "X", C: "c", D: "K" }, { A: "a", C: "j", D: "a" }, { A: "a", C: "u", D: "c", long: true }, { A: "k", C: "J", D: "j" }];

// The straw figure of him, sitting, drawn at (ox, oy) on a grid: 20 wide, 17
// tall. stage 0: half stuffed, slack; 1: stuffed, bare head; 2: with the big
// beret and the pipe. Straw at the neck, the cuffs and the ankles, a
// sackcloth face with a stitched cross of an eye: a dummy, not a man.
function figure(g, ox, oy, stage) {
  const [P0, H0, V0] = pen(g), P = (x, y, c) => P0(ox + x, oy + y, c), H = (a, b, y, c) => H0(ox + a, ox + b, oy + y, c);
  const full = stage > 0;
  // the coat, patched
  H(6, 11, 8, "C"); for (let y = 9; y <= 14; y++) H(full ? 4 : 6, full ? 13 : 11, y, "C");
  H(5, 12, 14, "c"); H(6, 7, 11, "J"); H(6, 7, 12, "J"); H(10, 11, 10, "j"); P(9, 9, "a"); P(9, 11, "a"); P(9, 13, "a");
  // the legs out in front, straw at the ankles
  H(10, 15, 15, "P"); H(10, 15, 16, "P");
  if (full) { P(16, 14, "y"); P(16, 15, "y"); P(17, 15, "y"); P(16, 16, "Y"); P(17, 16, "y"); H(17, 18, 16, "a"); P(18, 15, "a"); }
  // the arm, a tuft of straw for a hand
  H(11, 14, 11, "c"); P(15, 10, "y"); P(15, 11, "y"); P(16, 11, "Y"); P(16, 12, "y"); P(15, 12, "Y");
  P(3, 13, "y"); P(2, 14, "Y"); P(3, 12, "y");
  // straw at the neck, out of the cuffs and the hem; a cord round the middle
  H(5, 12, 8, "y"); P(4, 9, "y"); P(3, 8, "Y"); P(13, 9, "y"); P(14, 8, "y"); P(13, 7, "Y"); P(6, 9, "Y"); P(9, 9, "Y"); P(11, 9, "y");
  P(17, 9, "y"); P(17, 11, "y"); P(18, 12, "Y"); P(14, 12, "y"); P(16, 10, "y"); P(2, 12, "y"); P(2, 15, "y"); P(4, 15, "Y");
  P(5, 15, "y"); P(8, 15, "y"); P(9, 15, "Y");
  H(full ? 5 : 6, full ? 12 : 11, 12, "p");
  // the face
  for (let y = 3; y <= 7; y++) H(6, 11, y, full ? "h" : "H");
  V0(ox + 6, oy + 3, oy + 7, "H"); P(9, 4, "k"); P(10, 5, "k"); P(10, 4, "H"); P(9, 5, "H"); P(9, 7, "a"); P(10, 7, "a"); P(8, 6, "M"); P(7, 6, "M");
  if (stage < 2) { P(7, 2, "y"); P(8, 1, "y"); P(9, 2, "Y"); P(10, 1, "y"); P(6, 2, "Y"); }
  else {
    H(6, 11, 0, "B"); H(4, 13, 1, "B"); H(3, 14, 2, "B"); P(9, -1, "B");
    P(5, 3, "y"); P(5, 4, "Y");
    P(11, 7, "a"); P(12, 7, "a"); H(13, 14, 7, "b"); H(13, 14, 6, "b");
  }
}
// The litter's box and poles, its laurel, the hand lamp at its front.
function litterBox(g, ox, oy) {
  const [P, H] = pen(g);
  H(ox, ox + 21, oy, "W"); for (let y = 1; y <= 3; y++) H(ox, ox + 21, oy + y, "X");
  H(ox + 1, ox + 20, oy + 2, "W");
  for (const x of [2, 7, 13, 18]) { P(ox + x, oy + 1, "G"); P(ox + x + 1, oy + 2, "G"); P(ox + x + 2, oy + 1, "G"); }
}
// The round: the litter on four children's shoulders with the figure on it,
// 46 x 36. Frames: walk 0-3, jump 4, slip 5, stand 6, sing 7.
const GAIT = [
  [["P", 1, 0], ["P", 6, 0], ["a", 0, 1], ["a", 6, 1]], [["P", 3, 0], ["P", 4, 0], ["a", 3, 1], ["a", 4, 1]],
  [["P", 2, 0], ["P", 5, 0], ["a", 1, 1], ["a", 5, 1]], [["P", 3, 0], ["P", 5, 0], ["a", 3, 1], ["a", 5, 1]],
];
function bearer(g, x, y, k, step, mouth) {
  const [P, H, V] = pen(g);
  H(x + 2, x + 6, y, k.A); H(x + 1, x + 6, y + 1, k.A);
  for (let r = 2; r <= 5; r++) H(x + 3, x + 6, y + r, "s");
  V(x + 1, y + 2, y + 4, k.A); V(x + 2, y + 2, y + 5, k.A);
  if (k.long) V(x + 1, y + 5, y + 7, k.A);
  P(x + 5, y + 3, "k"); P(x + 7, y + 3, "s"); P(x + 4, y + 4, "Z"); if (mouth) P(x + 6, y + 5, "k");
  for (let r = 6; r <= 12; r++) H(x + 2, x + 6, y + r, k.C);
  V(x + 2, y + 6, y + 12, k.D); P(x + 6, y + 8, "s"); P(x + 5, y + 8, k.D); P(x + 5, y + 9, k.D);
  for (const [c, dx, dy] of GAIT[step]) { if (c === "P") { V(x + dx, y + 13, y + 14, "P"); P(x + dx + 1, y + 13, "P"); } else H(x + dx, x + dx + 1, y + 14 + dy, "a"); }
}
// Where each bearer stands, art px: the two behind, then the two near.
const BEARER_AT = [[6, 21], [37, 21], [1, 22], [33, 22]];
function litterFrame(step, o = {}) {
  const g = grid(46, 38), [P, H, V] = pen(g), top = 22;
  const carry = (i, s) => bearer(g, ...BEARER_AT[i], BEARERS[i], s % 4, o.mouth);
  carry(0, step + 1); carry(1, step + 3);
  litterBox(g, 11, top + 3);
  figure(g, 12, top - 14, 2);
  H(3, 43, top + 7, "X"); H(3, 43, top + 6, "W"); // the near pole, on their shoulders
  carry(2, step); carry(3, step + 2);
  H(3, 9, top + 7, "X"); H(3, 9, top + 6, "W"); H(35, 43, top + 7, "X"); H(35, 43, top + 6, "W");
  if (o.lamp) { // the hand lamp, hung under the front of the near pole
    P(29, top + 8, "k"); H(28, 30, top + 9, "k"); for (let y = 10; y <= 12; y++) H(28, 30, top + y, "Q"); P(29, top + 11, "n"); H(28, 30, top + 13, "k");
  }
  if (o.sheet) { // a canvas sheet on two sticks over the figure
    V(12, 8, top + 2, "D"); V(33, 8, top + 2, "D");
    H(14, 31, 5, "t"); H(11, 34, 6, "t"); H(10, 35, 7, "t"); H(10, 35, 8, "T"); for (let x = 11; x <= 35; x += 4) P(x, 9, "T");
  }
  return out(g);
}
const litterSheet = (o) => [...[0, 1, 2, 3, 0, 1, 1].map((s) => litterFrame(s, o)), litterFrame(1, { ...o, mouth: true })];
const LF = { stand: 6, sing: 7 };

// The figure being made, 26 x 26, resting on its litter on the ground. Frames:
// 0-2 the stages, 3-5 the same under the sheet.
function makingFrame(stage, sheet) {
  const g = grid(26, 26), [P, H, V] = pen(g);
  figure(g, 3, 5, stage);
  litterBox(g, 2, 22);
  P(1, 25, "y"); P(0, 24, "y"); P(24, 25, "y"); P(25, 24, "Y");
  if (sheet) { V(1, 3, 22, "D"); V(24, 3, 22, "D"); H(4, 21, 0, "t"); H(1, 24, 1, "t"); H(0, 25, 2, "t"); H(0, 25, 3, "T"); }
  return out(g);
}
const BERET = [["..BBBBBB..", "BBBBBBBBBB", "BBBBBBBBBB"]];
const STRAW = [["....y.....", ".y..y..Y..", "..yyyyyy.y", "yyYyyyYyyy", "YyyyYyyyyY"]];
const BREAD = [[".WWW.", "WyWyW", "XXXXX"]];
const COIN = [["yy", "yy"]];
const NOTE = [["..EEEEEE", "..EEEEEE", "..E....E", "..E....E", "..E....E", ".EE...EE", "EEE..EEE", "EE...EE."]];
const PUFFS = [[".AA..", "AAAA.", "AAAA.", ".AA..", "....."], [".AA..", "AAAA.", "AAAAA", ".AAA.", "..A.."]];

// A house of the village, 40 x 38: a tiled roof, a whitewashed wall with
// timber, the door on the left. Frames: 0 shut, a window lit; 1 shut, dark
// (asleep); 2 open with the householder; 3 the householder's hand out. 4-7
// the same with snow on the roof, 8-15 all of them with the window unlit, by
// day.
function houseFrame(f, snow, day) {
  const g = grid(40, 38), [P, H, V] = pen(g);
  V(31, 2, 7, "N"); V(32, 2, 7, "S"); H(30, 33, 1, "S");
  for (let y = 4; y <= 12; y++) { const w = Math.min(19, 4 + (y - 4) * 2); H(19 - w, 20 + w, y, y % 2 ? "R" : "V"); }
  for (let y = 13; y <= 35; y++) H(2, 37, y, "F");
  H(2, 37, 13, "D"); V(2, 13, 35, "D"); V(37, 13, 35, "D"); V(21, 14, 35, "U"); H(22, 36, 16, "D");
  H(1, 38, 36, "S"); H(1, 38, 37, "N");
  // the window
  H(24, 34, 19, "D"); for (let y = 20; y <= 27; y++) H(25, 33, y, f === 1 ? "O" : day ? "g" : "Q"); V(29, 20, 27, "D"); H(25, 33, 23, "D"); H(24, 34, 28, "D"); V(24, 19, 28, "D"); V(34, 19, 28, "D");
  // the door
  H(5, 18, 14, "D"); V(5, 14, 35, "D"); V(18, 14, 35, "D");
  if (f < 2) { for (let y = 15; y <= 35; y++) H(6, 17, y, "X"); V(9, 15, 35, "U"); V(13, 15, 35, "U"); P(15, 26, "y"); }
  else {
    for (let y = 15; y <= 35; y++) H(6, 17, y, "O");
    V(16, 15, 35, "X"); V(17, 15, 35, "X");
    H(9, 13, 17, "a"); H(8, 14, 18, "a"); for (let y = 19; y <= 23; y++) H(9, 13, y, "s"); V(14, 19, 22, "a"); P(9, 21, "k"); P(11, 23, "Z");
    for (let y = 24; y <= 31; y++) H(8, 14, y, "j"); for (let y = 27; y <= 33; y++) H(9, 13, y, "F"); H(9, 13, 34, "P"); H(9, 13, 35, "a");
    if (f === 3) { H(4, 8, 26, "J"); H(3, 6, 27, "J"); P(1, 27, "s"); P(2, 27, "s"); P(1, 28, "s"); }
    else { V(8, 25, 29, "J"); P(8, 30, "s"); }
  }
  if (snow) { H(30, 33, 0, "n"); for (let y = 4; y <= 12; y++) { const w = Math.min(19, 4 + (y - 4) * 2); P(19 - w, y - 1, "n"); P(19 - w + 1, y - 1, "n"); P(20 + w, y - 1, "n"); P(20 + w - 1, y - 1, "n"); } H(15, 24, 3, "n"); }
  return out(g);
}
const HOUSE = [0, 1].flatMap((day) => [0, 1].flatMap((snow) => [0, 1, 2, 3].map((f) => houseFrame(f, snow, day))));
const houseLook = (P) => (P.snow ? 4 : 0) + (P.lamp ? 0 : 8);

// The mountain, 68 x 42: two shoulders and a summit, a charcoal burner's stack
// (an earth-covered heap, smoke from its top) on the left one, and the path
// down from beside it. Frames: 0, 1 with snow on the heights.
const PATH = [[24, 21], [35, 24], [42, 26], [31, 30], [25, 32], [38, 35], [49, 37], [55, 40]];
function mountainFrame(snow) {
  const g = grid(68, 42), [P, H, V] = pen(g);
  const ridge = [[0, 41], [7, 31], [12, 22], [24, 22], [30, 17], [38, 7], [41, 9], [47, 16], [52, 19], [60, 29], [67, 41]];
  const topAt = (x) => { for (let i = 1; i < ridge.length; i++) if (x <= ridge[i][0]) { const [a, b] = [ridge[i - 1], ridge[i]]; return Math.round(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])); } return 41; };
  for (let x = 0; x < 68; x++) {
    const t = topAt(x);
    V(x, t, 41, "m"); P(x, t, "q");
    if (x > 39) V(x, Math.max(t + 1, Math.round(7 + (x - 38) * 1.5)), 41, "I");
    if (snow) V(x, t, Math.min(41, t + (t < 18 ? 3 : 1) + (x % 3 === 0 ? 1 : 0)), "n");
  }
  for (const [x, y] of [[7, 37], [13, 33], [18, 28], [20, 37], [45, 23], [53, 31], [60, 36], [33, 20], [44, 38]]) { P(x, y, "I"); H(x - 1, x + 1, y + 1, "I"); P(x, y + 2, "a"); }
  for (let i = 1; i < PATH.length; i++) { const [a, b] = [PATH[i - 1], PATH[i]]; line(g, a[0], a[1], b[0], b[1], "p"); line(g, a[0], a[1] + 1, b[0], b[1] + 1, "p"); }
  // the stack on its level ground
  H(12, 24, 21, "X"); H(14, 22, 20, "a"); H(14, 22, 19, "D"); H(15, 21, 18, "D"); H(16, 20, 17, "a"); H(17, 19, 16, "D");
  H(15, 17, 19, "X"); H(19, 20, 18, "X"); P(18, 15, "K");
  if (snow) { H(12, 13, 21, "n"); H(23, 24, 21, "n"); }
  return out(g);
}
const MOUNTAIN = [mountainFrame(false), mountainFrame(true)];
const SMOKE_AT = [18, 14]; // art px of the stack's top

// The cat, 14 x 9, facing right: walk 0-3, jump 4, slip 5, sit 6.
function catFrame(legs, sit) {
  const g = grid(14, 10), [P, H, V] = pen(g);
  if (sit) { H(4, 9, 5, "N"); H(4, 9, 6, "N"); H(3, 9, 7, "N"); H(3, 9, 8, "N"); H(2, 9, 9, "N"); H(8, 11, 2, "N"); H(8, 11, 3, "N"); H(8, 11, 4, "N"); P(8, 1, "N"); P(11, 1, "N"); P(10, 3, "y"); V(1, 7, 9, "N"); P(0, 6, "N"); return out(g); }
  H(3, 10, 5, "N"); H(2, 10, 6, "N"); H(3, 9, 7, "N"); V(1, 2, 5, "N"); P(0, 2, "N"); P(2, 5, "N");
  H(10, 13, 3, "N"); H(10, 13, 4, "N"); P(10, 2, "N"); P(12, 2, "N"); P(12, 3, "y");
  [[3, 9], [4, 10], [3, 9], [5, 8], [2, 11], [1, 12]][legs].forEach((x) => V(x, 8, 9, "N"));
  return out(g);
}
const CAT = [...[0, 1, 2, 3, 4, 5].map((l) => catFrame(l, false)), catFrame(0, true)];

const art = (frames, o) => ({ frames, pal: OZ_PAL, ...o });
const snowOn = (frames, maxRow = 2) => art(snowTop(frames, { rel: true, maxRow }), { ring: false });
const OLEN = olen(false), OLEN_LOW = olen(true);
const BODY = { knocker: kidSheet(KIDS.knocker, true), k1: kidSheet(KIDS.k1, false), k2: kidSheet(KIDS.k2, false) };
const LITTER = litterSheet({}), MAKING = [false, true].flatMap((sheet) => [0, 1, 2].map((s) => makingFrame(s, sheet)));
// Snow on the figure and on the heads of the four who carry it.
const LITTER_SNOW = snowTop(LITTER, { maxRow: 24, skip: "yY" });
const ART = {
  olen: art(OLEN), olenLow: art(OLEN_LOW), olenSnow: snowOn(OLEN, 3),
  far: art(FAR),
  knocker: art(BODY.knocker), k1: art(BODY.k1), k2: art(BODY.k2),
  knockerSnow: snowOn(BODY.knocker), k1Snow: snowOn(BODY.k1), k2Snow: snowOn(BODY.k2),
  litter: art(LITTER), litterLamp: art(litterSheet({ lamp: true })), litterSheet: art(litterSheet({ sheet: true })), litterSheetLamp: art(litterSheet({ sheet: true, lamp: true })),
  litterSnow: art(LITTER_SNOW, { ring: false }),
  making: art(MAKING), beret: art(BERET), straw: art(STRAW),
  bread: art(BREAD), coin: art(COIN), note: art(NOTE, { ring: false }), smoke: art(PUFFS, { ring: false }),
  house: art(HOUSE), mountain: art(MOUNTAIN), cat: art(CAT),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["smoke", "stuff", "round", "lamp", "comes"];
const BY_CELL = {
  lead: ["smoke", "smoke", "stuff", "stuff", "stuff", "smoke"],
  day: ["smoke", "smoke", "round", "round", "lamp", "comes"],
};
const sceneOf = (ctx) => (BY_CELL[ctx.part] || BY_CELL.day)[cell(ctx)];
// What the weather and the hour change.
function plan(ctx) {
  const f = ctx.family, wind = windOf(ctx);
  return {
    scene: sceneOf(ctx), snow: f === "snow", sheet: f === "rain" || f === "storm", low: wind >= 2, wind,
    lamp: lampsLit(ctx), hurry: WILD(f), fog: f === "fog",
  };
}

// ---- standing things on the cards
// How bad a place card c is for decoration d, where it would end up on it →
// { fits (side px left and right of it are on the card), rank (smaller is
// better, in this order): names, icons and controls under it, in steps of a
// twentieth of it; a card low on the screen; the same under the figures
// beside it; all that is drawn under it, graphs and pictures too }.
function coverOn(c, d, side = [0, 0]) {
  const up = d.h - d.sink, lo = c.left + d.inset, hi = c.left + c.width - d.inset - d.w, { x } = quietX(c, d.zone === "top-left" ? lo : hi, d.w, up, lo, hi);
  const words = { top: c.top, free: c.free, room: c.room, ink: Array.isArray(c.ink) ? c.ink.filter((q) => q.k >= 1) : c.ink };
  const share = (from, w) => (w ? Math.round((20 * inkCost(words, from, w, up)) / (w * up)) : 0);
  return {
    fits: x - side[0] >= c.left && x + d.w + side[1] <= c.left + c.width,
    rank: [share(x, d.w), c.top < innerHeight * 0.75 ? 0 : 1, share(x - side[0], side[0]) + share(x + d.w, side[1]), inkCost(c, x, d.w, up)],
  };
}
// One picture on one card, the card kept while it lasts. o: zone, inset,
// minW (card width), room (px above the card), side ([left, right]: px the
// figures of its scene need beside it), drawn(box). Another of ours keeps to
// another card where it can.
function stand(run, id, sp, o = {}) {
  const kept = run.ozCards || (run.ozCards = {}), all = run.ozStood || (run.ozStood = {});
  if (propLive(all[id])) return all[id];
  const d = run.decorate({
    id, zone: o.zone || "top-right", w: sp.w, h: sp.h, inset: o.inset != null ? o.inset : 8, sink: 2, data: { f: 0, ...o.data },
    pick: (cards, d2) => {
      const need = Math.max(sp.w + (o.pad != null ? o.pad : 16), o.minW || 0), up = o.room || sp.h - 2;
      const fits = (c) => c.width >= need && (c.room == null || c.room >= up);
      let c = cards.find((k) => k.el === kept[id] && fits(k));
      if (!c) {
        // one that none of ours stands on, with room for the scene, where
        // there is one; of those the least bad place (#81)
        const taken = Object.keys(kept).filter((k) => k !== id).map((k) => kept[k]), spot = spotNeed(d2);
        const prefer = (list, ok) => { const l = list.filter(ok); return l.length ? l : list; };
        const at = new Map(cards.filter(fits).map((k) => [k, coverOn(k, d2, o.side)]));
        const list = prefer(prefer([...at.keys()], (k) => !taken.includes(k.el)), (k) => at.get(k).fits);
        c = blankFirst(list.sort((a, b) => at.get(a).rank.reduce((r, v, i) => r || v - at.get(b).rank[i], 0) || a.top - b.top), spot)[0];
      }
      if (c) kept[id] = c.el;
      return c ? [c] : [];
    },
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: "data-spot" });
      if (o.drawn) o.drawn(box);
    },
    grow: fadeIn,
  });
  all[id] = d;
  return d;
}
const boxOf = (d) => (d && !d.dead ? boxesOf(d)[0] || null : null);
function setSpot(d, sp, f) {
  if (!d || d.dead) return;
  d.data.f = f;
  const box = boxOf(d);
  if (box) setFrame(box.el.querySelector("[data-spot]"), sp, f);
}

// The mountain's smoke: three slow puffs from the stack, leaning with the wind.
function smokeInto(run, host, P) {
  const S = sprites(), lean = [2, 6, 22, 34][P.wind];
  for (let i = 0; i < 3; i++) {
    const el = frameEl(S.smoke, i % 2, SMOKE_AT[0] * 2 - 2, SMOKE_AT[1] * 2 - 4, { attrs: "data-smoke" });
    el.style.opacity = "0";
    host.appendChild(el);
    run.fx(el, [{ transform: "translate(0px,0px) scale(.6)", opacity: 0 }, { transform: `translate(${lean * 0.3}px,-13px) scale(1)`, opacity: 0.95, offset: 0.35 }, { transform: `translate(${lean}px,-34px) scale(1.5)`, opacity: 0 }],
      { duration: 4200, delay: -i * 1400, iterations: Infinity, easing: "linear" });
  }
}
// The mountain on a card, its smoke and, once he has started down, the man at
// his place on the path (data.man: 0 not yet, 1 at its foot; data.P: the
// weather it is drawn for), so a redraw after a scroll keeps him there.
function mountain(run, P) {
  const f = P.snow ? 1 : 0, d = stand(run, "mendi", sprites().mountain, {
    zone: "top-left", inset: 1, pad: 2, data: { f, P },
    drawn: (box) => {
      smokeInto(run, box.el, box.data.P);
      if (box.data.man) box.el.appendChild(farMan(box.data.man, box.data.P));
    },
  });
  if (d && !d.dead && (d.data.f !== f || d.data.P.wind !== P.wind)) { Object.assign(d.data, { f, P }); DECOR.redraw(d); }
  return d;
}
// The mountain for one scene: on its card, or on the screen's bottom edge
// where no card holds it. → { d, host, right (its right edge on the screen's
// bottom, 0 on a card) } or null once the run ended.
async function hill(run, P) {
  const d = mountain(run, P);
  if (!(await boxed(run, d))) return null;
  const box = boxOf(d);
  if (box) { unstage(run, "mendi"); return { d, host: box.el, right: 0 }; }
  const S = sprites(), el = stage(run, "mendi", S.mountain, 8, P.snow ? 1 : 0, (e) => smokeInto(run, e, P));
  return { d: null, host: el, right: 8 + S.mountain.w };
}
// The path by its length: at u (0 the top, 1 the foot) → { x, y (the top left
// of his box, his feet on the path), back (going left) }.
const PATH_AT = PATH.reduce((r, p, i) => [...r, i ? r[i - 1] + Math.hypot(p[0] - PATH[i - 1][0], p[1] - PATH[i - 1][1]) : 0], []);
const PATH_U = PATH_AT.map((v) => v / PATH_AT[PATH_AT.length - 1]);
function pathAt(u) {
  const i = Math.max(1, PATH_U.findIndex((v) => v > u && v > 0)), k = u >= 1 ? PATH.length - 1 : i;
  const a = PATH[k - 1], b = PATH[k], t = Math.min(1, (u - PATH_U[k - 1]) / (PATH_U[k] - PATH_U[k - 1]));
  return { x: (a[0] + (b[0] - a[0]) * t) * 2 - 11, y: (a[1] + (b[1] - a[1]) * t) * 2 - 26, back: b[0] < a[0] };
}
// A sequence of dusk takes him from one of these places to the next: from
// beside the stack to the foot in three, and there he stands until night.
const STOPS = [0.12, 0.42, 0.7, 1];
const nextStop = (u) => STOPS.find((v) => v > u + 0.08) || 1;
function farMan(u, P) {
  const p = pathAt(u);
  return frameEl(sprites().far, farLook(P) + 1, p.x, p.y, { attrs: "data-far-man", flip: p.back });
}
// He walks on down the path, turning with it, from where the date last saw
// him (the diary's down: a halt or a new window never puts him back up) to
// the next stop; the whole path takes ms. Ends early when the mountain is
// redrawn under him or M.stop is set: he stands at the place he had reached.
async function comeDown(run, M, P, ms) {
  M.host.querySelectorAll("[data-far-man]").forEach((e) => e.remove());
  const S = sprites(), D = diaryOf(run, "ozDate", {}), seen = D.st.down, u0 = seen || STOPS[0], u1 = nextStop(u0);
  const keep = (u) => { diaryMark(D, "down", u); if (M.d) M.d.data.man = u; };
  const el = farMan(u0, P), from = pathAt(u0), total = ms * (u1 - u0), f = farLook(P);
  M.host.appendChild(el);
  keep(u0);
  if (!seen) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  if (u0 >= 1) return true; // at the foot already
  const kf = [u0, ...PATH_U.filter((v) => v > u0 && v < u1), u1].map((u) => { const p = pathAt(u); return { transform: `translate(${p.x - from.x}px,${p.y - from.y}px)`, offset: (u - u0) / (u1 - u0) }; });
  const walk = run.fx(el, kf, { duration: total, fill: "forwards", easing: "linear" }), t0 = performance.now();
  for (let i = 1; ; i++) {
    if (!(await run.sleep(160))) return false;
    const u = Math.min(u1, u0 + (performance.now() - t0) / ms);
    if (!el.isConnected) return false;
    keep(u);
    if (u >= u1 || M.stop) break;
    setFrame(el, S.far, f + (i >> 2) % 2);
    el.firstElementChild.style.transform = pathAt(u).back ? "scaleX(-1)" : "";
  }
  walk.cancel();
  el.replaceWith(farMan(D.st.down, P));
  return !M.stop;
}

// Wait until a decoration has its box on a card (or give up; soon, once the
// page was found to have no card at all).
async function boxed(run, d) {
  for (let t = 0, max = run.ozBare ? 100 : 1500; d && !d.dead && !boxOf(d) && t < max; t += 100) if (!(await run.sleep(100))) return false;
  run.ozBare = !boxOf(d) && !(DECOR.forPass(run.owner) || []).length;
  return true;
}
// A picture on the screen's bottom edge, where no card holds it: it stays
// from one sequence to the next until the scene or the screen changes. made:
// what is added to a new one.
function stage(run, id, sp, x, f, made) {
  const all = run.ozStage || (run.ozStage = {}), key = [innerWidth, innerHeight, Math.round(x)].join(), had = all[id];
  if (had && had.key === key && had.el.isConnected) { setFrame(had.el.querySelector("[data-spot]"), sp, f); return had.el; }
  unstage(run, id);
  const el = document.createElement("div");
  el.dataset.sfStageProp = "";
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${innerHeight - sp.h}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = frameHtml(sp, f, 0, 0, { attrs: "data-spot" });
  run.stage.appendChild(el);
  if (made) made(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  all[id] = { el, key };
  return el;
}
function unstage(run, id) {
  const had = (run.ozStage || {})[id];
  if (!had) return;
  delete run.ozStage[id];
  const { el } = had, a = run.dead ? null : run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
  if (a && a.finished) a.finished.then(() => el.remove(), () => el.remove()); else el.remove();
}
// The place of a scene at a standing picture: its card's leg and the
// picture's left edge, or a stage on the bottom edge (o.from: no further left
// than that where the screen allows). → { d, x, L, set(f) }
async function place(run, id, sp, o) {
  const d = stand(run, id, sp, o);
  if (!(await boxed(run, d))) return null;
  const box = boxOf(d);
  if (box) { unstage(run, id); return { d, x: box.x, L: cardLeg(box.card, 1, 4), set: (f) => setSpot(d, sp, f) }; }
  const x = Math.round(Math.min(innerWidth - sp.w - 4, Math.max(innerWidth * 0.62, o.from || 0))), el = stage(run, id, sp, x, o.data.f);
  return { d: null, x, L: null, set: (f) => setFrame(el.querySelector("[data-spot]"), sp, f) };
}

// ---- the figures
const fadeAt = (C, a, o0, o1, ms) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: o0 }, { ...C.at(a, a.x, a.y), opacity: o1 }], ms);
const vanish = (C, a) => fadeAt(C, a, 1, 0, 450);
const KNOCKER = { name: "knocker" }; // data-sf-actor
function kid(run, C, kind, look) {
  const S = sprites(), sp = S[kind];
  return C.actor(sp, kind, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: [-9, -16], strips: { snow: S[`${kind}Snow`] }, glow: 60, mouth: [8, 12] }) });
}
function bearers(run, C, P, look) {
  const S = sprites(), sp = S[P.sheet ? (P.lamp ? "litterSheetLamp" : "litterSheet") : P.lamp ? "litterLamp" : "litter"];
  return C.actor(sp, "litter", { dress: (el) => {
    LOOKS.dress(run, el, look, { strips: P.sheet ? {} : { snow: S.litterSnow }, brow: [30, 46], mouth: [36, 54] });
    if (P.lamp) run.glow(el, 56, 2 * 30, 2 * 34);
  } });
}
function olentzero(run, C, P, look) {
  const S = sprites(), sp = P.low ? S.olenLow : S.olen;
  return C.actor(sp, "olentzero", { dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.olenSnow }, glow: 84, brow: [8, 12], mouth: [16, 22] }) });
}
// A note of the song over a child's head (x, y in the actor's box).
function note(run, a, x, y) {
  return rise(run, a.el, sprites().note, x, y, { up: 14, ms: 1500, dx: (Math.random() - 0.5) * 8 });
}

// ---- the scenes
// The house of the round: the litter and the knocker stand left of it.
const DOOR = { zone: "top-right", minW: 250, room: 78, inset: 14, side: [104, 0] };
// The round at a door: the knocker ahead, the litter behind; knock, the door
// opens, the song, something into the basket, and on their way. right: the
// mountain's right edge on the bottom of the screen, which they keep clear of.
// → false when a halt or the window's end cut it short.
async function round(run, ctx, P, right = 0) {
  const S = sprites(), look = LOOKS.of(ctx), shut = houseLook(P);
  const H = await place(run, "etxe", S.house, { ...DOOR, data: { f: shut }, from: right && right + 160 });
  if (!H) return false;
  H.set(shut);
  const speed = P.hurry ? 78 : 46, kx = H.x, gap = S.knocker.w / 2 + S.litter.w / 2 - 4, lx = kx - gap;
  const y = H.L ? H.L.y : innerHeight - 2, from = H.L ? Math.max(H.L.c.l + S.litter.w / 2 - 6, lx - 130) : Math.min(lx, Math.max(right + S.litter.w / 2, lx - 180));
  try {
    return await castPass(run, { side: 1, legs: H.L ? [H.L] : null, speed, cycle: P.hurry ? 360 : 520 }, async (C) => {
      const lit = bearers(run, C, P, look), kn = kid(run, C, KNOCKER.name, look), g = H.L || { y, x0: from, x1: innerWidth };
      kn.stand = KF.stand; lit.stand = LF.stand;
      await Promise.all([routeStepIn({ C }, lit, from, 1, 500, y, LF.stand), routeStepIn({ C }, kn, from + gap, 1, 500, y, KF.stand)]);
      await $(Promise.all([C.walk(lit, g, lx), C.walk(kn, g, kx)]).then((r) => r.every(Boolean)));
      C.pose(lit, LF.stand, 1); C.pose(kn, KF.stand, 1);
      await $(C.wait(250));
      for (let i = 0; i < 2; i++) { C.pose(kn, KF.knock, 1); await $(C.wait(260)); C.pose(kn, KF.stand, 1); await $(C.wait(200)); }
      await $(C.wait(P.hurry ? 100 : 500));
      H.set(shut + 2);
      const beats = P.hurry ? 4 : 9;
      for (let i = 0; i < beats; i++) {
        C.pose(kn, i % 2 ? KF.stand : KF.sing, 1); C.pose(lit, i % 2 ? LF.sing : LF.stand, 1);
        if (i % 3 !== 2) { if (i % 2 && !P.sheet) note(run, lit, (i >> 1) % 2 ? 76 : 12, 42); else note(run, kn, 14, 0); }
        await $(C.wait(360));
      }
      C.pose(kn, KF.stand, 1); C.pose(lit, LF.stand, 1);
      H.set(shut + 3);
      await $(C.wait(400));
      // from the householder's hand into the basket
      const gift = (run.ozGift = (run.ozGift || 0) + 1) % 2 ? S.bread : S.coin;
      const hand = { x: H.x + 4, y: y - 22 }, basket = { x: kx + 7, y: y - 12 };
      await $(C.toss(gift, 0, hand, basket, 12, 650, { attrs: "data-sf-gift" }));
      wearFrame(kn.el, gift, gift === S.coin ? 20 : 16, 19, "food", 0);
      H.set(shut + 2);
      C.pose(kn, KF.cheer, 1); C.pose(lit, LF.sing, 1);
      await $(C.wait(P.hurry ? 300 : 800));
      C.pose(kn, KF.stand, 1); C.pose(lit, LF.stand, 1);
      H.set(shut);
      await $(C.wait(400));
      // on to the next door
      const far = H.L ? H.L.c.r - kn.w / 2 + 4 : innerWidth + S.litter.w, on = Math.max(0, far - kx);
      await $(Promise.all([C.walk(lit, g, lx + on), C.walk(kn, g, kx + on)]).then((r) => r.every(Boolean)));
      await $(Promise.all([vanish(C, lit), vanish(C, kn)]).then((r) => r.every(Boolean)));
    });
  } finally {
    H.set(shut); // also when a halt cut the visit short
  }
}
// Dusk: the round goes on with the lamp while, high up, he starts down. A
// halted round stops him too: both go on in the next sequence.
async function dusk(run, ctx, P) {
  const H = stand(run, "etxe", sprites().house, { ...DOOR, data: { f: houseLook(P) } });
  if (!(await boxed(run, H))) return false;
  const M = await hill(run, P);
  if (!M) return false;
  await Promise.all([round(run, ctx, P, M.right).then((ok) => { if (!ok) M.stop = true; }), comeDown(run, M, P, P.hurry ? 12000 : 24000)]);
  return true;
}
// The 23rd: two children stuff the figure and set the big beret on its head.
async function stuff(run, ctx, P) {
  const S = sprites(), look = LOOKS.of(ctx), D = diaryOf(run, "ozDate", {}), over = P.sheet ? 3 : 0;
  const done = !!D.st.beret, first = done ? 2 : D.st.full ? 1 : 0;
  const M = await place(run, "lasto", S.making, { zone: "top-right", inset: 44, minW: 190, room: 68, side: [34, 34], data: { f: over + first } });
  if (!M) return false;
  M.set(over + first);
  const far = await hill(run, P);
  if (!far) return false;
  const speed = P.hurry ? 84 : 52, ax = M.x - 8, bx = M.x + S.making.w + 8, y = M.L ? M.L.y : innerHeight - 2;
  await castPass(run, { side: 1, legs: M.L ? [M.L] : null, speed, cycle: P.hurry ? 340 : 500 }, async (C) => {
    const a = kid(run, C, "k1", look), b = kid(run, C, "k2", look), g = M.L || { y, x0: 0, x1: innerWidth };
    a.stand = b.stand = KF.stand;
    const from = M.L ? Math.max(M.L.c.l + 14, ax - 110) : Math.max(ax - 140, Math.min(ax, far.right + 16));
    await Promise.all([routeStepIn({ C }, a, from, 1, 500, y, KF.stand), routeStepIn({ C }, b, bx + 2, -1, 500, y, KF.stand)]);
    await $(C.walk(a, g, ax));
    C.pose(a, KF.stand, 1); C.pose(b, KF.stand, -1);
    const tuck = async (n) => {
      for (let i = 0; i < n; i++) {
        C.pose(a, i % 2 ? KF.stand : KF.stuff, 1); C.pose(b, i % 2 ? KF.stuff : KF.stand, -1);
        puff(run, i % 2 ? M.x + 40 : M.x + 14, y - 24, { n: 4, colour: "#e8c24a", spread: 14 });
        await $(C.wait(420));
      }
    };
    if (!done) {
      if (!first) {
        await tuck(6);
        M.set(over + 1);
        diaryMark(D, "full");
      }
      await tuck(4);
      C.pose(b, KF.stand, -1);
      C.pose(a, KF.up, 1);
      const beret = wearFrame(a.el, S.beret, 12, -3, "beret", 0);
      await $(C.wait(900));
      beret.remove();
      await $(C.toss(S.beret, 0, { x: a.x + 10, y: a.y - 34 }, { x: M.x + 24, y: y - S.making.h + 16 }, 18, 800, { attrs: "data-sf-beret" }));
      diaryMark(D, "beret");
      M.set(over + 2);
      await $(C.wait(300));
    } else await tuck(5);
    C.pose(a, KF.cheer, 1); C.pose(b, KF.cheer, -1);
    await $(C.wait(1800));
    C.pose(a, KF.stand, 1); C.pose(b, KF.stand, -1);
    await $(C.wait(2200));
    await $(C.walk(a, g, from));
    await $(Promise.all([vanish(C, a), vanish(C, b)]).then((r) => r.every(Boolean)));
  });
  return true;
}
// Small hours, dawn and the night of the 23rd: the mountain, its smoke, a cat.
async function smoke(run, ctx, P) {
  const S = sprites(), look = LOOKS.of(ctx);
  const M = await hill(run, P);
  if (!M) return false;
  const side = (run.ozCat = -(run.ozCat || -1));
  await cardPass(run, {
    sprite: S.cat, name: "cat", side, look, speed: P.hurry ? 60 : 34, cycle: 560,
    dress: (el) => LOOKS.dress(run, el, { ...look, acc: null, sweat: false }, { glow: 46 }),
  });
  await run.sleep(1800);
  return true;
}
// The night of the 24th: two houses asleep, on the cards or, without any, on
// the bottom edge; he walks from one to the next and stands a moment beside
// the first he comes to.
async function comes(run, ctx, P) {
  const S = sprites(), look = LOOKS.of(ctx), dark = P.snow ? 5 : 1, on = [];
  for (const [id, zone] of [["etxe", "top-right"], ["auzo", "top-left"]]) {
    const d = stand(run, id, S.house, { zone, inset: 14, data: { f: dark } });
    if (!(await boxed(run, d))) return false;
    setSpot(d, S.house, dark);
    if (boxOf(d)) on.push(boxOf(d));
  }
  if (!on.length) for (const [id, u] of [["etxe", 0.62], ["auzo", 0.1]]) stage(run, id, S.house, Math.min(innerWidth - S.house.w - 4, innerWidth * u), dark);
  else for (const id of ["etxe", "auzo"]) unstage(run, id);
  const side = (run.ozSide = -(run.ozSide || -1));
  const legs = on.length ? routeVia(run, { side, room: 56, max: 3, want: new Set(on.map((b) => b.card.el)) }) || [cardLeg(on[0].card, side)] : null;
  await castPass(run, { side, legs, speed: P.hurry ? 72 : 36, cycle: P.hurry ? 340 : 620, stand: 6 }, async (C, rl) => {
    const a = olentzero(run, C, P, look);
    if (!rl) return C.stroll(a, side, P.hurry ? 7000 : 14000);
    let rested = false;
    await $(C.drop(a, rl[0], rl[0].x0, legDir(rl[0])));
    for (let i = 0; i < rl.length; i++) {
      const g = rl[i], d = legDir(g), box = on.find((b) => b.card.el === g.c.el);
      if (i) await $(legHop(C, a, g, 4));
      if (box && !rested) {
        rested = true;
        await $(C.walk(a, g, onLeg(g, d > 0 ? box.x - a.w / 2 : box.x + S.house.w + a.w / 2)));
        C.pose(a, 6, d);
        await $(C.wait(P.hurry ? 300 : 1500));
      }
      await $(C.walk(a, g, g.x1));
    }
    await $(C.exit(a, legDir(rl[rl.length - 1])));
  });
  await run.sleep(900);
  return true;
}
const PLAY = { smoke, stuff, round, lamp: dusk, comes };

// ---- one sequence
async function play(run, ctx) {
  const P = plan(ctx);
  if (!(await run.settle(1500))) return;
  // a new time of day: what stood for the last one goes
  if (run.ozScene && run.ozScene !== P.scene) {
    for (const d of Object.values(run.ozStood || {})) if (propLive(d)) await DECOR.retire(d);
    run.ozStood = {}; run.ozCards = {};
    for (const id of Object.keys(run.ozStage || {})) unstage(run, id);
  }
  run.ozScene = P.scene;
  await PLAY[P.scene](run, ctx, P);
  await run.sleep(900);
}

defineSeason({
  id: "olentzero-fr",
  name: "Olentzero",
  aka: ["Olentzaro", "Orentzaro", "Onentzaro"],
  since: "0.3.4",
  cultures: ["france"],
  date: DATE.fixed(12, 24),
  region: ["Nouvelle-Aquitaine"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child who knocks", select: '[data-sf-actor="knocker"]' },
    decor: { name: "the house", id: "etxe", min: 1 },
  },
  internals: { ART, sprites, SCENES, BY_CELL, sceneOf, plan, KF, LF, OLEN, BODY, LITTER, MAKING, HOUSE, MOUNTAIN, PATH, houseLook, STOPS, nextStop, SMOKE_AT, FAR, KIDS, BEARERS, BEARER_AT, LITTER_SNOW, farLook },
});
} // end of the show's own code
}
