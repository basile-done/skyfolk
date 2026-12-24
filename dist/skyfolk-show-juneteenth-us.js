// Skyfolk 0.3.2, show file "juneteenth-us": built from src/seasons/juneteenth-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "juneteenth-us";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankCost, blankFirst, breath, byTop, cardLeg, castPass, defineSeason, diaryMark, diaryOf, dots, fadeOut, firstBox, follow, fr, frameHtml, grid, lampsLit, lazyArt, mirror, nod, out, padTo, propDrop, puff, px, quietX, routeStepIn, routeStepOut, settleIn, shown, smallHours, snowTop, stamp, steadyGlowHtml, sweat, tint, windOf } = K;
{ // the show's own code
// juneteenth-us: Juneteenth, 19 June (one day: a family's quiet visit to the graves in the morning, the cookout and the red table in the afternoon, a reading from a sheet of paper at dusk, lamps and a festival far off at night)
//
// A family of today, in ordinary good summer clothes, and its neighbours.
// Nothing of the past is drawn: no people of 1865, no soldiers, no chains,
// no flag of any kind, no watermelon, no text. The red is strawberries, a
// red velvet cake and a jug of red hibiscus tea. The church service, the
// parade and the speeches' words are not acted.
//
// The day, by phase (plan() decides; the unit tests pin it down):
//   small hours  the grill stands cold; a parent comes by with a lantern
//                (the show's own quiet scene).
//   dawn         a parent sets the table: the cloth first, then glasses and a
//                bowl; what is set stays (the show's own).
//   morning      grandmother, parent and child come up beside two plain
//                stones, stand quietly while she tells, and go back the way
//                they came; nobody crosses the stones.
//   afternoon    the red table with two elders at it, the grill beside it
//                (a kettle with its lid closed, a platter of barbecued meat
//                on its shelf); a neighbour brings a covered pot, which
//                stays on the table for the date, and comes by again to
//                greet; a child bats a ball a parent pitches.
//   dusk         one reads aloud from a sheet of paper to the two elders and
//                a child; the red table stands by.
//   night        lamps over the table, a neighbour comes by to say good
//                night; a park festival far off.
// Weather: in rain and storm the food goes under clear covers, the jug gets
// a lid, everyone outdoors is under an umbrella and the ball game is left
// out; in snow the food is covered, snow settles on everything and there is
// no game; in heat people sweat; when freezing there is breath; lamps at
// dusk, at night and in fog; in wind and storm the tablecloth and the paper
// flutter and the smoke drifts.
// No figure is at an open fire: the grill's lid is closed, there is no flame.
// A scene stays together: all its pictures and the people who come to them
// on one card (cardSpots), or, with no card wide enough, all on the bottom
// edge of the screen, whole, in the same weather (edgeSpots). Only the ball
// game may move to the nearest card beside, where the table's has no room.

// ---- art
const JT_PAL = {
  ...PAL,
  x: "#b57c55", z: "#996142", q: "#7e4d32", // three skins
  i: "#c9c7c2", // grey hair, grey stone's light
  h: "#b59a6a", // khaki
  f: "#f0b33c", p: "#2f8c86", j: "#8d7cc0", m: "#4f8a5b", // summer clothes: yellow, teal, lavender, green
  t: "#a80f2e", c: "#b31b32", // the tea, the cake
  R: "#b0302b", D: "#4a5058", E: "#959da6", // the grill's enamel lid, its bowl, its smoke
  M: "#a5521f", N: "#6b3015", // glazed barbecued meat
  S: "#99a0a8", T: "#6f7780", // stones
  Y: "#ffe7b0", // the light inside the bandstand
};
const SKINS = ["x", "z", "q"];

// Adults, 12 × 17, facing right. H hair, S skin, C top, A sleeve, L skirt or
// trousers, K legs, B shoes. Front hand at (10, 8), back hand (2, 9).
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHSSSSS..", "...HSSSkSS..", "...HHSSSSS..", "....SSSS....",
  "...CCCCCC...", "..CCCCCCCC..", "..ACCCCCCAS.", "..SCCCCCC...", "...CCCCCC...", "...LLLLLL...",
];
const AD_HAIR = {
  short: { 2: "...HHSSSSS.." },
  round: { 0: "...HHHHHH...", 1: "..HHHHHHHH..", 2: "..HHHSSSSS..", 3: "..HHSSSkSS..", 4: "...HHSSSSS.." },
  bun: { 0: "..HH.HHH....", 1: ".HHHHHHHH...", 2: "..HHHSSSSS.." },
  tied: { 0: "....HHHH....", 1: "...HHHHHH...", 2: ".HHHHSSSSS..", 3: ".HHHSSSkSS.." },
};
const AD_ARMS = {
  swing: { 8: "..CCCCCCCAS.", 9: "..SACCCCC..." },
  up: { 6: ".S.CCCCCC.S.", 7: ".ACCCCCCCCA.", 8: "...CCCCCC...", 9: "...CCCCCC..." },
  // one hand held out in front, telling (well clear of the face)
  tell: { 6: "...CCCCCC..S", 7: "..CCCCCCCAA.", 8: "..ACCCCCC...", 9: "..SCCCCCC..." },
  out: { 8: "SACCCCCCCCAS", 9: "...CCCCCC..." },
};
// Legs: trousers (K the trousers) or a dress (a skirt, bare legs).
const AD_LEGS = {
  trousers: {
    a: ["...LL..LL...", "..KK....KK..", "..KK....KK..", ".KK......KK.", ".BB......BBB"],
    pass: ["....LLLL....", "....KKK.....", "....KKK.....", "....KK......", "....BBB....."],
    b: ["...LL..LL...", "...KK...KK..", "...KK....KK.", "..KK.....KK.", "..BB.....BBB"],
    stand: ["...LL..LL...", "...KK..KK...", "...KK..KK...", "...KK..KK...", "..BBB..BBB.."],
    jump: ["..LL...LL...", ".KK.....KK..", ".BB......BB.", "............", "............"],
    slip: [".LL......LL.", "KK........KK", "KK........KK", "BB........BB", "............"],
  },
  dress: {
    a: ["..LLLLLLLL..", "..LLLLLLLL..", "..SS....SS..", ".SS......SS.", ".BB......BBB"],
    pass: ["..LLLLLLLL..", "..LLLLLLLL..", "....SSS.....", "....SS......", "....BBB....."],
    b: ["..LLLLLLLL..", "..LLLLLLLL..", "...SS....SS.", "..SS.....SS.", "..BB.....BBB"],
    stand: ["..LLLLLLLL..", "..LLLLLLLL..", "...SS..SS...", "...SS..SS...", "..BBB..BBB.."],
    jump: ["..LLLLLLLL..", ".LLLLLLLLLL.", ".BB......BB.", "............", "............"],
    slip: ["..LLLLLLLL..", "SS........SS", "SS........SS", "BB........BB", "............"],
  },
};
// Kids, 10 × 14. Front hand at (8, 7), back hand (2, 8).
const KD_TOP = [
  "...HHHH...", "..HHHHHH..", "..HHSSSS..", "..HSSSkSS.", "..HHSSSS..",
  "...CCCC...", "..CCCCCC..", "..ACCCCAS.", "..SCCCC...", "...LLLL...",
];
const KD_PUFFS = { 0: ".HH...HH..", 1: ".HHHHHHH.." };
const KD_ARMS = {
  swing: { 7: "..CCCCCAS.", 8: "..SACCC..." },
  up: { 5: "S..CCCC..S", 6: ".ACCCCCCA.", 7: "...CCCC...", 8: "...CCCC..." },
  out: { 7: "SACCCCCCAS", 8: "...CCCC..." },
};
const KD_LEGS = {
  trousers: {
    a: ["..LL..LL..", ".KK....KK.", ".KK....KK.", ".BB....BBB"],
    pass: ["...LLL....", "...KKK....", "...KK.....", "...BBB...."],
    b: ["..LL..LL..", "..KK...KK.", "..KK...KK.", "..BB...BBB"],
    stand: ["..LL..LL..", "..KK..KK..", "..KK..KK..", ".BBB..BBB."],
    jump: [".LL...LL..", ".BB....BB.", "..........", ".........."],
    slip: ["LL......LL", "KK......KK", "BB......BB", ".........."],
  },
  dress: {
    a: [".LLLLLLLL.", "..SS..SS..", ".SS....SS.", ".BB....BBB"],
    pass: [".LLLLLLLL.", "...SSS....", "...SS.....", "...BBB...."],
    b: [".LLLLLLLL.", "...SS.SS..", "..SS...SS.", "..BB...BBB"],
    stand: [".LLLLLLLL.", "..SS..SS..", "..SS..SS..", ".BBB..BBB."],
    jump: ["LLLLLLLLLL", ".BB....BB.", "..........", ".........."],
    slip: [".LLLLLLLL.", "SS......SS", "BB......BB", ".........."],
  },
};
// Frames: walk 0–3, jump 4, slip 5, stand 6, both arms up 7, telling 8.
const STAND = 6, UP = 7, TELL = 8, BAT_HIGH = 9, BAT_SWUNG = 10;
function body(top, legs, arms) {
  const up = (a) => fr(top, a || {});
  return [
    [...up(), ...legs.a], [...up(arms.swing), ...legs.pass], [...up(), ...legs.b], [...up(arms.swing), ...legs.pass],
    [...up(arms.up), ...legs.jump], [...up(arms.out), ...legs.slip], [...up(), ...legs.stand], [...up(arms.up), ...legs.stand],
    [...up(arms.tell || arms.up), ...legs.stand],
  ];
}
// Who is who: build, hair, dress or trousers, colours, skin.
const PEOPLE = {
  gran: { hair: "bun", legs: "dress", skin: "z", map: { H: "i", C: "j", A: "j", L: "j", B: "a" } },
  mother: { hair: "round", legs: "dress", skin: "q", map: { H: "k", C: "f", A: "f", L: "f", B: "a" } },
  father: { hair: "short", legs: "trousers", skin: "z", map: { H: "k", C: "w", A: "w", L: "h", K: "h", B: "a" } },
  neighbour: { hair: "tied", legs: "dress", skin: "x", map: { H: "k", C: "p", A: "p", L: "p", B: "a" } },
  elder: { hair: "short", legs: "trousers", skin: "q", map: { H: "i", C: "u", A: "u", L: "h", K: "h", B: "a" } },
  uncle: { hair: "short", legs: "trousers", skin: "q", map: { H: "k", C: "m", A: "m", L: "a", K: "a", B: "k" } },
  girl: { kid: true, legs: "dress", skin: "z", map: { H: "k", C: "p", A: "p", L: "p", B: "w" } },
  boy: { kid: true, legs: "trousers", skin: "x", map: { H: "k", C: "v", A: "v", L: "h", K: "S", B: "w" } },
};
function frames(who) {
  const P = PEOPLE[who];
  const top = P.kid ? fr(KD_TOP, who === "girl" ? KD_PUFFS : {}) : fr(AD_TOP, AD_HAIR[P.hair]);
  const list = body(top, (P.kid ? KD_LEGS : AD_LEGS)[P.legs], P.kid ? KD_ARMS : AD_ARMS);
  // S is the skin; a map whose K is "S" has bare legs (shorts).
  return tint(list, colours(P));
}
// A figure's map with its skin in it (tint leaves a capital without a colour clear).
const colours = (P) => ({ ...P.map, S: P.skin, ...(P.map.K === "S" ? { K: P.skin } : {}) });
// The boy's two batting frames: the bat over the shoulder, and swung through.
function batting(list) {
  const stand = padTo(list[STAND], 16).map((r) => "..." + r.slice(0, 13));
  const k = PEOPLE.boy.skin;
  const high = dots(stand, [[4, 7, "v"], [3, 7, k], [3, 6, "b"], [2, 5, "b"], [2, 4, "b"], [1, 3, "b"], [1, 2, "b"], [0, 1, "b"], [0, 0, "b"], [1, 0, "b"]]);
  const swung = dots(stand, [[11, 7, k], [12, 7, "b"], [13, 7, "b"], [14, 7, "b"], [15, 7, "b"], [15, 6, "b"]]);
  return [high, swung];
}
// The pitcher: the father with a glove on his front hand, on a frame 18 wide
// (three more columns each side). His frames past the usual ones: the ball
// held out at the glove, and the glove lifted to catch, clear of his face.
const HOLD = 9, CATCH = 10, GLOVED = 11;
const GLOVE = ["aba", "bba", "aba"];
function pitching(list) {
  const wide = list.map((f) => padTo(f, 15).map((r) => "..." + r)), stand = wide[STAND], arm = PEOPLE.father.map.A;
  const bare = fr(stand, { 8: stand[8].slice(0, 12) + "......" });
  return [
    ...wide,
    stamp(dots(bare, [[12, 8, arm], [13, 8, arm]]), GLOVE, 14, 7),
    stamp(dots(bare, [[12, 7, arm], [13, 6, arm]]), GLOVE, 14, 4),
    stamp(stand, GLOVE, 13, 8),
  ];
}
// The middle of the ball at the glove, px in front of his centre and above his
// feet: held, caught.
const BALL_AT = { [HOLD]: [21, 17], [CATCH]: [19, 23] };
// All frames of a figure on one width (the batting ones are wider).
const sheet = (who) => {
  if (who === "pitcher") return pitching(frames("father"));
  const list = frames(who);
  if (who !== "boy") return list;
  return [...list.map((f) => padTo(f, 16).map((r) => "..." + r.slice(0, 13))), ...batting(list)];
};

