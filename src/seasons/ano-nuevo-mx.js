// ano-nuevo-mx: Año Nuevo, 31 December and 1 January (the house swept out to the street, the grapes counted into bowls, one grape for each of the twelve chimes of midnight, a slow first day)
//
// The family and the room of Navidad: the nacimiento with the figure in its
// manger, the tree, the poinsettias. Indoors: no umbrellas and no weather
// clothes but shawls in the cold; the weather is in the window and the open
// door. The clock is the show's own: no numerals, and its hands never tell
// the real hour.

// ---- art: colours
const AN_PAL = {
  ...PAL, s: "#b57c52", S: "#9a6641", c: "#5a3826", m: "#7a3f34", H: "#3a2a22", G: "#c3beb8",
  A: "#c94f6d", B: "#9e3a54", C: "#3f8f7a", D: "#2f6c5c", E: "#7b5ea7", F: "#5d467f", I: "#4d6a8f", J: "#3a516e",
  M: "#8a6a45", N: "#68502f", P: "#b0503a", Q: "#86392a", R: "#d08a2e", T: "#a2681c",
  j: "#3f4456", q: "#5a3d33", t: "#6b6257",
  n: "#f4f2ea", v: "#9db8dc", a: "#6a4a2a", b: "#7b4e2c", x: "#a7663f", d: "#6f3f27", l: "#c99a63",
  r: "#d63a33", u: "#3f6fd0", e: "#5f8a3c", f: "#ffd23a", g: "#ff8a1e", h: "#a4a4aa", i: "#f08a1f", y: "#f2c443", w: "#d4ac6c", z: "#dfa24c",
  p: "#b8dc50", O: "#4f7a1e", Y: "#d98a66", Z: "#8d8a86", U: "#b9b5ae", L: "#7d6a8c", K: "#6b5a7a",
  1: "#b9ab92", 2: "#e0b84a", 3: "#2f5a34", 4: "#46784a", 5: "#e8609c", 6: "#d9d3c2", 7: "#f0dcc0", 8: "#d6b594", 9: "#e2ac84",
};

// ---- art: one person, facing right (the family of Navidad)
const PW = 32, PTOP = 10, HX = 11;
const BODY = { adult: { h: 23, torso: 8 }, child: { h: 19, torso: 5 }, small: { h: 17, torso: 4 } };
const ARM = {
  down: [[5, 12], [5, 14]], out: [[8, 11], [11, 11]], low: [[7, 12], [9, 14]], chest: [[7, 12], [9, 11]],
  up: [[9, 8], [11, 2], [10, -3]], case: [[6, 12], [7, 14]], caseRest: [[6, 13], [8, 15]], lap: [[7, 12], [10, 11]],
  sweepF: [[7, 12], [9, 12]], upright: [[8, 11], [11, 11]], hug: [[9, 11], [13, 11]], hugLow: [[8, 12], [13, 14]], lift: [[8, 11], [11, 10]], tap: [[9, 12], [14, 12]],
  two: [[8, 11], [10, 9]], pat: [[9, 11], [12, 11]], reach: [[8, 11], [11, 12]], table: [[8, 11], [11, 13]], wash: [[8, 11], [11, 10]], wash2: [[8, 10], [11, 8]],
  dip: [[8, 12], [11, 11]], dipUp: [[9, 11], [10, 8]], count: [[9, 11], [11, 8]],
  // both hands under a pot or a tray; a grape held up before the eyes, then at the mouth; off the bunch
  carry: [[8, 13], [11, 13]], grapeUp: [[8, 11], [10, 7]], grapeMouth: [[8, 11], [7, 8]], pick: [[8, 12], [5, 12]], sill: [[8, 11], [9, 8]],
};
// a bowl at the chest, the hand under it: held out to the side one looks to, or
// before the chest in both hands; by the height of the hand for each size
const HOLD_Y = { bowl: { adult: 14, child: 12, small: 13 }, bowlC: { adult: 15, child: 14, small: 14 } };
const HOLDS = { bowl: (y) => [[7, y - 1], [11, y]], bowlC: (y) => [[8, y - 2], [5, y]] };
const NEAR = {
  take: [[6, 10], [11, 6]], bite: [[4, 11], [6, 8]], takeC: [[-1, 11], [0, 9]], biteC: [[0, 12], [6, 8]], under: [[0, 13], [2, 15]], carry: [[5, 14], [9, 14]],
  pointA: [[7, 9], [10, 4]], pointB: [[7, 9], [12, 4]], bunch: [[1, 12], [2, 11]], back: [[0, 12], [-2, 13]], cover: [[5, 12], [9, 10]], sweep: [[3, 11], [5, 10]],
  hug: [[6, 13], [12, 13]], hugLow: [[5, 13], [12, 15]], lift: [[5, 13], [11, 13]], two: [[0, 11], [-1, 9]], tap: [[6, 10], [10, 10]], wash: [[5, 13], [8, 13]],
  count: [[-1, 11], [-3, 8]], down: [[1, 12], [1, 14]],
};
const REACH = { adult: 1, child: 0.75, small: 0.55 };
const shorten = (path, k) => path.map(([x, y]) => [x, y > 9 ? Math.round(9 + (y - 9) * k) : y]);
const armOf = (f, kind) => (HOLDS[f] ? HOLDS[f](HOLD_Y[f][kind]) : shorten(ARM[f], REACH[kind]));

// ---- the room's block (the other winter shows copy it, whole): the Niño Dios,
// the nacimiento, the poinsettia, the tree
// Rows of letters drawn onto a grid.
const stamp = (g, x, y, rows) => { const [P] = pen(g); rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") P(x + i, y + j, c); })); };
// The figure: a ceramic baby lying in a plain white cloth, no face. A round
// head at the left, apart from the body; folded: the cloth's edge turned
// back. The same drawing in the arms and in the manger. 13 x 6.
const BABY_W = 13, BABY_H = 6;
const BABY = [".dd..nnnnn...", "dd99.nnnnnnn.", "d999vnnvnnnnn", "d999vnnnvnnnn", ".99.vnnnnvnv.", ".....vvvvv..."];
const BABY_FOLDED = [".dd...nnnn...", "dd99.nvnnnnn.", "d999vnnvnnnnn", "d999vnnnvvnnn", ".99.vnnnnnnv.", ".....vvvvv..."];
const babyArt = (folded) => (folded ? BABY_FOLDED : BABY).slice();
// drawn on a person: with a dark line round it, as on a thing by itself
function baby(g, x, y, folded) {
  const rows = babyArt(folded), [P] = pen(g);
  rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) P(x + i + dx, y + j + dy, "k"); }));
  stamp(g, x, y, rows);
}
// The nacimiento on its low table with a cloth to the floor, without the figure: a deep bed of moss, a
// small open shelter with a star, a blue and a brown figure behind the manger,
// the donkey at its one side and the ox at its other, three shepherds with
// their staffs, two sheep on the moss in front. The manger stands in front of
// them all; the figure in it covers columns MANGER_X to MANGER_X + 12 and its
// lowest row is LAID rows above the floor.
const NAT_W = 46, NAT_H = 30, MANGER_X = 18, LAID = 7;
const DONKEY = [".hh......", "..hhj....", "...jhhh..", "..jhhkhh.", ".jhhhhh66", "hhhhh..66", "hhhhh....", "hhhhh....", ".h.hh....", ".j..j...."];
const OX = ["..w..w...", "..wxxw...", ".xxxxxx..", "xkxxxxxx.", "77xxxxxxx", "77.xxxxxx", "...xxxxxx", "...x.x.xx", "...d.d.d."];
const SHEEP = [".nnn.a.", "nnnna77", "nnnn7k7", "6nn6.77", "H..H..."]; // (a pale face, apart from the moss)
// the shepherds: a head with its face, a cloak to the ground, a hand on a plain
// staff; no two of them touch, and nothing stands behind them
const HERDS = [
  [".nnn..", "nnnn.t", "nssk.t", ".sss.t", ".PPPPs", "PPPPPt", "PQPPPt", "PQPPPt", "PQPPPt", "PQPPPt", ".j.j.t"],
  [".HHH.", "HHsss", "Hsskt", ".ssst", ".RRRs", "TRRRt", "TRRRt", "TRRRt", ".j.jt"],
  ["..xxx.", "t.xxxx", "t.kssx", "t.sss.", "sEEEE.", "tEEEEE", "tEEEFE", "tEEEFE", "tEEEFE", "tEEEFE", "t.j.j."],
];
function nativityArt() {
  const g = grid(NAT_W, NAT_H), [P, Hl, V] = pen(g);
  // the shelter: a dark back wall, a pitched roof, two posts, the star over it
  for (let y = 7; y <= 19; y++) { const w = Math.min(12, (y - 5) * 3); Hl(24 - w, 24 + w, y, "H"); }
  for (let k = 0; k <= 4; k++) { Hl(24 - 3 * k - 2, 24 - 3 * k + 1, 6 + k, "b"); Hl(24 + 3 * k - 1, 24 + 3 * k + 2, 6 + k, "b"); }
  Hl(23, 25, 5, "a");
  for (const x of [12, 36]) V(x, 11, 19, "b");
  P(24, 0, "f"); Hl(23, 25, 1, "f"); Hl(21, 27, 2, "f"); Hl(23, 25, 3, "f"); P(22, 4, "f"); P(26, 4, "f"); P(24, 2, "y");
  // the moss and the table
  for (let y = 20; y <= 24; y++) for (let x = 0; x < NAT_W; x++) P(x, y, (x * 3 + y * 5) % 7 < 2 ? "e" : y > 23 ? "3" : "4");
  for (let x = 2; x < NAT_W; x += 5) P(x, 19, "e");
  Hl(0, NAT_W - 1, 25, "l"); Hl(0, NAT_W - 1, 26, "b");
  // (a plain linen cloth hangs from the board down to the floor)
  for (let y = 27; y <= 29; y++) for (let x = 0; x < NAT_W; x++) P(x, y, x % 9 === 5 && y > 27 ? "8" : "7");
  // the blue figure and the brown one, no faces
  stamp(g, 19, 10, [".uuu.", "uusss", "uusss", "uuuuu", "uuuuu", "uuuuu", "uuuuu", "uuuuu", "uuuuu", "uuuuu"]);
  stamp(g, 26, 9, [".ddd.", "sssdd", "sssdd", "dddMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM"]);
  stamp(g, 9, 10, DONKEY); stamp(g, 32, 11, OX);
  // the shepherds, facing the manger, each with a crook
  stamp(g, 0, 9, HERDS[0]); stamp(g, 5, 15, HERDS[1]); stamp(g, 40, 9, HERDS[2]);
  // two sheep
  stamp(g, 10, 20, SHEEP); stamp(g, 33, 20, SHEEP.map((r) => [...r].reverse().join("")));
  // the manger: straw in a low trough on crossed legs
  Hl(20, 28, 20, "y"); Hl(18, 30, 21, "2"); Hl(17, 31, 22, "y"); Hl(17, 31, 23, "b"); Hl(18, 30, 24, "a");
  for (const [x, y] of [[17, 21], [31, 21], [22, 19], [27, 19], [19, 20]]) P(x, y, "y");
  for (const x of [20, 24, 28]) P(x, 21, "y"); for (const x of [19, 23, 27, 30]) P(x, 22, "2");
  return out(g);
}
// a potted poinsettia: dark leaves, a crown of red pointed bracts, yellow middle
function potArt() {
  const g = grid(11, 10), [P, Hl, V] = pen(g);
  Hl(1, 3, 4, "3"); Hl(7, 9, 4, "3"); Hl(0, 2, 5, "3"); Hl(8, 10, 5, "3"); Hl(3, 7, 5, "4");
  P(5, 0, "r"); V(5, 1, 2, "r"); P(1, 1, "r"); Hl(2, 3, 2, "r"); P(9, 1, "r"); Hl(7, 8, 2, "r"); Hl(0, 3, 3, "r"); Hl(7, 10, 3, "r"); Hl(4, 6, 2, "r"); P(3, 4, "r"); P(7, 4, "r"); Hl(4, 6, 4, "r"); P(4, 3, "r"); P(6, 3, "r"); P(5, 3, "f");
  Hl(2, 8, 6, "x"); Hl(2, 8, 7, "x"); Hl(3, 7, 8, "x"); Hl(3, 7, 9, "d");
  return out(g);
}
// the tree: a small pine, glass balls, steady lights, a star; no snow
function treeArt() {
  const g = grid(19, 31), [P, Hl, V] = pen(g);
  for (let y = 4; y <= 27; y++) { const tier = (y - 4) % 8, w = Math.min(9, 1 + Math.floor((y - 4) / 8) * 2 + Math.floor(tier * 0.75)); Hl(9 - w, 9 + w, y, tier > 5 ? "3" : "4"); }
  V(8, 28, 30, "a"); V(9, 28, 30, "b"); V(10, 28, 30, "a");
  P(9, 0, "f"); Hl(8, 10, 1, "f"); Hl(6, 12, 2, "f"); Hl(8, 10, 3, "f"); P(7, 4, "f"); P(11, 4, "f");
  for (const [x, y, c] of [[9, 7, "r"], [7, 11, "f"], [11, 10, "u"], [6, 15, "r"], [13, 14, "y"], [9, 13, "5"], [5, 20, "u"], [11, 18, "r"], [14, 22, "f"], [8, 22, "5"], [3, 25, "y"], [12, 26, "u"], [16, 26, "r"]]) P(x, y, c);
  for (const [i, [x, y]] of [[8, 10], [11, 16], [7, 19], [4, 23], [13, 20], [10, 25]].entries()) { const [a, b] = i % 2 ? ["r", "Q"] : ["f", "2"]; Hl(x, x + 1, y, a); Hl(x, x + 1, y + 1, b); }
  return out(g);
}
// ---- end of the room's block

