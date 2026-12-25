// Skyfolk 0.3.3, show file "lazarice-rs": built from src/seasons/lazarice-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "lazarice-rs";
export const helpers = ["doors","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, SEASONS, WILD, actorAt, blankCost, blankFirst, bob, breath, cardLeg, cardSpots, cast, castPass, cell, defineSeason, evening, frameHtml, grid, lazyArt, line, onActor, onLeg, orthodoxEaster, out, pen, puff, px, rise, routeStepOut, setFrame, shown, snowTop, steadyGlowHtml, throughDoor, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// lazarice-rs: Lazarice (the Serbs of Sirinićka Župa, Lazarus Saturday, Orthodox Easter − 8): girls in white with red at the waist come through a yard gate, sing to the household and are given eggs, sweets and coins; at dawn a mother dresses her daughter, at dusk the eggs go into a bowl, in the evening they wait there
//
// Only what the research entry records: on Lazarus Saturday the girls go from
// house to house in costume and sing to the household (the heart), the hosts
// give eggs, sweets and coins, a mother dresses her daughter in the morning,
// and, in one source, two older girls sing facing each other while two small
// girls pass three times between them. The costume is told in two ways, so it
// is drawn plainly: a white blouse and skirt with a little red stitching, red
// at the waist, a headscarf. The eggs are plain. The show's own, not the
// sources': the yard with its gate, the tree and the house, the basket and the
// bowl, the small hours, dusk and evening, and everything the weather does.
//
// Left out: Lazarus (nobody plays him), any church or service, willow and
// bells (Vrbica, of the same day, has them), the words of any song.
//
// The scene comes from the phase of the day only (plan(ctx)); every sequence
// is complete alone and nothing is remembered but which yard was last.
//   small hours  ready   the mother carries the white dress out, hangs it on
//                        the porch and ties the red sash to it
//   dawn         dress   on the porch she ties the red at her daughter's
//                        waist and puts the headscarf on; friends come to the
//                        gate and they go out together
//   morning      round   in at the gate as the lady of the house comes out, the
//                        song, the two small girls pass three times between
//                        the older two, eggs, sweets and coins, out again
//   afternoon    onward  the same without the passing, the basket fuller
//   dusk         home    the mother waits; the eggs go from the basket into
//                        a bowl; the friends go, the daughter follows her in
//   evening      rest    the girls are home; the mother shuts the gate and
//                        lays the last eggs in the bowl
// No girl is outdoors in the dark, and none is in the yard without a grown-up
// but for a moment: before the door opens to the singers, or on the way
// through it before or after her mother.
// Weather: rain and storm: under the porch, without the passing, the older
// two shake their headscarves at the gate; a storm or the exceptional: a
// quicker walk and a short song; wind: the red ends stream and petals blow;
// frost: breath; snow on heads, roofs, gate and tree; clear or partly: the
// tree in blossom; fog and storm: the window lit.

// ---- palette: PAL plus the show's own colours (red is the only strong one;
// no blue anywhere)
const LZ_PAL = {
  ...PAL,
  C: "#eee3c6", // the headscarf
  H: "#c9c3b2", // the shade of white cloth
  R: "#c4262c", // the red at the waist
  D: "#8c1a20", // its shade and the stitching
  p: "#f4a9c4", // blossom
  x: "#7a5230", // wood
  X: "#54381f", // dark wood
  t: "#d9a866", // the house wall
  T: "#b5854a", // its shade
  V: "#9a4632", // roof tiles
  Q: "#722f22", // their shade
  z: "#5d5248", // an unlit window
  Z: "#ffd98a", // a lit one
  Y: "#6fbf5a", // new leaves
  G: "#5c8a47", // the hedge
  E: "#4a7339", // its shade
  M: "#b5cf8e", // the lane beyond the open gate
  P: "#a2764a", // the porch's back wall
  S: "#8a623b", // its seams
  j: "#f3ead5", // an egg
  J: "#c9b995", // its shade
  m: "#3d2b20", // the dark indoors
  q: "#a8663a", // the clay bowl
  i: "#e0b35a", // wicker
  I: "#a97c2e",
};

// ---- the girls: older 12 × 20, small 10 × 15, facing right.
// Frames: walk 0–3, jump 4, stand 5, sing 6, wave 7, reach 8.
const FR = { jump: 4, stand: 5, sing: 6, wave: 7, reach: 8 }, FRAMES = 9;
const LEGS = {
  big: [
    ["...ww..ww...", "..kk....kkk."], ["....wwww....", "....kkkk...."], ["...ww..ww...", "..kkk..kk..."], ["....wwww....", "....kkk....."],
    ["..ww....ww..", ".kk......kk."], ["...ww..ww...", "...kk..kkk.."],
  ],
  small: [
    ["..ww..ww..", ".kk...kkk."], ["...wwww...", "...kkkk..."], ["..ww..ww..", ".kkk..kk.."], ["...wwww...", "...kkk...."],
    [".ww....ww.", "kk......kk"], ["..ww..ww..", "..kk..kk.."],
  ],
};
const legsOf = (size, f) => LEGS[size][Math.min(f, FR.stand)];
// o: scarf, sash (both default true), wind (the red ends stream behind).
// pose: the frame's arm and mouth.
function girlFrame(size, f, o = {}) {
  const big = size === "big", W = big ? 12 : 10, scarf = o.scarf !== false, sash = o.sash !== false;
  const g = grid(W, big ? 20 : 15), [P, H, V] = pen(g);
  const sing = f === FR.sing;
  // head
  const ox = big ? 0 : -1;
  H(4 + ox, 7 + ox, 0, scarf ? "C" : "a");
  H(3 + ox, 8 + ox, 1, scarf ? "C" : "a");
  const faceTop = 2, faceH = 4;
  for (let y = faceTop; y < faceTop + faceH; y++) {
    H(3 + ox, 5 + ox, y, scarf ? "C" : "a");
    H(6 + ox, 9 + ox, y, "s");
  }
  H(6 + ox, 8 + ox, 2, "a");
  if (scarf) { P(9 + ox, 2, "s"); P(2 + ox, 5, "C"); P(2 + ox, 6, "D"); }
  P(8 + ox, 3, "k");
  if (sing) { P(8 + ox, 5, "D"); P(9 + ox, 5, "D"); } else P(9 + ox, 5, "s");
  H(6 + ox, 7 + ox, 6, "s"); // the chin and neck
  // the braid down the back
  const braidEnd = big ? 11 : 9;
  for (let y = 6; y <= braidEnd; y++) P(3 + ox, y, "a");
  // blouse
  const top = 7, waist = big ? 12 : 9;
  for (let y = top; y < waist; y++) H(4 + ox, 8 + ox, y, "w");
  P(4 + ox, top, "a");
  if (scarf) { P(6 + ox, top - 1, "C"); H(6 + ox, 7 + ox, top, "C"); P(6 + ox, top + 1, "D"); } // knotted under the chin, a red edge at its ends
  // the arm
  const cuff = (x, y) => { P(x, y, "D"); };
  if (f === FR.reach) { H(7 + ox, 9 + ox, top + 1, "H"); cuff(10 + ox, top + 1); P(W - 1, top + 1, "s"); }
  else if (sing) { P(7 + ox, top + 1, "H"); P(8 + ox, top + 2, "H"); cuff(9 + ox, top + 2); P(9 + ox, top + 1, "s"); }
  else if (f === FR.wave) { P(9 + ox, top + 1, "H"); P(10 + ox, top, "H"); cuff(W - 1, top - 1); P(W - 1, top - 2, "s"); P(W - 1, top - 3, "s"); }
  else if (f === FR.jump) { H(8 + ox, 9 + ox, top, "H"); P(10 + ox, top - 1, "s"); P(2 + ox, top, "H"); P(1 + ox, top - 1, "s"); }
  else { V(7 + ox, top + 1, waist - 2, "H"); cuff(7 + ox, waist - 1); P(7 + ox, waist, "s"); }
  // the red at the waist
  const belt = big ? 2 : 1;
  if (sash) {
    H(3 + ox, 8 + ox, waist, "R");
    if (big) { H(3 + ox, 8 + ox, waist + 1, "R"); P(5 + ox, waist + 1, "D"); }
    if (o.wind) { H(0, 2 + ox, waist, "R"); H(0, 1 + ox, waist + 2, "D"); P(2 + ox, waist + 1, "R"); P(0, waist - 1, "R"); }
    else { V(4 + ox, waist + belt, waist + (big ? 5 : 2), "R"); P(4 + ox, waist + (big ? 6 : 3), "D"); }
  } else {
    for (let y = waist; y < waist + belt; y++) H(4 + ox, 8 + ox, y, "w");
  }
  // the skirt, flaring, a running stitch in red near the hem
  const s0 = waist + belt, s1 = (big ? 20 : 15) - 3;
  for (let y = s0; y <= s1; y++) {
    const spread = Math.min(2, Math.floor((y - s0 + 1) / 2));
    const x0 = 4 + ox - spread, x1 = 8 + ox + spread;
    for (let x = x0; x <= x1; x++) if (g[y][x] !== "R" && g[y][x] !== "D") P(x, y, y === s1 - 1 && (x - x0) % 3 !== 2 ? "D" : x === x0 ? "H" : "w");
  }
  legsOf(size, f).forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, s1 + 1 + i, c); }));
  return out(g);
}
const girlSheet = (size, o) => Array.from({ length: FRAMES }, (_, f) => girlFrame(size, f, o));

