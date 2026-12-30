// Skyfolk 0.3.5, show file "arbor-day-us": built from src/seasons/arbor-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "arbor-day-us";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blankFirst, boxesOf, breath, breather, cardLeg, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, fadeIn, fadeOut, follow, frameHtml, grid, lazyArt, line, out, pen, perches, puff, px, rise, setFrame, smallHours, snowTop, stamp, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// arbor-day-us: Arbor Day (USA, the last Friday in April): a young tree with a small shy face is carried to the schoolyard, planted by three children and their teacher, read to, and by night has a bird moving in
//
// The planting, the schoolchildren, the seedlings given away and the paper
// read aloud are sourced; the tree's face, the bird, the stake, the watering,
// the hours and the weather are the show's own. No founder, no office mark,
// no letters on any paper. No umbrellas: hands are busy, rain brings hoods.
//
// One card holds the yard: a strip of grass, the hole in the middle, the
// heap to its right. wait (small hours, dawn): the sapling alone by a school
// wall, the spade leaning, the bird. carry and plant take turns (morning),
// read and seedlings take turns (afternoon), home (dusk), nest (night).

// ---- art
const AD_PAL = {
  ...PAL,
  T: "#9c6440", G: "#3f8f55", J: "#2b6b3f", R: "#d9452f", Q: "#a82f1f", Y: "#f2c324", Z: "#c0940f",
  U: "#3f74c9", V: "#2a5294", O: "#3b5fa3", p: "#2c4576", P: "#aab4bf", M: "#d3dae1", W: "#a9743f",
  E: "#4b3020", F: "#6f4a2d", h: "#8fd14f", i: "#5aa638", j: "#b9ea72", C: "#dccba2", c: "#ae9868",
  m: "#c8713c", N: "#8f4a25", q: "#f08ea0", x: "#f4f4f6", z: "#c4c6d0", I: "#8a5a3a", f: "#62402a",
  A: "#e2503a", H: "#7fb2e8", y: "#e3a93a", D: "#9fb2c8", K: "#4a8a4e", L: "#356b3a", B: "#b5563a",
  w: "#e0b52c", t: "#4a3c3c",
};
const W = 28, CX = 12, PAD = 6;
const PEOPLE = {
  teacher: { name: "teacher", skin: "T", hair: "k", top: "G", shade: "J", legs: "a", T: 10, L: 9, A: 9, beard: true, glasses: true, coat: "G" },
  bow: { skin: "s", hair: "b", top: "Y", shade: "Z", legs: "V", T: 6, L: 6, A: 7, bow: "r", long: true, coat: "Y" },
  boy: { skin: "s", hair: "l", top: "U", shade: "V", legs: "a", T: 6, L: 6, A: 7, freckles: true, coat: "U" },
  small: { skin: "s", hair: "k", top: "R", shade: "Q", legs: "V", T: 5, L: 4, A: 6, fringe: true, long: true, coat: "R" },
  reader: { skin: "s", hair: "x", top: "O", shade: "p", legs: "a", T: 9, L: 7, A: 9, curls: true, coat: "O", skirt: 2 },
};
// Arms as [elbow, hand] in arm lengths from the shoulder, facing right.
const ARM = {
  down: [[0, 0.55], [0.05, 1]], back: [[-0.2, 0.55], [-0.25, 1]], swing: [[0.25, 0.55], [0.45, 0.95]],
  fwd: [[0.25, 0.55], [0.9, 0.5]], low: [[0.45, 0.5], [0.85, 0.95]], knee: [[0.5, 0.45], [1.05, 0.75]],
  high: [[0.6, 0.1], [1.0, -0.6]], up: [[0.55, -0.35], [0.7, -1.05]], upB: [[-0.55, -0.35], [-0.7, -1.05]],
  open: [[0.55, 0.3], [1.05, 0.15]], openB: [[-0.55, 0.3], [-1.05, 0.15]], behind: [[-0.7, -0.6], [-1.15, -1.6]], offer: [[0.55, 0.25], [1.4, -0.1]],
  round: [[0.8, 0.5], [1.7, 0.45]], roundB: [[0.7, 0.9], [1.6, 0.95]],
  clapA: [[0.35, 0.5], [0.95, 0.1]], clapB: [[0.3, 0.1], [1.0, -0.55]], clapC: [[0.3, 0.75], [1.0, 0.65]],
  chest: [[0.1, 0.65], [0.6, 0.3]], wave: [[0.7, 0], [0.85, -0.6]],
};
const FRAMES = {
  w0: { legs: "a", near: "back", far: "swing" }, w1: { legs: "stand", near: "down", far: "down" },
  w2: { legs: "b", near: "swing", far: "back" }, w3: { legs: "stand", near: "down", far: "down" },
  stand: {}, c0: { legs: "a", near: "fwd", far: "fwd" }, c1: { legs: "b", near: "fwd", far: "fwd" },
  t0: { legs: "a", near: "behind", far: "swing", head: "up" }, t1: { legs: "b", near: "behind", far: "back", head: "up" },
  fwd: { near: "fwd", far: "fwd" }, chest: { near: "chest", far: "chest" }, high: { near: "high", far: "high" },
  low: { near: "low", far: "low", bend: 3 }, up: { near: "up", far: "upB" }, open: { near: "open", far: "open" },
  clap0: { near: "clapB", far: "clapC", mouth: "o" }, clap1: { near: "clapA", far: "clapA", mouth: "o" },
  perch: { legs: "perch", near: "fwd", far: "fwd" }, hold: { near: "fwd", far: "fwd" },
  kneel: { legs: "kneel", near: "low", far: "low" }, push0: { legs: "kneel", near: "knee", far: "low", bend: 3 }, push1: { legs: "kneel", near: "low", far: "knee", bend: 2 },
  stamp0: { legs: "liftF", near: "open", far: "openB" }, stamp1: { legs: "stand", near: "open", far: "openB" },
  hug: { legs: "kneel", near: "round", far: "roundB", bend: 1 }, tilt: { head: "tilt" },
  talk0: { near: "wave", far: "fwd", mouth: "o" }, talk1: { near: "open", far: "fwd" }, show: { near: "high", far: "high", mouth: "o" },
  offer: { near: "offer", far: "offer" }, dig: { legs: "kneel", near: "low", far: "chest" }, dig1: { legs: "kneel", near: "knee", far: "chest", bend: 2 },
  p0: { legs: "a", near: "chest", far: "chest" }, p1: { legs: "b", near: "chest", far: "chest" },
  serve: { near: "offer", far: "chest" }, give: { near: "fwd", far: "down" }, raise: { near: "high", far: "chest" }, brush0: { near: "up", far: "down" }, brush1: { near: "high", far: "down" },
};
const NAMES_AD = Object.keys(FRAMES);
const FI = Object.fromEntries(NAMES_AD.map((n, i) => [n, i]));
const heightOf = (o) => PAD + 7 + o.T + o.L;
// The head, 8 wide, facing right, at (x, y); shear tips it (top towards -x for +).
function headOn(g, o, x, y, v, mouth, shear) {
  const [P, H] = pen(g), dx = (r) => -Math.round((6 - r) * shear), p = (c, r, ch) => P(x + c + dx(r), y + r, ch), h = (a, b, r, ch) => H(x + a + dx(r), x + b + dx(r), y + r, ch);
  const s = o.skin, hair = o.hair;
  h(1, 6, 0, hair); h(0, 7, 1, hair);
  h(0, 7, 2, s); h(0, o.fringe ? 7 : 2, 2, hair);
  if (o.fringe) { p(4, 3, hair); p(7, 3, hair); }
  for (let r = 3; r <= 5; r++) h(1, 7, r, s);
  h(2, 6, 6, s);
  p(0, 3, hair); p(1, 3, hair); p(0, 4, hair);
  if (o.long) { for (let r = 4; r <= 8; r++) { p(0, r, hair); if (r > 4) p(1, r, hair); } }
  if (o.curls) { for (const [c, r] of [[1, -1], [3, -1], [5, -1], [-1, 1], [-1, 3], [0, 5], [-1, 4], [0, 2], [1, 4]]) p(c, r, hair); for (const [c, r] of [[2, 0], [5, 0], [1, 2], [0, 4], [3, 1]]) p(c, r, "z"); }
  if (o.bow && !v.hood) { p(0, -2, "r"); p(1, -1, "r"); p(2, -1, "d"); p(3, -1, "r"); p(4, -2, "r"); p(0, -1, "r"); p(4, -1, "r"); }
  // under a hood the bow lies flat on the back of it
  const flatBow = () => { for (const [c, r] of [[-1, 1], [-1, 2], [0, 2], [1, 1], [1, 2]]) p(c, r, "r"); p(0, 1, "d"); };
  // the eyes
  p(4, 3, "k"); p(6, 3, "k");
  if (o.glasses) { p(2, 3, "P"); for (const c of [3, 5, 6]) p(c, 3, "P"); p(3, 3, "n"); p(7, 3, "n"); for (const c of [3, 4, 6, 7]) p(c, 4, "P"); }
  else p(3, 4, "q");
  if (o.freckles) { p(3, 4, "N"); p(5, 4, "N"); p(7, 4, "N"); }
  if (o.beard) { h(1, 3, 5, "k"); h(2, 7, 6, "k"); p(4, 5, "k"); p(7, 5, "k"); p(5, 5, "B"); p(6, 5, "B"); }
  else if (mouth === "o") { p(5, 5, "d"); p(6, 5, "d"); p(5, 6, "d"); }
  else { p(5, 5, "d"); p(6, 5, "d"); }
  if (v.hood) {
    const c = o.coat;
    h(1, 6, -1, c); h(0, 7, 0, c); h(-1, 8, 1, c);
    for (let r = 2; r <= 6; r++) { p(-1, r, c); p(0, r, c); p(1, r, c); }
    p(2, 2, c); p(7, 2, c); h(0, 3, 7, c);
    if (o.bow) flatBow();
  }
  if (v.blow) { const d = v.blow, edge = d < 0 ? 0 : 7; for (const [c, r] of [[1, 0], [2, 0], [3, 0], [4, 0], [1, 2], [2, 2], [3, 3], [2, 4]]) p(edge + d * c, r - (d > 0 ? 1 : 0), v.hood ? o.coat : hair); }
}
// One figure in one pose; → { rows, hands: [near, far] } (art px in the grid).
function figure(who, name, v = {}) {
  const o = PEOPLE[who], f = FRAMES[name], H = heightOf(o), g = grid(W, H), [P, Hl] = pen(g);
  const legs = f.legs || "stand", kneel = legs === "kneel", drop = kneel ? o.L - 3 : 0, bend = f.bend || 0;
  const hip = H - o.L + drop, top = hip - o.T, sx = CX + Math.round(bend * 0.8), sy = top + 1;
  const pts = (spec, ax) => ARM[spec].map(([x, y]) => [ax + Math.round(x * o.A), sy + Math.round(y * o.A)]);
  const hands = [];
  const arm = (spec, ax, ch) => {
    const [e, h] = pts(spec, ax), sleeve = v.hot && !v.hood ? o.skin : ch;
    // in the heat the sleeve ends halfway down the upper arm
    const mid = v.hot && !v.hood ? [Math.round((ax + e[0]) / 2), Math.round((sy + e[1]) / 2)] : e;
    line(g, ax, sy, mid[0], mid[1], ch); line(g, ax + 1, sy, mid[0] + 1, mid[1], ch);
    if (mid !== e) { line(g, mid[0], mid[1], e[0], e[1], sleeve); line(g, mid[0] + 1, mid[1], e[0] + 1, e[1], sleeve); }
    line(g, e[0], e[1], h[0], h[1], sleeve); line(g, e[0] + 1, e[1], h[0] + 1, h[1], sleeve);
    Hl(h[0], h[0] + 1, h[1], o.skin); Hl(h[0], h[0] + 1, h[1] + 1, o.skin);
    return [h[0] + 1, h[1] + 1];
  };
  const far = arm(f.far || "down", sx + 1, o.shade);
  // legs and boots
  const boot = (x, y) => { Hl(x, x + 2, y, "a"); Hl(x, x + 2, y - 1, "a"); };
  const leg = (x0, x1, y0, y1) => { for (let k = 0; k < 2; k++) line(g, x0 + k, y0, x1 + k, y1, o.legs); };
  if (kneel) {
    for (const x of [CX - 2, CX + 1]) { leg(x, x + 1, hip, H - 2); Hl(x - 4, x + 2, H - 1, o.legs); Hl(x - 4, x + 2, H - 2, o.legs); boot(x - 6, H - 1); }
  } else {
    const [a, b] = { stand: [0, 0], a: [-3, 3], b: [2, -2], perch: [3, 2], liftF: [0, 3] }[legs], up = legs === "liftF" ? 2 : 0;
    leg(CX - 2, CX - 2 + a, hip, H - 2); boot(CX - 2 + a, H - 1);
    leg(CX + 1, CX + 1 + b, hip, H - 2 - up); boot(CX + 1 + b, H - 1 - up);
  }
  // the body
  const half = who === "small" ? 3 : 4, long = v.hood ? 3 : o.skirt || 0;
  for (let y = top; y < hip + long; y++) {
    const d = y >= hip ? 0 : Math.round((bend * (hip - y)) / o.T), x0 = CX - half + d + (who === "small" ? 0 : 0);
    Hl(x0, x0 + half * 2 - 1, y, o.top); P(x0, y, o.shade); P(x0 + 1, y, o.shade);
  }
  if (who === "teacher" && !v.hood) { Hl(CX + 1 + bend, CX + 2 + bend, top, "n"); P(CX + 2 + bend, top + 1, "n"); for (let y = top + 2; y < hip; y += 2) P(CX + 2 + Math.round((bend * (hip - y)) / o.T), y, "J"); }
  if (v.hood) for (let y = top + 1; y < hip + 3; y += 2) P(CX + 1 + (y < hip ? Math.round((bend * (hip - y)) / o.T) : 0), y, "n");
  // the head
  const tip = f.head === "tilt" ? 0.45 : 0;
  headOn(g, o, CX - 4 + bend + (f.head === "up" ? 0 : 0), top - 7 + (f.head === "up" ? -1 : 0), v, f.mouth, tip);
  const near = arm(f.near || "down", sx - 1, o.shade);
  hands.push(near, far);
  return { rows: out(g), hands };
}
const sheetOf = (who, v) => NAMES_AD.map((n) => figure(who, n, v).rows);
const HANDS = Object.fromEntries(Object.keys(PEOPLE).map((w) => [w, NAMES_AD.map((n) => figure(w, n).hands)]));
const VARIANTS = { "": {}, rain: { hood: true }, hot: { hot: true }, windB: { blow: -1 }, windF: { blow: 1 }, rainB: { hood: true, blow: -1 }, rainF: { hood: true, blow: 1 } };

