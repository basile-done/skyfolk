// Skyfolk 0.3.4, show file "erntedank-de": built from src/seasons/erntedank-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "erntedank-de";
export const helpers = ["church","diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WIND_SWAY, blank, boxesOf, castPass, cell, churchRows, defineSeason, diaryMark, diaryOf, dots, evening, fadeOut, firstBox, follow, fr, frameHtml, grid, lampsLit, lazyArt, nod, onCardEl, out, ownCard, pen, pickCard, plainCross, propDrop, propLeg, puff, px, roofSnow, routeStepIn, settleIn, shown, snowTop, stamp, steadyGlowHtml, stretchLeg, sweat, tint, windOf } = K;
{ // the show's own code
// erntedank-de: Erntedank, harvest thanksgiving, the first Sunday in October (Saturday: two women bind the harvest crown under a shed roof, one arch of grain at a time, flowers and ribbons at dusk; Sunday: the crown on its decorated wagon before dawn, brought to the village square in the morning while baskets of produce go into the church, its ribbons in the wind all day, a cow with a flower wreath led past in the afternoon, the crown quiet on the square at dusk and night)
//
// The crown (the Erntekrone): a ring of straw with four arches of grain bound
// upward to meet in the middle (wheat, rye, oats and barley, one kind each),
// a knob of flowers on top and four broad ribbons in plain mixed colours.
// Villagers in everyday autumn clothes. The church carries the plain cross;
// through its open door only the doorway and the table just inside it are
// seen, a white cloth and a small plain cross, heaped with produce.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   Saturday: the bare frame on a table under an open shed roof with three
//     sheaves beside it; in the small hours a woman brings the fourth;
//     from dawn to the afternoon the arches are bound, one in a sequence,
//     never more than the hour allows (one by dawn, two by the morning, four
//     by the afternoon); at dusk the flowers and the four ribbons go on; in
//     the evening the finished crown stands and the loose ears are gathered.
//   Sunday: in the small hours the farmer looks over the wagon with the crown
//     on it by a steady lantern; at dawn the garland is hung along it; in the
//     morning the wagon brings the crown to its stand on the square, then
//     villagers carry baskets into the church; in the afternoon a parent and
//     child come to see it, or the farmer leads the cow past; at dusk and in
//     the evening the crown stands quiet and lit.
// The date remembers what it has seen (the arches bound, the ribbons tied,
// the garland, the crown brought, the baskets carried in), so a later window
// carries on and nothing runs backwards from one hour to the next.
// Weather (weatherOf()): the ribbons follow windOf (limp in rain, lifting,
// streaming, streaming hard); in rain, storms and the exceptional a tarpaulin
// covers the crown on the wagon and the stand has a small roof; an early snow
// lies on the arches, the church roof and the cow; the walkers take the
// shared looks (the shed's table counts as indoors).

// ---- art
const ED_PAL = {
  ...PAL,
  1: "#d6a53a", 2: "#b39a62", 3: "#eadb9e", 4: "#c9b46a", 5: "#9a6e24", 6: "#f0d27c", // wheat, rye, oats, barley; the straw's shade and light
  F: "#c8372d", Q: "#4a6fc9", // flowers
  C: "#b3243b", B: "#3f6fd1", G: "#3f9a45", V: "#7a4fb0", // the ribbons: crimson, cornflower, leaf green, violet
  p: "#8a5a2c", q: "#5e3b1c", // wood
  U: "#f2efe6", X: "#cfc8b8", Z: "#4f5a6b", Y: "#38404d", K: "#3a2a20", M: "#6b4a32", L: "#ffd27a", // church: wall, shade, slate, its shade, dark, inside, lit
  T: "#b5452e", t: "#7e2d1d", i: "#9aa0a6", // tractor
  P: "#6f7f5a", O: "#e8892b", // tarpaulin, pumpkin
  c: "#8a5a3a", h: "#ece3c8", j: "#e8a7a0", // cow: brown, horns, muzzle
  7: "#a4502e", 8: "#4e7a3e", 9: "#4a3424", 0: "#3f63a8", x: "#8e3b46", z: "#5a3e50", m: "#3a3f4a", f: "#7a5a3a", // clothes
  4: "#c9b46a",
};

// A dark edge round what is drawn (layers of a decoration carry their own).
function outline(rows) {
  const at = (x, y) => (rows[y] && rows[y][x]) || ".";
  return rows.map((r, y) => [...r].map((ch, x) => (ch === "." && (at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1)) !== "...." ? "o" : ch)).join(""));
}
const hash = (x, y) => ((x * 73856093) ^ (y * 19349663)) >>> 0;

// People, facing right. Adult 12 × 18: walk 0-3, jump 4, slip 5, stand 6,
// reach 7 (an arm forward), look 8 (the face up), hold 9 (both hands out).
// H hair, J top, D legs or skirt, E shoes; s skin, k the eye.
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHssss...", "...Hssssk...", "...HHssss...", ".....ss.....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...DDDDDD...",
];
const AD_LEGS = [
  ["...DD..DD...", "..DD....DD..", "..DD....DD..", ".DD......DD.", ".DD......DD.", ".EE......EEE"],
  ["....DDDD....", "....DDD.....", "....DD......", "....DD......", "....DD......", "....EEE....."],
  ["...DD..DD...", "...DD...DD..", "..DD.....DD.", "..DD.....DD.", "..DD.....DD.", "..EE.....EEE"],
  ["....DDDD....", ".....DD.....", ".....DD.....", ".....DD.....", ".....DD.....", ".....EEE...."],
  ["..DD...DD...", ".DD.....DD..", ".EE......EE.", "............", "............", "............"],
  [".DD......DD.", "DD........DD", "EE........EE", "............", "............", "............"],
  ["...DD..DD...", "...DD..DD...", "...DD..DD...", "...DD..DD...", "...DD..DD...", "..EEE..EEE.."],
];
const AD_ARMS = [
  {}, { 9: "...sJJJJJs.." }, {}, { 9: "...sJJJJJs.." },
  { 6: ".s.JJJJJJ.s.", 9: "...JJJJJJ..." }, { 8: "sJJJJJJJJJJs", 9: "...JJJJJJ..." }, {},
  { 8: "..JJJJJJJJss", 9: "..sJJJJJJ..." },
  { 2: "...HHsssk...", 3: "...Hsssss...", 7: "..JJJJJJJJs.", 8: "..JJJJJJJJs.", 9: "..sJJJJJJ..." },
  { 9: "...JJJJJJsss" },
];
const F = { stand: 6, reach: 7, look: 8, hold: 9 };
const ADULT = AD_ARMS.map((arms, i) => [...fr(AD_TOP, arms), ...AD_LEGS[Math.min(i, 6)]]);
const SKIRT = ADULT.map((f) => fr(f, { 12: "..DDDDDDDD..", 13: "..DDDDDDDD.." }));
const BUN = (fs) => fs.map((f) => fr(f, { 0: "..HH.HHHH...", 1: ".HHHHHHHH..." }));
const CAP = ADULT.map((f) => fr(f, { 0: "....HHHH....", 1: "...HHHHHHHH." }));
// A child (also the youth), 10 × 14: the same frames; 7 points up, 8 looks up.
const KID_TOP = ["...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssssk..", "...ssss...", "...JJJJ...", "..JJJJJJ..", "..sJJJJs..", "...JJJJ...", "...DDDD..."];
const KID_LEGS = [
  ["..DD..DD..", "..DD..DD..", ".DD....DD.", ".EE....EEE"], ["...DDD....", "...DD.....", "...DD.....", "...EEE...."],
  ["...DD.DD..", "..DD...DD.", "..DD...DD.", "..EE...EEE"], ["...DDD....", "....DD....", "....DD....", "....EEE..."],
  ["..DD..DD..", ".EE....EE.", "..........", ".........."], [".DD....DD.", "EE......EE", "..........", ".........."],
  ["...DD.DD..", "...DD.DD..", "...DD.DD..", "..EEE.EEE."],
];
const KID_ARMS = [
  {}, { 7: "..sJJJJ.s." }, {}, { 7: "..sJJJJ.s." }, { 5: ".s.JJJJ.s.", 7: "...JJJJ..." }, { 6: "sJJJJJJJJs", 7: "...JJJJ..." }, {},
  { 2: "..HHsssk.s", 3: "..Hsssss.J", 5: "...JJJJJJ.", 7: "..sJJJJ..." },
  { 2: "..HHsssk..", 3: "..Hsssss..", 7: "..sJJJJs.." },
  { 7: "...JJJJsss" },
];
const KID = KID_ARMS.map((arms, i) => [...fr(KID_TOP, arms), ...KID_LEGS[Math.min(i, 6)]]);
const PEOPLE = {
  w1: tint(BUN(SKIRT), { H: "i", J: "7", D: "z", E: "k" }),
  w2: tint(ADULT, { H: "a", J: "8", D: "m", E: "k" }),
  farmer: tint(CAP, { H: "9", J: "f", D: "m", E: "k" }),
  va: tint(ADULT, { H: "b", J: "0", D: "m", E: "k" }),
  vb: tint(SKIRT, { H: "y", J: "x", D: "z", E: "k" }),
  youth: tint(KID, { H: "y", J: "0", D: "m", E: "k" }),
  child: tint(KID, { H: "a", J: "r", D: "u", E: "k" }),
};

