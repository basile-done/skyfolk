// Skyfolk 0.3.6, show file "st-patricks-day-us": built from src/seasons/st-patricks-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "st-patricks-day-us";
export const helpers = ["diary","props","route","sea","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, actorAt, blank, bob, breath, byTop, cardLeg, cardSpots, cast, castPass, cell, cruise, defineSeason, diaryMark, diaryOf, dots, edgeLeg, evening, fadeIn, firstBox, fr, frameEl, frameHtml, grid, groupPass, keepChoice, lampsLit, lazyArt, legDir, legHop, legOnCard, line, nod, onLeg, out, ownCard, pen, pickCard, pinOn, propDrop, propLeg, propLive, propSet, puddlesOn, puff, px, rise, routeStepIn, routeVia, seaOn, shadesAt, shadesOn, shown, snowTop, spotFrame, stamp, steadyGlowHtml, sway, sweat, tint, upperCards, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// st-patricks-day-us: St. Patrick's Day (United States), 17 March (before dawn a small figure of folklore sets shamrocks on the cards; at dawn a parent and a child hang the rest and pin one on each coat; in the morning a boat crew turns the river along the bottom of the screen green; a pipe band in kilts with a plain green banner and two step dancers march over the cards and stop to play and dance; a friend without green gets a friendly pinch and a green hat and scarf; at dusk the family sets corned beef and cabbage with soda bread on the table; the band marches home by lantern beside the green river)
//
// One day, one colour: green on every figure, on the cards (the shamrocks)
// and on the water. The day's list of scenes for each time of day takes
// turns, one a sequence, from the first of the list in each window:
//   small hours  wee: the small figure tiptoes over the cards and sets a
//                shamrock at each place still bare (all up: he walks
//                through and peeks)
//   dawn         hang, pinch
//   morning      dye (green once the river has been dyed), parade, pinch
//   afternoon    parade, green, pinch
//   dusk, night  supper, parade, green
// hang: the parent and the child hang the shamrocks still to go up, then
// the parent pins a shamrock on the child's coat and on their own. dye: a
// boat rows across the river at the foot of the screen, the stern hand tips
// the dye and the water turns green; the parent and the child watch from a
// card. green: the river green from the start, the boat goes back the other
// way, the crew waves. parade: the banner, two pipers, the drummer and two
// step dancers march the cards and stop on the longest leg: the band plays,
// the dancers dance in a line. pinch: one tap at the sleeve, a start, a
// laugh, and the green hat and scarf handed over. supper: the parent brings
// the plate, the child the loaf, steam over the plate; the table is laid
// from then on. The date keeps what it has seen (the shamrocks up, the coats
// pinned, the river dyed, the table laid), marked the moment it shows.
// Weather: the shared looks on everyone (umbrellas for the band too, snow
// on heads, sunglasses on the friends and the family, sweat on the band and
// the small figure, lantern glow at night and in fog, breath, one slip of
// the drummer on ice, a hurry in storms); the banner hangs limp in rain,
// streams in the wind and clings in a storm; no dancing stop in storms or
// the exceptional, no hops in rain; the boat moored at the left bank in a
// storm; the fog's river and the boat's steady lamp; the shamrocks sway in
// the wind and carry snow; after rain the puddles on the cards are green
// once the water is. Nothing to drink anywhere.

// One switch: the small figure in the small hours (false: the parent and the child hang the shamrocks then too).
const WEE = true;

// ---- art
const SP_PAL = {
  ...PAL,
  G: "#2e9e4f", D: "#1c6b38", M: "#8fd694", // kelly green, dark green, light green
  T: "#24503a", N: "#26335c", C: "#efe6cf", P: "#3a3a44", // the kilt, its navy line, cream hose, pipes and caps
  H: "#6b4a2e", Q: "#8a8f98", B: "#d8b45a", W: "#8a7a68", // brown hair, grey (coat, hair), blond hair, a grey-brown beard
  U: "#5a7fb8", V: "#8fb3dd", I: "#3d5f94", // the river, its light, its deep
  X: "#c46a6a", Z: "#cfe3a8", j: "#a8714a", // corned beef, cabbage, a darker skin
};
const recolour = (frames, from, to) => frames.map((f) => f.map((r) => r.split(from).join(to)));
const people = (frames, map, skin) => { const t = tint(frames, map, true); return skin ? recolour(t, "s", skin) : t; };
const overlay = (frames, fn) => frames.map((f) => { let g = blank(f[0].length + 2, f.length + 2); f.forEach((r, y) => [...r].forEach((ch, x) => { const c = fn(ch); if (c) g = dots(g, [[x + 1, y + 1, c]]); })); return g; });

// A grown-up, 12 × 18, facing right. F hat (or the top of the hair), A hair,
// S scarf or collar, J top, L trousers. Frames: walk 0-3, jump 4, slip 5,
// stand 6, reach 7 (the front arm out), hold 8 (both hands out), start 9
// (hands up: the start at the pinch, the laugh).
const A_TOP = [
  "....FFFF....", "...FFFFFF...", "...Assssks..", "...Asssssss.", "....sssss...", "....SSSSS...", "...JJJJJJ...",
  "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...LLLLLL...", "...LLLLLL...",
];
const A_LEGS = {
  a: ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".kkk....kkk."], b: ["....LLLL....", "....LLLL....", "....LLLL....", "....kkkkk..."],
  c: ["...LL..LL...", "...LL...LL..", "..LL....LL..", "..kk....kkk."], stand: ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..kkk..kkk.."],
  tuck: ["...LLLLLL...", "...LL..LL...", "...kk..kk...", "............"], wide: ["..LL....LL..", ".LL......LL.", "LL........LL", "kk........kk"],
};
const A_ARMS = {
  up: { 5: ".s..SSSSS.s.", 6: ".s.JJJJJJ.s.", 10: "...JJJJJJ..." }, out: { 9: "sJJJJJJJJJJs", 10: "...JJJJJJ..." },
  reach: { 8: "..JJJJJJJJJs", 10: "..sJJJJJJ..." }, hold: { 8: "..JJJJJJJJJs", 9: "..JJJJJJJJJs", 10: "...JJJJJJ..." },
  start: { 5: "s...SSSSS..s", 6: ".s.JJJJJJ.s.", 10: "...JJJJJJ..." },
};
const ADULT = [[{}, "a"], [{}, "b"], [{}, "c"], [{}, "b"], [A_ARMS.up, "tuck"], [A_ARMS.out, "wide"], [{}, "stand"], [A_ARMS.reach, "stand"], [A_ARMS.hold, "stand"], [A_ARMS.start, "stand"]]
  .map(([arms, legs]) => [...fr(A_TOP, arms), ...A_LEGS[legs]]);

