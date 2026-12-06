// Skyfolk 0.2.6, show file "dierendag-nl": built from src/seasons/dierendag-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "dierendag-nl";
export const helpers = ["route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, NAMES, PAL, blank, bob, breath, cardLeg, cardSpots, cast, castPass, defineSeason, dots, edgeLeg, evening, fr, lazyArt, legDir, onLeg, out, puff, px, rise, routeVia, shadesOn, snowTop, spotFrame, stamp, sweat, upperCards, wearFrame } = K;
{ // the show's own code
// dierendag-nl: Dierendag, 4 Oct (one day: a household spoils its pets: the owner gives the dog a bone and sets down a plate of fish for the cat, a child gives the rabbit a carrot; a new rope toy in the morning, the longer walk on the lead in the afternoon, home and dinner at dusk, a bedtime round at night and the pets asleep with their treats in the small hours; rain cuts the walk short and the wet dog shakes itself dry beside the cat)
//
// World Animal Day, kept in the Netherlands since 1930: a day of treats for
// the pets. The pets are the characters: a golden family dog with a red
// collar, a blue-grey cat, a small black-and-white rabbit, and their household
// (an adult owner and a child). No saint, no church, no shop, no campaign.
//
// Homes: the dog's basket and the rabbit's hutch are cardSpots decorations
// on two cards (kept on the run for the window); the cat's plate is an actor
// set down on a third card. Every sequence is one castPass: a round of the
// household in which each animal gets its treat, then the phase's own beat
// (the toy, the walk, the homecoming, the wake-up, bedtime, the small hours).

// ---- art
const DD_PAL = {
  ...PAL, t: "#d39a4e", j: "#9a6530", c: "#8e99a6", x: "#5e6976", f: "#8fcf4a", p: "#f3a3b8", h: "#f08a24", m: "#9b7a4c", q: "#c7d3dc", z: "#c8b6ff",
}; // t/j dog coat and shade, c/x cat coat and shade, f cat eye, p pink, h carrot, m wicker, q fish silver, z the sleep sign
// Rows with single pixels set: [[x, y, ch], …] (dots on a copy).
const put = (rows, list) => dots(rows.map((r) => r), list);
// Legs on rows 9–11 of an 18 × 12 or 16 × 12 animal: each leg [x9, x10, x11]
// (null: none on that row), far legs first in the shade colour, the last row a paw.
function legs(rows, list, coat, shade, paw) {
  const g = rows.map((r) => [...r]);
  list.forEach((xs, i) => xs.forEach((x, k) => { if (x != null && g[9 + k] && x >= 0 && x < g[0].length) g[9 + k][x] = k === 2 ? paw : i < 2 ? shade : coat; }));
  return g.map((r) => r.join(""));
}
const EMPTY = (w, h) => blank(w, h);

// The dog, 18 × 12, facing right.
const DOG_TOP = [
  "..............ttt.", "t............jtktt", ".t...........jjttk", ".tt..........jjttt", "..ttttttttttjjjtt.", "..tttttttttttjrr..",
  "..ttttttttttnnny..", "..ttttttttttnnn...", "..tjjjjjjjjttnn...",
];
const DOG_BODY = [...DOG_TOP, ...EMPTY(18, 3)];
const dogLegs = (list) => legs(DOG_BODY, list, "t", "j", "j");
const DOG_STAND = [[5, 5, 5], [12, 12, 12], [3, 3, 3], [10, 10, 10]];
const DOG_TROT = [
  [[5, 5, 6], [11, 11, 10], [3, 2, 1], [12, 13, 14]],
  [[4, 4, 4], [11, 11, 11], [4, 4, 4], [12, 12, 12]],
  [[4, 3, 2], [12, 13, 14], [4, 5, 6], [11, 11, 10]],
  [[5, 5, 5], [12, 12, 12], [4, 4, 4], [11, 11, 11]],
];
const DOG_SIT = [
  "..............ttt.", ".............jtktt", ".............jjttk", ".............jjttt", "............jjjtt.", "...........ttjrr..",
  "..........tttnny..", "........ttttttnn..", ".......tttttttnn..", "......ttttttj.tt..", "......tttttj..tt..", ".....jjjjjj...jj..",
];
// Lying with its head up: the ear hangs dark brown against the head, the red collar behind it, white chest and forepaws.
const DOG_LIE = [
  ...EMPTY(18, 5), "............tttt..", "...........aattkt.", "...........aattttk", "....tttttttraattt.", "...ttttttttrttnnn.", ".ttttttttttttnnnn.", "tjjjjjjjjjjjjnnnnn",
];
const DOG = [
  ...DOG_TROT.map(dogLegs), // 0–3 trot
  dogLegs([[3, 2, null], [12, 13, null], [2, 1, null], [13, 14, null]]), // 4 jump: legs stretched fore and aft
  dogLegs([[4, 3, 2], [12, 13, 14], [3, 2, 1], [11, 12, 13]]), // 5 slip: legs splayed
  put(DOG_SIT, [[3, 6, "t"], [4, 7, "t"], [5, 8, "t"], [6, 8, "t"]]), // 6 sit, tail up
  put(DOG_SIT, [[5, 10, "t"], [2, 11, "t"], [3, 11, "t"], [4, 11, "t"]]), // 7 sit, tail down
  fr(DOG_SIT, { 4: "............jjjttt", 5: "...........ttjrrtt", 6: "..........tttnnyj.", 7: "........ttttttnn..", 8: ".......tttttttnn..", 9: "......ttttttj.....", 10: "......tttttj......", 11: "..ttjjjjjjjj......" }), // 8 beg
  DOG_LIE, // 9 lie, chin on paws
  fr(DOG_LIE, { 5: "..................", 6: "..................", 7: "............ttt...", 8: "....tttttttraatkt.", 9: "...ttttttttraatttt", 10: ".tttttttttttrtt.tk" }), // 10 gnaw: head down, mouth open
  put(fr(dogLegs(DOG_STAND), { 0: "............jj.tt.", 1: "t...........jjtktt", 2: ".t............jttk", 3: ".tt...........jttt" }), [[0, 5, "n"], [0, 8, "n"], [17, 6, "n"], [17, 8, "n"]]), // 11 shake A: ear flung up-left
  put(fr(dogLegs(DOG_STAND), { 0: "..............ttjj", 1: "t............ttktj", 2: ".t............tttk" }), [[1, 4, "n"], [0, 7, "n"], [16, 7, "n"], [17, 9, "n"]]), // 12 shake B: ear up-right
  put(fr(DOG_SIT, { 3: ".............jjtkt" }), [[3, 6, "t"], [4, 7, "t"], [5, 8, "t"], [6, 8, "t"], [16, 4, "p"], [16, 5, "p"]]), // 13 pant: mouth open, tongue out
  [...EMPTY(18, 6), "......tttttt......", "....tttttttttaa...", "...tttttttttraatt.", "...ttttttttraatttt", "...tnnttttrtkkttk.", "....nnjjjjjjjjjj.."], // 14 sleep, curled: ear, collar, eye shut, tail tip round the front
  null, // 15 sniff, below
  null, // 16 dig, below
];
// 15 sniff: standing, head lowered to the ground, nose at row 10.
DOG[15] = legs(["t.................", ".t................", ".tt...............", "..................", "..tttttttttttt....", "..ttttttttttttt...", "..tttttttttttjttt.", "..tttttttttttjjtkt",
  "..tjjjjjjjjjtjjttt", "...............ttt", "................tk", ".................."], DOG_STAND, "t", "j", "j");
// 16 dig: front low, rear high, one forepaw up.
DOG[16] = ["t.................", ".t................", "..ttt.............", "..ttttttt.........", "...ttttttttt......", "...tttttttttttjttt", "...jjjjtttttnjjtkt",
  "...t.t..ttnnnjjttk", "...t.t...tnn......", "...j.j....tt.t....", "...........t.t....", "...........j.jj..."];

// The cat, 16 × 12, facing right, side-on.
const CAT_TOP = [
  "..xx.......c..c.", "....c......xccxc", "...c.......ccccc", "...c.......cfkcc", "...cxxxxxxxxnnnp", "...ccccccccc.nn.",
  "...ccccccccccnn.", "...cccccccccnnn.", "....xcccccccccn.",
];
const CAT_BODY = [...CAT_TOP, ...EMPTY(16, 3)];
const catLegs = (list, top = CAT_BODY) => legs(top, list, "c", "x", "n");
const CAT_SIT = [
  "...........c..c.", "...........xccxc", "...........ccccc", "...........cfkcc", "..........ccnnnp", ".........cccnnn.",
  "........ccccnnn.", ".......cccccnnn.", "......ccccccnn..", "......cccccc.c..", "......cccccc.c..", "...xcccnnnnn.n..",
];
const CAT_CURL = [...EMPTY(16, 6), "......cccccc....", "....cccxxxxccc..", "...ccccccccccxc.", "...ccccccxcxcc..", "...xxcccccccccc.", "....nnxxxxxxnn.."];
const CAT = [
  catLegs([[5, 5, 6], [12, 12, 13], [4, 3, 2], [11, 11, 11]]), catLegs([[5, 5, 5], [12, 12, 12], [4, 4, 4], [11, 11, 11]]),
  catLegs([[4, 3, 2], [11, 11, 11], [5, 5, 6], [12, 12, 13]]), catLegs([[4, 4, 4], [11, 11, 11], [5, 5, 5], [12, 12, 12]]), // 0–3 walk
  catLegs([[3, 2, null], [13, 14, null], [2, 1, null], [12, 13, null]]), // 4 jump
  catLegs([[4, 3, 2], [11, 12, 13], [3, 2, 1], [12, 13, 14]]), // 5 slip
  CAT_SIT, // 6 sit, tail round the paws
  catLegs([[5, 5, 5], [12, 12, 12], [4, 4, 4], [11, 11, 11]], ["..xx............", "....c...........", "...c............", "...c............", "...cxxxxxxxx....", "...cccccccccc.c.",
    "...cccccccccxccxc", "...ccccccccccccc", "....xcccccccfkcc"].map((r) => r.slice(0, 16)).concat(EMPTY(16, 3))).map((r, i) => (i === 9 ? r.slice(0, 13) + "nnp" : r)), // 7 eat A: head down
  null, // 8 eat B, below
  fr(CAT_SIT, { 3: "...........cfkcc", 4: "..........ccnnnn", 5: ".........cccnnnn", 6: "........ccccnnn." }), // 9 lick: paw at the mouth
  catLegs([[4, 4, 4], [12, 12, 12], [3, 3, 3], [11, 11, 11]], ["...x............", "...c............", "...c............", "...c............", "...cxxx.........", "...ccccxxx......",
    "...cccccccxx.c..c", "....ccccccccxccxc", "......cccccccfkcc"].map((r) => r.slice(0, 16)).concat(EMPTY(16, 3))), // 10 stretch: front low, tail up
  CAT_CURL, // 11 curl, asleep
  [...EMPTY(16, 6), "....c.c..c.c....", "....c.c..c.c....", "...ccccccccc.c.c", "..xccnnnnnnccccc", ".x.cccccccccxkcc", "x...xxxxxxxxx.np"], // 12 bask: on its side, belly up
  null, // 13 huff, below
];
CAT[8] = CAT[7].map((r, i) => (i === 9 ? r.slice(0, 13) + "..." : i === 10 ? r.slice(0, 13) + "nnp" : r));
CAT[13] = catLegs([[5, 5, 5], [12, 12, 12], [4, 4, 4], [11, 11, 11]], ["..xxx.......xx..", "...cc.......cxxc", "...cc......ccccc", "...cc...xx.cfkcc", "...cxxxxccxxnnnp", "...ccccccccc.nn.",
  "...ccccccccccnn.", "...cccccccccnnn.", "....xcccccccccn."].concat(EMPTY(16, 3)));

// The rabbit, 12 × 10, facing right: white front, black rear.
const RAB_SIT = [
  "........k.k.", "........k.k.", ".......nkknn", "...kkkknknnn", "nkkkkkknnnnn", ".kkkkkknnnnp", ".kkkkknnnnn.", ".kkkknnnnn..", "..kkknnnnn..", "..nnnn.nnn..",
];
const RAB_LOW = [
  "............", ".......k.k..", ".......k.k..", "......nkknn.", "..kkkknknnnn", "nkkkkkknnnnp", ".kkkkkknnnn.", ".kkkkknnnnn.", "..kkkknnnn..", "..nnn..nnn..",
];
const RAB = [
  RAB_LOW, // 0 crouch
  fr(RAB_LOW, { 8: ".kkkkknnnn..", 9: "nnn....nnn.." }), // 1 push: hind legs out
  ["......k.k...", "......k.k...", ".....nkknn..", "..kkkknknnnn", "nkkkkkknnnnp", ".kkkkkknnnn.", "nnkkkknnnn..", "........nnn.", "............", "............"], // 2 stretch
  fr(RAB_LOW, { 8: "...kkknnnn..", 9: "........nnn." }), // 3 land
  ["......k.k...", "......k.k...", ".....nkknn..", "..kkkknknnnn", "nkkkkkknnnnp", ".kkkkkknnnn.", "nnkkkknnnnn.", "........nn..", "............", "............"], // 4 jump
  fr(RAB_LOW, { 8: ".kkkk.nnnn..", 9: "nn.......nnn" }), // 5 slip
  RAB_SIT, // 6 sit
  ["............", "............", "......k.k...", "......k.k...", "..kkkknkkn..", "nkkkkkknknn.", ".kkkkkknnnnn", ".kkkkknnnnnp", "..kkkknnnnn.", "..nnn..nnn.."], // 7 nibble A
  ["............", "............", ".....k...k..", "......k.k...", "..kkkknkkn..", "nkkkkkknknn.", ".kkkkkknnnnn", ".kkkkknnnnn.", "..kkkknnnnnp", "..nnn..nnn.."], // 8 nibble B
  [...EMPTY(12, 4), "..kkkkkk....", "nkkkkkkkkkn.", ".kkkkkknknnn", ".kkkkkknnnnp", ".kkkkknnnnn.", "..nnn..nnn.."], // 9 asleep: ears back, eye shut
  ["........k.k.", "........k.k.", "........k.k.", ".......nkknn", "...kkkknknnn", "nkkkkkknnnnp", ".kkkkkknnnn.", ".kkkknnnnn..", "..kkknnnnn..", "..nnnn.nnn.."], // 10 alert, ears up
];

// People, facing right. The owner 12 × 20: light-brown hair, green jumper, jeans.
const OWN_TOP = [
  "....llll....", "...llllll...", "...llsssss..", "...lssskss..", "...lssssss..", "....sssss...", ".....ss.....",
  "...ennnnne..", "..eeeeeeeee.", "..eeeeeeeee.", "..eeeeeeeee.", "..seeeeeees.", "...uuuuuuu..", "...uuuuuuu..",
];
const OWN_LEGS = {
  stride: ["....uu.uu...", "...uu...uu..", "...uu...uu..", "..uu.....uu.", "..uu.....uu.", ".kkk.....kkk"],
  pass: ["....uuuu....", "....uuuu....", "....uu.u....", "....uu.u....", "....uu.u....", "....kkkkkk.."],
  stand: ["....uu.uu...", "....uu.uu...", "....uu.uu...", "....uu.uu...", "....uu.uu...", "....kkk.kkk."],
  tuck: ["...uu..uu...", "...uu..uu...", "...uu..uu...", "...kk..kk...", "............", "............"],
  splay: ["...uu..uu...", "..uu....uu..", ".uu......uu.", ".uu......uu.", "uu........uu", "kk........kk"],
};
const own = (top, lg) => [...top, ...OWN_LEGS[lg]];
const OWNER = [
  own(OWN_TOP, "stride"), own(OWN_TOP, "pass"), own(OWN_TOP, "stride"), own(OWN_TOP, "pass"), // 0–3 walk
  own(fr(OWN_TOP, { 5: ".s..sssss.s.", 6: ".s...ss...s.", 7: ".e.ennnnnee." }), "tuck"), // 4 jump: arms up
  own(fr(OWN_TOP, { 9: "sseeeeeeeeess".slice(0, 12), 11: "...eeeeeee.." }), "splay"), // 5 slip: arms out
  own(OWN_TOP, "stand"), // 6 stand
  [...EMPTY(12, 2), "....llll....", "...llllll...", "...llsssss..", "...lssskss..", "...lssssss..", "....sssss...", "...ennnnne..", "..eeeeeeeee.",
    "..eeeeeeeee.", "..eeeeeeeess", "..eeeeeeeess", "...uuuuuuu..", "...uuuuuuu..", "...uu..uuu..", "..uu....uu..", "..uu....uu..", "..uu....uu..", ".kkk...kkk.."], // 7 bend: setting the plate down
  own(fr(OWN_TOP, { 9: "..eeeeeeeess", 11: "..seeeeeee.." }), "stand"), // 8 hand out
  own(fr(OWN_TOP, { 1: "..sllllll...", 2: "..slsssss...".slice(0, 12), 3: "..elssskss..", 4: "..elssssss..", 11: "...eeeeeees." }), "stand"), // 9 throw: arm up behind the head
  own(fr(OWN_TOP, { 0: "...llll.....", 1: "..llllll....", 2: "..llsssss...", 3: "..lssskss...", 4: "..lssssss...", 11: "..eeeeeeeess" }), "stand"), // 10 tug: leaning back, arm forward
  own(fr(OWN_TOP, { 6: ".s...ss...s.", 7: ".s.ennnnnes.", 8: ".eeeeeeeeeee", 11: "...eeeeeee.." }), "stand"), // 11 shrug: hands up
];

// The child 10 × 15: brown bob, red jumper.
const KID_TOP = ["...bbbb...", "..bbbbbb..", "..bbssss..", "..bbsskss.", "..bbsssss.", "....ss....", "...rrrrr..", "..rrrrrrr.", "..rrrrrrr.", "..srrrrrs.", "...kkkkk.."];
const KID_LEGS = {
  stride: ["...kk.kk..", "..kk...kk.", "..kk...kk.", ".aa.....aa"], pass: ["....kkk...", "....kkk...", "....k.k...", "....aaaa.."],
  stand: ["...kk.kk..", "...kk.kk..", "...kk.kk..", "...aa.aaa."], tuck: ["...kk.kk..", "...aa.aa..", "..........", ".........."],
  splay: ["..kk..kk..", ".kk....kk.", "kk......kk", "aa......aa"],
};
const kid = (top, lg) => [...top, ...KID_LEGS[lg]];
const CHILD = [
  kid(KID_TOP, "stride"), kid(KID_TOP, "pass"), kid(KID_TOP, "stride"), kid(KID_TOP, "pass"), // 0–3 walk
  kid(fr(KID_TOP, { 5: ".s..ss..s.", 6: ".s.rrrrrs.", 9: "..rrrrrrr." }), "tuck"), // 4 jump: arms up
  kid(fr(KID_TOP, { 8: "srrrrrrrrs", 9: "..rrrrrrr." }), "splay"), // 5 slip
  kid(KID_TOP, "stand"), // 6 stand
  [...EMPTY(10, 3), ...fr(KID_TOP, { 9: "..rrrrrrss", 10: "...kkkkk.." }).slice(0, 10), "..kkkkkkk.", "..aakkkk..".slice(0, 10)], // 7 crouch: kneeling, hands forward
  kid(fr(KID_TOP, { 4: "s.bbsssss.", 5: "s...ss..s.", 6: "s..rrrrrs.", 7: ".rrrrrrrr.", 9: "..rrrrrrr." }), "stand"), // 8 cheer: arms up
  kid(fr(KID_TOP, { 4: "..bbsssss.", 5: "....ss.ss.", 6: "...rrrrrs.", 9: "..srrrrr.." }), "stand"), // 9 hush: a finger to the mouth
];

// Props.
const BONE = [".n.....n.", "nnnnnnnnn", "nwwwwwwwn", ".w.....w."];
const PLATE_B = ["............", "............", "............", "gnnnnnnnnnng", "..kkkkkkkk.."];
const PLATE = [
  PLATE_B, // 0 empty
  fr(PLATE_B, { 1: "..uqqqkq....", 2: ".....qkqqqu." }), // 1 two fish, head to tail
  fr(PLATE_B, { 2: ".....qkqqqu." }), // 2 one fish
  fr(PLATE_B, { 1: "....n.n.n...", 2: "..qqnnnnnnu." }), // 3 a fish skeleton
  fr(PLATE_B, { 3: "gnnvnnnnnnng" }), // 4 licked clean, one shine
];
const CARROT = [
  ["e.e.......", ".eehhhhhh.", "eehhhjhhhh", "...hhhhh.."], ["e.e.......", ".eehhhhh..", "eehhhjhh..", "...hhhh..."],
  ["e.e.......", ".eehhh....", "eehhhj....", "...hh....."], ["e.e.......", ".eeh......", "eehh......", ".........."],
];
const TOY = ["yy...yy", "yununuy", "yy...yy"];
const HEART = [".p.p.", "ppppp", ".ppp.", "..p.."];
const ZEE = ["zzz", "..z", ".z.", "zzz"];
// The dog's basket, 20 × 6: a checked cushion in a dark-rimmed wicker basket; with the bone, the toy, both.
const rim = (mid) => `aa${mid}aa`; // the cushion row between the rim's raised ends
const BASKET_B = ["....................", rim("rnrnrnrnrnrnrnrn"), "aaaaaaaaaaaaaaaaaaaa", "ambmmbmmbmmbmmbmmbma", "abmmbmmbmmbmmbmmbmma", ".aaaaaaaaaaaaaaaaaa."];
const BASKET = [
  BASKET_B,
  fr(BASKET_B, { 0: "...n.....n..........", 1: rim("nnnnnnnnnnnrnrnr") }),
  fr(BASKET_B, { 0: "...........yy...yy..", 1: rim("rnrnrnrnryununuy") }),
  fr(BASKET_B, { 0: "...n.....n.yy...yy..", 1: rim("nnnnnnnnnyununuy") }),
];
const BASKET_SNOW = BASKET.map((f) => fr(f, { 2: ".n" + f[2].slice(2, 18) + "n.", 3: "nn" + f[3].slice(2, 18) + "nn" }));
// The rabbit's hutch, 16 × 14: a slanted roof, planks, a wire door on its left half; open: the door swung out, straw inside.
const HUTCH_ROOF = [".......dd.......", ".....dddddd.....", "...dddddddddd...", "dddddddddddddddd"];
const HUTCH = [
  [...HUTCH_ROOF, ".kkkkkkklllllll.", ".kgagagkbbbbbbb.", ".kgagagklllllll.", ".kgagagklllllll.", ".kgagagkbbbbbbb.", ".kgagagklllllll.", ".kgagagklllllll.", ".kkkkkkkbbbbbbb.", "..a.........a...", "..a.........a..."],
  [...HUTCH_ROOF, "kkkkkkkklllllll.", "gkaaaaaabbbbbbb.", "gkaaaaaalllllll.", "gkaaaaaalllllll.", "gkaaaaaabbbbbbb.", "gkaaaaaalllllll.", "gkyyyyyylllllll.", "kkkkkkkkbbbbbbb.", "..a.........a...", "..a.........a..."],
];
const HUTCH_SNOW = HUTCH.map((f) => fr(f, { 0: ".......nn.......", 1: ".....nnnnnn.....", 2: "...nnddddddnn...", 3: "nnndddddddddddnn" }));

// The owner and the dog on the lead, 34 × 20, as one sheet: the owner at
// columns 0–11, the dog at 16–33 on rows 8–19 with the new toy in its mouth,
// a slack lead from the owner's hand that runs behind the dog to its collar.
const LEAD = Array.from({ length: 18 }, (_, i) => [12 + i, Math.round(11 + (2 * i) / 17 + (i > 2 && i < 12 ? 1 : 0)), "r"]);
function walkers(o, d) {
  const g = dots(stamp(blank(34, 20), OWNER[o], 0, 0), [[11, 11, "s"], ...LEAD]);
  return stamp(stamp(g, DOG[d], 16, 8), ["yuy"], 31, d === 15 ? 19 : 13);
}
const WALKERS = [0, 1, 2, 3].map((i) => walkers(i, i)).concat([walkers(4, 4), walkers(5, 6), walkers(6, 15)]); // 0–3 walk, 4 jump, 5 slip, 6 sniff

// The eyes of a person's frame (its first "k" in the head rows), for the shades.
const eyes = (cols) => (f) => { for (let y = 0; y < 8; y++) { const x = f[y].slice(0, cols).indexOf("k"); if (x >= 0) return [y, x - 1, x + 1]; } return null; };
const ART = {
  dog: { frames: DOG, pal: DD_PAL }, cat: { frames: CAT, pal: DD_PAL }, rabbit: { frames: RAB, pal: DD_PAL },
  owner: { frames: OWNER, pal: DD_PAL }, child: { frames: CHILD, pal: DD_PAL }, walkers: { frames: WALKERS, pal: DD_PAL },
  ownerSnow: { frames: snowTop(OWNER, { rel: true }), ring: false }, childSnow: { frames: snowTop(CHILD, { rel: true }), ring: false },
  walkersSnow: { frames: snowTop(WALKERS, { rel: true, maxRow: 9 }), ring: false },
  dogSnow: { frames: snowTop(DOG, { rel: true, maxRow: 3 }), ring: false }, catSnow: { frames: snowTop(CAT, { rel: true, maxRow: 3 }), ring: false },
  rabbitSnow: { frames: snowTop(RAB, { rel: true, maxRow: 3 }), ring: false },
  ownerShades: { frames: shadesOn(OWNER, eyes(12)), ring: false }, childShades: { frames: shadesOn(CHILD, eyes(10)), ring: false },
  walkersShades: { frames: shadesOn(WALKERS, eyes(12)), ring: false },
  bone: { frames: [BONE], pal: DD_PAL }, plate: { frames: PLATE, pal: DD_PAL }, carrot: { frames: CARROT, pal: DD_PAL }, toy: { frames: [TOY], pal: DD_PAL },
  heart: { frames: [HEART], pal: DD_PAL }, zee: { frames: [ZEE], pal: DD_PAL },
  basket: { frames: BASKET, pal: DD_PAL }, basketSnow: { frames: BASKET_SNOW, pal: DD_PAL }, hutch: { frames: HUTCH, pal: DD_PAL }, hutchSnow: { frames: HUTCH_SNOW, pal: DD_PAL },
};
const sprites = lazyArt(ART);

// Frames by name.
const DG = { jump: 4, sit: 6, beg: 8, lie: 9, gnaw: 10, shakeA: 11, shakeB: 12, pant: 13, sleep: 14, sniff: 15, dig: 16 };
const CT = { sit: 6, eat: 7, lick: 9, stretch: 10, curl: 11, bask: 12, huff: 13 };
const RB = { jump: 4, sit: 6, nibble: 7, asleep: 9, alert: 10 };
const OW = { slip: 5, stand: 6, bend: 7, hand: 8, toss: 9, shrug: 11 };
const KD = { crouch: 7, cheer: 8, hush: 9 };
const WK = { slip: 5, sniff: 6 };
// Pins and looks per character (px on the outlined sprite): the umbrella's
// top-left (its shaft in the hand), the mouth for breath (from the centre
// towards the way it faces, from the top; LOOKS breathes it in a frost).
const DRESS = {
  owner: { u: [6, -16], m: [6, 10] }, child: { u: [0, -16], m: [6, 10] }, walkers: { u: [6, -16], m: [-16, 10] },
  dog: { m: [8, 4] }, cat: { m: [7, 3] }, rabbit: { m: [5, 5] },
};
const PIN = { bone: [13, 14], plate: [-6, 18], carrot: [8, 16], kidToy: [12, 16], ownToy: [17, 16], dogToy: [28, 8], dogBone: [20, 16] };

// ---- the plan for a sequence (pure; the unit tests check it)
const SCENES = { dawn: "wake", morning: "toy", afternoon: "walk", dusk: "home" };
function plan(ctx) {
  const f = ctx.family, b = ctx.band, wild = f === "storm" || f === "exceptional", sunny = f === "clear" || f === "partly";
  const scene = ctx.phase === "night" ? (ctx.rising === true ? "asleep" : "bedtime") : SCENES[ctx.phase] || "toy";
  // the cat's rest after its meal: curled in the cold, basking in the sun by day (or in the heat), else sitting
  const rest = b === "freezing" || b === "cold" ? CT.curl : sunny && (b === "hot" || ctx.phase === "morning" || ctx.phase === "afternoon") ? CT.bask : CT.sit;
  return {
    scene, walk: wild ? "none" : f === "rain" || b === "hot" ? "short" : "long",
    shake: f === "rain", bury: f === "snow", bask: rest === CT.bask, rest, pant: b === "warm" || b === "hot", hot: b === "hot",
    stayIn: f === "rain" || wild || b === "hot", inside: wild, sniff: f === "fog", hurry: wild,
    people: scene !== "asleep", speed: (scene === "bedtime" ? 65 : 85) * (wild ? LOOKS.HURRY : 1), slow: scene === "bedtime" ? 1.3 : wild ? 0.7 : 1,
  };
}
// The homes' cards (pure): the basket on A, the plate on B, the hutch on C;
// with two cards the plate and the hutch share B; fewer: none.
function cast(cards) {
  if (!cards || cards.length < 2) return null;
  const [A, B, C] = cards;
  return C ? { A, B, C, basket: 0.3, plate: 0.5, cat: 0.78, hutch: 0.75 } : { A, B, C: B, basket: 0.3, plate: 0.3, cat: 0.52, hutch: 0.8 };
}

// The basket and the hutch of this window (kept on the run; cast again when a home card is gone).
function homes(run, cards) {
  const S = sprites(), K = cast(cards), H = run.ddHomes, on = (el) => cards.some((c) => c.el === el);
  if (H && !H.basket.dead && !H.hutch.dead && [H.K.A, H.K.B, H.K.C].every((c) => on(c.el))) return H;
  if (H) { DECOR.retire(H.basket); DECOR.retire(H.hutch); run.ddHomes = null; }
  if (!K) return null;
  const bs = { el: K.A.el, frac: K.basket, frame: 0 }, hs = { el: K.C.el, frac: K.hutch, frame: 0 }, snow = (box) => box.ctx && box.ctx.family === "snow";
  return (run.ddHomes = {
    K, bs, hs,
    basket: cardSpots(run, "dierendag-basket", [bs], { h: S.basket.h, sink: 3, sprite: (box) => (snow(box) ? S.basketSnow : S.basket) }),
    hutch: cardSpots(run, "dierendag-hutch", [hs], { h: S.hutch.h, sink: 2, sprite: (box) => (snow(box) ? S.hutchSnow : S.hutch) }),
  });
}
// Where things stand this sequence (viewport px): legs per card, the stations.
function geometry(X, cards, H) {
  const S = X.S, side = X.side;
  if (!H) {
    const E = edgeLeg(side), w = innerWidth;
    return { L: { A: E, B: E, C: E }, basket: w * 0.3, plate: w * 0.5, cat: w * 0.58, door: w * 0.7, rab: w * 0.7, cardsOf: {} };
  }
  const c = (k) => cards.find((q) => q.el === H.K[k].el), A = c("A"), B = c("B"), C = c("C");
  const at = (q, frac, w) => q.l + 6 + frac * Math.max(0, q.width - 12 - w) + w / 2, hutch = at(C, H.K.hutch, S.hutch.w), door = hutch - 7;
  return {
    L: { A: cardLeg(A, side), B: cardLeg(B, side), C: cardLeg(C, side) }, cardsOf: { A, B, C },
    basket: at(A, H.K.basket, S.basket.w), plate: at(B, H.K.plate, S.plate.w), cat: at(B, H.K.cat, S.cat.w), door, rab: X.P.stayIn ? door : hutch - S.hutch.w / 2 - 12,
  };
}

// ---- small moves
const W = (X, ms) => X.C.wait(ms * X.P.slow);
const ok = (X) => !X.C.halted && !X.run.dead;
const pin = (a, sp, xy, f = 0) => wearFrame(a.el, sp, xy[0], xy[1], "", f);
const love = (X, a) => rise(X.run, a.el, X.S.heart, a.w / 2, 4, { up: 24, ms: 1600, dx: 0 });
const zee = (X, a) => a && a.el.isConnected && rise(X.run, a.el, X.S.zee, a.w / 2 + a.d * 8, 8, { up: 22, ms: 2200 });
const spot = (X, which, f) => X.H && spotFrame(X.H[which], X.H[which === "basket" ? "bs" : "hs"], f);
const legOf = (X, a, k) => { const g = X.G.L[k] || X.G.L.A; return a.dy ? { ...g, y: g.y + a.dy } : g; };
// The actors' names (data-sf-actor; the self-test looks for the dog).
const NAMES = { dog: { name: "dog" }, cat: { name: "cat" }, rabbit: { name: "rabbit" }, owner: { name: "owner" }, child: { name: "child" }, walkers: { name: "walkers" } };
function mk(X, who, o = {}) {
  const D = DRESS[who], S = X.S, run = X.run;
  return X.C.actor(S[who], NAMES[who].name, {
    ...o,
    dress: (el) => {
      LOOKS.dress(run, el, X.look, { umbrella: D.u, strips: { snow: S[`${who}Snow`], shades: S[`${who}Shades`] }, glow: D.u ? 90 : 0, sweat: D.u ? undefined : false, mouth: D.m });
    },
  });
}
const fade = (X, a, to, ms = 300) => X.C.move(a.el, [{ transform: a.el.style.transform, opacity: 1 - to }, { transform: a.el.style.transform, opacity: to }], ms);
// An animal takes its place: dropped in onto the card, or faded in where it is (always along the bottom edge).
async function appear(X, a, k, x, d, f, drop) {
  const C = X.C, g = legOf(X, a, k);
  a.k = k;
  if (drop && !X.edge) { const r = await C.drop(a, g, x, d); C.pose(a, f, d); return r; }
  a.el.style.opacity = 0;
  C.place(a, x, g.y, d);
  C.pose(a, f, d);
  return fade(X, a, 1);
}
// A person comes: dropped onto card k at x, or walking in from the edge of the screen.
function enter(X, a, k, x, d) {
  const C = X.C, g = X.G.L[k];
  a.k = k;
  if (!X.edge) return C.drop(a, g, x, d);
  C.place(a, d > 0 ? -a.w : innerWidth + a.w, g.y, d);
  return C.walk(a, g, x);
}
// Walk to x on card k, jumping over from the card it is on.
async function go(X, a, k, x) {
  const C = X.C, g = legOf(X, a, k);
  if (!X.edge && a.k && a.k !== k) {
    const M = legOf(X, a, a.k), e = Math.abs(g.x0 - a.x) < Math.abs(g.x1 - a.x) ? g.x0 : g.x1, from = onLeg(M, e);
    if (Math.abs(from - a.x) > 3 && !(await C.walk(a, M, from))) return false;
    if (!(await C.jump(a, e, g.y, 30 + 0.15 * Math.abs(e - a.x)))) return false;
    C.land(a, g);
  }
  a.k = k;
  return C.walk(a, g, X.edge ? x : onLeg(g, x));
}
// Off the screen: to the end of the card the way it faces and jump off (along the edge: walk off).
async function out(X, a) {
  const C = X.C;
  if (!a.k || !a.el.isConnected) return true;
  const g = legOf(X, a, a.k);
  a.k = null;
  if (X.edge) return C.walk(a, g, a.d > 0 ? innerWidth + a.w : -a.w);
  const end = a.d > 0 ? Math.max(g.x0, g.x1) : Math.min(g.x0, g.x1);
  if (Math.abs(end - a.x) > 4 && !(await C.walk(a, g, end))) return false;
  return C.exit(a, a.d);
}
// One slip on ice: a 30 px slide in the slip frame.
async function slip(X, a, f) {
  const C = X.C, x0 = a.x;
  C.pose(a, f);
  a.x += a.d * 30;
  const r = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "ease-out");
  return r && C.wait(250);
}
const face = (a, b) => Math.sign(b.x - a.x) || a.d;

// ---- the animals take their places: "drop" (they come), "wake" (they slept here), "asleep"
async function settle(X, how, dog = true) {
  const { C, G, P } = X;
  X.dog = mk(X, "dog", { speed: 100, cycle: 360 });
  X.cat = mk(X, "cat", { speed: 60, cycle: 520 });
  X.rab = mk(X, "rabbit", { speed: 40, cycle: 440 });
  X.dog.dy = X.edge ? 0 : -6;
  const dd = -X.side, cd = Math.sign(G.plate - G.cat) || -1, drop = how === "drop";
  if (how === "asleep") {
    spot(X, "basket", 3);
    spot(X, "hutch", 1);
    const plate = (X.plate = C.actor(X.S.plate, "plate")), car = (X.carrot = C.actor(X.S.carrot, "carrot"));
    C.place(plate, G.plate, G.L.B.y, 1); C.pose(plate, 4);
    C.place(car, G.door - 22, G.L.C.y, 1); C.pose(car, 3);
    return Promise.all([appear(X, X.dog, "A", G.basket, dd, DG.sleep), appear(X, X.cat, "B", G.cat, cd, CT.curl), appear(X, X.rab, "C", G.door, -1, RB.asleep)]);
  }
  spot(X, "basket", 0);
  spot(X, "hutch", how === "wake" ? 0 : 1);
  const t = [appear(X, X.cat, "B", G.cat, cd, how === "wake" ? CT.curl : CT.sit, drop)];
  if (dog) t.push(C.wait(drop ? 300 : 0).then((go) => go && appear(X, X.dog, "A", G.basket, dd, DG.lie, drop)).then((r) => r && drop && P.shake && (P.scene === "toy" || P.scene === "bedtime") && shake(X)));
  if (how === "drop") t.push(rabbitOut(X));
  return Promise.all(t);
}
// The hutch opens and the rabbit comes to its door (and hops out unless it stays in).
async function rabbitOut(X, f = RB.sit) {
  const { C, G, P } = X, r = X.rab;
  spot(X, "hutch", 1);
  if (!(await appear(X, r, "C", G.door, -1, f))) return false;
  if (!P.stayIn && !X.edge) { if (!(await C.walk(r, G.L.C, G.rab))) return false; C.pose(r, f, -1); }
  return true;
}
// Back into the hutch (or gone along the edge); the door shuts.
async function rabbitHome(X) {
  const r = X.rab;
  if (!r.k) return true;
  if (!X.edge && Math.abs(r.x - X.G.door) > 3 && !(await X.C.walk(r, X.G.L.C, X.G.door))) return false;
  r.k = null;
  if (X.carrot && X.P.inside) fade(X, X.carrot, 0);
  const done = await fade(X, r, 0);
  spot(X, "hutch", 0);
  return done;
}
// The wet dog shakes itself dry; the cat is splashed and huffs.
async function shake(X) {
  const { C, G, dog, cat } = X, B = G.cardsOf.B, toB = B ? Math.sign(B.l + B.width / 2 - dog.x) || 1 : 1;
  puff(X.run, dog.x, dog.y - 14, { n: 8, spread: 22, colour: "#9cc8f0", dx: 18 * toB, fixed: X.edge });
  const r = await C.hold([[dog, [DG.shakeA, DG.shakeB]]], 640, 160);
  C.pose(dog, DG.sit);
  if (!r || !cat.k) return r;
  const d = cat.d;
  C.pose(cat, CT.huff, face(cat, dog));
  if (!(await C.wait(1300))) return false;
  if (X.P.scene === "walk") { C.pose(cat, 0, -face(cat, dog)); return out(X, cat); }
  C.pose(cat, CT.sit, d);
  return true;
}

// ---- the treats
// The owner brings the dog its bone (handed or tossed), then sets the cat's plate down on B.
async function ownerRound(X, o = {}) {
  const { C, G, P, S, dog, side } = X;
  let own = X.own;
  if (!own) {
    own = X.own = mk(X, "owner", { speed: P.speed });
    const tx = X.edge ? G.basket - side * 34 : onLeg(G.L.A, G.basket - side * 34), g = G.L.A;
    if (!(await enter(X, own, "A", X.edge ? tx : side > 0 ? Math.min(g.x0, tx) : Math.max(g.x0, tx), side))) return false;
    if (X.look.slip && !X.edge && Math.abs(tx - own.x) > 50 && (await go(X, own, "A", (own.x + tx) / 2))) await slip(X, own, OW.slip);
    if (!(await go(X, own, "A", tx))) return false;
  }
  X.bonePin = X.bonePin || pin(own, S.bone, PIN.bone);
  X.platePin = X.platePin || pin(own, S.plate, PIN.plate, 1);
  C.pose(own, OW.stand, face(own, dog));
  C.pose(dog, DG.beg, face(dog, own));
  if (!(await W(X, 700))) return false;
  if (!(await C.hold([[dog, P.hot ? DG.pant : [DG.sit, DG.sit + 1]]], 1200, 300))) return false;
  if (Math.random() < 1 / 3 && !X.edge) {
    // the toss: the bone flies up and the dog catches it in its jump
    C.pose(own, OW.toss);
    X.bonePin.remove();
    const b = C.actor(S.bone, "bone");
    C.place(b, own.x + own.d * 8, own.y - 30);
    const caught = await Promise.all([C.lob(b, dog.x + dog.d * 12, dog.y - 16, 40, { up: 420 }), C.wait(260).then((go) => go && C.jump(dog, dog.x, dog.y, 16, DG.jump, 520))]);
    b.el.remove();
    if (!caught[1]) return false;
    C.land(dog);
  } else {
    C.pose(own, OW.hand);
    if (!(await W(X, 600))) return false;
    X.bonePin.remove();
  }
  love(X, dog);
  X.bg.push(dogBone(X));
  if (!(await W(X, 700))) return false;
  // the plate on B
  C.pose(own, OW.stand);
  const g = G.L.B, e = X.edge ? own.x : Math.abs(g.x0 - own.x) < Math.abs(g.x1 - own.x) ? g.x0 : g.x1, d = Math.sign(G.plate - e) || 1;
  if (!(await go(X, own, "B", G.plate - d * 20))) return false;
  C.pose(own, OW.bend, d);
  if (!(await W(X, 500))) return false;
  X.platePin.remove();
  const plate = (X.plate = C.actor(S.plate, "plate"));
  C.place(plate, G.plate, g.y, 1);
  C.pose(plate, 1);
  let eating;
  const started = new Promise((r) => { eating = r; });
  X.bg.push(catEats(X, eating));
  if (!(await W(X, 500))) return false;
  C.pose(own, OW.stand);
  if (X.look.acc === "umbrella") await Promise.race([started, W(X, 6000)]); // the plate under the umbrella until the cat eats
  if (o.stay) {
    // back to the dog with the new toy
    X.ownToy = pin(own, S.toy, PIN.ownToy);
    return go(X, own, "A", G.basket - side * 34);
  }
  C.pose(own, 0, d);
  return out(X, own);
}
// The dog with its bone: buried in the snow and dug up again, then gnawed in the basket.
async function dogBone(X) {
  const { C, G, P, S, dog } = X;
  if (P.bury) {
    const x0 = dog.x, x = X.edge ? x0 + 30 : onLeg(G.L.A, x0 + (x0 + 30 < Math.max(G.L.A.x0, G.L.A.x1) ? 30 : -30)), g = G.L.A;
    if (!(await C.jump(dog, x, g.y, 10, DG.jump, 420))) return false;
    for (const f of [DG.dig, DG.lie, DG.dig]) {
      C.pose(dog, f, Math.sign(x - x0) || 1);
      if (f === DG.dig) puff(X.run, dog.x + dog.d * 10, g.y - 4, { n: 6, spread: 18, fixed: X.edge });
      if (!(await W(X, 1100))) return false;
    }
    if (!(await C.jump(dog, x0, g.y + (dog.dy || 0), 10, DG.jump, 420))) return false;
  }
  C.pose(dog, DG.lie);
  X.dogBone = pin(dog, S.bone, PIN.dogBone);
  if (!P.hot) C.cycle(dog, DG.lie, 2, 1000);
  return true;
}
// The cat goes to its plate (once round it first, sniffing, now and then; always in fog) and eats it down to the bones.
async function catEats(X, eating) {
  if (!X.cat.k) return eating();
  const { C, G, P, S, cat, plate } = X, s = Math.sign(G.cat - G.plate) || 1, at = G.plate + s * (S.plate.w / 2 + 2);
  if (P.sniff || Math.random() < 1 / 3) {
    if (!(await go(X, cat, "B", G.plate - s * (S.plate.w / 2 + 10)))) return false;
    if (!(await W(X, 500))) return false;
  }
  if (!(await go(X, cat, "B", at))) return false;
  C.cycle(cat, CT.eat, 2, 800, -s);
  eating();
  for (const f of [2, 3]) { if (!(await W(X, 1500))) return false; C.pose(plate, f); }
  if (!(await W(X, 700))) return false;
  love(X, cat);
  C.pose(plate, 4);
  if (!(await C.hold([[cat, CT.lick, -s]], 1300))) return false;
  C.pose(cat, P.rest, -s);
  return true;
}
// The child brings the rabbit its carrot (handed in at the door when it stays in).
async function childRound(X) {
  const { C, G, P, S, rab } = X, g = G.L.C;
  const kid = (X.kid = mk(X, "child", { speed: P.speed }));
  const cp = pin(kid, S.carrot, PIN.carrot), tx = rab.x - 40;
  if (!(await enter(X, kid, "C", X.edge ? tx : Math.min(g.x0, g.x1, tx), 1))) return false;
  if (!(await go(X, kid, "C", tx))) return false;
  if (P.bury && !P.stayIn && !X.edge) {
    // a hop out on the snow and back first
    const x = rab.x;
    if (!(await C.walk(rab, g, x + 16)) || !(await C.walk(rab, g, x))) return false;
    C.pose(rab, RB.sit, -1);
  } else if (!P.stayIn && Math.random() < 0.25) {
    if (!(await C.jump(rab, rab.x, rab.y, 18, RB.jump, 360))) return false;
    C.land(rab, g);
  }
  C.pose(kid, KD.crouch, 1);
  if (!(await W(X, 500))) return false;
  cp.remove();
  const car = (X.carrot = C.actor(S.carrot, "carrot"));
  C.place(car, rab.x - 20, g.y, 1);
  C.cycle(rab, RB.nibble, 2, 700, -1);
  for (const f of [1, 2, 3]) { if (!(await W(X, 900))) return false; C.pose(car, f); }
  love(X, rab);
  C.pose(rab, RB.sit, -1);
  if (P.inside) rabbitHome(X); // in a storm the rabbit takes it inside at once
  return C.hold([[kid, P.scene === "bedtime" ? KD.hush : KD.cheer, 1]], 1000);
}
// Everyone leaves; the dog curls up in its basket.
async function finish(X, sleep) {
  const { C, G, cat, dog } = X, t = [];
  for (const a of [X.kid, X.own]) if (a && a.k) { C.pose(a, 0, a.x < innerWidth / 2 ? -1 : 1); t.push(out(X, a)); }
  if (!sleep && cat.k) t.push(W(X, 600).then((go) => { if (!go) return false; C.pose(cat, 0, Math.sign(cat.x - G.plate) || 1); return out(X, cat); }));
  if (!sleep) t.push(rabbitHome(X));
  else if (X.rab.k) C.pose(X.rab, RB.asleep);
  await Promise.all(t);
  if (dog.k) C.pose(dog, DG.sleep);
  if (sleep && cat.k) C.pose(cat, CT.curl);
  if (sleep) for (const [i, a] of [dog, cat, X.rab].entries()) { if (!(await W(X, i ? 700 : 300))) return; if (a.k) zee(X, a); }
  return W(X, 1800);
}

// ---- the toy, the walk, the homecoming
// The child brings the new rope toy; the dog runs the length of its card with it and back.
async function toyRun(X) {
  const { C, G, P, S, dog } = X, kid = X.kid, g = G.L.A;
  if (!kid || !kid.k) return false;
  const tp = pin(kid, S.toy, PIN.kidToy), e = X.edge ? kid.x : Math.abs(g.x0 - kid.x) < Math.abs(g.x1 - kid.x) ? g.x0 : g.x1, s = Math.sign(e - dog.x) || 1;
  if (!(await go(X, kid, "A", dog.x + s * 32))) return false;
  C.pose(kid, KD.crouch, -s);
  if (X.dogBone) X.dogBone.remove();
  spot(X, "basket", 1);
  C.pose(dog, DG.sit, s);
  if (!(await W(X, 600))) return false;
  tp.remove();
  const dt = pin(dog, S.toy, PIN.dogToy);
  love(X, dog);
  C.pose(kid, KD.cheer);
  const far = X.edge ? (s > 0 ? innerWidth * 0.08 : innerWidth * 0.92) : s > 0 ? Math.min(g.x0, g.x1) : Math.max(g.x0, g.x1), home = dog.x;
  C.place(dog, dog.x, g.y);
  if (!(await C.walk(dog, g, far, 140)) || !(await C.walk(dog, g, home, 140))) return false;
  C.place(dog, home, g.y + (dog.dy || 0), s);
  dt.remove();
  spot(X, "basket", 3);
  if (P.pant && !(await C.hold([[dog, DG.pant]], 1400))) return false;
  C.pose(dog, DG.lie);
  return W(X, 600);
}
// The owner and the dog clipped together (one sprite), from where they stand.
async function clip(X, d) {
  const { C, own, dog } = X;
  const w = (X.walkers = mk(X, "walkers", { speed: 60 * (X.P.hurry ? LOOKS.HURRY : 1), cycle: 560 }));
  w.el.style.opacity = 0;
  w.k = "A";
  C.place(w, own.x + d * 22, X.G.L.A.y, d);
  C.pose(w, 0, d);
  return Promise.all([fade(X, own, 0), fade(X, dog, 0), fade(X, w, 1)]);
}
// …and unclipped at the basket: the owner, and the dog back on its cushion.
async function unclip(X) {
  const { C, G, own, dog } = X, w = X.walkers, d = w.d;
  C.place(own, w.x - d * 22, G.L.A.y, d);
  C.place(dog, G.basket, G.L.A.y + (dog.dy || 0), -d);
  own.k = dog.k = "A";
  C.pose(own, OW.stand, d);
  C.pose(dog, DG.sit, -d);
  await Promise.all([fade(X, own, 1), fade(X, dog, 1), fade(X, w, 0)]);
  w.k = null;
  w.el.remove();
  if (X.P.shake && !(await shake(X))) return false;
  if (X.P.pant && !(await C.hold([[dog, DG.pant]], 1400))) return false;
  C.pose(dog, X.P.hot ? DG.lie : DG.sit);
  return true;
}
// A walk along legs (the sniff stops on legs 1 and 3, the slip on leg 0).
async function stroll(X, legs, stops = [1, 3]) {
  const C = X.C, w = X.walkers;
  for (const [i, g] of legs.entries()) {
    if (i || Math.abs(w.x - g.x0) > 40) {
      if (i && !(await C.jump(w, g.x0, g.y, 30 + 0.15 * Math.abs(g.x0 - w.x)))) return false;
      if (i) C.land(w, g);
    }
    if (i === 0 && X.look.slip && Math.abs(g.x1 - w.x) > 80) { if (!(await C.walk(w, g, (w.x + g.x1) / 2)) || !(await slip(X, w, WK.slip))) return false; }
    if (stops.includes(i)) { if (!(await C.walk(w, g, (g.x0 + g.x1) / 2)) || !(await C.hold([[w, WK.sniff]], 900))) return false; }
    if (!(await C.walk(w, g, g.x1))) return false;
  }
  return true;
}
async function walkies(X) {
  const { C, G, P, dog, side } = X, own = X.own;
  if (!own || !own.k) return false;
  C.pose(own, OW.hand, face(own, dog));
  C.pose(dog, DG.sit, face(dog, own));
  if (!(await W(X, 600))) return false;
  if (X.ownToy) X.ownToy.remove();
  if (X.dogBone) X.dogBone.remove();
  love(X, dog);
  if (P.walk === "none") {
    // a storm: no walk; the dog takes its toy into the basket
    spot(X, "basket", 3);
    C.pose(dog, DG.lie);
    if (!(await C.hold([[own, OW.shrug]], 1400))) return false;
    return finish(X);
  }
  if (!P.shake) X.bg.push(out(X, X.cat).then(() => null), rabbitHome(X));
  else X.bg.push(rabbitHome(X));
  if (!(await clip(X, side))) return false;
  const w = X.walkers, g = G.L.A;
  if (P.walk === "short") {
    // rain or heat: to the end of the card and straight back
    const end = X.edge ? innerWidth * (side > 0 ? 0.9 : 0.1) : g.x1;
    if (!(await C.walk(w, g, end)) || !(await C.walk(w, g, G.basket + side * 38))) return false;
    if (!(await unclip(X))) return false;
    return finish(X);
  }
  let legs = X.edge ? null : routeVia(X.run, { side, max: 5, start: G.cardsOf.A.el });
  if (!legs) return C.walk(w, g, side > 0 ? innerWidth + w.w : -w.w);
  if (legs[0].c.el !== G.cardsOf.A.el) legs = [{ ...g, x0: w.x }, ...legs];
  else legs[0] = { ...legs[0], x0: w.x };
  return (await stroll(X, legs)) && C.exit(w, w.d);
}
// Dusk: the owner and the dog come home on the lead (no walk in a storm).
async function homecoming(X) {
  const { C, G, P, side } = X;
  X.dog = X.dog || mk(X, "dog", { speed: 100, cycle: 360 });
  X.own = mk(X, "owner", { speed: P.speed });
  X.dog.dy = X.edge ? 0 : -6;
  if (P.walk === "none") {
    X.own.el.style.opacity = X.dog.el.style.opacity = "";
    await appear(X, X.dog, "A", G.basket, -side, DG.lie, true);
    return enter(X, X.own, "A", X.edge ? G.basket - side * 34 : onLeg(G.L.A, G.basket - side * 34), side);
  }
  // on the lead: both come in as the walkers and only show when unclipped
  X.own.el.style.opacity = X.dog.el.style.opacity = 0;
  const w = (X.walkers = mk(X, "walkers", { speed: 60 * (P.hurry ? LOOKS.HURRY : 1), cycle: 560 })), g = G.L.A, stop = G.basket - side * 16;
  let legs = X.edge || P.walk === "short" ? null : routeVia(X.run, { side: -side, max: 2, start: G.cardsOf.A.el });
  w.k = "A";
  if (legs && legs.length > 1 && legs[0].c.el === G.cardsOf.A.el) {
    legs = legs.slice(0, 2).reverse().map((L) => ({ ...L, x0: L.x1, x1: L.x0 }));
    legs[1] = { ...legs[1], x1: stop };
    if (!(await C.drop(w, legs[0], legs[0].x0, legDir(legs[0])))) return false;
    if (!(await stroll(X, legs, [0]))) return false;
  } else {
    const from = X.edge ? null : side > 0 ? Math.max(g.x0, g.x1) : Math.min(g.x0, g.x1);
    if (X.edge) { C.place(w, side > 0 ? innerWidth + w.w : -w.w, g.y, -side); if (!(await C.walk(w, g, stop))) return false; }
    else if (!(await C.drop(w, g, from, -side)) || !(await C.walk(w, g, stop))) return false;
  }
  if (!(await unclip(X))) return false;
  spot(X, "basket", 2);
  C.pose(X.dog, DG.lie);
  return true;
}

// ---- the scenes, one per phase
const SCENE = {
  // morning: the round, then the new toy
  async toy(X) {
    await settle(X, "drop");
    await Promise.all([ownerRound(X), W(X, 2500).then((go) => go && childRound(X))]);
    if (ok(X)) await toyRun(X);
    return finish(X);
  },
  // afternoon: the round, then the longer walk (short in rain or heat; none in a storm)
  async walk(X) {
    await settle(X, "drop");
    await Promise.all([ownerRound(X, { stay: true }), W(X, 1500).then((go) => go && childRound(X))]);
    if (X.kid && X.kid.k) X.bg.push(out(X, X.kid));
    return ok(X) && walkies(X);
  },
  // dusk: home from the walk, then the bone, the dinner plate and the carrot
  async home(X) {
    await Promise.all([settle(X, "drop", false), homecoming(X)]);
    if (!ok(X)) return;
    await Promise.all([ownerRound(X), W(X, 2500).then((go) => go && childRound(X))]);
    return finish(X);
  },
  // dawn: the animals wake and stretch, then breakfast
  async wake(X) {
    const { C } = X;
    await settle(X, "wake");
    if (!(await W(X, 1200))) return;
    await Promise.all([C.hold([[X.dog, DG.pant]], 900).then((go) => go && C.pose(X.dog, DG.sit)), C.hold([[X.cat, CT.stretch]], 1100).then((go) => go && C.pose(X.cat, CT.sit)), rabbitOut(X, RB.alert)]);
    await Promise.all([ownerRound(X), W(X, 3000).then((go) => go && childRound(X))]);
    return finish(X);
  },
  // the evening: the bedtime round by lamplight, then all three asleep
  async bedtime(X) {
    await settle(X, "drop");
    await Promise.all([ownerRound(X), W(X, 2000).then((go) => go && childRound(X))]);
    return finish(X, true);
  },
  // the small hours: no people; the pets asleep beside their treats, the cat joins the dog
  async asleep(X) {
    const { C, G } = X;
    await settle(X, "asleep");
    const dog = X.dog, cat = X.cat, rab = X.rab;
    let z = true;
    const zees = (async () => { for (let i = 0; z && ok(X); i++) { zee(X, [dog, cat, rab][i % 3]); if (!(await C.wait(1500))) return; } })();
    const beats = async () => {
      if (!(await C.wait(4000)) || !(await C.hold([[dog, [DG.gnaw, DG.lie]]], 1600, 400))) return;
      C.pose(dog, DG.sleep);
      if (!(await C.wait(2500)) || !(await C.hold([[cat, CT.stretch]], 1000))) return;
      if (!(await go(X, cat, "A", G.basket + X.side * (X.S.dog.w / 2 + 6)))) return;
      C.pose(cat, CT.curl, -X.side);
      if (!(await C.wait(2500)) || !(await C.hold([[rab, RB.alert]], 700))) return;
      C.pose(rab, RB.asleep);
      if (!(await C.wait(2500))) return;
      await Promise.all([dog, cat, rab].map((a) => fade(X, a, 0, 800)));
    };
    await beats();
    z = false;
    await zees;
  },
};

// ---- one sequence
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = plan(ctx), S = sprites(), side = (run.ddSide = -(run.ddSide || -1));
  const cards = upperCards(DECOR.forPass(run.owner), 120), H = homes(run, cards && cards.length >= 2 ? cards : []);
  const X = { run, ctx, P, S, side, H, look: LOOKS.of(ctx), edge: !H, bg: [] };
  X.G = geometry(X, cards, H);
  const legs = H ? [X.G.L.A, X.G.L.B, X.G.L.C] : null;
  await castPass(run, { side, legs, speed: P.speed, stand: 6, jump: 4 }, async (C) => {
    X.C = C;
    await SCENE[P.scene](X);
    await Promise.all(X.bg);
  });
}

defineSeason({
  id: "dierendag-nl",
  name: "Dierendag",
  since: "0.2.6",
  about: "On 4 October the Dutch spoil their pets: a bone for the dog, fish for the cat, an extra carrot for the rabbit and a longer walk.",
  cultures: ["netherlands"],
  date: DATE.fixed(10, 4),
  region: "nationwide",
  parts: { lead: 0, after: 0 },
  snowCaps: true, // the basket and the hutch leave the card tops free
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", temperature: 18, phase: "morning" },
    actor: { name: "the dog", select: '[data-sf-actor="dog"]' },
    decor: { name: "the dog's basket", id: "dierendag-basket", min: 1 },
  },
  internals: { ART, DD_PAL, DOG, CAT, RAB, OWNER, CHILD, WALKERS, BASKET, HUTCH, PLATE, CARROT, ZEE, DG, CT, RB, OW, KD, WK, plan, cast, sprites },
});
} // end of the show's own code
}
