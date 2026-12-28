// Skyfolk 0.3.4, show file "sainte-catherine-fr": built from src/seasons/sainte-catherine-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "sainte-catherine-fr";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blank, blankFirst, byTop, cardLeg, cast, castPass, defineSeason, diaryMark, diaryOf, dots, evening, fadeIn, firstBox, follow, fr, frameHtml, glowHtml, grid, hl, inHand, inkCost, lampsLit, lazyArt, line, nod, out, puff, px, quietX, route, setFrame, settleIn, shadesOn, smallHours, snowTop, stamp, sway, sweat, wearFrame, windOf } = K;
{ // the show's own code
// sainte-catherine-fr: Sainte-Catherine (France, 25 November, with the day before): friends build a towering yellow and green hat, a young woman wears it with a smile among them, and a young tree is planted with a spade and trodden in (in frost it waits by the door)
//
// Two threads of equal weight, the planting leading if one must. The hat is
// a present from friends, worn with pride, and her friends share her joy: they
// smile and clap. The tree follows the gardeners' proverb that every wood
// takes root on this day, unless it is freezing: then it waits by the door,
// roots wrapped, the spade against the wall.
//
// No time of day is sourced, so the placing is the show's own:
//   24 November  rest (small hours: a bare card cone on the table, a cat
//                asleep), setout (dawn: a friend brings ribbons), make
//                (morning, afternoon: two friends round the table, the hat
//                grows with what is brought, then the basket fills), finish
//                (dusk, night: the little bird goes on top). The hat only
//                ever grows
//   25 November  wait (small hours: the hat on its stand, the cat), early
//                (dawn: a look at the young tree), crown (morning: the hat
//                is set on her head, once, and there are flowers; from then
//                on she walks by in it or her friends gather round her),
//                plant (afternoon: the tree goes in, once, and is trodden
//                down, she in her hat treading too; later passes tread it
//                again or walk by), evening (dusk, night: the hat on its
//                stand by the window, she and a friend by the tree in
//                lamplight; without cards she walks home in it)
// What the date has seen is kept (diary): how far the hat and the basket
// have got, the hat on her head, the flowers given, the tree planted (from
// then on it stays in the ground, whatever the weather does) and trodden in,
// the tree left by the door in a frost.
// Weather: rain, the planting goes ahead and the hat has an umbrella of its
// own; wind and storms, she holds it on with both hands; frost or snow, no
// planting; the friends wear the shared looks.

// ---- art
const SC_PAL = {
  ...PAL,
  Y: "#ffd51f", // hat yellow
  G: "#27a04b", // hat green
  h: "#82d977", // light green
  V: "#7b4f9e", // her plum coat
  q: "#5a3578", // coat shade
  P: "#f08fae", // pink (paper flowers, cheeks)
  c: "#2f9690", // teal cardigan
  C: "#e2735a", // coral jumper
  T: "#c3a26a", // burlap
  t: "#94753f", // burlap shade
  S: "#8a5d3b", // soil
  z: "#5e3d27", // soil shade
  Z: "#c3ccd4", // spade metal
  X: "#7f8b96", // metal shade
  W: "#b07d4a", // wood
  M: "#d9822b", // autumn leaf
  L: "#c9b533", // yellow-olive leaf
  F: "#ffdf8a", // lit glass
  D: "#3b4a7a", // dark glass
  Q: "#9a9a9a", // stone
  x: "#8b8580", // cat grey
  H: "#b9b2aa", // cat pale
};

// The hat, 22 × 23: a tower of yellow and green tiers, paper flowers, a
// little bird on top and ribbons hanging at both sides. Its brim is row 15.
const HAT = [
  "..........vvv.........",
  "..........vkvll.......",
  "......vv.vvvv.........",
  ".......vvvvv..........",
  ".......GG.yy..........",
  "......GhGPPPGG........",
  ".......YYPYPYY........",
  ".......YYPPPYY........",
  "......GGGGGGGGG.......",
  "..PP..YYYYYYYYY..nn...",
  ".PYYP.YYYYYYYYY.nYYn..",
  "..PP.GGGGGGGGGGG.nn...",
  "..h..GhGGhGGhGGG.h....",
  "....YYYYYYYYYYYYYY....",
  "...YYYYYYYYYYYYYYYY...",
  "YYYYYYYYYYYYYYYYYYYYYY",
  ".GGGGGGGGGGGGGGGGGGGG.",
  ".GY................YG.",
  ".GY................YG.",
  "..G................G..",
  ".YG................GY.",
  ".Y..................Y.",
  "..G................G..",
];
// The hat in the making: 0 a cone of yellow card with its first band, 1 the tiers, 2
// with flowers, 3 finished but for the bird, 4 finished (HAT).
const BLANK22 = ".".repeat(22);
const HAT_STAGES = [
  [...Array(8).fill(BLANK22), "..........YY..........", ".........YYYY.........", ".........YYYY.........", "........YYYYYY........", "........GGGGGG........", ".......YYYYYYYY.......", ".......YYYYYYYY.......", "......YYYYYYYYYY......", "....YYYYYYYYYYYYYY....", ...Array(6).fill(BLANK22)],
  HAT.map((r, y) => (y < 4 || y > 16 ? BLANK22 : r.replace(/[Phn]/g, (ch) => (ch === "h" ? "G" : y >= 9 && y <= 12 ? "." : "Y")))),
  HAT.map((r, y) => (y < 4 || y > 16 ? BLANK22 : r)),
  HAT.map((r, y) => (y < 4 ? BLANK22 : r)),
  HAT,
];

// The young woman, 22 wide, 33 rows (40 in rain, for the hat's umbrella).
// Her body is 14 wide at x 4, facing right. Frames: 0–3 walk, 4 jump, 5
// slip, 6 smile, 7 hands on the hat, 8–9 treading the earth, 10 taking
// flowers, 11 both arms up (joy), 12 reaching to the tree.
const WEARER_POSES = [
  { legs: "a" }, { legs: "b" }, { legs: "a" }, { legs: "b" }, { legs: "tuck", arms: "out" }, { legs: "splay", arms: "out" },
  {}, { arms: "hold" }, { legs: "lift" }, { legs: "stamp" }, { arms: "take" }, { arms: "hold" }, { arms: "take" },
];
const LEGS = {
  a: [[5, 15], [5, 16], [8, 15], [8, 16], [4, 17], [5, 17], [8, 17], [9, 17]],
  b: [[5, 15], [4, 16], [8, 15], [9, 16], [2, 17], [3, 17], [10, 17], [11, 17]],
  tuck: [[4, 15], [5, 15], [8, 15], [9, 15]],
  splay: [[4, 15], [9, 15], [3, 16], [10, 16], [1, 17], [2, 17], [11, 17], [12, 17]],
  lift: [[5, 15], [5, 16], [8, 15], [9, 15], [10, 15], [4, 17], [5, 17]],
  stamp: [[5, 15], [5, 16], [9, 15], [10, 16], [4, 17], [5, 17], [10, 17], [11, 17]],
};
// o: hat (worn), brolly (the hat's umbrella), grab (both hands on the brim,
// every frame, for the wind), rows (the sheet's height)
function wearer(pose, o) {
  const H = o.rows, g = grid(22, H), top = H - 18, P = (x, y, ch) => px(g, x + 4, y + top, ch);
  const row = (x0, x1, y, ch) => hl(g, x0 + 4, x1 + 4, y + top, ch);
  if (o.brolly) {
    // a small umbrella held over the hat, its shaft going down to her hand
    const u = H - 40;
    [[8, 13], [4, 17], [2, 19], [0, 21]].forEach(([a, b], i) => hl(g, a, b, u + 1 + i, i === 3 ? "u" : "v"));
    for (let x = 0; x < 22; x += 3) px(g, x, u + 5, "u");
    for (let y = u + 5; y < top + 10; y++) px(g, 20, y, "Z");
  }
  // hair and face
  row(4, 9, 0, "b"); row(3, 10, 1, "b"); row(2, 11, 2, "b");
  for (let y = 3; y <= 6; y++) { row(2, 3, y, "b"); row(10, 11, y, "b"); row(4, 9, y, "s"); }
  P(1, 5, "b"); P(1, 6, "b"); P(12, 6, "b");
  P(5, 3, "k"); P(8, 3, "k"); P(4, 4, "P"); P(9, 4, "P");
  P(5, 5, "d"); P(8, 5, "d"); row(6, 7, 6, "d");
  row(5, 8, 7, "n"); P(6, 8, "n"); P(7, 8, "n");
  // the coat
  row(4, 4, 7, "V"); row(9, 9, 7, "V"); row(3, 5, 8, "V"); row(8, 10, 8, "V");
  for (let y = 9; y <= 10; y++) row(4, 9, y, "V");
  row(4, 9, 11, "q"); row(3, 10, 12, "V"); row(2, 11, 13, "V"); row(2, 11, 14, "V");
  for (const [x, y] of LEGS[pose.legs || "a"]) P(x, y, y >= 17 || (pose.legs === "tuck") ? "k" : "s");
  const arm = (list, hand) => { for (const [x, y] of list) P(x, y, "q"); P(hand[0], hand[1], "s"); };
  const arms = o.grab && !o.brolly ? "hold" : pose.arms || "down";
  if (arms === "hold") {
    arm([[2, 9], [1, 8], [0, 7], [0, 6], [0, 5], [0, 4]], [0, 3]); P(0, 2, "s");
    arm([[11, 9], [12, 8], [13, 7], [13, 6], [13, 5], [13, 4]], [13, 3]); P(13, 2, "s");
  } else if (arms === "out") {
    arm([[2, 9], [1, 9], [0, 9]], [-1, 9]); arm([[11, 9], [12, 9], [13, 9]], [14, 9]);
  } else {
    arm([[3, 9], [2, 10], [2, 11]], [2, 12]);
    if (o.brolly) arm([[10, 9], [11, 10], [12, 10], [13, 10], [14, 9], [15, 9]], [16, 9]);
    else if (arms === "take") arm([[10, 9], [11, 10], [12, 10], [13, 10]], [14, 10]);
    else arm([[10, 9], [11, 10], [11, 11]], [11, 12]);
  }
  let rows = out(g);
  if (o.hat) rows = stamp(rows, HAT, 0, H - 33);
  // the hands on the brim lie over the hat
  if (arms === "hold" && o.hat) rows = dots(rows, [[4, top + 1, "s"], [4, top + 2, "s"], [5, top + 1, "s"], [17, top + 1, "s"], [17, top + 2, "s"], [16, top + 1, "s"]]);
  return rows;
}
const wornSheet = (o) => WEARER_POSES.map((p) => wearer(p, o));

// The friends, 14 × 19, facing right. Frames: 0–3 walk, 4 jump, 5 slip, 6
// smile, 7 laugh (the hat's making only), 8 hold out, 9 arms up, 10 stoop, 11 dig (push), 12 dig
// (lift), 13 tread, 14 hands together, 15–16 walk holding out, 17 hands apart
// (14 and 17: clapping).
const FRIEND_POSES = [
  { legs: "a" }, { legs: "b" }, { legs: "a" }, { legs: "b" }, { legs: "tuck", arms: "up" }, { legs: "splay", arms: "out" },
  {}, { laugh: true, arms: "warm" }, { arms: "fwd" }, { arms: "up" }, { stoop: true, arms: "low" },
  { stoop: true, arms: "low", legs: "b" }, { arms: "fwd", legs: "b" }, { legs: "lift" }, { arms: "warm" },
  { arms: "fwd", legs: "a" }, { arms: "fwd", legs: "b" }, { arms: "apart" },
];
function friend(who, pose) {
  const g = grid(14, 19), s = pose.stoop ? 2 : 0, P = (x, y, ch) => px(g, x, y, ch);
  const row = (x0, x1, y, ch) => hl(g, x0, x1, y, ch);
  const X = pose.stoop ? 1 : 0, U = (x, y, ch) => P(x + X, y + s, ch), R = (x0, x1, y, ch) => row(x0 + X, x1 + X, y + s, ch);
  R(5, 8, 0, who.hair); R(4, 9, 1, who.hair);
  for (let y = 2; y <= 5; y++) { R(4, 9, y, "s"); U(3, y, who.hair); if (who.long) U(10, y, who.hair); }
  if (who.long) { U(3, 6, who.hair); U(10, 6, who.hair); U(2, 5, who.hair); }
  if (who.bun) { U(2, 1, who.hair); U(1, 1, who.hair); U(2, 2, who.hair); U(1, 2, who.hair); }
  R(4, 9, 2, who.hair); U(9, 2, "s"); U(8, 2, "s");
  if (pose.laugh) { U(5, 3, "a"); U(8, 3, "a"); R(6, 7, 4, "d"); R(6, 7, 5, "n"); } else { U(6, 3, "k"); U(8, 3, "k"); U(5, 4, "P"); U(9, 4, "P"); U(6, 5, "d"); U(9, 5, "d"); }
  R(5, 8, 6, "s");
  if (!pose.laugh) R(7, 8, 6, "d");
  for (let y = 7; y <= 12; y++) R(4, 9, y, who.top);
  R(6, 7, 7, "n");
  const t = who.legs;
  row(4, 9, 13 + (s ? 1 : 0), t);
  const L = {
    a: [[5, 14], [5, 15], [5, 16], [8, 14], [8, 15], [8, 16], [4, 17], [5, 17], [8, 17], [9, 17]],
    b: [[5, 14], [4, 15], [3, 16], [8, 14], [9, 15], [10, 16], [2, 17], [3, 17], [10, 17], [11, 17]],
    tuck: [[4, 14], [5, 14], [8, 14], [9, 14], [4, 15], [9, 15]],
    splay: [[4, 14], [9, 14], [3, 15], [10, 15], [2, 16], [11, 16], [1, 17], [2, 17], [11, 17], [12, 17]],
    lift: [[5, 14], [5, 15], [5, 16], [8, 14], [9, 14], [10, 14], [10, 15], [4, 17], [5, 17]],
  }[pose.legs || "a"];
  for (const [x, y] of L) P(x, y, y >= 17 ? "k" : t);
  const arm = (list, hand) => { for (const [x, y] of list) U(x, y, who.sleeve); U(hand[0], hand[1], "s"); };
  switch (pose.arms) {
    case "up": arm([[3, 8], [2, 7], [1, 6], [1, 5]], [1, 4]); arm([[10, 8], [11, 7], [12, 6], [12, 5]], [12, 4]); break;
    case "out": arm([[3, 8], [2, 8], [1, 8]], [0, 8]); arm([[10, 8], [11, 8], [12, 8]], [13, 8]); break;
    case "fwd": arm([[3, 8], [3, 9], [3, 10]], [3, 11]); arm([[10, 8], [10, 9], [11, 10], [12, 10]], [13, 10]); break;
    case "low": arm([[3, 8], [3, 9]], [3, 10]); arm([[10, 8], [11, 9], [11, 10], [12, 11]], [12, 12]); break;
    case "warm": arm([[3, 8], [4, 9], [5, 10]], [6, 10]); arm([[10, 8], [10, 9], [9, 10]], [8, 10]); break;
    case "apart": arm([[3, 8], [3, 9]], [4, 9]); arm([[10, 8], [10, 9]], [9, 9]); break;
    default: arm([[3, 8], [3, 9], [3, 10]], [3, 11]); arm([[10, 8], [10, 9], [10, 10]], [10, 11]);
  }
  return out(g);
}
const WHO_A = { hair: "a", long: true, top: "c", sleeve: "c", legs: "k" };
const WHO_B = { hair: "b", top: "u", sleeve: "u", legs: "a" }; // the gardener
const WHO_C = { hair: "d", bun: true, top: "C", sleeve: "C", legs: "u" };
const sheet = (who) => FRIEND_POSES.map((p) => friend(who, p));
const FRIEND_A = sheet(WHO_A), GARDENER = sheet(WHO_B), FRIEND_C = sheet(WHO_C);
// Where a friend's front hand is, frame by frame (art px).
const FRIEND_HAND = [[10, 11], [10, 11], [10, 11], [10, 11], [12, 4], [13, 8], [10, 11], [8, 10], [13, 10], [12, 4], [13, 14], [13, 14], [13, 10], [10, 11], [8, 10], [13, 10], [13, 10], [9, 9]];

// The spade, 7 × 18, held upright: a grip, the shaft, the blade.
const SPADE = [".aaaaa.", ".a...a.", "..aaa..", "...W...", "...W...", "...W...", "...W...", "...W...", "...W...", "...W...", "...W...", "..XXX..", ".ZZZZX.", ".ZZZZX.", ".ZZZZX.", ".ZZZZX.", ".ZZZZX.", "..ZZX.."];
// The spade leaning on the wall, 10 × 24.
const LEAN = (() => {
  const g = grid(10, 24);
  hl(g, 0, 4, 0, "a"); px(g, 0, 1, "a"); px(g, 4, 1, "a"); hl(g, 1, 3, 2, "a");
  for (let y = 3; y <= 16; y++) px(g, 2 + Math.round(((y - 3) * 4) / 13), y, "W");
  hl(g, 5, 7, 17, "X");
  for (let y = 18; y <= 22; y++) { hl(g, 5, 8, y, "Z"); px(g, 9, y, "X"); }
  hl(g, 6, 8, 23, "Z");
  return out(g);
})();

// The young tree, 16 wide: a straight trunk, upright branches, the last
// leaves. Frames of SAPLING: 0 its roots wrapped in burlap, tied with twine.
const CROWN = [
  ".......a........",
  "..LL...a...MM...",
  ".LLaL..a..MaMM..",
  "..L.a..a..a.M...",
  ".....a.a.a......",
  ".MM...aaa....LL.",
  "MMaa...a...aaLLL",
  ".M..aa.a.aa..L..",
  "......aaa.......",
  "..LL...a....MM..",
  ".LLLa..a..aaMMM.",
  "..L..a.a.a...M..",
  "......aaa.......",
  ".......a........",
  ".......a........",
  ".......a........",
];
const ROOTBALL = [
  ".....TTaTT......",
  "....TTTTTTTT....",
  "...tTTTTTTTTt...",
  "...nnnnnnnnnn...",
  "...TTtTTTTtTT...",
  "...tTTTnnTTTt...",
  "....TTTTTTTT....",
];
const SAPLING = [[...CROWN, ...ROOTBALL]];
const TREE = [[...CROWN, ".......a........", "......aaa......."]];

// The planting spot, 56 × 6, the hole in its middle: 0 the bare patch, 1 the
// first spadefuls out, 2 the hole with its heap, 3 the tree just in (the
// earth loose), 4 trodden down flat.
const BED = [0, 1, 2, 3, 4].map((f) => {
  const g = grid(56, 6), specks = (y, list, ch) => { for (const x of list) hl(g, x, x + 1, y, ch); };
  hl(g, 1, 54, 5, "S"); hl(g, 3, 52, 4, "S");
  specks(4, [6, 13, 19, 35, 42, 49], "z");
  if (f === 1) { hl(g, 25, 30, 4, "z"); hl(g, 36, 41, 3, "S"); hl(g, 38, 39, 2, "z"); }
  if (f === 2) { hl(g, 23, 32, 4, "z"); hl(g, 24, 31, 5, "z"); hl(g, 34, 44, 3, "S"); hl(g, 35, 43, 2, "S"); hl(g, 37, 41, 1, "S"); specks(2, [36, 40], "z"); }
  if (f === 3) { for (const [a, b] of [[7, 12], [17, 25], [29, 38], [43, 48]]) hl(g, a, b, 3, "S"); hl(g, 20, 23, 2, "S"); hl(g, 32, 35, 2, "S"); specks(3, [9, 19, 34, 45], "z"); }
  if (f === 4) specks(4, [9, 24, 31, 46], "z");
  return out(g);
});

// The door, 18 × 30: a stone frame, planks, a small pane, a step.
const DOOR = (() => {
  const g = grid(18, 30);
  for (let y = 2; y <= 27; y++) { hl(g, 1, 16, y, "Q"); hl(g, 3, 14, y, "W"); for (const x of [6, 9, 12]) px(g, x, y, "b"); }
  hl(g, 3, 14, 1, "Q"); hl(g, 3, 14, 2, "Q");
  hl(g, 6, 11, 6, "a"); for (let y = 7; y <= 10; y++) { hl(g, 6, 11, y, "v"); px(g, 6, y, "a"); px(g, 9, y, "a"); px(g, 11, y, "a"); } hl(g, 6, 11, 11, "a");
  px(g, 13, 17, "y"); px(g, 13, 18, "y");
  hl(g, 0, 17, 28, "Q"); hl(g, 0, 17, 29, "x");
  return out(g);
})();

// The window, 20 × 22, its sill: 0 by day, 1 dark panes, lit curtain.
const windowArt = (glass) => {
  const g = grid(20, 22);
  hl(g, 1, 18, 0, "W"); hl(g, 1, 18, 19, "W");
  for (let y = 1; y <= 18; y++) { px(g, 1, y, "W"); px(g, 18, y, "W"); px(g, 9, y, "W"); px(g, 10, y, "W"); hl(g, 2, 8, y, glass); hl(g, 11, 17, y, glass); }
  hl(g, 2, 17, 9, "W");
  for (let y = 1; y <= 16; y++) { const w = y < 10 ? 2 : 1; hl(g, 2, 1 + w, y, "n"); hl(g, 17 - w + 1, 17, y, "n"); }
  hl(g, 0, 19, 20, "a"); hl(g, 0, 19, 21, "a");
  return out(g);
};
const WINDOW = [windowArt("g"), windowArt("F")];
// The hat on its stand, 22 × 29: the hat over a wooden pole and feet.
const STAND = (() => {
  const g = grid(22, 29);
  for (let y = 16; y <= 26; y++) { px(g, 10, y, "a"); px(g, 11, y, "W"); }
  hl(g, 7, 14, 26, "a"); hl(g, 5, 16, 27, "a"); px(g, 4, 28, "a"); px(g, 17, 28, "a");
  return stamp(out(g), HAT, 0, 0);
})();

// A paper flower, 3 × 3, its middle yellow.
const paperFlower = (g, x, y, c) => { px(g, x + 1, y, c); hl(g, x, x + 2, y + 1, c); px(g, x + 1, y + 1, c === "Y" ? "d" : "Y"); px(g, x + 1, y + 2, c); };
// The table, 36 × 22: sheets of card, a ribbon roll and paper flowers at its
// ends (the hat stands between them), ribbons hanging over its edge.
const TABLE = (() => {
  const g = grid(36, 22);
  hl(g, 1, 8, 9, "Y"); hl(g, 27, 34, 9, "G"); hl(g, 28, 34, 8, "Y");
  paperFlower(g, 0, 5, "P"); paperFlower(g, 3, 6, "v");
  hl(g, 30, 34, 4, "G"); hl(g, 30, 34, 7, "G"); px(g, 30, 5, "G"); px(g, 34, 5, "G"); px(g, 30, 6, "G"); px(g, 34, 6, "G"); for (const y of [5, 6]) hl(g, 31, 33, y, "h");
  hl(g, 0, 35, 10, "W"); hl(g, 0, 35, 11, "W"); hl(g, 0, 35, 12, "b");
  for (let y = 13; y <= 21; y++) { hl(g, 1, 2, y, "b"); hl(g, 33, 34, y, "b"); }
  for (const [x, c, n] of [[4, "Y", 8], [6, "G", 6], [28, "P", 5], [30, "G", 8]]) for (let k = 0; k < n; k++) px(g, x + (k % 4 < 2 ? 0 : 1), 11 + k, c);
  return out(g);
})();
// The basket under it, 18 × 10, as full as what has been brought: 0 empty, 1
// ribbon rolls, 2 and 3 paper flowers on top.
const BASKET = [0, 1, 2, 3].map((n) => {
  const g = grid(18, 10);
  hl(g, 1, 16, 5, "W");
  for (let y = 6; y <= 9; y++) for (let x = 2 + (y > 8 ? 1 : 0); x <= 15 - (y > 8 ? 1 : 0); x++) px(g, x, y, (x + y) % 3 ? "T" : "t");
  if (n > 0) for (const [x, c] of [[3, "Y"], [11, "G"]]) { hl(g, x, x + 3, 3, c); hl(g, x, x + 3, 4, c); }
  if (n > 1) { paperFlower(g, 1, 2, "P"); paperFlower(g, 7, 2, "v"); }
  if (n > 2) { paperFlower(g, 13, 1, "P"); paperFlower(g, 4, 0, "n"); paperFlower(g, 10, 0, "Y"); }
  return out(g);
});

// Held in the hand: 0 a bunch of flowers in paper, 1 a bundle of ribbons.
const BUNCH = [[".P.v.Y.", "PYPvnvY", ".P.ePe.", "..eee..", "..nTn..", "...T..."], ["..Y.G..", ".YYGGY.", "GYGYGYG", ".GYGYY.", "..G.Y..", "..Y.G.."]];
// A lantern, 8 × 12.
const LANTERN = [["..aaaa..", "..a..a..", ".aaaaaa.", ".aFFFFa.", ".aFYYFa.", ".aFYYFa.", ".aFFFFa.", ".aFFFFa.", ".aaaaaa.", "..a..a..", ".aaaaaa.", "........"]];
// The cat, curled asleep, 16 × 9.
const CAT = [["................", "..........x.x...", "......xxxxxxxx..", "....xxHHxxxxxxx.", "...xxxxxxxxaxax.", "..xxxxxxxxxxxxx.", "..xHHHHxxxxHPHx.", "...xxxxHHHHHxx..", ".xxxxxxxxxxxx..."]];
// The cat up and about, 16 × 11, four steps.
const CAT_BODY = ["x...........x.x.", "x...........xxxx", "xx..........axax", ".xxxxxxxxxxxxxHx", "..xxxxxxxxxxxxx.", "..xxxxxxxxxxx...", "..xxHHHHHHxxx...", "..xxx....xxxx..."];
const CAT_WALK = [["..x.x....x.x....", "..x.x....x.x....", "..xx.xx..xx.xx.."], ["..x..x..x...x...", ".x...x..x....x..", ".xx..xx.xx...xx."]].flatMap((legs, i, all) => [[...CAT_BODY, ...legs], [...CAT_BODY, ...all[0]]]);

const ART = {
  wearerBare: { frames: wornSheet({ rows: 33 }), pal: SC_PAL },
  wearerHat: { frames: wornSheet({ rows: 33, hat: true }), pal: SC_PAL },
  wearerWind: { frames: wornSheet({ rows: 33, hat: true, grab: true }), pal: SC_PAL },
  rainBare: { frames: wornSheet({ rows: 40 }), pal: SC_PAL },
  rainHat: { frames: wornSheet({ rows: 40, hat: true, brolly: true }), pal: SC_PAL },
  friendA: { frames: FRIEND_A, pal: SC_PAL },
  gardener: { frames: GARDENER, pal: SC_PAL },
  friendC: { frames: FRIEND_C, pal: SC_PAL },
  hat: { frames: [HAT], pal: SC_PAL },
  stages: { frames: HAT_STAGES, pal: SC_PAL },
  spade: { frames: [SPADE], pal: SC_PAL },
  lean: { frames: [LEAN], pal: SC_PAL },
  sapling: { frames: SAPLING, pal: SC_PAL },
  tree: { frames: TREE, pal: SC_PAL },
  bed: { frames: BED, pal: SC_PAL },
  door: { frames: [DOOR], pal: SC_PAL },
  window: { frames: WINDOW, pal: SC_PAL },
  stand: { frames: [STAND], pal: SC_PAL },
  table: { frames: [TABLE], pal: SC_PAL },
  basket: { frames: BASKET, pal: SC_PAL },
  bunch: { frames: BUNCH, pal: SC_PAL },
  lantern: { frames: LANTERN, pal: SC_PAL },
  cat: { frames: CAT, pal: SC_PAL },
  catWalk: { frames: CAT_WALK, pal: SC_PAL },
};
// Snow on heads and on the young trees; shades for the heat (eyes screwed
// up in a laugh are brown).
const eyesAt = (f) => {
  for (let y = 0; y < f.length; y++) {
    const m = /s[ka](?:s|ss)[ka]s/.exec(f[y]);
    if (m) return [y, m.index + 1, m.index + m[0].length - 2];
  }
  return null;
};
for (const k of ["wearerBare", "wearerHat", "wearerWind", "rainBare", "rainHat", "friendA", "gardener", "friendC", "sapling", "tree", "catWalk"]) {
  ART[`${k}Snow`] = { frames: snowTop(ART[k].frames, { rel: true, maxRow: 2 }), ring: false, pal: SC_PAL };
}
for (const k of ["wearerBare", "wearerHat", "wearerWind", "rainBare", "rainHat", "friendA", "gardener", "friendC"]) {
  ART[`${k}Shades`] = { frames: shadesOn(ART[k].frames, eyesAt), ring: false, pal: SC_PAL };
}
const sprites = lazyArt(ART);
// Frame numbers.
const HER = { jump: 4, smile: 6, hold: 7, treadA: 8, treadB: 9, take: 10, joy: 11, reach: 12 };
const FR = { jump: 4, smile: 6, laugh: 7, give: 8, up: 9, stoop: 10, dig: 11, lift: 12, tread: 13, warm: 14, apart: 17 };

// ---- the story's choices (pure; unit-tested)
const SCENES = ["rest", "setout", "make", "finish", "wait", "early", "crown", "plant", "evening"];
function sceneOf(ctx) {
  const ph = ctx.phase, small = smallHours(ctx);
  if (ctx.part === "lead") return small ? "rest" : ph === "dawn" ? "setout" : ph === "dusk" || ph === "night" ? "finish" : "make";
  return small ? "wait" : ph === "dawn" ? "early" : ph === "morning" ? "crown" : ph === "dusk" || ph === "night" ? "evening" : "plant";
}
// Frost or snow: the young tree is not planted. Snow, sleet, or a measured
// temperature of 0 °C or below. The freezing band follows the felt
// temperature, which a wind can bring under zero over soft ground: it counts
// only where no temperature is known, or where the band does not come from
// the felt one at all (a preview that forces it).
function frostOf(ctx) {
  const known = Number.isFinite(ctx.temperature); // the card says NaN when it has none
  return ctx.family === "snow" || ctx.condition === "snowy-rainy" || (known && ctx.temperature <= 0)
    || (ctx.band === "freezing" && (!known || (typeof ctx.feelsLike === "number" && ctx.feelsLike > 3)));
}
// How far the hat gets (HAT_STAGES): from the scene's first stage, a step
// with each thing brought, to its last.
const GROWS = { rest: [0, 0], setout: [0, 0], morning: [0, 1], afternoon: [1, 2], finish: [3, 4] };
// How full the basket under the table gets (BASKET).
const FULL = BASKET.length - 1;
// One sequence. step: which pass of the window (0 first); seen: what the
// date has seen (diary): { stage, pile, worn, flowers, planted, trodden,
// waited }.
// → { scene, frost, planting (the tree goes in on this pass), planted (it
// stands in the ground), hands (she holds the hat: wind, storm), brolly (the
// hat's umbrella: rain), flowers (a friend brings her some: calm, dry
// weather, once a day), porch { sapling, spade }, bed (frame or null), stand,
// table (null or { stage, next (what this pass makes of it), pile, brings
// (trim: onto the hat; basket: into the basket; look: only a look), friends,
// cat }), bringer (who comes to the table), cat, lamp (lanterns outside),
// room (a room's light), crowning (this pass sets the hat on her head),
// round (she has it on and her friends gather round her; else she walks by) }
function plan(ctx, step = 0, seen = {}) {
  const scene = sceneOf(ctx), frost = frostOf(ctx), w = windOf(ctx), day = ctx.part !== "lead", crown = scene === "crown";
  const hands = w >= 2, brolly = !hands && (ctx.family === "rain" || ctx.family === "storm");
  // in the evening it is in the ground, unless a frost today kept it out
  const planted = day && (!!seen.planted || (scene === "evening" && !frost && !seen.waited));
  const planting = scene === "plant" && !frost && !planted;
  const [from, to] = GROWS[scene] || GROWS[ctx.phase] || GROWS.afternoon, stage = Math.max(seen.stage || 0, from);
  const friends = scene === "make" || scene === "finish", next = Math.max(stage, Math.min(to, stage + 1)), pile = seen.pile || 0;
  return {
    scene, frost, planting, planted, hands, brolly, flowers: !hands && !brolly && ctx.family !== "snow" && !seen.flowers,
    porch: { sapling: !planted, spade: true },
    bed: planted ? (seen.trodden || !seen.planted ? 4 : 3) : planting ? 0 : null,
    stand: scene === "wait" || scene === "early" || scene === "evening",
    table: day ? null : { stage, next, pile, brings: next > stage ? "trim" : pile < FULL ? "basket" : "look", friends, cat: scene === "rest" },
    // never one of the two at the table
    bringer: friends ? "gardener" : step % 2 ? "friendC" : "friendA",
    cat: scene === "wait",
    lamp: lampsLit(ctx),
    room: ctx.phase === "dusk" || ctx.phase === "night",
    crowning: crown && !seen.worn,
    round: crown && !!seen.worn && step % 2 === 0,
  };
}

// ---- the decorations
// All of them narrow and no taller than a tile (56 px) and the gap above it,
// so that they fit beside the words of the tile above.
const PORCH = { w: 72, h: 60 }, TREEBOX = { w: 64, h: 44 }, STANDBOX = { w: 72, h: 60 }, TABLEBOX = { w: 72, h: 60 }, SINK = 2;
// Along the porch (px): the door with its lantern, the spade, the young tree.
const AT = { lantern: 2, door: 0, spade: 26, sapling: 40 };
// The soil's width, and how far its end may run under the porch's tree.
const PLOT = 112, LAP = 12, EDGE = 3;
// A picture in a box as a part with a name (and a look: its frame).
const part = (k, sp, f, x, y, o = {}) => frameHtml(sp, f, x, y, { ...o, attrs: `data-k="${k}" data-v="${f}"` });
const lampPart = (...a) => `<div data-k="lamp">${glowHtml(...a)}</div>`;

// ---- where things stand
// What the core's measure of what is drawn above card c (c.ink) leaves out:
// the painted ground of a control that has something in it. Read from what it
// does have: an icon has a face or a badge round it; three or more icons of
// one size, evenly spaced on one line with no words between them, are a row
// of buttons, faces side by side; a bar with a knob on its end is a slider,
// its empty part running on to the card's side.
function facesOf(c) {
  const ink = (Array.isArray(c.ink) ? c.ink : []).filter((q) => q.k >= 1), rows = new Map(), faces = [];
  const W = (q) => q.r - q.l, H = (q) => q.b - q.t, mid = (q) => (q.t + q.b) / 2;
  for (const q of ink) {
    if (W(q) >= 12 && W(q) <= 32 && Math.abs(W(q) - H(q)) <= 2) {
      const k = `${Math.round(q.t)} ${Math.round(W(q))}`;
      rows.set(k, [...(rows.get(k) || []), q]);
      faces.push({ l: q.l - 8, r: q.r + 8, t: q.t - 8, b: q.b + 8, k: 0.5 });
    } else if (H(q) >= 3 && H(q) <= 48 && W(q) > H(q) && ink.some((n) => n !== q && W(n) <= 24 && W(n) < W(q) && Math.abs(mid(n) - mid(q)) <= 2 && (n.l + n.r) / 2 > q.r - 16 && n.l < q.r)) {
      const end = c.left + c.width - 12;
      if (end > q.r) faces.push({ l: q.r, r: end, t: q.t, b: q.b, k: 1 });
    }
  }
  for (const row of rows.values()) {
    row.sort((a, b) => a.l - b.l);
    const step = row.length > 2 ? row[1].l - row[0].l : 0, a = row[0], z = row[row.length - 1], half = (step - W(a)) / 2;
    if (!(half > 0) || row.some((q, i) => i && Math.abs(q.l - row[i - 1].l - step) > 3)) continue;
    if (ink.some((q) => !row.includes(q) && q.l > a.l && q.r < z.r && q.t < a.b && q.b > a.t)) continue;
    faces.push({ l: a.l - half, r: z.r + half, t: a.t - 11, b: a.b + 11, k: 1 });
  }
  return faces;
}
// Every place for a box w wide reaching up px above card c, at least edge px
// in from its sides → { all (what it covers there), free (would the core
// leave a box there?) }, one entry a px.
function placesOn(c, w, up, edge = EDGE, held = [], faces = facesOf(c)) {
  const x0 = c.left + edge, n = Math.max(0, Math.floor(c.width - 2 * edge - w) + 1), core = [], all = [];
  for (let i = 0; i < n; i++) { core.push(inkCost(c, x0 + i, w, up, held)); all.push(faces.length ? inkCost(c, x0 + i, w, up, [...held, ...faces]) : core[i]); }
  // the core slides a box to the least by its own measure: only those count
  const least = Math.min(...core) + 0.4;
  return { all, free: core.map((v) => v <= least) };
}
const PEOPLE = 0.5; // what people cover for a moment, against what stands there
// Cards something need px wide can stand on, those with a blank spot first.
function standable(cards, need, w, up) {
  const fit = byTop(cards, (c) => c.width >= need && c.top >= 0 && c.top < innerHeight * 0.85), high = fit.filter((c) => !(c.room < up));
  return blankFirst(high.length ? high : fit, { w, up });
}
// The home of the porch and, on the day (bed), of the tree beside it, on
// either side: the card and the places along it that cover least, the
// treading people counted in. on: stay on this card element.
// → { c, porch, tree (the middle of each, px from the card's left) } | null
function siteOf(cards, bed, on = null) {
  const up = PORCH.h - SINK, treeUp = TREEBOX.h - SINK, need = PORCH.w + 2 * EDGE + (bed ? PLOT - LAP : 0);
  let list = standable(cards.filter((c) => !on || c.el === on), need, PORCH.w, up), best = null;
  if (!list.length && on) list = standable(cards, need, PORCH.w, up);
  if (!list.length) return bed ? siteOf(cards, false, on) : null;
  for (const c of list) {
    const faces = facesOf(c), P = placesOn(c, PORCH.w, up, EDGE, [], faces), W = c.width;
    if (!bed) {
      P.all.forEach((k, i) => { if (P.free[i] && (!best || k < best.cost - 0.5)) best = { c, cost: k, porch: EDGE + i + PORCH.w / 2, tree: null }; });
      continue;
    }
    const at = (t, w, h) => inkCost(c, c.left + t - w / 2, w, h, faces);
    const T = [], lo = EDGE + PLOT / 2, hi = W - EDGE - PLOT / 2;
    for (let t = 0; t <= W; t++) T.push(t < lo || t > hi ? null : { tree: at(t, TREEBOX.w, treeUp), ...Object.fromEntries([1, -1].map((s) => [s, PEOPLE * (at(t + s * 44, 44, 66) + at(t - s * 34, 28, 38))])) });
    P.all.forEach((k, i) => {
      if (!P.free[i] || (best && k >= best.cost)) return;
      const x = EDGE + i, r = x + PORCH.w - LAP + PLOT / 2, l = x + LAP - PLOT / 2;
      for (let gap = 0; gap <= 130; gap++) for (const s of [-1, 1]) {
        const q = T[Math.round(s < 0 ? r + gap : l - gap)];
        if (!q) continue;
        const cost = k + q.tree + q[s] + gap * 0.4;
        if (!best || cost < best.cost - 0.5) best = { c, cost, porch: x + PORCH.w / 2, tree: Math.round(s < 0 ? r + gap : l - gap) };
      }
    });
  }
  return best;
}
const SHARE = 2100; // rather a card of its own than the porch's
// A place for the table or the hat's stand: the quietest, held kept clear
// of (what stands on the porch's card), beside: with room beside it for
// someone. → { c, x (its middle) } | null
function placeOf(cards, box, site, on = null, beside = 0) {
  const up = box.h - SINK, held = site ? [[site.porch, PORCH.w, PORCH.h], ...(site.tree != null ? [[site.tree, PLOT, TREEBOX.h]] : [])].map(([x, w, h]) => ({ l: site.c.left + x - w / 2, r: site.c.left + x + w / 2, t: site.c.top - h, b: site.c.top, k: 8 })) : [];
  let best = null;
  const list = standable(cards.filter((c) => !on || c.el === on), box.w + 2 * EDGE, box.w, up);
  for (const c of list.length || !on ? list : standable(cards, box.w + 2 * EDGE, box.w, up)) {
    const mine = site && c.el === site.c.el, faces = facesOf(c), P = placesOn(c, box.w, up, EDGE, mine ? held : [], faces);
    P.all.forEach((k, i) => {
      if (!P.free[i]) return;
      const x = c.left + EDGE + i, sides = beside ? [x - beside, x + box.w].filter((v) => v >= c.left - 14 && v + beside <= c.left + c.width + 14) : [];
      const cost = k + (mine ? SHARE : 0) + (beside ? PEOPLE * (sides.length ? Math.min(...sides.map((v) => inkCost(c, v, beside, 40, faces))) : 1500) : 0);
      if (!best || cost < best.cost - 0.5) best = { c, cost, x: EDGE + i + box.w / 2 };
    });
  }
  return best;
}
// Where people take their stand: the middle of 2 × half px along the card
// they are on, near x, covering least, off the boxes that stand there.
function roomFor(card, x, half, boxes, up = 66) {
  const lo = card.l, hi = card.r - 2 * half;
  if (hi <= lo) return (card.l + card.r) / 2;
  return quietX(card, Math.min(hi, Math.max(lo, x - half)), 2 * half, up, lo, hi, [...facesOf(card), ...boxes.map((b) => ({ l: b.x, r: b.x + b.w, t: card.top - b.h, b: card.top, k: 0.5 }))]).x + half;
}
// The side of x (1 or -1) where people reaching far px from it fit and cover least.
function sideOf(card, x, from, far) {
  const fits = (s) => (s > 0 ? card.r - x : x - card.l) >= far, faces = facesOf(card);
  const cost = (s) => inkCost(card, s > 0 ? x + from : x - far, far - from, 66, faces);
  if (fits(1) !== fits(-1)) return fits(1) ? 1 : -1;
  if (!fits(1)) return openSide(card, x);
  return cost(-1) < cost(1) - 0.5 ? -1 : 1;
}
// New data for a decoration: what comes fades in, what goes fades out, the
// rest stands still. Nothing when nothing changes.
function softly(run, d, patch, ms = 320) {
  if (!d || d.dead || Object.keys(patch).every((k) => d.data[k] === patch[k])) return;
  const old = new Map([...d.boxes].map(([c, b]) => [c, [...b.el.children].filter((e) => !("gone" in e.dataset))])), key = (e) => `${e.dataset.k}|${e.dataset.v || ""}`;
  Object.assign(d.data, patch);
  DECOR.redraw(d);
  for (const [c, b] of d.boxes) {
    const was = old.get(c) || [], now = [...b.el.children];
    if (!was.length || was[0].parentNode === b.el) continue;
    const had = new Set(was.map(key)), has = new Set(now.map(key));
    for (const e of now) if (!had.has(key(e))) run.fx(e, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-out" });
    for (const e of was.filter((x) => !has.has(key(x)))) {
      b.el.insertBefore(e, now.find((n) => n.dataset.k === e.dataset.k) || null);
      e.dataset.gone = "";
      run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: "ease-in", fill: "forwards" }).finished.then(() => e.remove(), () => e.remove());
    }
  }
}
// The weather a decoration is drawn in: the sequence's, not the moment's.
const airOf = (ctx) => ({ snow: ctx.family === "snow", wind: windOf(ctx) });
const leanWith = (box, k) => {
  const el = box.el.querySelector(`[data-k="${k}"]`);
  if (el && box.data.wind >= 2) sway(el, box.data.wind, { k: 0.5, origin: "50% 100%" });
};
function porchDecor(run, S, st) {
  return run.decorate({
    id: "sainte-catherine-porch", zone: "centre-top", inset: EDGE, w: PORCH.w, h: PORCH.h, sink: SINK, data: st.porch,
    pick: (cards, d) => {
      // once per measurement of the cards
      if (!st.site || !cards.includes(st.site.c)) st.site = siteOf(cards, st.day, st.site && st.site.c.el);
      if (!st.site) return [];
      d.at = st.site.porch / st.site.c.width;
      return [st.site.c];
    },
    draw: (box) => {
      const D = box.data, at = (k, sp, x) => part(k, sp, 0, x, box.h - sp.h);
      box.el.innerHTML = at("door", S.door, AT.door)
        + (D.spade ? at("spade", S.lean, AT.spade) : "")
        + (D.lantern ? lampPart(56, AT.lantern + 8, box.h - 14) + at("lantern", S.lantern, AT.lantern) : "")
        + (D.sapling ? at("sapling", S.sapling, AT.sapling) + (D.snow ? at("sapsnow", S.saplingSnow, AT.sapling) : "") : "");
      leanWith(box, "sapling");
    },
    grow: (box) => settleIn(run, box, { ms: 520 }),
  });
}
// The side of x with more of the card.
const openSide = (card, x) => (card.r - x >= x - card.l ? 1 : -1);
// The young tree's place beside the porch. Its box is the tree and its
// lantern; the soil runs out flat on both sides of it.
function bedDecor(run, S, st, porch) {
  return run.decorate({
    id: "sainte-catherine-bed", zone: "centre-top", inset: EDGE + (PLOT - TREEBOX.w) / 2, w: TREEBOX.w, h: TREEBOX.h, sink: SINK, data: st.bed, follow: porch,
    pick: (cards, d) => {
      const q = st.site;
      if (!q || q.tree == null || !cards.includes(q.c)) return [];
      d.at = q.tree / q.c.width;
      return [q.c];
    },
    draw: (box) => {
      const D = box.data, mid = box.w / 2, tx = mid - S.tree.w / 2, ty = box.h - S.tree.h - 4;
      // the lantern on the side away from the people
      const lx = sideOf(box.card, box.x + mid, 26, 82) > 0 ? 0 : box.w - S.lantern.w;
      box.el.innerHTML = (D.lamp ? lampPart(60, lx + 8, box.h - 16) : "")
        + part("bed", S.bed, D.frame, mid - S.bed.w / 2, box.h - S.bed.h)
        + (D.tree ? part("tree", S.tree, 0, tx, ty, { foot: true }) + (D.snow ? part("treesnow", S.treeSnow, 0, tx, ty) : "") : "")
        + (D.lamp ? part("lantern", S.lantern, 0, lx, box.h - S.lantern.h) : "");
      leanWith(box, "tree");
    },
    grow: (box) => fadeIn(box, 600),
  });
}
// The soil on the screen → { x, w, h, mid } | null.
const plotOf = (bed) => { const b = firstBox(bed); return b ? { x: b.x + b.w / 2 - PLOT / 2, w: PLOT, h: TREEBOX.h, mid: b.x + b.w / 2 } : null; };
const catHtml = (S, x, y) => part("cat", S.cat, 0, x, y, { foot: true });
// a sleeping cat breathes, slowly
const breathes = (run, box) => {
  const cat = box.el.querySelector('[data-k="cat"] img');
  if (cat) run.fx(cat.parentNode, [{ transform: "scale(1,1)" }, { transform: "scale(1.03,.94)" }, { transform: "scale(1,1)" }], { duration: 3600, iterations: Infinity, easing: "ease-in-out" });
};
// The pick of the table and the stand: their place (placeOf), kept in
// st[key] with its card, once per measurement.
const placed = (st, key, box, beside) => (cards, d) => {
  const was = st[key];
  if (!was || !cards.includes(was.c)) st[key] = placeOf(cards, box, st.site, was && was.c.el, beside);
  if (!st[key]) return [];
  d.at = st[key].x / st[key].c.width;
  return [st[key].c];
};
function standDecor(run, S, st) {
  return run.decorate({
    id: "sainte-catherine-stand", zone: "centre-top", inset: EDGE, w: STANDBOX.w, h: STANDBOX.h, sink: SINK, data: st.stand,
    pick: placed(st, "sAt", STANDBOX, 0),
    draw: (box) => {
      const D = box.data, win = S.window, stand = S.stand;
      box.el.innerHTML = (D.lamp ? lampPart(70, 20, box.h - 34) : "")
        + part("window", win, D.lamp ? 1 : 0, 0, box.h - win.h - 14)
        + part("stand", stand, 0, box.w - stand.w, box.h - stand.h)
        + (D.cat ? catHtml(S, 0, box.h - S.cat.h) : "");
      breathes(run, box);
    },
    grow: (box) => settleIn(run, box, { ms: 520 }),
  });
}
// The table with the two friends behind it (their frames in data.f) and the
// hat as far as it has got.
function tableDecor(run, S, st) {
  return run.decorate({
    id: "sainte-catherine-table", zone: "centre-top", inset: EDGE, w: TABLEBOX.w, h: TABLEBOX.h, sink: SINK, data: st.table,
    pick: placed(st, "tAt", TABLEBOX, 28),
    draw: (box) => {
      const D = box.data, t = S.table, hat = S.stages, y = box.h - t.h;
      const mate = (sp, x, f, k, flip) => frameHtml(sp, f, x, box.h - sp.h - 14, { attrs: `data-k="${k}"`, flip });
      box.el.innerHTML = (D.lamp ? lampPart(80, box.w / 2, box.h - 30) : "")
        + (D.friends ? mate(S.friendA, 0, D.f[0], "a") + mate(S.friendC, box.w - S.friendC.w, D.f[1], "c", true) : "")
        + part("table", t, 0, (box.w - t.w) / 2, y)
        + part("basket", S.basket, D.pile, (box.w - S.basket.w) / 2, box.h - S.basket.h)
        // the hat stands on the table top (row 10), its brim row 16 on it
        + part("hat", hat, D.stage, (box.w - hat.w) / 2, y + 22 - 34)
        + (D.cat ? catHtml(S, box.w - S.cat.w + 2, y + 22 - S.cat.h + 2) : "");
      breathes(run, box);
    },
    grow: (box) => settleIn(run, box, { ms: 520 }),
  });
}
const cardOf = (d) => { const b = firstBox(d); return b ? b.card : null; };

