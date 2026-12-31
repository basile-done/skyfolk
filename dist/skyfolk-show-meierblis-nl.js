// Skyfolk 0.3.6, show file "meierblis-nl": built from src/seasons/meierblis-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "meierblis-nl";
export const helpers = ["diary","embers","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, blankFirst, breath, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, headroom, hl, imgHtml, lazyArt, line, onCardEl, out, pen, propLive, puff, px, rise, shown, snowTop, sway, tint, upperCards, windOf } = K;
{ // the show's own code
// meierblis-nl: Meierblis on Texel, 30 April (the 29th when the 30th is a Sunday): a stack of clean wood grows for two days, a trailer brings the last prunings, children build a hut and a tower, a woman lights the stack at dusk and people stay round it while the children roast potatoes at a small fire of their own
//
// The stack is one ember fire at one end of a card; the people stand on the
// other side of it and come in from there, so nobody passes a fire. In a wind
// the stage is mirrored, so the people stand where the wind comes from. In a
// storm the stack is not lit. With no card of 200 px people carry branches
// along the bottom of the screen, and on the evening sit round a small fire.
// The hare, the height day by day and the small talk are the show's own.

// ---- art
const MB_PAL = {
  ...PAL, ...EMBER,
  R: "#d9552f", q: "#b58a58", c: "#7a5a38", t: "#4a3522", m: "#3f7a3a", M: "#6c9c45", p: "#8a6436", x: "#7d7a76",
  P: "#c0392b", z: "#2f5f8a", G: "#4d4136", W: "#e9e4d8", Q: "#9a4b32", h: "#8b6b4a", i: "#b8ad9c",
};

// Figures, facing right, on a grid 18 wide. H hat, I hair, J coat, A sleeve,
// L legs, B boots, G hand, C scarf or collar. The figure is drawn 18 wide, with
// PAD clear columns each side for the long sticks (o.pad
// for the child who reaches past a neighbour).
const FW = 18;
const F = { STAND: 4, DROP: 5, UP: 6, CARRY: 7, CARRY2: 8, HOLD: 9, BEND: 10, WARM: 11, TALK: 12, LAUGH: 13, SHAKE: 14, NOD: 15,
  SIT: 16, STICK: 17, BACK: 18, BLOW: 19, TAKE: 20, BITE: 21, HAS: 22, GIVE: 23, BARE: 24, LOOK: 25, CHEER: 26, CRAWL: 27, CRAWL2: 28, POINT: 29,
  OVER: 30, OFFER: 31, HUG: 32, HUG2: 33, HIGH: 34 };
// which: { kid, legs, hat, long (long hair), hood, shirt, beard }
function figure(o, f) {
  const hh = o.kid ? 5 : 6, coat = o.kid ? 4 : 6, legs = o.kid ? o.legs : 4, top = o.kid ? 3 : 4; // (rows of headroom for an arm stretched up)
  const H = hh + top + coat + legs + 1, g = grid(FW, H), [P, Hl] = pen(g);
  const sit = (f >= F.SIT && f <= F.BARE) || f === F.OVER || f === F.OFFER || f === F.HIGH;
  const hands = [], over = []; // drawn last, on the wider grid: the sticks and what is on them, the hands on top
  const wide = () => {
    const PAD = o.pad || 4, big = grid(FW + 2 * PAD, H), [Pb, Hb] = pen(big);
    g.forEach((r, y) => r.forEach((ch, x) => { if (ch !== ".") big[y][x + PAD] = ch; }));
    over.forEach((draw) => draw(big, Pb, Hb, PAD));
    if (over.length) for (const [x, y] of hands) { Hb(x + PAD, x + PAD + 1, y, "G"); Hb(x + PAD, x + PAD + 1, y + 1, "G"); }
    return out(big);
  };
  const drop = sit ? legs - 1 : 0, hip = hh + top + coat + drop, sh = hh + top + 1 + drop;
  const arm = (hx, hy, sx = 8) => {
    if (o.shirt) { const mx = Math.round((sx + hx) / 2), my = Math.round((sh + hy) / 2); line(g, sx, sh, mx, my, "A"); line(g, sx, sh + 1, mx, my + 1, "A"); line(g, mx, my, hx, hy, "s"); }
    else { line(g, sx, sh, hx, hy, "A"); line(g, sx, sh + 1, hx, hy + 1, "A"); }
    Hl(hx, hx + 1, hy, "G"); Hl(hx, hx + 1, hy + 1, "G");
    hands.push([hx, hy]);
  };
  if (f === F.CRAWL || f === F.CRAWL2) {
    const y = H - 7, k = f === F.CRAWL2 ? 1 : 0;
    for (let r = y + 1; r <= y + 4; r++) Hl(4, 11, r, "J");
    for (let r = y - 2; r <= y + 2; r++) Hl(11, 14, r, "s");
    Hl(10, 14, y - 3, o.hood ? "J" : "I"); Hl(10, 11, y - 2, o.hood ? "J" : "I"); Hl(10, 11, y - 1, o.hood ? "J" : "I"); P(13, y, "k");
    for (const x of [4 + k, 8 - k]) { Hl(x, x + 1, y + 5, "L"); Hl(x, x + 1, y + 6, "B"); }
    Hl(12 - k, 13 - k, y + 5, "A"); Hl(12 - k, 13 - k, y + 6, "G");
    return wide();
  }
  // legs
  if (sit) {
    for (let y = H - 3; y <= H - 2; y++) Hl(8, 13, y, "L");
    Hl(13, 15, H - 1, "B"); Hl(14, 15, H - 2, "B");
  } else {
    const walk = [[2, -1], [0, 0], [-1, 2], [0, 0]];
    const step = f < 4 ? walk[f] : f === F.CARRY || f === F.HUG ? [2, -1] : f === F.CARRY2 || f === F.HUG2 ? [-1, 2] : f === F.DROP ? [-1, 1] : [0, 0];
    for (let i = 0; i < legs; i++) {
      const u = legs > 1 ? i / (legs - 1) : 1, lift = f === F.DROP && i === legs - 1 ? 1 : 0;
      for (const [x, d] of [[6, -step[0]], [9, step[1] || step[0]]]) Hl(x + Math.round(d * u), x + 1 + Math.round(d * u), hip + 1 + i - lift, "L");
    }
    const feet = [[6, -step[0]], [9, step[1] || step[0]]];
    for (const [x, d] of feet) Hl(x + d, x + 2 + d, H - 1, "B");
  }
  // coat, leaning forward when bent
  const lean = f === F.BEND ? 3 : 0;
  for (let y = sh - 1; y <= hip; y++) {
    const d = Math.round((lean * (hip - y)) / coat);
    Hl(6 + d, 10 + d, y, "J");
    if (!o.shirt && !o.kid && y === hip) Hl(5 + d, 11 + d, y, "J");
  }
  if (!o.shirt) P(10 + Math.round(lean / 2), sh, "C");
  // head
  let hx = lean, hy = drop + (f === F.BEND ? 2 : 0) + (f === F.NOD ? 1 : 0);
  if (f === F.LOOK || f === F.CHEER) hx -= 1; // (laughing, she stays upright: no leaning into a neighbour)
  const away = f === F.SHAKE, t = top + hy, hair = o.hood ? "J" : "I";
  const face = hh - 3;
  for (let r = 0; r < 3; r++) Hl(7 + hx, 10 + hx, t + face + r, "s");
  for (let r = 0; r < face; r++) Hl(6 + hx, 10 + hx, t + r, hair);
  const back = away ? 10 : 6;
  for (let r = face; r < hh; r++) { P(back + hx, t + r, hair); if (o.long) { P(back + (away ? 1 : -1) + hx, t + r, "I"); } }
  if (o.long && !o.hood) for (let r = hh; r < hh + 2; r++) Hl(5 + hx, 6 + hx, t + r, "I");
  const eyeY = t + face + (f === F.LOOK || f === F.CHEER ? 0 : f === F.NOD ? 2 : 1);
  P((away ? 7 : 9) + hx, eyeY, "k");
  P((away ? 6 : 11) + hx, t + face + 1, "s");
  if (f === F.LAUGH) P(10 + hx, t + face + 2, "k");
  if (o.beard && !away) { Hl(8 + hx, 10 + hx, t + face + 2, "i"); P(8 + hx, t + face + 1, "i"); }
  if (o.hat && !o.hood && !o.shirt) { Hl(7 + hx, 9 + hx, t - 1, "H"); Hl(6 + hx, 10 + hx, t, "H"); Hl(6 + hx, 10 + hx, t + 1, "H"); Hl(5 + hx, 11 + hx, t + 2, "H"); }
  if (o.hood) { for (let r = 0; r < hh; r++) P(5 + hx, t + r, "J"); Hl(7 + hx, 11 + hx, t + face - 1, "J"); }
  // arms
  const mid = sh + (o.kid ? 2 : 3);
  // a long stick, and a potato (a fist-sized lump) on it or in a hand
  const stick = (x0, y0, x1, y1) => over.push((big, Pb, Hb, PAD) => line(big, x0 + PAD, y0, x1 + PAD, y1, "q"));
  const spud = (x, y) => over.push((big, Pb, Hb, PAD) => { Hb(x + PAD, x + PAD + 2, y, "p"); Hb(x + PAD, x + PAD + 2, y + 1, "p"); Pb(x + PAD + 1, y, "h"); });
  // the stick put down behind a child who turns round to hand the potato on
  const behind = () => stick(-3, mid + 2, 9, mid + 2);
  if (f < 4) arm([9, 8, 6, 8][f], mid + 1);
  else if (f === F.STAND || f === F.NOD || f === F.SHAKE || f === F.LOOK) arm(7, mid + 1);
  else if (f === F.DROP) arm(11, sh - 1);
  else if (f === F.UP) arm(13, 0);
  else if (f === F.CARRY || f === F.CARRY2 || f === F.HOLD) { if (o.reach) arm(16, mid); else arm(13, mid - 1); } // (reach: the torch at arm's length)
  else if (f === F.HUG || f === F.HUG2) { arm(13, mid - 2); arm(14, mid + 1, 9); } // both arms round the branches
  else if (f === F.BEND) arm(o.reach ? 18 : 15, mid + 1, 10);
  else if (f === F.WARM) { arm(12, mid - 1); arm(12, mid - 3, 9); }
  else if (f === F.TALK) arm(12, mid - 1);
  else if (f === F.LAUGH) arm(10, mid - 1);
  else if (f === F.CHEER) { arm(3, 1, 7); arm(13, 1, 9); }
  else if (f === F.POINT) arm(14, sh - 3);
  else if (f === F.SIT) arm(11, mid);
  else if (f === F.STICK) { arm(9, mid - 1); arm(13, mid - 2, 9); stick(7, mid + 1, 20, mid - 2); spud(20, mid - 3); }
  else if (f === F.OVER) { arm(9, mid - 1); arm(12, mid - 1, 9); stick(7, mid, 31, mid); spud(30, mid - 1); } // a long stick, low, past her neighbour's knees
  else if (f === F.HIGH) { arm(9, mid - 2); arm(12, mid - 3, 9); stick(7, mid - 1, 18, mid - 5); spud(17, mid - 6); } // held up, over that long stick
  else if (f === F.BACK) { arm(8, mid - 1, 7); arm(11, mid - 3); stick(6, mid + 1, 16, sh - 2); spud(16, sh - 3); }
  else if (f === F.BLOW) { arm(7, mid - 1, 7); arm(10, mid - 3); stick(4, mid + 1, 13, sh - 2); spud(13, sh - 3); P(11 + hx, t + face + 2, "k"); }
  else if (f === F.TAKE) { arm(9, mid - 1, 7); arm(14, mid - 3); stick(6, mid + 1, 17, mid - 3); spud(15, mid - 4); }
  else if (f === F.BITE) { arm(9, mid, 7); arm(11, t + face + 2); stick(6, mid + 1, 19, mid + 1); spud(11, t + face + 1); }
  else if (f === F.HAS) { arm(11, mid - 2); spud(11, mid - 4); if (o.kid) behind(); }
  else if (f === F.OFFER) { arm(14, mid - 2); spud(14, mid - 4); behind(); }
  else if (f === F.GIVE) { arm(14, mid - 2); if (o.kid) behind(); }
  else if (f === F.BARE) { if (o.pad) { arm(9, mid - 1); arm(12, mid - 1, 9); stick(7, mid, 31, mid); } else { arm(9, mid - 1); arm(13, mid - 2, 9); stick(7, mid + 1, 20, mid - 2); } }
  return wide();
}
const FRAMES = 35;
const PEOPLE = {
  lighter: { who: { long: true, reach: true }, map: { J: "#3b3f4c", A: "#2c2f39", L: "#2e2a2a", B: "#1f1c1c", G: "#4d4136", C: "#3b3f4c", I: "#6a4a2a" } },
  man: { who: { hat: true }, map: { J: "#2f6f68", A: "#245650", H: "#c0392b", L: "#3a3f52", B: "#2e2a2a", G: "#f3c39c", C: "#e9e4d8", I: "#4a3522" } },
  woman: { who: { long: true }, map: { J: "#a4522f", A: "#833f24", L: "#394060", B: "#2e2a2a", G: "#f3c39c", C: "#f2c443", I: "#c9963f" } },
  old: { shirt: "#5d86b5", who: { hat: true, beard: true }, map: { J: "#7a6248", A: "#5f4b36", H: "#3f5a7a", L: "#4a4640", B: "#2e2a2a", G: "#f3c39c", C: "#8d2320", I: "#d8d5cf" } },
  kid1: { who: { kid: true, legs: 2 }, map: { J: "#e2453a", A: "#b4342c", L: "#2d4a7a", B: "#3a2a1e", G: "#f3c39c", C: "#ffffff", I: "#f2c443" } },
  kid2: { who: { kid: true, legs: 4 }, map: { J: "#2f8fd6", A: "#2470ab", L: "#3a3a42", B: "#3a2a1e", G: "#f3c39c", C: "#f2c443", I: "#5a3a1e" } },
  kid3: { who: { kid: true, legs: 3, long: true, pad: 16 }, map: { J: "#f2b31e", A: "#c98f12", L: "#4b3a66", B: "#3a2a1e", G: "#f3c39c", C: "#2d5ea8", I: "#a4522f" } },
};
const LOOKS_V = ["", "Rain", "Hot"];
// a palette character for each of the clothes' colours
const INKS = "αβγδεζηθικλμνξοπρστυφχψωабвгдежзиклмнопрстуфхцчшщэюяΓΔΘΛΞΠΣΦΨΩБГДЖЗИЙЛПЦЧШ";
// coats off: a paler jumper or shirt in the same hue, the forearms bare
const pale = (hex) => `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.45 + 255 * 0.55).toString(16).padStart(2, "0")).join("")}`;
// (the old man's shirt keeps a colour: with his white hair a pale one reads as stone)
const hotMap = (p) => { const shirt = p.shirt || pale(p.map.J); return { ...p.map, J: shirt, A: shirt, G: "#f3c39c" }; }; // (and no gloves)
const HEX = [...new Set(Object.values(PEOPLE).flatMap((p) => [...Object.values(p.map), ...Object.values(hotMap(p))]))];
const inkOf = (hex) => INKS[HEX.indexOf(hex)];
Object.assign(MB_PAL, Object.fromEntries(HEX.map((hex) => [inkOf(hex), hex])));
const rowsOf = (name, v) => {
  const p = PEOPLE[name], who = { ...p.who, hood: v === "Rain", shirt: v === "Hot" };
  const map = v === "Hot" ? hotMap(p) : p.map;
  return tint(Array.from({ length: FRAMES }, (_, f) => figure(who, f)), Object.fromEntries(Object.entries(map).map(([k, hex]) => [k, inkOf(hex)])));
};
const ROWS = Object.fromEntries(Object.keys(PEOPLE).flatMap((n) => LOOKS_V.map((v) => [`${n}${v}`, rowsOf(n, v)])));

// ---- the stack: a pointed heap of branches, prunings, pallets and stumps
const SW = 52, SH = 62, CX = 22, BASE = SH - 1;
const HEIGHTS = { h: [27, 18], t: [40, 20], f: [54, 21] };
const seeded = (s) => () => ((s = (s * 48271) % 2147483647) / 2147483647);
const topAt = (x, h, half) => { const u = Math.abs(x - CX) / (half + 1); return u >= 1 ? 0 : Math.round(h * Math.pow(1 - u, 0.8)); };
// how far from the middle the heap reaches at height y
const edgeAt = (size, y) => { const [h, half] = HEIGHTS[size]; return Math.round((half + 1) * (1 - Math.pow(y / h, 1.25))); };
// Where the pushed bundle and the leaned plank come to rest: the grid cell of
// the picture's top left. The stack with them on it is drawn with these same
// pictures, so nothing shows twice while the one covers the other.
const restAt = (size) => ({ bundle: [CX + edgeAt(size, 9) - 11, BASE - 9], plank: [CX + edgeAt(size, 13) - 5, BASE - 15] });
const lay = (g, rows, [x0, y0], flip) => {
  const art = flip ? rows.map((r) => [...r].reverse().join("")) : rows, at = (x, y) => art[y] && art[y][x] && art[y][x] !== ".";
  for (let y = -1; y <= art.length; y++) for (let x = -1; x <= art[0].length; x++) {
    if (at(x, y)) px(g, x0 + x, y0 + y, art[y][x]);
    else if (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1)) px(g, x0 + x, y0 + y, "o");
  }
};
function woodGrid(size, o = {}) {
  const [h, half] = HEIGHTS[size], g = grid(SW, SH), rnd = seeded(size === "h" ? 7 : size === "t" ? 7 : 7);
  for (let x = CX - half; x <= CX + half; x++) {
    const t = Math.max(1, topAt(x, h, half) - Math.floor(rnd() * 3));
    for (let y = 0; y < t; y++) { const v = Math.floor(rnd() * 8); px(g, x, BASE - y, v < 3 ? "t" : v < 5 ? "a" : v < 7 ? "c" : "b"); }
  }
  // branches poking out, prunings
  for (let i = 0; i < h * 2.4; i++) {
    const x = CX - half + rnd() * half * 2, y = rnd() * topAt(Math.round(x), h, half), d = x < CX ? -1 : 1, len = 3 + rnd() * 5;
    const x1 = Math.max(CX - half - 1, Math.min(CX + half + 1, x + d * len * 0.6)), y1 = Math.min(h + 1, y + len * 0.7);
    line(g, Math.round(x), BASE - Math.round(y), Math.round(x1), BASE - Math.round(y1), i % 3 === 0 ? "q" : i % 3 === 1 ? "c" : "a");
  }
  for (let i = 0; i < h / 4; i++) {
    const x = Math.round(CX - half * 0.6 + rnd() * half * 1.2), y = Math.round(4 + rnd() * Math.max(1, topAt(x, h, half) - 9));
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [1, 1], [2, -1], [-2, -1]]) px(g, x + dx, BASE - y - dy, (dx + dy) & 1 ? "m" : "M");
  }
  // pallets (slats with gaps) and stumps
  const pallet = (x, y) => { for (let r = 0; r < 7; r++) if (r % 2 === 0) hl(g, x, x + 9, BASE - y - r, "q"); else for (const d of [0, 4, 5, 9]) px(g, x + d, BASE - y - r, "p"); };
  const stump = (x, y) => { for (let r = 0; r < 4; r++) hl(g, x + (r === 0 || r === 3 ? 1 : 0), x + (r === 0 || r === 3 ? 4 : 5), BASE - y - r, "b"); hl(g, x + 2, x + 3, BASE - y - 1, "l"); hl(g, x + 2, x + 3, BASE - y - 2, "l"); };
  pallet(CX - half + 7, 2);
  stump(CX + 5, 0); stump(CX - 3, 0);
  if (size !== "h") pallet(CX - 2, Math.round(h * 0.34));
  if (size === "f") pallet(CX - 8, Math.round(h * 0.58));
  line(g, CX - 1, BASE - h + 6, CX + 1, BASE - h - 2, "a");
  line(g, CX + 2, BASE - h + 7, CX + 5, BASE - h + 1, "c");
  if (o.loaded) { // the bundle pushed on, lying on the slope; the plank leaned on it
    lay(g, BUNDLE, restAt(size).bundle, true);
    lay(g, PLANK_LEAN, restAt(size).plank);
  }
  return g;
}
const tipHeap = (g) => {
  const rnd = seeded(91);
  for (let x = 34; x <= 50; x++) {
    const t = Math.round(9 * (1 - Math.pow(Math.abs(x - 41) / 10, 2)));
    for (let y = 0; y <= t; y++) px(g, x, BASE - y, rnd() < 0.5 ? "m" : rnd() < 0.6 ? "M" : "c");
  }
  return g;
};
const snowy = (rows) => {
  const g = rows.map((r) => r.split(""));
  for (let x = 0; x < g[0].length; x++) { const y = rows.findIndex((r) => r[x] !== "."); if (y >= 0) { if (g[y + 1]) g[y + 1][x] = "n"; if (x % 3 && g[y + 2] && g[y + 2][x] !== ".") g[y + 2][x] = "g"; } }
  for (const [x, y] of [[16, 40], [24, 28], [28, 45], [20, 50]]) if (g[y][x] !== ".") { g[y][x] = "n"; g[y][x + 1] = "n"; g[y][x + 2] = "g"; }
  return g.map((r) => r.join(""));
};
// The stack on fire: the glow among the wood up to `level` of its height,
// tongues at the top once it is all alight (flames 0..1), sway for the frame.
function burnRows(level, flames, sway) {
  const [h, half] = HEIGHTS.f, g = woodGrid("f"), rnd = seeded(17), lit = h * level;
  for (let x = CX - half; x <= CX + half; x++) {
    const t = topAt(x, h, half);
    for (let y = 0; y < t && y < lit; y++) {
      const core = 1 - Math.abs(x - CX) / (half + 1) - y / (lit * 1.6), v = rnd();
      if (g[BASE - y][x] !== "." && v < 0.3 + core * 0.7) g[BASE - y][x] = core > 0.45 && v < 0.35 ? "F" : core > 0.12 ? "E" : "R";
    }
  }
  const tongue = (cx, base, height, width) => {
    for (let j = 0; j < height; j++) {
      const t = j / height, w = Math.round((width / 2) * (1 - t)), mid = Math.round(cx + Math.sin(j / 3 + sway * 2) * t * 1.6);
      for (let d = -w; d <= w; d++) px(g, mid + d, BASE - base - j, Math.abs(d) === w || t > 0.75 ? "R" : Math.abs(d) <= w - 2 && t < 0.45 ? "F" : "E");
    }
  };
  if (flames > 0) {
    tongue(CX, Math.round(h * 0.55 * flames), Math.round(30 * flames), Math.round(13 * flames));
    tongue(CX - 9, Math.round(h * 0.22), Math.round((19 + sway * 2) * flames), 9);
    tongue(CX + 9, Math.round(h * 0.26), Math.round((21 - sway * 2) * flames), 9);
  }
  // black branches in front of the flames
  const r2 = seeded(31);
  for (let i = 0; i < 34; i++) {
    const x = CX - half + 3 + r2() * (half * 2 - 6), y = r2() * topAt(Math.round(x), h, half) * 0.85, d = x < CX ? 1 : -1, len = 4 + r2() * 6;
    line(g, Math.round(x), BASE - Math.round(y), Math.round(x + d * len * 0.6), BASE - Math.round(y + len * 0.6), i % 3 ? "t" : "a");
  }
  return out(g);
}
function heapRows() {
  const g = grid(SW, SH), rnd = seeded(3);
  for (let x = CX - 19; x <= CX + 19; x++) {
    const t = Math.round(9 * (1 - Math.pow(Math.abs(x - CX) / 20, 2)));
    for (let y = 0; y <= t; y++) { const v = rnd(); px(g, x, BASE - y, y < t - 2 && v < 0.45 ? (v < 0.2 ? "E" : "R") : v < 0.7 ? "t" : "x"); }
  }
  line(g, CX - 14, BASE - 3, CX - 4, BASE - 12, "t"); line(g, CX + 3, BASE - 6, CX + 13, BASE - 11, "a");
  return out(g);
}
const WOOD = { h: ["h", {}], hL: ["h", { loaded: 1 }], t: ["t", {}], tL: ["t", { loaded: 1 }], f: ["f", {}], fL: ["f", { loaded: 1 }], fT: ["f", { tip: 1 }] };
const woodRows = (k) => { const [size, o] = WOOD[k], g = woodGrid(size, o); return out(o.tip ? tipHeap(g) : g); };
const STACK_NAMES = [...Object.keys(WOOD), ...Object.keys(WOOD).map((k) => `${k}S`), "lit1", "lit2", "lit3", "burn", "burnb", "low", "lowb", "heap"];
const stackFrames = () => {
  const bare = Object.keys(WOOD).map(woodRows);
  return [...bare, ...bare.map(snowy), burnRows(0.2, 0, 0), burnRows(0.45, 0, 0), burnRows(0.72, 0.45, 0),
    burnRows(1, 1, 0), burnRows(1, 1, 1), burnRows(0.62, 0.45, 0), burnRows(0.62, 0.45, 1), heapRows()];
};
const STATES = Object.fromEntries(STACK_NAMES.map((n, i) => [n, i]));
Object.assign(STATES, { burn: [STATES.burn, 2], low: [STATES.low, 2] });
delete STATES.burnb; delete STATES.lowb;
const burning = (f) => f >= Object.keys(WOOD).length * 2; // past the unlit ones, bare and snowed on

