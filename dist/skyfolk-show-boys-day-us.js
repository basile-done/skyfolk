// Skyfolk 0.3.6, show file "boys-day-us": built from src/seasons/boys-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "boys-day-us";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, PIXEL_IMG, STOP, breath, castPass, cell, defineSeason, diaryMark, diaryOf, fadeFrame, fadeIn, fadeOut, frameHtml, grid, imgHtml, keepChoice, lazyArt, line, onCardEl, out, pen, puff, px, rise, safe, setFrame, stamp, steadyGlowHtml, wearFrame, windOf } = K;
{ // the show's own code
// boys-day-us: Boys' Day in Hawaii, 5 May: a family's carp streamers on a tall bamboo pole on a card (laid out at dawn, raised in the morning, swimming in the trade wind)
//
// Small hours: the small boy lies down beside the blue carp to see that it is
// as long as he is. Dawn: the folded carp come in a basket and the two boys
// look through the red one from both ends. Morning: the carp are tied on, the
// pole is pushed up, the boy blows and the wind comes. Afternoon: the family
// swims under the carp; in turn the grandmother hands out rice cakes in oak
// leaves. Dusk: the swimming. Night: the father with a lantern, the boy asleep
// on his arm. With no card for the pole, father and boy walk along the bottom
// of the screen, each holding up a carp on a stick. No umbrellas, no weapon,
// no doll. The colours, the family, the night, the hours and the weather are
// the show's own.

// ---- art: the people, drawn from a skeleton
const BD_PAL = {
  ...PAL,
  H: "#231d27", h: "#c3c6d0", q: "#9c3b3b", t: "#d9996a", G: "#3f9150", F: "#93cf7c", E: "#2a6a3c", Y: "#f2c23c",
  y: "#cf9522", R: "#d2382f", B: "#2f71c4", C: "#23528f", V: "#8a5bb5", W: "#66418c", K: "#857246", N: "#47546f",
  M: "#8f93a0", J: "#4d3a30", P: "#b4d8f2", p: "#6d9ccc", c: "#d5ecf8", x: "#6fa6c9", O: "#56627c", Q: "#c4533e",
  z: "#e8862a", A: "#6a4a26", T: "#c9a35c", U: "#8d6a35", I: "#ffe9a0", i: "#f2a93b",
};
const PW = 28, PH = 28, GY = 26, CX = 13; // one grid for everybody, facing right; the feet on row GY
const WHO = {
  dad: { L: 8, T: 8, hw: 7, hh: 7, shirt: "G", sleeve: "E", pants: "K", shorts: true },
  mom: { L: 8, T: 8, hw: 7, hh: 7, shirt: "Y", sleeve: "y", pants: "Y", dress: true, tail: true },
  big: { L: 6, T: 6, hw: 7, hh: 6, shirt: "R", sleeve: "q", pants: "N", shorts: true },
  kid: { L: 4, T: 5, hw: 8, hh: 6, shirt: "B", sleeve: "C", pants: "N", shorts: true, round: true },
  gran: { L: 7, T: 7, hw: 7, hh: 7, shirt: "V", sleeve: "W", pants: "M", loose: true, bun: true, grey: true },
  pj: { L: 4, T: 5, hw: 8, hh: 6, shirt: "P", sleeve: "p", pants: "P", round: true, loose: true, stripes: true },
};
// Poses: hands from the shoulder (in art px, b behind, f in front), the lean of the shoulders, the head.
const rest = (s) => ({ b: [-4, s.T - 1], f: [4, s.T - 1] });
const walk = (n, more) => (s) => ({ ...rest(s), legs: `w${n}`, b: [n < 2 ? -3 : -5, s.T - 2], f: [n % 3 === 0 ? 5 : 3, s.T - 2], ...(more ? more(s) : {}) });
const fwd = (s, y = 0.4) => ({ b: [Math.round(s.T * 0.7), Math.round(s.T * y)], f: [s.T + 1, Math.round(s.T * y)] });
const up = (s) => ({ b: [-5, -s.hh - 3], f: [6, -s.hh - 3] });
const POSES = {
  stand: rest, w0: walk(0), w1: walk(1), w2: walk(2), w3: walk(3),
  look: (s) => ({ ...rest(s), lean: -1, hx: -1, up: 1 }),
  awe: (s) => ({ ...rest(s), lean: -1, hx: -1, up: 1, mouth: "open" }),
  blow: (s) => ({ b: [-6, s.T - 3], f: [-1, s.T], lean: 1, hx: 1, up: 1, mouth: "blow" }),
  reach: (s) => ({ ...up(s), up: 1 }),
  tie: (s) => ({ ...fwd(s, 0.3), lean: 1 }),
  tie2: (s) => ({ ...fwd(s, 0.05), lean: 1 }),
  // (the grandmother carries her plate low, under her chin)
  hold0: walk(0, (s) => fwd(s, s.bun ? 0.75 : 0.4)), hold1: walk(2, (s) => fwd(s, s.bun ? 0.75 : 0.4)),
  hold: (s) => fwd(s, s.bun ? 0.75 : 0.4),
  push0: (s) => ({ b: [s.T - 2, -s.T + 1], f: [s.T, -s.T + 3], lean: 1, legs: "w0", up: 1 }),
  push1: (s) => ({ b: [s.T - 1, -s.T + 3], f: [s.T - 1, -s.T + 1], lean: 1, legs: "w2", up: 1 }),
  foot: (s) => ({ b: [s.T - 1, s.T - 2], f: [s.T + 1, s.T - 1], lean: 2, legs: "crouch" }),
  crouch: (s) => ({ ...fwd(s, 0.8), lean: 2, legs: "crouch" }),
  sit: (s) => ({ b: [-3, s.T], f: [5, s.T - 1], legs: "sit" }),
  // (the grandmother's other hand stays under her plate)
  give: (s) => ({ b: s.bun ? fwd(s, 0.75).b : [-4, s.T - 1], f: [s.T + 1, 1], lean: 1 }),
  show: (s) => ({ b: s.bun ? fwd(s, 0.75).b : [-4, s.T - 1], f: [s.T + 1, -2] }),
  eat: (s) => ({ b: [-4, s.T - 1], f: [6, -2] }),
  wry: (s) => ({ b: [-6, 2], f: [6, 3], lean: -2, hx: -2, eyes: 1, mouth: "wry" }),
  toHead: (s) => ({ b: [-4, s.T - 1], f: [6, -s.hh], up: 1, eyes: 1 }),
  pole: (s) => ({ b: [s.T + 1, 0], f: [s.T + 1, 3], lean: 2, legs: "w0" }),
  cling: (s) => ({ b: [s.T + 1, 2], f: [s.T + 1, 4], lean: 3, legs: "w0", mouth: "open" }),
  fish0: (s) => ({ b: [-6, s.T - 3], f: [-2, s.T], lean: 4, hx: 2, hip: -1, mouth: "open", legs: "fin0" }),
  fish1: (s) => ({ b: [-4, s.T - 1], f: [0, s.T], lean: 2, hx: 1, hip: 1, legs: "fin1" }),
  swim0: (s) => ({ b: [-7, -3], f: [s.T + 3, 1], lean: 2, hx: 1 }),
  swim1: (s) => ({ b: [s.T + 2, -1], f: [4, s.T], lean: 2, legs: "w0" }),
  away: (s) => ({ ...rest(s), back: 1 }),
  laugh0: (s) => ({ b: [-5, s.T - 3], f: [5, s.T - 3], lean: -1, hx: -1, eyes: 1, mouth: "laugh" }),
  laugh1: (s) => ({ b: [-5, s.T - 2], f: [5, s.T - 2], hy: 1, eyes: 1, mouth: "laugh" }),
  // laughing with something in the hand
  laughH0: (s) => ({ ...fwd(s), lean: -1, hx: -1, eyes: 1, mouth: "laugh" }),
  laughH1: (s) => ({ ...fwd(s), hy: 1, eyes: 1, mouth: "laugh" }),
  peek: (s) => ({ ...fwd(s, 0.45), lean: 1 }),
  hair: (s) => ({ b: [-4, s.T - 1], f: [6, -s.hh + 1] }),
  // the father with the sleeping boy on his back arm: the lantern held high, then resting on the blue carp
  ln0: () => ({ b: [-5, 4], f: [7, -12], sleeper: true, lantern: true, up: 1 }),
  ln1: () => ({ b: [-5, 4], f: [11, -4], sleeper: true, lantern: true }),
  lw0: walk(0, () => ({ b: [-5, 4], f: [11, -3], sleeper: true, lantern: true })),
  lw1: walk(2, () => ({ b: [-5, 4], f: [11, -3], sleeper: true, lantern: true })),
  // walking with a carp on a short stick held up
  st0: walk(0, () => ({ f: [6, 1], stick: true })), st1: walk(1, () => ({ f: [6, 1], stick: true })),
  st2: walk(2, () => ({ f: [6, 1], stick: true })), st3: walk(3, () => ({ f: [6, 1], stick: true })),
};
const POSE_NAMES = Object.keys(POSES);
const IDX = Object.fromEntries(POSE_NAMES.map((n, i) => [n, i]));
// Where everything of a pose is (pure): the neck, the shoulders, the two hands, the head's corner.
function bones(who, name) {
  const s = WHO[who], p = POSES[name](s), legs = p.legs || "stand";
  const drop = legs === "crouch" ? Math.ceil(s.L / 2) : legs === "sit" ? s.L - 1 : 0;
  const hipY = GY - s.L + 1 + drop, hipX = CX + (p.hip || 0), neck = hipY - s.T, sx = CX + (p.lean || 0);
  const hand = ([dx, dy]) => [sx + dx, neck + 1 + dy];
  const head = [sx - Math.floor(s.hw / 2) + (p.hx || 0), neck - s.hh + 1 + (p.hy || 0)];
  return { s, p, legs, hipX, hipY, neck, sx, head, back: hand(p.b), front: hand(p.f) };
}
// The variants: what the weather makes of everybody.
const VARIANTS = {
  plain: {}, wind: { wind: 1 }, rain: { cape: 1 }, snow: { warm: 1 }, frost: { warm: 1, scarf: 1 }, hot: { bare: 1 },
  windhot: { wind: 1, bare: 1 }, windfrost: { wind: 1, warm: 1, scarf: 1 }, rainfrost: { cape: 1, scarf: 1 }, rainhot: { cape: 1, bare: 1 },
  // the same, for a figure that looks downwind (to the right): the wind blows from behind it
  windR: { wind: 1, fwd: 1 }, windhotR: { wind: 1, bare: 1, fwd: 1 }, windfrostR: { wind: 1, warm: 1, scarf: 1, fwd: 1 },
};
function limb(g, x0, y0, x1, y1, a, b, cut) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1, wide = Math.abs(y1 - y0) >= Math.abs(x1 - x0);
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n), ch = i / n <= cut ? a : b;
    px(g, x, y, ch);
    px(g, x + (wide ? 1 : 0), y + (wide ? 0 : 1), ch);
  }
}
function person(who, name, variant = "plain") {
  const v = VARIANTS[variant], B = bones(who, name), { s, p, legs, hipX, hipY, neck, sx } = B;
  const g = grid(PW, PH), [P, H] = pen(g);
  const shirt = v.warm ? s.sleeve : s.shirt, sleeve = v.warm ? (s.shirt === "Y" ? "U" : "O") : s.sleeve, long = v.warm || s.loose || s.bun;
  const foot = v.bare ? "s" : "J";
  const arm = ([hx, hy], x0) => {
    limb(g, x0, neck + 1, hx, hy, sleeve, "s", long ? 0.8 : 0.45);
    H(hx, hx + 1, hy, "s"); H(hx, hx + 1, hy + 1, "s");
  };
  if (!p.sleeper) arm(B.back, sx - 1); // (else that arm carries the boy)
  // the legs
  const thick = (x0, y0, x1, y1, top, low) => { limb(g, x0, y0, x1, y1, top, low, s.shorts ? 0.45 : 1); if (s.loose) limb(g, x0 + 1, y0, x1 + 1, y1, top, low, 1); };
  const shoe = (x, y) => H(x, x + 2, y, foot);
  const low = v.warm ? (s.dress ? "J" : s.pants) : s.shorts || s.dress ? "s" : s.pants;
  const step = { stand: [[-2, 0], [1, 0]], w0: [[-4, 0], [3, 0]], w1: [[-2, -1], [1, 0]], w2: [[3, 0], [-4, 0]], w3: [[1, 0], [-2, -1]], fin0: [[-4, 0], [-1, 0]], fin1: [[-1, 0], [2, 0]] }[legs];
  if (legs === "sit") {
    thick(hipX - 1, hipY, hipX + s.L, hipY, s.pants, low);
    shoe(hipX + s.L, GY - 1); shoe(hipX + s.L - 1, GY);
  } else if (legs === "crouch") {
    for (const [dx, k] of [[-3, 1], [1, 3]]) { thick(hipX + dx + 1, hipY, hipX + dx + k + 1, Math.min(GY - 1, hipY + 1), s.pants, s.pants); thick(hipX + dx + k + 1, hipY + 1, hipX + dx + 1, GY - 1, low, low); shoe(hipX + dx + 1, GY); }
  } else {
    step.forEach(([dx, lift], i) => { const x0 = hipX + (i ? 1 : -2); thick(x0, hipY, CX + dx, GY - 1 + lift, s.pants, i ? low : low === "s" ? "t" : low); shoe(CX + dx, GY + lift); });
  }
  // the body
  const half = s.T > 6 ? 3 : 2;
  for (let y = neck; y <= hipY; y++) {
    const x = Math.round(sx + ((hipX - sx) * (y - neck)) / Math.max(1, hipY - neck));
    H(x - half, x + half, y, shirt);
    if (s.stripes && !v.warm && (y - neck) % 2) H(x - half, x + half, y, "p");
  }
  if (s.dress) {
    const end = legs === "crouch" || legs === "sit" ? hipY + 1 : hipY + 4;
    for (let y = hipY - 1; y <= end; y++) H(hipX - 3 - Math.floor((y - hipY + 1) / 2), hipX + 3 + Math.floor((y - hipY + 1) / 2), y, v.warm && y < hipY + 1 ? "y" : "Y");
    if (v.wind) for (let y = hipY + 1; y <= end; y++) v.fwd ? H(hipX + 2, hipX + 6 + (y - hipY), y - 1, "y") : H(hipX - 6 - (y - hipY), hipX - 2, y - 1, "y");
  }
  if (who === "dad" && !v.warm) { const mx = Math.round((sx + hipX) / 2); for (const [x, y] of [[-2, 2], [-1, 2], [-1, 3], [1, 4], [2, 4], [2, 5], [-2, 6], [-1, 6]]) P(mx + x, neck + y, "F"); }
  if (v.wind && !s.dress && !v.warm) v.fwd ? H(hipX + half + 1, hipX + half + 2, hipY, shirt) : H(hipX - half - 2, hipX - half - 1, hipY, shirt); // a shirt tail blown out
  // the head
  const [x0, y0] = B.head, w = s.hw, h = s.hh, hair = s.grey ? "h" : "H", back = !!p.back;
  const col = (i) => (back ? x0 + w - 1 - i : x0 + i);
  const at = (i, j, ch) => P(col(i), y0 + j, ch);
  const row = (a, b, j, ch) => { for (let i = a; i <= b; i++) at(i, j, ch); };
  row(1, w - 2, 0, hair); row(0, w - 1, 1, hair);
  for (let j = 2; j < h; j++) row(j === h - 1 ? 2 : 1, j === h - 1 ? w - 2 : w - 1, j, "s");
  for (let j = 2; j <= (who === "dad" ? 2 : h - 2); j++) at(0, j, hair);
  at(1, 2, hair);
  const ey = p.up ? 2 : 3, e1 = w - 4, e2 = w - 2, my = p.up ? h - 3 : h - 2, mx = w - 3;
  for (const ex of [e1, e2]) { at(ex, ey, "k"); if (p.eyes) { at(ex, ey, "A"); at(ex - (ex === e1 ? 1 : 0), ey, "A"); } }
  if (s.round) { at(1, my, "t"); at(w - 1, my, "t"); }
  if (p.mouth === "open") { row(mx - 1, mx, my, "q"); row(mx - 1, mx, my + 1, "k"); }
  else if (p.mouth === "laugh") { row(mx - 1, mx + 1, my, "q"); at(mx, my + 1, "q"); }
  else if (p.mouth === "blow") { at(w - 1, my, "q"); at(w, my, "q"); at(w - 2, my, "t"); }
  else if (p.mouth === "wry") { at(mx - 2, my + 1, "q"); at(mx - 1, my, "q"); at(mx, my + 1, "q"); at(mx + 1, my, "q"); }
  else row(mx - 1, mx, my, "q");
  if (s.tail) {
    if (v.fwd) { for (let j = 2; j <= h - 1; j++) at(0, j, hair); for (let i = 1; i <= w + 3; i++) { at(i, i > w ? 0 : -1, hair); if (i > w) at(i, 1, hair); } }
    else if (v.wind) { for (let i = 1; i <= 6; i++) { at(-i, 2 + (i > 3 ? 1 : 0), hair); at(-i, 3 + (i > 3 ? 1 : 0), hair); } }
    else for (let j = 2; j <= h + 3; j++) { at(0, j, hair); at(-1, j, hair); }
    at(-1, 2, "Q");
  } else if (s.bun) { for (const [i, j] of [[-2, 0], [-1, 0], [-2, 1], [-1, 1], [0, 0], [-2, -1], [-1, -1]]) at(i, j, hair); }
  else if (v.wind) { if (v.fwd) { at(w, 0, hair); at(w + 1, 0, hair); at(w, 1, hair); at(w - 2, -1, hair); at(w - 1, -1, hair); at(w, -1, hair); at(w + 1, -1, hair); at(w + 2, -1, hair); } else { at(-1, 0, hair); at(-2, 0, hair); at(-1, 2, hair); at(-2, 2, hair); at(-3, 2, hair); } }
  if (v.warm) {
    row(1, w - 2, -1, "Q"); row(0, w - 1, 0, "Q"); row(0, w - 1, 1, "Q"); at(Math.floor(w / 2), -2, "Q"); at(Math.floor(w / 2) - 1, -2, "Q");
    row(2, w - 3, -1, "n"); at(1, 0, "n"); at(w - 2, 0, "n"); row(1, w - 2, 1, "v");
    H(sx - half - 1, sx - half + 1, neck, "n"); H(sx + half - 1, sx + half + 1, neck, "n"); H(sx - half - 1, sx - half + 1, neck + 1, "v"); H(sx + half - 1, sx + half + 1, neck + 1, "v");
  }
  if (v.scarf) { H(sx - half, sx + half, neck, "z"); H(sx - half + 1, sx + half, neck + 1, "z"); for (let i = 1; i <= 4; i++) P(sx - half - (i > 2 ? 1 : 0), neck + i, "z"); }
  if (v.cape) {
    const end = Math.min(GY - 2, hipY + Math.ceil(s.L / 2));
    for (let y = neck + 1; y <= end; y++) {
      const spread = half + 1 + Math.floor((y - neck) / 4), c = Math.round(sx + ((hipX - sx) * (y - neck)) / Math.max(1, end - neck));
      P(c - spread, y, "x"); P(c + spread, y, "x");
      for (let x = c - spread + 1; x < c + spread; x++) if ((x + y) % 3 === 0 || y === end) P(x, y, y === end ? "x" : "c");
    }
    row(1, w - 2, -1, "x"); at(0, 0, "x"); at(w - 1, 0, "x");
    for (let j = 1; j <= h; j++) { at(-1, j, "x"); at(0, j, "c"); }
    row(1, w - 3, 0, "c");
  }
  if (p.sleeper) {
    // the small boy asleep across his father's chest: his head on the shoulder, his seat on the forearm, his legs hanging over it
    arm(B.front, sx + 1); // the lantern's arm, behind the boy
    const bx = sx - 2, by = neck, top = v.warm ? "C" : "B";
    for (let y = by + 5; y <= by + 7; y++) H(bx + 1, bx + 7, y, top);
    H(bx + 1, bx + 5, by, "H"); H(bx, bx + 6, by + 1, "H");
    for (let j = 2; j <= 4; j++) { H(bx, bx + 1, by + j, "H"); H(bx + 2, bx + 6, by + j, "s"); }
    H(bx + 3, bx + 4, by + 3, "A"); P(bx + 6, by + 3, "A"); P(bx + 5, by + 4, "q");
    limb(g, bx + 1, by + 5, sx - 4, by + 3, top, "s", 0.6); // his arm over the shoulder
    limb(g, sx - 3, neck + 3, sx - 3, neck + 8, sleeve, sleeve, 1);
    limb(g, sx - 3, neck + 8, sx + 5, neck + 8, sleeve, "s", v.warm ? 0.85 : 0.5);
    H(bx + 7, bx + 10, by + 7, "N"); H(bx + 8, bx + 10, by + 8, "N");
    for (let y = by + 9; y <= by + 11; y++) { H(bx + 6, bx + 7, y - 1, y > by + 9 ? "s" : "N"); H(bx + 9, bx + 10, y, "s"); }
    if (v.cape) { H(bx + 1, bx + 6, by - 1, "x"); for (let j = 0; j <= 7; j++) P(bx - 1, by + j, "x"); }
    if (v.warm) H(bx, bx + 6, by, "Q");
  }
  if (p.stick) { const [hx, hy] = B.front; for (let y = 0; y <= hy + 2; y++) P(hx + 1, y, "U"); }
  if (!p.sleeper) arm(B.front, sx + 1);
  if (p.lantern) {
    const [hx, hy] = B.front;
    H(hx, hx + 1, hy + 2, "J"); H(hx - 2, hx + 3, hy + 3, "J");
    for (let y = hy + 4; y <= hy + 8; y++) { H(hx - 2, hx + 3, y, "i"); H(hx - 1, hx + 2, y, "I"); }
    H(hx - 2, hx + 3, hy + 9, "J");
  }
  return out(g);
}
const PEOPLE = Object.fromEntries(Object.keys(VARIANTS).map((v) => [v, Object.fromEntries(Object.keys(WHO).map((who) => [who, POSE_NAMES.map((n) => person(who, n, v))]))]));
const SHEETS = Object.fromEntries(Object.entries(PEOPLE).map(([v, all]) => [v, lazyArt(Object.fromEntries(Object.entries(all).map(([who, frames]) => [who, { frames, pal: BD_PAL }])))]));

