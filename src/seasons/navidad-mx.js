// navidad-mx: Navidad, 24 and 25 December (a family's room: the nacimiento with its empty manger, the late dinner, the Niño Dios rocked and laid in the manger, presents after midnight, a slow Christmas Day)
//
// The family of the other winter shows. The room is one decoration (window,
// street door, back doorway, tree, nacimiento, pots) on one card; the long
// table stands in front of the people who are at it. The Niño Dios is a thing
// held in the arms or lying in the manger, never a figure of its own. Nobody
// brings the presents: they lie by the tree from dusk. Indoors: no umbrellas,
// no weather clothes but on who comes in.

// ---- art: colours
const NV_PAL = {
  ...PAL, s: "#b57c52", S: "#9a6641", c: "#5a3826", m: "#7a3f34", H: "#3a2a22", G: "#c3beb8",
  A: "#c94f6d", B: "#9e3a54", C: "#3f8f7a", D: "#2f6c5c", E: "#7b5ea7", F: "#5d467f", I: "#4d6a8f", J: "#3a516e",
  M: "#8a6a45", N: "#68502f", P: "#b0503a", Q: "#86392a", R: "#d08a2e", T: "#a2681c", U: "#5f7f3a", V: "#46602a",
  j: "#3f4456", q: "#5a3d33", t: "#6b6257",
  n: "#f4f2ea", v: "#9db8dc", a: "#6a4a2a", b: "#7b4e2c", x: "#a7663f", d: "#6f3f27", l: "#c99a63",
  r: "#d63a33", u: "#3f6fd0", e: "#5f8a3c", f: "#ffd23a", g: "#ff8a1e", h: "#a4a4aa", i: "#f08a1f", y: "#f2c443", w: "#d4ac6c", z: "#dfa24c",
  1: "#b9ab92", 2: "#e0b84a", 3: "#2f5a34", 4: "#46784a", 5: "#e8609c", 6: "#d9d3c2", 7: "#f0dcc0", 8: "#d6b594", 9: "#e2ac84",
};

// ---- art: one person, facing right (the family's looks, as in the posadas)
const PW = 32, PTOP = 10, HX = 11;
const BODY = { adult: { h: 23, torso: 8 }, child: { h: 19, torso: 5 }, small: { h: 17, torso: 4 } };
const ARM = {
  down: [[5, 12], [5, 14]], fwd: [[6, 12], [7, 14]], chest: [[7, 12], [9, 11]], out: [[8, 11], [11, 11]], low: [[7, 12], [9, 14]],
  up: [[8, 10], [10, 7]], lip: [[7, 12], [8, 9]], deep: [[8, 13], [11, 15]],
  girlTouch: [[7, 10], [13, 7]], boyTouch: [[7, 10], [12, 8]], laid: [[6, 14], [9, 16], [14, 16]], tHold: [[7, 11], [9, 8]], tOut: [[8, 10], [11, 8]], carry: [[7, 12], [10, 11]],
  stir: [[8, 11], [10, 6]], stir2: [[8, 11], [12, 6]], shred: [[9, 11], [14, 8]], shred2: [[9, 11], [15, 8]], lap: [[7, 12], [10, 11]],
  dip: [[9, 9], [11, 5]], dipUp: [[9, 7], [11, 1]], dipOut: [[9, 7], [11, 3]],
  talk: [[8, 11], [8, 8]], talk2: [[7, 12], [6, 10]], push: [[8, 11], [11, 12]], point: [[8, 9], [11, 9]],
};
const BACK = { down: [[1, 12], [1, 14]], fwd: [[4, 12], [7, 11]], carry: [[4, 13], [7, 12]] };
// the other hand before the body: telling something, holding the fish
const NEAR = { shred: [[5, 11], [7, 8]], talk: [[1, 12], [1, 10]], talk2: [[0, 11], [-1, 8]] };
const REACH = { adult: 1, child: 0.75, small: 0.55 };
const shorten = (path, k) => path.map(([x, y]) => [x, y > 9 ? Math.round(9 + (y - 9) * k) : y]);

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

function head(g, o, x0, y0, look) {
  const [P, Hl] = pen(g), X = (x) => x0 + x, Y = (y) => y0 + y, h = look.grey ? "G" : "H";
  if (o.tilt) {
    // tipped over to the front: the crown goes further than the chin, and the front eye lies lower
    const t = grid(PW, 20), n = o.tilt;
    head(t, { ...o, tilt: 0 }, 8, 4, look);
    t.forEach((r, j) => r.forEach((c, i) => { if (c !== ".") P(X(i - 8) + Math.round((n * (7 - (j - 4))) / 7), Y(j - 4) + (n > 1 && i > 11 ? 1 : 0), c); }));
    return;
  }
  const row = (a, b, y, c) => Hl(X(a), X(b), Y(y), c);
  row(1, 6, 0, h); row(0, 7, 1, h); row(0, 7, 2, h); row(2, 7, 2, "s"); P(X(2), Y(2), h);
  for (let y = 3; y <= 5; y++) { row(0, 7, y, "s"); row(0, y < 5 ? 1 : 0, y, h); }
  row(0, 6, 6, "s"); P(X(0), Y(6), "S"); row(1, 5, 7, "s");
  if (o.eyes === "shut" || o.eyes === "smile") { Hl(X(2), X(3), Y(4), "c"); Hl(X(5), X(6), Y(4), "c"); }
  else { P(X(3), Y(4), "k"); P(X(6), Y(4), "k"); }
  
  if (o.mouth === "sing" || o.mouth === "blow") { P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); P(X(4), Y(7), "m"); P(X(5), Y(7), "m"); }
  else if (o.mouth === "smile") { P(X(3), Y(5), "m"); P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); }
  else { P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); }
  // (a moustache under the nose, a row of skin between it and the eyes)
  if (look.moustache) { row(1, 5, 7, "s"); row(3, 6, 5, "s"); row(3, 6, 6, "H"); if (o.mouth) row(4, 5, 7, "m"); }
  if (look.hair === "bun") { P(X(-1), Y(4), h); P(X(-1), Y(5), h); P(X(-2), Y(5), h); P(X(-1), Y(6), h); }
  if (look.hair === "braid") { for (let y = 5; y <= 10; y++) P(X(-1), Y(y), h); P(X(-1), Y(11), "r"); P(X(-2), Y(10), h); P(X(-2), Y(1), "r"); P(X(-1), Y(1), "r"); P(X(-1), Y(2), "r"); P(X(-2), Y(2), "r"); }
  if (look.hair === "long") for (let y = 3; y <= 9; y++) { P(X(-1), Y(y), h); if (y > 6) P(X(0), Y(y), h); }
}
function arm(g, x0, y0, from, path, sleeve, short, hand = "s") {
  const [P] = pen(g), pts = [from, ...path], last = pts[pts.length - 1];
  for (let k = 1; k < pts.length; k++) {
    const c = short && k > 1 ? "s" : sleeve;
    line(g, x0 + pts[k - 1][0], y0 + pts[k - 1][1], x0 + pts[k][0], y0 + pts[k][1], c);
    line(g, x0 + pts[k - 1][0], y0 + pts[k - 1][1] + 1, x0 + pts[k][0], y0 + pts[k][1] + 1, c);
  }
  for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x0 + last[0] + dx, y0 + last[1] + dy, hand);
  return [x0 + last[0], y0 + last[1]];
}
// what a hand holds, at (x, y) the hand's top left
function held(g, x, y, o) {
  const [P, Hl, V] = pen(g), k = o.hold;
  if (k === "cup") { Hl(x - 1, x + 2, y - 2, "n"); Hl(x - 1, x + 2, y - 1, "I"); Hl(x, x + 1, y, "J"); }
  if (k === "turkey") { Hl(x - 8, x + 4, y, "n"); Hl(x - 7, x + 3, y + 1, "v"); Hl(x - 6, x + 1, y - 1, "z"); Hl(x - 6, x + 2, y - 2, "z"); Hl(x - 5, x + 1, y - 3, "z"); Hl(x - 4, x, y - 4, "x"); P(x + 2, y - 3, "n"); P(x + 3, y - 4, "n"); }
  if (k === "stirrer") V(x + 1, y - 3, y + 5, "l");
  if (k === "spoon") { Hl(x + 2, x + 4, y, "l"); P(x + 5, y, "e"); P(x + 5, y - 1, "l"); P(x + 6, y, "l"); }
  if (k === "licks") { line(g, x, y, x - 1, y - 2, "l"); P(x - 1, y - 2, "d"); P(x - 2, y - 2, "d"); }
  if (k === "pot") { y += 3; x += 2; Hl(x - 5, x + 3, y - 4, "P"); for (let r = -3; r <= 1; r++) Hl(x - 6, x + 4, y + r, r === 1 ? "Q" : "P"); Hl(x - 4, x + 2, y - 5, "Q"); P(x - 2, y - 1, "z"); P(x, y - 1, "z"); }
  if (k === "linen") { for (let r = -3; r <= 1; r++) Hl(x - 5, x + 3, y + r, r === -1 || r === 1 ? "v" : "n"); }
  if (k === "chair") { V(x - 4, y - 9, y + 5, "x"); V(x - 3, y - 9, y + 5, "x"); for (const r of [0, 1]) Hl(x - 4, x + 6, y + r, "x"); V(x + 5, y + 2, y + 5, "a"); V(x + 6, y + 2, y + 5, "a"); }
  if (k === "brolly") { P(x, y - 1, "a"); P(x + 1, y - 1, "a"); V(x + 1, y + 1, y + 1, "a"); for (let r = 2; r <= 6; r++) { Hl(x + 1, x + 2, y + r, "J"); P(x + 3, y + r, r > 2 && r < 6 ? "I" : "."); } P(x + 2, y + 7, "h"); }
  if (k === "stack") for (let r = 0; r < 4; r++) Hl(x - 4, x + 3, y - 1 - r, r % 2 ? "v" : "n");
  if (k === "whistle") { Hl(x - 1, x + 3, y - 1, "h"); Hl(x - 1, x + 3, y, "h"); P(x + 2, y - 2, "y"); }
  if (k === "doll") { Hl(x, x + 1, y - 6, "s"); Hl(x, x + 1, y - 5, "s"); Hl(x - 1, x + 2, y - 7, "H"); for (let r = -4; r <= -1; r++) Hl(x - (r > -3 ? 1 : 0), x + (r > -3 ? 2 : 1), y + r, "5"); }
  // (a pale piece of fish between the two hands, then torn in two)
  const tail = (tx) => { V(tx, y, y + 1, "n"); P(tx + 1, y - 1, "n"); P(tx + 1, y + 2, "n"); V(tx + 1, y, y + 1, "6"); };
  if (k === "fish") { Hl(x - 4, x - 2, y - 1, "n"); Hl(x - 5, x - 1, y, "n"); Hl(x - 5, x - 1, y + 1, "6"); tail(x + 2); }
  if (k === "fish2") { Hl(x - 6, x - 5, y, "n"); Hl(x - 6, x - 5, y + 1, "6"); Hl(x - 2, x - 1, y, "n"); P(x - 1, y + 1, "6"); tail(x + 2); }
  if (k === "book") { for (let r = -4; r <= 0; r++) Hl(x - 2, x + 3, y + r, "u"); V(x, y - 4, y, "n"); }
}
// o: look, and the pose
function person(o) {
  const look = o.look, kind = look.kind, B = BODY[kind], [C, D] = look.c;
  const rows = PTOP + B.h, g = grid(PW, rows), [P, Hl, V] = pen(g);
  const crouch = o.crouch || o.sit, legRows = B.h - 8 - B.torso, dy = crouch ? Math.max(1, legRows - 2) : 0;
  const x0 = HX + (o.lean || 0), y0 = PTOP + dy;
  const X = (x) => x0 + x, Y = (y) => y0 + y, wide = kind === "adult" ? [1, 6] : [1, 5];
  const bot = 7 + B.torso, footY = rows - 1, hand = o.gloves ? "u" : "s";
  const bk = shorten(BACK[o.bk || "down"], REACH[kind]);
  arm(g, x0, y0, [2, 9], bk, D, o.hot, hand);
  const leg = look.skirt ? "s" : "j", shoe = "k", rug = o.blanket ? "V" : look.skirt ? "q" : "j";
  if (o.sit) {
    for (let r = 2; r >= 1; r--) Hl(HX + 2, HX + 10, footY - r, rug);
    if (o.feet) { Hl(HX + 11, HX + 12, footY - 2, shoe); Hl(HX + 11, HX + 12, footY - 3, shoe); V(HX + 9, footY, footY, "a"); Hl(HX + 7, HX + 12, footY - 0, "a"); }
    else { Hl(HX + 10, HX + 11, footY - 1, o.blanket ? "V" : shoe); Hl(HX + 9, HX + 11, footY, shoe); }
    // (a plain dark rug over the knees, hanging down in front of them)
    if (o.blanket) { for (let r = 5; r >= 1; r--) Hl(HX + (r > 3 ? 3 : 1), HX + 11, footY - r, "V"); V(HX + 12, footY - 3, footY - 1, "V"); Hl(HX + 3, HX + 11, footY - 5, "U"); }
  } else if (o.crouch) {
    Hl(HX + 1, HX + 7, footY - 2, look.skirt ? "q" : "j"); Hl(HX + 4, HX + 7, footY - 1, look.skirt ? "s" : "j"); Hl(HX + 1, HX + 3, footY, shoe); Hl(HX + 5, HX + 8, footY, shoe);
  } else {
    const [a, b] = o.legs || [0, 0], n = footY - (PTOP + bot + 1);
    for (let i = 0; i < n; i++) { const y = PTOP + bot + 1 + i, t = n > 1 ? i / (n - 1) : 1; Hl(HX + 2 + Math.round(a * t), HX + 3 + Math.round(a * t), y, leg); Hl(HX + 4 + Math.round(b * t), HX + 5 + Math.round(b * t), y, leg); }
    Hl(HX + 1 + a, HX + 3 + a, footY, shoe); Hl(HX + 4 + b, HX + 6 + b, footY, shoe);
  }
  for (let y = 8; y <= bot; y++) { Hl(X(wide[0]), X(wide[1]), Y(y), C); P(X(wide[0]), Y(y), D); }
  if (look.skirt) for (let y = bot + 1; y <= bot + (kind === "adult" ? 4 : 2) && Y(y) < footY - (crouch ? 2 : 0); y++) { const s = y - bot > 2 ? 1 : 0; Hl(X(wide[0] - s), X(wide[1] + s), Y(y), "q"); }
  else if (!crouch) Hl(X(wide[0]), X(wide[1]), Y(bot), "t");
  // the clean collar of a better day
  if (!look.shawl && !o.coat) { P(X(3), Y(8), "n"); P(X(5), Y(8), "n"); P(X(4), Y(9), "n"); }
  if (look.shawl) { Hl(X(0), X(7), Y(8), "1"); Hl(X(0), X(7), Y(9), "1"); Hl(X(1), X(4), Y(10), "1"); Hl(X(0), X(2), Y(11), "1"); P(X(0), Y(12), "1"); P(X(1), Y(12), "6"); P(X(3), Y(11), "6"); }
  if (o.scarf) { Hl(X(1), X(6), Y(8), "r"); Hl(X(2), X(6), Y(9), "r"); V(X(6), Y(10), Y(13), "r"); V(X(7), Y(10), Y(13), "r"); P(X(6), Y(14), "y"); P(X(7), Y(14), "y"); }
  if (o.coat) {
    const c = o.coat === "wet" ? "J" : "I";
    for (let y = 8; y <= bot + 3 && Y(y) < footY - 1; y++) { Hl(X(wide[0] - 1), X(wide[1] + 1), Y(y), c); P(X(4), Y(y), "k"); }
    if (o.coat === "wet") for (const [x, y] of [[1, 9], [6, 11], [2, 13], [7, 15], [0, 15]]) P(X(x), Y(y), "v");
    if (o.coat === "snow") { Hl(X(-1), X(1), Y(8), "n"); Hl(X(6), X(8), Y(8), "n"); P(X(-1), Y(9), "v"); P(X(7), Y(9), "v"); }
  }
  head(g, o, x0 + (o.head || 0), y0 + (o.nodHead || 0), look);
  const pot = (x, y) => { potArt().slice(1, -1).forEach((r, j) => [...r.slice(1, -1)].forEach((c, i) => { if (c !== ".") P(x + i, y + j, c); })); };
  const backPot = () => { pot(X(-8), Y(7)); P(X(-3), Y(13), "s"); P(X(-2), Y(13), "s"); };
  if (o.hold === "backpot") backPot();
  if (o.hold === "armbook") { for (let y = 10; y <= 14; y++) Hl(X(-3), X(1), Y(y), "u"); V(X(-3), Y(10), Y(14), "n"); Hl(X(0), X(1), Y(12), "s"); }
  if (o.f === "none") return out(g);
  if (o.baby) {
    // on both arms, at the chest: the sleeve under it, a hand round the cloth's lower edge, the other under the head
    const [bx, by] = o.baby, low = by + BABY_H - 1;
    arm(g, x0, y0, [5, 9], [[6, low], [bx + 8, low]], D, o.hot, "s");
    baby(g, x0 + bx, y0 + by, o.folded);
    if (o.laying) {
      // laid down: one hand under the body, one at the feet end, the head free
      Hl(X(bx + 5), X(bx + 10), Y(low + 1), o.hot ? "s" : D);
      for (const dx of [5, 10]) for (const r of [0, 1]) Hl(X(bx + dx), X(bx + dx + 1), Y(low + r), "s");
      return out(g);
    }
    Hl(X(bx + 4), X(bx + 7), Y(low + 1), o.hot ? "s" : D);
    for (const dx of [8, 9]) { P(X(bx + dx), Y(low), "s"); P(X(bx + dx), Y(low + 1), "s"); }
    Hl(X(bx + 2), X(bx + 3), Y(low), "s");
    return out(g);
  }
  const path = shorten(ARM[o.f || "down"], REACH[kind]), h = arm(g, x0, y0, [5, 9], path, o.coat ? "J" : D, o.hot, o.gloves ? "u" : "s");
  held(g, h[0], h[1], o);
  if (o.near) arm(g, x0, y0, [2, 9], NEAR[o.near], D, o.hot, hand);
  // a poinsettia in each arm: one before, one behind
  if (o.hold === "pots") {
    pot(h[0] - 3, h[1] - 4); backPot();
    for (const [dx, dy2] of [[0, 2], [1, 2], [0, 3], [1, 3]]) P(h[0] + dx, h[1] + dy2, "s");
  }
  return out(g);
}
// where a pose's front hand is, from the figure's middle (px, ahead) and above its feet
function handOf(kind, o = {}) {
  const B = BODY[kind], dy = o.crouch || o.sit ? Math.max(1, B.h - 8 - B.torso - 2) : 0, p = shorten(ARM[o.f || "down"], REACH[kind]), [lx, ly] = p[p.length - 1];
  return [(HX + (o.lean || 0) + lx + 1 - 15) * 2, (PTOP + B.h - (PTOP + dy + ly + 1)) * 2];
}

