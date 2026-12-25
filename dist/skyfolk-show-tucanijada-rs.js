// Skyfolk 0.3.3, show file "tucanijada-rs": built from src/seasons/tucanijada-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "tucanijada-rs";
export const helpers = ["eggs"];
export default function (K) {
"use strict";
const { $, BASKET_FULL, DATE, DECOR, LOOKS, PAL, basketArt, blank, boxesOf, breath, cardPass, defineSeason, eggVisit, evening, firstBox, fr, frameEl, frameHtml, grid, lampsLit, lazyArt, orthodoxEaster, out, pickCard, puff, px, shown, smallHours, snowTop, steadyGlowHtml, sweat, tint, wearFrame, windOf } = K;
{ // the show's own code
// tucanijada-rs: Tucanijada, the egg-tapping championship of Mokrin in Banat, Orthodox Easter Sunday and the day before (Saturday: a player taps dyed eggs on his teeth and keeps the one that rings high, while the family hen looks on; Sunday: players arrive with one egg each, two tap their eggs end to end while the judge bends close, one cracks, a child wins the children's class; at dusk the champion lifts a small cup and the winning egg is cut in two for champion and judge; at night the shells are in a bowl and the hen asleep)
//
// One yard on one card (a decoration, "table"): the contest table, the two
// players, the judge behind it, the hen. In the morning the players walk in
// over the cards with their eggs. Only what the research records (the show's
// research notes): players choose an egg by tapping it on their teeth and
// listening for a high note; some families keep hens for it; two players tap
// dyed hen's eggs end to end while judges watch; knock-out rounds, a class for
// children; the winner gets a cup; the winning egg is cut in two and eaten by
// the champion and the judge. The show's own: the people as drawn, the hen's
// nest and fresh egg, the padded box, the bowl of shells, the lamp, the porch
// and everything the weather does. No church, no greeting, no named person, no
// egg pattern, no drink, no text.
//
// The story, by part and phase (plan() decides):
//   the day before: small hours "roost" (the hen asleep by the basket), dawn to
//     dusk "choose", evening "chosen" (the one egg in its box by the lamp);
//   the day: small hours "roost" (the hen asleep by the boxed egg), dawn "hen"
//     (a fresh egg), morning "arrive", afternoon "contest", dusk "cup",
//     evening "shells".
// One man and his one trusted egg run through both days: the red egg he keeps
// on the Saturday is the one in the box that night, the one he brings, the one
// that wins and the one that is cut in two (TRUSTED).
// Weather: rain and storm put a porch over the yard and a hat over a walker's
// egg; wind (windOf 2 and up) has the judge hold his hat and stoop lower, the
// cloth flap and the hen ruffle; in the cold the players warm their eggs; in
// sun without wind the hen dust-bathes; snow on hats; sweat in the heat; breath
// in a frost; the lantern at dusk, at night and in fog.

// ---- art
const TC_PAL = {
  ...PAL,
  j: "#8a9098", i: "#3b3f4a", q: "#7a2e3a", t: "#4a5266", z: "#d9b35a", c: "#c9b08a", h: "#b9773a", m: "#a4432f", x: "#e8c9a0", p: "#c4383a",
};
// The dyes: mixed plain colours, no pattern; and the same in the egg's shade.
const TC_DYE = ["#c0302b", "#2f8a55", "#2f62b0", "#e0a21c", "#7d4292", "#d0692a"];
const TC_SHADE = ["#93201f", "#216640", "#224885", "#b17a12", "#5b2d6c", "#a04c1b"];

// A grown player in profile, 13 × 19, facing right: C cap or scarf, H hair,
// M moustache or chin, V waistcoat or dress, J sleeve, T trousers or skirt.
const TOP = [
  "...CCCCC.....", "..CCCCCCC....", "..CCCCCCCCC..", "..HHssssss...", "..HHsssksss..", "..HHssssss...", "...HssMMMM...", "....ssss.....",
  "..VVVVVV.....", "..VVVVVVV....", "..VVVVVVV....", "..VVVVVVV....", "..VVVVVVV....", "...TTTTT.....",
];
// The woman's head: a dotted kerchief down the back and tied under the chin, no peak;
// a wide skirt.
const TOP_KERCHIEF = [
  "...CnCCC.....", "..CCCCCnC....", ".CCnCCHHHH...", ".CCCCHssss...", ".CnCCssksss..", ".CCCCssssss..", "..CnCCssss...", "..CCCCCCs....",
  ".CCVVVVV.....", "..VVVVVVV....", "..VVVVVVV....", "..VVVVVVV....", "..VVVVVVV....", "..TTTTTTT....",
];
const over = (base, rows) => {
  const out = base.slice();
  for (const [y, x, s] of rows) out[y] = out[y].slice(0, x) + s + out[y].slice(x + s.length);
  return out;
};
const ARM_DOWN = [[8, 5, "J"], [9, 5, "J"], [10, 5, "J"], [11, 5, "J"], [12, 5, "s"]];
const ARM_HOLD = [[9, 5, "J"], [10, 5, "JJJJJss"]];
const ARM_WARM = [[7, 9, "ss"], [8, 8, "JJs"], [9, 6, "JJJ"], [10, 5, "JJ"]];
const ARM_SHRUG = [[7, 0, "s"], [7, 12, "s"], [8, 0, "J"], [8, 11, "J"], [9, 0, "JJ"], [9, 7, "JJJJ"], [9, 5, "JJ"]];
const ARM_UP = [[0, 11, "ss"], [1, 11, "ss"], [2, 11, "J"], [3, 11, "J"], [4, 11, "J"], [5, 11, "J"], [6, 11, "J"], [7, 11, "J"], [8, 10, "JJ"], [9, 6, "JJJJJ"]];
const ARM_MOUTH = [[6, 8, "nnss"], [7, 9, "JJ"], [8, 8, "JJ"], [9, 6, "JJ"], [10, 5, "JJ"]];
const LEGS = [
  ["...TT..TT....", "..TT....TT...", "..TT....TT...", "..TT....TT...", ".kkk....kkk.."],
  ["....TTTT.....", "....TTT......", "....TT.......", "....TT.......", "....kkk......"],
  ["...TT.TT.....", "...TT..TT....", "..TT....TT...", "..TT....TT...", "..kk....kkk.."],
  ["....TTTT.....", ".....TT......", ".....TT......", ".....TT......", ".....kkk....."],
  ["..TT...TT....", ".TT.....TT...", ".kk.....kk...", ".............", "............."],
  [".TT......TT..", "TT........TT.", "kk........kk.", ".............", "............."],
  ["...TT.TT.....", "...TT.TT.....", "...TT.TT.....", "...TT.TT.....", "..kkk.kkk...."],
];
const SEAT = ["...TTTTTTTT..", "........TTT..", "........TT...", "........kkkk."];
const sitting = (top) => [".............", ...top, ...SEAT];
// Legs under a wide skirt: the first two leg rows closed from side to side.
const skirted = (legs) => legs.map((f) => f.map((r, y) => (y > 1 ? r.replace(/T/g, "s") : r.replace(/T.*T/, (m) => "T".repeat(m.length)))));
// Frames: walk 0–3, jump 4, slip 5, stand 6, hold 7, warm 8, shrug 9, up 10,
// mouth 11, sitting: hold 12, mouth 13, rest 14.
const grown = (top, legs) => {
  const arms = (rows) => over(top, rows);
  return [
    ...[0, 1, 2, 3, 4].map((i) => [...arms(ARM_HOLD), ...legs[i]]), [...arms(ARM_SHRUG), ...legs[5]],
    ...[ARM_DOWN, ARM_HOLD, ARM_WARM, ARM_SHRUG, ARM_UP, ARM_MOUTH].map((a) => [...arms(a), ...legs[6]]),
    ...[ARM_HOLD, ARM_MOUTH, ARM_DOWN].map((a) => sitting(arms(a))),
  ];
};
const ADULT = grown(TOP, LEGS), WOMAN = grown(TOP_KERCHIEF, skirted(LEGS));
const STAND = 6, HOLD = 7, WARM = 8, SHRUG = 9, UP = 10, MOUTH = 11, SIT_HOLD = 12, SIT_MOUTH = 13, SIT = 14;

// A child, 12 × 15, facing right, the same frames up to mouth: a boy with
// short tousled hair, a girl with a plait, a ribbon (p) and a skirt.
const KBODY = ["...VVVV.....", "..VVVVV.....", "..VVVVV.....", "..VVVVV....."];
const BOY_TOP = ["...H.HH.....", "..HHHHHH....", "..HHHsss....", "..Hsssks....", "...ssssss...", "...ssss.....", ...KBODY, "...TTTT....."];
const GIRL_TOP = ["...HHHH.....", "..HHHHHH....", "..HHHsss....", "HpHHssks....", "HHHssssss...", "HH.ssss.....", "HH.VVVV.....", ...KBODY.slice(1), "..TTTTTT...."];
const K_DOWN = [[6, 4, "J"], [7, 4, "J"], [8, 4, "J"], [9, 4, "s"]];
const K_HOLD = [[6, 4, "J"], [7, 4, "JJJJss"]];
const K_WARM = [[5, 8, "ss"], [6, 6, "JJs"], [7, 4, "JJ"]];
const K_SHRUG = [[5, 0, "s"], [5, 11, "s"], [6, 0, "J"], [6, 10, "J"], [7, 0, "JJ"], [7, 7, "JJJ"]];
const K_UP = [[0, 10, "ss"], [1, 10, "ss"], [2, 10, "J"], [3, 10, "J"], [4, 10, "J"], [5, 10, "J"], [6, 7, "JJJJ"]];
const K_MOUTH = [[4, 8, "ss"], [5, 8, "J"], [6, 7, "J"], [7, 4, "JJJ"]];
const KLEGS = [
  ["..TT..TT....", ".TT....TT...", ".TT....TT...", "kkk....kkk.."], ["...TTT......", "...TT.......", "...TT.......", "...kkk......"],
  ["..TT..TT....", "..TT...TT...", "..TT...TT...", "..kk...kkk.."], ["....TTT.....", "....TT......", "....TT......", "....kkk....."],
  [".TT...TT....", ".kk...kk....", "............", "............"], ["TT......TT..", "kk......kk..", "............", "............"],
  ["...TT.TT....", "...TT.TT....", "...TT.TT....", "..kkk.kkk..."],
];
const child = (top, legs) => {
  const arms = (rows) => over(top, rows);
  return [
    ...[0, 1, 2, 3, 4].map((i) => [...arms(K_HOLD), ...legs[i]]), [...arms(K_SHRUG), ...legs[5]],
    ...[K_DOWN, K_HOLD, K_WARM, K_SHRUG, K_UP, K_MOUTH].map((a) => [...arms(a), ...legs[6]]),
  ];
};
const BOY = child(BOY_TOP, KLEGS), GIRL = child(GIRL_TOP, skirted(KLEGS));
// The players: nobody in particular.
const WHO = {
  man: [ADULT, { C: "a", H: "k", M: "a", V: "u", J: "w", T: "i" }],
  woman: [WOMAN, { C: "p", H: "a", V: "q", J: "w", T: "q" }],
  uncle: [ADULT, { C: "t", H: "j", M: "j", V: "e", J: "w", T: "a" }],
  girl: [GIRL, { H: "a", V: "p", J: "w", T: "q" }],
  boy: [BOY, { H: "z", V: "e", J: "w", T: "i" }],
};
const dressed = (who) => tint(WHO[who][0], WHO[who][1]);
const isKid = (who) => who === "girl" || who === "boy";

// The judge, facing us, 16 × 22 (the table hides the lower part): a dark
// brimmed hat, a big moustache, white sleeves, a dark waistcoat.
const J_HEAD = [
  ".....kkkkkk.....", ".....kkkkkk.....", ".....rrrrrr.....", "...kkkkkkkkkk...", "....ssssssss....", "....saassaas....",
  "....ssksskss....", "....sssbbsss....", "....aaaaaaaa....", "....aasssaaa....", "......ssss......",
];
const J_BODY = [
  "...wwwiwwiwww...", "..wwwiiwwiiwww..", "..wwwiiiiiiwww..", "..ww.iiiiii.ww..", "..ww.iiiiii.ww..", "..ss.iiiiii.ss..",
  ".....iiiiii.....", ".....tttttt.....", ".....tt..tt.....", ".....tt..tt.....", "....kkk..kkk....",
];
const J_UP = [...J_HEAD, ...J_BODY];
// Stooping over the table: the head well down between raised shoulders, the
// brim low, the eyes under their lids on the two tips right below, both hands
// on the table.
const J_BENT = [
  ...blank(16, 4), ".....kkkkkk.....", "....kkkkkkkk....", "....rrrrrrrr....", "..kkkkkkkkkkkk..", "....saassaas....", "....snnssnns....", "....snksskns....",
  "..wwsssbbsssww..", ".wwwaaaaaaaawww.", ".wwwaasssaaawww.", ".wwwissssssiwww.", ".wwiiiiiiiiiiww.", ".ww..iiiiii..ww.", ".ss..iiiiii..ss.", ...J_BODY.slice(7),
];
// In the wind: lower still, one hand holding the hat on.
const J_WIND = [
  ...blank(16, 5), ".....kkkkkk.ss..", "....kkkkkkkkss..", "....rrrrrrrr.w..", "..kkkkkkkkkkkkw.", "....snnssnns.ww.", "....snksskns..w.",
  "..wwsssbbsss..w.", ...J_BENT.slice(12, 17), ".ss..iiiiii.....", ...J_BODY.slice(7),
];
const J_HAPPY = fr(J_UP, { 6: "....skksskks....", 9: "....aannnnaa...." });
// The knife in his hand, held out over the egg, then drawn down through it.
const DOWN = { 6: "....snnssnns....", 7: "....snksskns...." };
const J_CUT = fr(J_UP, { ...DOWN, 11: "...wwwiwwiwwwww.", 12: "..wwwiiwwiiwwwss", 13: "..wwwiiiiiiww...", 14: "..ww.iiiiii.....", 16: "..ss.iiiiii.....", 15: "..ww.iiiiii....." });
const J_SLICE = fr(J_UP, { ...DOWN, 13: "..wwwiiiiiiwwww.", 14: "..ww.iiiiiiwwww.", 15: "..ww.iiiiiwss...", 16: "..ss.iiiiii....." });
const J_EAT = fr(J_UP, { 9: "....aasssaass...", 10: "......ssss..ww..", 11: "...wwwiwwiwwww..", 15: "..ww.iiiiii.....", 16: "..ss.iiiiii....." });
const JUDGE = [J_UP, J_BENT, J_WIND, J_HAPPY, J_CUT, J_SLICE, J_EAT];
const J_STAND = 0, J_LOOK = 1, J_GALE = 2, J_SMILE = 3, J_KNIFE = 4, J_THROUGH = 5, J_TASTE = 6;

// The family's brown hen, 13 × 11, facing left: stand, peck, asleep, dust
// bath, ruffled.
const HEN_BASE = [
  "..r.r........", "..rrr........", ".lllll.......", "ylklll....bb.", "yllll...bbbb.", ".rllllllllbb.",
  "..lllbbblll..", "..llllbblll..", "...lllllll...", "....y..y.....", "...yy.yy.....",
];
const HEN = [
  HEN_BASE,
  [".............", ".............", ".........bb..", "........bbbb.", "..lllllllbbb.", ".r.lllbbblll.", "rrlllllbblll.", "lklllllllll..", "yllr.lllll...", "yy..y..y.....", "...yy.yy....."],
  [".............", ".............", ".............", "....rr.......", "...llll...bb.", "..lkklllllbbb", ".yllllbbbllbb", ".llllllbbbll.", "..llllllllll.", "...llllllll..", "............."],
  [".............", ".............", "..r.r........", "..rrr.....bb.", ".lllll.bbbbb.", "ylklllbbbbbb.", "yllllbblllll.", ".rllllllllll.", "llllllllllll.", ".ll.llll.ll..", "............."],
  fr(HEN_BASE, { 1: "..rrr.....b.b", 2: ".lllll...b.b.", 5: ".rllllllllbbb", 6: ".lllbbblllll.", 8: "..llllllll.l." }),
];
const H_STAND = 0, H_PECK = 1, H_SLEEP = 2, H_BATH = 3, H_RUFFLE = 4;

// An egg in each dye (E the shell, S its shade), lying with the narrow, blunt end
// right: whole; cracked; in its padded box (straw); standing; then the same
// held, the fingers under it: whole, cracked, upright.
const EGG_LIE = [".EEEE..", "EnnEEEE", "EnEEEEE", "EEEEEES", ".SSSS.."];
const EGG_BROKE = [".EEkE..", "EnnEkEE", "EEEkEkn", "EkkEEkS", ".SSkS.."];
const EGG_STAND = [".EEE.", "EnEEE", "EnEEE", "EEEEE", "EEEES", ".SSS."];
// One set aside: smaller, so the table behind it stays a table.
const EGG_ASIDE = [".EE.", "EnEE", "EEEE", "EEES", ".SS."];
const lower = (rows, n) => [...blank(rows[0].length, n), ...rows];
const EGG_BOXED = ["...EEE...", "..EnEEE..", "..EnEEE..", "..EEEEE..", "lzzEEEzzl", "lzhzzzhzl", "lbbbbbbbl"];
const flat = (rows) => [...rows.map((r) => r.padEnd(9, ".")), ...blank(9, 7 - rows.length)];
const fingers = (rows) => over(rows, [[3, 0, "ss"], [4, 1, "sss"]]);
const EGG_FRAMES = [
  flat(EGG_LIE), flat(EGG_BROKE), EGG_BOXED, flat(lower(EGG_STAND, 1)),
  flat(fingers(EGG_LIE)), flat(fingers(EGG_BROKE)), flat(lower(over(EGG_STAND, [[4, 0, "ss"], [4, 4, "s"], [5, 1, "sss"]]), 1)),
];
const E_LIE = 0, E_BROKE = 1, E_BOXED = 2, E_STAND = 3, E_HELD = 4, E_SPLIT = 5, E_UPRIGHT = 6;
const FRESH = [[".xxx.", "xnxxx", "xnxxx", "xxxxx", "xxxxx", ".xxx."]];

// The things.
const TABLE = [
  "wwwwwwwwwwwwwwwwwwwwwwwwwwwwww", "wwwwwwwwwwwwwwwwwwwwwwwwwwwwww", "pwpwpwpwpwpwpwpwpwpwpwpwpwpwpw",
  "..aa......................aa..", "..aa......................aa..", "..aa......................aa..",
];
const TABLE_WIND = fr(TABLE, { 2: "wpwpwpwpwpwpwpwpwpwpwpwpwpwpwp", 3: "pwaa......................aawp" });
const STOOL = ["lllllllll", "bbbbbbbbb", ".a.....a.", ".a.....a.", ".a.....a."];
const NEST = ["..z.z..z.z...", ".zzczzzczzcz.", "zczzhzzczzhzz", ".hzzczzhzzzh."];
const CUP = [["zyyyyyyyz", "y.yynyy.y", "y.yynyy.y", ".yyynyyy.", "..yyyyy..", "...yyy...", "....y....", "...yyy...", "..hhhhh.."]];
const PLATE = [["nnnnnnnnnnnnnn", ".gggggggggggg."]];
const KNIFE = [[".jjjjjjaaa", "jgggggg..."]];
// The cut egg: a half with its cut face to us, a half lying on it.
const HALF = [[".EEEE.", "EnnnnE", "EnyynE", "EnyynE", ".EEEE."], ["......", "..EEE.", ".EnEEE", "EEEEES", "nnnnnn"]];
// Big half shells, their broken edges up, heaped in a bowl: the eggs that lost
// (E the woman's, F the uncle's, G the boy's).
const BOWL = [[
  ".....n.nn.n.....", "E.EE.FnnnnF.G.GG", "EEEEEFFFFFFGGGGG", "EnEEEFFFFFGGnGGG", ".EEEEFFnFFFGGGG.", "cccccccccccccccc", ".cwwcccccccccch.", "..cccccccccchh..", "....cccccchh....",
]];
const LANTERN = [["..k..", ".kkk.", "kyyyk", "kynyk", "kyyyk", "kyyyk", ".kkk."]];
const NOTE_LOW = [["..gg..", "..g.g.", "..g..g", "..g...", "ggg...", "ggg..."]];
const NOTE_HIGH = [["..yyyyyy", "..yyyyyy", "..y....y", "..y....y", "yyy..yyy", "yyy..yyy"]];
const CAP = [["...aaaa...", ".aaaaaaaa.", "aaaaaaaaaa"]];
// The porch: a tiled roof on two posts, just over the hats.
const PORCH = (() => {
  const g = grid(74, 32);
  for (let x = 0; x < 74; x++) {
    px(g, x, 0, "a");
    for (let y = 1; y < 5; y++) px(g, x, y, (x + (y > 2 ? 2 : 0)) % 4 === 0 ? "d" : "m");
    px(g, x, 5, x % 4 < 2 ? "d" : ".");
  }
  for (const x of [1, 72]) for (let y = 5; y < 32; y++) px(g, x, y, "a");
  return [out(g)];
})();
const snowy = (frames) => ({ frames: snowTop(frames, { rel: true }), ring: false, pal: TC_PAL });
const eggPals = TC_DYE.map((E, i) => ({ ...TC_PAL, E, S: TC_SHADE[i] }));
const ART = {
  ...Object.fromEntries(Object.keys(WHO).flatMap((w) => [[w, { frames: dressed(w), pal: TC_PAL }], [`${w}Snow`, snowy(dressed(w))]])),
  judge: { frames: JUDGE, pal: TC_PAL }, judgeSnow: snowy(JUDGE),
  hen: { frames: HEN, pal: TC_PAL }, henSnow: snowy(HEN),
  ...Object.fromEntries(eggPals.flatMap((pal, i) => [[`egg${i}`, { frames: EGG_FRAMES, pal }], [`half${i}`, { frames: HALF, pal }], [`aside${i}`, { frames: [EGG_ASIDE], pal }]])),
  fresh: { frames: FRESH, pal: TC_PAL },
  table: { frames: [TABLE, TABLE_WIND], pal: TC_PAL },
  stool: { frames: [STOOL], pal: TC_PAL }, nest: { frames: [NEST], pal: TC_PAL }, cup: { frames: CUP, pal: TC_PAL },
  plate: { frames: PLATE, pal: TC_PAL }, knife: { frames: KNIFE, pal: TC_PAL }, bowl: { frames: BOWL, pal: { ...TC_PAL, E: TC_DYE[1], F: TC_DYE[2], G: TC_DYE[4] } },
  lantern: { frames: LANTERN, pal: TC_PAL }, low: { frames: NOTE_LOW, pal: TC_PAL }, high: { frames: NOTE_HIGH, pal: TC_PAL },
  cap: { frames: CAP, pal: TC_PAL },
  porch: { frames: PORCH, ring: false, pal: TC_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
// → { scene, porch, gale, cold, dust, lamp, snow }
function plan(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", small = smallHours(ctx), ph = ctx.phase;
  let scene;
  if (small) scene = "roost";
  else if (ctx.part === "lead") scene = ph === "night" ? "chosen" : "choose";
  else scene = ph === "dawn" ? "hen" : ph === "morning" ? "arrive" : ph === "afternoon" ? "contest" : ph === "dusk" ? "cup" : "shells";
  return {
    scene, day: ctx.part !== "lead", porch: wet, gale: windOf(ctx) >= 2, cold: ctx.band === "cold" || ctx.band === "freezing",
    dust: (ctx.family === "clear" || ctx.family === "partly") && windOf(ctx) < 2 && (ph === "morning" || ph === "afternoon"),
    lamp: lampsLit(ctx), snow: ctx.family === "snow",
  };
}

// ---- the yard: one decoration, drawn from its state
// The box, and where things stand in it (px; x from the box's left, the
// ground is its bottom). C: where the two eggs meet.
const BOX_W = 148, BOX_H = 64, INSET = 6, C = 72;
const TABLE_TOP = 14, PORCH_UNDER = 52, GLOW = 34; // the porch's eaves, px above the ground
const PL = { adultL: C - 42, adultR: C + 12, kidL: C - 40, kidR: C + 12, judge: C - 18, hen: BOX_W - 34 };
// A frame at (x, y) with its snow (sprite snow, or none) inside it, so the two move as one.
const snowed = (sp, snow, f, x, y, o) => {
  const html = frameHtml(sp, f, x, y, o);
  return snow ? `${html.slice(0, -"</div>".length)}${frameHtml(snow, f, 0, 0, { attrs: 'data-look="snow"', flip: o.flip })}</div>` : html;
};
// A player's picture: { who, pose, x }; an egg: { c (dye), f, x, y (from the ground), flip }.
function eggHtml(S, e, H, key) {
  const sp = S[`egg${e.c}`];
  return frameHtml(sp, e.f || E_LIE, e.x, H - e.y - sp.h, { attrs: `data-k="${key}" data-egg="${e.f || E_LIE}" data-dye="${e.c}"`, flip: e.flip, foot: true });
}
// The yard's pictures from back to front, each one element.
function yardParts(D, H, S) {
  const P = D.P, bare = P.snow && !P.porch, list = [];
  const add = (html) => list.push(html), at = (sp, x, y, o) => add(frameHtml(sp, (o && o.f) || 0, x, H - y - sp.h, o));
  // the lantern on the ground or the table, or hung from the porch's eaves
  const lampY = D.lampY || (P.porch ? PORCH_UNDER - S.lantern.h : 0);
  const lamp = () => at(S.lantern, D.lampX, lampY, { attrs: 'data-k="lantern"' });
  if (P.porch) at(S.porch, 0, 0, { attrs: 'data-k="porch"' });
  if (P.lamp) { add(steadyGlowHtml(GLOW, D.lampX + 7, H - 8 - lampY, { opacity: 0.8 })); if (!D.lampY) lamp(); }
  // the judge behind the table
  if (D.judge != null) add(snowed(S.judge, bare && S.judgeSnow, D.judge, PL.judge, H - S.judge.h - 6, { attrs: `data-k="judge" data-pose="${D.judge}"`, foot: true }));
  if (D.table != null) at(S.table, D.table, 0, { f: P.gale ? 1 : 0, attrs: 'data-k="table"' });
  if (P.lamp && D.lampY) lamp(); // on the table
  if (D.cupAt) { at(S.stool, D.cupAt[0] - 1, 0); if (!D.cupUp) at(S.cup, D.cupAt[0], 12, { attrs: 'data-k="cup"' }); }
  if (D.bowl) at(S.bowl, C - 18, TABLE_TOP - 2, { attrs: 'data-k="bowl"' });
  if (D.plate) at(S.plate, C - 16, TABLE_TOP - 2, { attrs: 'data-k="plate"' });
  if (D.basket != null) at(basketArt({ ribbon: null, eggs: TC_DYE }).basket, D.basketX, TABLE_TOP - 3, { f: D.basket, attrs: 'data-k="basket"' });
  if (D.pbox != null) at(S[`egg${D.pbox}`], D.pboxX, TABLE_TOP - 3, { f: E_BOXED, attrs: `data-k="pbox" data-egg="${E_BOXED}" data-dye="${D.pbox}"` });
  if (D.stool != null) at(S.stool, D.stool, 0);
  if (D.nest != null) at(S.nest, D.nest, 0, { attrs: 'data-k="nest"' });
  if (D.fresh != null) at(S.fresh, D.fresh, 4, { attrs: 'data-k="fresh"' });
  for (const key of ["left", "right"]) {
    const p = D[key];
    if (p) add(snowed(S[p.who], bare && S[`${p.who}Snow`], p.pose, p.x, H - S[p.who].h, { attrs: `data-k="${key}" data-who="${p.who}" data-pose="${p.pose}"`, flip: key === "right", foot: true }));
  }
  for (const [i, c] of (D.aside || []).entries()) at(S[`aside${c}`], C - 12 + i * 12, 0, { attrs: `data-k="aside${i}" data-dye="${c}"` });
  if (D.cupUp) at(S.cup, D.cupUp[0], D.cupUp[1], { attrs: 'data-k="cup"' });
  if (D.eggL) add(eggHtml(S, D.eggL, H, "eggL"));
  if (D.eggR) add(eggHtml(S, D.eggR, H, "eggR"));
  for (const [i, h] of (D.halves || []).entries()) at(S[`half${h.c}`], h.x, h.y, { f: h.f, attrs: `data-k="half${i}" data-half="1" data-dye="${h.c}"` });
  if (D.knife) at(S.knife, D.knife[0], D.knife[1], { attrs: 'data-k="knife"' });
  if (D.hen) add(snowed(S.hen, bare && S.henSnow, D.hen.f, D.hen.x, H - S.hen.h - (D.hen.y || 0), { attrs: `data-k="hen" data-pose="${D.hen.f}"`, foot: true, flip: D.hen.flip }));
  return list;
}
// Draw the yard into its box: a picture that stays as it was keeps its
// element, so what moves or glows is never cut short by a change beside it.
function drawYard(box) {
  const S = sprites(), D = box.data, list = yardParts(D, box.h, S), old = box.kept || new Map(), kept = new Map();
  for (const html of list) {
    let el = old.get(html);
    if (el) old.delete(html);
    else { const t = document.createElement("template"); t.innerHTML = html; el = t.content.firstChild; }
    kept.set(html, el);
  }
  for (const el of old.values()) el.remove();
  let next = box.el.firstChild;
  for (const el of kept.values()) {
    if (el === next) next = next.nextSibling;
    else box.el.insertBefore(el, next);
  }
  box.kept = kept;
  box.mouths = [];
  if (D.judge != null) box.mouths.push([box.x + PL.judge + 18, box.y + box.h - S.judge.h + 16]);
  for (const key of ["left", "right"]) {
    const p = D[key];
    if (p) box.mouths.push([box.x + p.x + (key === "right" ? S[p.who].w - 20 : 20), box.y + box.h - S[p.who].h + (isKid(p.who) ? 10 : 14)]);
  }
}
const EMPTY = { judge: null, table: null, cupAt: null, cupUp: null, bowl: false, plate: false, basket: null, pbox: null, basketX: C - 4, stool: null, nest: null, fresh: null, aside: null, left: null, right: null, eggL: null, eggR: null, knife: null, halves: null, hen: null, lampX: 0, lampY: 0, pboxX: 0 };
// The yard's decoration on a card with room for it, or null. One that lost its
// card (the cards changed) is given up and another card is looked for.
function yardFor(run) {
  if (run.tcYard && firstBox(run.tcYard)) return run.tcYard;
  if (run.tcYard) DECOR.remove(run.tcYard, false);
  run.tcYard = null;
  const c = pickCard(DECOR.forDecor(run.owner), BOX_W + 2 * INSET, { room: BOX_H });
  if (!c) return null;
  const d = run.decorate({
    id: "table", zone: "centre-top", at: 0.5, w: BOX_W, h: BOX_H, inset: INSET, sink: 2,
    data: { el: c.el, P: plan(run.ctx()), ...EMPTY },
    pick: (cards, k) => cards.filter((x) => x.el === k.data.el),
    draw: drawYard,
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
  if (firstBox(d)) return (run.tcYard = d);
  DECOR.remove(d, false);
  return null;
}
// Change the yard's data and draw the change in place.
const set = (d, o) => {
  if (!d || d.dead) return;
  Object.assign(d.data, o);
  if (DECOR.state === "shown") for (const b of boxesOf(d)) drawYard(b);
};
const part = (d, k) => { const b = firstBox(d); return b ? b.el.querySelector(`[data-k="${k}"]`) : null; };
const hop = (run, d, k, h = 6, delay = 0) => { const el = part(d, k); if (el) run.fx(el, [{ transform: "translateY(0)" }, { transform: `translateY(${-h}px)`, offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, delay, easing: "ease-out" }); };
const nudge = (run, d, k, dx) => { const el = part(d, k); if (el) run.fx(el, [{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)`, offset: 0.5 }, { transform: "translateX(0)" }], { duration: 280, easing: "ease-in-out" }); };
const comeIn = (run, d, k) => { const el = part(d, k); if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 450 }); };
const chips = (run, d, x, y, colour, n = 5) => { const b = firstBox(d); if (b) puff(run, b.x + x, b.y + b.h - y, { parent: d.g, n, spread: 18, colour }); };
// A note floating up from (x, y above the ground), over the yard, not in it;
// it stays below the porch's roof, or the top of the yard's box. It never
// changes size and only fades in its last third, so it can be read.
const note = (run, d, sp, x, y, o = {}) => {
  const b = firstBox(d), top = (d.data.P.porch ? PORCH_UNDER : BOX_H) - sp.h;
  if (!b) return;
  const y0 = Math.min(y, top), up = Math.min(o.up || 12, top - y0);
  const el = frameEl(sp, 0, b.x + x - sp.w / 2, b.y + b.h - y0 - sp.h), at = (k) => `translate(${Math.round((o.dx || 0) * k)}px,${-Math.round(up * k)}px)`;
  d.g.appendChild(el);
  run.fx(el, [{ transform: at(0), opacity: 0 }, { transform: at(0.12), opacity: 1, offset: 0.12 }, { transform: at(0.67), opacity: 1, offset: 0.67 }, { transform: at(1), opacity: 0 }], { duration: o.ms || 1000, fill: "both" })
    .finished.then(() => el.remove(), () => el.remove());
};
// The sleeping hen for ms: she breathes, slowly.
async function snooze(run, d, ms) {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    const el = part(d, "hen");
    if (el) run.fx(el, [{ transform: "scaleY(1)" }, { transform: "scaleY(1.07)" }, { transform: "scaleY(1)" }], { duration: 2200, easing: "ease-in-out" });
    if (!(await run.sleep(2400))) return false;
  }
  return true;
}
// Breath in a frost and sweat in the heat from whoever stands in the yard.
async function ambient(run, ctx, d, st) {
  const look = LOOKS.of(ctx);
  if (!look.breath && !look.sweat) return;
  while ((await run.sleep(800 + Math.random() * 600)) && st.on) {
    const b = firstBox(d), list = b && b.mouths;
    if (!list || !list.length) continue;
    const [x, y] = list[Math.floor(Math.random() * list.length)];
    if (look.breath) breath(run, x, y, { parent: d.g });
    else sweat(run, x, y - 6, { parent: d.g });
  }
}
// The hen's own life beside the table: a dust bath in the sun, ruffled in the
// wind, else a peck now and then. Runs while st.on.
async function henLife(run, d, st) {
  const P = d.data.P;
  while ((await run.sleep(900)) && st.on) {
    const h = d.data.hen;
    if (!h || h.f === H_SLEEP) continue;
    if (P.dust) {
      set(d, { hen: { ...h, f: H_BATH } });
      for (let i = 0; i < 3 && st.on; i++) {
        nudge(run, d, "hen", 3);
        chips(run, d, h.x + 14, 4, "#b89a6a", 5);
        if (!(await run.sleep(500))) return;
      }
      if (!st.on) return;
      set(d, { hen: { ...d.data.hen, f: H_STAND } });
    } else if (P.gale) {
      set(d, { hen: { ...h, f: h.f === H_RUFFLE ? H_STAND : H_RUFFLE } });
    } else if (Math.random() < 0.6) {
      set(d, { hen: { ...h, f: h.f === H_PECK ? H_STAND : H_PECK } });
    }
  }
}

// ---- the players and their eggs
// Each player's one egg (a dye), the same on both days. The man's is the
// trusted egg: kept on the Saturday, whole to the end of the contest, cut in
// two at dusk. The girl's wins the children's class.
const EGG_OF = { man: 0, woman: 1, uncle: 2, girl: 3, boy: 4 };
const HERO = "man", TRUSTED = EGG_OF[HERO], CHILD = "girl";
// The bouts of a sequence: { win, lose, side (the winner's: 0 left, 1 right) }.
// The sides and the order of the challengers take turns, the winners do not.
function bouts(turn) {
  const side = turn > 0 ? 0 : 1, foes = turn > 0 ? ["woman", "uncle"] : ["uncle", "woman"];
  return [...foes.map((lose) => ({ win: HERO, lose, side })), { win: CHILD, lose: "boy", side }];
}
// The eggs he tries the day before, in turn: three dull ones, then the trusted one.
const tried = (turn) => [...(turn > 0 ? [1, 4, 2] : [5, 2, 3]), TRUSTED];
// The player on a side, holding an egg out (the hand's height is the egg's).
const player = (who, side, pose = HOLD) => ({ who, pose, x: side ? (isKid(who) ? PL.kidR : PL.adultR) : isKid(who) ? PL.kidL : PL.adultL });
// The egg in a player's outstretched hand; apart: px short of meeting.
const held = (who, side, apart = 0, f = E_HELD) => ({ c: EGG_OF[who], f, flip: !!side, x: side ? C - 6 + apart : C - 16 - apart, y: isKid(who) ? 10 : 12 });
// The egg in both hands up by the chin (warming it).
const cupped = (who, side) => ({ c: EGG_OF[who], f: E_UPRIGHT, flip: !!side, x: side ? C + 1 : C - 23, y: isKid(who) ? 11 : 17 });

// One bout ({ win, lose, side }): the two eggs brought together, three taps,
// the loser's cracks. → false once halted.
async function bout(run, d, { win, lose, side }) {
  const P = d.data.P, other = 1 - side, key = ["left", "right"], egg = ["eggL", "eggR"], now = key.map((k) => d.data[k] && d.data[k].who);
  const both = (w, l) => ({ [key[side]]: w[0], [egg[side]]: w[1], [key[other]]: l[0], [egg[other]]: l[1] });
  set(d, { judge: J_STAND, ...both([player(win, side, STAND), null], [player(lose, other, STAND), null]) });
  if (now[side] !== win) comeIn(run, d, key[side]);
  if (now[other] !== lose) comeIn(run, d, key[other]);
  if (!(await run.sleep(600))) return false;
  if (P.cold) {
    set(d, both([player(win, side, WARM), cupped(win, side)], [player(lose, other, WARM), cupped(lose, other)]));
    if (!(await run.sleep(1300))) return false;
  }
  set(d, both([player(win, side), held(win, side, 8)], [player(lose, other), held(lose, other, 8)]));
  if (!(await run.sleep(500))) return false;
  set(d, { judge: P.gale ? J_GALE : J_LOOK, [egg[side]]: held(win, side), [egg[other]]: held(lose, other) });
  if (!(await run.sleep(700))) return false;
  for (let i = 0; i < 3; i++) {
    nudge(run, d, "eggL", -5);
    nudge(run, d, "eggR", 5);
    if (!(await run.sleep(420))) return false;
    chips(run, d, C, 19, "#fff3b0", i === 2 ? 8 : 3);
  }
  set(d, { [egg[other]]: held(lose, other, 0, E_SPLIT) });
  chips(run, d, C + (other ? 6 : -6), 18, TC_DYE[EGG_OF[lose]], 6);
  if (!(await run.sleep(1000))) return false;
  // the winner hops, the loser shrugs and smiles
  set(d, { judge: J_SMILE, ...both([player(win, side), held(win, side, 6)], [player(lose, other, SHRUG), null]) });
  note(run, d, sprites().high, side ? C + 54 : C - 54, 36, { up: 10, ms: 1000 }); // beside him, clear of the faces
  hop(run, d, key[side], 7);
  hop(run, d, egg[side], 7);
  return run.sleep(1300);
}

// ---- the scenes
// The hen asleep by the eggs: the basket the day before, the boxed egg on the day.
async function roost(run, ctx, p, d) {
  set(d, { table: C - 62, basket: p.day ? null : BASKET_FULL, basketX: C - 44, pbox: p.day ? TRUSTED : null, pboxX: C - 40, nest: C + 14, hen: { f: H_SLEEP, x: C + 12, y: 4 }, lampX: BOX_W - 18 });
  await snooze(run, d, 12000);
}
// The day before: tapping eggs on his teeth, one after another, until one rings high.
async function choose(run, ctx, p, d) {
  const st = { on: true }, eggs = tried(run.tcSide);
  const seat = PL.adultL - 2, who = HERO, sit = (pose) => ({ who, pose, x: seat });
  set(d, { table: C - 30, stool: seat + 6, basket: BASKET_FULL, basketX: C - 14, pboxX: C + 12, left: sit(SIT), hen: { f: H_STAND, x: PL.hen }, aside: [], lampX: 4 });
  ambient(run, ctx, d, st);
  henLife(run, d, st);
  try {
    if (!(await run.sleep(1200))) return;
    for (const [i, c] of eggs.entries()) {
      const good = c === TRUSTED;
      set(d, { left: sit(SIT_HOLD), eggL: { c, f: E_HELD, x: seat + 22, y: 12 }, basket: BASKET_FULL - i - 1 });
      if (!(await run.sleep(600))) return;
      if (p.cold && !i) {
        set(d, { left: sit(SIT_MOUTH), eggL: { c, f: E_UPRIGHT, x: seat + 19, y: 15 } });
        if (!(await run.sleep(1100))) return;
      }
      set(d, { left: sit(SIT_MOUTH), eggL: { c, f: E_HELD, x: seat + 16, y: 17, flip: true } });
      for (let k = 0; k < 2; k++) {
        nudge(run, d, "eggL", -3);
        // a dull one gives a single low note, the good one two high ones, side by side
        if (good || !k) note(run, d, sprites()[good ? "high" : "low"], seat + 46 + k * 26, good ? 38 : 34, { up: good ? 10 : 6, ms: good ? 1500 : 1100, dx: 4 });
        if (!(await run.sleep(420))) return;
      }
      if (!(await run.sleep(500))) return;
      if (good) break;
      set(d, { left: sit(SIT_HOLD), eggL: null, aside: eggs.slice(0, i + 1) });
      comeIn(run, d, `aside${i}`);
      if (!(await run.sleep(400))) return;
    }
    // the one: held up, then into its padded box
    set(d, { left: sit(SIT_HOLD), eggL: { c: TRUSTED, f: E_UPRIGHT, x: seat + 23, y: 15 } });
    hop(run, d, "left", 4);
    hop(run, d, "eggL", 4);
    hop(run, d, "hen", 6, 200);
    if (!(await run.sleep(1500))) return;
    set(d, { left: sit(SIT), eggL: null, pbox: TRUSTED });
    comeIn(run, d, "pbox");
    await run.sleep(2000);
  } finally {
    st.on = false;
  }
}
// The evening before: the one egg by the lamp, laid in its box; the hen asleep.
async function chosen(run, ctx, p, d) {
  const st = { on: true }, seat = PL.adultL - 2, who = HERO;
  set(d, { table: C - 30, stool: seat + 6, left: { who, pose: SIT_HOLD, x: seat }, eggL: { c: TRUSTED, f: E_UPRIGHT, x: seat + 23, y: 15 }, hen: { f: H_SLEEP, x: PL.hen }, pboxX: C - 8, lampX: C + 17, lampY: TABLE_TOP - 1 });
  ambient(run, ctx, d, st);
  try {
    const z = snooze(run, d, 11000);
    if (!(await run.sleep(3500))) return;
    set(d, { left: { who, pose: SIT, x: seat }, eggL: null, pbox: TRUSTED });
    comeIn(run, d, "pbox");
    await z;
  } finally {
    st.on = false;
  }
}
// Dawn: the hen gets up from her nest beside one fresh egg.
async function henScene(run, ctx, p, d) {
  const nx = C - 2, x = nx + 34;
  set(d, { table: C - 66, pbox: TRUSTED, pboxX: C - 40, nest: nx, hen: { f: H_SLEEP, x: nx - 2, y: 4 }, lampX: C - 62, lampY: TABLE_TOP - 1 });
  if (!(await run.sleep(2000))) return;
  set(d, { hen: { f: H_STAND, x: nx - 2, y: 5 } });
  hop(run, d, "hen", 5);
  if (!(await run.sleep(900))) return;
  set(d, { hen: { f: H_STAND, x, y: 0 }, fresh: nx + 8 });
  hop(run, d, "hen", 10);
  comeIn(run, d, "fresh");
  if (!(await run.sleep(1400))) return;
  for (let i = 0; i < 2; i++) {
    set(d, { hen: { f: H_PECK, x, y: 0 } });
    if (!(await run.sleep(600))) return;
    set(d, { hen: { f: p.gale ? H_RUFFLE : H_STAND, x, y: 0 } });
    hop(run, d, "hen", 6);
    if (!(await run.sleep(1100))) return;
  }
  await run.sleep(1500);
}
// What stands in the yard on contest day.
const yard = (d, o = {}) => set(d, { ...EMPTY, table: C - 32, cupAt: [18], judge: J_STAND, hen: { f: H_STAND, x: PL.hen }, lampX: 4, ...o });
// A walker dressed for the weather, one egg in the hand or in a padded box;
// in the rain it travels under a hat. o.glow: a glow of its own at night and in fog.
const walkerDress = (run, look, who, boxed, o = {}) => (el) => {
  const S = sprites(), ex = isKid(who) ? 16 : 18, ey = isKid(who) ? 8 : 12;
  LOOKS.dress(run, el, look, { strips: { snow: S[`${who}Snow`] }, glow: o.glow, mouth: [8, isKid(who) ? 10 : 14] });
  const egg = wearFrame(el, S[`egg${EGG_OF[who]}`], ex, ey, "egg", boxed ? E_BOXED : E_UPRIGHT);
  egg.dataset.dye = EGG_OF[who];
  if (look.acc === "umbrella") wearFrame(el, S.cap, ex - 2, ey - 6, "cap");
};
// The egg of a player who has just come to the table, where the walker had it.
const brought = (who, side, boxed) => ({ c: EGG_OF[who], f: boxed ? E_BOXED : E_UPRIGHT, flip: !!side, x: side ? PL.adultR - 10 : PL.adultL + 18, y: 12 });
// The egg against the teeth of a player standing at the table.
const atTeeth = (who, side) => ({ c: EGG_OF[who], f: E_HELD, flip: !side, x: side ? PL.adultR - 8 : PL.adultL + 16, y: 19 });
// The hen leaps to x, over the ground, facing o.flip's way.
const leap = (run, d, x, flip) => {
  const h = d.data.hen;
  if (!h) return;
  set(d, { hen: { ...h, f: H_STAND, x, flip } });
  const el = part(d, "hen"), dx = h.x - x;
  if (el) run.fx(el, [{ transform: `translate(${dx}px,0px)` }, { transform: `translate(${dx / 2}px,-12px)`, offset: 0.5 }, { transform: "translate(0px,0px)" }], { duration: 480, easing: "ease-in-out" });
};
// A player walks in over the cards from his own side and stays at the table;
// the hen on the right gets out of his way, to the front of the table and back.
// → false once a scroll or the window's end stopped him.
async function walkIn(run, ctx, d, who, side, boxed) {
  const look = LOOKS.of(ctx), box = firstBox(d), sp = sprites()[who], at = player(who, side);
  let there = false;
  if (side) leap(run, d, C - 10, true);
  const stay = () => { there = true; if (side) leap(run, d, PL.hen, false); set(d, { judge: J_SMILE, [side ? "right" : "left"]: at, [side ? "eggR" : "eggL"]: brought(who, side, boxed) }); };
  const r = box && (await eggVisit(run, {
    sprite: sp, name: "player", side: side ? -1 : 1, speed: 55 * (look.hurry ? LOOKS.HURRY : 1), frames: { walk: 4, jump: 4, stand: HOLD, slip: 5 }, look, reach: 0, dress: walkerDress(run, look, who, boxed),
  }, [{ el: box.card.el, x: box.x + at.x + sp.w / 2 }], async (t, a, V) => {
    V.pose(a, HOLD, side ? -1 : 1);
    if (!(await V.wait(150))) return false;
    stay(); // the yard's own picture of him takes over where he stands
    return false;
  }));
  if (!r && !run.dead) {
    // no way over the cards to this one: he comes to the table from nowhere
    stay();
    comeIn(run, d, side ? "right" : "left");
    comeIn(run, d, side ? "eggR" : "eggL");
  }
  if (!there) return false;
  hop(run, d, "judge", 3);
  if (!(await run.sleep(1200))) return false;
  set(d, { judge: J_STAND });
  return true;
}
// Morning: the first two players arrive with one egg each, and stay; the
// second taps his once on his teeth, as players do when they choose one (the
// day before may be hidden by another holiday's main day).
async function arrive(run, ctx, p, d) {
  const st = { on: true }, b = bouts(run.tcSide)[0];
  yard(d);
  ambient(run, ctx, d, st);
  henLife(run, d, st);
  try {
    if (!(await run.sleep(900)) || !(await run.settle(1500))) return;
    if (!(await walkIn(run, ctx, d, b.win, b.side, true))) return;
    if (!(await walkIn(run, ctx, d, b.lose, 1 - b.side, false))) return;
    const k2 = b.side ? "left" : "right", e2 = b.side ? "eggL" : "eggR", side2 = 1 - b.side, had = [d.data[k2], d.data[e2]];
    set(d, { [k2]: player(b.lose, side2, MOUTH), [e2]: atTeeth(b.lose, side2) });
    if (!(await run.sleep(450))) return;
    nudge(run, d, e2, side2 ? 3 : -3);
    note(run, d, sprites().high, side2 ? C + 54 : C - 54, 36, { up: 10, ms: 1300 });
    if (!(await run.sleep(1200))) return;
    set(d, { judge: J_SMILE, [k2]: had[0], [e2]: had[1] });
    for (const [k, delay] of [["left", 0], ["eggL", 0], ["right", 180], ["eggR", 180]]) hop(run, d, k, 4, delay);
    await run.sleep(1800);
  } finally {
    st.on = false;
  }
}
// Afternoon: the knock-out rounds, then the children's class.
async function contest(run, ctx, p, d) {
  const st = { on: true };
  yard(d);
  ambient(run, ctx, d, st);
  henLife(run, d, st);
  try {
    for (const b of bouts(run.tcSide)) if (!(await bout(run, d, b))) return;
    await run.sleep(900);
  } finally {
    st.on = false;
  }
}
// Dusk: the cup, then the winning egg cut in two for champion and judge.
async function cupScene(run, ctx, p, d) {
  const st = { on: true }, c = TRUSTED, S = sprites();
  const champ = (pose) => player(HERO, 0, pose), kid = (pose) => ({ ...player(CHILD, 1, pose), x: PL.kidR + 4 });
  const lifted = [PL.adultL + 12, p.porch ? 33 : 37], egg = { c, f: E_LIE, x: C - 9, y: TABLE_TOP - 4 }, half = { c, f: 1, x: C + 2, y: 11 };
  yard(d, { judge: J_SMILE, left: champ(UP), right: kid(UP), cupUp: lifted, plate: true, eggL: egg, eggR: { c: EGG_OF[CHILD], f: E_UPRIGHT, x: PL.kidR - 1, y: 29 } });
  ambient(run, ctx, d, st);
  henLife(run, d, st);
  try {
    for (let i = 0; i < 3; i++) {
      const h = p.porch ? 1 : 5;
      hop(run, d, "cup", h);
      hop(run, d, "left", h);
      hop(run, d, "right", 7, 150);
      hop(run, d, "eggR", 7, 150);
      if (!(await run.sleep(900))) return;
    }
    // the cup goes down; the judge holds the table knife over the egg, then cuts
    set(d, { left: champ(STAND), right: kid(STAND), cupUp: null, eggR: null, judge: J_KNIFE, knife: [C - 5, 23] });
    if (!(await run.sleep(1200))) return;
    set(d, { judge: J_THROUGH, knife: [C - 11, 16] });
    if (!(await run.sleep(600))) return;
    // two halves on the plate, the knife put away
    set(d, { eggL: null, judge: J_STAND, knife: null, halves: [{ c, x: C - 16, y: 11 }, half] });
    chips(run, d, C, 22, "#f2c443", 5);
    if (!(await run.sleep(1500))) return;
    set(d, { left: champ(HOLD), halves: [{ c, x: PL.adultL + 22, y: 14 }, half] });
    if (!(await run.sleep(900))) return;
    set(d, { judge: J_TASTE, left: champ(MOUTH), halves: [{ c, x: PL.adultL + 20, y: 21 }, { c, x: C + 4, y: 26 }] });
    if (!(await run.sleep(1500))) return;
    set(d, { judge: J_SMILE, left: champ(STAND), halves: null });
    hop(run, d, "judge", 4);
    hop(run, d, "left", 4, 120);
    if (!(await run.sleep(1500))) return;
    set(d, { left: champ(UP), cupUp: lifted });
    await run.sleep(2000);
  } finally {
    st.on = false;
  }
}
// Evening: the shells in a bowl, the hen asleep.
async function shells(run, ctx, p, d) {
  yard(d, { judge: null, cupAt: null, bowl: true, hen: { f: H_SLEEP, x: PL.hen }, lampX: C - 58 });
  await snooze(run, d, 13000);
}
const SCENES = { roost, choose, chosen, hen: henScene, arrive, contest, cup: cupScene, shells };

// ---- one sequence
async function tucanijada(run, ctx) {
  run.tcSide = -(run.tcSide || -1); // the sides take turns
  if (!(await run.settle(1500))) return;
  const p = plan(ctx), d = yardFor(run);
  if (!d) {
    // no card for the yard: the player walks past with his egg
    const look = LOOKS.of(ctx);
    await cardPass(run, { sprite: sprites()[HERO], name: "player", side: run.tcSide, look, speed: 55, frames: { walk: 4, jump: 4, slip: 5 }, dress: walkerDress(run, look, HERO, false, { glow: 70 }) });
    return;
  }
  set(d, { ...EMPTY, P: p });
  await SCENES[p.scene](run, ctx, p, d);
}

defineSeason({
  id: "tucanijada-rs",
  name: "Tucanijada",
  since: "0.3.4",
  aka: ["Туцанијада"],
  cultures: ["serbia"],
  region: "Banat",
  date: DATE.orthodoxEaster(0),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: tucanijada,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the contest table", id: "table", min: 1 },
  },
  internals: {
    ART, TC_DYE, ADULT, WOMAN, BOY, GIRL, JUDGE, HEN, EGG_FRAMES, WHO, dressed, plan, sprites, yardParts, EMPTY, SCENES, PL, C, BOX_W, BOX_H, INSET, PORCH_UNDER, player, held, bouts, tried, EGG_OF, HERO, TRUSTED, CHILD,
    HOLD, WARM, SHRUG, UP, MOUTH, SIT_MOUTH, J_STAND, J_LOOK, J_GALE, J_SMILE, J_KNIFE, J_THROUGH, J_TASTE, H_STAND, H_PECK, H_SLEEP, H_BATH, H_RUFFLE, E_LIE, E_BROKE, E_BOXED, E_STAND, E_HELD, E_SPLIT, E_UPRIGHT, BOWL, GLOW, atTeeth,
  },
});
} // end of the show's own code
}
