// Skyfolk 0.3.4, show file "mladenci-rs": built from src/seasons/mladenci-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "mladenci-rs";
export const helpers = ["doors","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, PARTS, SEASONS, STOP, blank, blankFirst, bob, byTop, cardLeg, castPass, defineSeason, dots, evening, firstBox, frameEl, frameHtml, grid, lampsLit, lazyArt, line, mirror, nod, onCardEl, out, pen, propLive, puff, px, rise, routeStepIn, safe, setDecor, settleIn, smallHours, snowTop, stamp, steadyGlowHtml, sweat, throughDoor, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// mladenci-rs: Mladenci, the newlyweds' day (Serbia, 22 March, one day: in the night the young wife kneads the dough by the lamp; at dawn she cuts forty rounds with a glass; in the morning she brushes the forty buns with honey and gives them to children at the door; in the afternoon guests bring wrapped presents for the new home, which the husband sets on the shelf; at dusk the couple look at them there; in the evening, the tray nearly empty, she brings him one of the last buns)
//
// Only what the research records: couples in the first year of marriage keep
// the day; early in the morning the young wife bakes forty small wheat buns,
// the mladenčići, and brushes them with honey while they are hot; they are
// offered to children and to everyone who comes to the door; family,
// godparents and friends call with presents for the home (plates, a vase,
// pots); the day falls in Lent, so nothing with meat. One source each, kept
// to small details: the rounds cut with a glass, the prick on top of each
// bun, a bun in the shape of a sheep and one of a chicken.
// The show's own: the night's kneading, the lamp, the cooker, the order of
// the guests' beat, the shelf at dusk, the quiet evening, what each weather
// does at the door.
// Left out: the forty martyrs and their story (no figure, no icon), the
// knife, scissors and sabre shapes, any drink, meat, music or dancing, the
// bride's day at her parents', folk dress. No fire: the oven is an electric
// cooker.
//
// Weather: the kitchen is indoors and never changes (only the heat's sweat).
// Callers come from outside with every shared look (hurrying in a storm, one
// slip on ice where the walk is long enough); on the step they shake the rain
// off (the umbrella is up again as a child leaves), brush the snow away or
// stamp in a frost; in the wind the wife holds the door; in fair weather a
// child turns its face to the sun.

// ---- art
const ML_PAL = {
  ...PAL,
  D: "#f3e6c4", d: "#d9c493", // dough and its shade
  M: "#e3a857", m: "#a86a2c", P: "#8a5320", // baked bun, its shade, a prick
  Y: "#f6b32a", y: "#c97b12", W: "#fff6c8", // honey bun, its shade, the shine
  R: "#9aa2ae", r: "#6f7782", // tray rim
  V: "#54392a", // the tray's bed
  c: "#eef0ea", C: "#c6ccd0", // cloth and its fold
  q: "#4f86b8", // a stripe, a jug line, a plate rim
  T: "#8a5a32", t: "#66401f", // wood
  e: "#d8e4ea", E: "#9fb6c4", // glass
  Z: "#c7503c", z: "#94372a", // roof tiles, red paper
  Q: "#3f8f86", j: "#2c6a63", // teal paper
  G: "#e8d9b4", g: "#c9b48a", // plaster wall
  I: "#7a4a2a", i: "#b97a3e", // the lit room behind the door
  F: "#4d6f62", f: "#3a564c", // the door leaf
  S: "#b9bcc4", s: "#efc098", // stone step; skin
  J: "#f4f4f0", K: "#c9ced4", // white enamel
  L: "#f2d98a", // lamp shade
  h: "#5a3b22", // dark brown hair
};

// ---- the buns and the tray, seen a little from above and lying flat: each
// row further back is ROW px higher and two px to the right, as the table's
// top is. A bun is 5 × 4: dough, baked, honeyed.
const BUN = {
  D: [".DDD.", "DDPDD", "dDDDd", ".ddd."],
  M: [".MMM.", "MMPMM", "mMMMm", ".mmm."],
  H: [".YWY.", "YYPYY", "yYYYy", ".yyy."],
};
// The two shapes (one source), lying on their sides: a woolly sheep, its face
// and legs baked darker, and a chicken with a comb, a tail and a beak.
const SHEEP = [".WY.WY.WY....", "YYYYYYYYYmm..", "YWYYWYYWYmmmm", "YYYYYYYYYmPmm", "yYYWYYWYYymm.", ".yy.yy.yy....", "..m.m..m.m...", "..m.m..m.m..."];
const CHICKEN = [".......m.m..", "Y......mmm..", "YY.....YYYY.", "YYY....YPYMM", "YYYYYYYYYY..", "yYYWWWYYYy..", ".yYYYYYYy...", "...yyyy.....", "...m..m.....", "..mm.mm....."];
const COLS = 8, ROWS = 5, ROW = 4;
// How far right of its front edge the top lies, up px further back.
const lean = (up) => Math.floor((up * 2) / ROW);
// A tray cols buns wide. cells, row after row from the back: "D", "M", "H" or
// null (an empty place, with a crumb here and there once a bun has lain
// there: used); foot: pictures lying in front of the buns (the two shapes,
// three rows deep).
function tray(cells, cols = COLS, used = false, foot = null) {
  const n = Math.ceil(cells.length / cols) + (foot ? 3 : 0), h = n * ROW + 4, front = cols * 6 + 3, g = grid(front + lean(h - 2), h), [P, H] = pen(g);
  const at = (y) => lean(Math.max(0, h - 2 - y));
  for (let y = 0; y < h - 1; y++) { const x = at(y); H(x + 1, x + front - 2, y, y && y < h - 2 ? "V" : "R"); P(x, y, "R"); P(x + front - 1, y, "r"); }
  H(1, front - 2, h - 1, "r");
  let t = out(g);
  cells.forEach((k, i) => {
    const r = Math.floor(i / cols), y = 2 + r * ROW, x = at(y + 3) + 2 + (i % cols) * 6;
    if (k) t = stamp(t, BUN[k], x, y);
    else if (used && i % 3 === 0) t = dots(t, [[x + 1 + (i % 2), y + 1, "m"]], 0, 0);
  });
  return foot ? stamp(stamp(t, foot[0], 3, h - 11), foot[1], front - 14, h - 13) : t;
}
const cellsOf = (f, n = COLS * ROWS) => Array.from({ length: n }, (_, i) => f(i));
// Dough lies from the back row on; the honey goes on from the front row, the
// brush's; the first buns given away are the two at her hand (front left).
const laid = (r) => cellsOf((i) => (i < r * COLS ? "D" : null));
const honeyed = (r) => cellsOf((i) => (i >= (ROWS - r) * COLS ? "H" : "M"));
const given = (n) => cellsOf((i) => (i >= 32 && i < 32 + n ? null : "H"));
// The guests' tray, five across: the last n buns together at the front.
const last = (n) => cellsOf((i) => (i >= 20 ? i - 20 < n : i >= 15 && i - 15 < n - 5) ? "H" : null, 25);

// ---- the table, its top seen a little from above: the big one for the
// baking, with the dough bowl or the tray and the honey jar; a small one once
// guests come.
const JAR = [".lll..", "kkkkk.", "eYYYe.", "eYWYe.", "eYYYe.", "eyyye.", ".eee.."];
// A thing on the white cloth keeps a line of its own, of colour ch, around it.
const lined = (rows, ch) => {
  const p = rows.map((r) => `.${r}.`), e = ".".repeat(p[0].length), t = [e, ...p, e];
  const on = (x, y) => t[y] && t[y][x] && t[y][x] !== ".";
  return t.map((r, y) => [...r].map((c, x) => (c === "." && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1)) ? ch : c)).join(""));
};
const BOWL = [
  // 0 dough in the bowl, 1 covered, 2 risen under the cloth
  ["......dDDDDd......", "...dDDDDDDDDDDd...", ".DDDDDdDDDDDDDDDD.", "QQQQQQQQQQQQQQQQQQ", ".QWWQQQQQQQQQQQj..", "...jjjjjjjjjjjj..."],
  ["..................", "..................", "..ccqcccccccqccc..", "ccCqccccccccqccCcc", ".QcqQQQQQQQQqcjj..", "...jjjjjjjjjjjj..."],
  ["....ccqcccccqc....", "..cccqccccccqccc..", ".cccCqccccccqccCc.", "ccCqccccccccqcCccc", ".QcqQQQQQQQQqcjj..", "...jjjjjjjjjjjj..."],
].map((b) => lined(b, "h"));
// The dough rolled out at her end of the table, n rows' worth left: a slab
// with the holes the glass has left.
function slab(n) {
  const w = 3 + n * 4, g = grid(w, 6), [P, H] = pen(g);
  H(2, w - 1, 0, "D"); H(1, w - 1, 1, "D"); H(1, w - 1, 2, "D"); H(0, w - 2, 3, "D"); H(0, w - 2, 4, "d"); H(1, w - 3, 5, "d");
  for (let k = 0; k < n; k++) P(3 + k * 4, 1 + (k % 2), "d");
  return lined(out(g), "d");
}
// The top is DEPTH px deep on the picture, its front edge LEGS px above the floor.
const DEPTH = 27, LEGS = 9, BIG = 76, LITTLE = 49;
function table(top, w = BIG) {
  const front = w - lean(DEPTH - 1), g = grid(w, DEPTH + LEGS), [P, H, V] = pen(g), F = DEPTH;
  // the far right leg first, seen past the leaning edge
  V(w - 4, 1, LEGS + 2, "T"); V(w - 3, 1, LEGS + 2, "t");
  for (let y = 0; y < F; y++) { const x = lean(F - 1 - y); H(x, x + front - 1, y, y ? "c" : "C"); P(x + front - 1, y, "C"); }
  H(0, front - 1, F, "q"); H(0, front - 1, F + 1, "c"); H(1, front - 2, F + 2, "C");
  for (const x of [3, front - 5]) { V(x, F + 3, F + 8, "T"); V(x + 1, F + 3, F + 8, "t"); }
  H(5, front - 6, F + 4, "t");
  let t = out(g);
  if (top.tray) t = stamp(t, top.tray, 2, F - 1 - top.tray.length);
  if (w === BIG) t = stamp(t, lined(JAR, "h"), front - 8, F - 10);
  // the bowl and the slab at the near end, under the cook's hands
  if (top.bowl != null) t = stamp(t, BOWL[top.bowl], 0, F - 8);
  if (top.slab) t = stamp(t, slab(top.slab), -1, F - 8);
  return t;
}
// The big table's states, by name: the frame's number is its place here.
const STATES = {
  bowl: { bowl: 0 }, covered: { bowl: 1 }, risen: { bowl: 2 },
  clear: {}, // the tray is in the cooker
  ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((r) => [`dough${r}`, { cells: laid(r), tray: tray(laid(r)), slab: ROWS - r }])),
  baked: { cells: honeyed(0), tray: tray(honeyed(0)) },
  ...Object.fromEntries([1, 2, 3, 4, 5].map((r) => [`honey${r}`, { cells: honeyed(r), tray: tray(honeyed(r)) }])),
  ...Object.fromEntries([1, 2].map((n) => [`gave${n}`, { cells: given(n), tray: tray(given(n), COLS, true) }])),
};
// The small table's: ten buns and the two shapes, then, on the same tray, the
// last few.
const SERVED = {
  shapes: { cells: cellsOf(() => "H", 10), tray: tray(cellsOf(() => "H", 10), 5, true, [SHEEP, CHICKEN]) },
  ...Object.fromEntries([7, 3, 2].map((n) => [`few${n}`, { cells: last(n), tray: tray(last(n), 5, true) }])),
};
const TABLE = Object.values(STATES).map((s) => table(s)), SERVER = Object.values(SERVED).map((s) => table(s, LITTLE));
const frameOf = (name) => Object.keys(STATES).indexOf(name), serverOf = (name) => Object.keys(SERVED).indexOf(name);
const tableIsSmall = (name) => name in SERVED;

