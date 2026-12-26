// Skyfolk 0.3.4, show file "sint-piter-nl": built from src/seasons/sint-piter-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "sint-piter-nl";
export const helpers = ["diary","props","route","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, WILD, blank, blankCost, blankFirst, breath, breather, cardLeg, cast, castPass, cell, cycleTiles, defineSeason, diaryMark, diaryOf, dots, evening, fadeIn, fadeOut, firstBox, follow, frameHtml, grid, inkCost, lampsLit, lazyArt, legDir, line, nod, onCardEl, onLeg, out, ownCard, pen, pickCard, propDrop, px, routeStepOut, routeVia, setDecor, shadesOn, sharedArt, shown, snowTop, spotNeed, stamp, steadyGlowHtml, tilesHtml, walkRoute, windOf } = K;
{ // the show's own code
// sint-piter-nl: Sint Piter in Grou, Friesland, 21 February (the two days before: the white-cloaked rider on a black Frisian horse goes through the village with children beside him, comes to a school door, and a child finds its boot in a shop window; on the day: balloons with name cards, at dusk the village waves his boat off from the quay, at night the shoe and the sack at the door)
//
// What the research entry "sint-piter" records, nothing else: the rider in a
// white cloak on a black Frisian horse with children beside him; a small
// child's boot with a present in a shop window among others; his visit to the
// classrooms; on the 21st the balloons with name cards (one source, a small
// beat), the village walking with him to the quay and waving as his boat
// leaves (the small children on one long rope: one source tells of it at his
// arrival, the show carries it over to the farewell); in the evening the
// shoe set out with a sack of presents at the door (spice nuts beside). The
// mitre, the staff and the long white beard are in one source only and drawn
// plain. Nobody accompanies him but the children and the horse; no official
// waits on the quay; the arrival by boat falls on a Saturday with no fixed
// day and is not shown. The stable, the empty quay and every answer to the
// weather are the show's own.
//
// The rider is his own sprite worn on the horse (RIDER, PITER_ON_FOOT): set
// PITER to false and the horse goes riderless, led on a rein by a villager
// who stays with it, and nobody is seen on the boat.

const PITER = true;

// ---- art
const SP_PAL = {
  ...PAL,
  K: "#201e26", M: "#3a3b52", h: "#565a74", T: "#8a5a34", // the black horse, its mane, its sheen; the bridle
  W: "#f6f4ee", V: "#cfd2dd", z: "#8f96ab", F: "#d9a520", // the white cloak and its shade, the beard's shade, the mitre's band
  U: "#8d97ab", j: "#7a4f28", // the robe under the cloak; the staff's wood
  P: "#3a6ea8", Q: "#2c5482", R: "#c2503a", G: "#4e8a4a", Y: "#e3b23c", O: "#d9772f", C: "#7a3b62", // coats and balloons
  L: "#3a3a48", N: "#6a4a32", D: "#c9a063", E: "#2a2a30", // trousers, hair, rope and straw, boots
  B: "#22606c", I: "#163f49", A: "#e8e6df", g: "#9fc4d8", f: "#ffd98a", // the boat's hull, its shade, the cabin, glass, lamp light
  S: "#8b8f98", t: "#6b7079", w: "#4a80ac", v: "#8fbfe0", // stone, its joints; water, a ripple
  X: "#a8533c", x: "#87402f", Z: "#e6dfd0", H: "#5a3d28", q: "#2f5d46", i: "#3a3540", // brick, mortar, frame, dark wood, door, inside
  J: "#b08d57", m: "#8a6a3a", p: "#c49a5c", // the sack, its seam; spice nuts
  l: "#9fb2d2", // the shade under snow, so that it shows on the white cloak
};
const rows = (g) => out(g);

// ---- the black Frisian horse, 34 × 28, facing right. Frames: walk 0-3, 4
// stand, 5 jump, 6 stand, 7 stand (the rider's hand raised), 8 head lowered.
const HW = 34, HH = 28;
const HORSE_PAL = { ...SP_PAL, o: "#6e7189" }; // a slate outline: the black horse reads on a night sky
function horse(legs, o = {}) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  // the tail, long and wavy, to the ground
  H(4, 6, 15, "K"); H(2, 5, 16, "K"); for (let y = 17; y <= 20; y++) H(1, 4, y, "K");
  for (let y = 21; y <= 24; y++) H(1, 3, y, "K"); H(1, 2, 25, "K"); P(2, 26, "K");
  V(2, 18, 23, "M");
  // the body
  H(8, 22, 15, "K"); H(6, 25, 16, "K"); for (let y = 17; y <= 19; y++) H(5, 26, y, "K"); H(6, 25, 20, "K"); H(8, 24, 21, "K");
  H(7, 10, 16, "h"); P(6, 17, "h"); P(24, 18, "M");
  if (!o.down) {
    // the high arched neck and the long head
    H(26, 28, 8, "K"); H(25, 29, 9, "K"); H(24, 29, 10, "K"); H(23, 29, 11, "K"); H(23, 28, 12, "K"); H(22, 28, 13, "K"); H(22, 27, 14, "K"); H(22, 26, 15, "K");
    V(26, 6, 7, "K"); V(28, 6, 7, "K"); H(29, 30, 9, "K"); H(29, 31, 10, "K"); H(29, 32, 11, "K"); H(29, 33, 12, "K"); H(30, 33, 13, "K"); H(31, 32, 14, "K");
    P(29, 10, "n"); P(32, 13, "h");
    line(g, 30, 9, 31, 13, "T"); P(32, 12, "T"); P(33, 12, "T");
    // the mane, long and waving
    for (const [x0, x1, y] of [[25, 26, 8], [23, 25, 9], [23, 25, 10], [22, 24, 11], [21, 24, 12], [21, 23, 13], [20, 23, 14], [21, 22, 15], [20, 22, 16], [21, 22, 17]]) H(x0, x1, y, "M");
    P(24, 10, "h"); P(22, 13, "h"); P(21, 16, "h"); P(27, 8, "M");
  } else {
    // the head lowered to the straw
    H(23, 26, 15, "K"); H(24, 28, 16, "K"); H(25, 29, 17, "K"); H(26, 30, 18, "K"); H(27, 31, 19, "K");
    V(28, 15, 16, "K"); V(30, 16, 17, "K"); H(28, 32, 20, "K"); H(29, 33, 21, "K"); H(29, 33, 22, "K"); H(30, 33, 23, "K"); H(31, 32, 24, "K");
    P(30, 20, "n"); line(g, 29, 22, 33, 23, "T");
    for (const [x0, x1, y] of [[22, 25, 15], [23, 25, 16], [23, 26, 17], [24, 26, 18], [25, 26, 19], [26, 27, 20]]) H(x0, x1, y, "M");
  }
  // the legs with their feathered feet: hind far, hind near, fore far, fore near
  [[11, "M"], [8, "K"], [23, "M"], [20, "K"]].forEach(([x, c], i) => {
    const [a, lift] = legs[i];
    for (let y = 21; y <= 24 - lift; y++) { const dx = Math.round((a * (y - 21)) / 4); H(x + dx, x + 1 + dx, y, c); }
    H(x - 1 + a, x + 2 + a, 25 - lift, c); H(x - 1 + a, x + 2 + a, 26 - lift, c); if (c === "K") P(x - 1 + a, 25 - lift, "h"); H(x + a, x + 2 + a, 27 - lift, "E");
  });
  return rows(g);
}
const STILL = [[0, 0], [0, 0], [0, 0], [0, 0]];
const GAIT = [[[1, 0], [-1, 0], [-1, 0], [1, 0]], [[0, 0], [0, 2], [0, 2], [0, 0]], [[-1, 0], [1, 0], [1, 0], [-1, 0]], [[0, 2], [0, 0], [0, 0], [0, 2]]];
const HORSE = [...GAIT.map((l) => horse(l)), horse(STILL), horse([[-1, 2], [-2, 2], [1, 2], [0, 2]]), horse(STILL), horse(STILL), horse(STILL, { down: true })];
const HF = { stand: 6, greet: 7, graze: 8 };

// The rider on his own sheet, the horse's grid: a plain white mitre, a long
// white beard, a white cloak falling over the saddle, a plain wooden staff
// held upright, a dark boot. wind: the cloak streams back.
function rider(o = {}) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  // the mitre
  P(15, 0, "W"); H(14, 16, 1, "W"); H(13, 17, 2, "W"); H(13, 17, 3, "W"); V(15, 1, 3, "V"); H(13, 17, 4, "F");
  // the face
  for (let y = 5; y <= 7; y++) H(13, 17, y, "s"); P(13, 5, "n"); P(13, 6, "n"); P(16, 5, "k");
  // the cloak, down from the shoulders and back over the saddle
  H(12, 16, 8, "W"); H(11, 17, 9, "W"); H(11, 17, 10, "W"); H(11, 17, 11, "W"); H(10, 17, 12, "W"); H(10, 17, 13, "W");
  H(9, 16, 14, "W"); H(9, 16, 15, "W"); H(8, 16, 16, "W"); H(8, 15, 17, "W"); H(8, 14, 18, "W");
  line(g, 12, 10, 9, 17, "V"); line(g, 14, 12, 12, 18, "V"); H(8, 13, 18, "V");
  if (o.wind) { H(6, 10, 12, "W"); H(4, 10, 13, "W"); H(3, 9, 14, "W"); H(4, 8, 15, "W"); H(3, 5, 13, "V"); P(2, 14, "V"); H(5, 8, 16, "W"); }
  // the robe under the cloak at the front, and the leg over the horse's side
  for (let y = 13; y <= 17; y++) H(15, 17, y, "U"); H(16, 18, 18, "U"); V(17, 19, 20, "U"); V(18, 19, 20, "U"); H(17, 19, 21, "T"); H(17, 20, 22, "T");
  // the beard over the cloak
  H(14, 18, 8, "W"); H(14, 19, 9, "W"); H(15, 19, 10, "W"); H(16, 18, 11, "W"); P(17, 12, "W");
  V(13, 8, 9, "z"); P(14, 10, "z"); P(15, 11, "z"); P(16, 12, "z"); H(17, 18, 12, "z"); P(19, 11, "z"); P(20, 9, "z"); P(20, 10, "z"); P(16, 9, "z"); P(17, 10, "z"); H(16, 17, 7, "W");
  // the arm to the staff; a greeting is the other hand, raised behind
  H(17, 19, 12, "V"); P(20, 12, "s"); P(20, 13, "s");
  if (o.wave) { H(10, 11, 10, "V"); H(9, 10, 9, "V"); H(8, 9, 8, "V"); H(7, 8, 7, "V"); P(7, 6, "s"); P(8, 6, "s"); P(7, 5, "s"); }
  // the staff: a plain crook
  V(21, 3, 19, "j"); H(22, 23, 2, "j"); P(23, 3, "j"); P(23, 4, "j");
  return rows(g);
}
const RIDER_OF = (wind) => HORSE.map((_, i) => rider({ wind, wave: i === HF.greet }));
const RIDER = RIDER_OF(false), RIDER_WIND = RIDER_OF(true);
// The horse cloth under the saddle, in rain: an overlay on the horse's frames.
const BLANKET = HORSE.map(() => { const g = grid(HW, HH), [, H] = pen(g); for (let y = 15; y <= 21; y++) H(9, 21, y, y === 21 ? "Y" : "P"); H(10, 20, 22, "Y"); return rows(g); });

