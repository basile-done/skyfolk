// Skyfolk 0.3.2, show file "mothers-day-us": built from src/seasons/mothers-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "mothers-day-us";
export const helpers = ["diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankFirst, breath, byTop, cast, castPass, cell, defineSeason, diaryMark, diaryOf, dots, evening, fadeIn, fadeOut, firstBox, fr, frameEl, frameHtml, grid, lazyArt, mirror, nod, out, pen, propDrop, px, rise, setDecor, shown, snowTop, stamp, steadyGlowHtml, sweat, tint, windOf } = K;
{ // the show's own code
// mothers-day-us: Mother's Day (USA, the second Sunday in May; one day: a child looks in on the carnation before dawn, finishes a folded card at dawn, gives it with a single pink carnation in the morning, the family eats together in the afternoon and a grown child arrives with a bunch of flowers, the card stands on a shelf at dusk and in the evening)
//
// The day as the research has it: a carnation handed or pinned on, a card a
// child made, a family at a table, flowers held out. No part of the day is
// sourced, so which hour shows what is the show's own, and so is all the
// weather. Nothing is only American: an entry can play it on another date
// (no flag, no landmark, no words).
//
// Kept out: any white carnation (by custom it is for a mother who has died:
// every flower here is pink or red, and snow never lands on one), shops,
// prices, card companies, words on the card (only a drawn heart), the church
// service, the founder, slogans and trophies.
//
// The story, by phase (plan() decides; the unit tests pin it down):
//   still (the small hours): a blank card and the carnation in a glass on a
//     shelf; the child comes quietly, looks and goes.
//   finish (dawn): the child at a table, the tip of the tongue out, draws
//     the heart on the card; the carnation waits in its glass.
//   give (the morning): the child comes with the card held out and the
//     carnation behind the back; the mother kneels down, takes the card, then
//     the carnation; every other time the child pins it on her instead.
//   meal (the afternoon): the family at a table, the carnation in the
//     middle; a grown child comes with a bunch of flowers, holds it out to
//     the mother and sits down.
//   shelf (dusk and the evening): the card on the shelf, the carnation
//     beside it; the mother and the child come to look.
// On every dashboard: a thing stands on a card wide enough for it, narrower
// (no window, a shorter table) where the cards are narrow; its card scrolled
// away, another in view is chosen; with no card for it, the scene's people
// walk along the bottom of the screen with what they carry (the card and the
// carnation are given there too). Where the thing stands but its card has no
// room for walkers (one row right under the strip), they come past along the
// bottom, and what is on the shelf is not in their hands as well.
// Weather: LOOKS on whoever walks out of doors (umbrellas, snow on heads,
// glow, breath, sweat, a hurry in storms). Indoors a window shows the sky; in
// rain, storm and snow the bunch arrives under a raincoat; in wind the card
// flutters, and on the shelf and the child's table the glass stands on its
// other half; on a mild, warm or hot clear afternoon the table is in the
// garden.

// ---- art
const MD_PAL = {
  ...PAL,
  p: "#e8548f", m: "#ff93bb", t: "#a92f66", // the carnation: pink, its light edges, its shade
  c: "#ffe9a8", C: "#d9a93f", // the card's paper and its fold
  j: "#2f8288", J: "#205e66", // the mother's dress
  h: "#b9e0ee", i: "#6fa9c4", // glass and water
  z: "#8c5a32", Z: "#c08a52", // wood
  q: "#c79a63", f: "#7b4fa0", x: "#5f6b78", // wrapping paper, a plum jumper, a grey one
  M: "#b4503f", P: "#d98a6c", // a mouth, from the side and from the front
  E: "#e6a823", F: "#b37c14", // the raincoat and its folds
  G: "#2f6b34", L: "#6cbb57", // leaves in shade and in the light
  D: "#7ea6d8", // the table cloth's stripe
  W: "#8d99a6", // clouds and snowflakes against a dull sky
  N: "#2e3f74", B: "#3d4560", // the night sky, clear and overcast
  O: "#f0995a", Q: "#6b6f9e", R: "#8f8799", // dawn and dusk: the glow, the blue above it, overcast
};

// The carnation's head, 11 × 8: round and dense, the edge notched all round,
// frill over frill; then the swollen green cup under it (3 rows).
const HEAD = ["...m.m.m...", ".m.pmpmp.m.", "mpmptmtpmpm", ".pmtpmptmp.", "mptmptpmtpm", ".mptpmptpm.", "..tpmtmpt..", "...ttptt..."];
const CUP = ["....eee....", "....eGe....", ".....e....."];
// One carnation on its long thin stem, 11 × 24, a pair of narrow blades low down.
const STEM = [...CUP, ...Array(6).fill(".....e....."), "...G.e.....", "....Ge.....", ".....eG....", ".....e.G...", ".....e.....", ".....e.....", ".....e....."];
const FLOWER = [...HEAD, ...STEM];
// In a narrow straight glass of water, 11 × 20: the stem shows through it.
const VASE = [...HEAD, ...CUP, ".....e.....", "..i..e..i..", "..i..e..i..", "..ihhehhi..", "..ihhehhi..", "..ihhehhi..", "..ihhehhi..", "..ihhhhhi..", "..iiiiiii.."];
// Pinned on a dress: the head on a bit of green, 6 × 6.
const PIN = [".m.mm.", "mpmtpm", "ptpmpp", ".mptm.", "..ee..", "...e.."];
// The bunch of flowers, 11 × 14: pink and red blooms in brown paper.
const BUNCH = [
  "..mm...rr..", ".mppm.rrrr.", ".pttp.rddr.", "..pprr.rr..", ".e.rrrr.mm.", "eeerddrmppm", ".eeerre.ptp", "..eeeeeee..",
  ".qqqeeeqqq.", "..qqqqqqq..", "..qqqqqqq..", "...qqqqq...", "...qrrrq...", "....qqq....",
];
// The raincoat's front held out over the bunch, 11 × 13: only the tips of
// the flowers show over its edge, a hand holds it.
const COVER = [
  "..mm..rr...", ".mppmrrrrm.", ".pttprddrpm", "EEEEEEEEEE.", "EEFEEEEFEEs", "EEFEEEEFEEs", "EEEFEEEFEE.", "EEEFEEEFEE.", "EEEFEEEEFE.", "EEEEFEEEFE.", "EEEEFEEEFE.", "EEE.EEEEEE.", "E....EEE...",
];

// The card a child made, 12 × 11: a folded sheet (the back panel shows at
// the left), its drawing only a heart. 0 blank, 1 half the heart, 2 the
// heart, 3 the heart and a drawn stalk under it (done).
const cardArt = (stage) => {
  const g = grid(12, 11), [P, H, V] = pen(g);
  for (let y = 0; y < 11; y++) H(2, 11, y, "c");
  V(0, 1, 10, "C"); V(1, 1, 10, "C");
  const heart = [".rr.rr.", "rrrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."];
  heart.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "r" && (stage >= 2 || (stage === 1 && x <= 3))) P(3 + x, 1 + y, "r"); }));
  if (stage >= 3) { V(6, 7, 9, "e"); P(5, 8, "e"); P(7, 8, "e"); P(4, 9, "u"); P(8, 9, "u"); }
  return out(g);
};
const CARD = [0, 1, 2, 3].map(cardArt);
const CARD_DONE = 3;
// The card carried and given, 10 × 8 (small enough that no face is behind it),
// and its other half lying flat, 13 × 2 (in wind: the glass stands on it).
const CARD_HELD = ["Cccccccccc", "Cccrrcrrcc", "Ccrrrrrrrc", "Ccrrrrrrrc", "Cccrrrrrcc", "Ccccrrrccc", "Cccccrcccc", "Cccccccccc"];
const FLAT = ["ccccccccccccc", "CCCCCCCCCCCCC"];