// ---- the grid helpers of the scenes
const put = (g, rows, x, y) => stamp(g, rows, x, y);
// Flip a figure to face left.
const left = (f) => mirror(f);
// An open umbrella: a canopy with its top left corner at (x, y) and its stick
// from under it down column cx to the hand at (cx, hy); the arm that holds it
// is the caller's. Drawn before the people, so it never lies over a face.
const BROLLY = ["....uuuuu....", "..uuvvvvvuu..", ".uvvvvvvvvvu.", "uuuuuuuuuuuuu"];
const BROLLY_WIDE = ["........uuuuu........", "....uuuuvvvvvuuuu....", "..uuvvvvvvvvvvvvvuu..", ".uvvvvvvvvvvvvvvvvvu.", "uuuuuuuuuuuuuuuuuuuuu"];
function brolly(g, canopy, x, y, cx, hy) {
  const list = [];
  for (let k = y + canopy.length; k <= hy; k++) list.push([cx, k, "T"]);
  return put(dots(g, list), canopy, x, y);
}

// The red table, 50 wide, base at the bottom. The two elders at its ends, the
// jug of red tea, the red velvet cake, the bowl of strawberries.
const TABLE_W = 50, TABLE_H = 32, TABLE_DRY = 21;
// They look ahead, or lean their heads a little towards each other.
const BUSTS = {
  gran: ["...HHH...", "..HHHHH..", ".HHHHHHH.", ".HSSSSSH.", ".SSkSkSS.", "..SSSSS..", "...SSS...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC"],
  elder: [".........", "..HHHHH..", ".HHHHHHH.", ".HSSSSSH.", ".SSkSkSS.", "..SSSSS..", "...SSS...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC"],
};
const GLANCE = { gran: ".SSSkSkS.", elder: ".SkSkSSS." };
const leaning = (who) => fr(BUSTS[who], { 4: GLANCE[who] }).map((r, i) => (i > 5 ? r : who === "gran" ? "." + r.slice(0, -1) : r.slice(1) + "."));
const bust = (who, turn) => tint([turn ? leaning(who) : BUSTS[who]], colours(PEOPLE[who]))[0];
const JUG = [ // red hibiscus tea in a glass jug
  "ggggggg.", ".gtttggg", ".ttttt.g", ".tntttg.", ".tnttttg", ".ttttggg", ".ttttt..", ".ttttt..", "..ggg...",
];
const CAKE = [ // red velvet: white frosting, two red layers, a stand
  "....r.....", "..nnnrnn..", ".nnnnnnnn.", ".cccccccc.", ".cccccccc.", ".nnnnnnnn.", ".cccccccc.", ".cccccccc.", "gggggggggg", "....gg....", "..gggggg..",
];
const BERRIES = [ // strawberries heaped in a white bowl
  "..e...e...", ".rrr.rrr..", ".ryr.ryre.", "..r.e.rrrr", ".rrrrr.ry.", "nrnrrnrnrn", "nnnnnnnnnn", ".nnnnnnnn.", "..iiiiii..",
];
const GLASS = ["g.g", "ttt", "ttt", "ggg"], GLASS_EMPTY = ["g.g", "g.g", "g.g", "ggg"];
// The neighbour's pot as it stands on the table, before the elder's end:
// yellow enamel, a flat lid and two handles, no red in it.
const POT = [".lllll.", "kfffffk", ".lfffl."], POT_X = 43;
// Clear covers over the food (rain, snow): a pale outline, the red seen through.
function dome(g, x, y, w, h) {
  const list = [];
  for (let k = 2; k < w - 2; k++) list.push([x + k, y, "g"]);
  list.push([x + 1, y + 1, "g"], [x + w - 2, y + 1, "g"], [x + Math.floor(w / 2), y - 1, "u"]);
  for (let k = 2; k < h; k++) list.push([x, y + k, "g"], [x + w - 1, y + k, "g"]);
  return dots(g, list);
}
const LAMPS_X = [9, 17, 25, 33, 41];
const sag = (x) => Math.round(1 + 2 * Math.sin((Math.PI * x) / (TABLE_W - 1)));
// o: set (what the dawn has put on it: 1 the cloth, 2 glasses, 3 a bowl; the
// day's table has everything), people, food, covered, flutter, umbrella,
// lamps, turn (the elders lean towards each other), pot (the neighbour's).
function table(o) {
  let g = blank(TABLE_W, TABLE_H);
  const top = 22, cloth = o.food || o.set >= 1; // the table top's row
  if (o.people) {
    if (o.umbrella) {
      g = brolly(g, BROLLY, 0, top - 15, 9, top - 3);
      g = brolly(g, BROLLY, 37, top - 15, 40, top - 3);
      g = dots(g, [[8, top - 3, PEOPLE.gran.skin], [41, top - 3, PEOPLE.elder.skin]]);
    }
    g = put(g, bust("gran", o.turn), 0, top - 10);
    g = put(g, bust("elder", o.turn), 41, top - 10);
  }
  if (o.food) {
    g = put(g, JUG, 10, top - 9);
    g = put(g, CAKE, 19, top - 11);
    g = put(g, BERRIES, 30, top - 9);
    if (o.covered) {
      g = dome(g, 18, top - 12, 12, 12);
      g = dome(g, 29, top - 10, 11, 10);
      g = dots(g, [[10, top - 10, "a"], [11, top - 10, "a"], [12, top - 10, "a"], [13, top - 10, "a"], [14, top - 10, "a"], [15, top - 10, "a"], [16, top - 10, "a"], [13, top - 11, "a"]]);
    } else if (o.people) {
      g = put(g, GLASS, 7, top - 4);
      g = put(g, GLASS, 40, top - 4);
    }
    if (o.pot) g = put(g, POT, POT_X, top - POT.length);
  } else {
    if (o.set >= 2) for (const x of [4, 10, 37, 43]) g = put(g, GLASS_EMPTY, x, top - 4);
    if (o.set >= 3) g = put(g, ["nnnnnnnnnn", "nnnnnnnnnn", ".nnnnnnnn.", "..iiiiii.."], 20, top - 4);
  }
  if (cloth) {
    const hem = o.flutter ? ["nnnnnnwwww".repeat(5), "w..www....".repeat(5)] : ["w".repeat(TABLE_W), "ww.".repeat(17).slice(0, TABLE_W)];
    g = put(g, ["n".repeat(TABLE_W), "n".repeat(TABLE_W), "w".repeat(TABLE_W), ...hem], 0, top);
  } else g = put(g, ["l".repeat(TABLE_W), "b".repeat(TABLE_W)], 0, top);
  const legs = [];
  for (let y = cloth ? top + 5 : top + 2; y < TABLE_H; y++) for (const x of [3, 4, TABLE_W - 5, TABLE_W - 4]) legs.push([x, y, "a"]);
  g = dots(g, legs);
  if (o.lamps) {
    const list = [];
    for (let y = 1; y < top; y++) for (const x of [0, TABLE_W - 1]) if (g[y][x] === ".") list.push([x, y, "a"]);
    for (let x = 1; x < TABLE_W - 1; x++) list.push([x, sag(x), "k"]);
    for (const x of LAMPS_X) list.push([x, sag(x) + 1, "y"], [x - 1, sag(x) + 2, "y"], [x, sag(x) + 2, "n"], [x + 1, sag(x) + 2, "y"], [x, sag(x) + 3, "y"]);
    g = dots(g, list);
  }
  return g;
}
// Every look of the table: the short picture (no umbrellas, no lamps) and the
// tall one. tableLook finds the frame of the look asked for.
const both = (list, k) => list.flatMap((o) => [o, { ...o, [k]: true }]);
const LAID = { people: true, food: true };
const potToo = (list) => [...list, ...list.filter((o) => o.food).map((o) => ({ ...o, pot: true }))];
const SHORT_LOOKS = potToo([{ set: 0 }, { set: 1 }, { set: 2 }, { set: 3 }, ...both(both(both([LAID], "covered"), "flutter"), "turn")]);
const TALL_LOOKS = potToo([
  ...both(both([{ ...LAID, covered: true, umbrella: true }, { ...LAID, covered: true, umbrella: true, lamps: true }, { ...LAID, lamps: true }, { ...LAID, covered: true, lamps: true }], "flutter"), "turn"),
  ...both(both([{ food: true, lamps: true }], "covered"), "flutter"),
]);
const TABLE = SHORT_LOOKS.map((o) => table(o).slice(TABLE_H - TABLE_DRY)), TABLE_TALL = TALL_LOOKS.map(table);
const lookKey = (o) => ["people", "food", "covered", "umbrella", "lamps", "flutter", "turn", "pot"].map((k) => +!!o[k]).join("") + (o.set || 0);
function tableLook(o) {
  const tall = !!(o.umbrella || o.lamps);
  return { sprite: tall ? "tableTall" : "table", frame: (tall ? TALL_LOOKS : SHORT_LOOKS).findIndex((k) => lookKey(k) === lookKey(o)) };
}

