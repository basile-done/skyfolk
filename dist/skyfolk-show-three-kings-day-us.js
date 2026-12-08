// Skyfolk 0.3.0, show file "three-kings-day-us": built from src/seasons/three-kings-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "three-kings-day-us";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, STOP, WILD, bob, breath, cardLeg, cast, castPass, cell, defineSeason, evening, eyesOf, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, lampsLit, lazyArt, legDir, legOnCard, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, route, routeVia, safe, setDecor, snowTop, steadyGlowHtml, stretchLeg, sway, walkRoute, windOf } = K;
{ // the show's own code
// three-kings-day-us: Three Kings Day (Puerto Rico, 6 Jan; on the eve a child cuts fresh grass into a shoebox and sets it by the bed with a cup, and three saddled horses with their saddle cloths come in the night to eat it; on the day presents stand in the empty box's place, and the family cuts the ring cake and finds the tiny figure)
//
// Día de Reyes in Puerto Rico: on 5 January children cut fresh grass and
// put it in a shoebox under the bed, with a drink beside it, for the
// horses that come in the night; in the morning the grass is gone and
// presents are there. Later the family meets for a meal and a ring cake
// with a tiny figure baked in. The horses walk the cards saddled, with
// their saddle cloths. Each sequence is one scene on one card: the grass
// patch, the child's room, or the table.

// ---- art
const KD_PAL = {
  ...PAL, s: "#c68a5e", N: "#2e1d14", R: "#f2a531", P: "#3f5a8a", D: "#b0386a", W: "#f4f1e8",
  G: "#5fae3c", F: "#8fd05a", E: "#2f7a2f", X: "#c49a62", x: "#9a7444", i: "#c9d2dc",
  B: "#8a5a34", j: "#6a4226", K: "#4a7fc0", J: "#7aa8e0", Y: "#ffd98a", f: "#fff2c4", h: "#d9dde2",
  c: "#f0ece2", C: "#b8b2a4", Q: "#d23c3c", T: "#2f9c8f", Z: "#d9a05a", z: "#a8743a", A: "#9a968e", q: "#5f7590",
};
const pal = (o) => ({ ...KD_PAL, ...o });
// the grass wet with rain, white with frost
const WET_P = pal({ G: "#3f8a2c", F: "#5fae3c", E: "#24602a" });
// (frost: a cold green under white rime, so it reads on a white card and on a dark one)
const FROST_P = pal({ G: "#4f8a6e", F: "#a9d6c2", E: "#3d6b5a" });
// the three horses: a bay with a red cloth, a grey with a blue one, a dark chestnut with a green one
const HORSE_P = [
  pal({ H: "#9a5a2e", I: "#7a4422", M: "#2a1a12", C: "#c0303a", c: "#e8c050", L: "#5a3a22", m: "#5e3a26" }),
  pal({ H: "#e4e0d8", I: "#b8b2a8", M: "#7a7670", C: "#3a6ac0", c: "#f4f1e8", L: "#5a3a22", m: "#8a8480" }),
  pal({ H: "#6a432c", I: "#4a2e1e", M: "#1a120c", C: "#2f8a4a", c: "#e8c050", L: "#3a2616", m: "#3a2418" }),
];

// The child, facing right (20 × 20): o.dy crouched, legs [a, b] | "tuck",
// arm (a path from the shoulder), carry: "empty" | "full" | "gift" (the box
// or a present held in front), snip: 1 open | 2 shut (the scissors low in
// front), munch, arms: "up" (both raised).
const ARMS = {
  side: [[1, 0], [1, 1], [1, 2], [1, 3]], hold: [[1, 1], [2, 2], [3, 2]], low: [[1, 1], [2, 2], [3, 3], [4, 4], [4, 5]],
  snip: [[1, 1], [2, 2], [3, 3], [4, 3]], up: [[1, 0], [1, -1], [2, -2], [2, -3], [2, -4]], reach: [[1, 0], [2, 0], [3, 0], [4, 0]],
  clap: [[1, 1], [2, 1], [3, 0]], fan: [[1, 0], [2, -1], [3, -2], [3, -3]], fan2: [[1, 0], [2, 0], [3, 0]], give: [[1, 0], [2, 0], [3, 0], [4, -1]],
};
function kid(o = {}) {
  const g = grid(20, 20), [P, H] = pen(g), dy = o.dy || 0;
  H(6, 8, dy, "N"); H(5, 9, 1 + dy, "N"); H(4, 9, 2 + dy, "N"); P(4, 3 + dy, "N");
  for (let y = 3; y <= 6; y++) H(5, 9, y + dy, "s");
  P(8, 4 + dy, "k");
  if (o.munch) { P(10, 5 + dy, "s"); P(9, 6 + dy, "a"); }
  for (let y = 7; y <= 11; y++) H(4, 9, y + dy, "R");
  if (dy) { H(4, 10, 16, "P"); H(4, 10, 17, "P"); H(3, 5, 18, "P"); H(8, 10, 18, "P"); H(3, 5, 19, "k"); H(8, 10, 19, "k"); }
  else {
    H(4, 9, 12, "P"); H(4, 9, 13, "P");
    const lg = o.legs || [0, 0];
    if (lg === "tuck") { H(4, 9, 14, "P"); H(4, 5, 15, "P"); H(8, 9, 15, "P"); H(3, 5, 16, "k"); H(8, 10, 16, "k"); }
    else {
      const [a, b] = lg;
      for (let y = 14; y <= 18; y++) { const t = (y - 14) / 4, A = Math.round(a * t), B = Math.round(b * t); H(4 + A, 5 + A, y, "P"); H(8 + B, 9 + B, y, "P"); }
      H(4 + a, 6 + a, 19, "k"); H(8 + b, 10 + b, 19, "k");
    }
  }
  const sy = 8 + dy;
  if (o.arms === "up") { for (const [dx, d2] of ARMS.up) { P(9 + dx, sy + d2, "R"); P(4 - dx, sy + d2, "R"); } P(11, sy - 5, "s"); P(2, sy - 5, "s"); }
  else {
    const path = ARMS[o.arm || "side"];
    path.forEach(([dx, d2], k) => P(9 + dx, sy + d2, k === path.length - 1 ? "s" : "R"));
  }
  if (o.carry) {
    const top = 9 + dy, gift = o.carry === "gift";
    for (let y = top; y <= top + 4; y++) H(11, 16, y, gift ? "Q" : y === top ? "x" : "X");
    if (gift) { for (let y = top; y <= top + 4; y++) P(13, y, "y"); H(11, 16, top + 2, "y"); P(12, top - 1, "y"); P(14, top - 1, "y"); }
    else { P(16, top + 2, "x"); if (o.carry === "full") { H(11, 16, top - 1, "G"); P(12, top - 2, "F"); P(14, top - 2, "G"); P(15, top - 2, "F"); } }
    P(11, top + 2, "s");
  }
  if (o.snip) {
    const y = sy + 4;
    P(15, y, "i"); P(14, y, "k");
    if (o.snip === 1) { P(16, y - 1, "i"); P(16, y + 1, "i"); } else { P(16, y, "i"); P(17, y, "i"); }
  }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// Dark glasses big enough to read at card size (an overlay on the outlined
// grid): a lens two rows deep over the eye, the arm back to the ear, a glint.
const bigShades = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2), [P, H] = pen(g), e = eyesOf(f, true);
  if (e) { const y = e[0] + 1, x = e[2] + 1; H(x - 3, x + 1, y, "k"); H(x - 1, x + 1, y + 1, "k"); P(x + 1, y, "g"); }
  return out(g);
});
// 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 the empty box carried, 9-10 the full box,
// 11-12 snip, 13 dig, 14 bend, 15 cheer, 16-17 a present carried, 18 munch, 19 the figure held up, 20 clap,
// 21 a slip on the frost with the empty box held
const KID = [
  ...W4.map((legs) => ({ legs })), { legs: "tuck", arm: "reach" }, { legs: [-2, 2], arm: "reach" }, {},
  { legs: [-1, 1], arm: "hold", carry: "empty" }, { legs: [1, -1], arm: "hold", carry: "empty" },
  { legs: [-1, 1], arm: "hold", carry: "full" }, { legs: [1, -1], arm: "hold", carry: "full" },
  { dy: 4, arm: "snip", snip: 1 }, { dy: 4, arm: "snip", snip: 2 }, { dy: 4, arm: "low" }, { dy: 3, arm: "low" },
  { arms: "up" }, { legs: [-1, 1], arm: "hold", carry: "gift" }, { legs: [1, -1], arm: "hold", carry: "gift" },
  { munch: 1 }, { arm: "up" }, { arm: "clap" }, { legs: [-3, 3], arm: "hold", carry: "empty" },
].map(kid);
const KF = { stand: 6, empty: 7, full: 9, snip: [11, 12], dig: 13, bend: 14, cheer: 15, gift: 16, munch: 18, up: 19, clap: 20, slip: 21 };

