// Skyfolk 0.3.3, show file "maine-maple-sunday-us": built from src/seasons/maine-maple-sunday-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "maine-maple-sunday-us";
export const helpers = ["diary","embers","props","route","spots","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, EMBER_LEAN, LOOKS, PAL, WILD, blank, blankFirst, bob, byTop, cardLeg, cardSpots, cast, castPass, cell, defineSeason, diaryMark, diaryOf, dots, edgeStrip, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, flyby, follow, fr, frameHtml, grid, groupPass, hl, imgHtml, lazyArt, legDir, legOnCard, line, nod, onLeg, out, ownCard, pen, pickCard, propLive, propSet, puff, px, rise, route, routeToCard, routeVia, safe, setDecor, shown, skyLook, snowTop, spotFrame, stamp, stretchLeg, tint, walkOff, walkRoute, windOf } = K;
{ // the show's own code
// maine-maple-sunday-us: Maine Maple Sunday (Maine, the fourth Sunday in March and the Saturday before it; two open days at a sugarhouse: the buckets checked in the night frost, the fire lit at dawn, a pancake breakfast and a walk to the tapped maples in the morning, the boil and a taste in the afternoon with a hay wagon rolling past, the syrup drawn off at dusk and the last boil by firelight in the evening; the sap runs only in the cold)
//
// A small wooden sugarhouse stands on one card: a steady ember fire under
// the pan (seen through the open door), wood smoke from the stovepipe and
// white steam from the vent along the ridge. Tapped maples with covered
// buckets stand on other cards, a farm lane runs along another, and a long
// table with pancakes stands beside the sugarhouse. The syrup maker and a
// visiting family walk the cards between them.
//
// The show reads the thermometer, as the custom does: sap runs only while
// nights freeze and days thaw. sapOf() turns the temperature band into the
// sap: frozen (icicles on the spouts, nothing drips), running by day in the
// cold and the cool (a drop falls into every bucket, the steam at its
// fullest), still at night, and over from the mild up (dry spouts, a thin
// steam), unless the date has been freezing, then a mild day runs too. The
// ground under the lane comes from the weather the same way: mud, frozen
// ruts, dust, or snow.

// ---- art
const MM_PAL = {
  ...PAL, ...EMBER,
  W: "#8b5a35", X: "#5f3b22", O: "#4d4542", T: "#a3abb3", t: "#6d757d", P: "#dfe5ea", M: "#c27417", N: "#f1b552",
  R: "#77685a", Q: "#53473d", U: "#3f80c8", C: "#d9a35a", Y: "#e3c45a", D: "#6b4a2e", G: "#9a7650", Z: "#8f969d",
  J: "#c9ad82", K: "#8a4b25", L: "#4a2614", I: "#cfe9f7", V: "#c5cfd9",
  1: "#a8342b", 2: "#3f7b4b", 3: "#c9952b", 4: "#3d6aa8", 5: "#3b3f4a", 6: "#5d3c22", 7: "#2f2a26",
}; // W X boards and their shade (also split wood), O roof, T t tin, P steel, M N amber, R Q trunk, U tubing, C pancake, Y hay,
// D G mud, Z frozen ruts, J dust, K L the bay horse, I ice, V the edge of a steam wisp; 1 2 3 4 the jackets (barn red, green, mustard, blue), 5 trousers, 6 boots, 7 dark hair

// One figure facing right: a top (head and jacket) and legs, drawn once with
// capitals (H hair, J jacket, L trousers, B boots) and tinted per person.
// Adults 12 × 18, the child 10 × 14.
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHsssss..", "....ssss....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...LLLLLL...",
];
const AD_LEGS = {
  a: ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".LL......LL.", ".BB......BB.", ".BBB.....BBB"],
  pass: ["....LLLL....", "....LLL.....", "....LLL.....", "....LL......", "....BB......", "....BBB....."],
  b: ["...LL..LL...", "...LL...LL..", "...LL....LL.", "..LL.....LL.", "..BB.....BB.", "..BBB....BBB"],
  pass2: ["....LLLL....", ".....LLL....", ".....LL.....", ".....LL.....", ".....BB.....", ".....BBB...."],
  stand: ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "...BB..BB...", "..BBB..BBB.."],
  jump: ["..LL...LL...", ".LL.....LL..", ".BB......BB.", ".BBB.....BBB", "............", "............"],
  slip: [".LL......LL.", "LL........LL", "LL........LL", "BB........BB", "BBB......BBB", "............"],
};
const AD_ARMS = {
  swing: { 10: ".sJJJJJJ..s." },
  up: { 6: ".s.JJJJJJ.s.", 7: ".JJJJJJJJJJ.", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  out: { 8: "sJJJJJJJJJJs", 9: "..JJJJJJJJ..", 10: "...JJJJJJ..." },
  point: { 8: "..JJJJJJJJJs", 10: "..sJJJJJJ..." },
  wave: { 4: "...HHsssss.s", 5: "....ssss..J.", 6: "...JJJJJJ.J.", 7: "..JJJJJJJJJ.", 10: "..sJJJJJJ..." },
  taste: { 4: "...HHsssssMw", 5: "....ssss.sww", 6: "...JJJJJJJJ.", 10: "..sJJJJJJ..." },
  feed: { 9: "..JJJJJJJJJ.", 10: "..JJJJJJJsXW", 11: "...LLLLLLXWW" },
  rake: { 9: "..JJJJJJJJJ.", 10: "..JJJJJJJJs." },
  ladle: { 2: "...HHsssss.t", 3: "...Hssskss.T", 4: "...HHsssssTM", 5: "....ssss..s.", 6: "...JJJJJJJJ.", 7: "..JJJJJJJJ..", 10: "..sJJJJJJ..." },
  rub: { 8: "..JJJJJJJJs.", 9: "..JJJJJJJJs.", 10: "...JJJJJJ..." },
  carry: { 10: ".sJJJJJJJJs." },
};
const KD_TOP = [
  "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "..HHssss..",
  "...JJJJ...", "..JJJJJJ..", "..JJJJJJ..", "..sJJJJs..", "...LLLL...",
];
const KD_LEGS = {
  a: ["..LL..LL..", ".LL....LL.", ".BB....BB.", ".BB....BBB"],
  pass: ["...LLL....", "...LLL....", "...BB.....", "...BBB...."],
  b: ["..LL..LL..", "..LL...LL.", "..BB...BB.", "..BB...BBB"],
  pass2: ["...LLL....", "....LL....", "....BB....", "....BBB..."],
  stand: ["..LL..LL..", "..LL..LL..", "..BB..BB..", ".BBB..BBB."],
  jump: [".LL...LL..", ".BB....BB.", "..........", ".........."],
  slip: ["LL......LL", "LL......LL", "BB......BB", ".........."],
};
const KD_ARMS = {
  swing: { 8: ".sJJJJJ.s." },
  up: { 5: ".s.JJJJ.s.", 6: ".JJJJJJJJ.", 7: "...JJJJ...", 8: "...JJJJ..." },
  out: { 7: "sJJJJJJJJs", 8: "...JJJJ..." },
  taste: { 3: "..HssskssM", 4: "..HHssssw.", 5: "...JJJJJs.", 8: "..sJJJJ..." },
  wave: { 3: "..Hssskss.", 4: "..HHssss.s", 5: "...JJJJ.J.", 6: "..JJJJJJJ.", 8: "..sJJJJ..." },
  reach: { 4: "..HHssss.s", 5: "...JJJJ.s.", 6: "..JJJJJJJ.", 8: "..sJJJJ..." },
};
// the child seated on the bench, a forkful of pancake raised
const KD_EAT = [
  "..........", "..........", "...HHHH...", "..HHHHHH.T", "..HHssssT.", "..Hssskss.", "..HHssssC.",
  "...JJJJJs.", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJ..", "...LLLLLL.", "...LLLLLL.", "........BB",
];
const W4 = ["a", "pass", "b", "pass2"];
// frames: walk 0-3, jump 4, slip 5, stand 6, then the extra poses
function sheet(top, legs, arms, extra) {
  const up = (a) => (a ? fr(top, a) : top);
  return [
    ...W4.map((k, i) => [...up(i % 2 ? arms.swing : null), ...legs[k]]),
    [...up(arms.up), ...legs.jump], [...up(arms.out), ...legs.slip], [...top, ...legs.stand],
    ...extra.map(([a, l]) => (Array.isArray(a) ? a : [...up(arms[a]), ...legs[l || "stand"]])),
  ];
}
// the syrup maker: 7 feed (a split log to the firebox), 8 ladle (a taste held
// up), 9 point, 10-11 carry (a sap bucket in each hand), 12 rub (hands
// rubbed), 13 rake (the feed pose, no log), 14 wave
const MAKER_RAW = sheet(AD_TOP, AD_LEGS, AD_ARMS, [["feed"], ["ladle"], ["point"], ["carry", "a"], ["carry", "b"], ["rub"], ["rake"], ["wave"]]);
const BUCKETS = (f) => dots(f, [0, 1, 2, 9, 10, 11].flatMap((x) => [[x, 11, "T"], [x, 12, "T"], [x, 13, "t"]]));
const MAKER0 = MAKER_RAW.map((f, i) => (i === 10 || i === 11 ? BUCKETS(f) : f));
// a visitor: 7 taste (a small cup at the mouth), 8 wave
const ADULT0 = sheet(AD_TOP, AD_LEGS, AD_ARMS, [["taste"], ["wave"]]);
// the child: 7 taste, 8 wave, 9 eat (seated), 10 reach (a hand up to the bucket or the tubing)
const CHILD0 = sheet(KD_TOP, KD_LEGS, KD_ARMS, [["taste"], ["wave"], [KD_EAT], ["reach"]]);
const MF = { stand: 6, feed: 7, ladle: 8, point: 9, carry: 10, rub: 12, rake: 13, wave: 14 };
const F = { jump: 4, slip: 5, stand: 6, taste: 7, wave: 8, eat: 9, reach: 10 };
const PEOPLE = {
  maker: [MAKER0, { H: "a", J: "1", L: "5", B: "6" }],
  parent: [ADULT0, { H: "b", J: "2", L: "5", B: "6" }],
  visitor: [ADULT0, { H: "7", J: "3", L: "u", B: "6" }],
  child: [CHILD0, { H: "y", J: "4", L: "5", B: "6" }],
};
const peopleFrames = (who) => tint(PEOPLE[who][0], PEOPLE[who][1], true);

// The sugarhouse, 44 × 30, the long side: board walls, a raised vent along
// the ridge, a stovepipe at the left end, a small window, the door on the
// right third. Shut and dark (cold); open on the end of the steel pan over
// the firebox's mouth (fire, two frames: the embers stir); open on the
// embers alone (low). The same with snow on the roof, the vent and the pipe.
const DOOR = [29, 36], MOUTH = [31, 35];
function sugarhouse(state, snow) {
  const g = grid(44, 30), [P, H, V] = pen(g);
  V(6, 1, 10, "T"); V(7, 1, 10, "t"); H(5, 8, 0, snow ? "n" : "t");
  H(12, 31, 4, snow ? "n" : "O");
  for (const y of [5, 6]) { H(12, 31, y, "X"); for (let x = 14; x < 31; x += 3) P(x, y, "k"); }
  H(12, 31, 7, "O");
  for (let i = 0; i < 5; i++) H(5 - i, 38 + i, 8 + i, i === 4 ? "X" : "O");
  if (snow) { H(5, 38, 8, "n"); for (let x = 4; x < 40; x += 3) P(x, 9, "n"); P(39, 9, "n"); }
  V(6, 8, 10, "T"); V(7, 8, 10, "t");
  for (let y = 13; y < 30; y++) { H(3, 40, y, "W"); for (let x = 6; x < 40; x += 4) P(x, y, "X"); }
  H(3, 40, 29, "X");
  for (let y = 16; y <= 20; y++) H(9, 14, y, y === 16 || y === 20 ? "X" : "g");
  V(9, 16, 20, "X"); V(14, 16, 20, "X"); V(11, 17, 19, "X");
  const [d0, d1] = DOOR;
  for (let y = 17; y < 30; y++) H(d0, d1, y, "X");
  if (state === "cold") { for (let y = 18; y < 29; y++) H(d0 + 1, d1 - 1, y, "W"); V(d0 + 4, 18, 28, "X"); P(d1 - 2, 23, "y"); return out(g); }
  for (let y = 18; y < 30; y++) H(d0 + 1, d1 - 1, y, "k");
  H(d0 + 1, d1 - 1, 21, "P"); H(d0 + 1, d1 - 1, 22, "P"); H(d0 + 2, d1 - 1, 23, "t");
  for (let y = 24; y < 29; y++) H(d0 + 1, d1 - 1, y, "A");
  const m0 = MOUTH[0], rows = { fire0: ["EFEFE", "FEFEF", "EEEEE"], fire1: ["FEFEF", "EFEFE", "EEEEE"], low: ["kEkkE", "EkEkk", "AEAEA"] }[state];
  rows.forEach((r, i) => [...r].forEach((c, x) => P(m0 + x, 25 + i, c)));
  V(d1 + 1, 17, 29, "X"); V(d1 + 2, 17, 29, "W");
  return out(g);
}
const HOUSE = [false, true].flatMap((s) => ["cold", "fire0", "fire1", "low"].map((k) => sugarhouse(k, s)));
const HOUSE_STATES = { cold: 0, fire: [1, 2], low: 3, snowCold: 4, snowFire: [5, 2], snowLow: 7 };
// The woodpile against the shed (full; a row taken once the fire is lit), with snow or not.
const PILE0 = ["..lWlW..", ".lWlWlW.", "lWlWlWlW", "WlWlWlWl", "lWlWlWlW", "XXXXXXXX"];
const PILE1 = ["........", "........", "lWlW....", "WlWlWlW.", "lWlWlWlW", "XXXXXXXX"];
const snowRow = (f) => { const out = f.map((r) => r.split("")); for (let x = 0; x < 8; x++) { const y = out.findIndex((r) => r[x] !== "."); if (y >= 0) out[y][x] = "n"; } return out.map((r) => r.join("")); };
const PILE = [PILE0, PILE1, snowRow(PILE0), snowRow(PILE1)];
// The syrup can, a plain tin pail: empty, filling, full (its rim amber).
const CAN = ["TTTTT", "TNNNT", "TMMMT"].map((rim) => [".ttt.", "t...t", rim, "TTTTT", "TtTTT", "TTTTT"]);
const THREAD = [["NM", "MN", "NM", "MN", "NM", "MN"], ["MN", "NM", "MN", "NM", "MN", "NM"]];

// A tapped maple, 10 × 26: the trunk and two bare bough stubs, a spout and
// a covered tin bucket on its hook. 0 dry, 1 an icicle on the spout, 2 and 3
// the same with snow on the lid. Two maples on a wide card stand 20 px apart
// with the sap tubing sagging from spout to spout.
const SPOUT = [7, 12]; // where a drop leaves the spout (art px)
function maple(icicle, snowLid) {
  const g = grid(10, 26), [P, H, V] = pen(g);
  // bare boughs forking from the trunk, cut by the top of the frame
  line(g, 2, 7, 0, 1, "R"); line(g, 3, 6, 3, 0, "R"); line(g, 5, 7, 8, 1, "R"); P(1, 3, "R"); P(9, 2, "R"); P(5, 2, "R"); P(4, 3, "R"); P(7, 0, "R");
  for (let y = 7; y < 26; y++) { H(2, 4, y, "R"); P(5, y, "Q"); }
  for (const [x, y] of [[3, 9], [2, 12], [4, 18], [3, 22]]) P(x, y, "Q");
  H(1, 6, 25, "R"); P(6, 24, "R"); P(1, 24, "R"); P(6, 25, "Q");
  H(6, 7, 11, "T"); V(6, 12, 14, "k");
  H(5, 9, 15, snowLid ? "n" : "t"); if (snowLid) H(6, 8, 14, "n");
  for (let y = 16; y <= 20; y++) { H(6, 8, y, "T"); P(9, y, "t"); }
  if (icicle) { P(7, 12, "I"); P(7, 13, "I"); }
  return out(g);
}
const MAPLE = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, s]) => maple(i, s));
const PAIR_DX = 20;
const MAPLE_PAIR = MAPLE.map((f) => {
  let g = stamp(stamp(blank(30, 26), f, 0, 0), f, PAIR_DX, 0);
  const pts = [];
  for (let x = 8; x < PAIR_DX + 6; x++) { const t = (x - 8) / (PAIR_DX - 2); pts.push([x, 11 + Math.round(Math.sin(t * Math.PI) * 2), "U"]); }
  return dots(g, pts);
});
// Old snow lying at a root or the shed's foot (12 × 3).
const PATCH = [["..nnnnnn....", ".nnnnwnnnnn.", "nnwnnnnnnwnn"]];
// The farm lane along a card, a 16 × 3 tile: mud (dark ruts, a wet glint), frozen (hard grey ruts, frost), dry (dust).
const LANE = [
  ["DDDDDDDDDDDDDDDD", "DaaDDDGDDDaaDDDD", "DDDDDDDDDDDDDGDD"],
  ["ZZZZZZZZZZZZZZZZ", "ZttZZZnZZZttZZZZ", "ZZZZZnZZZZZZZZZZ"],
  ["JJJJJJJJJJJJJJJJ", "JllJJJJJJJllJJJJ", "JJJJJJJJJJJJJJJJ"],
];
const LANE_F = { mud: 0, frozen: 1, dry: 2 };