// the broom: a long handle and a straw head, one length in everybody's hands,
// the same straw on the floor, upright and leaning
const STROKE = [{ hx: 9 }, { hx: 12 }, { hx: 15 }, { hx: 12, up: 3 }];
const BROOM_H = 18;
function straw(g, x, low, lean = 0) {
  const [P, Hl] = pen(g);
  Hl(x - 1, x + 1, low - 5, "a"); Hl(x - 1, x + 1, low - 4, "w"); Hl(x - 2, x + 2, low - 3, "w"); Hl(x - 2, x + 2, low - 2, "w"); Hl(x - 2 + lean, x + 2 + lean, low - 1, "w"); Hl(x - 3 + lean, x + 3 + lean, low, "w");
  for (const k of [-1, 1]) { P(x + k, low - 3, "l"); P(x + k, low - 2, "l"); P(x + k + lean, low - 1, "l"); } for (const k of [-2, 0, 2]) P(x + k + lean, low, "l");
}
function broom(g, x0, y0, footY, o) {
  const X = (x) => x0 + x;
  if (o.upright) {
    const x = X(o.x != null ? o.x : 12);
    line(g, x, footY - BROOM_H + 1, x, footY - 6, "b");
    return straw(g, x, footY);
  }
  const { hx, up = 0 } = STROKE[o.stroke], low = footY - up;
  line(g, X(3), y0 + 8, X(hx), low - 5, "b");
  straw(g, X(hx), low, 1);
}
function head(g, o, x0, y0, look) {
  const [P, Hl] = pen(g), X = (x) => x0 + x, Y = (y) => y0 + y, h = look.grey ? "G" : "H";
  const row = (a, b, y, c) => Hl(X(a), X(b), Y(y), c);
  const locks = () => {
    if (look.hair === "bun") { P(X(-1), Y(4), h); P(X(-1), Y(5), h); P(X(-2), Y(5), h); P(X(-1), Y(6), h); }
    if (look.hair === "braid") { for (let y = 5; y <= 10; y++) P(X(-1), Y(y), h); P(X(-1), Y(11), "r"); P(X(-2), Y(10), h); P(X(-2), Y(1), "r"); P(X(-1), Y(1), "r"); P(X(-1), Y(2), "r"); P(X(-2), Y(2), "r"); }
    if (look.hair === "long") for (let y = 3; y <= 9; y++) { P(X(-1), Y(y), h); if (y > 6) P(X(0), Y(y), h); }
  };
  // from behind: hair, two ears, the neck
  if (o.back) { row(1, 6, 0, h); for (let y = 1; y <= 5; y++) row(0, 7, y, h); row(1, 6, 6, h); row(2, 5, 7, "s"); P(X(-1), Y(4), "s"); P(X(8), Y(4), "s"); return locks(); }
  row(1, 6, 0, h); row(0, 7, 1, h); row(0, 7, 2, h);
  if (o.front) {
    // halfway round a turn: the face straight on
    row(2, 5, 2, "s"); for (let y = 3; y <= 5; y++) { row(0, 7, y, "s"); if (y < 5) { P(X(0), Y(y), h); P(X(7), Y(y), h); } }
    row(0, 7, 6, "s"); row(1, 6, 7, "s"); P(X(2), Y(4), "k"); P(X(5), Y(4), "k");
    if (look.moustache) { row(2, 5, 6, "H"); row(3, 4, 7, "m"); } else row(3, 4, 6, "m");
    return locks();
  }
  row(2, 7, 2, "s"); P(X(2), Y(2), h);
  for (let y = 3; y <= 5; y++) { row(0, 7, y, "s"); row(0, y < 5 ? 1 : 0, y, h); }
  row(0, 6, 6, "s"); P(X(0), Y(6), "S"); row(1, 5, 7, "s");
  if (o.eyes === "shut" || o.eyes === "smile") { Hl(X(2), X(3), Y(4), "c"); Hl(X(5), X(6), Y(4), "c"); }
  else if (o.eyes === "wide") { for (const x of [3, 6]) { P(X(x), Y(3), "k"); P(X(x), Y(4), "k"); P(X(x - 1), Y(3), "n"); P(X(x - 1), Y(4), "n"); } }
  else { const y = o.eyes === "up" ? 3 : 4; P(X(3), Y(y), "k"); P(X(6), Y(y), "k"); }
  // cheeks full of grapes: two round warm cheeks beside the mouth, the jaw wider
  // under them; at most one pixel out of the face, low, never at the nose
  if (o.cheeks) {
    row(1, 6, 7, "s"); P(X(7), Y(6), "s");
    for (const x of [1, 7]) { P(X(x), Y(5), "Y"); P(X(x), Y(6), "Y"); }
    if (o.cheeks > 1) { row(0, 7, 7, "s"); P(X(8), Y(6), "s"); P(X(8), Y(5), "s"); P(X(2), Y(5), "Y"); P(X(2), Y(6), "Y"); P(X(0), Y(6), "s"); }
  }
  if (o.mouth === "open") { P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); P(X(4), Y(7), "m"); P(X(5), Y(7), "m"); }
  else if (o.mouth === "smile") { P(X(3), Y(6), "m"); P(X(4), Y(7), "m"); P(X(5), Y(7), "m"); P(X(6), Y(6), "m"); }
  else if (o.mouth === "chew") P(X(5), Y(6), "m");
  else { P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); }
  // (a moustache under the nose, a row of skin between it and the eyes)
  if (look.moustache) { row(1, 5, 7, "s"); row(3, o.cheeks ? 5 : 6, 5, "s"); row(3, 6, 6, "H"); if (o.mouth) row(o.mouth === "chew" ? 5 : 4, 5, 7, "m"); }
  locks();
}
function arm(g, x0, y0, from, path, sleeve, short, hand = "s", thick = 0) {
  const [P] = pen(g), pts = [from, ...path], last = pts[pts.length - 1];
  for (let k = 1; k < pts.length; k++) {
    const c = short && k > 1 ? "s" : sleeve;
    line(g, x0 + pts[k - 1][0], y0 + pts[k - 1][1], x0 + pts[k][0], y0 + pts[k][1], c);
    line(g, x0 + pts[k - 1][0], y0 + pts[k - 1][1] + 1, x0 + pts[k][0], y0 + pts[k][1] + 1, c);
    if (thick) line(g, x0 + pts[k - 1][0] + 1, y0 + pts[k - 1][1], x0 + pts[k][0] + 1, y0 + pts[k][1], c);
  }
  for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x0 + last[0] + dx, y0 + last[1] + dy, hand);
  return [x0 + last[0], y0 + last[1]];
}
// a grape in a hand: four pixels above its top
const grapeAt = (g, [x, y]) => { const [P, Hl] = pen(g); Hl(x, x + 1, y - 2, "p"); Hl(x, x + 1, y - 1, "p"); P(x + 1, y - 1, "O"); };
// a bunch of grapes hanging from a hand, smaller as it is picked (3 to 1)
const bunchAt = (g, [x, y], n) => { const [P] = pen(g); P(x, y + 1, "a"); for (const [i, r] of ["pOp", "OpO", "pOp", ".p."].slice(0, n + 1).entries()) [...r].forEach((c, k) => { if (c !== ".") P(x - 1 + k, y + 2 + i, c); }); };
// the small one lying asleep on his side, his head on a lap at the left, his
// knees drawn up at the right
function lying(o) {
  const g = grid(PW, PTOP + BODY[o.look.kind].h), [P, Hl] = pen(g), y = g.length - 11, [C, D] = o.look.c;
  for (let r = 0; r < 4; r++) Hl(13, 19, y + 5 + r, r > 2 ? D : C);
  Hl(19, 22, y + 5, "j"); Hl(19, 24, y + 6, "j"); Hl(19, 24, y + 7, "j"); Hl(20, 24, y + 8, "j"); Hl(22, 24, y + 9, "k"); Hl(22, 25, y + 8, "k");
  head(g, { eyes: "shut" }, 6, y + 1, o.look);
  if (o.shawl) { Hl(13, 20, y + 5, "6"); Hl(13, 21, y + 6, "6"); for (let x = 13; x <= 21; x += 2) P(x, y + 7, "6"); }
  Hl(14, 17, y + 7, D); Hl(18, 19, y + 7, "s"); Hl(18, 19, y + 8, "s");
  return out(g);
}
// o: look, and the pose
function person(o) {
  if (o.lie) return lying(o);
  const look = o.look, kind = look.kind, B = BODY[kind], [C, D] = look.c;
  const rows = PTOP + B.h, g = grid(PW, rows), [P, Hl, V] = pen(g);
  const legRows = B.h - 8 - B.torso, dy = o.sit ? Math.max(1, legRows - 2) : o.crouch ? Math.max(1, legRows - 2) : 0;
  const x0 = HX + (o.lean || 0), y0 = PTOP + dy;
  const X = (x) => x0 + x, Y = (y) => y0 + y, wide = kind === "adult" ? [1, 6] : [1, 5];
  const bot = 7 + B.torso, footY = rows - 1;
  const path = (p) => shorten(p, REACH[kind]), hy = HOLD_Y[o.f] && HOLD_Y[o.f][kind];
  // (a hand at the bowl goes by where the bowl is held)
  const nearPath = (n) => (hy ? NEAR[n].map(([x, y]) => [x, n === "under" ? y + hy - 15 : y]) : path(NEAR[n]));
  // the far hand, hanging (gone where the near one is busy on its own)
  if (!o.near && !o.noBack) arm(g, x0, y0, [2, 9], path(NEAR.down), D, o.hot);
  const leg = look.skirt ? "s" : "j", shoe = "k", rug = look.skirt ? "q" : "j";
  if (o.sit && o.lift) {
    // on a chair with both feet up on its rung: the shins go forward
    for (let r = 6; r >= 5; r--) Hl(HX + 2, HX + 10, footY - r, rug);
    for (let r = 4; r >= 3; r--) Hl(HX + 9, HX + 10, footY - r, leg);
    Hl(HX + 9, HX + 13, footY - 2, shoe); Hl(HX + 9, HX + 13, footY - 3, shoe);
  } else if (o.sit) {
    for (let r = 2; r >= 1; r--) Hl(HX + 2, HX + 10, footY - r, rug);
    Hl(HX + 10, HX + 11, footY - 1, shoe); Hl(HX + 9, HX + 11, footY, shoe);
  } else if (o.crouch) {
    Hl(HX + 1, HX + 7, footY - 2, rug); Hl(HX + 4, HX + 7, footY - 1, leg); Hl(HX + 1, HX + 3, footY, shoe); Hl(HX + 5, HX + 8, footY, shoe);
  } else {
    const [a, b] = o.legs || [0, 0], n = footY - (PTOP + bot + 1);
    for (let i = 0; i < n; i++) { const y = PTOP + bot + 1 + i, t = n > 1 ? i / (n - 1) : 1; Hl(HX + 2 + Math.round(a * t), HX + 3 + Math.round(a * t), y, leg); Hl(HX + 4 + Math.round(b * t), HX + 5 + Math.round(b * t), y, leg); }
    Hl(HX + 1 + a, HX + 3 + a, footY, shoe); Hl(HX + 4 + b, HX + 6 + b, footY, shoe);
  }
  for (let y = 8; y <= bot; y++) { Hl(X(wide[0]), X(wide[1]), Y(y), C); P(X(wide[0]), Y(y), D); }
  if (look.skirt) for (let y = bot + 1; y <= bot + (kind === "adult" ? 4 : 2) && Y(y) < footY - (o.sit || o.crouch ? 2 : 0); y++) { const s = y - bot > 2 ? 1 : 0; Hl(X(wide[0] - s), X(wide[1] + s), Y(y), "q"); }
  else if (!o.sit) Hl(X(wide[0]), X(wide[1]), Y(bot), "t");
  if (!look.shawl && !o.shawl && !o.back) { P(X(3), Y(8), "n"); P(X(5), Y(8), "n"); P(X(4), Y(9), "n"); }
  head(g, o, x0 + (o.head || 0), y0 + (o.nodHead || 0), look);
  if (o.f === "none") return out(g);
  const h = arm(g, x0, y0, [5, 9], armOf(o.f || "down", kind), D, o.hot, "s", o.f === "up");
  if (o.hold === "case") { const [hx, hy] = h; Hl(hx - 1, hx + 2, hy + 2, "d"); for (let r = 3; r <= 7; r++) Hl(hx - 3, hx + 4, hy + r, r === 5 ? "d" : "x"); }
  if (o.hold === "colander") { const [hx, hy] = h; Hl(hx - 5, hx + 1, hy, "h"); Hl(hx - 4, hx, hy + 1, "h"); Hl(hx - 3, hx - 1, hy + 2, "Z"); Hl(hx - 4, hx, hy - 1, "p"); P(hx - 3, hy - 2, "p"); P(hx - 1, hy - 2, "p"); P(hx - 2, hy - 1, "O"); P(hx - 4, hy + 1, "Z"); P(hx - 2, hy + 1, "Z"); P(hx, hy + 1, "Z"); P(hx, hy, "s"); P(hx + 1, hy, "s"); }
  if (o.broom) broom(g, x0, y0, footY, o.broom);
  // (the hand over the handle)
  if (o.broom) for (const [dx, dy2] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(h[0] + dx, h[1] + dy2, "s");
  if (o.grapeF) grapeAt(g, h);
  const n = o.near && arm(g, x0, y0, [2, 9], nearPath(o.near), D, o.hot);
  // a shawl over the shoulders and the upper arms, one plain wool with a fringe:
  // the grandmother's own, and everybody's in the cold
  if (look.shawl || o.shawl) {
    Hl(X(1), X(6), Y(8), "6"); Hl(X(0), X(7), Y(9), "6"); Hl(X(0), X(7), Y(10), "6"); Hl(X(0), X(7), Y(11), "1");
    for (let x = 0; x <= 7; x++) if (x % 2 === 0) P(X(x), Y(12), "6");
    if (!o.back) P(X(4), Y(8), C);
  }
  if (n && o.grape) grapeAt(g, n);
  if (n && o.near === "bite" && look.moustache) P(X(6), Y(6), "H"); // (the moustache is never eaten into)
  if (n && o.finger) P(n[0], n[1] + 2, "s");
  if (n && o.bunch) bunchAt(g, n, o.bunch);
  // (the hands go over the shawl)
  if (n && (look.shawl || o.shawl)) for (const [dx, dy2] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(n[0] + dx, n[1] + dy2, "s");
  return out(g);
}
// where a pose's front hand is, from the figure's middle (px, ahead) and above its feet
function handOf(kind, o = {}) {
  const B = BODY[kind], dy = o.sit || o.crouch ? Math.max(1, B.h - 8 - B.torso - 2) : 0, p = armOf(o.f || "down", kind), [lx, ly] = p[p.length - 1];
  return [(HX + (o.lean || 0) + lx + 1 - PW / 2) * 2, (B.h - (dy + ly + 2)) * 2];
}
// where a held bowl is: its middle (px, ahead) and its lower edge above the feet
const bowlAt = (kind, front) => { const [dx, up] = handOf(kind, { f: front ? "bowlC" : "bowl" }); return [front ? -2 : dx, up - 2]; };

// ---- the people (the same colours and hair as at Navidad)
const PEOPLE = {
  girl: { kind: "child", c: ["A", "B"], hair: "braid", skirt: true },
  brother: { kind: "small", c: ["C", "D"] },
  mother: { kind: "adult", c: ["E", "F"], hair: "bun", skirt: true },
  grandma: { kind: "adult", c: ["I", "J"], hair: "bun", skirt: true, grey: true, shawl: true },
  father: { kind: "adult", c: ["M", "N"] },
  uncle: { kind: "adult", c: ["P", "Q"], moustache: true },
  aunt: { kind: "adult", c: ["R", "T"], hair: "long", skirt: true },
};
const POSES = {
  stand: {}, smile: { mouth: "smile" }, lookUp: { nodHead: -1, head: -1, eyes: "up" }, lookDown: { nodHead: 1, head: 1 }, turn: { head: 2 },
  laugh: { mouth: "smile", eyes: "smile", head: -1, nodHead: -1 },
  reach: { f: "reach" }, pat: { f: "pat" }, hug: { f: "hug", near: "hug", lean: 1, eyes: "shut", mouth: "smile" }, hugLow: { f: "hugLow", near: "hugLow", lean: 1, eyes: "shut", mouth: "smile" }, lift: { f: "lift", near: "lift" }, liftSmile: { f: "lift", near: "lift", mouth: "smile" },
  crouch: { crouch: 1, f: "reach", mouth: "smile" },
  case: { f: "case", hold: "case" }, caseRest: { f: "caseRest" }, caseLook: { f: "caseRest", nodHead: -1, head: 1, eyes: "up" },
  upright: { f: "upright", near: "down", broom: { upright: 1 } }, uprightSmile: { f: "upright", near: "down", broom: { upright: 1 }, mouth: "smile" }, uprightDown: { f: "upright", near: "down", broom: { upright: 1 }, nodHead: 1, head: 1 },
  sweep0: { f: "sweepF", near: "sweep", broom: { stroke: 0 }, lean: 1 }, sweep1: { f: "sweepF", near: "sweep", broom: { stroke: 1 }, lean: 1 }, sweep2: { f: "sweepF", near: "sweep", broom: { stroke: 2 }, lean: 2 }, sweep3: { f: "sweepF", near: "sweep", broom: { stroke: 3 }, lean: 1 },
  washA: { f: "wash", near: "wash", hold: "colander", nodHead: 1 }, washB: { f: "wash2", near: "wash", hold: "colander", nodHead: 1 },
  place: { f: "table", lean: 1, nodHead: 1 },
  count: { f: "count", near: "count", nodHead: 1 }, countTurn: { f: "count", near: "count", head: 2 },
  two: { f: "two", near: "down", noBack: 1 }, show: { f: "count", near: "down", mouth: "smile" },
  sit: { sit: 1, f: "lap" }, sitSmile: { sit: 1, f: "lap", mouth: "smile" }, sitUp: { sit: 1, f: "lap", nodHead: -1, head: -1, eyes: "up" }, sitLift: { sit: 1, lift: 1, f: "lap" }, sitLiftSmile: { sit: 1, lift: 1, f: "lap", mouth: "smile" },
  sitWash: { sit: 1, f: "wash", near: "wash", hold: "colander", nodHead: 1 }, sitWashUp: { sit: 1, lift: 1, f: "wash", near: "wash", hold: "colander", nodHead: 1 },
  sitDip: { sit: 1, f: "dip" }, sitDipUp: { sit: 1, f: "dipUp", mouth: "open" },
  doze: { sit: 1, f: "lap", eyes: "shut", head: -1, nodHead: 1, lean: -1 }, asleep: { lie: 1 },
  front: { front: 1 }, frontUpright: { front: 1, f: "upright", near: "down", broom: { upright: 1 } }, frontCarry: { front: 1, f: "carry", near: "carry" },
  carry: { f: "carry", near: "carry" }, carrySmile: { f: "carry", near: "carry", mouth: "smile" },
  // (a hand for the door, the broom upright in the other)
  doorBroom: { f: "reach", near: "back", broom: { upright: 1, x: -2 } },
  // from behind, at the window, a hand on its sill
  window: { back: 1, f: "sill", near: "down" },
  grapeLook: { f: "grapeUp", grapeF: 1, mouth: "smile" }, grapeEat: { f: "grapeMouth", grapeF: 1, mouth: "open" }, chewing: { mouth: "chew", cheeks: 1 },
  sitGrape: { sit: 1, f: "grapeUp", grapeF: 1, mouth: "smile" }, sitGrapeEat: { sit: 1, f: "grapeMouth", grapeF: 1, mouth: "open" }, sitChew: { sit: 1, f: "lap", mouth: "chew", cheeks: 1 },
};
// grapes off a bunch in one hand into a bowl, the bunch smaller and smaller
for (const n of [3, 2, 1]) { POSES[`pick${n}`] = { f: "pick", near: "bunch", bunch: n, grapeF: 1, nodHead: 1, head: 1 }; POSES[`put${n}`] = { f: "table", near: "bunch", bunch: n, grapeF: 1, nodHead: 1, head: 1 }; }
POSES.put0 = { f: "table", grapeF: 1, nodHead: 1, head: 1 };
// eating, with the cheeks filling: the bowl in the front hand throughout
for (const c of [0, 1, 2]) for (const [w, eyes] of [["", undefined], ["w", "wide"]]) {
  if (w && !c) continue;
  const o = { f: "bowl", cheeks: c, eyes };
  Object.assign(POSES, {
    [`hold${c}${w}`]: o, [`take${c}${w}`]: { ...o, near: "take", grape: 1 }, [`bite${c}${w}`]: { ...o, near: "bite", grape: 1, mouth: "open" }, [`chew${c}${w}`]: { ...o, mouth: "chew" },
  });
}
Object.assign(POSES, {
  holdUp: { f: "bowl", nodHead: -1, head: -1, eyes: "up" }, holdDown: { f: "bowl", nodHead: 1, head: 1 }, holdFull: { f: "bowl", cheeks: 2 }, holdSmile: { f: "bowl", mouth: "smile" },
  cover: { f: "bowl", near: "cover", cheeks: 2, eyes: "smile", mouth: "open" }, cover2: { f: "bowl", near: "cover", cheeks: 2, eyes: "smile", mouth: "open", nodHead: 1, head: 1 },
  coverFree: { near: "cover", cheeks: 2, eyes: "smile", mouth: "open" }, coverFree2: { near: "cover", cheeks: 2, eyes: "smile", mouth: "open", nodHead: 1, head: 1 },
  upside: { f: "up", cheeks: 2 }, upsideCover: { f: "up", near: "cover", cheeks: 2, eyes: "smile", mouth: "open" }, upsideCover2: { f: "up", near: "cover", cheeks: 2, eyes: "smile", mouth: "open", nodHead: 1 },
  full: { cheeks: 2 },
  // a finger counts the grapes in the bowl
  point0: { f: "bowl", near: "pointA", finger: 1, nodHead: 1, head: 1 }, point1: { f: "bowl", near: "pointB", finger: 1, nodHead: 1, head: 1 },
  // the small one, a grape in each hand
  both: { f: "two", near: "two", grape: 1, grapeF: 1, cheeks: 2 }, biteOne: { f: "two", near: "bite", grape: 1, grapeF: 1, cheeks: 2, mouth: "open" }, biteTwo: { f: "two", near: "bite", grape: 1, cheeks: 2, mouth: "open" },
  lastTake: { f: "two", near: "take", grape: 1, cheeks: 2 },
  tapA: { f: "tap", near: "down" }, tapB: { f: "reach", near: "down", mouth: "smile" },
});
// the same with the bowl before the chest, in both hands: every pose with a bowl
// has its twin, and the free hand comes from the other side
for (const n of Object.keys(POSES)) if (POSES[n].f === "bowl" && !/^point/.test(n)) { const o = POSES[n]; POSES[`${n}C`] = { ...o, f: "bowlC", near: o.near === "take" || o.near === "bite" ? `${o.near}C` : o.near || "under" }; }
const WALKS = ["stand", "case", "upright", "carry", "lift", "liftSmile"];
const LEGS = [[-1, 1], [0, 0]];
const ALL = Object.keys(POSES);
const NAMES = ALL.flatMap((n) => (WALKS.includes(n) || /^sweep/.test(n) ? [n, `${n}.w`, `${n}.w2`] : [n]));
const frameOpts = (name) => { const [n, w] = name.split("."); return w ? { ...POSES[n], legs: LEGS[w === "w" ? 0 : 1] } : POSES[n]; };
const WEARS = { plain: {}, hot: { hot: 1 }, cold: { shawl: 1 } };
const personDef = (who, wear) => ({ frames: NAMES.map((n) => person({ ...frameOpts(n), ...WEARS[wear], look: PEOPLE[who] })), pal: AN_PAL });

// ---- the dog of the house, brown
function dog(o) {
  const g = grid(20, 12), [P, Hl, V] = pen(g); // (the lowest row stands on the floor)
  if (o.asleep) {
    // lying: a round back that rises and falls, the head flat on the paws in front, an ear, a shut eye
    if (o.asleep > 1) Hl(4, 7, 5, "b");
    Hl(3, 8, 6, "b"); Hl(2, 9, 7, "b"); Hl(1, 10, 8, "b"); Hl(1, 10, 9, "b"); Hl(2, 10, 10, "a"); Hl(3, 10, 11, "d");
    Hl(13, 16, 7, "b"); Hl(12, 17, 8, "b"); Hl(12, 19, 9, "b"); Hl(11, 19, 10, "b"); Hl(11, 18, 11, "a");
    V(13, 5, 7, "d"); V(14, 6, 7, "d"); V(12, 7, 10, "d"); V(13, 7, 9, "d"); Hl(15, 16, 9, "k"); P(19, 9, "k"); P(19, 10, "k"); P(1, 11, "d"); P(2, 11, "d");
    return out(g);
  }
  if (o.sit) {
    // lying, a round haunch, the forepaws out, the head raised (2: up at somebody's face)
    const u = o.sit > 1 ? 1 : 0;
    Hl(4, 8, 6, "b"); Hl(3, 10, 7, "b"); for (let y = 8; y <= 10; y++) Hl(2, 11, y, "b"); Hl(2, 12, 11, "b"); Hl(0, 1, 10, "a"); Hl(0, 1, 11, "a");
    V(6, 8, 10, "d"); Hl(4, 7, 11, "d"); Hl(13, 17, 11, "b"); Hl(12, 13, 10, "a");
    for (let y = 6; y <= 9; y++) Hl(10, 12, y, "b"); V(9, 7, 9, "d");
    Hl(11, 15, 2, "b"); Hl(11, 16 - (u ? 0 : 1), 3, "b"); Hl(11, 17, 4, "b"); Hl(11, 17 - u * 2, 5, "b"); if (u) Hl(14, 17, 3, "b");
    V(10, 2, 5, "d"); V(11, 3, 5, "d"); P(14, 3, "k"); P(18, 4 - u, "k"); P(17, 4 - u, "k");
    return out(g);
  }
  const s = o.step ? 1 : 0, d = o.down ? 5 : 0;
  Hl(4, 13, 6, "b"); Hl(3, 13, 7, "b"); Hl(3, 12, 8, "b"); V(4 - s, 9, 11, "b"); V(6 + s, 9, 11, "a"); V(11 - s, 9, 11, "b"); V(13 + s, 9, 11, "a");
  for (let y = 0; y < 4; y++) Hl(12, 12 + (y > 1 ? 6 : 4), 2 + y + d, "b"); V(11, 3 + d, 4 + d, "a"); P(15, 3 + d, "k"); P(18, 4 + d, "k"); Hl(11, 13, 5, "b"); V(2, 3, 6, "b");
  return out(g);
}

// ---- the things
// a small round bowl with n grapes: every two of them one round grape over its
// rim, in two rows of three; the odd one sits lower, half behind the rim.
// how: 0 standing, 1 in a hand (the hand under and round it), 2 tilted in the hand
const GRAPE = [".OO.", "OpnO", "OppO", ".OO."];
const SPOTS = [[6, 5], [2, 5], [10, 5], [6, 2], [2, 2], [10, 2]];
const BOWL_W = 16, BOWL_H = 20, LEVEL = ["nnnnnnnnnnnnnn", "nnnnnnnnnnnnnn", "IIIIIIIIIIIIII", "nnnnnnnnnnnnn6", ".nnnnnnnnnn66.", "..nnnnnnnn66..", "...666666666..", ".....1111....."];
function bowlArt(n, how = 0) {
  const g = grid(BOWL_W, BOWL_H), full = Math.floor(n / 2);
  for (let i = 5; i >= 0; i--) if (i < full || (i === full && n % 2)) stamp(g, SPOTS[i][0], SPOTS[i][1] + (i < full ? 0 : 2), GRAPE);
  for (let y = 8; y < 16; y++) for (let x = 1; x < 15; x++) g[y][x] = "."; // (what is behind the bowl)
  stamp(g, 1, 8, LEVEL);
  let rows = g.map((r) => r.slice());
  if (!how) rows = [...rows.slice(-4), ...rows.slice(0, -4)];
  if (how === 2) { const to = grid(BOWL_W, BOWL_H); g.forEach((r, y) => r.forEach((c, x) => { const v = y + Math.round((7.5 - x) * 0.3); if (c !== "." && v >= 0) to[v][x] = c; })); rows = to; }
  if (how) { const [P, Hl] = pen(rows); Hl(4, 11, 16, "s"); Hl(4, 11, 17, "s"); Hl(5, 10, 18, "S"); for (const x of [3, 6, 9, 12]) { P(x, 15, "s"); P(x, 14, "s"); P(x + 1, 15, "S"); } }
  return rows.map((r) => r.join(""));
}
const counts = (how) => Array.from({ length: 13 }, (_, n) => bowlArt(n, how));
// a bowl's frame: standing, in a hand, tilted towards one who stands on its left or on its right
const BOWL_HOW = { stand: 0, held: 13, tiltL: 26, tiltR: 39 };
// seven empty bowls, one in the other
const stackArt = (n) => { const g = grid(BOWL_W, 22); for (let k = 0; k < n; k++) stamp(g, 1, 14 - k * 2, LEVEL); return out(g); };
// a wooden tray with up to four full bowls in a row; the left ones go first
const TRAY_X = (j) => 2 + 13 * j;
function trayArt(n) {
  const g = grid(56, 18), full = bowlArt(12).slice(6);
  for (let j = 4 - n; j < 4; j++) stamp(g, TRAY_X(j) - 1, 0, full);
  const [, Hl] = pen(g); Hl(0, 55, 14, "l"); Hl(0, 55, 15, "x"); Hl(0, 55, 16, "x"); Hl(1, 54, 17, "b");
  return out(g);
}
// the basin under the colander, water in it
const BASIN = ["IvvvvvvvvvvvvvvvvvvvvvvvvI", "ZhhhhhhhhhhhhhhhhhhhhhhhhZ", "ZUUUUUUUUUUUUUUUUUUUUUUUUZ", ".ZUUUUUUUUUUUUUUUUUUUUUUZ.", ".ZUUUUUUUUUUUUUUUUUUUUUUZ.", "..ZhhhhhhhhhhhhhhhhhhhhZ..", "...ZZZZZZZZZZZZZZZZZZZZ..."];
// a child's open hand with k fingers up
const fingersArt = (k) => { const g = grid(9, 9), [, Hl, V] = pen(g); for (let i = 0; i < 5; i++) V(i * 2, i < k ? (i === 0 || i === 4 ? 2 : 0) : 4, 5, "s"); Hl(0, 8, 5, "s"); Hl(0, 8, 6, "s"); Hl(1, 7, 7, "s"); Hl(2, 6, 8, "s"); return out(g); };
const DUST = [[".Z.U..", "UZZZU.", "ZUZZZZ"], [".U..Z.U..", ".UZZZUZ..", "ZZUZZZZUZ", "ZZZZUZZZZ"], ["...U..Z.....", ".UZZZUZZU.Z.", "UZZUZZZZZZU.", "ZZZZZUZZUZZZ"], ["....UZ..U......", "..UZZZZUZZU.Z..", ".ZZUZZZZZZZZZU.", "UZZZZZUZZUZZZZZ", "ZZUZZZZZZZZUZZZ"],
  // what the wind blows back: low and loose
  ["...U......Z...", ".Z...ZU.....U.", "ZUZ.ZZZZ.UZ.ZU"]];
const FAN = ["..ZU..Z..U..Z...", "ZZUZZZUZZZZUZ.Z."];
// a chime: two gold arcs, on the clock's right (mirrored on its left)
const CHIME = out(["....ff..", ".f...ff.", ".ff...ff", "..f...ff", "..f...ff", ".ff...ff", ".f...ff.", "....ff.."].map((r) => [...r]));
const DROP = [".II.", "IvvI", "IvnI", "IvvI", ".II."];
const SUITCASE = out(["...ddd...", "..d...d..", "xxxxxxxxx", "xxxxxxxxx", "ddddddddd", "xxxxxxxxx", "xxxxxxxxx"].map((r) => [...r]));
const grid2 = (rows) => out(rows.map((r) => [...r]));
function broomLean() {
  const g = grid(14, 24);
  line(g, 11, 0, 5, 17, "b"); straw(g, 5, 23);
  return out(g);
}
const things = {
  bowl: { frames: [...counts(0), ...counts(1), ...counts(2), ...counts(2).map(mirror)], pal: AN_PAL, scale: 1 },
  bowlDown: { frames: [["....1111....", ...LEVEL.slice(0, 7).reverse().map((r) => r.slice(1, 13))]], pal: AN_PAL, scale: 1 },
  stack: { frames: [stackArt(7), stackArt(2)], pal: AN_PAL, scale: 1 },
  tray: { frames: Array.from({ length: 5 }, (_, n) => trayArt(n)), pal: AN_PAL, scale: 1 },
  basin: { frames: [BASIN], pal: AN_PAL, scale: 1 },
  fingers: { frames: [1, 2, 3, 4, 5].map(fingersArt), pal: AN_PAL, scale: 1 },
  dust: { frames: [DUST[0]], pal: AN_PAL }, dust1: { frames: [DUST[1]], pal: AN_PAL }, dust2: { frames: [DUST[2]], pal: AN_PAL }, dust3: { frames: [DUST[3]], pal: AN_PAL }, dust4: { frames: [DUST[4]], pal: AN_PAL },
  fan: { frames: [FAN], pal: AN_PAL, ring: false },
  chime: { frames: [CHIME, mirror(CHIME)], pal: AN_PAL }, drop: { frames: [DROP], pal: AN_PAL, scale: 1, ring: false },
  suitcase: { frames: [SUITCASE], pal: AN_PAL },
  broomLean: { frames: [broomLean()], pal: AN_PAL },
  baby: { frames: [babyArt(true), mirror(babyArt(true))], pal: AN_PAL },
  nativity: { frames: [nativityArt()], pal: AN_PAL }, pot: { frames: [potArt()], pal: AN_PAL }, tree: { frames: [treeArt()], pal: AN_PAL },
  grape: { frames: [[".OOOO.", "OppppO", "OpnppO", "OppppO", "OppppO", ".OOOO."]], pal: AN_PAL, scale: 1, ring: false },
  served: { frames: [grid2([".zzx.33e.", "nnnnnnnnn", ".vvvvvvv."])], pal: AN_PAL },
  clayPot: { frames: [grid2(["..QQQQQQ..", "aPPPPPPPPa", "aPPP22PPPa", ".QPPPPPPQ.", "..QQQQQQ.."])], pal: AN_PAL },
  // (eight frames to the right, the same eight to the left)
  dog: { frames: ((f) => [...f, ...f.map(mirror)])([dog({ asleep: 1 }), dog({ asleep: 2 }), dog({}), dog({ step: 1 }), dog({ down: 1 }), dog({ down: 1, step: 1 }), dog({ sit: 1 }), dog({ sit: 2 })]), pal: AN_PAL },
};
const THINGS = lazyArt(things);
const people = {}; // painted on first use, by person and wear
for (const who of Object.keys(PEOPLE)) for (const wear of Object.keys(WEARS)) people[`${who}-${wear}`] = lazyArt({ [who]: personDef(who, wear) });
const ART = { ...things, ...Object.fromEntries(Object.keys(people).map((k) => { const [who, wear] = k.split("-"); return [k, personDef(who, wear)]; })) };

// ---- the story's choices (pure; unit-tested)
const DAY0 = [["turn", ["room-before"]], ["turn", ["room-before"]], ["turn", ["sweep"]], ["then", ["sweep-out", "grapes-count"]], ["turn", ["set-table"]], ["turn", ["bowls", "waiting"]]];
const DAY1 = [["heart", ["twelve", "embrace", "suitcase"]], ["turn", ["room-after"]], ["turn", ["slow-day"]], ["turn", ["slow-day"]], ["turn", ["slow-day"]], ["turn", ["slow-day"]]];
const LAST = ["turn", ["bowls"]];
const slotOf = (ctx) => (!ctx.dayIndex && ctx.phase === ctx.lastPhase && ctx.phase !== "night" ? LAST : (ctx.dayIndex ? DAY1 : DAY0)[cell(ctx)]);
const sceneOf = (ctx) => slotOf(ctx)[1];
// (heart: the first opens the window, the others take turns after it)
const pickScene = (ctx, n) => { const [kind, list] = slotOf(ctx); return kind === "heart" ? (n ? list[1 + ((n - 1) % 2)] : list[0]) : list[kind === "then" ? Math.min(n, list.length - 1) : n % list.length]; };
function planOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const wind = !rain && (windOf(ctx) >= 2 || /windy/.test(ctx.condition || ""));
  const cold = t != null ? t < 4 : ctx.band === "freezing", hot = t != null ? t >= 26 : ctx.band === "hot";
  return { day: ctx.dayIndex || 0, phase: ctx.phase, rain, storm, snow, wind, fog: f === "fog", clear: f === "clear", cold, hot, cloudy: f === "cloud", wear: cold ? "cold" : hot ? "hot" : "plain" };
}
// the clock's hands: short of upright on the 31st, upright at the chimes, past it after
const handsOf = (scene, day) => (scene === "twelve" ? "up" : day ? "past" : "short");
// the suitcase stands by the door from the laying of the table on the 31st
const caseAt = (scene, day) => day > 0 || scene === "set-table" || scene === "bowls" || scene === "waiting";

// ---- the stage's places, from its width
const FULL = 340, MID = 216, LEAST = 130, ROOM = 96, CASE_MIN = 160;
// who stands round the table, left to right, and where (the first half faces
// right), clear of the tree, the window and the suitcase; the pot has the gap
// beside the small one; low: in a row along the screen's edge, wide apart
const POT_GAP = 36;
// on a telephone's card the tree stands half behind the nacimiento, and everybody has that much more room
const SNUG = 370, TUCK = 24, tuck = (W) => (W < SNUG ? TUCK : 0);
function castOf(W, low = false) {
  const all = ["father", "mother", "girl", "brother", "uncle", "grandma"];
  if (low && W >= 300) {
    const list = W >= 440 ? [...all, "aunt"] : all, s = Math.min(48, (W - 102) / (list.length - 2)), x0 = W / 2 - (s * (list.length - 2) + 66) / 2;
    // (wider in the middle, where two bowls are held towards each other)
    return list.map((n, i) => [n, Math.round(x0 + s * i + (i > 2 ? 66 - s : 0))]);
  }
  if (W >= FULL) {
    const left = 136 - tuck(W), list = W >= 440 ? [...all, "aunt"] : all, last = W - (W >= 440 ? 92 : 100), n = list.length - 2, s = Math.max(22, Math.min(34, (last - left - POT_GAP - 4) / n)), wide = s * n + POT_GAP + 4;
    const x0 = Math.min(last - wide, left + (last - left - wide) / 2);
    return list.map((who, i) => [who, Math.round(x0 + s * i + (i > 3 ? POT_GAP - s : 0) + (i > 2 ? 4 : 0))]); // (and a little more where the small one's bowl is held towards his sister)
  }
  if (W >= MID) {
    const span = W - 87 - 28, s = Math.min(46, (span - POT_GAP) / 2), gap = Math.min(64, span - 2 * s), x0 = 28 + (span - 2 * s - gap) / 2;
    return [["grandma", Math.round(x0)], ["girl", Math.round(x0 + s)], ["brother", Math.round(x0 + 2 * s)], ["uncle", Math.round(x0 + 2 * s + gap)]];
  }
  // (the two children, clear of the door and of the suitcase beside it)
  const b = W - (W >= CASE_MIN ? 73 : 54);
  return [["girl", Math.max(24, b - 64)], ["brother", b]];
}
const dirOf = (who) => (["father", "mother", "girl", "grandma-mid"].includes(who) ? 1 : -1);
const facing = (who, W, low) => (W < FULL && !(low && W >= 300) && who === "grandma" ? 1 : dirOf(who));
function placesOf(W, low = false) {
  const size = W >= FULL ? "full" : W >= MID ? "mid" : "narrow", full = size === "full", mid = size === "mid", narrow = size === "narrow", x0 = 4;
  const cast = castOf(W, low), xs = cast.map((c) => c[1]), last = xs[xs.length - 1], door = W - (narrow ? 26 : 30), s = xs[1] - xs[0];
  // the bowls of those who are not here: the aunt's at her empty chair, on a
  // smaller card the three others' between the family's
  const spares = low || narrow ? [] : full ? (W < 440 ? [last + 24] : []) : [xs[0] - 15, Math.round(xs[0] + s / 2), Math.round(xs[1] + s / 2)];
  return {
    size, x0, cast, manger: x0 + 2 + 2 * MANGER_X + BABY_W, tree: 108 - tuck(W),
    door, window: narrow ? null : W - (full ? 66 : 62), jamb: full ? 140 - tuck(W) : null,
    // (the suitcase by the door; a card too narrow for it goes without)
    caseX: narrow && W < CASE_MIN ? null : door - 24,
    clock: Math.round((xs[0] + last) / 2),
    // one table for the whole night: it ends short of the suitcase by the door
    table: [Math.max(2, xs[0] - (mid ? 26 : 16)), Math.min(narrow ? xs[1] + 11 : W - 64, last + (spares.length && full ? 40 : 20))],
    spares, spare: full && spares.length ? spares[0] : null,
    // where the bowls stand on it, left to right, and the pot
    spots: (narrow ? [xs[0] + 14, xs[1] - 14] : [...xs, ...spares]).sort((a, b) => a - b),
    pot: narrow ? null : Math.round((xs[full ? 3 : 2] + xs[full ? 4 : 3]) / 2),
  };
}

// ---- the room: one drawing, W px wide, everything standing on its bottom edge
const SET_H = 96, WALL_H = 76;
const box = (x, y, w, h, style) => `<div style="position:absolute;left:${Math.round(x)}px;bottom:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;box-sizing:border-box;${style}"></div>`;
const pic = (sp, f, cx, y, attrs = "") => frameHtml(sp, f, 0, 0, { attrs, style: `left:${Math.round(cx - sp.w / 2)}px;top:auto;bottom:${Math.round(y)}px` });
const SKY = { night: "#1d2a55", dawn: "linear-gradient(#8a86c0,#f4b58a)", morning: "#a8d4f4", afternoon: "#8cc4ee", dusk: "linear-gradient(#57528e,#f09a6a)" };
const skyOf = (D) => (D.fog ? "#dfe3e6" : D.rain ? "#68768f" : D.snow ? "#aab6c8" : D.cloudy ? (D.phase === "night" ? "#333d58" : "#b9c2cf") : SKY[D.phase] || SKY.afternoon);
// a round wall clock, a head and a half wide: a plain face and two hands
// (on the last night the long hand steps on, a mark at a time, and stops one short)
const MARKS = [-36, -24, -12];
const HANDS = { short: [-9, -36], up: [0, 0], past: [22, 78] };
const CLOCK_Y = 56;
function clockHtml(cx, y, hands, minute) {
  const [h, m0] = HANDS[hands], m = minute != null ? minute : m0;
  const hand = (deg, len, w, c) => `<line x1="13" y1="13" x2="13" y2="${13 - len}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" transform="rotate(${deg} 13 13)"/>`;
  return `<svg data-an="clock" data-hands="${hands}" width="26" height="26" viewBox="0 0 26 26" style="position:absolute;left:${Math.round(cx - 13)}px;bottom:${y}px"><circle cx="13" cy="13" r="11.5" fill="#fdfaf0" stroke="#6a4226" stroke-width="3"/>${hand(h, 5.5, 3.2, "#2e2a2a")}${hand(m, 9, 1.4, "#2e2a2a").replace("<line", '<line data-an="minute"')}<circle cx="13" cy="13" r="1.8" fill="#8e2320"/></svg>`;
}
function windowHtml(x, D) {
  const w = 30, l = x - w / 2, y = 38, hh = 32;
  let h = box(l, y, w, hh, `background:${skyOf(D)};border:3px solid #7a4f2c`);
  const dot = (dx, dy, s, c) => box(l + dx, y + dy, s, s, `background:${c};border-radius:${s}px`);
  if (D.clear && D.phase === "night") h += dot(7, 20, 3, "#fff") + dot(19, 11, 2, "#fff") + dot(22, 22, 2, "#fff4b0");
  if (D.clear && D.phase !== "night") h += dot(18, 17, 8, "#ffd23a");
  if (D.rain) for (const [dx, dy] of [[6, 18], [13, 6], [20, 15], [9, 5], [23, 4], [15, 20]]) h += box(l + dx, y + dy, 2, 7, "background:#cfe4ff;transform:skewX(-14deg)");
  if (D.snow) for (const [dx, dy] of [[6, 18], [13, 10], [21, 20], [9, 7], [22, 8]]) h += dot(dx, dy, 3, "#fff");
  h += box(l + w / 2 - 1, y, 2, hh, "background:#7a4f2c");
  if (D.hot) h += box(l - 7, y + 1, 7, hh - 2, "background:rgba(190,225,245,.6);border:2px solid #7a4f2c;transform:skewY(18deg)").replace("></div>", ' data-an="casement"></div>') + box(l + w, y + 1, 7, hh - 2, "background:rgba(190,225,245,.6);border:2px solid #7a4f2c;transform:skewY(-18deg)");
  // (a sill of the frame's wood, no wider than it: behind somebody it is no pair of arms)
  h += box(l, y - 3, w, 3, "background:#5f3c20");
  if (D.snow) h += box(l, y, w, 6, "background:#fff;border:1px solid #8fa4c4;border-radius:4px 4px 1px 1px").replace("></div>", ' data-an="sillsnow"></div>');
  return `<div data-an="window">${h}</div>`;
}
// the floor: pale tiles over the gap above the card, high enough that the
// snow on the card's edge never lies in the room
const FLOOR = 10;
function floorHtml(D, W) {
  const sink = D.snow ? 3 : 0;
  let h = box(0, -sink, W, FLOOR + sink, "background:#bda583;border-top:2px solid #8f7654;border-radius:0 0 4px 4px").replace("></div>", ' data-an="floor"></div>');
  for (let x = 20; x < W - 6; x += 26) h += box(x, -sink, 1, FLOOR + sink - 2, "background:#a58c69");
  return h;
}
// the street door in the wall, its step, and a strip of street
function doorHtml(x, D) {
  const open = D.open, street = D.fog ? ["#cdd2d6", ""] : D.snow ? ["#eef3fa", "#b9a48c"] : D.rain ? ["#4f5664", "#7d7468"] : D.phase === "night" ? ["#4c4a5c", "#3c3654"] : ["#9c958b", "#cfa277"];
  let h = box(x - 16, 4, 32, 60, `background:${open ? skyOf(D) : "#3a2616"};border:3px solid #5a3a22;border-bottom:0`);
  // (beyond the threshold: a strip of street with its cobbles, and the wall across it)
  if (open) {
    if (street[1]) h += box(x - 13, 18, 26, 14, `background:${street[1]};border-top:2px solid rgba(40,28,24,.45)`);
    h += box(x - 13, 4, 26, 14, `background:${street[0]};border-top:2px solid ${D.fog ? "#bcc2c7" : "#3f3a3a"}`).replace("></div>", ' data-an="street"></div>');
    for (const [dx, dy] of [[-10, 12], [-3, 12], [4, 12], [-7, 8], [0, 8], [7, 8]]) h += box(x + dx, dy, 4, 2, `background:rgba(${D.phase === "night" ? "190,190,215" : "40,36,40"},${D.fog ? 0.12 : 0.35})`);
  }
  if (open && D.rain) for (const [dx, dy] of [[-9, 44], [-2, 32], [4, 47], [-7, 20], [3, 12], [-3, 9]]) h += box(x + dx, dy, 2, 8, "background:#cfe4ff;transform:skewX(-14deg)");
  if (open && D.snow) for (const [dx, dy] of [[-9, 46], [-1, 36], [4, 50], [-7, 24], [3, 16], [-3, 10]]) h += box(x + dx, dy, 3, 3, "background:#fff;border-radius:3px");
  h += box(x - 13, 4, 26, 57, "background:#33617f;border:2px solid #22405a;transform-origin:100% 50%;transform:scaleX(" + (open ? 0.2 : 1) + ")").replace("></div>", ` data-an="panel" data-open="${open ? 1 : 0}"></div>`);
  if (!open) h += box(x - 9, 30, 3, 3, "background:#f2c443");
  // the step (white under snow, dark and shining in rain) over the street
  h += box(x - 22, 0, 46, 5, `background:${D.snow ? "#fff" : D.rain ? "#6d7686" : "#b9aa98"};border:1px solid ${D.snow ? "#8fa4c4" : "#6b5a48"}`).replace("></div>", ' data-an="step"></div>');
  return h;
}
function roomHtml(S, D, W) {
  const Q = placesOf(W, D.low);
  let h = "";
  if (!D.low) {
    // (a smaller card has open sky behind it: the room brings its own wall)
    if (Q.size === "mid") h += box(0, FLOOR - 2, W, WALL_H, `background:${D.phase === "night" ? "#8fa39d" : "#cfdcd2"};border:2px solid #5f7a72;border-bottom:0;border-radius:6px 6px 0 0`).replace("></div>", ' data-an="wall"></div>');
    if (Q.jamb != null) h += box(Q.jamb - 16, 0, 32, 60, "background:rgba(70,44,30,.42);border:3px solid #7a4f2c;border-bottom:0").replace("></div>", ' data-an="doorway"></div>');
    if (Q.window != null) h += windowHtml(Q.window, D);
    h += floorHtml(D, W);
    h += doorHtml(Q.door, D);
    if (D.case && Q.caseX != null) h += pic(S.suitcase, 0, Q.caseX, 0, 'data-an="case"');
    if (Q.size === "full") {
      h += pic(S.tree, 0, Q.tree, 0, 'data-an="tree"') + pic(S.nativity, 0, Q.x0 + NAT_W + 2, 0, 'data-an="nativity"') + pic(S.baby, 1, Q.manger, 2 * LAID, 'data-an="figure"') + pic(S.pot, 0, Q.x0 + 9, 0, 'data-an="pot"') + (W < SNUG ? "" : pic(S.pot, 0, Q.x0 + 93, 0, 'data-an="pot"'));
    }
  }
  if (!D.low) h += keptHtml(S, D);
  h += clockHtml(Q.clock, CLOCK_Y, D.hands, D.minute);
  return h;
}

// ---- the stage: where a scene plays
const roomOfCard = (c) => (c.room != null ? c.room : c.top - KEEP.y);
function chooseCard(run, last) {
  const own = ownCard(run), fit = DECOR.forPass(run.owner).filter((c) => c.el !== own && c.r - c.l >= LEAST && c.top > 0 && c.top < innerHeight * 0.92 && roomOfCard(c) >= ROOM);
  const score = (c) => (c.r - c.l >= FULL ? 1000 : c.r - c.l >= MID ? 500 : 0) + Math.min(SET_H, roomOfCard(c)) * 3 + (c.el === last ? 40 : 0) + Math.min(400, c.r - c.l) / 10 - Math.min(450, inkCost(c, c.l, c.r - c.l, 64) / 20);
  return fit.sort((a, b) => score(b) - score(a))[0] || null;
}
// on the screen's edge the show has the whole width
function makeStage(run, card, S, D, scene) {
  const old = run.anRoom;
  if (old && card && old.card.el === card.el && !old.decor.dead && !old.decor.leaving && old.W === Math.round(card.r - card.l)) {
    Object.assign(old.D, D);
    Object.assign(old, { card, W: Math.round(card.r - card.l), x0: card.l, y: card.top - (card.cap ? 2 : 0) });
    old.paint();
    return old;
  }
  if (old) DECOR.retire(old.decor);
  run.anRoom = null;
  const W = card ? Math.round(card.r - card.l) : innerWidth;
  const st = { card, W, D, x0: card ? card.l : 0, y: card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2, el: null, decor: null };
  if (card) {
    st.decor = run.decorate({
      id: "ano-nuevo", zone: "top", inset: 0, sink: 0, h: SET_H, data: { D },
      pick: (cards) => cards.filter((c) => c.el === card.el),
      grow: (b) => fadeIn(b, 600), leave: (g) => fadeOut(g, 700),
      draw: (b) => { st.el = b.el; b.el.innerHTML = roomHtml(S, b.data.D, b.w); },
    });
    st.paint = () => { if (st.decor && !st.decor.dead) DECOR.redraw(st.decor); };
    run.anRoom = st;
  } else {
    D.low = true;
    const el = document.createElement("div");
    el.dataset.sfFixed = "";
    el.dataset.sfDecor = "ano-nuevo";
    el.style.cssText = `position:absolute;left:0;top:${st.y - SET_H}px;width:${W}px;height:${SET_H}px`;
    // (the sweeping along the screen's edge needs no clock)
    el.innerHTML = /^sweep/.test(scene) ? "" : roomHtml(S, D, W);
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    st.el = el;
    st.paint = () => { if (el.isConnected) el.innerHTML = roomHtml(S, D, W); };
  }
  return st;
}

// ---- the people and the things on the stage
const GIRL = { name: "girl" }; // the one the live self-test looks for
const wait = (X, ms) => $(X.C.wait(ms));
const at = (X, sx) => X.st.x0 + sx;
const px = (X, a) => a.x - X.st.x0;
const frameOf = (name) => Math.max(0, NAMES.indexOf(name));
// (one who holds the bowl before the chest: the twin of each pose with a bowl)
const pose = (X, a, name, d = a.d) => { const twin = a.chest && POSES[`${name}C`]; a.pose = name; a.el.dataset.pose = name; a.el.dataset.view = twin ? "front" : "side"; X.C.pose(a, frameOf(twin ? `${name}C` : name), d); };
function actor(X, who, speed = 40, wear = X.P.wear) {
  const a = X.C.actor(people[`${who}-${wear}`]()[who], who, { speed, cycle: 440 });
  a.who = who;
  a.el.sq.style.opacity = 0;
  a.el.style.zIndex = 1;
  X.C.place(a, -999, X.st.y, 1);
  return a;
}
const unhide = (X, a, ms = 500) => { a.el.sq.style.opacity = 1; X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); };
// there from the scene's start, fading in with the room
function stand(X, who, sx, name = "stand", d = 1, up = 0) {
  const a = actor(X, who);
  X.C.place(a, at(X, sx), X.st.y - up, d);
  pose(X, a, name, d);
  unhide(X, a, 600);
  return a;
}
// halfway round a turn one faces the room; then the other side
const fronts = (name) => (/^(upright|doorBroom|sweep)/.test(name) ? "frontUpright" : /^carry/.test(name) ? "frontCarry" : "front");
async function turn(X, a, d, name = "stand") {
  if (d !== a.d && +a.el.sq.style.opacity !== 0) { pose(X, a, fronts(a.pose || name), a.d); await wait(X, 170); }
  pose(X, a, name, d);
}
async function go(X, a, sx, name = "stand", speed = a.speed) {
  const w = NAMES.indexOf(`${name}.w`), d = Math.sign(at(X, sx) - a.x) || a.d;
  if (d !== a.d && Math.abs(at(X, sx) - a.x) > 2) await turn(X, a, d, name);
  a.carry = w > 0 ? w : null;
  a.el.dataset.pose = name;
  await $(X.C.walk(a, X.L, at(X, sx), speed));
  pose(X, a, name);
  return true;
}
// a thing on the stage: its middle at sx, its bottom edge `up` px above the edge
const propAt = (X, el, sx, up) => `translate(${Math.round(at(X, sx) - el.sp.w / 2)}px,${Math.round(X.st.y - up - el.sp.h)}px)`;
function put(X, name, sx, up, f = 0, z = 4, fade = 0) {
  const sp = X.T[name], el = frameEl(sp, f, 0, 0, { attrs: `data-pm="${name}"` });
  if (!X.st.card) el.dataset.sfFixed = "";
  el.dataset.an = "prop";
  el.sp = sp;
  el.style.zIndex = z;
  el.style.transform = propAt(X, el, sx, up);
  el.at = [sx, up];
  X.run.stage.appendChild(el);
  X.loose.push(el);
  if (fade) X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: fade });
  return el;
}
function slide(X, el, sx, up, ms) {
  const from = el.style.transform;
  el.at = [sx, up];
  return $(X.C.move(el, [{ transform: from }, { transform: propAt(X, el, sx, up) }], ms));
}
// where a's front hand is on the stage, in a pose: [sx, up]
const handAt = (X, a, name, d = a.d) => { const [dx, up] = handOf(PEOPLE[a.who].kind, POSES[name]); return [px(X, a) + d * dx, X.st.y - a.y + up]; };
const puff = (X, sx, up, d) => {
  const el = document.createElement("div");
  el.dataset.pm = "breath";
  if (!X.st.card) el.dataset.sfFixed = "";
  el.style.cssText = "position:absolute;left:0;top:0;width:11px;height:7px;border-radius:50%;background:#f4f8ff;border:1px solid #8fa4c4;opacity:0;z-index:5";
  X.run.stage.appendChild(el);
  const t = (k) => `translate(${Math.round(at(X, sx) + d * k - 5)}px,${Math.round(X.st.y - up - 4 - k / 4)}px)`;
  X.run.fx(el, [{ transform: t(2), opacity: 0 }, { opacity: 0.95, offset: 0.25 }, { transform: t(16), opacity: 0 }], { duration: 1200, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
};
// breath at the mouth of one who stands in the cold doorway
async function breathes(X, a, n = 3) {
  if (!X.P.cold) return;
  for (let i = 0; i < n && !X.over; i++) {
    puff(X, px(X, a) + a.d * 10, X.st.y - a.y + a.h - 2 * PTOP - 13, a.d);
    if (!(await X.C.wait(1100))) return;
  }
}
// furniture drawn with boxes, on the stage
function piece(X, name, sx, w, h, html, z = 0, up = 0, fade = 600) {
  const el = document.createElement("div");
  el.dataset.an = name;
  if (!X.st.card) el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;z-index:${z};transform:translate(${Math.round(at(X, sx))}px,${Math.round(X.st.y - up - h)}px)`;
  el.innerHTML = html;
  X.run.stage.appendChild(el);
  X.loose.push(el);
  if (fade) X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: fade });
  return el;
}
// ---- the long table, in front of those at it
const TOP = 14;
const clothHtml = (w) => box(-2, 3, w + 4, TOP - 3, "background:#f4f2ea;border:1px solid #9db8dc;border-top:2px solid #fff;border-radius:2px 2px 5px 5px").replace("></div>", ' data-pm="cloth"></div>');
const tableIn = (w, cloth) => box(3, 0, 5, TOP - 3, "background:#6a4226") + box(w - 8, 0, 5, TOP - 3, "background:#6a4226") + box(0, TOP - 4, w, 4, "background:#a7663f;border:1px solid #5a3018") + (cloth ? clothHtml(w) : "");
const chairIn = (d, up, rung) => box(d > 0 ? 0 : 20, 0, 4, up + 28, "background:#6a4226") + box(d > 0 ? 20 : 0, 0, 4, up, "background:#6a4226") + box(0, up - 4, 24, 4, "background:#8a5a34;border:1px solid #4a2c16") + (rung ? box(0, 3, 24, 2, "background:#8a5a34") : "");
// the chairs of the long table: a low back behind each place
const backIn = () => box(1, 0, 3, 34, "background:#6a4226") + box(14, 0, 3, 34, "background:#6a4226") + box(1, 30, 16, 4, "background:#8a5a34;border:1px solid #4a2c16") + box(3, 22, 12, 3, "background:#8a5a34");
const seatIn = (c) => (c.back ? backIn() : chairIn(c.d, c.up, c.rung)), seatW = (c) => (c.back ? 18 : 24), seatH = (c) => (c.back ? 34 : c.up + 28);
// between two scenes the table, what stands on it and the chairs stay, drawn
// into the room
const keptHtml = (S, D) => {
  const at2 = (x, w, h, html, name) => box(x, 0, w, h, "").replace("></div>", ` data-an="${name}">${html}</div>`);
  return (D.chairs || []).map((c) => at2(c.sx - seatW(c) / 2, seatW(c), seatH(c), seatIn(c), "kept-seat")).join("") + (D.table ? at2(D.table.l, D.table.w, TOP, tableIn(D.table.w, D.table.cloth), "kept-table") : "") + (D.dishes || []).map((t) => pic(S[t.name], t.f, t.sx, t.up, 'data-an="kept-dish"')).join("");
};
// the scene's own furniture takes over from what was left standing
function takeOver(X) {
  const D = X.st.D;
  if (!D.table && !D.chairs) return;
  X.took = true;
  X.had = D.dishes || [];
  X.hadSeats = D.chairs || [];
  D.table = D.chairs = D.dishes = undefined;
  X.st.paint();
}
// what stood there and is not used again goes softly
function clearLeft(X) {
  for (const t of X.had || []) if (!t.used) { const el = put(X, t.name, t.sx, t.up, t.f, 3); X.loose.pop(); X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()); }
  X.had = [];
}
// a scene that begins again from the start: what lies on the table fades out first
async function softly(X, what) {
  const room = roomEl(X), D = X.st.D;
  if (!D.table && !D.dishes) return;
  const old = room ? [...room.querySelectorAll(what)] : [];
  for (const el of old) X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" });
  if (old.length) await wait(X, 850);
  D.dishes = [];
  if (D.table && /cloth/.test(what)) D.table.cloth = false;
}
function tableEl(X, l, r, cloth = true) {
  takeOver(X);
  const w = r - l, el = piece(X, "table", l, w, TOP, tableIn(w, cloth), 2, 0, X.took ? 0 : 600);
  el.w = w;
  X.table = { l, w, cloth };
  return el;
}
// a chair: the back behind whoever sits, the seat, two legs and a rung
const chair = (X, sx, d, up = 10, rung = false) => {
  takeOver(X);
  (X.chairs || (X.chairs = [])).push({ sx, d, up, rung });
  return piece(X, "seat", sx - 12, 24, up + 28, chairIn(d, up, rung), 0, 0, X.took ? 0 : 600);
};
const chairBack = (X, sx) => {
  takeOver(X);
  const c = { sx, back: 1 }, stood = (X.hadSeats || []).some((o) => o.back && Math.abs(o.sx - sx) < 2);
  (X.chairs || (X.chairs = [])).push(c);
  return piece(X, "seat", sx - 9, 18, 34, backIn(), 0, 0, stood ? 0 : 600);
};
// a low stool under the small one, so that he is as tall as the table
const stool = (X, sx, up) => piece(X, "stool", sx - 11, 22, up, box(2, 0, 3, up - 3, "background:#6a4226") + box(17, 0, 3, up - 3, "background:#6a4226") + box(0, up - 4, 22, 4, "background:#a7663f;border:1px solid #5a3018"), 0);
// at a scene's end the people fade with what they hold; the table stays before
// them until they are gone, and only then is it drawn into the room, with the
// chairs, the dishes and the suitcase
async function curtain(X) {
  X.over = true;
  const D = X.st.D, on = (el) => el.dataset.pm === "bowl" && !el.held && X.table && el.at[1] < TOP;
  const kept = X.st.card ? X.loose.filter((el) => el.isConnected && (el.keep || on(el) || el.dataset.an === "table" || el.dataset.an === "seat")) : [];
  for (const el of X.loose) if (el.isConnected && !kept.includes(el)) X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 650, fill: "forwards" });
  for (const a of X.C.actors) if (+a.el.sq.style.opacity !== 0) X.run.fx(a.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: 650, fill: "forwards" });
  // (the room on its card stays: the next sequence plays in it)
  if (!X.st.card && X.st.el && X.st.el.isConnected) X.run.fx(X.st.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
  const ok = await $(X.C.wait(720));
  if (kept.length) {
    // (the cloth may have been laid on the table since it was put there)
    if (X.table) X.table.cloth = X.table.cloth || !!X.run.stage.querySelector('[data-pm="cloth"]');
    Object.assign(D, { table: X.table, chairs: X.chairs, dishes: kept.filter((el) => el.sp && el.dataset.pm !== "suitcase").map((el) => ({ name: el.dataset.pm, f: el.count || 0, sx: el.at[0], up: el.at[1] })) });
    if (kept.some((el) => el.dataset.pm === "suitcase")) D.case = true;
    X.st.paint();
    for (const el of kept) el.remove();
  }
  return ok;
}
// a thing that stands on the table, and stays there when the scene ends
function dish(X, name, sx, up, f = 0) {
  const was = (X.had || []).find((t) => !t.used && t.name === name && Math.abs(t.sx - sx) < 3 && Math.abs(t.up - up) < 3);
  if (was) was.used = true;
  const el = put(X, name, sx, up, f, 3, was ? 0 : 600);
  el.keep = true;
  return el;
}
const DOGF = { sleep: 0, stand: 2, down: 4, sit: 6, sitUp: 7 };
const dogEl = (X, sx, f = 0, z = 3) => put(X, "dog", sx, 0, f, z, 500);
const dogPose = (X, el, f) => setFrame(el, X.T.dog, f + (el.left ? 8 : 0));
const breatheDog = (X, el) => { follow(X.run, el, () => { dogPose(X, el, Math.floor(performance.now() / 1200) % 2); return !X.over; }, 600).catch(() => {}); };
async function trot(X, el, sx, ms, base = 2) {
  if (Math.abs(sx - el.at[0]) > 1) el.left = sx < el.at[0];
  let on = true;
  const legs = safe(async () => { for (let i = 0; on && !X.over; i++) { dogPose(X, el, base + (i % 2)); if (!(await X.C.wait(220))) return; } });
  await slide(X, el, sx, 0, ms);
  on = false;
  dogPose(X, el, base);
  await legs;
}
// the room's own box on the page
const roomEl = (X) => { const d = X.st.decor; if (!d) return X.st.el; const b = d.dead ? null : boxesOf(d)[0]; return b ? b.el : null; };
// the long hand on a mark
function setMinute(X, deg) {
  X.st.D.minute = deg;
  const r = roomEl(X), m = r && r.querySelector('[data-an="minute"]');
  if (m) { m.setAttribute("transform", `rotate(${deg} 13 13)`); m.closest("svg").dataset.minute = deg; }
}
// the street door swings open, or shut (in the heat it stands open)
function open(X, v) {
  const st = X.st, D = st.D, want = !!(v || X.P.hot), swing = (a, b) => {
    const r = roomEl(X), p = r && r.querySelector('[data-an="panel"]');
    if (p) X.run.fx(p, [{ transform: `scaleX(${a})` }, { transform: `scaleX(${b})` }], { duration: 340, easing: "ease-in-out", fill: "forwards" });
  };
  const n = (st.swings = (st.swings || 0) + 1);
  if (!!D.open === want) return;
  if (want) { D.open = true; st.paint(); return swing(1, 0.2); }
  swing(0.2, 1);
  safe(async () => { if ((await X.C.wait(340)) && st.swings === n) { D.open = false; st.paint(); } });
}
// somebody opens it or shuts it: up to it, a hand on it, and only then it moves
const doorStand = (X, v) => X.Q.door - (v ? 23 : 17);
async function byHand(X, a, v, name = "stand", hand = "reach") {
  if (X.P.hot) return;
  await go(X, a, doorStand(X, v), name, 34);
  if (a.d < 0) await turn(X, a, 1, name);
  pose(X, a, hand, 1);
  await wait(X, 260);
  a.el.dataset.door = v ? "opens" : "shuts";
  open(X, v);
  await wait(X, 420);
  delete a.el.dataset.door;
  pose(X, a, name, 1);
}
// Past a door's jamb, or the room's end: what moves from x0 to x1 (middles) is
// cut at `edge` bit by bit, solid all the way; nobody fades before a wall.
// beyond: the side that hides it (1: right of the edge, -1: left of it)
function cutAt(X, el, w, x0, x1, ms, edge, beyond) {
  const hide = (x) => Math.max(0, Math.round(beyond > 0 ? x + w / 2 - edge : edge - x + w / 2)), cut = (x) => (beyond > 0 ? `inset(-60px ${hide(x)}px -20px -40px)` : `inset(-60px -40px -20px ${hide(x)}px)`);
  const meet = edge - (beyond * w) / 2, u = (meet - x0) / (x1 - x0), kf = [{ clipPath: cut(x0) }, { clipPath: cut(x1) }];
  if (u > 0 && u < 1) kf.splice(1, 0, { clipPath: cut(meet), offset: u });
  X.run.fx(el, kf, { duration: ms, fill: "forwards" });
}
const HALF = 18;
// in at the street door from behind its right jamb
async function outOfDoor(X, a, sx, name = "stand", speed = a.speed) {
  const jx = X.Q.door + 13;
  X.C.place(a, at(X, jx + HALF), X.st.y, -1);
  a.el.sq.style.opacity = 1;
  cutAt(X, a.el.sq, a.w, jx + HALF, sx, (Math.abs(jx + HALF - sx) / speed) * 1000, jx, 1);
  return go(X, a, sx, name, speed);
}
// out of the back doorway from behind its left jamb; on a smaller card in from
// beyond the room's left end
const backX = (X) => (X.Q.jamb != null ? X.Q.jamb - 13 : 0);
async function inFromBack(X, a, sx, name = "stand", speed = a.speed, up = 0, el = null) {
  const e = backX(X), x0 = e - HALF, ms = (Math.abs(sx - x0) / speed) * 1000;
  X.C.place(a, at(X, x0), X.st.y - up, 1);
  a.el.sq.style.opacity = 1;
  cutAt(X, a.el.sq, a.w, x0, sx, ms, e, -1);
  if (el) { const dx = el.at[0] - x0; cutAt(X, el, el.sp.w, x0 + dx, sx + dx, ms, e, -1); slide(X, el, sx + dx, el.at[1], ms).catch(() => {}); }
  return go(X, a, sx, name, speed);
}
// out the same way
async function outAtBack(X, a, name = "stand", speed = a.speed) {
  const e = backX(X), x1 = e - HALF, x0 = px(X, a);
  if (a.d > 0) await turn(X, a, -1, name);
  cutAt(X, a.el.sq, a.w, x0, x1, (Math.abs(x1 - x0) / speed) * 1000, e, -1);
  await go(X, a, x1, name, speed);
  a.el.sq.style.opacity = 0;
}
// a thing carried in both hands goes with whoever carries it
const LOAD_X = { clayPot: 16, stack: 17, tray: 24 };
const loadAt = (X, a, name) => [px(X, a) + a.d * LOAD_X[name], handAt(X, a, "carry")[1] - (name === "tray" ? 6 : 2)];
async function carryTo(X, a, el, sx, speed = a.speed, name = "carry") {
  const d = Math.sign(sx - px(X, a)) || a.d;
  if (d !== a.d) { const k = el.at[1]; await Promise.all([turn(X, a, d, name), slide(X, el, px(X, a) + d * LOAD_X[el.dataset.pm], k, 170)]); }
  const dx = sx - px(X, a), ms = (Math.abs(dx) / speed) * 1000;
  if (ms < 30) return true;
  await Promise.all([go(X, a, sx, name, speed), slide(X, el, el.at[0] + dx, el.at[1], ms)]);
  return true;
}
const mark = (X, k, v) => { X.run.stage.dataset[k] = v; };

const upOf = (who, low) => (low ? 0 : who === "girl" ? 12 : who === "brother" ? 16 : 6);
// the family at the table: where each stands, which way it looks, what it stands on
function place(X, who, x) {
  const d = facing(who, X.st.W, X.low);
  // (behind the table everybody stands a little up, the children on more)
  return { who, x, d, up: upOf(who, X.low) };
}
const family = (X) => X.Q.cast.map(([who, x]) => place(X, who, x));
// a bowl in the hand: under the chin, before the chest or at its side; who
// holds it how (the small one always at his side, to count in it)
const bowlSpot = (X, a) => { const [dx, up] = bowlAt(PEOPLE[a.who].kind, a.chest); return [px(X, a) + a.d * dx, X.st.y - a.y + up]; };
// and where it stands on the table
const tableSpot = (X, a) => [X.Q.size === "narrow" ? a.sx0 + a.d * 14 : a.sx0, TOP - 2];
const atChest = (X, who) => !X.low && X.Q.size !== "narrow" && who !== "brother";
const setCount = (X, el, n, how = el.how || "stand") => {
  const f = how === "tilt" ? (el.toward > 0 ? "tiltL" : "tiltR") : how;
  el.count = n;
  el.how = how;
  el.dataset.count = n;
  el.dataset.how = how;
  setFrame(el, X.T.bowl, BOWL_HOW[f] + n);
};
// who stands at the table or in the row, each with a bowl: in the hand, or (down) before them
function standRound(X, name = "hold0", n = 12, down = false) {
  const M = {};
  for (const m of family(X)) {
    if (m.who === "brother" && m.up) stool(X, m.x, m.up);
    const a = (M[m.who] = stand(X, m.who, m.x, "stand", m.d, m.up));
    a.sx0 = m.x;
    a.chest = atChest(X, m.who);
    if (n == null) continue;
    a.bowl = down ? dish(X, "bowl", ...tableSpot(X, a)) : put(X, "bowl", ...bowlSpot(X, a), 0, 4, 600);
    a.bowl.toward = a.d;
    setCount(X, a.bowl, n, down ? "stand" : "held");
    if (!down) pose(X, a, name);
  }
  return M;
}
// up from the table into the hands, and down again
async function takeUp(X, a, ms = 450) {
  a.bowl.keep = false;
  a.bowl.style.zIndex = 4;
  setCount(X, a.bowl, a.bowl.count, "held");
  pose(X, a, "hold0");
  await slide(X, a.bowl, ...bowlSpot(X, a), ms);
}
async function setDown(X, a, name = "stand", ms = 400) {
  await slide(X, a.bowl, ...tableSpot(X, a), ms);
  a.bowl.keep = true;
  a.bowl.style.zIndex = 3;
  setCount(X, a.bowl, a.bowl.count, "stand");
  pose(X, a, name);
}
const SEATS_AT = (X) => [...X.Q.cast.map(([, x]) => x), ...(X.Q.size === "full" ? X.Q.spares : [])];
// the long table as it stands all night: one length, in one place, the pot, the
// chairs; the bowls of those who are not here (n grapes in each)
function laid(X, n, cloth = true) {
  const [l, r] = X.Q.table;
  takeOver(X);
  if (X.Q.size !== "narrow") for (const x of SEATS_AT(X)) chairBack(X, x);
  const t = tableEl(X, l, r, cloth);
  X.spares = [];
  if (X.Q.size !== "narrow" && cloth) dish(X, "clayPot", X.Q.pot, TOP - 2);
  if (n != null) for (const x of X.Q.spares) { const b = dish(X, "bowl", x, TOP - 2); setCount(X, b, n); b.dataset.spare = "1"; X.spares.push(b); }
  return t;
}
const leaning = (X) => put(X, "broomLean", X.Q.jamb != null ? X.Q.jamb + 4 : 14, 0, 0, 0, 600);

// ---- the scenes
async function roomBefore(X) {
  const { Q } = X;
  if (Q.size !== "narrow") { laid(X, null, false); leaning(X); }
  const d = dogEl(X, Q.size === "narrow" ? X.st.W / 2 : Q.clock + 6, 0, 1);
  breatheDog(X, d);
  await wait(X, 7400);
  return curtain(X);
}
async function roomAfter(X) {
  const { Q, st } = X, narrow = Q.size === "narrow";
  laid(X, null);
  for (const x of Q.spots) setCount(X, dish(X, "bowl", x, TOP - 2), 0);
  // (the grape lies under the brother's chair, where the table leaves the floor free)
  const gx = narrow ? 78 : Q.cast.find(([n]) => n === "brother")[1] - 8;
  const grape = put(X, "grape", gx, 0, 0, 4, 600), home = narrow ? 24 : Math.max(24, gx - 70);
  const d = dogEl(X, home, DOGF.stand, 3);
  await wait(X, 1600);
  await trot(X, d, gx - 24, narrow ? 700 : 1300);
  dogPose(X, d, DOGF.down);
  await wait(X, 1100);
  // one roll with its nose
  await Promise.all([slide(X, d, gx - 14, 0, 500), slide(X, grape, gx + 12, 0, 600)]);
  mark(X, "anRolled", 1);
  await wait(X, 700);
  dogPose(X, d, DOGF.stand);
  await wait(X, 500);
  await trot(X, d, home, 1200);
  dogPose(X, d, DOGF.sleep);
  breatheDog(X, d);
  await wait(X, 900);
  return curtain(X);
}

// ---- the sweeping: every stroke goes towards the door (never back)
const DUSTS = ["dust", "dust1", "dust2", "dust3", "dust4"];
const tipOf = (X, a) => px(X, a) + 30;
function drift(X, sx, size) {
  const el = put(X, DUSTS[size], sx, 0, 0, 5, 400);
  el.size = size;
  return el;
}
function grow(X, el, size) {
  if (el.size === size) return;
  el.size = size;
  const sp = X.T[DUSTS[size]];
  el.sp = sp;
  el.dataset.pm = DUSTS[size];
  el.style.width = `${sp.w}px`;
  el.style.height = `${sp.h}px`;
  el.innerHTML = frameHtml(sp, 0, 0, 0);
  el.style.transform = propAt(X, el, ...el.at);
}
// strokes until she stands at `to`: back, middle, forward on the floor, then
// lifted to start again; the drift only ever moves on ahead
async function sweepTo(X, a, dust, to, step = 4, ms = 170, each) {
  for (let i = 0; px(X, a) < to; i++) {
    const k = i % 4, x = k === 3 ? px(X, a) : Math.min(to, px(X, a) + step);
    X.C.place(a, at(X, x), a.y, 1);
    pose(X, a, `sweep${k}${i % 2 ? ".w" : ".w2"}`, 1);
    if (dust && (k === 1 || k === 2)) {
      const dx = Math.max(dust.at[0], x + [18, 24, 30][k] + dust.sp.w / 2 - 4);
      dust.at = [dx, 0];
      dust.style.transform = propAt(X, dust, dx, 0);
    }
    if (each) each(x, k);
    await wait(X, ms);
  }
  pose(X, a, "sweep2", 1);
}
async function sweep(X) {
  const { Q, st } = X, full = Q.size === "full", narrow = Q.size === "narrow";
  // (a narrow card has no room for the dog, the narrowest none for the girl)
  const girlToo = !narrow || st.W >= CASE_MIN;
  const from = full ? Q.jamb + 4 : narrow ? 26 : 64, to = full ? from + 64 : narrow ? Q.door - (girlToo ? 68 : 50) : Math.max(from + 24, Q.door - 84);
  const mom = stand(X, "mother", from, "sweep0", 1);
  let boy = null, gran = null;
  if (full) {
    // (they sit ahead of where the drift will stop)
    const bx = to + 50, gx = to + 86;
    chair(X, bx, -1, 10, true); chair(X, gx, -1, 10, true);
    boy = stand(X, "brother", bx, "sit", -1, 10);
    gran = stand(X, "grandma", gx, "sitWash", -1, 8);
  }
  const dust = drift(X, from + 36, 0), d = narrow ? null : dogEl(X, full ? from - 34 : 24, DOGF.down, 3);
  await wait(X, 800);
  let lifted = false, washed = 0;
  const dogs = d && safe(async () => {
    await trot(X, d, from - 20, 2600, 4);
    await wait(X, 600);
    // it sneezes: the head jerks up and down, a little cloud at its nose
    for (const f of [2, 4, 2]) { dogPose(X, d, f); await wait(X, f === 2 ? 220 : 120); }
    puff(X, d.at[0] + 22, 14, 1);
    mark(X, "anSneeze", 1);
    dogPose(X, d, DOGF.down);
    await wait(X, 500);
    await trot(X, d, to - 44, full ? 3000 : 1400, 4);
  });
  await sweepTo(X, mom, dust, to, full ? 4 : 2, full ? 210 : 190, (x, k) => {
    grow(X, dust, Math.min(2, Math.floor(((x - from) / (to - from)) * 3)));
    if (!full) return;
    if (!lifted && x + 30 > px(X, boy) - 30) { lifted = true; pose(X, boy, "sitLift", -1); pose(X, gran, "sitWashUp", -1); mark(X, "anLifted", 1); }
    else if (!lifted && !(washed++ % 5)) pose(X, gran, gran.pose === "sitWash" ? "sitWashUp" : "sitWash", -1);
  });
  grow(X, dust, 2);
  if (full) { pose(X, boy, "sitLiftSmile", -1); }
  await wait(X, full ? 1600 : 700);
  await dogs;
  if (!girlToo) {
    // she sets the broom upright and looks back over the clean floor
    await turn(X, mom, -1, "uprightDown");
    await wait(X, 1800);
    pose(X, mom, "uprightSmile", -1);
    await wait(X, 2600);
    return curtain(X);
  }
  // the dog trots out through the back doorway, bit by bit behind its jamb
  if (d) {
    const x = d.at[0], e = backX(X), x1 = e - 22, ms = (x - x1) * 16;
    cutAt(X, d, d.sp.w, x, x1, ms, e, -1);
    await trot(X, d, x1, ms, 2);
    d.style.visibility = "hidden";
  }
  // she hands the broom to the girl, who comes from the back of the house: the
  // broom stands still while two hands are on it, then one lets go
  await turn(X, mom, -1, "upright");
  const mx = px(X, mom), girl = actor(X, "girl", 44);
  girl.el.style.zIndex = 2;
  await inFromBack(X, girl, mx - 31, "stand", 44);
  pose(X, girl, "reach", 1);
  mark(X, "anBoth", 1);
  await wait(X, 700);
  pose(X, girl, "upright", 1);
  pose(X, mom, "reach", -1);
  await wait(X, 500);
  pose(X, mom, "smile", -1);
  mark(X, "anHanded", 1);
  await wait(X, 500);
  // and she goes on with it, up to the drift, where her mother makes room for her
  girl.el.style.zIndex = 3;
  await Promise.all([go(X, girl, dust.at[0] - dust.sp.w / 2 - 18, "upright", 34), (async () => { await wait(X, 250); await go(X, mom, mx - 30, "stand", 30); await turn(X, mom, 1, "smile"); })()]);
  pose(X, girl, "sweep0", 1);
  await wait(X, 1700);
  return curtain(X);
}
async function sweepOut(X) {
  const { Q, P, st } = X, door = Q.door, thresh = door - 16;
  const from = Math.max(26, thresh - (Q.size === "full" ? 120 : 90)), inside = thresh - 30;
  const girl = stand(X, "girl", from, "sweep0", 1);
  // (the dog keeps behind the girl; where it would stand on her feet it stays away)
  const d = from >= 60 ? dogEl(X, from - 40, DOGF.stand, 0) : null;
  const dust = drift(X, from + 38, 2);
  await wait(X, 700);
  const follow1 = d && trot(X, d, inside - 60, 4000);
  await sweepTo(X, girl, dust, inside - 8, Q.size === "narrow" ? 2 : 4, 190);
  await follow1;
  if (P.storm) {
    // the door is opened only now: up to it, a hand on it, and back to the drift
    girl.el.style.zIndex = 6;
    await byHand(X, girl, true, "upright", "doorBroom");
    await go(X, girl, inside - 8, "upright", 40);
    await turn(X, girl, 1, "sweep0");
    girl.el.style.zIndex = 1;
  }
  grow(X, dust, 3);
  await sweepTo(X, girl, dust, inside, 3, 190);
  // one last long stroke: over the threshold, onto the step
  const last = async () => {
    pose(X, girl, "sweep0", 1);
    await wait(X, 450);
    pose(X, girl, "sweep2", 1);
    await slide(X, dust, door - 2, 5, 350);
  };
  await last();
  mark(X, "anOver", 1);
  await wait(X, 700);
  if (P.wind) {
    // the wind brings it back in, low and loose, down to the floor before her:
    // she steps back, the broom lifted, and sweeps it out a second time
    const back = (async () => { for (let i = 1; i <= 4; i++) { X.C.place(girl, at(X, inside - 7 * i), girl.y, 1); pose(X, girl, `sweep3${i % 2 ? ".w" : ".w2"}`, 1); await wait(X, 170); } })();
    await wait(X, 340);
    grow(X, dust, 4);
    await slide(X, dust, thresh - 20, 0, 800);
    await back;
    mark(X, "anBack", 1);
    pose(X, girl, "sweep0", 1);
    await wait(X, 900);
    await sweepTo(X, girl, dust, inside, 4, 170);
    await last();
    await wait(X, 200);
  }
  // off the step into the street beyond, smaller and gone
  if (P.snow) put(X, "fan", door + 4, 0, 0, 0, 300);
  const ms = P.rain ? 250 : 800, tr = propAt(X, dust, door, 5), far = `${propAt(X, dust, door, 11)} scale(.45)`;
  dust.style.transformOrigin = "50% 100%";
  await Promise.all([$(X.C.move(dust, [{ transform: tr }, { transform: far }], ms)), $(X.C.move(dust, [{ opacity: 1 }, { opacity: 0 }], ms))]);
  dust.style.visibility = "hidden";
  mark(X, "anGone", 1);
  if (!P.rain && !P.storm && !P.wind) {
    // she steps out onto the step, the broom upright, and looks back at the floor
    await go(X, girl, door - 6, "upright", 30);
    girl.el.style.zIndex = 3;
    X.C.place(girl, girl.x, st.y - 4, 1);
    await turn(X, girl, -1, "uprightDown");
    mark(X, "anStep", 1);
    safe(() => breathes(X, girl));
    await wait(X, 2000);
    pose(X, girl, "uprightSmile", -1);
    await wait(X, 600);
    // she comes in, and the dog slips out behind her
    X.C.place(girl, girl.x, st.y, -1);
    await go(X, girl, door - 40, "upright", 30);
  }
  girl.el.style.zIndex = 2;
  const out = d && !P.storm && !P.hot, jx = door + 13, away = jx + 24;
  const past = (x0, x1, ms) => { cutAt(X, d, d.sp.w, x0, x1, ms, jx, 1); return trot(X, d, x1, ms); };
  await turn(X, girl, 1, "upright");
  if (out) {
    // (out at the door and round its jamb)
    await past(d.at[0], away, 1500);
    d.style.visibility = "hidden";
    mark(X, "anDogOut", 1);
  }
  await wait(X, 200);
  await byHand(X, girl, false, "upright", "doorBroom");
  mark(X, "anShut", 1);
  if (out) {
    // the dog scratches at the shut door and is let in
    await wait(X, 400);
    await go(X, girl, door - 34, "upright", 34);
    await turn(X, girl, 1, "upright");
    // (claw marks at the foot of the door, one after another)
    const claws = [];
    for (let i = 0; i < 4; i++) {
      claws.push(piece(X, "claws", door - 12 + (i % 2) * 10, 10, 12, [0, 4, 8].map((x) => box(x, 0, 2, 12, "background:#f4f2ea;border:1px solid #3a2616;transform:skewX(-20deg)")).join(""), 1, 8 + (i % 3) * 4));
      await wait(X, 320);
      claws[i].style.visibility = i < 3 ? "hidden" : "visible";
    }
    mark(X, "anScratch", 1);
    await wait(X, 400);
    for (const c of claws) c.remove();
    await byHand(X, girl, true, "upright", "doorBroom");
    await go(X, girl, door - 36, "upright", 40);
    d.style.visibility = "visible";
    d.left = true;
    d.style.zIndex = 3;
    await past(away, Math.max(24, door - 96), 1700);
    dogPose(X, d, DOGF.sit);
    await byHand(X, girl, false, "upright", "doorBroom");
    await turn(X, girl, -1, "uprightSmile");
  } else {
    await wait(X, 600);
    await turn(X, girl, -1, "uprightSmile");
    await wait(X, 1200);
  }
  await wait(X, 900);
  return curtain(X);
}
// one row of cards, no cards, a narrow phone: the whole width of the screen
async function sweepLow(X) {
  const { st } = X, girlToo = X.scene === "sweep-out";
  const a = actor(X, girlToo ? "girl" : "mother", 40);
  X.C.place(a, at(X, 44), st.y, 1);
  pose(X, a, "sweep0", 1);
  unhide(X, a, 600);
  const dust = drift(X, 80, girlToo ? 2 : 1), d = dogEl(X, 18, DOGF.stand, 3);
  const step = Math.max(5, Math.round(st.W / 90));
  let i = 0;
  // (off the screen's edge, the dust ahead of her and the dog behind)
  await sweepTo(X, a, dust, st.W + 60, step, 180, (x) => {
    d.style.transform = propAt(X, d, x - 34, 0);
    d.at = [x - 34, 0];
    dogPose(X, d, 2 + (i++ % 2));
  });
  await wait(X, 300);
  return curtain(X);
}

// ---- the grapes are washed and counted into bowls
// how many trips of a hand fill a bowl, a few grapes at a time
const TRIPS = 3;
async function grapesCount(X) {
  const { Q, st } = X, narrow = Q.size === "narrow", [l, r] = Q.table;
  // (begun again: the full bowls go softly, and the children start with empty ones)
  if (X.again) await softly(X, '[data-an="kept-dish"]');
  const t = tableEl(X, l, r), gx = Math.max(18, l + 8);
  // seven bowls in a row, empty; the girl has the left ones, her brother the right ones
  const n = narrow ? 2 : 7, x1 = l + (Q.size === "full" ? 62 : 56), x2 = r - 12, bowls = [];
  for (let i = 0; i < n; i++) { const b = dish(X, "bowl", narrow ? Q.spots[i] : Math.round(x1 + ((x2 - x1) * i) / (n - 1)), TOP - 2); setCount(X, b, 0); bowls.push(b); }
  clearLeft(X);
  const G = narrow ? [0] : [0, 1, 2, 3], B = narrow ? [1] : [6, 5, 4], sx = (i) => bowls[i].at[0];
  // (the small one on a bench as long as his way)
  const last = sx(B[B.length - 1]) + 14, first = Math.min(st.W - 12, sx(B[0]) + 14);
  piece(X, "stool", last - 11, first - last + 22, 20, box(2, 0, 3, 17, "background:#6a4226") + box(first - last + 17, 0, 3, 17, "background:#6a4226") + box(0, 16, first - last + 22, 4, "background:#a7663f;border:1px solid #5a3018"), 0);
  const girl = stand(X, "girl", sx(0) - 14, "pick3", 1, 14), boy = stand(X, "brother", first, "pick3", -1, 20);
  let gran = null;
  if (!narrow) {
    gran = stand(X, "grandma", gx, "washA", 1, 8);
    const [wx, wup] = handAt(X, gran, "washA", 1), bx = wx - 4;
    // the water from the colander falls into a basin under it
    put(X, "basin", bx, TOP - 2, 0, 3, 600);
    safe(async () => {
      for (let i = 0; !X.over; i++) {
        pose(X, gran, i % 4 < 2 ? "washA" : "washB", 1);
        const el = put(X, "drop", bx - 6 + (i % 3) * 5, wup - 6, 0, 2);
        X.run.fx(el, [{ transform: propAt(X, el, el.at[0], wup - 6) }, { transform: propAt(X, el, el.at[0], TOP) }], { duration: 300, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
        if (!(await X.C.wait(360))) return;
      }
    });
  }
  await wait(X, 700);
  // grape by grape off the bunch into the bowl, bowl after bowl; the bunch is
  // used up with the last one
  const fill = async (a, list, d) => {
    for (const [k, i] of list.entries()) {
      const size = Math.max(1, 3 - Math.floor((k * 3) / list.length));
      if (Math.abs(sx(i) - d * 14 - px(X, a)) > 1) { X.C.pose(a, frameOf(`pick${size}`), a.d); await $(X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, at(X, sx(i) - d * 14), a.y)], 320)); X.C.place(a, at(X, sx(i) - d * 14), a.y, d); }
      for (let t2 = 1; t2 <= TRIPS; t2++) {
        pose(X, a, `pick${size}`);
        await wait(X, 260);
        const end = k === list.length - 1 && t2 === TRIPS;
        pose(X, a, end ? "put0" : `put${size}`);
        await wait(X, 170);
        setCount(X, bowls[i], (t2 * 12) / TRIPS);
        pose(X, a, end ? "reach" : `put${size}`);
        await wait(X, 130);
      }
    }
    pose(X, a, "lookDown");
  };
  await Promise.all([fill(girl, G, 1), fill(boy, B, -1)]);
  mark(X, "anFilled", 1);
  // he counts on his fingers, runs out at ten, looks at his sister
  pose(X, girl, "smile", 1);
  pose(X, boy, "count", -1);
  const fingers = (a, k, side) => {
    const [dx, up] = handOf(PEOPLE[a.who].kind, POSES.count), el = put(X, "fingers", px(X, a) + (side > 0 ? a.d * dx : -a.d * (dx + 4)), X.st.y - a.y + up - 2, k - 1, 5);
    el.dataset.an = "fingers";
    el.dataset.n = k;
    return el;
  };
  let left = null, right = null;
  for (let k = 1; k <= 10; k++) {
    if (k <= 5) { if (left) left.remove(); left = fingers(boy, k, -1); }
    else { if (right) right.remove(); right = fingers(boy, k - 5, 1); }
    await wait(X, 330);
  }
  mark(X, "anTen", 1);
  await wait(X, 400);
  pose(X, boy, "countTurn", -1);
  await wait(X, 800);
  pose(X, girl, "show", 1);
  const two = fingers(girl, 2, 1);
  mark(X, "anTwo", 1);
  await wait(X, 2000);
  for (const h of [left, right, two]) h.remove();
  pose(X, girl, "smile", 1); pose(X, boy, "smile", -1);
  await wait(X, 600);
  return curtain(X);
}

// ---- the table is laid
async function setTable(X) {
  const { Q, st } = X, full = Q.size === "full";
  if (Q.size === "narrow") return quiet(X, 12, 10000);
  const [l, r] = Q.table, again = X.again;
  // (begun again: the cloth and what stands on it go softly, and it is all laid once more; the suitcase stays)
  if (again) await softly(X, '[data-an="kept-dish"], [data-pm="cloth"]');
  takeOver(X);
  for (const x of SEATS_AT(X)) chairBack(X, x);
  const bare = tableEl(X, l, r, false), mid = Math.round((l + r) / 2);
  const girl = stand(X, GIRL.name, mid - 32, "place", 1, 12), other = full ? stand(X, "mother", mid + 32, "place", -1, 6) : stand(X, "brother", mid + 32, "place", -1, 16);
  await wait(X, 600);
  // the cloth opens between their hands, from the middle outwards
  const sheet = document.createElement("div");
  sheet.dataset.pm = "sheet";
  sheet.dataset.an = "prop";
  if (!st.card) sheet.dataset.sfFixed = "";
  sheet.style.cssText = `position:absolute;left:0;top:0;width:${bare.w}px;height:7px;box-sizing:border-box;background:#f4f2ea;border:1px solid #8aa0c4;z-index:4;transform-origin:50% 50%`;
  const span = (k) => `translate(${Math.round(at(X, l))}px,${Math.round(st.y - TOP - 2)}px) scaleX(${k})`;
  sheet.style.transform = span(0.2);
  X.run.stage.appendChild(sheet);
  X.loose.push(sheet);
  await $(X.C.move(sheet, [{ transform: span(0.2) }, { transform: span(1) }], 1000));
  sheet.style.transform = span(1);
  bare.insertAdjacentHTML("beforeend", clothHtml(bare.w));
  sheet.remove();
  pose(X, girl, "smile"); pose(X, other, "stand");
  // the pot comes in from the back of the house in the grandmother's hands, then
  // the seven bowls on two trays; each is set down by a hand from above its place,
  // and the trays go out again
  const gran = actor(X, "grandma", 60), e = backX(X);
  const load = (a, name, up, f = 0) => {
    X.C.place(a, at(X, e - HALF), st.y - up, 1);
    return put(X, name, ...loadAt(X, a, name), f, name === "tray" ? 5 : 4);
  };
  const pots = (async () => {
    const pot = load(gran, "clayPot", 6);
    await inFromBack(X, gran, Q.pot - 16, "carry", 60, 6, pot);
    await slide(X, pot, Q.pot, TOP - 2, 300);
    pot.keep = true;
    pot.style.zIndex = 3;
    pose(X, gran, "place", 1);
    await wait(X, 200);
    await go(X, gran, full ? Q.cast[5][1] - 4 : Q.cast[3][1] - 2, "stand", 50);
    await turn(X, gran, -1, "smile");
  })();
  let set = 0;
  const trip = async (a, from, n, up) => {
    const tray = load(a, "tray", up, n), spots = Q.spots.slice(from, from + n);
    tray.dataset.left = n;
    for (const [i, x] of spots.entries()) {
      const j = 4 - n + i, dx = LOAD_X.tray - 28 + TRAY_X(j) + 7, to = Math.max(full ? Q.jamb - 4 : 14, x - dx);
      if (!i) await inFromBack(X, a, to, "carry", 80, up, tray); else await carryTo(X, a, tray, to, 80);
      const b = put(X, "bowl", px(X, a) + dx, tray.at[1] + 4, 0, 6);
      setCount(X, b, 12);
      setFrame(tray, X.T.tray, n - i - 1);
      tray.dataset.left = n - i - 1;
      await slide(X, b, x, TOP - 2, 260);
      b.style.zIndex = 3;
      b.keep = true;
      mark(X, "anBowls", ++set);
      await wait(X, 120);
    }
    // (out with the empty tray, the way it came)
    await Promise.all([turn(X, a, -1, "carry"), slide(X, tray, px(X, a) - LOAD_X.tray, tray.at[1], 170)]);
    const x0 = px(X, a), x1 = e - 34, ms = ((x0 - x1) / 90) * 1000;
    cutAt(X, tray, tray.sp.w, tray.at[0], tray.at[0] + x1 - x0, ms, e, -1);
    cutAt(X, a.el.sq, a.w, x0, x1, ms, e, -1);
    await Promise.all([go(X, a, x1, "carry", 90), slide(X, tray, tray.at[0] + x1 - x0, tray.at[1], ms)]);
    a.el.sq.style.opacity = 0;
    tray.style.visibility = "hidden";
  };
  const bowlsIn = (async () => {
    await outAtBack(X, girl, "stand", 60);
    if (full) { await wait(X, 300); await trip(actor(X, "father", 80), 4, Q.spots.length - 4, 6); await trip(girl, 0, 4, 12); } else { await trip(girl, 0, 4, 12); await trip(girl, 4, 3, 12); }
  })();
  // meanwhile somebody goes to the door
  const opener = full ? other : gran;
  const aside = (async () => { if (full) { await go(X, other, Q.spares.length ? Q.spares[0] + 2 : Q.cast[6][1], "stand", 40); await turn(X, other, -1, "smile"); } })();
  await Promise.all([pots, bowlsIn, aside]);
  safe(async () => { await inFromBack(X, girl, Q.cast[full ? 2 : 1][1], "stand", 44, 12); pose(X, girl, "smile"); });
  // the uncle is at the street door with a small suitcase: it is opened to him
  opener.el.style.zIndex = 1;
  await byHand(X, opener, true);
  await go(X, opener, l + (r - l) * (full ? 0.94 : 0.86), "stand", 44);
  await turn(X, opener, 1, "smile");
  const uncle = actor(X, "uncle", 30);
  uncle.el.style.zIndex = 3;
  if (X.P.hot) open(X, true);
  await outOfDoor(X, uncle, Q.caseX + 14, again ? "stand" : "case", 24);
  pose(X, uncle, "caseRest", -1);
  if (!again) {
    const [cx] = handAt(X, uncle, "case", -1), c = put(X, "suitcase", cx, 4, 0, 4);
    c.keep = true;
    await slide(X, c, Q.caseX, 0, 450);
  }
  mark(X, "anCase", 1);
  await wait(X, 700);
  // and he shuts it behind him
  await turn(X, uncle, 1, "stand");
  await byHand(X, uncle, false);
  await turn(X, uncle, -1, "smile");
  await wait(X, 1700);
  return curtain(X);
}

// ---- the show's last minutes of the year
// one after another they look up at the clock, at one another, into the bowl;
// the small one's finger goes over his grapes
async function quiet(X, n, ms) {
  const M = standRound(X, "hold0", n), all = Object.values(M);
  if (!X.low) laid(X, n, true);
  clearLeft(X);
  const looks = ["holdUp", "holdSmile", "holdDown", "hold0"], beat = 2200 / all.length;
  await wait(X, 700);
  for (let i = 0, t = 700; t < ms; i++, t += beat) {
    const a = all[i % all.length];
    pose(X, a, a === M.brother ? `point${i % 2}` : looks[(Math.floor(i / all.length) + (i % all.length) * 2) % 4]);
    await wait(X, beat);
  }
  return curtain(X);
}
async function waiting(X) {
  const { Q } = X;
  if (Q.size === "narrow") return quiet(X, 12, 10000);
  // the long table as it stands; who waits sits at it, a full bowl before each
  laid(X, 12);
  const cast = family(X), boyX = cast.find((m) => m.who === "brother").x, all = [];
  for (const m of cast) {
    if (m.who !== "brother") setCount(X, dish(X, "bowl", m.x, TOP - 2), 12);
    if (m.who === "brother" || m.who === "grandma") continue;
    all.push(stand(X, m.who, m.x, "sit", m.d, m.who === "girl" ? 12 : 8));
  }
  clearLeft(X);
  // the grandmother on a bench before it, the small one stretched out asleep on
  // it, his head in her lap and a hand round his bowl
  const gx = boyX - 6, seat = piece(X, "bench", gx - 12, 56, 12, box(3, 0, 4, 9, "background:#6a4226") + box(49, 0, 4, 9, "background:#6a4226") + box(0, 8, 56, 4, "background:#8a5a34;border:1px solid #4a2c16"), 3);
  const gran = stand(X, "grandma", gx, "sit", 1, 8);
  gran.el.style.zIndex = 4;
  const boy = stand(X, "brother", gx + 21, "asleep", 1, 7);
  boy.el.style.zIndex = 5;
  seat.dataset.for = "two";
  const held = put(X, "bowl", gx + 30, 11, 0, 6, 600);
  held.held = true;
  setCount(X, held, 12);
  const hand = piece(X, "hand", gx + 21, 6, 5, box(0, 0, 6, 5, "background:#b57c52;border:1px solid #3a2616;border-radius:2px"), 7, 15);
  hand.dataset.round = "bowl";
  await wait(X, 1000);
  // everybody glances at the clock, one after another; he breathes in his sleep
  safe(async () => { for (let i = 0; !X.over; i++) { bob(X.run, boy, [0, -1, 0], 1900); if (!(await X.C.wait(2000))) return; } });
  const ring = [gran, ...all];
  for (let i = 0; i < 9; i++) {
    const a = ring[i % ring.length], d = a === gran ? 1 : Math.sign(Q.clock - px(X, a)) || a.d, home = a === gran ? 1 : facing(a.who, X.st.W);
    pose(X, a, "sitUp", d);
    await wait(X, 750);
    pose(X, a, i % 3 ? "sit" : "sitSmile", home);
    await wait(X, 300);
  }
  return curtain(X);
}
async function bowlsScene(X) {
  const { Q } = X, M = {}, cast = family(X), full = Q.size === "full";
  laid(X, 12);
  for (const m of cast) {
    if (m.who === "brother") stool(X, m.x, m.up);
    const a = (M[m.who] = stand(X, m.who, m.x, m.who === "brother" ? "doze" : "stand", m.d, m.who === "brother" ? m.up - 6 : m.up));
    a.sx0 = m.x;
    a.chest = atChest(X, m.who);
    a.bowl = dish(X, "bowl", ...tableSpot(X, a));
    a.bowl.toward = a.d;
    setCount(X, a.bowl, 12);
  }
  clearLeft(X);
  // (the dog lies before the table, where there is room, and looks from one to the other)
  const d = Q.size === "narrow" ? null : dogEl(X, Math.round((Q.cast[full ? 1 : 0][1] + Q.cast[full ? 2 : 1][1]) / 2), DOGF.sit, 5), boy = M.brother;
  if (d) safe(async () => { for (let i = 0; !X.over; i++) { d.left = i % 4 > 1; dogPose(X, d, i % 2 ? DOGF.sitUp : DOGF.sit); if (!(await X.C.wait(850))) return; } });
  // the long hand steps to the next mark, to the one before the last; there it
  // trembles on the spot
  const from = X.st.D.minute == null ? 0 : MARKS.length - 1;
  setMinute(X, MARKS[from]);
  safe(async () => {
    for (let k = from, i = 0; !X.over; i++) {
      if (!(await X.C.wait(i ? 1500 : 2600))) return;
      if (k < MARKS.length - 1 && i % 2 === 0) { setMinute(X, MARKS[++k]); mark(X, "anTick", k); }
      else { setMinute(X, MARKS[k] + 5); if (!(await X.C.wait(160))) return; setMinute(X, MARKS[k]); }
    }
  });
  await wait(X, 900);
  // the small one is woken: his sister reaches over
  const waker = M.girl;
  pose(X, waker, "reach");
  await wait(X, 600);
  const up = upOf("brother", false);
  pose(X, boy, "stand");
  await heave(X, boy, boy.x, X.st.y - up, 300);
  mark(X, "anWoken", 1);
  await wait(X, 300);
  // everybody takes a bowl, one after another
  await Promise.all(Object.values(M).map(async (a, i) => { await wait(X, i * 130); await takeUp(X, a, 500); }));
  await wait(X, 400);
  // nobody speaks; heads go up to the clock one after another, he counts his
  // grapes with a finger, somebody shifts from foot to foot
  const others = Object.values(M).filter((a) => a !== boy);
  safe(async () => { for (let i = 0; !X.over && !X.down; i++) { pose(X, boy, i % 5 === 4 ? "holdUp" : `point${i % 2}`); if (!(await X.C.wait(480))) return; } });
  for (const a of others) { pose(X, a, "holdUp"); await wait(X, 420); }
  mark(X, "anLook", 1);
  const sway = (a, x) => Promise.all([X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, x, a.y)], 300), X.C.move(a.bowl, [{ transform: propAt(X, a.bowl, ...a.bowl.at) }, { transform: propAt(X, a.bowl, a.bowl.at[0] + x - a.x, a.bowl.at[1]) }], 300)]).then(() => { a.bowl.at = [a.bowl.at[0] + x - a.x, a.bowl.at[1]]; X.C.place(a, x, a.y, a.d); });
  for (let i = 0; i < 6; i++) {
    const a = others[i % others.length], b = others[(i + 1) % others.length], x = a.x;
    pose(X, b, i % 2 ? "holdDown" : "hold0");
    await sway(a, x + 3);
    await wait(X, 260);
    await sway(a, x);
    pose(X, b, "holdUp");
    await wait(X, 360);
  }
  // and down again on the table: it is not time yet
  X.down = true;
  await wait(X, 500);
  await Promise.all(Object.values(M).map(async (a, i) => { await wait(X, i * 90); await setDown(X, a); }));
  await wait(X, 300);
  return curtain(X);
}

