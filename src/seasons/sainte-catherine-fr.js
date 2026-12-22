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
//                grows with what is brought), finish (dusk, night: the little
//                bird goes on top). The hat only ever grows
//   25 November  wait (small hours: the hat on its stand, the cat), early
//                (dawn: a look at the young tree), crown (morning: the hat
//                is set on her head, flowers; every other pass she walks
//                with friends wearing it), plant (afternoon: the tree goes
//                in, once, and is trodden down, she in her hat treading too;
//                later passes tread it again or walk by), evening (dusk,
//                night: the hat on its stand by the window, she and a friend
//                by the tree in lamplight)
// What the date has seen is kept (diary): how far the hat has got, the tree
// planted (from then on it stays in the ground, whatever the weather does)
// and trodden in, the tree left by the door in a frost.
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
// The hat in the making: 0 a card cone with its first band, 1 the tiers, 2
// with flowers, 3 finished but for the bird, 4 finished (HAT).
const BLANK22 = ".".repeat(22);
const HAT_STAGES = [
  [...Array(8).fill(BLANK22), "..........nn..........", ".........nnnn.........", ".........nnnn.........", "........nnnnnn........", "........GGGGGG........", ".......nnnnnnnn.......", ".......nnnnnnnn.......", "......nnnnnnnnnn......", "....nnnnnnnnnnnnnn....", ...Array(6).fill(BLANK22)],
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
// The hat on its stand, 22 × 36: the hat over a wooden pole and feet.
const STAND = (() => {
  const g = grid(22, 36);
  for (let y = 16; y <= 33; y++) { px(g, 10, y, "a"); px(g, 11, y, "W"); }
  hl(g, 7, 14, 33, "a"); hl(g, 5, 16, 34, "a"); px(g, 4, 35, "a"); px(g, 17, 35, "a");
  return stamp(out(g), HAT, 0, 0);
})();

// The table, 50 × 22: card, ribbon rolls, paper flowers, scissors; ribbons
// hang over its edge.
const TABLE = (() => {
  const g = grid(50, 22);
  const flower = (x, y, c) => { px(g, x + 1, y, c); hl(g, x, x + 2, y + 1, c); px(g, x + 1, y + 1, "Y"); px(g, x + 1, y + 2, c); };
  // on the top: sheets of card, rolls, flowers, scissors
  hl(g, 1, 9, 9, "n"); hl(g, 3, 11, 8, "g"); hl(g, 40, 47, 9, "Y"); hl(g, 39, 45, 8, "G");
  flower(2, 5, "P"); flower(7, 5, "n"); flower(43, 5, "P"); flower(38, 6, "v");
  for (const [x, c] of [[12, "G"], [34, "Y"]]) { hl(g, x, x + 3, 7, c); hl(g, x, x + 3, 9, c); px(g, x, 8, c); px(g, x + 3, 8, c); px(g, x + 1, 8, "a"); px(g, x + 2, 8, "a"); }
  px(g, 30, 7, "X"); px(g, 32, 7, "X"); px(g, 31, 8, "Z"); px(g, 30, 9, "Z"); px(g, 32, 9, "Z");
  hl(g, 0, 49, 10, "W"); hl(g, 0, 49, 11, "W"); hl(g, 0, 49, 12, "b");
  for (let y = 13; y <= 21; y++) { hl(g, 2, 4, y, "b"); hl(g, 45, 47, y, "b"); }
  for (const [x, c, n] of [[7, "Y", 8], [9, "G", 6], [37, "G", 8], [40, "Y", 5]]) for (let k = 0; k < n; k++) px(g, x + (k % 4 < 2 ? 0 : 1), 11 + k, c);
  return out(g);
})();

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
  const known = typeof ctx.temperature === "number";
  return ctx.family === "snow" || ctx.condition === "snowy-rainy" || (known && ctx.temperature <= 0)
    || (ctx.band === "freezing" && (!known || (typeof ctx.feelsLike === "number" && ctx.feelsLike > 3)));
}
// How far the hat gets (HAT_STAGES): from the scene's first stage, a step
// with each thing brought, to its last.
const GROWS = { rest: [0, 0], setout: [0, 0], morning: [0, 1], afternoon: [1, 2], finish: [3, 4] };
// One sequence. step: which pass of the window (0 first); seen: what the
// date has seen (diary): { stage, planted, trodden, waited }.
// → { scene, frost, planting (the tree goes in on this pass), planted (it
// stands in the ground), hands (she holds the hat: wind, storm), brolly (the
// hat's umbrella: rain), flowers (a friend brings some: calm, dry weather),
// porch { sapling, spade }, bed (frame or null), stand, table (null or {
// stage, next (what this pass makes of it), friends, cat }), bringer (who
// comes to the table), cat, lamp, crowning (this pass sets the hat on her
// head) }
function plan(ctx, step = 0, seen = {}) {
  const scene = sceneOf(ctx), frost = frostOf(ctx), w = windOf(ctx), day = ctx.part !== "lead";
  const hands = w >= 2, brolly = !hands && (ctx.family === "rain" || ctx.family === "storm");
  // in the evening it is in the ground, unless a frost today kept it out
  const planted = day && (!!seen.planted || (scene === "evening" && !frost && !seen.waited));
  const planting = scene === "plant" && !frost && !planted;
  const [from, to] = GROWS[scene] || GROWS[ctx.phase] || GROWS.afternoon, stage = Math.max(seen.stage || 0, from);
  const friends = scene === "make" || scene === "finish";
  return {
    scene, frost, planting, planted, hands, brolly, flowers: !hands && !brolly,
    porch: { sapling: !planted, spade: true },
    bed: planted ? (seen.trodden || !seen.planted ? 4 : 3) : planting ? 0 : null,
    stand: scene === "wait" || scene === "early" || scene === "evening",
    table: day ? null : { stage, next: Math.max(stage, Math.min(to, stage + 1)), friends, cat: scene === "rest" },
    // never one of the two at the table
    bringer: friends ? "gardener" : step % 2 ? "friendC" : "friendA",
    cat: scene === "wait",
    lamp: lampsLit(ctx),
    crowning: scene === "crown" && step % 2 === 0,
  };
}

