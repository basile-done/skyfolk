// olentzero-fr: Olentzero in the French Basque Country, 24 Dec (23 Dec: smoke from a charcoal stack high on the mountain while children stuff a straw figure and set a big beret on it; 24 Dec by day: four children carry the figure on a litter from door to door, a bigger one knocks, a householder puts something in the basket; at dusk the round goes on with a hand lamp and a stout man with a sack starts down the mountain path; at night he walks between the sleeping houses and, at one hearth, warms his hands; small hours and dawn: the mountain and one thread of smoke)
//
// What the research entry "olentzero" records: a charcoal burner who comes
// down from the mountain on the night of 24 December, stout, in dark working
// clothes and a big beret, a pipe in his mouth, marked with soot, a sack on
// his back; a figure of him made of straw and rags carried on shoulders from
// house to house, sung at each door, for money or food for the Christmas meal;
// four children carrying it like a bed and a bigger one knocking, with laurel
// leaves and a hand lamp (one account); the log in the hearth (one source).
// The show's own: the lead day, the basket, the cat, the hours and every
// weather. The soot is smudges on an ordinary face, the pipe is never lit, the
// figure is never near a fire and nothing of the news he brings is drawn.
//
// plan() picks the scene per part and time of day:
//   smoke  the mountain with the charcoal stack, and a cat (small hours, dawn, the night of the 23rd);
//   stuff  23 Dec by day: two children stuff the figure and set the beret on it;
//   round  24 Dec, morning and afternoon: the litter goes to a door;
//   lamp   24 Dec, dusk: the round with a hand lamp, the man on the mountain path;
//   comes  24 Dec, night: he walks between the houses; one window in two, a hearth.

// ---- art
const OZ_PAL = {
  ...PAL,
  C: "#3b4258", c: "#262b3b", // his old coat and its shade
  B: "#1d2233", // the beret
  P: "#4a3b32", // trousers
  J: "#8a7658", j: "#62533c", // the sack and its folds
  K: "#15151a", // charcoal
  M: "#8b7d76", // a smudge of soot
  Z: "#d9907a", // a ruddy cheek
  y: "#e8c24a", Y: "#b8902a", // straw and its shade
  h: "#d8bd8c", H: "#b79a68", // the figure's sackcloth face
  W: "#a6784a", X: "#7a5330", // the litter's wood
  G: "#4f7a44", // laurel
  t: "#cfc4ae", T: "#a99d86", // canvas sheet
  F: "#f3eee2", f: "#d5cdbb", // whitewash
  R: "#a65f45", V: "#84472f", // roof tiles
  D: "#5f4129", U: "#47301d", // timber
  S: "#8f9096", N: "#6d6e75", // stone
  E: "#e8702a", Q: "#ffb347", // embers
  A: "#cfd2d8", // ash, smoke
  m: "#5f7360", I: "#4a5c4d", q: "#788b72", // the mountain
  p: "#cbb68c", // the path
  O: "#2a2320", // a dark inside
};

// Olentzero, 20 x 25, facing right: a sack of charcoal on his back, a big head
// under a big beret, an unlit pipe, a wide old coat over a stout belly.
// Frames: walk 0-3, jump 4, slip 5, stand 6, warm 7 (hands held out).
const LEGS = [
  ["...PP.....PP...", "..PP.......PP..", ".aaa.......aaaa"], [".....PPPP......", ".....PP.PP.....", ".....aaa.aaa..."],
  ["....PP...PP....", "...PP.....PP...", "..aaa.....aaaa."], [".....PPPP......", "......PPPP.....", "......aaaaa...."],
  ["..PP.......PP..", ".aaa.......aaa.", "..............."], ["PP...........PP", "aaa.........aaa", "..............."],
  [".....PP..PP....", ".....PP..PP....", ".....aaa.aaa..."],
];
function olenFrame(legs, arm, low) {
  const g = grid(20, 25), [P, H, V] = pen(g);
  // the sack: tied at the neck, black lumps showing
  P(3, 6, "K"); H(2, 4, 7, "K"); H(2, 5, 8, "J"); H(3, 4, 9, "j");
  H(1, 6, 10, "J"); for (let y = 11; y <= 17; y++) H(0, 7, y, "J"); H(1, 6, 18, "J");
  V(2, 12, 16, "j"); P(4, 14, "j"); P(1, 15, "K");
  // the coat, wide at the belly
  H(8, 13, 12, "C"); H(7, 14, 13, "C");
  for (let y = 14; y <= 19; y++) H(6, y >= 15 && y <= 18 ? 16 : 15, y, "C");
  H(6, 15, 20, "c"); V(6, 14, 19, "c"); H(10, 11, 16, "c"); P(12, 18, "K"); P(8, 19, "M");
  // the rope of the sack over the shoulder
  P(7, 11, "a"); P(8, 12, "a"); P(9, 13, "a"); P(10, 14, "a");
  // the head: big, hair at the back, one eye, a nose, the pipe
  for (let y = 5; y <= 11; y++) H(8, 15, y, "s");
  V(7, 5, 9, "a"); V(8, 5, 8, "a"); P(9, 5, "a"); P(9, 7, "Z"); H(9, 14, 11, "s");
  P(13, 7, "k"); H(12, 13, 6, "a"); P(16, 8, "s");
  P(12, 9, "Z"); P(11, 9, "M"); P(11, 8, "M"); P(14, 5, "M");
  P(14, 10, "a"); P(15, 10, "a"); P(16, 10, "a"); H(17, 18, 10, "b"); H(17, 18, 9, "b"); P(17, 9, "X");
  // the beret, pulled low in wind
  const b = low ? 1 : 0;
  H(9, 14, 1 + b, "B"); H(7, 16, 2 + b, "B"); H(5, 17, 3 + b, "B"); H(6, 17, 4 + b, "B"); P(11, 0 + b, "B");
  // the near arm and its sooty hand
  if (arm === "out") { H(12, 14, 14, "c"); H(13, 17, 15, "c"); P(18, 14, "s"); P(18, 15, "M"); P(19, 14, "s"); }
  else if (arm === "up") { P(12, 14, "c"); P(14, 13, "c"); P(15, 12, "c"); P(13, 14, "c"); P(16, 11, "s"); }
  else { V(11, 14, 17, "c"); V(12, 14, 17, "c"); P(11, 18, "s"); P(12, 18, "M"); }
  LEGS[legs].forEach((row, i) => [...row].forEach((ch, x) => { if (ch !== ".") P(x + 3, 21 + i, ch); }));
  return out(g);
}
const olen = (low) => [...[0, 1, 2, 3, 4].map((l) => olenFrame(l, "down", low)), olenFrame(5, "up", low), olenFrame(6, "down", low), olenFrame(6, "out", low)];