// The small boy lying on the boards, his head to the left: hands on his chest, one hand up to the carp's mouth, eyes shut.
function lying(k, variant = "plain") {
  const v = VARIANTS[variant], g = grid(24, 11), [P, H] = pen(g);
  H(5, 9, 2, "H"); H(4, 9, 3, "H");
  for (let y = 4; y <= 8; y++) H(4, 10, y, "s");
  for (let y = 4; y <= 8; y++) P(4, y, "H");
  if (k === 2) { H(6, 7, 4, "A"); H(9, 10, 4, "A"); } else { P(7, 4, "k"); P(9, 4, "k"); }
  H(8, 9, 6, "q"); P(5, 6, "t"); P(10, 6, "t");
  for (let y = 4; y <= 8; y++) H(11, 14, y, v.warm ? "O" : y % 2 ? "p" : "P");
  H(15, 17, 5, "P"); H(15, 17, 6, "p"); H(15, 17, 8, "P"); H(18, 19, 5, "s"); H(18, 19, 6, "s"); H(18, 19, 8, "s");
  if (k === 1) { line(g, 12, 5, 6, 9, "p"); line(g, 12, 6, 6, 10, "p"); H(3, 5, 9, "s"); H(3, 5, 10, "s"); }
  else { H(12, 14, 6, "p"); H(10, 11, 6, "s"); H(10, 11, 7, "s"); }
  if (v.warm) { H(5, 9, 2, "Q"); H(4, 10, 3, "Q"); H(6, 8, 2, "n"); }
  if (v.scarf) H(11, 11, 4, "z"), P(11, 5, "z"), P(11, 6, "z");
  if (v.cape) for (let y = 3; y <= 9; y++) for (let x = 11; x <= 18; x++) if ((x + y) % 3 === 0 || y === 3) P(x, y, y === 3 ? "x" : "c");
  return out(g);
}