// ---- the cooker (20 × 22): electric. 0 off, 1 warm and empty, 2 open, 3 open
// with the tray in, 4 shut with the buns behind the glass.
function cooker(f) {
  const g = grid(20, 22), [P, H, V] = pen(g), open = f === 2 || f === 3, full = f >= 3;
  H(3, 8, 0, "r"); H(11, 16, 0, "r"); H(0, 19, 1, "R"); H(0, 19, 2, "r");
  for (let y = 3; y <= 19; y++) { H(0, 18, y, "J"); P(19, y, "K"); }
  for (const x of [3, 7, 12, 16]) P(x, 4, "k");
  H(1, 18, 6, "K"); if (!open) H(3, 16, 8, "r");
  for (let y = open ? 8 : 10; y <= (open ? 15 : 17); y++) H(3, 16, y, f ? "y" : "k");
  if (f) H(4, 15, 14, "m");
  else { P(5, 11, "E"); P(6, 11, "E"); P(5, 12, "E"); }
  if (full) { for (const x of [4, 7, 10, 13]) { H(x, x + 1, 11, "D"); H(x, x + 2, 12, "D"); } H(4, 15, 13, "R"); }
  if (open) { H(2, 17, 16, "r"); H(1, 18, 17, "J"); H(1, 18, 18, "K"); }
  H(1, 18, 19, "K"); H(2, 4, 20, "k"); H(15, 17, 20, "k"); H(2, 4, 21, "k"); H(15, 17, 21, "k");
  return out(g);
}
const COOKER = [0, 1, 2, 3, 4].map(cooker);

// ---- the shelf (26 × 34). Bits: 1 the plates, 2 the vase, 4 the pot, 8 the
// vase turned round.
const PLATES = ["..JJJJ...JJJJ..", ".JqqqqJ.JqqqqJ.", "JqJJJJqJqJJJJqJ", "JqJWWJqJqJWWJqJ", "JqJJJJqJqJJJJqJ", ".JqqqqJ.JqqqqJ.", "..JJJJ...JJJJ.."];
const VASE = ["....ZZ", ".Q.ZWZ", ".QQ.ZZ", "..QQQ.", "...q..", "..qqq.", ".qqJqq", ".qqJqq", "..qqq."];
const POT = [".....kk.....", "...zzzzzz...", ".zzzzzzzzzz.", "kZZZZZZZZZZk", "kZWZZZZZZZZk", ".ZWZZZZZZZZ.", ".zZZZZZZZZz.", "..zzzzzzzz.."];
function shelf(mask) {
  const g = grid(26, 34), [P, H, V] = pen(g);
  V(0, 0, 33, "T"); V(1, 1, 33, "t"); V(24, 1, 33, "t"); V(25, 0, 33, "T");
  H(0, 25, 10, "T"); H(2, 23, 11, "t"); H(0, 25, 22, "T"); H(2, 23, 23, "t"); H(0, 25, 31, "T"); H(2, 23, 32, "t");
  for (const y of [28, 29, 30]) { H(4, 12, y, y === 28 ? "Q" : "j"); H(14, 21, y, y === 28 ? "Z" : "z"); }
  let t = out(g);
  if (mask & 1) t = stamp(t, PLATES, 5, 3);
  if (mask & 2) t = stamp(t, mask & 8 ? mirror(VASE) : VASE, 4, 13);
  return mask & 4 ? stamp(t, POT, 12, 14) : t;
}
const SHELF = Array.from({ length: 16 }, (_, m) => shelf(m));