// The grown-up at the table, facing right (18 × 21): hair, a dress, an apron.
function mom(o = {}) {
  const g = grid(18, 21), [P, H] = pen(g);
  H(4, 5, 1, "N"); H(4, 6, 2, "N"); H(7, 11, 1, "N"); P(6, 3, "N"); P(6, 4, "N"); H(3, 4, 3, "N");
  for (let y = 2; y <= 6; y++) H(7, 12, y, "s");
  P(10, 3, "k");
  if (o.munch) { P(13, 4, "s"); P(13, 5, "s"); P(12, 5, "a"); }
  for (let y = 7; y <= 9; y++) H(5, 12, y, "D");
  for (let y = 10; y <= 18; y++) H(y < 14 ? 6 : 5, y < 14 ? 11 : 12, y, "D");
  for (let y = 11; y <= 17; y++) H(10, 12, y, "W");
  const lg = o.legs || [0, 0];
  if (lg === "tuck") H(7, 10, 19, "k");
  else { const [a, b] = lg; P(7 + a, 19, "s"); P(10 + b, 19, "s"); H(6 + a, 7 + a, 20, "a"); H(10 + b, 11 + b, 20, "a"); }
  const path = ARMS[o.arm || "side"];
  path.forEach(([dx, d2], k) => P(11 + dx, 8 + d2, k === path.length - 1 ? "s" : "D"));
  // a folding paper fan in the hand: 1 raised, 2 swept down
  if (o.fan) {
    const [hx, hy] = path[path.length - 1], x = 11 + hx, y = 8 + hy;
    // open upwards (its ribs upright), or swept forward (its ribs flat); red and gold pleats
    const up = o.fan === 1;
    for (let r = 1; r <= 5; r++) {
      const half = Math.min(r - 1, 2, 5 - r + 1);
      for (let k = -half; k <= half; k++) {
        const [dx, dy] = up ? [k, -r] : [r, k];
        if (!up && r > 3) continue;
        P(x + dx, y + dy, k % 2 ? "Y" : "Q");
      }
    }
  }
  if (o.knife) { const [hx, hy] = path[path.length - 1], x = 11 + hx, y = 8 + hy; P(x + 1, y, "a"); if (o.knife === 1) { P(x + 2, y - 1, "i"); P(x + 3, y - 2, "i"); } else { P(x + 2, y + 1, "i"); P(x + 3, y + 2, "i"); } }
  return out(g);
}
// 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 cut, 9 give, 10 munch, 11 the figure held up, 12 clap, 13-14 fan
const MOM = [
  ...W4.map((legs) => ({ legs })), { legs: "tuck", arm: "reach" }, { legs: [-2, 2], arm: "reach" }, {},
  { arm: "give", knife: 1 }, { arm: "low", knife: 2 }, { arm: "give" }, { munch: 1 }, { arm: "up" }, { arm: "clap" }, { arm: "fan", fan: 1 }, { arm: "fan2", fan: 2 },
].map(mom);
const MF = { stand: 6, cut: [7, 8], give: 9, munch: 10, up: 11, clap: 12, fan: [13, 14] };

