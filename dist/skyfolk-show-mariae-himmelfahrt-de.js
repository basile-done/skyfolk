// Skyfolk 0.3.3, show file "mariae-himmelfahrt-de": built from src/seasons/mariae-himmelfahrt-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "mariae-himmelfahrt-de";
export const helpers = ["church","diary","embers","props","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, NAMES, PAL, STOP, blank, blankCost, blankFirst, byTop, cardSpots, cast, castPass, cell, churchRows, defineSeason, diaryMark, diaryOf, emberFire, emberSmoke, evening, fadeIn, firstBox, fr, frameHtml, grid, hl, lampsLit, lazyArt, legDir, legOnCard, line, onCardEl, onLeg, out, ownCard, pen, propLive, propSet, px, routeStepOut, routeVia, safe, setDecor, shown, snowTop, spotFrame, spotNeed, steadyGlowHtml, sway, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// mariae-himmelfahrt-de: Mariä Himmelfahrt, the herb bundle (15 Aug, Bavaria and Saarland; 14 Aug: the basket set by the door before dawn, herbs picked on the cards at dawn and in the morning, the bundle bound round a tall mullein in the afternoon; 15 Aug: women and children carry their bundles over the cards to the church door, where the priest stands, go in and come out again; at rest at home after; 16 Aug: the bundle hung blossoms down to dry, and in a thunderstorm a pinch of it goes into the hearth)
//
// A woman in a blue blouse gathers camomile, mullein, St John's wort and
// wormwood from tufts on the cards and binds a bundle in her hands by the
// table inside her door: the mullein's yellow spike in the middle, the
// other herbs round it, the stems tied in a red and blue ribbon. On the
// day she, a girl and an older woman carry their bundles to a small
// church; the priest stands by its door, they go in one by one, he
// follows, and they come out again as they went in. The blessing happens
// inside and is not shown. The next day the bundle hangs upside down from
// the peg rail; in a thunderstorm she throws a small pinch of it into the
// hearth, by old belief.
//
// Every figure stands beside a decoration's box, never on it (standAt): on
// the side of the box with room, 6 px clear, the others queued behind.
// A figure that would have to cross a decoration fades out and drops in
// beyond it. The house, the church and the hearth are decorations; the
// figures walk in castPass scenes; what the date has seen is kept in the
// diary (picked tufts, bundles bound and hung, the basket by the door).

// ---- art
// Extra colours: H hair, J blouse, G skirt, Y grey hair, L lilac blouse, D
// dark grey skirt, S straw (the sun hat), P robe, p its folds; Q herb
// green, q light green, x silver (wormwood, mullein leaves), T stems, O and
// Z the dry green and yellow; W plaster, V the room's wall, R roof tiles, B
// wood, K the dark doorway, I a lit window, X wicker, c the cloth, C the
// jug's light clay.
const MH_PAL = {
  ...PAL,
  H: "#6b4423", J: "#4a78c0", G: "#2f5a3a", Y: "#a7a7ab", L: "#9f86c6", D: "#4b4b55", S: "#e0c27a",
  P: "#ece7da", p: "#bdb6a6",
  Q: "#4f8a3a", q: "#8fc062", x: "#b9c6b2", T: "#6f8a3e", O: "#8a8445", Z: "#c39a3c",
  W: "#efe5cf", V: "#d8c39c", R: "#a2523a", B: "#8a5a32", K: "#3a2f2c", I: "#ffd98a", X: "#c49a5c", c: "#e9e2cf", C: "#e6b985",
};
const CH_PAL = { ...PAL, U: "#f1ece0", V: "#9b4a32", K: "#3b3030", L: "#ffd98a", C: "#6b5a48" };
const HE_PAL = { ...PAL, ...EMBER, M: "#9a958e", N: "#5f5b57" };

function legsOn(g, o, top, foot, A, B) {
  const [a, b] = o.legs || [0, 0], H = (x0, x1, y, c) => hl(g, x0, x1, y, c);
  if (o.legs === "tuck") { H(A, B + 1, top, "s"); H(A - 1, A + 1, top + 1, "a"); H(B, B + 2, top + 1, "a"); return; }
  for (let y = top; y < foot; y++) { const t = (y - top) / Math.max(1, foot - 1 - top); H(A + Math.round(a * t), A + Math.round(a * t), y, "s"); H(B + Math.round(b * t), B + Math.round(b * t), y, "s"); }
  H(A + a - 1, A + a, foot, "a"); H(B + b, B + b + 1, foot, "a");
}
// A woman, 14 × 20, facing right: hair in a bun, a short-sleeved blouse, a
// skirt to mid-calf, bare shins. o: legs, low (stooping), up (face up),
// arm: swing | chest | reach | bind | stoop | slip, hat (the sun hat only).
function adult(o = {}) {
  const g = grid(14, 20), [P, H] = pen(g), lo = o.low ? 2 : 0, eye = o.up ? 2 : 3;
  if (o.hat) { H(5, 9, lo, "S"); H(2, 12, 1 + lo, "S"); return out(g); }
  H(5, 9, lo, "H"); H(4, 10, 1 + lo, "H"); H(2, 3, 2 + lo, "H"); P(3, 1 + lo, "H");
  H(4, 6, 2 + lo, "H"); H(7, 10, 2 + lo, "s"); H(5, 10, 3 + lo, "s"); H(5, 9, 4 + lo, "s");
  P(9, eye + lo, "k");
  for (let y = 5 + lo; y <= 10; y++) H(4, 9, y, "J");
  for (let y = 11; y <= 16; y++) H(3, 10, y, "G");
  legsOn(g, o, 17, 19, 5, 8);
  const s = 5 + lo;
  // the back arm: down at the side, the hand at (3, 10) that holds the basket
  P(3, s + 1, "J"); for (let y = s + 2; y <= 10; y++) P(3, y, "s");
  switch (o.arm) {
    case "chest": P(10, s + 1, "J"); P(11, s + 2, "s"); H(11, 12, 8, "s"); break;
    case "reach": P(10, 5, "J"); P(11, 4, "s"); P(11, 3, "s"); P(12, 2, "s"); P(12, 1, "s"); break;
    case "bind": P(10, 6, "J"); H(10, 13, 9, "s"); P(10, 7, "s"); P(10, 8, "s"); break;
    case "stoop": P(10, s + 1, "J"); line(g, 11, s + 2, 12, 14, "s"); break;
    default: { const sw = o.sw || 0; P(10, s + 1, "J"); for (let y = s + 2; y <= 9; y++) P(10 + (y === 9 ? sw : 0), y, "s"); }
  }
  return out(g);
}
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 carry (laden walk), 9
// stoop, 10 reach up, 11 bind, 12 look up.
const ADULT_O = [
  { legs: [-1, 1], sw: 1 }, {}, { legs: [1, -1], sw: -1 }, {}, { legs: "tuck", arm: "chest" }, { legs: [-2, 2], arm: "chest" },
  {}, { legs: [-1, 1], arm: "chest" }, { arm: "chest" }, { low: 1, arm: "stoop" }, { arm: "reach", up: 1 }, { arm: "bind" }, { arm: "chest", up: 1 },
];
const F = { stand: 6, carry: 7, still: 8, stoop: 9, reach: 10, bind: 11, look: 12 };
const WOMAN = ADULT_O.map((o) => adult(o));
const elderOf = (rows) => rows.map((r) => r.replace(/H/g, "Y").replace(/J/g, "L").replace(/G/g, "D"));
const ELDER = WOMAN.map(elderOf);
// The front hand per frame (art px), where what she holds sits.
const HAND = { 0: [11, 9], 1: [10, 9], 2: [9, 9], 3: [10, 9], 4: [12, 8], 5: [12, 8], 6: [10, 9], 7: [12, 8], 8: [12, 8], 9: [12, 14], 10: [12, 1], 11: [13, 9], 12: [12, 8] };
const BACK = [3, 10];
// A girl, 10 × 15, facing right: short dark hair, a red dress. Frames as
// the woman's 0-8, then 9 look up.
function girl(o = {}) {
  const g = grid(10, 15), [P, H] = pen(g), eye = o.up ? 2 : 3;
  if (o.hat) { H(3, 7, 0, "S"); H(1, 9, 1, "S"); return out(g); }
  H(3, 7, 0, "a"); H(2, 7, 1, "a"); P(2, 2, "a"); P(2, 3, "a"); H(3, 7, 2, "s"); H(3, 7, 3, "s"); H(4, 6, 4, "s"); P(6, eye, "k");
  for (let y = 5; y <= 8; y++) H(3, 6, y, "r");
  for (let y = 9; y <= 11; y++) H(2, 7, y, "r");
  legsOn(g, o, 12, 14, 3, 6);
  P(2, 6, "s"); P(2, 7, "s");
  if (o.arm === "chest") { P(7, 6, "s"); H(7, 8, 7, "s"); } else { const sw = o.sw || 0; P(7, 6, "s"); P(7 + sw, 7, "s"); P(7 + sw, 8, "s"); }
  return out(g);
}
const GIRL_O = [{ legs: [-1, 1], sw: 1 }, {}, { legs: [1, -1], sw: -1 }, {}, { legs: "tuck", arm: "chest" }, { legs: [-1, 1], arm: "chest" }, {}, { legs: [-1, 1], arm: "chest" }, { arm: "chest" }, { arm: "chest", up: 1 }];
const GIRL = GIRL_O.map((o) => girl(o));
const KHAND = { 0: [8, 8], 1: [7, 8], 2: [7, 8], 3: [7, 8], 4: [8, 7], 5: [8, 7], 6: [7, 8], 7: [8, 7], 8: [8, 7], 9: [8, 7] };
// The sun hat (the hot look, worn as the shades strip): the hat's pixels
// on each frame's outlined grid.
const hatOf = (opts, fn) => opts.map((o) => ["", ...fn({ ...o, hat: 1 }).map((r) => `.${r}.`), ""].map((r, i, a) => (i === 0 || i === a.length - 1 ? ".".repeat(a[1].length) : r)));
const WOMAN_HAT = hatOf(ADULT_O, adult), GIRL_HAT = hatOf(GIRL_O, girl);

// The priest, 8 × 22, facing right: dark hair, a long pale robe with its
// folds, the hands together at the waist; no face detail.
const PRIEST = [(() => {
  const g = grid(8, 22), [P, H] = pen(g);
  H(2, 5, 0, "k"); H(1, 5, 1, "k"); H(2, 5, 2, "s"); H(2, 5, 3, "s"); P(1, 2, "k"); P(1, 3, "k");
  for (let y = 4; y <= 21; y++) H(y < 13 ? 1 : 0, y < 13 ? 6 : 7, y, "P");
  for (let y = 7; y <= 20; y += 1) P(3, y, "p");
  P(5, 12, "s"); P(6, 12, "s");
  return out(g);
})()];

// The bundle, 7 × 16: the mullein's spike (rows 0-5) rising out of a green
// dome (rows 6-10) of six herbs, the stems below. Frames 0-6 as it is bound
// (0 the mullein alone, then camomile, St John's wort, wormwood, sage,
// plantain and arnica round it), 7 tied with the ribbon (red and blue).
function bundle(k, dry) {
  const g = grid(7, 16), [P, H] = pen(g), y = dry ? "Z" : "y", green = dry ? "O" : "Q";
  P(3, 0, y); H(3, 4, 1, y); H(2, 3, 2, y); H(3, 4, 3, y); H(2, 4, 4, y); P(3, 5, "T");
  for (let r = 6; r <= 15; r++) P(3, r, "T");
  const herbs = [
    [[2, 6], [4, 7], [3, 8], [2, 9], [4, 10], "n"], // camomile (with its green)
    [[1, 7], [5, 6], [5, 9], y], // St John's wort
    [[0, 8], [6, 8], [1, 9], "x"], // wormwood
    [[2, 7], [4, 8], [3, 9], green], // sage
    [[1, 10], [5, 10], [2, 10], "T"], // plantain
    [[0, 9], [6, 9], [4, 9], dry ? "O" : "Z"], // arnica
  ];
  if (k >= 1) { H(1, 5, 6, green); H(0, 6, 7, green); H(0, 6, 8, green); H(0, 6, 9, green); H(1, 5, 10, green); }
  herbs.slice(0, Math.max(0, k)).forEach((list) => { const c = list[list.length - 1]; list.slice(0, -1).forEach(([px0, py]) => P(px0, py, c)); });
  if (k >= 1) for (let r = 11; r <= 15; r++) H(2, 4, r, "T");
  if (k >= 7) { H(2, 4, 12, "r"); H(2, 4, 13, "u"); }
  return out(g);
}
const BUNDLE = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => bundle(k));
const TIED = 7;
// The girl's small bundle, 5 × 11.
const SMALL = [(() => {
  const g = grid(5, 11), [P, H] = pen(g);
  P(2, 0, "y"); H(2, 3, 1, "y"); H(1, 2, 2, "y"); P(2, 3, "T");
  H(1, 3, 4, "Q"); H(0, 4, 5, "Q"); H(0, 4, 6, "Q"); P(1, 4, "n"); P(3, 5, "y"); P(0, 6, "x"); P(4, 6, "n");
  for (let r = 7; r <= 10; r++) H(1, 3, r, "T");
  H(1, 3, 8, "r"); H(1, 3, 9, "u");
  return out(g);
})()];
// A bundle hung upside down from a string, 7 × 19: fresh, drying, a
// pinch gone; the small one 5 × 13 (fresh, drying).
const flipV = (rows) => [...rows].reverse();
const dotsN = (n) => ".".repeat(Math.max(0, n));
const hang = (rows) => { const w = rows[0].length, mid = Math.floor(w / 2); return [dotsN(mid) + "a" + dotsN(w - mid - 1), dotsN(mid - 1) + "a.a" + dotsN(w - mid - 2), ...flipV(rows)]; };
const HUNG = [hang(BUNDLE[TIED]), hang(bundle(7, true)), hang(fr(bundle(7, true), { 7: ".......", 8: "OOO...." }))];
const HUNG_SMALL = [hang(SMALL[0]), hang(SMALL[0].map((r) => r.replace(/Q/g, "O").replace(/y/g, "Z")))];

