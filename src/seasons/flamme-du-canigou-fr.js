// flamme-du-canigou-fr: Flama del Canigó (Roussillon, 23–24 Jun; 21 Jun: walkers take ribboned bundles of sticks up the mountain; 22 Jun: the flame leaves the brick gate tower in a hand lantern for the summit; 23 Jun: a fire on the summit, a relay of runners handing the flame on, the climb up the tower at dusk, the village bonfire and a ring of dancers holding hands; 24 Jun: embers, a bunch of four herbs on a door, the lantern back in the tower window)
//
// One small flame, always in a hand: it comes down from the mountain from
// runner to runner and lights the fires of the plain. No flag and no flag
// colours anywhere; nobody is ever on or over a fire.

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
function figure(c, o) {
  const g = grid(18, 19), [P, H] = pen(g), x = o.lean || 0;
  H(4 + x, 8 + x, 0, "H"); H(3 + x, 9 + x, 1, "H"); P(3 + x, 2, "H"); P(3 + x, 3, "H"); P(3 + x, 4, "H");
  if (c.long) { P(3 + x, 5, "H"); P(3 + x, 6, "H"); P(2 + x, 3, "H"); P(2 + x, 4, "H"); P(2 + x, 5, "H"); }
  H(4 + x, 8 + x, 2, "s"); H(4 + x, 8 + x, 3, "s"); H(4 + x, 8 + x, 4, "s"); H(5 + x, 7 + x, 5, "s");
  P(5 + x, 3, "k"); P(7 + x, 3, "k");
  for (let y = 6; y <= 11; y++) H(4 + x, 8 + x, y, "J");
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
const framesOf = (c, arm, lean = 0) => [
  ...STEPS.map((legs) => figure(c, { legs, arm, lean })), figure(c, { legs: [-3, 3], arm: arm === "out" ? "out" : "up" }),
  figure(c, { legs: [-3, 3], arm: arm === "out" ? "out" : "up" }),
  figure(c, { arm }), figure(c, { arm: arm === "out" ? "both" : "up" }),
];
const PEOPLE = {
  runA: { H: PAL.a, J: PAL.u, P: PAL.k }, runB: { H: PAL.k, J: PAL.e, P: PAL.k, long: true },
  runC: { H: PAL.b, J: "#8e6bbf", P: "#3d3a55" }, walkA: { H: PAL.a, J: "#2f9e9a", P: PAL.b },
  walkB: { H: PAL.k, J: PAL.w, P: PAL.u, long: true }, walkC: { H: "#9a9a9a", J: PAL.v, P: PAL.a },
};
const palOf = (c) => ({ ...FC_PAL, H: c.H, J: c.J, P: c.P });
const BASE = framesOf({}, "down"), BASE_LONG = framesOf({ long: true }, "down");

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
// A bundle of sticks tied with a ribbon (its ends hanging), 14 × 8.
function bundle(ribbon) {
  const g = grid(14, 8);
  line(g, 0, 1, 13, 0, "l"); line(g, 1, 2, 13, 2, "b"); line(g, 0, 3, 12, 3, "a"); line(g, 1, 4, 13, 4, "l"); line(g, 0, 5, 12, 5, "b");
  px(g, 3, 0, "b"); px(g, 11, 1, "a");
  for (let y = 1; y <= 5; y++) { px(g, 6, y, ribbon); px(g, 7, y, ribbon); }
  px(g, 5, 6, ribbon); px(g, 4, 7, ribbon); px(g, 8, 6, ribbon); px(g, 9, 7, ribbon);
  return out(g);
}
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
// Mist round the summit, 84 × 44 (laid over the mountain's upper rows): a
// thin veil on the rock, so its shape still shows, and long wisps across it.
const MIST = (() => {
  const g = grid(84, 44);
  for (let x = 0; x < 84; x++) for (let y = topAt(x); y < 30; y++) if ((x + y) % 2 || y < 16) px(g, x, y + HEAD, (x + 2 * y) % 5 ? "x" : "X");
  for (const [y, x0, x1] of [[9, 36, 50], [14, 45, 66], [17, 18, 44], [22, 40, 74], [27, 6, 34], [33, 30, 62], [38, 52, 80]]) {
    hl(g, x0 + 3, x1 - 4, y - 1, "x"); hl(g, x0, x1, y, "x"); hl(g, x0 + 5, x1 + 3, y + 1, "X");
  }
  return out(g);
})();
// The bundles heaped on the summit, 18 × 11, their ribbons plain to see:
// 0 a few, 1 the whole heap.
function heap(full) {
  const g = grid(18, 11);
  const stick = (x, y, w, ch, rib) => { const m = x + (w >> 1); hl(g, x, x + w, y - 1, "l"); hl(g, x, x + w, y, ch); hl(g, m, m + 1, y - 1, rib); hl(g, m, m + 1, y, rib); };
  stick(0, 10, 7, "a", "u"); stick(9, 10, 8, "b", "q");
  if (!full) stick(4, 8, 8, "a", "n");
  else { stick(2, 8, 6, "b", "n"); stick(10, 8, 6, "a", "e"); stick(4, 6, 8, "a", "t"); line(g, 1, 10, 9, 1, "a"); line(g, 16, 10, 9, 1, "b"); stick(5, 4, 7, "b", "p"); }
  return out(g);
}
const HEAPS = [heap(false), heap(true)];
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
// The village bonfire, 14 × 30: its foot on row 14 (from the top), clear
// rows below for the near side of the ring. 0 laid, 1-2 flames, 3-4 the
// small fire of a wet night, 5 embers.
function fire(f) {
  const g = grid(14, 30), F = 14;
  const logs = () => { line(g, 1, F, 12, F - 2, "a"); line(g, 1, F - 2, 12, F, "b"); };
  if (f === 0) { line(g, 3, F, 7, F - 9, "b"); line(g, 10, F, 6, F - 9, "a"); line(g, 6, F, 7, F - 8, "l"); line(g, 8, F, 6, F - 7, "a"); logs(); }
  if (f === 1 || f === 2) { logs(); return out(g).map((r, y) => { const s = stamp(blank(14, 30), blaze(12, 13, f - 1), 1, 1)[y]; return [...r].map((ch, x) => (s[x] !== "." ? s[x] : ch)).join(""); }); }
  if (f === 3 || f === 4) { logs(); return stamp(out(g), blaze(8, 8, f - 3), 3, 6); }
  if (f === 5) {
    for (let y = F - 4; y <= F; y++) for (let x = 5 - (y - F + 4); x <= 8 + (y - F + 4); x++) px(g, x, y, ["E", "a", "E", "F", "A", "E", "a"][(x * 3 + y * 5) % 7]);
    line(g, 0, F, 4, F - 3, "a"); line(g, 13, F, 9, F - 3, "a");
  }
  return out(g);
}
const FIRES = [0, 1, 2, 3, 4, 5].map(fire);

// The ring: ten dancers hand in hand round the fire, seen a little from
// above. The far side passes above the flames and the near side below the
// foot of the fire, so no dancer is ever over it. 8 frames turn it two
// places (the two looks alternate).
const RING_W = 88, RING_H = 44, RING_CX = 43.5, RING_CY = 28, RING_RX = 39, RING_RY = 15, RING_N = 10;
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
    line(g, d.x, d.y - 7, mx, my, "s"); line(g, mx, my, e.x, e.y - 7, "s");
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
// In the window, 10 × 12: someone's head and hand holding the lantern.
const AT_WINDOW = (() => {
  const g = grid(10, 12);
  for (let y = 0; y < 12; y++) hl(g, 0, 9, y, y < 1 ? "a" : "m");
  hl(g, 0, 2, 2, "H"); hl(g, 0, 3, 3, "H"); hl(g, 1, 3, 4, "s"); hl(g, 1, 3, 5, "s"); px(g, 2, 4, "k"); hl(g, 0, 2, 6, "s");
  for (let y = 7; y < 12; y++) hl(g, 0, 3, y, "J");
  // the lantern
  hl(g, 6, 7, 2, "k"); hl(g, 5, 8, 3, "k");
  for (let y = 4; y <= 8; y++) { px(g, 4, y, "k"); px(g, 9, y, "k"); hl(g, 5, 8, y, "Y"); }
  px(g, 6, 5, "F"); px(g, 7, 5, "F"); hl(g, 6, 7, 6, "E"); hl(g, 5, 8, 7, "E"); hl(g, 6, 7, 8, "F"); hl(g, 4, 9, 9, "k");
  line(g, 3, 8, 6, 2, "J"); px(g, 6, 2, "s"); px(g, 7, 2, "s");
  return g.map((r) => r.join(""));
})();
// Up among the merlons, 22 × 14: a bearer holding the lantern up.
const ON_TOP = (() => {
  const g = grid(22, 14);
  hl(g, 4, 8, 2, "H"); hl(g, 3, 9, 3, "H"); for (let y = 4; y <= 6; y++) hl(g, 4, 8, y, "s"); px(g, 3, 4, "H"); px(g, 5, 5, "k"); px(g, 7, 5, "k");
  for (let y = 7; y < 14; y++) hl(g, 3, 9, y, "J");
  line(g, 9, 8, 13, 5, "J"); line(g, 12, 6, 14, 3, "s");
  const l = [".kkk.", "kkkkk", "kYFYk", "kFEFk", "kEEEk", "kkkkk"];
  l.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, 13 + x, 3 + y, ch); }));
  px(g, 14, 2, "s"); px(g, 15, 2, "s");
  return out(g);
})();

