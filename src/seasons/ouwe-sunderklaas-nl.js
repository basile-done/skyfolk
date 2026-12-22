// ouwe-sunderklaas-nl: Ouwe Sunderklaas, 12 Dec on Texel (by day a costume is sewn behind a curtain and a painted board carried under a cloth; at dusk masked children play; after dark disguised grown-ups act a scene with a painted board while neighbours guess who they are, then the masks come off; 13 Dec the masks hang on pegs and neighbours finish the leftovers)
//
// The evening of "speulen" on the island of Texel: islanders in home-made
// disguise act out the year's news in the village streets. The show draws
// the disguise and the playing, never whom or what a scene mocks: the boards
// carry only painted shapes and wavy lines, no words, and nobody real is
// drawn. The disguises are invented and plain (a spotted bedsheet, a
// cardboard box, a sack), each with a mask of cloth or paper over the face;
// one player wears the old costume one source describes (white trousers
// with rags, a mask and a tall cap of stiff paper). No bear, no bishop, no
// gifts, no jury, no drink.
//
// The set (a lamp post, a house with a curtained window, an awning in rain,
// a wall with pegs, a table) is one decoration on one card; the people, the
// board and the table's eaters are a cast standing beside it, never on one
// another. Without cards the same stage stands on the bottom edge.
// Weather (the show's own, nothing is sourced): in wind the board is held
// with both hands and the paper cap blows off and is chased; in rain the
// players act under an awning and the watchers hold umbrellas; snow lies on
// the disguises; in fog the figures come out of it one by one.

// ---- art
const OS_PAL = {
  ...PAL,
  i: "#c9aee0", I: "#8f6fb4", c: "#d9ad6c", C: "#b0844a", j: "#d8c49a", J: "#ad9468", O: "#ee8a2e", p: "#f2a0ac", m: "#f6ead0", M: "#d9c49a",
  t: "#2f7f7a", T: "#215c58", q: "#4a6a3c", Q: "#35502c", x: "#a9573f", X: "#8a4332", G: "#8d8a85", z: "#ffd98a", h: "#6b4a32", H: "#c58a4a", F: "#b9c9dc",
}; // i/I lilac sheet, c/C cardboard, j/J sacking, O paper nose, p cheeks, m/M paper, t/T teal, q/Q green, x/X brick, G grey, z lit window, h dark wood, H wood, F pale cloth

const W16 = 16, H26 = 26;
// Legs (12 wide, three rows): 0-3 walk, 4 jump, 5 slip, 6 stand.
const LEGS = [
  ["...LL..LL...", "..LL....LL..", ".FFF....FFF."], ["....LLLL....", "....LLLL....", "....FFFFF..."],
  ["...LL..LL...", "...LL...LL..", "..FFF...FFF."], ["....LLLL....", "....LL.LL...", "....FFFFF..."],
  ["...LL.LL....", "..LL....LL..", "..FF.....FF."], [".LL......LL.", "LL........LL", "FF........FF"],
  ["...LL..LL...", "...LL..LL...", "..FFF..FFF.."],
];
// The frames of every person: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 arms wide, 8 reach forward, 9 bow, 10 hold, 11 sway.
const KF = { stand: 6, slip: 5, wide: 7, point: 8, bow: 9, hold: 10, sway: 11, eat: 7, clap: 8, chin: 9 };
const LEGS_OF = [0, 1, 2, 3, 4, 5, 6, 6, 6, 6, 6, 1];
const ARMS = [
  "down", "down", "down", "down", "cheer", "slip", "down", "wide", "point", "down", "hold", "cheer",
];
// Arms of a grown-up: [x, y, c] ("J" sleeve, "s" hand) with the shoulder at row top.
const armsAt = (pose, top) => ({
  down: [[3, 0, "J"], [3, 1, "J"], [3, 2, "J"], [3, 3, "s"], [12, 0, "J"], [12, 1, "J"], [12, 2, "J"], [12, 3, "s"]],
  wide: [[3, 0, "J"], [2, 0, "J"], [1, -1, "J"], [1, -2, "s"], [12, 0, "J"], [13, 0, "J"], [14, -1, "J"], [14, -2, "s"]],
  cheer: [[3, 0, "J"], [2, -1, "J"], [2, -2, "J"], [2, -3, "s"], [12, 0, "J"], [13, -1, "J"], [13, -2, "J"], [13, -3, "s"]],
  point: [[3, 0, "J"], [3, 1, "J"], [3, 2, "J"], [3, 3, "s"], [12, 0, "J"], [13, 0, "J"], [14, 0, "J"], [15, 0, "s"]],
  hold: [[3, 1, "J"], [3, 2, "J"], [12, 1, "J"], [13, 1, "J"], [13, 2, "J"], [14, 2, "s"], [13, 3, "s"]],
  slip: [[3, 0, "J"], [2, 0, "J"], [1, 0, "s"], [12, 0, "J"], [13, 0, "J"], [14, 0, "s"]],
}[pose]).map(([x, y, c]) => [x, top + y, c]);

// The masked heads (10 wide, rows 6-14 of the grid, from column 3).
const MASKS = {
  // a paper face in the sheet's hood, with a paper nose
  sheet: ["...iiii...", ".iiiiiiii.", ".iimmmmii.", "iimkmmkmii", "iimmmmmOOO", "iimpmmpmOi", "iimmkkmmii", ".iimmmmii.", ".iiiiiiii."],
  // a cardboard box with two square holes and painted cheeks
  box: ["..CC..CC..", "cccccccccC", "cccccccccC", "ckkccckkcC", "ckkccckkcC", "cppccccppC", "cccrrrrccC", "cccccccccC", "CCCCCCCCCC"],
  // a sack hood with stitched eyes and a long paper nose
  sack: ["..j....j..", "..jj..jj..", ".jjjjjjjj.", "jjkJkjJkJk", "jjJkJjJJkJ", "jjjjjjOOOO", "jjJJJJjOOj", "jjjjjjjjjj", ".JrrrrrrJ."],
  // the old costume's mask: pale, round, rosy
  old: ["..........", "...mmmm...", "..mmmmmm..", ".mmkmmkmm.", ".mmmmmmmm.", ".mpmmmmpm.", ".mmkkkkmm.", "..mmmmmm..", "...mmmm..."],
};
// The bare faces, after the masks come off (ordinary people: hair, skin, eyes).
const FACE = (hair) => ["...XXXX...", "..XXXXXX..", ".XXXXXXXX.", ".XXssssXX.", ".Xsksskss.", ".Xsssssss.", "..ssrrss..", "...ssss...", ".........."].map((r) => r.replace(/X/g, hair));
const HAIR = { sheet: "a", box: "H", sack: "G", old: "b" };