// A horse, facing right (28 × 22), saddled, with its saddle cloth: the
// head and body drawn as rows (UP: the head carried; GRAZE: the muzzle
// down at a box's rim), the legs drawn per frame. o.legs: the offsets of
// the hoofs [hind, hind, fore, fore] | "tuck"; o.chew: the muzzle a row
// lower.
const HORSE_UP = [
  "......................H.H...",
  "....................MHHHH...",
  "...................MMHHkHH..",
  "..................MMHHHHHHH.",
  ".................MMHHHHHHHHk",
  ".................MMHHH..mmmm",
  "................MMHHHH...mm.",
  "...............MMHHHHH......",
  "..........L...LMMHHHHH......",
  ".......HHHLLLLLHHHHHHH......",
  ".....HHHHcCCCCCcHHHHHH......",
  "...MMHHHHcCCCCCcHHHHHH......",
  "..MMMHHHHcCCCCCcHHHHH.......",
  "..MM.HHHHcccccccHHHHH.......",
  "..MM.HHHHHHHLHHHHHHH........",
  "..MM..IIIIIkkkIIIII.........",
];
const HORSE_GRAZE = [
  "", "", "", "", "", "", "", "",
  "..........L...L.............",
  ".......HHHLLLLLHHHMM........",
  ".....HHHHcCCCCCcHHHHMM......",
  "...MMHHHHcCCCCCcHHHHHMM.....",
  "..MMMHHHHcCCCCCcHHHHHHMM.H..",
  "..MM.HHHHcccccccHHHHHHHMMH..",
  "..MM.HHHHHHHLHHHHHHHHHHHHHH.",
  "..MM..IIIIIkkkIIIII..HHkHHH.",
  "......................HHHHHH",
  "......................HHHHHH",
  ".......................mmmmk",
  ".......................mmmm.",
];
function horse(o = {}) {
  const g = grid(28, 22), [P, H] = pen(g), rows = o.head === "graze" ? HORSE_GRAZE : HORSE_UP;
  // the tail's end
  for (let y = 16; y <= 18; y++) H(2, 3, y, "M");
  const legs = o.legs || [0, 0, 0, 0];
  [6, 9, 16, 19].forEach((x0, k) => {
    const c = k === 1 || k === 2 ? "I" : "H";
    if (legs === "tuck") { const f = k >= 2 ? 1 : -1; H(x0, x0 + 1, 16, c); H(x0 + f, x0 + 1 + f, 17, c); H(x0 + 2 * f, x0 + 1 + 2 * f, 18, "k"); return; }
    const dx = legs[k];
    for (let y = 16; y <= 20; y++) { const X = x0 + Math.round(dx * (y - 16) / 4); H(X, X + 1, y, c); }
    H(x0 + dx, x0 + dx + 1, 21, "k");
  });
  const draw = (r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== ".") P(x, y, r[x]); };
  // chewing: the muzzle a row lower, the head a row longer
  rows.forEach((r, y) => draw(r, o.chew && y >= 18 ? y + 1 : y));
  if (o.chew) draw(rows[17], 18);
  return out(g);
}
const H4 = [[-1, 1, 1, -1], [0, 0, 0, 0], [1, -1, -1, 1], [0, 0, 0, 0]];
// 0-3 walk, 4 jump, 5 slip, 6 stand, 7 graze, 8 chew
const HORSE = [...H4.map((legs) => ({ legs })), { legs: "tuck" }, { legs: [-2, -1, 1, 2] }, {}, { head: "graze" }, { head: "graze", chew: 1 }].map(horse);
const HF = { stand: 6, graze: [7, 8] };
// Snow on a horse's back, mane and head (an overlay on its outlined grid):
// two pixels deep, the outline above the coat whitened too, and a blue-grey
// rim round it so it reads on a white card as well as on a dark one.
function snowBack(frames) {
  return frames.map((f) => {
    const H = f.length, W = f[0].length, g = grid(W + 2, H + 2);
    let top = 0;
    while (top < H && !/[^.]/.test(f[top])) top++;
    const solid = (x, y) => y >= 0 && y < H && x >= 0 && x < W && f[y][x] !== ".";
    for (let x = 0; x < W; x++) {
      let y = 0;
      while (y < H && f[y][x] === ".") y++;
      if (y >= H || y - top > 10) continue;
      g[y][x + 1] = "n"; g[y + 1][x + 1] = "n";
    }
    // the rim: clear cells next to the snow, outside the horse and its outline
    const near = (x, y) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => solid(x - 1 + a, y - 1 + b));
    const rim = [];
    for (let y = 0; y < H + 2; y++) for (let x = 0; x < W + 2; x++) {
      if (g[y][x] !== "." || near(x, y)) continue;
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => g[y + b] && g[y + b][x + a] === "n")) rim.push([x, y]);
    }
    for (const [x, y] of rim) g[y][x] = "q";
    return out(g);
  });
}

