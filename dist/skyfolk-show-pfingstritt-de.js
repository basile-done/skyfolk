// Skyfolk 0.3.4, show file "pfingstritt-de": built from src/seasons/pfingstritt-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "pfingstritt-de";
export const helpers = ["diary","props","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, blank, blankCost, blankFirst, boxesOf, breath, breather, castPass, cell, cycleTiles, defineSeason, diaryOf, edgeStrip, evening, fadeFrame, fadeIn, firstBox, follow, frameEl, frameHtml, grid, hl, inkCost, keepChoice, lazyArt, line, nod, out, propLive, propSet, px, rule, shadesAt, shadesOn, snowTop, spotNeed, stamp, steadyGlowHtml, sweat, tilesHtml, westernEaster, windOf } = K;
{ // the show's own code
// pfingstritt-de: Pfingstritt, the Whit Monday ride of Bad Kötzting (Easter +50, no lead-up or afterglow; a horse dozes in the small hours, ribbons are tied to a bridle at dawn; in the morning a long file of praying men rides behind a cross along a valley road, then comes back into the decorated town; in the afternoon the priest hands a young man a tiny wreath and he and his bride walk ahead of the lads through the town; from dusk the wreath lies on a cushion in a lit window)
//
// One day. The ride is a prayer, not a parade: the riders come in at one end
// of a row of cards one after the other, the cross first, then a lantern,
// then the priest, sit with bowed heads, walk slowly and leave at the far
// end. Nothing carried by the priest is drawn, and nothing comic happens on
// it. The couple is any young couple.
//   small hours  a horse dozes beside a lantern (the show's own).
//   dawn         a man ties ribbons and green to a horse's bridle (the
//                show's own).
//   morning      two scenes in turn: the ride out along a grass road; the
//                return, from the other side, over the paving of the town
//                square, past house fronts hung with pennants and cloths,
//                where the file draws up and stands a while. Both along the
//                row of cards with the least drawn above it, further apart
//                where there is something to read behind them.
//   afternoon    on the square the priest hands a young man the tiny wreath
//                (a small close view shows it between their hands); then he
//                and his bride walk at the head of the lads through the
//                decorated town, under a garland.
//   dusk, night  the wreath on its cushion in a window; a young man stops to
//                look (the show's own). Where no card can carry the
//                window, it stands with him at the bottom of the screen.
// Weather (the show's own): capes on the riders in rain, storm, snow and
// exceptional weather; the file closer together and the lantern glowing in
// fog; a slower file and, off its road, a horse resting under a tree in the
// heat; breath in the cold; the pennants stream in wind and hang wet in rain; snow on hats,
// roofs and the cross.

// ---- art
const PF_PAL = {
  ...PAL,
  c: "#9a5530", i: "#b8733a", z: "#a7a9b0", // bay, chestnut, grey coats
  m: "#4a3326", // mane and tail
  J: "#46527a", L: "#50694d", N: "#7d4c3c", // dark festive coats: blue, green, russet
  H: "#716b7a", // hat crowns, lifted so that they read on a dark page
  K: "#4a4354", // the priest's long robe
  S: "#dfe4ec", G: "#f6c945", // the silver and the gold wire
  X: "#3a2f36", // the dark edge round the tiny wreath
  E: "#e9f0f7", A: "#c3cfdc", q: "#8c97a8", x: "#d8941c", // the close view: its ground and rim, silver and gold on it
  C: "#57745c", // capes
  B: "#8fb6dc", D: "#6d93bd", // the bride's dress
  I: "#f0bd62", // the lit pane of the window
  h: "#e08a2c", p: "#8a4f86", // orange and plum cloth
  Y: "#ffe9a0", // lantern light
  T: "#57505f", // trousers, lifted so that they read on a dark page
  F: "#2f7a3c", f: "#25632f", // leaves, leaves in shade
  P: "#f1e3c4", Q: "#e6c9b4", U: "#cfdccb", // the walls of the town: cream, rose, pale green
  R: "#a4523c", V: "#7f3d2e", // roof tiles, their edge
  W: "#6f8397", // window panes by day
  M: "#b9b3a8", O: "#8f897e", // paving stones
};
const A = (frames, o = {}) => ({ frames, pal: PF_PAL, ...o });
const g2 = (rows) => rows.map((r) => [...r]);
const COAT = "@"; // a horse's coat, coloured last

// The horse (26 × 17, facing right).
const HORSE_BODY = [
  "....................m.@...",
  "...................m@@@...",
  "..................m@@@@@..",
  ".................m@@@@k@@.",
  "................m@@@@@@@@a",
  "...............m@@@@...@@a",
  ".....@@@@@@@@@@@@@@.......",
  "...m@@@@@@@@@@@@@@@.......",
  "..mm@@@@@@@@@@@@@@........",
  ".mm.@@@@@@@@@@@@@@........",
];
const LEGS = {
  s: ["....@@@@......@@@@........", "....@@@@......@@@@........", "....@@.@@.....@@.@........", "....@...@.....@..@........", "....@...@.....@..@........", "....@...@.....@..@........", "....kk..kk....kk.kk......."],
  a: ["....@@@@......@@@@........", "....@@@@......@@@@........", "...@@..@@....@@..@@.......", "...@....@....@....@.......", "..@.....@...@......@......", "..@......@..@......@......", "..kk.....kk.kk.....kk....."],
  b: ["....@@@@......@@@@........", "....@@@@......@@@@........", ".....@@@@......@@@........", ".....@@.@......@@@........", "......@.@.......@.@.......", "......@.@.......@.@.......", "......kkkk......kkkk......"],
};
// The head (columns 19–25, rows 0–5) lowered dy rows.
function headDown(rows, dy) {
  const g = g2(rows), src = g2(rows);
  for (let y = 0; y <= 5; y++) for (let x = 19; x < 26; x++) g[y][x] = ".";
  for (let y = 0; y <= 5; y++) for (let x = 19; x < 26; x++) if (src[y][x] !== "." && g[y + dy]) g[y + dy][x] = src[y][x];
  return out(g);
}
// Dozing: the neck level with the back, the head hanging at the height of the
// knees, not down at the grass, the eye shut.
const DOZE_BODY = [
  ...blank(26, 4),
  "...................mm.@...",
  ".................mm@@@@@..",
  ".....@@@@@@@@@@@@m@@@@@@..",
  "...m@@@@@@@@@@@@@@@@@kk@@.",
  "..mm@@@@@@@@@@@@@@@.@@@@@.",
  ".mm.@@@@@@@@@@@@@@...@@@@.",
];
const DOZE_HEAD = ["..@@@@", "..@@aa", "...aaa"]; // from (19, 10)
// One horse. o.legs (s, a, b), coat, ribbons, green, pose (0 standing, 1 a
// nod, 2 dozing).
function horseRows(o = {}) {
  const g = g2([...(o.pose === 2 ? DOZE_BODY : HORSE_BODY), ...LEGS[o.legs || "s"]]);
  if (o.pose === 2) DOZE_HEAD.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x + 19, y + 10, ch)));
  if (o.ribbons) { for (const [x, y, ch] of [[18, 2, "r"], [17, 3, "r"], [17, 4, "y"], [16, 5, "r"], [21, 4, "r"], [21, 5, "y"]]) px(g, x, y, ch); }
  if (o.green) { for (const [x, y] of [[19, 0], [19, 1], [20, 0], [18, 1], [16, 6], [15, 7]]) px(g, x, y, "F"); }
  let rows = out(g);
  if (o.pose === 1) rows = headDown(rows, 1);
  return rows.map((r) => r.split(COAT).join(o.coat || "c"));
}
const COATS = ["c", "i", "z"];
// Frames of the horse alone: 0 bare, 1 ribbons, 2 ribbons and green, 3 the
// same with a nod, 4 dozing.
const HORSE_FRAMES = (coat) => [horseRows({ coat }), horseRows({ coat, ribbons: true }), horseRows({ coat, ribbons: true, green: true }), horseRows({ coat, ribbons: true, green: true, pose: 1 }), horseRows({ coat, pose: 2 })];