// The tall cap of stiff paper (rows 0-6 of the grid, from column 5): a tower with coloured bands.
const CAP = ["m.mm.m", "mmmmmm", "eeeeee", "mmmmmm", "mmmmmm", "yyyyyy", "mmmmmm"];
const COATS = {
  sheet: { J: "i", J2: "I", L: "a", F: "k" },
  box: { J: "t", J2: "T", L: "u", F: "a" },
  sack: { J: "q", J2: "Q", L: "a", F: "k" },
  old: { J: "u", J2: "r", L: "w", F: "a" },
};
const stampRows = (g, rows, x0, y0) => rows.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") px(g, x0 + x, y0 + y, c); }));
// A grown-up's frame: who (sheet, box, sack, old), f, masked (false: the mask in the hand), cap (the old costume's).
function person(who, f, masked, cap = who === "old") {
  const g = grid(W16, H26), [P, H] = pen(g), k = COATS[who];
  const bow = f === 9 ? 2 : 0, pose = masked || f === 7 || f === 4 || f === 5 ? ARMS[f] : "hold";
  const lf = LEGS[LEGS_OF[f]];
  if (who === "sheet" && masked) {
    // the sheet covers from the hood to the knees, flaring
    for (let y = 15; y <= 22; y++) { const d = y < 17 ? 4 : y < 20 ? 3 : 2; H(d + 1, 14 - d, y, "i"); P(d + 1, y, "I"); }
    for (const [x, y] of [[6, 16], [10, 17], [5, 19], [8, 20], [12, 20], [4, 21], [10, 22], [7, 22]]) P(x, y, "I");
    lf.forEach((row, i) => [...row].forEach((c, x) => { if (c !== "." && i === 2) P(x + 2, 23 + i, k.F); else if (c !== "." && i < 2) P(x + 2, 23 + i, k.L); }));
  } else {
    for (let y = 15; y <= 21; y++) H(4, 11, y, k.J);
    H(4, 11, 22, k.J2);
    if (who === "box") { for (const [x, y] of [[5, 17], [6, 17], [5, 18], [9, 19], [10, 19], [10, 20]]) P(x, y, "y"); }
    if (who === "sack") { H(4, 11, 19, "l"); P(9, 20, "l"); P(10, 21, "l"); }
    if (who === "sheet") { H(4, 11, 15, "I"); for (let y = 16; y <= 21; y++) { P(4, y, "I"); P(11, y, "I"); } } // the sheet thrown back as a cape
    lf.forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x + 2, 23 + i, c === "L" ? k.L : k.F); }));
    if (who === "old") {
      // wide white trousers with white rags over them
      for (let y = 20; y <= 23; y++) H(3, 12, y, "w");
      for (const [x, y] of [[4, 20], [7, 21], [10, 20], [5, 22], [9, 23], [11, 22], [3, 23], [12, 21], [8, 20]]) P(x, y, "F");
      for (const [x, y] of [[3, 24], [6, 24], [9, 24], [12, 24]]) if (f === 6 || f >= 7) P(x, y, "w");
    }
  }
  // arms (the sheet's own cloth over them)
  for (const [x, y, c] of armsAt(pose, 16 + bow)) P(x, y, c === "J" ? k.J : "s");
  // the head
  stampRows(g, masked ? MASKS[who] : FACE(HAIR[who]), 3, 6 + bow);
  if (cap) stampRows(g, CAP, 5, bow);
  // the mask in the hand, once it is off
  if (!masked) {
    const hy = f === 7 || f === 4 ? 9 : 17;
    if (who === "box") stampRows(g, ["cccccc", "ckkckk", "cpccpc", "CCCCCC"], 10, hy);
    else if (who === "sack") stampRows(g, [".j..j.", "jkjjkj", "jjjOOO", "jjjjj."], 10, hy);
    else if (who === "sheet") stampRows(g, [".mmmm.", "mkmmkm", "mmmOOO", ".mkkm."], 10, hy);
    else stampRows(g, [".mmmm.", "mkmmkm", "mpmmpm", ".mkkm."], 10, hy);
    P(10, hy + 3, "s");
  }
  return out(g);
}
const personFrames = (who, masked, cap) => Array.from({ length: 12 }, (_, f) => person(who, f, masked, cap));

// The neighbours and the preparers: ordinary winter coats, a knitted hat (none indoors).
const FOLK = { red: { J: "r", J2: "d", C: "u", L: "a", F: "k", h: "a" }, green: { J: "e", J2: "Q", C: "y", L: "u", F: "k", h: "G" } };
function folk(who, f, hat) {
  const g = grid(12, 20), [P, H] = pen(g), k = FOLK[who], bow = 0;
  const head = ["..hhhhhh..", ".hhssssss.", ".hssksskss", ".hsssssss.", "..sssrrs..", "...ssss..."];
  stampRows(g, head.map((r) => r.replace(/h/g, k.h)), 1, 3);
  if (hat) stampRows(g, ["....ww....", "..CCCCCC..", ".CCCCCCCC."].map((r) => r.replace(/C/g, k.C)), 1, 1);
  for (let y = 9; y <= 15; y++) H(3, 8, y, y === 9 ? k.C : y === 15 ? k.J2 : k.J);
  const arms = {
    down: [[2, 10, "J"], [2, 11, "J"], [2, 12, "s"], [9, 10, "J"], [9, 11, "J"], [9, 12, "s"]],
    point: [[2, 10, "J"], [2, 11, "J"], [2, 12, "s"], [9, 10, "J"], [10, 10, "J"], [11, 10, "s"]],
    clap: [[2, 10, "J"], [3, 11, "J"], [4, 11, "s"], [9, 10, "J"], [9, 11, "J"], [10, 10, "s"]],
    chin: [[2, 10, "J"], [2, 11, "J"], [2, 12, "s"], [9, 10, "J"], [9, 11, "J"], [8, 9, "s"]],
    eat: [[2, 10, "J"], [2, 11, "J"], [2, 12, "s"], [9, 11, "J"], [10, 10, "J"], [9, 8, "s"]],
    hold: [[2, 11, "J"], [3, 12, "s"], [9, 10, "J"], [10, 11, "J"], [11, 11, "s"]],
    cheer: [[2, 10, "J"], [1, 9, "J"], [1, 8, "s"], [9, 10, "J"], [10, 9, "J"], [10, 8, "s"]],
    slip: [[2, 10, "J"], [1, 10, "J"], [0, 10, "s"], [9, 10, "J"], [10, 10, "J"], [11, 10, "s"]],
  };
  // 0-6 as the grown-ups, 7 eat, 8 clap, 9 chin in hand, 10 hold (carry), 11 point
  const pose = ["down", "down", "down", "down", "cheer", "slip", "down", "eat", "clap", "chin", "hold", "point"][f];
  for (const [x, y, c] of arms[pose]) P(x, y + bow, c === "J" ? k.J : c);
  if (pose === "eat") { P(9, 7, "l"); P(10, 7, "l"); P(10, 8, "l"); } // a bite of what is left
  LEGS[[0, 1, 2, 3, 4, 5, 6, 6, 6, 6, 1, 6][f]].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 16 + i + 1, c === "L" ? k.L : k.F); }));
  return out(g);
}
const folkFrames = (who, hat) => Array.from({ length: 12 }, (_, f) => folk(who, f, hat));

