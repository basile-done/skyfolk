// Skyfolk 0.3.5, show file "epiphanie-fr": built from src/seasons/epiphanie-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "epiphanie-fr";
export const helpers = ["diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, PAL, STOP, blank, blankFirst, breath, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, fadeFrame, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, lazyArt, line, mirror, nod, onCardEl, out, ownCard, pen, propLive, puff, px, safe, setFrame, shown, steadyGlowHtml, wearFrame, windOf } = K;
{ // the show's own code
// epiphanie-fr: Épiphanie in France, the Sunday after 1 January (the galette des rois: the youngest under the table, the bean, a gold paper crown)
//
// One table scene and one shop front, each a strip along the top of a card.
// Small hours: the baker sets a second cake in her window. Dawn: the father
// is handed the cake's parcel at the shop door. Morning: a chin on the
// table's edge and a finger near the cake. Afternoon: the cake is cut, the
// youngest calls the slices from under the table, the bean, the crown. Dusk:
// the child on the chair, the family bowing. Night: asleep, a shawl. Without
// a wide card a grown-up with the parcel and the child walk along the bottom.
// No kings, no crib, no glass or bottle, no umbrella.

// ---- art
const EP_PAL = {
  ...PAL,
  H: "#6b4226", S: "#f0c29a", J: "#3f6fb0", A: "#335a90", T: "#3d4355", // hair, skin, torso, sleeve, legs
  Q: "#e7b93f", // the jumper's second stripe
  F: "#f4f1ea", E: "#cbc4b4", M: "#8d97a3", N: "#5f6873", // white, its shade, metal
  C: "#f2c230", c: "#b98712", // the crown's gold paper
  G: "#d99a3d", g: "#f3c96a", h: "#8a5524", // puff pastry: side, top, scoring and crust
  R: "#c0392b", V: "#3f9b57", O: "#e8852a", // candied fruit
  B: "#6e4a2e", q: "#9a6a42", // wood, bean is h
  U: "#2f5fc0", P: "#efe2c6", p: "#d4c09a", L: "#ffe3a0", l: "#f7c96e", // blue rim, shop wall, its shade, lit pane
  W: "#a4473c", w: "#f4f1ea", // the shawl, off-white
  I: "#7aa7c9", // frost
};
// An adult, 18 × 30, facing right; a hand is 2 × 2 at [column, row].
function epAdult(o) {
  const g = grid(18, 30), [P, H] = pen(g);
  const sit = o.sit ? 4 : 0, bow = o.bow || 0, hx = Math.round(bow * 3) + (o.head || 0), hy = Math.round(bow * 3) + sit + (o.dip || 0);
  if (o.sit) {
    for (const y of [23, 24, 25]) H(6, 14, y, "T");
    for (let y = 26; y <= 29; y++) H(13, 15, y, "T");
    H(13, 16, 29, "k");
  } else {
    const legs = o.walk === 1 ? [[7, 4], [10, 13]] : o.walk === 2 ? [[7, 9], [10, 8]] : [[6, 6], [10, 10]];
    for (const [a, b] of legs) { for (let d = 0; d < 3; d++) line(g, a + d, 20, b + d, 28, "T"); H(b, b + 3, 29, "k"); }
    if (o.skirt) for (let y = 20; y <= 24; y++) H(5 - (y > 22 ? 1 : 0), 12 + (y > 22 ? 1 : 0), y, "A");
  }
  const lean = (y) => (bow ? Math.round(((19 + sit - y) / 10) * 3 * bow) : 0);
  // short: the elbow out, a short coloured sleeve on the upper arm, the rest bare
  const arm = (sx, [x, y], elbow) => {
    const s = sx + lean(12 + sit), t = 12 + sit, side = sx < 9 ? -1 : 1;
    const [ex, ey] = elbow || (o.up ? [s + (o.sit ? 5 : 4) * side, t + (o.sit ? -6 : 2)] : o.short && y > t + 1 && !bow ? [s + 3 * side, t + 2] : [Math.round((s + x) / 2), Math.round((t + y) / 2)]);
    const cx = o.short ? Math.round(s + (ex - s) * 0.7) : ex, cy = o.short ? Math.round(t + (ey - t) * 0.7) : ey, rest = o.short ? "S" : "A";
    for (const d of [0, 1]) { line(g, s, t + d, cx, cy + d, "A"); line(g, cx, cy + d, ex, ey + d, rest); line(g, ex, ey + d, x, y + d, rest); }
  };
  const fist = ([x, y]) => { for (const d of [0, 1]) H(x, x + 1, y + d, "S"); };
  const L = o.l || [3, 18 + sit], Rr = o.r || [13, 18 + sit];
  arm(5, L);
  for (let y = 10 + sit; y <= 19 + sit; y++) H(5 + lean(y), 12 + lean(y), y, "J");
  if (o.apron) for (let y = 13; y <= 24; y++) H(y < 15 ? 8 : 7, y < 15 ? 11 : 12, y, "F");
  if (o.coat) { for (let y = 20; y <= 23; y++) H(5, 12, y, "J"); H(9, 9, 11, "A"); for (let y = 12; y <= 22; y += 3) P(10 + lean(y), y, "k"); }
  if (o.scarf) { H(6 + lean(10), 12 + lean(10), 10 + sit, "R"); H(6, 7, 11 + sit, "R"); }
  // head
  for (let y = 3; y <= 9; y++) H(6 + hx, 11 + hx, y + hy, "S");
  H(5 + hx, 5 + hx, 4 + hy, "S"); H(12 + hx, 12 + hx, 6 + hy, "S");
  H(6 + hx, 11 + hx, 2 + hy, "H"); H(5 + hx, 11 + hx, 3 + hy, "H");
  for (let y = 4; y <= 6; y++) H(5 + hx, 6 + hx, y + hy, "H");
  if (o.long) for (let y = 4; y <= 12; y++) H(4 + hx, 5 + hx, y + hy, "H");
  if (o.bun) { H(4 + hx, 7 + hx, 0 + hy, "H"); H(3 + hx, 7 + hx, 1 + hy, "H"); H(4 + hx, 7 + hx, 2 + hy, "H"); }
  P(9 + hx, 5 + hy, "k"); P(11 + hx, 5 + hy, "k"); H(9 + hx, 10 + hx, 8 + hy, o.smile ? "R" : "d");
  if (o.smile) { P(8 + hx, 7 + hy, "R"); P(11 + hx, 7 + hy, "R"); }
  if (o.cap) { H(6 + hx, 11 + hx, 1 + hy, o.cap); H(5 + hx, 11 + hx, 2 + hy, o.cap); H(5 + hx, 13 + hx, 3 + hy, o.cap); }
  if (o.hood) {
    H(6 + hx, 12 + hx, 1 + hy, "J"); H(4 + hx, 13 + hx, 2 + hy, "J");
    for (let y = 3; y <= 9; y++) { H(4 + hx, 6 + hx, y + hy, "J"); P(13 + hx, y + hy, y < 8 ? "J" : "."); }
    H(5 + hx, 11 + hx, 10 + hy, "J");
  }
  if (o.snow) { H(6 + hx, 11 + hx, 0 + hy, "n"); H(5 + hx, 9 + hx, 1 + hy, "n"); H(4, 6, 11, "n"); H(11, 13, 11, "n"); P(5, 10, "n"); P(12, 10, "n"); }
  arm(12, Rr, o.elbow);
  fist(L); fist(Rr);
  return out(g);
}
// frames: 0-3 walk (A, stand, B, stand), 4-7 the same with both hands forward,
// 8 reach, 9 raise, 10-11 clap, 12 bow, 13 heart, 14 heart bow, 15 eat, 16-17
// head left/right, 18 fan, 19 hands on the table, 20 low, 21-23 carrying bent
// over (A, stand, B), 24 sit, 25 sit eat, 26-27 sit clap, 28 sit heart bow, 29
// sit reach, 30-31 nod (upright, bent), 32 smile, 33-34 cut (also: the server
// held high), 35 server half down, 36-37 a slice set down (flipped, not), 38 eat
// lower, 39 sit eat lower, 40 sit set down, 41-44 walk with the server held high
const EF = { stand: 1, carry: 6, reach: 8, raise: 9, clap: 10, bow: 12, heart: 13, heartBow: 14, eat: 15, headL: 16, headR: 17, fan: 18, rest: 19, low: 20, bent: 22, sit: 24, sitEat: 25, sitClap: 26, sitBow: 28, sitReach: 29, nod: 30, nodBent: 31, smile: 32, cut: 33, cutLow: 34, serveMid: 35, downL: 36, downR: 37, eatLow: 38, sitEatLow: 39, sitDown: 40, serveWalk: 41, fanHeadL: 45, fanHeadR: 46, fanSmile: 47, high: 49, highWalk: 48 };
const CARRY_H = { l: [10, 14], r: [15, 14] };
const BENT_H = { bow: 1, l: [10, 17], r: [15, 17] };
const HIGH_H = { l: [10, 12], r: [15, 12] };
const REST_H = { l: [3, 15], r: [13, 15] };
const EP_POSES = [
  { walk: 1 }, {}, { walk: 2 }, {},
  { ...CARRY_H, walk: 1 }, CARRY_H, { ...CARRY_H, walk: 2 }, CARRY_H,
  { r: [16, 15] }, { r: [15, 1] },
  { l: [4, 11], r: [14, 11] }, { l: [8, 11], r: [10, 11] },
  { bow: 1, l: [8, 14], r: [15, 14] }, { r: [7, 13] }, { bow: 1, r: [11, 15], l: [7, 14] },
  { r: [15, 11], elbow: [14, 15] }, { ...REST_H, head: -2 }, { ...REST_H, head: 2 }, { r: [13, 9] }, REST_H, { l: [12, 19], r: [15, 19] },
  { ...BENT_H, walk: 1 }, BENT_H, { ...BENT_H, walk: 2 },
  { sit: true, l: [6, 21], r: [13, 20] }, { sit: true, l: [6, 21], r: [14, 14], elbow: [15, 16] },
  { sit: true, l: [13, 13], r: [16, 7], elbow: [16, 13] }, { sit: true, l: [14, 12], r: [15, 10], elbow: [15, 14] },
  { bow: 0.6, r: [10, 13], l: [7, 14] }, { sit: true, r: [16, 15], l: [6, 21] },
  { ...CARRY_H, dip: 2 }, { ...BENT_H, dip: 2 }, { ...REST_H, smile: true },
  { r: [16, 8] }, { r: [16, 10] }, { r: [16, 12] }, { r: [13, 16] }, { r: [11, 16] },
  { r: [16, 13], elbow: [14, 16] }, { sit: true, l: [6, 21], r: [14, 15], elbow: [14, 17] }, { sit: true, l: [6, 21], r: [16, 16] },
  { walk: 1, r: [16, 8] }, { r: [16, 8] }, { walk: 2, r: [16, 8] }, { r: [16, 8] },
  // fanning while she turns her head and smiles
  { r: [13, 9], head: -2 }, { r: [13, 9], head: 2 }, { r: [13, 9], smile: true },
  // holding the crown up before her, both hands: walk A, stand, B, stand
  { ...HIGH_H, walk: 1 }, HIGH_H, { ...HIGH_H, walk: 2 }, HIGH_H,
];
// where the right hand is in each frame
const EP_HAND = EP_POSES.map((p) => p.r || [13, 18 + (p.sit ? 4 : 0)]);
// in short sleeves, at rest the forearms are up and bare above the plates; sitting,
// one elbow is on the table; fanning, the elbow is out and the forearm bare
const bare = (p, i) => (i === 19 ? { l: [1, 11], r: [15, 11], up: true } : i === 24 ? { sit: true, l: [6, 21], r: [12, 10], elbow: [15, 13] }
  : i === 18 || (i >= 45 && i <= 47) ? { elbow: [16, 15] } : null);
const epSheet = (o, J, A, T, H) => ({ frames: EP_POSES.map((p, i) => epAdult({ ...o, ...p, ...(o.short ? bare(p, i) : null) })), pal: { ...EP_PAL, J, A, T: T || EP_PAL.T, H: H || EP_PAL.H } });

// The child, 16 × 22, facing right, feet on the bottom row.
function epKid(o, short) {
  const g = grid(16, 22), [P, H] = pen(g);
  const stripe = (x0, x1, y) => H(x0, x1, y, y % 2 ? "Q" : "J");
  const hand = (x, y) => { for (const d of [0, 1]) H(x, x + 1, y + d, "S"); };
  const arm = (x0, y0, x, y) => {
    const mx = Math.round((x0 + x) / 2), my = Math.round((y0 + y) / 2);
    line(g, x0, y0, mx, my, "J"); line(g, x0, y0 + 1, mx, my + 1, "Q");
    line(g, mx, my, x, y, short ? "S" : "J"); line(g, mx, my + 1, x, y + 1, short ? "S" : "Q"); hand(x, y);
  };
  const head = (dx, dy) => {
    for (let y = 3; y <= 9; y++) H(4 + dx, 10 + dx, y + dy, "S");
    H(4 + dx, 10 + dx, 2 + dy, "H"); H(3 + dx, 10 + dx, 3 + dy, "H");
    for (let y = 4; y <= 6; y++) H(3 + dx, 5 + dx, y + dy, "H");
    P(8 + dx, 6 + dy, "k"); H(8 + dx, 9 + dx, 8 + dy, "d");
  };
  if (o.pose === "crawl") {
    for (let y = 16; y <= 18; y++) stripe(2, 10, y);
    H(1, 3, 19, "T"); H(1, 3, 20, "T"); H(0, 4, 21, "T"); H(8, 9, 19, "J"); H(8, 9, 20, "S"); H(8, 9, 21, "S");
    head(5, 9);
  } else if (o.pose === "floor") {
    for (let y = 18; y <= 20; y++) stripe(4, 9, y);
    for (const y of [20, 21]) H(5, 13, y, "T");
    H(13, 14, 21, "k");
    head(0, 9);
    if (o.point) { arm(9, 18, 13, 12); P(14, 11, "S"); } else arm(8, 18, 10, 20);
  } else if (o.pose === "chair") {
    for (let y = 11; y <= 15; y++) stripe(4, 9, y);
    for (const y of [15, 16]) H(4, 12, y, "T");
    for (let y = 17; y <= 21; y++) H(11, 12, y, "T");
    H(11, 13, 21, "k");
    head(0, 1);
    const [x, y] = o.r || [11, 14];
    if (o.l) arm(5, 12, o.l[0], o.l[1]);
    arm(8, 12, x, y);
  } else if (o.pose === "sleep") {
    for (let y = 9; y <= 15; y++) stripe(Math.max(3, 7 - Math.ceil((y - 9) / 2)), Math.max(8, 12 - Math.ceil((y - 9) / 2)), y);
    for (const y of [15, 16]) H(4, 11, y, "T");
    for (let y = 17; y <= 21; y++) H(10, 11, y, "T");
    for (let y = 2; y <= 7; y++) H(7, 13, y, "H");
    for (let y = 4; y <= 7; y++) H(10, 13, y, "S");
    H(11, 12, 5, "k");
    for (let x = 5; x <= 15; x++) { P(x, 8, "J"); P(x, 9, "Q"); }
    hand(14, 8);
  } else {
    const legs = o.walk === 1 ? [[4, 2], [7, 9]] : o.walk === 2 ? [[4, 6], [7, 5]] : [[4, 4], [7, 7]];
    for (const [a, b] of legs) { for (let d = 0; d < 2; d++) line(g, a + d, 15, b + d, 20, "T"); H(b, b + 2, 21, "k"); }
    for (let y = 10; y <= 14; y++) stripe(4, 9, y);
    head(o.dx || 0, o.dy || 0);
    const [x, y] = o.r || [10, 14];
    arm(8, 11, x, y);
  }
  return out(g);
}
// frames: 0-3 walk, 4 chin, 5 finger, 6 sit, 7 sit eat, 8 sit bean, 9 crawl,
// 10 floor, 11 floor pointing, 12 standing, arm up, 13 asleep, 14-15 sit clap,
// 16 a slice taken from the plate, 17 (as 5), 18 eat lower
const KF = { stand: 1, chin: 4, finger: 5, sit: 6, eat: 7, bean: 8, crawl: 9, floor: 10, point: 11, up: 12, sleep: 13, clap: 14, take: 16, eatLow: 18 };
const KID_POSES = [
  { walk: 1 }, {}, { walk: 2 }, {},
  { dx: 3, dy: -2, r: [9, 14] }, { dx: 3, dy: -2, r: [11, 8] },
  { pose: "chair" }, { pose: "chair", r: [12, 11] }, { pose: "chair", r: [13, 2] },
  { pose: "crawl" }, { pose: "floor" }, { pose: "floor", point: true }, { r: [14, 1] }, { pose: "sleep" },
  { pose: "chair", l: [10, 9], r: [14, 9] }, { pose: "chair", l: [11, 10], r: [12, 10] }, { pose: "chair", r: [14, 8] },
  { dx: 3, dy: -2, r: [11, 8] }, { pose: "chair", r: [13, 12] },
];
const KID_HAND = { 7: [12, 11], 8: [13, 2], 16: [14, 8], 18: [13, 12] };
// where the top of the head is: [left column, row]
const KID_HEAD = { 4: [6, 0], 5: [6, 0], 6: [3, 3], 7: [3, 3], 8: [3, 3], 12: [3, 2], 13: [7, 2], 14: [3, 3], 15: [3, 3], 16: [3, 3], 17: [6, 0], 18: [3, 3] };

// ---- things
const epRows = (w, h, f) => { const g = grid(w, h); f(...pen(g), g); return out(g); };
// The flat cake: a flat round of puff pastry seen a little from above, four
// curved lines scored from the middle to the rim. cut: the knife's straight
// lines (n slices) instead; gone: how many slices are lifted out, those at the
// back first, so that what is left lies on the table.
const GONE = { 4: [0, 3, 1, 2], 5: [0, 4, 1, 3, 2] };
// the four scored curves, from the middle of the top to the rim
const SCORE = [[9, 3], [9, 2], [9, 1], [10, 1], [11, 1], [12, 1], [10, 3], [10, 4], [11, 4], [12, 4], [13, 4], [14, 4], [15, 4], [15, 3], [16, 3], [9, 4], [9, 5], [8, 5], [7, 5], [6, 5], [8, 3], [8, 2], [7, 2], [6, 2], [5, 2], [4, 2], [4, 3], [3, 3]];
// where the knife's lines end on the rim
const CUT_ENDS = { 4: [[16, 1], [16, 5], [3, 5], [3, 1]], 5: [[10, 0], [18, 2], [15, 5], [4, 5], [1, 2]] };
function galette(n, cut, gone) {
  return epRows(20, 7, (P, H, V, g) => {
    const out = GONE[n].slice(0, gone), lost = (x, y) => out.includes(Math.floor(((Math.atan2((y - 2.5) / 3.1, (x - 9.5) / 10) / (2 * Math.PI) + 1.25) % 1) * n));
    for (let y = 0; y < 7; y++) for (let x = 0; x < 20; x++) {
      const dx = (x - 9.5) / 10, dy = (y - 2.5) / 3.1, top = dx * dx + dy * dy <= 1;
      if (top || dx * dx + ((y - 3.5) / 3.1) ** 2 <= 1) P(x, y, top && Math.hypot(dx, dy) < 0.86 ? "g" : "G");
    }
    if (!cut) for (const [x, y] of SCORE) P(x, y, "h");
    else for (const [x, y] of CUT_ENDS[n]) line(g, 10, 3, x, y, "k");
    for (let y = 0; y < 7; y++) for (let x = 0; x < 20; x++) if (lost(x, y)) P(x, y, ".");
  });
}
// A ring of brioche: a brown uneven crust, big pieces of candied fruit, sugar
// grains, and a hole through which the shelf is seen.
const RING = epRows(20, 11, (P) => {
  const ch = (x, y) => {
    const dx = (x - 9.5) / 9.3, dy = (y - 5) / 4.8, o = dx * dx + dy * dy, i = (dx / 0.45) ** 2 + (dy / 0.42) ** 2;
    return o <= 1 && i > 1 ? (o > 0.6 || i < 2.2 || (x * 3 + y) % 5 ? "G" : "g") : null;
  };
  for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) {
    const c = ch(x, y);
    if (c) P(x, y, c);
    else if (ch(x - 1, y) || ch(x + 1, y) || ch(x, y - 1) || ch(x, y + 1)) P(x, y, "h");
  }
  for (const [x, y, c] of [[3, 2, "R"], [11, 1, "V"], [15, 5, "R"], [9, 8, "O"], [2, 6, "V"]]) { for (const d of [0, 1, 2]) P(x + d, y, c); P(x + 1, y + 1, c); }
  for (const [x, y] of [[7, 1], [15, 3], [13, 8], [5, 8]]) P(x, y, "n");
  // bumps, so that it is no smooth doughnut
  for (const [x, y] of [[6, 0], [14, 0], [0, 4], [19, 6], [7, 10], [13, 10]]) P(x, y, "h");
});
const CROWN_UP = ["C..C..C..C", "CC.CC.CC.C", "CCCCCCCCCC", "cCcCcCcCcC"];
const CROWN_FLAT = ["c.c.c.c.c.", "CCCCCCCCCC"];
const SLICE = ["ggg....", "Gggggg.", "GhGhGgg", "hGGGGGh"];
const BITTEN = [".......", "....gg.", "...hGgg", "..GGGGh"]; // the point bitten away
// every slice frame has two rows below the pastry, for the fist that holds it
// from underneath, at its left or right end (at: its column; none: on a plate)
const held = (rows, at) => [...rows, ...[0, 1].map(() => (at == null ? "......." : ".......".slice(0, at) + "SS" + ".......".slice(at + 2)))];
// frames: 0 whole, 1-2 held left/right, 3 bitten, 4-5 bitten, held left/right
const SLICES = [held(SLICE), held(SLICE, 0), held(SLICE, 5), held(BITTEN), held(mirror(BITTEN), 0), held(BITTEN, 5)];
const epPlate = (rim) => [`.FFFFFFF.`, `${rim.repeat(9)}`];
const SPARE_PLATE = [".UUUUUUUUUUU.", "UUFFFFFFFFFUU", ".UUUUUUUUUUU."];
// the cake's paper, opened out: wider than cake and crown, its corners standing up
const PAPER = [
  "MMM..................................MMM",
  "MFFMM..............................MMFFM",
  ".MFFFMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMFFFM.",
  "..MFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFM..",
  "...MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM...",
];
const BEAN = ["..", "hB"]; // half the size of the fist that holds it
// the knife and the cake server, each with the fist on its handle and the arm
// behind it, so that it is seen over the cake; the server also without the arm
const KNIFE = ["......SS....", ".....NSSAA..", "....MN..AAA.", "...MM....AAA", "..MM......AA", ".MM.........", "MM.........."];
const SERVER = ["MMMMM...SS......", "MMMMMNNNSSAA....", "..........AAA...", "...........AAA..", "............AA.."];
const SERVER_LOW = ["MMMMM...SS......", "MMMMMNNNSS......", "................", "................", "................"];
// frames: 0-1 high (facing left, right), 2-3 low
const SERVERS = [SERVER, mirror(SERVER), SERVER_LOW, mirror(SERVER_LOW)];
const PARCEL = [".....EE.....EE..", "..FFFFFFFFFFFF..", "FFFFEFFFFFEFFFFF", "FFFFFFEFEFFFFFFF", ".EEEEEEEEEEEEEE."];
const BOARD = ["qqqqqqqqqqqqqqqqqq", "BBBBBBBBBBBBBBBBBB"];
const NAPKIN = ["FFF", "FEF", "FFF", ".F."];
const SHAWL = ["..WWWWWWW..", ".WWWWWWWWW.", "WWW.WWW.WWW", "W.W.....W.W"];
const CRUMBS = ["g..G.g", "..g..."];
const SCARF = [["RRRRR.", "..RRRR"], ["...RRR", "RRRRR."]];
const NOTE = (() => {
  const ink = ["..kkk", "..k.k", "..k..", "kkk..", "kkk.."], at = (x, y) => (ink[y] || "")[x] === "k";
  return Array.from({ length: 7 }, (_, y) => Array.from({ length: 7 }, (_, x) => (at(x - 1, y - 1) ? "k"
    : [-1, 0, 1].some((a) => [-1, 0, 1].some((b) => at(x - 1 + a, y - 1 + b))) ? "F" : ".")).join(""));
})();
// The child's arm lying on the cloth, a finger put out: sleeve, hand, finger,
// and a shade under them. frames 0-5: longer and longer; 6-11: the same, bare
const REACH = [false, true].flatMap((short) => [5, 6, 7, 8, 10, 12].map((len) => {
  const arm = (short ? "S" : "J").repeat(len - 5);
  return [arm + "SSSSS", arm + "SSS..", "M".repeat(len - 2) + ".."].map((row) => row.padEnd(12, "."));
}));
const chairRows = epRows(10, 16, (P, H, V) => { V(0, 0, 15, "B"); V(1, 0, 15, "q"); H(2, 9, 10, "q"); H(2, 9, 11, "B"); V(8, 12, 15, "B"); V(9, 12, 15, "B"); H(1, 1, 3, "q"); });
const tableRows = (w) => epRows(w, 14, (P, H, V) => {
  H(0, w - 1, 0, "F"); H(0, w - 1, 1, "F"); H(0, w - 1, 2, "E");
  for (let x = 4; x < w; x += 8) P(x, 2, "F");
  for (const x of [4, w - 6]) { V(x, 3, 13, "B"); V(x + 1, 3, 13, "q"); }
});
// The window behind the table: a 24 × 22 frame, its pane 20 × 17 at (2, 2).
const frameRowsEp = epRows(24, 22, (P, H, V) => {
  H(0, 23, 0, "F"); H(0, 23, 1, "E"); H(0, 23, 19, "F"); H(0, 23, 20, "F"); H(0, 23, 21, "E");
  for (const x of [0, 23]) V(x, 0, 21, "F");
  for (const x of [1, 22]) V(x, 1, 19, "E");
  V(12, 2, 18, "F"); H(2, 21, 9, "F");
});
const openRows = epRows(24, 22, (P, H, V) => {
  H(0, 23, 0, "F"); H(0, 23, 1, "E"); H(0, 23, 19, "F"); H(0, 23, 20, "F"); H(0, 23, 21, "E");
  for (const x of [0, 23]) V(x, 0, 21, "F");
});
const SASH = ["FF..", "FgFF", "FggF", "FggF", "FggF", "FggF", "FggF", "FggF", "FggF", "FFFF", "FggF", "FggF", "FggF", "FggF", "FggF", "FggF", "FggF", "FFFF", "..FF"];
const TREE_ROWS = epRows(16, 17, (P, H, V, g) => {
  for (const [a, b, c, d] of [[8, 16, 8, 6], [9, 16, 9, 8], [8, 10, 3, 5], [3, 5, 1, 1], [3, 5, 4, 1], [9, 9, 13, 4], [13, 4, 15, 3], [13, 4, 12, 0], [8, 6, 7, 1], [8, 8, 5, 8]]) line(g, a, b, c, d, "B");
});
const FROST = epRows(20, 17, (P) => {
  for (const [x, y] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [3, 1], [0, 2], [2, 2], [0, 3], [1, 4], [19, 0], [18, 0], [17, 0], [19, 1], [18, 2], [19, 3], [16, 1], [0, 16], [1, 16], [2, 16], [0, 15], [1, 14], [3, 15], [19, 16], [18, 16], [17, 16], [19, 15], [18, 14], [19, 13], [16, 15]]) { P(x, y, "n"); if (x % 2) P(x, y ? y - 1 : y + 1, "I"); }
});
// The shop front, 82 × 42: the lit window at (3, 12) 61 × 23, the door at (66, 6) 14 × 36.
function shopRows(open, snowy) {
  return epRows(82, 42, (P, H) => {
    for (let y = 4; y < 42; y++) H(0, 81, y, y % 6 === 3 ? "p" : "P");
    for (let y = 0; y < 5; y++) for (let x = 0; x < 82; x++) if (y < 4 || x % 6 < 4) P(x, y, x % 12 < 6 ? "R" : "F");
    for (let y = 11; y <= 36; y++) H(2, 64, y, y === 11 || y === 36 ? "B" : "L");
    for (let y = 11; y <= 36; y++) { P(2, y, "B"); P(64, y, "B"); }
    H(1, 65, 37, "q");
    H(3, 63, 33, "q"); H(3, 63, 34, "B"); // the shelf
    for (let y = 6; y < 42; y++) H(66, 79, y, "B");
    for (let y = 7; y < 42; y++) H(67, 78, y, open ? (y > 39 ? "q" : "l") : "q");
    if (!open) { for (let y = 10; y <= 22; y++) H(69, 76, y, "L"); P(68, 27, "y"); P(68, 28, "y"); }
    if (snowy) { H(1, 65, 37, "n"); H(1, 64, 36, "n"); H(66, 79, 6, "n"); H(0, 81, 0, "n"); }
  });
}
const one = (rows, o) => ({ frames: [rows], pal: EP_PAL, ...o });
const ART = {
  father: epSheet({}, "#3f6fb0", "#335a90"),
  fatherShort: epSheet({ short: true }, "#3f6fb0", "#335a90"),
  gm: epSheet({ bun: true, skirt: true }, "#7d4f8f", "#66407a", "#4a3a55", "#eeeae2"),
  gmShort: epSheet({ bun: true, skirt: true, short: true }, "#7d4f8f", "#66407a", "#4a3a55", "#eeeae2"),
  sister: epSheet({ long: true }, "#3f8f62", "#32754f", "#5a4636", "#a5622c"),
  sisterShort: epSheet({ long: true, short: true }, "#3f8f62", "#32754f", "#5a4636", "#a5622c"),
  coat: epSheet({ coat: true, cap: "N" }, "#56616f", "#46505c"),
  scarfed: epSheet({ coat: true, cap: "N", scarf: true }, "#56616f", "#46505c"),
  snowman: epSheet({ coat: true, cap: "N", snow: true }, "#56616f", "#46505c"),
  rain: epSheet({ coat: true, hood: true }, "#e0ab2c", "#b4851b"),
  shirt: epSheet({ short: true }, "#3f6fb0", "#335a90"),
  baker: epSheet({ apron: true, cap: "F" }, "#c47b6a", "#a8604f", "#4a4040", "#5a3a28"),
  kid: { frames: KID_POSES.map((o) => epKid(o)), pal: { ...EP_PAL, J: "#c8453a", H: "#8a5a30", T: "#3d4a6b" } },
  kidShort: { frames: KID_POSES.map((o) => epKid(o, true)), pal: { ...EP_PAL, J: "#c8453a", H: "#8a5a30", T: "#3d4a6b" } },
  bakerShort: epSheet({ apron: true, cap: "F", short: true }, "#c47b6a", "#a8604f", "#4a4040", "#5a3a28"),
  table: one(tableRows(92)), tableSmall: one(tableRows(80)),
  chair: one(chairRows),
  cake5: { frames: [galette(5, false, 0), ...[0, 1, 2, 3, 4, 5].map((k) => galette(5, true, k))], pal: EP_PAL },
  cake4: { frames: [galette(4, false, 0), ...[0, 1, 2, 3, 4].map((k) => galette(4, true, k))], pal: EP_PAL },
  ring: one(RING, { ring: false }),
  crown: { frames: [fr(blank(10, 4), { 2: CROWN_FLAT[0], 3: CROWN_FLAT[1] }), CROWN_UP], pal: EP_PAL },
  slice: { frames: SLICES, pal: EP_PAL }, plate: one(epPlate("E")), sparePlate: one(SPARE_PLATE), paper: one(PAPER),
  bean: one(BEAN), knife: one(KNIFE), server: { frames: SERVERS, pal: EP_PAL }, parcel: one(PARCEL), board: one(BOARD),
  napkin: one(NAPKIN), shawl: one(SHAWL), crumbs: one(CRUMBS, { ring: false }),
  scarfTail: { frames: SCARF, pal: EP_PAL },
  note: one(NOTE, { ring: false }), reach: { frames: REACH, pal: { ...EP_PAL, J: "#c8453a" }, ring: false },
  window: one(frameRowsEp, { ring: false }), windowOpen: one(openRows, { ring: false }),
  sash: { frames: [SASH.map((r) => r), mirror(SASH)], pal: EP_PAL },
  tree: one(TREE_ROWS, { ring: false }), frost: one(FROST, { ring: false }),
  shop: { frames: [shopRows(false, false), shopRows(true, false), shopRows(false, true), shopRows(true, true)], pal: EP_PAL, ring: false },
};
const sprites = lazyArt(ART);

