// Skyfolk 0.3.3, show file "stir-up-sunday-gb": built from src/seasons/stir-up-sunday-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "stir-up-sunday-gb";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, PAL, TURN, blankCost, boxesOf, breath, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, frameEl, grid, keepClear, kit, lazyArt, line, onCardEl, out, ownCard, pen, pickCard, puff, px, rise, setFrame, shown, spotNeed, steadyGlowHtml, sweat, windOf } = K;
{ // the show's own code
// stir-up-sunday-gb: Stir-up Sunday, the last Sunday before Advent (United Kingdom; in the morning the ingredients come out, in the afternoon the bowl goes from hand to hand and each of the family stirs with eyes shut to make a wish while a silver coin drops in, at dusk the mixture goes into the pot and steams, in the evening the pot is put away on a shelf)
//
// One kitchen on one card, one decoration, seen from one of its two corners:
//   the table (the small hours to the afternoon), the family behind it;
//   the stove and the dresser (dusk and the evening), a clock on the
//   dresser's counter and a shelf on its top.
// Each corner is 53 art px wide, so it stands on a card of 112 px. Where a
// card has the room and nothing much would be covered, the kitchen door
// stands beside it (71 art px): the custom is indoors, and the weather shows
// in the door's glass. With no card wide enough that has the room above it
// (one row of cards right under the weather strip), or none at all, the
// kitchen stands on the bottom edge of the screen.
//
// The story, by time of day (plan() decides; the unit tests pin it):
//   the small hours "asleep" (the cat under the bare table), dawn "wake"
//   (the empty bowl carried in), morning "gather" (dried fruit, peel,
//   breadcrumbs, sugar and spice brought out, then looked over), afternoon
//   "stir" (mum, the girl, dad and the boy in turn, eyes shut, the spoon the
//   same way round for each; mum drops the coin in after her turn; the bowl
//   goes back along the table), dusk "pot" (the mixture from the bowl into
//   the pot, the lid on), then "steam" (someone comes to look, in turn), the
//   evening "shelve" (the pot carried up to the shelf), then "kept".
// "pot" and "shelve" play once a day: the card keeps what the date has seen.
//
// A scene is a pure function of its time and its turn: state(scene, t, turn),
// and every sequence starts from what the one before it left standing.
// layers() turns a state into the pictures to draw. What only breathes (the
// steam, the weather, the cat asleep) runs on a clock of its own that does
// not stop between sequences.

// ---- art. All frames are in art px on the kitchen's grid; scale 2.
const SU_PAL = {
  ...PAL, S: "#d99a74", P: "#e98f86", // skin's shade, a cheek
  Q: "#efe6d2", q: "#c9bb9c", B: "#4a6fb0", // cream crockery, its shade, the bowl's band
  M: "#6b3d22", m: "#94603a", h: "#3f2416", // the mixture, its light, a dark lump
  G: "#b9c0c8", V: "#e6ebf0", W: "#8a5a34", H: "#b07c4c", // metal, its shine, wood and its light
  I: "#3b3f46", i: "#5d636d", E: "#e07b2a", F: "#f7b23c", // iron, the fire behind the little door
  J: "#8fa89c", j: "#647d72", f: "#6f7884", // the kitchen door and its shade; a coin's dark edge
  R: "#a8402f", t: "#7d2c20", U: "#3d7a57", T: "#2f5e43", X: "#d1a12d", Y: "#a47c1c", Z: "#4f6b95", z: "#394f72", // jumpers and their shade
  K: "#4a4f5c", L: "#343843", // trousers
  A: "#a7aeb8", C: "#6d7580", // cloud
  1: "#232c4d", 2: "#e4a98c", 3: "#9fcdf0", 4: "#d98a62", 5: "#8d97a5", // the sky: night, dawn, day, dusk, grey
  6: "#d8eefb", // frost: ice blue, never the snow's white
};
const W = 53, WIDE = 71, FLOOR = 42, H = FLOOR + 1, PW = 27, PC = 13; // the kitchen's art size, without and with the door; a person's picture and its centre column
const TABLE_Y = 31, STOVE_Y = 29, DRESSER_X = 36, DRESSER_Y = 13, DOOR_X = 55, DOOR_Y = 5;
const SLOT = [8, 20, 32, 44]; // mum, the girl, dad, the boy: their places at the table
const FAMILY = [
  { id: "mum", adult: true, hair: "W", hairL: "H", style: "bun", top: "R", shade: "t", apron: true, legs: "K" },
  { id: "girl", adult: false, hair: "a", hairL: "b", style: "tails", top: "X", shade: "Y", legs: "Z" },
  { id: "dad", adult: true, hair: "h", hairL: "a", style: "short", top: "Z", shade: "z", legs: "L" },
  { id: "boy", adult: false, hair: "b", hairL: "l", style: "tuft", top: "U", shade: "T", legs: "K" },
];
const headTop = (p) => (p.adult ? 6 : 9);

// The head, 17 × 15 (the head itself 11 × 11 in its middle). Frames: 0 eyes
// open, 1 shut and smiling, 2 looking left, 3 right, 4 up (to the right), 5 a yawn.
const FACES = ["open", "shut", "left", "right", "up", "yawn"];
function head(p, face) {
  const g = grid(17, 15), [P, L, V] = pen(g), c = 8, y0 = 3;
  [5, 9, 11, 11, 11, 11, 11, 11, 11, 9, 5].forEach((w, i) => L(c - (w >> 1), c + (w >> 1), y0 + i, "s"));
  V(c + 5, y0 + 4, y0 + 7, "S"); V(c + 4, y0 + 8, y0 + 9, "S"); L(c - 2, c + 2, y0 + 10, "S");
  // hair: the crown and the sides, then each one's own shape
  L(c - 2, c + 2, y0, p.hair); L(c - 4, c + 4, y0 + 1, p.hair); L(c - 5, c + 5, y0 + 2, p.hair);
  V(c - 5, y0 + 3, y0 + 5, p.hair); V(c + 5, y0 + 3, y0 + 5, p.hair);
  L(c - 2, c, y0 + 1, p.hairL);
  if (p.style === "bun") { L(c - 2, c + 2, y0 - 1, p.hair); L(c - 1, c + 1, y0 - 2, p.hair); P(c, y0 - 2, p.hairL); V(c - 5, y0 + 6, y0 + 8, p.hair); V(c + 5, y0 + 6, y0 + 8, p.hair); L(c - 4, c - 2, y0 + 3, p.hair); }
  if (p.style === "tails") { for (const d of [-1, 1]) { V(c + d * 6, y0 + 4, y0 + 9, p.hair); V(c + d * 7, y0 + 5, y0 + 8, p.hair); P(c + d * 6, y0 + 3, "r"); P(c + d * 6, y0 + 4, "r"); } L(c - 4, c + 4, y0 + 3, p.hair); P(c, y0 + 3, "s"); }
  if (p.style === "short") { L(c + 1, c + 4, y0 + 3, p.hair); }
  if (p.style === "tuft") { P(c - 1, y0 - 1, p.hair); P(c + 1, y0 - 1, p.hair); P(c + 2, y0 - 2, p.hair); L(c - 4, c - 1, y0 + 3, p.hair); L(c + 2, c + 4, y0 + 3, p.hair); }
  const ey = y0 + 5, look = face === "left" ? -1 : face === "right" || face === "up" ? 1 : 0, lift = face === "up" ? -1 : 0;
  for (const d of [-1, 1]) {
    const x = c + d * 3 - (d > 0 ? 1 : 0) + look;
    if (face === "shut") { L(c + d * 3 - 1, c + d * 3 + 1, ey + 1, "k"); }
    else if (face === "yawn") { L(x, x + 1, ey + 1, "k"); }
    else { L(x, x + 1, ey + lift, "k"); L(x, x + 1, ey + 1 + lift, "k"); P(x, ey + lift, "n"); }
  }
  P(c - 4, y0 + 7, "P"); P(c + 4, y0 + 7, "P");
  if (face === "yawn") { L(c - 1, c + 1, y0 + 7, "d"); L(c - 1, c + 1, y0 + 8, "d"); }
  else if (face === "shut") { P(c - 2, y0 + 7, "d"); L(c - 1, c + 1, y0 + 8, "d"); P(c + 2, y0 + 7, "d"); }
  else L(c - 1, c + 1, y0 + 8, "d");
  return out(g);
}

// Where the two hands are in a pose, [x from the person's centre, row]
// (l: the hand on the left of the screen, r: on the right). The bowl's sides
// are 7 from its middle; no hand reaches further than that sideways when a
// person stands at rest, stirs or carries, so four fit on the narrow table.
const KNOB = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = (k * Math.PI) / 4; return [Math.round(5 * Math.sin(a)), Math.round(-1.4 * Math.cos(a))]; }); // the spoon's handle, clockwise from the back
const KNOB_Y = 21;
const REST = { l: [-7, 29], r: [7, 29] };
const OUT = [-4, -1, 2, 5, 8], UP = [24, 21, 18, 15, 12]; // the right hand going out to the shelf, then up to it
const POSES = {
  rest: REST,
  "hold-8": { l: REST.l, r: [-1, 27] }, "hold-4": { l: [-11, 27], r: [3, 27] }, hold0: { l: [-7, 27], r: [7, 27] },
  hold4: { l: [-3, 27], r: [11, 27] }, hold8: { l: [1, 27], r: REST.r },
  ...Object.fromEntries(KNOB.map(([x, y], k) => [`stir${k}`, { l: [-7, 27], r: [x + 1, KNOB_Y + y] }])),
  carryBowl: { l: [-7, 23], r: [7, 23] },
  carry2: { l: [-4, 26], r: [4, 26] }, set2: { l: [-4, 30], r: [4, 30] },
  coinUp: { l: [-4, 20], r: [7, 27] }, coinOver: { l: [-4, 22], r: [7, 27] },
  yawn: { l: [-7, 20], r: [7, 20] }, away: { l: [-6, 34], r: [6, 34], hidden: true }, // the hands down behind the table
  lift: { l: [-12, 20], r: [2, 20] }, tip: { l: [-7, 13], r: [-9, 19] }, // the bowl over the pot
  potSide: { l: [-7, 27], r: REST.r }, carryPot: { l: [-7, 27], r: [7, 27] },
  lidOver: { l: [-2, 19], r: REST.r }, lidOn: { l: [-9, 21], r: REST.r },
  // the right hand under the left side of a pot or a lid, out to the shelf and up
  ...Object.fromEntries(OUT.map((x, k) => [`out${k}`, { l: REST.l, r: [x, 27] }])),
  ...Object.fromEntries(UP.map((y, k) => [`up${k}`, { l: REST.l, r: [OUT[4], y] }])),
  warm: { l: [-8, 18], r: REST.r }, point: { l: REST.l, r: [8, 22] }, pointUp: { l: REST.l, r: [7, 17] },
  think: { l: [-1, 18], r: [3, 26] }, sniff: { l: [2, 25], r: [7, 25] }, // a thing held up to the nose
};
const POSE_NAMES = Object.keys(POSES);
const WALKS = ["rest", "carryBowl", "carry2", "carryPot"]; // poses that are also walked
// The body's frames: every pose standing, then each walking pose's two steps.
const BODY_FRAMES = [...POSE_NAMES.map((n) => [n, 0]), ...WALKS.flatMap((n) => [[n, 1], [n, 2]])];
const bodyFrame = (pose, step = 0) => (step ? POSE_NAMES.length + WALKS.indexOf(pose) * 2 + step - 1 : POSE_NAMES.indexOf(pose));
function body(p, [name, step]) {
  const g = grid(PW, H), [P, L, V] = pen(g), pose = POSES[name], c = PC, t = headTop(p) + 11, hip = 33;
  // legs and shoes (the walk: feet apart, then together)
  const spread = [2, 4, 1][step];
  for (const d of [-1, 1]) {
    const foot = c + d * spread;
    for (let y = hip; y <= FLOOR - 2; y++) { const x = Math.round(c + d * 2 + ((foot - c - d * 2) * (y - hip)) / (FLOOR - 2 - hip)); L(x - 1, x + (d > 0 ? 1 : 0), y, p.legs); }
    L(foot - 2, foot + 1, FLOOR - 1, "k"); L(foot - 2, foot + 1, FLOOR, "k");
  }
  // the jumper: shoulders, a shaded right side, a collar
  for (let y = t; y <= hip; y++) { const w = y === t ? 3 : y === t + 1 ? 5 : y < hip - 3 ? 5 : 4; L(c - w, c + w, y, p.top); L(c + w - 1, c + w, y, p.shade); }
  L(c - 2, c + 2, t, "w"); P(c, t + 1, "w");
  if (p.apron) { for (let y = t + 6; y <= hip + 2; y++) L(c - 3, c + 3, y, "Q"); L(c - 3, c + 3, t + 9, "q"); V(c - 3, t + 1, t + 5, "Q"); V(c + 3, t + 1, t + 5, "Q"); }
  // sleeves to the hands, an elbow out to the side
  for (const [side, d] of [["l", -1], ["r", 1]]) {
    const [hx, hy] = pose[side], sx = c + d * 5, sy = t + 2, ex = Math.round((sx + c + hx) / 2) + d * 2, ey = Math.round((sy + hy) / 2) + 1;
    for (const o of [0, 1]) { line(g, sx, sy + o, ex, ey + o, o ? p.shade : p.top); line(g, ex, ey + o, c + hx, hy + o, o ? p.shade : p.top); }
  }
  return out(g);
}
// The hands alone, on the same grid: drawn over the bowl and what they hold.
function hands(p, [name]) {
  const g = grid(PW, H), [, L] = pen(g), pose = POSES[name];
  if (pose.hidden) return out(g);
  for (const side of ["l", "r"]) { const [x, y] = pose[side]; L(PC + x - 1, PC + x + 1, y, "s"); L(PC + x - 1, PC + x, y + 1, "s"); L(PC + x + 1, PC + x + 1, y + 1, "S"); }
  return out(g);
}