// The children: smaller, in home-made masks (a paper plate, a little box, a paper bag).
const KIDS = {
  plate: { J: "u", L: "a", F: "k", head: ["...wwww...", "..wwwwww..", ".wwkwwkww.", ".wwwwwwww.", ".wpwkkwpw.", "..wwwwww.."] },
  carton: { J: "y", L: "u", F: "a", head: ["..........", ".cccccccC.", ".ckkcckkC.", ".cccOOccC.", ".cpccccpC.", ".CCCCCCCC."] },
  bag: { J: "r", L: "a", F: "k", head: [".j.j..j.j.", ".jjjjjjjj.", ".jjkjjkjj.", ".jjjjjjjj.", ".jpjkkjpj.", ".JJJJJJJJ."] },
};
function kid(who, f) {
  const g = grid(12, 17), [P, H] = pen(g), k = KIDS[who], bow = f === 9 ? 1 : 0;
  stampRows(g, k.head, 1, 2 + bow);
  for (let y = 8 + bow; y <= 12; y++) H(3, 8, y, k.J);
  const arms = {
    down: [[2, 9, "J"], [2, 10, "J"], [2, 11, "s"], [9, 9, "J"], [9, 10, "J"], [9, 11, "s"]],
    cheer: [[2, 9, "J"], [1, 8, "J"], [1, 7, "s"], [9, 9, "J"], [10, 8, "J"], [10, 7, "s"]],
    wide: [[2, 9, "J"], [1, 9, "J"], [0, 8, "s"], [9, 9, "J"], [10, 9, "J"], [11, 8, "s"]],
    point: [[2, 9, "J"], [2, 10, "J"], [2, 11, "s"], [9, 9, "J"], [10, 9, "J"], [11, 9, "s"]],
    hold: [[3, 10, "J"], [4, 11, "s"], [9, 10, "J"], [10, 10, "J"], [11, 10, "s"]],
    slip: [[2, 9, "J"], [1, 9, "J"], [0, 9, "s"], [9, 9, "J"], [10, 9, "J"], [11, 9, "s"]],
  };
  for (const [x, y, c] of arms[ARMS[f]]) P(x, y, c === "J" ? k.J : "s");
  LEGS[LEGS_OF[f]].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 13 + i, c === "L" ? k.L : k.F); }));
  return out(g);
}
const kidFrames = (who) => Array.from({ length: 12 }, (_, f) => kid(who, f));

// The painted boards on two legs: 0-2 shapes and wavy lines (no writing), 3 under a cloth.
function board(w, h, f) {
  const g = grid(w, h), [P, H, V] = pen(g), top = 0, bot = h - 6;
  for (const x of [3, w - 4]) V(x, bot, h - 1, "h");
  if (f === 3) { // a drab cloth draped over it: the foot of the frame and the legs show
    H(1, w - 2, bot, "H"); H(2, w - 3, bot - 1, "m");
    for (let y = 0; y <= bot - 3; y++) { const d = y === 0 ? 4 : y === 1 ? 2 : y < 4 ? 1 : 0; H(d, w - 1 - d, y, "j"); }
    // the hanging edge in folds, and the creases from the top corners
    for (let x = 0; x < w; x++) V(x, bot - 2, bot - 3 + [0, 1, 2, 1, 0, 0][x % 6], "j");
    line(g, 4, 2, 2, bot - 3, "J"); line(g, 6, 3, 9, bot - 2, "J"); line(g, w - 5, 2, w - 3, bot - 3, "J"); line(g, w - 8, 4, w - 9, bot - 2, "J");
    H(5, w - 6, 1, "m");
    return out(g);
  }
  for (let y = top; y <= bot; y++) H(0, w - 1, y, y === top || y === bot ? "H" : "m");
  V(0, top, bot, "H"); V(w - 1, top, bot, "H");
  const mid = Math.floor(w / 2);
  const wave = (x0, x1, y, c) => { for (let x = x0; x <= x1; x++) P(x, y + ((x % 4 < 2) ? 0 : 1), c); };
  if (f === 0) { // a sun and waves
    for (const [dx, dy] of [[0, 0], [1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2]]) P(3 + dx, 3 + dy, "y");
    wave(9, w - 3, 3, "u"); wave(9, w - 4, 6, "u"); wave(3, w - 3, bot - 4, "r"); wave(3, mid, bot - 2, "r");
  } else if (f === 1) { // a ring and dashes
    for (const [dx, dy] of [[1, 0], [2, 0], [3, 0], [0, 1], [4, 1], [0, 2], [2, 2], [4, 2], [0, 3], [4, 3], [1, 4], [2, 4], [3, 4]]) P(w - 8 + dx, 2 + dy, "r");
    for (let y = 3; y <= bot - 5; y += 4) wave(3, w - 11, y, "u");
    wave(3, w - 3, bot - 2, "e");
  } else { // a zigzag and dots
    for (let x = 2; x <= w - 3; x++) { const z = x % 6; P(x, 3 + (z < 3 ? z : 5 - z), "e"); }
    for (let x = 4; x <= w - 4; x += 4) { P(x, bot - 6, "O"); P(x + 1, bot - 6, "O"); }
    wave(3, w - 6, bot - 3, "u");
  }
  return out(g);
}
const boardFrames = (w, h) => [0, 1, 2, 3].map((f) => board(w, h, f));