// ---- the story, pure
const EP_SCENES = ["bake", "fetch", "wait", "share", "reign", "clear"]; // small hours … night
function plan(ctx, st = {}) {
  const k = cell(ctx);
  return { cell: k, scene: EP_SCENES[k], crown: k >= 4, walkCrown: k >= 3, finder: (st.finds || 0) % 2 ? "gm" : "child", shop: k < 2 };
}
function weatherOf(ctx) {
  const f = ctx.family, hot = ctx.band === "hot", storm = f === "storm", wet = f === "rain" || storm;
  const snow = f === "snow" && !hot, freezing = ctx.band === "freezing", dark = ctx.phase === "dusk" || ctx.phase === "night";
  const wind = storm ? 3 : windOf(ctx) >= 2 ? 2 : 0;
  const sky = f === "fog" && !hot ? "#cfd4d9" : wet ? (storm ? "#3c465c" : "#7f8ea0")
    : snow || f === "cloudy" ? (dark ? "#4a5163" : "#9aa5b2")
    : { night: "#1f2b52", dawn: "#d9a3a8", morning: "#a5d2ef", afternoon: "#85bfe8", dusk: "#6a608c" }[ctx.phase] || "#85bfe8";
  return {
    sky, rain: wet, snow, freezing, hot, storm, wind, fog: f === "fog" && !hot,
    out: hot ? "shirt" : wet ? "rain" : snow ? "snowman" : wind ? "scarfed" : "coat",
    hurry: storm,
  };
}
// Where everything stands, in art pixels from the table scene's left edge.
const LAYOUT = {
  full: { w: 118, table: ["table", 10], chair: 0, gm: 28, father: 70, sister: 80, window: 47, cake: 56, n: 5, under: 45, plates: { kid: 16, gm: 42, father: 72, sister: 79, spare: 98 } },
  small: { w: 96, table: ["tableSmall", 8], chair: 0, gm: null, father: 38, sister: 66, window: 12, cake: 50, n: 4, under: 52, plates: { kid: 16, father: 39, sister: 65, spare: 82 } },
};
const WAIT_CAKE = 35;
const EP_H = 96, SHOP_H = 84, SHOP_W = 164, MIN_W = 200, FULL_W = 260;
// The nodes of a table scene, as the part of the day starts it. x is the art
// column in the layout, lift the art rows above the card.
function tableNodes(P, wx, small) {
  const L = small ? LAYOUT.small : LAYOUT.full, n = {};
  const k = P.scene, short = wx.hot ? "Short" : "";
  const person = (id, sheet, x, f, flip) => { n[id] = { s: sheet, x, lift: 0, f, flip }; };
  if (L.gm != null) person("gm", "gm" + short, k === "clear" ? 22 : k === "wait" ? 57 : L.gm, EF.rest, k === "clear" || k === "reign" || k === "wait");
  person("father", "father" + short, L.father, EF.rest, k !== "clear");
  if (k !== "clear") person("sister", "sister" + short, L.sister, EF.sit, true);
  n.table = { s: L.table[0], x: L.table[1], lift: 0, left: true };
  n.chair = { s: "chair", x: L.chair, lift: 0, left: true };
  if (k !== "clear") n.sisterChair = { s: "chair", x: L.sister + 7, lift: 0, left: true, flip: true };
  const top = 13, on = (id, s, cx, more) => { n[id] = { s, x: cx, lift: top, f: 0, ...more }; };
  const whole = k === "wait" || k === "share";
  // in the morning the cake stands near the child's end, where a finger can get at it
  const cx = k === "wait" ? WAIT_CAKE : L.cake;
  // the open paper under the cake and the folded crown beside it
  on("paper", "paper", cx + (k === "wait" ? 0 : -9), { o: whole ? 1 : 0 });
  for (const [who, cx] of Object.entries(L.plates)) if (who !== "spare") on("plate-" + who, "plate", cx);
  on("plate-spare", "sparePlate", L.plates.spare, { lift: 12 });
  if (k === "wait") for (const who of ["kid", "gm", "spare"]) if (n["plate-" + who]) n["plate-" + who].o = 0;
  on("cake", small ? "cake4" : "cake5", cx, { o: whole ? 1 : 0, lift: top + 1 });
  on("crownT", "crown", k === "wait" ? cx + 13 : cx - 23, { o: whole ? 1 : 0, lift: top + 1 });
  const spare = k === "reign" || k === "clear";
  on("spare", "slice", L.plates.spare, { o: spare ? 1 : 0, lift: top - 1 });
  if (spare) for (const [who, cx] of Object.entries(L.plates)) if (who !== "spare") on("crumbs-" + who, "crumbs", cx, { lift: top + 1 });
  const kid = k === "wait" ? { x: -8, f: KF.stand, lift: 0, o: 0 } : k === "reign" ? { x: -2, f: KF.sit, lift: 0 } : k === "clear" ? { x: 4, f: KF.sleep, lift: 0 } : { x: -1, f: KF.sit, lift: 0 };
  n.kid = { s: "kid" + short, o: 1, crown: P.crown, ...kid };
  return n;
}
function shopNodes(P, wx) {
  const fetch = P.scene === "fetch", snow = wx.snow ? 2 : 0;
  return {
    front: { s: "shop", x: 0, lift: 0, f: snow, left: true },
    baker: { s: wx.hot ? "bakerShort" : "baker", x: fetch ? 64 : 24, lift: fetch ? 0 : -3, f: EF.stand, o: 0, inside: !fetch },
    ...(fetch ? {
      man: { s: wx.out, x: 120, lift: 0, f: EF.stand, flip: true, o: 0 },
      parcel: { s: "parcel", x: 76, lift: 14, o: 0 },
    } : {
      cake1: { s: "cake5", x: 13, lift: 9, f: 0 },
      ring: { s: "ring", x: 54, lift: 9, f: 0 },
      board: { s: "board", x: 24, lift: 9, o: 0 },
      cake2: { s: "cake5", x: 31, lift: 9, f: 0, o: 0 },
      crownS: { s: "crown", x: 43, lift: 9, f: 0, o: 0 },
    }),
  };
}

