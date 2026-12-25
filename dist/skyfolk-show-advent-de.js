// Skyfolk 0.3.3, show file "advent-de": built from src/seasons/advent-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "advent-de";
export const helpers = ["diary","props","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankCost, blankFirst, breath, byTop, castPass, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, hopOut, lampsLit, lazyArt, nod, onCardEl, out, ownCard, pen, propLeg, propLive, px, shown, smallHours, steadyGlowHtml, sway, windOf } = K;
{ // the show's own code
// advent-de: Advent in Germany, the four Sundays before Christmas (each Sunday one more candle is lit on the wreath, and in December a child opens one door of the Advent calendar in the morning)
//
// At home, indoors, at a window: a table with a ring of fir and four red
// candles, a card calendar with 24 small doors on its post, a grown-up and a
// child. On Sunday n (ctx.which 4 … 1 is Sunday 1 … 4) a window opens with
// n - 1 candles alight and the grown-up lights the n-th with a long match;
// never more than n flames, also while it is lit (the match flame stands
// exactly where the wick's flame then is, and the two are exchanged in one
// step). The first candle stands farthest from the grown-up and each new one
// nearer, so the match never passes a burning flame. A candle that has served
// more Sundays is shorter. On a table already standing the count of flames and
// of open doors changes only by a hand (plan() reads what it shows).
//
// By time of day (plan() decides; the unit tests pin it):
//   small hours: the grown-up alone lights the candle (or, once it is lit,
//     sets a bow straight) and goes.
//   dawn, morning: the candle, then the child opens the day's door.
//   afternoon, dusk, evening: the candle; the day's door stands open and the
//     child points at it.
//   November Sundays: the doors are all shut and none opens.
// The date remembers the lit candle and the opened door. Indoors: no
// umbrella, snow or breath on the figures; the weather shows in the window
// pane only, and the flames are the same in all of it.

// ---- art
const AD_PAL = {
  ...PAL,
  1: "#1f5a32", 2: "#35804a", 3: "#12391f", // fir, its light, its shade
  R: "#c52f2b", H: "#ee6a5c", D: "#8c1c1c", // a red candle, its light, its shade
  q: "#f0781e", f: "#ffcf3f", c: "#fff3b0", // a flame: edge, body, core
  W: "#7a5232", X: "#a8774a", Z: "#4e331f", // wood, its light, its shade
  U: "#2f4f8f", V: "#4a6db3", T: "#3a3a46", // the grown-up's blue, its light, trousers
  M: "#d9a12c", N: "#f2c65a", // the child's mustard
  I: "#f4ead2", E: "#c9ad7c", // the calendar: its card, the shade inside an open door
};

// the wreath: a plaited ring seen at a slant, 32 × 10, two red bows
function wreathRows() {
  const g = grid(32, 10);
  for (let y = 0; y < 10; y++) for (let x = 0; x < 32; x++) {
    const u = (x - 15.5) / 16, v = (y - 4.6) / 5, r = u * u + v * v;
    const iu = (x - 15.5) / 9, iv = (y - 4.1) / 2.3;
    if (r > 1 || iu * iu + iv * iv < 1) continue;
    const k = (x * 7 + y * 13 + ((x * y) % 5)) % 9;
    g[y][x] = k < 2 ? "3" : k < 4 ? "2" : "1";
  }
  for (const [bx, by] of [[2, 4], [27, 5]]) {
    for (const [dx, dy] of [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [2, 2]]) px(g, bx + dx, by + dy, "R");
    px(g, bx + 1, by + 1, "D");
  }
  return out(g);
}
// a candle 3 wide on an 11-row grid, bottom aligned: heights 4, 6, 8, 10, a dark wick on top
const HEIGHTS = [4, 6, 8, 10];
const candleRows = (h) => Array.from({ length: 11 }, (_, y) => (y === 10 - h ? ".k." : y > 10 - h ? "HRD" : "..."));
const FLAME = ["..q..", ".qq..", ".qfq.", "qfcfq", "qfcfq", ".qqq."];
// the table: 36 × 15, its top seen at the wreath's slant, two legs
function tableRows() {
  const g = grid(36, 15), [, H] = pen(g);
  H(1, 34, 0, "o");
  for (let y = 1; y < 7; y++) { H(1, 34, y, y === 1 ? "X" : "W"); px(g, 0, y, "o"); px(g, 35, y, "o"); }
  H(0, 35, 7, "o"); H(1, 34, 8, "Z"); H(0, 35, 9, "o");
  for (const x of [3, 29]) for (let y = 10; y < 15; y++) { px(g, x, y, "o"); px(g, x + 1, y, "W"); px(g, x + 2, y, "Z"); px(g, x + 3, y, "o"); }
  return out(g);
}
// the window frame, 36 × 27, clear glass: jambs, a cross of bars, the sill
function frameRows() {
  const g = grid(36, 27), [, H, V] = pen(g);
  H(2, 33, 0, "o"); H(3, 32, 1, "X");
  for (let y = 1; y < 24; y++) { px(g, 2, y, "o"); px(g, 3, y, "W"); px(g, 4, y, "Z"); px(g, 31, y, "X"); px(g, 32, y, "W"); px(g, 33, y, "o"); }
  H(4, 31, 22, "W"); H(4, 31, 23, "Z");
  V(17, 2, 21, "X"); V(18, 2, 21, "Z"); H(5, 30, 11, "W");
  H(0, 35, 24, "o"); H(1, 34, 25, "X"); H(0, 35, 26, "o");
  return out(g);
}
// the pane: 26 × 20 behind the bars
const PANE_W = 26, PANE_H = 20;
const SKIES = ["#1d2a4d", "#e0a9a6", "#bfe0f5", "#8ec5ee", "#8d6c9c"]; // night, dawn, morning, afternoon, dusk
const PANE_PAL = { ...PAL, m: "#fdf6c9", h: "#ffd55a", C: "#eef1f5", S: "#9aa3b2", F: "#d9dde3", E: "#b9a98a", d: "#6b7488", r: "#8fc4ee" };
function weatherRows(k) {
  const g = grid(PANE_W, PANE_H), [P, H] = pen(g);
  const cloud = (x, y, ch) => { H(x + 2, x + 5, y, ch); H(x, x + 7, y + 1, ch); H(x + 1, x + 6, y + 2, ch); };
  if (k === 1) { H(19, 21, 2, "h"); H(18, 22, 3, "h"); H(18, 22, 4, "h"); H(19, 21, 5, "h"); }
  if (k === 2) { H(19, 21, 2, "m"); H(18, 19, 3, "m"); H(18, 19, 4, "m"); H(19, 21, 5, "m"); for (const [x, y] of [[3, 3], [8, 7], [5, 13], [23, 9], [15, 4]]) P(x, y, "m"); }
  if (k === 3) { cloud(2, 3, "C"); cloud(16, 7, "C"); }
  if (k === 4) { for (let y = 0; y < PANE_H; y++) H(0, PANE_W - 1, y, "F"); cloud(1, 2, "S"); cloud(10, 4, "S"); cloud(18, 1, "S"); }
  if (k === 5 || k === 6) { for (let y = 0; y < PANE_H; y++) H(0, PANE_W - 1, y, k === 5 ? "S" : "d"); cloud(0, 0, k === 5 ? "d" : "k"); cloud(8, 1, k === 5 ? "d" : "k"); cloud(17, 0, k === 5 ? "d" : "k"); }
  if (k === 7) { for (let y = 0; y < PANE_H; y++) H(0, PANE_W - 1, y, "S"); cloud(1, 0, "F"); cloud(16, 1, "F"); for (let x = 0; x < PANE_W; x++) { H(x, x, 17 + (x % 7 < 3 ? 0 : 1), "n"); for (let y = 18 + (x % 7 < 3 ? 0 : 1); y < PANE_H; y++) P(x, y, "n"); } }
  if (k === 8) for (let y = 0; y < PANE_H; y++) H(0, PANE_W - 1, y, y % 6 < 2 ? "C" : "F");
  if (k === 9) for (let y = 0; y < PANE_H; y++) H(0, PANE_W - 1, y, y % 8 < 3 ? "S" : "E");
  return out(g);
}
// falling in front of the sky, repeating every 6 rows: rain, a slanted storm rain, snow
const FALL_H = PANE_H + 6;
function fallRows(k) {
  const g = grid(PANE_W, FALL_H);
  for (let y = 0; y < FALL_H; y++) for (let x = 0; x < PANE_W; x++) {
    const p = (y % 6);
    if (k === 0 && x % 5 === 2 && (p === (x % 3) * 2 || p === ((x % 3) * 2 + 1) % 6)) g[y][x] = "r";
    if (k === 1 && (x + p) % 5 === 0 && p < 3) g[y][x] = "r";
    if (k === 2 && ((x % 6 === 1 && p === 1) || (x % 6 === 4 && p === 4))) g[y][x] = "n";
  }
  return out(g);
}
// frost grown into the four corners, when freezing
function frostRows() {
  const g = grid(PANE_W, PANE_H), n = 7;
  for (let y = 0; y < PANE_H; y++) for (let x = 0; x < PANE_W; x++) {
    const dx = Math.min(x, PANE_W - 1 - x), dy = Math.min(y, PANE_H - 1 - y);
    if (dx + dy < n && (dx + dy < n - 4 || (x + y) % 2 === 0)) g[y][x] = "n";
  }
  return out(g);
}
const LEAF = Array.from({ length: PANE_H }, (_, y) => (y === 0 || y === PANE_H - 1 ? "ZZZZZ" : y === 9 ? "ZWWWZ" : "Z...Z"));
const TWIG = [".......a", "..a...a.", "...a.a..", "....a...", "aa..a.a.", "..aaaa..", "....a...", "....a...", "....a...", "....a..."];

// the calendar on its post: 22 × 28, 4 × 6 doors; frame n: n doors open
const DOOR_ORDER = [9, 2, 20, 13, 7, 17, 0, 22, 11, 4, 15, 19, 5, 23, 1, 14, 8, 21, 3, 16, 10, 6, 18, 12];
// Turned (its columns the other way round), the calendar's doors open in the
// mirrored order. flipFor: turned or not, so that day d's door is in the half
// on the child's side s (-1 left, 1 right).
const flipFor = (d, s) => (DOOR_ORDER[d - 1] % 4 < 2) !== (s < 0);
function calendarRows(open, flip = false) {
  const g = grid(22, 28), [P, H, V] = pen(g);
  P(10, 0, "o"); P(11, 0, "o"); // the nail, the string
  for (let i = 1; i < 4; i++) { P(10 - 2 * i, i, "Z"); P(11 - 2 * i, i, "Z"); P(10 + 2 * i, i, "Z"); P(11 + 2 * i, i, "Z"); }
  for (let y = 4; y < 25; y++) H(1, 20, y, "1");
  for (let y = 5; y < 24; y++) H(2, 19, y, "I");
  for (const x of [5, 16]) { V(x, 25, 27, "W"); V(x + 1, 25, 27, "Z"); }
  const isOpen = new Set(DOOR_ORDER.slice(0, open));
  for (let i = 0; i < 24; i++) {
    const x = 3 + (flip ? 3 - (i % 4) : i % 4) * 4, y = 6 + Math.floor(i / 4) * 3;
    if (isOpen.has(i)) { P(x, y, "R"); P(x, y + 1, "D"); H(x + 1, x + 3, y, "E"); H(x + 1, x + 3, y + 1, "E"); P(x + 3, y, "I"); P(x + 3, y + 1, "I"); }
    else { H(x, x + 2, y, "R"); H(x, x + 2, y + 1, "D"); P(x + 2, y, "H"); }
  }
  return out(g);
}

// the people, facing right. Frames: walk 0-3, jump 4, stand 5, reach 6,
// point 7, sitting on the heels 8; the child also 9, the hands together at
// the chest.
const F = { walk: 0, jump: 4, stand: 5, reach: 6, point: 7, sit: 8, warm: 9 };
const BIG = ["....aaaa....", "...aaaaaa...", "...aassss...", "...aasskss..", "...aassss...", ".....ss.....", "...UUVVUU...", "..UUUUUUUU..", "..UUUUUUUU..", "..sUUUUUUs..", "...UUUUUU...", "...UUUUUU...", "...TTTTTT..."];
const BIG_LEGS = [
  ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".kk......kkk"],
  ["....TTTT....", "....TTT.....", "....TT......", "....TT......", "....kkk....."],
  ["...TT..TT...", "...TT...TT..", "..TT.....TT.", "..TT.....TT.", "..kk.....kkk"],
  ["....TTTT....", ".....TT.....", ".....TT.....", ".....TT.....", ".....kkk...."],
  ["..TT...TT...", ".TT.....TT..", ".kk......kk.", "............", "............"],
  ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "..kkk..kkk.."],
];
const big = (legs, arms = {}) => [...fr(BIG, arms), ...BIG_LEGS[legs]];
const PARENT = [
  big(0), big(1), big(2), big(3), big(4), big(5),
  big(5, { 8: "..UUUUUUUUUs", 9: "..sUUUUUU..." }),
  big(5, { 6: "...UUVVUUUUs", 9: "..sUUUUUU..." }),
  ["............", "............", "............", "............", ...BIG.slice(0, 12), "..TTTTTTTTT.", "..kkTTTTkkk."],
];
const SMALL = ["..aaaa...", ".aaaaaa..", ".aassss..", ".aasks...", "..ssss...", "..MNNM...", ".MMMMMM..", ".sMMMMs..", "..MMMM..."];
const SMALL_LEGS = [
  ["..TT.TT..", ".TT...TT.", ".TT...TT.", ".kk...kkk"], ["...TTT...", "...TT....", "...TT....", "...kkk..."],
  ["..TT.TT..", "..TT..TT.", ".TT...TT.", ".kk...kkk"], ["...TTT...", "....TT...", "....TT...", "....kkk.."],
  [".TT..TT..", ".kk..kk..", ".........", "........."], ["..TT.TT..", "..TT.TT..", "..TT.TT..", ".kkk.kkk."],
];
const small = (legs, arms = {}) => [...fr(SMALL, arms), ...SMALL_LEGS[legs]];
const KID = [
  small(0), small(1), small(2), small(3), small(4), small(5),
  small(5, { 6: ".MMMMMMMs", 7: ".sMMMM..." }),
  small(5, { 5: "..MNNM..s", 6: ".MMMMMMM.", 7: ".sMMMM..." }),
  [".........", ".........", ".........", ...SMALL, "kkTTTTkk."],
  small(5, { 6: ".MMMMss..", 7: ".MMMMMM.." }),
];
const CHOC = ["ab", "aa"];
const ART = {
  parent: { frames: PARENT, pal: AD_PAL }, kid: { frames: KID, pal: AD_PAL },
  wreath: { frames: [wreathRows()], pal: AD_PAL }, candle: { frames: HEIGHTS.map(candleRows), pal: AD_PAL },
  flame: { frames: [FLAME], pal: AD_PAL, ring: false }, table: { frames: [tableRows()], pal: AD_PAL, ring: false },
  window: { frames: [frameRows()], pal: AD_PAL, ring: false },
  weather: { frames: Array.from({ length: 10 }, (_, k) => weatherRows(k)), pal: PANE_PAL, ring: false },
  fall: { frames: [0, 1, 2].map(fallRows), pal: PANE_PAL, ring: false },
  frost: { frames: [frostRows()], pal: PANE_PAL, ring: false },
  leaf: { frames: [LEAF], pal: AD_PAL, ring: false }, twig: { frames: [TWIG], pal: AD_PAL, ring: false },
  calendar: { frames: Array.from({ length: 50 }, (_, k) => calendarRows(k % 25, k >= 25)), pal: AD_PAL }, // 25-49 turned
  choc: { frames: [CHOC], pal: AD_PAL },
};
const sprites = lazyArt(ART);