// ---- the heart: a grape for each chime
const CHIME_MS = 1500;
async function twelve(X) {
  const { Q, st } = X, low = X.low;
  // (every bowl is full before the first chime, also those of the ones who are not here)
  if (!low) laid(X, 12);
  const M = standRound(X, "hold0", 12, !low), all = Object.values(M);
  clearLeft(X);
  const boy = M.brother, girl = M.girl, table = !low;
  await wait(X, 800);
  if (table) { await Promise.all(all.map((a) => takeUp(X, a, 500))); await wait(X, 300); }
  const cheeksOf = (a, k) => (a.who === "grandma" ? (k > 4 ? 1 : 0) : k > 6 ? 2 : k > 3 ? 1 : 0);
  const name = (a, what, k) => { const c = cheeksOf(a, k); return `${what}${c}${a.who === "father" && c && k > 4 && k < 9 ? "w" : ""}`; };
  const dec = (a, how) => setCount(X, a.bowl, Math.max(0, a.bowl.count - 1), how);
  // one grape: the hand into the bowl, which tilts a little, to the mouth, the cheek
  const eat = async (a, k) => {
    pose(X, a, name(a, "take", k));
    setCount(X, a.bowl, a.bowl.count, "tilt");
    await wait(X, 420);
    dec(a, "tilt");
    pose(X, a, name(a, "bite", k));
    await wait(X, 330);
    setCount(X, a.bowl, a.bowl.count, "held");
    await wait(X, 330);
    pose(X, a, name(a, "chew", k));
  };
  // (out of the clock to both sides at once)
  const chime = (k) => {
    mark(X, "anChime", k);
    for (const side of [1, -1]) rise(X.run, X.run.stage, X.T.chime, at(X, Q.clock + side * 20), st.y - CLOCK_Y - 5, { up: 1, ms: 1250, hold: 0.75, dx: side * 9, frame: side > 0 ? 0 : 1 });
  };
  const gx = px(X, girl);
  for (let k = 1; k <= 12; k++) {
    const t0 = performance.now();
    chime(k);
    const jobs = [];
    for (const a of all) {
      if (a === boy && k >= 9) continue;
      if (a === girl && k === 10 && table) continue;
      if (a === M.grandma && k === 12) continue;
      jobs.push(eat(a, k));
    }
    if (k === 9) {
      // the small one stops: his bowl on the table before him, a grape in each hand
      jobs.push((async () => {
        if (table) { await slide(X, boy.bowl, tableSpot(X, boy)[0] + boy.d * (Q.size === "narrow" ? 0 : 8), TOP - 2, 220); setCount(X, boy.bowl, boy.bowl.count, "stand"); boy.bowl.style.zIndex = 3; }
        dec(boy); dec(boy);
        pose(X, boy, "both");
        mark(X, "anStopped", 1);
      })());
    }
    if (k === 10 && table) {
      // his sister taps his bowl (hers down before her meanwhile), then eats hers
      jobs.push((async () => {
        const reach = boy.bowl.at[0] - gx, lean = Math.max(0, reach - 24), to = async (x, ms) => { await $(X.C.move(girl.el, [X.C.at(girl, girl.x, girl.y), X.C.at(girl, at(X, x), girl.y)], ms)); X.C.place(girl, at(X, x), girl.y, 1); };
        await setDown(X, girl, "tapB", 180);
        if (lean) await to(gx + lean, 130);
        for (let i = 0; i < 2; i++) { pose(X, girl, "tapA"); await wait(X, 190); pose(X, girl, "tapB"); await wait(X, 90); }
        mark(X, "anTapped", 1);
        if (lean) await to(gx, 130);
        await takeUp(X, girl, 150);
        dec(girl, "tilt");
        pose(X, girl, "bite2");
        await wait(X, 260);
        setCount(X, girl.bowl, girl.bowl.count, "held");
        pose(X, girl, "chew2");
      })());
    }
    if (k === 11) jobs.push((async () => { await wait(X, 300); pose(X, boy, "biteOne"); await wait(X, 600); pose(X, boy, "lastTake"); await wait(X, 300); dec(boy); })());
    if (k === 12) jobs.push((async () => { pose(X, boy, "biteTwo"); await wait(X, 500); pose(X, boy, "lastTake"); await wait(X, 300); dec(boy); pose(X, boy, "biteTwo"); await wait(X, 400); pose(X, boy, "full"); })());
    // the grandmother is a grape ahead from the fifth on
    if (k === 4 && M.grandma) jobs.push((async () => { await wait(X, 1130); pose(X, M.grandma, "take0"); await wait(X, 250); dec(M.grandma, "held"); })());
    await Promise.all(jobs);
    const left = CHIME_MS - (performance.now() - t0);
    if (left > 0) await wait(X, left);
  }
  // the uncle holds up his empty bowl upside down
  const u = M.uncle;
  for (const a of all) pose(X, a, a === boy ? "full" : "holdFull");
  if (u) {
    // (over his own head, his hand at its rim: before nobody's face)
    u.bowl.remove();
    pose(X, u, "upside");
    u.bowl = put(X, "bowlDown", px(X, u) + u.d * 3, handAt(X, u, "upside")[1] - 2, 0, 5);
    mark(X, "anUpside", 1);
  }
  // full cheeks, looking at one another; then the laughing, hands at the chin
  await wait(X, 1300);
  mark(X, "anLaugh", 1);
  const names = (a, i) => (a === boy ? (table ? "coverFree" : "cover") : a === u ? "upsideCover" : "cover") + (i % 2 ? "2" : "");
  for (let i = 0; i < 9; i++) {
    for (const [j, a] of all.entries()) pose(X, a, names(a, (i + j) % 2));
    await wait(X, 300);
  }
  if (!table) return curtain(X);
  // the bowls down on the table, his the right way up again
  if (u) { u.bowl.remove(); u.bowl = put(X, "bowl", ...bowlSpot(X, u), 0, 4); u.bowl.toward = u.d; setCount(X, u.bowl, 0, "held"); pose(X, u, "holdFull"); }
  await Promise.all(all.map((a, i) => (async () => { await wait(X, i * 80); if (a === boy) { await slide(X, a.bowl, ...tableSpot(X, a), 300); a.bowl.keep = true; pose(X, a, "smile"); } else await setDown(X, a, "smile"); })()));
  await shareOut(X, all);
  await wait(X, 600);
  return curtain(X);
}
// the grapes of those who are not here: whoever stands beside such a bowl takes
// it up, eats from it, and a neighbour's hand comes too, until it is empty
async function shareOut(X, all) {
  const jobs = new Map();
  for (const b of X.spares) { const near = all.filter((a) => a.who !== "brother").sort((p, q) => Math.abs(px(X, p) - b.at[0]) - Math.abs(px(X, q) - b.at[0]))[0]; jobs.set(near, [...(jobs.get(near) || []), b]); }
  if (!jobs.size) return;
  mark(X, "anShare", 1);
  await Promise.all([...jobs].map(async ([a, list]) => {
    const own = a.bowl, d = a.d, i = all.indexOf(a), by = all[i ? i - 1 : 1];
    for (const b of list) {
      const spot = [...b.at], side = Math.sign(b.at[0] - px(X, a)) || d;
      await turn(X, a, side, "reach");
      await wait(X, 200);
      a.bowl = b;
      b.toward = side;
      await takeUp(X, a, 350);
      const guest = by && !jobs.has(by) ? by : null;
      if (guest) pose(X, guest, "reach", Math.sign(px(X, a) - px(X, guest)));
      for (let n = 10; n >= 0; n -= 2) { pose(X, a, "take1"); await wait(X, 200); setCount(X, b, n); pose(X, a, "bite1"); await wait(X, 200); } // (one of the grapes to be seen at a time)
      if (guest) pose(X, guest, "smile", facing(guest.who, X.st.W));
      pose(X, a, "holdSmile");
      await slide(X, b, ...spot, 350);
      setCount(X, b, 0, "stand");
      b.keep = true;
      b.style.zIndex = 3;
    }
    a.bowl = own;
    await turn(X, a, d, "smile");
  }));
}

