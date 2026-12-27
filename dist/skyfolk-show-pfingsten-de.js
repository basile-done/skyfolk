// Skyfolk 0.3.4, show file "pfingsten-de": built from src/seasons/pfingsten-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "pfingsten-de";
export const helpers = ["diary","doors","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankFirst, cardLeg, cardPass, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, firstBox, follow, frameEl, frameHtml, glowHtml, grid, groupPass, keepChoice, lampsLit, lazyArt, legDir, legOnCard, line, out, pen, puff, px, rise, route, routeVia, setDecor, shadesOn, shown, snowTop, stamp, stretchLeg, throughDoor, westernEaster, windOf } = K;
{ // the show's own code
// pfingsten-de: Pfingsten, the young birch with coloured ribbons beside a front door (lead-up Saturday: birches carried home and ribbons tied on, then at night a young man stands the birch by the door; Whit Sunday: the birches stand, she finds hers, people walk and sit on the grass, a garlanded ox is led by; Whit Monday: the birches stand on and the Pfingstl, a boy covered in fresh leaves, walks through the village)
//
// A small story over three days (folk custom only: no church scene, no
// dove, no well, no children's procession; the ox is led and garlanded and
// nothing more):
//   lead (Saturday)  small hours (still Friday's night): a lantern walk.
//                    Dawn and morning: the young man carries a young birch
//                    home on his shoulder, the young woman beside him with
//                    ribbons. Afternoon and dusk: the two tie ribbons on a
//                    birch standing on a card; once it has them, another
//                    birch is carried home past it. Night: he carries one to
//                    a front door and stands it there, later he comes by it.
//   day 1 (Sunday)   small hours: the same fastening, unless Saturday's
//                    evening has shown it. Dawn: she comes out of the door
//                    and finds it (once), then a walk. Morning: a farmer leads a garlanded ox
//                    down the street (once), then a walk. Afternoon: the ox
//                    (once), then a cloth on the grass. Dusk: a walk. Night:
//                    a lantern walk. Ribboned birches stand by the door and
//                    in the village.
//   day 2 (Monday)   the birches stand; the Pfingstl walks through once in
//                    the morning and once in the afternoon, the rest as quiet
//                    walks and a cloth on the grass.
// What the date has seen (the birch put up, found by her, the ribbons tied,
// the ox or the Pfingstl of a morning or an afternoon) is kept from window to
// window. A change of weather or light shows on the house and the birches
// from the next sequence.
// Weather (the show's own, nothing is sourced): the ribbons answer the real
// wind (limp in rain, flutter, stream); in rain and storm people carry
// umbrellas and shelter by the door, under the birch and beside the lamp, the ox walks on; snow lies on
// birch, roof and heads; in a freeze the leaves hang limp; in the heat people
// rest in the birch's shade. No cloth on the grass in rain, storm, snow,
// frost or exceptional weather, nor in the heat of the day.

// ---- art
const PF_PAL = {
  ...PAL,
  G: "#4f9a32", // birch leaf
  J: "#8fce45", // fresh birch leaf
  L: "#c3e66a", // the youngest leaf
  P: "#f06ca8", // a pink ribbon
  O: "#f08a1d", // an orange ribbon
  R: "#b8503a", // a roof tile
  X: "#8f3a2c", // a roof tile's shade
  H: "#f4eedd", // whitewash
  h: "#ded5bd", // whitewash in the shade
  T: "#6b4a2f", // timber
  t: "#4a321f", // timber's shade
  D: "#3f7f6a", // the door
  d: "#2f6150",
  Y: "#ffd867", // a lit window
  c: "#a85a33", // the ox
  C: "#7d3f22",
  e: "#efe4c2", // horn
  M: "#d8c3a0", // muzzle
  F: "#3f74c4", // a farmer's blue smock
  f: "#2e5894",
  V: "#3f7a45", // a waistcoat
  z: "#cfd6dd", // grey shadow
  B: "#8a8f45", // a limp leaf
  q: "#33622a", // the outline round the leaves
  m: "#5d5a63", // the outline round the bark
};
const hash = (x, y) => (x * 7 + y * 13 + ((x * y) % 5)) % 6;

// The young birch (29 × 34, its own outline: none round the ribbons, or
// they would close into one dark mass): a slender white trunk with dark marks, an airy
// crown of small leaves on drooping twigs, coloured ribbons hanging from the
// lower branches; ML free columns at its left, where the wind blows them
// (away from the house). o: rib (0 bare, 1 ribboned), leaf (0 fresh, 1 limp,
// 2 snow), wind (0 limp, 1 breeze, 2 windy, 3 storm), flip (the flutter).
const BW = 17, BH = 32, ML = 10;
// Leaf clusters [x, y, radius]: an open crown, gaps between.
const CLUSTERS = [[8, 1, 1], [8, 3, 2], [5, 6, 2], [11, 5, 2], [3, 10, 2], [8, 8, 1], [13, 10, 2], [2, 14, 1], [11, 13, 2], [5, 13, 1], [14, 15, 1]];
// The strands of limp leaves [x, y, length].
const STRANDS = [[0, 10, 9], [2, 7, 6], [4, 5, 15], [6, 5, 4], [10, 4, 5], [12, 5, 13], [14, 7, 6], [16, 10, 11], [2, 15, 4], [14, 15, 6]];
// Ribbons: [x of the knot, y, length, colour, how far it falls before a
// strong wind takes it (each streams on rows of its own)].
const RIBBONS = [[2, 15, 12, "r", 0], [5, 14, 13, "O", 6], [12, 15, 12, "u", 9], [15, 16, 11, "P", 11]];
// A tree drawn on g (no outline) in a frame one pixel wider all round (left
// free columns more at its left): dark green round the leaves, grey round
// the bark. airy: the gaps between two strands of leaves stay open. → the
// frame's grid
function outlined(g, left = 0, airy = false) {
  const w = g[0].length, h = g.length, framed = grid(w + 2 + left, h + 2), [Q] = pen(framed);
  const is = (x, y) => (g[y] && g[y][x]) || ".";
  for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) {
    let ch = is(x, y);
    if (ch === ".") {
      const near = is(x - 1, y) + is(x + 1, y) + is(x, y - 1) + is(x, y + 1);
      if (airy && /[GB]/.test(is(x - 1, y)) && /[GB]/.test(is(x + 1, y))) continue;
      ch = /[GJLB]/.test(near) ? "q" : /[nwka]/.test(near) ? "m" : ".";
    }
    if (ch !== ".") Q(x + 1 + left, y + 1, ch);
  }
  return framed;
}
// One cluster of fresh leaves at (cx, cy).
function leaves(P, cx, cy, r) {
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    if (Math.abs(dx) + Math.abs(dy) > r) continue;
    const k = hash(cx + dx + 1, cy + dy + 2);
    if (r > 1 && hash(cx + dx, cy + dy) === 0) continue;
    P(cx + dx, cy + dy, k < 2 ? "G" : k < 5 ? "J" : "L");
  }
}
function birch({ rib = 1, leaf = 0, wind = 1, flip = 0 } = {}) {
  const g = grid(BW, BH), [P] = pen(g), limp = leaf === 1;
  // branches, out and up, then down
  const limb = (pts) => pts.slice(1).forEach((p, i) => line(g, pts[i][0], pts[i][1], p[0], p[1], "a"));
  limb([[8, 9], [5, 7], [3, 10]]);
  limb([[8, 8], [11, 6], [13, 9]]);
  limb([[8, 14], [5, 12], [2, 14]]);
  limb([[9, 15], [11, 13], [14, 15]]);
  // the trunk: two pixels of white bark, one at the top, with dark marks
  for (let y = 4; y < BH; y++) { P(8, y, "n"); if (y > 12) P(9, y, y > 24 ? "w" : "n"); }
  [[8, 11], [9, 17], [8, 20], [9, 20], [8, 24], [9, 27], [8, 28]].forEach(([x, y]) => P(x, y, "k"));
  P(7, 31, "w"); P(10, 31, "k"); P(8, 31, "a"); P(9, 30, "a");
  // the leaves, each cluster with a hanging twig below it; limp, the twigs
  // hang down as slack strands from the arch of the branches, air between
  if (limp) {
    limb([[8, 5], [5, 3], [2, 6], [1, 9]]);
    limb([[8, 5], [11, 3], [14, 6], [15, 9]]);
    limb([[8, 4], [8, 1], [10, 1], [11, 3]]);
    for (const [x, y, len] of STRANDS) for (let k = 0; k < len; k++) P(x, y + k, (k + x) % 3 ? "B" : "G");
  } else for (const [cx, cy, r] of CLUSTERS) {
    leaves(P, cx, cy, r);
    P(cx + (cx < 8 ? -1 : 1) * (r - 1), cy + r + 1, "G");
  }
  if (leaf === 2) for (let x = 0; x < BW; x++) {
    const y = g.findIndex((row) => "GJL".includes(row[x]));
    if (y >= 0 && y < 18) P(x, y, "n");
  }
  const framed = outlined(g, ML, limp), [Q] = pen(framed), R = (x, y, c) => Q(x + 1 + ML, y + 1, c);
  if (rib) RIBBONS.forEach(([x0, y0, len, ch, fall], i) => {
    R(x0, y0 - 1, ch);
    for (let k = 0; k < len; k++) {
      let x = x0, y = y0 + k;
      if (wind === 1) x += Math.round(Math.sin((k + i * 2 + flip * 3) / 2) * (k / len) * 1.4);
      else if (wind === 2) { x -= Math.round(k * 0.6 + Math.sin((k + i + flip * 3) / 1.6) * 0.6); y = y0 + Math.round(fall * 0.5 + k * 0.6); }
      else if (wind === 3) { x -= k; y = y0 + Math.round(fall + Math.sin((k + i + flip * 3) / 1.4) * 0.8); }
      else if (k >= len - 1) continue; // wet: straight down and shorter
      R(x, y, ch);
      if (wind >= 2) R(x, y + 1, ch); // spread out by the wind: two pixels wide
    }
    // down from the knot to where the wind takes it
    if (wind >= 2) for (let y = y0; y < y0 + fall * (wind === 3 ? 1 : 0.5); y++) R(x0, y, ch);
  });
  return out(framed);
}
// Every frame of the birch: ribbons × leaves × wind × flutter.
const birchFrame = (rib, leaf, wind, flip) => rib * 24 + leaf * 8 + wind * 2 + flip;
const BIRCH = [];
for (let rib = 0; rib < 2; rib++) for (let leaf = 0; leaf < 3; leaf++) for (let wind = 0; wind < 4; wind++) for (let flip = 0; flip < 2; flip++) BIRCH.push(birch({ rib, leaf, wind, flip }));