// ---- the grown women, 13 × 23, facing right: the lady of the house and the
// mother, in plain village clothes. Role letters: K headscarf, W blouse,
// Q skirt, A apron. Frames as the girls'.
function womanFrame(f) {
  const g = grid(13, 23), [P, H, V] = pen(g);
  for (let y = 7; y <= 12; y++) H(3, 9, y, "W");
  H(4, 8, 0, "K"); H(3, 9, 1, "K");
  for (let y = 2; y <= 5; y++) { H(3, 5, y, "K"); H(6, 9, y, "s"); }
  H(6, 8, 2, "a"); P(9, 2, "s"); P(8, 3, "k"); P(9, 4, "s");
  P(2, 5, "K"); P(2, 6, "K"); H(3, 4, 6, "K"); H(6, 7, 6, "s");
  P(5, 1, "w"); P(8, 1, "w"); P(4, 3, "w"); P(3, 5, "w"); // a spotted cloth, not hair
  P(6, 6, "K"); H(6, 7, 7, "K"); P(7, 8, "K"); // knotted under the chin
  if (f === FR.reach) { H(8, 11, 9, "H"); P(12, 9, "s"); H(8, 10, 10, "H"); }
  else if (f === FR.wave) { P(9, 8, "H"); P(10, 7, "H"); P(11, 6, "H"); P(11, 5, "s"); P(11, 4, "s"); }
  else if (f === FR.sing) { P(8, 9, "H"); P(9, 10, "H"); P(9, 9, "s"); P(10, 9, "s"); }
  else { V(8, 8, 12, "H"); P(8, 13, "s"); }
  H(3, 9, 13, "A");
  for (let y = 14; y <= 20; y++) {
    const s = y > 17 ? 1 : 0;
    H(3 - s, 9 + s, y, "Q");
    if (y <= 19) H(6, 8, y, "A");
  }
  const legs = [["..kk....kk...", ".kkk....kkk.."], ["....kkkk.....", "....kkkk....."], ["...kk...kk...", "...kkk..kkk.."], ["....kkk......", "....kkkk....."],
    ["..kk.....kk..", ".kk.......kk."], ["...kk..kk....", "...kkk.kkk..."]][Math.min(f, FR.stand)];
  legs.forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 21 + i, c); }));
  return out(g);
}
const WOMAN = Array.from({ length: FRAMES }, (_, f) => womanFrame(f));
const HOST_PAL = { ...LZ_PAL, K: "#3f7a5a", W: "#e8dcc4", Q: "#5f6b3c", A: "#3a3230" };
const MOTHER_PAL = { ...LZ_PAL, K: "#8a4a6a", W: "#e8dcc4", Q: "#4a3a34", A: "#8a6a3a" };