// The long table, 38 × 11: a trestle table and its bench; on it a stack of
// pancakes with an amber top (full, half, the plate empty) and a plain syrup
// jug; in the heat a cup of ice cream with an amber cap beside them.
const STACKS = [[".MMMMM.", "CCCCCCC", "CCCCCCC", "CCCCCCC", "nnnnnnn"], [".......", ".......", "MMMMMMM", "CCCCCCC", "nnnnnnn"], [".......", ".......", ".......", ".......", "nnnnnnn"]];
const JUG = [".ww..", ".MM..", "MMMMw", "MMMMw", "MMMM.", ".MM.."];
const CUP = ["..M..", ".MnM.", "nnnnn", ".CCC.", ".CCC.", "..C.."];
function table(stack, hot) {
  let g = blank(38, 11);
  g = stamp(g, STACKS[stack], 6, 1);
  g = stamp(g, JUG, 17, 0);
  if (hot) g = stamp(g, CUP, 25, 0);
  g = stamp(g, ["W".repeat(38), "X".repeat(38)], 0, 6);
  g = dots(g, [3, 4, 33, 34].flatMap((x) => [8, 9, 10].map((y) => [x, y, "X"])));
  g = stamp(g, ["W".repeat(20)], 9, 8);
  return dots(g, [[10, 9, "X"], [10, 10, "X"], [27, 9, "X"], [27, 10, "X"]]);
}
const TABLE = [false, true].flatMap((hot) => [0, 1, 2].map((s) => table(s, hot)));
// small things: a plate with a pancake (carried at the door on a phone), a steam wisp
const PLATE = [[".MCC.", "nnnnn"]];
const WISP = [[".VV..", "VnnV.", ".VnnV", "..VV."], ["..VV.", ".VnnV", "VnnV.", ".VV.."], [".VVV.", "VnnnV", ".VnV.", "..V.."]];