// ---- the decorations
const PORCH = { w: 112, h: 68 }, BEDBOX = { w: 118, h: 52 }, STANDBOX = { w: 82, h: 78 }, TABLEBOX = { w: 108, h: 74 };
// Along the porch (px): its lantern, the door, the spade, the young tree.
const AT = { lantern: 0, door: 22, spade: 54, sapling: 74 };
// A picture in a box as a part with a name (and a look: its frame).
const part = (k, sp, f, x, y, o = {}) => frameHtml(sp, f, x, y, { ...o, attrs: `data-k="${k}" data-v="${f}"` });
const lampPart = (...a) => `<div data-k="lamp">${glowHtml(...a)}</div>`;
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
    id: "sainte-catherine-porch", zone: "top-left", inset: 3, w: PORCH.w, h: PORCH.h, sink: 2, data: st.porch,
    pick: (cards) => {
      let c = cards.find((q) => q.el === st.pEl && q.width >= PORCH.w + 8);
      if (!c) { c = bestCard(cards, PORCH.w + BEDBOX.w, PORCH.h) || bestCard(cards, PORCH.w, PORCH.h); st.pEl = c ? c.el : null; }
      return c ? [c] : [];
    },
    draw: (box) => {
      const D = box.data, at = (k, sp, x) => part(k, sp, 0, x, box.h - sp.h);
      box.el.innerHTML = (D.lantern ? lampPart(56, 10, box.h - 14) + at("lantern", S.lantern, AT.lantern) : "")
        + at("door", S.door, AT.door)
        + (D.spade ? at("spade", S.lean, AT.spade) : "")
        + (D.sapling ? at("sapling", S.sapling, AT.sapling) + (D.snow ? at("sapsnow", S.saplingSnow, AT.sapling) : "") : "");
      leanWith(box, "sapling");
    },
    grow: (box) => settleIn(run, box, { ms: 520 }),
  });
}
// The side of x with more of the card: where people stand.
const openSide = (card, x) => (card.r - x >= x - card.l ? 1 : -1);
function bedDecor(run, S, st, porch) {
  return run.decorate({
    id: "sainte-catherine-bed", zone: "centre-top", inset: 3, w: BEDBOX.w, h: BEDBOX.h, sink: 2, data: st.bed, follow: porch,
    // asked for right beside the porch (its left end), whatever the card's
    // width: so it fits on one side of it or the other
    pick: (cards, d) => cards.filter((c) => c.el === st.pEl).map((c) => { d.at = (3 + PORCH.w + BEDBOX.w / 2) / c.width; return c; }),
    draw: (box) => {
      const D = box.data, mid = box.w / 2, tx = mid - S.tree.w / 2, ty = box.h - S.tree.h - 4;
      // the lantern on the side away from the people
      const lx = openSide(box.card, box.x + mid) > 0 ? 0 : box.w - S.lantern.w;
      box.el.innerHTML = (D.lamp ? lampPart(60, lx + 10, box.h - 16) : "")
        + part("bed", S.bed, D.frame, mid - S.bed.w / 2, box.h - S.bed.h)
        + (D.tree ? part("tree", S.tree, 0, tx, ty, { foot: true }) + (D.snow ? part("treesnow", S.treeSnow, 0, tx, ty) : "") : "")
        + (D.lamp ? part("lantern", S.lantern, 0, lx, box.h - S.lantern.h) : "");
      leanWith(box, "tree");
    },
    grow: (box) => fadeIn(box, 600),
  });
}
const catHtml = (S, x, y) => part("cat", S.cat, 0, x, y, { foot: true });
// a sleeping cat breathes, slowly
const breathes = (run, box) => {
  const cat = box.el.querySelector('[data-k="cat"] img');
  if (cat) run.fx(cat.parentNode, [{ transform: "scale(1,1)" }, { transform: "scale(1.03,.94)" }, { transform: "scale(1,1)" }], { duration: 3600, iterations: Infinity, easing: "ease-in-out" });
};
// The card with room for something w wide reaching up px above it, and the
// least drawn there; a card with a blank spot always first.
function bestCard(cards, w, up, avoid = []) {
  const fit = byTop(cards, (c) => c.width >= w + 8 && !avoid.includes(c.el) && c.top >= 0 && c.top < innerHeight * 0.85);
  const high = fit.filter((c) => !(c.room < up)), list = high.length ? high : fit;
  const spot = { w, up }, need = spotNeed(spot);
  return blankFirst(list.sort((a, b) => blankCost(a, need) - blankCost(b, need)), spot)[0] || null;
}
// a card other than the porch's when one has room, else the same one
const otherCard = (st, key, box, cards) => {
  let c = cards.find((q) => q.el === st[key] && q.width >= box.w + 8);
  if (!c) {
    c = bestCard(cards, box.w, box.h, cards.filter((q) => q.el === st.pEl).map((q) => q.el)) || bestCard(cards, box.w, box.h);
    st[key] = c ? c.el : null;
  }
  return c ? [c] : [];
};
function standDecor(run, S, st) {
  return run.decorate({
    id: "sainte-catherine-stand", zone: "centre-top", at: 0.75, w: STANDBOX.w, h: STANDBOX.h, sink: 2, data: st.stand,
    pick: (cards) => otherCard(st, "sEl", STANDBOX, cards),
    draw: (box) => {
      const D = box.data, win = S.window, stand = S.stand;
      box.el.innerHTML = (D.lamp ? lampPart(70, 24, box.h - 30) : "")
        + part("window", win, D.lamp ? 1 : 0, 0, box.h - win.h - 14)
        + part("stand", stand, 0, box.w - stand.w, box.h - stand.h)
        + (D.cat ? catHtml(S, 2, box.h - S.cat.h) : "");
      breathes(run, box);
    },
    grow: (box) => settleIn(run, box, { ms: 520 }),
  });
}
// The table with the two friends behind it (their frames in data.f) and the
// hat as far as it has got.
function tableDecor(run, S, st) {
  return run.decorate({
    id: "sainte-catherine-table", zone: "centre-top", at: 0.7, w: TABLEBOX.w, h: TABLEBOX.h, sink: 2, data: st.table,
    pick: (cards) => otherCard(st, "tEl", TABLEBOX, cards),
    draw: (box) => {
      const D = box.data, t = S.table, hat = S.stages, y = box.h - t.h;
      const mate = (sp, x, f, k, flip) => frameHtml(sp, f, x, box.h - sp.h - 14, { attrs: `data-k="${k}"`, flip });
      box.el.innerHTML = (D.lamp ? lampPart(80, box.w / 2, box.h - 30) : "")
        + (D.friends ? mate(S.friendA, 0, D.f[0], "a") + mate(S.friendC, box.w - S.friendC.w, D.f[1], "c", true) : "")
        + part("table", t, 0, (box.w - t.w) / 2, y)
        // the hat stands on the table top (row 10), its brim row 16 on it
        + part("hat", hat, D.stage, (box.w - hat.w) / 2, y + 22 - 34)
        + (D.cat ? catHtml(S, box.w - S.cat.w - 4, y + 22 - S.cat.h + 2) : "");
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
function wearerOn(run, C, S, ctx, P, hat) {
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
// What a friend's front hand holds, as an overlay on it (frame f).
function inHand(run, S, a, f) {
  const [x, y] = FRIEND_HAND[f], sp = S.bunch;
  return wearFrame(a.el, sp, (x + 1) * 2 - sp.w / 2, (y + 1) * 2 - sp.h + 4, "bunch");
}

// ---- the stage: a leg along the card of el (null: along the bottom edge)
const stageFor = (card, side) => (card ? [cardLeg(card, side, 14)] : null);
// The spot beside the porch and the bed: the wider side of the card.
function spotBeside(card, boxes, need) {
  const l = Math.min(...boxes.map((b) => b.x)), r = Math.max(...boxes.map((b) => b.x + b.w));
  const right = card.r - r, left = l - card.l;
  const mid = right >= left ? r + Math.min(right, need) / 2 : l - Math.min(left, need) / 2;
  return { mid: Math.min(card.r - 28, Math.max(card.l + 28, mid)), dir: right >= left ? -1 : 1 };
}
const clampX = (card, x, m = 16) => Math.min(card.r - m, Math.max(card.l + m, x));
const HATTED = 25; // half the hat's width, px

// Scripts below: every step stops the scene (STOP) once the window is over.
// Into the scene: dropped on the card at x, facing d.
const into = (C, leg, a, x, d) => $(C.drop(a, leg, x, d));
const away = (C, a, d) => C.exit(a, d);
const pose = (C, a, f, d) => C.pose(a, f, d);
const clap = async (C, list, ms) => $(C.hold(list.map((a) => [a, [FR.warm, FR.apart], a.d]), ms, 260));

// Morning, the first pass: the hat is set on her head, flowers, her friends
// clap.
async function crown(run, C, S, ctx, P, leg, spot) {
  const card = leg.c, x = clampX(card, spot.mid, HATTED), hers = P.hands ? HER.hold : HER.smile;
  const her = wearerOn(run, C, S, ctx, P, false);
  const a = friendOn(run, C, S, ctx, "friendA", NAME.friend.name);
  const b = friendOn(run, C, S, ctx, "friendC", NAME.friend.name);
  const left = clampX(card, x - 46), right = clampX(card, x + 46);
  await into(C, leg, a, left, 1);
  await into(C, leg, her, x, 1);
  pose(C, her, HER.smile, -1);
  // in her friend's hands, then over her head, then on it
  const hat = C.actor(S.hat, NAME.hat.name);
  C.place(hat, left + 20, leg.y - 14, -1);
  C.pose(hat, 0, -1);
  hat.el.style.opacity = "0";
  pose(C, a, FR.give, 1);
  await $(C.move(hat.el, [{ ...C.at(hat, left + 20, leg.y - 14), opacity: 0 }, { ...C.at(hat, left + 20, leg.y - 14), opacity: 1 }], 500));
  const bunch = P.flowers ? inHand(run, S, b, FR.give) : null, waits = bunch ? FR.give : FR.smile;
  if (bunch) b.carry = 15;
  await into(C, leg, b, right, -1);
  pose(C, b, waits, -1);
  await $(C.wait(700));
  const umbrella = her.el.querySelector('[data-look="umbrella"]');
  if (umbrella) fadeAway(run, umbrella);
  pose(C, a, FR.up, 1);
  await $(C.lob(hat, x, leg.y - 20, 46, { up: 800, down: 600 }));
  pose(C, a, FR.smile, 1);
  await crownHer(run, C, S, ctx, P, her);
  hat.el.remove();
  C.actors.splice(C.actors.indexOf(hat), 1);
  run.fx(her.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.92)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 400 });
  puff(run, x, leg.y - her.h + 14, { n: 5, spread: 22, colour: SC_PAL.Y, dy: 10 });
  pose(C, her, hers, -1);
  await clap(C, bunch ? [a] : [a, b], 1500);
  // a turn to show it, and the flowers
  pose(C, her, hers, 1);
  await $(C.wait(1100));
  if (bunch) {
    bunch.remove();
    pose(C, her, HER.take, 1);
    wearFrame(her.el, S.bunch, (19 + 1) * 2 - S.bunch.w / 2, her.h - (33 - 25) * 2 - 8, "bunch");
  }
  await clap(C, [a, b], 2200);
  pose(C, her, bunch ? HER.take : P.hands ? HER.hold : HER.joy, 1);
  await $(C.wait(1000));
  await $(Promise.all([away(C, b, 1), C.wait(150).then((ok) => ok && away(C, her, 1)), C.wait(300).then((ok) => ok && away(C, a, 1))]));
}
// Later passes: she comes by wearing it, friends at her side.
async function parade(run, C, S, ctx, P, leg, spot, side) {
  const card = leg.c, d = side, x = Math.min(card.r - 78, Math.max(card.l + 78, spot.mid));
  const her = wearerOn(run, C, S, ctx, P, true);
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
async function planting(run, C, S, ctx, P, leg, st, D, porch, bed) {
  const card = leg.c, pb = firstBox(porch), bb = firstBox(bed), hole = bb.x + bb.w / 2;
  const wall = pb.x + AT.spade + 1, stood = pb.x + AT.sapling + S.sapling.w / 2, s = stood > hole ? 1 : -1;
  const man = friendOn(run, C, S, ctx, "gardener", NAME.gardener.name, false);
  const mate = friendOn(run, C, S, ctx, "friendA", NAME.friend.name);
  const her = wearerOn(run, C, S, ctx, P, true);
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
      if (i !== 1) softly(run, bed, { frame: i ? 2 : 1 }, 240);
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
    const drop = (el) => { el.remove(); C.actors.splice(C.actors.indexOf(tree), 1); };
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
        drop(tree.el);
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
    softly(run, bed, { frame: 3, tree: true });
    await $(C.move(tree.el, [{ ...C.at(tree, hole, leg.y - 2), opacity: 1 }, { ...C.at(tree, hole, leg.y + 6), opacity: 0 }], 320));
    drop(tree.el);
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
  softly(run, bed, { frame: 4 });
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
async function keeping(run, C, S, ctx, P, leg, tx) {
  const card = leg.c, s = card.r - tx >= 104 ? 1 : openSide(card, tx);
  const her = wearerOn(run, C, S, ctx, P, true);
  const man = friendOn(run, C, S, ctx, "gardener", NAME.gardener.name);
  await into(C, leg, man, clampX(card, tx + s * 62), -s);
  await $(C.walk(man, leg, clampX(card, tx + s * 34)));
  await into(C, leg, her, clampX(card, tx + s * 78, HATTED), -s);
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
  await $(Promise.all([away(C, man, s), C.wait(150).then((ok) => ok && away(C, her, s))]));
}
// Dawn: a friend looks in on the young tree.
async function early(run, C, S, ctx, P, leg, tx) {
  const card = leg.c, s = card.r - tx >= 60 ? 1 : openSide(card, tx);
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
  const card = leg.c, s = card.r - tx >= 92 ? 1 : openSide(card, tx), wet = LOOKS.of(ctx).acc === "umbrella";
  const her = wearerOn(run, C, S, ctx, P, false);
  const mate = friendOn(run, C, S, ctx, "friendA", NAME.friend.name);
  await into(C, leg, her, clampX(card, tx + s * 74), -s);
  await $(C.walk(her, leg, clampX(card, tx + s * 40), 48));
  await into(C, leg, mate, clampX(card, tx + s * 78), -s);
  pose(C, her, wet ? HER.smile : HER.reach, -s);
  await $(C.wait(1800));
  pose(C, her, HER.smile, s);
  await $(C.wait(700));
  nod(run, mate, 600);
  await $(C.wait(1300));
  pose(C, her, HER.smile, -s);
  await $(C.wait(2200));
  await $(Promise.all([away(C, mate, s), C.wait(150).then((ok) => ok && away(C, her, s))]));
}
// A friend brings ribbons to the table and stays a moment (lead-up).
async function bring(run, C, S, ctx, P, leg, D, table) {
  const card = leg.c, tb = firstBox(table);
  if (!tb) return;
  const d = tb.x - card.l > card.r - tb.x - tb.w ? 1 : -1;
  const at = clampX(card, d > 0 ? tb.x - 12 : tb.x + tb.w + 12);
  const a = friendOn(run, C, S, ctx, P.bringer, P.bringer === "gardener" ? NAME.gardener.name : NAME.friend.name);
  const held = inHand(run, S, a, FR.give);
  held.querySelector("img").style.transform = `translateX(${-S.bunch.w}px)`;
  await into(C, leg, a, clampX(card, at - d * 56), d);
  a.carry = 15;
  await $(C.walk(a, leg, at, 48));
  a.carry = 0;
  LOOKS.inside(a.el);
  pose(C, a, FR.give, d);
  await $(C.wait(800));
  fadeAway(run, held);
  // the hat has grown: from now on, for the date
  diaryMark(D, "stage", P.table.next);
  const T = table.data;
  if (T.friends) T.f = [FR.laugh, FR.laugh];
  softly(run, table, { stage: P.table.next });
  puff(run, tb.x + tb.w / 2, tb.y + 14, { n: 4, spread: 24, colour: SC_PAL.P, dy: 8 });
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
// other. In the small hours only the cat is about.
const AHEAD = 60; // px a second
async function strolling(run, C, S, ctx, P, side) {
  const cast = [], join = (a, front = 0) => { cast.push({ a, front }); return a; };
  const wet = LOOKS.of(ctx).acc === "umbrella" ? 14 : 0; // an umbrella's reach ahead
  if (P.scene === "wait" || P.scene === "rest") join(C.actor(S.catWalk, NAME.cat.name, { dress: (el) => LOOKS.dress(run, el, LOOKS.of(ctx), { strips: { snow: S.catWalkSnow }, sweat: false }) }));
  else if (P.table) {
    const mate = join(friendOn(run, C, S, ctx, P.scene === "setout" ? P.bringer : "friendC", NAME.friend.name), 14);
    inHand(run, S, mate, FR.give).querySelector("img").style.transform = `translateX(${-S.bunch.w}px)`;
    mate.carry = 15;
  } else {
    const hat = P.scene === "crown" || P.scene === "plant", tree = P.planting;
    if (P.scene !== "early") join(wearerOn(run, C, S, ctx, P, hat), hat ? 0 : 14);
    const mate = join(friendOn(run, C, S, ctx, "friendA", NAME.friend.name), tree ? 22 : 14);
    if (P.scene === "plant" || P.scene === "early") {
      const man = join(friendOn(run, C, S, ctx, "gardener", NAME.gardener.name, !tree), tree ? 6 : wet);
      if (tree) wearFrame(man.el, S.spade, 18, man.h - S.spade.h, "spade");
    }
    if (tree) wearFrame(mate.el, S.sapling, 14, mate.h - S.sapling.h - 4, "sapling");
    else if (P.scene === "crown" && P.flowers) inHand(run, S, mate, FR.give);
    if (tree || (P.scene === "crown" && P.flowers)) mate.carry = 15;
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
  keep("sd", P.stand, st.stand, { lamp: P.lamp, cat: P.cat }, () => standDecor(run, S, st));
  const table = keep("td", !!P.table, st.table, { ...P.table, lamp: P.lamp }, () => tableDecor(run, S, st));
  if (!(await run.settle(1500))) return;
  const pb = firstBox(porch), bb = firstBox(bed);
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
    if (!route) return strolling(run, C, S, ctx, P, side);
    const leg = route[0];
    if (P.table) return bring(run, C, S, ctx, P, leg, D, table);
    const spot = spotBeside(card, [pb, bb].filter(Boolean), 156);
    const tx = P.planted && bb ? bb.x + bb.w / 2 : pb.x + AT.sapling + S.sapling.w / 2;
    if (P.scene === "crown") return P.crowning ? crown(run, C, S, ctx, P, leg, spot) : parade(run, C, S, ctx, P, leg, spot, side);
    if (P.scene === "early") return early(run, C, S, ctx, P, leg, tx);
    if (P.scene === "evening") return evening(run, C, S, ctx, P, leg, tx);
    if (P.frost || !bb) return keeping(run, C, S, ctx, P, leg, tx);
    if (D.st.trodden && step % 2) return parade(run, C, S, ctx, P, leg, spot, side);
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
    SCENES, sceneOf, frostOf, plan,
  },
});
