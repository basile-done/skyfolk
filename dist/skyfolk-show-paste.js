// Skyfolk 0.2.6, show file "paste": built from src/seasons/paste.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "paste";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { CAPS, DATE, DECOR, LOOKS, PAL, actorAt, actorNamed, blank, breath, breather, cardPass, castPass, defineSeason, dots, edgeLeg, firstBox, follow, fr, frameEl, frameHtml, glowHtml, grid, groupPass, hl, imgHtml, lazyArt, orthodoxEaster, out, paint, puff, px, rise, routeVia, rule, setFrame, sharedArt, shown, snowTop, stamp, upperCards, wearFrame, zoneBox } = K;
{ // the show's own code
// paste: Paște, Orthodox Easter Sunday–Tuesday (lead-up Good Friday: red eggs dyed and drying, quietly, no characters; Holy Saturday: grandmother and child paint egg patterns while a cozonac rises and a hen wanders; Easter night, Saturday evening and Sunday's small hours: villagers carry the candle light home across the cards, one lights the next one's candle, windows warm up one by one, a small church far off with one lit window; Sunday: children knock red eggs, a lamb skips, the table with cozonac and red eggs; Monday–Tuesday: the hare's egg hunt by daylight (by sight, by the glint at dawn and dusk, asleep by his basket among glowing eggs at night) while a hen lays one more; afterglow Wednesday–Thursday: the full basket, shells, the hare naps, then walks off with the lamb)
//
// Paște is the biggest feast of the Romanian year. This season keeps to the
// customs of the home and the village and the spring around them: red eggs
// (dyed on Good Friday, painted with fine patterns, "ouă încondeiate", on
// Saturday), cozonac rising, new clothes for the children, the light carried
// home on Easter night, egg knocking ("ciocnitul ouălor") on Sunday, a lamb
// in the meadow (a cute spring animal, never food), and the newer egg hunt
// with the Easter hare.
//
// Easter night: people take the light at church at midnight and carry the
// lit candle home; a candle may go out on the way and is lit again from a
// neighbour's. The show draws the walk home only: a woman, a man and a child
// with small steady flames (a flicker of a pixel, a small glow that does not
// pulse), the man's lit from the woman's, the windows of the houses on the
// cards warming up one by one, and the church far off as a small plain
// outline with one lit window and a small plain cross. The service itself is
// not shown: no priest, no service, no Resurrection scene, no icon. A day
// starts at solar midnight, so the night is Holy Saturday's evening (the
// night before solar midnight) and Easter Sunday's small hours; Saturday's
// own small hours still belong to Good Friday, which stays the most solemn
// day: only quiet preparation, no characters.
//
// The pot, the eggs, the painting, the table, the knocking pairs, the hidden
// eggs, the nap, the church and the houses are card decorations
// (run.decorate: they fade on scroll and come back where they were); the
// hen, the lamb and the walk home walk the cards (cardPass, castPass); the
// hare's hunt is a card pass of its own (huntPass below: hops from egg to
// egg, stops, sniffs, finds), with the same scrolling rule.
// Weather: rain (eggs tucked under card bottoms, the hare under an umbrella,
// umbrellas for the children; on Easter night umbrellas, a hand cupped round
// each flame and the child's candle in a jam jar), snow (eggs easy to spot in
// the snow caps, footprints, snow on heads), fog (the hare finds eggs by
// bumping into them), wind (ears and the basket ribbon stream; on Easter
// night, and in a storm, one flame goes out and a neighbour lights it again),
// heat (he rests under a burdock leaf between finds), freezing (breath puffs,
// a slip), night (animals asleep, eggs glowing).

// ---- art
const PE_PAL = {
  ...PAL,
  h: "#b98d62", // hare fur
  j: "#7e5a3c", // hare shade, hind feet
  f: "#f3e6d2", // cream: belly, tail, wool shade
  m: "#f2a5b4", // pink: inner ear, nose
  p: "#f4a49a", // an egg blushing in the dye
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


// Eggs, 6 × 7: white (just out of the pot), blushing, red, three painted
// ones (white zigzag band, yellow with red and green, blue with white dots),
// cracked at the tip, and shell bits left after the knocking.
const EGG = [
  ["..ww..", ".nwww.", ".wwww.", "wwwwwf", "wwwwwf", "fwwwff", ".ffff."],
  ["..pp..", ".nppp.", ".pppp.", "pppppr", "pppppr", "rppprr", ".rrrr."],
  ["..rr..", ".nrrr.", ".rrrr.", "rrrrrd", "rrrrrd", "drrrdd", ".dddd."],
  ["..rr..", ".nrrr.", ".wwww.", "rwrwrw", "wrwrwr", "wwwwww", ".dddd."],
  ["..yy..", ".nyyy.", ".rrrr.", "yeyyey", "yyeeyy", "rrrrrr", ".llll."],
  ["..uu..", ".vuuu.", ".unun.", "uuuuuu", "nununu", "uuuuuu", ".uuuu."],
  ["..nw..", ".wwkw.", ".kwkk.", "rkrrkd", "rrrrrd", "drrrdd", ".dddd."],
  ["......", "......", "......", "......", ".r..w.", "rd.rr.", ".rd.dr"],
];
const WHITE = 0, BLUSH = 1, RED = 2, PAINTED = [3, 4, 5], CRACKED = 6, SHELLS = 7;
// The egg in a child's hand, 4 × 5: red, cracked.
const HAND_EGG = [[".rr.", "rnrr", "rrrr", "rrrd", ".dd."], [".w..", "kwkr", "rkrr", "rrrd", ".dd."]];

// The hare, 16 × 16, facing right: head with long ears on a body that
// hops. Frames: hop cycle (crouch, stretch, crouch, land), jump, slip,
// sniff (head down), rest (sitting, eyes half shut), asleep (curled).
const HARE_HEAD = ["..hh....", ".hmh.hh.", ".hmhhmh.", ".hmhhmh.", "..hhhmh.", "..hhhh..", ".hhhhhh.", "hhhhkhhh", "hhhhhhhm"];
// The same head in the wind: the ears streaming back and up (over the basket).
const HARE_HEAD_WIND = ["hhh........", "hmmhhh.....", ".hhmmmhh...", "...hhhmmhh.", ".....hhhhh.", ".....hhhh..", "....hhhhhh.", "...hhhhkhhh", "...hhhhhhhm"];
const HARE_BODIES = {
  crouch: ["..ff..hhhhhhf...", ".fffhhhhhhhhff..", ".ffhhhhhhhhhff..", "..hhhhhhhhhhf...", "..jhhhhhhjhhf...", ".jjjhhh..hh.....", ".jjjjj...ff....."],
  stretch: ["..ff...hhhhhhhf.", ".fffhhhhhhhhhff.", "..fhhhhhhhhhhf..", "..jjhhhh...hhf..", ".jjjj.......hf..", "jjjj.........ff.", "................"],
  land: ["..ff..hhhhhhf...", ".fffhhhhhhhhff..", ".ffhhhhhhhhhff..", "..hhhhhhhhhhf...", "..jjjhhhhhhhf...", "...jjj...hhf....", "........fff....."],
  slip: ["..ff..hhhhhhf...", ".fffhhhhhhhhff..", ".ffhhhhhhhhhff..", "..hhhhhhhhhhf...", ".jjhhhhhhhhhhf..", "jjj.........hf..", "jj...........ff."],
};
function hareFrame(head, body, hx = 7, hy = 0) {
  return stamp([...blank(16, 9), ...HARE_BODIES[body]], head, hx - (head[0].length - 8), hy);
}
const HARE_SLEEP = [
  "................", "................", "................", "................", "................", "................", "................",
  "..hhhhhhh.......", ".hmmmmmhhh.hh...", "..hhhhhhhhhhhh..", ".ffhhhhhhhhjhhh.", "fffhhhhhhhhhhhm.", ".ffhhhhhhhhhhhh.", "..ffhhhhhhhhhh..", "..jjjjjjj.fff...", "................",
];
function hareFrames(head) {
  const rest = hareFrame(head, "crouch").map((r, y) => (y === 7 ? r.replace("k", "j") : r));
  return [
    hareFrame(head, "crouch"), hareFrame(head, "stretch", 8), hareFrame(head, "crouch"), hareFrame(head, "land"),
    hareFrame(head, "stretch", 8), hareFrame(head, "slip"), hareFrame(head, "crouch", 8, 5), rest, HARE_SLEEP,
  ];
}
const HARE = hareFrames(HARE_HEAD), HARE_WIND = hareFrames(HARE_HEAD_WIND);
const HOP = 0, JUMP = 4, SLIP = 5, SNIFF = 6, REST = 7, ASLEEP = 8;

// The basket, 11 × 8: wicker with a handle and a red ribbon bow; filling
// up (0 empty … 5 heaped); in the wind the ribbon streams back.
const BASKET_BASE = ["...rbbbb...", "..rb....b..", "...b....b..", "..lllllllll", "..lblblblbl", "...lblblbl.", "....lllll..", "..........."];
const FILL = [[[4, 2, "r"], [5, 2, "r"]], [[6, 2, "y"], [7, 2, "y"]], [[4, 1, "u"], [5, 1, "u"]], [[6, 1, "r"], [7, 1, "p"]], [[2, 2, "y"], [9, 2, "u"]]]; // heaped: eggs bulging over the sides
const BASKET = [0, 1, 2, 3, 4, 5].map((n) => dots(BASKET_BASE, FILL.slice(0, n).flat()));
const BASKET_WIND = BASKET.map((f) => dots(f, [[2, 1, "."], [2, 0, "r"], [1, 0, "r"], [0, 1, "r"]]));
const FULL = 5;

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

// Small things: the "toc" of two eggs meeting (7 × 7), a glint (5 × 5),
// a sleepy Z (4 × 4), a surprised mark (2 × 6).
const TOC = ["...y...", ".y.y.y.", "..yny..", "yyn.nyy", "..yny..", ".y.y.y.", "...y..."];
const GLINT = ["..n..", "..n..", "nnynn", "..n..", "..n.."];
const ZED = ["gggg", "..g.", ".g..", "gggg"];
const BANG = ["yy", "yy", "yy", "yy", "..", "yy"];

// The lamb and the hare walking off together, 33 × 16: walk (4), jump, slip.
const FRIENDS = LAMB.map((lamb, f) => stamp(stamp(blank(33, 16), lamb, 0, 3), HARE[f === 4 ? JUMP : f === 5 ? SLIP : f], 17, 0));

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
// A small village church far off, facing right (a plain outline: the bell
// tower at the west end with its pointed roof and a small plain cross, the
// nave, the lower apse). U wall, V roof, K an opening, L a lit window, C
// the cross. Built from its sizes.
function churchRows(w, h, o = {}) {
  const g = grid(w, h), tx = 2, cx = tx + 2;
  px(g, cx, 0, "C"); hl(g, cx - 1, cx + 1, 1, "C"); px(g, cx, 2, "C");
  [0, 0, 1, 1, 2, 2, 3].forEach((hw, i) => hl(g, cx - hw, cx + hw, 3 + i, "V"));
  const bt = 10;
  for (let y = bt; y < h; y++) hl(g, tx, tx + 4, y, "U");
  if (o.bell) for (let y = bt + 1; y < bt + 4; y++) hl(g, tx + 1, tx + 3, y, "K");
  else for (const [x, y] of [[tx + 1, bt + 1], [tx + 1, bt + 2], [tx + 3, bt + 1], [tx + 3, bt + 2]]) px(g, x, y, "K");
  hl(g, tx - 1, tx + 5, bt + 4, "V");
  px(g, cx, h - 4, "K");
  for (let y = h - 3; y < h; y++) hl(g, cx - 1, cx + 1, y, "K");
  const nx0 = tx + 5, nx1 = w - 4, rt = Math.max(bt + 5, h - (o.nave || 6) - 3);
  hl(g, nx0, nx1 - 1, rt, "V"); hl(g, nx0, nx1, rt + 1, "V"); hl(g, nx0, nx1 + 1, rt + 2, "V");
  for (let y = rt + 3; y < h; y++) hl(g, nx0, nx1, y, "U");
  const wins = [];
  for (let x = nx0 + 2; x <= nx1 - 1; x += 4) wins.push(x);
  wins.forEach((x, i) => { const c = i === o.lit ? "L" : "K"; px(g, x, rt + 4, c); px(g, x, rt + 5, c); });
  hl(g, nx1 + 1, w - 2, rt + 3, "V"); hl(g, nx1 + 1, w - 1, rt + 4, "V");
  for (let y = rt + 5; y < h; y++) hl(g, nx1 + 1, w - 2, y, "U");
  return out(g);
}
const CHURCH = churchRows(19, 23, { lit: 1, nave: 5 });
// A village house at night, 14 × 9: its window dark (0) or warm (1).
const HOUSE_DARK = [
  ".....VVVV.....", "...VVVVVVVV...", ".VVVVVVVVVVVV.", "VVVVVVVVVVVVVV", ".HHHHHHHHHHHH.",
  ".HHKKKHHHHKKH.", ".HHKKKHHHHKKH.", ".HHHHHHHHHKKH.", ".HHHHHHHHHKKH.",
];
const HOUSE = [HOUSE_DARK, fr(HOUSE_DARK, { 5: ".HHLLLHHHHKKH.", 6: ".HHLLLHHHHKKH." })];
const NIGHT_PAL = { ...PE_PAL, U: "#4a5068", V: "#2f3445", H: "#6a6f86", K: "#1d2029", L: "#ffcf6e", C: "#7d8396" };

const ART = {
  egg: { frames: EGG, pal: PE_PAL }, handEgg: { frames: HAND_EGG, pal: PE_PAL },
  hare: { frames: HARE, pal: PE_PAL }, hareWind: { frames: HARE_WIND, pal: PE_PAL }, hareSnow: { frames: snowTop(HARE, { maxRow: 10 }), ring: false },
  basket: { frames: BASKET, pal: PE_PAL }, basketWind: { frames: BASKET_WIND, pal: PE_PAL }, leaf: { frames: [LEAF], pal: PE_PAL },
  lamb: { frames: LAMB, pal: PE_PAL }, lambSleep: { frames: [LAMB_SLEEP], pal: PE_PAL }, hen: { frames: HEN, pal: PE_PAL },
  ...Object.fromEntries(Object.keys(KID_COLOURS).flatMap((k) => [[`boy-${k}`, { frames: BOY, pal: kidPal(k) }], [`girl-${k}`, { frames: GIRL, pal: kidPal(k) }]])),
  gran: { frames: GRAN, pal: PE_PAL }, table: { frames: [TABLE], pal: PE_PAL }, pot: { frames: POT, pal: PE_PAL },
  cozonac: { frames: COZONAC, pal: PE_PAL }, bowl: { frames: [BOWL], pal: PE_PAL },
  toc: { frames: [TOC], pal: PE_PAL }, glint: { frames: [GLINT], ring: false, pal: PE_PAL }, zed: { frames: [ZED], pal: PE_PAL }, bang: { frames: [BANG], pal: PE_PAL },
  friends: { frames: FRIENDS, pal: PE_PAL },
  woman: { frames: WOMAN, pal: PE_PAL }, man: { frames: MAN, pal: PE_PAL }, child: { frames: CHILD, pal: kidPal("green") },
  womanSnow: { frames: snowTop(WOMAN, { rel: true }), ring: false }, manSnow: { frames: snowTop(MAN, { rel: true }), ring: false }, childSnow: { frames: snowTop(CHILD, { rel: true }), ring: false },
  candle: { frames: CANDLE, pal: PE_PAL }, church: { frames: [CHURCH], pal: NIGHT_PAL }, house: { frames: HOUSE, pal: NIGHT_PAL },
};
const sprites = lazyArt(ART);
// Where things go on the hare's outlined grid (px): the basket's top-left
// (on his back, like a pannier: the eggs fly over his head into it), the
// umbrella's and the leaf's top-left (the shaft or stem in his front paw),
// his mouth (breath).
const BASKET_AT = [0, 8], HARE_UMBRELLA = [5, -16], LEAF_AT = [11, -8], HARE_MOUTH = [14, 18];
// The pairs of children who knock eggs, one pair per sequence.
const PAIRS = [["boy-blue", "girl-pink"], ["girl-green", "boy-red"], ["girl-pink", "girl-green"], ["boy-red", "boy-blue"]];

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm";
  return {
    wet, snow: f === "snow", fog: f === "fog", wind: !wet && WINDY.has(ctx.condition),
    hot: ctx.band === "hot", freezing: ctx.band === "freezing",
    night: ctx.phase === "night", low: ctx.phase === "dawn" || ctx.phase === "dusk",
  };
}
// The scene for the beat: Good Friday dyeing, Saturday painting, Sunday
// knocking, Monday–Tuesday the hunt, the afterglow's nap and farewell.
// Easter night: Holy Saturday's evening (the night before solar midnight:
// rising false or unknown), when the light is given out at midnight, and
// Sunday's small hours (rising true), the walk home. The small hours of
// Saturday still belong to Good Friday's quiet. A day starts at solar
// midnight, so both halves of the one night are found this way.
const easterNight = (ctx) => ctx.phase === "night" && ((ctx.part === "lead" && (ctx.dayIndex || 0) === 1 && ctx.rising !== true) || (ctx.part === "day" && (ctx.dayIndex || 0) === 0 && ctx.rising === true));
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
  if (easterNight(ctx)) return { scene: "candles", characters: true, eve: ctx.part === "lead", w };
  if (ctx.part === "lead") return i === 0 ? { scene: "dye", characters: false, w } : { scene: "paint", characters: !w.night, hen: !w.night && !w.wet, w };
  if (ctx.part === "day") {
    if (i === 0) return { scene: "knock", characters: !w.night, lamb: !w.night, w };
    return { scene: w.night ? "hunt-night" : "hunt", characters: true, hen: !w.night && !w.wet, w };
  }
  return { scene: i === 0 || w.night ? "nap" : "farewell", characters: true, lamb: !w.night, last: i >= (ctx.partDays || 2) - 1, w };
}
// How the hare hunts by the light (and the fog, and the heat).
function huntMode(ctx) {
  const w = weatherOf(ctx);
  if (w.night) return { sense: "asleep", finds: 0, speed: 0, sniff: 0, glint: false, glow: true, rest: 0, hide: w.wet ? "bottom" : "top" };
  const sense = w.fog ? "bump" : w.low ? "glint" : "sight";
  return {
    sense, finds: sense === "sight" ? 3 : 2, speed: sense === "sight" ? 1 : 0.65, sniff: sense === "bump" ? 0 : sense === "glint" ? 1300 : 500,
    glint: sense === "glint", glow: false, rest: w.hot ? 1500 : 0, hide: w.wet ? "bottom" : "top",
  };
}
// Good Friday: how many of the six eggs are already red at the start of a window.
const DYE_EGGS = 6;
const dyedBase = (phase) => ({ dawn: 0, morning: 1, afternoon: 3, dusk: 4, night: DYE_EGGS })[phase] ?? 1;
// Holy Saturday: how many of the red eggs are painted already.
const paintedBase = (phase) => ({ dawn: 0, morning: 1, afternoon: 2, dusk: 4, night: DYE_EGGS })[phase] ?? 1;
// The cozonac rises through Saturday, one stage per sequence; baked by night.
const cozonacStage = (phase, seq) => Math.min(BAKED, (({ dawn: 0, morning: 0, afternoon: 1, dusk: 2, night: BAKED })[phase] ?? 0) + Math.max(0, seq - 1));
// The basket fills over the two hunting days (dayIndex 1, 2) and as the hare finds eggs.
function basketBase(dayIndex, phase) {
  const p = ({ dawn: 0, morning: 0, afternoon: 1, dusk: 2, night: 2 })[phase] ?? 0;
  return Math.min(FULL - 1, Math.max(0, dayIndex - 1) * 2 + p);
}
const basketFill = (base, found) => Math.min(FULL, base + Math.ceil(found / 2));
// Spots for eggs on cards, deterministic per card: up to n, one per card,
// then a second one on cards wide enough (well apart from the first);
// every other card first, so they spread over the dashboard.
const FRACS = [0.2, 0.78, 0.5, 0.34, 0.66, 0.12, 0.88];
function spotsOn(cards, n, avoid = []) {
  const free = cards.filter((c) => !avoid.includes(c.el)), pool = free.length ? free : cards, out = [];
  const use = [...pool.filter((_, i) => i % 2 === 0), ...pool.filter((_, i) => i % 2)]; // every other card first: spread out
  for (let round = 0; round < 2 && out.length < n; round++) {
    use.forEach((c, i) => {
      if (out.length >= n || (round && c.width < 200)) return;
      const f0 = FRACS[i % FRACS.length];
      out.push({ el: c.el, frac: round ? (Math.abs(f0 - 0.5) < 0.2 ? (f0 < 0.5 ? f0 + 0.4 : f0 - 0.4) : 1 - f0) : f0, i });
    });
  }
  return out;
}
// The eggs the hare looks for this pass: the one nearest his side first,
// then each time the nearest one left (on the same row preferred).
function chooseTargets(eggs, side, n) {
  const left = eggs.slice(), out = [];
  let px = side > 0 ? -1e5 : 1e5, py = null;
  while (out.length < n && left.length) {
    left.sort((a, b) => Math.abs(a.cx - px) + (py == null ? 0 : Math.abs(a.top - py) * 1.5) - (Math.abs(b.cx - px) + (py == null ? 0 : Math.abs(b.top - py) * 1.5)));
    const e = left.shift();
    out.push(e);
    px = e.cx;
    py = e.top;
  }
  return out;
}
// Which egg frame a hidden egg gets (mostly red, some painted), by its index.
const hiddenFrame = (i, dayIndex) => [RED, PAINTED[0], RED, PAINTED[1], RED, PAINTED[2]][(i + dayIndex) % 6];