// The girl flat on her belly, chin in her hands, head to the right.
function lying(v) {
  const g = grid(30, 13), [P, H] = pen(g), coat = "R", shade = "Q";
  for (const y of [10, 11]) H(4, 11, y, "V");
  line(g, 4, 10, 1, 7, "V"); line(g, 5, 10, 2, 7, "V"); H(0, 2, 5, "a"); H(0, 2, 6, "a");
  for (let y = 8; y <= 11; y++) H(11, 19, y, coat);
  H(11, 19, 11, shade);
  // head raised, elbows down, hands under the chin
  H(19, 24, 1, "k"); H(18, 25, 2, "k"); H(18, 25, 3, "k"); for (let y = 4; y <= 7; y++) H(20, 25, y, "s");
  H(18, 19, 4, "k"); H(18, 19, 5, "k"); H(18, 19, 6, "k"); H(21, 25, 3, "k");
  P(22, 5, "k"); P(24, 5, "k"); P(21, 6, "q"); P(23, 7, "d"); P(24, 7, "d");
  if (v.hood) { H(19, 24, 0, coat); H(18, 25, 1, coat); H(17, 25, 2, coat); for (let y = 3; y <= 7; y++) H(17, 19, y, coat); }
  line(g, 18, 9, 22, 11, shade); line(g, 22, 11, 22, 8, shade); line(g, 23, 11, 23, 8, shade);
  H(22, 23, 8, "s"); H(24, 25, 8, "s");
  return out(g);
}

// The tree, 22 × 21: a crown of light green leaves with eyes and a mouth on a
// thin stem, its roots in a tied cloth (ball) or in the ground.
const LEAVES = [[6, 1], [9, 0], [12, 1], [15, 2], [4, 3], [7, 2], [10, 2], [13, 3], [17, 4], [3, 5], [5, 6], [16, 6], [18, 6], [2, 7], [4, 8], [17, 8], [6, 9], [9, 10], [12, 10], [15, 9]];
const FACES = ["idle", "look", "away", "side", "down", "glad", "smile", "smileL", "smileR", "o", "rain", "half", "shut", "wide", "paper"];
function tree(face, o = {}) {
  // 30 wide: the middle 22 hold the tree, the rest is room for a crown blown over
  const g = grid(30, 21), [p0, h0] = pen(g), P = (x, y, c) => p0(x + 4, y, c), H = (x0, x1, y, c) => h0(x0 + 4, x1 + 4, y, c);
  const y0 = o.ball ? 0 : o.lift ? 1 : 3, lean = (y) => (o.wind ? [6, 6, 5, 5, 4, 4, 3, 3, 2, 1, 1, 0][Math.max(0, Math.min(11, y))] : 0);
  for (let y = y0 + 11; y < (o.ball ? 16 : 21); y++) { P(10, y, "W"); P(11, y, "a"); }
  if (o.ball === "bare") {
    // the cloth off: a round ball of dark earth
    for (const [x0, x1, y] of [[7, 14, 15], [5, 16, 16], [4, 17, 17], [4, 17, 18], [5, 16, 19], [7, 14, 20]]) H(x0, x1, y, "E");
    for (const [x, y] of [[6, 17], [9, 19], [12, 16], [14, 18], [8, 16], [16, 17]]) P(x, y, "F");
  } else if (o.ball) {
    H(5, 16, 15, "F"); H(3, 18, 16, "E"); H(8, 9, 15, "E"); H(13, 14, 16, "F");
    for (let y = 17; y <= 20; y++) H(y < 19 ? 3 : y < 20 ? 4 : 6, y < 19 ? 18 : y < 20 ? 17 : 15, y, "C");
    for (const [x, y] of [[4, 17], [7, 18], [10, 19], [14, 19], [16, 18], [18, 17]]) P(x, y, "c");
    H(8, 13, 14, "c"); P(7, 13, "C"); P(6, 13, "C"); P(14, 13, "C"); P(15, 13, "C"); P(10, 14, "a"); P(11, 14, "a");
  } else { H(9, 12, 20, "a"); }
  const blob = (x, y, c) => { H(x, x + 1, y - 1, c); H(x - 1, x + 2, y, c); H(x, x + 2, y + 1, c); };
  for (let y = y0 + 1; y <= y0 + 10; y++) H(5 + lean(y - y0), 16 + lean(y - y0), y, "h");
  LEAVES.forEach(([x, y], i) => {
    const up = o.lift ? (y < 6 ? -1 : 0) : 0, wide = o.lift && y >= 4 ? Math.sign(x - 10) : 0;
    blob(x + lean(y) + wide, y0 + y + up, ["h", "j", "i"][i % 3]);
    P(x + lean(y) + wide + 1, y0 + y + up, "i");
  });
  if (o.lift) for (const [x, y] of [[1, 3], [20, 3], [8, -1], [14, 0]]) blob(x, y0 + y + 1, "j");
  // the face: white eyes with a dark pupil, pink cheeks
  const e = (x, y) => {
    const X = x + lean(4), Y = y0 + y;
    H(X - 1, X + 4, Y - 1, "j"); H(X - 1, X + 4, Y + 3, "h");
    if (face === "shut") { H(X, X + 3, Y + 1, "a"); return; }
    for (let k = 0; k < 3; k++) H(X, X + 3, Y + k, "n");
    if (face === "wide") { H(X, X + 3, Y - 1, "n"); H(X + 1, X + 2, Y, "k"); H(X + 1, X + 2, Y + 1, "k"); return; }
    if (face === "o") { H(X + 1, X + 2, Y + 1, "k"); return; }
    const [px0, py0] = { half: [1, 1], look: [0, 1], away: [2, 0], side: [0, 1], down: [1, 1], glad: [1, 1], smileL: [0, 1], smileR: [2, 1], rain: [1, 0], paper: [0, 1] }[face] || [1, 1];
    for (let k = 0; k < 2; k++) H(X + px0, X + px0 + 1, Y + py0 + k, "k");
    if (face === "side") H(X, X + 3, Y, "i");
    // half shut: the lid down to the middle, the lower half of the eye under it
    if (face === "half") { H(X, X + 3, Y - 1, "i"); H(X, X + 3, Y, "a"); }
  };
  e(5, 4); e(12, 4);
  const mx = 10 + lean(8), my = y0 + 8;
  P(5 + lean(7), y0 + 7, "q"); P(16 + lean(7), y0 + 7, "q");
  if (/smile|glad/.test(face)) { P(mx - 1, my, "d"); P(mx + 2, my, "d"); H(mx, mx + 1, my + 1, "d"); }
  else if (face === "o") { H(mx, mx + 1, my, "d"); H(mx, mx + 1, my + 1, "d"); }
  else if (face === "rain") { H(mx - 1, mx + 2, my, "d"); H(mx - 1, mx + 2, my + 1, "d"); H(mx, mx + 1, my + 2, "d"); }
  else H(mx, mx + 1, my + 1, "d");
  return out(g);
}
const treeSheet = (o) => FACES.map((f) => tree(f, o));
// Snow on the crown (an overlay on the tree's outlined grid): a solid cap
// over the top, with a ragged lower edge and a blue-grey rim.
const capSheet = (ball, wind) => FACES.map((f) => {
  const rows = tree(f, { ball, wind }), g = grid(32, 23), [P] = pen(g), top = rows.findIndex((r) => /[^.]/.test(r));
  for (let x = 0; x < 30; x++) {
    for (let y = top; y < top + 4 + (x % 3 === 0 ? 1 : 0); y++) if (rows[y][x] !== ".") P(x + 1, y + 1, y >= top + 3 + (x % 3 === 0 ? 1 : 0) ? "D" : "n");
    const y = rows.findIndex((r) => r[x] !== ".");
    if (y >= 0 && y < top + 4) P(x + 1, y, "D");
  }
  return out(g);
});