// ---- the small fire in its ring of stones
function smallRows(sway) {
  const g = grid(16, 7), [, H] = pen(g);
  line(g, 3, 5, 11, 3, "a"); line(g, 12, 5, 4, 3, "c"); line(g, 6, 5, 9, 2, "t");
  if (sway != null) for (const [x, h] of [[5, 3 + sway], [8, 5 - sway], [10, 3]]) for (let j = 0; j < h; j++) { const w = j < h / 2 ? 1 : 0; for (let d = -w; d <= w; d++) px(g, x + d, 4 - j, j > h - 2 ? "R" : d === 0 && j < h / 2 ? "F" : "E"); }
  for (let x = 1; x <= 13; x += 3) { H(x, x + 1, 5, "x"); H(x, x + 1, 6, "i"); }
  return out(g);
}

// ---- things
const rowsFrom = (w, h, fn) => { const g = grid(w, h); fn(g, ...pen(g)); return out(g); };
const BUNDLE = rowsFrom(14, 6, (g, P, H) => {
  for (let r = 1; r <= 4; r++) H(r % 2, 12, r, r % 3 === 0 ? "a" : r % 2 ? "c" : "q");
  line(g, 9, 2, 13, 0, "c"); line(g, 3, 1, 0, 0, "a"); line(g, 10, 4, 13, 5, "c"); for (let r = 1; r <= 4; r++) P(6, r, "P");
});
const PLANK_UNDER = rowsFrom(18, 16, (g) => { for (let d = 0; d < 2; d++) line(g, 1, 9 + d, 16, 5 + d, d ? "p" : "q"); });
const PLANK_LEAN = rowsFrom(18, 16, (g) => { for (let d = 0; d < 2; d++) line(g, 13 + d, 15, 5 + d, 1, d ? "p" : "q"); });
// (its top is in the middle of the picture: two placed at one spot, one mirrored, meet there)
const HUT_PLANK = rowsFrom(28, 18, (g) => { for (let d = 0; d < 2; d++) line(g, 1 + d, 17, 13 + d, 0, d ? "l" : "q"); });
const PIECE = rowsFrom(8, 2, (g, P, H) => { H(0, 7, 0, "q"); H(0, 7, 1, "p"); P(7, 0, "l"); P(0, 1, "a"); });
const CLUMP = rowsFrom(12, 7, (g, P, H) => { line(g, 0, 5, 11, 2, "c"); line(g, 2, 6, 8, 0, "a"); line(g, 3, 1, 9, 6, "c"); for (const [x, y] of [[2, 3], [4, 2], [6, 1], [9, 1], [5, 4], [7, 3], [9, 4], [3, 5], [1, 4], [7, 5]]) { H(x, x + 1, y, (x + y) % 2 ? "m" : "M"); P(x, y + 1, "m"); } });
// the torch: a stick as long as a forearm with a small steady flame; held upright, or tipped into the foot
// (upright it carries her glove, so the stick shows above and below the hand)
const torchUp = (glove) => rowsFrom(5, 7, (g, P, H) => { P(2, 0, "F"); H(1, 3, 1, "E"); P(2, 1, "F"); for (let y = 2; y <= 6; y++) P(2, y, "a"); H(1, 3, 4, glove); H(1, 3, 5, glove); });
const TORCH_IN = rowsFrom(8, 6, (g, P, H) => { line(g, 7, 1, 2, 4, "a"); P(1, 3, "E"); H(0, 2, 4, "F"); H(0, 2, 5, "E"); P(1, 2, "R"); });
// a small plain car (facing right) with a low two-wheeled trailer behind it;
// RAMP clear columns behind for the board let down. load: 0 (empty) to 4.
const RAMP = 7;
function rigRows(load, driver, open) {
  return rowsFrom(58 + RAMP, 10, (g) => {
    const o = RAMP, P = (x, y, c) => px(g, x + o, y, c), H = (a, b, y, c) => hl(g, a + o, b + o, y, c), V = (x, a, b, c) => { for (let y = a; y <= b; y++) P(x, y, c); };
    const wheel = (x) => { H(x + 1, x + 4, 6, "k"); for (let y = 7; y <= 8; y++) H(x, x + 5, y, "k"); H(x + 1, x + 4, 9, "k"); H(x + 2, x + 3, 7, "i"); };
    if (load) { const rnd = seeded(23); for (let x = 3; x <= 19; x++) { const t = Math.round((load / 4) * (4 * (1 - Math.pow((x - 11) / 9.5, 2)) + (x % 3 === 0 ? 1 : 0))); for (let y = 0; y < t; y++) P(x, 4 - y, rnd() < 0.45 ? "m" : rnd() < 0.7 ? "M" : "c"); } }
    for (let y = 5; y <= 6; y++) H(2, 20, y, y === 5 ? "i" : "x");
    V(1, 4, 6, open ? "." : "x");
    if (open) { line(g, o + 1, 5, 0, 9, "i"); line(g, o + 2, 6, 1, 9, "x"); }
    H(21, 25, 6, "k");
    wheel(8);
    // the estate car: a long flat roof, two rows of glass, a short bonnet
    for (let y = 4; y <= 7; y++) H(26, 56, y, "z");
    H(26, 26, 6, "R"); H(56, 56, 5, "y");
    H(28, 45, 1, "z"); H(27, 46, 2, "z"); H(27, 47, 3, "z");
    for (let y = 2; y <= 3; y++) { H(29, 37, y, "g"); H(40, 43 + y, y, "g"); }
    if (driver) { H(41, 43, 2, "P"); H(41, 43, 3, "s"); P(43, 3, "k"); }
    V(39, 2, 7, "k"); H(36, 37, 5, "i");
    wheel(29); wheel(47);
  });
}
// 0 driving, loaded; 1 standing; 2-5 the board down, the load going; 6 the
// board down, empty; 7 standing, empty; 8 driving away
const RIG = [rigRows(4, true, false), rigRows(4, false, false), rigRows(4, false, true), rigRows(3, false, true), rigRows(2, false, true), rigRows(1, false, true), rigRows(0, false, true), rigRows(0, false, false), rigRows(0, true, false)];
const HARE = [
  [".........a..", "........aa..", "........ab..", ".......bbb..", ".......bbkb.", "....bbbbbb..", "...bbbbbb...", "..lbbbbbb...", "..lbbbbbb...", ".....bb.bb.."],
  ["......a.....", "......aa....", ".......ab...", ".......bbb..", "......bkbb..", "....bbbbbb..", "...bbbbbb...", "..lbbbbbb...", "..lbbbbbb...", ".....bb.bb.."],
  ["............", "......aa....", ".......aa...", "........bbb.", "...bbbbbbkb.", "..bbbbbbbb..", ".lbbbbbbb...", ".lbb....bb..", ".b........b.", "b..........b"],
];
const STEAM = ["....iii.....", "..iiiiiii...", ".iiiiiiiiii.", "iiiiiiiiiiii", ".iiiiiiiii..", "...iii.iii.."];
const HOUSE = rowsFrom(12, 8, (g, P, H) => { H(3, 8, 0, "Q"); H(2, 9, 1, "Q"); H(1, 10, 2, "Q"); H(0, 11, 3, "Q"); for (let y = 4; y <= 7; y++) H(1, 10, y, "W"); H(3, 4, 5, "z"); H(7, 8, 5, "z"); H(7, 8, 6, "a"); });
const BREATH = [".xxx.", "xiiix", ".xxx."];
// smoke the wind carries off the top of the stack: grey with a darker edge
const SMOKE = ["..xxx...", ".xiiixx.", "xiiiiiix", "xiiiiiix", ".xxiixx.", "...xx..."];
const TUFT = [["..M...", "M.M.m.", "Mm.mm.", ".mmm.."]];