// The rider (26 × 29; the horse on the last 17 rows). kind: "rider",
// "cross", "lantern", "priest". Every head is bowed: the chin on the chest,
// the brim tipped down before the face. He sits still; only the horse's
// legs move.
const RW = 26, RH = 29;
const HAT_HEAD = [ // from (10, 5)
  "...HHH..",
  "..HHHHH.",
  "kkHHHHH.",
  ".akkkHH.",
  ".aasskkk",
  "..asss.k",
];
const BARE_HEAD = [
  "..aaa...",
  ".aaaaa..",
  ".aaaaaa.",
  ".aaaasa.",
  "..aasss.",
  "...sss..",
];
// horse false: the man alone and what he carries (for the snow on them).
function riderRows(kind, coat, legs, jacket = "J", horse = true) {
  const g = g2(horse ? stamp(blank(RW, RH), horseRows({ coat, legs, ribbons: true, green: true }), 0, 12) : blank(RW, RH));
  const priest = kind === "priest", j = priest ? "w" : jacket, H = (x0, x1, y, ch) => hl(g, x0, x1, y, ch);
  // what he carries stands behind his hands and his hat
  if (kind === "cross") { for (let y = 0; y <= 17; y++) px(g, 19, y, "b"); H(16, 22, 3, "b"); }
  if (kind === "lantern") {
    for (let y = 8; y <= 17; y++) px(g, 19, y, "b");
    H(18, 20, 1, "k"); H(17, 21, 2, "k");
    for (let y = 3; y <= 6; y++) { px(g, 17, y, "k"); H(18, 20, y, "Y"); px(g, 21, y, "k"); }
    H(17, 21, 7, "k");
  }
  (priest ? BARE_HEAD : HAT_HEAD).forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x + 9, y + 5, ch)));
  // the back a little rounded, both hands together on the reins or the pole
  H(9, 12, 10, j); H(8, 13, 11, j); H(8, 14, 12, j); H(8, 15, 13, j); H(8, 12, 14, j); H(14, 17, 14, j); H(8, 13, 15, j); H(8, 13, 16, j); H(8, 13, 17, j);
  H(18, 19, 14, "s"); if (kind === "cross" || kind === "lantern") px(g, 19, 13, "s"); else px(g, 18, 15, "s");
  px(g, 13, 11, "n");
  if (priest) { px(g, 13, 12, "y"); H(12, 14, 13, "y"); px(g, 13, 14, "y"); H(8, 14, 18, "w"); H(9, 14, 19, "K"); H(10, 14, 20, "K"); H(11, 14, 21, "K"); H(11, 14, 22, "K"); }
  else { H(9, 14, 18, "k"); H(11, 14, 19, "k"); H(12, 14, 20, "k"); H(12, 13, 21, "k"); }
  H(12, 13, 22, "k"); H(12, 14, 23, "k");
  return out(g);
}
const RIDER_KINDS = ["cross", "lantern", "priest", "rider"];
// Frames 0–3 the walk, 4 standing.
const WALK = ["a", "s", "b", "s", "s"];
const RIDER_FRAMES = (kind, coat, jacket) => WALK.map((l) => riderRows(kind, coat, l, jacket));
// The cape (rain and snow), drawn over the rider on the outlined grid: from
// the shoulders over the horse's back.
function capeRows() {
  const g = grid(RW + 2, RH + 2);
  const rows = [[9, 12], [8, 13], [8, 14], [7, 15], [7, 16], [6, 16], [5, 15], [4, 15], [3, 14], [3, 13]];
  rows.forEach(([a, b], i) => hl(g, a + 1, b + 1, 11 + i, i === rows.length - 1 ? "k" : "C"));
  hl(g, 19, 20, 15, "s");
  return out(g);
}
const CAPE = WALK.map(() => capeRows());

// People on foot (12 × 20, facing right). Frames: 0–3 walk, 4 head bowed,
// 5 a hand held out, 6 a hop, 7 head bowed with the hand held out. who:
// "lad", "lad2", "lad3" (hat, dark coats), "groom" (a pale waistcoat, gold
// buttons, a sprig on the hat), "priest" (a white surplice over a long robe).
const P_LEGS = {
  s: ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "...kkk.kkk.."],
  a: ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".kkk.....kkk"],
  t: ["...TT..TT...", "..TT....TT..", "..kkk...kkk.", "............", "............"],
};
const JACKETS = { lad: "J", lad2: "L", lad3: "N", groom: "J", priest: "w" };
function personRows(who, legs, o = {}) {
  const g = grid(12, 20), priest = who === "priest", d = o.bow ? 2 : 0, e = o.bow ? 1 : 0;
  const H = (x0, x1, y, ch) => hl(g, x0, x1, y, ch), c = JACKETS[who];
  H(3, 8, 6, c); for (let y = 7; y <= 11; y++) H(2, 9, y, c);
  H(3, 8, 12, c); H(3, 8, 13, c);
  if (priest) {
    H(3, 8, 14, "w"); px(g, 6, 7, "y"); H(5, 7, 8, "y"); px(g, 6, 9, "y"); px(g, 6, 10, "y");
    for (let y = 15; y <= 18; y++) H(legs === "a" && y > 16 ? 2 : 3, legs === "a" && y > 16 ? 9 : 8, y, "K");
    if (legs === "a") { H(2, 3, 19, "k"); H(8, 10, 19, "k"); } else { H(4, 5, 19, "k"); H(7, 9, 19, "k"); }
  } else {
    H(3, 8, 14, "T");
    P_LEGS[legs].forEach((r, i) => [...r].forEach((ch, x) => ch !== "." && px(g, x, 15 + i, ch)));
    px(g, 6, 6, "n"); px(g, 6, 7, "n");
    if (who === "groom") { for (let y = 8; y <= 11; y++) H(6, 7, y, "w"); px(g, 7, 9, "G"); px(g, 7, 11, "G"); }
  }
  if (o.reach) { H(8, 11, 9, c); px(g, 11, 9, "s"); px(g, 11, 10, "s"); }
  else { for (let y = 7; y <= 11; y++) px(g, 3, y, priest ? "S" : "k"); px(g, 3, 12, "s"); }
  // the head last: bowed, it comes down over the collar
  const h = (x0, x1, y, ch) => H(x0 + e, x1 + e, y + d, ch);
  h(4, 8, 3, "s"); h(4, 8, 4, "s"); h(5, 7, 5, "s"); px(g, 7 + e, 3 + d, "k");
  if (priest) { h(4, 7, 1, "a"); h(3, 8, 2, "a"); h(3, 4, 3, "a"); h(3, 3, 4, "a"); }
  else { h(4, 7, 0, "H"); h(4, 7, 1, "H"); h(2, 9, 2, "k"); if (who === "groom") { px(g, 4 + e, d, "F"); px(g, 4 + e, 1 + d, "F"); } }
  return out(g);
}
const PERSON_FRAMES = (who) => [personRows(who, "a"), personRows(who, "s"), personRows(who, "a"), personRows(who, "s"), personRows(who, "s", { bow: true }), personRows(who, "s", { reach: true }), personRows(who, "t"), personRows(who, "s", { bow: true, reach: true })];
const PF_FR = Object.freeze({ stand: 1, bow: 4, reach: 5, jump: 6, receive: 7 });
const LADS = Object.freeze(["lad", "lad2", "lad3"]);
// The couple, hand in hand (24 × 20, facing right): the bride a plain pale
// blue dress and her hair up, the young man ahead of her. Frames 0–3 walk,
// 4 stand.
function coupleRows(step) {
  const g = grid(24, 20);
  const bride = grid(12, 20);
  const H = (x0, x1, y, ch) => hl(bride, x0, x1, y, ch);
  H(4, 7, 1, "a"); H(3, 8, 2, "a"); H(2, 4, 3, "a"); H(2, 3, 4, "a");
  H(5, 8, 3, "s"); px(bride, 7, 3, "k"); H(4, 8, 4, "s"); H(5, 7, 5, "s");
  H(4, 7, 6, "B"); H(3, 8, 7, "B"); H(3, 8, 8, "B"); H(4, 7, 9, "B"); H(4, 7, 10, "D");
  H(4, 7, 11, "B"); H(3, 8, 12, "B"); H(3, 8, 13, "B"); H(2, 9, 14, "B"); H(2, 9, 15, "B"); H(2, 9, 16, "B"); H(2, 9, 17, "D");
  if (step === 1) { H(3, 4, 18, "k"); H(8, 9, 18, "k"); } else { H(4, 5, 18, "k"); H(6, 7, 18, "k"); H(4, 5, 19, "k"); H(6, 8, 19, "k"); }
  const groom = personRows("groom", step === 1 ? "a" : "s");
  const gg = g2(groom);
  gg.forEach((r, y) => r.forEach((ch, x) => ch !== "." && px(g, x + 12, y, ch)));
  out(bride).forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y, ch)));
  // the hands meet between them
  hl(g, 9, 10, 9, "B"); hl(g, 11, 12, 10, "s"); hl(g, 13, 14, 9, "J");
  return out(g);
}
const COUPLE = [coupleRows(1), coupleRows(0), coupleRows(1), coupleRows(0), coupleRows(0)];