// The spade, held upright: grip, wooden shaft, a blade with a step to stand on.
const SPADE = [".aaaaaaa.", ".a.....a.", ".a.....a.", "..aaaaa..", "...WWa...", "...WWa...", "...WWa...", "...WWa...", "...WWa...", "...WWa...", "...WWa...", "...WWa...", "...WWa...", "...PPP...", "PPPPPPPPP", ".MMMMMMP.", ".MMMMMMP.", ".MMMMMMP.", ".MMMMMMP.", "..MMMMP..", "...MMP..."];
const earth = (w, h, seed = 0) => Array.from({ length: h }, (_, y) => {
  const inset = Math.round((w / 2 - 2) * (1 - (y + 1) / h));
  return Array.from({ length: w }, (_, x) => (x < inset || x >= w - inset ? "." : (x * 7 + y * 5 + seed) % 6 === 0 ? "F" : "E")).join("");
});
const holeArt = (n, wet) => {
  const g = grid(18, 4), [, H] = pen(g), half = [4, 6, 8][n - 1];
  H(9 - half, 8 + half, 0, "F"); H(10 - half, 7 + half, 1, "E"); H(11 - half, 6 + half, 2, "k");
  if (n > 1) H(12 - half, 5 + half, 1, "k");
  if (wet && n > 1) { H(12 - half, 5 + half, 1, "H"); H(9, 9, 1, "n"); H(13 - half, 4 + half, 2, "U"); }
  return out(g);
};
const HEAP = [earth(10, 3), earth(13, 4, 1), earth(14, 6, 2)];
const grassArt = (w, snow) => {
  const g = grid(w, 4), [P, H] = pen(g);
  H(0, w - 1, 2, snow ? "n" : "K"); H(1, w - 2, 3, snow ? "D" : "L");
  for (let x = 2; x < w - 2; x += 4) { P(x, 1, snow ? "n" : "i"); if (x % 3 === 0) P(x + 1, 0, snow ? "n" : "h"); }
  return g;
};
const LEAF = [["..yyy....", ".yyyyyy..", "ZZZZZZZZZ", "..yyyy..."]];
const STONE = [[".PPP.", "PMPPP", "PPPPP"]];
const CLOTH = [["..C......", "CCCcCCCcC", "cCcCcCcCc"]];
const CAN = [[".....KKK...", "....K...K..", "..KKKKKKK..", "M.KKKKKKK.K", ".MKKjKKKKKK", "..MKKKKKK..", "...KKKKKK.."]];
const POT_EMPTY = [[".mmmmm.", ".NNNNN.", "..mmm..", "..mmm.."]];
const POT = [[".h...j.", "hjh.jhh", ".h.i.h.", "...i...", "...i...", ".mmmmm.", ".NNNNN.", "..mmm..", "..mmm.."]];
const SPROUT = [[".h...j.", "hjh.jhh", ".h.i.h.", "...i...", "..EiE..", ".EEEEE."]];
const trayArt = (n) => {
  const g = grid(20, 13), [, H] = pen(g);
  H(0, 19, 10, "W"); H(0, 19, 11, "W"); H(1, 18, 12, "a");
  let rows = out(g);
  for (let i = 0; i < n; i++) rows = stamp(rows, POT[0], 1 + i * Math.min(6, 12 / Math.max(1, n - 1)), 1);
  return rows;
};
const TROWEL = [["..aa....", "..aaMMM.", "....MMMP", ".....MP."]];
const PAPER = [["nnnnnnn", "nnnnnnn", "nnnnnnn", "nnnnnnn", "nnnnnnn", "nnnnnnn", "nnnnnnn", "nnnnnnn", "zzzzzzz"]];
const PAPER_OUT = [["..nnnnnnn", ".nnnnnnn.", ".nnnnnnn.", "nnnnnnn..", "nnnnnnn..", "nnnnnnn..", "zzzzzzz.."]];
// The bird draws its own outline, so that the straw across its beak stays thin.
const BIRD = (() => {
  const base = (wing, straw) => {
    const g = grid(15, 13), [p0, h0] = pen(g), P = (x, y, c) => p0(x + 1, y + 4, c), H = (x0, x1, y, c) => h0(x0 + 1, x1 + 1, y + 4, c);
    H(3, 6, 2, "I"); H(2, 7, 3, "I"); H(2, 7, 4, "I"); H(3, 6, 5, "I"); H(6, 7, 3, "A"); H(5, 7, 4, "A"); P(5, 5, "A");
    H(5, 7, 0, "I"); H(5, 8, 1, "I"); P(7, 1, "k"); H(9, 11, 1, "t"); P(0, 2, "f"); H(0, 1, 3, "f");
    if (wing) { H(2, 4, 1, "f"); H(1, 3, 0, "f"); H(3, 5, 2, "f"); } else { H(3, 5, 4, "f"); H(4, 5, 3, "f"); P(4, 6, "a"); P(6, 6, "a"); }
    const at = (x, y) => (g[y] && g[y][x]) || ".", ink = [];
    for (let y = 0; y < g.length; y++) for (let x = 0; x < 15; x++) if (at(x, y) === "." && [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some((c) => c !== ".")) ink.push([x, y]);
    for (const [x, y] of ink) g[y][x] = "o";
    if (straw) for (const [x, y] of [[11, -1], [11, 0], [10, 1], [9, 2], [9, 3]]) P(x, y, "w");
    return out(g);
  };
  return [base(false), base(true), base(false, true), base(true, true)];
})();
// A forked branch at the crown's edge, and the straw laid across it.
const FORK = [["......W.....WW", "......Wa....Wa", ".......Wa..Wa.", "........WWWa..", ".....WWWWaa...", "WWWWWaaaa....."]];
const STRAW = [["..........", "wwwwwwwwww"]];
// Twigs the bird perches on, growing out to the right: flat on top, a leaf
// under the tip.
const TWIG = [["WWWWWWWWWWWWW", "WWWWWaaaaaaa.", "aaaa.....hh..", "..........ih."]];
const TWIG_SHORT = [["WWWWWWWWW", "WWWaaaaa.", "aa...hh..", "......ih."]];
// Where they are: l the twig's left end and feet where the bird stands (px
// from the hole), h its top above the ground. In a storm both sit close at
// the stem, inside the crown. FORK_AT: the fork's outer prong.
const TWIGS = {
  calm: { a: { l: 12, h: 30, feet: 28 }, b: { l: -38, h: 16, feet: -28, flip: true } },
  storm: { a: { l: -20, h: 14, feet: -13, flip: true }, b: { l: 2, h: 6, feet: 14 } },
};
const FORK_AT = { h: 18, feet: 27 };
const BREATH = [[".DDD.", "DnnnD", ".DDD."]];
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."]];
const DROP = [[".H.", "HHH", "HUH", ".U."]];
const TICK = [["y...y", ".y.y.", ".....", "yy.yy"]];
const STAKE = [["WWa", "WWa", "WWa", "WWa", "WWa", "WWa", "WWa", ".Wa", ".a."]];
// a short soft loop of cloth, round the stem and the stake
const BAND = [["Cc...cC", ".CCCCC."]];
const DOOR = (open) => {
  const g = grid(18, 28), [P, H] = pen(g);
  for (let y = 0; y <= 25; y++) { H(1, 16, y, "n"); if (y > 1) H(3, 14, y, open ? "E" : "B"); }
  if (!open) { for (let y = 5; y <= 10; y++) H(6, 11, y, "H"); P(12, 15, "y"); P(12, 16, "y"); }
  else for (let y = 2; y <= 25; y++) H(3, 6, y, "B");
  H(0, 17, 26, "P"); H(0, 17, 27, "z");
  return out(g);
};
const wallArt = (pale) => {
  const g = grid(46, 24), [P, H] = pen(g), brick = pale ? "z" : "B", joint = pale ? "x" : "C";
  H(0, 45, 0, "P"); H(0, 45, 1, "z");
  for (let y = 2; y < 24; y++) { H(0, 45, y, brick); if (y % 4 === 1) H(0, 45, y, joint); else for (let x = (y >> 2) % 2 ? 3 : 8; x < 46; x += 10) P(x, y, joint); }
  for (let y = 6; y <= 17; y++) H(27, 39, y, "n");
  for (let y = 7; y <= 16; y++) { H(28, 32, y, pale ? "x" : "H"); H(34, 38, y, pale ? "x" : "H"); }
  return out(g);
};

const ART = {};
for (const who of Object.keys(PEOPLE)) {
  for (const [k, v] of Object.entries(VARIANTS)) {
    let made = null;
    ART[`${who}${k}`] = { get frames() { return made || (made = sheetOf(who, v)); }, pal: AD_PAL };
    ART[`${who}${k}Snow`] = { get frames() { return snowTop(ART[`${who}${k}`].frames, { rel: true, maxRow: 2 }); }, ring: false, pal: AD_PAL };
  }
}
Object.assign(ART, {
  lie: { frames: [lying({})], pal: AD_PAL },
  lieRain: { frames: [lying({ hood: true })], pal: AD_PAL },
  tree: { frames: treeSheet({}), pal: AD_PAL },
  treeWind: { frames: treeSheet({ wind: true }), pal: AD_PAL },
  treeLift: { frames: treeSheet({ lift: true }), pal: AD_PAL },
  ball: { frames: treeSheet({ ball: true }), pal: AD_PAL },
  ballWind: { frames: treeSheet({ ball: true, wind: true }), pal: AD_PAL },
  ballBare: { frames: treeSheet({ ball: "bare" }), pal: AD_PAL },
  ballBareWind: { frames: treeSheet({ ball: "bare", wind: true }), pal: AD_PAL },
  cap: { frames: capSheet(false), ring: false, pal: AD_PAL },
  ballCap: { frames: capSheet(true), ring: false, pal: AD_PAL },
  capWind: { frames: capSheet(false, true), ring: false, pal: AD_PAL },
  ballCapWind: { frames: capSheet(true, true), ring: false, pal: AD_PAL },
  fork: { frames: FORK, ring: false, pal: AD_PAL },
  potEmpty: { frames: POT_EMPTY, pal: AD_PAL },
  twig: { frames: TWIG, ring: false, pal: AD_PAL },
  twigShort: { frames: TWIG_SHORT, ring: false, pal: AD_PAL },
  spade: { frames: [SPADE], pal: AD_PAL },
  hole: { frames: [1, 2, 3].map((n) => holeArt(n, false)), ring: false, pal: AD_PAL },
  holeWet: { frames: [1, 2, 3].map((n) => holeArt(n, true)), ring: false, pal: AD_PAL },
  heap1: { frames: [HEAP[0]], pal: AD_PAL },
  heap2: { frames: [HEAP[1]], pal: AD_PAL },
  heap3: { frames: [HEAP[2]], pal: AD_PAL },
  leaf: { frames: LEAF, pal: AD_PAL },
  stone: { frames: STONE, pal: AD_PAL },
  cloth: { frames: CLOTH, pal: AD_PAL },
  can: { frames: CAN, pal: AD_PAL },
  pot: { frames: POT, pal: AD_PAL },
  sprout: { frames: SPROUT, pal: AD_PAL },
  tray0: { frames: [trayArt(0)], ring: false, pal: AD_PAL },
  tray1: { frames: [trayArt(1)], ring: false, pal: AD_PAL },
  tray2: { frames: [trayArt(2)], ring: false, pal: AD_PAL },
  tray3: { frames: [trayArt(3)], ring: false, pal: AD_PAL },
  tray4: { frames: [trayArt(4)], ring: false, pal: AD_PAL },
  trowel: { frames: TROWEL, pal: AD_PAL },
  paper: { frames: PAPER, pal: AD_PAL },
  paperOut: { frames: PAPER_OUT, pal: AD_PAL },
  bird: { frames: BIRD, ring: false, pal: AD_PAL },
  straw: { frames: STRAW, ring: false, pal: AD_PAL },
  breath: { frames: BREATH, ring: false, pal: AD_PAL },
  note: { frames: NOTE, pal: AD_PAL },
  drop: { frames: DROP, pal: AD_PAL },
  tick: { frames: TICK, ring: false, pal: AD_PAL },
  stake: { frames: STAKE, pal: AD_PAL },
  band: { frames: BAND, ring: false, pal: AD_PAL },
  door: { frames: [DOOR(false), DOOR(true)], pal: AD_PAL },
  wall: { frames: [wallArt(false), wallArt(true)], pal: AD_PAL },
});
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The sequences of a window, in turn.
function sceneOf(ctx) {
  if (smallHours(ctx) || ctx.phase === "dawn") return ["wait"];
  if (ctx.phase === "morning") return ["carry", "plant"];
  if (ctx.phase === "afternoon") return ["read", "seedlings"];
  return ctx.phase === "dusk" ? ["home"] : ["nest"];
}
function plan(ctx, step = 0, seen = {}) {
  const list = sceneOf(ctx), scene = list[step % list.length], w = windOf(ctx);
  const rain = ctx.family === "rain" || ctx.family === "storm", storm = ctx.family === "storm";
  return {
    scene, rain, storm, wind: w >= 2 && !storm ? 1 : storm ? 1 : 0, snow: ctx.family === "snow", freeze: ctx.band === "freezing",
    fog: ctx.family === "fog", hot: (ctx.band === "hot" || ctx.temperature >= 25) && !rain,
    planted: !["wait", "carry", "plant"].includes(scene), again: scene === "seedlings" && !!seen.given,
  };
}
// How far the places spread (1 at full), and whether all three children come.
const stageOf = (width) => ({ s: Math.min(1, (width / 2 - 16) / 136), all: width >= 260 });

// ---- the yard: a decoration on the card
const YARD = { id: "ad-yard" };
const fresh = () => ({ grass: true, snow: false, wet: false, hole: 0, heap: 0, spade: null, tree: null, rot: 0, stake: false, leaves: 0, stone: null, can: null, door: null, sprout: null, straw: 0, holeAt: null, cloth: null, wall: false, pale: false, lean: null, twigs: null, stakeAt: 0, fork: false, emptyPot: null });
function drawYard(box) {
  const S = sprites(), d = box.data, c = box.card, mid = Math.round(c.left + c.width / 2 - box.x), base = box.h - 2;
  const at = (sp, x, o = {}) => frameHtml(sp, o.f || 0, mid + x - sp.w / 2, base - sp.h + (o.dy || 0), o);
  const gw = Math.round((Math.min(c.width - 12, 290) * Math.max(0, 1)) / 2);
  let h = "";
  if (d.wall) h += at(S.wall, d.wall === true ? -34 : d.wall, { f: d.pale ? 1 : 0, dy: 2 });
  if (d.door != null) h += at(S.door, d.door, { f: d.open ? 1 : 0, dy: 2, attrs: 'data-ad="door"' });
  if (d.grass) {
    const rows = grassArt(gw, d.snow), w = gw * 2;
    h += `<svg data-ad="grass" data-snow="${d.snow ? 1 : 0}" width="${w}" height="8" shape-rendering="crispEdges" style="position:absolute;left:${mid - gw}px;top:${base - 4}px">${rows.map((r, y) => [...r].map((ch, x) => (ch && ch !== "." ? `<rect x="${x * 2}" y="${y * 2}" width="2" height="2" fill="${AD_PAL[ch]}"/>` : "")).join("")).join("")}</svg>`;
  }
  if (d.hole) h += at((d.wet ? S.holeWet : S.hole), d.holeAt || 0, { f: d.hole - 1, dy: 4, attrs: `data-ad="hole" data-v="${d.hole}" data-wet="${d.wet ? 1 : 0}"` });
  if (d.heap) h += at(S[`heap${d.heap}`], d.heapAt || 34, { dy: 2, attrs: `data-ad="heap" data-v="${d.heap}"` });
  if (d.spade != null) h += at(S.spade, d.spade, { dy: 1, attrs: 'data-ad="spade"', style: d.lean ? `transform-origin:50% 100%;transform:rotate(${d.lean}deg);` : "" });
  if (d.tree) {
    const t = d.tree, sheet = t.ball === "bare" ? (d.windy ? S.ballBareWind : S.ballBare) : t.ball ? (d.windy ? S.ballWind : S.ball) : d.lift ? S.treeLift : d.windy ? S.treeWind : S.tree, f = FACES.indexOf(t.face);
    let inner = frameHtml(sheet, f, 0, 0);
    if (d.cap) inner += frameHtml(t.ball ? (d.windy ? S.ballCapWind : S.ballCap) : d.windy ? S.capWind : S.cap, f, -2, -2, { attrs: 'data-ad="cap"' });
    h += `<div data-ad="tree" data-face="${t.face}" data-ball="${t.ball ? 1 : 0}" data-lift="${d.lift ? 1 : 0}" data-rot="${d.rot}" style="position:absolute;left:${Math.round(mid + t.x - sheet.w / 2)}px;top:${base - sheet.h + 2}px;width:${sheet.w}px;height:${sheet.h}px;transform-origin:50% 100%;transform:rotate(${d.rot}deg)">${inner}</div>`;
  }
  if (d.twigs) for (const [k, t] of Object.entries(TWIGS[d.twigs])) {
    const sp = d.twigs === "storm" ? S.twigShort : S.twig;
    h += frameHtml(sp, 0, mid + t.l, base - t.h, { flip: t.flip, attrs: `data-ad="twig-${k}"` });
  }
  if (d.stake) h += at(S.stake, d.stake === "wait" ? d.stakeAt : -9, { dy: 3, attrs: 'data-ad="stake"' });
  if (d.stake === "tied") h += at(S.band, -3, { dy: -4, attrs: 'data-ad="band"' });
  if (d.fork) h += at(S.fork, 14, { dy: -6, attrs: 'data-ad="fork"' });
  if (d.emptyPot != null) h += at(S.potEmpty, d.emptyPot, { dy: 1, attrs: 'data-ad="emptypot"' });
  for (let i = 0; i < d.leaves; i++) h += at(S.leaf, [-12, 12, -1][i % 3], { dy: 3, attrs: 'data-ad="leaf"' });
  if (d.stone != null) h += at(S.stone, d.stone, { dy: 1, attrs: 'data-ad="stone"' });
  if (d.cloth != null) h += at(S.cloth, d.cloth, { dy: 1, attrs: 'data-ad="cloth"' });
  if (d.can != null) h += at(S.can, d.can, { dy: 1, attrs: 'data-ad="can"' });
  if (d.sprout != null) h += at(S.sprout, d.sprout, { dy: 1, attrs: 'data-ad="sprout"' });
  for (let i = 0; i < d.straw; i++) h += at(S.straw, 20 - i * 2, { dy: -13 + i * 4, attrs: 'data-ad="straw"' });
  box.el.innerHTML = h;
  box.data.mid = mid;
}
function yardOf(run) {
  const st = run.ad || (run.ad = { turn: 0, el: null });
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 66 && c.width >= 200);
  let card = cards.find((c) => c.el === st.el);
  if (!card) {
    let pool = blankFirst(upperCards(cards, 260, 0.92), { w: 240, up: 60 });
    if (!pool.length) pool = blankFirst(upperCards(cards, 200, 0.92), { w: 180, up: 60 });
    card = pool[0] || cards[0];
    if (!card) return null;
    st.el = card.el;
  }
  if (!st.d || st.d.dead) {
    st.d = run.decorate({ id: YARD.id, zone: "top", h: 62, inset: 0, sink: 2, data: fresh(), pick: (cs) => cs.filter((c) => c.el === st.el), draw: drawYard, grow: (box) => fadeIn(box, 500), leave: fadeOut });
  }
  return { d: st.d, card };
}

