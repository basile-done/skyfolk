// mladenci-rs: Mladenci, the newlyweds' day (Serbia, 22 March, one day: in the night the young wife kneads the dough by the lamp; at dawn she cuts forty rounds with a glass; in the morning she brushes the forty buns with honey and gives them to children at the door; in the afternoon guests bring wrapped presents for the new home; at dusk the couple set the presents on the shelf; in the evening, the tray nearly empty, the two of them share a bun)
//
// Only what the research records: couples in the first year of marriage keep
// the day; early in the morning the young wife bakes forty small wheat buns,
// the mladenčići, and brushes them with honey while they are hot; they are
// offered to children and to everyone who comes to the door; family,
// godparents and friends call with presents for the home (plates, a vase,
// pots); the day falls in Lent, so nothing with meat. One source each, kept
// to small details: the rounds cut with a glass and pricked, a few buns in
// the shape of a sheep or a chicken.
// The show's own: the night's kneading, the lamp, the cooker, the order of
// the guests' beat, the shelf at dusk, the quiet evening, what each weather
// does at the door.
// Left out: the forty martyrs and their story (no figure, no icon), the
// knife, scissors and sabre shapes, any drink, meat, music or dancing, the
// bride's day at her parents', folk dress. No fire: the oven is an electric
// cooker.
//
// Weather: the kitchen is indoors and never changes (only the heat's sweat).
// Callers come from outside with every shared look; on the step they shake
// the rain off, brush the snow away or stamp in a frost; in the wind the wife
// holds the door; in fair weather a child turns its face to the sun.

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

const put = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));

// ---- the buns and the tray. A bun is 5 × 4: dough, baked, honeyed.
const BUN = {
  D: [".DDD.", "DDPDD", "dDDDd", ".ddd."],
  M: [".MMM.", "MMPMM", "mMMMm", ".mmm."],
  H: [".YYY.", "YWPYY", "yYYYy", ".yyy."],
};
// The shapes cut for a few of the buns (one source): a sheep and a chicken.
const SHEEP = [".YWYWY.....", "YWYYYYY.yy.", "YYYYYYYyYPy", "YYYYYYY.yy.", ".yyyyy.....", ".y...y....."];
const CHICKEN = [".......yy..", ".Y....YPYy.", ".YYYYYYYy..", ".YWYYYYY...", "..yyyyy....", "...y.y....."];
const TRAY_W = 51, TRAY_H = 28, COLS = 8, ROWS = 5;
// cells: 40 entries, "D", "M", "H", null (an empty place, with a crumb or two);
// shapes: a sheep and a chicken on the front rows instead of buns there.
function tray(cells, shapes = false) {
  const g = grid(TRAY_W, TRAY_H), [P, H, V] = pen(g);
  H(1, TRAY_W - 2, 0, "R");
  for (let y = 1; y < TRAY_H - 1; y++) { P(0, y, "R"); P(TRAY_W - 1, y, "r"); H(1, TRAY_W - 2, y, "V"); }
  H(1, TRAY_W - 2, TRAY_H - 2, "R"); H(1, TRAY_W - 2, TRAY_H - 1, "r");
  cells.forEach((k, i) => {
    const x = 2 + (i % COLS) * 6, y = 2 + Math.floor(i / COLS) * 5;
    if (k) put(g, BUN[k], x, y);
    else if (i % 3 === 0) P(x + 1 + (i % 2), y + 2, "m");
  });
  if (shapes) { put(g, SHEEP, 8, 19); put(g, CHICKEN, 30, 19); }
  return out(g);
}
const count = (n, kind) => Array.from({ length: COLS * ROWS }, (_, i) => (i < n ? kind : null));
// n rows of one kind over `under`'s (the rows done so far)
const byRows = (rows, kind, under) => Array.from({ length: COLS * ROWS }, (_, i) => (i < rows * COLS ? kind : under));
// what is left: the places of the buns taken first are the front ones
const left = (n) => { const gone = [39, 32, 38, 33, 37, 34, 36, 35]; const c = count(40, "H"); if (n >= 32) { for (let k = 0; k < 40 - n; k++) c[gone[k]] = null; return c; } return Array.from({ length: 40 }, (_, i) => ([3, 12, 17, 22, 9, 27, 5].slice(0, n).includes(i) ? "H" : null)); };

