// Skyfolk 0.3.4, show file "bogojavljenje-rs": built from src/seasons/bogojavljenje-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "bogojavljenje-rs";
export const helpers = [];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, blankCost, boxesOf, breath, byTop, defineSeason, dots, fadeIn, fadeOut, fr, frameEl, grid, hl, lampsLit, lazyArt, line, out, ownCard, padTo, pen, px, setFrame, shadesAt, shadesOn, sharedArt, smallHours, snowTop, spotNeed, stamp, steadyGlowHtml, windOf } = K;
{ // the show's own code
// bogojavljenje-rs: Bogojavljenje, the winter swim to the cross, 18–19 Jan (18, Krstovdan: two winds wrestle over a bare hill and a person carries water home; 19: a child at a window at night, the cold river bank at dawn, swimmers racing to a small plain cross in the morning, bottles of water carried home, then an empty, trodden bank)
//
// One show, one picture at a time: a scene on the top of one card, drawn by
// compose(t, W, P), a pure function of the time in the scene, so a redraw
// after a scroll shows the same moment. The scene is as wide as an empty spot
// above a card allows (SCENES, placeOf): in a wide one three swim and two
// hold blankets, in a narrow one two swim and one holds them. The
// cross is small and plain and stands on the water; the first swimmer to
// reach it lifts it with both hands, holds it still, then carries it before
// his chest to the bank. No priest, blessing, procession, officials or flags.
//
// Weather: snow or a freezing feel: the cross is ice and the bank white
// (ice bits on the river); else the cross is wood and the bank earth. Rain
// and storm: umbrellas for the clothed, in the hand that holds no bottle.
// Snow on heads and roof, shades in the heat, a lamp by the river from dusk and in fog,
// steaming breath in freezing, cold and cool weather, one careful wobble on
// ice. The midnight sky shows its stars only when it is clear. The eve: in
// windy weather or a storm one wind wins and the trees stay bent; otherwise
// both let go and the trees stand still. A show is told no wind direction:
// that the wind from the left wins is the show's own choice.

// ---- art
const BG_PAL = {
  ...PAL,
  C: "#b9874f", D: "#7d5530", // the cross (wood; recoloured to ice)
  I: "#eefaff", J: "#8fc6ea", // ice
  M: "#b5403a", Q: "#e8c872", // a blanket and its check
  H: "#a33b52", R: "#c2453d", U: "#2c3f66", // headscarf, women's suit, trunks
  q: "#5b97c4", p: "#3d709e", z: "#a9d3ec", // river
  t: "#b79a5c", h: "#8a6a45", j: "#5f4830", // dry grass, earth, dark earth
  x: "#cfe0f0", // snow shade, breath
  W: "#e8dcc4", V: "#c9b99a", T: "#9a3d2f", S: "#6d2a22", // house
  F: "#ffd878", // lamp light
  f: "#dcefff", i: "#7fb2e0", // the wind from the left
  Y: "#ffe6b8", O: "#d99a4e", // the wind from the right
};
const NIGHT_WATER = { ...BG_PAL, q: "#2f567e", p: "#22415f", z: "#8fb0d0" };
const DUSK_WATER = { ...BG_PAL, q: "#6b7fa8", p: "#4a5e85", z: "#f0c6a0" };

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, u) => a + (b - a) * u;
const col = (rows, ch, to) => rows.map((r) => r.split(ch).join(to));
const icy = (rows) => col(col(rows, "C", "I"), "D", "J");

// The small plain cross, 8 × 9: an upright and one crossbar, nothing on it.
const CROSS = ["...CC...", "...CD...", "CCCCCCCC", "CDDDDDDD", "...CD...", "...CD...", "...CD...", "...CD...", "...CD..."];

// Swimmers on their feet, 12 × 18, facing right: 0 stand, 1 and 2 wading.
const MAN_TOP = [
  "...aaaa.....", "..aaaaaa....", "..aassss....", "..asssks....", "...sssss....", "...ssss.....", "....ss......",
  "..ssssss....", ".ssssssss...", ".s.ssss.s...", ".s.ssss.s...", ".s.ssss..s..", "...UUUUU....", "...UUUUU....",
];
const WOMAN_TOP = [
  "...aaaa.....", "aaaaaaaa....", "aaaasssss...", ".aaasssks...", "..aasssss...", "...assss....", "....ss......",
  "..sRssRs....", ".ssRRRRss...", ".s.RRRR.s...", ".s.RRRR.s...", ".s.RRRR..s..", "...RRRRR....", "...ss.ss....",
];
const BARE_LEGS = [
  ["...ss.ss....", "...ss.ss....", "...ss.ss....", "...sss.sss.."],
  ["...ss.ss....", "..ss...ss...", ".ss.....ss..", ".sss....sss."],
  [".....ss.....", "....ssss....", "....ss.ss...", "....sss.sss."],
];
const swimLand = (top) => BARE_LEGS.map((l) => [...top, ...l]);
const MAN = swimLand(MAN_TOP), WOMAN = swimLand(col(WOMAN_TOP, "a", "l")); // (lighter hair)
// Swimming, 16 × 9: head and shoulders over the water (the river covers the
// rest). Frames: 0 the arm reaching ahead, 1 the arm coming over behind,
// 2 both hands reaching for the cross, 3 and 4 treading water.
const SWIM_ROWS = [
  [
    "......aaaa......", ".....aaaaaa.....", ".....aassss.....", ".....asssks.....", "......sssss.....", "...ssssss.......",
    "..ssssssssssss..", "..ssssss....ss..", "..UUUUUU........",
  ],
  [
    "......aaaa......", ".....aaaaaa.....", "..ss.aassss.....", ".ss..asssks.....", ".s....sssss.....", ".sssssssss......",
    "..sssssssss.....", "..ssssss........", "..UUUUUU........",
  ],
  [
    "......aaaa......", ".....aaaaaa.....", ".....aassss.....", ".....asssks.....", "......sssss...ss", "...sssssssssssss",
    "..ssssssssssss..", "..ssssss........", "..UUUUUU........",
  ],
  [
    "......aaaa......", ".....aaaaaa.....", ".....aassss.....", ".....asssks.....", "......ssss......", "......ssss......",
    "...ssssssssss...", ".ssssssssssssss.", "ss..ssssssss..ss",
  ],
  [
    "......aaaa......", ".....aaaaaa.....", ".....aassss.....", ".....asssks.....", "......ssss......", "......ssss......",
    "...ssssssssss...", "..ssssssssssss..", ".ss.ssssssss.ss.",
  ],
];
const REACHING = 2, TREAD = 3;
// a woman: her hair gathered in a bun, and a one-piece suit
const BUN = [[3, 1, "l"], [4, 1, "l"], [2, 2, "l"], [3, 2, "l"], [4, 2, "l"], [5, 2, "l"], [3, 3, "l"], [4, 3, "l"]];
const womanSwim = (f) => dots(col(col(dots(f, BUN), "a", "l"), "U", "R"), [[6, 7, "R"], [9, 7, "R"]]);
const SWIM_MAN = SWIM_ROWS, SWIM_WOMAN = SWIM_ROWS.map(womanSwim);
// The one who got there first, 16 × 26, facing us, up to the chest in the
// river, the cross in both hands: before his chest, then up to over his head.
// CROSS_AT: its top row in each frame; its crossbar is never at his eyes or mouth.
const CROSS_AT = [15, 8, 6, 4, 2, 0], LIFTS = CROSS_AT.length;
function holder(cy, i) {
  const g = grid(16, 26), [, Hl] = pen(g), u = i / (LIFTS - 1), hand = cy + (i ? (u > 0.9 ? 7 : 6) : 5);
  [["aaaa", 6], ["aaaaaa", 5], ["assssa", 5], ["skssks", 5], ["ssssss", 5], ["srrs", 6]].forEach(([r, x], i) => [...r].forEach((ch, k) => px(g, x + k, 9 + i, ch)));
  Hl(7, 8, 15, "s"); Hl(4, 11, 16, "s"); Hl(3, 12, 17, "s");
  for (let y = 18; y < 23; y++) Hl(4, 11, y, "s");
  for (let y = 23; y < 26; y++) Hl(4, 11, y, "U");
  const el = Math.round(mix(20, 11, u));
  for (const [sx, ex, hx] of [[3, 2, 6], [12, 13, 9]]) for (const d of [0, sx < 8 ? 1 : -1]) {
    line(g, sx + d, 17, ex + d, el, "s");
    line(g, ex + d, el, hx, hand + (d ? 1 : 0), "s");
  }
  let f = stamp(out(g), CROSS, 4, cy);
  return dots(f, [[6, hand, "s"], [9, hand, "s"]]);
}
const HOLD = CROSS_AT.map(holder);
// Wading back, 18 × 18, facing right: the cross upright before his chest,
// under his chin, a hand on each side of it, his legs walking.
const CARRY_CROSS = MAN.map((f) => {
  const bare = f.map((r, y) => (y > 8 && y < 12 ? r.slice(0, 7) + "....." : r));
  const arms = dots(padTo(bare, 18), [[9, 8, "s"], [10, 9, "s"], [10, 10, "s"]]);
  return dots(stamp(arms, CROSS, 4, 5), [[6, 10, "s"], [6, 11, "s"], [9, 10, "s"], [9, 11, "s"]]);
});
// Out of the water, a blanket round the shoulders, the cross still in both hands, 14 × 18.
const HOLD_WRAP = [
  "....aaaaaa....", "...aaaaaaaa...", "...assssssa...", "....skssks....", "..MMMssssMMM..", ".MMMMMCCMMMMM.", ".MMMMMCDMMMMM.",
  ".MMCCCCCCCCMM.", ".MQCDDDDDDDQM.", "MMMMssCDssMMMM", "MMMMMsCDsMMMMM", "MQMMMMCDMMMMQM", "MMMMQMMMMQMMMM", "MQMMMMMQMMMMQM",
  ".MMMMMMMMMMMM.", "....ss..ss....", "....ss..ss....", "...sss..sss...",
];
const WRAP = [
  "...aaaa.....", "..aaaaaa....", "..aassss....", "..asssks....", "...sssss....", "..MMsssMM...", ".MMMMMMMMM..",
  "MMQMMMQMMM..", "MMMMMMMMMMM.", "MQMMMQMMMQM.", "MMMMMMMMMMM.", "MMQMMMQMMMM.", "MMMMMMMMMMM.", ".MMMMMMMMM..",
  "...ss.ss....", "...ss.ss....", "...ss.ss....", "...sss.sss..",
];
const WRAP_WOMAN = fr(WRAP, { 1: "aaaaaaaa....", 2: "aaaassss....", 3: ".aaasssks..." });
// A blanket on its way: folded on the helper's arms, 8 × 4, and held open, 12 × 10.
const FOLDED = ["MMMMMMM.", "MMMMMMQM", "MMMMMMQM", ".ss..ss."];
const OPENED = [
  "ss........ss", "MMMMMMMMMMMM", "MQMMMQMMMQMM", "MMMMMMMMMMMM", "MMMQMMMQMMMM", "MMMMMMMMMMMM", "MQMMMQMMMQMM", "MMMMMMMMMMMM", ".MMMMMMMMMM.", "..MM.MMM.M..",
];
// The three blankets, one a swimmer: folded, open and worn in the same colours.
const BLANKET = [["M", "Q"], ["e", "y"], ["u", "g"]];
const inBlanket = (rows, i) => rows.map((r) => [...r].map((ch) => ({ M: BLANKET[i][0], Q: BLANKET[i][1] })[ch] || ch).join(""));