// The child, 12 × 16, facing right. Frames: walk 0-3, jump 4, slip 5,
// stand 6, hold out 7 (both hands), reach up 8 (to pin the flower on),
// carry 9 and 10 (walking, both hands out).
const KID_TOP = ["...aaaaa....", "..aaaaaaa...", ".aaaaaaaaa..", ".aaaasssss..", ".aaassskss..", ".aasssssss..", "..asssssM...", "...sssss....", "..yyyyyy....", ".syyyyyys...", ".s.yyyy.s...", "...yyyy....."];
const KID_LEGS = [
  ["...uuuu.....", "..uu..uu....", ".ss....ss...", ".kk....kkk.."], ["...uuuu.....", "....uu......", "....ss......", "....kkk....."],
  ["...uuuu.....", "...uu.uu....", "..ss...ss...", "..kk...kkk.."], ["...uuuu.....", ".....uu.....", ".....ss.....", ".....kkk...."],
  ["..uu..uu....", ".ss....ss...", ".kk....kk...", "............"], [".uu....uu...", "uu......uu..", "ss......ss..", "kk......kk.."],
  ["...uuuu.....", "...u..u.....", "...s..s.....", "..kk..kk...."],
];
const KID_OUT = { 9: "..yyyyyyyyss", 10: "...yyyy....." };
const KID_ARMS = [
  {}, { 9: ".syyyyyys...", 10: "...yyyys...." }, {}, { 9: ".syyyyyys...", 10: "...yyyys...." },
  { 8: "s.yyyyyy.s..", 9: ".yyyyyyyy...", 10: "...yyyy....." }, { 9: "syyyyyyyys..", 10: "...yyyy....." }, {},
  KID_OUT, { 8: "..yyyyyyyyss", 9: "..yyyyyyy...", 10: "...yyyy....." }, KID_OUT, KID_OUT,
];
const KID_FEET = [0, 1, 2, 3, 4, 5, 6, 6, 6, 0, 1];
const KID = KID_ARMS.map((arms, i) => [...fr(KID_TOP, arms), ...KID_LEGS[KID_FEET[i]]]);
const K = { stand: 6, hold: 7, pin: 8, carry: 9 };
// The child on a stool at the table, 18 × 18: the arm is out to the card and
// the crayon's tip on its drawing (frames 0 to 2, higher and lower); the tip
// of the tongue is out.
const SIT_TOP = ["...aaaaa..........", "..aaaaaaa.........", ".aaaaaaaaa........", ".aaaasssss........", ".aaassskss........", ".aasssssss........", "..asssssMp........", "...sssss.p........", "..yyyyyyyy........", "..yyyyyyyy........"];
const SIT_LEGS = ["...yyyyy..........", "...yyyyy..........", "..uuuuuuu.........", "..uuuuuuuu........", "..zzzzz.uu........", "..z...z.uu........", "..z...z.ss........", "..z...z.kkk......."];
const SIT_ARM = [
  { 4: ".aaassskss......r.", 5: ".aasssssss.....r..", 6: "..asssssMp..ss....", 7: "...sssss.p.yys....", 8: "..yyyyyyyyyyy....." },
  { 6: "..asssssMp.....rr.", 7: "...sssss.p.ssrr...", 8: "..yyyyyyyyyys....." }, { 8: "..yyyyyyyyy...r...", 9: "..yyyyyyyyyyssrr.." },
];
const KIDSIT = SIT_ARM.map((arm) => [...fr(SIT_TOP, arm), ...SIT_LEGS]);

// The mother, 14 × 22, facing right: long hair, a teal dress. Frames: walk
// 0-3, jump 4, slip 5, stand 6, take 7 (an arm out), kneel 8, kneel with
// both hands out 9, carry 10 and 11 (walking, a hand out before her).
const MUM_TOP = [
  "....bbbbb.....", "...bbbbbbb....", "..bbbbbbbbb...", "..bbbbsssss...", "..bbbssskss...", "..bbbssssss...", "..bbbssssM....", "..bbb.ssss....",
  "..bbjjjssjj...", "...jjjjjjjj...", "..sjjjjjjjs...", "..s.jjjjj.s...", "..s.jjjjj.s...", "....JJJJJ.....", "...jjjjjjj....", "...jjjjjjj....",
  "..jjjjjjjjj...", "..jjjjjjjjj...",
];
const MUM_LEGS = [
  ["...ss..ss.....", "..ss....ss....", ".ss......ss...", ".kk......kkk.."], ["....ssss......", "....sss.......", "....ss........", "....kkk......."],
  ["...ss..ss.....", "...ss...ss....", "..ss.....ss...", "..kk.....kkk.."], ["....ssss......", ".....ss.......", ".....ss.......", ".....kkk......"],
  ["..ss...ss.....", ".ss.....ss....", ".kk......kk...", ".............."], [".ss......ss...", "ss........ss..", "kk........kk..", ".............."],
  ["....ss.ss.....", "....ss.ss.....", "....ss.ss.....", "....kk.kkk...."],
];
const MUM_OUT = { 10: "..sjjjjjjjjjss", 11: "..s.jjjjj.....", 12: "..s.jjjjj....." };
const MUM_ARMS = [
  {}, {}, {}, {},
  { 9: ".s.jjjjjj.s...", 10: ".sjjjjjjjjs...", 11: "....jjjjj.....", 12: "....jjjjj....." }, { 9: "sjjjjjjjjjjs..", 11: "....jjjjj.....", 12: "....jjjjj....." }, {},
  MUM_OUT, null, null, MUM_OUT, MUM_OUT,
];
const MUM_FEET = [0, 1, 2, 3, 4, 5, 6, 6, null, null, 0, 1];
const KNEELS = [
  ["...jjjjjjjj...", "..sjjjjjjjs...", "..s.jjjjjs....", "....JJJJJ....."], ["...jjjjjjjjj..", "...jjjjjjjjjss", "....jjjjjjjss.", "....JJJJJ....."],
].map((arms) => [...blank(14, 6), ...MUM_TOP.slice(0, 8), MUM_TOP[8], ...arms, "...jjjjjjjj...", ".jjjjjjjjjjj..", "kksssssjjjjj.."]);
const MUM = MUM_ARMS.map((arms, i) => (arms ? [...fr(MUM_TOP, arms), ...MUM_LEGS[MUM_FEET[i]]] : KNEELS[i - 8]));
const M = { stand: 6, take: 7, kneel: 8, reach: 9, carry: 10 };
const KNEEL_DY = 12; // px her head comes down when she kneels

