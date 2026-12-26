// Skyfolk 0.3.4, show file "flamme-du-canigou-fr": built from src/seasons/flamme-du-canigou-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "flamme-du-canigou-fr";
export const helpers = ["diary","embers","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, STOP, blankCost, cardLeg, cast, castPass, cell, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, firstBox, fr, frameEl, frameHtml, grid, hl, inkCost, lazyArt, line, onLeg, out, ownCard, pen, pickCard, propLive, px, quietX, routeStepIn, safe, shadesAt, shadesOn, shown, snowTop, spotNeed, stamp, steadyGlowHtml, wearFrame, windOf } = K;
{ // the show's own code
// flamme-du-canigou-fr: Flama del Canigó (Roussillon, 23–24 Jun; 21 Jun: walkers take ribboned bundles of sticks up the mountain; 22 Jun: the flame leaves the brick gate tower in a hand lantern for the summit; 23 Jun: a fire on the summit, a relay of runners handing the flame on, the climb up the tower at dusk, the village bonfire and a ring of dancers holding hands; 24 Jun: embers, a bunch of four herbs on a door, the lantern back in the tower window)
//
// One small flame, always held: at any moment of a scene one hand, window
// or small figure on the path has the lantern (data-flame), and the next has
// it before the last lets go. It comes down from the mountain from runner to
// runner and lights the fires of the plain. No flag and no flag colours
// anywhere; nobody is ever on or over a fire.

// ---- art
const FC_PAL = {
  ...PAL, ...EMBER,
  p: "#8e6bbf", q: "#e08ab0", t: "#2f9e9a", // ribbons and shirts: violet, pink, teal
  R: "#8f8b9c", L: "#bcb8c8", M: "#66637a", G: "#6f9455", D: "#3f6a3a", // the mountain: rock, its light and shade, grass, trees
  c: "#e8d9a8", // the path
  B: "#b0624a", m: "#8c4a38", I: "#c87c60", // brick, its mortar, a lighter brick
  S: "#d8d0c0", z: "#9b9284", // stone
  Y: "#fff0c0", j: "#b08a48", // the lantern's glass and brass
  V: "#3f7f7a", W: "#2f6260", // the door
  h: "#e8d77a", f: "#a8c98a", // immortelle, stonecrop
  Z: "#34556a", // the cape
  x: "#dfe6ee", X: "#c3ccd8", // mist
};

// A figure, facing right, 18 × 19. arm: "down" | "out" (the hand that holds
// the lantern, at (16, 6)) | "both" (both arms reaching to it) | "carry" (a
// load in the arms) | "up". legs [back, front]: how far each foot is out.
// brace: bent into the wind, the near shoulder up before the chin.
function figure(c, o) {
  const g = grid(18, 19), [P, H] = pen(g), x = o.brace ? 3 : o.lean || 0;
  H(4 + x, 8 + x, 0, "H"); H(3 + x, 9 + x, 1, "H"); P(3 + x, 2, "H"); P(3 + x, 3, "H"); P(3 + x, 4, "H");
  if (c.long) { P(3 + x, 5, "H"); P(3 + x, 6, "H"); P(2 + x, 3, "H"); P(2 + x, 4, "H"); P(2 + x, 5, "H"); }
  H(4 + x, 8 + x, 2, "s"); H(4 + x, 8 + x, 3, "s"); H(4 + x, 8 + x, 4, "s"); H(5 + x, 7 + x, 5, "s");
  P(5 + x, 3, "k"); P(7 + x, 3, "k");
  for (let y = 6; y <= 11; y++) { const w = o.brace ? 3 - ((y - 6) >> 1) : x; H(4 + w, 8 + w, y, "J"); }
  if (o.brace) { H(7 + x, 9 + x, 5, "J"); H(6 + x, 9 + x, 6, "J"); }
  H(4, 8, 12, "P");
  const [a, b] = o.legs || [0, 0];
  for (let y = 13; y <= 17; y++) {
    const t = (y - 12) / 6, col = y <= 14 ? "P" : "s";
    H(4 + Math.round(a * t), 5 + Math.round(a * t), y, col); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, col);
  }
  H(4 + a, 6 + a, 18, "k"); H(7 + b, 9 + b, 18, "k");
  const arm = (x0, y0, x1, y1) => {
    line(g, x0, y0, x1, y1, "s");
    line(g, x0, y0, Math.round(x0 + (x1 - x0) * 0.4), Math.round(y0 + (y1 - y0) * 0.4), "J");
  };
  if (o.arm === "out") { arm(3 + x, 7, 3 + x, 11); arm(8 + x, 8, 16, 6); P(16, 7, "s"); }
  else if (o.arm === "both") { arm(6 + x, 10, 15, 7); arm(8 + x, 7, 16, 6); P(16, 7, "s"); P(15, 6, "s"); }
  else if (o.arm === "carry") { arm(3 + x, 7, 7, 11); arm(8 + x, 7, 11, 10); P(12, 10, "s"); }
  else if (o.arm === "up") { arm(3 + x, 7, 3 + x, 11); arm(8 + x, 7, 12, 2); P(12, 1, "s"); }
  else { arm(3 + x, 7, 3 + x, 11); arm(8 + x, 7, 9 + x, 11); }
  return out(g);
}
const STEPS = [[-3, 3], [-1, 1], [1, -1], [0, 0]];
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 a hand raised.
const framesOf = (c, arm, lean = 0, brace = false) => [
  ...STEPS.map((legs) => figure(c, { legs, arm, lean, brace })), figure(c, { legs: [-3, 3], arm: arm === "out" ? "out" : "up", brace }),
  figure(c, { legs: [-3, 3], arm: arm === "out" ? "out" : "up", brace }),
  figure(c, { arm, brace }), figure(c, { arm: arm === "out" ? "both" : "up", brace }),
];
const PEOPLE = {
  runA: { H: PAL.a, J: PAL.u, P: PAL.k }, runB: { H: PAL.k, J: PAL.e, P: PAL.k, long: true },
  runC: { H: PAL.b, J: "#8e6bbf", P: "#3d3a55" }, walkA: { H: PAL.a, J: "#2f9e9a", P: PAL.b },
  walkB: { H: PAL.k, J: PAL.w, P: PAL.u, long: true }, walkC: { H: "#9a9a9a", J: PAL.v, P: PAL.a },
};
const palOf = (c) => ({ ...FC_PAL, H: c.H, J: c.J, P: c.P });
const BASE = framesOf({}, "down"), BASE_LONG = framesOf({ long: true }, "down"), BASE_WIND = framesOf({}, "out", 0, true);

// The hand lantern, 9 × 11: a ring, a brass roof and foot, pale glass between
// two dark posts and the flame.
const LANTERN = [
  "...kkk...",
  "...k.k...",
  "....k....",
  "..jjjjj..",
  ".jjjjjjj.",
  ".kYYFYYk.",
  ".kYFFFYk.",
  ".kYFEFYk.",
  ".kFEEEFk.",
  ".kYEEEYk.",
  ".jjjjjjj.",
];
const CAPE = [
  "ZZZZ...........",
  "ZZZZZZZZZ......",
  "ZZZZZZZZZZZZZZ.",
  "ZZZ.ZZZZZZZZZZZ",
  "Z..............",
];
const SHIELD = [".ss.", "sss.", "ss..", "ss..", ".s.."];
// A small bundle of sticks, 12 × 6: their ends uneven, a ribbon (r) round the
// middle with its ends hanging.
const STICKS = [
  ".l..l..l..a.",
  "blaabrrblal.",
  "lbbllrrllbbl",
  ".aablrrbaab.",
  ".b..arr..b..",
  "....r..r....",
];
const bundle = (ribbon) => STICKS.map((q) => q.replace(/r/g, ribbon));
const BUNDLES = ["u", "p", "n", "t", "q", "e"].map(bundle);

// The mountain, 84 × 60: the top 14 rows are clear for the summit fire.
const HEAD = 14;
const PEAK = [[0, 45], [7, 39], [15, 31], [20, 32], [27, 19], [31, 17], [35, 8], [56, 8], [60, 16], [64, 13], [70, 25], [75, 29], [83, 45]];
const topAt = (x) => {
  for (let i = 1; i < PEAK.length; i++) {
    const [x0, y0] = PEAK[i - 1], [x1, y1] = PEAK[i];
    if (x <= x1) return Math.round(y0 + ((y1 - y0) * (x - x0)) / (x1 - x0));
  }
  return 45;
};
// The path up, as feet positions on the mountain's 84 × 46.
const PATH = [[12, 45], [32, 38], [19, 33], [39, 26], [29, 20], [33, 16], [35, 8]];
const noise = (x, y) => ((Math.imul(x + 3, 73856093) ^ Math.imul(y + 5, 19349663)) >>> 3) % 23;
function mountain(snow) {
  const g = grid(84, HEAD + 46);
  for (let x = 0; x < 84; x++) for (let y = topAt(x); y <= 45; y++) {
    const n = noise(x, y), edge = 25 + (noise(x >> 1, 7) % 7) - 3;
    let ch = y < edge ? (x > 52 + (y >> 2) ? "M" : n < 2 ? "L" : n === 4 ? "M" : "R") : "G";
    if (y >= edge && n === 6) ch = "D";
    px(g, x, y + HEAD, ch);
  }
  // fir trees on the lower slopes, three rows each
  for (let j = 0; j < 4; j++) for (let i = 0; i < 14; i++) {
    const x = 3 + i * 6 + (noise(i, j) % 4) + (j % 2) * 3, y = 27 + j * 5 + (noise(j, i) % 3);
    if (y + 2 > 45 || y - 1 < topAt(x)) continue;
    px(g, x, y + HEAD - 1, "D"); hl(g, x - 1, x + 1, y + HEAD, "D"); hl(g, x - 2, x + 2, y + HEAD + 1, "D"); px(g, x, y + HEAD + 2, "a");
  }
  hl(g, 36, 55, HEAD + 8, "L");
  for (const [x0, y0, x1, y1] of [[46, 10, 40, 22], [52, 10, 62, 27], [63, 13, 66, 24], [30, 17, 24, 27]]) line(g, x0, y0 + HEAD, x1, y1 + HEAD, "M");
  for (const [x0, y0, x1, y1] of [[35, 9, 30, 17], [44, 9, 52, 20]]) line(g, x0, y0 + HEAD, x1, y1 + HEAD, "L");
  for (let i = 1; i < PATH.length; i++) line(g, PATH[i - 1][0], PATH[i - 1][1] + HEAD, PATH[i][0], PATH[i][1] + HEAD, "c");
  if (snow) for (let x = 0; x < 84; x++) { const y = topAt(x); if (y < 26) { px(g, x, y + HEAD, "n"); if (y < 16) px(g, x, y + HEAD + 1, "n"); } }
  return out(g);
}
// Mist, 84 × 44 (laid over the mountain's upper rows): a rounded bank over the
// summit and all that is on it, lit from above, and small loose banks lower
// down, which keep inside the mountain's outline (a row over its edge at most).
const CAP = [[46, 0, 6, 5], [39, 2, 7, 5], [54, 1, 6, 5], [47, 6, 13, 6], [35, 8, 7, 4], [60, 8, 6, 4]];
const BANKS = [[31, 20, 7, 3], [51, 20, 8, 2], [67, 24, 6, 2], [22, 30, 8, 2], [43, 28, 9, 2], [66, 30, 7, 2]];
const MIST = (() => {
  const g = grid(84, 44);
  const bank = ([cx, cy, rx, ry], free) => {
    for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) {
      if ((free || y >= topAt(x) - 1) && ((x - cx) / (rx + 0.5)) ** 2 + ((y - cy) / (ry + 0.5)) ** 2 <= 1) px(g, x, y + HEAD, y < cy ? "x" : "X");
    }
  };
  BANKS.forEach((q) => bank(q));
  CAP.forEach((q) => bank(q, true));
  return out(g);
})();
// The bundles heaped on the summit, 18 × 11, their ribbons plain to see:
// from 1 (the first few) to HEAP_FULL, one more with every step.
const HEAP_FULL = 4;
function heap(n) {
  const g = grid(18, 11);
  const stick = (x, y, w, ch, rib) => { const m = x + (w >> 1); hl(g, x, x + w, y - 1, "l"); hl(g, x, x + w, y, ch); hl(g, m, m + 1, y - 1, rib); hl(g, m, m + 1, y, rib); };
  stick(0, 10, 7, "a", "u"); stick(9, 10, 8, "b", "q");
  if (n > 1) stick(2, 8, 6, "b", "n");
  if (n > 2) { stick(10, 8, 6, "a", "e"); stick(4, 6, 8, "a", "t"); }
  if (n > 3) { line(g, 1, 10, 9, 1, "a"); line(g, 16, 10, 9, 1, "b"); stick(5, 4, 7, "b", "p"); }
  return out(g);
}
const HEAPS = [1, 2, 3, 4].map(heap);
// A fire's flames, w × h: two shapes to step between, slowly.
function blaze(w, h, k) {
  const g = grid(w, h), mid = (w - 1) / 2;
  const tongue = (cx, top, half, ch) => {
    for (let y = top; y < h; y++) {
      const t = (y - top) / Math.max(1, h - 1 - top), r = Math.round(half * Math.pow(t, 0.6) * (t > 0.85 ? 0.85 : 1));
      hl(g, Math.round(cx) - r, Math.round(cx) + r, y, ch);
    }
  };
  tongue(mid - w / 5, k ? 4 : 2, w / 4, "E"); tongue(mid + w / 5, k ? 2 : 5, w / 4, "E"); tongue(mid + (k ? 1 : -1), 0, w / 3, "E");
  tongue(mid + (k ? -1 : 1), Math.round(h * 0.35), w / 5, "F"); tongue(mid - w / 5, Math.round(h * 0.65), w / 8, "F");
  return out(g);
}
const PEAKFIRE = [blaze(13, 15, 0), blaze(13, 15, 1)];
// The village bonfire, 14 × 13, its foot on the last row. 0 laid, 1-2
// flames, 3-4 the small fire of a wet night, 5 the embers, burnt low.
const FIRE_FOOT = 12;
function fire(f) {
  const g = grid(14, FIRE_FOOT + 1), F = FIRE_FOOT;
  const logs = () => { line(g, 1, F, 12, F - 2, "a"); line(g, 1, F - 2, 12, F, "b"); };
  if (f === 0) { line(g, 3, F, 7, F - 9, "b"); line(g, 10, F, 6, F - 9, "a"); line(g, 6, F, 7, F - 8, "l"); line(g, 8, F, 6, F - 7, "a"); logs(); }
  if (f === 1 || f === 2) { logs(); return stamp(out(g), blaze(12, 11, f - 1), 1, F - 11); }
  if (f === 3 || f === 4) { logs(); return stamp(out(g), blaze(8, 8, f - 3), 3, F - 8); }
  if (f === 5) {
    // a low mound of ash and charred ends, the embers in it, one lick of flame
    for (let y = F - 2; y <= F; y++) for (let x = 5 - 2 * (y - F + 2); x <= 8 + 2 * (y - F + 2); x++) px(g, x, y, ["A", "a", "E", "A", "a", "A", "k"][(x * 3 + y * 5) % 7]);
    hl(g, 0, 2, F, "a"); hl(g, 11, 13, F, "b"); px(g, 7, F - 3, "E");
  }
  return out(g);
}
const FIRES = [0, 1, 2, 3, 4, 5].map(fire);

