// Skyfolk 0.3.5, show file "easter-gb": built from src/seasons/easter-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "easter-gb";
export const helpers = ["diary","eggs","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, HALVES, LOOKS, PAL, basketArt, blank, blankFirst, breath, castPass, defineSeason, diaryMark, diaryOf, dots, evening, firstBox, follow, fr, frameEl, frameHtml, inHand, lazyArt, line, mirror, out, propLive, propSet, puff, px, setFrame, smallHours, snowTop, stamp, sweat, tint, upperCards, wearFrame, westernEaster } = K;
{ // the show's own code
// easter-gb: Easter in the United Kingdom, Good Friday to Easter Monday (Good Friday: a quiet table with hot cross buns, one split, toasted and eaten; Saturday: eggs wrapped in onion skins come gold from the pot into a bowl; Easter Sunday: chocolate eggs in foil are given and eaten and a child finds eggs in a garden; Easter Monday: children roll decorated eggs down a grassy slope with a crowd along it)
//
// Cards are a kitchen table, a garden and a hill. Only what the sources
// record (their ids in the show's research notes): the hot cross bun on Good
// Friday (s8, s82), split, toasted and buttered (the toasting from s82 only);
// pace eggs wrapped in onion skins and boiled until mottled gold (s9, s10,
// s95); chocolate eggs in gold or coloured foil given and eaten (s10, s84);
// eggs hidden in a garden for children (s84 only); eggs rolled down a grassy
// slope on Easter Monday (s9, s95, s96), with a small crowd in poor weather
// and the biggest in sunshine (s96 only). The show's own, not the sources':
// who sits at the table, the toaster, the Saturday as the day of the onion
// skin eggs, the still Saturday itself, the parts of the day, the other
// weather. The cross is drawn only as the mark on the bun. No church, no
// flags, no rabbit in clothes, no dish of lamb, no play.
//
// The story, by day and phase (plan() decides; the unit tests pin it down).
// The day of the lead-up is read from the days to go, so a shorter lead-up
// (GB_PARTS) needs no other change here: two days to go is Good Friday, one
// is the Saturday. The first line above, the about file's days and the link
// list name both days and have to follow by hand.
//   Good Friday: in the small hours the table with the buns, nobody; in the
//     afternoon the quietest scene: someone sits, splits a bun and eats it,
//     the toaster unused; else someone sits, takes a bun, splits it, toasts
//     the halves, butters them and eats them.
//   Saturday: in the small hours the pot and the empty bowl; else one egg a
//     sequence: wrapped, lowered into the pot, set gold in the bowl, nothing
//     thrown; four there (no raw one left), someone sits by them.
//   Easter Sunday: in the small hours the foil eggs stand on the table; at
//     dawn, dusk and night a grown-up gives a child a chocolate egg, which
//     it unwraps and eats; in the morning and afternoon the same first, then
//     a child finds three eggs in a garden, then the giving again.
//   Easter Monday: in the small hours the hill; by day two children roll
//     eggs down it and run after them, a crowd along the slope; in the
//     evening a child picks two eggs out of the grass at the foot, and once
//     both are picked it stands with them on the crest.
// The date keeps what it has seen (eggs boiled, the first gift, the garden
// eggs found, the eggs picked in the evening), marked the moment it happens:
// nothing goes back. A hunt or an evening with no room on its card is marked
// too, so that the day goes on. When the date changes inside a window, the
// table is laid for the new day and what the old day alone had leaves.
// Weather: LOOKS on the people (umbrellas, snow on heads, lantern glow at
// night and in fog, a hurry in storms, breath in a frost, sweat in the
// heat); the crowd on the hill is small in rain, storm, snow and fog, and
// biggest in sunshine; in snow the grass is white on top. At the table
// everyone is indoors.

// Lead-up and afterglow, in one place: both lead-up days, Good Friday and
// the Saturday, kept (the maintainer, December 2026).
const GB_PARTS = { lead: { days: 2 }, after: { days: 0 } };

// ---- art
const GB_PAL = {
  ...PAL,
  h: "#dba160", x: "#3c8c8c", z: "#4a4f63", t: "#c99a63", c: "#eee6d2", i: "#c9ced4", j: "#8b939b", q: "#f3dca4",
  g: "#e8b83a", m: "#b4761f", p: "#a9713c", e: "#5a9e3e", f: "#8cc152", v: "#7a4fb0", B: "#9a5320", C: "#5b341c",
  K: "#8a5230", V: "#54327f", D: "#b59be0", R: "#f2958c", U: "#1d3f7d", W: "#86aee6",
}; // K milk chocolate, C its shade and currants; v V D purple foil, its shade and light, R red's light, U W blue's shade and light; h bun top light, B bun crust, q crumb, t toast, raw egg and cloth edge, c cloth and plate shade, i j steel and its shade, g gold, m its mottle, p onion skin, e grass, f young grass, x z a jumper and trousers

// The adult, 12 × 16, facing right: H hair, J jumper, L trousers, B shoes.
// Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7 (arm out), sit 8, eat 9
// (sitting, hand at the mouth), sit-reach 10 (sitting, arm out to the table).
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...LLLLLL...", "...LLLLLL..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"], A_STAND, A_STAND,
];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 6: "..JJJJJJJJss", 7: "..JJJJJJJ..." }];
const A_SITTING = (arm, face = {}) => [".".repeat(12), ".".repeat(12), ...fr(A_TOP.slice(0, 5), face), "...JJJJJJ...", "..JJJJJJJJ..", ...arm, "...LLLLLLLL.", "...LLLLLLLL.", ".........LL.", ".........LL.", ".........BBB"];
const ADULT = [
  ...A_ARMS.map((a, i) => [...fr(A_TOP, a), ...A_LEGS[i]]),
  A_SITTING(["..JJJJJJJs..", "...JJJJJJ..."]),
  A_SITTING(["..JJJJJJJJ..", "...JJJJJJ..."], { 4: "....ssssss.." }),
  A_SITTING(["..JJJJJJJJss", "...JJJJJJ..."]),
];
// The child, 10 × 13. Frames: walk 0–3, jump 4, slip 5, stand 6, stoop 7,
// hold 8 (arms forward), eat 9 (hand at the mouth).
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hssssk..", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const K_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["....LLL...", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], K_STAND, K_STAND, K_STAND, K_STAND,
];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.JJJJJJ.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 6: "..JJJJJJJ.", 7: "..JJJJJJ.s", 8: "...JJJJ..s" }, { 6: "..JJJJJJJJ", 7: "..JJJJJJss", 8: "..JJJJJ..." }, { 4: "...sssssss", 5: "..JJJJJJJ.", 6: "..JJJJJJJ.", 7: "..JJJJJJ.." }];
const KID = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...K_LEGS[i]]);
const PEOPLE = {
  grownup: [ADULT, { H: "a", J: "x", L: "z", B: "k" }],
  kidRed: [KID, { H: "a", J: "r", L: "z", B: "k" }],
  kidBlue: [KID, { H: "y", J: "v", L: "z", B: "k" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const STAND = 6, A_REACH = 7, A_SIT = 8, A_EAT = 9, A_OUT = 10, JUMP = 4, STOOP = 7, HOLD = 8, EAT = 9;

// The hot cross bun, 11 × 6: a glossy brown crust, currants (C), the pale
// cross (c) over the top. The big plate holds two, one on the other.
const BUN = [
  "...BBcBB...",
  ".BhhBcBCBB.",
  "BhBBBcBBBBB",
  "ccccccccccc",
  "BBCBBcBBCBB",
  ".BBBBcBBBB.",
];
// Its halves, 11 wide: the bottom half cut side up, the top with the cross;
// then both toasted (golden) and buttered.
const HALF_BASE = [".qqqqqqqqq.", "BqCqqqqqCqB", ".BBBBBBBBB."];
const HALF_TOP = ["..hBBcBB...", ".hBBBcBBBB.", "ccccccccccc", ".BBBBcBBBB."];
const HALF_TOASTED = [".ttttmtttt.", "BtCtmtttCtB", ".BBBBBBBBB."];
const HALF_BUTTERED = [".tttyyytt..", "BtCtyyytCtB", ".BBBBBBBBB."];
const HALVES = [stamp(stamp(blank(22, 4), HALF_BASE, 0, 1), HALF_TOP, 11, 0), stamp(stamp(blank(22, 4), HALF_TOASTED, 0, 1), HALF_TOASTED, 11, 1), stamp(stamp(blank(22, 4), HALF_BUTTERED, 0, 1), HALF_BUTTERED, 11, 1)];
// The bun as it opens, 11 × 8: the top lifted off the crumb.
const OPEN = stamp(stamp(blank(11, 8), HALF_TOP, 0, 0), HALF_BASE, 0, 5);
// One half in the hand: 7 × 4, buttered, or plain (a bun not toasted).
const BITE = [[".yyyyy.", "ttyytCt", "BBBBBBB", "......."], [".qqqqq.", "qqCqqqq", "BBBBBBB", "......."]];
const PLATE = ["nnnnnnnnnnnnn", ".ccccccccccc."];
const ink = (g) => g.map((r) => r.replace(/[^.]/g, "o"));
// two buns, a dark edge between them so they read as two
const PILE = stamp(stamp(stamp(blank(12, 11), BUN, 0, 5), ink(BUN), 1, 1), BUN, 1, 0);
// The toaster, 12 × 11: 0 empty, 1 the halves down in it, 2 popped up toasted.
const TOASTER_BODY = [".iiiiiiiiii.", "ijkkiiikkjii", "iiiiiiiiiiki", "injiiiiiiiii", "iiiiiiiiiiii", "iiiiiiiiiiii", ".kk......kk."];
const TOASTER = [
  stamp(blank(12, 11), TOASTER_BODY, 0, 4),
  stamp(stamp(blank(12, 11), ["qq...qq", "BB...BB"], 2, 3), TOASTER_BODY, 0, 4),
  stamp(stamp(blank(12, 11), ["tt...tt", "tt...tt", "BB...BB", "BB...BB"], 2, 0), TOASTER_BODY, 0, 4),
];
// Eggs 6 × 7: brown raw, wrapped in onion skins, mottled gold.
const EGG_RAW = ["..tt..", ".tqtt.", ".tqtt.", "tttttt", "tttttl", "tttttl", ".ttll."];
const EGG_WRAP = ["..pa..", ".pppa.", ".appp.", "pppapp", "pappap", "appppa", ".papp."];
const EGG_GOLD = ["..gg..", ".gqgm.", ".gqgg.", "mggggg", "ggmggm", "gggmgg", ".mggm."];
// The raw eggs waiting on the cloth, 19 × 7: none, one or two, apart, and a
// low heap of loose onion skins beside them.
const SKINS = [".a..p", "pppap", "apppa"];
const RAWS = [0, 1, 2].map((n) => (n ? stamp([0, 7].slice(2 - n).reduce((g, x) => stamp(g, EGG_RAW, x, 0), blank(19, 7)), SKINS, 14, 4) : blank(19, 7)));
// The pot on its ring, 14 × 6, and the steam over it while it boils, 12 × 6 (no outline).
const POT = ["iiiiiiiiiiii..", "jiiiiiiiiijkkk", "jiiiiiiiiij...", "jjiiiiiiijj...", ".jjjjjjjjj....", "kkkkkkkkkkkk.."];
const STEAM = [["..j.....j...", ".j.....j....", "..j.....j...", "...j.....j..", "..j.....j...", ".j.....j...."], [".j.....j....", "..j.....j...", "...j.....j..", "..j.....j...", ".j.....j....", "..j.....j..."]];
// The bowl, 14 × 11, with 0 to 4 gold eggs in it (the back ones first),
// each with its own dark edge.
const BOWL_FRONT = ["uvvvvvvvvvvvvu", ".uvvvvvvvvvvu.", "..uvvvvvvvvu..", "...uuuuuuuu..."];
const BOWL_AT = [[4, 0], [0, 2], [8, 2], [4, 4]];
const edged = (g, e, x, y) => stamp([[-1, 0], [1, 0], [0, -1]].reduce((q, [dx, dy]) => stamp(q, ink(e), x + dx, y + dy), g), e, x, y);
const BOWL = [0, 1, 2, 3, 4].map((n) => stamp(BOWL_AT.slice(0, n).reduce((g, [x, y]) => edged(g, EGG_GOLD, x, y), blank(14, 11)), BOWL_FRONT, 0, 7));
// Chocolate eggs, 8 × 10. Frames: 0–3 whole in crinkled foil (gold, purple,
// red, blue), 4–7 half unwrapped, the foil's edge torn, 8 the chocolate, 9
// a bite out of its right side, 10 half eaten, 11 a last piece.
const FOIL = ["...XX...", "..ZXXY..", ".XnZXXY.", ".ZnXYXX.", "XXZXXYXY", "XYXZXXYX", "XXYXXZXY", "YXXYXXYX", ".YXXYXY.", "..YXYY.."];
const CHOC = ["...KK...", "..KlKK..", ".KlKKKC.", ".KlKKKC.", "KKKKKKKC", "KKKKKKKC", "KKKKKKKC", "KKKKKKCC", ".KKKKCC.", "..CCCC.."];
const HALFWAY = [...CHOC.slice(0, 4), "XKKKKKKX", "ZXKXKXXY", ...FOIL.slice(6)];
const BITTEN = fr(CHOC, { 1: "..KlC...", 2: ".KlC....", 3: ".KlKC...", 4: "KKKC....", 5: "KKKKC..C" });
const HALF_EATEN = [...blank(8, 4), "KC......", "KKC.....", "KKKC..C.", "KKKKCKCC", ".KKKKCC.", "..CCCC.."];
const SCRAP = [...blank(8, 6), "...KKC..", "..KKKKC.", "...CCC..", "........"];
const FOIL_INKS = [{ X: "g", Y: "m", Z: "q" }, { X: "v", Y: "V", Z: "D" }, { X: "r", Y: "d", Z: "R" }, { X: "u", Y: "U", Z: "W" }];
const CHOCEGGS = [...FOIL_INKS.flatMap((ink) => tint([FOIL], ink)), ...FOIL_INKS.flatMap((ink) => tint([HALFWAY], { ...ink, K: "K", C: "C" })), CHOC, BITTEN, HALF_EATEN, SCRAP];
const HALF_AT = 4, CHOC_AT = 8, BITTEN_AT = 9, HALF_EATEN_AT = 10, SCRAP_AT = 11;
// The table, 62 × 14 art: a chair at the left, a cloth.
const TABLE_W = 62, TABLE_TOP = 7;
const TABLE = (() => {
  let g = blank(TABLE_W, 14);
  g = stamp(g, ["b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b"], 1, 2);
  g = stamp(g, ["bbbbbbbb", "b......b", "b......b", "b......b"], 1, 10);
  g = stamp(g, ["t".repeat(52), "c".repeat(52), "c.".repeat(26)], 10, TABLE_TOP);
  return dots(g, [13, 59].flatMap((x) => [10, 11, 12, 13].flatMap((y) => [[x, y, "b"], [x - 1, y, "b"]])));
})();
// A tuft of grass, 12 × 3, low, that hides the foot of an egg; 1: in snow.
const TUFT = [".f..f..f..f.", "fef.fefffefe", "eeeeeeeeeeee"];
const TUFTS = [TUFT, [".n..n..n..n.", "nen.nennnene", "eeeneeeeenee"]];
// The small foil eggs of the garden, 6 × 7.
const SMALL_EGG = ["..XX..", ".XnXY.", ".ZXXX.", "XXYXXY", "XYXZXX", "XXXYXY", ".YXXY."];
const GARDEN_EGGS = FOIL_INKS.slice(0, 3).flatMap((ink) => tint([SMALL_EGG], ink));
// An egg rolling, 6 × 6, four turns (upright, on its side, upside down, on
// its other side): frames 0-3 the onion-skin gold, 4-7 one painted blue with a pale band.
const ROLL_UP = ["..XX..", ".XnXX.", ".XXXX.", "XXXXXX", "AXAXAX", ".XXXX."];
const ROLL_SIDE = ["......", ".XAXX.", "XnXAXX", "XXAXXX", "XXXAX.", ".XXX.."];
const ROLL_BASE = [ROLL_UP, ROLL_SIDE, ROLL_UP.slice().reverse(), mirror(ROLL_SIDE)];
const ROLLS = [...tint(ROLL_BASE, { X: "g", A: "m" }), ...tint(ROLL_BASE, { X: "u", A: "q" })];
// The hill, 102 art wide: a flat crest, a slope down to the right, a flat
// foot, both ends rounded off. LANE_UP(x) is how high the grass the eggs
// roll on stands (art px); the far side of the hill rises behind it, where
// the crowd stands. Frames: 0 grass, 1 white on top in snow.
const HILL_W = 102, HILL_H = 18, CREST = 12, FOOT = 2, SLOPE0 = 27, SLOPE1 = 74, BACK = 6;
const LANE_UP = (x) => {
  if (x <= SLOPE0) return CREST;
  if (x >= SLOPE1) return FOOT;
  const u = (x - SLOPE0) / (SLOPE1 - SLOPE0);
  return CREST - (CREST - FOOT) * u * u * (3 - 2 * u);
};
const LEFT_END = [11, 8, 6, 4, 2, 1]; // how much lower the first columns are
const SKY_UP = (x) => Math.round(LANE_UP(x)) + BACK - (x > HILL_W - 5 ? x - (HILL_W - 5) : 0) - (LEFT_END[x] || 0);
const HILL = [false, true].map((snow) => Array.from({ length: HILL_H }, (_, y) => Array.from({ length: HILL_W }, (_, x) => {
  const up = HILL_H - y, lane = Math.round(LANE_UP(x)), far = SKY_UP(x);
  if (up > far) return ".";
  if (snow && (up >= far - 1 || up === lane || (x * 7 + y * 5) % 29 === 0)) return "n";
  if (up === lane || up === lane - 1) return "f";
  return (x * 7 + y * 5) % 23 === 0 ? "f" : "e";
}).join("")));
// The crowd, 6 × 12 art: 0 watching, 1 an arm up, 2 under an umbrella, 3
// with snow on the head, 4 the same with an arm up. A small figure: it stands further off.
const PERSON = ["......", "......", "......", "......", "..HH..", ".Hsss.", "..ss..", ".JJJJ.", "sJJJJs", ".JJJJ.", ".L..L.", ".B..B."];
const CROWD_FRAMES = [PERSON, fr(PERSON, { 2: ".....s", 3: ".....J", 4: "..HH.J", 7: ".JJJJJ", 8: "sJJJJ." }), fr(PERSON, { 0: "..uu..", 1: ".uvvu.", 2: "uvvvvu", 3: "...k.." }), fr(PERSON, { 3: "..nn..", 4: ".nHHn." }), fr(PERSON, { 2: "..nn.s", 3: ".nnnnJ", 4: "..HH.J", 7: ".JJJJJ", 8: "sJJJJ." })];
const CROWD_WHO = [{ J: "r", H: "a", L: "z", B: "k" }, { J: "v", H: "k", L: "k", B: "k" }, { J: "y", H: "a", L: "z", B: "k" }, { J: "x", H: "b", L: "k", B: "k" }, { J: "w", H: "o", L: "z", B: "k" }];
const CROWD = CROWD_WHO.map((w) => tint(CROWD_FRAMES, w));

const GB = (frames, o = {}) => ({ frames, pal: GB_PAL, ...o });
const snowOf = (frames) => GB(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, GB(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  ...Object.fromEntries(CROWD.map((f, i) => [`crowd${i}`, GB(f)])),
  table: GB([TABLE]), bun: GB([BUN]), pile: GB([PILE]), plate: GB([PLATE]), halves: GB(HALVES), open: GB([OPEN]), bite: GB(BITE), toaster: GB(TOASTER),
  eggs: GB([EGG_RAW, EGG_WRAP, EGG_GOLD]), raws: GB(RAWS), pot: GB([POT]), steam: GB(STEAM, { ring: false }), bowl: GB(BOWL), choc: GB(CHOCEGGS),
  tuft: GB(TUFTS), garden: GB(GARDEN_EGGS), rolls: GB(ROLLS), hill: GB(HILL),
};
const sprites = lazyArt(ART);
const RAW = 0, WRAPPED = 1, GOLD = 2; // the frames of "eggs"

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen: boiled (gold eggs in the bowl), given (a
// chocolate egg given today), found (every garden egg found), picked (the
// eggs picked in Monday's evening, a bit each). → { day
// ("fri", "sat", "sun", "mon"), scene, opener (plays first, then not again),
// table: what stands on the table, or null }
const BOWL_FULL = 4;
// The eggs in the grass at the foot on Monday evening: px along the hill, frame of "rolls".
const LEFT_EGGS = [{ x: 148, f: 0 }, { x: 168, f: 4 }], ALL_PICKED = (1 << LEFT_EGGS.length) - 1;
function plan(ctx, st = {}) {
  const small = smallHours(ctx), ph = ctx.phase;
  // the lead-up days by days to go, so a shorter lead-up needs no other change
  const day = ctx.part === "lead" ? (ctx.daysToDay >= 2 ? "fri" : "sat") : ctx.dayIndex >= 1 ? "mon" : "sun";
  if (day === "fri") return { day, scene: small ? "rest" : ph === "afternoon" ? "quiet" : "bun" };
  if (day === "sat") return { day, scene: small ? "still" : "wrap" };
  if (day === "sun") {
    if (small) return { day, scene: "wait" };
    if ((ph === "morning" || ph === "afternoon") && !st.found) return { day, scene: "hunt", opener: st.given ? null : "give" };
    return { day, scene: "give" };
  }
  if (ph === "night" && !small) return { day, scene: "linger", opener: st.picked === ALL_PICKED ? null : "gather" };
  return { day, scene: small ? "hill" : "roll" };
}
// How many stand along the slope: few in poor weather, most in sunshine (s96).
const POOR = ["rain", "storm", "snow", "fog", "exceptional"];
const CROWD_POOR = 2, CROWD_SOME = 4, CROWD_SUN = 7;
const crowdOf = (ctx) => (POOR.includes(ctx.family) ? CROWD_POOR : ctx.condition === "sunny" ? CROWD_SUN : CROWD_SOME);
// Where the crowd stands (art x along the hill), in the order they come.
const CROWD_X = [30, 39, 48, 57, 66, 75, 87];
const CROWD_ORDER = [3, 5, 1, 6, 2, 4, 0];
const TABLE_PX = TABLE_W * 2, TABLE_BOX_H = 38, HILL_PX = HILL_W * 2, HILL_BOX_H = 60, GARDEN_PX = 236, GARDEN_BOX_H = 18; // low: it stays in the gap over a card, off the text above
// The widest or first cards that hold each thing (pure but for the screen's
// height): → { table, hill, garden } as { el } or null.
function layout(cards) {
  const pick = (need, w, up, not = []) => {
    const fit = cards.filter((c) => c.width >= need && !not.includes(c.el)).sort((a, b) => b.width - a.width);
    const roomy = fit.filter((c) => c.room == null || c.room >= up + 24);
    return blankFirst(roomy.length ? roomy : fit, () => ({ w, up }))[0] || null;
  };
  const table = pick(TABLE_PX + 88, TABLE_PX, TABLE_BOX_H);
  const hill = pick(HILL_PX + 8, HILL_PX, HILL_BOX_H);
  const garden = pick(GARDEN_PX + 12, GARDEN_PX, GARDEN_BOX_H, table ? [table.el] : []);
  return { table: table && { el: table.el }, hill: hill && { el: hill.el }, garden: garden && { el: garden.el } };
}

// ---- the scenery
// A decoration of the show's own on the card layout() chose (once a window).
function thing(run, at, spec, data) {
  const W = run.gb, key = spec.id;
  if (W[key]) return propLive(W[key]);
  if (!at) return null;
  return (W[key] = run.decorate({
    inset: 6, sink: 2, data: { el: at.el, ...data },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    // it grows in from its foot, never above its box (a lowered box's top is the keep-clear line)
    grow: (box) => { box.el.style.transformOrigin = "50% 100%"; run.fx(box.el, [{ transform: "scale(.85)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 600, easing: "ease-out" }); },
    ...spec,
  }));
}
const setThing = (d, patch) => {
  if (!propLive(d) || Object.keys(patch).every((k) => d.data[k] === patch[k])) return;
  Object.assign(d.data, patch);
  DECOR.redraw(d);
};

// The raw eggs still to do, as many as the cloth shows (n: gold ones).
const rawLeft = (n) => Math.min(RAWS.length - 1, BOWL_FULL - n);
// The table: its box is TABLE_BOX_H high, the table at its foot; what lies
// on it stands on the cloth, centred at px x from the table's left.
const TOP_Y = TABLE_BOX_H - 14; // the cloth's top in the box
const onTable = (sp, f, x, attr) => frameHtml(sp, f, x - sp.w / 2, TOP_Y - sp.h + 2, { attrs: attr });
const OWN_X = 43, PILE_X = 83, TOASTER_X = 112, RAW_X = 41, BOWL_X = 79, POT_X = 110; // each clear of the next
function tableHtml(d) {
  const S = sprites();
  let h = frameHtml(S.table, 0, 0, TABLE_BOX_H - S.table.h, { attrs: 'data-gb="table"' });
  if (d.set === "buns") {
    h += onTable(S.plate, 0, PILE_X, 'data-gb="bigplate"') + frameHtml(S.pile, 0, PILE_X - S.pile.w / 2, TOP_Y - S.pile.h, { attrs: 'data-gb="pile"' });
    h += onTable(S.plate, 0, OWN_X, 'data-gb="plate"');
    if (d.own === "bun") h += frameHtml(S.bun, 0, OWN_X - S.bun.w / 2, TOP_Y - S.bun.h, { attrs: 'data-gb="bun"' });
    if (d.own === "open") h += frameHtml(S.open, 0, OWN_X - S.open.w / 2, TOP_Y - S.open.h + 1, { attrs: 'data-gb="open"' });
    if (d.own === "half") h += frameHtml(S.bite, d.plain ? 1 : 0, OWN_X - S.bite.w / 2, TOP_Y - S.bite.h + 3, { attrs: 'data-gb="half"' });
    if (d.own === "split" || d.own === "buttered") h += frameHtml(S.halves, d.own === "split" ? 0 : 2, OWN_X - S.halves.w / 2, TOP_Y - S.halves.h + 1, { attrs: `data-gb="halves" data-state="${d.own}"` });
    h += onTable(S.toaster, d.toaster || 0, TOASTER_X, `data-gb="toaster" data-state="${d.toaster || 0}"`);
  } else if (d.set === "boil") {
    if (d.raw) h += onTable(S.raws, d.raw, RAW_X, `data-gb="raws" data-n="${d.raw}"`);
    h += onTable(S.bowl, d.bowl, BOWL_X, `data-gb="bowl" data-n="${d.bowl}"`);
    h += onTable(S.pot, 0, POT_X, `data-gb="pot" data-boil="${+!!d.pot}"`);
    if (d.pot) h += frameHtml(S.steam, 0, POT_X - S.pot.w / 2, TOP_Y - S.pot.h - S.steam.h + 4, { attrs: 'data-gb="steam"' });
  } else {
    // the middle one half out of its foil, so that they read as chocolate
    [0, HALF_AT + 1, 2].forEach((f, i) => { h += onTable(S.choc, f, 44 + i * 28, `data-gb="foil" data-n="${i}"`); });
  }
  return h;
}
// The table, laid for the day: at the start of every sequence, so that a new
// date inside a window finds its own things on it.
function table(run, p) {
  const set = p.day === "fri" ? "buns" : p.day === "sat" ? "boil" : "choc";
  const boiled = Math.min(BOWL_FULL, run.gb.D.st.boiled || 0);
  const laid = { set, own: null, plain: p.scene === "quiet", toaster: 0, pot: false, bowl: boiled, raw: rawLeft(boiled) };
  const d = thing(run, run.gb.at.table, {
    id: "table",
    zone: "centre-top", at: 0.45, w: TABLE_PX, h: TABLE_BOX_H,
    draw(box) {
      const D = box.data;
      if (this.steam) this.steam.cancel();
      box.el.innerHTML = tableHtml(D);
      this.steam = D.set === "boil" && D.pot ? run.loop(box.el.querySelector('[data-gb="steam"] img'), sprites().steam.w, 800, 2, 0) : null;
    },
  }, laid);
  propSet(run, d, laid);
}
// What stands on each day; on another date inside the window the rest
// leaves first (its spot may be the new thing's).
const STANDS = { fri: ["table"], sat: ["table"], sun: ["table", "garden"], mon: ["hill"] };
function clearAway(run, day) {
  const W = run.gb, old = ["table", "garden", "hill"].filter((k) => W[k] && !STANDS[day].includes(k)).map((k) => { const d = W[k]; W[k] = null; return DECOR.retire(d); });
  return Promise.all(old);
}

// The garden: tufts of grass along the top of a card, three foil eggs
// peeking out of them until they are found.
const GARDEN_X = [70, 132, 196];
function garden(run) {
  return thing(run, run.gb.at.garden, {
    id: "garden",
    zone: "centre-top", at: 0.5, w: GARDEN_PX, h: GARDEN_BOX_H,
    draw(box) {
      const S = sprites(), found = box.data.found, snow = box.ctx && box.ctx.family === "snow";
      let h = "";
      GARDEN_X.forEach((x, i) => { if (!(found & (1 << i))) h += frameHtml(S.garden, i, x - S.garden.w / 2, 0, { attrs: `data-gb="hidden" data-n="${i}"` }); });
      for (const x of [4, 36, 62, 98, 124, 160, 188, 212]) h += frameHtml(S.tuft, +!!snow, x, GARDEN_BOX_H - S.tuft.h, { attrs: 'data-gb="tuft"' });
      box.el.innerHTML = h;
    },
  }, { found: run.gb.D.st.got || 0 });
}

// The hill, with the crowd standing along its far side.
const LANE_Y = (x) => HILL_BOX_H - 2 * LANE_UP(x / 2); // px in the box, from its left edge at x
function hillHtml(d, ctx) {
  const S = sprites(), wet = ctx && (ctx.family === "rain" || ctx.family === "storm"), snow = ctx && ctx.family === "snow";
  let h = "";
  for (const i of CROWD_ORDER.slice(0, d.crowd).sort((a, b) => a - b)) {
    const sp = S[`crowd${i % CROWD.length}`], x = CROWD_X[i];
    const f = wet ? 2 : snow ? (d.cheer ? 4 : 3) : +d.cheer;
    h += frameHtml(sp, f, x * 2 - sp.w / 2, HILL_BOX_H - 2 * SKY_UP(x) - sp.h + 3, { attrs: `data-gb="crowd" data-frame="${f}"` });
  }
  h += frameHtml(S.hill, +!!snow, 0, HILL_BOX_H - S.hill.h + 1, { attrs: 'data-gb="slope"' });
  (d.left || []).forEach((e) => { const r = S.rolls; h += frameHtml(r, e.f, e.x - r.w / 2, LANE_Y(e.x) - r.h + 3, { attrs: 'data-gb="resting"' }); });
  return h;
}
function hill(run, ctx, p) {
  const d = thing(run, run.gb.at.hill, {
    id: "hill",
    zone: "centre-top", at: 0.5, w: HILL_PX, h: HILL_BOX_H,
    draw(box) { box.el.innerHTML = hillHtml(box.data, box.ctx); },
  }, { crowd: 0, cheer: false, left: [] });
  setThing(d, { crowd: p.scene === "roll" ? crowdOf(ctx) : 0, cheer: false, left: p.opener === "gather" ? LEFT_EGGS.filter((_, i) => !((run.gb.D.st.picked || 0) & (1 << i))) : [] });
  return d;
}

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, grownup: { umbrella: [4, -16], mouth: [6, 10], glow: 80 } };
const fitOf = (who) => (who === "grownup" ? FIT.grownup : FIT.kid);
const dress = (run, el, look, who) => { const f = fitOf(who); LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: sprites()[`${who}Snow`] }, glow: f.glow, mouth: f.mouth }); };
const kidOf = (side) => (side > 0 ? "kidRed" : "kidBlue");
const CHILD = { name: "child" }, GROWNUP = { name: "grownup" }; // the actors' names
const nameOf = (who) => (who === "grownup" ? GROWNUP : CHILD).name;
const actorFor = (run, C, who, look, o = {}) => C.actor(sprites()[who], nameOf(who), { dress: (el) => dress(run, el, look, who), ...o });
// The leg of the card a thing stands on, with room for someone h px tall.
function legOf(run, d, h) {
  const box = propLive(d) && firstBox(d), c = box && DECOR.forPass(run.owner).find((k) => k.el === box.card.el && k.room >= h);
  return c ? { box, leg: { c, x0: c.l + 14, x1: c.r - 14, y: c.top - (c.cap ? 2 : 0) } } : null;
}
// Someone fades in where they stand (quietly) and fades out again.
const fadeActor = (C, a, from, to, ms = 800) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], ms);
async function fadeInAt(C, a, x, y, d, frame) {
  C.place(a, x, y, d);
  C.pose(a, frame, d);
  return fadeActor(C, a, 0, 1);
}
// The grown-up at the table: sitting on the chair, faded in and out. beat(C,
// a, T) where T = { x: the table's left, y: the card's top }. Without room
// over the table's card: a quiet stroll along the bottom.
async function atChair(run, ctx, beat) {
  if (!(await run.settle(1500))) return;
  const found = legOf(run, run.gb.table, sprites().grownup.h + 4), look = LOOKS.of(ctx, { indoor: true });
  await castPass(run, { side: 1, legs: found ? [found.leg] : null, stand: STAND }, async (C, L) => {
    const a = actorFor(run, C, "grownup", L ? look : LOOKS.of(ctx), { speed: 45 });
    if (!L) { await C.stroll(a, 1, 9000); return; }
    const T = { x: found.box.x, y: found.leg.y };
    if (!(await fadeInAt(C, a, T.x + 12, T.y, 1, A_SIT))) return;
    if (!(await beat(C, a, T))) return;
    await fadeActor(C, a, 1, 0);
  });
}
// ---- the scenes
// Nothing moves: the table (Good Friday's small hours, the Saturday's, the
// Sunday's) or the hill.
async function still(run) {
  await run.sleep(10000);
}
// Good Friday: someone sits down at the table, takes a bun, splits it,
// toasts the halves (in the toaster), butters them and eats them; quiet:
// the toaster is left alone, the bun eaten slowly as it is. Nothing is
// thrown on this day: the halves fade from the plate and stand in the
// toaster, and the same back.
async function bun(run, ctx, p) {
  const d = run.gb.table, quiet = p.scene === "quiet", S = sprites();
  setThing(d, { own: null, toaster: 0, plain: quiet });
  const fadePiece = (C, name, from, to, ms) => { const e = firstBox(d).el.querySelector(`[data-gb="${name}"]`); return e ? C.move(e, [{ opacity: from }, { opacity: to }], ms) : C.wait(ms); };
  await atChair(run, ctx, async (C, a) => {
    if (!(await C.wait(900))) return false;
    C.pose(a, A_OUT);
    if (!(await C.wait(500))) return false;
    setThing(d, { own: "bun" });
    C.pose(a, A_SIT);
    if (!(await fadePiece(C, "bun", 0, 1, 400)) || !(await C.wait(quiet ? 2000 : 1000))) return false;
    C.pose(a, A_OUT);
    if (!(await C.wait(600))) return false;
    setThing(d, { own: "open" });
    if (!(await C.wait(900))) return false;
    setThing(d, { own: "split" });
    C.pose(a, A_SIT);
    if (!(await C.wait(quiet ? 1800 : 1200))) return false;
    if (!quiet) {
      if (!(await fadePiece(C, "halves", 1, 0, 600))) return false;
      setThing(d, { own: null, toaster: 1 });
      if (!(await C.wait(2800))) return false;
      setThing(d, { toaster: 2 });
      if (!(await C.wait(900))) return false;
      setThing(d, { toaster: 0, own: "buttered" });
      if (!(await fadePiece(C, "halves", 0, 1, 600))) return false;
      if (!(await C.wait(1400))) return false;
    }
    for (let k = 0; k < 2; k++) {
      C.pose(a, A_OUT);
      if (!(await C.wait(400))) return false;
      setThing(d, { own: k ? null : "half" });
      C.pose(a, A_EAT);
      const bite = wearFrame(a.el, S.bite, 18, a.h - 24, "bite", quiet ? 1 : 0);
      if (!(await C.wait(quiet ? 1700 : 1000))) return false;
      // eaten: the last of the half fades at the mouth
      if (!(await C.move(bite, [{ opacity: 1 }, { opacity: 0 }], 300))) return false;
      bite.remove();
      C.pose(a, A_SIT);
      if (!(await C.wait(quiet ? 1200 : 700))) return false;
    }
    return C.wait(quiet ? 1800 : 800);
  });
  await run.sleep(1400);
}
// The Saturday: one egg wrapped in onion skins, lowered into the pot, out
// gold and set in the bowl; all four there, someone sits by them. Nothing is
// thrown on this day either: the egg fades from the hand, sinks behind the
// pot's rim, comes up again and fades into its place in the bowl.
const EGG_POT_X = POT_X - 3; // the middle of the pot without its handle
async function wrap(run, ctx) {
  const d = run.gb.table, D = run.gb.D, S = sprites(), bowl = () => Math.min(BOWL_FULL, D.st.boiled || 0);
  // a picture e in the table's box, before the piece named (null: on top), moved by kf and taken off
  const show = async (C, e, before, kf, ms) => {
    const box = propLive(d) && firstBox(d);
    if (!box) return C.wait(ms);
    box.el.insertBefore(e, before && box.el.querySelector(`[data-gb="${before}"]`));
    const ok = await C.move(e, kf, ms);
    e.remove();
    return ok;
  };
  const DIP = TOP_Y - S.eggs.h + 2; // px from over the rim to the pot's bottom
  const dip = (C, f, down) => {
    const kf = [{ transform: "translateY(0px)", opacity: 0 }, { transform: "translateY(0px)", opacity: 1, offset: 0.35 }, { transform: `translateY(${DIP}px)`, opacity: 1, offset: 0.9 }, { transform: `translateY(${DIP}px)`, opacity: 0 }];
    return show(C, frameEl(S.eggs, f, EGG_POT_X - S.eggs.w / 2, 0, { attrs: `data-gb="dipped" data-egg="${f}"` }), "pot", down ? kf : kf.reverse().map((k) => (k.offset ? { ...k, offset: 1 - k.offset } : k)), 1300);
  };
  await atChair(run, ctx, async (C, a, T) => {
    if (bowl() >= BOWL_FULL) return C.wait(6000);
    if (!(await C.wait(900))) return false;
    C.pose(a, A_OUT);
    const held = wearFrame(a.el, S.eggs, 22, 6, "egg", RAW);
    setThing(d, { raw: rawLeft(bowl() + 1) });
    if (!(await C.wait(1200))) return false;
    // the onion skins come up over the raw egg
    const wrapped = wearFrame(a.el, S.eggs, 22, 6, "egg", WRAPPED);
    if (!(await C.move(wrapped, [{ opacity: 0 }, { opacity: 1 }], 600))) return false;
    held.remove();
    if (!(await C.wait(800))) return false;
    if (!(await C.move(wrapped, [{ opacity: 1 }, { opacity: 0 }], 400))) return false;
    wrapped.remove();
    if (!(await dip(C, WRAPPED, true))) return false;
    setThing(d, { pot: true });
    C.pose(a, A_SIT);
    if (!(await C.wait(3600))) return false;
    setThing(d, { pot: false });
    C.pose(a, A_OUT);
    if (!(await dip(C, GOLD, false))) return false;
    // the bowl with one more egg fades in over the bowl as it is
    if (!(await show(C, frameEl(S.bowl, bowl() + 1, BOWL_X - S.bowl.w / 2, TOP_Y - S.bowl.h + 2, { attrs: 'data-gb="filling"' }), null, [{ opacity: 0 }, { opacity: 1 }], 700))) return false;
    diaryMark(D, "boiled", bowl() + 1);
    setThing(d, { bowl: bowl() });
    C.pose(a, A_SIT);
    return C.wait(2000);
  });
  await run.sleep(1400);
}
// Easter Sunday: a grown-up gives a child a chocolate egg in foil; the child
// unwraps it and eats it. They stand beside the table, on its roomier side.
async function give(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), found = legOf(run, run.gb.table, S.grownup.h + 4), who = kidOf(run.gbSide);
  const look = LOOKS.of(ctx, { indoor: true }), foil = run.gbGift = run.gbGift == null ? 0 : (run.gbGift + 1) % FOIL_INKS.length; // gold first
  await castPass(run, { side: 1, legs: found ? [found.leg] : null, stand: STAND, speed: 55 }, async (C, L) => {
    const lk = L ? look : LOOKS.of(ctx);
    const g = actorFor(run, C, "grownup", lk), k = actorFor(run, C, who, lk);
    if (!L) { diaryMark(run.gb.D, "given"); await Promise.all([C.stroll(g, run.gbSide, 8000), C.wait(1200).then((ok) => ok && C.stroll(k, run.gbSide, 8000))]); return; }
    const { box, leg } = found, s = leg.c.r - (box.x + box.w) >= box.x - leg.c.l ? 1 : -1, edge = s > 0 ? box.x + box.w : box.x;
    const clamp = (x) => Math.max(leg.c.l + 12, Math.min(leg.c.r - 12, x)), gx = clamp(edge + s * 14), kx = clamp(edge + s * 66);
    if (!(await C.drop(g, leg, gx, s))) return;
    if (!(await C.wait(300)) || !(await C.drop(k, leg, kx, -s))) return;
    C.pose(k, STAND, -s);
    C.pose(g, A_REACH, s);
    const hand = () => ({ x: g.x + s * 18, y: g.y - 8 });
    // the bite is on the picture's right: turned, it is always the child's side
    const egg = (f, x, y) => { const e = frameEl(S.choc, f, x - S.choc.w / 2, y - S.choc.h, { attrs: 'data-gb="gift"', flip: s < 0 }); run.stage.appendChild(e); return e; };
    let e = egg(foil, hand().x, hand().y);
    const clean = () => e && e.remove();
    try {
      // it comes up softly in the grown-up's hand
      if (!(await C.move(e, [{ opacity: 0 }, { opacity: 1 }], 400)) || !(await C.wait(500))) return;
      e.remove();
      C.pose(k, HOLD, -s);
      const to = { x: k.x - s * 20, y: k.y - 4 };
      if (!(await C.toss(S.choc, foil, hand(), to, 10, 700, { attrs: 'data-gb="gift"' }))) return;
      e = egg(foil, to.x, to.y);
      diaryMark(run.gb.D, "given");
      C.pose(g, STAND, s);
      if (!(await C.wait(1100))) return;
      setFrame(e, S.choc, HALF_AT + foil);
      puff(run, to.x, to.y - 14, { n: 6, spread: 18, colour: GB_PAL[FOIL_INKS[foil].X] });
      if (!(await C.wait(1000))) return;
      setFrame(e, S.choc, CHOC_AT);
      puff(run, to.x, to.y - 8, { n: 6, spread: 18, colour: GB_PAL[FOIL_INKS[foil].X] });
      if (!(await C.wait(1100))) return;
      // eaten in three bites, held at the mouth from the front, off the face
      e.remove();
      e = egg(BITTEN_AT, k.x - s * 20, k.y - 6);
      C.pose(k, EAT, -s);
      for (const [f, ms] of [[BITTEN_AT, 1500], [HALF_EATEN_AT, 1100], [SCRAP_AT, 600]]) {
        setFrame(e, S.choc, f);
        if (f === SCRAP_AT) e.style.transform = `translate(${s * 4}px,-6px)`;
        if (!(await C.wait(ms))) return;
      }
      if (!(await C.move(e, [{ opacity: 1 }, { opacity: 0 }], 300))) return;
      e.remove();
      C.pose(k, STAND, -s);
      if (!(await C.jump(k, k.x, k.y, 10, JUMP, 500))) return;
      C.land(k, leg);
      if (!(await C.wait(400))) return;
      await C.exit(k, s);
      await C.exit(g, s);
    } finally { clean(); }
  });
  await run.sleep(1400);
}
// Easter Sunday: a child walks into the garden and picks the three eggs out
// of the grass, one by one, into its basket.
const basketSprite = () => basketArt({ ribbon: null, eggs: [GB_PAL.g, GB_PAL.v, GB_PAL.r] }).basket;
async function hunt(run, ctx) {
  const d = garden(run), D = run.gb.D, S = sprites();
  if (!d) return give(run, ctx);
  setThing(d, { found: D.st.got || 0 });
  if (!(await run.settle(1500))) return;
  const who = kidOf(run.gbSide), found = legOf(run, d, S[who].h + 4), look = LOOKS.of(ctx), B = basketSprite();
  const count = () => GARDEN_X.filter((_, i) => (D.st.got || 0) & (1 << i)).length;
  await castPass(run, { side: 1, legs: found ? [found.leg] : null, stand: STAND, speed: 55 * (look.hurry ? LOOKS.HURRY : 1) }, async (C, L) => {
    let basket = null;
    const k = C.actor(S[who], CHILD.name, { dress: (el) => { dress(run, el, look, who); basket = wearFrame(el, B, 12, 10, "basket"); setFrame(basket, B, count()); } });
    if (!L) { diaryMark(D, "found"); await C.stroll(k, run.gbSide, 9000); return; }
    const { box, leg } = found;
    if (!(await C.drop(k, leg, box.x + 24, 1))) return;
    for (let i = 0; i < GARDEN_X.length; i++) {
      if ((D.st.got || 0) & (1 << i)) continue;
      if (!(await C.walk(k, leg, box.x + GARDEN_X[i] - 16))) return;
      C.pose(k, STOOP, 1);
      if (!(await C.wait(700))) return;
      diaryMark(D, "got", (D.st.got || 0) | (1 << i));
      setThing(d, { found: D.st.got });
      if (!(await C.toss(S.garden, i, { x: box.x + GARDEN_X[i], y: leg.y }, { x: k.x + 8, y: k.y - 6 }, 18, 600, { attrs: 'data-gb="found"' }))) return;
      setFrame(basket, B, count());
      C.pose(k, STAND, 1);
      if (!(await C.wait(300))) return;
    }
    diaryMark(D, "found");
    if (!(await C.jump(k, k.x, k.y, 12, JUMP, 500))) return;
    C.land(k, leg);
    await C.exit(k, 1);
  });
  await run.sleep(1400);
}
// Easter Monday: two children on the crest roll their eggs down the slope,
// one after the other, and run down after them; the first egg goes farther.
const KID_AT = [40, 20]; // px along the hill where the two stand on the crest, the first in front
const ROLL_FROM = 54; // px along the hill where an egg leaves the hand
async function roll(run, ctx) {
  const d = run.gb.hill, S = sprites();
  if (!(await run.settle(1500))) return;
  const h = propLive(d), found = h && legOf(run, h, HILL_BOX_H), look = LOOKS.of(ctx);
  const first = run.gbSide > 0 ? ["kidRed", "kidBlue"] : ["kidBlue", "kidRed"];
  const far = [180 + Math.round(Math.random() * 8), 128 + Math.round(Math.random() * 10)];
  await castPass(run, { side: 1, legs: found ? [found.leg] : null, stand: STAND, speed: 55 * (look.hurry ? LOOKS.HURRY : 1) }, async (C, L) => {
    const kids = first.map((who) => actorFor(run, C, who, look));
    if (!L) { await Promise.all(kids.map((a, i) => C.wait(i * 1200).then((ok) => ok && C.stroll(a, 1, 9000)))); return; }
    const { box, leg } = found, R = S.rolls;
    const at = (x) => ({ x: box.x + x, y: leg.y - 2 * LANE_UP(x / 2) + 1 });
    const eggs = [], holds = [];
    const egg = (i) => {
      const e = C.actor(R, "egg");
      C.place(e, at(ROLL_FROM).x, at(ROLL_FROM).y, 1);
      e.el.style.opacity = "1";
      C.pose(e, i === 0 ? 0 : 4, 1);
      return e;
    };
    // down the slope on the grass, turning as it goes, slowing at the foot
    const down = (e, i, x1) => {
      const n = 16, kf = Array.from({ length: n + 1 }, (_, k) => { const t = k / n, x = ROLL_FROM + (x1 - ROLL_FROM) * (1 - (1 - t) * (1 - t)), q = at(x); return C.at(e, q.x, q.y); });
      C.cycle(e, i === 0 ? 0 : 4, 4, 500, 1);
      return C.move(e.el, kf, 2000).then((ok) => { if (ok) { e.x = at(x1).x; e.y = at(x1).y; C.pose(e, i === 0 ? 0 : 4, 1); } return ok; });
    };
    // a child goes along the hill to x1 (px), running after its egg (fast)
    const walkDown = (a, x1, fast = true) => {
      const x0 = a.x - box.x, n = 10, ms = Math.max(200, (Math.abs(x1 - x0) / (a.speed * (fast ? 1.7 : 1))) * 1000);
      const kf = Array.from({ length: n + 1 }, (_, k) => { const x = x0 + ((x1 - x0) * k) / n, q = at(x); return C.at(a, q.x, q.y + 1); });
      C.cycle(a, 0, 4, fast ? 300 : a.cycle, 1);
      return C.move(a.el, kf, ms).then((ok) => { if (ok) { a.x = at(x1).x; a.y = at(x1).y + 1; C.pose(a, STAND, 1); } return ok; });
    };
    const spot = (x) => ({ c: leg.c, y: at(x).y + 1 });
    const hold = (a, i) => { const w = wearFrame(a.el, R, 16, 12, "egg", i === 0 ? 0 : 4); holds[i] = w; };
    const rollOne = async (i) => {
      const a = kids[i];
      C.pose(a, STOOP, 1);
      if (!(await C.wait(600))) return false;
      holds[i].remove();
      eggs[i] = egg(i);
      if (!(await C.wait(150))) return false;
      C.pose(a, STAND, 1);
      return true;
    };
    // the two drop in on the crest, the second behind the first
    hold(kids[0], 0);
    hold(kids[1], 1);
    if (!(await C.drop(kids[0], spot(KID_AT[0]), at(KID_AT[0]).x, 1))) return;
    C.pose(kids[0], HOLD, 1);
    if (!(await C.drop(kids[1], spot(KID_AT[1]), at(KID_AT[1]).x, 1))) return;
    C.pose(kids[1], HOLD, 1);
    if (!(await C.wait(900))) return;
    if (!(await rollOne(0))) return;
    const run0 = down(eggs[0], 0, far[0]);
    if (!(await C.wait(700))) return;
    const chase = walkDown(kids[0], far[0] - 18);
    if (!(await run0) || !(await chase)) return;
    if (!(await walkDown(kids[1], KID_AT[0], false))) return;
    if (!(await rollOne(1))) return;
    const run1 = down(eggs[1], 1, far[1]);
    if (!(await C.wait(500))) return;
    const chase1 = walkDown(kids[1], far[1] - 18);
    if (!(await run1) || !(await chase1)) return;
    // the one whose egg went farthest hops; the crowd raises its arms
    setThing(d, { cheer: true });
    C.pose(kids[0], JUMP, 1);
    for (let k = 0; k < 2; k++) if (!(await C.jump(kids[0], kids[0].x, kids[0].y, 12, JUMP, 450))) return;
    C.pose(kids[0], STAND, 1);
    if (!(await C.wait(600))) return;
    for (const i of [0, 1]) {
      C.pose(kids[i], STOOP, 1);
      if (!(await C.wait(400))) return;
      eggs[i].el.remove();
      wearFrame(kids[i].el, R, 16, 12, "egg", i === 0 ? 0 : 4);
      C.pose(kids[i], STAND, 1);
    }
    setThing(d, { cheer: false });
    await C.exit(kids[0], 1);
    await C.exit(kids[1], 1);
  });
  await run.sleep(1400);
}
// The picked eggs in a child's hands, one in each: hand 0 in front, 1 behind.
const HAND_AT = [[16, 12], [-8, 14]];
const pickedEggs = (run) => LEFT_EGGS.filter((_, i) => (run.gb.D.st.picked || 0) & (1 << i));
const holdEggs = (k, eggs, from = 0) => eggs.map((e, i) => wearFrame(k.el, sprites().rolls, ...HAND_AT[(from + i) % 2], "egg", e.f));
// Easter Monday evening: a child comes to the foot of the hill and picks the two eggs out of the grass.
async function gather(run, ctx) {
  const d = run.gb.hill, S = sprites();
  if (!(await run.settle(1500))) return;
  const h = propLive(d), who = run.gb.D.st.picker || kidOf(run.gbSide), found = h && legOf(run, h, S[who].h + 16), look = LOOKS.of(ctx);
  await castPass(run, { side: 1, legs: found ? [found.leg] : null, stand: STAND, speed: 40 }, async (C, L) => {
    const k = actorFor(run, C, who, look);
    if (!L) { diaryMark(run.gb.D, "picked", ALL_PICKED); await C.stroll(k, run.gbSide, 9000); return; }
    const { box, leg } = found, y = (x) => leg.y - 2 * LANE_UP(x / 2) + 2, eggs = [...h.data.left];
    if (!(await C.drop(k, { c: leg.c, y: y(188) }, box.x + 188, -1))) return;
    const inHand = pickedEggs(run);
    holdEggs(k, inHand);
    for (const e of [...eggs].reverse()) {
      if (!(await C.walk(k, { c: leg.c, y: y(e.x) }, box.x + e.x + 14))) return;
      C.pose(k, STOOP, -1);
      if (!(await C.wait(800))) return;
      setThing(d, { left: h.data.left.filter((q) => q.x !== e.x) });
      diaryMark(run.gb.D, "picked", (run.gb.D.st.picked || 0) | (1 << LEFT_EGGS.findIndex((q) => q.x === e.x)));
      diaryMark(run.gb.D, "picker", who);
      const [taken] = holdEggs(k, [e], inHand.length);
      // the second goes to the hand behind, away from where it lay: it comes up softly there
      const behind = inHand.push(e) > 1;
      C.pose(k, STAND, -1);
      if (behind && !(await C.move(taken, [{ opacity: 0 }, { opacity: 1 }], 300))) return;
      if (!(await C.wait(behind ? 400 : 700))) return;
    }
    if (!(await C.wait(1200))) return;
    await C.exit(k, 1);
  });
  await run.sleep(2500);
}
// Later that evening: the child stands on the crest with both eggs, looks down the empty slope, and goes.
async function linger(run, ctx) {
  const d = run.gb.hill, S = sprites();
  if (!(await run.settle(1500))) return;
  const h = propLive(d), who = run.gb.D.st.picker || kidOf(run.gbSide), found = h && legOf(run, h, HILL_BOX_H), look = LOOKS.of(ctx);
  await castPass(run, { side: 1, legs: found ? [found.leg] : null, stand: STAND, speed: 40 }, async (C, L) => {
    const k = actorFor(run, C, who, look);
    holdEggs(k, pickedEggs(run));
    if (!L) { await C.stroll(k, run.gbSide, 9000); return; }
    if (!(await fadeInAt(C, k, found.box.x + KID_AT[0], found.leg.y - 2 * LANE_UP(KID_AT[0] / 2) + 2, 1, STAND))) return;
    if (!(await C.wait(7000))) return;
    await fadeActor(C, k, 1, 0);
  });
  await run.sleep(4000);
}
const SCENES = { rest: still, quiet: bun, bun, still, wrap, wait: still, give, hunt, hill: still, roll, gather, linger };

// ---- one sequence
// What this date has seen, kept on the card (diaryOf).
async function easter(run, ctx) {
  run.gb = run.gb || {};
  run.gbSide = -(run.gbSide || -1); // alternate
  if (!(await run.settle(1500))) return;
  const D = (run.gb.D = diaryOf(run, "gbDate", {})), p = plan(ctx, D.st);
  await clearAway(run, p.day);
  if (run.dead) return;
  run.gb.at = run.gb.at || layout(upperCards(DECOR.forDecor(run.owner), 100, 0.9));
  if (p.day === "mon") hill(run, ctx, p);
  else {
    table(run, p);
    if (p.day === "sun" && (p.scene === "hunt" || D.st.got != null)) garden(run);
  }
  const scene = p.opener || p.scene;
  await SCENES[scene](run, ctx, { ...p, scene });
}

defineSeason({
  id: "easter-gb",
  name: "Easter (United Kingdom)",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.westernEaster(0, 2),
  region: "nationwide",
  parts: GB_PARTS,
  snowCaps: true,
  play: easter,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the table", id: "table", min: 1 },
  },
  internals: {
    ART, GB_PAL, GB_PARTS, PEOPLE, ADULT, KID, BUN, HALVES, TOASTER, BOWL, CHOCEGGS, KID_AT, ALL_PICKED, HILL, CROWD, LANE_UP, SKY_UP, CROWD_X, CROWD_ORDER,
    BOWL_FULL, CROWD_POOR, CROWD_SOME, CROWD_SUN, HILL_W, HILL_BOX_H, plan, layout, crowdOf, sprites,
  },
});
} // end of the show's own code
}