// ---- art: the carp, cloth tubes drawn along a path from the mouth
const CARP = [{ L: 46, r: 6.5, pal: ["1", "2", "3"] }, { L: 34, r: 5.5, pal: ["4", "5", "6"] }, { L: 16, r: 3.6, pal: ["7", "8", "9"] }, { L: 20, r: 4, pal: ["1", "2", "3"] }, { L: 12, r: 3, pal: ["7", "8", "9"] }];
const CARP_PAL = { ...PAL, 1: "#343a52", 2: "#8d95b0", 3: "#d3d6e0", 4: "#d2382f", 5: "#f5a35c", 6: "#fbdcc8", 7: "#2f71c4", 8: "#9accf2", 9: "#dcedfb", Y: "#f2c23c" };
const CF = ["hangL", "hang", "hangR", "up1", "up2", "swim0", "swim1", "swim2", "swim3", "str0", "str1", "flat", "slope", "b1", "b2", "b3", "b4", "b5", "b6", "b7"];
const BENDS = [0.04, 0.12, 0.22, 0.34, 0.48, 0.64, 0.82];
const CFI = Object.fromEntries(CF.map((n, i) => [n, i]));
// the direction of the cloth at s along its length, in radians (0: to the right, a quarter turn: down)
function carpDir(c, pose, s) {
  const t = s / c.L, D = Math.PI / 180;
  if (pose[0] === "h") return (90 + (pose === "hangL" ? 22 : pose === "hangR" ? -22 : 0) * t * t) * D;
  if (pose === "up1") return (52 + 14 * t) * D;
  if (pose === "up2") return (22 + 14 * t) * D;
  if (pose[0] === "s" && pose[1] === "w") return 0.34 * Math.cos(2 * Math.PI * (t * 1.1 - +pose[4] / 4)) * (0.25 + t);
  if (pose === "str1") return (t > 0.6 ? -9 : 2) * D;
  if (pose === "slope") return Math.asin(Math.min(1, 3 / c.L));
  if (pose[0] === "b") return s < BENDS[+pose[1] - 1] * c.L ? 90 * D : 180 * D;
  return 0;
}
const EYES = [[".nnn.", "nkknn", "nkknn", "nnnnn", ".nnn."], [".nn.", "nkkn", "nkkn", ".nn."], ["nnn", "nkn", "nnn"]];
function carpFrame(c, pose, snow) {
  const R = Math.ceil(c.r), W = 2 * c.L + 2 * R + 8, Hh = c.L + 2 * R + 8, ax = c.L + R + 4, ay = R + 4, g = grid(W, Hh);
  const [body, scale, belly] = c.pal, rad = pose === "flat" ? c.r * 0.72 : c.r, top = new Map();
  const stamped = EYES[c.r >= 6 ? 0 : c.r >= 5 ? 1 : 2], eyeAt = c.r * 0.55 + 2.2;
  let eye = null; // where it sits, on the back's side of the head
  let x = ax, y = ay;
  for (let s = 0; s <= c.L; s += 0.25) {
    const a = carpDir(c, pose, s), t = s / c.L;
    let nx = -Math.sin(a), ny = Math.cos(a); // to the fish's belly
    if (ny < -0.2) { nx = -nx; ny = -ny; }
    const rr = t < 0.45 ? rad : t < 0.78 ? rad * (1 - (0.55 * (t - 0.45)) / 0.33) : rad * (0.45 + (0.55 * (t - 0.78)) / 0.22);
    const fork = t > 0.82 ? rr * ((t - 0.82) / 0.18) * 0.7 : -1;
    for (let d = -rr; d <= rr; d += 0.4) {
      if (Math.abs(d) < fork) continue;
      let ch = body;
      if (s < 1.3) ch = Math.abs(d) < rr * 0.55 ? "k" : "Y";
      else if (s < 2.4) ch = "Y";
      else if (t > 0.82) ch = Math.floor(d + 20) % 2 ? scale : body;
      else if (d > rad * 0.45) ch = belly;
      else if (s > c.r * 0.91 + 3.4 && (s + Math.floor((d + 20) / 2.4) * 1.7) % 3.6 < 1.1) ch = scale;
      const X = Math.round(x + nx * d), Y = Math.round(y + ny * d);
      px(g, X, Y, ch);
      if (snow && s > 2.4 && t < 0.8) {
        const flatish = Math.abs(Math.cos(a)) > 0.6, key = flatish ? `x${X}` : `y${Y}`, v = flatish ? Y : -X;
        const was = top.get(key);
        if (!was || v < was[0]) top.set(key, [v, X, Y]);
      }
    }
    if (!eye && s >= eyeAt) eye = [Math.round(x - nx * rad * 0.28), Math.round(y - ny * rad * 0.28)];
    x += Math.cos(a) * 0.25; y += Math.sin(a) * 0.25;
  }
  for (const [key, [, X, Y]] of top) { px(g, X, Y, "n"); px(g, key[0] === "x" ? X : X - 1, key[0] === "x" ? Y + 1 : Y, "g"); }
  const half = stamped.length >> 1;
  stamped.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") px(g, eye[0] - half + i, eye[1] - half + j, ch); }));
  return out(g);
}
const carpRows = (snow) => CARP.map((c) => CF.map((n) => carpFrame(c, n, snow)));
const carpArt = (rows) => lazyArt(Object.fromEntries(rows.map((frames, i) => [`c${i}`, { frames, pal: CARP_PAL }])));
const CARPS = carpArt(carpRows(false)), SNOWY = carpArt(carpRows(true));
const carpOffset = (i) => { const c = CARP[i], R = Math.ceil(c.r); return [(c.L + R + 5) * 2, (R + 5) * 2]; }; // the mouth in a frame, px