// Tufts on the cards, each with four frames: whole, picked (stubs), bowed
// in the wet, snow on the heads. Camomile and St John's wort 9 × 10,
// wormwood 9 × 11, the mullein 7 × 22.
function tuft(kind, st) {
  const tall = kind === "mullein", w = tall ? 7 : 9, h = tall ? 22 : kind === "wormwood" ? 11 : 10, g = grid(w, h), [P, H] = pen(g);
  const picked = st === 1, bow = st === 2 ? 1 : 0, snow = st === 3;
  if (tall) {
    H(0, 6, h - 1, "x"); H(1, 5, h - 2, "x"); H(0, 2, h - 3, "x"); H(4, 6, h - 3, "x");
    if (picked) { P(3, h - 4, "T"); P(3, h - 5, "T"); return out(g); }
    for (let y = 8; y < h - 3; y++) P(3, y, "T");
    for (let y = 0; y < 9; y++) { P(3 + (y < 3 ? bow : 0), y, snow && y === 0 ? "n" : "y"); if (y % 2) P(2 + (y < 3 ? bow : 0), y, "y"); else if (y > 0) P(4, y, "y"); }
    H(2, 4, 12, "x"); H(1, 5, 15, "x");
    return out(g);
  }
  const base = h - 1;
  H(1, w - 2, base, "Q"); H(2, w - 3, base - 1, "q");
  if (picked) { P(3, base - 2, "T"); P(5, base - 2, "T"); return out(g); }
  const heads = [[1, 2], [4, 0], [7, 2], [2, 4], [6, 4]];
  for (const [hx, hy] of heads) {
    const x = Math.min(w - 1, hx + bow), y = hy + bow;
    for (let yy = y + 1; yy < base - 1; yy++) P(hx, yy, kind === "wormwood" ? "x" : "T");
    if (kind === "camomile") { P(x, y, snow ? "n" : "y"); P(x - 1, y, "n"); if (x + 1 < w) P(x + 1, y, "n"); }
    else if (kind === "stjohn") { P(x, y, snow ? "n" : "y"); if (x + 1 < w) P(x + 1, y, "y"); }
    else { P(x, y, snow ? "n" : "x"); if (x + 1 < w) P(x + 1, y + 1, "x"); if (x > 0) P(x - 1, y + 1, "x"); }
  }
  return out(g);
}
const KINDS = ["camomile", "mullein", "stjohn", "wormwood"];
const TUFTS = Object.fromEntries(KINDS.map((k) => [k, [0, 1, 2, 3].map((s) => tuft(k, s))]));
const T_WHOLE = 0, T_PICKED = 1, T_BOWED = 2, T_SNOW = 3;
// The basket, 8 × 5: empty, half, full, a cloth over it.
const BASKET = [
  ["........", "XXXXXXXX", "XaXaXaXX", ".XXXXXX.", "..aaaa.."],
  ["...qn...", "XXXXXXXX", "XaXaXaXX", ".XXXXXX.", "..aaaa.."],
  [".nqyqx..", "XXXXXXXX", "XaXaXaXX", ".XXXXXX.", "..aaaa.."],
  [".cccccc.", "cccccccc", "XaXaXaXX", ".XXXXXX.", "..aaaa.."],
];
// The house, 34 × 28, cut open, facing right: the roof, the front wall
// with its window and the open doorway on the left; inside on the right
// the room's back wall, the peg rail (row 6), the table (top row 21) and
// the floor; the cut wall at the right edge. 0 by day, 1 the window lit.
function house(lit) {
  const g = grid(34, 28), [P, H, Vv] = pen(g);
  H(6, 27, 0, "R"); H(3, 30, 1, "R"); H(0, 33, 2, "R");
  for (let y = 3; y <= 27; y++) { H(0, 13, y, "W"); H(14, 32, y, "V"); P(33, y, "W"); }
  for (let y = 6; y <= 9; y++) H(1, 3, y, lit ? "I" : "g");
  for (let y = 12; y <= 27; y++) H(5, 9, y, "K");
  for (let y = 12; y <= 26; y++) H(10, 11, y, "B");
  H(15, 32, 6, "B"); P(18, 7, "a"); P(24, 7, "a"); P(30, 7, "a");
  H(23, 32, 21, "B"); H(23, 32, 22, "a"); for (let y = 23; y <= 26; y++) { P(24, y, "a"); P(31, y, "a"); }
  H(14, 32, 27, "a");
  void Vv;
  return out(g);
}
const HOUSE = [house(false), house(true)];
// Where things sit in the house (art px of the house sprite, unflipped).
const AT = { jug: [27, 17], small: [24, 10], hung: [15, 5], hungSmall: [22, 5], basket: [14, 22], lamp: [24, 19] };
// The jug, light clay: the lip of its spout on the left, the handle's loop on the right.
const JUG = ["CCCCC.", ".CCCCC", ".CCC.C", ".CCCC."];
const LAMP = [".k.", "kIk", "kkk"];
// The church (churchRows, helper family church: the plain cross on the
// tower, the door at the tower's foot), 30 × 28.
const CHURCH = [churchRows(30, 28, { nave: 7 })];
// The hearth, 22 × 14: grey stones, the arched opening, steady embers.
const HEARTH = [[
  "NNNNNNNNNNNNNNNNNNNNNN", "NMMMMMMMMMMMMMMMMMMMMN", "NMMNMMMMNMMMMMNMMMMMMN", "NMMMMMMkkkkkkkkMMMMMMN",
  "NMMMMMkkkkkkkkkkMMMMMN", "NMMNMkkkkkkkkkkkkMMNMN", "NMMMMkkkkkkkkkkkkMMMMN", "NMMMMkkkkkkkkkkkkMMMMN",
  "NMMMMkkkkHkkkHkkkMMMMN", "NMNMMkkkEEFEEFEEkMMMNN", "NMMMMkkEEFFEEFFEEMMMMN", "NMMMMAAAAAAAAAAAAMMMMN",
  "NNNNNNNNNNNNNNNNNNNNNN", "NNNNNNNNNNNNNNNNNNNNNN",
]];
const PINCH = [["OZ.", ".OZ"]];