// The grill, 36 wide: a round kettle on thin splayed legs with a wheel, its
// domed lid closed (a handle on top, a pale rim), a shelf at its side with a
// platter of barbecued meat, and an uncle beside it who lays a piece on the
// platter with his tongs (frames: tongs low, a piece lifted; under a cover the
// meat stays, and the tongs hang from his hand and swing). Before the day it
// stands alone, its shelf bare.
const KETTLE = [
  ".....aaaaa.....", ".....T...T.....", "....RRRRRRR....", "..RRnRRRRRRRR..", ".RRnRRRRRRRRRR.", ".RRRRRRRRRRRRR.", "iiiiiiiiiiiiiii",
  ".DDDDDDDDDDDDD.", "..DDDDDDDDDDD..", "....DDDDDDD....", "....T..T..T....", "...T...T...T...", "..T....T..kkk..", "..T....T..kik..", ".T.....T..kkk..",
];
const MEAT = ["n.n.n.n.", "MNMNMNMN", "NMNMNMNM"];
const GRILL_W = 36, GRILL_H = 23, GRILL_DRY = 20, COOK_X = 24;
function grill(o) {
  let g = blank(GRILL_W, GRILL_H);
  const base = GRILL_H, shelf = base - 9, skin = PEOPLE.uncle.skin;
  const wood = [];
  for (let x = 14; x < 23; x++) wood.push([x, shelf, "l"]);
  for (let y = shelf + 1; y < base; y++) wood.push([21, y, "T"]);
  g = put(dots(g, wood), KETTLE, 0, base - KETTLE.length);
  if (!o.cook) return g;
  const f = left(sheet("uncle")[STAND]), head = base - f.length;
  if (o.umbrella) {
    g = brolly(g, BROLLY, COOK_X - 1, head - 6, COOK_X + 10, head + 8);
    g = dots(g, [[COOK_X + 10, head + 8, skin]]);
  }
  g = put(g, MEAT, 15, shelf - MEAT.length);
  if (o.covered) g = dome(g, 14, shelf - 5, 10, 5);
  g = put(g, f, COOK_X, head);
  // his front hand over the shelf, low enough to leave his face clear, and the tongs from it
  const hx = COOK_X, hy = shelf - 2;
  g = dots(g, [[COOK_X + 1, hy + 1, "m"], [COOK_X + 1, hy + 2, "."], [COOK_X + 1, hy + 3, "."], [hx, hy, skin]]);
  if (o.covered) return dots(g, o.up ? [[hx, hy + 1, "T"], [hx, hy + 2, "T"], [hx + 1, hy + 3, "T"], [hx + 1, hy + 4, "T"]] : [[hx, hy + 1, "T"], [hx, hy + 2, "T"], [hx - 1, hy + 3, "T"], [hx - 1, hy + 4, "T"]]);
  return dots(g, o.up
    ? [[hx - 1, hy - 1, "T"], [hx - 2, hy - 2, "T"], [hx - 2, hy - 3, "T"], [hx - 4, hy - 4, "M"], [hx - 3, hy - 4, "N"], [hx - 2, hy - 4, "M"], [hx - 4, hy - 5, "N"], [hx - 3, hy - 5, "M"], [hx - 2, hy - 5, "N"], [hx - 3, hy - 6, "n"]]
    : [[hx - 1, hy - 1, "T"], [hx - 2, hy - 2, "T"], [hx - 3, hy - 1, "T"]]);
}
const GRILL_LOOKS = [{}, ...both(both([{ cook: true }], "covered"), "up")], WET_LOOKS = both([{ cook: true, covered: true, umbrella: true }], "up");
const GRILL = GRILL_LOOKS.map((o) => grill(o).slice(GRILL_H - GRILL_DRY)), GRILL_WET = WET_LOOKS.map(grill);
function grillLook(o) {
  const list = o.umbrella ? WET_LOOKS : GRILL_LOOKS;
  return { sprite: o.umbrella ? "grillWet" : "grill", frame: list.findIndex((k) => ["cook", "covered", "up"].every((q) => !k[q] === !o[q])) };
}
// The smoke from the lid's vent: a curl that climbs (3 frames; no outline).
const SMOKE = [
  [".......", ".......", "..EE...", ".EE....", ".EE....", "..EE...", "...EE..", "...EE..", "..EE...", "..E...."],
  ["...EE..", "..EE...", "..EE...", "...EE..", "....EE.", "....EE.", "...EE..", "..EE...", "..EE...", "..EE..."],
  ["...EE..", "....EE.", ".......", "...EE..", "..EE...", "..EE...", "...EE..", "...EE..", "..EE...", "..E...."],
];