// ---- the story, pure
const sundayOf = (ctx) => 5 - (ctx.which >= 1 && ctx.which <= 4 ? ctx.which : 4);
const decemberDay = (ctx) => (ctx.date && ctx.date.getMonth() === 11 ? ctx.date.getDate() : 0);
// st: what the date has seen (lit: tonight's candle, door: today's door).
// shown: what the table and the calendar standing in this window show
// ({ lit, doors }), or null when they are new and fade in as a whole; on a
// standing one nothing changes but by a hand.
// n: the Sunday's number; lit: candles alight as the sequence starts; light:
// the n-th is lit in it; doors: open as it starts; door: the child opens one.
function plan(ctx, st = {}, shown = null) {
  const n = sundayOf(ctx), dec = decemberDay(ctx), small = smallHours(ctx), early = ctx.phase === "dawn" || (ctx.phase === "morning");
  const lit = Math.min(n, Math.max(st.lit ? n : n - 1, shown ? shown.lit : 0));
  const doors = st.door ? dec : shown && shown.doors != null ? Math.min(dec, shown.doors) : small || early ? Math.max(0, dec - 1) : dec;
  return { n, dec, scene: small ? "quiet" : "light", lit, light: lit < n, doors, door: !small && !st.door && dec > 0 && doors < dec };
}
// How tall candle i stands on Sunday n: one that has served more Sundays is shorter.
const heightOf = (i, n) => 10 - 2 * Math.max(0, n - 1 - i);
// Candle i (0 lit first) in box art px: the first farthest from the grown-up,
// each new one nearer, so the match never passes a burning flame; the
// grown-up stands right of the table (m 1) or left of it (m -1).
const CANDLE_AT = [[29, 31], [22, 29], [14, 29], [7, 31]]; // [middle x, the row under it], from the right
const candleAt = (i, m) => CANDLE_AT[m < 0 ? i : 3 - i];
// The weather in the pane: the sky's frame, what is in it, what falls, the frost and the open leaf.
function paneOf(ctx) {
  const sky = { night: 0, dawn: 1, morning: 2, afternoon: 3, dusk: 4 }[ctx.phase];
  const f = ctx.family, night = ctx.phase === "night";
  return {
    sky: sky == null ? 3 : sky,
    over: f === "clear" ? (night ? 2 : 1) : { partly: 3, cloudy: 4, rain: 5, storm: 6, snow: 7, fog: 8, exceptional: 9 }[f] || 0,
    fall: f === "rain" ? 0 : f === "storm" ? 1 : f === "snow" ? 2 : -1,
    frost: ctx.band === "freezing" ? 0 : -1,
    open: (ctx.band === "warm" || ctx.band === "hot") && f !== "rain" && f !== "storm" && f !== "snow",
    twig: f === "storm" || f === "exceptional" || windOf(ctx) >= 2,
  };
}

