// Skyfolk 0.3.3, show file "ouwe-sunderklaas-nl": built from src/seasons/ouwe-sunderklaas-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "ouwe-sunderklaas-nl";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, KF, LOOKS, NAMES, PAL, STOP, WILD, arcFrames, bob, byTop, cardLeg, cast, castPass, cell, defineSeason, dots, evening, frameEl, frameHtml, grid, lampsLit, lazyArt, line, out, paint, pen, pickCard, puff, px, snowTop, stamp, steadyGlowHtml, sway, windOf } = K;
{ // the show's own code
// ouwe-sunderklaas-nl: Ouwe Sunderklaas on Texel, 12 Dec (after dark disguised islanders act a scene beside a painted board, then the masks come off; on the 13th the leftovers)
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
// Weather (the show's own, nothing is sourced): in wind a player holds the
// board with both hands and the paper cap blows off and is chased; in rain
// the players act under an awning and the watchers hold umbrellas; snow lies
// on the disguises, the boards, the lamp and the roof; in fog the figures
// come out of it one by one.

// ---- art
const OS_PAL = {
  ...PAL,
  i: "#c9aee0", I: "#8f6fb4", c: "#d9ad6c", C: "#b0844a", j: "#d8c49a", J: "#ad9468", O: "#ee8a2e", p: "#f2a0ac", m: "#f6ead0", M: "#d9c49a",
  t: "#2f7f7a", T: "#215c58", q: "#4a6a3c", Q: "#35502c", x: "#a9573f", X: "#8a4332", G: "#8d8a85", z: "#ffd98a", h: "#6b4a32", H: "#c58a4a", F: "#b9c9dc", N: "#565a70", S: "#8496b2",
}; // i/I lilac sheet, c/C cardboard, j/J sacking, O paper nose, p cheeks, m/M paper, t/T teal, q/Q green, x/X brick, G grey, z lit window, h dark wood, H wood, F/S pale cloth, N a room by day

const W16 = 16, H26 = 26;
// Legs (12 wide, three rows): 0-3 walk, 4 jump, 5 slip, 6 stand.
const LEGS = [
  ["...LL..LL...", "..LL....LL..", ".FFF....FFF."], ["....LLLL....", "....LLLL....", "....FFFFF..."],
  ["...LL..LL...", "...LL...LL..", "..FFF...FFF."], ["....LLLL....", "....LL.LL...", "....FFFFF..."],
  ["...LL.LL....", "..LL....LL..", "..FF.....FF."], [".LL......LL.", "LL........LL", "FF........FF"],
  ["...LL..LL...", "...LL..LL...", "..FFF..FFF.."],
];
// The frames of the players and the children: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 arms wide (the mask off: held out,
// a wave), 8 reach forward, 9 bow, 10 hold, 11 sway; the players alone: 12-13 walk with the board, 14 braced against it.
const KF = { jump: 4, slip: 5, stand: 6, wide: 7, point: 8, bow: 9, hold: 10, sway: 11, laden: 12, brace: 14 };
// The neighbours' own frames (folk): 0-6 as above.
const NF = { stretch: 4, stand: 6, eat: 7, clap: 8, chin: 9, stoop: 10, point: 11, content: 12 };
const LEGS_OF = [0, 1, 2, 3, 4, 5, 6, 6, 6, 6, 6, 1, 0, 1, 5];
const ARMS = [
  "down", "down", "down", "down", "cheer", "slip", "down", "wide", "point", "down", "hold", "cheer", "brace", "brace", "brace",
];
// Arms of a grown-up: [x, y, c] ("J" sleeve, "s" hand) with the shoulder at row top.
const armsAt = (pose, top) => ({
  down: [[3, 0, "J"], [3, 1, "J"], [3, 2, "J"], [3, 3, "s"], [12, 0, "J"], [12, 1, "J"], [12, 2, "J"], [12, 3, "s"]],
  wide: [[3, 0, "J"], [2, 0, "J"], [1, -1, "J"], [1, -2, "s"], [12, 0, "J"], [13, 0, "J"], [14, -1, "J"], [14, -2, "s"]],
  cheer: [[3, 0, "J"], [2, -1, "J"], [2, -2, "J"], [2, -3, "s"], [12, 0, "J"], [13, -1, "J"], [13, -2, "J"], [13, -3, "s"]],
  point: [[3, 0, "J"], [3, 1, "J"], [3, 2, "J"], [3, 3, "s"], [12, 0, "J"], [13, 0, "J"], [14, 0, "J"], [15, 0, "s"]],
  hold: [[3, 1, "J"], [3, 2, "s"], [12, 1, "J"], [13, 1, "J"], [13, 2, "J"], [14, 2, "s"], [13, 3, "s"]],
  slip: [[3, 0, "J"], [2, 0, "J"], [1, 0, "s"], [12, 0, "J"], [13, 0, "J"], [14, 0, "s"]],
  // the mask off: it is held out at the chest, the other hand waves
  show: [[3, 0, "J"], [2, 0, "J"], [1, -1, "J"], [1, -2, "s"], [12, 1, "J"], [13, 1, "J"], [13, 2, "J"], [14, 2, "s"], [13, 3, "s"]],
  // both hands on the edge of the board ahead, one high and one low
  brace: [[12, 0, "J"], [13, -1, "J"], [14, -1, "J"], [15, -1, "s"], [15, -2, "s"], [12, 4, "J"], [13, 4, "J"], [14, 4, "J"], [15, 4, "s"], [15, 5, "s"]],
}[pose]).map(([x, y, c]) => [x, top + y, c]);

// The masked heads (10 wide, rows 6-14 of the grid, from column 3).
const MASKS = {
  // a paper face in the sheet's hood, with a paper nose
  sheet: ["...iiii...", ".iiiiiiii.", ".iimmmmii.", "iimkmmkmii", "iimmmmmOOO", "iimpmmpmOi", "iimmkkmmii", ".iimmmmii.", ".iiiiiiii."],
  // a cardboard box with two square holes and painted cheeks
  box: ["..CC..CC..", "cccccccccC", "cccccccccC", "ckkccckkcC", "ckkccckkcC", "cppccccppC", "cccrrrrccC", "cccccccccC", "CCCCCCCCCC"],
  // a sack pulled over the head, its mouth gathered and tied on top, eye holes and a long paper nose
  sack: ["..jjjJjj..", "....rr....", "..jjJjJj..", ".jjjjjjjj.", "jJkJjJkJjj", "jjJjjjOOOO", "JjjjjjjOOj", "jjjkkkJjjj", ".JrrrrrrJ."],
  // the old costume's mask: pale, round, rosy
  old: ["..........", "...mmmm...", "..mmmmmm..", ".mmkmmkmm.", ".mmmmmmmm.", ".mpmmmmpm.", ".mmkkkkmm.", "..mmmmmm..", "...mmmm..."],
};
// The same masks in the hand, off the face.
const HELD = {
  sheet: [".mmmm.", "mkmmkm", "mmmOOO", ".mkkm."],
  box: ["cccccc", "ckkckk", "ckkckk", "cprrpc", "CCCCCC"],
  sack: [".jjJj.", "..rr..", ".jjjj.", "jkJjkJ", "jjjOOO", ".jjjj."],
  old: [".mmmm.", "mkmmkm", "mpmmpm", ".mkkm."],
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
  old: { J: "w", J2: "F", L: "w", F: "a" },
};
// Rows stamped on a grid that is still being drawn (stamp makes new rows).
const stampRows = (g, rows, x0, y0) => rows.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") px(g, x0 + x, y0 + y, c); }));
// The old costume from the shoulders down: a plain white top, wide white
// trousers split down to the ankles, white rags hanging over them in strips.
function oldTrousers(P, H, f) {
  const walk = LEGS_OF[f], together = walk === 1 || walk === 3;
  const l = walk === 0 || walk === 2 || walk === 5 ? 2 : 3, rt = walk === 0 || walk === 2 || walk === 5 ? 9 : 8;
  for (let y = 15; y <= 19; y++) { P(4, y, "F"); P(11, y, "F"); }
  H(4, 11, 19, "l"); // a cord at the waist
  H(3, 12, 20, "w"); H(3, 12, 21, "w");
  for (let y = 22; y <= 24; y++) {
    if (together) { H(4, 11, y, "w"); P(8, y, "F"); } else { H(l, l + 3, y, "w"); H(rt + 1, rt + 4, y, "w"); P(7, y, "."); P(8, y, "."); }
  }
  // the rags: uneven strips from the waist, each torn off at its own length
  for (const [x, n] of [[3, 3], [4, 4], [6, 2], [9, 3], [10, 4], [12, 2]]) for (let y = 20; y < 20 + n; y++) P(x, y, "F");
  for (const x of together ? [5, 7, 10] : [l + 1, rt + 2, rt + 4]) P(x, 24, "."); // and a torn hem
}
// A grown-up's frame: who (sheet, box, sack, old), f, masked (false: the mask in the hand), cap (the old costume's).
function person(who, f, masked, cap = who === "old") {
  const g = grid(W16, H26), [P, H] = pen(g), k = COATS[who];
  const bow = f === KF.bow ? 2 : 0, lean = f === KF.brace ? 1 : 0;
  const pose = masked || f === KF.slip || f >= KF.laden ? ARMS[f] : f === KF.wide || f === KF.jump ? "show" : "hold";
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
    if (who === "old") oldTrousers(P, H, f);
  }
  // arms (the sheet's own cloth over them)
  for (const [x, y, c] of armsAt(pose, 16 + bow)) P(x, y, c === "J" ? k.J : "s");
  // the head
  stampRows(g, masked ? MASKS[who] : FACE(HAIR[who]), 3 + lean, 6 + bow);
  if (cap) stampRows(g, CAP, 5 + lean, bow);
  // the mask once it is off: in the hand at the chest, or tucked behind the arm while both hands are on the board
  if (!masked) {
    const held = f < KF.laden, x = held ? 10 : 0;
    stampRows(g, HELD[who], x, 21 - HELD[who].length);
    if (held) P(10, 20, "s");
  }
  return out(g);
}
const personFrames = (who, masked, cap) => Array.from({ length: 15 }, (_, f) => person(who, f, masked, cap));