// Him far off on the mountain path, 11 x 14: the same beret, pipe, sack and coat. Two steps.
const FAR = [
  ["....BBB....", "..BBBBBBB..", "...asss....", "...asksbb..", "JJJ.sss....", "JJJJCCCC...", "JjJJCCCCC..", "JJJJCCCCCs.", "JjJ.CCCCC..", ".JJ.cccc...", "....PPPP...", "...PP..PP..", "...PP...PP.", "..aaa...aaa"],
  ["....BBB....", "..BBBBBBB..", "...asss....", "...asksbb..", "JJJ.sss....", "JJJJCCCC...", "JjJJCCCCC..", "JJJJCCCCCs.", "JjJ.CCCCC..", ".JJ.cccc...", "....PPPP...", "....PPPP...", ".....PP....", "....aaaa..."],
];

// A child, 12 wide, facing right. Frames: walk 0-3, jump 4, slip 5, stand 6,
// knock 7, sing 8, stuff 9 (both arms out), up 10 (an arm raised), cheer 11.
const KLEGS = [
  ["...PP..PP...", "..PP....PP..", ".aaa....aaa."], ["....PPPP....", "....PP.PP...", "....aaaaaa.."], ["...PP..PP...", "...PP...PP..", "..aaa...aaa."], ["....PPPP....", ".....PPPP...", ".....aaaaa.."],
  ["..PP....PP..", ".aaa....aaa.", "............"], ["PP........PP", "aaa......aaa", "............"], ["....PP.PP...", "....PP.PP...", "....aaaaaaa."],
];
const KARMS = {
  down: [["c", 5, 9], ["c", 5, 10], ["s", 5, 11]], knock: [["c", 7, 8], ["c", 8, 8], ["c", 9, 7], ["s", 10, 7], ["s", 11, 7]],
  stuff: [["c", 7, 9], ["c", 8, 9], ["c", 9, 10], ["s", 10, 10], ["y", 11, 10], ["y", 11, 9], ["Y", 10, 11]],
  up: [["c", 8, 7], ["c", 9, 6], ["c", 9, 5], ["s", 9, 4]], cheer: [["c", 8, 7], ["c", 9, 6], ["s", 10, 5], ["c", 3, 8], ["c", 2, 7], ["s", 1, 6]],
};
function kidFrame(k, legs, arm, mouth, basket) {
  const g = grid(k.big ? 14 : 12, k.big ? 19 : 17), [P, H, V] = pen(g), e = k.big ? 2 : 0;
  H(3, 8, 0, k.A); H(2, 8, 1, k.A);
  for (let y = 2; y <= 6; y++) H(4, 8, y, "s");
  V(2, 2, 5, k.A); V(3, 2, 6, k.A); P(4, 2, k.A);
  if (k.long) V(2, 6, 8, k.A);
  P(7, 4, "k"); P(9, 4, "s"); P(6, 5, "Z"); if (mouth) P(8, 6, "k");
  H(3, 8, 7, k.S);
  for (let y = 8; y <= 12 + e; y++) H(3, 8, y, k.C);
  V(3, 8, 12 + e, k.D);
  for (const [c, x, y] of KARMS[arm]) P(x, y, c === "c" ? k.D : c);
  KLEGS[legs].forEach((row, i) => [...row].forEach((ch, x) => { if (ch !== ".") P(x, 13 + e + i, ch); }));
  if (basket) { // on the forearm, out in front
    H(8, 12, 11, "X"); P(8, 10, "X"); P(9, 9, "X"); P(10, 8, "X"); P(11, 9, "X"); P(12, 10, "X");
    H(8, 12, 12, "W"); H(8, 12, 13, "X"); H(9, 11, 14, "W");
  }
  return out(g);
}
const kidSheet = (k, basket) => [
  ...[0, 1, 2, 3, 4].map((l) => kidFrame(k, l, "down", false, basket)), kidFrame(k, 5, "cheer", false, basket), kidFrame(k, 6, "down", false, basket),
  kidFrame(k, 6, "knock", false, basket), kidFrame(k, 6, "down", true, basket), kidFrame(k, 6, "stuff", false, basket), kidFrame(k, 6, "up", false, basket), kidFrame(k, 6, "cheer", true, basket),
];
const KF = { stand: 6, knock: 7, sing: 8, stuff: 9, up: 10, cheer: 11 };
const KIDS = {
  knocker: { A: "a", S: "y", C: "J", D: "j", big: true },
  k1: { A: "a", S: "r", C: "u", D: "c" },
  k2: { A: "X", S: "v", C: "Y", D: "D" },
};
// The four bearers, two near and two behind them: hair and coat.
const BEARERS = [{ A: "X", C: "c", D: "K" }, { A: "a", C: "j", D: "a" }, { A: "a", C: "u", D: "c", long: true }, { A: "k", C: "J", D: "j" }];