// The cow, 26 × 13, facing right, its head at the right with the flower
// wreath between the horns and the short rope from the halter to the hand:
// walk 0-3 (two leg frames), 4 and 5 as 0, stand 6, nod 7 (the head down).
function cow(step, nodDown) {
  const g = grid(26, 13), [P, H, V] = pen(g), hy = nodDown ? 2 : 0;
  H(2, 15, 2, "c"); for (let y = 3; y <= 7; y++) H(1, 16, y, "c"); H(2, 15, 8, "c");
  for (const [x0, x1, y0, y1] of [[3, 6, 3, 5], [9, 12, 2, 4], [11, 13, 6, 8], [4, 6, 7, 8]]) for (let y = y0; y <= y1; y++) H(x0, x1, y, "n");
  V(0, 3, 6, "c"); P(0, 7, "k"); // the tail
  const legs = step ? [3, 6, 12, 15] : [2, 5, 13, 14];
  for (const x of legs) { V(x, 9, 11, "c"); P(x, 12, "k"); }
  // the head
  const hx = 17;
  for (let y = 2 + hy; y <= 6 + hy; y++) H(hx, hx + 3, y, "c");
  H(hx + 2, hx + 4, 7 + hy, "j"); H(hx + 2, hx + 4, 6 + hy, "j");
  P(hx + 2, 3 + hy, "k");
  P(hx, 1 + hy, "h"); P(hx - 1, 0 + hy, "h"); P(hx + 3, 1 + hy, "h"); P(hx + 4, 0 + hy, "h");
  H(hx + 1, hx + 2, 1 + hy, "F"); P(hx, 2 + hy, "Q"); P(hx + 3, 2 + hy, "y"); P(hx + 1, 0 + hy, "Q"); P(hx + 2, 0 + hy, "y"); // the wreath
  H(hx + 4, 25, 5 + hy, "q"); // the rope to the hand
  return out(g);
}
const COW = [cow(0), cow(1), cow(0), cow(1), cow(0), cow(0), cow(0), cow(0, true)];

// ---- the crown, 22 × 26: the ring (an ellipse, rows 16-21), the left arch
// (wheat), the right (rye), the front (oats) and the back (barley, its tip
// showing behind the knob), the knob of flowers, the ribbons below (a layer of
// their own). o: arches (how many are bound, in that order), part (0-3 of
// the next one), flowers (at the joints and the knob), bare (the wire frame).
const CW = 22, CH = 26, RING_Y = 18;
const GRAIN = ["1", "2", "3", "4"];
function inRing(x, y) {
  const cx = 10.5, dx = (x - cx) / 10.8, dy = (y - RING_Y) / 3.7, ix = (x - cx) / 7.2, iy = (y - RING_Y + 0.4) / 1.7;
  return dx * dx + dy * dy <= 1 && ix * ix + iy * iy > 1;
}
// The points of each arch, bottom to top (the side ones on a half ellipse
// from the ring's ends, the front one straight up the middle, the back one
// only its tip behind the knob).
function archPts(k) {
  const pts = [];
  if (k === 0 || k === 1) {
    for (let i = 0; i <= 28; i++) {
      const th = Math.PI - (i / 28) * (Math.PI / 2), x = 10.5 + 8.4 * Math.cos(th) * (k ? -1 : 1), y = 16.5 - 13 * Math.sin(th);
      pts.push([Math.round(x - 0.5 + (k ? 0 : 0)), Math.round(y)]);
    }
  } else if (k === 2) for (let y = 21; y >= 4; y--) pts.push([10, y]);
  else for (let y = 4; y >= 1; y--) pts.push([10, y]);
  return pts;
}
function crownRows(o = {}) {
  const g = grid(CW, CH), [P] = pen(g), bound = o.bare ? 0 : o.arches == null ? 4 : o.arches;
  for (let y = 13; y < 23; y++) for (let x = 0; x < CW; x++) if (inRing(x, y)) P(x, y, y >= RING_Y + 2 ? "5" : (x + y) % 3 ? "1" : "6");
  // the back arch first (behind), then the sides, then the front
  for (const k of [3, 0, 1, 2]) {
    const pts = archPts(k), done = k < bound, part = k === bound && !o.bare ? (o.part | 0) / 4 : 0, ch = GRAIN[k];
    pts.forEach(([x, y], i) => {
      const t = i / (pts.length - 1), on = done || t < part, xs = k === 1 ? [x, x + 1] : k === 0 ? [x, x + 1] : [x, x + 1];
      if (!on) { P(xs[k === 1 ? 0 : 1], y, "q"); return; }
      xs.forEach((xx, j) => P(xx, y, (y + j) % 3 ? ch : k === 3 ? "5" : "6"));
    });
    if (k === 3 && (done || part)) { P(9, 1, "4"); P(12, 1, "4"); P(9, 0, "6"); P(12, 0, "6"); } // the barley's whiskers behind the knob
  }
  if (o.flowers) {
    for (const [x, y, ch] of [[9, 3, "F"], [10, 2, "Q"], [11, 2, "n"], [12, 3, "F"], [9, 4, "Q"], [10, 3, "F"], [11, 3, "y"], [12, 4, "Q"], [10, 4, "n"], [11, 4, "F"],
      [1, 16, "F"], [2, 15, "Q"], [19, 15, "Q"], [20, 16, "F"], [9, 20, "F"], [12, 20, "Q"]]) P(x, y, ch);
  }
  return out(g);
}
// The ribbons: four broad bands hanging from the ring's front, each 2 px
// wide, in four colours; the wind (0-3) bends them, f the flutter (0-1).
const RIBBONS = [[3, "C"], [7, "B"], [13, "G"], [17, "V"]];
const RW = CW + 4; // the ribbons may stream 4 px past the ring
function ribbons(wind, f) {
  const g = grid(RW, CH), [P] = pen(g);
  for (const [x0, ch] of RIBBONS) {
    const len = wind === 3 ? 4 : wind === 2 ? 5 : 6;
    for (let i = 0; i < len; i++) {
      const lean = wind === 0 ? 0 : wind === 1 ? (i >= 4 ? 1 : 0) + (f && i === 5 ? 1 : 0) : wind === 2 ? Math.min(3, (i >> 1) + f) : Math.min(4, i + f);
      const y = 20 + i - (wind === 3 ? (i >> 1) : 0);
      P(x0 + lean, y, ch); P(x0 + 1 + lean, y, ch);
    }
  }
  return outline(out(g));
}

// ---- the crown on its stand (the square), 26 × 32: the small roof (rain)
// in rows 0-2, the crown rows 3-28 (x 1-22), the ribbons over it, a low
// wooden block under the ring (rows 29-31).
const SW = 26, SH = 32, CROWN_AT = [1, 3];
function standRows(roof) {
  const g = grid(SW, SH), [P, H, V] = pen(g);
  H(8, 15, 29, "p"); H(7, 16, 30, "q"); H(6, 17, 31, "q");
  if (roof) { H(0, SW - 1, 0, "p"); H(0, SW - 1, 1, "q"); V(0, 2, 31, "q"); V(SW - 1, 2, 31, "q"); }
  return outline(out(g));
}
const placeOn = (rows, w, h, [x, y]) => stamp(blank(w, h), rows, x, y);
// Only the snow roofSnow lays on rows (a layer over the picture itself, so
// what is drawn under it, lit or shut or heaped, still shows).
const snowOnly = (rows, roof, from = 0) => roofSnow(rows, roof, from).map((r, y) => [...r].map((ch, x) => (ch === "n" && rows[y][x] !== "n" ? "n" : ".")).join(""));
// ---- the shed (Saturday), 66 × 32: a flat open roof on two posts, the
// frame on a low trestle (x 14-35), the bay between it and the sheaves
// (x 38-47, where the second woman stands), the four sheaves (x 49-63).
const HW = 66, HH = 32, FRAME_AT = [14, 3], SHEAF_X = [49, 53, 57, 61];
function shedRows(snow) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  H(0, HW - 1, 0, snow ? "n" : "p"); H(0, HW - 1, 1, "q");
  V(1, 2, 31, "q"); V(HW - 2, 2, 31, "q");
  H(14, 36, 25, "p"); H(14, 36, 26, "q"); for (const x of [15, 35]) V(x, 27, 31, "q");
  return outline(out(g));
}
// A sheaf, 3 × 16 (k: wheat, rye, oats, barley), or used (only the band's stub).
function sheaf(k, used) {
  const g = grid(HW, HH), [P, H, V] = pen(g), x = SHEAF_X[k], ch = GRAIN[k], top = k === 1 ? 16 : 18;
  if (used) { H(x, x + 2, 31, "5"); return out(g); }
  for (let y = top; y <= 31; y++) H(x, x + 2, y, y < top + 5 ? ch : y === top + 8 ? "q" : "5");
  if (k === 2) { P(x - 1, top + 1, "3"); P(x + 3, top + 2, "3"); P(x - 1, top + 3, "3"); }
  if (k === 3) { P(x - 1, top - 1, "6"); P(x + 3, top - 1, "6"); P(x + 1, top - 2, "6"); }
  if (k === 0) { P(x + 1, top - 1, "1"); }
  return out(g);
}
const sheaves = (used) => outline([0, 1, 2, 3].reduce((rows, k) => stamp(rows, sheaf(k, k < used), 0, 0), blank(HW, HH)));
// Frame 5 of the sheaves: three, before the last (the barley) is brought;
// the barley sheaf alone, 5 × 16, as she carries it.
const SHEAVES_THREE = 5;
const threeSheaves = () => outline([0, 1, 2].reduce((rows, k) => stamp(rows, sheaf(k, false), 0, 0), blank(HW, HH)));
const BARLEY = sheaf(3, false).slice(16, 32).map((r) => r.slice(SHEAF_X[3] - 1, SHEAF_X[3] + 4));
// The frame on the table: stage a (arches bound) and p (the next one's
// part); 16 all four, 17 the flowers, 18 the flowers and the ribbons (hanging still).
const FRAME_STAGES = [...[0, 1, 2, 3].flatMap((a) => [0, 1, 2, 3].map((p) => ({ arches: a, part: p }))), { arches: 4 }, { arches: 4, flowers: true }, { arches: 4, flowers: true, ribbons: true }];
function frameStage(s) {
  let rows = placeOn(crownRows(s), HW, HH, FRAME_AT);
  if (s.ribbons) rows = stamp(rows, ribbons(0, 0), FRAME_AT[0], FRAME_AT[1]);
  return outline(rows);
}
const stageOf = (arches, part = 0) => (arches >= 4 ? 16 : arches * 4 + part);