// Clothed people, 13 × 18, facing right. Frames: 0–3 walk, 4 stand.
const COAT_MAN = [
  "...kkkkk.....", "..kkkkkkk....", "..kkkkkkkk...", "..aassss.....", "..aasssks....", "...sssssss...", "...ssaaaa....", "....ssss.....",
  "..BBrrrBB....", ".BBBBrBBBB...", ".BBBBBBBBBB..", ".BBBBBBBBs...", "..BBBBBBB....", "..BBBBBBB....",
];
const COAT_WOMAN = [
  "...HHHHH.....", "..HHHHHHH....", ".HHHHHssHH...", ".HHHssssss...", ".HHHssskss...", ".HHHssssss...", "..HHHssrs....", "...HHsss.....",
  "..BBBHHBB....", ".BBBBBBBBB...", ".BBBBBBBBBB..", ".BBBBBBBBs...", "..BBBBBBB....", ".BBBBBBBBB...",
];
const TROUSERS = [
  ["...aa.aa.....", "..aa...aa....", "..aa....aa...", ".kkk....kkk.."], [".....aa......", ".....aa......", ".....aa......", ".....kkk....."],
  ["....aaaa.....", "...aa..aa....", "...aa..aa....", "..kkk..kkk..."], [".....aa......", ".....aa......", ".....aa......", ".....kkk....."],
  ["...aa.aa.....", "...aa.aa.....", "...aa.aa.....", "...kkk.kkk..."],
];
const SKIRT = [
  [".BBBBBBBBB...", "BBBBBBBBBBB..", "..aa....aa...", ".kkk....kkk.."], [".BBBBBBBBB...", ".BBBBBBBBB...", ".....aa......", ".....kkk....."],
  [".BBBBBBBBB...", "BBBBBBBBBBB..", "...aa..aa....", "..kkk..kkk..."], [".BBBBBBBBB...", ".BBBBBBBBB...", ".....aa......", ".....kkk....."],
  [".BBBBBBBBB...", ".BBBBBBBBB...", "...aa.aa.....", "...kkk.kkk..."],
];
const person = (top, legs) => legs.map((l) => [...top, ...l]);
// A clear bottle of water held before the chest, the hand round its middle.
const BOTTLE = [".w.", "ggg", "gng", "gvg", "vvv"];
const withBottle = (frames) => frames.map((f) => dots(stamp(f, BOTTLE, 10, 7), [[9, 11, "s"], [10, 11, "s"], [11, 11, "s"], [9, 10, "s"], [8, 11, "B"]]));
const dress = (frames, coat) => frames.map((f) => col(f, "B", coat));
// The hand behind raised to an umbrella's shaft (column 1), the front one free for the bottle.
const handUp = (frames, coat) => frames.map((f) => dots(f, [[1, 6, "s"], [1, 7, "s"], [1, 8, coat], [2, 8, coat], [1, 9, coat]]));
const MAN_COAT = person(COAT_MAN, TROUSERS), WOMAN_COAT = person(COAT_WOMAN, SKIRT);
const PEOPLE = {
  carryMan: [withBottle(MAN_COAT), "u"], carryWoman: [withBottle(WOMAN_COAT), "e"],
  helpMan: [MAN_COAT, "b"], helpWoman: [WOMAN_COAT, "u"], waitMan: [MAN_COAT, "a"],
};
// A child carrying a small bottle, 9 × 13: 0–3 walking, 4 standing.
const CHILD_TOP = ["..rrrr...", ".rrrrrr..", ".aasss...", ".aasks...", "..ssss...", ".eeeeee.w", ".eeeeeesg", ".eeeee.gv", ".eeeee.vv", "..eeee..."];
const KID_LEGS = [["..a..a...", "..a...a..", ".kk...kk."], ["...aa....", "...aa....", "...kk...."], ["..a.a....", "..a.a....", "..kk.kk.."]];
const CHILD = [0, 1, 0, 1, 2].map((i) => [...CHILD_TOP, ...KID_LEGS[i]]);
const CHILD_UP = CHILD.map((f) => dots(f, [[0, 4, "s"], [0, 5, "e"], [0, 6, "e"]]));
// A child at a window, the head tilted back and the eye up to the sky, 11 × 10.
const LOOKER = [
  "....ssss...", "...sskss.s.", "..assssss..", ".aaassss...", ".aaaasss...", "..aaass....", "..rrssr....", ".rrrrrrr...", ".rrrrrrrrs.", "rrrrrrrrrss",
];