const MB = (frames, o = {}) => ({ frames, pal: MB_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(ROWS).map((n) => [n, MB(ROWS[n])])),
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((n) => LOOKS_V.map((v) => [`${n}${v}Snow`, MB(snowTop(ROWS[`${n}${v}`], { rel: true, skip: "phq" }), { ring: false })]))),
  stack: MB(stackFrames()), smallFire: MB([smallRows(null), smallRows(0), smallRows(1)]),
  bundle: MB([BUNDLE]), plank: MB([PLANK_UNDER]), plankLean: MB([PLANK_LEAN]), hutPlank: MB([HUT_PLANK]), piece: MB([PIECE]), clump: MB([CLUMP]),
  torch: MB([torchUp("G")]), torchHot: MB([torchUp("s")]), torchIn: MB([TORCH_IN]), rig: MB(RIG), smoke: MB([SMOKE], { ring: false, scale: 3 }), breath: MB([BREATH], { ring: false }), hare: MB(HARE), steam: MB([STEAM], { ring: false, scale: 3 }),
  house: MB([HOUSE], { scale: 1 }), tuft: MB(TUFT, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
//   cells: small hours, dawn, morning, afternoon, dusk, night
const LEAD = ["still", "still", "carry", "carry", "look", "look"];
const DAY_SCENES = ["still", "still", "carry", "trailer", "lighting", "round"];
const storm = (ctx) => ctx.family === "storm" || ctx.family === "exceptional";
// st: what the date has seen: loaded (the bundle), tipped, lit, burned
function planOf(ctx, st = {}) {
  const c = cell(ctx), wild = storm(ctx), snow = ctx.family === "snow" ? "S" : "";
  if (ctx.part === "lead") {
    const k = ctx.daysToDay >= 2 ? "h" : "t";
    return { scene: LEAD[c], stack: `${k}${st.loaded ? "L" : ""}${snow}`, small: null };
  }
  let scene = DAY_SCENES[c], small = null;
  const unlit = `${st.tipped ? "fT" : st.loaded ? "fL" : "f"}${snow}`;
  let stack = unlit;
  if (c === 3 && st.tipped) scene = wild ? "look" : "hut";
  if (c === 4 && st.lit) scene = "round";
  if ((c === 4 || c === 5) && wild) {
    scene = st.burned ? "heap" : "refuse";
    stack = st.burned ? "heap" : unlit;
  } else if (c === 5 || (c === 4 && st.lit)) stack = ctx.family === "rain" ? "low" : "burn";
  if (!wild && scene === "lighting") small = "laid";
  if (!wild && scene === "round") small = "burn";
  return { scene, stack, small };
}
// what a phase plays, in order (with a memory: the one scene due now)
function sceneOf(ctx, st) {
  if (st) return planOf(ctx, st).scene;
  const first = planOf(ctx, {}).scene, then = planOf(ctx, { tipped: true, lit: true, burned: true }).scene;
  return first === then ? first : [first, then];
}
// The stage on a card w px wide (pure): distances from the stack's end of the
// card. null: too narrow for a stack. hot: the grown-ups a step further.
// The children sit beside the small fire, never in its flames: one at each
// side, and one more on the left, a body further out, with a longer stick.
const seats = (f) => [f - 34, f + 34, f - 58];
function stageOn(w, hot) {
  if (w < 200) return null;
  if (w < 260) return { kind: "small", scale: 0.75, adults: [hot ? 124 : 104], kids: [148], fire: 178, sit: null };
  if (w < 340) {
    const f = Math.min(w - 52, 236);
    return { kind: "narrow", scale: 0.85, adults: (hot ? [120, 102, 76] : [120, 102, 80]).map((d) => f - d), kids: seats(f), fire: f, sit: f - 80 };
  }
  // (in the heat the fire and all round it a little further along, where the card has the room)
  const base = Math.min(287, w - 56), e = hot ? Math.max(0, Math.min(6, w - 56 - base)) : 0, f = base + e;
  return { kind: "wide", scale: 1, adults: (hot ? [137 + e, 119 + e / 2, 101, 77] : [155, 133, 111, 89]).map((d) => f - d), kids: seats(f), fire: f, sit: f - (hot ? 80 : 84) };
}

// ---- the field on a card
const PW = (SW + 2) * 2, PH = (SH + 2) * 2, FIRE_W = 36;
const STACK_ID = "meierblis", SMALL_ID = "meierblis-small";
function pickStage(run, D) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= 200), kept = all.find((c) => c.el === D.el);
  if (kept) return kept;
  const tall = all.filter((c) => c.room >= 124), upper = upperCards(tall, 260);
  const list = upper.length ? upper : byTop(tall.length ? tall : all, () => true);
  const card = blankFirst(list, { w: PW, up: PH })[0] || null;
  if (card) D.el = card.el;
  return card;
}
function dressStack(run, box) {
  const b = box.data, ctx = run.ctx(), wrap = box.el.querySelector(".ember-w"), glow = box.el.querySelector(".ember-g .glow");
  if (glow) { glow.style.animation = "none"; glow.style.opacity = ctx.family === "fog" ? "0" : "0.8"; }
  if (b.side < 0) wrap.style.transform = `scale(${-b.scale}, ${b.scale})`;
  // in fog one wide soft disc
  if (ctx.family === "fog" && burning(b.f)) {
    const d = Math.round(180 * b.scale);
    wrap.insertAdjacentHTML("beforebegin", `<div data-k="fog" style="position:absolute;left:${Math.round((box.w - d) / 2)}px;top:${box.h - Math.round(d * 0.72)}px;width:${d}px;height:${Math.round(d * 0.72)}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,186,100,.95),rgba(255,165,80,.7) 50%,rgba(255,160,75,0))"></div>`);
    wrap.style.filter = "blur(1.6px)";
  }
}
function layStack(X) {
  const { run, P, S, D } = X, card = X.card, at = X.at;
  const side = X.side, scale = Math.max(0.55, Math.min(at.scale, ((card.room || 130) - 4) / PH));
  const w = Math.round(PW * scale), x = side > 0 ? card.left + 3 : card.left + card.width - 3 - w;
  X.scale = scale;
  X.mid = 3 + (CX + 1.5) * 2 * scale; // the heap's middle, from its end of the card
  let d = propLive(run.mbStack);
  if (d && (d.data.side !== side || d.data.scale !== scale)) { X.drop(d); d = null; }
  if (!d) {
    d = run.mbStack = emberFire(run, card, {
      id: STACK_ID, sprite: S.stack, frames: STATES, lit: burning, state: P.stack, at: (x + w / 2 - card.left) / card.width, w, h: Math.round(PH * scale), scale, inset: 2, step: 900,
      glow: 100, glowMax: 100, glowAt: [(CX + 1) * 2, PH - 30], smokeAt: [(CX + 1) * 2, 20], data: { side }, grow: fadeIn, leave: fadeOut, drawn: (box) => dressStack(run, box),
    });
    d.slide = false;
    DECOR.redraw(d);
  } else setStack(run, d, P.stack, 1800);
  return d;
}
// The stack to another state: the new picture comes up over the old one, which
// stays solid until it is covered, so nothing shows through the heap.
async function setStack(run, d, state, ms) {
  while (d.ember && d.ember.fading) await d.ember.fading;
  const box = firstBox(d), old = box && box.el.querySelector(".ember-f");
  const done = emberSet(run, d, state, ms);
  if (old && old.isConnected && old.parentNode.querySelectorAll(".ember-f").length > 1) run.fx(old, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: ms, fill: "forwards" });
  return done;
}
// The small fire in its ring of stones, or none.
function laySmall(X, state, ms = 600) {
  const { run, S, card } = X;
  let d = propLive(run.mbSmall);
  if (!state || !card) { if (d) { run.mbSmall = null; X.drop(d); } return null; }
  const x = X.x(X.at.fire), frames = { laid: 0, burn: [1, 2] };
  if (d && Math.abs(d.data.x - x) > 1) { X.drop(d); d = null; }
  if (!d) {
    d = run.mbSmall = emberFire(run, card, {
      id: SMALL_ID, sprite: S.smallFire, frames, lit: (f) => f > 0, state, at: (x - card.left) / card.width, inset: 0, step: 700, sink: 2,
      glow: 46, glowMax: 46, glowAt: [18, 10], smoke: false, data: { x }, grow: fadeIn, leave: fadeOut,
      drawn: (box) => { const g = box.el.querySelector(".ember-g .glow"); if (g) { g.style.animation = "none"; g.style.opacity = "0.75"; } },
    });
    d.slide = false;
    DECOR.redraw(d);
  } else emberSet(run, d, state, ms);
  return d;
}
// The village on Texel, far off: a strip of sea, the flat green field, low
// roofs; and grass on the stage's own card, leaning with the wind.
function layLand(X) {
  const { run, S, ctx, card } = X, fog = ctx.family === "fog";
  let v = propLive(run.mbVillage);
  if (fog) { if (v) { run.mbVillage = null; X.drop(v); } }
  else if (!v) {
    const w = 150, spot = { w, up: 16 };
    const list = DECOR.forDecor(run.owner).filter((c) => c.width >= 260 && (!card || c.el !== card.el) && c.room >= 30);
    const ordered = byTop(list, () => true), other = blankFirst(ordered, spot)[0];
    if (other) {
      v = run.mbVillage = run.decorate({
        id: "meierblis-village", zone: "top-right", w, h: 17, inset: 4, sink: 2, pick: onCardEl(other.el), grow: fadeIn, leave: fadeOut,
        draw: (box) => {
          const night = ["dusk", "night"].includes(box.ctx.phase), snow = box.ctx.family === "snow";
          const sea = night ? "#1d3050" : "#3c6f96", field = snow ? "#dfe7ef" : night ? "#31532f" : "#5f9a48";
          box.el.innerHTML = `<div data-k="sea" style="position:absolute;left:0;top:9px;width:${box.w}px;height:3px;border-radius:2px;background:${sea}"></div>`
            + `<div style="position:absolute;left:0;top:12px;width:${box.w}px;height:5px;border-radius:12px 12px 3px 3px;background:${field}"></div>`
            + [12, 30, 52, 118].map((x) => imgHtml(S.house, x, box.h - S.house.h - 3, { attrs: 'data-k="roof"' })).join("");
        },
      });
    }
  }
  if (!card) return;
  const lean = windOf(ctx) >= 2 ? 24 : 0; // (downwind is to the right, as the smoke goes)
  const fire = X.side > 0 ? X.at.fire : card.width - X.at.fire; // (from the card's left)
  let g = propLive(run.mbGrass);
  if (g && (g.data.lean !== lean || g.data.fire !== fire)) { X.drop(g); g = null; }
  if (!g) {
    run.mbGrass = run.decorate({
      id: "meierblis-grass", zone: "top", h: 12, inset: 6, sink: 3, data: { lean, fire }, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
      draw: (box) => { box.el.innerHTML = [0.03, 0.33, 0.47, 0.62, 0.86, 0.97].map((f) => f * (box.w - S.tuft.w)).filter((x) => Math.abs(6 + x + S.tuft.w / 2 - box.data.fire) > 18 + S.tuft.w / 2).map((x) => frameHtml(S.tuft, 0, x, box.h - S.tuft.h, { foot: true, style: `transform:skewX(${-box.data.lean}deg)` })).join(""); },
    });
  }
}