// The house front (26 × 32): the door's part of a half-timbered cottage, the
// tiles of its eaves above, a door a figure fits through, a small lamp on the
// wall beside it, a window at its right. Frames: lit (the window and the
// lamp) + 2 snow on the eaves + 4 the door open.
function house(lit, snow, open) {
  const g = grid(26, 32), [P, H, V] = pen(g);
  for (let y = 0; y < 6; y++) for (let x = Math.max(0, 3 - y); x <= Math.min(25, 22 + y); x++) P(x, y, y % 2 ? ((x + y) % 4 === 0 ? "X" : "R") : "X");
  H(0, 25, 6, "t");
  for (let y = 7; y < 31; y++) { H(1, 24, y, "H"); P(23, y, "h"); }
  H(1, 24, 7, "T");
  V(1, 7, 30, "T"); V(24, 7, 30, "t"); V(14, 7, 30, "T"); H(15, 23, 24, "T");
  // the door with its frame, a pane, two boards and a knob
  H(3, 12, 9, "T"); H(3, 12, 10, "T"); V(3, 10, 30, "T"); V(12, 10, 30, "T");
  for (let y = 11; y <= 30; y++) { H(4, 11, y, open ? "t" : "D"); if (!open) P(8, y, "d"); }
  if (open) V(4, 11, 30, "D");
  else { H(6, 9, 13, lit ? "Y" : "v"); H(6, 9, 14, lit ? "Y" : "v"); H(5, 10, 18, "d"); P(10, 21, "y"); }
  // the lamp on its bracket
  H(15, 17, 10, "k"); P(17, 11, "k"); H(16, 18, 12, "k"); H(16, 18, 13, lit ? "Y" : "z"); H(16, 18, 14, lit ? "Y" : "z"); H(16, 18, 15, "k");
  // the window with its frame, a cross bar and a flower box
  H(17, 22, 17, "T"); V(17, 17, 23, "T"); V(22, 17, 23, "T");
  for (let y = 18; y <= 22; y++) H(18, 21, y, lit ? "Y" : "v");
  H(18, 21, 20, "n");
  H(17, 22, 23, "b"); [18, 20].forEach((x) => { P(x, 22, "r"); P(x + 1, 22, "G"); });
  H(2, 13, 31, "z"); H(14, 24, 31, "T");
  if (snow) { H(3, 22, 0, "n"); H(2, 23, 1, "n"); [2, 3, 4].forEach((y) => { P(3 - y, y, "n"); P(22 + y, y, "n"); }); H(0, 25, 5, "n"); H(17, 22, 16, "n"); H(16, 18, 11, "n"); }
  return out(g);
}
const HOUSE = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => house(f & 1, f & 2, f & 4));

