// Skyfolk 0.3.4, show file "st-urhos-day-us": built from src/seasons/st-urhos-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "st-urhos-day-us";
export const helpers = ["props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, arcFrames, blank, blankCost, blankFirst, bob, breather, cardLeg, cast, castPass, cell, defineSeason, dots, edgeLeg, evening, fadeIn, firstBox, follow, fr, frameEl, frameHtml, glowHtml, grid, groupPass, hl, lazyArt, legDir, line, onLeg, out, pen, pickCard, propLive, puff, px, rise, routeStepIn, routeStepOut, routeToCard, routeVia, safe, snowTop, spotNeed, stretchLeg, windOf } = K;
{ // the show's own code
// st-urhos-day-us: St. Urho's Day (United States), 16 March (the day only: at dawn a small town and a vine of joke grapes; in the morning people put on purple and green, then a big bearded man plants his pitchfork and shouts bird-sized grasshoppers away from the grapes; in the afternoon a parade so short it is over at once; at dusk bowls of pale fish soup and flat bread; at night a purple scarf on its peg and one grasshopper looking back)
//
// A tall tale made up by Finnish Americans in Minnesota. The hero is a plain
// hearty man (a belted tunic, boots, a simple cap): nothing of a church. His
// pitchfork stays upright and nothing touches a grasshopper: they sit well
// ahead of him and hop away. The grapes are the joke.
//
// The scene of a sequence comes from sceneOf(ctx); a cell with two scenes
// takes turns, from the first in each window:
//   small hours, evening  peek: a grasshopper hops off, turns, looks back at
//                         the scarf, hops away off the end of the card
//   dawn                  vine: an early riser stops by the vine
//   morning               colours, shout
//   afternoon             parade, shout
//   dusk                  soup, shout
// The vine stands from dawn to dusk. Where no card is wide enough for a
// scene (narrow columns, no cards), its thing (the vine, the table, the peg)
// stands on the bottom edge of the screen for the scene, the figures with it,
// and the parade goes along that edge. Weather (all the show's own): snow lying
// (snow, the freezing band) → hop-marks where grasshoppers take off
// and land; a thaw (rain, storm, wet ground, the mild band) → splashes; wind
// → scarves stream and the shout carries further; sunny or partly cloudy and
// mild or warmer → the grapes shine (still pixels, nothing blinks); rain →
// umbrellas, put away at the table; the rest is the shared looks.

// ---- art
const UR_PAL = {
  ...PAL,
  P: "#7a3fb0", p: "#552a80", G: "#a6dc8e", E: "#4f8f52", // royal purple, its shade, Nile green, its shade
  H: "#b05a28", M: "#7d3a18", // the auburn beard and hair
  Q: "#b9c2cc", q: "#77818e", t: "#4a4a55", T: "#6b7486", J: "#8a6d52", // metal, trousers, plain coats
  L: "#66d430", D: "#2f8a1a", // the grasshoppers' bright green
  C: "#efe6cf", Z: "#e6d9a8", X: "#c99a5a", // cream, pale soup, flat bread
  V: "#6f37a8", v: "#8d55c9", W: "#e2d2f7", // grapes, their light side and their shine
  R: "#e8780c", // the sound of the shout
};
const solid = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
const oval = (g, cx, cy, rx, ry, ch) => {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) px(g, x, y, ch);
};

// The hero, 23 × 30, facing right: a broad man with a big auburn beard, a
// Nile green cap, a purple belted tunic, trousers and boots, and a pitchfork
// held upright in his front hand (vertical in every frame).
// Frames: walk 0-3, jump 4, slip 5, stand 6, plant 7, shout 8 and 9, pleased 10.
// wet: the free back hand raised in every frame, to hold the umbrella.
const FORK_X = 19;
function urhoFrame(f, wet = false) {
  const g = grid(23, 30), [P, H, V] = pen(g);
  const shout = f === 8 || f === 9, plant = f === 7;
  // the pitchfork: three tines, a crossbar, the long wooden shaft
  const up = plant ? -1 : 0;
  for (const x of [FORK_X - 2, FORK_X, FORK_X + 2]) V(x, 1 + up, 5 + up, "Q");
  P(FORK_X, 0 + up, "Q");
  H(FORK_X - 2, FORK_X + 2, 6 + up, "q");
  V(FORK_X, 7 + up, 29 + up, "l");
  // the legs and boots
  const legs = f === 4 ? "tuck" : f === 1 || f === 3 ? "mid" : f === 2 ? "wide2" : f === 0 ? "wide" : f === 5 ? "slide" : "stand";
  const leg = (x, y1, bx) => { solid(g, x, x + 2, 24, y1, "t"); solid(g, bx, bx + 3, y1 + 1, y1 + 2, "a"); };
  if (legs === "wide") { leg(4, 26, 2); leg(11, 26, 12); }
  else if (legs === "wide2") { leg(5, 26, 4); leg(10, 26, 11); }
  else if (legs === "mid") { leg(6, 27, 6); leg(9, 27, 10); }
  else if (legs === "tuck") { leg(5, 25, 4); leg(10, 25, 11); }
  else if (legs === "slide") { leg(3, 26, 1); leg(12, 26, 13); }
  else { leg(5, 27, 4); leg(10, 27, 11); }
  // the tunic: broad shoulders, a belt with a buckle, a short skirt
  solid(g, 3, 14, 15, 16, "P"); solid(g, 2, 15, 17, 18, "P"); solid(g, 3, 14, 19, 20, "P");
  solid(g, 3, 14, 21, 21, "a"); solid(g, 9, 10, 21, 21, "y");
  solid(g, 3, 14, 22, 24, "P"); H(3, 14, 24, "p"); V(8, 22, 24, "p");
  // the arms: the front one to the shaft, the back one free
  H(14, 17, 17, "P"); H(14, 17, 18, "p"); P(18, 17, "s"); P(19, 17, "s"); P(18, 18, "s"); P(19, 18, "s");
  if (wet) { solid(g, 1, 3, 15, 17, "P"); H(1, 3, 18, "p"); solid(g, 2, 3, 13, 14, "s"); }
  else if (shout) { H(0, 3, 16, "P"); H(0, 3, 17, "p"); P(0, 14, "s"); P(1, 14, "s"); P(0, 15, "s"); P(1, 15, "s"); }
  else if (f === 4 || f === 5) { H(0, 3, 15, "P"); P(0, 14, "s"); P(1, 14, "s"); }
  else if (f === 10) { V(2, 17, 19, "P"); H(2, 5, 20, "P"); P(5, 21, "s"); P(4, 21, "s"); }
  else { V(2, 17, 21, "P"); V(3, 18, 21, "p"); P(2, 22, "s"); P(3, 22, "s"); }
  // the head: a cap, the face, ears, a big beard
  const hy = shout ? -1 : 0;
  H(6, 12, 2 + hy, "G"); H(5, 13, 3 + hy, "G"); H(5, 13, 4 + hy, "G"); H(5, 15, 5 + hy, "E");
  solid(g, 6, 13, 6 + hy, 9 + hy, "s"); V(5, 6 + hy, 10 + hy, "M");
  P(14, 8 + hy, "s"); P(14, 7 + hy, "s");
  if (f === 10) { P(9, 7 + hy, "k"); P(10, 6 + hy, "k"); P(12, 6 + hy, "k"); P(13, 7 + hy, "k"); } else { P(9, 7 + hy, "k"); P(12, 7 + hy, "k"); }
  if (shout) { P(8, 6 + hy, "M"); P(9, 6 + hy, "M"); P(12, 6 + hy, "M"); P(13, 6 + hy, "M"); }
  solid(g, 5, 15, 10 + hy, 12 + hy, "H"); solid(g, 6, 14, 13 + hy, 14 + hy, "H"); H(8, 13, 15 + hy, "H"); P(6, 9 + hy, "H"); P(7, 9 + hy, "H");
  H(9, 14, 9 + hy, "M");
  if (shout) {
    // the mouth wide open: teeth, the dark throat, the tongue
    const b = f === 9 ? 15 : 14;
    solid(g, 8, 15, 10 + hy, b + hy, "d"); P(8, 10 + hy, "H"); P(15, b + hy, "H"); P(8, b + hy, "H");
    H(9, 14, 10 + hy, "n"); solid(g, 10, 13, b - 1 + hy, b + hy, "r"); solid(g, 10, 13, 11 + hy, b - 2 + hy, "o");
    H(6, 14, b + 1 + hy, "H"); H(8, 12, b + 2 + hy, "M");
  } else if (f === 10) { H(9, 13, 11, "n"); H(10, 12, 12, "d"); } else H(10, 13, 11, "M");
  return out(g);
}
const URHO = Array.from({ length: 11 }, (_, f) => urhoFrame(f)), URHO_WET = URHO.map((_, f) => urhoFrame(f, true));
const PLANT = 7, SHOUT = 8, PLEASED = 10;
// The mouth of a shout frame, px from the sprite's centre (towards the way he faces) and its top.
const MOUTH_AT = [2, 25];

// A grasshopper the size of a bird, 19 × 13, facing right: walk 0-3, leap 4,
// slip 5, sit 6, craning (head up, to look back) 7.
function hopperFrame(f) {
  const g = grid(19, 13), [P, H, V] = pen(g);
  const leap = f === 4, crouch = f === 1 || f === 3, crane = f === 7;
  const b = crouch ? 1 : 0;
  if (leap) {
    // the hind legs stretched out behind, the wings up
    line(g, 7, 7, 1, 10, "D"); line(g, 7, 8, 2, 11, "D"); line(g, 4, 9, 0, 12, "D");
    oval(g, 8, 7, 6, 2.6, "L"); line(g, 4, 3, 10, 5, "G"); line(g, 3, 4, 9, 6, "G");
    H(14, 17, 12, "D"); line(g, 12, 8, 14, 11, "D");
  } else {
    // the big bent hind leg, its knee high above the back
    oval(g, 8, 8 + b, 6, 2.4, "L"); H(4, 11, 6 + b, "D");
    line(g, 8, 8 + b, 3, 2 + b, "D"); line(g, 9, 8 + b, 4, 2 + b, "L"); line(g, 3, 2 + b, 1, 11, "D"); H(0, 3, 12, "D");
    V(10, 10 + b, 11, "D"); P(11, 12, "D"); V(13, 10 + b, 11, "D"); P(14, 12, "D");
  }
  const hy = crane ? -2 : b;
  oval(g, 13.5, 6 + hy, 2.8, 2.6, "L");
  if (crane) solid(g, 11, 13, 6, 8, "L");
  P(14, 5 + hy, "n"); P(15, 5 + hy, "k"); P(14, 6 + hy, "n"); H(14, 16, 8 + hy, "D");
  line(g, 14, 3 + hy, 17, 0 + Math.max(0, hy), "D"); line(g, 13, 3 + hy, 13, 0 + Math.max(0, hy), "D");
  return out(g);
}
const HOPPER = [0, 1, 0, 3, 4, 0, 0, 7].map(hopperFrame);
const LEAP = 4, SIT = 6, CRANE = 7;

// The giant parade grasshopper on its trolley, 36 × 22, facing right: a model
// with a rope from its front; 0 and 1 turn the wheels.
function floatFrame(f) {
  const g = grid(36, 22), [P, H, V] = pen(g);
  oval(g, 15, 11, 12, 4.4, "L"); H(6, 24, 8, "D"); H(8, 20, 14, "G");
  line(g, 16, 12, 7, 1, "D"); line(g, 17, 12, 8, 1, "D"); line(g, 18, 12, 9, 2, "L"); line(g, 7, 1, 3, 16, "D"); line(g, 8, 2, 4, 16, "D");
  oval(g, 27, 8, 5, 4.6, "L"); oval(g, 29, 6, 2, 2, "n"); P(30, 6, "k"); P(30, 7, "k"); H(28, 32, 11, "D");
  line(g, 28, 4, 34, 0, "D"); line(g, 25, 4, 27, 0, "D");
  V(20, 14, 16, "D"); V(25, 12, 16, "D");
  H(2, 30, 17, "b"); H(2, 30, 18, "a");
  H(31, 35, 18, "l");
  for (const x of [8, 25]) { oval(g, x, 19, 2.4, 2.4, "k"); P(x + (f ? 1 : -1), 19, "Q"); P(x, 19 + (f ? -1 : 1), "Q"); }
  return out(g);
}
// (7 frames: the cast's stand frame is 6)
const FLOAT = [0, 1, 0, 1, 0, 1, 0].map(floatFrame);

// The parade truck, 30 × 17, facing right: a pickup in royal purple with a
// Nile green band, a driver in a green cap at the window.
function truckFrame(f) {
  const g = grid(30, 17), [P, H, V] = pen(g);
  solid(g, 1, 16, 6, 12, "P"); H(1, 16, 6, "p"); solid(g, 1, 16, 8, 9, "G");
  solid(g, 17, 25, 2, 12, "P"); H(17, 24, 2, "p"); solid(g, 26, 28, 7, 12, "P"); H(26, 28, 7, "p"); P(29, 10, "y"); solid(g, 17, 28, 8, 9, "G");
  solid(g, 19, 24, 3, 6, "g"); H(20, 22, 3, "G"); H(20, 22, 4, "s"); P(22, 4, "k"); H(20, 22, 5, "s"); H(19, 23, 6, "E");
  // a purple and a green bale in the bed
  solid(g, 3, 8, 2, 5, "G"); solid(g, 10, 14, 3, 5, "V");
  for (const x of [6, 23]) { oval(g, x, 13, 3, 3, "k"); P(x, 13, "G"); P(x + (f ? 1 : -1), 13, "G"); P(x, 13 + (f ? 1 : -1), "G"); }
  return out(g);
}
const TRUCK = [0, 1, 0, 1, 0, 1, 0].map(truckFrame);

// A townsperson, 16 × 18, facing right: brown hair, a plain winter coat and
// trousers. The purple and green are pinned on (the overlays below).
// Frames: walk 0-3, jump 4, slip 5, stand 6, cheer 7.
const A_TOP = [
  "......aaaa......", ".....aaaaaa.....", ".....asssks.....", ".....asssssss...", "......sssss.....", "......sssss.....",
  ".....JJJJJJ.....", "....JJJJJJJJ....", "....JJJJJJJJ....", "....JJJJJJJJ....", "....sJJJJJJs....", ".....JJJJJJ.....", ".....TTTTTT.....", ".....TTTTTT.....",
];
const A_LEGS = {
  a: [".....TT..TT.....", "....TT....TT....", "....TT....TT....", "...kkk....kkk..."], b: ["......TTTT......", "......TTTT......", "......TTTT......", "......kkkkk....."],
  c: [".....TT..TT.....", ".....TT...TT....", "....TT....TT....", "....kk....kkk..."], stand: [".....TT..TT.....", ".....TT..TT.....", ".....TT..TT.....", "....kkk..kkk...."],
  tuck: [".....TTTTTT.....", ".....TT..TT.....", ".....kk..kk.....", "................"], wide: ["....TT....TT....", "...TT......TT...", "..TT........TT..", "..kk........kk.."],
};
const A_UP = { 5: "...s..sssss..s..", 6: "...s.JJJJJJ.s...", 7: "....JJJJJJJJ....", 10: ".....JJJJJJ....." };
const ADULT = [["a"], ["b"], ["c"], ["b"], ["tuck", A_UP], ["wide"], ["stand"], ["stand", A_UP]].map(([l, arms]) => [...fr(A_TOP, arms || {}), ...A_LEGS[l]]);
// With an umbrella: the back hand stays at the side round its shaft, only the front arm goes up.
const A_UP_WET = { 5: "......sssss..s..", 6: ".....JJJJJJ.s...", 7: "....JJJJJJJJ....", 10: "....sJJJJJJ....." };
const ADULT_WET = ADULT.map((f, i) => (i === 4 || i === 7 ? [...fr(A_TOP, A_UP_WET), ...f.slice(A_TOP.length)] : f));
const CHEER = 7;
const overlay = (frames, list) => frames.map((f) => dots(blank(f[0].length + 2, f.length + 2), list, 1, 1));
const row = (x0, x1, y, ch) => Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, y, ch]);
const hat = (c, s) => [...row(7, 8, -1, "n"), ...row(6, 9, 0, c), ...row(5, 10, 1, c), ...row(5, 10, 2, s), [5, 3, s]];
// The scarf: hanging down the back, or streaming behind in the wind.
const scarf = (c, s, wind) => [...row(5, 10, 6, c), ...row(6, 9, 5, c),
  ...(wind ? [...row(0, 4, 5, c), ...row(1, 4, 6, s), [0, 4, c], [2, 6, c], [0, 5, s]] : [...[7, 8, 9, 10, 11].flatMap((y) => [[3, y, c], [4, y, c]]), [3, 12, s], [4, 12, s]])];