// A child, 10 × 15, facing right. A hair, J top, K vest (or the top), L skirt
// or trousers, E the dress's flare, Y legs. Frames: walk 0-3, jump 4, slip
// 5, stand 6, step 7 and 8 (one foot pointed, then the other), hop 9 (both
// feet up), cheer 10.
const K_TOP = ["...AAAA...", "..AAAAAA..", "..Asssks..", "..Assssss.", "...ssss...", "..KJJJJK..", ".JKJJJJKJ.", ".sKJJJJKs.", "..LLLLLL..", "..LLLLLL..", ".ELLLLLLE."];
const K_LEGS = {
  a: ["..YY..YY..", ".YY....YY.", ".YY....YY.", ".kk....kk."], b: ["...YYYY...", "...YYYY...", "...YYYY...", "...kkkk..."],
  c: ["...YY.YY..", "..YY...YY.", "..YY...YY.", "..kk...kk."], stand: ["...YY.YY..", "...YY.YY..", "...YY.YY..", "..kkk.kkk."],
  stepR: ["...YY.YY..", "...YY..YY.", "...YY...YY", "..kkk....k"], stepL: ["...YY.YY..", "..YY..YY..", ".YY...YY..", "k....kkk.."],
  hop: ["...YY.YY..", "...YY.YY..", "...kk.kk..", ".........."], wide: [".YY....YY.", "YY......YY", "kk......kk", ".........."],
};
const K_ARMS = { up: { 4: "s..ssss..s", 5: "s.KJJJJK.s", 6: "..KJJJJK..", 7: "..KJJJJK.." }, out: { 6: "..KJJJJK..", 7: "ssKJJJJKss" } };
const KID = [[{}, "a"], [{}, "b"], [{}, "c"], [{}, "b"], [K_ARMS.up, "hop"], [K_ARMS.out, "wide"], [{}, "stand"], [{}, "stepR"], [{}, "stepL"], [{}, "hop"], [K_ARMS.up, "stand"]]
  .map(([arms, legs]) => [...fr(K_TOP, arms), ...K_LEGS[legs]]);
const STEP = [7, 8], HOP = 9, CHEER = 10;

// The band, 13 × 19, facing right: a plain dark cap, a dark green jacket,
// a kilt in two close greens with a navy line, cream hose. Frames: walk
// 0-3, jump 4, slip 5, play 6 and 7 (standing). The pipes (the bag under
// the arm, three drones over the shoulder, the chanter) and the drum (at the
// hip, the sticks going) are drawn on the same body.
const B_TOP = [
  ".....PPPP....", "....PPPPPP...", "....Assssks..", "....Asssssss.", ".....ssss....", "....DDDDDD...", "...DDDDDDDD..",
  "...DDDDDDDD..", "...DDDDDDDD..", "...sDDDDDDs..", "....TTDTTT...", "...TTDTTDTT..", "...NNNNNNNN..", "...TTDTTDTT..",
];
const B_LEGS = {
  a: ["....CC..CC...", "...CC....CC..", "...CC....CC..", "...CC....CC..", "..kkk....kkk."],
  b: [".....CCCC....", ".....CCCC....", ".....CCCC....", ".....CCCC....", ".....kkkkk..."],
  c: ["....CC..CC...", "....CC...CC..", "...CC....CC..", "...CC....CC..", "..kk.....kkk."],
  stand: ["....CC..CC...", "....CC..CC...", "....CC..CC...", "....CC..CC...", "...kkk.kkk..."],
  tuck: ["...CCCCCCCC..", "....CC..CC...", "....CC..CC...", "....kk..kk...", "............."],
  wide: ["....CC..CC...", "...CC....CC..", "..CC......CC.", ".CC........CC", "kk.........kk"],
};
const BAND = ["a", "b", "c", "b", "tuck", "wide", "stand", "stand"].map((l) => [...B_TOP, ...B_LEGS[l]]);
const PIPER_T = BAND.map((f, i) => {
  const sq = i === 7 || (i < 4 && i % 2); // the bag squeezed, a finger lifted
  return dots(f, [
    [3, 6, "Q"], [2, 5, "Q"], [1, 4, "Q"], [0, 3, "Q"], [0, 2, "C"], [3, 4, "Q"], [2, 3, "Q"], [1, 2, "Q"], [1, 1, "C"], [3, 2, "Q"], [2, 1, "Q"], [2, 0, "C"],
    [7, 6, "G"], [8, 6, "G"], [7, 7, "G"], [8, 7, "G"], [9, 7, sq ? "D" : "G"], [8, 8, "G"],
    [10, 9, "s"], [11, 10, "P"], [11, 11, sq ? "s" : "P"], [11, 12, "C"],
  ]);
});
const DRUM = ["PPPPP", "CGCGC", "CGCGC", "PPPPP"];
const DRUMMER_T = BAND.map((f, i) => dots(stamp(f, DRUM, 8, 10), i % 2 ? [[11, 8, "b"], [12, 7, "b"], [9, 9, "b"]] : [[9, 8, "b"], [8, 7, "b"], [12, 9, "b"]]));
const PLAY = [6, 7];