// Where the two stand beside the table (box { x, w }) on its card ({ l, r }),
// never on the calendar (cal { x, w }, or null): both on the calendar's side,
// else on the run's side or the other, the grown-up nearer; on a narrow card
// one on each side. → { parent: { x, s }, kid: { x, s } } (x the middle, s
// the side of the table), or null.
const PW = 28, KW = 22;
function places(box, card, cal, runSide) {
  const at = (s, gap, w) => ({ x: s > 0 ? box.x + box.w + gap + w / 2 : box.x - gap - w / 2, s, w });
  const fits = (p) => p.x - p.w / 2 >= card.l && p.x + p.w / 2 <= card.r && (!cal || p.x + p.w / 2 <= cal.x || p.x - p.w / 2 >= cal.x + cal.w);
  const pair = (s) => { const parent = at(s, 4, PW), kid = at(s, 4 + PW + 6, KW); return fits(parent) && fits(kid) ? { parent, kid } : null; };
  const first = cal ? (cal.x > box.x ? 1 : -1) : runSide;
  const both = pair(first) || pair(-first);
  if (both) return both;
  for (const s of [runSide, -runSide]) { const parent = at(s, 4, PW), kid = at(-s, 4, KW); if (fits(parent) && fits(kid)) return { parent, kid }; }
  return null;
}
// Where a figure comes in from: 36 px further from the table, when the way
// from there is on the card and past no calendar; else it drops onto its spot.
function entryOf(p, card, cal) {
  const x = p.x + p.s * 36, lo = Math.min(x, p.x) - p.w / 2, hi = Math.max(x, p.x) + p.w / 2;
  const clear = x - p.w / 2 >= card.l && x + p.w / 2 <= card.r && (!cal || hi <= cal.x || lo >= cal.x + cal.w);
  return clear ? x : p.x;
}

