// Skyfolk 0.3.6, show file "fastnacht-de": built from src/seasons/fastnacht-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "fastnacht-de";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, PLATFORM_ROOM, WILD, breath, cast, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeIn, fadeOut, frameHtml, grid, groupPass, imgHtml, lazyArt, legDir, line, nod, onCardEl, onLeg, out, ownCard, pen, pickCard, propLeg, propLive, propSet, px, rise, routeVia, shadesOn, shown, snowTop, stamp, sway, sweat, trailSpot, trailing, turnReach, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// fastnacht-de: Fasnet, the Swabian-Alemannic carnival (Thu–Tue before Ash Wednesday): Wednesday evening the fools announce themselves; Thursday nightshirts wake the town, cakes are fried and the fools' tree raised; Friday–Sunday small (children's carnival at the weekend); Monday the masked line hops with bells; Tuesday the carnival is buried; Ash Wednesday the purses are washed
//
// The fool is the show's own: invented patchwork and white-linen fools
// in carved wooden masks covering the whole face, with bell belts — the
// same costume every time. One witch mask walks in the Monday line. The
// Tuesday burial is a small covered bundle carried by fools.
//
// The story, by part, day and sun cell: see SCENES/sceneOf (small = night
// while rising, evening = night while not). Lead Wednesday: quiet in the
// small hours, dusting by day, announcing at dusk/evening. Thursday:
// nightParade before daybreak, quietSquare in the morning, treeRaising
// from the afternoon (once for the day; held leaning in a storm until
// dusk). Friday: quiet, foolStroll, lanternFools at dusk/evening.
// Saturday/Sunday: quiet, children by day, walkHome at dusk/evening.
// Monday: gather, leap (the heart), homeward. Tuesday: quiet, lastRound
// by day (the show's own order), burial at dusk/evening. Ash Wednesday:
// quiet, washing by day, leaveWell at dusk/evening. The tree stands from
// Thursday dusk through Monday and is gone on Tuesday; the small hours
// are the reused quiet scene except Thursday and Monday, never children.
// Weather is the show's own: shared looks, covered cakes in rain/storm/
// snow/heat, snow rim overlay (the bucket stays), a short line and no
// hops in wild weather, breath/stamping in the cold, sweat/slow hops in
// the heat. The witch stays in the Monday line in every weather.

// ---- art
const FN_PAL = {
  ...PAL,
  M: "#cf9455", D: "#86602f", W: "#f0c98d", P: "#e8816f", G: "#e3b83c",
  T: "#b9c0c8", t: "#868e98", q: "#a8adb4", Q: "#6f757c", O: "#d9903f",
  F: "#f2e7cf", N: "#f4f6f8", Y: "#e8c33c", E: "#69b35c",
};
const art = (frames, pal, o = {}) => ({ frames, pal: pal || FN_PAL, ...o }), over = (frames, pal) => art(frames, pal, { ring: false });

// The fool (14 × 20, facing right): 0-3 walk, 4 jump, 5 slip, 6 stand,
// 7-8 carry. Carved wooden mask rows 0-6; kind varies painting/cloth.
function foolFig(f, kind) {
  const g = grid(14, 20), [P, H] = pen(g), white = kind === "white";
  // the mask
  for (let y = 0; y <= 6; y++) for (let x = 3; x <= 10; x++) P(x, y, "W");
  for (let x = 3; x <= 10; x++) { P(x, 0, "M"); P(x, 6, "M"); }
  for (let y = 0; y <= 6; y++) { P(3, y, "M"); P(10, y, "M"); }
  P(4, 1, "D"); P(9, 1, "D");
  if (kind === "witch") for (let x = 3; x <= 10; x++) P(x, 2, "D");
  else { P(4, 2, "D"); P(5, 2, "D"); P(8, 2, "D"); P(9, 2, "D"); }
  P(4, 3, "k"); P(5, 3, "k"); P(8, 3, "k"); P(9, 3, "k");
  P(6, 3, "D"); P(6, 4, "D"); P(6, 5, "D"); P(7, 5, "D");
  P(4, 5, "P"); P(9, 5, "P");
  if (kind === "witch") { P(9, 4, "D"); H(4, 9, 6, "k"); }
  else H(5, 8, 6, "k");
  // neckerchief and torso, patchwork (capitals A/B tinted per sprite)
  H(5, 8, 7, "J");
  for (let y = 8; y <= 12; y++) for (let x = 3; x <= 10; x++) {
    const patch = white ? ((x + 2 * y) % 5 === 0 ? "A" : null) : (x + y) % 3 === 0 ? "A" : (2 * x + y) % 5 === 0 ? "B" : null;
    P(x, y, patch || "J");
  }
  H(3, 10, 13, "k"); // the bell belt
  for (const x of [4, 6, 8, 10]) P(x, 13, "G");
  P(2, 13, "G"); P(11, 13, "G");
  H(4, 9, 14, white ? "J" : "A"); P(5, 14, "A"); P(8, 14, "B");
  // arms
  const armDown = (tall) => { for (let y = 9; y <= 12; y++) { P(2, y, "J"); P(11, y, "J"); } P(2, 13, "s"); P(11, tall ? 13 : 12, "s"); };
  if (f === 4) { for (let y = 5; y <= 8; y++) { P(2, y, "J"); P(11, y, "J"); } P(2, 4, "s"); P(11, 4, "s"); }
  else if (f === 5) { H(0, 2, 9, "J"); H(11, 13, 9, "J"); P(0, 8, "s"); P(13, 8, "s"); }
  else if (f === 7 || f === 8) { P(2, 10, "J"); P(2, 11, "J"); P(3, 11, "s"); H(11, 13, 10, "J"); H(12, 13, 11, "J"); P(13, 12, "s"); }
  else armDown(f % 2 === 1);
  // legs and shoes
  const legs = (a, b) => { H(a[0], a[1], 15, "A"); H(a[0], a[1], 16, white ? "J" : "B"); H(a[0], a[1], 17, "A"); H(b[0], b[1], 15, "B"); H(b[0], b[1], 16, "A"); H(b[0], b[1], 17, white ? "J" : "B"); };
  const shoes = (a, b) => { H(a[0], a[1], 19, "k"); H(b[0], b[1], 19, "k"); P(a[0], 18, "A"); P(b[0], 18, "B"); P(a[1], 18, "A"); P(b[1], 18, "B"); };
  if (f === 1 || f === 8) { legs([3, 5], [9, 11]); shoes([2, 4], [10, 12]); }
  else if (f === 3) { legs([4, 6], [8, 10]); shoes([3, 5], [9, 11]); }
  else if (f === 4) { H(4, 6, 15, "A"); H(8, 10, 15, "B"); H(5, 6, 16, "B"); H(8, 9, 16, "A"); H(4, 6, 18, "k"); H(8, 10, 18, "k"); }
  else if (f === 5) { legs([2, 4], [10, 12]); shoes([1, 3], [11, 13]); }
  else { legs([4, 5], [8, 9]); shoes([4, 6], [8, 10]); }
  return out(g);
}
const FOOL = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => foolFig(f, "fool"));
const WHITE = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => foolFig(f, "white"));
const WITCH = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => foolFig(f, "witch"));