// The wreath in a hand: a ring 5 × 5 of gold and silver wire, open in the
// middle, with a dark edge outside only.
const WREATH = [["..XXX..", ".XGSGX.", "XG...SX", "XS...GX", "XG...SX", ".XGSGX.", "..XXX.."]];
// A horse's breath in the cold.
const STEAM = [["..qA..", "qAEEA.", "AEEEEq", ".qAAq."]];
// A soft glint on the wire (it comes up and dies away slowly, GLINT_MS): a
// short slanting gleam, never a cross.
const GLINT = [["..Y", ".n.", "Y.."]];
// The close view (25 × 21): the wreath of twined wire, small gold flowers on
// it, held between two hands, on a pale ground.
function closeRows() {
  const w = 25, h = 21, g = grid(w, h), cx = 12, cy = 10;
  for (let y = 0; y < h; y++) { const c = Math.max(0, 3 - y, 3 - (h - 1 - y)); hl(g, c, w - 1 - c, y, "A"); if (y && y < h - 1) hl(g, Math.max(1, c + (c ? 1 : 0)), w - 1 - Math.max(1, c + (c ? 1 : 0)), y, "E"); }
  const at = (k, r) => { const t = (k * Math.PI) / 180; return [Math.round(cx + Math.cos(t) * (6.6 + r)), Math.round(cy + Math.sin(t) * (6.4 + r))]; };
  for (let k = 0; k < 360; k += 3) {
    const s = Math.sin((k * Math.PI) / 30) * 0.9;
    for (const [sign, ch] of [[-1, "q"], [1, "x"]]) px(g, ...at(k, sign * s), ch);
  }
  for (const k of [45, 90, 135, 225, 270, 315]) {
    const [x, y] = at(k, 0);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) px(g, x + dx, y + dy, "G");
    px(g, x, y, "n");
  }
  // the priest's white sleeve from the left, the young man's blue one from the right
  const HAND = ["....t.", "..sstt", "CC.sss", "CCsss.", "CCssss", "CC.ss."];
  HAND.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") for (const s of [1, 0]) px(g, s ? x + 1 : w - 2 - x, y + 8, ch === "C" ? (s ? "w" : "J") : "s"); }));
  for (const y of [10, 11, 12, 13]) px(g, 3, y, "q");
  return out(g);
}
// The window (24 × 24): green shutters folded back, a wooden frame, a warm
// lit pane, the tiny wreath lying on a red cushion on the sill. Frame 1: snow
// on the sill and the top.
function windowRows(snow) {
  const g = grid(24, 24);
  for (let y = 2; y < 21; y++) { hl(g, 0, 2, y, y % 3 ? "L" : "f"); hl(g, 21, 23, y, y % 3 ? "L" : "f"); hl(g, 3, 20, y, "I"); px(g, 3, y, "b"); px(g, 20, y, "b"); }
  hl(g, 2, 21, 0, "a"); hl(g, 3, 20, 1, "b"); hl(g, 1, 22, 21, "l"); hl(g, 0, 23, 22, "l"); hl(g, 1, 22, 23, "a");
  // the curtains drawn aside
  for (let y = 2; y < 11; y++) { hl(g, 4, y < 6 ? 6 : 5, y, "w"); hl(g, y < 6 ? 17 : 18, 19, y, "w"); }
  hl(g, 8, 15, 11, "r");
  for (let y = 12; y < 19; y++) hl(g, y < 13 ? 7 : 6, y < 13 ? 16 : 17, y, "r");
  hl(g, 10, 13, 17, "d"); hl(g, 6, 17, 19, "d"); hl(g, 7, 16, 20, "d");
  for (const x of [5, 18]) px(g, x, 19, "y");
  for (const [x, y, ch] of WINDOW_WREATH) px(g, x, y, ch);
  if (snow) { hl(g, 2, 21, 0, "n"); hl(g, 0, 5, 21, "n"); hl(g, 18, 23, 21, "n"); }
  return out(g);
}
// The wreath lying on the cushion, seen a little from above (6 × 4).
const WINDOW_WREATH = [[10, 13, "G"], [11, 13, "S"], [12, 13, "G"], [13, 13, "S"], [9, 14, "S"], [14, 14, "G"], [9, 15, "G"], [14, 15, "S"], [10, 16, "S"], [11, 16, "G"], [12, 16, "S"], [13, 16, "G"]];