// ---- the people
const PEOPLE = {
  girl: { kind: "child", c: ["A", "B"], hair: "braid", skirt: true },
  brother: { kind: "small", c: ["C", "D"] },
  mother: { kind: "adult", c: ["E", "F"], hair: "bun", skirt: true },
  grandma: { kind: "adult", c: ["I", "J"], hair: "bun", skirt: true, grey: true, shawl: true },
  father: { kind: "adult", c: ["M", "N"] },
  uncle: { kind: "adult", c: ["P", "Q"], moustache: true },
  aunt: { kind: "adult", c: ["R", "T"], hair: "long", skirt: true },
  cousin: { kind: "child", c: ["U", "V"] },
};
const POSES = {
  stand: {}, smile: { mouth: "smile" }, laugh: { mouth: "smile", eyes: "smile", head: -1, nodHead: -1 }, sing: { mouth: "sing" },
  reach: { f: "out" }, high: { f: "up" }, crouch: { crouch: 1, f: "deep" }, crouchFree: { crouch: 1, f: "none" }, crouchOut: { crouch: 1, f: "out" },
  turn: { head: 2 }, nod: { nodHead: 2, head: 1, eyes: "shut" }, whisper: { head: 2, mouth: "blow", nodHead: -1 }, lookUp: { nodHead: -1, head: 1 },
  // the figure
  cradle: { baby: [1, 10] }, rockA: { baby: [0, 10], lean: -1, nodHead: 1 }, rockB: { baby: [2, 10], lean: 1, nodHead: 1 },
  offerHigh: { baby: [3, 10], lean: 1 }, offerLow: { baby: [3, 12], lean: 1, nodHead: 1 }, fold: { baby: [1, 10], folded: 1, nodHead: 1 },
  lay: { baby: [5, 9], folded: 1, laying: 1, lean: 3, nodHead: 1 }, laid: { f: "laid", bk: "carry", lean: 3, nodHead: 1 },
  girlTouch: { f: "girlTouch" }, boyTouch: { f: "boyTouch" }, push: { f: "push", bk: "carry", lean: 3 },
  // (one arm is a thing of its own, in front of the table and what is on it)
  free: { f: "none" }, freeSmile: { f: "none", mouth: "smile" }, sitFree: { sit: 1, f: "none" }, sitFreeSmile: { sit: 1, f: "none", mouth: "smile" },
  // the room
  stir: { f: "stir", hold: "stirrer" }, stir2: { f: "stir2", hold: "stirrer", nodHead: 1 }, shred: { f: "shred", near: "shred", hold: "fish" }, shred2: { f: "shred2", near: "shred", hold: "fish2" },
  turkey: { f: "carry", bk: "carry", hold: "turkey" }, turkeyDown: { f: "out", bk: "carry", hold: "turkey", lean: 2 }, spoonGive: { f: "out", hold: "spoon" }, lick: { f: "lip", hold: "licks", eyes: "smile" }, taste: { f: "out", hold: "licks" },
  stack: { f: "carry", bk: "carry", hold: "stack" }, cloth: { f: "tOut", bk: "fwd" }, clothUp: { f: "up", bk: "fwd" },
  pots: { f: "chest", hold: "pots" }, potsDown: { f: "out", hold: "pots", lean: 2 }, oneBack: { f: "none", hold: "backpot" },
  // at the table
  sit: { sit: 1, f: "tHold" }, sitSmile: { sit: 1, f: "tHold", mouth: "smile" }, sitOut: { sit: 1, f: "tOut" }, 
  sitDip: { sit: 1, f: "dip" }, sitDipUp: { sit: 1, f: "dipUp" }, sitDipOut: { sit: 1, f: "dipOut", nodHead: 1 },
  sitTalk: { sit: 1, f: "talk", near: "talk", mouth: "sing" }, sitTalk2: { sit: 1, f: "talk2", near: "talk2", mouth: "smile" }, sitLaugh: { sit: 1, f: "tHold", mouth: "smile", eyes: "smile", nodHead: -1, head: -1 },
  sitDrowse: { sit: 1, f: "down", eyes: "shut", lean: 1, tilt: 1 }, sitDoze: { sit: 1, f: "down", eyes: "shut", head: 1, nodHead: -1, lean: 2, tilt: 2 },
  sitHold: { sit: 1, f: "lap" }, sitHoldSmile: { sit: 1, f: "lap", mouth: "smile" },
  // resting, presents
  rest: { sit: 1, f: "low" }, restOut: { sit: 1, f: "out" }, sleep: { sit: 1, f: "low", eyes: "shut", head: -2, nodHead: 2 }, feet: { sit: 1, f: "chest", hold: "cup", feet: 1 },
  whistle: { f: "lip", hold: "whistle" }, restWhistle: { sit: 1, f: "chest", hold: "whistle", mouth: "smile" }, giggle: { mouth: "smile", eyes: "smile", head: -2, f: "lip" },
  point: { f: "point", mouth: "smile", hold: "armbook" }, doll: { f: "chest", hold: "doll", mouth: "smile" }, book: { f: "chest", bk: "fwd", hold: "book", nodHead: 1 }, tryOn: { f: "chest", bk: "fwd" }, show: { f: "up", mouth: "smile" },
  hold: { f: "carry", bk: "carry" }, pot: { f: "carry", bk: "carry", hold: "pot" }, potDown: { f: "out", bk: "carry", hold: "pot", lean: 2 }, pull: { f: "out", mouth: "smile" }, linen: { f: "carry", bk: "carry", hold: "linen" }, lug: { f: "carry", bk: "carry", hold: "chair" }, brolly: { hold: "brolly" }, shake: { f: "low", hold: "brolly" },
};
const WALKS = ["stand", "free", "cradle", "turkey", "pots", "stack", "hold", "pot", "pull", "reach", "linen", "lug", "brolly", "book", "doll"];
const LEGS = [[-1, 1], [0, 0]];
const ALL = Object.keys(POSES);
const NAMES = ALL.flatMap((n) => (WALKS.includes(n) ? [n, `${n}.w`, `${n}.w2`] : [n]));
const frameOpts = (name) => { const [n, w] = name.split("."); return w ? { ...POSES[n], legs: LEGS[w === "w" ? 0 : 1] } : POSES[n]; };
// what a person wears over the pose: Christmas Day's things and the blanket
const WEARS = { plain: {}, hot: { hot: 1 }, blanket: { blanket: 1 }, scarf: { scarf: 1 }, gloves: { gloves: 1 }, rain: { coat: "wet" }, snow: { coat: "snow" }, cold: { coat: "cold" } };
const personDef = (who, wear) => ({ frames: NAMES.map((n) => person({ ...frameOpts(n), ...WEARS[wear], look: PEOPLE[who] })), pal: NV_PAL });