// ---- the people
const GLOW = 80;
function wearerSprite(S, ctx, P, hat) {
  const key = P.brolly ? (hat ? "rainHat" : "rainBare") : hat ? (P.hands ? "wearerWind" : "wearerHat") : "wearerBare";
  return { key, sp: S[key] };
}
// data-sf-actor names, written as name: "…" (the shared self-test reads them so)
const NAME = { wearer: { name: "catherinette" }, friend: { name: "friend" }, gardener: { name: "gardener" }, hat: { name: "hat" }, tree: { name: "young-tree" }, cat: { name: "cat" } };
function wearerOn(run, C, S, ctx, P, hat, D = null) {
  if (hat && D) diaryMark(D, "worn"); // seen with it on: it stays on
  const look = LOOKS.of(ctx), { key, sp } = wearerSprite(S, ctx, P, hat);
  return C.actor(sp, NAME.wearer.name, {
    // bareheaded she has the friends' umbrella; the hat comes with its own
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: hat ? undefined : [14, sp.h - 50], strips: { snow: S[`${key}Snow`], shades: S[`${key}Shades`] }, glow: GLOW, mouth: [8, sp.h - 26], brow: [8, sp.h - 28] }),
  });
}
// Out of sight in a moment, then gone.
const fadeAway = (run, el, ms = 300) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
const fadeUp = (run, el, ms = 300) => run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms });
// The hat goes on: her sheet with it comes up under the hat that has just
// landed (its umbrella with it, in rain), then takes the bare one's place.
async function crownHer(run, C, S, ctx, P, a) {
  const { key, sp } = wearerSprite(S, ctx, P, true), over = C.wear(a, sp, "crown");
  a.strips[0].after(over);
  const snow = a.el.querySelector('[data-look="snow"]'), shades = a.el.querySelector('[data-look="shades"]');
  if (snow) await $(C.move(snow, [{ opacity: 1 }, { opacity: 0 }], 160));
  await $(C.move(over, [{ opacity: 0 }, { opacity: 1 }], 320));
  a.strips = a.el.querySelectorAll("img.st");
  C.swap(a, sp);
  over.remove();
  a.strips = a.el.querySelectorAll("img.st");
  if (shades) shades.src = S[`${key}Shades`].url;
  if (snow) { snow.src = S[`${key}Snow`].url; snow.style.opacity = ""; fadeUp(run, snow); }
}
function friendOn(run, C, S, ctx, who, name, umbrella = true) {
  const look = LOOKS.of(ctx);
  return C.actor(S[who], name, {
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: umbrella ? [6, -10] : undefined, strips: { snow: S[`${who}Snow`], shades: S[`${who}Shades`] }, glow: GLOW, mouth: [6, 14] }),
  });
}
const FLOWERS = 0, RIBBONS = 1; // frames of S.bunch
// What a friend's front hand holds, as an overlay on it (frame f).
function inHand(run, S, a, f, what = FLOWERS) {
  const [x, y] = FRIEND_HAND[f], sp = S.bunch;
  return wearFrame(a.el, sp, (x + 1) * 2 - sp.w / 2, (y + 1) * 2 - sp.h + 4, "bunch", what);
}