// ---- the table and the window, drawn
const BOX_W = 72, BOX_H = 80, CAL_W = 44, CAL_H = 56;
const flamePos = (i, n, m) => { const [cx, base] = candleAt(i, m); return { x: cx * 2 - 4, y: (base - heightOf(i, n) - 5) * 2, wx: cx * 2 + 1, wy: (base - heightOf(i, n)) * 2 + 1 }; };
function tableHtml(S, d) {
  const P = d.pane, px0 = 10, py = 4, pw = PANE_W * 2, ph = PANE_H * 2;
  let pane = `<div style="position:absolute;left:0;top:0;width:${pw}px;height:${ph}px;background:${SKIES[P.sky]}"></div>` + frameHtml(S.weather, P.over, 0, 0);
  if (P.fall >= 0) pane += `<div data-fall="${P.fall}" style="position:absolute;left:0;top:-12px">${frameHtml(S.fall, P.fall, 0, 0)}</div>`;
  if (P.frost >= 0) pane += frameHtml(S.frost, P.frost, 0, 0, { attrs: `data-frost="${P.frost}"` });
  if (P.twig) pane += `<div data-twig style="position:absolute;left:34px;top:${ph - 20}px;transform-origin:50% 100%">${frameHtml(S.twig, 0, 0, 0)}</div>`;
  if (P.open) pane += frameHtml(S.leaf, 0, 0, 0, { attrs: "data-open" });
  let h = `<div data-pane="${P.over}" style="position:absolute;left:${px0}px;top:${py}px;width:${pw}px;height:${ph}px;overflow:hidden">${pane}</div>`;
  h += frameHtml(S.window, 0, 0, 0);
  h += frameHtml(S.table, 0, 0, 50);
  h += frameHtml(S.wreath, 0, 2, 50);
  // back candles first
  for (const i of [0, 1, 2, 3].sort((a, b) => candleAt(a, d.m)[1] - candleAt(b, d.m)[1])) {
    const [cx, base] = candleAt(i, d.m), k = HEIGHTS.indexOf(heightOf(i, d.n));
    h += frameHtml(S.candle, k, (cx - 1) * 2 - 2, (base - 10) * 2 - 2, { attrs: `data-candle="${i}"` });
    if (i < d.lit) {
      const f = flamePos(i, d.n, d.m);
      h += `<div data-glow="${i}" style="position:absolute;inset:0;pointer-events:none">${steadyGlowHtml(18, f.x + 5, f.y + 7, { opacity: d.bright ? 0.55 : 0.35 })}</div>` + frameHtml(S.flame, 0, f.x, f.y, { attrs: `data-flame="${i}"` });
    }
  }
  return h;
}
// Draw the table into el and set what moves behind the glass going.
function paintTable(run, el, d) {
  el.innerHTML = tableHtml(sprites(), d);
  const fall = el.querySelector("[data-fall]"), twig = el.querySelector("[data-twig]");
  if (fall) run.fx(fall, [{ transform: "translateY(0px)" }, { transform: "translateY(12px)" }], { duration: d.pane.fall === 2 ? 2400 : 600, iterations: Infinity });
  if (twig) sway(twig, 3, {});
  if (d.fresh != null) {
    const g = el.querySelector(`[data-glow="${d.fresh}"]`);
    d.fresh = null;
    if (g) run.fx(g, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200 });
  }
}