// Two plain rounded stones in a tuft of grass, 22 × 11.
const STONES = [
  "..iiii................", ".iSSSSi.......iiii....", "iSSSSSSi.....iSSSSi...", "iSSSSSSi....iSSSSSSi..", "iSSSSSSi....iSSSSSSi..",
  "iSSSSSSi....iSSSSSSi..", "TSSSSSST....iSSSSSSi..", "TSSSSSST....TSSSSSST..", "TTTTTTTT....TTTTTTTT..", "e.eeeeee.e..eeeeeeee.e", "eeeeeeeeeeeeeeeeeeeeee",
];

// The reading, 57 wide: the two elders and a child seated, facing the reader,
// who holds a sheet of paper up.
const SEAT_AD = [
  "..HH.HHH....", ".HHHHHHHH...", "..HHHSSSS...", "...HSSSkSS..", "...HHSSSS...", "....SSSS....",
  "...CCCCC....", "..CCCCCCC...", "..CCCCCCS...", "a.CCCCSS....", "a.LLLLLLLL..", "aaaLLLLLLL..", "a.a....SS...", "a.a....SS...", "a.a....BBB..",
];
const SEAT_MAN = fr(SEAT_AD, { 0: "....HHHH....", 1: "...HHHHHH...", 2: "...HHSSSS..." });
const SEAT_KID = [
  ".HH...HH..", ".HHHHHHH..", "..HHSSSS..", "..HSSSkSS.", "..HHSSSS..", "..CCCC....", ".CCCCCC...", "a.CCCCS...", "a.LLLLLL..", "aaaaaLSS..", "a.a...SS..", "a.a...BB..",
];
const painted = (rows, who) => tint([rows], colours(PEOPLE[who]))[0];
const paper = (flutter) => [
  "nnnnnnnn", "nTTTTTTn", "nnnnnnnn", "nTTTTTnn", "nnnnnnnn", "nTTTTTTn", "nnnnnnnn", flutter ? "nTTTTnn." : "nTTTTnnn", flutter ? "nnnnn..." : "nnnnnnnn",
];
const READ_W = 57, READ_H = 23, READ_DRY = 19, GRAN_X = 13, KID_X = 26, READER_X = 44;
// A nod: the head (its first `n` rows) one row lower. A turned head: mirrored.
const nodding = (rows, n) => [".".repeat(rows[0].length), ...rows.slice(0, n), ...rows.slice(n + 1)];
const turned = (rows, n) => rows.map((r, i) => (i < n ? mirror([r])[0] : r));
// o: tell (the reader's free arm lifted wide, grandmother nods), low (the
// paper lowered, the child turns to grandmother, grandfather nods), flutter,
// umbrella (one over him, a wide one over the other two, one over the reader)
function reading(o) {
  let g = blank(READ_W, READ_H);
  const base = READ_H, P = PEOPLE.mother;
  const reader = left(sheet("mother")[STAND]), ry = base - reader.length;
  if (o.umbrella) {
    g = brolly(g, BROLLY, 0, base - 20, 11, base - 7);
    g = brolly(g, BROLLY_WIDE, GRAN_X + 1, base - 21, GRAN_X + 11, base - 7);
    for (const [x, who] of [[0, "elder"], [GRAN_X, "gran"]]) g = dots(g, [9, 10, 11].map((k) => [x + k, base - 7, PEOPLE[who].skin]));
    g = brolly(g, BROLLY, READER_X, ry - 6, READER_X + 11, ry + 8);
    g = dots(g, [[READER_X + 10, ry + 8, P.skin], [READER_X + 11, ry + 8, P.skin]]);
  }
  g = put(g, painted(o.low ? nodding(SEAT_MAN, 5) : SEAT_MAN, "elder"), 0, base - SEAT_MAN.length);
  g = put(g, painted(o.tell ? nodding(SEAT_AD, 5) : SEAT_AD, "gran"), GRAN_X, base - SEAT_AD.length);
  g = put(g, painted(o.low ? turned(SEAT_KID, 5) : SEAT_KID, "girl"), KID_X, base - SEAT_KID.length);
  g = put(g, reader, READER_X, ry);
  if (o.tell && !o.umbrella) {
    g = dots(g, [[READER_X + 9, ry + 8, "."], [READER_X + 9, ry + 9, "."], [READER_X + 9, ry + 7, "f"], [READER_X + 10, ry + 6, "f"], [READER_X + 11, ry + 5, P.skin], [READER_X + 11, ry + 4, P.skin]]);
  }
  const py = ry + (o.low ? 7 : 4);
  g = put(g, paper(o.flutter), READER_X - 6, py);
  return dots(g, [[READER_X + 1, py + 5, P.skin], [READER_X + 1, py + 6, P.skin], [READER_X + 2, py + 5, P.skin]]);
}
// frames: 0 reading, 1 the free arm lifted, 2 the paper lowered, 3 reading, the paper's edge fluttering
const READ_LOOKS = [{}, { tell: true }, { low: true }, { flutter: true }];
const READING = READ_LOOKS.map((o) => reading(o).slice(READ_H - READ_DRY));
const READING_WET = READ_LOOKS.map((o) => reading({ ...o, umbrella: true }));