// ---- art: the things
function poleRows(len) {
  const g = grid(7, len + 4), [P, H] = pen(g);
  H(2, 4, 0, "y"); H(1, 5, 1, "y"); H(1, 5, 2, "y"); H(2, 4, 3, "i"); P(2, 1, "I");
  for (let y = 4; y < len + 4; y++) { const node = (len + 4 - y) % 11 === 0; H(2, 4, y, node ? "A" : "T"); P(2, y, node ? "A" : "Y"); if (node) { P(1, y, "A"); P(5, y, "A"); } }
  return out(g);
}
function trestleRows() {
  const g = grid(13, 20), [, H] = pen(g);
  line(g, 1, 19, 10, 0, "U"); line(g, 2, 19, 11, 0, "U"); line(g, 11, 19, 2, 0, "A"); line(g, 10, 19, 1, 0, "A"); H(3, 9, 12, "U");
  return out(g);
}
// The basket, wide and flat, woven: with the three folded carp in it, or without the red one.
function basketRows(red) {
  const g = grid(22, 11), [P, H] = pen(g);
  const fold = (x, c, s) => { for (let y = 1; y <= 4; y++) H(x, x + 4, y, c); H(x + 1, x + 3, 2, s); P(x + 4, 1, "n"); };
  fold(2, "1", "2"); if (red) fold(8, "4", "5"); fold(14, "7", "8");
  for (let y = 5; y <= 10; y++) { const d = y > 8 ? y - 8 : 0; for (let x = d; x <= 21 - d; x++) P(x, y, y === 5 ? "A" : (x + y * 2) % 4 < 2 ? "T" : "U"); }
  return out(g);
}
const bundle = (c, s) => { const g = grid(8, 5), [P, H] = pen(g); for (let y = 0; y < 5; y++) H(0, 7, y, c); H(1, 6, 1, s); H(1, 6, 3, s); P(7, 2, "Y"); return out(g); };
// The rice cake: a white half-moon in one oak leaf. 0 wrapped, 1 half open (a
// green flap hanging to one side), 2 open (the leaf flat, three times as wide as
// the cake, which lies on it), 3 bitten, 4 the leaf alone. The cake keeps its place.
const WRAP4 = [".nn.", "nnnn", "FEEF", ".FF."];
const inHandCell = (rows) => Array.from({ length: 8 }, (_, j) => (rows[j] || "").padEnd(16, "."));
const at7 = (rows) => rows.map((r) => `.......${r}`); // the cake's own columns
const WRAP = inHandCell(at7(WRAP4));
const HALF = inHandCell(at7([".nn.", "nnnn", "FEEF", ".FFGG", "...GGG", "....GG", "....G"]));
const FLAT = ["....GGGnnnnGG.G.", "...GFFFFFFFFGG..", "....GG.GG.GG...."];
const OPEN = inHandCell(["", ...at7([".nn.", "nnnn"]), ...FLAT]);
const BITTEN = inHandCell(["", ...at7(["..n.", ".nnn"]), ...FLAT]);
const LEAF = inHandCell(["", "", "", "....GG.GG.GG....", "...GFFFFFFFFFFG.", "....GG.GG.GG...."]);
const SERVED = [[1, 5], [11, 5], [16, 5], [6, 5]]; // the cakes side by side on the plate
const plateRows = (n) => { const g = grid(20, 11), [, H] = pen(g); H(0, 19, 9, "n"); H(2, 17, 10, "v"); let rows = out(g); for (let i = 0; i < n; i++) rows = stamp(rows, WRAP4, ...SERVED[i]); return rows; };
function porchRows() {
  const g = grid(70, 8), [P, H] = pen(g);
  for (let y = 0; y < 7; y++) H(0, 69, y, y === 0 ? "l" : y === 6 ? "a" : "b");
  for (let x = 0; x < 70; x += 11) for (let y = 1; y < 6; y++) P(x + ((y > 2) ? 5 : 0), y, "a");
  H(2, 4, 7, "a"); H(33, 35, 7, "a"); H(65, 67, 7, "a");
  return out(g);
}
const LAMP = ["..JJJ..", ".J...J.", "JJJJJJJ", ".iIIIi.", ".iIIIi.", ".iIIIi.", ".iIIIi.", "JJJJJJJ"];
const PUFF = [["..ggg..", ".gnnng.", "gnnnnng", ".gnnng.", "..ggg.."]];
const GUST = [["vv.....vvv.", "..vvvvv....", "...........", ".vvvv...vv.", ".....vvv..."]];
const DROP = [["u", "u", "v", "v"]];
const THINGS = lazyArt({
  poleTall: { frames: [poleRows(92)], pal: BD_PAL }, poleShort: { frames: [poleRows(69)], pal: BD_PAL },
  trestle: { frames: [trestleRows()], pal: BD_PAL }, basket: { frames: [basketRows(true), basketRows(false)], pal: { ...BD_PAL, ...CARP_PAL, Y: BD_PAL.Y } },
  bundle: { frames: [bundle("1", "2"), bundle("4", "5"), bundle("7", "8")], pal: CARP_PAL },
  cake: { frames: [WRAP, HALF, OPEN, BITTEN, LEAF], pal: BD_PAL },
  plate: { frames: [0, 1, 2, 3, 4].map(plateRows), pal: BD_PAL },
  porch: { frames: [porchRows()], pal: BD_PAL }, lamp: { frames: [LAMP], pal: BD_PAL },
  lying: { frames: [0, 1, 2].map((k) => lying(k)), pal: BD_PAL }, lyingCold: { frames: [0, 1, 2].map((k) => lying(k, "frost")), pal: BD_PAL },
  lyingRain: { frames: [0, 1, 2].map((k) => lying(k, "rain")), pal: BD_PAL },
  puff: { frames: PUFF, pal: BD_PAL, ring: false }, gust: { frames: GUST, pal: BD_PAL, ring: false }, drop: { frames: DROP, pal: BD_PAL, ring: false },
});
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE.plain).map(([who, frames]) => [who, { frames, pal: BD_PAL }])),
  carpBlack: { frames: CF.map((n) => carpFrame(CARP[0], n)), pal: CARP_PAL }, carpRed: { frames: CF.map((n) => carpFrame(CARP[1], n)), pal: CARP_PAL },
  carpBlue: { frames: CF.map((n) => carpFrame(CARP[2], n)), pal: CARP_PAL },
};

// ---- the story's choices (pure; the unit tests check them)
const SCENES = [["measure"], ["basket"], ["raise"], ["swim", "leaf"], ["swim"], ["lantern"]];
const sceneOf = (ctx) => SCENES[cell(ctx)];
function looks(ctx) {
  const f = ctx.family, storm = f === "storm", rain = f === "rain", wind = !rain && !storm && windOf(ctx) === 2;
  const frost = ctx.band === "freezing", snow = !rain && !storm && !wind && (f === "snow" || frost), fog = f === "fog";
  const hot = ctx.band === "hot" || ctx.temperature >= 25, blow = storm || wind;
  const variant = rain ? (frost ? "rainfrost" : hot ? "rainhot" : "rain") : blow ? (frost ? "windfrost" : hot ? "windhot" : "wind")
    : frost ? "frost" : snow ? "snow" : hot ? "hot" : "plain";
  return {
    variant, rain, storm, wind, snow: snow || (frost && !rain), frost, fog, hot: hot && !rain,
    carp: rain ? "rain" : storm ? "jerk" : wind ? "straight" : fog ? "stir" : "swim",
    dim: ctx.phase === "night" ? 0.62 : ctx.phase === "dusk" ? 0.8 : 1,
  };
}
// What a card of this width, with this room above it, takes (pure): the pole's height in persons, how many carp, how
// many boys, the pole's foot from the card's left and how far apart people stand (1: the full distance). null: none.
function layout(w, room) {
  if (w < 200 || room < 152) return null;
  const persons = w >= 260 && room >= 198 ? 4 : 3, carp = w >= 260 ? 3 : 2, foot = Math.round(w / 3);
  return { persons, carp, boys: carp - 1, foot, k: Math.min(1, (w - foot - 14) / 200), len: persons === 4 ? 92 : 69 };
}
// The carp on the pole: their mouths' heights above the foot (art px) and their side of it.
const MOUTHS = { 92: [86, 62, 36], 69: [66, 50, 22] };
const SIDE = [8, -7, 3]; // hanging, each beside the pole, so that all three are seen
const LEAN = 76; // the pole's slant on the trestle, degrees from upright