// ---- drawing: a box along the card's top holds everything; data.n the nodes
const spriteOf = (n) => sprites()[n.s];
// → the node's top left in the box. A person or a thing with `left` stands by
// its left edge, anything else by its middle.
function place(box, data, id) {
  const n = data.n[id], sp = spriteOf(n), floor = box.h - 2;
  const person = EP_PEOPLE.has(n.s);
  const x = data.ox + 2 * n.x - (person ? 2 : n.left ? 0 : Math.round(sp.w / 2));
  return { x, y: floor - 2 * n.lift - sp.h + 2, sp };
}
const EP_PEOPLE = new Set(["father", "fatherShort", "gm", "gmShort", "sister", "sisterShort", "coat", "scarfed", "snowman", "rain", "shirt", "baker", "bakerShort", "kid", "kidShort"]);
const tf = (p) => `translate(${p.x}px,${p.y}px)`;
// The crown on the child's head, inside the child's node.
function crownAt(sp, f, flip) {
  const [c, r] = KID_HEAD[f] || [3, 2], art = sp.w / 2 - 2;
  return [2 + 2 * (flip ? art - c - 8 : c) - 4, 2 + 2 * (r - 2) - 2];
}
function nodeHtml(box, data, id) {
  const n = data.n[id], p = place(box, data, id), S = sprites();
  let inner = frameHtml(p.sp, n.f || 0, 0, 0, { flip: n.flip });
  if (id === "kid") {
    const [cx, cy] = crownAt(p.sp, n.f, n.flip);
    inner += frameHtml(S.crown, 1, cx, cy, { attrs: "data-ep-crown", style: `opacity:${n.crown ? 1 : 0};` });
  }
  if (id === "man" && data.wx.wind === 2) inner += frameHtml(S.scarfTail, 0, n.flip ? 24 : 2, 20, { attrs: "data-ep-scarf", flip: !n.flip });
  return `<div data-ep="${id}" style="position:absolute;left:0;top:0;width:${p.sp.w}px;height:${p.sp.h}px;transform:${tf(p)};opacity:${n.o == null ? 1 : n.o}">${inner}</div>`;
}
const fill = (x, y, w, h, c, more = "") => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${c};${more}"></div>`;
function windowHtmlEp(box, data) {
  const S = sprites(), wx = data.wx, L = data.small ? LAYOUT.small : LAYOUT.full;
  const x = data.ox + 2 * L.window, y = box.h - 2 * 46;
  let pane = fill(0, 0, 40, 34, wx.sky);
  pane += `<div data-ep-tree style="position:absolute;left:4px;top:2px;width:32px;height:34px;transform-origin:50% 100%;transform:skewX(${wx.wind ? -5 * wx.wind : 0}deg)">${frameHtml(S.tree, 0, 0, 0)}</div>`;
  if (wx.fog) pane += fill(0, 0, 40, 34, "#dfe3e7", "opacity:.6");
  if (wx.rain) for (let i = 0; i < 9; i++) pane += fill((i * 9 + 3) % 38, (i * 13) % 30, 2, 5, "#d6ecff", "").replace("<div", "<div data-ep-drop");
  if (wx.snow) for (let i = 0; i < 9; i++) pane += fill((i * 11 + 2) % 38, (i * 7) % 26, 2, 2, "#fff", "").replace("<div", "<div data-ep-flake");
  if (wx.freezing) pane += frameHtml(S.frost, 0, 0, 0, { attrs: "data-ep-frost" });
  let h = `<div data-ep-pane data-sky="${wx.sky}" style="position:absolute;left:${x + 4}px;top:${y + 4}px;width:40px;height:34px;overflow:hidden">${pane}</div>`;
  h += frameHtml(wx.hot ? S.windowOpen : S.window, 0, x, y, { attrs: `data-ep-window="${wx.hot ? "open" : "shut"}"` });
  if (wx.hot) h += frameHtml(S.sash, 0, x - 10, y, {}) + frameHtml(S.sash, 1, x + 46, y, {});
  if (wx.snow) h += fill(x - 2, y + 36, 52, 4, "#fff", "border-bottom:2px solid #9fb6cf").replace("<div", "<div data-ep-sill");
  return h;
}
function drawScene(run, box) {
  const data = box.data, S = sprites(), n = data.n;
  let h = "";
  if (data.kind === "table") {
    h += windowHtmlEp(box, data);
    if (data.lamp) {
      const x = data.ox + data.layoutW, y = box.h - 66;
      h += steadyGlowHtml(Math.min(130, box.h + 30), x, y + 22, { opacity: 0.75, bg: "radial-gradient(circle,rgba(255,196,100,.55),rgba(255,196,100,0) 68%)", attrs: "data-ep-lamp" });
      h += fill(x - 1, 0, 2, y - 6, "#4a4040") + fill(x - 9, y - 6, 18, 8, "#c0392b", "border-radius:8px 8px 0 0") + fill(x - 4, y + 2, 8, 4, "#ffe9a0");
    }
    for (const id of Object.keys(n)) h += nodeHtml(box, data, id);
  } else {
    h += nodeHtml(box, data, "front");
    const front = place(box, data, "front");
    if (data.wx.fog) h += `<div data-ep-halo style="position:absolute;left:${front.x - 24}px;top:${front.y}px;width:184px;height:84px;background:radial-gradient(ellipse,rgba(255,214,110,.9),rgba(255,214,110,.45) 45%,rgba(255,214,110,0) 72%)"></div>`;
    for (const id of Object.keys(n)) {
      if (id === "front") continue;
      const html = nodeHtml(box, data, id);
      // the baker at work stands behind the shelf: nothing of her below it
      h += n[id].inside ? `<div style="position:absolute;left:0;top:0;width:100%;height:${front.y + 66}px;overflow:hidden">${html}</div>` : html;
    }
  }
  box.el.innerHTML = h;
  for (const [i, el] of box.el.querySelectorAll("[data-ep-drop]").entries()) run.fx(el, [{ transform: "translateY(-12px)" }, { transform: "translateY(14px)" }], { duration: data.wx.storm ? 320 : 600, delay: -i * 90, iterations: Infinity });
  for (const [i, el] of box.el.querySelectorAll("[data-ep-flake]").entries()) run.fx(el, [{ transform: "translate(0px,-8px)" }, { transform: "translate(4px,14px)" }], { duration: 2600, delay: -i * 290, iterations: Infinity });
  const tree = box.el.querySelector("[data-ep-tree]");
  if (tree && data.wx.wind) run.fx(tree, [{ transform: `skewX(${-4 * data.wx.wind}deg)` }, { transform: `skewX(${-8 * data.wx.wind}deg)` }, { transform: `skewX(${-4 * data.wx.wind}deg)` }], { duration: data.wx.storm ? 700 : 1500, iterations: Infinity });
  const scarf = box.el.querySelector("[data-ep-scarf] img");
  if (scarf) run.loop(scarf, sprites().scarfTail.w, 500, 2);
}