// The grown child, 12 × 20, facing right: short hair, a plum jumper. Frames:
// walk 0-3, jump 4, slip 5, stand 6, hold out 7, carry 8 and 9.
const GR_TOP = ["....kkkkk...", "...kkkkkkk..", "...kksssss..", "...ksssskss.", "...kssssss..", "....ssssM...", ".....sss....", "...ffffff...", "..ffffffff..", "..ffffffff..", "..sffffffs..", "..sffffff...", "...ffffff...", "...uuuuuu..."];
const GR_LEGS = [
  ["...uu..uu...", "..uu....uu..", "..uu....uu..", "..uu....uu..", ".uu......uu.", ".kk......kkk"],
  ["....uuuu....", "....uuu.....", "....uu......", "....uu......", "....uu......", "....kkk....."],
  ["...uu..uu...", "...uu...uu..", "...uu...uu..", "..uu.....uu.", "..uu.....uu.", "..kk.....kkk"],
  ["....uuuu....", ".....uu.....", ".....uu.....", ".....uu.....", ".....uu.....", ".....kkk...."],
  ["..uu...uu...", ".uu.....uu..", ".uu.....uu..", ".kk......kk.", "............", "............"],
  [".uu......uu.", "uu........uu", "uu........uu", "kk........kk", "............", "............"],
  ["...uu..uu...", "...uu..uu...", "...uu..uu...", "...uu..uu...", "...uu..uu...", "..kkk..kkk.."],
];
const GR_OUT = { 9: "..ffffffffss", 10: "..sffffff..." };
const GR_ARMS = [{}, {}, {}, {}, { 8: ".sffffffffs.", 9: "..ffffffff..", 10: "...ffffff..." }, { 9: "sffffffffffs", 10: "...ffffff..." }, {}, GR_OUT, GR_OUT, GR_OUT];
const GR_FEET = [0, 1, 2, 3, 4, 5, 6, 6, 0, 1];
const GROWN = GR_ARMS.map((arms, i) => [...fr(GR_TOP, arms), ...GR_LEGS[GR_FEET[i]]]);
const G = { stand: 6, hold: 7, carry: 8 };
// The same in a raincoat to the knee, its hood up.
const HOOD = ["....EEEE....", "..EEEEEEEE..", ".EEEFssss...", ".EEEFssks...", ".EEEFssss...", "..EEFssM....", "..EEEss....."];
const COAT_SKIRT = ["..EEEEEEEE..", "..EEEEEFEE..", "..EEEEEFEE..", ".EEEEEEFEEE."];
const COATED = GROWN.map((f) => f.map((r, y) => HOOD[y] || (y < 13 ? r.replace(/f/g, "E") : COAT_SKIRT[y - 13] || r)));