// ---- the people (12 × 19, facing right). o: legs [a, b] | "tuck" | "sit",
// arm, hat ("cap" | "straw" | null), skirt, up (the head thrown back, looking up).
function person(o) {
  const g = grid(12, 19), [P, H] = pen(g), { W, Wd, Lc, F = "k", N, skirt, hat, up } = o;
  const dy = o.legs === "sit" ? 3 : 0;
  const eyes = up ? 2 : 3, back = up ? 1 : 0;
  if (hat === "cap" && up) { H(3, 7, 0, "k"); H(2, 8, 1, "k"); H(9, 10, 0, "k"); }
  else if (hat === "cap") { H(4, 8, dy, "k"); H(3, 9, 1 + dy, "k"); H(9, 10, 2 + dy, "k"); }
  else if (hat === "straw") { H(4, 8, dy, "y"); H(4, 8, 1 + dy, "a"); H(2, 10, 2 + dy, "y"); }
  else { H(4 - back, 8 - back, dy, N); H(3 - back, 9 - back, 1 + dy, N); }
  for (let y = 2; y <= 5; y++) if (!(hat === "straw" && y === 2)) H(4, 8, y + dy, "s");
  H(3, 3, 2 + dy, N); H(3, 3, 3 + dy, N);
  if (skirt && !up) { H(4, 6, 2 + dy, N); P(4, 3 + dy, N); } // her fringe
  P(6, eyes + dy, "k"); P(8, eyes + dy, "k");
  if (skirt) { for (let y = 2; y <= 8; y++) P(2, y + dy, y % 3 ? N : "a"); P(3, 4 + dy, N); P(3, 5 + dy, N); P(2, 9 + dy, "r"); }
  H(5, 7, 6 + dy, "s");
  for (let y = 7; y <= 11; y++) { H(4, 8, y + dy, W); P(3, y + dy, Wd); }
  if (o.vest) { for (let y = 7; y <= 11; y++) { P(4, y + dy, o.vest); P(5, y + dy, o.vest); P(8, y + dy, o.vest); } }
  if (skirt) { H(3, 8, 12 + dy, "n"); H(3, 9, 13 + dy, skirt); if (dy === 0) { H(2, 9, 14, skirt); H(2, 9, 15, skirt); } }
  const foot = (x) => H(x, x + 2, 18, F);
  if (o.legs === "sit") {
    if (skirt) { H(2, 11, 16, skirt); H(2, 11, 17, skirt); H(10, 11, 18, F); }
    else { H(3, 10, 15, Lc); H(3, 10, 16, Lc); H(9, 10, 17, Lc); foot(9); }
  } else if (o.legs === "tuck") { H(3, 5, 15, Lc); H(7, 9, 15, Lc); H(3, 4, 16, F); H(8, 9, 16, F); if (skirt) H(2, 9, 14, skirt); }
  else {
    const [a, b] = o.legs || [0, 0], y0 = skirt ? 16 : 12;
    for (let y = y0; y <= 17; y++) { const t = (y - y0) / Math.max(1, 17 - y0); H(4 + Math.round(a * t), 5 + Math.round(a * t), y, skirt ? "s" : Lc); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, skirt ? "s" : Lc); }
    foot(3 + a); foot(7 + b);
  }
  const d = dy;
  switch (o.arm) {
    case "up": H(9, 10, 8 + d, W); P(10, 7 + d, W); P(11, 6 + d, "s"); H(2, 2, 7 + d, W); P(1, 6 + d, "s"); break;
    case "reach": P(9, 8 + d, W); P(10, 8 + d, W); P(10, 7 + d, W); P(11, 7 + d, "s"); break;
    case "front": H(9, 10, 9 + d, W); P(11, 9 + d, "s"); break;
    case "wave": P(9, 7 + d, W); P(10, 6 + d, W); P(10, 5 + d, W); P(10, 4 + d, "s"); break;
    case "out": H(9, 10, 7 + d, W); P(11, 7 + d, "s"); H(1, 2, 7 + d, W); P(0, 7 + d, "s"); break;
    default: for (let y = 7; y <= 10; y++) P(9, y + d, W); P(9, 11 + d, "s");
  }
  return out(g);
}
// Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 reach, 8 hands forward, 9
// sit, 10 wave, 11 looking up. arm: the arm while walking and standing.
const cast12 = (o, arm) => [
  ...[[-1, 1], [0, 0], [1, -1], [0, 0]].map((legs) => person({ ...o, legs, arm })),
  person({ ...o, legs: "tuck", arm: "up" }), person({ ...o, legs: [-2, 2], arm: "out" }), person({ ...o, arm }),
  person({ ...o, arm: "reach" }), person({ ...o, arm: "front" }), person({ ...o, legs: "sit", arm: "front" }), person({ ...o, arm: "wave" }),
  person({ ...o, up: true }),
];
const FR = { stand: 6, jump: 4, slip: 5, reach: 7, front: 8, sit: 9, wave: 10, look: 11 };
const LAD = cast12({ W: "n", Wd: "w", Lc: "a", N: "b", hat: "cap", vest: "V" });
const LADEN = cast12({ W: "n", Wd: "w", Lc: "a", N: "b", hat: "cap", vest: "V" }, "front"); // a hand on the birch he carries
const LASS = cast12({ W: "n", Wd: "w", Lc: "s", N: "b", skirt: "r", vest: "u" });
const FARMER = cast12({ W: "F", Wd: "f", Lc: "a", N: "a", hat: "straw" });

// The Pfingstl (14 × 22): a boy inside a bush of fresh leaves from head to
// foot, only his eyes peeping out and his feet below. Frames: 0–3 walk, 4
// jump, 5 slip, 6 stand, 7 shaking his leaves.
function pfingstl(legs = [0, 0], shake = 0) {
  const g = grid(14, 22), [P, H] = pen(g);
  const half = [1, 2, 3, 3, 4, 4, 5, 5, 4, 5, 5, 6, 5, 6, 6, 5, 6, 6, 6, 5];
  half.forEach((w, y) => {
    for (let x = 7 - w; x < 7 + w; x++) {
      const k = hash(x + shake * 2, y + shake), edge = x === 7 - w || x === 6 + w;
      if (edge && (k + y) % 3 === 0) continue;
      P(x, y, k < 2 ? "G" : k < 5 ? "J" : "L");
    }
  });
  for (let y = 3; y < 19; y += 3) { P(0 + ((y + shake) % 2), Math.min(19, y + 8), "J"); }
  H(5, 9, 5, "s"); H(5, 9, 6, "s"); P(6, 5, "k"); P(8, 5, "k"); H(6, 8, 7, "s");
  H(4 + legs[0], 5 + legs[0], 20, "a"); H(8 + legs[1], 9 + legs[1], 20, "a");
  H(4 + legs[0], 6 + legs[0], 21, "k"); H(8 + legs[1], 10 + legs[1], 21, "k");
  return out(g);
}
const PFINGSTL = [pfingstl([-1, 1], 0), pfingstl(), pfingstl([1, -1], 1), pfingstl([0, 0], 1), pfingstl([-1, 1], 1), pfingstl([-2, 2], 0), pfingstl(), pfingstl([0, 0], 2)];

