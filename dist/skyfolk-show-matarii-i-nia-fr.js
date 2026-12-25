// Skyfolk 0.3.3, show file "matarii-i-nia-fr": built from src/seasons/matarii-i-nia-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "matarii-i-nia-fr";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blank, blankCost, breath, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, lazyArt, line, onCardEl, out, ownCard, pen, pickCard, puff, px, rise, setDecor, setFrame, shown, snowTop, sway, sweat, windOf } = K;
{ // the show's own code
// matarii-i-nia-fr: Matari'i i ni'a (French Polynesia, 20 November: a quiet shore before the day; in the afternoon a float heaped with flowers and dancers behind it, a flower crown woven at a table; at dusk people on the shore watch a small tight cluster of stars rise low over the sea; in the evening it stands higher and blossoms lie on the sand)
//
// One sequence by the time of day. The afternoon is a passing parade on one
// card and, when another card has room, a craft table with a weaver. Dusk,
// night and the small hours are one picture on a card: a curved shore, the
// sea and the people watching, under a sky that thins out to nothing at the
// top and the sides. It stands for the whole window, so nobody comes and goes
// between sequences, and it cross-fades when the hour or the weather changes.
// It looks east, away from the sunset. The cluster is the only sky object
// added: small, steady, no twinkle. Cloud hides it and the people still look.
// Rain is welcome: no umbrellas, no hurry, nothing spoiled.
// The date turns at solar midnight, so the small hours (watch) come before the
// parade and the rise: no cluster and no blossoms yet.

// ---- colours
const MT_PAL = {
  ...PAL, N: "#24170f", s: "#b97c50", q: "#8d5a38", T: "#d9465e", J: "#3a3f66", L: "#f7c835", M: "#e0383a",
  W: "#9a6a3c", X: "#6e4526", G: "#3f8a3a", H: "#2f6b30", h: "#66ad4a", P: "#f27aa8", R: "#e23d3d",
  Y: "#f8ce3a", O: "#f58a2a", F: "#fff6e6", K: "#4a3426",
};
const pal = (o) => ({ ...MT_PAL, ...o });
// the people: plain bright clothes, a crown of flowers for the dancers
// (D: a shade of the shirt, for the arm over it; the dancers' J: a second tone)
const LOOK = {
  watcher: { T: "#e8e2d2", D: "#b9b09c", J: "#3a3f66", s: "#b97c50", N: "#24170f", L: "#f7c835", M: "#f27aa8" },
  child: { T: "#f2a93c", D: "#c47f22", J: "#2f7f8a", s: "#c68a5e", N: "#24170f", L: "#fff6e6", M: "#e23d3d" },
  other: { T: "#4fb0b8", D: "#33828c", J: "#4a3a58", s: "#a86e48", N: "#1a120c", L: "#fff6e6", M: "#f7c835" },
  dancer0: { T: "#e23d5e", J: "#a3223f", s: "#b97c50", N: "#1a120c", L: "#fff6e6", M: "#f7c835" },
  dancer1: { T: "#f7c835", J: "#2f7f8a", s: "#a86e48", N: "#1a120c", L: "#e23d3d", M: "#fff6e6" },
  dancer2: { T: "#2f8fd0", J: "#1f5f94", s: "#c68a5e", N: "#24170f", L: "#f27aa8", M: "#fff6e6" },
  weaver: { T: "#8a4fb0", D: "#64358a", J: "#8a4fb0", s: "#b97c50", N: "#24170f", L: "#f7c835", M: "#e23d3d" },
};

// ---- one person, facing right, on an 18 × 20 grid (child: 16 × 15).
// o: kid, dress (a long plain skirt), long (hair down the back), crown, legs
// [a, b] | "tuck", arm: "side" | "point" | "lap" | "weave1" | "weave2" |
// "hold", up (the head tipped back, looking), sit (on the sand, knees up).
const ARMS = {
  side: [[0, 0], [0, 1], [0, 2], [0, 3]], point: [[0, 0], [1, 0], [2, 0], [3, 0], [4, -1], [5, -1], [6, -2], [7, -3]], lap: [[0, 1], [1, 2], [2, 2]],
  weave1: [[0, 0], [1, 1], [2, 2], [3, 1]], weave2: [[0, 0], [1, 1], [2, 2], [3, 3]], hold: [[0, 0], [1, 0], [2, 1], [3, 1], [4, 1], [5, 1]],
};
// the head (hair, a face with one eye, a crown), its left edge at x0
function headOn(P, H, x0, top, o) {
  const X = (x) => x + x0, up = o.up ? 1 : 0;
  // tipped back one pixel when looking up
  H(X(1), X(4), top - up, "N"); H(X(0), X(5), top + 1 - up, "N");
  for (let y = 2; y <= 4; y++) H(X(1), X(5), top + y - up, "s");
  for (let y = 2; y <= (o.long ? 7 : 3); y++) P(X(0), top + y - up, "N");
  P(X(4), top + 2 - up, "k");
  if (up) H(X(1), X(4), top + 4, "s");
  if (o.crown) { H(X(0), X(5), top - up, "L"); for (const x of [1, 3, 5]) P(X(x), top - up, "M"); P(X(2), top - 1 - up, "L"); P(X(4), top - 1 - up, "M"); }
}
function person(o = {}) {
  const kid = !!o.kid, W = kid ? 16 : 18, Ht = kid ? 15 : 20, g = grid(W, Ht), [P, H, V] = pen(g);
  const x0 = kid ? 4 : 5, sit = !!o.sit, X = (x) => x + x0, foot = Ht - 1, top = 1 + (sit ? (kid ? 4 : 6) : 0);
  headOn(P, H, x0, top, o);
  // the shirt, then the skirt or the legs
  const body = top + 5, hip = sit ? foot - 1 : top + 6 + (kid ? 3 : 5);
  for (let y = body; y <= hip; y++) H(X(1), X(4), y, "T");
  const lg = o.legs || [0, 0];
  if (sit) {
    // on the sand, knees drawn up: the thigh rises to the knee, the shin comes down to the foot
    const c = o.dress ? "T" : "J", k = foot - (kid ? 4 : 5);
    H(X(1), X(4), foot, c); H(X(4), X(5), foot - 1, c);
    line(g, X(4), foot - 2, X(6), k + 1, c); line(g, X(4), foot - 1, X(6), k + 2, c); line(g, X(5), foot - 2, X(6), k, c);
    V(X(7), k, foot - 1, c); V(X(6), k, k + 2, c);
    if (o.dress) { for (let y = k + 2; y <= foot - 1; y++) H(X(5), X(7), y, "T"); V(X(6), k + 2, foot - 1, "D"); H(X(4), X(6), foot, "D"); }
    H(X(7), X(8), foot, "q");
  } else if (lg === "tuck") {
    for (let y = hip + 1; y <= hip + 2; y++) H(X(1), X(4), y, "J");
    H(X(0), X(2), hip + 3, "q"); H(X(3), X(5), hip + 3, "q");
  } else if (o.dress) {
    const n = foot - hip - 1;
    for (let y = hip + 1; y < foot; y++) { const t = (y - hip) / Math.max(1, n), w = Math.round(t * 1.5); H(X(1) - w, X(4) + w, y, "T"); }
    P(X(2), hip + 2, "L"); P(X(4), hip + 4, "L"); P(X(1), hip + 5, "M");
    const [a, b] = lg; H(X(1 + a), X(2 + a), foot, "q"); H(X(3 + b), X(4 + b), foot, "q");
  } else {
    const [a, b] = lg, n = foot - hip - 1;
    for (let y = hip + 1; y < foot; y++) { const t = (y - hip - 1) / Math.max(1, n - 1), A = Math.round(a * t), B = Math.round(b * t); P(X(1 + A), y, "J"); P(X(2 + A), y, "J"); P(X(3 + B), y, "J"); P(X(4 + B), y, "J"); }
    H(X(1 + a), X(2 + a), foot, "q"); H(X(3 + b), X(4 + b), foot, "q");
  }
  // the near arm: a sleeve, then the skin
  const path = ARMS[o.arm || "side"], sx = X(3), sy = body + 1, sleeve = o.arm && o.arm !== "side" && o.arm !== "lap" ? 2 : 3;
  path.forEach(([ax, ay], i) => P(sx + ax, sy + ay, i < sleeve && ax < 2 ? "D" : "s"));
  return out(g);
}

// ---- a dancer, on an 18 × 20 grid: both arms held away from the body, the
// hips swaying. o: man (shirt and trousers, else a flared dress), legs, arms
// [the back one, the front one], sway -1 | 0 | 1.
const SWING = {
  high: [[0, 0], [1, 0], [2, -1], [3, -2], [4, -3], [4, -4]], level: [[0, 0], [1, 0], [2, 0], [3, -1], [4, -1]], low: [[0, 0], [1, 1], [2, 1], [3, 2], [4, 2]],
};
function dancer(o = {}) {
  const g = grid(18, 20), [P, H, V] = pen(g), x0 = 6, X = (x) => x + x0, top = 1, body = 6, foot = 19, sway = o.sway || 0, [a, b] = o.legs || [0, 0];
  headOn(P, H, x0, top, { crown: 1, long: !o.man });
  for (let y = body; y <= 10; y++) H(X(1), X(4), y, "T");
  // the hips go out to one side, the feet stay
  if (o.man) {
    H(X(1) + sway, X(4) + sway, 11, "T"); H(X(1) + sway, X(4) + sway, 12, "T"); H(X(1) + sway, X(4) + sway, 13, "J");
    for (let y = 14; y < foot; y++) {
      const t = (y - 13) / 5, A = Math.round(a * t + sway * (1 - t)), B = Math.round(b * t + sway * (1 - t));
      H(X(1 + A), X(2 + A), y, "J"); H(X(3 + B), X(4 + B), y, "J");
    }
  } else {
    H(X(1), X(4), 10, "J");
    for (let y = 11; y < foot; y++) { const w = Math.round(((y - 10) / 8) * 2.6), k = y < 15 ? sway : 0; H(X(1) - w + k, X(4) + w + k, y, y === foot - 1 ? "J" : "T"); }
    P(X(2) + sway, 12, "L"); P(X(4) + sway, 14, "M"); P(X(1), 15, "L"); P(X(3), 16, "M"); P(X(5), 16, "L");
  }
  H(X(1 + a), X(2 + a), foot, "q"); H(X(3 + b), X(4 + b), foot, "q");
  const arms = o.arms || ["low", "low"];
  SWING[arms[0]].forEach(([ax, ay], i) => P(X(0) - ax, body + 1 + ay, i < 1 ? "T" : "s"));
  SWING[arms[1]].forEach(([ax, ay], i) => P(X(5) + ax, body + 1 + ay, i < 1 ? "T" : "s"));
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// a sheet: walk 0-3, jump 4, slip 5, stand 6, then the extra frames
const sheet = (base, extra) => [
  ...W4.map((legs) => ({ ...base, legs })),
  { ...base, legs: "tuck" }, { ...base, legs: [-2, 2] }, base, ...extra.map((e) => ({ ...base, ...e })),
].map(person);
// the watchers: 7 looking up, 8 pointing, 9 sitting, 10 sitting looking up
const WATCH_EXTRA = [{ up: 1 }, { up: 1, arm: "point" }, { sit: 1, arm: "lap" }, { sit: 1, up: 1, arm: "lap" }];
const WATCHER = sheet({ dress: 1, long: 1 }, WATCH_EXTRA);
const OTHER = sheet({}, WATCH_EXTRA);
const CHILD = sheet({ kid: 1 }, WATCH_EXTRA);
// the dancers: their walk (0-3) is a dance step; 7-10 the round danced in the halt
const DANCE = [7, 8, 9, 10];
const dancerSheet = (man) => [
  { arms: ["high", "low"], sway: -1, legs: W4[0] }, { arms: ["level", "level"] }, { arms: ["low", "high"], sway: 1, legs: W4[2] }, { arms: ["level", "level"] },
  { arms: ["high", "high"], legs: [-1, 1] }, { arms: ["level", "level"], legs: [-2, 2] }, {},
  { arms: ["high", "level"], sway: -1, legs: [-1, 0] }, { arms: ["high", "high"] }, { arms: ["level", "high"], sway: 1, legs: [0, 1] }, { arms: ["low", "low"] },
].map((f) => dancer({ man, ...f }));
const DANCER = dancerSheet(false), DANCER_M = dancerSheet(true);
// the weaver at the table: 0 and 1 the hands at work, 2 the finished crown held out
const WEAVER = ["weave1", "weave2", "hold"].map((arm) => person({ crown: 1, long: 1, dress: 1, arm }));

// ---- the float: a low cart heaped with flowers over a skirt of leaves
const BLOOMS = ["R", "P", "Y", "F", "O"];
// a bloom: four petals and a heart
function bloom(P, x, y, c) {
  P(x, y - 1, c); P(x - 1, y, c); P(x + 1, y, c); P(x, y + 1, c);
  P(x, y, c === "Y" ? "R" : "Y");
}
function floatArt(f) {
  const g = grid(48, 30), [P, H, V] = pen(g);
  const disc = (cx, cy, r, c) => { for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r + r * 0.6) P(x, y, c); };
  // an arch of blooms over the cart, leaves between them
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI * (i / 12), x = Math.round(24 - 19 * Math.cos(a)), y = Math.round(19 - 16 * Math.sin(a));
    P(x - 2, y + 1, "G"); P(x + 2, y - 1, "h"); P(x + 1, y + 2, "G");
    bloom(P, x, y, BLOOMS[(i * 2) % 5]);
  }
  // a heap of flowers of every colour under the arch, leaves showing between
  for (let y = 9; y <= 19; y++) { const w = Math.round(3 + (y - 9) * 0.8); H(24 - w, 24 + w, y, y % 3 ? "G" : "H"); }
  for (const [x, y, c] of [[24, 9, "O"], [20, 12, "F"], [28, 12, "P"], [16, 16, "R"], [24, 14, "Y"], [32, 16, "F"], [20, 17, "P"], [28, 17, "R"]]) {
    disc(x, y, 2, c); P(x, y, c === "Y" || c === "O" ? "R" : "Y");
  }
  // the cart's side, covered in flowers
  H(2, 45, 20, "G");
  for (let y = 21; y <= 25; y++) H(1, 46, y, y % 2 ? "H" : "G");
  for (let i = 0; i < 12; i++) bloom(P, 3 + i * 4, i % 2 ? 23 : 21, BLOOMS[(i + 1) % 5]);
  for (const x of [8, 40]) bloom(P, x, 19, x === 8 ? "Y" : "F");
  bloom(P, 14, 19, "R"); bloom(P, 34, 19, "O");
  // two wheels, turning
  for (const wx of [10, 37]) {
    H(wx - 1, wx + 2, 26, "k"); H(wx - 2, wx + 3, 27, "k"); H(wx - 2, wx + 3, 28, "k"); H(wx - 1, wx + 2, 29, "k");
    const spoke = [[0, 27], [1, 28], [0, 28], [-1, 27]][f % 4];
    P(wx + spoke[0], spoke[1], "l"); P(wx + 1 - spoke[0], 55 - spoke[1], "l");
  }
  return out(g);
}
const FLOAT = [0, 1, 2, 3, 0, 0, 0].map(floatArt);