// Small figures far off on the mountain, 11 × 11, facing right: frames 0-1
// a walker with a bundle, 2-3 the bearer with the lantern, 4-5 a walker.
function mini(load, step) {
  const g = grid(11, 11);
  hl(g, 3, 5, 0, "H"); px(g, 2, 1, "H"); hl(g, 3, 5, 1, "s"); hl(g, 3, 5, 2, "s"); px(g, 5, 1, "k");
  for (let y = 3; y <= 6; y++) hl(g, 3, 5, y, "J");
  hl(g, 3, 5, 7, "P"); px(g, 3 - step, 8, "P"); px(g, 5 + step, 8, "P"); px(g, 3 - step, 9, "s"); px(g, 5 + step, 9, "s"); px(g, 3 - step, 10, "k"); px(g, 5 + step, 10, "k");
  if (load === "bundle") { hl(g, 0, 7, 3, "l"); hl(g, 0, 6, 4, "a"); hl(g, 1, 7, 5, "b"); px(g, 1, 3, "n"); px(g, 1, 4, "n"); px(g, 1, 5, "n"); }
  if (load === "lantern") { line(g, 5, 4, 8, 3, "s"); hl(g, 7, 9, 3, "k"); for (let y = 4; y <= 6; y++) { px(g, 7, y, "Y"); px(g, 8, y, "F"); px(g, 9, y, "Y"); } px(g, 8, 6, "E"); hl(g, 7, 9, 7, "k"); }
  return out(g);
}
const MINIS = [mini("bundle", 0), mini("bundle", 1), mini("lantern", 0), mini("lantern", 1), mini("", 0), mini("", 1)];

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
  ])),
  snow: over(snowTop(BASE, { rel: true, maxRow: 1 })), snowLong: over(snowTop(BASE_LONG, { rel: true, maxRow: 1 })),
  shades: over(shadesOn(BASE, shadesAt([]))),
  lantern: art([LANTERN]), cape: art([CAPE]), shield: art([SHIELD]),
  bundle: art(BUNDLES),
  mountain: art([mountain(false), mountain(true)]), mist: over([MIST]), heap: art(HEAPS), peakfire: art(PEAKFIRE),
  mini: art(MINIS, { pal: { ...FC_PAL, H: PAL.a, J: PAL.u, P: PAL.k } }),
  fire: art(FIRES), ring: art([0, 1, 2, 3, 4, 5, 6, 7].map((k) => ring(k, false))), ringSnow: art([0, 1, 2, 3, 4, 5, 6, 7].map((k) => ring(k, true))),
  tower: art([tower(false), tower(true)]), atWindow: art([AT_WINDOW], { pal: { ...FC_PAL, H: PAL.a, J: PAL.e } }), onTop: art([ON_TOP], { pal: { ...FC_PAL, H: PAL.a, J: PAL.u } }),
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
    mist: f === "fog", snow: f === "snow", shimmer: ctx.band === "hot" && !wet, wind,
    // a wet night: the village fire is lit late and stays small
    late: wet ? 2400 : 0, small: wet,
  };
}