// The same man on foot, 16 × 27: walk 0-3, 4 stand, 5 jump, 6 stand, 7-8 wave.
function piterFoot(legs, o = {}) {
  const g = grid(16, 27), [P, H, V] = pen(g);
  P(7, 0, "W"); H(6, 8, 1, "W"); H(5, 9, 2, "W"); H(5, 9, 3, "W"); V(7, 1, 3, "V"); H(5, 9, 4, "F");
  for (let y = 5; y <= 7; y++) H(5, 9, y, "s"); P(5, 5, "n"); P(5, 6, "n"); P(8, 5, "k");
  for (let y = 8; y <= 23; y++) { const w = Math.min(3, (y - 8) >> 2); H(4 - w, 10 + Math.min(1, w), y, "W"); }
  V(3, 13, 23, "V"); V(10, 12, 23, "U"); V(9, 14, 23, "U");
  H(6, 10, 8, "W"); H(6, 11, 9, "W"); H(7, 11, 10, "W"); H(8, 10, 11, "W"); P(9, 12, "W");
  V(5, 8, 9, "z"); P(6, 10, "z"); P(7, 11, "z"); P(7, 12, "z"); P(8, 13, "z"); P(9, 13, "z"); P(10, 12, "z"); P(11, 11, "z"); P(12, 9, "z"); P(12, 10, "z"); P(8, 9, "z"); P(9, 10, "z");
  if (o.wave) { H(10, 11, 10, "W"); H(11, 12, 9, "W"); H(12, 13, 8, "W"); P(13, 7, "s"); P(13, 6, "s"); P(o.alt ? 12 : 14, o.alt ? 5 : 6, "s"); V(2, 4, 25, "j"); H(0, 1, 3, "j"); P(0, 4, "j"); }
  else { H(10, 12, 12, "W"); H(11, 12, 13, "W"); P(13, 13, "s"); P(13, 14, "s"); V(14, 4, 25, "j"); H(12, 13, 3, "j"); P(12, 4, "j"); }
  const [a, b] = legs;
  if (o.jump) { H(4, 6, 24, "E"); H(9, 11, 24, "E"); }
  else { H(4 + a, 6 + a, 24, "E"); H(8 + b, 10 + b, 24, "E"); H(4 + a, 7 + a, 25, "E"); H(8 + b, 11 + b, 25, "E"); }
  return rows(g);
}
const PITER_ON_FOOT = [...[[-1, 1], [0, 0], [1, -1], [0, 0]].map((l) => piterFoot(l)), piterFoot([0, 0]), piterFoot([0, 0], { jump: true }), piterFoot([0, 0]), piterFoot([0, 0], { wave: true }), piterFoot([0, 0], { wave: true, alt: 1 })];
const MF = { stand: 6, waveA: 7, waveB: 8 };

// A child, 14 × 16 (a grown-up is 22 high), facing right: 0-3 walk, 4 jump, 5 slip, 6 stand, 7
// pointing up, 8 the boot held up, 9-10 carrying the boot with its present, 11
// wave, 12 bent down, 13-14 carrying the empty boot.
const KIDS = {
  kidA: { c: "R", p: "Q", h: "N", s: "Y" }, kidB: { c: "G", p: "L", h: "D", s: "R" }, kidC: { c: "Y", p: "Q", h: "H", s: "P" },
};
// a boot with its present: the red parcel with a gold ribbon stands in it
const BOOT = [".rFr.", "rrFrr", "FFFFF", "TTTT..", ".TTT..", ".TTTTT", ".EEEEE"];
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
function child(k, o = {}) {
  const g = grid(14, 16), [P, H, V] = pen(g), X = (x) => x + 1, d = o.bend ? 2 : 0;
  H(X(3), X(6), d, k.s); H(X(2), X(7), 1 + d, k.s); P(X(4), d, "n");
  for (let y = 2; y <= 5; y++) H(X(3), X(7), y + d, "s");
  V(X(2), 2 + d, 4 + d, k.h); P(X(5), 3 + d, "k"); P(X(7), 3 + d, "k");
  H(X(3), X(6), 6 + d, k.s);
  for (let y = 7 + d; y <= 11; y++) H(X(2), X(6), y, k.c);
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(X(3), X(5), 12, k.p); H(X(2), X(3), 13, "E"); H(X(5), X(6), 13, "E"); }
  else {
    const [a, b] = lg;
    for (let y = 12; y <= 14; y++) { const t = (y - 12) / 2; P(X(3 + Math.round(a * t)), y, k.p); P(X(5 + Math.round(b * t)), y, k.p); }
    H(X(2 + a), X(3 + a), 15, "E"); H(X(5 + b), X(6 + b), 15, "E");
  }
  if (o.arm === "up") { P(X(7), 8, k.c); P(X(8), 7, k.c); P(X(9), 6, "s"); }
  else if (o.arm === "point") { P(X(7), 7, k.c); P(X(8), 6, k.c); P(X(9), 5, k.c); P(X(10), 4, "s"); }
  else if (o.arm === "carry") { H(X(5), X(7), 9, k.c); P(X(8), 9, "s"); }
  else if (o.arm === "low") { P(X(7), 10, k.c); P(X(8), 11, k.c); P(X(9), 12, "s"); }
  else V(X(6), 8, 10, k.c);
  if (o.arm !== "up" && o.arm !== "point" && o.arm !== "carry" && o.arm !== "low") P(X(6), 11, "s");
  let r = rows(g);
  if (o.boot === "up") r = stamp(r, BOOT, 8, 0);
  if (o.boot === "carry") r = stamp(r, BOOT, 8, 5);
  if (o.boot === "empty") r = stamp(r, BOOT.slice(3), 8, 8);
  return r;
}
const KF = { stand: 6, point: 7, hold: 8, carry: 9, wave: 11, bend: 12, empty: 13 };
const childFrames = (k) => [
  ...W4.map((legs) => child(k, { legs })), child(k, { legs: "tuck", arm: "up" }), child(k, { legs: [-2, 2], arm: "up" }), child(k),
  child(k, { arm: "point" }), child(k, { arm: "up", boot: "up" }), child(k, { legs: [-1, 1], arm: "carry", boot: "carry" }), child(k, { legs: [1, -1], arm: "carry", boot: "carry" }),
  child(k, { arm: "up" }), child(k, { bend: 1, arm: "low" }),
  child(k, { legs: [-1, 1], arm: "carry", boot: "empty" }), child(k, { legs: [1, -1], arm: "carry", boot: "empty" }),
];
const CHILD = Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [n, childFrames(k)]));

// The arm that holds an umbrella's shaft or a balloon's string: an overlay on
// a child's or an adult's frames, drawn only where that arm is worn (x0: the
// sleeve's first pixel, y its row; the hand at its end).
const sleeve = (frames, x0, x1, y, c) => frames.map((f) => { const g = f.map((r) => [...r].fill(".")), [P, H] = pen(g); H(x0, x1 - 1, y, c); P(x1, y, "s"); return rows(g); });
const CHILD_ARM = Object.fromEntries(Object.entries(KIDS).map(([k, v]) => [k, sleeve(CHILD[k], 7, 9, 9, v.c)]));

// Small children holding on to one long rope, which sags between their hands:
// three (44 × 16), or two (27 × 16) where the card is narrow. 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 waving.
const ROPE_KIDS = ["kidA", "kidB", "kidC"];
// The core turns an actor by mirroring its whole picture, which would change the
// children's places on the rope. So they have a second sheet for the way home
// (back), with them in the opposite order: mirrored, it shows each where it stood.
const ropeKids = (n, back) => Array.from({ length: n }, (_, j) => (back ? n - 1 - j : j));
function onRope(f, n, step, back) {
  const w = (n - 1) * step + 14;
  const frames = ropeKids(n, back).map((i) => CHILD[ROPE_KIDS[i]][f < 4 ? (f + (i % 2) * 2) % 4 : f === 4 ? 4 : f === 7 && i !== 1 ? KF.wave : f === 8 && i === 1 ? KF.wave : 6]);
  let g = blank(w, 16);
  frames.forEach((fr1, i) => { g = stamp(g, fr1, i * step, 0); });
  // the rope passes in front of them, through their hands, a pixel lower between
  const hand = (x) => Math.min(...frames.map((_, i) => Math.abs(i * step + 7 - x)));
  return dots(g, Array.from({ length: w }, (_, x) => [x, hand(x) > 3 ? 11 : 10, hand(x) ? "D" : "s"]));
}
const NINE = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const ROPE = NINE.map((f) => onRope(f, 3, 15)), ROPE2 = NINE.map((f) => onRope(f, 2, 13));
const ROPE_BACK = NINE.map((f) => onRope(f, 3, 15, true)), ROPE2_BACK = NINE.map((f) => onRope(f, 2, 13, true));
const RF = { stand: 6, waveA: 7, waveB: 8 };
// an umbrella for each child on the rope: its arm, and [x, y] of the umbrella
const ropeArm = (sheet, n, step, back) => sheet.map((f) => ropeKids(n, back).reduce((g, i, j) => stamp(g, CHILD_ARM[ROPE_KIDS[i]][0], j * step, i % 2 ? -2 : 0), blank(f[0].length, 16)));
const ropeUmbrellas = (n, step, back) => ropeKids(n, back).map((i, j) => [2 + j * step * 2, i % 2 ? -18 : -14]);