// The mixing bowl, 15 × 7, wide open so the mixture shows. Frames: 0 empty,
// 1 with the mixture.
const BOWL = [0, 1].map((k) => {
  const g = grid(15, 7), [P, L] = pen(g), in_ = k ? "M" : "q";
  L(3, 11, 0, "Q"); L(1, 13, 1, "Q"); L(0, 14, 2, "Q"); L(0, 14, 3, "Q");
  L(3, 11, 1, in_); L(1, 13, 2, in_); L(2, 12, 3, in_);
  if (k) { P(3, 2, "h"); P(9, 1, "h"); P(11, 2, "m"); P(5, 1, "m"); P(4, 3, "m"); P(10, 3, "h"); }
  L(1, 13, 4, "B"); L(2, 12, 5, "Q"); L(4, 10, 6, "q"); P(13, 3, "q"); P(12, 5, "q");
  return out(g);
});
// The bowl tipped to the left, 13 × 13, its open side down to the left.
// Frames: 0 the mixture sliding out, 1 the last of it, 2 empty.
const TIP = [0, 1, 2].map((k) => {
  const g = grid(13, 13), [P] = pen(g), nx = -0.8, ny = 0.6;
  for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) {
    const dx = x - 6, dy = y - 6, r = Math.hypot(dx, dy), d = dx * nx + dy * ny;
    if (r > 6.4 || d > 1.2) continue;
    P(x, y, d > -0.9 ? (r > 5.2 ? "Q" : k === 0 || (k === 1 && dy > 0) ? "M" : "q") : d < -2.2 && d > -3.6 ? "B" : d < -5 ? "q" : "Q");
  }
  if (k === 0) { P(4, 4, "m"); P(6, 8, "h"); P(7, 7, "m"); }
  return out(g);
});
// The mixture falling from the bowl into the pot, 7 × 8, two frames.
const FALL = [
  ["...MMM.", "..MMhM.", "..MmMM.", ".MMMMM.", "..MMM..", "..MhM..", ".MMMM..", "..MmM.."],
  ["...MMM.", "..MmMM.", ".MMMM..", "..MhMM.", "..MMMM.", "...MM..", "..MMmM.", "..MMM.."],
];
// The spoon in the bowl, 13 × 8 (row 0 = art row 20): 8 frames, the handle
// and the swirl in the mixture going round.
const SPOON = KNOB.map(([kx, ky]) => {
  const g = grid(13, 8), [P, L] = pen(g), x = 6 + kx, y = 1 + ky, mx = 6 + Math.round(-kx * 0.5), my = 5 + (ky > 0 ? 1 : 0);
  line(g, x, y, mx, my, "G");
  L(x, x + 1, y, "V"); P(6 + Math.round(kx * 0.6), 6, "m"); P(mx - 1, my, "m"); // the swirl: only ever in the full bowl
  return out(g);
});
// The silver coin, 7 × 7: 0 whole, 1 whole with a glint, 2 going under.
const COIN_ART = [
  ["..fff..", ".fVVVf.", "fVCCCGf", "fVCnGGf", "fVCGGGf", ".fGGGf.", "..fff.."],
  ["..fff..", ".fnnVf.", "fnVnCGf", "fnnnCVf", "fVCCnnf", ".fVnnf.", "..fff.."],
  [".......", ".......", ".......", "..fff..", ".fVVVf.", "fVCCCGf", "fVCnGGf"],
];
// The ingredients, 7 × 7, foot on the bottom row: dried fruit, peel,
// breadcrumbs in small dishes, a paper bag of sugar, a jar of spice (5 wide).
const dish = (rows) => [".......", ".......", ...rows, "BQQQQQB", ".qqqqq."];
const ITEMS = {
  fruit: dish([".......", "..hdh..", ".dhrhd."]),
  peel: dish(["....E..", ".E.EFE.", "EFEEFEE"]),
  crumbs: dish([".......", "..lyl..", ".lylyl."]),
  sugar: [".l...l.", ".lllll.", "llllllH", "lnnnnlH", "lnnnnlH", "llllllH", "llllllH"],
  spice: [".....", ".WWW.", ".HHH.", "GmMmG", "GMmMG", "GmMmG", "GGGGG"],
};
// The pot, 14 × 9: 0 covered (a lid with its knob, two handles), 1 open and
// empty, 2 open with the mixture in it. Its lid alone, 14 × 4.
const LID = [["......GG......", "...iiiiiiii...", ".iiiiiiiiiiii.", ".GGGGGGGGGGGG."]];
const POT_BODY = ["IIIIIIIIIIIIII", "I.IiIIIIIIII.I", "I.IiIIIIIIII.I", "..IIIIIIIIII..", "...IIIIIIII..."], NONE = "..............";
const POT = [
  [...LID[0], ...POT_BODY],
  [NONE, NONE, "..iiiiiiiiii..", ".ikkkkkkkkkki.", ...POT_BODY],
  [NONE, NONE, "..iiiiiiiiii..", ".iMmMMhMMmMMi.", ...POT_BODY],
];
// Steam: three soft puffs, each rounder than the one before, white with a
// grey edge, so that they read on a white card and on a dusk sky.
const STEAM = [
  [["..CCC..", ".CVnVC.", ".CnnVC.", "..CCC.."]],
  [["..CCCC...", ".CVnnVCC.", "CVnnnnVVC", "CVVnnVVAC", ".CCAAACC.", "...CCC..."]],
  [["...CCCC...", ".CCVnnVC..", "CVVnnnnVCC", "CVnnnnnVVC", "CAVVnnVVAC", ".CCAAAACC.", "...CCCC..."]],
];
// The stove, 16 × 14, with a steady glow behind its little door.
const STOVE = [(() => {
  const g = grid(16, 14), [P, L, V] = pen(g);
  L(0, 15, 0, "i"); for (let y = 1; y <= 11; y++) L(1, 14, y, "I");
  L(2, 13, 2, "i"); for (let y = 4; y <= 9; y++) L(3, 9, y, "E");
  L(4, 8, 8, "F"); L(5, 7, 7, "F"); V(5, 4, 9, "I"); V(7, 4, 9, "I"); L(2, 10, 3, "i"); L(2, 10, 10, "i");
  P(12, 5, "G"); P(12, 8, "G"); for (const x of [2, 3, 12, 13]) V(x, 12, 13, "I");
  return out(g);
})()];
// The kitchen table, 53 × 12.
const TABLE = [(() => {
  const g = grid(53, 12), [, L, V] = pen(g);
  L(0, 52, 0, "H"); L(0, 52, 1, "W"); L(2, 50, 2, "a");
  for (const x of [2, 3, 49, 50]) V(x, 3, 11, "W");
  return out(g);
})()];
// The dresser, 17 × 30: a shelf on its top, a counter, two cupboard doors.
const DRESSER = [(() => {
  const g = grid(17, 30), [P, L, V] = pen(g);
  L(0, 16, 0, "H"); L(0, 16, 1, "W");
  for (let y = 2; y <= 14; y++) { L(2, 14, y, "a"); L(0, 1, y, "W"); L(15, 16, y, "W"); }
  L(0, 16, 15, "H"); L(0, 16, 16, "W");
  for (let y = 17; y <= 27; y++) L(0, 16, y, "W");
  for (const x of [1, 9]) { for (let y = 19; y <= 26; y++) L(x, x + 6, y, "b"); L(x, x + 6, 19, "H"); V(x, 19, 26, "H"); }
  P(6, 22, "Q"); P(10, 22, "Q"); L(0, 2, 28, "a"); L(14, 16, 28, "a"); L(0, 2, 29, "a"); L(14, 16, 29, "a");
  return out(g);
})()];
// The kitchen door, 16 × 38, as tall as the grown-ups: a glazed upper half
// (the window goes there), a brass handle on its plate, two panels, a sill.
const DOOR = [(() => {
  const g = grid(16, 38), [P, L, V] = pen(g);
  for (let y = 0; y < 38; y++) { L(1, 14, y, "J"); P(0, y, "j"); P(15, y, "j"); }
  L(0, 15, 0, "j");
  for (const x of [2, 8]) { L(x, x + 5, 23, "j"); L(x, x + 5, 34, "j"); V(x, 23, 34, "j"); V(x + 5, 23, 34, "j"); }
  V(13, 17, 21, "Y"); L(10, 13, 18, "X"); P(13, 17, "X");
  L(0, 15, 36, "W"); L(0, 15, 37, "a");
  return out(g);
})()];
// The door's glass, 14 × 13: the sky (night, dawn, day, dusk, grey) behind a frame,
// then what the weather does in it on a clear overlay (two
// frames each), with the sun high, the sun low at the sill, or the moon.
const SKY = ["1", "2", "3", "4", "5"].map((c) => {
  const g = grid(14, 13), [, L] = pen(g);
  for (let y = 0; y < 13; y++) L(0, 13, y, y === 0 || y === 12 ? "W" : c);
  for (let y = 1; y < 12; y++) { g[y][0] = "W"; g[y][13] = "W"; }
  return out(g);
});
const KINDS = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "windy", "exceptional"];
function cloud(P, L, x, y, ch) { L(x + 2, x + 4, y, ch); L(x + 1, x + 6, y + 1, ch); L(x, x + 7, y + 2, ch); }
const ORBS = ["day", "low", "moon"];
function weatherPane(kind, at, f) {
  const g = grid(14, 13), [P, L, V] = pen(g);
  const orb = () => {
    if (at === "low") { L(4, 5, 7, "F"); L(3, 6, 8, "F"); for (const y of [9, 10, 11]) L(2, 7, y, "y"); }
    else if (at === "moon") { L(8, 9, 2, "V"); L(7, 8, 3, "V"); L(7, 8, 4, "V"); L(8, 9, 5, "V"); P(3, 3, "n"); P(5, 8, "n"); P(11, 8, "n"); }
    else { L(8, 9, 2, "y"); for (let y = 3; y <= 4; y++) L(7, 10, y, "y"); L(8, 9, 5, "y"); }
  };
  if (kind === "clear") { orb(); if (at === "day") { P(3 + f, 8, "n"); P(4 + f, 8, "n"); } }
  if (kind === "partly") { orb(); cloud(P, L, 2 + f, 5, "w"); }
  if (kind === "cloudy") { cloud(P, L, 1 + f, 2, "A"); cloud(P, L, 5 - f, 6, "w"); L(1, 12, 10, "A"); }
  if (kind === "rain" || kind === "storm") {
    const heavy = kind === "storm";
    cloud(P, L, 1, 1, heavy ? "C" : "A"); cloud(P, L, 5, 2, heavy ? "C" : "A"); if (heavy) L(1, 12, 1, "C");
    for (let x = 2; x <= 11; x += heavy ? 2 : 3) for (let y = 5 + ((x + f * 2) % 4); y <= 10; y += 4) { P(x, y, "v"); P(heavy ? x - 1 : x, y + 1, "u"); }
  }
  if (kind === "snow") { cloud(P, L, 2, 1, "A"); for (const [x, y] of [[2, 5], [6, 4], [10, 6], [4, 8], [8, 8], [11, 3]]) P(x + (f && y % 2), Math.min(10, y + f), "n"); L(1, 12, 11, "n"); L(3, 7, 10, "n"); }
  if (kind === "fog") for (let y = 2; y <= 10; y += 2) { L(1 + ((y / 2 + f) % 3), 10 + ((y / 2 + f) % 3), y, "w"); L(1, 12, y + 1, "A"); }
  if (kind === "windy") { line(g, 1, 10, 7, 6 + f, "a"); line(g, 7, 6 + f, 11, 5 + f, "a"); P(6, 5 + f, "e"); P(9, 4 + f, "e"); for (const [x, y] of [[3, 3], [8, 9], [10, 2]]) P(x + f * 2, y + f, "l"); L(2 + f, 6 + f, 2, "w"); L(6 - f, 9 - f, 8, "w"); }
  if (kind === "exceptional") { for (let y = 2; y <= 10; y++) for (let x = 1; x <= 12; x++) if ((x + y * 3 + f * 2) % 5 === 0) P(x, y, "l"); L(1, 12, 10, "l"); L(1, 12, 11, "b"); }
  // the glazing bars
  V(7, 1, 11, "W"); L(1, 12, 6, "W");
  return out(g);
}
const WEATHER = KINDS.flatMap((k) => ORBS.flatMap((at) => [0, 1].map((f) => weatherPane(k, at, f))));
const weatherFrame = (kind, at, f) => (KINDS.indexOf(kind) * ORBS.length + ORBS.indexOf(at)) * 2 + f;
// The frost, a touch in each corner of the glass, behind what the weather does.
const FROST = [(() => {
  const g = grid(14, 13), [P] = pen(g);
  for (const [x, y, dx, dy] of [[1, 1, 1, 1], [12, 1, -1, 1], [1, 11, 1, -1], [12, 11, -1, -1]]) { P(x, y, "6"); P(x + dx, y, "6"); P(x, y + dy, "6"); }
  return out(g);
})()];
// The clock, 9 × 9: eight places of its long hand.
const CLOCK = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
  const g = grid(9, 9), [P, L] = pen(g), a = (k * Math.PI) / 4;
  [3, 5, 7, 7, 7, 5, 3].forEach((w, i) => L(4 - (w >> 1), 4 + (w >> 1), 1 + i, "Q"));
  line(g, 4, 4, 4 + Math.round(3 * Math.sin(a)), 4 - Math.round(3 * Math.cos(a)), "k"); line(g, 4, 4, 5, 5, "r"); P(4, 4, "k");
  return out(g);
});
// The lantern on the ledge over the door, 7 × 5: 0 unlit, 1 lit.
const LAMP = [0, 1].map((f) => ["..RRR..", ".RRRRR.", f ? ".tFyFt." : ".tqqqt.", f ? ".tyyyt." : ".tqQqt.", ".RRRRR."]);
// The cat, 15 × 9: 0 and 1 curled asleep (breathing), 2 stretching.
const CAT = [
  ["...............", "...............", ".E...E.........", ".EE.EE.........", ".EEEEE.ttEtt...", "EEEEEEEEtEEtEE.", "EkkEkkEEEEEEEEt", "EEEPEEEEEEEEEtt", ".QQQEtttttttttt"],
  ["...............", ".E...E.........", ".EE.EE..tEt....", ".EEEEEEEtEEtE..", "EEEEEEEEtEEtEE.", "EkkEkkEEEEEEEEE", "EEEEEEEEEEEEEEt", "EEEPEEEEEEEEEtt", ".QQQEtttttttttt"],
  [".............t.", ".E...E.......t.", ".EE.EE......tt.", ".EEEEE......E..", "EEkEkEEEEEEEE..", "EEEPEEtEEtEEE..", ".QQQEEEEEEEEE..", "..EE.E...E..EE.", "..QQ.QQ..QQ.QQ."],
];
// The wish: a small star, 0 small, 2 full.
const STAR = [[".......", "...y...", "..yny..", "...y...", "......."], ["...y...", "...y...", "..yny..", "...y...", "...y..."], ["...y...", "..yny..", "yynnnyy", "..yny..", "...y..."]];
const DROP = [["g.", "nv", "vu"]];
const SPLASH = [[".m.....m.", "...m.m...", "m.......m"]];