// The straw figure of him, sitting, drawn at (ox, oy) on a grid: 20 wide, 17
// tall. stage 0: half stuffed, slack; 1: stuffed, bare head; 2: with the big
// beret and the pipe. Straw at the neck, the cuffs and the ankles, a
// sackcloth face with a stitched cross of an eye: a dummy, not a man.
function figure(g, ox, oy, stage) {
  const [P0, H0, V0] = pen(g), P = (x, y, c) => P0(ox + x, oy + y, c), H = (a, b, y, c) => H0(ox + a, ox + b, oy + y, c);
  const full = stage > 0;
  // the coat, patched
  H(6, 11, 8, "C"); for (let y = 9; y <= 14; y++) H(full ? 4 : 6, full ? 13 : 11, y, "C");
  H(5, 12, 14, "c"); H(6, 7, 11, "J"); H(6, 7, 12, "J"); H(10, 11, 10, "j"); P(9, 9, "a"); P(9, 11, "a"); P(9, 13, "a");
  // the legs out in front, straw at the ankles
  H(10, 15, 15, "P"); H(10, 15, 16, "P");
  if (full) { P(16, 14, "y"); P(16, 15, "y"); P(17, 15, "y"); P(16, 16, "Y"); P(17, 16, "y"); H(17, 18, 16, "a"); P(18, 15, "a"); }
  // the arm, a tuft of straw for a hand
  H(11, 14, 11, "c"); P(15, 10, "y"); P(15, 11, "y"); P(16, 11, "Y"); P(16, 12, "y"); P(15, 12, "Y");
  P(3, 13, "y"); P(2, 14, "Y"); P(3, 12, "y");
  // straw at the neck, out of the cuffs and the hem; a cord round the middle
  H(5, 12, 8, "y"); P(4, 9, "y"); P(3, 8, "Y"); P(13, 9, "y"); P(14, 8, "y"); P(13, 7, "Y"); P(6, 9, "Y"); P(9, 9, "Y"); P(11, 9, "y");
  P(17, 9, "y"); P(17, 11, "y"); P(18, 12, "Y"); P(14, 12, "y"); P(16, 10, "y"); P(2, 12, "y"); P(2, 15, "y"); P(4, 15, "Y");
  P(5, 15, "y"); P(8, 15, "y"); P(9, 15, "Y");
  H(full ? 5 : 6, full ? 12 : 11, 12, "p");
  // the face
  for (let y = 3; y <= 7; y++) H(6, 11, y, full ? "h" : "H");
  V0(ox + 6, oy + 3, oy + 7, "H"); P(9, 4, "k"); P(10, 5, "k"); P(10, 4, "H"); P(9, 5, "H"); P(9, 7, "a"); P(10, 7, "a"); P(8, 6, "M"); P(7, 6, "M");
  if (stage < 2) { P(7, 2, "y"); P(8, 1, "y"); P(9, 2, "Y"); P(10, 1, "y"); P(6, 2, "Y"); }
  else {
    H(6, 11, 0, "B"); H(4, 13, 1, "B"); H(3, 14, 2, "B"); P(9, -1, "B");
    P(5, 3, "y"); P(5, 4, "Y");
    P(11, 7, "a"); P(12, 7, "a"); H(13, 14, 7, "b"); H(13, 14, 6, "b");
  }
}
// The litter's box and poles, its laurel, the hand lamp at its front.
function litterBox(g, ox, oy) {
  const [P, H] = pen(g);
  H(ox, ox + 21, oy, "W"); for (let y = 1; y <= 3; y++) H(ox, ox + 21, oy + y, "X");
  H(ox + 1, ox + 20, oy + 2, "W");
  for (const x of [2, 7, 13, 18]) { P(ox + x, oy + 1, "G"); P(ox + x + 1, oy + 2, "G"); P(ox + x + 2, oy + 1, "G"); }
}
// The round: the litter on four children's shoulders with the figure on it,
// 46 x 36. Frames: walk 0-3, jump 4, slip 5, stand 6, sing 7.
const GAIT = [
  [["P", 1, 0], ["P", 6, 0], ["a", 0, 1], ["a", 6, 1]], [["P", 3, 0], ["P", 4, 0], ["a", 3, 1], ["a", 4, 1]],
  [["P", 2, 0], ["P", 5, 0], ["a", 1, 1], ["a", 5, 1]], [["P", 3, 0], ["P", 5, 0], ["a", 3, 1], ["a", 5, 1]],
];
function bearer(g, x, y, k, step, mouth) {
  const [P, H, V] = pen(g);
  H(x + 2, x + 6, y, k.A); H(x + 1, x + 6, y + 1, k.A);
  for (let r = 2; r <= 5; r++) H(x + 3, x + 6, y + r, "s");
  V(x + 1, y + 2, y + 4, k.A); V(x + 2, y + 2, y + 5, k.A);
  if (k.long) V(x + 1, y + 5, y + 7, k.A);
  P(x + 5, y + 3, "k"); P(x + 7, y + 3, "s"); P(x + 4, y + 4, "Z"); if (mouth) P(x + 6, y + 5, "k");
  for (let r = 6; r <= 12; r++) H(x + 2, x + 6, y + r, k.C);
  V(x + 2, y + 6, y + 12, k.D); P(x + 6, y + 8, "s"); P(x + 5, y + 8, k.D); P(x + 5, y + 9, k.D);
  for (const [c, dx, dy] of GAIT[step]) { if (c === "P") { V(x + dx, y + 13, y + 14, "P"); P(x + dx + 1, y + 13, "P"); } else H(x + dx, x + dx + 1, y + 14 + dy, "a"); }
}
function litterFrame(step, o = {}) {
  const g = grid(46, 38), [P, H, V] = pen(g), top = 22;
  bearer(g, 6, top - 1, BEARERS[0], (step + 1) % 4, o.mouth); // behind
  bearer(g, 37, top - 1, BEARERS[1], (step + 3) % 4, o.mouth);
  litterBox(g, 11, top + 3);
  figure(g, 12, top - 14, 2);
  H(3, 43, top + 7, "X"); H(3, 43, top + 6, "W"); // the near pole, on their shoulders
  bearer(g, 1, top, BEARERS[2], step, o.mouth);
  bearer(g, 33, top, BEARERS[3], (step + 2) % 4, o.mouth);
  H(3, 9, top + 7, "X"); H(3, 9, top + 6, "W"); H(35, 43, top + 7, "X"); H(35, 43, top + 6, "W");
  if (o.lamp) { // the hand lamp, hung under the front of the near pole
    P(29, top + 8, "k"); H(28, 30, top + 9, "k"); for (let y = 10; y <= 12; y++) H(28, 30, top + y, "Q"); P(29, top + 11, "n"); H(28, 30, top + 13, "k");
  }
  if (o.sheet) { // a canvas sheet on two sticks over the figure
    V(12, 8, top + 2, "D"); V(33, 8, top + 2, "D");
    H(14, 31, 5, "t"); H(11, 34, 6, "t"); H(10, 35, 7, "t"); H(10, 35, 8, "T"); for (let x = 11; x <= 35; x += 4) P(x, 9, "T");
  }
  return out(g);
}
const litterSheet = (o) => [...[0, 1, 2, 3, 0, 1, 1].map((s) => litterFrame(s, o)), litterFrame(1, { ...o, mouth: true })];
const LF = { stand: 6, sing: 7 };