// The family at the table: busts 9 × 11 (head and shoulders), H hair, C top.
const BUST_SHORT = ["..HHHHH..", ".HHHHHHH.", ".HsssssH.", ".sksssks.", ".sssssss.", "..sPPPs..", "...sss...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC", "CCCCCCCCC"];
const BUST_LONG = ["..HHHHH..", ".HHHHHHH.", "HHsssssHH", "HsksssksH", "HsssssssH", "HHsPPPsHH", "HH.sss.HH", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC", "CCCCCCCCC"];
const BUST_KID = [".........", ".........", "..HHHHH..", ".HHHHHHH.", ".HsssssH.", ".sksssks.", ".ssPPPss.", "...sss...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC"];
const CHAIR = [".zzzzzzz.", ".z.....z.", ".zzzzzzz.", ".z.....z.", ".zzzzzzz.", ".z.....z.", ".z.....z.", ".z.....z.", ".z.....z."];
// Who sits, left to right: another grown-up, the child, the chair kept free
// for the grown child, and the mother at the end where the flowers arrive.
const SEATS = [
  { who: "other", bust: BUST_SHORT, map: { H: "k", C: "x" }, x: 1 }, { who: "child", bust: BUST_KID, map: { H: "a", C: "y" }, x: 11 },
  { who: "grown", bust: BUST_SHORT, map: { H: "k", C: "f" }, x: 32 }, { who: "mother", bust: BUST_LONG, map: { H: "b", C: "j" }, x: 42 },
];
// Who else is there differs from one window of the show to the next (kin):
// 0 a grown-up, 1 a second child. No family is the family.
const KIN = [SEATS[0], { who: "other", bust: BUST_KID, map: { H: "k", C: "r" }, x: 1 }];
const PLATE = [".ZcZ.", "iiiii"];
const VASE_X = 21, BUNCH_X = 52; // on the table (art px): the carnation's place in the middle, the bunch beside the mother
const CUT = 10; // the shorter table leaves out its left end and who sits there
// The table, 64 × 19: the chairs' backs, the busts, a pale striped cloth,
// legs. Frames: 0 three at the table and the empty chair, 1 the mother holds
// the bunch, 2 all four, the bunch in a jug.
function tableArt(f, cut = 0, kin = 0) {
  const W = 64 - cut, taken = f === 2, seats = [KIN[kin], ...SEATS.slice(1)];
  let g = blank(W, 19);
  for (const q of seats) { const on = q.who !== "grown" || taken; g = stamp(g, on ? tint([q.bust], q.map, true)[0] : CHAIR, q.x - cut, on ? 0 : 2); }
  if (f === 1) g = dots(stamp(g, BUNCH.slice(0, 10), BUNCH_X - cut, 1), [[BUNCH_X - cut, 9, "s"], [BUNCH_X - cut + 1, 9, "s"], [BUNCH_X - cut - 1, 10, "j"], [BUNCH_X - cut, 10, "j"]]);
  if (f === 2) g = stamp(g, [...BUNCH.slice(0, 8), "..hhhhhhh..", "..ihhhhhi..", "..iiiiiii.."], BUNCH_X - cut, 0);
  g = stamp(g, ["w".repeat(W), "w".repeat(W)], 0, 11);
  const cloth = (row) => Array.from({ length: W - 2 }, (_, i) => (row === 2 && i % 6 > 3 ? "." : i % 6 === 1 || i % 6 === 2 ? "D" : "g")).join("");
  g = stamp(g, [0, 1, 2].map(cloth), 1, 13);
  for (const x of [4, W - 6]) g = stamp(g, Array(3).fill("zz"), x, 16);
  for (const q of SEATS) if (q.who !== "grown" || taken) g = stamp(g, PLATE, q.x + 2 - cut, 10);
  return g;
}
const TABLE = [0, 1].flatMap((kin) => [0, 1, 2].map((f) => tableArt(f, 0, kin))), TABLE_SHORT = [0, 1, 2].map((f) => tableArt(f, CUT));
const tableFrame = (D, f = D.f) => (D.v === 2 ? f : f + 3 * (D.kin || 0)); // the short table leaves that seat out
const SERVED = 0, HANDED = 1, SEATED = 2;

// The table the child draws at, 28 × 7, and the shelf unit, 30 × 9.
const DESK = ["Z".repeat(28), "z".repeat(28), ...Array(5).fill(".zz......................zz.")];
const SHELF = [
  "Z".repeat(30), "z".repeat(30), "z.rr.uu.ee.ff..........yy....z", "z.rr.uu.ee.ff...ZZZZ...yy....z", "z.rr.uu.ee.ff...ZZZZ...yy....z",
  "z".repeat(30), "Z".repeat(30), "zz..........................zz", "zz..........................zz",
];

// The window, 18 × 16: a pale frame, four panes between drawn curtains. The
// panes' colour is the time of day's (day, low: dawn and dusk, night), dull
// under a covered sky; on it what the weather shows. Sun, moon and stars only
// in a sky that is clear or partly cloudy.
const TIMES = ["day", "low", "night"], VIEWS = ["clear", "partly", "cloudy", "rain", "snow", "fog", "wind"];
const SKIES = TIMES.flatMap((t) => VIEWS.map((v) => `${t}-${v}`));
const OPEN_SKY = ["clear", "partly", "wind"];
const PANES = { day: { open: "v", dull: "x" }, low: { open: "Q", dull: "R" }, night: { open: "N", dull: "B" } };
function windowArt(name) {
  const [t, v] = name.split("-"), g = grid(14, 15), [P, H, V] = pen(g), open = OPEN_SKY.includes(v), bg = PANES[t][open ? "open" : "dull"];
  for (let y = 1; y < 13; y++) H(1, 12, y, bg);
  if (open && t === "low") { H(1, 12, 6, "m"); for (let y = 8; y <= 10; y++) H(1, 12, y, "O"); if (v !== "wind") { H(8, 11, 9, "y"); H(8, 11, 10, "y"); } }
  if (open) { H(1, 12, 11, t === "night" ? "G" : "e"); H(1, 12, 12, "G"); }
  if (v === "clear" || v === "partly") {
    if (t === "day") for (const y of [2, 3, 4]) H(9, 11, y, "y");
    if (t === "night") { H(9, 10, 2, "y"); H(9, 9, 3, "y"); H(9, 9, 4, "y"); H(9, 10, 5, "y"); P(3, 3, "n"); if (v === "clear") { P(5, 5, "n"); P(2, 9, "n"); P(10, 9, "n"); } }
  }
  const cloud = (x, y, ch) => { H(x + 1, x + 2, y, ch); H(x, x + 4, y + 1, ch); };
  if (v === "partly") cloud(1, 4, t === "night" ? "x" : t === "low" ? "W" : "w");
  if (v === "cloudy") { const ch = t === "night" ? "x" : "W"; H(1, 12, 1, ch); H(1, 12, 2, ch); H(1, 4, 3, ch); H(8, 12, 3, ch); H(9, 11, 4, ch); } // one low bank, behind the bars
  if (v === "rain") for (const [x, y] of [[2, 2], [5, 4], [9, 3], [11, 5], [3, 9], [8, 10], [10, 9], [5, 11]]) V(x, y - 1, y, "g");
  if (v === "snow") { for (const [x, y] of [[3, 2], [10, 4], [4, 9], [9, 10]]) P(x, y, "g"); H(1, 12, 12, "n"); H(2, 4, 11, "n"); H(9, 11, 11, "n"); }
  if (v === "fog") for (const y of [3, 5, 9, 11]) H(y % 4 === 1 ? 1 : 3, y % 4 === 1 ? 9 : 12, y, t === "night" ? "x" : "w");
  if (v === "wind") for (const [x, y] of [[3, 3], [8, 2], [10, 5], [2, 9], [9, 9], [4, 5]]) { H(x, x + 1, y, "L"); P(x - 1, y + 1, "L"); }
  H(0, 13, 0, "w"); H(0, 13, 13, "w"); H(0, 13, 14, "Z"); V(0, 0, 13, "w"); V(13, 0, 13, "w"); V(6, 1, 12, "w"); V(7, 1, 12, "w"); H(1, 12, 7, "w");
  // the curtains, tied back at the sill's height, under their rod
  let rows = stamp(blank(18, 16), out(g), 2, 1);
  const drape = ["fff", "fff", "fff", "fff", "fff", "fff", "ff.", "ff.", "yy.", "ff.", "ff.", "fff", "fff", "fff", "fff"];
  rows = stamp(stamp(rows, drape, 0, 1), mirror(drape), 15, 1);
  return stamp(rows, ["z".repeat(18)], 0, 0);
}
const WINDOW = SKIES.map(windowArt);

// The garden: a tree, 20 × 28 (three rounds of leaves, light on the top left),
// and the grass under the table, 54 × 4.
const TREE = (() => {
  const g = grid(20, 28), [P, H, V] = pen(g);
  for (let y = 16; y < 28; y++) H(9, 11, y, y % 5 === 2 ? "a" : "z");
  P(8, 27, "z"); P(12, 27, "z"); P(7, 17, "z"); P(8, 18, "z"); P(13, 16, "z"); P(12, 17, "z");
  for (const [cx, cy, r] of [[5, 12, 5], [14, 12, 5], [10, 6, 6]]) for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
    const q = (x - cx) ** 2 + (y - cy) ** 2;
    if (q <= r * r + 1) P(x, y, (x - cx) + (y - cy) > r * 0.75 ? "G" : (x - cx) + (y - cy) < -r * 0.6 && (x + y) % 3 ? "L" : "e");
  }
  return out(g);
})();
const GRASS = [[..."..e...e..e.....e...e.."], [..."e.e.L.e.Le..e.L.e.Le.e"], [..."eLeeeeeLeeeeLeeeeeLeee"], [..."GeGeGGeGeGGeGeGeGGeGeG"]].map((r) => Array.from({ length: 54 }, (_, i) => r[i % 22]).join(""));
const HEART = [".r.r.", "rrrrr", "rrrrr", ".rrr.", "..r.."];