// ---- the dog: short-haired, brown
function dog(o) {
  const g = grid(20, 12), [P, Hl, V] = pen(g); // (the lowest row stands on the floor)
  if (o.asleep) {
    // curled on the floor, facing right: back, tail round, an ear, a shut eye, paws
    const up = o.asleep > 1;
    if (up) Hl(5, 9, 4, "l");
    Hl(4, 10, 5, "l"); Hl(3, 11, 6, "l"); Hl(2, 11, 7, "l"); Hl(2, 11, 8, "l"); Hl(2, 12, 9, "l"); Hl(3, 12, 10, "b");
    Hl(13, 16, 5, "l"); Hl(12, 17, 6, "l"); Hl(12, 17, 7, "l"); Hl(12, 19, 8, "l"); Hl(12, 19, 9, "l");
    Hl(11, 13, 5, "a"); Hl(11, 12, 6, "a"); Hl(11, 12, 7, "a"); P(11, 8, "a");
    Hl(15, 16, 7, "k"); P(19, 8, "k"); P(18, 8, "k");
    Hl(12, 18, 11, "l"); Hl(12, 18, 10, "b"); Hl(1, 9, 11, "a"); P(1, 10, "a"); P(1, 9, "a");
    return out(g);
  }
  Hl(4, 13, 6, "b"); Hl(3, 13, 7, "b"); Hl(3, 12, 8, "b"); const k = o.step ? 1 : 0; V(4 + k, 9, 11, "b"); V(6 - k, 9, 11, "a"); V(11 + k, 9, 11, "b"); V(13 - k, 9, 11, "a");
  for (let y = 0; y < 4; y++) Hl(12, 12 + (y > 1 ? 6 : 4), 2 + y, "b"); V(11, 3, 4, "a"); P(15, 3, "k"); P(18, 4, "k"); Hl(11, 13, 5, "b");
  return out(g);
}
// curled up small, its nose at its tail: on a narrow card beside the grandmother
const CURL = ["..............", "....lllll.....", "..llllllaal...", ".lllllllaalll.", "llllllllalkkl.", "llllllllllllll", "blllllllllllkk", "bbaaaaaallllb.", ".bbbaaaaaabb.."];
// ---- the things
const NOTE = out([..."...y..|...yy.|...y.y|.yyy..|yyyy..|.yy...".split("|")].map((r) => [...r]));
const ZED = out([..."nnnnn|...n.|..n..|.n...|nnnnn".split("|")].map((r) => [...r]));
const parcelArt = (c) => [".y.y.", "##y##", "##y##", "yyyyy", "##y##"].map((r) => r.replace(/#/g, c));
const PARCELS = ["r", "u", "e", "5", "i", "E"];
const wrapArt = (c) => [".#..##..", "########"].map((r) => r.replace(/#/g, c)); // an opened paper, of its parcel's colour
// a chair from the side, its back at the left, and the other way round
const CHAIR = ["aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "xxxxxxxxxxx", "xxxxxxxxxxx", "aa.......aa", "aa.......aa", "aa.......aa", "aa.......aa"];
const CHAIRS = [CHAIR, mirror(CHAIR)];
const THING_ART = {
  stack: [["nnnnnnnnn", ".vvvvvvv.", "nnnnnnnnn", ".vvvvvvv."], [".........", ".........", "nnnnnnnnn", ".vvvvvvv."]],
  top: [["....a....", "....a....", "..rrrrr..", ".rfffffr.", "..uuuuu..", "...uuu...", "....a....", "........."], ["....a....", "....a....", "..rrrrr..", ".ffrrrff.", "..uuuuu..", "...uuu...", "....a....", "........."]],
  scarf: [["rrrrrrr.", "rrrrrrr.", "rrrrrrry", "......yy"]],
  gloves: [["u.u..u.u", "uuu..uuu", "uuuu.uuu", ".uu...uu"]],
  whistle: [["..y...", "hhhhhh", "hhhhhh"]],
  doll: [[".HHHH.", ".HssH.", "..ss..", ".5555.", "555555", ".5555.", ".s..s."]],
  book: [["uuunuuu", "uuunuuu", "uuunuuu", "uuunuuu", "uuunuuu"]],
  // dishes
  turkey: [["....xxxxxx....", "..xzzzzzzzx...", ".xzzyzzzzzzxnn", ".zzzzxzzzxzznn", "nnnnnnnnnnnnnn", ".vvvvvvvvvvvv."]],
  green: [["..3e33e3e..", "nnnnnnnnnnn", ".vvvvvvvvv."]],
  pan: [["..e3e33e3e3..", "xxxxxxxxxxxxx", ".xxxxxxxxxxx.", ".xxxxxxxxxxx.", "..ddddddddd.."]], spoon: [["ww...", "wwlll", "ww..."]], stool: [["xxxxxxxxx", "a.......a", "a.......a", "a.......a"]], chair: CHAIRS, brolly: [["aa.", "a..", ".J.", "JJI", "JJI", "JJI", "JJI", "JJI", "JJI", ".J.", ".J.", ".h."]], drop: [["v.", "h."], ["hh", "hh"]],
  cushion: [["..IIIIIIIII..", ".IvvvvvvvvvI.", "IvvvvvvvvvvvI", "IvvvvvvvvvvvI", "IvvvvvvvvvvvI", ".IvvvvvvvvvI.", "..IIIIIIIII.."]],
  knife: [["aaahhhhhh.", "...66666.."], [".hhhhhhaaa", "..66666..."]], ladle: [["..l", "..l", "..l", "..l", "bbb", "bbb"]],
  served: [[".........", "nnnnnnnnn", ".vvvvvvv."], [".zzx.33e.", "nnnnnnnnn", ".vvvvvvv."]],
  red: [["..rrgrwr..", "nnnnnnnnnn", ".vvvvvvvv."]],
  tortillas: [["..nnnnnn..", ".nrnnnnrn.", "wzwzwzwzwz"]],
  fruit: [["..ii.ii..", ".iiiiiii.", "nnnnnnnnn", "vnnnnnnnv", ".vvvvvvv."]],
  discs: [["...zzyzz...", ".zyzzzzzyz.", "nnnnnnnnnnn", ".vvvvvvvvv."]],
  punch: [["..QQQQQQ..", "aPPPPPPPPa", "aPPP22PPPa", ".QPPPPPPQ.", "..QQQQQQ.."]],
  cup: [["nnnn.", "IIIII", "JIIJ."]],
  bowl: [["xnwnnnwnx", ".xxxxxxx."]],
  plate: [["nnnnnnnnn", ".vvvvvvv."]],
  wrap: PARCELS.map(wrapArt),
  // on the 25th: what is left, smaller
  small: [["..zz3..", "nnnnnnn", ".vvvvv."]], greenSmall: [[".3e33e.", "nnnnnnnn", ".vvvvvv."].map((r) => r.padEnd(8, "."))], tortillasSmall: [["..nnnn..", ".wwwwww.", "zzzzzzzz"]],
  shred: [["...", ".n.", ".6."]],
  string: [["y.......", ".y....yy", "..y..y..", "...yy..."]],
};
const SLEEVES = "BDFJNQTVs";
const things = {
  ...Object.fromEntries(Object.entries(THING_ART).map(([k, f]) => [k, { frames: f.map((r) => (["top", "string", "wrap"].includes(k) ? r : out(r.map((x) => [...x])))), pal: NV_PAL, ring: k !== "shred" }])),
  ...Object.fromEntries(PARCELS.map((c, i) => [`parcel${i}`, { frames: [parcelArt(c)], pal: NV_PAL }])),
  nativity: { frames: [nativityArt()], pal: NV_PAL }, pot: { frames: [potArt()], pal: NV_PAL }, tree: { frames: [treeArt()], pal: NV_PAL },
  // a forearm with its hand, facing right and left, by its sleeve
  ...Object.fromEntries([...SLEEVES].map((c) => { const r = `${c.repeat(12)}ss`; return [`arm${c}`, { frames: [[r, r], mirror([r, r])], pal: NV_PAL }]; })),
  baby: { frames: [babyArt(true), mirror(babyArt(true))], pal: NV_PAL },
  note: { frames: [NOTE], pal: NV_PAL }, zed: { frames: [ZED], pal: NV_PAL },
  curl: { frames: [CURL, ["....llll......", ...CURL.slice(1)]], pal: NV_PAL },
  dog: { frames: [dog({ asleep: 1 }), dog({ asleep: 2 }), dog({}), dog({ step: 1 }), mirror(dog({})), mirror(dog({})), mirror(dog({ step: 1 }))], pal: NV_PAL },
};
const THINGS = lazyArt(things);
const people = {}; // painted on first use, by person and wear
for (const who of Object.keys(PEOPLE)) for (const wear of Object.keys(WEARS)) {
  const coat = wear === "rain" || wear === "snow" || wear === "cold";
  if ((coat && who !== "uncle") || (wear === "blanket" && who !== "grandma") || (wear === "scarf" && who !== "grandma") || (wear === "gloves" && who !== "father")) continue;
  people[`${who}-${wear}`] = lazyArt({ [who]: personDef(who, wear) });
}
const ART = { ...things, ...Object.fromEntries(Object.keys(people).map((k) => { const [who, wear] = k.split("-"); return [k, personDef(who, wear)]; })) };

// ---- the story's choices (pure; unit-tested)
const DAY0 = [["turn", ["empty-manger"]], ["turn", ["empty-manger"]], ["turn", ["cooking"]], ["turn", ["cooking", "set-table"]], ["turn", ["set-table"]], ["turn", ["arrullo", "dinner"]]];
const DAY1 = [["then", ["presents", "room-night"]], ["turn", ["room-night"]], ["turn", ["slow-morning"]], ["turn", ["leftovers", "slow-morning"]], ["turn", ["leftovers"]], ["turn", ["room-night"]]];
const LAST = ["turn", ["arrullo", "set-table"]];
const slotOf = (ctx) => (!ctx.dayIndex && ctx.phase === ctx.lastPhase && ctx.phase !== "night" ? LAST : (ctx.dayIndex ? DAY1 : DAY0)[cell(ctx)]);
const sceneOf = (ctx) => slotOf(ctx)[1];
const pickScene = (ctx, n) => { const [kind, list] = slotOf(ctx); return list[kind === "then" ? Math.min(n, list.length - 1) : n % list.length]; };
function planOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const wind = !rain && (windOf(ctx) >= 2 || /windy/.test(ctx.condition || ""));
  const cold = t != null ? t < 4 : ctx.band === "freezing", hot = t != null ? t >= 26 : ctx.band === "hot";
  return { day: ctx.dayIndex || 0, phase: ctx.phase, rain, storm, snow, wind, fog: f === "fog", clear: f === "clear", cold, hot, coat: rain ? "rain" : snow ? "snow" : cold ? "cold" : "plain", cloudy: f === "cloud" };
}
// what the scene shows of the manger and the presents at its start
const filled = (scene, day, laid) => (day > 0 ? true : scene === "arrullo" ? false : scene === "dinner" || scene === "set-table" ? !!laid : false);
const parcelsAt = (scene, day, phase) => (day > 0 ? scene === "presents" : phase === "dusk" || scene === "arrullo" || scene === "dinner");
const morePots = (scene, day) => day > 0 || scene === "arrullo" || scene === "dinner";

// ---- the stage's places, from its width
const FULL = 340, MID = 216, LEAST = 130, ROOM = 96;
const TOP = 16; // the table's top over the floor
function placesOf(W) {
  const size = W >= FULL ? "full" : W >= MID ? "mid" : "narrow", full = size === "full", narrow = size === "narrow", x0 = full ? 4 : 2;
  const gx = x0 + (full ? 141 : narrow ? 98 : 124), manger = x0 + 2 + 2 * MANGER_X + BABY_W, tree = x0 + (full ? 111 : 104);
  const door = narrow ? null : W - 17, jamb = gx + 12, high = W < 366;
  // the long table and who sits where at it: the same in every scene
  const l = narrow ? null : gx + (full ? 17 : 11), r = narrow ? null : full ? Math.max(Math.min(W - 34, l + 200), Math.min(W - 22, l + 170)) : Math.min(W - 20, l + 110);
  const a = l + 11, k = full ? (Math.min(r - 26, a + 165) - a) / 140 : 0, row = (o) => Object.fromEntries(Object.entries(o).map(([n, x]) => [n, Math.round(x)]));
  const seats = full ? row({ father: a, mother: a + 22 * k, girl: a + 52 * k, uncle: a + 74 * k, brother: a + 96 * k, aunt: a + 118 * k, cousin: a + 140 * k }) : narrow ? {} : row({ girl: l + 13, mother: (l + r + 6) / 2, brother: r - 7 });
  // the half ring: wide apart while she rocks it, close to the nativity while she lays it
  const win = narrow ? null : full ? W - 50 : Math.round((jamb + door - 15) / 2), hold = narrow ? gx : gx - (full ? 12 : 10), ring1 = (high ? W - 34 : win - 15) - 12, step = Math.min(20, (ring1 - hold - 57) / 5);
  const back = x0 + 92, near = (i) => back + 25 + Math.round(i * 20.5);
  return {
    size, x0, gx, manger, tree, hold, back, l, r, seats, head: narrow ? null : gx + (full ? 2 : -4),
    // where she stands to lay it: the figure of the pose "lay" over the manger
    lay: manger + 2 * (HX + POSES.lay.lean + POSES.lay.baby[0]) + BABY_W - PW,
    pots: [x0 + 7, x0 + 93], parcels: narrow ? [0, 1, 2, 3, 4, 5].map((i) => [tree + 10 + 12 * (i % 2), 12 * Math.floor(i / 2)]) : [0, 1, 2, 3, 4, 5].map((i) => [tree - 4 + 12 * (i % 3), i > 2 ? 12 : 0]),
    dog: narrow ? x0 + 112 : gx + (full ? 0 : 4), jamb, door, window: win, sill: high ? 50 : 24, potTop: full ? r - 9 : null, potFloor: narrow ? null : full ? door - 20 : W - 12,
    ring: full ? Object.fromEntries(["girl", "brother", "mother", "uncle", "aunt", "cousin", "father"].map((n, i) => [n, Math.round(hold + 36 + (i ? 21 + (i - 1) * step : 0))])) : narrow ? {} : { girl: hold + 34, brother: hold + 56, mother: hold + 78 },
    near: full ? { brother: near(0), girl: near(1), mother: near(2), uncle: near(3), aunt: near(4), cousin: near(5), father: near(6) } : narrow ? {} : { brother: near(0), girl: near(1), mother: near(2) },
  };
}

// (the other winter shows copy this part too, with placesOf and the poses that
// hold the figure: cradle, rockA, rockB, offerHigh, offerLow, fold, lay, laid)
// ---- the room: one drawing, W px wide, everything standing on its bottom edge
const SET_H = 96;
const box = (x, y, w, h, style) => `<div style="position:absolute;left:${Math.round(x)}px;bottom:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;box-sizing:border-box;${style}"></div>`;
const pic = (sp, f, cx, y, attrs = "", flip = false) => frameHtml(sp, f, 0, 0, { attrs, flip, style: `left:${Math.round(cx - sp.w / 2)}px;top:auto;bottom:${Math.round(y)}px` });
const SKY = { night: "#1d2a55", dawn: "linear-gradient(#8a86c0,#f4b58a)", morning: "#a8d4f4", afternoon: "#8cc4ee", dusk: "linear-gradient(#57528e,#f09a6a)" };
const skyOf = (D) => (D.fog ? "#dfe3e6" : D.rain ? "#68768f" : D.snow ? "#aab6c8" : D.cloudy ? (D.phase === "night" ? "#333d58" : "#b9c2cf") : SKY[D.phase] || SKY.afternoon);
// the window and the open door: the only places the weather is seen
function windowHtml(x, D, up) {
  return `<div data-nv="window" style="position:absolute;left:0;bottom:${up - 24}px;width:0;height:0">${windowIn(x, D)}</div>`;
}
function windowIn(x, D) {
  const w = 30, l = x - w / 2;
  let h = box(l, 24, w, 34, `background:${skyOf(D)};border:3px solid #7a4f2c`);
  const dot = (dx, dy, s, c) => box(l + dx, 24 + dy, s, s, `background:${c};border-radius:${s}px`);
  if (D.clear && D.phase === "night") h += dot(7, 23, 3, "#fff") + dot(19, 14, 2, "#fff") + dot(22, 26, 2, "#fff4b0");
  if (D.clear && D.phase !== "night") h += dot(18, 20, 8, "#ffd23a");
  if (D.rain) for (const [dx, dy] of [[6, 22], [13, 8], [20, 19], [9, 6], [23, 5], [15, 24]]) h += box(l + dx, 24 + dy, 2, 7, "background:#cfe4ff;transform:skewX(-14deg)");
  if (D.snow) { for (const [dx, dy] of [[6, 22], [13, 12], [21, 24], [9, 8], [22, 9]]) h += dot(dx, dy, 3, "#fff"); }
  h += box(l + w / 2 - 1, 24, 2, 34, "background:#7a4f2c");
  if (D.storm) h += box(l + 2, 26, 13, 30, "background:#8a5a34;border:1px solid #3a2616").replace("></div>", ' data-nv="shutter"></div>') + box(l + 15, 26, 13, 30, "background:#8a5a34;border:1px solid #3a2616") + box(l + 3, 40, 24, 2, "background:#3a2616");
  if (D.hot) h += box(l - 7, 25, 7, 32, "background:rgba(190,225,245,.6);border:2px solid #7a4f2c;transform:skewY(18deg)").replace("></div>", ' data-nv="casement"></div>') + box(l + w, 25, 7, 32, "background:rgba(190,225,245,.6);border:2px solid #7a4f2c;transform:skewY(-18deg)");
  // (a pale stone sill, no wider than the frame: behind somebody it is no pair of arms)
  h += box(l, 20, w, 4, "background:#d9d3c2;border:1px solid #8f887a");
  if (D.snow) h += box(l, 23, w, 6, "background:#fff;border:1px solid #8fa4c4;border-radius:4px 4px 1px 1px").replace("></div>", ' data-nv="sillsnow"></div>');
  return h;
}
function doorHtml(x, D) {
  const open = D.open || D.hot;
  let h = box(x - 15, 0, 30, 60, `background:${open ? skyOf(D) : "#3a2616"};border:3px solid #5a3a22;border-bottom:0`);
  if (open && D.rain) for (const [dx, dy] of [[-9, 44], [-2, 32], [4, 47], [-7, 20], [3, 12], [-3, 5]]) h += box(x + dx, dy, 2, 8, "background:#cfe4ff;transform:skewX(-14deg)");
  if (open && D.snow) for (const [dx, dy] of [[-9, 46], [-1, 36], [4, 50], [-7, 24], [3, 16], [-3, 8]]) h += box(x + dx, dy, 3, 3, "background:#fff;border-radius:3px");
  h += box(x - 12, 0, 24, 57, "background:#33617f;border:2px solid #22405a;transform-origin:100% 50%;transform:scaleX(" + (open ? 0.2 : 1) + ")").replace("></div>", ` data-nv="panel" data-open="${open ? 1 : 0}"></div>`);
  if (!open) h += box(x - 8, 28, 3, 3, "background:#f2c443");
  return h;
}
// the floor: pale tiles over the gap above the card, high enough that the
// snow on the card's edge never lies in the room
const FLOOR = 10;
function floorHtml(D, W) {
  const sink = D.snow ? 3 : 0;
  let h = box(0, -sink, W, FLOOR + sink, "background:#bda583;border-top:2px solid #8f7654;border-radius:0 0 4px 4px").replace("></div>", ' data-nv="floor"></div>');
  for (let x = 20; x < W - 6; x += 26) h += box(x, -sink, 1, FLOOR + sink - 2, "background:#a58c69");
  return h;
}
const chairHtml = (x) => box(x - 8, 0, 16, 34, "border:3px solid #8a5a34;border-top-width:5px;border-bottom:0;border-radius:4px 4px 0 0").replace("></div>", ' data-nv="seat"></div>') + box(x - 5, 21, 10, 3, "background:#8a5a34");
const clothHtml = (w) => box(-2, 3, w + 4, TOP - 3, "background:#f4f2ea;border:1px solid #9db8dc;border-top:2px solid #fff;border-radius:2px 2px 5px 5px").replace("></div>", ' data-pm="cloth"></div>');
const tableIn = (w, cloth) => box(3, 0, 5, TOP - 3, "background:#6a4226") + box(w - 8, 0, 5, TOP - 3, "background:#6a4226") + box(0, TOP - 4, w, 4, "background:#a7663f;border:1px solid #5a3018") + (cloth ? clothHtml(w) : "");
// what stands in the room between two scenes, drawn into it: the table, the
// things on it, and everybody who stays, each where the last scene left it
function keptHtml(S, D, Q) {
  const up = D.cap || 0, list = [
    ...(D.people || []).map((p) => [p.z, pic(people[`${p.who}-${p.wear}`]()[p.who], frameOf(p.pose), p.x, p.up + up - 2, `data-nv="still" data-who="${p.who}"`, p.d < 0)]),
    ...(D.table && Q.l != null ? [[3, `<div data-nv="walltable" style="position:absolute;left:${Q.l}px;bottom:${D.table.up + up}px;width:${Q.r - Q.l}px;height:${TOP}px">${tableIn(Q.r - Q.l, D.table.cloth)}</div>`]] : []),
    ...(D.things || []).map((t) => [t.z, pic(S[t.n], t.f, t.x, t.up + up, `data-nv="kept" data-pm="${t.n}"`)]),
  ];
  return list.sort((a, b) => a[0] - b[0]).map((i) => i[1]).join("");
}
function roomHtml(S, D, W) {
  const Q = placesOf(W);
  let h = "";
  if (!D.low) {
    // the back doorway, the shelf with its lamp, the window, the street door
    if (Q.size !== "narrow") h += box(Q.jamb - 32, 0, 32, 58, "background:rgba(70,44,30,.42);border:3px solid #7a4f2c;border-bottom:0").replace("></div>", ' data-nv="doorway"></div>');
    if (Q.size === "full") {
      const lx = Q.gx + 96;
      h += box(lx - 26, 52, 52, 4, "background:#8a5a34;border:1px solid #4a2c16");
      const lamp = (x) => box(x - 10, 54, 20, 20, "background:radial-gradient(circle,rgba(255,214,110,.75),rgba(255,214,110,0) 70%)") + box(x - 4, 56, 8, 6, "background:#a7663f;border:1px solid #5a3018;border-radius:2px") + box(x - 2, 62, 4, 7, "background:#ffd23a;border:1px solid #c07a10;border-radius:4px 4px 2px 2px").replace("></div>", ' data-nv="lamp"></div>');
      if (D.lamp) h += lamp(lx - 14);
      if (D.storm) h += lamp(lx + 14);
    }
    if (Q.window != null) h += windowHtml(Q.window, D, Q.sill);
    if (Q.door != null) h += doorHtml(Q.door, D);
    h += floorHtml(D, W);
    h += pic(S.tree, 0, Q.tree, 0, 'data-nv="tree"');
    // the chairs: one at the table's head, a row behind it
    if (Q.head != null) h += pic(S.chair, 0, Q.head + 3, 0, 'data-nv="head"') + (D.rug ? box(Q.head - 9, 14, 7, 16, "background:#5f7f3a;border:1px solid #46602a").replace("></div>", ' data-nv="rug"></div>') : "");
    for (const [n, x] of Object.entries(Q.seats)) if (!(D.taken || []).includes(n)) h += chairHtml(x);
  }
  h += pic(S.nativity, 0, Q.x0 + NAT_W + 2, 0, 'data-nv="nativity"');
  if (D.figure) h += pic(S.baby, 1, Q.manger, 2 * LAID, 'data-nv="figure"');
  for (const p of Q.pots) h += pic(S.pot, 0, p, 0, 'data-nv="pot"');
  for (const [i, k] of (D.parcels || []).entries()) if (k != null && !D.low) h += pic(S[`parcel${k}`], 0, ...Q.parcels[i], 'data-nv="parcel"');
  return h + keptHtml(S, D, Q);
}

// ---- the stage: where a scene plays
const roomOfCard = (c) => (c.room != null ? c.room : c.top - KEEP.y);
function chooseCard(run, last) {
  const own = ownCard(run), fit = DECOR.forPass(run.owner).filter((c) => c.el !== own && c.r - c.l >= LEAST && c.top > 0 && c.top < innerHeight * 0.92 && roomOfCard(c) >= ROOM);
  const score = (c) => (c.r - c.l >= FULL ? 1000 : c.r - c.l >= MID ? 500 : 0) + Math.min(SET_H, roomOfCard(c)) * 3 + (c.el === last ? 40 : 0) + Math.min(400, c.r - c.l) / 10 - Math.min(450, inkCost(c, c.l, c.r - c.l, 64) / 20);
  return fit.sort((a, b) => score(b) - score(a))[0] || null;
}
// The room stays for the whole window: the next scene finds it as the last one
// left it (run.nvRoom), on the same card and as wide. set: what this scene wants
// of it; a room halted by a scroll keeps nobody, and everybody fades in again.
function makeStage(run, card, S, set) {
  const W = card ? Math.round(card.r - card.l) : Math.min(innerWidth, 560), was = run.nvRoom;
  const same = was && was.W === W && (card ? was.card && was.card.el === card.el && was.decor && !was.decor.dead && !was.decor.leaving : !was.card && was.el && was.el.isConnected);
  const at = { card, x0: card ? card.l : 0, y: card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2, fresh: !same || was.halted, halted: false };
  if (same) {
    Object.assign(was.D, set, { cap: card && card.cap ? 2 : 0 });
    Object.assign(was, at);
    was.paint();
    return was;
  }
  if (was) closeStage(was);
  const D = { people: [], things: [], table: null, ...set, cap: card && card.cap ? 2 : 0 }, st = (run.nvRoom = { W, D, el: null, decor: null, ...at });
  if (card) {
    st.decor = run.decorate({
      id: "navidad", zone: "top", inset: 0, sink: 0, h: SET_H, data: { D },
      pick: (cards) => cards.filter((c) => c.el === card.el),
      grow: (b) => fadeIn(b, 600), leave: (g) => fadeOut(g, 700),
      draw: (b) => { st.el = b.el; b.el.innerHTML = roomHtml(S, b.data.D, b.w); },
    });
    st.paint = () => { if (st.decor && !st.decor.dead) DECOR.redraw(st.decor); };
  } else {
    D.low = true;
    const el = document.createElement("div");
    el.dataset.sfFixed = "";
    el.dataset.sfDecor = "navidad";
    el.style.cssText = `position:absolute;left:0;top:${st.y - SET_H}px;width:${W}px;height:${SET_H}px`;
    el.innerHTML = roomHtml(S, D, W);
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    st.el = el;
    st.paint = () => { el.innerHTML = roomHtml(S, D, W); };
    run.atEnd(() => (el.isConnected ? fadeOut(el, 700) : null));
  }
  st.q = (name) => { const b = st.decor ? boxesOf(st.decor)[0] : null; const root = b ? b.el : st.el; return root && root.isConnected ? root.querySelector(`[data-nv="${name}"]`) : null; };
  return st;
}
const closeStage = (st) => { if (st.decor) DECOR.retire(st.decor); else if (st.el) { const el = st.el; fadeOut(el, 700).then(() => el.remove(), () => el.remove()); } };

// ---- the people and the things on the stage
const SPEED = 55;
const GIRL = { name: "girl" }; // the one the live self-test looks for
const wait = (X, ms) => $(X.C.wait(ms));
const at = (X, sx) => X.st.x0 + sx;
const wearOf = (X, who) => {
  const P = X.P;
  if (who === "grandma") return P.day && X.scene !== "presents" ? "scarf" : P.hot ? "hot" : "plain";
  if (who === "father" && P.day && X.scene !== "presents") return "gloves";
  return P.hot ? "hot" : "plain";
};
function actor(X, who, wear = wearOf(X, who), speed = SPEED) {
  const a = X.C.actor(people[`${who}-${wear}`]()[who], who, { speed, cycle: 440 });
  a.who = who; a.wear = wear;
  a.el.sq.style.opacity = 0;
  a.el.style.zIndex = 1 + X.off;
  X.C.place(a, -999, X.st.y, 1);
  return a;
}
const frameOf = (name) => Math.max(0, NAMES.indexOf(name));
const pose = (X, a, name, d = a.d) => { if (!a) return; a.pose = name; a.el.dataset.pose = name; X.C.pose(a, frameOf(name), d); };
const dress = (X, a, wear) => { a.wear = wear; X.C.swap(a, people[`${a.who}-${wear}`]()[a.who]); };
const unhide = (X, a, ms = 500) => { a.el.sq.style.opacity = 1; X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); };
async function go(X, a, sx, name = "stand", speed = a.speed) {
  const w = NAMES.indexOf(`${name}.w`);
  a.carry = w > 0 ? w : null;
  a.el.dataset.pose = name;
  await $(X.C.walk(a, X.L, at(X, sx), speed));
  pose(X, a, name);
  return true;
}
// backwards, still turned to whom she draws along
async function draws(X, a, sx, name, speed) {
  const x0 = a.x, x1 = at(X, sx), d = a.d;
  X.C.pose(a, { from: NAMES.indexOf(`${name}.w`), n: 2, ms: 240 }, d);
  a.x = x1;
  await $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x1, a.y)], (Math.abs(x1 - x0) / speed) * 1000));
  pose(X, a, name, d);
}
// in at the stage's right end (or from behind a jamb), walking to sx
async function enter(X, a, sx, name = "stand", speed = a.speed, delay = 0, from = X.st.W - 10) {
  if (delay) await wait(X, delay);
  X.C.place(a, at(X, from), X.st.y, Math.sign(sx - from) || 1);
  unhide(X, a);
  return go(X, a, sx, name, speed);
}
// a file of walkers in at the right end, the front one first, keeping its places
const file = (X, list, speed = SPEED) => Promise.all(list.map((m, i) => enter(X, m.a, m.to, m.name || "stand", speed, i ? ((m.to - list[0].to) / speed) * 1000 : 0, X.st.W - 10)));
async function walkOff(X, a, sx, name = "stand", speed = a.speed) {
  const ms = (Math.abs(at(X, sx) - a.x) / speed) * 1000, fade = Math.min(500, ms);
  X.run.fx(a.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: fade, delay: Math.max(0, ms - fade), fill: "forwards" }).finished.then(() => { a.el.sq.style.opacity = 0; }, () => {});
  await go(X, a, sx, name, speed);
  return true;
}
// In at a doorway whose right jamb is at jx, and out of it: the walker passes
// behind the jamb bit by bit, solid all the way; nobody fades before a wall.
const HALF = 18;
const jambCut = (X, a, x, jx) => `inset(-60px ${Math.max(0, Math.round(x + a.w / 2 - at(X, jx)))}px -20px -40px)`;
async function throughDoor(X, a, x1, jx, name, speed) {
  const x0 = a.x, xe = at(X, x1), meet = at(X, jx) - a.w / 2, u = (meet - x0) / (xe - x0);
  const kf = [{ clipPath: jambCut(X, a, x0, jx) }, { clipPath: jambCut(X, a, xe, jx) }];
  if (u > 0 && u < 1) kf.splice(1, 0, { clipPath: jambCut(X, a, meet, jx), offset: u });
  X.run.fx(a.el.sq, kf, { duration: (Math.abs(xe - x0) / speed) * 1000, fill: "forwards" });
  return go(X, a, x1, name, speed);
}
async function intoDoor(X, a, jx, name = "stand", speed = a.speed) {
  await throughDoor(X, a, jx + HALF, jx, name, speed);
  a.el.sq.style.opacity = 0;
  a.gone = true;
}
async function outOfDoor(X, a, jx, sx, name = "stand", speed = a.speed) {
  X.C.place(a, at(X, jx + HALF), X.st.y, -1);
  a.el.sq.style.opacity = 1;
  a.gone = false;
  return throughDoor(X, a, sx, jx, name, speed);
}
// the street door swings open, or shut (in the heat it stands open)
async function swing(X, open) {
  const D = X.st.D, turn = (a, b) => { const p = X.st.q("panel"); if (p) X.run.fx(p, [{ transform: `scaleX(${a})` }, { transform: `scaleX(${b})` }], { duration: 340, easing: "ease-in-out", fill: "forwards" }); };
  if (D.hot || X.Q.door == null || !!D.open === open) return;
  if (open) { D.open = true; X.st.paint(); turn(1, 0.2); return wait(X, 340); }
  turn(0.2, 1);
  await wait(X, 340);
  D.open = false;
  X.st.paint();
}
// in from the street, solid, past the open door's frame
const fromStreet = (X, a, sx, name = "stand", speed = a.speed) => outOfDoor(X, a, X.Q.door + 12, sx, name, speed);