// The figure being made, 26 x 26, resting on its litter on the ground. Frames:
// 0-2 the stages, 3-5 the same under the sheet.
function makingFrame(stage, sheet) {
  const g = grid(26, 26), [P, H, V] = pen(g);
  figure(g, 3, 5, stage);
  litterBox(g, 2, 22);
  P(1, 25, "y"); P(0, 24, "y"); P(24, 25, "y"); P(25, 24, "Y");
  if (sheet) { V(1, 3, 22, "D"); V(24, 3, 22, "D"); H(4, 21, 0, "t"); H(1, 24, 1, "t"); H(0, 25, 2, "t"); H(0, 25, 3, "T"); }
  return out(g);
}
const BERET = [["..BBBBBB..", "BBBBBBBBBB", "BBBBBBBBBB"]];
const STRAW = [["....y.....", ".y..y..Y..", "..yyyyyy.y", "yyYyyyYyyy", "YyyyYyyyyY"]];
const BREAD = [[".WWW.", "WyWyW", "XXXXX"]];
const COIN = [["yy", "yy"]];
const NOTE = [["..k..", "..kk.", "..k.k", "..k..", "kkk..", "kkk.."]];
const PUFFS = [[".AA..", "AAAA.", "AAAA.", ".AA..", "....."], [".AA..", "AAAA.", "AAAAA", ".AAA.", "..A.."]];

// A house of the village, 40 x 38: a tiled roof, a whitewashed wall with
// timber, the door on the left. Frames: 0 shut, a window lit; 1 shut, dark
// (asleep); 2 open with the householder; 3 the householder's hand out. 4-7
// the same with snow on the roof.
function houseFrame(f, snow) {
  const g = grid(40, 38), [P, H, V] = pen(g);
  V(31, 2, 7, "N"); V(32, 2, 7, "S"); H(30, 33, 1, "S");
  for (let y = 4; y <= 12; y++) { const w = Math.min(19, 4 + (y - 4) * 2); H(19 - w, 20 + w, y, y % 2 ? "R" : "V"); }
  for (let y = 13; y <= 35; y++) H(2, 37, y, "F");
  H(2, 37, 13, "D"); V(2, 13, 35, "D"); V(37, 13, 35, "D"); V(21, 14, 35, "U"); H(22, 36, 16, "D");
  H(1, 38, 36, "S"); H(1, 38, 37, "N");
  // the window
  H(24, 34, 19, "D"); for (let y = 20; y <= 27; y++) H(25, 33, y, f === 1 ? "O" : "Q"); V(29, 20, 27, "D"); H(25, 33, 23, "D"); H(24, 34, 28, "D"); V(24, 19, 28, "D"); V(34, 19, 28, "D");
  // the door
  H(5, 18, 14, "D"); V(5, 14, 35, "D"); V(18, 14, 35, "D");
  if (f < 2) { for (let y = 15; y <= 35; y++) H(6, 17, y, "X"); V(9, 15, 35, "U"); V(13, 15, 35, "U"); P(15, 26, "y"); }
  else {
    for (let y = 15; y <= 35; y++) H(6, 17, y, "O");
    V(16, 15, 35, "X"); V(17, 15, 35, "X");
    H(9, 13, 17, "a"); H(8, 14, 18, "a"); for (let y = 19; y <= 23; y++) H(9, 13, y, "s"); V(14, 19, 22, "a"); P(9, 21, "k"); P(11, 23, "Z");
    for (let y = 24; y <= 31; y++) H(8, 14, y, "j"); for (let y = 27; y <= 33; y++) H(9, 13, y, "F"); H(9, 13, 34, "P"); H(9, 13, 35, "a");
    if (f === 3) { H(4, 8, 26, "J"); H(3, 6, 27, "J"); P(1, 27, "s"); P(2, 27, "s"); P(1, 28, "s"); }
    else { V(8, 25, 29, "J"); P(8, 30, "s"); }
  }
  if (snow) { H(30, 33, 0, "n"); for (let y = 4; y <= 12; y++) { const w = Math.min(19, 4 + (y - 4) * 2); P(19 - w, y - 1, "n"); P(19 - w + 1, y - 1, "n"); P(20 + w, y - 1, "n"); P(20 + w - 1, y - 1, "n"); } H(15, 24, 3, "n"); }
  return out(g);
}
const HOUSE = [0, 1].flatMap((snow) => [0, 1, 2, 3].map((f) => houseFrame(f, snow)));
const DOOR_X = 12; // the door's middle, art px from the house frame's left

// The room seen from outside with its front away, 50 x 36: the sleeping house,
// a stone hearth at the right and in it the big log, glowing steadily. Embers
// only: no flame.
function roomFrame(snow) {
  const g = grid(50, 36), [P, H, V] = pen(g);
  for (let y = 0; y <= 6; y++) { const w = 6 + y * 3; H(Math.max(0, 24 - w), Math.min(49, 25 + w), y, y % 2 ? "R" : "V"); }
  for (let y = 7; y <= 33; y++) H(2, 47, y, "O");
  H(2, 47, 7, "D"); H(2, 47, 8, "U"); V(2, 7, 33, "D"); V(3, 7, 33, "U"); V(47, 7, 33, "D"); V(46, 7, 33, "U");
  H(1, 48, 34, "X"); H(1, 48, 35, "U");
  // the hearth: hood, mantel, jambs
  for (let y = 9; y <= 17; y++) H(33 - Math.floor((y - 9) / 4), 42 + Math.floor((y - 9) / 4), y, "N");
  H(28, 46, 18, "S"); H(28, 46, 19, "N");
  for (let y = 20; y <= 33; y++) { H(29, 31, y, y % 4 ? "S" : "N"); H(43, 45, y, y % 4 ? "S" : "N"); H(32, 42, y, "K"); }
  H(33, 41, 29, "D"); H(32, 42, 30, "X"); H(32, 42, 31, "D"); P(32, 30, "W"); P(42, 30, "W");
  for (const x of [34, 37, 40]) P(x, 30, "E"); for (const x of [35, 36, 39]) P(x, 31, "E"); H(33, 41, 32, "E"); for (const x of [34, 36, 39]) P(x, 32, "Q"); H(33, 41, 33, "A");
  // a shelf with a plate
  H(8, 17, 17, "D"); H(10, 13, 14, "f"); H(9, 14, 15, "F"); H(10, 13, 16, "f");
  if (snow) { H(18, 31, 0, "n"); H(15, 17, 1, "n"); H(32, 34, 1, "n"); }
  return out(g);
}
const ROOM = [roomFrame(false), roomFrame(true)];