// ---- the decorated town
// One plain pennant hanging from (x, y) on grid g. f: 0, 1 a flutter, 2
// streaming in wind, 3 hanging wet. Red, yellow, green, orange and plum: no
// blue and no white anywhere in the town's cloth, so that in no order do the
// state's colours come together.
const PENNANT_COLOURS = Object.freeze(["r", "y", "e", "h", "p"]);
function pennant(g, x, y, ch, f) {
  if (f === 2) { hl(g, x, x + 1, y, ch); hl(g, x, x + 3, y + 1, ch); hl(g, x + 2, x + 4, y + 2, ch); }
  else if (f === 3) { for (let k = 0; k < 4; k++) hl(g, x + 1, x + (k < 2 ? 2 : 1), y + k, ch); }
  else { hl(g, x, x + 3, y, ch); hl(g, x + (f ? 1 : 0), x + 3, y + 1, ch); hl(g, x + 1 + (f ? 1 : 0), x + 2 + (f ? 1 : 0), y + 2, ch); px(g, x + 1 + (f ? 2 : 0), y + 3, ch); }
}
// A garland of pennants high over the street between two poles (24 × 32):
// people walk under it. Frames as pennant's f.
function garlandRows(f) {
  const g = grid(24, 32);
  for (let y = 0; y < 32; y++) { px(g, 0, y, "l"); px(g, 23, y, "l"); }
  const sag = (x) => 1 + Math.round(2 * Math.sin((Math.PI * x) / 23));
  for (let x = 1; x < 23; x++) px(g, x, sag(x), "l");
  [2, 7, 12, 17].forEach((x, i) => pennant(g, x, sag(x + 1) + 1, PENNANT_COLOURS[i], f));
  return out(g);
}
// A house front of the town (22 × 34): a gable roof, a string of pennants
// under it, two windows with long plain cloths hung out, a door. k: one of
// three. Frames as pennant's f.
const HOUSES = [{ wall: "P", door: "b", cloth: ["r", "y"] }, { wall: "U", door: "a", cloth: ["p", "y"] }, { wall: "Q", door: "e", cloth: ["h", "e"] }];
function houseRows(k, f) {
  const g = grid(22, 34), H = (x0, x1, y, ch) => hl(g, x0, x1, y, ch), o = HOUSES[k];
  for (let y = 10; y < 34; y++) H(2, 19, y, o.wall);
  for (let y = 0; y <= 10; y++) { H(10 - y, 11 + y, y, y > 2 ? o.wall : "R"); H(10 - y, 12 - y, y, "R"); H(9 + y, 11 + y, y, "R"); }
  H(0, 1, 11, "V"); H(20, 21, 11, "V");
  // the attic window
  H(10, 11, 5, "W"); H(10, 11, 6, "W");
  // the string under the gable
  H(2, 19, 9, "k");
  [2, 7, 12, 16].forEach((x, i) => pennant(g, x, 10, PENNANT_COLOURS[(i + k + 1) % 5], f));
  // two windows, a cloth out of each
  [[4, 0], [14, 1]].forEach(([x, i]) => {
    H(x - 1, x + 4, 15, "a");
    for (let y = 16; y <= 19; y++) { H(x, x + 3, y, "W"); px(g, x - 1, y, "a"); px(g, x + 4, y, "a"); }
    H(x - 1, x + 4, 20, "a");
    const ch = o.cloth[i];
    for (let y = 21; y <= 27; y++) { const dx = f === 2 ? (y - 19) >> 2 : f === 1 && y > 24 ? 1 : 0; H(x + (f === 3 ? 1 : 0) + dx, x + (f === 3 ? 2 : 3) + dx, y, ch); }
  });
  // the door
  H(10, 11, 24, o.door); for (let y = 25; y < 34; y++) H(9, 12, y, o.door);
  px(g, 12, 29, "y"); H(2, 8, 33, "O"); H(13, 19, 33, "O");
  return out(g);
}
const PENNANT_FRAMES = [0, 1, 2, 3];
// A tree with a horse resting in its shade (26 × 32).
function shadeRows() {
  const g = grid(26, 32);
  for (let y = 12; y < 32; y++) hl(g, 11, 14, y, y % 5 === 2 ? "m" : "a");
  hl(g, 10, 15, 31, "a");
  const blobs = [[7, 9, 7.4], [18, 9, 7.4], [13, 6, 6.5], [13, 11, 6.5]];
  for (let y = 0; y < 18; y++) for (let x = 0; x < 26; x++) {
    if (!blobs.some(([cx, cy, r]) => Math.hypot(x - cx, (y - cy) * 1.1) <= r)) continue;
    const lit = blobs.some(([cx, cy, r]) => Math.hypot(x - cx + r * 0.35, (y - cy) * 1.1 + r * 0.4) <= r * 0.42);
    px(g, x, y, lit ? "e" : y > 12 ? "f" : "F");
  }
  return stamp(out(g), horseRows({ coat: "i", pose: 2 }), 0, 15);
}
// A lantern on a post (7 × 22).
const POST = [["..kkk..", ".kkkkk.", ".kYYYk.", ".kYyYk.", ".kYYYk.", ".kkkkk.", ...Array(16).fill("...a...")]];
// The road (16 × 3): frame 0 grass tufts on a strip of earth (the valley), 1
// paving stones (the town).
const ROAD = [["..e........e....", ".eFe..e...eFe...", "llllllllllllllll"], ["................", "MMMMOMMMMMOMMMMO", "OMMMMMMOMMMMMOMM"]];