// ---- the table (62 × 39): a tray or the dough bowl on a cloth; the honey jar.
const JAR = [".lll..", "kkkkk.", "eYYYe.", "eYWYe.", "eYYYe.", "eyyye.", ".eee.."];
const BOWL = [
  // 0 dough in the bowl, 1 covered, 2 risen under the cloth
  ["........................", "........................", "......dDDDDDDDDd........", "....DDDDDDdDDDDDDD......", "..qqqqqqqqqqqqqqqqqqqq..", "...cccccccccccccccccc...", "....qqqqqqqqqqqqqqqq....", ".....cccccccccccccc.....", ".......qqqqqqqqqq......."],
  ["........................", "........................", "........................", ".....cccccccccccccc.....", "..ccCcccccccccccccccCc..", "..qcCccccccccccccccCcq..", "....qqqqqqqqqqqqqqqq....", ".....cccccccccccccc.....", ".......qqqqqqqqqq......."],
  [".........cccccc.........", "......cccccccccccc......", "....cccccccCcccccccc....", "...cccCccccccccccCccc...", "..ccCcccccccccccccccCc..", "..qcCccccccccccccccCcq..", "....qqqqqqqqqqqqqqqq....", ".....cccccccccccccc.....", ".......qqqqqqqqqq......."],
];
function table(top) {
  const g = grid(62, 39), [P, H, V] = pen(g);
  H(0, 61, 29, "c"); H(0, 61, 30, "c"); H(0, 61, 31, "q"); H(1, 60, 32, "C");
  for (const x of [3, 4, 56, 57]) V(x, 33, 38, x % 2 ? "T" : "t");
  H(5, 55, 34, "t");
  put(g, JAR, 55, 22);
  // the bowl at the near end, under the cook's hands
  if (top.bowl !== undefined) put(g, BOWL[top.bowl], 0, 20);
  else if (top.cells) put(g, tray(top.cells, top.shapes), 2, 1);
  return out(g);
}
// The table's states, by name: the frame's number is its place in this list.
const STATES = {
  bowl: { bowl: 0 }, covered: { bowl: 1 }, risen: { bowl: 2 },
  clear: {}, // the tray is in the cooker
  dough0: { cells: count(0, "D") },
  ...Object.fromEntries([1, 2, 3, 4, 5].map((r) => [`dough${r}`, { cells: count(r * COLS, "D") }])),
  baked: { cells: count(40, "M") },
  ...Object.fromEntries([1, 2, 3, 4, 5].map((r) => [`honey${r}`, { cells: byRows(r, "H", "M") }])),
  gave1: { cells: left(39) }, gave2: { cells: left(38) },
  shapes: { cells: count(24, "H"), shapes: true },
  few7: { cells: left(7) }, few5: { cells: left(5) }, few4: { cells: left(4) }, few3: { cells: left(3) }, few2: { cells: left(2) }, few1: { cells: left(1) },
};
const STATE_NAMES = Object.keys(STATES);
const TABLE = STATE_NAMES.map((k) => table(STATES[k]));
const frameOf = (name) => STATE_NAMES.indexOf(name);

// ---- the cooker (20 × 22): electric, its window dark or warm.
function cooker(on) {
  const g = grid(20, 22), [P, H, V] = pen(g);
  H(3, 8, 0, "r"); H(11, 16, 0, "r"); H(0, 19, 1, "R"); H(0, 19, 2, "r");
  for (let y = 3; y <= 19; y++) { H(0, 18, y, "J"); P(19, y, "K"); }
  for (const x of [3, 7, 12, 16]) P(x, 4, "k");
  H(1, 18, 6, "K"); H(3, 16, 8, "r");
  for (let y = 10; y <= 17; y++) H(3, 16, y, on ? "Y" : "k");
  if (on) { H(4, 15, 11, "y"); H(4, 15, 14, "M"); H(4, 15, 15, "m"); }
  else { P(5, 11, "E"); P(6, 11, "E"); P(5, 12, "E"); }
  H(1, 18, 19, "K"); H(2, 4, 20, "k"); H(15, 17, 20, "k"); H(2, 4, 21, "k"); H(15, 17, 21, "k");
  return out(g);
}
const COOKER = [cooker(false), cooker(true)];

// ---- the shelf (26 × 34). Bits: 1 the plates, 2 the vase, 4 the pot.
const PLATES = ["..JJJJ...JJJJ..", ".JqqqqJ.JqqqqJ.", "JqJJJJqJqJJJJqJ", "JqJWWJqJqJWWJqJ", "JqJJJJqJqJJJJqJ", ".JqqqqJ.JqqqqJ.", "..JJJJ...JJJJ.."];
const VASE = ["..Q.Z.", ".QQZZZ", "..Q.Q.", "..qqq.", "...q..", "..qqq.", ".qqJqq", ".qqJqq", "..qqq."];
const POT = [".....kk.....", "...zzzzzz...", ".zzzzzzzzzz.", "kZZZZZZZZZZk", "kZWZZZZZZZZk", ".ZWZZZZZZZZ.", ".zZZZZZZZZz.", "..zzzzzzzz.."];
function shelf(mask) {
  const g = grid(26, 34), [P, H, V] = pen(g);
  V(0, 0, 33, "T"); V(1, 1, 33, "t"); V(24, 1, 33, "t"); V(25, 0, 33, "T");
  H(0, 25, 10, "T"); H(2, 23, 11, "t"); H(0, 25, 22, "T"); H(2, 23, 23, "t"); H(0, 25, 31, "T"); H(2, 23, 32, "t");
  for (const y of [28, 29, 30]) { H(4, 12, y, y === 28 ? "Q" : "j"); H(14, 21, y, y === 28 ? "Z" : "z"); }
  if (mask & 1) put(g, PLATES, 5, 3);
  if (mask & 2) put(g, VASE, 4, 13);
  if (mask & 4) put(g, POT, 12, 14);
  return out(g);
}
const SHELF = [0, 1, 2, 3, 4, 5, 6, 7].map(shelf);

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
// stone step. 0 shut, 1 open (the leaf swung in), 2 open and held in the wind.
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
// 3 and 4: 1 and 2 with the leaf on the other side (callers from the left).
const DOOR = [door(0), door(1), door(2), mirror(door(1)), mirror(door(2))];