// The small figure of folklore, 8 × 11: a soft green cap and coat, a
// grey-brown beard of two pixels, brown shoes. Frames: walk 0-3 (on tiptoe),
// jump 4, slip 5, stand 6, reach 7 (up to set a shamrock), peek 8.
const W_TOP = ["...GGG..", "..GGGGG.", "..Wssks.", "..Wsssss", "....WW..", "..GGGG..", ".sGGGGs.", "..GGGG..", "..GGGG.."];
const W_LEGS = { a: ["..s..s..", ".b....b."], b: ["...ss...", "...bb..."], c: ["..s..s..", "..b..b.."], stand: ["..s..s..", ".bb.bb.."], jump: ["..b..b..", "........"], wide: [".s....s.", "b......b"] };
const W_PEEK = Object.fromEntries(W_TOP.slice(0, 5).map((r, y) => [y, "." + r.slice(0, 7)]));
const WEE_F = [[{}, "a"], [{}, "b"], [{}, "c"], [{}, "b"], [{ 5: "s.GGGG.s", 6: "..GGGG.." }, "jump"], [{ 6: "ssGGGGss" }, "wide"], [{}, "stand"], [{ 5: "..GGGGGs", 6: ".sGGGG.." }, "stand"], [W_PEEK, "stand"]]
  .map(([arms, legs]) => [...fr(W_TOP, arms), ...W_LEGS[legs]]);
const REACH = 7, PEEK = 8, HOLD = 8, START = 9, STAND = 6;

// The cast: the placeholders' colours. Hair brown, black, grey or blond.
const CAST_PAL = {
  plain: [{ F: "B", A: "B", S: "u", J: "Q", L: "N" }], green: [{ F: "G", A: "k", S: "G", J: "G", L: "a" }, "j"], parent: [{ F: "H", A: "H", S: "D", J: "D", L: "u" }],
  child: [{ A: "a", J: "G", K: "G", L: "N", E: ".", Y: "N" }], dancerA: [{ A: "B", J: "G", K: "G", L: "G", E: "G", Y: "s" }], dancerB: [{ A: "H", J: "n", K: "G", L: "D", E: ".", Y: "D" }, "j"],
  piper: [{ A: "H" }], piper2: [{ A: "k" }, "j"], drummer: [{ A: "Q" }],
};
const BODY = { plain: "adult", green: "adult", parent: "adult", child: "kid", bearer: "kid", dancerA: "kid", dancerB: "kid", piper: "piper", piper2: "piper", drummer: "drummer", wee: "wee" };
const TEMPLATE = { adult: ADULT, kid: KID, piper: PIPER_T, drummer: DRUMMER_T, wee: WEE_F };

// A shamrock on its stem, 7 × 9: 0 not up yet, 1 up, 2 with snow on it.
const SHAMROCK = ["..GGG..", ".GGMGG.", "GGG.GGG", "GMGDGMG", "GGGDGGG", ".G.D.G.", "...D...", "...D...", "..D...."];
const SHAMROCKS = [blank(7, 9), SHAMROCK, fr(SHAMROCK, { 0: "..nnn..", 2: "nGG.GGn" })];
// The pin on a coat (pinOn): a small light shamrock.
const PIN = ["MM.", "MMM", ".M."];
// The green hat and scarf, a strip on the grown-up's grid (given at the pinch).
const GREENS = overlay(ADULT, (ch) => (ch === "F" || ch === "S" ? "G" : null));

// The banner on its pole, 9 × 18 (the pole on the right, in the bearer's
// front hand): one plain green cloth with a white shamrock, no words. By
// windOf: 0 limp, 1 a breeze, 2 streaming, 3 clinging to the pole.
const POLE = Array(9).fill("........b");
const BANNER = [
  ["........C", "....GGGGb", "....GGGGb", "....GnGGb", "....nnnGb", "....GnGGb", "....GGGGb", "....GGGGb", "....GGGGb", "....GGGGb", "....GGGGb", "....G.GGb", "........b", ...POLE.slice(0, 5)],
  ["........C", "GGGGGGGGb", "GGGnGGGGb", "GGnnnGGGb", "GnnGnnGGb", "GGGnGGGGb", "GGnGGGGGb", "GGGGGGGGb", "G.GGG.GGb", ...POLE],
  ["........C", ".GGGGGGGb", "GGGGnGGGb", "GGGnnnGGb", "GGnnGnnGb", ".GGGnGGGb", "..G.GGGGb", ...POLE, "........b", "........b"],
  ["........C", "......GGb", ".....GGGb", "......GGb", "......Gnb", "......GGb", "......GGb", "......GGb", "......GGb", "......GGb", ".......Gb", ...POLE.slice(0, 7)],
];
const BANNER_AT = [0, -16]; // px on the bearer: the pole's foot in the front hand

// The boat, 26 × 11, bow to the right, a lamp on a post at the bow: two crew
// in green, a rower and a stern hand. 0-1 rowing; 2-3 the stern hand tips
// the pail of dye over the stern; 4-5 the crew waves.
function boatFrame(f) {
  const g = grid(26, 11), [P, H, V] = pen(g);
  H(1, 24, 7, "C"); H(1, 25, 8, "N"); H(2, 24, 9, "N"); H(4, 22, 10, "N"); P(25, 7, "N"); P(25, 6, "C");
  V(23, 2, 6, "k"); P(23, 1, "y");
  const crew = (x, hair) => { H(x, x + 2, 1, hair); P(x, 2, hair); H(x + 1, x + 2, 2, "s"); P(x + 2, 2, "k"); H(x + 1, x + 2, 3, "s"); H(x, x + 3, 4, "G"); H(x, x + 3, 5, "G"); H(x, x + 3, 6, "G"); };
  crew(4, "H"); crew(13, "Q");
  const rowing = f < 4 ? f % 2 : 0;
  if (f < 4) { // the oar
    if (rowing) { P(16, 5, "s"); [[17, 6], [18, 7], [19, 8], [20, 9], [21, 10]].forEach(([x, y]) => P(x, y, "l")); }
    else { P(17, 5, "s"); [[17, 6], [17, 7], [16, 8], [16, 9], [15, 10]].forEach(([x, y]) => P(x, y, "l")); }
  } else { H(17, 22, 6, "l"); P(f === 4 ? 17 : 16, f === 4 ? 2 : 3, "s"); P(17, 3, "s"); P(16, 4, "s"); }
  if (f === 2) { P(3, 4, "s"); H(1, 2, 3, "Q"); H(1, 2, 4, "Q"); }
  if (f === 3) { P(3, 5, "s"); P(2, 5, "Q"); P(1, 5, "Q"); P(1, 6, "Q"); P(0, 7, "G"); P(0, 9, "M"); }
  if (f === 5) { P(3, 2, "s"); P(3, 3, "s"); }
  return out(g);
}
const BOAT = [0, 1, 2, 3, 4, 5].map(boatFrame);
const LAMP_PX = [(23 + 1) * 2 + 1, (1 + 1) * 2 + 1];