// The neighbours and the preparers: ordinary winter coats, a knitted hat (none indoors).
const FOLK = { red: { J: "r", J2: "d", C: "u", L: "a", F: "k", h: "a" }, green: { J: "e", J2: "Q", C: "y", L: "u", F: "k", h: "G" } };
function folk(who, f, hat) {
  const g = grid(12, 20), [P, H] = pen(g), k = FOLK[who], bow = f === NF.stoop ? 2 : 0;
  const head = ["..hhhhhh..", ".hhssssss.", ".hssksskss", ".hsssssss.", "..sssrrs..", "...ssss..."];
  stampRows(g, head.map((r) => r.replace(/h/g, k.h)), 1, 3 + bow);
  if (hat) stampRows(g, ["....ww....", "..CCCCCC..", ".CCCCCCCC."].map((r) => r.replace(/C/g, k.C)), 1, 1 + bow);
  for (let y = 9 + bow; y <= 15; y++) H(3, 8, y, y === 9 + bow ? k.C : y === 15 ? k.J2 : k.J);
  const arms = {
    down: [[2, 10, "J"], [2, 11, "J"], [2, 12, "s"], [9, 10, "J"], [9, 11, "J"], [9, 12, "s"]],
    point: [[2, 10, "J"], [2, 11, "J"], [2, 12, "s"], [9, 10, "J"], [10, 10, "J"], [11, 10, "s"]],
    clap: [[2, 10, "J"], [3, 11, "J"], [4, 11, "s"], [9, 10, "J"], [9, 11, "J"], [10, 10, "s"]],
    chin: [[2, 10, "J"], [2, 11, "J"], [2, 12, "s"], [9, 10, "J"], [9, 11, "J"], [8, 9, "s"]],
    eat: [[2, 10, "J"], [2, 11, "J"], [2, 12, "s"], [9, 11, "J"], [10, 10, "J"], [9, 8, "s"]],
    stoop: [[9, 9, "J"], [10, 10, "J"], [11, 10, "s"], [9, 12, "J"], [10, 13, "J"], [11, 13, "s"]],
    content: [[2, 10, "J"], [2, 11, "J"], [3, 12, "J"], [4, 12, "s"], [9, 10, "J"], [9, 11, "J"], [8, 12, "J"], [7, 12, "s"]],
    cheer: [[2, 10, "J"], [1, 9, "J"], [1, 8, "s"], [9, 10, "J"], [10, 9, "J"], [10, 8, "s"]],
    slip: [[2, 10, "J"], [1, 10, "J"], [0, 10, "s"], [9, 10, "J"], [10, 10, "J"], [11, 10, "s"]],
  };
  // 0-6 as the players, then NF: eat, clap, chin in hand, stoop (a thing set down), point, content (hands on the belly)
  const pose = ["down", "down", "down", "down", "cheer", "slip", "down", "eat", "clap", "chin", "stoop", "point", "content"][f];
  for (const [x, y, c] of arms[pose]) P(x, y + bow, c === "J" ? k.J : c);
  if (pose === "eat") { P(9, 7, "l"); P(10, 7, "l"); P(10, 8, "l"); } // a bite of what is left
  LEGS[Math.min(f, 6)].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 16 + i + 1, c === "L" ? k.L : k.F); }));
  return out(g);
}
const folkFrames = (who, hat) => Array.from({ length: 13 }, (_, f) => folk(who, f, hat));
// A neighbour walking with the covered board upright before him, both hands on its edge (0-6 as folk).
const LADEN_W = 30, LADEN_BOARD = 12; // the board stands from this column on
function laden(who, f) {
  const g = grid(LADEN_W, 25), [P, H] = pen(g), k = FOLK[who];
  stampRows(g, [...folk(who, NF.stand, true).slice(0, 17), ...folk(who, f, true).slice(17)], 0, 5); // only the legs move
  stampRows(g, covered().slice(0, 23), LADEN_BOARD, 0); // off the ground: its feet end two rows up
  P(9, 17, k.J);
  H(9, 11, 15, k.J); H(12, 13, 15, "s"); H(9, 11, 18, k.J); H(12, 13, 18, "s");
  return out(g);
}