// ---- the people. Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 reach (one
// arm out), 8 both hands out (holding), 9 kneading, 10 a hand to the mouth,
// 11–12 walking with something held, 13 holding the door behind.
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
  else if (f === 9) { V(6, 10, 12, "U"); H(7, 9, 13, "U"); H(10, 11, 14, "s"); P(12, 15, "s"); }
  else if (f === 10) { V(7, 11, 13, "U"); H(8, 10, 12, "U"); V(11, 8, 11, "U"); P(11, 7, "s"); P(10, 7, "s"); }
  else if (f === 13) { H(1, 5, 11, "U"); P(0, 11, "s"); P(0, 10, "s"); V(6, 10, 14, "U"); P(6, 15, "s"); }
  else if (f === 4 || f === 5) { H(1, 4, 10, "U"); P(0, 9, "s"); H(8, 11, 10, "U"); P(12, 9, "s"); }
  else { V(6, 10, 14, "U"); P(6, 15, "s"); P(7, 15, "s"); }
  return out(g);
}
const sheet = (fn, o, n) => Array.from({ length: n }, (_, f) => fn(o, f));
const PEOPLE = {
  wife: { apron: true, pal: { H: "#4a2c1a", T: "#c8486a", U: "#9d3352", A: "#f2eee2", K: "#3f4f78", B: "#33221a" } },
  husband: { man: true, pal: { H: "#2e2118", T: "#4c8a5a", U: "#356343", K: "#37476a", B: "#33221a" } },
  kuma: { pal: { H: "#9a4a22", T: "#7b56a0", U: "#5b3d7c", K: "#4a4046", B: "#33221a" } },
  kum: { man: true, tache: true, pal: { H: "#8f8a84", T: "#8a5a36", U: "#664023", K: "#3b3f4a", B: "#33221a" } },
};
// A child (11 × 15), facing right: the same frames' numbers, and 14: the face
// turned up to the sun, the bun at the mouth.
function child(o, f) {
  const g = grid(11, 15), [P, H, V] = pen(g), she = !!o.girl, up = f === 14 ? -1 : 0;
  H(3, 7, 0, "H"); H(2, 8, 1, "H"); H(2, 8, 2, "H"); V(2, 3, 4, "H");
  if (she) { V(1, 2, 6, "H"); P(0, 5, "H"); P(2, 5, "H"); P(2, 1, "Z"); P(1, 2, "Z"); }
  for (let y = 3; y <= 5; y++) H(3, 8, y + up, "s");
  H(4, 7, 6, "s"); P(7, 3 + up, "k"); P(7, 5 + up, "Z");
  if (up) { H(3, 4, 5, "H"); }
  if (she) { H(3, 7, 7, "T"); H(3, 7, 8, "T"); H(3, 7, 9, "T"); H(2, 8, 10, "T"); H(2, 8, 11, "T"); }
  else { for (let y = 7; y <= 10; y++) H(3, 7, y, "T"); H(3, 7, 11, "K"); }
  const step = f === 0 || f === 11 ? 1 : f === 2 || f === 12 ? 2 : f === 4 ? 3 : f === 5 ? 3 : 0;
  const a = step === 1 ? 2 : step === 2 ? 4 : step === 3 ? 1 : 3, b = step === 1 ? 7 : step === 2 ? 5 : step === 3 ? 8 : 6;
  const leg = she ? "s" : "K";
  V(a, 12, 13, leg); V(b, 12, 13, leg); H(a, a + 1, 14, "B"); H(b, b + 1, 14, "B");
  if (f === 7) { H(5, 8, 8, "U"); H(9, 10, 8, "s"); }
  else if (f === 8 || f === 11 || f === 12) { V(5, 8, 9, "U"); H(6, 8, 9, "U"); P(9, 9, "s"); }
  else if (f === 10 || f === 14) { V(5, 8, 9, "U"); H(6, 8, 9, "U"); V(9, 7, 8, "U"); P(9, 6 + up, "s"); }
  else if (f === 4 || f === 5 || f === 13) { H(1, 3, 7, "U"); P(0, 6, "s"); H(7, 9, 7, "U"); P(10, 6, "s"); }
  else { V(5, 8, 10, "U"); P(5, 11, "s"); }
  return out(g);
}
const KIDS = {
  boy: { pal: { H: "#6b4320", T: "#e6a82a", U: "#b07a14", K: "#2f5f98", B: "#3a2a1c" } },
  girl: { girl: true, pal: { H: "#8a4a1c", T: "#3f9a86", U: "#2b7363", K: "#3f4f78", B: "#3a2a1c" } },
};
const GROWN = Object.fromEntries(Object.entries(PEOPLE).map(([k, o]) => [k, sheet(grown, o, 14)]));
const CHILD = Object.fromEntries(Object.entries(KIDS).map(([k, o]) => [k, sheet(child, o, 15)]));
// Each person's own colours over the show's palette.
const inOwn = (frames, o) => ({ frames, pal: { ...ML_PAL, ...o.pal } });

// ---- things in the hand, all on one 12 × 11 grid, centred at the foot.
const HELD_ITEMS = {
  bun: [".YYYY.", "YWWPYY", "YYPYYY", "yYYYYy", ".yyyy."],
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
  const rows = HELD_ITEMS[k], g = grid(12, 11);
  put(g, rows, Math.floor((12 - rows[0].length) / 2), 11 - rows.length);
  return out(g);
});
const SPARK = [["...", ".W.", "..."], [".W.", "WWW", ".W."]];