// ---- the scene's helpers
const put = (X, o) => { if (X.C.halted || X.run.dead) return; Object.assign(X.d.data, o); DECOR.redraw(X.d); };
const node = (X, k) => boxesOf(X.d).map((b) => b.el.querySelector(`[data-ad="${k}"]`)).find(Boolean);
const face = (X, f) => put(X, { tree: X.d.data.tree && { ...X.d.data.tree, face: f } });
const idle = (X, f) => face(X, X.P.rain ? "rain" : f);
// The tree turns about its foot to deg over ms.
async function turnTree(X, deg, ms = 500) {
  const from = X.d.data.rot;
  put(X, { rot: deg });
  const el = node(X, "tree");
  if (el) return X.C.move(el, [{ transform: `rotate(${from}deg)` }, { transform: `rotate(${deg}deg)` }], ms, "ease-in-out");
  return X.C.wait(ms);
}
const variant = (P, dir) => (P.rain ? (P.wind ? (dir > 0 ? "rainF" : "rainB") : "rain") : P.wind ? (dir > 0 ? "windF" : "windB") : P.hot ? "hot" : "");
// A person: a = an actor; X.pose(a, name, dir) keeps the wind to one side.
function person(X, who, speed) {
  const { C, S, run, P, look } = X;
  const o = PEOPLE[who], h = (heightOf(o) + 2) * 2;
  const a = C.actor(S[`${who}${variant(P, 1)}`], who, { speed: speed || X.speed, cycle: 520, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null });
    if (P.snow) run.wear(el, S[`${who}${variant(P, 1)}Snow`], null, null, "snowcap");
  } });
  a.who = who;
  a.el.style.opacity = "0";
  if (P.freeze) follow(run, a.el, breather(run, [a.w / 2 - 14, h - (o.L + o.T + 2) * 2], { every: 1500, fx: (r, x, y) => rise(r, r.stage, S.breath, x + a.d * 5, y + 4, { up: 10, ms: 900, dx: a.d * 8, clear: true }) }), 150);
  return a;
}
// The sheet that keeps the wind blowing screen-right whichever way a looks.
function face2(X, a, dir) {
  if (!X.P.wind) return;
  const name = `${a.who}${variant(X.P, dir)}`;
  X.C.swap(a, X.S[name]);
  const snow = a.el.querySelector('[data-look="snowcap"]');
  if (snow && X.S[`${name}Snow`]) snow.src = X.S[`${name}Snow`].url;
}
const pose = (X, a, name, dir = a.d) => { face2(X, a, dir); X.C.pose(a, FI[name], dir); };
const cycle = (X, a, n0, n1, ms, dir = a.d) => { face2(X, a, dir); X.C.cycle(a, FI[n0], 2, ms, dir); };
// Where a's hand is in a pose, in its own box (px; near 0, far 1).
const hand = (a, name, i = 0) => { const [x, y] = HANDS[a.who][FI[name]][i]; return [(x + 1) * 2, (y + 1) * 2]; };
// Pin a thing with its middle at the hand of pose name (dx, dy px off it).
function give(X, a, key, look, name, dx = 0, dy = 0, i = 0) {
  if (X.C.halted || X.run.dead) return null;
  const sp = X.S[key], [x, y] = hand(a, name, i);
  return wearFrame(a.el, sp, x + dx - sp.w / 2, y + dy - sp.h / 2, look);
}
const unpin = (a, look) => { const w = a.el.querySelector(`[data-look="${look}"]`); if (w) w.remove(); };
const gripOn = (node, x, y, who) => node.insertAdjacentHTML("beforeend", `<div data-look="grip" style="position:absolute;left:${x - 2}px;top:${y - 2}px;width:5px;height:4px;background:${AD_PAL[PEOPLE[who].skin === "T" ? "T" : "s"]};box-shadow:0 0 0 1px #3a2a2a"></div>`);
const handsOver = (X, a, name) => { for (const i of [0, 1]) gripOn(a.el.fl, ...hand(a, name, i), a.who); };
// For a thing that changes places in one frame: taken off or put on with no fade.
const cut = (a, ...looks) => looks.forEach((k) => a.el.querySelectorAll(`[data-look="${k}"]`).forEach((e) => Element.prototype.remove.call(e)));
const solid = (node) => { if (node) node.getAnimations().forEach((w) => w.cancel()); return node; };
// How far a's near hand reaches ahead of its middle, and how high it is (px).
const reach = (a, name) => hand(a, name)[0] - a.w / 2;
const above = (a, name) => a.h - 2 - hand(a, name)[1];

