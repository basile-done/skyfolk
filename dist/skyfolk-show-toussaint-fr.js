// Skyfolk 0.3.4, show file "toussaint-fr": built from src/seasons/toussaint-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "toussaint-fr";
export const helpers = [];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, NAMES, PAL, WILD, blank, blankCost, cast, castPass, cell, defineSeason, dots, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, lazyArt, line, mirror, onCardEl, out, ownCard, pen, pickCard, px, shown, smallHours, snowTop, spotNeed, steadyGlowHtml, sweat, wearFrame, windOf } = K;
{ // the show's own code
// toussaint-fr: La Toussaint (France, 1–2 November), a day of mourning, the quietest show: a low wall with an iron gate and a path on one card (at the bottom of the screen without one); in the morning a family of several ages walks along the wall with pots of chrysanthemums and goes in at the gate; in the afternoon a pot is set down and turned to face the path and they stand together a while; at dusk a small candle is lit in a glass and a hand shelters it; in the evening two people stand by steady candles and flowers; in the small hours only the flowers and the lights are there
//
// No grave is drawn, no cross, nothing from Halloween, no saints or clergy, no
// words. Nobody jumps, slips, waves or smiles, and on a scroll, a resize or a
// dialog they fade where they are, with no hop; the figures are plain and
// calm, with no sunglasses and no glow of their own. The only light is the
// candle's, held still. Every time of day, the glass and the hand, the wall
// and the gate and all the weather behaviour are the show's own.

// ---- palette: PAL plus the show's own colours
const TS_PAL = {
  ...PAL,
  // coats (and their shades): navy, plum, moss, taupe
  "1": "#46598a", "2": "#33426a", "3": "#7a5274", "4": "#5a3c58", "5": "#5b7862", "6": "#425a49", "7": "#86746a", "8": "#63544b",
  G: "#c3c7cf", // grey hair
  // flower heads (light, shade): white, yellow, rust, mauve, crimson
  W: "#fbf6e6", w: "#cfc6ae", Y: "#f6cb45", y: "#c48a1f", O: "#e07c34", Q: "#a84c1f", M: "#c275bd", N: "#8a4a88", R: "#c23c4c", V: "#7f2233",
  L: "#4f8f4c", e: "#2f6236", T: "#b96a42", t: "#8a472c", // leaves; the clay pot
  H: "#b9d9ea", h: "#8fb4c8", X: "#f4ecd2", F: "#ffaf35", f: "#fff0a0", // the glass (and what shows through it), the wax, the flame
  z: "#cf9468", // the shade between thumb and fingers
  C: "#d6cdba", S: "#aca292", m: "#80776a", I: "#79869b", P: "#cfc3a6", p: "#ab9d7e", // stone, mortar, iron, gravel
};

// ---- a pot of chrysanthemums, 13 × 13: a mound of round flower heads (a:
// petal, b: the petals' shade, e and L: leaves, dark and light) in a clay
// pot. It turns to face the path in three steps: 0 facing (a full mound), 1
// half round, 2 from its side: leaner and lower, the heads leaning one way,
// loose leaves on the other; a leaf hanging over the rim goes round with it.
// look: 0 plain, 1 rimed by frost, 2 under snow. Frame: colour * 9 + turn *
// 3 + look. A child carries a smaller one, 9 × 9 (frame: colour * 3 + look).
const BLOOMS = [["W", "w"], ["Y", "y"], ["O", "Q"], ["M", "N"], ["R", "V"]];
const MOUNDS = [[
  ".....aaa.....",
  "....aabaa....",
  ".aaaebabeaaa.",
  "aabeeebeeebaa",
  "abeaaaeaaaeba",
  "aeaabeaabaaea",
  ".eabaeababae.",
  ".eaabeaabaae.",
  ".eeaaaeaaaee.",
], [
  "....aaa......",
  "...aabaa.....",
  ".aaaebaeaa...",
  "aabaeeeabaaL.",
  "abaaaeaaeabaL",
  "aeabaeabaeaae",
  ".eaaaeaaaeLe.",
  ".eabaeeabaLe.",
  ".eeaaeLaaeee.",
], [
  ".............",
  "..aaa........",
  ".aabaaa......",
  "aaabeabaL..L.",
  "abaaeaaaeLLe.",
  "aaaeaaeLeaaLL",
  ".eabaeLeabaeL",
  ".aaaaeeLaaeL.",
  "..eeLeLeeLee.",
]];
const POT_BASE = [".TTTTTTTTTTt.", "..ttttttttt..", "..TTTTTTTTt..", "...TTTTTTt..."];
const HANGING = [[], [[7, 0, "L"], [7, 1, "e"], [8, 1, "L"]], [[10, 0, "L"], [10, 1, "e"], [9, 1, "L"], [10, 2, "L"]]]; // [x, row of the clay, leaf]
const SMALL = ["...aaa...", ".aaabaaa.", "abaeaeaba", "aaeabaeaa", "eabaeabae", ".eaaeaae.", ".TTTTTTt.", "..ttttt..", "..TTTTt.."];
// The colours, and what the weather leaves on the heads (down to row deep).
function flowerRows(rows, colour, look, deep) {
  const [a, b] = BLOOMS[colour], g = rows.map((r) => [...r.replace(/a/g, a).replace(/b/g, b)]);
  if (look) for (let x = 0; x < g[0].length; x++) {
    const y = g.findIndex((r) => r[x] !== ".");
    if (y < 0 || y > deep) continue;
    g[y][x] = "n";
    if (look === 2 && y < deep) g[y + 1][x] = "n";
    for (let k = y + 2; k <= deep; k++) if ((x * 3 + k * 5) % 7 === 0) g[k][x] = look === 2 ? "n" : "g";
  }
  return out(g);
}
const potRows = (colour, turn, look) => flowerRows([...MOUNDS[turn], ...dots(POT_BASE, HANGING[turn])], colour, look, 7);
const LOOK3 = [0, 1, 2];
const POT = BLOOMS.flatMap((_, c) => LOOK3.flatMap((turn) => LOOK3.map((look) => potRows(c, turn, look))));
const SMALL_POT = BLOOMS.flatMap((_, c) => LOOK3.map((look) => flowerRows(SMALL, c, look, 5)));
const potFrame = (colour, turn, look) => colour * 9 + turn * 3 + look;

// ---- the candle in its glass, 5 × 8: 0 unlit, 1 lit (a still flame). The
// wax fills the glass from side to side: no gap that the outline would turn
// into two dark dots under the flame.
const CANDLE_ROWS = [
  [".....", ".....", ".....", "HhkhH", "HXXXH", "HXXXH", "HXXXH", "HHHHH"],
  [".....", "..F..", ".FfF.", "HFfFH", "HXXXH", "HXXXH", "HXXXH", "HHHHH"],
];

// ---- the people, 18 × 23, facing right, on one sheet each. Frames: 0–3 walk,
// 4 and 5 stand (no jump or slip is ever played), 6 stand, 7 head bowed,
// 8 and 9 walk carrying, 10 stand carrying (the arms are the overlay ARMS,
// over the pot), 11 and 12 walk, 13 stand and 14 bow with a hand raised to an
// umbrella; the woman also kneels: 15 a hand on the pot, 16 the hand further
// round as it turns, 17 one hand round the unlit candle, 18 round the lit
// one, 19 both hands round it (in wind).
const PW = 18, PH = 23;
const PEOPLE = {
  woman: { hair: "a", coat: "3", shade: "4", h: 23, long: true, skirt: true },
  man: { hair: "k", coat: "1", shade: "2", h: 23 },
  elder: { hair: "G", coat: "7", shade: "8", h: 21, stoop: 1, skirt: true },
  child: { hair: "b", coat: "5", shade: "6", h: 17 },
};
const WALK = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const isKid = (k) => k.h < 20;
const shoulder = (k) => PH - k.h + (isKid(k) ? 6 : 7); // the row where the arm starts
// The hand that holds the umbrella up in front: [column, row] of its foot.
const holdAt = (k) => [13 + (k.stoop || 0), shoulder(k) + 3];
function personRows(k, o = {}) {
  const g = grid(PW, PH), [P, H, V] = pen(g);
  const kid = isKid(k), top = PH - k.h, bow = o.bow ? 1 : 0, hx = 6 + (k.stoop || 0) + bow, hy = top + bow;
  // coat
  const arm = shoulder(k), c0 = arm - 1, c1 = PH - (kid ? 5 : 6);
  for (let y = c0; y <= c1; y++) {
    const flare = k.skirt && y > c1 - 4 ? 1 : 0;
    H(6 - flare, 11 + flare, y, k.coat);
    P(6 - flare, y, k.shade);
  }
  // legs and shoes
  const [a, b] = o.legs || [0, 0];
  for (let y = c1 + 1; y < PH - 1; y++) {
    const low = y >= PH - 3;
    H(7 + (low ? a : 0), 8 + (low ? a : 0), y, "k");
    H(9 + (low ? b : 0), 10 + (low ? b : 0), y, "a");
  }
  H(7 + a, 8 + a, PH - 1, "k");
  H(9 + b, 11 + b, PH - 1, "k");
  // head: hair over the crown and the back, a calm face in profile
  H(hx + 1, hx + 4, hy, k.hair);
  H(hx, hx + 5, hy + 1, k.hair);
  for (let y = hy + 2; y <= hy + 4; y++) { H(hx, hx + 1, y, k.hair); H(hx + 2, hx + 5, y, "s"); }
  if (bow) H(hx + 2, hx + 4, hy + 2, k.hair);
  P(hx + 4, hy + 3 + bow, "k");
  if (k.long) for (let y = hy + 5; y <= hy + 7; y++) H(hx, hx + 1, y, k.hair);
  H(hx + 2, hx + 4, hy + 5, "s");
  // the arm: hanging, or bent up to the umbrella (carrying: ARMS)
  const len = kid ? 3 : 5;
  if (o.arm === "up") {
    const [x, y] = holdAt(k);
    V(8, arm, arm + 3, k.shade); V(9, arm + 1, arm + 3, k.shade);
    H(9, x - 1, y, k.shade); H(x - 2, x - 1, y - 1, k.shade);
    H(x, x + 1, y - 1, "s"); H(x, x + 1, y, "s");
  } else if (!o.arm) {
    V(8, arm, arm + len - 1, k.shade); V(9, arm, arm + len - 1, k.shade);
    H(8, 9, arm + len, "s");
  }
  return out(g);
}
// The arms of someone with a pot, drawn over it (no outline ring: the dark
// line is drawn where the arm crosses the flowers). 0: the near arm along the
// clay, the hand on it; 1, under an umbrella: the near hand holds the shaft
// against the shoulder, the other hand is under the pot.
const HELD = { woman: [8, 5], man: [8, 5], elder: [9, 7], child: [10, 10] }; // the pot's top left cell
const shaftCol = (k) => 5 + (k.stoop || 0);
function armRows(k, [px0, py0], rain) {
  const g = grid(PW, PH), [P, H, V] = pen(g), arm = shoulder(k), clay = py0 + (isKid(k) ? 6 : 9), low = clay + (isKid(k) ? 3 : 4);
  if (rain) {
    const x = shaftCol(k), y = arm + 3;
    V(9, arm, arm + 2, k.shade); V(8, arm + 1, y, k.shade); P(x + 2, y, k.shade);
    H(x - 1, x + 1, y - 1, "s"); H(x - 1, x + 1, y, "s"); H(x - 1, x + 1, y + 1, "o"); H(x - 1, x + 1, y - 2, "o");
    H(px0 + 1, px0 + 3, low, k.shade); H(px0 + 4, px0 + 6, low, "s"); H(px0 + 1, px0 + 6, low + 1, "o"); P(px0 + 7, low, "o");
    return out(g);
  }
  V(8, arm, clay, k.shade); V(9, arm + 1, clay, k.shade);
  H(9, px0 + 3, clay, k.shade); H(9, px0 + 3, clay + 1, k.shade);
  H(px0 + 4, px0 + 5, clay, "s"); H(px0 + 4, px0 + 5, clay + 1, "s");
  V(10, arm + 2, clay - 1, "o"); H(10, px0 + 5, clay - 1, "o"); H(8, px0 + 5, clay + 2, "o"); V(px0 + 6, clay, clay + 1, "o");
  return out(g);
}
// The kneeler, the candle's left side at column CX (its foot on the ground).
const CX = 12;
function kneelRows(k, mode) {
  const g = grid(PW, PH), [P, H, V] = pen(g);
  // the folded legs and the skirt on the ground
  H(2, 9, 19, k.coat); H(2, 10, 20, k.coat); H(1, 10, 21, k.shade); H(1, 4, 22, "k"); H(8, 10, 22, k.coat);
  // the back, leaning forward
  for (let y = 12; y <= 18; y++) { const x = 3 + Math.floor((18 - y) / 3); H(x, x + 5, y, k.coat); P(x, y, k.shade); }
  // the head, bowed over the hands
  H(6, 9, 6, k.hair); H(5, 10, 7, k.hair);
  H(5, 6, 8, k.hair); H(7, 10, 8, "s");
  H(5, 6, 9, k.hair); H(7, 10, 9, "s"); P(9, 9, "k");
  H(5, 6, 10, k.hair); H(7, 10, 10, "s");
  H(5, 6, 11, k.hair); H(8, 9, 11, "s");
  V(5, 12, 13, k.hair); V(6, 12, 13, k.hair);
  if (mode === "set" || mode === "turn") {
    // the arm over the flowers' foot, the hand on the clay
    const x = mode === "set" ? 11 : 14;
    line(g, 7, 13, 9, 18, k.shade); line(g, 8, 13, 10, 18, k.shade);
    H(9, x, 18, k.shade); H(9, x, 19, k.shade);
    H(x + 1, x + 2, 18, "s"); H(x + 1, x + 2, 19, "s"); P(x + 1, 20, "s");
    return out(g);
  }
  // the candle, drawn under the hands
  CANDLE_ROWS[mode === "unlit" ? 0 : 1].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, CX + x, PH - 8 + y, ch); }));
  // the near hand upright beside the flame, hollowed round it: the palm,
  // the fingers' tips leaning over, a dark line against the coat
  line(g, 6, 13, 7, 18, k.shade); line(g, 7, 13, 8, 18, k.shade); H(8, 10, 19, k.shade); H(8, 10, 20, k.shade);
  V(8, 15, 18, "o"); H(9, 10, 13, "o");
  V(9, 14, 18, "s"); V(10, 14, 18, "s"); V(11, 13, 15, "s"); H(11, 11, 18, "s"); H(12, 13, 13, "s"); P(12, 14, "s");
  P(10, 16, "z"); P(10, 17, "z"); P(11, 15, "z"); P(12, 14, "z");
  if (mode === "both") {
    // the other arm goes round behind the glass, its hand on the far side
    V(17, 13, 18, "s"); P(16, 12, "s"); P(17, 12, "s"); P(16, 13, "z"); P(17, 16, "z"); V(17, 19, 20, k.shade);
  }
  return out(g);
}
const LADEN = [[-1, 1], [1, -1], [0, 0]];
const sheet = (k) => [
  ...WALK.map((legs) => personRows(k, { legs })), personRows(k), personRows(k), personRows(k), personRows(k, { bow: true }),
  ...LADEN.map((legs) => personRows(k, { arm: "none", legs })),
  ...LADEN.map((legs) => personRows(k, { arm: "up", legs })), personRows(k, { arm: "up", bow: true }),
];
const F = { STAND: 6, BOW: 7, CARRY: 8, HOLD: 10, UWALK: 11, USTAND: 13, UBOW: 14, SET: 15, ROUND: 16, UNLIT: 17, FLAME: 18, BOTH: 19 };
const SHEETS = {
  woman: [...sheet(PEOPLE.woman), ...["set", "turn", "unlit", "lit", "both"].map((m) => kneelRows(PEOPLE.woman, m))],
  man: sheet(PEOPLE.man), elder: sheet(PEOPLE.elder), child: sheet(PEOPLE.child),
};
const SNOWS = Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [n, snowTop(f, { rel: true })]));
const KINDS = Object.keys(PEOPLE);
const ARMS = KINDS.flatMap((n) => [0, 1].map((rain) => armRows(PEOPLE[n], HELD[n], rain)));