// A villager, 14 × 22: 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 wave.
function adult(k, o = {}) {
  const g = grid(14, 22), [P, H, V] = pen(g);
  H(5, 8, 0, k.s); H(4, 9, 1, k.s); H(4, 9, 2, k.s);
  for (let y = 3; y <= 6; y++) H(5, 9, y, "s"); V(4, 3, 5, k.h); P(7, 4, "k"); P(9, 4, "k");
  H(5, 8, 7, k.s);
  for (let y = 8; y <= 15; y++) H(3, 9, y, k.c);
  V(3, 8, 15, k.p);
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(4, 8, 16, "L"); H(4, 5, 17, "E"); H(8, 9, 17, "E"); }
  else {
    const [a, b] = lg;
    for (let y = 16; y <= 20; y++) { const t = (y - 16) / 4; H(4 + Math.round(a * t), 5 + Math.round(a * t), y, "L"); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, "L"); }
    H(4 + a, 6 + a, 21, "E"); H(7 + b, 9 + b, 21, "E");
  }
  if (o.arm === "wave") { P(10, 8, k.c); P(11, 7, k.c); P(12, 6, k.c); P(12, 5, "s"); P(o.alt ? 13 : 11, 4, "s"); P(12, 4, "s"); }

  else { V(9, 9, 13, k.p); P(9, 14, "s"); }
  // the rein held behind, up to the bridle of the horse that follows
  if (o.lead) { H(1, 3, 10, k.c); P(1, 9, "s"); P(1, 8, "T"); P(0, 7, "T"); P(0, 6, "T"); }
  return rows(g);
}
const adultFrames = (k, lead) => [
  ...W4.map((legs) => adult(k, { legs, lead })), adult(k, { legs: "tuck", arm: "wave", lead }), adult(k, { legs: [-2, 2], arm: "wave", lead }), adult(k, { lead }),
  adult(k, { arm: "wave", lead }), adult(k, { arm: "wave", alt: 1, lead }),
];
const AF = { stand: 6, waveA: 7, waveB: 8 };
const FOLK = { manA: { c: "P", p: "Q", h: "N", s: "R" }, womanB: { c: "C", p: "i", h: "D", s: "Y" }, manC: { c: "q", p: "i", h: "H", s: "O" } };
// leader: the villager with the riderless horse (PITER false), a rein in her hand
const VILLAGER = { ...Object.fromEntries(Object.entries(FOLK).map(([k, v]) => [k, adultFrames(v)])), leader: adultFrames(FOLK.womanB, true) };
const VILLAGER_ARM = Object.fromEntries(Object.entries({ ...FOLK, leader: FOLK.womanB }).map(([k, v]) => [k, sleeve(VILLAGER[k], 9, 11, 10, v.c)]));

// The small passenger boat, 50 × 30 (32 × 30 where the card is narrow), facing
// right (out): a plain hull, a white cabin aft, a lamp on a short mast, an open
// rail round the deck. Frames: 4 × lamp (unlit, lit) by who is aboard: nobody,
// Sint Piter standing, waving (two frames); he faces the quay, his back to the
// bow, and stands lower in the short boat, behind its side. Snow is an overlay on the same frames.
const BOATS = { boat: { w: 50, cabin: [6, 21], mast: 7, man: [34, 22] }, boatS: { w: 32, cabin: [3, 11], mast: 5, man: [19, 26] } }; // man: his feet on deck
function boat({ w, cabin: [c0, c1], mast, man }, aboard, lit) {
  let g = blank(w, 30);
  if (aboard) g = stamp(g, PITER_ON_FOOT[[0, MF.stand, MF.waveA, MF.waveB][aboard]].slice(0, 22).map((r) => [...r].reverse().join("")), man[0] - 8, man[1] - 22);
  const c = g.map((r) => [...r]), [P, H, V] = pen(c), e = w - 1;
  V(mast, 4, 13, "H"); H(mast - 1, mast + 1, 2, lit ? "f" : "g"); H(mast - 1, mast + 1, 3, lit ? "f" : "g"); H(mast - 1, mast + 1, 1, "E");
  H(c0 - 1, c1 + 1, 13, "E"); for (let y = 14; y <= 20; y++) H(c0, c1, y, "A");
  for (let x = c0 + 2; x + 2 <= c1; x += 5) for (let y = 16; y <= 18; y++) H(x, x + 2, y, lit ? "f" : "g");
  for (let y = 21; y <= 22; y++) H(1, e - 1, y, "A");
  H(2, e - 2, 23, "B"); H(2, e - 3, 24, "B"); H(3, e - 4, 25, "r"); H(3, e - 5, 26, "B"); H(4, e - 7, 27, "I"); H(5, e - 9, 28, "I");
  // the rail: thin posts and a bar, open between them
  H(c1 + 3, e - 1, 16, "S"); for (let x = e - 1; x >= c1 + 3; x -= 6) V(x, 17, 20, "S");
  H(2, e - 2, 29, "w");
  return rows(c);
}
const boatFrames = (b) => [0, 1].flatMap((lit) => [0, 1, 2, 3].map((a) => boat(b, a, lit)));
const BOAT = boatFrames(BOATS.boat), BOAT_S = boatFrames(BOATS.boatS);
const BF = { empty: 0, stand: 1, waveA: 2, waveB: 3, lit: 4 };

// The water, a tile 16 × 8, two ripple frames; the quay: stone blocks with
// two bollards and a lamp post, 22 × 28 (0 unlit, 1 lit, 2-3 under snow).
// Both hang QUAY_SINK px over the card's edge, so that the card's top is the
// quay people stand on and the water lies below their feet.
const QUAY_SINK = 10;
function water(r) {
  const g = grid(16, 8), [P, H] = pen(g);
  for (let y = 3; y <= 7; y++) H(0, 15, y, "w");
  for (let x = r * 4; x < 16; x += 8) { H(x, x + 2, 3, "v"); P((x + 5) % 16, 5, "v"); }
  return rows(g);
}
const WATER = [water(0), water(1)];
function quay(lit, snow) {
  const g = grid(22, 28), [P, H, V] = pen(g);
  for (let y = 24; y <= 27; y++) H(0, 21, y, "S"); H(0, 21, 26, "t"); for (let x = 3; x < 22; x += 7) { V(x, 24, 25, "t"); P(x + 3, 27, "t"); }
  for (const x of [0, 18]) { H(x, x + 2, 20, "i"); for (let y = 21; y <= 23; y++) P(x + 1, y, "i"); H(x, x + 2, 23, "i"); }
  // the post stands where the first two children leave a gap (quayPlan)
  V(7, 6, 23, "i"); H(6, 8, 23, "i"); H(5, 9, 2, "i"); for (let y = 3; y <= 5; y++) { P(5, y, "i"); P(9, y, "i"); H(6, 8, y, lit ? "f" : "g"); } H(6, 8, 1, "i");
  if (snow) { H(5, 9, 1, "n"); H(0, 2, 19, "n"); H(18, 20, 19, "n"); H(0, 21, 24, "n"); }
  return rows(g);
}
const QUAY = [quay(0, 0), quay(1, 0), quay(0, 1), quay(1, 1)];

// A duck on the water, 11 × 8, two frames.
const DUCK = [0, 1].map((k) => {
  const g = grid(11, 8), [P, H] = pen(g);
  H(6, 8, 0, "G"); H(6, 8, 1, "G"); P(7, 1, "k"); H(9, 10, 2, "O"); H(6, 7, 2, "n"); H(1, 7, 3, "T"); H(0, 8, 4, "T"); H(1, 8, 5, "N"); H(2, 7, 6, "N"); H(3, 5, 4, "A");
  H(k ? 1 : 0, k ? 9 : 10, 7, "v");
  return rows(g);
});

// The shop window, 46 × 34: a shelf of boots and shoes, each with a small
// parcel; the child's (red parcel, gold ribbon) in the middle. The wall under
// the glass is as high as a child's shoulders: who stands at it is outside. Frames: 0 its
// boot there, 1 taken; + 2 lit.
const SHOE_A = ["..GFG..", ".GGFGG.", ".PPP...", ".PPPPPP", ".PPPPPP", ".EEEEEE"];
const BOOT_B = [".yPy..", ".PPP..", ".QQQ..", ".QQQ..", ".QQQQQ", ".QQQQQ", ".EEEEE"];
const SHOE_C = [".yYy...", "YYYYY..", "CCCC...", "CCCCCCC", "CCCCCCC", "EEEEEEE"];
function shop(taken, lit) {
  const g = grid(46, 34), [P, H, V] = pen(g);
  H(0, 45, 0, "H"); H(0, 45, 1, "H");
  for (let x = 0; x < 46; x++) { P(x, 2, x % 6 < 3 ? "q" : "Z"); P(x, 3, x % 6 < 3 ? "q" : "Z"); P(x, 4, x % 6 < 3 ? "q" : "Z"); if (x % 6 < 3) P(x, 5, "q"); }
  for (let y = 6; y <= 33; y++) { H(1, 2, y, "H"); H(43, 44, y, "H"); }
  for (let y = 6; y <= 23; y++) H(3, 42, y, lit ? "f" : "g");
  H(3, 42, 6, "H"); H(1, 44, 24, "H"); H(3, 42, 25, "T"); for (let y = 26; y <= 33; y++) H(3, 42, y, "X"); H(3, 42, 28, "x"); H(3, 42, 31, "x");
  let r = rows(g);
  r = stamp(r, SHOE_A, 3, 18); r = stamp(r, BOOT_B, 30, 17);
  r = stamp(r, SHOE_C, 36, 18);
  if (!taken) r = stamp(r, ["..rFr..", ".rrFrr.", ".rrFrr.", ".FFFFF.", ".TTTT..", "..TTT..", "..TTT..", "..TTTTT", "..TTTTT", "..EEEEE"], 22, 14);
  return r;
}
const SHOP = [shop(0, 0), shop(1, 0), shop(0, 1), shop(1, 1)];