// ---- the stage: a leg along the card of el (null: along the bottom edge)
const stageFor = (card, side) => (card ? [cardLeg(card, side, 14)] : null);
const clampX = (card, x, m = 16) => Math.min(card.r - m, Math.max(card.l + m, x));
const HATTED = 25; // half the hat's width, px

// Scripts below: every step stops the scene (STOP) once the window is over.
// Into the scene: dropped on the card at x, facing d.
const into = (C, leg, a, x, d) => $(C.drop(a, leg, x, d));
const away = (C, a, d) => C.exit(a, d);
const pose = (C, a, f, d) => C.pose(a, f, d);
const clap = async (C, list, ms) => $(C.hold(list.map((a) => [a, [FR.warm, FR.apart], a.d]), ms, 260));

// Several actors moved together, each to its [x, y] → when all are there.
const together = (C, list, ms, easing = "ease-in-out") => $(Promise.all(list.map(([a, x, y]) => {
  const from = C.at(a, a.x, a.y);
  a.x = x;
  a.y = y;
  return C.move(a.el, [from, C.at(a, x, y)], ms, easing);
})).then((r) => r.every(Boolean)));
// The hat is set on her head: from a friend's hands, lifted, over her, down.
async function setHat(run, C, S, ctx, P, leg, D, her, a) {
  const x = her.x, y = leg.y, home = a.x, s = x > home ? 1 : -1, hat = C.actor(S.hat, NAME.hat.name);
  C.place(hat, home + s * 20, y - 14, -s);
  C.pose(hat, 0, -s);
  hat.el.style.opacity = "0";
  pose(C, a, FR.give, s);
  await $(C.move(hat.el, [{ ...C.at(hat, hat.x, hat.y), opacity: 0 }, { ...C.at(hat, hat.x, hat.y), opacity: 1 }], 500));
  await $(C.wait(700));
  const umbrella = her.el.querySelector('[data-look="umbrella"]');
  if (umbrella) fadeAway(run, umbrella);
  pose(C, a, FR.up, s);
  await together(C, [[hat, home + s * 10, y - 32]], 450);
  await together(C, [[a, x - s * 25, y], [hat, x, y - 36]], 700);
  await together(C, [[hat, x, y - 20]], 600);
  // on her head, for the rest of the day
  diaryMark(D, "worn");
  pose(C, a, FR.give, s);
  await crownHer(run, C, S, ctx, P, her);
  hat.el.remove();
  puff(run, x, y - her.h + 14, { n: 5, spread: 22, colour: SC_PAL.Y, dy: 10 });
  await $(C.walk(a, leg, home));
  pose(C, a, FR.smile, s);
}
// Morning: her friends round her. On the first pass the hat is set on her
// head; later (P.round) she comes with it on. They clap, she turns to show
// it, and once that day a friend gives her flowers.
async function gather(run, C, S, ctx, P, leg, D, spot) {
  const card = leg.c, x = clampX(card, spot, HATTED), hers = P.hands ? HER.hold : HER.smile;
  const her = wearerOn(run, C, S, ctx, P, !P.crowning, D);
  const a = friendOn(run, C, S, ctx, "friendA", NAME.friend.name);
  const b = friendOn(run, C, S, ctx, "friendC", NAME.friend.name);
  const left = clampX(card, x - 46), right = clampX(card, x + 46);
  await into(C, leg, a, left, 1);
  await into(C, leg, her, x, 1);
  pose(C, her, P.crowning ? HER.smile : hers, -1);
  const bunch = P.flowers ? inHand(run, S, b, FR.give) : null;
  if (bunch) b.carry = 15;
  await into(C, leg, b, right, -1);
  pose(C, b, bunch ? FR.give : FR.smile, -1);
  if (P.crowning) await setHat(run, C, S, ctx, P, leg, D, her, a);
  pose(C, her, hers, -1);
  await clap(C, bunch ? [a] : [a, b], 1500);
  // a turn to show it, and the flowers
  pose(C, her, hers, 1);
  await $(C.wait(1100));
  if (bunch) {
    bunch.remove();
    b.carry = 0;
    diaryMark(D, "flowers");
    pose(C, her, HER.take, 1);
    wearFrame(her.el, S.bunch, (19 + 1) * 2 - S.bunch.w / 2, her.h - (33 - 25) * 2 - 8, "bunch");
  } else if (!P.crowning) {
    await $(C.walk(her, leg, x + 8, 40));
    pose(C, her, hers, -1);
    await $(C.wait(700));
  }
  await clap(C, [a, b], 2200);
  pose(C, her, bunch ? HER.take : P.hands ? HER.hold : HER.joy, 1);
  await $(C.wait(1000));
  await $(Promise.all([away(C, b, 1), C.wait(150).then((ok) => ok && away(C, her, 1)), C.wait(300).then((ok) => ok && away(C, a, 1))]));
}
// Later passes: she comes by wearing it, friends at her side.
async function parade(run, C, S, ctx, P, leg, D, spot, side) {
  const card = leg.c, d = side, x = Math.min(card.r - 78, Math.max(card.l + 78, spot));
  const her = wearerOn(run, C, S, ctx, P, true, D);
  const a = friendOn(run, C, S, ctx, "friendA", NAME.friend.name);
  const b = friendOn(run, C, S, ctx, "friendC", NAME.friend.name);
  await into(C, leg, a, clampX(card, x - d * 18), d);
  await into(C, leg, her, clampX(card, x - d * 64, HATTED), d);
  await $(Promise.all([C.walk(a, leg, x + d * 46), C.walk(her, leg, x)]));
  await into(C, leg, b, x - d * 46, d);
  pose(C, a, FR.smile, -d);
  pose(C, her, P.hands ? HER.hold : HER.joy, d);
  await clap(C, [a, b], 2400);
  pose(C, a, FR.smile, -d);
  pose(C, b, FR.smile, d);
  pose(C, her, P.hands ? HER.hold : HER.smile, -d);
  await $(C.wait(1400));
  await $(Promise.all([away(C, a, d), C.wait(300).then((ok) => ok && away(C, her, d)), C.wait(700).then((ok) => ok && away(C, b, d))]));
}
// Afternoon: the young tree goes in, and they tread the earth down. The
// gardener digs from the far side of the hole, a friend brings the tree from
// the door; once it is in he puts the spade back and stays by the door. She
// treads on the door's side, the friend on the other, the tree in view
// between them. Planted before today (P.planted): only the treading.
async function planting(run, C, S, ctx, P, leg, st, D, porch, bedD) {
  const bed = plotOf(bedD);
  const card = leg.c, pb = firstBox(porch), hole = bed.mid;
  const wall = pb.x + AT.spade + 1, stood = pb.x + AT.sapling + S.sapling.w / 2, s = stood > hole ? 1 : -1;
  const man = friendOn(run, C, S, ctx, "gardener", NAME.gardener.name, false);
  const mate = friendOn(run, C, S, ctx, "friendA", NAME.friend.name);
  const her = wearerOn(run, C, S, ctx, P, true, D);
  const comes = async () => {
    await into(C, leg, her, clampX(card, pb.x + AT.door + 19, HATTED), -s);
    await $(C.walk(her, leg, clampX(card, hole + s * 44, HATTED)));
    pose(C, her, HER.smile, -s);
  };
  if (P.planted) {
    await into(C, leg, man, wall, -s);
    await into(C, leg, mate, clampX(card, hole - s * 34), s);
    await comes();
  } else {
    await into(C, leg, man, wall, 1);
    // the spade comes off the wall
    softly(run, porch, { spade: false });
    const spade = wearFrame(man.el, S.spade, 18, man.h - S.spade.h, "spade");
    fadeUp(run, spade);
    const putBack = async () => {
      await $(C.walk(man, leg, wall));
      pose(C, man, FR.smile, 1);
      softly(run, porch, { spade: true });
      await $(C.move(spade, [{ opacity: 1 }, { opacity: 0 }], 320));
      spade.remove();
      pose(C, man, FR.smile, -s);
    };
    await $(C.wait(320));
    await $(C.walk(man, leg, clampX(card, hole - s * 30)));
    for (let i = 0; i < 3; i++) {
      pose(C, man, FR.dig, s);
      await $(C.wait(380));
      pose(C, man, FR.lift, s);
      if (i !== 1) softly(run, bedD, { frame: i ? 2 : 1 }, 240);
      puff(run, hole, leg.y - 6, { n: 4, spread: 10, colour: ctx.family === "rain" ? SC_PAL.v : SC_PAL.S, dy: -8 });
      await $(C.wait(360));
    }
    pose(C, man, FR.smile, s);
    // the young tree from the door, just as it stood there
    const from = clampX(card, stood + s * 18), carried = (to) => {
      const x0 = mate.x, t0 = tree.x, ms = (Math.abs(to - x0) / mate.speed) * 1000;
      C.pose(mate, { from: 15, n: 2, ms: 240 }, -s);
      mate.x = to;
      tree.x += to - x0;
      return $(Promise.all([C.move(mate.el, [C.at(mate, x0, mate.y), C.at(mate, to, mate.y)], ms), C.move(tree.el, [C.at(tree, t0, tree.y), C.at(tree, tree.x, tree.y)], ms)]).then((r) => r.every(Boolean)));
    };
    let tree = null;
    if (!frostOf(run.ctx())) {
      await into(C, leg, mate, from, -s);
      pose(C, mate, FR.give, -s);
      tree = C.actor(S.sapling, NAME.tree.name);
      C.place(tree, stood, leg.y, 1);
      st.porch.sapling = false;
      DECOR.redraw(porch);
      tree.y = leg.y - 8;
      await $(C.move(tree.el, [C.at(tree, stood, leg.y), C.at(tree, stood, leg.y - 8)], 260));
      await carried(hole + s * 34);
      pose(C, mate, FR.give, -s);
    }
    // a frost or snow that has come meanwhile: the tree goes back to the door
    if (frostOf(run.ctx())) {
      if (tree) {
        await carried(from);
        pose(C, mate, FR.give, -s);
        await $(C.move(tree.el, [C.at(tree, tree.x, leg.y - 8), C.at(tree, tree.x, leg.y)], 260));
        st.porch.sapling = true;
        DECOR.redraw(porch);
        tree.el.remove();
        pose(C, mate, FR.smile, -s);
      }
      await putBack();
      await $(C.wait(900));
      return void (await $(Promise.all([away(C, man, s), tree ? away(C, mate, s) : true])));
    }
    await $(C.lob(tree, hole, leg.y - 2, 22, { up: 500, down: 450 }));
    // in the ground, for the rest of the day
    diaryMark(D, "planted");
    pose(C, mate, FR.smile, -s);
    softly(run, bedD, { frame: 3, tree: true });
    await $(C.move(tree.el, [{ ...C.at(tree, hole, leg.y - 2), opacity: 1 }, { ...C.at(tree, hole, leg.y + 6), opacity: 0 }], 320));
    tree.el.remove();
    // she comes out of the door in her hat
    await Promise.all([putBack(), $(C.walk(mate, leg, clampX(card, hole - s * 34))).then(() => pose(C, mate, FR.smile, s)), $(C.wait(700)).then(comes)]);
  }
  for (let i = 0; i < 8; i++) {
    pose(C, her, i % 2 ? HER.treadB : HER.treadA, -s);
    pose(C, mate, i % 2 ? FR.smile : FR.tread, s);
    puff(run, i % 2 ? her.x : mate.x, leg.y - 3, { n: 3, spread: 14, colour: SC_PAL.S, dy: -3 });
    await $(C.wait(400));
  }
  diaryMark(D, "trodden");
  softly(run, bedD, { frame: 4 });
  pose(C, her, P.hands ? HER.hold : HER.joy, -s);
  await clap(C, [man, mate], 2000);
  pose(C, man, FR.smile, -s);
  pose(C, mate, FR.smile, s);
  pose(C, her, P.hands ? HER.hold : HER.smile, -s);
  await $(C.wait(1200));
  await $(Promise.all([away(C, mate, s), C.wait(150).then((ok) => ok && away(C, her, s)), C.wait(300).then((ok) => ok && away(C, man, s))]));
}
// In a frost: they look after the young tree, by the door or, planted
// earlier, in the ground (at tx).
async function keeping(run, C, S, ctx, P, leg, D, tx) {
  const card = leg.c, s = sideOf(card, tx, 20, 88);
  const her = wearerOn(run, C, S, ctx, P, true, D);
  const man = friendOn(run, C, S, ctx, "gardener", NAME.gardener.name);
  await into(C, leg, man, clampX(card, tx + s * 62), -s);
  await $(C.walk(man, leg, clampX(card, tx + s * 34)));
  await into(C, leg, her, clampX(card, tx + s * 64, HATTED), -s);
  pose(C, her, P.hands ? HER.hold : HER.smile, -s);
  pose(C, man, FR.stoop, -s);
  await $(C.wait(1500));
  pose(C, man, FR.warm, -s);
  await $(C.wait(1500));
  pose(C, man, FR.smile, s);
  nod(run, man, 600);
  await $(C.wait(700));
  pose(C, her, P.hands ? HER.hold : HER.joy, -s);
  await clap(C, [man], 1800);
  await $(Promise.all([away(C, her, s), C.wait(150).then((ok) => ok && away(C, man, s))]));
}
// Dawn: a friend looks in on the young tree.
async function early(run, C, S, ctx, P, leg, tx) {
  const card = leg.c, s = sideOf(card, tx, 18, 46);
  const man = friendOn(run, C, S, ctx, "gardener", NAME.gardener.name);
  await into(C, leg, man, clampX(card, tx + s * 90), -s);
  await $(C.walk(man, leg, clampX(card, tx + s * 32), 45));
  pose(C, man, FR.stoop, -s);
  await $(C.wait(1600));
  pose(C, man, FR.smile, s);
  nod(run, man, 600);
  await $(C.wait(1400));
  pose(C, man, FR.smile, -s);
  await $(C.wait(1600));
  await away(C, man, s);
}
// Dusk and night: she and a friend by the tree in the lamplight.
async function evening(run, C, S, ctx, P, leg, tx) {
  const card = leg.c, s = sideOf(card, tx, 26, 82), wet = LOOKS.of(ctx).acc === "umbrella";
  const her = wearerOn(run, C, S, ctx, P, false);
  const mate = friendOn(run, C, S, ctx, "friendA", NAME.friend.name);
  await into(C, leg, mate, clampX(card, tx + s * 68), -s);
  await into(C, leg, her, clampX(card, tx + s * 48), -s);
  await $(C.walk(her, leg, clampX(card, tx + s * 40), 32));
  pose(C, her, wet ? HER.smile : HER.reach, -s);
  await $(C.wait(1800));
  pose(C, her, HER.smile, s);
  await $(C.wait(700));
  nod(run, mate, 600);
  await $(C.wait(1300));
  pose(C, her, HER.smile, -s);
  await $(C.wait(2200));
  await $(Promise.all([away(C, her, s), C.wait(150).then((ok) => ok && away(C, mate, s))]));
}
// A friend brings trimmings to the table, for the hat or, once it has got as
// far as it gets in this phase, for the basket; the basket full, only a look
// at the work. A moment together (lead-up).
async function bring(run, C, S, ctx, P, leg, D, table) {
  const card = leg.c, tb = firstBox(table);
  if (!tb) return;
  const d = sideOf(card, tb.x + tb.w / 2, tb.w / 2, tb.w / 2 + 26) > 0 ? -1 : 1, brings = P.table.brings;
  const at = clampX(card, d > 0 ? tb.x - 12 : tb.x + tb.w + 12);
  const a = friendOn(run, C, S, ctx, P.bringer, P.bringer === "gardener" ? NAME.gardener.name : NAME.friend.name);
  const held = brings === "look" ? null : inHand(run, S, a, FR.give, brings === "trim" || !P.table.pile ? RIBBONS : FLOWERS);
  await into(C, leg, a, clampX(card, at - d * 56), d);
  if (held) a.carry = 15;
  await $(C.walk(a, leg, at, 48));
  a.carry = 0;
  LOOKS.inside(a.el);
  pose(C, a, held ? FR.give : FR.smile, d);
  await $(C.wait(800));
  if (held) fadeAway(run, held);
  // the hat has grown, or the basket: from now on, for the date
  const pile = P.table.pile + (brings === "basket" ? 1 : 0);
  diaryMark(D, "stage", P.table.next);
  diaryMark(D, "pile", pile);
  const T = table.data;
  if (T.friends) T.f = [FR.laugh, FR.laugh];
  softly(run, table, { stage: P.table.next, pile });
  if (held) puff(run, tb.x + tb.w / 2, tb.y + 14, { n: 4, spread: 24, colour: SC_PAL.P, dy: 8 });
  const faces = (f) => {
    if (!T.friends) return;
    T.f = f;
    const t = firstBox(table);
    if (t) { setFrame(t.el.querySelector('[data-k="a"]'), S.friendA, f[0]); setFrame(t.el.querySelector('[data-k="c"]'), S.friendC, f[1]); }
  };
  for (let i = 0; i < 6; i++) {
    pose(C, a, i % 2 ? FR.smile : FR.laugh, d);
    faces(i % 2 ? [FR.give, FR.laugh] : [FR.laugh, FR.give]);
    await $(C.wait(520));
  }
  faces([FR.smile, FR.smile]);
  LOOKS.inside(a.el, false);
  pose(C, a, FR.smile, -d);
  await $(C.wait(400));
  await away(C, a, -d);
}
// Without a card: they walk along the bottom of the screen, one behind the
// other, she between two friends, in the evening in her hat with a lantern
// going before her. In the small hours only the cat is about.
const AHEAD = 60; // px a second
async function strolling(run, C, S, ctx, P, D, side) {
  const cast = [], join = (a, front = 0) => { cast.push({ a, front }); return a; };
  const wet = LOOKS.of(ctx).acc === "umbrella" ? 14 : 0; // an umbrella's reach ahead
  const holds = (a) => { a.carry = 15; }; // walks with its hand held out
  if (P.scene === "wait" || P.scene === "rest") join(C.actor(S.catWalk, NAME.cat.name, { dress: (el) => LOOKS.dress(run, el, LOOKS.of(ctx), { strips: { snow: S.catWalkSnow }, sweat: false }) }));
  else if (P.table) {
    const mate = join(friendOn(run, C, S, ctx, P.scene === "setout" ? P.bringer : "friendC", NAME.friend.name), 14);
    inHand(run, S, mate, FR.give, RIBBONS);
    holds(mate);
  } else {
    const tree = P.planting, dig = P.scene === "plant" || P.scene === "early", bunch = P.scene === "crown" && P.flowers;
    const mate = join(friendOn(run, C, S, ctx, "friendA", NAME.friend.name), tree ? 22 : 14);
    if (P.scene !== "early") join(wearerOn(run, C, S, ctx, P, true, D));
    const last = join(friendOn(run, C, S, ctx, dig ? "gardener" : "friendC", dig ? NAME.gardener.name : NAME.friend.name, !tree), tree ? 6 : wet);
    if (tree) {
      wearFrame(last.el, S.spade, 18, last.h - S.spade.h, "spade");
      wearFrame(mate.el, S.sapling, 14, mate.h - S.sapling.h - 4, "sapling");
    } else if (bunch) inHand(run, S, mate, FR.give);
    else if (P.scene === "evening") {
      mate.el.fl.insertAdjacentHTML("beforeend", glowHtml(48, 27, 32));
      wearFrame(mate.el, S.lantern, 19, 20, "lantern");
    }
    if (tree || bunch || P.scene === "evening") holds(mate);
  }
  // each starts once the one before is clear of what it holds out ahead
  let at = 0;
  const walks = cast.map(({ a, front }, i) => {
    if (i) at += ((cast[i - 1].a.w + front + 10) / AHEAD) * 1000;
    return C.wait(at).then((ok) => ok && C.stroll(a, side, ((innerWidth + a.w) / AHEAD) * 1000));
  });
  await $(Promise.all(walks).then((r) => r.every(Boolean)));
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "scDate");
  const st = run.sc || (run.sc = { step: 0, porch: {}, bed: {}, stand: {}, table: { f: [FR.smile, FR.smile] } });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const P = plan(ctx, step, D.st), air = airOf(ctx);
  st.day = !P.table;
  // what this scene does not use leaves; what it uses is made, or changes softly
  const keep = (key, want, data, patch, make) => {
    let d = st[key];
    if (!want) { if (d && !d.dead) DECOR.retire(d); st[key] = null; return null; }
    if (d && !d.dead && !d.leaving) softly(run, d, patch);
    else { Object.assign(data, patch); d = st[key] = make(); }
    return d;
  };
  const porch = keep("pd", true, st.porch, { ...P.porch, ...air, lantern: P.lamp && P.scene === "evening" && !P.planted }, () => porchDecor(run, S, st));
  const bed = keep("bd", P.bed != null, st.bed, { ...air, frame: P.bed, tree: P.planted, lamp: P.lamp }, () => bedDecor(run, S, st, porch));
  keep("sd", P.stand, st.stand, { lamp: P.room, cat: P.cat }, () => standDecor(run, S, st));
  const table = keep("td", !!P.table, st.table, { ...P.table, lamp: P.room }, () => tableDecor(run, S, st));
  if (!(await run.settle(1500))) return;
  const pb = firstBox(porch), bb = plotOf(bed);
  // a card too narrow for the bed: the tree stays by the door
  if (P.bed != null && pb && !bb) softly(run, porch, { sapling: true });
  if (P.table) diaryMark(D, "stage", P.table.stage);
  else if (pb && P.scene === "evening" && P.planted && bb) { diaryMark(D, "planted"); diaryMark(D, "trodden"); }
  else if (pb && P.frost && !P.planted && (P.scene === "plant" || P.scene === "evening")) diaryMark(D, "waited");
  // the card the people act on
  const cardEl = P.table ? (cardOf(table) || {}).el : pb ? pb.card.el : null;
  const card = cardEl ? DECOR.forPass(run.owner).find((c) => c.el === cardEl) : null;
  // nothing walks in the small hours: the cat keeps watch
  if ((P.scene === "wait" || P.scene === "rest") && card) return void (await run.sleep(9000));
  const halt = (C) => {
    for (const a of C.actors) if (a.sp.n > 4) C.pose(a, 4);
    // cut short: what was on its way into the ground is by the door again
    Object.assign(st.porch, { spade: true, sapling: !bb || !(D.st.planted || P.planted) });
    if (P.planting && !D.st.planted) st.bed.frame = 0;
    st.table.f = [FR.smile, FR.smile];
  };
  await castPass(run, { legs: stageFor(card, side), side, speed: 62, stand: 6, halt }, async (C, route) => {
    if (!route) return strolling(run, C, S, ctx, P, D, side);
    const leg = route[0];
    if (P.table) return bring(run, C, S, ctx, P, leg, D, table);
    // beside the porch and the soil, on the wider side
    const here = [pb, bb].filter(Boolean), l = Math.min(...here.map((b) => b.x)), r = Math.max(...here.map((b) => b.x + b.w));
    const spot = roomFor(card, card.r - r >= l - card.l ? r + 60 : l - 60, 60, here);
    const tx = P.planted && bb ? bb.mid : pb.x + AT.sapling + S.sapling.w / 2;
    if (P.scene === "crown") return P.crowning || P.round ? gather(run, C, S, ctx, P, leg, D, spot) : parade(run, C, S, ctx, P, leg, D, spot, side);
    if (P.scene === "early") return early(run, C, S, ctx, P, leg, tx);
    if (P.scene === "evening") return evening(run, C, S, ctx, P, leg, tx);
    if (P.frost || !bb) return keeping(run, C, S, ctx, P, leg, D, tx);
    if (D.st.trodden && step % 2) return parade(run, C, S, ctx, P, leg, D, spot, side);
    return planting(run, C, S, ctx, P, leg, st, D, porch, bed);
  });
  await run.sleep(1400);
}

defineSeason({
  id: "sainte-catherine-fr",
  name: "Sainte-Catherine",
  since: "0.3.4",
  aka: ["Les Catherinettes", "Coiffer sainte Catherine"],
  cultures: ["france"],
  region: "nationwide",
  date: DATE.fixed(11, 25),
  // The hat is made beforehand by friends or workmates; no source dates the
  // making, so the day before stands in for it. Nothing follows the day.
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the young woman in the hat", select: '[data-sf-actor="catherinette"]' },
    decor: { name: "the door and the young tree", id: "sainte-catherine-porch", min: 1 },
  },
  internals: {
    ART, sprites, SC_PAL, HAT, HAT_STAGES, SAPLING, TREE, BED, WEARER_POSES, FRIEND_POSES, FRIEND_HAND, FR,
    SCENES, sceneOf, frostOf, plan, facesOf,
  },
});
} // end of the show's own code
}