// ---- the things that stand on the cards
const PX = (v) => (v + 1) * 2; // an art pixel of an outlined sprite, on screen
const miniAt = ([x, y]) => [PX(x), PX(y + HEAD)];
const SUMMIT_BEARER = PATH[PATH.length - 1];
const SIZE = { mountain: [172, 124], tower: [64, 120], fire: [180, 92], door: [56, 76] };

function drawMountain(box) {
  const S = sprites(), d = box.data;
  let h = frameHtml(S.mountain, d.snow ? 1 : 0, 0, 0, { attrs: "data-mountain" });
  if (d.heap) h += frameHtml(S.heap, d.heap - 1, PX(39), PX(HEAD + 8) - S.heap.h + 2, { attrs: "data-heap" });
  const fx = PX(48), fy = PX(HEAD + 5);
  if (d.lit) h += frameHtml(S.peakfire, 0, fx - S.peakfire.w / 2, fy - S.peakfire.h, { attrs: "data-peakfire", style: d.mist ? "opacity:0" : "" });
  if (d.mist) h += frameHtml(S.mist, 0, 0, 0, { attrs: "data-mist", style: "opacity:.85" });
  if (d.lit) h += steadyGlowHtml(d.mist ? 70 : 46, fx, fy - 12, { attrs: "data-peakglow", bg: d.mist ? "radial-gradient(circle,rgba(255,150,50,.95) 0,rgba(255,170,70,.55) 25%,rgba(255,190,100,0) 65%)" : undefined });
  for (const m of d.minis) {
    const [x, y] = miniAt(m.at);
    h += `<div class="fdc-mini" data-id="${m.id}" style="position:absolute;left:0;top:0;transform:translate(${x}px,${y}px) scaleX(${m.d})">`
      + (m.kind === 2 ? steadyGlowHtml(34, 7, -12) : "") + frameHtml(S.mini, m.kind, -S.mini.w / 2, -S.mini.h + 2) + "</div>";
  }
  if (d.shimmer) h += [[26, 88], [70, 70], [44, 108]].map(([x, y]) => frameHtml(S.shimmer, 0, x, y, { cls: "fdc-heat", style: "opacity:.3" })).join("");
  box.el.innerHTML = h;
  if (d.lit) box.run.loop(box.el.querySelector("[data-peakfire] img"), S.peakfire.w, 1400, 2);
  breathe(box.el);
}
function drawTower(box) {
  const S = sprites(), d = box.data, x = (box.w - S.tower.w) / 2, y = box.h - S.tower.h;
  let h = frameHtml(S.tower, d.snow ? 1 : 0, x, y, { attrs: "data-tower" });
  if (d.window) h += frameHtml(S.atWindow, 0, x + PX(10) - 2, y + PX(21) - 2, { attrs: "data-window" }) + steadyGlowHtml(34, x + PX(16), y + PX(27));
  if (d.top) h += frameHtml(S.onTop, 0, x + PX(5), y + 0, { attrs: "data-top" }) + steadyGlowHtml(38, x + PX(20), y + PX(6));
  box.el.innerHTML = h;
}
const FIRE_Y = 28; // the bonfire's foot, in the ring's rows
function drawFire(box) {
  const S = sprites(), d = box.data, sp = d.snow ? S.ringSnow : S.ring;
  const left = (box.w - S.fire.w) / 2, top = box.h - S.ring.h, fy = top + PX(FIRE_Y) - PX(14);
  const lit = d.f > 0 && d.f < 5 ? 1 : d.f === 5 ? 0.6 : 0;
  let h = lit ? steadyGlowHtml(d.f > 2 ? 48 : 74, box.w / 2, fy + 18, { opacity: lit, attrs: "data-fireglow" }) : "";
  h += frameHtml(S.fire, d.f, left, fy, { attrs: "data-fire" });
  if (d.ring) h += frameHtml(sp, 0, (box.w - sp.w) / 2, top, { attrs: "data-ring" });
  box.el.innerHTML = h;
  const img = box.el.querySelector("[data-fire] img");
  if (d.f === 1 || d.f === 3) box.run.loop(img, S.fire.w, 1400, 2, d.f);
  if (d.ring) box.run.loop(box.el.querySelector("[data-ring] img"), sp.w, 3600, 8);
}
function drawDoor(box) {
  const S = sprites(), d = box.data, x = (box.w - S.door.w) / 2, y = box.h - S.door.h;
  box.el.innerHTML = frameHtml(S.door, 0, x, y, { attrs: "data-door" }) + (d.herbs ? frameHtml(S.herbs, 0, x + PX(6), y + PX(8), { attrs: "data-herbs" }) : "");
}
function breathe(el) {
  el.querySelectorAll(".fdc-heat").forEach((n, i) => n.animate([{ transform: "translateY(0)", opacity: 0.15 }, { transform: "translateY(-5px)", opacity: 0.55 }], { duration: 1700, delay: i * 400, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }));
}
const DRAW = { mountain: drawMountain, tower: drawTower, fire: drawFire, door: drawDoor };