// ---- the lamp (11 × 44): a standing lamp, the shade lit or not.
function lamp(on) {
  const g = grid(11, 44), [P, H, V] = pen(g), c = on ? "L" : "g";
  H(3, 7, 0, c); H(2, 8, 1, c); H(2, 8, 2, c); H(1, 9, 3, c); H(1, 9, 4, c); H(0, 10, 5, c); H(0, 10, 6, on ? "Y" : "S");
  if (on) { H(3, 4, 2, "W"); P(2, 4, "W"); }
  V(5, 7, 41, "t"); H(3, 7, 42, "t"); H(2, 8, 43, "T");
  return out(g);
}
const LAMP = [lamp(false), lamp(true)];

// ---- the door (32 × 38): a tiled hood, the plaster wall, the doorway and a
// stone step. 0 shut, 1 open (the leaf swung in, away from the callers, who
// come from the left), 2 open and held in the wind.
function door(f) {
  const g = grid(32, 38), [P, H, V] = pen(g);
  for (let y = 0; y < 6; y++) { H(10 - y * 2, 21 + y * 2, y, y % 2 ? "z" : "Z"); }
  H(0, 31, 6, "t");
  for (let y = 7; y <= 35; y++) { H(2, 29, y, "G"); P(29, y, "g"); P(2, y, "g"); }
  H(5, 26, 8, "T");
  for (let y = 9; y <= 35; y++) { P(5, y, "T"); P(26, y, "T"); P(6, y, "t"); P(25, y, "t"); }
  for (let y = 9; y <= 35; y++) H(7, 24, y, f ? "I" : "F");
  if (f) {
    for (let y = 10; y <= 17; y++) H(19, 22, y, "i");
    H(18, 23, 18, "t");
    const w = f === 2 ? 6 : 3;
    for (let y = 9; y <= 35; y++) { H(7, 6 + w, y, "F"); P(6 + w, y, "f"); }
  } else {
    for (const x of [10, 17]) { H(x, x + 4, 12, "f"); H(x, x + 4, 22, "f"); H(x, x + 4, 25, "f"); H(x, x + 4, 32, "f"); V(x, 12, 22, "f"); V(x + 4, 12, 22, "f"); V(x, 25, 32, "f"); V(x + 4, 25, 32, "f"); }
    P(22, 23, "y"); P(22, 24, "y");
  }
  H(4, 27, 36, "S"); H(3, 28, 37, "r");
  return out(g);
}
const DOOR = [door(0), mirror(door(1)), mirror(door(2))];

// ---- the people. Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 reach (one
// arm out), 8 both hands out (holding), 9 kneading, 10 a hand to the mouth,
// 11–12 walking with something held, 13 holding the door behind, 14 an arm up
// in front (the brush on the upper rows).
// Letters: H hair, T top, U its shade, A apron, K skirt or trousers, B shoes.
function grown(o, f) {
  const g = grid(14, 22), [P, H, V] = pen(g), she = !o.man;
  // the head
  if (she) {
    H(4, 8, 0, "H"); H(3, 9, 1, "H"); H(2, 9, 2, "H");
    for (let y = 3; y <= 7; y++) H(2, 3, y, "H");
    H(1, 3, 8, "H"); H(1, 3, 9, "H"); P(2, 10, "H");
  } else { H(4, 8, 0, "H"); H(3, 9, 1, "H"); H(3, 8, 2, "H"); V(3, 3, 5, "H"); P(4, 3, "H"); }
  for (let y = 3; y <= 6; y++) H(4, 9, y, "s");
  if (she) { H(4, 6, 3, "H"); P(4, 4, "H"); }
  H(5, 8, 7, "s"); P(8, 4, "k"); P(10, 5, "s");
  if (o.tache) H(8, 9, 6, "h"); else P(8, 6, "Z");
  P(6, 8, "s"); P(7, 8, "s");
  // the body
  if (she) {
    H(4, 8, 9, "T"); for (let y = 10; y <= 14; y++) H(4, 9, y, "T");
    H(3, 9, 15, "K"); H(3, 10, 16, "K"); H(3, 10, 17, "K");
    if (o.apron) { for (let y = 11; y <= 17; y++) H(8, y > 14 ? 10 : 9, y, "A"); P(7, 10, "A"); H(4, 7, 13, "A"); }
  } else {
    H(3, 9, 9, "T"); for (let y = 10; y <= 14; y++) H(3, 10, y, "T");
    H(4, 9, 15, "K");
  }
  // the legs
  const step = f === 0 || f === 11 ? 2 : f === 2 || f === 12 ? 1 : f === 5 ? 3 : f === 4 ? 4 : 0;
  const top = she ? 18 : 16, leg = she ? "s" : "K";
  const L = (x, y0, y1, ch) => { V(x, y0, y1, ch); if (!she) V(x + 1, y0, y1, ch); };
  if (step === 4) { L(3, top, 19, leg); L(8, top, 19, leg); H(2, 4, 20, "B"); H(8, 10, 20, "B"); }
  else {
    const a = step === 1 ? 5 : step === 2 ? 3 : step === 3 ? 2 : 4, b = step === 1 ? 7 : step === 2 ? 9 : step === 3 ? 10 : 7;
    L(a, top, 20, leg); L(b, top, 20, leg);
    H(a, a + 2, 21, "B"); H(b, b + 2, 21, "B");
  }
  // the arms
  if (f === 7) { H(6, 11, 11, "U"); P(12, 11, "s"); P(13, 11, "s"); }
  else if (f === 8 || f === 11 || f === 12) { V(6, 10, 12, "U"); H(7, 11, 12, "U"); P(12, 12, "s"); P(12, 11, "s"); }
  else if (f === 9) { H(6, 7, 11, "U"); H(7, 9, 10, "U"); H(9, 11, 9, "U"); H(12, 13, 9, "s"); H(10, 11, 8, "U"); H(12, 13, 8, "s"); }
  else if (f === 10) { V(7, 11, 13, "U"); H(8, 10, 12, "U"); V(11, 8, 11, "U"); P(11, 7, "s"); P(10, 7, "s"); }
  else if (f === 14) { V(7, 10, 11, "U"); H(8, 9, 10, "U"); H(10, 11, 9, "U"); P(12, 8, "s"); P(12, 7, "s"); }
  else if (f === 13) { H(1, 5, 11, "U"); P(0, 11, "s"); P(0, 10, "s"); V(6, 10, 14, "U"); P(6, 15, "s"); }
  else if (f === 4 || f === 5) { H(1, 4, 10, "U"); P(0, 9, "s"); H(8, 11, 10, "U"); P(12, 9, "s"); }
  else { V(6, 10, 14, "U"); P(6, 15, "s"); P(7, 15, "s"); }
  return out(g);
}
const sheet = (fn, o, n) => Array.from({ length: n }, (_, f) => fn(o, f));
const PEOPLE = {
  wife: { name: "wife", apron: true, pal: { H: "#4a2c1a", T: "#c8486a", U: "#9d3352", A: "#f2eee2", K: "#3f4f78", B: "#33221a" } },
  husband: { name: "husband", man: true, pal: { H: "#2e2118", T: "#4c8a5a", U: "#356343", K: "#37476a", B: "#33221a" } },
  kuma: { name: "guest", pal: { H: "#9a4a22", T: "#7b56a0", U: "#5b3d7c", K: "#4a4046", B: "#33221a" } },
  kum: { name: "guest", man: true, tache: true, pal: { H: "#8f8a84", T: "#8a5a36", U: "#664023", K: "#3b3f4a", B: "#33221a" } },
};
// A child (11 × 15), facing right: the same frames' numbers, and 14: the face
// turned up to the sun, eyes shut, the bun held low.
function child(o, f) {
  const g = grid(11, 15), [P, H, V] = pen(g), she = !!o.girl, up = f === 14;
  if (up) { H(2, 5, 0, "H"); H(1, 5, 1, "H"); H(1, 4, 2, "H"); H(1, 3, 3, "H"); H(1, 3, 4, "H"); }
  else { H(3, 7, 0, "H"); H(2, 8, 1, "H"); H(2, 8, 2, "H"); V(2, 3, 4, "H"); }
  if (she) { V(1, 2, 6, "H"); P(0, 5, "H"); P(2, 5, "H"); P(2, 1, "Z"); P(1, 2, "Z"); }
  if (up) { H(6, 8, 1, "s"); H(5, 9, 2, "s"); H(4, 9, 3, "s"); H(4, 8, 4, "s"); H(3, 7, 5, "s"); H(6, 7, 2, "m"); H(8, 9, 4, "Z"); }
  else { for (let y = 3; y <= 5; y++) H(3, 8, y, "s"); P(7, 3, "k"); P(7, 5, "Z"); }
  H(4, 7, 6, "s");
  if (she) { H(3, 7, 7, "T"); H(3, 7, 8, "T"); H(3, 7, 9, "T"); H(2, 8, 10, "T"); H(2, 8, 11, "T"); }
  else { for (let y = 7; y <= 10; y++) H(3, 7, y, "T"); H(3, 7, 11, "K"); }
  const step = f === 0 || f === 11 ? 1 : f === 2 || f === 12 ? 2 : f === 4 ? 3 : f === 5 ? 3 : 0;
  const a = step === 1 ? 2 : step === 2 ? 4 : step === 3 ? 1 : 3, b = step === 1 ? 7 : step === 2 ? 5 : step === 3 ? 8 : 6;
  const leg = she ? "s" : "K";
  V(a, 12, 13, leg); V(b, 12, 13, leg); H(a, a + 1, 14, "B"); H(b, b + 1, 14, "B");
  if (f === 7) { H(5, 8, 8, "U"); H(9, 10, 8, "s"); }
  else if (f === 8 || f === 11 || f === 12 || f === 14) { V(5, 8, 9, "U"); H(6, 8, 9, "U"); P(9, 9, "s"); }
  else if (f === 10) { V(5, 8, 9, "U"); H(6, 8, 9, "U"); V(9, 7, 8, "U"); P(9, 6, "s"); }
  else if (f === 4 || f === 5 || f === 13) { H(1, 3, 7, "U"); P(0, 6, "s"); H(7, 9, 7, "U"); P(10, 6, "s"); }
  else { V(5, 8, 10, "U"); P(5, 11, "s"); }
  return out(g);
}
const KIDS = {
  boy: { name: "child", pal: { H: "#6b4320", T: "#e6a82a", U: "#b07a14", K: "#2f5f98", B: "#3a2a1c" } },
  girl: { name: "child", girl: true, pal: { H: "#8a4a1c", T: "#3f9a86", U: "#2b7363", K: "#3f4f78", B: "#3a2a1c" } },
};
const GROWN = Object.fromEntries(Object.entries(PEOPLE).map(([k, o]) => [k, sheet(grown, o, 15)]));
const CHILD = Object.fromEntries(Object.entries(KIDS).map(([k, o]) => [k, sheet(child, o, 15)]));
// What each is called on the stage.
const nameOf = (who) => (PEOPLE[who] || KIDS[who]).name;
// Each person's own colours over the show's palette.
const inOwn = (frames, o) => ({ frames, pal: { ...ML_PAL, ...o.pal } });

