// Skyfolk 0.3.4, show file "epiphanie-fr": built from src/seasons/epiphanie-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "epiphanie-fr";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SHOW, blank, blankCost, cast, castPass, defineSeason, diaryMark, diaryOf, dots, evening, fr, frameHtml, glowHtml, grid, hl, inHand, lazyArt, line, mirror, onActor, out, pickCard, propDrop, propLeg, propLive, propSet, puff, px, settleIn, smallHours, snowTop, stamp, tint, walkRoute } = K;
{ // the show's own code
// epiphanie-fr: Épiphanie in France, the Sunday after 1 January only (before dawn a baker sets cakes in the shop window; at dawn a grown-up stops at its door and goes home with a paper bag; in the morning the cake waits in its paper with a paper crown folded on top and a child looks at it; in the afternoon the cake is cut into one slice more than there are people, the child crawls under the table and calls who gets each one, someone holds up the charm and is crowned or crowns the child; from dusk the crown stays on, the extra slice waits, crumbs)
//
// A home and a baker's shop on the cards. From the sources (their ids in the
// show's research notes): the Sunday after 1 January (s12, s119); the flat
// round puff-pastry galette (s11, s118), the southern ring of brioche with
// candied fruit (s118, s11), drawn once in the shop window; one slice more
// than there are people, the "share of the poor", set on its own plate
// (s11, s118); the youngest under the table calling who gets each slice
// (s11, s118); the charm, a dried bean (s11, s118); the gold paper crown the
// finder wears or gives (s11, s12). No source gives a time of day: the
// placing of each beat is the show's own, as are the baker, the walk home
// with the bag, the window behind the table and all the weather. The three
// kings' crib figures are left out, as are wine, drinking and any infant
// figure as the charm.
//
// The story, by phase (plan() decides; the unit tests pin it down):
//   small hours: the baker sets a cake in the shop window.
//   dawn: a grown-up stops at the door, takes a paper bag and walks on;
//     the bag is wet in rain.
//   morning: the cake in its paper, the crown folded on top; the child
//     reaches up to it.
//   afternoon: the cake cut in four, a slice set aside; the child under the
//     table calls the other three, turning to who gets each, and comes out
//     for its own; the bean in one of them is held up; the gold crown goes on
//     the finder, or the next time on the child.
//   dusk and night: the crown stays on; the extra slice and crumbs on the
//     table.
// The table is indoors (LOOKS.of's indoor: no umbrella, no snow on heads);
// the weather shows in the window behind it. At the shop the walkers are out
// of doors, as on the stroll that stands in where no card is wide enough.

// ---- art
const EF_PAL = {
  ...PAL,
  G: "#eeb24a", // puff pastry
  L: "#ffdc7a", // pastry, lit
  P: "#9c5a1c", // crust
  Q: "#c67f2a", // scoring
  q: "#c98f12", // gold paper, a fold
  c: "#f4e6c0", // almond cream, cream
  W: "#fbe7b0", // the shop's lit inside
  C: "#aab6c4", // grey sky, cloud
  t: "#f0a060", // dusk sky
  z: "#222c4e", // night sky
  j: "#3a3446", // dark coat
  x: "#8e2f4a", // dark red jumper
  m: "#2b3a67", // navy
  f: "#2f6b50", // green awning, shop front
  T: "#a9c8e6", // the tablecloth from above
  F: "#6f9cc8", // the tablecloth's hanging edge
  M: "#dfe6ec", // fog
  S: "#566080", // fog at night
  R: "#b5403a", // the room's curtains
  D: "#8e2f2c", // their folds
};

// The child, 12 × 15, facing right: H hair, C jumper, L trousers, B shoes.
// Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7 (on tiptoe, an arm up),
// cheer 8, hold 9 (a slice in front).
const KID_TOP = ["...HHHH...", "..HHHHHH..", "..HHssss..", "..Hsssks..", "...ssss...", "...ssss...", "..CCCCCC..", "..CCCCCCs.", "..CCCCCC..", "..CCCCCC..", "...LLLL..."];
const KID_STILL = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], KID_STILL, KID_STILL, KID_STILL, KID_STILL,
];
const KID_ARMS = [
  {}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, { 7: "sCCCCCCCCs" }, { 7: "sCCCCCCCCs", 8: "..CCCCCC.." }, {},
  { 7: "..CCCCCC.." },
  { 2: "s.HHssss.s", 3: "C.Hsssks.C", 4: "C..ssss..C", 5: ".C.ssss.C.", 7: "..CCCCCC.." },
  { 7: "..CCCCCCCs" },
];
const KID = KID_LEGS.map((legs, i) => {
  const f = [...fr(KID_TOP, KID_ARMS[i]), ...legs].map((r) => `.${r}.`), none = blank(12, 1);
  // on tiptoe: a row higher, the arm up past the edge of the table
  return i === 7 ? dots([...f.slice(0, 12), "...LL..LL...", "...LL..LL...", "...BB..BB..."], [[11, 2, "s"], [11, 3, "C"], [10, 4, "C"], [10, 5, "C"], [9, 6, "C"]]) : [...none, ...f];
});
// The child on hands and knees under the table, 14 × 8, facing right. Frames:
// crawl 0–3, call 4 (head up, mouth open, a hand out).
const UNDER_TOP = [".........HHH..", "........HHHHH.", "........HHsks.", "..CCCCCCCssss.", ".CCCCCCCCCC...", ".LLCCCCCCCC..."];
const UNDER = [
  [...UNDER_TOP, ".LL.LL...C..C.", "BB.BB....ss.ss"],
  [...UNDER_TOP, "..LLL.....CC..", "..BBB.....ss.."],
  [...UNDER_TOP, ".LL..LL..C.C..", "BB...BB..ss.s."],
  [...UNDER_TOP, "..LLL.....CC..", "..BBB.....ss.."],
  [".........HHH..", "........HHsks.", "........HHsss.", "..CCCCCCCsakCs", ".CCCCCCCCCCCss", ".LLCCCCCCCC...", ".LL.LL...C....", "BB.BB....ss..."],
];
// A grown-up, 12 × 17: H hair, C coat or jumper, J front, L legs, B shoes, N a
// white cap. Front hand (9, 8). Frames: walk 0–3, jump 4, slip 5, stand 6,
// give 7 (the front arm out), show 8 (the back arm up, the front one out),
// lift 9 (the front arm up), and walking so 10–11.
const AD_TOP = ["....HHHH....", "...HHHHHH...", "..HHHsssss..", "..HHsssks...", "...HHssss...", "....ssss....", "...CCCCCC...", "..CCJJJJCC..", "..CCJJJJCs..", "..sCJJJJC...", "...CJJJJC...", "...CCCCCC...", "...CCCCCC..."];
const AD_STILL = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  AD_STILL, AD_STILL, AD_STILL, AD_STILL,
];
AD_LEGS.push(AD_LEGS[0], AD_LEGS[1]);
const AD_ARMS = [
  {}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, {}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, { 6: ".s.CCCCCC.s.", 7: "..CCJJJJCC.." }, { 8: "sCCCJJJJCCCs", 9: "...CJJJJC..." }, {},
  { 8: "..CCJJJJCCCs", 9: "...CJJJJC..." },
  { 8: "..CCJJJJCCCs", 9: "...CJJJJC..." },
  ...Array(3).fill({ 8: "..CCJJJJC...", 9: "..sCJJJJC..." }),
];
const FRONT_UP = [[10, 0, "s"], [10, 1, "C"], [10, 2, "C"], [10, 3, "C"], [10, 4, "C"], [9, 5, "C"], [9, 6, "C"]];
const UP = { 8: [[1, 0, "s"], [1, 1, "C"], [1, 2, "C"], [1, 3, "C"], [1, 4, "C"], [2, 5, "C"], [2, 6, "C"]], 9: FRONT_UP, 10: FRONT_UP, 11: FRONT_UP };
const adult = (top) => AD_LEGS.map((legs, i) => [...dots(fr(top, AD_ARMS[i]), UP[i] || []), ...legs]);
const PEOPLE = {
  child: [KID, { H: "a", C: "r", L: "m", B: "a" }],
  parent: [adult(AD_TOP), { H: "k", C: "m", J: "u", L: "j", B: "a" }],
  partner: [adult(fr(AD_TOP, { 0: "...HHHHH....", 1: "..HHHHHHH...", 4: "..HHHssss...", 5: "..HHssss...." })), { H: "b", C: "x", J: "x", L: "k", B: "a" }],
  baker: [adult(fr(AD_TOP, { 0: "...NNNNN....", 1: "...NNNNNN...", 9: "..sCNNNNC...", 10: "...CNNNNC...", 11: "...NNNNNN...", 12: "...NNNNNN..." })), { H: "a", C: "w", J: "w", N: "n", L: "j", B: "k" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const JUMP = 4, STAND = 6, GIVE = 7, SHOW = 8, LIFT = 9, LIFTED = 10, REACH = 7, CHEER = 8, HOLDING = 9, CALL = 4;
// What the child calls out: a small bubble with the head of the one who gets
// the slice, 9 × 8, its tail towards the child. Frames: child, parent,
// partner with the child on the left, then the same on the right.
const CALLED = ["child", "parent", "partner"];
const HEADS = { child: ["HHHH.", "HHsss", "HHsks", ".sss.", "CCCC."], parent: [".HHHH", "HHsss", "HHsks", ".ssss", ".CCCC"], partner: ["HHHHH", "HHsss", "HHsks", "HHsss", "HCCCC"] };
const BUBBLES = CALLED.map((who) => stamp([".nnnnnnn.", ...Array(5).fill("nnnnnnnnn"), ".nnnnnnn.", ".nn......"], tint([HEADS[who]], PEOPLE[who][1])[0], 2, 1));
const CALLS = [...BUBBLES, ...BUBBLES.map((b) => [...b.slice(0, 7), "......nn."])];

// The gold paper crown, 9 × 6; the charm, a small white bean between two
// fingers, 4 × 4.
const CROWN = ["y...y...y", "yy..y..yy", "yyy.y.yyy", "yyyyyyyyy", "yqyyqyyqy", "qqqqqqqqq"];
const CHARM = ["nnn.", "cnnn", "s..s", ".ss."];
// A paper bag from the baker, 7 × 8: dry; and in the rain, its paper soaked
// dark from the foot up, with drops on it.
const BAG = [".l...l.", "llllll.", "lccccll", "lccccll", "lcPGPll", "lcGPGll", "lccccll", "llllll."];
const BAG_WET = [".l...l.", "llvlll.", "lccccvl", "lbccbll", "bbbcbbb", "bbvbbbb", "bbbbbvb", "bbbbbb."];

// A galette: a flat round of puff pastry seen from above at an angle, w × d
// and one row of crust below it, its top scored in a lattice. have: the
// quarters still there (1 back left, 2 back right, 4 front left, 8 front
// right); cut: the two cuts drawn. Where a quarter is gone the cream shows
// on the cut side of the one behind it.
const ALL = 15;
const cake = (have, cut = false, w = 22, d = 9) => {
  const g = grid(w, d + 2), mx = Math.floor(w / 2) - 1, my = Math.floor(d / 2);
  const inside = (x, y) => ((x - (w - 1) / 2) / (w / 2)) ** 2 + ((y - (d - 1) / 2) / (d / 2)) ** 2 <= 1;
  const there = (x, y) => inside(x, y) && have & (1 << ((x > mx ? 1 : 0) + (y > my ? 2 : 0)));
  for (let y = 0; y < d; y++) for (let x = 0; x < w; x++) {
    if (!there(x, y)) continue;
    const open = inside(x, y + 1) && !there(x, y + 1), rim = !(inside(x - 1, y) && inside(x + 1, y) && inside(x, y - 1) && inside(x, y + 1));
    px(g, x, y + 1, open ? "c" : "P");
    if (open) px(g, x, y + 2, "P");
    px(g, x, y, cut && (x === mx || y === my) ? "a" : rim ? "G" : (x + y + 1) % 6 === 0 || (x - y + 42 + (w - 1) % 6) % 6 === 0 ? "Q" : "L");
  }
  return out(g);
};
const GALETTE = cake(ALL);
// One slice on its plate, 11 × 7 (the back left quarter, its cream showing).
const SLICE = cake(1).slice(0, 7).map((r) => r.slice(0, 11));
// A slice in the hand, 8 × 6, small enough to leave faces and the crown in
// sight; the same with a bite gone; and with the bean where it was bitten.
const PIECE = cake(1, false, 16, 6).slice(0, 6).map((r) => r.slice(0, 8));
const BITTEN = PIECE.map((r, y) => r.slice(0, 6 - (y % 2)).padEnd(8, "."));
const FOUND = dots(BITTEN, [[4, 2, "n"], [5, 2, "n"], [4, 3, "n"], [5, 3, "n"], [3, 2, "a"], [3, 3, "a"], [4, 4, "a"], [5, 4, "a"], [4, 1, "a"], [5, 1, "a"]]);
// A plate, w × d.
const plate = (w, d) => {
  const g = grid(w, d), inside = (x, y) => ((x - (w - 1) / 2) / (w / 2)) ** 2 + ((y - (d - 1) / 2) / (d / 2)) ** 2 <= 1;
  for (let y = 0; y < d; y++) for (let x = 0; x < w; x++) if (inside(x, y)) px(g, x, y, inside(x - 1, y) && inside(x + 1, y) && inside(x, y + 1) && inside(x, y - 1) ? "n" : "F");
  return out(g);
};
// The galette on its board in the baker's hands, 14 × 7, and in the window.
const CARRIED = [...cake(ALL, false, 14, 5).slice(0, 6), "wwwwwwwwwwwwww"];
const MINI = cake(ALL, false, 10, 4).slice(0, 5);
// A dark line round rows, so a thing reads on another of its colour.
const ringed = (rows) => {
  const g = blank(rows[0].length + 2, rows.length + 2), at = (x, y) => (rows[y] && rows[y][x]) || ".";
  return stamp(g.map((r, y) => [...r].map((_, x) => ([[0, 1], [2, 1], [1, 0], [1, 2]].some(([i, j]) => at(x - i, y - j) !== ".") ? "o" : ".")).join("")), rows, 1, 1);
};

// The table, 46 × 30, seen a little from above: the cloth's top (rows
// 11–18) with what lies on it, its hanging edge (19–20), the legs (21–29)
// with room beneath for a child. Frames: 0 the cake in its paper, the crown
// folded on top; 1 the cake on its plate, the crown beside; 2 cut in four;
// 3 one slice set aside on a plate of its own; 4–6 two, one and none of the
// others left; 7 the crown gone too. SLICES: the slices in the cake then.
const PAPER = 0, WHOLE = 1, CUT = 2, ASIDE = 3, SERVED = 6, AFTER = 7;
const SLICES = [0, 0, 4, 3, 2, 1, 0, 0];
const HAVE = [ALL, ALL, ALL, 7, 3, 1, 0, 0];
const FOLDED = ["y..y..y..y", "yy.yy.yy.y", "yyyyyyyyyy", "qqqqqqqqqq"];
const CAKE_X = 12, CAKE_Y = 7, SIDE_X = 34;
const table = (f) => {
  const g0 = grid(46, 30);
  for (let y = 11; y < 19; y++) { const k = Math.max(0, Math.ceil((14 - y) / 2)); hl(g0, k, 45 - k, y, "T"); }
  hl(g0, 0, 45, 19, "F"); hl(g0, 0, 45, 20, "n");
  for (let y = 21; y < 30; y++) for (const [x, ch] of [[2, "a"], [3, "b"], [42, "b"], [43, "a"]]) px(g0, x, y, ch);
  let g = out(g0);
  if (f === PAPER) {
    // the baker's paper, its corners turned up
    const paper = grid(30, 9);
    for (let y = 0; y < 9; y++) hl(paper, 2 - Math.floor(y / 4), 27 + Math.floor(y / 4), y, y === 8 ? "C" : "w");
    for (const [x, y] of [[2, 0], [3, 0], [2, 1], [26, 0], [27, 0], [27, 1], [0, 7], [1, 7], [28, 7], [29, 7]]) px(paper, x, y, "C");
    g = stamp(stamp(g, out(paper), CAKE_X - 4, 10), GALETTE, CAKE_X, CAKE_Y);
    return stamp(g, ringed(FOLDED), CAKE_X + 5, CAKE_Y - 1);
  }
  g = stamp(g, plate(24, 9), CAKE_X - 1, 9);
  g = stamp(g, cake(HAVE[f], f >= CUT), CAKE_X, CAKE_Y);
  if (f <= SERVED) g = stamp(g, ringed(CROWN), 0, 8);
  if (f >= ASIDE) g = stamp(stamp(g, plate(12, 6), SIDE_X, 13), SLICE, SIDE_X, 9);
  if (f >= SERVED) g = dots(g, [[16, 12, "P"], [18, 13, "Q"], [19, 15, "P"], [26, 14, "Q"], [24, 16, "P"], [9, 17, "Q"]]);
  if (f === AFTER) g = dots(g, [[5, 14, "Q"], [6, 14, "P"], [33, 17, "Q"]]);
  return g;
};
const TABLE = SLICES.map((_, f) => table(f));

// The room's window behind the table, 28 × 15, between its curtains: the sky
// in four panes, and what the weather adds. Frames of the pane: 0 day,
// 1 grey, 2 dusk, 3 night.
const SKIES = ["day", "grey", "dusk", "night"];
const PANE = ["v", "C", "t", "z"].map((ink) => {
  const g = grid(20, 15);
  for (let y = 1; y < 13; y++) hl(g, 1, 18, y, ink);
  hl(g, 0, 19, 0, "w");
  for (let y = 0; y < 14; y++) { px(g, 0, y, "w"); px(g, 9, y, "w"); px(g, 10, y, "w"); px(g, 19, y, "w"); }
  hl(g, 1, 18, 6, "w");
  hl(g, 0, 19, 13, "w"); hl(g, 0, 19, 14, "l");
  const all = grid(28, 15);
  const half = ["RDRRR", "RDRRR", "RDRRR", "RDRR.", "RDRR.", "RDRR.", "RDR..", "RDR..", "yyy..", "RDR..", "RDRR.", "RDRR.", "RDRR.", "RDRR."];
  hl(all, 0, 27, 0, "a");
  return stamp(stamp(stamp(out(all), out(g), 4, 0), half, 0, 1), mirror(half), 23, 1);
});
// What is seen in it: 0 nothing, 1 the sun (in an upper pane, clear of the
// cake), 2 a cloud, 3 rain on the pane, 4 snow falling and lying on the sill,
// 5 fog, 6 fog at night, 7 stars and a moon, 8 frost in the corners (over any
// of the others).
const ONS = ["none", "sun", "cloud", "rain", "snow", "fog", "fognight", "stars", "frost"];
const VIEW = ONS.map((on) => {
  let g = blank(20, 15);
  const set = (list, ch) => { g = dots(g, list.map(([x, y]) => [x, y, ch])); };
  if (on === "sun") { set([[14, 1], [15, 1], [13, 2], [14, 2], [15, 2], [16, 2], [13, 3], [14, 3], [15, 3], [16, 3], [13, 4], [14, 4], [15, 4], [16, 4], [14, 5], [15, 5]], "y"); set([[11, 3], [18, 3], [12, 1], [17, 1], [12, 5], [17, 5], [14, 2], [14, 3]], "L"); }
  if (on === "cloud") set([[3, 3], [4, 3], [5, 2], [6, 2], [7, 3], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [13, 9], [14, 8], [15, 8], [16, 9], [12, 10], [13, 10], [14, 10], [15, 10], [16, 10], [17, 10]], "n");
  if (on === "rain") set([[2, 2], [3, 3], [6, 1], [7, 2], [4, 8], [5, 9], [12, 2], [13, 3], [16, 4], [17, 5], [13, 8], [14, 9], [2, 10], [3, 11], [7, 7], [8, 8], [16, 10], [17, 11]], "u");
  if (on === "snow") { set([[2, 2], [6, 4], [4, 8], [13, 3], [17, 2], [15, 8], [7, 9], [12, 10], [3, 4]], "n"); for (let x = 1; x < 19; x++) if (x !== 9 && x !== 10) set([[x, 12]], "n"); set([[1, 11], [2, 11], [7, 11], [8, 11], [11, 11], [17, 11], [18, 11]], "n"); }
  if (on === "fog" || on === "fognight") for (let y = 1; y < 13; y++) for (let x = 1; x < 19; x++) if (x !== 9 && x !== 10 && y !== 6) set([[x, y]], on === "fog" ? ((y > 8 && (x * 3 + y * 5) % 7 < 3) || (x + y * 2) % 9 > 6 ? "C" : "M") : (y > 8 || (x + y * 2) % 9 > 5 ? "S" : "z"));
  if (on === "stars") { set([[3, 3], [6, 9], [2, 11], [13, 10], [17, 8]], "n"); set([[14, 2], [15, 2], [13, 3], [14, 3], [13, 4], [14, 4], [14, 5], [15, 5]], "L"); }
  if (on === "frost") set([[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [18, 1], [17, 1], [18, 2], [16, 1], [1, 12], [2, 12], [3, 12], [1, 11], [1, 10], [18, 12], [17, 12], [18, 11], [8, 1], [11, 12]], "n");
  return stamp(blank(28, 15), g, 4, 0);
});

// The baker's shop, 44 × 30: a green awning, the lit window with two shelves
// of galettes and crowns and one ring of brioche with candied fruit, the
// door. Frames: 0 one place empty on the upper shelf, 1 full, 2 one galette sold.
const SETTING = 0, FULL = 1, SOLD = 2;
const MINI_CROWN = ["y.y.y", "yyyyy", "qqqqq"];
const RING = [".llrllel.", "lrl...lel", "llelrllrl", ".lllllll."];
const SHOP = [SETTING, FULL, SOLD].map((f) => {
  let g = grid(44, 30);
  for (let y = 4; y < 30; y++) hl(g, 0, 43, y, "f");
  for (let x = 0; x < 44; x++) { const ink = Math.floor(x / 4) % 2 ? "c" : "f"; for (let y = 0; y < 4; y++) px(g, x, y, ink); if (x % 4 === 1 || x % 4 === 2) px(g, x, 4, ink); }
  for (let y = 6; y < 26; y++) hl(g, 1, 30, y, "a");
  for (let y = 7; y < 25; y++) hl(g, 2, 29, y, "W");
  hl(g, 2, 29, 15, "b"); hl(g, 2, 29, 23, "b"); hl(g, 0, 31, 26, "l");
  for (let y = 8; y < 30; y++) { hl(g, 33, 42, y, "a"); if (y > 9 && y < 21) hl(g, 35, 40, y, "W"); }
  px(g, 34, 22, "y");
  g = out(g);
  if (f !== SETTING) g = stamp(g, MINI, 3, 10);
  if (f !== SOLD) g = stamp(g, MINI, 20, 10);
  g = stamp(stamp(stamp(g, MINI_CROWN, 14, 12), MINI_CROWN, 13, 20), MINI, 20, 18);
  return stamp(g, RING, 2, 19);
});
// The weather on the shop: 0 nothing, 1 rain on the glass, 2 snow on the
// awning and the sill, 3 fog, 4 frost.
const SHOP_ONS = ["none", "rain", "snow", "fog", "frost"];
const SHOP_VIEW = SHOP_ONS.map((on) => {
  const g = grid(44, 30);
  if (on === "rain") for (const [x, y] of [[4, 8], [9, 9], [15, 7], [23, 8], [27, 10], [12, 17], [17, 18], [28, 17], [7, 16], [36, 11], [39, 14]]) { px(g, x, y, "u"); px(g, x + 1, y + 1, "u"); }
  if (on === "snow") { hl(g, 0, 43, 0, "n"); for (let x = 1; x < 44; x += 3) px(g, x, 1, "n"); hl(g, 0, 31, 25, "n"); hl(g, 3, 8, 24, "n"); hl(g, 22, 29, 24, "n"); hl(g, 33, 42, 29, "n"); }
  if (on === "fog") for (let x = 2; x < 30; x++) { // the glass misted from its edges, the middle clear
    const low = 24 - Math.round(3.5 + 2 * Math.sin(x / 3)), high = 7 + Math.round(1 + 1.4 * Math.sin(x / 4 + 1));
    for (let y = 7; y < 25; y++) if (y >= low || y <= high) px(g, x, y, y === low || y === high ? "C" : "M");
  }
  if (on === "frost") for (const [l, r, t, b] of [[2, 29, 7, 24], [35, 40, 10, 20]]) { // ferns of ice from the corners and the foot of the glass, the cakes in sight
    const deep = l < 30 ? 6 : 3;
    for (let y = t; y <= b; y++) for (let x = l; x <= r; x++) {
      const k = Math.min(x - l, r - x) + Math.min(y - t, b - y);
      if (k < deep - 2 || (k <= deep && (x + y) % 2 === 0) || b - y < (x * 5) % 3) px(g, x, y, k < deep - 2 ? "n" : "M");
    }
  }
  return out(g);
});

const EF = (frames, o = {}) => ({ frames, pal: EF_PAL, ...o });
const snowOf = (frames) => EF(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, EF(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  under: EF(tint(UNDER, PEOPLE.child[1])),
  table: EF(TABLE), pane: EF(PANE), view: EF(VIEW, { ring: false }), shop: EF(SHOP), shopView: EF(SHOP_VIEW, { ring: false }),
  crown: EF([CROWN]), charm: EF([CHARM]), slice: EF([PIECE]), sliceBitten: EF([BITTEN]), sliceFound: EF([FOUND]), call: EF(CALLS),
  bag: EF([BAG]), bagWet: EF([BAG_WET]), carried: EF([CARRIED]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// The scene of a phase: no source gives a time of day, the placing is the
// show's own.
const sceneOf = (ctx) => (smallHours(ctx) ? "baking" : ctx.phase === "dawn" ? "bakery" : ctx.phase === "morning" ? "waiting" : ctx.phase === "afternoon" ? "sharing" : "evening");
// What the window behind the table shows; frost over any of it.
function windowOf(ctx) {
  const f = ctx.family, night = ctx.phase === "night";
  const sky = night ? "night" : ctx.phase === "dusk" || ctx.phase === "dawn" ? "dusk" : f === "clear" || f === "partly" ? "day" : "grey";
  const on = f === "rain" || f === "storm" ? "rain" : f === "snow" ? "snow" : f === "fog" ? (night ? "fognight" : "fog")
    : f === "clear" ? (night ? "stars" : "sun") : f === "partly" ? "cloud" : "none";
  return { sky, on, frost: ctx.band === "freezing" };
}
// What the weather adds to the shop front, and whether the paper bag gets wet.
const shopOf = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? "rain" : ctx.family === "snow" ? "snow" : ctx.family === "fog" ? "fog" : ctx.band === "freezing" ? "frost" : "none");
const wetBag = (ctx) => ctx.family === "rain" || ctx.family === "storm";
// n: the sequence (0, 1, …), so the finder changes: even, a grown-up finds
// the charm and wears the crown; odd, another grown-up finds it and crowns
// the child. st.crowned: who was crowned today (the evening keeps it).
function plan(ctx, n = 0, st = {}) {
  const scene = sceneOf(ctx), finder = n % 2 ? "parent" : "partner";
  return {
    scene,
    table: { waiting: PAPER, sharing: WHOLE, evening: AFTER }[scene] ?? null,
    shop: { baking: SETTING, bakery: FULL }[scene] ?? null,
    window: windowOf(ctx), shopView: shopOf(ctx), wet: wetBag(ctx),
    finder, crowned: scene === "evening" ? st.crowned || "child" : n % 2 ? "child" : finder,
  };
}

// ---- the scenery: the table with the window behind it, or the baker's shop
// (one of the two at a time; the other's box draws nothing). The table's box
// is as wide as its people need, or as its card where that is narrower, and
// lower (low) where the card has less room above it: the window sits deeper
// behind the table. In a frost the shop likes a wide card, with room for a
// slip on the way to it, but only among the cards with a blank spot for it.
const BOX = { table: { w: 188, least: 112, h: 72, low: 64 }, shop: { w: 92, least: 92, h: 64, low: 64 } };
const ICY = 280; // px of card for a slip
const TABLE_W = 96, TABLE_H = 64, WIN_W = 60;
const drawTable = (box) => {
  const S = sprites(), d = box.data, x = Math.round((box.w - TABLE_W) / 2), wx = Math.round((box.w - WIN_W) / 2);
  box.el.innerHTML = d.f == null ? "" : (d.night ? glowHtml(56, x + 26, 34) : "")
    + frameHtml(S.pane, SKIES.indexOf(d.sky), wx, 0, { attrs: `data-ef="window" data-sky="${d.sky}"` })
    + frameHtml(S.view, ONS.indexOf(d.on), wx, 0, { attrs: `data-ef="view" data-on="${d.on}"` })
    + (d.frost ? frameHtml(S.view, ONS.indexOf("frost"), wx, 0, { attrs: 'data-ef="frost"' }) : "")
    + frameHtml(S.table, d.f, x, box.h - TABLE_H, { attrs: `data-ef="table" data-frame="${d.f}"` });
};
const drawShop = (box) => {
  const S = sprites(), d = box.data;
  box.el.innerHTML = d.f == null ? "" : frameHtml(S.shop, d.f, 0, 0, { attrs: `data-ef="shop" data-frame="${d.f}"` })
    + frameHtml(S.shopView, SHOP_ONS.indexOf(d.on), 0, 0, { attrs: `data-ef="shopview" data-on="${d.on}"` });
};
function prop(run, id, data) {
  const W = run.ef, size = BOX[id];
  if (propLive(W[id])) { propSet(run, W[id], data); return W[id]; }
  if (data.f == null) return null;
  const choose = (cards, w) => pickCard(cards, w, { room: size.h }) || pickCard(cards, w, { room: size.low }) || pickCard(cards, w);
  const all = DECOR.forDecor(run.owner);
  const icy = id === "shop" && run.ctx().band === "freezing" ? all.filter((c) => c.width >= ICY && !blankCost(c, { w: size.w, up: size.h })) : [];
  const card = pickCard(icy, ICY, { room: size.h }) || choose(all, size.w + 12) || choose(all, size.least + 8);
  const w = card ? Math.min(size.w, Math.floor(card.width) - 8) : size.least;
  const h = card && card.room < size.h ? size.low : size.h;
  W[`${id}El`] = card && card.el;
  return (W[id] = run.decorate({
    id, zone: "centre-top", at: 0.5, w, h, sink: 1, data: { ...data },
    pick: (cards) => {
      let c = cards.find((k) => k.el === W[`${id}El`]);
      if (!c) { c = choose(cards, w + 8); W[`${id}El`] = c ? c.el : null; }
      return c ? [c] : [];
    },
    draw: id === "table" ? drawTable : drawShop,
    grow: (box) => settleIn(run, box),
  }));
}
function scenery(run, ctx, p) {
  prop(run, "table", { f: p.table, sky: p.window.sky, on: p.window.on, frost: p.window.frost, night: ctx.phase === "night" });
  prop(run, "shop", { f: p.shop, on: p.shopView });
}
const tableTo = (run, f) => propSet(run, run.ef.table, { f }, false);
const sparkleAt = (run, x, y, colour = "#ffe36b") => puff(run, x, y, { n: 6, spread: 16, colour });

// ---- the people
const FIT = { child: { umbrella: [4, -16], mouth: [4, 12], glow: 70 }, adult: { umbrella: [6, -16], mouth: [6, 10], glow: 80 } };
// Where the crown sits on a head, and in a hand in front or held up; a slice
// in the front hand; the charm over the raised back hand; what is carried.
const CROWN_AT = { child: [4, -10], adult: [4, -10] }, CROWN_HELD = [22, 6], CROWN_HIGH = [13, -10];
const SLICE_AT = { child: [20, 7], adult: [22, 8] }, CHARM_AT = [-2, -9], BAG_AT = [17, 14], BOARD_AT = [10, 12];
const kindOf = (a) => (a.el.dataset.sfActor === "child" ? "child" : "adult");
function dress(run, el, look, who) {
  const S = sprites(), fit = who === "child" ? FIT.child : FIT.adult;
  LOOKS.dress(run, el, look, { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth });
}
// The grown-up every sharing and walk has (the live self-test looks for it).
const GROWN = { name: "parent" };
const actorOf = (C, run, look, who) => C.actor(sprites()[who], who, { dress: (el) => dress(run, el, look, who) });
const put = (run, a, what, at) => run.wear(a.el, sprites()[what], at[0], at[1], what);
const crownOn = (run, a) => put(run, a, "crown", CROWN_AT[kindOf(a)]);
// What of the cake an actor holds: a slice, a bitten one, the one with the
// bean showing, or null for none.
const holdSlice = (run, a, what) => { for (const img of a.el.querySelectorAll('img[data-look^="slice"]')) img.remove(); if (what) put(run, a, what, SLICE_AT[kindOf(a)]); };
// A walk to x on leg lg, with one slip on ice on the way where it is long enough.
const walkTo = (C, lg, a, x, slips) => walkRoute(C, [lg], { a, g: 0 }, 0, x, { slip: () => slips.left-- > 0 });
const PACE = { calm: 56, hurry: 84 };
const paceOf = (look) => (look.hurry ? PACE.hurry : PACE.calm);
// No card for the scene: its people out of doors along the bottom of the
// screen, with something of the day: the baker with a galette; a grown-up
// with the baker's bag behind a child, who wears the crown once it is given.
async function stroll(run, ctx, p, C) {
  const look = LOOKS.of(ctx), s = run.efSide, ms = Math.min(16000, ((innerWidth + 60) / (paceOf(look) * 1.4)) * 1000);
  if (p.scene === "baking") {
    const a = actorOf(C, run, look, "baker");
    put(run, a, "carried", BOARD_AT);
    return C.stroll(a, s, ms);
  }
  const k = actorOf(C, run, look, "child"), a = actorOf(C, run, look, GROWN.name);
  put(run, a, p.wet ? "bagWet" : "bag", BAG_AT);
  if (p.scene === "sharing" || p.scene === "evening") {
    crownOn(run, k);
    const u = k.el.querySelector('img[data-look="umbrella"]'); // over the crown
    if (u) u.style.top = `${FIT.child.umbrella[1] - 10}px`;
  }
  return all([C.stroll(k, s, ms), C.wait(700).then((ok) => ok && C.stroll(a, s, ms))]);
}
// A cast on the card of one of the show's things, in that thing's look (null:
// no card for it, the stroll).
async function stage(run, ctx, p, d, look, script) {
  let done = false;
  const on = propLeg(run, d, sprites().parent.h), here = !!(on && on.box);
  await castPass(run, { side: run.efSide, legs: here ? [on.leg] : null, speed: paceOf(here ? look : LOOKS.of(ctx)), stand: STAND }, async (C, L) => {
    done = !!(await (L ? script(C, L[0], on.box) : stroll(run, ctx, p, C)));
  });
  await run.sleep(1200);
  return done && !run.dead;
}
const within = (lg, x) => Math.max(lg.c.l + 12, Math.min(lg.c.r - 12, x));
// Drop in at `from` and walk to x.
const come = async (C, lg, a, from, x, wait = 0) => (await C.wait(wait)) && (await C.drop(a, lg, from, x >= from ? 1 : -1)) && C.walk(a, lg, x);
// A place far px from x on side d, or the card's end where that is nearer: in
// and out near by, so that no scene is longer on a wide card.
const nearBy = (lg, x, d, far = 120) => (d > 0 ? Math.min(lg.c.r - 16, x + far) : Math.max(lg.c.l + 16, x - far));
const go = async (C, lg, a, d, wait = 0) => (await C.wait(wait)) && (await C.walk(a, lg, nearBy(lg, a.x, d, 60))) && C.exit(a, d);
const all = async (list) => (await Promise.all(list)).every(Boolean);

// ---- the scenes
// Before dawn: the baker carries a galette to the window and sets it in the
// place left for it at the end of the upper shelf.
async function baking(run, ctx, p) {
  const look = LOOKS.of(ctx), d = run.ef.shop, slips = { left: look.slip ? 1 : 0 };
  return stage(run, ctx, p, d, look, async (C, lg, box) => {
    const a = actorOf(C, run, look, "baker"), s = run.efSide, x = within(lg, s > 0 ? box.x - 12 : box.x + 48);
    put(run, a, "carried", BOARD_AT);
    if (!(await come(C, lg, a, nearBy(lg, x, -s), x))) return false;
    if (!(await C.hold([[a, GIVE, s]], 1200))) return false;
    propDrop(a, "carried");
    propSet(run, d, { f: FULL }, false);
    sparkleAt(run, box.x + 18, box.y + 24);
    if (!(await C.hold([[a, STAND, s]], 2000))) return false;
    return (await walkTo(C, lg, a, nearBy(lg, x, -s), slips)) && C.exit(a, -s);
  });
}
// Dawn: a grown-up stops at the door and walks on with a paper bag.
async function bakery(run, ctx, p) {
  const look = LOOKS.of(ctx), d = run.ef.shop, slips = { left: look.slip ? 1 : 0 };
  return stage(run, ctx, p, d, look, async (C, lg, box) => {
    const a = actorOf(C, run, look, "parent"), s = run.efSide, x = within(lg, box.x + box.w * 0.82), from = nearBy(lg, x, -s);
    propSet(run, d, { f: FULL });
    if (!(await C.drop(a, lg, from, s)) || !(await walkTo(C, lg, a, x, slips))) return false;
    if (!(await C.hold([[a, STAND, s]], 1400))) return false;
    if (!(await C.hold([[a, GIVE, s]], 900))) return false;
    propSet(run, d, { f: SOLD }, false);
    put(run, a, p.wet ? "bagWet" : "bag", BAG_AT);
    if (!(await C.hold([[a, STAND, s]], 1400))) return false;
    return (await walkTo(C, lg, a, nearBy(lg, x, s), slips)) && C.exit(a, s);
  });
}
// The glint of the sun on the paper crown.
const glint = (run, p, x, y) => { if (p.window.on === "sun") sparkleAt(run, x, y, "#fff3b0"); };
// Morning: the cake waits; the child at the edge of the table reaches up to
// the crown.
async function waiting(run, ctx, p) {
  const look = LOOKS.of(ctx, { indoor: true }), d = run.ef.table;
  return stage(run, ctx, p, d, look, async (C, lg, box) => {
    const k = actorOf(C, run, look, "child"), s = run.efSide, cx = box.x + box.w / 2, x = within(lg, cx - s * 36);
    if (!(await come(C, lg, k, nearBy(lg, x, -s), x))) return false;
    glint(run, p, cx, box.y + 26);
    if (!(await C.hold([[k, REACH, s]], 2400))) return false;
    if (!(await C.hold([[k, [CHEER, STAND], s]], 1200, 300))) return false;
    if (!(await C.hold([[k, REACH, s]], 1500))) return false;
    return go(C, lg, k, -s);
  });
}
// Where everybody is at the table, from its middle: a grown-up at each end,
// the child in front of it (its head is below the crown and the cake), so
// nobody stands before anybody else, on a narrow card either.
const placesAt = (lg, cx) => ({ child: cx - 20, parent: within(lg, cx - 62), partner: within(lg, cx + 62) });
// Afternoon: the cake is cut, a slice set aside; the child under the table
// calls who gets each of the others; the bean in one of them; the crown.
// About 20 s with the ways in and out, on a card of any width.
async function sharing(run, ctx, p, D) {
  const look = LOOKS.of(ctx, { indoor: true }), d = run.ef.table, S = sprites();
  return stage(run, ctx, p, d, look, async (C, lg, box) => {
    const cx = Math.round(box.x + box.w / 2), floor = lg.y, at = placesAt(lg, cx);
    const P = actorOf(C, run, look, "parent"), Q = actorOf(C, run, look, "partner"), K = actorOf(C, run, look, "child");
    tableTo(run, WHOLE);
    if (!(await all([come(C, lg, K, nearBy(lg, at.child, -1, 60), at.child), come(C, lg, P, nearBy(lg, at.parent, -1, 40), at.parent, 500), come(C, lg, Q, nearBy(lg, at.partner, 1, 40), at.partner, 200)]))) return false;
    // cut, one slice more than there are people, and the extra one set aside
    if (!(await C.hold([[P, GIVE, 1], [Q, STAND, -1], [K, STAND, 1]], 600))) return false;
    tableTo(run, CUT);
    sparkleAt(run, cx, box.y + 30, "#ffffff");
    if (!(await C.hold([[P, GIVE, 1], [Q, STAND, -1]], 1100))) return false;
    tableTo(run, ASIDE);
    if (!(await C.hold([[P, STAND, 1]], 700))) return false;
    // under the table
    K.el.style.visibility = "hidden";
    const U = C.actor(S.under, "child-under", { speed: 30, cycle: 600 });
    C.place(U, at.child, floor, 1);
    if (!(await C.walk(U, lg, cx))) return false;
    // a call for each: the child turns to who gets the slice, its bubble
    // shows that head, and one slice more leaves the cake. For its own, the
    // last, it comes out and stands up.
    let left = SLICES[ASIDE];
    for (const [who, a, side] of [["partner", Q, 1], ["parent", P, -1], ["child", K, 1]]) {
      C.pose(U, CALL, side);
      const by = { x: U.x + side * 26, y: floor };
      const said = C.toss(S.call, CALLED.indexOf(who) + (side > 0 ? 0 : CALLED.length), by, by, 0, 1300, { attrs: `data-ef="call" data-for="${who}"` });
      if (!(await C.wait(600))) return false;
      if (a === K) {
        if (!(await said)) return false;
        U.el.remove();
        C.place(K, cx, floor, -1); // its hand under the last slice
        K.el.style.visibility = "";
      }
      C.pose(a, a === K ? HOLDING : GIVE, a === P ? 1 : -1);
      tableTo(run, SLICES.indexOf(--left, ASIDE));
      // the parent's goes straight from the front of the plate, below the crown
      const hand = SLICE_AT[kindOf(a)], to = onActor(a, [hand[0] + S.slice.w / 2, hand[1] + S.slice.h]);
      if (!(await C.toss(S.slice, 0, { x: a === K ? cx - 14 : cx, y: box.y + box.h - (a === P ? 26 : 34) }, to, a === Q ? 16 : a === K ? 6 : 0, 600, { attrs: 'data-ef="slice"' }))) return false;
      put(run, a, "slice", hand);
      if (!(await said) || !(await C.wait(150))) return false;
    }
    if (!(await C.wait(700))) return false;
    // everybody eats, and one of them finds the bean in the slice
    const F = p.finder === "partner" ? Q : P, fd = F === Q ? -1 : 1;
    for (const a of [P, Q, K]) holdSlice(run, a, a === F ? "sliceFound" : "sliceBitten");
    const bean = onActor(F, [SLICE_AT.adult[0] + 11, SLICE_AT.adult[1] + 7]);
    sparkleAt(run, bean.x, bean.y, "#fff3b0");
    if (!(await C.wait(1300))) return false;
    // held up between two fingers, the slice in the other hand
    holdSlice(run, F, "sliceBitten");
    put(run, F, "charm", CHARM_AT);
    const other = F === Q ? P : Q;
    if (!(await C.hold([[F, SHOW, fd], [other, GIVE, -fd], [K, HOLDING, -fd]], 2600))) return false;
    for (const a of [P, Q, K]) holdSlice(run, a, null);
    propDrop(F, "charm");
    // the crown: the parent takes it from the table; the finder gets it, or
    // steps over and sets it on the child's head
    tableTo(run, AFTER);
    const inHand = put(run, P, "crown", CROWN_HELD), mine = p.crowned === "child" ? K : F;
    if (!(await C.hold([[P, GIVE, 1], [Q, STAND, -1], [K, STAND, 1]], 700))) return false;
    if (mine === K) {
      const high = (x, y) => Object.assign(inHand.style, { left: `${Math.round(x)}px`, top: `${y}px` });
      P.carry = LIFTED;
      high(...CROWN_HIGH);
      if (!(await C.walk(P, lg, cx - 26))) return false;
      P.carry = 0;
      high(P.w / 2 + (K.x - P.x) - S.crown.w / 2, CROWN_AT.child[1] + P.h - K.h);
      if (!(await C.hold([[P, LIFT, 1], [K, STAND, 1]], 800))) return false;
      propDrop(P, "crown");
    } else {
      const c = S.crown, from = onActor(P, [CROWN_HELD[0] + c.w / 2, CROWN_HELD[1] + c.h]), to = onActor(F, [CROWN_AT.adult[0] + c.w / 2, CROWN_AT.adult[1] + c.h]);
      const over = C.toss(c, 0, from, to, 14, 900, { attrs: 'data-ef="crown"' });
      propDrop(P, "crown");
      if (!(await over)) return false;
    }
    crownOn(run, mine);
    diaryMark(D, "crowned", p.crowned);
    diaryMark(D, "turns", (D.st.turns || 0) + 1);
    sparkleAt(run, mine.x, floor - mine.h - 6);
    glint(run, p, mine.x, floor - mine.h);
    if (!(await C.hold(mine === K ? [[K, CHEER, 1], [P, STAND, 1], [Q, STAND, -1]] : [[F, GIVE, fd], [P, STAND, 1], [K, CHEER, 1]], 2400))) return false;
    return all([go(C, lg, P, -1), go(C, lg, K, -1, 500), go(C, lg, Q, 1, 200)]);
  });
}
// From dusk: the crown stays on; the extra slice still waits, and crumbs.
async function eveningAt(run, ctx, p) {
  const look = LOOKS.of(ctx, { indoor: true }), d = run.ef.table;
  return stage(run, ctx, p, d, look, async (C, lg, box) => {
    const who = p.crowned, grown = who === "parent" ? "partner" : "parent";
    const k = actorOf(C, run, look, who), g = actorOf(C, run, look, grown), cx = box.x + box.w / 2;
    crownOn(run, k);
    if (!(await all([come(C, lg, k, nearBy(lg, cx - 54, -1), within(lg, cx - 54)), come(C, lg, g, nearBy(lg, cx + 54, 1), within(lg, cx + 54), 900)]))) return false;
    if (!(await C.hold([[k, STAND, 1], [g, [GIVE, STAND], -1]], 3200, 700))) return false;
    if (!(await C.hold([[k, who === "child" ? REACH : GIVE, 1], [g, STAND, -1]], 1800))) return false;
    return all([go(C, lg, k, -1), go(C, lg, g, 1, 300)]);
  });
}
const SCENES = { baking, bakery, waiting, sharing, evening: eveningAt };

// ---- one sequence
async function epiphanie(run, ctx) {
  if (!run.ef) run.ef = {};
  run.efSide = -(run.efSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "efDate"), p = plan(ctx, D.st.turns || 0, D.st);
  scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p, D);
}

defineSeason({
  id: "epiphanie-fr",
  name: "Épiphanie",
  since: "0.3.4",
  aka: ["galette des rois", "fête des Rois", "jour des Rois"],
  cultures: ["france"],
  date: DATE.weekdayOnOrAfter(1, 2, 0),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: epiphanie,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a grown-up", select: '[data-sf-actor="parent"]' },
    decor: { name: "the table", id: "table", min: 1 },
  },
  internals: {
    ART, EF_PAL, PEOPLE, KID, UNDER, TABLE, GALETTE, SLICE, PIECE, CROWN, CHARM, SHOP, SHOP_VIEW, PANE, VIEW, RING, BOX, FOLDED,
    PAPER, WHOLE, CUT, ASIDE, SERVED, AFTER, SETTING, FULL, SOLD, SKIES, ONS, SHOP_ONS, STAND, GIVE, SHOW, CALL, CALLED, CALLS, SLICES, FOUND, MINI, CAKE_X, CAKE_Y, SIDE_X, sceneOf, plan, windowOf, shopOf, sprites,
  },
});
} // end of the show's own code
}