// The child fool (11 × 14): the same mask and belt, smaller.
function childFig(f) {
  const g = grid(11, 14), [P, H] = pen(g);
  for (let y = 0; y <= 4; y++) for (let x = 3; x <= 8; x++) P(x, y, "W");
  for (let x = 3; x <= 8; x++) { P(x, 0, "M"); P(x, 4, "M"); }
  for (let y = 0; y <= 4; y++) { P(3, y, "M"); P(8, y, "M"); }
  P(4, 2, "k"); P(7, 2, "k"); P(5, 3, "D"); P(5, 4, "k"); P(6, 4, "k");
  H(3, 8, 5, "J");
  for (let y = 6; y <= 8; y++) for (let x = 3; x <= 8; x++) P(x, y, (x + y) % 3 === 0 ? "A" : "J");
  H(3, 8, 9, "k"); P(4, 9, "G"); P(6, 9, "G"); P(8, 9, "G");
  if (f === 4) { P(2, 4, "J"); P(9, 4, "J"); P(2, 3, "s"); P(9, 3, "s"); }
  else if (f === 5) { H(0, 2, 6, "J"); H(9, 10, 6, "J"); }
  else { P(2, 7, "J"); P(2, 8, "s"); P(9, 7, "J"); P(9, 8, "s"); }
  if (f === 1) { H(3, 4, 10, "A"); H(7, 8, 10, "B"); H(3, 4, 11, "B"); H(7, 8, 11, "A"); H(2, 4, 13, "k"); H(8, 9, 13, "k"); }
  else if (f === 4) { H(4, 5, 10, "A"); H(6, 7, 10, "B"); H(3, 5, 12, "k"); H(7, 8, 12, "k"); }
  else if (f === 5) { H(2, 3, 10, "A"); H(8, 9, 10, "B"); H(1, 3, 12, "k"); H(8, 10, 12, "k"); }
  else { H(4, 5, 10, "A"); H(6, 7, 10, "B"); H(4, 5, 11, "B"); H(6, 7, 11, "A"); H(4, 5, 13, "k"); H(6, 8, 13, "k"); }
  return out(g);
}
const CHILD = [0, 1, 2, 3, 4, 5, 6].map(childFig);

// People (12 × 18, facing right): 0-3 walk, 4 jump, 5 slip, 6 stand
// (washer kneels), 7 purse held out; one body tinted per figure.
function peopleFig(f, o = {}) {
  const g = grid(12, 18), [P, H] = pen(g);
  if (!o.night) {
    H(4, 9, 0, "H"); H(3, 10, 1, "H"); H(3, 4, 2, "H"); H(9, 10, 2, "H"); P(3, 3, "H"); P(10, 3, "H");
  }
  for (let y = 2; y <= 5; y++) H(4, 9, y, "s");
  P(5, 4, "k"); P(8, 4, "k"); H(6, 7, 6, "d");
  const kneel = o.washer && f >= 6, lx = kneel ? 1 : 0;
  for (let y = 7; y <= 12; y++) { H(3 + lx, 9 + lx, y, "J"); P(3 + lx, y, "j"); }
  if (o.night) for (let y = 13; y <= 14; y++) H(3, 9, y, "J");
  if (f === 4) { P(2, 6, "J"); P(2, 5, "s"); P(10, 6, "J"); P(10, 5, "s"); }
  else if (f === 5) { H(0, 2, 8, "J"); H(10, 11, 8, "J"); P(0, 7, "s"); P(11, 7, "s"); }
  else if (f === 7) { P(3, 9, "J"); P(3, 10, "s"); H(9, 11, 9, "J"); P(11, 10, "s"); }
  else { P(2 + lx, 9, "J"); P(2 + lx, 10, o.washer && f === 6 ? "J" : "s"); P(10, 9, "J"); P(10, f % 2 ? 11 : 10, "s"); }
  // the nightcap over face/shoulder: long tail down the back to a tassel
  if (o.night) {
    H(4, 7, 0, "C"); H(4, 9, 1, "C"); H(3, 10, 2, "C"); H(2, 4, 3, "C"); H(9, 10, 3, "C");
    for (let y = 4; y <= 6; y++) H(2, 3, y, "C");
    P(3, 7, "C"); P(2, 8, "Y"); P(3, 8, "Y"); P(4, 8, "Y"); P(3, 9, "Y");
  }
  const shoe = (a, b) => { H(a, a + 2, 17, "k"); H(b, b + 2, 17, "k"); };
  if (kneel) { H(3, 5, 13, "L"); H(3, 5, 14, "L"); H(3, 5, 15, "L"); H(2, 6, 16, "L"); H(8, 10, 13, "L"); H(8, 10, 14, "L"); H(8, 10, 15, "L"); H(8, 10, 16, "L"); H(8, 10, 17, "k"); }
  else if (o.night) { H(4, 5, 15, "L"); H(7, 8, 15, "L"); H(4, 5, 16, "L"); H(7, 8, 16, "L"); }
  else if (f === 1) { H(3, 5, 13, "L"); H(8, 10, 13, "L"); H(2, 4, 15, "L"); H(9, 11, 15, "L"); }
  else if (f === 3) { H(4, 6, 13, "L"); H(7, 9, 13, "L"); H(3, 5, 15, "L"); H(8, 10, 15, "L"); }
  else if (f === 4) { H(4, 6, 13, "L"); H(7, 9, 13, "L"); }
  else if (f === 5) { H(2, 4, 13, "L"); H(8, 10, 13, "L"); H(2, 4, 15, "L"); H(8, 10, 15, "L"); }
  else { for (const y of [13, 14, 15, 16]) { H(4, 5, y, "L"); H(7, 8, y, "L"); } }
  if (!kneel && f !== 4) shoe(...(f === 1 ? [2, 9] : f === 5 ? [2, 8] : f === 3 ? [3, 8] : [4, 7]));
  return out(g);
}
const PEOPLE = [0, 1, 2, 3, 4, 5, 6].map((f) => peopleFig(f));
const WASHER = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => peopleFig(f, { washer: true }));
const NIGHTY = [0, 1, 2, 3, 4, 5, 6].map((f) => peopleFig(f, { night: true }));
const eyeRowOf = () => [4, 5, 8];