// ---- things in the hand, all on one 12 × 11 grid, centred at the foot.
const HELD_ITEMS = {
  bun: [".YYYY.", "YWWPYY", "YYPYYY", "yYYYYy", ".yyyy."],
  bite: ["..YY", ".DWY", "DDYY", ".yyy"],
  glass: ["eEEEEe", "e.W..e", "e.W..e", "e....e", ".eeee."],
  brush: ["......WY", ".....YYy", "....TT..", "...TT...", "..TT....", ".TT.....", "TT......"],
  redGift: ["...yy.yy...", "....yyy....", "ZZZZZyZZZZZ", "ZZZZZyZZZZZ", "yyyyyyyyyyy", "ZZZZZyZZZZZ", "ZZZZZyZZZZZ", "zzzzzyzzzzz"],
  tealGift: ["..WW.WW..", "...WWW...", "QQQQWQQQQ", "QQQQWQQQQ", "WWWWWWWWW", "QQQQWQQQQ", "jjjjWjjjj"],
  vase: VASE,
  pot: POT,
  cloth: ["..cccccc..", ".cccCccccc", "cCcccccccc", ".cc..cCc.."],
};
const HELD_NAMES = Object.keys(HELD_ITEMS);
const HELD = HELD_NAMES.map((k) => {
  const rows = HELD_ITEMS[k];
  return stamp(blank(12, 11), rows, Math.floor((12 - rows[0].length) / 2), 11 - rows.length);
});
// The tray of rounds in her two hands, its short side to her.
const LOAD = [["....RRRRRRRRRRRRRRRRRR", "...RDDVDDVDDVDDVDDVDDr", "...RVVVVVVVVVVVVVVVVVr", "..RDDVDDVDDVDDVDDVDDr.", "..RVVVVVVVVVVVVVVVVVr.", ".RDDVDDVDDVDDVDDVDDr..", ".RRRRRRRRRRRRRRRRRRr..", ".rrrrrrrrrrrrrrrrrr..."]];
const SPARK = [["...", ".W.", "..."], [".W.", "WWW", ".W."]];