// The shoebox (14 × 9): 0 empty, 1-3 filling, 4 emptied (a few blades left).
function shoebox(f) {
  const g = grid(14, 9), [P, H, V] = pen(g);
  for (let y = 3; y <= 8; y++) H(1, 12, y, y === 3 ? "x" : "X");
  V(1, 3, 8, "x"); V(12, 3, 8, "x"); H(4, 9, 6, "x");
  // the lid, leaning on its side
  V(13, 1, 8, "x"); P(12, 1, "x");
  if (f === 0) H(2, 11, 4, "j");
  if (f >= 1 && f <= 3) {
    H(2, 11, 3, "G"); H(2, 11, 4, "E");
    if (f >= 2) { H(2, 11, 2, "G"); [3, 6, 9].forEach((x) => P(x, 1, "F")); }
    if (f >= 3) { H(3, 10, 1, "G"); [2, 5, 8, 11].forEach((x) => P(x, 0, "F")); [4, 7, 10].forEach((x) => P(x, 2, "F")); }
  }
  if (f === 4) { H(2, 11, 4, "j"); P(4, 2, "G"); P(9, 3, "F"); P(0, 8, "G"); }
  return out(g);
}
const BOX = [0, 1, 2, 3, 4].map(shoebox);
// The bed (34 × 16), the headboard on the right: 0 made, empty; 1 the child asleep; 2 sitting up; 3 the blanket turned back.
function bed(f) {
  const g = grid(34, 16), [P, H, V] = pen(g);
  for (let y = 0; y <= 15; y++) H(31, 32, y, "B");
  H(30, 33, 0, "j");
  for (let y = 5; y <= 15; y++) P(1, y, "B");
  H(0, 2, 5, "j");
  for (let y = 9; y <= 11; y++) H(2, 30, y, "B");
  H(2, 30, 12, "j"); V(2, 13, 15, "B"); V(29, 13, 15, "B");
  const kidIn = f === 1 || f === 2;
  H(25, 30, 6, "W"); H(24, 30, 7, "W"); H(24, 30, 8, "W");
  if (f !== 3) for (let y = kidIn ? 6 : 7; y <= 8; y++) H(2, f === 2 ? 20 : 24, y, y === 6 || y === 7 ? "J" : "K");
  else { H(2, 12, 7, "J"); H(2, 12, 8, "K"); H(13, 24, 8, "W"); }
  if (f === 1) { H(24, 27, 4, "N"); H(23, 28, 5, "N"); H(24, 27, 6, "s"); P(24, 5, "s"); P(25, 6, "N"); }
  if (f === 2) {
    H(19, 22, 0, "N"); H(18, 23, 1, "N"); for (let y = 2; y <= 4; y++) H(18, 22, y, "s"); P(18, 2, "N"); P(19, 3, "k");
    for (let y = 5; y <= 8; y++) H(18, 23, y, "R"); P(17, 6, "s");
  }
  [6, 12, 18].forEach((x) => { if (f !== 3 || x < 12) P(x, 8, "J"); });
  return out(g);
}
const BED = [0, 1, 2, 3].map(bed);
// The window (13 × 14): 0 by day, 1 lit, 2 misted, 3 misted and lit, 4 rain on the panes, 5 rain on the lit panes.
function win(f) {
  const g = grid(13, 14), [P, H, V] = pen(g), lit = f % 2 === 1, mist = f === 2 || f === 3, rain = f >= 4;
  const clear = lit ? "Y" : "v", fog = lit ? "W" : "h";
  for (let y = 1; y <= 11; y++) H(1, 11, y, mist && y >= 3 ? fog : clear);
  if (mist) { P(2, 3, clear); P(8, 3, clear); V(3, 5, 11, clear); V(9, 4, 9, clear); }
  if (rain) [[2, 2], [4, 7], [8, 3], [10, 8], [3, 9], [9, 1]].forEach(([x, y]) => { P(x, y, "u"); P(x, y + 1, "u"); });
  H(0, 12, 0, "B"); H(0, 12, 12, "B"); V(0, 0, 12, "B"); V(12, 0, 12, "B"); V(6, 1, 11, "B"); H(1, 11, 6, "B");
  H(0, 12, 13, "A");
  return out(g);
}
const WIN = [0, 1, 2, 3, 4, 5].map(win);
// The patch of grass (26 × 10). cut: 0 tall, 1 half cut, 2 stubble; snow: 0 none, 1 under snow, 2 dug open (snow banked each side).
const TUFTS = [2, 5, 8, 11, 14, 17, 20, 23];
function grass(cut, snow) {
  const g = grid(26, 10), [P, H] = pen(g);
  H(1, 24, 9, "a"); H(0, 25, 8, "E");
  TUFTS.forEach((x, k) => {
    const short = cut === 2 || (cut === 1 && k % 2 === 0), top = short ? 6 : 2 + (k % 3);
    for (let y = top; y <= 7; y++) { P(x, y, y === top ? "F" : "G"); P(x + 1, y + 1, "G"); }
    if (!short) { P(x - 1, top + 1, "G"); P(x + 2, top + 2, "F"); }
  });
  if (snow === 1) { for (let y = 1; y <= 8; y++) H(y < 3 ? 3 : 0, y < 3 ? 22 : 25, y, y === 8 ? "g" : "n"); }
  if (snow === 2) for (let y = 3; y <= 8; y++) { H(0, 2, y, "n"); H(23, 25, y, "n"); if (y === 8) { P(0, y, "g"); P(25, y, "g"); } }
  return out(g);
}
// frames: 0-2 cut stages, 3 under snow, 4-6 dug open and cut
const GRASS = [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 2], [2, 2]].map(([c, s]) => grass(c, s));
// Frost: the same frames with white rime on every blade's top two pixels and along the ground.
const rime = (f) => {
  const g = f.map((r) => [...r]);
  for (let x = 0; x < g[0].length; x++) {
    const y = g.findIndex((r) => "GF".includes(r[x]));
    if (y >= 0) { g[y][x] = "n"; if (y < 7 && "GF".includes(g[y + 1][x])) g[y + 1][x] = "n"; }
  }
  g[8].forEach((c, x) => { if (c === "E" && x % 2 === 0) g[8][x] = "n"; });
  return g.map((r) => r.join(""));
};
const GRASS_FROST = GRASS.map(rime);
// The cup (6 × 7), two wrapped presents (16 × 10: 0 both, 1 the small one taken).
const CUP = [["cccccc", "cvvvvc", "cccccC", "ccccC.", ".cccC.", ".cccC.", "..CC.."]];
function gifts(f) {
  const g = grid(16, 10), [P, H, V] = pen(g);
  for (let y = 2; y <= 9; y++) H(0, 8, y, "T");
  V(4, 2, 9, "W"); H(0, 8, 5, "W"); P(3, 1, "W"); P(5, 1, "W"); P(4, 0, "W");
  if (f === 0) { for (let y = 4; y <= 9; y++) H(10, 15, y, "Q"); V(12, 4, 9, "y"); H(10, 15, 6, "y"); P(11, 3, "y"); P(13, 3, "y"); }
  return out(g);
}
const GIFTS = [0, 1].map(gifts);
// The table with the ring cake (30 × 16): 0 whole, 1 the first cut, 2 a slice gone, 3 two gone.
function table(f) {
  const g = grid(30, 16), [P, H, V] = pen(g);
  H(1, 28, 8, "W"); H(0, 29, 9, "W"); H(0, 29, 10, "u"); P(0, 11, "W"); P(29, 11, "W");
  V(3, 11, 15, "B"); V(26, 11, 15, "B"); H(4, 25, 11, "j");
  H(6, 23, 7, "g"); H(7, 22, 6, "g");
  // the ring: its far rim, the hole, its near rim, the fruit on top
  H(9, 20, 1, "Z"); H(8, 21, 2, "Z"); H(7, 22, 3, "Z"); H(7, 22, 4, "Z"); H(8, 21, 5, "z");
  H(11, 18, 3, "z"); H(12, 17, 2, "z");
  [[9, 2, "r"], [13, 1, "e"], [17, 1, "y"], [20, 2, "r"], [8, 4, "e"], [12, 5, "y"], [16, 5, "r"], [21, 4, "e"]].forEach(([x, y, k]) => P(x, y, k));
  [[11, 1], [15, 1], [10, 4], [19, 4]].forEach(([x, y]) => P(x, y, "n"));
  if (f >= 1) { P(14, 4, "z"); P(14, 5, "z"); }
  if (f >= 2) { H(12, 14, 4, "g"); H(12, 14, 5, "g"); P(13, 3, "z"); }
  if (f >= 3) { H(15, 17, 4, "g"); H(15, 17, 5, "g"); P(16, 3, "z"); }
  return out(g);
}
const TABLE = [0, 1, 2, 3].map(table);
const PROPS = {
  tuft: [[".F.F", "GFG.", ".GG."]],
  slice: [["ZZr.", "ZZZz", "zzzz"]],
  figure: [[".n.", "nnn", ".n.", "n.n"]],
};