// The river, a 16 × 8 tile (V light, U water, I deep), in six colourings.
const WAVES = ["..V.......VV....", ".VUV.....VUUV...", "VUUUV...VUUUUV.V", "UUUUUVVVUUUUUUVU", "UUVUUUUUUUUVUUUU", "UUUUUUUVUUUUUUUU", "IUUUUIUUUUIUUUUI", "IIIIIIIIIIIIIIII"];
const RIVERS = {
  river: {}, riverNight: { V: "#4f6f9a", U: "#2c4466", I: "#1d2f4a" }, riverFog: { V: "#d3dde6", U: "#a9b9c8", I: "#8ea1b3" },
  riverGreen: { V: SP_PAL.M, U: SP_PAL.G, I: SP_PAL.D }, riverGreenNight: { V: "#4f8a5a", U: "#1f5a35", I: "#143d25" }, riverGreenFog: { V: "#cfe6d2", U: "#9fc7a8", I: "#86b090" },
};
// A soft green patch on the water behind the boat, 16 × 4; a green puddle, 12 × 3
// (the rim on the card's border, the water below it, like the core's).
const DYE = ["..MMMMMMMMMMM...", ".MGGGGGGGGGGGGM.", "MGGGGGGGGGGGGGGM", ".MMGGGGGGGGGMM.."];
const PUDDLE = ["DDDDDDDDDDDD", ".GGMMMGGMGG.", "..GGGGGGGG.."];

// The table, 22 × 12, with a cloth: 0 bare, 1 the plate (corned beef and
// cabbage), 2 the plate and the soda bread. Nothing to drink on it.
function tableFrame(f) {
  const g = grid(22, 12), [P, H, V] = pen(g);
  H(0, 21, 5, "n"); for (let x = 0; x < 22; x++) P(x, 6, x % 2 ? "M" : "n"); H(0, 21, 7, "M");
  for (const x of [2, 19]) V(x, 8, 11, "b"); P(1, 11, "b"); P(20, 11, "b");
  if (f >= 1) { H(3, 4, 3, "X"); H(5, 7, 3, "Z"); P(4, 2, "X"); P(6, 2, "Z"); H(2, 8, 4, "Q"); }
  if (f >= 2) { H(15, 16, 1, "l"); H(14, 17, 2, "l"); H(13, 18, 3, "l"); H(14, 17, 4, "b"); }
  return out(g);
}
const TABLE = [0, 1, 2].map(tableFrame);
const STEAM_AT = [(5 + 1) * 2, (2 + 1) * 2]; // px in the table's box: over the plate
const PLATE = ["..XZZ..", ".XXZZZ.", "QQQQQQQ", ".QQQQQ."], LOAF = ["..ll..", ".llll.", "llllll", ".bbbb."], SCARF = ["GGGGGGG", "GMGGGMG", ".G...G."];
const CARRY = { plate: [14, 14], loaf: [10, 12], scarf: [18, 14] };
// A note over the pipes, 5 × 6 (one note, two beamed): no letters.
const NOTE = [["..C..", "..CC.", "..C.C", "..C..", "CCC..", "CC..."], ["CCCCC", "C...C", "C...C", "C...C", "CC.CC", "CC.CC"]];