// A card with room for the thing, kept for the window; other things' cards
// are left to them when there are enough.
function cardFor(run, st, kind) {
  const [w, h] = SIZE[kind], all = DECOR.forDecor(run.owner), fits = (c) => c.width >= w - 8 && c.room >= h - 8;
  const kept = st.cards[kind] && all.find((c) => c.el === st.cards[kind] && fits(c));
  if (kept) return kept;
  const own = ownCard(run), taken = Object.values(st.cards), need = spotNeed({ zone: "centre-top", w, h, inset: 4, sink: 2 });
  const open = all.filter((c) => fits(c) && c.el !== own);
  const free = open.filter((c) => !taken.includes(c.el));
  // the card with the least drawn where the thing would stand
  const c = (free.length ? free : open).reduce((best, q) => (!best || blankCost(q, need) < blankCost(best, need) ? q : best), null)
    || pickCard(all.filter((q) => q.width >= w - 8), w, { own });
  if (c) st.cards[kind] = c.el;
  return c;
}
function stand(run, st, kind, data) {
  const had = propLive(st[kind]);
  if (had) { Object.assign(had.data, data); DECOR.redraw(had); return had; }
  const c = cardFor(run, st, kind);
  if (!c) return null;
  const [w, h] = SIZE[kind];
  st[kind] = run.decorate({
    id: `fdc-${kind}`, zone: "centre-top", pick: onCardEl(c.el), w, h, inset: 4, sink: 2,
    data: { ...data }, grow: (b) => fadeIn(b, 1200), leave: fadeOut, draw: (box) => { box.run = run; DRAW[kind](box); },
  });
  return st[kind];
}
function change(run, d, data, sel) {
  if (!propLive(d)) return;
  Object.assign(d.data, data);
  DECOR.redraw(d);
  const b = firstBox(d);
  if (b && sel) for (const el of b.el.querySelectorAll(sel)) run.fx(el, [{ opacity: 0 }, { opacity: el.style.opacity || 1 }], { duration: 1400, easing: "ease-in" });
}
const boxOf = (d) => (propLive(d) ? firstBox(d) : null);

// ---- the small figures on the mountain
const miniOf = (d, id) => (d ? d.data.minis.find((m) => m.id === id) : null);
function putMini(run, d, m) {
  if (!propLive(d)) return;
  d.data.minis = [...d.data.minis.filter((q) => q.id !== m.id), m];
  DECOR.redraw(d);
}
function dropMini(d, id) {
  if (!propLive(d)) return;
  d.data.minis = d.data.minis.filter((m) => m.id !== id);
  DECOR.redraw(d);
}
// The small figure walks the path from point `from` to point `to`.
async function climb(run, d, id, from, to, ms) {
  const m = miniOf(d, id);
  if (!m) return run.sleep(ms);
  const step = to > from ? 1 : -1, pts = [];
  for (let i = from; i !== to + step; i += step) pts.push(PATH[i]);
  const lens = pts.map((p, i) => (i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0));
  const total = lens.reduce((a, b) => a + b, 0);
  const kf = [];
  let at = 0;
  for (let i = 1; i < pts.length; i++) {
    const face = pts[i][0] >= pts[i - 1][0] ? 1 : -1;
    for (const [p, l] of [[pts[i - 1], at], [pts[i], at + lens[i]]]) {
      const [x, y] = miniAt(p);
      kf.push({ offset: Math.min(1, l / total), transform: `translate(${x}px,${y}px) scaleX(${face})` });
    }
    at += lens[i];
    m.d = face;
  }
  m.at = PATH[to];
  const b = boxOf(d), el = b && b.el.querySelector(`.fdc-mini[data-id="${id}"]`);
  if (!el) return run.sleep(ms);
  const img = el.querySelector("img"), sp = sprites().mini;
  const steps = img.animate([{ transform: `translateX(${-m.kind * sp.w}px)` }, { transform: `translateX(${-(m.kind + 2) * sp.w}px)` }], { duration: 500, easing: "steps(2)", iterations: Infinity });
  const ok = await run.move(el, kf, ms, "linear");
  steps.cancel();
  return ok;
}