const art = (frames, o) => ({ frames, pal: MD_PAL, ...o });
const PEOPLE = { child: KID, mother: MUM, grown: GROWN, coated: COATED };
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, f]) => [[k, art(f)], [`${k}Snow`, art(snowTop(f, { rel: true }), { ring: false })]])),
  childsit: art(KIDSIT), card: art(CARD), held: art([CARD_HELD]), flat: art([FLAT]), flower: art([FLOWER]), vase: art([VASE]), pin: art([PIN]), bunch: art([BUNCH]), cover: art([COVER]),
  table: art(TABLE), short: art(TABLE_SHORT), desk: art([DESK]), shelf: art([SHELF]), window: art(WINDOW), tree: art([TREE]), grass: art([GRASS]), heart: art([HEART]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it)
// → { scene, lamp (the room's lamp), sky (the window's frame name), garden
// (the table outdoors), windy (the glass stands on the card's other half),
// coat (the bunch arrives under it), card (the card's stage on the shelf) }.
const SCENE_NAMES = ["still", "finish", "give", "meal", "shelf"];
const BY_CELL = ["still", "finish", "give", "meal", "shelf", "shelf"];
function skyOf(ctx) {
  const f = ctx.family, p = ctx.phase, time = p === "night" ? "night" : p === "dawn" || p === "dusk" ? "low" : "day";
  const view = f === "rain" || f === "storm" ? "rain" : f === "snow" || f === "fog" ? f : windOf(ctx) >= 2 ? "wind" : f === "clear" || f === "partly" ? f : "cloudy";
  return `${time}-${view}`;
}
function plan(ctx) {
  const scene = BY_CELL[cell(ctx)], f = ctx.family, windy = windOf(ctx) >= 2;
  return {
    scene,
    lamp: evening(ctx),
    sky: skyOf(ctx),
    garden: scene === "meal" && (f === "clear" || f === "partly") && !windy && ["mild", "warm", "hot"].includes(ctx.band),
    windy,
    coat: f === "rain" || f === "storm" || f === "snow",
    card: scene === "still" ? 0 : CARD_DONE,
  };
}