const jacket = (c, s) => [...row(5, 10, 7, c), ...row(4, 11, 8, c), ...row(4, 11, 9, c), ...row(5, 10, 10, c), ...row(5, 10, 11, c), [5, 10, c], [10, 10, c], [8, 7, s], [8, 8, s], [8, 9, s], [8, 10, s], [8, 11, s]];
const WEAR = {
  hatG: hat("G", "E"), hatP: hat("P", "p"), jacketP: jacket("P", "p"),
  scarfP: scarf("P", "p", false), scarfPw: scarf("P", "p", true), scarfG: scarf("G", "E", false), scarfGw: scarf("G", "E", true),
};
// Who wears what: purple and green together on each.
const OUTFITS = [["scarfP", "hatG"], ["scarfG", "hatP"], ["jacketP", "scarfG", "hatG"]];

// A child beating a pot with a spoon, 13 × 16, facing right: a purple knit
// hat, a Nile green coat. Walk 0-3 (the spoon up and down), jump 4, slip 5,
// stand 6. wet: the pot hangs on a strap, the back hand is for the umbrella.
function kidFrame(f, wet = false) {
  const g = grid(13, 16), [P, H, V] = pen(g);
  H(3, 6, 0, "n"); H(2, 7, 1, "P"); H(2, 7, 2, "p");
  P(2, 3, "a"); H(3, 7, 3, "s"); P(6, 3, "k"); H(3, 7, 4, "s"); H(4, 6, 5, "s");
  solid(g, 2, 7, 6, 10, "G"); V(5, 6, 10, "E");
  const beat = f === 0 || f === 2;
  H(7, 8, 8, "G"); P(9, 8, "s");
  solid(g, 8, 11, 9, 11, "Q"); H(8, 11, 9, "q"); P(12, 10, "q");
  if (wet) { line(g, 3, 6, 8, 8, "a"); solid(g, 1, 2, 7, 9, "E"); P(1, 10, "s"); P(2, 10, "s"); }
  H(7, 8, 7, "G"); P(9, beat ? 7 : 5, "s"); line(g, 9, beat ? 7 : 5, 11, beat ? 9 : 3, "l");
  const l = f === 0 ? [2, 7] : f === 2 ? [3, 6] : [4, 5];
  if (f === 4) { H(2, 3, 11, "T"); H(6, 7, 11, "T"); H(1, 2, 12, "k"); H(7, 8, 12, "k"); }
  else { for (const x of l) { V(x, 11, 13, "T"); H(x, x + 1, 14, "k"); } }
  return out(g);
}
const KID = [0, 1, 2, 3, 4, 1, 1].map((f) => kidFrame(f)), KID_WET = [0, 1, 2, 3, 4, 1, 1].map((f) => kidFrame(f, true));

