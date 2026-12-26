// Skyfolk 0.3.4, show file "bele-poklade-rs": built from src/seasons/bele-poklade-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "bele-poklade-rs";
export const helpers = ["diary","embers","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LIT, LOOKS, PAL, STOP, castPass, cell, defineSeason, diaryMark, diaryOf, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, frameHtml, glowHtml, grid, lazyArt, onCardEl, orthodoxEaster, out, ownCard, pen, pickCard, propLeg, propLive, propSet, px, safe, snowTop, sweat } = K;
{ // the show's own code
// bele-poklade-rs: Bele poklade, the last Sunday before the great Easter fast (Serbia; one day: in the small hours a mother makes a paper mask, at dawn straw is heaped, in the morning the children put their masks on and dance, in the afternoon they go to the gate with baskets and are given eggs while the young push a swing, at dusk the straw burns down to embers and a young man and a young woman jump it, in the evening the masks go back on the fence)
//
// The masks are paper with a short row of bean teeth and a wool moustache,
// or an orange cloth over the face; the coats are big and bright. plan(ctx, st)
// picks the scene from the time of day alone and reads the date's marks, so
// nothing runs backwards within a date: mask made, hung, worn, hung again;
// heap small, half, full, embers, dim; basket empty, filled. The small
// hours, dawn, the evening homecoming, who builds the heap and the swing and
// all the weather are the show's own.
//
// Three things stand on cards (the yard with fence and gate, the straw heap,
// the swing), each box wide enough to hold the standing places, laid out
// from the closed end towards the side of the card with more room. A swing
// with no card of its own shares one box with the yard, side by side, or is
// left out. With no card to stand on, the same things stand along the
// bottom of the screen.

// ---- art
const BP = {
  ...PAL, ...EMBER,
  M: "#f4e7c8", // paper of a mask
  m: "#4a3426", // wool moustache
  n: "#ffffff", // bean teeth
  R: "#d63a33", B: "#2d6fc4", Y: "#f2c443", G: "#3f9a4a", O: "#f08c3c", V: "#8e5bb5",
  S: "#e8c35a", T: "#b88a2e", // straw
  W: "#a8763f", w: "#7a5230", // wood
  c: "#d9b46a", // rope
  H: "#c9c4bc",
};

// ---- the children, 14 × 18: paper mask or cloth over the face, a big coat
const CW = 14, CH = 18;
// hood: two walk frames seen with the hood up and the face turned away
const CF = { walk: 0, jump: 4, stand: 5, back: 6, hood: 7 };
function childPose(name, o) {
  const g = grid(CW, CH), [P, H, V] = pen(g);
  const hood = name[0] === "h", pose = hood ? name.slice(1) : name;
  const up = pose === "jump", back = pose === "back" || hood;
  // the scarf round the head
  H(4, 9, 0, o.scarf); H(3, 10, 1, o.scarf); V(1, 3, 7, o.scarf); V(12, 3, 7, o.scarf); H(2, 11, 2, o.scarf);
  P(6, 0, "R"); P(7, 0, "R");
  if (back) { for (let y = 3; y <= 8; y++) H(2, 11, y, o.scarf); H(5, 8, 9, o.scarf); }
  else {
    const face = o.cloth ? "O" : "M";
    H(3, 10, 2, face);
    for (let y = 3; y <= 7; y++) H(2, 11, y, face);
    H(3, 10, 8, face);
    V(4, 3, 4, "k"); V(9, 3, 4, "k");
    if (o.cloth) { H(4, 9, 7, "Y"); }
    else {
      H(2, 11, 6, o.stache); P(1, 7, o.stache); P(2, 7, o.stache); P(11, 7, o.stache); P(12, 7, o.stache);
      P(5, 7, "R"); P(6, 7, "n"); P(7, 7, "n"); P(8, 7, "R"); H(6, 7, 8, "R");
    }
  }
  for (let y = 9; y <= 15; y++) H(3, 10, y, o.coat);
  H(5, 8, 9, o.patch); H(3, 5, 12, o.patch); H(8, 10, 13, o.patch); H(3, 10, 15, o.patch);
  if (up) { V(1, 6, 10, o.coat); V(2, 8, 11, o.coat); V(11, 8, 11, o.coat); V(12, 6, 10, o.coat); P(3, 10, o.coat); P(10, 10, o.coat); }
  else { V(1, 10, 14, o.coat); V(2, 9, 14, o.coat); V(11, 9, 14, o.coat); V(12, 10, 14, o.coat); }
  const feet = (a, b) => { H(a, a + 2, 17, "a"); H(b, b + 2, 17, "a"); H(a + 1, a + 2, 16, "a"); H(b, b + 1, 16, "a"); };
  if (pose === "walk0") feet(2, 9);
  else if (pose === "walk2") feet(4, 7);
  else if (up) { H(3, 5, 16, "a"); H(8, 10, 16, "a"); }
  else feet(3, 8);
  return out(g);
}
const childSheet = (o) => ["walk0", "walk1", "walk2", "walk3", "jump", "stand", "back", "hwalk0", "hwalk2"].map((p) => childPose(p, o));
// name: the actor's name, written out for the self-test's check
const KIDS = {
  "child-a": { name: "child-a", coat: "R", patch: "Y", scarf: "B", stache: "k" },
  "child-b": { name: "child-b", coat: "Y", patch: "B", scarf: "R", stache: "m" },
  "child-c": { name: "child-c", coat: "G", patch: "V", scarf: "Y", cloth: true },
};

// ---- the grown-ups, 14 × 19: village clothes of today
const AW = 14, AH = 19;
const AF = { walk: 0, jump: 4, stand: 5, bow: 6, hold: 7, hand: 8 };
function grown(pose, o) {
  const g = grid(AW, AH), [P, H, V] = pen(g);
  const bow = pose === "bow";
  const dx = bow ? 3 : 0, dy = bow ? 4 : 0;
  // head
  H(5 + dx, 8 + dx, dy, "h"); H(4 + dx, 9 + dx, 1 + dy, "h"); P(4 + dx, 2 + dy, "h"); H(5 + dx, 9 + dx, 2 + dy, "s");
  P(4 + dx, 3 + dy, "h"); H(5 + dx, 9 + dx, 3 + dy, "s"); P(8 + dx, 3 + dy, "k"); P(4 + dx, 4 + dy, "h"); H(5 + dx, 8 + dx, 4 + dy, "s");
  if (o.stache) H(7 + dx, 9 + dx, 4 + dy, o.stache);
  if (o.scarf) { V(3 + dx, 2 + dy, 6 + dy, "h"); P(10 + dx, 1 + dy, "h"); }
  H(6 + dx, 7 + dx, 5 + dy, "s");
  // body
  if (bow) { H(5, 11, 9, "J"); H(4, 10, 10, "J"); H(4, 9, 11, "J"); H(4, 8, 12, "J"); }
  else for (let y = 6; y <= 11; y++) H(4, 9, y, "J");
  if (pose === "hold") { H(9, 12, 8, "J"); P(13, 8, "s"); V(4, 7, 11, "J"); P(4, 11, "s"); }
  else if (pose === "hand") { H(9, 11, 6, "J"); P(12, 5, "s"); P(13, 5, "s"); V(4, 7, 11, "J"); P(4, 11, "s"); }
  else if (pose === "jump") { V(3, 3, 8, "J"); P(3, 2, "s"); V(10, 3, 8, "J"); P(10, 2, "s"); }
  else if (bow) { V(11, 10, 13, "J"); P(11, 14, "s"); }
  else { V(3, 7, 11, "J"); P(3, 12, "s"); V(10, 7, 11, "J"); P(10, 12, "s"); }
  if (o.skirt) { H(4, 9, 12, "L"); H(3, 10, 13, "L"); H(3, 10, 14, "L"); H(2, 11, 15, "L"); }
  else { H(4, 9, 12, "L"); H(4, 9, 13, "L"); }
  const top = o.skirt ? 16 : 14;
  const leg = (x, y0 = top) => { V(x, y0, 17, "K"); V(x + 1, y0, 17, "K"); H(x, x + 2, 18, "a"); };
  if (pose === "walk0") { leg(2); leg(9); }
  else if (pose === "walk2") { leg(6); }
  else if (pose === "jump") { V(3, top, 16, "K"); V(4, top, 16, "K"); V(9, top, 16, "K"); V(10, top, 16, "K"); H(2, 4, 17, "a"); H(9, 11, 17, "a"); }
  else { leg(4); leg(8); }
  return out(g);
}
const grownSheet = (o) => ["walk0", "walk1", "walk2", "walk3", "jump", "stand", "bow", "hold", "hand"].map((p) => grown(p, o));
const pal = (h, J, L, K) => ({ ...BP, h, J, L, K });
const MOTHER = grownSheet({ skirt: true, scarf: true }), MAN = grownSheet({}), ELDER = grownSheet({ stache: "n" }), GIRL = grownSheet({ skirt: true });
const GROWN = {
  mother: [MOTHER, pal(PAL.d, "#4a7fc0", "#8e5bb5", PAL.s)],
  father: [MAN, pal(PAL.a, "#3f9a4a", "#5d5348", "#5d5348")],
  grandfather: [ELDER, pal("#e8e4da", "#8a6a48", "#4d4640", "#4d4640")],
  youngman: [MAN, pal(PAL.b, "#d9623a", "#2d5ea8", "#2d5ea8")],
  youngwoman: [GIRL, pal("#7a4420", "#f6f6f2", "#d63a33", PAL.s)],
};

// ---- the yard: fence with three pegs, and the gate (shut, open)
function fence() {
  const g = grid(26, 20), [, H, V] = pen(g);
  for (let x = 1; x <= 24; x += 4) { V(x, 5, 19, "W"); V(x + 1, 5, 19, "w"); }
  H(0, 25, 8, "W"); H(0, 25, 15, "W");
  return out(g);
}
function gate(open) {
  const g = grid(16, 24), [P, H, V] = pen(g);
  V(0, 3, 23, "w"); V(1, 3, 23, "W"); V(14, 3, 23, "W"); V(15, 3, 23, "w");
  H(1, 14, 0, "R"); H(0, 15, 1, "R"); H(0, 15, 2, "d");
  if (open) { V(3, 7, 22, "W"); V(4, 8, 21, "w"); }
  else {
    for (let x = 3; x <= 12; x += 3) V(x, 7, 22, "W");
    H(2, 13, 9, "w"); H(2, 13, 19, "w");
    for (let i = 0; i < 9; i++) P(3 + i, 18 - i, "w");
  }
  return out(g);
}
// a mask on a peg (paper, wool moustache, bean teeth) and the cloth one
function maskArt(cloth, stache) {
  const g = grid(10, 11), [P, H, V] = pen(g);
  P(4, 0, "R"); P(5, 0, "R"); H(3, 6, 1, cloth ? "O" : "M");
  for (let y = 2; y <= 8; y++) H(1, 8, y, cloth ? "O" : "M");
  H(2, 7, 9, cloth ? "O" : "M"); H(3, 6, 10, cloth ? "O" : "M");
  V(3, 3, 4, "k"); V(6, 3, 4, "k");
  if (cloth) H(2, 7, 8, "Y");
  else { H(1, 8, 6, stache); P(0, 7, stache); P(1, 7, stache); P(8, 7, stache); P(9, 7, stache); P(3, 7, "R"); P(4, 7, "n"); P(5, 7, "n"); P(6, 7, "R"); H(4, 5, 8, "R"); }
  return out(g);
}
const MASKS = [maskArt(false, "k"), maskArt(false, "m"), maskArt(true)];
// a basket: empty, some eggs, full (eggs above the rim, one red sweet)
function basket(n) {
  const g = grid(8, 7), [P, H, V] = pen(g);
  H(3, 4, 0, "w"); V(2, 1, 2, "w"); V(5, 1, 2, "w");
  if (n > 0) { H(1, 3, 2, "n"); P(2, 1, "n"); }
  if (n > 1) { H(3, 4, 2, "n"); H(3, 4, 1, "n"); P(6, 2, "R"); P(5, 2, "n"); }
  H(0, 7, 3, "W"); H(0, 7, 4, "l"); H(1, 6, 5, "W"); H(2, 5, 6, "w");
  return out(g);
}
const BASKETS = [basket(0), basket(1), basket(2)];
const EGG = [[".nn.", "nnnn", "nnnn", ".nn."]];
const BUNDLE = [["S.S.S.S.S", ".STSTSTS.", "..STSTS..", "..wwwww..", "..STSTS..", ".STSTSTS.", "S.S.S.S.S"]];

// ---- the straw heap, 22 × 14: 0 small, 1 half, 2 full, 3 burning low,
// 4 embers, 5 dim embers, 6-8 the first three under snow
const HW = 22, HH = 14;
function heap(n, snow) {
  const g = grid(HW, HH), [P, H] = pen(g);
  const cone = (h, half) => {
    for (let i = 0; i < h; i++) {
      const y = HH - 1 - i, r = Math.max(1, Math.round(half * (1 - i / h)));
      for (let x = 11 - r; x < 11 + r; x++) P(x, y, (x + i) % 3 ? "S" : "T");
      if (i % 2 === 0) { P(11 - r - 1, y - 1, "S"); P(11 + r, y - 1, "S"); }
    }
    P(10, HH - 1 - h, "S"); P(12, HH - 2 - h, "S");
    if (snow) { H(9, 12, HH - h, "n"); H(9, 12, HH + 1 - h, "n"); H(10, 11, HH - 1 - h, "n"); H(6, 9, HH - Math.ceil(h / 2), "n"); H(12, 15, HH - Math.ceil(h / 2), "n"); H(3, 5, HH - 2, "n"); H(16, 18, HH - 2, "n"); }
  };
  if (n === 0) cone(4, 6);
  else if (n === 1) cone(7, 8);
  else if (n === 2) cone(11, 10);
  else {
    const dim = n === 5;
    H(2, 19, 13, "A"); H(3, 18, 12, "A");
    if (!dim) { H(5, 16, 11, "A"); P(7, 10, "T"); P(14, 10, "T"); H(9, 12, 10, "A"); }
    if (!dim) { H(4, 17, 12, "E"); for (const x of [6, 9, 13, 16]) P(x, 12, "F"); } else for (const x of [6, 11, 15]) P(x, 12, "E");
    for (const x of dim ? [9] : [7, 10, 14]) P(x, 11, "F");
    if (!dim) P(10, 13, "F");
    // low tips, under 8 px on the screen, only while nobody is near
    if (n === 3) for (const [x, y] of [[7, 9], [8, 8], [11, 8], [11, 7], [14, 9], [15, 8]]) P(x, y, y < 9 ? "F" : "E");
  }
  return out(g);
}
const HEAPS = [heap(0), heap(1), heap(2), heap(3), heap(4), heap(5), heap(0, true), heap(1, true), heap(2, true)];
const HEAP_STATES = { small: 0, half: 1, full: 2, flames: 3, embers: 4, dim: 5, snowSmall: 6, snowHalf: 7, snowFull: 8 };

// ---- the swing: the posts, and the rig that turns (ropes and board, empty
// or with the young woman on it)
function posts() {
  const g = grid(30, 31), [, H, V] = pen(g);
  H(1, 28, 0, "W"); H(1, 28, 1, "w"); V(2, 2, 30, "W"); V(3, 2, 30, "w"); V(26, 2, 30, "W"); V(27, 2, 30, "w");
  H(0, 5, 30, "w"); H(24, 29, 30, "w");
  return out(g);
}
function rig(girl) {
  const g = grid(14, 26), [P, H, V] = pen(g);
  V(2, 0, 20, "c"); V(11, 0, 20, "c");
  if (girl) {
    H(6, 8, 8, "b"); H(5, 9, 9, "b"); P(5, 10, "b"); H(6, 9, 10, "s"); P(8, 10, "k"); H(6, 8, 11, "s"); P(5, 11, "b");
    for (let y = 12; y <= 18; y++) H(5, 9, y, "n");
    H(9, 11, 14, "s"); H(4, 11, 19, "R"); H(4, 12, 20, "R"); V(12, 21, 24, "s"); H(11, 13, 25, "a");
  }
  H(1, 12, 21, "R"); H(1, 12, 22, "d");
  return out(g);
}
const POSTS = [posts()], RIGS = [rig(false), rig(true)];

const A = (frames, o) => ({ frames, pal: BP, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(KIDS).map(([k, o]) => [k, A(childSheet(o))])),
  ...Object.fromEntries(Object.entries(GROWN).map(([k, [frames, p]]) => [k, A(frames, { pal: p })])),
  kidSnow: A(snowTop(childSheet(KIDS["child-a"]), { rel: true }), { ring: false }),
  grownSnow: A(snowTop(MOTHER, { rel: true }), { ring: false }),
  girlSnow: A(snowTop(GIRL, { rel: true }), { ring: false }),
  manSnow: A(snowTop(MAN, { rel: true }), { ring: false }),
  fence: A([fence()]), gate: A([gate(false), gate(true)]), masks: A(MASKS), baskets: A(BASKETS), egg: A(EGG), bundle: A(BUNDLE),
  heap: A(HEAPS), posts: A(POSTS), rig: A(RIGS),
};
const sprites = lazyArt(ART);

// ---- the plan
const SCENES_BY_CELL = ["masks", "straw", "dress", "visit", "jump", "home"];
// The unlit heap's states as it is built (under snow: the snowy frames).
const HEAP_UP = ["small", "half", "full"];
const heapName = (u, snow) => (snow ? `snow${u[0].toUpperCase()}${u.slice(1)}` : u);
// The state of the things for someone who opens the page at this time of
// day, with the marks the date has already set (st).
function plan(ctx, st, narrow = false) {
  const s = st || {}, c = cell(ctx), f = ctx.family, snow = f === "snow";
  const u = ["small", s.bundles2 ? "full" : s.bundles ? "half" : "small", "full", "full"][c];
  return {
    scene: SCENES_BY_CELL[c],
    fence: [s.hungAll ? 3 : s.hung ? 2 : 1, 3, s.dressed ? 0 : 3, 0, 0, s.home ? 3 : 0][c],
    basket: [0, s.basket ? 1 : 0, 1, 1, 1, s.handed ? 2 : 1][c],
    heap: c < 4 ? heapName(u, snow) : c === 4 ? (s.lit ? "embers" : "flames") : "dim",
    swing: ["posts", "posts", "rope", "use", "still", "still"][c],
    visitors: narrow ? 2 : 3,
    snow, swayDeg: f === "storm" || f === "exceptional" ? 6 : f === "rain" ? 8 : 16,
    glow: f === "snow" ? 34 : f === "fog" ? 58 : 44,
  };
}

// ---- the three things: their sizes and contents
const SIZE = { yard: [236, 52], heap: [200, 44], swing: [130, 66] };
// On a card the yard shares with the swing, both stand in one box: the
// swing at the closed end, then a gap, then the yard, so they never meet.
const SHARED = SIZE.swing[0] + 12;
// the swing's posts and rig, px from the closed end of its box
const POST_U = 31, RIG_U = 47;
const yardW = (n) => (n > 2 ? SIZE.yard[0] : 202);
// the standing places, px from the closed end of the yard
const HOST = 112, PLACES = [150, 184, 218];
const PEGS = [4, 22, 40];
// Which way a box opens: towards the side of its card with more room.
const openOf = (x, w, card) => (card && x + w / 2 > (card.l + card.r) / 2 ? -1 : 1);
// left px of a piece `pw` wide at u (its left edge) in a box w wide
const at = (u, pw, w, open) => (open > 0 ? u : w - u - pw);
// off: px of the box before the yard's closed end (the swing's, when shared)
function yardHtml(S, d, w, h, open, off = 0) {
  const x = (u, pw) => at(off + u, pw, w, open);
  let s = frameHtml(S.fence, 0, x(0, S.fence.w), h - S.fence.h, { attrs: "data-fence" });
  s += frameHtml(S.gate, d.open ? 1 : 0, x(62, S.gate.w), h - S.gate.h, { attrs: "data-gate", flip: open < 0 });
  for (let i = 0; i < d.fence; i++) s += frameHtml(S.masks, i, x(PEGS[i], S.masks.w), h - S.fence.h + 6, { attrs: `data-mask="${i}"` });
  if (d.basket >= 0) s += frameHtml(S.baskets, d.basket, x(44, S.baskets.w), h - S.baskets.h, { attrs: "data-basket" });
  return s;
}
// The swing mirrors with its box, so the pusher's place (u 108) is always
// clear of the posts.
function swingHtml(S, d, w, h, open = 1) {
  let s = frameHtml(S.posts, 0, at(POST_U, S.posts.w, w, open), h - S.posts.h, { attrs: "data-posts" });
  if (d.state === "posts") return s;
  const top = h - S.posts.h + 4;
  return s + `<div data-rig="${d.state}" style="position:absolute;left:${Math.round(at(RIG_U, S.rig.w, w, open))}px;top:${top}px;width:${S.rig.w}px;height:${S.rig.h}px;transform-origin:50% 0">${frameHtml(S.rig, d.state === "use" ? 1 : 0, 0, 0, { attrs: "data-seat", flip: open < 0 })}</div>`;
}
const bothHtml = (S, d, w, h, open) => swingHtml(S, d, w, h, open) + yardHtml(S, d, w, h, open, SHARED);
function swingMove(run, el, d) {
  const rigEl = el.querySelector("[data-rig]");
  if (!rigEl || d.state !== "use") return;
  const a = run.fx(rigEl, [{ transform: `rotate(${-d.deg}deg)` }, { transform: `rotate(${d.deg}deg)` }], { duration: 1300, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
  // by the page's clock, so that a box drawn anew (the gate opens beside it) swings on from where it was
  if (a) a.currentTime = (document.timeline.currentTime || 0) % 2600;
}

// ---- what stands, on cards or along the bottom edge
const WANT = { yard: (P) => ({ fence: P.fence, basket: P.basket, open: 0 }), swing: (P) => ({ state: P.swing, deg: P.swayDeg }) };
const boxSpec = (w, h) => ({ zone: "centre-top", w, h, inset: 6, sink: 2 });
// Is card c right above card h, where a jump over h passes?
const underArc = (c, h) => c.l < h.r && c.r > h.l && c.top < h.top && c.top > h.top - 180;
// Is card c right above or below card h, so close that figures on it would
// stand within 30 px of the embers?
const nearHeap = (c, h) => c.el !== h.el && c.l < h.r && c.r > h.l && Math.abs(c.top - h.top) < 90;
// The cards of the window: heap (room for a jump), yard, swing; null without
// them (then everything stands along the bottom edge).
function cardsFor(run, P) {
  const all = DECOR.forPass(run.owner), own = ownCard(run), yw = yardW(P.visitors);
  if (!all.length) return null;
  const pick = (w, room, avoid, list = all) => pickCard(list.filter((c) => c.room >= room), w, { own, avoid, room, spot: { zone: "centre-top", w: w - 8, h: room, inset: 6, sink: 2 } });
  const heapC = pick(SIZE.heap[0] + 8, 110, []);
  if (!heapC) return null;
  // nothing stands where a jumper's arc passes, over the heap's card
  const free = all.filter((c) => !underArc(c, heapC) && !nearHeap(c, heapC)), apart = all.filter((c) => !nearHeap(c, heapC));
  const yard = pick(yw + 8, 66, [heapC.el], free) || pick(yw + 8, 66, [heapC.el], apart);
  if (!yard) return null;
  const swing = pick(SIZE.swing[0] + 8, 68, [heapC.el, yard.el], free);
  if (swing) return { heap: heapC, yard, swing };
  // no card of its own: one box with the yard on a card wide enough for
  // both, else the swing is left out
  const both = pick(yw + SHARED + 12, 68, [heapC.el], free) || pick(yw + SHARED + 12, 68, [heapC.el], apart);
  return { heap: heapC, yard: both || yard, swing: both };
}
function deco(run, S, id, card, w, h, data, html, more) {
  return run.decorate({
    id: `bele-poklade-${id}`, ...boxSpec(w, h), at: 0.5, data,
    pick: onCardEl(card.el), grow: (b) => fadeIn(b, 900), leave: fadeOut,
    draw: (box) => {
      const open = openOf(box.x, box.w, box.card);
      box.el.dataset.open = open;
      box.el.innerHTML = html(S, box.data, box.w, box.h, open);
      if (more) more(box.el, box.data);
    },
  });
}
function layCards(run, S, P, M) {
  const c = cardsFor(run, P);
  if (!c) return false;
  if (!propLive(M.d.heap)) {
    M.d.heap = emberFire(run, c.heap, {
      id: "bele-poklade-heap", sprite: S.heap, frames: HEAP_STATES, lit: HEAPS, state: P.heap, glow: P.glow, glowMax: 58,
      glowAt: HEAP_GLOW(S), smokeAt: HEAP_SMOKE(S), w: SIZE.heap[0], h: SIZE.heap[1], at: 0.5, grow: (b) => fadeIn(b, 900), leave: fadeOut,
    });
  }
  const move = (el, d) => swingMove(run, el, d), yw = yardW(P.visitors);
  if (!propLive(M.d.yard)) {
    if (c.swing === c.yard) M.d.yard = M.d.swing = deco(run, S, "yard", c.yard, yw + SHARED, SIZE.swing[1], { ...WANT.yard(P), ...WANT.swing(P), shared: true }, bothHtml, move);
    else M.d.yard = deco(run, S, "yard", c.yard, yw, SIZE.yard[1], WANT.yard(P), yardHtml, null);
  }
  // a swing of its own only on another card than the yard's
  const yc = firstBox(M.d.yard);
  if (c.swing && c.swing !== c.yard && !propLive(M.d.swing) && !(yc && yc.card.el === c.swing.el)) {
    M.d.swing = deco(run, S, "swing", c.swing, SIZE.swing[0], SIZE.swing[1], WANT.swing(P), swingHtml, move);
  }
  return true;
}
// The glow on the embers' middle, the smoke from their top (painted px of
// the heap's sprite), the same on a card and along the bottom edge.
const HEAP_GLOW = (S) => [S.heap.w / 2, S.heap.h * 0.8], HEAP_SMOKE = (S) => [S.heap.w / 2, S.heap.h * 0.6];
// Along the bottom edge: what this scene needs, side by side, each a fixed
// element on the stage drawn like its box.
const NEEDS = { masks: ["yard", "heap", "swing"], straw: ["yard", "heap", "swing"], dress: ["yard", "heap", "swing"], visit: ["yard", "swing", "heap"], jump: ["heap", "yard", "swing"], home: ["yard", "heap", "swing"] };
function layEdge(run, S, P, M) {
  const sizes = { yard: yardW(P.visitors), heap: SIZE.heap[0], swing: SIZE.swing[0] };
  let used = 0;
  const show = [];
  for (const k of NEEDS[P.scene]) if (used + sizes[k] <= innerWidth) { show.push(k); used += sizes[k]; }
  const order = ["yard", "heap", "swing"].filter((k) => show.includes(k));
  const gap = (innerWidth - used) / (order.length + 1), foot = innerHeight - 2;
  let x = gap;
  for (const k of Object.keys(M.e)) if (!show.includes(k)) edgeGone(run, M, k);
  for (const k of order) {
    const w = sizes[k], h = SIZE[k][1];
    let e = M.e[k];
    const fresh = !e || !e.el.isConnected, was = e && !fresh ? e.el.style.transform : null;
    if (fresh) {
      const el = document.createElement("div");
      el.dataset.sfFixed = "";
      el.dataset.bpEdge = k;
      el.style.cssText = "position:absolute;left:0;top:0";
      run.stage.appendChild(el);
      e = M.e[k] = { el, data: k === "heap" ? { f: HEAP_STATES[P.heap], glow: P.glow } : WANT[k](P) };
      run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900 });
    }
    Object.assign(e, { x: Math.round(x), w, h, y: foot - h });
    e.el.style.transform = `translate(${e.x}px,${e.y}px)`;
    // one that stays but moves slides to its new place, never a jump
    if (was && was !== e.el.style.transform) run.fx(e.el, [{ transform: was }, { transform: e.el.style.transform }], { duration: 700, easing: "ease-in-out" });
    e.el.style.width = `${w}px`;
    e.el.style.height = `${h}px`;
    if (fresh) drawEdge(run, S, k, e);
    x += w + gap;
  }
  return true;
}
// A thing along the bottom edge that is no longer needed fades out.
function edgeGone(run, M, k) {
  const el = M.e[k].el, rm = () => el.remove();
  delete M.e[k];
  run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(rm, rm);
}
function drawEdge(run, S, k, e) {
  const d = e.data, open = openOf(e.x, e.w, { l: 0, r: innerWidth });
  e.el.dataset.open = open;
  if (k === "yard") e.el.innerHTML = yardHtml(S, d, e.w, e.h, open);
  else if (k === "swing") { e.el.innerHTML = swingHtml(S, d, e.w, e.h, open); swingMove(run, e.el, d); }
  else {
    e.el.innerHTML = `<div class="ember-g" style="position:absolute;left:0;top:0;width:${S.heap.w}px;height:${S.heap.h}px;transform:translate(${(e.w - S.heap.w) / 2}px,${e.h - S.heap.h}px);opacity:${litOf(d.f)}">${glowHtml(d.glow, ...HEAP_GLOW(S))}</div>${frameHtml(S.heap, d.f, (e.w - S.heap.w) / 2, e.h - S.heap.h, { cls: "ember-f" })}`;
  }
}
// The yard's element, wherever it stands.
const yardEl = (X) => { const b = X.edge ? X.M.e.yard : firstBox(X.M.d.yard); return b ? b.el : null; };
// The gate never changes in a cut: the old picture stays with the new for
// 300 ms, fading out over it as the gate opens, or lying under it while the
// shut one fades in, so that the posts stay solid.
function swingGate(X, data) {
  const gateOf = () => { const e = yardEl(X); return e && e.querySelector("[data-gate]"); };
  const was = gateOf();
  setYard(X, "yard", data); // drawn anew, in new elements on a card
  const now = gateOf();
  if (!was || !now || was === now) return;
  if (data.open) now.after(was);
  else now.before(was);
  const [top, from, to] = data.open ? [was, 1, 0] : [now, 0, 1];
  const a = X.run.fx(top, [{ opacity: from }, { opacity: to }], { duration: 300, fill: "forwards" });
  const done = () => { was.remove(); if (top === now) a.cancel(); };
  a.finished.then(done, done);
}
// Set data of the yard or the swing, wherever it stands.
function setThing(X, k, data) {
  const d = k === "yard" && (X.edge ? X.M.e.yard : X.M.d.yard);
  if (d && "open" in data && d.data.open !== data.open) return swingGate(X, data);
  return setYard(X, k, data);
}
function setYard(X, k, data) {
  const { run, M, S } = X;
  if (!X.edge) return propSet(run, M.d[k], data, false);
  const e = M.e[k];
  if (!e || Object.keys(data).every((key) => e.data[key] === data[key])) return;
  Object.assign(e.data, data);
  drawEdge(run, S, k, e);
}
// The heap to a state, always by a cross-fade: along the bottom edge as
// emberSet does it on a card, the new frame fades in over the old one, which
// goes only once the new one is fully there; a call during a fade waits.
const litOf = (f) => (LIT.test(HEAPS[f].join("")) ? 1 : 0);
function setHeap(X, state, ms = 2000) {
  const { run, M, S } = X;
  if (!X.edge) return emberSet(run, M.d.heap, state, ms);
  const e = M.e.heap, f = HEAP_STATES[state];
  if (!e) return Promise.resolve(true);
  const go = async () => {
    if (!e.el.isConnected || e.data.f === f) return true;
    const old = e.data.f, g = e.el.querySelector(".ember-g");
    e.data.f = f;
    e.el.insertAdjacentHTML("beforeend", frameHtml(S.heap, f, (e.w - S.heap.w) / 2, e.h - S.heap.h, { cls: "ember-f" }));
    const all = [...e.el.querySelectorAll(".ember-f")], nf = all.pop();
    run.fx(nf, [{ opacity: 0 }, { opacity: 1 }], { duration: ms });
    if (g) { g.style.opacity = litOf(f); run.fx(g, [{ opacity: litOf(old) }, { opacity: litOf(f) }], { duration: ms }); }
    const ok = await run.sleep(ms);
    all.forEach((o) => o.remove());
    return ok;
  };
  return (e.fade = (e.fade || Promise.resolve(true)).then(go));
}
// Where a thing stands now: { leg, x(u): screen x of u px from its closed
// end, open, mid }; null when it does not stand.
function thingAt(X, k) {
  const { run, M } = X;
  if (X.edge) {
    const e = M.e[k];
    if (!e) return null;
    const open = +e.el.dataset.open;
    return { open, leg: { c: null, x0: 0, x1: innerWidth, y: innerHeight - 2 }, lo: 16, hi: innerWidth - 16, x: (u) => (open > 0 ? e.x + u : e.x + e.w - u), mid: e.x + e.w / 2 };
  }
  const pl = propLeg(run, M.d[k], k === "heap" ? 110 : 56);
  if (!pl || !pl.box) return null;
  // the yard in a box shared with the swing starts after the swing
  const b = pl.box, open = openOf(b.x, b.w, b.card), off = k === "yard" && b.data.shared ? SHARED : 0;
  return { open, leg: pl.leg, lo: pl.leg.c.l + 16, hi: pl.leg.c.r - 16, x: (u) => (open > 0 ? b.x + off + u : b.x + b.w - off - u), mid: b.x + b.w / 2 };
}

// ---- the people
function person(X, who) {
  const { C, S, run, look } = X, kid = who in KIDS, k = look.hurry ? LOOKS.HURRY : 1;
  const snow = kid ? S.kidSnow : who === "youngwoman" ? S.girlSnow : who === "mother" ? S.grownSnow : S.manSnow;
  return C.actor(S[who], kid ? KIDS[who].name : who, {
    speed: 70 * k, cycle: 480 / k,
    dress: (el) => LOOKS.dress(run, el, look, {
      umbrella: kid ? [-14, -20] : [-12, -20], strips: { snow },
      glow: 80, sweat: !kid, mouth: kid ? null : [6, 10],
    }),
  });
}
// A child with its hood up and its face turned away (its mask is on the
// fence): it walks, lands and leaves in those frames only.
const hood = (a, on) => { a.hood = on; a.carry = on ? CF.hood : null; a.stand = on ? CF.back : CF.stand; };
// Would a fall from the top of the screen to x on T pass the heap (its box
// above T's leg, within 30 px of x either side)?
function overHeap(X, T, x) {
  const H = X.T && X.T.heap;
  if (!H || H === T || H.leg.y >= T.leg.y) return false;
  return Math.abs(x - H.mid) < SIZE.heap[0] / 2 + 30 + CW;
}
// An actor comes onto its place: a drop from above on the cards, a fade in
// along the bottom edge. → false once halted.
async function enter(X, a, T, x, d) {
  const to = Math.max(T.lo, Math.min(T.hi, x));
  if (!X.edge && !overHeap(X, T, to)) {
    const p = X.C.drop(a, T.leg, to, d);
    if (a.hood) pose(X, a, a.stand, d); // not the masked jump frame
    return p;
  }
  X.C.place(a, to, T.leg.y, d);
  X.C.pose(a, a.stand, d);
  return X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500);
}
const goOff = (X, a, d) => (X.edge ? X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500) : X.C.jump(a, d > 0 ? X.C.vw + a.w : -a.w, a.y + 100, 90, a.hood ? CF.back : undefined));
const pose = (X, a, f, d = a.d) => X.C.pose(a, f, d);
// fade: a thing taken up in front of the eyes comes in over 400 ms.
function carry(X, a, what, f, x, y, fade = false) {
  uncarry(a, what);
  const sp = X.S[what], el = a.el.fl;
  el.insertAdjacentHTML("beforeend", frameHtml(sp, f, x, y, { attrs: `data-look="${what}"` }));
  if (fade) X.run.fx(el.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
}
const uncarry = (a, what) => { const e = a.el.fl.querySelector(`[data-look="${what}"]`); if (e) e.remove(); };
const kidBasket = (X, a, n, fade) => carry(X, a, "baskets", n, 18, 22, fade);
// A thing seen on its way from one place to another.
const FLY = (what) => ({ attrs: `data-fly="${what}"` });
// Where a thing lands in the yard: u px from its closed end, its foot `up`
// px over the box's (on a card the box sinks 2 px into the top).
const yardSpot = (X, T, sp, u, up = 0) => ({ x: T.x(u + sp.w / 2), y: T.leg.y + (X.edge ? 0 : 2) - up });
const pegSpot = (X, T, i) => yardSpot(X, T, X.S.masks, PEGS[i], X.S.fence.h - 6 - X.S.masks.h);
// Where a mask lies on a child's face.
const faceOf = (a) => ({ x: a.x, y: a.y - 12 });
// The third mask where only two children come: it fades on its peg.
const fadeMask = (X, from, to) => {
  const e = yardEl(X) && yardEl(X).querySelector('[data-mask="2"]');
  return e ? X.C.move(e, [{ opacity: from }, { opacity: to }], 500) : Promise.resolve(true);
};
const hand = (a) => ({ x: a.x + 14 * a.d, y: a.y - 14 });
const hop = async (X, list, n, up, down) => {
  for (let i = 0; i < n; i++) {
    for (const a of list) pose(X, a, up);
    if (!(await X.C.wait(260))) return false;
    for (const a of list) pose(X, a, down);
    if (!(await X.C.wait(260))) return false;
  }
  return true;
};

// The visitors at their places of the yard, one after another (the first
// goes farthest in); o.hood: hoods up, faces turned away. → [actors]; throws STOP.
async function visitorsIn(X, T, o = {}) {
  const n = X.P.visitors, kids = [];
  const far = PLACES[n - 1];
  for (let i = 0; i < n; i++) {
    const a = person(X, `child-${"abc"[i]}`);
    hood(a, !!o.hood);
    kids.push(a);
    if (o.arrive) o.arrive(a); // in its hands from the first frame
    await $(enter(X, a, T, T.x(far), -T.open));
    if (i < n - 1) await $(X.C.walk(a, T.leg, T.x(PLACES[i])));
    pose(X, a, a.stand, -T.open);
  }
  return kids;
}
// ...and gone again, the outermost first: a few steps along the yard's own
// card, away from the gate, and they fade there. Never a jump off the
// screen, which could pass over the heap on another card.
async function visitorsOut(X, T, kids) {
  for (let i = kids.length - 1; i >= 0; i--) {
    const a = kids[i];
    if (!X.edge) {
      await $(X.C.walk(a, T.leg, Math.max(T.lo, Math.min(T.hi, a.x + 18 * T.open))));
      pose(X, a, a.stand); // a hooded child stays turned away
    }
    await $(X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500));
  }
}