const A = (frames, o = {}) => ({ frames, pal: SP_PAL, ...o }), O = (frames, pal) => A(frames, { ring: false, ...(pal ? { pal } : {}) });
const ART = {
  ...Object.fromEntries(Object.entries(CAST_PAL).map(([k, [map, skin]]) => [k, A(people(TEMPLATE[BODY[k]], map, skin))])),
  wee: A(WEE_F),
  adultSnow: O(snowTop(ADULT, { rel: true })), adultShades: O(shadesOn(ADULT, shadesAt([], true))),
  kidSnow: O(snowTop(KID, { rel: true })), kidShades: O(shadesOn(KID, shadesAt([], true))),
  piperSnow: O(snowTop(PIPER_T, { rel: true })), drummerSnow: O(snowTop(DRUMMER_T, { rel: true })), weeSnow: O(snowTop(WEE_F, { rel: true })),
  greens: O(GREENS),
  pinParent: O(pinOn(people(ADULT, CAST_PAL.parent[0]), "D", PIN, { down: 1 })), pinChild: O(pinOn(people(KID, CAST_PAL.child[0]), "G", PIN, { down: 0 })),
  banner: A(BANNER), shamrock: A(SHAMROCKS), boat: A(BOAT), table: A(TABLE), note: A(NOTE),
  plate: A([PLATE]), loaf: A([LOAF]), scarf: A([SCARF]),
  ...Object.fromEntries(Object.entries(RIVERS).map(([k, c]) => [k, O([WAVES], { ...SP_PAL, ...c })])),
  dye: O([DYE]), puddle: O([PUDDLE]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes of each cell (small hours, dawn, morning, afternoon, dusk,
// evening), taking turns one a sequence from the first, in each window.
const TURNS = [[WEE ? "wee" : "hang"], ["hang", "pinch"], ["dye", "parade", "pinch"], ["parade", "pinch", "green"], ["supper", "parade", "green"], ["parade", "green", "supper"]];
// Every scene a cell can play, in the order they first come (the morning's
// dye turns into the green river once the date has seen it dyed).
function sceneOf(ctx) {
  const c = cell(ctx);
  return c === 2 ? [...TURNS[c], "green"] : [...TURNS[c]];
}
// The scene of a sequence: seq, the window's sequence counter; st, what the
// date has seen (dyed). → { scene, cell, allUp (every shamrock up), green
// (the water is green), puddles (green puddles on the cards), dance (the
// parade stops to play and dance), hops (the dancers hop), moored (the boat
// stays at the bank) }
function choose(ctx, st = {}, seq = 0) {
  const marks = st && typeof st === "object" ? st : {}, c = cell(ctx), list = TURNS[c], wild = WILD(ctx.family);
  let scene = list[(Number.isInteger(seq) && seq > 0 ? seq : 0) % list.length];
  if (scene === "dye" && marks.dyed) scene = "green";
  const green = c >= 3 || !!marks.dyed || scene === "green";
  return { scene, cell: c, allUp: c >= 2, green, puddles: green && (ctx.wet || 0) > 0, dance: !wild, hops: ctx.family !== "rain" && !wild, moored: wild };
}
// The shamrock's frame on a card: not up, up, up with snow.
const shamFrame = (ctx, up) => (!up ? 0 : ctx.family === "snow" ? 2 : 1);
// Where the parade stops on leg L: far along it, so the members behind fit on it.
const len = (L) => Math.abs(L.x1 - L.x0);
const stopAt = (L, n, gap) => L.x0 + legDir(L) * Math.max(0, Math.min(len(L) - 8, Math.max(len(L) * 0.6, gap * (n - 1) + 12)));

// ---- the cast
const CAST = {
  plain: { name: "friend" }, green: { name: "green-friend" }, parent: { name: "parent" }, child: { name: "child" }, bearer: { name: "bearer" },
  dancerA: { name: "dancer" }, dancerB: { name: "dancer" }, piper: { name: "piper" }, piper2: { name: "piper" }, drummer: { name: "drummer" }, wee: { name: "wee" },
};
const MOUTH = { adult: [8, 10], kid: [5, 10], piper: [6, 10], drummer: [6, 10], wee: [4, 10] };
// An actor in its looks (o.look: another look, the indoor one), with its
// pin (o.pin), the banner (the bearer) and what it carries (o.carry).
function actor(X, C, kind, o = {}) {
  const { run, S } = X, look = o.look || X.look, body = BODY[kind], sp = S[kind === "bearer" ? "child" : kind], k = look.hurry ? LOOKS.HURRY : 1;
  return C.actor(sp, CAST[kind].name, {
    speed: (o.speed || 60) * k, cycle: (o.cycle || 520) / k,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: [Math.round(sp.w / 2) - 19, -22], strips: { snow: S[`${body}Snow`], shades: S[`${body}Shades`] }, glow: 70, mouth: MOUTH[body] });
      if (o.pin) run.wear(el, kind === "parent" ? S.pinParent : S.pinChild, null, null, "pin");
      if (kind === "bearer") wearFrame(el, S.banner, BANNER_AT[0], BANNER_AT[1], "banner", windOf(X.ctx));
      if (o.carry) run.wear(el, S[o.carry], CARRY[o.carry][0], CARRY[o.carry][1], "prop");
    },
  });
}
// Onto the start of a leg: dropped in on the cards, placed and faded in along the bottom edge.
const enter = (C, a, L, x, d) => (C.tied ? C.drop(a, L, x, d) : routeStepIn({ C, L }, a, x, d, 500, L.y, STAND));
const pinned = (X) => X.P.cell >= 2 || !!X.D.st.pinned;

// ---- the shamrocks on the cards (one decoration, a spot per card)
function shamrocksOn(X) {
  const { run, S, st, D, P, ctx } = X;
  const cards = keepChoice(upperCards(DECOR.forDecor(run.owner), 90), st.cards || (st.cards = new Set()), innerWidth < 600 ? 3 : 5);
  if (P.allUp) cards.forEach((c) => D.up.add(c.el));
  if (propLive(st.sham)) { st.sham.data.spots.forEach((s) => { const f = shamFrame(ctx, D.up.has(s.el)); if (f !== s.frame) spotFrame(st.sham, s, f); }); return st.sham; }
  if (!cards.length) return null;
  const windy = windOf(ctx) === 2;
  const list = cards.map((c, i) => ({ el: c.el, frac: [0.3, 0.7, 0.5, 0.2, 0.8][i % 5], frame: shamFrame(ctx, D.up.has(c.el)) }));
  return (st.sham = cardSpots(run, "shamrocks", list, {
    h: S.shamrock.h, sprite: () => S.shamrock,
    drawn: (box) => { const el = box.el.querySelector("[data-spot]"); if (windy && el) sway(el, 2, { k: 0.4, origin: "50% 100%" }); },
  }));
}
const isUp = (X, s) => X.D.up.has(s.el);
// A shamrock goes up: marked first, then it fades in with a little green puff.
function setUp(X, s) {
  const { run, D, st, ctx } = X;
  if (!D.up.has(s.el)) { D.up.add(s.el); diaryMark(D, "hung", D.up.size); }
  const d = propLive(st.sham), el = d && spotFrame(d, s, shamFrame(ctx, true));
  if (!el) return;
  run.fx(el, [{ opacity: 0, transform: "translateY(-6px) scale(.6)" }, { opacity: 1, transform: "translateY(0) scale(1)" }], { duration: 700, easing: "ease-out" });
  if (s.cx != null) puff(run, s.cx, s.top - 12, { parent: d.g, n: 4, spread: 10, colour: SP_PAL.M });
}
const spotsOf = (X) => (propLive(X.st.sham) ? X.st.sham.data.spots : []);

// ---- green puddles after rain, once the water is green (the core's puddles hidden under them)
function puddlesOn(X) {
  const { run, S, st } = X;
  if (propLive(st.puddles)) return;
  const cards = byTop(DECOR.forPass(run.owner).length ? DECOR.forPass(run.owner) : DECOR.forDecor(run.owner), (c) => c.width >= 100).slice(0, 3);
  if (!cards.length) return;
  const els = new Set(cards.map((c) => c.el)), sp = S.puddle;
  st.puddles = run.decorate({
    id: "green-puddles", zone: "top", h: sp.h, inset: 12, sink: sp.h, pick: (all) => all.filter((c) => els.has(c.el)),
    draw: (box) => { box.el.innerHTML = [0.2, 0.75].filter((f, i) => i === 0 || box.w >= 200).map((f) => frameHtml(sp, 0, Math.round(f * (box.w - sp.w)), 0, { attrs: "data-puddle" })).join(""); },
    grow: (box) => fadeIn(box, 2000),
  });
}