// The mountain, 92 x 54: two shoulders and a summit, a charcoal burner's stack
// (an earth-covered heap, smoke from its top) on the left one, and the path
// down from beside it. Frames: 0, 1 with snow on the heights.
const PATH = [[31, 27], [45, 31], [55, 33], [43, 38], [35, 41], [51, 45], [66, 48], [74, 52]];
function mountainFrame(snow) {
  const g = grid(92, 54), [P, H, V] = pen(g);
  const ridge = [[0, 53], [10, 40], [17, 29], [32, 29], [40, 22], [52, 10], [56, 12], [64, 21], [70, 24], [80, 36], [91, 53]];
  const topAt = (x) => { for (let i = 1; i < ridge.length; i++) if (x <= ridge[i][0]) { const [a, b] = [ridge[i - 1], ridge[i]]; return Math.round(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])); } return 53; };
  for (let x = 0; x < 92; x++) {
    const t = topAt(x);
    V(x, t, 53, "m"); P(x, t, "q");
    if (x > 53) V(x, Math.max(t + 1, Math.round(10 + (x - 52) * 1.5)), 53, "I");
    if (snow) V(x, t, Math.min(53, t + (t < 24 ? 4 : 1) + (x % 3 === 0 ? 1 : 0)), "n");
  }
  for (const [x, y] of [[8, 49], [14, 45], [22, 38], [27, 47], [60, 30], [70, 40], [81, 47], [46, 26], [18, 51], [58, 50]]) { P(x, y, "I"); H(x - 1, x + 1, y + 1, "I"); P(x, y + 2, "a"); }
  for (let i = 1; i < PATH.length; i++) { const [a, b] = [PATH[i - 1], PATH[i]]; line(g, a[0], a[1], b[0], b[1], "p"); line(g, a[0], a[1] + 1, b[0], b[1] + 1, "p"); }
  // the stack on its level ground
  H(18, 31, 28, "X"); H(20, 29, 27, "a"); H(20, 29, 26, "D"); H(21, 28, 25, "D"); H(22, 27, 24, "a"); H(23, 26, 23, "D");
  H(21, 23, 26, "X"); H(25, 27, 25, "X"); P(24, 22, "K"); P(25, 22, "K");
  if (snow) { H(18, 19, 28, "n"); H(30, 31, 28, "n"); }
  return out(g);
}
const MOUNTAIN = [mountainFrame(false), mountainFrame(true)];
const SMOKE_AT = [25, 21]; // art px of the stack's top

// The cat, 14 x 9, facing right: walk 0-3, jump 4, slip 5, sit 6.
function catFrame(legs, sit) {
  const g = grid(14, 10), [P, H, V] = pen(g);
  if (sit) { H(4, 9, 5, "N"); H(4, 9, 6, "N"); H(3, 9, 7, "N"); H(3, 9, 8, "N"); H(2, 9, 9, "N"); H(8, 11, 2, "N"); H(8, 11, 3, "N"); H(8, 11, 4, "N"); P(8, 1, "N"); P(11, 1, "N"); P(10, 3, "y"); V(1, 7, 9, "N"); P(0, 6, "N"); return out(g); }
  H(3, 10, 5, "N"); H(2, 10, 6, "N"); H(3, 9, 7, "N"); V(1, 2, 5, "N"); P(0, 2, "N"); P(2, 5, "N");
  H(10, 13, 3, "N"); H(10, 13, 4, "N"); P(10, 2, "N"); P(12, 2, "N"); P(12, 3, "y");
  [[3, 9], [4, 10], [3, 9], [5, 8], [2, 11], [1, 12]][legs].forEach((x) => V(x, 8, 9, "N"));
  return out(g);
}
const CAT = [...[0, 1, 2, 3, 4, 5].map((l) => catFrame(l, false)), catFrame(0, true)];

const art = (frames, o) => ({ frames, pal: OZ_PAL, ...o });
const snowOn = (frames, maxRow = 2) => art(snowTop(frames, { rel: true, maxRow }), { ring: false });
const OLEN = olen(false), OLEN_LOW = olen(true);
const BODY = { knocker: kidSheet(KIDS.knocker, true), k1: kidSheet(KIDS.k1, false), k2: kidSheet(KIDS.k2, false) };
const LITTER = litterSheet({}), MAKING = [false, true].flatMap((sheet) => [0, 1, 2].map((s) => makingFrame(s, sheet)));
const ART = {
  olen: art(OLEN), olenLow: art(OLEN_LOW), olenSnow: snowOn(OLEN, 3),
  far: art(FAR),
  knocker: art(BODY.knocker), k1: art(BODY.k1), k2: art(BODY.k2),
  knockerSnow: snowOn(BODY.knocker), k1Snow: snowOn(BODY.k1), k2Snow: snowOn(BODY.k2),
  litter: art(LITTER), litterLamp: art(litterSheet({ lamp: true })), litterSheet: art(litterSheet({ sheet: true })), litterSheetLamp: art(litterSheet({ sheet: true, lamp: true })),
  litterSnow: snowOn(LITTER, 2),
  making: art(MAKING), beret: art(BERET), straw: art(STRAW),
  bread: art(BREAD), coin: art(COIN), note: art(NOTE), smoke: art(PUFFS, { ring: false }),
  house: art(HOUSE), room: art(ROOM), mountain: art(MOUNTAIN), cat: art(CAT),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["smoke", "stuff", "round", "lamp", "comes"];
const BY_CELL = {
  lead: ["smoke", "smoke", "stuff", "stuff", "stuff", "smoke"],
  day: ["smoke", "smoke", "round", "round", "lamp", "comes"],
};
const sceneOf = (ctx) => (BY_CELL[ctx.part] || BY_CELL.day)[cell(ctx)];
// What the weather and the hour change.
function plan(ctx) {
  const f = ctx.family, wind = windOf(ctx);
  return {
    scene: sceneOf(ctx), snow: f === "snow", sheet: f === "rain" || f === "storm", low: wind >= 2, wind,
    lamp: lampsLit(ctx), hurry: WILD(f), fog: f === "fog",
  };
}

// ---- standing things on the cards
// One picture on one card, the card kept while it lasts. o: zone, inset,
// minW (card width), room (px above the card), frame(), more(box) (HTML
// after it), drawn(box). Another of ours keeps to another card where it can.
function stand(run, id, sp, o = {}) {
  const kept = run.ozCards || (run.ozCards = {}), all = run.ozStood || (run.ozStood = {});
  if (propLive(all[id])) return all[id];
  const d = run.decorate({
    id, zone: o.zone || "top-right", w: sp.w, h: sp.h, inset: o.inset != null ? o.inset : 8, sink: 2, data: { f: 0, ...o.data },
    pick: (cards) => {
      const need = Math.max(sp.w + (o.pad != null ? o.pad : 16), o.minW || 0), up = o.room || sp.h - 2;
      const fits = (c) => c.width >= need && (c.room == null || c.room >= up);
      let c = cards.find((k) => k.el === kept[id] && fits(k));
      if (!c) {
        // the card whose space above holds the least of what is drawn (#81),
        // one that none of ours stands on where there is one
        const taken = Object.keys(kept).filter((k) => k !== id).map((k) => kept[k]);
        const all = cards.filter((k) => fits(k) && k.top >= 0 && k.top < innerHeight * 0.75), free = all.filter((k) => !taken.includes(k.el));
        const list = free.length ? free : all, need2 = { w: sp.w, up, inset: 1 };
        c = blankFirst(list.slice().sort((a, b) => blankCost(a, need2) - blankCost(b, need2) || a.top - b.top), need2)[0];
      }
      if (c) kept[id] = c.el;
      return c ? [c] : [];
    },
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: "data-spot" });
      if (o.more) box.el.insertAdjacentHTML("beforeend", o.more(box));
      if (o.drawn) o.drawn(box);
    },
    grow: fadeIn,
  });
  all[id] = d;
  return d;
}
const boxOf = (d) => (d && !d.dead ? boxesOf(d)[0] || null : null);
function setSpot(d, sp, f) {
  if (!d || d.dead) return;
  d.data.f = f;
  const box = boxOf(d);
  if (box) setFrame(box.el.querySelector("[data-spot]"), sp, f);
}