// taken up or set down in somebody's hands
async function heave(X, a, x, y, ms) {
  const from = X.C.at(a, a.x, a.y);
  a.x = x;
  a.y = y;
  await $(X.C.move(a.el, [from, X.C.at(a, x, y)], ms));
}
// ---- the embraces: two by two behind the table, the small one lifted
const armsOf = (X, one, other) => (PEOPLE[one.who].kind === "adult" && PEOPLE[other.who].kind !== "adult" && other.y === X.st.y ? "hugLow" : "hug");
// two walk up to each other, a on the left, and hold each other
async function hug(X, a, b, x) {
  await Promise.all([go(X, a, x - 9, "stand", 30), go(X, b, x + 9, "stand", 30)]);
  // (round a child standing on the floor the arms go lower: no hand over its face)
  await Promise.all([turn(X, a, 1, armsOf(X, a, b)), turn(X, b, -1, armsOf(X, b, a))]);
}
async function apart(X, a, b, x) {
  pose(X, a, "smile", 1); pose(X, b, "smile", -1);
  await wait(X, 200);
  // (a step back, still looking at each other)
  const back = (one, sx) => X.C.move(one.el, [X.C.at(one, one.x, one.y), X.C.at(one, at(X, sx), one.y)], 400).then(() => X.C.place(one, at(X, sx), one.y, one.d));
  await Promise.all([back(a, x - 13), back(b, x + 13)]);
}
const midOf = (X, a, b) => Math.round((px(X, a) + px(X, b)) / 2);
async function embrace(X) {
  const { Q, st } = X, full = Q.size === "full";
  // the long table with its seven empty bowls; everybody where they stood at the last chime
  laid(X, 0);
  const M = {};
  for (const m of family(X)) {
    if (m.who === "brother") stool(X, m.x, m.up);
    const a = (M[m.who] = stand(X, m.who, m.x, m.who === "brother" ? "full" : "smile", m.d, m.up));
    a.sx0 = m.x;
    a.home = m.x;
    setCount(X, dish(X, "bowl", ...tableSpot(X, a)), 0);
  }
  clearLeft(X);
  const { girl, brother: boy, mother, father, uncle, grandma: gr, aunt } = M;
  await wait(X, 800);
  if (Q.size === "narrow") {
    await hug(X, girl, boy, midOf(X, girl, boy));
    mark(X, "anHug", 1);
    await wait(X, 3400);
    await apart(X, girl, boy, midOf(X, girl, boy));
    for (let i = 0; i < 3; i++) { pose(X, girl, "laugh"); pose(X, boy, "smile"); await wait(X, 400); pose(X, girl, "smile"); pose(X, boy, "laugh"); await wait(X, 400); }
    return curtain(X);
  }
  // the small one is lifted, still chewing: by his father, on a smaller card by his grandmother
  const carrier = full ? father : gr, bx = boy.home;
  const first = full ? [[mother, girl, midOf(X, mother, girl) - 12], [uncle, gr, midOf(X, uncle, gr)]] : [[girl, uncle, uncle.home - 8]];
  const d = dogEl(X, full ? Q.table[0] + 10 : 24, DOGF.stand, 5);
  const dogs = safe(async () => { await trot(X, d, full ? Q.table[1] - 16 : Q.table[1] - 20, 5200); await wait(X, 500); await trot(X, d, full ? Q.table[0] + 14 : 30, 4200); dogPose(X, d, DOGF.sitUp); });
  carrier.el.style.zIndex = 1;
  const lift = (async () => {
    if (!full) await wait(X, 500);
    await go(X, carrier, bx - 13, "stand", 40);
    pose(X, carrier, "lift", 1);
    await heave(X, boy, carrier.x + 14, st.y - 24, 600);
    mark(X, "anLifted", 1);
  })();
  await Promise.all([...first.map((p) => hug(X, ...p)), lift]);
  mark(X, "anHug", 1);
  for (let i = 0; i < 6; i++) { pose(X, boy, i % 2 ? "full" : "chew2", -1); await wait(X, 400); }
  await Promise.all(first.map((p) => apart(X, ...p)));
  // he is set down, and everybody turns to the next one
  await heave(X, boy, at(X, bx), st.y - upOf("brother", false), 500);
  pose(X, boy, "smile", -1);
  pose(X, carrier, "smile", 1);
  await wait(X, 300);
  if (full) {
    await Promise.all([hug(X, girl, father, midOf(X, girl, father)), turn(X, mother, 1, "smile"), hug(X, boy, uncle, bx + 9), aunt ? hug(X, gr, aunt, midOf(X, gr, aunt)) : turn(X, gr, -1, "smile")]);
  } else await Promise.all([hug(X, carrier, boy, bx - 9), turn(X, girl, -1, "smile"), turn(X, uncle, -1, "laugh")]);
  mark(X, "anHug", 2);
  await dogs;
  mark(X, "anDog", 1);
  await wait(X, 900);
  return curtain(X);
}