// The children: smaller, in home-made masks (a paper plate, a little box, a paper bag).
const KIDS = {
  plate: { J: "u", L: "a", F: "k", head: ["...wwww...", "..wwwwww..", ".wwkwwkww.", ".wwwwwwww.", ".wpwkkwpw.", "..wwwwww.."] },
  carton: { J: "y", L: "u", F: "a", head: ["..........", ".cccccccC.", ".ckkcckkC.", ".cccOOccC.", ".cpccccpC.", ".CCCCCCCC."] },
  bag: { J: "r", L: "a", F: "k", head: [".JJJJJJJJ.", ".jjjjjjjj.", ".jjkjjkjj.", ".jjjjjjjj.", ".jpjkkjpj.", ".jjjjjjjj."] },
};
function kid(who, f) {
  const g = grid(12, 17), [P, H] = pen(g), k = KIDS[who], bow = f === KF.bow ? 1 : 0;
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

// The painted boards on two legs: 0-2 shapes and wavy lines (no writing).
function board(w, h, f) {
  const g = grid(w, h), [P, H, V] = pen(g), top = 0, bot = h - 6;
  for (const x of [3, w - 4]) V(x, bot, h - 1, "h");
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
// The board of the preparing hours: flat and upright, a cloth hung straight over it; a bare corner of the frame shows at its foot.
function covered() {
  const w = 18, bot = 20, g = grid(w, 25), [P, H, V] = pen(g);
  for (const x of [3, w - 4]) V(x, bot, 24, "h");
  for (let y = 0; y <= bot; y++) { H(1, w - 2, y, y === bot ? "H" : "m"); P(1, y, "H"); P(w - 2, y, "H"); }
  for (let x = 0; x < w; x++) V(x, 0, x < 11 ? 17 + [0, 1, 1, 0][x % 4] : 27 - x, "F");
  for (const [x, y] of [[3, 17], [7, 17], [11, 15], [14, 12]]) V(x, 4, y, "S");
  H(1, w - 2, 1, "w");
  return out(g);
}
const boardFrames = (w, h) => [0, 1, 2].map((f) => board(w, h, f));

// The lamp post: 0 unlit, 1 lit.
function lamp(lit) {
  const g = grid(9, 30), [P, H, V] = pen(g);
  H(3, 5, 0, "k"); H(2, 6, 1, "k");
  for (let y = 2; y <= 6; y++) { P(2, y, "k"); H(3, 5, y, lit ? "z" : "G"); P(6, y, "k"); }
  H(2, 6, 7, "k"); V(4, 8, 27, "k"); H(3, 5, 27, "k"); H(2, 6, 28, "a"); H(2, 6, 29, "a");
  return out(g);
}
// The house with its window: 0 dark; 1-2 curtain shut, the sewer's shadow on it; 3-4 curtain ajar, sewing;
// 5 open, a masked face looks out; 6 open, nobody; 7 curtain shut, no shadow. From HOUSE_DAY the same by
// day: no lamp in the room, so the shut curtain is plain red cloth and shows no shadow.
const HOUSE_DAY = 8;
function house(n) {
  const f = n % HOUSE_DAY, day = n >= HOUSE_DAY;
  const g = grid(32, 30), [P, H, V] = pen(g);
  for (let y = 0; y <= 9; y++) H(15 - Math.round(y * 1.6), 16 + Math.round(y * 1.6), y, y % 3 === 2 ? "X" : "x");
  V(24, 0, 4, "X"); V(25, 0, 5, "X");
  for (let y = 10; y <= 29; y++) { H(2, 29, y, "h"); if (y % 4 === 1) H(2, 29, y, "a"); }
  // the window, 16 x 14
  for (let y = 12; y <= 25; y++) H(7, 24, y, "w");
  const glass = f === 0 ? "k" : day ? "N" : "z";
  for (let y = 13; y <= 24; y++) H(8, 23, y, glass);
  if (f === 0) return out(g);
  const curtain = (x0, x1, a = "r", b = "d") => { for (let y = 13; y <= 24; y++) for (let x = x0; x <= x1; x++) P(x, y, (x - x0) % 3 === 2 ? b : a); };
  if (day && (f <= 2 || f === 7)) { curtain(8, 23); return out(g); }
  if (f === 1 || f === 2) {
    curtain(8, 23, "z", "M");
    // the shadow on the curtain: somebody bent over the sewing, the cloth across the lap, the needle hand up or down
    stampRows(g, ["...hhh....", ".hhhhhh...", ".hhhhhh...", "...hhhhh..", "...hhhh...", "....hh....", "..hhhhh...", ".hhhhhhh..", ".hhhhhhh..", ".hhhhhhhhh", "hhhhhhhhhhhh"], 9, 14);
    // the arm from the shoulder: up with the thread drawn long, or down at the cloth
    for (const [x, y] of f === 1 ? [[17, 20], [18, 19], [19, 18], [20, 17], [20, 16]] : [[17, 21], [18, 21], [19, 21], [20, 21]]) { P(x, y, "h"); P(x, y + 1, "h"); }
    if (f === 1) V(21, 17, 23, "X");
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
    stampRows(g, MASKS.box, 11, 14); // the evening's cardboard box, held on with both hands
    H(10, 21, 23, "t"); H(10, 21, 24, "t");
    for (const x of [10, 21]) { P(x, 20, "s"); P(x, 21, "s"); P(x, 22, "t"); }
  }
  return out(g);
}
// The awning the players act under in rain: a striped canvas on two poles, high enough for the tall cap.
const AWNING_H = 34;
function awning(w) {
  const g = grid(w, AWNING_H), [P, , V] = pen(g), stripe = (x) => (Math.floor(x / 5) % 2 ? "w" : "e");
  V(1, 6, AWNING_H - 1, "h"); V(w - 2, 6, AWNING_H - 1, "h");
  for (let x = 0; x < w; x++) {
    for (let y = x < 2 || x > w - 3 ? 1 : 0; y <= 4; y++) P(x, y, stripe(x));
    if (x % 5 > 0 && x % 5 < 4) P(x, 5, stripe(x));
  }
  return out(g);
}
// The wall indoors, the day after: the four players' masks on pegs, the tall cap over its own,
// and two painted boards leaning at its foot.
function wall() {
  const g = grid(34, 30), [P, H, V] = pen(g);
  for (let y = 0; y <= 29; y++) H(0, 33, y, "J");
  for (let x = 4; x < 34; x += 6) V(x, 1, 29, "C");
  H(0, 33, 0, "h"); H(1, 32, 4, "h");
  for (const x of [4, 12, 20, 28]) { P(x, 4, "k"); P(x, 5, "k"); }
  stampRows(g, [".iiii.", "immmmi", "imkmki", "immOOO", ".immi."], 1, 6);
  stampRows(g, ["cccccC", "ckkckk", "ckkckk", "cprrpC", "CCCCCC"], 9, 6);
  stampRows(g, HELD.sack, 17, 6);
  stampRows(g, CAP.slice(0, 6), 26, 5);
  stampRows(g, HELD.old, 26, 11);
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
  if (f === 0) { stampRows(g, [".llll.", "llHlHl", "llllll"], 3, 2); stampRows(g, ["..rr..", ".wwww.", "yyyyyy", "llllll"], 14, 1); }
  else if (f === 1) { stampRows(g, [".ll.", "llll"], 4, 3); stampRows(g, ["...yy", "llll."], 15, 3); }
  else { P(4, 4, "l"); P(7, 4, "l"); P(15, 4, "l"); P(18, 4, "y"); }
  return out(g);
}
// The lamp on the table, in the evening.
const TABLE_LAMP = [".z.", "zzz", "zzz", ".z.", "kkk", ".k.", "kkk"];
// The banks of fog the figures come out of: low along the ground, higher at one end, every edge ragged.
function fog(w) {
  const g = grid(w, 22);
  const blob = (cx, cy, rx, ry) => {
    for (let y = 0; y < 22; y++) for (let x = 0; x < w; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (d <= 0.55 || (d <= 1 && (x + y) % 2)) px(g, x, y, "F");
    }
  };
  for (let x = 11, i = 0; x < w - 14; x += 11, i++) blob(x, 16 - (i % 3) * 2, 10, 4 + (i % 2));
  blob(w - 12, 13, 11, 8); blob(w - 22, 10, 9, 8); blob(w - 31, 14, 8, 6);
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
// The paper cap by itself, turning over: a quarter turn each frame.
const turned = (rows) => rows[0].split("").map((_, x) => rows.map((r) => r[x]).reverse().join(""));
const CAPFLY = [CAP.map((r) => `${r}.`)];
while (CAPFLY.length < 4) CAPFLY.push(turned(CAPFLY[CAPFLY.length - 1]));

const art = (frames, o) => ({ frames, pal: OS_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const snowOf = (frames) => over(snowTop(frames, { rel: true, maxRow: 2 }));
const PLAYERS = ["sheet", "box", "sack", "old"];
const PF = Object.fromEntries(PLAYERS.map((w) => [w, { mask: personFrames(w, true), bare: personFrames(w, false) }]));
PF.old.nocap = personFrames("old", true, false);
const FF = { red: folkFrames("red", true), green: folkFrames("green", true), redIn: folkFrames("red", false), greenIn: folkFrames("green", false) };
const KF_ALL = Object.fromEntries(Object.keys(KIDS).map((w) => [w, kidFrames(w)]));
const LADEN = Array.from({ length: 7 }, (_, f) => laden("green", f));
const ART = {
  ...Object.fromEntries(PLAYERS.flatMap((w) => [[w, art(PF[w].mask)], [`${w}Bare`, art(PF[w].bare)], [`${w}BareSnow`, snowOf(PF[w].bare)], [`${w}Snow`, snowOf(PF[w].mask)]])),
  oldNoCap: art(PF.old.nocap),
  ...Object.fromEntries(Object.entries(FF).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, snowOf(f)]])),
  ...Object.fromEntries(Object.entries(KF_ALL).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, snowOf(f)]])),
  laden: art(LADEN), ladenSnow: over(snowTop(LADEN, { rel: true, maxRow: 8 })),
  board: art(boardFrames(22, 24)), boardSnow: snowOf(boardFrames(22, 24)), kidboard: art(boardFrames(16, 18)), kidboardSnow: snowOf(boardFrames(16, 18)),
  covered: art([covered()]), coveredSnow: snowOf([covered()]),
  lamp: art([lamp(false), lamp(true)]), lampSnow: snowOf([lamp(false)]),
  house: art(Array.from({ length: 2 * HOUSE_DAY }, (_, f) => house(f))), houseSnow: over(snowTop([house(0)], { maxRow: 10 })),
  awning: art([awning(94)]), awningSmall: art([awning(78)]),
  wall: art([wall()]), table: art([table(0), table(1), table(2)]), tablelamp: art([TABLE_LAMP]),
  fog: art([fog(88)], { ring: false }), fogSmall: art([fog(42)], { ring: false }),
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
    lamp: indoor ? evening(ctx) : lampsLit(ctx), // the street's lamp; the room's, for the evening alone (no fog indoors)
    // in wind a player holds the board with both hands; else it stands on its legs
    hold: windy && scene === "playing",
    capLost: windy && scene === "playing",
    say: wild ? 2 : 3, // the acting's beats
  };
}