// The mountain's smoke: three slow puffs from the stack, leaning with the wind.
function smokeInto(run, host, P) {
  const S = sprites(), lean = [2, 6, 22, 34][P.wind];
  for (let i = 0; i < 3; i++) {
    const el = frameEl(S.smoke, i % 2, SMOKE_AT[0] * 2 - 2, SMOKE_AT[1] * 2 - 4, { attrs: "data-smoke" });
    el.style.opacity = "0";
    host.appendChild(el);
    run.fx(el, [{ transform: "translate(0px,0px) scale(.6)", opacity: 0 }, { transform: `translate(${lean * 0.3}px,-13px) scale(1)`, opacity: 0.95, offset: 0.35 }, { transform: `translate(${lean}px,-34px) scale(1.5)`, opacity: 0 }],
      { duration: 4200, delay: -i * 1400, iterations: Infinity, easing: "linear" });
  }
}
// The mountain on a card (data.man: the man has come down to the foot of the
// path, kept for redraws).
const mountain = (run, P) => stand(run, "mendi", sprites().mountain, {
  zone: "top-left", inset: 1, pad: 2, data: { f: P.snow ? 1 : 0 },
  drawn: (box) => {
    smokeInto(run, box.el, P);
    if (box.data.man === 1) box.el.appendChild(farMan(PATH[PATH.length - 1], 1));
  },
});
// The mountain for one scene: on its card, or on the screen's bottom edge
// where no card holds it. → { d, host, done() } or null once the run ended.
async function hill(run, P) {
  const d = mountain(run, P);
  if (!(await boxed(run, d))) return null;
  const box = boxOf(d);
  if (box) return { d, host: box.el, done: () => {} };
  const el = stage(run, sprites().mountain, 8, P.snow ? 1 : 0);
  smokeInto(run, el, P);
  return { d: null, host: el, done: () => unstage(run, el) };
}
// The top left of the far man's box for a place on the path (his feet on it).
const farAt = (p) => [p[0] * 2 - 11, p[1] * 2 - 26];
function farMan(p, dir) {
  const [x, y] = farAt(p);
  return frameEl(sprites().far, 0, x, y, { attrs: "data-far-man", flip: dir < 0 });
}
// He starts down: along the path, turning with it, stepping as he goes.
async function comeDown(run, M, ms) {
  M.host.querySelectorAll("[data-far-man]").forEach((el) => el.remove());
  if (M.d) M.d.data.man = 0;
  const S = sprites(), el = farMan(PATH[0], 1), [x0, y0] = farAt(PATH[0]);
  M.host.appendChild(el);
  const legs = PATH.length - 1, kf = [];
  for (let i = 0; i < legs; i++) {
    const a = farAt(PATH[i]), b = farAt(PATH[i + 1]), back = b[0] < a[0];
    for (const [p, at] of [[a, i / legs], [b, (i + 1) / legs]]) kf.push({ transform: `translate(${p[0] - x0}px,${p[1] - y0}px)`, offset: at });
    run.later((ms * i) / legs, () => { const w = el.firstElementChild; if (w) w.style.transform = back ? "scaleX(-1)" : ""; });
  }
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  const walk = run.fx(el, kf, { duration: ms, fill: "forwards", easing: "linear" });
  for (let t = 0; t < ms; t += 320) {
    if (!(await run.sleep(320))) return false;
    setFrame(el, S.far, (t / 320) % 2 ? 1 : 0);
  }
  await walk.finished.catch(() => {});
  if (M.d) M.d.data.man = 1;
  return !run.dead;
}

// Wait until a decoration has its box on a card (or give up).
async function boxed(run, d) {
  for (let t = 0; d && !d.dead && !boxOf(d) && t < 1500; t += 100) if (!(await run.sleep(100))) return false;
  return true;
}
// A picture on the screen's bottom edge for one scene, where no card holds it.
function stage(run, sp, x, f) {
  const el = document.createElement("div");
  el.dataset.sfStageProp = "";
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${innerHeight - sp.h}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = frameHtml(sp, f, 0, 0, { attrs: "data-spot" });
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  return el;
}
const unstage = (run, el) => {
  if (!el) return;
  const a = run.dead ? null : run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
  if (a && a.finished) a.finished.then(() => el.remove(), () => el.remove()); else el.remove();
};
// The place of a scene at a standing picture: its card's leg and the
// picture's left edge, or a stage on the bottom edge. → { d, sp, x, L, el, set(f) }
async function place(run, id, sp, o) {
  const d = stand(run, id, sp, o);
  if (!(await boxed(run, d))) return null;
  const box = boxOf(d);
  if (box) return { d, sp, x: box.x, L: cardLeg(box.card, 1, 4), el: null, set: (f) => setSpot(d, sp, f) };
  const x = Math.round(Math.min(innerWidth - sp.w - 4, innerWidth * 0.62)), el = stage(run, sp, x, o.data ? o.data.f || 0 : 0);
  return { d: null, sp, x, L: null, el, set: (f) => setFrame(el.querySelector("[data-spot]"), sp, f) };
}