const ML = (frames, o = {}) => ({ frames, pal: ML_PAL, ...o });
const ART = {
  table: ML(TABLE), server: ML(SERVER), load: ML(LOAD), cooker: ML(COOKER), shelf: ML(SHELF), lamp: ML(LAMP), door: ML(DOOR),
  doorSnow: ML(snowTop(DOOR, { maxRow: 6, thick: 2 }), { ring: false }),
  ...Object.fromEntries(Object.entries(GROWN).map(([k, f]) => [k, inOwn(f, PEOPLE[k])])),
  ...Object.fromEntries(Object.entries(CHILD).map(([k, f]) => [k, inOwn(f, KIDS[k])])),
  kumaSnow: ML(snowTop(GROWN.kuma, { rel: true }), { ring: false }), kumSnow: ML(snowTop(GROWN.kum, { rel: true }), { ring: false }),
  boySnow: ML(snowTop(CHILD.boy, { rel: true }), { ring: false }), girlSnow: ML(snowTop(CHILD.girl, { rel: true }), { ring: false }),
  held: ML(HELD), spark: ML(SPARK, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// → { scene, table (its state as the sequence starts), side (what stands
// beside the table: "cooker" | "shelf" | null), end (the dawn's cooker past
// the table's far end, where a card has room for it and there is no ice), oven (its frame), shelf (the
// mask of presents on it), lamp (the standing lamp: at home without callers),
// door (the doorway stands), lit (a lamp is on: the standing one, or a glow
// in the doorway), pair (room for two between the shelf and the table), out
// (the callers' side of a wide card, when more than one waits there) }.
const SCENES = ["knead", "rounds", "honey", "gifts", "shelf", "rest"];
function sceneOf(ctx) {
  if (smallHours(ctx)) return "knead";
  if (ctx.phase === "dawn") return "rounds";
  if (ctx.phase === "morning") return "honey";
  if (ctx.phase === "dusk") return "shelf";
  if (ctx.phase === "night") return "rest";
  return "gifts";
}
const START = {
  knead: { table: "bowl", side: "cooker", oven: 0, shelf: 0, lamp: true, door: false },
  rounds: { table: "risen", side: "cooker", oven: 1, shelf: 0, lamp: true, door: false },
  honey: { table: "baked", side: null, end: "cooker", oven: 1, shelf: 0, lamp: false, door: true },
  gifts: { out: 66, table: "shapes", side: "shelf", oven: 0, shelf: 1, lamp: false, door: true },
  shelf: { table: "few7", side: "shelf", oven: 0, shelf: 7, lamp: true, door: false, pair: true },
  rest: { table: "few3", side: "shelf", oven: 0, shelf: 15, lamp: true, door: false, pair: true },
};
function plan(ctx) {
  const scene = sceneOf(ctx);
  const at = { ...START[scene] };
  // on ice the callers need the length of the card for their slip: no cooker
  if (at.end && ctx.band === "freezing" && ctx.family !== "snow") at.end = null;
  return { scene, ...at, lit: scene === "knead" || scene === "rounds" || lampsLit(ctx) };
}
// What the step asks of a caller: shake off the rain, brush the snow away,
// stamp in a frost; else nothing.
function arrival(ctx) {
  if (ctx.family === "rain" || ctx.family === "storm") return "shake";
  if (ctx.family === "snow") return "brush";
  return ctx.band === "freezing" ? "stamp" : null;
}
// In the wind the door is held; in fair weather a child turns to the sun.
const holds = (ctx) => windOf(ctx) >= 2;
const sunny = (ctx) => (ctx.family === "clear" || ctx.family === "partly") && !holds(ctx) && ctx.phase === "morning";

// ---- where things are. The whole scene is one group on one card, always in
// this order: the callers' side, the doorway, the cook's place, the cooker or
// the shelf, the table, the lamp (each only when the plan has it; at home alone
// the shelf or the cooker first, then her place at the table, and with two of
// them his by the shelf). So nobody
// from outside ever crosses the kitchen, and the door never covers the table.
// sizes: { door, cooker, shelf, table, server, lamp } (px wide) → the left of
// each, the middle of the doorway, of the cook's place and of the one by the
// shelf, where a caller stops on the step (and the next waits, BEHIND px
// back), the width in all. CORE: at most so much of its right end must stand
// on one card, a small tile's width; the rest may reach over its row.
const OUT = 52, OUT_MIN = 40, GAP = 34, INSET = 6, BEHIND = 44, CORE = 158;
function layout(p, sizes, out = p.out || OUT) {
  const L = {};
  let x = 0;
  if (p.door) { L.door = out; L.doorway = out + sizes.door / 2; L.step = L.doorway - (out > OUT ? 40 : GAP); x = out + sizes.door; L.cook = x + GAP / 2; x += GAP; }
  if (p.side) { L.side = x; x += sizes[p.side]; }
  if (!p.door) { L.by = x + GAP / 2; if (p.pair) x += GAP; L.cook = x + GAP / 2; x += GAP; } else if (p.side) x += 4;
  L.table = x;
  x += tableIsSmall(p.table) ? sizes.server : sizes.table;
  L.tableEnd = x;
  if (p.end) { L.end = x + 4; x += 4 + sizes[p.end]; }
  if (p.lamp) { L.lamp = x + 4; x += 4 + sizes.lamp; }
  L.w = x;
  return L;
}
const sizesOf = (S) => ({ door: S.door.w, cooker: S.cooker.w, shelf: S.shelf.w, table: S.table.w, server: S.server.w, lamp: S.lamp.w });
// Where the group stands → { el, w (its own width), over (px of it left of its
// box, over the neighbours of a row of small cards: the box is then the table
// and the lamp, CORE px of them at most), L (the layout), left (where the row begins) } or null.
// First a card that holds it all; then a row of cards side by side; then the
// roomiest, the callers coming in over the gap beside it.
// The thing at the table's far end comes only if one card holds it too.
function placeFor(cards, p, sizes, up, vh = innerHeight) {
  if (p.end) {
    const less = placeFor(cards, { ...p, end: null }, sizes, up, vh), c = less && !less.over && cards.find((k) => k.el === less.el);
    const L = [layout(p, sizes), layout(p, sizes, OUT_MIN)].find((k) => c && c.width >= k.w + 2 * INSET);
    return L ? { ...less, w: L.w, L } : less;
  }
  const wide = layout(p, sizes), slim = layout(p, sizes, OUT_MIN), core = Math.min(wide.w - wide.table, CORE);
  // how far left of card c the row of cards it ends goes on, level with it
  const rowLeft = (c) => {
    let l = c.left;
    for (let k = c; k; ) {
      l = k.left;
      k = cards.find((o) => { const gap = l - (o.left + o.width); return Math.abs(o.top - c.top) <= 2 && gap >= 0 && gap <= 12; });
    }
    return l;
  };
  const list = cards.filter((c) => c.top < vh * 0.85 && c.width >= core + 2 * INSET);
  const fits = (c, L) => (c.width >= L.w + 2 * INSET ? 0 : c.left + c.width - rowLeft(c) >= L.w + 2 * INSET ? 1 : c.left + c.width - INSET - L.w >= 2 ? 2 : 3);
  const rank = (c) => (c.room < up ? 4 : 0) + fits(c, slim);
  const best = list.length ? Math.min(...list.map(rank)) : 0;
  const c = blankFirst(byTop(list, (k) => rank(k) === best), { w: best % 4 ? core : slim.w, up })[0];
  if (!c) return null;
  const L = fits(c, wide) <= fits(c, slim) ? wide : slim, alone = c.width >= L.w + 2 * INSET;
  return { el: c.el, w: L.w, over: alone ? 0 : L.w - core, L, left: rowLeft(c) };
}
const groupUp = (S, p) => Math.max(S.table.h, p.door ? S.door.h : 0, p.side ? S[p.side].h : 0, p.lamp ? S.lamp.h : 0) - 2;
function drawHome(box) {
  const S = sprites(), D = box.data, s = D.s, L = D.place.L, x0 = box.w - L.w, y = (sp) => box.h - sp.h;
  const small = tableIsSmall(s.table), top = small ? S.server : S.table, f = small ? serverOf(s.table) : frameOf(s.table);
  const snow = s.door && (box.ctx || {}).family === "snow";
  // the lamp's glow behind it, falling from the shade and never above the box
  // (it may stand right under the keep-clear line); without the lamp, the lit room in the doorway
  const glow = !s.lit ? "" : steadyGlowHtml(52, x0 + (s.lamp ? L.lamp + S.lamp.w / 2 : L.doorway), box.h - (s.lamp ? S.lamp.h - 26 : 46), { opacity: 0.85, attrs: "data-lamp-glow" });
  box.el.innerHTML = (s.lamp ? glow : "")
    + (s.door ? frameHtml(S.door, s.f, x0 + L.door, y(S.door), { attrs: `data-door="${s.f}"` }) + (!s.lamp && s.f ? glow : "") : "")
    + (snow ? frameHtml(S.doorSnow, 0, x0 + L.door, y(S.door), { attrs: "data-snow" }) : "")
    + (s.side ? frameHtml(S[s.side], s.side === "shelf" ? s.mask : s.oven, x0 + L.side, y(S[s.side]), { attrs: `data-side="${s.side}"` }) : "")
    + frameHtml(top, f, x0 + L.table, y(top), { attrs: `data-table="${s.table}"` })
    + (L.end != null ? frameHtml(S.cooker, s.oven, x0 + L.end, y(S.cooker), { attrs: 'data-end="cooker"' }) : "")
    + (s.lamp ? frameHtml(S.lamp, s.lit ? 1 : 0, x0 + L.lamp, y(S.lamp), { attrs: `data-lamp="${s.lit ? 1 : 0}"` }) : "");
}
// All that changes is in one record, data.s, so a change can carry it over.
const stateOf = (p) => ({ table: p.table, side: p.side, oven: p.oven, mask: p.shelf, lamp: p.lamp, lit: p.lit, door: p.door, f: 0 });
const same = (a, b) => Object.keys(b).every((k) => a[k] === b[k]);
// The group to its state s over ms. Only the pictures that change cross: the
// new one comes in over the old one, which stays whole until it has, and only
// then does the old one go; so nothing behind the kitchen is ever seen
// through it. → false once the run is gone.
const PARTS = ["door", "side", "table", "end", "lamp"];
async function change(run, d, s, ms) {
  if (!d || d.dead) return !run.dead;
  const old = new Map([...d.boxes].map(([c, b]) => [c, b.el]));
  setDecor(d, "s", s);
  const swaps = [];
  for (const [c, b] of d.boxes) for (const k of PARTS) {
    const was = old.has(c) && old.get(c).querySelector(`[data-${k}]`), now = b.el.querySelector(`[data-${k}]`);
    if (!was || !now || was === now || was.outerHTML === now.outerHTML) continue;
    now.before(was);
    swaps.push([was, now]);
  }
  const fade = (el, from, to) => run.fx(el, [{ opacity: from }, { opacity: to }], { duration: ms / 2, easing: "ease-in-out", fill: "forwards" }).finished;
  const gone = () => swaps.forEach(([was]) => was.remove());
  await Promise.all(swaps.map(([, now]) => fade(now, 0, 1))).then(() => Promise.all(swaps.map(([was]) => fade(was, 1, 0)))).then(gone, gone);
  return !run.dead;
}
// The group for plan p, put up or, from the last sequence, faded back to how
// this one starts. → the decoration, or null (no card for it).
async function homeOn(run, p) {
  const W = run.ml, d = propLive(W.home, true);
  if (d && W.scene === p.scene) {
    const s = stateOf(p);
    if (!same(d.data.s, s)) await change(run, d, s, 700);
    return propLive(d, true);
  }
  if (d) await DECOR.retire(d);
  if (run.dead) return null;
  const S = sprites(), h = groupUp(S, p) + 2, place = placeFor(DECOR.forDecor(run.owner), p, sizesOf(S), h - 2);
  W.home = null;
  W.scene = p.scene;
  if (!place) return null;
  return (W.home = run.decorate({
    id: "home", zone: "top-right", inset: INSET, w: place.w - place.over, h, sink: 2, ...(place.over ? { reach: { l: place.over }, slide: false } : {}),
    data: { s: stateOf(p), place }, pick: onCardEl(place.el), draw: drawHome,
    grow: (box) => settleIn(run, box, { ms: 500 }),
  }));
}
function setHome(run, data) {
  const d = propLive(run.ml.home, true);
  if (d && !same(d.data.s, data)) setDecor(d, "s", { ...d.data.s, ...data });
}
// The scene's floor: where each thing of the group is on the screen, and the
// leg its people walk: from the callers' side to the end of the card.
// far: where callers come from, at most a short walk away. null: no card.
function floorOf(run, d) {
  const b = propLive(d, true) && firstBox(d), c = b && DECOR.forPass(run.owner).find((k) => k.el === b.card.el && k.room >= sprites().wife.h + 4);
  if (!c) return null;
  const P = d.data.place, L = P.L, x0 = b.x + b.w - L.w, X = { at: (x) => x0 + x, foot: b.y + b.h };
  for (const k of ["door", "doorway", "step", "by", "cook", "side", "table", "tableEnd"]) if (L[k] != null) X[k] = x0 + L[k];
  const l = Math.max(16, Math.min(x0 + 14, P.over ? P.left + 14 : c.l + 14));
  X.far = X.doorway != null ? Math.max(l, X.doorway - 210) : l;
  X.leg = { ...cardLeg(c, 1, 14), x0: X.far };
  // a box lowered into its card (no room above any): the people with it
  X.leg.y = Math.max(X.leg.y, X.foot - 4);
  return X;
}

// ---- the people
// brow: the heat's drop starts before the forehead, clear of the eye.
const WIDE = { umbrella: [8, -18], mouth: [6, 12], brow: [11, 2], glow: 70 }, SMALL = { umbrella: [1, -18], mouth: [5, 10], brow: [13, 0], glow: 50 };
const indoor = (run, el, look) => LOOKS.dress(run, el, look, { brow: WIDE.brow });
const outdoor = (run, el, look, who) => LOOKS.dress(run, el, look, { ...(CHILD[who] ? SMALL : WIDE), strips: { snow: sprites()[`${who}Snow`] } });
// A thing in the hand (a grown-up's, or a child's), up px higher.
const hold = (el, name, kid = false, up = 0) => wearFrame(el, sprites().held, kid ? 9 : 16, (kid ? 3 : 6) - up, "held", HELD_NAMES.indexOf(name));
// A thing taken up or put down where that is seen: it fades in, and out.
const IN_HAND = 250;
function take(run, el, name, up = 0) {
  const it = hold(el, name, false, up);
  run.fx(it, [{ opacity: 0 }, { opacity: 1 }], { duration: IN_HAND });
  return it;
}
async function setDown(run, C, it) {
  run.fx(it, [{ opacity: 1 }, { opacity: 0 }], { duration: IN_HAND, fill: "forwards" });
  const on = await C.wait(IN_HAND);
  it.remove();
  return on;
}
// A bitten bun at the mouth, under the eye.
const bite = (el, kid = false) => wearFrame(el, sprites().held, kid ? 9 : 11, kid ? -7 : -5, "held", HELD_NAMES.indexOf("bite"));
// Someone at home (the indoor look), or a caller (the weather's look and, in
// a storm, its hurry).
const atHomeActor = (C, run, who, look) => C.actor(sprites()[who], nameOf(who), { dress: (el) => indoor(run, el, look) });
const caller = (C, run, who, look, speed) => C.actor(sprites()[who], nameOf(who), { speed: speed * (look.hurry ? LOOKS.HURRY : 1), dress: (el) => outdoor(run, el, look, who) });
// Someone at home: fades in where they stand.
async function comeIn(C, a, X, x, d, frame = 6) {
  a.el.style.opacity = "0";
  await routeStepIn({ C, L: X.leg }, a, x, d, 600, X.leg.y, frame);
  a.el.style.opacity = "1";
  return true;
}
async function fadeAway(C, a) {
  if (!(await C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 500))) return false;
  a.el.style.opacity = "0";
  return true;
}
const flour = (run, x, y, colour = "#f4efe2") => puff(run, x, y, { n: 3, spread: 9, colour, dy: -6 });
const crumbs = (run, x, y) => puff(run, x, y, { n: 3, spread: 7, colour: "#c97b12", dy: 7 });
// A slow glint off the honey.
function glint(run, x, y, delay = 0) {
  const sp = sprites().spark, el = frameEl(sp, 1, Math.round(x - sp.w / 2), Math.round(y - sp.h / 2));
  el.style.opacity = "0";
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 0.95, offset: 0.5 }, { opacity: 0 }], { duration: 1400, delay, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// The middle of row r (0 the back one) of the big tray, k of the way along it.
const onTray = (X, r, k) => [X.table + 2 * (5 + lean(21 - r * ROW) + k * 44), X.foot - 2 * (LEGS + 22 - r * ROW)];

// A scene: the group up, its people on the leg; with no card to walk on they
// pass along the bottom of the screen instead (stroll: [[who, thing in the
// hand, a caller]]).
async function scene(run, ctx, p, stroll, beat, speed = 50) {
  const d = await homeOn(run, p);
  if (!(await run.settle(1400))) return;
  const X = floorOf(run, d), look = LOOKS.of(ctx), inside = LOOKS.of(ctx, { indoor: true });
  await castPass(run, { side: 1, legs: X ? [X.leg] : null, speed, stand: 6 }, async (C) => {
    if (X) return beat(C, X, look, inside);
    await Promise.all(stroll.map(async ([who, thing, out], i) => {
      const a = out ? caller(C, run, who, look, speed) : atHomeActor(C, run, who, inside);
      if (thing) hold(a.el, thing, !!CHILD[who]);
      return (await C.wait(i * 900)) && C.stroll(a, 1, 9000);
    }));
  });
  if (!run.dead) setHome(run, { f: 0 });
  await run.sleep(1000);
}

// The night: the lamp on, the dough kneaded and covered to rise.
const knead = (run, ctx, p) => scene(run, ctx, p, [["wife"]], async (C, X, _, inside) => {
  const w = atHomeActor(C, run, "wife", inside);
  // close to the table, both hands in the bowl
  await comeIn(C, w, X, X.cook + 6, 1);
  for (let k = 0; k < 5; k++) {
    C.pose(w, 9, 1);
    bob(run, w, [0, 2, 0], 500);
    flour(run, X.table + 22, X.foot - 36);
    await $(C.wait(550));
    await $(C.wait(350));
  }
  const cl = take(run, w.el, "cloth");
  await $(C.wait(700));
  cl.remove();
  setHome(run, { table: "covered" });
  C.pose(w, 6, 1);
  await $(C.wait(2200));
  await $(change(run, run.ml.home, { ...run.ml.home.data.s, table: "risen" }, 900));
  nod(run, w, 700);
  await $(C.wait(1800));
  await $(fadeAway(C, w));
});
// Dawn: the risen dough rolled out by her, the glass pressed into it row
// after row, the rounds on the tray, forty; the tray carried to the cooker
// and into the oven.
const rounds = (run, ctx, p) => scene(run, ctx, p, [["wife"]], async (C, X, _, inside) => {
  const w = atHomeActor(C, run, "wife", inside);
  await comeIn(C, w, X, X.cook, 1);
  await $(C.wait(600));
  C.pose(w, 8, 1);
  await $(change(run, run.ml.home, { ...run.ml.home.data.s, table: "dough0" }, 500));
  const gl = take(run, w.el, "glass", 9);
  for (let r = 1; r <= ROWS; r++) {
    // the glass down on the dough, a turn, and up
    bob(run, gl, [0, 8, 8, 8, 0], 700);
    bob(run, w, [0, 1, 1, 1, 0], 700);
    await $(C.wait(380));
    flour(run, X.table + 12, X.foot - 30);
    setHome(run, { table: `dough${r}` });
    await $(C.wait(520));
  }
  await $(setDown(run, C, gl));
  C.pose(w, 6, 1);
  await $(C.wait(2950));
  // the tray lifted, over to the cooker, the oven open, in, shut
  C.pose(w, 8, 1);
  await $(C.wait(300));
  setHome(run, { table: "clear" });
  const load = wearFrame(w.el, sprites().load, 14, 20, "load");
  await $(C.wait(500));
  w.carry = 11;
  C.pose(w, 8, -1);
  setHome(run, { oven: 2 });
  await $(C.wait(700));
  await $(C.walk(w, X.leg, X.cook - 8));
  C.pose(w, 8, -1);
  await $(C.wait(600));
  load.remove();
  setHome(run, { oven: 3 });
  w.carry = null;
  await $(C.wait(900));
  C.pose(w, 7, -1);
  setHome(run, { oven: 4 });
  await $(C.wait(500));
  C.pose(w, 6, -1);
  nod(run, w, 700);
  await $(C.wait(2200));
  await $(fadeAway(C, w));
});

// ---- the door
// The step's beat for the weather, on one caller, just before they are
// served: under the hood the umbrella goes down (and up again as they leave:
// setOff), the snow is brushed off for good, cold feet are stamped.
async function shakeOff(run, C, a, how) {
  if (!how) return true;
  const head = a.y - a.h + 4;
  if (how === "shake") {
    LOOKS.inside(a.el);
    bob(run, a, [0, 3, -3, 3, -3, 0], 700, "X");
    puff(run, a.x, head - 6, { n: 7, spread: 26, colour: "#6fa6d8", dy: 14 });
  } else if (how === "brush") {
    C.pose(a, 13);
    a.el.querySelectorAll('[data-look="snow"]').forEach((e) => run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }));
    puff(run, a.x, head - 4, { n: 7, spread: 26, colour: "#dfeaf6", dy: 10 });
    bob(run, a, [0, -2, 0, -2, 0], 600);
  } else bob(run, a, [0, -3, 0, -3, 0], 700);
  return C.wait(800);
}
const setOff = (a) => LOOKS.inside(a.el, false);
const windPuff = (run, X) => puff(run, X.door - 14, X.foot - 40, { n: 4, spread: 26, colour: "#a9a46a", dx: 30, dy: 10 });
// The wife in the doorway: the door opens, she is there; in the wind she
// holds it.
async function answer(run, C, w, X, ctx, frame) {
  setHome(run, { f: holds(ctx) ? 2 : 1 });
  await comeIn(C, w, X, X.doorway, -1, frame);
  if (holds(ctx)) windPuff(run, X);
}
// A caller in from outside to x on the leg; the first one, on ice, slips once.
async function arrive(C, X, a, x, look, first) {
  return walkRoute(C, [X.leg], { a }, 0, x, { slip: () => first && look.slip });
}
// The morning: forty buns brushed with honey, row by row from the brush up;
// then two children at the door, each given a bun.
const honey = (run, ctx, p) => scene(run, ctx, p, [["wife", "bun"], ["boy", "bun", true], ["girl", "bun", true]], async (C, X, look, inside) => {
  const w = atHomeActor(C, run, "wife", inside), windy = holds(ctx), sun = sunny(ctx);
  await comeIn(C, w, X, X.cook, 1);
  // one brush for all five rows: taken up, raised for the far ones, put down
  const br = take(run, w.el, "brush"), low = br.style.top, raised = `${parseFloat(low) - 12}px`;
  for (let r = 1; r <= ROWS; r++) {
    const high = r > 2;
    C.pose(w, high ? 14 : 8, 1);
    if (r === 3) {
      br.style.top = raised;
      run.fx(br, [{ top: low }, { top: raised }], { duration: 200, easing: "ease-in-out" });
    }
    bob(run, br, [0, -3, 2, -3, 0], 600);
    await $(C.wait(360));
    setHome(run, { table: `honey${r}` });
    glint(run, ...onTray(X, ROWS - r, 0.2 + 0.15 * r));
    await $(C.wait(340));
  }
  await $(setDown(run, C, br));
  C.pose(w, 6, 1);
  [[0, 0.2], [2, 0.75], [4, 0.45]].forEach(([r, k], i) => glint(run, ...onTray(X, r, k), i * 350));
  await $(C.wait(1250));
  for (const [i, who] of ["boy", "girl"].entries()) {
    const kid = caller(C, run, who, look, 58), meet = X.doorway - 34;
    const coming = safe(() => arrive(C, X, kid, meet, look, i === 0));
    // the bun at her hand, off the tray, and with it to the door
    C.pose(w, 8, 1);
    await $(C.wait(350));
    setHome(run, { table: `gave${i + 1}` });
    let bun = hold(w.el, "bun");
    await $(C.wait(500));
    await $(fadeAway(C, w));
    await answer(run, C, w, X, ctx, 8);
    if (!(await coming)) throw STOP;
    C.pose(kid, 6, 1);
    await $(shakeOff(run, C, kid, arrival(ctx)));
    // from her hand to the child's
    C.pose(w, 7, -1);
    C.pose(kid, 7, 1);
    await $(C.wait(700));
    bun.remove();
    bun = hold(kid.el, "bun", true);
    C.pose(kid, 8, 1);
    C.pose(w, windy ? 13 : 6, -1);
    if (windy) windPuff(run, X);
    await $(C.wait(1000));
    // the child eats
    bun.remove();
    bun = bite(kid.el, true);
    C.pose(kid, 10, 1);
    await $(C.wait(700));
    crumbs(run, kid.x + 8, kid.y - 14);
    await $(C.wait(500));
    bun.remove();
    bun = hold(kid.el, "bite", true);
    C.pose(kid, 8, 1);
    nod(run, kid, 500);
    await $(C.wait(500));
    // off again with the rest of it; in fair weather first a look up at the sun
    if (sun) {
      await $(C.walk(kid, X.leg, meet - 16));
      C.pose(kid, 14, -1);
      await $(C.wait(1700));
    }
    setOff(kid);
    kid.carry = 11;
    const gone = safe(async () => { await $(C.walk(kid, X.leg, X.far)); return C.exit(kid, -1); });
    await $(C.wait(300));
    await $(fadeAway(C, w));
    setHome(run, { f: 0 });
    if (i === 0) await comeIn(C, w, X, X.cook, 1);
    if (!(await gone)) throw STOP;
  }
}, 58);
// The afternoon: the godmother and godfather with wrapped presents at the
// door; the wife takes each in, her husband unwraps it and sets it on the
// shelf beside the door.
const gifts = (run, ctx, p) => scene(run, ctx, p, [["wife"], ["kuma", "redGift", true], ["kum", "tealGift", true]], async (C, X, look, inside) => {
  const w = atHomeActor(C, run, "wife", inside), man = atHomeActor(C, run, "husband", inside), windy = holds(ctx);
  man.el.style.opacity = "0";
  const guests = [["kuma", "redGift", "vase", 2], ["kum", "tealGift", "pot", 4]].map(([who, gift, out, bit]) => ({ gift, out, bit, a: caller(C, run, who, look, 56) }));
  for (const g of guests) { g.held = hold(g.a.el, g.gift); g.a.carry = 11; }
  const step = X.step, wait = Math.max(X.far, step - BEHIND);
  const walkIn = guests.map((g, i) => safe(async () => {
    await $(C.wait(i * 1100));
    await $(arrive(C, X, g.a, i ? wait : step, look, i === 0));
    C.pose(g.a, 8, 1);
    return true;
  }));
  await $(C.wait(1000));
  await answer(run, C, w, X, ctx, windy ? 13 : 7);
  if (!(await Promise.all(walkIn)).every(Boolean)) throw STOP;
  let mask = p.shelf;
  for (const [i, g] of guests.entries()) {
    if (i) await $(C.walk(g.a, X.leg, step));
    C.pose(g.a, 8, 1);
    await $(shakeOff(run, C, g.a, arrival(ctx)));
    // the present handed over the step
    C.pose(g.a, 8, 1);
    C.pose(w, 8, -1);
    await $(C.wait(600));
    g.held.remove();
    let box = hold(w.el, g.gift);
    C.pose(g.a, 6, 1);
    nod(run, g.a, 600);
    await $(C.wait(900));
    // from her to her husband, who waits by the shelf
    await comeIn(C, man, X, X.cook + 2, -1, 8);
    C.pose(w, 8, 1);
    await $(C.wait(500));
    box.remove();
    box = hold(man.el, g.gift);
    C.pose(w, windy ? 13 : 6, -1);
    // in at the door post: faded before reaching her in the doorway
    g.a.carry = null;
    const inn = throughDoor(C, g.a, X.doorway - 34, false, { L: X.leg, stand: 6, ms: 500 });
    await $(C.wait(600));
    C.pose(man, 8, 1);
    await $(C.wait(700));
    // the paper off, and onto the shelf
    box.remove();
    puff(run, man.x + 22, man.y - 26, { n: 8, spread: 24, colour: i ? "#3f8f86" : "#c7503c", dy: 12 });
    box = hold(man.el, g.out);
    await $(C.wait(1000));
    box.remove();
    mask |= g.bit;
    setHome(run, { mask });
    C.pose(man, 7, 1);
    await $(C.wait(500));
    C.pose(man, 6, 1);
    nod(run, man, 700);
    await $(C.wait(600));
    await $(inn);
    g.a.el.style.opacity = "0";
    if (!i) await $(fadeAway(C, man));
  }
  C.pose(w, 6, 1);
  await $(C.wait(1100));
  await $(Promise.all([fadeAway(C, w), fadeAway(C, man)]).then((r) => r.every(Boolean)));
}, 56);
// Dusk: the presents stand on the shelf; the couple stand before it, and she
// takes the vase down, turns it round and sets it back.
const shelfScene = (run, ctx, p) => scene(run, ctx, p, [["wife"], ["husband"]], async (C, X, _, inside) => {
  const w = atHomeActor(C, run, "wife", inside), m = atHomeActor(C, run, "husband", inside);
  m.el.style.opacity = "0";
  await comeIn(C, w, X, X.by, -1);
  await $(C.wait(500));
  await comeIn(C, m, X, X.cook, -1);
  await $(C.wait(1200));
  C.pose(w, 7, -1);
  await $(C.wait(500));
  setHome(run, { mask: p.shelf & ~2 });
  const v = hold(w.el, "vase");
  C.pose(w, 8, -1);
  await $(C.wait(900));
  // turned to him with it, and back
  C.pose(w, 8, 1);
  await $(C.wait(700));
  nod(run, m, 600);
  await $(C.wait(1100));
  C.pose(w, 8, -1);
  await $(C.wait(500));
  v.remove();
  setHome(run, { mask: p.shelf | 8 });
  C.pose(w, 7, -1);
  await $(C.wait(500));
  C.pose(w, 6, -1);
  await $(C.wait(1000));
  nod(run, w, 800);
  await $(C.wait(2600));
  await $(Promise.all([fadeAway(C, w), fadeAway(C, m)]).then((r) => r.every(Boolean)));
});
// The evening: the presents on the shelf, three buns left; she takes one and
// gives it to her husband beside her, and he eats it.
const rest = (run, ctx, p) => scene(run, ctx, p, [["wife", "bun"], ["husband"]], async (C, X, _, inside) => {
  const w = atHomeActor(C, run, "wife", inside), m = atHomeActor(C, run, "husband", inside);
  m.el.style.opacity = "0";
  await comeIn(C, w, X, X.cook, 1);
  await comeIn(C, m, X, X.by, 1);
  await $(C.wait(800));
  C.pose(w, 8, 1);
  await $(C.wait(400));
  setHome(run, { table: "few2" });
  let b = hold(w.el, "bun");
  await $(C.wait(900));
  C.pose(w, 8, -1);
  await $(C.wait(500));
  C.pose(w, 7, -1);
  C.pose(m, 7, 1);
  await $(C.wait(800));
  b.remove();
  b = hold(m.el, "bun");
  C.pose(w, 6, -1);
  C.pose(m, 8, 1);
  await $(C.wait(900));
  b.remove();
  b = bite(m.el);
  C.pose(m, 10, 1);
  await $(C.wait(800));
  crumbs(run, m.x + 10, m.y - 26);
  await $(C.wait(600));
  b.remove();
  b = hold(m.el, "bite");
  C.pose(m, 8, 1);
  nod(run, m, 700);
  await $(C.wait(500));
  nod(run, w, 900);
  await $(C.wait(2600));
  await $(Promise.all([fadeAway(C, w), fadeAway(C, m)]).then((r) => r.every(Boolean)));
});
const PLAY = { knead, rounds, honey, gifts, shelf: shelfScene, rest };

// ---- one sequence
async function mladenci(run, ctx) {
  run.ml = run.ml || {};
  const p = plan(ctx);
  await PLAY[p.scene](run, ctx, p);
}

defineSeason({
  id: "mladenci-rs",
  name: "Mladenci",
  since: "0.3.4",
  version: 2,
  aka: ["Младенци", "Mladenčići"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.fixed(3, 22),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: mladenci,
  art: ART,
  selftest: {
    part: "day",
    actor: { name: "the young wife", select: '[data-sf-actor="wife"]' },
    decor: { name: "the table", id: "home", min: 1 },
  },
  internals: { ART, ML_PAL, SCENES, STATES, SERVED, TABLE, SERVER, BUN, SHEEP, CHICKEN, HELD_NAMES, GROWN, CHILD, SHELF, DOOR, COOKER, tray, frameOf, serverOf, layout, placeFor, plan, sceneOf, DEPTH, LEGS, arrival, holds, sunny },
});
} // end of the show's own code
}