// The hay wagon, 50 × 18, facing right: one heavy bay horse at a walk (two
// frames), the farmer seated at the front, the wagon with a low rail and its
// hay, a visitor and another child riding on top. No whip.
function wagon(step) {
  const g = grid(50, 18), [P, H, V] = pen(g);
  // the riders: a visitor (mustard jacket) and another child (brown), the farmer at the front (slate),
  // none of them dressed as the maker or the family's child, who are on the cards meanwhile
  const bust = (x, y, hair, coat, w) => { H(x + 1, x + 3, y, hair); H(x, x + 3, y + 1, hair); H(x, x + 3, y + 2, "s"); P(x + 3, y + 2, "k"); H(x, x + 3, y + 3, "s"); for (let k = y + 4; k <= 8; k++) H(x - 1, x + w, k, coat); };
  bust(9, 0, "7", "3", 4); bust(19, 1, "7", "6", 3); bust(30, 0, "b", "5", 4);
  for (let y = 6; y <= 9; y++) H(3 + (y === 6 ? 2 : 0), 34 - (y === 6 ? 3 : 0), y, "Y");
  for (const [x, y] of [[6, 7], [11, 8], [17, 7], [22, 8], [27, 7], [32, 8]]) P(x, y, "b");
  V(2, 5, 9, "X"); V(35, 5, 9, "X");
  H(2, 35, 10, "W"); H(2, 35, 11, "X");
  for (const cx of [8, 28]) {
    for (let y = 12; y <= 17; y++) for (let x = cx - 3; x <= cx + 2; x++) { const r = Math.hypot(x + 0.5 - cx, y + 0.5 - 15); if (r <= 3) P(x, y, r > 2 ? "a" : r < 1 ? "l" : "."); }
    P(cx - 1 + (step ? 1 : 0), 13 + (step ? 1 : 0), "a");
  }
  line(g, 36, 10, 40, 9, "X");
  for (let y = 6; y <= 11; y++) H(38, 46, y, "K");
  H(39, 45, 12, "K");
  for (let y = 2; y <= 6; y++) H(44, 46, y, "K");
  H(45, 49, 2, "K"); H(45, 49, 3, "K"); H(46, 49, 4, "K"); P(47, 1, "K"); P(48, 2, "k");
  V(43, 3, 6, "L"); V(42, 5, 7, "L"); V(37, 6, 10, "L");
  const legs = step ? [[39, 0], [41, 1], [44, 1], [46, 0]] : [[39, 1], [41, 0], [44, 0], [46, 1]];
  for (const [x, s] of legs) { V(x + s, 12, 16, "K"); P(x + s, 17, "L"); }
  return out(g);
}
const WAGON = [wagon(0), wagon(1)];