// The vine, 34 × 28: two posts and a bar, bare twisted canes, three bunches of
// dark grapes of unequal length, each of round berries. 0 plain, 1 with snow,
// 2 shining.
function berry(g, x, y, shine) {
  hl(g, x + 1, x + 2, y, "v"); hl(g, x, x + 3, y + 1, "V"); hl(g, x, x + 3, y + 2, "V"); hl(g, x + 1, x + 2, y + 3, "p");
  px(g, x, y + 1, "v"); px(g, x + 3, y + 2, "p");
  px(g, x + 1, y + 1, "W");
  if (shine) { px(g, x + 1, y, "n"); px(g, x + 1, y + 1, "n"); px(g, x + 2, y + 1, "W"); }
}
// rows: the x of each berry of a row, px from the bunch's left; 3 px a row.
function bunch(g, x, y, stalk, rows, shine) {
  for (let i = y - 3; i < y; i++) px(g, x + stalk, i, "l");
  rows.forEach((list, i) => list.forEach((dx, j) => berry(g, x + dx, y + i * 3, shine && (i + j) % 2 === 0)));
}
function vineFrame(f) {
  const g = grid(34, 28), [P, H, V] = pen(g);
  for (const x of [1, 31]) { V(x, 3, 27, "b"); V(x + 1, 3, 27, "a"); }
  H(0, 33, 5, "b"); H(0, 33, 6, "a");
  // the twisted bare canes
  line(g, 3, 27, 5, 25, "a"); line(g, 3, 23, 3, 13, "a"); line(g, 3, 12, 8, 3, "a"); line(g, 8, 3, 17, 6, "a");
  line(g, 17, 4, 25, 2, "a"); line(g, 25, 2, 32, 8, "a"); line(g, 8, 3, 7, 0, "a"); line(g, 28, 4, 30, 1, "a");
  bunch(g, 4, 10, 4, [[2, 5], [0, 3, 6], [0, 3, 6], [1, 5], [3]], f === 2);
  bunch(g, 15, 9, 3, [[1, 3], [0, 3], [1]], f === 2);
  bunch(g, 23, 10, 3, [[2], [0, 3], [0, 3], [2]], f === 2);
  if (f === 1) { H(0, 33, 4, "n"); H(1, 2, 2, "n"); H(31, 32, 2, "n"); H(9, 15, 3, "n"); H(20, 25, 1, "n"); }
  return out(g);
}
const VINE = [0, 1, 2].map(vineFrame);