// ---- the scenery
// Each thing on its card, the window (or the tree) left of it. D.v: the
// layout, 0 with the window, 1 without it, 2 the shorter table without it.
const WIN_GAP = 4, GIVER_W = 22; // px kept free right of the table for who brings the bunch
const leftOf = (S, D) => (D.v ? 0 : (D.garden ? S.tree.w : S.window.w) + WIN_GAP);
function roomHtml(S, D, h) {
  if (D.v) return "";
  if (D.garden) return frameHtml(S.tree, 0, 0, h - S.tree.h, { attrs: 'data-md="tree"' });
  return frameHtml(S.window, SKIES.indexOf(D.sky), 0, Math.max(0, h - S.window.h - 14), { attrs: `data-md="window" data-sky="${D.sky}"` });
}
// The card and the glass on a top (its left x, its y, px). In wind the card
// stands open, its other half lying flat, and the glass stands on that half.
const CARD_X = 4, VASE_AT = 34;
function onTop(S, D, x, y, frame) {
  return (D.windy ? frameHtml(S.flat, 0, x + CARD_X + S.card.w - 4, y - S.flat.h, { attrs: 'data-md="flat"' }) : "")
    + frameHtml(S.card, frame, x + CARD_X, y - S.card.h, { attrs: `data-md="card" data-frame="${frame}"` })
    + frameHtml(S.vase, 0, x + VASE_AT, y - S.vase.h - (D.windy ? 2 : 0), { attrs: 'data-md="vase"' });
}
const SHAPES = {
  desk(S, D) {
    const h = S.vase.h + S.desk.h, x = leftOf(S, D), T = x + 20;
    return {
      w: T + S.desk.w + 2, h,
      html: () => roomHtml(S, D, h) + frameHtml(S.desk, 0, T, h - S.desk.h, { attrs: 'data-md="desk"' })
        + onTop(S, D, T, h - S.desk.h + 2, D.card)
        + frameHtml(S.childsit, D.arm, x, h - S.childsit.h, { attrs: 'data-md="childsit"' }),
    };
  },
  shelf(S, D) { // D.room: px kept free right of it for who comes to look
    const h = S.vase.h + S.shelf.h, x = leftOf(S, D);
    return {
      w: x + S.shelf.w + D.room, h,
      html: () => roomHtml(S, D, h) + frameHtml(S.shelf, 0, x, h - S.shelf.h, { attrs: 'data-md="shelf"' }) + onTop(S, D, x, h - S.shelf.h + 2, D.card),
    };
  },
  table(S, D) {
    // the glass stands on the table's top (art row 11), so it rises over the heads
    const T = D.v === 2 ? S.short : S.table, h = T.h + S.vase.h - 24, x = leftOf(S, D), y = h - T.h;
    return {
      w: x + T.w + GIVER_W, h,
      html: () => roomHtml(S, D, h)
        + (D.garden ? frameHtml(S.grass, 0, x + (T.w - S.grass.w) / 2, h - S.grass.h, { attrs: 'data-md="grass"' }) : "")
        + frameHtml(T, tableFrame(D), x, y, { attrs: `data-md="table" data-frame="${D.f}"` })
        + frameHtml(S.vase, 0, x + 2 * (VASE_X - (D.v === 2 ? CUT : 0)), y + 24 - S.vase.h, { attrs: 'data-md="vase"' }),
    };
  },
};
const LAYOUTS = { desk: [0, 1], shelf: [0, 1], table: [0, 1, 2] }, INSET = 4;
// What flutters in the wind (the card on a top, or in a hand): a small skew
// about its left edge, for as long as it is there; its beat is the page's
// clock, so a card drawn anew goes on where the old one was.
const flutter = (run, el, ctx) => {
  const w = windOf(ctx);
  if (!el || w < 2) return;
  el.style.transformOrigin = "0 100%";
  const a = run.fx(el, [{ transform: "skewY(-5deg)" }, { transform: "skewY(5deg)" }], { duration: w > 2 ? 260 : 420, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  a.startTime = 0;
};
// The scene's one thing on its card, the others gone; its data as the plan
// says now. Its card scrolled out of view (no box): it goes, and a card in
// view is chosen; the same when it must keep more or less room free. → the
// decoration, or null (no card wide enough).
function scenery(run, id, data = {}) {
  const W = run.md, S = sprites();
  for (const k of Object.keys(SHAPES)) if (W[k] && (k !== id || W[k].dead || W[k].data.room !== data.room || !firstBox(W[k]))) { if (!W[k].dead) DECOR.retire(W[k]); delete W[k]; }
  if (!id) return null;
  if (W[id]) {
    Object.assign(W[id].data, data);
    DECOR.redraw(W[id]);
    return W[id];
  }
  const all = DECOR.forDecor(run.owner);
  for (const v of LAYOUTS[id]) {
    const D = { arm: 0, f: 0, ...data, v }, size = SHAPES[id](S, D), box = { w: size.w, h: size.h };
    const c = blankFirst(byTop(all, (k) => k.width >= size.w + 2 * INSET), { w: box.w, up: box.h - 2 })[0];
    if (!c) continue;
    return (W[id] = run.decorate({
      id, zone: "centre-top", at: 0.4, ...box, inset: INSET, sink: 2, data: { ...D, el: c.el }, pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
      draw(b) {
        const lamp = b.data.lamp ? steadyGlowHtml(Math.min(90, b.h + 20), (b.w - (b.data.room || 0)) / 2 + 16, b.h / 2 + 6, { attrs: 'data-md="lamp"' }) : "";
        b.el.innerHTML = lamp + SHAPES[id](S, b.data).html();
        if (b.data.windy) flutter(run, b.el.querySelector('[data-md="card"]'), run.ctx());
      },
      grow: fadeIn, leave: fadeOut,
    }));
  }
  return null;
}
const part = (d, name) => { const b = firstBox(d); return b ? b.el.querySelector(`[data-md="${name}"]`) : null; };
// A heart over someone, in their own picture (it goes with them on a scroll),
// a little behind, clear of the flower before them.
const heartOver = (run, a, y = 10) => rise(run, a.el, sprites().heart, a.w / 2 - a.d * 12, y, { dx: 0, up: 16, ms: 2200, cls: "md-heart" });

// ---- the people
// name: the actor's on the stage; umbrella: the shaft ends in the hand away from the one they face, beside
// the head; mouth, brow: where breath and sweat start.
const FIT = {
  child: { name: "child", umbrella: [-17, -12], mouth: [6, 14], brow: [4, 8], glow: 60 }, mother: { name: "mother", umbrella: [-15, -10], mouth: [6, 14], brow: [6, 8], glow: 80 },
  grown: { name: "grown", mouth: [6, 12], brow: [4, 6], glow: 80 },
};
const cast = (run, C, look, who, coat) => {
  const f = FIT[who], mouth = [...f.mouth], brow = [...f.brow], sheet = coat ? "coated" : who, S = sprites();
  const a = C.actor(S[sheet], f.name, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: S[`${sheet}Snow`] }, glow: f.glow, mouth, brow }) });
  return Object.assign(a, { mouth, brow });
};
// She kneels down to the child (reach: both hands out) or stands up again:
// her umbrella, breath and sweat come down with her head.
function kneel(C, a, frame, d) {
  const down = frame === M.kneel || frame === M.reach, dy = (down ? KNEEL_DY : 0) - (a.dy || 0), u = a.el.querySelector('[data-look="umbrella"]');
  a.dy = down ? KNEEL_DY : 0;
  a.mouth[1] += dy;
  a.brow[1] += dy;
  if (u) u.style.top = `${FIT.mother.umbrella[1] + a.dy}px`;
  C.pose(a, frame, d);
}
// A picture in a hand: its grip (art px of the picture) on the hand (art px
// of the figure); behind: drawn behind the body. → the picture.
const HOLDS = {
  childCard: ["held", [11, 9], [0, 3], "card"], childBack: ["flower", [1, 10], [5, 18], "flower", true], childOut: ["flower", [12, 9], [5, 20], "flower"],
  kneelCard: ["held", [-3, 14], [0, 0], "card"], kneelFlower: ["flower", [14, 15], [5, 20], "flower"], kneelPin: ["pin", [8, 15], [0, 0], "pin"],
  standCard: ["held", [-2, 10], [0, 0], "card"], standFlower: ["flower", [13, 10], [5, 16], "flower"], standPin: ["pin", [6, 8], [0, 0], "pin"],
  grownBunch: ["bunch", [11, 9], [0, 7], "bunch"], grownCover: ["cover", [8, 4], [0, 0], "coat"], motherBunch: ["bunch", [13, 10], [1, 8], "bunch"],
};
function hold(run, ctx, a, how) {
  const [sp, hand, grip, look, behind] = HOLDS[how];
  propDrop(a, look);
  const img = run.wear(a.el, sprites()[sp], 2 * (hand[0] - grip[0]), 2 * (hand[1] - grip[1]), look);
  if (behind) a.el.fl.insertBefore(img, a.el.fl.firstChild);
  if (sp === "held") flutter(run, img, ctx);
  return img;
}
// A leg along card c, or the bottom of the screen (no card for the scene);
// a card for a scene of people alone: room for the tallest there, need px wide.
const legAlong = (c) => ({ c, x0: c.l + 14, x1: c.r - 14, y: c.top - (c.cap ? 2 : 0) });
const legOf = (run, el, room) => { const c = DECOR.forPass(run.owner).find((k) => k.el === el && k.room >= room); return c ? legAlong(c) : null; };
const PEOPLE_ROOM = 62;
function openLeg(run, need) {
  const c = blankFirst(byTop(DECOR.forPass(run.owner), (k) => k.width >= need && k.room >= PEOPLE_ROOM), { w: need, up: PEOPLE_ROOM })[0];
  return c ? legAlong(c) : null;
}
const pace = (look, speed) => { const k = look.hurry ? LOOKS.HURRY : 1; return { speed: speed * k, cycle: 480 / k, stand: K.stand }; };
// Come in and walk to x: dropped onto the card at `from`, or, along the
// bottom, in from past the edge; and off again the way d.
const come = async (C, L, a, from, x) => {
  const d = Math.sign(x - from) || 1;
  if (L.c) { if (!(await C.drop(a, L, from, d))) return false; } else C.place(a, from, L.y, d);
  return C.walk(a, L, x);
};
const go = async (C, L, a, d) => (await C.walk(a, L, d > 0 ? L.x1 : L.x0)) && (!L.c || C.exit(a, d));
const then = (C, ms, f) => C.wait(ms).then((ok) => ok && f());
// Along the bottom of the screen, one after the other (no card for the scene).
const passBy = (run, look, people) => castPass(run, { legs: null, ...pace(look, 60) }, async (C) => {
  const list = people(C), ms = Math.max(5000, Math.min(16000, (innerWidth / 60) * 1000)) / (look.hurry ? LOOKS.HURRY : 1);
  await Promise.all(list.map((a, i) => then(C, i * 700, () => C.stroll(a, -1, ms))));
});

