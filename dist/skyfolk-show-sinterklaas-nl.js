// Skyfolk 0.3.1, show file "sinterklaas-nl": built from src/seasons/sinterklaas-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "sinterklaas-nl";
export const helpers = ["diary","doors","props","sleigh","tree"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, actorNamed, blank, bob, breath, bringerPass, bringerStops, cast, castPass, cell, defineSeason, diaryMark, diaryOf, dots, evening, firstBox, flyby, follow, fr, frameHtml, houseFront, lampsLit, lazyArt, nod, out, paint, pen, pickCard, propDrop, propLeg, propLive, propSet, puff, px, shadesAt, shadesOn, snowTop, stamp, steadyGlowHtml, sweat, throughDoor, tint, windOf, wrapsOn } = K;
{ // the show's own code
// sinterklaas-nl: Sinterklaas, the Dutch children's feast, 5 December (the week before: a child sets a shoe on the doormat at dusk with a carrot and a bowl of water for the horse, the saint in red on his white horse rides the card tops in the small hours and fills each shoe, the treat is found in the morning, lots, the cardboard surprise and the poem are made in the afternoon; 5 Dec: the last ride, the chocolate letter, the poem, from dusk the jute sack on the step and the evening of presents; 6 Dec: the morning after, bare mats, wrappings and the folded sack)
//
// A household story; every card is a house. Only what the sources record
// (their ids in the show's research notes): the shoe set out in the evening
// with a carrot and a bowl of water for the horse, and something in it in
// the morning, a mandarin, a small present or a chocolate letter (s6,
// s47); the saint, a bishop with a red cape, a mitre and a staff, on a
// grey-white horse, said to ride over the roofs at night (s6); lots drawn,
// surprises made of cardboard, glue and paint, and teasing poems written in
// the last week (s6, s47); the sack of presents at the door on the evening
// of the 5th, the poems read aloud, pepernoten on the table (s6, s46, s47);
// the saint gone on the 6th (s6). The saint is drawn as the costumed role
// of the towns' arrival: upright, at a walk or a calm trot, nothing done to
// him, and he hands nothing over in person. The chocolate letter is drawn
// wrapped (a slab in gold foil), the poem as plain bars.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, 28 Nov to 4 Dec: in the small hours the ride (shoes with carrots
//     on the mats; the horse lowers its head at each and the treat is in
//     it); at dawn and in the morning the far rider crosses once a date,
//     then the child finds the treat (a mandarin, a parcel, the wrapped
//     letter as the week goes on) and the parent waves from the door; in
//     the afternoon the table (lots, then the cardboard cat a stage a day,
//     then the poem) in turns with the shoe set out; at dusk and in the
//     evening the child sets a shoe on each mat it passes.
//   day, 5 Dec: the last ride, the letter found, the poem written; in the
//     afternoon the poem in turns with the sack; from dusk the rider crosses
//     another row, the sack is on the step, the door opens and it is carried
//     in, then the evening at the table (the cat opened, the poem read,
//     pepernoten in a dish), the two in turns.
//   after, 6 Dec: the mats bare, wrappings on two cards, the sack folded by
//     the door; the child walks the cards with the cardboard cat and waves.
// Weather: LOOKS on the household (umbrellas, snow on heads, glow at night
// and in fog, a hurry in storms, one slip on ice, breath in a frost,
// sunglasses in the heat), none of it at the table indoors. The rider has
// only his glow, snow on the mitre and the horse, and the horse's breath,
// and keeps his seat; the cape and tail stream in a wind or a storm. The bowl ices over in a frost, is full in rain and is
// drunk dry in the heat; snow on the shoe's toe; panes lit at dusk, at
// night and in fog; a storm cuts the ride to one shoe and the sack is
// carried in at once.

// ---- art
const SK_PAL = {
  ...PAL,
  R: "#b3202a", D: "#7d1620", A: "#f1efe8", G: "#d9a520", c: "#dfe3ea", H: "#eceae4", I: "#b9bcc2", T: "#4a4a52",
  C: "#f28a1d", L: "#3f7d4e", S: "#7a4b25", M: "#8a6a3a", J: "#b08d57", W: "#7fb2d9", Z: "#dfeaf2", O: "#f59a23",
  K: "#5a3620", F: "#c8a040", P: "#9a6a3a", B: "#c49a5c", p: "#f4ead2", N: "#e9d6b4",
  1: "#2f3e5c", 2: "#d7a637", 3: "#3f7d4e", 4: "#3a3a44", 5: "#e0c27a", 6: "#ffdc94", 7: "#5b3a22", 9: "#d9773a",
}; // R D cape and shade, A alb, G gold, c beard shade, H I horse and shade, T tack and hooves, C carrot, L leaf, S shoe, M mat, J jute, W water, Z ice, O mandarin, K chocolate, F foil, P pepernoot, B cardboard, p paper, N lampshade; 1 navy, 2 mustard, 3 green, 4 trousers, 5 fair hair, 6 warm light, 7 dark hair, 9 the cat's paint

// The child, 10 × 14, facing right (the kerst-nl idiom): P bobble, H cap, C
// coat, L trousers, B boots. Frames: walk 0–3, jump 4, slip 5, stand 6,
// bend 7, a treat held up 8 (hand at 8, 6), a bite 9, a wave 10, sit 11.
const KID_TOP = ["....PP....", "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "...ssss...", "..CCCCCC..", "..CCCCCCs.", "..sCCCC...", "...LLLL..."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], ["..LL..LL..", "..LL..LL..", ".BBB..BBB."],
];
const KID_ARMS = [{}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, { 6: "s.CCCCCC.s", 7: ".CCCCCCCC." }, { 7: "sCCCCCCCCs", 8: "...CCCC..." }, {}];
const kidF = (arms, legs = KID_LEGS[6]) => [".".repeat(10), ...fr(KID_TOP, arms), ...legs];
const KID = [
  ...KID_LEGS.map((legs, i) => kidF(KID_ARMS[i], legs)),
  [...blank(10, 2), ...KID_TOP.slice(0, 7), "..CCCCCCC.", "..CCCCC..s", "..LLLLLL..", ".LL...LL..", ".BBB..BBB."],
  kidF({ 5: "...ssss.s.", 6: "..CCCCCCC.", 7: "..CCCCCC.." }),
  kidF({ 5: "...sssss..", 6: "..CCCCCCC.", 7: "..CCCCCC.." }),
  kidF({ 2: "..HHHHHH.s", 3: "..HHssss.s", 4: "..HssskssC", 5: "...ssss.C.", 7: "..CCCCCC.." }),
  [...blank(10, 3), ...KID_TOP.slice(0, 8), "...LLLLLL.", ".......LL.", ".......BBB"],
];
// The parent, 12 × 17: H hair, R scarf, C coat, L trousers, B shoes. The
// same walk frames; stand 6, reach 7 (hand at 11, 9), a sheet held up 8
// (hand at 10, 7), sit 9, hands on the belly 10 (the laugh).
const AD_TOP = ["....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHsssss..", "....ssss....", "...RRRRRR...", "..CCRRCCCC..", "..CCRCCCCs..", "..sCCCCCC...", "...CCCCCC...", "...LLLLLL..."];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const AD_ARMS = [{}, { 8: "..CCRCCCCC..", 9: ".sCCCCCC...." }, {}, { 8: "..CCRCCCCC..", 9: ".sCCCCCC...." }, { 6: ".s.RRRRRR.s.", 7: "..CCRRCCCC.." }, { 8: "sCCCRCCCCCCs", 9: "...CCCCCC..." }, {}];
const adF = (arms, legs = AD_LEGS[6]) => [".".repeat(12), ...fr(AD_TOP, arms), ...legs];
const ADULT = [
  ...AD_LEGS.map((legs, i) => adF(AD_ARMS[i], legs)),
  adF({ 8: "..CCRCCCCCCs", 9: "..sCCCCCC..." }),
  adF({ 6: "...RRRRRR.s.", 7: "..CCRRCCCCs.", 8: "..CCRCCCC..." }),
  [...blank(12, 3), ...AD_TOP.slice(0, 11), "...LLLLLLL..", "........LL..", "........BBB."],
  adF({ 8: "..CCRCCCC...", 9: "..sCCCCCs..." }),
];
const PEOPLE = {
  kid: [KID, { P: "2", H: "2", C: "3", L: "4", B: "k" }],
  parent: [ADULT, { H: "5", R: "r", C: "1", L: "4", B: "k" }],
  parent2: [ADULT, { H: "7", R: "2", C: "3", L: "4", B: "k" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const STAND = 6, BEND = 7, HOLD_UP = 8, BITE = 9, WAVE = 10, REACH = 7, SHEET = 8, LAUGH = 10;

// The saint on his horse, 20 × 20, facing right: the mitre (red, a gold
// band), the face, the long white beard, the red cape over the alb, the
// gold staff held upright; the grey-white horse with a dark bridle. Frames:
// walk 0–3, a low leap 4, stand 5, the head down to the shoe 6, at the bowl 7.
const RIDER_TOP = [
  ".......R.....GGG....", "......RRR....G.G....", ".....RRRRR...G......", ".....GGGGG...G......", ".....sssks...G......",
  "....Rnnnnn...G..HH..", "...RRnnnnnR..G.HHHH.", "...RRRnnnRRR.GHHHkH.", "...RRRAAARRRsGHHTHHH", "...DRRAAARRRTGHH.HHI",
  "...DRRAAARRRHGHH....", "I.HHDRRAAHHHHHHH....", "IHHHHHHAHHHHHHHH....", "IHHHHHHTHHHHHHHI....", ".HHIIIIIIIIIIII.....",
];
// The legs below (rows 15–19): near back, far back, near front, far front;
// each straight (0), reaching forward (1) or back (-1); the leap tucks them.
const LEG_X = [2, 4, 12, 14], LEG_OFF = { 0: [0, 0, 0, 0], 1: [0, 1, 1, 2], "-1": [0, -1, -1, -2] };
function riderLegs(pose, tuck) {
  const g = blank(20, 5).map((r) => r.split(""));
  [1, 3, 0, 2].forEach((i) => {
    const off = tuck ? [i < 2 ? -1 : 1, i < 2 ? -2 : 2, i < 2 ? -2 : 2] : LEG_OFF[pose[i]], ch = i % 2 ? "I" : "H";
    g[0][LEG_X[i]] = ch;
    off.forEach((o, r) => { const x = LEG_X[i] + o; if (x >= 0 && x < 20) g[r + 1][x] = r === off.length - 1 ? "T" : ch; });
  });
  return g.map((r) => r.join(""));
}
// The head lowered (from row y0): the neck down to the muzzle by the mat.
function headDown(rows, y0) {
  const g = rows.map((r) => r.split(""));
  for (let y = 5; y <= 10; y++) for (let x = 14; x < 20; x++) g[y][x] = y >= 9 && x < 16 ? "H" : ".";
  ["HHH...", ".HHH..", "..HkH.", "..HHHH", "...HHI", "....II"].forEach((r, k) => [...r].forEach((ch, i) => { if (ch !== "." && g[y0 + k]) g[y0 + k][14 + i] = ch; }));
  return g.map((r) => r.join(""));
}
const rider = (pose, tuck) => [...RIDER_TOP, ...riderLegs(pose, tuck)];
const RIDER = [rider([1, -1, -1, 1]), rider([0, 0, 0, 0]), rider([-1, 1, 1, -1]), rider([0, 0, 0, 0]), rider([0, 0, 0, 0], true), rider([0, 0, 0, 0])];
RIDER.push(headDown(RIDER[5], 10), headDown(RIDER[5], 11));
// In a wind or a storm: the cape's edge and the tail stream back.
const RIDER_WIND = RIDER.map((f) => dots(f, [[1, 6, "R"], [2, 6, "R"], [0, 7, "R"], [1, 7, "R"], [2, 7, "D"], [0, 8, "D"], [1, 8, "D"], [0, 10, "I"], [1, 10, "I"], [0, 12, "."], [0, 13, "."]]));
const RIDER_FRAMES = { walk: 4, jump: 4, stand: 5, give: 6 };

// The doormat with the shoe and the bowl, 16 × 10: 0 the bare mat; 1 the
// shoe with a carrot, the bowl full (iced, and rime on the mat and the toe,
// in a frost all night; snow on the toe in
// snow); 2 the treat in the shoe, the carrot gone, the bowl half (full in
// rain, drunk dry in the heat); 3 the shoe empty. v: treat (mandarijn,
// pakje, letter), ice, snow, bowl2 (half, full, empty).
const SHOE = ["SS.......", "SaaSS....", "SSSSSSSS.", "aaaaaaaaa"];
const CARROT = ["L..L", ".LL.", ".CC.", ".CC.", ".C.."];
const BOWL = { full: ["gWWWg", "gWWWg", ".ggg."], half: ["g...g", "gWWWg", ".ggg."], empty: ["g...g", "g...g", ".ggg."], iced: ["nZnZn", "gZZZg", ".ggg."] };
const TREAT_IN = { mandarijn: [".L.", "OOO", "OOO", ".O."], pakje: ["rGr", "GGG", "rGr", "rGr"], letter: ["FFKK", "FFFK", "FFFF", "FFFF", "FFFF"] };
const MAT = ["MMMMMMMMMMMMMMMM", "MaMaMaMaMaMaMaMa"];
function shoeFrames(v = {}) {
  const base = stamp(blank(16, 10), MAT, 0, 8), shoe = (rows) => stamp(rows, SHOE, 2, 4);
  const t = TREAT_IN[v.treat] || TREAT_IN.mandarijn, tx = v.treat === "letter" ? 2 : 3, ty = 5 - t.length;
  const one = stamp(stamp(shoe(base), CARROT, 2, 1), BOWL[v.ice ? "iced" : "full"], 11, 5);
  const b2 = BOWL[v.bowl2] || BOWL.half;
  const fr4 = [base, v.snow ? dots(one, [[2, 3, "n"], [3, 3, "n"], [7, 5, "n"], [8, 5, "n"], [9, 5, "n"], [11, 4, "n"], [15, 4, "n"]]) : one, stamp(stamp(shoe(base), t, tx, ty), b2, 11, 5), stamp(shoe(base), b2, 11, 5)];
  return v.ice ? fr4.map((f, i) => rime(i ? stamp(f, BOWL.iced, 11, 5) : f)) : fr4;
}
// Rime in a frost: the mat white with hoar, the shoe's toe and the
// bowl's rim frosted (the water in the bowl stays ice all night).
const rime = (rows) => dots(rows, [
  ...Array.from({ length: 16 }, (_, x) => [x, 8, x % 2 ? "n" : "Z"]), ...Array.from({ length: 8 }, (_, k) => [2 * k + 1, 9, "Z"]),
  ...(rows[6][2] === "S" ? [[5, 5, "n"], [6, 5, "Z"], [7, 6, "n"], [8, 6, "Z"], [9, 6, "n"]] : []),
]);
const SHOE_EMPTY = 0, SHOE_SET = 1, SHOE_FILLED = 2, SHOE_TAKEN = 3;
// The treat by days to go: a mandarin on 7, 5 and 3, a parcel on 6, 4 and 2, the wrapped letter on 1 and on the day.
const treatOf = (togo) => (togo <= 1 ? "letter" : togo % 2 ? "mandarijn" : "pakje");

// Carried things: the carrot, the treats held up, the poem's sheet (three
// plain bars), a lot (a blank folded slip), the cardboard cat, the sack.
const WORTEL = ["LL....", ".CCCCC", "..CCC."];
const MANDARIJN = [".L..", "OOOO", "OOOO", ".OO."];
const PAKJE = ["rrGrr", "rrGrr", "GGGGG", "rrGrr", "rrGrr"];
const LETTER = ["FFFKK", "FFFFK", "FFFFF", "FFFFF", "FFFFF", "FFFFF"];
const VEL = ["ppppp", "paaap", "ppppp", "paaap", "ppppp", "paapp", "ppppp"];
const LOT = ["ppp", "pcp"];
// The cardboard cat, 8 × 7, sitting, facing right: bare cardboard, the
// seams taped, painted ginger with stripes; and opened (its head lifted off).
const CAT = [".....B.B", ".....BBB", "B....BkB", "B...BBBB", ".B.BBBB.", "..BBBBB.", "..BB.BB."];
const CAT_BARE = CAT.map((r) => r.replace(/k/g, "B")), CAT_TAPED = fr(CAT_BARE, { 4: ".B.pppp." });
const CAT_PAINT = dots(CAT.map((r) => r.replace(/B/g, "9")), [[4, 4, "a"], [6, 4, "a"], [5, 5, "a"], [3, 5, "a"]]);
const CAT_OPEN = [...blank(8, 3), ...fr(CAT_PAINT.slice(3), { 0: "9..rGr9.", 1: ".9.rGr..", 2: "..99999." })];
// The jute sack, 10 × 12: 0 shut and tied, 1 open with parcels showing, 2 folded flat.
const SACK_BODY = ["...JJJJ...", "..JJJJJJ..", ".JJJJJJJJ.", ".JJJMJJJJ.", ".JJJJJJJJ.", ".JJJJJMJJ.", ".JJJJJJJJ.", "..JJJJJJ.."];
const SACK = [
  ["..........", "....MM....", "....MM....", "....JJ....", ...SACK_BODY],
  ["..........", "...rGr....", "..rrGru.u.", ".JJJJJJuJ.", ...SACK_BODY],
  [...blank(10, 9), "..........", "JJJJMJJJJ.", ".JJJJJJJJM"],
];
// The table with a standing lamp behind its end, 26 × 14 (indoors): 0
// bare; 1 a bowl of folded slips; 2–4 the cardboard cat bare, taped,
// painted; 5 the sheet and the pencil beside it; 6 the evening: a parcel,
// the cat, the wrapped letter, a dish of pepernoten, the open sack under the
// table; 7 the cat opened, its head beside it. Frames 8–15 the same with the
// lamp lit.
const T_BARE = 0, T_LOTS = 1, T_CAT = 2, T_TAPED = 3, T_PAINTED = 4, T_POEM = 5, T_EVENING = 6, T_OPEN = 7, LIT = 8;
const TABLE_BASE = (() => {
  let g = stamp(blank(26, 14), [".NNN.", "NNNNN", "NNNNN", "..a..", "..a..", "..a..", "..a..", "..a.."], 0, 0);
  g = stamp(g, ["l".repeat(26), "b".repeat(26)], 0, 8);
  for (let y = 10; y < 14; y++) g = dots(g, [[1, y, "b"], [24, y, "b"]]);
  return g;
})();
const DISH = ["PPP.", ".PPP", "gggg"];
const SACK_OPEN = [".rGu.", "JJJJJ", "JJJJJ", "JJMJJ"];
const TABLE = (() => {
  const on = (...parts) => parts.reduce((g, [rows, x, y]) => stamp(g, rows, x, y), TABLE_BASE);
  const eve = [[TREAT_IN.letter, 18, 3], [DISH, 22, 5], [SACK_OPEN, 12, 10]];
  const f = [on(), on([[".p.pp.", "gggggg", ".gggg."], 10, 5]), on([CAT_BARE, 9, 1]), on([CAT_TAPED, 9, 1]), on([CAT_PAINT, 9, 1]),
    on([CAT_PAINT, 6, 1], [VEL.slice(2), 16, 3], [["yyyk"], 18, 7]), on([PAKJE, 5, 3], [CAT_PAINT, 10, 1], ...eve), on([[".9.9", "999.", "9k9."], 5, 5], [CAT_OPEN, 10, 1], ...eve)];
  return [...f, ...f.map((rows) => rows.map((r) => r.replace(/N/g, "6")))];
})();

// The house: a brick front with a green door and a step (the doors
// family's houseFront), 18 × 20: 0 shut, 1 ajar, 2 the parent in the door,
// 3 a wave, 4 open and empty (lit inside when the lamps are). The pane and
// the open door warm at dusk, at night and in fog (huisLit).
const HOUSE_PAL = { ...PAL, X: "#3b3f48", x: "#575c66", h: "#a85a43", H: "#86432f", B: "#86432f", G: "#4f7a62", D: "#2f5d46", Q: "#2f3e5c", q: "#e0c27a", t: "#9a9ea6", v: "#9fb8cc", i: "#3a3540" };
const handsIn = (g, f) => { // the host's hands at the sides (no bowl)
  const [P] = pen(g);
  if (f === 2) { P(9, 12, "Q"); P(10, 12, "Q"); P(11, 12, "Q"); P(12, 12, "k"); P(13, 12, "G"); P(10, 13, "Q"); P(11, 13, "Q"); P(12, 13, "k"); }
  if (f === 4) { P(4, 12, "G"); P(5, 12, "D"); P(6, 12, "k"); P(7, 12, "Q"); P(5, 13, "D"); P(6, 13, "k"); }
};
const HOUSE = [0, 1, 2, 4].map((f) => houseFront(f, { more: handsIn }));
HOUSE.push(HOUSE[0].map((r, y) => (y >= 4 && y <= 17 ? r.slice(0, 5) + "D" + "iiiiiii" + r.slice(13) : r)));
const H_SHUT = 0, H_AJAR = 1, H_HOST = 2, H_WAVE = 3, H_OPEN = 4;

const SK = (frames, o = {}) => ({ frames, pal: SK_PAL, ...o });
const over = (frames) => SK(frames, { ring: false });
const ART = {
  kid: SK(people("kid")), kidSnow: over(snowTop(people("kid"), { rel: true })), kidShades: over(shadesOn(people("kid"), shadesAt([], true))),
  parent: SK(people("parent")), parentSnow: over(snowTop(people("parent"), { rel: true })), parentShades: over(shadesOn(people("parent"), shadesAt([], true))),
  parent2: SK(people("parent2")), parent2Snow: over(snowTop(people("parent2"), { rel: true })), parent2Shades: over(shadesOn(people("parent2"), shadesAt([], true))),
  ruiter: SK(RIDER), ruiterWind: SK(RIDER_WIND), ruiterSnow: over(snowTop(RIDER, { maxRow: 12, skip: "G" })), ruiterVer: SK([RIDER[0], RIDER[2]], { scale: 1 }),
  schoen: SK(shoeFrames({ treat: "mandarijn" })),
  wortel: SK([WORTEL]), mandarijn: SK([MANDARIJN]), pakje: SK([PAKJE]), letter: SK([LETTER]), vel: SK([VEL]), lot: SK([LOT]), kat: SK([CAT_PAINT]),
  zak: SK(SACK), tafel: SK(TABLE),
  huis: { frames: HOUSE, pal: HOUSE_PAL }, huisLit: { frames: HOUSE, pal: { ...HOUSE_PAL, v: "#ffdc94", i: "#ffdc94" } },
};
const sprites = lazyArt(ART);
// The shoes of a window, painted for its treat and weather (a few, cached).
const SHOES = new Map();
function shoeSprite(v) {
  const k = [v.treat, v.ice, v.snow, v.bowl2].join();
  if (!SHOES.has(k)) SHOES.set(k, paint(shoeFrames(v), 2, true, SK_PAL));
  return SHOES.get(k);
}

// ---- the plan (pure; the unit tests pin it down)
// The scene of a sequence, and what opens it: `opener` plays first (the far
// rider, then the scene in the same sequence; the sack, once a date, before
// the evening); `turns`: opener and scene take turns, a sequence each.
// table: the table's frame as the scene starts and as it ends.
const SCENES = ["rit", "weg", "vinden", "loten", "surprise", "gedicht", "zetten", "zak", "avond", "vertrokken"];
const SURPRISE = { 4: [T_BARE, T_CAT], 3: [T_CAT, T_TAPED], 2: [T_TAPED, T_PAINTED] };
function craftOf(togo) {
  if (togo >= 5) return { craft: "loten", table: [T_LOTS, T_LOTS] };
  if (togo >= 2) return { craft: "surprise", table: SURPRISE[togo] };
  return { craft: "gedicht", table: [T_POEM, T_POEM] };
}
function plan(ctx, st = {}) {
  if (ctx.part === "after") return { scene: "vertrokken" };
  const c = cell(ctx), togo = ctx.part === "lead" ? Math.max(1, Math.min(7, ctx.daysToDay || 1)) : 0, treat = treatOf(togo);
  if (c === 0) return { scene: "rit", treat, stops: WILD(ctx.family) ? 0 : 2 };
  if (c <= 2) return st.weg ? { scene: "vinden", treat } : { scene: "vinden", opener: "weg", treat };
  const k = craftOf(togo);
  if (ctx.part === "lead") return c === 3 ? { scene: "zetten", opener: k.craft, turns: true, table: k.table } : { scene: "zetten" };
  if (c === 3) return { scene: "zak", opener: "gedicht", turns: true, table: k.table };
  return { scene: "avond", opener: "zak", turns: !!st.zak, table: [T_EVENING, T_OPEN] };
}
// What the weather changes in the story.
const weatherOf = (ctx) => ({
  wild: WILD(ctx.family), wind: windOf(ctx) >= 2, hot: ctx.band === "hot",
  shoe: { ice: ctx.band === "freezing", snow: ctx.family === "snow", bowl2: ctx.band === "hot" ? "empty" : ctx.family === "rain" || ctx.family === "storm" ? "full" : "half" },
  near: ctx.family === "rain" || ctx.family === "storm", far: ctx.family === "fog" ? 0.6 : ctx.family === "cloudy" ? 0.8 : 1,
});
// The rider's frames for bringerPass (walk, leap, stand, give); in the heat
// the horse drinks at the bowl first.
const riderFrames = (ctx) => ({ ...RIDER_FRAMES, give: ctx.band === "hot" ? [7, 7, 7, 6] : RIDER_FRAMES.give });

// ---- the scenery: the house with its mat, the table, the shoes
function scenery(run, ctx, p, scene) {
  if (run.skHome === undefined) {
    const pass = DECOR.forPass(run.owner), dec = DECOR.forDecor(run.owner);
    const c = pickCard(pass, 150, { room: 56, tall: 44 }) || pickCard(dec, 110);
    const t = c && pickCard(pass, 140, { room: 40, own: c.el });
    run.skHome = c ? c.el : null;
    run.skTable = t ? t.el : run.skHome;
    run.skSmall = innerWidth < 600;
  }
  house(run, ctx);
  if (!run.skShoesUp && !["rit", "weg", "zetten", "vinden", "vertrokken"].includes(scene)) shoes(run, ctx, p, SHOE_TAKEN, 0); // the house's shoe, emptied this morning (after the far rider, vinden puts it up)
  if (p.table && ["loten", "surprise", "gedicht", "avond"].includes(scene)) table(run, p.table[0]);
}
// The house front on its card, the sack on its step when there is one
// (data.zak: -1 none, or the sack's frame), and the mat beside it (a box
// that follows the house and draws nothing: the shoe on it is a stop of the
// sleigh family's, drawn at its middle).
function house(run, ctx) {
  if (run.skHuis || !run.skHome) return propLive(run.skHuis);
  const S = sprites(), el = run.skHome, mine = (cards) => cards.filter((k) => k.el === el);
  const d = (run.skHuis = run.decorate({
    id: "huis", zone: "top-left", w: S.huis.w, h: S.huis.h, inset: 14, sink: 2, data: { f: H_SHUT, zak: -1 }, pick: mine,
    draw(box) {
      const sp = lampsLit(box.ctx) ? S.huisLit : S.huis, z = box.data.zak;
      box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { foot: true, attrs: `data-huis="${box.data.f}"` })
        + (z >= 0 ? frameHtml(S.zak, z, 16, box.h - S.zak.h - 2, { attrs: `data-zak="${z}"` }) : "");
    },
  }));
  const w = S.schoen.w - (weatherOf(ctx).near ? 12 : 0); // in rain the shoe stands close against the door
  run.skMat = run.decorate({ id: "mat", zone: "top-left", follow: d, w, h: S.schoen.h, inset: 14 + S.huis.w + 2, sink: 2, pick: mine, draw: (box) => { box.el.innerHTML = ""; } });
  return d;
}
const setHouse = (run, data) => propSet(run, run.skHuis, data);
function table(run, f) {
  if (propLive(run.skTafel)) return propSet(run, run.skTafel, f);
  if (run.skTafel || !run.skTable) return;
  const sp = sprites().tafel, el = run.skTable;
  run.skTafel = run.decorate({
    id: "tafel", zone: "top-right", w: sp.w, h: sp.h, inset: 16, sink: 2, data: { f }, pick: (cards) => cards.filter((k) => k.el === el),
    draw(box) {
      const lit = lampsLit(box.ctx);
      box.el.innerHTML = (lit ? steadyGlowHtml(28, 6, 8, { opacity: 0.75 }) : "") + frameHtml(sp, box.data.f + (lit ? LIT : 0), 0, 0, { foot: true, attrs: `data-tafel="${box.data.f}"` });
    },
  });
}
// The shoes: one on the house's mat, n more on the top cards (none by the
// table), every one in frame f as the scene starts.
function shoes(run, ctx, p, f, n) {
  const S = sprites(), st = shoeStops(run, ctx, p, f);
  run.skShoesUp = true;
  bringerStops(run, st, { at: propLive(run.skMat) ? [{ decor: run.skMat }] : [], n: run.skSmall ? Math.min(1, n) : n, frame: f, h: S.ruiter.h });
  return st;
}
function shoeStops(run, ctx, p, from) {
  const v = { treat: p.treat || "letter", ...weatherOf(ctx).shoe };
  return { id: "schoen", sprite: run.skShoe || (run.skShoe = shoeSprite(v)), from, n: 0, ms: 1400, avoid: run.skTable && run.skTable !== run.skHome ? [run.skTable] : [] };
}

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, parent: { umbrella: [4, -16], mouth: [6, 10], glow: 80 } };
FIT.parent2 = FIT.parent;
const HOLD = { wortel: [12, 12], mandarijn: [14, 4], pakje: [14, 2], letter: [14, 0], vel: [18, 2], lot: [20, 8], kat: [10, 8], zak: [14, 4] };
function dress(run, el, look, who, prop) {
  const S = sprites(), f = FIT[who];
  LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: S[`${who}Snow`], shades: S[`${who}Shades`] }, glow: f.glow, mouth: f.mouth });
  if (prop) hold(run, el, prop);
}
const hold = (run, el, prop) => run.wear(el, sprites()[prop], HOLD[prop][0], HOLD[prop][1], prop);
// The rider: his glow, snow on the mitre and the horse, the horse's breath;
// that is all the weather does to him.
const riderDress = (run, look) => (el) => LOOKS.dress(run, el, look, { strips: { snow: sprites().ruiterSnow }, glow: 100, sweat: false, mouth: [18, 20] });
const riderSprite = (ctx) => (weatherOf(ctx).wind ? sprites().ruiterWind : sprites().ruiter);