// ---- the scenes
// The small hours: the small figure sets a shamrock at each bare place on his way.
async function wee(X) {
  const { run, side } = X, spots = spotsOf(X);
  const todo = spots.filter((s) => !isUp(X, s));
  const legs = routeVia(run, { side, room: 40, want: new Set((todo.length ? todo : spots).map((s) => s.el)), max: 3 });
  await castPass(run, { side, legs, stand: STAND }, async (C, legs) => {
    const a = actor(X, C, "wee", { speed: 58, cycle: 420 });
    if (!legs) {
      const go = C.stroll(a, side, 12000);
      for (const s of spots) { if (!(await C.wait(1600))) return; setUp(X, s); }
      return go;
    }
    for (let g = 0; g < legs.length; g++) {
      const L = legs[g], d = legDir(L);
      await $(g ? legHop(C, a, L) : C.drop(a, L, L.x0, d));
      const here = spots.filter((s) => L.c && s.el === L.c.el && s.cx != null).sort((p, q) => (p.cx - q.cx) * d);
      for (const s of here) {
        await $(C.walk(a, L, onLeg(L, s.cx - d * 14)));
        if (isUp(X, s)) { C.pose(a, PEEK, d); await $(C.wait(900)); continue; }
        C.pose(a, REACH, d);
        await $(C.wait(600));
        setUp(X, s);
        await $(C.wait(700));
      }
      await $(C.walk(a, L, L.x1));
    }
    await C.exit(a, legDir(legs[legs.length - 1]));
  });
}
// Dawn: the parent and the child hang the shamrocks still to go up, then
// the parent pins a shamrock on the child's coat and on their own.
async function hang(X) {
  const { run, side, D } = X, spots = spotsOf(X), todo = spots.filter((s) => !isUp(X, s)), was = !!D.st.pinned;
  const legs = routeVia(run, { side, room: 48, want: new Set((todo.length ? todo : spots).map((s) => s.el)), max: 3 });
  await castPass(run, { side, legs, stand: STAND }, async (C, legs) => {
    const M = ["parent", "child"].map((kind) => ({ kind, a: actor(X, C, kind, { pin: was }) })), [p, k] = M.map((m) => m.a);
    const R = legs || [edgeLeg(side)], stops = [];
    if (legs) for (const s of todo) {
      const g = legOnCard(legs, s.el);
      if (g >= 0 && s.cx != null) stops.push({ leg: g, x: onLeg(legs[g], s.cx - legDir(legs[g]) * 14), action: async () => {
        if (!(await C.hold([[p, REACH], [k, STAND]], 700))) return false;
        setUp(X, s);
        return C.hold([[k, CHEER]], 500);
      } });
    } else todo.forEach((s, i) => run.later(2500 + i * 1500, () => setUp(X, s)));
    if (!was) {
      const z = R.length - 1, L = R[z], d = legDir(L);
      stops.push({ leg: z, x: legs ? L.x0 + d * len(L) * 0.55 : innerWidth / 2, action: async () => {
        if (!(await C.hold([[p, HOLD, -d], [k, STAND, d]], 700))) return false;
        C.wear(k, X.S.pinChild, "pin");
        if (!(await C.hold([[p, STAND, -d], [k, CHEER, -d]], 600))) return false;
        C.wear(p, X.S.pinParent, "pin");
        diaryMark(D, "pinned");
        return C.hold([[p, STAND, d], [k, STAND, d]], 500);
      } });
    }
    await groupPass(C, legs, M, { side, gap: 22, stops, stand: STAND });
  });
}
// The friendly pinch: the friend without green walks on; the green friend
// catches up, taps a sleeve; a start, a laugh, the hat and scarf handed over.
async function pinch(X) {
  const { run, side, S } = X;
  const legs = routeVia(run, { side, room: 48, max: 3 });
  await castPass(run, { side, legs, stand: STAND }, async (C, legs) => {
    const R = legs || [edgeLeg(side)], z = R.length - 1, Lz = R[z], d = legDir(Lz), meet = Lz.x0 + d * len(Lz) * (legs ? 0.6 : 0.5);
    const mp = { a: actor(X, C, "plain") }, mg = { a: actor(X, C, "green", { speed: 110 }) }, p = mp.a, g = mg.a;
    const on = async (m, x, at) => {
      if (!legs) { mp.g = mg.g = 0; await $(enter(C, m.a, Lz, Lz.x0, d)); return $(C.walk(m.a, null, x)); }
      return $(walkRoute(C, R, m, z, x, at));
    };
    await Promise.all([on(mp, meet), C.wait(1300).then((ok) => ok && on(mg, meet - d * 16))]);
    await $(C.hold([[g, REACH, d], [p, STAND, d]], 450));
    await $(C.jump(p, p.x, p.y, 6, START, 320));
    bob(run, p, [0, -3, 0, -2, 0], 900); bob(run, g, [0, -2, 0, -3, 0], 900);
    await $(C.hold([[p, [START, STAND], -d], [g, [STAND, START], d]], 1400, 350));
    run.wear(g.el, S.scarf, CARRY.scarf[0], CARRY.scarf[1], "prop");
    await $(C.hold([[g, HOLD, d], [p, STAND, -d]], 800));
    propDrop(g);
    C.wear(p, S.greens, "greens");
    puff(run, p.x, p.y - p.h + 8, { n: 5, spread: 12, colour: SP_PAL.M });
    await $(C.hold([[p, START, -d], [g, STAND, d]], 700));
    g.speed = p.speed;
    const end = (a) => (legs ? C.walk(a, Lz, Lz.x1).then((ok) => ok && C.exit(a, d)) : C.walk(a, null, Lz.x1));
    await Promise.all([end(p), C.wait(500).then((ok) => ok && end(g))]);
  });
}
// The parade: the banner, the pipers, the drummer and the dancers march the
// cards; on the longest leg they stop, the band plays and the dancers dance.
async function parade(X) {
  const { run, side, look, P } = X, phone = innerWidth < 600;
  const kinds = phone ? ["bearer", "piper", "drummer", "dancerA"] : ["bearer", "piper", "piper2", "drummer", "dancerA", "dancerB"], gap = phone ? 22 : 28;
  const legs = routeVia(run, { side, room: 64, max: 3, score: (ls) => Math.max(...ls.map(len)) });
  await castPass(run, { side, legs, stand: STAND }, async (C, legs) => {
    const M = kinds.map((kind) => ({ kind, a: actor(X, C, kind, { speed: 52, cycle: 560 }) }));
    const R = legs || [edgeLeg(side)];
    let k = 0;
    R.forEach((L, i) => { if (len(L) > len(R[k])) k = i; });
    const stops = P.dance ? [{ leg: k, x: legs ? stopAt(R[k], M.length, gap) : innerWidth / 2 + (side * gap * M.length) / 2, action: () => playStop(X, C, M) }] : [];
    await groupPass(C, legs, M, { side, gap, stops, stand: STAND, slip: look.slip && { frame: 5, who: (m) => m.kind === "drummer", min: 60 } });
  });
}
// The stop: the band plays, notes rise from the pipes; the dancers step in
// a line, a hop every fourth beat (none in rain), for about six seconds.
async function playStop(X, C, M) {
  const { run, S, P } = X, band = M.filter((m) => BODY[m.kind] === "piper" || m.kind === "drummer"), dancers = M.filter((m) => BODY[m.kind] === "kid" && m.kind !== "bearer");
  for (let t = 0; t < 14; t++) {
    band.forEach((m) => C.pose(m.a, PLAY[t % 2]));
    dancers.forEach((m) => { const hop = P.hops && t % 4 === 3; C.pose(m.a, hop ? HOP : STEP[t % 2]); if (hop) bob(run, m.a, [0, -5, 0], 380); });
    if (t % 3 === 0) for (const m of band) {
      const q = BODY[m.kind] === "piper" && actorAt(m.a.el);
      if (q && shown(m.a.el)) rise(run, run.stage, S.note, q.x - q.d * 8, q.top + 4, { frame: (t / 3) % 2, up: 24, ms: 1600, clear: true });
    }
    if (!(await C.wait(430))) return false;
  }
  M.forEach((m) => C.pose(m.a, STAND));
  return true;
}
// The river at the foot of the screen (fixed to the screen) and the boat.
// dye: rowing across, the stern hand tips the dye a third of the way over,
// green patches behind it, the green ribbon fades in over the plain one;
// green: the river green from the start, the boat goes back, the crew waves.
const tiles = (S, g) => (g ? { waves: S.riverGreen, wavesNight: S.riverGreenNight, wavesFog: S.riverGreenFog } : { waves: S.river, wavesNight: S.riverNight, wavesFog: S.riverFog });
async function river(X, mode) {
  const { run, S, ctx, P, D } = X, green = mode === "green", ms = windOf(ctx) === 2 ? 700 : 1600;
  const base = seaOn(run, ctx, tiles(S, green), { ms, cls: "sp-river" });
  base.el.dataset.water = green ? "green" : "plain";
  const cue = { green }, dir = green ? -1 : 1, sp = S.boat, el = run.actor(sp, "boat"), img = el.querySelector("img.st");
  el.dataset.sfFixed = "";
  el.style.zIndex = "1";
  if (dir < 0) el.fl.style.transform = "scaleX(-1)";
  if (lampsLit(ctx)) el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(52, LAMP_PX[0], LAMP_PX[1], { attrs: "data-lamp" }));
  let loop = run.loop(img, sp.w, green ? 1400 : 1000, 2, green ? 4 : 0);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, fill: "both" });
  const span = 14000, ride = cruise(run, el, sp.w, sp.h, dir, span, { lift: base.H - 8, bob: 1.5, still: P.moored ? (dir > 0 ? 0.18 : 0.82) : null });
  const watch = watchers(X, cue);
  let over = null;
  const patches = [];
  if (!green && (await run.sleep(span * 0.3))) {
    loop.cancel();
    loop = run.loop(img, sp.w, 900, 2, 2);
    for (let i = 0; i < 6; i++) {
      const q = actorAt(el);
      if (q) {
        const p = frameEl(S.dye, 0, 0, 0);
        p.dataset.sfFixed = "";
        p.style.zIndex = "3";
        p.style.transform = `translate(${Math.round(q.x - dir * (sp.w / 2) - S.dye.w / 2)}px,${Math.round(innerHeight - base.H + 2)}px)`;
        run.stage.appendChild(p);
        run.fx(p, [{ opacity: 0 }, { opacity: 0.9 }], { duration: 600, fill: "forwards" });
        patches.push(p);
      }
      if (i === 2) {
        over = seaOn(run, ctx, tiles(S, true), { ms, cls: "sp-river" });
        over.el.dataset.water = "green";
        run.fx(over.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 3000, fill: "forwards" });
        diaryMark(D, "dyed");
        cue.green = true;
      }
      if (!(await run.sleep(550))) break;
    }
    loop.cancel();
    loop = run.loop(img, sp.w, 1000, 2, 0);
    if (await run.sleep(1500)) patches.forEach((p) => run.fx(p, [{ opacity: 0.9 }, { opacity: 0 }], { duration: 1200, fill: "forwards" }));
  }
  await Promise.all([ride, watch]);
  run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
  await Promise.all([base.remove(), over && over.remove()]);
  el.remove();
  patches.forEach((p) => p.remove());
}
// The parent and the child watch from a card; the child cheers as the water turns green.
async function watchers(X, cue) {
  const { run, side } = X, cards = DECOR.forPass(run.owner);
  const c = cards.length >= 2 && pickCard(cards, 120, { room: 56, own: ownCard(run) });
  if (!c) return run.sleep(13000);
  const L = cardLeg(c, side, 30), d = legDir(L), mid = L.x0 + d * len(L) * 0.5;
  return castPass(run, { side, legs: [L], stand: STAND }, async (C) => {
    const [p, k] = ["parent", "child"].map((kind) => actor(X, C, kind, { pin: pinned(X) }));
    await $(C.drop(p, L, L.x0, d));
    const kin = C.wait(500).then((ok) => ok && C.drop(k, L, L.x0, d)).then((ok) => ok && C.walk(k, L, onLeg(L, mid + d * 14)));
    await $(C.walk(p, L, onLeg(L, mid - d * 10)));
    await $(kin);
    let cheered = 0;
    for (let t = 0; t < 24; t++) {
      if (cue.green && cheered < 6) { C.pose(k, cheered % 2 ? STAND : CHEER, d); cheered++; } else C.pose(k, STAND, d);
      await $(C.wait(420));
    }
    await Promise.all([C.walk(p, L, L.x1).then((ok) => ok && C.exit(p, d)), C.wait(300).then((ok) => ok && C.walk(k, L, L.x1)).then((ok) => ok && C.exit(k, d))]);
  });
}
// Supper: the table on a card; the parent brings the plate, the child the
// loaf; steam over the plate; they stand at it a while. Laid already: they
// come to it. Indoors: no weather on them at the table.
function tableOn(X) {
  const { run, S, st, D } = X;
  if (propLive(st.table)) return st.table;
  const plat = DECOR.forPass(run.owner).filter((k) => k.width >= 140);
  const own = ownCard(run), c = pickCard(plat, S.table.w + 90, { room: 56, own, spot: { w: S.table.w, up: S.table.h } }) || byTop(DECOR.forDecor(run.owner), (k) => k.width >= 100 && k.el !== own)[0];
  if (!c) return null;
  st.tableRoute = plat.some((k) => k.el === c.el);
  return (st.table = run.decorate({
    id: "table", zone: "centre-top", at: 0.5, w: S.table.w, h: S.table.h, inset: 12, sink: 2, data: { el: c.el, f: D.st.laid || !st.tableRoute ? 2 : 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(S.table, box.data.f, 0, 0, { foot: true, attrs: `data-table="${box.data.f}"` }); },
    grow: (box) => fadeIn(box, 700),
  }));
}
async function supper(X) {
  const { run, S, st, D, ctx, side } = X, t = tableOn(X), laid = !!D.st.laid || (t && t.data.f === 2);
  if (t && !st.tableRoute) diaryMark(D, "laid");
  // indoors only at the table; the stand-in stroll along the bottom of the screen is out of doors
  const on = t && st.tableRoute && propLeg(run, t, S.parent.h + 6), look = on && on.box ? LOOKS.of(ctx, { indoor: true }) : X.look;
  await castPass(run, { side, legs: on && on.box ? [on.leg] : null, stand: STAND }, async (C, legs) => {
    const p = actor(X, C, "parent", { look, pin: true, carry: laid ? null : "plate", speed: 54 }), k = actor(X, C, "child", { look, pin: true, carry: laid ? null : "loaf", speed: 54 });
    if (!legs) { await Promise.all([C.stroll(p, side, 9000), C.wait(700).then((ok) => ok && C.stroll(k, side, 9000))]); return; }
    const L = legs[0], box = on.box, cl = (x) => Math.max(L.c.l + 10, Math.min(L.c.r - 10, x));
    const left = cl(box.x - 8), right = cl(box.x + box.w + 8), roomL = left - L.c.l > 30, roomR = L.c.r - right > 30;
    // the parent at one end of the table, the child at the other (or behind the parent)
    const [px, pd] = roomL ? [left, 1] : [right, -1], [kx, kd] = roomL && roomR ? [right, -1] : [cl(px - pd * 18), pd];
    const from = (dd) => (dd > 0 ? L.c.l + 16 : L.c.r - 16);
    await Promise.all([enter(C, p, L, from(pd), pd).then((ok) => ok && C.walk(p, L, px)), C.wait(600).then((ok) => ok && enter(C, k, L, from(kd), kd)).then((ok) => ok && C.walk(k, L, kx))].map($));
    if (!laid) {
      await $(C.hold([[p, HOLD, pd]], 600));
      propDrop(p);
      propSet(run, t, 1);
      await $(C.hold([[k, STAND, kd], [p, STAND, pd]], 600));
      propDrop(k);
      propSet(run, t, 2);
      diaryMark(D, "laid");
    }
    const steam = ctx.band !== "hot", every = ctx.band === "freezing" ? 450 : 750;
    for (let i = 0; i < 9; i++) {
      if (steam && i % 2 === 0 && DECOR.state === "shown") { const b = firstBox(t); if (b) puff(run, b.x + STEAM_AT[0], b.y + STEAM_AT[1], { parent: t.g, n: ctx.band === "freezing" ? 3 : 2, spread: 6, colour: "#f4f4f4", dy: -10 }); }
      if (i === 3) { nod(run, p); nod(run, k, 520); }
      await $(C.hold([[p, STAND, pd], [k, i === 6 ? CHEER : STAND, kd]], every));
    }
    await Promise.all([C.walk(p, L, from(-pd)).then((ok) => ok && C.exit(p, -pd)), C.wait(400).then((ok) => ok && C.walk(k, L, from(-kd))).then((ok) => ok && C.exit(k, -kd))]);
  });
}
const SCENES = { wee, hang, pinch, parade, supper, dye: (X) => river(X, "dye"), green: (X) => river(X, "green") };