// The village green and the ring: ten dancers hand in hand round the fire,
// seen a little from above, on an oval of grass. The fire stands in its
// middle (its foot on row FIRE_Y); the far side passes well above the flames
// and the near side well below the foot, with clear ground all round it.
// 8 frames turn the ring two places (the two looks alternate).
const RING_W = 88, RING_H = 54, RING_CX = 43.5, RING_CY = 32, RING_RX = 39, RING_RY = 20, RING_N = 10;
const FIRE_Y = 31, FIRE_X = (RING_W - 14) / 2;
function green(snow) {
  const g = grid(RING_W, RING_H);
  for (let y = 0; y < RING_H; y++) for (let x = 0; x < RING_W; x++) {
    const r = ((x - RING_CX) / 43.5) ** 2 + ((y - RING_CY) / 21) ** 2, n = noise(x, y);
    if (r > 1 || (r > 0.94 && (x + y) % 2)) continue;
    px(g, x, y, snow && n < 9 ? "n" : n === 6 || n === 13 ? "D" : "G");
  }
  return out(g);
}
const DANCERS = [["u", "k", "a"], ["n", "b", "k"], ["p", "k", "b"], ["t", "a", "a"]];
function ring(k, snow) {
  const g = grid(RING_W, RING_H);
  const list = Array.from({ length: RING_N }, (_, i) => {
    const th = ((i + k / 4) / RING_N) * Math.PI * 2;
    return { x: Math.round(RING_CX + RING_RX * Math.cos(th)), y: Math.round(RING_CY + RING_RY * Math.sin(th)), look: DANCERS[((i % 2) * 2) + (i % 4 > 1 ? 1 : 0)], i };
  });
  // the joined hands first, so each dancer stands in front of the arms
  list.forEach((d, j) => {
    const e = list[(j + 1) % RING_N], mx = Math.round((d.x + e.x) / 2), my = Math.round((d.y + e.y) / 2) - 6;
    // each arm in its own sleeve as far as the elbow, so two arms are seen
    for (const q of [d, e]) { line(g, q.x, q.y - 7, mx, my, "s"); line(g, q.x, q.y - 7, Math.round(q.x + (mx - q.x) * 0.6), Math.round(q.y - 7 + (my - q.y + 7) * 0.6), q.look[0]); }
  });
  for (const d of [...list].sort((a, b) => a.y - b.y)) {
    const [J, P, H] = d.look, x = d.x, y = d.y, step = (k + d.i) % 2;
    hl(g, x - 1, x + 1, y - 12, H); px(g, x - 2, y - 11, H); hl(g, x - 1, x + 1, y - 11, "s"); hl(g, x - 1, x + 1, y - 10, "s");
    for (let j = y - 9; j <= y - 5; j++) hl(g, x - 2, x + 2, j, J);
    hl(g, x - 2, x + 2, y - 4, P);
    for (let j = y - 3; j <= y - 1; j++) { px(g, x - 1 - (step && j > y - 2 ? 1 : 0), j, "s"); px(g, x + 1 + (!step && j > y - 2 ? 1 : 0), j, "s"); }
    px(g, x - 1 - step, y, "k"); px(g, x + 1 + (1 - step), y, "k");
    if (snow) hl(g, x - 1, x + 1, y - 12, "n");
  }
  return out(g);
}