// The school front, 40 × 38: a brick gable, a wide window, a double door as
// high as Sint Piter with his mitre.
// Frames: 0 door shut, nobody at the window; 1 children at the window; 2 the
// door open with children; 3 open, nobody. + 4 lit.
const FACE = [".NNN.", "NsssN", ".sksk", ".sss.", "CCCCC"];
function school(open, faces, lit) {
  const g = grid(40, 38), [P, H, V] = pen(g);
  for (let y = 0; y <= 8; y++) { const w = 3 + y * 2; H(20 - w, 19 + w, y, "H"); }
  for (let y = 9; y <= 37; y++) { H(2, 37, y, "X"); if (y % 3 === 0) for (let x = 4 + (y % 2) * 2; x < 36; x += 5) P(x, y, "x"); }
  H(17, 22, 4, "Z"); H(17, 22, 5, lit ? "f" : "g"); H(17, 22, 6, lit ? "f" : "g"); H(17, 22, 7, "Z");
  H(4, 23, 16, "Z"); for (let y = 17; y <= 27; y++) { H(4, 23, y, "Z"); H(5, 22, y, lit ? "f" : "g"); } V(13, 17, 27, "Z"); H(4, 23, 28, "Z");
  H(25, 36, 11, "Z"); for (let y = 12; y <= 36; y++) { P(25, y, "Z"); P(36, y, "Z"); H(26, 35, y, open ? "i" : "q"); }
  if (!open) { V(30, 12, 36, "H"); P(29, 28, "F"); P(32, 28, "F"); } else { V(26, 12, 36, "q"); V(27, 12, 36, "q"); V(34, 12, 36, "q"); V(35, 12, 36, "q"); }
  H(1, 38, 37, "S");
  let r = rows(g);
  if (faces) { r = stamp(r, FACE, 6, 23); r = stamp(r, FACE.map((x) => x.replace(/N/g, "D").replace(/C/g, "G")), 15, 23); }
  return r;
}
const SCHOOL = [0, 1].flatMap((lit) => [school(0, 0, lit), school(0, 1, lit), school(1, 1, lit), school(1, 0, lit)]);

// The stable, 46 × 36: a roof on two posts, a lit wooden back wall (so the
// black horse stands out), straw on the floor, a hay rack. 0 the lamp out, 1 lit.
function stable(lit) {
  const g = grid(46, 36), [P, H, V] = pen(g);
  for (let y = 0; y <= 4; y++) H(8 - y * 2, 37 + y * 2, y, y % 2 ? "x" : "X");
  H(0, 45, 5, "H");
  for (let y = 6; y <= 33; y++) { H(3, 42, y, "J"); for (let x = 8; x < 43; x += 7) P(x, y, "m"); }
  for (let y = 6; y <= 35; y++) { H(1, 3, y, "H"); H(42, 44, y, "H"); }
  H(32, 41, 17, "H"); H(33, 40, 25, "H"); for (let x = 33; x <= 41; x += 3) V(x, 17, 25, "H"); for (let y = 19; y <= 23; y += 2) H(34, 39, y, "y");
  H(4, 41, 34, "D"); H(4, 41, 35, "D"); for (let x = 5; x < 42; x += 4) { P(x, 33, "D"); P(x + 1, 35, "y"); }
  V(8, 6, 8, "E"); H(7, 9, 9, "E"); H(7, 9, 10, lit ? "f" : "g"); H(7, 9, 11, lit ? "f" : "g"); H(7, 9, 12, "E");
  return rows(g);
}
const STABLE = [stable(0), stable(1)];

// The doorstep, 53 × 34: a house wall with a window and its door; beside
// the door the shoe (a boot with spice nuts), then the sack, with room for a
// child between them. Frames: door
// (shut, open) × what stands there (nothing, the boot and nuts, with the
// sack) + 6 lit (the window).
const SACK = ["...mm....", "..J..J...", "...mm....", "..JJJJJ..", ".JJJJJJJ.", "JJJJmJJJJ", "JJJJJJJJJ", "JJmJJJJJJ", "JJJJJJmJJ", ".JJJJJJJ."];
const STEP_BOOT = ["TTTT....", "DDDD....", ".TTT....", ".TTT....", ".TTTTT..", ".TTTTTTT", ".TTTTTTT", ".EEEEEEE"];
function door(open, items, lit) {
  const g = grid(53, 34), [P, H, V] = pen(g);
  for (let y = 0; y <= 33; y++) { H(0, 21, y, "X"); if (y % 3 === 0) for (let x = (y % 2) * 2; x < 21; x += 5) P(x, y, "x"); }
  H(0, 21, 0, "H"); H(0, 21, 1, "H");
  H(2, 8, 9, "Z"); for (let y = 10; y <= 17; y++) { P(2, y, "Z"); P(8, y, "Z"); H(3, 7, y, lit ? "f" : "g"); } V(5, 10, 17, "Z"); H(2, 8, 18, "Z");
  H(10, 20, 8, "Z"); for (let y = 9; y <= 31; y++) { P(10, y, "Z"); P(20, y, "Z"); H(11, 19, y, open ? (lit ? "f" : "i") : "q"); }
  if (!open) { H(13, 17, 12, "g"); H(13, 17, 13, "g"); P(18, 21, "F"); } else V(11, 9, 31, "q");
  H(9, 23, 32, "S"); H(8, 25, 33, "t");
  let r = rows(g);
  if (items >= 1) { r = stamp(r, STEP_BOOT, 24, 26); r = stamp(r, ["..pp.", "pp.pp", "pp.pp"], 32, 31); }
  if (items >= 2) r = stamp(r, SACK, 44, 24);
  return r;
}
const DOOR = [0, 1].flatMap((lit) => [0, 1].flatMap((open) => [0, 1, 2].map((items) => door(open, items, lit))));
const doorFrame = (open, items, lit) => (lit ? 6 : 0) + open * 3 + items;

// A balloon on a thin string with a name card (a blank card: no writing) tied
// into it above the child's head, 9 × 27; the string's end, the last row, is in
// the hand. Its outline is drawn in (no ring, which would thicken the string).
const balloon = (c) => ["..ooooo..", ".occccco.", "occccccco", "ocnccccco", "ocnccccco", "occccccco", ".occccco.", "..occco..", "...oco...", "....o....",
  "....z....", "....z....", ".zzzzzzz.", ".znnnnnz.", ".znnnnnz.", ".znnnnnz.", ".zzzzzzz.", "....z....", "....z....", "...z.....", "...z.....", "...z.....", "....z....", "....z....", ".....z...", ".....z...", "....z...."].map((r) => r.replace(/c/g, c));
const BALLOONS = ["r", "P", "Y"].map(balloon);