const SNOW = (frames, o = {}) => A(snowTop(frames, { rel: true, ...o }), { ring: false });
const RIDER_LOOKS = [["c", "J"], ["i", "L"], ["c", "N"], ["i", "J"]];
const ART = {
  r_cross: A(RIDER_FRAMES("cross", "c", "J")), r_lantern: A(RIDER_FRAMES("lantern", "i", "J")), r_priest: A(RIDER_FRAMES("priest", "z")),
  ...Object.fromEntries(RIDER_LOOKS.map(([coat, jacket], i) => [`r_rider${i}`, A(RIDER_FRAMES("rider", coat, jacket))])),
  cape: A(CAPE, { ring: false }),
  ...Object.fromEntries(RIDER_KINDS.map((k) => [`${k}RideSnow`, A(snowTop(WALK.map((l) => riderRows(k, "c", l, "J", false)), { maxRow: 12 }), { ring: false })])),
  ...Object.fromEntries(COATS.map((c) => [`horse_${c}`, A(HORSE_FRAMES(c))])),
  ...Object.fromEntries([...LADS, "groom", "priest"].map((who) => [who, A(PERSON_FRAMES(who))])),
  ladSnow: SNOW(PERSON_FRAMES("lad")), priestSnow: SNOW(PERSON_FRAMES("priest")),
  ladShades: A(shadesOn(PERSON_FRAMES("lad"), shadesAt([], true)), { ring: false }),
  couple: A(COUPLE), coupleSnow: SNOW(COUPLE),
  wreath: A(WREATH, { ring: false }), glint: A(GLINT, { ring: false }), steam: A(STEAM, { ring: false }), close: A([closeRows()]),
  window: A([windowRows(false), windowRows(true)]),
  garland: A(PENNANT_FRAMES.map(garlandRows)),
  ...Object.fromEntries(HOUSES.map((_, k) => [`house${k}`, A(PENNANT_FRAMES.map((f) => houseRows(k, f)))])),
  houseSnow: A(snowTop([houseRows(0, 0)], { maxRow: 12 }), { ring: false }),
  shade: A([shadeRows()]), post: A(POST), road: A(ROAD, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
// The scenes' names; the one of each cell (the small hours, dawn, morning,
// afternoon, dusk, the evening). In the morning the ride out and the return
// take turns; in the afternoon the wreath opens the walk.
const SCENES = Object.freeze(["rest", "deck", "ride", "back", "wreath", "walk", "window"]);
const BY_CELL = Object.freeze(["rest", "deck", "back", "walk", "window", "window"]);
const OPENER = Object.freeze({ back: "ride", walk: "wreath" });
const CAPES = (ctx) => ["rain", "storm", "snow", "exceptional"].includes(ctx.family);
// How long a road may be, px: the valley's as wide as the dashboard, the
// town's shorter, so that the file is soon in it. The room a scene wants
// above its road: the riders with the cross; the wreath with its close view.
const ROAD_MAX = Object.freeze({ valley: 1240, town: 800 });
const ROOM = Object.freeze({ ride: 62, wreath: 118 });
// One sequence's plan. step counts the date's sequences: in the morning the
// file rides out (even) and comes back (odd). play: the scene of this
// sequence (the afternoon's plays the wreath, then the walk).
function plan(ctx, step = 0) {
  const c = cell(ctx), scene = BY_CELL[c], fog = ctx.family === "fog", hot = ctx.band === "hot", wind = windOf(ctx);
  const play = scene === "back" && (step | 0) % 2 === 0 ? "ride" : scene, town = play === "back" || play === "walk";
  return {
    cell: c, scene, opener: OPENER[scene], play,
    town, road: town || play === "ride", max: town ? ROAD_MAX.town : ROAD_MAX.valley, room: play === "walk" ? ROOM.wreath : ROOM.ride,
    gap: fog ? 58 : 68, air: fog ? 20 : 36, // apart; and that much more where there is something to read behind them
    speed: hot ? 38 : 46,
    cape: CAPES(ctx),
    shade: hot && play === "ride",
    breath: ctx.band === "freezing" || ctx.band === "cold",
    glow: c === 0 || c >= 4 || fog,
    pennant: wind === 0 ? 3 : wind >= 2 ? 2 : -1, // -1: fluttering
    snow: ctx.family === "snow",
  };
}
const sceneOf = (ctx) => plan(ctx).scene;
// The order of the file: the cross, the lantern, the priest, then riders.
const fileOf = (n) => Array.from({ length: n }, (_, i) => RIDER_KINDS[Math.min(i, 3)]);
// How many ride by on a road len px long: as many as pass in about 46 s,
// 8 to 12, however many of them the road holds at once.
const RIDE_S = 46;
const ridersFor = (len, gap, speed) => Math.max(8, Math.min(12, Math.floor((RIDE_S * speed - len) / gap) + 1));
// How many draw up on a square len px long, gap px apart: 1 to 7, all of
// them on it. Their places, the first the furthest along (going d).
const standFor = (len, gap) => Math.max(1, Math.min(7, Math.floor((len - 2 * EDGE) / gap) + 1));
const standAt = (x0, x1, n, gap, d) => Array.from({ length: n }, (_, i) => Math.round((x0 + x1) / 2 + d * ((n - 1) / 2 - i) * gap));
// How much of a figure going along a road from x0 to x1 is seen with its
// middle at x: nothing up to EDGE - 20 px from an end, all of it from EDGE.
const EDGE = 34;
const visAt = (line, x) => Math.max(0, Math.min(1, (Math.min(x - line.x0, line.x1 - x) - (EDGE - 20)) / 20));
// The rows of cards a file can walk: cards with tops within 4 px and at most
// 40 px apart make one road (the strip of the road bridges the gaps).
// → [{ cards, l, r, top }], from the top.
const GAP_MAX = 40;
function rowsOfCards(cards) {
  const rows = [];
  for (const c of [...cards].sort((a, b) => a.top - b.top || a.l - b.l)) {
    let row = rows.find((w) => Math.abs(w.top - c.top) <= 4 && c.l - w.r <= GAP_MAX && w.l - c.r <= GAP_MAX);
    if (!row) rows.push((row = { cards: [], l: c.l, r: c.r, top: c.top }));
    row.cards.push(c);
    row.l = Math.min(row.l, c.l);
    row.r = Math.max(row.r, c.r);
  }
  for (const w of rows) w.cards.sort((a, b) => a.l - b.l);
  return rows;
}
// The road: a row with room h px above it under the keep-clear line y0 (else
// the lowest, with the most room), from its left over as many whole cards as
// max px hold (one card longer than that is cut). Of the rows at least LONG
// of the longest one's length, the one the riders hide least on: those with
// an empty spot a rider wide first (blankFirst), then the least drawn in the
// band they ride through, then the longer, then the higher.
// → { c (its first card), cards, x0, x1, y, ink (the share of that band
// drawn on, 0 … 1) }.
const BAND = 58, LONG = 0.6;
function roadOf(cards, h, y0, vh, max = ROAD_MAX.valley) {
  const rows = rowsOfCards(cards.filter((c) => c.top < vh - 4)), low = Math.max(...rows.map((w) => w.top));
  const roomy = rows.filter((w) => w.top - y0 >= h), all = (roomy.length ? roomy : rows.filter((w) => w.top === low)).map((w) => {
    const on = w.cards.filter((c, i) => !i || c.r - w.l <= max), r = Math.min(on[on.length - 1].r, w.l + max), left = w.l, width = r - left;
    // the row as one long card, for the empty-spot rule
    const known = on.every((c) => Array.isArray(c.ink));
    return {
      cards: on, l: left, r, left, width, top: w.top, ink: known ? on.flatMap((c) => c.ink) : null, free: Math.min(...on.map((c) => (c.free != null ? c.free : c.room != null ? c.room : Infinity))),
      share: on.reduce((t, c) => t + inkCost(c, c.l, Math.min(c.r, r) - c.l, BAND), 0) / (width * BAND),
    };
  });
  const long = Math.max(...all.map((w) => w.width)) * LONG, step = (w) => Math.round(w.share * 20);
  const row = blankFirst(all.filter((w) => w.width >= long).sort((a, b) => step(a) - step(b) || b.width - a.width || a.top - b.top), { w: RIDER_W, up: BAND })[0];
  if (!row) return null;
  const c = row.cards[0];
  return { c, cards: row.cards, x0: row.l + 4, x1: row.r - 4, y: c.top - (c.cap ? 2 : 0), ink: row.share };
}
// How far apart the riders of a file are, px: with more air on a road where
// a tenth or more of the band behind them is drawn on, so that a name can be
// read between two horses.
const RIDER_W = (RW + 2) * 2;
const gapOf = (P, road) => P.gap + (road && road.ink >= 0.1 ? P.air : 0);
// Where the houses and the garlands stand: both on a wide card, by turns on
// narrow ones.
const WIDE = 220;
const housesOn = (cards) => cards.filter((c, i) => c.width >= WIDE || i % 2 === 0);
const garlandsOn = (cards) => cards.filter((c, i) => c.width >= WIDE || i % 2 === 1);

// ---- decorations
const roadNow = (P, cards) => (cards.length ? roadOf(cards, P.room, Math.max(0, KEEP.y), innerHeight, P.max) : null);
const stand = (run, id, sp, o) => run.decorate({
  id, zone: "centre-top", at: o.at, w: sp.w, h: sp.h, inset: 4, sink: 2,
  data: { cards: new Set(), f: 0, ...o.data },
  pick: o.pick || ((cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= sp.w + 40)),
  draw: (box) => {
    const pic = o.pic ? o.pic(box) : sp;
    box.el.innerHTML = (o.under ? o.under(box) : "") + frameHtml(pic, Math.max(0, box.data.f), 0, 0, { attrs: `data-${id}` });
    if (box.data.f < 0) cycleTiles(box.el.querySelector(`[data-${id}]`), pic, 0, 2, 1300); // fluttering
    if (o.drawn) o.drawn(box);
  },
  grow: fadeIn,
  keep: o.keep,
});
// A soft glint on an element: up and away over 2 s or more each way.
const GLINT_MS = 6000;
const glint = (el, sp, x, y) => {
  const g = frameEl(sp, 0, x - sp.w / 2, y - sp.h / 2, { attrs: "data-pf-glint" });
  g.style.opacity = "0";
  el.appendChild(g);
  g.animate([{ opacity: 0 }, { opacity: 0.9, offset: 0.4 }, { opacity: 0, offset: 0.8 }, { opacity: 0 }], { duration: GLINT_MS, easing: "ease-in-out", iterations: Infinity });
};
const ON_WREATH = Object.freeze([30, 28]); // the glint's place on the window, px
const windowGlow = (S) => steadyGlowHtml(96, S.window.w / 2, S.window.h / 2, { opacity: 0.5 });
// A box lowered onto a card right under the strip: no glow, which would
// reach over the strip.
const lowered = (box) => box.y + box.h > Math.round(box.card.top) + 2;
// Is card c clear of the file on the road: what stands on it nowhere near
// the band the riders pass through?
const OFF = 70;
const offRoad = (road, c) => !road || Math.abs(c.top - road.y) >= OFF || c.l >= road.x1 || c.r <= road.x0;
// What stands on the cards for this sequence. W.P is the plan of the
// sequence playing: a thing it has no use for leaves.
function setUp(run, P, W, S) {
  W.P = P;
  for (const k of ["road", "houses", "garland", "shade", "post", "window"]) if (propLive(W[k]) && !W[k].keep()) DECOR.retire(W[k]);
  const live = (k) => { const d = propLive(W[k]); return d && !d.leaving ? d : null; };
  const onRoad = (cards) => { const r = roadNow(W.P, cards); return r ? r.cards : []; };
  // the evening's window and the small hours' lantern: on a card wherever
  // there is one for a decoration, also where none can carry a walker
  if (P.scene === "rest" && !live("post")) W.post = stand(run, "pf-post", S.post, {
    at: 0.55, keep: () => W.P.scene === "rest", under: (box) => (lowered(box) ? "" : steadyGlowHtml(44, S.post.w / 2, 7, { opacity: 0.55 })),
  });
  if (P.scene === "window") {
    const f = P.snow ? 1 : 0;
    if (!live("window")) W.window = stand(run, "pf-window", S.window, {
      at: 0.5, data: { f }, keep: () => W.P.scene === "window",
      under: (box) => (lowered(box) ? "" : windowGlow(S)),
      drawn: (box) => glint(box.el, S.glint, ...ON_WREATH),
    });
    else propSet(run, W.window, { f }, false);
  }
  // the rest belongs to the road
  if (DECOR.forPass(run.owner).length < 1) return;
  // the road itself, over the gaps between its cards too
  if (P.road) {
    const f = P.town ? 1 : 0;
    if (!live("road")) W.road = edgeStrip(run, "pf-road", {
      h: S.road.h, sprite: () => S.road, frames: (box) => box.data.f, sink: 2, data: { f }, pick: onRoad, keep: () => W.P.road,
      drawn: (box) => {
        const next = onRoad(DECOR.forDecor(run.owner)).find((c) => c.l >= box.card.r - 1 && c.l - box.card.r <= GAP_MAX);
        if (next) box.el.insertAdjacentHTML("beforeend", tilesHtml(S.road, box.data.f, next.l - box.card.r, box.w, 0, { attrs: "data-pf-bridge" }));
      },
    });
    else fadeFrame(run, W.road, f, 1200);
  }
  const look = { f: P.pennant, snow: P.snow };
  if (P.town) {
    if (!live("houses")) W.houses = stand(run, "pf-houses", S.house0, {
      at: 0.75, data: look, keep: () => W.P.town, pick: (cards) => housesOn(onRoad(cards)),
      pic: (box) => S[`house${box.i % HOUSES.length}`],
      drawn: (box) => { if (box.data.snow) box.el.insertAdjacentHTML("beforeend", frameHtml(S.houseSnow, 0, 0, 0, { attrs: "data-pf-snow" })); },
    });
    else propSet(run, W.houses, look, false);
  }
  // the garlands: where the town's cards have an empty spot for one, one at least
  if (P.town) {
    if (!live("garland")) W.garland = stand(run, "pf-garland", S.garland, {
      at: 0.3, data: { f: P.pennant }, keep: () => W.P.town,
      pick: (cards, d) => {
        const l = onRoad(cards), g = garlandsOn(l), free = g.filter((c) => blankCost(c, spotNeed(d)) < 1);
        return free.length ? free : g.length ? g.slice(0, 1) : l;
      },
    });
    else propSet(run, W.garland, { f: P.pennant }, false);
  }
  if (P.shade && !live("shade")) W.shade = stand(run, "pf-shade", S.shade, {
    at: 0.8, keep: () => W.P.shade,
    // on a card clear of the riders' way; none where it would hide more than the end of a word
    pick: (cards, d) => {
      const road = roadNow(W.P, cards), l = cards.filter((c) => c.width >= S.shade.w + 30 && offRoad(road, c) && blankCost(c, spotNeed(d)) < 260);
      return keepChoice(l, d.data.cards, 1);
    },
  });
}

// ---- actors
// The road for this plan: along the strip that is drawn, else as roadNow has
// it; null without cards.
function roadLeg(run, P, W) {
  const cards = DECOR.forPass(run.owner), on = boxesOf(W && propLive(W.road, true)).map((b) => b.card).filter((c) => cards.includes(c));
  return roadNow(P, on.length ? on : cards);
}
// The line figures walk: the road, or, without cards, the bottom of the
// screen from past one side to past the other.
const lineOf = (road) => (road ? { x0: road.x0, x1: road.x1, y: road.y } : { x0: -64, x1: innerWidth + 64, y: innerHeight - 2 });
const all = (list) => Promise.all(list).then((r) => r.every(Boolean));
const fadeTo = (C, a, to, ms = 500) => { const tr = a.el.style.transform, from = +a.el.style.opacity || 0; return C.move(a.el, [{ transform: tr, opacity: from }, { transform: tr, opacity: to }], ms); };
// Along the line to x at v px/s, after delay ms; seen only on the road
// (visAt): it comes in at one end and is gone before the other.
function along(C, a, line, x, v, delay = 0) {
  const x0 = a.x, d = Math.sign(x - x0) || a.d, len = Math.abs(x - x0) || 1;
  C.pose(a, -1, d);
  const at = [x0, x], ends = [line.x0 + EDGE - 20, line.x0 + EDGE, line.x1 - EDGE, line.x1 - EDGE + 20];
  for (const e of ends) if ((e - x0) * d > 0 && (x - e) * d > 0) at.push(e);
  at.sort((p, q) => (p - q) * d);
  a.x = x;
  return C.move(a.el, at.map((q) => ({ ...C.at(a, q, a.y), opacity: visAt(line, q), offset: Math.abs(q - x0) / len })), (len / v) * 1000, "linear", delay);
}
const startOf = (line, d) => (d > 0 ? line.x0 + EDGE - 20 : line.x1 - EDGE + 20);
const endOf = (line, d) => startOf(line, -d);
// Walk from where it stands to x at v px/s, fading in over the first stretch
// (if unseen) and, when gone, out over the last.
function amble(C, a, x, v, gone) {
  const x0 = a.x, len = Math.abs(x - x0), d = Math.sign(x - x0) || a.d, ms = (len / v) * 1000;
  C.pose(a, -1, d);
  const k = (u, op) => ({ ...C.at(a, x0 + (x - x0) * u, a.y), opacity: op, offset: u });
  const inU = Math.min(0.4, 26 / Math.max(1, len)), from = +a.el.style.opacity || 0;
  const kf = [k(0, from), k(inU, 1), k(gone ? 1 - inU : 1, 1)];
  if (gone) kf.push(k(1, 0));
  a.x = x;
  return C.move(a.el, kf, ms);
}
// A walker's dress for the weather.
function dress(run, S, ctx, el, kind, o = {}) {
  const look = LOOKS.of(ctx), man = LADS.includes(kind) || kind === "groom";
  LOOKS.dress(run, el, look, {
    umbrella: o.umbrella || [-11, -16],
    strips: { snow: S[kind === "priest" ? "priestSnow" : kind === "couple" ? "coupleSnow" : "ladSnow"], shades: man ? S.ladShades : null },
    mouth: kind === "couple" ? [20, 10] : [5, 9],
    sweat: kind !== "couple",
    glow: 50,
  });
}
// A horse's breath: a small cloud that starts ahead of the nose [dx, dy] and
// drifts far px on the way the horse goes (d), so that a riding horse does not
// walk into it; a standing one's stays close to it.
function steam(run, x, y, d, far) {
  const sp = sprites().steam, e = frameEl(sp, 0, 0, 0, { attrs: "data-pf-steam" });
  const at = (dx, dy, opacity, offset) => ({ transform: `translate(${Math.round(x + d * dx - sp.w / 2)}px,${Math.round(y + dy - sp.h / 2)}px)`, opacity, offset });
  e.style.opacity = "0";
  run.stage.appendChild(e);
  const gone = () => e.remove();
  run.fx(e, [at(8, 0, 0, 0), at(8 + (far - 8) * 0.3, -2, 0.95, 0.25), at(far, -8, 0, 1)], { duration: 1500, fill: "both" }).finished.then(gone, gone);
}
const DRIFT = Object.freeze({ ride: 68, stand: 24 });
const breathe = (run, el, nose, d, far = DRIFT.ride, every = 2400) => follow(run, el, breather(run, nose, { every, fx: (r, x, y) => steam(r, x, y, d, far) }), 200);

// ---- the ride
// The riders are the actors the self-test looks for.
const RIDERS = { name: "riders" };
// The file of n riders for the way d, all still unseen at the road's start.
function muster(run, C, ctx, P, S, line, n, d) {
  return fileOf(n).map((kind, i) => {
    const a = C.actor(S[kind === "rider" ? `r_rider${(i - 3) % RIDER_LOOKS.length}` : `r_${kind}`], RIDERS.name, {
      cycle: 1180 + ((i * 2) % 5) * 30,
      dress: (el) => {
        el.style.opacity = "0";
        el.dataset.pfRole = kind;
        if (P.cape) run.wear(el, S.cape, null, null, "cape");
        if (P.snow) run.wear(el, S[`${kind}RideSnow`], null, null, "snow");
        if (kind === "lantern" && P.glow) el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(44, 40, 11, { opacity: 0.8, attrs: "data-lamp" }));
        if (ctx.band === "hot" && !P.cape) LOOKS.dress(run, el, LOOKS.of(ctx), { brow: [6, 18] });
        if (P.breath) breathe(run, el, [30, 37], d);
      },
    });
    C.place(a, startOf(line, d), line.y, d);
    C.pose(a, STANDS, d);
    return a;
  });
}
const STANDS = 4;
// Out along the valley: one after the other, the cross first, from one end
// of the road to the other, as far apart all the way (gapOf).
async function rideScene(run, ctx, P, S, W, seen) {
  const road = roadLeg(run, P, W), line = lineOf(road), d = 1, len = line.x1 - line.x0, gap = gapOf(P, road);
  return castPass(run, { side: d, legs: road ? [road] : null }, async (C) => {
    const M = muster(run, C, ctx, P, S, line, ridersFor(len, gap, P.speed), d);
    C.wait((len / P.speed) * 600).then((ok) => ok && seen());
    await $(all(M.map((a, i) => along(C, a, line, endOf(line, d), P.speed, ((i * gap) / P.speed) * 1000))));
  });
}
// Back into the town: from the other side, over the square; there they draw
// up, stand a while with bowed heads, and ride on one after the other.
async function backScene(run, ctx, P, S, W, seen) {
  const road = roadLeg(run, P, W), line = lineOf(road), d = -1, len = line.x1 - line.x0, gap = gapOf(P, road), close = gap - 6;
  const n = standFor(len, close), at = standAt(line.x0, line.x1, n, close, d);
  return castPass(run, { side: d, legs: road ? [road] : null }, async (C) => {
    const M = muster(run, C, ctx, P, S, line, n, d);
    await $(all(M.map((a, i) => along(C, a, line, at[i], P.speed, ((i * gap) / P.speed) * 1000).then((ok) => { if (ok) C.pose(a, STANDS, d); return ok; }))));
    seen();
    await $(C.wait(4200));
    await $(all(M.map((a, i) => C.wait(i * 320).then((ok) => ok && along(C, a, line, endOf(line, d), P.speed)))));
  });
}

// ---- the wreath
// Where the two meet on the road (x), and where the close view (w × h px)
// goes: over them, from up px above the road (view "above", only with room
// for it there), or beside them on it ("right", "left"), its middle at cx;
// view null where it fits nowhere. The place where they and the view cover
// the least of what is drawn there, both figures clear of the houses, the
// view clear of roofs and garlands (things: [{ x, w, k }], k the weight),
// near the middle.
const PAIR = 20; // each stands this far from the middle
function meetAt(road, line, w, h, up, room, things = []) {
  const mid = Math.round((line.x0 + line.x1) / 2), half = PAIR + 16, side = PAIR + 24 + w / 2;
  const views = [...(room ? [["above", 0, 0]] : []), ["right", side, 250], ["left", -side, 250], [null, 0, 4000]];
  const over = (x, r) => things.reduce((t, b) => t + b.k * Math.max(0, Math.min(x + r, b.x + b.w) - Math.max(x - r, b.x)), 0);
  if (!road) return { x: mid, cx: mid + (room ? 0 : side), view: room ? "above" : "right" };
  let best = { x: mid, cx: mid, view: null, k: Infinity };
  for (const c of road.cards) for (let x = Math.max(c.l, line.x0) + half; x <= Math.min(c.r, line.x1) - half; x += 4) {
    const pair = inkCost(c, x - PAIR - 14, 2 * PAIR + 28, 44) / 2 + Math.abs(x - mid) / 8 + over(x, PAIR + 13);
    for (const [view, dx, more] of views) {
      const cx = x + dx;
      if (view && (cx - w / 2 < Math.max(c.l, line.x0) || cx + w / 2 > Math.min(c.r, line.x1))) continue;
      const ink = view === "above" ? inkCost(c, cx - w / 2, w, up + h) - inkCost(c, cx - w / 2, w, up) : view ? inkCost(c, cx - w / 2, w, h) : 0;
      const k = pair + more + ink + (view ? over(cx, w / 2) / 2 : 0);
      if (k < best.k) best = { x: Math.round(x), cx: Math.round(cx), view, k };
    }
  }
  return best;
}
async function wreathScene(run, ctx, P, S, W) {
  const road = roadLeg(run, P, W), line = lineOf(road), y0 = Math.max(0, KEEP.y), wet = LOOKS.of(ctx).acc === "umbrella";
  // over their heads, or over their umbrellas
  const up = wet ? 62 : 46, h = S.close.h;
  const things = [[W.houses, 60], [W.garland, 25]].flatMap(([d, k]) => boxesOf(d).map((b) => ({ x: b.x, w: b.w, k })));
  const { x: mid, cx, view } = meetAt(road, line, S.close.w, h, up, line.y - up - h >= y0 + 2, things);
  return castPass(run, { side: 1, legs: road ? [road] : null, jump: PF_FR.jump }, async (C) => {
    const person = (kind, x, d) => {
      const a = C.actor(S[kind], kind, { cycle: 820, dress: (el) => { el.style.opacity = "0"; dress(run, S, ctx, el, kind); } });
      C.place(a, Math.min(line.x1 - 14, Math.max(line.x0 + 14, x)), line.y, d);
      C.pose(a, PF_FR.stand, d);
      return a;
    };
    const priest = person("priest", mid - PAIR - 44, 1), groom = person("groom", mid + PAIR + 44, -1);
    await $(all([amble(C, priest, mid - PAIR, P.speed, false), amble(C, groom, mid + PAIR, P.speed, false)]));
    C.pose(priest, PF_FR.reach, 1);
    C.pose(groom, PF_FR.stand, -1);
    await $(C.wait(300));
    // it lies on the priest's open hand
    const y = line.y - 20, from = mid - 5, to = mid + 5;
    const w = C.actor(S.wreath, "wreath", { dress: (el) => {
      el.style.opacity = "0";
      el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(46, S.wreath.w / 2, S.wreath.h / 2, { opacity: 0.9 }));
      glint(el.fl, S.glint, S.wreath.w - 4, 4);
    } });
    C.place(w, from, y, 1);
    await $(fadeTo(C, w, 1, 700));
    // the close view, over them or beside them
    let close = null;
    if (view) {
      close = C.actor(S.close, "close", { dress: (el) => { el.style.opacity = "0"; glint(el.fl, S.glint, 38, 14); } });
      C.place(close, cx, view === "above" ? line.y - up : line.y - 2, 1);
      await $(fadeTo(C, close, 1, 1100));
    }
    await $(C.wait(1500));
    // it passes to the young man, who bows his head over it
    C.pose(groom, PF_FR.reach, -1);
    await $(C.wait(700));
    await $(C.move(w.el, [{ ...C.at(w, from, y), opacity: 1 }, { ...C.at(w, to, y), opacity: 1 }], 1400, "ease-in-out"));
    w.x = to;
    await $(C.wait(500));
    C.pose(priest, PF_FR.stand, 1);
    await $(C.wait(900));
    C.pose(groom, PF_FR.receive, -1);
    await $(C.wait(1800));
    if (close) await $(fadeTo(C, close, 0, 900));
    await $(all([w, priest, groom].map((a) => fadeTo(C, a, 0, 800))));
  });
}
// ---- the walk: the couple at the head, the lads behind, through the town
const ladsFor = (len) => Math.max(3, Math.min(6, Math.floor(len / 100)));
async function walkScene(run, ctx, P, S, W) {
  const road = roadLeg(run, P, W), line = lineOf(road), d = 1, v = P.speed - 2, n = ladsFor(line.x1 - line.x0);
  return castPass(run, { side: d, legs: road ? [road] : null, jump: PF_FR.jump }, async (C) => {
    const kinds = ["couple", ...Array.from({ length: n }, (_, i) => LADS[i % LADS.length])];
    let back = 0;
    const M = kinds.map((kind, i) => {
      back += i === 0 ? 0 : i === 1 ? 50 : 30 + ((i * 5) % 3) * 4;
      const a = C.actor(S[kind], i ? "lad" : "couple", { cycle: 780 + ((i * 3) % 5) * 34, dress: (el) => { el.style.opacity = "0"; dress(run, S, ctx, el, kind, i ? {} : { umbrella: [6, -20] }); } });
      C.place(a, startOf(line, d), line.y, d);
      return along(C, a, line, endOf(line, d), v, (back / v) * 1000);
    });
    await $(all(M));
  });
}
async function afternoonScene(run, ctx, P, S, W) {
  // cut short (a scroll), the wreath is handed over first the next time
  if (!(await wreathScene(run, ctx, P, S, W))) return false;
  if (!(await run.sleep(500)) || !(await run.settle(1500))) return false;
  return walkScene(run, ctx, P, S, W);
}

