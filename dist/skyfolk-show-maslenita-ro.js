// Skyfolk 0.3.1, show file "maslenita-ro": built from src/seasons/maslenita-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "maslenita-ro";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, boxesOf, breath, byTop, cardLeg, cast, castPass, defineSeason, edgeLeg, evening, firstBox, flyby, frameHtml, glowHtml, grid, groupPass, hl, keepChoice, lazyArt, legDir, legOnCard, line, onLeg, orthodoxEaster, out, pickCard, puff, px, rise, route, routeVia, rule, shadesOn, shown, snowTop, stamp, stretchLeg, sweat } = K;
{ // the show's own code
// maslenita-ro: Maslenița (Cheese Week and Forgiveness Sunday of the Lipovan Russians of Dobrogea, Orthodox Easter −49): all week a household by the lagoon fries blini and the stack on the card grows by one a day while neighbours visit and dance (lead-up Mon–Sat: the cook's toss, two dancers singing, the elder taking one, the chain hand in hand and the Thursday arrow, a lad brought a pancake on his plate, the sister-in-law's gathering), a fishing boat on the water or pushed over the ice; on Sunday young and old meet on a card and bow to ask each other's forgiveness, then everyone dances the haravod; on Monday the pan hangs by the door and the plate is swept clean
//
// A small story over eight days (the family and street custom only: no
// clergy, no church, no effigy and no bonfire, which the Lipovan sources do
// not describe):
//   lead 0 (Mon)   the meeting: a reed-thatched white house with blue shutters
//                  on a card, a plate of blini on another (one pancake); the
//                  cook walks to it and tosses one; a black lotca rows past
//                  along the bottom of the screen.
//   lead 1 (Tue)   fun: two dancers with kerchiefs sing across the cards
//                  (notes rise), then the cook tosses one (two pancakes).
//   lead 2 (Wed)   the delicious day: three tosses, each higher, the last onto
//                  the stack with a puff; the elder takes one and pats his belly.
//   lead 3 (Thu)   the Wide Maslenița: the chain, hand in hand along the card
//                  tops, stops and raises its arms and kerchiefs, singing; the
//                  arrow with a ribbon crosses the sky (no one holds a bow).
//   lead 4 (Fri)   the mother-in-law's evening: the cook waits by the plate, a
//                  lad comes with his plate, bows, and she tosses one onto it.
//   lead 5 (Sat)   the sister-in-law's gathering: three dancers stop at the
//                  plate and wave their kerchiefs; the cook's high toss;
//                  pelicans by day.
//   day    (Sun)   the last blini (a high toss onto the full, buttered stack);
//                  forgiveness: a young figure and an older one meet on a card,
//                  bow in turn, step together and clasp hands in a soft glow,
//                  then walk off side by side (young with old first); the
//                  haravod, a linked chain that bows once to everyone.
//   after  (Mon)   quiet, Lent begins: the pan hangs by the door, the cook
//                  sweeps the empty plate clean (or the elder strolls alone);
//                  the lotca goes back to work.
// Weather: the cold is the punchline (steam from the stacks, breath, the lotca
// pushed on runners over the frozen lagoon, a slip with the pancake jumping
// out of the pan); heat runs the butter and the cook fans herself; rain and
// snow cover the plate with a cloth she lifts to toss low, and rain keeps the
// pelicans away (as snow, fog and night do); a storm stops the tossing and
// empties the sky; wind blows the pancake downwind and sets the
// sail; fog lights the windows; the exceptional weather keeps it calm (one
// walker at a time; the meeting still happens). Night lights the windows.

// ---- art
const MA_PAL = {
  ...PAL,
  p: "#e2a94a", // pancake gold
  P: "#b3702c", // pancake edge, browned
  m: "#fff0a8", // butter, window light
  T: "#cdaa55", t: "#9a7836", // reed thatch and its shadow
  G: "#bdbdb6", // the elder's beard
  f: "#e86aa0", // flowers on dresses
  c: "#2c2622", // tarred hull
  i: "#d6ebf5", // ice
  X: PAL.r, Y: PAL.n, // a dancer's skirt and headscarf (per colouring)
};
const STEAM = "#f4f1ea";
// The dancers' colourings: skirt X and headscarf Y.
const DANCER_PAL = { Red: { ...MA_PAL, X: PAL.r, Y: PAL.n }, Blue: { ...MA_PAL, X: PAL.u, Y: PAL.y }, Green: { ...MA_PAL, X: PAL.e, Y: PAL.r } };
const COLOURINGS = Object.keys(DANCER_PAL);

// Building frames on a grid of characters (grid, out, px, hl: the core's).
const pts = (g, list, ch) => list.forEach(([x, y]) => px(g, x, y, ch));

// The four villagers, 16 × 20, in profile facing right. A layer that bends
// (head, torso, arms, belt and what the hands hold) over a layer that stays
// (skirt or trousers and feet); a bow turns the upper layer about the waist.
const FW = 16, FH = 20;
const TOP = { cook: "w", dancer: "w", elder: "d", lad: "u" };
const woman = (kind) => kind === "cook" || kind === "dancer";
function head(g, kind, o) {
  const P = (x, y, ch) => px(g, x, y, ch);
  if (woman(kind)) {
    const K = kind === "cook" ? "n" : "Y";
    hl(g, 6, 8, 0, K); hl(g, 5, 9, 1, K);
    for (let y = 2; y <= 4; y++) { P(5, y, K); hl(g, 6, 9, y, "s"); }
    hl(g, 5, 8, 5, K); // tied under the chin
    if (kind === "cook") { P(6, 1, "f"); P(8, 1, "f"); P(5, 3, "f"); } else { P(7, 1, "f"); P(5, 4, "f"); }
  } else {
    const hair = o.capOff ? "G" : "a";
    if (o.capOff) hl(g, 6, 9, 1, "G"); else { hl(g, 6, 9, 0, "a"); hl(g, 5, 10, 1, "a"); }
    for (let y = 2; y <= 4; y++) { P(5, y, hair); hl(g, 6, 9, y, "s"); }
    hl(g, 7, 8, 5, "s");
  }
  P(8, 3, "k"); P(10, 3, "s");
}
// Arms by mode; C the sleeve colour.
function arms(g, mode, C, o = {}) {
  const S = (list) => pts(g, list, C), H = (x, y) => px(g, x, y, "s"), K = (list) => pts(g, list, "k");
  const back = () => { S([[4, 7], [4, 8], [4, 9]]); H(4, 10); };
  switch (mode) {
    case "pan": back(); S([[10, 7], [10, 8], [10, 9]]); H(10, 10); K([[11, 10], [12, 9], [15, 9], [12, 10], [13, 10], [14, 10], [15, 10]]); pts(g, [[13, 9], [14, 9]], "p"); break;
    case "slipPan": S([[4, 7], [3, 7]]); H(2, 7); S([[10, 7], [11, 6]]); H(12, 5); K([[13, 4], [14, 4], [15, 4], [13, 3], [15, 3]]); px(g, 14, 3, "p"); break;
    case "panUp": back(); S([[10, 7], [11, 6]]); H(12, 6); K([[13, 6], [14, 5], [15, 4], [15, 5], [14, 6]]); break;
    case "panHigh": back(); S([[10, 6], [11, 5], [11, 4]]); H(11, 3); K([[11, 2], [12, 1], [13, 1], [14, 1], [15, 1], [12, 0], [15, 0]]); break;
    case "fan": back(); K([[3, 11], [1, 12], [2, 12], [3, 12]]); S([[10, 7], [11, 6]]); H(11, 5); pts(g, [[12, 4], [13, 4], [12, 5], [13, 5]], "n"); break;
    case "out": S([[4, 7], [3, 7]]); H(2, 7); S([[10, 7], [11, 7]]); H(12, 7); break;
    case "reach": back(); S([[10, 7], [11, 7]]); H(12, 7); break;
    case "behind": S([[4, 7], [4, 8], [3, 9]]); H(3, 10); break;
    case "down": back(); S([[10, 7], [10, 8], [10, 9]]); H(10, 10); break;
    case "cap": back(); S([[10, 7], [10, 8], [10, 9]]); H(10, 10); pts(g, [[9, 11], [10, 11], [11, 11]], "a"); break;
    case "pat": S([[4, 7], [4, 8], [3, 9]]); H(3, 10); S([[10, 7], [10, 8]]); H(9, 9); break;
    case "raise": back(); S([[10, 6], [11, 5], [11, 4]]); H(11, 3); if (o.kerchief) pts(g, [[12, 1], [13, 1], [12, 2]], "n"); break;
    case "swingF": S([[4, 7], [4, 8]]); H(3, 9); S([[10, 7], [10, 8]]); H(11, 9); break;
    case "swingB": S([[4, 7], [4, 8]]); H(4, 9); S([[10, 7], [10, 8]]); H(10, 9); break;
    case "kerF": S([[4, 7], [4, 8]]); H(3, 9); S([[10, 7], [11, 8]]); H(12, 8); pts(g, [[13, 8], [13, 9], [14, 9]], "n"); break;
    case "kerB": S([[4, 7], [4, 8]]); H(4, 9); S([[10, 7], [10, 8]]); H(10, 9); pts(g, [[11, 10], [11, 11]], "n"); break;
    case "plate": back(); S([[10, 7], [10, 8], [10, 9]]); H(11, 10); hl(g, 11, 15, 9, "n");
      [[12, 8], [11, 7], [12, 6]].forEach(([x, y]) => { px(g, x, y, "P"); hl(g, x + 1, x + 2, y, "p"); px(g, x + 3, y, "P"); }); break;
    case "broom": {
      back(); S([[10, 7], [10, 8]]); H(10, 9);
      pts(g, [[11, 10], [11, 11], [12, 12], [12, 13], [13, 14], [13, 15]], "b");
      const bx = o.bx || 0;
      hl(g, 12 + bx, 14 + bx, 16, "T"); for (let y = 17; y <= 19; y++) { hl(g, 12 + bx, 15 + bx, y, "T"); px(g, 13 + bx + (y % 2), y, "t"); }
      break;
    }
    default: back();
  }
}
// The bending layer: head, torso (and the elder's beard), arms, the woven belt
// with its tassel at the hip.
function upper(kind, o) {
  const g = grid(FW, FH), C = TOP[kind];
  head(g, kind, o);
  for (let y = 6; y <= 10; y++) hl(g, 5, 9, y, C);
  if (kind === "elder") { hl(g, 7, 10, 4, "G"); hl(g, 6, 10, 5, "G"); hl(g, 7, 10, 6, "G"); hl(g, 8, 10, 7, "G"); }
  arms(g, o.arms, C, o);
  ["y", "e", "r", "y", "e"].forEach((c, i) => px(g, 5 + i, 11, c));
  px(g, 4, 12, "r"); px(g, 4, 13, "y");
  return g;
}
// The layer that stays: a long skirt with flowers (women), or the shirt to
// mid thigh, trousers and boots (men); legs: a | b (the walk) | tuck (a
// jump) | splay (a slip); hem: the skirt's swing.
const SKIRT_W = [[5, 9], [4, 10], [4, 10], [4, 10], [3, 11], [3, 11], [3, 11]];
const FLOWER_PX = [[6, 13, "f"], [9, 14, "y"], [5, 16, "f"], [8, 16, "y"], [10, 17, "f"], [4, 18, "y"]];
function lower(kind, legs, hem = 0) {
  const g = grid(FW, FH), P = (x, y, ch) => px(g, x, y, ch);
  if (woman(kind)) {
    const X = kind === "cook" ? "r" : "X";
    SKIRT_W.forEach(([a, b], i) => { const y = 12 + i, s = y >= 16 ? hem : 0; hl(g, a + s, b + s, y, X); });
    FLOWER_PX.forEach(([x, y, c]) => P(x + (y >= 16 ? hem : 0), y, c));
    const feet = { a: [4, 5, 9, 10], b: [5, 6, 8, 9], tuck: [], splay: [2, 3, 11, 12] }[legs] || [5, 6, 8, 9];
    feet.forEach((x) => P(x, 19, "k"));
    return g;
  }
  const C = TOP[kind], tr = kind === "lad" ? "a" : "k", boot = kind === "lad" ? "k" : "b";
  hl(g, 5, 9, 12, C); hl(g, 5, 9, 13, C); hl(g, 5, 9, 14, tr);
  const L = (y, a, b, ch) => hl(g, a, b, y, ch);
  ({
    a: () => { L(15, 5, 6, tr); L(15, 8, 9, tr); [16, 17].forEach((y) => { L(y, 4, 5, tr); L(y, 9, 10, tr); }); L(18, 4, 5, boot); L(18, 9, 10, boot); L(19, 3, 5, boot); L(19, 9, 11, boot); },
    b: () => { [15, 16, 17].forEach((y) => { L(y, 5, 6, tr); L(y, 8, 9, tr); }); L(18, 5, 6, boot); L(18, 8, 9, boot); L(19, 5, 7, boot); L(19, 8, 10, boot); },
    tuck: () => { L(15, 5, 6, tr); L(15, 8, 9, tr); L(16, 4, 6, boot); L(16, 8, 10, boot); },
    splay: () => { L(15, 4, 5, tr); L(15, 9, 10, tr); L(16, 3, 4, tr); L(16, 10, 11, tr); L(17, 2, 3, tr); L(17, 11, 12, tr); L(18, 1, 3, boot); L(18, 11, 13, boot); L(19, 1, 3, boot); L(19, 11, 13, boot); },
  }[legs] || (() => {}))();
  return g;
}
// The upper layer over the lower, turned by deg about the waist (a bow).
function figure(kind, o) {
  const U = upper(kind, o), g = lower(kind, o.legs || "b", o.hem || 0), deg = o.bend || 0;
  const t = (deg * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t), X0 = 6, Y0 = 11.5;
  for (let Y = 0; Y < FH; Y++) for (let X = 0; X < FW; X++) {
    const u1 = X - X0, v1 = Y0 - Y, sx = Math.round(X0 + u1 * c - v1 * s), sy = Math.round(Y0 - (u1 * s + v1 * c));
    if (deg && (Y > 12 || sy > 11)) continue; // a bow turns only what is above the belt
    const ch = U[sy] && U[sy][sx];
    if (ch && ch !== ".") g[Y][X] = ch;
  }
  return out(g);
}
const fig = (kind) => (list) => list.map((o) => figure(kind, o));
// The cook: 0–3 walk holding the pan level, 4 jump, 5 slip (pan up), 6 toss
// low (pan tipped up), 7 toss high (pan above the head), 8 fan (hot: the
// kerchief at her face, the pan hanging from the other hand), 9 half bow,
// 10 bow, 11 a hand held out (the clasp).
const COOK = fig("cook")([
  { arms: "pan", legs: "a" }, { arms: "pan", legs: "b", hem: 1 }, { arms: "pan", legs: "a" }, { arms: "pan", legs: "b", hem: -1 },
  { arms: "pan", legs: "tuck" }, { arms: "slipPan", legs: "splay" }, { arms: "panUp" }, { arms: "panHigh" }, { arms: "fan" },
  { arms: "down", bend: 20 }, { arms: "down", bend: 40 }, { arms: "reach" },
]);
// The cook on the quiet Monday, a reed broom instead of the pan: 0–3 walk,
// 4 jump, 5 slip, 6–7 the sweep (the broom forward, back).
const BROOM = fig("cook")([
  { arms: "broom", legs: "a" }, { arms: "broom", legs: "b", hem: 1 }, { arms: "broom", legs: "a", bx: -1 }, { arms: "broom", legs: "b", hem: -1 },
  { arms: "broom", legs: "tuck" }, { arms: "out", legs: "splay" }, { arms: "broom", bx: 1 }, { arms: "broom", bx: -2 },
]);
// The elder: 0–3 walk with his hands behind his back, 4 jump, 5 slip, 6 half
// bow, 7 bow from the waist (cap in hand), 8 pat (a hand on his belly), 9 an
// arm raised (the chain), 10 a hand held out (the clasp).
const ELDER = fig("elder")([
  { arms: "behind", legs: "a" }, { arms: "behind", legs: "b" }, { arms: "behind", legs: "a" }, { arms: "behind", legs: "b" },
  { arms: "behind", legs: "tuck" }, { arms: "out", legs: "splay" }, { arms: "down", bend: 20 }, { arms: "cap", capOff: true, bend: 40 }, { arms: "pat" }, { arms: "raise" }, { arms: "reach" },
]);
// The lad: 0–3 walk, 4 jump, 5 slip, 6 half bow, 7 bow, 8 an arm raised, 9 a
// hand held out.
const LAD = fig("lad")([
  { arms: "swingF", legs: "a" }, { arms: "swingB", legs: "b" }, { arms: "swingB", legs: "a" }, { arms: "swingF", legs: "b" },
  { arms: "out", legs: "tuck" }, { arms: "out", legs: "splay" }, { arms: "down", bend: 20 }, { arms: "down", bend: 40 }, { arms: "raise" }, { arms: "reach" },
]);
// The lad carrying a plate of three blini (Friday): 0–3 walk, 4 jump, 5 slip, 6 half bow.
const LAD_PLATE = fig("lad")([
  { arms: "plate", legs: "a" }, { arms: "plate", legs: "b" }, { arms: "plate", legs: "a" }, { arms: "plate", legs: "b" },
  { arms: "plate", legs: "tuck" }, { arms: "plate", legs: "splay" }, { arms: "plate", bend: 20 },
]);
// A dancer: 0–3 the dance walk (the kerchief swinging forward and back), 4
// jump, 5 slip, 6 the kerchief raised and waving, 7 bow, 8 half bow, 9 a hand
// held out.
const DANCER = fig("dancer")([
  { arms: "kerF", legs: "a" }, { arms: "kerB", legs: "b", hem: 1 }, { arms: "kerF", legs: "a" }, { arms: "kerB", legs: "b", hem: -1 },
  { arms: "raise", kerchief: true, legs: "tuck" }, { arms: "out", legs: "splay" }, { arms: "raise", kerchief: true }, { arms: "down", bend: 40 }, { arms: "down", bend: 20 }, { arms: "reach" },
]);

// Dark glasses where the eye is (upright frames only).
const shadeStrip = (frames) => shadesOn(frames, (f) => (f[3][8] === "k" ? [3, 7, 9] : null));
const snowStrip = (frames) => snowTop(frames, { maxRow: 2, thick: 2, rel: true, skip: "kn" });

// The plate of blini, 11 × 12: 0 the empty plate; 1–7 a stack of 1–7
// pancakes; 8 the full stack with a pat of butter; 9 the butter run down one
// side (hot); 10 the stack under a cloth (rain); 11 the empty plate with two
// crumbs; 12 the cloth with snow on it; 13–19 a pat on 1–7 (warm); 20–26 the
// butter run on 1–7 (hot).
function blini(n, o = {}) {
  const g = grid(11, 12);
  hl(g, 0, 10, 10, "n"); hl(g, 1, 9, 11, "g");
  if (o.cloth) {
    hl(g, 3, 7, 3, o.snow ? "n" : "w"); hl(g, 2, 8, 4, "w"); for (let y = 5; y <= 8; y++) hl(g, 1, 9, y, "w"); hl(g, 0, 10, 9, "r");
    if (o.snow) { px(g, 2, 4, "n"); px(g, 8, 4, "n"); hl(g, 3, 7, 4, "i"); }
    return out(g);
  }
  if (o.crumbs) { px(g, 3, 9, "P"); px(g, 7, 9, "P"); return out(g); }
  for (let k = 0; k < n; k++) {
    const y = 9 - k, x0 = [1, 0, 1, 2][k % 4];
    px(g, x0, y, "P"); hl(g, x0 + 1, x0 + 7, y, "p"); px(g, x0 + 8, y, "P");
  }
  const top = 10 - n;
  if (o.butter && n) hl(g, 4, 6, top - 1, "m");
  if (o.run && n) { hl(g, 4, 6, top - 1, "m"); for (let y = top; y <= Math.min(9, top + 3); y++) px(g, [9, 8, 9, 10][(9 - y) % 4], y, "m"); }
  return out(g);
}
const STACK = [
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((n) => blini(n)), blini(7, { butter: true }), blini(7, { run: true }),
  blini(0, { cloth: true }), blini(0, { crumbs: true }), blini(0, { cloth: true, snow: true }),
  ...[1, 2, 3, 4, 5, 6, 7].map((n) => blini(n, { butter: true })), ...[1, 2, 3, 4, 5, 6, 7].map((n) => blini(n, { run: true })),
];
// How many pancakes a stack frame shows.
const pancakesIn = (f) => (f >= 1 && f <= 7 ? f : f === 8 || f === 9 ? 7 : f >= 13 && f <= 19 ? f - 12 : f >= 20 && f <= 26 ? f - 19 : 0);
// The frame with one pancake fewer (the elder took one).
const oneLess = (f) => (f >= 1 && f <= 7 ? f - 1 : f === 8 || f === 9 ? 6 : f >= 14 && f <= 19 ? f - 1 : f >= 21 && f <= 26 ? f - 1 : f === 13 || f === 20 ? 0 : f);

// The tossed pancake, 7 × 5: a flip in four frames (flat, tilted, edge-on, tilted back).
const BLIN = [
  [".......", ".ppppp.", "ppppppp", ".PPPPP.", "......."],
  ["....pp.", "..pppP.", ".pppP..", "pPP....", "......."],
  [".......", ".......", "PPPPPPP", ".......", "......."],
  [".pp....", ".Pppp..", "..Pppp.", "....PPp", "......."],
];

// The house, 26 × 18, seen from the front: a steep reed roof with a fretted
// crest and a small sawn finial at each gable end, a short white chimney,
// white walls, two windows with blue frames and light blue shutters, a blue
// door, a blue line along the foot of the wall. No red. 0 day, 1 lit windows,
// 2 the pan hung by the door, 3 lit with the pan.
function house(lit, pan) {
  const g = grid(26, 18), P = (x, y, ch) => px(g, x, y, ch);
  const roof = [[6, 19], [5, 20], [4, 21], [3, 22], [2, 23], [1, 24], [0, 25], [0, 25]];
  roof.forEach(([a, b], i) => { const y = i + 1; hl(g, a, b, y, y === 8 ? "t" : "T"); if (y >= 2 && y <= 7) for (let x = a + 1; x < b; x++) if ((x + y) % 3 === 0) P(x, y, "t"); });
  for (let x = 6; x <= 19; x += 2) P(x, 0, "a");
  P(5, 0, "a"); P(5, 1, "a"); P(20, 0, "a"); P(20, 1, "a");
  for (let y = 0; y <= 3; y++) { P(16, y, "n"); P(17, y, "n"); }
  P(16, 0, "g"); P(17, 0, "g");
  for (let y = 9; y <= 16; y++) hl(g, 2, 23, y, "n");
  for (const wx of [4, 18]) {
    for (let y = 10; y <= 13; y++) hl(g, wx, wx + 3, y, "u");
    for (let y = 11; y <= 12; y++) hl(g, wx + 1, wx + 2, y, lit ? "m" : "g");
    for (let y = 10; y <= 13; y++) { P(wx - 1, y, "v"); P(wx + 4, y, "v"); }
  }
  for (let y = 11; y <= 16; y++) hl(g, 12, 13, y, "u");
  hl(g, 2, 23, 17, "u");
  if (pan) { P(10, 11, "k"); hl(g, 9, 11, 12, "k"); hl(g, 9, 11, 13, "k"); }
  return out(g);
}
const HOUSE = [house(false, false), house(true, false), house(false, true), house(true, true)];

// A note rising from the singers, 5 × 7.
const NOTE = ["..nn.", "..n.n", "..n..", "..n..", ".nn..", "nnn..", ".n..."];

// The lotca, 38 × 16: a long, low, black tarred boat with a raised pointed
// bow and stern and one fisherman in a cap and a blue shirt. 0–1 rowing (the
// oars forward, back), on water; 2–3 a plain tan sail on a short mast; 4–5 on
// the ice, on runners, the fisherman walking behind pushing. The bottom two
// rows are the surface: a ripple that shifts a pixel, or ice with a crack.
function lotca(f) {
  const g = grid(38, 16), P = (x, y, ch) => px(g, x, y, ch);
  const ice = f >= 4;
  P(6, 9, "c"); P(37, 9, "c"); hl(g, 6, 7, 10, "c"); hl(g, 35, 37, 10, "c"); hl(g, 7, 36, 11, "c"); hl(g, 8, 35, 12, "c"); hl(g, 10, 33, 13, "c");
  const man = (x, y) => { hl(g, x + 1, x + 3, y, "a"); hl(g, x, x + 4, y + 1, "a"); hl(g, x + 1, x + 3, y + 2, "s"); P(x + 3, y + 2, "k"); hl(g, x + 1, x + 3, y + 3, "s"); for (let k = 4; k <= 7; k++) hl(g, x, x + 4, y + k, "u"); };
  if (!ice) {
    man(19, 3);
    if (f === 0) { P(23, 8, "s"); [[24, 8], [25, 9], [26, 10], [27, 11], [28, 12], [29, 13]].forEach(([x, y]) => P(x, y, "b")); }
    else if (f === 1) { P(18, 8, "s"); [[17, 9], [16, 10], [15, 11], [14, 12], [13, 13]].forEach(([x, y]) => P(x, y, "b")); }
    else {
      for (let y = 0; y <= 10; y++) P(27, y, "b");
      for (let y = 1; y <= 8; y++) hl(g, 28, f === 2 ? 34 : 33, y, "l");
      if (f === 3) for (let y = 3; y <= 6; y++) P(34, y, "l");
      P(18, 9, "s"); hl(g, 15, 17, 10, "b");
    }
    for (let x = 0; x < 38; x++) { P(x, 14, (x + f) % 4 === 0 ? "g" : "v"); P(x, 15, (x + f) % 2 ? "g" : "v"); }
  } else {
    man(0, 3); P(5, 8, "s"); P(5, 7, "s");
    const st = f === 4 ? [[0, 1], [3, 4]] : [[1, 2], [2, 3]];
    for (let y = 11; y <= 12; y++) st.forEach(([a, b]) => hl(g, a, b, y, "k"));
    st.forEach(([a, b]) => hl(g, a, b, 13, "b"));
    hl(g, 9, 13, 13, "k"); hl(g, 29, 33, 13, "k");
    hl(g, 0, 37, 14, "i"); hl(g, 0, 37, 15, "i"); P(14, 14, "g"); P(15, 15, "g"); P(24, 15, "g");
  }
  return out(g);
}
const LOTCA = [0, 1, 2, 3, 4, 5].map(lotca);

// Three white pelicans in a slanted line, 44 × 14, wings up and down: long
// yellow bills with a pouch, black wing tips.
const PELICAN = [
  ["..kk........", "...nn.......", "....nn......", "nnnnnnnnnk..", ".nnnnnnnnyyy", "......nnyyy.", "............", "............"],
  ["............", "............", "............", "nnnnnnnnnk..", ".nnnnnnnnyyy", "....nn.nnyy.", "...nn.......", "..kk........"],
];
const PELICANS = PELICAN.map((p) => { let g = blank(44, 14); for (const [x, y] of [[0, 6], [16, 3], [32, 0]]) g = stamp(g, p, x, y); return g; });

// The Thursday arrow, 14 × 5: a thin brown shaft, a yellow head, a short red
// ribbon at the tail in two positions.
const STRELA = [0, 1].map((f) => {
  const g = grid(14, 5);
  hl(g, 3, 10, 2, "b"); hl(g, 11, 13, 2, "y"); px(g, 11, 1, "y"); px(g, 11, 3, "y");
  pts(g, f ? [[0, 3], [1, 3], [2, 2]] : [[0, 1], [1, 1], [2, 2]], "r");
  return out(g);
});

const ART = {
  cook: { frames: COOK, pal: MA_PAL }, cookSnow: { frames: snowStrip(COOK), ring: false, pal: MA_PAL }, cookShades: { frames: shadeStrip(COOK), ring: false, pal: MA_PAL },
  broom: { frames: BROOM, pal: MA_PAL }, broomSnow: { frames: snowStrip(BROOM), ring: false, pal: MA_PAL }, broomShades: { frames: shadeStrip(BROOM), ring: false, pal: MA_PAL },
  elder: { frames: ELDER, pal: MA_PAL }, elderSnow: { frames: snowStrip(ELDER), ring: false, pal: MA_PAL }, elderShades: { frames: shadeStrip(ELDER), ring: false, pal: MA_PAL },
  lad: { frames: LAD, pal: MA_PAL }, ladSnow: { frames: snowStrip(LAD), ring: false, pal: MA_PAL }, ladShades: { frames: shadeStrip(LAD), ring: false, pal: MA_PAL },
  ladPlate: { frames: LAD_PLATE, pal: MA_PAL }, ladPlateSnow: { frames: snowStrip(LAD_PLATE), ring: false, pal: MA_PAL }, ladPlateShades: { frames: shadeStrip(LAD_PLATE), ring: false, pal: MA_PAL },
  ...Object.fromEntries(COLOURINGS.map((k) => [`dancer${k}`, { frames: DANCER, pal: DANCER_PAL[k] }])),
  dancerSnow: { frames: snowStrip(DANCER), ring: false, pal: MA_PAL }, dancerShades: { frames: shadeStrip(DANCER), ring: false, pal: MA_PAL },
  blini: { frames: STACK, pal: MA_PAL },
  blin: { frames: BLIN, pal: MA_PAL },
  house: { frames: HOUSE, pal: MA_PAL },
  note: { frames: [NOTE], pal: MA_PAL },
  lotca: { frames: LOTCA, pal: MA_PAL },
  pelicans: { frames: PELICANS, pal: MA_PAL },
  strela: { frames: STRELA, pal: MA_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The named days of Cheese Week, Monday to Saturday.
const DAYS = ["meeting", "fun", "delicious", "wide", "visit", "gathering"];
const beatFor = (part, dayIndex) => (part === "lead" ? DAYS[Math.max(0, Math.min(5, dayIndex | 0))] : part === "day" ? "forgiveness" : "quiet");
// The plate's frame: the stack grows by one each day of the week, full and
// buttered on Sunday, empty after; covered in rain and snow; butter on it in
// the warmth (from Wednesday) and run in the heat.
function stackFrame(ctx) {
  const fam = ctx.family;
  if (ctx.part === "after") return 11;
  if (fam === "snow") return 12;
  if (fam === "rain" || fam === "storm") return 10;
  return uncovered(ctx);
}
function uncovered(ctx) {
  if (ctx.part === "after") return 0;
  if (ctx.part === "day") return ctx.band === "hot" ? 9 : 8;
  const n = Math.max(1, Math.min(6, (ctx.dayIndex | 0) + 1));
  return ctx.band === "hot" ? 19 + n : ctx.band === "warm" && n >= 3 ? 12 + n : n;
}
// How often steam rises from a stack (ms), by temperature band; none when warm or hot.
const steamEvery = (band) => ({ freezing: 1200, cold: 2000, cool: 3000, mild: 5000 })[band] || null;
// Who meets on Sunday: the first meeting of a window is always young with
// old (the lad or a dancer, with the elder or, one time in three, the cook);
// later ones may pair any two. → [younger, older]
function pairFor(first, rnd = Math.random) {
  const young = rnd() < 0.5 ? "lad" : "dancer";
  if (first) return [young, rnd() < 1 / 3 ? "cook" : "elder"];
  const all = ["lad", "dancer", "elder", "cook"], a = all[Math.floor(rnd() * 4) % 4];
  const rest = a === "dancer" ? all : all.filter((k) => k !== a);
  return [a, rest[Math.floor(rnd() * rest.length) % rest.length]];
}
// The day's characters one at a time (exceptional weather).
const WALKERS = { meeting: ["cook"], fun: ["dancer"], delicious: ["cook", "elder"], wide: ["lad", "elder"], visit: ["cook", "lad"], gathering: ["dancer", "dancer"], forgiveness: ["dancer"], quiet: [] };
const shuffle = (list, rnd) => list.map((v) => [rnd(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
// One sequence's plan. rnd: chance; o.first: the window's first sequence;
// o.wide: a screen at least 1000 px wide. → {
//   beat (the day's name), beats (in order: cook, elder, dancers, chain,
//   visit, meet, haravod, sweep, stroll, walk:<kind>, lotca, pelicans,
//   strela), tosses (0 low, 1 high; the last onto the stack when toStack),
//   pause (ms the highest pancake hangs against a clear sky), drift (px the
//   wind carries it), fan (once | every | null), warmHands, cloth (the plate
//   is covered: the cook lifts the cloth to toss), stack (the plate's frame),
//   open (its frame uncovered), house (frame), lit, steam (ms), smoke (puffs
//   per chimney, 0 none), lotca { frames [from, n], dir, ms } | null,
//   pelicans (may fly), strela { glow } | null, sky (Sunday's flyby during the
//   haravod), dancers (how many), chain { kinds, stop, extra, legs },
//   haravod { kinds, legs }, notes (singing), splash, pair, glowHold }
function plan(ctx, rnd = Math.random, o = {}) {
  if (typeof rnd !== "function") rnd = Math.random;
  o = o && typeof o === "object" ? o : {};
  const fam = ctx.family, ph = ctx.phase, band = ctx.band, beat = beatFor(ctx.part, ctx.dayIndex);
  const storm = fam === "storm", exc = fam === "exceptional", wet = fam === "rain" || storm, snow = fam === "snow", fog = fam === "fog";
  const windy = ctx.condition === "windy" || ctx.condition === "windy-variant";
  const night = ph === "night", dayPhase = ph === "dawn" || ph === "morning" || ph === "afternoon";
  // tossing
  let tosses = { meeting: [0], fun: [0], delicious: [0, 1, 1], visit: [0], gathering: [1], forgiveness: [1] }[beat] || [];
  if (tosses.length && ph === "morning") tosses = [0, ...tosses];
  if (storm || exc) tosses = [];
  if (fam === "rain" || snow) tosses = tosses.map(() => 0); // the cloth lifted: low ones
  // the sky
  const ice = band === "freezing" || snow;
  const lotca = storm || exc || night ? null : {
    frames: ice ? [4, 2] : windy ? [2, 2] : [0, 2],
    dir: ph === "dawn" ? 1 : ph === "dusk" ? -1 : rnd() < 0.5 ? 1 : -1,
    ms: Math.round(9000 * (windy && !ice ? 2 / 3 : 1) * (fog ? 2 : 1) * (ctx.part === "after" ? 1.3 : 1)),
  };
  const pelicans = dayPhase && !wet && !exc && !snow && !fog; // never in rain, storm or snow
  const strela = beat === "wide" && !storm && !exc ? { glow: ph === "dusk" || night } : null;
  const lit = night || ph === "dusk" || fog || storm;
  const chainKinds = shuffle(["lad", "dancer", "elder", "dancer", ...(o.wide ? ["lad"] : [])], rnd);
  const haravod = ["dancer", "lad", "dancer", "elder", ...(o.wide ? ["dancer"] : [])];
  let beats;
  if (exc) beats = ctx.part === "day" ? ["meet", "walk:dancer"] : ctx.part === "after" ? ["sweep"] : WALKERS[beat].map((k) => `walk:${k}`);
  else beats = {
    meeting: ["cook", ...(lotca && rnd() < 0.7 ? ["lotca"] : [])],
    fun: ["dancers", "cook"],
    delicious: ["cook", "elder"],
    wide: strela ? (rnd() < 0.5 ? ["chain", "strela"] : ["strela", "chain"]) : ["chain"],
    visit: ["visit"],
    gathering: ["dancers", "cook", ...(pelicans ? ["pelicans"] : [])],
    forgiveness: ph === "afternoon" ? ["haravod", "cook", "meet"] : ph === "dusk" ? ["meet", "cook", "haravod"] : ["cook", "meet", "haravod"],
    quiet: [rnd() < 1 / 3 ? "stroll" : "sweep", ...(lotca ? ["lotca"] : pelicans ? ["pelicans"] : [])],
  }[beat];
  let sky = null;
  if (beat === "forgiveness" && !exc && rnd() < (band === "mild" ? 1 / 2 : 1 / 3)) sky = pelicans ? "pelicans" : lotca && (ph === "dawn" || ph === "dusk") ? "lotca" : null;
  const open = uncovered(ctx), stack = stackFrame(ctx);
  return {
    beat, beats, sky, tosses,
    toStack: beat === "delicious" || beat === "forgiveness",
    pause: fam === "clear" ? 400 : 0,
    drift: windy ? Math.round(12 + rnd() * 6) * (rnd() < 0.5 ? -1 : 1) : 0,
    fan: band === "hot" ? "every" : band === "warm" ? "once" : null,
    warmHands: band === "freezing",
    cloth: stack === 10 || stack === 12, stack, open,
    house: (ctx.part === "after" ? 2 : 0) + (lit ? 1 : 0), lit,
    steam: steamEvery(band),
    smoke: band === "hot" ? 0 : ph === "dawn" ? 4 : fam === "cloudy" ? 3 : 2,
    lotca, pelicans, strela,
    dancers: beat === "gathering" ? 3 : 2,
    chain: { kinds: chainKinds, stop: !storm, extra: ph === "afternoon" && !storm, legs: band === "hot" ? 2 : 3 },
    haravod: { kinds: haravod, stop: !storm, legs: band === "hot" ? 2 : 3 },
    notes: ctx.part !== "after" && !storm,
    splash: wet,
    pair: beat === "forgiveness" ? pairFor(o.first !== false, rnd) : null,
    glowHold: ph === "dusk" ? 1000 : 0,
  };
}
// The four special days of the phases rule, fed to plan: each part's beats in
// each of the day's phases (for the tests).
const beatsOf = (ctx) => plan(ctx, () => 0.5, { first: true }).beats;

// A leg made long enough to walk up to x and past it, inside its card.
const reach = (L, x) => stretchLeg(L, x - legDir(L) * 40, x + legDir(L) * 30);

// ---- the villagers
// frames of each kind; mouth (breath) and umbrella (its top-left, the shaft
// in the back hand) in px; sing: notes rise from it
const KINDS = {
  cook: { sp: "cook", name: "cook", stand: 1, jump: 4, slip: 5, low: 6, high: 7, fan: 8, raise: 6, half: 9, bow: 10, clasp: 11, umbrella: [-10, -16], mouth: [8, 8] },
  broom: { sp: "broom", name: "cook", stand: 1, jump: 4, slip: 5, sweep: 6, umbrella: [-10, -16], mouth: [8, 8] },
  elder: { sp: "elder", name: "elder", stand: 1, jump: 4, slip: 5, half: 6, bow: 7, pat: 8, raise: 9, clasp: 10, umbrella: [-10, -16], mouth: [8, 12] },
  lad: { sp: "lad", name: "lad", stand: 1, jump: 4, slip: 5, half: 6, bow: 7, raise: 8, clasp: 9, umbrella: [-10, -16], mouth: [8, 10] },
  ladPlate: { sp: "ladPlate", name: "lad", stand: 1, jump: 4, slip: 5, half: 6, bow: 6, raise: 1, umbrella: [-10, -16], mouth: [8, 10] },
  dancer: { sp: "dancer", name: "dancer", stand: 1, jump: 4, slip: 5, raise: 6, half: 8, bow: 7, clasp: 9, sing: true, umbrella: [-10, -16], mouth: [8, 8] },
};
const ROOM = 64; // px a card needs above it (the tallest, an umbrella included)
// A short card (a tile: its title and value fill it) a villager standing on
// the card under it would cover: at most TILE_H tall, its bottom at most
// TILE_GAP px above that card's top, over a third of its width or more.
const TILE_H = 80, TILE_GAP = 24;
// The part of c's width under such tiles (0 to 1 or more).
const coverOf = (c, tiles) => tiles.filter((t) => t !== c && !(t.el && t.el === c.el) && t.height <= TILE_H && t.top + t.height <= c.top && t.top + t.height >= c.top - TILE_GAP && Math.min(t.r, c.r) - Math.max(t.l, c.l) > 0)
    .reduce((w, t) => w + Math.min(t.r, c.r) - Math.max(t.l, c.l), 0) / (c.r - c.l);
// The cards under no such tile.
const clearOf = (cards, tiles = cards) => cards.filter((c) => coverOf(c, tiles) < 1 / 3);
// The cards to walk and stand on: a card right under such a tile (any short
// card, standable or not: a tile in the first row under the weather strip
// still has its title and value there) is left out, so the villagers stand
// on the tile's top instead when they can (lifted off its title and value;
// the heading above it may be covered). Never fewer than two: when too few
// are clear, the least covered of the rest make up the two (somewhere to
// stand rather than the bottom edge). cards: where to stand; tiles: every
// card measured (the default: the same).
function lifted(cards, tiles = cards) {
  const cover = (c) => coverOf(c, tiles), kept = clearOf(cards, tiles);
  if (kept.length >= 2 || kept.length === cards.length) return kept;
  const rest = cards.filter((c) => !kept.includes(c)).sort((a, b) => cover(a) - cover(b)), add = rest.slice(0, 2 - kept.length);
  return cards.filter((c) => kept.includes(c) || add.includes(c));
}
// The cards to walk on (with the plate's card `own`, which the cook must reach).
function walkCards(run, own) {
  const all = DECOR.forPass(run.owner), stand = all.filter((c) => c.room >= ROOM), list = lifted(stand, DECOR.all || all);
  const mine = own && stand.find((c) => c.el === own.el);
  return mine && !list.includes(mine) ? [...list, mine] : list;
}
const GAP = 30, LINKED = 24; // px between walkers; hand in hand

// One villager on a cast. i: its place (a dancer's colouring).
function member(run, S, C, look, P, kind, i, o) {
  const K = KINDS[kind], key = kind === "dancer" ? `dancer${COLOURINGS[((o.colour || 0) + i) % 3]}` : K.sp;
  const strips = { snow: S[`${K.sp}Snow`], shades: S[`${K.sp}Shades`] };
  const a = C.actor(S[key], K.name, {
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: K.umbrella, strips, glow: 64, mouth: K.mouth, sweat: kind === "cook" && P.fan ? false : undefined }),
  });
  return { kind, K, a, i, moving: false };
}

// A pass of one or more villagers on one route (castPass and groupPass: a
// scroll, resize or dialog hops them all out). Each walks the route gap px
// behind the one before; at a stop each walks to its spot, the leader waits
// for the others, the stop's action plays, and they go on together. Without
// cards: along the bottom edge, with the action in the middle of the screen.
// o: kinds, side, legs, stops [{ leg, x, action(C, M) }], gap, pace, colour,
// notes (ms between notes), stroll(C, M). → true if it played to the end.
async function troupe(run, S, ctx, P, o) {
  const look = LOOKS.of(ctx), k = (o.pace || 1) * (look.hurry ? LOOKS.HURRY : 1);
  const speed = 70 * k, cycle = 480 / k, gap = o.gap || GAP, legs = o.legs;
  let done = false;
  const ok = await castPass(run, { side: o.side, legs, speed, cycle }, async (C) => {
    const M = o.kinds.map((kind, i) => member(run, S, C, look, P, kind, i, o));
    if (o.notes) (async () => {
      for (let t = 0; !done && !C.halted && !run.dead; t++) {
        const m = M[t % M.length];
        if (m.moving && m.K.sing && shown(m.a.el)) rise(run, m.a.el, S.note, m.a.w / 2, 8, { up: 14, ms: 1300 });
        if (!(await run.sleep(o.notes))) return;
      }
    })();
    const stops = legs ? o.stops || [] : o.stroll ? [{ leg: 0, x: innerWidth / 2, action: o.stroll }] : [];
    const slip = look.slip && legs ? legs.findIndex((L, g) => Math.abs(L.x1 - L.x0) >= 120 && !stops.some((s) => s.leg === g)) : -1;
    return groupPass(C, legs, M, {
      side: o.side, gap, stops, stand: (m) => m.K.stand,
      act: (s) => s.action(C, M),
      land: (m) => { if (P.splash) puff(run, m.a.x, m.a.y, { n: 3, spread: 16, colour: "#a8d4ff" }); },
      // the pancake jumps out of the pan and lands back
      slip: slip >= 0 && { leg: slip, frame: (m) => m.K.slip, fx: (m, d) => { if (m.kind === "cook") hop(C, m.a, m.a.x + d * 13, m.a.y - 30, 16, 520); } },
    });
  });
  done = true;
  return ok;
}

// A pancake that leaves the pan and comes back (or lands on (x1, y1)): an
// actor of the cast (a halt hops it out too), flipping as it flies. lift px
// up from (x, y), its feet; o.pause ms at the top. → true when it landed.
async function hop(C, a, x, y, lift, ms, o = {}) {
  const S = sprites(), b = C.actor(S.blin, "blin");
  if (!C.tied) b.el.dataset.sfFixed = "";
  const x1 = o.x1 != null ? o.x1 : x, y1 = o.y1 != null ? o.y1 : y, xt = (x + x1) / 2 + (o.drift || 0) / 2;
  C.place(b, x, y, a.d);
  C.pose(b, { from: 0, n: 4, ms: 300 });
  const top = o.pause ? async () => { C.pose(b, 0); const ok = await C.wait(o.pause); C.pose(b, { from: 0, n: 4, ms: 300 }); return ok; } : null;
  const ok = await C.lob(b, x1, y1, lift, { up: ms / 2, at: xt, top });
  b.el.remove();
  return ok;
}
// The cook at the plate (tgt: the stack, or null in the stroll): her tosses,
// each from the pan back into it (the wind carries it: she steps after it),
// the last onto the stack on Wednesday and Sunday; she lifts the cloth in
// rain and snow, warms her hands in the frost, fans herself in the warmth.
async function tosses(run, S, P, st, C, m, tgt) {
  const a = m.a, el = tgt && tgt.card.el;
  if (P.warmHands && tgt) { C.pose(a, m.K.stand, Math.sign(tgt.x - a.x) || a.d); if (!(await C.wait(1000))) return false; }
  if (P.cloth && tgt) setStack(st, P.open, el);
  try {
    for (let i = 0; i < P.tosses.length; i++) {
      const high = P.tosses[i] === 1, last = i === P.tosses.length - 1, d = a.d;
      C.pose(a, high ? m.K.high : m.K.low, d);
      const x = a.x + d * (high ? 11 : 13), y = a.y - (high ? 40 : 30), onto = last && P.toStack && tgt;
      const drift = onto ? 0 : driftTo(a, tgt, FORCE.drift != null ? d * FORCE.drift : P.drift);
      const lands = hop(C, a, x, y, high ? 40 : 20, high ? 820 : 640, { pause: high && last ? P.pause : 0, drift, x1: onto ? tgt.x : x + drift, y1: onto ? tgt.top : y });
      // she steps after it, on her card and short of the plate
      const steps = drift ? C.wait(260).then((go) => go && C.walk(a, tgt ? tgt.leg : null, a.x + drift)) : true;
      if (!(await lands) || !(await steps)) return false;
      C.pose(a, m.K.stand, d);
      if (onto) puff(run, tgt.x, tgt.top, { n: 4, spread: 12, colour: STEAM, ms: 600 });
      if (P.fan === "every" || (P.fan === "once" && i === 0)) { C.pose(a, m.K.fan, d); if (!(await C.wait(900))) return false; C.pose(a, m.K.stand, d); }
      if (!(await C.wait(250))) return false;
    }
    return true;
  } finally {
    if (P.cloth && tgt) setStack(st, P.stack, el);
  }
}
// The px the wind carries a pancake (and the cook after it): kept on her leg
// and 22 px short of the plate's centre (tgt), on the screen in the stroll.
function driftTo(a, tgt, drift) {
  if (!drift) return 0;
  let x = a.x + drift;
  if (tgt && tgt.leg) {
    const side = Math.sign(a.x - tgt.x) || -legDir(tgt.leg);
    x = onLeg(tgt.leg, x);
    if ((x - tgt.x) * side < 22) x = tgt.x + side * 22;
  } else x = Math.max(24, Math.min(innerWidth - 24, x));
  return Math.round(x - a.x);
}

// ---- decorations: the houses and the plates
// The plates' frame for this window (redrawn by DECOR.redraw): every plate,
// or only the plate on card element el (data.own keeps its own frame).
function setStack(st, f, el) {
  const d = st.blini;
  if (!d || d.dead) return;
  const own = d.data.own;
  if (el) { if (stackOf(d.data, el) === f) return; own.set(el, f); } else { if (d.data.frame === f && !own.size) return; d.data.frame = f; own.clear(); }
  DECOR.redraw(d);
}
const stackOf = (data, el) => (data.own.has(el) ? data.own.get(el) : data.frame);
// The stack on a card a villager can walk on: { card, x (the plate's
// centre), top (y of the stack's top) } or null.
function stackTarget(run, S, st) {
  const box = firstBox(st.blini);
  if (!box) return null;
  const card = DECOR.forPass(run.owner).find((c) => c.el === box.card.el && c.room >= ROOM);
  if (!card) return null;
  const sp = S.blini, n = pancakesIn(stackOf(st.blini.data, card.el));
  return { card, x: box.x + box.w / 2, top: box.y + box.h - sp.h + (11 - Math.max(n, 1)) * 2, box };
}
// The houses (top-right of the first usable card, and a second from 1000 px
// width) and the blini (one plate; up to three on the main day), kept for the
// window; steam rises from the plates and smoke from the chimneys.
function decorate(run, S, ctx, P, st) {
  st.P = P;
  if (!st.houses || st.houses.dead) {
    const sp = S.house, chosen = new Set();
    st.houses = run.decorate({
      id: "houses", zone: "top-right", w: sp.w, h: sp.h, inset: 10, sink: 0,
      data: { frame: P.house },
      pick: (cards) => keepChoice(cards, chosen, innerWidth >= 1000 ? 2 : 1, (c) => c.width >= sp.w + 60),
      draw: (box) => {
        const f = box.data.frame, lit = f % 2 === 1;
        box.el.innerHTML = (lit ? glowHtml(36, 12, 25) + glowHtml(36, 40, 25) : "") + frameHtml(sp, f, 0, box.h - sp.h);
      },
      grow: (box) => run.fx(box.el.lastChild, [{ transform: "translateY(-10px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 600, delay: box.i * 200, easing: "ease-out", fill: "backwards" }),
    });
  } else if (st.houses.data.frame !== P.house) { st.houses.data.frame = P.house; DECOR.redraw(st.houses); }
  if (!st.blini || st.blini.dead) {
    const sp = S.blini, chosen = new Set(), max = ctx.part === "day" ? 3 : 1;
    st.blini = run.decorate({
      id: "blini", zone: "centre-top", at: 0.4, w: sp.w, h: sp.h, inset: 10, sink: 0,
      data: { frame: P.stack, own: new Map() },
      // wide cards with room, those under no tile first (the cards the
      // villagers walk): the first plate, the cook's (walkCards adds its
      // card back), is on one of them when there is one
      pick: (cards) => {
        const ok = cards.filter((c) => c.width >= 150 && !(c.room < ROOM)), clear = clearOf(ok, DECOR.all || cards);
        const vis = cards.filter((c) => chosen.has(c.el));
        for (const c of [...byTop(clear), ...byTop(ok, (c) => !clear.includes(c))]) {
          if (vis.length >= max) break;
          if (!chosen.has(c.el)) { chosen.add(c.el); vis.push(c); }
        }
        return vis.slice(0, max).sort((a, b) => clear.includes(b) - clear.includes(a));
      },
      draw: (box) => { box.el.innerHTML = frameHtml(sp, stackOf(box.data, box.card.el), 0, box.h - sp.h); },
      grow: (box) => run.fx(box.el.firstChild, [{ transform: "translateY(-12px) scale(.6)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 520, delay: box.i * 160, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" }),
    });
  } else setStack(st, P.stack);
  if (!st.ticking) {
    st.ticking = true;
    let k = 0;
    const tick = () => {
      if (run.dead) return;
      const Q = st.P, now = ++k * 400;
      if (DECOR.state === "shown") {
        if (Q.steam && now % Q.steam < 400 && st.blini && !st.blini.dead) for (const box of st.blini.boxes.values()) {
          const n = pancakesIn(stackOf(box.data, box.card.el)) || (Q.cloth ? 4 : 0);
          if (n) puff(run, box.x + box.w / 2, box.y + box.h - S.blini.h + (11 - n) * 2, { parent: st.blini.g, n: Q.steam <= 1200 ? 3 : 2, spread: 6, colour: STEAM, ms: Q.steam <= 1200 ? 1100 : 800, dy: Q.steam <= 1200 ? -10 : -4 });
        }
        if (Q.smoke && now % 3000 < 400 && st.houses && !st.houses.dead) for (const box of st.houses.boxes.values()) {
          puff(run, box.x + 35, box.y + box.h - S.house.h + 2, { parent: st.houses.g, n: Q.smoke, spread: 6, colour: "#d9d6d0", ms: 1200, dy: -8 });
        }
      }
      run.later(400, tick);
    };
    run.later(400, tick);
  }
}

// ---- the beats
const nextSide = (st) => (st.step++ % 2 ? -1 : 1) * (Math.random() < 0.25 ? -1 : 1);
// The route through the plate's card, the stop by the plate (at the plate's
// near side, facing it). → { legs, stops: [stop] | [], tgt }
function viaPlate(run, S, st, side, action, o = {}) {
  const tgt = stackTarget(run, S, st), legs = routeVia(run, { side, cards: walkCards(run, tgt && tgt.card), start: tgt && tgt.card.el, max: o.max });
  const k = tgt ? legOnCard(legs, tgt.card.el) : -1, stops = [];
  if (k >= 0) {
    tgt.leg = reach(legs[k], tgt.x);
    stops.push({ leg: k, x: tgt.x - legDir(legs[k]) * (o.before || 24), action: (C, M) => action(C, M, tgt) });
  }
  return { legs, stops, tgt };
}
// The cook's pass: she walks to the plate and tosses (or, in a storm, walks
// through with the pan covered).
async function cookBeat(run, S, ctx, P, st) {
  if (!(await run.settle(1500))) return false;
  const side = nextSide(st), act = (C, M, tgt) => tosses(run, S, P, st, C, M[0], tgt);
  const { legs, stops } = P.tosses.length ? viaPlate(run, S, st, side, act) : { legs: routeVia(run, { side, cards: walkCards(run) }), stops: [] };
  return troupe(run, S, ctx, P, { kinds: ["cook"], side, legs, stops, stroll: P.tosses.length ? (C, M) => act(C, M, null) : null });
}
// Wednesday: the elder stops at the plate; the stack is one lower for two
// seconds (he has taken one) and he pats his belly.
async function elderBeat(run, S, ctx, P, st) {
  if (!(await run.settle(1500))) return false;
  const side = nextSide(st);
  const pat = async (C, M, tgt) => {
    const m = M[0], el = tgt && tgt.card.el;
    if (!P.cloth && el) { setStack(st, oneLess(stackOf(st.blini.data, el)), el); run.later(2000, () => setStack(st, st.P.stack, el)); }
    C.pose(m.a, m.K.pat);
    const ok = await C.wait(1400);
    C.pose(m.a, m.K.stand);
    return ok;
  };
  const { legs, stops } = viaPlate(run, S, st, side, pat, { before: 20 });
  return troupe(run, S, ctx, P, { kinds: ["elder"], side, legs, stops, pace: 0.8, stroll: pat });
}
// Dancers with kerchiefs, singing (two on Tuesday; three on Saturday, who stop
// at the plate and wave); in the afternoon one more stop to wave.
async function dancersBeat(run, S, ctx, P, st) {
  if (!(await run.settle(1500))) return false;
  const side = nextSide(st), kinds = Array(P.dancers).fill("dancer");
  const wave = async (C, M) => {
    M.forEach((m) => { C.pose(m.a, m.K.raise); if (P.notes) rise(run, m.a.el, S.note, m.a.w / 2, 4, { up: 14, ms: 1200 }); });
    const ok = await C.wait(1300);
    M.forEach((m) => C.pose(m.a, m.K.stand));
    return ok;
  };
  let legs, stops = [];
  if (P.dancers === 3) ({ legs, stops } = viaPlate(run, S, st, side, wave, { before: 30 }));
  else legs = routeVia(run, { side, cards: walkCards(run) });
  if (legs && P.chain.extra) {
    const k = legs.findIndex((L, g) => g > 0 && !stops.some((s) => s.leg === g) && Math.abs(L.x1 - L.x0) >= 60);
    if (k > 0) stops.push({ leg: k, x: (legs[k].x0 + legs[k].x1) / 2 + legDir(legs[k]) * 20, action: wave });
    stops.sort((a, b) => a.leg - b.leg);
  }
  return troupe(run, S, ctx, P, { kinds, side, legs, stops, gap: 34, colour: st.step, notes: P.notes ? 900 : 0, stroll: wave });
}
// A linked group along the card tops: Thursday's chain (arms and kerchiefs
// raised together, singing) or Sunday's haravod (a bow to everyone). The
// sky's flyby, if any, flies while it dances.
async function chainBeat(run, S, ctx, P, st, which) {
  if (!(await run.settle(1500))) return false;
  const G = which === "haravod" ? P.haravod : P.chain, side = nextSide(st);
  const legs = routeVia(run, { side, cards: walkCards(run), max: G.legs });
  const act = async (C, M) => {
    const pose = which === "haravod" ? "bow" : "raise";
    M.forEach((m) => { C.pose(m.a, m.K[pose]); if (P.notes && which !== "haravod") rise(run, m.a.el, S.note, m.a.w / 2, 4, { up: 14, ms: 1200 }); });
    const ok = await C.wait(which === "haravod" ? 900 : 1300);
    M.forEach((m) => C.pose(m.a, m.K.stand));
    return ok && C.wait(250);
  };
  const stops = [];
  if (legs && G.stop) {
    const k = Math.min(legs.length - 1, Math.max(1, Math.floor(legs.length / 2)));
    stops.push({ leg: k, x: (legs[k].x0 + legs[k].x1) / 2 + legDir(legs[k]) * 30, action: act });
    if (G.extra && k + 1 < legs.length) stops.push({ leg: k + 1, x: (legs[k + 1].x0 + legs[k + 1].x1) / 2 + legDir(legs[k + 1]) * 30, action: act });
  }
  let sky = null;
  if (which === "haravod" && P.sky) {
    const fallback = !legs, kind = P.sky === "lotca" && fallback ? (P.pelicans ? "pelicans" : null) : P.sky;
    if (kind) sky = run.sleep(2500).then((go) => go && flight(run, S, ctx, P, kind));
  }
  const ok = await troupe(run, S, ctx, P, { kinds: G.kinds, side, legs, stops, gap: LINKED, colour: st.step, notes: P.notes ? 700 : 0, stroll: G.stop ? act : null });
  if (sky) await sky;
  return ok;
}
// Friday: the cook waits by the plate, a lad comes with his plate and bows,
// she tosses a pancake onto it, and both hop off.
async function visitBeat(run, S, ctx, P, st) {
  if (!(await run.settle(1500))) return false;
  const side = nextSide(st), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const tgt = stackTarget(run, S, st), legs = tgt && routeVia(run, { side, cards: walkCards(run, tgt.card), start: tgt.card.el });
  const give = async (C, cook, lad) => {
    C.pose(lad.a, lad.K.half, lad.a.d);
    if (!(await C.wait(500))) return false;
    if (P.tosses.length) {
      C.pose(cook.a, cook.K.low, cook.a.d);
      const ok = await hop(C, cook.a, cook.a.x + cook.a.d * 13, cook.a.y - 30, 22, 760, { x1: lad.a.x + lad.a.d * 10, y1: lad.a.y - 28 });
      if (!ok) return false;
      if (P.fan) { C.pose(cook.a, cook.K.fan); if (!(await C.wait(700))) return false; }
    } else if (!(await C.wait(600))) return false;
    C.pose(cook.a, cook.K.stand);
    C.pose(lad.a, lad.K.stand);
    return C.wait(400);
  };
  if (!legs || legOnCard(legs, tgt.card.el) !== 0) {
    // no plate to stand by: the two meet in the middle of the bottom edge
    return troupe(run, S, ctx, P, { kinds: ["ladPlate"], side, legs: null, stroll: async (C, M) => {
      const lad = M[0], cook = member(run, S, C, look, P, "cook", 0, {});
      const x = lad.a.x + side * 36;
      C.place(cook.a, x, lad.a.y, -side);
      C.pose(cook.a, cook.K.stand, -side);
      const ok = await C.move(cook.a.el, [{ opacity: 0, transform: C.at(cook.a, x, lad.a.y).transform }, { opacity: 1, transform: C.at(cook.a, x, lad.a.y).transform }], 400);
      if (!ok || !(await give(C, cook, lad))) return false;
      return C.move(cook.a.el, [{ opacity: 1, transform: C.at(cook.a, x, lad.a.y).transform }, { opacity: 0, transform: C.at(cook.a, x, lad.a.y - 12).transform }], 400);
    } });
  }
  return castPass(run, { side, legs, speed: 70 * k, cycle: 480 / k }, async (C) => {
    const L = reach(legs[0], tgt.x), d = legDir(L);
    const cook = member(run, S, C, look, P, "cook", 0, {}), lad = member(run, S, C, look, P, "ladPlate", 0, {});
    const cx = onLeg(L, tgt.x + d * 22);
    if (!(await C.drop(cook.a, L, cx, -d))) return;
    C.pose(cook.a, cook.K.stand, -d);
    if (!(await C.wait(700))) return;
    if (!(await C.drop(lad.a, L, L.x0, d))) return;
    if (!(await C.walk(lad.a, L, onLeg(L, cx - d * 36)))) return;
    C.pose(lad.a, lad.K.stand, d);
    if (!(await give(C, cook, lad))) return;
    await Promise.all([C.exit(lad.a, -d), C.wait(300).then((go) => go && C.exit(cook.a, d))]);
  });
}
// Sunday: two meet on a card (or in the middle of the bottom edge), bow in
// turn, step together and clasp hands in a soft glow, then walk off side by
// side the same way.
async function meetBeat(run, S, ctx, P, st) {
  if (!(await run.settle(1500))) return false;
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, pair = st.met ? pairFor(false) : P.pair || pairFor(true);
  st.met = true;
  const cards = walkCards(run).filter((c) => c.width >= 170);
  const hb = P.lit && ctx.phase === "night" ? firstBox(st.houses) : null;
  const card = (hb && cards.find((c) => c.el === hb.card.el)) || pickCard(cards, 170, { room: ROOM });
  const legs = card ? [cardLeg(card, 1)] : null;
  return castPass(run, { side: 1, legs, speed: 70 * k, cycle: 480 / k }, async (C) => {
    const young = member(run, S, C, look, P, pair[0], 0, { colour: st.step }), old = member(run, S, C, look, P, pair[1], 1, { colour: st.step + 1 });
    const L = legs ? legs[0] : edgeLeg(1);
    const near = hb && legs ? (hb.x + hb.w / 2 < (L.x0 + L.x1) / 2 ? hb.x + hb.w + 40 : hb.x - 40) : (L.x0 + L.x1) / 2;
    const mid = meetX(L, near, legs ? [...boxesOf(st.blini), ...boxesOf(st.houses)].filter((b) => b.card.el === L.c.el) : []), from = Math.random() < 0.5 ? 1 : -1;
    const A = from > 0 ? young : old, B = from > 0 ? old : young; // A enters from the left
    if (legs) {
      if (!(await C.drop(A.a, L, L.x0, 1))) return;
      if (!(await C.drop(B.a, L, L.x1, -1))) return;
    } else { C.place(A.a, L.x0, L.y, 1); C.place(B.a, L.x1, L.y, -1); }
    const r = await Promise.all([C.walk(A.a, L, mid - 12), C.walk(B.a, L, mid + 12)]);
    if (!r.every(Boolean)) return;
    C.pose(A.a, A.K.stand, 1); C.pose(B.a, B.K.stand, -1);
    // the younger bows first, the older bows back
    for (const m of [young, old]) {
      C.pose(m.a, m.K.half, m.a.d);
      if (!(await C.wait(350))) return;
      C.pose(m.a, m.K.bow, m.a.d);
      if (!(await C.wait(900))) return;
      C.pose(m.a, m.K.stand, m.a.d);
      if (!(await C.wait(250))) return;
    }
    const s = await Promise.all([C.walk(A.a, L, mid - 8), C.walk(B.a, L, mid + 8)]);
    if (!s.every(Boolean)) return;
    C.pose(A.a, A.K.clasp, 1); C.pose(B.a, B.K.clasp, -1);
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:absolute;left:0;top:0;opacity:0";
    A.a.el.insertBefore(wrap, A.a.el.firstChild);
    run.glow(wrap, 60, A.a.w / 2 + 8, A.a.h / 2);
    if (!(await C.move(wrap, [{ opacity: 0 }, { opacity: 1 }], 1000, "ease-out"))) return;
    if (!(await C.wait(600 + P.glowHold))) return;
    if (!(await C.move(wrap, [{ opacity: 1 }, { opacity: 0 }], 1500, "ease-in"))) return;
    wrap.remove();
    // off side by side, the same way
    const dd = Math.random() < 0.5 ? 1 : -1, lead = dd > 0 ? B : A, rear = dd > 0 ? A : B;
    if (legs) {
      const w = await Promise.all([C.walk(lead.a, L, dd > 0 ? L.x1 : L.x0), C.walk(rear.a, L, (dd > 0 ? L.x1 : L.x0) - dd * 22)]);
      if (!w.every(Boolean)) return;
      await Promise.all([C.exit(lead.a, dd), C.wait(180).then((go) => go && C.exit(rear.a, dd))]);
    } else {
      const end = dd > 0 ? innerWidth + 60 : -60;
      await Promise.all([C.walk(lead.a, null, end), C.walk(rear.a, null, end - dd * 22)]);
    }
  });
}
// Where the two meet on leg L: the x nearest `near` whose 30 px either side
// keep clear of the boxes on the card (the plate, the house).
function meetX(L, near, boxes) {
  const lo = Math.min(L.x0, L.x1) + 30, hi = Math.max(L.x0, L.x1) - 30, clear = (x) => boxes.every((b) => x + 30 <= b.x || x - 30 >= b.x + b.w);
  let best = Math.min(hi, Math.max(lo, near));
  if (clear(best)) return best;
  best = null;
  for (let x = lo; x <= hi; x += 4) if (clear(x) && (best == null || Math.abs(x - near) < Math.abs(best - near))) best = x;
  return best != null ? best : Math.min(hi, Math.max(lo, near));
}
// After: the cook sweeps the empty plate clean (slowly); or the elder strolls alone.
async function sweepBeat(run, S, ctx, P, st) {
  if (!(await run.settle(1500))) return false;
  const side = nextSide(st);
  const sweep = async (C, M, tgt) => {
    const m = M[0];
    C.cycle(m.a, m.K.sweep, 2, 420);
    if (!(await C.wait(1700))) return false;
    if (tgt) { setStack(st, 0, tgt.card.el); puff(run, tgt.x, tgt.top + 4, { n: 3, spread: 12, colour: "#d9c9a8", dx: m.a.d * 6 }); }
    C.pose(m.a, m.K.stand);
    return C.wait(300);
  };
  const { legs, stops } = viaPlate(run, S, st, side, sweep, { before: 26 });
  return troupe(run, S, ctx, P, { kinds: ["broom"], side, legs, stops, pace: 50 / 70, stroll: (C, M) => sweep(C, M, null) });
}
async function walkBeat(run, S, ctx, P, st, kind, pace = 0.7) {
  if (!(await run.settle(1500))) return false;
  const side = nextSide(st);
  return troupe(run, S, ctx, P, { kinds: [kind], side, legs: routeVia(run, { side, cards: walkCards(run) }), pace, colour: st.step });
}
// The flybys: the lotca along the bottom edge (out at dawn, home at dusk), the
// pelicans high across the sky, the Thursday arrow on a high arc (a soft
// glow and a pale trail at dusk and night).
// px between the lotca's keel line (its water) and the bottom of the screen
const LOTCA_CLEAR = 3;
// The lotca's height on its path (vh, its centre): its whole picture over
// the bottom of the screen as it is seen. The path is in vh, and 100vh can
// be taller than the screen seen (a phone's toolbar, a zoomed page), so 1vh
// is measured, and the bottom is the visual viewport's.
function lotcaYv(run, h) {
  const el = document.createElement("div");
  el.style.cssText = "position:fixed;left:0;top:0;width:0;height:100vh;visibility:hidden;pointer-events:none";
  run.stage.appendChild(el);
  const vh = el.getBoundingClientRect().height || innerHeight, vv = window.visualViewport;
  el.remove();
  const seen = Math.min(innerHeight, vv && vv.height > 0 ? vv.offsetTop + vv.height : innerHeight);
  return ((seen - LOTCA_CLEAR - h / 2) / Math.max(1, vh)) * 100;
}
function flight(run, S, ctx, P, kind) {
  if (kind === "lotca") {
    const L = P.lotca, sp = S.lotca, yv = lotcaYv(run, sp.h);
    // its own frames (rowing, the sail, the runners) step while it crosses
    return flyby(run, { sprite: sp, name: "lotca", dir: L.dir, ms: L.ms, path: (t) => ({ u: L.dir > 0 ? t : 1 - t, yv }), slope: () => 0, frames: L.frames[1], frameFrom: L.frames[0], frameMs: 900 });
  }
  if (kind === "pelicans") return flyby(run, { sprite: S.pelicans, name: "pelicans", dir: Math.random() < 0.5 ? 1 : -1, ms: 6000, frames: 2, frameMs: 420 });
  const glow = P.strela && P.strela.glow;
  return flyby(run, {
    sprite: S.strela, name: "strela", dir: 1, ms: 2600, frames: 2, frameMs: 200,
    path: (t) => ({ u: t, yv: 34 - 22 * Math.sin(t * Math.PI) }),
    ...(glow ? { glow: { size: 40, x: 24 }, trail: { colour: "#fff3c4", rear: 4 } } : {}),
  });
}
async function lotcaBeat(run, S, ctx, P) {
  return P.lotca ? flight(run, S, ctx, P, "lotca") : true;
}

// ---- one sequence
// For the tests only: the beats to play (a list), the wind's drift (px the
// way the cook faces).
const FORCE = { beats: null, drift: null };
async function play(run, ctx) {
  const S = sprites(), st = run.ma || (run.ma = { step: 0, met: false });
  const P = plan(ctx, Math.random, { first: !st.met, wide: innerWidth >= 1000 });
  if (FORCE.beats) P.beats = FORCE.beats.slice();
  decorate(run, S, ctx, P, st);
  if (!(await run.sleep(900))) return;
  const fallback = () => DECOR.forPass(run.owner).filter((c) => c.room >= ROOM).length < 2;
  for (const b of P.beats) {
    if (run.dead) return;
    let ok = true;
    if (b === "cook") ok = await cookBeat(run, S, ctx, P, st);
    else if (b === "elder") ok = await elderBeat(run, S, ctx, P, st);
    else if (b === "dancers") ok = await dancersBeat(run, S, ctx, P, st);
    else if (b === "chain" || b === "haravod") ok = await chainBeat(run, S, ctx, P, st, b);
    else if (b === "visit") ok = await visitBeat(run, S, ctx, P, st);
    else if (b === "meet") ok = await meetBeat(run, S, ctx, P, st);
    else if (b === "sweep") ok = await sweepBeat(run, S, ctx, P, st);
    else if (b === "stroll") ok = await walkBeat(run, S, ctx, P, st, "elder", 0.6);
    else if (b.startsWith("walk:")) ok = await walkBeat(run, S, ctx, P, st, b.slice(5));
    else if (b === "lotca") ok = fallback() ? (P.pelicans ? await flight(run, S, ctx, P, "pelicans") : true) : await lotcaBeat(run, S, ctx, P);
    else ok = await flight(run, S, ctx, P, b);
    if (run.dead) return;
    if (!(await run.sleep(ok === false ? 600 : 500))) return;
  }
  await run.sleep(1000 + Math.random() * 800);
}

defineSeason({
  id: "maslenita-ro",
  name: "Maslenița",
  since: "0.2.2",
  cultures: ["romania"],
  date: DATE.orthodoxEaster(-49), // Forgiveness Sunday, the last day before Lent
  region: "Dobrogea",
  // Lead-up: Cheese Week, Monday to Saturday, one named day each. Afterglow:
  // one quiet Monday (Lent begins). Cucii (Easter −48) has that Monday as its
  // main day every year, so with both on it is Cucii's; the afterglow is kept
  // for anyone who switches Cucii off.
  parts: { lead: { days: 6 }, after: { days: 1 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the dancers", select: '[data-sf-actor="dancer"]' },
    decor: { name: "the blini", id: "blini", min: 1 },
  },
  internals: {
    MA_PAL, DANCER_PAL, COOK, BROOM, ELDER, LAD, LAD_PLATE, DANCER, STACK, BLIN, HOUSE, NOTE, LOTCA, PELICANS, STRELA, KINDS, ART, sprites,
    beatFor, stackFrame, uncovered, steamEvery, pairFor, plan, beatsOf, pancakesIn, oneLess, reach, driftTo, meetX, FORCE, lifted, clearOf, TILE_H, TILE_GAP, LOTCA_CLEAR,
  },
});
} // end of the show's own code
}