// ---- the stage: the script's hands
const boxNow = (X) => { const b = !X.d.dead && firstBox(X.d); if (!b) throw STOP; return b; };
const nodeEl = (X, id) => boxNow(X).el.querySelector(`[data-ep="${id}"]`);
const pause = async (X, ms) => { await $(X.run.sleep(ms)); boxNow(X); return true; };
// Change a node at once, or over ms (its place and opacity).
function set(X, id, more, ms = 0, easing = "ease-in-out") {
  const box = boxNow(X), data = X.d.data, n = data.n[id];
  if (!n) return;
  const el = nodeEl(X, id), was = el && { transform: el.style.transform, opacity: el.style.opacity };
  Object.assign(n, more);
  if (!el) return;
  const p = place(box, data, id);
  el.style.transform = tf(p);
  el.style.opacity = n.o == null ? 1 : n.o;
  const inner = el.firstElementChild;
  setFrame(inner, p.sp, n.f || 0);
  inner.firstElementChild.style.transform = n.flip ? "scaleX(-1)" : "";
  const crown = el.querySelector("[data-ep-crown]");
  if (crown) {
    const [cx, cy] = crownAt(p.sp, n.f, n.flip);
    Object.assign(crown.style, { left: `${cx}px`, top: `${cy}px`, opacity: n.crown ? 1 : 0 });
  }
  const scarf = el.querySelector("[data-ep-scarf]"); // it blows from his back, whichever way he faces
  if (scarf) { scarf.style.left = `${n.flip ? 24 : 2}px`; scarf.firstElementChild.style.transform = n.flip ? "" : "scaleX(-1)"; }
  if (ms) X.run.fx(el, [was, { transform: el.style.transform, opacity: el.style.opacity }], { duration: ms, easing });
}
const move = async (X, id, more, ms) => { set(X, id, more, ms); await pause(X, ms); };
// Walk a person to column x: the legs step (frames from..from+3) as the node
// glides, then it stands in `rest`.
async function walk(X, id, x, ms, from, rest, steps = 4, cycle = 520) {
  const n = X.d.data.n[id];
  if (Math.abs(x - n.x) < 2) { set(X, id, { x, f: rest }); return true; }
  const flip = x < n.x;
  set(X, id, { flip, f: from });
  const img = nodeEl(X, id).querySelector("img"), sp = spriteOf(n);
  const a = X.run.loop(img, sp.w, cycle, steps, from);
  set(X, id, { x }, 0);
  const el = nodeEl(X, id), box = boxNow(X), to = place(box, X.d.data, id);
  X.run.fx(el, [{ transform: `translate(${to.x + 2 * (n.was - x)}px,${to.y}px)` }, { transform: tf(to) }], { duration: ms });
  await pause(X, ms);
  a.cancel();
  set(X, id, { f: rest });
  return true;
}
// walk() needs where it started: kept on the node
async function go(X, id, x, rest, speed = 40, from = 0) {
  const n = X.d.data.n[id];
  n.was = n.x;
  return walk(X, id, x, Math.max(200, Math.min(6000, (Math.abs(x - n.x) * 2 / speed) * 1000)), from, rest);
}
const frame = (X, id, f, more) => set(X, id, { f, ...more });
// Where a person's right hand is (the node's lift and column of the thing in it).
function handOf(X, id, dx = 0, dy = 0) {
  const n = X.d.data.n[id], sp = spriteOf(n), art = sp.w / 2 - 2;
  const [c, r] = id === "kid" ? KID_HAND[n.f] || [10, 14] : EP_HAND[n.f];
  const col = n.flip ? art - c - 2 : c;
  return { x: n.x + col + 1 + dx, lift: n.lift + (sp.h / 2 - 2) - r - 1 + dy };
}
// A slice in a person's fist: at the left end of it for one facing left who
// eats it (it reaches to the mouth), at the right end for one facing right; the
// other way round to take it from a plate or set it down.
function hold(X, who, down = false, bitten = false) {
  const n = X.d.data.n[who], h = handOf(X, who), left = who === "kid" ? down : !!n.flip !== down;
  set(X, "slice-" + who, { x: h.x - 1 + (left ? 3.5 : -1.5), lift: h.lift - 1, f: (bitten ? 3 : 0) + (left ? 1 : 2) });
}
// The father's cake server, its handle in his fist, the slice (if any) on it.
function serve(X, f, slice, ms = 0) {
  set(X, "father", { f }, 0);
  const n = X.d.data.n.father, h = handOf(X, "father"), x = h.x - 1 + (n.flip ? 0 : 2), high = f === EF.cut;
  set(X, "server", { x, lift: h.lift - 4, f: (n.flip ? 0 : 1) + (high ? 0 : 2) }, ms, "linear");
  if (slice) set(X, slice, { x: x + (n.flip ? -6 : 5), lift: h.lift - (high ? 1 : 2) }, ms, "linear");
}
// He walks to column x, facing `flip`, the server in his hand all the way.
async function carry(X, x, flip, slice) {
  const n = X.d.data.n.father;
  if (!!n.flip !== flip) { n.flip = flip; serve(X, EF.cut, slice); await pause(X, 150); }
  const dx = x - n.x, ms = Math.max(250, Math.abs(dx) * 2 / 75 * 1000);
  if (!dx) return true;
  const img = nodeEl(X, "father").querySelector("img"), legs = X.run.loop(img, spriteOf(n).w, 520, 4, EF.serveWalk);
  const from = place(boxNow(X), X.d.data, "father");
  n.x = x;
  serve(X, EF.cut, slice, ms);
  X.run.fx(nodeEl(X, "father"), [{ transform: tf(from) }, { transform: tf(place(boxNow(X), X.d.data, "father")) }], { duration: ms });
  await pause(X, ms);
  legs.cancel();
  set(X, "father", { f: EF.cut });
  return true;
}
// A thing comes to be (a short fade) or goes.
const show = (X, id, ms = 250) => set(X, id, { o: 1 }, ms);
const hide = (X, id, ms = 250) => set(X, id, { o: 0 }, ms);
// A thing made for one scene, on top of all, unseen until shown.
function make(X, id, s, at = {}) {
  const box = boxNow(X), data = X.d.data;
  if (data.n[id]) { set(X, id, at); return; }
  data.n[id] = { s, x: 0, lift: 0, f: 0, o: 0, ...at };
  box.el.insertAdjacentHTML("beforeend", nodeHtml(box, data, id));
}
// Puffs of breath from a person's mouth, out the way it faces.
function puffs(X, id) {
  const box = boxNow(X), n = X.d.data.n[id], p = place(box, X.d.data, id), d = n.flip ? -1 : 1;
  const x = p.x + p.sp.w / 2 + d * 8, y = p.y + 16;
  [[0, 0, 5], [5, -3, 4], [8, 2, 3]].forEach(([ax, ay, size], i) => {
    const el = document.createElement("div");
    el.dataset.epBreath = "";
    el.style.cssText = `position:absolute;left:${x + d * ax - size / 2}px;top:${y + ay}px;width:${size}px;height:${size}px;background:#fff;border:1px solid #7d93ad;border-radius:3px;opacity:0`;
    box.el.appendChild(el);
    X.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: `translate(${d * 9}px,-6px)`, opacity: 0 }], { duration: 1100, delay: i * 130 }).finished.then(() => el.remove(), () => el.remove());
  });
}
async function breathing(X, ms, ...who) {
  for (let t = 0; t < ms; t += 1400) {
    if (X.wx.freezing) who.forEach((id) => puffs(X, id));
    await pause(X, Math.min(1400, ms - t));
  }
}