// ---- the church, 26 × 30: a white gable front with a slate roof and a ridge
// turret carrying the plain cross, the arched door open on the table just
// inside (a white cloth, a small plain cross, the produce: heap 0-4), lit
// warm from dusk; shut at night with the window lit.
const KW = 26, KH = 30, DOOR = { x0: 9, x1: 16, top: 18 };
function churchRows(o = {}) {
  const g = grid(KW, KH), [P, H, V] = pen(g);
  plainCross(g, 13, 0, "k");
  P(13, 3, "Z"); H(12, 14, 4, "Z"); H(11, 15, 5, "Y");
  for (let y = 6; y <= 9; y++) H(11, 15, y, "U");
  P(13, 7, "K"); P(13, 8, "K");
  for (let y = 9; y <= 17; y++) {
    const half = Math.round((y - 9) * 1.55) + 1;
    H(13 - half, 12 + half, y, "U");
    for (const x of [13 - half, 13 - half + 1, 12 + half - 1, 12 + half]) P(x, y, y % 2 ? "Z" : "Y");
  }
  H(0, 25, 17, "Y");
  for (let y = 18; y <= 29; y++) { H(1, 24, y, "U"); P(1, y, "X"); P(24, y, "X"); }
  // the windows either side of the door
  for (const x of [4, 20]) for (let y = 20; y <= 23; y++) H(x, x + 1, y, o.lit ? "L" : "K");
  // the door: an arch, open (the leaves folded back) or shut
  for (let y = DOOR.top; y <= 29; y++) {
    const narrow = y === DOOR.top ? 2 : y === DOOR.top + 1 ? 1 : 0;
    H(DOOR.x0 + narrow, DOOR.x1 - narrow, y, o.shut ? (y > DOOR.top + 1 && (DOOR.x0 + DOOR.x1) % 2 ? "p" : "p") : o.lit ? "M" : "K");
  }
  if (o.shut) { V(12, DOOR.top + 1, 29, "q"); V(13, DOOR.top + 1, 29, "q"); P(11, 24, "y"); P(14, 24, "y"); }
  else {
    V(DOOR.x0 - 1, DOOR.top + 1, 29, "p"); V(DOOR.x1 + 1, DOOR.top + 1, 29, "p");
    // the table just inside: the small plain cross on the wall behind, the cloth, its legs
    P(12, 20, "l"); H(11, 13, 21, "l"); P(12, 22, "l");
    H(DOOR.x0, DOOR.x1, 26, "n"); H(DOOR.x0, DOOR.x1, 27, "n"); P(DOOR.x0, 28, "n"); P(DOOR.x1, 28, "n");
    V(10, 28, 29, "q"); V(15, 28, 29, "q");
  }
  return out(g);
}
// The produce on the table and before it: 0 none … 4 heaped.
const HEAP = [
  [],
  [[10, 25, "r"], [11, 25, "r"], [10, 24, "r"]],
  [[13, 25, "O"], [14, 25, "O"], [13, 24, "O"], [14, 24, "e"]],
  [[15, 25, "b"], [16, 25, "b"], [15, 24, "b"], [12, 25, "r"], [11, 24, "r"]],
  [[9, 24, "1"], [9, 23, "1"], [9, 22, "1"], [9, 25, "5"], [12, 24, "y"], [11, 23, "r"], [16, 24, "b"], [10, 29, "r"], [11, 29, "O"], [14, 29, "1"], [15, 29, "b"]],
];
function heapRows(n) {
  const g = grid(KW, KH), [P] = pen(g);
  for (let i = 1; i <= n; i++) for (const [x, y, ch] of HEAP[i]) P(x, y, ch);
  return out(g);
}

// ---- the wagon, 40 × 38 (facing right): a low wooden bed (x 0-23) with a
// green garland and flower dots along its side, the crown on it (x 1-22),
// a small rust-red tractor in front (x 25-39), the farmer on its seat only
// while it drives (parked, the seat is empty).
// Frames, driven (rolling, two each): 0-1 with the crown, 2-3 empty, 4-5 the
// tarpaulin over the crown, 9-10 empty, the tarpaulin folded on the bed;
// parked (no driver): 6 the crown and the garland, 7 the crown before the
// garland, 8 empty, 11 the tarpaulin before the garland, 12 the tarpaulin
// and the garland.
const WW = 40, WH = 31, BED_Y = 21;
function wagon(o = {}) {
  const g = grid(WW, WH), [P, H, V] = pen(g), roll = o.roll | 0;
  if (o.crown) {
    const c = crownRows({ arches: 4, flowers: true });
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) if (c[y][x] !== ".") P(x + 1, y + BED_Y - 21, c[y][x]);
    // the ribbons trail behind the way it drives (mirrored about the crown's middle)
    if (!o.tarp) { const r = ribbons(1, roll); for (let y = 0; y < CH; y++) for (let x = 0; x < RW; x++) if (r[y][x] !== "." && r[y][x] !== "o" && x <= 21) P(21 - x + 1, y + BED_Y - 21, r[y][x]); }
  }
  if (o.tarp === 1) {
    for (let y = 0; y < BED_Y; y++) { const half = Math.min(11, 2 + y); H(12 - half, 11 + half, y, (y + roll) % 5 ? "P" : "m"); }
  }
  if (o.tarp === 2) { H(2, 20, BED_Y - 1, "P"); H(3, 18, BED_Y - 2, "P"); }
  H(0, 23, BED_Y, "p"); H(0, 23, BED_Y + 1, "q"); H(0, 23, BED_Y + 2, "p"); H(0, 23, BED_Y + 3, "q");
  if (o.garland) for (let x = 0; x <= 23; x++) { P(x, BED_Y + 1 + (x % 4 === 1 ? 1 : 0), "e"); if (x % 4 === 3) P(x, BED_Y + 2, ["F", "Q", "y", "n"][(x >> 2) % 4]); }
  H(23, 26, BED_Y + 3, "q"); // the hitch
  // the wheels of the bed
  for (const cx of [4, 18]) { for (let y = BED_Y + 4; y <= BED_Y + 7; y++) H(cx - 1, cx + 1, y, "k"); P(cx, BED_Y + 5 + roll, "i"); }
  // the tractor: the big rear wheel, the small front one, the body, the seat, the exhaust
  for (let y = 19; y <= 30; y++) for (let x = 25; x <= 33; x++) if ((x - 29) ** 2 + (y - 25) ** 2 <= 22) P(x, y, "k");
  P(29, 25, "i"); P(29 + (roll ? 1 : -1), 24, "i");
  for (let y = 27; y <= 30; y++) H(36, 38, y, "k"); P(37, 28 + roll, "i");
  for (let y = 21; y <= 26; y++) H(31, 39, y, y < 23 ? "T" : "t");
  H(32, 39, 20, "T"); V(37, 16, 19, "k");
  // the farmer on the seat (cap, face, jacket), or the empty seat
  if (o.driver) {
    H(27, 30, 11, "9"); H(26, 31, 12, "9"); H(27, 30, 13, "s"); H(27, 30, 14, "s"); P(30, 13, "k");
    for (let y = 15; y <= 19; y++) H(26, 30, y, "f"); H(31, 32, 17, "s"); H(27, 31, 20, "m");
  } else { V(26, 16, 20, "q"); H(26, 30, 20, "q"); }
  return out(g);
}
const drives = (o) => [wagon({ ...o, driver: true }), wagon({ ...o, driver: true, roll: 1 })];
const WAGON = [
  ...drives({ crown: true, garland: true }), ...drives({ garland: true }), ...drives({ crown: true, garland: true, tarp: 1 }),
  wagon({ crown: true, garland: true }), wagon({ crown: true }), wagon({ garland: true }),
  ...drives({ garland: true, tarp: 2 }),
  wagon({ crown: true, tarp: 1 }), wagon({ crown: true, garland: true, tarp: 1 }),
];
// driven: roll, empty, tarp, folded; parked: stand, bare, still, tarpBare, tarpStand
const WF = { roll: 0, empty: 2, tarp: 4, stand: 6, bare: 7, still: 8, folded: 9, tarpBare: 11, tarpStand: 12 };