// The well (22 × 18): roof on posts over a stone rim; bucket frames
// 0 none, 1 at rim, 2 lowered, 3 raised (stays in snow, rim overlay).
function wellFig(level) {
  const g = grid(22, 18), [P, H] = pen(g);
  H(8, 13, 0, "T"); H(5, 16, 1, "T"); H(3, 18, 2, "T"); H(3, 18, 3, "t");
  for (let y = 3; y <= 11; y++) { P(3, y, "a"); P(18, y, "a"); }
  H(3, 18, 4, "l"); P(4, 5, "l"); P(17, 5, "a");
  for (let y = 5; y <= 10; y++) H(4, 17, y, "k");
  if (level) {
    const top = level === 3 ? 6 : level === 2 ? 11 : 9;
    for (let y = 5; y < top; y++) P(11, y, "l");
    H(9, 13, top, "b"); H(9, 13, top + 1, "a"); H(10, 12, top + 2, "b");
  }
  H(1, 20, 11, "Q");
  for (let y = 12; y <= 16; y++) { H(2, 19, y, y === 14 ? "Q" : "q"); for (let x = 2 + (y % 2 ? 3 : 0); x < 19; x += 6) P(x, y, "Q"); }
  H(2, 19, 17, "Q");
  return out(g);
}
const WELL = [wellFig(0), wellFig(1), wellFig(2), wellFig(3)];
const WELL_SNOW = (() => {
  const g = grid(22, 18), [P, H] = pen(g);
  for (let x = 8; x <= 13; x += 2) P(x, 0, "n");
  H(5, 16, 1, "n"); for (let x = 3; x <= 18; x += 2) { P(x, 2, "n"); P(x, 11, "n"); }
  return out(g);
})();
// The fools' tree (28 × 44 box): frame 0 tilted on its poles (the
// raising), frame 1 standing — a bare trunk with a small green top.
function treeFig(standing) {
  const g = grid(28, 44), [P, H] = pen(g);
  const top = (cx, cy) => {
    H(cx - 2, cx + 1, cy, "e"); H(cx - 3, cx + 2, cy + 1, "e");
    for (let y = cy + 2; y <= cy + 4; y++) { H(cx - 4, cx + 3, y, "e"); P(cx - 2, y, "E"); P(cx + 1, y, "E"); }
    for (let y = cy + 5; y <= cy + 7; y++) H(cx - 5, cx + 4, y, "e");
    H(cx - 3, cx + 2, cy + 8, "e"); P(cx - 1, cy + 8, "E"); P(cx - 1, cy - 1, "a"); P(cx, cy - 1, "a");
  };
  if (standing) {
    top(14, 1);
    line(g, 14, 12, 9, 16, "a"); line(g, 14, 18, 19, 22, "a"); line(g, 14, 26, 10, 30, "a"); line(g, 14, 33, 18, 37, "a");
    for (let y = 10; y <= 43; y++) { H(13, 15, y, "a"); if (y % 7 === 3) P(14, y, "l"); }
    line(g, 20, 43, 15, 31, "l"); line(g, 8, 43, 13, 33, "l");
  } else {
    top(8, 0);
    line(g, 20, 43, 9, 9, "a"); line(g, 21, 43, 10, 9, "a");
    line(g, 13, 26, 8, 22, "a"); line(g, 16, 33, 21, 37, "a");
    line(g, 15, 43, 16, 24, "l"); line(g, 25, 43, 18, 27, "l");
  }
  return out(g);
}
const TREE = [treeFig(false), treeFig(true)];
const TREE_SNOW = (() => {
  const g = grid(28, 44), [P, H] = pen(g);
  for (let x = 11; x <= 17; x += 2) { P(x, 1, "n"); P(x + 1, 2, "n"); }
  H(10, 17, 3, "n"); H(9, 18, 9, "n");
  return out(g);
})();
// The cakes (16 × 9): an open plate of round fried cakes, or covered.
function cakesFig(covered) {
  const g = grid(16, 9), [P, H] = pen(g);
  if (covered) {
    H(6, 9, 2, "d"); H(4, 11, 3, "F"); H(3, 12, 4, "F"); H(3, 12, 5, "F"); H(3, 12, 6, "F"); P(5, 5, "t"); P(10, 4, "t");
  } else {
    H(3, 6, 4, "O"); H(7, 10, 4, "O"); H(11, 13, 4, "O");
    H(2, 6, 5, "O"); H(7, 11, 5, "O"); H(11, 13, 5, "O"); P(4, 5, "d"); P(8, 5, "d"); P(12, 5, "d");
    H(3, 13, 6, "O");
  }
  H(2, 13, 7, "T"); H(4, 11, 8, "t");
  return out(g);
}
const CAKES = [cakesFig(false), cakesFig(true)];
// The peg with the dusted mask (14 × 18): frame 0 the board alone,
// frame 1 the wooden mask hung on its peg.
function pegFig(hung) {
  const g = grid(14, 18), [P, H] = pen(g);
  H(5, 9, 1, "a"); for (let y = 1; y <= 17; y++) { H(5, 9, y, "a"); P(5, y, "l"); if (y % 5 === 0) H(5, 9, y, "D"); }
  H(9, 12, 5, "l");
  if (hung) {
    for (let y = 6; y <= 12; y++) for (let x = 3; x <= 10; x++) P(x, y, "W");
    for (let x = 3; x <= 10; x++) { P(x, 6, "M"); P(x, 12, "M"); }
    for (let y = 6; y <= 12; y++) { P(3, y, "M"); P(10, y, "M"); }
    P(5, 8, "k"); P(6, 8, "k"); P(8, 8, "k"); P(9, 8, "k"); P(6, 9, "D"); P(7, 10, "D"); H(5, 8, 11, "k");
  }
  return out(g);
}
const PEG = [pegFig(false), pegFig(true)];
// Small pictures. The bundle is a plain tied grey sack, no marks.
const BUNDLE = [
  ".......ll.......",
  "......ltqtl.....",
  ".....lttqtl.....",
  "....lttttqtl....",
  "...lttttttqtl...",
  "..lttttttttqtl..",
  "..lttttttttqtl..",
  "..lttttttttqtl..",
  "...lqqqqqqqql...",
  ".....llllll.....",
];
// A carved wooden mask alone (8 × 7), for announcing.
const MASK = [
  "MMMMMMMM",
  "MWWWWWWM",
  "MWkkWkkM",
  "MWWDWWWM",
  "MWWWDWWM",
  "MWkkkkWM",
  "MMMMMMMM",
];
const PURSE = ["..yy...", ".ybbby.", ".bbbbb.", ".babab.", ".bbbbb.", "..bbb.."];
const SWEET = ["......", ".PnnP.", "PnnnnP", "PnnnnP", ".PnnP.", "......"];
const DRUM = ["..nnnn..", ".nnnnnn.", ".rrrrrr.", "ryryryr.", ".rrrrrr.", ".rryrr..", "..rrrr..", "...dd..."];
const LANTERN = ["..kk..", ".kWWk.", ".kWWk.", ".kWWk.", ".kWWk.", ".kWWk.", "..kk.."];
// Sound marks: three short curved ringing arcs, no outline, colours
// that read on white and on dark cards.
const MARKS = ["O", "v", "r"].map((c) => [0, 1, 2, 3, 4, 5].map((y) => (y === 0 || y === 5 ? `.${c}.${c}.${c}..` : `..${c}.${c}.${c}.`)).concat("........"));
const BUNDLE_F = [BUNDLE], MASK_F = [MASK];
const PURSE_F = [PURSE], SWEET_F = [SWEET], DRUM_F = [DRUM], LANTERN_F = [LANTERN];

const P_HERO = { ...FN_PAL, J: "#7d4f9e", A: "#c0392b", B: "#24756b", H: "#5a4632", L: "#4a3b2c" };
const P_WHITE = { ...FN_PAL, J: "#f2ede2", A: "#b5523a", B: "#3f6d8e", H: "#5a4632", L: "#e6dfd2" };
const P_WITCH = { ...FN_PAL, M: "#b08a5e", W: "#d9b98a", J: "#8e3b34", A: "#5d6e46", B: "#a8741f", H: "#3d2c1c", L: "#46392c" };
const P_MAKER = { ...FN_PAL, J: "#7a8b5a", j: "#5d6e46", H: "#5a4632", L: "#6b543e", C: "#7a6a8a" };
const P_NEIGH = { ...FN_PAL, J: "#8a5a44", j: "#6e4636", H: "#2e2a26", L: "#4a4a52", C: "#7a6a8a" };
const P_WASH = { ...FN_PAL, J: "#2b2b2e", j: "#1d1d20", H: "#3a332c", L: "#6b6257", C: "#7a6a8a" };
const P_NIGHT = { ...FN_PAL, J: "#f4f6f8", j: "#d5dbe2", H: "#5a4632", L: "#6b543e", C: "#7f9fd6" };