// ---- the suitcase by the open door: touched, not carried out
async function suitcaseScene(X) {
  const { Q, P, st } = X;
  if (Q.size === "narrow") return slowNarrow(X);
  const ux = Q.caseX - 11;
  // (the table with its seven empty bowls stays where it stands)
  laid(X, 0);
  for (const [, x] of Q.cast) setCount(X, dish(X, "bowl", x, TOP - 2), 0);
  clearLeft(X);
  const uncle = stand(X, "uncle", ux - 12, "stand", 1);
  uncle.el.style.zIndex = 4;
  await wait(X, 800);
  if (P.storm) {
    // the door stays shut: he steps up to the window and looks out of it
    await go(X, uncle, Q.window, "stand", 20);
    await wait(X, 200);
    pose(X, uncle, "front", 1);
    await wait(X, 170);
    pose(X, uncle, "window", 1);
    mark(X, "anWindow", 1);
  } else {
    await byHand(X, uncle, true);
    await go(X, uncle, ux, "stand", 30);
    await turn(X, uncle, 1, "stand");
    // his hand on the handle, his eyes on the street
    pose(X, uncle, "caseRest", 1);
    await wait(X, 600);
    pose(X, uncle, P.clear ? "caseLook" : "caseRest", 1);
  }
  mark(X, "anOpen", P.storm ? 0 : 1);
  mark(X, "anRest", 1);
  if (!P.storm) safe(() => breathes(X, uncle, 6));
  // (she comes out of the back doorway, behind the table; on a smaller card from its left edge)
  const gran = actor(X, "grandma", 34), by = px(X, uncle) - 24;
  await inFromBack(X, gran, by, "stand", 36, 6);
  for (let i = 0; i < 3; i++) { pose(X, gran, "pat", 1); await wait(X, 380); pose(X, gran, "reach", 1); await wait(X, 250); }
  pose(X, gran, "pat", 1);
  mark(X, "anPat", 1);
  await wait(X, 900);
  pose(X, gran, "smile", 1);
  await wait(X, 300);
  await go(X, gran, Q.pot, "stand", 30);
  await turn(X, gran, 1, "smile");
  // he leaves it where it is and shuts the door
  if (P.storm) { await wait(X, 900); pose(X, uncle, "front", 1); await wait(X, 170); pose(X, uncle, "smile", -1); await wait(X, 700); } else {
    pose(X, uncle, "smile", 1);
    await wait(X, 400);
    await byHand(X, uncle, false);
    await turn(X, uncle, -1, "smile");
  }
  mark(X, "anShut", 1);
  await wait(X, 1200);
  return curtain(X);
}
// the two children on the narrowest cards, after the grapes: one last grape is
// found, looked at and eaten, and the empty bowls are carried out in one stack
async function slowNarrow(X) {
  const { Q } = X;
  laid(X, null);
  // (in the night the two bowls they ate from are still there, and she puts one into the other)
  const two = (X.had || []).some((t) => t.name === "bowl"), pair = two ? Q.spots.slice(0, 2).map((x) => { const b = dish(X, "bowl", x, TOP - 2); setCount(X, b, 0); return b; }) : [];
  let stack = two ? null : dish(X, "stack", Q.spots[0], TOP - 2);
  clearLeft(X);
  const M = standRound(X, "stand", null), { girl, brother: boy } = M;
  await wait(X, 1100);
  await turn(X, girl, 1, "lookDown");
  pose(X, boy, "grapeLook");
  mark(X, "anLastGrape", 1);
  await wait(X, 1800);
  pose(X, girl, "smile");
  await wait(X, 700);
  pose(X, boy, "grapeEat");
  await wait(X, 500);
  for (let i = 0; i < 3; i++) { pose(X, boy, "chewing"); await wait(X, 300); pose(X, boy, "smile"); await wait(X, 300); }
  if (two) {
    const [into, b] = pair;
    b.held = into.held = true;
    b.keep = into.keep = false;
    b.style.zIndex = 4;
    // (he holds it out to her, she takes it from his hand)
    await turn(X, boy, -1, "place");
    await slide(X, b, Math.round((Q.spots[0] + Q.spots[1]) / 2) + 2, TOP + 6, 450);
    pose(X, girl, "place", 1);
    await wait(X, 300);
    pose(X, boy, "smile");
    await slide(X, b, Q.spots[0], TOP + 5, 300);
    await slide(X, b, Q.spots[0], TOP, 200);
    stack = put(X, "stack", Q.spots[0], TOP - 2, 1, 3);
    for (const el of pair) el.style.visibility = "hidden";
    await wait(X, 300);
  }
  // (up from the table into her hands, and out at the room's left end with it)
  pose(X, girl, "carry", 1);
  stack.keep = false;
  stack.style.zIndex = 4;
  await slide(X, stack, ...loadAt(X, girl, "stack"), 400);
  await wait(X, 300);
  await Promise.all([turn(X, girl, -1, "carry"), slide(X, stack, px(X, girl) - LOAD_X.stack, stack.at[1], 170)]);
  const x0 = px(X, girl), x1 = -30, ms = ((x0 - x1) / 30) * 1000;
  cutAt(X, girl.el.sq, girl.w, x0, x1, ms, 0, -1);
  cutAt(X, stack, stack.sp.w, stack.at[0], stack.at[0] + x1 - x0, ms, 0, -1);
  mark(X, "anStack", 1);
  await Promise.all([go(X, girl, x1, "carry", 30), slide(X, stack, stack.at[0] + x1 - x0, stack.at[1], ms)]);
  stack.style.visibility = "hidden";
  pose(X, boy, "stand");
  await wait(X, 600);
  await inFromBack(X, girl, Q.cast[0][1], "stand", 36, upOf("girl", false));
  pose(X, girl, "smile", 1);
  pose(X, boy, "laugh");
  await wait(X, 1500);
  return curtain(X);
}