// ---- the pole and the porch (one decoration on one card)
// The frame a carp takes on a slanting pole: hanging where there is room under its mouth, else down to the ground
// and along it.
function hangPose(i, h) {
  const f = (h - CARP[i].r) / CARP[i].L;
  if (f >= 0.93) return "hang";
  let best = 0; // the longest drop that stays above the card
  BENDS.forEach((b, k) => { if (b <= f) best = k; });
  return `b${best + 1}`;
}
const OFF = 16; // a filled carp's mouth, from the pole's middle
function tie(box, d, i, filled) {
  const a = (d.ang * Math.PI) / 180, m = MOUTHS[d.len][i] * 2, g = box.h - 3;
  return [d.foot + m * Math.sin(a) + (d.ang < 20 ? (filled ? OFF : SIDE[i] * 2) : 0), g - m * Math.cos(a)];
}
function drawScene(box) {
  const d = box.data, run = d.run, T = THINGS(), S = d.snow ? SNOWY() : CARPS(), g = box.h - 3;
  d.box = box;
  const at = box.el;
  let html = "";
  const foot = d.card.l - box.x + d.stand;
  d.foot = foot;
  if (d.state === "porch") {
    const bx = foot + 20;
    html += imgHtml(T.porch, bx, g - T.porch.h + 6, { attrs: 'data-bd="porch"' });
    html += steadyGlowHtml(56, bx + T.porch.w - 16, g - 16, { opacity: 0.85 });
    html += imgHtml(T.lamp, bx + T.porch.w - 24, g - T.lamp.h - 2, { attrs: 'data-bd="lamp"' });
    const [ox, oy] = carpOffset(2);
    html += frameHtml(S.c2, CFI.flat, bx + 14 - ox, g - 2 - oy, { attrs: 'data-bd="flat"' });
  }
  if (d.state === "flat" || d.state === "lean" || d.state === "up") {
    const sp = d.len === 92 ? T.poleTall : T.poleShort, ang = d.state === "up" ? 0 : d.state === "flat" ? 90 : d.ang;
    if (d.trestle && d.state === "lean") {
      const tx = foot + sp.h * 0.93 * Math.sin((LEAN * Math.PI) / 180), th = Math.round(sp.h * 0.93 * Math.cos((LEAN * Math.PI) / 180));
      html += `<img alt="" data-bd="trestle" src="${T.trestle.url}" width="${T.trestle.w}" height="${th}" style="${PIXEL_IMG};left:${Math.round(tx - T.trestle.w / 2)}px;top:${g - th}px">`;
    }
    html += imgHtml(sp, foot - sp.w / 2, g - sp.h + 2 - (ang === 90 ? 5 : 0), { attrs: 'data-bd="pole"', style: `transform-origin:50% 100%;transform:rotate(${ang}deg)` });
    if (d.shade) html += `<div data-bd="shade" style="position:absolute;left:${Math.round(foot + d.shade.at)}px;top:${g - 6}px;width:${d.shade.w}px;height:10px;border-radius:50%;background:rgba(24,30,56,.55);transition:left .7s ease-in-out"></div>`;
    d.on.forEach((pose, i) => {
      if (!pose || (d.carp === 2 && i === 1)) return;
      const name = d.state === "lean" ? hangPose(i, (MOUTHS[d.len][i] * Math.cos((d.ang * Math.PI) / 180))) : pose;
      const [x, y] = tie(box, { ang: d.state === "up" ? 0 : d.ang, len: d.len, foot }, i, !/^(hang|rain|b\d)/.test(name)), [ox, oy] = carpOffset(i);
      const lit = d.lit && i === 2, fog = d.fog && i < 2 ? (i ? "grayscale(.7) brightness(1.2) contrast(.8)" : "grayscale(1) brightness(1.45) contrast(.55)") : "";
      const filter = lit ? "brightness(1.15)" : `${d.dim < 1 ? `brightness(${d.dim})` : ""} ${fog}`.trim();
      const moving = name === "swim" || name === "jerk" || name === "straight" || name === "rain" || name === "stir";
      const first = !moving ? CFI[name] : name === "swim" ? CFI.swim0 : name === "rain" ? CFI.hangL : name === "stir" ? CFI.swim0 : CFI.str0;
      html += frameHtml(S[`c${i}`], first, x - ox, y - oy, { attrs: `data-bd="carp" data-i="${i}" data-pose="${name}"${d.snow ? " data-snow" : ""}`, filter: filter || null });
      html += `<div data-bd="cord" style="position:absolute;left:${Math.round(Math.min(x, foot))}px;top:${Math.round(y - 1)}px;width:${d.state === "up" || d.ang < 20 ? Math.round(Math.abs(x - foot)) + 2 : 0}px;height:2px;background:#4a3218"></div>`;
      if (lit) html += steadyGlowHtml(46, x + CARP[i].L, y + 2, { opacity: 0.45 });
    });
  }
  at.innerHTML = html;
  for (const el of at.querySelectorAll('[data-bd="carp"]')) {
    const img = el.querySelector("img"), i = +el.dataset.i, w = S[`c${i}`].w, pose = el.dataset.pose;
    if (pose === "swim") run.loop(img, w, 900 + i * -90, 4, CFI.swim0);
    else if (pose === "straight") run.loop(img, w, 420, 2, CFI.str0);
    else if (pose === "jerk") run.loop(img, w, 220, 2, CFI.str0);
    else if (pose === "rain") run.loop(img, w, 1800, 3, CFI.hangL);
    else if (pose === "stir") run.loop(img, w, 5200, 4, CFI.swim0);
    if (d.drops && pose === "rain") {
      const tx = parseFloat(el.style.left) + carpOffset(i)[0], ty = parseFloat(el.style.top) + carpOffset(i)[1] + CARP[i].L * 2;
      [0, 1, 2].forEach((k) => {
        at.insertAdjacentHTML("beforeend", imgHtml(T.drop, tx - 1 + (i === 2 ? 7 + (k - 1) * 3 : (k - 1) * 4), ty, { attrs: 'data-bd="drop"' }));
        run.fx(at.lastElementChild, [{ transform: "translateY(0px)", opacity: 1 }, { transform: `translateY(${Math.max(0, Math.round(g - ty - 8))}px)`, opacity: 0.7 }], { duration: 750, delay: k * 250, iterations: Infinity, easing: "ease-in" });
      });
    }
  }
}
// Change what the decoration shows, at once (the small steps of a movement).
const set = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };
// (false once the scene was stopped meanwhile: nobody is put on a card then)
const fadeTo = (X, k, v, ms = 600) => fadeFrame(X.run, X.d, v, ms, k).then((ok) => ok && !X.C.halted);
// The card and its decoration, kept for the window: → { card, L, d } or null.
function stageFor(run) {
  const st = run.bd || (run.bd = { els: new Set() });
  const cards = DECOR.forPass(run.owner).filter((c) => layout(c.width, c.room) && c.top < innerHeight - 20);
  const list = keepChoice(cards, st.els, 1, () => true, { w: 220, up: 190 });
  const card = list[0];
  if (!card) return null;
  const L = layout(card.width, card.room);
  if (!st.d || st.d.dead) {
    st.d = run.decorate({
      id: "bd-scene", zone: "top", h: L.len * 2 + 14, inset: 0, sink: 2,
      data: { run, card, stand: L.foot, len: L.len, carp: L.carp, state: "none", ang: 0, on: [null, null, null], lit: false, drops: false, shade: false, trestle: false, dim: 1, fog: false, snow: false },
      pick: onCardEl(card.el), draw: drawScene, grow: (box) => fadeIn(box, 700), leave: fadeOut,
    });
  }
  return { card, L, d: st.d };
}

// ---- the people
// the father's name, written out for the self-test's conformance check
const FATHER = { name: "father" };
function caster(X, who, name) {
  const { C, W } = X, S = SHEETS[W.variant]();
  const a = C.actor(S[who], name, { speed: X.speed });
  a.who = who;
  a.pose = a.el.dataset.pose = "stand";
  a.el.dataset.v = W.variant;
  a.el.style.opacity = "0";
  X.all.push(a);
  return a;
}
// What a figure holds stays in its hand, whatever the pose.
const holds = (a) => !!a.held && a.held.some((h) => h.box.isConnected);
function carry(a, name) {
  for (const { box, sp, which, dy } of a.held || []) {
    if (!box.isConnected) continue;
    const [x, y] = bones(a.who, name)[which];
    box.style.left = `${Math.round((x + 2) * 2 - sp.w / 2)}px`;
    box.style.top = `${Math.round((y + 2) * 2 - sp.h / 2 + dy)}px`;
  }
}
// One wind: a figure turned downwind takes the sheet with the hair and the cloth blown forward.
function face(X, a, dir) {
  const v = X.W.variant;
  if (v.startsWith("wind")) X.C.swap(a, SHEETS[dir > 0 ? `${v}R` : v]()[a.who]);
}
const pose = (X, a, name, dir = a.d) => { a.pose = a.el.dataset.pose = name; face(X, a, dir); X.C.pose(a, IDX[name], dir); carry(a, name); };
// A hand of an actor on the screen: → { x, y } (its middle).
function handAt(a, which = "front", name = a.pose) {
  const [x, y] = bones(a.who, name)[which];
  return { x: a.x + a.d * ((x + 2) * 2 - a.w / 2), y: a.y - a.h + 2 + (y + 2) * 2 };
}
// A thing held in a hand: worn on the figure, so it goes where the figure goes.
function hold(a, sp, f, look, which = "front", name = a.pose, dy = 0) {
  const [x, y] = bones(a.who, name)[which];
  const box = wearFrame(a.el, sp, (x + 2) * 2 - sp.w / 2, (y + 2) * 2 - sp.h / 2 + dy, look, f);
  if (look !== "plate") (a.held || (a.held = [])).push({ box, sp, which, dy }); // the plate stays where both hands put it
  return box;
}
const walkTo = async (X, a, x) => {
  const carry = a.carry, ok = await X.C.walk(a, X.leg, x);
  a.carry = carry;
  return ok;
};
// Walk, then stand: the pose the walk ends in.
async function go(X, a, x, end = "stand", dir) {
  const d = Math.sign(x - a.x) || a.d;
  if (holds(a)) return walkWith(X, a, x, ["hold0", "hold1"], "hold");
  face(X, a, d);
  X.C.pose(a, -1, d);
  await $(walkTo(X, a, x));
  pose(X, a, end, dir != null ? dir : d);
  return true;
}
// In at the right end: fades in standing on the card there, then walks to x.
async function enter(X, a, x, delay, o = {}) {
  const { C } = X;
  if (delay) await $(C.wait(delay));
  if (o.walk) a.carry = null;
  C.place(a, X.end, X.y, -1);
  pose(X, a, o.from || "stand", -1);
  await $(C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 350));
  a.el.style.opacity = "1";
  if (o.walk) await $(walkWith(X, a, x, o.walk, o.end || "stand"));
  else await $(go(X, a, x, o.end || "stand", -1));
  return true;
}
// A walk with a pose of its own for the two steps (laden).
async function walkWith(X, a, x, names, end) {
  const d = Math.sign(x - a.x) || a.d;
  a.walk.forEach((w) => w.cancel());
  a.d = d;
  a.el.fl.style.transform = d < 0 ? "scaleX(-1)" : "";
  face(X, a, d);
  carry(a, names[0]);
  a.still = { from: IDX[names[0]], n: 2, ms: 480 };
  const ok = await X.C.walk(a, X.leg, x);
  a.still = null;
  if (!ok) throw STOP;
  pose(X, a, end, d);
  return true;
}
// Off at the right end, the rightmost first, a body width apart.
async function goHome(X, list, o = {}) {
  const { C } = X, order = list.slice().sort((p, q) => q.x - p.x);
  await $(Promise.all(order.map(async (a, i) => {
    if (i) await $(C.wait(i * 620));
    const names = o.walk && o.walk(a);
    if (names) await $(walkWith(X, a, X.end, names, "stand"));
    else await $(go(X, a, X.end));
    await $(C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 300));
    a.el.style.opacity = "0";
  })));
  return true;
}
// A free picture on the stage (a carp in the hands, the basket): its own actor, placed by its middle and foot.
function thing(X, sp, name, f = 0) {
  const a = X.C.actor(sp, name);
  a.el.style.opacity = "0";
  X.C.pose(a, f, 1);
  return a;
}
const show = (X, a, ms = 250) => X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
const hide = (X, a, ms = 250) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
const glide = (X, a, x, y, ms) => { const from = X.C.at(a, a.x, a.y); a.x = x; a.y = y; return X.C.move(a.el, [from, X.C.at(a, x, y)], ms, "ease-in-out"); };
// A carp held: its mouth at (mx, my), its tail to the right (dir 1) or the left (-1).
function carpPlace(X, a, i, mx, my, dir) {
  const [ox, oy] = carpOffset(i);
  X.C.pose(a, a.frame, dir);
  return { x: mx + dir * (a.w / 2 - ox), y: my - oy + a.h - 2 };
}
const carpThing = (X, i, f) => { const a = thing(X, (X.W.snow ? SNOWY() : CARPS())[`c${i}`], "carp", CFI[f]); a.frame = CFI[f]; return a; };
const putCarp = (X, a, i, mx, my, dir) => { const p = carpPlace(X, a, i, mx, my, dir); X.C.place(a, p.x, p.y); };
const hop = (X, a) => X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0px)" }, { transform: "translateY(-4px)" }, { transform: "translateY(0px)" }], { duration: 800 });
async function laugh(X, list, ms, dir) {
  const of = (a) => (holds(a) || a.who === "gran" ? ["laughH0", "laughH1"] : ["laugh0", "laugh1"]);
  for (const a of list) { face(X, a, dir != null ? dir : a.d); carry(a, of(a)[0]); }
  const ok = await X.C.hold(list.map((a) => [a, of(a).map((n) => IDX[n]), dir != null ? dir : a.d]), ms, 260);
  list.forEach((a) => { a.pose = a.el.dataset.pose = of(a)[1]; });
  return ok;
}
const mark = (a, name) => { a.el.dataset.doing = name; };
const flip = (X, a, names, ms, every = 380) => X.C.hold([[a, names.map((n) => IDX[n]), a.d]], ms, every).then((ok) => { a.pose = names[names.length - 1]; return ok; });
const mouthOf = (a) => { const b = bones(a.who, a.pose), [x, y] = b.head; return { x: a.x + a.d * ((x + b.s.hw + 1) * 2 - a.w / 2), y: a.y - a.h + 2 + (y + b.s.hh) * 2 }; };
// Breath in the cold: a puff at every mouth, again and again while the scene runs.
function breathe(X) {
  const tick = () => {
    if (X.C.done || X.C.halted || X.run.dead) return;
    X.all.forEach((a, i) => {
      if (+getComputedStyle(a.el).opacity < 0.9) return;
      X.run.later(i * 260, () => {
        if (X.C.done || X.C.halted) return;
        const m = mouthOf(a);
        rise(X.run, X.run.stage, THINGS().puff, m.x + a.d * 13, m.y + 6, { up: 10, ms: 1100, dx: a.d * 8, clear: true });
      });
    });
    X.run.later(1900, tick);
  };
  X.run.later(600, tick);
}
// a fish's body: the whole of him bends one way and the other, head first
const wriggle = (X, a, ms) => X.run.fx(a.el.sq, ["rotate(0deg)", "rotate(-14deg)", "rotate(4deg)", "rotate(-14deg)", "rotate(0deg)"].map((transform) => ({ transform, transformOrigin: "50% 100%" })), { duration: 1320, iterations: ms / 1320 });
// The wind holds him: the small boy leans far into it (it blows to the right, he faces left).
function leanIn(X, a, deg) {
  a.el.sq.style.transformOrigin = "50% 100%";
  a.el.sq.style.transform = deg ? `rotate(${-deg}deg)` : "";
}
const onPole = (W) => [W.carp, W.carp, W.carp];