const art = (frames, o = {}) => ({ frames, pal: SP_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const faceShades = (frames, at) => over(shadesOn(frames, (f, i) => at(f, i)));
// snow on him and on the boat, with a shade under it (white on a white cloak); the hand and the staff stay bare
const drift = (frames, o) => over(snowTop(frames, { rel: true, ...o }).map((f) => f.map((r, y) => [...r].map((ch, x) => (ch === "." && y && f[y - 1][x] === "n" ? "l" : ch)).join(""))));
const ropeArt = (name, sheet, back, n, step) => ({
  [`${name}Back`]: art(back), [`${name}BackArm`]: art(ropeArm(back, n, step, true)),
  [name]: art(sheet), [`${name}Snow`]: over(snowTop(sheet, { rel: true, maxRow: 2, skip: "D" })), [`${name}Arm`]: art(ropeArm(sheet, n, step)),
  [`${name}Shades`]: over(shadesOn(sheet, () => null).map((f) => { const g = f.map((r) => [...r]); for (let i = 0; i < n; i++) for (let dx = 0; dx < 5; dx++) g[4][6 + i * step + dx] = "k"; return out(g); })),
});
const ART = {
  horse: art(HORSE, { pal: HORSE_PAL }), horseSnow: over(snowTop(HORSE, { rel: true, maxRow: 9 })), blanket: art(BLANKET),
  rider: art(RIDER), riderWind: art(RIDER_WIND), riderSnow: drift(RIDER, { maxRow: 14, skip: "js" }),
  piter: art(PITER_ON_FOOT), piterSnow: drift(PITER_ON_FOOT, { maxRow: 12, skip: "js" }),
  ...Object.fromEntries(Object.entries(CHILD).flatMap(([k, f]) => [
    [k, art(f)], [`${k}Snow`, over(snowTop(f, { rel: true, maxRow: 2, skip: "rF" }))], [`${k}Shades`, faceShades(f, (fr1, i) => (i === KF.bend ? [5, 5, 9] : [3, 5, 9]))], [`${k}Arm`, art(CHILD_ARM[k])],
  ])),
  ...ropeArt("rope", ROPE, ROPE_BACK, 3, 15), ...ropeArt("rope2", ROPE2, ROPE2_BACK, 2, 13),
  ...Object.fromEntries(Object.entries(VILLAGER).flatMap(([k, f]) => [
    [k, art(f)], [`${k}Snow`, over(snowTop(f, { rel: true, maxRow: 2 }))], [`${k}Shades`, faceShades(f, () => [4, 6, 10])], [`${k}Arm`, art(VILLAGER_ARM[k])],
  ])),
  boat: art(BOAT), boatSnow: drift(BOAT, { maxRow: 20, skip: "wHFrSjs" }), boatS: art(BOAT_S), boatSSnow: drift(BOAT_S, { maxRow: 20, skip: "wHFrSjs" }),
  water: art(WATER, { ring: false }), quay: art(QUAY), duck: art(DUCK), shop: art(SHOP), school: art(SCHOOL), stable: art(STABLE), door: art(DOOR),
  ...Object.fromEntries(BALLOONS.map((f, i) => [`balloon${i}`, over([f])])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["stable", "quay", "school", "ride", "window", "balloons", "farewell", "shoe"];
const DAY_OF = ["stable", "quay", "ride", "balloons", "farewell", "shoe"];
// the two days before, by the six cells of the day: [opener, scene] (they
// take turns); the 19th's morning is the school, the 20th's the ride
const LEAD_OF = [[null, "stable"], [null, "stable"], null, ["ride", "window"], ["window", "ride"], [null, "window"]];
function plan(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, wind = windOf(ctx);
  let opener = null, scene;
  if (ctx.part === "lead") [opener, scene] = c === 2 ? [null, ctx.dayIndex ? "ride" : "school"] : LEAD_OF[c];
  else if (DAY_OF[c] === "balloons") [opener, scene] = [st.balloons ? null : "balloons", "ride"];
  else scene = DAY_OF[c];
  return {
    scene, opener,
    rain: f === "rain" || f === "storm", snow: f === "snow", fog: f === "fog",
    windy: wind >= 2, hurry: WILD(f), lit: lampsLit(ctx),
    breath: ctx.band === "freezing" || ctx.band === "cold", slip: !!LOOKS.of(ctx).slip,
  };
}

// ---- the scene's card and its places (px along the card from the end the
// figures come in at)
const NEED = { stable: [130, 72], quay: [200, 64], school: [168, 80], ride: [160, 64], window: [160, 72], balloons: [160, 86], farewell: [340, 64], shoe: [150, 72] };
// the picture each scene stands on its card: the blank spot asked for (#81)
const SET = { stable: "stable", school: "school", window: "shop", shoe: "door" };
function sceneCard(run, scene, st) {
  const cards = DECOR.forPass(run.owner), own = ownCard(run), [need, room] = NEED[scene];
  // the quay: the widest card whose band is blank where the quay and the boat
  // stand, at one of its ends; where no card has that, the widest, stepping down
  if (scene === "farewell" || scene === "quay") {
    const wide = (w, spot) => blankFirst(cards.filter((k) => k.width >= w && k.room >= room && k.el !== own && k.top < innerHeight * 0.8).sort((a, b) => b.width - a.width || a.top - b.top), spot);
    const clear = wide(160, { w: quaySpan(scene, 160), up: QUAY_UP }).find((k) => !quayCost(k, scene, quaySide(k, scene, 1)));
    if (clear) return clear;
    for (const w of [340, 280, 160, 130]) { const c = wide(w, { w: quaySpan(scene, w), up: QUAY_UP })[0]; if (c) return c; }
  }
  const S = SET[scene] && sprites()[SET[scene]], spot = S ? { w: S.w, up: S.h - 2 } : { w: need, up: room }, blank = (c) => !blankCost(c, spotNeed(spot));
  const pick = (o) => pickCard(cards, need, { room, own, spot, ...o }) || pickCard(cards, Math.min(need, 130), { room, own, spot });
  // another card than the last time, unless only the last one has a blank spot
  const other = pick({ avoid: st.last ? [st.last] : [] }), any = pick({});
  return other && any && !blank(other) && blank(any) ? any : other || any;
}
// The quay's place at the far end of a card, px along it: the stones and the
// post, the water, the boat at its edge; how far they reach above the card.
const QUAY_UP = 58, STONES = 46;
const quaySpan = (scene, W) => STONES + (scene === "quay" ? dawnWater(W) : quayPlan(W).ww);
const dawnWater = (W) => Math.min(160, Math.round(W * 0.55));
const quayCost = (c, scene, s) => { const w = quaySpan(scene, c.width), l = c.l != null ? c.l : c.left; return inkCost(c, s > 0 ? l + c.width - w : l, w, QUAY_UP); };
// the end the figures come in at: s, unless the quay covers less at the other end
const quaySide = (c, scene, s) => (quayCost(c, scene, -s) < quayCost(c, scene, s) ? -s : s);
// The farewell on a card W px wide, pure: the boat (a short one on a narrow
// card), the water's edge, whether there is room for the horse (else he comes
// on foot), and the crowd from the edge back: { kind, w, u }, the children on
// their rope and the grown-ups behind them, each clear of the next. ahead:
// the room he and the horse take at the edge while they arrive.
const PERSON = 24, HORSE_W = 72, MAN_W = 36;
function quayPlan(W) {
  const small = W < 240, bw = (BOATS[small ? "boatS" : "boat"].w + 2) * 2;
  const ww = small ? bw : Math.min(bw + 80, Math.max(bw + 2, Math.round(W * 0.36))), edge = W - ww;
  // the horse, a rope of children and one grown-up behind them; two children where three leave it no room
  const fits = (w) => edge - HORSE_W - w - 8 - PERSON >= 10, horse = fits(58);
  const kids = edge >= 128 && fits(92) === horse ? ["rope", 92] : edge >= 90 ? ["rope2", 58] : ["kidA", 32];
  const crowd = [{ kind: kids[0], w: kids[1], u: edge - kids[1] / 2 }];
  // closer together on a narrow card, so that two grown-ups stand on a 160 px one
  const [gap, step, min] = small ? [6, 20, 8] : [8, PERSON, 10];
  let u = edge - kids[1] - gap;
  for (const kind of ["womanB", "manA", "manC"]) { if (u < min) break; crowd.push({ kind, w: 32, u }); u -= step; }
  return { small, ww, edge, horse, ahead: horse ? HORSE_W + 2 : MAN_W, crowd };
}
// The ride on a leg of len px, pure: how far ahead of the horse the first child
// walks (0: no room for it, the other child walks behind), and how far before
// the leg's end the horse stops, so that nobody leaves the card. The horse comes
// in RIDE_IN px along the leg; the villager who leads it needs a place too.
const RIDE_IN = 54;
function rideGroup(len, rider = PITER) {
  const ahead = rider ? 48 : 80, end = ahead + (rider ? 32 : 18);
  return len >= RIDE_IN + ahead + 12 ? { ahead, end } : { ahead: 0, end: rider ? 32 : 60 };
}
// How the school is visited with wall px of card before it, pure: on the horse
// (he gets down, or the villager who leads it waits with it) or on foot.
const schoolWay = (wall, rider = PITER) => (wall >= HORSE_W + (rider ? 0 : 30) ? "horse" : "foot");
// u: px from the card's end the scene enters at (s: 1 from the left)
const at = (X, u) => (X.s > 0 ? X.card.l + u : X.card.r - u);
function deco(X, id, sp, u, data, draw, o = {}) {
  const { run, card, s } = X, cx = s > 0 ? u : card.width - u;
  const d = run.decorate({ id, zone: "centre-top", at: cx / card.width, inset: 2, sink: o.sink || 2, w: o.w || sp.w, h: sp.h, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { s, ...data }, draw, ...(o.slide === false ? { slide: false } : {}) });
  X.decos.push(d);
  return d;
}
// u of a decoration's middle where the core put it (it may have slid)
const decoU = (X, d, u) => { const b = firstBox(d); return b ? (X.s > 0 ? b.x + b.w / 2 - X.card.l : X.card.r - b.x - b.w / 2) : u; };
// The set of a scene (a shop, a school, a doorstep) with room for the figures,
// `need` px, at the end they come in at. Where the card has that room on both
// sides the core may slide it to an empty spot, and they come in from the
// other end when it ended up near this one (X.s turns, the picture with it).
// Else it stands at the far end of the card, whichever end covers less.
function setPiece(X, id, sp, need, data, draw) {
  const { card } = X, W = card.width, free = W - sp.w - 4, turn = () => { X.s = -X.s; X.L = cardLeg(card, X.s, 8); };
  if (free >= 2 * need) {
    const d = deco(X, id, sp, Math.min(W - sp.w / 2 - 2, Math.max(sp.w / 2 + need, W * 0.74)), data, draw), u = decoU(X, d, 0);
    if (u - sp.w / 2 < need) { turn(); setDecor(d, "s", X.s); }
    return [d, decoU(X, d, W - u)];
  }
  const cost = (s) => inkCost(card, s > 0 ? card.r - sp.w - 2 : card.l + 2, sp.w, sp.h);
  if (cost(-X.s) < cost(X.s)) turn();
  const d = deco(X, id, sp, W - sp.w / 2 - 2, data, draw, { slide: false });
  return [d, decoU(X, d, W - sp.w / 2 - 2)];
}
// a picture drawn mirrored when the scene enters from the right
const pic = (X, sp, f) => frameHtml(sp, f, 0, 0, { flip: X.s < 0 });
// px from a picture's far edge to art column ax (ringed, 2×), in u
const artU = (sp, ax) => (ax + 1) * 2 + 1 - sp.w / 2;

// ---- the figures
const speedOf = (X, v) => v * (X.P.hurry ? LOOKS.HURRY : 1);
function breathe(X, el, mouth) { if (X.P.breath) follow(X.run, el, breather(X.run, mouth, { every: 1300 }), 150); }
// a walker on foot: the card's looks on it (an umbrella in a raised hand,
// snow, shades, glow, breath); o.free: its hands are busy (no umbrella)
function walker(X, kind, name = kind, speed = 46, o = {}) {
  const { C, S, run, look } = X, kid = kind in CHILD, rope = kind === "rope" || kind === "rope2", wet = look.acc === "umbrella" && !o.free;
  return C.actor(S[kind], name, {
    speed: speedOf(X, speed), cycle: 520 / (X.P.hurry ? LOOKS.HURRY : 1),
    dress: (el) => {
      if (wet || o.arm) run.wear(el, S[`${kind}Arm`], null, null, "arm");
      if (wet && rope) for (const [x, y] of ropeUmbrellas(kind === "rope" ? 3 : 2, kind === "rope" ? 15 : 13)) run.wear(el, sharedArt().umbrella, x, y, "umbrella");
      LOOKS.dress(run, el, look, {
        umbrella: o.free || rope ? null : kid ? [2, -14] : [6, -12], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] },
        glow: rope ? 90 : kid ? 50 : 60, mouth: kid ? [8, 10] : rope ? [[8, 10], [-20, 10]] : [10, 11],
      });
    },
  });
}
const HORSE_ACTOR = { name: "horse" }; // data-sf-actor: the live self-test looks for it
// The children on the rope turn for home: the body, the arms and the umbrellas
// change to the other order in the same moment as the picture is mirrored, so
// that each child turns where it stands. Snow and shades sit the same on each.
function turnRope(X, a, kind) {
  const { C, S, s } = X, three = kind === "rope";
  C.swap(a, S[`${kind}Back`]);
  const arm = a.el.querySelector('[data-look="arm"]');
  if (arm) arm.src = S[`${kind}BackArm`].url;
  const places = ropeUmbrellas(three ? 3 : 2, three ? 15 : 13, true);
  a.el.querySelectorAll('img[data-look="umbrella"]').forEach((img, j) => { img.style.top = `${places[j][1]}px`; });
  C.pose(a, RF.stand, -s);
}
// The black horse, and on it Sint Piter (rides, PITER): the blanket in rain, snow
// on its back, its breath in the cold. It never carries an umbrella.
function mount(X, rides = PITER) {
  const { C, S, run, P, look } = X;
  const a = C.actor(S.horse, HORSE_ACTOR.name, {
    speed: speedOf(X, 40), cycle: 640 / (P.hurry ? LOOKS.HURRY : 1),
    dress: (el) => {
      if (P.rain) run.wear(el, S.blanket, null, null, "blanket");
      if (P.snow) run.wear(el, S.horseSnow, null, null, "snow");
      if (rides) {
        run.wear(el, P.windy ? S.riderWind : S.rider, null, null, "rider");
        if (P.snow) run.wear(el, S.riderSnow, null, null, "snow-rider");
      }
      if (look.glow) run.glow(el, 90, S.horse.w / 2, S.horse.h / 2);
      breathe(X, el, [34, 28]);
    },
  });
  return a;
}
// Sint Piter on foot, facing on at x
function footman(X, x) {
  const { C, S, run, P, look } = X;
  const m = C.actor(S.piter, "piter", { speed: speedOf(X, 36), cycle: 600, dress: (el) => { if (P.snow) run.wear(el, S.piterSnow, null, null, "snow"); if (look.glow) run.glow(el, 60, S.piter.w / 2, S.piter.h / 2); } });
  C.place(m, x, X.L.y, X.s); C.pose(m, MF.stand, X.s);
  return m;
}
// Strips pinned on a figure (run.wear, C.wear) come off again, by their names.
function unwear(a, ...names) {
  for (const k of names) propDrop(a, k);
  a.strips = a.el.querySelectorAll("img.st");
}
// he gets down: the rider's pictures come off the horse; → the man on foot
function dismount(X, h, x) {
  unwear(h, "rider", "snow-rider");
  return footman(X, x);
}
// the villager who leads the riderless horse, LEAD px ahead of it, the rein up to its bridle
const LEAD = 48;
const leaderOf = (X) => walker(X, "leader", "villager", 40);
function remount(X, h, m) {
  m.el.remove();
  const { C, S, P } = X;
  C.wear(h, P.windy ? S.riderWind : S.rider, "rider");
  if (P.snow) C.wear(h, S.riderSnow, "snow-rider");
}
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
const walkTo = (X, a, x) => $(walkRoute(X.C, [X.L], { a, g: 0 }, 0, x, { slip: () => X.slip && !(X.slip = false) }));
const fade = (X, a, from, to, ms) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: from }, { ...X.C.at(a, a.x, a.y), opacity: to }], ms));
const arrive = (X, a, x, d = X.s) => $(X.C.drop(a, X.L, x, d));
// off the card in front of where it stands, turned back the way it came (no step sideways into who stands behind)
const stepDown = async (X, a) => {
  X.C.pose(a, HF.stand, -X.s);
  await $(X.C.wait(500));
  return $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y + 30), opacity: 0 }], 700, "ease-in"));
};
const later = (X, ms, f) => X.C.wait(ms).then((ok) => ok && f());