// ---- people and things
const variant = (ctx) => (ctx.family === "rain" || storm(ctx) ? "Rain" : ctx.band === "hot" ? "Hot" : "");
function person(X, name, role) {
  const { C, S, run, ctx, look } = X, v = variant(ctx), kid = !!PEOPLE[name].who.kid;
  const a = C.actor(S[`${name}${v}`], role || (kid ? "child" : name), {
    speed: X.speed, cycle: 520,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: null, strips: { snow: S[`${name}${v}Snow`] } });
      if (look.breath) follow(run, el, breathing(run, PEOPLE[name].who), 150);
    },
  });
  a.el.style.opacity = "0";
  a.el.dataset.v = v || "dry";
  a.kid = kid;
  return a;
}
const seated = (f) => (f >= F.SIT && f <= F.BARE) || f === F.OVER || f === F.OFFER || f === F.HIGH;
function breathing(run, who) {
  let next = 0;
  return (pos, el) => {
    const now = performance.now();
    if (now < next || +getComputedStyle(el).opacity < 0.95) return;
    next = now + 1300 + Math.random() * 600;
    const f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(el.fr.firstChild).transform).m41 / pos.w);
    const down = seated(f) ? (who.kid ? who.legs - 1 : 3) : f === F.BEND ? 2 : 0, row = (who.kid ? 8 : 10) + down;
    rise(run, run.stage, sprites().breath, pos.x + pos.d * 12, pos.top + row * 2 + 3, { up: 6, dx: pos.d * 2, ms: 700, clear: true, cls: "mb-breath" });
  };
}
const thing = (X, sp, name) => { const a = X.C.actor(sp, name, { speed: X.speed }); a.el.style.opacity = "0"; return a; };
const show = (X, a, ms = 500) => $(X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms));
const hide = (X, list, ms = 500) => $(Promise.all(list.map((a) => X.C.move(a.el, [{ opacity: +(a.el.style.opacity || 1) }, { opacity: 0 }], ms))).then((r) => r.every(Boolean)));
// put a figure at distance u, facing the stack (away: from it)
const put = (X, a, u, f = F.STAND, away = false) => { X.C.place(a, X.x(u), X.y); X.C.pose(a, f, away ? X.side : -X.side); };
const pose = (X, a, f, away) => X.C.pose(a, f, away == null ? a.d : away ? X.side : -X.side);
// walk to u and stand there in frame f
async function go(X, a, u, f = F.STAND, carry = false) {
  a.carry = carry === true ? F.CARRY : carry || null;
  await $(X.C.walk(a, X.L, X.x(u)));
  X.C.pose(a, f, a.d);
  return true;
}
const all = (list) => $(Promise.all(list).then((r) => r.every(Boolean)));
// a figure comes from the far end of the card: seen as it starts to walk
function arrive(X, a, u, f, carry, from = X.far) {
  X.C.place(a, X.x(from), X.y);
  X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500);
  return go(X, a, u, f, carry);
}
// and leaves the way it came, fading at the end
function leaveFar(X, a, carry) {
  const ms = (Math.abs(X.x(X.far) - a.x) / a.speed) * 1000;
  X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500, "linear", Math.max(0, ms - 500));
  return go(X, a, X.far, F.STAND, carry);
}
// a thing that keeps its place beside a figure while it walks: dx px towards
// the way the figure faces, dy px above the ground
const beside = (X, t, a, dx, dy, x = a.x) => X.C.place(t, x + a.d * dx, X.y - dy, a.d);
function walkWith(X, a, t, dx, dy, u, hug) {
  const to = X.x(u), d = Math.sign(to - a.x) || a.d, ms = (Math.abs(to - a.x) / t.speed) * 1000;
  X.C.pose(t, 0, d);
  return [X.C.move(t.el, [X.C.at(t, t.x, t.y), X.C.at(t, to + d * dx, t.y)], ms).then((ok) => { if (ok) { t.x = to + d * dx; X.C.place(t, t.x, X.y - dy); } return ok; }), go(X, a, u, hug ? F.HUG : F.HOLD, hug ? F.HUG : true)];
}
// the thing moved from where it is to (x, height dy)
function moveTo(X, t, x, dy, ms) {
  const from = X.C.at(t, t.x, t.y);
  t.x = x; t.y = X.y - dy;
  return $(X.C.move(t.el, [from, X.C.at(t, t.x, t.y)], ms, "ease-in-out"));
}
// Coats lean with a strong wind.
const lean = (X, a) => { if (X.wind) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = `rotate(${-8 * X.side}deg)`; } };