// Two small houses of the town, 40 × 22: 0 bare roofs, 1 snow on the roofs and
// old snow at their feet.
function townFrame(f) {
  const g = grid(40, 22), [P, H, V] = pen(g);
  const house = (x, w, top, wall, roof) => {
    const mid = x + w / 2, eave = top + 6;
    for (let i = 0; i <= 6; i++) H(Math.round(mid - 1 - (i * (w / 2)) / 6), Math.round(mid + (i * (w / 2)) / 6), top + i, roof);
    solid(g, x + 1, x + w - 2, eave + 1, 21, wall);
    solid(g, x + 4, x + 7, eave + 3, eave + 6, "y"); V(x + 5, eave + 3, eave + 6, "a");
    solid(g, x + w - 7, x + w - 4, eave + 3, 21, "a");
    if (f === 1) for (let i = 0; i <= 5; i++) { P(Math.round(mid - 1 - (i * (w / 2)) / 6), top + i, "n"); P(Math.round(mid + (i * (w / 2)) / 6), top + i, "n"); if (i < 2) H(Math.round(mid - 1 - (i * (w / 2)) / 6), Math.round(mid + (i * (w / 2)) / 6), top + i, "n"); }
  };
  solid(g, 30, 32, 3, 8, "d");
  house(1, 19, 5, "r", "t"); house(20, 19, 2, "u", "a");
  if (f === 1) { H(0, 4, 21, "n"); H(17, 23, 21, "n"); H(18, 22, 20, "n"); H(36, 39, 21, "n"); }
  return out(g);
}
const TOWN = [0, 1].map(townFrame);

// The long table in the hall, 48 × 15: a cloth edged purple and green, three
// bowls of pale fish soup, two piles of flat bread. Nothing to drink.
const BOWLS = [2, 20, 38];
function tableFrame() {
  const g = grid(48, 16), [P, H, V] = pen(g);
  H(0, 47, 7, "C"); H(0, 47, 8, "n"); H(0, 47, 9, "n"); H(0, 47, 10, "P"); for (let x = 1; x < 47; x += 3) P(x, 10, "G");
  for (const x of [3, 4, 43, 44]) V(x, 11, 15, "b");
  for (const x of BOWLS) {
    H(x + 1, x + 6, 2, "Z"); H(x, x + 7, 3, "Z"); P(x, 3, "g"); P(x + 7, 3, "g"); P(x + 2, 2, "n"); P(x + 5, 2, "X"); P(x + 3, 3, "l"); P(x + 5, 3, "n");
    H(x, x + 7, 4, "g"); H(x + 1, x + 6, 5, "g"); H(x + 2, x + 5, 6, "q");
  }
  // three rounds of flat bread to a pile, wider than they are high
  for (const x of [10, 28]) {
    H(x + 1, x + 7, 1, "X"); H(x, x + 8, 2, "X"); H(x + 1, x + 7, 3, "b"); P(x + 3, 1, "b"); P(x + 6, 2, "b"); P(x + 1, 2, "l"); P(x + 5, 1, "l");
    H(x, x + 8, 4, "X"); H(x + 1, x + 7, 5, "b"); H(x, x + 8, 6, "X"); P(x + 2, 4, "l"); P(x + 6, 6, "l");
  }
  return out(g);
}
const TABLE = [tableFrame()];
// The peg rail on its two posts with the scarf looped over a peg, purple with
// green stripes and a fringe, 32 x 26 (it blows to the left): 0 limp, 1 a
// breeze, 2 streaming.
function pegFrame(w) {
  const g = grid(32, 26), [P, H, V] = pen(g), x0 = w === 2 ? 23 : 13;
  for (const x of [1, 29]) { V(x, 2, 25, "b"); V(x + 1, 2, 25, "a"); }
  solid(g, 0, 31, 3, 4, "b"); H(0, 31, 5, "a");
  // the back end, shorter and in shade, shows beside or under the front end
  const stripe = (i, len) => [4, 5, 8, 9].includes(len - i);
  if (w === 2) {
    // both ends out on the wind, waving together
    const end = (x1, len, y0, slope, c, stripeC) => {
      const yAt = (i) => Math.round(y0 + i * slope + Math.sin(i / 2.2) * 0.9);
      for (let i = 0; i < len; i++) V(x1 - i, yAt(i), yAt(i) + 4, stripe(i, len) ? stripeC : c);
      for (const dy of [0, 2, 4]) H(x1 - len - 2, x1 - len, yAt(len) + dy, "v");
    };
    end(x0 + 2, 17, 10, 0.55, "p", "E");
    end(x0 + 1, 20, 7, 0.02, "P", "G");
    solid(g, x0 + 1, x0 + 4, 6, 11, "P"); V(x0 + 5, 7, 10, "p"); H(x0 + 2, x0 + 4, 12, "p"); line(g, x0 + 1, 11, x0 + 3, 8, "p");
  } else {
    const end = (x, y0, len, c, stripeC) => {
      const a = (i) => x - (w ? (i * i) >> 6 : 0);
      for (let i = 0; i < len; i++) H(a(i), a(i) + 5, y0 + i, stripe(i, len) ? stripeC : c);
      for (const dx of [0, 2, 4]) V(a(len) + dx, y0 + len, y0 + len + 2, "v");
    };
    end(x0 + 2, 9, 9, "p", "E"); end(x0 - 1, 9, 12, "P", "G");
    H(x0, x0 + 6, 8, "P"); H(x0 + 1, x0 + 5, 7, "P"); H(x0 + 1, x0 + 4, 6, "P"); V(x0 + 2, 9, 11, "p");
  }
  // the peg, its round end over the loop
  solid(g, x0 + 2, x0 + 3, 5, 8, "l"); H(x0 + 2, x0 + 3, 8, "a");
  return out(g);
}
const PEG = [0, 1, 2].map(pegFrame);
// The sound of the shout: a thin arc, 4 × 17 (no letters), a slice of a circle
// RING_R px round the mouth; it grows as it travels.
const RING = ["R...", "RR..", ".RR.", ".RR.", "..RR", "..RR", "..RR", "...R", "...R", "...R", "..RR", "..RR", "..RR", ".RR.", ".RR.", "RR..", "R..."];
const RING_R = 26;
// A hop-mark in the snow, 9 × 3.
const MARK = [["qq...qq..", ".qq...qq.", "........."]];
const STEAM = [[".n.", "n..", ".n.", "..n", ".n."]];