// The tree in his arms: its picture, its cap and his hands on it.
const IN_ARMS = '[data-look="tree"], [data-look="treecap"], [data-look="grip"]';
function holdTree(X, t, ball, face) {
  const windy = X.P.wind ? "Wind" : "", f = FACES.indexOf(face);
  const pin = (key, look) => { const w = solid(give(X, t, key, look, "fwd", 10, -8)); if (w) setFrame(w, X.S[key], f); };
  pin(`${ball === "bare" ? "ballBare" : "ball"}${windy}`, "tree");
  if (X.P.snow) pin(`ballCap${windy}`, "treecap");
  handsOver(X, t, "fwd");
}
// From the carried picture to where the tree stands at tx (px from the hole),
// standing on the grass: → { x (the carried tree's own place), dx, dy }.
function toGround(X, t, tx) {
  const w = t.el.querySelector('[data-look="tree"]'), box = boxesOf(X.d)[0];
  if (!w || !box) return null;
  const r = w.getBoundingClientRect(), b = box.el.getBoundingClientRect(), mid = b.left + X.d.data.mid, cx = r.left + r.width / 2;
  return { x: Math.round(cx - mid), dx: tx == null ? 0 : Math.round(mid + tx - cx), dy: Math.round(b.bottom - 21 - (r.top + r.height / 2)) };
}
const shift = (X, t, from, to, ms) => all([...t.el.querySelectorAll(IN_ARMS)].map((e) => X.C.move(e, [{ transform: `translate(${from[0]}px,${from[1]}px)` }, { transform: `translate(${to[0]}px,${to[1]}px)` }], ms, "ease-in-out")));
// Up into his arms: in one frame the standing tree becomes the carried one at
// the same place, and rises with his hands.
async function liftTree(X, t, face) {
  const tree = X.d.data.tree;
  if (X.C.halted || X.run.dead || !tree) throw STOP;
  holdTree(X, t, tree.ball, face);
  const g = toGround(X, t, tree.x);
  put(X, { tree: null, cap: false });
  pose(X, t, "fwd", 1);
  if (g) await $(shift(X, t, [g.dx, g.dy], [0, 0], 350));
  return true;
}
// And down: lowered to the grass, then the standing tree in its place, again
// in one frame: one tree at every moment.
async function setTree(X, t, ball, face) {
  const g = toGround(X, t);
  if (g) await $(shift(X, t, [0, 0], [0, g.dy], 450));
  if (X.C.halted || X.run.dead) throw STOP;
  put(X, { tree: { x: g ? g.x : Math.round(t.x - X.x(0)) + 24, ball, face }, rot: 0, cap: X.P.snow });
  cut(t, "tree", "treecap", "grip");
  return true;
}
// Fade a figure in standing at x, and walk it to x1 (walk frames: a.carry).
async function enter(X, a, from, to, delay = 0, carry = null) {
  const { C, L, y } = X, d = to >= from ? 1 : -1;
  if (delay) await $(C.wait(delay));
  C.place(a, from, y, d);
  pose(X, a, carry === "p0" ? "chest" : carry ? "fwd" : "stand", d);
  await $(C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 450));
  a.still = null;
  a.carry = carry == null ? undefined : FI[carry];
  face2(X, a, d);
  if (Math.abs(to - from) > 1) await $(C.walk(a, L, to));
  pose(X, a, carry === "p0" ? "chest" : "stand", d);
  return true;
}
async function walk(X, a, x, carry = null, speed = null) {
  const d = x >= a.x ? 1 : -1, was = a.speed;
  if (speed) a.speed = speed;
  face2(X, a, d);
  a.carry = carry == null ? undefined : FI[carry];
  a.d = d;
  await $(X.C.walk(a, X.L, x));
  a.speed = was;
  return true;
}
// Walk to the end x of the card and fade out there.
async function goOff(X, a, x, delay = 0, carry = null) {
  if (delay) await $(X.C.wait(delay));
  await walk(X, a, x, carry);
  if (carry === "p0") pose(X, a, "chest"); // both hands stay on the pot
  await $(X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 400));
  return true;
}
const all = (list) => Promise.all(list.map((p) => p.then((r) => r, (e) => { if (e !== STOP) throw e; return false; }))).then((r) => { if (r.some((v) => v === false)) throw STOP; return true; });
const thing = (X, key, x, y, name) => { const a = X.C.actor(X.S[key], name || key); X.C.place(a, x, y, 1); return a; };
// A note or a tick that rises.
const mark = (X, key, x, y, o) => { if (!X.C.halted && !X.run.dead) rise(X.run, X.run.stage, X.S[key], x, y, { clear: true, ...o }); };

// ---- the scenes
async function wait(X) {
  const { C, S, P, run, y, x } = X;
  put(X, { ...fresh(), snow: P.snow, windy: P.wind > 0, wall: true, pale: P.fog, spade: -30, lean: 14, cap: P.snow, tree: { x: 14, ball: true, face: P.rain ? "rain" : "idle" }, sprout: null });
  await $(C.wait(1500));
  idle(X, "look");
  await $(C.wait(2200));
  idle(X, "away");
  await $(C.wait(2200));
  idle(X, "side");
  await $(C.wait(2000));
  if (P.fog) { for (let i = 0; i < 3; i++) { mark(X, "note", x(-60 - i * 4), y - 20, { up: 24 }); await $(C.wait(700)); } }
  const bird = C.actor(S.bird, "bird"), top = y - 40;
  C.place(bird, x(-84), y, 1);
  bird.el.style.opacity = "0";
  await $(C.move(bird.el, [{ opacity: 0 }, { opacity: 1 }], 350));
  C.pose(bird, 0, 1);
  await $(C.wait(400));
  await $(C.jump(bird, x(-66), y, 10, 1, 350));
  C.pose(bird, 0, 1);
  await $(C.wait(300));
  await $(C.jump(bird, x(-19), top, 22, 1, 600));
  C.pose(bird, 0, 1);
  idle(X, "look");
  await $(C.wait(3400));
  idle(X, "idle");
  await $(C.wait(1200));
  C.pose(bird, 1, -1);
  await $(C.move(bird.el, [{ ...C.at(bird, x(-19), top), opacity: 1 }, { ...C.at(bird, x(-90), top - 4), opacity: 0 }], 900));
  return true;
}

async function carry(X) {
  const { C, P, y, x, s, all3 } = X;
  put(X, { ...fresh(), snow: P.snow, windy: P.wind > 0, stone: 18 * s });
  const t = person(X, "teacher"), b = person(X, "boy"), sm = person(X, "small"), bw = all3 ? person(X, "bow") : null;
  const left = X.card.l + 16, right = X.card.r - 16, speed = X.speed, gap = (px) => (px / speed) * 1000;
  const teacherAt = x(-102 * s - 24);
  holdTree(X, t, true, P.rain ? "rain" : "down");
  // the girls go ahead and clear the way, then the boy with his two fingers, then the teacher
  const front = [sm, bw].filter(Boolean).reverse();
  const jobs = [];
  let wait0 = 0;
  const offs = { teacher: 0, boy: 54, small: 92, bow: 126 };
  for (const a of [...front, b, t]) {
    const off = offs[a.who] * (a.who === "boy" ? 1 : Math.max(0.8, s));
    const to = teacherAt + off;
    jobs.push(enter(X, a, left, to, wait0, a === t ? "c0" : a === b ? "t0" : null));
    wait0 += gap(42 + (a === b ? 12 : 0));
  }
  await all(jobs);
  pose(X, t, "fwd", 1); pose(X, b, "t0", 1);
  await $(C.wait(1600));
  // a stone on the way: one girl takes it aside
  const g = bw || sm;
  await walk(X, g, x(18 * s) - 10);
  pose(X, g, "low", 1);
  await $(C.wait(500));
  put(X, { stone: null });
  give(X, g, "stone", "stone", "low", 2, 0);
  await $(C.wait(600));
  pose(X, g, "fwd", 1);
  unpin(g, "stone");
  give(X, g, "stone", "stone", "fwd", 2, 0);
  await walk(X, g, x(66 * s), "c0", 30);
  pose(X, g, "low", 1);
  unpin(g, "stone");
  give(X, g, "stone", "stone", "low", 2, 0);
  await $(C.wait(500));
  unpin(g, "stone");
  put(X, { stone: g.x - x(0) + 14 });
  X.D.st.stone = g.x - x(0) + 14;
  pose(X, g, "stand", -1);
  await $(C.wait(700));
  // on to the planting place: the tree is set down there
  pose(X, t, "low", 1);
  await $(setTree(X, t, true, P.rain ? "rain" : "look"));
  await $(C.wait(900));
  idle(X, "smileR");
  await $(C.wait(500));
  const list = [bw, sm, b, t].filter(Boolean);
  await all(list.map((a, i) => goOff(X, a, right, i * gap(34))));
  return true;
}