// ---- the scenes
async function bake(X) {
  set(X, "baker", { o: 0 });
  await pause(X, 2500);
  // she comes from inside with the second cake on its board in both hands
  set(X, "baker", { f: EF.carry, o: 1 }, 800);
  const held = (ms) => {
    const h = handOf(X, "baker", -4, 0);
    set(X, "board", { x: h.x, lift: h.lift - 1, o: 1 }, ms);
    set(X, "cake2", { x: h.x, lift: h.lift, o: 1 }, ms);
  };
  held(800);
  await pause(X, 2000);
  set(X, "board", { x: 31, lift: 9 }, 1400);
  set(X, "cake2", { x: 31, lift: 9 }, 1400);
  await pause(X, 1800);
  // the folded crown, out of her apron and laid beside it
  frame(X, "baker", EF.heart);
  await pause(X, 700);
  const h = handOf(X, "baker");
  set(X, "crownS", { x: h.x, lift: h.lift }, 0);
  show(X, "crownS");
  await pause(X, 600);
  frame(X, "baker", EF.reach);
  set(X, "crownS", handOf(X, "baker"), 300);
  await pause(X, 500);
  set(X, "crownS", { x: 43, lift: 9 }, 700);
  await pause(X, 1100);
  // along the shelf: round to the cakes on the left, then to the ring
  frame(X, "baker", EF.stand);
  await pause(X, 400);
  set(X, "baker", { flip: true });
  await move(X, "baker", { x: 28 }, 500);
  await pause(X, 1100);
  set(X, "baker", { flip: false });
  await move(X, "baker", { x: 33 }, 700);
  await pause(X, 1100);
  await move(X, "baker", { o: 0 }, 900);
  return true;
}
// Where a thing held level lies: on top of both fists, between them.
function underHands(X, id, up = 2) {
  const n = X.d.data.n[id];
  return { x: n.x + (n.flip ? 4.5 : 13.5), lift: handOf(X, id).lift + up };
}
async function errand(X) {
  const box = boxNow(X), data = X.d.data, wx = X.wx, speed = wx.hurry ? 80 : 48;
  const stand = EF.stand;
  // the father, in from the card's end
  const end = Math.floor((box.w - data.ox) / 2) - 19;
  set(X, "man", { x: end, f: stand, flip: true });
  await move(X, "man", { o: 1 }, 600);
  await go(X, "man", 80, stand, speed, 0);
  set(X, "man", { flip: true });
  await pause(X, 500);
  // the door opens; she has the parcel in both hands
  set(X, "front", { f: X.d.data.n.front.f + 1 });
  set(X, "baker", { f: EF.carry, o: 1 }, 600);
  const at = underHands(X, "baker");
  set(X, "parcel", at, 0);
  show(X, "parcel", 600);
  await breathing(X, 2200, "baker", "man");
  frame(X, "man", EF.carry);
  await breathing(X, 1500, "baker", "man");
  // from both her hands into both of his: all four under it, then hers let go
  set(X, "parcel", { x: (at.x + underHands(X, "man").x) / 2 }, 900);
  await breathing(X, 1800, "baker", "man");
  const bent = wx.rain ? EF.bent : EF.carry;
  frame(X, "baker", EF.stand);
  frame(X, "man", bent);
  set(X, "parcel", underHands(X, "man"), 900);
  await pause(X, 1100);
  // a nod: the head down and up, twice
  for (let i = 0; i < 2; i++) {
    frame(X, "man", wx.rain ? EF.nodBent : EF.nod);
    await pause(X, 350);
    frame(X, "man", bent);
    await pause(X, 250);
  }
  await move(X, "baker", { o: 0 }, 500);
  set(X, "front", { f: X.d.data.n.front.f - 1 });
  // off with it, held level before him
  set(X, "man", { flip: false });
  const off = underHands(X, "man");
  set(X, "parcel", off);
  await pause(X, 400);
  const n = data.n.man, x = Math.max(n.x + 10, end - 6), dx = x - n.x;
  const ms = Math.max(wx.hurry ? 700 : 1500, Math.min(6000, (dx * 2 / speed) * 1000));
  set(X, "parcel", { x: off.x + dx }, 0);
  const el = nodeEl(X, "parcel"), to = place(box, data, "parcel");
  X.run.fx(el, [{ transform: `translate(${to.x - 2 * dx}px,${to.y}px)` }, { transform: tf(to) }], { duration: ms });
  n.was = n.x;
  await walk(X, "man", x, ms, wx.rain ? 20 : 4, bent, wx.rain ? 3 : 4, wx.hurry ? 300 : 520); // in rain he stays bent over it
  hide(X, "parcel", 700);
  await move(X, "man", { o: 0 }, 700);
  return true;
}
async function waitScene(X) {
  const gm = X.d.data.n.gm ? "gm" : "sister", hot = X.wx.hot;
  set(X, "kid", { x: -8, f: KF.stand, flip: false, o: 0 });
  let fanning = null;
  if (hot && gm === "gm") {
    frame(X, "gm", EF.fan);
    make(X, "napkin", "napkin", handOf(X, "gm"));
    show(X, "napkin");
    fanning = X.run.fx(nodeEl(X, "napkin").firstElementChild, [{ transform: "rotate(-30deg)" }, { transform: "rotate(30deg)" }, { transform: "rotate(-30deg)" }], { duration: 700, iterations: Infinity });
  }
  await pause(X, 1500);
  await move(X, "kid", { o: 1 }, 600);
  await go(X, "kid", 0, KF.stand, 16);
  await pause(X, 300);
  frame(X, "kid", KF.chin);
  await pause(X, 2500);
  frame(X, "kid", KF.finger);
  const skin = hot ? 6 : 0;
  make(X, "reach", "reach", { x: 11, lift: 13, f: skin, left: true });
  show(X, "reach", 300);
  await pause(X, 600);
  for (let i = 1; i < 6; i++) { frame(X, "reach", skin + i); await pause(X, 440); }
  const g = X.d.data.n[gm], rest = g.f, flip = g.flip;
  for (let i = 0; i < 5; i++) {
    const left = i % 2 === 0;
    set(X, gm, gm === "gm" ? { flip: true, f: left ? (fanning ? EF.fanHeadR : EF.headR) : fanning ? EF.fanHeadL : EF.headL } : { x: g.x + (left ? -1 : 1) });
    await pause(X, 380);
  }
  // the smile: still looking, and the finger goes back
  set(X, gm, { f: gm === "gm" ? (fanning ? EF.fanSmile : EF.smile) : EF.sit, x: g.x });
  for (let i = 4; i >= 0; i--) { frame(X, "reach", skin + i); await pause(X, 200); }
  hide(X, "reach", 250);
  frame(X, "kid", KF.chin);
  await pause(X, 1500);
  set(X, gm, { f: rest, flip });
  await pause(X, 2500);
  await move(X, "kid", { o: 0 }, 700);
  return true;
}
// Call from under the table: the arm up, two marks beside the mouth, below the
// cloth, held long enough to be read.
async function call(X) {
  const box = boxNow(X);
  frame(X, "kid", KF.point);
  const p = place(box, X.d.data, "kid");
  for (let i = 0; i < 2; i++) {
    box.el.insertAdjacentHTML("beforeend", frameHtml(sprites().note, 0, p.x + 30 + i * 16, p.y + 30 - i * 4, { cls: "ep-note", style: "opacity:0;" }));
    const el = box.el.lastElementChild;
    X.run.fx(el, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 1300, delay: i * 200, fill: "both" })
      .finished.then(() => el.remove(), () => el.remove());
  }
  await pause(X, 1500);
}
// Walk to column x with the crown in the raised hand, both moving together.
async function bring(X, id, x) {
  const n = X.d.data.n[id], dx = x - n.x, ms = Math.max(400, Math.abs(dx) * 2 / 34 * 1000);
  frame(X, id, EF.cut);
  set(X, "crownT", { lift: handOf(X, id).lift });
  set(X, "crownT", { x: X.d.data.n.crownT.x + dx }, ms, "linear");
  const legs = X.run.loop(nodeEl(X, id).querySelector("img"), spriteOf(n).w, 520, 4, EF.serveWalk), was = place(boxNow(X), X.d.data, id);
  set(X, id, { x });
  X.run.fx(nodeEl(X, id), [{ transform: tf(was) }, { transform: tf(place(boxNow(X), X.d.data, id)) }], { duration: ms, easing: "linear" });
  await pause(X, ms);
  legs.cancel();
}
async function share(X) {
  const data = X.d.data, L = X.small ? LAYOUT.small : LAYOUT.full, hasGm = !!data.n.gm;
  const finder = hasGm && X.P.finder === "gm" ? "gm" : "kid";
  await pause(X, 1500);
  // the last cut: he steps to the cake, the knife in his fist, and saws
  const cutAt = L.cake + 6;
  await go(X, "father", cutAt, EF.stand, 30);
  set(X, "father", { f: EF.cut, flip: true });
  make(X, "knife", "knife");
  const knife = (f) => {
    frame(X, "father", f);
    const h = handOf(X, "father");
    set(X, "knife", { x: h.x - 1, lift: h.lift - 6 });
  };
  knife(EF.cut);
  show(X, "knife");
  await pause(X, 700);
  for (let i = 0; i < 2; i++) { knife(EF.cutLow); await pause(X, 350); knife(EF.cut); await pause(X, 350); }
  set(X, "cake", { f: 1 });
  await pause(X, 700);
  hide(X, "knife");
  await pause(X, 250);
  frame(X, "father", EF.stand);
  await pause(X, 250);
  // under the table
  frame(X, "kid", KF.stand);
  await pause(X, 250);
  frame(X, "kid", KF.crawl);
  await move(X, "kid", { x: L.under }, 2400);
  frame(X, "kid", KF.floor);
  await pause(X, 600);
  // the slices: each lifted on the server, called, carried to its plate
  const who = ["gm", "sister", "kid", "father"].filter((w) => w !== "gm" || hasGm);
  const atCake = L.cake + 6;
  // where he stands for his server to be over a plate, and which way he faces
  const spot = (to) => (to === "sister" || to === "spare" || (to === "father" && hasGm) ? [L.plates[to] - 23, false] : [L.plates[to] + 6, true]);
  make(X, "server", "server");
  const onServer = async (to, id, call_) => {
    await carry(X, atCake, true);
    set(X, "cake", { f: 2 + to });
    serve(X, EF.serveMid);
    make(X, id, "slice", serveAt());
    serve(X, EF.serveMid, id);
    show(X, id, 100);
    await pause(X, 200);
    serve(X, EF.cut, id);
    await pause(X, 250);
    if (call_) await call(X);
  };
  const serveAt = () => ({ x: X.d.data.n.server.x - 6, lift: 12 });
  const setDown = async (id) => {
    for (const f of [EF.serveMid, EF.reach]) { serve(X, f, id); await pause(X, 130); }
    set(X, id, { lift: 12 });
    await pause(X, 250);
    serve(X, EF.serveMid);
    await pause(X, 100);
    serve(X, EF.cut);
  };
  set(X, "father", { flip: true });
  serve(X, EF.cut);
  show(X, "server", 200);
  for (const [i, to] of who.entries()) {
    await onServer(i, "slice-" + to, true);
    // the grandmother makes room for him on the way to the child's plate
    if (to === "kid" && hasGm) await go(X, "gm", 36, EF.rest, 50);
    const [x, flip] = spot(to);
    await carry(X, x, flip, "slice-" + to);
    await setDown("slice-" + to);
    if (to === "kid" && hasGm) { await carry(X, atCake, true); await go(X, "gm", L.gm, EF.rest, 50); set(X, "gm", { flip: false }); }
    frame(X, "kid", KF.floor);
  }
  // the fifth, apart, on the blue-rimmed plate
  await onServer(who.length, "spare", false);
  const [sx, sflip] = spot("spare");
  await carry(X, sx, sflip, "spare");
  await setDown("spare");
  hide(X, "paper"); // nothing lies on it any more
  await carry(X, atCake, true);
  hide(X, "server");
  await pause(X, 250);
  await go(X, "father", L.father, EF.rest, 30);
  set(X, "father", { flip: true, f: EF.rest });
  // out again and onto the chair
  frame(X, "kid", KF.crawl, { flip: true });
  await move(X, "kid", { x: -1 }, 2200);
  frame(X, "kid", KF.sit, { flip: false });
  await pause(X, 500);
  // all eat, slice in hand: each takes it from the plate, bites, and holds it
  const eaters = who;
  const pose = (w, at) => frame(X, w, at === "down" ? { kid: KF.take, gm: EF.downR, sister: EF.sitDown, father: EF.downL }[w]
    : w === "kid" ? (at ? KF.eat : KF.eatLow) : w === "sister" ? (at ? EF.sitEat : EF.sitEatLow) : at ? EF.eat : EF.eatLow);
  const still = (w) => frame(X, w, w === "kid" ? KF.sit : w === "sister" ? EF.sit : EF.rest);
  for (const w of eaters) { pose(w, "down"); hold(X, w, true); }
  await pause(X, 600);
  for (let i = 0; i < 4; i++) {
    for (const w of eaters) { pose(w, i % 2 === 0); hold(X, w, false, i > 0); }
    await pause(X, 600);
  }
  // the bean
  for (const w of eaters) { pose(w, "down"); hold(X, w, true, true); }
  await pause(X, 500);
  for (const w of eaters) set(X, "slice-" + w, { x: L.plates[w], lift: 12, f: 3 });
  for (const w of eaters) { make(X, "bits-" + w, "crumbs", { x: L.plates[w] + 4, lift: 13 }); show(X, "bits-" + w); }
  for (const w of eaters) if (w !== finder) still(w);
  if (finder === "kid") frame(X, "kid", KF.bean); else frame(X, "gm", EF.raise, { flip: false });
  const atHand = () => { const h = handOf(X, finder); return { x: h.x, lift: h.lift + 1 }; };
  make(X, "bean", "bean", atHand());
  show(X, "bean");
  X.D && diaryMark(X.D, "finds", (X.D.st.finds || 0) + 1);
  await pause(X, 2600);
  pose(finder, "down");
  set(X, "bean", { x: handOf(X, finder).x - 1, lift: 15 });
  await pause(X, 700);
  still(finder);
  // the crown: the father unfolds it, and it goes on the child's head, in
  // somebody's hands all the way
  await go(X, "father", X.d.data.n.crownT.x + 4, EF.stand, 34);
  // the hand comes down on its top edge, over the plates, and rests there
  frame(X, "father", EF.serveMid, { flip: true });
  await pause(X, 700);
  // up off the table in his hand, step by step with it
  for (const f of [EF.cutLow, EF.cut]) {
    frame(X, "father", f);
    set(X, "crownT", { lift: handOf(X, "father").lift }, 0);
    await pause(X, 250);
  }
  set(X, "crownT", { f: 1 });
  await pause(X, 900);
  const setter = hasGm ? "gm" : "father";
  if (hasGm) {
    // he brings it to her
    await bring(X, "father", 52);
    frame(X, "father", EF.reach);
    set(X, "crownT", { lift: handOf(X, "father").lift + 1 });
    await pause(X, 250);
    frame(X, "gm", EF.reach, { flip: false });
    await pause(X, 250);
    set(X, "crownT", handOf(X, "gm", 3, 1), 500);
    await pause(X, 600);
    frame(X, "father", EF.rest);
  }
  const gx = 11;
  if (hasGm) {
    set(X, "gm", { flip: true, f: EF.high });
    set(X, "crownT", underHands(X, "gm", 1), 350);
    await pause(X, 400);
    // both hands before her, the crown on them
    const n = X.d.data.n.gm, dx = gx - n.x, ms = Math.max(400, Math.abs(dx) * 2 / 34 * 1000);
    set(X, "crownT", { x: X.d.data.n.crownT.x + dx }, ms, "linear");
    const legs = X.run.loop(nodeEl(X, "gm").querySelector("img"), spriteOf(n).w, 520, 4, EF.highWalk), was = place(boxNow(X), X.d.data, "gm");
    set(X, "gm", { x: gx });
    X.run.fx(nodeEl(X, "gm"), [{ transform: tf(was) }, { transform: tf(place(boxNow(X), X.d.data, "gm")) }], { duration: ms });
    await pause(X, ms);
    legs.cancel();
  } else await bring(X, "father", gx);
  // the hand takes it up to the head
  frame(X, setter, EF.cutLow);
  set(X, "crownT", { x: gx - 5, lift: 19 }, 500);
  await pause(X, 800);
  set(X, "kid", { crown: true });
  hide(X, "crownT", 150);
  await pause(X, 600);
  // all clap
  set(X, setter, { flip: false });
  for (let i = 0; i < 10; i++) {
    const o = i % 2;
    frame(X, "kid", KF.clap + o);
    frame(X, "father", EF.clap + o);
    if (hasGm) frame(X, "gm", EF.clap + o);
    frame(X, "sister", EF.sitClap + o);
    await pause(X, 330);
  }
  frame(X, "kid", KF.sit);
  if (hasGm) frame(X, "gm", EF.rest);
  frame(X, "father", EF.rest);
  frame(X, "sister", EF.sit);
  await pause(X, 2000);
  return true;
}
async function reign(X) {
  const hasGm = !!X.d.data.n.gm;
  set(X, "kid", { f: KF.sit, x: -2, lift: 0, crown: true });
  await pause(X, 1200);
  await move(X, "kid", { f: KF.up, x: -3, lift: 6 }, 600);
  await pause(X, 900);
  if (hasGm) { frame(X, "gm", EF.bow, { flip: true }); await pause(X, 1500); frame(X, "gm", EF.rest); await pause(X, 400); }
  frame(X, "father", EF.bow, { flip: true });
  await pause(X, 1500);
  frame(X, "father", EF.rest);
  await pause(X, 400);
  frame(X, "sister", EF.sitBow);
  await pause(X, 1800);
  frame(X, "sister", EF.sit);
  await pause(X, 700);
  if (hasGm) frame(X, "gm", EF.bow);
  frame(X, "father", EF.bow);
  frame(X, "sister", EF.sitBow);
  await pause(X, 2500);
  if (hasGm) frame(X, "gm", EF.rest);
  frame(X, "father", EF.rest);
  frame(X, "sister", EF.sit);
  await pause(X, 3000);
  return true;
}
async function clear(X) {
  const L = X.small ? LAYOUT.small : LAYOUT.full, hasGm = !!X.d.data.n.gm;
  set(X, "kid", { f: KF.sleep, x: 4, lift: 0, crown: true });
  await pause(X, 1500);
  // the crumbs from the cloth's corner into his hand: he steps round to the end of the table
  const corner = L.table[1] + (X.small ? 80 : 92);
  await go(X, "father", corner - 1, EF.low, 30);
  set(X, "father", { flip: true, f: EF.low });
  make(X, "corner", "napkin", { x: corner, lift: 11 });
  set(X, "corner", { x: corner, lift: 11 });
  show(X, "corner", 300);
  for (let i = 0; i < 5; i++) {
    make(X, "crumb" + i, "crumbs", { x: corner - 1, lift: 13 });
    set(X, "crumb" + i, { x: corner - 1, lift: 13, o: 1 });
    set(X, "crumb" + i, { x: corner + 1, lift: 9 }, 600);
    await pause(X, 650);
    hide(X, "crumb" + i, 200);
  }
  await pause(X, 600);
  hide(X, "corner", 300);
  frame(X, "father", EF.stand);
  // the shawl round the child's shoulders
  const layer = hasGm ? "gm" : "father";
  if (!hasGm) await go(X, "father", 14, EF.carry, 30);
  set(X, layer, { flip: true, f: EF.carry });
  make(X, "shawl", "shawl", handOf(X, layer, 1, -1));
  set(X, "shawl", handOf(X, layer, 1, -1));
  show(X, "shawl", 500);
  await pause(X, 1800);
  frame(X, layer, EF.reach);
  set(X, "shawl", { x: 10, lift: 11 }, 1400);
  await pause(X, 1800);
  frame(X, layer, EF.rest);
  await pause(X, 5000);
  return true;
}
const SCENE_FNS = { bake, fetch: errand, wait: waitScene, share, reign, clear };