// The ox (24 × 17, facing right): brown, standing, pale horns, a garland of
// leaves and flowers round its neck and horns. Frames 0–3 walk.
function ox(step) {
  const g = grid(24, 17), [P, H, V] = pen(g);
  // the body
  for (let y = 5; y <= 11; y++) H(y === 5 || y === 11 ? 4 : 3, y === 5 ? 15 : 17, y, y > 9 ? "C" : "c");
  H(4, 14, 4, "c");
  V(2, 6, 11, "C"); V(1, 8, 13, "C"); P(1, 14, "a");
  // neck and head
  for (let y = 4; y <= 9; y++) H(16, 19, y, "c");
  for (let y = 3; y <= 8; y++) H(18, 22, y, "c");
  H(19, 23, 8, "M"); H(20, 23, 9, "M"); P(23, 8, "k");
  P(21, 5, "k"); P(17, 3, "C"); P(17, 4, "C");
  // horns
  P(19, 2, "e"); P(18, 1, "e"); P(18, 0, "e"); P(22, 2, "e"); P(23, 1, "e"); P(23, 0, "e");
  // legs
  const s = [[0, 1], [0, 0], [1, 0], [0, 0]][step];
  [[4, s[0]], [7, s[1]], [13, s[1]], [16, s[0]]].forEach(([x, lift]) => { V(x, 12, 15 - lift, "C"); V(x + 1, 12, 15 - lift, "c"); H(x, x + 1, 16 - lift, "k"); });
  // the garland: round the neck, and across the brow
  [[14, 4], [15, 5], [15, 6], [16, 7], [16, 8], [17, 9], [17, 10], [18, 11], [19, 11], [20, 10]].forEach(([x, y], i) => {
    P(x, y, i % 3 === 1 ? "y" : "G"); P(x + 1, y, i % 4 === 2 ? "r" : "J");
  });
  H(18, 22, 3, "J"); P(19, 3, "r"); P(21, 3, "y"); P(20, 2, "G");
  return out(g);
}
const OX = [0, 1, 2, 3].map(ox);

// The cloth on the grass (26 × 9): a checked cloth, a basket with a loaf,
// tufts of grass round it.
const CLOTH = (() => {
  const g = grid(26, 9), [P, H, V] = pen(g);
  for (let y = 6; y <= 7; y++) for (let x = 2; x <= 23; x++) P(x, y, ((x >> 1) + y) % 2 ? "n" : "r");
  H(3, 22, 8, "d");
  // the basket with its handle and the loaf
  H(10, 15, 3, "b"); H(10, 15, 4, "l"); H(10, 15, 5, "b"); P(9, 3, "a"); P(16, 3, "a"); H(11, 14, 0, "a"); P(10, 1, "a"); P(15, 1, "a"); P(10, 2, "a"); P(15, 2, "a");
  H(11, 14, 2, "l"); H(12, 13, 1, "l"); P(12, 2, "y");
  [[0, 6], [1, 5], [1, 7], [24, 6], [25, 5], [24, 8], [0, 8]].forEach(([x, y]) => { P(x, y, "G"); P(x, y + 1 > 8 ? y : y + 1, "J"); });
  return out(g);
})();

// The same birch carried on the shoulder (38 × 31): the butt before him, held
// in his hand, the trunk going up over the shoulder behind his neck (it is
// pinned behind his body), the whole crown above and behind him, ribbons
// hanging straight down. Its own outline. Frames: 0 bare (just cut), 1 with
// its ribbons.
const CARRY_BUTT = [35, 27];
function carried(rib) {
  const g = grid(36, 29), [P] = pen(g), [bx, by] = [CARRY_BUTT[0] - 1, CARRY_BUTT[1] - 1];
  // (x, y) of the standing birch, leaning back 60 degrees
  const at = (x, y) => { const t = BH - 1 - y, s = x - 8; return [Math.round(bx - t * 0.87 + s * 0.5), Math.round(by - t * 0.5 - s * 0.87)]; };
  const stick = (a, b, ch) => line(g, ...at(...a), ...at(...b), ch);
  for (const [x, y] of [[3, 10], [13, 9], [2, 14], [14, 15]]) stick([8, y - 1], [x, y], "a");
  const [x0, y0] = at(8, 4), [x1, y1] = at(8, BH - 1);
  line(g, x0, y0, x1, y1, "n");
  line(g, x0 + 6, y0 + 4, x1, y1 + 1, "w");
  [11, 17, 20, 24, 28].forEach((y) => P(...at(8, y), "k"));
  P(x1, y1, "a"); P(x1, y1 + 1, "a");
  for (const [cx, cy, r] of CLUSTERS) leaves(P, ...at(cx, cy), r);
  const framed = outlined(g), [Q] = pen(framed);
  // the ribbons hang from under the crown
  if (rib) [[10, 7, "r"], [12, 8, "O"], [15, 7, "u"], [18, 7, "P"]].forEach(([x, len, ch]) => {
    const y = framed.findLastIndex((row, i) => i < 24 && /[GJLB]/.test(row[x]));
    for (let k = 0; k < len; k++) Q(x - (k > 3 ? 1 : 0), y + k, ch);
  });
  return out(framed);
}
const CARRIED = [carried(0), carried(1)];
// The lantern in the hand after dark (5 × 7).
const LANTERN = ["..k..", ".kkk.", "kYYYk", "kYnYk", "kYYYk", "kYYYk", ".kkk."];
// Ribbons held in the hand (5 × 9).
const BUNCH = [".y...", ".ry..", "uryP.", "u.y.P", "ur.yP", "u.r.P", "u.ry.", "..r..", "..r.."];
// A heart, the sign of affection.
const HEART = [".r.r.", "rrrrr", "rrrrr", ".rrr.", "..r.."];
// The farmer leading the ox on its rope, one picture so the ox stays on its
// lead (42 × 19): frames 0–3 walk, 4 jump, 5 slip.
function leading(step, man) {
  const g = grid(42, 19);
  line(g, 23, 11, 27, 14, "a");
  line(g, 27, 14, 31, 11, "a");
  return stamp(stamp(out(g), OX[step], 0, 2), man, 30, 0);
}
const LED = [0, 1, 2, 3, 4, 5].map((k) => leading(k > 3 ? 1 : k, FARMER[k]));

// Dark glasses over the eyes, on every frame with a face.
const shadesRow = (f) => { const y = f.findIndex((r) => r.includes("sksk")); return y < 0 ? null : [y, f[y].indexOf("sksk"), f[y].indexOf("sksk") + 3]; };