// Small things: what a figure carries.
const BASKET = (fill) => ["." + fill.repeat(6) + ".", fill + fill + fill + fill + fill + fill + fill + fill, "pqpqpqpq", ".pqpqpq.", "..pppp.."];
const APPLES = BASKET("r"), LOAVES = BASKET("b"), EARBASKET = [".616161.", "16161616", "pqpqpqpq", ".pqpqpq.", "..pppp.."], FLOWERS = ["F.Q.nF.Q", ".eFeQen.", "pqpqpqpq", ".pqpqpq.", "..pppp.."];
const PUMPKIN = ["..e...", ".OOOO.", "OOOOOO", "OOOOOO", ".OOOO."];
const ARMFUL = ["6.1.6", "11111", ".111.", ".555.", ".5q5.", ".555.", ".555."];
const EARS = [".6.", "111", ".1.", ".5."];
const LANTERN = [".k.", "kLk", "kLk", ".k."];
const art = (frames, o) => ({ frames, pal: ED_PAL, ...o });
const flat = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k, art(f)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k + "Snow", flat(snowTop(f, { rel: true }))])),
  cow: art(COW), cowSnow: flat(snowTop(COW, { maxRow: 3 })),
  wagon: art(WAGON), wagonSnow: flat(snowTop(WAGON, { maxRow: 6 })),
  crown: art([crownRows({ arches: 4, flowers: true })]),
  sCrown: flat([placeOn(outline(placeOn(crownRows({ arches: 4, flowers: true }), CW + 2, CH + 2, [1, 1])), SW, SH, [CROWN_AT[0] - 1, CROWN_AT[1] - 1])]),
  sCrownSnow: flat([placeOn(snowOnly(crownRows({ arches: 4, flowers: true }), "1234565FQny"), SW, SH, CROWN_AT)]),
  sRibbons: flat([0, 1, 2, 3].flatMap((w) => [0, 1].map((f) => placeOn(ribbons(w, f), SW, SH, CROWN_AT)))),
  stand: flat([standRows(false), standRows(true)]),
  shed: flat([shedRows(false), shedRows(true)]),
  frame: flat(FRAME_STAGES.map(frameStage)),
  sheaves: flat([...[0, 1, 2, 3, 4].map(sheaves), threeSheaves()]),
  church: flat([outline(churchRows()), outline(churchRows({ lit: true })), outline(churchRows({ lit: true, shut: true }))]),
  churchSnow: flat([snowOnly(churchRows(), "ZY", 3)]), // from row 3: under the cross, which stays bare
  heap: flat([0, 1, 2, 3, 4].map(heapRows)),
  apples: art([APPLES]), loaves: art([LOAVES]), earBasket: art([EARBASKET]), barley: art([BARLEY]), flowers: art([FLOWERS]), pumpkin: art([PUMPKIN]), armful: art([ARMFUL]), ears: art([EARS]), lantern: art([LANTERN]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// The arches bound by each cell of the Saturday (the small hours … the
// evening): [what stands on opening, the most this hour binds].
const ARCHES = [[0, 0], [0, 1], [1, 2], [2, 4], [4, 4], [4, 4]];
const WILD_FAM = new Set(["storm", "exceptional"]);
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || WILD_FAM.has(f);
  return { wet, wild: WILD_FAM.has(f), snow: f === "snow", wind: windOf(ctx), lit: lampsLit(ctx), cow: !WILD_FAM.has(f), cold: ctx.band === "freezing" || ctx.band === "cold" };
}
// One sequence's plan. st: what the date has seen (arches, ribbons, decked,
// arrived, heap); n: the sequence of the window (the afternoon's turns).
// → { scene, opener (the first scene, played while it has not been seen),
// beat, …the state of things as the sequence opens }.
function plan(ctx, st = {}, n = 0) {
  const c = cell(ctx), w = weatherOf(ctx);
  if (ctx.part === "lead") {
    // part: the steps (0-3) of the next arch already seen bound, while the hour may bind it
    const [base, cap] = ARCHES[c], arches = Math.min(cap, Math.max(base, st.arches | 0)), part = arches < cap && (st.arches | 0) === arches ? Math.min(3, st.part | 0) : 0;
    if (c === 0) return { scene: "sheaves", beat: "sheaf", arches: 0, part: 0, used: 0, sheaves: st.sheaf ? 0 : SHEAVES_THREE, flowers: false, ribbons: false };
    const used = arches + (part >= 2 ? 1 : 0);
    if (c <= 3) return { scene: "binding", beat: arches < cap ? "bind" : c === 3 ? "flowers" : "trim", arches, part, used, sheaves: used, youth: c >= 2, flowers: false, ribbons: false };
    const tied = c === 5 || !!st.ribbons;
    if (c === 4) return { scene: "ribbons", beat: tied ? "admire" : "tie", arches: 4, part: 0, used: 4, sheaves: 4, flowers: tied, ribbons: tied };
    return { scene: "finished", beat: "gather", arches: 4, part: 0, used: 4, sheaves: 4, flowers: true, ribbons: true };
  }
  const tarp = w.wet;
  if (c <= 1) return { scene: "wagon", beat: c === 0 ? "check" : st.decked ? "ribbon" : "deck", garland: c === 0 ? false : !!st.decked, tarp, heap: 0, arrived: false };
  if (c === 2) {
    const heap = Math.min(4, st.heap | 0);
    if (!st.arrived) return { scene: "gifts", opener: "procession", beat: "bring", arrived: false, heap, tarp };
    return { scene: "gifts", opener: null, beat: heap < 4 ? "carry" : "admire", arrived: true, heap, tarp };
  }
  const base = { arrived: true, heap: 4, tarp };
  if (c === 3) return { ...base, scene: "square", beat: n % 2 === 1 && w.cow ? "cow" : "visit" };
  return { ...base, scene: "quiet", beat: c === 4 ? "smooth" : "home", shut: c === 5 };
}
// What a beat leaves marked for the next window (the plan reads it).
function marked(st, beat, P = {}) {
  switch (beat) {
    case "sheaf": return { ...st, sheaf: true };
    // one step (P.part, 1-4) of arch P.arches seen bound; the fourth finishes it
    case "bind": {
      const a = P.arches | 0, p = P.part | 0, had = st.arches | 0;
      if (p >= 4) return { ...st, arches: Math.max(had, a + 1), part: 0 };
      return had > a ? st : { ...st, arches: a, part: Math.max(p, had === a ? st.part | 0 : 0) };
    }
    case "tie": return { ...st, ribbons: true, arches: 4 };
    case "deck": return { ...st, decked: true };
    case "bring": return { ...st, arrived: true };
    // one basket seen set in (P.heap: the heap before it)
    case "carry": return { ...st, heap: Math.min(4, Math.max(st.heap | 0, (P.heap | 0) + 1)) };
    default: return st;
  }
}
const mark = (D, next) => { for (const [k, v] of Object.entries(next)) if (D.st[k] !== v) diaryMark(D, k, v); };

// Where a figure of width w stands beside a thing on leg L: the nearest free
// stretch of the leg (every box in `boxes` — decorations on the card and the
// figures already placed, { x0, x1 } in px — widened by 4 px), on the side
// it comes from first (d: 1 walking right, so from the left), else on the
// other; `near` is the thing's box. → the figure's centre x, or null.
function freeSpot(L, boxes, near, d, w) {
  const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1), busy = boxes.map((b) => [b.x0 - 4, b.x1 + 4]);
  const free = (x) => x - w / 2 >= lo && x + w / 2 <= hi && busy.every(([a, b]) => x + w / 2 <= a || x - w / 2 >= b);
  const tries = (side) => {
    // walk outwards from the thing's edge on that side until a stretch is free
    let x = side < 0 ? near.x0 - 4 - w / 2 : near.x1 + 4 + w / 2;
    for (let i = 0; i < 40; i++, x += side * 4) {
      if (x - w / 2 < lo - 1 || x + w / 2 > hi + 1) return null;
      if (free(x)) return Math.round(x);
    }
    return null;
  };
  const first = d > 0 ? -1 : 1;
  const a = tries(first);
  return a != null ? a : tries(-first);
}