// ---- the gate, 30 × 28 (painted without the outline ring, so the iron bars
// stay apart): two stone pillars with level caps and nothing on top, spear-
// tipped bars, the path going on between the pillars. 0 shut, 1 ajar, 2 open; 3–5 the same with snow on the caps.
function gateRows(open, snow) {
  const g = grid(30, 28), [P, H, V] = pen(g);
  // an iron arch from pillar to pillar, over the way in
  const over = (x) => 5 - Math.round(4 * Math.sin((Math.PI * (x - 5)) / 19));
  for (let x = 6; x <= 23; x++) { P(x, over(x), "I"); if (x === 8 || x === 21) V(x, over(x), over(x) + 2, "I"); }
  // the path leading in, narrower further on
  for (let y = 24; y <= 27; y++) for (let x = 33 - y; x <= y - 4; x++) P(x, y, snow ? "n" : (x * 5 + y * y) % 9 ? "P" : "p");
  // the two leaves: shut, ajar, or swung in (narrower, their top falling away)
  const top = (x) => (open === 2 ? 10 + (x < 15 ? x - 6 : 23 - x) : 12 - Math.round(3 * Math.sin((Math.PI * (x - 6)) / 17)));
  const leaves = open === 0 ? [[6, 14], [15, 23]] : open === 1 ? [[6, 12], [17, 23]] : [[6, 10], [19, 23]];
  for (const [a, b] of leaves) {
    for (let x = a; x <= b; x++) {
      P(x, top(x), "I");
      if ((x - a) % 2 === 0) { V(x, top(x), 26, "I"); P(x, top(x) - 1, "I"); }
    }
    H(a, b, 18, "I"); H(a, b, 24, "I");
  }
  for (const x0 of [0, 24]) {
    H(x0, x0 + 5, 0, "o"); H(x0 + 1, x0 + 4, 1, snow ? "n" : "C");
    for (const y of [2, 3, 4]) { P(x0, y, "o"); H(x0 + 1, x0 + 4, y, snow && y < 4 ? "n" : "C"); P(x0 + 5, y, "o"); }
    P(x0, 1, "o"); P(x0 + 5, 1, "o"); H(x0, x0 + 5, 5, "o");
    for (let y = 6; y <= 27; y++) {
      P(x0, y, "o"); H(x0 + 1, x0 + 4, y, "S"); P(x0 + 5, y, "o");
      if (y % 5 === 0) H(x0 + 1, x0 + 4, y, "m");
    }
    H(x0, x0 + 5, 27, "o");
  }
  return g.map((r) => r.join(""));
}
const GATE = [0, 1].flatMap((snow) => [0, 1, 2].map((o) => gateRows(o, snow)));
// ---- the wall, 16 × 13, a tile: a pale coping on dressed stones. 0 plain,
// 1 rimed, 2 snow.
function wallRows(look) {
  const g = grid(16, 13), [P, H, V] = pen(g);
  H(0, 15, 0, "o"); H(0, 15, 1, look === 2 ? "n" : "C"); H(0, 15, 2, look === 2 ? "n" : "C"); H(0, 15, 3, "o");
  for (let y = 4; y <= 11; y++) H(0, 15, y, "S");
  H(0, 15, 7, "m"); V(5, 4, 6, "m"); V(13, 4, 6, "m"); V(1, 8, 11, "m"); V(9, 8, 11, "m");
  H(0, 15, 12, "o");
  if (look === 1) for (let x = 0; x < 16; x += 3) { P(x, 1, "n"); P(x + 1, 4, "n"); }
  return g.map((r) => r.join(""));
}
const WALL = [0, 1, 2].map(wallRows);
// ---- the pillar at the wall's other end, 7 × 26, where the wall turns the
// corner, as tall as the people, who come out from behind it. 0 plain, 1
// snow.
function pierRows(look) {
  const g = grid(7, 26), [P, H] = pen(g);
  H(0, 6, 0, "o"); H(0, 6, 4, "o"); H(0, 6, 25, "o");
  for (const y of [1, 2, 3]) { P(0, y, "o"); H(1, 5, y, look === 2 && y < 3 ? "n" : "C"); P(6, y, "o"); }
  for (let y = 5; y < 25; y++) { P(0, y, "o"); H(1, 5, y, y % 5 === 4 ? "m" : "S"); P(6, y, "o"); }
  return out(g);
}
const PIER = [0, 2].map(pierRows);
const PATH = [["PPPpPPPPPPpPPPPP", "pPPPPPpPPpPPPPpP"], ["nnnnnnnnnnnnnnnn", "nPnnnnpnnnnnPnnn"]];