// ---- the cast
function dressFor(run, look, spec, carrier) {
  const S = sprites(), long = PEOPLE[spec].long;
  const l = carrier && look.acc === "umbrella" ? { ...look, acc: null } : look;
  return (el) => LOOKS.dress(run, el, l, { umbrella: [-2, -16], strips: { snow: long ? S.snowLong : S.snow, shades: S.shades }, mouth: [5, 10] });
}
// An actor of the cast. load: "" | "lantern" | "bundle" | "herbs".
function member(X, spec, name, load = "", k = 0) {
  const { C, S, run, look, P } = X, sheet = load === "lantern" ? `${spec}Hold` : load ? `${spec}Load` : spec;
  const speed = (name === "runner" ? 84 : 56) * (look.hurry ? LOOKS.HURRY : 1);
  const a = C.actor(S[sheet], name, { speed, cycle: name === "runner" ? 360 : 520, dress: dressFor(run, look, spec, load === "lantern" || name === "runner") });
  const m = { a, spec, X };
  if (load === "lantern") takeLantern(m);
  if (load === "bundle") m.load = wearFrame(a.el, S.bundle, 8, 14, "bundle", k % BUNDLES.length);
  if (load === "herbs") m.load = wearFrame(a.el, S.herbs, 16, 6, "herbs");
  if (load === "lantern" && P.shield) m.shield = true;
  return m;
}
// The lantern in the hand, with its steady light; a cape over it in rain, the
// other hand cupped to its glass in wind and rain.
function takeLantern(m) {
  const { S, P } = m.X;
  const box = wearFrame(m.a.el, S.lantern, 23, 12, "lantern");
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
// Where a route stands without cards: along the bottom edge.
const yOf = (L) => (L ? L.y : innerHeight - 2);
const xIn = (L, x) => (L ? onLeg(L, x) : x);

// Faded in where it stands (the shared routeStepIn, on a leg or the screen's foot).
const stepIn = (X, m, x, L, d, ms = 700) => routeStepIn(X, m.a, x, d, ms, yOf(L));
async function vanish(X, m, ms = 600) {
  const { C } = X, a = m.a;
  return $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], ms).then((ok) => { if (ok) a.el.style.opacity = "0"; return ok; }));
}
// A route over the cards to x on the card of element el; null when there is none.
function legsTo(run, el, side) {
  const r = el && routeToCard(run, el, side, { room: 46 });
  return r && { legs: r.legs, k: r.k };
}
// A short visit along one card (or the bottom edge): a leg across it.
function stripOf(run, el, side) {
  const c = el && DECOR.forPass(run.owner).find((q) => q.el === el);
  return c ? cardLeg(c, side, 20) : null;
}
// Any card with room for a passer-by, keeping off the village fire's.
function freeLeg(run, st, side) {
  const own = ownCard(run), cards = DECOR.forPass(run.owner).filter((c) => c.el !== own && c.el !== st.cards.fire && c.room >= 50 && c.width >= 150);
  const c = pickCard(cards, 150, { room: 50, own }) || cards[0];
  return c ? cardLeg(c, side, 20) : null;
}
function scene(X0, L, script) {
  const { run, side } = X0;
  return castPass(run, { side, legs: L ? [L] : null, stand: 6 }, async (C) => {
    const X = { ...X0, C, L };
    try { await script(X); } catch (e) { if (e !== STOP) throw e; }
  });
}
// Where a leg (or the screen's bottom) starts and ends the way `side` goes.
const ends = (L, side) => (L ? [L.x0, L.x1] : side > 0 ? [-30, innerWidth + 30] : [innerWidth + 30, -30]);