// ---- helpers
// Room above a card for a standing scene h px tall: no other card just over it.
function roomAbove(c, cards, h) {
  return !cards.some((o) => o !== c && o.top + (o.height || 0) > c.top - h && o.top < c.top - 2 && o.left < c.left + c.width && o.left + o.width > c.left);
}
const pop = (run, el, delay = 0) => el && run.fx(el, [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1.15)", opacity: 1, offset: 0.6 }, { transform: "scale(1)", opacity: 1 }], { duration: 480, delay, easing: "ease-out", fill: "backwards" });
const stateOf = (run) => run.pe || (run.pe = { seq: 0 });

// ---- eggs on the card tops (Friday drying, Saturday painted, shells after)
function eggsFor(run, spots) {
  const st = stateOf(run);
  if (st.eggs && !st.eggs.dead) return st.eggs;
  const sp = sprites().egg;
  return (st.eggs = run.decorate({
    id: "eggs", zone: "top", h: sp.h, inset: 6, sink: 3, data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        s.node = null;
        if (s.frame < 0) continue;
        const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
        box.el.insertAdjacentHTML("beforeend", frameHtml(sp, s.frame, left, 0, { cls: "egg", foot: true }));
        s.node = box.el.lastChild;
        s.cx = box.x + left + sp.w / 2;
        s.top = box.card.top;
      }
    },
    grow: (box) => [...box.el.children].forEach((el, i) => pop(run, el, 250 + (box.i * 2 + i) * 160)),
  }));
}
// An egg changes (appears, blushes, reddens, gets its pattern) with a little pop and a glint.
function eggTo(run, d, s, frame, glint) {
  if (!d || d.dead) return;
  const was = s.frame;
  s.frame = frame;
  if (was < 0 || !s.node || !s.node.isConnected) { DECOR.redraw(d); pop(run, s.node); return; }
  setFrame(s.node, sprites().egg, frame);
  run.fx(s.node, [{ transform: "scale(1,1)" }, { transform: "scale(1.12,.9)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
  if (glint) { const g = frameEl(sprites().glint, 0, parseFloat(s.node.style.left) + 1, -4); s.node.parentNode.appendChild(g); run.fx(g, [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "scale(1)", offset: 0.4 }, { opacity: 0, transform: "scale(.3)" }], { duration: 900, fill: "forwards" }).finished.then(() => g.remove(), () => g.remove()); }
}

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

// Good Friday: the pot of red dye; steam wisps rise (not in the rain: the lid is on).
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
    minW: W + 16, choose: (cards) => cards.slice().sort((a, b) => b.width - a.width)[0],
    spec: {
      id: "painting", at: 0.5, w: W, h: S.gran.h, data: { egg: RED, brush: 0 },
      draw(box) {
        const D = box.data, h = box.h, tx = S.gran.w - 4, kx = tx + S.table.w - 2;
        box.el.innerHTML = frameHtml(S.gran, D.brush, 0, h - S.gran.h, { cls: "gran", foot: true }) + frameHtml(S.table, 0, tx, h - S.table.h, { cls: "table", foot: true })
          + frameHtml(S.egg, D.egg, tx + (S.table.w - S.egg.w) / 2, h - S.table.h - S.egg.h + 4, { cls: "tegg", foot: true }) + frameHtml(S["girl-pink"], HOLD, kx, h - S["girl-pink"].h, { cls: "kid", flip: true, foot: true });
      },
      grow: (box) => [...box.el.children].forEach((el, i) => run.fx(el, [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, delay: i * 150, easing: "ease-out", fill: "backwards" })),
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
    if (k === 5) { d.data.egg = pattern; const te = box.el.querySelector(".tegg"); setFrame(te, S.egg, pattern); run.fx(te, [{ transform: "scale(1)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }], { duration: 400 }); }
    if (!(await run.sleep(320))) return false;
  }
  d.data.brush = 0;
  setFrame(box.el.querySelector(".gran"), S.gran, 0);
  if (!(await run.sleep(900))) return false;
  if (next) eggTo(run, eggs, next, pattern, true);
  d.data.egg = RED;
  DECOR.redraw(d);
  return run.sleep(600);
}

// The cozonac rising (Saturday) or the Easter table: baked cozonac and a bowl of red eggs (Sunday).
function tableFor(run, withBowl, avoid) {
  const S = sprites(), W = S.cozonac.w + (withBowl ? S.bowl.w + 4 : 0);
  return oneOn(run, "table", {
    avoid, choose: (cards) => cards[cards.length > 2 ? 2 : cards.length - 1],
    spec: {
      id: withBowl ? "table" : "cozonac", at: 0.4, w: W, h: S.cozonac.h, data: { stage: withBowl ? BAKED : 0 },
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

// Sunday: two children meet on a card, each with a red egg; they knock.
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
    grow: (box) => box.el.querySelectorAll(".kid").forEach((el, i) => run.fx(el, [{ opacity: 0, transform: "translateY(-50px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 500, delay: i * 350, easing: "cubic-bezier(.5,0,1,1)", fill: "backwards" })),
  });
}
const KNOCK_GAP = 6;
function drawKnock(run, box) {
  const S = sprites(), D = box.data, wet = !!(box.ctx && (box.ctx.family === "rain" || box.ctx.family === "storm"));
  const [A, B] = D.pair.map((k) => S[k]), cx = Math.round(box.w / 2), h = box.h;
  const frames = [0, 1].map((i) => (D.stage !== "done" ? HOLD : i === D.loser ? SAD : CHEER));
  const xs = [cx - KNOCK_GAP - A.w + 6, cx + KNOCK_GAP - 6];
  let html = "";
  [A, B].forEach((sp, i) => {
    html += frameHtml(sp, frames[i], xs[i], h - sp.h, { cls: `kid k${i}`, flip: i === 1, foot: true });
    const [hx, hy] = KID_HAND[frames[i]], e = S.handEgg, ex = i === 0 ? xs[0] + hx : xs[1] + sp.w - hx;
    const cracked = D.stage === "done" && i === D.loser;
    html += frameHtml(e, cracked ? 1 : 0, ex - e.w / 2, h - sp.h + hy - e.h / 2, { cls: `hegg e${i}`, flip: i === 1, foot: true });
    if (wet) html += imgHtml(sharedArt().umbrella, xs[i] + sp.w / 2 - sharedArt().umbrella.w / 2 + (i ? 6 : -6), h - sp.h - 22, { attrs: 'data-look="umbrella"' });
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

// ---- the egg hunt (Monday, Tuesday): eggs tucked behind card edges
function huntFor(run, ctx, mode) {
  const st = stateOf(run), key = mode.hide;
  if (st.hunt && !st.hunt.dead && st.hunt.data.key === key) return st.hunt;
  const old = st.hunt && !st.hunt.dead ? st.hunt : null;
  const S = sprites(), sp = S.egg, under = key === "bottom";
  let eggs;
  if (old) { eggs = old.data.eggs.filter((e) => !e.fresh); DECOR.retire(old); }
  else {
    const cards = upperCards(DECOR.forDecor(run.owner), 80);
    eggs = spotsOn(cards, 8, used(run, "nap")).map((s, i) => ({ ...s, frame: hiddenFrame(i, ctx.dayIndex || 0), found: false }));
  }
  const snow = ctx.family === "snow", show = snow ? 11 : 8;
  return (st.hunt = run.decorate({
    id: "hidden-eggs", zone: under ? "bottom" : "top", h: sp.h, inset: 6, sink: under ? 0 : snow ? 2 : 0,
    data: { key, eggs, under, show, mode, found: old ? old.data.found : 0 },
    pick: (cards, d) => cards.filter((c) => d.data.eggs.some((e) => e.el === c.el && !e.found)),
    draw(box) { drawHidden(run, box); },
    grow: (box) => box.el.querySelectorAll(".hid").forEach((el, i) => run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 300 + (box.i + i) * 200, fill: "backwards" })),
  }));
}
function drawHidden(run, box) {
  const S = sprites(), sp = S.egg, D = box.data, M = D.mode, h = box.h;
  box.el.innerHTML = "";
  D.eggs.forEach((e, i) => {
    if (e.el !== box.card.el || e.found) return;
    const left = Math.round(e.frac * Math.max(0, box.w - sp.w));
    const full = e.fresh, show = full ? sp.h : D.show;
    // Only a sliver peeks out: over the top edge, or under the bottom edge in the rain.
    const top = full ? h - sp.h + 3 : D.under ? 0 : h - show, imgTop = D.under && !full ? show - sp.h : 0;
    const w = document.createElement("div");
    w.className = "hid";
    w.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${sp.w}px;height:${show}px;overflow:hidden`;
    w.innerHTML = imgHtml(sp, 0, imgTop, { style: `transform:translateX(${-e.frame * sp.w}px)` });
    if (M.glow) { // night: the eggs glow softly, like little lamps
      const g = document.createElement("div");
      g.className = "glow";
      g.style.cssText = `width:44px;height:44px;left:${left + sp.w / 2 - 22}px;top:${top + show / 2 - 22}px`;
      box.el.appendChild(g);
    }
    box.el.appendChild(w);
    if (M.glint && !full) { // dawn, dusk: a tiny sparkle shows where one is
      const g = frameEl(S.glint, 0, left + sp.w / 2 - S.glint.w / 2, D.under ? show - 2 : top - S.glint.h + 4);
      box.el.appendChild(g);
      run.fx(g, [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "scale(1)", offset: 0.08 }, { opacity: 0, transform: "scale(.3)", offset: 0.18 }, { opacity: 0 }], { duration: 2600, delay: (i * 610) % 2600, iterations: Infinity });
    }
    e.wrap = w;
    e.cx = box.x + left + sp.w / 2;
    e.cy = box.y + top + show / 2;
    e.top = box.card.top;
    e.c = box.card;
  });
}
// The eggs left to find; when (almost) all are found the children hide them again.
function huntLeft(run, d) {
  if (!d || d.dead) return [];
  let left = d.data.eggs.filter((e) => !e.found);
  if (left.length < 2) {
    d.data.eggs = d.data.eggs.filter((e) => !e.fresh).map((e) => ({ ...e, found: false, wrap: null }));
    DECOR.redraw(d);
    const box = [...d.boxes.values()];
    box.forEach((b, i) => b.el.querySelectorAll(".hid").forEach((el) => pop(run, el, i * 160)));
    left = d.data.eggs;
  }
  return left.filter((e) => e.cx != null && d.boxes.has(e.el));
}

// The hare's hunt: he drops onto a card, hops to an egg, stops, sniffs
// (or, in fog, bumps into it), the egg pops into his basket, and on to the
// next one; then away. A card pass on castPass (one leg per egg): a scroll,
// resize or dialog ends it at once with a hop-out.
async function huntPass(run, ctx, d, side, mode) {
  const S = sprites(), w = weatherOf(ctx), sp = w.wind ? S.hareWind : S.hare, bk = w.wind ? S.basketWind : S.basket;
  const cards = DECOR.forPass(run.owner), eggs = huntLeft(run, d);
  const fill = () => basketFill(stateOf(run).basketBase || 0, d && !d.dead ? d.data.found : 0);
  if (cards.length < 2 || !eggs.length) { // no cards to hunt on: a stroll with the basket
    return cardPass(run, { sprite: sp, name: "hare", side, look: { ...LOOKS.of(ctx), acc: null }, dress: (el) => setFrame(wearFrame(el, bk, BASKET_AT[0], BASKET_AT[1], "basket"), bk, fill()) });
  }
  const targets = chooseTargets(eggs, side, mode.finds), { w: W, h: H } = sp, vw = innerWidth;
  const yOn = (c) => c.top - (c.cap ? 2 : 0);
  const legs = targets.map((t) => ({ c: t.c, x0: t.cx, x1: t.cx, y: yOn(t.c) })); // one stop per egg
  const flying = new Set(), k = mode.speed || 1, HOP_MS = 300 / k, HOP_PX = 24;
  let loops = [], x = 0, y = 0, d0 = side, el = null, strips = [];
  const at = (X, Y) => ({ transform: `translate(${Math.round(X - W / 2)}px,${Math.round(Y - H + 2)}px)` });
  const pose = (f, dir) => {
    loops.forEach((a) => a.cancel());
    loops = [];
    el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    strips.forEach((img) => { if (f < 0) loops.push(run.loop(img, W, HOP_MS * 2, 4)); else img.style.transform = `translateX(${-f * W}px)`; });
  };
  // a halt (scroll, resize, dialog): the hop-out in the jump frame, the eggs in the air gone
  const halt = () => { if (el) pose(JUMP, d0); flying.forEach((g) => g.remove()); };
  try {
    await castPass(run, { side, legs, halt }, async (C) => {
      let basket = null, leaf = null;
      const hare = C.actor(sp, "hare", {
        dress: (e) => {
          basket = wearFrame(e, bk, BASKET_AT[0], BASKET_AT[1], "basket");
          setFrame(basket, bk, fill());
          if (w.wet) run.wear(e, sharedArt().umbrella, HARE_UMBRELLA[0], HARE_UMBRELLA[1], "umbrella");
          else if (w.snow) run.wear(e, S.hareSnow, null, null, "snow");
          leaf = w.hot ? run.wear(e, S.leaf, LEAF_AT[0], LEAF_AT[1], "leaf") : null;
          if (leaf) leaf.style.opacity = "0";
        },
      });
      el = hare.el;
      strips = hare.strips;
      const land = (c) => {
        run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
        if (c.cap) { puff(run, x, y); CAPS.dent(c, x); }
      };
      // Hop along a card to X1: little bounces, a footprint in the snow at each landing.
      const hopTo = (c, X1) => {
        const dist = Math.abs(X1 - x), n = Math.max(1, Math.round(dist / HOP_PX)), dir = Math.sign(X1 - x) || d0, kf = [];
        if (dist < 2) return Promise.resolve(true);
        pose(-1, dir);
        for (let i = 0; i <= n * 4; i++) {
          const t = i / (n * 4), q = (i % 4) / 4;
          kf.push(at(x + (X1 - x) * t, y - 9 * 4 * q * (1 - q)));
        }
        if (c.cap) for (let i = 1; i <= n; i++) run.later(i * HOP_MS, () => { if (!C.halted) CAPS.dent(c, x + ((X1 - x) * i) / n - dir * 4); });
        const p = C.move(el, kf, n * HOP_MS);
        x = X1;
        d0 = dir;
        return p;
      };
      const leap = (c, X1) => {
        const Y1 = yOn(c), dist = Math.hypot(X1 - x, Y1 - y), lift = 30 + Math.abs(X1 - x) * 0.15, x0 = x, y0 = y;
        pose(JUMP, Math.sign(X1 - x) || d0);
        d0 = Math.sign(X1 - x) || d0;
        const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return at(x0 + (X1 - x0) * t, y0 + (Y1 - y0) * t - lift * 4 * t * (1 - t)); });
        x = X1;
        y = Y1;
        return C.move(el, kf, Math.min(1400, 420 + dist * 0.7) / Math.sqrt(k));
      };
      // The egg pops out and flies into the basket.
      const find = (e) => {
        e.found = true;
        if (e.wrap) e.wrap.style.opacity = "0";
        const g = run.actor(S.egg, "egg");
        g.dataset.sfTied = "";
        g.querySelector("img").style.transform = `translateX(${-e.frame * S.egg.w}px)`;
        flying.add(g);
        const bx = x + d0 * (BASKET_AT[0] + bk.w / 2 - W / 2), by = y - H + 2 + BASKET_AT[1] + 4;
        const kf = Array.from({ length: 9 }, (_, i) => {
          const t = i / 8, X = e.cx + (bx - e.cx) * t, Y = e.cy + (by - e.cy) * t - 34 * 4 * t * (1 - t);
          return { transform: `translate(${Math.round(X - S.egg.w / 2)}px,${Math.round(Y - S.egg.h / 2)}px) scale(${1 - 0.45 * t})`, opacity: t > 0.85 ? 0 : 1 };
        });
        run.fx(g, kf, { duration: 650, easing: "ease-out", fill: "forwards" }).finished.then(() => { flying.delete(g); g.remove(); }, () => { flying.delete(g); g.remove(); });
        puff(run, e.cx, e.cy, { n: 5, spread: 16, colour: w.snow ? "#ffffff" : "#f2c443" });
        run.later(600, () => { if (d && !d.dead) { d.data.found++; setFrame(basket, bk, fill()); run.fx(basket, [{ transform: "scale(1)" }, { transform: "scale(1.2,.85)" }, { transform: "scale(1)" }], { duration: 300 }); } });
      };
      if (w.freezing) follow(run, el, breather(run, HARE_MOUTH));
      const t0 = targets[0], c0 = t0.c;
      x = Math.min(c0.r - W / 2, Math.max(c0.l + W / 2, t0.cx - side * 70));
      y = yOn(c0);
      d0 = Math.sign(t0.cx - x) || side;
      pose(JUMP, d0);
      let ok = await C.move(el, [at(x, -8), at(x, y)], Math.min(1000, 450 + y * 0.6), "cubic-bezier(.5,0,1,1)");
      if (ok) land(c0);
      let cur = c0;
      for (const t of targets) {
        if (!ok) break;
        const dir = Math.sign(t.cx - x) || d0;
        const reach = mode.sense === "bump" ? W / 2 - 4 : W / 2 + 4;
        const stand = Math.min(t.c.r - 4, Math.max(t.c.l + 4, t.cx - dir * reach));
        if (t.c !== cur) {
          ok = await leap(t.c, stand);
          if (ok) land(t.c);
          cur = t.c;
        } else ok = await hopTo(cur, stand);
        if (!ok) break;
        d0 = Math.sign(t.cx - x) || d0;
        if (mode.sense === "bump") {
          // He bumps into it, a start, a step back: oh, an egg.
          pose(HOP, d0);
          run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(.82,1.12)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 320 });
          ok = await C.move(el, [at(x, y), at(x - d0 * 6, y - 5), at(x - d0 * 8, y)], 300);
          x -= d0 * 8;
          if (ok) rise(run, el, S.bang, W / 2 + d0 * 6, 0, { dx: 0, up: 14, ms: 700 });
          if (ok) ok = await C.wait(700);
        } else {
          pose(SNIFF, d0);
          ok = await C.wait(mode.sniff / 2);
          if (ok) { run.fx(el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(1px)" }, { transform: "translateY(0)" }], { duration: 220, iterations: 3 }); ok = await C.wait(mode.sniff / 2); }
        }
        if (!ok) break;
        pose(HOP, d0);
        find(t);
        ok = await C.wait(650);
        if (ok && mode.rest) { // the heat: a rest under the burdock leaf
          pose(REST, d0);
          if (leaf) run.fx(leaf, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: "forwards" });
          ok = await C.wait(mode.rest);
          if (leaf) run.fx(leaf, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
        }
      }
      if (ok) {
        pose(JUMP, d0);
        const x0 = x, x1 = d0 > 0 ? vw + W : -W;
        await C.move(el, Array.from({ length: 9 }, (_, i) => { const t = i / 8; return at(x0 + (x1 - x0) * t, y + 100 * t - 90 * 4 * t * (1 - t)); }), Math.min(1400, 500 + Math.abs(x1 - x0) * 0.7));
      }
    });
  } finally {
    loops.forEach((a) => a.cancel());
    flying.forEach((g) => g.remove());
  }
  return d0;
}

// The hen wanders the cards; on the hunting days she lays one more egg on a card.
async function henPass(run, ctx, side, hunt) {
  const S = sprites(), look = { ...LOOKS.of(ctx), acc: null, glow: false };
  const p = cardPass(run, { sprite: S.hen, name: "hen", side, look, speed: 45, cycle: 420 });
  const el = actorNamed(run, "hen");
  if (el) {
    const t0 = performance.now(), cold = ctx.band === "freezing" ? breather(run, [10, 8]) : null;
    let laid = !hunt;
    follow(run, el, (pos) => {
      if (cold) cold(pos);
      if (laid || performance.now() - t0 < 3000 || !hunt || hunt.dead || DECOR.state !== "shown") return;
      const c = DECOR.cards.find((k) => Math.abs(k.top - (k.cap ? 2 : 0) - pos.y) < 2 && pos.x > k.l + 24 && pos.x < k.r - 24);
      const z = c && zoneBox(hunt, c);
      if (!z) return;
      laid = true;
      const sp = S.egg, frac = Math.min(1, Math.max(0, (pos.x - pos.d * 16 - z.x - sp.w / 2) / Math.max(1, z.w - sp.w)));
      hunt.data.eggs.push({ el: c.el, frac, frame: WHITE, found: false, fresh: true });
      DECOR.redraw(hunt);
      const fresh = hunt.data.eggs[hunt.data.eggs.length - 1];
      pop(run, fresh.wrap);
      puff(run, pos.x - pos.d * 16, pos.y - 6, { n: 4, spread: 12, colour: "#f3e6d2" });
    });
  }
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

// The nap: the hare asleep on a card beside his basket (the lamb too, at night after).
function napFor(run, fill, lamb, avoid = []) {
  const S = sprites(), W = S.hare.w + S.basket.w + (lamb ? S.lambSleep.w : 0);
  return oneOn(run, "nap", {
    avoid, minW: W + 20, choose: (cards) => cards[cards.length > 1 ? 1 : 0],
    spec: {
      id: "nap", at: 0.35, w: W, h: S.hare.h, data: { hare: "sleep", fill, lamb },
      draw(box) {
        const D = box.data, h = box.h;
        let html = "";
        if (D.hare) html += frameHtml(S.hare, D.hare === "sleep" ? ASLEEP : REST, 0, 0, { cls: "hare", foot: true });
        html += frameHtml(S.basket, D.fill, S.hare.w - 6, h - S.basket.h, { cls: "basket", foot: true });
        if (D.lamb) html += frameHtml(S.lambSleep, 0, S.hare.w + S.basket.w - 6, h - S.lambSleep.h, { cls: "lamb", foot: true });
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
    choose: (cards) => cards.slice().sort((a, b) => a.top - b.top || b.left - a.left)[0],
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
  el.fl.insertAdjacentHTML("afterbegin", glowHtml(26, gx, gy));
  const glow = el.fl.firstElementChild;
  glow.style.animation = "none";
  glow.dataset.look = "candle-light";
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
    // Easter night: the church far off with one window lit, the houses dark
    // on the cards; the light is carried home across the cards and the
    // windows warm up one by one. Saturday: the cozonac baked; Sunday's
    // small hours: the Easter table laid for the morning.
    const church = churchFor(run);
    const table = tableFor(run, !p.eve, used(run, "church"));
    if (p.eve) riseTo(run, table, BAKED);
    const houses = housesFor(run, p.eve ? 0 : 1, used(run, "church", "table"));
    if (!(await run.sleep(1200))) return;
    const lit = houses && !houses.dead ? houses.data.spots.filter((s) => s.lit).length : 0;
    if (await run.settle(1500)) await candlePass(run, ctx, side, houses, church);
    if (houses && !houses.dead && houses.data.spots.filter((s) => s.lit).length === lit) warmNext(run, houses);
    if (!church && !(await run.sleep(2000))) return;
  } else if (p.scene === "dye") {
    // Good Friday: quiet. The pot of red dye; one by one the eggs come out
    // white, blush and turn red, and dry on the cards. Nothing else.
    const pot = potFor(run, w);
    const cards = upperCards(DECOR.forDecor(run.owner));
    const base = dyedBase(ctx.phase);
    const eggs = eggsFor(run, spotsOn(cards, DYE_EGGS, used(run, "pot")).map((s, i) => ({ ...s, frame: i < base ? RED : -1 })));
    if (!w.night) steam(run, pot);
    if (!(await run.sleep(2500))) return;
    const todo = eggs && !eggs.dead ? eggs.data.spots.filter((s) => s.frame < RED) : [];
    for (const s of todo.slice(0, w.night ? 0 : 2)) {
      if (!w.night) steam(run, pot, 2);
      if (!(await run.sleep(800))) return;
      eggTo(run, eggs, s, WHITE);
      if (!(await run.sleep(1800))) return;
      eggTo(run, eggs, s, BLUSH);
      if (!(await run.sleep(1800))) return;
      eggTo(run, eggs, s, RED, true);
      if (!(await run.sleep(2200))) return;
    }
    if (!todo.length || w.night) { steam(run, pot, 2); if (!(await run.sleep(6000))) return; }
  } else if (p.scene === "paint") {
    // Holy Saturday: the red eggs on the cards; the grandmother paints the
    // patterns and the child watches; the cozonac rises; the hen wanders.
    const cards = upperCards(DECOR.forDecor(run.owner));
    const painting = p.characters ? paintingFor(run) : null;
    const coz = tableFor(run, false, used(run, "painting"));
    riseTo(run, coz, cozonacStage(ctx.phase, st.seq));
    const base = paintedBase(ctx.phase);
    const eggs = eggsFor(run, spotsOn(cards, DYE_EGGS, used(run, "painting", "table")).map((s, i) => ({ ...s, frame: i < base ? PAINTED[i % 3] : RED })));
    if (!(await run.sleep(1200))) return;
    if (painting && !(await paintOne(run, painting, eggs))) return;
    if (p.hen) { if (await run.settle(1500)) await henPass(run, ctx, side, null); }
    else if (!(await run.sleep(painting ? 1500 : 7000))) return;
    if (painting && st.seq % 2 === 0 && !(await paintOne(run, painting, eggs))) return;
  } else if (p.scene === "knock") {
    // Easter Sunday: the table with cozonac and red eggs; pairs of children
    // in new clothes knock eggs on the cards, one cracks, the winner hops;
    // the lamb skips by. At night: the table, and the lamb asleep.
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
      const pair = PAIRS[(st.seq - 1) % PAIRS.length], d = knockFor(run, pair, (st.seq * 7) % 3 === 1 ? 0 : 1, used(run, "table"));
      if (d && !(await knock(run, d, ctx))) return;
      if (!d && !(await run.sleep(2000))) return;
      if (table && await run.settle(1500)) await lambPass(run, ctx, side);
    }
  } else if (p.scene === "hunt" || p.scene === "hunt-night") {
    // Easter Monday and Tuesday: the egg hunt. Eggs tucked behind the card
    // edges; the hare hunts by sight in the day, by the glint at dawn and
    // dusk, by bumping into them in fog; at night he sleeps by his basket
    // and the eggs glow. The hen lays one more now and then.
    const mode = huntMode(ctx);
    st.basketBase = basketBase(ctx.dayIndex || 1, ctx.phase);
    if (p.scene === "hunt-night") {
      const nap = napFor(run, st.basketBase, false);
      huntFor(run, ctx, mode);
      if (!(await snooze(run, nap, 11000))) return;
    } else {
      const hunt = huntFor(run, ctx, mode);
      if (!(await run.sleep(1500))) return;
      if (await run.settle(1500)) await huntPass(run, ctx, hunt, side, mode);
      if (p.hen && st.seq % 2 === 0 && (await run.settle(1500))) await henPass(run, ctx, -side, hunt);
    }
  } else {
    // Afterwards: the basket full on a card, cracked shells here and there,
    // the hare asleep beside it; the lamb skips by. On the last day the hare
    // wakes and the two walk off together.
    const nap = napFor(run, FULL, !p.lamb);
    const cards = upperCards(DECOR.forDecor(run.owner));
    eggsFor(run, spotsOn(cards, 3, used(run, "nap")).map((s, i) => ({ ...s, frame: i % 2 ? SHELLS : CRACKED })));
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
  id: "paste",
  name: "Paște",
  cultures: ["romania"],
  date: DATE.orthodoxEaster(0, 3), // Easter Sunday, Monday, Tuesday
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 2 } }, // Good Friday, Holy Saturday; Wednesday, Thursday
  snowCaps: true, // a late snow in April shows the eggs in the caps
  play: paste,
  art: ART,
  selftest: {
    part: "day",
    // Snowy like the other seasons: a late snow, caps with the eggs in them.
    // (With a non-snowy weather here the self-test's element count runs
    // while the page's own snow caps are still fading out, and fails.)
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the lamb", select: '[data-sf-actor="lamb"]' },
    decor: { name: "the Easter table", id: "table", min: 1 },
  },
  internals: {
    ART, PE_PAL, KID_COLOURS, EGG, HAND_EGG, HARE, HARE_WIND, BASKET, BASKET_WIND, LEAF, LAMB, LAMB_SLEEP, HEN, BOY, GIRL, GRAN, TABLE, POT, COZONAC, BOWL, FRIENDS, PAIRS,
    WHITE, BLUSH, RED, PAINTED, CRACKED, SHELLS, HOP, JUMP, SLIP, SNIFF, REST, ASLEEP, HOLD, CHEER, SAD, FULL, BAKED, DYE_EGGS, KID_HAND,
    WOMAN, MAN, CHILD, CANDLE, CHURCH, HOUSE, STAND, HANDS, LIT, OUT, CUPPED, JAR, candleAt,
    weatherOf, plan, easterNight, candlePlan, huntMode, dyedBase, paintedBase, cozonacStage, basketBase, basketFill, spotsOn, chooseTargets, hiddenFrame, sprites,
  },
});
} // end of the show's own code
}