// ---- the figures
const fadeAt = (C, a, o0, o1, ms) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: o0 }, { ...C.at(a, a.x, a.y), opacity: o1 }], ms);
const vanish = (C, a) => fadeAt(C, a, 1, 0, 450);
const KNOCKER = { name: "knocker" }; // data-sf-actor
function kid(run, C, kind, look) {
  const S = sprites(), sp = S[kind];
  return C.actor(sp, kind, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: [-9, -16], strips: { snow: S[`${kind}Snow`] }, glow: 60, mouth: [8, 12] }) });
}
function bearers(run, C, P, look) {
  const S = sprites(), sp = S[P.sheet ? (P.lamp ? "litterSheetLamp" : "litterSheet") : P.lamp ? "litterLamp" : "litter"];
  return C.actor(sp, "litter", { dress: (el) => {
    LOOKS.dress(run, el, look, { strips: P.sheet ? {} : { snow: S.litterSnow }, brow: [30, 46], mouth: [36, 54] });
    if (P.lamp) run.glow(el, 56, 2 * 30, 2 * 34);
  } });
}
function olentzero(run, C, P, look) {
  const S = sprites(), sp = P.low ? S.olenLow : S.olen;
  return C.actor(sp, "olentzero", { dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.olenSnow }, glow: 84, brow: [8, 12], mouth: [16, 22] }) });
}
// A note of the song over a singer's head, inside the singer's box.
function note(run, a, x, y) {
  return rise(run, a.el, sprites().note, x, y, { up: 14, ms: 1500, dx: (Math.random() - 0.5) * 8 });
}