const ART = {
  birch: { frames: BIRCH, ring: false, pal: PF_PAL },
  house: { frames: HOUSE, pal: PF_PAL },
  lad: { frames: LAD, pal: PF_PAL },
  laden: { frames: LADEN, pal: PF_PAL },
  lass: { frames: LASS, pal: PF_PAL },
  oxled: { frames: LED, pal: PF_PAL },
  ladSnow: { frames: snowTop(LAD, { rel: true, maxRow: 2 }), ring: false, pal: PF_PAL },
  lassSnow: { frames: snowTop(LASS, { rel: true, maxRow: 2 }), ring: false, pal: PF_PAL },
  oxledSnow: { frames: snowTop(LED, { rel: true, maxRow: 6 }), ring: false, pal: PF_PAL },
  ladShades: { frames: shadesOn(LAD, shadesRow), ring: false, pal: PF_PAL },
  lassShades: { frames: shadesOn(LASS, shadesRow), ring: false, pal: PF_PAL },
  oxledShades: { frames: shadesOn(LED, shadesRow), ring: false, pal: PF_PAL },
  pfingstl: { frames: PFINGSTL, pal: PF_PAL },
  pfingstlSnow: { frames: snowTop(PFINGSTL, { rel: true, maxRow: 4 }), ring: false, pal: PF_PAL },
  cloth: { frames: [CLOTH], pal: PF_PAL },
  carried: { frames: CARRIED, ring: false, pal: PF_PAL },
  lantern: { frames: [LANTERN], pal: PF_PAL },
  bunch: { frames: [BUNCH], pal: PF_PAL },
  heart: { frames: [HEART], pal: PF_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The birch's leaves: snow on them, limp in a freeze, else fresh.
const leafOf = (ctx) => (ctx.family === "snow" ? 2 : ctx.band === "freezing" ? 1 : 0);
// The house front's frame: the window and the lamp lit when lamps are, snow
// on the eaves.
const houseFrame = (ctx) => (ctx.family === "snow" ? 2 : 0) + (lampsLit(ctx) ? 1 : 0);
// What the weather and the light change on a birch, and on the house with its
// birch: another key, another picture.
const birchLook = (ctx) => `${leafOf(ctx)}${windOf(ctx)}`;
const doorLook = (ctx) => `${houseFrame(ctx)}${birchLook(ctx)}`;
// May a cloth be laid on the grass?
const sitsOut = (ctx) => !["rain", "storm", "snow", "exceptional"].includes(ctx.family) && ctx.band !== "freezing";
// The heat of the day: hot, by day, and dry.
const heatOfDay = (ctx) => ctx.band === "hot" && (ctx.phase === "morning" || ctx.phase === "afternoon") && sitsOut(ctx);
// How a walk goes: to the birch's door out of the rain, to a rest in its
// shade in the heat of the day, else straight on.
const walkWay = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? "shelter" : heatOfDay(ctx) ? "shade" : "stroll");
// The mark of an opener seen: the birch once for the night, her finding it
// once for the dawn, the ribbons once for the day, the ox and the Pfingstl once a morning and once an afternoon.
const markOf = (opener, phase) => ({ fasten: "birch", tie: "tied", greet: "found" }[opener] || `${opener}-${phase}`);
// One sequence's scene. seen: the marks of the date so far. → { scene,
// opener?, way, birch, stand }: opener plays first, until it was seen, then
// scene. birch: the door's birch: "none" (not yet there), "fasten" (being
// put up), "stands". stand: the birch the ribbons are tied on is out.
function plan(ctx, seen = {}) {
  const c = cell(ctx); // 0 small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night
  const picnic = !sitsOut(ctx) || heatOfDay(ctx) ? "walk" : "picnic";
  const p = { scene: "walk", opener: null, way: walkWay(ctx), birch: "stands", stand: false };
  if (ctx.part === "lead") {
    p.scene = ["lantern", "carry", "carry", "carry", "carry", "admire"][c];
    p.birch = "none";
    if (c === 3 || c === 4) Object.assign(p, { opener: "tie", stand: true });
    if (c === 5) Object.assign(p, { opener: "fasten", birch: "fasten" });
  } else if (!ctx.dayIndex) {
    if (c === 0) Object.assign(p, { scene: "admire", opener: "fasten", birch: "fasten" });
    else if (c === 1) p.opener = "greet";
    else if (c === 2) p.opener = "ox";
    else if (c === 3) Object.assign(p, { scene: picnic, opener: "ox" });
    else if (c === 5) p.scene = "lantern";
  } else {
    if (c === 0 || c === 5) p.scene = "lantern";
    else if (c === 2) p.opener = "pfingstl";
    else if (c === 3) Object.assign(p, { scene: picnic, opener: "pfingstl" });
  }
  if (p.opener && seen[markOf(p.opener, ctx.phase)]) {
    if (p.opener === "fasten") p.birch = "stands";
    p.opener = null;
  }
  return p;
}
// The date's record; the small hours of Whit Sunday go on from Saturday's
// evening (one night, two dates).
function dateOf(run, ctx) {
  const had = run.owner.pfDate, night = had && had.day === run.day - 1 && ctx.part === "day" && !ctx.dayIndex && had.st.birch;
  return diaryOf(run, "pfDate", { st: night ? { birch: true } : {} });
}

// ---- decorations
const PAD = 24, DOOR_AT = 0.62;
// px in the door decoration's box (and the birch's own): the trunk, the
// house's box (the birch beside the door), the middle of the door, the lamp.
const TRUNK = (ML + 1 + 9) * 2, HOUSE_DX = 52, DOOR_C = HOUSE_DX + 17, LAMP_X = HOUSE_DX + 36, LAMP_Y = 28;
const DOOR_W = HOUSE_DX + 56, DOOR_H = 68, DOOR_IN = 2;
// The birch drawn in a box at (x, y), its ribbons stirring with the wind.
function birchHtml(S, ctx, x, y, rib, cls = "birch") {
  return frameHtml(S.birch, birchFrame(rib, leafOf(ctx), windOf(ctx), 0), x, y, { cls });
}
function stir(run, el, ctx, rib) {
  const w = windOf(ctx);
  if (!el || w === 0 || !rib) return;
  run.loop(el.querySelector("img"), sprites().birch.w, [0, 1400, 700, 380][w], 2, birchFrame(rib, leafOf(ctx), w, 0));
}
// A house front with the birch beside its door, or on a page whose every card
// is too narrow for it the birch alone. data.birch: it stands there.
function doorDecor(run, S, ctx, shown) {
  const cards = DECOR.forPass(run.owner), house = !cards.length || cards.some((c) => c.width >= DOOR_W + 2 * DOOR_IN);
  return run.decorate({
    id: "pfingsten-door", zone: "centre-top", at: DOOR_AT, w: house ? DOOR_W : S.birch.w, h: DOOR_H, inset: DOOR_IN, sink: 3,
    data: { cards: new Set(), birch: shown, open: false, house, look: doorLook(ctx) },
    pick: pickWide,
    draw: (box) => {
      const ctx = box.ctx || {};
      const front = !house ? "" : (lampsLit(ctx) ? glowHtml(48, LAMP_X, LAMP_Y) : "") + frameHtml(S.house, houseFrame(ctx) + (box.data.open ? 4 : 0), HOUSE_DX, DOOR_H - S.house.h, { cls: "house" });
      box.el.innerHTML = `${front}${box.data.birch ? birchHtml(S, ctx, 0, DOOR_H - S.birch.h, 1) : ""}`;
      if (box.data.birch) stir(run, box.el.querySelector(".birch"), ctx, 1);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// The widest platform with a blank spot above it, kept for the window: one
// with room beside the door, else any it fits on.
function pickWide(cards, d) {
  const kept = cards.filter((c) => d.data.cards.has(c.el));
  if (kept.length) return kept.slice(0, 1);
  const from = (w) => blankFirst(cards.filter((c) => c.width >= w && c.top < innerHeight * 0.85).sort((a, b) => b.width - a.width || a.top - b.top), d)[0];
  const best = from(d.w + 40) || from(d.w + 2 * d.inset);
  if (!best) return [];
  d.data.cards.add(best.el);
  return [best];
}
const held = (st, own) => new Set([st.door, st.village, st.stand, st.cloth].filter((d) => d && d !== own && !d.dead).flatMap((d) => [...d.data.cards]));
const pickOther = (st, minW) => (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= minW && !held(st, d).has(c.el));
// A birch standing on its own on a card: for the ribbons to be tied on (the
// eve), or elsewhere in the village (the days); on a narrower card when no
// other is free.
function standDecor(run, st, S, ctx, id, rib) {
  return run.decorate({
    id, zone: "centre-top", at: 0.3, w: S.birch.w, h: S.birch.h, inset: 8, sink: 3,
    data: { cards: new Set(), rib, look: birchLook(ctx) },
    pick: (cards, d) => {
      const own = pickOther(st, 120)(cards, d);
      return own.length ? own : pickOther(st, S.birch.w + 16)(cards, d);
    },
    draw: (box) => {
      const ctx = box.ctx || {};
      box.el.innerHTML = birchHtml(S, ctx, 0, 0, box.data.rib);
      stir(run, box.el.querySelector(".birch"), ctx, box.data.rib);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
function clothDecor(run, st, S) {
  const sp = S.cloth;
  return run.decorate({
    id: "pfingsten-cloth", zone: "centre-top", at: 0.35, w: sp.w, h: sp.h, inset: 8, sink: 4,
    reach: { t: 18, l: 14, r: 14 }, // the two who sit on it: the blank spot is theirs too
    data: { cards: new Set() },
    pick: pickOther(st, sp.w + 60),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0); },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// The birch at the door, from now on and for the rest of the date.
function showBirch(st) {
  const d = st.door;
  diaryMark(st.D, "birch");
  if (!d || d.dead || d.data.birch) return;
  d.data.birch = true;
  DECOR.redraw(d);
  const el = firstBox(d) && firstBox(d).el.querySelector(".birch");
  if (el) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" });
}
// The ribbons on the standing birch, from now on and for the rest of the date.
function tieRibbons(run, st) {
  const d = st.stand;
  diaryMark(st.D, "tied");
  if (!d || d.dead || d.data.rib) return;
  fadeFrame(run, d, 1, 600, "rib");
  const box = firstBox(d);
  if (box) for (const colour of ["#d8262c", "#f08a1d", "#3b6fd4"]) puff(run, box.x + TRUNK, box.y + box.h / 2, { n: 2, spread: 22, colour, parent: d.g });
}
// Mark an opener as seen once its actor is on view.
function markSeen(run, st, el, mark) {
  follow(run, el, (pos) => {
    if (!st.D.st[mark] && shown(el) && pos.left >= 0 && pos.left + pos.w <= innerWidth && pos.top < innerHeight - pos.h / 2) diaryMark(st.D, mark);
  });
}

// ---- the people (name: their actor's, written out for the self-test's descriptor)
const KINDS = {
  lad: { name: "lad", umbrella: [6, -14], mouth: [6, 12] },
  lass: { name: "lass", umbrella: [6, -14], mouth: [6, 12] },
  oxled: { name: "oxled", umbrella: [57, -12], mouth: [34, 12] },
  pfingstl: { name: "pfingstl", umbrella: null, mouth: null },
};
function dressAs(run, S, kind, look, o = {}) {
  return (el) => {
    const k = KINDS[kind];
    if (o.carry) { // behind his body, over the shoulder; the butt just past his hand
      const [bx, by] = CARRY_BUTT;
      el.fl.insertBefore(frameEl(S.carried, o.carry === "ribboned" ? 1 : 0, 30 - 2 * bx, 24 - 2 * by, { attrs: 'data-look="carried"' }), el.fl.firstChild);
    }
    if (o.lantern) run.wear(el, S.lantern, look.acc === "umbrella" ? -4 : 15, 23, "lantern");
    if (o.bunch) run.wear(el, S.bunch, 20, 20, "bunch");
    LOOKS.dress(run, el, look, { umbrella: k.umbrella || undefined, strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: 76, mouth: k.mouth || undefined });
  };
}
const speedOf = (look, v) => ({ speed: v * (look.hurry ? LOOKS.HURRY : 1), cycle: 480 / (look.hurry ? LOOKS.HURRY : 1) });
// A walk of `who` ([{ kind, body?, o, stop(geo) → x }]) from `side`, stopping
// by the decoration `on` for beat(C, A, geo) when it stands on a platform:
// along its card, or with o.route over the usual route, by way of that card
// and past the village's birch. No beat: past it. Without its card: over the
// usual route, or along the bottom edge (no stops there); o.pass(A) then
// stands for the beat, once at the place or at the end of the walk.
// o: speed, gap.
async function walkTo(run, st, ctx, side, who, on, beat, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx), sp = speedOf(look, o.speed || 58);
  const box = firstBox(on), cards = DECOR.forPass(run.owner);
  const c = box && cards.length >= 2 ? cards.find((q) => q.el === box.card.el) : null;
  const geo = c && { c, box, side, x: box.x }, clampX = (x) => Math.min(c.r - 16, Math.max(c.l + 16, x));
  const spots = c && beat ? who.map((m) => clampX(m.stop(geo))) : [];
  let legs, k = 0;
  if (c) {
    const past = o.route ? firstBox(st.village) : null;
    legs = o.route ? routeVia(run, { cards, side, want: new Set([c.el, ...(past ? [past.card.el] : [])]), max: 3 }) : null;
    k = legOnCard(legs, c.el);
    if (k < 0) { legs = [cardLeg(c, side, PAD)]; k = 0; }
    const reach = (L, xs) => { if (L && xs.length) stretchLeg(L, legDir(L) > 0 ? Math.min(...xs) : Math.max(...xs), legDir(L) > 0 ? Math.max(...xs) : Math.min(...xs), 16); };
    reach(legs[k], spots);
    if (past) reach(legs[legOnCard(legs, past.card.el)], [past.x, past.x + past.w]);
  }
  return castPass(run, { side, legs, ...sp, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, route) => {
    const A = {};
    for (const m of who) A[m.kind] = C.actor(S[m.body || m.kind], KINDS[m.kind].name, { dress: dressAs(run, S, m.kind, look, m.o) });
    if (o.mark) markSeen(run, st, A[who[0].kind].el, o.mark);
    const M = who.map((m) => ({ a: A[m.kind] }));
    if (!route) {
      const ms = Math.min(16000, ((C.vw + 80) / sp.speed) * 1000), u = box ? (box.x + box.w / 2) / C.vw : 0.5;
      if (o.pass) C.wait(ms * (side > 0 ? u : 1 - u)).then((ok) => ok && o.pass(A));
      await Promise.all(M.map((m, i) => C.wait((i * 1000 * (o.gap || 30) * 1.5) / sp.speed).then((ok) => ok && C.stroll(m.a, side, ms))));
      return;
    }
    const stops = spots.length ? [{ leg: k, x: spots[0], spots: spots.map((x) => ({ leg: k, x })), action: () => beat(C, A, geo) }] : [];
    if ((await groupPass(C, route, M, { stops, stand: FR.stand, gap: o.gap || 30, side })) && o.pass && !stops.length) o.pass(A);
  });
}
// The x of a point `dx` px into the door decoration's box.
const at = (geo, dx) => geo.x + dx;
const heart = (run, S, a) => rise(run, a.el, S.heart, a.w / 2, 2, { up: 24, ms: 1800 });

// ---- the scenes
// Stroll through the village, past the birch at the door and the other one;
// in rain to the door's shelter, one on each side of it (the door and its
// lamp stay in view), in the heat of the day to the birch's shade (both on
// its free side, or one on each side on a card with no room there).
function walk(run, st, ctx, side, way) {
  const room = (g) => at(g, TRUNK - 44) >= g.c.l + 16;
  const who = [
    { kind: "lass", stop: (g) => at(g, way === "shade" ? TRUNK - (room(g) ? 16 : 22) : TRUNK - (st.door.data.house ? 8 : 40)) },
    { kind: "lad", stop: (g) => at(g, way === "shade" ? TRUNK + (room(g) ? -44 : 22) : DOOR_C + 48) },
  ];
  return walkTo(run, st, ctx, side, who, st.door, way === "stroll" ? null : async (C, A) => {
    const list = [A.lass, A.lad];
    if (way === "shade") return C.hold(list.map((a) => [a, FR.sit, 1]), 5000);
    return C.hold([[A.lass, FR.stand, 1], [A.lad, FR.stand, -1]], 4500);
  }, { route: way !== "shade" });
}
// A slow walk by the door after dark, a lantern in the hand.
function lantern(run, st, ctx, side) {
  return walkTo(run, st, ctx, side, [{ kind: ctx.part === "lead" ? "lad" : "lass", o: { lantern: true }, stop: (g) => at(g, DOOR_C + 24) }], st.door, (C, A) => {
    const a = Object.values(A)[0];
    return C.hold([[a, FR.stand, -1]], 1800);
  }, { speed: 40 });
}
// The eve by day: a young birch carried home, she with the ribbons.
function carry(run, st, ctx, side) {
  return walkTo(run, st, ctx, side, [{ kind: "lad", body: "laden", o: { carry: "bare" } }, { kind: "lass", o: { bunch: true } }], st.door, null, { speed: 48, gap: 78, route: true });
}
// What he or she holds fades out where it is (no longer marked as held).
function dropLook(run, a, name) {
  const e = a && a.el.querySelector(`[data-look="${name}"]`);
  if (!e) return;
  e.removeAttribute("data-look");
  const gone = () => e.remove();
  run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: "ease-in-out", fill: "forwards" }).finished.then(gone, gone);
}
// The eve's afternoon: the two tie ribbons on the standing birch.
function tie(run, st, ctx, side) {
  const done = (A) => { tieRibbons(run, st); dropLook(run, A.lass, "bunch"); };
  return walkTo(run, st, ctx, side, [
    { kind: "lass", o: { bunch: true }, stop: (g) => at(g, TRUNK + 26) },
    { kind: "lad", stop: (g) => at(g, TRUNK - 26) },
  ], st.stand, async (C, A) => {
    const a = A.lass, b = A.lad;
    for (let k = 0; k < 4; k++) if (!(await C.hold([[a, k % 2 ? FR.front : FR.reach, -1], [b, k % 2 ? FR.reach : FR.front, 1]], 600))) return false;
    done(A);
    if (!(await C.hold([[a, FR.look, -1], [b, FR.look, 1]], 1000))) return false;
    return C.hold([[a, FR.wave, -1], [b, FR.wave, 1]], 1400);
  }, { pass: done });
}
// The night: he brings the birch to the door and stands it beside it.
function fasten(run, st, ctx, side) {
  const put = (A) => { dropLook(run, A.lad, "carried"); showBirch(st); };
  return walkTo(run, st, ctx, side, [{ kind: "lad", body: "laden", o: { carry: "ribboned" }, stop: (g) => at(g, TRUNK - 20) }], st.door, async (C, A) => {
    const a = A.lad;
    C.pose(a, FR.reach, 1);
    if (!(await C.wait(600))) return false;
    put(A);
    C.swap(a, sprites().lad);
    for (let k = 0; k < 3; k++) if (!(await C.hold([[a, FR.reach, 1]], 450)) || !(await C.hold([[a, FR.front, 1]], 350))) return false;
    if (!(await C.hold([[a, FR.look, 1]], 1200))) return false;
    heart(run, sprites(), a);
    return C.hold([[a, FR.wave, 1]], 1500);
  }, { speed: 46, pass: put });
}
// He comes by the birch he stood there and looks up at it.
function admire(run, st, ctx, side) {
  return walkTo(run, st, ctx, side, [{ kind: "lad", stop: (g) => at(g, TRUNK - 20) }], st.door, (C, A) => C.hold([[A.lad, FR.look, 1]], 2400).then((ok) => ok && C.hold([[A.lad, FR.wave, 1]], 1400)), { speed: 44 });
}
// Sunday's dawn: she steps out of the open door, finds the birch and is glad.
async function greet(run, st, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), box = firstBox(st.door), cards = DECOR.forPass(run.owner);
  const c = box && cards.length >= 2 ? cards.find((q) => q.el === box.card.el) : null;
  if (!c || !st.door.data.house) return walk(run, st, ctx, 1, walkWay(ctx));
  const door = box.x + DOOR_C, leg = cardLeg(c, -1, PAD), open = (v) => setDecor(st.door, "open", v);
  try {
    return await castPass(run, { side: -1, legs: [leg], ...speedOf(look, 36), halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C) => {
      const a = C.actor(S.lass, KINDS.lass.name, { dress: dressAs(run, S, "lass", look) });
      C.place(a, door + 8, leg.y, -1);
      a.el.style.opacity = "0";
      open(true);
      if (!(await C.wait(500)) || !(await throughDoor(C, a, door, true, { d: -1, stand: FR.stand, ms: 700 }))) return;
      if (!(await C.wait(700))) return;
      // out past the birch, a look back up at it, a little hop for joy
      if (!(await C.walk(a, leg, Math.max(c.l + 16, box.x + TRUNK - 26)))) return;
      open(false);
      diaryMark(st.D, markOf("greet"));
      if (!(await C.hold([[a, FR.look, 1]], 1800))) return;
      C.pose(a, FR.jump, 1);
      heart(run, S, a);
      if (!(await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x, a.y - 10), C.at(a, a.x, a.y)], 480, "ease-in-out"))) return;
      if (!(await C.hold([[a, FR.reach, 1]], 1800))) return;
      if (!(await C.hold([[a, FR.wave, 1]], 1400))) return;
      open(true);
      if (!(await C.walk(a, leg, door))) return;
      await throughDoor(C, a, door, false, { stand: FR.stand, ms: 600 });
    });
  } finally { open(false); }
}
// The farmer leads the garlanded ox down the street, over the cards.
function leadOx(run, st, ctx, side) {
  const S = sprites(), look = LOOKS.of(ctx);
  const dress = dressAs(run, S, "oxled", look);
  return cardPass(run, { sprite: S.oxled, name: "oxled", side, look: { ...look, slip: false }, speed: 40, cycle: 720, dress: (el) => { dress(el); markSeen(run, st, el, markOf("ox", ctx.phase)); } });
}
// The Pfingstl walks through; at the door he shakes his leaves.
function pfingstlWalk(run, st, ctx, side) {
  return walkTo(run, st, ctx, side, [{ kind: "pfingstl", stop: (g) => at(g, DOOR_C + 24) }], st.door, async (C, A) => {
    const a = A.pfingstl;
    for (let k = 0; k < 6; k++) {
      if (!(await C.hold([[a, k % 2 ? 6 : 7, -1]], 300))) return false;
      if (k % 2 === 0) puff(run, a.x, a.y - 24, { n: 3, spread: 30, colour: "#8fce45", dy: 14, ms: 900 });
    }
    return C.wait(900);
  }, { speed: 48, route: true, mark: markOf("pfingstl", ctx.phase) });
}
// The cloth on the grass: they walk up and sit on it a while.
function picnic(run, st, ctx, side) {
  return walkTo(run, st, ctx, side, [
    { kind: "lass", stop: (g) => at(g, side > 0 ? g.box.w - 4 : 4) },
    { kind: "lad", stop: (g) => at(g, side > 0 ? 4 : g.box.w - 4) },
  ], st.cloth, async (C, A) => {
    const a = A.lass, b = A.lad, face = (m) => Math.sign(st.cloth && firstBox(st.cloth) ? firstBox(st.cloth).x + firstBox(st.cloth).w / 2 - m.x : 1) || 1;
    if (!(await C.hold([[a, FR.sit, face(a)], [b, FR.sit, face(b)]], 3000))) return false;
    heart(run, sprites(), a);
    return C.hold([[a, FR.sit, face(a)], [b, FR.sit, face(b)]], 4000);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  const st = run.pf || (run.pf = { step: 0 });
  st.D = dateOf(run, ctx);
  const side = st.step++ % 2 ? -1 : 1;
  const p = plan(ctx, st.D.st), scene = p.opener || p.scene;
  // the decorations of this window (the birch at the door arrives with the fastening)
  if (!st.door || st.door.dead) st.door = doorDecor(run, S, ctx, p.birch === "stands");
  if (p.birch === "stands") showBirch(st);
  if (ctx.part !== "lead" && !st.village) st.village = standDecor(run, st, S, ctx, "pfingsten-village", 1);
  if (p.stand && !st.stand) st.stand = standDecor(run, st, S, ctx, "pfingsten-stand", st.D.st.tied ? 1 : 0);
  if (!p.stand && st.stand) { DECOR.retire(st.stand); st.stand = null; }
  if (scene === "picnic" && !st.cloth) st.cloth = clothDecor(run, st, S);
  if (scene !== "picnic" && st.cloth) { DECOR.retire(st.cloth); st.cloth = null; }
  // the weather or the light has changed since they were drawn: they follow
  fadeFrame(run, st.door, doorLook(ctx), 900, "look");
  for (const d of [st.village, st.stand]) fadeFrame(run, d, birchLook(ctx), 900, "look");
  if (!(await run.settle(1500))) return;
  if (scene === "carry") await carry(run, st, ctx, side);
  else if (scene === "tie") await tie(run, st, ctx, side);
  else if (scene === "fasten") await fasten(run, st, ctx, side);
  else if (scene === "admire") await admire(run, st, ctx, side);
  else if (scene === "greet") await greet(run, st, ctx);
  else if (scene === "ox") await leadOx(run, st, ctx, side);
  else if (scene === "pfingstl") await pfingstlWalk(run, st, ctx, side);
  else if (scene === "picnic") await picnic(run, st, ctx, side);
  else if (scene === "lantern") await lantern(run, st, ctx, side);
  else await walk(run, st, ctx, side, p.way);
  await run.sleep(1600);
}

defineSeason({
  id: "pfingsten-de",
  name: "Pfingsten",
  since: "0.3.4",
  version: 2,
  aka: ["Pfingstbaum", "Pfingstbirke"],
  cultures: ["germany"],
  date: DATE.westernEaster(49, 2),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    actor: { name: "the young woman on her walk", select: '[data-sf-actor="lass"]' }, // in every sequence of the dusk, not an opener
    decor: { name: "the house with the birch", id: "pfingsten-door", min: 1 },
  },
  internals: { PF_PAL, ART, BIRCH, HOUSE, LAD, LADEN, LASS, FARMER, PFINGSTL, OX, LED, CARRIED, CLOTH, LANTERN, FR, RIBBONS, birch, birchFrame, plan, markOf, leafOf, houseFrame, doorLook, birchLook, sitsOut, heatOfDay, walkWay, sprites },
});
} // end of the show's own code
}