const art = (frames, o) => ({ frames, pal: TS_PAL, ...o });
const ART = {
  woman: art(SHEETS.woman), man: art(SHEETS.man), elder: art(SHEETS.elder), child: art(SHEETS.child),
  womanSnow: art(SNOWS.woman, { ring: false }), manSnow: art(SNOWS.man, { ring: false }), elderSnow: art(SNOWS.elder, { ring: false }), childSnow: art(SNOWS.child, { ring: false }),
  pot: art(POT), smallPot: art(SMALL_POT), arms: art(ARMS, { ring: false }), candle: art(CANDLE_ROWS), pier: art(PIER, { ring: false }), gate: art(GATE, { ring: false }), wall: art(WALL, { ring: false }), path: art(PATH, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
function sceneOf(ctx) {
  switch (ctx.phase) {
    case "dawn": return "early";
    case "morning": return "walk";
    case "afternoon": return "set";
    case "dusk": return "light";
    default: return smallHours(ctx) ? "small" : "evening";
  }
}
const CASTS = { early: ["elder", "man"], walk: ["woman", "child", "man", "elder"], set: ["woman", "man", "child"], light: ["woman", "man", "child"], evening: ["man", "elder"], small: [] };
const POTS = { early: 1, walk: 2, set: 3, light: 4, evening: 4, small: 4 };
const CANDLES = { evening: 3, small: 2 };
// plan(ctx, width, W): everything a sequence needs, on a screen width px wide
// with a set piece W px wide. Both days are alike.
function plan(ctx, width = 1280, W = 240) {
  const scene = sceneOf(ctx), f = ctx.family, band = ctx.band, short = W < MIN_FULL;
  let cast = CASTS[scene].slice();
  if (cast.length > 3 && (width < 600 || short || WILD(f))) cast = ["woman", "child", "elder"];
  if (short && (scene === "set" || scene === "light")) cast = ["woman", "man"];
  return {
    scene, cast,
    pots: short ? Math.min(POTS[scene], scene === "set" || scene === "walk" ? 1 : 2) : POTS[scene],
    candles: Math.min(CANDLES[scene] || 0, candleSlots(W)),
    gate: scene === "small" ? 0 : 2,
    look: f === "snow" ? 2 : band === "freezing" ? 1 : 0, // of the pots, the wall and the path
    umbrella: f === "rain" || f === "storm",
    both: windOf(ctx) >= 2, // both hands round the flame
    glow: f === "fog" ? 52 : 36,
  };
}

// ---- where things are (px in the set piece's box, the gate at the right
// end; a box with the gate on the left is the mirror of it). The whole piece
// has four places for pots and three for candles; on a narrow card (under
// MIN_FULL px) the wall is short, with two of each.
const BH = 56, GW = 60, PIERW = 14, POTW = 30, CANDLEW = 14, FULL = 240, MIN_FULL = 172, SHORT = 134;
const potSlots = (W) => (W < MIN_FULL ? 2 : 4);
const candleSlots = (W) => (W < MIN_FULL ? 2 : 3);
const potStep = (W) => (W < MIN_FULL ? 30 : Math.min(28, Math.floor((W - GW - PIERW - POTW) / 3)));
const potX = (W, i) => PIERW + potStep(W) * i; // left edge of pot place i
const candleX = (W, i) => (W < MIN_FULL ? [W - GW - CANDLEW, 36][i] : potX(W, 2 - i) + 22); // left edge of candle place i
// What can be seen of the people is the stretch between the pier and the
// gate's far pillar: they walk out from behind the one and in behind the
// other, whole and never faded. OFF: how far past an edge nothing shows.
// The gate's far leaf (LEAF px wide, its bars from LEAF_TOP px down) is in
// front of whoever goes in.
const EDGES = (W) => [PIERW, W - 12], OFF = 32, RISE = 4, LEAF = 10, LEAF_TOP = 18;
const SPOT = {
  start: (W) => PIERW - OFF, gate: (W) => W - 12 + OFF,
  near: (W) => (W < MIN_FULL ? W - 52 : W - 74), // by the gate, in the evening
  // on the gate's side of what she kneels at (its right edge), never in
  // front of the gate's near pillar: by the wall, or in the gateway
  ahead: (W, right) => {
    const x = Math.max(right + 16, W < MIN_FULL ? 0 : W - 98), wall = W - GW - 10;
    return x <= wall || x >= W - 38 ? x : right + 8 <= wall ? wall : W - 30;
  },
  sill: (W) => W - 46, // in front of the gateway: from here in and RISE px up, further off
  behind: (x) => Math.max(PIERW + 12, x - 26), // behind her, kneeling at x
};
const mx = (flip, W, x, w = 0) => (flip ? W - x - w : x); // a left edge (w) or a centre (0)

// ---- the set piece: the wall and its end pillar, the path, the gate, the pots and
// candles, drawn in box.el (a decoration's box, or its own on the screen)
function drawGate(box) {
  const S = sprites(), d = box.data, W = d.W, flip = d.flip, wl = W - GW, floor = BH - S.path.h + 2;
  const tiles = (sp, f, left, w, top) => {
    let h = `<div style="position:absolute;left:${left}px;top:${top}px;width:${w}px;height:${sp.h}px;overflow:hidden">`;
    for (let x = 0; x < w; x += sp.w) h += frameHtml(sp, f, x, 0);
    return h + "</div>";
  };
  let h = tiles(S.wall, d.look, mx(flip, W, 0, wl), wl, floor - S.wall.h)
    + tiles(S.path, d.look === 2 ? 1 : 0, 0, W, BH - S.path.h)
    + frameHtml(S.pier, d.look === 2 ? 1 : 0, mx(flip, W, 0, PIERW), floor - S.pier.h, { attrs: "data-pier" })
    + frameHtml(S.gate, (d.look === 2 ? 3 : 0) + d.gate, mx(flip, W, wl, GW), BH - S.gate.h, { attrs: "data-gate" });
  d.pots.forEach((p, i) => {
    h += frameHtml(S.pot, potFrame(p.colour, p.turn, d.look), mx(flip, W, potX(W, i), POTW), BH - S.pot.h, { flip, attrs: `data-pot="${i}" data-turn="${p.turn}"` });
  });
  for (let i = 0; i < d.candles; i++) {
    const x = mx(flip, W, candleX(W, i), CANDLEW), cy = BH - S.candle.h + 8;
    h += steadyGlowHtml(d.glow, x + CANDLEW / 2, cy, { attrs: "data-light" }) + frameHtml(S.candle, 1, x, BH - S.candle.h, { attrs: "data-candle" });
  }
  box.el.innerHTML = h;
}
// What the window has seen: the piece (on a card d, or on the screen fixed),
// its card and width, the pot set down, the candles lit.
const stateOf = (run) => run.tsn || (run.tsn = { d: null, fixed: null, el: null, W: 0, flip: Math.random() < 0.5, set: false, lit: 0 });
function dataFor(st, P) {
  const pots = Array.from({ length: P.pots }, (_, i) => ({ colour: i, turn: 0 }));
  if (st.set && P.scene === "set") pots.push({ colour: 4, turn: 0 }); // the pot set down stays
  if (st.set && pots.length === potSlots(st.W)) pots[pots.length - 1].colour = 4;
  return {
    W: st.W, flip: st.flip, look: P.look, gate: P.gate, glow: P.glow, pots,
    candles: P.scene === "small" ? P.candles : Math.min(candleSlots(st.W), Math.max(P.candles, st.lit)),
  };
}
// The card for the piece and its width there: a blank spot above the card for
// the whole piece, then for the smallest whole one, then for a short wall;
// without one the smallest whole one on any card, on narrow cards the short.
// → [card, W] or null.
function chooseCard(run, cards = DECOR.forPass(run.owner)) {
  const o = { own: ownCard(run), room: 64, tall: BH, spot: null };
  const blank = (W) => cards.filter((c) => !blankCost(c, spotNeed({ w: W, up: BH - 2 })));
  for (const [W, list] of [[FULL, blank(FULL)], [MIN_FULL, blank(MIN_FULL)], [SHORT, blank(SHORT)], [MIN_FULL, cards], [SHORT, cards]]) {
    const c = pickCard(list, W + 10, o);
    if (c) return [c, W];
  }
  return null;
}
// The card the piece stands on, still there and on the screen, as the people
// can walk on it; else null (scrolled away, or gone).
function standing(run, st) {
  const b = st.d && !st.d.dead && firstBox(st.d);
  if (!b || b.y < 0 || b.y + BH > innerHeight) return null;
  return DECOR.forPass(run.owner).find((c) => c.el === st.el) || null;
}
// Where the piece goes this sequence: it keeps its card while that is there,
// else it moves to another; without one it stands at the bottom of the
// screen. Sets st.W, st.el. What was set down and lit moves with it.
function findPlace(run, st) {
  if (standing(run, st)) return;
  if (st.d) DECOR.remove(st.d, true);
  st.d = null;
  const at = chooseCard(run);
  st.el = at && at[0].el;
  st.W = at ? at[1] : Math.max(SHORT, Math.min(FULL, 2 * Math.floor(innerWidth / 2) - 10));
}
function setPiece(run, st, P) {
  const data = dataFor(st, P);
  if (st.el && !st.d) {
    const el = st.el;
    st.d = run.decorate({
      id: "gate", zone: "centre-top", at: st.flip ? 0.3 : 0.7, w: st.W, h: BH, inset: 4, sink: 2,
      pick: onCardEl(el), data, draw: drawGate,
      grow: (box) => fadeIn(box, 1200),
      leave: (g) => fadeOut(g, 1800),
    });
  } else if (st.d) { Object.assign(st.d.data, data); redraw(st.d); }
  if (st.d) {
    if (st.fixed) { const { el } = st.fixed; st.fixed = null; run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()); }
    return st.d;
  }
  if (st.fixed) { st.fixed.data = data; redraw(st.fixed); return st.fixed; }
  const el = document.createElement("div"), box = (st.fixed = { fixed: true, el, data });
  el.dataset.sfFixed = "";
  el.dataset.sfScene = "gate";
  el.style.cssText = `position:absolute;bottom:0;width:${st.W}px;height:${BH}px`;
  run.stage.insertBefore(el, run.stage.children[1] || null);
  redraw(box);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, easing: "ease-out" });
  run.atEnd(() => (el.isConnected ? run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 1800, fill: "forwards" }).finished : null));
  return box;
}
const leftOnScreen = (W) => Math.round((innerWidth - W) / 2);
function redraw(d) {
  if (!d) return;
  if (!d.fixed) { if (!d.dead) DECOR.redraw(d); return; }
  d.el.style.left = `${leftOnScreen(d.data.W)}px`;
  d.el.style.width = `${d.data.W}px`;
  drawGate(d);
}