// ---- the cards
const epCards = (run, h) => DECOR.forPass(run.owner).filter((c) => c.width >= MIN_W && c.room >= h && c.top < innerHeight * 0.95);
function choose(cards, own, shop) {
  const others = cards.filter((c) => c.el !== own), list = others.length ? others : cards;
  const wide = shop ? [] : list.filter((c) => c.width >= FULL_W);
  return blankFirst(byTop(wide.length ? wide : list), { w: shop ? SHOP_W : 236, up: (shop ? SHOP_H : EP_H) - 2 })[0] || null;
}
function dataFor(P, wx, width) {
  if (P.shop) return { kind: "shop", scene: P.scene, wx, width, n: shopNodes(P, wx), layoutW: SHOP_W };
  const small = width < FULL_W;
  return { kind: "table", scene: P.scene, wx, width, small, n: tableNodes(P, wx, small), layoutW: (small ? LAYOUT.small : LAYOUT.full).w * 2, lamp: P.scene === "clear" || P.scene === "reign" };
}
// where the scene starts along its box: the middle, the shop with room for him at its door
const offsetOf = (box) => Math.max(0, Math.floor((box.w - (box.data.kind === "shop" ? SHOP_W + 36 : box.data.layoutW)) / 2));
function stage(run, H, P, wx) {
  const kind = P.shop ? "shop" : "table";
  if (H.d && (!propLive(H.d) || !firstBox(H.d) || H.d.data.kind !== kind || firstBox(H.d).card.width !== H.d.data.width)) { DECOR.retire(H.d); H.d = null; }
  if (!H.d) {
    const c = choose(epCards(run, P.shop ? SHOP_H : EP_H), ownCard(run), P.shop); // the box slides to where nothing is written above
    if (!c) return false;
    H.d = run.decorate({
      id: P.shop ? "ep-shop" : "ep-table", zone: "centre-top", h: P.shop ? SHOP_H : EP_H, inset: 0, sink: 2,
      w: Math.min(c.width, P.shop ? 260 : 272),
      pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data: dataFor(P, wx, c.width),
      draw: (box) => { box.data.ox = offsetOf(box); drawScene(run, box); },
    });
  } else {
    // the next sequence: the scene as the part of the day starts it, faded over
    const seq = (H.d.data.seq || 0) + 1;
    Object.assign(H.d.data, dataFor(P, wx, H.d.data.width));
    return fadeFrame(run, H.d, seq, 700, "seq") && !!firstBox(H.d);
  }
  return !!firstBox(H.d);
}