// The lamp post: 0 unlit, 1 lit.
function lamp(lit) {
  const g = grid(9, 30), [P, H, V] = pen(g);
  H(3, 5, 0, "k"); H(2, 6, 1, "k");
  for (let y = 2; y <= 6; y++) { P(2, y, "k"); H(3, 5, y, lit ? "z" : "G"); P(6, y, "k"); }
  H(2, 6, 7, "k"); V(4, 8, 27, "k"); H(3, 5, 27, "k"); H(2, 6, 28, "a"); H(2, 6, 29, "a");
  return out(g);
}
// The house with its window: 0 dark, 1-2 lit, curtain shut, the sewer's shadow; 3-4 curtain ajar, sewing;
// 5 open, a masked face looks out; 6 open, nobody.
function house(f) {
  const g = grid(32, 30), [P, H, V] = pen(g);
  for (let y = 0; y <= 9; y++) H(15 - Math.round(y * 1.6), 16 + Math.round(y * 1.6), y, y % 3 === 2 ? "X" : "x");
  V(24, 0, 4, "X"); V(25, 0, 5, "X");
  for (let y = 10; y <= 29; y++) { H(2, 29, y, "h"); if (y % 4 === 1) H(2, 29, y, "a"); }
  // the window, 16 x 14
  for (let y = 12; y <= 25; y++) H(7, 24, y, "w");
  const glass = f === 0 ? "k" : "z";
  for (let y = 13; y <= 24; y++) H(8, 23, y, glass);
  if (f === 0) return out(g);
  const curtain = (x0, x1, a = "r", b = "d") => { for (let y = 13; y <= 24; y++) for (let x = x0; x <= x1; x++) P(x, y, (x - x0) % 3 === 2 ? b : a); };
  if (f === 1 || f === 2) {
    curtain(8, 23, "z", "M");
    // the shadow on the curtain: somebody bent over the sewing, the cloth across the lap, the needle hand up or down
    stampRows(g, ["....XXX.....", "...XXXXX....", "...XXXXX....", "....XXXX....", "..XXXXX.....", ".XXXXXXX....", ".XXXXXXXX...", ".XXXXXXXXXXX", "XXXXXXXXXXXX", "XXXXXXXXXXX.", ".XX....XX..."], 10, 14);
    const hy = f === 1 ? 18 : 20;
    P(19, hy, "X"); P(20, hy, "X"); P(20, hy - 1, "X"); P(21, hy - 2, "k");
    return out(g);
  }
  if (f === 7) { curtain(8, 23, "z", "M"); return out(g); }
  curtain(8, f >= 5 ? 9 : 10); curtain(f >= 5 ? 22 : 21, 23);
  if (f === 3 || f === 4) { // sewing a costume
    stampRows(g, ["..aaaa..", ".aasssa.", ".asksks.", ".asssss.", "..ssss..", "..tttt..", ".tttttt."], 11, 14);
    for (let y = 21; y <= 24; y++) H(11, 20, y, "i"); P(13, 22, "I"); P(17, 23, "I"); P(19, 21, "I");
    const hy = f === 3 ? 19 : 21;
    P(19, hy, "s"); P(20, hy - 1, "G"); P(21, hy - 2, "G"); P(12, 21, "s");
  } else if (f === 5) {
    stampRows(g, ["...wwww...", "..wwwwww..", ".wwkwwkww.", ".wwwwOOOw.", ".wpwkkwpw.", "..wwwwww..", "...tttt...", "..tttttt.."], 11, 16);
    H(12, 19, 24, "t");
  }
  return out(g);
}
// The awning the players act under in rain: a striped canvas on two poles.
function awning(w) {
  const g = grid(w, 30), [P, , V] = pen(g), stripe = (x) => (Math.floor(x / 5) % 2 ? "w" : "e");
  V(1, 6, 29, "h"); V(w - 2, 6, 29, "h");
  for (let x = 0; x < w; x++) {
    for (let y = x < 2 || x > w - 3 ? 1 : 0; y <= 4; y++) P(x, y, stripe(x));
    if (x % 5 > 0 && x % 5 < 4) P(x, 5, stripe(x));
  }
  return out(g);
}
// The wall indoors, the day after: three masks on pegs and two painted boards leaning at its foot.
function wall() {
  const g = grid(34, 30), [P, H, V] = pen(g);
  for (let y = 0; y <= 29; y++) H(0, 33, y, "J");
  for (let x = 4; x < 34; x += 6) V(x, 1, 29, "C");
  H(0, 33, 0, "h"); H(1, 32, 4, "h");
  for (const x of [5, 16, 27]) { P(x, 4, "k"); P(x, 5, "k"); }
  stampRows(g, [".wwww.", "wkwwkw", "wwOOOw", "wpkkpw", ".wwww."], 2, 6);
  stampRows(g, ["cccccC", "ckkckk", "cpccpC", "ccrrcC", "CCCCCC"], 14, 6);
  stampRows(g, [".j..j.", "jjjjjj", "jkjjkj", "jjjOOO", "jJrrJj"], 24, 6);
  // the boards, leaning: stepped a pixel every four rows
  const lean = (x0, paint) => {
    for (let i = 0; i < 13; i++) {
      const x = x0 + Math.floor(i / 4);
      H(x, x + 11, 17 + i, i === 0 || i === 12 ? "H" : "m");
      P(x, 17 + i, "H"); P(x + 11, 17 + i, "H");
      [...(paint[i - 2] || "")].forEach((c, k) => { if (c !== ".") P(x + 2 + k, 17 + i, c); });
    }
  };
  lean(3, ["..yy....", ".yyyy...", "..yy....", "........", "uu..uu..", "..uu..uu", "........", "rr..rr..", "..rr..rr"]);
  lean(18, ["e...e...", ".e.e.e.e", "..e...e.", "........", "OO..OO..", "........", "uu..uu..", "..uu..uu"]);
  return out(g);
}
// The table with what is left: 0 plenty, 1 half, 2 crumbs.
function table(f) {
  const g = grid(24, 16), [P, H, V] = pen(g);
  H(0, 23, 6, "H"); H(0, 23, 7, "h"); V(2, 8, 15, "h"); V(3, 8, 15, "H"); V(20, 8, 15, "H"); V(21, 8, 15, "h");
  H(2, 9, 5, "w"); H(13, 21, 5, "w");
  if (f === 0) { stampRows(g, [".llll.", "llHlHl", "lllllll".slice(0, 6)], 3, 2); stampRows(g, ["..rr..", ".wwww.", "yyyyyy", "llllll"], 14, 1); }
  else if (f === 1) { stampRows(g, [".ll.", "llll"], 4, 3); stampRows(g, ["...yy", "llll."], 15, 3); }
  else { P(4, 4, "l"); P(7, 4, "l"); P(15, 4, "l"); P(18, 4, "y"); }
  return out(g);
}
// A bank of fog the players come out of.
function fog() {
  const g = grid(36, 20);
  const blob = (cx, cy, rx, ry) => { for (let y = 0; y < 20; y++) for (let x = 0; x < 36; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) px(g, x, y, "F"); };
  blob(9, 12, 9, 6); blob(19, 9, 9, 8); blob(28, 13, 8, 6); blob(18, 16, 18, 4);
  return out(g);
}
// The strange voices (coloured zigzags and waves in a small balloon) and what a neighbour guesses (some face or other).
const SAY = [
  ["..u...u..", ".u.u.u.u.", "u...u...u"], [".rr...rr.", "r..r.r..r", "....r...."], ["e..e..e..", ".e..e..e.", "..e..e..e"],
].map((line) => [".wwwwwwwww.", "wwwwwwwwwww", ...line.map((r) => `w${r.replace(/\./g, "w")}w`), "wwwwwwwwwww", ".wwwwwwwww.", "..ww.......", "..w........"]);
const GUESS = [["..aaaa..", ".aaaaaa.", ".asssa..", ".sksks..", ".sssss..", "..srs..."], ["...GG...", "..GGGG..", ".GssssG.", ".GsksksG", ".GsssssG", "..ssrs.."], ["..HHHH..", ".HsssH..", ".sksks..", ".sssss..", ".bbrbb..", "..bbb..."]].map((face) => {
  const g = grid(13, 13), [, H] = pen(g);
  for (let y = 0; y <= 9; y++) H(y === 0 || y === 9 ? 2 : y === 1 || y === 8 ? 1 : 0, y === 0 || y === 9 ? 10 : y === 1 || y === 8 ? 11 : 12, y, "w");
  stampRows(g, face, 3, 2);
  H(2, 3, 11, "w"); H(1, 1, 12, "w");
  return out(g);
});
const CAPFLY = [CAP];