const art = (frames, o) => ({ frames, pal: KD_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  kid: art(KID), kidSnow: over(snowTop(KID, { rel: true })), kidShades: over(bigShades(KID)),
  mom: art(MOM), momSnow: over(snowTop(MOM, { rel: true })), momShades: over(bigShades(MOM)),
  horse0: art(HORSE, { pal: HORSE_P[0] }), horse1: art(HORSE, { pal: HORSE_P[1] }), horse2: art(HORSE, { pal: HORSE_P[2] }),
  horseSnow: over(snowBack(HORSE)),
  box: art(BOX), bed: art(BED), win: art(WIN), cup: art(CUP), gifts: art(GIFTS), table: art(TABLE),
  grass: art(GRASS), grassWet: art(GRASS, { pal: WET_P }), grassFrost: art(GRASS_FROST, { pal: FROST_P }),
  ...Object.fromEntries(Object.entries(PROPS).map(([k, f]) => [k, art(f)])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene per time of day (cell: the small hours, dawn, morning, afternoon, dusk, the evening).
const SCENE_OF = {
  lead: ["cut", "cut", "cut", "cut", "horses", "horses"],
  day: ["find", "find", "find", "rosca", "rosca", "rosca"],
};
const sceneOf = (ctx) => (SCENE_OF[ctx.part] || SCENE_OF.day)[cell(ctx)];
function plan(ctx, seq = 0) {
  const f = ctx.family, b = ctx.band, scene = sceneOf(ctx), wild = WILD(f) || f === "storm", lit = lampsLit(ctx);
  const snow = f === "snow", wet = f === "rain" || f === "storm";
  return {
    scene, wild, lit, snow, wet,
    // the grass: under snow (dug out first), frosted when freezing and dry, dark when wet
    grass: snow ? "snow" : b === "freezing" ? "frost" : wet ? "wet" : "fresh",
    cuts: wild ? 2 : 3,
    bites: wild ? 1 : 2,
    slices: wild ? 1 : 2,
    appear: f === "fog",
    look: snow || wet || f === "fog" || f === "exceptional",
    fan: b === "hot",
    // who finds the figure: the child, then the grown-up, by turns (with one slice, the child)
    finder: wild || seq % 2 === 0 ? "kid" : "mom",
    win: (wet ? 4 : b === "freezing" || b === "cold" || snow ? 2 : 0) + (lit ? 1 : 0),
  };
}

// ---- one card for the scene
const ROOM_IN = 118;
// the card width a scene wants, and the least it can play on (its pictures side by side)
const NEED = { cut: [170, 130], horses: [ROOM_IN + 190, 190], find: [260, 225], rosca: [200, 150] };
function sceneCard(run, st, [need, min]) {
  const cards = DECOR.forDecor(run.owner), o = { room: 76, own: ownCard(run) };
  return pickCard(cards, need, { ...o, avoid: st.last ? [st.last] : [] }) || pickCard(cards, need, o) || pickCard(cards, min, o);
}
const deco = (run, spec, el) => run.decorate({ zone: "centre-top", inset: 4, sink: 2, pick: onCardEl(el), grow: fadeIn, leave: fadeOut, ...spec });
// The room along the way the walkers go (d): the box's place, the cup, the bed, the window.
// day: the presents in the box's place and the emptied box beside them.
function roomLayout(S, day) {
  const slot = day ? S.gifts.w + S.box.w + 2 : S.box.w, x = { slot: 0 };
  x.gifts = 0; x.box = day ? S.gifts.w + 2 : 0; x.cup = slot + 6; x.bed = x.cup + S.cup.w + 14; x.win = x.bed + S.bed.w + 4;
  return { x, w: x.win + S.win.w, h: S.bed.h + 8 };
}
function setRoom(run, S, card, d, data) {
  const Lo = roomLayout(S, data.gifts >= 0), H = Lo.h;
  const at = (x, w) => (d > 0 ? x : Lo.w - x - w);
  // the box's end of the room some way in from the end the walkers come from, so they can queue before it
  const half = Lo.w / 2 / card.width, f = (ROOM_IN + Lo.w / 2) / card.width;
  return deco(run, {
    id: "room", at: Math.min(1 - half, Math.max(half, d > 0 ? f : 1 - f)), w: Lo.w, h: H, data: { ...data },
    draw: (box) => {
      const D = box.data, bt = (sp) => H - sp.h;
      let s = "";
      if (D.win % 2) s += steadyGlowHtml(44, at(Lo.x.win, S.win.w) + S.win.w / 2, 18, { opacity: 0.5 });
      s += frameHtml(S.win, D.win, at(Lo.x.win, S.win.w), 2);
      s += frameHtml(S.bed, D.bed, at(Lo.x.bed, S.bed.w), bt(S.bed), { flip: d < 0 });
      if (D.cup) s += frameHtml(S.cup, 0, at(Lo.x.cup, S.cup.w), bt(S.cup));
      if (D.box >= 0) s += frameHtml(S.box, D.box, at(Lo.x.box, S.box.w), bt(S.box), { flip: d < 0 });
      if (D.gifts >= 0) s += frameHtml(S.gifts, D.gifts, at(Lo.x.gifts, S.gifts.w), bt(S.gifts), { flip: d < 0 });
      box.el.innerHTML = s;
    },
  }, card.el);
}
// viewport x of a thing's centre in the room (its layout x and width)
const roomX = (dd, S, d, lx, w) => { const b = firstBox(dd); if (!b) return null; const Lo = roomLayout(S, dd.data.gifts >= 0); return b.x + (d > 0 ? lx : Lo.w - lx - w) + w / 2; };
// A sway kept in step through redraws (the box filled, the grass cut, a
// scroll): every drawing's sway takes the first one's timing, so the grass
// goes on swaying where it was instead of starting again.
function inStep(an, D) {
  if (!an) return;
  const t = an.effect.getTiming();
  if (!D.step) D.step = { ms: t.duration, t0: document.timeline.currentTime + t.delay };
  an.effect.updateTiming({ duration: D.step.ms, delay: 0 });
  an.startTime = D.step.t0;
}
function setGrass(run, S, P, card, d, ctx) {
  const sp = P.grass === "wet" ? S.grassWet : P.grass === "frost" ? S.grassFrost : S.grass, gap = 34, w = S.box.w + gap + sp.w, H = sp.h;
  const at = (x, ww) => (d > 0 ? x : w - x - ww);
  return deco(run, {
    id: "grass", at: 0.5, w, h: H, data: { g: P.grass === "snow" ? 3 : 0, box: -1 },
    draw: (box) => {
      const D = box.data;
      box.el.innerHTML = frameHtml(sp, D.g, at(S.box.w + gap, sp.w), 0, { cls: "kd-grass", foot: true }) + (D.box >= 0 ? frameHtml(S.box, D.box, at(0, S.box.w), H - S.box.h, { flip: d < 0 }) : "");
      const pic = box.el.querySelector(".kd-grass");
      if (pic) inStep(sway(pic, windOf(ctx), { k: 0.5, origin: "50% 100%" }), D);
    },
  }, card.el);
}
const grassX = (dd, S, d) => { const b = firstBox(dd); if (!b) return null; const w = b.w, gw = S.grass.w; return b.x + (d > 0 ? w - gw / 2 : gw / 2); };
const gBoxX = (dd, S, d) => { const b = firstBox(dd); if (!b) return null; return b.x + (d > 0 ? S.box.w / 2 : b.w - S.box.w / 2); };
function setTable(run, S, P, card, d) {
  const gap = 46, w = S.win.w + gap + S.table.w, H = S.table.h + 10, at = (x, ww) => (d > 0 ? x : w - x - ww);
  return deco(run, {
    id: "table", at: 0.5, w, h: H, data: { f: 0, win: P.win },
    draw: (box) => {
      const D = box.data, wx = at(0, S.win.w);
      box.el.innerHTML = (D.win % 2 ? steadyGlowHtml(44, wx + S.win.w / 2, 16, { opacity: 0.5 }) : "") + frameHtml(S.win, D.win, wx, 0) + frameHtml(S.table, D.f, at(S.win.w + gap, S.table.w), H - S.table.h);
    },
  }, card.el);
}
const tableX = (dd, S, d) => { const b = firstBox(dd); if (!b) return null; return b.x + (d > 0 ? b.w - S.table.w / 2 : S.table.w / 2); };
// the cake's middle and the top of the table, in viewport px
const cakePt = (dd, S, d) => { const b = firstBox(dd), x = tableX(dd, S, d); return b && { x, y: b.y + b.h - S.table.h + 8 }; };

// ---- the cast
// at home (the room, the table): no umbrella, no snow on the head, no breath
function dressOf(run, look, kind, S, home) {
  const o = home ? { strips: { shades: S[kind + "Shades"] } } : { umbrella: [-4, -12], strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] }, glow: 60, mouth: [8, 11] };
  return (el) => LOOKS.dress(run, el, look, o);
}
const WHO = { kid: { name: "kid" }, mom: { name: "mom" }, horse: { name: "horse" } }; // data-sf-actor
function actor(X, kind, home = false) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  return C.actor(S[kind], WHO[kind].name, { speed: 58 * k, cycle: 480 / k, dress: dressOf(run, look, kind, S, home) });
}
function horseActor(X, i) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  const dress = (el) => LOOKS.dress(run, el, look, { strips: { snow: S.horseSnow }, mouth: [26, 14], brow: [18, 8] });
  return C.actor(S["horse" + i], WHO.horse.name, { speed: 46 * k, cycle: 640 / k, dress });
}
// fades in where it stands (at home, or out of the fog)
async function appear(X, a, x, d, ms = 700) {
  const { C, L } = X;
  C.place(a, x, L.y, d); C.pose(a, 6, d);
  return $(C.move(a.el, [{ ...C.at(a, x, L.y), opacity: 0 }, { ...C.at(a, x, L.y), opacity: 1 }], ms));
}
// on the way given to the end of the leg, then off the screen (never a fade:
// a half-faded figure dropping over a card reads as a ghost)
async function leave(X, a, dir) {
  const { C, L } = X, x = onLeg(L, dir === legDir(L) ? L.x1 : L.x0);
  if (Math.abs(x - a.x) > 4 && !(await C.walk(a, L, x))) return false;
  return C.exit(a, dir);
}
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
const mouthOf = (a, isMom) => onActor(a, isMom ? [27, 12] : [21, 12]);