// The same child looking straight out for somebody, 11 × 10.
const LOOKER_OUT = [
  "..aaaa.....", ".aaaaaa....", ".aassss....", ".aassks....", "..sssss....", "...sss.....", "..rrrrr....", ".rrrrrrr...", ".rrrrrrrrs.", "rrrrrrrrrss",
];

// The river bank: tiles 34 × 6 of flat ground (a tuft row above it), its
// near end, and the shore, 18 × 7, that goes down under the water.
function groundRow(P, H, x0, x1, y, r, snow) {
  H(x0, x1, y, r === 0 ? (snow ? "n" : "t") : snow && r < 3 ? (r === 1 ? "n" : "x") : r < 4 ? "h" : "j");
}
const TREADS = [[1, 0], [6, 1], [11, 0], [16, 1], [21, 0], [26, 1], [30, 0]];
function bankRows(snow, trodden) {
  const g = grid(34, 7), [P, H] = pen(g);
  for (let r = 0; r < 6; r++) groundRow(P, H, 0, 33, r + 1, r, snow);
  for (const [x, y] of [[3, 5], [14, 4], [27, 5], [20, 6], [9, 6]]) { P(x, y, "j"); P(x + 1, y, "t"); }
  if (!snow && !trodden) for (const x of [2, 8, 19, 31]) { P(x, 0, "t"); P(x + 1, 0, "h"); }
  if (trodden) for (const [x, y] of TREADS) { H(x, x + 1, y + 1, snow ? "J" : "j"); P(x + 2, y + 1, snow ? "x" : "h"); }
  return out(g);
}
const shoreAt = (r) => Math.round(r * 2.4); // the shore's foot, r rows down from the top of the bank
function shoreRows(snow) {
  const g = grid(18, 7), [P, H] = pen(g);
  for (let r = 0; r < 6; r++) { groundRow(P, H, 0, Math.min(17, shoreAt(r) + 2), r + 1, r, snow); if (r) P(shoreAt(r) + 2, r + 1, snow ? "x" : "t"); }
  return out(g);
}
// A river tile, 24 × 6, two frames of its ripples; frost: bits of ice. cut:
// where the water begins on each row (the shore) or ends (its far end).
function waterRows(shift, ice, cut) {
  const g = grid(24, 6), [P, H] = pen(g);
  for (let y = 1; y < 6; y++) H(0, 23, y, y < 3 ? "q" : "p");
  const at = (x) => (x + shift * 3) % 24;
  for (const [x, y, n] of [[1, 0, 4], [13, 0, 3], [6, 1, 4], [18, 2, 3], [2, 3, 3], [12, 4, 4], [20, 5, 3]]) for (let i = 0; i < n; i++) P(at(x + i), y, y ? (y < 3 ? "z" : "q") : "z");
  if (ice) for (const [x, y, n] of [[8, 1, 4], [19, 3, 3]]) for (let i = 0; i < n; i++) { P(at(x + i), y, "I"); if (i && i < n - 1) P(at(x + i), y + 1, "J"); }
  const rows = out(g);
  return cut ? rows.map((r, y) => [...r].map((ch, x) => (cut(x, y) ? ch : ".")).join("")) : rows;
}
const WATER_CUT = { "": null, Shore: (x, y) => x >= (y ? shoreAt(y - 1) : 1), End: (x, y) => x < [9, 15, 18, 20, 18, 14][y] };
// A bare hill, 88 × 8.
function hillRows(snow) {
  const g = grid(88, 8), [P] = pen(g);
  for (let x = 0; x < 88; x++) {
    const top = 7 - Math.round(7 * Math.pow(Math.sin((Math.PI * (x + 0.5)) / 88), 0.6));
    for (let y = top; y < 8; y++) P(x, y, y - top < 2 ? (snow ? "n" : "t") : y - top < 3 ? (snow ? "x" : "h") : "h");
    if (x % 9 === 4 && top < 4) { P(x, top + 4, "j"); P(x + 1, top + 4, "j"); }
  }
  return out(g);
}
// A bare tree, 30 × 18, in the wind: k 0 upright … 3 bent far to the right.
// Trunk and branches lean more the higher they are, their ends most.
const TREE_LINES = [
  [15, 11, 9, 4], [15, 9, 20, 3], [15, 7, 13, 0], [15, 7, 17, 0], [15, 12, 21, 8], [15, 13, 8, 9], [10, 6, 6, 5], [19, 5, 23, 4], [10, 10, 6, 7], [20, 9, 23, 9], [12, 7, 11, 1],
];
function treeRows(k) {
  const g = grid(30, 18), lean = (x, y) => Math.round(Math.min(29, Math.max(0, x + 3.2 * k * Math.pow((17 - y) / 17, 1.5) + (Math.abs(x - 15) / 8) * k * 0.5)));
  const drop = (x, y) => Math.max(0, Math.round(y + (k * k * 0.22 * (17 - y)) / 17));
  const seg = (x0, y0, x1, y1, w) => {
    let p = [lean(x0, y0), drop(x0, y0)];
    for (let i = 1; i <= 6; i++) {
      const x = mix(x0, x1, i / 6), y = mix(y0, y1, i / 6), q = [lean(x, y), drop(x, y)];
      for (let j = 0; j < w; j++) line(g, p[0] + j, p[1], q[0] + j, q[1], w > 1 && !j ? "l" : "b");
      p = q;
    }
  };
  for (const [a, b, c, d] of TREE_LINES) seg(a, b, c, d, 1);
  seg(14, 17, 14, 6, 2);
  hl(g, 12, 17, 17, "a");
  return out(g);
}
const TREE = [0, 1, 2, 3].map(treeRows);
// A wind, 20 × 12, blowing to the right: a curled gust with a brow, an eye
// and a round cheek, and the breath it blows. Frames: 0 pushing, 1 pushing
// harder. The one from the left trails long streamers, the one from the
// right (drawn mirrored) is all round curls.
const WIND_LEFT = [
  [
    ".......ffffff.......", ".....ffffffffff.....", "fffffffffffkkfff....", "...fffffffffffff....", ".iifffffffffkffff...", "fffffffffffffffff...",
    "..iiffffffffffffkf.f", "....ffffffffffffkff.", "fffffifffffffffff..f", "..iiiffffffffff.....", ".....iiffffff.......", ".......iiii.........",
  ],
  [
    ".......ffffff.......", "....ffffffffffff....", ".fffffffffkkffff....", "fffffffffffffffff...", "..iifffffffkffffff..", ".ffffffffffffffffff.",
    "fffiiffffffffffffkf.", "...ffffffffffffffkff", "..ffffifffffffffff..", "fffiiiffffffffff....", ".....iifffffff......", ".......iiii.........",
  ],
];
const WIND_RIGHT = [
  [
    "...YYYY..YYYYY......", "..YYOOYYYYYYYYYY....", ".YYO..YYYYYkkYYY....", ".YYOYYYYYYYYYYYYY...", "..YYYYYYYYYYkYYYY...", ".YYYYYYYYYYYYYYYY...",
    "YYOOOYYYYYYYYYYYkY.Y", "YYO.OYYYYYYYYYYYkYY.", "YYYYYYYYYYYYYYYYY..Y", ".YYYYOOYYYYYYYY.....", "...OOO.YYYYYYY......", "........OOOO........",
  ],
  [
    "....YYYY.YYYYYY.....", "...YYOOYYYYYYYYYY...", "..YYO.YYYYkkYYYY....", "..YYYOYYYYYYYYYYY...", ".YYYYYYYYYYkYYYYYY..", "YYYYYYYYYYYYYYYYYYY.",
    "YYOOYYYYYYYYYYYYYkY.", "YYO.OYYYYYYYYYYYYkYY", "YYYYYYYYYYYYYYYYYY..", ".YYYYOOYYYYYYYYY....", "...OOO.YYYYYYYY.....", "........OOOO........",
  ],
];
// The air it drives before it, 16 × 3.
const GUST = ["....WWWWWWWWWW..", "WWWWW.......WW.W", "..WWWWWWWW......"];
const LEAF = [".ll", "lt."];
// A small house, 34 × 28: a pitched roof, a window and a door, shut or open.
function houseRows(snow, lit, open) {
  const g = grid(34, 28), [P, H, V] = pen(g);
  for (let y = 0; y < 8; y++) {
    const l = Math.max(0, 14 - y * 2), r = 33 - l;
    H(l, r, y, y % 3 === 2 ? "S" : "T");
    if (snow) { H(l, l + 2, y, "n"); H(r - 2, r, y, "n"); if (y < 3) H(l, r, y, "n"); }
  }
  for (let y = 8; y < 28; y++) H(1, 32, y, y === 8 ? "V" : y > 25 ? "a" : "W");
  // the window: a wooden frame round a lit (or dark) opening
  for (let y = 11; y < 24; y++) H(3, 16, y, "a");
  for (let y = 12; y < 23; y++) H(4, 15, y, lit ? "F" : "U");
  H(2, 17, 23, "b"); H(2, 17, 24, "a");
  // the door: 13 wide, a person goes through it
  for (let y = 9; y < 28; y++) H(18, 32, y, "a");
  for (let y = 10; y < 28; y++) H(19, 31, y, open ? (lit ? "F" : "k") : "b");
  if (open) V(19, 10, 27, "b"), V(20, 10, 27, "b"); else { V(23, 11, 27, "a"); V(27, 11, 27, "a"); P(29, 19, "y"); P(29, 20, "y"); }
  return out(g);
}
const STAR = [".y.", "yny", ".y."];
const BREATH = [
  ["......", ".nn...", ".nnx..", "......"], [".nn...", "nnnnx.", ".nnnnx", "..xx.."], ["......", ".x.nx.", "..xx..", "......"],
];
const WAKE = [["..n....n.n..", "nn.nnn.n..nn"], [".n..n....n..", "n.nn..nnn.n."]];
const SPLASH = [["..n....n..", "n..z..z..n", ".z.n..n.z.", "..nnzznn..", ".nnnnnnnn."]];
// A lamp on a post, 5 × 15.
const LAMP = ["..k..", ".kkk.", "kFFFk", "kFyFk", "kFFFk", ".kkk.", ...Array(9).fill("..a..")];

