// Skyfolk 0.3.6, show file "barbaratag-de": built from src/seasons/barbaratag-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "barbaratag-de";
export const helpers = ["diary","props","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blank, blankFirst, breath, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, firstBox, follow, frameHtml, grid, lazyArt, line, mirror, onCardEl, out, ownCard, pen, propLive, px, rise, setFrame, shown, stamp, sway, wearFrame, windOf } = K;
{ // the show's own code
// barbaratag-de: St Barbara's Day in Germany, 4 December (bare cherry twigs are cut in the garden and stood in a vase by the window, to flower at Christmas)
//
// A cherry tree on one card, a white-framed window with a glass vase on its
// sill on another, and one person. Each part of the day has a least state
// (water, twigs, name tags, bud) that the date's record can only add to.
// Small hours: the vase is filled from a jug. Dawn and morning: a twig is cut
// (in a coat, with shears) and stood in the vase. Afternoon: a brown paper tag
// is hung on a twig, two in all. Dusk: the vase is topped up. Night: one bud
// swells, and stays brown. Then quiet: a twig set straight, a look out, a look
// up into the tree. No umbrella: at the tree a rain coat with the hood up.
// No blossom, at no hour. Saint Barbara is not drawn.

// ---- art
const BT_PAL = {
  ...PAL,
  H: "#6b4226", S: "#f0c29a", // hair, skin
  J: "#44736a", A: "#2f544d", T: "#3d4355", // torso, sleeve, trousers
  R: "#c0392b", // the scarf, the shears' grips
  t: "#98643f", u: "#6f4630", // twig, its knots
  q: "#5b3d30", p: "#7a5443", // bough, its lit side
  C: "#c99a5b", c: "#8f6a3a", // the brown paper tag, its edge
  G: "#5f93b3", g: "#cde5f3", W: "#6fa9d6", L: "#356f9e", // glass, water, water line
  M: "#aeb9c4", N: "#77838f", // shears' blades
  K: "#c06a43", D: "#8c4429", // the jug's clay
  F: "#f2efe6", E: "#cfc7b4", Y: "#b98e6c", Z: "#94684c", // white frame, its shade, wall under the sill
  b: "#b98f66", // the swelling bud
};

// ---- the person: 16 × 22, facing right. A hand is 2 × 2 at [column, row].
function person(o) {
  const g = grid(16, 22), [P, H] = pen(g), lean = o.lean || 0, down = lean ? 1 : 0;
  const bot = o.coat ? 17 : 14;
  // legs
  const legs = [[[6, 5], [9, 10]], [[6, 7], [8, 8]], [[6, 4], [9, 11]], [[7, 7], [8, 8]], [[5, 4], [10, 11]], [[6, 6], [9, 9]]][o.legs == null ? 5 : o.legs];
  for (const [top, foot] of legs) {
    line(g, top, 14, foot, 20, "T"); line(g, top + (top < 8 ? 1 : -1), 14, foot + (foot < 8 ? 1 : -1), 20, "T");
    H(foot, foot + 2, 21, "k");
  }
  const arm = (sx, hand, ch) => {
    const [hx, hy] = hand;
    line(g, sx + lean, 9 + down, hx, hy, ch); line(g, sx + lean, 10 + down, hx, hy + 1, ch);
  };
  const fist = ([hx, hy]) => { for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(hx + dx, hy + dy, "S"); };
  const back = o.back || [5, 14], front = o.front || [10, 14];
  arm(6, back, "A");
  if (back[0] > 7) fist(back);
  // torso
  for (let y = 8; y <= bot; y++) H(5 + (y < 15 ? lean : 0), 10 + (y < 15 ? lean : 0) + (y > 15 ? 1 : 0), y, "J");
  if (o.coat) { H(8, 9, 14, "A"); P(10 + lean, 9, "A"); }
  // head; looking up it is tipped back: the face to the sky, the chin forward
  if (o.up) {
    H(6, 7, 1, "H"); H(8, 10, 1, "S"); P(9, 0, "S");
    for (let y = 2; y <= 5; y++) { H(y > 2 ? 4 : 5, 6, y, "H"); H(7, y < 5 ? 11 : 9, y, "S"); }
    P(8, 2, "k"); H(4, 5, 6, "H"); H(7, 8, 6, "S"); H(7, 8, 7, "S");
    if (o.hood) { H(4, 7, 0, "J"); H(3, 7, 1, "J"); for (let y = 2; y <= 5; y++) H(3, 5, y, "J"); H(4, 6, 6, "J"); H(5, 6, 7, "J"); }
  } else {
  const hx = lean + (lean ? 1 : 0), hy = down;
  for (let y = 1; y <= 6; y++) H(5 + hx, 10 + hx, y + hy, "S");
  H(5 + hx, 10 + hx, 0 + hy, "H"); H(5 + hx, 10 + hx, 1 + hy, "H");
  for (let y = 2; y <= 4; y++) H(5 + hx, 6 + hx, y + hy, "H");
  P(9 + hx, 3 + hy, "k"); H(7 + hx, 8 + hx, 7 + hy, "S");
  if (o.hood) {
    H(5 + hx, 10 + hx, 0 + hy, "J"); H(4 + hx, 11 + hx, 1 + hy, "J");
    for (let y = 2; y <= 7; y++) { H(4 + hx, 5 + hx, y + hy, "J"); P(11 + hx, y + hy, y < 6 ? "J" : "."); }
    H(6 + hx, 10 + hx, 7 + hy, "J");
  }
  }
  if (o.scarf) { H(6 + lean, 10 + lean, 7 + down, "R"); H(5 + lean, 10 + lean, 8 + down, "R"); for (let y = 9; y <= 11; y++) P(6 + lean, y + down, "R"); }
  arm(9, front, "A");
  if (back[0] > 7) fist(back);
  fist(front);
  return out(g);
}
// Frames: walk 0-3, jump 4, stand 5, carrying 6-7 (walk) and 8 (stand),
// reach 9, cut 10, tie 11, bend 12, hand on the frame 13, look up 14,
// both hands with the vase 15 (stand) and 16-17 (walk), pour 18, pocket 19,
// the shears on their way out 20, and back (the twig in front) 21-22.
const F = { jump: 4, stand: 5, carry: 6, hold: 8, reach: 9, cut: 10, tie: 11, bend: 12, rest: 13, up: 14, both: 15, bothWalk: 16, pour: 18, pocket: 19, draw: 20, stow1: 21, stow: 22 };
const HAND = { [F.hold]: [13, 9], [F.reach]: [13, 8], [F.cut]: [13, 7], [F.tie]: [13, 5], [F.rest]: [13, 9], [F.both]: [13, 12], [F.pour]: [12, 7], [F.pocket]: [8, 13], [F.draw]: [11, 10], [F.stow1]: [13, 9], [F.stow]: [13, 9] };
const BACK = { [F.cut]: [13, 11], [F.tie]: [13, 8], [F.stow1]: [10, 12], [F.stow]: [8, 13] };
const POSES = [
  { legs: 0, front: [8, 14], back: [7, 14] }, { legs: 1 }, { legs: 2, front: [12, 13], back: [3, 13] }, { legs: 3 },
  { legs: 4, front: [12, 10], back: [3, 10] }, {},
  { legs: 0, front: HAND[F.hold] }, { legs: 2, front: HAND[F.hold] }, { front: HAND[F.hold] },
  { front: HAND[F.reach] }, { front: HAND[F.cut], back: BACK[F.cut] }, { front: HAND[F.tie], back: BACK[F.tie] },
  { lean: 2, front: [13, 13], back: [7, 15] }, { front: HAND[F.rest] }, { up: true },
  { front: HAND[F.both], back: [12, 13] }, { legs: 0, front: HAND[F.both], back: [12, 13] }, { legs: 2, front: HAND[F.both], back: [12, 13] },
  { front: HAND[F.pour] }, { front: HAND[F.pocket] },
  { front: HAND[F.draw] }, { front: HAND[F.stow1], back: BACK[F.stow1] }, { front: HAND[F.stow], back: BACK[F.stow] },
];
const sheet = (o) => POSES.map((p) => person({ ...o, ...p }));
const outfit = (J, A, extra = {}) => ({ frames: sheet(extra), pal: { ...BT_PAL, J, A } });

// ---- the three twigs: 17 rows, foot on the bottom row, gripped 4 rows above it
const TW = [{ w: 14, foot: 12, lines: [[12, 16, 12, 12], [12, 12, 8, 7], [8, 7, 6, 2], [8, 7, 3, 8], [3, 8, 1, 8], [10, 10, 10, 3], [10, 3, 11, 1], [6, 4, 3, 2]] },
  { w: 11, foot: 5, lines: [[5, 16, 5, 8], [5, 8, 6, 0], [5, 11, 2, 7], [2, 7, 1, 3], [5, 8, 9, 4], [9, 4, 9, 2]] },
  { w: 14, foot: 1, lines: [[1, 16, 1, 12], [1, 12, 5, 7], [5, 7, 8, 1], [5, 7, 9, 8], [9, 8, 11, 8], [3, 9, 3, 2], [7, 3, 11, 2]] }];
function twigRows(k) {
  const t = TW[k], g = grid(t.w, 17), [P] = pen(g);
  for (const [a, b, c, d] of t.lines) line(g, a, b, c, d, "t");
  for (const [, , c, d] of t.lines.slice(1)) P(c, d, "u");
  P(t.foot + (t.foot > 6 ? -1 : 1), 16, "u"); // the slanted cut
  return out(g);
}
const TWIGS = [0, 1, 2].map(twigRows);

// ---- the cherry tree, 60 × 46: the trunk and the low bough stay, the crown sways
function boughs(list, snowy) {
  const g = grid(60, 46), [P] = pen(g);
  for (const [a, b, c, d, t] of list) {
    line(g, a, b, c, d, "q");
    if (t > 1) line(g, a + 1, b, c + 1, d, "p");
    if (t > 2) line(g, a - 1, b, c - 1, d, "q");
  }
  if (snowy) for (const [a, b, c, d] of list) if (Math.abs(c - a) * 2 >= Math.abs(d - b)) line(g, a, b - 1, c, d - 1, "n");
  return out(g);
}
const TRUNK = [[27, 45, 27, 30, 3], [29, 45, 29, 30, 3], [25, 45, 27, 42, 2], [31, 45, 29, 42, 2], [29, 37, 40, 35, 2], [40, 35, 59, 35, 2]];
const CROWN = [[28, 30, 28, 16, 3], [28, 16, 25, 2, 2], [28, 29, 16, 20, 2], [16, 20, 2, 19, 2], [16, 20, 8, 10, 1], [8, 10, 3, 8, 1], [22, 24, 9, 27, 1], [9, 27, 3, 31, 1], [28, 22, 40, 13, 2], [40, 13, 55, 12, 1], [40, 13, 47, 3, 1], [28, 17, 17, 8, 2], [17, 8, 15, 2, 1], [28, 12, 37, 5, 1], [37, 5, 38, 1, 1], [34, 18, 46, 21, 1], [46, 21, 56, 20, 1], [12, 20, 10, 15, 1], [46, 12, 52, 6, 1], [20, 11, 9, 4, 1], [26, 7, 32, 1, 1]];
const treeSprites = (list) => [boughs(list), boughs(list, true)];

// ---- the window, 34 × 36 (its foot sinks 1 row into the card): pane 30 × 26 at (2, 2), sill, a piece of wall under it
function frameRows() {
  const g = grid(34, 36), [P, H, V] = pen(g);
  H(0, 33, 0, "F"); H(0, 33, 1, "E");
  for (const x of [0, 33]) V(x, 0, 27, "F");
  for (const x of [1, 32]) V(x, 1, 27, "E");
  H(0, 33, 28, "F"); H(0, 33, 29, "F"); H(0, 33, 30, "E");
  for (let y = 31; y < 36; y++) { H(2, 31, y, "Y"); P(2, y, "Z"); P(31, y, "Z"); }
  H(2, 31, 31, "Z");
  return out(g);
}
// The glass vase, 9 × 7: frame 0 the glass, 1-3 the water (half, full, topped up)
function vaseRows(k) {
  const g = grid(9, 7), [P, H, V] = pen(g);
  if (!k) { P(2, 2, "g"); P(2, 3, "g"); V(0, 0, 5, "G"); V(8, 0, 5, "G"); H(1, 7, 6, "G"); P(1, 0, "g"); P(7, 0, "g"); }
  else { const top = [0, 4, 2, 1][k]; for (let y = top; y < 6; y++) H(1, 7, y, "W"); H(1, 7, top, "L"); }
  return out(g);
}
// Twigs n in the vase as one picture (for carrying the vase), 30 × 24
function bunchRows() {
  let r = stamp(blank(30, 24), vaseRows(2), 11, 17);
  [[0, 13], [1, 15], [2, 17]].forEach(([k, fx]) => { r = stamp(r, TWIGS[k], fx - TW[k].foot, 6); });
  return stamp(r, vaseRows(0), 11, 17);
}
// what is in the pane: 0 nothing, 1 stars, 2 small clouds, 3 the snow on the outer ledge, 4 the last light
function sceneRows(k) {
  const g = grid(30, 26), [P, H] = pen(g);
  if (k === 1) for (const [x, y] of [[3, 2], [9, 5], [14, 1], [20, 4], [26, 2], [23, 7], [6, 7]]) P(x, y, "y");
  if (k === 2) for (const [x, y] of [[3, 2], [18, 3]]) { H(x + 2, x + 5, y, "n"); H(x, x + 7, y + 1, "n"); H(x + 1, x + 6, y + 2, "M"); }
  if (k === 3) { H(0, 8, 24, "n"); H(21, 29, 24, "n"); H(0, 8, 25, "n"); H(21, 29, 25, "n"); }
  if (k === 4) { H(0, 29, 24, "R"); H(0, 29, 25, "y"); }
  return out(g);
}
// falling, repeating every 6 rows: rain, storm rain, snow
function fallRows(k) {
  const g = grid(30, 32);
  for (let y = 0; y < 32; y++) for (let x = 0; x < 30; x++) {
    const p = y % 6;
    if (k === 0 && x % 5 === 2 && (p === (x % 3) * 2 || p === ((x % 3) * 2 + 1) % 6)) g[y][x] = "v";
    if (k === 1 && (x + p) % 4 === 0 && p < 3) g[y][x] = "v";
    if (k === 2 && ((x % 6 === 0 && p === 1) || (x % 6 === 3 && p === 4) || (x === 29 && p === 3))) g[y][x] = "n";
  }
  return out(g);
}
// ---- things
const TAG = [".c..", ".c..", ".CC.", "CcCC", "CCCC", "CCCC", "cCCc"];
const SHEARS = [["M...M", ".M.M.", "..N..", ".R.R.", "R...R"], [".M.M.", ".M.M.", "..N..", ".R.R.", "R...R"]];
// upright, and tipped: the handle at the back, the spout in front
const JUG = [["..MMMM", "NNMMM.", "N.MMM.", "NNMMM.", "..NNN."], [".NN...", "N.MM..", "NNMMM.", "..MMMM", "...MM."]];
const mirrored = (rows) => [rows, mirror(rows)];
const ART = {
  pull: outfit("#4f8577", "#386358"),
  coat: outfit("#3f5f8f", "#2c456b", { coat: true }),
  scarf: outfit("#3f5f8f", "#2c456b", { coat: true, scarf: true }),
  rain: outfit("#e0ab2c", "#b4851b", { coat: true, hood: true }),
  twig0: { frames: mirrored(TWIGS[0]), pal: BT_PAL, ring: false },
  twig1: { frames: mirrored(TWIGS[1]), pal: BT_PAL, ring: false },
  twig2: { frames: mirrored(TWIGS[2]), pal: BT_PAL, ring: false },
  tag: { frames: [TAG], pal: BT_PAL, ring: false },
  shears: { frames: SHEARS, pal: BT_PAL, ring: false },
  jug: { frames: [...JUG, ...JUG.map(mirror)], pal: { ...BT_PAL, M: BT_PAL.K, N: BT_PAL.D } },
  bunch: { frames: [bunchRows()], pal: BT_PAL, ring: false },
  fist: { frames: [["SS", "SS"]], pal: BT_PAL },
  trunk: { frames: treeSprites(TRUNK), pal: BT_PAL },
  crown: { frames: treeSprites(CROWN), pal: BT_PAL },
  window: { frames: [frameRows()], pal: BT_PAL, ring: false },
  vase: { frames: [0, 1, 2, 3].map(vaseRows), pal: BT_PAL, ring: false },
  scene: { frames: [0, 1, 2, 3, 4].map(sceneRows), pal: BT_PAL, ring: false },
  fall: { frames: [0, 1, 2].map(fallRows), pal: BT_PAL, ring: false },
  bud: { frames: [["u.", ".."], ["b.", "b."], ["bb", "bb"]], pal: BT_PAL, ring: false },
};
const sprites = lazyArt(ART);

// ---- the story, pure
// The scene and the state it starts from: each part of the day has a least
// state, and the record (st) can only add to it.
const LEAST = [ // small hours, dawn, morning, afternoon, dusk, night: [water, twigs, tags]
  [0, 0, 0], [2, 0, 0], [2, 1, 0], [2, 3, 0], [2, 3, 2], [2, 3, 2]];
function plan(ctx, st = {}) {
  const k = cell(ctx), [w, t, g] = LEAST[k];
  const p = { cell: k, water: Math.max(w, st.water || 0), twigs: Math.max(t, st.twigs || 0), tags: Math.max(g, st.tags || 0), bud: st.bud || 0 };
  p.scene = k === 0 ? (p.water < 2 ? "fill" : "quiet")
    : k <= 2 ? (p.twigs < 3 ? "cut" : "quiet")
    : k === 3 ? (p.tags < 2 ? "tag" : "quiet")
    : k === 4 ? (p.water < 3 ? "top-up" : "quiet")
    : p.bud < 2 ? "bud" : "quiet";
  return p;
}
// The quiet forms in turn; with no twig to set straight, or no tree, without that one.
const quietForms = (twigs, tree) => ["straighten", "frame", "walk"].filter((f) => (f !== "straighten" || twigs > 0) && (f !== "walk" || tree));
function weatherOf(ctx) {
  const f = ctx.family, hot = ctx.band === "hot", wet = f === "rain" || f === "storm";
  const snow = f === "snow" && !hot, dark = ctx.phase === "dusk" || ctx.phase === "night";
  const clear = f === "clear" || f === "exceptional" || (hot && !wet);
  const sky = f === "fog" && !hot ? (dark ? "#474c55" : "#bcc3ca")
    : wet ? (f === "storm" ? (dark ? "#242a3a" : "#59657a") : dark ? "#333c50" : "#7f8ea0")
    : clear || f === "partly" ? { night: "#1f2b52", dawn: "#d9a3a8", morning: "#a5d2ef", afternoon: "#85bfe8", dusk: "#6a608c" }[ctx.phase] || "#85bfe8"
    : dark ? "#3e4453" : "#9aa5b2";
  const night = ctx.phase === "night";
  return {
    outfit: wet ? "rain" : snow ? "scarf" : hot ? "pull" : "coat",
    sky,
    shows: [clear && night ? 1 : 0, f === "partly" && !hot ? 2 : 0, snow ? 3 : 0, ctx.phase === "dusk" && (clear || f === "partly") ? 4 : 0].filter(Boolean),
    fall: f === "rain" ? 0 : f === "storm" ? 1 : snow ? 2 : -1,
    snow,
    sway: windOf(ctx) >= 2 ? windOf(ctx) : 0,
  };
}

// ---- the window and the tree on their cards
const WIN = { w: 68, h: 72 }, TREE = { w: 160, h: 92, inset: 4 }; // the tree is 120 wide; the rest is the person's place right of it
const WIN_CARD = 200, TREE_CARD = 170;
const FOOT = [15, 17, 19], TWIG_Y = 9; // each twig's foot column and top row in the window
const TAG_AT = [[3, 17], [27, 17]]; // the two tags' top left in the window
const SHOOT = [48, 56, 44], SHOOT_Y = 18; // each shoot's foot column and top row in the tree
// The pane's columns beside n twigs (with a pixel to spare), as [first, last]
// runs: snow falls there only, never behind or above a twig.
function snowRuns(n) {
  const taken = Array(30).fill(false);
  for (let i = 0; i < n; i++) for (let c = 0; c < TW[i].w; c++) if (TWIGS[i].some((r) => r[c] !== ".")) {
    const at = FOOT[i] - TW[i].foot + c - 2;
    for (let x = at - 1; x <= at + 1; x++) if (x >= 0 && x < 30) taken[x] = true;
  }
  const runs = [];
  taken.forEach((v, x) => { if (v) return; const last = runs[runs.length - 1]; if (last && last[1] === x - 1) last[1] = x; else runs.push([x, x]); });
  return runs;
}
function windowHtml(S, d) {
  const W = d.wx;
  let pane = `<div data-sky="${W.sky}" style="position:absolute;left:0;top:0;width:60px;height:52px;background:${W.sky}"></div>`;
  for (const k of W.shows) pane += frameHtml(S.scene, k, 0, 0, { attrs: `data-scene="${k}"` });
  const fall = (k, x, y, w, h) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden"><div data-fall="${k}" style="position:absolute;left:${-x}px;top:${-12 - y}px">${frameHtml(S.fall, k, 0, 0)}</div></div>`;
  // room: the twigs there are, and the one on its way
  if (W.fall === 2) for (const [a, b] of snowRuns(Math.max(d.twigs, d.room || 0))) pane += fall(2, a * 2, 0, (b - a + 1) * 2, 52);
  else if (W.fall >= 0) pane += fall(W.fall, 0, 0, 60, 52);
  let h = `<div data-pane style="position:absolute;left:4px;top:4px;width:60px;height:52px;overflow:hidden">${pane}</div>`;
  h += frameHtml(S.window, 0, 0, 0);
  if (d.water) h += frameHtml(S.vase, d.water, 26, 42, { attrs: `data-water="${d.water}"` });
  for (let i = 0; i < d.twigs; i++) h += frameHtml(S[`twig${i}`], 0, (FOOT[i] - TW[i].foot) * 2, TWIG_Y * 2, { attrs: `data-twig="${i}"`, style: `transform-origin:${TW[i].foot * 2 + 1}px 100%` });
  h += frameHtml(S.vase, 0, 26, 42, { attrs: "data-vase" });
  for (let i = 0; i < d.tags; i++) h += frameHtml(S.tag, 0, TAG_AT[i][0] * 2, TAG_AT[i][1] * 2, { attrs: `data-tag="${i}"`, style: "transform-origin:3px 0" });
  if (d.twigs > 1) h += frameHtml(S.bud, d.bud, (FOOT[1] - TW[1].foot + 6) * 2, (TWIG_Y - (d.bud === 2 ? 1 : 0)) * 2, { attrs: `data-bud="${d.bud}"` });
  return h;
}
function treeHtml(S, d) {
  const k = d.wx.snow ? 1 : 0;
  let h = `<div data-crown style="position:absolute;left:0;top:0;width:120px;height:92px;transform-origin:58px 62px">${frameHtml(S.crown, k, -2, -2)}</div>`;
  h += frameHtml(S.trunk, k, -2, -2, { attrs: `data-snow="${k}"` });
  for (let i = d.gone; i < 3; i++) h += frameHtml(S[`twig${i}`], 0, (SHOOT[i] - TW[i].foot) * 2, SHOOT_Y * 2, { attrs: `data-shoot="${i}"` });
  return h;
}
function decorSpec(run, mine, size, card, at, data, html, after) {
  return {
    ...mine, zone: "centre-top", at, inset: 6, sink: 2, ...size, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data,
    draw: (box) => { box.el.innerHTML = html(sprites(), box.data); after(box.el, box.data); },
  };
}
const moveWindow = (run) => (el, d) => {
  for (const f of el.querySelectorAll("[data-fall]")) run.fx(f, [{ transform: "translateY(0px)" }, { transform: "translateY(12px)" }], { duration: d.wx.fall === 2 ? 2400 : d.wx.fall === 1 ? 400 : 650, iterations: Infinity });
};
const moveTree = () => (el, d) => { if (d.wx.sway) sway(el.querySelector("[data-crown]"), d.wx.sway, { k: 0.5 }); };
// The cards for the two: the window needs 200 px, the tree 170 px on another.
function choose(cards, own) {
  const ok = (w, room) => cards.filter((c) => c.width >= w && c.room >= room && c.top < innerHeight * 0.95);
  const order = (list, size) => { const l = list.some((c) => c.el !== own) ? list.filter((c) => c.el !== own) : list; return blankFirst(byTop(l), { w: size.w, up: size.h - 2 }); };
  const wins = order(ok(WIN_CARD, WIN.h + 4), WIN), trees = order(ok(TREE_CARD, TREE.h), TREE);
  for (const w of wins) { const t = trees.find((c) => c.el !== w.el); if (t) return { win: w, tree: t }; }
  return { win: wins[0] || null, tree: null };
}
function stage(run, H, state) {
  if (!(H.win && propLive(H.win) && firstBox(H.win))) {
    for (const d of [H.win, H.tree]) if (d) DECOR.retire(d);
    H.win = H.tree = null;
    const c = choose(DECOR.forPass(run.owner), ownCard(run));
    if (!c.win) return false;
    H.win = run.decorate(decorSpec(run, { id: "bt-window" }, WIN, c.win, 0.5, state.win, windowHtml, moveWindow(run)));
    if (c.tree) H.tree = run.decorate(decorSpec(run, { id: "bt-tree", reach: { t: 6, l: 14 } }, TREE, c.tree, (Math.max(6, c.tree.width / 2 - 76) + TREE.w / 2) / c.tree.width, state.tree, treeHtml, moveTree(run)));
  } else {
    Object.assign(H.win.data, state.win);
    DECOR.redraw(H.win);
    if (H.tree && propLive(H.tree)) { Object.assign(H.tree.data, state.tree); DECOR.redraw(H.tree); }
  }
  return !!firstBox(H.win);
}

// ---- the breath in the freezing band: puffs that start clear of the face and
// only go away from it, the way the person looks; a grey-blue rim, so they
// show on a white card too. They are part of the figure (in el.fl: mirrored
// with it, and carried along, so a walker never walks into its own breath).
// Where each starts, facing right: [left, top in the figure's box, rise].
const MOUTH = { ahead: [29, 12, 3], up: [29, 8, 9] };
const PUFFS = [[0, 0, 5], [2, 2, 3], [1, -2, 4]]; // [further ahead, lower, size]
function breathe(run) {
  let next = 0;
  return (pos, el) => {
    const now = performance.now(), img = el.querySelector("img.st");
    if (now < next || !img || !shown(el)) return;
    next = now + 1300 + Math.random() * 600;
    const f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / pos.w);
    const [x, y, rise] = f === F.up ? MOUTH.up : MOUTH.ahead;
    PUFFS.forEach(([ax, ay, size], i) => {
      const p = document.createElement("div"), at = `translate(${x + ax}px,${y + ay}px)`;
      p.dataset.btBreath = "";
      p.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;background:#fff;border:1px solid #7d93ad;border-radius:2px`;
      el.fl.appendChild(p);
      run.fx(p, [{ transform: `${at} translate(0px,0px)`, opacity: 0 }, { opacity: 1, offset: 0.2 },
        { transform: `${at} translate(${9 + i * 2}px,${-rise}px)`, opacity: 0 }],
        { duration: 850, delay: i * 110, easing: "ease-out", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
    });
  };
}

// ---- the person
const PERSON = { name: "person" }; // data-sf-actor
// A new actor in the outdoor or the indoor clothes.
function who(X, out_) {
  const look = out_ ? X.look : X.inLook;
  const a = X.C.actor(X.S[out_ ? X.wx.outfit : "pull"], PERSON.name, {
    speed: 85, cycle: 400,
    dress: (el) => { el.dataset.outfit = out_ ? X.wx.outfit : "pull"; LOOKS.dress(X.run, el, look, { umbrella: null, glow: 90 }); if (out_ && look.breath) follow(X.run, el, breathe(X.run), 150); },
  });
  return a;
}
// The twig, tag, jug or shears in a hand: its grip (gx, gy) on the hand of frame f.
function hold(a, sp, frame, f, gx, gy, look) {
  const [hc, hr] = HAND[f];
  const el = wearFrame(a.el, sp, 2 + 2 * hc - gx, 2 + 2 * hr - gy, look, frame);
  el.dataset.bt = look;
  el.sfAt = [2 + 2 * hc - gx, 2 + 2 * hr - gy];
  return el;
}
// Move a held thing to a local place (the actor's unmirrored box) in ms.
async function shift(X, el, x, y, ms = 500) {
  const [x0, y0] = el.sfAt, dx = x - x0, dy = y - y0;
  const from = el.style.transform || "translate(0px,0px)";
  el.sfAt = [x, y];
  el.sfMoved = [(el.sfMoved ? el.sfMoved[0] : 0) + dx, (el.sfMoved ? el.sfMoved[1] : 0) + dy];
  return $(X.C.move(el, [{ transform: from }, { transform: `translate(${el.sfMoved[0]}px,${el.sfMoved[1]}px)` }], ms, "ease-in-out"));
}
const toHand = (X, el, f, gx, gy, ms) => shift(X, el, 2 + 2 * HAND[f][0] - gx, 2 + 2 * HAND[f][1] - gy, ms);
// Put a held thing on a hand at once, in the same frame as the pose.
function snap(el, hand, gx, gy) {
  const x = 2 + 2 * hand[0] - gx, y = 2 + 2 * hand[1] - gy, [x0, y0] = el.sfAt;
  el.sfMoved = [(el.sfMoved ? el.sfMoved[0] : 0) + x - x0, (el.sfMoved ? el.sfMoved[1] : 0) + y - y0];
  el.sfAt = [x, y];
  el.style.transform = `translate(${el.sfMoved[0]}px,${el.sfMoved[1]}px)`;
}
// Where screen point (sx, sy), the top left of a picture sw wide, is in actor a's own box.
const local = (a, sx, sy, sw) => [a.d > 0 ? sx - (a.x - a.w / 2) : a.x + a.w / 2 - sx - sw, sy - (a.y - a.h + 2)];
const toScreen = (X, a, el, sx, sy, sw, ms) => shift(X, el, ...local(a, sx, sy, sw), ms);
// The twig k in a hand, m its frame (1 mirrored); CARRY: the frame whose
// branches reach forward, away from the face. On the screen a twig always
// looks as it stands (frame 0): whoever holds it faces faceWith(k), so it is
// never turned over in the hand, from the bough to the vase.
const CARRY = [1, 1, 0];
const faceWith = (k) => (CARRY[k] ? -1 : 1);
const gripOf = (k, m) => [2 * (m ? TW[k].w - 1 - TW[k].foot : TW[k].foot), 24];
const twigIn = (X, a, k, f, m) => {
  const gx = gripOf(k, m)[0], el = hold(a, X.S[`twig${k}`], m, f, gx, 24, "twig");
  fingers(X, el, gx, 24);
  el.style.zIndex = -1; // behind the person: no branch over the face
  return el;
};
// The fingers round a thin thing: drawn over it, and gone with it or as the hand lets go.
const fingers = (X, el, gx, gy) => el.insertAdjacentHTML("beforeend", frameHtml(X.S.fist, 0, gx - 2, gy - 2, { attrs: "data-fingers" }));
const letGo = (el) => { const f = el.querySelector("[data-fingers]"); if (f) f.remove(); };
async function fadeTo(X, a, on, ms = 350) {
  const at = X.C.at(a, a.x, a.y);
  return $(X.C.move(a.el, [{ ...at, opacity: on ? 0 : 1 }, { ...at, opacity: on ? 1 : 0 }], ms));
}
// In from the card's edge on the side s (1 right): fade in, walk to x.
async function arrive(X, a, c, y, x, s, ready) {
  const edge = s > 0 ? Math.max(x, c.r - 16) : Math.min(x, c.l + 16);
  X.C.place(a, edge, y, -s);
  X.C.pose(a, a.carry ? F.hold : F.stand, -s);
  if (ready) ready();
  await fadeTo(X, a, true);
  await walkTo(X, a, x);
  return true;
}
async function walkTo(X, a, x, d) {
  if (Math.abs(x - a.x) > 2) {
    const speed = Math.max(a.speed, Math.abs(x - a.x) / 3.5) * (X.look.hurry ? 1.5 : 1);
    await $(X.C.walk(a, null, x, speed));
  }
  X.C.pose(a, a.still != null ? a.still : a.carry ? (a.carry === F.bothWalk ? F.both : F.hold) : F.stand, d || a.d);
  return true;
}
// Out to the card's edge and gone.
async function goOff(X, a, c, s) {
  const x = s > 0 ? Math.max(a.x, c.r - 16) : Math.min(a.x, c.l + 16);
  X.C.pose(a, a.carry ? F.hold : F.stand, s);
  await walkTo(X, a, x, s);
  await fadeTo(X, a, false);
  a.el.remove();
  return true;
}
// The side of the window with more card to stand on, and a place `off` px from
// the window's middle on it, kept on the card.
const sideOf = (X) => { const b = winEl(X), c = X.winCard, mid = b.x + WIN.w / 2; return c.r - mid >= mid - c.l ? 1 : -1; };
const beside = (X, s, off) => Math.max(X.winCard.l + 16, Math.min(X.winCard.r - 16, winEl(X).x + WIN.w / 2 + s * off));
const winEl = (X) => { const b = firstBox(X.H.win); if (!b) throw STOP; return b; };
const setWin = (X, more) => { Object.assign(X.H.win.data, more); DECOR.redraw(X.H.win); };
const setTree = (X, more) => { if (X.H.tree) { Object.assign(X.H.tree.data, more); DECOR.redraw(X.H.tree); } };
function turnTwig(X, i, deg = 6) {
  const el = winEl(X).el.querySelector(`[data-twig="${i}"]`);
  if (el) X.run.fx(el, [{ transform: "rotate(0deg)" }, { transform: `rotate(${deg}deg)` }, { transform: `rotate(${-deg / 2}deg)` }, { transform: "rotate(0deg)" }], { duration: 1400 });
}
const mark = (X, k, v) => diaryMark(X.D, k, v);

// ---- the scenes
// Cut one twig from the tree, k counting from 0; → the outdoor person gone.
async function cutAtTree(X, k) {
  const { C, S } = X, c = X.treeCard, box = firstBox(X.H.tree);
  if (!box) return true;
  const a = who(X, true), y = c.top - (c.cap ? 2 : 0), gripX = box.x + SHOOT[k] * 2;
  const d = faceWith(k), x = gripX - d * 13; // the twig's branches reach ahead, clear of the head
  await arrive(X, a, c, y, x, -d);
  C.pose(a, F.pocket, d);
  const sh = hold(a, S.shears, 0, F.pocket, 4, 6, "shears");
  await $(C.wait(700));
  C.pose(a, F.draw, d);
  snap(sh, HAND[F.draw], 4, 6);
  await $(C.wait(250));
  C.pose(a, F.cut, d);
  snap(sh, BACK[F.cut], 2, 4);
  await $(C.wait(300));
  // the shoot: the hand's picture comes over the tree's, and then the tree lets go of it
  const [gx, gy] = gripOf(k, CARRY[k]);
  const t = TW[k], tw = twigIn(X, a, k, F.cut, CARRY[k]);
  const at = local(a, box.x + (SHOOT[k] - t.foot) * 2, box.y + SHOOT_Y * 2, t.w * 2);
  tw.style.left = `${at[0]}px`; tw.style.top = `${at[1]}px`; tw.sfAt = at;
  await $(C.wait(300));
  setTree(X, { gone: k + 1 });
  await $(C.wait(700));
  for (let i = 0; i < 4; i++) { setFrame(sh, S.shears, i % 2 ? 0 : 1); await $(C.wait(260)); }
  await toHand(X, tw, F.cut, gx, gy, 600); // it comes away in the hand
  await $(C.wait(500));
  C.pose(a, F.stow1, d);
  snap(tw, HAND[F.stow1], gx, gy);
  snap(sh, BACK[F.stow1], 4, 6);
  await $(C.wait(250));
  C.pose(a, F.stow, d);
  snap(sh, BACK[F.stow], 4, 6);
  await $(C.wait(400));
  await $(C.move(sh, [{ transform: sh.style.transform, opacity: 1 }, { transform: sh.style.transform, opacity: 0 }], 300));
  sh.remove();
  a.carry = F.carry;
  await goOff(X, a, c, 1);
  return true;
}
async function cut(X) {
  const { C, S, P } = X, k = P.twigs, c = X.winCard;
  if (X.H.tree && X.treeCard) await cutAtTree(X, k);
  await $(C.wait(500));
  const b = winEl(X), y = c.top - (c.cap ? 2 : 0), t = TW[k];
  const a = who(X, false), slot = b.x + FOOT[k] * 2, s = -faceWith(k), x = slot + s * 13;
  a.carry = F.carry;
  let tw;
  await arrive(X, a, c, y, x, s, () => { C.pose(a, F.hold, -s); tw = twigIn(X, a, k, F.hold, CARRY[k]); });
  C.pose(a, F.reach, -s);
  const [gx, gy] = gripOf(k, CARRY[k]);
  await toHand(X, tw, F.reach, gx, gy, 300);
  letGo(tw);
  // to the vase, its foot in its place
  await toScreen(X, a, tw, b.x + (FOOT[k] - t.foot) * 2, b.y + TWIG_Y * 2, t.w * 2, 900);
  letGo(tw);
  await $(C.wait(250));
  setWin(X, { twigs: k + 1 });
  mark(X, "twigs", k + 1);
  tw.remove();
  a.carry = null;
  await $(C.wait(600));
  C.pose(a, F.stand, -s);
  await walkTo(X, a, beside(X, s, 48), -s); // a step back, a look
  await $(C.wait(1200));
  await walkTo(X, a, slot + s * 14, -s);
  C.pose(a, F.reach, -s);
  await $(C.wait(300));
  turnTwig(X, k, 7);
  await $(C.wait(1300));
  C.pose(a, F.stand, -s);
  await $(C.wait(500));
  await goOff(X, a, c, s);
  return true;
}
async function tag(X) {
  const { C, S, P } = X, i = P.tags, c = X.winCard, b = winEl(X), y = c.top - (c.cap ? 2 : 0);
  // the left tag from the left, the right one from the right
  let s = i ? 1 : -1;
  const sx = b.x + (TAG_AT[i][0] + 2) * 2;
  let x = s > 0 ? sx + 12 : sx - 12;
  if (x - 16 < c.l || x + 16 > c.r) { s = -s; x = s > 0 ? sx + 12 : sx - 12; }
  const a = who(X, false);
  let tg;
  a.carry = F.carry;
  await arrive(X, a, c, y, x, s, () => { C.pose(a, F.hold, -s); tg = hold(a, S.tag, 0, F.hold, 3, 0, "tag"); });
  C.pose(a, F.tie, -s);
  await toHand(X, tg, F.tie, 3, -6, 500);
  await toScreen(X, a, tg, b.x + TAG_AT[i][0] * 2, b.y + TAG_AT[i][1] * 2, 8, 900);
  await $(C.wait(1200));
  C.pose(a, F.tie, -s);
  await $(C.wait(800));
  setWin(X, { tags: i + 1 });
  mark(X, "tags", i + 1);
  tg.remove();
  a.carry = null;
  C.pose(a, F.stand, -s);
  const el = winEl(X).el.querySelector(`[data-tag="${i}"]`);
  if (el) X.run.fx(el, [{ transform: "scaleX(1)" }, { transform: "scaleX(-1)" }, { transform: "scaleX(1)" }], { duration: 1800, easing: "ease-in-out" });
  await $(C.wait(2200));
  await goOff(X, a, c, s);
  return true;
}
// The person comes with the jug and tips it; the water rises to `level`.
async function pour(X, level) {
  const { C, S } = X, c = X.winCard, b = winEl(X), y = c.top - (c.cap ? 2 : 0);
  const a = who(X, false), s = sideOf(X), x = beside(X, s, 20);
  // the jug as worn: facing left its mirrored frames, the grip on the far side
  const f0 = s > 0 ? 2 : 0, gx = s > 0 ? 10 : 2;
  let jg;
  a.carry = F.carry;
  await arrive(X, a, c, y, x, s, () => { C.pose(a, F.hold, -s); jg = hold(a, S.jug, f0, F.hold, gx, 6, "jug"); });
  C.pose(a, F.pour, -s);
  await toHand(X, jg, F.pour, gx, 6, 600);
  await $(C.wait(300));
  setFrame(jg, S.jug, f0 + 1);
  // the stream, from the spout into the vase
  const sx = x - s * 20, mid = b.x + 34, top = y - 44 + 2 * HAND[F.pour][1] + 6, end = b.y + 52;
  const stream = document.createElement("div");
  stream.dataset.btStream = "";
  stream.style.cssText = `position:fixed;left:${Math.round(Math.min(sx, mid))}px;top:${Math.round(top)}px;width:${Math.max(2, Math.round(Math.abs(sx - mid)))}px;height:2px;background:#6fa9d6`;
  const drop = document.createElement("div");
  drop.style.cssText = `position:absolute;${s > 0 ? "left" : "right"}:0;top:0;width:2px;height:${Math.max(2, Math.round(end - top))}px;background:#6fa9d6`;
  stream.appendChild(drop);
  X.streams.add(stream);
  X.run.stage.appendChild(stream);
  X.run.fx(stream, [{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
  await $(C.wait(900));
  setWin(X, { water: level });
  mark(X, "water", level);
  await $(C.wait(700));
  stream.remove();
  setFrame(jg, S.jug, f0);
  await $(C.wait(400));
  C.pose(a, F.hold, -s);
  await toHand(X, jg, F.hold, gx, 6, 400);
  return { a, s };
}
async function fill(X) {
  const { C, P } = X, c = X.winCard;
  for (let level = P.water + 1; level <= 2; level++) {
    const { a, s } = await pour(X, level);
    await goOff(X, a, c, s);
    await $(C.wait(700));
  }
  return true;
}
async function topUp(X) {
  const { C } = X, c = X.winCard, { a, s } = await pour(X, 3);
  await walkTo(X, a, beside(X, s, 46), -s); // a look out through the pane, the jug still in the hand
  C.pose(a, F.hold, -s);
  await $(C.wait(2400));
  await goOff(X, a, c, s);
  return true;
}
async function bud(X) {
  const { C, P } = X, c = X.winCard, y = c.top - (c.cap ? 2 : 0), a = who(X, false), s = sideOf(X);
  await arrive(X, a, c, y, beside(X, s, 46), s);
  await $(C.wait(1800));
  for (let k = P.bud + 1; k <= 2; k++) { setWin(X, { bud: k }); mark(X, "bud", k); await $(C.wait(1800)); }
  await walkTo(X, a, beside(X, s, 30), -s);
  C.pose(a, F.bend, -s);
  await $(C.wait(2400));
  C.pose(a, F.stand, -s);
  await $(C.wait(1200));
  await goOff(X, a, c, s);
  return true;
}
async function straighten(X) {
  const { C, P } = X, c = X.winCard, b = winEl(X), y = c.top - (c.cap ? 2 : 0), a = who(X, false);
  const i = P.twigs > 1 ? 1 : 0;
  const s = sideOf(X);
  await arrive(X, a, c, y, b.x + FOOT[i] * 2 + s * 14, s);
  C.pose(a, F.reach, -s);
  await $(C.wait(500));
  turnTwig(X, i, -6);
  await $(C.wait(1700));
  C.pose(a, F.stand, -s);
  await $(C.wait(1200));
  await goOff(X, a, c, s);
  return true;
}
async function frame(X) {
  const { C } = X, c = X.winCard, y = c.top - (c.cap ? 2 : 0), a = who(X, false), s = sideOf(X);
  await arrive(X, a, c, y, beside(X, s, 45), s);
  C.pose(a, F.rest, -s);
  await $(C.wait(4500));
  C.pose(a, F.stand, -s);
  await goOff(X, a, c, s);
  return true;
}
// In the coat past the tree, a look up into it.
async function walk(X) {
  const { C } = X, c = X.treeCard, box = X.H.tree && firstBox(X.H.tree);
  if (!box || !c) return frame(X);
  const a = who(X, true), y = c.top - (c.cap ? 2 : 0), x = Math.min(c.r - 16, box.x + 98);
  await arrive(X, a, c, y, x, 1);
  C.pose(a, F.stand, -1);
  await $(C.wait(600));
  C.pose(a, F.up, -1);
  await $(C.wait(3500));
  C.pose(a, F.stand, -1);
  await $(C.wait(400));
  await walkTo(X, a, Math.max(c.l + 16, box.x + 16), -1);
  await goOff(X, a, c, -1);
  return true;
}
const SCENES = { fill, cut, tag, "top-up": topUp, bud, straighten, frame, walk };

// Without a card for the window: along the bottom of the screen, with what
// the part of the day has in hand.
async function along(X, side) {
  const { C, S, P } = X, k = P.cell;
  const what = k === 0 ? "jug" : k <= 2 ? "twig" : "bunch";
  const a = who(X, what === "twig");
  a.carry = what === "bunch" ? F.bothWalk : F.carry;
  C.place(a, side > 0 ? -40 : innerWidth + 40, innerHeight - 2, side);
  if (what === "twig") twigIn(X, a, 0, F.hold, CARRY[0]); // leaning forward whichever way it walks
  else if (what === "jug") hold(a, S.jug, side > 0 ? 0 : 2, F.hold, side > 0 ? 2 : 10, 6, "jug");
  else hold(a, S.bunch, 0, F.both, 22, 38, "bunch");
  const ms = Math.min(40000, ((innerWidth + 80) / (X.look.hurry ? 105 : 70)) * 1000);
  return C.stroll(a, side, ms);
}

async function barbara(run, ctx) {
  const S = sprites(), H = run.bt || (run.bt = { win: null, tree: null, seq: 0 });
  const D = diaryOf(run, "btDate");
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), wx = weatherOf(ctx);
  // what the part of the day has at least is seen from now on: nothing goes back
  D.st = { ...D.st, water: P.water, twigs: P.twigs, tags: P.tags };
  const state = { win: { wx, water: P.water, room: P.scene === "cut" ? P.twigs + 1 : P.twigs, twigs: P.twigs, tags: P.tags, bud: P.bud }, tree: { wx, gone: P.twigs } };
  const X = { run, ctx, S, H, P, D, wx, look: LOOKS.of(ctx), inLook: LOOKS.of(ctx, { indoor: true }), streams: new Set() };
  const halt = () => X.streams.forEach((s) => s.remove());
  if (!stage(run, H, state)) {
    const side = H.seq++ % 2 ? -1 : 1;
    await castPass(run, { side, legs: null, stand: F.stand }, async (C) => along({ ...X, C }, side));
    return run.sleep(2500);
  }
  const winBox = firstBox(H.win), treeBox = H.tree && firstBox(H.tree);
  X.winCard = winBox.card;
  X.treeCard = treeBox ? treeBox.card : null;
  const c = X.winCard;
  let scene = P.scene;
  if (scene === "quiet") {
    const forms = quietForms(P.twigs, !!X.treeCard);
    scene = forms[(D.st.q || 0) % forms.length];
    diaryMark(D, "q", (D.st.q || 0) + 1);
  }
  H.win.data.scene = scene;
  await castPass(run, { legs: [{ c, x0: c.l + 16, x1: c.r - 16, y: c.top }], stand: F.stand, halt }, async (C) => {
    try { await SCENES[scene]({ ...X, C }); } finally { halt(); }
  });
  return run.sleep(1800);
}

defineSeason({
  id: "barbaratag-de",
  name: "Barbaratag",
  since: "0.3.4",
  version: 2,
  aka: ["Barbarazweige"],
  cultures: ["germany"],
  region: "nationwide",
  date: DATE.fixed(12, 4),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: barbara,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "morning" },
    actor: { name: "the person", select: '[data-sf-actor="person"]' },
    decor: { name: "the window", id: "bt-window", min: 1 },
  },
  internals: { plan, snowRuns, CARRY, faceWith, MOUTH, weatherOf, quietForms, choose, ART, F, HAND, LEAST, TW, FOOT, TAG_AT, SHOOT, TWIG_Y, SHOOT_Y, WIN, TREE, WIN_CARD, TREE_CARD, windowHtml, treeHtml },
});
} // end of the show's own code
}