// ---- decorations: one picture in layers ("slots"), each changed by a
// cross-fade of its own
const STAND_SLOTS = ["stand", "crown", "snow", "ribbons", "glow"];
const SHED_SLOTS = ["shed", "frame", "sheaves", "lamp"];
const CHURCH_SLOTS = ["church", "heap", "snow"];
function slotHtml(run, S, key, D) {
  const v = D[key];
  let h = "";
  if (key === "stand") h = frameHtml(S.stand, v ? 1 : 0, 0, 0);
  else if (key === "crown") h = v ? frameHtml(S.sCrown, 0, 0, 0) : "";
  else if (key === "snow") h = v && (D.kind === "church" || D.crown) ? frameHtml(D.kind === "church" ? S.churchSnow : S.sCrownSnow, 0, 0, 0) : "";
  else if (key === "ribbons") h = D.crown ? frameHtml(S.sRibbons, D.wind * 2, 0, 0) : "";
  else if (key === "glow") h = v && D.crown ? steadyGlowHtml(64, SW, (CROWN_AT[1] + 12) * 2, { opacity: 0.35 }) : "";
  else if (key === "lamp") h = v ? steadyGlowHtml(70, (FRAME_AT[0] + 11) * 2, 24, { opacity: 0.4 }) : "";
  else if (key === "shed") h = frameHtml(S.shed, v ? 1 : 0, 0, 0);
  else if (key === "frame") h = frameHtml(S.frame, v, 0, 0);
  else if (key === "sheaves") h = frameHtml(S.sheaves, v, 0, 0);
  else if (key === "church") h = frameHtml(S.church, v, 0, 0);
  else if (key === "heap") h = frameHtml(S.heap, v, 0, 0);
  else if (key === "wagon") h = frameHtml(S.wagon, v, 0, 0) + (D.snow ? frameHtml(S.wagonSnow, v, 0, 0) : "");
  return `<div data-slot="${key}" data-state="${+v}" style="position:absolute;inset:0">${h}</div>`;
}
// The ribbons flutter at the wind's pace (none when limp).
function flutter(run, root, D) {
  const all = root.querySelectorAll('[data-slot="ribbons"] img'), el = all[all.length - 1]; // the newest, while a swap fades
  if (el && D.wind > 0 && D.crown) run.loop(el, sprites().sRibbons.w, WIND_SWAY[D.wind].ms * 2, 2, D.wind * 2);
}
// The slots drawn from another's value: the crown's snow, ribbons and glow
// come and go with the crown.
const WITH = { crown: ["snow", "ribbons", "glow"] };
// A slot's new picture fades in over the old one, which goes only once the
// new one is fully there (fading out after it, where the new covers less).
async function swap(run, d, key, v, ms = 500) {
  if (!d || d.dead || run.dead) return false;
  if (d.data[key] === v) return true;
  d.data[key] = v;
  const S = sprites(), fades = [], keys = d.data.kind === "stand" ? [key, ...(WITH[key] || [])] : [key];
  for (const b of DECOR.state === "shown" ? boxesOf(d) : []) {
    for (const k of keys) {
      const olds = [...b.el.querySelectorAll(`[data-slot="${k}"]`)], last = olds[olds.length - 1];
      if (!last) continue;
      last.insertAdjacentHTML("afterend", slotHtml(run, S, k, d.data));
      const nu = last.nextElementSibling;
      if (k === "ribbons") flutter(run, b.el, d.data);
      fades.push(run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-in-out", fill: "both" }).finished.catch(() => {}));
      for (const old of olds) fades.push(run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: Math.round(ms / 2), delay: ms, easing: "ease-in-out", fill: "both" }).finished.then(() => old.remove(), () => old.remove()));
    }
  }
  if (!fades.length) DECOR.redraw(d);
  await Promise.all(fades);
  return !d.dead && !run.dead;
}
// The window's decorations, made once each on cards of their own (null
// when no card is free for one). The crown's stand first, then the church,
// then the parked wagon; the shed alone on the Saturday.
const DECO = {
  shed: { id: "shed", w: HW, h: HH, need: HW * 2 + 40, room: HH * 2 + 6, slots: SHED_SLOTS },
  stand: { id: "crown", w: SW, h: SH, need: SW * 2 + 60, room: SH * 2 + 6, slots: STAND_SLOTS },
  church: { id: "church", w: KW, h: KH, need: KW * 2 + 60, room: KH * 2 + 6, slots: CHURCH_SLOTS },
  wagon: { id: "wagon", w: WW + 2, h: WH + 2, need: WW * 2 + 40, room: WH * 2 + 6, slots: ["wagon"] },
};
// wide: wider cards to try first (the stand before the wagon has come: room for its drive).
function decoOn(run, kind, data, wide = []) {
  const H = run.ed, S = sprites(), spec = DECO[kind];
  const have = H.deco[kind];
  if (have && !have.dead && firstBox(have)) return have;
  if (have && !have.dead) DECOR.retire(have);
  const cards = DECOR.forDecor(run.owner), own = ownCard(run), avoid = Object.entries(H.deco).filter(([k, d]) => k !== kind && d && !d.dead && firstBox(d)).map(([, d]) => firstBox(d).card.el);
  const sp = { w: spec.w * 2, up: spec.h * 2 };
  let c = null;
  for (const need of [...wide, spec.need, spec.w * 2 + 8]) if (!c) c = pickCard(cards, need, { room: spec.room, own, spot: sp, avoid });
  if (!c) return (H.deco[kind] = null);
  H.deco[kind] = run.decorate({
    id: spec.id, zone: "centre-top", at: 0.5, inset: 8, sink: 2, w: spec.w * 2, h: spec.h * 2, pick: onCardEl(c.el),
    grow: (b) => settleIn(run, b, { ms: 700 }), leave: fadeOut,
    data: { kind, ...data },
    draw: (box) => { box.el.innerHTML = spec.slots.map((k) => slotHtml(run, S, k, box.data)).join(""); flutter(run, box.el, box.data); },
  });
  return H.deco[kind];
}
// A decoration's state to the plan's (a soft change of what differs).
function prime(run, d, data) {
  if (!d) return true;
  const redraw = ["wind", "snow"].some((k) => k in data && d.data[k] !== data[k]);
  if (redraw) { Object.assign(d.data, { wind: data.wind, snow: data.snow }); DECOR.redraw(d); }
  return Promise.all(Object.entries(data).filter(([k]) => k !== "wind").map(([k, v]) => swap(run, d, k, v, 800)));
}
const spanOf = (b) => ({ x0: b.x, x1: b.x + b.w });
// The boxes of the window's decorations on card el (to keep figures off them).
const boxesOn = (run, el) => Object.values(run.ed.deco).filter((d) => d && !d.dead).map(firstBox).filter((b) => b && b.card.el === el).map(spanOf);

// ---- the people
// data-sf-actor of each figure
const WHO = { woman: { name: "woman" }, farmer: { name: "farmer" }, villager: { name: "villager" }, youth: { name: "youth" }, child: { name: "child" } };
const KIND = { w1: WHO.woman.name, w2: WHO.woman.name, farmer: WHO.farmer.name, va: WHO.villager.name, vb: WHO.villager.name, youth: WHO.youth.name, child: WHO.child.name };
const HAND = { kid: [7, 9], adult: [9, 10] }; // the front hand, art px from the left and the top
function person(X, kind, o = {}) {
  const { C, S, run } = X, look = o.indoor ? X.inLook : X.look, kid = kind === "youth" || kind === "child", k = look.hurry ? LOOKS.HURRY : 1;
  const sp = S[kind], a = C.actor(sp, KIND[kind], {
    speed: (o.speed || (kid ? 46 : 40)) * k, cycle: 520 / k,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: o.carry ? null : kid ? [0, -16] : [2, -12], strips: { snow: S[kind + "Snow"] }, glow: 0, mouth: kid ? [6, 8] : [8, 9] });
      if (look.glow && !o.noGlow) el.insertAdjacentHTML("afterbegin", steadyGlowHtml(kid ? 40 : 50, sp.w / 2 + 8, sp.h * 0.55, { opacity: 0.45 }));
    },
  });
  a.kid = kid;
  if (o.carry) carry(X, a, o.carry);
  return a;
}
// What a figure carries, pinned at its hands (look "carried", so propDrop takes it off).
function carry(X, a, key) {
  const sp = X.S[key], [hx, hy] = a.kid ? HAND.kid : HAND.adult;
  X.run.wear(a.el, sp, hx * 2 + 2 - Math.round(sp.w / 2), hy * 2 + 2 - Math.round(sp.h * 0.6), "carried");
  a.still = F.hold;
}
const handsFree = (a) => { if (a) { propDrop(a, "carried"); a.still = undefined; } };
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
// A figure fades in where it stands (at x on the leg, facing d) and leaves the same way.
const stepIn = (X, a, x, d, ms = 800) => routeStepIn(X, a, x, d, ms, X.L.y, F.stand);
const fadeAway = (X, a, ms = 700) => (a ? $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms)) : true);
// Spots beside the box `near` on X.L for figures w px wide, one after the
// other (each kept off the decorations and the ones before): → [{ x, d }]
// (d: the facing, towards the thing), null where none fits.
function spots(X, near, list, d0) {
  const taken = [...X.boxes];
  return list.map((w) => {
    const x = freeSpot(X.L, taken, near, d0, w);
    if (x == null) return null;
    taken.push({ x0: x - w / 2, x1: x + w / 2 });
    return { x, d: x < (near.x0 + near.x1) / 2 ? 1 : -1 };
  });
}