const A = (frames, o) => ({ frames, pal: MM_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, A(peopleFrames(who))], [`${who}Snow`, A(snowTop(peopleFrames(who), { rel: true }), { ring: false })]])),
  house: A(HOUSE), pile: A(PILE), can: A(CAN), thread: A(THREAD, { ring: false }),
  maple: A(MAPLE), maplePair: A(MAPLE_PAIR), patch: A(PATCH, { ring: false }), lane: A(LANE, { ring: false }),
  table: A(TABLE), plate: A(PLATE), wisp: A(WISP, { ring: false }), wagon: A(WAGON),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const COLD = ["cold", "cool"];
// The sap: frozen in the freezing band; running by day in the cold and the
// cool (still at night); over from the mild up, unless the date has seen
// the freezing band (st.frost): the night froze, so a mild day runs too.
function sapOf(ctx, st = {}) {
  const b = ctx.band;
  if (b === "freezing") return "frozen";
  if (COLD.includes(b) || (b === "mild" && st && st.frost)) return ctx.phase === "night" ? "still" : "running";
  return "over";
}
// The steam from the vent: none while the fire is out, full while the fire
// burns and the sap runs, else a thin steam.
const steamOf = (ctx, house, sap) => (!house || house === "cold" ? 0 : house === "fire" && sap === "running" ? 2 : 1);
// The ground under the lane: snow (the caps carry it, no lane), mud (rain,
// just after rain, or the thaw of the cold and the cool), frozen ruts, dust.
function groundOf(ctx) {
  const f = ctx.family;
  if (f === "snow") return "snow";
  if (f === "rain" || f === "storm" || (ctx.wet || 0) > 0) return "mud";
  if (ctx.band === "freezing") return "frozen";
  return COLD.includes(ctx.band) ? "mud" : "dry";
}
// Old snow lying at the roots and the shed's foot: freezing and cold, when it is not snowing.
const patchesOf = (ctx) => (ctx.band === "freezing" || ctx.band === "cold") && ctx.family !== "snow";
// One scene for each time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening); the morning and the afternoon open with
// their own scene, then take turns with it.
const SCENE_OF = ["freeze", "fire", "tour", "ride", "drawoff", "late"];
const OPENER = { tour: "breakfast", ride: "boil" };
// The house's state as a sequence of that scene starts.
const HOUSE_AT = { freeze: "cold", fire: "cold", breakfast: "fire", tour: "fire", boil: "fire", ride: "fire", drawoff: "fire", late: "low" };
function plan(ctx, st = {}) {
  st = st || {};
  const scene = SCENE_OF[cell(ctx)], wild = WILD(ctx.family), sap = sapOf(ctx, st);
  const house = scene === "fire" && st.lit ? "fire" : scene === "drawoff" && st.drawn ? "low" : HOUSE_AT[scene];
  const snowy = ctx.family === "snow" || ctx.band === "freezing";
  return {
    scene, ...(OPENER[scene] ? { opener: OPENER[scene] } : {}),
    house, sap, steam: steamOf(ctx, house, sap), ground: groundOf(ctx), patches: patchesOf(ctx), snowy,
    lids: ctx.family === "snow", tour: !wild, ride: !wild, rainy: ctx.family === "rain",
    hot: ctx.band === "hot", lean: EMBER_LEAN[windOf(ctx)], straws: windOf(ctx) === 2,
    lit: !!st.lit, drawn: !!st.drawn,
  };
}
// The scene a sequence plays: the opener first, then the scene and the
// opener in turn; in wild weather (no walk to the maples, no ride) the
// opener only.
function sequenceOf(P, n) {
  if (!P.opener) return P.scene;
  if (P.scene === "tour" && !P.tour) return P.opener;
  if (P.scene === "ride" && !P.ride && !P.tour) return P.opener;
  return n % 2 ? P.scene : P.opener;
}
// a house state with snow on its roof or not
const houseState = (P, s) => (P.snowy ? `snow${s[0].toUpperCase()}${s.slice(1)}` : s);
// a maple's frame: the icicle when frozen, snow on the lid in snow
const mapleFrame = (P) => (P.sap === "frozen" ? 1 : 0) + (P.lids ? 2 : 0);
const tableFrame = (stack, P) => stack + (P.hot ? 3 : 0);