// ---- the scenes
function scene(X0, act) {
  const { run, card, s } = X0, L = cardLeg(card, s, 8);
  return castPass(run, { side: s, legs: [L], stand: 6 }, async (C) => {
    const X = { ...X0, C, L, slip: X0.P.slip };
    await act(X);
  });
}
// he goes in at the school's door, `meanwhile` plays, he comes out again
async function inside(X, m, sch, base, door, meanwhile) {
  const { C, L, s } = X;
  await $(C.walk(m, L, at(X, door)));
  setDecor(sch, "f", base + 2);
  await $(C.wait(400));
  await fade(X, m, 1, 0, 600);
  setDecor(sch, "f", base + 1);
  await $(meanwhile());
  setDecor(sch, "f", base + 2);
  C.pose(m, MF.stand, -s);
  await fade(X, m, 0, 1, 500);
  later(X, 700, () => setDecor(sch, "f", base + 1));
  return true;
}
// a held balloon's top, px over the child's own: its string ends in the hand
const HELD_Y = -34;
const PLAY = {
  // the horse in its stable, warm light behind it; it lowers its head to the
  // straw. Indoors: no blanket and no breath; stable and horse come and go together
  stable: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s } = X, T = S.stable, u = Math.max(T.w / 2 + 6, Math.min(X.card.width * 0.72, X.card.width - T.w / 2 - 6));
    const st = deco(X, "sp-stable", T, u, { f: P.lit ? 1 : 0 }, (box) => {
      box.el.innerHTML = (box.data.f ? steadyGlowHtml(56, s > 0 ? 18 : T.w - 18, 22, { opacity: 0.55 }) : "") + pic(X, T, box.data.f);
    });
    const uc = decoU(X, st, u), h = C.actor(S.horse, HORSE_ACTOR.name);
    C.place(h, at(X, uc - 4), X.L.y - 1, s); C.pose(h, HF.stand, s);
    await fade(X, h, 0, 1, 900);
    await hold(X, h, HF.stand, 2500, s);
    await hold(X, h, HF.graze, 3200, s);
    nod(run, h);
    await hold(X, h, HF.stand, 2200, s);
    await hold(X, h, HF.graze, 3200, s);
    await hold(X, h, HF.stand, 1800, s);
    DECOR.retire(st);
    return fade(X, h, 1, 0, 1900);
  }),
  // the empty quay, the show's own: the water, the stones, a duck swimming by
  quay: (X0) => scene(X0, async (X) => {
    const { C, S, P, L, s } = X, W = X.card.width, ww = dawnWater(W);
    quayScene(X, W - ww, ww);
    const d = C.actor(S.duck, "duck", { speed: 20, n: 2 }), y = L.y + 6; // on the water, below the quay
    const x0 = at(X, W - ww + 16), x1 = at(X, W - 18);
    C.place(d, x0, y, s); C.cycle(d, 0, 2, P.windy ? 500 : 1000, s);
    await $(C.move(d.el, [{ ...C.at(d, x0, y), opacity: 0 }, { ...C.at(d, x0 + s * 20, y), opacity: 1, offset: 0.12 }, { ...C.at(d, x1, y), opacity: 1 }], 9000));
    d.x = x1;
    C.cycle(d, 0, 2, 1000, -s);
    const x2 = at(X, W - ww * 0.6);
    await $(C.move(d.el, [C.at(d, x1, y), C.at(d, x2, y)], 5000));
    return $(C.move(d.el, [{ ...C.at(d, x2, y), opacity: 1 }, { ...C.at(d, x2, y), opacity: 0 }], 900));
  }),
  // he rides through the village over the cards, the children beside him:
  // one ahead of the horse, one behind, together from card to card
  ride: (X0) => {
    const { run, s } = X0, cards = DECOR.forPass(run.owner);
    const found = routeVia(run, { cards, side: s, room: 66, max: 3 }) || [];
    const wide = found.filter((L) => Math.abs(L.x1 - L.x0) >= 118).slice(0, 2);
    const legs = wide.length ? wide : [cardLeg(X0.card, s, 8)];
    return castPass(run, { side: s, legs, stand: 6 }, async (C) => {
      const X = { ...X0, C, L: legs[0], slip: X0.P.slip };
      const plan = rideGroup(Math.min(...legs.map((L) => Math.abs(L.x1 - L.x0)))), h = mount(X), kids = (plan.ahead ? ["kidB", "kidA"] : ["kidB"]).map((k) => walker(X, k, "child", 40));
      const group = [[h, 0], [kids[0], -46], ...(kids[1] ? [[kids[1], plan.ahead]] : []), ...(PITER ? [] : [[leaderOf(X), LEAD]])];
      // where each stands with the horse u px along leg L
      const spot = (L, u, off) => onLeg(L, L.x0 + legDir(L) * (u + off));
      const go = (L, u) => $(Promise.all(group.map(([a, off]) => C.walk(a, L, spot(L, u, off), h.speed))));
      for (let k = 0; k < legs.length; k++) {
        const L = legs[k], len = Math.abs(L.x1 - L.x0), d = legDir(L), u0 = RIDE_IN, u1 = Math.max(u0, len - plan.end);
        if (!k) await $(Promise.all(group.map(([a, off], i) => later(X, i * 200, () => C.drop(a, L, spot(L, u0, off), d)))));
        else {
          await $(Promise.all(group.map(([a, off]) => C.jump(a, spot(L, u0, off), L.y, 30 + Math.abs(spot(L, u0, off) - a.x) * 0.15))));
          group.forEach(([a]) => C.land(a, L));
        }
        // on each card the horse stops: he raises his hand and the children wave
        await go(L, (u0 + u1) / 2);
        await $(C.hold([[h, HF.greet, d], ...kids.map((a) => [a, [KF.wave, KF.stand], d])], len < 200 ? 4000 : 2600, 450));
        C.pose(h, HF.stand, d);
        await go(L, u1);
        // and once more where the ride ends
        if (k === legs.length - 1 && u1 > u0) await $(C.hold([[h, HF.greet, d], ...kids.map((a) => [a, [KF.stand, KF.wave], d])], 2600, 450));
      }
      const d = legDir(legs[legs.length - 1]);
      await $(Promise.all(group.map(([a]) => routeStepOut({ C, L: legs[legs.length - 1] }, a, d, 24))));
    });
  },
  // a child finds its own boot, with a present in it, among the others in a
  // shop window; a parent waits beside the window where the card has the room
  window: (X0) => scene(X0, async (X) => {
    const { C, S, P, run } = X, W = S.shop, f = P.lit ? 2 : 0;
    const [shp, uc] = setPiece(X, "sp-window", W, 58, { f }, (box) => {
      box.el.innerHTML = (box.data.f >= 2 ? steadyGlowHtml(W.w, W.w / 2, 30, { opacity: 0.4 }) : "") + pic(X, W, box.data.f);
    });
    const { s, L } = X, ub = uc + artU(W, 24.5), side = uc - W.w / 2 - 14; // beside the window
    const kid = walker(X, "kidA", "child", 46, { free: true }), mum = side >= 12 ? walker(X, "womanB", "villager", 40) : null;
    await arrive(X, kid, at(X, Math.max(18, side - 10)));
    await Promise.all([walkTo(X, kid, at(X, ub - 20)), ...(mum ? [later(X, 500, async () => { await arrive(X, mum, at(X, Math.min(14, side))); return walkTo(X, mum, at(X, side)); })] : [])]);
    await hold(X, kid, KF.stand, 700, s);
    await hold(X, kid, KF.point, 1500, s);
    await $(C.jump(kid, kid.x, L.y, 6, 4, 420));
    setDecor(shp, "f", f + 1); // taken: its place stays empty
    await hold(X, kid, KF.hold, 2000, s);
    if (mum) nod(run, mum);
    await $(C.hold([[kid, KF.hold, -s], ...(mum ? [[mum, [AF.waveA, AF.waveB], s]] : [])], 2000, 420));
    kid.carry = KF.carry;
    if (mum) later(X, 100, () => routeStepOut(X, mum, -s, 30));
    await $(C.wait(mum ? 700 : 0));
    await $(routeStepOut(X, kid, -s, side > 40 ? uc - side + 10 : 30));
    return $(C.wait(1000));
  }),
  // a classroom visit: the horse waits beside the school while he is inside;
  // where the card has no room for it beside the school he comes on foot
  // (PITER false: a villager does)
  school: (X0) => scene(X0, async (X) => {
    const { C, S, P } = X, W = S.school, base = P.lit ? 4 : 0;
    const [sch, uc] = setPiece(X, "sp-school", W, HORSE_W + 8 + (PITER ? 0 : 30), { f: base }, (box) => {
      box.el.innerHTML = (box.data.f >= 4 ? steadyGlowHtml(W.w, W.w / 2, 44, { opacity: 0.4 }) : "") + pic(X, W, box.data.f);
    });
    const { s, L } = X, wall = uc - W.w / 2, door = uc + artU(W, 30.5);
    if (schoolWay(wall) === "foot") {
      const m = PITER ? footman(X, at(X, 20)) : walker(X, "womanB", "villager", 40); // the same frame numbers
      await arrive(X, m, at(X, Math.max(20, wall - 14)));
      setDecor(sch, "f", base + 1);
      await hold(X, m, [MF.waveA, MF.waveB], 1800, s);
      await inside(X, m, sch, base, door, () => C.wait(3500));
      await $(C.walk(m, L, at(X, Math.max(20, wall - 14))));
      await hold(X, m, [MF.waveA, MF.waveB], 1800, s);
      setDecor(sch, "f", base);
      return $(routeStepOut(X, m, -s, 20));
    }
    const h = mount(X), leader = PITER ? null : leaderOf(X), stop = wall - HORSE_W / 2 - (PITER ? 2 : 30);
    await arrive(X, h, at(X, Math.min(36, stop)));
    if (leader) await arrive(X, leader, at(X, Math.min(36, stop) + LEAD));
    await $(Promise.all([C.walk(h, L, at(X, stop)), ...(leader ? [C.walk(leader, L, at(X, stop + LEAD))] : [])]));
    setDecor(sch, "f", base + 1);
    if (PITER) {
      await hold(X, h, HF.greet, 1300, s);
      const m = dismount(X, h, at(X, stop + 6));
      await $(C.wait(500));
      await inside(X, m, sch, base, door, async () => { await hold(X, h, HF.stand, 1500, s); await hold(X, h, HF.graze, 2000, s); return hold(X, h, HF.stand, 1500, s); });
      await $(C.walk(m, L, at(X, stop + 6)));
      remount(X, h, m);
      await hold(X, h, HF.greet, 1600, s);
    } else {
      // the riderless horse waits, its leader at its head
      await hold(X, h, HF.stand, 2500, s);
      await $(C.hold([[h, HF.graze, s], [leader, [AF.waveA, AF.waveB], s]], 2500, 450));
      await hold(X, h, HF.stand, 1500, s);
    }
    setDecor(sch, "f", base);
    // she goes round to lead it back, where the card has a place behind it
    if (leader && stop - LEAD < 16) return $(Promise.all([stepDown(X, h), stepDown(X, leader)]));
    if (leader) await $(C.walk(leader, L, at(X, stop - LEAD)));
    // away as far as the card goes, whoever is in front
    const step = Math.max(0, leader ? stop - LEAD - 16 : stop - HORSE_W / 2);
    await $(Promise.all([routeStepOut(X, h, -s, step), ...(leader ? [routeStepOut(X, leader, -s, step)] : [])]));
    return $(C.wait(500));
  }),
  // by day, one small beat: children let their balloons go, each with a name card
  balloons: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s, L } = X, W = X.card.width, n = W < 240 ? 2 : 3, gap = 46;
    const kids = ["kidB", "kidC", "kidA"].slice(0, n).map((k) => walker(X, k, "child", 50, { free: true, arm: true }));
    // they come in with them in their hands (the string's end at the hand)
    const held = kids.map((k, i) => run.wear(k.el, S[`balloon${i}`], 12, HELD_Y, "balloon"));
    const spot = (i) => W / 2 + ((n - 1) / 2 - i) * gap, in0 = (i) => Math.max(16, spot(i) - 50);
    await Promise.all(kids.map((k, i) => later(X, i * 500, async () => { await arrive(X, k, at(X, in0(i))); return $(C.walk(k, L, at(X, spot(i)))); })));
    await $(C.wait(1600));
    diaryMark(X.D, "balloons");
    // let go: up and, in a wind, away sideways
    const drift = P.windy ? 150 : 20;
    const up = kids.map((k, i) => later(X, i * 350, async () => {
      const b = S[`balloon${i}`], from = { x: k.x + s * 5, y: k.y - k.h + 2 + HELD_Y + b.h }, to = { x: from.x + s * (drift + (n - i) * 8), y: from.y - 68 - i * 8 };
      held[i].remove();
      unwear(k, "arm"); // the hand is empty: the arm that held the string goes with it
      const el = await C.toss(b, 0, from, to, 0, P.windy ? 3600 : 5000, { keep: true });
      if (!el) return;
      // off into the distance
      run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    }));
    await $(C.wait(400));
    await $(C.hold(kids.map((k) => [k, [KF.wave, KF.stand], s]), 4200, 500));
    await Promise.all(up);
    return $(Promise.all(kids.map((k, i) => later(X, (n - 1 - i) * 350, () => routeStepOut(X, k, -s, 30)))));
  }),
  // dusk: the village walks with him to the quay, the small children on one
  // long rope and the grown-ups behind them; he steps aboard, he and the
  // village wave to each other, and the boat leaves (quayPlan: who fits)
  farewell: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s, L } = X, W = X.card.width, Q = quayPlan(W), { edge, crowd } = Q, B = Q.small ? S.boatS : S.boat, spec = BOATS[Q.small ? "boatS" : "boat"];
    quayScene(X, edge, Q.ww);
    // without him on deck (PITER false) the cabin is lit: he is inside, unseen
    const lit = P.lit || !PITER ? BF.lit : 0, mast = (spec.mast + 1) * 2 + 1, y = L.y + QUAY_SINK - 4;
    const boatAt = C.actor(B, "boat", { dress: (el) => {
      if (P.snow) run.wear(el, Q.small ? S.boatSSnow : S.boatSnow, null, null, "snow");
      if (P.lit || P.fog) run.glow(el, P.fog ? 74 : 34, s > 0 ? mast : B.w - mast, 8);
    } });
    const ub = edge + B.w / 2 + 1;
    C.place(boatAt, at(X, ub), y, s); C.pose(boatAt, lit, s);
    const rock = run.fx(boatAt.el.sq, [0, P.windy ? 3 : 1, 0, P.windy ? -3 : -1, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: P.windy ? 1100 : 2400, iterations: Infinity });
    await fade(X, boatAt, 0, 1, 800);
    const cast = (k) => walker(X, k, k in VILLAGER ? "villager" : "kids", 36);
    const h = Q.horse ? mount(X) : null, lead = h && !PITER ? leaderOf(X) : null, ahead = Q.ahead + (lead ? 28 : 0);
    // each comes in at the card's end and walks to its place; whoever has no
    // room behind him yet comes once he is aboard
    const come = async (c, u) => { c.a = c.a || cast(c.kind); await arrive(X, c.a, at(X, Math.max(c.w / 2 - 2, u - 40))); return $(C.walk(c.a, L, at(X, u))); };
    const early = crowd.filter((c, i) => !i || c.u - ahead >= 10), late = crowd.filter((c) => !early.includes(c));
    const hx = edge - HORSE_W / 2 - (lead ? 30 : 2);
    let m = null;
    if (h) {
      await arrive(X, h, at(X, Math.max(36, hx - 90)));
      if (lead) await arrive(X, lead, at(X, h.x === at(X, hx) ? hx + LEAD : Math.max(36, hx - 90) + LEAD));
    } else if (PITER) { m = footman(X, at(X, 20)); await arrive(X, m, at(X, Math.max(20, edge - 70))); }
    await $(Promise.all([
      ...(h ? [C.walk(h, L, at(X, hx))] : []), ...(lead ? [C.walk(lead, L, at(X, hx + LEAD))] : []), ...(m ? [C.walk(m, L, at(X, edge - 16))] : []),
      ...early.map((c, i) => later(X, 1500 + i * 900, () => come(c, Math.max(c.w / 2 - 2, c.u - ahead)))),
    ]));
    await $(C.wait(500));
    if (PITER) {
      if (h) { m = dismount(X, h, at(X, hx + 6)); await $(C.wait(500)); await $(C.walk(m, L, at(X, edge - 6))); }
      // one calm step down from the quay's edge onto the deck
      await $(C.jump(m, at(X, ub - B.w / 2 + (spec.man[0] + 1) * 2 + 1), y - (B.h - (spec.man[1] + 1) * 2), 6, MF.stand, 900));
      m.el.remove();
      C.pose(boatAt, lit + BF.stand, s);
    }
    // the horse (with its leader) leaves where it stands, and only then does the
    // crowd come forward to the water's edge: nobody walks through anybody
    if (h) await $(Promise.all([h, lead].filter(Boolean).map((a) => stepDown(X, a))));
    await $(Promise.all([
      ...early.map((c, i) => later(X, 300 + i * 200, () => C.walk(c.a, L, at(X, c.u)))),
      ...late.map((c, i) => later(X, 900 + i * 900, () => come(c, c.u))),
    ]));
    // he waves from the deck and the village waves back
    const wave = [...crowd.map((c, i) => [c.a, i ? (i % 2 ? [AF.waveA, AF.waveB] : [AF.waveB, AF.waveA]) : c.kind === "kidA" ? [KF.wave, KF.stand] : [RF.waveA, RF.waveB], s])];
    const all = [...wave, ...(PITER ? [[boatAt, [lit + BF.waveA, lit + BF.waveB], s]] : [])];
    await $(C.hold(all, 3000, 450));
    // the boat leaves in the fading light, he and the village still waving
    rock.cancel();
    const from = C.at(boatAt, boatAt.x, boatAt.y), ux = W + (Q.small ? 14 : 6), to = C.at(boatAt, at(X, ux), boatAt.y);
    const far = P.fog ? 0.35 : 1;
    await $(Promise.all([
      C.move(boatAt.el, [{ ...from, opacity: 1 }, { ...C.at(boatAt, at(X, (ub + ux) / 2), boatAt.y), opacity: 0.8 * far, offset: 0.6 }, { ...to, opacity: 0 }], 7500, "ease-in"),
      C.hold(all, 8000, 450),
    ]));
    const leave = [...crowd].reverse();
    const home = (c) => {
      if (c.kind.startsWith("rope")) turnRope(X, c.a, c.kind);
      return routeStepOut(X, c.a, -s, 30);
    };
    return $(Promise.all(leave.map((c, i) => later(X, i * 500, () => home(c)))));
  }),
  // night: a child sets a boot out with spice nuts and goes in; a plain sack
  // stands by the door; the child comes out and finds it (nobody is seen)
  shoe: (X0) => scene(X0, async (X) => {
    const { C, S, P } = X, D = S.door, lit = P.lit;
    const [step, uc] = setPiece(X, "sp-door", D, 36, { open: 0, items: 0 }, (box) => {
      box.el.innerHTML = (lit ? steadyGlowHtml(46, X.s > 0 ? 12 : D.w - 12, 28, { opacity: 0.5 }) : "") + pic(X, D, doorFrame(box.data.open, box.data.items, lit ? 1 : 0));
    });
    const set = (k, v) => setDecor(step, k, v);
    const { s } = X, udoor = uc + artU(D, 15), ushoe = uc + artU(D, 29);
    const kid = walker(X, "kidC", "child", 44, { free: true });
    await arrive(X, kid, at(X, 16));
    kid.carry = KF.empty;
    await walkTo(X, kid, at(X, ushoe - 16));
    await hold(X, kid, KF.bend, 900, s);
    set("items", 1);
    kid.carry = null;
    await hold(X, kid, KF.stand, 1100, s);
    await walkTo(X, kid, at(X, udoor));
    set("open", 1);
    await $(C.wait(300));
    await $(C.move(kid.el, [{ ...C.at(kid, kid.x, kid.y), opacity: 1 }, { ...C.at(kid, kid.x, kid.y), opacity: 0 }], 500));
    set("open", 0);
    await $(C.wait(1800));
    set("items", 2);
    await $(C.wait(1500));
    set("open", 1);
    C.pose(kid, KF.stand, s);
    await $(C.move(kid.el, [{ ...C.at(kid, kid.x, kid.y), opacity: 0 }, { ...C.at(kid, kid.x, kid.y), opacity: 1 }], 500));
    set("open", 0);
    // between the two: the boot stays in sight on one side, the sack on the other
    await $(C.jump(kid, at(X, uc + artU(D, 40)), X.L.y, 18, 4, 650));
    await hold(X, kid, KF.bend, 1600, s);
    await hold(X, kid, [KF.wave, KF.stand], 3000, s);
    return $(routeStepOut(X, kid, -s, 40));
  }),
};
// The water along the card from u = edge, the quay stones with a post up to its edge.
function quayScene(X, edge, ww) {
  const { S, P, s } = X, Q = S.quay;
  deco(X, "sp-water", S.water, edge + ww / 2, {}, (box) => {
    box.el.innerHTML = tilesHtml(S.water, 0, ww, 0, 0);
    cycleTiles(box.el.firstChild, S.water, 0, 2, P.windy ? 700 : 1400);
  }, { w: ww, slide: false, sink: QUAY_SINK });
  const f = (P.lit ? 1 : 0) + (P.snow ? 2 : 0);
  deco(X, "sp-quay", Q, edge - Q.w / 2 + 2, {}, (box) => {
    box.el.innerHTML = (P.lit ? steadyGlowHtml(P.fog ? 46 : 30, s > 0 ? 17 : Q.w - 17, 9, { opacity: 0.55 }) : "") + pic(X, Q, f);
  }, { slide: false, sink: QUAY_SINK });
}
// No card to play on: who the scene is about goes along the bottom: a child,
// the duck, the boat with him waving from it, the horse (with its rider, or led;
// in the small hours alone).
function stroll(X0) {
  const { run, side, P } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C };
    if (P.scene === "window" || P.scene === "shoe") return C.stroll(walker(X, "kidA", "child", 46), side, 12000);
    if (P.scene === "quay") return C.stroll(C.actor(X.S.duck, "duck", { n: 2, cycle: 1000 }), side, 12000);
    if (P.scene === "farewell") {
      const b = C.actor(X.S.boat, "boat", { cycle: 900, dress: (el) => { if (P.snow) run.wear(el, X.S.boatSnow, null, null, "snow"); } });
      if (PITER) b.carry = BF.lit + BF.waveA; else b.still = BF.lit;
      return C.stroll(b, side, 14000);
    }
    const night = P.scene === "stable", h = mount(X, PITER && !night), lead = PITER || night ? null : leaderOf(X);
    // the leader's place ahead of the horse, on the horse's own way across
    const off = lead ? (side > 0 ? h.w - 6 : 6 - lead.w) : 0, edge = (u) => ({ transform: `translate(calc(${u * 100}vw + ${(u - 1) * h.w + off}px),calc(100vh - ${lead ? lead.h : 0}px))` });
    if (lead) C.pose(lead, -1, side);
    await Promise.all([C.stroll(h, side, 12000), ...(lead ? [C.move(lead.el, [edge(side > 0 ? 0 : 1), edge(side > 0 ? 1 : 0)], 12000)] : [])]);
  });
}