function routeTo(run, el, side) {
  const cards = DECOR.forPass(run.owner), card = cards.find((c) => c.el === el);
  if (!card) return null;
  const legs = routeVia(run, { cards, side, want: new Set([el]), max: 3, room: 60 }), k = legOnCard(legs, el);
  if (k < 0) return { legs: [cardLeg(card, side, 12)], k: 0 };
  return { legs: legs.slice(0, k + 1), k };
}
async function atCard(X0, act) {
  const { run, side, P, r } = X0, look = LOOKS.of(X0.ctx), k0 = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs: r.legs, stand: 6, speed: 58 * k0, cycle: 480 / k0 }, async (C, legs) => {
    const L = legs[r.k], d = legDir(L), X = { ...X0, C, legs, k: r.k, L, d, look, slip: !!look.slip };
    stretchLeg(L, L.x0 - d * 220, L.x1 + d * 220, 8);
    await act(X);
  });
}
// along the route to x on the scene's leg (one slip on ice, on an earlier leg), or out of the fog
async function walkIn(X, a, x) {
  if (X.P.appear) { await appear(X, a, onLeg(X.L, x - X.d * 40), X.d, 1600); return $(X.C.walk(a, X.L, x)); }
  return $(walkRoute(X.C, X.legs, { a }, X.k, x, { slip: (m, g) => g < X.k && X.slip && !(X.slip = false) }));
}
// The slip on the frost, on the scene's own card where it is seen: walked in
// to a little before x, the feet go (frame f, a wobble, a slide), the
// balance caught and held a moment, then on to x.
async function slipIn(X, a, x, f) {
  const { C, L, d, run } = X, s0 = onLeg(L, x - d * 72);
  X.slip = false;
  await walkIn(X, a, s0);
  C.pose(a, f, d);
  run.fx(a.el.sq, [0, -10, 9, -7, 6, -4, 3, -2, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 2200, easing: "ease-in-out" });
  puff(run, a.x, L.y - 2, { n: 6, spread: 10, colour: "#e6f4fb", dy: -4 });
  const s1 = onLeg(L, s0 + d * 36);
  const ok = await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, s1, a.y)], 800, "cubic-bezier(.2,.7,.3,1)");
  a.x = s1;
  if (!ok) throw STOP;
  await hold(X, a, f, 1600, d);
  return $(C.walk(a, L, x));
}