// ---- along the screen's bottom edge, where no card is wide enough for a room
// a plain wooden table and two chairs, dark enough to be seen on a white card
function lowTable(X, bowls) {
  const c = Q0(X), w = 132;
  for (const x of [-44, 0, 44]) chairBack(X, c + x);
  tableEl(X, c - w / 2, c + w / 2, false);
  if (bowls) for (let i = 0; i < 7; i++) setCount(X, dish(X, "bowl", Math.round(c - 54 + i * 18), TOP), 0);
}
const Q0 = (X) => Math.round(X.st.W / 2);
async function lowBefore(X) {
  lowTable(X, false);
  const d = dogEl(X, Q0(X), 0, 1);
  breatheDog(X, d);
  await wait(X, 9000);
  return curtain(X);
}
async function lowAfter(X) {
  lowTable(X, true);
  const c = Q0(X), gx = c + 92, grape = put(X, "grape", gx, 0, 0, 4, 600), d = dogEl(X, -24, DOGF.stand, 5);
  await wait(X, 900);
  await trot(X, d, gx - 24, ((gx - 24) / 60) * 1000);
  dogPose(X, d, DOGF.down);
  await wait(X, 1100);
  await Promise.all([slide(X, d, gx - 14, 0, 500), slide(X, grape, gx + 12, 0, 600)]);
  mark(X, "anRolled", 1);
  await wait(X, 700);
  dogPose(X, d, DOGF.sit);
  await wait(X, 1400);
  await trot(X, d, c - 24, 2200);
  dogPose(X, d, DOGF.sleep);
  breatheDog(X, d);
  await wait(X, 1800);
  return curtain(X);
}
// 1 January: the day goes by. The empty bowls are carried past in one stack, the
// children walk with the dog, the grandmother looks at a last grape and eats it,
// two talk. They look at each other, and nobody stands in a row
async function lowDay(X) {
  const { st } = X, W = st.W, k = Math.min(1, W / 390), c = Q0(X), x = (v) => c + (v - 195) * k;
  chair(X, x(318), -1, 10);
  const gran = stand(X, "grandma", x(318), "sitGrape", -1, 8);
  const father = stand(X, "father", x(70), "smile", 1), uncle = stand(X, "uncle", x(102), "stand", -1);
  const walk = async (a, from, to, speed, name) => { X.C.place(a, at(X, from), st.y, Math.sign(to - from)); a.el.sq.style.opacity = 1; a.el.style.zIndex = 3; await go(X, a, to, name || "stand", speed); };
  // (from one edge of the screen to the other: in from beyond it, and out)
  const off = 40, lo = c - innerWidth / 2 - off, hi = c + innerWidth / 2 + off, pace = Math.max(40, (hi - lo) / 11);
  const mother = actor(X, "mother", pace), girl = actor(X, "girl", pace), boy = actor(X, "brother", pace);
  const talk = safe(async () => {
    for (let i = 0; !X.over; i++) {
      pose(X, father, i % 2 ? "laugh" : "stand"); pose(X, uncle, i % 2 ? "stand" : "smile");
      if (i % 4 === 2) { pose(X, uncle, "pat"); }
      if (!(await X.C.wait(700))) return;
    }
  });
  const grape = safe(async () => {
    await wait(X, 5200);
    pose(X, gran, "sitGrapeEat", -1);
    mark(X, "anLastGrape", 1);
    await wait(X, 700);
    for (let i = 0; i < 4; i++) { pose(X, gran, "sitChew"); await wait(X, 320); pose(X, gran, "sitSmile"); await wait(X, 320); }
  });
  const bowls = (async () => {
    await wait(X, 600);
    X.C.place(mother, at(X, lo), st.y, 1);
    const stack = put(X, "stack", ...loadAt(X, mother, "stack"), 0, 4), ms = ((hi - lo) / pace) * 1000;
    mark(X, "anStack", 1);
    await Promise.all([walk(mother, lo, hi, pace, "carry"), slide(X, stack, hi + LOAD_X.stack, stack.at[1], ms)]);
  })();
  const stroll = (async () => {
    await wait(X, 2600);
    const ms = ((hi - lo) / pace) * 1000, d = dogEl(X, hi, DOGF.stand, 4);
    d.left = true;
    mark(X, "anStroll", 1);
    await Promise.all([walk(girl, hi + 34, lo - 10, pace), walk(boy, hi + 60, lo - 10, pace), trot(X, d, lo, ms)]);
  })();
  await Promise.all([bowls, stroll, grape]);
  X.talked = talk;
  await wait(X, 600);
  return curtain(X);
}
// the embraces, two by two along the edge, everybody in turn
async function lowEmbrace(X) {
  const M = {};
  for (const m of family(X)) M[m.who] = stand(X, m.who, m.x, "smile", m.d, 0);
  const { father, mother, girl, brother: boy, uncle, grandma: gr, aunt } = M;
  await wait(X, 800);
  const ps = [[father, mother], [girl, boy], [uncle, gr]].filter(([a, b]) => a && b).map(([a, b]) => [a, b, midOf(X, a, b)]);
  if (aunt) turn(X, aunt, -1, "smile").catch(() => {});
  await Promise.all(ps.map((p) => hug(X, ...p)));
  mark(X, "anHug", 1);
  await wait(X, 2400);
  await Promise.all(ps.map((p) => apart(X, ...p)));
  const next = [[mother, girl], [boy, uncle], [gr, aunt]].filter(([a, b]) => a && b).map(([a, b]) => [a, b, midOf(X, a, b)]);
  await Promise.all(next.map((p) => hug(X, ...p)));
  mark(X, "anHug", 2);
  await wait(X, 2600);
  return curtain(X);
}
// his hand on the small suitcase; the grandmother passes, and pats his arm
async function lowSuitcase(X) {
  const c = Q0(X), cx = c + 24;
  put(X, "suitcase", cx, 0, 0, 3, 600);
  const uncle = stand(X, "uncle", cx - 11, "caseRest", 1);
  await wait(X, 1200);
  pose(X, uncle, X.P.clear ? "caseLook" : "caseRest", 1);
  mark(X, "anRest", 1);
  const gran = actor(X, "grandma", 46), off = innerWidth / 2 + 40;
  X.C.place(gran, at(X, c - off), X.st.y, 1);
  gran.el.sq.style.opacity = 1;
  await go(X, gran, cx - 36, "stand", 46);
  for (let i = 0; i < 3; i++) { pose(X, gran, "pat", 1); await wait(X, 380); pose(X, gran, "reach", 1); await wait(X, 250); }
  mark(X, "anPat", 1);
  await turn(X, uncle, -1, "smile");
  pose(X, gran, "smile", 1);
  await wait(X, 900);
  // (and on, behind him, off at the other edge)
  gran.el.style.zIndex = 0;
  await go(X, gran, c + off, "stand", 46);
  await wait(X, 400);
  return curtain(X);
}