// ---- the scenes on a card; x(n) is n px right of the pole's foot, scaled to the card
// Where the big carp's shade lies, step n of its way: under the boys, from the pole's foot.
function shadeOn(X, n) {
  const { L, x } = X, foot = X.card.l + L.foot;
  return { at: x(30 + n * 20) - foot - 18, w: x(L.boys > 1 ? 70 : 30) - x(30) + 36 };
}
async function swim(X) {
  const { C, W, L, x, d } = X;
  set(d, { state: "up", ang: 0, on: onPole(W), shade: W.hot && shadeOn(X, 0), drops: W.rain, lit: false, trestle: false });
  const kid = caster(X, "kid", "small boy"), big = L.boys > 1 ? caster(X, "big", "older boy") : null;
  const dad = caster(X, "dad", FATHER.name), mom = caster(X, "mom", "mother");
  // in a storm the father goes straight to the pole and the boys hold him, nearest first
  const spots = W.storm ? { dad: x(16), big: x(38), kid: x(big ? 64 : 40), mom: x(180) }
    : W.hot && !W.rain ? { kid: x(30), big: x(70), dad: x(150), mom: x(190) } : { kid: x(44), big: x(86), dad: x(134), mom: x(180) };
  const all = (W.storm ? [dad, big, kid, mom] : [kid, big, dad, mom]).filter(Boolean);
  await $(Promise.all(all.map((a, i) => enter(X, a, spots[a === dad ? "dad" : a === big ? "big" : a === kid ? "kid" : "mom"], i * 700))));
  const boys = [kid, big].filter(Boolean);
  if (W.storm) {
    // the father holds the pole with both arms, the boys hold him
    const chain = [dad, big, kid].filter(Boolean);
    pose(X, mom, "hair", -1);
    pose(X, dad, "pole", -1);
    boys.forEach((a) => pose(X, a, "cling", -1));
    for (let t = 0; t < 14; t++) {
      for (const a of chain) X.run.fx(a.el.sq, [{ transform: "translateX(0px)" }, { transform: "translateX(4px)" }, { transform: "translateX(0px)" }], { duration: 420 });
      await $(C.wait(700));
    }
  } else if (W.rain) {
    // he holds his mouth open under the drops from the blue carp's tail
    await $(go(X, kid, X.card.l + L.foot + 9, "stand", -1));
    pose(X, kid, "awe", -1);
    pose(X, dad, "look", -1);
    if (big) pose(X, big, "look", -1);
    await $(C.wait(7000));
    await $(laugh(X, [mom], 1800, -1));
    pose(X, mom, "stand", -1);
    await $(C.wait(3000));
  } else if (W.hot) {
    // the boys stand in the big carp's shade and shuffle after it as it moves
    boys.forEach((a) => { a.el.fl.style.filter = "brightness(.86)"; });
    for (const n of [0, 1, 2, 1, 0, 1, 2]) {
      d.data.shade = shadeOn(X, n);
      const patch = d.data.box.el.querySelector('[data-bd="shade"]');
      if (patch) patch.style.left = `${Math.round(d.data.foot + d.data.shade.at)}px`;
      await $(C.wait(800));
      await $(Promise.all(boys.map((a, i) => go(X, a, x(30 + i * 40 + n * 20), "stand", -1))));
      boys.forEach((a) => pose(X, a, "look", -1));
      await $(C.wait(700));
    }
    boys.forEach((a) => { a.el.fl.style.filter = ""; });
  } else {
    if (W.snow) {
      boys.forEach((a) => pose(X, a, "awe", -1));
      await $(C.wait(3200));
    }
    if (W.wind) leanIn(X, kid, 24);
    // the small boy swims like a fish, the older one behind him with his arms
    const fishing = safe(C.hold([[kid, [IDX.fish0, IDX.fish1], -1]], 11500, 330));
    if (!W.wind) wriggle(X, kid, 11500);
    mark(kid, "fish");
    await $(C.wait(1000));
    const arms = big ? safe(C.hold([[big, [IDX.swim0, IDX.swim1], -1]], 9500, 450)) : Promise.resolve();
    if (big) mark(big, "swim");
    pose(X, mom, "stand", 1); // she looks the other way
    await $(C.wait(1600));
    pose(X, dad, "away", -1); // does anybody look?
    await $(C.wait(1100));
    pose(X, dad, "stand", -1);
    await $(C.wait(500));
    wriggle(X, dad, 3900);
    mark(dad, "fish");
    await $(flip(X, dad, ["fish0", "fish1"], 2600, 330));
    pose(X, mom, "stand", -1); // she turns and sees it
    await $(flip(X, dad, ["fish0", "fish1"], 1300, 330));
    pose(X, dad, "stand", 1);
    await $(laugh(X, [mom], 2000, -1));
    pose(X, mom, "stand", -1);
    await $(Promise.all([fishing, arms]));
    [kid, big, dad].forEach((a) => a && mark(a, ""));
    a_stand(X, boys);
    leanIn(X, kid, 0);
  }
  X.all.forEach((a) => leanIn(X, a, 0));
  await $(goHome(X, all));
}
const a_stand = (X, list) => list.forEach((a) => pose(X, a, "stand", -1));

async function leaf(X) {
  const { C, W, L, x, d, D } = X, T = THINGS(), again = !!D.st.leaf;
  set(d, { state: "up", ang: 0, on: onPole(W), shade: W.hot && shadeOn(X, 0), drops: W.rain, lit: false, trestle: false });
  const big = L.boys > 1 ? caster(X, "big", "older boy") : null, kid = caster(X, "kid", "small boy");
  const gran = caster(X, "gran", "grandmother"), dad = caster(X, "dad", FATHER.name);
  const boyX = big ? x(72) : x(58);
  let left = big ? 4 : 3;
  const plateSp = T.plate, plate = hold(gran, plateSp, left, "plate", "front", "hold", -10);
  const list = [big, kid, gran, dad].filter(Boolean), where = new Map([[big, x(32)], [kid, boyX], [gran, x(134)], [dad, x(180)]]);
  await $(Promise.all(list.map((a, i) => enter(X, a, where.get(a), i * 750, a === gran ? { walk: ["hold0", "hold1"], end: "hold" } : {}))));
  // hand one cake over: from a hand to a hand, both holding it for a moment
  const pass = async (from, to, dirFrom, dirTo, fromName = "give") => {
    pose(X, from, fromName, dirFrom);
    pose(X, to, "give", dirTo);
    const c = thing(X, T.cake, "cake"), a = handAt(from), b = handAt(to);
    C.place(c, a.x, a.y + c.h / 2);
    c.el.style.opacity = "1"; // it takes over from the one in the hand or on the plate
    await $(C.wait(300));
    await $(glide(X, c, b.x, b.y + c.h / 2, 600));
    await $(C.wait(350));
    c.el.remove();
    return hold(to, T.cake, 0, "cake");
  };
  const fromPlate = () => setFrame(plate, plateSp, --left);
  pose(X, dad, "stand", -1);
  fromPlate();
  const dadCake = await pass(gran, dad, 1, -1);
  pose(X, gran, "hold", -1);
  if (big) {
    fromPlate();
    const c = await pass(gran, kid, -1, 1);
    pose(X, gran, "hold", -1);
    await $(C.wait(300));
    c.remove();
    pose(X, kid, "give", -1);
    hold(kid, T.cake, 0, "cake");
    await $(C.wait(200));
    kid.el.querySelector('[data-look="cake"]').remove();
    await $(pass(kid, big, -1, 1));
  }
  fromPlate();
  const mine = await pass(gran, kid, -1, 1);
  pose(X, gran, "hold", -1);
  await $(C.wait(500));
  mine.remove();
  // the cake he holds, moved with his hand
  let held = null;
  const inHand2 = (name, f, dir = 1, dy = 0) => {
    pose(X, kid, name, dir);
    const next = hold(kid, T.cake, f, "cake", "front", name, dy);
    if (held) held.remove();
    held = next;
  };
  // the grandmother takes hers in her hand
  const hers = (f) => hold(gran, T.cake, f, "hers", "front", "show");
  if (!again) {
    inHand2("give", 0);
    await $(C.wait(500));
    inHand2("eat", 0); // he bites into the leaf
    await $(C.wait(1100));
    inHand2("wry", 0);
    await $(C.wait(1500));
    fromPlate();
    pose(X, gran, "show", -1);
    let g = hers(0);
    inHand2("give", 0);
    await $(C.wait(1200));
    g.remove(); g = hers(1); // she unfolds hers: the leaf first,
    await $(C.wait(800));
    g.remove(); g = hers(2); // then it lies flat, the cake on it
    await $(C.wait(1800));
  }
  // and he his
  inHand2("give", 1);
  await $(C.wait(800));
  inHand2("give", 2);
  await $(C.wait(1200));
  if (again) {
    if (big) {
      inHand2("show", 2, -1);
      pose(X, big, "awe", 1);
      await $(C.wait(1800));
      pose(X, big, "give", 1);
    } else await $(C.wait(1000));
  }
  diaryMark(D, "leaf");
  inHand2("eat", 2);
  await $(C.wait(800));
  inHand2("eat", 3);
  await $(C.wait(700));
  inHand2("eat", 4);
  await $(C.wait(700));
  inHand2("give", 4);
  await $(C.wait(500));
  // the leaf goes on his head, carried there by his hand
  inHand2("toHead", 4);
  await $(C.wait(700));
  const [hx, hy] = bones("kid", "stand").head;
  const onHead = wearFrame(kid.el, T.cake, (hx + 2) * 2 - 11, (hy + 2) * 2 - 14, "leaf", 4);
  held.remove();
  await $(C.wait(500));
  pose(X, kid, "stand", 1);
  onHead.dataset.on = "head";
  await $(laugh(X, [dad, gran].concat(big ? [big] : []), 2000));
  pose(X, gran, "hold", 1);
  pose(X, dad, "stand", -1);
  if (dadCake) await $(C.wait(300));
  await $(goHome(X, list, { walk: (a) => a === gran && ["hold0", "hold1"] }));
}