const art = (frames, o = {}) => ({ frames, pal: BG_PAL, ...o });
const dark = (f) => col(col(f, "a", "k"), "U", "d"); // the second man: darker hair, red trunks
const LIGHTS = { "": BG_PAL, Dusk: DUSK_WATER, Night: NIGHT_WATER };
const each = (o, fn) => Object.fromEntries(Object.entries(o).flatMap(fn));
const overlays = (k, f) => [[`${k}Snow`, art(snowTop(f, { rel: true }), { ring: false })], [`${k}Shades`, art(shadesOn(f, shadesAt([], true)), { ring: false })]];
const ART = {
  crossWood: art([CROSS]), crossIce: art([icy(CROSS)]),
  man: art(MAN), woman: art(WOMAN), man2: art(MAN.map(dark)),
  swimMan: art(SWIM_MAN), swimWoman: art(SWIM_WOMAN), swimMan2: art(SWIM_MAN.map(dark)),
  holdWood: art(HOLD), holdIce: art(HOLD.map(icy)), wadeWood: art(CARRY_CROSS), wadeIce: art(CARRY_CROSS.map(icy)),
  wrap0Wood: art([inBlanket(HOLD_WRAP, 0)]), wrap0Ice: art([inBlanket(icy(HOLD_WRAP), 0)]),
  wrap1: art([inBlanket(col(WRAP_WOMAN, "a", "l"), 1)]), wrap2: art([inBlanket(col(WRAP, "a", "k"), 2)]),
  ...each(BLANKET, ([i]) => [[`fold${i}`, art([inBlanket(FOLDED, i)])], [`open${i}`, art([inBlanket(OPENED, i)])]]),
  ...each(PEOPLE, ([k, [f, coat]]) => [[k, art(dress(f, coat))], [`${k}Up`, art(dress(handUp(f, coat), coat))], ...overlays(k, f)]),
  child: art(CHILD), childUp: art(CHILD_UP), ...Object.fromEntries(overlays("child", CHILD)),
  looker: art([LOOKER]), lookerOut: art([LOOKER_OUT]),
  ...each({ Earth: false, Snow: true }, ([k, snow]) => [
    [`bank${k}`, art([bankRows(snow, false)], { ring: false })], [`bank${k}Trod`, art([bankRows(snow, true)], { ring: false })],
    [`shore${k}`, art([shoreRows(snow)], { ring: false })], [`hill${k}`, art([hillRows(snow)])],
  ]),
  ...each(LIGHTS, ([l, pal]) => Object.entries(WATER_CUT).flatMap(([c, cut]) => ["", "Ice"].map((i) => [`water${c}${i}${l}`, art([0, 1].map((s) => waterRows(s, i, cut)), { ring: false, pal })]))),
  tree: art(TREE), windLeft: art(WIND_LEFT), windRight: art(WIND_RIGHT),
  gustLeft: art([col(GUST, "W", "f")], { ring: true }), gustRight: art([col(GUST, "W", "Y")], { ring: true }), leaf: art([LEAF], { ring: false }),
  ...each({ "": [false, false], Snow: [true, false], Lit: [false, true], LitSnow: [true, true] }, ([k, [s, l]]) => [[`house${k}`, art([houseRows(s, l, false), houseRows(s, l, true)])]]),
  star: art([STAR]), breath: art(BREATH, { ring: false }), wake: art(WAKE, { ring: false }), splash: art(SPLASH, { ring: false }), lamp: art([LAMP]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
// The scene of a phase: the eve's winds, or the day's beats.
function sceneOf(ctx) {
  const ph = ctx.phase, small = smallHours(ctx);
  if (ctx.part === "lead") return small || ph === "dawn" ? "gather" : ph === "dusk" || ph === "night" ? "settle" : "wrestle";
  if (small) return "window";
  return { dawn: "bank", morning: "swim", afternoon: "water" }[ph] || (ph ? "empty" : "swim");
}
const EVE = ["gather", "wrestle", "settle"], RIVER = ["swim", "bank", "empty"];
function plan(ctx) {
  const f = ctx.family, look = LOOKS.of(ctx), ice = f === "snow" || ctx.band === "freezing", scene = sceneOf(ctx), umbrella = look.acc === "umbrella";
  return {
    scene,
    H: EVE.includes(scene) ? (umbrella ? 36 : 30) : RIVER.includes(scene) && umbrella ? 31 : 28, // art rows of the picture (an umbrella needs a few more)
    ice, // the cross is ice and the bank white
    cross: ice ? "Ice" : "Wood",
    breath: ["freezing", "cold", "cool"].includes(ctx.band),
    verdict: windOf(ctx) >= 2 ? "wind" : "still", // the eve: one wind wins, or the wrestle ends in stillness
    stars: f === "clear" || f === "partly", // the midnight sky: open and starry, or a small light behind the weather
    umbrella, snow: look.acc === "snow", shades: look.acc === "shades",
    lamp: lampsLit(ctx), hurry: look.hurry ? LOOKS.HURRY : 1, slip: look.slip,
    light: ctx.phase === "night" ? "Night" : ctx.phase === "dusk" ? "Dusk" : "",
  };
}

// ---- the scenes (pure): what is where at second t of a picture W art px
// wide and P.H tall. A river picture: the bank's top is 6 rows over the
// bottom, the water's surface 5.
const SCENES = { // the widths a scene may take, art px
  swim: [88, 170], bank: [88, 150], empty: [88, 150], water: [88, 120], window: [72, 96], gather: [88, 104], wrestle: [88, 104], settle: [88, 104],
};
const WIDE = 140; // from here on: the longer bank, three swimmers, two helpers
const span = (t, a, b) => clamp((t - a) / (b - a));
const step = (t, ms) => Math.floor((t * 1000) / ms);
const half = (v) => Math.round(v * 2) / 2; // whole px on the screen

const it = (k, s, x, y, o = {}) => ({ k, s, x: half(x), y: half(y), f: 0, z: 2, ...o });
// The breath at a figure's mouth, every 2.6 s, out of step by n.
function puffAt(list, P, k, t, x, y, d, n = 0) {
  if (!P.breath) return;
  const u = (t + n * 0.9) % 2.6;
  if (u < 1.2) list.push(it(`b-${k}`, "breath", x + (d > 0 ? 0 : -6) + d * u * 2, y - 2 - u * 2, { f: Math.min(2, Math.floor(u * 2.6)), flip: d < 0, z: 8, op: 0.95, of: k }));
}
// Where a figure's head and body are, for the breath of the others: [x0, y0, x1, y1].
const FIGURE = /^(man|woman|swim|hold|wade|wrap|carry|help|wait|child)/;
const bodyOf = (d) => { const f = ART[d.s].frames[0]; return [d.x, d.y, d.x + f[0].length - 1, d.y + f.length]; };
// A breath goes into free space only: over somebody else, or past the
// picture's side (a helper at the edge stepping back), it is left out: the
// spot was chosen for the picture, and past it may stand an icon.
function breathe(list, W) {
  const figures = list.filter((d) => d.s && !d.over && FIGURE.test(d.s)), bw = BREATH[0][0].length;
  return list.filter((d) => d.s !== "breath" || (d.x >= 0 && d.x + bw <= W && !figures.some((q) => {
    if (q.k === d.of) return false;
    const [x0, y0, x1, y1] = bodyOf(q);
    return d.x + 5 > x0 && d.x < x1 && d.y + 4 > y0 && d.y < y1;
  })));
}
// A clothed person whose feet stand on row `feet`, with what the weather
// puts on them: an umbrella goes in the hand behind, the bottle stays free.
function folk(list, P, k, who, x, feet, t, o = {}) {
  const kid = who === "child", f = o.f == null ? 4 : o.f, d = o.d || 1, w = kid ? 9 : 13, y = feet - (kid ? 13 : 18), z = o.z || 4;
  const at = { f, flip: d < 0, z, op: o.op, rot: o.rot };
  list.push(it(k, P.umbrella ? `${who}Up` : who, x, y, at));
  if (P.snow) list.push(it(`${k}-Snow`, `${who}Snow`, x, y, { ...at, over: true }));
  if (P.shades) list.push(it(`${k}-Shades`, `${who}Shades`, x, y, { ...at, over: true }));
  const hand = kid ? 0 : 1; // the column of the hand behind; the shaft is the umbrella's column 8
  if (P.umbrella) list.push(it(`${k}-u`, "umbrella", d > 0 ? x + hand - 8 : x + w - 1 - hand - 8, y - 6, { z: z - 0.5, op: o.op }));
  if (o.breath !== false) puffAt(list, P, k, t, x + (d > 0 ? w - 3 : 3), y + (kid ? 4 : 6), d, o.n || 0);
}
const walking = (t, P) => step(t, 220 / P.hurry) % 4;
// One careful wobble on the ice, on a longer walk.
const wobble = (t, P, u) => (P.slip && u > 0.35 && u < 0.45 ? [0, -9, 8, -6, 4, 0][step(t, 130) % 6] : 0);

// The river: the bank, the shore going down into it, the water drawn over
// whatever stands in it.
const flatOf = (W) => (W >= WIDE ? 68 : 34); // how long the bank is flat
const waterAt = (W) => flatOf(W) + 3; // where the water begins
const LAMP_X = 1; // the lamp's post, at the bank's near end
const surface = (P) => P.H - 5;
const crossAt = (W) => W - 17; // the cross's left edge: far out from the bank
// How deep a figure (its middle at x) stands under the top of the bank.
const depthAt = (x, W) => clamp((x - flatOf(W)) / 2.4, 0, 8);
function river(list, P, t, W, o = {}) {
  const F = flatOf(W), y = P.H - 7, ground = P.ice ? "Snow" : "Earth", top = surface(P) - 1, look = `${P.ice ? "Ice" : ""}${P.light}`, f = step(t, 700) % 2;
  for (let x = 0; x < F; x += 34) list.push(it(`bank${x}`, `bank${ground}${o.trod ? "Trod" : ""}`, x, y, { z: 1 }));
  list.push(it("shore", `shore${ground}`, F, y, { z: 1 }));
  list.push(it("water", `waterShore${look}`, F + 2, top, { f, z: 5 }));
  let x = F + 26;
  for (; x + 24 < W - 20; x += 24) list.push(it(`water${x}`, `water${look}`, x, top, { f, z: 5 }));
  list.push(it("waterEnd0", `water${look}`, Math.min(x, W - 44), top, { f, z: 5 }));
  list.push(it("waterEnd", `waterEnd${look}`, W - 20, top, { f, z: 5 }));
  if (P.lamp && o.lamp) {
    list.push(it("lamp", "lamp", LAMP_X, P.H - 21, { z: 2 }));
    list.push({ k: "glow", glow: 24, x: LAMP_X + 2.5, y: P.H - 18, z: 3, op: 1 });
  }
}
const onWater = (list, P, t, W) => {
  const x = crossAt(W);
  list.push(it("cross", `cross${P.cross}`, x, surface(P) - 9, { z: 3 }));
  list.push(it("ripple", "wake", x - 2, surface(P) - 1, { f: step(t, 900) % 2, z: 7, op: 0.7 }));
};

// The swim. They run in and swim; the first reaches for the cross, takes it
// in both hands, lifts it and holds it still while the others tread water
// and look; then he brings it down before his chest and all wade back to
// blankets, handed over one by one.
const CAST = (W) => (W >= WIDE
  ? { from: [56, 46, 36], back: [54, 26, 13], off: [0, 19, 34], helpers: [["h0", "helpMan", 0], ["h1", "helpWoman", 18]] }
  : { from: [24, 14], back: [12, 24], off: [0, 19], helpers: [["h0", "helpWoman", 0]] });
const SWIMMERS = [["man", "swimMan"], ["woman", "swimWoman"], ["man2", "swimMan2"]];
function swimTimes(W) {
  const n = CAST(W).from.length, wet = 2.8, reach = wet + clamp((crossAt(W) - waterAt(W)) / 12, 3.5, 7), up = reach + 1, still = reach + 2.6, down = still + 4, wade = down + 1;
  // each one's way back: when he starts, and when he stands on his place
  const { from, back, off } = CAST(W), start = [wade, down + 0.4, down - 0.6];
  const home = from.map((_, i) => start[i] + (crossAt(W) - off[i] - back[i]) / 20);
  return { n, go: 1.3, wet, reach, up, still, down, wade, start, home, end: Math.max(...home) + 3.2 };
}
const HANDOVER = [0.3, 1.3]; // s after a swimmer stands on his place: the blanket goes from the helper to him
function swim(t, W, P) {
  const L = [], T = swimTimes(W), C = CAST(W), cx = crossAt(W), wl = surface(P), feet = P.H - 6, B = waterAt(W);
  river(L, P, t, W);
  if (t < T.up) onWater(L, P, t, W);
  const wrapped = (i) => t >= T.home[i] + HANDOVER[1];
  const land = (i, x, o) => L.push(it(`s${i}`, SWIMMERS[i][0], x, feet - 18 + depthAt(x + 6, W), { z: 4, ...o }));
  for (let i = 0; i < T.n; i++) {
    const k = `s${i}`, wet = T.wet + i * 0.7, start = wet - 1.5, out0 = cx - 15 - C.off[i], arrive = T.reach + i * 0.9;
    if (t < wet) { // on the bank, then running down into the river
      const u = span(t, start, wet), x = mix(C.from[i], B, u);
      land(i, x, { f: u > 0 ? 1 + (step(t, 130) % 2) : 0 });
      if (!u) puffAt(L, P, k, t, x + 9, feet - 13, 1, i);
    } else if (t < (i ? T.start[i] : T.up)) { // swimming, then there: the first reaches out, the others tread water
      const u = span(t, wet, arrive), x = mix(B, out0, u), f = u < 1 ? step(t, 380 + i * 40) % 2 : i ? TREAD + (step(t, 700 + i * 60) % 2) : REACHING;
      L.push(it(k, SWIMMERS[i][1], x, wl - 8 + (u < 1 ? step(t, 400 + i * 30) % 2 : 0), { f, z: 3 }));
      if (u < 1) L.push(it(`${k}-wake`, "wake", x - 3, wl - 1, { f: step(t, 300) % 2, z: 6 }));
      puffAt(L, P, k, t, x + 11, wl - 3, 1, i);
    } else if (!i && t < T.wade) { // the cross in both hands: lifted, held still, brought down again
      const u = t < T.down ? span(t, T.up, T.still) : 1 - span(t, T.down, T.wade);
      L.push(it(k, `hold${P.cross}`, cx - 4, wl - 21, { f: Math.round(u * (LIFTS - 1)), z: 3, held: true }));
      if (t < T.up + 1) L.push(it("ripple", "wake", cx - 2, wl - 1, { f: step(t, 900) % 2, z: 7, op: 0.7 }));
    } else if (t < T.home[i]) { // wading back
      const x = mix(i ? out0 : cx - 5, C.back[i], span(t, T.start[i], T.home[i]));
      if (i && x > B + 8) L.push(it(k, SWIMMERS[i][1], x, wl - 8, { f: step(t, 420) % 2, flip: true, z: 3 }));
      else if (i) land(i, x, { f: 1 + (step(t, 180) % 2), flip: true });
      else L.push(it(k, `wade${P.cross}`, x - 6, feet - 18 + depthAt(x + 6, W), { f: 1 + (step(t, 200) % 2), flip: true, z: 4.4, held: true }));
      if (x > B - 2) L.push(it(`${k}-wake`, "wake", x, wl - 1, { f: step(t, 300) % 2, z: 6 }));
    } else if (!wrapped(i)) { // on the bank, waiting for the blanket
      if (i) land(i, C.back[i], { flip: true });
      else L.push(it(k, `wade${P.cross}`, C.back[0] - 6, feet - 18, { flip: true, z: 4.4, held: true }));
    } else if (i) {
      L.push(it(k, `wrap${i}`, C.back[i], feet - 18, { z: 4 }));
      puffAt(L, P, k, t, C.back[i] + 9, feet - 13, 1, i);
    } else {
      L.push(it(k, `wrap0${P.cross}`, C.back[0] - 1, feet - 18, { z: 4.6, held: true }));
      puffAt(L, P, k, t, C.back[0] + 10, feet - 13, 1, i);
    }
    if (t >= wet - 0.2 && t < wet + 0.5) L.push(it(`${k}-sp`, "splash", B + 4, wl - 4, { z: 7 }));
  }
  // the helpers, a folded blanket on their arms for each swimmer they wait for
  const H = helpersAt(t, W, T, C);
  for (const h of H) {
    folk(L, P, h.k, h.who, h.x, feet, t, { f: h.walk ? walking(t, P) : 4, d: h.d, z: 3.6, n: 3 });
    h.holds.filter((i) => t < T.home[i] + HANDOVER[0]).forEach((i, j) => L.push(it(`blanket${i}`, `fold${i}`, h.x + (h.d > 0 ? 6 : -1), feet - 7 - j * 3, { z: 3.8, flip: h.d < 0 })));
    for (const i of h.holds) {
      const u = (t - T.home[i] - HANDOVER[0]) / (HANDOVER[1] - HANDOVER[0]);
      if (u >= 0 && u < 1) L.push(it(`blanket${i}`, `open${i}`, mix(h.x + h.d * 6, C.back[i], u), feet - 15 + 2 * u, { z: 4.8 }));
    }
  }
  return breathe(L, W);
}
// Where the helpers are, which way they look and whose blankets they hold.
// Wide: the man keeps his place for the last swimmer in; the woman steps
// up between the other two, first the one behind her, then the winner.
// Narrow: she steps up to the first one back, then to her place again.
function helpersAt(t, W, T, C) {
  const [h0, h1] = C.helpers, step1 = [T.wet + 2, T.wet + 3.6];
  if (h1) {
    const u = span(t, ...step1), turned = t < T.home[1] + HANDOVER[1] + 0.2 && t > T.home[1] - 0.6;
    return [{ k: h0[0], who: h0[1], x: 0, d: 1, holds: [2] }, { k: h1[0], who: h1[1], x: mix(h1[2], 40, u), d: turned ? -1 : 1, walk: u > 0 && u < 1, holds: [1, 0] }];
  }
  const back = span(t, T.home[1] + HANDOVER[1] + 0.1, T.home[1] + HANDOVER[1] + 0.9), u = span(t, ...step1) - back;
  return [{ k: h0[0], who: h0[1], x: 12 * u, d: back > 0 && back < 1 ? -1 : 1, walk: u > 0 && u < 1, holds: [1, 0] }];
}

// Dawn: people wait on the cold bank, the cross already stands far out.
function bank(t, W, P) {
  const L = [], feet = P.H - 6;
  river(L, P, t, W, { lamp: true });
  onWater(L, P, t, W);
  (W >= WIDE ? [["helpMan", 4], ["helpWoman", 26], ["waitMan", 50]] : [["helpWoman", 4], ["waitMan", 26]]).forEach(([who, x], i) => {
    const hop = who === "waitMan" && step(t, 500) % 6 === 0 ? 1 : 0; // a stamp of the feet against the cold
    folk(L, P, `p${i}`, who, x, feet - hop, t, { n: i });
  });
  return breathe(L, W);
}
// The river empty, the bank trodden: one late walker looks out over it, then takes a bottle home.
const LAST = LAMP_X + 7; // he ends beside the lamp's post, not on it
const emptyTimes = (W) => ({ go: 5, end: 5 + (flatOf(W) - 14 - LAST) / 7 });
function empty(t, W, P) {
  const L = [], T = emptyTimes(W), u = span(5 + (t - 5) * P.hurry, T.go, T.end), x = mix(flatOf(W) - 14, LAST, u);
  river(L, P, t, W, { trod: true, lamp: true });
  folk(L, P, "w0", "carryMan", x, P.H - 6, t, { d: u > 0 ? -1 : 1, f: u > 0 && u < 1 ? walking(t, P) : 4, rot: W >= WIDE ? wobble(t, P, u) : 0 });
  return breathe(L, W);
}
// Bottles of water carried home: they come up to the house one after the other, the door opens, they go in.
const DOOR = 19; // where a person stands in the doorway
const walkersOf = (W) => (W >= 108 ? [["carryWoman", 44], ["child", 68], ["carryMan", 86]] : [["child", 48], ["carryWoman", 70]]);
const inAt = (from) => 1.5 + (from - DOOR) / 8; // when somebody from there stands in the doorway (at an easy pace)
function water(t, W, P) {
  const L = [], who = walkersOf(W), s = t * P.hurry, dx = W - (W >= 108 ? 104 : 88);
  const open = who.some(([, x]) => s > inAt(x + dx) - 1.6 && s < inAt(x + dx) + 0.9);
  L.push(it("house", `house${P.lamp ? "Lit" : ""}${P.ice ? "Snow" : ""}`, 0, P.H - 28, { f: open ? 1 : 0, z: 1 }));
  L.push(it("home", "lookerOut", 5, P.H - 28 + 13, { z: 2 })); // somebody at home looks out for them
  who.forEach(([w, from], i) => {
    const u = span(s, 1.5, inAt(from + dx)), x = mix(from + dx, DOOR, u), gone = span(s, inAt(from + dx) + 0.1, inAt(from + dx) + 0.6);
    if (gone >= 1) return;
    // under the roof the umbrella is put away
    folk(L, x < 34 ? { ...P, umbrella: false } : P, `w${i}`, w, x, P.H, t, { d: -1, f: u > 0 && u < 1 ? (walking(t, P) + i) % 4 : 4, op: 1 - gone, rot: i ? 0 : wobble(t, P, u), n: i, breath: x > 32 });
  });
  if (P.lamp) L.push({ k: "glow", glow: 26, x: 10, y: P.H - 11, z: 1.5, op: 0.8 });
  return breathe(L, W);
}
// The night before: a child at a lit window looks up; the sky is said to
// open, a wish rises. Stars and the wide light only in a clear sky; under
// cloud, rain, snow or fog a small light behind the weather, and the wish.
function windowScene(t, W, P) {
  const L = [], w = W - 34, mid = 34 + w / 2;
  L.push(it("house", P.ice ? "houseLitSnow" : "houseLit", 0, P.H - 28, { z: 1 }));
  L.push(it("child", "looker", 5, P.H - 28 + 13, { z: 2 }));
  L.push({ k: "warm", glow: 20, x: 10, y: P.H - 11, z: 3, op: 0.6 });
  const [sw, sh] = P.stars ? [w, 28] : [w * 0.55, 15];
  L.push({ k: "sky", sky: true, w: sw, h: sh, x: half(mid - sw / 2), y: half(P.stars ? 0 : 3), z: 0, op: (P.stars ? 1 : 0.7) * span(t, 1.5, 7) });
  if (P.stars) [[0.08, 6], [0.3, 1], [0.52, 9], [0.72, 2], [0.9, 7]].forEach(([x, y], i) => L.push(it(`st${i}`, "star", 34 + x * (w - 4), y, { z: 1, op: 0.55 + 0.45 * Math.sin(t * 0.7 + i * 1.7) ** 2 })));
  const u = span(t, 5, 12);
  if (u > 0 && u < 1) L.push(it("wish", "star", mix(17, mid - 2, u), mix(P.H - 14, 6, Math.sin((u * Math.PI) / 2)), { z: 4, op: Math.min(1, u * 5, (1 - u) * 4) }));
  return L;
}

// The eve: a wind from each side over a bare hill. They meet between two
// bare trees and push: whichever gains ground drives the other back, and the
// trees bend away from it. Then one wins (in a real wind) or both let go.
const BOUTS = { gather: { meet: 5.5, end: 11, swing: 5, by: 0.75 }, wrestle: { meet: 2.6, end: 14, swing: 5.6, by: 1 }, settle: { meet: 2.2, end: 10, swing: 6.4, by: 0.85 } };
const verdictAt = (kind) => BOUTS[kind].end;
// Who is winning, -1 (the wind from the right) … 1 (the wind from the left).
function push(kind, t, P) {
  const o = BOUTS[kind], bout = (s) => clamp(Math.sin((2 * Math.PI * (s - o.meet)) / o.swing) * 1.25, -1, 1) * o.by * span(s, o.meet, o.meet + 0.6);
  if (t < o.end) return bout(t);
  return mix(bout(o.end), P.verdict === "wind" ? 1 : 0, span(t, o.end, o.end + 1.8));
}
// The trees' frame: 0 upright … 3 (bent to the right), -3 (to the left).
function lean(kind, t, P) {
  const p = push(kind, t, P), k = Math.round(p * 3);
  return t > verdictAt(kind) + 1.8 && P.verdict === "wind" && step(t, 260) % 5 === 0 ? k - 1 : k; // the winner's gusts
}
function eve(kind, t, W, P) {
  const L = [], o = BOUTS[kind], c = W / 2, p = push(kind, t, P), k = lean(kind, t, P), over = span(t, o.end, o.end + 1.8), won = P.verdict === "wind";
  L.push(it("hill", P.ice ? "hillSnow" : "hillEarth", c - 44, P.H - 8, { z: 1 }));
  [[-44, 22], [14, 22]].forEach(([dx, y], i) => L.push(it(`tree${i}`, "tree", c + dx, P.H - y, { f: Math.abs(k), flip: k < 0, z: 3 })));
  // the two winds, forehead to forehead at the front line; it moves with the push
  const come = 1 - (1 - span(t, 0, o.meet)) ** 2, front = c + p * 9, strain = Math.abs(Math.cos(((t - o.meet) * 2 * Math.PI) / o.swing));
  const shake = t > o.meet && t < o.end ? (step(t, 90) % 2) * 0.5 : 0, bobs = (n) => Math.sin(t * 1.7 + n * 2) * 0.5;
  let xl = mix(-6, front - 20, come), xr = mix(W - 14, front, come), ol = span(t, 0, 1), or = ol;
  if (over > 0) {
    if (won) { xl = mix(front - 20, c - 4, over); xr = mix(front, W - 4, over); or = 1 - span(over, 0.55, 1); }
    else { xl -= over * 12; xr += over * 12; ol = or = 1 - over; }
  }
  if (ol > 0.02) L.push(it("windLeft", "windLeft", xl + shake, 0.5 + bobs(0), { f: p > 0.2 && t < o.end + 1.8 && strain < 0.9 ? 1 : 0, z: 2, op: ol }));
  if (or > 0.02) L.push(it("windRight", "windRight", xr - shake, 0.5 + bobs(1), { f: p < -0.2 && strain < 0.9 ? 1 : 0, flip: true, z: 2, op: or }));
  // the air the stronger one drives past the other, over the whole hill
  if (Math.abs(p) > 0.3) for (let i = 0; i < 3; i++) {
    const v = (t * 0.55 + i / 3) % 1, x = mix(-4, W - 12, p > 0 ? v : 1 - v);
    L.push(it(`gust${i}`, p > 0 ? "gustLeft" : "gustRight", x, P.H - 17 + ((i * 5) % 7), { flip: p < 0, z: 2.5, op: Math.min(0.9, Math.sin(v * Math.PI) * 1.6) * span(Math.abs(p), 0.3, 0.6) }));
  }
  // dry leaves, driven the same way; at the end blown off, or down on the hill
  for (let i = 0; i < 3; i++) {
    const x = c - 12 + i * 11 + p * 14 + Math.sin(t * 1.3 + i * 2) * 3, y = P.H - 15 + i * 2 + Math.sin(t * 2.1 + i * 2.4) * 3, still = over > 0 && !won;
    if (t > o.meet && !(won && over >= 1)) L.push(it(`leaf${i}`, "leaf", won ? mix(x, W + 6, over) : x, still ? mix(y, P.H - 9, over) : y, { z: 4, f: 0, rot: still && over >= 1 ? 0 : Math.round(p * 80 + i * 40) }));
  }
  // somebody with a bottle of water: comes up to the hill, stops under the winds to look, stays for the end
  const go = kind === "gather" ? 7 : 1.2, stop = c - 6, from = kind === "gather" ? 6 : W - 20, u = span(go + (t - go) * P.hurry, go, go + 6);
  folk(L, P, "w0", "carryWoman", mix(from, stop, u), P.H, t, { d: kind === "gather" ? 1 : -1, f: u > 0 && u < 1 ? walking(t, P) : 4, z: 5, rot: wobble(t, P, u) });
  return breathe(L, W);
}
// How long a scene is: it ends soon after its last beat, so nobody leaves an empty picture behind.
function lasts(W, P) {
  const k = P.scene, who = walkersOf(W);
  if (EVE.includes(k)) return verdictAt(k) + 5;
  if (k === "swim") return swimTimes(W).end;
  if (k === "empty") return 5 + (emptyTimes(W).end - 5) / P.hurry + 1;
  if (k === "water") return (inAt(who[who.length - 1][1] + W - (W >= 108 ? 104 : 88)) + 1) / P.hurry;
  return 14;
}
const compose = (t, W, P) => (EVE.includes(P.scene) ? eve(P.scene, t, W, P) : { swim, bank, empty, water, window: windowScene }[P.scene](t, W, P));

// ---- the place
// The core puts the picture where the card above is empty: it slides along
// its card (dev/SEASONS.md, "The place you ask for is a wish the core may
// move"). The show chooses the card and the picture's width.
const INSET = 3, SINK = 3, BRIM = 14, RING = 2; // how far an umbrella on the bank, or a figure's outline, reaches past the picture, px
const brimOf = (P) => P.umbrella && !EVE.includes(P.scene); // (the eve's picture is cut at its sides)
// The decoration of a picture W art px wide on card c: over both sides of a card too small for it.
function boxSpec(c, W, P) {
  const brim = brimOf(P);
  return { zone: "centre-top", w: 2 * W, h: 2 * P.H, sink: SINK, inset: Math.min(brim ? BRIM : INSET, Math.floor((c.width - 2 * W) / 2)), reach: EVE.includes(P.scene) ? 0 : { l: brim ? BRIM : RING, r: brim ? 4 : RING } };
}
// The widest picture that has an empty spot above a card, the topmost such
// card; with no empty spot anywhere the narrowest, where it covers least.
// Never the weather card while there is another. → { c, W }, or null
function placeOf(cards, P, own) {
  const seen = byTop(cards, (c) => c.top < innerHeight - 8), others = seen.filter((c) => c.el !== own), list = others.length ? others : seen;
  const [lo, hi] = SCENES[P.scene], cost = (c, W) => blankCost(c, spotNeed(boxSpec(c, W, P))), side = brimOf(P) ? BRIM : INSET;
  for (let W = hi; W >= lo; W -= 2) for (const c of list) if (c.width >= 2 * (W + side) && !cost(c, W)) return { c, W };
  const holds = list.filter((c) => c.width >= 2 * (lo + INSET)), mid = (c) => c.left + c.width / 2, on = list.filter((c) => mid(c) >= lo && mid(c) + lo <= innerWidth);
  const least = (holds.length ? holds : on.length ? on : list).reduce((b, c) => { const k = cost(c, lo); return !b || k < b.k ? { c, k } : b; }, null);
  return least && { c: least.c, W: lo };
}

// ---- drawing
const spriteOf = (name) => (name === "umbrella" ? sharedArt().umbrella : sprites()[name]);
const SKY = "radial-gradient(closest-side,rgba(255,244,200,.95) 0%,rgba(255,226,140,.6) 38%,rgba(255,220,130,.22) 70%,rgba(255,220,130,0) 100%)";
function glowEl(d) {
  const w = document.createElement("div");
  w.style.cssText = "position:absolute;left:0;top:0";
  if (d.sky) w.innerHTML = `<div style="position:absolute;left:0;top:0;width:${d.w * 2}px;height:${d.h * 2}px;background:${SKY}"></div>`;
  else w.innerHTML = steadyGlowHtml(d.glow * 2, 0, 0);
  return w;
}
// Put the items into a box's root, keeping the elements there are: transform
// and opacity only move them, gliding from one step to the next.
function paintItems(root, items) {
  const have = root.items || (root.items = new Map()), seen = new Set();
  for (const d of items) {
    seen.add(d.k);
    const light = d.glow || d.sky, sig = light ? `glow${d.glow || `${d.w}x${d.h}`}` : d.s;
    let e = have.get(d.k);
    if (e && e.sig !== sig) { e.el.remove(); e = null; }
    const fresh = !e;
    if (fresh) {
      const el = light ? glowEl(d) : frameEl(spriteOf(d.s), 0, 0, 0, {});
      el.dataset.k = d.k;
      root.appendChild(el);
      have.set(d.k, (e = { el, sig }));
    }
    const st = e.el.style;
    e.el.dataset.s = d.s || "glow";
    st.zIndex = String(Math.round(d.z * 10));
    st.opacity = String(d.op == null ? 1 : Math.round(d.op * 100) / 100);
    if (light) { st.transform = `translate(${d.x * 2}px,${d.y * 2}px)`; continue; }
    // a sprite with an outline, and an overlay on an outlined grid, start a pixel out
    const pad = d.over || !ART[d.s] || ART[d.s].ring !== false ? 1 : 0;
    st.transformOrigin = "50% 100%";
    st.transition = fresh ? "none" : `transform ${TICK}ms linear`;
    st.transform = `translate(${(d.x - pad) * 2}px,${(d.y - pad) * 2}px)${d.rot ? ` rotate(${Math.round(d.rot)}deg)` : ""}`;
    e.el.firstChild.style.transform = d.flip ? "scaleX(-1)" : "";
    e.el.dataset.f = d.f;
    setFrame(e.el, spriteOf(d.s), d.f);
  }
  for (const [k, e] of have) if (!seen.has(k)) { e.el.remove(); have.delete(k); }
}
const TICK = 80;
function paintBox(box) {
  const d = box.data, root = box.el.firstChild;
  if (!root || !d.P) return;
  Object.assign(root.dataset, { scene: d.P.scene, t: d.t.toFixed(1), w: d.W });
  // the wind and the leaves end at the picture's side; an umbrella may reach a little past it
  root.style.clipPath = EVE.includes(d.P.scene) ? "inset(0)" : "inset(0 -14px)";
  paintItems(root, compose(d.t, d.W, d.P));
}
// The decoration of one scene. pick gives it its card and, with it, its
// width; the card is kept while it is in view.
function scene(run, data) {
  return run.decorate({
    id: "bg-scene", ...boxSpec({ width: 0 }, data.W, data.P), data,
    pick(cards, d) {
      const D = d.data, kept = D.card && cards.find((c) => c.el === D.card && c.top < innerHeight - 8 && c.width === D.cardW);
      const p = kept ? { c: kept, W: D.W } : placeOf(cards, D.P, ownCard(run));
      if (!p) return [];
      Object.assign(D, { card: p.c.el, cardW: p.c.width, W: p.W });
      Object.assign(d, boxSpec(p.c, p.W, D.P));
      return [p.c];
    },
    draw(box) {
      box.el.innerHTML = '<div class="bg-scene" style="position:absolute;inset:0"></div>';
      paintBox(box);
    },
    grow: (box) => fadeIn(box),
    leave: (g) => fadeOut(g, 500),
  });
}

// ---- one sequence: one scene from its first second to its last
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = plan(ctx);
  let d = run.bg;
  if (d && !d.dead && !d.leaving && d.data.P.scene === P.scene && d.data.P.H === P.H && d.data.P.umbrella === P.umbrella) {
    // the last picture fades, the first comes again: nothing jumps
    for (const b of boxesOf(d)) run.fx(b.el, [{ opacity: 1 }, { opacity: 0 }, { opacity: 0 }, { opacity: 1 }], { duration: 700 });
    if (!(await run.sleep(300))) return;
    Object.assign(d.data, { P, t: 0 });
  } else {
    if (d && !d.dead) await DECOR.retire(d);
    d = run.bg = scene(run, { P, t: 0, W: SCENES[P.scene][0], card: null });
  }
  const t0 = performance.now();
  for (;;) {
    const end = lasts(d.data.W, P);
    d.data.t = Math.min(end, (performance.now() - t0) / 1000);
    for (const b of boxesOf(d)) paintBox(b);
    if (d.data.t >= end) return;
    if (!(await run.sleep(TICK))) return;
  }
}

defineSeason({
  id: "bogojavljenje-rs",
  name: "Bogojavljenje",
  since: "0.3.4",
  aka: ["Богојављење", "Krstovdan"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.fixed(1, 19),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    decor: { name: "the river, the window or the walk home", id: "bg-scene", min: 1 },
  },
  internals: {
    ART, BG_PAL, CROSS, HOLD, CROSS_AT, MAN, WOMAN, CARRY_CROSS, TREE, BLANKET, HANDOVER, SCENES, WIDE, FIGURE,
    plan, sceneOf, compose, push, lean, verdictAt, lasts, swimTimes, emptyTimes, waterAt, flatOf, crossAt, surface, depthAt, placeOf, boxSpec, LAMP_X,
  },
});
} // end of the show's own code
}