// The brick gate tower, 30 × 58: merlons, a corbelled band, one window and
// the arched gate. The top 10 rows are clear for whoever stands up there.
function tower(snow) {
  const g = grid(30, 58);
  const brick = (x0, x1, y0, y1) => {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const course = Math.floor(y / 3), seam = y % 3 === 2 || (x + (course % 2) * 3) % 6 === 0;
      px(g, x, y, x >= x1 - 2 ? "m" : seam ? "m" : (x * 5 + course * 7) % 13 < 3 ? "I" : "B");
    }
  };
  brick(3, 26, 17, 57);
  brick(1, 28, 13, 16); hl(g, 1, 28, 16, "S"); for (let x = 3; x <= 26; x += 4) px(g, x, 17, "S");
  for (const x of [1, 8, 15, 22]) { brick(x, x + 5, 9, 12); hl(g, x, x + 5, 9, "S"); if (snow) hl(g, x, x + 5, 8, "n"); }
  // the window, arched, 10 × 12 inside a stone frame
  for (let y = 20; y <= 33; y++) for (let x = 9; x <= 20; x++) if (!(y < 22 && (x < 11 - (y - 20) || x > 18 + (y - 20)))) px(g, x, y, x === 9 || x === 20 || y === 20 || y === 33 ? "S" : "a");
  px(g, 10, 21, "S"); px(g, 19, 21, "S");
  // the gate
  for (let y = 40; y <= 57; y++) for (let x = 8; x <= 21; x++) {
    const r = Math.hypot(x - 14.5, Math.min(0, y - 47));
    if (r <= 7) px(g, x, y, r > 5 ? "S" : x === 14 || x === 15 ? "k" : "a");
  }
  for (const [x, y] of [[5, 24], [5, 25], [5, 26], [23, 24], [23, 25], [23, 26]]) px(g, x, y, "k");
  if (snow) hl(g, 1, 28, 13, "n");
  return out(g);
}
// In the window, 10 × 12: someone's head and hand holding the lantern
// (long: long hair, as the bearer who went in at the gate).
function atWindow(long) {
  const g = grid(10, 12);
  for (let y = 0; y < 12; y++) hl(g, 0, 9, y, y < 1 ? "a" : "m");
  hl(g, 0, 2, 2, "H"); hl(g, 0, 3, 3, "H"); hl(g, 1, 3, 4, "s"); hl(g, 1, 3, 5, "s"); px(g, 2, 4, "k"); hl(g, 0, 2, 6, "s");
  for (let y = 7; y < 12; y++) hl(g, 0, 3, y, "J");
  px(g, 0, 4, "H"); if (long) for (let y = 4; y <= 8; y++) px(g, 0, y, "H");
  // the lantern
  hl(g, 6, 7, 2, "k"); hl(g, 5, 8, 3, "k");
  for (let y = 4; y <= 8; y++) { px(g, 4, y, "k"); px(g, 9, y, "k"); hl(g, 5, 8, y, "Y"); }
  px(g, 6, 5, "F"); px(g, 7, 5, "F"); hl(g, 6, 7, 6, "E"); hl(g, 5, 8, 7, "E"); hl(g, 6, 7, 8, "F"); hl(g, 4, 9, 9, "k");
  line(g, 3, 8, 6, 2, "J"); px(g, 6, 2, "s"); px(g, 7, 2, "s");
  return out(g);
}
// Up among the merlons, 22 × 14: the same bearer holding the lantern up.
function onTop(long) {
  const g = grid(22, 14);
  hl(g, 4, 8, 2, "H"); hl(g, 3, 9, 3, "H"); for (let y = 4; y <= 6; y++) hl(g, 4, 8, y, "s"); px(g, 3, 4, "H"); px(g, 5, 5, "k"); px(g, 7, 5, "k");
  for (let y = 7; y < 14; y++) hl(g, 3, 9, y, "J");
  if (long) for (let y = 4; y <= 9; y++) hl(g, 2, 3, y, "H");
  line(g, 9, 8, 13, 5, "J"); line(g, 12, 6, 14, 3, "s");
  const l = [".kkk.", "kkkkk", "kYFYk", "kFEFk", "kEEEk", "kkkkk"];
  l.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, 13 + x, 3 + y, ch); }));
  px(g, 14, 2, "s"); px(g, 15, 2, "s");
  return out(g);
}

// Small figures far off on the mountain, 14 × 12, facing right, the body's
// middle on column 4: two steps, with a bundle or with the lantern (a brass
// roof and foot, pale glass, the flame: large enough to be told from it), in
// rain under a cape.
const MINI_X = 4;
function mini(load, step) {
  const g = grid(14, 12), y0 = 1;
  hl(g, 3, 5, y0, "H"); px(g, 2, y0 + 1, "H"); hl(g, 3, 5, y0 + 1, "s"); hl(g, 3, 5, y0 + 2, "s"); px(g, 5, y0 + 1, "k");
  for (let y = 3; y <= 6; y++) hl(g, 3, 5, y0 + y, "J");
  hl(g, 3, 5, y0 + 7, "P");
  for (const x of [3 - step, 5 + step]) { px(g, x, y0 + 8, "P"); px(g, x, y0 + 9, "s"); px(g, x, y0 + 10, "k"); }
  if (load === "bundle") { hl(g, 0, 7, y0 + 3, "l"); hl(g, 0, 6, y0 + 4, "a"); hl(g, 1, 7, y0 + 5, "b"); px(g, 1, y0 + 3, "n"); px(g, 1, y0 + 4, "n"); px(g, 1, y0 + 5, "n"); }
  if (load === "lantern" || load === "cape") {
    line(g, 5, y0 + 4, 9, y0 + 2, "s"); px(g, 10, 1, "k"); hl(g, 9, 11, 2, "j"); hl(g, 8, 12, 3, "j");
    for (const [y, r] of [[4, "YFFFY"], [5, "YFEFY"], [6, "FEEEF"], [7, "YEEEY"]]) [...r].forEach((ch, i) => px(g, 8 + i, y, ch));
    hl(g, 8, 12, 8, "j");
    if (load === "cape") { hl(g, 3, 6, 4, "Z"); hl(g, 3, 9, 3, "Z"); hl(g, 5, 12, 2, "Z"); hl(g, 7, 13, 1, "Z"); hl(g, 12, 13, 3, "Z"); px(g, 3, 5, "Z"); }
  }
  return out(g);
}

// A house door, 26 × 36, and the bunch of four herbs, 13 × 15: St John's
// wort (yellow flowers), immortelle, stonecrop and a walnut leaf, with dew.
const DOOR = (() => {
  const g = grid(26, 36);
  for (let y = 0; y < 36; y++) for (let x = 0; x < 26; x++) {
    const stone = x < 4 || x > 21 || y < 5;
    if (y < 4 && (x < 3 - y || x > 22 + y)) continue;
    px(g, x, y, stone ? ((x * 3 + y * 7) % 11 < 2 || y === 4 || (y % 7 === 6 && (x < 4 || x > 21)) ? "z" : "S") : x % 5 === 3 ? "W" : "V");
  }
  hl(g, 6, 19, 27, "W"); px(g, 19, 23, "k"); px(g, 19, 24, "k"); hl(g, 1, 24, 35, "z"); px(g, 13, 7, "k");
  return out(g);
})();
const HERBS = [
  "......a......",
  ".....a.a.....",
  "..hh.a.a.....",
  ".hhhh.a..yy..",
  ".hhh.DaD.yyy.",
  "..y.yDaDyybyy",
  ".yybyDaD.yyy.",
  "..yy.DaDfyff.",
  "eee..aaaffff.",
  "eDee.lll.fvff",
  "eeDee.a.fffv.",
  ".eeDeea..ff..",
  "..eeDe.a.....",
  "...eee..a....",
  "....v........",
];
// A shimmer of heat over the path, 12 × 4.
const SHIMMER = ["..nn....nn..", ".n..n..n..n.", "n....nn....n", "............"];