async function plant(X) {
  const { C, S, P, run, y, x, s, all3 } = X;
  const gap = (px) => (px / X.speed) * 1000, left = X.card.l + 16, right = X.card.r - 16;
  const spot = -102 * s;
  put(X, { ...fresh(), snow: P.snow, windy: P.wind > 0, tree: { x: spot, ball: true, face: P.rain ? "rain" : "idle" }, cap: P.snow, stone: X.D.st.stone == null ? null : X.D.st.stone, stake: P.storm ? "wait" : null, stakeAt: -138 * s });
  // in the snow the boy digs after the smallest, and so stands next to the tree, whose cap he brushes off
  const swap = P.snow && !P.wind;
  const names = all3 ? ["bow", ...(swap ? ["small", "boy"] : ["boy", "small"])] : swap ? ["boy", "small"] : ["small", "boy"];
  const t = person(X, "teacher"), kids = names.map((n) => person(X, n)), [k1, k2, k3] = kids;
  const PERCH = 11, sx = (d) => x(0) - d * PERCH; // a digger's place: facing d, the spade in the hole
  const spade = thing(X, "spade", x(-60 * s), y, "spade");
  spade.el.style.opacity = "0";
  // the one who digs first brings the spade
  const first = k3 ? k1 : k2;
  give(X, first, "spade", "spade", "fwd", 2, -14);
  handsOver(X, first, "fwd");
  // in: the children from the right to their queue, the farthest first; the teacher from the left
  const places = (all3 ? [-22, -50 * s, -76 * s] : [-52 * s, -22]).map(x);
  const order = places.map((to, i) => [to, i]).sort((p, q) => p[0] - q[0]);
  await all([
    ...order.map(([to, i], n) => enter(X, kids[i], right, to, n * gap(46), kids[i] === first ? "c0" : null)),
    enter(X, t, left, x(-132 * s), 0),
  ]);
  const rock = (a, n = 3) => { let p = Promise.resolve(true); for (let i = 0; i < n; i++) p = p.then(async (ok) => { if (!ok || C.halted || run.dead) return false; for (const e of [spade.el.sq, a.el.sq]) { e.style.transformOrigin = "50% 100%"; run.fx(e, [{ transform: "rotate(0deg)" }, { transform: "rotate(9deg)" }, { transform: "rotate(-9deg)" }, { transform: "rotate(0deg)" }], { duration: 560 }); } return C.wait(580); }); return p; };
  let heap = 0;
  const dig = async (a, d, first) => {
    // she stands the spade upright before her, then on it with both feet, and rocks it in
    if (first) {
      // she carried it in: to the spot, and down with it
      await walk(X, a, sx(d) - d * 2, "c0", 40);
      pose(X, a, "hold", d);
      unpin(a, "spade");
      cut(a, "grip");
    } else {
      pose(X, a, "hold", d);
      C.place(a, sx(d) - d * 2, y, d);
    }
    C.place(spade, x(0), y - 2, 1);
    spade.el.style.opacity = "1";
    await $(C.wait(first ? 900 : 500));
    await $(C.jump(a, x(0) - d * 14, y - 14, 14, FI.perch, 380));
    pose(X, a, "perch", d);
    await $(C.wait(700));
    if (first && P.freeze) for (let i = 0; i < 2; i++) { mark(X, "tick", x(0), y - 6, { up: 12, ms: 700, dx: 0 }); await $(C.move(spade.el, [C.at(spade, x(0), y - 2), C.at(spade, x(0), y - 6), C.at(spade, x(0), y - 2)], 420)); await $(C.wait(300)); }
    await $(rock(a));
    await all([C.move(spade.el, [C.at(spade, x(0), y - 2), C.at(spade, x(0), y + 6)], 500), C.move(a.el, [C.at(a, x(0) - d * 14, y - 14), C.at(a, x(0) - d * 14, y - 6)], 500)]);
    a.y = y - 6;
    heap += 1;
    put(X, { hole: heap, heap, wet: P.rain });
    C.toss(S.heap1, 0, { x: x(0), y: y - 2 }, { x: x(34), y: y - 2 }, 22, 520);
    await $(C.wait(700));
    await $(C.jump(a, sx(d) - d * 2, y, 10, FI.hold, 320));
    await all([C.move(spade.el, [C.at(spade, x(0), y + 6), C.at(spade, x(0), y - 2)], 300)]);
    pose(X, a, "hold", d);
    return true;
  };
  if (k3) await dig(k1, 1, true);
  // she goes round to the far side, both holding it for a moment
  const right1 = all3 ? 112 * s : 100 * s;
  const handover = async (from, to, toX) => {
    await walk(X, from, sx(-1));
    pose(X, from, "hold", -1);
    await walk(X, to, sx(1) - 2);
    pose(X, to, "hold", 1);
    await $(C.wait(900));
    await walk(X, from, toX);
    pose(X, from, "stand", -1);
    return true;
  };
  if (k3) {
    await handover(k1, k2, x(right1));
    await dig(k2, 1);
    await handover(k2, k3, x(80 * s));
    await dig(k3, 1);
  } else {
    // only two of them: the boy first, then on to his place; then the smallest
    await dig(k2, 1, true);
    await walk(X, k2, x(86 * s));
    pose(X, k2, "stand", -1);
    await walk(X, k1, sx(1) - 2);
    await dig(k1, 1);
  }
  // the spade into the heap
  const last = k3 || k1;
  if (k3) {
    pose(X, k3, "hold", 1);
    await all([walk(X, k3, x(36) - PERCH + 2, "c0", 40), C.move(spade.el, [C.at(spade, x(0), y - 2), C.at(spade, x(36), y)], 560)]);
  } else await $(C.move(spade.el, [C.at(spade, x(0), y - 2), C.at(spade, x(36), y)], 500));
  put(X, { spade: 36, hole: 3, heap: 3, wet: P.rain });
  spade.el.remove();
  await $(C.wait(300));
  const near = all3 ? k3 : k1, far = k2, bow = all3 ? k1 : null, small = swap ? far : near, boy = swap ? near : far;
  await walk(X, near, x(56 * s));
  pose(X, near, "stand", -1);
  await walk(X, far, x(86 * s));
  pose(X, far, "stand", -1);
  if (bow) pose(X, bow, "stand", -1);
  // the tree up in his arms, in its cloth, over to the hole
  const down = P.rain ? "rain" : "down";
  await walk(X, t, x(spot) - 24);
  pose(X, t, "low", 1);
  await $(C.wait(500));
  await $(liftTree(X, t, down));
  await walk(X, t, x(-58), "c0", 34);
  pose(X, t, "low", 1);
  await $(setTree(X, t, true, down));
  await $(C.wait(900));
  // beside the hole the cloth comes off, by hand: the earth stays under the tree
  give(X, t, "cloth", "cloth", "low", 8, 0);
  put(X, { tree: { ...X.d.data.tree, ball: "bare" } });
  await $(C.wait(1100));
  pose(X, t, "fwd", 1);
  unpin(t, "cloth");
  give(X, t, "cloth", "cloth", "fwd", 4, 0);
  await $(C.wait(600));
  pose(X, t, "low", 1);
  unpin(t, "cloth");
  put(X, { cloth: -74 });
  await $(C.wait(700));
  // and the tree, on its earth, into the hole
  await $(liftTree(X, t, down));
  await walk(X, t, x(-24), "c0", 24);
  pose(X, t, "low", 1);
  await $(setTree(X, t, "bare", down));
  await $(C.wait(600));
  const balled = node(X, "tree");
  if (balled) await $(C.move(balled, [{ transform: "translateY(0)", clipPath: "inset(-10px -10px 0 -10px)" }, { transform: "translateY(6px)", clipPath: "inset(-10px -10px 6px -10px)" }], 700, "ease-in"));
  put(X, { tree: { x: 0, ball: false, face: down }, rot: 0 });
  await $(turnTree(X, 16, 700));
  await walk(X, t, x(-52 * s - 6));
  pose(X, t, "stand", 1);
  // askew: she tilts her head as far as the tree does
  pose(X, small, "tilt", -1);
  idle(X, "idle");
  await $(C.wait(3200));
  if (P.storm) {
    // he fetches the stake, pushes it into the ground, and ties the tree to it
    await walk(X, t, x(X.d.data.stakeAt) + 20, null, 60);
    pose(X, t, "low", -1);
    await $(C.wait(400));
    put(X, { stake: null });
    give(X, t, "stake", "stake", "low", 0, 0);
    await $(C.wait(400));
    pose(X, t, "fwd", 1);
    unpin(t, "stake");
    give(X, t, "stake", "stake", "fwd", 2, -2);
    await walk(X, t, x(-30), "c0", 50);
    pose(X, t, "low", 1);
    await $(C.wait(300));
    unpin(t, "stake");
    put(X, { stake: "in" });
    const post = node(X, "stake");
    if (post) await $(C.move(post, [{ transform: "translateY(-10px)" }, { transform: "translateY(-4px)", offset: 0.35 }, { transform: "translateY(-7px)", offset: 0.55 }, { transform: "translateY(0)" }], 1000));
    await $(C.wait(300));
    give(X, t, "band", "band", "low", 6, 0);
    await $(C.wait(800));
    unpin(t, "band");
    put(X, { stake: "tied" });
    await $(C.wait(900));
  }
  // all push the earth back and tread it down
  const push = [[t, -24, 1], [near, 26, -1], [far, 58 * s, -1], ...(bow ? [[bow, 90 * s, -1]] : [])];
  await all(push.map(([a, to]) => walk(X, a, x(to), null, 40)));
  push.forEach(([a, , d]) => { cycle(X, a, "push0", "push1", 700, d); });
  if (P.wind) { pose(X, small, "hug", -1); C.place(small, x(25), y, -1); }
  await $(C.wait(1200));
  put(X, { heap: 2 });
  await $(C.wait(1000));
  put(X, { heap: 1, hole: 2 });
  await $(C.wait(1000));
  put(X, { heap: 0, hole: 0, spade: 36 }); // the spade stays where it was stuck in
  if (P.freeze) {
    let n = 0;
    for (const [a, , d] of push.slice(1)) { pose(X, a, "low", d); give(X, a, "leaf", "leaf", "low", 0, 0); await $(C.wait(600)); unpin(a, "leaf"); n += 1; put(X, { leaves: n }); }
  }
  push.forEach(([a, , d]) => { if (!(P.wind && a === small)) cycle(X, a, "stamp0", "stamp1", 520, d); });
  // the teacher turns the stem upright
  await $(C.wait(1500));
  pose(X, t, "fwd", 1);
  await $(turnTree(X, 0, 900));
  await $(C.wait(700));
  // they step back, hands open, ready to catch it
  const back = [[t, -52 * s - 6, 1], [near, P.wind ? 25 : 54 * s, -1], [far, 80 * s + 4, -1], ...(bow ? [[bow, 108 * s + 4, -1]] : [])];
  await all(back.map(([a, to]) => (P.wind && a === small ? C.wait(10) : walk(X, a, x(to), null, 40))));
  back.forEach(([a, , d]) => pose(X, a, P.wind && a === small ? "hug" : "open", d));
  face(X, "o");
  const give1 = P.storm ? 0.3 : 1;
  await $(turnTree(X, -13 * give1, 600));
  await $(turnTree(X, 11 * give1, 700));
  await $(turnTree(X, -6 * give1, 600));
  await $(turnTree(X, 0, 500));
  await $(C.wait(300));
  idle(X, "smile");
  await $(C.wait(700));
  back.forEach(([a, , d]) => { if (!(P.wind && a === small)) cycle(X, a, "clap0", "clap1", 420, d); });
  await $(C.wait(3000));
  if (swap) {
    pose(X, boy, "stand", -1);
    await walk(X, boy, x(30), null, 40);
    cycle(X, boy, "brush0", "brush1", 420, -1);
    await $(C.wait(900));
    put(X, { cap: false });
    if (!C.halted) puff(run, x(0), y - 30, { n: 8, spread: 26, colour: "#eef4fa" });
    await $(C.wait(700));
    await walk(X, boy, x(54 * s), null, 40);
    pose(X, boy, "stand", -1);
  } else if (P.snow) put(X, { cap: false });
  // off the ends of the card
  await all([goOff(X, t, left), goOff(X, near, right, gap(60)), goOff(X, far, right, gap(30)), ...(bow ? [goOff(X, bow, right, 0)] : [])]);
  return true;
}
// The yard as it stands from the afternoon on: the tree planted and glad.
const planted = (X, o = {}) => put(X, { ...fresh(), snow: X.P.snow, windy: X.P.wind > 0, tree: { x: 0, ball: false, face: X.P.rain ? "rain" : "smile" }, cap: X.P.snow, stake: X.P.storm ? "tied" : null, leaves: X.P.freeze ? 3 : 0, ...o });

