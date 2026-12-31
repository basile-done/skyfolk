// Skyfolk 0.3.6, show file "paste-ro": built from src/seasons/paste-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "paste-ro";
export const helpers = ["church","eggs","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, HARE_F, LOOKS, PAL, SEASONS, actorAt, actorNamed, basketArt, basketFrames, blank, blankFirst, breath, breather, cardPass, castPass, churchRows, defineSeason, dots, edgeLeg, eggArt, eggFrame, eggSet, eggSpots, eggsOn, evening, firstBox, follow, fr, frameHtml, grid, groupPass, hareArt, hareFrames, harePass, imgHtml, lazyArt, orthodoxEaster, out, paint, puff, px, rise, routeVia, setFrame, settleIn, sharedArt, shown, snowTop, stamp, steadyGlowHtml, upperCards, wearFrame } = K;
{ // the show's own code
// paste-ro: Paște, Orthodox Easter Sunday–Tuesday (lead-up Holy Thursday: red eggs dyed and drying, no characters; Good Friday: quiet, the red eggs lie on the cards and a cozonac rises, no characters; Holy Saturday: grandmother and child paint egg patterns by the baked cozonac and a hen wanders; Easter night, in Sunday's small hours after the midnight service: villagers carry the candle light home across the cards, one lights the next one's candle, windows warm up one by one, a small church far off with one lit window; Sunday–Tuesday: red eggs are knocked by daylight, by children on Sunday, by the grandmother and a child on Monday, by both in turn on Tuesday, beside the table with cozonac and red eggs, while a lamb skips or a hen wanders past; on Sunday morning the hare leaves small presents; afterglow Wednesday–Thursday: shells, the hare naps by his empty basket, then walks off with the lamb)
//
// Paște is the biggest feast of the Romanian year. This season keeps to the
// customs of the home and the village and the spring around them: red eggs
// (dyed on Holy Thursday, painted with fine patterns, "ouă încondeiate", on
// Saturday), cozonac rising, new clothes for the children, the light carried
// home on Easter night, egg knocking ("ciocnitul ouălor") on all three days,
// the elder striking first, a lamb in the meadow (a cute spring animal,
// never food), and the Easter hare, who brings children small presents.
// Nobody hides eggs or looks for them: that is not the custom here.
//
// Easter night: people take the light at church at midnight and carry the
// lit candle home; a candle may go out on the way and is lit again from a
// neighbour's. The show draws the walk home only: a woman, a man and a child
// with small steady flames (a flicker of a pixel, a small glow that does not
// pulse), the man's lit from the woman's, the windows of the houses on the
// cards warming up one by one, and the church far off as a small plain
// outline with one lit window and a small plain cross. The service itself is
// not shown: no priest, no service, no Resurrection scene, no icon. The
// light is given at midnight, so it is carried home only after it: in Easter
// Sunday's small hours (a day starts at solar midnight; the sun rising tells
// the small hours from the evening). Holy Saturday's evening, before the
// light is given, keeps the painting scene's quiet night. Good Friday is the
// most solemn day: only quiet preparation, no characters. When the card
// cannot tell the small hours from the evening (no sun entity), no candle
// walk plays.
//
// The pot, the eggs, the painting, the table, the knocking pairs, the
// presents, the nap, the church and the houses are card decorations
// (run.decorate: they fade on scroll and come back where they were); the
// hen, the lamb, the hare and the walk home walk the cards (cardPass,
// castPass). The eggs, the hare and his basket are the eggs helper family's
// (dev/SEASONS.md, "Eggs and the hare"): eggArt, eggsOn and eggSet, eggSpots,
// basketArt, and harePass, which sets the presents down one by one.
// Weather: rain (a lid on the pot, umbrellas for those who knock eggs, no
// hen; on Easter night umbrellas, a hand cupped round each flame and the
// child's candle in a jam jar), snow (caps on the cards, footprints, snow on
// heads), wind (the hare's ears and the basket's ribbon stream; on Easter
// night, and in a storm, one flame goes out and a neighbour lights it
// again), heat (burdock leaves as sunshades for those who knock eggs),
// freezing (breath puffs, a slip), night (the table, the lamb asleep).

// ---- art
const PE_PAL = {
  ...PAL,
  f: "#f3e6d2", // cream: wool shade
  m: "#f2a5b4", // pink: the lamb's ear and nose
  z: "#f4dca6", // dough
  t: "#c98a3e", // cozonac crust
  i: "#86c96f", // fresh green
  c: "#2d5ea8", // clothes (the children's palettes change it)
  x: "#d63a33", // embroidery
  q: "#6a4a2a", // hair
};
// The children's new clothes: main colour, embroidery, hair.
const KID_COLOURS = {
  blue: { c: "#2d5ea8", x: "#d63a33", q: "#6a4a2a" },
  pink: { c: "#e0609a", x: "#f2c443", q: "#c99a63" },
  green: { c: "#3f9a4a", x: "#f2c443", q: "#3d2a1c" },
  red: { c: "#c4302b", x: "#f2c443", q: "#2e2a2a" },
};
const kidPal = (k) => ({ ...PE_PAL, ...KID_COLOURS[k] });


// The eggs are the eggs family's (eggArt, 6 × 7 art): white (just out of
// the pot), blushing, red, and three painted ones (white bands on red, red
// zigzags on yellow, white dots on blue); each also cracked at the tip and
// as shell bits left after the knocking (eggFrame). The egg in a child's
// hand is the family's small red one (4 × 5), whole or cracked.
const EGG_LOOK = {
  colours: [PAL.w, "#f4a49a", PAL.r, [PAL.r, PAL.w], [PAL.y, PAL.r], [PAL.u, PAL.n]],
  pattern: ["plain", "plain", "plain", "band", "zigzag", "dots"],
};
const HAND_LOOK = { colours: [PAL.r], size: "small" };
const WHITE = 0, BLUSH = 1, RED = 2, PAINTED = [3, 4, 5];
const CRACKED = EGG_LOOK.colours.length + RED, SHELLS = 2 * EGG_LOOK.colours.length + RED; // eggFrame(eggSprite(), RED, "cracked" | "shells")
const eggSprite = () => eggArt(EGG_LOOK), handSprite = () => eggArt(HAND_LOOK);

// The hare is the family's plain brown hare (hareArt; frames HARE_F), and
// his basket the family's wicker basket with a red ribbon (basketArt), empty
// in the afterglow. On Sunday at dawn he carries it on his back with the
// presents in it: PANNIER, 11 × 8, one frame per present still there.
const PANNIER = (() => {
  const { frames, wind, pal } = basketFrames();
  const boxes = [[[3, 1, "r"], [4, 1, "y"], [3, 2, "r"], [4, 2, "y"]], [[7, 1, "e"], [8, 1, "r"], [7, 2, "e"], [8, 2, "r"]], [[5, 0, "u"], [6, 0, "n"], [5, 1, "u"], [6, 1, "n"], [5, 2, "u"], [6, 2, "n"]]];
  const fill = (base) => Array.from({ length: boxes.length + 1 }, (_, n) => dots(base, boxes.slice(0, n).flat()));
  return { frames: fill(frames[0]), wind: fill(wind[0]), pal };
})();
// The presents he leaves: a small box with a ribbon and a bow, 8 × 7, in
// three colourings (the frames).
const PRESENT = [["r", "y"], ["e", "r"], ["u", "n"]].map(([box, ribbon]) =>
  [".oo..oo.", "...oo...", "bbboobbb", "bbboobbb", "oooooooo", "bbboobbb", "bbboobbb"].map((r) => r.replace(/b/g, box).replace(/o/g, ribbon)));

// A burdock leaf held as a sunshade in the heat, 13 × 12 (stem in column 6).
const LEAF = [
  "....eeeee....", "..eeiiieiee..", ".eiieeieeiie.", "eeeeeeieeeeee", "e.e..eke..e.e", "......k......",
  "......k......", "......k......", "......k......", "......k......", "......k......", "......k......",
];

// The lamb, 16 × 13, facing right: walk (4), jump, slip; and asleep, 16 × 9.
const LAMB_HEAD = [".nnn..", "nnnnn.", "mwwkww", ".wwwwm", "..www.", "......"];
const LAMB_BODY = ["..n.nn.n.n..", ".nnnnnnnnnn.", "nnfnnnfnnnnn", "nnnnfnnnnfnn", "nfnnnnnfnnn.", ".nnnnnnnnnn.", "..nn.nn.nn.."];
const LAMB_LEGS = [
  ["..a.a....a.a....", "..k.k....k.k...."], [".a...a..a...a...", ".k...k..k...k..."],
  ["..a.a....a.a....", "..k.k....k.k...."], ["...aa.....aa....", "...kk.....kk...."],
  ["..aa.....aa.....", "................"], ["a.......a......a", "k......k.......k"],
];
const LAMB_UP = stamp([...blank(16, 4), ...LAMB_BODY.map((r) => r + "....")], LAMB_HEAD, 10, 0);
const LAMB = LAMB_LEGS.map((legs) => [...LAMB_UP, ...legs]);
const LAMB_SLEEP = [
  "................", "...n.nn.n.nnn...", "..nnnnnnnnnnnn..", ".nnfnnnfnnmwwwn.", "nnnnnfnnnnwwkkw.",
  "nfnnnnnnfnnwwwm.", ".nnnnnnnnnnnww..", "..kk.......kk...", "................",
];

// The hen, 12 × 11, facing right: walk (4), jump, slip.
const HEN_UP = ["........r.r.", "........rrr.", ".......bbbby", ".......bkbyy", "b......bbbr.", "bb....bbbb..", "bbbbbbbbbb..", ".bbllllbbb..", "..blllbbb...", "...bbbbb...."];
const HEN = ["....y..y....", ".....yy.....", "...y....y...", ".....yy.....", "...y.y......", "..y......y.."].map((l) => [...HEN_UP, l]);

// The children, 10 × 15, facing right, in new clothes: a boy (embroidered
// shirt, vest, dark trousers) and a girl (braid, embroidered blouse,
// skirt). Frames: holding the egg out (0), cheering (1), looking at a
// cracked egg (2). Where the egg sits in the hand, per frame (grid px).
const BOY = (() => {
  const up = ["...qqqq...", "..qqqqqqq.", "..qqqssss.", "..qqsskss.", "..qsssssss", "...sssss..", "....ss...."];
  const low = ["..cnnnnc..", "..cxnnnnss", "..cnnxnc..", "..cccccc..", "...kkkk...", "...kk.kk..", "...kk.kk..", "..aaa.aaa."];
  const hold = [...up, ...low];
  const cheer = fr(hold, { 6: "s...ss...s", 7: ".scnnnncs.", 8: "..cxnnnc.." });
  const sad = fr(hold, { 3: "..qqsssss.", 4: "..qssskss.", 8: "..cxnnnc..", 9: "..cnnxnss." });
  return [hold, cheer, sad];
})();
const GIRL = (() => {
  const hold = [
    "...qqqq...", "..qqqqqqq.", ".qqqqssss.", ".qqqsskss.", ".qqsssssss", ".qq.sssss.", ".q..ss....",
    ".q.nnnnn..", "..nxnnnnss", "..cnxnnc..", "..cccccc..", ".cccxcccc.", ".cxcccxcc.", "...s..s...", "..kk..kk..",
  ];
  const cheer = fr(hold, { 6: "sq..ss...s", 7: ".snnnnnns.", 8: "..nxnnnn.." });
  const sad = fr(hold, { 3: ".qqqsssss.", 4: ".qqsskssss", 8: "..nxnnnn..", 9: "..cnxnnss." });
  return [hold, cheer, sad];
})();
const HOLD = 0, CHEER = 1, SAD = 2;
const KID_HAND = [[20, 18], [20, 12], [18, 20]]; // centre of the egg in the hand, px on the outlined grid (scale 2)

// The grandmother, 12 × 18, facing right: headscarf, embroidered blouse,
// dark skirt with a red apron band; the fine brush (kistiță) up (0) and
// dabbing (1).
const GRAN_UP = [
  "....kkkk....", "...kkrkkkk..", "..kkkkkkrkk.", "..kkrkkssss.", "..kkkkssksss", "..kkkksssss.", "...kkk.sss..",
  "..wwwwwww...", ".wwrwwrwww..",
];
const GRAN_LOW = [".aaaaaaaaa..", ".arrrrrrra..", ".aaaaaaaaa..", ".aaaaaaaaaa.", "aaaaaaaaaaa.", "..k.....k...", ".kk....kk..."];
const GRAN = [
  [...GRAN_UP, ".wwwwwwwwssk", ".waaaaaaww..", ...GRAN_LOW],
  [...GRAN_UP, ".wwwwwwwww..", ".waaaaaawssk", ...GRAN_LOW],
];
// The grandmother knocking eggs, 12 × 18: holding the egg out (0), cheering
// (1), looking at a cracked egg (2); her hand as high as a child's.
const ELDER = (() => {
  const hold = [...GRAN_UP, ".wwwwwwwww..", ".waaaaaawww.", ".aaaaaaaaass", ...GRAN_LOW.slice(1)];
  const cheer = fr(hold, { 6: "...kkk.sss.s", 7: "..wwwwwwwwww", 10: ".waaaaaaww..", 11: GRAN_LOW[0] });
  const sad = fr(hold, { 4: "..kkkkssssss", 5: "..kkkksskss.", 10: ".waaaaaawwss", 11: GRAN_LOW[0] });
  return [hold, cheer, sad];
})();
const ELDER_HAND = [[24, 24], [24, 12], [24, 22]]; // as KID_HAND
// A little table for the painting, 12 × 6.
const TABLE = ["llllllllllll", "bbbbbbbbbbbb", ".a........a.", ".a........a.", ".a........a.", ".a........a."];

// The pot of red dye, 16 × 10 (with its lid on in the rain: frame 1).
const POT = [
  ["..dddddddddddd..", ".drrrrrrrrrrrrd.", ".uuuuuuuuuuuuuu.", "kuvuuuuuuuuuuuuk", "kuvuuuuuuuuuuuuk", ".uvuuuuuuuuuuuu.", ".uvuuuuuuuuuuuu.", ".uuuuuuuuuuuuuu.", "..uuuuuuuuuuuu..", "...kk......kk..."],
];
POT.push(fr(POT[0], { 0: "......kkkk......", 1: ".vvvvvvvvvvvvvv." }));

// The cozonac in its tin, 14 × 9: dough (0), rising (1), risen (2), baked
// and braided (3).
const COZ_TIN = ["azzzzzzzzzzzza", "aaaaaaaaaaaaaa", ".aaaaaaaaaaaa."];
const COZ_TIN_BAKED = ["atttttttttttta", "aaaaaaaaaaaaaa", ".aaaaaaaaaaaa."];
const COZONAC = [
  [...blank(14, 6), ...COZ_TIN],
  [...blank(14, 4), "...zzzzzzzz...", ".zzzzzzzzzzzz.", ...COZ_TIN],
  [...blank(14, 2), "....zzzzzz....", "..zzzzzzzzzz..", ".zzzzzzzzzzzz.", ".zzzzzzzzzzzz.", ...COZ_TIN],
  [".....tttt.....", "...ttyttytt...", "..tbttbttbtt..", ".ttyttbttyttt.", ".tbttbttbttbt.", ".tttttttttttt.", ...COZ_TIN_BAKED],
];
const BAKED = 3;
// A bowl of red eggs for the table, 14 × 7.
const BOWL = ["....rr.rr.....", "..rrnrrrnrr...", ".rrrrdrrrrdrr.", "uuuuuuuuuuuuuu", ".wwwwwwwwwwww.", "..wwwwwwwwww..", "....wwwwww...."];

// Small things: the "toc" of two eggs meeting (7 × 7), a sleepy Z (4 × 4).
const TOC = ["...y...", ".y.y.y.", "..yny..", "yyn.nyy", "..yny..", ".y.y.y.", "...y..."];
const ZED = ["gggg", "..g.", ".g..", "gggg"];

// The lamb and the hare (the family's, unpainted) walking off together,
// 33 × 16: walk (4), jump, slip.
const HARE_ROWS = hareFrames();
const FRIENDS = LAMB.map((lamb, f) => stamp(stamp(blank(33, 16), lamb, 0, 3), HARE_ROWS.frames[f === 4 ? HARE_F.jump : f === 5 ? HARE_F.slip : f], 17, 0));
const FRIENDS_PAL = { ...PE_PAL, ...Object.fromEntries(["F", "J", "C", "M"].map((k) => [k, HARE_ROWS.pal[k]])) };

// ---- Easter night: the light carried home
// Villagers walking home with a candle held out in the front hand, facing
// right. Frames: walk (4), jump, slip, standing (6). Where the front hand is
// (art px), for the candle.
const WOMAN_UP = [
  "....kkkk....", "...kkrkkkk..", "..kkkkkkrkk.", "..kkkkssss..", "..kkkssksss.", "..kkkksssss.", "...kkk.sss..",
  "..wwwwwww...", ".wwrwwrwwss.", ".wwwwwwww...", ".aaaaaaaaa..", ".arrrrrrra..", ".aaaaaaaaa..", ".aaaaaaaaaa.", "aaaaaaaaaaa.", ".aaaaaaaaa..",
];
const WOMAN_LEGS = [
  ["..k.....k...", ".kk.....kk.."], ["...k...k....", "..kk..kk...."], ["..k....k....", ".kk....kk..."], ["...k...k....", "..kk..kk...."],
  ["..kk..kk....", "............"], [".k.......k..", "kk.......kk."], ["...k...k....", "..kk..kk...."],
];
const WOMAN = WOMAN_LEGS.map((legs) => [...WOMAN_UP, ...legs]);
const MAN_UP = [
  "...kkkkk....", "..kkkkkkk...", "..kkkkkkkk..", "..qqsssss...", "..qssskss...", "...sssssss..", "...ssaaa....", "....sss.....",
  "..nnnnnnn...", ".nnnnnnnnss.", ".nnxnnnxn...", ".rrrrrrrr...", ".nnnnnnnn...", "..nnnnnnn...", "..ww..ww....",
];
const MAN_LEGS = [
  [".ww....ww...", ".ww.....ww..", "kk......kk..", "kkk.....kkk."], ["..ww..ww....", "..ww..ww....", "..kk..kk....", ".kkk.kkk...."],
  ["..ww...ww...", ".ww.....ww..", ".kk.....kk..", ".kkk....kkk."], ["..ww..ww....", "..ww..ww....", "..kk..kk....", ".kkk.kkk...."],
  ["..wwwwww....", ".ww....ww...", ".kk....kk...", "............"], [".ww.....ww..", "ww.......ww.", "kk.......kk.", "kk........kk"],
  ["..ww..ww....", "..ww..ww....", "..kk..kk....", ".kkk.kkk...."],
];
const MAN = MAN_LEGS.map((legs) => [...MAN_UP, ...legs]);
const CHILD_LEGS = [
  ["..kk...kk.", ".kk.....kk", ".aa.....aa"], ["...kk.kk..", "...kk.kk..", "..aaa.aaa."], ["...kk..kk.", "..kk....kk", "..aa....aa"], ["...kk.kk..", "...kk.kk..", "..aaa.aaa."],
  ["..kkkkkk..", "..kk..kk..", ".........."], [".kk....kk.", "kk......kk", "aa......aa"], ["...kk.kk..", "...kk.kk..", "..aaa.aaa."],
];
const CHILD = CHILD_LEGS.map((legs) => [...BOY[HOLD].slice(0, 12), ...legs]);
const STAND = 6;
const HANDS = { woman: [10, 8], man: [10, 9], child: [9, 8] };
// The candle, 7 × 15, held at (3, 8): a thin white candle with a small
// steady flame (two frames: the tip leans a pixel), out (the wick only),
// a hand cupped round the flame (two), and in a jam jar on a string loop
// (two).
const CANDLE_STICK = ["...w...", "...w...", "...w...", "...w...", "...w...", ".......", ...blank(7, 6)];
const CANDLE = [
  ["...y...", "..yny..", "..yny..", ...CANDLE_STICK],
  ["....y..", "..yny..", "..yny..", ...CANDLE_STICK],
  [".......", ".......", "...k...", ...CANDLE_STICK],
  ["....ss.", "..y..s.", "..yny.s", ...fr(CANDLE_STICK, { 0: "...w.s." })],
  ["....ss.", "...y.s.", "..yny.s", ...fr(CANDLE_STICK, { 0: "...w.s." })],
  [...blank(7, 8), "..k.k..", ".ggggg.", ".g.y.g.", ".gynyg.", ".g.w.g.", ".gwwwg.", ".ggggg."],
  [...blank(7, 8), "..k.k..", ".ggggg.", ".g..yg.", ".gynyg.", ".g.w.g.", ".gwwwg.", ".ggggg."],
];
const LIT = 0, OUT = 2, CUPPED = 3, JAR = 5;
const CANDLE_HAND = [3, 8], FLAME = [3, 1.5], JAR_FLAME = [3, 11];
// On the outlined grids (scale 2): the candle's top-left for a figure's hand.
const candleAt = (hand) => [(hand[0] + 1) * 2 - (CANDLE_HAND[0] + 1) * 2, (hand[1] + 1) * 2 - (CANDLE_HAND[1] + 1) * 2];
// A small village church far off, facing right (churchRows, helper family
// church: a plain outline, the bell tower with its pointed roof and the
// small plain cross, the nave, the lower apse), one nave window lit.
const CHURCH = churchRows(19, 23, { lit: 1, nave: 5 });
// A village house at night, 14 × 9: its window dark (0) or warm (1).
const HOUSE_DARK = [
  ".....VVVV.....", "...VVVVVVVV...", ".VVVVVVVVVVVV.", "VVVVVVVVVVVVVV", ".HHHHHHHHHHHH.",
  ".HHKKKHHHHKKH.", ".HHKKKHHHHKKH.", ".HHHHHHHHHKKH.", ".HHHHHHHHHKKH.",
];
const HOUSE = [HOUSE_DARK, fr(HOUSE_DARK, { 5: ".HHLLLHHHHKKH.", 6: ".HHLLLHHHHKKH." })];
const NIGHT_PAL = { ...PE_PAL, U: "#4a5068", V: "#2f3445", H: "#6a6f86", K: "#1d2029", L: "#ffcf6e", C: "#7d8396" };

const ART = {
  leaf: { frames: [LEAF], pal: PE_PAL },
  lamb: { frames: LAMB, pal: PE_PAL }, lambSleep: { frames: [LAMB_SLEEP], pal: PE_PAL }, hen: { frames: HEN, pal: PE_PAL },
  ...Object.fromEntries(Object.keys(KID_COLOURS).flatMap((k) => [[`boy-${k}`, { frames: BOY, pal: kidPal(k) }], [`girl-${k}`, { frames: GIRL, pal: kidPal(k) }]])),
  gran: { frames: GRAN, pal: PE_PAL }, elder: { frames: ELDER, pal: PE_PAL }, table: { frames: [TABLE], pal: PE_PAL }, pot: { frames: POT, pal: PE_PAL },
  cozonac: { frames: COZONAC, pal: PE_PAL }, bowl: { frames: [BOWL], pal: PE_PAL },
  toc: { frames: [TOC], pal: PE_PAL }, zed: { frames: [ZED], pal: PE_PAL },
  present: { frames: PRESENT, pal: PE_PAL }, pannier: { frames: PANNIER.frames, pal: PANNIER.pal }, pannierWind: { frames: PANNIER.wind, pal: PANNIER.pal },
  friends: { frames: FRIENDS, pal: FRIENDS_PAL },
  woman: { frames: WOMAN, pal: PE_PAL }, man: { frames: MAN, pal: PE_PAL }, child: { frames: CHILD, pal: kidPal("green") },
  womanSnow: { frames: snowTop(WOMAN, { rel: true }), ring: false }, manSnow: { frames: snowTop(MAN, { rel: true }), ring: false }, childSnow: { frames: snowTop(CHILD, { rel: true }), ring: false },
  candle: { frames: CANDLE, pal: PE_PAL }, church: { frames: [CHURCH], pal: NIGHT_PAL }, house: { frames: HOUSE, pal: NIGHT_PAL },
};
const sprites = lazyArt(ART);
// The pairs who knock eggs, one pair per sequence; the first one strikes:
// children on Sunday, the grandmother (the elder strikes first) with a child
// on Monday, both kinds in turn on Tuesday.
const PAIRS = [["boy-blue", "girl-pink"], ["girl-green", "boy-red"], ["girl-pink", "girl-green"], ["boy-red", "boy-blue"]];
const ELDER_PAIRS = [["elder", "girl-pink"], ["elder", "boy-blue"], ["elder", "girl-green"], ["elder", "boy-red"]];
function pairFor(dayIndex, seq) {
  const i = Math.max(0, seq - 1), elder = dayIndex === 1 || (dayIndex === 2 && i % 2 === 0);
  return (elder ? ELDER_PAIRS : PAIRS)[(dayIndex === 2 ? i >> 1 : i) % 4];
}

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm";
  return {
    wet, wind: !wet && WINDY.has(ctx.condition),
    hot: ctx.band === "hot", night: ctx.phase === "night",
  };
}
// The scene for the beat: Holy Thursday dyeing, Good Friday's rising
// cozonac, Saturday painting, Sunday–Tuesday knocking (on Sunday the hare
// leaves presents at dawn, and they lie there in the morning), the
// afterglow's nap and farewell.
// Easter night: the light is given at the midnight service and carried home
// after it, so the walk home is Easter Sunday's small hours (a day starts at
// solar midnight; rising true). Holy Saturday's evening, before the light is
// given, stays the painting scene's quiet night. Without the sun's direction (rising null)
// the small hours cannot be told from the evening: no candle walk.
const easterNight = (ctx) => ctx.phase === "night" && ctx.part === "day" && (ctx.dayIndex || 0) === 0 && ctx.rising === true;
// The candles: in the rain the flames are shielded (a hand cupped round
// them, the child's in a jam jar); in wind or a storm one goes out on the way
// and a neighbour lights it again.
function candlePlan(ctx) {
  const w = weatherOf(ctx), gust = w.wind || ctx.family === "storm";
  const kinds = w.wet ? { woman: CUPPED, man: CUPPED, child: JAR } : { woman: LIT, man: LIT, child: LIT };
  return { kinds, gust, out: gust ? (w.wet ? 1 : 2) : -1, unlit: 1 };
}
function plan(ctx) {
  const w = weatherOf(ctx), i = ctx.dayIndex || 0;
  if (easterNight(ctx)) return { scene: "candles", characters: true, w };
  if (ctx.part === "lead") return i < 2 ? { scene: i === 0 ? "dye" : "rise", characters: false, w } : { scene: "paint", characters: !w.night, hen: !w.night && !w.wet, w };
  if (ctx.part === "day") {
    const presents = i > 0 ? null : ctx.phase === "dawn" ? "leave" : ctx.phase === "morning" ? "there" : null;
    return { scene: "knock", characters: !w.night, lamb: !w.night, hen: i > 0 && !w.night && !w.wet, presents, w };
  }
  return { scene: i === 0 || w.night ? "nap" : "farewell", characters: true, lamb: !w.night, last: i >= (ctx.partDays || 2) - 1, w };
}
// Holy Thursday: how many of the six eggs are already red at the start of a
// window (none in the day's own small hours, before the work starts).
const DYE_EGGS = 6;
const dyedBase = (phase, rising) => (phase === "night" && rising === true ? 0 : ({ dawn: 0, morning: 1, afternoon: 3, dusk: 4, night: DYE_EGGS })[phase] ?? 1);
// Holy Saturday: how many of the red eggs are painted already (the same).
const paintedBase = (phase, rising) => (phase === "night" && rising === true ? 0 : ({ dawn: 0, morning: 1, afternoon: 2, dusk: 4, night: DYE_EGGS })[phase] ?? 1);
// The cozonac rises through Good Friday, one stage per sequence; baked by
// the evening (in the day's own small hours it is still dough).
const cozonacStage = (phase, seq, rising) => (phase === "night" && rising === true ? 0
  : Math.min(BAKED, (({ dawn: 0, morning: 0, afternoon: 1, dusk: 2, night: BAKED })[phase] ?? 0) + Math.max(0, seq - 1)));

// ---- helpers
// Room above a card for a standing scene h px tall: no other card just over it.
function roomAbove(c, cards, h) {
  return !cards.some((o) => o !== c && o.top + (o.height || 0) > c.top - h && o.top < c.top - 2 && o.left < c.left + c.width && o.left + o.width > c.left);
}
const pop = (run, el, delay = 0) => el && run.fx(el, [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1.15)", opacity: 1, offset: 0.6 }, { transform: "scale(1)", opacity: 1 }], { duration: 480, delay, easing: "ease-out", fill: "backwards" });
const stateOf = (run) => run.pe || (run.pe = { seq: 0 });

// ---- eggs on the card tops (Thursday and Friday drying, Saturday painted, shells after):
// the family's eggs standing on the cards (once per window), at the spots
// given ({ el, frac, frame (-1: not out of the pot yet), found }).
const eggsFor = (run, spots) => eggsOn(run, spots, { sprite: eggSprite() });
// The family's spots for n eggs on these cards ({ frame, found } added by f(i)).
const spotsFor = (cards, n, avoid, f) => eggSpots(cards, n, avoid).map((s, i) => ({ ...s, frame: f(i), found: false }));

// ---- one thing on one card (the pot, the painting, the table, the nap)
function oneOn(run, key, o) {
  const st = stateOf(run);
  if (st[key] && !st[key].dead) return st[key];
  const all = DECOR.forDecor(run.owner), up = upperCards(all, o.minW || 90).filter((c) => !(o.avoid || []).includes(c.el));
  const roomy = up.filter((c) => roomAbove(c, all, o.spec.h)), cards = roomy.length ? roomy : up;
  const c = o.choose ? o.choose(cards) : cards[0];
  if (!c) return null;
  return (st[key] = run.decorate({ zone: "centre-top", inset: 8, sink: 3, ...o.spec, data: { el: c.el, ...(o.spec.data || {}) }, pick: (cards, d) => cards.filter((k) => k.el === d.data.el) }));
}
const used = (run, ...keys) => keys.map((k) => stateOf(run)[k]).filter((d) => d && !d.dead).map((d) => d.data.el);

// Holy Thursday: the pot of red dye; steam wisps rise (not in the rain: the
// lid is on), as they do from the cozonac just baked on Good Friday.
function potFor(run, w) {
  const S = sprites();
  return oneOn(run, "pot", {
    choose: (cards) => cards[Math.min(1, cards.length - 1)],
    spec: {
      id: "dye-pot", at: 0.5, w: S.pot.w, h: S.pot.h, data: { lid: w.wet },
      draw(box) { box.el.innerHTML = frameHtml(S.pot, box.data.lid ? 1 : 0, 0, 0, { cls: "pot", foot: true }); },
      grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1400, easing: "ease-out", fill: "backwards" }),
    },
  });
}
function steam(run, d, n = 3) {
  const box = firstBox(d);
  if (!box || box.data.lid || DECOR.state !== "shown") return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.background = "#c6d0dc";
    box.el.appendChild(p);
    const x = 8 + Math.random() * (box.w - 16), base = `translate(${Math.round(x)}px,2px)`;
    run.fx(p, [{ transform: `${base} scale(1)`, opacity: 0 }, { transform: `${base} translate(${(Math.random() - 0.5) * 6}px,-10px) scale(1.4)`, opacity: 0.8, offset: 0.3 }, { transform: `${base} translate(${(Math.random() - 0.5) * 14}px,-30px) scale(2)`, opacity: 0 }],
      { duration: 2600, delay: i * 700, easing: "ease-out", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// Holy Saturday: the grandmother at a little table painting an egg, the child watching.
function paintingFor(run) {
  const S = sprites();
  const W = S.gran.w + S.table.w + S["girl-pink"].w - 6;
  return oneOn(run, "painting", {
    minW: W + 16, choose: (cards) => blankFirst(cards.slice().sort((a, b) => b.width - a.width), { w: W, up: S.gran.h - 3 })[0],
    spec: {
      id: "painting", at: 0.5, w: W, h: S.gran.h, data: { egg: RED, brush: 0 },
      draw(box) {
        const D = box.data, h = box.h, tx = S.gran.w - 4, kx = tx + S.table.w - 2, E = eggSprite();
        box.el.innerHTML = frameHtml(S.gran, D.brush, 0, h - S.gran.h, { cls: "gran", foot: true }) + frameHtml(S.table, 0, tx, h - S.table.h, { cls: "table", foot: true })
          + frameHtml(E, D.egg, tx + (S.table.w - E.w) / 2, h - S.table.h - E.h + 4, { cls: "tegg", foot: true }) + frameHtml(S["girl-pink"], HOLD, kx, h - S["girl-pink"].h, { cls: "kid", flip: true, foot: true });
      },
      grow: (box) => [...box.el.children].forEach((el, i) => settleIn(run, box, { el, ms: 700, delay: i * 150 })),
    },
  });
}
// One egg painted: brush dabs, the pattern appears; then it joins the others on the cards.
async function paintOne(run, d, eggs) {
  const S = sprites(), box = firstBox(d);
  if (!box) return run.sleep(1500);
  const next = eggs ? eggs.data.spots.find((s) => s.frame === RED) : null;
  const pattern = next ? PAINTED[eggs.data.spots.indexOf(next) % 3] : PAINTED[stateOf(run).seq % 3];
  const kid = box.el.querySelector(".kid");
  if (kid) run.fx(kid, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }], { duration: 600, iterations: 3, easing: "ease-in-out" });
  for (let k = 0; k < 8; k++) {
    d.data.brush = k % 2;
    setFrame(box.el.querySelector(".gran"), S.gran, d.data.brush);
    if (k === 5) { d.data.egg = pattern; const te = box.el.querySelector(".tegg"); setFrame(te, eggSprite(), pattern); run.fx(te, [{ transform: "scale(1)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }], { duration: 400 }); }
    if (!(await run.sleep(320))) return false;
  }
  d.data.brush = 0;
  setFrame(box.el.querySelector(".gran"), S.gran, 0);
  if (!(await run.sleep(900))) return false;
  if (next) eggSet(run, eggs, next, pattern, { glint: true });
  d.data.egg = RED;
  DECOR.redraw(d);
  return run.sleep(600);
}

// The cozonac at its stage (Friday rising, Saturday baked) or the Easter table: baked cozonac and a bowl of red eggs (Sunday to Tuesday).
function tableFor(run, withBowl, avoid, stage = BAKED) {
  const S = sprites(), W = S.cozonac.w + (withBowl ? S.bowl.w + 4 : 0);
  return oneOn(run, "table", {
    avoid, choose: (cards) => cards[cards.length > 2 ? 2 : cards.length - 1],
    spec: {
      id: withBowl ? "table" : "cozonac", at: 0.4, w: W, h: S.cozonac.h, data: { stage },
      draw(box) {
        box.el.innerHTML = frameHtml(S.cozonac, box.data.stage, 0, 0, { cls: "coz", foot: true }) + (withBowl ? frameHtml(S.bowl, 0, S.cozonac.w + 4, S.cozonac.h - S.bowl.h, { cls: "bowl", foot: true }) : "");
      },
      grow: (box) => [...box.el.children].forEach((el, i) => pop(run, el, 300 + i * 250)),
    },
  });
}
function riseTo(run, d, stage) {
  if (!d || d.dead || d.data.stage === stage) return;
  d.data.stage = stage;
  const box = firstBox(d), el = box && box.el.querySelector(".coz");
  if (!el) return;
  setFrame(el, sprites().cozonac, stage);
  run.fx(el, [{ transform: "scaleY(.82)" }, { transform: "scaleY(1.06)", offset: 0.7 }, { transform: "scaleY(1)" }], { duration: 1400, easing: "ease-out" });
}

// Sunday to Tuesday: two meet on a card, each with a red egg; they knock.
function knockFor(run, pair, loser, avoid) {
  const S = sprites(), st = stateOf(run), a = S[pair[0]];
  const all = DECOR.forDecor(run.owner), up = upperCards(all, 110).filter((c) => !avoid.includes(c.el));
  const roomy = up.filter((c) => roomAbove(c, all, a.h)), cards = roomy.length ? roomy : up;
  if (!cards.length) return null;
  const c = cards[st.seq % cards.length];
  return run.decorate({
    id: "knock", zone: "top", h: a.h + 4, inset: 8, sink: 2, data: { el: c.el, pair, loser, stage: "meet" },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawKnock(run, box); },
    // what each one holds (the egg, the umbrella or the leaf) fades in with its holder, never before
    grow(box) {
      box.el.querySelectorAll(".kid").forEach((el, i) => settleIn(run, box, { el, delay: i * 350 }));
      for (const held of [".hegg", "[data-look]"]) box.el.querySelectorAll(held).forEach((el, i) => run.fx(el, [{ opacity: 0 }, { opacity: 0, offset: 0.4 }, { opacity: 1 }], { duration: 500, delay: i * 350, fill: "backwards" }));
    },
  });
}
const KNOCK_GAP = 6;
function drawKnock(run, box) {
  const S = sprites(), D = box.data, wet = !!(box.ctx && (box.ctx.family === "rain" || box.ctx.family === "storm")), hot = !!(box.ctx && box.ctx.band === "hot");
  const [A, B] = D.pair.map((k) => S[k]), cx = Math.round(box.w / 2), h = box.h;
  const frames = [0, 1].map((i) => (D.stage !== "done" ? HOLD : i === D.loser ? SAD : CHEER));
  const xs = [cx - KNOCK_GAP - A.w + 6, cx + KNOCK_GAP - 6];
  let html = "";
  [A, B].forEach((sp, i) => {
    html += frameHtml(sp, frames[i], xs[i], h - sp.h, { cls: `kid k${i}`, flip: i === 1, foot: true });
    const [hx, hy] = (D.pair[i] === "elder" ? ELDER_HAND : KID_HAND)[frames[i]], e = handSprite(), ex = i === 0 ? xs[0] + hx : xs[1] + sp.w - hx;
    const cracked = D.stage === "done" && i === D.loser;
    html += frameHtml(e, eggFrame(e, 0, cracked ? "cracked" : "whole"), ex - e.w / 2, h - sp.h + hy - e.h / 2, { cls: `hegg e${i}`, flip: i === 1, foot: true });
    if (wet) html += imgHtml(sharedArt().umbrella, xs[i] + sp.w / 2 - sharedArt().umbrella.w / 2 + (i ? 6 : -6), h - sp.h - 22, { attrs: 'data-look="umbrella"' });
    else if (hot) html += frameHtml(S.leaf, 0, xs[i] + sp.w / 2 - S.leaf.w / 2 + (i ? 6 : -6), h - sp.h - 14, { attrs: 'data-look="leaf"' });
  });
  box.el.innerHTML = html;
}
async function knock(run, d, ctx) {
  if (!d || d.dead) return true;
  const S = sprites();
  if (!(await run.sleep(1500))) return false;
  const box = firstBox(d);
  if (box) {
    const e0 = box.el.querySelector(".e0"), k0 = box.el.querySelector(".k0");
    // Two little taps: "toc", "toc".
    for (const el of [e0, k0]) if (el) run.fx(el, [{ transform: "translateX(0)" }, { transform: "translateX(4px)", offset: 0.3 }, { transform: "translateX(0)", offset: 0.5 }, { transform: "translateX(4px)", offset: 0.8 }, { transform: "translateX(0)" }], { duration: 900, easing: "ease-in-out" });
    const x = box.w / 2, y = box.h - S["boy-blue"].h + KID_HAND[HOLD][1];
    rise(run, box.el, S.toc, x, y - 4, { dx: 0, up: 14, ms: 600, delay: 220 });
    rise(run, box.el, S.toc, x, y - 4, { dx: 0, up: 14, ms: 600, delay: 650 });
    if (ctx.band === "freezing") for (let i = 0; i < 2; i++) breath(run, box.x + x + (i ? 14 : -14), box.y + box.h - S["boy-blue"].h + 8, { parent: d.g });
  }
  if (!(await run.sleep(1000))) return false;
  d.data.stage = "done";
  DECOR.redraw(d);
  const b2 = firstBox(d);
  if (b2) {
    const loser = b2.el.querySelector(`.e${d.data.loser}`), winner = b2.el.querySelector(`.k${1 - d.data.loser}`), wegg = b2.el.querySelector(`.e${1 - d.data.loser}`);
    if (loser) puff(run, b2.x + parseFloat(loser.style.left) + 6, b2.y + parseFloat(loser.style.top) + 4, { parent: d.g, n: 5, spread: 14, colour: "#d63a33" });
    for (const el of [winner, wegg]) if (el) run.fx(el, [{ transform: "translateY(0)" }, { transform: "translateY(-10px)", offset: 0.25 }, { transform: "translateY(0)", offset: 0.5 }, { transform: "translateY(-10px)", offset: 0.75 }, { transform: "translateY(0)" }], { duration: 1100, easing: "ease-in-out" });
  }
  if (!(await run.sleep(2600))) return false;
  await DECOR.retire(d);
  return true;
}

// ---- Easter Sunday's presents: small boxes the hare leaves near the ends of
// the cards (the family's things standing on cards, eggsOn, with the presents
// as their picture): not there yet at dawn, there in the morning, gone after.
const presentTime = (run) => () => !!plan(run.ctx()).presents;
function presentsFor(run, avoid) {
  const all = upperCards(DECOR.forDecor(run.owner), 90), free = all.filter((c) => !avoid.includes(c.el)), there = plan(run.ctx()).presents === "there";
  const spots = (free.length ? free : all).slice(0, PRESENT.length).map((c, i) => ({ el: c.el, frac: [0.06, 0.94, 0.08][i], i, egg: i, frame: there ? i : -1, found: false }));
  return eggsOn(run, spots, { id: "presents", sprite: sprites().present, keep: presentTime(run) });
}
// At dawn he hops in with the basket on his back, sets each one down and is
// off; what he could not reach is there all the same once he is gone.
async function leavePresents(run, ctx, d, side) {
  if (!d || d.dead) return;
  const left = () => d.data.spots.filter((s) => s.frame < 0);
  if (ctx.phase === "dawn" && left().length && (await run.settle(1500))) {
    const S = sprites(), r = await harePass(run, ctx, { hide: d, side, n: PRESENT.length, pannier: weatherOf(ctx).wind ? S.pannierWind : S.pannier, fill: left().length });
    if (!r.done) return; // a scroll sent him off: he comes again
  }
  for (const s of left()) eggSet(run, d, s, s.egg);
}

// The hen wanders the cards.
function henPass(run, ctx, side) {
  const look = { ...LOOKS.of(ctx), acc: null, glow: false };
  const p = cardPass(run, { sprite: sprites().hen, name: "hen", side, look, speed: 45, cycle: 420 });
  const el = actorNamed(run, "hen");
  if (el && ctx.band === "freezing") follow(run, el, breather(run, [10, 8]));
  return p;
}

// The lamb skips along the card tops.
function lambPass(run, ctx, side, slow) {
  const S = sprites(), look = { ...LOOKS.of(ctx), acc: null, glow: false };
  if (ctx.family === "rain" || ctx.family === "storm") look.hurry = true; // it hurries through the rain
  const p = cardPass(run, { sprite: S.lamb, name: "lamb", side, look, speed: slow ? 50 : 80, cycle: slow ? 520 : 380 });
  const el = actorNamed(run, "lamb");
  if (el && ctx.band === "freezing") follow(run, el, breather(run, [14, 8]));
  return p;
}
// The lamb and the hare walking off together (the last day).
function friendsPass(run, ctx, side) {
  const S = sprites(), look = { ...LOOKS.of(ctx), glow: false };
  const p = cardPass(run, {
    sprite: S.friends, name: "friends", side, look, speed: 45, cycle: 560,
    dress: (el) => { if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 24, -12, "umbrella"); },
  });
  const el = actorNamed(run, "friends");
  if (el && ctx.band === "freezing") follow(run, el, breather(run, [16, 18]));
  return p;
}

// The nap: the hare asleep on a card beside his empty basket (the lamb too, at night).
function napFor(run, lamb) {
  const S = sprites(), HA = hareArt().hare, B = basketArt().basket, W = HA.w + B.w + (lamb ? S.lambSleep.w : 0);
  return oneOn(run, "nap", {
    minW: W + 20, choose: (cards) => cards[cards.length > 1 ? 1 : 0],
    spec: {
      id: "nap", at: 0.35, w: W, h: HA.h, data: { hare: "sleep", lamb },
      draw(box) {
        const D = box.data, h = box.h;
        let html = "";
        if (D.hare) html += frameHtml(HA, D.hare === "sleep" ? HARE_F.asleep : HARE_F.rest, 0, 0, { cls: "hare", foot: true });
        html += frameHtml(B, 0, HA.w - 6, h - B.h, { cls: "basket", foot: true });
        if (D.lamb) html += frameHtml(S.lambSleep, 0, HA.w + B.w - 6, h - S.lambSleep.h, { cls: "lamb", foot: true });
        box.el.innerHTML = html;
        // Asleep: a slow breath.
        box.el.querySelectorAll(D.hare === "sleep" ? ".hare, .lamb" : ".lamb").forEach((el, i) => run.fx(el, [{ transform: "scaleY(1)" }, { transform: "scaleY(1.07)" }, { transform: "scaleY(1)" }], { duration: 2600, delay: -i * 900, iterations: Infinity, easing: "ease-in-out" }));
      },
      grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "backwards" }),
    },
  });
}
// Zs rising from the sleepers for a while.
async function snooze(run, d, ms) {
  const S = sprites(), end = performance.now() + ms;
  for (let i = 0; performance.now() < end; i++) {
    const box = firstBox(d);
    if (box && box.data.hare === "sleep") rise(run, box.el, S.zed, 22 + (i % 2) * 3, 12, { dx: 8 + (i % 3) * 3, up: 26, ms: 2200 });
    if (box && box.data.lamb && i % 2) rise(run, box.el, S.zed, box.w - 12, 6, { dx: 6, up: 22, ms: 2200 });
    if (!(await run.sleep(1300))) return false;
  }
  return true;
}
// The last morning: the hare wakes, stretches and hops off the nap card.
async function wake(run, d) {
  const box = firstBox(d);
  if (!box || !d.data.hare) return true;
  if (!(await snooze(run, d, 2600))) return false;
  d.data.hare = "rest";
  DECOR.redraw(d);
  const el = firstBox(d) && firstBox(d).el.querySelector(".hare");
  if (el) run.fx(el, [{ transform: "scale(1,1)" }, { transform: "scale(.9,1.15)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 700, easing: "ease-in-out" });
  if (!(await run.sleep(1400))) return false;
  const e2 = firstBox(d) && firstBox(d).el.querySelector(".hare");
  if (e2) await run.move(e2, [{ transform: "translate(0,0)", opacity: 1 }, { transform: "translate(-20px,-26px)", opacity: 1, offset: 0.5 }, { transform: "translate(-40px,10px)", opacity: 0 }], 700, "ease-out");
  d.data.hare = null;
  DECOR.redraw(d);
  return run.sleep(500);
}

// ---- Easter night: the church far off, the houses, the light carried home
const nightKeep = (run) => () => easterNight(run.ctx());
// The church on a card, small and far, one window lit.
function churchFor(run) {
  const sp = sprites().church;
  return oneOn(run, "church", {
    choose: (cards) => blankFirst(cards.slice().sort((a, b) => a.top - b.top || b.left - a.left), { w: sp.w, up: sp.h - 3 })[0],
    spec: { id: "church", at: 0.82, w: sp.w, h: sp.h, keep: nightKeep(run), draw(box) { box.el.innerHTML = frameHtml(sp, 0, 0, 0, { cls: "church", foot: true }); } },
  });
}
// Houses on the cards; their windows warm up one by one as the light comes home.
function housesFor(run, lit, avoid) {
  const st = stateOf(run);
  if (st.houses && !st.houses.dead) return st.houses;
  const all = upperCards(DECOR.forDecor(run.owner)), free = all.filter((c) => !avoid.includes(c.el)), cards = (free.length ? free : all).slice(0, innerWidth < 600 ? 3 : 4);
  const spots = cards.map((c, i) => ({ el: c.el, frac: [0.3, 0.7, 0.45, 0.2][i], lit: i < lit }));
  const sp = sprites().house;
  return (st.houses = run.decorate({
    id: "houses", zone: "top", h: sp.h, inset: 6, sink: 2, data: { spots }, keep: nightKeep(run),
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
        box.el.insertAdjacentHTML("beforeend", frameHtml(sp, 0, left, 0, { cls: "house", foot: true }) + frameHtml(sp, 1, left, 0, { cls: "warm", style: `opacity:${s.lit ? 1 : 0}` }));
        s.node = box.el.lastChild;
        s.cx = box.x + left + sp.w / 2;
        s.top = box.card.top;
      }
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "backwards" }),
  }));
}
// A window warms up: a slow fade, steady after (never a flash).
function warm(run, d, s) {
  if (!d || d.dead || s.lit) return;
  s.lit = true;
  if (s.node && s.node.isConnected) run.fx(s.node, [{ opacity: 0 }, { opacity: 1 }], { duration: 2200, easing: "ease-in-out", fill: "forwards" });
}
// A candle in a figure's hand, its flame steady (the tip leans a pixel now
// and then) with a small steady glow round it (no pulse).
function candleOn(run, el, who, kind) {
  const sp = sprites().candle, [x, y] = candleAt(HANDS[who]), jar = kind === JAR;
  const f = jar ? JAR_FLAME : FLAME, gx = x + (f[0] + 1) * 2 + 1, gy = y + (f[1] + 1) * 2;
  el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(26, gx, gy, { attrs: 'data-look="candle-light"' }));
  const glow = el.fl.firstElementChild;
  const box = wearFrame(el, sp, x, y, "candle", kind), img = box.querySelector("img");
  const c = { box, glow, kind, lit: false, loop: null };
  c.set = (on, fade = 0) => {
    if (c.loop) c.loop.cancel();
    c.loop = null;
    c.lit = on;
    if (on) c.loop = run.loop(img, sp.w, 1500 + Math.round(Math.random() * 700), 2, kind);
    else setFrame(box, sp, jar ? kind : OUT);
    run.fx(glow, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: Math.max(1, fade), fill: "forwards" });
    if (on && fade) run.fx(box.firstChild, [{ transform: "scale(.8)" }, { transform: "scale(1)" }], { duration: 400, easing: "ease-out" });
  };
  return c;
}
// The walk home: a woman, a man and a child cross the cards, each with a
// candle. The man's is not lit yet: at the first stop she turns and lights it
// from hers. In wind or a storm one flame goes out on the way and is lit
// again from a neighbour's at the next stop. Passing a house, its window
// warms up.
async function candlePass(run, ctx, side, houses, church) {
  const S = sprites(), look = LOOKS.of(ctx), P = candlePlan(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const who = ["woman", "man", "child"], UMB = { woman: [-4, -18], man: [-4, -18], child: [-6, -16] }, MOUTH = { woman: [6, 10], man: [6, 10], child: [6, 8] };
  // from the church's card if it can, over as many of the houses' cards as it can
  const want = new Set(houses && !houses.dead ? houses.data.spots.map((q) => q.el) : []), from = church && !church.dead ? church.data.el : null;
  const legs = routeVia(run, { side, max: 3, want, start: from });
  return castPass(run, { side, legs, speed: 42 * k, cycle: 560 / k, stand: STAND, halt: (C) => C.actors.forEach((a) => C.pose(a, 4)) }, async (C) => {
    const M = who.map((w) => {
      let candle = null;
      const a = C.actor(S[w], w === "child" ? "child" : "villager", {
        dress: (el) => {
          LOOKS.dress(run, el, look, { umbrella: UMB[w], strips: { snow: S[`${w}Snow`] }, mouth: MOUTH[w] });
          candle = candleOn(run, el, w, P.kinds[w]);
        },
      });
      return { a, w, candle };
    });
    M.forEach((m, i) => m.candle.set(i !== P.unlit));
    const L0 = legs ? legs[0] : edgeLeg(side);
    const at = (L, t) => L.x0 + (L.x1 - L.x0) * t;
    // one lights the next one's candle: she turns round, the flame passes over
    const light = async (g, r) => {
      const d = g.a.d;
      C.pose(g.a, STAND, -d);
      if (!(await C.wait(600))) return false;
      r.candle.set(true, 500);
      if (!(await C.wait(800))) return false;
      C.pose(g.a, STAND, d);
      return C.wait(300);
    };
    const stops = [{ leg: 0, x: at(L0, legs ? 0.6 : 0.35), action: () => light(M[0], M[1]).then((ok) => {
      if (ok && P.out >= 0) run.later(900, () => { const m = M[P.out]; if (!m.candle.lit || !m.a.el.isConnected) return; m.candle.set(false, 300); const pos = actorAt(m.a.el); if (pos) puff(run, pos.x + pos.d * 4, pos.y - m.a.h + 10, { n: 2, spread: 4, colour: "#9aa0ad" }); });
      return ok;
    }) }];
    if (P.out >= 0) {
      const L1 = legs && legs[1] ? legs[1] : L0;
      stops.push({ leg: legs && legs[1] ? 1 : 0, x: at(L1, legs && legs[1] ? 0.5 : 0.7), action: () => (M[P.out].candle.lit ? true : light(M[P.out - 1], M[P.out])) });
    }
    // passing a house, its window warms (one a walk)
    let warmed = false;
    if (houses && legs) follow(run, M[0].a.el, (pos) => {
      if (warmed || !houses || houses.dead || DECOR.state !== "shown") return;
      const s = houses.data.spots.find((q) => !q.lit && q.cx != null && Math.abs(q.cx - pos.x) < 20 && Math.abs(q.top - pos.y) < 8);
      if (s) { warmed = true; warm(run, houses, s); }
    });
    return groupPass(C, legs, M, {
      side, gap: 24, stops, stand: STAND, edge: 24,
      slip: look.slip && { leg: legs && legs.length > 1 ? 1 : 0, frame: 5, who: (m) => m.w === "man" },
    });
  });
}
// Every house a walk passes may warm; if none was passed, the next one warms anyway.
function warmNext(run, d) {
  if (!d || d.dead) return;
  const s = d.data.spots.find((q) => !q.lit);
  if (s) warm(run, d, s);
}

// ---- one sequence
async function paste(run, ctx) {
  const st = stateOf(run), p = plan(ctx), w = p.w;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;

  if (p.scene === "candles") {
    // Easter night, Sunday's small hours: the church far off with one window
    // lit, the houses on the cards, one already lit; the light is carried
    // home across the cards from the midnight service and the windows warm
    // up one by one. The Easter table is laid for the morning.
    const church = churchFor(run);
    tableFor(run, true, used(run, "church"));
    const houses = housesFor(run, 1, used(run, "church", "table"));
    if (!(await run.sleep(1200))) return;
    const lit = houses && !houses.dead ? houses.data.spots.filter((s) => s.lit).length : 0;
    if (await run.settle(1500)) await candlePass(run, ctx, side, houses, church);
    if (houses && !houses.dead && houses.data.spots.filter((s) => s.lit).length === lit) warmNext(run, houses);
    if (!church && !(await run.sleep(2000))) return;
  } else if (p.scene === "dye") {
    // Holy Thursday: the pot of red dye; one by one the eggs come out white,
    // blush and turn red, and dry on the cards. Nothing else.
    const pot = potFor(run, w);
    const cards = upperCards(DECOR.forDecor(run.owner));
    const base = dyedBase(ctx.phase, ctx.rising);
    const eggs = eggsFor(run, spotsFor(cards, DYE_EGGS, used(run, "pot"), (i) => (i < base ? RED : -1)));
    if (!w.night) steam(run, pot);
    if (!(await run.sleep(2500))) return;
    const todo = eggs && !eggs.dead ? eggs.data.spots.filter((s) => s.frame < RED) : [];
    for (const s of todo.slice(0, w.night ? 0 : 2)) {
      if (!w.night) steam(run, pot, 2);
      if (!(await run.sleep(800))) return;
      eggSet(run, eggs, s, WHITE);
      if (!(await run.sleep(1800))) return;
      eggSet(run, eggs, s, BLUSH);
      if (!(await run.sleep(1800))) return;
      eggSet(run, eggs, s, RED, { glint: true });
      if (!(await run.sleep(2200))) return;
    }
    if (!todo.length || w.night) { steam(run, pot, 2); if (!(await run.sleep(6000))) return; }
  } else if (p.scene === "rise") {
    // Good Friday: quiet. The red eggs lie on the cards, one catches the
    // light; the cozonac rises a stage and steams once it is baked.
    const coz = tableFor(run, false, [], cozonacStage(ctx.phase, st.seq, ctx.rising));
    const eggs = eggsFor(run, spotsFor(upperCards(DECOR.forDecor(run.owner)), DYE_EGGS, used(run, "table"), () => RED));
    if (!(await run.sleep(4000))) return;
    riseTo(run, coz, w.night ? cozonacStage(ctx.phase, st.seq, ctx.rising) : cozonacStage(ctx.phase, st.seq + 1));
    if (!(await run.sleep(2500))) return;
    if (eggs && !eggs.dead && !w.night) eggSet(run, eggs, eggs.data.spots[(st.seq - 1) % eggs.data.spots.length], RED, { glint: true });
    if (coz && coz.data.stage === BAKED) steam(run, coz);
    if (!(await run.sleep(4500))) return;
  } else if (p.scene === "paint") {
    // Holy Saturday: the red eggs on the cards; the grandmother paints the
    // patterns and the child watches; the baked cozonac; the hen wanders.
    const cards = upperCards(DECOR.forDecor(run.owner));
    const painting = p.characters ? paintingFor(run) : null;
    riseTo(run, tableFor(run, false, used(run, "painting")), BAKED);
    const base = paintedBase(ctx.phase, ctx.rising);
    const eggs = eggsFor(run, spotsFor(cards, DYE_EGGS, used(run, "painting", "table"), (i) => (i < base ? PAINTED[i % 3] : RED)));
    if (!(await run.sleep(1200))) return;
    if (painting && !(await paintOne(run, painting, eggs))) return;
    if (p.hen) { if (await run.settle(1500)) await henPass(run, ctx, side); }
    else if (!(await run.sleep(painting ? 1500 : 7000))) return;
    if (painting && st.seq % 2 === 0 && !(await paintOne(run, painting, eggs))) return;
  } else if (p.scene === "knock") {
    // Easter Sunday to Tuesday: the table with cozonac and red eggs; two
    // knock eggs on the cards (pairFor), one cracks, the winner hops; the
    // lamb skips by, on Monday and Tuesday the hen by turns. On Sunday
    // morning the hare's presents. At night: the table, and the lamb asleep.
    const table = tableFor(run, true, []);
    if (!p.characters) {
      const nap = oneOn(run, "lambNap", {
        avoid: used(run, "table"), spec: {
          id: "lamb-sleep", at: 0.6, w: sprites().lambSleep.w, h: sprites().lambSleep.h,
          draw(box) { box.el.innerHTML = frameHtml(sprites().lambSleep, 0, 0, 0, { cls: "lamb", foot: true }); run.fx(box.el.firstChild, [{ transform: "scaleY(1)" }, { transform: "scaleY(1.07)" }, { transform: "scaleY(1)" }], { duration: 2600, iterations: Infinity }); },
        },
      });
      const end = performance.now() + 9000;
      for (let i = 0; performance.now() < end; i++) {
        const b = firstBox(nap);
        if (b) rise(run, b.el, sprites().zed, b.w - 10, 6, { dx: 6, up: 22, ms: 2200 });
        if (!(await run.sleep(1500))) return;
      }
    } else {
      if (p.presents) await leavePresents(run, ctx, presentsFor(run, used(run, "table")), side);
      const pair = pairFor(ctx.dayIndex || 0, st.seq), d = knockFor(run, pair, (st.seq * 7) % 3 === 1 ? 0 : 1, used(run, "table"));
      if (d && !(await knock(run, d, ctx))) return;
      if (!d && !(await run.sleep(2000))) return;
      if (table && await run.settle(1500)) await (p.hen && st.seq % 2 ? henPass : lambPass)(run, ctx, side);
    }
  } else {
    // Afterwards: cracked shells here and there, the hare asleep by his empty
    // basket, his presents all given; the lamb skips by. On the last day the hare
    // wakes and the two walk off together.
    const nap = napFor(run, !p.lamb);
    const cards = upperCards(DECOR.forDecor(run.owner));
    eggsFor(run, spotsFor(cards, 3, used(run, "nap"), (i) => (i % 2 ? SHELLS : CRACKED)));
    if (p.scene === "nap") {
      if (!(await snooze(run, nap, p.lamb ? 4000 : 10000))) return;
      if (p.lamb && (await run.settle(1500))) await lambPass(run, ctx, side, true);
    } else {
      if (nap && nap.data.hare && !(await wake(run, nap))) return;
      if (await run.settle(1500)) await friendsPass(run, ctx, side);
    }
  }
  await run.sleep(1200);
}

defineSeason({
  id: "paste-ro",
  name: "Paște",
  since: "0.1.0",
  version: 2,
  aka: ["Paști"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["romania"],
  date: DATE.orthodoxEaster(0, 3), // Easter Sunday, Monday, Tuesday
  region: "nationwide",
  parts: { lead: { days: 3 }, after: { days: 2 } }, // Holy Thursday, Good Friday, Holy Saturday; Wednesday, Thursday
  snowCaps: true, // a late snow in April
  play: paste,
  art: ART,
  selftest: {
    part: "day",
    // Snowy like the other seasons: a late snow, caps on the cards.
    // (With a non-snowy weather here the self-test's element count runs
    // while the page's own snow caps are still fading out, and fails.)
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the lamb", select: '[data-sf-actor="lamb"]' },
    decor: { name: "the Easter table", id: "table", min: 1 },
  },
  internals: {
    ART, PE_PAL, KID_COLOURS, EGG_LOOK, HAND_LOOK, PANNIER, PRESENT, LEAF, LAMB, LAMB_SLEEP, HEN, BOY, GIRL, GRAN, ELDER, ELDER_HAND, TABLE, POT, COZONAC, BOWL, FRIENDS, PAIRS, ELDER_PAIRS, pairFor,
    WHITE, BLUSH, RED, PAINTED, CRACKED, SHELLS, HOLD, CHEER, SAD, BAKED, DYE_EGGS, KID_HAND, eggSprite, handSprite,
    WOMAN, MAN, CHILD, CANDLE, CHURCH, HOUSE, STAND, HANDS, LIT, OUT, CUPPED, JAR, candleAt,
    weatherOf, plan, easterNight, candlePlan, dyedBase, paintedBase, cozonacStage, spotsFor, sprites,
  },
});
} // end of the show's own code
}