// ---- the things on the cards, made once a window
const calFrame = (open, flip) => open + (flip ? 25 : 0);
// Where the child stands beside a calendar on another card (box), the right
// side first: its middle x, or null when neither side is on the card.
function besideCal(box) {
  const c = box.card, right = box.x + box.w + KW / 2 + 2, left = box.x - KW / 2 - 2;
  return right + KW / 2 <= c.left + c.width ? right : left - KW / 2 >= c.left ? left : null;
}
// TABLE_MIN_W: on a card this wide the two find places beside the table
// wherever the core slides it (6 px in at least): 60 px on one side, or 32
// and 26 on the two, with 6 px to spare for a card at the screen's edge.
const CARD_ROOM = 86, GROUP_W = 194, TABLE_MIN_W = 164;
function things(run, H, P, side, flip) {
  if (H.bare) return false; // the window's table stands at the bottom of the screen
  if (propLive(H.table) && firstBox(H.table)) return true;
  if (H.table) DECOR.retire(H.table);
  if (H.cal) DECOR.retire(H.cal);
  H.table = H.cal = null;
  const own = ownCard(run), all = DECOR.forPass(run.owner).filter((c) => c.room >= CARD_ROOM && c.width >= TABLE_MIN_W && c.top < innerHeight * 0.95);
  const list = all.some((c) => c.el !== own) ? all.filter((c) => c.el !== own) : all;
  // the card that covers least: the table and the calendar together where
  // that is as clear as the table alone
  const least = (cards, w) => blankFirst(byTop(cards), { w, up: BOX_H - 2 }).reduce((best, c) => {
    const cost = blankCost(c, { w, up: BOX_H - 2 });
    return !best || cost < best.cost ? { c, cost } : best;
  }, null);
  const group = least(list.filter((c) => c.width >= GROUP_W), GROUP_W - 12), alone = least(list, BOX_W);
  if (!alone) return false;
  const wide = !!group && group.cost <= alone.cost + 2000, card = wide ? group.c : alone.c;
  let at = 0.5, calAt = null;
  if (wide) {
    const start = 6 + (card.width - 12 - 182) * [0, 0.5, 1][Math.floor(Math.random() * 3)];
    at = (start + (side > 0 ? 36 : 146)) / card.width;
    calAt = (start + (side > 0 ? 160 : 22)) / card.width;
  }
  const data = { n: P.n, lit: P.lit, m: 1, pane: null, bright: false, fresh: null };
  H.table = run.decorate({
    id: "advent", zone: "centre-top", at, inset: 6, sink: 2, w: BOX_W, h: BOX_H, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { ...data, pane: H.pane },
    draw: (box) => paintTable(run, box.el, box.data),
  });
  const calSpec = (el, o) => ({
    id: "calendar", zone: "centre-top", inset: 6, sink: 2, w: CAL_W, h: CAL_H, pick: onCardEl(el), grow: fadeIn, leave: fadeOut, data: { open: P.doors, flip }, ...o,
    draw: (box) => { box.el.innerHTML = frameHtml(sprites().calendar, calFrame(box.data.open, box.data.flip), -2, -2, { attrs: `data-doors="${box.data.open}"` }); },
  });
  if (calAt != null) H.cal = run.decorate(calSpec(card.el, { at: calAt, follow: H.table }));
  else {
    const other = blankFirst(byTop(DECOR.forPass(run.owner).filter((c) => c.el !== card.el && c.el !== own && c.width >= 100 && c.room >= CAL_H + 6 && c.top < innerHeight * 0.95)), { w: CAL_W, up: CAL_H - 2 })[0];
    if (other) H.cal = run.decorate(calSpec(other.el, { at: 0.5 }));
  }
  return !!firstBox(H.table);
}