// ---- the scenes
// The small hours: the shoes wait with their carrots; the saint rides the
// card tops and at each shoe the horse lowers its head: the carrot is gone,
// the treat is in it.
async function rit(run, ctx, p) {
  const look = LOOKS.of(ctx), st = shoes(run, ctx, p, SHOE_SET, p.stops);
  await bringerPass(run, {
    sprite: riderSprite(ctx), name: "rider", look, side: run.skSide, speed: 50, cycle: 560, frames: riderFrames(ctx),
    dress: riderDress(run, look), stops: { ...st, from: SHOE_SET, ms: weatherOf(ctx).hot ? 1700 : 1400 },
  });
}
// The far rider crosses once a date, small and level, at dawn or in the morning.
async function weg(run, ctx, p, D) {
  diaryMark(D, "weg");
  const d = run.skSide, fly = flyby(run, { sprite: sprites().ruiterVer, name: "rider-far", dir: d, ms: 9000, frames: 2, frameMs: 320, path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 30 }) });
  const el = actorNamed(run, "rider-far");
  if (el && el.fl) el.fl.style.opacity = String(weatherOf(ctx).far);
  await fly;
}
// The shoe set out: the child walks the cards with a carrot and sets a shoe
// on each mat it passes (the bowl beside it), stands a moment, goes on.
async function zetten(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx), st = shoes(run, ctx, p, SHOE_EMPTY, 0);
  await bringerPass(run, {
    sprite: S.kid, name: "kid", look, side: run.skSide, speed: 56, frames: { walk: 4, jump: 4, slip: 5, stand: STAND, give: BEND },
    dress: (el) => dress(run, el, look, "kid", "wortel"), stops: { ...st, n: run.skSmall ? 1 : 2 },
    onStop: (spot, a, C) => C.hold([[a, STAND, a.d]], 700),
  });
}
// The morning: the child finds the treat in each shoe and holds it up (the
// letter gets one bite); the parent watches from the door, then waves.
async function vinden(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx), st = shoes(run, ctx, p, SHOE_FILLED, 2), treat = p.treat || "letter";
  setHouse(run, { f: H_HOST });
  const r = await bringerPass(run, {
    sprite: S.kid, name: "kid", look, side: run.skSide, speed: 56, frames: { walk: 4, jump: 4, slip: 5, stand: STAND, give: BEND },
    dress: (el) => dress(run, el, look, "kid"), stops: { ...st, from: SHOE_FILLED, ms: 900 },
    onStop: async (spot, a, C) => {
      hold(run, a.el, treat);
      if (!(await C.hold([[a, HOLD_UP, a.d]], 900))) return false;
      bob(run, a, [0, -5, 0], 380);
      if (treat === "letter" && !(await C.hold([[a, BITE, a.d]], 800))) return false;
      propDrop(a, treat);
      return true;
    },
  });
  if (run.dead) return;
  setHouse(run, { f: r.done ? H_WAVE : H_HOST });
  if (await run.sleep(1600)) setHouse(run, { f: H_SHUT });
}
// At the table (indoors): the cast drops onto the table's card from either
// end and walks to its end of the table, facing it, plays beat(C, at), and
// walks off. Without the table's card: beat(C, null) and the child strolls
// along the bottom (out of doors).
const BESIDE = 14;
async function atTable(run, ctx, who, beat) {
  const S = sprites(), look = LOOKS.of(ctx, { indoor: true }), on = propLeg(run, run.skTafel, S.parent.h + 4);
  const box = on && on.box, leg = box ? on.leg : null, c = leg && leg.c;
  const cast = c && c.width >= 300 ? who : who.slice(0, 2);
  return castPass(run, { side: run.skSide, legs: leg ? [leg] : null, speed: 54, stand: STAND }, async (C, L) => {
    const lk = L ? look : LOOKS.of(ctx);
    const A = cast.map((w) => C.actor(S[w], w, { dress: (el) => dress(run, el, lk, w) }));
    if (!L) {
      if (!(await beat(C, null))) return;
      await C.stroll(A[0], run.skSide, 7000);
      return;
    }
    const lo = box.x, hi = box.x + box.w;
    const at = A.map((a, i) => {
      const left = i !== 1, d = left ? 1 : -1, x = left ? lo - BESIDE - (i > 1 ? 26 : 0) : hi + BESIDE; // a third stands behind the first
      return { a, d, who: cast[i], from: left ? leg.x0 : leg.x1, x: Math.max(c.l + 10, Math.min(c.r - 10, x)) };
    });
    const go = await Promise.all(at.map((q, i) => C.wait(i * 700).then((ok) => ok && C.drop(q.a, leg, q.from, q.d)).then((ok) => ok && C.walk(q.a, leg, q.x)).then((ok) => ok && (C.pose(q.a, STAND, q.d), true))));
    if (!go.every(Boolean) || !(await beat(C, at))) return;
    await Promise.all(at.map((q, i) => C.wait(i * 400).then((ok) => ok && C.walk(q.a, leg, q.from)).then((ok) => ok && C.exit(q.a, -q.d))));
  });
}
const kidAt = (at) => at.find((q) => q.who === "kid"), parentAt = (at) => at.find((q) => q.who === "parent");
const sparkle = (run) => { const b = propLive(run.skTafel) && firstBox(run.skTafel); if (b) puff(run, b.x + b.w * 0.6, b.y + 6, { parent: run.skTafel.g, n: 5, spread: 16, colour: "#fff3b0" }); };
// The lots: each draws a folded slip from the bowl, peeks, hides it behind the back.
async function loten(run, ctx, p) {
  await atTable(run, ctx, ["parent", "kid"], async (C, at) => {
    if (!at) return true;
    for (const q of at) {
      const up = q.who === "kid" ? HOLD_UP : SHEET;
      if (!(await C.hold([[q.a, q.who === "kid" ? HOLD_UP : REACH, q.d]], 700))) return false;
      hold(run, q.a.el, "lot");
      if (!(await C.hold([[q.a, up, q.d]], 1000))) return false;
      propDrop(q.a, "lot");
      if (!(await C.hold([[q.a, STAND, -q.d]], 900))) return false;
    }
    return C.hold(at.map((q) => [q.a, STAND, q.d]), 600);
  });
}
// The surprise: the cardboard cat one stage further (cut, taped, painted).
async function surprise(run, ctx, p) {
  const [f0, f1] = p.table;
  await atTable(run, ctx, ["parent", "kid"], async (C, at) => {
    if (!at) { table(run, f1); return true; }
    if (!(await C.hold(at.map((q) => [q.a, q.who === "kid" ? HOLD_UP : REACH, q.d]), 1600))) return false;
    table(run, f1);
    sparkle(run);
    return f0 === f1 || C.hold(at.map((q) => [q.a, STAND, q.d]), 1400);
  });
}
// The poem: the parent writes, holds the sheet up and nods; the child must not look and turns away.
async function gedicht(run, ctx) {
  await atTable(run, ctx, ["parent", "kid"], async (C, at) => {
    if (!at) return true;
    const P = parentAt(at), K = kidAt(at);
    if (!(await C.hold([[P.a, REACH, P.d], [K.a, STAND, -K.d]], 1600))) return false;
    hold(run, P.a.el, "vel");
    if (!(await C.hold([[P.a, SHEET, P.d], [K.a, STAND, -K.d]], 800))) return false;
    nod(run, P.a);
    if (!(await C.hold([[P.a, SHEET, P.d], [K.a, STAND, -K.d]], 1400))) return false;
    propDrop(P.a, "vel");
    return C.hold(at.map((q) => [q.a, STAND, q.d]), 500);
  });
}
// The evening of presents: the child opens the cat and finds the parcel
// inside; the parent reads the poem aloud; they laugh. Pepernoten in the dish.
async function avond(run, ctx, p) {
  await atTable(run, ctx, ["parent", "kid", "parent2"], async (C, at) => {
    if (!at) { table(run, T_OPEN); return true; }
    const P = parentAt(at), K = kidAt(at);
    if (!(await C.hold([[K.a, BEND, K.d]], 1200))) return false;
    table(run, T_OPEN);
    sparkle(run);
    if (!(await C.hold([[K.a, STAND, K.d]], 500))) return false;
    hold(run, P.a.el, "vel");
    if (!(await C.hold([[P.a, SHEET, P.d]], 1800))) return false;
    propDrop(P.a, "vel");
    at.forEach((q, i) => bob(run, q.a, [0, -3, 0, -3, 0], { duration: 900, delay: i * 120 }));
    if (!(await C.hold(at.map((q) => [q.a, q.who === "kid" ? STAND : LAUGH, q.d]), 1100))) return false;
    return C.hold([[K.a, BITE, K.d]], 900);
  });
}
// The sack: from dusk the saint first crosses another row and leaves; the
// door stays shut, the sack is on the step; the door opens, the parent and
// the child step out, look round (nobody), lift the sack and carry it in.
async function zak(run, ctx, p, D) {
  const S = sprites(), look = LOOKS.of(ctx), wild = weatherOf(ctx).wild, huis = propLive(run.skHuis);
  setHouse(run, { f: H_SHUT, zak: -1 });
  if (evening(ctx)) await crossing(run, ctx, run.skHome);
  if (run.dead || !(await run.settle(1500))) return;
  const on = huis && propLeg(run, huis, S.parent.h + 4), box = on && on.box, leg = box ? on.leg : null;
  const appear = () => { setHouse(run, { zak: 0 }); diaryMark(D, "zak"); };
  if (!leg) { // no walk here: the sack comes, the door opens and shuts on it
    await run.beats(1500, appear, 1600, () => setHouse(run, { f: H_OPEN }), 1400, () => setHouse(run, { f: H_SHUT, zak: -1 }), 900);
    return;
  }
  const door = box.x + 18;
  await castPass(run, { side: run.skSide, legs: [leg], speed: 54, stand: STAND }, async (C) => {
    const par = C.actor(S.parent, "parent", { dress: (el) => dress(run, el, look, "parent") }), kid = C.actor(S.kid, "kid", { dress: (el) => dress(run, el, look, "kid") });
    if (!(await C.wait(1500))) return;
    appear();
    if (!(await C.wait(1300))) return;
    setHouse(run, { f: H_AJAR });
    if (!(await C.wait(600))) return;
    setHouse(run, { f: H_OPEN });
    for (const [a, x, d] of [[par, door + 22, 1], [kid, door - 6, -1]]) {
      a.el.style.opacity = "0";
      C.place(a, door, leg.y, d);
      if (!(await throughDoor(C, a, x, true, { d, step: Math.abs(x - door), ms: 600, stand: STAND }))) return;
    }
    if (!wild) {
      if (!(await C.hold([[par, STAND, -1], [kid, STAND, 1]], 800))) return;
      if (!(await C.hold([[par, STAND, 1], [kid, STAND, -1]], 800))) return;
    }
    if (!(await C.hold([[par, REACH, -1], [kid, BEND, 1]], 700))) return;
    setHouse(run, { zak: -1 });
    hold(run, par.el, "zak");
    for (const a of [kid, par]) if (!(await throughDoor(C, a, door, false, { L: leg, step: 8, ms: 420 }))) return;
    setHouse(run, { f: H_AJAR });
    if (!(await C.wait(500))) return;
    setHouse(run, { f: H_SHUT });
    await C.wait(900);
  });
  if (!run.dead) setHouse(run, { f: H_SHUT, zak: -1 });
}
// The saint crosses the card tops of another row (the cards whose top is
// more than 8 px off the house card's) and leaves; with no other row he is
// not seen.
async function crossing(run, ctx, avoid) {
  const sp = riderSprite(ctx), look = LOOKS.of(ctx), all = DECOR.forPass(run.owner), home = all.find((c) => c.el === avoid);
  const top = home ? home.top : avoid ? avoid.getBoundingClientRect().top : null;
  const cards = all.filter((c) => c.room >= sp.h && c.el !== avoid && (top == null || Math.abs(c.top - top) > 8));
  if (cards.length < 2 || !(await run.settle(1500))) return;
  await castPass(run, { cards, side: run.skSide, pad: Math.ceil(sp.w / 2) + 6, speed: 50, cycle: 560, stand: 5 }, async (C, legs) => {
    if (!legs) return;
    const a = C.actor(sp, "rider", { dress: riderDress(run, look) });
    if (!(await C.drop(a, legs[0], legs[0].x0, run.skSide))) return;
    for (let i = 0; i < legs.length; i++) {
      const g = legs[i];
      if (i && !((await C.jump(a, g.x0, g.y, 30 + Math.abs(g.x0 - a.x) * 0.15)) && (C.land(a, g), true))) return;
      if (!(await C.walk(a, g, g.x1))) return;
    }
    await C.exit(a, Math.sign(legs[legs.length - 1].x1 - legs[legs.length - 1].x0) || 1);
  });
}
// The morning after: the mats bare, wrappings on two cards, the sack
// folded by the door; the child walks the cards with the cardboard cat and
// waves at the door, and the parent waves back.
async function vertrokken(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx);
  setHouse(run, { f: H_SHUT, zak: 2 });
  shoes(run, ctx, p, SHOE_EMPTY, 1);
  wrapsOn(run, { cards: 2, colours: [["#b3202a", "#d9a520", "#b3202a", "#b3202a", "#d9a520"], ["#2f5d46", "#f4ead2", "#2f5d46", "#2f5d46", "#f4ead2"]] });
  const groet = { id: "groet", from: 0, n: 0, ms: 1500 };
  if (propLive(run.skMat)) bringerStops(run, groet, { at: [{ decor: run.skMat }], frame: 0 });
  await bringerPass(run, {
    sprite: S.kid, name: "kid", look, side: run.skSide, speed: 52, frames: { walk: 4, jump: 4, slip: 5, stand: STAND, give: WAVE },
    dress: (el) => dress(run, el, look, "kid", "kat"), stops: groet,
    onStop: async (spot, a, C) => {
      setHouse(run, { f: H_WAVE });
      const ok = await C.hold([[a, WAVE, a.d]], 1200);
      setHouse(run, { f: H_SHUT });
      return ok;
    },
  });
  if (!run.dead) setHouse(run, { f: H_SHUT });
}
const PLAY = { rit, weg, vinden, loten, surprise, gedicht, zetten, zak, avond, vertrokken };