// ---- no card wide enough: a grown-up with the parcel, the child beside
const WALKER = { name: "ep-walker" }, CHILD = { name: "ep-child" }; // data-sf-actor
async function along(C, X, side) {
  const S = sprites(), run = X.run, y = innerHeight - 2;
  const man = C.actor(S[X.wx.out], WALKER.name, {
    cycle: 520,
    dress: (el) => {
      wearFrame(el, S.parcel, 2 + 2 * 12 - (S.parcel.w - 36) / 2 - 8, 2 + 2 * 12, "parcel");
    },
  });
  const sheet = X.wx.hot ? S.kidShort : S.kid;
  const kid = C.actor(sheet, CHILD.name, {
    cycle: 400,
    dress: (el) => { if (X.P.walkCrown) { const [cx, cy] = crownAt(sheet, 1, side < 0); wearFrame(el, S.crown, cx, cy, "crown", 1); } },
  });
  man.carry = EF.carry - 2;
  man.still = EF.carry;
  const from = side > 0 ? -44 : innerWidth + 44;
  C.place(man, from, y, side);
  C.place(kid, from, y, side);
  const pace = X.wx.hurry ? 80 : 52, ms = Math.min(36000, ((innerWidth + 100) / pace) * 1000);
  await Promise.all([C.stroll(man, side, ms), C.wait((48 / pace) * 1000).then((on) => on && C.stroll(kid, side, ms))]);
}