// ---- the cast
// data-sf-actor names, written out for the self-test's conformance check
const NAMES = { woman: { name: "woman" }, man: { name: "man" }, elder: { name: "elder" }, child: { name: "child" } };
const SPEED = 22, CYCLE = 900; // px/s, ms a step cycle: a slow walk
const GAP = 2300; // ms between one walker and the next
const HEAD = (kind) => (PH - PEOPLE[kind].h) * 2; // px from the frame's top to the hair
// The umbrella (px of its top left): its shaft in the raised hand in front of
// the body, or, with a pot in the other arm, against the shoulder; low enough
// to go behind the pillars whole.
const umbrellaAt = (kind, how) => [(how === "front" ? holdAt(PEOPLE[kind])[0] : shaftCol(PEOPLE[kind])) * 2 - 16, HEAD(kind) - (isKid(PEOPLE[kind]) ? 10 : 6)];
function holdUmbrella(a, how) {
  const u = a.umbrella;
  if (!u) return;
  u.style.visibility = how === "away" ? "hidden" : "";
  if (how === "away") return;
  const [x, y] = umbrellaAt(a.kind, how);
  u.style.left = `${x}px`;
  u.style.top = `${y}px`;
  if (how === "front") a.el.fl.insertBefore(u, a.el.fr); // behind the hand
  else a.el.fr.after(u); // in front of the shoulder, under the arms
}
function person(X, kind, pot) {
  const { run, S, C, look, P } = X, mouth = [6, HEAD(kind) + 10];
  const a = C.actor(S[kind], NAMES[kind].name, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: umbrellaAt(kind, "front"), strips: { snow: S[`${kind}Snow`] }, sweat: false, mouth });
    X.view.appendChild(el);
  } });
  Object.assign(a, { kind, mouth, held: null, umbrella: a.el.querySelector('[data-look="umbrella"]') });
  a.el.style.opacity = "0";
  holdUmbrella(a, pot ? "shoulder" : "front");
  if (pot) {
    const [x, y] = HELD[kind], kid = kind === "child";
    a.held = wearFrame(a.el, kid ? S.smallPot : S.pot, x * 2, y * 2, "pot", kid ? pot.colour * 3 + P.look : potFrame(pot.colour, pot.turn, P.look));
    a.arms = wearFrame(a.el, S.arms, 2, 2, "arms", KINDS.indexOf(kind) * 2 + (a.umbrella ? 1 : 0));
    a.carry = F.CARRY;
  } else a.carry = a.umbrella ? F.UWALK : null;
  return a;
}
const standF = (a) => (a.held ? F.HOLD : a.umbrella ? F.USTAND : F.STAND);
const bowF = (a) => (a.umbrella ? F.UBOW : F.BOW);
const at = (X, x) => X.x0 + mx(X.flip, X.W, x);
async function walkTo(X, a, x) {
  if (!(await X.C.walk(a, X.leg, at(X, x)))) return false;
  X.C.pose(a, standF(a));
  return true;
}
// Out from behind the pier at the wall's end, whole (nothing of it shows
// there yet), and along the path to x.
function comeIn(X, a, x) {
  X.C.place(a, at(X, SPOT.start(X.W)), X.y, X.dir);
  a.el.style.opacity = "1";
  return walkTo(X, a, x);
}
// On to where nothing of it shows any more: back round the wall's end.
async function goOff(X, a, x) {
  if (!(await walkTo(X, a, x))) return false;
  a.el.style.opacity = "0";
  return true;
}
// In at the gate: past the near pillar to the gateway, through it (a little
// up the picture, further off) and on behind the open far leaf and its pillar.
async function gateIn(X, a) {
  const { C, W } = X, px = X.flip ? W - (a.x - X.x0) : a.x - X.x0, sill = SPOT.sill(W);
  if (px < sill && !(await C.walk(a, X.leg, at(X, sill)))) return false;
  if (px >= sill) C.pose(a, -1, X.dir);
  const x0 = a.x, y0 = a.y;
  a.x += 12 * X.dir;
  a.y -= RISE;
  const ms = (12 / SPEED) * 1000;
  // the umbrella dips by as much, to go under the arch
  if (a.umbrella) C.move(a.umbrella, [{ transform: "translateY(0px)" }, { transform: `translateY(${RISE}px)` }], ms);
  if (!(await C.move(a.el, [C.at(a, x0, y0), C.at(a, a.x, a.y)], ms))) return false;
  if (!(await C.walk(a, null, at(X, SPOT.gate(W))))) return false;
  a.el.style.opacity = "0";
  return true;
}
// The gate's far leaf once more, over the people: a copy of the piece's own,
// in the window they are seen through.
function farLeaf(X) {
  const S = X.S, el = document.createElement("div"), d = X.piece.data, f = (d.look === 2 ? 3 : 0) + d.gate;
  el.dataset.sfFar = "";
  el.style.cssText = `position:absolute;z-index:3;overflow:hidden;width:${LEAF}px;height:${BH - LEAF_TOP}px;left:${X.x0 + mx(X.flip, X.W, X.W - 12 - LEAF, LEAF)}px;top:${X.y + 2 - BH + LEAF_TOP}px`;
  el.innerHTML = frameHtml(S.gate, f, X.flip ? -12 : 12 + LEAF - GW, -LEAF_TOP);
  X.view.appendChild(el);
  return el;
}
// A scroll, a resize or a dialog: everyone stops and fades where they are.
// They are taken off the pass's list, whose own way out is a hop upwards;
// they go with the window they are seen through (toussaint).
function fadeAway(run, C, far) {
  const out = (el, ms) => run.fx(el, [{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }], { duration: ms, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
  return Promise.all([far && out(far, 150), ...C.actors.splice(0).map((a) => {
    if (a.walk.length) C.pose(a, standF(a));
    return out(a.el, 350);
  })]);
}
const after = async (X, ms, fn) => (await X.C.wait(ms)) && fn();
// Everyone in at the gate, the nearest to it first.
const allIn = (X, list) => Promise.all(list.slice().sort((a, b) => X.dir * (b.x - a.x)).map((a, i) => after(X, i * 700, () => gateIn(X, a))));
// They come one after the other, the one who goes furthest first: list [a, x,
// frame, facing] → true once all stand there.
const allCome = (X, list) => Promise.all(list.slice().sort((p, q) => q[1] - p[1]).map(([a, x, f, d], i) => after(X, i * GAP, async () => {
  if (!(await comeIn(X, a, x))) return false;
  if (f != null) X.C.pose(a, f, d);
  return true;
}))).then(() => !X.C.halted && !X.run.dead);
// She kneels in frame f, her umbrella put away (the man beside her holds his
// over her), or stands up again.
function kneel(X, a, f) { holdUmbrella(a, "away"); a.mouth[1] = 22; X.C.pose(a, f, X.dir); }
function standUp(X, a, f) { holdUmbrella(a, "front"); a.mouth[1] = HEAD(a.kind) + 10; X.C.pose(a, f, X.dir); }
// Where the others stand while she kneels at x, by a thing whose right edge
// is right: one on the gate's side, facing her, one behind her; under
// umbrellas the man is the one behind her.
function company(X, x, right, bowed) {
  const kinds = X.P.cast.slice(1), last = X.P.umbrella ? "man" : kinds[1];
  return kinds.map((k) => {
    const a = person(X, k), back = k === last;
    return [a, back ? SPOT.behind(x) : SPOT.ahead(X.W, right), bowed || X.P.umbrella ? bowF(a) : F.STAND, back ? X.dir : -X.dir];
  });
}

// ---- the scenes
// Dawn and morning: along the wall with their pots, in at the gate.
async function walkIn(X) {
  const cast = X.P.cast.map((k, i) => person(X, k, { colour: i, turn: 0 }));
  await Promise.all(cast.map((a, i) => after(X, i * GAP, async () => (await comeIn(X, a, SPOT.sill(X.W))) && gateIn(X, a))));
}
// Afternoon: the woman kneels, sets her pot down and turns it to face the
// path, her hand on it; they stand together a while, then go in. When it
// stands there already they only stand by it.
async function setDown(X) {
  const { P, C, st, S, piece } = X, d = X.dir, W = X.W, slot = potSlots(W) - 1, px0 = potX(W, slot), kneelAt = px0 - 2;
  const carry = !st.set;
  const others = company(X, kneelAt, px0 + POTW, false), woman = person(X, "woman", carry ? { colour: 4, turn: 2 } : null);
  woman.el.style.zIndex = "1";
  if (!(await allCome(X, [...others, [woman, kneelAt, null, d]]))) return;
  if (carry) {
    if (!(await C.wait(500))) return;
    // down to the ground in her hands: the place the piece draws it at
    const pot = woman.held;
    Object.assign(pot.style, { left: "22px", top: `${woman.h - S.pot.h}px`, transform: "translateY(-8px)" });
    woman.arms.remove();
    kneel(X, woman, F.SET);
    if (!(await C.wait(400)) || !(await C.move(pot, [{ transform: "translateY(-8px)" }, { transform: "translateY(0px)" }], 700, "ease-in-out"))) return;
    pot.remove();
    woman.held = null;
    woman.carry = woman.umbrella ? F.UWALK : null;
    st.set = true;
    const set = (turn) => { piece.data.pots = [...piece.data.pots.slice(0, slot), { colour: 4, turn }]; redraw(piece); };
    set(2);
    if (!(await C.wait(900))) return;
    C.pose(woman, F.ROUND, d);
    set(1);
    if (!(await C.wait(1000))) return;
    set(0);
    if (!(await C.wait(900))) return;
    C.pose(woman, F.SET, d);
    if (!(await C.wait(500))) return;
    standUp(X, woman, standF(woman));
    if (!(await C.wait(700))) return;
  }
  // together, heads bowed
  C.pose(woman, bowF(woman), d);
  for (const [a] of others) C.pose(a, bowF(a));
  if (!(await C.wait(4500))) return;
  await allIn(X, [woman, ...others.map(([a]) => a)]);
}
// Dusk: she kneels by the pots, lights the candle and shelters it.
async function lightOne(X) {
  const { P, C, st, piece } = X, d = X.dir, W = X.W;
  const n = piece.data.candles, full = n >= candleSlots(W), left = candleX(W, full ? 0 : n), x = left - 4;
  const others = company(X, x, left + CANDLEW, true), woman = person(X, "woman");
  woman.el.style.zIndex = "1";
  if (!(await allCome(X, [...others, [woman, x, null, d]]))) return;
  if (full) {
    // every place has its light: they only stand together
    C.pose(woman, bowF(woman), d);
    if (!(await C.wait(5000))) return;
  } else {
    kneel(X, woman, F.UNLIT);
    if (!(await C.wait(1500))) return;
    C.pose(woman, P.both ? F.BOTH : F.FLAME, d);
    woman.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.glow, (CX + 3.5) * 2, woman.h - 12, { attrs: "data-light" }));
    const light = woman.el.fl.firstChild;
    C.run.fx(light, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, easing: "ease-in" });
    if (!(await C.wait(P.both ? 7000 : 5500))) return;
    // the candle stays where it was lit, and she stands up from her knees,
    // clear of it and of whoever is behind her
    st.lit = piece.data.candles = n + 1;
    redraw(piece);
    light.remove();
    C.place(woman, at(X, Math.max(x - 6, Math.min(x, SPOT.behind(x) + 16))), X.y);
    standUp(X, woman, standF(woman));
    if (!(await C.wait(700))) return;
    C.pose(woman, bowF(woman), d);
    if (!(await C.wait(3000))) return;
  }
  await allIn(X, [woman, ...others.map(([a]) => a)]);
}
// Evening: two come and stand together by the flowers and the lights, then
// walk slowly back along the path, the one nearer the wall's end ahead.
async function standBy(X) {
  const { P, C } = X, d = X.dir, W = X.W, near = SPOT.near(W);
  const [man, elder] = P.cast.map((k) => person(X, k));
  if (!(await allCome(X, [[man, near, bowF(man), -d], [elder, near - (P.umbrella ? 36 : 24), bowF(elder), -d]]))) return;
  if (!(await C.wait(7000))) return;
  await Promise.all([elder, man].map((a, i) => after(X, i * 500, () => goOff(X, a, SPOT.start(W)))));
}
const SCENES = { early: walkIn, walk: walkIn, set: setDown, light: lightOne, evening: standBy };