// ---- the first day of the year, late at the table
// who sits there: the pot has the gap in the middle; the father where there is a
// place for him, the aunt on a wide card
function slowCast(W) {
  if (W < FULL) return [["grandma", 30, 1], ["girl", 62, 1], ["brother", 112, -1], ["uncle", 144, -1]];
  const left = ["grandma", ...(W >= 440 ? ["aunt"] : []), "mother", "father"], right = ["girl", "brother", "uncle"], x0 = 156 - tuck(W), gap = 40;
  const s = Math.max(21, Math.min(30, Math.floor((W - 74 - x0 - gap) / (left.length + right.length - 2)))), x1 = x0 + s * (left.length - 1) + gap;
  return [...left.map((n, i) => [n, x0 + s * i, 1]), ...right.map((n, i) => [n, x1 + s * i, -1])];
}
async function slowDay(X) {
  const { Q, st } = X;
  if (Q.size === "narrow") return slowNarrow(X);
  const full = Q.size === "full";
  open(X, false);
  if (full) leaning(X);
  takeOver(X);
  const xs = slowCast(st.W), M = {};
  for (const [who, x, d] of xs) { chair(X, x, d, 10); M[who] = stand(X, who, x, "sit", d, who === "brother" ? 12 : who === "girl" ? 10 : 8); }
  tableEl(X, xs[0][1] - 10, xs[xs.length - 1][1] + 14);
  // (the pot in the gap in the middle, a plate before each)
  const i = xs.findIndex(([, , d]) => d < 0);
  dish(X, "clayPot", Math.round((xs[i - 1][1] + xs[i][1]) / 2), TOP - 2);
  for (const [, x, d] of xs) dish(X, "served", x + d, TOP - 4);
  await wait(X, 900);
  const all = Object.values(M);
  for (let i = 0; i < 14; i++) {
    const a = all[(i * 2) % all.length], b = all[(i * 2 + 3) % all.length];
    pose(X, a, "sitDip");
    if (i % 3 === 0) pose(X, b, "sitSmile");
    await wait(X, 400);
    pose(X, a, "sitDipUp");
    await wait(X, 300);
    pose(X, a, "sit");
    await wait(X, 100);
  }
  return curtain(X);
}