// ---- one sequence
const WHO = { parent: { name: "parent" }, kid: { name: "kid" } }; // data-sf-actor
const actorOf = (X, sp, who) => X.C.actor(sp, WHO[who].name, { speed: 55, cycle: 480, dress: (el) => LOOKS.dress(X.run, el, X.look, {}) });
async function enter(X, a, p) {
  const x0 = entryOf(p, X.card, X.cal);
  if (X.leg.c) await $(X.C.drop(a, X.leg, x0, -p.s));
  else { // at the bottom of the screen nobody drops through the sky: they appear
    X.C.place(a, x0, X.leg.y, -p.s);
    X.C.pose(a, F.stand, -p.s);
    await $(X.C.move(a.el, [{ ...X.C.at(a, x0, X.leg.y), opacity: 0 }, { ...X.C.at(a, x0, X.leg.y), opacity: 1 }], 500));
  }
  if (x0 !== p.x) await $(X.C.walk(a, X.leg, p.x));
  X.C.pose(a, F.stand, -p.s);
  return true;
}
async function goOut(X, a, p) {
  const x1 = a.x === p.x ? entryOf(p, X.card, X.cal) : a.x;
  if (x1 !== a.x) await $(X.C.walk(a, X.leg, x1));
  return $(X.C.move(a.el, hopOut(a.el, 1), 350));
}
// The long match from the grown-up's hand to wick n, alight; there its flame
// becomes the candle's in one step, so the flames go up by one and no more.
async function lightCandle(X, parent, p) {
  const { C, S, board } = X, d = board.data, i = d.n - 1;
  C.pose(parent, F.reach, -p.s);
  await $(C.wait(300));
  const el = board.el();
  if (!el) return false;
  const f = flamePos(i, d.n, d.m), hx = parent.x - p.s * 12 - board.x, hy = parent.y - 17 - board.y;
  const dx = hx - f.wx, dy = hy - f.wy, len = Math.round(Math.hypot(dx, dy)), ang = Math.atan2(-dy, -dx);
  el.insertAdjacentHTML("beforeend", `<div class="ad-match" style="position:absolute;inset:0"><div data-stick style="position:absolute;left:${hx}px;top:${hy - 1}px;width:${len}px;height:2px;background:#d9b877;box-shadow:0 1px 0 #6a4a2a;transform-origin:0 50%"></div>${frameHtml(S.flame, 0, f.x, f.y, { attrs: `data-flame="match"` })}</div>`);
  const match = el.lastElementChild, stick = match.firstElementChild, flame = match.lastElementChild;
  const s = (k) => ({ transform: `rotate(${ang}rad) scaleX(${k})` }), t = (k) => ({ transform: `translate(${Math.round(dx * (1 - k))}px,${Math.round(dy * (1 - k))}px)` });
  stick.style.transform = s(0.25).transform;
  flame.style.transform = t(0.25).transform;
  try {
    await $(C.move(match, [{ opacity: 0 }, { opacity: 1 }], 600));
    C.move(stick, [s(0.25), s(1)], 1500, "ease-in-out");
    await $(C.move(flame, [t(0.25), t(1)], 1500, "ease-in-out"));
    await $(C.wait(500));
    d.lit = d.n;
    d.fresh = i;
    match.remove();
    board.redraw();
    diaryMark(X.D, "lit");
  } finally { match.remove(); }
  await $(C.wait(700));
  C.pose(parent, F.stand, -p.s);
  return true;
}
// The child opens today's door: the new picture fades in over the old one.
async function openDoor(X, kid, face) {
  const { C, run, S, H, P } = X, box = firstBox(H.cal);
  if (!box) return false;
  C.pose(kid, F.reach, face);
  await $(C.wait(700));
  const flip = !!H.cal.data.flip, col = DOOR_ORDER[P.dec - 1] % 4;
  box.el.insertAdjacentHTML("beforeend", frameHtml(S.calendar, calFrame(P.dec, flip), -2, -2, { cls: "ad-door", attrs: `data-door-col="${flip ? 3 - col : col}"` }));
  await $(C.move(box.el.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], 700));
  H.cal.data.open = P.dec;
  DECOR.redraw(H.cal);
  X.D.flip = flip; // the date's calendar keeps this picture
  diaryMark(X.D, "door");
  run.wear(kid.el, S.choc, Math.round(kid.w / 2) + 6, Math.round(kid.h * 0.55), "choc");
  await $(C.wait(900));
  return true;
}
// The small hours: the grown-up alone lights the candle, or once it is lit
// sets a bow straight.
async function quiet(X) {
  const { C, S, at, P } = X, parent = actorOf(X, S.parent, "parent");
  await enter(X, parent, at.parent);
  await $(C.wait(700));
  if (P.light) await $(lightCandle(X, parent, at.parent));
  else {
    C.pose(parent, F.reach, -at.parent.s); // a bow set straight
    await $(C.wait(1400));
  }
  C.pose(parent, F.stand, -at.parent.s);
  await $(C.wait(2600));
  nod(X.run, parent);
  await $(C.wait(900));
  await goOut(X, parent, at.parent);
  return $(C.wait(2500));
}
async function light(X) {
  const { C, S, at, P, board } = X, parent = actorOf(X, S.parent, "parent"), kid = actorOf(X, S.kid, "kid");
  const a = at.parent, k = at.kid;
  await enter(X, parent, a);
  await enter(X, kid, k);
  await $(C.wait(700));
  if (X.ctx.band === "freezing") { // the child warms its hands at its chest
    C.pose(kid, F.warm, -k.s);
    await $(C.wait(1400));
    C.pose(kid, F.stand, -k.s);
  }
  if (P.light) await $(lightCandle(X, parent, a));
  else {
    C.pose(parent, F.sit, -a.s);
    C.pose(kid, F.sit, -k.s);
    await $(C.wait(2600));
    C.pose(parent, F.stand, -a.s);
  }
  await $(C.wait(900));
  C.pose(kid, F.point, -k.s);
  await $(C.wait(1800));
  C.pose(kid, F.stand, -k.s);
  await $(C.wait(500));
  await $(calendarBeat(X, kid, k));
  await goOut(X, kid, k);
  await goOut(X, parent, a);
  return true;
}
// Beside the calendar, the child opens a door (mornings) or looks at it; a
// calendar on another card: the child hops over to it.
async function calendarBeat(X, kid, k) {
  const { C, H, P, card } = X, box = X.H.cal && firstBox(H.cal);
  if (!box) return true;
  let face;
  const here = box.card.el === card.el;
  if (here) {
    face = box.x + box.w / 2 > kid.x ? 1 : -1;
    if (Math.abs(box.x + box.w / 2 - kid.x) > box.w / 2 + 30) return true; // it is across the table: no walk through
  } else {
    const x = besideCal(box);
    if (x == null) return true;
    face = x > box.x ? -1 : 1;
    await $(C.jump(kid, x, box.y + box.h - 2, 40));
    C.land(kid, null);
  }
  C.pose(kid, F.stand, face);
  if (P.door) return openDoor(X, kid, face);
  if (P.dec) { C.pose(kid, F.point, face); await $(C.wait(1500)); } else await $(C.wait(1500));
  C.pose(kid, F.stand, face);
  return true;
}
const SCENES = { quiet, light };