// ---- the yard: a gate, a hedge with a tree in it, a porch, the house with
// its door. 84 × 36 art px (172 × 76 on screen), small enough for a
// half-width tile; closed at the back all along, so the words of the card
// above never read through between the figures. The gate is at the left, the
// house at the right (mirrored when the girls come from the right).
const YW = 84, YH = 36;
const GATE_X = 7, DOOR_X = 69; // art px, the middles
const PORCH = [22, 62]; // what its roof covers
const PANE_AT = [78, 18], BOWL_X = 53, DRESS_X = 36;
function yardFrame(open, door, blossom) {
  const g = grid(YW, YH), [P, H, V] = pen(g);
  const n12 = (x, y) => Math.abs(Math.imul((x >> 1) * 73856093 ^ (y >> 1) * 19349663, 2654435761) >> 24) % 12; // clumps of two pixels, scattered
  // the hedge, and three pickets before it
  for (let y = 11; y < YH; y++) for (let x = 14; x <= 25; x++) P(x, y, n12(x, y) < 4 ? "E" : "G");
  for (const x of [15, 19, 23]) V(x, 29, YH - 1, "l");
  H(14, 23, 31, "x");
  // the tree
  V(20, 10, 16, "x"); V(21, 10, 16, "X");
  const crown = (cx, cy, rx, ry) => {
    for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) {
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1) continue;
      const n = n12(x, y);
      P(x, y, blossom ? (n < 3 ? "n" : n === 3 ? "e" : "p") : n < 2 ? "Y" : "e");
    }
  };
  crown(15, 7, 5, 4); crown(26, 7, 6, 4); crown(20, 5, 7, 5);
  // the porch: its back wall, a post, a tiled roof
  for (let y = 13; y < YH; y++) for (let x = PORCH[0] + 2; x < PORCH[1]; x++) P(x, y, x % 6 === 5 ? "S" : "P");
  V(PORCH[0] + 1, 13, YH - 1, "x"); V(PORCH[0] + 2, 13, YH - 1, "X");
  for (let x = PORCH[0]; x <= PORCH[1]; x++) { const y = 8 + Math.floor((PORCH[1] - x) / 20); V(x, y, y + 2, x % 4 === 0 ? "Q" : "V"); V(x, y + 3, 13, "X"); }
  // the house: an ochre wall, a tiled roof, a chimney
  for (let y = 10; y < YH; y++) { H(62, 82, y, y >= YH - 3 ? "T" : "t"); P(82, y, "T"); }
  V(70, 0, 3, "Q"); V(71, 0, 3, "Q");
  for (let y = 2; y <= 9; y++) H(67 - (y - 2), Math.min(83, 75 + (y - 2)), y, y % 3 === 1 ? "Q" : "V");
  H(60, 83, 10, "Q");
  // the door
  H(63, 75, 11, "X"); V(63, 11, YH - 1, "X"); V(75, 11, YH - 1, "X");
  for (let y = 12; y < YH; y++) H(64, 74, y, door ? "m" : "x");
  if (!door) { V(67, 13, YH - 2, "X"); V(71, 13, YH - 2, "X"); P(65, 25, "y"); } else V(74, 12, YH - 1, "x");
  // the window
  const [wx, wy] = PANE_AT;
  for (let y = wy - 1; y <= wy + 7; y++) H(wx - 1, wx + 4, y, "X");
  for (let y = wy; y < wy + 7; y++) H(wx, wx + 3, y, y === wy + 3 ? "X" : "z");
  // the gate: two posts under a little roof, a leaf of planks that swings
  // open on the lane
  for (let y = 13; y < YH; y++) H(2, 11, y, open ? (y > 27 ? "l" : "M") : "E");
  for (const x of [0, 12]) { V(x, 12, YH - 1, "x"); V(x + 1, 12, YH - 1, "X"); }
  H(0, 13, 11, "V"); H(0, 13, 12, "Q"); H(2, 11, 10, "V");
  if (!open) {
    for (let x = 2; x <= 11; x += 2) { V(x, 20, YH - 2, "i"); V(x + 1, 21, YH - 2, "l"); }
    H(2, 11, 23, "X"); H(2, 11, 31, "X");
  } else { V(2, 20, YH - 2, "i"); V(3, 21, YH - 2, "X"); }
  return out(g);
}
const YARD = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => yardFrame(f & 1, f & 2, f & 4));
const yardIndex = (gate, door, blossom) => (gate ? 1 : 0) + (door ? 2 : 0) + (blossom ? 4 : 0);
// the lit panes (over the window) and the snow lying on the roofs, the gate,
// the tree and the pickets
const PANES = [Array.from({ length: 7 }, (_, y) => (y === 3 ? "XXXX" : "ZZZZ"))];
function yardSnow() {
  const rows = yardFrame(0, 0, 0), g = grid(YW, YH), [P] = pen(g);
  for (let x = 0; x < YW; x++) {
    const y = rows.findIndex((r) => r[x] !== ".");
    if (y < 0) continue;
    P(x, y, "n");
    if (x % 5 !== 2) P(x, y + 1, "n");
  }
  for (const [x, y] of [[14, 6], [17, 9], [23, 5], [28, 6], [19, 4], [25, 8]]) { P(x, y, "n"); P(x + 1, y, "n"); P(x + 2, y, "n"); }
  for (const x of [15, 19, 23]) P(x, 29, "n");
  return out(g);
}