// ---- one sequence
async function toussaint(run, ctx) {
  const st = stateOf(run), S = sprites();
  if (!(await run.settle(1500))) return;
  // after a scroll: until the decorations are measured anew
  for (let i = 0; i < 12 && DECOR.on && DECOR.state !== "shown"; i++) if (!(await run.sleep(60))) return;
  findPlace(run, st);
  const P = plan(ctx, innerWidth, st.W), W = st.W;
  const was = st.d || st.fixed;
  let piece = setPiece(run, st, P);
  if (!piece.fixed && !standing(run, st)) {
    // no place for it on that card after all: at the bottom of the screen
    if (piece.dead) return void (await run.sleep(500));
    DECOR.remove(piece, true);
    st.d = st.el = null;
    piece = setPiece(run, st, P);
  }
  if (P.scene === "small") {
    // only the flowers and the lights, for as long as they can be seen
    for (let i = 0; i < 12; i++) if (!(await run.sleep(1000)) || (!piece.fixed && run.calm() && !standing(run, st))) return;
    return;
  }
  const card = piece.fixed ? null : standing(run, st);
  const x0 = card ? firstBox(piece).x : leftOnScreen(W), y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const leg = card ? { c: card, x0, x1: x0 + W, y } : null;
  // The people are seen between the pier and the far pillar only: a still
  // window over the whole screen, cut at those two lines.
  const view = document.createElement("div"), [e0, e1] = EDGES(W).map((x) => x0 + mx(st.flip, W, x)).sort((a, b) => a - b);
  view.dataset.sfView = "";
  view.style.cssText = `position:absolute;inset:0;clip-path:polygon(${e0}px -99px,${e1}px -99px,${e1}px 9999px,${e0}px 9999px)`;
  run.stage.appendChild(view);
  // no hurry, no slip, no shades, no glow of their own
  const look = { ...LOOKS.of(ctx), hurry: false, slip: false, glow: false, sweat: false };
  let far = null, gone = null;
  await castPass(run, { legs: leg && [leg], speed: SPEED, cycle: CYCLE, halt: (C) => { gone = fadeAway(run, C, far); } }, async (C) => {
    const X = { run, C, S, P, st, look, W, x0, y, leg, view, piece, flip: st.flip, dir: st.flip ? -1 : 1 };
    if (!card) turnWith(C, piece, view);
    if (piece !== was && !(await C.wait(1000))) return; // the wall stands there before anyone comes
    far = farLeaf(X);
    await SCENES[P.scene](X);
  });
  await gone;
  view.remove();
  await run.sleep(1500);
}
// At the bottom of the screen, a phone turned round: the people move with the
// wall to the new bottom edge.
async function turnWith(C, piece, view) {
  const w = innerWidth, h = innerHeight, W = piece.data.W;
  while (!C.done && (await C.wait(300))) {
    view.style.transform = innerWidth === w && innerHeight === h ? "" : `translate(${leftOnScreen(W) - Math.round((w - W) / 2)}px,${innerHeight - h}px)`;
    piece.el.style.left = `${leftOnScreen(W)}px`;
  }
}

defineSeason({
  id: "toussaint-fr",
  name: "La Toussaint",
  since: "0.3.4",
  aka: ["Jour des Morts", "Fête des morts"],
  cultures: ["france"],
  date: DATE.fixed(11, 1, 11, 2),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: toussaint,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "morning" },
    actor: { name: "the woman with a pot", select: '[data-sf-actor="woman"]' },
    decor: { name: "the wall and gate", id: "gate", min: 1 },
  },
  internals: {
    plan, sceneOf, chooseCard, ART, F, SHEETS, PEOPLE, HELD, KINDS, holdAt, shaftCol, umbrellaAt, potFrame, potX, candleX, potSlots, candleSlots, FULL, MIN_FULL, SHORT, GW, PIERW, POTW, CANDLEW, CX, SPOT, EDGES, OFF, RISE, BH, HEAD,
  },
});
} // end of the show's own code
}