async function advent(run, ctx) {
  const S = sprites(), H = run.ad || (run.ad = { seq: 0, table: null, cal: null, pane: null });
  const D = diaryOf(run, "adDate"), side = H.seq++ % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  // what the table and the calendar standing in this window show
  const old = H.bare ? H.ground && H.ground.el.isConnected && H.ground.data : H.table && propLive(H.table) && H.table.data;
  const shown = old && old.n === sundayOf(ctx) ? { lit: old.lit, doors: H.cal && propLive(H.cal) ? H.cal.data.open : null } : null;
  const P = plan(ctx, D.st, shown), look = LOOKS.of(ctx, { indoor: true }), bright = lampsLit(ctx);
  H.pane = paneOf(ctx);
  const X = { run, ctx, S, H, P, D, look };
  let legs = null;
  if (things(run, H, P, side, !!D.flip)) {
    const l = propLeg(run, H.table, CARD_ROOM - 30), box = l && l.box;
    if (box) {
      const c = box.card, card = { l: c.l, r: c.r, el: c.el };
      const cb = H.cal && firstBox(H.cal), cal = cb && cb.card.el === c.el ? { x: cb.x, w: cb.w } : null;
      const d = H.table.data;
      // the candles' order is settled with the side the grown-up stands on,
      // and the grown-up keeps to that side for the window
      const at = places(box, card, cal, d.settled ? d.m : side);
      if (at) {
        if (!d.settled) Object.assign(d, { m: at.parent.s, settled: true });
        // pushed to the other side (the card changed): no match over the flames
        if (at.parent.s !== d.m) X.P = { ...P, light: false };
        // a calendar new in this window, before it is seen: turned so that
        // the day's door is on the side the child will stand at
        if (cb && !H.cal.data.turned) {
          H.cal.data.turned = true;
          const mid = cb.x + cb.w / 2, bx = cal ? (Math.abs(mid - at.kid.x) <= cb.w / 2 + 30 ? at.kid.x : null) : besideCal(cb);
          const flip = !D.st.door && P.dec > 0 && bx != null ? flipFor(P.dec, bx < mid ? -1 : 1) : !!D.flip;
          if (flip !== !!H.cal.data.flip) { H.cal.data.flip = flip; DECOR.redraw(H.cal); }
        }
        Object.assign(d, { n: P.n, lit: P.lit, pane: H.pane, bright });
        DECOR.redraw(H.table);
        if (H.cal && H.cal.data.open !== P.doors) { H.cal.data.open = P.doors; DECOR.redraw(H.cal); }
        Object.assign(X, { at, card, cal, leg: l.leg, board: { data: d, x: box.x, y: box.y, el: () => { const b = firstBox(H.table); return b && b.el; }, redraw: () => DECOR.redraw(H.table) } });
        legs = [l.leg];
      }
    }
  }
  if (!legs) {
    // no places beside the table on its card: it goes before the one at
    // the bottom of the screen comes, so the wreath is never shown twice
    await Promise.all([H.table && DECOR.retire(H.table), H.cal && DECOR.retire(H.cal)]);
    H.table = H.cal = null;
    H.bare = true;
    return onTheGround(run, X, side, bright);
  }
  await castPass(run, { side, legs, stand: F.stand, speed: 55, cycle: 480, halt: () => { const b = X.board.el(); if (b) b.querySelectorAll(".ad-match").forEach((m) => m.remove()); } }, async (C) => {
    await SCENES[P.scene]({ ...X, C });
  });
  return run.sleep(1500);
}
// Without a card for the table: the table and the window stand at the bottom
// of the screen for the whole window, the two beside it, and the same candle
// is lit. Made once; between sequences it stands as it was left (the side
// of its candles too) and it fades out when the window ends.
function groundTable(run, H, P, side, bright) {
  if (H.ground && H.ground.el.isConnected) return H.ground;
  const el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.dataset.adTable = "";
  el.style.cssText = `position:fixed;left:50%;bottom:2px;margin-left:-${BOX_W / 2}px;width:${BOX_W}px;height:${BOX_H}px;image-rendering:pixelated`;
  const G = (H.ground = { el, data: { n: P.n, lit: P.lit, m: side, pane: H.pane, bright, fresh: null, settled: false }, key: null });
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
  run.atEnd(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()));
  return G;
}
// Paint the ground table only when what it shows has changed.
function paintGround(run, G) {
  const d = G.data, key = JSON.stringify([d.n, d.lit, d.m, d.pane, d.bright]);
  if (key === G.key && d.fresh == null) return;
  G.key = key;
  paintTable(run, G.el, d);
}
async function onTheGround(run, X, side, bright) {
  const { P, H } = X, G = groundTable(run, H, P, side, bright), { el, data } = G;
  const r = el.getBoundingClientRect(), x = Math.round(r.left), y = Math.round(r.top);
  const card = { l: 0, r: innerWidth, el: null }, box = { x, y, w: BOX_W };
  const at = places(box, card, null, data.settled ? data.m : side);
  if (at && !data.settled) Object.assign(data, { m: at.parent.s, settled: true });
  Object.assign(data, { n: P.n, lit: P.lit, pane: H.pane, bright });
  paintGround(run, G);
  if (!at) return run.sleep(4000);
  // pushed to the other side: no match over the flames
  if (at.parent.s !== data.m) X.P = { ...P, light: false };
  const leg = { c: null, x0: 0, x1: innerWidth, y: innerHeight - 2 };
  Object.assign(X, { at, card, cal: null, leg, board: { data, x, y, el: () => (el.isConnected ? el : null), redraw: () => paintGround(run, G) } });
  await castPass(run, { side, legs: null, stand: F.stand, speed: 55, cycle: 480, halt: () => el.querySelectorAll(".ad-match").forEach((m) => m.remove()) }, async (C) => SCENES[P.scene]({ ...X, C }));
  return run.sleep(1000);
}

defineSeason({
  id: "advent-de",
  name: "Advent",
  since: "0.3.3",
  aka: ["Adventszeit", "Adventssonntag"],
  cultures: ["germany"],
  region: "nationwide",
  date: DATE.weekdaysBefore(12, 25, 0, [4, 3, 2, 1]),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: advent,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "morning" },
    actor: { name: "the grown-up", select: '[data-sf-actor="parent"]' },
    decor: { name: "the table at the window", id: "advent", min: 1 },
  },
  internals: { TABLE_MIN_W, BOX_W, ART, F, HEIGHTS, DOOR_ORDER, flipFor, plan, paneOf, places, entryOf, heightOf, candleAt, flamePos, sundayOf, decemberDay, calendarRows },
});
} // end of the show's own code
}