// ---- the things
const EGGS = [".jj...jj.", "jjjj.jjjj", "jjjJ.jjjJ", ".JJ...JJ."];
const SWEET = ["R.yyyy.R", "RRyRyyRR", "R.yyyy.R"];
const COINS = [".yy....", "yyyy.yy", "yIIy.yy", ".yy...."];
// The basket, 9 × 9: 0 empty, 1 eggs, 2 and sweets, 3 and coins; 4 to 6 the
// same once more on top (the afternoon); 7 the eggs taken out.
function basketFrame(n) {
  const g = grid(9, 9), [P, H] = pen(g);
  H(3, 5, 0, "I"); P(2, 1, "I"); P(6, 1, "I"); P(1, 2, "I"); P(7, 2, "I"); P(1, 3, "I"); P(7, 3, "I");
  for (let y = 5; y <= 8; y++) for (let x = y > 6 ? 2 : 1; x <= (y > 6 ? 6 : 7); x++) P(x, y, (x + y) % 2 ? "i" : "I");
  H(0, 8, 4, "I");
  if (n === 7) { H(4, 6, 3, "R"); P(5, 2, "y"); P(3, 3, "y"); P(7, 3, "y"); return out(g); }
  if (n >= 1) { H(1, 2, 3, "j"); P(2, 2, "j"); H(3, 4, 3, "j"); }
  if (n >= 2) { H(5, 6, 3, "R"); P(5, 2, "y"); }
  if (n >= 3) { P(7, 3, "y"); P(4, 2, "y"); }
  if (n >= 4) { H(3, 4, 1, "j"); P(3, 2, "j"); }
  if (n >= 5) { P(5, 1, "R"); P(6, 2, "R"); }
  if (n >= 6) { P(4, 0, "y"); P(6, 1, "y"); P(1, 2, "y"); }
  return out(g);
}
const BASKET = [0, 1, 2, 3, 4, 5, 6, 7].map(basketFrame);
// The bowl on its stool, 14 × 16: 0 empty, 1 to 3 more and more plain eggs.
const BOWL_EGGS = [[4, 3], [7, 3], [10, 3], [2, 2], [5, 1], [8, 1], [3, 0], [6, 0]];
function bowlFrame(n) {
  const g = grid(14, 16), [P, H, V] = pen(g);
  H(1, 12, 8, "l"); H(1, 12, 9, "x"); V(2, 10, 15, "x"); V(11, 10, 15, "x"); H(3, 10, 13, "X");
  H(1, 12, 4, "q"); H(2, 11, 5, "q"); H(3, 10, 6, "q"); H(4, 9, 7, "q"); H(2, 11, 6, "q");
  { for (const [x, y] of BOWL_EGGS.slice(0, [0, 3, 6, 8][n]).reverse()) { H(x, x + 1, y, "j"); H(x, x + 1, y + 1, "j"); P(x + 1, y + 1, "J"); } }
  return out(g);
}
const BOWL = [0, 1, 2, 3].map(bowlFrame);
// The white dress hung out, 13 × 20: 0 without the red, 1 with it tied on.
function dressFrame(sash) {
  const g = grid(13, 20), [P, H, V] = pen(g);
  P(6, 0, "X"); P(6, 1, "X"); P(5, 2, "X"); H(2, 10, 3, "x");
  for (let y = 4; y <= 7; y++) H(3, 9, y, "w");
  for (const x of [1, 11]) { V(x, 4, 9, "w"); P(x, 9, "R"); }
  H(2, 2, 4, "w"); H(10, 10, 4, "w");
  for (let y = 8; y <= 19; y++) { const s = Math.min(3, Math.floor((y - 7) / 3)); H(4 - s, 8 + s, y, y === 17 ? "H" : "w"); if (y === 17) for (let x = 4 - s; x <= 8 + s; x++) if ((x - 4 + s) % 3 !== 2) P(x, y, "D"); }
  P(6, 4, "R"); P(6, 6, "R");
  if (sash) { H(2, 10, 9, "R"); H(3, 9, 10, "R"); V(4, 11, 15, "R"); P(4, 16, "D"); V(7, 11, 13, "D"); }
  return out(g);
}
const DRESS = [0, 1].map(dressFrame);
const SASH = ["RRRRRRRRR", "RDRRRRRDR", "R.......R"];
const BREATH = [".nn..", "nnnnn", ".nnn."];
// The notes: dark, with a light edge all round, to read on any card.
const halo = (rows) => {
  const g = grid(rows[0].length + 2, rows.length + 2), at = (x, y) => (rows[y] && rows[y][x]) || ".";
  g.forEach((r, y) => r.forEach((_, x) => {
    if (at(x - 1, y - 1) !== ".") r[x] = at(x - 1, y - 1);
    else for (let dy = -2; dy <= 0; dy++) for (let dx = -2; dx <= 0; dx++) if (at(x + dx, y + dy) !== ".") r[x] = "n";
  }));
  return out(g);
};
const NOTE = [
  ["...kk...", "...kkk..", "...k.kk.", "...k..k.", "...k....", ".kkk....", "kkkk....", "kkkk....", ".kk....."],
  ["..kkkkkk", "..kkkkkk", "..k....k", "..k....k", "..k....k", ".kk...kk", "kkk..kkk", "kkk..kkk", ".k....k."],
].map(halo);