// a thing on the stage: its middle at sx, its bottom edge `up` px above the edge
// (the table itself is 3; X.off lifts a scene that plays in front of it)
function put(X, name, sx, up, f = 0, z = 3) {
  const sp = X.T[name], el = frameEl(sp, f, 0, 0, { attrs: `data-pm="${name}"` });
  if (!X.st.card) el.dataset.sfFixed = "";
  el.dataset.nv = "prop";
  el.sp = sp; el.pm = name; el.f = f;
  el.style.zIndex = (z ? z + 1 : 0) + X.off;
  el.style.transform = propAt(X, el, sx, up);
  el.at = [sx, up];
  X.run.stage.appendChild(el);
  X.loose.push(el);
  return el;
}
const face = (el, f) => { el.f = f; setFrame(el, el.sp, f); };
const propAt = (X, el, sx, up) => `translate(${Math.round(at(X, sx) - el.sp.w / 2)}px,${Math.round(X.st.y - up - el.sp.h)}px)`;
function slide(X, el, sx, up, ms, hop = 0) {
  el.at = [sx, up];
  const from = el.style.transform, to = propAt(X, el, sx, up), [a, b] = [from, to].map((t) => t.match(/-?\d+/g).map(Number));
  return $(X.C.move(el, [{ transform: from }, ...(hop ? [{ transform: `translate(${(a[0] + b[0]) / 2}px,${Math.min(a[1], b[1]) - hop}px)` }] : []), { transform: to }], ms));
}
// ---- a thing in somebody's hand, in front of the table: one forearm is a thing
// of its own then (the pose leaves that arm out: free, sitFree, crouchFree),
// seen from the shoulder on
const ARM_W = 32, ARM_H = 8;
const sleeveOf = (a) => (["rain", "snow", "cold"].includes(a.wear) ? "J" : a.wear === "hot" ? "s" : PEOPLE[a.who].c[1]);
const handX = (el, sx, d) => sx - d * (el.sp.w / 2 - 5);
function armAt(X, a, d, hx, up) {
  const ax = a.x - X.st.x0, l = d > 0 ? hx - ARM_W + 4 : hx - 4, off = Math.round(Math.max(0, d > 0 ? ax - 2 - l : l + ARM_W - ax - 2));
  return { transform: `translate(${Math.round(at(X, l))}px,${Math.round(X.st.y - up - ARM_H)}px)`, clipPath: `inset(0px ${d > 0 ? 0 : off}px 0px ${d > 0 ? off : 0}px)` };
}
const armUp = (el, up) => up + Math.round(Math.max(0, el.sp.h - ARM_H) / 2);
function moveArm(X, a, hx, up, ms) {
  const g = a.grip, from = { transform: g.arm.style.transform, clipPath: g.arm.style.clipPath }, to = armAt(X, a, g.d, hx, up);
  g.arm.style.clipPath = to.clipPath;
  return $(X.C.move(g.arm, [from, to], ms));
}
const freeOf = (a) => (/^sit/.test(a.pose) ? "sitFree" : /^crouch/.test(a.pose) ? "crouchFree" : "free");
// a's arm goes out to el and takes hold of it, on its own side
async function grasp(X, a, el, ms = 200) {
  const [sx, up] = el.at, d = Math.sign(sx - (a.x - X.st.x0)) || a.d, was = a.pose;
  pose(X, a, freeOf(a), d);
  const arm = put(X, `arm${sleeveOf(a)}`, 0, 0, d > 0 ? 0 : 1, 5);
  arm.style.zIndex = +a.el.style.zIndex + 5;
  a.grip = { arm, d, el, was: /Free|free/.test(was) ? "stand" : was };
  Object.assign(arm.style, armAt(X, a, d, a.x - X.st.x0 + d * 5, armUp(el, up)));
  return moveArm(X, a, handX(el, sx, d), armUp(el, up), ms);
}
// el goes to a place in the hands that hold it
async function carry(X, hands, el, sx, up, ms) {
  await Promise.all([slide(X, el, sx, up, ms), ...hands.map((a) => moveArm(X, a, handX(el, sx, a.grip.d), armUp(el, up), ms))]);
}
// the hand lets go and comes back
async function letGo(X, a, name, ms = 180) {
  const g = a.grip;
  if (!g) return;
  await moveArm(X, a, a.x - X.st.x0 + g.d * 5, armUp(g.el, g.el.at[1]), ms);
  g.arm.remove();
  a.grip = null;
  pose(X, a, name || g.was);
}
// before the body, the other hand takes over (from one side to the other)
async function turnHand(X, a, d, ms) {
  const g = a.grip;
  if (g.d === d) return;
  await carry(X, [a], g.el, a.x - X.st.x0, g.el.at[1], ms);
  g.d = d;
  face(g.arm, d > 0 ? 0 : 1);
  a.d = d;
  pose(X, a, a.pose, d);
  Object.assign(g.arm.style, armAt(X, a, d, handX(g.el, g.el.at[0], d), armUp(g.el, g.el.at[1])));
}
// from a's hand to b's: both hold it, then a lets go
async function pass(X, a, b, el, up, ms = 190, rest, take = 130) {
  const ax = a.x - X.st.x0, bx = b.x - X.st.x0, d = Math.sign(bx - ax);
  await turnHand(X, a, d, ms / 2);
  await carry(X, [a], el, (ax + bx) / 2, up, ms);
  await grasp(X, b, el, take);
  safe(() => letGo(X, a, rest, 140));
}
// where a's front hand is on the stage, in a pose: [sx, up]
const handAt = (X, a, name, d = a.d) => { const [dx, up] = handOf(PEOPLE[a.who].kind, POSES[name]); return [a.x - X.st.x0 + d * dx, X.st.y - a.y + up]; };
const note = (X, sx, up, sp = "note", o = {}) => rise(X.run, X.run.stage, X.T[sp], at(X, sx), X.st.y - up, { up: 20, ms: 1300, hold: 0.7, dx: 4, ...o });
const over = (X, a) => [a.x - X.st.x0 + a.d * 10, X.st.y - a.y + a.h - 2 * PTOP + 2];
// steam over a pot or a cup, until the scene ends
async function steam(X, sx, up) {
  while (!X.over) {
    const el = document.createElement("div");
    el.dataset.pm = "steam";
    if (!X.st.card) el.dataset.sfFixed = "";
    el.style.cssText = "position:absolute;left:0;top:0;width:10px;height:16px;opacity:0;z-index:4";
    el.innerHTML = ["#7f92b0;stroke-width:4", "#fff;stroke-width:2"].map((c) => `<svg width="10" height="16" viewBox="0 0 10 16" style="position:absolute;left:0;top:0;fill:none;stroke-linecap:round;stroke:${c}"><path d="M5 14 C1 10 9 8 5 5 C3 3 5 2 6 2"/></svg>`).join("");
    X.run.stage.appendChild(el);
    const now = (v) => (typeof v === "function" ? v() : v), x = at(X, now(sx)) - 5 + (Math.random() * 6 - 3), y = X.st.y - now(up) - 16;
    X.run.fx(el, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { opacity: 0.95, offset: 0.3 }, { transform: `translate(${x + 2}px,${y - 14}px)`, opacity: 0 }], { duration: 1500, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
    if (!(await X.C.wait(550))) return;
  }
}
// ---- the long table, in front of those at it
function tableEl(X, l, r, cloth) {
  const el = document.createElement("div");
  el.dataset.nv = "table";
  if (!X.st.card) el.dataset.sfFixed = "";
  el.w = r - l;
  el.at = [l, 0];
  el.style.cssText = `position:absolute;left:0;top:0;width:${el.w}px;height:${TOP}px;z-index:3;transform-origin:50% 100%;transform:translate(${Math.round(at(X, l))}px,${Math.round(X.st.y - TOP)}px)`;
  el.innerHTML = tableIn(el.w, cloth);
  X.run.stage.appendChild(el);
  X.loose.push(el);
  return el;
}
const comeUp = (X, el, ms = 600) => { X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); return el; };
const dish = (X, name, sx, up = TOP, z = 3) => comeUp(X, put(X, name, sx, up, 0, z));
const fadeAway = (X, el, ms = 500) => { el.going = true; X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()); };
// What the last scene left becomes this one's, at the same place and in the
// same step; the picture of it goes from the room a moment later.
async function takeOver(X) {
  const { st, Q } = X, D = st.D, kept = D.people.length || D.things.length;
  X.old = []; X.here = {};
  X.tb = { cloth: !!(D.table && D.table.cloth), up: D.table ? D.table.up : 0 };
  if (!D.low && Q.l != null) {
    X.table = tableEl(X, Q.l, Q.r, X.tb.cloth);
    X.table.style.transform = `translate(${Math.round(at(X, Q.l))}px,${Math.round(st.y - TOP - X.tb.up)}px)`;
    if (st.fresh) comeUp(X, X.table);
  }
  for (const t of D.things) { const el = put(X, t.n, t.x, t.up, t.f); el.style.zIndex = t.z; X.old.push(el); }
  for (const p of D.people) {
    const a = (X.here[p.who] = actor(X, p.who, p.wear));
    X.C.place(a, at(X, p.x), st.y - p.up, p.d);
    a.el.style.zIndex = p.z;
    a.el.sq.style.opacity = 1;
    pose(X, a, p.pose, p.d);
  }
  if (kept) await wait(X, 140);
  if (!kept && !D.table) return; // (a new room is still fading in)
  Object.assign(D, { people: [], things: [], table: null });
  st.paint();
}
// The scene is over: everybody and everything stays where it is, drawn into
// the room, until the next scene takes it over (or the window ends).
async function rest(X) {
  const { st } = X, D = st.D;
  for (const a of X.C.actors) if (a.grip) await letGo(X, a, /^sit/.test(a.pose) ? "sitSmile" : "stand");
  await wait(X, 300);
  if (X.C.halted || X.run.dead) return;
  X.over = true;
  D.people = X.C.actors.filter((a) => !a.gone && +a.el.sq.style.opacity !== 0).map((a) => ({ who: a.who, wear: a.wear, pose: a.pose, d: a.d, x: a.x - st.x0, up: st.y - a.y, z: +a.el.style.zIndex }));
  D.things = X.loose.filter((el) => el.isConnected && el.sp && !el.going && !/^(arm.|shred|drop)$/.test(el.pm)).map((el) => ({ n: el.pm, f: el.f, x: el.at[0], up: el.at[1], z: +el.style.zIndex }));
  D.table = X.table ? { ...X.tb } : null;
  X.rested = true;
  st.paint();
  await wait(X, 160);
}
// The things this scene starts with: [name, x, up, frame, z (on the table 4)].
// What is there already stays, the rest fades in, what is not asked for fades
// away. → the things, in the same order.
function lay(X, list, cloth = X.tb.cloth) {
  const old = X.old.filter((el) => el.isConnected && !el.going), t = X.tb.up, ms = X.st.fresh ? 600 : 450;
  X.old = [];
  const out = list.map(([n, x, up = TOP, f = 0, z = 4]) => {
    const u = up >= TOP - 6 && z === 4 ? up + t : up, i = old.findIndex((el) => el.pm === n && Math.abs(el.at[0] - x) <= 3 && Math.abs(el.at[1] - u) <= 3);
    const el = i >= 0 ? old.splice(i, 1)[0] : comeUp(X, put(X, n, x, u, f), ms);
    face(el, f);
    el.style.zIndex = z;
    return el;
  });
  for (const el of old) if (el.pm === "brolly") X.old.push(el); else fadeAway(X, el);
  if (cloth !== X.tb.cloth && X.table) {
    X.tb.cloth = cloth;
    X.table.innerHTML = tableIn(X.table.w, true);
    const c = X.table.querySelector('[data-pm="cloth"]');
    if (cloth) comeUp(X, c, ms); else fadeAway(X, c);
  }
  return out;
}
// the poinsettias the uncle brought: one on the table's end, one by the door
const potsOf = (X) => (X.Q.potFloor == null || X.st.D.low || !morePots(X.scene, X.P.day) ? [] : [["pot", X.Q.potFloor, 0, 0, 5], ...(X.Q.potTop == null ? [] : [["pot", X.Q.potTop]])]);
// the table with all that is on it, back to the wall or forward again
async function slideTable(X, up, ms = 900) {
  const dy = X.tb.up - up, on = X.loose.filter((el) => el.isConnected && el.sp && !el.going && el.style.zIndex === "4");
  X.tb.up = up;
  await Promise.all([X.table, ...on].map(async (el) => {
    const from = el.style.transform, [x, y] = from.match(/-?\d+/g).map(Number);
    await X.C.move(el, [{ transform: from }, { transform: `translate(${x}px,${y + dy}px)` }], ms);
    el.at = [el.at[0], el.at[1] - dy];
  }));
}
// ---- who comes, who stays, who goes: behind the table (z 1) or before it (7)
const BEHIND = 1, BEFORE = 7;
// round the table's nearer end to the other side of it
async function route(X, a, x, z = +a.el.style.zIndex, name = "stand", speed = a.speed) {
  const { Q, st } = X, now = a.x - st.x0;
  if (z !== +a.el.style.zIndex && Q.l != null) {
    const L = Q.l - 17, R = Math.min(Q.r + 14, st.W - 10), way = (e) => Math.abs(now - e) + Math.abs(e - x), e = Q.size === "full" && way(R) < way(L) ? R : L;
    if (now > L) await go(X, a, e, name, speed);
  }
  a.el.style.zIndex = z;
  return go(X, a, x, name, speed);
}
const sitUp = (X, a) => { if (a.y !== X.st.y) X.C.place(a, a.x, X.st.y); };
function settle(X, a, w) {
  X.C.place(a, at(X, w.x), X.st.y - (w.up || 0), w.d || 1);
  const wear = w.wear || wearOf(X, w.who);
  if (wear !== a.wear) dress(X, a, wear);
  pose(X, a, w.pose || "stand", w.d || 1);
}
// out to the next room through the back doorway (with none: off at the right end)
async function goOut(X, a, delay = 0, name = "stand") {
  const { Q, st } = X;
  await wait(X, delay);
  sitUp(X, a);
  if (name === "lug" && Q.seats[a.who]) { await route(X, a, Q.seats[a.who], BEHIND, "lug"); name = "stand"; } // (her chair goes back to its place first)
  if (Q.jamb == null || Q.size === "narrow" || st.D.low) return walkOff(X, a, st.W - 6, name).then(() => { a.gone = true; });
  if (a.x - st.x0 > Q.jamb - 14) await go(X, a, Q.jamb - 14, name);
  return intoDoor(X, a, Q.jamb - 3, name);
}
// in from the next room to a place
async function come(X, a, w, delay = 0) {
  const { Q, st } = X, z = w.z || BEFORE;
  await wait(X, delay);
  a.el.style.zIndex = z;
  if (Q.size === "narrow" || st.D.low) await enter(X, a, w.x, w.name);
  else { await outOfDoor(X, a, Q.jamb - 3, Q.jamb - 16, w.name); await go(X, a, w.x, w.name); }
}
// everybody to the scene's places. want: [{ who, x, z, pose, d, up, wear, name
// (the walk) }]. Who is here walks there, who is not comes from the next room
// (or is there from the start, with the room), who is not wanted leaves.
async function gather(X, want, out = {}) {
  const M = {}, jobs = [], gone = Object.keys(X.here).filter((n) => !want.some((w) => w.who === n)).sort((a, b) => X.here[a].x - X.here[b].x);
  gone.forEach((n, i) => jobs.push(goOut(X, X.here[n], i * 330, out[n])));
  let k = gone.length;
  for (const w of want) {
    const z = w.z || BEFORE, had = X.here[w.who], a = (M[w.who] = had || actor(X, w.who, w.wear, 75));
    a.speed = 75;
    if (!had && X.st.fresh) { a.el.style.zIndex = z; settle(X, a, w); unhide(X, a, 600); }
    else if (!had) jobs.push(come(X, a, { ...w, z }, k++ * 330).then(() => settle(X, a, w)));
    else if (Math.abs(a.x - X.st.x0 - w.x) < 2 && +a.el.style.zIndex === z) settle(X, a, w);
    else { sitUp(X, a); jobs.push(route(X, a, w.x, z, w.name).then(() => settle(X, a, w))); }
  }
  X.here = { ...M };
  await Promise.all(jobs);
  return M;
}
const seated = (X, who, seat = who, d = 1, pose = "sit") => ({ who, x: X.Q.seats[seat], z: BEHIND, up: RAISE[who], d, pose });
const atHead = (X, pose = "sit", wear) => ({ who: "grandma", x: X.Q.head, z: BEHIND, up: 8, d: 1, pose, wear });
// how high each sits (the small ones on more), so that the mouth is over the
// table and what stands on it (the uncle a little more, for his two hands)
const RAISE = { father: 8, mother: 8, uncle: 12, aunt: 8, girl: 15, brother: 14, cousin: 14 };