// The stage (pure): how wide each scene is and where everything stands, from the left edge (px; centres).
// avail: the widest the stage may be. → { W, lamp, house, folk, players, board, ... } with W <= avail, or null
// (too narrow). open: no house (wind, fog, a phone: the stage covers less of its small screen); gust: room kept free right of the last player for the cap to blow into.
const GUST = 80, REACH = 34, LIFT = 6; // REACH: from a player to the board in both hands; LIFT: how high it is carried
function layout(scene, avail, wet = false, open = false, gust = false) {
  const aside = wet ? 10 : 0;
  if (scene === "playing") {
    // four players and two neighbours, else fewer; in rain the neighbours stand clear of the board with their umbrellas
    for (const [n, two] of [[4, true], [3, true], [3, false]]) {
      const first = two ? 150 : 120, last = first + (n - 1) * 34, W = last + (gust ? GUST : 20);
      if (W > avail) continue;
      const house = !wet && !open && !gust && avail >= W + 66 ? W + 34 : null;
      return {
        W: house != null ? W + 66 : W, lamp: 10, folk: (two ? [36, 66] : [36]).map((x) => x - aside), board: first - 40, players: Array.from({ length: n }, (_, i) => first + i * 34), house,
        awning: wet ? { x: first - 62, small: n < 4 } : null,
      };
    }
    return null;
  }
  const L = scene === "children" ? { W: 224, lamp: 10, folk: [36 - aside, 66 - aside], board: 108, kids: [142, 172, 202], awning: wet ? { x: 68, small: true } : null }
    : scene === "home" ? { W: 180, lamp: 12, walk: [116, 154] }
      : INDOOR.has(scene) ? { W: 184, wall: 36, eaters: [90, 164], table: 127, peg: 82 }
        : { W: 180, house: 36, board: 94, stand: 138, lamp: 170 };
  return L.W <= avail ? L : null;
}
const SINK = 2, stageH = (P) => (P.awning ? 2 * AWNING_H + 4 : 66);