// A park festival far off, 40 × 20: trees, a bandstand with a red and white
// roof and light inside, three players on its stage, and people on the grass
// before it; the players sway to the music and the people shift (2 frames).
function park(f) {
  let g = blank(40, 20);
  const tree = ["..ee..", ".eeee.", "eeeeee", "eeeeee", ".eeee.", "..aa..", "..aa.."];
  g = put(g, tree, 0, 11);
  g = put(g, tree, 34, 11);
  g = put(g, [".........rr.........", "......rrnnnnrr......", "...rrnnnrrrrnnnrr...", "rrnnnrrrnnnnrrrnnnrr"], 10, 0);
  g = put(g, Array.from({ length: 10 }, () => "Y".repeat(16)), 12, 4);
  const list = [];
  for (let y = 4; y < 14; y++) list.push([11, y, "n"], [28, y, "n"]);
  for (let x = 10; x < 30; x++) for (const [y, c] of [[14, "b"], [15, "b"], [16, "a"], [17, "a"]]) list.push([x, y, c]);
  g = dots(g, list);
  // the players: a drum, a horn, a guitar
  const PLAYERS = [[13, 0, "f", ["..", "yy", "yy"]], [18, 1, "v", ["y.", "y.", ".."]], [23, 2, "j", ["..", "bb", ".."]]];
  for (const [i, [x, skin, c, thing]] of PLAYERS.entries()) {
    const s = (i + f) % 2, K = SKINS[skin];
    g = put(g, [".kk", `.${K}${K}`, `${c}${c}${c}`, `${c}${c}${c}`, `${c}${c}${c}`, "k.k"], x + s, 8);
    g = put(g, thing, x + s + (i === 1 ? 3 : 1), 10);
  }
  // before the stage, larger: they look at the players, backs to us
  const CROWD = [[7, "p"], [14, "w"], [22, "f"], [30, "m"]];
  for (const [i, [x, c]] of CROWD.entries()) {
    const K = SKINS[(i + 1) % 3], y = 13 - ((i + f) % 2);
    g = put(g, [".kk.", ".kk.", `.${K}${K}.`, `${c}${c}${c}${c}`, `${c}${c}${c}${c}`, `${c}${c}${c}${c}`, ".kk.", ".kk."].slice(0, 20 - y), x, y);
  }
  return g;
}
const PARK = [park(0), park(1)];

// What walkers carry.
const DISH = ["....kk....", ".llllllll.", "kffffffffk", ".ffffffff.", ".lffffffl."]; // a covered pot of yellow enamel
const CLOTH_ROLL = ["nnnnnnnn", "nwwwwwwn", "nnnnnnnn"];
const LANTERN = [".kk.", "k..k", "kkkk", "kyyk", "kyyk", "kkkk"];
const GLASSES = ["g.g.g.g", "g.g.g.g", "ggggggg", "aaaaaaa"]; // a tray of glasses
const BOWL = ["nnnnnnn", ".nnnnn.", "..iii.."];
const BALL = [".nn.", "nrnn", "nnrn", ".nn."];

const A = (frames, o = {}) => ({ frames, pal: JT_PAL, ...o });
const snowOf = (frames) => snowTop(frames, { maxRow: 40 });
const headSnow = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const ART = {};
for (const who of [...Object.keys(PEOPLE), "pitcher"]) {
  const list = sheet(who);
  ART[who] = A(list);
  ART[`${who}Snow`] = A(headSnow(list), { ring: false });
}
const PROPS = { table: TABLE, tableTall: TABLE_TALL, grill: GRILL, grillWet: GRILL_WET, stones: [STONES], reading: READING, readingWet: READING_WET, park: PARK };
for (const [k, list] of Object.entries(PROPS)) {
  ART[k] = A(list);
  ART[`${k}Snow`] = A(snowOf(list), { ring: false });
}
Object.assign(ART, { dish: A([DISH]), clothRoll: A([CLOTH_ROLL]), lantern: A([LANTERN]), glasses: A([GLASSES]), bowl: A([BOWL]), ball: A([BALL]), smoke: A(SMOKE, { ring: false }) });
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// What the dawn sets on the table, one thing a visit; later visits smooth the cloth.
const SET_STEPS = ["clothRoll", "glasses", "bowl"];
// Who is in each scene: at the table, at the grill, in the reading, and those
// who come and go. Nobody is in two places at once (the unit tests check it).
const CAST = {
  rest: { come: ["father"] },
  setup: { come: ["mother"] },
  graves: { come: ["gran", "mother", "girl"] },
  cookout: { table: ["gran", "elder"], grill: ["uncle"], come: ["neighbour", "father", "boy"] },
  reading: { reading: ["elder", "gran", "girl", "mother"], come: [] },
  lamps: { table: ["gran", "elder"], come: ["neighbour"] },
};
// seen: the marks of the date (diary): seen.set, how much the dawn has set;
// seen.pot, the neighbour's pot is on the table.
function plan(ctx, seen = {}) {
  const f = ctx.family, pot = !!(seen && seen.pot), wet = f === "rain" || f === "storm", snow = f === "snow", ph = ctx.phase;
  const w = { wet, snow, covered: wet || snow, umbrella: wet, lamps: lampsLit(ctx), wind: windOf(ctx) };
  if (smallHours(ctx)) return { ...w, scene: "rest", decor: ["grill"] };
  if (ph === "dawn") return { ...w, scene: "setup", decor: ["table", "grill"], set: (seen && seen.set) || 0 };
  if (ph === "morning") return { ...w, scene: "graves", decor: ["stones"] };
  if (ph === "afternoon") return { ...w, scene: "cookout", decor: ["table", "grill"], pot, game: !wet && !snow };
  if (ph === "dusk") return { ...w, scene: "reading", decor: ["table", "reading"], pot };
  return { ...w, scene: "lamps", decor: ["table", "park"], pot };
}
// The picture and frame of each decoration for a plan, at tick n of its life
// (none: as it is first drawn): the elders look at each other, the tongs
// lift a piece, the reader and the listeners move, cloth and paper flutter.
function lookOf(id, p, n = 0) {
  const flutter = p.wind >= 2 && n % 2 === 1;
  if (id === "table") {
    if (p.scene === "setup") return tableLook({ set: p.set });
    const people = p.scene !== "reading";
    return tableLook({ food: true, people, covered: p.covered, umbrella: p.umbrella && people, lamps: p.lamps, pot: p.pot, flutter, turn: people && n % 6 >= 3 });
  }
  if (id === "grill") {
    const cook = p.scene === "cookout";
    return grillLook({ cook, covered: cook && p.covered, umbrella: cook && p.umbrella, up: cook && n % 4 >= 2 });
  }
  if (id === "reading") return { sprite: p.umbrella ? "readingWet" : "reading", frame: [0, 1, 1, 0, 2, 2][n % 6] || (flutter ? 3 : 0) };
  return { sprite: id, frame: id === "park" ? Math.floor(n / 2) % 2 : 0 };
}
// ---- places for those who come
// Room beside a picture for n who come (px): a first place, then one each.
const FIRST = 17, EACH = 25, HALF = 14;
const AWAY = { stones: 24 }; // a little further from the stones
const besideW = (n, first = FIRST) => (n ? first + (n - 1) * EACH + HALF + 12 : 0);
// The places beside a box for n people on leg L, clear of the box and of the
// others there (gap: how far the first stands from it): on its side with more room, the nearest first. → { side, xs,
// away (px each may step back from its place) }, or null without room for one.
function places(L, box, others, n, gap = FIRST) {
  const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1), r = box.x + box.w;
  const from = Math.max(lo, ...others.filter((o) => o.x < box.x).map((o) => o.x + o.w + HALF));
  const to = Math.min(hi, ...others.filter((o) => o.x >= box.x).map((o) => o.x - HALF));
  const before = box.x - gap - from, after = to - (r + gap), room = Math.max(before, after);
  if (room < 0) return null;
  const side = before >= after ? -1 : 1, first = side < 0 ? box.x - gap : r + gap;
  const count = Math.min(n, 1 + Math.floor(room / EACH));
  return { side, xs: Array.from({ length: count }, (_, i) => first + side * i * EACH), away: room - (count - 1) * EACH };
}
// The widest stretch of leg L that none of the boxes stands on: [from, to].
function freeSpan(L, boxes) {
  const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  let best = [lo, lo], x = lo;
  for (const b of [...boxes].sort((p, q) => p.x - q.x)) {
    if (b.x - x > best[1] - best[0]) best = [x, b.x];
    x = Math.max(x, b.x + b.w);
  }
  return hi - x > best[1] - best[0] ? [x, hi] : best;
}