const sleepingDog = (X, sx, name = "dog") => {
  const had = X.old.find((el) => el.pm === name && el.isConnected && !el.going), el = had || comeUp(X, put(X, name, sx, 0));
  X.old = X.old.filter((e) => e !== had);
  el.style.zIndex = BEFORE;
  follow(X.run, el, () => { if (!X.over) face(el, Math.floor(performance.now() / 1200) % 2); return !X.over; }, 600).catch(() => {});
  return el;
};
// the dog comes in from the next room and lies down in its place
async function dogComes(X, sx) {
  const { Q } = X, jx = Q.jamb - 3, el = put(X, "dog", jx + 24, 0, 5), half = el.sp.w / 2, cut = (x) => `inset(-20px ${Math.max(0, Math.round(x + half - jx))}px -4px -20px)`;
  el.style.zIndex = BEFORE;
  const ms = ((jx + 24 - sx) / 40) * 1000;
  let on = true;
  follow(X.run, el, () => { if (on) face(el, 5 + (Math.floor(performance.now() / 160) % 2)); return on; }, 160).catch(() => {});
  X.run.fx(el, [{ clipPath: cut(jx + 24) }, { clipPath: cut(sx) }], { duration: ms, fill: "both" });
  await slide(X, el, sx, 0, ms);
  on = false;
  face(el, 4);
  await wait(X, 500);
  X.old.push(el);
  return sleepingDog(X, sx);
}

// the wind at the open door shakes the poinsettia beside it
function shakePot(X, el) {
  if (!X.P.wind || !el) return;
  const t = el.style.transform.replace(/ ?rotate.*/, "");
  el.style.transformOrigin = "50% 100%";
  X.shaken = (X.shaken || 0) + 1;
  X.run.stage.dataset.nvShaken = X.shaken;
  X.run.fx(el, [0, -14, 12, -12, 10, -9, 6, 0].map((d) => ({ transform: `${t} rotate(${d}deg)` })), { duration: 1700 });
}