const art = (frames, o) => ({ frames, pal: FC_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, c]) => [
    [k, art(framesOf(c, "down"), { pal: palOf(c) })],
    [`${k}Hold`, art(framesOf(c, "out", k.startsWith("run") ? 1 : 0), { pal: palOf(c) })],
    [`${k}Load`, art(framesOf(c, "carry"), { pal: palOf(c) })],
    ...(k.startsWith("run") ? [[`${k}Wind`, art(framesOf(c, "out", 1, true), { pal: palOf(c) })]] : []),
  ])),
  snow: over(snowTop(BASE, { rel: true, maxRow: 1 })), snowLong: over(snowTop(BASE_LONG, { rel: true, maxRow: 1 })),
  shades: over(shadesOn(BASE, shadesAt([]))), shadesWind: over(shadesOn(BASE_WIND, shadesAt([]))),
  lantern: art([LANTERN]), cape: art([CAPE]), shield: art([SHIELD]),
  bundle: art(BUNDLES),
  mountain: art([mountain(false), mountain(true)]), mist: over([MIST]), heap: art(HEAPS), peakfire: art(PEAKFIRE),
  mini: art([mini("lantern", 0), mini("lantern", 1)], { pal: palOf(PEOPLE.runA) }), miniCape: art([mini("cape", 0), mini("cape", 1)], { pal: palOf(PEOPLE.runA) }),
  ...Object.fromEntries(["walkA", "walkB", "walkC"].map((k) => [`${k}Mini`, art([mini("bundle", 0), mini("bundle", 1)], { pal: palOf(PEOPLE[k]) })])),
  fire: art(FIRES), green: art([green(false), green(true)]), ring: art([0, 1, 2, 3, 4, 5, 6, 7].map((k) => ring(k, false))), ringSnow: art([0, 1, 2, 3, 4, 5, 6, 7].map((k) => ring(k, true))),
  tower: art([tower(false), tower(true)]), ...Object.fromEntries(["runA", "runB"].flatMap((k) => [
    [`${k}Window`, art([atWindow(PEOPLE[k].long)], { pal: palOf(PEOPLE[k]) })], [`${k}Top`, art([onTop(PEOPLE[k].long)], { pal: palOf(PEOPLE[k]) })],
  ])),
  door: art([DOOR]), herbs: art([HERBS]), shimmer: over([SHIMMER]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The cell of the day: 0 the small hours, 1 dawn, 2 morning, 3 afternoon,
// 4 dusk, 5 night.
function sceneOf(ctx) {
  const c = cell(ctx);
  if (ctx.part === "lead") {
    if (ctx.daysToDay >= 2) return c >= 1 && c <= 3 ? "climb" : "heap";
    return c === 0 ? "window" : c <= 3 ? "send" : "summit";
  }
  if (!ctx.dayIndex) return ["summit", "light", "relay", "relay", "tower", "bonfire"][c];
  return ["embers", "herbs", "herbs", "home", "home", "window"][c];
}
function plan(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm" || f === "exceptional", wind = windOf(ctx);
  return {
    scene: sceneOf(ctx), wet, cape: f === "rain" || f === "storm", shield: wind >= 2 || f === "rain" || f === "storm",
    brace: wind >= 2, mist: f === "fog", snow: f === "snow", shimmer: ctx.band === "hot" && !wet, wind,
    // a wet night: the village fire is lit late and stays small
    late: wet ? 5000 : 0, small: wet,
  };
}

// ---- where things are (pure; unit-tested)
const PX = (v) => (v + 1) * 2; // an art pixel of an outlined sprite, on screen
const TOP = PATH.length - 1;
// The keyframes of a small figure's walk along the path, from point `from`
// to point `to` (the same one: standing there), on the mountain as drawn.
function pathFrames(from, to) {
  const step = to >= from ? 1 : -1, pts = [];
  for (let i = from; i !== to + step; i += step) pts.push(PATH[i]);
  const at = ([x, y], face) => `translate(${PX(x)}px,${PX(y + HEAD)}px) scaleX(${face})`;
  if (pts.length < 2) return [{ offset: 0, transform: at(pts[0], 1) }, { offset: 1, transform: at(pts[0], 1) }];
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), total = lens.reduce((a, b) => a + b, 0), kf = [];
  let done = 0;
  lens.forEach((len, i) => {
    const face = pts[i + 1][0] >= pts[i][0] ? 1 : -1;
    kf.push({ offset: done / total, transform: at(pts[i], face) });
    done += len;
    kf.push({ offset: Math.min(1, done / total), transform: at(pts[i + 1], face) });
  });
  return kf;
}
// The relay's hand-overs as [leg, px from where the leg is entered]: `run` px
// from the foot of the path to the end of its card, `next` px along the card
// after it (0: none). The receiver waits HAND px further on, so every one of
// them takes the flame further from the mountain.
const HAND = 30, SHORT_RUN = 130;
function handOvers(run, next = 0) {
  if (next) return [[0, Math.max(0, Math.min(run * 0.55, run - HAND - 10))], [1, Math.min(next * 0.5, next - HAND - 10)]];
  return run >= SHORT_RUN ? [[0, run * 0.15], [0, run * 0.68]] : [[0, Math.max(0, run - HAND - 20)]];
}

// ---- the things that stand on the cards
const SIZE = { mountain: [172, 124], tower: [64, 120], fire: [180, 112], embers: [60, 32], door: [106, 76] };
const MIRRORED = new Set(["mountain", "door"]); // drawn mirrored when the card is longer on their right
const AT = { mountain: 1, door: 0.9 }; // where along the card each would stand (else its middle)
const FADE = 600;
const midX = (b) => b.x + b.w / 2;
const edges = (b) => [b.card.l + 20, b.card.r - 20];
// The foot of the path, and the way that leads off from it: away from the mountain.
const footX = (b) => (b.flip ? b.x + b.w - PX(PATH[0][0]) : b.x + PX(PATH[0][0]));
const awayOf = (b) => (b.flip ? 1 : -1);
// Where a runner sets out: at the foot, or before it on a card too short.
function setOutX(b) {
  const d = awayOf(b), [lo, hi] = edges(b), end = d > 0 ? hi : lo;
  return Math.abs(end - footX(b)) >= SHORT_RUN ? footX(b) : Math.min(hi, Math.max(lo, end - d * SHORT_RUN));
}
// The place `reach` px off x along the box's card, on its longer side.
function farX(b, x, reach = 150) {
  const [lo, hi] = edges(b);
  return hi - x >= x - lo ? Math.min(hi, x + reach) : Math.max(lo, x - reach);
}
const doorX = (b) => (b.flip ? b.x + b.w - 32 : b.x + 32);
// The middle of the thing in a box, for who comes to see it.
const seenX = (b) => (b.data.kind === "mountain" ? footX(b) : b.data.kind === "door" ? doorX(b) : midX(b));
// Where the bearer of a decoration stands, and the way they face.
function bearerAt(b) {
  if (b.data.kind === "mountain") return [setOutX(b), awayOf(b)];
  const x = farX(b, midX(b));
  return [x, Math.sign(midX(b) - x) || 1];
}