// ---- dawn: ribbons and green on the bridle
async function deckScene(run, ctx, P, S, W) {
  const road = roadLeg(run, P, W), line = lineOf(road);
  const mid = Math.round(line.x0 + Math.min(line.x1 - line.x0 - 40, Math.max(90, (line.x1 - line.x0) * 0.45)));
  const coat = COATS[Math.floor(Math.random() * 2)];
  return castPass(run, { side: 1, legs: road ? [road] : null, jump: PF_FR.jump }, async (C) => {
    const h = C.actor(S[`horse_${coat}`], "horse", { dress: (el) => { el.style.opacity = "0"; if (P.breath) breathe(run, el, [30, 14], 1, DRIFT.stand, 1800); } });
    C.place(h, mid, line.y, 1);
    C.pose(h, 0, 1);
    const m = C.actor(S.lad, "keeper", { dress: (el) => { el.style.opacity = "0"; dress(run, S, ctx, el, "lad", { umbrella: [-13, -16] }); } });
    C.place(m, Math.min(line.x1 - 14, mid + 80), line.y, -1);
    await $(fadeTo(C, h, 1, 700));
    await $(amble(C, m, mid + 34, P.speed, false));
    for (const f of [1, 2]) {
      C.pose(m, PF_FR.reach, -1);
      await $(C.wait(1400));
      C.pose(h, f);
      C.pose(m, PF_FR.stand, -1);
      await $(C.wait(1100));
    }
    for (let k = 0; k < 2; k++) {
      C.pose(h, 3);
      await $(C.wait(500));
      C.pose(h, 2);
      await $(C.wait(600));
    }
    await $(amble(C, m, Math.min(line.x1 - 14, mid + 90), P.speed, true));
    await $(C.wait(600));
    await $(fadeTo(C, h, 0, 800));
  });
}
// The road on the card a decoration's box b stands on; else (no box, or on a
// card right under the strip, which carries no walker) the plan's own.
function besideLeg(run, P, W, b) {
  const c = b && DECOR.forPass(run.owner).find((k) => k.el === b.card.el);
  return c ? { c, x0: c.l + 4, x1: c.r - 4, y: c.top - (c.cap ? 2 : 0) } : roadLeg(run, P, W);
}
// ---- the small hours: the horse dozes
const TETHER = 48; // its middle this far from the lantern's post, its breath clear of it
async function restScene(run, ctx, P, S, W) {
  const box = propLive(W.post) && firstBox(W.post), road = besideLeg(run, P, W, box), line = lineOf(road), b = road && box;
  const d = !b || b.x - line.x0 >= TETHER + 28 ? 1 : -1;
  const x = b ? (d > 0 ? b.x - TETHER : b.x + b.w + TETHER) : (line.x0 + line.x1) / 2;
  return castPass(run, { side: 1, legs: road ? [road] : null }, async (C) => {
    const h = C.actor(S.horse_c, "horse", { dress: (el) => { el.style.opacity = "0"; if (P.breath) breathe(run, el, [25, 27], d, DRIFT.stand, 2600); } });
    C.place(h, x, line.y, d);
    C.pose(h, 4);
    await $(fadeTo(C, h, 1, 1500));
    await $(C.wait(9000));
    await $(fadeTo(C, h, 0, 1500));
  });
}
// ---- dusk and night: a young man stops at the window. Where the window is
// on a card that carries nobody he only walks by, along the bottom of the
// screen; where no card has it, it stands down there with him for a while.
async function windowScene(run, ctx, P, S, W) {
  const box = propLive(W.window) && firstBox(W.window), road = besideLeg(run, P, W, box), line = lineOf(road);
  const passer = (C) => C.actor(S.groom, "groom", { dress: (el) => { el.style.opacity = "0"; dress(run, S, ctx, el, "groom"); } });
  if (!(await run.sleep(1500))) return;
  if (box && !road) return castPass(run, { side: 1, legs: null }, async (C) => {
    const m = passer(C);
    m.el.style.opacity = "1";
    await $(C.stroll(m, 1, Math.max(9000, innerWidth * 14)));
  });
  const w = S.window.w, mid = Math.round((line.x0 + line.x1) / 2), b = box || { x: mid - w / 2, w };
  // he comes from the side with more room and stops beside the window
  const d = b.x - line.x0 < line.x1 - (b.x + b.w) ? -1 : 1;
  const stop = d > 0 ? b.x - 14 : b.x + b.w + 14;
  const from = Math.min(line.x1 - 14, Math.max(line.x0 + 14, stop - d * 150));
  return castPass(run, { side: d, legs: road ? [road] : null, jump: PF_FR.jump }, async (C) => {
    let win = null;
    if (!box) {
      win = C.actor(S.window, "window", { dress: (el) => { el.style.opacity = "0"; el.fl.insertAdjacentHTML("afterbegin", windowGlow(S)); glint(el.fl, S.glint, ...ON_WREATH); } });
      C.place(win, mid, line.y, 1);
      C.pose(win, P.snow ? 1 : 0, 1);
      await $(fadeTo(C, win, 1, 1500));
    }
    const m = passer(C);
    C.place(m, from, line.y, d);
    await $(amble(C, m, stop, 40, false));
    C.pose(m, PF_FR.stand, d);
    await $(C.wait(2200));
    C.pose(m, PF_FR.bow, d);
    await $(C.wait(2600));
    C.pose(m, PF_FR.stand, -d);
    await $(C.wait(300));
    await $(amble(C, m, from, 40, true));
    if (win) { await $(C.wait(3000)); await $(fadeTo(C, win, 0, 1500)); }
  });
}