// ---- the scenes
// Where people stand to look at the shelf (px from its right side), one
// behind the other, none on top of another; the room its card needs for n.
const BESIDE = 18, NEXT = 30, roomFor = (n) => BESIDE + NEXT * (n - 1) + 14;
// To the shelf and away: they walk up beside it, look (a heart: together),
// and go the way they came. No room for them on the shelf's card, or no
// shelf: along the bottom.
async function visit(run, ctx, p, who) {
  const together = who.length > 1, room = roomFor(who.length), d = scenery(run, "shelf", { ...p, room });
  if (d && (!(await run.sleep(2200)) || !(await run.settle(1500)))) return;
  const box = firstBox(d), leg = box && legOf(run, box.card.el, 46);
  if (d && !box) return void (await run.sleep(300));
  if (!leg) {
    const look = LOOKS.of(ctx);
    return passBy(run, look, (C) => who.map((w, i) => {
      const a = cast(run, C, look, w);
      if (d) return a; // the card and the carnation are on the shelf
      if (!i && together) { hold(run, ctx, a, "standCard"); hold(run, ctx, a, "standFlower"); a.carry = M.carry; } else if (!i) { hold(run, ctx, a, "childOut"); a.carry = K.carry; }
      return a;
    }));
  }
  const look = LOOKS.of(ctx, { indoor: true });
  await castPass(run, { side: -1, legs: [leg], ...pace(look, together ? 40 : 26) }, async (C) => {
    const list = who.map((w) => cast(run, C, look, w)), on = (x) => Math.min(leg.x1, x), spots = who.map((_, i) => on(box.x + box.w - room + BESIDE + NEXT * i));
    for (let i = 0; i < list.length; i++) if (!(await come(C, leg, list[i], on(spots[i] + 60), spots[i]))) return;
    if (!(await C.hold(list.map((a) => [a, K.stand, -1]), together ? 1200 : 2800))) return;
    if (together) {
      heartOver(run, list[0]);
      if (!(await C.hold([[list[0], M.take, -1], [list[1], K.stand, -1]], 2600))) return;
    }
    await Promise.all(list.map((a, i) => then(C, (list.length - 1 - i) * 500, () => go(C, leg, a, 1))));
  });
  await run.sleep(1500);
}
// The small hours: the blank card and the carnation; the child comes quietly to look.
const still = (run, ctx, p) => visit(run, ctx, p, ["child"]);
// Dusk and the evening: the card and the carnation; the mother and the child come to look.
const shelf = (run, ctx, p) => visit(run, ctx, p, ["mother", "child"]);

// Dawn: the child draws the heart; the card done, a heart rises.
async function finish(run, ctx, p) {
  const d = scenery(run, "desk", { ...p, card: 0 });
  if (!d) {
    const look = LOOKS.of(ctx);
    return passBy(run, look, (C) => { const a = cast(run, C, look, "child"); hold(run, ctx, a, "childCard"); a.carry = K.carry; return [a]; });
  }
  if (!(await run.sleep(1000))) return;
  for (let i = 1; i <= 18; i++) {
    if (!firstBox(d)) return void (await run.sleep(300)); // its card is gone from view
    Object.assign(d.data, { arm: i % 3, card: Math.min(CARD_DONE, Math.floor(i / 6)) });
    DECOR.redraw(d);
    if (!(await run.sleep(420))) return;
  }
  const box = firstBox(d), c = part(d, "card");
  if (box && c) rise(run, box.el, sprites().heart, parseFloat(c.style.left) + sprites().card.w / 2, parseFloat(c.style.top), { dx: 0, up: 16, ms: 2200, cls: "md-heart" });
  await run.sleep(3000);
}

// The morning: the child gives the card, then the carnation, handed or (every
// other time this date has seen it given) pinned on. d: the way the child
// faces; they change sides each time.
const APART = 46; // px between them: the card fits, and both faces are free
async function give(run, ctx) {
  scenery(run, null);
  const look = LOOKS.of(ctx), D = diaryOf(run, "mdDate"), given = D.st.given || 0, pinned = given % 2 === 1, d = (run.md.side = -(run.md.side || -1));
  const L = openLeg(run, 128) || { c: null, x0: -30, x1: innerWidth + 30, y: innerHeight - 2 };
  await castPass(run, { side: d, legs: L.c ? [L] : null, ...pace(look, 54) }, async (C) => {
    const mum = cast(run, C, look, "mother"), kid = cast(run, C, look, "child"), start = d > 0 ? L.x0 : L.x1, end = d > 0 ? L.x1 : L.x0, on = (x) => Math.max(L.x0, Math.min(L.x1, x));
    const kx = Math.round(L.c ? (L.x0 + L.x1) / 2 - (d * APART) / 2 : start + d * Math.min(260, innerWidth * 0.45)), mx = kx + d * APART;
    kid.carry = K.carry;
    hold(run, ctx, kid, "childCard");
    if (look.acc !== "umbrella") hold(run, ctx, kid, "childBack"); // under the umbrella there is no seeing it
    // she is there first; the child comes up to her
    if (!(await come(C, L, mum, L.c ? on(mx + d * 60) : start, mx))) return;
    C.pose(mum, M.stand, -d);
    if (!(await come(C, L, kid, L.c ? on(kx - d * 110) : start, kx))) return;
    C.pose(kid, K.hold, d);
    kneel(C, mum, M.reach, -d);
    if (!(await C.wait(1900))) return;
    propDrop(kid, "card");
    hold(run, ctx, mum, "kneelCard");
    kneel(C, mum, M.kneel, -d);
    nod(run, mum, 700);
    if (!(await C.hold([[kid, K.stand, d]], 1500))) return;
    // the carnation from behind the back
    hold(run, ctx, kid, "childOut");
    C.pose(kid, K.hold, d);
    if (!(await C.wait(900))) return;
    if (!pinned) kneel(C, mum, M.reach, -d); // and both hands stay out: the flower is taken in them
    if (!(await C.wait(1500))) return;
    if (pinned) {
      C.pose(kid, K.pin, d);
      if (!(await C.move(kid.el, [C.at(kid, kx, L.y), C.at(kid, kx + d * 12, L.y)], 350))) return;
      kid.x = kx + d * 12;
    }
    propDrop(kid, "flower");
    hold(run, ctx, mum, pinned ? "kneelPin" : "kneelFlower");
    diaryMark(D, "given", given + 1);
    if (!(await C.wait(pinned ? 700 : 300))) return;
    C.pose(kid, K.stand, d);
    heartOver(run, mum, 10 + KNEEL_DY);
    if (!(await C.wait(3000))) return;
    // up, and off together: the card under her arm
    hold(run, ctx, mum, "standCard");
    hold(run, ctx, mum, pinned ? "standPin" : "standFlower");
    kneel(C, mum, pinned ? M.stand : M.take, -d);
    if (!pinned) mum.carry = M.carry;
    kid.carry = null;
    if (!(await C.wait(500))) return;
    if (L.c) await Promise.all([go(C, L, mum, d), then(C, 500, () => go(C, L, kid, d))]);
    else await Promise.all([go(C, L, kid, -d), then(C, 500, () => go(C, L, mum, -d))]);
  });
  await run.sleep(1200);
}