const ART = {
  fool: art(FOOL, P_HERO), foolWhite: art(WHITE, P_WHITE), witch: art(WITCH, P_WITCH), child: art(CHILD, P_HERO),
  foolSnow: over(snowTop(FOOL, { rel: true, thick: 2 })), whiteSnow: over(snowTop(WHITE, { rel: true, thick: 2 })),
  witchSnow: over(snowTop(WITCH, { rel: true, thick: 2 })), childSnow: over(snowTop(CHILD, { rel: true, thick: 2 })),
  maker: art(PEOPLE, P_MAKER), neighbour: art(PEOPLE, P_NEIGH), washer: art(WASHER, P_WASH), nightshirt: art(NIGHTY, P_NIGHT),
  makerSnow: over(snowTop(PEOPLE, { rel: true, maxRow: 2 })),
  washerSnow: over(snowTop(WASHER, { rel: true, maxRow: 2 })), nightSnow: over(snowTop(NIGHTY, { rel: true, maxRow: 2 })),
  makerShades: over(shadesOn(PEOPLE, eyeRowOf)),
  washerShades: over(shadesOn(WASHER, eyeRowOf)), nightShades: over(shadesOn(NIGHTY, eyeRowOf)),
  well: art(WELL), wellSnow: over([WELL_SNOW]), tree: art(TREE), treeSnow: over([TREE_SNOW]),
  cakes: art(CAKES), maskpeg: art(PEG), mask: art(MASK_F), bundle: art(BUNDLE_F), purse: art(PURSE_F),
  sweet: art(SWEET_F), drum: art(DRUM_F), lantern: art(LANTERN_F), marks: over(MARKS),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene of every cell (small, dawn, morning, afternoon, dusk, evening).
const SCENES = {
  lead: [
    { small: "quiet", dawn: "dusting", morning: "dusting", afternoon: "dusting", dusk: "announcing", evening: "announcing" },
  ],
  day: [
    { small: "nightParade", dawn: "nightParade", morning: "quietSquare", afternoon: "treeRaising", dusk: "treeRaising", evening: "treeRaising" },
    { small: "quiet", dawn: "foolStroll", morning: "foolStroll", afternoon: "foolStroll", dusk: "lanternFools", evening: "lanternFools" },
    { small: "quiet", dawn: "children", morning: "children", afternoon: "children", dusk: "walkHome", evening: "walkHome" },
    { small: "quiet", dawn: "children", morning: "children", afternoon: "children", dusk: "walkHome", evening: "walkHome" },
    { small: "gather", dawn: "gather", morning: "leap", afternoon: "leap", dusk: "homeward", evening: "homeward" },
    { small: "quiet", dawn: "lastRound", morning: "lastRound", afternoon: "lastRound", dusk: "burial", evening: "burial" },
  ],
  after: [
    { small: "quiet", dawn: "washing", morning: "washing", afternoon: "washing", dusk: "leaveWell", evening: "leaveWell" },
  ],
};
const CELLN = ["small", "dawn", "morning", "afternoon", "dusk", "evening"];
function sceneOf(ctx) {
  const tbl = SCENES[ctx.part === "lead" ? "lead" : ctx.part === "after" ? "after" : "day"] || SCENES.day;
  const day = Math.max(0, Math.min(tbl.length - 1, ctx.dayIndex | 0));
  return tbl[day][CELLN[Math.max(0, Math.min(5, cell(ctx)))]] || "quiet";
}
// One sequence's choices: scene from part/day/cell only.
function plan(ctx) {
  const f = ctx.family || "", band = ctx.band || "", scene = sceneOf(ctx), c = cell(ctx);
  const wild = WILD(f);
  const hot = band === "hot", warm = band === "warm";
  const line = wild ? ["fool", "witch", "white"] : ["fool", "witch", "white", "child"];
  const members =
    scene === "gather" ? (c === 0 ? ["fool", "witch", "white"] : line) // never a child in the small hours
    : scene === "leap" ? line
    : scene === "homeward" ? ["fool", "witch", "white"]
    : scene === "foolStroll" ? (wild ? ["fool", "white"] : ["fool", "white", "child"])
    : scene === "lanternFools" ? ["fool", "white"]
    : scene === "nightParade" ? ["nightshirt", "nightshirt", "nightshirt"]
    : scene === "lastRound" ? ["fool", "fool", "white"]
    : scene === "burial" ? ["fool", "fool", "white"]
    : scene === "children" ? ["child", "child", "fool"]
    : scene === "washing" ? ["washer", "washer", "washer"]
    : scene === "leaveWell" ? ["washer", "washer"]
    : scene === "announcing" ? ["drummer", "fool", "white"]
    : [scene === "quiet" && ctx.part === "after" ? "washer" : scene === "quiet" && ctx.part === "lead" ? "maker" : scene === "dusting" ? "maker" : scene === "quietSquare" ? "neighbour" : "fool"];
  const tree =
    scene === "treeRaising" ? (c <= 3 ? (wild ? "held" : "raise") : "standing")
    : ["foolStroll", "lanternFools", "children", "walkHome", "gather", "leap", "homeward"].includes(scene) || (scene === "quiet" && ctx.part === "day" && (ctx.dayIndex | 0) >= 1 && (ctx.dayIndex | 0) <= 4)
    ? "standing" : "none";
  return {
    scene, members, tree, wild,
    pace: hot ? 0.72 : warm ? 0.9 : 1,
    hop: !wild,
    hopStep: hot ? 84 : 52, hopMs: hot ? 560 : 460,
    sweet: scene === "leap" && !wild,
    covered: f === "rain" || f === "storm" || f === "snow" || hot,
    breath: band === "freezing" ? "all" : band === "cold" ? "stops" : null,
    stamp: band === "freezing",
    slip: !!LOOKS.of(ctx).slip, drift: windOf(ctx) === 2 ? 12 : 0,
    leaving: scene === "nightParade" && c === 1,
  };
}

// ---- the cast
const KINDS = {
  fool: { sp: "fool", name: "fool", umb: [7, -18], mouth: [7, 18], stand: 6, jump: 4, snow: "foolSnow", belt: 26 },
  white: { sp: "foolWhite", name: "whiteFool", umb: [7, -18], mouth: [7, 18], stand: 6, jump: 4, snow: "whiteSnow", belt: 26 },
  witch: { sp: "witch", name: "witch", umb: [7, -18], mouth: [7, 18], stand: 6, jump: 4, snow: "witchSnow", belt: 26 },
  drummer: { sp: "fool", name: "drummer", umb: [7, -18], mouth: [7, 18], stand: 6, jump: 4, snow: "foolSnow", belt: 26 },
  child: { sp: "child", name: "child", umb: [5, -12], mouth: [5, 13], stand: 6, jump: 4, snow: "childSnow", belt: 18 },
  maker: { sp: "maker", name: "maker", umb: [6, -12], mouth: [6, 13], stand: 6, jump: 4, snow: "makerSnow", shades: "makerShades" },
  neighbour: { sp: "neighbour", name: "neighbour", umb: [6, -12], mouth: [6, 13], stand: 6, jump: 4, snow: "makerSnow", shades: "makerShades" },
  washer: { sp: "washer", name: "washer", umb: [6, -12], mouth: [6, 13], stand: 6, jump: 4, snow: "washerSnow", shades: "washerShades" },
  nightshirt: { sp: "nightshirt", name: "nightshirt", umb: [6, -12], mouth: [6, 13], stand: 6, jump: 4, snow: "nightSnow", shades: "nightShades" },
};
const ROOM = PLATFORM_ROOM, GAP = 26, CARRY = 7;
function actorOf(X, C, kind) {
  const { run, S, P, look } = X, K = KINDS[kind];
  const a = C.actor(S[K.sp], K.name, {
    dress: (el) => LOOKS.dress(run, el, look, {
      umbrella: K.umb,
      strips: { snow: S[K.snow], shades: K.shades ? S[K.shades] : undefined },
      glow: 66, mouth: P.breath === "all" ? K.mouth : undefined,
    }),
  });
  return { kind, K, a, i: 0, moving: false };
}
const membersOf = (X, C, kinds) => kinds.map((kind, i) => { const m = actorOf(X, C, kind); m.i = i; return m; });
function markAt(X, el, x, y, frame) {
  if (!el || !el.isConnected) return;
  rise(X.run, el, X.S.marks, Math.round(x), Math.round(y), { up: 11, ms: 620, frame, dx: X.P.drift * X.side + (Math.random() - 0.5) * 4 });
}
function routeLegs(X) {
  let cards;
  if (X.st.treeCard) cards = DECOR.forPass(X.run.owner).filter((c) => c.el !== X.st.treeCard);
  return routeVia(X.run, { side: X.side, room: ROOM, max: 4, cards: cards && cards.length >= 2 ? cards : undefined });
}
// Spots on a leg: kept on it, spread apart where it has room. Pure.
function legSpots(leg, targets, gap = 30, pad = 9) {
  const lo = Math.min(leg.x0, leg.x1) + pad, hi = Math.max(leg.x0, leg.x1) - pad;
  const xs = targets.map((x) => Math.max(lo, Math.min(hi, x)));
  const idx = xs.map((x, i) => i).sort((a, b) => xs[a] - xs[b]);
  for (let k = 1; k < idx.length; k++) { const i = idx[k], j = idx[k - 1]; if (xs[i] - xs[j] < gap) xs[i] = xs[j] + gap; }
  if (idx.length) {
    const over = xs[idx[idx.length - 1]] - hi;
    if (over > 0) idx.forEach((i) => { xs[i] -= over; });
    const under = lo - xs[idx[0]];
    if (under > 0) idx.forEach((i) => { xs[i] += under; });
    // too short for the spread: squeeze the chain, don't clamp its ends together
    const span = xs[idx[idx.length - 1]] - xs[idx[0]], usable = hi - lo;
    if (idx.length > 1 && span > usable && span > 0) {
      const mid = (xs[idx[0]] + xs[idx[idx.length - 1]]) / 2, k = usable / span;
      idx.forEach((i) => { xs[i] = mid + (xs[i] - mid) * k; });
      const under2 = lo - xs[idx[0]];
      idx.forEach((i) => { xs[i] += under2; });
    }
  }
  return xs.map((x) => Math.max(lo, Math.min(hi, x)));
}
const gapOf = (X) => (X.look && X.look.acc === "umbrella" ? 44 : GAP);
const gapP = (X) => (X.look && X.look.acc === "umbrella" ? 48 : 34);
// Spots beside a box on a leg: clear, gap apart, side preferred
// (-1/+1); a side with no room gives its figures to the other. Pure.
function decorSpots(leg, box, sides, gap = 30, clear = 20) {
  const lo = Math.min(leg.x0, leg.x1) + 9, hi = Math.max(leg.x0, leg.x1) - 9;
  if (!box) return legSpots(leg, sides.map((s, i) => (legDir(leg) > 0 ? lo : hi) + legDir(leg) * i * gap), gap);
  const L0 = box.x - clear, R0 = box.x + box.w + clear;
  const capL = L0 >= lo ? 1 + Math.floor((L0 - lo) / gap) : 0, capR = R0 <= hi ? 1 + Math.floor((hi - R0) / gap) : 0;
  const next = [0, 0], xs = [];
  for (const s of sides) {
    let sd = s < 0 ? 0 : 1;
    if (sd === 0 ? next[0] >= capL : next[1] >= capR) sd = 1 - sd;
    xs.push(sd === 0 ? L0 - next[0]++ * gap : R0 + next[1]++ * gap);
  }
  return xs.some((x) => x < lo || x > hi) ? legSpots(leg, xs, gap) : xs;
}
// A walking group's leader stop: group clear of any box, trailing
// against dir, wanted side or the other if it has room. Pure.
function stopSpot(leg, box, want, n, dir, gap = GAP) {
  const lo = Math.min(leg.x0, leg.x1), hi = Math.max(leg.x0, leg.x1), span = (n - 1) * gap;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  if (!box) { const a = dir > 0 ? lo + span : lo, b = dir > 0 ? hi : hi - span; return a > b ? (lo + hi) / 2 : clamp(want, a, b); }
  const le = box.x - 20, re = box.x + box.w + 20, lok = lo + span <= le, rok = re + span <= hi;
  let left = want <= box.x + box.w / 2 ? lok || !rok : rok ? false : true;
  if (!lok && !rok) left = le - lo > hi - re;
  return clamp(left ? (dir > 0 ? le : le - span) : dir > 0 ? re + span : re, lo, hi);
}
// Bottom-edge fallback spots: spaced from the entry side. Pure.
function bottomSpots(side, n, width, gap = 48) {
  const xs = [];
  for (let i = 0; i < n; i++) xs.push(Math.max(20, Math.min(width - 20, side > 0 ? 36 + i * gap : width - 36 - i * gap)));
  return xs;
}
// propLeg's leg, only when the decoration stands on that card and the leg
// is min long (130 for three or more); else null (scenes fall back to the bottom edge).
function decorOn(X, d, min = 0) {
  const on = propLeg(X.run, d, ROOM);
  return on && on.box && Math.abs(on.leg.x1 - on.leg.x0) >= min ? on : null;
}
// A stop for a group of n on the whole card (on) or the bottom edge.
function stopOn(X, on, x, action, n = 1) {
  if (on) return { leg: 0, x: stopSpot(on.leg, on.box, x, n, legDir(on.leg), gapOf(X)), action };
  const span = (n - 1) * gapOf(X), lx = X.side > 0 ? innerWidth * 0.55 : innerWidth * 0.45;
  return { leg: 0, x: Math.max(20 + (X.side > 0 ? span : 0), Math.min(innerWidth - 20 - (X.side < 0 ? span : 0), lx)), action };
}
// Placed figures: the decoration's leg (on) or the bottom edge.
function standPlace(X, on) {
  if (on) return { legs: [on.leg], leg: on.leg, cx: on.box.x + on.box.w / 2, box: on.box };
  const leg = edgeLeg(X.side);
  return { legs: null, leg, cx: (leg.x0 + leg.x1) / 2, box: null };
}
// A walk of kinds (groupPass); o: legs, speed, carry, dressM, marks, slip.
function groupWalk(X, kinds, o = {}) {
  const { run, P, look } = X, k = P.pace * (look.hurry ? LOOKS.HURRY : 1);
  return castPass(run, { side: X.side, legs: o.legs, speed: (o.speed || 62) * k, cycle: 480 / k, stand: 6, halt: (C) => { if (o.halt) o.halt(C); C.actors.forEach((a) => C.pose(a, 4)); } }, async (C, L) => {
    const M = membersOf(X, C, kinds);
    if (o.dressM) o.dressM(C, M);
    if (o.carry) M.forEach((m, i) => { if (o.carry.includes(i)) m.a.carry = CARRY; });
    let done = false;
    if (o.marks) (async () => {
      while (!done && !C.halted && !run.dead) {
        for (const m of M) if (m.moving && shown(m.a.el)) markAt(X, m.a.el, m.a.w / 2, o.marks.y, o.marks.frame);
        if (!(await run.sleep(750))) return;
      }
    })();
    const stops = o.stops ? o.stops(L, M) : [];
    const slip = o.slip === false ? undefined : P.slip ? { frame: 5, min: 120, who: (m) => m === M[0] } : undefined;
    const ok = await groupPass(C, L, M, {
      side: X.side, gap: gapOf(X), stops, stand: (m) => m.K.stand, slip,
      act: (s) => s.action(C, M, s, L),
      arrive: (m, s, g) => C.pose(m.a, -1, legDir(g)),
      ready: () => { M.forEach((x) => C.pose(x.a, x.K.stand, x.a.d)); if (P.breath === "stops") M.forEach((x) => breath(run, x.a.x + x.a.d * 6, x.a.y - x.a.h + 13)); },
    });
    done = true;
    return ok;
  });
}
async function hopsInPlace(X, C, M, n, lift = 14) {
  const hop = (m) => (C.tied ? C.jump(m.a, m.a.x, m.a.y, lift, m.K.jump, 460)
    : (C.pose(m.a, m.K.jump), C.move(m.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-14px)", offset: 0.5 }, { transform: "translateY(0)" }], 460, "ease-out")));
  for (let i = 0; i < n; i++) {
    const r = await Promise.all(M.map(hop));
    if (!r.every(Boolean)) return false;
    M.forEach((m) => { if (m.K.belt) markAt(X, m.a.el, m.a.w / 2, m.K.belt, 0); });
  }
  M.forEach((m) => C.pose(m.a, m.K.stand));
  return true;
}
async function exitLeg(C, a, L, dir) {
  if (L) { if (!(await C.walk(a, L, onLeg(L, dir > 0 ? L.x1 : L.x0)))) return false; return C.exit(a, dir); }
  return C.stroll(a, dir, 3000);
}
function placeAt(C, a, L, x, d, pose) {
  if (L && L.c) return C.drop(a, L, x, d).then((ok) => { if (ok && pose != null) C.pose(a, pose, d); return ok; });
  const y = L ? L.y : innerHeight - 2;
  C.place(a, x, y, d);
  if (pose != null) C.pose(a, pose, d);
  return C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 350);
}

// ---- decorations (made once per window, kept by name)
function makeDecor(X, key, id, sp, frame, o = {}) {
  let d = propLive(X.st[key]);
  if (d) { if (o.frame != null && d.data.f !== o.frame) propSet(X.run, d, { f: o.frame }); return d; }
  const all = DECOR.forDecor(X.run.owner), room = o.room || sp.h + 12, opt = { room, tall: o.tall, own: ownCard(X.run) };
  const wide = all.filter((c) => c.width >= 230 && c.room >= Math.max(room, ROOM)); // the group stands beside it
  const card = pickCard(wide, sp.w, opt) || pickCard(all, sp.w, opt);
  if (!card) return null;
  d = X.run.decorate({
    id, zone: "centre-top", at: o.at != null ? o.at : 0.5, w: sp.w, h: sp.h, inset: 6, sink: 2,
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, reach: o.reach, data: { f: frame },
    draw: (box) => {
      let h = frameHtml(sp, box.data.f, 0, 0);
      // snow overlays have no ring: 2 px right and down, over the sprite
      if (o.snowOv && box.ctx.family === "snow" && (!o.snowWhen || o.snowWhen(box))) h += imgHtml(o.snowOv, 2, 2);
      box.el.innerHTML = h;
      if (o.sway && windOf(box.ctx) >= 2) { const win = box.el.firstChild && box.el.firstChild.firstChild; if (win) sway(win, windOf(box.ctx), { k: 0.35, origin: "50% 100%" }); }
    },
  });
  X.st[key] = d; X.st[key + "Card"] = card.el;
  return d;
}
function ensureTree(X) {
  const d = propLive(X.st.tree);
  const want = X.P.tree === "standing" || (X.D && X.D.st.raised) ? 1 : 0; // once raised today, it stays standing
  if (d) { if (d.data.f !== want) propSet(X.run, d, { f: want }); return d; }
  return makeDecor(X, "tree", "tree", X.S.tree, want, {
    room: X.S.tree.h + 26, tall: X.S.tree.h, snowOv: X.S.treeSnow, snowWhen: (b) => b.data.f === 1,
    reach: turnReach(X.S.tree.w, X.S.tree.h, [-5, 5]), sway: true,
  });
}
const ensureWell = (X, bucket) => makeDecor(X, "well", "well", X.S.well, bucket ? 1 : 0, { frame: bucket ? 1 : 0, snowOv: X.S.wellSnow, room: X.S.well.h + 14 });
const ensureCakes = (X) => makeDecor(X, "cakes", "cakes", X.S.cakes, X.P.covered ? 1 : 0, { frame: X.P.covered ? 1 : 0, at: 0.35 });
const ensurePeg = (X, hung) => makeDecor(X, "maskpeg", "maskpeg", X.S.maskpeg, hung ? 1 : 0, { frame: hung ? 1 : 0 });

// ---- the scenes
const PLAY = {
  // Small hours, reused: one sleepy figure by peg/tree/well, lone on Tuesday.
  async quiet(X) {
    const { ctx, P, run } = X;
    let d = null;
    if (P.tree === "standing") d = ensureTree(X);
    else if (ctx.part === "lead") d = ensurePeg(X, true);
    else if (ctx.part === "after") d = ensureWell(X, false);
    let on = d ? decorOn(X, d) : null;
    if (!on) on = propLeg(run, null, ROOM);
    const gg = on ? on.leg : edgeLeg(X.side), d0 = legDir(gg);
    const kind = P.members[0] || "fool";
    return castPass(run, { side: X.side, legs: on ? [on.leg] : null, speed: 48, cycle: 480 }, async (C) => {
      const m = actorOf(X, C, kind);
      const x = on && on.box ? decorSpots(gg, on.box, [-d0], gapOf(X))[0] : on ? onLeg(gg, gg.x0 + d0 * 40) : bottomSpots(X.side, 1, innerWidth)[0];
      const face = on && on.box ? Math.sign(on.box.x + on.box.w / 2 - x) || d0 : d0;
      if (!(await placeAt(C, m.a, gg, x, face, m.K.stand))) return;
      nod(run, m.a);
      if (!(await C.wait(1200))) return;
      C.pose(m.a, m.K.stand);
      await exitLeg(C, m.a, gg, d0);
    });
  },
  // Wednesday daytime (the show's own, quiet): the mask hanging on
  // its peg is taken down, dusted and hung back.
  async dusting(X) {
    const peg = ensurePeg(X, true), on = decorOn(X, peg);
    const stopX = on ? on.box.x + on.box.w / 2 - (on.box.w / 2 + 24) : 0;
    return groupWalk(X, ["maker"], {
      legs: on ? [on.leg] : null, speed: 54,
      stops: () => [stopOn(X, on, stopX, async (C, M) => {
        const m = M[0], d = propLive(X.st.maskpeg);
        C.pose(m.a, 6, on ? Math.sign(on.box.x + on.box.w / 2 - m.a.x) || m.a.d : m.a.d);
        if (d && d.data.f === 1) propSet(X.run, d, { f: 0 });
        if (!(await C.wait(650))) return false;
        markAt(X, m.a.el, m.a.w / 2 + 10 * m.a.d, 16, 2);
        if (!(await C.wait(550))) return false;
        if (d) propSet(X.run, d, { f: 1 });
        return C.wait(800);
      })],
    });
  },
  // Wednesday evening: masks brought out, drums beaten, the well cleaned.
  async announcing(X) {
    const { run } = X, well = ensureWell(X, true), on = decorOn(X, well, 130), sp = standPlace(X, on), gg = sp.leg;
    return castPass(run, { side: X.side, legs: sp.legs, speed: 55, cycle: 480 }, async (C) => {
      const M = membersOf(X, C, ["drummer", "fool", "white"]);
      wearFrame(M[0].a.el, X.S.drum, 9, 20, "drum", 0);
      wearFrame(M[2].a.el, X.S.mask, 16, 18, "mask", 0);
      const xs = on ? decorSpots(gg, on.box, [-1, 1, 1], gapP(X)) : bottomSpots(X.side, 3, innerWidth);
      const face = (x) => Math.sign(sp.cx - x) || X.side;
      const ok = await Promise.all(M.map((m, i) => placeAt(C, m.a, gg, xs[i], face(xs[i]), i === 0 ? 6 : 7)));
      if (!ok.every(Boolean)) return;
      for (const t of [250, 650, 1050]) run.later(t, () => markAt(X, M[0].a.el, 14, 20, 1));
      if (!(await C.hold([[M[0].a, [6, 7]]], 1400, 300))) return;
      C.pose(M[0].a, 6);
      // the well cleaned: the fool at the rim works the rope, bucket down and up
      const wd = propLive(X.st.well);
      const dip = async (f, ms) => { if (wd) propSet(run, wd, { f }, false); return C.wait(ms); };
      if (!(await dip(3, 700))) return;
      markAt(X, M[1].a.el, M[1].a.w / 2, 6, 2);
      if (!(await dip(1, 600))) return;
      if (!(await dip(2, 700))) return;
      if (!(await dip(1, 600))) return;
      M.forEach((m) => C.pose(m.a, 6, m.a.d));
      if (!(await C.wait(400))) return;
      await Promise.all(M.map((m) => exitLeg(C, m.a, gg, X.side)));
    });
  },
  // Thursday before daybreak: nightshirts wake the town, leave at light.
  async nightParade(X) {
    return groupWalk(X, X.P.members, { speed: X.P.leaving ? 64 : 52, marks: { frame: 1, y: 2 } });
  },
  // Thursday morning (show's own): neighbour past the fried cakes.
  async quietSquare(X) {
    const cakes = ensureCakes(X), on = decorOn(X, cakes);
    const stopX = on ? on.box.x - 20 : 0;
    return groupWalk(X, ["neighbour"], {
      legs: on ? [on.leg] : null, speed: 52,
      dressM: (C, M) => wearFrame(M[0].a.el, X.S.cakes, 12, 10, "tray", 1),
      stops: () => [stopOn(X, on, stopX, async (C, M) => {
        if (on) C.pose(M[0].a, 6, Math.sign(on.box.x + on.box.w / 2 - M[0].a.x) || M[0].a.d);
        return C.wait(700);
      })],
    });
  },
  // Thursday afternoon: tree raised once for the day (diary).
  async treeRaising(X) {
    const { run } = X, tree = ensureTree(X);
    ensureCakes(X);
    const on = decorOn(X, tree), sp = standPlace(X, on), gg = sp.leg;
    return castPass(run, { side: X.side, legs: sp.legs, speed: 55, cycle: 480 }, async (C) => {
      const M = membersOf(X, C, ["fool", "white"]);
      const xs = on ? decorSpots(gg, on.box, [-1, 1], gapP(X), 14) : bottomSpots(X.side, 2, innerWidth);
      const ok = await Promise.all(M.map((m, i) => placeAt(C, m.a, gg, xs[i], Math.sign(sp.cx - xs[i]) || X.side, 7)));
      if (!ok.every(Boolean)) return;
      if (X.P.tree === "raise" && !(X.D && X.D.st.raised)) {
        if (!(await C.wait(1500))) return;
        const d = propLive(X.st.tree);
        if (d) { propSet(run, d, { f: 1 }); diaryMark(X.D, "raised"); }
        markAt(X, M[0].a.el, M[0].a.w / 2, M[0].K.belt, 0);
        if (!(await C.wait(1400))) return;
      } else if (X.P.tree === "held") {
        if (!(await C.hold([[M[0].a, 7], [M[1].a, 7]], 2200))) return;
      } else {
        if (!(await C.hold([[M[0].a, 6], [M[1].a, 6]], 1100))) return;
        markAt(X, M[0].a.el, M[0].a.w / 2, M[0].K.belt, 0);
        if (!(await C.wait(400))) return;
      }
      M.forEach((m) => C.pose(m.a, 6, m.a.d));
      await Promise.all(M.map((m) => exitLeg(C, m.a, gg, X.side)));
    });
  },
  // Friday: the fooling goes on by the standing tree (small).
  async foolStroll(X) {
    const tree = ensureTree(X), on = decorOn(X, tree, 130);
    const stopX = on ? on.box.x - 20 : 0;
    return groupWalk(X, X.P.members, {
      legs: on ? [on.leg] : null, speed: 56, marks: { frame: 0, y: 26 },
      stops: (L, M) => [stopOn(X, on, stopX, async (C, M) => {
        if (X.P.wild) { M.forEach((m) => C.pose(m.a, 6, m.a.d)); return C.wait(700); }
        return hopsInPlace(X, C, M, 2);
      }, M.length)],
    });
  },
  // Friday evening: two grown fools at the tree by lantern, no child.
  async lanternFools(X) {
    const tree = ensureTree(X), on = decorOn(X, tree);
    const stopX = on ? on.box.x - 20 : 0;
    return groupWalk(X, X.P.members, {
      legs: on ? [on.leg] : null, speed: 46,
      dressM: (C, M) => wearFrame(M[0].a.el, X.S.lantern, 20, 18, "lantern", 0),
      stops: (L, M) => [stopOn(X, on, stopX, async (C, M) => {
        M.forEach((m) => C.pose(m.a, 6, on ? Math.sign(on.box.x + on.box.w / 2 - m.a.x) || m.a.d : m.a.d));
        return C.wait(1200);
      }, M.length)],
    });
  },
  // Saturday and Sunday by day: children's carnival (small).
  async children(X) {
    const tree = ensureTree(X), on = decorOn(X, tree, 130), sp = standPlace(X, on), gg = sp.leg, d0 = legDir(gg);
    const { run } = X;
    return castPass(run, { side: X.side, legs: sp.legs, speed: 58, cycle: 480 }, async (C) => {
      const kids = membersOf(X, C, X.P.members), spec = actorOf(X, C, "child");
      const xs = on ? decorSpots(gg, on.box, [-1, -1, 1, 1], gapP(X)) : bottomSpots(X.side, 4, innerWidth, gapP(X));
      const face = (i) => (i === 3 ? Math.sign(xs[2] - xs[3]) || -d0 : d0);
      const all = [...kids, spec];
      const ok = await Promise.all(all.map((m, i) => placeAt(C, m.a, gg, xs[i], face(i), 6)));
      if (!ok.every(Boolean)) return;
      if (!X.P.wild) {
        if (!(await hopsInPlace(X, C, kids, 3))) return;
        C.pose(spec.a, 4, face(3));
        if (!(await C.wait(350))) return;
        C.pose(spec.a, 6, face(3));
      }
      if (!(await C.wait(500))) return;
      await Promise.all(all.map((m) => exitLeg(C, m.a, gg, X.side)));
    });
  },
  // Weekend evening: children gone; a grown fool walks home past the tree.
  async walkHome(X) {
    const tree = ensureTree(X), on = decorOn(X, tree);
    const stopX = on ? on.box.x - 20 : 0;
    return groupWalk(X, ["fool"], {
      legs: on ? [on.leg] : null, speed: 50,
      stops: () => [stopOn(X, on, stopX, async (C, M) => {
        if (on) C.pose(M[0].a, 6, Math.sign(on.box.x + on.box.w / 2 - M[0].a.x) || M[0].a.d);
        nod(X.run, M[0].a);
        return C.wait(900);
      })],
    });
  },
  // Monday in the small hours and at dawn: the masked fools line up.
  async gather(X) {
    const tree = ensureTree(X), on = decorOn(X, tree, 130), sp = standPlace(X, on), gg = sp.leg, d0 = legDir(gg);
    const { run } = X;
    return castPass(run, { side: X.side, legs: sp.legs, speed: 58, cycle: 480 }, async (C) => {
      const M = membersOf(X, C, X.P.members);
      const raw = on ? decorSpots(gg, on.box, M.map(() => -d0), gapP(X)) : bottomSpots(X.side, M.length, innerWidth, gapP(X));
      const xs = [...raw].sort((a, b) => (b - a) * d0);
      for (let i = 0; i < M.length; i++) {
        if (!(await placeAt(C, M[i].a, gg, xs[i], d0, 6))) return;
        if (!(await C.wait(200))) return;
      }
      C.pose(M[0].a, 7, d0);
      markAt(X, M[0].a.el, M[0].a.w / 2, M[0].K.belt, 0);
      if (!(await C.wait(700))) return;
      M.forEach((m) => C.pose(m.a, 6, d0));
      if (!(await C.wait(600))) return;
      await Promise.all(M.map((m) => exitLeg(C, m.a, gg, d0)));
    });
  },
  // Monday: the Narrensprung, hopping line with bells; a sweet for the answering child.
  async leap(X) {
    ensureTree(X);
    const { run, S, P } = X;
    if (!P.hop) return groupWalk(X, P.members, { speed: 58, marks: { frame: 0, y: 26 } });
    const real = routeLegs(X), LL = real || [edgeLeg(X.side, 30)];
    return castPass(run, { side: X.side, legs: real, speed: 70, cycle: 480 }, async (C) => {
      const M = membersOf(X, C, P.members), nb = actorOf(X, C, "neighbour"), kid = actorOf(X, C, "child"), gA = gapOf(X);
      const sg = LL.length > 1 ? 1 : 0, sL = LL[sg], sd = legDir(sL);
      const stopX = sL.x0 + sd * Math.abs(sL.x1 - sL.x0) * 0.45;
      const ok0 = await Promise.all([
        placeAt(C, kid.a, real ? sL : null, onLeg(sL, stopX + sd * gA), -sd, 6),
        placeAt(C, nb.a, real ? sL : null, onLeg(sL, stopX + sd * 2 * gA), -sd, 6),
      ]);
      if (!ok0.every(Boolean)) return;
      const pts = [];
      LL.forEach((g, gi) => {
        const d = legDir(g), len = Math.abs(g.x1 - g.x0), n = Math.max(1, Math.round(len / P.hopStep));
        for (let i = 1; i <= n; i++) pts.push({ leg: gi, x: g.x0 + d * (len * i) / n });
        if (gi === sg) pts.push({ leg: gi, x: stopX });
      });
      pts.sort((a, b) => (a.leg - b.leg) || legDir(LL[a.leg]) * (a.x - b.x));
      const targets = (i) => {
        const seen = [];
        for (const p of pts) {
          const s = trailSpot(LL, p.leg, p.x, i * gA), t = { leg: s.leg, x: s.x, y: LL[s.leg].y }, last = seen[seen.length - 1];
          if (!last || last.leg !== t.leg || Math.abs(last.x - t.x) > 10) seen.push(t); else seen[seen.length - 1] = t;
        }
        return seen;
      };
      const T = M.map((m, i) => targets(i));
      const legDist = [0];
      for (let g = 1; g < LL.length; g++) legDist[g] = legDist[g - 1] + Math.abs(LL[g - 1].x1 - LL[g - 1].x0);
      const routeDist = (t) => legDist[t.leg] + (legDir(LL[t.leg]) > 0 ? t.x - LL[t.leg].x0 : LL[t.leg].x0 - t.x);
      // each member's stop target: the nearest target to its trail spot
      // (the stop point itself may have merged with a hop point)
      const idx = M.map((m, i) => { const ss = trailSpot(LL, sg, stopX, i * gA), sd0 = routeDist({ leg: ss.leg, x: ss.x }); let j = 0, bd = Infinity; T[i].forEach((t, k) => { const d = Math.abs(routeDist(t) - sd0); if (d < bd) { bd = d; j = k; } }); return j; });
      // spread the line along the first leg, a gap apart, squeezed only if short
      const firstLen = Math.abs(LL[0].x1 - LL[0].x0), pSpan = (M.length - 1) * gA, pScale = pSpan > 0 ? Math.min(1, Math.max(0, firstLen - 20) / pSpan) : 1;
      const placeDist = M.map((m, i) => 20 + (M.length - 1 - i) * gA * pScale);
      const from = M.map((m, i) => { const j = T[i].findIndex((t) => routeDist(t) >= placeDist[i] + 4); return j < 0 ? T[i].length - 1 : j; });
      const ok1 = await Promise.all(M.map((m, i) => placeAt(C, m.a, real ? LL[0] : null, LL[0].x0 + legDir(LL[0]) * placeDist[i], legDir(LL[0]), 6)));
      if (!ok1.every(Boolean)) return;
      const hopSeq = async (m, i, fromK, to) => {
        const a = m.a;
        for (let k = fromK; k < to; k++) {
          const t = T[i][k];
          if (!(await C.jump(a, t.x, t.y, 11, 4, P.hopMs))) return false;
          if (k % 2 === 0) markAt(X, a.el, a.w / 2, m.K.belt, 0);
        }
        return true;
      };
      let r = await Promise.all(M.map((m, i) => hopSeq(m, i, from[i], idx[i] + 1)));
      if (!r.every(Boolean)) return;
      M.forEach((m) => C.pose(m.a, 6, m.a.d));
      const hero = M[0];
      C.pose(hero.a, 7, sd);
      markAt(X, hero.a.el, hero.a.w / 2, 6, 1);
      if (P.sweet) {
        const tp = C.toss(S.sweet, 0, { x: hero.a.x + sd * 16, y: hero.a.y - hero.a.h + 26 }, { x: kid.a.x, y: kid.a.y - 8 }, 14, 620);
        C.pose(kid.a, 4, -sd);
        const hj = await C.jump(kid.a, kid.a.x, kid.a.y, 10, 4, 420);
        await tp;
        if (!hj) return;
        C.pose(kid.a, 6, -sd);
      }
      await Promise.all([C.exit(kid.a, sd), C.exit(nb.a, sd)]);
      if (!(await C.wait(800))) return;
      r = await Promise.all(M.map((m, i) => hopSeq(m, i, idx[i] + 1, T[i].length)));
      if (!r.every(Boolean)) return;
      const dl = legDir(LL[LL.length - 1]);
      await Promise.all(M.map((m) => C.exit(m.a, dl)));
    });
  },
  // Monday dusk/evening: troupe walks home.
  async homeward(X) {
    ensureTree(X);
    return groupWalk(X, X.P.members, { speed: 44, marks: { frame: 0, y: 26 } });
  },
  // Tuesday by day (show's own order): grown fools on their last round.
  async lastRound(X) {
    const on = propLeg(X.run, null, ROOM);
    const stopX = on ? on.leg.x0 + legDir(on.leg) * Math.abs(on.leg.x1 - on.leg.x0) * 0.55 : 0;
    return groupWalk(X, X.P.members, {
      legs: on ? [on.leg] : null, speed: 42, slip: false,
      stops: (L, M) => [stopOn(X, on, stopX, async (C, M) => {
        M.forEach((m) => C.pose(m.a, 6, m.a.d));
        if (X.P.stamp && !X.P.wild) return hopsInPlace(X, C, M, 1, 7);
        return C.wait(700);
      }, M.length)],
    });
  },
  // Tuesday dusk/evening: covered bundle carried in mock mourning, laid down.
  async burial(X) {
    const { run } = X, on = propLeg(run, null, ROOM);
    const stopX = on ? on.leg.x0 + legDir(on.leg) * Math.abs(on.leg.x1 - on.leg.x0) * 0.55 : 0;
    let laid = null;
    const unlay = (fade) => {
      if (!laid) return;
      const el = laid.el;
      laid = null;
      if (fade && el.isConnected) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-out" });
      run.later(320, () => el.remove());
    };
    return groupWalk(X, X.P.members, {
      legs: on ? [on.leg] : null, speed: 40, carry: [0, 1], slip: false,
      halt: () => unlay(true),
      dressM: (C, M) => { M[0].bundleBox = wearFrame(M[0].a.el, X.S.bundle, -14, 22, "bundle", 0); },
      stops: (L, M) => [stopOn(X, on, stopX, async (C, M) => {
        const d0 = M[0].a.d;
        if (M[0].bundleBox) { M[0].bundleBox.remove(); M[0].bundleBox = null; }
        delete M[0].a.carry; delete M[1].a.carry;
        const b = C.actor(X.S.bundle, "bundle", {});
        const at = C.actors.indexOf(b);
        if (at >= 0) C.actors.splice(at, 1);
        laid = b;
        C.place(b, M[0].a.x - d0 * Math.round(gapOf(X) / 2), M[0].a.y, d0);
        C.pose(b, 0, d0);
        M.forEach((m) => C.pose(m.a, 6, m.a.d));
        if (!(await C.wait(3400))) return false;
        const el = laid.el;
        laid = null;
        const faded = await C.move(el, [{ opacity: 1 }, { opacity: 0 }], 600);
        el.remove();
        return faded;
      }, M.length)],
    });
  },
  // Ash Wednesday by day: the empty purses are washed at the well.
  async washing(X) {
    const { run } = X, well = ensureWell(X, true), on = decorOn(X, well, 130), sp = standPlace(X, on), gg = sp.leg;
    return castPass(run, { side: X.side, legs: sp.legs, speed: 55, cycle: 480 }, async (C) => {
      const M = membersOf(X, C, X.P.members);
      M.forEach((m) => wearFrame(m.a.el, X.S.purse, 20, 20, "purse", 0));
      const xs = on ? decorSpots(gg, on.box, [-1, -1, 1], gapP(X), 10) : bottomSpots(X.side, 3, innerWidth);
      const ok = await Promise.all(M.map((m, i) => placeAt(C, m.a, gg, xs[i], Math.sign(sp.cx - xs[i]) || X.side, i === 0 ? 7 : 6)));
      if (!ok.every(Boolean)) return;
      if (!(await C.hold(M.map((m) => [m.a, 7]), 800))) return;
      markAt(X, M[0].a.el, M[0].a.w / 2, 2, 2);
      if (!(await C.hold(M.map((m, i) => [m.a, i === 0 ? 7 : 6]), 2400))) return;
      if (!(await C.hold(M.map((m) => [m.a, 6]), 600))) return;
      await Promise.all(M.map((m) => exitLeg(C, m.a, gg, X.side)));
    });
  },
  // Ash Wednesday evening: washers take their purses and leave.
  async leaveWell(X) {
    const { run } = X, well = ensureWell(X, true), on = decorOn(X, well), sp = standPlace(X, on), gg = sp.leg;
    return castPass(run, { side: X.side, legs: sp.legs, speed: 52, cycle: 480 }, async (C) => {
      const M = membersOf(X, C, X.P.members);
      M.forEach((m) => wearFrame(m.a.el, X.S.purse, 20, 20, "purse", 0));
      const xs = on ? decorSpots(gg, on.box, [-1, 1], gapP(X)) : bottomSpots(X.side, 2, innerWidth);
      const ok = await Promise.all(M.map((m, i) => placeAt(C, m.a, gg, xs[i], Math.sign(sp.cx - xs[i]) || X.side, 7)));
      if (!ok.every(Boolean)) return;
      if (!(await C.wait(800))) return;
      await Promise.all(M.map((m) => exitLeg(C, m.a, gg, X.side)));
    });
  },
};

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.fn || (run.fn = { seq: 0 });
  const D = diaryOf(run, "fnDate");
  const P = plan(ctx), X = { run, ctx, S, P, st, D, look: LOOKS.of(ctx), side: st.seq++ % 2 ? -1 : 1 };
  if (!(await run.settle(1500))) return;
  const fn = PLAY[P.scene];
  if (fn) await fn(X);
  await run.sleep(350);
}

defineSeason({
  id: "fastnacht-de",
  name: "Fasnet",
  since: "0.3.3",
  aka: ["Schwäbisch-alemannische Fastnacht", "Fasnacht"],
  cultures: ["germany"],
  date: DATE.westernEaster(-52, 6),
  region: ["Baden-Württemberg", "Bavaria"],
  parts: { lead: { days: 1 }, after: { days: 1 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the fool", select: '[data-sf-actor="fool"]' },
    decor: { name: "the fools' tree", id: "tree", min: 1 },
  },
  internals: {
    FN_PAL, FOOL, WHITE, WITCH, CHILD, PEOPLE, WASHER, NIGHTY, WELL, TREE, CAKES, PEG, BUNDLE, MASK, ART, SCENES, KINDS,
    sprites, plan, sceneOf, legSpots, bottomSpots, decorSpots, stopSpot, CARRY,
  },
});
} // end of the show's own code
}