async function basket(X) {
  const { C, W, L, x, d } = X, T = THINGS();
  set(d, { state: "flat", ang: 90, on: [null, null, null], shade: false, drops: false, lit: false, trestle: false });
  const two = L.boys > 1, i = two ? 1 : 2;
  const carp = carpThing(X, i, "slope"), bask = thing(X, T.basket, "basket");
  // the one who looks from the mouth end, and the one at the tail
  const seer = two ? caster(X, "big", "older boy") : caster(X, "mom", "mother");
  const kid = caster(X, "kid", "small boy"), mom = two ? caster(X, "mom", "mother") : seer;
  const len = CARP[i].L * 2, xk = x(26), xs = xk + len + 14, xm = Math.min(X.end - 4, xs + 52);
  const inArms = () => ({ x: handAt(mom, "front", "hold").x, y: handAt(mom, "front", "hold").y + bask.h / 2 });
  C.place(mom, X.end, X.y, -1);
  const bring = async () => {
    await $(C.wait(1500));
    pose(X, mom, "hold", -1);
    const p = inArms();
    C.place(bask, p.x, p.y);
    await $(Promise.all([show(X, bask, 350), C.move(mom.el, [{ opacity: 0 }, { opacity: 1 }], 350)]));
    bask.el.style.opacity = mom.el.style.opacity = "1";
    const to = two ? xm : xs + 40, dx = to - mom.x;
    await $(Promise.all([walkWith(X, mom, to, ["hold0", "hold1"], "hold"), glide(X, bask, bask.x + dx, bask.y, (Math.abs(dx) / mom.speed) * 1000)]));
    pose(X, mom, "crouch", -1);
    const put = handAt(mom);
    await $(glide(X, bask, put.x - 4, X.y, 600));
    await $(C.wait(300));
    pose(X, mom, "stand", -1);
  };
  await $(Promise.all([enter(X, kid, xk, 0), two ? enter(X, seer, xs, 700) : null, bring()].filter(Boolean)));
  // out of the basket, folded
  pose(X, seer, "crouch", 1);
  if (!two) pose(X, seer, "crouch", -1);
  await $(C.wait(500));
  X.C.pose(bask, 1);
  let fold = hold(seer, T.bundle, i === 1 ? 1 : 2, "bundle");
  await $(C.wait(600));
  fold.remove(); pose(X, seer, "hold", -1); fold = hold(seer, T.bundle, i, "bundle");
  if (!two) await $(go(X, seer, xs, "hold", -1));
  await $(C.wait(400));
  // unfolded: the mouth to one face, the tail to the other
  const eye = (a) => { const b = bones(a.who, "peek"); return { x: a.x + a.d * ((b.head[0] + b.s.hw + 2) * 2 - a.w / 2), y: a.y - a.h + 2 + (b.head[1] + 5) * 2 }; };
  pose(X, seer, "peek", -1);
  pose(X, kid, "peek", 1);
  const m = eye(seer);
  putCarp(X, carp, i, m.x, m.y, -1);
  fold.remove();
  await $(show(X, carp, 500));
  carp.el.style.opacity = "1";
  await $(C.wait(3600));
  // they see each other, and both laugh
  await $(laugh(X, [seer, kid], 2600));
  pose(X, seer, "peek", -1);
  pose(X, kid, "peek", 1);
  await $(C.wait(1500));
  await $(hide(X, carp, 400));
  pose(X, kid, "stand", 1);
  pose(X, seer, "hold", -1);
  fold = hold(seer, T.bundle, i, "bundle");
  await $(C.wait(500));
  if (!two) await $(go(X, seer, xs + 40, "stand", -1));
  if (two) pose(X, seer, "crouch", 1);
  else pose(X, seer, "crouch", -1);
  fold.remove();
  fold = hold(seer, T.bundle, i, "bundle");
  await $(C.wait(500));
  fold.remove();
  X.C.pose(bask, 0);
  await $(C.wait(300));
  // the basket goes back with her
  pose(X, seer, "stand", 1);
  pose(X, mom, "crouch", -1);
  await $(C.wait(300));
  await $(hide(X, bask, 300));
  bask.el.style.opacity = "0";
  pose(X, mom, "hold", 1);
  const up2 = handAt(mom, "front", "hold");
  C.place(bask, up2.x, up2.y + bask.h / 2);
  await $(show(X, bask, 300));
  bask.el.style.opacity = "1";
  const dx = X.end - 16 - mom.x, ms = (Math.abs(dx) / mom.speed) * 1000;
  await $(Promise.all([
    (async () => { await $(Promise.all([walkWith(X, mom, X.end - 16, ["hold0", "hold1"], "hold"), glide(X, bask, bask.x + dx, bask.y, ms)])); await $(Promise.all([hide(X, bask, 300), hide(X, mom, 300)])); bask.el.style.opacity = mom.el.style.opacity = "0"; })(),
    (async () => { await $(C.wait(800)); await $(goHome(X, two ? [seer, kid] : [kid])); })(),
  ]));
}