const ML = (frames, o = {}) => ({ frames, pal: ML_PAL, ...o });
const ART = {
  table: ML(TABLE), cooker: ML(COOKER), shelf: ML(SHELF), lamp: ML(LAMP), door: ML(DOOR),
  doorSnow: ML(snowTop(DOOR, { maxRow: 6, thick: 2 }), { ring: false }),
  ...Object.fromEntries(Object.entries(GROWN).map(([k, f]) => [k, inOwn(f, PEOPLE[k])])),
  ...Object.fromEntries(Object.entries(CHILD).map(([k, f]) => [k, inOwn(f, KIDS[k])])),
  kumaSnow: ML(snowTop(GROWN.kuma, { rel: true }), { ring: false }), kumSnow: ML(snowTop(GROWN.kum, { rel: true }), { ring: false }),
  boySnow: ML(snowTop(CHILD.boy, { rel: true }), { ring: false }), girlSnow: ML(snowTop(CHILD.girl, { rel: true }), { ring: false }),
  held: ML(HELD), spark: ML(SPARK, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// → { scene, table (its state as the sequence starts), side (what stands at
// the left of the table: "cooker" | "shelf"), oven (lit), shelf (the mask of
// presents on it), lamp (lit), door (a doorway stands) }.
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
  knead: { table: "bowl", side: "cooker", oven: false, shelf: 0, door: false },
  rounds: { table: "risen", side: "cooker", oven: true, shelf: 0, door: false },
  honey: { table: "baked", side: "cooker", oven: false, shelf: 0, door: true },
  gifts: { table: "shapes", side: "shelf", oven: false, shelf: 1, door: true },
  shelf: { table: "few7", side: "shelf", oven: false, shelf: 1, door: false },
  rest: { table: "few3", side: "shelf", oven: false, shelf: 7, door: false },
};
function plan(ctx) {
  const scene = sceneOf(ctx);
  return { scene, ...START[scene], lamp: scene === "knead" || scene === "rounds" || lampsLit(ctx) };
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
const sunny = (ctx) => (ctx.family === "clear" || ctx.family === "partly") && !holds(ctx) && (ctx.phase === "morning" || ctx.phase === "afternoon");

// ---- where things are. The household's card (a wide upper one) holds the
// table; the doorway stands on it too when it is wide enough, else on the next.
const HOME_W = 350, TALL = 96; // px: a card for both on it; the room the lamp needs above its card
function places(run) {
  const W = run.ml;
  if (W.home && DECOR.forDecor(run.owner).some((c) => c.el === W.home)) return W;
  const up = upperCards(DECOR.forDecor(run.owner), 100, 0.85).sort((a, b) => (b.room >= TALL) - (a.room >= TALL));
  const wide = blankFirst(up.filter((c) => c.width >= 250 && !(c.room < TALL)).sort((a, b) => Math.round((a.top - b.top) / 8) || b.width - a.width), { w: 250, up: 90 });
  const home = wide[0] || blankFirst(up.slice().sort((a, b) => (b.room >= TALL) - (a.room >= TALL) || b.width - a.width), { w: 200, up: 90 })[0];
  const other = home && up.find((c) => c.el !== home.el);
  W.home = home ? home.el : null;
  W.doorEl = !home ? null : home.width >= HOME_W || !other ? home.el : other.el;
  return W;
}
// Positions inside the household's box (css px).
function layout() {
  const S = sprites();
  const cooker = 0, table = S.cooker.w + 30, lampX = table + S.table.w + 4;
  return { cooker, shelf: 0, table, lamp: lampX, w: lampX + S.lamp.w, h: S.lamp.h };
}
function drawHome(box) {
  const S = sprites(), P = layout(), D = box.data, y = (sp) => box.h - sp.h;
  const sideSp = D.side === "shelf" ? S.shelf : S.cooker;
  box.el.innerHTML = (D.lamp ? steadyGlowHtml(64, P.lamp + S.lamp.w / 2, box.h - S.lamp.h + 14, { opacity: 0.85, attrs: "data-lamp-glow" }) : "")
    + frameHtml(sideSp, D.side === "shelf" ? D.mask : D.oven ? 1 : 0, 0, y(sideSp), { attrs: `data-side="${D.side}" data-mask="${D.mask}" data-oven="${D.oven ? 1 : 0}"` })
    + frameHtml(S.table, frameOf(D.table), P.table, y(S.table), { attrs: `data-table="${D.table}"` })
    + frameHtml(S.lamp, D.lamp ? 1 : 0, P.lamp, y(S.lamp), { attrs: `data-lamp="${D.lamp ? 1 : 0}"` });
}
const dataOf = (p) => ({ table: p.table, side: p.side, oven: p.oven, mask: p.shelf, lamp: p.lamp });
function homeOn(run, p) {
  const W = places(run);
  if (propLive(W.table, true)) { Object.assign(W.table.data, dataOf(p)); DECOR.redraw(W.table); return W.table; }
  if (!W.home) return null;
  const P = layout();
  return (W.table = run.decorate({
    id: "home", zone: "top-right", inset: 6, w: P.w, h: P.h, sink: 2, data: dataOf(p), pick: onCardEl(W.home), draw: drawHome,
    grow: (box) => settleIn(run, box, { ms: 500 }),
  }));
}
function setHome(run, data) {
  const d = propLive(run.ml.table, true);
  if (!d || Object.keys(data).every((k) => d.data[k] === data[k])) return;
  Object.assign(d.data, data);
  DECOR.redraw(d);
}
function doorOn(run) {
  const W = places(run);
  if (propLive(W.door, true)) { setDoor(run, 0); return W.door; }
  if (!W.doorEl) return null;
  const sp = sprites().door, same = W.doorEl === W.home;
  // its middle 8 px and half its width left of the kitchen's left end
  const card = DECOR.forDecor(run.owner).find((c) => c.el === W.doorEl), at = same && card ? (card.width - 6 - layout().w - 8 - sp.w / 2) / card.width : 0.5;
  return (W.door = run.decorate({
    // on the household's card it stands just left of the kitchen and moves with it
    id: "door", zone: "centre-top", at, inset: 2, ...(same ? { follow: propLive(W.table, true) || undefined } : {}),
    w: sp.w, h: sp.h, sink: 2, data: { f: 0 }, pick: onCardEl(W.doorEl),
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, box.data.f, 0, box.h - sp.h, { attrs: `data-door="${box.data.f}"` })
        + ((box.ctx || {}).family === "snow" ? frameHtml(sprites().doorSnow, 0, 0, box.h - sp.h, { attrs: "data-snow" }) : "");
    },
    grow: (box) => settleIn(run, box, { ms: 500 }),
  }));
}
const setDoor = (run, f) => setDecor(run.ml.door, "f", f);
const tidy = (run, p) => {
  if (!p.door && run.ml.door) { if (propLive(run.ml.door, true)) DECOR.retire(run.ml.door); run.ml.door = null; }
};
// Where a decoration's box is (viewport px), or null.
function spot(d) {
  const b = propLive(d, true) && firstBox(d);
  return b ? { el: b.card.el, x: b.x + b.w / 2, l: b.x, r: b.x + b.w, y: b.y, b } : null;
}
// The card of element el a figure of `room` px fits on: one leg across it, or null.
function legOn(run, el, room) {
  const c = el && DECOR.forPass(run.owner).find((k) => k.el === el && k.room >= room);
  return c ? cardLeg(c, 1, 14) : null;
}
// The spots by the table: the cook's (left of it) and the partner's (right).
function stand(h, L) {
  const P = layout();
  return { wife: onLeg(L, h.l + P.table - 16), man: onLeg(L, h.l + P.table + sprites().table.w - 2), shelf: onLeg(L, h.l + sprites().shelf.w + 2) };
}