async function epiphanie(run, ctx) {
  const H = run.ep || (run.ep = { d: null, seq: 0 });
  const D = diaryOf(run, "epDate");
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), wx = weatherOf(ctx);
  const X = { run, ctx, P, D, wx };
  const staged = await stage(run, H, P, wx);
  if (run.dead) return;
  if (!staged) {
    const side = H.seq++ % 2 ? -1 : 1;
    await castPass(run, { side, legs: null, stand: 1 }, async (C) => along(C, X, side));
    return run.sleep(2500);
  }
  X.d = H.d;
  X.small = !!H.d.data.small;
  await safe(() => SCENE_FNS[P.scene](X));
  return run.sleep(1800);
}

defineSeason({
  id: "epiphanie-fr",
  name: "Épiphanie",
  since: "0.3.4",
  version: 2,
  aka: ["galette des rois", "fête des Rois", "jour des Rois"],
  cultures: ["france"],
  region: "nationwide",
  date: DATE.weekdayOnOrAfter(1, 2, 0),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: epiphanie,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "morning" },
    decor: { name: "the table with the cake", id: "ep-table", min: 1 },
  },
  internals: { plan, weatherOf, tableNodes, shopNodes, LAYOUT, ART, EF, KF, EP_HAND, choose, galette },
});
} // end of the show's own code
}