// ---- the scenes
// o: frame and dir she comes in with; hold(a): what is in her hands by then.
async function hostIn(X, T, who, o = {}) {
  const a = person(X, who), dir = o.dir || T.open;
  a.stand = AF.stand;
  X.C.place(a, T.x(HOST), T.leg.y, dir);
  pose(X, a, o.frame || AF.stand, dir);
  if (o.hold) o.hold(a);
  await $(X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 600));
  return a;
}
const fadeAway = (X, a) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600);

const SCENES = {
  // Small hours: a mother strings beans onto the next mask (the second paper
  // one, then the cloth one) and hangs it up; with all three made she only
  // looks them over.
  async masks(X) {
    const T = X.T.yard;
    if (!T) return;
    const n = X.P.fence;
    const a = await hostIn(X, T, "mother", n < 3 ? { frame: AF.hold, dir: -T.open, hold: (m) => carry(X, m, "masks", n, 18, 8) } : {});
    if (n < 3) {
      await $(X.C.wait(3500));
      pose(X, a, AF.hand, -T.open);
      await $(X.C.wait(3000));
      uncarry(a, "masks");
      await $(X.C.toss(X.S.masks, n, { x: a.x - 14 * T.open, y: a.y - 6 }, pegSpot(X, T, n), 30, 800, FLY("masks")));
      diaryMark(X.D, n === 1 ? "hung" : "hungAll");
      setThing(X, "yard", { fence: n + 1 });
      pose(X, a, AF.stand, -T.open);
      await $(X.C.wait(4000));
    } else {
      pose(X, a, AF.stand, -T.open);
      await $(X.C.wait(6000));
    }
    await $(fadeAway(X, a));
  },
  // Dawn: a mother puts eggs in the basket by the gate; a father brings the
  // straw the heap still lacks, a bundle at a time.
  async straw(X) {
    const T = X.T.yard, H = X.T.heap;
    let m = null;
    if (T) {
      m = await hostIn(X, T, "mother");
      if (!X.P.basket) {
        pose(X, m, AF.hold, -T.open);
        await $(X.C.wait(1200));
        await $(X.C.toss(X.S.egg, 0, hand(m), yardSpot(X, T, X.S.egg, 48, 6), 26, 700, FLY("egg")));
        diaryMark(X.D, "basket");
        setThing(X, "yard", { basket: 1 });
      }
      pose(X, m, AF.stand, T.open);
    }
    if (H) {
      const f = person(X, "father"), snow = X.P.snow;
      f.stand = AF.stand;
      let k = HEAP_UP.findIndex((u) => heapName(u, snow) === X.P.heap);
      if (k < 0) k = 2;
      const bundle = (fade) => carry(X, f, "bundle", 0, 18, 12, fade);
      if (k < 2) bundle(); // he comes with the first bundle
      await $(enter(X, f, H, H.x(178), -H.open));
      for (let first = true; k < 2; k++, first = false) {
        if (!first) bundle(true);
        await $(X.C.walk(f, H.leg, H.x(146)));
        pose(X, f, AF.hold, -H.open);
        await $(X.C.wait(500));
        uncarry(f, "bundle");
        await $(X.C.toss(X.S.bundle, 0, hand(f), { x: H.mid, y: H.leg.y }, 24, 600));
        diaryMark(X.D, k === 0 ? "bundles" : "bundles2");
        setHeap(X, heapName(HEAP_UP[k + 1], snow), 800);
        if (k === 0) await $(X.C.walk(f, H.leg, H.x(178)));
      }
      pose(X, f, AF.stand, -H.open);
      await $(X.C.wait(1500));
      await $(goOff(X, f, H.open));
    }
    await $(X.C.wait(1500));
    if (m) await $(fadeAway(X, m));
  },
  // Morning: the children take their masks from the fence, dance and set
  // off with baskets, while a father gets the swing ready.
  async dress(X) {
    const T = X.T.yard, S2 = X.T.swing;
    let f = null;
    if (S2) {
      f = person(X, "father");
      f.stand = AF.stand;
      await $(enter(X, f, S2, S2.x(108), -S2.open));
      pose(X, f, AF.hold, -S2.open);
    }
    if (T) {
      const fresh = X.P.fence > 0;
      const kids = await visitorsIn(X, T, { hood: fresh });
      await $(X.C.wait(700));
      // from the last peg down, since the yard draws the first `fence` masks
      for (let i = fresh ? 2 : -1; i >= 0; i--) {
        const a = kids[i];
        diaryMark(X.D, "dressed");
        if (!a) {
          await $(fadeMask(X, 1, 0));
          setThing(X, "yard", { fence: i });
          continue;
        }
        const fly = X.C.toss(X.S.masks, i, pegSpot(X, T, i), faceOf(a), 34, 700, FLY("masks"));
        setThing(X, "yard", { fence: i });
        await $(fly);
        hood(a, false);
        pose(X, a, CF.stand, -T.open);
      }
      await $(X.C.wait(900));
      await $(hop(X, kids, 4, CF.jump, CF.stand));
      for (const a of kids) kidBasket(X, a, 0, true);
      await $(X.C.wait(1200));
      await visitorsOut(X, T, kids);
    }
    if (f) { pose(X, f, AF.stand); await $(goOff(X, f, S2.open)); }
  },
  // Afternoon: the visit at the gate, the swing beside it, and every other
  // sequence a son-in-law asking forgiveness.
  async visit(X) {
    const T = X.T.yard, S2 = X.T.swing, H = X.T.heap;
    const side = [];
    if (S2) {
      side.push(safe(async () => {
        const p = person(X, "youngman");
        p.stand = AF.stand;
        await $(enter(X, p, S2, S2.x(108), -S2.open));
        for (let i = 0; i < 8; i++) {
          pose(X, p, i % 2 ? AF.stand : AF.hold, -S2.open);
          await $(X.C.wait(1300));
        }
        await $(goOff(X, p, S2.open));
      }));
    }
    if (H && X.seq % 2) {
      side.push(safe(async () => {
        // the son first, so the old man's hand lies over his shoulder
        const son = person(X, S2 ? "father" : "youngman"), old = person(X, "grandfather");
        old.stand = son.stand = AF.stand;
        // 24 px apart, the son's bowed face reaches the old man's held-out
        // hand; then the old man steps in and lays his hand on the shoulder
        await $(enter(X, old, H, H.x(188), -H.open));
        await $(enter(X, son, H, H.x(164), H.open));
        pose(X, old, AF.hold, -H.open);
        await $(X.C.wait(900));
        pose(X, son, AF.bow, H.open);
        await $(X.C.wait(1800));
        pose(X, son, AF.stand, H.open);
        await $(X.C.wait(300));
        await $(X.C.walk(old, H.leg, H.x(182), 40));
        pose(X, old, AF.hand, -H.open);
        await $(X.C.wait(1800));
        pose(X, old, AF.stand, -H.open);
        await $(goOff(X, old, H.open));
        await $(goOff(X, son, H.open));
      }));
    }
    if (T) {
      const kids = await visitorsIn(X, T, { arrive: (a) => kidBasket(X, a, 0) });
      await $(hop(X, kids, 3, CF.jump, CF.stand));
      setThing(X, "yard", { open: 1 });
      const m = await hostIn(X, T, "mother");
      for (const [i, a] of kids.entries()) {
        pose(X, m, AF.hold, T.open);
        await $(X.C.toss(X.S.egg, 0, hand(m), { x: a.x - 12 * T.open, y: a.y - 8 }, 26, 700));
        kidBasket(X, a, 1);
        await $(X.C.toss(X.S.egg, 0, hand(m), { x: a.x - 12 * T.open, y: a.y - 8 }, 26, 600));
        kidBasket(X, a, 2);
        pose(X, m, AF.stand, T.open);
        if (i < kids.length - 1) await $(X.C.wait(200));
      }
      await $(hop(X, kids, 2, CF.jump, CF.stand));
      await visitorsOut(X, T, kids);
      await $(fadeAway(X, m));
      setThing(X, "yard", { open: 0 });
    }
    await Promise.all(side);
  },
  // Dusk: the straw burns down to embers; then one jumper, then the other,
  // while the children watch from the yard.
  async jump(X) {
    const H = X.T.heap, T = X.T.yard;
    if (!H) return;
    if (!X.D.st.lit) {
      // straw that still stands dry catches first, low; marked as it shows
      const fire = setHeap(X, "flames", 1200);
      diaryMark(X.D, "lit");
      await $(fire);
      await $(X.C.wait(1400));
      await $(setHeap(X, "embers", 2000));
    } else await $(setHeap(X, "embers", 800));
    const watch = safe(async () => {
      if (!T) return;
      const kids = await visitorsIn(X, T, { arrive: (a) => kidBasket(X, a, 2) });
      for (let i = 0; i < 4; i++) { await $(X.C.wait(900)); await $(hop(X, kids, 1, CF.jump, CF.stand)); }
      await visitorsOut(X, T, kids);
    });
    for (const [who, from, dirU] of [["youngman", 16, 1], ["youngwoman", 184, -1]]) {
      const a = person(X, who), toU = (u) => H.x(100 + dirU * u), d = Math.sign(toU(1) - toU(0));
      a.stand = AF.stand;
      await $(enter(X, a, H, H.x(from), d));
      await $(X.C.walk(a, H.leg, toU(-50), 110));
      await $(X.C.jump(a, toU(50), H.leg.y, 62, AF.jump, 850));
      X.C.land(a, H.leg);
      await $(X.C.walk(a, H.leg, toU(76), 90));
      await $(goOff(X, a, d));
    }
    await watch;
  },
  // Evening: the children come home, hang up their masks (marked with the
  // first) and hand over a full basket (marked as it lands); once that is
  // seen they come home hooded and empty-handed. The embers are left alone.
  async home(X) {
    const T = X.T.yard;
    if (!T) return;
    const worn = !X.D.st.home, full = !X.D.st.handed;
    const kids = await visitorsIn(X, T, { hood: !worn, arrive: full ? (a) => kidBasket(X, a, 2) : null });
    await $(X.C.wait(900));
    if (worn) {
      for (const [i, a] of kids.entries()) {
        hood(a, true);
        pose(X, a, CF.back, -T.open);
        diaryMark(X.D, "home");
        await $(X.C.toss(X.S.masks, i, faceOf(a), pegSpot(X, T, i), 34, 700, FLY("masks")));
        setThing(X, "yard", { fence: i + 1 });
        await $(X.C.wait(200));
      }
      if (kids.length < 3) {
        setThing(X, "yard", { fence: 3 });
        await $(fadeMask(X, 0, 1));
      }
    }
    const m = await hostIn(X, T, "mother");
    if (full) {
      pose(X, m, AF.hold, T.open);
      uncarry(kids[0], "baskets");
      await $(X.C.toss(X.S.baskets, 2, hand(kids[0]), hand(m), 30, 900));
      carry(X, m, "baskets", 2, 18, 20);
      diaryMark(X.D, "handed");
      await $(X.C.wait(1200));
      // she sets it down by the gate: one full basket, never two
      uncarry(m, "baskets");
      await $(X.C.toss(X.S.baskets, 2, { x: m.x + 12 * T.open, y: m.y - 2 }, yardSpot(X, T, X.S.baskets, 44), 24, 900, FLY("baskets")));
      setThing(X, "yard", { basket: 2 });
      pose(X, m, AF.stand, T.open);
    } else await $(X.C.wait(1500));
    await visitorsOut(X, T, kids);
    await $(X.C.wait(600));
    setThing(X, "yard", { open: 1 });
    await $(fadeAway(X, m));
    setThing(X, "yard", { open: 0 });
  },
};

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), M = run.bp || (run.bp = { seq: 0, d: {}, e: {} });
  const seq = M.seq++, D = diaryOf(run, "bpDate"), P = plan(ctx, D.st, innerWidth < 600), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  const edge = !layCards(run, S, P, M);
  const X = { run, S, ctx, P, M, D, look, seq, edge };
  if (edge) layEdge(run, S, P, M);
  else {
    for (const k of Object.keys(M.e)) edgeGone(run, M, k);
    setThing(X, "yard", WANT.yard(P));
    setThing(X, "swing", WANT.swing(P));
    // the heap: never back to an earlier state (flames are played by the scene)
    if (P.heap !== "flames") emberSet(run, M.d.heap, P.heap, 1500);
  }
  if (edge) {
    for (const k of ["yard", "swing"]) if (M.e[k]) setThing(X, k, WANT[k](P));
    if (P.heap !== "flames") setHeap(X, P.heap, 1500);
  }
  await run.sleep(400);
  await castPass(run, { legs: edge ? null : [], stand: AF.stand }, async (C) => {
    X.C = C;
    X.T = { yard: thingAt(X, "yard"), heap: thingAt(X, "heap"), swing: thingAt(X, "swing") };
    await SCENES[P.scene](X);
  });
  await run.sleep(1500);
}

defineSeason({
  id: "bele-poklade-rs",
  name: "Bele poklade",
  since: "0.3.4",
  version: 2,
  aka: ["Proštene poklade", "Proćke", "Bela nedelja"],
  cultures: ["serbia"],
  date: DATE.orthodoxEaster(-49),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a child in a paper mask", select: '[data-sf-actor="child-a"]' },
    decor: { name: "the gate and fence", id: "bele-poklade-yard", min: 1 },
  },
  internals: { ART, sprites, HEAPS, HEAP_STATES, MASKS, KIDS, plan, openOf, at, CF, AF, SIZE, SHARED, HOST, PLACES, yardW },
});
} // end of the show's own code
}