async function raise(X) {
  const { C, W, L, x, d, run } = X, T = THINGS();
  await $(fadeTo(X, "state", "none", 250));
  Object.assign(d.data, { ang: LEAN, trestle: true, on: [null, null, null], shade: false, drops: W.rain, lit: false });
  await $(fadeTo(X, "state", "lean", 500));
  const two = L.boys > 1, sp = L.len === 92 ? T.poleTall : T.poleShort, sin = Math.sin((LEAN * Math.PI) / 180);
  const tieX = (i) => X.card.l + L.foot + MOUTHS[L.len][i] * 2 * sin, tieY = (i) => X.y - MOUTHS[L.len][i] * 2 * Math.cos((LEAN * Math.PI) / 180);
  const at = (v) => Math.min(X.end - 6, v);
  const blue = carpThing(X, 2, "flat");
  const kid = caster(X, "kid", "small boy"), big = two ? caster(X, "big", "older boy") : null;
  const dad = caster(X, "dad", FATHER.name), mom = caster(X, "mom", "mother");
  const dadAt = at(tieX(0) + 16), bigAt = at(tieX(1) + 10), kidAt = two ? Math.min(tieX(2), bigAt - 40) : Math.min(tieX(2) + 8, dadAt - 46);
  const narrow = !two, momAt = narrow ? x(176) : at(dadAt + 40);
  const blk = hold(dad, T.bundle, 0, "bundle", "front", "hold"), red = big && hold(big, T.bundle, 1, "bundle", "front", "hold");
  const blu = hold(kid, T.bundle, 2, "bundle", "front", "hold");
  const laden = { walk: ["hold0", "hold1"], end: "hold" };
  const people = two ? [kid, big, dad, mom] : [kid, dad], goals = two ? [kidAt, bigAt, dadAt, momAt] : [kidAt, dadAt];
  await $(Promise.all(people.map((a, i) => enter(X, a, goals[i], i * 600, a === mom ? {} : laden))));
  const tieOn = async (a, fold, i) => {
    pose(X, a, "tie", -1);
    await $(C.wait(450));
    pose(X, a, "tie2", -1);
    await $(C.wait(350));
    fold.remove();
    const on = d.data.on.slice();
    on[i] = "hang";
    await $(fadeTo(X, "on", on, 450));
    pose(X, a, "tie", -1);
    await $(C.wait(450));
    pose(X, a, "stand", -1);
    return true;
  };
  // the black carp at the top, the red one below it
  await $(tieOn(dad, blk, 0));
  if (big) await $(tieOn(big, red, 1));
  // the small one hands up the blue one with both arms
  const taker = big || dad;
  blu.remove();
  pose(X, kid, "reach", 1);
  const over = (a) => { const f = handAt(a), b = handAt(a, "back"); return { x: (f.x + b.x) / 2, y: Math.min(f.y, b.y) - 6 }; };
  let o = over(kid);
  putCarp(X, blue, 2, o.x - 12, o.y, 1);
  await $(show(X, blue, 300));
  blue.el.style.opacity = "1";
  await $(C.wait(1100));
  pose(X, taker, "reach", -1);
  await $(C.wait(1500)); // both have it
  // it goes to the pole by a fade, the arms still up
  const on = d.data.on.slice();
  on[2] = "hang";
  await $(Promise.all([fadeTo(X, "on", on, 700), hide(X, blue, 700)]));
  blue.el.style.opacity = "0";
  pose(X, kid, "stand", 1);
  pose(X, taker, "stand", -1);
  // the older boy holds its foot, the father walks his hands along the pole and pushes it up
  const foot = X.card.l + L.foot;
  await $(go(X, kid, foot - (two ? 56 : 34), "stand", 1));
  if (big) await $(go(X, big, foot - 22, "foot", 1));
  const from = Math.min(dadAt, foot + sp.h * sin * 0.9 + 14), to = foot + 30, steps = 34;
  await $(go(X, dad, from, "push0", -1));
  for (let n = 0; n <= steps; n++) {
    const px2 = from + ((to - from) * n) / steps, ang = Math.min(LEAN, (Math.atan((px2 - foot - 14) / 44) * 180) / Math.PI);
    C.place(dad, px2, X.y, -1);
    pose(X, dad, n % 4 < 2 ? "push0" : "push1", -1);
    set(d, { ang: Math.round(ang) });
    await $(C.wait(150));
  }
  for (let ang = d.data.ang - 4; ang > 0; ang -= 4) { set(d, { ang }); await $(C.wait(90)); }
  set(d, { ang: 0 });
  await $(fadeTo(X, "state", "up", 900));
  set(d, { trestle: false });
  await $(C.wait(600));
  // all look up; nothing moves
  if (narrow) await $(enter(X, mom, momAt, 0));
  const spots = two ? [x(44), x(84), x(130), x(178)] : [x(76), x(126), momAt];
  const order = W.storm ? [] : [dad, big, kid].filter(Boolean);
  pose(X, mom, "stand", -1);
  await $(Promise.all(order.map(async (a, i) => { await $(C.wait(i * 450)); await $(go(X, a, spots[a === kid ? 0 : a === big ? 1 : two ? 2 : 1], "stand", -1)); })));
  const family = [kid, big, dad, mom].filter(Boolean);
  family.forEach((a) => pose(X, a, "look", -1));
  await $(C.wait(2200));
  // the small one blows as hard as he can
  pose(X, kid, "blow", -1);
  for (let n = 0; n < 3; n++) {
    const m = mouthOf(kid);
    rise(run, run.stage, T.gust, m.x - 16, m.y + 4, { up: 26, ms: 900, dx: -10, clear: true });
    await $(C.wait(600));
  }
  // a breath of wind: black, red, blue
  if (!W.rain) {
    for (const i of [0, 1, 2]) {
      if (L.carp === 2 && i === 1) continue;
      for (const p of ["up1", "up2", W.carp]) {
        const next = d.data.on.slice();
        next[i] = p;
        set(d, { on: next });
        await $(C.wait(300));
      }
      await $(C.wait(400));
    }
  } else {
    set(d, { on: onPole(W) });
    await $(C.wait(2000));
  }
  if (W.storm) {
    // the boys hold on from the other side of the pole
    const foot2 = X.card.l + L.foot;
    await $(go(X, dad, x(16), "pole", -1));
    if (big) await $(go(X, big, foot2 - 18, "cling", 1));
    await $(go(X, kid, foot2 - (big ? 42 : 18), "cling", 1));
    await $(C.wait(2500));
  } else {
    pose(X, kid, "stand", -1);
    boysHop(X, [kid, big].filter(Boolean));
    await $(laugh(X, family, 1800));
  }
  await $(goHome(X, family));
}
const boysHop = (X, list) => list.forEach((a) => hop(X, a));

async function measure(X) {
  const { C, W, L, x, d, run } = X, T = THINGS();
  await $(fadeTo(X, "state", "porch", 500));
  const kid = caster(X, "pj", "small boy"), bx = X.card.l + L.foot + 20;
  await $(enter(X, kid, bx + 62, 0));
  pose(X, kid, "look", -1);
  await $(C.wait(700));
  // he lies down beside it
  pose(X, kid, "crouch", -1);
  await $(C.wait(700));
  pose(X, kid, "sit", -1);
  await $(C.wait(900));
  const sheet = W.rain ? T.lyingRain : W.snow || W.frost ? T.lyingCold : T.lying, lie = thing(X, sheet, "small boy lying");
  C.place(lie, bx + 3 + lie.w / 2, X.y - 13, 1);
  await $(Promise.all([show(X, lie, 500), hide(X, kid, 500)]));
  lie.el.style.opacity = "1";
  kid.el.style.opacity = "0";
  X.all.length = 0;
  if (W.frost) {
    const puff = () => { if (C.done || C.halted || run.dead) return; rise(run, run.stage, T.puff, lie.x - 22, lie.y - 14, { up: 16, ms: 1100, clear: true }); run.later(1900, puff); };
    puff();
  }
  await $(C.wait(1100));
  // where is its mouth?
  C.pose(lie, 1, 1);
  await $(C.wait(2200));
  C.pose(lie, 0, 1);
  await $(C.wait(900));
  C.pose(lie, 2, 1);
  await $(C.wait(4200));
  await $(hide(X, lie, 900));
  lie.el.style.opacity = "0";
}

async function lantern(X) {
  const { C, W, L, x, d } = X;
  set(d, { state: "up", ang: 0, on: onPole(W), shade: false, drops: W.rain, lit: false, trestle: false });
  const dad = caster(X, "dad", FATHER.name);
  await $(enter(X, dad, x(60), 0, { from: "lw0", walk: ["lw0", "lw1"], end: "ln1" }));
  const glow = run_glow(X, dad, "ln1");
  await $(C.wait(4200));
  glow.remove();
  pose(X, dad, "ln0", -1);
  const g2 = run_glow(X, dad, "ln0");
  set(d, { lit: true });
  await $(C.wait(5200));
  set(d, { lit: false });
  g2.remove();
  await $(walkWith(X, dad, X.end, ["lw0", "lw1"], "lw0"));
  await $(hide(X, dad, 400));
  dad.el.style.opacity = "0";
}
function run_glow(X, a, name) {
  const [hx, hy] = bones(a.who, name).front;
  a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(40, (hx + 3) * 2, (hy + 8) * 2, { opacity: 0.8, attrs: 'data-bd="glow"' }));
  return a.el.fl.lastElementChild;
}

// ---- with no card for the pole: along the bottom, each holding up his own carp
async function bottom(run, W) {
  await castPass(run, { legs: null }, async (C) => {
    const X = { run, C, W, all: [], speed: Math.max(48, (innerWidth + 80) / 34), y: innerHeight - 4, end: innerWidth - 26 };
    const dad = caster(X, "dad", FATHER.name), kid = caster(X, "kid", "small boy");
    const carpOn = (a, i) => {
      const sp = (W.snow ? SNOWY() : CARPS())[`c${i}`], [hx] = bones(a.who, "st0").front, [ox, oy] = carpOffset(i);
      // the stick is in front of him; the carp streams back from its tip, to the right on the screen
      const tipX = (hx + 3) * 2, tipY = i === 3 ? -4 : -2, box = wearFrame(a.el, sp, tipX - ox, tipY - oy, "carp", CFI.swim0);
      return { box, sp, ox, tipX };
    };
    const carps = [carpOn(dad, 3), carpOn(kid, 4)];
    // walking left, the figure is mirrored: the carp is mirrored back so it streams to the right
    for (const c of carps) { c.box.style.transformOrigin = `${c.ox}px 50%`; c.box.style.transform = "scaleX(-1)"; }
    let n = 0;
    const wave = () => {
      if (C.done || run.dead) return;
      n++;
      const f = W.rain ? CFI.hang : W.wind || W.storm ? CFI.str0 + (n % 2) : CFI.swim0 + (n % 4);
      for (const c of carps) setFrame(c.box, c.sp, f);
      run.later(W.storm ? 120 : 230, wave);
    };
    wave();
    if (W.frost) breathe(X);
    await $(Promise.all([dad, kid].map(async (a, i) => {
      if (i) await $(C.wait((56 / X.speed) * 1000));
      C.place(a, X.end, X.y, -1);
      pose(X, a, "st0", -1);
      await $(C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 400));
      a.el.style.opacity = "1";
      a.still = { from: IDX.st0, n: 4, ms: 520 };
      await $(C.walk(a, null, 34));
      await $(C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 400));
      a.el.style.opacity = "0";
    })));
  });
}

const PLAYS = { measure, basket, raise, swim, leaf, lantern };
async function boysDay(run, ctx) {
  const W = looks(ctx), seqs = sceneOf(ctx), D = diaryOf(run, "bdDate", {});
  const stage = stageFor(run);
  if (!stage) return bottom(run, W);
  // no new pass over an open dialog, or in the middle of a scroll
  if (!(await run.settle(1500))) return;
  const { card, L, d } = stage;
  const turn = run.bdTurn || 0;
  run.bdTurn = turn + 1;
  const scene = seqs[turn % seqs.length];
  const y = card.top - (card.cap ? 2 : 0);
  if (d.data.dim !== W.dim || d.data.fog !== W.fog || d.data.snow !== W.snow) set(d, { dim: W.dim, fog: W.fog, snow: W.snow });
  const leg = { c: card, x0: card.l + 12, x1: card.r - 12, y };
  return castPass(run, { legs: [leg] }, async (C) => {
    const footX = card.l + L.foot;
    const X = { run, C, W, L, d, D, card, leg, y, all: [], speed: 62, end: card.r - 14, x: (v) => footX + Math.round(v * Math.max(0.6, L.k)) };
    if (W.frost && scene !== "measure") breathe(X);
    await PLAYS[scene](X);
  });
}

defineSeason({
  id: "boys-day-us",
  name: "Boys' Day",
  aka: ["Children's Day", "Tango no Sekku"],
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  region: "Hawaii",
  date: DATE.fixed(5, 5),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: boysDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the father", select: '[data-sf-actor="father"]' },
    decor: { name: "the pole", id: "bd-scene", min: 1 },
  },
  internals: { BD_PAL, ART, PEOPLE, POSE_NAMES, IDX, WHO, CARP, CF, VARIANTS, MOUTHS, bones, CAKES: [WRAP, HALF, OPEN, BITTEN, LEAF], sceneOf, looks, layout, hangPose, sheets: SHEETS },
});
} // end of the show's own code
}