async function read(X) {
  const { C, S, P, y, x, s, all3 } = X;
  const left = X.card.l + 16, right = X.card.r - 16, gap = (px) => (px / X.speed) * 1000;
  planted(X);
  const r = person(X, "reader"), bow = person(X, "bow"), sm = person(X, "small"), bo = all3 ? person(X, "boy") : null;
  const paper = (key, name, dx, dy) => { unpin(r, "paper"); give(X, r, key, "paper", name, dx, dy); handsOver(X, r, name); };
  const clear = () => r.el.querySelectorAll('[data-look="grip"]').forEach((e) => e.remove());
  const sheet = (key, name, dx, dy) => {
    clear(); paper(key, name, dx, dy);
    if (!P.wind) return;
    const [hx, hy] = hand(r, name, 1);
    r.el.fl.insertAdjacentHTML("beforeend", `<div data-look="grip" style="position:absolute;left:${hx + dx - 2}px;top:${hy + dy - S.paper.h / 2}px;width:5px;height:4px;background:${AD_PAL.s};box-shadow:0 0 0 1px #3a2a2a"></div>`);
  };
  sheet("paper", "fwd", 4, -6);
  const water = P.hot;
  if (water) give(X, bow, "can", "can", "fwd", 4, -2);
  const row = P.wind ? [[sm, 25], [bow, 52 * s + 8], ...(bo ? [[bo, 90 * s + 6]] : [])] : [[bow, 40 * s], [sm, 70 * s], ...(bo ? [[bo, 100 * s + 6]] : [])];
  await all([
    enter(X, r, left, x(-46 * s - 4), 0, "c0"),
    ...row.map(([a, to], i) => enter(X, a, right, x(to), i * gap(36), a === bow && water ? "c0" : null)),
  ]);
  row.forEach(([a]) => pose(X, a, a === sm && P.wind ? "hug" : "stand", -1));
  if (water) {
    pose(X, bow, "low", -1);
    unpin(bow, "can");
    put(X, { can: bow.x - x(0) - 14 });
    pose(X, bow, "stand", -1);
  }
  pose(X, r, "fwd", 1);
  idle(X, "smileL");
  if (!P.wind) { unpin(r, "paper"); clear(); cycle(X, r, "talk0", "talk1", 900, 1); give(X, r, "paper", "paper", "talk0", 4, -6, 1); }
  await $(C.wait(2600));
  // the tree leans over to see the paper too
  idle(X, "paper");
  await $(turnTree(X, -13, 1100));
  await $(C.wait(1800));
  if (water) {
    pose(X, r, "fwd", 1);
    await walk(X, bow, x(30), null, 40);
    put(X, { can: null });
    give(X, bow, "can", "can", "low", -6, 0);
    pose(X, bow, "low", -1);
    await $(C.wait(300));
    unpin(bow, "can");
    pose(X, bow, "raise", -1);
    give(X, bow, "can", "can", "raise", 0, 2);
    const w = bow.el.querySelector('[data-look="can"]');
    if (w) w.style.transform = "rotate(-28deg)";
    handsOver(X, bow, "raise");
    for (let i = 0; i < 6; i++) { C.toss(S.drop, 0, { x: x(17), y: y - 22 }, { x: x(4 + (i % 3) * 3), y: y - 12 }, 0, 420).catch(() => {}); if (i === 2) { put(X, { lift: true }); idle(X, "glad"); } await $(C.wait(450)); }
    unpin(bow, "can");
    bow.el.querySelectorAll('[data-look="grip"]').forEach((e) => e.remove());
    pose(X, bow, "low", -1);
    put(X, { can: bow.x - x(0) - 14 });
    await $(C.wait(300));
    await walk(X, bow, x(40 * s), null, 40);
    pose(X, bow, "stand", -1);
  }
  // she notices, and turns the sheet so that it can see
  pose(X, r, "fwd", 1);
  unpin(r, "paper");
  give(X, r, "paper", "paper", "fwd", 4, -6);
  handsOver(X, r, "fwd");
  await $(C.wait(1200));
  clear();
  unpin(r, "paper");
  pose(X, r, "show", 1);
  give(X, r, "paperOut", "paper", "show", 4, 0);
  handsOver(X, r, "show");
  idle(X, "paper");
  await $(C.wait(1600));
  idle(X, "smileL");
  await $(C.wait(2600));
  clear();
  unpin(r, "paper");
  pose(X, r, "fwd", 1);
  give(X, r, "paper", "paper", "fwd", 4, -6);
  handsOver(X, r, "fwd");
  await $(turnTree(X, 0, 700));
  if (water) { await walk(X, bow, x(40 * s), null, 40); put(X, { can: null }); give(X, bow, "can", "can", "fwd", -2, -2); }
  await all([goOff(X, r, left, 0, "c0"), ...row.slice().reverse().map(([a], i) => goOff(X, a, right, i * gap(34), a === bow && water ? "c0" : null))]);
  return true;
}

async function seedlings(X) {
  const { C, P, y, x, s, all3, D } = X;
  const left = X.card.l + 16, right = X.card.r - 16, gap = (px) => (px / X.speed) * 1000;
  planted(X);
  // on the tray: held in both hands, or (serving) on the far one alone
  const tray = (r, n, serving = false) => {
    const sp = X.S[`tray${n}`], name = serving ? "serve" : "fwd", [hx, hy] = hand(r, name, serving ? 1 : 0), cx = serving ? r.w / 2 : hx - 2;
    cut(r, "tray");
    const w = solid(wearFrame(r.el, sp, cx - sp.w / 2, hy - 8 - sp.h / 2, "tray"));
    for (const i of serving ? [1] : [0, 1]) { const [x1, y1] = hand(r, name, i); gripOn(w, x1 - (cx - sp.w / 2), y1 - (hy - 8 - sp.h / 2), "reader"); }
  };
  const pot = (a, name) => {
    cut(a, "pot", "grip");
    solid(give(X, a, "pot", "pot", name, 1, name === "offer" ? -8 : -6));
    handsOver(X, a, name); // her hands round it
  };
  if (X.P.again) {
    const kids = [person(X, "small"), person(X, "boy"), ...(all3 ? [person(X, "bow")] : [])], r = person(X, "reader");
    kids.forEach((a) => pot(a, "chest"));
    tray(r, 1);
    const at = [34, 70 * s + 4, 108 * s + 4];
    await all([...kids.map((a, i) => enter(X, a, right, x(at[i]), i * gap(36), "p0")), enter(X, r, left, x(-48 * s - 6), 0, "c0")]);
    pose(X, r, "fwd", 1);
    // they show each other what they have
    const [sm, bo, bw] = kids;
    pose(X, sm, "offer", 1); pot(sm, "offer");
    pose(X, bo, "offer", -1); pot(bo, "offer");
    if (bw) { pose(X, bw, "offer", -1); pot(bw, "offer"); }
    idle(X, "smileR");
    await $(C.wait(3000));
    pose(X, sm, "offer", -1); pot(sm, "offer");
    pose(X, bo, "chest", -1); pot(bo, "chest");
    await $(C.wait(2500));
    // one seedling is left on the tray: she keeps it
    pose(X, r, "fwd", 1);
    tray(r, 1);
    await $(C.wait(3000));
    pose(X, sm, "chest", -1); pot(sm, "chest");
    if (bw) { pose(X, bw, "chest", -1); pot(bw, "chest"); }
    await all([goOff(X, r, left, 0, "c0"), ...kids.slice().reverse().map((a, i) => goOff(X, a, right, i * gap(34), "p0"))]);
    return true;
  }
  const r = person(X, "reader"), sm = person(X, "small"), bo = all3 ? person(X, "boy") : null, bw = person(X, all3 ? "bow" : "boy");
  let n = bo ? 3 : 2;
  tray(r, n);
  // APART: from the reader to a child, so that both reach the same pot
  const APART = 42, half = X.card.width / 2, near = Math.min(82, half - APART - 6), rx = x(near);
  tray(r, n);
  await $(enter(X, r, right, rx, 0, "c0"));
  pose(X, r, "fwd", -1);
  await $(enter(X, sm, left, rx - APART, 0));
  pose(X, sm, "stand", 1);
  // one to each: she holds it out, the child takes hold, then she lets go
  const hand1 = async (a, d) => {
    pose(X, r, "serve", d);
    tray(r, n, true);
    await $(C.wait(400));
    n -= 1;
    tray(r, n, true);
    const sp = X.S.pot, [hx] = hand(r, "serve"), high = Math.round((above(r, "serve") + above(a, "offer")) / 2);
    const cx = hx + 4, cy = r.h - 2 - high;
    const held = solid(wearFrame(r.el, sp, cx - sp.w / 2, cy - sp.h / 2, "pot"));
    const holds = (who, x1, up) => gripOn(held, x1 - (cx - sp.w / 2), r.h - 2 - up - (cy - sp.h / 2), who);
    holds("reader", hx, above(r, "serve"));
    await $(C.move(held, [{ transform: "translateX(-10px)" }, { transform: "translateX(0)" }], 400));
    pose(X, a, "offer", -d);
    holds(a.who, r.w / 2 + APART - reach(a, "offer"), above(a, "offer"));
    await $(C.wait(1000));
    const mine = held.querySelector('[data-look="grip"]');
    if (mine) mine.remove(); // hers go: the child has it
    pose(X, r, "fwd", d);
    tray(r, n);
    await $(C.wait(500));
    // the same pot, now the child's, and drawn in to its chest
    const ax = a.w / 2 + APART - (cx - r.w / 2), ay = a.h - 2 - high;
    const took = solid(wearFrame(a.el, sp, ax - sp.w / 2, ay - sp.h / 2, "pot"));
    if (took) gripOn(took, a.w / 2 + reach(a, "offer") - (ax - sp.w / 2), a.h - 2 - above(a, "offer") - (ay - sp.h / 2), a.who);
    cut(r, "pot");
    await $(C.wait(300));
    pose(X, a, "chest", -d);
    pot(a, "chest");
    const now = a.el.querySelector('[data-look="pot"]'), [bx, by] = hand(a, "chest");
    if (now) await $(all([now, ...a.el.querySelectorAll('[data-look="grip"]')].map((e) => C.move(e, [{ transform: `translate(${Math.round(ax - bx - 1)}px,${Math.round(ay - by + 6)}px)` }, { transform: "translate(0,0)" }], 350))));
    diaryMark(D, "given");
    await $(C.wait(300));
    return true;
  };
  await hand1(sm, -1);
  if (bo) {
    await $(enter(X, bo, right, rx + APART, 0));
    pose(X, bo, "stand", -1);
    await hand1(bo, 1);
    await $(goOff(X, bo, right, 0, "p0"));
  }
  await $(enter(X, bw, right, rx + APART, 0));
  pose(X, bw, "stand", -1);
  await hand1(bw, 1);
  // she walks up to the tree, the pot in her hands
  await walk(X, sm, x(32), "p0", 30);
  // hers against her chest, then up to the new tree
  pose(X, sm, "chest", -1); pot(sm, "chest");
  await $(C.wait(1600));
  pose(X, sm, "offer", -1); pot(sm, "offer");
  idle(X, "smileR");
  await $(turnTree(X, 10, 900));
  await $(C.wait(3200));
  pose(X, sm, "chest", -1); pot(sm, "chest");
  await $(turnTree(X, 0, 700));
  await all([goOff(X, bw, right, 0, "p0"), goOff(X, r, right, gap(36), "c0"), goOff(X, sm, right, gap(80), "p0")]);
  return true;
}