const SCENES = { "room-before": roomBefore, sweep, "sweep-out": sweepOut, "grapes-count": grapesCount, "set-table": setTable, waiting, bowls: bowlsScene, twelve, embrace, suitcase: suitcaseScene, "room-after": roomAfter, "slow-day": slowDay };

// ---- one sequence: one scene
async function show(run, ctx) {
  if (!(await run.settle(run.anRoom ? 300 : 1500))) return;
  const P = planOf(ctx), D = diaryOf(run, "ano-nuevo", () => ({ day: "", n: {} }));
  const key = `${ctx.part}:${ctx.dayIndex}`;
  if (D.st.day !== key) D.st = { day: key, n: {} };
  const slot = slotOf(ctx)[1].join("+"), n = D.st.n[slot] || 0, scene = pickScene(ctx, n);
  diaryMark(D, "n", { ...D.st.n, [slot]: n + 1 });
  const T = THINGS();
  const card = chooseCard(run, D.st.card);
  if (card) diaryMark(D, "card", card.el);
  // (the uncle brings it while the table is laid; on a card too narrow for him it stands there from dusk)
  const set = { phase: ctx.phase, rain: P.rain, snow: P.snow, fog: P.fog, clear: P.clear, cloudy: P.cloudy, hot: P.hot, open: P.hot || scene === "sweep" || (scene === "sweep-out" && !P.storm), hands: handsOf(scene, P.day), case: caseAt(scene, P.day) && (scene !== "set-table" || n > 0 || !card || card.r - card.l < MID) };
  const st = makeStage(run, card, T, set, scene);
  run.stage.dataset.pmScene = scene;
  // (the broom needs the floor)
  if (card && /^sweep/.test(scene) && (st.D.table || st.D.chairs)) { st.D.table = st.D.chairs = st.D.dishes = undefined; st.paint(); }
  const L = { c: card, x0: st.x0 + 8, x1: st.x0 + st.W - 8, y: st.y };
  const Q = placesOf(st.W, !card), X = { run, ctx, P, T, st, Q, scene, again: n > 0 && pickScene(ctx, n - 1) === scene, low: !card, L: card ? L : null, loose: [], over: false };
  try {
    await castPass(run, { side: 1, legs: card ? [L] : null, stand: 0 }, (C) => {
      X.C = C;
      if (!card) {
        if (/^sweep/.test(scene)) return sweepLow(X);
        // on the screen's edge: no room, the family under a small clock
        const LOW = { "room-before": lowBefore, "room-after": lowAfter, "slow-day": lowDay, embrace: lowEmbrace, suitcase: lowSuitcase };
        if (LOW[scene]) return LOW[scene](X);
        if (scene !== "twelve") return quiet(X, 12, 9000);
      }
      return SCENES[scene](X);
    });
  } finally {
    X.over = true;
    if (!st.decor && st.el) st.el.remove();
    for (const el of [...X.loose, ...run.stage.querySelectorAll('[data-pm="breath"], [data-pm="drop"]')]) el.remove();
  }
  await run.sleep(300);
}

defineSeason({
  id: "ano-nuevo-mx",
  name: "Año Nuevo",
  aka: ["Nochevieja", "Fin de año"],
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.fixed(12, 31, 1, 1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "night" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the room and the clock", id: "ano-nuevo", min: 1 },
  },
  internals: {
    ART, THINGS, people, PEOPLE, POSES, NAMES, ARM, NEAR, HOLD_Y, MARKS, TOP, SCENES, DAY0, DAY1, LAST, STROKE, HANDS, sceneOf, pickScene, planOf, handsOf, caseAt,
    person, handOf, placesOf, castOf, slowCast, facing, upOf, bowlAt, BOWL_HOW, doorHtml, roomHtml, chooseCard, bowlArt, nativityArt, potArt, treeArt, babyArt, MANGER_X, LAID, NAT_W, NAT_H, PW, HX, PTOP, skyOf,
  },
});