// ---- the scenes
const SCENES = {
  // the eve by day: the grass cut into the shoebox (dug out of the snow first)
  cut: (X0) => atCard(X0, async (X) => {
    const { C, S, P, run, L, d } = X, dd = X.dd, bx = gBoxX(dd, S, d), gx = grassX(dd, S, d);
    if (bx == null || gx == null) return;
    const a = actor(X, "kid"), at = onLeg(L, bx + d * (S.box.w / 2 + 14));
    a.carry = KF.empty;
    if (X.slip) await slipIn(X, a, at, KF.slip);
    else await walkIn(X, a, at);
    a.carry = null;
    await hold(X, a, KF.bend, 600, -d);
    setDecor(dd, "box", 0);
    await hold(X, a, KF.stand, 400, d);
    const snip = onLeg(L, gx - d * (S.grass.w / 2 + 10));
    await $(C.walk(a, L, snip));
    const into = { x: bx, y: L.y - S.box.h + 6 }, grassAt = { x: gx, y: L.y - 6 };
    if (P.snow) {
      for (let i = 0; i < 3; i++) {
        await hold(X, a, KF.dig, 500, d);
        puff(run, gx + d * (i * 8 - 8), L.y - 8, { n: 8, spread: 14, colour: "#f4f7fb", dy: -6 });
        await hold(X, a, KF.stand, 260, d);
      }
      await fadeFrame(run, dd, 4, 600, "g");
    }
    const base = P.snow ? 4 : 0;
    for (let i = 0; i < P.cuts; i++) {
      await $(C.hold([[a, KF.snip, d]], 900, 220));
      if (i === 1) fadeFrame(run, dd, base + 1, 500, "g");
      if (i === P.cuts - 1) fadeFrame(run, dd, base + 2, 500, "g");
      C.pose(a, KF.stand, -d);
      await $(C.toss(S.tuft, 0, grassAt, into, 26, 700));
      setDecor(dd, "box", Math.min(3, i + 1 + (P.cuts < 3 && i === P.cuts - 1 ? 1 : 0)));
      C.pose(a, KF.stand, d);
      await $(C.wait(200));
    }
    await $(C.walk(a, L, at));
    await hold(X, a, KF.bend, 500, -d);
    setDecor(dd, "box", -1);
    a.carry = KF.full;
    C.pose(a, KF.full, -d);
    nod(run, a);
    await $(C.wait(700));
    await $(C.walk(a, L, onLeg(L, L.x0)));
    return C.exit(a, -d);
  }),
  // the eve from dusk: the box set by the bed with the cup, the child to bed, then the three horses
  horses: (X0) => atCard(X0, async (X) => {
    const { C, S, P, run, L, d } = X, dd = X.dd, Lo = roomLayout(S, false);
    const bx = roomX(dd, S, d, Lo.x.box, S.box.w), cx = roomX(dd, S, d, Lo.x.cup, S.cup.w), bedx = roomX(dd, S, d, Lo.x.bed, S.bed.w);
    if (bx == null) return;
    const a = actor(X, "kid", true);
    a.carry = KF.full;
    await walkIn(X, a, onLeg(L, bx - d * 16));
    a.carry = null;
    await hold(X, a, KF.bend, 600, d);
    setDecor(dd, "box", 3);
    await $(C.walk(a, L, onLeg(L, cx - d * 12)));
    await hold(X, a, KF.bend, 500, d);
    setDecor(dd, "cup", true);
    await $(C.walk(a, L, onLeg(L, bedx)));
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 600));
    await fadeFrame(run, dd, 1, 700, "bed");
    await $(C.wait(1200));
    // the horses: one after another, each to the box, a bite or two, then a
    // leap over the cup, the bed and the window and away. Each has its own
    // room: the next waits a horse's length and a gap behind the one eating,
    // and only comes once that one is at the box; where the card has no room
    // for that, it comes only once that one has gone.
    const hw = S.horse0.w, gap = hw + 14, eatX = onLeg(L, bx - d * 24), waitX = onLeg(L, eatX - d * gap);
    const roomy = Math.abs(waitX - eatX) >= gap - 1 && d * (waitX - L.x0) >= hw / 2 - 10;
    const farX = roomX(dd, S, d, Lo.w, 0), landX = onLeg(L, farX + d * (hw / 2 + 6));
    const one = async (i) => {
      const h = horseActor(X, i);
      if (P.appear) { await appear(X, h, roomy ? waitX : eatX, d, 1600); } else if (!(await walkRoute(C, X.legs, { a: h }, X.k, roomy ? waitX : eatX, {}))) return false;
      C.pose(h, HF.stand, d);
      return h;
    };
    const away = async (h) => {
      if (!(await C.jump(h, landX, L.y, 60, 4))) return false;
      C.land(h, L);
      if (Math.abs(L.x1 - h.x) > 4 && !(await C.walk(h, L, L.x1))) return false;
      return C.exit(h, d);
    };
    let next = one(0);
    for (let i = 0; i < 3; i++) {
      const h = await next;
      if (!h) throw STOP;
      await $(C.walk(h, L, eatX));
      // safe: in fog one() throws STOP on a halt, and this one is not awaited until the next turn
      if (i < 2 && roomy) next = safe(C.wait(P.wild ? 300 : 900).then((ok) => (ok ? one(i + 1) : false)));
      for (let b = 0; b < P.bites; b++) await $(C.hold([[h, HF.graze, d]], 1300, 320));
      setDecor(dd, "box", [2, 1, 4][i]);
      C.pose(h, HF.stand, d);
      bob(run, h, [0, -2, 0], 500);
      await $(C.wait(500));
      const off = away(h);
      if (i < 2 && !roomy) next = off.then((ok) => (ok ? safe(one(i + 1)) : false));
      if (i === 2) await $(off);
    }
    setDecor(dd, "box", 4);
    return C.wait(2500);
  }),
  // the morning: the box empty, the presents in its place, the child finds them
  find: (X0) => atCard(X0, async (X) => {
    const { C, S, P, run, L, d } = X, dd = X.dd, Lo = roomLayout(S, true);
    const gx = roomX(dd, S, d, Lo.x.gifts, S.gifts.w), bx = roomX(dd, S, d, Lo.x.box, S.box.w), bedx = roomX(dd, S, d, Lo.x.bed, S.bed.w), wx = roomX(dd, S, d, Lo.x.win, S.win.w);
    if (gx == null) return;
    await $(C.wait(900));
    await fadeFrame(run, dd, 2, 700, "bed");
    await $(C.wait(700));
    await fadeFrame(run, dd, 3, 500, "bed");
    const a = actor(X, "kid", true);
    await appear(X, a, onLeg(L, bedx - d * 10), -d, 500);
    await $(C.walk(a, L, onLeg(L, gx + d * 22)));
    await $(C.hold([[a, KF.cheer, -d]], 900, 300));
    bob(run, a, [0, -6, 0, -4, 0], 700);
    await $(C.wait(700));
    await hold(X, a, KF.bend, 700, -d);
    setDecor(dd, "gifts", 1);
    C.pose(a, KF.gift, -d);
    bob(run, a, [0, -5, 0], 450);
    await $(C.wait(800));
    await $(C.walk(a, L, onLeg(L, bx - d * 4)));
    await hold(X, a, KF.bend, 900, d);
    a.carry = KF.gift;
    if (P.look && wx != null) {
      await $(C.walk(a, L, onLeg(L, wx - d * 12)));
      await hold(X, a, KF.gift, 1300, d);
    }
    C.pose(a, KF.gift, d);
    nod(run, a);
    await $(C.wait(600));
    return $(leave(X, a, d));
  }),
  // later on the day: the ring cake cut at the table, the tiny figure found
  rosca: (X0) => atCard(X0, async (X) => {
    const { C, S, P, run, L, d } = X, dd = X.dd, tx = tableX(dd, S, d);
    if (tx == null) return;
    const half = S.table.w / 2, m = actor(X, "mom", true), a = actor(X, "kid", true);
    await appear(X, m, onLeg(L, tx + d * (half + 4)), -d, 900);
    await walkIn(X, a, onLeg(L, tx - d * (half + 6)));
    C.pose(a, KF.stand, d);
    if (P.fan) await $(C.hold([[m, MF.fan, -d]], 2600, 260));
    await $(C.hold([[m, MF.cut, -d]], 1200, 300));
    await fadeFrame(run, dd, 1, 400);
    const cake = cakePt(dd, S, d), finder = P.finder === "kid" ? a : m;
    for (let i = 0; i < P.slices; i++) {
      await $(C.hold([[m, MF.cut, -d]], 800, 260));
      fadeFrame(run, dd, 2 + i, 400);
      const who = i === 0 ? a : m, isMom = who === m;
      if (!isMom) await hold(X, m, MF.give, 400, -d);
      await $(C.toss(S.slice, 0, cake, mouthOf(who, isMom), 18, 650));
      C.pose(who, isMom ? MF.munch : KF.munch);
      bob(run, who, [0, 1, 0, 1, 0], 600);
      await $(C.wait(700));
      C.pose(who, isMom ? MF.stand : KF.stand);
    }
    // the figure: out of the slice, held up; the other claps
    const isMom = finder === m, hand = onActor(finder, isMom ? [27, 0] : [24, 2]);
    C.pose(finder, isMom ? MF.up : KF.up);
    const fig = await C.toss(S.figure, 0, mouthOf(finder, isMom), hand, 10, 500, { keep: true });
    if (!fig) return;
    const other = isMom ? a : m;
    bob(run, finder, [0, -4, 0], 500);
    try { await $(C.hold([[other, isMom ? KF.clap : [MF.clap, MF.stand], isMom ? d : -d]], 1400, 280)); } finally { if (fig.isConnected) fig.remove(); }
    C.pose(finder, isMom ? MF.stand : KF.stand);
    nod(run, a); nod(run, m);
    await $(C.wait(800));
    if (P.fan) await $(C.hold([[m, MF.fan, -d]], 1800, 260));
    return $(Promise.all([leave(X, a, -d), C.wait(500).then((ok) => ok && leave(X, m, d))]));
  }),
};