// ---- the people
const WIDE = { umbrella: [8, -18], mouth: [6, 12], glow: 70 }, SMALL = { umbrella: [1, -18], mouth: [5, 10], glow: 50 };
const indoor = (run, el, look) => LOOKS.dress(run, el, look, {});
const outdoor = (run, el, look, who) => LOOKS.dress(run, el, look, { ...(CHILD[who] ? SMALL : WIDE), strips: { snow: sprites()[`${who}Snow`] } });
// A thing in the hand (a grown-up's, or a child's).
const hold = (el, name, kid = false) => wearFrame(el, sprites().held, kid ? 9 : 16, kid ? 3 : 6, "held", HELD_NAMES.indexOf(name));
const WIFE = { name: "wife" }, GUEST = { name: "guest" }, KID = { name: "child" }, MAN = { name: "husband" };
function actor(C, run, who, tag, look, out = false) {
  return C.actor(sprites()[who], tag.name, { dress: (el) => (out ? outdoor(run, el, look, who) : indoor(run, el, look)) });
}
// Someone at home: fades in where they stand.
async function comeIn(C, a, x, y, d, frame = 6) {
  a.el.style.opacity = "0";
  C.place(a, x, y, d);
  C.pose(a, frame, d);
  if (!(await C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], 600))) return false;
  a.el.style.opacity = "1";
  return true;
}
async function fadeAway(C, a) {
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 600);
}
const flour = (run, x, y) => puff(run, x, y, { n: 3, spread: 9, colour: "#f4efe2", dy: -6 });
const crumbs = (run, x, y) => puff(run, x, y, { n: 3, spread: 7, colour: "#e3a857", dy: 7 });
// A slow glint off the honey.
function glint(run, x, y, delay = 0) {
  const sp = sprites().spark, el = frameEl(sp, 1, Math.round(x - sp.w / 2), Math.round(y - sp.h / 2));
  el.style.opacity = "0";
  el.dataset.sfGlint = "";
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 0.95, offset: 0.5 }, { opacity: 0 }], { duration: 1400, delay, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}

// A scene at the table: the cook (and, for two, her husband) faded in beside
// it; with no card to walk on they cross the bottom of the screen.
async function atHome(run, ctx, p, who, beat) {
  const d = homeOn(run, p);
  if (!(await run.settle(1400))) return;
  const h = spot(d), look = LOOKS.of(ctx, { indoor: true }), L = h && legOn(run, h.el, sprites().wife.h + 4);
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 46, stand: 6 }, async (C) => {
    const A = who.map(([name, tag]) => actor(C, run, name, tag, look));
    if (!L) {
      await Promise.all(A.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, i ? -1 : 1, 9000))));
      return;
    }
    const at = stand(h, L);
    await beat(C, A, at, L, h);
  });
  await run.sleep(1200);
}
// Where the table's middle and top are, for flour, glints and crumbs.
const over = (h, k = 0.5, up = 26) => [h.l + layout().table + sprites().table.w * k, h.b.y + h.b.h - up];