// ---- the scenes
async function still(X) {
  const { C } = X, h = thing(X, X.S.hare, "hare"), u0 = X.card ? X.at.adults[0] - 34 : X.far * 0.5;
  C.place(h, X.x(u0), X.y);
  C.pose(h, 0, -X.side);
  await $(C.wait(800));
  await show(X, h);
  await $(C.wait(1600));
  C.pose(h, 1, -X.side);
  await $(C.wait(1400));
  C.pose(h, 0, -X.side);
  await $(C.wait(900));
  let u = u0;
  const hops = 6, step = Math.min(60, (X.far - u0) / hops);
  for (let i = 0; i < hops; i++) {
    C.pose(h, 2, X.side);
    u += step;
    if (i === hops - 1) C.move(h.el, [{ opacity: 1 }, { opacity: 0 }], 420);
    await $(C.jump(h, X.x(u), X.y, 12, 2, 420));
    C.pose(h, 0, X.side);
    await $(C.wait(160));
  }
  await $(C.wait(800));
}
async function carry(X) {
  // (the bundle before the man: his arms go over it)
  const { C, S } = X, plank = thing(X, S.plank, "plank"), kid = person(X, "kid2"), bundle = thing(X, S.bundle, "bundle"), man = person(X, "man");
  [man, kid].forEach((a) => lean(X, a));
  const size = X.ctx.part === "day" ? "f" : X.ctx.daysToDay >= 2 ? "h" : "t";
  // (the u of a picture's middle whose top left lies on that cell of the stack)
  const col = (c) => Math.round(X.mid + c * 2 * X.scale), rest = restAt(size), mid = ([c], wide) => Math.round(3 + (c + 1 + wide / 2) * 2 * X.scale);
  const high = ([, r], rows) => Math.round((BASE - r - rows + 1) * 2 * X.scale);
  const um = col(edgeAt(size, 0)) + 8, uk = um + 34;
  const start = (a, t, dx, dy, from) => {
    C.place(a, X.x(from), X.y, -X.side); C.place(t, X.x(from) - X.side * dx, X.y - dy, -X.side);
    C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500); C.move(t.el, [{ opacity: 0 }, { opacity: 1 }], 500);
  };
  start(man, bundle, 12, 10, X.far);
  start(kid, plank, 1, -3, X.far + 30);
  await all([...walkWith(X, man, bundle, 12, 10, um, true), ...walkWith(X, kid, plank, 1, -3, uk)]);
  await $(C.wait(700));
  // he pushes the bundle onto the stack
  pose(X, man, F.BEND);
  await moveTo(X, bundle, X.x(mid(rest.bundle, 14)), high(rest.bundle, 6), 900);
  X.D.st.loaded || diaryMark(X.D, "loaded");
  await $(C.wait(500));
  // the child leans the plank against it, the man stepping back past it
  await all([go(X, man, uk + 26), go(X, kid, um + 6, F.HOLD, false), moveTo(X, plank, X.x(um - 10), 3, 1000)]);
  pose(X, man, F.STAND, false); pose(X, kid, F.BEND, false);
  await $(C.wait(300));
  C.swap(plank, S.plankLean);
  C.pose(plank, 0, X.side);
  await moveTo(X, plank, X.x(mid(rest.plank, 18)), high(rest.plank, 16), 600);
  await $(C.wait(700));
  // the stack takes them
  if (X.stack) await $(setStack(X.run, X.stack, `${size}L${X.ctx.family === "snow" ? "S" : ""}`, 700));
  await hide(X, [bundle, plank]);
  await go(X, kid, um + 28);
  pose(X, man, F.LOOK, false); pose(X, kid, F.LOOK, false);
  await $(C.wait(2200));
  await all([leaveFar(X, man), leaveFar(X, kid)]);
  await $(C.wait(600));
}
async function look(X) {
  const { C } = X, old = person(X, "old"), kid = person(X, "kid1"), u = X.at.adults[0] - 24;
  [old, kid].forEach((a) => lean(X, a));
  await all([arrive(X, kid, u, F.STAND, false), arrive(X, old, u + 30, F.STAND, false, X.far + 30)]);
  await $(C.wait(500));
  pose(X, kid, F.UP);
  await $(C.wait(900));
  for (let i = 0; i < 2; i++) { pose(X, old, F.NOD); await $(C.wait(450)); pose(X, old, F.STAND); await $(C.wait(450)); }
  await $(C.wait(800));
  pose(X, kid, F.STAND);
  await $(C.wait(300));
  await all([leaveFar(X, old), leaveFar(X, kid)]);
  await $(C.wait(500));
}
// The car backs its trailer in, the prunings slide off, he drives off.
async function trailer(X) {
  // (the man before the car: he gets out on its far side and walks behind it)
  const { C, S, run, at } = X, man = person(X, "man", "driver"), rig = thing(X, S.rig, "rig");
  // rear: the foot of the board let down; the car's door further along
  const rear = Math.round(106 * at.scale) + 20, half = S.rig.w / 2, spot = rear + half - 2, tail = rear + 14, door = rear + 74, LOW = 22;
  // up from behind the car, or down behind it (nothing of him below the ground)
  const behindCar = (down) => {
    const up = { ...C.at(man, man.x, X.y), clipPath: "inset(0 0 0px 0)" }, low = { ...C.at(man, man.x, X.y + LOW), clipPath: `inset(0 0 ${LOW}px 0)` };
    return $(C.move(man.el, down ? [up, low] : [low, up], 700, "ease-in-out"));
  };
  const from = Math.max(spot + 40, X.far - half + 10);
  C.place(rig, X.x(from), X.y, X.side);
  C.pose(rig, 0, X.side);
  await show(X, rig, 700);
  const t = (Math.abs(from - spot) / 36) * 1000, back = C.at(rig, rig.x, X.y);
  rig.x = X.x(spot);
  await $(C.move(rig.el, [back, C.at(rig, rig.x, X.y)], Math.max(1500, t), "ease-out"));
  await $(C.wait(700));
  // he gets out, lets the board down and steps out of the way
  put(X, man, door, F.STAND);
  man.el.style.clipPath = `inset(0 0 ${LOW}px 0)`;
  C.place(man, man.x, X.y + LOW);
  man.el.style.opacity = "1";
  C.pose(rig, 1, X.side);
  await behindCar(false);
  man.el.style.clipPath = "";
  C.place(man, man.x, X.y);
  await go(X, man, tail - 6);
  pose(X, man, F.BEND, true);
  await $(C.wait(500));
  C.pose(rig, 2, X.side);
  pose(X, man, F.UP);
  await $(C.wait(500));
  await go(X, man, tail + 30);
  pose(X, man, F.STAND, false);
  // the prunings slide down the board and along the ground to the stack's foot
  const foot = [rear - 26, rear - 12, rear - 36, rear - 20], clumps = [];
  for (let i = 0; i < 4; i++) {
    const c = thing(X, S.clump, "prunings");
    clumps.push(c);
    C.place(c, X.x(tail + 10), X.y - 8, X.side);
    c.el.style.opacity = "1";
    C.pose(rig, 3 + i, X.side);
    const x1 = X.x(foot[i]), dy = i === 3 ? 7 : 0;
    const path = [C.at(c, c.x, c.y), C.at(c, X.x(tail), X.y - 6), C.at(c, X.x(rear - 2), X.y), C.at(c, x1, X.y - dy)];
    c.x = x1; c.y = X.y - dy;
    await $(C.move(c.el, path, 1200, "ease-in"));
  }
  diaryMark(X.D, "tipped");
  if (X.stack) await $(setStack(run, X.stack, X.ctx.family === "snow" ? "fTS" : "fT", 1500));
  await hide(X, clumps, 700);
  await go(X, man, tail - 6);
  pose(X, man, F.BEND, true);
  await $(C.wait(700));
  C.pose(rig, 7, X.side);
  await $(C.wait(500));
  await go(X, man, door);
  await behindCar(true);
  man.el.style.opacity = "0";
  C.pose(rig, 8, X.side);
  await $(C.wait(600));
  C.move(rig.el, [{ opacity: 1 }, { opacity: 0 }], 700, "linear", Math.max(0, ((from - spot) / 46) * 1000 - 500));
  const at0 = C.at(rig, rig.x, X.y);
  rig.x = X.x(from);
  await $(C.move(rig.el, [at0, C.at(rig, rig.x, X.y)], Math.max(1200, ((from - spot) / 46) * 1000), "ease-in"));
  await $(C.wait(600));
}
// Three children: a lean-to of two planks and a tower of short pieces.
async function hut(X) {
  const { C, S, run } = X, small = X.at.kind !== "wide", hutU = small ? 128 : 150, towerU = hutU + (small ? 56 : 66), pileU = towerU + 30;
  const pieces = Array.from({ length: 4 }, () => thing(X, S.piece, "piece"));
  const k1 = person(X, "kid1"), k2 = person(X, "kid2"), k3 = person(X, "kid3");
  const p1 = thing(X, S.plank, "plank"), p2 = thing(X, S.plank, "plank");
  [k1, k2, k3].forEach((a) => lean(X, a));
  pieces.forEach((p, i) => { C.place(p, X.x(pileU + (i % 2) * 3), X.y - i * 3, 1); });
  await all(pieces.map((p) => C.move(p.el, [{ opacity: 0 }, { opacity: 1 }], 500)));
  const come = (a, t, u, from) => {
    C.place(a, X.x(from), X.y, -X.side); C.place(t, X.x(from), X.y + 3, -X.side);
    C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500); C.move(t.el, [{ opacity: 0 }, { opacity: 1 }], 500);
    return walkWith(X, a, t, 1, -3, u);
  };
  await all([...come(k1, p1, hutU - 36, X.far), ...come(k2, p2, hutU + 36, X.far + 42), arrive(X, k3, towerU + 20, F.STAND, false, X.far + 80)]);
  // two lean the planks together
  pose(X, k1, F.HOLD, true); pose(X, k2, F.HOLD, false);
  await $(C.wait(300));
  C.swap(p1, S.hutPlank); C.swap(p2, S.hutPlank);
  C.pose(p1, 0, X.side); C.pose(p2, 0, -X.side);
  C.place(p1, X.x(hutU - 8), X.y, X.side); C.place(p2, X.x(hutU + 8), X.y, -X.side);
  p1.x = X.x(hutU - 8); p2.x = X.x(hutU + 8); p1.y = p2.y = X.y;
  await $(C.wait(300));
  await all([moveTo(X, p1, X.x(hutU), 0, 1100), moveTo(X, p2, X.x(hutU), 0, 1100)]);
  pose(X, k1, F.STAND); pose(X, k2, F.STAND);
  const lay = async (i) => {
    pose(X, k3, F.BEND, true);
    await $(C.wait(300));
    pose(X, k3, F.HOLD, false);
    await moveTo(X, pieces[i], X.x(towerU), 4 * i, 650);
    await $(C.wait(150));
    pose(X, k3, F.STAND);
  };
  for (let i = 0; i < 3; i++) await lay(i);
  // one crawls into the hut and looks out
  C.pose(k1, F.CRAWL, X.side);
  run.fx(k1.el.sq, [{ opacity: 1 }, { opacity: 1 }], { duration: 10 });
  k1.el.parentNode.insertBefore(k1.el, p1.el);
  const x0 = C.at(k1, k1.x, X.y);
  k1.x = X.x(hutU);
  C.cycle(k1, F.CRAWL, 2, 500, X.side);
  await $(C.move(k1.el, [x0, C.at(k1, k1.x, X.y)], 1600));
  C.pose(k1, F.SIT, X.side);
  await $(C.wait(3200));
  C.cycle(k1, F.CRAWL, 2, 500, -X.side);
  const x1 = C.at(k1, k1.x, X.y);
  k1.x = X.x(hutU - 24);
  await $(C.move(k1.el, [x1, C.at(k1, k1.x, X.y)], 1300));
  pose(X, k1, F.STAND, true);
  await lay(3);
  await $(C.wait(300));
  [k1, k2, k3].forEach((a) => pose(X, a, F.CHEER));
  await $(C.wait(1500));
  [k1, k2, k3].forEach((a) => { a.speed = X.speed * 1.8; a.cycle = 320; });
  await all([leaveFar(X, k1), leaveFar(X, k2), leaveFar(X, k3)]);
  await $(C.wait(2200));
  await hide(X, [p1, p2, ...pieces], 1200);
}
// The grown-ups and the children in their places, for lighting and round.
function company(X) {
  const { at } = X;
  const adults = (at.kind === "wide" ? ["lighter", "man", "woman", "old"] : at.kind === "narrow" ? ["lighter", "woman", "old"] : ["man"]).map((n) => person(X, n));
  const kids = ["kid1", "kid2", "kid3"].slice(0, at.kids.length).map((n) => person(X, n));
  [...adults, ...kids].forEach((a) => lean(X, a));
  return { adults, kids, old: adults.find((a) => a.sp === X.S[`old${variant(X.ctx)}`]) };
}
async function lighting(X) {
  const { C, S, run, at } = X, { adults, kids } = company(X), lighter = adults[0];
  adults.forEach((a, i) => put(X, a, at.adults[i]));
  kids.forEach((a, i) => put(X, a, at.kids[i], F.STAND, i === 1));
  const foot = Math.round(90 * at.scale) + 8, torch = thing(X, variant(X.ctx) === "Hot" ? S.torchHot : S.torch, "torch");
  // the others are there; the woman comes in with the torch, from the card's far end
  C.place(lighter, X.x(X.far), X.y);
  pose(X, lighter, F.HOLD, false);
  const rest = [...adults.slice(1), ...kids];
  await all(rest.map((a) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 700)));
  await $(C.wait(800));
  C.place(torch, lighter.x - X.side * 16, X.y - 8, -X.side);
  C.pose(torch, 0, -X.side);
  // (over her, behind everybody else: carried past them, the flame never crosses a face)
  lighter.el.parentNode.insertBefore(torch.el, lighter.el.nextSibling);
  await all([C.move(lighter.el, [{ opacity: 0 }, { opacity: 1 }], 600), C.move(torch.el, [{ opacity: 0 }, { opacity: 1 }], 600)]);
  await all(walkWith(X, lighter, torch, 16, 8, foot + 16));
  await $(C.wait(500));
  // she bends and puts it into the foot
  // (held out first: her chin comes forward as she bends)
  await moveTo(X, torch, X.x(foot - 4), 8, 300);
  pose(X, lighter, F.BEND, false);
  await moveTo(X, torch, X.x(foot - 4), 6, 400);
  C.swap(torch, S.torchIn);
  C.pose(torch, 0, X.side);
  await moveTo(X, torch, X.x(foot - 10), 0, 600);
  await $(C.wait(1100));
  pose(X, lighter, F.STAND);
  await go(X, lighter, at.adults[0]);
  pose(X, lighter, F.STAND, false);
  await $(C.wait(1200));
  // only now the glow, low at first, and up the stack
  if (X.stack) {
    diaryMark(X.D, "lit"); diaryMark(X.D, "burned");
    await $(setStack(run, X.stack, "lit1", 2000));
    await $(C.wait(900));
    C.move(torch.el, [{ opacity: 1 }, { opacity: 0 }], 1500);
    await $(setStack(run, X.stack, "lit2", 2000));
    await $(setStack(run, X.stack, "lit3", 2000));
    await $(setStack(run, X.stack, X.ctx.family === "rain" ? "low" : "burn", 2200));
    // a child goes to the small fire and lights it
    const kid = kids[0];
    await go(X, kid, at.fire - 24);
    pose(X, kid, F.BEND, true);
    await $(C.wait(500));
    laySmall(X, "burn", 1500);
    await $(C.wait(900));
    await go(X, kid, at.kids[0]);
    pose(X, kid, F.STAND, false);
  }
  adults.forEach((a) => pose(X, a, F.LOOK, false));
  kids.forEach((a, i) => pose(X, a, i === 1 || kids.length === 1 ? F.POINT : F.LOOK, false));
  await $(C.wait(2000));
  if (X.ctx.band === "freezing") adults.forEach((a) => pose(X, a, F.WARM, false));
  await $(C.wait(2500));
  await hide(X, [...adults, ...kids], 600);
}
async function round(X) {
  const { C, S, run, at, ctx } = X, { adults, kids, old } = company(X);
  const cold = ctx.band === "freezing";
  const facing = (i) => i % 2 === 0; // pairs turned to each other
  // (sitting low, out of the wind: a leaning child would lift the long stick)
  kids.forEach((a) => { a.el.sq.style.transform = ""; });
  adults.forEach((a, i) => put(X, a, at.adults[i], cold ? F.WARM : F.STAND, !cold && facing(i) && adults.length > 1));
  kids.forEach((a, i) => put(X, a, at.kids[i], [F.HIGH, F.STICK, F.OVER][i], i !== 1));
  await all([...adults, ...kids].map((a) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 700)));
  const n = adults.length, eater = kids[Math.min(1, kids.length - 1)];
  const talk = async (ms) => {
    for (let t = 0, k = 0; t < ms; t += 700, k++) {
      adults.forEach((a, i) => {
        if (a.sat) return;
        if (cold) return pose(X, a, F.WARM, false);
        if (i === 1 && n > 2 && k % 6 > 2) return pose(X, a, F.WARM, false); // warms the hands at a distance
        if (i === 2 && k % 5 === 3) return pose(X, a, F.LAUGH, facing(i));
        return pose(X, a, (k + i) % 3 === 0 ? F.TALK : F.STAND, facing(i) && n > 1);
      });
      await $(C.wait(700));
    }
  };
  await talk(4200);
  // a potato drawn back, blown on, taken off, eaten
  pose(X, eater, F.BACK);
  await talk(1400);
  pose(X, eater, F.BLOW);
  puff(run, eater.x + eater.d * 14, X.y - 18, { n: 4, spread: 8, colour: "#e8ebef", ms: 700 });
  await talk(1400);
  pose(X, eater, F.TAKE);
  await talk(1400);
  pose(X, eater, F.BITE);
  await talk(2800);
  // the old man sits down with them, and a child gives him a potato
  const giver = kids.at(-1); // (the one furthest out sits next to him)
  if (old && at.sit) {
    await go(X, old, at.sit);
    old.sat = true;
    old.el.sq.style.transform = "";
    pose(X, old, F.SIT, true);
    await $(C.wait(1400));
    // the child turns to him with the potato, holds it out into his hand
    pose(X, giver, F.HAS, false);
    await $(C.wait(700));
    pose(X, old, F.GIVE);
    pose(X, giver, F.OFFER);
    await $(C.wait(900));
    pose(X, giver, F.GIVE);
    pose(X, old, F.HAS);
    await $(C.wait(600));
    pose(X, giver, F.BARE, true);
  }
  await talk(Math.max(4200, Math.min(7000, run.left() - 2000)));
  await hide(X, [...adults, ...kids], 600);
}
// A storm: no torch; she shakes her head to two others and they go home.
async function refuse(X) {
  const { C, at } = X, woman = person(X, "lighter"), man = person(X, "man"), old = person(X, "old"), u = at.adults[0] - 26;
  [woman, man, old].forEach((a) => lean(X, a));
  await all([arrive(X, woman, u, F.STAND, false), arrive(X, man, u + 40, F.STAND, false, X.far + 30), arrive(X, old, u + 64, F.STAND, false, X.far + 58)]);
  await $(C.wait(600));
  pose(X, woman, F.STAND, true);
  await $(C.wait(900));
  for (let i = 0; i < 4; i++) { pose(X, woman, F.SHAKE); await $(C.wait(420)); pose(X, woman, F.STAND); await $(C.wait(420)); }
  await $(C.wait(600));
  await all([leaveFar(X, man), leaveFar(X, old), C.wait(700).then((ok) => ok && leaveFar(X, woman))]);
  await $(C.wait(2500));
}
const SCENES = { still, carry, look, trailer, hut, lighting, round, refuse, heap: async (X) => $(X.C.wait(6000)) };