// ---- the scenes
async function emptyManger(X) {
  await gather(X, []);
  lay(X, [["dog", X.Q.dog, 0, 0, BEFORE]].filter(() => X.old.some((el) => el.pm === "dog")), false);
  sleepingDog(X, X.Q.dog);
  await wait(X, 9000);
  return rest(X);
}
// the table after the feast: cleared but for the fruit and two cups
const cleared = (X) => (X.Q.l == null ? [] : [...potsOf(X), ["cup", X.Q.l + 24], ...(X.Q.size === "full" ? [["fruit", X.Q.l + 62], ["cup", X.Q.l + 88]] : [["fruit", X.Q.l + 48]])]);
async function roomNight(X) {
  const { Q } = X, slept = X.old.some((el) => el.pm === "dog"), came = !X.st.fresh && !slept && Q.size !== "narrow" && !X.st.D.low;
  const floor = Q.size === "narrow" || X.st.D.low ? [Q.gx + 48, Q.gx + 62] : [Q.l + 52, Q.l + 76];
  await gather(X, [], { uncle: "book", mother: "doll" }); // (with what they were given in their hands)
  lay(X, [...cleared(X), ["string", floor[0], 0, 0, 6], ["wrap", floor[1], 0, 0, 6], ...(slept ? [["dog", Q.dog, 0, 0, BEFORE]] : [])], true);
  if (slept) X.old.push(X.loose.find((el) => el.pm === "dog"));
  if (came) await dogComes(X, Q.dog); else sleepingDog(X, Q.dog);
  await wait(X, 9000);
  return rest(X);
}

async function cooking(X) {
  const { st, Q } = X, full = Q.size === "full";
  // she tears the fish with both hands; the shreds fall into the bowl before her
  const shredding = (g, i, sx) => {
    pose(X, g, i % 2 ? "shred2" : "shred");
    if (i % 2) for (const [dx, up] of [[-3, 26], [0, 23], [3, 28]]) { const bit = put(X, "shred", sx + dx, up, 0, 3); safe(async () => { await slide(X, bit, sx + dx, TOP + 2, 420); bit.remove(); }); }
  };
  if (Q.size === "narrow") {
    // (no room for the long table: a small one of her own)
    const x = Q.gx + 2, M = await gather(X, [{ who: "grandma", x, z: BEHIND, pose: "shred", d: 1 }]);
    lay(X, []);
    const own = comeUp(X, tableEl(X, x - 3, Math.min(st.W - 2, x + 34), false)), bowl = dish(X, "bowl", x + 13, TOP, 4);
    await wait(X, 800);
    for (let i = 0; i < 16; i++) { shredding(M.grandma, i, x + 13); await wait(X, 450); }
    pose(X, M.grandma, "stand", 1);
    fadeAway(X, own); fadeAway(X, bowl);
    return rest(X);
  }
  const gx = Q.l + (full ? 8 : 2), mx = full ? gx + 60 : Q.l + 48, bx = full ? gx + 95 : Q.r - 7, bowlX = gx + 13, potX = mx - (full ? 17 : 14), dadX = Q.r - 42, tx = dadX + 24;
  const again = X.here.father, brought = X.old.some((el) => el.pm === "turkey");
  const want = [{ who: "grandma", x: gx, z: BEHIND, pose: "shred" }, { who: "mother", x: mx, z: BEHIND, pose: "stir", d: -1 }, { who: "brother", x: bx, z: BEHIND, up: 8, d: -1 }];
  if (again) want.push({ who: "father", x: dadX, d: 1, pose: "smile" });
  // (the small one on a stool)
  const ready = lay(X, [["bowl", bowlX], ["pan", potX], ["spoon", mx + (full ? 22 : 17), TOP - 2], ["stool", bx, 0, 0, 0], ...(brought && again ? [["turkey", tx]] : [])], false);
  const { grandma: g, mother: m, brother: b, father: dad } = await gather(X, want), second = ready[2];
  safe(() => steam(X, potX - 6, TOP + 12));
  let on = true;
  const work = safe(async () => {
    for (let i = 0; on; i++) {
      shredding(g, i, bowlX);
      if (m.busy !== true) pose(X, m, i % 2 ? "stir2" : "stir");
      if (!(await X.C.wait(450))) return;
    }
  });
  await wait(X, 1400);
  // the father carries the turkey past them all, along the front of the table to
  // its end; the next time he carries it back to the next room
  if (full && dad) {
    const t = ready[4];
    pose(X, dad, "turkeyDown", 1);
    await wait(X, 350);
    if (t) t.remove();
    pose(X, dad, "turkey", 1);
    await wait(X, 300);
    await goOut(X, dad, 0, "turkey");
    delete X.here.father;
  } else if (full) {
    const father = (X.here.father = actor(X, "father", undefined, 45));
    father.el.style.zIndex = BEFORE;
    await outOfDoor(X, father, Q.jamb - 3, Q.jamb - 16, "turkey", 45);
    await go(X, father, dadX, "turkey", 45);
    await wait(X, 300);
    pose(X, father, "turkeyDown", 1);
    await wait(X, 600);
    const [hx, hy] = handAt(X, father, "turkeyDown"), t = put(X, "turkey", hx - 2, hy - 3);
    t.style.zIndex = BEFORE + 1;
    pose(X, father, "reach", 1);
    await slide(X, t, tx, TOP, 300);
    t.style.zIndex = 4;
    await wait(X, 300);
    pose(X, father, "smile", 1);
  } else await wait(X, 2500);
  // a spoon to lick: his hand is on it before hers leaves it
  m.busy = true;
  pose(X, m, "spoonGive", 1);
  await wait(X, 500);
  pose(X, b, "reach", -1);
  await wait(X, 500);
  pose(X, b, "taste", -1);
  pose(X, m, "reach", 1);
  await wait(X, 250);
  pose(X, b, "lick", -1);
  await wait(X, 700);
  // she takes another from the table and stirs on
  await grasp(X, m, second, 250);
  await carry(X, [m], second, mx + 13, TOP + 4, 300);
  second.remove();
  m.grip.arm.remove();
  m.grip = null;
  pose(X, m, "stir", -1);
  m.busy = false;
  await wait(X, 2600);
  on = false;
  await work;
  pose(X, b, "stand", -1);
  return rest(X);
}

async function setTable(X) {
  const { P, st, Q } = X;
  if (Q.size === "narrow") { const { grandma: g } = await gather(X, [{ who: "grandma", x: Q.gx + 4, d: -1 }]); lay(X, []); await wait(X, 5000); pose(X, g, "smile"); await wait(X, 3000); return rest(X); }
  const full = Q.size === "full", { l, r } = Q, table = X.table;
  // whoever was here goes to the next room; the table is bare, and a stack of
  // plates waits at each end of it (on a narrower card one between the two)
  const between = l + 34, stacks = lay(X, full ? [["stack", l + 10], ["stack", r - 40]] : [["stack", between]], false);
  if (!full) stacks.push(stacks[0]);
  await gather(X, []);
  // the two come in from the next room, the folded cloth on the girl's arms
  const girl = actor(X, GIRL.name, undefined, 70), other = actor(X, full ? "cousin" : "mother", undefined, 70);
  X.here = { girl, [other.who]: other };
  const lx = l + (full ? 26 : 16), rx = full ? r - 58 : r - 24, mx = Math.round((lx + rx) / 2), half = Math.min(18, Math.floor((rx - lx) / 2) - 2);
  const inTo = async (a, x, name, delay) => { await wait(X, delay); await outOfDoor(X, a, Q.jamb - 3, Q.jamb - 16, name, 70); return go(X, a, x, name, 70); };
  await Promise.all([inTo(other, mx + half, "stand", 0), inTo(girl, mx - half, "linen", 420)]);
  pose(X, other, "cloth", -1);
  pose(X, girl, "linen", 1);
  await wait(X, 350);
  const edge = (a, d, name = "cloth") => handAt(X, a, name, d);
  const sheet = document.createElement("div");
  sheet.dataset.pm = "sheet";
  sheet.dataset.nv = "prop";
  if (!st.card) sheet.dataset.sfFixed = "";
  sheet.style.cssText = "position:absolute;left:0;top:0;width:100px;height:8px;box-sizing:border-box;background:#f4f2ea;border:1px solid #8aa0c4;border-radius:2px;z-index:5;transform-origin:0 0";
  const span = (a, b, up) => `translate(${Math.round(at(X, a))}px,${Math.round(st.y - up - 2)}px) scaleX(${(b - a) / 100})`;
  const [a0] = edge(girl, 1), [b0, up] = edge(other, -1);
  sheet.style.transform = span(a0, b0, up);
  X.run.stage.appendChild(sheet);
  X.loose.push(sheet);
  pose(X, girl, "cloth", 1);
  await wait(X, 500);
  // they step apart, and the cloth opens between them
  const [a1] = [lx + (a0 - (mx - half))], [b1] = [rx + (b0 - (mx + half))];
  const open = X.run.fx(sheet, [{ transform: span(a0, b0, up) }, { transform: span(a1, b1, up) }], { duration: ((mx - half - lx) / 30) * 1000, fill: "forwards" });
  await Promise.all([go(X, girl, lx, "cloth", 30), go(X, other, rx, "cloth", 30), $(open.finished.then(() => true, () => false))]);
  pose(X, girl, "cloth", 1); pose(X, other, "cloth", -1);
  sheet.style.transform = span(a1, b1, up);
  await wait(X, 500);
  await $(X.C.move(sheet, [{ transform: span(a1, b1, up) }, { transform: span(l, r, TOP - 2) }], 600));
  X.tb.cloth = true;
  table.innerHTML = tableIn(table.w, true);
  sheet.remove();
  pose(X, girl, "stand", -1); pose(X, other, "stand", 1);
  // a plate off each stack, into its place
  const plate = async (a, k, x, d) => {
    const from = stacks[k].at[0], p = put(X, "plate", from, TOP + 4, 0, 4);
    face(stacks[k], 1);
    if (Math.abs(from - (a.x - st.x0)) > 28) await go(X, a, from - d * 22, "stand", 60);
    await grasp(X, a, p, 250);
    await carry(X, [a], p, from - d * 8, 12, 200);
    await turnHand(X, a, -d, 350);
    await carry(X, [a], p, x, TOP - 2, 350);
    await letGo(X, a, "stand");
  };
  await Promise.all([plate(girl, 0, lx + 24, -1), plate(other, 1, full ? rx - 24 : rx, 1)]);
  // (on a narrower card she makes room at the table's end)
  if (!full) { await go(X, other, l + 42, "stand", 60); pose(X, other, "stand", 1); }
  // the street door opens: the uncle, a poinsettia in each arm
  const uncle = actor(X, "uncle", P.coat, 40), ux = full ? r + 11 : r - 4;
  uncle.el.style.zIndex = BEFORE;
  X.here.uncle = uncle;
  await swing(X, true);
  await fromStreet(X, uncle, ux, "pots", 40);
  await wait(X, 500);
  const [hx, hy] = handAt(X, uncle, "pots", -1);
  let p = null;
  if (full) {
    // one on the table's end
    pose(X, uncle, "potsDown", -1);
    await wait(X, 400);
    const [px2, py2] = handAt(X, uncle, "potsDown", -1);
    p = put(X, "pot", px2 - 2, Math.max(TOP, py2 - 8));
    p.style.zIndex = BEFORE + 1;
    pose(X, uncle, "oneBack", -1);
    await grasp(X, uncle, p, 1);
    pose(X, uncle, "oneBack", -1);
    await carry(X, [uncle], p, Q.potTop, TOP, 400);
    p.style.zIndex = 4;
    await letGo(X, uncle, "oneBack");
    await wait(X, 200);
  } else {
    // (no room on the table: both stand on the floor by the door)
    p = put(X, "pot", hx - 2, hy - 8);
    p.style.zIndex = BEFORE + 1;
    pose(X, uncle, "oneBack", -1);
  }
  // (out before him while he stands, then down: never past his face)
  const down = async (el, x, name) => { const d = uncle.grip.d; await carry(X, [uncle], el, x, 14, 250); pose(X, uncle, "crouchFree", d); await carry(X, [uncle], el, x, 0, 500); await wait(X, 150); await letGo(X, uncle, name); el.style.zIndex = 5; };
  if (!full) { await grasp(X, uncle, p, 1); await down(p, r - 20, "oneBack"); pose(X, uncle, "oneBack", -1); }
  // the second one from the other arm, before him and down to the floor
  const now = uncle.x - st.x0, p2 = put(X, "pot", now + 16, 14);
  p2.style.zIndex = BEFORE + 1;
  pose(X, uncle, "free", 1);
  await grasp(X, uncle, p2, 1);
  await wait(X, 200);
  if (full) await turnHand(X, uncle, -1, 350);
  await down(p2, Q.potFloor, "crouch");
  await wait(X, 150);
  pose(X, uncle, "stand", -1);
  // (the wind at the open door, until it is shut)
  shakePot(X, p2);
  await wait(X, P.wind ? 1500 : 200);
  await swing(X, false);
  pose(X, uncle, "smile", -1);
  pose(X, girl, "smile", 1);
  await wait(X, 1500);
  return rest(X);
}