// ---- the beats (X: the run, the plan, the decorations, the leg on the card)
const W = (X, k) => X.S[k].w;
// No free stretch beside the thing on its card: the beat's figures walk
// along the bottom of the screen instead (after the scene).
const noRoom = (X) => { X.out.noroom = true; return true; };
const BEATS = {
  // the small hours of the Saturday: the last sheaf brought and leaned with the others
  // (three stand there; she leans the barley in as the fourth, and it is seen standing with them)
  sheaf: async (X) => {
    const { run } = X, bring = X.P.sheaves === SHEAVES_THREE, bay = bayX(X, 1), w1 = person(X, "w1", { indoor: true, ...(bring ? { carry: "barley" } : {}) });
    await stepIn(X, w1, bay, 1);
    await hold(X, w1, F.reach, 900, 1);
    if (bring) {
      const held = w1.el.querySelector('img[data-look="carried"]');
      if (held) run.fx(held, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
      mark(X.D, marked(X.D.st, "sheaf"));
      if (!(await swap(run, X.d, "sheaves", 0, 700))) return false;
      handsFree(w1);
    }
    await hold(X, w1, F.look, 1600, -1);
    nod(X.run, w1);
    await $(X.C.wait(1500));
    return fadeAway(X, w1);
  },
  // binding: the second woman hands the ears, the first binds them on from the ring up
  bind: async (X) => {
    const { P, run, d, C } = X, w1 = person(X, "w1", { indoor: true }), w2 = person(X, "w2", { indoor: true });
    await Promise.all([stepIn(X, w1, bayX(X, 0), 1), C.wait(400).then((ok) => ok && stepIn(X, w2, bayX(X, 1), -1))]);
    if (P.youth) await youthBrings(X, "armful");
    const a = P.arches;
    for (let p = (P.part | 0) + 1; p <= 4; p++) {
      await hold(X, w2, F.reach, 500, -1);
      await $(C.toss(X.S.ears, 0, { x: w2.x + 6, y: w2.y - 20 }, { x: w1.x + 10, y: w1.y - 22 }, 14, 600));
      C.pose(w2, F.stand, -1);
      await hold(X, w1, F.reach, 500, 1);
      mark(X.D, marked(X.D.st, "bind", { arches: a, part: p })); // this step seen; the fourth finishes the arch
      if (!(await swap(run, d, "frame", p < 4 ? stageOf(a, p) : stageOf(a + 1), 450))) return false;
      if (p === 2 && !(await swap(run, d, "sheaves", Math.min(4, a + 1), 600))) return false;
      C.pose(w1, F.stand, 1);
      await $(C.wait(500));
    }
    nod(run, w1); nod(run, w2);
    await $(C.wait(1200));
    return Promise.all([fadeAway(X, w2), C.wait(300).then((ok) => ok && fadeAway(X, w1))]);
  },
  // the hour's arches done: the ears pressed tight, the stalk ends trimmed
  trim: async (X) => {
    const { C, run } = X, w1 = person(X, "w1", { indoor: true }), w2 = person(X, "w2", { indoor: true });
    await Promise.all([stepIn(X, w1, bayX(X, 0), 1), C.wait(400).then((ok) => ok && stepIn(X, w2, bayX(X, 1), -1))]);
    if (X.P.youth) await youthBrings(X, "armful");
    for (let i = 0; i < 3; i++) {
      await hold(X, w1, F.reach, 700, 1);
      const p = X.at(18 + i * 3, 24);
      puff(run, p.x, p.y, { n: 3, spread: 6, colour: "#eadb9e" });
      C.pose(w1, F.stand, 1);
      await $(C.wait(500));
    }
    await hold(X, w2, F.look, 1400, -1);
    return Promise.all([fadeAway(X, w2), C.wait(300).then((ok) => ok && fadeAway(X, w1))]);
  },
  // the afternoon, all four arches bound: the youth brings the flowers
  flowers: async (X) => {
    const { C } = X, w1 = person(X, "w1", { indoor: true });
    await stepIn(X, w1, bayX(X, 0), 1);
    await youthBrings(X, "flowers", w1);
    await hold(X, w1, F.look, 1500, 1);
    return fadeAway(X, w1);
  },
  // dusk: the flowers at the joints, then the ribbons tied
  tie: async (X) => {
    const { C, run, d } = X, w1 = person(X, "w1", { indoor: true }), w2 = person(X, "w2", { indoor: true });
    await Promise.all([stepIn(X, w1, bayX(X, 0), 1), C.wait(400).then((ok) => ok && stepIn(X, w2, bayX(X, 1), -1))]);
    await hold(X, w1, F.reach, 900, 1);
    if (!(await swap(run, d, "frame", 17, 700))) return false;
    C.pose(w1, F.stand, 1);
    await hold(X, w2, F.reach, 1100, -1);
    if (!(await swap(run, d, "frame", 18, 900))) return false;
    mark(X.D, marked(X.D.st, "tie")); // the ribbons fully on: seen
    C.pose(w2, F.stand, -1);
    await $(C.hold([[w1, F.look, 1], [w2, F.look, -1]], 1800));
    nod(run, w1); nod(run, w2);
    await $(C.wait(1000));
    return Promise.all([fadeAway(X, w2), C.wait(300).then((ok) => ok && fadeAway(X, w1))]);
  },
  // dusk, already finished: the two look at it
  admire: async (X) => {
    const { C } = X, w1 = person(X, "w1", { indoor: true }), w2 = person(X, "w2", { indoor: true });
    await Promise.all([stepIn(X, w1, bayX(X, 0), 1), C.wait(400).then((ok) => ok && stepIn(X, w2, bayX(X, 1), -1))]);
    await $(C.hold([[w1, F.look, 1], [w2, F.look, -1]], 2600));
    nod(X.run, w1);
    await $(C.wait(1500));
    return Promise.all([fadeAway(X, w2), C.wait(300).then((ok) => ok && fadeAway(X, w1))]);
  },
  // the evening: the loose ears gathered into a basket
  gather: async (X) => {
    const { C, run } = X, w2 = person(X, "w2", { indoor: true });
    await stepIn(X, w2, bayX(X, 1), -1);
    for (let i = 0; i < 3; i++) { await hold(X, w2, F.hold, 700, i % 2 ? 1 : -1); const p = X.at(40 + i * 2, 31); puff(run, p.x, p.y, { n: 2, spread: 4, colour: "#d6a53a" }); }
    carry(X, w2, "earBasket");
    await hold(X, w2, F.look, 1800, -1);
    await $(C.wait(1000));
    return fadeAway(X, w2);
  },

  // Sunday before dawn: the farmer looks the wagon over by a steady lantern
  check: async (X) => {
    const { C } = X, s = spots(X, X.near, [W(X, "farmer")], X.side)[0];
    if (!s) return noRoom(X);
    const f = person(X, "farmer", { noGlow: true });
    f.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(56, f.w / 2 + 10 * s.d, f.h * 0.55, { opacity: 0.5 }));
    X.run.wear(f.el, X.S.lantern, f.w / 2 + 8 - 3, 18, "lantern");
    await stepIn(X, f, s.x, s.d);
    await hold(X, f, F.look, 1800, s.d);
    await hold(X, f, F.reach, 1200, s.d);
    nod(X.run, f);
    await $(C.wait(1500));
    return fadeAway(X, f);
  },
  // dawn: the garland hung along the bed, a ribbon straightened
  deck: async (X) => {
    const { C, run } = X, [s1, s2] = spots(X, X.near, [W(X, "farmer"), W(X, "w1")], X.side);
    if (!s1) return noRoom(X);
    const f = s1 && person(X, "farmer"), w = s2 && person(X, "w1");
    await Promise.all([f && stepIn(X, f, s1.x, s1.d), w && C.wait(500).then((ok) => ok && stepIn(X, w, s2.x, s2.d))]);
    if (f) await hold(X, f, F.reach, 1000, s1.d);
    mark(X.D, marked(X.D.st, "deck"));
    await swap(run, X.d, "wagon", X.P.tarp ? WF.tarpStand : WF.stand, 900); // the garland hung, under the tarpaulin's edge in rain
    if (f) C.pose(f, F.stand, s1.d);
    if (w) { await hold(X, w, F.reach, 1000, s2.d); C.pose(w, F.look, s2.d); }
    await $(C.wait(1800));
    return Promise.all([fadeAway(X, w), C.wait(300).then((ok) => ok && fadeAway(X, f))]);
  },
  ribbon: async (X) => {
    const { C } = X, s = spots(X, X.near, [W(X, "w1")], X.side)[0];
    if (!s) return noRoom(X);
    const w = person(X, "w1");
    await stepIn(X, w, s.x, s.d);
    await hold(X, w, F.reach, 1300, s.d);
    await hold(X, w, F.look, 1800, s.d);
    nod(X.run, w);
    await $(C.wait(1200));
    return fadeAway(X, w);
  },
  // the morning: the wagon brings the crown to its stand
  bring: (X) => procession(X),
  // the morning, the crown on its stand: baskets carried into the church
  carry: (X) => gifts(X),
  admireDay: async (X) => {
    const { C } = X, [s1, s2] = spots(X, X.near, [W(X, "va"), W(X, "vb")], X.side);
    if (!s1) return noRoom(X);
    const a = s1 && person(X, "va"), b = s2 && person(X, "vb");
    await Promise.all([a && stepIn(X, a, s1.x, s1.d), b && C.wait(600).then((ok) => ok && stepIn(X, b, s2.x, s2.d))]);
    await $(C.hold([a && [a, F.look, s1.d], b && [b, F.look, s2.d]].filter(Boolean), 2600));
    if (a) nod(X.run, a);
    await $(C.wait(1200));
    return Promise.all([fadeAway(X, b), C.wait(300).then((ok) => ok && fadeAway(X, a))]);
  },
  // the afternoon: a parent and child come to see it, the child points up at the ribbons
  visit: async (X) => {
    const { C, run } = X, [s1, s2] = spots(X, X.near, [W(X, "va"), W(X, "child")], X.side);
    if (!s1) return noRoom(X);
    const pa = s1 && person(X, "va"), k = s2 && person(X, "child");
    await Promise.all([pa && stepIn(X, pa, s1.x, s1.d), k && C.wait(600).then((ok) => ok && stepIn(X, k, s2.x, s2.d))]);
    if (k) await hold(X, k, 7, 1600, s2.d);
    if (pa) await hold(X, pa, F.look, 1400, s1.d);
    if (X.wx.cold && pa) await hold(X, pa, [F.hold, F.stand], 1200, s1.d); // hands rubbed in the cold
    if (k) { C.pose(k, F.look, s2.d); nod(run, k); }
    await $(C.wait(1800));
    return Promise.all([fadeAway(X, k), C.wait(300).then((ok) => ok && fadeAway(X, pa))]);
  },
  // the afternoon in turn: the farmer leads the cow up on its short rope; it nods its wreathed head
  cow: async (X) => {
    const { C, run } = X, cw = W(X, "cow"), fw = W(X, "farmer"), gap = cw / 2 + fw / 2 - 10, pair = cw + fw - 8;
    const lo = Math.min(X.L.x0, X.L.x1), hi = Math.max(X.L.x0, X.L.x1);
    // a stop beside the crown on either side, walked to from that side's end
    // of the card, the farmer a rope's length ahead; the way in must be clear
    const ways = [1, -1].map((side) => spots(X, X.near, [pair + 16], side)[0]).filter(Boolean).map((s0) => {
      const d = s0.d, cowX = s0.x + d * 8 - (d * fw) / 2 + d * 4, farmerX = cowX + d * gap, cow0 = d > 0 ? lo + cw / 2 : hi - cw / 2;
      const a = d > 0 ? cow0 - cw / 2 : farmerX - fw / 2, b = d > 0 ? farmerX + fw / 2 : cow0 + cw / 2; // all the pair covers on the way
      const clear = X.boxes.every((q) => q.x1 + 4 <= a || q.x0 - 4 >= b);
      return { d, cowX, farmerX, cow0, far0: cow0 + d * gap, way: (cowX - cow0) * d, clear };
    }).filter((w) => w.clear && w.way >= 66).sort((p, q) => q.way - p.way);
    if (!ways.length) return noRoom(X); // too short a way in: the pair walks along the bottom of the screen
    const { d, cowX, farmerX, cow0, far0 } = ways[0];
    const cowA = C.actor(X.S.cow, "cow", { speed: 22, cycle: 900, n: 4, dress: (el) => LOOKS.dress(run, el, X.look, { strips: { snow: X.S.cowSnow }, glow: 0, sweat: false }) });
    const f = person(X, "farmer", { speed: 22 });
    // they come on together at the card's end and walk in at the cow's pace
    C.place(cowA, cow0, X.L.y, d); C.place(f, far0, X.L.y, d);
    await Promise.all([C.move(cowA.el, [{ ...C.at(cowA, cow0, X.L.y), opacity: 0 }, { ...C.at(cowA, cow0, X.L.y), opacity: 1 }], 600), C.move(f.el, [{ ...C.at(f, far0, X.L.y), opacity: 0 }, { ...C.at(f, far0, X.L.y), opacity: 1 }], 600)]);
    await Promise.all([C.walk(cowA, X.L, cowX), C.walk(f, X.L, farmerX)]);
    C.pose(cowA, 6, d); C.pose(f, F.stand, -d);
    await $(C.wait(800));
    await hold(X, cowA, 7, 1200, d);
    C.pose(cowA, 6, d);
    await hold(X, f, F.look, 1400, d);
    await $(C.wait(1200));
    return Promise.all([fadeAway(X, f), fadeAway(X, cowA)]);
  },
  // dusk: a ribbon smoothed
  smooth: async (X) => {
    const { C } = X, s = spots(X, X.near, [W(X, "w1")], X.side)[0];
    if (!s) return noRoom(X);
    const w = person(X, "w1");
    await stepIn(X, w, s.x, s.d);
    await hold(X, w, F.reach, 1300, s.d);
    await hold(X, w, F.look, 1600, s.d);
    await $(C.wait(1200));
    return fadeAway(X, w);
  },
  // the evening: a villager on the way home stops under the crown and looks up
  home: async (X) => {
    const { C } = X, s = spots(X, X.near, [W(X, "vb")], X.side)[0];
    if (!s) return noRoom(X);
    const v = person(X, "vb");
    await stepIn(X, v, s.x, s.d);
    await hold(X, v, F.look, 2400, s.d);
    nod(X.run, v);
    await $(C.wait(1500));
    return fadeAway(X, v);
  },
};
// The two bays of the shed: 0 left of the table, 1 between the table and the sheaves.
const bayX = (X, i) => X.box.x + (i ? 42.5 : 7.5) * 2;
// The youth brings an armful (or the flowers) to the shed from its free side
// and hands it over, then goes.
async function youthBrings(X, key, to) {
  const { C } = X, s = spots(X, X.near, [W(X, "youth")], X.side)[0];
  if (!s) return true;
  const y = person(X, "youth", { carry: key });
  await stepIn(X, y, s.x, s.d);
  await hold(X, y, F.hold, 900, s.d);
  handsFree(y);
  if (to) await hold(X, to, F.reach, 700, 1);
  await $(C.wait(600));
  return fadeAway(X, y);
}
// The wagon rolls on at the end of the stand's card (fading in as it comes
// onto the card), drives along it and stops short of the stand (never over
// it); the crown is lifted across to the villager waiting on the stand's
// other side and settles on the stand; the wagon fades out. With too short a
// drive on that card it goes by along the bottom of the screen instead, and
// the crown is set up on the stand as it passes.
const DRIVE = { min: 90, ms: 3500, speed: 26 };
async function procession(X) {
  const { C, run, S, d: stand, L } = X, b = X.box, wagonW = S.wagon.w, c = L.c;
  const cl = c ? c.l : Math.min(L.x0, L.x1), cr = c ? c.r : Math.max(L.x0, L.x1), lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  const from = b.x - cl >= cr - (b.x + b.w) ? -1 : 1, d = -from; // it drives towards the stand
  const v = C.actor(S.wagon, "wagon", { n: 2, cycle: 640, speed: DRIVE.speed, dress: (el) => LOOKS.dress(run, el, X.look, { strips: { snow: S.wagonSnow }, glow: 0, sweat: false }) });
  const tarp = X.P.tarp, F0 = tarp ? WF.tarp : WF.roll, F1 = tarp ? WF.folded : WF.empty; // driven, with the crown and after it
  const helperSide = from < 0 ? b.x + b.w + 4 + W(X, "va") / 2 : b.x - 4 - W(X, "va") / 2;
  const helperOk = helperSide - W(X, "va") / 2 >= lo && helperSide + W(X, "va") / 2 <= hi;
  const w2 = helperOk ? person(X, "va") : null;
  if (w2) await stepIn(X, w2, helperSide, from);
  const set = async (ms) => {
    mark(X.D, marked(X.D.st, "bring")); // the crown is on its stand: seen
    const ok = await swap(run, stand, "crown", 1, ms); // the snow, the ribbons and the glow come with it
    if (w2) C.pose(w2, F.look, from);
    return ok;
  };
  // the drive: from the card's end, part of the wagon past it while it fades in, to the stop
  const enter = Math.round(wagonW * 0.4), x0 = from < 0 ? cl - enter + wagonW / 2 : cr + enter - wagonW / 2, x1 = from < 0 ? b.x - 6 - wagonW / 2 : b.x + b.w + 6 + wagonW / 2;
  const way = (x1 - x0) * d;
  if (way >= DRIVE.min) {
    const ms = Math.max(DRIVE.ms, (way / DRIVE.speed) * 1000);
    C.place(v, x0, L.y, d); C.cycle(v, F0, 2, 640, d);
    await $(C.move(v.el, [{ ...C.at(v, x0, L.y), opacity: 0 }, { ...C.at(v, x0 + d * enter, L.y), opacity: 1, offset: enter / way }, { ...C.at(v, x1, L.y), opacity: 1 }], ms));
    v.x = x1;
    C.pose(v, F0, d); // stopped, the farmer still at the wheel
    await $(C.wait(800));
    C.pose(v, F1, d);
    if (w2) C.pose(w2, F.reach, from);
    // the flying crown stays where it lands until the stand's crown is fully there
    const flown = await C.toss(S.crown, 0, { x: x1 - d * 16, y: L.y - 10 }, { x: b.x + (CROWN_AT[0] + CW / 2) * 2 + 1, y: b.y + (CROWN_AT[1] + CH) * 2 + 2 }, 26, 900, { keep: true });
    await $(flown);
    const ok = await set(300);
    flown.remove();
    await $(ok);
  } else {
    // along the bottom of the screen, under the tarpaulin in rain; once the
    // crown is on its stand the wagon rolls on empty
    const dir = from > 0 ? -1 : 1, go = C.stroll(v, dir, 9000);
    C.cycle(v, F0, 2, 640, dir);
    await Promise.all([go, C.wait(5000).then(async (ok) => {
      if (!ok) return false;
      C.cycle(v, F1, 2, 640, dir);
      if (w2) C.pose(w2, F.reach, from);
      return set(900);
    })]);
  }
  await $(C.wait(1800));
  await Promise.all([fadeAway(X, v, 900), w2 && C.wait(400).then((ok) => ok && fadeAway(X, w2))]);
  return true;
}
// Two villagers carry baskets into the church: each in turn steps from
// beside it into the doorway (fading there) and comes back out empty-handed.
async function gifts(X) {
  const { C, run, S } = X, ch = X.church, cb = ch && firstBox(ch);
  if (!cb || !X.cL) return BEATS.admireDay(X);
  const XL = { ...X, L: X.cL, boxes: boxesOn(run, cb.card.el) }, near = spanOf(cb), door = cb.x + (DOOR.x0 + DOOR.x1 + 1);
  const loads = X.P.heap < 2 ? ["apples", "pumpkin"] : ["loaves", "armful"];
  const kinds = ["va", "vb"], sp = spots(XL, near, kinds.map((k) => W(X, k)), X.side);
  const people = kinds.map((k, i) => sp[i] && person({ ...XL }, k, { carry: loads[i] }));
  if (!people.some(Boolean)) return noRoom(X);
  await Promise.all(people.map((a, i) => a && C.wait(i * 700).then((ok) => ok && stepIn(XL, a, sp[i].x, sp[i].d))));
  for (let i = 0; i < 2; i++) {
    const a = people[i];
    if (!a) continue;
    const x = a.x, edge = sp[i].d > 0 ? cb.x - a.w / 2 + 6 : cb.x + cb.w + a.w / 2 - 6;
    if (Math.abs(edge - x) > 3) await $(C.walk(a, XL.L, edge));
    // into the doorway, fading
    C.pose(a, -1, sp[i].d);
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, door, a.y), opacity: 0 }], 900));
    a.x = door;
    mark(X.D, marked(X.D.st, "carry", { heap: X.P.heap + i })); // this basket set in: seen
    if (!(await swap(run, ch, "heap", Math.min(4, X.P.heap + i + 1), 700))) return false;
    await $(C.wait(700));
    handsFree(a);
    await $(C.move(a.el, [{ ...C.at(a, door, a.y), opacity: 0 }, { ...C.at(a, edge, a.y), opacity: 1 }], 900));
    a.x = edge;
    C.pose(a, F.look, sp[i].d);
    await $(C.wait(900));
    await fadeAway(X, a); // out of the way before the next one comes to the door
  }
  return $(C.wait(1200));
}