// ---- the scenery: one window's sugarhouse, maples, lane and table
// The sugarhouse's box: the woodpile at its left end, the house (92 px with
// its outline) in the middle, the can at its right end.
const HOUSE_W = 144, HOUSE_PAD = (HOUSE_W - 92) / 2 + 2;
// where things are on the house's card, viewport px (null: no house shown):
// the door, the maker's place beside it, the visitors' place before it
function houseAt(M) {
  const b = propLive(M.house) && firstBox(M.house);
  if (!b) return null;
  const left = b.x + HOUSE_PAD, foot = b.y + b.h, door = left + DOOR[0] + DOOR[1] + 1;
  return { b, left, foot, door, side: door + 20, front: door - 26, pile: b.x + 12, can: b.x + HOUSE_W - 7, vent: [left + 24, left + 62], ventY: foot - 54 };
}
function moreHtml(S, box) {
  const D = box.data, h = box.h;
  let s = frameHtml(S.pile, D.pile + (D.snow ? 2 : 0), 2, h - S.pile.h);
  if (D.patch) s = imgHtml(S.patch, 14, h - S.patch.h + 2) + s + imgHtml(S.patch, HOUSE_W - 46, h - S.patch.h + 2);
  if (D.can >= 0) s += frameHtml(S.can, D.can, HOUSE_W - S.can.w, h - S.can.h, { cls: "mm-can" });
  if (D.thread) s += frameHtml(S.thread, 0, HOUSE_W - (S.can.w + S.thread.w) / 2, h - S.can.h - S.thread.h + 4, { cls: "mm-thr" });
  return s;
}
function setScenery(run, S, P) {
  const M = run.mm, phone = innerWidth < 600, cards = DECOR.forDecor(run.owner), own = ownCard(run);
  if (!propLive(M.house)) {
    const card = pickCard(cards, 150, { own, room: 96, spot: { w: HOUSE_W, up: S.house.h - 2 } }); // a card with a blank spot above it for the house first
    if (card) {
      M.houseEl = card.el;
      M.house = emberFire(run, card, {
        id: "sugarhouse", sprite: S.house, frames: HOUSE_STATES, lit: HOUSE, state: houseState(P, P.house), w: HOUSE_W, at: 0.4,
        glow: 46, glowAt: [MOUTH[0] * 2 + 5, 52], smokeAt: [14, 2],
        data: { pile: P.lit ? 1 : 0, can: P.drawn ? 2 : -1, thread: false, snow: P.snowy, patch: P.patches },
        more: (box) => moreHtml(S, box),
        drawn: (box) => { const t = box.el.querySelector(".mm-thr img"); if (t) t.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-2 * S.thread.w}px)` }], { duration: 500, easing: "steps(2)", iterations: Infinity }); },
        grow: (box) => fadeIn(box, 1200), leave: fadeOut,
      });
      // the long table beside the sugarhouse when its card is wide, else on another card
      const tcard = phone ? null : card.width >= 320 ? card : pickCard(cards, 110, { own, avoid: [card.el], room: 40, spot: { w: S.table.w, up: S.table.h - 2 } });
      if (tcard) {
        M.tableEl = tcard.el;
        M.table = run.decorate({
          id: "table", zone: "centre-top", at: tcard === card ? 0.85 : 0.5, w: S.table.w, h: S.table.h, inset: 8, sink: 2,
          ...(tcard === card ? { follow: M.house } : {}),
          pick: (cs) => cs.filter((c) => c.el === tcard.el), data: { f: tableFrame(0, P) },
          draw: (box) => { box.el.innerHTML = frameHtml(S.table, box.data.f, 0, 0); }, grow: fadeIn, leave: fadeOut,
        });
      }
    }
  }
  if (!propLive(M.maples) && M.houseEl) {
    // the cards with a blank spot above them for a maple first, so a maple stands clear of the card above's controls and text
    const free = blankFirst(byTop(cards, (c) => c.el !== M.houseEl && c.el !== M.tableEl && c.width >= 70 && c.top < innerHeight * 0.9), { w: S.maple.w, up: S.maple.h - 2 });
    const spots = free.slice(0, phone ? 2 : 3).map((c, i) => ({ el: c.el, frac: [0.25, 0.7, 0.45][i], frame: mapleFrame(P), pair: !phone && c.width >= 420 }));
    if (!spots.length && M.tableEl && M.tableEl !== M.houseEl) spots.push({ el: M.tableEl, frac: 0.1, frame: mapleFrame(P), pair: false });
    if (spots.length) {
      M.maples = cardSpots(run, "maples", spots, {
        h: S.maple.h, sprite: (box) => (box.data.spots.find((s) => s.el === box.card.el).pair ? S.maplePair : S.maple),
        drawn: (box, s) => {
          const sp = s.pair ? S.maplePair : S.maple, x0 = s.x0 - box.x, y0 = box.h - sp.h;
          if (box.data.patch) box.el.insertAdjacentHTML("afterbegin", imgHtml(S.patch, x0 - 6, box.h - S.patch.h + 2) + (s.pair ? imgHtml(S.patch, x0 + PAIR_DX * 2 - 6, box.h - S.patch.h + 2) : ""));
          if (box.data.drip) for (const dx of s.pair ? [0, PAIR_DX] : [0]) dripAt(box.el, x0 + (SPOUT[0] + dx) * 2, y0 + SPOUT[1] * 2 + 1, dx);
        },
      });
      Object.assign(M.maples.data, { patch: P.patches, drip: P.sap === "running" });
      DECOR.redraw(M.maples);
    }
  }
  const taken = new Set([M.houseEl, M.tableEl, ...(propLive(M.maples) ? M.maples.data.spots.map((s) => s.el) : [])]);
  if (!propLive(M.lane) && P.ground !== "snow" && M.houseEl && (!phone || cards.length >= 3)) {
    // the widest card left, those with a blank strip above them for the lane first
    const c = blankFirst(cards.filter((k) => !taken.has(k.el) && k.width >= 120 && k.top < innerHeight * 0.9).sort((a, b) => b.width - a.width), { w: 120, up: 4 })[0];
    if (c) {
      M.laneEl = c.el;
      M.lane = edgeStrip(run, "lane", { h: 6, inset: 10, sink: 3, data: { ground: P.ground }, sprite: () => S.lane, frames: (box) => LANE_F[box.data.ground] || 0, pick: (cs) => cs.filter((k) => k.el === c.el), keep: () => !M.lane || M.lane.data.ground !== "snow" });
    }
  }
  // every sequence: the things as the weather has them now
  setDecor(M.lane, "ground", P.ground);
  if (propLive(M.maples)) {
    const d = M.maples, f = mapleFrame(P);
    if (d.data.patch !== P.patches || d.data.drip !== (P.sap === "running")) { d.data.patch = P.patches; d.data.drip = P.sap === "running"; DECOR.redraw(d); }
    for (const s of d.data.spots) if (s.frame !== f) spotFrame(d, s, f);
  }
  if (propLive(M.house)) { setDecor(M.house, "snow", P.snowy); setDecor(M.house, "patch", P.patches); }
}
// one drop leaving a spout and falling to the bucket's lid, again and again, out of step
function dripAt(parent, x, y, seed) {
  parent.insertAdjacentHTML("beforeend", `<div class="mm-drop" style="position:absolute;left:${x}px;top:${y}px;width:2px;height:3px;background:${MM_PAL.I};box-shadow:0 0 0 1px ${MM_PAL.U}55;opacity:0"></div>`);
  parent.lastElementChild.animate([{ transform: "translateY(0)", opacity: 0 }, { transform: "translateY(0)", opacity: 1, offset: 0.35 }, { transform: "translateY(5px)", opacity: 1, offset: 0.8 }, { transform: "translateY(6px)", opacity: 0 }],
    { duration: 1400, delay: -((seed * 37) % 1400), iterations: Infinity, easing: "ease-in" });
}
// The steam from the ridge vent, at the window's level (run.mm.steam): two
// pale puffs every 2.4 s, or four every 1.2 s along the vent, leaning with the wind.
function steamTick(run) {
  const M = run.mm;
  if (run.dead || !propLive(M.house)) return;
  const h = houseAt(M), lvl = M.steam || 0;
  if (h && lvl && DECOR.state === "shown") {
    const n = lvl > 1 ? 4 : 2, lean = EMBER_LEAN[windOf(run.ctx())], sp = sprites().wisp;
    for (let i = 0; i < n; i++) {
      const x = h.vent[0] + ((h.vent[1] - h.vent[0]) * (i + 0.2 + Math.random() * 0.6)) / n;
      rise(run, M.house.g, sp, x, h.ventY + 2, { frame: (i + Math.floor(Math.random() * 3)) % 3, dx: lean + (Math.random() - 0.3) * 6, up: lvl > 1 ? 18 : 12, ms: 1900, delay: i * 180, op: lvl > 1 ? 0.95 : 0.7, clear: true });
    }
  }
  run.later(lvl > 1 ? 1200 : 2400, () => steamTick(run));
}

// ---- the people
// the actors' names (data-sf-actor)
const ACTOR = { maker: { name: "maker" }, parent: { name: "parent" }, child: { name: "child" }, visitor: { name: "visitor" } };
const FIT = { adult: { umbrella: [4, -16], mouth: [5, 9], glow: 80 }, kid: { umbrella: [0, -14], mouth: [5, 7], glow: 64 } };
function person(X, who, name, o = {}) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1, fit = who === "child" ? FIT.kid : FIT.adult;
  const lk = o.look || look;
  const a = C.actor(S[who], ACTOR[name].name, {
    speed: (o.speed || 62) * k, cycle: 480 / k,
    dress: (el) => {
      LOOKS.dress(run, el, lk, { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth });
      if (X.P.ground === "mud") follow(run, el, splasher(X), 260);
    },
  });
  a.base = a.speed;
  return a;
}
// On the muddy lane a walker goes at 0.8 of their speed and throws a little mud every second step.
const onLane = (X, L) => !!(L && L.c && L.c.el === X.M.laneEl && X.P.ground === "mud");
const slow = (X, a, L) => { a.speed = a.base * (onLane(X, L) ? 0.8 : 1); return true; };
function splasher(X) {
  let last = null, n = 0;
  return (pos) => {
    const lane = propLive(X.M.lane) && firstBox(X.M.lane), moved = last && Math.abs(pos.x - last) > 3;
    last = pos.x;
    if (!lane || !moved || pos.x < lane.x || pos.x > lane.x + lane.w || Math.abs(pos.y - (lane.y + lane.h)) > 10 || n++ % 2) return;
    puff(X.run, pos.x, pos.y - 1, { n: 2, spread: 10, colour: MM_PAL.D, dy: -2, ms: 380 });
  };
}
const hold = (X, a, f, ms, d = a.d) => $(X.C.hold([[a, f, d]], ms, 360));
// The leg on the house's card, and where the door, the woodpile and the can are along it.
// A route's leg covers only part of its card: it is lengthened to reach the
// places of a beat (lo … hi, viewport px), its way kept.
const reach = (L, lo, hi) => (legDir(L) > 0 ? stretchLeg(L, lo, hi, 14) : stretchLeg(L, hi, lo, 14));
function houseLeg(X) {
  const k = legOnCard(X.legs, X.M.houseEl), h = houseAt(X.M);
  return k >= 0 && h ? { k, L: reach(X.legs[k], h.front - 60, h.can + 8), ...h } : null;
}
function mapleOn(X) {
  const d = propLive(X.M.maples);
  if (!d) return null;
  for (let k = 0; k < X.legs.length; k++) { const s = d.data.spots.find((p) => p.cx != null && X.legs[k].c && p.el === X.legs[k].c.el); if (s) return { k, s, L: reach(X.legs[k], s.cx - 40, s.cx + 40) }; }
  return null;
}
const tableOn = (X) => { const b = propLive(X.M.table) && firstBox(X.M.table), k = b ? legOnCard(X.legs, b.card.el) : -1; return k >= 0 ? { k, L: reach(X.legs[k], b.x, b.x + 44), b, seat: b.x + 20 } : null; };
const stack = (X, s) => propSet(X.run, X.M.table, tableFrame(s, X.P));
const fire = (X, s, ms) => emberSet(X.run, X.M.house, houseState(X.P, s), ms);
// the maker answers the sky (at the door when there is no maple to visit)
async function skyBeat(X, a) {
  const k = X.P.sap === "frozen" || skyLook(X.ctx, { warm: true }) === "warm" ? MF.rub : skyLook(X.ctx) === "palm" ? MF.point : MF.stand;
  await hold(X, a, k, 1600);
  nod(X.run, a);
  return hold(X, a, MF.stand, 500);
}
// A family's walk (castPass legs) with its stops, the slip on ice and the mud.
function family(X, list, stops) {
  return groupPass(X.C, X.legs, list, {
    side: X.side, gap: 24, stand: F.stand, stops, edge: 24,
    legStart: (m, g, L) => slow(X, m.a, L),
    slip: X.look.slip && { frame: F.slip, who: (m) => m.i === 0, min: 90 },
  });
}
const kin = (X, withChild = true) => {
  const list = [{ i: 0, a: person(X, "parent", "parent") }];
  if (withChild) list.push({ i: 1, a: person(X, "child", "child", { speed: 66 }) });
  return list;
};
// the family's stop at the door: a taste of warm syrup from the maker's ladle
// (the visitors stand before the door, the maker beside it); at the door
// umbrellas are put away, as at the table
function tasteStop(X, hl, list, maker) {
  const spots = list.map((m, i) => ({ leg: hl.k, x: onLeg(hl.L, hl.front - i * 24) }));
  return {
    leg: hl.k, x: spots[0].x, spots, indoor: true,
    action: async () => {
      if (maker) await hold(X, maker, MF.ladle, 900, -1);
      await $(X.C.hold(list.map((m) => [m.a, F.taste, 1]), 1700, 400));
      if (maker) X.C.pose(maker, MF.stand, -1);
      return true;
    },
  };
}
// the table: the child sits and eats, the stack goes full → half → empty; the
// hot band: the ice cream, the stack left whole
function tableStop(X, t, list) {
  const kid = list.find((m) => m.i === 1) || list[0];
  return {
    leg: t.k, x: onLeg(t.L, t.seat + legDir(t.L) * 22), indoor: true,
    action: async () => {
      const a = kid.a;
      stack(X, 0);
      await $(X.C.walk(a, t.L, onLeg(t.L, t.seat)));
      if (X.P.hot) { await hold(X, a, F.taste, 2600, 1); return hold(X, a, F.stand, 600); }
      await hold(X, a, a.sp === X.S.child ? F.eat : F.taste, 1300, 1);
      stack(X, 1);
      await hold(X, a, a.sp === X.S.child ? F.eat : F.taste, 1300);
      stack(X, 2);
      return hold(X, a, F.stand, 600);
    },
  };
}
// the maker drops in at the door and plays his beat there, out of the weather
async function atDoor(X, hl, maker, beat) {
  LOOKS.inside(maker.el);
  await $(X.C.drop(maker, hl.L, onLeg(hl.L, hl.side), -1));
  return beat();
}

// ---- the scenes (each inside one castPass; X.legs the route, X.C the cast)
const SCENES = {
  // the small hours: the house dark; the maker by lantern to a maple, lifts the lid and looks
  async freeze(X) {
    const { C, P, legs } = X, a = person(X, "maker", "maker", { speed: 52 }), m = { a }, mp = mapleOn(X), hl = houseLeg(X);
    X.M.steam = 0;
    if (mp) {
      await $(walkRoute(C, legs, m, mp.k, onLeg(mp.L, mp.s.cx - legDir(mp.L) * 16), { leg: (q, L) => slow(X, a, L) }));
      C.pose(a, MF.stand, legDir(mp.L));
      await hold(X, a, MF.point, 1400);
      if (P.sap === "frozen") await hold(X, a, MF.rub, 1800);
      else if (P.sap === "over") { await hold(X, a, MF.stand, 500); bob(X.run, a, [0, -3, 0], 500); await C.wait(700); }
      else { nod(X.run, a); await C.wait(800); }
    } else if (hl) {
      await $(walkRoute(C, legs, m, hl.k, onLeg(hl.L, hl.door)));
      await skyBeat(X, a);
    }
    return walkOff(C, legs, m);
  },
  // dawn: split wood carried from the woodpile to the door, the fire lit, the first steam
  async fire(X) {
    const { C, P, legs, M, run } = X, a = person(X, "maker", "maker", { speed: 56 }), m = { a }, hl = houseLeg(X);
    if (!hl) return walkOff(C, legs, m);
    await $(walkRoute(C, legs, m, hl.k, onLeg(hl.L, hl.pile + 10), { leg: (q, L) => slow(X, a, L) }));
    const trips = P.lit ? 1 : 2;
    for (let i = 0; i < trips; i++) {
      await hold(X, a, MF.rake, 600, -1);
      if (!P.lit && i === 0) setDecor(M.house, "pile", 1);
      a.still = MF.feed;
      await $(C.walk(a, hl.L, onLeg(hl.L, hl.door - 8)));
      a.still = null;
      await hold(X, a, MF.feed, 1000, 1);
      if (!P.lit && i === 0) {
        fire(X, "fire", 2000);
        diaryMark(X.D, "lit");
        M.steam = 1;
        run.later(4000, () => { if (M.steam) M.steam = P.sap === "running" ? 2 : 1; });
      }
      if (i < trips - 1) await $(C.walk(a, hl.L, onLeg(hl.L, hl.pile + 10)));
    }
    await $(C.walk(a, hl.L, onLeg(hl.L, hl.side + (P.hot ? 16 : 0))));
    await hold(X, a, MF.stand, 1800, -1);
    return walkOff(C, legs, m);
  },
  // the morning: the family to the door for a taste, then the pancake breakfast at the long table
  async breakfast(X) {
    const { C } = X, hl = houseLeg(X), t = tableOn(X), list = kin(X);
    const maker = hl ? person(X, "maker", "maker") : null, stops = [];
    if (hl) stops.push(tasteStop(X, hl, list, maker));
    if (t) stops.push(tableStop(X, t, list));
    else if (hl) stops.push(plateStop(X, hl, list));
    let done = false;
    const walk = family(X, list, stops).then((r) => { done = true; return r; });
    if (maker) await safe(atDoor(X, hl, maker, async () => { while (!done) await $(C.hold([[maker, [MF.stand, MF.ladle], maker.d]], 1800, 900)); return $(C.exit(maker, -maker.d)); }));
    await walk;
    if (t) stack(X, 0);
  },
  // the tour: the maker leads the family to a tapped maple, points, the child reaches up
  async tour(X) {
    const { C } = X, mp = mapleOn(X), maker = person(X, "maker", "maker"), list = [{ i: 0, a: maker }, ...kin(X).map((m) => ({ ...m, i: m.i + 1 }))];
    const kid = list[2], stops = [];
    if (mp) stops.push({ leg: mp.k, x: onLeg(mp.L, mp.s.cx + legDir(mp.L) * 30), action: () => mapleBeat(X, maker, kid) });
    return groupPass(C, X.legs, list, {
      side: X.side, gap: 24, stand: F.stand, stops, edge: 24, legStart: (m, g, L) => slow(X, m.a, L),
      slip: X.look.slip && { frame: F.slip, who: (m) => m.i === 1, min: 90 },
    });
  },
  // the afternoon's boil: the maker feeds the fire and ladles, the family tastes at the door (the ice cream in the heat)
  async boil(X) {
    const { C, P } = X, hl = houseLeg(X), t = tableOn(X), list = kin(X);
    if (!hl) return family(X, list, []);
    const maker = person(X, "maker", "maker"), stops = [tasteStop(X, hl, list, maker)];
    if (P.hot && t) stops.push(tableStop(X, t, list));
    let done = false;
    const walk = family(X, list, stops).then((r) => { done = true; return r; });
    await safe(atDoor(X, hl, maker, async () => {
      while (!done) {
        await $(C.walk(maker, hl.L, onLeg(hl.L, hl.door + 4)));
        await hold(X, maker, MF.feed, 900, -1);
        await $(C.walk(maker, hl.L, onLeg(hl.L, hl.side + (P.hot ? 16 : 0))));
        if (P.hot) { await hold(X, maker, MF.stand, 600, -1); await $(C.walk(maker, hl.L, onLeg(hl.L, hl.side))); }
        await hold(X, maker, MF.ladle, 900, -1);
      }
      return $(C.exit(maker, 1));
    }));
    await walk;
    if (t) stack(X, 0);
  },
  // the ride: the hay wagon rolls along the bottom of the screen while the family walks to the maples and the maker waves from the door
  async ride(X) {
    const { C, P } = X, mp = mapleOn(X), hl = houseLeg(X), list = kin(X);
    const wagon = P.ride ? X.run.sleep(1500).then((go) => go && hayRide(X)) : null;
    const stops = mp ? [{ leg: mp.k, x: onLeg(mp.L, mp.s.cx + legDir(mp.L) * 22), action: () => mapleBeat(X, null, list[1]) }] : hl ? [tasteStop(X, hl, list, null)] : [];
    let done = false;
    const walk = family(X, list, stops).then((r) => { done = true; return r; });
    if (hl) {
      const maker = person(X, "maker", "maker");
      await safe(atDoor(X, hl, maker, async () => { while (!done) await $(C.hold([[maker, [MF.wave, MF.stand], maker.d]], 1600, 800)); return $(C.exit(maker, -maker.d)); }));
    }
    await Promise.all([walk, wagon]);
  },
  // dusk: the family waves and goes; the syrup drawn off into the can, the fire let down to embers
  async drawoff(X) {
    const { C, P, M } = X, hl = houseLeg(X), list = kin(X);
    const stops = hl ? [{ ...tasteStop(X, hl, list, null), action: () => $(C.hold(list.map((m) => [m.a, F.wave, 1]), 1600, 400)) }] : [];
    const walk = family(X, list, stops);
    if (hl) {
      const maker = person(X, "maker", "maker");
      await safe(atDoor(X, hl, maker, async () => {
        const d = maker.d;
        if (!P.drawn) {
          // the syrup poured from his ladle into the can
          setDecor(M.house, "can", 0);
          await $(C.walk(maker, hl.L, onLeg(hl.L, hl.can - 13)));
          await hold(X, maker, MF.ladle, 700, 1);
          setDecor(M.house, "thread", true);
          await hold(X, maker, MF.ladle, 1300, 1);
          setDecor(M.house, "can", 1);
          await hold(X, maker, MF.ladle, 1600, 1);
          setDecor(M.house, "thread", false);
          setDecor(M.house, "can", 2);
          diaryMark(X.D, "drawn");
          await hold(X, maker, MF.stand, 600, 1);
          await $(C.walk(maker, hl.L, onLeg(hl.L, hl.side)));
          fire(X, "low");
          M.steam = 1;
        } else {
          await $(C.hold([[maker, [MF.rake, MF.stand], d]], 2800, 700));
        }
        await hold(X, maker, MF.stand, 1200, d);
        return $(C.exit(maker, d));
      }));
    }
    await walk;
  },
  // the evening: the last boil by firelight; a visitor's last taste, the last two buckets carried in, the door shut
  async late(X) {
    const { C, legs, M } = X, hl = houseLeg(X), a = person(X, "maker", "maker", { speed: 50 }), m = { a };
    const v = hl ? person(X, "visitor", "visitor") : null;
    const visit = v ? safe(async () => {
      await $(C.drop(v, hl.L, onLeg(hl.L, hl.front), 1));
      await hold(X, v, F.taste, 1900, 1);
      await hold(X, v, F.wave, 900, 1);
      return $(C.exit(v, -1));
    }) : null;
    if (!hl) { await walkOff(C, legs, m); return visit; }
    a.carry = MF.carry;
    await $(walkRoute(C, legs, m, hl.k, onLeg(hl.L, hl.door + 4), { leg: (q, L) => slow(X, a, L) }));
    a.carry = null;
    await hold(X, a, MF.rake, 900, -1);
    await $(C.walk(a, hl.L, onLeg(hl.L, hl.side)));
    await hold(X, a, MF.ladle, 1100, -1);
    await hold(X, a, MF.stand, 600, -1);
    await visit;
    M.steam = 0;
    fire(X, "cold", 3000);
    await hold(X, a, MF.stand, 1800, -1);
    return walkOff(C, legs, m);
  },
};
// at the maple: the maker points, the child reaches up (to the tubing on a pair), and looks
async function mapleBeat(X, maker, kid) {
  const { C } = X;
  if (maker) await hold(X, maker, MF.point, 1200);
  await $(C.hold([[kid.a, F.reach, kid.a.d], ...(maker ? [[maker, MF.point, maker.d]] : [])], 1600, 400));
  if (X.P.sap === "frozen" && maker) await hold(X, maker, MF.rub, 1200);
  return hold(X, kid.a, F.stand, 500);
}
// with no table (a phone): the child eats a pancake standing at the door, the plate in hand
function plateStop(X, hl, list) {
  const kid = list.find((m) => m.i === 1);
  return {
    leg: hl.k, x: onLeg(hl.L, hl.front - 50), indoor: true,
    action: async () => {
      if (!kid) return true;
      const img = X.run.wear(kid.a.el, X.S.plate, 12, 9, "prop");
      await hold(X, kid.a, F.taste, 2400, legDir(hl.L));
      img.remove();
      return true;
    },
  };
}
// The hay wagon across the bottom of the screen, at a walk; mud from its
// wheels on a muddy day, two straws blown off it in the wind.
function hayRide(X) {
  const { run, S, P } = X, d = X.side, ms = 12000, w = S.wagon.w, h = S.wagon.h, yv = (100 * (innerHeight - h / 2 - 1)) / innerHeight;
  const xAt = (t) => (d > 0 ? t : 1 - t) * (innerWidth + w) - w;
  for (let i = 1; i < 8 && P.ground === "mud"; i++) run.later((ms * i) / 8, () => { const x = xAt(i / 8); for (const wx of [16, 56]) puff(run, x + (d > 0 ? wx : w - wx), innerHeight - 4, { n: 2, spread: 10, colour: MM_PAL.D, dy: -3, ms: 420, fixed: true }); });
  if (P.straws) for (const t of [0.35, 0.6]) run.later(ms * t, () => puff(run, xAt(t) + w / 2, innerHeight - h + 10, { n: 2, spread: 6, colour: MM_PAL.Y, dx: 14, dy: -4, ms: 900, fixed: true }));
  return flyby(run, { sprite: S.wagon, name: "wagon", dir: d, ms, frames: 2, frameMs: 420, path: (t) => ({ u: d > 0 ? t : 1 - t, yv }), glow: X.look.glow ? { size: 40, x: 92, y: 20 } : null });
}

// No sugarhouse on a card, or no cards to walk: the maker with two sap
// buckets along the bottom of the screen (a wisp of steam rising off them
// unless it freezes), the child with a pancake plate by day; the wagon in
// the afternoon.
function stroll(run, X0) {
  return castPass(run, { side: X0.side, legs: null }, async (C) => {
    const X = { ...X0, C, legs: null }, a = person(X, "maker", "maker", { speed: 44 });
    a.carry = MF.carry;
    if (X.P.sap !== "frozen") follow(run, a.el, (pos) => { if (Math.random() < 0.15) rise(run, run.stage, X.S.wisp, pos.x + pos.d * 10, pos.y - 8, { up: 14, ms: 1400, op: 0.8, clear: true }); }, 400);
    const kid = X.ctx.phase !== "night" ? person(X, "child", "child", { speed: 44 }) : null;
    if (kid) run.wear(kid.el, X.S.plate, 12, 9, "prop");
    const ride = X.P.scene === "ride" && X.P.ride ? hayRide(X) : null;
    await Promise.all([C.stroll(a, X.side, 12000), kid && C.wait(1400).then((go) => go && C.stroll(kid, X.side, 11000)), ride]);
  });
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), M = run.mm || (run.mm = { seq: 0, side: -1, steam: 0 });
  const D = diaryOf(run, "mmDate");
  if (ctx.band === "freezing") diaryMark(D, "frost");
  const P = plan(ctx, D.st), scene = sequenceOf(P, M.seq++), look = LOOKS.of(ctx);
  M.side = -M.side;
  if (!(await run.settle(1500))) return;
  setScenery(run, S, P);
  if (!M.ticking) { M.ticking = true; run.later(800, () => steamTick(run)); }
  const start = scene === P.scene ? P.house : HOUSE_AT[scene];
  if (propLive(M.house)) emberSet(run, M.house, houseState(P, start), 2000);
  M.steam = steamOf(ctx, start, P.sap);
  if (propLive(M.house)) { setDecor(M.house, "pile", P.lit || start !== "cold" ? 1 : 0); setDecor(M.house, "can", P.drawn ? 2 : -1); }
  if (propLive(M.table)) setDecor(M.table, "f", tableFrame(0, P));
  const X0 = { run, S, ctx, P, look, side: M.side, D, M };
  const pass = DECOR.forPass(run.owner), houseCard = pass.find((c) => c.el === M.houseEl);
  if (!houseCard) { await stroll(run, X0); return run.sleep(1200); }
  const want = new Set([M.houseEl, ...(propLive(M.maples) ? M.maples.data.spots.slice(0, P.rainy ? 1 : 3).map((s) => s.el) : []), ...(M.tableEl ? [M.tableEl] : []), ...(M.laneEl ? [M.laneEl] : [])]);
  // the sugarhouse first, the table next when the scene sits at it, then the rest
  const needT = M.tableEl && (scene === "breakfast" || (scene === "boil" && P.hot));
  const weight = (el) => (el === M.houseEl ? 100 : needT && el === M.tableEl ? 10 : want.has(el) ? 1 : 0);
  let legs = routeVia(run, { side: M.side, want, room: 56, max: 4, tries: 12, enough: [...want].reduce((n, el) => n + weight(el), 0), score: (ls) => ls.reduce((n, g) => n + weight(g.c.el), 0) });
  // the sugarhouse is on every route: else a route that ends on its card, else its card alone
  if (legOnCard(legs, M.houseEl) < 0) legs = (routeToCard(run, M.houseEl, M.side, { room: 56, whole: true }) || { legs: [cardLeg(houseCard, M.side, 16)] }).legs;
  // a breakfast needs the table: a route from it (or else its card after the sugarhouse's)
  if (needT && legOnCard(legs, M.tableEl) < 0) {
    const both = (ls) => ls && legOnCard(ls, M.houseEl) >= 0 && legOnCard(ls, M.tableEl) >= 0;
    const alt = routeVia(run, { side: M.side, want: new Set([M.houseEl, M.tableEl]), start: M.tableEl, room: 40, max: 4, tries: 8 });
    const tc = pass.find((c) => c.el === M.tableEl);
    if (both(alt)) legs = alt;
    else if (tc) legs = [...legs.slice(0, legOnCard(legs, M.houseEl) + 1), cardLeg(tc, M.side, 26)];
  }
  await castPass(run, { side: M.side, legs, stand: F.stand }, (C) => SCENES[scene]({ ...X0, C, legs }));
  await run.sleep(1200);
}

defineSeason({
  id: "maine-maple-sunday-us",
  name: "Maine Maple Sunday",
  aka: ["Maine Maple Weekend"],
  since: "0.3.2",
  cultures: ["usa"],
  region: "Maine",
  date: DATE.weekdayOnOrAfter(3, 21, 6, 2),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the syrup maker", select: '[data-sf-actor="maker"]' },
    decor: { name: "the sugarhouse", id: "sugarhouse", min: 1 },
  },
  internals: {
    ART, MM_PAL, sprites, PEOPLE, MAKER0, ADULT0, CHILD0, HOUSE, HOUSE_STATES, MAPLE, MAPLE_PAIR, PILE, CAN, TABLE, WAGON, LANE, LANE_F, MF, F,
    SCENE_OF, OPENER, HOUSE_AT, SCENES, sapOf, steamOf, groundOf, patchesOf, plan, sequenceOf, houseState, mapleFrame, tableFrame, peopleFrames,
  },
});
} // end of the show's own code
}