const A = (frames, o = {}) => ({ frames, pal: UR_PAL, ...o }), O = (frames) => A(frames, { ring: false });
const ART = {
  urho: A(URHO), urhoWet: A(URHO_WET), adultWet: A(ADULT_WET), kidWet: A(KID_WET), hopper: A(HOPPER), float: A(FLOAT), truck: A(TRUCK), kid: A(KID), adult: A(ADULT),
  urhoSnow: O(snowTop(URHO, { rel: true, maxRow: 4, skip: "Qql" })), adultSnow: O(snowTop(ADULT, { rel: true })), kidSnow: O(snowTop(KID, { rel: true })),
  ...Object.fromEntries(Object.entries(WEAR).map(([k, list]) => [k, O(overlay(ADULT, list))])),
  vine: A(VINE), town: A(TOWN), table: A(TABLE), peg: A(PEG), ring: O([RING]), mark: O(MARK), steam: O(STEAM),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes of a sequence's moment, in the order they take turns.
function sceneOf(ctx) {
  switch (ctx.phase) {
    case "dawn": return ["vine"];
    case "morning": return ["colours", "shout"];
    case "afternoon": return ["parade", "shout"];
    case "dusk": return ["soup", "shout"];
    default: return ["peek"]; // the evening and the small hours
  }
}
const sceneAt = (ctx, n = 0) => { const list = sceneOf(ctx); return list[(n > 0 ? n : 0) % list.length]; };
const VINE_PHASES = ["dawn", "morning", "afternoon", "dusk"];
const snowLies = (ctx) => ctx.family === "snow" || ctx.band === "freezing";
const mildUp = (ctx) => ctx.band === "mild" || ctx.band === "warm" || ctx.band === "hot";
const thawOf = (ctx) => !snowLies(ctx) && (ctx.family === "rain" || ctx.family === "storm" || (ctx.wet || 0) > 0 || ctx.band === "mild");
const shineOf = (ctx) => (ctx.family === "clear" || ctx.family === "partly") && mildUp(ctx);
const vineFrameOf = (ctx) => (ctx.family === "snow" ? 1 : shineOf(ctx) ? 2 : 0);
// How far a ring of the shout travels, px.
const reachOf = (ctx) => (windOf(ctx) >= 2 ? 112 : 62);
const pegFrameOf = (ctx) => Math.min(2, windOf(ctx));
const wearOf = (item, ctx) => (item.startsWith("scarf") && windOf(ctx) >= 2 ? `${item}w` : item);
// Where the shout stands on a card { l, r } with the vine centred at vx: he
// faces the side with more room, his back to the vine; up to n grasshoppers,
// as many as fit side by side, sit ahead of him, never closer than MIN_GAP px
// to his middle.
const MIN_GAP = 62, STEP = 42;
function shoutAt(c, vx, vineW, n) {
  const d = vx < (c.l + c.r) / 2 ? 1 : -1, lo = c.l + 16, hi = c.r - 16, end = d > 0 ? hi : lo;
  // 20 px clear of the vine; closer by up to 28 px when only that makes room for a second one
  const beside = vineW / 2 + 20, room = Math.abs(end - vx) - MIN_GAP;
  const off = room - STEP < beside && room - STEP >= beside - 28 ? room - STEP : Math.min(beside, room);
  const man = Math.round(Math.min(hi, Math.max(lo, vx + d * off)));
  const fit = Math.max(1, Math.min(n, 1 + Math.floor((Math.abs(end - man) - MIN_GAP) / STEP)));
  return { d, man, hoppers: Array.from({ length: fit }, (_, i) => man + d * (MIN_GAP + i * STEP)) };
}

// ---- decorations on the cards
// One decoration on a card at least need px wide, where there is a blank spot
// of its own size above the card: on a card with none of the show's others,
// but rather beside one of them than over a card's text.
const spot = (run, key, id, need, spec) => {
  if (propLive(run[key])) return run[key];
  const sp = sprites()[spec.art], box = { zone: spec.zone || "top-left", w: sp.w, h: sp.h, inset: 10, sink: 2 };
  const taken = ["urVine", "urTown", "urTable", "urPeg"].map((k) => propLive(run[k]) && run[k].data.el).filter(Boolean);
  const all = DECOR.forDecor(run.owner), o = { room: Math.max(sp.h, spec.room || 0), spot: box }, blank = (c) => c && !blankCost(c, spotNeed(box));
  let c = pickCard(all, need, { ...o, avoid: taken });
  if (!blank(c)) { const any = pickCard(all, need, o); if (!c || blank(any)) c = any; }
  if (!c) return null;
  return (run[key] = run.decorate({
    id, ...box,
    data: { el: c.el },
    keep: () => spec.keep(run.ctx()),
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => {
      const ctx = box.ctx || run.ctx(), lamp = (ctx.phase === "night" || ctx.family === "fog") && spec.lamp;
      box.el.innerHTML = (lamp ? glowHtml(56, sp.w * 0.75, sp.h * 0.3) : "") + frameHtml(sp, spec.frame ? spec.frame(ctx) : 0, 0, 0, { foot: true, attrs: `data-k="${id}"` });
    },
    grow: (box) => fadeIn(box, 600),
  }));
};
const vineOn = (run) => spot(run, "urVine", "vine", 230, { art: "vine", room: sprites().urho.h, frame: vineFrameOf, keep: (c) => VINE_PHASES.includes(c.phase) });
const townOn = (run) => spot(run, "urTown", "town", 100, { art: "town", frame: (c) => (snowLies(c) ? 1 : 0), keep: (c) => c.phase === "dawn" });
const tableOn = (run) => spot(run, "urTable", "table", 210, { art: "table", zone: "centre-top", keep: (c) => c.phase === "dusk" });
const pegOn = (run) => spot(run, "urPeg", "peg", 200, { art: "peg", frame: pegFrameOf, lamp: true, keep: (c) => c.phase === "night" });

// ---- where no card can hold a scene
// The part of the screen's bottom edge a scene plays on, as a card's { l, r }:
// all of a phone's width, the middle of a wider screen.
const edgeStage = (vw = innerWidth) => { const w = Math.min(vw, 460), l = Math.round((vw - w) / 2); return { l, r: l + w }; };
// The scene's thing (vine, table, peg) at x on the bottom edge for as long as
// the scene lasts: an actor of it, faded in; propOff fades it out.
async function propOn(X, C, art, x, frame = 0) {
  const sp = X.S[art], a = C.actor(sp, art);
  if (art === "peg") X.run.glow(a.el, 56, sp.w * 0.75, sp.h * 0.3);
  await routeStepIn({ C }, a, x, 1, 600, edgeLeg().y, frame);
  return a;
}
const propOff = (C, a) => $(C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600));