// No card to stand on: the child with the box, or the three horses one after another, along the bottom.
function stroll(X0, look) {
  const { run, side, P } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C, look };
    if (P.scene === "horses") {
      const hs = [0, 1, 2].map((i) => horseActor(X, i));
      await Promise.all(hs.map((h, i) => C.wait(i * 1500).then((ok) => ok && C.stroll(h, side, 13000))));
      return;
    }
    const a = actor(X, "kid");
    a.carry = P.scene === "cut" ? KF.full : P.scene === "find" ? KF.gift : null;
    await C.stroll(a, side, 11000);
  });
}

// ---- one sequence: one scene on one card
async function show(run, ctx) {
  const S = sprites(), st = run.kd || (run.kd = { seq: 0, last: null });
  const seq = st.seq++, P = plan(ctx, seq), side = seq % 2 ? -1 : 1, X0 = { run, S, ctx, P, st, side };
  if (!(await run.settle(1500))) return;
  const card = sceneCard(run, st, NEED[P.scene]), r = card && routeTo(run, card.el, side);
  if (!card || !r) { await stroll(X0, LOOKS.of(ctx)); return run.sleep(1200); }
  st.last = card.el;
  const d = legDir(r.legs[r.k]);
  const dd = P.scene === "cut" ? setGrass(run, S, P, card, d, ctx)
    : P.scene === "rosca" ? setTable(run, S, P, card, d)
    : setRoom(run, S, card, d, P.scene === "find" ? { bed: 1, box: 4, cup: true, gifts: 0, win: P.win } : { bed: 0, box: -1, cup: false, gifts: -1, win: P.win });
  try {
    await SCENES[P.scene]({ ...X0, card, r, dd });
    await run.sleep(1200);
  } finally {
    if (dd && !dd.dead) DECOR.retire(dd);
  }
}

defineSeason({
  id: "three-kings-day-us",
  name: "Three Kings Day",
  aka: ["Día de Reyes"],
  since: "0.3.0",
  cultures: ["usa"],
  region: "Puerto Rico",
  date: DATE.fixed(1, 6),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "lead",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the child", select: '[data-sf-actor="kid"]' },
    decor: { name: "the grass", id: "grass", min: 1 },
  },
  internals: {
    ART, sprites, KID, MOM, HORSE, KF, MF, HF, BOX, BED, WIN, GRASS, GRASS_FROST, CUP, GIFTS, TABLE, PROPS,
    SCENE_OF, SCENES, NEED, sceneOf, plan, roomLayout,
  },
});
} // end of the show's own code
}