// The night: the lamp on, the dough kneaded and covered to rise.
async function knead(run, ctx, p) {
  await atHome(run, ctx, p, [["wife", WIFE]], async (C, [w], at, L, h) => {
    await $(comeIn(C, w, at.wife, L.y, 1));
    for (let k = 0; k < 5; k++) {
      C.pose(w, 9, 1);
      bob(run, w, [0, 2, 0], 500);
      flour(run, ...over(h, 0.18, 34));
      await $(C.wait(550));
      C.pose(w, 8, 1);
      await $(C.wait(350));
    }
    const cl = hold(w.el, "cloth");
    await $(C.wait(700));
    cl.remove();
    setHome(run, { table: "covered" });
    C.pose(w, 6, 1);
    await $(C.wait(2200));
    setHome(run, { table: "risen" });
    nod(run, w, 700);
    await $(C.wait(2400));
    await $(fadeAway(C, w));
  });
}
// Dawn: the risen dough, forty rounds cut with a glass, eight at a time,
// pricked, then into the oven.
async function rounds(run, ctx, p) {
  await atHome(run, ctx, p, [["wife", WIFE]], async (C, [w], at, L, h) => {
    await $(comeIn(C, w, at.wife, L.y, 1));
    await $(C.wait(1000));
    C.pose(w, 7, 1);
    await $(C.wait(600));
    setHome(run, { table: "dough0" });
    await $(C.wait(500));
    const gl = hold(w.el, "glass");
    for (let r = 1; r <= ROWS; r++) {
      C.pose(w, 9, 1);
      await $(C.wait(420));
      setHome(run, { table: `dough${r}` });
      flour(run, ...over(h, 0.2 + 0.13 * r, 80 - 10 * r));
      C.pose(w, 8, 1);
      await $(C.wait(620));
    }
    gl.remove();
    C.pose(w, 6, 1);
    await $(C.wait(4500));
    C.pose(w, 8, 1);
    await $(C.wait(500));
    setHome(run, { table: "clear" });
    await $(C.walk(w, L, onLeg(L, h.l + sprites().cooker.w + 2)));
    C.pose(w, 8, -1);
    await $(C.wait(700));
    nod(run, w, 700);
    await $(C.wait(1200));
    await $(C.walk(w, L, at.wife));
    C.pose(w, 6, 1);
    await $(C.wait(800));
    await $(fadeAway(C, w));
  });
}