const art = (frames, o) => ({ frames, pal: MH_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  woman: art(WOMAN), womanSnow: over(snowTop(WOMAN, { rel: true })), womanHat: over(WOMAN_HAT),
  elder: art(ELDER), elderSnow: over(snowTop(ELDER, { rel: true })), elderHat: over(WOMAN_HAT),
  child: art(GIRL), childSnow: over(snowTop(GIRL, { rel: true })), childHat: over(GIRL_HAT),
  priest: art(PRIEST), bundle: art(BUNDLE), small: art(SMALL), hung: art(HUNG), hungSmall: art(HUNG_SMALL),
  camomile: art(TUFTS.camomile), mullein: art(TUFTS.mullein), stjohn: art(TUFTS.stjohn), wormwood: art(TUFTS.wormwood),
  basket: art(BASKET), house: art(HOUSE), jug: art([JUG]), lamp: art([LAMP]), church: { frames: CHURCH, pal: CH_PAL },
  hearth: { frames: HEARTH, pal: HE_PAL }, pinch: art(PINCH, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene of each part per cell (cell(ctx): 0 the small hours, 1 dawn,
// 2 morning, 3 afternoon, 4 dusk, 5 the evening).
const SCENE = {
  lead: ["basket", "dew", "gather", "bind", "bound", "bound"],
  day: ["ready", "first", "church", "rest", "home", "home"],
  after: ["waiting", "waiting", "hang", "drying", "drying", "drying"],
};
// The scenes the figures arrive in with the bundle in the hand (the walk to
// church, the way home); everywhere else it stands in the jug or hangs, and
// a beat takes it from there.
const CARRY = ["first", "church"];
const KIDS = { dew: false, gather: false, basket: false, ready: false, bind: true, bound: true, first: true, church: true, rest: true, home: true, waiting: false, hang: true, drying: true };
// What a sequence plays, from the part, the cell, the weather and what the
// date has seen (seen: picked tufts, binds, hangs, basket, home, pinch);
// n: the tufts on this dashboard's cards (4, or 2 with one herb card).
function plan(ctx, seen = {}, n = 4) {
  const c = cell(ctx), part = SCENE[ctx.part] ? ctx.part : "day", f = ctx.family, wet = f === "rain" || f === "storm";
  const binds = Math.min(2, seen.binds || 0), hangs = Math.min(2, seen.hangs || 0);
  let scene = SCENE[part][c];
  if (scene === "bind" && binds >= 2) scene = "bound";
  if (scene === "hang" && hangs >= 2) scene = "drying";
  // dawn picks the first half of the tufts there are, the morning the rest
  const half = Math.ceil(n / 2), had = Math.min(n, seen.picked || 0);
  const picked = scene === "gather" ? Math.max(half, had) : scene === "dew" || scene === "basket" ? had : n;
  let jug = 0, hung = 0;
  if (part === "lead") jug = scene === "bound" ? 2 : scene === "bind" ? binds : 0;
  else if (part === "day") jug = scene === "ready" || scene === "home" || (scene === "rest" && seen.home) ? 2 : 0;
  else { hung = scene === "drying" ? 2 : hangs; jug = 2 - hung; }
  return {
    scene, cell: c, part,
    child: c > 0 && KIDS[scene] && !(c === 5 && scene !== "church"),
    elder: scene === "church",
    carry: CARRY.includes(scene) || (scene === "rest" && !seen.home),
    picked, picks: scene === "dew" ? half : n, jug, hung, dry: part === "after" && c >= 3, pinch: part === "after" && !!seen.pinch,
    basket: scene === "basket" && !!seen.basket,
    lamp: lampsLit(ctx),
    hearth: part === "after" && f === "storm",
    cover: wet, tufts: f === "snow" ? T_SNOW : wet ? T_BOWED : T_WHOLE,
    sway: windOf(ctx),
    // dawn: the first walkers go in and the priest stays at the door; the morning: the whole custom
    full: scene === "church",
  };
}
// Where a figure w px wide stands beside a box (x0..x1) on a card (l..r)
// on side s (±1): 6 px clear of the box, inside the card, clear of every
// obstacle ({ x0, x1 }); null where it does not fit.
function besideAt(b, card, w, s, obst = [], gap = 6) {
  const x = s > 0 ? b.x1 + gap + w / 2 : b.x0 - gap - w / 2;
  if (x - w / 2 < card.l + 2 || x + w / 2 > card.r - 2) return null;
  if (obst.some((o) => o !== b && x + w / 2 > o.x0 - gap && x - w / 2 < o.x1 + gap)) return null;
  return x;
}
// The spot beside box b: the side given first (or the side with more room), then the other. → { x, s } or null.
function standAt(b, card, w, prefer, obst = []) {
  const order = prefer ? [prefer, -prefer] : card.r - b.x1 >= b.x0 - card.l ? [1, -1] : [-1, 1];
  for (const s of order) { const x = besideAt(b, card, w, s, obst); if (x != null) return { x, s }; }
  return null;
}
// A queue on side s from the front spot x: the next ones behind, half
// widths apart plus gap; only as many as the card holds. ws: the widths.
function queueAt(x, s, ws, card, gap = 6) {
  const out = [x];
  for (let i = 1; i < ws.length; i++) {
    const nx = out[i - 1] + s * (ws[i - 1] / 2 + ws[i] / 2 + gap);
    if (nx - ws[i] / 2 < card.l + 2 || nx + ws[i] / 2 > card.r - 2) break;
    out.push(nx);
  }
  return out;
}
// Is the way from x0 to x1 (a figure w wide) clear of the obstacles?
const clearWay = (x0, x1, w, obst) => !obst.some((o) => Math.max(x0, x1) + w / 2 > o.x0 && Math.min(x0, x1) - w / 2 < o.x1);
// Which cards play which part: up to three, wide enough, the weather card left out.
function rolesOf(cards) {
  const els = cards.slice(0, 3).map((c) => c.el);
  return { main: els[0] || null, herbs: els.length > 1 ? els.slice(1) : els.slice(0, 1), hearth: els[1] || null };
}
// The tufts on the herb cards: two on each, at 0.18 and 0.82 of the card.
const tuftPlan = (n) => KINDS.slice(0, Math.min(4, n * 2)).map((kind, i) => ({ kind, card: Math.floor(i / 2), frac: i % 2 ? 0.82 : 0.18 }));
// The basket's frame: covered in the wet, else by what is picked of n tufts (full from three quarters).
const basketFrame = (picked, cover, n = 4) => (cover ? 3 : picked * 4 >= n * 3 ? 2 : picked >= 1 ? 1 : 0);

// ---- the decorations
// The house: the box is mirrored so the room (its working side) faces the
// larger free part of the card; box.side is that side (±1).
const mx = (box, ax, w) => (box.flip ? box.w - (ax + 1) * 2 - w + 2 : (ax + 1) * 2 - 2);
function layHouse(run, S, st, el) {
  const sp = S.house;
  st.house = run.decorate({
    id: "mh-house", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2, pick: onCardEl(el), grow: (b) => fadeIn(b, 800),
    data: { jug: 0, big: true, hung: 0, dry: false, pinch: false, basket: false, lamp: false },
    draw: (box) => {
      const d = box.data, c = box.card, flip = box.x - c.l > c.r - (box.x + box.w);
      box.flip = flip; box.side = flip ? -1 : 1;
      const f = (spr, k, ax, ay, attrs) => frameHtml(spr, k, mx(box, ax, spr.w), (ay + 1) * 2 - 2, { flip, attrs });
      let h = frameHtml(sp, d.lamp ? 1 : 0, 0, 0, { flip, attrs: 'data-k="house"' });
      if (d.hung >= 1) h += f(S.hung, d.pinch ? 2 : d.dry ? 1 : 0, ...AT.hung, 'data-k="hung"');
      if (d.hung >= 2) h += f(S.hungSmall, d.dry ? 1 : 0, ...AT.hungSmall, 'data-k="hung2"');
      if (d.jug >= 1 && d.hung < 1 && d.big) h += f(S.bundle, TIED, AT.jug[0] - 1, AT.jug[1] - 14, 'data-k="jugged"');
      if (d.jug >= 2 || (d.jug >= 1 && d.hung >= 1)) h += f(S.small, 0, AT.small[0], AT.small[1], 'data-k="jugged2"');
      h += f(S.jug, 0, ...AT.jug, 'data-k="jug"');
      if (d.basket) h += f(S.basket, 0, ...AT.basket, 'data-k="basket"');
      h += f(S.lamp, 0, ...AT.lamp, 'data-k="lamp"');
      if (d.lamp) h += steadyGlowHtml(26, mx(box, AT.lamp[0], S.lamp.w) + S.lamp.w / 2, (AT.lamp[1] + 2) * 2, { opacity: 0.8 });
      box.el.innerHTML = h;
    },
  });
}
// The church with the priest beside its door: the door and the queue face
// the side the walkers can come in from over the cards (sideFor, chosen
// once, when it is first drawn), else the larger free part of the card.
// Unflipped the priest stands left of the tower (box.side -1).
function layChurch(run, S, st, el) {
  const ch = S.church, pr = S.priest, w = ch.w + 4 + pr.w, cards = DECOR.forPass(run.owner);
  st.church = run.decorate({
    id: "mh-church", zone: "centre-top", at: 0.5, w, h: ch.h, inset: 8, sink: 2, pick: onCardEl(el), grow: (b) => fadeIn(b, 900),
    data: { priest: true, side: 0 },
    draw: (box) => {
      const c = box.card, room = c.r - (box.x + box.w) > box.x - c.l ? 1 : -1;
      if (!box.data.side) box.data.side = sideFor(run, cards, box, room);
      const flip = box.data.side > 0;
      box.flip = flip; box.side = flip ? 1 : -1;
      const px0 = flip ? w - pr.w : 0, cx0 = flip ? 0 : pr.w + 4;
      box.el.innerHTML = frameHtml(ch, 0, cx0, 0, { flip, attrs: 'data-k="church"' })
        + (box.data.priest ? frameHtml(pr, 0, px0, ch.h - pr.h, { flip: !flip, attrs: 'data-k="priest" data-sf-figure="priest"' }) : "");
    },
  });
}
function layTufts(run, S, st, P, els) {
  st.tufts = tuftPlan(els.length).map((t) => {
    const s = { el: els[t.card], frac: t.frac, frame: P.picked > KINDS.indexOf(t.kind) ? T_PICKED : P.tufts };
    const d = cardSpots(run, `mh-tuft-${t.kind}`, [s], { h: S[t.kind].h, sprite: () => S[t.kind], drawn: (box) => { const e = box.el.querySelector("[data-spot]"); if (P.sway >= 2 && s.frame !== T_PICKED && e) sway(e, P.sway, { origin: "50% 100%", k: t.kind === "mullein" ? 0.5 : 0.8 }); } });
    return { ...t, d, s };
  });
}
function layHearth(run, S, st, el) {
  const c = DECOR.forDecor(run.owner).find((q) => q.el === el);
  if (!c) return;
  const sp = S.hearth;
  st.hearth = emberFire(run, c, {
    id: "mh-hearth", sprite: sp, frames: { embers: 0 }, lit: HEARTH, state: "embers", glow: 22, glowAt: [sp.w / 2, sp.h * 0.72], smokeAt: [sp.w / 2, sp.h * 0.35],
    zone: "centre-top", at: 0.5, inset: 8, sink: 2, grow: (b) => fadeIn(b, 900),
  });
}
// A scene that finds no room on its card: the sequence strolls along the bottom edge instead.
const NOROOM = Object.freeze({ noroom: true });
const unlay = (st, k) => { if (propLive(st[k], true)) DECOR.retire(st[k]); st[k] = null; };
// The cards' parts (rolesOf), kept while those cards stay; new cards lay
// everything anew. The house and the church go on the first card wide
// enough for them and a queue of three (as blank above as the first card),
// else on the first.
function rolesNow(run, st) {
  const own = ownCard(run), spot = { w: 90, up: 56 }, all = blankFirst(byTop(DECOR.forDecor(run.owner), (c) => c.width >= 170 && c.el !== own), spot);
  const need = spotNeed(spot), blank = (c) => !need || !blankCost(c, need);
  const wide = all.find((c) => c.width >= 240 && blank(c) === blank(all[0])), cards = wide ? [wide, ...all.filter((c) => c !== wide)] : all;
  const els = cards.map((c) => c.el);
  if (!st.roles || [st.roles.main, ...st.roles.herbs].some((e) => e && !els.includes(e))) {
    ["house", "church", "hearth"].forEach((k) => unlay(st, k));
    (st.tufts || []).forEach((t) => propLive(t.d, true) && DECOR.retire(t.d));
    st.tufts = null;
    st.roles = rolesOf(cards);
  }
  return st.roles;
}
function setup(run, S, P, st) {
  const R = st.roles, one = R.herbs[0] === R.main;
  const herbs = P.part === "lead" && (["dew", "gather"].includes(P.scene) || !one);
  const wantHouse = R.main && !["first", "church"].includes(P.scene) && !(one && ["dew", "gather"].includes(P.scene));
  if (wantHouse && !propLive(st.house, true)) layHouse(run, S, st, R.main);
  if (!wantHouse) unlay(st, "house");
  if (R.main && ["first", "church"].includes(P.scene)) { if (!propLive(st.church, true)) layChurch(run, S, st, R.main); } else unlay(st, "church");
  if (herbs && R.main && !st.tufts) layTufts(run, S, st, P, R.herbs);
  if (!herbs && st.tufts) { st.tufts.forEach((t) => propLive(t.d, true) && DECOR.retire(t.d)); st.tufts = null; }
  if (P.hearth && R.hearth && R.hearth !== R.main) { if (!propLive(st.hearth, true)) layHearth(run, S, st, R.hearth); } else unlay(st, "hearth");
  if (propLive(st.house, true)) {
    Object.assign(st.house.data, { jug: P.jug, big: true, hung: P.hung, dry: P.dry, pinch: P.pinch, basket: P.basket, lamp: P.lamp });
    DECOR.redraw(st.house);
  }
  if (propLive(st.church, true)) setDecor(st.church, "priest", true);
  if (st.tufts) st.tufts.forEach((t) => { if (t.s.frame !== T_PICKED) spotFrame(t.d, t.s, P.tufts); });
}

// ---- the cast
const NAMES = { woman: { name: "woman" }, elder: { name: "elder" }, child: { name: "child" } };
function person(X, kind) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1, kid = kind === "child";
  const a = C.actor(S[kind], NAMES[kind].name, {
    speed: 62 * k, cycle: (kid ? 400 : 480) / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: kid ? [0, -16] : [4, -16], strips: { snow: S[kind + "Snow"], shades: S[kind + "Hat"] }, glow: 90, mouth: kid ? [4, 6] : [6, 8] }),
  });
  return { a, kind, pins: {}, hands: kid ? KHAND : HAND };
}
// Pin a picture held in the front hand (grip: its own art px held), or on
// the back hand (the basket); null lets go.
function holdIn(m, key, sp, f, grip) {
  if (m.pins[key]) { m.pins[key].el.remove(); m.pins[key] = null; }
  if (!sp) { if (key === "bundle") m.a.carry = null; return; }
  m.pins[key] = { el: wearFrame(m.a.el, sp, 0, 0, key, f), sp, grip };
  placePins(m, m.f != null ? m.f : F.stand);
}
function placePins(m, f) {
  m.f = f;
  for (const [key, p] of Object.entries(m.pins)) {
    if (!p) continue;
    const [hx, hy] = key === "basket" ? BACK : m.hands[f] || m.hands[F.still];
    p.el.style.left = `${(hx - p.grip[0]) * 2}px`;
    p.el.style.top = `${(hy - p.grip[1]) * 2}px`;
  }
}
const pose = (X, m, f, d) => { X.C.pose(m.a, f, d); placePins(m, f); };
// The bundle held before the chest, spike up: its grip at the stems (3, 12)
// for the woman, the small one's (2, 8) for the girl.
const carryBundle = (X, m) => { if (m.kind === "child") holdIn(m, "bundle", X.S.small, 0, [2, 8]); else holdIn(m, "bundle", X.S.bundle, TIED, [3, 12]); m.a.carry = F.carry; };
const handPt = (m) => { const [hx, hy] = m.hands[m.f] || m.hands[F.still]; const fx = (hx + 1) * 2 - m.a.w / 2; return { x: m.a.x + fx * m.a.d, y: m.a.y - m.a.h + (hy + 1) * 2 }; };
// Fade a figure in where it stands (from the house, from inside the church).
const fadeInAt = (X, m, L, x, d, f) => { X.C.place(m.a, x, L.y, d); pose(X, m, f, d); return $(X.C.move(m.a.el, [{ ...X.C.at(m.a, x, L.y), opacity: 0 }, { ...X.C.at(m.a, x, L.y), opacity: 1 }], 700)); };
const fadeOutAt = (X, m, ms = 700) => $(X.C.move(m.a.el, [{ ...X.C.at(m.a, m.a.x, m.a.y), opacity: 1 }, { ...X.C.at(m.a, m.a.x, m.a.y), opacity: 0 }], ms));
// Off the card the way that is free: a step outward and a hop down, faded.
const goOut = (X, m, L, dir) => $(routeStepOut({ C: X.C, L }, m.a, dir, 8));
const hold = async (X, m, f, ms, d) => { pose(X, m, f, d); return $(X.C.wait(ms)); };
// The leg of the card a decoration stands on, and its box as { x0, x1, side }.
function siteOf(run, d) {
  const b = propLive(d, true) && firstBox(d);
  if (!b) return null;
  const c = DECOR.forPass(run.owner).find((k) => k.el === b.card.el) || b.card;
  return { b: { x0: b.x, x1: b.x + b.w }, side: b.side || 1, box: b, c, L: { c, x0: c.l + 4, x1: c.r - 4, y: c.top - (c.cap ? 2 : 0) } };
}

// ---- the scenes
// At the house: the woman (and the girl behind her) fade in beside the
// room, play beat(m, k, site, spots), and leave the way that is free.
async function atHouse(X, beat) {
  const { C, P, st, run } = X, site = siteOf(run, st.house);
  if (!site) throw NOROOM;
  const cast = [person(X, "woman"), ...(P.child ? [person(X, "child")] : [])];
  const ws = cast.map((m) => m.a.w - 4), first = standAt(site.b, site.c, ws[0], site.side, X.obst);
  if (!first) throw NOROOM;
  const spots = queueAt(first.x, first.s, ws, site.c), L = site.L, face = -first.s;
  const go = cast.slice(0, spots.length);
  if (P.carry) go.forEach((m) => carryBundle(X, m));
  await $(fadeInAt(X, go[0], L, spots[0], face, P.carry ? F.still : F.stand));
  if (go[1]) await $(fadeInAt(X, go[1], L, spots[1], face, P.carry ? F.still : F.stand));
  await LOOKS.within(go.map((m) => m.a.el), () => beat(go, site, spots));
  // one already gone (the woman, out at the hearth) is not walked out again
  for (const m of go.slice().reverse()) if (!m.gone) await goOut(X, m, L, first.s);
  return true;
}
async function pinch(X, m, site) {
  const { C, S, st, run } = X, H = siteOf(run, st.hearth);
  if (!H) return hold(X, m, F.look, 1500);
  // the pinch from the bundle: from the peg when it hangs, else from the jug
  const d = st.house.data;
  await hold(X, m, d.hung ? F.reach : F.bind, 900);
  if (d.hung) { propSet(run, st.house, { pinch: true }, false); diaryMark(X.D, "pinch"); }
  await fadeOutAt(X, m);
  m.gone = true; // she has left the house: atHouse does not walk her out again
  const spot = standAt(H.b, H.c, m.a.w - 4, null, []), x = spot && besideAt({ x0: H.b.x0 - 18, x1: H.b.x1 + 18 }, H.c, m.a.w - 4, spot.s);
  if (x == null) return true;
  C.place(m.a, x, H.L.y, -spot.s);
  pose(X, m, F.bind, -spot.s);
  await $(C.move(m.a.el, [{ ...C.at(m.a, x, H.L.y), opacity: 0 }, { ...C.at(m.a, x, H.L.y), opacity: 1 }], 600));
  const from = handPt(m), to = { x: H.box.x + H.box.w / 2, y: H.box.y + H.box.h - 8 };
  await $(C.toss(S.pinch, 0, from, to, 12, 700));
  emberSmoke(run, st.hearth, { n: 1, spread: 4 });
  await hold(X, m, F.still, 3000);
  await goOut(X, m, H.L, spot.s);
  return true;
}
const SCENES = {
  // The small hours of the lead: the empty basket set down inside the door.
  async basket(X) {
    const { P, st, run, S } = X;
    return atHouse(X, async ([m]) => {
      if (P.basket) return hold(X, m, F.look, 1800);
      holdIn(m, "basket", S.basket, 0, [3, 1]);
      await hold(X, m, F.stand, 900);
      await hold(X, m, F.stoop, 700);
      holdIn(m, "basket", null);
      propSet(run, st.house, { basket: true }, false);
      diaryMark(X.D, "basket");
      return hold(X, m, F.stand, 1200);
    });
  },
  // Dawn and morning of the lead: she picks the tufts still whole, beside
  // each, and leaves with the basket fuller.
  async dew(X) { return gather(X, X.P.picks); },
  async gather(X) { return gather(X, X.P.picks); },
  // The afternoon of the lead: the binding in her hands beside the table
  // (held out before her, clear of the jug and of a bundle already in it),
  // then into the jug.
  async bind(X) {
    const { st, run, S } = X;
    return atHouse(X, async ([m, k]) => {
      if (k) pose(X, k, 9);
      const held = (f) => holdIn(m, "binding", S.bundle, f, [3, 12]);
      pose(X, m, F.bind);
      held(0);
      for (let f = 1; f <= TIED; f++) { await $(X.C.wait(f === TIED ? 1300 : 900)); held(f); }
      await $(X.C.wait(900));
      holdIn(m, "binding", null);
      const n = Math.min(2, st.house.data.jug + 1);
      propSet(run, st.house, { jug: n }, false);
      diaryMark(X.D, "binds", (X.D.st.binds || 0) + 1);
      return hold(X, m, F.stand, 1200);
    });
  },
  // Dusk and evening of the lead: the bound bundles in the jug; she
  // straightens a ribbon (the evening: a look at the sky).
  async bound(X) {
    return atHouse(X, async ([m, k]) => {
      if (k) pose(X, k, 9);
      if (X.P.cell === 5) return hold(X, m, F.look, 2200);
      await hold(X, m, F.bind, 1600);
      return hold(X, m, F.stand, 900);
    });
  },
  // The small hours of the day: the bundle taken up from the jug and set back.
  async ready(X) {
    const { st, run } = X;
    return atHouse(X, async ([m]) => {
      await hold(X, m, F.bind, 900);
      propSet(run, st.house, { big: false }, false);
      carryBundle(X, m);
      await hold(X, m, F.still, 1600);
      await hold(X, m, F.bind, 600);
      holdIn(m, "bundle", null);
      propSet(run, st.house, { big: true }, false);
      return hold(X, m, F.stand, 900);
    });
  },
  async first(X) { return church(X, false); },
  async church(X) { return church(X, true); },
  // The afternoon of the day: home with the bundles; into the jug.
  async rest(X) {
    const { st, run, P } = X;
    return atHouse(X, async ([m, k]) => {
      if (!P.carry) return hold(X, m, F.look, 2200);
      await hold(X, m, F.bind, 700);
      holdIn(m, "bundle", null);
      propSet(run, st.house, { jug: 1 }, false);
      if (k) { await hold(X, k, F.still, 600); holdIn(k, "bundle", null); }
      propSet(run, st.house, { jug: 2 }, false);
      diaryMark(X.D, "home");
      await hold(X, m, F.stand, 900);
      if (k) pose(X, k, 9);
      return hold(X, m, F.look, 1500);
    });
  },
  // Dusk and evening of the day: a look at the bundles in the jug.
  async home(X) {
    return atHouse(X, async ([m, k]) => {
      if (k) pose(X, k, 9);
      await hold(X, m, F.look, 2000);
      return hold(X, m, F.stand, 700);
    });
  },
  // The small hours and dawn after: the bundles still in the jug.
  async waiting(X) {
    return atHouse(X, async ([m], site) => {
      await hold(X, m, F.look, 2200);
      if (X.P.hearth) await pinch(X, m, site);
      return true;
    });
  },
  // The morning after: a bundle from the jug up to the peg rail: she
  // reaches up, it turns blossoms down in her hand and hangs from its peg.
  async hang(X) {
    const { st, run, S, C } = X;
    return atHouse(X, async ([m, k], site) => {
      if (k) pose(X, k, 9);
      const d = st.house.data, small = d.hung >= 1, grip = small ? [2, 8] : [3, 12];
      await hold(X, m, F.bind, 800);
      propSet(run, st.house, small ? { jug: 0 } : { big: false }, false);
      holdIn(m, "bundle", small ? S.small : S.bundle, small ? 0 : TIED, grip);
      await hold(X, m, F.still, 900);
      pose(X, m, F.reach);
      const pin = m.pins.bundle.el, turn = (r) => `rotate(${r}deg)`;
      pin.style.transformOrigin = `${(grip[0] + 1) * 2 + 1}px ${(grip[1] + 1) * 2 + 1}px`;
      await $(C.move(pin, [{ transform: turn(0) }, { transform: turn(180) }], 600, "ease-in-out"));
      await $(C.wait(300));
      await $(C.move(pin, [{ transform: turn(180), opacity: 1 }, { transform: turn(180), opacity: 0 }], 300));
      holdIn(m, "bundle", null);
      propSet(run, st.house, { hung: d.hung + 1, jug: small ? 0 : 1 }, false);
      diaryMark(X.D, "hangs", (X.D.st.hangs || 0) + 1);
      const b = firstBox(st.house), e = b && b.el.querySelector(`[data-k="${small ? "hung2" : "hung"}"]`);
      if (e) await $(C.move(e, [{ opacity: 0 }, { opacity: 1 }], 400));
      await hold(X, m, F.look, 1600);
      if (X.P.hearth) await pinch(X, m, site);
      return true;
    });
  },
  // Afternoon to evening after: they look up at the bundles drying.
  async drying(X) {
    return atHouse(X, async ([m, k], site) => {
      if (k) pose(X, k, 9);
      await hold(X, m, F.look, 2400);
      if (X.P.hearth) await pinch(X, m, site);
      return true;
    });
  },
};
// Picking: n tufts in all by the end of the sequence, each from its free
// side; a tuft in the way is never crossed (fade out, drop in beyond).
async function gather(X, n) {
  const { C, P, st, run, S } = X, list = (st.tufts || []).filter((t) => propLive(t.d, true));
  if (!list.length) throw NOROOM;
  const m = person(X, "woman"), all = list.length;
  // what is picked is what the cards show picked; the basket fills only with a real pick
  let picked = list.filter((t) => t.s.frame === T_PICKED).length;
  holdIn(m, "basket", S.basket, basketFrame(picked, P.cover, all), [3, 1]);
  const todo = list.filter((t) => t.s.frame !== T_PICKED).slice(0, Math.max(0, n - picked));
  let at = null;
  const visit = async (t, pick) => {
    const site = siteOf(run, t.d), s = t.s;
    if (!site || s.x0 == null) return;
    const obst = list.filter((o) => o !== t && o.s.el === s.el && o.s.x0 != null).map((o) => ({ x0: o.s.x0, x1: o.s.x0 + S[o.kind].w }));
    const b = { x0: s.x0, x1: s.x0 + S[t.kind].w }, spot = standAt(b, site.c, m.a.w - 4, null, obst);
    if (!spot) return;
    const L = site.L;
    if (at && at.el === s.el && clearWay(m.a.x, spot.x, m.a.w - 4, [...obst, b])) await $(C.walk(m.a, L, spot.x));
    else {
      if (at) await fadeOutAt(X, m, 500);
      m.a.el.style.opacity = "";
      await $(C.drop(m.a, L, spot.x, -spot.s));
    }
    at = { el: s.el, L, s: spot.s };
    if (!pick) return hold(X, m, F.look, 1800, -spot.s);
    await hold(X, m, F.stoop, 1000, -spot.s);
    spotFrame(t.d, s, T_PICKED);
    picked++;
    diaryMark(X.D, "picked", Math.max(X.D.st.picked || 0, picked));
    holdIn(m, "basket", S.basket, basketFrame(picked, P.cover, all), [3, 1]);
    await hold(X, m, F.stand, 600);
  };
  // all picked already (the date saw more of them on other cards): she looks at the stubs
  if (!todo.length) await visit(list[list.length - 1], false);
  else for (const t of todo) await visit(t, true);
  if (at) await goOut(X, m, at.L, at.s);
  return true;
}
// ---- the way to church
// The px a walk over the cards may take: in (about 6 s of walking at 62 px/s, 8 s with the hops), and out.
const WAY_IN = 360, WAY_OUT = 240;
const walked = (legs) => legs.reduce((s, L) => s + Math.abs(L.x1 - L.x0), 0);
// The queue by box b on side q of card c for the widths ws: the front spot
// 6 px clear of the box, the others behind it (queueAt), and its end, 30 px
// behind the last. → { front, spots, far } or null (no room on that side).
function queueOf(b, c, q, ws) {
  const front = besideAt(b, c, ws[0], q, []);
  if (front == null) return null;
  const spots = queueAt(front, q, ws, c), L = { x0: c.l + 4, x1: c.r - 4 };
  return { front, spots, far: onLeg(L, spots[spots.length - 1] + q * 30) };
}
// The walk to queue Q on side q of the church's box (on card el), over the
// other cards: the best of a few routes from either side (routeVia), cut
// before the church's own card, at most max px (the legs nearest the
// church). With hop, its last leg ends beyond the queue's last spot, so the
// hop down to the queue's end crosses neither the church nor anyone
// waiting; without, they fade out at its end and drop in at the queue's.
// → { legs, hop } or null (no other card to walk on).
function wayIn(run, cards, el, q, Q, max = WAY_IN) {
  const c = cards.find((k) => k.el === el);
  if (!c || cards.length < 2) return null;
  const last = Q.spots[Q.spots.length - 1], y = c.top - (c.cap ? 2 : 0);
  const H = Math.max(300, innerWidth * 0.5), V = Math.max(200, innerHeight * 0.45);
  const hops = (L) => (L.x1 - last) * q >= 24 && Math.abs(Q.far - L.x1) <= H && Math.abs(y - L.y) <= V;
  const cut = (legs) => {
    const k = legOnCard(legs || [], el), pre = !legs ? [] : k < 0 ? legs : legs.slice(0, k);
    let j = pre.length - 1;
    while (j >= 0 && !hops(pre[j])) j--;
    const hop = j >= 0, end = hop ? j : pre.length - 1;
    if (end < 0) return null;
    let i = end;
    while (i > 0 && walked(pre.slice(i, end + 1)) < max) i--;
    const way = pre.slice(i, end + 1);
    return { legs: way, hop, score: (hop ? 1e4 : 0) + Math.min(max, walked(way)) };
  };
  let best = null;
  for (const side of [-q, q]) {
    const w = cut(routeVia(run, { cards, side, room: 56, max: 4, tries: 8, score: (L) => { const r = cut(L); return r ? r.score : 0; }, enough: 1e4 + max }));
    if (w && (!best || w.score > best.score)) best = w;
  }
  return best && { legs: best.legs, hop: best.hop };
}
// The way back: those legs walked the other way, from the church, at most max px.
function wayBack(legs, max = WAY_OUT) {
  const r = legs.slice().reverse().map((L) => ({ ...L, x0: L.x1, x1: L.x0 }));
  let n = 0;
  while (n < r.length && walked(r.slice(0, n)) < max) n++;
  return r.slice(0, n);
}
// The church's side (the door, the priest and the queue): the side with room
// first, the other one when only that one can be reached over the cards,
// with room there for the queue of three.
function sideFor(run, cards, box, room) {
  const c = box.card, b = { x0: box.x, x1: box.x + box.w }, ws = [28, 20, 28];
  for (const q of [room, -room]) {
    const Q = queueOf(b, c, q, ws), w = Q && Q.spots.length === ws.length && wayIn(run, cards, c.el, q, Q);
    if (w && w.hop) return q;
  }
  return room;
}
// The church: the walkers carry their bundles over the cards to the priest
// at the door, queue, go in one by one, the priest last; in the morning he
// comes out first and stands back at his place, then they come out as they
// went in (bundles before the chest) and walk back over the cards.
async function church(X, full) {
  const { C, P, st, run } = X, site = siteOf(run, st.church);
  if (!site) throw NOROOM;
  const kinds = ["woman", ...(P.child ? ["child"] : []), ...(P.elder ? ["elder"] : [])];
  const cast = kinds.map((k) => person(X, k)), s = site.side, ws = cast.map((m) => m.a.w - 4);
  const Q = queueOf(site.b, site.c, s, ws);
  if (!Q) throw NOROOM;
  const { front, spots } = Q, go = cast.slice(0, spots.length);
  cast.slice(spots.length).forEach((m) => m.a.el.remove());
  go.forEach((m) => carryBundle(X, m));
  // in over the cards; a hop down to the queue's end, or faded out and
  // dropped in at its card's end; with no other card, only along this one
  const way = wayIn(run, DECOR.forPass(run.owner), site.c.el, s, Q), hop = !!(way && way.hop);
  const end = onLeg(site.L, s > 0 ? site.c.r - 16 : site.c.l + 16), land = !hop && (end - Q.far) * s > 0 ? end : Q.far;
  const L = { ...site.L, x0: land, x1: front };
  // each starts about 1.2 s after the one before (75 px at a walk), so a
  // late frame on a busy page does not bring one up against the next
  const lag = (i) => i * Math.round(((ws[0] + 8) / go[0].a.speed) * 1000 + 700);
  await Promise.all(go.map((m, i) => C.wait(lag(i)).then((w) => w && safe(async () => {
    const r = { a: m.a };
    if (hop) await $(walkRoute(C, [...way.legs, L], r, way.legs.length, spots[i], {}));
    else {
      if (way) {
        const W = way.legs[way.legs.length - 1];
        await $(walkRoute(C, way.legs, r, way.legs.length - 1, W.x1, {}));
        await fadeOutAt(X, m, 500);
        m.a.el.style.opacity = "";
      }
      await $(C.drop(m.a, L, land, -s));
      await $(C.walk(m.a, L, spots[i]));
    }
    pose(X, m, F.still, -s);
  }))));
  if (go.some((m) => Math.abs(m.a.x - spots[go.indexOf(m)]) > 3)) throw STOP;
  await $(C.wait(700));
  // in, one by one: each walks up to the door's spot, faces it and fades
  for (let i = 0; i < go.length; i++) {
    const m = go[i];
    if (i > 0) { await $(C.walk(m.a, L, front)); pose(X, m, F.still, -s); }
    await $(C.wait(300));
    await fadeOutAt(X, m, 700);
  }
  if (!full) return $(C.wait(1500));
  const pr = firstBox(st.church), pe = pr && pr.el.querySelector('[data-k="priest"]');
  if (pe) await $(C.move(pe, [{ opacity: 1 }, { opacity: 0 }], 800));
  setDecor(st.church, "priest", false);
  await $(C.wait(2200));
  setDecor(st.church, "priest", true);
  const pe2 = firstBox(st.church) && firstBox(st.church).el.querySelector('[data-k="priest"]');
  if (pe2) await $(C.move(pe2, [{ opacity: 0 }, { opacity: 1 }], 800));
  await $(C.wait(600));
  // out, one after another, and back over the cards the way they came
  const back = way ? wayBack(way.legs) : [], Lout = { ...site.L, x0: front, x1: hop ? Q.far : land };
  const lagOut = (i) => i * Math.round(600 + ((ws[0] + 10) / go[0].a.speed) * 1000 + 250);
  const outs = go.map((m, i) => C.wait(lagOut(i) + 200).then((w) => w && safe(async () => {
    C.place(m.a, front, L.y, s);
    pose(X, m, F.still, s);
    await $(C.move(m.a.el, [{ ...C.at(m.a, front, L.y), opacity: 0 }, { ...C.at(m.a, front, L.y), opacity: 1 }], 600));
    if (hop) return $(walkOff(C, [Lout, ...back], { a: m.a, g: 0 }, {}));
    await $(C.walk(m.a, Lout, Lout.x1));
    if (!back.length) return $(C.exit(m.a, s));
    await $(routeStepOut({ C, L: Lout }, m.a, s, 8));
    m.a.el.style.opacity = "";
    await $(C.drop(m.a, back[0], back[0].x0, legDir(back[0])));
    return $(walkOff(C, back, { a: m.a, g: 0 }, {}));
  })));
  await Promise.all(outs);
  return true;
}
// No cards (or none wide enough): along the bottom edge, outdoors, the
// girl a little behind; the basket on the lead's gathering, else the
// bundles in their hands (there is no jug or rail to show them in).
function stroll(X0) {
  const { run, P, side } = X0, basket = ["dew", "gather", "basket"].includes(P.scene);
  return castPass(run, { side, legs: null, stand: basket ? F.stand : F.still }, async (C) => {
    const X = { ...X0, C }, m = person(X, "woman"), k = P.child ? person(X, "child") : null;
    if (basket) holdIn(m, "basket", X.S.basket, basketFrame(P.picked, P.cover), [3, 1]);
    else { carryBundle(X, m); if (k) carryBundle(X, k); }
    const walk = (a, d, delay) => C.wait(delay).then((ok) => ok && C.stroll(a, d, 11000));
    const go = (d) => Promise.all([walk(m.a, d, 0), k ? walk(k.a, d, 1300) : true]);
    if (!(await go(side))) return;
    if (P.scene === "church") await go(-side);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.mh || (run.mh = { side: Math.random() < 0.5 ? 1 : -1 });
  const D = diaryOf(run, "mhDate", {}), side = (st.side = -st.side);
  if (!(await run.settle(1500))) return;
  const R = rolesNow(run, st), P = plan(ctx, D.st, R.main ? tuftPlan(R.herbs.length).length : 4);
  setup(run, S, P, st);
  const indoor = !["dew", "gather", "first", "church"].includes(P.scene);
  const look = LOOKS.of(ctx, indoor ? { indoor: true } : {}), outLook = LOOKS.of(ctx);
  const obst = [];
  const X0 = { run, S, ctx, P, st, D, side, look, obst };
  const hasSite = (P.scene === "dew" || P.scene === "gather") ? st.tufts && st.tufts.some((t) => propLive(t.d, true)) : ["first", "church"].includes(P.scene) ? propLive(st.church, true) : propLive(st.house, true);
  if (!hasSite || !DECOR.forPass(run.owner).length) await stroll({ ...X0, look: outLook });
  else {
    // calm again just before the pass: a dialog opened in the pause holds it
    if (!(await run.sleep(700)) || !(await run.settle(1500))) return;
    await castPass(run, { side, legs: [], stand: P.carry ? F.still : F.stand, jump: 4 }, async (C) => {
      const X = { ...X0, C };
      try { await SCENES[P.scene](X); } catch (e) { if (e === NOROOM) X0.noroom = true; else if (e !== STOP) throw e; }
    });
    if (X0.noroom) await stroll({ ...X0, look: outLook });
  }
  await run.sleep(1200);
}

defineSeason({
  id: "mariae-himmelfahrt-de",
  name: "Mariä Himmelfahrt",
  since: "0.3.3",
  aka: ["Kräuterbuschen", "Kräuterbüschel", "Kräuterstrauß", "Kräuterweihe"],
  cultures: ["germany"],
  date: DATE.fixed(8, 15),
  region: ["Bavaria", "Saarland"],
  parts: { lead: { days: 1 }, after: { days: 1 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the woman carrying her herb bundle", select: '[data-sf-actor="woman"]' },
    decor: { name: "the church", id: "mh-church", min: 1 },
  },
  internals: { ART, sprites, WOMAN, ELDER, GIRL, PRIEST, BUNDLE, SMALL, HUNG, HUNG_SMALL, TUFTS, BASKET, HOUSE, CHURCH, HEARTH, F, HAND, KHAND, AT, SCENE, plan, besideAt, standAt, queueAt, clearWay, rolesOf, tuftPlan, basketFrame, queueOf, wayBack },
});
} // end of the show's own code
}