// ---- decorations: a scene on one card, or on the bottom edge when none is wide enough
// How many come to a scene's first picture, and the px between its two.
const comes = (p) => (p.scene === "reading" ? 0 : p.scene === "graves" ? CAST.graves.come.length : 1);
const GAP = { grill: 10, reading: 10, park: 30 };
const EDGE = 6; // px a picture keeps from its card's sides
// Where a scene's pictures stand on a card W px wide (w: their widths by id),
// from the card's left side (pure): { need: the width the scene asks for,
// x: { id: px } as asked, or null on a narrower card, inset: the px the first
// keeps free at the card's ends for those who come, lo, hi: how far the whole
// may slide, span: its width, slide: the core may slide it }. The second
// stands right of the first, so whoever comes has the first's other side.
function cardSpots(p, w, W) {
  const [a, b] = p.decor, come = besideW(comes(p), AWAY[a]), span = w[a] + (b ? GAP[b] + w[b] : 0), need = come + span + 2 * EDGE;
  if (W < need) return { need, x: null };
  const right = W - EDGE - span;
  if (!b) {
    // one picture: at one end while the card has room for them on one side only
    const slide = W >= need + come, x = slide ? Math.min(right, Math.max(EDGE, W * 0.82 - span / 2)) : right;
    return { need, x: { [a]: x }, inset: EDGE, lo: slide ? EDGE : right, hi: right, span, slide };
  }
  const lo = EDGE + come, x = Math.min(right, Math.max(lo, (W - span) / 2));
  // the core slides the two together, or the first alone with the second on
  // either side: only where they cannot meet
  return { need, x: { [a]: x, [b]: x + w[a] + GAP[b] }, inset: lo, lo, hi: right, span, slide: W >= 2 * lo + w[a] && W >= 2 * EDGE + w[a] + 2 * (w[b] + GAP[b]) };
}
const standingDecor = (d) => d && !d.dead && !d.leaving;
// Where a scene's pictures stand on the bottom edge of a screen vw px wide
// (w: their widths by id): side by side, never over each other, with room
// beside them for those who come. → { id: x } (pure)
function edgeSpots(scene, vw, w) {
  const x0 = Math.max(4, Math.round((vw - 390) * 0.25)), fit = (id, x) => Math.max(0, Math.min(vw - w[id], Math.round(x)));
  if (scene === "graves") return { stones: fit("stones", vw * 0.7 - w.stones / 2) };
  if (scene === "rest") return { grill: fit("grill", vw * 0.6 - w.grill / 2) };
  if (scene === "reading") { const x = Math.max(4, (vw - w.table - w.reading - 10) / 2); return { table: fit("table", x), reading: fit("reading", x + w.table + 10) }; }
  if (scene === "lamps") return { table: fit("table", x0), park: fit("park", x0 + w.table + 90) };
  return { grill: fit("grill", x0), table: fit("table", x0 + w.grill + 6) };
}
// A picture as html: the frame, the snow on it, its lamps' glow (the far
// festival's behind it), the smoke.
function pictureHtml(id, p, look, smoke) {
  const S = sprites(), sp = S[look.sprite], f = look.frame;
  let html = id === "park" && p.lamps ? steadyGlowHtml(76, sp.w / 2, sp.h - 18, { opacity: 0.8 }) : "";
  html += frameHtml(sp, f, 0, 0);
  if (p.snow) html += frameHtml(S[`${look.sprite}Snow`], f, 0, 0);
  if (id === "grill" && p.scene === "cookout") html += frameHtml(S.smoke, smoke % 3, 17, sp.h - 53);
  if (id === "table" && p.lamps && look.sprite === "tableTall") html += LAMPS_X.map((x) => steadyGlowHtml(24, (x + 1) * 2, (sag(x) + 3) * 2, { opacity: 0.9 })).join("");
  return html;
}
// Take a picture off the bottom edge (faded out).
function clearEdge(run, id) {
  const e = run.jt.edge[id];
  if (!e) return null;
  delete run.jt.edge[id];
  return run.fx(e.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => e.el.remove(), () => e.el.remove());
}
function retire(run, id) {
  const d = run.jt.D[id];
  delete run.jt.D[id];
  return Promise.all([clearEdge(run, id), standingDecor(d) && DECOR.retire(d)]);
}
// A scene's picture fixed on the bottom edge of the screen: an entry of
// run.jt.edge, { el, x, y, w, h, edge: true, … }, a box like a decoration's.
function onEdge(run, id, p) {
  const look = lookOf(id, p), sp = sprites()[look.sprite], el = run.actor(sp, id);
  const x = edgeSpots(p.scene, innerWidth, widths(p))[id], y = innerHeight - sp.h;
  el.dataset.sfFixed = "";
  el.style.transform = `translate(${x}px,${y}px)`;
  el.fl.innerHTML = pictureHtml(id, p, look, 0);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
  return { el, x, y, w: sp.w, h: sp.h, edge: true, card: null, p, frame: look.frame, smoke: 0 };
}
const spriteOf = (id, p) => sprites()[lookOf(id, p).sprite];
const tallest = (p) => Math.max(...p.decor.map((id) => spriteOf(id, p).h));
const widths = (p) => Object.fromEntries(p.decor.map((id) => [id, spriteOf(id, p).w]));
// The one card a scene stands on: every picture's pick asks here, so they
// agree, also when the cards are measured again (st.cards: the chosen one).
// A card with a blank spot for the whole comes first, else the one where it
// covers least.
function sceneCard(run, p, list) {
  const w = widths(p), h = tallest(p), { need, span } = cardSpots(p, w, Infinity);
  const fit = list.filter((c) => c.width >= need && c.room >= h - 2), kept = fit.filter((c) => run.jt.cards.has(c.el)).slice(0, 1);
  if (kept.length) return kept;
  const spot = { w: p.scene === "graves" ? need : span, up: h }, cost = new Map(fit.map((c) => [c, blankCost(c, spot)]));
  const best = blankFirst(byTop(fit).sort((a, b) => cost.get(a) - cost.get(b)), spot)[0];
  if (best) run.jt.cards.add(best.el);
  return best ? [best] : [];
}
// A picture of the scene on its card; the second follows the first.
function onCard(run, id, p) {
  const st = run.jt, look = lookOf(id, p), sp = spriteOf(id, p), w = widths(p), first = p.decor[0], leader = id === first ? null : st.D[first];
  return run.decorate({
    id, zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: EDGE, sink: 2,
    ...(look.sprite === "grill" && p.scene === "cookout" ? { reach: 10 } : {}), // the smoke, higher than the cook
    ...(leader ? { follow: leader } : {}),
    data: { frame: look.frame, smoke: 0 },
    pick: (list, d) => {
      const cards = sceneCard(run, p, list), c = cards[0];
      if (!c) return cards;
      const spot = cardSpots(p, w, c.width);
      // where the core may not slide them, the whole takes the emptiest stretch itself
      const dx = spot.slide ? 0 : quietX(c, c.left + spot.x[first], spot.span, tallest(p), c.left + spot.lo, c.left + spot.hi).x - c.left - spot.x[first];
      Object.assign(d, { at: (spot.x[id] + dx + sp.w / 2) / c.width, slide: spot.slide, inset: leader ? EDGE : spot.inset });
      return cards;
    },
    draw: (box) => { box.el.innerHTML = pictureHtml(id, p, { sprite: look.sprite, frame: box.data.frame }, box.data.smoke); },
    grow: (box) => settleIn(run, box, { ms: 450 }),
    leave: fadeOut,
  });
}
// The scene's pictures, all on one card or all on the bottom edge. When the
// scene, its look or its place changes, all leave before the new ones come.
// → false when the window has ended meanwhile
async function dressScene(run, p) {
  const st = run.jt, edge = !sceneCard(run, p, DECOR.forDecor(run.owner)).length;
  const key = [p.scene, ...p.decor.map((id) => lookOf(id, p).sprite), p.snow, p.lamps, edge ? `${innerWidth}x${innerHeight}` : "card"].join(":");
  if (st.key === key && p.decor.every((id) => (edge ? st.edge[id] : standingDecor(st.D[id])))) {
    for (const id of p.decor) showFrame(run, id, lookOf(id, p), 0);
    return true;
  }
  const old = new Set([...Object.keys(st.D), ...Object.keys(st.edge)]);
  if (old.size) {
    await Promise.all([...old].map((id) => retire(run, id)));
    if (!(await run.sleep(50))) return false;
  }
  st.key = key;
  st.cards.clear();
  for (const id of p.decor) {
    if (edge) st.edge[id] = onEdge(run, id, p);
    else st.D[id] = onCard(run, id, p);
  }
  return true;
}
// Show another frame of a picture (and of its smoke), on a card or on the edge.
function showFrame(run, id, look, smoke) {
  const d = run.jt.D[id], e = run.jt.edge[id];
  if (e) {
    if (e.frame === look.frame && e.smoke === smoke) return;
    Object.assign(e, { frame: look.frame, smoke });
    e.el.fl.innerHTML = pictureHtml(id, e.p, look, smoke);
    return;
  }
  if (!standingDecor(d) || (d.data.frame === look.frame && d.data.smoke === smoke)) return;
  Object.assign(d.data, { frame: look.frame, smoke });
  DECOR.redraw(d);
}
// The box a picture stands in: on its card, on the bottom edge, or null.
function boxOf(run, id) {
  const d = run.jt.D[id];
  return run.jt.edge[id] || (standingDecor(d) && firstBox(d)) || null;
}
// The other pictures that share a box's card, or the bottom edge with it.
const othersBy = (run, id, box) => Object.keys({ ...run.jt.D, ...run.jt.edge }).filter((k) => k !== id).map((k) => boxOf(run, k))
  .filter((b) => b && !!b.edge === !!box.edge && (b.edge || b.card.el === box.card.el));