const art = (frames, o) => ({ frames, pal: OS_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const snowOf = (frames) => over(snowTop(frames, { rel: true, maxRow: 2 }));
const PLAYERS = ["sheet", "box", "sack", "old"];
const PF = Object.fromEntries(PLAYERS.map((w) => [w, { mask: personFrames(w, true), bare: personFrames(w, false) }]));
PF.old.nocap = personFrames("old", true, false);
const FF = { red: folkFrames("red", true), green: folkFrames("green", true), redIn: folkFrames("red", false), greenIn: folkFrames("green", false) };
const KF_ALL = Object.fromEntries(Object.keys(KIDS).map((w) => [w, kidFrames(w)]));
const ART = {
  ...Object.fromEntries(PLAYERS.flatMap((w) => [[w, art(PF[w].mask)], [`${w}Bare`, art(PF[w].bare)], [`${w}Snow`, snowOf(PF[w].mask)]])),
  oldNoCap: art(PF.old.nocap),
  ...Object.fromEntries(Object.entries(FF).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, snowOf(f)]])),
  ...Object.fromEntries(Object.entries(KF_ALL).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, snowOf(f)]])),
  board: art(boardFrames(22, 24)), boardSnow: snowOf(boardFrames(22, 24)), kidboard: art(boardFrames(16, 18)),
  lamp: art([lamp(false), lamp(true)]),
  house: art([0, 1, 2, 3, 4, 5, 6, 7].map(house)), houseSnow: over(snowTop([house(0)], { maxRow: 10 })),
  awning: art([awning(94)]), awningSmall: art([awning(78)]),
  wall: art([wall()]), table: art([table(0), table(1), table(2)]), fog: art([fog()], { ring: false }),
  say: art(SAY), guess: art(GUESS), cap: art(CAPFLY),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const DAY_SCENES = ["lamp", "sewing", "carrying", "peeking", "children", "playing"]; // by cell(ctx): the small hours … night
const AFTER_SCENES = ["home", "peg", "naklazen", "naklazen", "lastbites", "lastbites"];
const sceneOf = (ctx) => (ctx.part === "after" ? AFTER_SCENES : DAY_SCENES)[cell(ctx)];
const INDOOR = new Set(["peg", "naklazen", "lastbites"]);
function plan(ctx) {
  const scene = sceneOf(ctx), f = ctx.family, wet = f === "rain" || f === "storm", indoor = INDOOR.has(scene);
  const windy = !indoor && windOf(ctx) >= 2, wild = WILD(f);
  return {
    scene, indoor, wet: !indoor && wet, windy, fog: !indoor && f === "fog", snow: !indoor && f === "snow",
    hurry: !indoor && (f === "storm" || f === "exceptional"),
    awning: !indoor && wet && (scene === "playing" || scene === "children"),
    lamp: lampsLit(ctx),
    // the board is held with both hands in wind; else it stands on its legs
    hold: windy && scene === "playing",
    capLost: windy && scene === "playing",
    say: wild ? 2 : 3, // the acting's beats
    guesses: wild ? 2 : 3,
  };
}

// The stage (pure): how wide each scene is and where everything stands, from the left edge (px; centres).
// avail: the widest the stage may be. → { W, lamp, house, folk, players, board, ... } or null (too narrow).
function layout(scene, avail, wet = false, open = false) {
  if (scene === "playing") {
    const four = avail >= 272, two = avail >= 238, n = four ? 4 : 3;
    if (avail < 210) return null;
    const folk = two ? [36, 66] : [36], first = two ? 150 : 120;
    const players = Array.from({ length: n }, (_, i) => first + i * 34);
    const W = players[n - 1] + 20;
    const house = !wet && !open && avail >= W + 66 ? W + 34 : null;
    return { W: house != null ? W + 66 : W, lamp: 10, folk, board: first - 40, players, house, awning: wet ? { x: first - 62, small: !four } : null };
  }
  if (scene === "children") {
    if (avail < 220) return null;
    return { W: 224, lamp: 10, folk: [36, 66], board: 108, kids: [142, 172, 202], awning: wet ? { x: 68, small: true } : null };
  }
  if (scene === "lamp" || scene === "sewing" || scene === "carrying" || scene === "peeking") {
    if (avail < 170) return null;
    return { W: 180, house: 36, board: 94, stand: 138, lamp: 170 };
  }
  if (scene === "home") return avail < 130 ? null : { W: 180, lamp: 12, walk: [160, 24] };
  if (avail < 170) return null;
  return { W: 184, wall: 36, eaters: [90, 164], table: 127, peg: 82 };
}
const H = 66, SINK = 2;