// ---- one sequence
async function sinterklaas(run, ctx) {
  run.skSide = -(run.skSide || -1); // alternate the side
  const D = diaryOf(run, "skDate", {}), p = plan(ctx, D.st), n = run.skN || 0;
  run.skN = n + 1;
  if (!(await run.settle(1500))) return;
  const first = p.turns ? (n % 2 ? p.scene : p.opener) : p.opener || p.scene;
  scenery(run, ctx, p, first);
  await PLAY[first](run, ctx, p, D);
  if (first === "weg" && !run.dead) await PLAY[p.scene](run, ctx, p, D);
  await run.sleep(1400);
}

defineSeason({
  id: "sinterklaas-nl",
  name: "Sinterklaas",
  since: "0.3.1",
  aka: ["Pakjesavond"], // the evening's own name, for the editor's search
  cultures: ["netherlands"],
  date: DATE.fixed(12, 5),
  region: "nationwide",
  parts: { lead: { days: 7 }, after: { days: 1 } },
  snowCaps: true,
  play: sinterklaas,
  art: ART,
  selftest: {
    part: "lead",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the child", select: '[data-sf-actor="kid"]' },
    decor: { name: "the house", id: "huis", min: 1 },
  },
  internals: {
    ART, SK_PAL, HOUSE_PAL, KID, ADULT, RIDER, RIDER_WIND, RIDER_FRAMES, SHOE, TREAT_IN, LETTER, VEL, LOT, CAT, SACK, TABLE, HOUSE, SCENES, SURPRISE,
    T_BARE, T_LOTS, T_CAT, T_TAPED, T_PAINTED, T_POEM, T_EVENING, T_OPEN, H_SHUT, H_OPEN, SHOE_SET, SHOE_FILLED,
    plan, weatherOf, riderFrames, treatOf, craftOf, shoeFrames, people, sprites,
  },
});
} // end of the show's own code
}