// What a decoration shows is a list of layers, [key, html, start(el)?], made
// from its data: show() puts in the new ones and takes out the old, ms of
// both at once (the new one is up before the old one is gone), and leaves
// the rest alone. A box drawn afresh (after a scroll) shows the data as it is.
const group = (html, attrs = "") => `<div ${attrs} style="position:absolute;left:0;top:0">${html}</div>`;
// Someone with the lantern in hand: in a wind, a shoulder turned to it.
const holdOf = (spec, P) => sprites()[spec + (P.brace && ART[`${spec}Wind`] ? "Wind" : "Hold")];
// A figure standing with the lantern, as member() dresses the same one: its
// middle at x, its feet on the card's edge.
function bearerHtml(box, spec, x, d) {
  const S = sprites(), { P, look } = box.data, sp = holdOf(spec, P), long = PEOPLE[spec].long;
  const over = look.acc === "snow" ? (long ? S.snowLong : S.snow) : look.acc === "shades" ? (P.brace ? S.shadesWind : S.shades) : null;
  const top = box.h - sp.h - (box.card.cap ? 2 : 0);
  return `<div data-bearer data-flame style="position:absolute;left:${Math.round(x - sp.w / 2)}px;top:${top}px;width:${sp.w}px;height:${sp.h}px${d < 0 ? ";transform:scaleX(-1)" : ""}">`
    + frameHtml(sp, 6) + (over ? frameHtml(over, 6) : "") + steadyGlowHtml(46, 23 + S.lantern.w / 2, 29) + frameHtml(S.lantern, 0, 23, 12)
    + (P.shield ? frameHtml(S.shield, 0, 38, 22) : "") + (P.cape ? frameHtml(S.cape, 0, 10, 14) : "") + "</div>";
}
// (a mirrored box mirrors the figure with it, so it is placed as if unmirrored)
function bearerLayer(box) {
  if (!box.data.bearer) return [];
  const [x, d] = bearerAt(box), in0 = x - box.x;
  return [["bearer", box.flip ? bearerHtml(box, box.data.bearer, box.w - in0, -d) : bearerHtml(box, box.data.bearer, in0, d)]];
}
// Two frames of a fire in turn, on the page's clock (redrawn, it goes on).
const flicker = (box, sp, ms, n, from = 0) => (el) => { box.data.run.loop(el.querySelector("img"), sp.w, ms, n, from).currentTime = performance.now() % ms; };
// A small figure on the path: it walks from its point `from` to `to` in ms
// from its t0 on, read off the clock, so a box drawn again shows it where it is.
function miniLayer(m, P) {
  const look = m.look === "mini" && P.cape ? "miniCape" : m.look, sp = sprites()[look], kf = pathFrames(m.from, m.to), lit = m.id === "flame";
  const html = `<div class="fdc-mini" data-id="${m.id}" data-sprite="${look}" data-t="${m.from}-${m.to}-${Math.round(m.t0 || 0)}"${lit ? " data-flame" : ""} style="position:absolute;left:0;top:0">`
    + `<div style="position:absolute;left:0;top:0;transform:${kf[kf.length - 1].transform}">` + (lit ? steadyGlowHtml(46, 14, -12) : "") + frameHtml(sp, 0, -PX(MINI_X) - 1, -sp.h + 2) + "</div></div>";
  return [`mini-${m.id}`, html, (el) => {
    if (!m.ms) return;
    const at = performance.now() - m.t0;
    el.firstChild.animate(kf, { duration: m.ms, fill: "both" }).currentTime = at;
    el.querySelector("img").animate([{ transform: "translateX(0px)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 500, easing: "steps(2)", iterations: Math.round(m.ms / 500) }).currentTime = at;
  }];
}
const wave = (run) => (el) => el.querySelectorAll(".fdc-heat").forEach((n, i) => run.fx(n, [{ transform: "translateY(0)", opacity: 0.15 }, { transform: "translateY(-5px)", opacity: 0.55 }], { duration: 1700, delay: i * 400, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }));
const LAYERS = {
  mountain(box) {
    const S = sprites(), d = box.data, { P } = d, fx = PX(48), fy = PX(HEAD + 5), L = [["rock", frameHtml(S.mountain, P.snow ? 1 : 0, 0, 0)]];
    if (d.heap) L.push(["heap", frameHtml(S.heap, d.heap - 1, PX(39), PX(HEAD + 8) - S.heap.h + 2, { attrs: `data-heap="${d.heap}"` })]);
    if (d.lit) L.push(["fire", frameHtml(S.peakfire, 0, fx - S.peakfire.w / 2, fy - S.peakfire.h, { attrs: "data-peakfire", style: P.mist ? "opacity:0" : "" }), flicker(box, S.peakfire, 1400, 2)]);
    // thick over the burning summit, where only the glow is seen; else the heap shows through
    if (P.mist) L.push(["mist", frameHtml(S.mist, 0, 0, 0, { attrs: "data-mist", style: `opacity:${d.lit ? 0.94 : 0.6}` })]);
    if (d.lit) L.push(["glow", steadyGlowHtml(P.mist ? 70 : 46, fx, fy - 12, { attrs: "data-peakglow", bg: P.mist ? "radial-gradient(circle,rgba(255,150,50,.95) 0,rgba(255,170,70,.55) 25%,rgba(255,190,100,0) 65%)" : undefined })]);
    else if (d.kindled) L.push(["glow", steadyGlowHtml(30, fx - 10, fy + 2, { attrs: "data-kindled" })]);
    for (const m of d.minis) L.push(miniLayer(m, P));
    if (P.shimmer) L.push(["heat", group([[26, 88], [70, 70], [44, 108]].map(([x, y]) => frameHtml(S.shimmer, 0, x, y, { cls: "fdc-heat", style: "opacity:.3" })).join("")), wave(d.run)]);
    return [...L, ...bearerLayer(box)];
  },
  tower(box) {
    const S = sprites(), d = box.data, L = [["walls", frameHtml(S.tower, d.P.snow ? 1 : 0)]];
    if (d.window) L.push(["window", group(frameHtml(S[`${d.window}Window`], 0, PX(10) - 2, PX(21) - 2) + steadyGlowHtml(34, PX(16), PX(27)), `data-window="${d.window}" data-flame`)]);
    if (d.top) L.push(["top", group(frameHtml(S[`${d.top}Top`], 0, PX(5), 0) + steadyGlowHtml(38, PX(20), PX(6)), `data-top="${d.top}" data-flame`)]);
    return [...L, ...bearerLayer(box)];
  },
  fire(box) {
    const S = sprites(), d = box.data, sp = d.P.snow ? S.ringSnow : S.ring, fy = PX(FIRE_Y) + 4, lit = d.f > 0;
    const L = [["green", frameHtml(S.green, d.P.snow ? 1 : 0, 0, 0, { attrs: "data-green" })]];
    if (lit) L.push(["glow", steadyGlowHtml(d.f > 2 ? 48 : 74, box.w / 2, fy - 12, { attrs: "data-fireglow" })]);
    L.push(["fire", frameHtml(S.fire, d.f, PX(FIRE_X) - 2, fy - S.fire.h, { attrs: `data-fire="${d.f}"` }), lit ? flicker(box, S.fire, 1400, 2, d.f) : null]);
    if (d.ring) L.push(["ring", frameHtml(sp, 0, 0, 0, { attrs: "data-ring" }), flicker(box, sp, 3600, 8)]);
    return [...L, ...bearerLayer(box)];
  },
  embers(box) {
    const S = sprites(), x = box.w / 2;
    return [["glow", steadyGlowHtml(30, x, box.h - 7, { opacity: 0.7, attrs: "data-fireglow" })], ["fire", frameHtml(S.fire, 5, x - S.fire.w / 2, box.h - S.fire.h, { attrs: 'data-fire="5"' })]];
  },
  door(box) {
    const S = sprites(), d = box.data, y = box.h - S.door.h, L = [["door", frameHtml(S.door, 0, 4, y, { attrs: "data-door" })]];
    if (d.herbs) L.push(["herbs", frameHtml(S.herbs, 0, 4 + PX(6), y + PX(8), { attrs: "data-herbs" })]);
    return [...L, ["bearer", bearerHtml(box, "runA", 84, -1)]];
  },
};
function show(box, ms = 0) {
  const d = box.data, run = d.run;
  if (!box.host) {
    box.flip = MIRRORED.has(d.kind) && box.card.r - box.x - box.w > box.x - box.card.l;
    box.el.innerHTML = `<div data-thing="${d.kind}" style="position:absolute;inset:0${box.flip ? ";transform:scaleX(-1)" : ""}"></div>`;
    box.host = box.el.firstChild;
    box.now = new Map();
  }
  const next = new Map();
  let last = null;
  for (const [k, html, start] of LAYERS[d.kind](box)) {
    const had = box.now.get(k);
    let el = had && had.html === html ? had.el : null;
    if (!el) {
      const t = document.createElement("template");
      t.innerHTML = html;
      el = t.content.firstChild;
      box.host.insertBefore(el, last ? last.nextSibling : box.host.firstChild);
      if (start) start(el);
      if (ms) run.fx(el, [{ opacity: 0 }, { opacity: el.style.opacity || 1 }], { duration: ms, easing: "ease-out" });
    }
    next.set(k, { el, html });
    last = el;
  }
  for (const [k, { el }] of box.now) {
    if (next.has(k) && next.get(k).el === el) continue;
    const gone = () => el.remove();
    if (ms) run.fx(el, [{ opacity: el.style.opacity || 1 }, { opacity: 0 }], { duration: ms, easing: "ease-in", fill: "forwards" }).finished.then(gone, gone);
    else gone();
  }
  box.now = next;
}
const boxOf = (d) => (propLive(d) ? firstBox(d) : null);
// A decoration's data changed, and seen to change over ms.
function set(d, data, ms = FADE) {
  if (!propLive(d)) return;
  Object.assign(d.data, data);
  const b = firstBox(d);
  if (b) show(b, ms);
}

const EXTRA = "extra"; // a thing the scene can do without
// Would a w × h thing, slid along card c to where the core puts it, cover
// text, an icon or a control there? (Pictures and graphs weigh less than 1.)
function coversInk(c, kind, w, h) {
  const lo = c.left + 4, hi = c.left + c.width - 4 - w, up = h - 2;
  if (!Array.isArray(c.ink)) return (c.free != null ? c.free : c.room) < up;
  const x = quietX(c, Math.min(hi, Math.max(lo, c.left + c.width * (AT[kind] || 0.5) - w / 2)), w, up, lo, hi).x;
  return inkCost({ top: c.top, ink: c.ink.filter((q) => q.k >= 1) }, x, w, up) > up; // (a px of rounding)
}
// The card a thing stands on, asked again at every fresh measurement: the
// one it has while that is in view with room for it, else the one with the
// least drawn where it would stand. Never the card of a thing that stood
// before it: with one card free, the second thing is left out. first: the
// scene's first thing, at worst on any card wide enough. EXTRA: a thing the
// scene can do without, only where it covers no text and no control.
function cardFor(run, st, kind, cards, first) {
  const [w, h] = SIZE[kind], own = ownCard(run), i = st.order.indexOf(kind), wide = (c) => c.width >= w + 8, fits = (c) => wide(c) && c.room >= h - 2;
  const held = (k) => (k !== kind && propLive(st[k]) ? st.cards[k] : null);
  const ahead = st.order.slice(0, i < 0 ? undefined : i), before = ahead.map(held), after = i < 0 ? [] : st.order.slice(i + 1).map(held);
  // clear of the band above their cards too: cards close under each other would put one thing over the other
  const bands = ahead.filter((k) => k !== kind).map((k) => boxOf(st[k])).filter(Boolean), meets = (c) => bands.some((b) => c.l < b.card.r && c.r > b.card.l && c.top - h < b.y + b.h + 8 && c.top > b.y - 8);
  const free = cards.filter((c) => c.el !== own && !before.includes(c.el) && !meets(c) && (first !== EXTRA || (fits(c) && !coversInk(c, kind, w, h)))), kept = free.find((c) => c.el === st.cards[kind]);
  if (kept && fits(kept)) return kept;
  const open = free.filter(fits), spare = open.filter((c) => !after.includes(c.el)), need = spotNeed({ zone: "centre-top", w, h, inset: 4, sink: 2 });
  return (spare.length ? spare : open).reduce((best, q) => (!best || blankCost(q, need) < blankCost(best, need) ? q : best), null)
    || (first === true && ((kept && wide(kept) && kept) || pickCard(free.filter(wide), w, { own }))) || null;
}
function takeDown(st, kind) {
  const d = st[kind];
  st[kind] = null;
  delete st.cards[kind];
  st.order = st.order.filter((k) => k !== kind);
  return propLive(d) ? DECOR.retire(d) : Promise.resolve();
}
// The thing `kind` standing on a card with this data (changed softly when it
// stands already). first: true for the scene's first thing, which takes the
// only card from another; false for its second; EXTRA for a thing beside it. → the decoration, or null when there is no card for it.
function stand(X0, kind, data, first = false) {
  const { run, st, P, look } = X0, had = propLive(st[kind], true), more = { P, look, ...data };
  if (had) {
    st.rank[kind] = first;
    if (first === true && !boxOf(had)) DECOR.redraw(had); // left out while it was an extra
    set(had, more);
    return had;
  }
  if (st[kind]) takeDown(st, kind);
  st.rank[kind] = first;
  const pick = (cards) => { const c = cardFor(run, st, kind, cards, st.rank[kind]); if (c) st.cards[kind] = c.el; return c ? [c] : []; };
  if (!pick(DECOR.forDecor(run.owner)).length) {
    if (first !== true || !st.order.length) return null;
    for (const k of st.order.slice()) takeDown(st, k);
    if (!pick(DECOR.forDecor(run.owner)).length) return null;
  }
  const [w, h] = SIZE[kind];
  st.order = [...st.order, kind];
  return (st[kind] = run.decorate({
    id: `fdc-${kind}`, zone: "centre-top", at: AT[kind] || 0.5, pick, w, h, inset: 4, sink: 2,
    data: { run, kind, ...more }, grow: (b) => fadeIn(b, st.road ? 300 : 1200), leave: (g) => fadeOut(g, 1200), draw: (box) => show(box),
  }));
}
const mountainOf = (X0, data, first = true) => stand(X0, "mountain", { heap: HEAP_FULL, lit: false, kindled: false, minis: [], bearer: null, ...data }, first);
const towerOf = (X0, data, first = true) => stand(X0, "tower", { window: null, top: null, bearer: null, ...data }, first);
const WAITING = { id: "flame", look: "mini", from: TOP, to: TOP }; // the bearer beside the heap
const BELOW = { ...WAITING, from: 4, to: 4 }; // on the path well below the summit, once the fire there burns

// ---- the cast
function dressFor(run, look, spec, carrier, brace) {
  const S = sprites(), long = PEOPLE[spec].long;
  const l = carrier && look.acc === "umbrella" ? { ...look, acc: null } : look;
  return (el) => LOOKS.dress(run, el, l, { umbrella: [-2, -16], strips: { snow: long ? S.snowLong : S.snow, shades: brace ? S.shadesWind : S.shades }, mouth: [5, 10] });
}
// An actor of the cast. load: "" | "lantern" | "bundle" | "herbs".
function member(X, spec, name, load = "", k = 0) {
  const { C, S, run, look, P } = X, carrier = load === "lantern" || name === "runner", sheet = load === "lantern" ? holdOf(spec, P) : S[load ? `${spec}Load` : spec];
  const speed = (name === "runner" ? 84 : 56) * (look.hurry ? LOOKS.HURRY : 1);
  const a = C.actor(sheet, name, { speed, cycle: name === "runner" ? 360 : 520, dress: dressFor(run, look, spec, carrier, carrier && P.brace) });
  const m = { a, spec, X };
  if (load === "lantern") takeLantern(m);
  if (load === "bundle") m.load = wearFrame(a.el, S.bundle, 12, 15, "bundle", k % BUNDLES.length);
  if (load === "herbs") m.load = wearFrame(a.el, S.herbs, 16, 6, "herbs");
  return m;
}
// The lantern in the hand, with its steady light; a cape over it in rain, the
// other hand cupped to its glass in wind and rain.
function takeLantern(m) {
  const { S, P } = m.X;
  const box = wearFrame(m.a.el, S.lantern, 23, 12, "lantern");
  box.dataset.flame = "";
  box.insertAdjacentHTML("afterbegin", steadyGlowHtml(46, S.lantern.w / 2, 17));
  const extra = [];
  if (P.shield) extra.push(wearFrame(m.a.el, S.shield, 38, 22, "shield"));
  if (P.cape) extra.push(wearFrame(m.a.el, S.cape, 10, 14, "cape"));
  m.lantern = [box, ...extra];
}
function giveUp(m) {
  for (const el of m.lantern || []) el.remove();
  m.lantern = null;
}
const pose = (X, m, f, d) => X.C.pose(m.a, f, d != null ? d : m.a.d);
// Faded in where it stands (the shared routeStepIn, on the scene's leg).
const stepIn = (X, m, x, d, ms = 500, L = X.L) => routeStepIn(X, m.a, x, d, ms, L.y);
// Faded out where it stands, slowly at first: what takes its place is up by then.
async function vanish(X, m, ms = FADE) {
  const { C } = X, a = m.a;
  return $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], ms, "ease-in").then((ok) => { if (ok) a.el.style.opacity = "0"; return ok; }));
}
// Walk in a straight line to (x, y): over the green, off the card's edge.
function stride(X, m, x, y) {
  const { C } = X, a = m.a, x0 = a.x, y0 = a.y;
  C.pose(a, -1, Math.sign(x - x0) || a.d);
  a.x = x; a.y = y;
  return $(C.move(a.el, [C.at(a, x0, y0), C.at(a, x, y)], (Math.hypot(x - x0, y - y0) / a.speed) * 1000));
}
// The leg along the card a box stands on, left to right; where there is no
// card to walk on, the bottom edge of the screen (c null).
const FLOOR = () => ({ c: null, x0: 20, x1: innerWidth - 20, y: innerHeight - 2 });
function legOf(run, b) {
  const c = b && DECOR.forPass(run.owner).find((q) => q.el === b.card.el);
  return c ? cardLeg(c, 1, 20) : FLOOR();
}
// Any card with room for a passer-by, keeping off the cards of what stands.
function freeLeg(run, st) {
  const own = ownCard(run), taken = Object.values(st.cards), cards = DECOR.forPass(run.owner).filter((c) => c.el !== own && !taken.includes(c.el) && c.room >= 50 && c.width >= 150);
  const c = pickCard(cards, 150, { room: 50, own }) || cards[0];
  return c ? cardLeg(c, 1, 20) : FLOOR();
}
// The nearest card further on the way d from the end of leg L, close enough
// for a hop; → its leg from the near end to the far one, or null.
function legAfter(run, L, d) {
  const own = ownCard(run), end = d > 0 ? L.x1 : L.x0, gap = (c) => (d > 0 ? c.l - end : end - c.r), far = (c) => gap(c) + Math.abs(c.top - L.y);
  const c = DECOR.forPass(run.owner).filter((q) => q.el !== L.c.el && q.el !== own && q.room >= 56 && q.r - q.l >= 130 && gap(q) >= 0 && gap(q) <= 110 && Math.abs(q.top - L.y) <= 200)
    .reduce((best, q) => (!best || far(q) < far(best) ? q : best), null);
  return c ? cardLeg(c, d, 20) : null;
}
// A scene with actors by decoration d (on its card, or leg L), once nothing
// scrolls and the decorations are drawn. X.hold(d, data): what a decoration
// shows of the flame should the actor who has it have to hop off (a scroll,
// a dialog); X.hold(): nothing, the flame is where it should be.
// → true if it ended, false once halted.
async function scene(X0, d, script, leg) {
  const { run } = X0;
  for (let k = 0; !run.calm() || (DECOR.on && DECOR.state !== "shown"); k++) if (k > 80 || !(await run.sleep(50))) return false;
  const b = leg ? null : boxOf(d), L = leg || legOf(run, b);
  let kept = null;
  const hold = (deco, data) => { kept = deco ? [deco, data] : null; };
  return castPass(run, { legs: L.c ? [L] : null, stand: 6, halt: () => { if (kept) Object.assign(kept[0].data, kept[1]); } }, (C) => script({ ...X0, C, L, b, hold }));
}
// The bearer drawn in decoration d becomes actor m, in the same place in the
// same step (from the bottom edge: the one fades in as the other goes).
async function takeUp(X, d, m) {
  const { C, L, b } = X, [x, dir] = b ? bearerAt(b) : [L.x0 + 40, 1], spec = d && d.data.bearer;
  if (d) X.hold(d, { bearer: spec });
  if (b && L.c) {
    C.place(m.a, x, L.y, dir);
    C.pose(m.a, 6, dir);
    set(d, { bearer: null }, 0);
  } else {
    set(d, { bearer: null });
    await stepIn(X, m, onLeg(L, x), dir, FADE);
  }
}

