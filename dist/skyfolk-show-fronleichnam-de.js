// Skyfolk 0.3.2, show file "fronleichnam-de": built from src/seasons/fronleichnam-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "fronleichnam-de";
export const helpers = ["diary","props","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, blankFirst, cast, castPass, cell, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, firstBox, frameHtml, grid, lampsLit, lazyArt, onActor, onCardEl, out, pen, propLeg, propLive, propSet, puff, px, setFrame, snowTop, stamp, sway, sweat, westernEaster, windOf, zoneBox } = K;
{ // the show's own code
// fronleichnam-de: Fronleichnam (Corpus Christi, DE): petals sorted and a board picture the day before; at dawn petal pictures grow on a grass bed, then the procession crosses under its canopy

const FL_PAL = { ...PAL, p: "#e58bb0", P: "#c94f78", G: "#d9a521", g: "#b9c4c9", H: "#5a3d24", T: "#b04a32", B: "#4a4a52", C: "#e8dcc0", F: "#24471e" };
const FL_PALS = {
  makerW: { ...FL_PAL, H: "#6e4525", T: "#b04a32", B: "#33526e" },
  makerM: { ...FL_PAL, H: "#2e2522", T: "#3e6b7a", B: "#5e4a33" },
  child: { ...FL_PAL, H: "#7a5230", T: "#d9a03c", B: "#7a8a4a" },
  server: { ...FL_PAL, H: "#4a3421" },
  serverB: { ...FL_PAL, H: "#9a7a52", w: "#d7e2ea" },
  folW: { ...FL_PAL, H: "#8a6a4a", T: "#2f6e6a", B: "#2f6e6a" },
  folM: { ...FL_PAL, H: "#221a16", T: "#6e5136", B: "#3c3630" },
  canopy: { ...FL_PAL, H: "#4a3421", T: "#33415e", B: "#2c2c34" },
};

// Adult figure (14x20) facing right. Frames: 0-3 walk, 4 sit-pluck, 5 sit-sort, 6 kneel-trickle, 7 kneel-press, 8 stand, 9 kneel-watch.
function figure(o = {}) {
  const skirt = !!o.skirt, bun = !!o.bun, long = !!o.long;
  const frame = (kind) => {
    const g = grid(14, 20), [P, H, V] = pen(g);
    H(5, 9, 2, "s"); H(5, 9, 3, "s"); H(6, 9, 4, "s"); H(6, 8, 5, "s"); P(9, 3, "k");
    H(5, 9, 1, "H"); P(5, 2, "H"); P(4, 2, "H");
    if (bun) { P(4, 1, "H"); P(3, 1, "H"); P(3, 2, "H"); }
    if (long) { V(4, 3, 7, "H"); P(5, 6, "H"); P(5, 7, "H"); }
    H(6, 8, 6, "s");
    const torso = (y0) => { H(4, 10, y0, "T"); for (let y = y0 + 1; y <= y0 + 5; y++) H(5, 9, y, "T"); };
    const legWalk = (f) => {
      if (f === 0) { H(8, 9, 17, "B"); P(9, 18, "B"); H(10, 10, 19, "a"); H(5, 6, 17, "B"); H(5, 5, 18, "B"); P(4, 19, "a"); }
      else if (f === 2) { H(7, 8, 17, "B"); P(7, 18, "B"); P(7, 19, "a"); H(5, 6, 17, "B"); P(6, 18, "B"); H(11, 11, 19, "a"); P(10, 18, "B"); }
      else { H(6, 7, 17, "B"); H(8, 9, 17, "B"); H(6, 6, 19, "a"); H(9, 9, 19, "a"); if (f === 1) { P(7, 18, "B"); P(8, 18, "B"); } }
      if (skirt) { H(4, 10, 13, "B"); H(4, 11, 14, "B"); H(4, 11, 15, "B"); H(5, 10, 16, "s"); }
    };
    const armDown = (fx) => { V(9, 8, 11, "T"); P(10, 12, "s"); if (fx) P(4, 12, "s"); };
    if (kind <= 3) {
      torso(7); legWalk(kind);
      if (kind === 0) { H(9, 11, 9, "T"); P(11, 10, "s"); P(4, 11, "s"); }
      else if (kind === 2) { H(3, 5, 9, "T"); P(3, 10, "s"); P(10, 12, "s"); }
      else armDown(true);
    } else if (kind === 4 || kind === 5) {
      torso(7); H(5, 9, 13, "T"); H(4, 10, 14, skirt ? "B" : "T");
      H(3, 11, 17, "B"); H(4, 10, 18, "B"); H(3, 4, 19, "a"); H(10, 11, 19, "a"); P(7, 19, "B");
      if (kind === 4) { H(9, 10, 13, "s"); P(11, 12, "s"); P(11, 13, "p"); P(10, 14, "r"); P(5, 13, "s"); }
      else { H(9, 12, 12, "T"); P(12, 13, "s"); P(13, 14, "y"); P(5, 14, "s"); }
    } else if (kind === 6 || kind === 7 || kind === 9) {
      torso(7); H(5, 9, 13, "T");
      H(7, 9, 16, "B"); H(7, 9, 17, "B"); P(8, 18, "B"); H(3, 6, 19, "B"); P(2, 19, "a"); P(9, 18, "a");
      if (skirt) { H(4, 10, 15, "B"); H(4, 10, 16, "B"); }
      if (kind === 6) { H(9, 12, 10, "T"); P(12, 11, "s"); P(13, 12, "s"); P(6, 13, "s"); }
      else if (kind === 7) { H(9, 11, 12, "T"); P(11, 13, "s"); P(12, 14, "s"); P(6, 13, "s"); P(7, 14, "s"); }
      else { H(7, 9, 13, "s"); P(7, 14, "s"); }
    } else { // 8 stand
      torso(7); H(5, 9, 13, "B"); if (skirt) { H(4, 11, 14, "B"); H(5, 10, 15, "B"); H(6, 9, 16, "s"); }
      H(6, 7, 17, "B"); H(9, 10, 17, "s"); if (!skirt) H(9, 10, 17, "B");
      H(6, 6, 19, "a"); H(10, 10, 19, "a"); armDown(true);
    }
    return out(g);
  };
  return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(frame);
}
const MAKER_W = figure({ skirt: true, bun: true, long: true });
const MAKER_M = figure({});
const FOL_W = figure({ skirt: true, long: true });
const FOL_M = figure({});

// Child (10 x 13): frame 0 sits plucking, frame 1 kneels.
function childFigure() {
  const frame = (kind) => {
    const g = grid(10, 13), [P, H] = pen(g);
    H(3, 6, 1, "s"); H(3, 6, 2, "s"); H(4, 6, 3, "s"); P(6, 2, "k");
    H(3, 6, 0, "H"); P(3, 1, "H");
    H(3, 7, 4, "T"); H(3, 7, 5, "T"); H(3, 7, 6, "T"); H(3, 7, 7, "T");
    if (kind === 0) { H(2, 8, 9, "B"); H(3, 7, 10, "B"); P(2, 11, "a"); P(7, 11, "a"); P(7, 8, "s"); P(8, 8, "p"); P(3, 8, "s"); }
    else { H(5, 7, 9, "B"); H(2, 5, 11, "B"); P(2, 12, "a"); P(7, 8, "s"); P(8, 9, "s"); }
    return out(g);
  };
  return [0, 1].map(frame);
}
const CHILD = childFigure();

// Server (12x16), bell raised. Frames: 0-3 walk.
function serverFigure() {
  const frame = (kind) => {
    const g = grid(12, 16), [P, H, V] = pen(g);
    H(4, 7, 1, "s"); H(4, 7, 2, "s"); H(5, 7, 3, "s"); P(7, 2, "k");
    H(4, 7, 0, "H"); P(4, 1, "H");
    for (let y = 4; y <= 7; y++) H(3, 8, y, "w");
    H(3, 8, 8, "l"); for (let y = 9; y <= 12; y++) H(3, 8, y, "w");
    V(3, 4, 12, "g"); V(8, 4, 12, "g");
    H(8, 9, 5, "w"); P(10, 5, "s"); P(10, 4, "G"); H(9, 11, 5, "G"); P(10, 6, "y"); P(3, 8, "s");
    if (kind === 0) { H(5, 6, 14, "w"); P(7, 15, "a"); H(3, 4, 14, "w"); P(3, 15, "a"); }
    else if (kind === 2) { H(6, 7, 14, "w"); P(6, 15, "a"); H(3, 4, 14, "w"); P(2, 15, "a"); }
    else { H(4, 5, 14, "w"); H(6, 7, 14, "w"); P(4, 15, "a"); P(7, 15, "a"); }
    return out(g);
  };
  return [0, 1, 2, 3].map(frame);
}
const SERVER = serverFigure();

// Canopy group as ONE actor (48x27) facing right: cloth on four poles, two bearers behind the priest and two ahead, priest in white cope with the sunburst. Frames 0-3 step.
function canopyFigure() {
  const bearer = (g, cx, top, coat, skirt, phase, armDir, hair) => {
    const [P, H] = pen(g);
    H(cx - 2, cx + 1, top + 1, "s"); H(cx - 2, cx + 1, top + 2, "s"); P(cx + 1, top + 2, "k");
    H(cx - 2, cx + 1, top, hair); P(cx - 2, top + 1, hair);
    if (skirt) { P(cx - 3, top + 3, hair); P(cx - 3, top + 2, hair); }
    for (let i = 4; i <= 9; i++) H(cx - 2, cx + 2, top + i, coat);
    if (skirt) { H(cx - 3, cx + 3, top + 10, coat); H(cx - 3, cx + 3, top + 11, coat); H(cx - 2, cx + 2, top + 12, "s"); }
    else H(cx - 2, cx + 2, top + 10, "k");
    const feet = top + 17, legCh = skirt ? "s" : "k";
    const hem = top + (skirt ? 12 : 10);
    for (let y = hem + 1; y < feet; y++) { P(cx - 1, y, legCh); P(cx + 1, y, legCh); }
    if (phase === 0) { P(cx + 2, feet - 1, legCh); P(cx + 3, feet, "a"); P(cx - 3, feet, "a"); }
    else if (phase === 2) { P(cx - 2, feet - 1, legCh); P(cx - 3, feet, "a"); P(cx + 3, feet, "a"); }
    else { P(cx - 1, feet, "a"); P(cx + 2, feet, "a"); }
    P(cx + 3 * armDir, top + 5, armDir > 0 ? coat : "s"); P(cx + 3 * armDir, top + 6, "s");
    P(cx - 3 * armDir, top + 6, coat); P(cx - 3 * armDir, top + 8, "s");
  };
  const frame = (f) => {
    const g = grid(48, 27), [P, H, V] = pen(g);
    bearer(g, 9, 8, "T", false, (f + 0) % 4, 1, "k");
    bearer(g, 15, 9, "P", true, (f + 1) % 4, 1, "H");
    // priest (centre 22): white cope, gold clasp, hem sways with the step, no eye
    H(20, 24, 8, "s"); H(20, 24, 9, "s"); H(21, 24, 10, "s");
    H(20, 24, 7, "H"); P(20, 8, "H");
    H(19, 26, 11, "n"); H(19, 26, 12, "n"); H(19, 26, 13, "n");
    P(23, 11, "G");
    for (let y = 14; y <= 18; y++) H(19, 26, y, "w");
    const sway = f % 2 ? 1 : 0;
    H(19 - sway, 26 + sway, 19, "w"); H(19, 26 + sway, 20, "w"); H(20, 26, 21, "w"); H(20, 25, 22, "w");
    P(21, 23, "a"); P(24, 23, "a");
    // Sunburst front-right, a clear pixel all round (pole at x33).
    H(23, 27, 14, "w"); H(24, 27, 15, "w"); P(26, 16, "G");
    V(27, 13, 15, "G");
    P(27, 8, "G"); P(26, 9, "G"); P(29, 9, "G");
    H(26, 29, 10, "G"); H(26, 29, 11, "G"); H(26, 29, 12, "G");
    P(30, 10, "G"); P(30, 11, "G"); P(27, 13, "G");
    H(27, 28, 10, "n"); H(27, 28, 11, "n");
    bearer(g, 36, 8, "l", false, (f + 2) % 4, -1, "a");
    bearer(g, 41, 9, "e", true, (f + 3) % 4, -1, "H");
    H(23, 26, 0, "C"); H(12, 38, 1, "C"); H(11, 39, 2, "C"); H(11, 39, 3, "C"); H(11, 39, 4, "C");
    H(11, 39, 5, "G");
    V(12, 6, 14, "b"); V(18, 6, 15, "b"); V(33, 6, 14, "b"); V(38, 6, 15, "b");
    return out(g);
  };
  return [0, 1, 2, 3].map(frame);
}
const CANOPY = canopyFigure();

// Petal pictures (16x9, squashed as lying down), five growth steps; frame 0 is bare grass.
function motifFrame(kind, f) {
  const g = grid(16, 9), [P] = pen(g);
  const on = (x, y) => ((x * 3 + y * 7) % 9) < [-1, 2, 4, 7, 9][f];
  const put = (x, y, ch) => { if (on(x, y)) P(x, y, ch); };
  if (kind === "cross") {
    for (let y = 0; y <= 8; y++) for (const x of [7, 8]) put(x, y, (x + y) % 3 ? "n" : "w");
    for (let y = 3; y <= 4; y++) for (let x = 3; x <= 12; x++) put(x, y, (x * 2 + y) % 3 ? "n" : "w");
    put(7, 4, "G"); put(8, 4, "G");
  } else if (kind === "heart") {
    const rows = [[1, 4, 6], [1, 9, 11], [2, 1, 13], [3, 2, 13], [4, 3, 12], [5, 3, 12], [6, 4, 11], [7, 5, 10], [8, 6, 9]];
    for (const [y, a, b] of rows) for (let x = a; x <= b; x++) put(x, y, (x + y) % 4 === 0 ? "P" : (x + y) % 3 ? "r" : "p");
    put(5, 3, "n"); put(6, 3, "n");
  } else if (kind === "lamb") {
    const body = [[3, 2, 11], [4, 1, 12], [5, 1, 12], [6, 2, 11]];
    for (const [y, a, b] of body) for (let x = a; x <= b; x++) put(x, y, (x + y) % 3 ? "w" : "n");
    put(1, 3, "w"); put(2, 4, "w");
    for (let x = 12; x <= 15; x++) put(x, 2, "s"); for (let x = 12; x <= 15; x++) put(x, 3, "s");
    put(12, 2, "w"); put(15, 4, "s"); put(14, 3, "k"); put(13, 2, "w");
    for (const x of [4, 6, 9, 11]) { put(x, 7, "w"); put(x, 8, "k"); }
    put(8, 0, "y"); put(9, 0, "y"); put(10, 0, "y"); put(11, 1, "y"); put(12, 1, "y"); put(13, 0, "y");
  } else { // chalice and host
    for (const [x, y] of [[8, 0], [7, 1], [8, 1], [9, 1], [7, 2], [8, 2], [9, 2], [8, 3]]) put(x, y, "n");
    put(8, 0, "y"); put(6, 1, "G"); put(10, 1, "G"); put(6, 3, "G"); put(10, 3, "G");
    for (let x = 4; x <= 11; x++) put(x, 4, x >= 6 && x <= 9 ? "d" : "G");
    for (let x = 5; x <= 10; x++) put(x, 5, "G");
    for (let x = 6; x <= 9; x++) put(x, 6, "G");
    put(7, 7, "G"); put(8, 7, "G");
    for (let x = 4; x <= 11; x++) put(x, 8, "G");
  }
  return out(g);
}
const MOTIF_KINDS = ["heart", "cross", "lamb", "chalice"];
const MOTIFS = MOTIF_KINDS.map((k) => [0, 1, 2, 3, 4].map((f) => motifFrame(k, f)));

// Sorting table (42x20): frame 0 two crates, frame 1 three crates and a posy bowl.
function tableFrame(f) {
  const g = grid(42, 20), [P, H, V] = pen(g);
  const crate = (x, cols) => {
    H(x, x + 9, 5, cols[0]); H(x + 1, x + 8, 4, cols[1]); P(x + 2, 4, cols[2]); P(x + 5, 4, cols[0]); P(x + 7, 4, cols[1]);
    for (let y = 6; y <= 10; y++) H(x, x + 9, y, y % 2 ? "l" : "b");
    H(x, x + 9, 11, "b");
    V(x, 6, 11, "a"); V(x + 9, 6, 11, "a");
  };
  crate(2, ["r", "P", "y"]);
  crate(14, ["p", "n", "r"]);
  if (f >= 1) { crate(26, ["y", "n", "r"]); H(36, 39, 9, "u"); P(37, 7, "p"); P(38, 6, "r"); P(36, 8, "y"); }
  H(1, 40, 12, "l"); H(1, 40, 13, "b");
  V(4, 14, 19, "b"); V(37, 14, 19, "b"); H(3, 5, 19, "a"); H(36, 38, 19, "a");
  H(32, 35, 16, "g"); H(32, 35, 19, "u"); P(33, 14, "e"); P(34, 13, "e"); P(33, 12, "p");
  return out(g);
}
const TABLE = [tableFrame(0), tableFrame(1)];

// Boards (38x16): frame 0 half picture (step 2), frame 1 finished (step 4).
function boardsFrame(step) {
  const g = grid(38, 16), [P, H, V] = pen(g);
  for (let y = 3; y <= 10; y++) H(1, 36, y, y % 3 ? "l" : "b");
  H(1, 36, 3, "a"); H(1, 36, 10, "a"); V(1, 3, 10, "a"); V(36, 3, 10, "a");
  V(5, 11, 15, "b"); V(32, 11, 15, "b"); H(3, 7, 15, "a"); H(30, 34, 15, "a");
  const rows = out(g);
  return stamp(rows, MOTIFS[0][step], 11, 2);
}
const BOARDS = [boardsFrame(2), boardsFrame(4)];

// Young birch (11x24): white trunk, dark marks, branches with hanging leaves on the upper half.
function birchFrame() {
  const g = grid(11, 24), [P] = pen(g);
  for (const [y0, x1, y1] of [[6, 1, 4], [7, 9, 3], [10, 2, 8], [11, 8, 9], [14, 3, 12], [15, 7, 13]]) {
    for (let i = 0; i <= 3; i++) {
      const x = Math.round(5 + (x1 - 5) * i / 3), y = Math.round(y0 + (y1 - y0) * i / 3);
      P(x, y, "e");
      if (i > 0 && (x + y) % 2 == 0) P(x, y + 1, "y");
      if (i == 3) P(x - 1, y + 1, "y");
    }
  }
  for (const y of [5, 8, 11, 14]) { P(2, y, "y"); P(8, y + 1, "y"); P(4, y + 2, "e"); P(6, y + 2, "e"); }
  for (let y = 3; y <= 23; y++) P(5, y, "n");
  P(4, 9, "k"); P(6, 13, "k"); P(4, 17, "k"); P(6, 20, "k"); P(4, 21, "k");
  P(5, 23, "a"); P(4, 23, "b"); P(6, 23, "b"); P(3, 23, "b"); P(7, 23, "b");
  return out(g);
}
const BIRCH = [birchFrame()];

function fernFrame() {
    const g = grid(12, 4), [P] = pen(g);
  for (const [x, y, ch] of [[6, 3, "F"], [5, 2, "F"], [6, 2, "F"], [7, 2, "F"], [3, 1, "F"], [1, 1, "F"], [0, 2, "F"], [6, 1, "F"], [7, 0, "F"], [9, 1, "F"], [11, 2, "F"], [4, 1, "e"], [5, 1, "e"], [7, 1, "e"], [8, 1, "e"], [2, 2, "e"], [8, 2, "e"]]) P(x, y, ch);
  return out(g);
}
const FERN = [fernFrame()];
function tarpFrame() {
  const g = grid(34, 15), [P, H, V] = pen(g);
  H(0, 33, 1, "g"); H(0, 33, 2, "g"); H(0, 33, 3, "g"); H(0, 33, 4, "k");
  V(1, 5, 14, "b"); V(32, 5, 14, "b"); H(25, 33, 5, "g");
  P(8, 2, "n"); P(20, 3, "n");
  return out(g);
}
const TARP = [tarpFrame()];

// Hand lantern (7 x 10), worn at a figure's hand in fog and at night.
function lanternFrame() {
  const g = grid(7, 10), [P, H] = pen(g);
  P(3, 0, "k"); H(2, 4, 1, "k"); H(2, 4, 2, "G"); P(2, 3, "G"); P(4, 3, "G");
  H(2, 4, 4, "y"); P(3, 4, "n"); H(2, 4, 5, "y"); P(3, 5, "n"); H(2, 4, 6, "y"); P(3, 6, "n");
  H(1, 5, 7, "k"); H(2, 4, 8, "G"); P(3, 9, "k");
  return out(g);
}
const LANTERN = [lanternFrame()];

const ART = {
  makerW: { frames: MAKER_W, pal: FL_PALS.makerW },
  makerM: { frames: MAKER_M, pal: FL_PALS.makerM },
  child: { frames: CHILD, pal: FL_PALS.child },
  server: { frames: SERVER, pal: FL_PALS.server },
  serverB: { frames: SERVER, pal: FL_PALS.serverB },
  folW: { frames: FOL_W, pal: FL_PALS.folW },
  folM: { frames: FOL_M, pal: FL_PALS.folM },
  canopy: { frames: CANOPY, pal: FL_PALS.canopy },
  heart: { frames: MOTIFS[0], pal: FL_PAL, ring: false },
  cross: { frames: MOTIFS[1], pal: FL_PAL, ring: false },
  lamb: { frames: MOTIFS[2], pal: FL_PAL, ring: false },
  chalice: { frames: MOTIFS[3], pal: FL_PAL, ring: false },
  table: { frames: TABLE, pal: FL_PAL },
  boards: { frames: BOARDS, pal: FL_PAL },
  birch: { frames: BIRCH, pal: FL_PAL },
  fern: { frames: FERN, pal: FL_PAL, ring: false },
  tarp: { frames: TARP, pal: FL_PAL },
  lantern: { frames: LANTERN, pal: FL_PAL },
};
for (const [k, sn] of [["makerW", "makerWSnow"], ["makerM", "makerMSnow"], ["child", "childSnow"], ["server", "serverSnow"], ["folW", "folWSnow"], ["folM", "folMSnow"]]) ART[sn] = { frames: snowTop(ART[k].frames, { rel: true }), pal: ART[k].pal, ring: false };
const sprites = lazyArt(ART);

const PROC_SPEED = 36;
// Pick limits = leg limits (propLeg room); carpet 120px = zoneBox/propLeg floor.
const CARPET_MIN_W = 120, CARPET_ROOM = 46, TABLE_MIN_W = 130, TABLE_ROOM = 50, BOARDS_MIN_W = 130, BOARDS_ROOM = 44;
function plan(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, wind = windOf(ctx);
  if (ctx.part === "lead") {
    return {
      scene: c >= 4 ? "boards" : "sort",
      child: c >= 2, crates: c >= 1 ? 1 : 0,
      boardFrame: c >= 5 ? 1 : 0, lamp: lampsLit(ctx), wind,
      tarp: f === "rain" || f === "exceptional", stray: false, fogSlow: f === "fog",
    };
  }
  if (ctx.part === "day" && c === 1) {
    const total = Math.max(0, Math.min(16, Math.floor(+st.carpet || 0)));
    const pic = Math.min(3, Math.floor(Math.min(total, 15) / 4));
    const from = total >= 16 ? 4 : total - pic * 4;
    return {
      scene: "lay", pic, from, total, wind,
      tarp: f === "rain" || f === "exceptional", snow: f === "snow",
      stray: wind >= 2, fogSlow: f === "fog", lamp: lampsLit(ctx),
    };
  }
  if (ctx.part === "day" && c === 2) {
    return { scene: "procession", wind, tarp: false, stray: false, fogSlow: false, snow: f === "snow", lamp: lampsLit(ctx), speed: PROC_SPEED };
  }
  return { scene: null, wind };
}

// Geometry from the decoration's real box (pure).
function zoneX(box,i,n=4) { return box.x+((i+0.5)*box.w)/n; }
function flankSpots(box,card,gap=18) {
  const raw = [box.x-gap,box.x+box.w+gap,box.x-gap-32,box.x+box.w+gap+32],out = [];
  for (const x of raw) {
    if (x < card.l+8 || x > card.r-8 || out.some((o) => Math.abs(o-x) < 24)) continue;
    out.push(Math.round(x));
  }
  return out;
}
function assignFlank(box,card,names) {
  const spots = flankSpots(box,card);
  return names.flatMap((name,i) => (spots[i] != null ? [{ name,x: spots[i] }] : []));
}
function carpetWFor(cardW) { return Math.max(104,Math.min(cardW-16,Math.max(150,Math.round(cardW*0.66)))); }
function picCount(w) { return w < 120 ? 3 : 4; }
function birchRects(card,cardW,birchW) {
  if (cardW < carpetWFor(cardW)+44) return [];
  return [{ x: card.l+4,w: birchW },{ x: card.r-4-birchW,w: birchW }];
}
// Birch-free stretches of a card (birch zones +9px).
function freeSegs(card,birches=[]) {
  const bad = birches.map((b) => [b.x-9,b.x+b.w+9]).sort((a,b) => a[0]-b[0]), segs = [];
  let a = card.l+8;
  const bnd = card.r-8;
  for (const [x0,x1] of bad) {
    if (x0 > a) segs.push([a,Math.min(x0,bnd)]);
    a = Math.max(a,x1);
    if (a > bnd) break;
  }
  if (a <= bnd) segs.push([a,bnd]);
  return segs;
}
// Dawn makers: on card, clear of birches, >=20px apart.
function laySpots(box,card,pic,pics=4,birches=[]) {
  const Z = zoneX(box,Math.min(pic,pics-1),pics);
  const segs = freeSegs(card,birches);
  const pick = (pref,lo=-Infinity,hi=Infinity) => {
    let best = null,bd = Infinity;
    for (const [s0,s1] of segs) {
      const c0 = Math.max(s0,lo),c1 = Math.min(s1,hi);
      if (c0 > c1) continue;
      const v = Math.min(c1,Math.max(c0,pref)),d = Math.abs(v-pref);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  };
  let t = pick(Z-13,-Infinity,Z-4);
  if (t == null) t = pick(Z-13);
  let pr = pick(Z+13,Z+4,Infinity);
  if (pr == null) pr = pick(Z+13);
  if (t == null) t = Z-13;
  if (pr == null) pr = Z+13;
  if (pr-t < 20) {
    const q = pick(t+20,t+20,Infinity);
    if (q != null) pr = q;
    else { const q2 = pick(pr-20,-Infinity,pr-20); if (q2 != null) t = q2; }
  }
  return { Z,t: Math.round(t),pr: Math.round(pr) };
}
// Watcher places beside the carpet; empty where no room.
function watcherSpots(box,card,birches=[]) {
  const lb = birches.find((b) => b.x+b.w <= box.x),rb = birches.find((b) => b.x >= box.x+box.w);
  const lo = lb ? lb.x+lb.w+9 : card.l+8,hi = rb ? rb.x-9 : card.r-8,out = [];
  if (lo <= box.x-9) out.push(Math.round(Math.min(box.x-9,Math.max(lo,box.x-16))));
  if (hi >= box.x+box.w+9) out.push(Math.round(Math.max(box.x+box.w+9,Math.min(hi,box.x+box.w+16))));
  return out;
}
// Train slots; gaps never shrink, narrow cards drop members.
function procMembers(cardW,screenW) {
  const full = [{k:"server",slot:92,name:"serverA"},{k:"server",slot:66,name:"serverB"},{k:"canopy",slot:0,name:"canopy"},{k:"folW",slot:-66,name:"folW"},{k:"folM",slot:-92,name:"folM"}];
  const minimal = [{k:"server",slot:66,name:"serverA"},{k:"canopy",slot:0,name: "canopy"}];
  if (cardW == null) return screenW >= 620 ? full : minimal;
  if (cardW >= 200 && screenW >= 620) return full;
  if (cardW >= 150) return minimal;
  if (cardW >= 110) return [{k:"canopy",slot:0,name:"canopy"}];
  return [];
}
function procDir(day) {
  let h = 0;
  for (const ch of String(day||"")) h = (h*31+ch.charCodeAt(0)) >>> 0;
  return h % 2 ? 1 : -1;
}
function carpetStepsFor(P) {
  const steps = [0, 0, 0, 0];
  for (let i = 0; i < (P.pic || 0); i++) steps[i] = 4;
  steps[P.pic || 0] = P.scene === "procession" ? 4 : P.from;
  if (P.scene === "procession") return [4, 4, 4, 4];
  return steps;
}
// Diary steps spread over the pictures there are (4 a picture, last clamped).
function dawnPicFor(total, pics) {
  const t = Math.max(0, Math.min(pics * 4, Math.floor(+total || 0)));
  const pic = Math.min(pics - 1, Math.floor(t / 4));
  return { pic, from: t >= pics * 4 ? 4 : t - pic * 4 };
}
// Walk places in front of the finished carpet (16px apart, clear of birches/carpet; null = stay home).
function walkSpots(box, card, birches, holderX, tHome, prHome) {
  const clear = (x) => x >= card.l + 8 && x <= card.r - 8 && birches.every((b) => x < b.x - 9 || x > b.x + b.w + 9)
    && (x + 7 <= box.x - 2 || x - 7 >= box.x + box.w + 2);
  const offs = [16, 9, 24, 32];
  const cand = (leftFirst, home) => [...(leftFirst ? offs.map((o) => box.x - o) : offs.map((o) => box.x + box.w + o)),
    ...(leftFirst ? offs.map((o) => box.x + box.w + o) : offs.map((o) => box.x - o)), ...home].map(Math.round);
  const pick = (cands, occupied) => cands.find((x) => clear(x) && occupied.every((o) => Math.abs(o - x) >= 16)) ?? null;
  const t = pick(cand(true, [tHome - 36, prHome + 36]), [holderX, prHome].filter((v) => v != null));
  const pr = pick(cand(false, [prHome + 36, tHome - 36]), [holderX, t != null ? t : tHome].filter((v) => v != null));
  return { t, pr };
}
// Wind drift: side with room in sx's birch-free stretch, less where short.
function petalDrift(sx, card, birches = [], lo = null, hi = null) {
  const segs = freeSegs(card, birches);
  let seg = segs.find((s) => sx >= s[0] && sx <= s[1]) || segs[0] || [card.l + 8, card.r - 8];
  const x = Math.min(seg[1], Math.max(seg[0], sx));
  const dir = seg[1] - x >= x - seg[0] ? 1 : -1;
  const far = Math.max(6, Math.min(68, (dir > 0 ? seg[1] - x : x - seg[0]) - 4));
  let target = x + dir * far - dir * 4;
  if (lo != null) target = Math.max(lo, target);
  if (hi != null) target = Math.min(hi, target);
  return { dir, far, drifts: [36, 52, 68].map((d) => Math.round((d * far) / 68)), target: Math.round(target) };
}
// Bottom-edge stretch around the stage carpet.
function bottomSeg(box, card, side) {
  const segW = Math.min(card.r - card.l, box.w + 320);
  const a = Math.max(card.l, Math.min(box.x + box.w / 2 - segW / 2, card.r - segW));
  return side > 0 ? [a, a + segW] : [a + segW, a];
}

const PETAL_COLOURS = [["#c93a3a", "#e58bb0", "#c94f78"], ["#f2eee2", "#e8dcc0", "#d9a521"], ["#f2eee2", "#e8e4da"], ["#d9a521", "#f2c94c", "#f2eee2"]];
function pickWideCard(run, minW, minRoom) {
  const cards = DECOR.forPass(run.owner).filter((cd) => cd.width >= minW && (cd.room != null ? cd.room : cd.top - KEEP.y) >= minRoom);
  if (!cards.length) return null;
  return blankFirst(cards.slice().sort((a, b) => b.width - a.width), { w: minW, up: minRoom })[0];
}
function dressOf(run, S, look, snowKey, umbrella, o2 = {}) {
  return (el) => {
    const o = { glow: o2.glow === undefined ? 84 : o2.glow };
    if (snowKey) o.strips = { snow: S[snowKey] };
    if (umbrella) o.umbrella = umbrella;
    if (o2.mouth) o.mouth = o2.mouth;
    if (o2.sweat === false) o.sweat = false;
    LOOKS.dress(run, el, look, o);
  };
}
function wearLantern(run, a, x, y) {
  if (a) run.wear(a.el, sprites().lantern, x, y, "lantern");
}
const fadeA = async (C, a, ms = 900) => {
  const ok = await C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
  if (ok) a.el.style.opacity = "";
  return ok;
};
const fadeOutA = async (C, a, ms = 1100) => {
  const ok = await C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
  if (ok) a.el.style.opacity = "0";
  return ok;
};
const fadeCast = (C, cast, ms) => Promise.all(cast.map((a) => fadeOutA(C, a, ms))).then((v) => v.every(Boolean));
// Leg on prop d's own card.
function ownPropLeg(run, d, spec, card, room) {
  const on = propLeg(run, d, room);
  if (on && on.box) return on;
  const box = firstBox(d), c = box ? box.card : card;
  if (!c) return on;
  return { leg: { c, x0: c.l + 26, x1: c.r - 26, y: c.top - (c.cap ? 2 : 0) }, box: box || (spec ? zoneBox(spec, c) : null) };
}
const fadeEl = (run, el, ms = 700) => (!el || !el.isConnected ? Promise.resolve(true)
  : run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: "ease-out", fill: "forwards" }).finished
    .then(() => { el.remove(); return true; }, () => { el.remove(); return false; }));
// The bottom-edge prop stays from scene to scene; it fades once, when no further scene fits the window.
async function stageRest(run, el) {
  if (!el || run.left() > 12000) return;
  run.flOver = true;
  await fadeEl(run, el);
}
const stageIn = (run, el) => { run.stage.appendChild(el); run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }); };
function clearStage(run) {
  for (const k of ["flStage_table", "flStage_boards", "flStageCarpet"]) if (run[k] && run[k].isConnected) fadeEl(run, run[k], 500);
}
// Carpet 24px high: petal border, ferns, grass blades, snow dusting.
function carpetHtml(S, box, d) {
  const pics = d.pics || picCount(box.w);
  const border = "position:absolute;left:0;right:0;height:3px;background:repeating-linear-gradient(90deg,#e58bb0 0 3px,#f2eee2 3px 6px)";
  let h = `<div style="position:absolute;left:0;right:0;bottom:0;height:24px;background:#477d35"></div>`;
  h += `<div style="${border};top:0"></div><div style="${border};bottom:0;background-position-x:3px"></div>`;
  for (let i = 0; i <= pics; i++) {
    const x = Math.min(box.w - S.fern.w, Math.max(0, Math.round((i * box.w) / pics - S.fern.w / 2)));
    h += frameHtml(S.fern, 0, x, 3, { attrs: "data-fern" });
    h += frameHtml(S.fern, 0, x, 14, { attrs: "data-fern" });
  }
  for (const fx of [0.07, 0.19, 0.31, 0.44, 0.57, 0.69, 0.82, 0.94]) {
    const y = fx % 0.2 < 0.1 ? 11 : 15;
    h += `<div style="position:absolute;left:${Math.round(fx * box.w)}px;top:${y}px;width:2px;height:3px;background:#6aa84f"></div>`;
  }
  if (d.snow) for (const fx of [0.11, 0.29, 0.47, 0.63, 0.78, 0.9]) {
    h += `<div data-snow style="position:absolute;left:${Math.round(fx * box.w)}px;top:${fx % 0.3 < 0.15 ? 4 : 19}px;width:3px;height:2px;background:#f4f8fc"></div>`;
  }
  for (let i = 0; i < pics; i++) {
    const x = Math.round(((i + 0.5) * box.w) / pics - S[MOTIF_KINDS[i]].w / 2);
    h += frameHtml(S[MOTIF_KINDS[i]], d.steps[i], x, 7, { cls: "motif", attrs: `data-pic="${i}" data-step="${d.steps[i]}"` });
  }
  if (d.tarp) h += frameHtml(S.tarp, 0, Math.round(((Math.min(d.pic || 0, pics - 1) + 0.5) * box.w) / pics - S.tarp.w / 2), -16, { attrs: "data-tarp" });
  return h;
}
function makeCarpet(run, S, P, steps) {
  if (propLive(run.flCarpetD)) {
    propSet(run, run.flCarpetD, { steps: steps.slice(), tarp: P.tarp ? 1 : 0, pic: P.pic || 0, snow: P.snow ? 1 : 0, wind: P.wind }, false);
    return run.flCarpetMade;
  }
  const card = pickWideCard(run, CARPET_MIN_W, CARPET_ROOM);
  if (!card) return null;
  const w = carpetWFor(card.width);
  // Birches first (fixed at corners) so the carpet slides off them.
  if (card.width >= w + 44) {
    for (const zone of ["top-left", "top-right"]) {
      run.decorate({
        id: "fl-birch", zone, slide: false, w: S.birch.w, h: S.birch.h, inset: 4, sink: 2,
        pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { wind: P.wind },
        draw: (box) => {
          box.el.innerHTML = frameHtml(S.birch, 0, 0, 0);
          if (box.data.wind >= 2) sway(box.el.firstChild, box.data.wind, { origin: "50% 100%", k: 0.3 });
        },
      });
    }
  }
  const spec = {
    id: "fl-carpet", zone: "centre-top", at: 0.5, w, h: 24, inset: 8, sink: 3,
    pick: onCardEl(card.el), grow: (b) => fadeIn(b, P.fogSlow ? 2200 : 900), leave: fadeOut,
    data: { steps: steps.slice(), tarp: P.tarp ? 1 : 0, pic: P.pic || 0, snow: P.snow ? 1 : 0, pics: picCount(w), wind: P.wind },
    draw: (box) => {
      box.el.innerHTML = carpetHtml(S, box, box.data);
      if (box.data.wind >= 2) for (const el of box.el.querySelectorAll("[data-fern]")) sway(el, box.data.wind, { origin: "50% 100%", k: 0.4 });
    },
  };
  const d = run.decorate(spec);
  const made = { d, spec, card };
  run.flCarpetD = d;
  run.flCarpetMade = made;
  return made;
}
function petalEl(run, x, y, fixed, colour) {
  const el = document.createElement("div");
  el.dataset.stray = "1";
  if (fixed) el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:4px;height:4px;background:${colour || "#e58bb0"}`;
  run.stage.appendChild(el);
  return el;
}

function trickle(run, x, y, pic, fixed) {
  const cols = PETAL_COLOURS[pic] || PETAL_COLOURS[0];
  puff(run, x, y, { n: 3, spread: 5, colour: cols[Math.floor(Math.random() * cols.length)], ms: 560, dy: 22, fixed: !!fixed });
}

function flankMk(run, C, S, look, bx, spots, y, speed, umbrella) {
  const cast = [];
  const mk = (name, sp, snow, frame, mouth) => {
    const s = spots.find((o) => o.name === name);
    if (!s) return null;
    const a = C.actor(sp, name, { speed, dress: dressOf(run, S, look, snow, umbrella, { mouth }) });
    a.el.style.opacity = "0";
    const dir = s.x < bx.x + bx.w / 2 ? 1 : -1;
    C.place(a, s.x, y, dir);
    C.pose(a, frame, dir);
    cast.push(a);
    return a;
  };
  return { cast, mk };
}
async function sortScene(run, ctx, P, side) {
  const S = sprites(), look = LOOKS.of(ctx, { indoor: true });
  const card = pickWideCard(run, TABLE_MIN_W, TABLE_ROOM);
  let d = null, legObj = null, spec = null;
  if (propLive(run.flTableD)) {
    d = run.flTableD;
    propSet(run, d, { f: P.crates }, false);
    spec = run.flTableSpec || null;
    legObj = ownPropLeg(run, d, spec, card, TABLE_ROOM);
  } else if (card) {
    spec = {
      id: "fl-table", zone: "centre-top", at: 0.5, w: S.table.w, h: S.table.h, inset: 8, sink: 2,
      pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { f: P.crates },
      draw: (b) => { b.el.innerHTML = frameHtml(S.table, b.data.f, 0, 0); },
    };
    d = run.decorate(spec);
    run.flTableD = d;
    run.flTableSpec = spec;
    legObj = ownPropLeg(run, d, spec, card, TABLE_ROOM);
  }
  if (legObj) clearStage(run);
  const stageEl = legObj ? null : stagePic(run, S, "table", P.crates, false);
  return castPass(run, { side, legs: legObj ? [legObj.leg] : null, speed: 60, cycle: 520, jump: 0 }, async (C, legs) => {
    const fixed = !legs;
    const y = legs ? legs[0].y : innerHeight;
    const box = fixed ? null : (legObj.box || firstBox(d) || (spec ? zoneBox(spec, legObj.leg.c) : null));
    const bx = fixed ? { x: stageEl.getBoundingClientRect().left, w: S.table.w }
      : (box || { x: (legObj.leg.x0 + legObj.leg.x1) / 2 - S.table.w / 2, w: S.table.w });
    const cardRef = fixed ? { l: 0, r: innerWidth } : legObj.leg.c;
    // Plucking helper last to go, then sorter, then child if a place fits.
    const spots = assignFlank(bx, cardRef, ["makerW", "makerM", ...(P.child ? ["child"] : [])]);
    const { cast, mk } = flankMk(run, C, S, look, bx, spots, y, 60, null);
    const w = mk("makerW", S.makerW, "makerWSnow", 4, [3, 5]);
    const m = mk("makerM", S.makerM, "makerMSnow", 5, [3, 5]);
    const kid = mk("child", S.child, "childSnow", 0, [2, 4]);
    if (P.lamp) wearLantern(run, m || w, m ? 11 : 9, m ? 12 : 11);
    { const fades = await Promise.all(cast.map((a) => fadeA(C, a, 800)));
      if (!fades.every(Boolean)) return; }
    const holdList = (mf) => [[w, 4], [m, mf], [kid, 0]].filter(([a]) => a).map(([a, f]) => [a, f, a.d]);
    for (let k = 0; k < 3; k++) {
      if (w) trickle(run, w.x + w.d * 14, w.y - 14, 0, fixed);
      if (!await C.hold(holdList(k % 2 ? 4 : 5), 1100, 550)) return;
      if (m) trickle(run, m.x + m.d * 16, m.y - 14, 2, fixed);
      if (!await C.hold(holdList(5), 1100, 550)) return;
    }
    const ok = await fadeCast(C, cast, 900);
    await stageRest(run, stageEl);
    return ok;
  });
}

// Boards stand outdoors (outdoor looks, tarpaulin in rain/exceptional); trickling helper last to go.
async function boardsScene(run, ctx, P, side) {
  const S = sprites(), look = LOOKS.of(ctx);
  const card = pickWideCard(run, BOARDS_MIN_W, BOARDS_ROOM);
  let d = null, legObj = null, spec = null;
  if (propLive(run.flBoardsD)) {
    d = run.flBoardsD;
    propSet(run, d, { f: P.boardFrame, tarp: P.tarp ? 1 : 0 }, false);
    spec = run.flBoardsSpec || null;
    legObj = ownPropLeg(run, d, spec, card, BOARDS_ROOM);
  } else if (card) {
    spec = {
      id: "fl-boards", zone: "centre-top", at: 0.5, w: S.boards.w, h: S.boards.h, inset: 8, sink: 2,
      pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { f: P.boardFrame, tarp: P.tarp ? 1 : 0 },
      draw: (b) => { b.el.innerHTML = frameHtml(S.boards, b.data.f, 0, 0) + (b.data.tarp ? frameHtml(S.tarp, 0, 2, -14, { attrs: "data-tarp" }) : ""); },
    };
    d = run.decorate(spec);
    run.flBoardsD = d;
    run.flBoardsSpec = spec;
    legObj = ownPropLeg(run, d, spec, card, BOARDS_ROOM);
  }
  if (legObj) clearStage(run);
  const stageEl = legObj ? null : stagePic(run, S, "boards", P.boardFrame, P.tarp);
  return castPass(run, { side, legs: legObj ? [legObj.leg] : null, speed: 55, cycle: 520, jump: 0 }, async (C, legs) => {
    const fixed = !legs;
    const y = legs ? legs[0].y : innerHeight;
    const box = fixed ? null : (legObj.box || firstBox(d) || (spec ? zoneBox(spec, legObj.leg.c) : null));
    const bx = fixed ? { x: stageEl.getBoundingClientRect().left, w: S.boards.w }
      : (box || { x: (legObj.leg.x0 + legObj.leg.x1) / 2 - S.boards.w / 2, w: S.boards.w });
    const cardRef = fixed ? { l: 0, r: innerWidth } : legObj.leg.c;
    const spots = assignFlank(bx, cardRef, ["makerM", "makerW", ...(P.child ? ["child"] : [])]);
    const { cast, mk } = flankMk(run, C, S, look, bx, spots, y, 55, [7, -11]);
    const m = mk("makerM", S.makerM, "makerMSnow", 6, [3, 5]);
    const w = mk("makerW", S.makerW, "makerWSnow", 7, [3, 5]);
    const kid = mk("child", S.child, "childSnow", 1, [2, 4]);
    if (P.lamp) wearLantern(run, m || w, m ? 11 : 10, m ? 10 : 12);
    { const fades = await Promise.all(cast.map((a) => fadeA(C, a, 800)));
      if (!fades.every(Boolean)) return; }
    const holdList = (wf, mf) => [[w, wf], [m, mf], [kid, 1]].filter(([a]) => a).map(([a, f]) => [a, f, a.d]);
    for (let k = 0; k < 3; k++) {
      if (m) trickle(run, m.x + m.d * 16, m.y - 16, 0, fixed);
      if (!await C.hold(holdList(7, 6), 1200, 600)) return;
      if (!await C.hold(holdList(6, 7), 1200, 600)) return;
    }
    const ok = await fadeCast(C, cast, 900);
    await stageRest(run, stageEl);
    return ok;
  });
}

// No cards: scenery stays on the stage scene to scene in a window.
function stagePic(run, S, kind, f, tarp) {
  const sp = S[kind], key = "flStage_" + kind;
  let el = run[key];
  const html = frameHtml(sp, f, 0, 0) + (tarp ? frameHtml(S.tarp, 0, 2, -14, { attrs: "data-tarp" }) : "");
  if (el && el.isConnected) { el.innerHTML = html; return el; }
  el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.style.cssText = `position:fixed;left:50%;bottom:0;width:${sp.w}px;height:${sp.h}px;transform:translateX(-50%);pointer-events:none`;
  el.innerHTML = html;
  run[key] = el;
  stageIn(run, el);
  return el;
}

async function growPicture(run, C, D, P, x, y, fixed, d, steps, onStep, onStray) {
  const per = P.fogSlow ? 1500 : 950;
  for (let step = P.from + 1; step <= 4; step++) {
    trickle(run, x, y, P.pic, fixed);
    if (!await C.wait(420)) return false;
    trickle(run, x, y, P.pic, fixed);
    if (!await C.wait(per - 420)) return false;
    steps[P.pic] = step;
    if (d) propSet(run, d, { steps: steps.slice() }, false); else if (onStep) onStep(step);
    diaryMark(D, "carpet", P.pic * 4 + step);
    trickle(run, x, y, P.pic, fixed);
    if (!await C.wait(P.fogSlow ? 700 : 420)) return false;
    if (P.stray && step === 2 && onStray) {
      if (!await onStray()) return false;
    }
  }
  return true;
}

async function layScene(run, ctx, P, side, D) {
  const S = sprites(), look = LOOKS.of(ctx);
  const made = makeCarpet(run, S, P, carpetStepsFor(P));
  const leg = made ? ownPropLeg(run, made.d, made.spec, made.card, CARPET_ROOM) : null;
  if (leg) clearStage(run);
  const stageEl = leg ? null : stageCarpet(run, S, P);
  return castPass(run, { side, legs: leg ? [leg.leg] : null, speed: 60, cycle: 520, jump: 0 }, async (C, legs) => layScript(run, C, legs, S, look, P, D, made, leg, stageEl));
}

function stageCarpet(run, S, P) {
  const w = Math.max(180, Math.min(460, innerWidth - 16));
  const data = { steps: carpetStepsFor(P), tarp: P.tarp ? 1 : 0, pic: P.pic || 0, snow: P.snow ? 1 : 0, pics: picCount(w) };
  let el = run.flStageCarpet;
  if (el && el.isConnected) { el.innerHTML = carpetHtml(S, { w }, data); return el; }
  el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.style.cssText = `position:fixed;left:50%;bottom:0;width:${w}px;height:24px;transform:translateX(-50%);pointer-events:none`;
  el.innerHTML = carpetHtml(S, { w }, data);
  run.flStageCarpet = el;
  stageIn(run, el);
  return el;
}

async function layScript(run, C, legs, S, look, P, D, made, legObj, stageEl) {
  const fixed = !legs;
  let box, cardRef, birches = [], pics, y, legWalk;
  if (!fixed) {
    const leg = legs[0];
    box = legObj.box || firstBox(made.d) || (made.spec ? zoneBox(made.spec, leg.c) : null)
      || { x: leg.x0, w: made.spec ? made.spec.w : 150 };
    pics = (box.data && box.data.pics) || picCount(box.w);
    cardRef = leg.c;
    birches = birchRects(cardRef, cardRef.r - cardRef.l, S.birch.w);
    y = leg.y;
    legWalk = leg;
  } else {
    const r = stageEl.getBoundingClientRect();
    box = { x: r.left, w: r.width };
    pics = picCount(r.width);
    cardRef = { l: 0, r: innerWidth };
    y = innerHeight;
    legWalk = { c: null, x0: 0, x1: innerWidth, y };
  }
  const dp = dawnPicFor(P.total, pics);
  const EP = { ...P, pic: dp.pic, from: dp.from };
  const steps = carpetStepsFor(EP);
  if ((EP.pic !== P.pic || EP.from !== P.from) && !fixed && made) propSet(run, made.d, { steps: steps.slice() }, false);
  const spots = laySpots(box, cardRef, EP.pic, pics, birches);
  const clearOfBirches = (x) => birches.every((b) => x < b.x - 9 || x > b.x + b.w + 9);
  let holderX = null, holderDir = 1;
  for (const cand of [box.x - 26, box.x + box.w + 26]) {
    if (cand >= cardRef.l + 8 && cand <= cardRef.r - 8 && clearOfBirches(cand)
      && Math.abs(cand - spots.t) > 24 && Math.abs(cand - spots.pr) > 24) {
      holderX = cand;
      holderDir = cand < box.x + box.w / 2 ? 1 : -1;
      break;
    }
  }
  const cast = [];
  const mk = (sp, name, snow, x, dir, frame, mouth) => {
    const a = C.actor(sp, name, { speed: 60, dress: dressOf(run, S, look, snow, null, { mouth }) });
    a.el.style.opacity = "0";
    C.place(a, x, y, dir);
    C.pose(a, frame, dir);
    cast.push(a);
    return a;
  };
  const t = mk(S.makerW, "makerW", "makerWSnow", spots.t, 1, 6, [3, 5]);
  const pr = mk(S.makerM, "makerM", "makerMSnow", spots.pr, -1, 7, [3, 5]);
  const holder = holderX != null ? mk(S.folM, "folM", "folMSnow", holderX, holderDir, 8) : null;
  const hx = holder ? [[holder, 8, holderDir]] : [];
  if (P.lamp) wearLantern(run, holder || pr, holder ? 9 : 10, holder ? 11 : 12);
  { const fades = await Promise.all(cast.map((a) => fadeA(C, a, 800)));
    if (!fades.every(Boolean)) return; }
  const handX = t.x + 6, handY = t.y - 8;
  let fetching = false;
  // Wind: three petals blow off; presser fetches the far one back.
  const fetchPetal = async () => {
    fetching = true;
    const startX = pr.x, sx = handX, sy = handY + 4;
    const petals = [0, 1, 2].map((i) => petalEl(run, sx, sy, fixed, ["#e58bb0", "#c94f78", "#f2eee2"][i]));
    const drop = () => petals.forEach((e) => e.remove());
    const drift = petalDrift(sx, cardRef, birches, legWalk.x0, legWalk.x1);
    const { dir, drifts, target: targetX } = drift;
    const fxOk = (el, kf, ms, o) => run.fx(el, kf, { duration: ms, ...o }).finished.then(() => true, () => false);
    const blown = await Promise.all(petals.map((el, i) => fxOk(el, [{ transform: "translate(0,0)" }, { transform: `translate(${dir * drifts[i]}px,${6 + i * 2}px)` }], 800, { easing: "ease-out", fill: "forwards" })));
    if (!blown.every(Boolean)) { drop(); fetching = false; return false; }
    for (const i of [0, 1]) fxOk(petals[i], [{ transform: `translate(${dir * drifts[i]}px,${6 + i * 2}px)`, opacity: 1 }, { transform: `translate(${dir * (drifts[i] + 70)}px,${16 + i * 2}px)`, opacity: 0 }], 900, { easing: "ease-in", fill: "forwards" }).then(() => petals[i].remove());
    if (!(await C.walk(pr, legWalk, targetX))) { drop(); fetching = false; return false; }
    C.pose(pr, 7, dir);
    if (!(await C.wait(350))) { drop(); fetching = false; return false; }
    const hp = onActor(pr, [12, 14]);
    const back = await fxOk(petals[2], [{ transform: `translate(${dir * drift.far}px,10px)` }, { transform: `translate(${Math.round(hp.x - sx)}px,${Math.round(hp.y - sy)}px)` }], 500, { easing: "ease-in-out", fill: "forwards" });
    petals[2].remove();
    if (!back) { fetching = false; return false; }
    if (!(await C.walk(pr, legWalk, startX))) { fetching = false; return false; }
    C.pose(pr, 7, -1);
    fetching = false;
    return !C.halted;
  };
  let growing = true;
  const holds = (async () => {
    while (growing && !C.halted) {
      const list = [[t, [6, 7], 1], ...(fetching ? [] : [[pr, 7, -1]]), ...hx];
      if (!await C.hold(list, 850, 425)) return false;
    }
    return true;
  })();
  let ok = true;
  if (EP.from < 4) {
    ok = await growPicture(run, C, D, EP, handX, handY, fixed, fixed ? null : made.d, steps, (step) => {
      const picShown = Math.min(EP.pic, pics - 1);
      const wrap = stageEl && stageEl.querySelector(`[data-pic="${picShown}"]`);
      if (wrap) { setFrame(wrap, S[MOTIF_KINDS[picShown]], step); wrap.dataset.step = step; }
    }, P.stray ? fetchPetal : null);
    growing = false;
    if (!ok || !(await holds)) return false;
  } else {
    growing = false;
    if (!(await holds)) return false;
    // Finished carpet: fern along the edge, a look, a short walk in front to its ends. Nobody steps on it.
    const centreDir = (a) => (box.x + box.w / 2 >= a.x ? 1 : -1);
    for (let i = 0; i < 4 && ok; i++) {
      puff(run, handX, handY + 6, { n: 3, spread: 8, colour: i % 2 ? "#6aa84f" : "#4a7d35", ms: 560, dy: 18, fixed });
      ok = await C.hold([[t, i % 2 ? 7 : 6, 1], [pr, 7, -1], ...hx], 1100, 550);
    }
    if (ok) ok = await C.hold([[t, 8, centreDir(t)], [pr, 9, centreDir(pr)], ...hx], 3400, 850);
    if (ok) {
      const ws = walkSpots(box, cardRef, birches, holder ? holderX : null, spots.t, spots.pr);
      const jobs = [];
      if (ws.t != null) jobs.push(C.walk(t, legWalk, ws.t));
      if (ws.pr != null) jobs.push(C.walk(pr, legWalk, ws.pr));
      ok = (await Promise.all(jobs)).every(Boolean);
      if (ok) ok = await C.hold([[t, 9, centreDir(t)], [pr, 9, centreDir(pr)], ...hx], 2600, 850);
    }
    if (!ok) return false;
  }
  const done = await fadeCast(C, cast, 900);
  await stageRest(run, stageEl);
  return done;
}

function carpetPlace(S, made, legObj, stageEl) {
  if (legObj) {
    const leg = legObj.leg;
    const box = legObj.box || firstBox(made.d) || (made.spec ? zoneBox(made.spec, leg.c) : null)
      || { x: leg.x0, w: made.spec ? made.spec.w : 150 };
    return { fixed: false, box, cardRef: leg.c, birches: birchRects(leg.c, leg.c.r - leg.c.l, S.birch.w), y: leg.y, leg };
  }
  const r = stageEl ? stageEl.getBoundingClientRect() : { left: 0, width: innerWidth };
  return { fixed: true, box: { x: r.left, w: r.width }, cardRef: { l: 0, r: innerWidth }, birches: [], y: innerHeight, leg: { c: null, x0: 0, x1: innerWidth, y: innerHeight } };
}

function watcherAt(run, C, S, look, x, centreX, y, dir, umbrella) {
  const left = x < centreX;
  const a = C.actor(left ? S.folW : S.folM, left ? "watchW" : "watchM", { speed: PROC_SPEED, dress: dressOf(run, S, look, left ? "folWSnow" : "folMSnow", umbrella) });
  a.el.style.opacity = "0";
  C.place(a, x, y, dir);
  C.pose(a, 9, dir);
  return a;
}
// One procession in the day's direction at PROC_SPEED, fixed gaps; narrow cards drop members, no cards walk a bottom stretch.
async function processionScene(run, ctx, P, side) {
  const S = sprites(), look = LOOKS.of(ctx);
  const made = makeCarpet(run, S, P, [4, 4, 4, 4]);
  const legObj = made ? ownPropLeg(run, made.d, made.spec, made.card, CARPET_ROOM) : null;
  if (legObj) clearStage(run);
  const stageEl = legObj ? null : stageCarpet(run, S, P);
  if (run.flPassed) return quietScene(run, P, side, S, look, made, legObj, stageEl);
  return castPass(run, { side, legs: legObj ? [legObj.leg] : null, speed: P.speed, cycle: 850, jump: 0 }, async (C, legs) => {
    const place = carpetPlace(S, made, legObj, stageEl);
    const { box, cardRef, birches, y } = place;
    const fixed = !legs;
    const cardW = fixed ? null : cardRef.r - cardRef.l;
    const defs = procMembers(cardW, innerWidth);
    if (!defs.length) return true;
    const speed = P.speed;
    let x0 = side > 0 ? cardRef.l : cardRef.r;
    let x1 = side > 0 ? cardRef.r : cardRef.l;
    if (fixed) [x0, x1] = bottomSeg(box, cardRef, side);
    const travelMs = (Math.abs(x1 - x0) / speed) * 1000;
    const aheadMax = Math.max(...defs.map((d) => d.slot));
    const behindMax = Math.min(...defs.map((d) => d.slot));
    const members = defs.map((d) => {
      const sp = d.k === "canopy" ? S.canopy : d.name === "serverB" ? S.serverB : d.k === "server" ? S.server : S[d.k];
      const dress = d.k === "canopy"
        ? dressOf(run, S, look, null, null, { sweat: false, glow: 0 })
        : dressOf(run, S, look, d.k === "server" ? "serverSnow" : `${d.k}Snow`, (d.k === "folW" || d.k === "folM") ? [7, -11] : null);
      const a = C.actor(sp, d.name, { speed, cycle: d.k === "canopy" ? 900 : 700, dress });
      a.el.style.opacity = "0";
      return { ...d, a };
    });
    const serverA = members.find((m) => m.name === "serverA");
    if (P.lamp && serverA) wearLantern(run, serverA.a, 0, 6);
    const chains = members.map(async (m) => {
      const delay = ((aheadMax - m.slot) / speed) * 1000;
      if (delay > 0 && !(await C.wait(delay))) return false;
      C.place(m.a, x0, y, side);
      const wp = C.walk(m.a, place.leg, x1, speed);
      const fp = fadeA(C, m.a, 1100);
      const op = (async () => {
        if (!(await C.wait(Math.max(0, travelMs - 1100)))) return false;
        return fadeOutA(C, m.a, 1100);
      })();
      const all = await Promise.all([wp, fp, op]);
      return all.every(Boolean);
    });
    // Watchers beside the carpet face the monstrance, turn with it, leave soon after the last follower.
    const watchChains = [];
    if (!fixed) {
      const wspots = watcherSpots(box, cardRef, birches);
      const canopyDelay = (aheadMax / speed) * 1000;
      const lastExit = ((aheadMax - behindMax) / speed) * 1000 + travelMs;
      for (const wx of wspots) {
        const a = watcherAt(run, C, S, look, wx, box.x + box.w / 2, y + 3, -side, null);
        const flipMs = canopyDelay + (Math.abs(wx - x0) / speed) * 1000;
        watchChains.push((async () => {
          const fp = fadeA(C, a, 800);
          const wp = C.wait(flipMs).then((go) => { if (go) C.pose(a, 9, side); return go; });
          if (!((await Promise.all([fp, wp])).every(Boolean))) return false;
          const rest = lastExit + 1000 - flipMs;
          if (rest > 0 && !(await C.wait(rest))) return false;
          return fadeOutA(C, a, 900);
        })());
      }
    }
    const all = await Promise.all([...chains, ...watchChains]);
    const ok = all.every(Boolean);
    if (ok) run.flPassed = true;
    await stageRest(run, stageEl);
    return ok;
  });
}

// After the procession: quiet watchers beside the carpet for the rest of the window.
async function quietScene(run, P, side, S, look, made, legObj, stageEl) {
  return castPass(run, { side, legs: legObj ? [legObj.leg] : null, speed: P.speed, cycle: 850, jump: 0 }, async (C, legs) => {
    const place = carpetPlace(S, made, legObj, stageEl);
    const { box, cardRef, birches, y } = place;
    const wspots = legs ? watcherSpots(box, cardRef, birches) : [box.x - 20, box.x + box.w + 20].filter((x) => x >= 8 && x <= innerWidth - 8);
    if (!wspots.length) return true;
    const cast = wspots.map((wx) => watcherAt(run, C, S, look, wx, box.x + box.w / 2, legs ? y + 3 : y, box.x + box.w / 2 >= wx ? 1 : -1, [7, -11]));
    { const fades = await Promise.all(cast.map((a) => fadeA(C, a, 800)));
      if (!fades.every(Boolean)) return; }
    for (let k = 0; !k || run.left() > 8000; k++) {
      if (!(await C.hold(cast.map((a, i) => [a, (k + i) % 2 ? 8 : 9, a.d]), 4500, 2250))) break;
    }
    run.flOver = true;
    const ok = await fadeCast(C, cast, 900);
    await stageRest(run, stageEl);
    return ok;
  });
}

async function play(run, ctx) {
  const D = diaryOf(run, "fronleichnamDate", { st: { carpet: 0 } });
  const P = plan(ctx, D.st);
  if (!P.scene) return;
  const side = D.st.dir || procDir(D.day);
  if (!D.st.dir) diaryMark(D, "dir", side);
  if (run.flOver) { await run.sleep(3000); return; }
  if (!(await run.settle(1500))) return;
  if (P.scene === "sort") await sortScene(run, ctx, P, side);
  else if (P.scene === "boards") await boardsScene(run, ctx, P, side);
  else if (P.scene === "lay") await layScene(run, ctx, P, side, D);
  else if (P.scene === "procession") await processionScene(run, ctx, P, side);
}

defineSeason({
  id: "fronleichnam-de",
  name: "Fronleichnam",
  since: "0.3.3",
  aka: ["Prangertag", "Blumenteppich"],
  cultures: ["germany"],
  date: DATE.westernEaster(60),
  region: ["Baden-Württemberg", "Bavaria", "Hesse", "North Rhine-Westphalia", "Rhineland-Palatinate", "Saarland"],
  parts: { lead: { days: 1 }, day: { phases: ["dawn", "morning"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the canopy group", select: '[data-sf-actor="canopy"]' },
    decor: { name: "the petal carpet", id: "fl-carpet", min: 1 },
  },
  internals: {
    ART, sprites, FL_PAL, FL_PALS, MAKER_W, MAKER_M, CHILD, SERVER, CANOPY, MOTIFS, MOTIF_KINDS, TABLE, BOARDS, BIRCH, FERN, TARP, LANTERN,
    plan, flankSpots, assignFlank, zoneX, procMembers, procDir, carpetStepsFor, PETAL_COLOURS,
    carpetWFor, picCount, birchRects, laySpots, watcherSpots, PROC_SPEED,
    CARPET_MIN_W, CARPET_ROOM, TABLE_MIN_W, TABLE_ROOM, BOARDS_MIN_W, BOARDS_ROOM,
    dawnPicFor, walkSpots, petalDrift, bottomSeg,
  },
});
} // end of the show's own code
}