// ---- one sequence
function scenery(X) {
  shamrocksOn(X);
  if (X.P.puddles) puddlesOn(X);
}
async function play(run, ctx) {
  const st = run.sp || (run.sp = { side: -1, seq: 0 });
  st.side = -st.side;
  const seq = st.seq++;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "spDate", { up: new Set() }), P = choose(ctx, D.st, seq);
  const X = { run, ctx, P, D, st, S: sprites(), side: st.side, look: LOOKS.of(ctx) };
  st.scene = P.scene;
  scenery(X);
  await SCENES[P.scene](X);
  await run.sleep(1000);
}

defineSeason({
  id: "st-patricks-day-us",
  name: "St. Patrick's Day",
  since: "0.3.2",
  version: 2,
  cultures: ["usa"],
  date: DATE.fixed(3, 17),
  region: "nationwide",
  // the day only: no fixed day before or after has customs of its own
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the drummer of the pipe band", select: '[data-sf-actor="drummer"]' },
    decor: { name: "the shamrocks", id: "shamrocks", min: 1 },
  },
  internals: {
    WEE, SP_PAL, ART, sprites, TURNS, sceneOf, choose, shamFrame, stopAt, CAST, CAST_PAL, BODY,
    ADULT, KID, BAND, PIPER_T, DRUMMER_T, WEE_F, SHAMROCKS, BANNER, BOAT, TABLE, PLATE, LOAF, SCARF, NOTE, WAVES, RIVERS, GREENS, PIN,
  },
});
} // end of the show's own code
}