// The table to frame f: the picture as it was fades out over the new one, so
// nobody else at the table goes pale meanwhile.
async function tableTo(run, d, f, ms = 600) {
  if (!d || d.dead || d.data.f === f) return;
  const S = sprites(), was = d.data.f, T = d.data.v === 2 ? S.short : S.table;
  setDecor(d, "f", f);
  const t = part(d, "table");
  if (!t) return;
  const old = frameEl(T, tableFrame(d.data, was), parseFloat(t.style.left), parseFloat(t.style.top));
  t.after(old);
  await run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished.catch(() => {});
  old.remove();
}
// The afternoon: the family at the table; the grown child arrives with the
// bunch, gives it to the mother and sits down.
async function meal(run, ctx, p) {
  const D = diaryOf(run, "mdDate"), kin = run.md.kin != null ? run.md.kin : (run.md.kin = D.st.kin || 0);
  const d = scenery(run, "table", { ...p, kin }), look = LOOKS.of(ctx);
  if (d) diaryMark(D, "kin", 1 - kin); // the next window seats somebody else there
  if (!d) return bring(run, ctx, p, look);
  await tableTo(run, d, SERVED, 800);
  if (!(await run.sleep(2000)) || !(await run.settle(1500))) return;
  const box = firstBox(d), leg = box && legOf(run, box.card.el, 50);
  if (!box) return void (await run.sleep(300));
  // no room on the table's card: the grown child is seen on the way there,
  // and nobody has the flowers at the table yet
  if (!leg) return passBy(run, look, (C) => [carrying(run, ctx, C, look, p)]);
  await castPass(run, { side: -1, legs: [leg], ...pace(look, p.coat ? 36 : 52) }, async (C) => {
    const a = carrying(run, ctx, C, look, p), x = Math.min(leg.x1 + 2, box.x + box.w - GIVER_W + 12);
    if (!(await come(C, leg, a, Math.max(x, Math.min(leg.x1, x + 110)), x))) return;
    if (!p.garden) LOOKS.inside(a.el); // the table is indoors: the snow and the breath stay outside
    if (p.coat) { if (!(await C.hold([[a, G.hold, -1]], 1500))) return; hold(run, ctx, a, "grownBunch"); propDrop(a, "coat"); }
    if (!(await C.hold([[a, G.hold, -1]], 2600))) return;
    propDrop(a, "bunch");
    C.pose(a, G.stand, -1);
    setDecor(d, "f", HANDED); // where it was held out
    const b = firstBox(d), t = part(d, "table");
    if (b && t) rise(run, b.el, sprites().heart, parseFloat(t.style.left) + 2 * (SEATS[3].x + 5 - (d.data.v === 2 ? CUT : 0)), parseFloat(t.style.top), { dx: 0, up: 14, ms: 2200, cls: "md-heart" });
    if (!(await C.wait(2400))) return;
    await Promise.all([C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600), tableTo(run, d, SEATED)]); // sits down on the free chair
  });
  if (run.dead) return;
  if (d.data.f === SERVED) return void (await run.sleep(300)); // halted (a scroll) before anything was handed over
  await tableTo(run, d, SEATED);
  await run.sleep(3500);
}
// The grown child, the bunch in the hand or under the coat.
function carrying(run, ctx, C, look, p) {
  const a = cast(run, C, look, "grown", p.coat);
  hold(run, ctx, a, p.coat ? "grownCover" : "grownBunch");
  a.carry = G.carry;
  return a;
}
// No card for the table: the grown child gives the mother the bunch at the bottom of the screen.
async function bring(run, ctx, p, look) {
  const L = { c: null, x0: -30, x1: innerWidth + 30, y: innerHeight - 2 }, x = Math.round(Math.min(280, innerWidth * 0.55));
  await castPass(run, { legs: null, ...pace(look, 54) }, async (C) => {
    const mum = cast(run, C, look, "mother"), a = carrying(run, ctx, C, look, p);
    if (!(await come(C, L, mum, L.x0, x))) return;
    C.pose(mum, M.stand, -1);
    if (!(await come(C, L, a, L.x0, x - 44))) return;
    if (p.coat) { if (!(await C.hold([[a, G.hold, 1]], 1200))) return; hold(run, ctx, a, "grownBunch"); propDrop(a, "coat"); }
    if (!(await C.hold([[a, G.hold, 1], [mum, M.take, -1]], 2400))) return;
    propDrop(a, "bunch");
    hold(run, ctx, mum, "motherBunch");
    heartOver(run, mum);
    if (!(await C.hold([[a, G.stand, 1]], 2600))) return;
    a.carry = null;
    mum.carry = M.carry;
    await Promise.all([go(C, L, a, -1), then(C, 700, () => go(C, L, mum, -1))]);
  });
  await run.sleep(1200);
}
const SCENES = { still, finish, give, meal, shelf };

// ---- one sequence
async function mothersDay(run, ctx) {
  run.md = run.md || {};
  if (!(await run.settle(1500))) return;
  // after a scroll the cards' things come back a moment later: measured anew
  for (let i = 0; i < 12 && DECOR.on && DECOR.state !== "shown"; i++) if (!(await run.sleep(100))) return;
  const p = plan(ctx);
  await SCENES[p.scene](run, ctx, p);
}

defineSeason({
  id: "mothers-day-us",
  name: "Mother's Day",
  since: "0.3.4",
  cultures: ["usa"],
  date: DATE.nthWeekday(5, 0, 2),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: mothersDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
  },
  internals: {
    ART, MD_PAL, SCENE_NAMES, SKIES, SEATS, plan, skyOf, sprites,
    HEAD, FLOWER, VASE, PIN, BUNCH, COVER, CARD, CARD_DONE, CARD_HELD, HOLDS, KID, KIDSIT, MUM, GROWN, COATED, TABLE, TABLE_SHORT, CUT, VASE_X, BUNCH_X, SERVED, HANDED, SEATED, K, M, G,
    APART, FIT, pace, windowArt, KIN, tableFrame, BESIDE, NEXT, roomFor,
  },
});
} // end of the show's own code
}