// Where the people of a picture breathe and sweat: art columns, and rows
// counted up from the foot of the picture. The brow's drop starts beside the
// face, so that it never runs over an eye.
const MOUTHS = {
  table: { mouth: [[4, 15], [45, 15]], brow: [[0, 18], [49, 18]] },
  grill: { mouth: [[COOK_X + 1, 13]], brow: [[COOK_X + 1, 16]] },
  reading: {
    mouth: [[10, 11], [GRAN_X + 10, 11], [KID_X + 9, 8], [READER_X + 1, 13]],
    brow: [[11, 13], [GRAN_X + 11, 13], [KID_X + 9, 10], [READER_X + 10, 15]],
  },
};
// One tick of life while a scene is shown: each picture's next frame, the
// smoke; breath in a frost and sweat in the heat.
function life(run, p, n) {
  const st = run.jt, look = LOOKS.of(run.ctx());
  for (const id of p.decor) if (p.scene !== "setup") showFrame(run, id, lookOf(id, p, n), id === "grill" && p.scene === "cookout" ? n % 3 : 0);
  for (const id of p.decor) {
    const box = boxOf(run, id);
    if (!box || (!box.edge && DECOR.state !== "shown")) continue;
    const o = box.edge ? { fixed: true } : { parent: st.D[id].g };
    if (id === "grill" && p.scene === "cookout") puff(run, box.x + 24, box.y + box.h - 44, { ...o, n: 3, spread: 8, colour: "#959da6", ms: 1300, dx: p.wind >= 2 ? 18 : 0 });
    const M = (id !== "grill" || p.scene === "cookout") && (id !== "table" || p.scene === "cookout" || p.scene === "lamps") && MOUTHS[id];
    if (!M) continue;
    const at = ([col, up]) => [box.x + (col + 1) * 2, box.y + box.h - (up + 1) * 2];
    if (look.breath && n % 2 === 0) breath(run, ...at(M.mouth[(n / 2) % M.mouth.length]), o);
    if (look.sweat && n % 2 === 0) sweat(run, ...at(M.brow[(n / 2) % M.brow.length]), { ...o, n: 1 });
  }
}
// Plays a scene's life for `ms`, a tick every 900 ms.
async function linger(run, p, ms) {
  for (let t = 0; t < ms; t += 900) {
    life(run, p, run.jt.tick++);
    if (!(await run.sleep(900))) return false;
  }
  return true;
}