// Heat over the card's top while a runner or a walker goes by.
function heatOver(X, L) {
  if (!X.P.shimmer) return [];
  const [x0, x1] = ends(L, X.side), y = yOf(L);
  return [0.3, 0.55, 0.8].map((t, i) => {
    const el = frameEl(X.S.shimmer, 0, x0 + (x1 - x0) * t - 12, y - 12, { cls: "fdc-heat", style: "opacity:.3" });
    el.dataset.sfFixed = "";
    X.run.stage.appendChild(el);
    el.animate([{ transform: "translateY(0)", opacity: 0.15 }, { transform: "translateY(-6px)", opacity: 0.55 }], { duration: 1700, delay: i * 400, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
    return el;
  });
}

// ---- the scenes
// Someone comes by, stops near the thing at x (or the middle), looks up and
// goes on. load: what they carry.
async function passer(X0, L, x, spec, load = "", k = 0, name = "neighbour") {
  return scene(X0, L, async (X) => {
    const { C } = X, m = member(X, spec, name, load, k), [x0, x1] = ends(L, X.side), d = Math.sign(x1 - x0) || 1;
    const at = xIn(L, x != null ? x - d * 34 : (x0 + x1) / 2);
    await stepIn(X, m, xIn(L, at - d * 90), L, d);
    await $(C.walk(m.a, L, at));
    pose(X, m, load ? 6 : 7, d);
    await $(C.wait(2200));
    pose(X, m, 6, d);
    await $(C.wait(500));
    await $(C.walk(m.a, L, xIn(L, at + d * 100)));
    await vanish(X, m);
  });
}

// 21 June: walkers bring their bundles to the foot of the path; up they go.
async function climbScene(X0) {
  const { run, st, side, P, seq } = X0;
  const M = stand(run, st, "mountain", { snow: P.snow, mist: P.mist, shimmer: P.shimmer, lit: false, heap: 1, minis: [] });
  const b = boxOf(M), r = b && legsTo(run, st.cards.mountain, side);
  const L = r ? r.legs[r.k] : stripOf(run, st.cards.mountain, side);
  const foot = b ? b.x + PX(12) : innerWidth / 2;
  const heat = heatOver(X0, L);
  const climbs = [];
  await scene(X0, L, async (X) => {
    const { C } = X, names = [["walkA", 0], ["walkB", 1], ["walkC", 2]].slice(0, innerWidth < 600 ? 2 : 3);
    const d = Math.sign(xIn(L, foot) - ends(L, side)[0]) || side;
    await Promise.all(names.map(async ([spec, i]) => {
      if (!(await C.wait(i * 2600))) return;
      const m = member(X, spec, "walker", "bundle", i + seq);
      const from = xIn(L, foot - d * 150);
      await stepIn(X, m, from, L, d);
      await $(C.walk(m.a, L, xIn(L, foot)));
      pose(X, m, 6, d);
      await $(C.wait(500));
      if (!boxOf(M)) return;
      await vanish(X, m, 500);
      const id = `w${i}`;
      putMini(run, M, { id, kind: 0, at: PATH[0], d: 1 });
      climbs.push(climb(run, M, id, 0, 6, 6200).then((ok) => { if (!ok) return; dropMini(M, id); change(run, M, { heap: 2 }); }));
    }));
  });
  await Promise.all(climbs);
  heat.forEach((el) => el.remove());
  return run.sleep(1200);
}
// The bundles lie heaped on the summit; someone looks up at them.
async function heapScene(X0) {
  const { run, st, side, P, ctx } = X0, small = cell(ctx) === 0;
  const M = stand(run, st, "mountain", { snow: P.snow, mist: P.mist, shimmer: false, lit: false, heap: small ? 1 : 2, minis: [] });
  const b = boxOf(M);
  return passer(X0, stripOf(run, st.cards.mountain, side), b && b.x + PX(12), "walkC", "bundle", X0.seq + 3, "walker");
}
// The flame kept in the tower's window, in someone's hand.
async function windowScene(X0) {
  const { run, st, side, P } = X0;
  const T = stand(run, st, "tower", { snow: P.snow, window: true, top: false });
  const b = boxOf(T);
  return passer(X0, stripOf(run, st.cards.tower, side), b && b.x + b.w / 2, "walkB");
}
// 22 June: the flame comes out of the gate in a hand lantern, goes to the
// mountain and up the path to the summit.
async function sendScene(X0) {
  const { run, st, side, P } = X0;
  const M = stand(run, st, "mountain", { snow: P.snow, mist: P.mist, shimmer: P.shimmer, lit: false, heap: 2, minis: (propLive(st.mountain) && st.mountain.data.minis) || [] });
  const T = stand(run, st, "tower", { snow: P.snow, window: false, top: false });
  if (st.sent) {
    putMini(run, M, { id: "flame", kind: 2, at: SUMMIT_BEARER, d: 1 });
    const b = boxOf(T);
    return passer(X0, stripOf(run, st.cards.tower, side), b && b.x + b.w / 2, "walkC");
  }
  if (!(await run.sleep(900))) return false;
  const tb = boxOf(T), mb = boxOf(M);
  const r = tb && mb && st.cards.tower !== st.cards.mountain ? legsTo(run, st.cards.mountain, side) : null;
  const L = stripOf(run, st.cards.tower, side), gate = tb ? tb.x + tb.w / 2 : innerWidth / 2;
  const d = L ? Math.sign(L.x1 - L.x0) : side;
  let up = null;
  const heat = heatOver(X0, L);
  // out of the gate, along its card, then on to the foot of the path
  await castPass(run, { side, legs: L ? [L, ...(r ? [r.legs[r.k]] : [])] : null, stand: 6 }, async (C, legs) => {
    const X = { ...X0, C, L };
    try {
      const m = member(X, "runA", "keeper", "lantern");
      await stepIn(X, m, xIn(L, gate), L, d, 900);
      await $(C.wait(900));
      const foot = mb ? mb.x + PX(12) : null;
      if (legs && legs[1]) {
        await $(C.walk(m.a, legs[0], legs[0].x1));
        await $(C.jump(m.a, legs[1].x0, legs[1].y, 34, 4, 800));
        C.land(m.a, legs[1]);
        await $(C.walk(m.a, legs[1], onLeg(legs[1], foot)));
      } else await $(C.walk(m.a, L, xIn(L, gate + d * 90)));
      pose(X, m, 6);
      await $(C.wait(600));
      // (the flame shows on the path before it leaves the road)
      if (boxOf(M)) {
        putMini(run, M, { id: "flame", kind: 2, at: PATH[0], d: 1 });
        up = climb(run, M, "flame", 0, 6, 8000).then((ok) => ok && change(run, M, {}));
      }
      await vanish(X, m);
      st.sent = true;
    } catch (e) { if (e !== STOP) throw e; }
  });
  if (up) await up;
  heat.forEach((el) => el.remove());
  return run.sleep(1500);
}
// The flame waits at the summit beside the heaped bundles.
async function summitScene(X0) {
  const { run, st, side, P } = X0;
  const M = stand(run, st, "mountain", { snow: P.snow, mist: P.mist, shimmer: false, lit: false, heap: 2, minis: [{ id: "flame", kind: 2, at: SUMMIT_BEARER, d: 1 }] });
  const b = boxOf(M);
  return passer(X0, stripOf(run, st.cards.mountain, side), b && b.x + PX(14), "walkA");
}
// 23 June at dawn: the bundles are lit from the flame, and it starts down.
async function lightScene(X0) {
  const { run, st, side, P, D } = X0, was = !!D.st.summit;
  const M = stand(run, st, "mountain", { snow: P.snow, mist: P.mist, shimmer: false, lit: was, heap: 2, minis: [] });
  putMini(run, M, { id: "flame", kind: 2, at: SUMMIT_BEARER, d: 1 });
  if (!(await run.sleep(1800))) return false;
  if (!was) {
    change(run, M, { lit: true }, "[data-peakfire],[data-peakglow]");
    diaryMark(D, "summit");
    if (!(await run.sleep(2600))) return false;
  }
  if (boxOf(M) && !(await climb(run, M, "flame", 6, 0, 7000))) return false;
  const b = boxOf(M), L = stripOf(run, st.cards.mountain, side), foot = b ? b.x + PX(12) : null;
  dropMini(M, "flame");
  await scene(X0, L, async (X) => {
    const { C } = X, m = member(X, "runA", "runner", "lantern"), [, x1] = ends(L, side);
    const from = xIn(L, foot != null ? foot : innerWidth / 2), d = Math.sign(x1 - from) || side;
    await stepIn(X, m, from, L, d, 500);
    await $(C.wait(500));
    await $(C.walk(m.a, L, x1));
    await $(C.exit(m.a, d));
  });
  return run.sleep(800);
}
// 23 June, the heart: one runner hands the flame to the next, and so on.
async function relayScene(X0) {
  const { run, st, side, P, seq } = X0;
  stand(run, st, "mountain", { snow: P.snow, mist: P.mist, shimmer: P.shimmer, lit: true, heap: 2, minis: [] });
  const own = ownCard(run);
  const legs = routeVia(run, { side, room: 56, max: 3, cards: DECOR.forPass(run.owner).filter((c) => c.el !== own && c.width >= 130), start: st.cards.mountain });
  const specs = ["runA", "runB", "runC"], order = [0, 1, 2].map((i) => specs[(i + seq) % 3]);
  const heat = (legs || [null]).slice(0, 2).flatMap((g) => heatOver(X0, g));
  await castPass(run, { side, legs, stand: 6 }, async (C, L) => {
    const X = { ...X0, C };
    const two = !!L && L.length > 1;
    // where each hand-over happens: [leg, x, the way the runners go]
    const spot = (g, t) => {
      const [x0, x1] = L ? [L[g].x0, L[g].x1] : ends(null, side);
      const lo = Math.min(x0, x1), hi = Math.max(x0, x1), d = Math.sign(x1 - x0) || 1;
      return { g, d, x: Math.max(lo + 32, Math.min(hi - 32, x0 + (x1 - x0) * t)) - d * 15, x0, x1 };
    };
    const spots = two ? [spot(0, 0.6), spot(1, 0.6)] : [spot(0, 0.4), spot(0, 0.75)];
    const legOf = (i) => (L ? L[spots[i].g] : null);
    try {
      let a = member(X, order[0], "runner", "lantern");
      await stepIn(X, a, spots[0].x - spots[0].d * Math.min(150, Math.abs(spots[0].x - spots[0].x0)), legOf(0), spots[0].d, 500);
      for (let i = 0; i < 2; i++) {
        const s = spots[i], g = legOf(i);
        const b = member(X, order[i + 1], "runner", "");
        // the next one waits, both hands out
        C.swap(b.a, X.S[`${order[i + 1]}Hold`]);
        await stepIn(X, b, s.x + s.d * 30, g, -s.d, 500);
        pose(X, b, 7, -s.d);
        await $(C.walk(a.a, g, s.x));
        pose(X, a, 7, s.d);
        await $(C.wait(1400));
        // both hold it; then it is the other's
        giveUp(a);
        takeLantern(b);
        for (const el of b.lantern) if (el.dataset.look !== "lantern") el.style.visibility = "hidden";
        await $(C.wait(900));
        for (const el of b.lantern) el.style.visibility = "";
        C.swap(a.a, X.S[order[i]]);
        pose(X, a, 6, s.d);
        pose(X, b, 6, s.d);
        const old = a;
        a = b;
        old.done = (async () => {
          await $(C.wait(500));
          pose(X, old, 7, s.d);
          await $(C.wait(1200));
          await vanish(X, old);
        })().catch((e) => { if (e !== STOP) throw e; });
        await $(C.wait(350));
        if (i === 0 && two) {
          await $(C.walk(a.a, g, s.x1));
          await $(C.jump(a.a, L[1].x0, L[1].y, 30 + Math.abs(L[1].x0 - a.a.x) * 0.15, 4));
          C.land(a.a, L[1]);
        }
        if (i === 1) {
          await $(C.walk(a.a, g, ends(g, side)[1]));
          await $(C.exit(a.a, s.d));
        }
        await old.done;
      }
    } catch (e) { if (e !== STOP) throw e; }
  });
  heat.forEach((el) => el.remove());
  return run.sleep(600);
}
// Dusk: the flame reaches the gate and is carried up the tower.
async function towerScene(X0) {
  const { run, st, side, P } = X0;
  const T = stand(run, st, "tower", { snow: P.snow, window: false, top: !!st.up });
  const tb = boxOf(T);
  if (st.up) return passer(X0, stripOf(run, st.cards.tower, side), tb && tb.x + tb.w / 2, "walkA");
  await gateScene(X0, T, "runB", "runner", async () => {
    change(run, T, { window: true }, "[data-window]");
    if (!(await run.sleep(2400))) return;
    change(run, T, { window: false, top: true }, "[data-top]");
    st.up = true;
  });
  return run.sleep(2500);
}
// A bearer comes along the tower's card to the gate and goes in; then().
async function gateScene(X0, T, spec, name, then) {
  const { run, st, side } = X0, tb = boxOf(T), L = stripOf(run, st.cards.tower, side);
  const gate = tb ? tb.x + tb.w / 2 : innerWidth / 2, heat = heatOver(X0, L);
  let inside = false;
  await scene(X0, L, async (X) => {
    const { C } = X, m = member(X, spec, name, "lantern");
    const [x0, x1] = ends(L, side), d = Math.sign(x1 - x0) || 1;
    // from the side of the gate with the longer way
    const from = L ? (Math.abs(gate - x0) >= Math.abs(x1 - gate) ? x0 : x1) : x0, way = Math.sign(gate - from) || d;
    await stepIn(X, m, xIn(L, from), L, way, 500);
    await $(C.walk(m.a, L, xIn(L, gate - way * 6)));
    pose(X, m, 6, way);
    await $(C.wait(700));
    await vanish(X, m, 700);
    inside = true;
  });
  heat.forEach((el) => el.remove());
  if (inside) await then();
}
// The night of the 23rd: the village bonfire is lit from the flame, and the
// ring turns round it.
async function bonfireScene(X0) {
  const { run, st, side, P, D } = X0, was = !!D.st.village, lit = P.small ? 3 : 1;
  const d = stand(run, st, "fire", { snow: P.snow, f: was ? lit : 0, ring: was });
  stand(run, st, "mountain", { snow: P.snow, mist: P.mist, shimmer: false, lit: true, heap: 2, minis: [] });
  if (was) return run.sleep(9000);
  const b = boxOf(d), L = stripOf(run, st.cards.fire, side);
  const cx = b ? b.x + b.w / 2 : innerWidth / 2;
  if (!(await run.sleep(900 + P.late))) return false;
  await scene(X0, L, async (X) => {
    const { C } = X, m = member(X, "runC", "runner", "lantern");
    const [x0, x1] = ends(L, side), way = Math.sign(x1 - x0) || 1, from = xIn(L, cx - way * 150);
    await stepIn(X, m, from, L, way, 500);
    await $(C.walk(m.a, L, xIn(L, cx - way * 46)));
    pose(X, m, 7, way);
    await $(C.wait(1500));
    change(run, d, { f: lit }, "[data-fire],[data-fireglow]");
    diaryMark(D, "village");
    await $(C.wait(1800));
    pose(X, m, 6, way);
    await $(C.walk(m.a, L, from));
    await vanish(X, m);
  });
  if (!D.st.village) return false;
  change(run, d, { ring: true }, "[data-ring]");
  return run.sleep(7000);
}
// The 24th: what is left of the fire; on the door, the four herbs in the dew.
function emberFireOf(X) {
  return stand(X.run, X.st, "fire", { snow: X.P.snow, f: 5, ring: false });
}
async function embersScene(X0) {
  emberFireOf(X0);
  return passer(X0, freeLeg(X0.run, X0.st, X0.side), null, "walkC");
}
async function herbsScene(X0) {
  const { run, st, side, D } = X0;
  emberFireOf(X0);
  const door = stand(run, st, "door", { herbs: !!D.st.herbs });
  const b = boxOf(door);
  if (D.st.herbs) return passer(X0, stripOf(run, st.cards.door, side), b && b.x + b.w / 2, "walkA");
  const L = stripOf(run, st.cards.door, side), x = b ? b.x + b.w / 2 : innerWidth / 2;
  if (!(await run.sleep(900))) return false;
  await scene(X0, L, async (X) => {
    const { C } = X, m = member(X, "walkB", "walker", "herbs");
    const [x0, x1] = ends(L, side), way = Math.sign(x1 - x0) || 1;
    await stepIn(X, m, xIn(L, x - way * 130), L, way, 500);
    await $(C.walk(m.a, L, xIn(L, x - way * 34)));
    pose(X, m, 6, way);
    await $(C.wait(1500));
    m.load.remove();
    C.swap(m.a, X.S.walkB);
    pose(X, m, 7, way);
    change(run, door, { herbs: true }, "[data-herbs]");
    diaryMark(D, "herbs");
    await $(C.wait(1500));
    pose(X, m, 6, way);
    await $(C.walk(m.a, L, xIn(L, x - way * 130)));
    await vanish(X, m);
  });
  return run.sleep(1500);
}
async function homeScene(X0) {
  const { run, st, side, P } = X0;
  const T = stand(run, st, "tower", { snow: P.snow, window: !!st.home, top: false });
  const tb = boxOf(T);
  if (st.home) return passer(X0, stripOf(run, st.cards.tower, side), tb && tb.x + tb.w / 2, "walkC");
  await gateScene(X0, T, "runA", "keeper", async () => {
    change(run, T, { window: true }, "[data-window]");
    st.home = true;
  });
  return run.sleep(2500);
}

const SCENES = {
  climb: climbScene, heap: heapScene, window: windowScene, send: sendScene, summit: summitScene, light: lightScene,
  relay: relayScene, tower: towerScene, bonfire: bonfireScene, embers: embersScene, herbs: herbsScene, home: homeScene,
};

async function play(run, ctx) {
  const st = run.fdc || (run.fdc = { cards: {}, seq: 0 });
  const seq = st.seq++, P = plan(ctx);
  if (!(await run.settle(1500))) return;
  // what another scene left standing goes
  if (st.scene && st.scene !== P.scene) {
    for (const k of Object.keys(DRAW)) { if (propLive(st[k])) DECOR.retire(st[k]); st[k] = null; }
    st.cards = {}; st.sent = st.up = st.home = false;
  }
  st.scene = P.scene;
  const D = diaryOf(run, "fdcDate");
  await SCENES[P.scene]({ run, ctx, P, st, D, seq, S: sprites(), look: LOOKS.of(ctx), side: seq % 2 ? -1 : 1 });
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
  internals: { ART, FC_PAL, PEOPLE, PATH, FIRE_Y, FIRES, topAt, sceneOf, plan },
});