// ---- the scenes
// The round at a door: the knocker ahead, the litter behind; knock, the door
// opens, the song, something into the basket, and on their way.
async function round(run, ctx, P) {
  const S = sprites(), look = LOOKS.of(ctx), snow = P.snow ? 4 : 0, shut = snow;
  const H = await place(run, "etxe", S.house, { zone: "top-right", minW: 250, room: 78, data: { f: shut }, inset: 14 });
  if (!H) return false;
  H.set(shut);
  const speed = P.hurry ? 78 : 46, kx = H.x, gap = S.knocker.w / 2 + S.litter.w / 2 - 4, lx = kx - gap;
  const y = H.L ? H.L.y : innerHeight - 2, from = H.L ? Math.max(H.L.c.l + S.litter.w / 2 - 6, lx - 130) : Math.max(S.litter.w / 2, lx - 180);
  try {
    await castPass(run, { side: 1, legs: H.L ? [H.L] : null, speed, cycle: P.hurry ? 360 : 520 }, async (C) => {
      const lit = bearers(run, C, P, look), kn = kid(run, C, KNOCKER.name, look), g = H.L || { y, x0: from, x1: innerWidth };
      kn.stand = KF.stand; lit.stand = LF.stand;
      await Promise.all([routeStepIn({ C }, lit, from, 1, 500, y, LF.stand), routeStepIn({ C }, kn, from + gap, 1, 500, y, KF.stand)]);
      await $(Promise.all([C.walk(lit, g, lx), C.walk(kn, g, kx)]).then((r) => r.every(Boolean)));
      C.pose(lit, LF.stand, 1); C.pose(kn, KF.stand, 1);
      await $(C.wait(250));
      for (let i = 0; i < 2; i++) { C.pose(kn, KF.knock, 1); await $(C.wait(260)); C.pose(kn, KF.stand, 1); await $(C.wait(200)); }
      await $(C.wait(P.hurry ? 100 : 500));
      H.set(snow + 2);
      const beats = P.hurry ? 4 : 9;
      for (let i = 0; i < beats; i++) {
        C.pose(kn, i % 2 ? KF.stand : KF.sing, 1); C.pose(lit, i % 2 ? LF.sing : LF.stand, 1);
        if (i % 3 !== 2) { if (i % 2 && !P.sheet) note(run, lit, 16 + 24 * ((i >> 1) % 2), 30); else note(run, kn, 14, 0); }
        await $(C.wait(360));
      }
      C.pose(kn, KF.stand, 1); C.pose(lit, LF.stand, 1);
      H.set(snow + 3);
      await $(C.wait(400));
      // from the householder's hand into the basket
      const gift = (run.ozGift = (run.ozGift || 0) + 1) % 2 ? S.bread : S.coin;
      const hand = { x: H.x + 4, y: y - 22 }, basket = { x: kx + 7, y: y - 12 };
      await $(C.toss(gift, 0, hand, basket, 12, 650, { attrs: "data-sf-gift" }));
      wearFrame(kn.el, S.bread, 16, 19, "food", 0);
      H.set(snow + 2);
      C.pose(kn, KF.cheer, 1); C.pose(lit, LF.sing, 1);
      await $(C.wait(P.hurry ? 300 : 800));
      C.pose(kn, KF.stand, 1); C.pose(lit, LF.stand, 1);
      H.set(shut);
      await $(C.wait(400));
      // on to the next door
      const far = H.L ? H.L.c.r - kn.w / 2 + 4 : innerWidth + S.litter.w, on = Math.max(0, far - kx);
      await $(Promise.all([C.walk(lit, g, lx + on), C.walk(kn, g, kx + on)]).then((r) => r.every(Boolean)));
      await $(Promise.all([vanish(C, lit), vanish(C, kn)]).then((r) => r.every(Boolean)));
    });
  } finally {
    unstage(run, H.el);
  }
  return true;
}
// Dusk: the round goes on with the lamp while, high up, he starts down.
async function dusk(run, ctx, P) {
  const H = stand(run, "etxe", sprites().house, { zone: "top-right", minW: 250, room: 78, data: { f: P.snow ? 4 : 0 }, inset: 14 });
  if (!(await boxed(run, H))) return false;
  const M = await hill(run, P);
  if (!M) return false;
  try {
    await Promise.all([round(run, ctx, P), comeDown(run, M, P.hurry ? 7000 : 13000)]);
  } finally {
    M.done();
  }
  return true;
}
// The 23rd: two children stuff the figure and set the big beret on its head.
async function stuff(run, ctx, P) {
  const S = sprites(), look = LOOKS.of(ctx), D = diaryOf(run, "ozDate", {}), over = P.sheet ? 3 : 0;
  const done = !!D.st.beret;
  const M = await place(run, "lasto", S.making, { zone: "top-right", inset: 44, minW: 190, room: 68, data: { f: over + (done ? 2 : 0) } });
  if (!M) return false;
  M.set(over + (done ? 2 : 0));
  const far = await hill(run, P);
  if (!far) return false;
  const speed = P.hurry ? 84 : 52, ax = M.x - 8, bx = M.x + S.making.w + 8, y = M.L ? M.L.y : innerHeight - 2;
  try {
    await castPass(run, { side: 1, legs: M.L ? [M.L] : null, speed, cycle: P.hurry ? 340 : 500 }, async (C) => {
      const a = kid(run, C, "k1", look), b = kid(run, C, "k2", look), g = M.L || { y, x0: 0, x1: innerWidth };
      a.stand = b.stand = KF.stand;
      const from = M.L ? Math.max(M.L.c.l + 14, ax - 110) : ax - 140;
      await Promise.all([routeStepIn({ C }, a, from, 1, 500, y, KF.stand), routeStepIn({ C }, b, bx + 2, -1, 500, y, KF.stand)]);
      await $(C.walk(a, g, ax));
      C.pose(a, KF.stand, 1); C.pose(b, KF.stand, -1);
      const tuck = async (n) => {
        for (let i = 0; i < n; i++) {
          C.pose(a, i % 2 ? KF.stand : KF.stuff, 1); C.pose(b, i % 2 ? KF.stuff : KF.stand, -1);
          puff(run, i % 2 ? M.x + 40 : M.x + 14, y - 24, { n: 4, colour: "#e8c24a", spread: 14 });
          await $(C.wait(420));
        }
      };
      if (!done) {
        await tuck(6);
        M.set(over + 1);
        await tuck(4);
        C.pose(b, KF.stand, -1);
        C.pose(a, KF.up, 1);
        const beret = wearFrame(a.el, S.beret, 10, 2, "beret", 0);
        await $(C.wait(900));
        beret.remove();
        await $(C.toss(S.beret, 0, { x: a.x + 10, y: a.y - 24 }, { x: M.x + 24, y: y - S.making.h + 16 }, 18, 800, { attrs: "data-sf-beret" }));
        diaryMark(D, "beret");
        M.set(over + 2);
        await $(C.wait(300));
      } else await tuck(5);
      C.pose(a, KF.cheer, 1); C.pose(b, KF.cheer, -1);
      await $(C.wait(1800));
      C.pose(a, KF.stand, 1); C.pose(b, KF.stand, -1);
      await $(C.wait(2200));
      await $(C.walk(a, g, from));
      await $(Promise.all([vanish(C, a), vanish(C, b)]).then((r) => r.every(Boolean)));
    });
  } finally {
    unstage(run, M.el);
    far.done();
  }
  return true;
}
// Small hours, dawn and the night of the 23rd: the mountain, its smoke, a cat.
async function smoke(run, ctx, P) {
  const S = sprites(), look = LOOKS.of(ctx);
  const M = await hill(run, P);
  if (!M) return false;
  const side = (run.ozCat = -(run.ozCat || -1));
  await cardPass(run, {
    sprite: S.cat, name: "cat", side, look, speed: P.hurry ? 60 : 34, cycle: 560,
    dress: (el) => LOOKS.dress(run, el, { ...look, acc: null, sweat: false }, { glow: 46 }),
  });
  await run.sleep(1800);
  M.done();
  return true;
}
// The night of the 24th: the houses asleep; he walks between them, and one
// time in two stops in one to warm his hands, well away from the glowing log.
async function comes(run, ctx, P) {
  const S = sprites(), look = LOOKS.of(ctx), snow = P.snow ? 1 : 0;
  const n = run.ozN || 0;
  run.ozN = n + 1;
  const R = stand(run, "sutondo", S.room, {
    zone: "top-right", inset: 14, minW: 150, data: { f: snow },
    more: () => steadyGlowHtml(46, 74, 62, { opacity: 0.55, attrs: "data-log-glow" }),
  });
  if (!(await boxed(run, R))) return false;
  setSpot(R, S.room, snow);
  const H = stand(run, "etxe", S.house, { zone: "top-left", inset: 14, data: { f: snow * 4 + 1 } });
  setSpot(H, S.house, snow * 4 + 1);
  if (!(await boxed(run, H))) return false;
  const M = await hill(run, P);
  if (!M) return false;
  const box = boxOf(R), hearth = n % 2 === 0 && box;
  const speed = P.hurry ? 72 : 36;
  const to = hearth ? routeToCard(run, box.card.el, 1, {}) : null;
  const legs = to ? to.legs : routeVia(run, { side: n % 4 < 2 ? 1 : -1, room: 56, max: 3 });
  await castPass(run, { side: 1, legs, speed, cycle: P.hurry ? 340 : 620, stand: 6 }, async (C, rl) => {
    const a = olentzero(run, C, P, look), side = rl && rl[0] ? Math.sign(rl[0].x1 - rl[0].x0) || 1 : 1;
    if (!rl) return C.stroll(a, side, 9000);
    await $(C.drop(a, rl[0], rl[0].x0, side));
    for (let i = 0; i < rl.length; i++) {
      const g = rl[i], d = Math.sign(g.x1 - g.x0) || 1;
      if (i) await $(legHop(C, a, g, 4));
      if (to && i === to.k) {
        const x = box.x + 24; // the log starts 40 px further on than his hands reach
        await $(C.walk(a, g, x));
        C.pose(a, 6, 1);
        await $(C.wait(300));
        await $(LOOKS.within([a.el], () => C.hold([[a, 7, 1]], P.hurry ? 1600 : 3400)));
        C.pose(a, 6, 1);
        await $(C.wait(400));
      }
      await $(C.walk(a, g, g.x1));
    }
    await $(C.exit(a, side));
  });
  M.done();
  await run.sleep(900);
  return true;
}
const PLAY = { smoke, stuff, round, lamp: dusk, comes };

// ---- one sequence
async function play(run, ctx) {
  const P = plan(ctx);
  if (!(await run.settle(1500))) return;
  // a new time of day: what stood for the last one goes
  if (run.ozScene && run.ozScene !== P.scene) {
    for (const d of Object.values(run.ozStood || {})) if (propLive(d)) await DECOR.retire(d);
    run.ozStood = {}; run.ozCards = {};
  }
  run.ozScene = P.scene;
  await PLAY[P.scene](run, ctx, P);
  await run.sleep(900);
}

defineSeason({
  id: "olentzero-fr",
  name: "Olentzero",
  aka: ["Olentzaro", "Orentzaro", "Onentzaro"],
  since: "0.3.4",
  cultures: ["france"],
  date: DATE.fixed(12, 24),
  region: ["Nouvelle-Aquitaine"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child who knocks", select: '[data-sf-actor="knocker"]' },
    decor: { name: "the house", id: "etxe", min: 1 },
  },
  internals: { ART, sprites, SCENES, BY_CELL, sceneOf, plan, KF, LF, OLEN, BODY, LITTER, MAKING, HOUSE, ROOM, MOUNTAIN, PATH, DOOR_X, SMOKE_AT, FAR, KIDS, BEARERS },
});