// what stands on the table for the dinner; it is laid before the lullaby already
function feast(X) {
  const { Q } = X, full = Q.size === "full", s = Q.seats, who = full ? "father" : "mother", side = full ? 1 : -1, cook = s.mother, rx = s[who] + side * 15;
  if (Q.l == null) return { list: [], key: [] };
  const all = { turkey: ["turkey", rx], punch: ["punch", cook + 15], cup1: ["cup", cook - 2, TOP + 4], cup2: ["cup", cook - 2], ladle: ["ladle", cook + 16, 20, 0, 3],
    plate1: ["served", Math.max(Q.l + 9, s[who] - side * 9), TOP + 4], plate2: ["served", Math.max(Q.l + 9, s[who] - side * 9)], knife: ["knife", rx, TOP, side > 0 ? 0 : 1],
    ...(full ? { green: ["green", s.girl + 2], tortillas: ["tortillas", s.uncle], red: ["red", s.brother], fruit: ["fruit", s.aunt] } : {}), discs: ["discs", full ? s.cousin : s.girl - 2] };
  return { key: Object.keys(all), list: [...Object.values(all), ...potsOf(X)] };
}
const PASS = 14; // what goes round goes at the table's edge, under every chin
async function dinner(X) {
  const { P, st, Q } = X, full = Q.size === "full";
  if (Q.size === "narrow") { const { grandma: g } = await gather(X, [{ who: "grandma", x: Q.gx, d: 1 }]); lay(X, []); await wait(X, 4000); pose(X, g, "smile"); await wait(X, 5000); return rest(X); }
  const { key, list } = feast(X), T = {}, got = lay(X, list, true);
  key.forEach((k, i) => { T[k] = got[i]; });
  // the father draws the table forward again, and everybody sits down; the
  // small one on a cushion, on the side he will lean to
  if (X.tb.up) {
    const f = X.here.father;
    if (f) { await go(X, f, Math.min(Q.r + 12, st.W - 12), "stand", 90); pose(X, f, "push", -1); await wait(X, 250); }
    await slideTable(X, 0, 700);
    if (f) pose(X, f, "stand", -1);
  }
  const names = Object.keys(Q.seats), lean = full ? 1 : -1, px = (a) => a.x - st.x0;
  const M = await gather(X, [atHead(X, "sit", P.cold ? "blanket" : undefined), ...names.map((n) => seated(X, n, n, n === "father" || n === "girl" || n === "brother" ? 1 : -1))]);
  if (st.D.rug) { st.D.rug = false; st.paint(); }
  const g = M.grandma, kid = M.brother;
  kid.el.style.zIndex = 2;
  comeUp(X, put(X, "cushion", px(kid) + (full ? 1 : -13), 20, 0, 0), 400);
  // the father stands to carve (without him the mother, on the side away from the small boy)
  const carver = M.father || M.mother, side = full ? 1 : -1, ladler = M.mother, potX = px(ladler) + 15, { discs, ladle, knife } = T, cups = [T.cup1, T.cup2], plates = [T.plate1, T.plate2];
  const up = (a) => { sitUp(X, a); pose(X, a, "stand"); }, down = (a) => { X.C.place(a, a.x, st.y - RAISE[a.who]); pose(X, a, "sit"); };
  up(carver);
  safe(() => steam(X, potX + (full ? 1 : -2), TOP + 10));
  const roast = px(carver) + side * 15;
  await wait(X, 500);
  await grasp(X, carver, knife);
  await carry(X, [carver], knife, roast, 20, 200);
  for (let i = 0; i < 5; i++) await carry(X, [carver], knife, roast + (i % 2 ? -3 : 5), i % 2 ? 18 : 21, 200);
  for (const p of plates) face(p, 1);
  await carry(X, [carver], knife, roast, TOP, 250);
  await letGo(X, carver, "stand");
  // plates from hand to hand down the table, each set down before the last
  for (const chain of full ? [["father", "mother", "girl", "uncle"], ["father", "mother", "girl"]] : [["mother", "girl"], ["mother", "brother"]]) {
    const el = plates.shift(), list = chain.map((n) => M[n]), end = list[list.length - 1];
    await grasp(X, list[0], el);
    for (let i = 1; i < list.length; i++) await pass(X, list[i - 1], list[i], el, PASS);
    // (set down at the near edge of the cloth: the dishes stay in sight behind it)
    await carry(X, [end], el, px(end) + end.grip.d * 3, PASS - 2, 250);
    await letGo(X, end, "sit");
  }
  if (full) down(carver);
  // the uncle tells something; the small one dozes against the aunt
  // (on a narrower card the grandmother tells, and he leans on his mother)
  const teller = M.uncle || g;
  if (!full) down(carver);
  if (M.aunt) pose(X, M.aunt, "sitSmile", -1);
  for (let i = 0; i < 10; i++) { if (i === 1 || i === 3) pose(X, kid, i > 1 ? "sitDoze" : "sitDrowse", lean); pose(X, teller, i % 2 ? "sitTalk2" : "sitTalk", full ? -1 : 1); await wait(X, 380); }
  for (const [n, a] of Object.entries(M)) if (n !== "brother") pose(X, a, "sitLaugh");
  await wait(X, 300);
  pose(X, kid, "sitDrowse", lean);
  await wait(X, 250);
  pose(X, kid, "sitSmile", -1);
  await wait(X, 900);
  for (const a of Object.values(M)) pose(X, a, "sit");
  // punch from the pot with the ladle, and the cups go round
  for (const [k, cup] of cups.entries()) {
    await grasp(X, ladler, cup);
    await turnHand(X, ladler, 1, 120);
    await carry(X, [ladler], cup, potX, TOP, 150);
    await letGo(X, ladler, "sitDip");
    // up out of the pot, down into the cup before it, and back: her hand on the ladle's end
    const dip = async (name, up, ms, z = 2) => { ladle.style.zIndex = z + 1; pose(X, ladler, name, 1); await slide(X, ladle, potX + 1, up, 120); await wait(X, ms); };
    await dip("sitDip", 20, 200);
    await dip("sitDipUp", 30, 120);
    await dip("sitDipOut", 25, 400, 4);
    await dip("sitDipUp", 30, 60, 4);
    await dip("sitDip", 20, 60);
    pose(X, ladler, "sit", 1);
    safe(() => steam(X, () => cup.at[0], () => cup.at[1] + 9));
    const way = (k ? [full ? "girl" : "brother"] : full ? ["father", "grandma"] : ["girl", "grandma"]).map((n) => M[n]), end = way[way.length - 1];
    await grasp(X, ladler, cup);
    for (let i = 0; i < way.length; i++) await pass(X, i ? way[i - 1] : ladler, way[i], cup, PASS);
    await carry(X, [end], cup, px(end) + end.grip.d * 14, PASS, 200);
    pose(X, end, "sitFreeSmile");
  }
  // the plate of fried discs goes round last
  const round = (full ? ["cousin", "aunt", "brother", "uncle"] : ["girl", "mother"]).map((n) => M[n]), end = round[round.length - 1];
  await grasp(X, round[0], discs);
  for (let i = 1; i < round.length; i++) await pass(X, round[i - 1], round[i], discs, PASS - 2, 230, "sitSmile");
  await carry(X, [end], discs, px(end) + end.grip.d * 4, PASS - 2, 200);
  await letGo(X, end, "sitSmile");
  await wait(X, 1200);
  return rest(X);
}

// the laying: to the manger, bend, and the figure lies in the straw
async function layFigure(X, g, family = []) {
  const { st, Q, D } = X;
  pose(X, g, "fold", -1);
  await wait(X, 1600);
  // the family steps up behind her, close to the nativity
  const steps = family.map(async ([a, x], i) => { await wait(X, 500 + i * 60); await go(X, a, x, "stand", 38); pose(X, a, "stand", -1); });
  await go(X, g, Q.lay, "cradle", 26);
  pose(X, g, "fold", -1);
  await wait(X, 400);
  pose(X, g, "lay", -1);
  await wait(X, 1300);
  // (the figure is drawn where it lies in her hands, in front of her until she
  // has stepped away from it: her body never hides it)
  const lying = put(X, "baby", Q.manger, 2 * LAID, 1, 3);
  pose(X, g, "laid", -1);
  diaryMark(D, "laid", true);
  await wait(X, 700);
  pose(X, g, "stand", -1);
  await Promise.all([go(X, g, Q.back, "stand", 20), ...steps]);
  st.D.figure = true;
  st.paint();
  lying.remove();
  pose(X, g, "stand", -1);
}
async function rocking(X, g, singers, ms) {
  let i = 0;
  for (let t = 0; t < ms; t += 700, i++) {
    pose(X, g, i % 2 ? "rockB" : "rockA", g.d);
    // one soft note from the mother first, then the others'
    for (let k = 0; k < singers.length; k++) {
      if (k && i < 2) break;
      pose(X, singers[k], "sing");
      if ((i + k) % 2 === 0) note(X, ...over(X, singers[k]));
    }
    await wait(X, 700);
  }
  for (const a of singers) pose(X, a, "stand");
}
const ORDER = ["girl", "brother", "mother", "uncle", "aunt", "cousin", "father"];
const GUESTS = ["uncle", "aunt", "cousin"]; // they come in from the street
// wet from the rain or white with snow: the uncle shakes the umbrella out on
// the threshold and leans it by the door
async function shakeOff(X, a) {
  const { P, Q, st } = X, x = () => a.x - st.x0;
  pose(X, a, "brolly", -1);
  for (let i = 0; i < 6; i++) {
    pose(X, a, i % 2 ? "brolly" : "shake", -1);
    for (const dx of [-16, -9, -21]) { const d = put(X, "drop", x() + dx + (i % 2) * 3, 6 + ((dx * 7 + i * 5) & 7), P.snow ? 1 : 0, 5); safe(async () => { await slide(X, d, x() + dx * 1.5, 0, 260); await X.C.wait(700); d.remove(); }); }
    await wait(X, 140);
  }
  pose(X, a, "brolly", 1);
  await wait(X, 200);
  const el = put(X, "brolly", Q.door + 11, 0, 0, 1);
  X.old.push(el);
  pose(X, a, "stand", -1);
}
async function arrullo(X) {
  const { P, st, Q } = X;
  if (!st.card) return arrulloLow(X);
  const full = Q.size === "full", ring = ORDER.filter((n) => Q.ring[n]), M = {};
  X.off = BEFORE - 1;
  const g = actor(X, "grandma", undefined, 26);
  if (Q.size === "narrow") {
    await gather(X, []);
    lay(X, []);
    await enter(X, g, Q.gx, "cradle", 26);
  } else {
    lay(X, feast(X).list, true);
    // the family is in the room, the guests are still on their way; whoever sat
    // at the table gets up, and the grandmother goes for the figure
    const late = full && !Object.keys(X.here).some((n) => GUESTS.includes(n)) ? GUESTS : [], wall = Math.min(Q.r + 12, st.W - 12);
    Object.assign(M, await gather(X, ring.filter((n) => !late.includes(n)).map((n) => ({ who: n, x: n === "father" ? wall : Q.ring[n], d: -1 }))));
    if (full && !X.tb.up) {
      // the father sets the table back to the wall, out of the way
      await wait(X, 300);
      pose(X, M.father, "push", -1);
      await wait(X, 300);
      await slideTable(X, 4, 900);
    }
    if (M.father) { await go(X, M.father, Q.ring.father, "stand", 70); pose(X, M.father, "stand", -1); }
    if (full) X.run.stage.dataset.nvBack = "1";
    if (late.length) {
      // the street door opens, they come in one after the other, and it shuts
      const wet = P.rain || P.snow, sill = Q.door - 6;
      for (const n of late) M[n] = actor(X, n, undefined, 75);
      await swing(X, true);
      if (wet) { await fromStreet(X, M.uncle, sill, "brolly", 45); await shakeOff(X, M.uncle); }
      await Promise.all(late.map(async (n, i) => {
        await wait(X, i * 420);
        if (n === "uncle" && wet) await go(X, M[n], Q.ring[n]); else await fromStreet(X, M[n], Q.ring[n]);
        pose(X, M[n], "stand", -1);
      }));
      safe(() => swing(X, false));
      X.here = { ...M };
    }
    // the grandmother from the next room, the figure in the crook of her arm
    await outOfDoor(X, g, Q.jamb - 3, Q.hold, "cradle", 22);
  }
  pose(X, g, "cradle", 1);
  await wait(X, 900);
  const singers = ["mother", "father", "aunt", "uncle", "girl", "cousin"].map((n) => M[n]).filter(Boolean);
  if (P.clear && M.brother) { pose(X, M.brother, "lookUp", -1); await wait(X, 900); pose(X, M.brother, "turn", 1); await wait(X, 900); pose(X, M.brother, "stand", -1); }
  await rocking(X, g, singers, 7000);
  // she holds the figure out: the girl first, then her small brother
  if (M.girl) {
    pose(X, g, "offerHigh", 1);
    for (const a of singers) pose(X, a, "sing");
    await wait(X, 800);
    M.girl.el.style.zIndex = BEFORE + 1; // (her hand in front of the cloth)
    pose(X, M.girl, "girlTouch", -1);
    note(X, ...over(X, singers[0]));
    await wait(X, 1900);
    pose(X, M.girl, "smile", -1);
    await wait(X, 300);
    M.girl.el.style.zIndex = BEFORE;
    pose(X, g, "cradle", 1);
    // she makes room for her small brother
    M.brother.el.style.zIndex = BEFORE + 1;
    await Promise.all([go(X, M.girl, Q.ring.brother, "stand", 30), go(X, M.brother, Q.ring.girl, "stand", 30)]);
    pose(X, M.girl, "stand", -1);
    pose(X, g, "offerLow", 1);
    await wait(X, 600);
    pose(X, M.brother, "boyTouch", -1);
    await wait(X, 1900);
    pose(X, M.brother, "smile", -1);
    await wait(X, 300);
    pose(X, g, "cradle", 1);
  }
  await rocking(X, g, singers, 2800);
  await layFigure(X, g, Object.entries(Q.near).filter(([n]) => M[n]).map(([n, x]) => [M[n], x]));
  // everybody still
  await wait(X, 2200);
  if (M.brother) {
    pose(X, M.brother, "whisper", 1);
    await wait(X, 1100);
    pose(X, M.girl, "nod", -1);
    await wait(X, 600);
    pose(X, M.girl, "smile", -1);
    await wait(X, 400);
    pose(X, M.girl, "nod", -1);
    await wait(X, 600);
  }
  await wait(X, 600);
  return rest(X);
}
// with no card: along the screen's edge, the family in a line behind her
async function arrulloLow(X) {
  const { Q, st } = X, names = ["girl", "brother", "mother", "father", "uncle", "aunt", "cousin"], places = names.map((n, i) => [n, Q.gx + 36 + i * 24]).filter(([, x]) => x < st.W - 12);
  const was = Object.keys(X.here).length, M = was ? await gather(X, places.map(([n, x]) => ({ who: n, x, d: -1 }))) : {};
  lay(X, []);
  const g = actor(X, "grandma", undefined, 40);
  if (was) await enter(X, g, Q.gx, "cradle", 40);
  else await file(X, [{ a: g, to: Q.gx, name: "cradle" }, ...places.map(([n, x]) => ({ a: (M[n] = actor(X, n, undefined, 40)), to: x }))], 60);
  pose(X, g, "cradle", -1);
  await wait(X, 700);
  await rocking(X, g, Object.values(M).filter((a) => a.who !== "brother"), 6000);
  await layFigure(X, g, places.map(([n], i) => [M[n], Q.back + 26 + i * 23]));
  await wait(X, 2200);
  return rest(X);
}