// ---- the weaver's table (38 × 11), the crown on it (by stage) and finished crowns
function tableArt() {
  const g = grid(38, 11), [P, H, V] = pen(g);
  H(0, 37, 2, "W"); H(0, 37, 3, "X");
  V(2, 4, 10, "X"); V(3, 4, 10, "W"); V(34, 4, 10, "X"); V(35, 4, 10, "W");
  // loose flowers waiting on the left end
  bloom(P, 3, 1, "F"); bloom(P, 7, 1, "R"); bloom(P, 11, 1, "Y"); P(5, 1, "G"); P(9, 1, "G");
  return out(g);
}
const TABLE = [tableArt()];
// a flower crown as it grows: 0 the bare stem, 1-3 flowers added
function crownArt(n) {
  const g = grid(11, 5), [P, H] = pen(g);
  H(3, 7, 1, "G"); H(3, 7, 3, "G"); P(2, 2, "G"); P(8, 2, "G");
  const at = [[2, 2, "P"], [4, 3, "F"], [6, 3, "R"], [8, 2, "Y"], [6, 1, "F"], [4, 1, "O"]];
  for (const [x, y, c] of at.slice(0, n * 2)) { P(x, y, c); P(x + 1, y, c); P(x, y - 1, c); }
  return out(g);
}
const CROWN = [0, 1, 2, 3].map(crownArt);