// ---- without cards: along the bottom of the screen, one after another
const STROLLS = {
  sheaf: [["w1", "barley"]], bind: [["youth", "armful"]], trim: [["youth", "armful"]], flowers: [["youth", "flowers"]], tie: [["youth", "flowers"]], admire: [["w1"], ["w2"]], gather: [["w2", "earBasket"]],
  check: [["farmer", "lantern"]], deck: [["farmer"], ["w1"]], ribbon: [["w1"]], bring: [["wagon"]], carry: [["va", "apples"], ["vb", "loaves"]], admireDay: [["va"], ["vb"]],
  visit: [["va", "apples"], ["child"]], cow: [["farmer"], ["cow"]], smooth: [["w1"]], home: [["vb"]],
};
function stroll(X) {
  const { run, side, P } = X;
  return castPass(run, { side, legs: null }, async (C) => {
    const X1 = { ...X, C, L: { y: innerHeight - 2 } };
    const list = STROLLS[P.beat] || [["va"]];
    if (list.some(([k]) => k === "cow")) return pairStroll(X, C, side, 20000);
    const walk = (who, i) => {
      let a;
      if (who[0] === "wagon") a = C.actor(X.S.wagon, "wagon", { n: 2, cycle: 640 });
      else a = person(X1, who[0], who[1] && who[1] !== "lantern" ? { carry: who[1] } : {});
      if (who[0] === "wagon" && P.tarp) a.carry = WF.tarp;
      if (who[1] === "lantern") { a.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(56, a.w / 2 + 10, a.h * 0.55, { opacity: 0.5 })); run.wear(a.el, X.S.lantern, a.w / 2 + 5, 18, "lantern"); }
      return C.wait(i * 3200).then((ok) => ok && C.stroll(a, side, who[0] === "wagon" ? 14000 : 13000));
    };
    return Promise.all(list.map(walk));
  });
}