// Heat over the card's top while a runner or a walker goes by.
function heatOver(X, L) {
  if (!X.P.shimmer) return [];
  return [0.3, 0.55, 0.8].map((t, i) => {
    const el = frameEl(X.S.shimmer, 0, L.x0 + (L.x1 - L.x0) * t - 12, L.y - 12, { cls: "fdc-heat", style: "opacity:.3" });
    el.dataset.sfFixed = "";
    X.run.stage.appendChild(el);
    X.run.fx(el, [{ transform: "translateY(0)", opacity: 0.15 }, { transform: "translateY(-6px)", opacity: 0.55 }], { duration: 1700, delay: i * 400, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
    return el;
  });
}
// f() with the heat over leg L, taken away after it.
async function inHeat(X, L, f) {
  const heat = heatOver(X, L);
  try { return await f(); } finally { heat.forEach((el) => el.remove()); }
}

// ---- the scenes
// Someone comes by, stops near the thing of decoration d (or half way along
// leg L), looks up and goes on; from the foot of the mountain, back the way
// they came (as tall as its trees, they never cross it). load: what they carry.
async function passer(X0, d, spec, load = "", k = 0, name = "neighbour", leg) {
  return scene(X0, d, async (X) => {
    const { C, L, b } = X, m = member(X, spec, name, load, k);
    const x = b ? seenX(b) : (L.x0 + L.x1) / 2, up = !!b && b.data.kind === "mountain", way = up ? -awayOf(b) : b ? Math.sign(x - farX(b, x)) || 1 : X0.side, at = onLeg(L, x - way * 34);
    await stepIn(X, m, onLeg(L, at - way * 90), way);
    await $(C.walk(m.a, L, at));
    pose(X, m, load ? 6 : 7, way);
    await $(C.wait(2200));
    pose(X, m, 6, way);
    await $(C.wait(500));
    await $(C.walk(m.a, L, onLeg(L, at + (up ? -way : way) * 100)));
    await vanish(X, m);
  }, leg);
}

// 21 June: walkers bring their bundles to the foot of the path; up they go,
// each the whole way, and each leaves one more on the heap. Where a second
// card has room, the flame waits in the tower's window.
const UP_MS = 6200;
async function climbScene(X0) {
  const { run, D, seq } = X0, heaped = () => D.st.heap || 1;
  const M = mountainOf(X0, { heap: heaped() }), climbs = [];
  towerOf(X0, { window: "runA" }, EXTRA);
  if (!(await run.sleep(1200))) return false;
  await scene(X0, M, (X) => inHeat(X, X.L, async () => {
    const { C, L, b } = X, foot = b ? footX(b) : innerWidth / 2, off = b ? awayOf(b) : -1;
    await Promise.all(["walkA", "walkB", "walkC"].map((spec, i) => safe(async () => {
      await $(C.wait(i * 2600));
      const m = member(X, spec, "walker", "bundle", i + seq);
      await stepIn(X, m, onLeg(L, foot + off * 150), -off);
      await $(C.walk(m.a, L, onLeg(L, foot)));
      pose(X, m, 6, -off);
      await $(C.wait(400));
      if (boxOf(M)) {
        const up = { id: `w${i}`, look: `${spec}Mini`, from: 0, to: TOP, t0: performance.now() + 400, ms: UP_MS };
        set(M, { minis: [...M.data.minis, up] }, 500);
        climbs.push(run.sleep(400 + UP_MS).then((ok) => {
          if (!ok) return;
          diaryMark(D, "heap", Math.min(HEAP_FULL, heaped() + 1));
          set(M, { heap: heaped(), minis: M.data.minis.filter((q) => q !== up) });
        }));
      }
      await vanish(X, m, 500);
    })));
  }));
  await Promise.all(climbs);
  return run.sleep(1200);
}
// The bundles lie heaped on the summit; someone looks up at them.
async function heapScene(X0) {
  const { D, ctx, seq } = X0;
  if (cell(ctx)) diaryMark(D, "heap", HEAP_FULL);
  const M = mountainOf(X0, { heap: D.st.heap || 1 });
  towerOf(X0, { window: "runA" }, EXTRA);
  return passer(X0, M, "walkC", "bundle", seq + 3, "walker");
}
// The flame kept in the tower's window, in someone's hand.
const windowScene = (X0) => passer(X0, towerOf(X0, { window: "runA" }), "walkB");
// 22 June: the flame comes out of the gate in a hand lantern, goes to the
// mountain and up the path to the summit. With one card for the two, the
// keeper waits with it while the mountain takes the tower's place.
const FLAME_UP_MS = 8000;
async function sendScene(X0) {
  const { run, st, D } = X0, onPath = () => ({ id: "flame", look: "mini", from: 0, to: TOP, t0: D.st.sent, ms: FLAME_UP_MS });
  if (D.st.sent) {
    const M = mountainOf(X0, { minis: [onPath()] });
    towerOf(X0, {}, EXTRA);
    return passer(X0, M, "walkC");
  }
  let T = st.road ? null : towerOf(X0, { window: "runA" }), M = mountainOf(X0, { bearer: st.road ? "runA" : null }, !!st.road);
  if (!(await run.sleep(1500))) return false;
  await scene(X0, T || M, (X) => inHeat(X, X.L, async () => {
    const { C, b, hold } = X, m = member(X, "runA", "keeper", "lantern");
    let L = X.L;
    // to the mountain's card: the bearer drawn there is up before this one goes
    const cutTo = async () => {
      set(M, { bearer: "runA" });
      hold(M, { bearer: "runA" });
      await vanish(X, m);
      const mb = boxOf(M);
      if (!mb) throw STOP;
      X.L = L = legOf(run, mb);
      m.a.el.style.opacity = "";
      C.place(m.a, setOutX(mb), L.y, awayOf(mb));
      set(M, { bearer: null }, 0);
    };
    if (T) {
      const gate = b ? midX(b) : (L.x0 + L.x1) / 2, mb = boxOf(M), aside = b ? farX(b, gate) : L.x1;
      const to = mb ? onLeg(L, setOutX(mb)) : aside;
      hold(T, { window: "runA" });
      set(T, { window: null });
      await stepIn(X, m, onLeg(L, gate), Math.sign(to - gate) || 1, FADE);
      await $(C.wait(800));
      await $(C.walk(m.a, L, to));
      if (mb) {
        const Lm = legOf(run, mb), x = onLeg(Lm, to);
        if (Lm.c && L.c && Math.hypot(x - to, Lm.y - L.y) <= 300) {
          await $(C.jump(m.a, x, Lm.y, 34, 4, 800));
          C.land(m.a, Lm);
          X.L = L = Lm;
          hold(M, { bearer: "runA" });
        } else await cutTo();
      } else {
        hold();
        st.road = true;
        const gone = takeDown(st, "tower");
        T = null;
        await $(C.wait(400));
        await gone;
        M = mountainOf(X, {});
        if (!M) { st.road = false; throw STOP; }
        hold(M, { bearer: "runA" });
        await $(C.wait(1400));
        if (!L.c) await cutTo();
      }
    } else await takeUp(X, M, m);
    const mb = boxOf(M);
    if (!mb) throw STOP;
    await $(C.walk(m.a, L, onLeg(L, footX(mb))));
    pose(X, m, 6, -awayOf(mb));
    await $(C.wait(500));
    // seen on the path: from here on the date has sent it up
    diaryMark(D, "sent", performance.now() + 400);
    st.road = false;
    hold();
    set(M, { minis: [onPath()] });
    await vanish(X, m);
  }));
  if (!D.st.sent) {
    // halted while neither stood: the bearer is at the foot as soon as the scroll ends
    if (st.road && !propLive(st.mountain) && (await run.settle(4000))) mountainOf(X0, { bearer: "runA" });
    return false;
  }
  return run.sleep(Math.max(0, D.st.sent + FLAME_UP_MS - performance.now()) + 1500);
}
// The flame waits at the summit beside the heaped bundles.
const summitScene = (X0) => passer(X0, mountainOf(X0, { minis: [WAITING] }), "walkA");
// 23 June at dawn: the bundles are lit from the flame; when the fire is up,
// the flame starts down.
async function lightScene(X0) {
  const { run, st, D } = X0, foot = propLive(st.mountain) && st.mountain.data.bearer; // halted on its way: from the foot
  const M = mountainOf(X0, foot ? { lit: !!D.st.summit, bearer: foot } : { lit: !!D.st.summit, minis: [D.st.summit ? BELOW : WAITING] });
  if (!(await run.sleep(1800))) return false;
  if (!foot) {
    const walk = (from, to, ms) => { set(M, { minis: [{ id: "flame", look: "mini", from, to, t0: performance.now(), ms }] }, 0); return run.sleep(ms); };
    if (!D.st.summit) {
      // the lantern to the bundles: a first glow in them; the bearer steps
      // back down the path and waits there, clear of it, as the fire comes up
      set(M, { kindled: true }, 900);
      if (!(await run.sleep(1500)) || !(await walk(TOP, BELOW.from, 1700))) return false;
      diaryMark(D, "summit");
      set(M, { minis: [BELOW] }, 0);
      set(M, { lit: true, kindled: false }, 1400);
      if (!(await run.sleep(2200))) return false;
    }
    if (!(await walk(BELOW.from, 0, 5400))) return false;
    set(M, { minis: [], bearer: "runA" });
    if (!(await run.sleep(FADE + 400))) return false;
  }
  await scene(X0, M, async (X) => {
    const { C, L, b } = X, m = member(X, "runA", "runner", "lantern"), d = b ? awayOf(b) : 1;
    await takeUp(X, M, m);
    await $(C.wait(500));
    await $(C.walk(m.a, L, d > 0 ? L.x1 : L.x0));
    await $(C.wait(700));
    // the next one is ready on the path
    X.hold(M, { minis: [BELOW] });
    set(M, { minis: [BELOW] });
    await vanish(X, m);
  });
  return run.sleep(800);
}
// 23 June, the heart: from the foot of the path one runner hands the flame
// to the next, and so on, always away from the mountain.
async function relayScene(X0) {
  const { run, st, seq } = X0, specs = ["runA", "runB", "runC"];
  const first = (propLive(st.mountain) && st.mountain.data.bearer) || specs[seq % 3], order = [0, 1, 2].map((i) => specs[(specs.indexOf(first) + i) % 3]);
  const M = mountainOf(X0, { lit: true, bearer: first });
  if (!(await run.sleep(1500))) return false;
  await scene(X0, M, (X) => inHeat(X, X.L, async () => {
    const { C, L, b } = X, d = b ? awayOf(b) : 1, from = b ? setOutX(b) : L.x0 + 40, end = d > 0 ? L.x1 : L.x0, next = L.c && legAfter(run, L, d);
    const legs = [{ L, x0: from, x1: end }, ...(next ? [{ L: next, x0: next.x0, x1: next.x1 }] : [])];
    const spots = handOvers(Math.abs(end - from), next ? Math.abs(next.x1 - next.x0) : 0);
    let a = member(X, order[0], "runner", "lantern"), g = 0;
    await takeUp(X, M, a);
    X.hold(M, { bearer: first });
    await $(C.wait(300));
    const old = [];
    for (let i = 0; i < spots.length; i++) {
      const [k, px0] = spots[i], leg = legs[k], x = leg.x0 + d * px0, b2 = member(X, order[i + 1], "runner", "");
      // the next one waits, both hands out
      C.swap(b2.a, holdOf(order[i + 1], X.P));
      await stepIn(X, b2, x + d * HAND, -d, 500, leg.L);
      pose(X, b2, 7, -d);
      if (k > g) {
        await $(C.walk(a.a, legs[g].L, legs[g].x1));
        await $(C.jump(a.a, leg.x0, leg.L.y, 30 + Math.abs(leg.x0 - a.a.x) * 0.15, 4));
        C.land(a.a, leg.L);
        g = k;
      }
      await $(C.walk(a.a, leg.L, x));
      pose(X, a, 7, d);
      await $(C.wait(1400));
      // both hold it; then it is the other's
      giveUp(a);
      takeLantern(b2);
      for (const el of b2.lantern) if (el.dataset.look !== "lantern") el.style.visibility = "hidden";
      await $(C.wait(900));
      for (const el of b2.lantern) el.style.visibility = "";
      C.swap(a.a, X.S[order[i]]);
      pose(X, a, 6, d);
      pose(X, b2, 6, d);
      const giver = a;
      a = b2;
      old.push(safe(async () => {
        await $(C.wait(500));
        pose(X, giver, 7, d);
        await $(C.wait(1200));
        await vanish(X, giver);
      }));
      await $(C.wait(350));
    }
    await $(C.walk(a.a, legs[g].L, legs[g].x1));
    await Promise.all(old);
    await $(C.wait(900));
    // the next one sets out from the foot of the path
    X.hold(M, { bearer: order[1] });
    set(M, { bearer: order[1] });
    await vanish(X, a);
  }));
  return run.sleep(600);
}
// A bearer comes along the tower's card to the gate and goes in: the same
// one is at the window before the lantern is gone from the gate.
async function gateScene(X0, T, spec, name, mark) {
  if (!(await X0.run.sleep(1500))) return false;
  await scene(X0, T, (X) => inHeat(X, X.L, async () => {
    const { C, L, b } = X, m = member(X, spec, name, "lantern"), gate = b ? midX(b) : (L.x0 + L.x1) / 2;
    await takeUp(X, T, m);
    await $(C.wait(400));
    const way = Math.sign(gate - m.a.x) || 1;
    await $(C.walk(m.a, L, onLeg(L, gate - way * 6)));
    pose(X, m, 6, way);
    await $(C.wait(700));
    X.hold();
    diaryMark(X.D, mark);
    set(T, { window: spec });
    await vanish(X, m);
  }));
  return !!X0.D.st[mark] && !X0.run.dead;
}
// Dusk: the flame reaches the gate and is carried up the tower.
async function towerScene(X0) {
  const { run, D } = X0;
  if (D.st.up) return passer(X0, towerOf(X0, { top: "runB" }), "walkA");
  const T = towerOf(X0, D.st.gate ? { window: "runB" } : { bearer: "runB" });
  if (!D.st.gate && !(await gateScene(X0, T, "runB", "runner", "gate"))) return false;
  if (!(await run.sleep(2400))) return false;
  diaryMark(D, "up");
  set(T, { window: null, top: "runB" }, 900);
  return run.sleep(3000);
}
// The night of the 23rd: the village bonfire is lit from the flame, and the
// ring turns round it.
async function bonfireScene(X0) {
  const { run, P, D } = X0, lit = P.small ? 3 : 1, was = !!D.st.village;
  const d = stand(X0, "fire", { f: was ? lit : 0, ring: was, bearer: was ? null : "runC" }, true);
  mountainOf(X0, { lit: true }, EXTRA);
  if (was) return run.sleep(9000);
  if (!(await run.sleep(1500 + P.late))) return false;
  await scene(X0, d, async (X) => {
    const { C, L, b } = X, m = member(X, "runC", "runner", "lantern");
    await takeUp(X, d, m);
    const from = m.a.x, mid = b ? midX(b) : (L.x0 + L.x1) / 2, way = Math.sign(mid - from) || 1;
    // over the green to the wood, level with its foot
    await stride(X, m, onLeg(L, mid - way * 46), b && L.c ? b.y + PX(FIRE_Y) + 2 : L.y);
    pose(X, m, 7, way);
    await $(C.wait(1500));
    diaryMark(D, "village");
    X.hold();
    set(d, { f: lit }, 1400);
    await $(C.wait(500)); // and away, before it is up
    pose(X, m, 6, way);
    await stride(X, m, from, L.y);
    await vanish(X, m);
  });
  if (!D.st.village) return false;
  set(d, { ring: true }, 1400);
  return run.sleep(7000);
}
// The 24th, before dawn: what is left of the fire, and someone at a distance.
async function embersScene(X0) {
  stand(X0, "embers", {}, true);
  return passer(X0, null, "walkC", "", 0, "neighbour", freeLeg(X0.run, X0.st));
}
// The morning: the four herbs in the dew go up on a door, while the keeper
// stands by with the lantern; the embers on another card, if one is free.
async function herbsScene(X0) {
  const { run, D } = X0, door = stand(X0, "door", { herbs: !!D.st.herbs }, true);
  stand(X0, "embers", {}, EXTRA);
  if (D.st.herbs) return passer(X0, door, "walkA");
  if (!(await run.sleep(1500))) return false;
  await scene(X0, door, async (X) => {
    const { C, L, b } = X, m = member(X, "walkB", "walker", "herbs"), x = b ? doorX(b) : (L.x0 + L.x1) / 2, from = b ? farX(b, x, 130) : L.x0, way = Math.sign(x - from) || 1;
    await stepIn(X, m, onLeg(L, from), way);
    await $(C.walk(m.a, L, onLeg(L, x - way * 34)));
    pose(X, m, 6, way);
    await $(C.wait(1500));
    // on the door before it is out of the hands
    diaryMark(D, "herbs");
    set(door, { herbs: true });
    const bunch = run.fx(m.load, [{ opacity: 1 }, { opacity: 0 }], { duration: FADE, easing: "ease-in", fill: "forwards" });
    await $(C.wait(FADE));
    bunch.cancel();
    m.load.remove();
    C.swap(m.a, X.S.walkB);
    pose(X, m, 7, way);
    await $(C.wait(1500));
    pose(X, m, 6, way);
    await $(C.walk(m.a, L, onLeg(L, from)));
    await vanish(X, m);
  });
  return run.sleep(1500);
}
// The afternoon: the lantern goes back into the tower.
async function homeScene(X0) {
  const { D } = X0, T = towerOf(X0, D.st.home ? { window: "runA" } : { bearer: "runA" });
  if (D.st.home) return passer(X0, T, "walkC");
  if (!(await gateScene(X0, T, "runA", "keeper", "home"))) return false;
  return X0.run.sleep(2500);
}

const SCENES = {
  climb: climbScene, heap: heapScene, window: windowScene, send: sendScene, summit: summitScene, light: lightScene,
  relay: relayScene, tower: towerScene, bonfire: bonfireScene, embers: embersScene, herbs: herbsScene, home: homeScene,
};
// What each scene has on the cards; the rest goes when the scene changes.
const USES = {
  climb: ["mountain", "tower"], heap: ["mountain", "tower"], window: ["tower"], send: ["tower", "mountain"], summit: ["mountain"], light: ["mountain"],
  relay: ["mountain"], tower: ["tower"], bonfire: ["fire", "mountain"], embers: ["embers"], herbs: ["door", "embers"], home: ["tower"],
};

async function play(run, ctx) {
  const st = run.fdc || (run.fdc = { cards: {}, rank: {}, order: [], seq: 0, road: false });
  const seq = st.seq++, P = plan(ctx);
  if (!(await run.settle(1500))) return;
  if (st.scene !== P.scene) {
    for (const k of st.order.slice()) if (!USES[P.scene].includes(k)) takeDown(st, k);
    st.road = false;
  }
  st.scene = P.scene;
  await SCENES[P.scene]({ run, ctx, P, st, D: diaryOf(run, "fdcDate"), seq, S: sprites(), look: LOOKS.of(ctx), side: seq % 2 ? -1 : 1 });
}

defineSeason({
  id: "flamme-du-canigou-fr",
  name: "Flama del Canigó",
  aka: ["Flamme du Canigou", "Focs de Sant Joan", "Feux de la Saint-Jean"],
  since: "0.3.4",
  cultures: ["france"],
  region: ["Occitanie"],
  date: DATE.fixed(6, 23, 6, 24),
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "runner", select: '[data-sf-actor="runner"]' },
    decor: { name: "the mountain", id: "fdc-mountain", min: 1 },
  },
  internals: { coversInk, holdOf, ART, FC_PAL, PEOPLE, PATH, HEAD, HEAPS, FIRES, FIRE_X, FIRE_Y, FIRE_FOOT, HAND, topAt, sceneOf, plan, pathFrames, handOvers },
});
} // end of the show's own code
}