// ---- the shore picture, 96 px of art wide. It has no frame: the sky and the
// sea thin out to nothing toward the top and the sides, in four steps of
// opacity mixed by a dither, and the sand is a curved beach with round ends.
const SHORE_W = 96, SKY_H = 24, LAND_H = 14, SHORE_H = SKY_H + LAND_H;
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
// a sprite of the view has one frame per step, shown at these opacities
const THIN = [1, 0.75, 0.5, 0.25];
// the step pixel (x, y) of the picture belongs to: 0 (whole) to 3, 4 nothing
const thin = (x, y) => {
  const dy = y < SKY_H ? (SKY_H - y) / 24.1 : (y - SKY_H) / 24;
  const d = (Math.abs((x - 51) / 47) ** 2.6 + dy ** 2.6) ** (1 / 2.6);
  return 4 - Math.max(0, Math.min(4, Math.floor(((1 - d) / 0.26) * 4 + BAYER[y % 4][x % 4] / 16)));
};
// a view sprite: colour(x, y) of each pixel, h rows from row y0 of the picture
const viewArt = (h, y0, colour) => THIN.map((_, k) => {
  const g = grid(SHORE_W, h), [P] = pen(g);
  for (let y = 0; y < h; y++) for (let x = 0; x < SHORE_W; x++) if (thin(x, y + y0) === k) P(x, y, colour(x, y));
  return out(g);
});
// the sky by bands, from the top down to the horizon: [rows, colour key]
const SKY_BANDS = [[6, "a"], [5, "b"], [5, "c"], [3, "d"], [3, "e"], [2, "f"]];
const SKY_ROWS = SKY_BANDS.flatMap(([n, c], b) => Array.from({ length: n }, (_, i) => [c, i === 0 && b ? SKY_BANDS[b - 1][1] : c]));
// the eastern sky at dusk: blue, a dull mauve band, blue-grey low down
const SKY_PAL = {
  dusk: { a: "#515c90", b: "#5a6698", c: "#666e9f", d: "#7d76a3", e: "#6a779f", f: "#5f6f98" },
  night: { a: "#0b1030", b: "#0f163b", c: "#141d49", d: "#1a2656", e: "#223064", f: "#2c3c72" },
  grey: { a: "#4a5266", b: "#555d70", c: "#626a7c", d: "#6c7384", e: "#767d8c", f: "#808694" },
  greynight: { a: "#1c2030", b: "#222738", c: "#282e40", d: "#2f3548", e: "#373e52", f: "#40475a" },
  fog: { a: "#8f98a6", b: "#99a1ae", c: "#a3abb6", d: "#adb4be", e: "#b6bcc5", f: "#bcc2ca" },
};
// the first row of a band is mixed with the one above, so no hard stripes
const SKY = viewArt(SKY_H, 0, (x, y) => SKY_ROWS[y][(x + y) % 2]);
// the row under the horizon where the sand begins: a bay, its beach under the
// people, running down and out to the right
const beach = (x) => (x < 14 ? 8 - (14 - x) / 5 : x < 48 ? 8 : 8 + 2.25 * (1 - Math.cos(Math.PI * Math.min(1, (x - 48) / 34))));
const SEA = viewArt(LAND_H, SKY_H, (x, y) => (y >= beach(x) ? "." : y === 0 ? "h" : y < 3 ? "m" : "d"));
// the glints on the water: 0 and 1 moved on
function wavesArt(f, rough) {
  const g = grid(SHORE_W, LAND_H), [P] = pen(g), at = (x, y) => { if (thin(x, y + SKY_H) < 2 && y < beach(x) - 1) P(x, y, "w"); };
  for (const [x, y, n] of [[12, 2, 3], [29, 4, 4], [45, 2, 3], [60, 5, 5], [77, 3, 3], [20, 6, 5], [40, 6, 4], [76, 7, 4], [53, 4, 3], [66, 8, 4]]) for (let i = 0; i < n + 2; i++) {
    if (i < n) at(x + (f ? 3 : 0) + i, y);
    if (rough) at(x + (f ? 3 : 0) + i + 8, y - 1);
  }
  return out(g);
}
const WAVES = [wavesArt(0), wavesArt(1)], ROUGH = [wavesArt(0, true), wavesArt(1, true)];
const SEA_PAL = {
  dusk: { h: "#7186b2", m: "#456398", d: "#385588", w: "#9dbce2" },
  night: { h: "#3d5590", m: "#172a58", d: "#101f46", w: "#5a78b0" },
  grey: { h: "#98a0ac", m: "#56687c", d: "#425366", w: "#aab8c6" },
  greynight: { h: "#56607a", m: "#263246", d: "#1b2536", w: "#5c6a84" },
  fog: { h: "#aab3be", m: "#8a97a5", d: "#738292", w: "#b9c3cd" },
};
// the sand: a line of foam where the water ends, round ends
function sandArt() {
  const g = grid(SHORE_W, LAND_H), [P] = pen(g), ENDS = { 5: 5, 6: 4, 7: 3, 8: 2, 9: 1, 10: 0, 11: 0, 12: 2, 13: 9 };
  for (let y = 5; y < LAND_H; y++) for (let x = ENDS[y]; x < SHORE_W - ENDS[y]; x++) {
    const e = y - beach(x);
    if (e < 0) { if (e >= -1 && x > 9 && x < 90 && (x * 5) % 13 > 2) P(x, y, "f"); continue; }
    P(x, y, (x * 5 + y * 3) % 13 === 0 ? "d" : e < 1.5 ? "l" : "m");
  }
  return out(g);
}
const SAND = [sandArt()];
const SAND_PAL = {
  dusk: { f: "#c9d3ea", l: "#d8b88c", m: "#c09a70", d: "#9c7a5a" },
  night: { f: "#7f92c4", l: "#8a86a0", m: "#6e6a88", d: "#56536e" },
  grey: { f: "#c6ced6", l: "#b2aca4", m: "#98928c", d: "#7c7774" },
  snow: { f: "#c6ced6", l: "#ffffff", m: "#e6ecf6", d: "#bfcade" },
};
// the cluster (16 × 12): seven stars close together, steady
function starsArt() {
  const g = grid(16, 12), [P] = pen(g);
  // the three brightest, each with four short rays
  for (const [x, y] of [[4, 4], [9, 6], [12, 3]]) { P(x, y - 1, "v"); P(x - 1, y, "v"); P(x + 1, y, "v"); P(x, y + 1, "v"); P(x, y, "n"); }
  for (const [x, y] of [[2, 7], [7, 3], [7, 8], [12, 8]]) { P(x, y, "n"); P(x + 1, y, "v"); }
  return out(g);
}
const STARS = [starsArt()];
// the overcast: heaped clouds right across the sky, thickest where the stars
// would be, each with its own round outline
function cloudArt() {
  const g = grid(SHORE_W, 20), [P] = pen(g);
  // puffs [x, y, r]: a heap is many round tops over a level underside
  const heaps = [
    [[13, 9, 3], [18, 7, 4], [25, 9, 3]],
    [[33, 6, 3], [39, 5, 4], [45, 7, 3]],
    [[52, 12, 4], [59, 9, 5], [67, 7, 6], [75, 9, 5], [82, 12, 4], [63, 13, 5], [72, 14, 5]],
  ];
  for (const heap of heaps) {
    const floor = Math.max(...heap.map(([, y]) => y)) + 2;
    const inside = (x, y) => y <= floor && heap.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r + r * 0.5 || (y > cy && Math.abs(x - cx) < r));
    for (let y = 0; y < 20; y++) for (let x = 0; x < SHORE_W; x++) if (inside(x, y)) P(x, y, !inside(x, y - 2) ? "l" : y >= floor - 1 ? "d" : "m");
  }
  return out(g);
}
const CLOUD = [cloudArt()];
const CLOUD_PAL = {
  dusk: { l: "#d3d5dc", m: "#a7abb8", d: "#8a8ea0" }, rain: { l: "#a4a9b8", m: "#7c8294", d: "#62687c" },
  night: { l: "#5a6078", m: "#444b63", d: "#363c52" }, storm: { l: "#777d91", m: "#4e5468", d: "#3a3f52" },
};
// rain falling far out, a slanting curtain from the clouds to the sea
const CURTAIN = [(() => {
  const g = grid(SHORE_W, 8), [P] = pen(g);
  for (let y = 0; y < 8; y++) for (let x = 0; x < SHORE_W; x++) if ((x + y) % 4 === 0 && ((x > 50 + y / 2 && x < 86 - y / 2) || (y > 1 && x > 22 && x < 40))) P(x, y, "r");
  return out(g);
})()];
// fog: long banks of mist with thin ends, over the horizon and the water
const MIST = [(() => {
  const g = grid(SHORE_W, 14), [, H] = pen(g);
  for (const [cx, w, y, h] of [[34, 27, 1, 3], [66, 26, 5, 4], [36, 29, 10, 4]]) for (let i = 0; i < h; i++) { const n = Math.round(w * [0.7, 1, 0.92, 0.6][i]); H(cx - n + i * 2, cx + n - i, y + i, i ? "m" : "l"); }
  return out(g);
})()];
// loose blossoms lying on the sand (one each, five colours)
const LOOSE = BLOOMS.map((c) => { const e = c === "Y" ? "R" : "Y"; return [`.${c}.`, `${c}${e}${c}`, `.${c}.`]; });
const RING = [["..www..", ".w...w.", "..www.."]];