// ---- the set: one picture of the scene's props
function setHtml(S, P, L, st) {
  const STAGE_H = stageH(P);
  const at = (sp, f, cx, o) => frameHtml(sp, f, Math.round(cx - sp.w / 2), STAGE_H - sp.h - (o && o.up || 0), o);
  const snowy = (name, f, cx, o) => at(S[name], f, cx, o) + (P.snow ? at(S[`${name}Snow`], 0, cx) : "");
  let h = "";
  if (L.wall != null) {
    h += at(S.wall, 0, L.wall) + at(S.table, st.food, L.table, { cls: "os-table" });
    // in the evening a lamp stands on the table, and the light in the room is its
    if (P.lamp) h += steadyGlowHtml(60, L.table, STAGE_H - 30, { opacity: 0.85 }) + at(S.tablelamp, 0, L.table, { up: 20, cls: "os-tablelamp" });
  }
  if (L.house != null) h += snowy("house", st.win + st.day, L.house, { cls: "os-house" });
  if (L.lamp != null) h += (P.lamp ? steadyGlowHtml(44, L.lamp, STAGE_H - S.lamp.h + 10, { opacity: 0.85 }) : "") + snowy("lamp", P.lamp ? 1 : 0, L.lamp, { cls: "os-lamp" });
  if (L.cloth != null) h += `<div class="os-cloth">${snowy("covered", 0, L.cloth)}</div>`;
  if (L.awning) {
    const sp = S[L.awning.small ? "awningSmall" : "awning"];
    h += frameHtml(sp, 0, L.awning.x, STAGE_H - sp.h, { cls: "os-awning" });
  }
  if (P.fog) { // where the walkers come from, clear of the house
    const sp = L.house != null ? S.fogSmall : S.fog;
    h += frameHtml(sp, 0, L.W - sp.w, STAGE_H - sp.h, { cls: "os-fog", style: "opacity:.6" });
  }
  return h;
}
// The set stands on one card (kept while the scene does not change); where no card has the room, on the bottom
// edge of the screen. → { x, y, L, leg, root, redraw() } (root: the set's element; leg: null on the edge), or null.
function stage(run, S, P, st) {
  const STAGE_H = stageH(P);
  const mine = (L) => ({ ...L, ...(st.cloth ? { cloth: L.board } : {}) });
  const cards = DECOR.forPass(run.owner);
  const roomy = cards.length >= 2 ? cards.filter((c) => c.room >= STAGE_H - SINK) : [];
  const fits = (scene, avail) => layout(scene, avail, P.wet, P.windy || P.fog || innerWidth < 500, P.capLost);
  const L = roomy.length ? fits(P.scene, Math.max(...roomy.map((c) => c.width - 12))) : null;
  if (L) {
    const key = [P.scene, L.W, L.house != null, P.awning, P.fog, P.snow, P.lamp, st.cloth].join();
    if (!st.d || st.d.dead || st.key !== key) {
      if (st.d && !st.d.dead) DECOR.retire(st.d);
      const fit = (c) => c.width - 12 >= L.W;
      const c = roomy.find((k) => k.el === st.el && fit(k)) || pickCard(roomy, L.W + 12, { room: STAGE_H, spot: { w: L.W, up: STAGE_H - SINK } }) || byTop(roomy, fit)[0];
      st.el = c.el;
      st.key = key;
      st.L = mine(L);
      st.d = run.decorate({
        id: "osk-set", zone: "centre-top", at: 0.5, w: L.W, h: STAGE_H, inset: 6, sink: SINK,
        data: { el: c.el },
        pick: (all, d) => all.filter((k) => k.el === d.data.el),
        draw: (box) => { box.el.innerHTML = setHtml(S, P, st.L, st); },
        grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
      });
    }
    const card = DECOR.forPass(run.owner).find((k) => k.el === st.el), root = () => { const b = st.d.boxes.get(st.el); return b && b.el; };
    if (card && root()) {
      const leg = cardLeg(card, 1, 12);
      return { x: Math.round(st.d.boxes.get(st.el).x), y: leg.y, L: st.L, leg: { c: card, x0: card.l + 4, x1: card.r - 4, y: leg.y }, root, redraw: () => DECOR.redraw(st.d) };
    }
  }
  if (st.d && !st.d.dead) DECOR.retire(st.d);
  const edge = fits(P.scene, innerWidth - 8);
  if (!edge) return null;
  const ground = mine(edge), x = Math.max(4, Math.round((innerWidth - ground.W) / 2)), y = innerHeight - 2;
  const el = document.createElement("div");
  el.className = "os-edge";
  el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${ground.W}px;height:${STAGE_H}px;transform:translate(${x}px,${y - STAGE_H + SINK}px)`;
  const redraw = () => { el.innerHTML = setHtml(S, P, ground, st); };
  run.stage.appendChild(el);
  return { x, y, L: ground, leg: null, edge: el, root: () => el, redraw };
}

// ---- the cast
const LEAD = { name: "sheet-player" };
const NAMES = { sheet: LEAD.name, box: "box-player", sack: "sack-player", old: "cap-player" };
function dressed(X, spr, name, strip, o = {}) {
  const { C, run, S, look, at } = X;
  const a = C.actor(S[spr], name, {
    dress: (el) => LOOKS.dress(run, el, o.indoor ? LOOKS.of(X.ctx, { indoor: true }) : look, {
      umbrella: o.umbrella ? [o.umbrella[0], o.umbrella[1]] : null,
      strips: strip ? { snow: S[strip] } : null, mouth: o.mouth,
    }),
  });
  C.place(a, -999, at.y, 1);
  return a;
}
const player = (X, w) => dressed(X, w, NAMES[w], `${w}Snow`, { mouth: [6, 24] });
const neighbour = (X, c, name = "neighbour", o = {}) => dressed(X, o.indoor ? `${c}In` : c, name, o.indoor ? null : `${c}Snow`, { umbrella: o.indoor ? null : [4, -14], mouth: [6, 14], indoor: o.indoor });
// Walk in from a side to sx (card px): off the card's end (dropped in) or from off the screen; in fog, out of the
// fog, `far` px off. b: the board he carries in both hands, REACH px ahead (the way he walks).
async function arrive(X, a, sx, face, from, { b = null, far = 22 } = {}) {
  const { C, at } = X, x1 = at.x + sx;
  const end = at.leg ? (from < 0 ? at.leg.x0 + a.w / 2 : at.leg.x1 - a.w / 2) : from < 0 ? -a.w : innerWidth + a.w;
  const x0 = X.P.fog ? x1 + from * far : end;
  if (b) { a.carry = KF.laden; C.place(b, x0 - from * REACH, at.y - LIFT, 1); b.el.style.opacity = "0"; }
  if (X.P.fog) {
    C.place(a, x0, at.y, -from);
    C.pose(a, -1, -from);
    const ms = Math.max(900, (Math.abs(x1 - x0) / a.speed) * 1000), out = (c, x, y, o) => ({ ...C.at(c, x, y), opacity: o });
    const both = [C.move(a.el, [out(a, x0, at.y, 0), { ...C.at(a, x0 + (x1 - x0) * 0.7, at.y), opacity: 1, offset: 0.7 }, out(a, x1, at.y, 1)], ms)];
    if (b) both.push(C.move(b.el, [out(b, x0 - from * REACH, at.y - LIFT, 0), out(b, x1 - from * REACH, at.y - LIFT, 1)], ms));
    if (!(await Promise.all(both)).every(Boolean)) return false;
    a.x = x1;
    if (b) b.x = x1 - from * REACH;
  } else {
    if (at.leg) { if (!(await C.drop(a, at.leg, end, -from))) return false; } else C.place(a, end, at.y, -from);
    if (b) {
      const bx = x0 - from * REACH;
      if (!(await C.move(b.el, [{ ...C.at(b, bx, at.y - LIFT - 8), opacity: 0 }, { ...C.at(b, bx, at.y - LIFT), opacity: 1 }], 300))) return false;
    }
    if (!(await (b ? haul(X, a, b, x1) : C.walk(a, at.leg || { x0: end, x1, y: at.y }, x1)))) return false;
  }
  if (b) { a.carry = 0; if (!(await setDown(X, a, b))) return false; }
  C.pose(a, KF.stand, face);
  return true;
}
// A player walks to x1 with the board in both hands, REACH px ahead of him, off the ground and rocking with his steps.
function haul({ C, at }, a, b, x1) {
  const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / a.speed) * 1000, n = Math.max(1, Math.round(ms / 240));
  b.x = x1 + d * REACH;
  return Promise.all([
    C.walk(a, at.leg || { x0, x1, y: at.y }, x1),
    C.move(b.el, Array.from({ length: n + 1 }, (_, i) => ({ ...C.at(b, x0 + ((x1 - x0) * i) / n + d * REACH, at.y - LIFT - (i % 2) * 2), opacity: 1 })), ms),
  ]).then((ok) => ok.every(Boolean));
}
// The board set down on its legs where it is.
async function setDown({ C, at }, a, b) {
  C.pose(a, KF.brace);
  b.y = at.y;
  return (await C.move(b.el, [C.at(b, b.x, at.y - LIFT), C.at(b, b.x, at.y)], 180, "ease-in")) && C.wait(180);
}
// Off the way it came: to the end of the card and a short hop down, faded out.
async function goOff(X, a, to) {
  const { C, at } = X;
  if (!at.leg) return C.walk(a, { x0: a.x, x1: to > 0 ? innerWidth + a.w : -a.w, y: at.y }, to > 0 ? innerWidth + a.w : -a.w);
  if (!(await C.walk(a, at.leg, to > 0 ? at.leg.x1 - 8 : at.leg.x0 + 8))) return false;
  C.pose(a, KF.jump, to);
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + to * 20, a.y + 24), opacity: 0 }], 460, "ease-in");
}
// A small balloon over a figure: held a while, then gone; never over the keep-clear line.
function balloon(X, name, a, f, ms = 1100, dx = 0) {
  const { run, S, P } = X;
  if (!a || !a.el.isConnected || a.x < -500) return;
  // under the awning a grown-up's voice shows above the canvas, a child's below it
  const sp = S[name], tall = a.h > 44, roof = name === "say" && P.awning;
  const up = !roof ? a.h + sp.h - (tall ? 10 : 2) : tall ? S.awning.h + sp.h - 6 : S.awning.h - 16;
  const x = Math.round(a.x + dx - sp.w / 2), y = Math.round(Math.max(KEEP.y + 2, a.y - up));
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
  const { C, at, P, S, run, st } = X, L = at.L, n = L.players.length;
  const kinds = P.hold ? (n === 4 ? ["box", "sheet", "sack", "old"] : ["box", "sheet", "old"]) : n === 4 ? PLAYERS : ["sheet", "box", "sack"];
  const b = C.actor(S.board, "board", { dress: (el) => { if (P.snow) run.wear(el, S.boardSnow, null, null, "snow"); } });
  b.still = st.turn % 3;
  C.place(b, -999, at.y, 1);
  C.pose(b, b.still);
  const folk = L.folk.map((x, i) => neighbour(X, i ? "green" : "red"));
  const cast = kinds.map((w) => player(X, w));
  const first = cast[0], by = at.x + L.board + REACH; // where the first player stands with the board in both hands
  // the neighbours come to watch, the players come up the street one by one, the first carrying the board
  const coming = folk.map((a, i) => later(X, i * 500, () => arrive(X, a, L.folk[i], 1, -1)));
  cast.forEach((a, i) => coming.push(later(X, 300 + i * 650 + (i ? 600 : 0), () => arrive(X, a, i ? L.players[i] : L.board + REACH, -1, 1, i ? {} : { b }))));
  await together(coming);
  // in wind he keeps both hands on it, else he steps back from it
  if (!P.hold) await $(C.walk(first, at.leg || { x0: by, x1: at.x + L.players[0], y: at.y }, at.x + L.players[0]));
  C.pose(first, P.hold ? KF.brace : KF.stand, -1);
  const lively = P.hold ? cast.slice(1) : cast;
  const gust = () => { if (P.hold) { bob(run, b, [0, 2, -1, 1, 0], 500, "X"); bob(run, first, [0, 2, -1, 1, 0], 500, "X"); } };
  // the scene: each player in turn, in a strange voice; the neighbours guess who it is
  const beat = P.hurry ? 900 : 1300, moves = [KF.wide, KF.point, KF.bow, KF.sway];
  for (let i = 0; i < P.say; i++) {
    const who = lively[i % lively.length], other = lively[(i + 1) % lively.length];
    C.pose(who, moves[i % moves.length], -1);
    C.pose(other, moves[(i + 2) % moves.length], -1);
    balloon(X, "say", who, i % 3, beat);
    gust();
    const thinker = folk[i % folk.length];
    C.pose(thinker, NF.chin, 1);
    later(X, beat * 0.35, () => { balloon(X, "guess", thinker, i % 3, beat * 0.75); return true; });
    await $(C.wait(beat));
    C.pose(who, KF.stand, -1); C.pose(other, KF.stand, -1);
    folk.forEach((f, k) => C.pose(f, k === i % folk.length ? (i % 2 ? NF.clap : NF.point) : NF.stand, 1));
    await $(C.wait(P.hurry ? 300 : 500));
  }
  if (P.capLost) { gust(); await $(capChase(X, cast[n - 1])); }
  // everyone takes a bow together, the neighbours clap
  lively.forEach((a) => C.pose(a, KF.bow, -1));
  await $(C.hold(folk.map((a) => [a, [NF.clap, NF.stand]]), P.hurry ? 700 : 1100, 180));
  lively.forEach((a) => C.pose(a, KF.stand, -1));
  // the masks come off, one after another
  for (const [i, a] of cast.entries()) {
    C.swap(a, S[`${kinds[i]}Bare`]);
    a.el.querySelectorAll('[data-look="snow"]').forEach((s) => { s.src = S[`${kinds[i]}BareSnow`].url; });
    C.pose(a, P.hold && a === first ? KF.brace : KF.wide, -1);
    puff(run, a.x, a.y - a.h / 2, { n: 4, spread: 20, colour: "#f6ead0" });
    await $(C.wait(P.hurry ? 200 : 380));
  }
  await $(C.hold(folk.map((a) => [a, [NF.clap, NF.stretch]]), P.hurry ? 700 : 1400, 220));
  cast.forEach((a) => C.pose(a, P.hold && a === first ? KF.brace : KF.stand, -1));
  folk.forEach((a) => C.pose(a, NF.stand, 1));
  await $(C.wait(P.hurry ? 500 : 1100));
  // off down the street, the masks in their hands; the first player takes the board up again and comes last
  const off = cast.slice(1).map((a, i) => later(X, (n - 2 - i) * 350, () => goOff(X, a, 1)));
  off.push(later(X, (n - 2) * 350 + 100, () => carryOff(X, first, b)));
  folk.forEach((a, i) => off.push(later(X, 900 + i * 300, () => goOff(X, a, -1))));
  await together(off);
  return true;
}
// He swings the board round to the way he goes and walks off with it, as the others.
async function carryOff(X, a, b) {
  const { C, at } = X, x1 = at.leg ? at.leg.x1 - b.w / 2 - REACH - 2 : innerWidth + a.w;
  a.carry = KF.laden;
  C.pose(a, KF.brace, 1);
  if (!(await C.move(b.el, arcFrames({ x: b.x, y: at.y }, { x: a.x + REACH, y: at.y - LIFT }, 6, (x, y) => C.at(b, x, y)), 500))) return false;
  if (!(await haul(X, a, b, Math.max(a.x + 1, x1)))) return false;
  if (!at.leg) return true;
  C.pose(a, KF.brace, 1);
  const down = (c, y) => [{ ...C.at(c, c.x, y), opacity: 1 }, { ...C.at(c, c.x + 14, y + 20), opacity: 0 }];
  return (await Promise.all([C.move(a.el, down(a, at.y), 460, "ease-in"), C.move(b.el, down(b, at.y - LIFT), 460, "ease-in")])).every(Boolean);
}
// The wind takes the tall paper cap: it tumbles off down the street, slips away again as its wearer bends for it,
// and he catches it at last and puts it back on. The layout keeps GUST px free for it, right of him.
async function capChase(X, a) {
  const { C, S, P, at } = X, home = a.x, y = at.y, leg = at.leg || { x0: home, x1: home + GUST, y }, tumble = { from: 0, n: 4, ms: 480 };
  C.swap(a, S.oldNoCap);
  C.pose(a, KF.jump, 1);
  const cap = C.actor(S.cap, "paper-cap");
  C.place(cap, home, y - a.h + cap.h, 1);
  C.pose(cap, tumble);
  if (!(await C.lob(cap, home + 36, y, P.awning ? 0 : 12, { up: 300, down: 450 }))) return false;
  C.pose(cap, 1);
  if (!(await C.walk(a, leg, home + 16))) return false;
  C.pose(a, KF.bow, 1);
  if (!(await C.wait(250))) return false;
  if (!(await C.jump(cap, home + GUST - 12, y, 20, tumble, 600))) return false;
  C.pose(cap, 3);
  if (!(await C.walk(a, leg, home + GUST - 30, a.speed * 1.4))) return false;
  C.pose(a, KF.bow, 1);
  if (!(await C.wait(400))) return false;
  cap.el.remove();
  C.swap(a, S.old);
  C.pose(a, KF.stand, 1);
  if (!(await C.wait(250))) return false;
  if (!(await C.walk(a, leg, home))) return false;
  C.pose(a, KF.stand, -1);
  return true;
}
// Dusk: the children play first, two grown-ups watching.
async function children(X) {
  const { C, at, P, S, run } = X, L = at.L;
  const b = C.actor(S.kidboard, "board", { dress: (el) => { if (P.snow) run.wear(el, S.kidboardSnow, null, null, "snow"); } });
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
    kids.forEach((k, n) => { if (k !== who) later(X, 250 * n, () => C.jump(k, k.x, k.y, 10, KF.jump, 420).then((ok) => { if (ok) C.pose(k, KF.stand, -1); return ok; })); });
    const n = folk[i % folk.length];
    C.pose(n, i % 2 ? NF.chin : NF.point, 1);
    if (i % 2) balloon(X, "guess", n, i % 3, beat * 0.8);
    await $(C.wait(beat));
    C.pose(who, KF.stand, -1);
  }
  kids.forEach((k) => C.pose(k, KF.bow, -1));
  await $(C.hold(folk.map((a) => [a, [NF.clap, NF.stand]]), P.hurry ? 800 : 1500, 180));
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
// Morning: the painted board comes home under a cloth, is stood by the house and stays there.
async function carrying(X) {
  const { C, at, S, P, run } = X, L = at.L;
  X.st.win = 1; at.redraw();
  if (L.cloth != null) { // the last round's board, before the next one comes
    const old = at.root() && at.root().querySelector(".os-cloth");
    if (old) await $(C.move(old, [{ opacity: 1 }, { opacity: 0 }], 700));
    L.cloth = null; at.redraw();
  }
  const a = dressed(X, "laden", "carrier", "ladenSnow", { mouth: [-12, 24] }); // both hands full: no umbrella until the board stands
  a.speed = P.hurry ? 70 : 42;
  await $(arrive(X, a, L.board + 12, -1, 1, { far: 60 }));
  // set down where it stands, and the carrier straightens up beside it
  const n = neighbour(X, "green", "carrier");
  C.place(n, at.x + L.board + 30, at.y, -1);
  C.pose(n, NF.stoop, -1);
  a.el.remove();
  L.cloth = L.board; at.redraw();
  puff(run, at.x + L.board, at.y, { n: 3, spread: 30, colour: "#d9c49a" });
  await $(C.wait(700));
  await $(C.walk(n, at.leg || { x0: n.x, x1: at.x + L.stand, y: at.y }, at.x + L.stand));
  C.pose(n, NF.stand, -1);
  await $(windowFrames(X, [2, 1, 3, 4, 3, 4], 700));
  C.pose(n, NF.point, -1);
  await $(C.wait(1500));
  C.pose(n, NF.stand, -1);
  await $(goOff(X, n, 1));
  await $(C.wait(1200));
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
  C.pose(a, NF.chin, -1);
  balloon(X, "guess", a, 1, 1600);
  await $(C.wait(1800));
  C.pose(a, NF.stand, -1);
  await $(windowFrames(X, [2, 1, 5], 700));
  C.pose(a, NF.point, -1);
  await $(C.wait(600));
  await $(windowFrames(X, [1], 300));
  C.pose(a, NF.stand, -1);
  await $(C.wait(700));
  await $(goOff(X, a, 1));
  return true;
}
// The small hours of the 13th: the last players walk home, their masks in their hands.
async function home(X) {
  const { C, at, S, P } = X, L = at.L;
  // the mask in one hand, in rain an umbrella in the other
  const [a, b] = ["sack", "box"].map((w) => dressed(X, `${w}Bare`, NAMES[w], `${w}BareSnow`, { umbrella: [-10, -2], mouth: [6, 24] }));
  await together([arrive(X, a, L.walk[0], -1, 1), later(X, 800, () => arrive(X, b, L.walk[1], -1, 1))]);
  if (!P.wet) C.pose(a, KF.wide, -1);
  await $(C.wait(700));
  C.pose(a, KF.stand, 1);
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
  C.pose(a, NF.chin, -1);
  await $(C.wait(1800));
  C.pose(a, NF.stretch, -1); // a great stretch
  await $(C.wait(900));
  C.pose(a, NF.point, -1);
  await $(C.wait(1400));
  C.pose(a, NF.stand, -1);
  await $(C.wait(1200));
  await $(goOff(X, a, 1));
  return true;
}
// The day after: two neighbours finish what is left on the table.
async function eating(X) {
  const { C, at, st, P } = X, L = at.L, late = P.scene === "lastbites";
  st.food = late ? 1 : 0; at.redraw();
  const a = neighbour(X, "red", "eater", { indoor: true }), b = neighbour(X, "green", "eater", { indoor: true });
  await together([arrive(X, a, L.eaters[0], 1, -1), later(X, 400, () => arrive(X, b, L.eaters[1], -1, 1))]);
  for (let i = 0; i < 6; i++) {
    const who = i % 2 ? b : a;
    C.pose(who, NF.eat);
    if (!(await C.wait(650))) throw STOP;
    C.pose(who, NF.stand);
    if (i === (late ? 2 : 3)) { st.food = late ? 2 : 1; at.redraw(); }
    await $(C.wait(450));
  }
  C.pose(late ? a : b, NF.content);
  await $(C.wait(900));
  C.pose(a, NF.stand); C.pose(b, NF.stand);
  await together([goOff(X, a, -1), later(X, 200, () => goOff(X, b, 1))]);
  return true;
}
const SCENES = { lamp: sewing, sewing, carrying, peeking, children, playing, home, peg, naklazen: eating, lastbites: eating };

async function sunderklaas(run, ctx) {
  const P = plan(ctx), S = sprites();
  if (!(await run.settle(1500))) return;
  const st = run.osk || (run.osk = { win: 1, day: 0, food: 0, turn: 0 });
  st.turn++;
  st.cloth = P.scene === "lamp" || P.scene === "sewing" || P.scene === "peeking";
  // by day no lamp is lit behind the curtain (early and late somebody sews by lamplight)
  st.day = (P.scene === "carrying" || P.scene === "peeking") && !P.lamp ? HOUSE_DAY : 0;
  st.win = P.scene === "sewing" ? 3 : P.scene === "playing" ? 7 : 1;
  st.food = P.scene === "lastbites" ? 1 : 0;
  const at = stage(run, S, P, st), clear = () => { if (at && at.edge) at.edge.remove(); };
  if (!at) return run.sleep(1500);
  at.redraw();
  const look = LOOKS.of(ctx);
  return castPass(run, { legs: at.leg ? [at.leg] : null, speed: 60 * (P.hurry ? LOOKS.HURRY : 1), cycle: 480, stand: KF.stand, halt: clear }, async (C) => {
    try { await SCENES[P.scene]({ C, run, ctx, P, S, at, st, look }); } finally { clear(); }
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
  internals: { ART, OS_PAL, MASKS, KIDS, PLAYERS, KF, NF, HOUSE_DAY, GUST, REACH, DAY_SCENES, AFTER_SCENES, NAMES, LADEN_BOARD, sceneOf, plan, layout, stageH, sprites },
});
} // end of the show's own code
}