// ---- the cast
const FOLK = { name: "townsperson" };
// The umbrella's top-left on each: its shaft ends in the back hand of the wet frames.
const UMBRELLA_AT = { urho: [-10, -8], adult: [-8, -14], kid: [-14, -14] };
const HEADS = { urho: [8, 22], adult: [4, 10], kid: [5, 10] };
// An actor in its looks: urho, a townsperson or a child.
function person(X, C, kind, name, o = {}) {
  const { run, S, look } = X, sp = S[look.acc === "umbrella" ? `${kind}Wet` : kind], k = look.hurry ? LOOKS.HURRY : 1;
  return C.actor(sp, name, {
    speed: (o.speed || 62) * k, cycle: (o.cycle || 520) / k,
    dress: (el) => {
      for (const item of o.wear || []) run.wear(el, S[wearOf(item, X.ctx)], null, null, wearOf(item, X.ctx));
      // no glow behind the hero: nothing round him that could pass for a halo
      LOOKS.dress(run, el, look, { umbrella: UMBRELLA_AT[kind], strips: { snow: S[`${kind}Snow`] }, glow: kind === "urho" ? 0 : 70, mouth: HEADS[kind] });
    },
  });
}
const hopperActor = (X, C) => C.actor(X.S.hopper, "grasshopper", { speed: 40, cycle: 360 });
// A figure comes onto leg L at x: dropped onto a card, faded in along the bottom edge.
const enter = (C, a, L, x, d) => (C.tied ? C.drop(a, L, x, d) : routeStepIn({ C, L }, a, x, d, 500, L.y, SIT));
// What a grasshopper's take-off or landing leaves: a mark in lying snow, a splash in a thaw.
function trace(X, x, y) {
  const { run, S, ctx } = X;
  if (thawOf(ctx)) puff(run, x, y - 2, { n: 6, spread: 16, colour: "#6fb4f5" });
  if (!snowLies(ctx)) return;
  const sp = S.mark, el = frameEl(sp, 0, 0, 0, { attrs: 'data-mark' });
  el.dataset.sfTied = "";
  el.style.transform = `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - 4)}px)`;
  run.stage.appendChild(el);
  X.bits.add(el);
  run.fx(el, [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 3200, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}
// One ring of the shout from the mouth (x, y), towards d: a thin arc round the
// mouth, growing as it goes; the next ones follow while it is still on its way.
const RING_MS = 900, RING_EVERY = 230;
function ring(X, x, y, d) {
  const { run, S, ctx } = X, sp = S.ring, far = reachOf(ctx), el = frameEl(sp, 0, 0, 0, { attrs: 'data-ring' });
  el.dataset.sfTied = "";
  const at = (q, o) => ({ opacity: o, transform: `translate(${Math.round(x + d * q - sp.w / 2)}px,${Math.round(y - sp.h / 2)}px) scale(${d * Math.min(1.9, q / RING_R)},${Math.min(1.9, q / RING_R)})` });
  Object.assign(el.style, at(14, 0));
  run.stage.appendChild(el);
  X.bits.add(el);
  run.fx(el, [at(14, 1), { ...at(14 + (far - 14) * 0.75, 1), offset: 0.75 }, at(far, 0)], { duration: RING_MS, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}
// A grasshopper goes: short hops to the end of its card (end: the last x it
// lands on; at most five, longer on a wide card), then one leap off it, faded
// out in the air beside it.
const HOP = 36;
async function hopOff(X, C, h, L, d, end) {
  const hop = Math.max(HOP, Math.abs(end - h.x) / 5);
  for (let k = 0; k < 5; k++) {
    C.pose(h, 1, d);
    await $(C.wait(90));
    const to = h.x + d * hop;
    if ((end - to) * d < -0.5) break;
    trace(X, h.x, L.y);
    await $(C.jump(h, to, L.y, 22, LEAP, 290));
    trace(X, to, L.y);
  }
  trace(X, h.x, L.y);
  C.pose(h, LEAP, d);
  const off = { x: end + d * 74, y: L.y + 34 };
  await $(C.move(h.el, arcFrames(h, off, 52, (x, y) => ({ ...C.at(h, x, y), opacity: Math.min(1, Math.max(0, (off.x - x) * d) / 26) })), 640));
}
// A cast scene: o as castPass takes it; the show's bits (marks, rings) go on a halt.
const scene = (X, o, script) => castPass(X.run, { side: X.side, stand: SIT, halt: () => { for (const el of X.bits) el.remove(); X.bits.clear(); }, ...o }, script);

// ---- the scenes
// The tale: the grasshoppers gather before the grapes; the man lands beside the
// vine, looks at the grapes, turns, plants his pitchfork and shouts until the
// last of them has hopped off the card, the farthest first, none touched.
async function shout(X) {
  const { run, S } = X, d0 = X.side, vine = vineOn(run), box = vine && firstBox(vine);
  const card = box && DECOR.forPass(run.owner).find((c) => c.el === box.card.el && c.room >= S.urho.h);
  const n = innerWidth < 600 ? 2 : 3;
  const on = card || edgeStage(), vx = card ? box.x + S.vine.w / 2 : d0 > 0 ? on.l + S.vine.w / 2 + 10 : on.r - S.vine.w / 2 - 10, at = shoutAt(on, vx, S.vine.w, n);
  const d = at.d, L = card ? cardLeg(card, d, 16) : edgeLeg(d);
  await scene(X, { legs: card ? [L] : null }, async (C) => {
    const prop = card ? null : await propOn(X, C, "vine", vx, vineFrameOf(X.ctx));
    const hoppers = at.hoppers.map(() => hopperActor(X, C));
    const landed = hoppers.map((h, i) => C.wait(i * 280).then((ok) => ok && enter(C, h, L, at.hoppers[i], -d)).then((ok) => { if (ok) { C.pose(h, SIT, -d); trace(X, at.hoppers[i], L.y); } return ok; }));
    for (const p of landed) await $(p);
    await $(C.wait(700));
    const man = person(X, C, "urho", "urho", { speed: 55, cycle: 600 });
    await $(enter(C, man, L, at.man, d));
    C.pose(man, SIT, -d);
    await $(C.wait(800));
    C.pose(man, SIT, d);
    await $(C.wait(300));
    // he plants the pitchfork
    C.pose(man, PLANT, d);
    await $(C.wait(420));
    C.pose(man, SIT, d);
    bob(run, man, [0, 3, 0], 220);
    puff(run, man.x + d * 18, man.y - 2, { n: 5, spread: 12, colour: "#c99a63" });
    await $(C.wait(650));
    const mouth = () => [man.x + d * MOUTH_AT[0], man.y - man.h + MOUTH_AT[1]];
    // each starts up, then hurries off
    const far = at.hoppers.length - 1, edge = d > 0 ? on.r - 12 : on.l + 12;
    let left = 0;
    const flee = async (h, i) => {
      await $(C.wait(450 + (far - i) * 420));
      await $(C.jump(h, h.x, L.y, 14, LEAP, 240));
      await hopOff(X, C, h, L, d, edge);
      left++;
    };
    // the shout: the mouth wide open, arc after arc, until they are gone
    const call = async () => {
      for (let k = 0; left <= far || k < 8; k++) {
        if (k % 2 === 0) C.pose(man, SHOUT + ((k / 2) % 2), d);
        ring(X, ...mouth(), d);
        await $(C.wait(RING_EVERY));
      }
    };
    await Promise.all([safe(call), ...hoppers.map((h, i) => safe(() => flee(h, i)))]);
    await $(C.wait(1));
    await $(C.hold([[man, PLEASED, d]], 1500));
    bob(run, man, [0, -3, 0, -3, 0], 700);
    await $(C.wait(800));
    // off the way they went: a few steps from the vine and a hop down
    await $(routeStepOut({ C, L }, man, d, 34));
    if (prop) await propOff(C, prop);
  });
}
// Morning: in their winter clothes, they put on purple and green.
async function colours(X) {
  const { run, S, ctx } = X, phone = innerWidth < 600;
  const legs = routeVia(run, { side: X.side, room: 48, max: 3, score: (ls) => Math.max(...ls.map((L) => Math.abs(L.x1 - L.x0))) });
  await scene(X, { legs }, async (C, legs) => {
    const R = legs || [edgeLeg(X.side)];
    let k = 0;
    R.forEach((L, i) => { if (Math.abs(L.x1 - L.x0) > Math.abs(R[k].x1 - R[k].x0)) k = i; });
    const M = OUTFITS.slice(0, phone ? 2 : 3).map((items) => ({ items, a: person(X, C, "adult", FOLK.name) })), gap = 34, L = R[k];
    const x = legs ? L.x0 + legDir(L) * Math.min(Math.abs(L.x1 - L.x0) - 4, Math.max(Math.abs(L.x1 - L.x0) * 0.65, gap * (M.length - 1) + 8)) : innerWidth / 2;
    const dress = async () => {
      for (let i = 0; i < 3; i++) {
        for (const m of M) {
          const item = m.items[i];
          if (!item) continue;
          C.wear(m.a, S[wearOf(item, ctx)], wearOf(item, ctx));
          const snow = m.a.el.querySelector('[data-look="snow"]');
          if (snow) snow.parentNode.appendChild(snow); // it lies on the hat, not under it
          bob(run, m.a, [0, -6, 0], 320);
          puff(run, m.a.x, m.a.y - m.a.h + 14, { n: 4, spread: 12, colour: item.includes("P") ? "#b98be6" : "#a6dc8e" });
          if (!(await C.wait(380))) return false;
        }
      }
      return C.hold(M.map((m) => [m.a, [CHEER, SIT]]), 1500, 380);
    };
    await groupPass(C, legs, M, { side: X.side, gap, stand: SIT, stops: [{ leg: k, x, action: dress }] });
  });
}
// Dawn: an early riser in purple and green stops by the vine and the town.
async function vineScene(X) {
  const { run, S } = X, vine = vineOn(run);
  townOn(run);
  const box = vine && firstBox(vine), to = box && routeToCard(run, box.card.el, X.side, { room: 48 });
  await scene(X, { legs: to ? to.legs : null }, async (C, legs) => {
    const R = legs || [edgeLeg(X.side)], k = to ? to.k : 0, L = R[k], d = legDir(L);
    const vx = to ? box.x + S.vine.w / 2 : innerWidth / 2, x = onLeg(L, vx - d * (S.vine.w / 2 + 8));
    const prop = to ? null : await propOn(X, C, "vine", vx, vineFrameOf(X.ctx));
    const M = [{ a: person(X, C, "adult", FOLK.name, { wear: OUTFITS[0], speed: 48 }) }];
    await groupPass(C, legs, M, { side: X.side, stand: SIT, stops: [{ leg: k, x, action: async () => {
      if (!(await C.wait(2200))) return false;
      bob(run, M[0].a, [0, -4, 0], 380);
      return C.hold([[M[0].a, CHEER]], 800);
    } }] });
    if (prop) await propOff(C, prop);
  });
}
// The parade: a truck in purple and green, the giant grasshopper on its
// trolley and children beating pots, along one card, over almost at once.
const PARADE_W = 160; // px a card needs; narrower: along the bottom edge
async function parade(X) {
  const { run, S, look } = X, phone = innerWidth < 600;
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= S.float.h && c.width >= PARADE_W);
  // not the vine's card while there is another
  const vine = propLive(run.urVine) && run.urVine.data.el, others = cards.filter((c) => c.el !== vine);
  const card = blankFirst((others.length ? others : cards).sort((a, b) => b.width - a.width || a.top - b.top), { w: S.float.w, up: S.float.h })[0];
  const L = card ? cardLeg(card, X.side, 14) : edgeLeg(X.side, 40), d = legDir(L), k = look.hurry ? LOOKS.HURRY : 1;
  await scene(X, { legs: card ? [L] : null }, async (C) => {
    const truck = C.actor(S.truck, "truck", { speed: 82 * k, cycle: 300, n: 2 });
    const float = C.actor(S.float, "giant-grasshopper", { speed: 82 * k, cycle: 300, n: 2 });
    const kids = Array.from({ length: phone ? 2 : 3 }, () => person(X, C, "kid", "kid", { speed: 82, cycle: 400 }));
    const list = [truck, float, ...kids];
    let back = 0;
    const lags = list.map((a, i) => { if (i) back += (list[i - 1].w + a.w) / 2 - (i === 1 ? 6 : 2); return (back / (82 * k)) * 1000; });
    await Promise.all(list.map((a, i) => safe(async () => {
      await $(C.wait(lags[i]));
      await routeStepIn({ C, L }, a, L.x0, d, 350, L.y, 0);
      if (kids.includes(a)) follow(run, a.el, breather(run, [0, 0], { every: 900, fx: (r, px0, py0) => puff(r, px0, py0 - 4, { n: 3, spread: 9, colour: "#f2c443" }) }), 150);
      await $(C.walk(a, L, L.x1));
      await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + d * 14, a.y), opacity: 0 }], 350));
      a.el.style.opacity = "0";
    })));
  });
}
// Dusk: in the hall, bowls of pale fish soup and flat bread on a long table.
async function soup(X) {
  const { run, S } = X, table = tableOn(run), box = table && firstBox(table), to = box && routeToCard(run, box.card.el, X.side, { room: 48 });
  const st = { on: true, prop: null };
  (async () => {
    while (st.on) {
      const b = to ? firstBox(table) : st.prop;
      if (b) rise(run, b.el, S.steam, (BOWLS[Math.floor(Math.random() * 3)] + 5) * 2, 8, { up: 16, ms: 1500, clear: true });
      if (!(await run.sleep(550))) return;
    }
  })();
  await scene(X, { legs: to ? to.legs : null }, async (C, legs) => {
    const R = legs || [edgeLeg(X.side)], k = to ? to.k : 0, L = R[k], d = legDir(L);
    if (!to) st.prop = await propOn(X, C, "table", innerWidth / 2);
    const M = OUTFITS.slice(0, innerWidth < 600 ? 2 : 3).map((wear) => ({ a: person(X, C, "adult", FOLK.name, { wear }) }));
    // one at each end of the table and a third beyond the far end
    const left = to ? box.x - 14 : innerWidth / 2 - 62, right = to ? box.x + S.table.w + 14 : innerWidth / 2 + 62;
    const xs = d > 0 ? [right, left, right + 34] : [left, right, left - 34];
    if (legs) stretchLeg(L, d > 0 ? Math.min(...xs) : Math.max(...xs), d > 0 ? Math.max(...xs) : Math.min(...xs), 16);
    const spots = M.map((m, i) => ({ leg: k, x: legs ? onLeg(L, xs[i]) : xs[i] }));
    await groupPass(C, legs, M, { side: X.side, stand: SIT, gap: 30, stops: [{ leg: k, x: spots[0].x, spots, indoor: true, action: async () => {
      M.forEach((m, i) => C.pose(m.a, SIT, spots[i].x < (left + right) / 2 ? 1 : -1));
      for (let t = 0; t < 8; t++) {
        bob(run, M[t % M.length].a, [0, 2, 0], 500);
        if (!(await C.wait(650))) return false;
      }
      return true;
    } }] });
    if (st.prop) await propOff(C, st.prop);
  });
  st.on = false;
}
// Night: the scarf on its peg; a grasshopper hops off, turns and cranes to
// look back in, then hops away off the end of the card.
async function peek(X) {
  const { run, S } = X, peg = pegOn(run), box = peg && firstBox(peg);
  const card = box && DECOR.forPass(run.owner).find((c) => c.el === box.card.el && c.room >= S.hopper.h), on = card || edgeStage();
  const px0 = card ? box.x + S.peg.w / 2 : X.side > 0 ? on.l + S.peg.w / 2 + 10 : on.r - S.peg.w / 2 - 10;
  const d = px0 < (on.l + on.r) / 2 ? 1 : -1, L = card ? cardLeg(card, d, 16) : edgeLeg(d);
  await scene(X, { legs: card ? [L] : null }, async (C) => {
    const prop = card ? null : await propOn(X, C, "peg", px0, pegFrameOf(X.ctx));
    const h = hopperActor(X, C), cl = (v) => Math.min(on.r - 16, Math.max(on.l + 16, v));
    const start = cl(px0 + d * 44);
    await $(enter(C, h, L, start, d));
    C.pose(h, SIT, d);
    await $(C.wait(900));
    for (let k = 1; k <= 3; k++) {
      const to = cl(start + d * k * 40);
      if (Math.abs(to - h.x) < 12) break;
      trace(X, h.x, L.y);
      await $(C.jump(h, to, L.y, 28, LEAP, 440));
      C.pose(h, SIT, d);
      trace(X, to, L.y);
      await $(C.wait(450));
    }
    C.pose(h, SIT, -d);
    await $(C.wait(900));
    C.pose(h, CRANE, -d);
    await $(C.wait(3200));
    C.pose(h, SIT, -d);
    await $(C.wait(900));
    await hopOff(X, C, h, L, d, d > 0 ? on.r - 12 : on.l + 12);
    if (prop) { await $(C.wait(700)); await propOff(C, prop); }
  });
  await run.sleep(1500);
}
const SCENES = { vine: vineScene, colours, shout, parade, soup, peek };