const art = (frames, p, o) => ({ frames, pal: pal(p), ...o });
const flat = (frames, p, o) => art(frames, p, { ring: false, ...o });
// maxRow: how far below its top a thing still catches snow (rows)
const snowOf = (frames, maxRow = 3) => ({ frames: snowTop(frames, { rel: true, thick: 2, maxRow }), pal: MT_PAL, ring: false });
const PEOPLE = {
  watcher: [WATCHER, LOOK.watcher], other: [OTHER, LOOK.other], child: [CHILD, LOOK.child],
  dancer0: [DANCER, LOOK.dancer0], dancer1: [DANCER_M, LOOK.dancer1], dancer2: [DANCER, LOOK.dancer2],
};
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, [f, p]]) => [k, art(f, p)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, [f]]) => [k + "Snow", snowOf(f)])),
  weaver: art(WEAVER, LOOK.weaver), weaverSnow: snowOf(WEAVER),
  float: art(FLOAT, {}), floatSnow: snowOf(FLOAT, 20),
  table: art(TABLE, {}), tableSnow: snowOf(TABLE), crown: art(CROWN, {}),
  ...Object.fromEntries(Object.entries(SKY_PAL).map(([k, p]) => ["sky_" + k, flat(SKY, p)])),
  ...Object.fromEntries(Object.entries(SEA_PAL).map(([k, p]) => ["sea_" + k, flat(SEA, p)])),
  ...Object.fromEntries(Object.entries(SEA_PAL).map(([k, p]) => ["rough_" + k, flat(ROUGH, p)])),
  ...Object.fromEntries(Object.entries(SEA_PAL).map(([k, p]) => ["waves_" + k, flat(WAVES, p)])),
  ...Object.fromEntries(Object.entries(SAND_PAL).map(([k, p]) => ["sand_" + k, flat(SAND, p)])),
  ...Object.fromEntries(Object.entries(CLOUD_PAL).map(([k, p]) => ["cloud_" + k, flat(CLOUD, p)])),
  stars: flat(STARS, { n: "#ffffff", v: "#a9c6ff" }),
  mist: flat(MIST, { l: "#e8ecf1", m: "#d3dae2" }), curtain: flat(CURTAIN, { r: "#8f98a8" }),
  ...Object.fromEntries(LOOSE.map((f, i) => ["loose" + i, flat([f], {})])),
  ring: flat(RING, { w: "#c4d6ee" }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene per time of day (cell: the small hours, dawn, morning, afternoon,
// dusk, the evening). Dawn and morning are outside the show's hours: a forced
// preview there plays the parade.
const SCENE_OF = ["watch", "parade", "parade", "parade", "rising", "shore"];
const sceneOf = (ctx) => SCENE_OF[cell(ctx)];
// the weathers that cover the sky: the cluster is not drawn
const OVERCAST = new Set(["cloudy", "rain", "storm", "snow", "fog", "exceptional"]);
// the middle of the cluster above the horizon, px of art (the evening's is higher)
const LIFT = { rising: 9, shore: 13 };
// the people of each shore scene: [sheet, x of the middle (art px), frame at rest]
const WATCHERS = {
  rising: [["watcher", 15, 6], ["child", 28, 6], ["other", 41, 6]],
  shore: [["watcher", 15, 9], ["child", 30, 9], ["other", 44, 6]],
  watch: [["other", 32, 9]],
};
// the blossoms on the sand, a few by the people: [x of the middle, px above the bottom, colour]
const PETALS = [[6, 2, 1], [22, 1, 3], [38, 1, 0], [55, 1, 4], [60, 0, 2]];
const STARS_X = 56;
function plan(ctx) {
  const f = ctx.family, scene = sceneOf(ctx), overcast = OVERCAST.has(f), shore = scene !== "parade";
  const night = scene === "shore" || scene === "watch";
  const sky = overcast ? (night ? "greynight" : f === "fog" ? "fog" : "grey") : night ? "night" : "dusk";
  const wind = windOf(ctx);
  return {
    scene, shore, night, sky,
    cluster: scene in LIFT && !overcast,
    cloud: shore && overcast && f !== "fog" ? (WILD(f) ? "storm" : night ? "night" : f === "rain" ? "rain" : "dusk") : null,
    lift: LIFT[scene] || 0,
    sand: f === "snow" ? "snow" : night ? "night" : overcast ? "grey" : "dusk",
    blossoms: scene === "shore",
    rough: wind >= 3, waves: wind >= 3 ? 700 : wind >= 2 ? 1100 : 1900,
    rings: f === "rain" || f === "storm", mist: f === "fog", snow: f === "snow",
    freezing: ctx.band === "freezing", hot: ctx.band === "hot" && f !== "rain" && f !== "storm" && f !== "snow",
  };
}
// the look of the dancers and the weaver: rain is welcome (no umbrella), no
// dark glasses under a flower crown (sweat shows instead), nobody hurries or slips
const lookOf = (ctx) => {
  const look = LOOKS.of(ctx);
  return { ...look, acc: look.acc === "snow" ? "snow" : null, hurry: false, slip: false };
};

// ---- the shore picture
// its sand reaches SINK px into the card's top padding, so it stands less far up
const PANEL_W = SHORE_W * 2, PANEL_H = SHORE_H * 2, SINK = 10;
const HORIZON = SKY_H * 2;
// an endless cycle kept in step through redraws
function inStep(an, ms) { if (an) an.currentTime = document.timeline.currentTime % ms; return an; }
const at = (sp, f, cx, bottom, o) => frameHtml(sp, f, cx - sp.w / 2, bottom - sp.h, o);
// a view sprite: its steps, each at its opacity
const viewHtml = (sp, y, cls) => THIN.map((o, k) => frameHtml(sp, k, 0, y, { cls, style: `opacity:${o}` })).join("");
function shoreHtml(S, D) {
  const P = D.P;
  let h = viewHtml(S["sky_" + P.sky], 0, "mt-sky");
  // the cluster, clipped at the horizon so it comes up out of the sea
  if (P.cluster) h += `<div style="position:absolute;left:0;top:0;width:${PANEL_W}px;height:${HORIZON}px;overflow:hidden"><div class="mt-stars" style="position:absolute;left:${STARS_X * 2}px;top:${HORIZON - P.lift * 2 - S.stars.h / 2}px">${frameHtml(S.stars, 0, 0, 0)}</div></div>`;
  if (P.cloud && P.rings) h += frameHtml(S.curtain, 0, 0, HORIZON - S.curtain.h, { cls: "mt-curtain", style: `opacity:${P.night ? 0.4 : 1}` });
  if (P.cloud) h += at(S["cloud_" + P.cloud], 0, PANEL_W / 2, HORIZON - 2, { cls: "mt-cloud" });
  h += viewHtml(S["sea_" + P.sky], HORIZON, "mt-sea") + frameHtml(wavesOf(S, P), 0, 0, HORIZON, { cls: "mt-waves" });
  // its light on the water
  if (P.cluster) for (const [x, y, w] of [[STARS_X * 2 + 10, 3, 6], [STARS_X * 2 + 18, 7, 4], [STARS_X * 2 + 6, 10, 4]]) h += `<div class="mt-glint" style="position:absolute;left:${x}px;top:${HORIZON + y}px;width:${w}px;height:2px;background:#a9c6ff;opacity:.6"></div>`;
  if (P.rings) for (const [x, y] of [[26, 5], [74, 8], [124, 4], [150, 9], [100, 2]]) h += frameHtml(S.ring, 0, x, HORIZON + y, { cls: "mt-ring" });
  h += frameHtml(S["sand_" + P.sand], 0, 0, HORIZON);
  if (P.mist) h += frameHtml(S.mist, 0, 0, HORIZON - 16, { cls: "mt-mist", style: `opacity:${P.night ? 0.35 : 0.8}` });
  if (P.blossoms) for (const [x, y, c] of PETALS) h += at(S["loose" + c], 0, x * 2, PANEL_H - y * 2, { cls: "mt-blossom" });
  WATCHERS[P.scene].forEach(([kind, x], i) => {
    const f = D.frames[i], bottom = PANEL_H - 4, sp = S[kind];
    h += `<div class="mt-p" data-k="${i}" data-who="${kind}" style="position:absolute;left:${x * 2 - sp.w / 2}px;top:${bottom - sp.h}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, f, 0, 0, { cls: "mt-body" })}${P.snow ? frameHtml(S[kind + "Snow"], f, -(S[kind + "Snow"].w - sp.w) / 2, -(S[kind + "Snow"].h - sp.h) / 2, { cls: "mt-cap" }) : ""}</div>`;
  });
  return `<div class="mt-shore" data-scene="${P.scene}" style="position:absolute;left:0;top:0;width:${PANEL_W}px;height:${PANEL_H}px">${h}</div>`;
}
const wavesOf = (S, P) => S[(P.rough ? "rough_" : "waves_") + P.sky];
// the moving parts of a freshly drawn picture: the waves and the rain's rings
function stir(run, S, root, D) {
  const P = D.P, waves = root.querySelector(".mt-waves img");
  if (waves) inStep(run.loop(waves, wavesOf(S, P).w, P.waves, 2), P.waves);
  root.querySelectorAll(".mt-ring").forEach((el, i) => {
    const an = run.fx(el, [{ transform: "scale(.4)", opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { transform: "scale(1.3)", opacity: 0 }], { duration: 1500, iterations: Infinity });
    inStep(an, 1500 * 7);
    if (an) an.currentTime += i * 310;
  });
}
function setPose(S, root, D, i, f) {
  D.frames[i] = f;
  const el = root && root.querySelector(`.mt-p[data-k="${i}"]`);
  if (!el) return;
  setFrame(el.querySelector(".mt-body"), S[el.dataset.who], f);
  const cap = el.querySelector(".mt-cap");
  if (cap) setFrame(cap, S[el.dataset.who + "Snow"], f);
}
// the picture as it is now (while it cross-fades: the new one)
const rootOf = (M) => {
  const el = M.fixed ? M.fixed.lastElementChild : firstBox(M.shore) && firstBox(M.shore).el;
  return el ? el.querySelector(".mt-shore") : null;
};
const rest = (scene) => WATCHERS[scene].map((w) => w[2]);
const looking = (f) => (f === 9 ? 10 : 7);
// draw (again) and set going whatever is standing
function draw(run, S, el, D) {
  el.innerHTML = shoreHtml(S, D);
  stir(run, S, el, D);
}
// the card for the shore, kept while it is measured: among the wide ones with
// the picture's height free under the strip, the one whose band above is
// emptiest (0: blank), the highest of equals
function shorePick() {
  let kept = null;
  return (cards) => {
    const wide = cards.filter((c) => c.width >= PANEL_W + 2 && c.top < innerHeight);
    let c = wide.find((k) => k.el === kept);
    if (!c) {
      const need = { w: PANEL_W, up: PANEL_H - SINK, l: 0, r: 0 };
      const cost = (k) => (k.room < PANEL_H ? 1e9 : 0) + blankCost(k, need);
      c = byTop(wide).reduce((best, k) => (!best || cost(k) < cost(best) ? k : best), null);
    }
    kept = c ? c.el : null;
    return c ? [c] : [];
  };
}
const FADE = 2000;
// a picture for the bottom of the screen, on top of the one there, which fades out
function layFixed(run, S, M, ms) {
  const was = M.fixed.lastElementChild, el = document.createElement("div");
  el.style.cssText = "position:absolute;inset:0";
  M.fixed.appendChild(el);
  draw(run, S, el, M.data);
  const o = { duration: ms, easing: "ease-in-out", fill: "both" };
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], o);
  if (was) { const gone = () => was.remove(); run.fx(was, [{ opacity: 1 }, { opacity: 0 }], o).finished.then(gone, gone); }
}
function ensureShore(run, S, M, P) {
  const key = JSON.stringify(P);
  if (M.shore && M.shore.dead) M.shore = null;
  if (M.data && (M.shore || M.fixed)) {
    if (M.key === key) return;
    const was = M.data.P;
    M.key = key;
    if (was.scene !== P.scene) M.data.frames = rest(P.scene);
    // another hour or weather: a cross-fade, never a cut
    if (M.shore) fadeFrame(run, M.shore, P, FADE, "P");
    else { M.data.P = P; layFixed(run, S, M, FADE); }
    // the stars stay where they are in it, then move on up
    const stars = rootOf(M) && rootOf(M).querySelector(".mt-stars");
    if (stars && was.cluster && was.lift !== P.lift) run.fx(stars, [{ transform: `translateY(${(P.lift - was.lift) * 2}px)` }, { transform: "translateY(0)" }], { duration: 3000, delay: FADE, easing: "ease-in-out", fill: "backwards" });
    return;
  }
  M.key = key;
  M.data = { P, frames: rest(P.scene) };
  const wide = (c) => c.width >= PANEL_W + 2;
  if (DECOR.forDecor(run.owner).some(wide)) {
    M.shore = run.decorate({
      id: "matarii-shore", zone: "centre-top", w: PANEL_W, h: PANEL_H, sink: SINK, data: M.data,
      pick: shorePick(),
      draw: (box) => draw(run, S, box.el, box.data),
      grow: (box) => fadeIn(box, 1500), leave: fadeOut,
    });
    return;
  }
  // no card wide enough: the shore along the bottom of the screen
  const el = M.fixed = document.createElement("div");
  el.dataset.sfFixed = "";
  el.dataset.sfActor = "shore";
  el.style.cssText = `position:absolute;left:max(0px, calc(50% - ${PANEL_W / 2}px));bottom:0;width:${PANEL_W}px;height:${PANEL_H}px`;
  run.stage.appendChild(el);
  layFixed(run, S, M, 1500);
  run.atEnd(() => leaveFixed(run, el));
}
const leaveFixed = (run, el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.catch(() => {});
function dropShore(run, M) {
  if (M.shore && !M.shore.dead) DECOR.retire(M.shore);
  if (M.fixed) { const el = M.fixed; leaveFixed(run, el).then(() => el.remove()); }
  M.shore = M.fixed = M.data = M.key = null;
}

// ---- the dusk, night and small-hours sequence
async function watchSea(run, S, M, P, ctx) {
  const D0 = diaryOf(run, "matariiDate");
  const fresh = P.scene === "rising" && P.cluster && !D0.st.risen;
  ensureShore(run, S, M, P);
  const D = M.data;
  if (fresh) {
    // marked as it starts: a scroll or a new window draws it risen
    diaryMark(D0, "risen");
    D.frames = rest(P.scene);
    // under the horizon from the first frame: it is never seen up and then down again
    const stars = rootOf(M) && rootOf(M).querySelector(".mt-stars");
    if (stars) run.fx(stars, [{ transform: `translateY(${P.lift * 2 + 14}px)` }, { transform: "translateY(0)" }], { duration: 7000, delay: 1500, easing: "ease-out", fill: "backwards" });
    // and their light on the water comes once they are over it
    if (stars) rootOf(M).querySelectorAll(".mt-glint").forEach((el) => run.fx(el, [{ opacity: 0 }, { opacity: 0.6 }], { duration: 2500, delay: 4500, easing: "ease-in-out", fill: "backwards" }));
  }
  const pose = (i, f) => setPose(S, rootOf(M), D, i, f);
  const people = WATCHERS[P.scene];
  // heads tip back one after another; then one points, another after
  const beats = [];
  for (let i = 0; i < people.length; i++) beats.push(fresh ? 1600 : 700, () => pose(i, looking(people[i][2])));
  const pointer = people.findIndex((w) => w[2] === 6);
  // nobody points at a cloud: under it they only look
  if (pointer >= 0 && P.cluster) {
    const who = P.scene === "rising" ? people.length - 1 : pointer;
    beats.push(fresh ? 3000 : 1500, () => pose(who, 8), 3500, () => pose(who, 7));
    if (people.length > 2 && P.scene === "rising") beats.push(1200, () => pose(1, 8), 2500, () => pose(1, 7));
  }
  beats.push(3000, () => people.forEach((w, i) => pose(i, w[2])), 1500);
  // breath in the cold, a drop of sweat in the heat
  if (P.freezing || P.hot) {
    for (let k = 0; k < 5; k++) beats.push(() => {
      const i = k % people.length, root = rootOf(M), el = root && root.querySelector(`.mt-p[data-k="${i}"]`);
      // puff and sweat take places on the screen, not in the picture
      const o = M.fixed ? M.fixed.getBoundingClientRect() : firstBox(M.shore);
      if (!el || !o) return;
      const where = M.fixed ? { fixed: true } : { parent: M.shore.g };
      const x = o.x + el.offsetLeft, y = o.y + el.offsetTop + (D.frames[i] === 9 || D.frames[i] === 10 ? (el.dataset.who === "child" ? 8 : 12) : 0);
      if (P.freezing) breath(run, x + 28, y + 13, where);
      else sweat(run, x + 23, y + 8, where);
    }, 900);
  }
  await run.beats(...beats);
}

// ---- the afternoon: the weaver's table
// the finished crown is held out over the table at the height of the chest, clear of the face
const TABLE_W = 76, TABLE_H = 48;
function tableHtml(S, D) {
  const cap = D.snow ? frameHtml(S.weaverSnow, D.hands, 4, TABLE_H - 4 - S.weaver.h, { cls: "mt-cap" }) : "";
  let h = frameHtml(S.weaver, D.hands, 4, TABLE_H - 4 - S.weaver.h, { cls: "mt-weaver" }) + cap
    + frameHtml(S.table, 0, TABLE_W - S.table.w + 2, TABLE_H - S.table.h)
    + (D.snow ? frameHtml(S.tableSnow, 0, TABLE_W - S.table.w + 2, TABLE_H - S.table.h, { cls: "mt-cap" }) : "");
  // finished crowns lie at the far end; the one being woven by the hands
  for (let i = 0; i < D.done; i++) h += frameHtml(S.crown, 3, 52, TABLE_H - S.table.h - 4 - i * 4, { cls: "mt-done" });
  h += D.hands === 2 ? frameHtml(S.crown, 3, 31, TABLE_H - 4 - S.weaver.h + 11, { cls: "mt-crown" })
    : frameHtml(S.crown, D.stage, 24, TABLE_H - S.table.h - 2, { cls: "mt-crown" });
  return h;
}
// a card of its own with a blank spot above it, so it covers no text or button
const TABLE_NEED = { w: TABLE_W, up: TABLE_H - 2, l: 0, r: 0, inset: 12 };
const tableFits = (c) => c.width >= TABLE_W + 24 && !(c.room < TABLE_H + 4) && !blankCost(c, TABLE_NEED);
// the table on the card whose element is el
function setTable(run, S, M, snow, el) {
  M.table = run.decorate({
    id: "matarii-table", zone: "top-right", w: TABLE_W, h: TABLE_H, inset: 12, sink: 2,
    data: { hands: 0, stage: 0, done: Math.min(2, diaryOf(run, "matariiDate").st.crowns || 0), snow },
    pick: onCardEl(el),
    draw: (box) => { box.el.innerHTML = tableHtml(S, box.data); },
    grow: (box) => fadeIn(box, 1200), leave: fadeOut,
  });
}
function dropTable(M) {
  if (M.table && !M.table.dead) DECOR.retire(M.table);
  M.table = null;
}
// the weaving: the crown grows, is held up, and joins the others
async function weave(run, M) {
  const d = M.table;
  if (!d || d.dead) return;
  const set = (k, v) => setDecor(d, k, v);
  const work = async (n) => { for (let i = 0; i < n; i++) { set("hands", i % 2); if (!(await run.sleep(420))) return false; } return true; };
  set("stage", 0);
  for (let s = 1; s <= 3; s++) {
    if (!(await work(6))) return;
    set("stage", s);
  }
  if (!(await work(4))) return;
  set("hands", 2);
  if (!(await run.sleep(1800))) return;
  const D0 = diaryOf(run, "matariiDate"), n = (D0.st.crowns || 0) + 1;
  diaryMark(D0, "crowns", n);
  set("stage", 0);
  set("done", Math.min(2, n));
  set("hands", 0);
}

// ---- the afternoon: the float and the dancers behind it
function actor(C, run, S, kind, who, look) {
  return C.actor(S[kind], who, {
    speed: 34, cycle: 640,
    dress: (el) => LOOKS.dress(run, el, who === "float" ? { ...look, sweat: false, breath: false, glow: false } : look,
      { strips: { snow: S[kind + "Snow"] }, glow: 50, mouth: [4, 12], brow: [4, 8] }),
  });
}
const DANCERS = ["dancer0", "dancer1", "dancer2"];
// how many dancers follow on a card w px wide
const dancersFor = (w) => (w >= 330 ? 3 : 2);
// how far each one's middle is behind the float's, for figures of these widths, the float first
const GAP = 6;
const spacing = (widths) => widths.reduce((off, w, i) => [...off, i ? off[i - 1] + (widths[i - 1] + w) / 2 + GAP : 0], []);
async function paradeScene(C, run, S, L, side, look) {
  const all = [actor(C, run, S, "float", "float", look), ...DANCERS.slice(0, dancersFor(Math.abs(L.x1 - L.x0) + 100)).map((k) => actor(C, run, S, k, "dancer", look))];
  // one procession: each comes into view where the card begins as far behind
  // as it stays, so they halt together, dance, go on and leave together
  const off = spacing(all.map((a) => a.w)), run0 = Math.abs(L.x1 - L.x0);
  const mid = Math.min(run0, Math.max(run0 * 0.66, off[off.length - 1]));
  await Promise.all(all.map(async (a, i) => {
    await $(C.wait((off[i] / a.speed) * 1000));
    C.place(a, L.x0, L.y, side);
    // walking from the first step: whoever stood still to fade in would have the next one run up
    run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    await $(C.walk(a, L, L.x0 + side * (mid - off[i])));
    if (i) await $(C.hold([[a, DANCE, side]], 3400, 420));
    else { C.pose(a, 6, side); await $(C.wait(3400)); }
    await $(C.walk(a, L, L.x0 + side * (run0 - off[i])));
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 600));
    a.el.style.display = "none";
  }));
}
// no card wide enough: the same along the bottom of the screen, all at one speed
function strollParade(run, S, side, look) {
  return castPass(run, { side, legs: null }, async (C) => {
    const all = [actor(C, run, S, "float", "float", look), ...DANCERS.slice(0, 2).map((k) => actor(C, run, S, k, "dancer", look))];
    // px per ms: the walk's own, faster on a wide screen (across in 20 s)
    const v = Math.max(0.036, (C.vw + all[0].w) / 20000);
    // each starts out of sight, so it waits for the ones before it to clear the edge
    await Promise.all(all.map((a, i) => C.wait(all.slice(0, i).reduce((d, b) => d + b.w + GAP, 0) / v).then((ok) => ok && C.stroll(a, side, (C.vw + a.w) / v))));
  });
}
// the float's card: wide, with room for it; never the table's
const FLOAT_NEED = [260, 224];
// The cards of an afternoon, settled before anything is drawn: { float (a
// card, or null: along the bottom of the screen), table (a card element, or
// null: none) }. tables: the card elements a table fits on; floatOn(avoid):
// a card for the float that is not one of avoid, or null. Both when they fit
// on two cards; with room on one only the float has it.
function share(tables, floatOn) {
  for (const t of tables) { const float = floatOn([t]); if (float) return { float, table: t }; }
  const float = floatOn([]);
  return { float, table: float ? null : tables[0] || null };
}
async function afternoon(run, S, M, ctx) {
  const look = lookOf(ctx), side = (M.seq++) % 2 ? -1 : 1, snow = ctx.family === "snow";
  const pass = DECOR.forPass(run.owner), own = ownCard(run);
  const floatOn = (avoid) => FLOAT_NEED.reduce((c, w) => c || pickCard(pass, w, { own, avoid, room: 64 }), null);
  // a table whose card has gone from sight is set up anew
  if (M.table && !firstBox(M.table)) dropTable(M);
  const box = firstBox(M.table);
  let card;
  if (box) { setDecor(M.table, "snow", snow); card = floatOn([box.card.el]); }
  else {
    const to = share(byTop(DECOR.forDecor(run.owner), tableFits).map((c) => c.el), floatOn);
    card = to.float;
    if (to.table) setTable(run, S, M, snow, to.table);
  }
  if (!card) { await Promise.all([strollParade(run, S, side, look), weave(run, M)]); return; }
  const L = cardLeg(card, side, 50);
  await Promise.all([
    castPass(run, { side, legs: [L], stand: 6 }, (C) => paradeScene(C, run, S, L, side, look)),
    weave(run, M),
  ]);
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), M = run.mt || (run.mt = { seq: 0 }), P = plan(ctx);
  if (!(await run.settle(1500))) return;
  if (P.shore) {
    dropTable(M);
    await watchSea(run, S, M, P, ctx);
  } else {
    dropShore(run, M);
    await afternoon(run, S, M, ctx);
  }
  await run.sleep(600);
}

defineSeason({
  id: "matarii-i-nia-fr",
  name: "Matari'i i ni'a",
  aka: ["Te Tau 'Auhune", "la fête de l'Abondance"],
  since: "0.3.4",
  cultures: ["france"],
  date: DATE.fixed(11, 20),
  region: "Polynésie française",
  parts: { lead: { days: 0 }, day: { phases: ["afternoon", "dusk", "night"] }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    decor: { name: "the shore", id: "matarii-shore", min: 1 },
  },
  internals: {
    ART, sprites, sceneOf, SCENE_OF, plan, lookOf, OVERCAST, LIFT, WATCHERS, PETALS, STARS_X, PANEL_W, PANEL_H, HORIZON, TABLE_W, TABLE_H, FLOAT_NEED, DANCERS, dancersFor, DANCE, GAP, spacing, share, SHORE_W, SKY_H, SAND, thin,
    person, WATCHER, OTHER, CHILD, DANCER, DANCER_M, WEAVER, FLOAT, CROWN, STARS,
  },
});
} // end of the show's own code
}