// The farmer leading the cow along the bottom of the screen: one start, one
// pace, the farmer a rope's length ahead (as on the cards).
function pairStroll(X, C, d, ms) {
  const { run, S, look } = X;
  const cow = C.actor(S.cow, "cow", { n: 4, cycle: 900, dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.cowSnow }, glow: 0, sweat: false }) });
  const f = person({ ...X, C, L: { y: innerHeight - 2 } }, "farmer");
  const cw = cow.w, fw = f.w, wide = cw + fw - 10; // the pair, the rope's 10 px overlap
  // each one's left edge inside the pair: the cow behind, the farmer ahead
  const off = new Map(d > 0 ? [[cow, 0], [f, cw - 10]] : [[f, 0], [cow, fw - 10]]);
  const at = (a, u) => ({ transform: `translate(calc(${u * 100}vw + ${Math.round(off.get(a) - (1 - u) * wide)}px),calc(100vh - ${a.h}px))` });
  return Promise.all([cow, f].map((a) => { C.pose(a, -1, d); return C.move(a.el, d > 0 ? [at(a, 0), at(a, 1)] : [at(a, 1), at(a, 0)], ms); }));
}

// ---- one sequence
async function erntedank(run, ctx) {
  const S = sprites(), H = run.ed || (run.ed = { seq: 0, deco: {} }), D = diaryOf(run, "edDate");
  const seq = H.seq++, side = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st, seq), wx = weatherOf(ctx), look = LOOKS.of(ctx), inLook = LOOKS.of(ctx, { indoor: true });
  const X0 = { run, S, ctx, P, D, seq, side, look, inLook, wx, out: {} };
  // the decorations of this scene
  let main = null, church = null;
  const lead = ctx.part === "lead";
  for (const k of Object.keys(H.deco)) {
    const keep = lead ? ["shed"] : P.scene === "wagon" ? ["wagon"] : ["stand", "church"];
    if (!keep.includes(k) && H.deco[k] && !H.deco[k].dead) { DECOR.retire(H.deco[k]); H.deco[k] = null; }
  }
  if (lead) {
    const frame = P.ribbons ? 18 : P.flowers ? 17 : stageOf(P.arches, P.part | 0);
    main = decoOn(run, "shed", { shed: wx.snow ? 1 : 0, frame, sheaves: P.sheaves, lamp: wx.lit && ctx.phase === "night" ? 1 : 0 });
    if (main) await prime(run, main, { shed: wx.snow ? 1 : 0, frame, sheaves: P.sheaves, lamp: ctx.phase === "night" ? 1 : 0 });
  } else if (P.scene === "wagon") {
    const f = P.tarp ? (P.garland ? WF.tarpStand : WF.tarpBare) : P.garland ? WF.stand : WF.bare; // parked: the seat empty
    main = decoOn(run, "wagon", { wagon: f, snow: wx.snow });
    if (main) await prime(run, main, { wagon: f, snow: wx.snow });
  } else {
    const st = { stand: wx.wet ? 1 : 0, crown: P.arrived ? 1 : 0, snow: wx.snow ? 1 : 0, ribbons: 1, glow: wx.lit ? 1 : 0, wind: wx.wind };
    main = decoOn(run, "stand", st, P.arrived ? [] : [Math.round(2 * (100 + S.wagon.w) + SW * 2), 300]);
    if (main) await prime(run, main, st);
    const cs = { church: P.shut ? 2 : wx.lit ? 1 : 0, heap: P.shut ? 0 : P.heap, snow: wx.snow ? 1 : 0 };
    church = decoOn(run, "church", cs);
    if (church) await prime(run, church, cs);
  }
  const box = main && firstBox(main);
  const r = box && propLeg(run, main, 48);
  if (!r || !r.box) { await stroll(X0); return run.sleep(1200); }
  const cb = church && firstBox(church), cr = cb && propLeg(run, church, 48);
  await castPass(run, { side, legs: [r.leg], stand: F.stand, speed: 40, cycle: 520 }, async (C) => {
    const L = r.leg;
    stretchLeg(L, L.c.l, L.c.r, 8);
    const cL = cr && cr.box ? stretchLeg({ ...cr.leg }, cr.leg.c.l, cr.leg.c.r, 8) : null;
    const X = { ...X0, C, L, d: main, box, near: spanOf(box), boxes: boxesOn(run, box.card.el), church, cL, at: (ax, ay) => ({ x: box.x + ax * 2, y: box.y + ay * 2 }) };
    const beat = P.beat === "admire" && !lead ? "admireDay" : P.beat;
    await BEATS[beat](X);
  });
  if (X0.out.noroom && !run.dead) await stroll(X0);
  return run.sleep(1500);
}

defineSeason({
  id: "erntedank-de",
  name: "Erntedank",
  since: "0.3.3",
  aka: ["Erntedankfest", "Erntekrone"],
  cultures: ["germany"],
  region: "nationwide",
  date: DATE.nthWeekday(10, 0, 1),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: erntedank,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a villager", select: '[data-sf-actor="villager"]' },
    decor: { name: "the harvest crown", id: "crown", min: 1 },
  },
  internals: {
    ART, ED_PAL, PEOPLE, COW, WAGON, WF, F, ARCHES, SHEAVES_THREE, DRIVE, FRAME_STAGES, HEAP, RIBBONS, CW, CH, SW, SH, HW, HH, KW, KH, DOOR, SHEAF_X, FRAME_AT, CROWN_AT, BEATS, STROLLS, DECO,
    sprites, plan, marked, weatherOf, freeSpot, crownRows, ribbons, archPts, inRing, churchRows, heapRows, standRows, shedRows, sheaves, wagon, cow, stageOf, outline,
  },
});
} // end of the show's own code
}