// ---- the door
// The step's beat for the weather, on one caller.
async function shakeOff(run, C, a, how) {
  const at = actorAt(a.el);
  if (how === "shake") {
    a.el.querySelectorAll('[data-look="umbrella"]').forEach((e) => run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
    bob(run, a, [0, 3, -3, 3, -3, 0], 700, "X");
    if (at) puff(run, at.x, at.y - 22, { n: 7, spread: 18, colour: "#9ac4e8", dy: 14 });
  } else if (how === "brush") {
    C.pose(a, 7);
    a.el.querySelectorAll('[data-look="snow"]').forEach((e) => run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }));
    if (at) puff(run, at.x, at.y - 22, { n: 7, spread: 16, colour: "#f4f8ff", dy: 12 });
    bob(run, a, [0, -2, 0, -2, 0], 600);
  } else if (how === "stamp") bob(run, a, [0, -3, 0, -3, 0], 700);
  return how ? C.wait(800) : true;
}
// The doorway on a card a figure can stand on: the leg along that card, the
// spot in the doorway, the side callers come from and where they stand.
function doorStop1(run) {
  const d = spot(run.ml.door), L = d && legOn(run, d.el, sprites().wife.h + 16);
  if (!L) return null;
  // callers come from the side away from the kitchen, when it has the room
  const c = L.c, h = spot(run.ml.table), away = h && h.el === d.el ? (d.x < h.x ? -1 : 1) : 1;
  const room = (s) => (s > 0 ? c.r - d.x : d.x - c.l), side = room(away) >= 56 || room(away) >= room(-away) ? away : -away;
  return { L, x: d.x, side, far: side > 0 ? L.x1 : L.x0, d };
}
// The doorway open, its leaf away from the callers; held back in the wind.
const openDoor = (run, D, ctx) => setDoor(run, (holds(ctx) ? 2 : 1) + (D.side > 0 ? 0 : 2));
// The wife steps into the doorway: the door opens, she is there; in the wind
// she holds it.
async function answer(run, C, w, D, ctx) {
  openDoor(run, D, ctx);
  await $(comeIn(C, w, D.x, D.L.y, D.side));
  if (holds(ctx)) {
    C.pose(w, 13, D.side);
    puff(run, D.x + D.side * 40, D.d.y + 30, { n: 4, spread: 26, colour: "#a9a46a", dx: -D.side * 30, dy: 10 });
  }
  return true;
}
// The morning: forty buns brushed with honey, row by row; then two children at
// the door, each given a bun.
async function honey(run, ctx, p) {
  const d = homeOn(run, p);
  doorOn(run);
  if (!(await run.settle(1400))) return;
  const h = spot(d), look = LOOKS.of(ctx), inside = LOOKS.of(ctx, { indoor: true }), L = h && legOn(run, h.el, sprites().wife.h + 4);
  const D = doorStop1(run);
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 58, stand: 6 }, async (C) => {
    const w = actor(C, run, "wife", WIFE, inside);
    if (!L) {
      const kids = ["boy", "girl"].map((k) => actor(C, run, k, KID, look, true));
      setHome(run, { table: "honey5" });
      hold(w.el, "bun");
      await Promise.all([w, ...kids].map((a, i) => C.wait(i * 800).then((ok) => ok && C.stroll(a, 1, 9000))));
      return;
    }
    const at = stand(h, L);
    await $(comeIn(C, w, at.wife, L.y, 1));
    const br = hold(w.el, "brush");
    for (let r = 1; r <= ROWS; r++) {
      C.pose(w, 9, 1);
      await $(C.wait(300));
      setHome(run, { table: `honey${r}` });
      glint(run, ...over(h, 0.15 + 0.14 * r, 80 - 10 * r));
      C.pose(w, 8, 1);
      await $(C.wait(380));
    }
    br.remove();
    C.pose(w, 6, 1);
    [[0.2, 68], [0.62, 48], [0.42, 28]].forEach(([k, up], i) => glint(run, ...over(h, k, up), i * 350));
    await $(C.wait(1700));
    if (!D) { await $(C.wait(2000)); return; }
    let first = true;
    for (const [i, who] of ["boy", "girl"].entries()) {
      // a bun from the tray
      C.pose(w, 7, 1);
      await $(C.wait(350));
      setHome(run, { table: `gave${i + 1}` });
      let bun = hold(w.el, "bun");
      const kid = actor(C, run, who, KID, look, true);
      const meet = onLeg(D.L, D.x + D.side * 34);
      const coming = safe(async () => {
        await $(C.drop(kid, D.L, D.far, -D.side));
        await $(C.walk(kid, D.L, meet));
        C.pose(kid, 6, -D.side);
        return shakeOff(run, C, kid, arrival(ctx));
      });
      if (D.L.c.el === L.c.el) await $(C.walk(w, D.L, D.x));
      else { await $(fadeAway(C, w)); C.place(w, D.x, D.L.y, D.side); await $(comeIn(C, w, D.x, D.L.y, D.side)); }
      w.el.style.opacity = "1";
      openDoor(run, D, ctx);
      C.pose(w, holds(ctx) && !first ? 13 : 7, D.side);
      if (!(await coming)) throw STOP;
      // from her hand to the child's
      C.pose(w, 7, D.side);
      C.pose(kid, 7, -D.side);
      await $(C.wait(900));
      bun.remove();
      bun = hold(kid.el, "bun", true);
      if (holds(ctx)) { C.pose(w, 13, D.side); puff(run, D.x + D.side * 50, D.d.y + 24, { n: 4, spread: 24, colour: "#a9a46a", dx: -D.side * 36, dy: 12 }); }
      else C.pose(w, 6, D.side);
      C.pose(kid, 8, -D.side);
      await $(C.wait(1100));
      // the child eats it: in fair weather with its face in the sun
      const sun = sunny(ctx);
      C.pose(kid, sun ? 14 : 10, sun ? D.side : -D.side);
      bun.remove();
      bun = wearFrame(kid.el, sprites().held, sun ? 8 : 8, sun ? -6 : -4, "held", HELD_NAMES.indexOf("bun"));
      const k = actorAt(kid.el);
      if (sun && k) [0, 500].forEach((t) => glint(run, k.x + D.side * 14, k.y - 40 - t / 40, t));
      await $(C.wait(1100));
      if (k) crumbs(run, k.x, k.y - 16);
      await $(C.wait(500));
      bun.remove();
      C.pose(kid, 13, D.side);
      bob(run, kid, [0, -6, 0, -4, 0], 700);
      await $(C.wait(800));
      const gone = safe(async () => { await $(C.walk(kid, D.L, D.far)); return C.exit(kid, D.side); });
      if (i === 0) {
        if (D.L.c.el === L.c.el) await $(C.walk(w, L, at.wife));
        else { await $(fadeAway(C, w)); C.place(w, at.wife, L.y, 1); await $(comeIn(C, w, at.wife, L.y, 1)); }
        w.el.style.opacity = "1";
        C.pose(w, 6, 1);
        first = false;
      } else {
        await $(C.wait(1200));
        await $(fadeAway(C, w));
      }
      await gone;
    }
  });
  if (!run.dead) setDoor(run, 0);
  await run.sleep(900);
}
// The afternoon: the godmother and godfather with wrapped presents at the
// door; the husband takes each in and unwraps it onto the shelf.
async function gifts(run, ctx, p) {
  const d = homeOn(run, p);
  doorOn(run);
  if (!(await run.settle(1400))) return;
  const h = spot(d), look = LOOKS.of(ctx), inside = LOOKS.of(ctx, { indoor: true }), L = h && legOn(run, h.el, sprites().wife.h + 4);
  const D = doorStop1(run);
  await castPass(run, { side: 1, legs: D ? [D.L] : null, speed: 56, stand: 6 }, async (C) => {
    const w = actor(C, run, "wife", WIFE, inside);
    const guests = [["kuma", "redGift"], ["kum", "tealGift"]].map(([who, gift]) => ({ who, gift, a: actor(C, run, who, GUEST, look, true) }));
    if (!D) {
      guests.forEach((g) => hold(g.a.el, g.gift));
      await Promise.all([w, ...guests.map((g) => g.a)].map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, -1, 9000))));
      return;
    }
    const man = actor(C, run, "husband", MAN, inside);
    man.el.style.opacity = "0";
    const shelfX = h && L ? stand(h, L).shelf : D.x;
    const sameCard = L && D.L.c.el === L.c.el;
    for (const [i, g] of guests.entries()) g.held = hold(g.a.el, g.gift);
    const walkIn = guests.map((g, i) => safe(async () => {
      await $(C.wait(i * 900));
      await $(C.drop(g.a, D.L, D.far, -D.side));
      await $(C.walk(g.a, D.L, onLeg(D.L, D.x + D.side * (34 + i * 30))));
      C.pose(g.a, 8, -D.side);
      return shakeOff(run, C, g.a, arrival(ctx)).then((ok) => ok && (C.pose(g.a, 8, -D.side), true));
    }));
    await $(C.wait(1200));
    await $(answer(run, C, w, D, ctx));
    if (!(await Promise.all(walkIn)).every(Boolean)) throw STOP;
    C.pose(w, holds(ctx) ? 13 : 7, D.side);
    await $(C.wait(900));
    let mask = p.shelf;
    for (const [i, g] of guests.entries()) {
      if (i) { await $(C.walk(g.a, D.L, onLeg(D.L, D.x + D.side * 34))); C.pose(g.a, 8, -D.side); }
      // the present handed over the step
      C.pose(w, 8, D.side);
      await $(C.wait(700));
      g.held.remove();
      let box = hold(w.el, g.gift);
      C.pose(g.a, 6, -D.side);
      nod(run, g.a, 600);
      await $(C.wait(800));
      box.remove();
      if (sameCard) {
        const x0 = D.x - D.side * 30;
        await $(comeIn(C, man, x0, L.y, D.side, 8));
        man.el.style.opacity = "1";
        box = hold(man.el, g.gift);
        man.carry = 11;
        await $(C.walk(man, L, shelfX));
        C.pose(man, 8, -1);
        await $(C.wait(500));
        box.remove();
        const out = i ? "pot" : "vase";
        box = hold(man.el, out);
        flour(run, h.l + 26, h.b.y + h.b.h - 40);
        await $(C.wait(1000));
        box.remove();
        mask |= i ? 4 : 2;
        setHome(run, { mask });
        C.pose(man, 6, -1);
        nod(run, man, 700);
        await $(C.wait(700));
        man.carry = null;
        await $(fadeAway(C, man));
      } else {
        mask |= i ? 4 : 2;
        setHome(run, { mask });
      }
      // in through the door
      await $(throughDoor(C, g.a, D.x, false, { L: D.L, stand: 6, ms: 500 }));
    }
    await $(C.wait(600));
    C.pose(w, 6, D.side);
    await $(C.wait(900));
    await $(fadeAway(C, w));
  });
  if (!run.dead) setDoor(run, 0);
  await run.sleep(900);
}
// Dusk: the couple set the presents on the shelf beside the nearly empty tray.
async function shelfScene(run, ctx, p) {
  await atHome(run, ctx, p, [["wife", WIFE], ["husband", MAN]], async (C, [w, m], at, L, h) => {
    const near = onLeg(L, at.shelf);
    await $(comeIn(C, m, at.man, L.y, -1, 8));
    let vase = hold(m.el, "vase");
    await $(comeIn(C, w, at.wife, L.y, 1, 8));
    let pot = hold(w.el, "pot");
    await $(C.wait(1100));
    await $(C.walk(w, L, near));
    C.pose(w, 8, -1);
    await $(C.wait(700));
    pot.remove();
    setHome(run, { mask: p.shelf | 4 });
    await $(C.wait(500));
    await $(C.walk(w, L, onLeg(L, at.wife + 4)));
    C.pose(w, 6, 1);
    m.carry = 11;
    await $(C.walk(m, L, near));
    C.pose(m, 8, -1);
    await $(C.wait(700));
    vase.remove();
    m.carry = null;
    setHome(run, { mask: p.shelf | 6 });
    await $(C.wait(700));
    await $(C.walk(m, L, onLeg(L, near + 26)));
    C.pose(m, 6, -1);
    C.pose(w, 6, -1);
    await $(C.wait(600));
    nod(run, m, 600);
    nod(run, w, 800);
    await $(C.wait(2600));
    await Promise.all([fadeAway(C, w), fadeAway(C, m)]);
  });
}
// The evening: the tray nearly empty, the presents on the shelf, a bun each.
async function rest(run, ctx, p) {
  await atHome(run, ctx, p, [["wife", WIFE], ["husband", MAN]], async (C, [w, m], at, L, h) => {
    await $(comeIn(C, w, at.wife, L.y, 1));
    await $(comeIn(C, m, at.man, L.y, -1));
    await $(C.wait(900));
    C.pose(w, 7, 1);
    await $(C.wait(500));
    setHome(run, { table: "few2" });
    let a = hold(w.el, "bun");
    await $(C.wait(600));
    await $(C.walk(w, L, onLeg(L, at.man - 24)));
    C.pose(w, 7, 1);
    C.pose(m, 7, -1);
    await $(C.wait(1000));
    a.remove();
    a = hold(m.el, "bun");
    C.pose(w, 6, 1);
    await $(C.wait(900));
    C.pose(m, 10, -1);
    a.remove();
    a = wearFrame(m.el, sprites().held, 12, -2, "held", HELD_NAMES.indexOf("bun"));
    await $(C.wait(1200));
    const k = actorAt(m.el);
    if (k) crumbs(run, k.x, k.y - 22);
    a.remove();
    C.pose(m, 6, -1);
    nod(run, m, 700);
    nod(run, w, 900);
    await $(C.wait(3200));
    await Promise.all([fadeAway(C, w), fadeAway(C, m)]);
  });
}
const PLAY = { knead, rounds, honey, gifts, shelf: shelfScene, rest };

// ---- one sequence
async function mladenci(run, ctx) {
  run.ml = run.ml || {};
  const p = plan(ctx);
  tidy(run, p);
  await PLAY[p.scene](run, ctx, p);
}

defineSeason({
  id: "mladenci-rs",
  name: "Mladenci",
  since: "0.3.4",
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
  internals: { ART, ML_PAL, SCENES, STATES, STATE_NAMES, TABLE, BUN, SHEEP, CHICKEN, HELD_NAMES, GROWN, CHILD, SHELF, DOOR, COOKER, LAMP, tray, frameOf, plan, sceneOf, arrival, holds, sunny },
});