// ---- those who come: by short ways, on the picture's card or on the bottom edge
function dress(run, el, look, who, o = {}) {
  const S = sprites(), kid = PEOPLE[who].kid;
  LOOKS.dress(run, el, look, {
    umbrella: o.umbrella || (kid ? [1, -17] : [5, -15]), strips: { snow: S[`${o.sheet || who}Snow`] },
    glow: o.glow === false ? null : 70, mouth: kid ? [8, 10] : [6, 10], brow: kid ? [12, 4] : [13, 6],
  });
  for (const [sp, x, y] of o.wear || []) run.wear(el, S[sp], x, y, sp);
}
const actorOf = (run, C, who, o = {}) => C.actor(sprites()[o.sheet || who], who, { dress: (el) => dress(run, el, LOOKS.of(run.ctx()), who, o) });
// The bottom edge as a leg to stand on.
const edgeLine = () => ({ c: null, x0: 14, x1: innerWidth - 14, y: innerHeight - 2 });
// A scene on one card, or on the bottom edge (card: null): script(C, X) with
// X = { C, L: the leg }. Each waits for a calm screen: none starts while a
// dialog is open.
async function onLine(run, card, script) {
  if (!(await run.settle(8000))) return;
  const L = card ? cardLeg(card, 1, 12) : edgeLine();
  await castPass(run, { legs: card ? [L] : null, stand: STAND, speed: 45, cycle: 560 }, (C) => script(C, { C, L }));
}
// `whos` come up beside picture `id`, stop there, do(list, side, C) and go
// back the way they came; nobody walks over a picture. o: what they wear (dress),
// slow (px/s), step (px they walk up). → false when there is no place for them.
async function visit(run, id, whos, o, act) {
  const box = boxOf(run, id);
  if (!box || !places((box.card ? cardLeg(box.card, 1, 12) : edgeLine()), box, othersBy(run, id, box), 1, AWAY[id])) return false;
  await onLine(run, box.card, async (C, X) => {
    const P = places(X.L, box, othersBy(run, id, box), whos.length, AWAY[id]);
    if (!P) return;
    const { side, xs } = P, step = Math.min(o.step || 34, P.away), list = whos.slice(0, xs.length).map((who) => actorOf(run, C, who, o));
    await Promise.all(list.map(async (a, i) => {
      if (!(await C.wait(i * 400))) return;
      await routeStepIn(X, a, xs[i] + side * step, -side, 700);
      await $(C.walk(a, X.L, xs[i], o.slow || 45));
      C.pose(a, STAND, -side);
    }));
    if (!(await act(list, -side, C))) return;
    await Promise.all(list.map(async (a, i) => {
      if (!(await C.wait((list.length - 1 - i) * 400))) return;
      await routeStepOut(X, a, side, step);
      a.el.style.opacity = "0";
    }));
  });
  return true;
}
// The poses of one figure in turn, `ms` each.
async function poses(C, a, dir, list, ms) {
  for (const f of list) {
    C.pose(a, f, dir);
    if (!(await C.wait(ms))) return false;
  }
  return true;
}
// The ball game: the parent pitches, the child bats. Where the table is: on
// the free stretch of the bottom edge or of its card; a card too full for it
// lends it to the nearest other one.
const PLAY = 116; // px the two need
async function ballGame(run) {
  const table = boxOf(run, "table");
  if (!table) return;
  const pictures = [table, ...othersBy(run, "table", table)];
  let yard = table.card;
  const free = (c) => freeSpan(cardLeg(c, 1, 12), c.el === table.card.el ? pictures : []).reduce((a, b) => b - a);
  if (yard && free(yard) < PLAY) {
    const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 52 && c.el !== table.card.el && free(c) >= PLAY);
    const far = (c) => Math.hypot(c.left - table.card.left, c.top - table.card.top);
    yard = blankFirst(cards.sort((a, b) => far(a) - far(b)), { w: 170, up: 38 })[0];
    if (!yard) return;
  }
  await onLine(run, yard, async (C, X) => {
    const [from, to] = freeSpan(X.L, yard && yard.el !== table.card.el ? [] : pictures), own = yard && yard.el !== table.card.el;
    if (to - from < PLAY) return; // no room to play without standing before the table
    const mid = own ? 0 : Math.max(0, (to - from - 200) / 2), lo = from + mid + 22, hi = Math.min(to - 22, lo + 170);
    const bat = actorOf(run, C, "boy", { glow: false }), arm = actorOf(run, C, "father", { sheet: "pitcher", glow: false });
    await Promise.all([routeStepIn(X, bat, lo, 1, 700, X.L.y, BAT_HIGH), routeStepIn(X, arm, hi, -1, 700, X.L.y, GLOVED)]);
    const ball = C.actor(sprites().ball, "ball");
    const glove = (f) => [arm.x - BALL_AT[f][0], arm.y - BALL_AT[f][1] + 4];
    for (let i = 0; i < 3; i++) {
      C.pose(bat, BAT_HIGH, 1);
      C.pose(arm, HOLD, -1);
      C.place(ball, ...glove(HOLD));
      if (!(await C.wait(500))) return;
      if (!(await C.lob(ball, bat.x + 20, bat.y - 9, 10, { up: 340, top: () => { C.pose(arm, GLOVED, -1); return true; } }))) return;
      C.pose(bat, BAT_SWUNG, 1);
      if (!(await C.lob(ball, ...glove(CATCH), 24, { up: 460, top: () => { C.pose(arm, CATCH, -1); return true; } }))) return;
      if (!(await C.wait(600))) return;
    }
    ball.el.style.opacity = "0";
    C.pose(bat, UP, 1);
    C.pose(arm, GLOVED, -1);
    if (!(await C.wait(600))) return;
    await Promise.all([routeStepOut(X, bat, own ? -1 : 1, 0), routeStepOut(X, arm, 1, 0)]); // beside the table, away from it
    bat.el.style.opacity = arm.el.style.opacity = "0";
  });
}
// What the live self-test looks for by name.
const VISITOR = { name: "neighbour" }, RED_TABLE = { id: "table" };
// What this date has seen: how much of the table the dawn has set, the pot.
const seenToday = (run) => diaryOf(run, "jtDate", {});

const SCENES = {
  rest: async (run, p) => {
    const tick = linger(run, p, 6000);
    await visit(run, "grill", CAST.rest.come, { wear: [["lantern", 20, 18]], slow: 35 }, (list, dir, C) => poses(C, list[0], dir, [STAND, TELL, STAND], 1100));
    await tick;
  },
  // The cloth, the glasses, the bowl: one a visit, and each stays; then the cloth is smoothed.
  setup: async (run, p) => {
    const thing = SET_STEPS[p.set];
    const came = await visit(run, RED_TABLE.id, CAST.setup.come, { wear: thing ? [[thing, 15, thing === "glasses" ? 12 : 15]] : [], slow: 35 }, async ([a], dir, C) => {
      if (!(await C.wait(700))) return false;
      if (thing) {
        propDrop(a, thing);
        diaryMark(seenToday(run), "set", p.set + 1);
        showFrame(run, RED_TABLE.id, tableLook({ set: p.set + 1 }), 0);
      }
      return poses(C, a, dir, [TELL, STAND, TELL, STAND], 550);
    });
    if (!came) await linger(run, p, 5000);
  },
  // Quiet: she tells, the others stand with her. Nothing bounces.
  graves: async (run, p) => {
    const came = await visit(run, "stones", CAST.graves.come, {}, (list, dir, C) => poses(C, list[0], dir, [STAND, TELL, TELL, STAND, TELL, TELL, STAND], 1100));
    if (!came) await linger(run, p, 5000);
  },
  cookout: async (run, p) => {
    const tick = linger(run, p, p.game ? 17000 : 9000);
    const wet = LOOKS.of(run.ctx()).acc === "umbrella";
    // the neighbour comes with a covered pot and sets it on the table, once a
    // date; later she comes by to greet
    const brings = !p.pot;
    await visit(run, RED_TABLE.id, [VISITOR.name], { umbrella: wet ? [-11, -13] : null, wear: brings ? [["dish", 14, 18]] : [] }, async ([a], dir, C) => {
      if (!(await C.wait(700))) return false;
      if (brings) {
        propDrop(a, "dish");
        diaryMark(seenToday(run), "pot");
        p.pot = true; // the scene's own ticks show it from now on
        showFrame(run, RED_TABLE.id, lookOf(RED_TABLE.id, p, run.jt.tick), 0);
      }
      return poses(C, a, dir, [TELL, TELL, STAND], 700);
    });
    if (p.game && (await run.sleep(300))) await ballGame(run);
    await tick;
  },
  reading: async (run, p) => { await linger(run, p, 14400); },
  // The neighbour comes by the table to say good night.
  lamps: async (run, p) => {
    const tick = linger(run, p, 9000);
    await visit(run, RED_TABLE.id, [VISITOR.name], {}, ([a], dir, C) => poses(C, a, dir, [STAND, TELL, STAND, TELL, STAND], 650));
    await tick;
  },
};

// ---- one sequence
async function juneteenth(run, ctx) {
  if (!run.jt) {
    run.jt = { D: {}, edge: {}, cards: new Set(), key: "", tick: 0 };
    run.atEnd(() => Promise.all(Object.keys(run.jt.edge).map((id) => clearEdge(run, id))));
  }
  const p = plan(ctx, seenToday(run).st);
  if (!(await run.settle(1500))) return;
  if (!(await dressScene(run, p))) return;
  if (!(await run.sleep(600))) return;
  await SCENES[p.scene](run, p);
}

defineSeason({
  id: "juneteenth-us",
  name: "Juneteenth",
  since: "0.3.4",
  aka: ["Juneteenth National Independence Day", "Jubilee Day", "Emancipation Day"],
  cultures: ["usa"],
  date: DATE.fixed(6, 19),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: juneteenth,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the neighbour", select: '[data-sf-actor="neighbour"]' },
    decor: { name: "the red table", id: "table", min: 1 },
  },
  internals: {
    ART, JT_PAL, PEOPLE, CAST, SKINS, TABLE, TABLE_TALL, GRILL, GRILL_WET, STONES, READING, READING_WET, PARK, DISH, POT, CAKE, JUG, BERRIES, plan, lookOf, sheet,
    tableLook, grillLook, cardSpots, edgeSpots, GAP, MOUTHS, places, freeSpan, BALL_AT, SET_STEPS, STAND, TELL, BAT_HIGH, BAT_SWUNG, HOLD, CATCH, GLOVED,
  },
});
} // end of the show's own code
}