// ---- no card wide enough: along the bottom of the screen
async function along(X) {
  const { C, S, run, at } = X, y = innerHeight - 2, mid = Math.round(innerWidth / 2);
  if (X.P.scene === "still") {
    const h = thing(X, S.hare, "hare");
    C.place(h, -30, y, 1); h.el.style.opacity = "1";
    C.cycle(h, 2, 1, 400, 1);
    const n = 8, step = (innerWidth + 60) / n;
    for (let i = 0; i < n; i++) { C.pose(h, 2, 1); await $(C.jump(h, -30 + step * (i + 1), y, 14, 2, 520)); C.pose(h, i % 3 === 2 ? 1 : 0, 1); await $(C.wait(300)); }
    return;
  }
  const evening = X.ctx.part === "day" && cell(X.ctx) >= 4;
  if (evening && !storm(X.ctx)) {
    const fire = thing(X, S.smallFire, "smallfire");
    C.place(fire, mid, y, 1);
    C.cycle(fire, 1, 2, 1400, 1);
    run.glow(fire.el, 50, S.smallFire.w / 2, S.smallFire.h / 2);
    const list = [["woman", -58, 1], ["kid1", -30, 1], ["kid2", 30, -1], ["old", 58, -1]].map(([n, dx, d]) => {
      const a = person(X, n);
      C.place(a, mid + dx, y, d);
      C.pose(a, a.kid ? F.STICK : F.SIT, d);
      return a;
    });
    await all([fire, ...list].map((a) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 800)));
    await $(C.wait(Math.max(6000, Math.min(20000, run.left() - 2500))));
    await hide(X, [fire, ...list], 800);
    return;
  }
  const plank = thing(X, S.plank, "plank"), kid = person(X, "kid2"), bundle = thing(X, S.bundle, "bundle"), man = person(X, "man");
  const speed = Math.max(46, (innerWidth + 90) / 14), trip = ((innerWidth + 90) / speed) * 1000;
  C.pose(man, F.HUG, 1); C.cycle(man, F.HUG, 2, 300, 1); C.cycle(kid, F.CARRY, 2, 260, 1);
  const move = (a, x0, dy) => {
    C.place(a, x0, y - dy, 1); a.el.style.opacity = "1";
    return C.move(a.el, [C.at(a, x0, y - dy), C.at(a, x0 + innerWidth + 90, y - dy)], trip);
  };
  C.pose(plank, 0, 1); C.pose(bundle, 0, 1);
  await all([move(man, -30, 0), move(bundle, -18, 15), move(kid, -70, 0), move(plank, -69, -5)]);
}