// ---- one sequence: one scene on one card
async function show(run, ctx) {
  const S = sprites(), D = diaryOf(run, "sintPiter"), st = run.sp || (run.sp = { seq: 0, last: null });
  const side = st.seq % 2 ? -1 : 1, P0 = plan(ctx, D.st);
  const key = P0.opener && (st.seq % 2 === 0 || P0.opener === "balloons") ? P0.opener : P0.scene, P = { ...P0, scene: key };
  st.seq++;
  const X0 = { run, S, ctx, P, D, side, s: side, look: LOOKS.of(ctx), decos: [] };
  if (!(await run.settle(1500))) return;
  // the last scene's pictures fade out first: the core keeps the new ones off
  // them, and would move the new set once they are gone, under the figures' feet
  for (let k = 0; k < 20 && st.old && st.old.some((d) => d && d.g && d.g.isConnected); k++) await run.sleep(200);
  const card = sceneCard(run, P.scene, st);
  if (!card) { await stroll(X0); return run.sleep(1200); }
  st.last = card.el;
  try {
    const s = P.scene === "farewell" || P.scene === "quay" ? quaySide(card, P.scene, side) : side;
    await PLAY[P.scene]({ ...X0, s, side: s, card });
    await run.sleep(1200);
  } finally {
    st.old = X0.decos;
    for (const d of X0.decos) if (d && !d.dead) DECOR.retire(d);
  }
}

defineSeason({
  id: "sint-piter-nl",
  name: "Sint Piter",
  aka: ["Sint Piterfeest", "Sint-Piter"],
  since: "0.3.4",
  version: 2,
  cultures: ["netherlands"],
  date: DATE.fixed(2, 21),
  region: "Friesland",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the horse", select: '[data-sf-actor="horse"]' },
    decor: { name: "the water at the quay", id: "sp-water", min: 1 },
  },
  internals: {
    ART, sprites, PITER, HORSE, RIDER, RIDER_WIND, BLANKET, PITER_ON_FOOT, HF, MF, CHILD, KF, ROPE, ROPE2, ROPE_BACK, ROPE2_BACK, RF, VILLAGER, AF, BOAT, BOAT_S, BOATS, BF, quayPlan, quaySpan, quayCost, quaySide, rideGroup, schoolWay, RIDE_IN, HORSE_W, HELD_Y, WATER, QUAY, DUCK,
    SHOP, SCHOOL, STABLE, DOOR, BALLOONS, SCENES, DAY_OF, LEAD_OF, NEED, PLAY, plan,
  },
});
} // end of the show's own code
}