const art = (frames, o) => ({ frames, pal: SU_PAL, ...o });
const ART = {
  ...Object.fromEntries(FAMILY.flatMap((p) => [
    [p.id, art(BODY_FRAMES.map((f) => body(p, f)))],
    [`${p.id}Head`, art(FACES.map((f) => head(p, f)))],
    [`${p.id}Hands`, art(BODY_FRAMES.map((f) => hands(p, f)))],
  ])),
  bowl: art(BOWL), tip: art(TIP), fall: art(FALL, { ring: false }), spoon: art(SPOON), coin: art(COIN_ART),
  ...Object.fromEntries(Object.entries(ITEMS).map(([k, v]) => [k, art([v])])),
  pot: art(POT), lid: art(LID), ...Object.fromEntries(STEAM.map((f, i) => [`steam${i}`, art(f, { ring: false })])),
  stove: art(STOVE), table: art(TABLE), dresser: art(DRESSER), door: art(DOOR),
  sky: art(SKY), weather: art(WEATHER, { ring: false }), frost: art(FROST, { ring: false }), clock: art(CLOCK), lamp: art(LAMP), cat: art(CAT),
  star: art(STAR), drop: art(DROP, { ring: false }), splash: art(SPLASH, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const PHASES = ["asleep", "wake", "gather", "stir", "steam", "kept"]; // by cell: the small hours … the evening
const OPENS = { steam: ["pot", "potted"], kept: ["shelve", "shelved"] }; // what comes first, once a day, and its mark
const TABLE_SCENES = ["asleep", "wake", "gather", "stir"]; // the others are at the stove
const SKY_AT = [0, 1, 2, 2, 3, 0]; // the glass's sky by cell
function weatherKind(ctx) {
  const f = ctx.family;
  if (f === "rain" || f === "storm" || f === "snow" || f === "fog" || f === "exceptional") return f;
  return windOf(ctx) >= 2 ? "windy" : f;
}
// st: what the date has seen (diaryOf): { potted, shelved }.
function plan(ctx, st) {
  const c = cell(ctx), kind = weatherKind(ctx), grey = !["clear", "partly", "windy"].includes(kind), night = c === 0 || c === 5;
  const scene = PHASES[c], [opener, mark] = OPENS[scene] || [];
  return {
    cell: c, scene, opener: opener && !(st && st[mark]) ? opener : null, kind,
    // a low sun at dawn and dusk; the moon at night, and once Home Assistant calls it a clear night
    orb: night || (ctx.condition === "clear-night" && (c === 1 || c === 4)) ? "moon" : c === 1 || c === 4 ? "low" : "day",
    sky: grey && !night ? 4 : SKY_AT[c],
    frost: ctx.band === "freezing", sweat: ctx.band === "hot",
    lamp: evening(ctx), // the room's lamp: never for the fog outside
  };
}
// Does this scene carry on from what the last one left standing (else the
// one picture fades over the other)?
const NEXT = { pot: "steam", shelve: "kept" };
const follows = (last, scene) => (last === scene && !NEXT[scene]) || NEXT[last] === scene;

// ---- the scenes (pure): state(scene, t, turn) → who is where and what they
// hold. turn: how many times the scene has played before (0 the first).
const PHASE = 150, ROUNDS = 2; // ms a spoon's eighth of a turn; turns each
const TURN = { grip: 400, stir: ROUNDS * 8 * PHASE, smile: 500, pass: 900 }; // one person's turn
const STIR_FROM = 900; // the family at their places
const COIN = { up: 1700, fall: 700, sink: 400, stir: 8 * PHASE };
const COIN_MS = Object.values(COIN).reduce((a, b) => a + b, 0);
// mum stirs, drops the coin in, and only then does the bowl move on
const turnStart = (i) => STIR_FROM + i * (TURN.grip + TURN.stir + TURN.smile + TURN.pass) + (i ? COIN_MS : 0);
const COIN_FROM = turnStart(0) + TURN.grip + TURN.stir + TURN.smile;
const COIN_END = COIN_FROM + COIN_MS;
const BACK = 800; // the bowl back along the table, one place at a time
const BACK_FROM = turnStart(3) + TURN.grip + TURN.stir + TURN.smile;
const WALK = 45; // ms a px
const STOVE_POT = [8, 28], SHELF_POT = [44, 12]; // the pot's middle and foot
const BOWL_Y = 30; // the bowl's foot on the table
const BY_STOVE = 22, BY_SHELF = 29, GUEST = 34, WAY_IN = 44; // where mum stands at the stove and at the dresser, who comes to look, and where people come in
const who = (i, x, o = {}) => ({ i, x: Math.round(x), pose: "rest", step: 0, face: "open", op: 1, ...o });
const blink = (t, i) => t > 1000 && (t % 3700) > 3550 - i * 400 && (t % 3700) < 3700 - i * 400;
const ease = (t, from, ms) => Math.max(0, Math.min(1, (t - from) / ms));
const lerp = (a, b, k) => Math.round(a + (b - a) * k);
const during = (t, a, b) => t >= a && t < b;
// The last of [[from, value], …] that has begun by t (else undefined).
const stage = (t, list) => { let v; for (const [from, x] of list) if (t >= from) v = x; return v; };
// A walk from x0 to x1 starting at from: where, and the step while moving.
function walking(t, from, x0, x1, pace = WALK) {
  const ms = Math.max(1, Math.abs(x1 - x0) * pace), k = ease(t, from, ms);
  return { x: lerp(x0, x1, k), step: k > 0 && k < 1 ? 1 + (Math.floor((t - from) / 180) % 2) : 0, done: k >= 1, end: from + ms };
}
// The bowl from hand to hand: one place on, in four steps.
const PASS = [0, 4, 8, 12], GIVE = ["hold0", "hold4", "hold8", "rest"], TAKE = ["rest", "hold-8", "hold-4", "hold0"];
const GIVE_BACK = ["hold0", "hold-4", "hold-8", "rest"], TAKE_BACK = ["rest", "hold8", "hold4", "hold0"];
const passing = (t, from, ms) => Math.max(0, Math.min(3, Math.floor((t - from) / (ms / 4))));

// Dusk: the mixture into the pot. Mum holds the bowl over it, the girl takes
// the empty bowl away, mum fetches the lid from the shelf; then it steams.
const POT_AT = { lift: 1300, tip: 1700, fall: 2100, last: 3300, empty: 3900, down: 4300, chest: 4700, low: 5000, pass: 5300, away: 6500 };
const LID_FROM = 7700, LID_STEP = 170, LID_WALK = 70;
const LID_AT = LID_FROM + (BY_SHELF - BY_STOVE) * LID_WALK + 300; // at the shelf, the hand going up
const LID_HELD = LID_AT + 5 * LID_STEP + 250; // the lid in the hand, coming down
const LID_BACK = LID_HELD + 10 * LID_STEP + 200; // back to the stove
const LID_ON = LID_BACK + (BY_SHELF - BY_STOVE) * LID_WALK + 350;
const POT_DONE = LID_ON + 400; // the lid is on
// The evening: the pot from the stove up to the shelf.
const SHELVE_WALK = 3000, SHELVE_OUT = SHELVE_WALK + (BY_SHELF - BY_STOVE) * 80 + 300, SHELVE_UP = SHELVE_OUT + 5 * 220 + 200;
const SHELVED = SHELVE_UP + 4 * 300; // it stands on the shelf
const KEPT = [20, 31]; // mum and the boy, looking up at it
const DUR = {
  asleep: 12000, wake: 12000, gather: 17900, stir: BACK_FROM + 3 * BACK + 900,
  pot: POT_DONE + 3200, steam: 15000, shelve: SHELVED + 5000, kept: 13000,
};
// Who comes to look at the pot at dusk, turn and turn about.
const GUESTS = [3, 2, 1];
const STATES = {
  asleep: () => ({ cat: "sleep" }),
  wake(t, turn) {
    const bowl = (x, y) => ({ x, y, full: false, spoon: null });
    if (turn > 0) {
      // the bowl stands there and mum waits for the day: she yawns and sets
      // the bowl straight, or thinks it over; the cat stretches
      const odd = turn % 2, m = who(0, SLOT[2], { face: blink(t, 0) ? "shut" : "open" });
      if (odd ? during(t, 3000, 4800) : during(t, 7000, 8800)) m.pose = m.face = "yawn";
      else if (during(t, 5500, 6700) || (odd && during(t, 8000, 9500))) m.face = "left";
      if (odd ? during(t, 9800, 11200) : during(t, 2200, 4500)) m.pose = odd ? "hold0" : "think";
      return { people: [m], cat: (odd ? during(t, 7500, 10000) : during(t, 9200, 11200)) ? "stretch" : "sleep", bowl: bowl(SLOT[2], BOWL_Y) };
    }
    const w = walking(t, 1200, WAY_IN, SLOT[2], 90), set = w.end + 500, m = who(0, w.x, { step: w.step, op: ease(t, 500, 600) }), down = t >= set;
    m.pose = !down ? "carryBowl" : t < set + 500 ? "hold0" : during(t, set + 2200, set + 4000) ? "yawn" : "rest";
    m.face = m.pose === "yawn" ? "yawn" : blink(t, 0) ? "shut" : "open";
    return { people: [m], cat: during(t, 8000, 10500) ? "stretch" : "sleep", bowl: { ...bowl(w.x, down ? BOWL_Y : 26), op: m.op } };
  },
  gather(t, turn) {
    // [who, when, where, the things carried: name, x from the middle]
    const list = [[0, 500, SLOT[0], [["bowl", 0]]], [1, 3700, SLOT[1], [["fruit", -1], ["peel", 7]]], [2, 6900, 34, [["crumbs", 1]]], [3, 10100, SLOT[3], [["sugar", -1], ["spice", 6]]]];
    const people = [], items = [];
    let bowl = null;
    if (turn > 0) {
      // everything stands on the table and is looked over: the boy holds up
      // the spice and dad the breadcrumbs, or the girl the peel and mum the bowl
      const odd = turn % 2, i = odd ? 3 : 1, name = odd ? "spice" : "peel", up = during(t, 3000, 8000);
      const j2 = odd ? 2 : 0, lift = !during(t, 10300, 14600) ? 0 : during(t, 10550, 14350) ? 2 : 1; // the second thing: in hand, then up
      for (const [j, , x, things] of list) {
        const p = who(j, x, { pose: "away", face: blink(t, j) ? "shut" : "open" });
        if (up) {
          if (j === i) { p.pose = "sniff"; p.face = during(t, 4000, 6000) ? "shut" : "open"; }
          else p.face = j < i ? "right" : "left";
        } else if (lift) {
          if (j === j2) p.pose = lift === 2 ? (odd ? "carry2" : "carryBowl") : odd ? "set2" : "hold0";
          else if (during(t, 10900, 13600)) p.face = j < j2 ? "right" : "left";
        }
        people.push(p);
        for (const [n, dx] of things) {
          const y = j === j2 && lift === 2 ? 26 : BOWL_Y;
          if (n === "bowl") bowl = { x: x + dx, y, full: false, spoon: null };
          else items.push({ name: n, x: x + dx, y: up && n === name ? 27 : y });
        }
      }
      return { people, items, bowl };
    }
    for (const [i, from, x, things] of list) {
      if (t < from) continue;
      const w = walking(t, from + 400, i === 1 ? WAY_IN - 2 : WAY_IN, x), p = who(i, w.x, { step: w.step, op: ease(t, from, 400) }), big = things[0][0] === "bowl";
      p.pose = t < w.end + 250 ? (big ? "carryBowl" : "carry2") : t < w.end + 900 ? (big ? "hold0" : "set2") : "away";
      p.face = blink(t, i) ? "shut" : during(t, 14500, 17000) && i !== 0 ? "left" : "open";
      people.push(p);
      const y = t < w.end + 250 ? 26 : t < w.end + 500 ? 28 : BOWL_Y;
      for (const [name, dx] of things) {
        if (name === "bowl") bowl = { x: w.x + dx, y, full: false, spoon: null, op: p.op };
        else items.push({ name, x: w.x + dx, y, op: p.op });
      }
    }
    return { people, items, bowl };
  },
  stir(t) {
    // no blinking here: shut eyes mean the wish, and nothing else
    const people = FAMILY.map((_, i) => who(i, SLOT[i]));
    const bowl = { x: SLOT[0], y: BOWL_Y, full: true, spoon: 0 };
    people[0].pose = "hold0";
    let star = null, coin = null, splash = false;
    for (let i = 0; i < 4; i++) {
      const a = turnStart(i), stirFrom = a + TURN.grip, stirTo = stirFrom + TURN.stir, passFrom = stirTo + TURN.smile + (i ? 0 : COIN_MS);
      if (t < a) break;
      bowl.x = SLOT[i];
      const p = people[i];
      p.pose = "hold0";
      if (t >= a + 150 && t < stirTo + 100) p.face = "shut";
      if (t >= stirFrom && t < stirTo) {
        const k = Math.floor((t - stirFrom) / PHASE) % 8;
        p.pose = `stir${k}`;
        bowl.spoon = k;
        if (t >= stirFrom + 500) star = { i, x: SLOT[i], rise: Math.min(2, Math.floor((t - stirFrom - 500) / 250)) };
      } else if (t >= stirTo && t < stirTo + TURN.smile) star = { i, x: SLOT[i], rise: 2 };
      if (i < 3 && t >= passFrom && t < passFrom + TURN.pass) {
        // hand to hand: the giver lets go as the taker takes hold
        const k = passing(t, passFrom, TURN.pass);
        bowl.x = SLOT[i] + PASS[k];
        p.pose = GIVE[k];
        people[i + 1].pose = TAKE[k];
      }
    }
    if (t >= COIN_FROM && t < COIN_END) {
      // held up in front of the red jumper, everyone looking, then let go over the bowl
      const p = people[0], c = SLOT[0], fallFrom = COIN_FROM + COIN.up, sinkFrom = fallFrom + COIN.fall, stirFrom = sinkFrom + COIN.sink;
      bowl.spoon = 0; p.face = "open"; star = null;
      if (t < stirFrom) for (const q of people.slice(1)) q.face = "left";
      if (t < fallFrom) { p.pose = "coinUp"; coin = { x: c, y: 20, f: during(t, COIN_FROM + 600, COIN_FROM + 1100) ? 1 : 0 }; }
      else if (t < sinkFrom) { p.pose = "coinOver"; coin = { x: c, y: lerp(20, 26, Math.floor(ease(t, fallFrom, COIN.fall) * 7) / 7), f: 0 }; }
      else if (t < stirFrom) { coin = { x: c, y: 24, f: 2 }; splash = true; }
      else { const k = Math.floor((t - stirFrom) / PHASE) % 8; p.pose = `stir${k}`; bowl.spoon = k; }
    } else if (t >= BACK_FROM) {
      // the bowl goes back from hand to hand, ready for the next turn
      for (let j = 3; j > 0; j--) {
        const from = BACK_FROM + (3 - j) * BACK;
        if (t < from) break;
        const k = passing(t, from, BACK);
        people[j].pose = GIVE_BACK[k];
        people[j - 1].pose = TAKE_BACK[k];
        bowl.x = SLOT[j] - PASS[k];
      }
    }
    return { people, bowl, star, coin, splash };
  },
  pot(t) {
    const A = POT_AT, m = who(0, BY_STOVE), g = who(1, GUEST), s = { people: [m, g], cat: "sleep", pot: { x: STOVE_POT[0], y: STOVE_POT[1], f: t < A.fall + 500 ? 1 : 2 } };
    const full = t < A.last, held = (x, y) => { s.bowl = { x, y, full, spoon: null }; };
    m.face = t < A.down ? "left" : blink(t, 0) ? "shut" : "open";
    g.face = t < A.chest ? "left" : blink(t, 1) ? "shut" : "open";
    if (t < A.lift) { m.pose = "carryBowl"; held(BY_STOVE, 26); }
    else if (t < A.tip || during(t, A.down, A.chest)) { m.pose = "lift"; held(BY_STOVE - 5, 23); }
    else if (t < A.down) {
      m.pose = "tip"; s.tip = t < A.last ? 0 : t < A.empty ? 1 : 2;
      if (during(t, A.fall, A.empty)) s.fall = true;
    } else if (t < A.low) { m.pose = "carryBowl"; held(BY_STOVE, 26); }
    else if (t < A.away) {
      const k = passing(t, A.pass, TURN.pass);
      m.pose = GIVE[k]; g.pose = TAKE[k]; held(BY_STOVE + PASS[k], BOWL_Y);
    } else {
      // the girl takes the empty bowl out
      const w = walking(t, A.away + 200, GUEST, WAY_IN, 80), op = 1 - ease(t, w.end - 300, 500);
      Object.assign(g, { x: w.x, step: w.step, pose: "carryBowl", op });
      held(w.x, 26); s.bowl.op = op;
      if (op <= 0) { s.people = [m]; s.bowl = null; }
    }
    // the lid: down from the shelf and onto the pot
    let lid = { x: SHELF_POT[0], y: SHELF_POT[1], up: true };
    if (t >= LID_FROM) { const w = walking(t, LID_FROM, BY_STOVE, BY_SHELF, LID_WALK); m.x = w.x; m.step = w.step; m.face = w.done ? "up" : "open"; }
    if (t >= LID_AT) m.pose = `up${Math.min(4, Math.floor((t - LID_AT) / LID_STEP))}`;
    if (t >= LID_HELD) {
      const k = Math.min(9, Math.floor((t - LID_HELD) / LID_STEP));
      m.pose = k < 5 ? `up${4 - k}` : `out${9 - k}`;
      m.face = "open";
      lid = k < 5 ? { x: SHELF_POT[0], y: UP[4 - k] } : { x: BY_SHELF + OUT[9 - k] + 7, y: 27 };
    }
    if (t >= LID_BACK) { const w = walking(t, LID_BACK, BY_SHELF, BY_STOVE, LID_WALK); m.x = w.x; m.step = w.step; m.pose = "carryPot"; lid = { x: w.x, y: 26 }; }
    if (t >= LID_ON - 200) { m.pose = "lidOver"; m.step = 0; lid = { x: 14, y: 19 }; }
    if (t >= LID_ON) { m.pose = "lidOn"; lid = { x: STOVE_POT[0], y: 23 }; }
    if (t >= POT_DONE) { m.pose = "rest"; m.face = during(t, POT_DONE + 300, POT_DONE + 2400) ? "left" : "open"; }
    if (t >= LID_ON) { s.pot.f = 0; lid = null; }
    s.lid = lid;
    s.steam = ease(t, POT_DONE + 500, 2000);
    return s;
  },
  steam(t, turn) {
    // someone comes to look at the pot, and mum holds a hand to its warmth
    const i = GUESTS[turn % 3], m = who(0, BY_STOVE, { face: blink(t, 0) ? "shut" : "open" }), people = [m];
    const w = walking(t, 1400, WAY_IN, GUEST, 80), o = walking(t, 12000, GUEST, WAY_IN, 80), g = who(i, t < 12000 ? w.x : o.x, { step: w.step || o.step });
    g.op = Math.min(ease(t, 1000, 500), 1 - ease(t, o.end - 300, 500));
    g.face = during(t, 2400, 6500) ? "left" : blink(t, i) ? "shut" : "open";
    let cat = "sleep";
    const warm = i === 2 ? during(t, 8500, 11000) : during(t, 3500, 6500);
    if (warm) { m.pose = "warm"; m.face = "left"; }
    if (i === 3) { // the boy points at the clock
      if (during(t, 7500, 10000)) { g.pose = "point"; g.face = "right"; }
      if (during(t, 7900, 10500)) m.face = "right";
    } else if (i === 2) { // dad thinks it over, the cat stretches
      if (during(t, 3500, 6500)) g.pose = "think";
      if (during(t, 6000, 8300)) cat = "stretch";
      if (during(t, 6500, 8300)) g.face = "right";
      if (during(t, 9000, 10500)) g.face = "left";
    } else { // the girl breathes in the steam and is glad
      if (during(t, 4000, 6500)) g.face = "shut";
      if (during(t, 7500, 9500)) g.pose = "yawn";
      if (during(t, 7000, 9500)) m.face = "right";
    }
    if (g.op > 0) people.push(g);
    return { people, steam: 1, cat };
  },
  shelve(t) {
    // mum takes the pot off the stove, carries it along and sets it up on the shelf
    const m = who(0, BY_STOVE), [sx, sy] = STOVE_POT, k = (from) => t >= from, people = [m];
    let pot = { x: sx, y: sy };
    if (k(1200)) m.pose = "potSide";
    if (k(2000)) { m.pose = "carryPot"; pot = { x: lerp(sx, BY_STOVE, ease(t, 2000, 800)), y: sy }; }
    if (k(SHELVE_WALK)) { const w = walking(t, SHELVE_WALK, BY_STOVE, BY_SHELF, 80); m.x = w.x; m.step = w.step; pot = { x: w.x, y: sy }; }
    if (k(SHELVE_OUT)) { const j = Math.min(4, Math.floor((t - SHELVE_OUT) / 220)); m.pose = `out${j}`; pot = { x: BY_SHELF + OUT[j] + 7, y: 28 }; }
    if (k(SHELVE_UP)) { const j = Math.min(4, Math.floor((t - SHELVE_UP) / 300)); m.pose = `up${j}`; pot = { x: SHELF_POT[0], y: UP[j] }; }
    if (k(SHELVED + 700)) m.pose = "rest";
    if (k(SHELVED + 1200)) { const w = walking(t, SHELVED + 1200, BY_SHELF, KEPT[0], 80); m.x = w.x; m.step = w.step; }
    if (k(SHELVED + 2200)) people.push(who(3, KEPT[1], { op: ease(t, SHELVED + 2200, 700) }));
    if (blink(t, 0)) m.face = "shut";
    if (during(t, SHELVED + 700, SHELVED + 1200) || during(t, SHELVED + 2300, SHELVED + 4300)) for (const p of people) p.face = "up";
    return { people, pot, steam: 1 - ease(t, 0, 1800), cat: "sleep" };
  },
  kept(t, turn) {
    const people = [who(0, KEPT[0]), who(3, KEPT[1])], [m, b] = people, n = turn % 3;
    for (const p of people) p.face = blink(t, p.i) ? "shut" : during(t, 1800, 6000) || during(t, 9500, 12000) ? "up" : "open";
    if (n === 0 && during(t, 7000, 8800)) b.pose = b.face = "yawn";
    if (n === 0 && during(t, 7600, 9200)) m.face = "right";
    if (n === 1 && during(t, 3000, 5500)) b.pose = "pointUp";
    if (n === 1 && during(t, 6500, 8800)) { m.face = "right"; b.face = "left"; } // a look at each other: it is done
    if (n === 2 && during(t, 6500, 9000)) for (const p of people) p.face = "right";
    if (n === 2 && during(t, 2500, 5000)) m.pose = "think";
    const cat = (n === 2 && during(t, 6500, 9000)) || (n === 1 && during(t, 9300, 11800)) || (n === 0 && during(t, 2500, 5000));
    return { people, pot: { x: SHELF_POT[0], y: SHELF_POT[1] }, cat: cat ? "stretch" : "sleep" };
  },
};
function state(scene, t, turn = 0) {
  const s = STATES[scene](Math.max(0, Math.min(DUR[scene], t)), turn);
  const pot = TABLE_SCENES.includes(scene) ? null : { x: STOVE_POT[0], y: STOVE_POT[1], f: 0 };
  return { people: [], items: [], bowl: null, tip: null, fall: false, lid: null, steam: 0, star: null, coin: null, splash: false, cat: null, ...s, pot: pot && { ...pot, ...s.pot } };
}

// ---- the pictures of a moment, back to front: [{ key, sp, f, x, y, op }]
// (x, y: art px of the frame's top left; the ring outline is one px more).
// P.door: the door stands beside it. amb: the clock of what only breathes.
const PUFFS = 4, PUFF_MS = 3600;
function layers(P, scene, t, turn = 0, amb = t) {
  const s = state(scene, t, turn), tick = Math.floor(amb / 400) % 2, table = TABLE_SCENES.includes(scene), L = [];
  const add = (key, sp, f, x, y, op = 1) => { if (op > 0) L.push({ key, sp, f, x, y, op }); };
  const foot = (key, sp, f, cx, fy, op) => { const fr0 = ART[sp].frames[0]; add(key, sp, f, cx - (fr0[0].length >> 1), fy - fr0.length + 1, op); };
  if (P.door) {
    add("door", "door", 0, DOOR_X, DOOR_Y);
    add("sky", "sky", P.sky, DOOR_X + 1, DOOR_Y + 2);
    if (P.frost) add("frost", "frost", 0, DOOR_X + 1, DOOR_Y + 2); // behind the weather, so it hides none of it
    add("weather", "weather", weatherFrame(P.kind, P.orb, tick), DOOR_X + 1, DOOR_Y + 2);
    add("lamp", "lamp", P.lamp ? 1 : 0, DOOR_X + 4, DOOR_Y - 5);
  }
  if (!table) {
    add("dresser", "dresser", 0, DRESSER_X, DRESSER_Y);
    add("clock", "clock", Math.floor(amb / 1500) % 8, DRESSER_X + 4, DRESSER_Y + 6);
  }
  if (s.lid && s.lid.up) foot("lid", "lid", 0, s.lid.x, s.lid.y); // on the shelf, behind whoever stands there
  const bodies = s.people.map((p) => ({ p, f: FAMILY[p.i], frame: bodyFrame(p.pose, p.step), x: p.x - PC }));
  for (const b of bodies) add(`body-${b.f.id}`, b.f.id, b.frame, b.x, 0, b.p.op);
  if (table) add("table", "table", 0, 0, TABLE_Y);
  else add("stove", "stove", 0, 0, STOVE_Y);
  for (const b of bodies) add(`head-${b.f.id}`, `${b.f.id}Head`, Math.max(0, FACES.indexOf(b.p.face)), b.p.x - 8, headTop(b.f) - 3, b.p.op);
  if (s.fall) add("fall", "fall", Math.floor(amb / 160) % 2, STOVE_POT[0] - 4, 16);
  if (s.pot) foot("pot", "pot", s.pot.f, s.pot.x, s.pot.y);
  if (s.lid && !s.lid.up) foot("lid", "lid", 0, s.lid.x, s.lid.y);
  if (s.steam > 0) for (let j = 0; j < PUFFS; j++) {
    // it climbs from the lid, grows, sways a little and thins out
    const k = (amb / PUFF_MS + j / PUFFS) % 1, n = k < 0.25 ? 0 : k < 0.6 ? 1 : 2, a = Math.min(1, k * 8) * Math.min(1, (1 - k) * 1.8) * s.steam;
    foot(`steam-${j}`, `steam${n}`, 0, STOVE_POT[0] + Math.round(1.5 * Math.sin(k * 7 + j)) + (n === 2 ? 1 : 0), 19 - Math.round(k * 13), Math.round(a * 20) / 20);
  }
  for (const it of s.items) foot(`item-${it.name}`, it.name, 0, it.x, it.y, it.op);
  if (s.bowl) {
    foot("bowl", "bowl", s.bowl.full ? 1 : 0, s.bowl.x, s.bowl.y, s.bowl.op);
    if (s.bowl.spoon != null) add("spoon", "spoon", s.bowl.spoon, s.bowl.x - 6, s.bowl.y - 10, s.bowl.op);
  }
  if (s.tip != null) add("tip", "tip", s.tip, STOVE_POT[0] - 5, 6);
  if (s.splash) add("splash", "splash", 0, s.coin.x - 4, 22);
  if (s.coin) add("coin", "coin", s.coin.f, s.coin.x - 3, s.coin.y - 3);
  for (const b of bodies) add(`hands-${b.f.id}`, `${b.f.id}Hands`, b.frame, b.x, 0, b.p.op);
  if (s.cat) add("cat", "cat", s.cat === "stretch" ? 2 : Math.floor(amb / 1300) % 2, table ? 12 : 37, FLOOR - 8);
  if (s.star) add("star", "star", s.star.rise, s.star.x - 3, 2 - Math.min(2, s.star.rise), 1);
  // the heat: a drop on the brow, sliding down the temple
  if (P.sweat) for (const b of bodies) add(`sweat-${b.f.id}`, "drop", 0, b.p.x + 4, headTop(b.f) + 3 + (Math.floor(amb / 700 + b.p.i) % 3), b.p.op);
  return L;
}

// ---- the kitchen on its card (one decoration), or on the screen's bottom edge
const INSET = 1, SINK = 4, BOX_H = (H + 2) * 2, UP_PX = BOX_H - SINK; // the box holds the outlines too
const boxW = (door) => ((door ? WIDE : W) + 2) * 2;
const ROOM = { narrow: boxW(false) + 2 * INSET, wide: boxW(true) + 2 * INSET }; // the narrowest cards for the kitchen, and for the kitchen with its door
const SLIGHT = 300; // covering no more than this (px², text and icons in full) is next to nothing: the door may come too
function paintBox(S, el, data) {
  const list = layers(data.plan, data.scene, data.t, data.turn, data.amb), old = new Map([...el.children].filter((n) => n.dataset.k).map((n) => [n.dataset.k, n]));
  let prev = null;
  for (const l of list) {
    const sp = S[l.sp], ring = ART[l.sp].ring === false ? 0 : 1;
    let n = old.get(l.key);
    if (n && n.dataset.sp !== l.sp) { n.remove(); old.delete(l.key); n = null; } // a puff grown to the next picture
    if (!n) { n = frameEl(sp, l.f, 0, 0, { attrs: `data-k="${l.key}" data-sp="${l.sp}" data-f="${l.f}"` }); }
    old.delete(l.key);
    const tf = `translate(${(l.x + 1 - ring) * 2}px,${(l.y + 1 - ring) * 2}px)`;
    if (n.style.transform !== tf) n.style.transform = tf;
    if (n.style.opacity !== String(l.op)) n.style.opacity = String(l.op);
    if (n.dataset.f !== String(l.f)) { setFrame(n, sp, l.f); n.dataset.f = String(l.f); }
    // keep the drawing order
    const after = prev ? prev.nextSibling : el.firstChild;
    if (n !== after) el.insertBefore(n, after);
    prev = n;
  }
  for (const n of old.values()) n.remove();
  // the two steady glows: the stove's door and the lit lamp
  const glow = (key, on, size, x, y) => {
    let g = el.querySelector(`[data-glow="${key}"]`);
    if (!on) { if (g) g.remove(); return; }
    if (!g) el.insertAdjacentHTML("beforeend", steadyGlowHtml(size, x, y, { opacity: 0.55, attrs: `data-glow="${key}"`, bg: "radial-gradient(circle,rgba(255,180,70,.75),rgba(255,160,60,0) 68%)" }));
  };
  glow("stove", !TABLE_SCENES.includes(data.scene), 24, 15, (STOVE_Y + 8) * 2);
  glow("lamp", data.plan.door && data.plan.lamp, 20, (DOOR_X + 9) * 2 - 1, (DOOR_Y - 1) * 2);
}
// Which card, and with the door or without: the place that covers least of
// what the card above shows. → { c, door } or null: no card is wide enough
// with the whole kitchen's room above it. On one row of cards right under the
// strip a box would be lowered into the card and the family stand on nothing,
// so such cards (the core's stand-ins, never in forPass) are left alone.
function placeFor(run) {
  const cards = DECOR.forPass(run.owner), own = ownCard(run), least = (door) => {
    const need = door ? ROOM.wide : ROOM.narrow, spec = { zone: "centre-top", w: boxW(door), h: BOX_H, inset: INSET, sink: SINK }, spot = spotNeed(spec);
    const fit = cards.filter((c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75 && (c.room != null ? c.room : c.top - KEEP.y) >= UP_PX);
    const cost = Math.min(...fit.map((c) => blankCost(c, spot))), c = pickCard(fit.filter((q) => blankCost(q, spot) <= cost + 1), need, { own, spot: spec });
    return c && { c, door, cost };
  };
  const wide = least(true), narrow = least(false);
  return wide && (!narrow || wide.cost <= Math.max(SLIGHT, narrow.cost)) ? wide : narrow;
}
// On the screen's bottom edge the door comes too where the screen is wide
// enough and no card lies in the kitchen's place (over cards, the smaller one).
function doorOnScreen(run) {
  const foot = Math.min(innerHeight, keepClear(run.owner).floor), half = boxW(true) / 2, mid = innerWidth / 2;
  return innerWidth >= ROOM.wide && !DECOR.forDecor(run.owner).some((c) => c.top < foot && c.top + c.height > foot - BOX_H && c.left < mid + half && c.left + c.width > mid - half);
}
// The kitchen standing on the screen's bottom edge, above a strip that is
// down there; it leaves with the window.
function onScreen(run, data) {
  const floor = keepClear(run.owner).floor, el = document.createElement("div"), w = boxW(data.plan.door);
  el.dataset.sfFixed = "";
  el.dataset.kitchen = "";
  el.style.cssText = `position:absolute;left:50%;bottom:${Number.isFinite(floor) ? Math.max(0, innerHeight - floor) : 0}px;margin-left:-${w / 2}px;width:${w}px;height:${BOX_H}px`;
  run.stage.appendChild(el);
  paintBox(sprites(), el, data);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" });
  run.atEnd(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 1500, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()));
  return { el, data, dead: false };
}
const kitEls = (kit) => (kit.el ? [kit.el] : boxesOf(kit).map((b) => b.el));
const kitOn = (kit) => !!kit && !kit.dead && kitEls(kit).length > 0;
// The kitchen of this window: the one that stands, else a new one opening on data.
function kitchenOn(run, H0, data) {
  if (kitOn(H0.kit)) return H0.kit;
  if (H0.kit && !H0.kit.dead) DECOR.retire(H0.kit);
  const at = placeFor(run), S = sprites();
  data.plan.door = at ? at.door : doorOnScreen(run);
  H0.last = null; // it opens on this scene
  H0.kit = at && run.decorate({
    id: "kitchen", zone: "centre-top", w: boxW(at.door), h: BOX_H, inset: INSET, sink: SINK, pick: onCardEl(at.c.el), grow: fadeIn, leave: fadeOut,
    data, draw: (box) => paintBox(S, box.el, box.data),
  });
  if (H0.kit && H0.kit.dead) return null; // the date has moved on
  if (!kitOn(H0.kit)) { if (H0.kit) DECOR.retire(H0.kit); H0.kit = onScreen(run, data); }
  return H0.kit;
}
// Another scene that does not carry on from the last: the picture as it is
// fades out over the new one, never a cut.
function crossFade(run, kit) {
  const S = sprites();
  for (const el of kitEls(kit)) {
    const was = el.cloneNode(true), o = { duration: 900, easing: "ease-in-out", fill: "forwards" }, gone = () => was.remove();
    for (const n of was.querySelectorAll("[data-k]")) n.removeAttribute("data-k");
    el.parentNode.insertBefore(was, el);
    paintBox(S, el, kit.data);
    run.fx(was, [{ opacity: 1 }, { opacity: 0 }], o).finished.then(gone, gone);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { ...o, fill: "none" });
  }
}

const STEP_MS = 75;
const SEEN = { pot: ["potted", POT_DONE], shelve: ["shelved", SHELVED] }; // the marks, and when what they stand for has happened
// The one painter of a window: it goes on between sequences, so that the
// steam, the weather in the door's glass and the cat's breath never stop.
async function painter(run, H0) {
  const S = sprites();
  while (await run.sleep(STEP_MS)) {
    if (!kitOn(H0.kit)) continue;
    const d = H0.kit.data, now = performance.now(), mark = SEEN[d.scene];
    d.t = Math.min(DUR[d.scene], now - H0.from);
    d.amb = now - H0.born;
    for (const el of kitEls(H0.kit)) paintBox(S, el, d);
    // marked the moment it is seen, never when the sequence ends
    if (mark && d.t >= mark[1] && !H0.D.st[mark[0]] && (H0.kit.el || DECOR.state === "shown")) diaryMark(H0.D, mark[0]);
  }
}
async function play(run, ctx) {
  if (!(await run.settle(900))) return false;
  const H0 = run.sus || (run.sus = { born: performance.now(), turns: {}, D: diaryOf(run, "suDate", { turns: {} }) });
  const P = plan(ctx, H0.D.st), scene = P.opener || P.scene;
  // whose turn it is: at the pot the whole evening's, else this window's
  const turns = TABLE_SCENES.includes(scene) ? H0.turns : H0.D.turns, turn = turns[scene] || 0;
  const now = { plan: { ...P, door: false }, scene, turn, t: 0, amb: performance.now() - H0.born }, had = H0.kit;
  H0.from = performance.now();
  const kit = kitchenOn(run, H0, now);
  if (!kit) return run.sleep(1000);
  turns[scene] = turn + 1;
  if (kit === had) {
    now.plan.door = kit.data.plan.door;
    Object.assign(kit.data, now);
    if (H0.last && !follows(H0.last, scene)) {
      if (TABLE_SCENES.includes(scene)) { kit.data.turn = 0; turns[scene] = 1; }
      crossFade(run, kit);
    }
  }
  H0.last = scene;
  if (!H0.painting) { H0.painting = true; painter(run, H0); }
  for (;;) {
    if (!(await run.sleep(STEP_MS)) || kit.dead) return false;
    if (performance.now() - H0.from >= DUR[scene]) return true;
  }
}

defineSeason({
  id: "stir-up-sunday-gb",
  name: "Stir-up Sunday",
  since: "0.3.4",
  cultures: ["uk"],
  date: DATE.weekdayOnOrAfter(11, 20, 0),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "afternoon" },
    decor: { name: "the kitchen", id: "kitchen", min: 1 },
  },
  internals: { ART, SU_PAL, FAMILY, POSES, KNOB, FACES, KINDS, DUR, SLOT, TURN, turnStart, COIN_FROM, COIN_END, COIN, BACK_FROM, BACK, PHASE, SHELF_POT, STOVE_POT, POT_DONE, SHELVED, SEEN, W, WIDE, H, ROOM, plan, state, layers, weatherKind, follows, headTop },
});
} // end of the show's own code
}