async function home(X) {
  const { C, S, P, y, x, run } = X;
  const half = X.card.width / 2, door = -half + 26, hole = door + 42, sm0 = x(door);
  // the yard's tree stands on the grass, not past its end
  const grass = Math.round(Math.min(X.card.width - 12, 290) / 2);
  planted(X, { tree: { x: Math.min(half - 36, grass - 24), ball: false, face: P.rain ? "rain" : "smileL" }, door, spade: null });
  put(X, { grass: true });
  const a = person(X, "small", 40);
  give(X, a, "pot", "pot", "chest", 2, -6);
  put(X, { open: true });
  await $(enter(X, a, sm0 + 4, x(hole) - 14, 600, "p0"));
  put(X, { open: false });
  const clear = () => a.el.querySelectorAll('[data-look="grip"]').forEach((e) => e.remove());
  // kneeling, the pot in one arm, the trowel in the other hand
  pose(X, a, "dig", 1);
  unpin(a, "pot");
  give(X, a, "pot", "pot", "dig", 2, -6, 1);
  await $(C.wait(700));
  give(X, a, "trowel", "trowel", "dig", 8, 2);
  for (let i = 0; i < 4; i++) {
    cycle(X, a, "dig1", "dig", 500, 1);
    await $(C.wait(600));
    if (i === 1) put(X, { hole: 1, holeAt: hole });
    if (i === 2) put(X, { heapAt: hole + 14, heap: 1 });
    if (!C.halted) puff(run, x(hole), y - 4, { n: 4, spread: 12, colour: "#6f4a2d" });
  }
  unpin(a, "trowel");
  put(X, { hole: 2 });
  pose(X, a, "dig", 1);
  await $(C.wait(300));
  // both hands take the pot down over the hole, and the seedling goes in
  pose(X, a, "kneel", 1);
  unpin(a, "pot");
  give(X, a, "pot", "pot", "kneel", 8, -10);
  handsOver(X, a, "kneel");
  await $(C.wait(1300));
  unpin(a, "pot");
  put(X, { sprout: hole, hole: 0, heap: 0 });
  give(X, a, "potEmpty", "pot", "kneel", 8, -12);
  clear();
  handsOver(X, a, "kneel");
  await $(C.wait(900));
  clear();
  unpin(a, "pot");
  pose(X, a, "dig", 1);
  give(X, a, "potEmpty", "pot", "dig", 2, -2, 1);
  await $(C.wait(700));
  unpin(a, "pot");
  put(X, { emptyPot: hole - 30 });
  cycle(X, a, "push0", "push1", 600, 1);
  await $(C.wait(2600));
  // round to the far side of it, then flat on her belly, to see it from its own height
  await walk(X, a, x(hole) + 44, null, 40);
  pose(X, a, "stand", -1);
  await $(C.wait(300));
  const lie = C.actor(S[P.rain ? "lieRain" : "lie"], "lie");
  C.place(lie, x(hole) + 42, y + 2, -1);
  C.pose(lie, 0, -1);
  lie.el.style.opacity = "0";
  await all([C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 250), C.move(lie.el, [{ opacity: 0 }, { opacity: 1 }], 250)]);
  idle(X, "smileL");
  await $(C.wait(6000));
  pose(X, a, "stand", -1);
  await all([C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 250), C.move(lie.el, [{ opacity: 1 }, { opacity: 0 }], 250)]);
  lie.el.remove();
  await $(C.wait(600));
  put(X, { open: true });
  await walk(X, a, sm0 + 2);
  await $(C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500));
  put(X, { open: false });
  await $(C.wait(1200));
  return true;
}

async function nest(X) {
  const { C, S, P, y, x, D } = X;
  const laid = D.st.straw ? 1 : 0; // the straw of an earlier visit stays
  const set = P.storm ? "storm" : "calm", T = TWIGS[set];
  planted(X, { tree: { x: 0, ball: false, face: "half" }, door: -X.card.width / 2 + 26, sprout: -X.card.width / 2 + 68, cap: P.snow, twigs: set, fork: true, straw: laid });
  await $(C.wait(1500));
  if (P.fog) { for (let i = 0; i < 3; i++) { mark(X, "note", x(70 + i * 4), y - 30, { up: 20 }); await $(C.wait(700)); } }
  const bird = C.actor(S.bird, "bird"), from = { x: x(96), y: y - 52 };
  // where the bird stands, facing d: its feet (2 px behind its middle, 2 up)
  // on the top of a twig. In a storm it ends close at the stem.
  const on = (spot, d) => ({ x: x(spot.feet + 2 * d), y: y - spot.h + 2 });
  const A = on(T.a, -1), B = on(T.b, 1), fork = on(FORK_AT, -1), up = P.storm ? on(T.b, 1) : on(T.a, -1), turn = P.storm ? 1 : -1;
  C.place(bird, from.x, from.y, -1);
  bird.el.style.opacity = "0";
  const fly = (p, q, d, ms, f = 2) => { C.cycle(bird, f, 2, 240, d); return C.move(bird.el, [C.at(bird, p.x, p.y), C.at(bird, (p.x + q.x) / 2, Math.min(p.y, q.y) - 16), C.at(bird, q.x, q.y)], ms, "ease-in-out"); };
  C.move(bird.el, [{ opacity: 0 }, { opacity: 1 }], 500);
  await $(fly(from, A, -1, 1600));
  C.pose(bird, 2, -1);
  face(X, P.rain ? "rain" : "wide");
  await $(C.wait(1800));
  await $(fly(A, B, -1, 1000));
  C.pose(bird, 2, 1);
  await $(C.wait(1800));
  // back to the fork, and the straw across it
  await $(fly(B, { x: fork.x, y: fork.y - 14 }, 1, 900));
  C.pose(bird, 2, -1);
  await $(C.wait(500));
  await $(C.move(bird.el, [C.at(bird, fork.x, fork.y - 14), C.at(bird, fork.x, fork.y)], 500));
  await $(C.wait(500));
  put(X, { straw: laid + 1 });
  diaryMark(D, "straw");
  C.pose(bird, 0, -1);
  face(X, "wide");
  await $(C.wait(400));
  await $(fly(fork, up, turn, 700, 0));
  C.pose(bird, 0, turn);
  await $(C.wait(1800));
  face(X, "half");
  await $(C.wait(1800));
  face(X, "shut");
  await $(C.wait(2800));
  C.cycle(bird, 0, 2, 240, 1);
  await $(C.move(bird.el, [{ ...C.at(bird, up.x, up.y), opacity: 1 }, { ...C.at(bird, x(80), y - 56), opacity: 0 }], 1400));
  return true;
}
const SCENE_PLAY = { wait, carry, plant, read, seedlings, home, nest };

// No card wide enough: along the bottom of the screen.
async function along(X) {
  const { C, L, P, y, run } = X, w = innerWidth, morning = X.scene === "carry" || X.scene === "plant";
  if (X.scene === "wait") return C.wait(4000);
  const list = morning ? [person(X, "teacher"), person(X, "boy")] : [person(X, "small")];
  const [a, b] = list;
  if (morning) { give(X, a, P.wind ? "ballWind" : "ball", "tree", "fwd", 10, -8); const t = a.el.querySelector('[data-look="tree"]'); if (t) setFrame(t, X.S.ball, FACES.indexOf(P.rain ? "rain" : "down")); handsOver(X, a, "fwd"); }
  else give(X, a, "pot", "pot", "chest", 2, -6);
  const walks = list.map((m, i) => {
    const from = -30 + i * 46, to = w + 30 + i * 46;
    C.place(m, from, y, 1);
    m.el.style.opacity = "1";
    m.carry = FI[morning ? (i ? "t0" : "c0") : "p0"];
    face2(X, m, 1);
    return C.walk(m, L, to);
  });
  return (await Promise.all(walks)).every(Boolean);
}

async function arborDay(run, ctx) {
  const st = run.ad || (run.ad = { turn: 0, el: null });
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "adDate", { st: {} }), P = plan(ctx, st.turn, D.st);
  st.turn += 1;
  const yard = yardOf(run), look = LOOKS.of(ctx);
  const card = yard && yard.card, y = card ? card.top - (card.cap ? 2 : 0) : 0;
  const width = card ? card.width : innerWidth;
  const L = card ? cardLeg({ ...card, l: card.left, r: card.left + card.width }, 1, 0) : edgeLeg(1, 40);
  const speed = P.scene === "home" ? 40 : Math.max(58, Math.min(110, width / 6));
  return castPass(run, { legs: card ? [L] : null, speed, cycle: 520 }, async (C) => {
    const mid = card ? card.left + card.width / 2 : innerWidth / 2, stage = stageOf(width);
    const X = { run, ctx, P, S, D, C, L, look, speed, scene: P.scene, d: yard && yard.d, card: card && { ...card, l: card.left, r: card.left + card.width }, y: card ? y : L.y, x: (v) => mid + v, s: stage.s, all3: stage.all };
    if (!card) return along(X);
    if (!(await C.wait(150))) return false;
    await SCENE_PLAY[P.scene](X);
    await $(C.wait(900));
    return true;
  });
}

defineSeason({
  id: "arbor-day-us",
  name: "Arbor Day",
  since: "0.3.4",
  version: 2,
  aka: ["National Arbor Day"],
  cultures: ["usa"],
  date: DATE.nthWeekday(4, 5, -1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: arborDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the teacher carrying the sapling", select: '[data-sf-actor="teacher"]' },
    decor: { name: "the schoolyard", id: "ad-yard", min: 1 },
  },
  internals: { TWIGS, ART, AD_PAL, PEOPLE, FRAMES, HANDS, FACES, sceneOf, planOf: plan, stageOf, figure, sprites },
});
} // end of the show's own code
}