const snowOf = (frames, pal) => ({ frames: snowTop(frames, { rel: true, maxRow: 2, thick: 2 }), ring: false, pal });
const SHEETS = {
  big: girlSheet("big", {}), bigWind: girlSheet("big", { wind: true }),
  small: girlSheet("small", {}), smallWind: girlSheet("small", { wind: true }),
  bare: girlSheet("big", { scarf: false, sash: false }), sashed: girlSheet("big", { scarf: false }), sashedWind: girlSheet("big", { scarf: false, wind: true }),
};
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([k, frames]) => [k, { frames, pal: LZ_PAL }])),
  bigSnow: snowOf(SHEETS.big, LZ_PAL), smallSnow: snowOf(SHEETS.small, LZ_PAL),
  host: { frames: WOMAN, pal: HOST_PAL }, mother: { frames: WOMAN, pal: MOTHER_PAL },
  womanSnow: snowOf(WOMAN, LZ_PAL),
  yard: { frames: YARD, pal: LZ_PAL },
  yardSnow: { frames: [yardSnow()], ring: false, pal: LZ_PAL },
  panes: { frames: PANES, ring: false, pal: LZ_PAL },
  eggs: { frames: [EGGS], pal: LZ_PAL },
  sweet: { frames: [SWEET], pal: LZ_PAL },
  coins: { frames: [COINS], pal: LZ_PAL },
  basket: { frames: BASKET, pal: LZ_PAL },
  bowl: { frames: BOWL, pal: LZ_PAL },
  dress: { frames: DRESS, pal: LZ_PAL },
  sash: { frames: [SASH], pal: LZ_PAL }, breath: { frames: [BREATH], ring: false, pal: LZ_PAL },
  note0: { frames: [NOTE[0]], ring: false, pal: LZ_PAL }, note1: { frames: [NOTE[1]], ring: false, pal: LZ_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["ready", "dress", "round", "onward", "home", "rest"];
// The cast of a scene: a and b the older girls (b carries the basket), s1 and
// s2 the small ones; a grown woman.
const CAST = { ready: ["mother"], dress: ["mother", "daughter", "a", "s1"], round: ["a", "s1", "s2", "b", "host"], onward: ["a", "s1", "s2", "b", "host"], home: ["a", "s1", "s2", "b", "mother"], rest: ["mother"] };
// Where each stands in the yard (art px from the gate end), never two closer
// than 9: open, for a song; pass, with room between the older two and the
// small ones on the house side; porch, under its roof; home, at the bowl.
const SPOTS = {
  open: { a: 19, s1: 28, s2: 37, b: 47, host: 63 },
  pass: { a: 26, b: 46, s1: 56, s2: 65, host: 74 },
  porch: { a: 29, s1: 38, s2: 47, b: 56, host: 72 },
  home: { a: 10, s1: 19, s2: 28, b: 37, mother: 64 },
};
const GATE_SIDE = { s1: 8, s2: 17 }; // the small two once across
const BASKETS = { round: [0, 3], onward: [3, 6], home: [6, 7], rest: [1, 0] };
function sceneOf(ctx) {
  return ["ready", "dress", "round", "onward", "home", "rest"][cell(ctx)];
}
function plan(ctx) {
  const scene = sceneOf(ctx), f = ctx.family, wild = WILD(f), wet = f === "rain" || f === "storm";
  const look = LOOKS.of(ctx), pass = scene === "round" && !wild && !wet;
  return {
    scene, cast: CAST[scene], spots: scene === "home" ? "home" : wet ? "porch" : pass ? "pass" : "open", wet,
    pass, // the two small girls pass between the older two
    song: wild || f === "rain" ? 2200 : 3600,
    wind: windOf(ctx) >= 2, blossom: f === "clear" || f === "partly",
    lit: scene === "ready" || scene === "home" || scene === "rest" || f === "fog" || f === "storm",
    snow: f === "snow", breath: ctx.band === "freezing",
    speed: Math.round(70 * (look.hurry ? LOOKS.HURRY : 1) * (ctx.band === "hot" ? 0.85 : 1)),
    basket: BASKETS[scene] || null,
    bowl: scene === "rest" ? 2 : scene === "home" ? 0 : null,
  };
}

// ---- the yard on a card
const YARDS = { id: "yard" }; // data-sf-decor
const W_PX = (YW + 2) * 2, SPOT = { w: W_PX, up: (YH + 2) * 2 };
const MIN_W = W_PX + 12;
// Extra pictures in the yard: a box's left and top are the yard sprite's.
// art (x, y) → px in the box, mirrored with the yard: put centres a picture
// on art x, lay puts one drawn on the yard's own grid at (x, y).
const atArt = (s, x, w) => (s.flip ? W_PX - 2 * (x + 1) - w / 2 : 2 * (x + 1) - w / 2);
function yardExtras(S, s, left, top) {
  let html = "";
  const put = (sp, f, x, y, attrs) => { html += frameHtml(sp, f, left + atArt(s, x, sp.w), top + 2 * y, { attrs, flip: s.flip }); };
  const lay = (sp, x, y, attrs) => { html += frameHtml(sp, 0, left + (s.flip ? W_PX - 2 * (x + 1) - sp.w : 2 * (x + 1)), top + 2 * (y + 1), { attrs, flip: s.flip }); };
  if (s.snow) lay(S.yardSnow, 0, 0, "data-snow");
  if (s.lit) { lay(S.panes, ...PANE_AT, "data-pane"); html += steadyGlowHtml(34, left + atArt(s, PANE_AT[0] + 1.5, 0), top + 2 * (PANE_AT[1] + 4), { opacity: 0.5 }); }
  if (s.bowl != null) put(S.bowl, s.bowl, BOWL_X, 20, `data-bowl="${s.bowl}"`);
  if (s.dress != null) put(S.dress, s.dress, DRESS_X, 13, `data-dress="${s.dress}"`);
  return `<div data-extras style="position:absolute;inset:0">${html}</div>`;
}
const spotOfBox = (box) => box.data.spots.find((k) => k.el === box.card.el) || {};
function drawYard(run, S, s) {
  return cardSpots(run, YARDS.id, [s], {
    h: (YH + 2) * 2, sink: 2, sprite: () => S.yard,
    drawn: (box, sp) => {
      box.el.insertAdjacentHTML("beforeend", yardExtras(S, spotOfBox(box), sp.x0 - box.x, box.h - (YH + 2) * 2));
      // the yard grows in from its foot first, and only then what stands or lies in it
      if (box.first) run.fx(box.el.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 540, fill: "backwards" });
    },
  });
}
// The yard's handle: change what shows (gate, door, bowl, dress) and where
// things are on the screen.
function yardOf(run, st, S, s, stage) {
  const frame = () => yardIndex(s.gate, s.door, s.blossom);
  const redraw = () => {
    s.frame = frame();
    if (stage) { stage.innerHTML = frameHtml(S.yard, s.frame, 0, 0, { attrs: "data-spot", flip: s.flip }) + yardExtras(S, s, 0, 0); return; }
    DECOR.redraw(st.yard);
  };
  return {
    s, stage, frame,
    set(o) { Object.assign(s, o); redraw(); },
    // the screen x of an art px (from the gate end), and the sprite's top
    x: (xa) => (s.flip ? s.x0 + W_PX - 2 * (xa + 1) : s.x0 + 2 * (xa + 1)),
    y: (ya) => s.y0 + 2 * (ya + 1),
  };
}
// The yard's cards, at most two: those with the height for it under the
// keep-clear line, the ones where it covers least first (a card with an
// empty spot above it, else the least bad place), then the top rows. The
// second only when it is about as good as the first: else the next house
// stands where the first one did, the other way round.
function yardCards(cards) {
  const cost = new Map(cards.map((c) => [c, blankCost(c, SPOT)]));
  const list = blankFirst(upperCards(cards.filter((c) => c.room == null || c.room >= SPOT.up - 2), MIN_W, 0.96).sort((a, b) => cost.get(a) - cost.get(b)), SPOT);
  return list.slice(0, 2).filter((c) => cost.get(c) <= cost.get(list[0]) * 1.5);
}
// The yard for a window: turn and turn about on its two cards (the next
// house, mirrored), both at the card's right end, where a card above draws
// least (its icons, names and buttons begin at the left); without a card,
// along the bottom edge. A yard already on the chosen card, the same way
// round, stays where it is; any other is gone before the new one is drawn
// (it would push the new one aside, and the next redraw would let it slide
// back under the figures' feet).
async function placeYard(run, st, S, p) {
  const list = yardCards(DECOR.forPass(run.owner)), flip = st.n % 2 === 1, card = (flip && list[1]) || list[0] || null;
  const s = { el: card && card.el, frac: 1, flip, gate: p.scene === "rest", door: false, blossom: p.blossom, lit: p.lit, snow: p.snow, bowl: p.bowl, dress: null };
  s.frame = yardIndex(s.gate, false, p.blossom);
  const old = st.yard && !st.yard.dead ? st.yard.data.spots[0] : null;
  if (old && card && old.el === card.el && old.flip === flip) {
    Object.assign(old, s);
    DECOR.redraw(st.yard);
    return { card, s: old };
  }
  if (st.yard && !st.yard.dead) await DECOR.retire(st.yard);
  st.yard = card ? drawYard(run, S, s) : null;
  return { card, s };
}
// Without a card wide and free enough: the yard stands on the screen's bottom edge.
function stageYard(run, S, s) {
  const el = document.createElement("div");
  el.dataset.sfStageYard = "";
  const x0 = Math.round((innerWidth - W_PX) / 2), y0 = innerHeight - (YH + 2) * 2 + 2;
  el.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${W_PX}px;height:${(YH + 2) * 2}px`;
  run.stage.appendChild(el);
  Object.assign(s, { x0, y0 });
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  return el;
}

// ---- the figures
const KIND = { a: "big", b: "big", s1: "small", s2: "small", daughter: "big", host: "host", mother: "mother" };
const ACTOR = { a: { name: "lazarka" }, b: { name: "lazarka" }, s1: { name: "lazarka" }, s2: { name: "lazarka" }, daughter: { name: "daughter" }, host: { name: "host" }, mother: { name: "mother" } }; // data-sf-actor
const isGirl = (who) => who !== "host" && who !== "mother";
function figure(X, who) {
  const { C, S, run, look, P } = X, kind = KIND[who], girl = isGirl(who);
  const art = girl ? S[kind + (P.wind ? "Wind" : "")] : S[kind];
  const a = C.actor(art, ACTOR[who].name, {
    speed: girl ? P.speed : P.speed * 0.9,
    dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S[girl ? (kind === "small" ? "smallSnow" : "bigSnow") : "womanSnow"] }, mouth: [14, 12] }),
  });
  a.el.dataset.who = who;
  if (kind === "small") a.el.style.zIndex = "2"; // before a basket and the older ones
  return { a, who, kind, girl };
}
const stand = (X, m, d = m.a.d) => X.C.pose(m.a, FR.stand, d);
// A note rising from a singer's mouth, held under the keep-clear line.
function note(X, m, f) {
  const a = m.a, sp = X.S[`note${f}`], at = actorAt(a.el);
  const up = Math.max(4, Math.min(24, at ? at.top - sp.h - KEEP.y - 2 : 24));
  rise(X.run, a.el, sp, a.w / 2 + 4, 6, { cls: "lz-note", up, ms: 1700, dx: (Math.random() - 0.3) * 10 });
}
// A singer's breath in a frost, out in front of her face.
function breathOut(X, m) {
  const a = m.a, sp = X.S.breath;
  rise(X.run, a.el, sp, a.w / 2 + a.d * 16, 18, { cls: "lz-breath", up: 6, ms: 1100, dx: a.d * 14, op: 0.9 });
}
// The song: the singers' mouths open and close, notes rise, they sway.
async function sing(X, list, ms) {
  const { C, run } = X, step = 420, n = Math.max(3, Math.round(ms / step));
  for (let k = 0; k < n; k++) {
    list.forEach((m, i) => C.pose(m.a, (k + i) % 3 === 2 ? FR.stand : FR.sing, m.a.d));
    list.forEach((m, i) => bob(run, m.a, [0, -2, 0], { duration: step, delay: i * 40 }));
    note(X, list[k % list.length], k % 2);
    if (X.P.breath) for (const i of [k, k + 2]) breathOut(X, list[i % list.length]);
    if (!(await C.wait(step))) return false;
  }
  list.forEach((m) => stand(X, m));
  return true;
}

// ---- the walking
// Girls in from the gate end to their spots, the one going furthest first;
// at a card's end, with no lane before the gate (X.P.lane), out of the open
// gate itself, and away the same way.
async function comeIn(X, list, spots, stagger = 450) {
  const { C, Y, L, d } = X, gate = onLeg(L, Y.x(GATE_X) - d * 18);
  const order = list.slice().sort((m, n) => spots[n.who] - spots[m.who]);
  let opened = !X.P.lane;
  if (opened) Y.set({ gate: true });
  const done = await Promise.all(order.map((m, i) => C.wait(i * stagger).then(async (go) => {
    if (!go) return false;
    if (!(await (X.P.drop ? C.drop(m.a, L, L.x0, d) : C.move(m.a.el, [{ ...C.at(m.a, L.x0, L.y), opacity: 0 }, { ...C.at(m.a, L.x0, L.y), opacity: 1 }], 300).then((ok) => { if (ok) C.place(m.a, L.x0, L.y, d); return ok; })))) return false;
    C.place(m.a, L.x0, L.y, d);
    if (!(await C.walk(m.a, L, gate))) return false;
    if (!opened) { opened = true; Y.set({ gate: true }); }
    if (!(await C.walk(m.a, L, Y.x(spots[m.who])))) return false;
    stand(X, m, d);
    return true;
  })));
  return done.every(Boolean);
}
// Out by the gate the way they came, nearest the gate first. In the wet the
// older ones stop there to shake out their headscarves, the next waiting
// under the porch meanwhile.
async function goOut(X, list, spots) {
  const { C, Y, L, d } = X, wet = X.P.wet, big = (m) => wet && m.kind === "big";
  const order = list.slice().sort((m, n) => spots[m.who] - spots[n.who]);
  let at = 0;
  const done = await Promise.all(order.map((m) => {
    const start = at;
    at += big(m) ? 1500 : 420;
    return C.wait(start).then(async (go) => {
      if (!go) return false;
      if (!(await C.walk(m.a, L, onLeg(L, Y.x(GATE_X) - d * 2)))) return false;
      if (big(m) && !(await shake(X, m))) return false;
      if (!(await C.walk(m.a, L, L.x0))) return false;
      if (!X.P.drop) return C.move(m.a.el, [{ ...C.at(m.a, m.a.x, m.a.y), opacity: 1 }, { ...C.at(m.a, m.a.x - d * (X.P.lane ? 20 : 6), m.a.y), opacity: 0 }], 350);
      return routeStepOut({ C, L }, m.a, -d, 0);
    });
  }));
  return done.every(Boolean);
}
// The wet headscarf shaken out at the gate: an arm up, a wriggle, drops.
async function shake(X, m) {
  const { C, run } = X;
  C.pose(m.a, FR.wave, m.a.d);
  m.a.el.dataset.shake = "";
  bob(run, m.a, [0, -4, 4, -4, 4, -3, 3, 0], 900, "X");
  for (let i = 0; i < 3; i++) {
    puff(run, m.a.x, m.a.y - m.a.h + 10, { n: 10, spread: 48, colour: i % 2 ? "#ffffff" : "#7f979e", ms: 700, ...(C.tied ? {} : { fixed: true }) });
    if (!(await C.wait(300))) return false;
  }
  return true;
}
// Someone comes out of the door to a spot, or goes in and shuts it.
async function comeOut(X, m, xa) {
  const { C, Y, L, d } = X;
  if (!Y.s.door) Y.set({ door: true });
  C.place(m.a, Y.x(DOOR_X), L.y, -d);
  if (!(await throughDoor(C, m.a, Y.x(DOOR_X), true, { d: -d, stand: FR.stand }))) return false;
  return C.walk(m.a, L, Y.x(xa)).then((ok) => { if (ok) stand(X, m, -d); return ok; });
}
async function goIn(X, m) {
  const { C, Y, L } = X;
  if (!(await throughDoor(C, m.a, Y.x(DOOR_X), false, { L, stand: FR.stand }))) return false;
  Y.set({ door: false });
  return true;
}
// A thing handed over: held out in the woman's hand a moment, then into the
// basket the girl holds.
async function give(X, host, girl, sp) {
  const { C } = X, hand = onActor(host.a, [27, 20]), basket = onActor(girl.a, [27, 24]);
  C.pose(host.a, FR.reach, host.a.d);
  C.pose(girl.a, FR.reach, girl.a.d);
  const ok = await C.toss(sp, 0, { x: hand.x, y: hand.y + sp.h / 2 }, { x: basket.x, y: basket.y }, 14, 520, { wait: 560, attrs: "data-sf-gift" });
  if (ok && girl.basket) { girl.bf += 1; setFrame(girl.basket, X.S.basket, girl.bf); }
  stand(X, host);
  return ok;
}
const BASKET_X = 16; // px in her box: in front of her
function basketOn(X, m, f) { // f: basketFrame's
  m.bf = f;
  m.basket = wearFrame(m.a.el, X.S.basket, BASKET_X, m.girl ? 18 : 24, "basket", f);
}

// ---- the scenes (each a script on the yard; false once halted)
// The two small girls pass three times between the older two, who sing
// facing each other: both across the whole gap, one after the other, a
// short stand after each time.
async function passing(X, { a, b, s1, s2 }, spots) {
  const { C, L, Y, P, d } = X, small = [s1, s2];
  stand(X, a, d); stand(X, b, -d);
  for (let i = 0; i < 3; i++) {
    const to = i % 2 ? SPOTS.pass : GATE_SIDE, first = i % 2 ? s2 : s1;
    note(X, i % 2 ? b : a, i % 2);
    C.pose(a.a, FR.sing, d); C.pose(b.a, FR.sing, -d);
    const both = await Promise.all(small.map((m) => C.wait(m === first ? 0 : 480).then(async (go) => {
      if (!go || !(await C.walk(m.a, L, Y.x(to[m.who]), P.speed * 1.35))) return false;
      stand(X, m, i % 2 ? -d : d);
      return true;
    })));
    if (!both.every(Boolean)) return false;
    stand(X, i % 2 ? a : b);
    note(X, i % 2 ? a : b, 1 - (i % 2));
    if (!(await C.wait(420))) return false;
  }
  Object.assign(spots, GATE_SIDE);
  stand(X, a, d); stand(X, b, d);
  b.basket.style.left = `${BASKET_X}px`;
  return true;
}
const roundScene = async (X, M) => {
  const { C, P, Y } = X, host = M.find((m) => m.who === "host"), girls = M.filter((m) => m.girl);
  const by = Object.fromEntries(M.map((m) => [m.who, m])), spots = { ...SPOTS[P.spots] };
  basketOn(X, by.b, P.basket[0]);
  if (P.pass) by.b.basket.style.left = "-10px"; // on her far side until the small ones have passed
  if (P.pass) { // the small ones will stand before the door: she is out before they get there
    const both = await Promise.all([comeIn(X, girls, spots), C.wait(500).then((ok) => ok && comeOut(X, host, spots.host))]);
    if (!both.every(Boolean)) return false;
  } else if (!(await comeIn(X, girls, spots)) || !(await comeOut(X, host, spots.host))) return false;
  C.pose(host.a, FR.sing, host.a.d); // listening, a hand to her heart
  if (!(await sing(X, girls, P.song))) return false;
  if (P.pass && !(await passing(X, by, spots))) return false;
  // the lady of the house steps up to the girl with the basket
  if (!(await C.walk(host.a, X.L, Y.x(spots.b + 16)))) return false;
  stand(X, host, -X.d);
  stand(X, by.b, X.d);
  for (const sp of [X.S.eggs, X.S.sweet, X.S.coins]) {
    if (!(await give(X, host, by.b, sp))) return false;
    if (!(await C.wait(120))) return false;
  }
  girls.forEach((m) => C.pose(m.a, FR.wave, X.d));
  C.pose(host.a, FR.wave, -X.d);
  if (!(await C.wait(700))) return false;
  if (!(await goOut(X, girls, spots))) return false;
  Y.set({ gate: false });
  return goIn(X, host);
};
const BEATS = {
  // the small hours: the dress is carried out and hung on the porch, the red
  // tied to it
  async ready(X, M) {
    const { C, S, Y, L, d } = X, [mother] = M;
    const held = wearFrame(mother.a.el, S.dress, 10, 6, "dress", 0);
    if (!(await comeOut(X, mother, DRESS_X + 10))) return false;
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.wait(700))) return false;
    held.remove();
    Y.set({ dress: 0 });
    if (!(await C.wait(900))) return false;
    stand(X, mother, -d);
    if (!(await C.wait(700))) return false;
    // she smooths it, then holds the red out and ties it on
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.wait(900))) return false;
    stand(X, mother, -d);
    if (!(await C.wait(500))) return false;
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.toss(S.sash, 0, onActor(mother.a, [28, 22]), { x: Y.x(DRESS_X), y: Y.y(25) }, 8, 600, { wait: 1000 }))) return false;
    Y.set({ dress: 1 });
    if (!(await C.wait(900))) return false;
    // a step back to look at it
    if (!(await C.walk(mother.a, L, Y.x(DRESS_X + 21)))) return false;
    C.pose(mother.a, FR.sing, -d);
    if (!(await C.wait(2600))) return false;
    stand(X, mother, -d);
    if (!(await C.wait(500))) return false;
    return goIn(X, mother);
  },
  // dawn: the mother dresses her daughter on the porch; friends come; out together
  async dress(X, M) {
    const { C, S, Y, L, d } = X, wind = X.P.wind;
    const [mother, girl, a, s1] = M;
    C.swap(girl.a, S.bare);
    // the girl first, on the gate's side, so that nobody has to pass the other later
    const out = await Promise.all([comeOut(X, girl, 45), C.wait(800).then((ok) => ok && comeOut(X, mother, 61))]);
    if (!out.every(Boolean)) return false;
    stand(X, girl, d);
    if (!(await C.wait(400))) return false;
    // the red at the waist, held out and tied on
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.toss(S.sash, 0, onActor(mother.a, [28, 22]), { x: girl.a.x, y: girl.a.y - 14 }, 10, 560, { wait: 900, attrs: "data-sf-gift" }))) return false;
    C.swap(girl.a, S[wind ? "sashedWind" : "sashed"]);
    stand(X, mother, -d);
    if (!(await C.wait(600))) return false;
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.wait(900))) return false;
    C.swap(girl.a, S[wind ? "bigWind" : "big"]);
    stand(X, mother, -d);
    C.pose(girl.a, FR.wave, d);
    if (!(await C.wait(700))) return false;
    stand(X, girl, -d);
    if (!(await comeIn(X, [a, s1], { a: 15, s1: 24 }, 500))) return false;
    C.pose(a.a, FR.wave, d); C.pose(s1.a, FR.wave, d);
    if (!(await C.walk(girl.a, L, Y.x(34)))) return false;
    stand(X, girl, d);
    if (!(await C.wait(700))) return false;
    C.pose(mother.a, FR.wave, -d);
    if (!(await goOut(X, [girl, a, s1], { daughter: 34, a: 15, s1: 24 }))) return false;
    Y.set({ gate: false });
    return goIn(X, mother);
  },
  round: roundScene,
  onward: roundScene,
  // dusk: the mother waits; the eggs out of the basket into the bowl; the
  // friends go home and the daughter follows her in
  async home(X, M) {
    const { C, S, Y, P, d } = X, girls = M.filter((m) => m.girl), mother = M.find((m) => m.who === "mother");
    const b = M.find((m) => m.who === "b"), friends = girls.filter((m) => m !== b), spots = SPOTS[P.spots];
    basketOn(X, b, P.basket[0]);
    if (!(await comeOut(X, mother, spots.mother))) return false;
    C.pose(mother.a, FR.wave, -d);
    if (!(await comeIn(X, girls, spots))) return false;
    stand(X, mother, -d);
    for (const [frame, bowl] of [[3, 1], [P.basket[1], 2]]) {
      C.pose(b.a, FR.reach, d);
      if (!(await C.toss(S.eggs, 0, onActor(b.a, [32, 26]), { x: Y.x(BOWL_X), y: Y.y(23) }, 16, 600, { wait: 500, attrs: "data-sf-gift" }))) return false;
      setFrame(b.basket, S.basket, (b.bf = frame));
      Y.set({ bowl });
      if (!(await C.wait(500))) return false;
    }
    C.pose(b.a, FR.wave, -d);
    C.pose(mother.a, FR.wave, -d);
    friends.forEach((m) => C.pose(m.a, FR.wave, d));
    if (!(await C.wait(800))) return false;
    if (!(await goOut(X, friends, spots))) return false;
    Y.set({ gate: false });
    stand(X, mother, -d);
    if (!(await C.wait(500))) return false;
    // the mother goes in ahead, her daughter close behind her
    b.basket.style.left = "-10px"; // in the hand away from the door
    const both = await Promise.all([throughDoor(C, mother.a, Y.x(DOOR_X), false, { L: X.L, stand: FR.stand }), goIn(X, b)]);
    return both.every(Boolean);
  },
  // the evening: the girls are home; the mother shuts the gate and lays the
  // last eggs from the basket in the bowl
  async rest(X, M) {
    const { C, S, Y, L, P, d } = X, [mother] = M;
    basketOn(X, mother, P.basket[0]);
    if (!(await comeOut(X, mother, 22))) return false;
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.wait(700))) return false;
    Y.set({ gate: false });
    if (!(await C.wait(600))) return false;
    if (!(await C.walk(mother.a, L, Y.x(BOWL_X - 13)))) return false;
    C.pose(mother.a, FR.reach, d);
    if (!(await C.toss(S.eggs, 0, onActor(mother.a, [27, 24]), { x: Y.x(BOWL_X), y: Y.y(22) }, 12, 600, { wait: 700, attrs: "data-sf-gift" }))) return false;
    setFrame(mother.basket, S.basket, (mother.bf = P.basket[1]));
    Y.set({ bowl: 3 });
    stand(X, mother, d);
    if (!(await C.wait(700))) return false;
    C.pose(mother.a, FR.sing, d);
    if (!(await C.wait(2600))) return false;
    stand(X, mother, d);
    if (!(await C.wait(400))) return false;
    return goIn(X, mother);
  },
};

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), P = plan(ctx), st = run.lr || (run.lr = { n: 0 });
  if (!(await run.settle(1500))) return;
  let { card, s } = await placeYard(run, st, S, P);
  if (run.dead) return;
  const side = s.flip ? -1 : 1;
  st.n++;
  if (card) {
    for (let i = 0; i < 20 && s.cx == null; i++) if (!(await run.sleep(100))) return;
    if (s.cx == null) { // not drawn: the cards are away (a scroll, a dialog), or this one cannot take it after all
      if (DECOR.state !== "shown") return;
      DECOR.retire(st.yard);
      st.yard = card = null;
    }
  }
  const stage = card ? null : stageYard(run, S, s), vw = innerWidth, vh = innerHeight;
  const Y = yardOf(run, st, S, s, stage);
  if (stage) Y.set({});
  // the girls come in from the card's end beside the gate, at most 90 px
  // before it; on the bottom edge, from just before it
  const d = side, L = card
    ? cardLeg(card, side, 14)
    : { c: null, x0: Y.x(GATE_X) - d * 60, x1: Y.x(YW - 4), y: innerHeight - 2 };
  if (card) L.x0 = onLeg(L, Y.x(GATE_X) - d * 90);
  const lane = Math.abs(L.x0 - Y.x(GATE_X)) >= 30;
  if (!lane) L.x0 = Y.x(GATE_X);
  try {
    await castPass(run, { side, legs: card ? [L] : null, speed: P.speed, stand: FR.stand }, async (C) => {
      // a yard on the bottom edge does not move with a turned screen: the scene ends there
      if (stage) for (const k of ["wait", "walk"]) {
        const f = C[k];
        C[k] = async (...args) => { const ok = await f(...args); if (ok && (innerWidth !== vw || innerHeight !== vh)) C.halt(); return ok && !C.halted; };
      }
      const X = { run, ctx, S, P: { ...P, lane, drop: !!card && lane }, C, Y, L, d, look: LOOKS.of(ctx) };
      const M = P.cast.map((who) => figure(X, who));
      const fixed = card ? {} : { fixed: true };
      if (P.wind) puff(run, Y.x(20), Y.y(9), { n: 7, spread: 50, colour: P.blossom ? "#f4a9c4" : "#6fbf5a", ms: 1200, dx: -40 * d, ...fixed });
      else if (P.blossom) puff(run, Y.x(20), Y.y(11), { n: 3, spread: 24, colour: "#f4a9c4", ms: 1400, dy: 26, ...fixed });
      await BEATS[P.scene](X, M);
    });
  } finally {
    if (stage) {
      const a = run.dead ? null : run.fx(stage, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }), gone = () => stage.remove();
      if (a && a.finished) a.finished.then(gone, gone); else gone();
    }
  }
  await run.sleep(1200);
}

defineSeason({
  id: "lazarice-rs",
  name: "Lazarice",
  since: "0.3.4",
  aka: ["Лазарице", "Lazareva subota"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.orthodoxEaster(-8), // Lazarus Saturday, the day before Palm Sunday
  region: "Sirinićka Župa",
  // One day: only it is dated, and the next is Palm Sunday.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true, // the yard covers only part of one card top
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a girl in white with a red sash", select: '[data-sf-actor="lazarka"]' },
    decor: { name: "the yard", id: "yard", min: 1 },
  },
  internals: {
    LZ_PAL, ART, FR, SCENES, CAST, SPOTS, BASKETS, GATE_SIDE, YW, YH, W_PX, MIN_W, SPOT, GATE_X, DOOR_X, PORCH, yardCards,
    sceneOf, plan, girlFrame, womanFrame, yardFrame, yardIndex, basketFrame, bowlFrame, dressFrame, sprites,
  },
});
} // end of the show's own code
}