async function play(run, ctx) {
  const n = run.urSeq || 0;
  run.urSeq = n + 1;
  const X = { run, ctx, S: sprites(), look: LOOKS.of(ctx), side: n % 2 ? -1 : 1, bits: new Set() };
  if (!(await run.settle(900))) return;
  if (VINE_PHASES.includes(ctx.phase)) vineOn(run);
  await SCENES[sceneAt(ctx, n)](X);
}

defineSeason({
  id: "st-urhos-day-us",
  name: "St. Urho's Day",
  since: "0.3.4",
  aka: ["St. Urho Days", "Pyhän Urhon päivä"],
  cultures: ["usa"],
  date: DATE.fixed(3, 16),
  region: ["Finnish American communities", "Minnesota", "Michigan"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a townsperson", select: '[data-sf-actor="townsperson"]' },
    decor: { name: "the vine", id: "vine", min: 1 },
  },
  internals: { ART, sceneOf, sceneAt, snowLies, thawOf, shineOf, vineFrameOf, reachOf, pegFrameOf, wearOf, shoutAt, edgeStage, MIN_GAP, STEP, URHO, URHO_WET, ADULT_WET, KID_WET, UMBRELLA_AT, HOPPER, CRANE, LEAP, PLANT, SHOUT, PLEASED, FORK_X, OUTFITS },
});
} // end of the show's own code
}