const SCENE_FN = { rest: restScene, deck: deckScene, ride: rideScene, back: backScene, walk: afternoonScene, window: windowScene };
async function play(run, ctx) {
  const S = sprites(), W = run.pf || (run.pf = {}), D = diaryOf(run, "pfDate", { step: 0 });
  const P = plan(ctx, D.step);
  setUp(run, P, W, S);
  // the morning's scenes take turns: the next one's turn comes once this one
  // was seen (the cross well along the road, the file drawn up), so a
  // scroll before that plays it again
  const day = D.day, seen = () => { if (P.scene === "back" && D.day === day && plan(ctx, D.step).play === P.play) D.step++; };
  if (!(await run.settle(1500))) return;
  await SCENE_FN[P.play](run, ctx, P, S, W, seen);
  await run.sleep(900 + Math.random() * 500);
}

defineSeason({
  id: "pfingstritt-de",
  name: "Pfingstritt",
  aka: ["Kötztinger Pfingstritt", "Pfingsthochzeit"],
  since: "0.3.4",
  cultures: ["germany"],
  region: ["Bavaria"],
  date: DATE.westernEaster(50), // Whit Monday
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the riders", select: '[data-sf-actor="riders"]' },
    decor: { name: "the road", id: "pf-road", min: 1 },
  },
  internals: {
    PF_PAL, ART, sprites, SCENES, PF_FR, RIDER_KINDS, RIDER_LOOKS, LADS, ROAD_MAX, ROOM, EDGE, GLINT_MS, plan, sceneOf, fileOf, ridersFor, standFor, standAt, visAt, ladsFor,
    rowsOfCards, roadOf, gapOf, offRoad, meetAt, HOUSES, PENNANT_COLOURS, HAT_HEAD, BARE_HEAD, housesOn, garlandsOn, horseRows, riderRows, personRows, coupleRows, windowRows, garlandRows, houseRows,
  },
});
} // end of the show's own code
}