async function meierblis(run, ctx) {
  const D = diaryOf(run, "mbDate");
  const P = planOf(ctx, D.st);
  if (!(await run.settle(800))) return;
  const S = sprites();
  const cards = pickStage(run, D);
  const at0 = cards && stageOn(cards.width, ctx.band === "hot");
  const card = at0 ? cards : null, at = at0 || stageOn(400, false);
  // in a strong wind the people stand where it comes from
  const wind = windOf(ctx) >= 2, side = wind && card ? -1 : 1;
  const x = (u) => (card ? (side > 0 ? card.left + u : card.left + card.width - u) : u);
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const far = card ? card.width - 16 : innerWidth - 16;
  const L = card ? cardLeg(card, side, 2) : edgeLeg(1, 40);
  const X = { run, ctx, D, P, S, card, at, side, wind, x, y, far, L, look: LOOKS.of(ctx), speed: Math.max(46, (far - (card ? at.adults[0] - 20 : 0)) / 5) };
  X.drop = (d) => DECOR.remove(d, true);
  X.stack = null;
  if (card) {
    X.stack = layStack(X);
    if (P.scene === "round" || P.stack === "burn" || P.stack === "low") diaryMark(D, "burned");
    laySmall(X, P.small);
    // steam over the fire in the rain
    if (ctx.family === "rain") {
      const tick = (i) => {
        const b = firstBox(X.stack);
        if (run.dead || run.mbSteam !== tick || X.stack.dead) return;
        if (b && DECOR.state === "shown" && burning(X.stack.data.f)) rise(run, X.stack.g, S.steam, b.x + (CX + 1) * 2 * at.scale + ((i % 3) - 1) * 16, y - 80 * at.scale, { up: 30, dx: 8, ms: 3200, op: 0.75, clear: true, cls: "mb-steam" });
        run.later(1100, () => tick(i + 1));
      };
      run.mbSteam = tick;
      tick(0);
    } else run.mbSteam = null;
    // in a strong wind the smoke is carried off the top, the way the coats lean
    if (wind) {
      const puffs = () => {
        const b = firstBox(X.stack);
        if (run.dead || run.mbSmoke !== puffs || X.stack.dead) return;
        if (b && DECOR.state === "shown" && burning(X.stack.data.f)) rise(run, X.stack.g, S.smoke, card.left + card.width - X.mid, y - 2 * HEIGHTS.f[0] * X.scale, { up: 26, dx: 46, ms: 2400, op: 0.9, clear: true, cls: "mb-smoke" });
        run.later(420, puffs);
      };
      run.mbSmoke = puffs;
      puffs();
    } else run.mbSmoke = null;
  } else if (run.mbStack) run.mbStack = null;
  layLand(X);
  return castPass(run, { legs: card ? [L] : null, speed: X.speed, cycle: 520 }, async (C) => {
    X.C = C;
    if (!(await C.wait(300))) return false;
    await (card ? SCENES[P.scene](X) : along(X));
    return true;
  });
}

defineSeason({
  id: "meierblis-nl",
  name: "Meierblis",
  aka: ["Meierblissen"],
  since: "0.3.4",
  version: 2,
  cultures: ["netherlands"],
  region: "Noord-Holland",
  date: DATE.fixedMoved(4, 30, 0, -1),
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: meierblis,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the stack of the meierblis", id: "meierblis", min: 1 },
  },
  internals: { ART, ROWS, PEOPLE, STATES, HEIGHTS, F, planOf, sceneOf, stageOn },
});
} // end of the show's own code
}