// a parcel's way from hand to hand, and what is in it
async function presents(X) {
  const { st, Q } = X, full = Q.size === "full";
  const line = full ? ["uncle", "grandma", "mother", "father", "girl", "brother"] : Q.size === "mid" ? ["uncle", "grandma", "girl", "brother"] : ["grandma"];
  const x0 = Q.size === "narrow" ? Q.gx + 4 : Q.parcels[2][0] + 22, step = full ? 27 : Math.min(25, Math.floor((st.W - 10 - x0) / 3));
  X.off = BEFORE - 1;
  const M = await gather(X, line.map((n, i) => ({ who: n, x: x0 + i * step, d: -1, wear: n === "grandma" || n === "father" ? "plain" : undefined })));
  lay(X, Q.size === "narrow" ? [] : cleared(X), Q.size !== "narrow");
  if (Q.size === "narrow") { await wait(X, 1500); dress(X, M.grandma, "scarf"); await wait(X, 6000); return rest(X); }
  const u = M.uncle, order = ["brother", "girl", "father", "mother", "grandma", "uncle"].filter((n) => M[n]), got = {};
  // (each parcel under the chin of whoever has it)
  const level = (a) => ({ adult: 14, child: 7, small: 3 })[PEOPLE[a.who].kind];
  let left = st.D.parcels.length;
  await wait(X, 700);
  for (const who of order) {
    const k = --left, [kx, ky] = Q.parcels[k];
    if (kx + 20 < x0) await go(X, u, kx + 20, "stand", 90);
    pose(X, u, ky ? "stand" : "crouch", -1);
    const el = put(X, `parcel${k}`, kx, ky, 0, 4);
    st.D.parcels = st.D.parcels.map((p, i) => (i === k ? null : p));
    st.paint();
    await grasp(X, u, el, 200);
    pose(X, u, "free", -1);
    await carry(X, [u], el, u.x - st.x0 - 12, level(u), 220);
    if (u.x - st.x0 < x0 - 1) {
      const dx = x0 - (u.x - st.x0), walk = go(X, u, x0, "free", 90);
      await Promise.all([walk, carry(X, [u], el, x0 - 12, level(u), (dx / 90) * 1000)]);
      pose(X, u, "free", -1);
    }
    // on along the line, each hand to the next
    const n = line.indexOf(who), a = M[who];
    for (let i = 1; i <= n; i++) await pass(X, M[line[i - 1]], M[line[i]], el, Math.min(level(M[line[i - 1]]), level(M[line[i]])), 150, "stand", 110);
    if (n) await carry(X, [a], el, a.x - st.x0 - 9, level(a), 120);
    got[who] = el;
    el.k = k;
  }
  // opened: the paper drops, and each has the thing in hand
  await wait(X, 500);
  const open = async (who) => {
    const a = M[who], el = got[who];
    if (!a || !el) return null;
    const w = put(X, "wrap", ...el.at, el.k, 4);
    el.remove();
    a.grip.arm.remove();
    a.grip = null;
    pose(X, a, "stand", -1);
    return slide(X, w, a.x - st.x0 - 9, 0, 350);
  };
  const opened = Promise.all(order.map(open));
  const show = (who, thing, dx, up) => put(X, thing, M[who].x - st.x0 + dx, up, 0, 4);
  pose(X, M.uncle, "book", -1);
  if (M.father) { pose(X, M.father, "tryOn", -1); dress(X, M.father, "gloves"); await wait(X, 100); pose(X, M.father, "show", -1); }
  if (M.mother) pose(X, M.mother, "doll", -1);
  // the small one spins his top on the floor at once
  const side = M.brother.x - st.x0 + 24 < st.W ? 1 : -1;
  pose(X, M.brother, "crouch", side);
  await opened;
  await wait(X, 200);
  const [tx] = handAt(X, M.brother, "crouch", side), top = show("brother", "top", tx - (M.brother.x - st.x0), 0);
  safe(async () => { for (let i = 0; !X.over; i++) { face(top, i % 2); if (!(await X.C.wait(140))) return; } });
  // the grandmother puts her scarf on over the shawl
  pose(X, M.grandma, "tryOn", -1);
  await wait(X, 500);
  dress(X, M.grandma, "scarf");
  await wait(X, 700);
  pose(X, M.grandma, "smile", -1);
  // the girl blows her whistle once, and is hushed, laughing
  if (M.girl) {
    pose(X, M.girl, "whistle", -1);
    note(X, ...over(X, M.girl), "note", { dx: -10, up: 28 });
    await wait(X, 1300);
    pose(X, u, "point", -1);
    await wait(X, 500);
    pose(X, M.girl, "giggle", -1);
    pose(X, M.grandma, "laugh", -1);
    await wait(X, 2200);
  }
  await wait(X, 2000);
  return rest(X);
}

async function slowMorning(X) {
  const { st, Q } = X, full = Q.size === "full";
  if (Q.size === "narrow") { const { grandma: g } = await gather(X, [{ who: "grandma", x: Q.gx + 4, d: -1 }]); lay(X, []); await wait(X, 5000); pose(X, g, "smile"); await wait(X, 5000); return rest(X); }
  X.off = BEFORE - 1;
  // the children on the floor in the middle of the room; the father has drawn
  // a chair up before the table, and the mother one with a stool for her feet
  const girlX = full ? Q.l + 22 : Q.gx + 4, topX = girlX + 22, boyX = girlX + 44, dadX = full ? Q.r - 26 : Q.r - 10, momX = dadX - 40, chairs = full ? { father: dadX, mother: momX } : { mother: dadX };
  const pairs = [[full ? "father" : "mother", "father", dadX], ...(full ? [["mother", "mother", momX]] : [])], set = (x) => [["chair", x + 2, 0, 1, BEFORE - 1]];
  const there = X.old.some((el) => el.pm === "chair"), moved = X.here.father && !there; // (they carry their chairs over from the table)
  const list = [...cleared(X), ["top", topX, 0, 0, BEFORE + 2], ...(moved ? [] : [...pairs.flatMap(([, , x]) => set(x)), ...(full ? [["stool", momX - 23, 0, 0, BEFORE - 1]] : [])])];
  const top = lay(X, list, true)[cleared(X).length];
  if (!st.fresh || X.here.father) { st.D.taken = pairs.map((p) => p[0]); st.paint(); }
  const walk = moved ? "lug" : undefined;
  const want = [{ who: "girl", x: girlX, pose: "restWhistle", d: 1 }, { who: "brother", x: boyX, pose: "rest", d: -1 }, { who: "father", x: dadX, up: 8, pose: "sleep", d: -1, name: walk }];
  if (full) want.push({ who: "mother", x: momX, up: 8, pose: "feet", d: -1, name: walk }, { ...atHead(X, "sitHold"), z: BEHIND });
  const M = await gather(X, want), { girl, brother: boy } = M;
  if (moved) { for (const [, , x] of pairs) lay2(X, "chair", x + 2, 1); if (full) comeUp(X, lay2(X, "stool", momX - 23, 0), 300); }
  safe(async () => { for (let i = 0; !X.over; i++) { face(top, i % 2); if (!(await X.C.wait(140))) return; } });
  const zzz = () => note(X, dadX - 12, 37, "zed", { dx: -3, up: 7, ms: 1600 });
  await wait(X, 1200);
  for (let k = 0; k < 3; k++) {
    // the top slows, falls still, and is spun again
    pose(X, boy, "restOut", -1);
    await slide(X, top, topX + 8, 0, 500);
    await wait(X, 300);
    pose(X, boy, "rest", -1);
    await slide(X, top, topX - 6, 0, 900);
    pose(X, girl, "restOut", 1);
    await slide(X, top, topX, 0, 500);
    pose(X, girl, "restWhistle", 1);
    zzz();
    await wait(X, 1300);
  }
  return rest(X);
}
// a chair or a stool set down before the table
const lay2 = (X, n, x, f) => { const el = put(X, n, x, 0, f); el.style.zIndex = BEFORE - 1; return el; };

async function leftovers(X) {
  const { P, st, Q } = X, full = Q.size === "full", s = Q.seats;
  if (Q.size === "narrow") { await gather(X, [{ who: "grandma", x: Q.gx + 4, d: -1 }]); lay(X, []); await wait(X, 8000); return rest(X); }
  const { l, r } = Q, home = Q.door - (full ? 7 : 8), mx = full ? s.mother + 2 : s.girl, potX = full ? mx + 21 : mx + 15, girlX = full ? s.aunt : s.mother + 4, plateX = full ? r - 28 : r - 9;
  const coat = P.coat === "plain" ? "cold" : P.coat, back = X.here.father && X.old.some((el) => el.pm === "chair");
  // what is left of the night's dishes, smaller, and something on every plate;
  // the chairs from before the table go back to their places
  if (back) for (const el of X.old) if (el.pm === "chair" || el.pm === "stool") el.remove();
  const mom = X.here.mother, had = X.old.find((el) => el.pm === "punch");
  const list = [["greenSmall", full ? s.girl + 8 : l + 8], ["tortillasSmall", full ? s.uncle + 20 : r - 32], ...(full ? [["small", s.father], ["small", s.uncle]] : []), ...potsOf(X)];
  if (had && mom) had.remove();
  lay(X, list, true);
  // (the mother is in the next room, with the pot)
  const plate = comeUp(X, put(X, "small", plateX, TOP, 0, 3));
  const want = [atHead(X), ...(full ? [{ ...seated(X, "father"), name: back ? "lug" : undefined }, seated(X, "brother", "uncle", -1)] : []), { who: "girl", x: girlX, d: -1, pose: "smile" }, { who: "uncle", x: home, d: -1, pose: "smile", wear: coat }];
  const M = await gather(X, want, { mother: had ? "pot" : back ? "lug" : "stand" }), { grandma: g, father: dad, brother: boy, girl, uncle } = M;
  st.D.taken = [];
  // the uncle in his coat opens the door, about to go
  await swing(X, true);
  shakePot(X, X.loose.find((el) => el.pm === "pot" && el.at[1] === 0));
  // the mother brings the pot back to the table
  const m = (X.here.mother = actor(X, "mother", undefined, 60));
  m.el.style.zIndex = 0;
  await outOfDoor(X, m, Q.jamb - 3, Q.jamb - 16, "pot", 60);
  await go(X, m, mx, "pot", 60);
  pose(X, m, "potDown", 1);
  await wait(X, 500);
  const [hx, hy] = handAt(X, m, "potDown", 1), pot = put(X, "punch", hx + 2, Math.max(TOP, hy - 14));
  await grasp(X, m, pot, 1);
  await carry(X, [m], pot, potX, TOP, 250);
  await letGo(X, m, "stand");
  safe(() => steam(X, potX, TOP + 12));
  await wait(X, 300);
  pose(X, m, "smile", 1);
  // the uncle turns to leave; the girl, who stands before the table, takes him by the sleeve
  pose(X, uncle, "stand", 1);
  await go(X, uncle, home + 5, "stand", 20);
  await wait(X, 300);
  await go(X, girl, home - 21, "reach", 60);
  pose(X, girl, "pull", 1);
  await wait(X, 600);
  pose(X, uncle, "laugh", -1);
  await wait(X, 600);
  const held2 = plateX + (full ? 4 : -4);
  await Promise.all([draws(X, girl, held2 - 16, "pull", 24), go(X, uncle, home - 4, "stand", 24)]);
  pose(X, uncle, "stand", -1);
  await swing(X, false);
  // and a plate is given him, from her hand into his
  pose(X, girl, "stand", 1);
  await grasp(X, girl, plate, 250);
  plate.style.zIndex = BEFORE + 1;
  await pass(X, girl, uncle, plate, 20, 350, "smile");
  await carry(X, [uncle], plate, uncle.x - st.x0 - 9, 22, 250);
  pose(X, uncle, "freeSmile", -1);
  for (const a of [g, dad, boy]) if (a) pose(X, a, "sitSmile");
  await wait(X, 2200);
  return rest(X);
}

const SCENES = { "empty-manger": emptyManger, cooking, "set-table": setTable, dinner, arrullo, presents, "room-night": roomNight, "slow-morning": slowMorning, leftovers };

// ---- one sequence: one scene
async function show(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx), D = diaryOf(run, "navidad", () => ({ day: "", n: {}, laid: false }));
  const key = `${ctx.part}:${ctx.dayIndex}`;
  if (D.st.day !== key) D.st = { day: key, n: {}, laid: false };
  const slot = slotOf(ctx)[1].join("+"), n = D.st.n[slot] || 0, scene = pickScene(ctx, n);
  diaryMark(D, "n", { ...D.st.n, [slot]: n + 1 });
  const T = THINGS();
  const card = chooseCard(run, D.st.card);
  if (card) diaryMark(D, "card", card.el);
  const figure = filled(scene, P.day, D.st.laid), was = run.nvRoom;
  const set = {
    phase: ctx.phase, rain: P.rain, storm: P.storm, snow: P.snow, fog: P.fog, clear: P.clear, cloudy: P.cloudy, hot: P.hot,
    figure, lamp: ["night", "dusk"].includes(ctx.phase) || P.storm,
    parcels: parcelsAt(scene, P.day, ctx.phase) ? [0, 1, 2, 3, 4, 5] : [], open: false, rug: P.cold && !P.day && ctx.phase === "night" && scene === "arrullo",
  };
  if (scene !== "slow-morning") set.taken = []; else if (!was) set.taken = card && card.r - card.l >= FULL ? ["father", "mother"] : ["mother"];
  // (the lullaby is told again from its beginning: the figure fades from the manger first)
  if (was && was.D.figure && !figure) { const el = was.q("figure"); if (el) { run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }); if (!(await run.sleep(620))) return; } }
  const st = makeStage(run, card, T, set);
  run.stage.dataset.pmScene = scene;
  run.stage.dataset.nvTurn = st.turn = (st.turn || 0) + 1;
  const L = { c: card, x0: st.x0 + 8, x1: st.x0 + st.W - 8, y: st.y };
  const Q = placesOf(st.W), X = { run, ctx, P, T, st, Q, D, scene, off: 0, L: card ? L : null, loose: [], old: [], here: {}, over: false };
  try {
    await castPass(run, { side: 1, legs: card ? [L] : null, stand: 0 }, async (C) => {
      X.C = C;
      await takeOver(X);
      // with no card the family sits along the edge beside the nativity
      if (!card && !["arrullo", "empty-manger", "room-night"].includes(scene)) return along(X);
      // on a narrow card at night the dog lies beside the grandmother
      if (card && Q.size === "narrow" && ctx.phase === "night" && ["arrullo", "dinner", "presents"].includes(scene) && st.W >= 140) sleepingDog(X, st.W >= 170 ? st.W - 24 : st.W - 15, st.W >= 170 ? "dog" : "curl");
      return SCENES[scene](X);
    });
  } finally {
    X.over = true;
    if (!X.rested && !run.dead) {
      // (a scroll or a dialog: nobody is kept, the room and its table are)
      st.halted = true;
      Object.assign(st.D, { people: [], things: [], open: false, taken: [], table: Q.l == null || st.D.low ? null : { cloth: !!(X.tb && X.tb.cloth), up: 0 } });
      st.paint();
    }
    for (const el of [...X.loose, ...(X.rested ? [] : run.stage.querySelectorAll('[data-pm="steam"]'))]) el.remove();
  }
  st.scene = scene;
  await run.sleep(300);
}
// one row of cards, no cards, a narrow phone: the family on the screen's edge
async function along(X) {
  const { Q, st, scene } = X, HOLD = { cooking: "bowl", "set-table": "plate", dinner: "plate", presents: "parcel", "slow-morning": "top", leftovers: "cup" }[scene];
  const names = ["grandma", "mother", "girl", "brother", "father", "uncle"].filter((_, i) => Q.gx + 10 + i * 36 < st.W - 16), again = st.scene === scene && !st.fresh;
  const places = names.map((n, i) => ({ who: n, x: Q.gx + 10 + i * 36, d: -1, pose: HOLD === "top" && i === 3 ? "rest" : again ? "sitHoldSmile" : "sitHold" }));
  if (!again) lay(X, []);
  let M = {};
  if (Object.keys(X.here).length) M = await gather(X, places);
  else { for (const w of places) M[w.who] = actor(X, w.who, undefined, 60); await file(X, places.map((w) => ({ a: M[w.who], to: w.x })), 70); for (const w of places) pose(X, M[w.who], w.pose, -1); }
  // all towards the nativity, each thing on the hand of whoever has it; the top stands on the floor
  lay(X, places.map((w, i) => {
    const thing = HOLD === "parcel" ? `parcel${i}` : HOLD === "top" ? (i === 3 ? "top" : "cup") : HOLD, [hx, hy] = handAt(X, M[w.who], w.pose, -1);
    return [thing, thing === "top" ? hx : hx + 9 - X.T[thing].w / 2, thing === "top" ? 0 : hy + 1, 0, 5];
  }));
  await wait(X, 2500);
  for (const w of places) if (w.pose === "sitHold") pose(X, M[w.who], "sitHoldSmile");
  await wait(X, 4000);
  return rest(X);
}

defineSeason({
  id: "navidad-mx",
  name: "Navidad",
  aka: ["Nochebuena"],
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.fixed(12, 24, 12, 25),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "night" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the room and the nativity scene", id: "navidad", min: 1 },
  },
  internals: {
    ART, THINGS, people, PEOPLE, POSES, NAMES, ARM, NEAR, SCENES, DAY0, DAY1, LAST, sceneOf, pickScene, planOf, filled, parcelsAt, morePots,
    person, handOf, placesOf, RAISE, chooseCard, roomHtml, nativityArt, potArt, treeArt, babyArt, MANGER_X, LAID, NAT_W, NAT_H, BABY_W, BABY_H, PW, HX, PTOP, skyOf,
  },
});