// ---- the set: one picture of the scene's props
function setHtml(S, P, L, ctx, st) {
  const at = (sp, f, cx, o) => frameHtml(sp, f, Math.round(cx - sp.w / 2), H - sp.h - (o && o.up || 0), o);
  let h = "";
  if (L.wall != null) h += at(S.wall, 0, L.wall) + at(S.table, st.food, L.table, { cls: "os-table" });
  if (L.house != null) {
    h += at(S.house, st.win, L.house, { cls: "os-house" });
    if (P.snow) h += at(S.houseSnow, 0, L.house);
  }
  if (L.lamp != null) {
    h += (P.lamp ? steadyGlowHtml(44, L.lamp, H - S.lamp.h + 10, { opacity: 0.85 }) : "") + at(S.lamp, P.lamp ? 1 : 0, L.lamp, { cls: "os-lamp" });
  }
  if (L.cloth != null) h += at(S.board, 3, L.cloth, { cls: "os-cloth" });
  if (L.awning) {
    const sp = S[L.awning.small ? "awningSmall" : "awning"];
    h += frameHtml(sp, 0, L.awning.x, H - sp.h, { cls: "os-awning" });
  }
  if (P.fog) h += frameHtml(S.fog, 0, L.W - S.fog.w, H - S.fog.h, { cls: "os-fog", style: "opacity:.55" });
  return h;
}
// The set stands on one card (kept while the scene does not change); without
// cards, on the bottom edge of the screen. → { x, y, card, redraw(), remove() } or null.
function stage(run, S, P, ctx, st) {
  const cards = DECOR.forPass(run.owner);
  const roomy = cards.filter((c) => c.room >= H - SINK);
  if (cards.length >= 2 && roomy.length) {
    const widest = Math.max(...roomy.map((c) => c.width - 12));
    const L = layout(P.scene, widest, P.wet, P.windy || P.fog);
    if (L) {
      const key = [P.scene, L.W, L.house != null, P.awning, P.fog, P.snow, P.lamp, st.cloth].join();
      if (!st.d || st.d.dead || st.key !== key) {
        if (st.d && !st.d.dead) DECOR.retire(st.d);
        let c = roomy.find((k) => k.el === st.el && k.width - 12 >= L.W);
        if (!c) c = pickCard(roomy, L.W + 12, { room: H, spot: { w: L.W, up: H - SINK } }) || byTop(roomy, (k) => k.width - 12 >= L.W)[0];
        if (!c) return null;
        st.el = c.el;
        st.key = key;
        st.L = st.cloth ? { ...L, cloth: L.board } : L;
        st.d = run.decorate({
          id: "osk-set", zone: "centre-top", at: 0.5, w: L.W, h: H, inset: 6, sink: SINK,
          data: { el: c.el },
          pick: (all, d) => all.filter((k) => k.el === d.data.el),
          draw: (box) => { box.el.innerHTML = setHtml(S, P, st.L, ctx, st); },
          grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
        });
      }
      const card = DECOR.forPass(run.owner).find((k) => k.el === st.el), box = st.d.boxes.get(st.el);
      if (!card || !box) return null;
      const leg = cardLeg(card, 1, 12);
      return { x: Math.round(box.x), y: leg.y, L: st.L, card, leg: { c: card, x0: card.l + 4, x1: card.r - 4, y: leg.y }, redraw: () => DECOR.redraw(st.d), remove: () => {} };
    }
  }
  const L = layout(P.scene, innerWidth - 8, P.wet, P.windy || P.fog);
  if (!L) return null;
  const x = Math.max(4, Math.round((innerWidth - L.W) / 2)), y = innerHeight - 2;
  const el = document.createElement("div"), ground = { ...L, ...(st.cloth ? { cloth: L.board } : {}) };
  el.className = "os-edge";
  el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${L.W}px;height:${H}px;transform:translate(${x}px,${y - H + SINK}px)`;
  const redraw = () => { el.innerHTML = setHtml(S, P, ground, ctx, st); };
  redraw();
  run.stage.appendChild(el);
  return { x, y, L: ground, card: null, leg: null, redraw, remove: () => el.remove() };
}

// ---- the cast
const LEAD = { name: "sheet-player" };
const NAMES = { sheet: LEAD.name, box: "box-player", sack: "sack-player", old: "cap-player" };
function dressed(X, spr, name, strip, o = {}) {
  const { C, run, S, look, at } = X;
  const a = C.actor(S[spr], name, {
    dress: (el) => LOOKS.dress(run, el, o.indoor ? LOOKS.of(X.ctx, { indoor: true }) : look, {
      umbrella: o.umbrella ? [o.umbrella[0], o.umbrella[1]] : null,
      strips: strip ? { snow: S[strip] } : null, glow: o.glow, mouth: o.mouth,
    }),
  });
  C.place(a, -999, at.y, 1);
  return a;
}
const player = (X, w) => dressed(X, w, NAMES[w], `${w}Snow`, { mouth: [6, 24] });
const neighbour = (X, c, name = "neighbour", o = {}) => dressed(X, o.indoor ? `${c}In` : c, name, o.indoor ? null : `${c}Snow`, { umbrella: X.P.wet && !o.indoor ? [4, -14] : null, mouth: [6, 14], indoor: o.indoor, glow: o.glow });
// Walk in from a side to sx (card px): off the card's end (dropped in) or from off the screen; in fog, out of the fog.
async function arrive(X, a, sx, face, from) {
  const { C, at } = X, x1 = at.x + sx;
  const end = at.leg ? (from < 0 ? at.leg.x0 + a.w / 2 : at.leg.x1 - a.w / 2) : from < 0 ? -a.w : innerWidth + a.w;
  if (X.P.fog && from > 0) {
    const x0 = x1 + 22;
    C.place(a, x0, at.y, -1);
    C.pose(a, -1, -1);
    const ok = await C.move(a.el, [{ ...C.at(a, x0, at.y), opacity: 0 }, { ...C.at(a, x1, at.y), opacity: 1 }], 900);
    if (!ok) return false;
    a.x = x1;
  } else {
    if (at.leg) { if (!(await C.drop(a, at.leg, end, -from))) return false; }
    else C.place(a, end, at.y, -from);
    if (!(await C.walk(a, at.leg || { x0: end, x1, y: at.y }, x1))) return false;
  }
  C.pose(a, KF.stand, face);
  return true;
}
// Off the way it came: to the end of the card and a short hop down, faded out.
async function goOff(X, a, to) {
  const { C, at } = X;
  if (!at.leg) return C.walk(a, { x0: a.x, x1: to > 0 ? innerWidth + a.w : -a.w, y: at.y }, to > 0 ? innerWidth + a.w : -a.w);
  if (!(await C.walk(a, at.leg, to > 0 ? at.leg.x1 - 8 : at.leg.x0 + 8))) return false;
  C.pose(a, 4, to);
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + to * 20, a.y + 24), opacity: 0 }], 460, "ease-in");
}
// A small balloon over a figure: held a while, then gone; never over the keep-clear line.
function balloon(X, name, a, f, ms = 1100, dx = 0) {
  const { run, S } = X;
  if (!a || !a.el.isConnected || a.x < -500) return;
  const sp = S[name], x = Math.round(a.x + dx - sp.w / 2), y = Math.round(Math.max(KEEP.y + 2, a.y - a.h - sp.h + (a.h > 44 ? 10 : 2)));
  const el = frameEl(sp, f, 0, 0, { cls: `os-${name}` });
  run.stage.appendChild(el);
  run.fx(el, [
    { transform: `translate(${x}px,${y + 6}px)`, opacity: 0 },
    { transform: `translate(${x}px,${y}px)`, opacity: 1, offset: 0.15 },
    { transform: `translate(${x}px,${y}px)`, opacity: 1, offset: 0.85 },
    { transform: `translate(${x}px,${y - 4}px)`, opacity: 0 },
  ], { duration: ms, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
const together = async (list) => { if ((await Promise.all(list)).some((g) => !g)) throw STOP; return true; };
const later = (X, ms, f) => X.C.wait(ms).then((go) => (go ? f() : false));

// ---- the heart: the evening's play
async function playing(X) {
  const { C, at, P, S, run, st } = X, L = at.L;
  const kinds = P.hold ? (L.players.length === 4 ? ["box", "sheet", "sack", "old"] : ["box", "sheet", "old"]) : L.players.length === 4 ? PLAYERS : ["sheet", "box", "sack"];
  const b = C.actor(S.board, "board", { dress: (el) => { if (P.snow) run.wear(el, S.boardSnow, null, null, "snow"); } });
  b.still = st.turn % 3;
  C.place(b, -999, at.y, 1);
  C.pose(b, b.still);
  const folk = L.folk.map((x, i) => neighbour(X, i ? "green" : "red"));
  const cast = kinds.map((w) => player(X, w));
  const by = Object.fromEntries(kinds.map((w, i) => [w, cast[i]]));
  // the neighbours come to watch, the players come up the street one by one, the first with the board
  const coming = folk.map((a, i) => later(X, i * 500, () => arrive(X, a, L.folk[i], 1, -1)));
  cast.forEach((a, i) => {
    coming.push(later(X, 300 + i * 650, () => arrive(X, a, L.players[i], -1, 1)));
  });
  coming.push(later(X, 300, async () => {
    const x1 = at.x + L.board, x0 = X.P.fog ? x1 + 22 : at.leg ? at.leg.x1 - b.w / 2 : innerWidth + b.w;
    C.place(b, x0, at.y, 1);
    return C.move(b.el, [{ ...C.at(b, x0, at.y), opacity: 0 }, { ...C.at(b, x0, at.y), opacity: 1, offset: 0.15 }, { ...C.at(b, x1, at.y), opacity: 1 }], Math.max(600, ((x0 - x1) / 60) * 1000)).then((ok) => { b.x = x1; return ok; });
  }));
  await together(coming);
  // in wind the nearest player holds the board with both hands
  const holder = cast[0];
  if (P.hold) C.pose(holder, KF.hold, -1);
  const lively = P.hold ? cast.slice(1) : cast;
  // the scene: each player in turn, in a strange voice; the neighbours guess who it is
  const beat = P.hurry ? 900 : 1300, moves = [KF.wide, KF.point, KF.bow, KF.sway];
  for (let i = 0; i < P.say; i++) {
    const who = lively[i % lively.length], other = lively[(i + 1) % lively.length];
    C.pose(who, moves[i % moves.length], -1);
    C.pose(other, moves[(i + 2) % moves.length], -1);
    balloon(X, "say", who, i % 3, beat);
    const n = folk[i % folk.length];
    C.pose(n, KF.chin, 1);
    later(X, beat * 0.35, () => { balloon(X, "guess", n, i % 3, beat * 0.75); return true; });
    await $(C.wait(beat));
    C.pose(who, KF.stand, -1); C.pose(other, KF.stand, -1);
    folk.forEach((f, k) => C.pose(f, k === i % folk.length ? (i % 2 ? KF.clap : 11) : KF.stand, 1));
    await $(C.wait(P.hurry ? 300 : 500));
  }
  if (P.capLost && by.old) await $(capChase(X, by.old, L));
  // everyone takes a bow together, the neighbours clap
  lively.forEach((a) => C.pose(a, KF.bow, -1));
  await $(C.hold(folk.map((a) => [a, [KF.clap, KF.stand]]), P.hurry ? 700 : 1100, 180));
  lively.forEach((a) => C.pose(a, KF.stand, -1));
  // the masks come off, one after another
  for (const [i, a] of cast.entries()) {
    C.swap(a, S[`${kinds[i]}Bare`]);
    a.el.querySelectorAll('[data-look="snow"]').forEach((s) => s.remove());
    C.pose(a, KF.wide, -1);
    puff(run, a.x, a.y - a.h / 2, { n: 4, spread: 20, colour: "#f6ead0" });
    await $(C.wait(P.hurry ? 200 : 380));
  }
  await $(C.hold(folk.map((a) => [a, [KF.clap, 4]]), P.hurry ? 700 : 1400, 220));
  cast.forEach((a) => C.pose(a, KF.stand, -1));
  folk.forEach((a) => C.pose(a, KF.stand, 1));
  await $(C.wait(P.hurry ? 500 : 1100));
  // off down the street, the masks in their hands; the board goes with them
  const off = cast.map((a, i) => later(X, (cast.length - 1 - i) * 350, () => goOff(X, a, 1)));
  off.push(later(X, 200, () => C.move(b.el, [{ ...C.at(b, b.x, b.y), opacity: 1 }, { ...C.at(b, b.x + 60, b.y), opacity: 0 }], 1200, "ease-in")));
  folk.forEach((a, i) => off.push(later(X, 900 + i * 300, () => goOff(X, a, -1))));
  await together(off);
  return true;
}
// The wind takes the tall paper cap: it tumbles off down the street, its wearer goes after it and puts it back on.
async function capChase(X, a, L) {
  const { C, S, at } = X, home = a.x, far = Math.min(at.x + L.W + 26, at.leg ? at.leg.x1 - 12 : innerWidth - 20);
  C.swap(a, S.oldNoCap);
  a.el.querySelectorAll('[data-look="snow"]').forEach((s) => s.remove());
  C.pose(a, KF.wide, 1);
  const cap = C.actor(S.cap, "paper-cap");
  C.place(cap, home, a.y - a.h + 16, 1);
  const ok = await C.lob(cap, far, at.y, 16, { up: 350, down: 500 });
  if (!ok) return false;
  if (!(await C.wait(150))) return false;
  if (!(await C.walk(a, at.leg || { x0: home, x1: far, y: at.y }, far - 14))) return false;
  C.pose(a, KF.bow, 1);
  if (!(await C.wait(350))) return false;
  cap.el.remove();
  C.swap(a, S.old);
  C.pose(a, KF.stand, 1);
  if (!(await C.wait(150))) return false;
  if (!(await C.walk(a, at.leg || { x0: far, x1: home, y: at.y }, home))) return false;
  C.pose(a, KF.stand, -1);
  return true;
}
// Dusk: the children play first, two grown-ups watching.
async function children(X) {
  const { C, at, P, S, run } = X, L = at.L;
  const b = C.actor(S.kidboard, "board");
  b.still = (X.st.turn + 1) % 3;
  C.place(b, -999, at.y, 1);
  C.pose(b, b.still);
  const folk = L.folk.map((x, i) => neighbour(X, i ? "green" : "red"));
  const kids = Object.keys(KIDS).map((w) => dressed(X, w, `kid-${w}`, `${w}Snow`, { mouth: [6, 8] }));
  const coming = folk.map((a, i) => later(X, i * 400, () => arrive(X, a, L.folk[i], 1, -1)));
  kids.forEach((a, i) => coming.push(later(X, 500 + i * 650, () => arrive(X, a, L.kids[i], -1, 1))));
  coming.push(later(X, 500, () => { const x = at.x + L.board; C.place(b, x, at.y, 1); b.el.style.opacity = "0"; return C.move(b.el, [{ ...C.at(b, x, at.y), opacity: 0 }, { ...C.at(b, x, at.y), opacity: 1 }], 500); }));
  await together(coming);
  const beat = P.hurry ? 800 : 1200;
  for (let i = 0; i < P.say; i++) {
    const who = kids[i % 3];
    C.pose(who, [KF.wide, KF.point, KF.bow][i], -1);
    balloon(X, "say", who, (i + 1) % 3, beat);
    // the others hop along
    kids.forEach((k, n) => { if (k !== who) later(X, 250 * n, () => C.jump(k, k.x, k.y, 10, 4, 420).then((ok) => { if (ok) C.pose(k, KF.stand, -1); return ok; })); });
    const n = folk[i % folk.length];
    C.pose(n, i % 2 ? KF.chin : 11, 1);
    if (i % 2) balloon(X, "guess", n, i % 3, beat * 0.8);
    await $(C.wait(beat));
    C.pose(who, KF.stand, -1);
  }
  kids.forEach((k) => C.pose(k, KF.bow, -1));
  await $(C.hold(folk.map((a) => [a, [KF.clap, KF.stand]]), P.hurry ? 800 : 1500, 180));
  kids.forEach((k) => C.pose(k, KF.wide, -1));
  await $(C.wait(700));
  const off = kids.map((a, i) => later(X, (2 - i) * 350, () => goOff(X, a, 1)));
  off.push(later(X, 600, () => C.move(b.el, [{ ...C.at(b, b.x, b.y), opacity: 1 }, { ...C.at(b, b.x + 40, b.y), opacity: 0 }], 900, "ease-in")));
  folk.forEach((a, i) => off.push(later(X, 700 + i * 300, () => goOff(X, a, -1))));
  await together(off);
  return true;
}
// The window: show frames in turn.
async function windowFrames(X, list, every) {
  for (const f of list) {
    X.st.win = f;
    X.at.redraw();
    if (!(await X.C.wait(every))) return false;
  }
  return true;
}
// The small hours and dawn: somebody sews late, or early, behind the curtain.
async function sewing(X) {
  const { P } = X, late = P.scene === "lamp";
  await $(windowFrames(X, late ? [1, 2, 1, 2, 1, 2, 1, 2, 1, 2] : [3, 4, 3, 4, 3, 4, 3, 4, 3, 4], late ? 1100 : 900));
  if (!late) await $(windowFrames(X, [2, 1, 2], 900));
  return true;
}
// Morning: the painted board comes home under a cloth.
async function carrying(X) {
  const { C, at, S, P } = X, L = at.L;
  X.st.win = 1; at.redraw();
  const a = neighbour(X, "green", "carrier"), b = C.actor(S.board, "board");
  b.still = 3; a.still = KF.hold;
  C.place(b, -999, at.y, 1);
  C.pose(b, 3);
  const x1 = at.x + L.stand, start = at.leg ? at.leg.x1 - 20 : innerWidth + 40, bx = x1 - 30;
  if (at.leg) await $(C.drop(a, at.leg, start, -1)); else C.place(a, start, at.y, -1);
  C.place(b, start - 30, at.y, 1);
  C.pose(a, KF.hold, -1);
  const speed = P.hurry ? 70 : 42;
  a.speed = speed;
  const ms = (Math.abs(start - x1) / speed) * 1000;
  await together([
    C.walk(a, at.leg || { x0: start, x1, y: at.y }, x1),
    C.move(b.el, [C.at(b, start - 30, at.y), C.at(b, bx, at.y)], ms).then((ok) => { b.x = bx; return ok; }),
  ]);
  C.pose(a, KF.stand, -1);
  await $(windowFrames(X, [2, 1, 3, 4, 3, 4], 700));
  C.pose(a, 11, -1);
  await $(C.wait(1500));
  C.pose(a, KF.stand, -1);
  await together([goOff(X, a, 1), later(X, 300, () => C.move(b.el, [{ ...C.at(b, bx, at.y), opacity: 1 }, { ...C.at(b, bx - 26, at.y), opacity: 0 }], 800, "ease-in"))]);
  return true;
}
// Afternoon: a masked face peeks out; a neighbour stops to see, and the curtain shuts.
async function peeking(X) {
  const { C, at } = X, L = at.L;
  X.st.win = 1; at.redraw();
  await $(windowFrames(X, [2, 1, 6, 5, 5], 700));
  const a = neighbour(X, "red", "passer-by");
  await $(arrive(X, a, L.stand, -1, 1));
  await $(windowFrames(X, [1], 500));
  C.pose(a, KF.chin, -1);
  balloon(X, "guess", a, 1, 1600);
  await $(C.wait(1800));
  C.pose(a, KF.stand, -1);
  await $(windowFrames(X, [2, 1, 5], 700));
  C.pose(a, 11, -1);
  await $(C.wait(600));
  await $(windowFrames(X, [1], 300));
  C.pose(a, KF.stand, -1);
  await $(C.wait(700));
  await $(goOff(X, a, 1));
  return true;
}
// The small hours of the 13th: the last players walk home, their masks in their hands.
async function home(X) {
  const { C, at, S, P } = X, L = at.L;
  const a = dressed(X, "sackBare", "sack-player", null, { glow: 60, mouth: [6, 24] }), b = dressed(X, "boxBare", "box-player", null, { glow: 60, mouth: [6, 24] });
  await together([arrive(X, a, L.walk[0] - 44, -1, 1), later(X, 800, () => arrive(X, b, L.walk[0] - 6, -1, 1))]);
  C.pose(a, KF.wide, -1);
  await $(C.wait(700));
  C.pose(a, KF.stand, 1); C.pose(b, KF.point, -1);
  await $(C.wait(1300));
  C.pose(a, KF.stand, -1); C.pose(b, KF.stand, -1);
  a.speed = b.speed = P.hurry ? 70 : 38;
  await together([goOff(X, a, -1), later(X, 500, () => goOff(X, b, -1))]);
  return true;
}
// Dawn of the 13th: the masks on their pegs, the boards against the wall; somebody comes to look.
async function peg(X) {
  const { C, at } = X, L = at.L;
  const a = neighbour(X, "green", "neighbour", { indoor: true });
  await $(arrive(X, a, L.peg, -1, 1));
  C.pose(a, KF.chin, -1);
  await $(C.wait(1800));
  C.pose(a, 4, -1); // a great stretch
  await $(C.wait(900));
  C.pose(a, KF.point, -1);
  await $(C.wait(1400));
  C.pose(a, KF.stand, -1);
  await $(C.wait(1200));
  await $(goOff(X, a, 1));
  return true;
}
// The day after: two neighbours finish what is left on the table.
async function eating(X) {
  const { C, at, st, P } = X, L = at.L, late = P.scene === "lastbites";
  st.food = late ? 1 : 0; at.redraw();
  const glow = late ? 56 : 0;
  const a = neighbour(X, "red", "eater", { indoor: true, glow }), b = neighbour(X, "green", "eater", { indoor: true, glow });
  await together([arrive(X, a, L.eaters[0], 1, -1), later(X, 400, () => arrive(X, b, L.eaters[1], -1, 1))]);
  for (let i = 0; i < 6; i++) {
    const who = i % 2 ? b : a;
    C.pose(who, KF.eat);
    if (!(await C.wait(650))) throw STOP;
    C.pose(who, KF.stand);
    if (i === (late ? 2 : 3)) { st.food = late ? 2 : 1; at.redraw(); }
    await $(C.wait(450));
  }
  C.pose(late ? a : b, late ? 4 : KF.wide);
  await $(C.wait(900));
  C.pose(a, KF.stand); C.pose(b, KF.stand);
  await together([goOff(X, a, -1), later(X, 200, () => goOff(X, b, 1))]);
  return true;
}
const SCENES = { lamp: sewing, sewing, carrying, peeking, children, playing, home, peg, naklazen: eating, lastbites: eating };

async function sunderklaas(run, ctx) {
  const P = plan(ctx), S = sprites();
  if (!(await run.settle(1500))) return;
  const st = run.osk || (run.osk = { win: 1, food: 0, turn: 0 });
  st.turn++;
  st.cloth = P.scene === "lamp" || P.scene === "sewing" || P.scene === "peeking";
  st.win = P.scene === "sewing" ? 3 : P.scene === "playing" ? 7 : 1;
  st.food = P.scene === "lastbites" ? 1 : 0;
  const at = stage(run, S, P, ctx, st);
  if (!at) return run.sleep(1500);
  at.redraw();
  const look = LOOKS.of(ctx);
  return castPass(run, { legs: at.leg ? [at.leg] : null, speed: 60 * (P.hurry ? LOOKS.HURRY : 1), cycle: 480, stand: KF.stand, halt: () => at.remove() }, async (C) => {
    try { await SCENES[P.scene]({ C, run, ctx, P, S, at, st, look }); } finally { at.remove(); }
    return true;
  });
}

defineSeason({
  id: "ouwe-sunderklaas-nl",
  name: "Ouwe Sunderklaas",
  since: "0.3.4",
  aka: ["Ouwe Sunder"],
  cultures: ["netherlands"],
  date: DATE.fixed(12, 12),
  region: "Noord-Holland",
  parts: { lead: { days: 0 }, after: { days: 1 } },
  snowCaps: true,
  play: sunderklaas,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "night" },
    actor: { name: "the player in the sheet", select: '[data-sf-actor="sheet-player"]' },
    decor: { name: "the village street", id: "osk-set", min: 1 },
  },
  internals: { ART, OS_PAL, MASKS, KIDS, PLAYERS, KF, DAY_SCENES, AFTER_SCENES, NAMES, sceneOf, plan, layout, sprites },
});
