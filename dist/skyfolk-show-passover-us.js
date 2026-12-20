// Skyfolk 0.3.2, show file "passover-us": built from src/seasons/passover-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "passover-us";
export const helpers = ["diary","embers","props","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, KF, LOOKS, PAL, TURN, blank, bob, byTop, cardSpots, cast, castPass, cell, defineSeason, diaryMark, diaryOf, dots, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, groupPass, lazyArt, legDir, legOnCard, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propLeg, propLive, propSet, px, rise, route, routeStepIn, routeToCard, routeVia, safe, setDecor, setFrame, skyLook, snowTop, spotFrame, stamp, steadyGlowHtml, tint, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// passover-us: Passover in the United States, 14 and 15 Nisan with the evening before (the evening before: a candle, a feather and a wooden spoon wait, wrapped pieces are hidden by day, and after nightfall a child with the candle and a parent with the feather and spoon find them and bag them; 14 Nisan: the bag burned in a small pan in the morning, the seder table laid in the afternoon, a guest at dusk, after nightfall the first seder: the reading passed round, then the four questions, the hunt for the hidden napkin or the door opened on nobody while the tall cup stands full; 15 Nisan: the table after the meal, matzah and a family walk by day, the second seder after nightfall)
//
// The cast: a parent in plum, a guest in mustard, an elder child in teal
// and the youngest in orange, in plain holiday clothes. Their props: one
// candle with a steady flame (it never flickers), a feather, a wooden
// spoon, a paper bag, a small pan on two feet for the burning, and the
// seder table: a cream cloth, the round plate of five foods (six with
// PLATE_SIX), three matzot
// under a cover, a bowl of salt water, a small cup at each place and one
// tall goblet; the cups stand on the cloth and are never touched. Books are
// plain covers with cream pages; nothing on screen is written.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   the evening before: the small hours "tools" (candle, feather and spoon
//     laid out; the parent looks them over), dawn to afternoon "hide" (the
//     elder child sets a wrapped paper twist at each spot, the youngest
//     points; once hidden the two walk by and count), dusk "ready" (the
//     candle handed over unlit, a look at the sky), after nightfall
//     "search" (three twists a sequence swept into the spoon and tipped in
//     the bag; when all are found, one more look and the bag folded shut).
//   14 Nisan: the small hours "bag" (the shut bag beside feather and spoon),
//     dawn and morning "burn" (the pan set down, the bag burns low and
//     steady, then embers and ash; the children watch from a step away),
//     afternoon "lay" (plate, matzot and bowl set by the cups; then
//     a book at each place), dusk "gather" (the guest arrives, the four sit
//     down), after nightfall "seder" (the reading passed round, then in
//     turn the four questions, the hunt, the door).
//   15 Nisan: the small hours "late" (the table after the meal; the parent
//     leads the yawning youngest off with the prize), by day "matzah" and
//     "walk" in turn, dusk "gather" (cloth and matzot only), after
//     nightfall "seder" again (the plate and bowl set down first).
// The date remembers what it has seen (hidden, found, done, burned, laid,
// books, sat, and the evening's count n); every scene draws what it needs at
// once when a mark is missing. Weather: the shared looks out on the cards;
// the hiding, the table, the search and the door are indoors.

// ---- the reader's choices (one constant each)
const PLATE_SIX = false; // false: five foods (bone, egg, bitter herb, charoset, greens); true: the second bitter herb at six o'clock too
// The foods' places on the plate, [x, y] in the plate's pixels: the bitter
// herb in the middle and the second bitter herb at six o'clock; the other four
// are the show's choice.
const PLATE_LAYOUT = { egg: [3, 2], bone: [10, 2], maror: [6, 3], chazeret: [6, 5], karpas: [3, 4], charoset: [10, 4] };
const DOOR_SCENE = true; // false: the door leaves the evening's turn; the cup stays
const CHILD_HOLDS_CANDLE = true; // false: the parent holds the candle, the child sweeps
const PIECES = 10; // the wrapped pieces hidden (3 to 10)
const NIGHTFALL_STRICT = true; // false: the search and the seder from dusk
const SECOND_TABLE_BY_DAY = false; // true: 15 Nisan's table is laid by dusk
const BURN_AT_DAWN = true; // false: the burning in the morning only, dawn plays "bag"
const GOBLET_FILL = true; // false: a plain silver goblet
const SMALL_CUPS = true; // false: no small cups at the places

// ---- art
const PE_PAL = {
  ...PAL, ...EMBER,
  N: "#f4ead2", 1: "#d9ccae", B: "#8a5a34", 2: "#6b4526", // cloth and its shade; wood and its shade
  I: "#efe6d0", i: "#c9a56a", Z: "#e9dcc0", O: "#f7f2e6", M: "#d8cfa6", R: "#9dbb6a", C: "#7a4a2a", K: "#3f9a48", // the plate, its rim, its foods
  T: "#e3c78a", t: "#b98f4e", S: "#b8bec6", 3: "#8b929c", W: "#6b1f2e", // matzah and its dots; silver and its shade; the goblet's fill
  P: "#e8dcc2", p: "#bfae8c", c: "#f3ecd8", f: "#f6c545", q: "#fff1b0", // paper and its fold; the candle, its flame
  4: "#f2f2ee", 5: "#a9a9a0", G: "#5a7a52", 6: "#8a3f3f", Y: "#d9a13a", // the feather and its quill; the book covers; the prize
  D: "#7a4a2e", 7: "#5c3822", m: "#232831", // the door, its frame, the dark doorway
  8: "#7b3f6e", 9: "#c8a03a", 0: "#2f7f7a", j: "#d9762b", x: "#4a4a52", h: "#7a6a5a", z: "#a8744f", // plum, mustard, teal, orange (the household of the Hanukkah show), trousers, grey hair, a darker skin
};

// A grown-up, 12 × 18, facing right: X hair, J top, T trousers.
const AD_TOP = [
  "....XXXX....", "...XXXXXX...", "...XXsssss..", "...Xsssks...", "....ssss....", ".....ss.....", "...JJJJJJ...",
  "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...JJJJJJ...", "...TTTTTT...",
];
const AD_LEGS = {
  w0: ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".kk......kkk"],
  w1: ["....TTTT....", "....TTT.....", "....TT......", "....TT......", "....kkk....."],
  w2: ["...TT..TT...", "...TT...TT..", "..TT.....TT.", "..TT.....TT.", "..kk.....kkk"],
  w3: ["....TTTT....", ".....TT.....", ".....TT.....", ".....TT.....", ".....kkk...."],
  jump: ["..TT...TT...", ".TT.....TT..", ".kk......kk.", "............", "............"],
  slip: [".TT......TT.", "TT........TT", "kk........kk", "............", "............"],
  stand: ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "...kkk.kkk.."],
};
const A_ARMS = {
  side: {}, swing: { 9: ".sJJJJJJ.s.." }, jump: { 5: ".s...ss..s..", 6: "..sJJJJJJs..", 9: "...JJJJJJ..." }, slip: { 8: "sJJJJJJJJJJs", 9: "...JJJJJJ..." },
  reach: { 8: "..JJJJJJJJss", 9: "..sJJJJJJ..." }, hold: { 8: "..JJJJJJJJ..", 9: "...JJJJJJsss" },
  wave: { 3: "...Xsssks.s.", 4: "....ssss..s.", 5: ".....ss..s..", 6: "...JJJJJJs..", 9: "..sJJJJJJ..." },
  sweep: { 9: "..sJJJJJJ...", 10: "...JJJJJJs..", 11: "...JJJJJJ.s." }, sweep2: { 9: "..sJJJJJJ...", 10: "...JJJJJJ...", 11: "...JJJJJJ.ss" },
};
// Bent low over the floor (a feather stroke): the body two rows down, the knees bent.
const bent = (arms) => ["............", "............", ...fr(AD_TOP, arms), "..TTTTT.....", "..TT..TT....", ".kkk..kkk..."];
// Frames: walk 0-3, jump 4, slip 5, stand 6, reach 7, hold 8 (both hands
// forward), sweep 9 and 10, wave 11, carrying 12 and 13 (walking).
const AF = { stand: 6, reach: 7, hold: 8, sweep: 9, wave: 11, carry: 12 };
const ADULT = [
  ...[["side", "w0"], ["swing", "w1"], ["side", "w2"], ["swing", "w3"], ["jump", "jump"], ["slip", "slip"], ["side", "stand"], ["reach", "stand"], ["hold", "stand"]]
    .map(([a, l]) => [...fr(AD_TOP, A_ARMS[a]), ...AD_LEGS[l]]),
  bent(A_ARMS.sweep), bent(A_ARMS.sweep2), [...fr(AD_TOP, A_ARMS.wave), ...AD_LEGS.stand],
  [...fr(AD_TOP, A_ARMS.hold), ...AD_LEGS.w0], [...fr(AD_TOP, A_ARMS.hold), ...AD_LEGS.w2],
];
// A child, 10 × 14, facing right: the same placeholders.
const KD_TOP = ["...XXXX...", "..XXXXXX..", "..XXssss..", "..Xsssks..", "...ssss...", "..JJJJJJ..", ".JJJJJJJJ.", ".sJJJJJJs.", "..JJJJJJ..", "..TTTTTT.."];
const KD_LEGS = {
  w0: ["..TT..TT..", ".TT....TT.", ".TT....TT.", ".kk....kkk"], w1: ["...TTT....", "...TT.....", "...TT.....", "...kkk...."],
  w2: ["..TT..TT..", "..TT...TT.", "..TT...TT.", "..kk...kkk"], w3: ["...TTT....", "....TT....", "....TT....", "....kkk..."],
  jump: [".TT...TT..", ".kk....kk.", "..........", ".........."], slip: ["TT......TT", "kk......kk", "..........", ".........."],
  stand: ["..TT..TT..", "..TT..TT..", "..TT..TT..", ".kkk..kkk."],
};
const K_ARMS = {
  side: {}, swing: { 7: "..JJJJJJs." }, jump: { 5: "s.JJJJJJ.s", 7: "..JJJJJJ.." }, slip: { 7: "sJJJJJJJJs" },
  reach: { 6: ".JJJJJJJss", 7: ".sJJJJJJ.." }, hold: { 6: ".JJJJJJJJ.", 7: "..JJJJJJss" },
  cheer: { 3: "s.Xsssks.s", 4: "s..ssss..s", 5: ".sJJJJJJs.", 7: "..JJJJJJ.." }, shield: { 6: ".JJJJJJJss", 7: "..JJJJJJs." },
  yawn: { 4: "...sskk...", 5: "s.JJJJJJ.s", 7: "..JJJJJJ.." }, mouth: { 4: "...ssssss.", 5: "..JJJJJJs.", 7: ".sJJJJJJ.." },
};
// Frames: walk 0-3, jump 4, slip 5, stand 6, reach 7, hold 8, crouch 9
// (looking low), cheer 10, shield 11 (the free hand cupped at the candle),
// yawn 12, hand to mouth 13, carrying 14 and 15, shielding 16 and 17 (walking).
const KF = { stand: 6, reach: 7, hold: 8, crouch: 9, cheer: 10, shield: 11, yawn: 12, mouth: 13, carry: 14, shieldWalk: 16 };
const KID = [
  ...[["side", "w0"], ["swing", "w1"], ["side", "w2"], ["swing", "w3"], ["jump", "jump"], ["slip", "slip"], ["side", "stand"], ["reach", "stand"], ["hold", "stand"]]
    .map(([a, l]) => [...fr(KD_TOP, K_ARMS[a]), ...KD_LEGS[l]]),
  ["..........", "..........", ...fr(KD_TOP, K_ARMS.hold), "..TTTTT...", ".kkk..kkk."],
  ...[["cheer", "stand"], ["shield", "stand"], ["yawn", "stand"], ["mouth", "stand"], ["hold", "w0"], ["hold", "w2"], ["shield", "w0"], ["shield", "w2"]]
    .map(([a, l]) => [...fr(KD_TOP, K_ARMS[a]), ...KD_LEGS[l]]),
];
// The four, in holiday clothes; Q is each one's book at the table.
const DRESS = {
  parent: [{ X: "a", J: "8", T: "x", Q: "6" }], guest: [{ X: "h", J: "9", T: "x", Q: "G", s: "z" }, "s"],
  elder: [{ X: "b", J: "0", T: "x", Q: "G" }], young: [{ X: "o", J: "j", T: "x", Q: "6" }],
};
const dress = (frames, who) => tint(frames, DRESS[who][0], DRESS[who][1]);
const PEOPLE = { parent: dress(ADULT, "parent"), guest: dress(ADULT, "guest"), elder: dress(KID, "elder"), young: dress(KID, "young") };

// At the table, 13 × 9 each: 0 seated, 1 the book raised to read, 2 the arm out (the prize).
const BUST = ["...XXX.......", "..XXXXX......", "..XsssX......", "..sksks......", "..sssss......", "...sss.......", ".JJJJJJJ.....", "JJJJJJJJJ....", "JJJJJJJJJ...."];
const BUSTS = [BUST, fr(BUST, { 5: ".sQQQQQs.....", 6: ".JQQQQQJ.....", 7: "JJQQQQQJJ...." }), fr(BUST, { 6: ".JJJJJJJJsss." })];
const CHAIR = [["B.......B", "BBBBBBBBB", "B.......B", "B.......B", "2.......2"]];
// The table, 50 × 26: the cloth seen a little from above, its front, two legs.
const TABLE_BASE = [Array.from({ length: 26 }, (_, y) => (y < 12 ? ".".repeat(50) : y <= 19 ? "N".repeat(50) : y === 20 ? "1".repeat(50) : y <= 22 ? "N".repeat(49) + "1"
  : ".." + "B2" + ".".repeat(40) + "2B" + "...."))];
// Where things stand on the table (its pixels): the seats (guest, parent,
// elder child, youngest), the busts' top rows, the plate, the covered
// matzot, the bowl, the goblet between the parent and the elder child, the
// small cups, the books, the stack after the meal, the day's plate of matzot.
const TBL = {
  seats: [1, 11, 30, 40], top: [3, 3, 4, 4], plate: [18, 13], matzot: [6, 14], bowl: [34, 15], goblet: [26, 5], cups: [8, 11, 37, 47], cupY: 10,
  books: [2, 12, 33, 43], bookY: 19, stack: [2, 15], d1: [19, 15], prize: [21, 6],
};
const SEATS = ["guest", "parent", "elder", "young"];

// The seder plate, 15 × 7, seen a little from above: the foods at their places.
const FOOD = {
  egg: [[0, 0, "O"], [1, 0, "O"], [1, -1, "t"]], bone: [[0, 0, "Z"], [1, 0, "Z"], [2, 0, "B"]],
  maror: [[0, 0, "M"], [1, 0, "M"], [2, 0, "M"], [1, -1, "M"]], chazeret: [[0, 0, "R"], [1, 0, "R"], [2, 0, "R"]],
  karpas: [[0, 0, "K"], [1, 0, "K"], [1, -1, "K"]], charoset: [[0, 0, "C"], [1, 0, "C"], [0, -1, "C"]],
};
const FOODS = PLATE_SIX ? ["egg", "bone", "maror", "chazeret", "karpas", "charoset"] : ["egg", "bone", "maror", "karpas", "charoset"];
function plate() {
  const rows = ["....iiiiiii....", "..iiIIIIIIIii..", ".iIIIIIIIIIIIi.", "iIIIIIIIIIIIIIi", ".iIIIIIIIIIIIi.", "..iiIIIIIIIii..", "....iiiiiii...."];
  return dots(rows, FOODS.flatMap((k) => FOOD[k].map(([dx, dy, ch]) => [PLATE_LAYOUT[k][0] + dx, PLATE_LAYOUT[k][1] + dy, ch])));
}
// Three matzot under a white cover, 9 × 5; the bowl of salt water, 5 × 3;
// the goblet, 4 × 7 (0 filled, 1 plain); a small cup, 2 × 3; a book lying
// flat (4 × 2, 0 green, 1 red) and the books stacked (4 × 4); the day's
// plate of matzot, 11 × 4 (0 full, 1 one square taken).
const MATZOT = [".nnnnnnn.", "nnnnnnnnn", "TTTTTTTTT", "ttttttttt", "TTTTTTTTT"];
const BOWL = ["S333S", ".SSS.", "..3.."];
const GOBLET = [["SWWS", "SSS3", ".S3.", ".S3.", ".S3.", ".33.", "SSS3"], ["S33S", "SSS3", ".S3.", ".S3.", ".S3.", ".33.", "SSS3"]];
const CUP = ["SS", "S3", "33"];
const BOOK_FLAT = [["GGGG", "PPPG"], ["6666", "PPP6"]];
const STACK = ["GGGG", "PPPP", "6666", "PPPP"];
const D1_PLATE = [["..TtT.TtT..", ".TTTTTTTTT.", "iIIIIIIIIIi", ".iiiiiiiii."], ["......TtT..", ".TTTTTTTTT.", "iIIIIIIIIIi", ".iiiiiiiii."]];
// The prize (a small wrapped box, 5 × 5), a square of matzah (4 × 4), the
// napkin with the hidden half (6 × 4; 1 gone), a note (5 × 6).
const PRIZE = [".6.6.", "YY6YY", "66666", "YY6YY", "YY6YY"];
const PIECE = ["TTTT", "TtTt", "TTTT", "tTtT"];
const NAPKIN = [["..NN..", ".NNNN1", "NNNNN1", "1111T1"], ["......", "......", "......", "......"]];
const NOTE = ["..aa.", "..a.a", "..a..", "..a..", "aaa..", "aaa.."];
// The candle, 2 × 7: 0 unlit, 1 lit (one fixed flame). The feather (6 × 3),
// the wooden spoon (6 × 2), a wrapped paper twist (5 × 4; 1 gone), the
// paper bag (6 × 7; 0 open, 1 folded shut), a book held (4 × 5; 0 shut, 1 open).
const CANDLE = [["..", "..", "k.", "cc", "cc", "cc", "cc"], ["f.", "qf", "k.", "cc", "cc", "cc", "cc"]];
const FEATHER = ["....44", "..4445", "4455.."];
const SPOON = ["BB....", "BBBBB2"];
const PACKET = [["p...p", "pPPPp", "pPPPp", "p...p"], [".....", ".....", ".....", "....."]];
const SACK = [["P....P", "PPPPPP", "PPpPPP", "PPPPPP", "PPPPpP", "PPPPPP", "pppppp"], ["..pp..", "pppppp", "PpPPPP", "PPPPPP", "PPPpPP", "PPPPPP", "pppppp"]];
const BOOK = [["GGG.", "GPP.", "GPP.", "GPP.", "GGG."], ["PPPP", "PPPP", "PPPP", "PPPP", "6666"]];
// Laid out on a card, 14 × 7: 0 the unlit candle, the feather and the spoon; 1 the shut bag beside the feather and spoon.
const LAID_OUT = [
  stamp(stamp(stamp(blank(14, 7), CANDLE[0], 0, 0), FEATHER, 4, 3), SPOON, 8, 5),
  stamp(stamp(stamp(blank(14, 7), SACK[1], 0, 0), FEATHER, 7, 2), SPOON, 8, 5),
];
// The pan, 12 × 10 (an ember fire): 0 empty, 1 the bag in it, 2-3 low
// flames (never higher than 5 pixels), 4 embers, 5 dying, 6 ash. Only the
// fire holds the ember colours.
const PAN_FOOT = ["A3333333333A", ".AAAAAAAAAA.", "..AAAAAAAA..", "..A......A.."];
function pan(f) {
  const g = grid(12, 10), [P, H] = pen(g);
  if (f === 1) { H(4, 7, 3, "p"); H(3, 8, 4, "P"); H(3, 8, 5, "P"); P(5, 4, "p"); }
  if (f === 2) { P(4, 1, "F"); P(7, 2, "F"); H(3, 5, 2, "E"); H(6, 8, 3, "E"); H(2, 9, 4, "E"); P(5, 3, "F"); H(3, 8, 5, "E"); P(6, 4, "F"); }
  if (f === 3) { P(6, 1, "F"); P(4, 2, "F"); H(5, 8, 2, "E"); H(3, 5, 3, "E"); H(2, 9, 4, "E"); P(7, 3, "F"); H(3, 8, 5, "E"); P(4, 4, "F"); }
  if (f === 4) { H(3, 8, 5, "A"); P(4, 5, "E"); P(6, 5, "F"); P(8, 5, "E"); P(5, 4, "E"); }
  if (f === 5) { H(3, 8, 5, "A"); P(5, 5, "E"); P(7, 4, "H"); }
  if (f === 6) { H(3, 8, 5, "H"); H(4, 7, 4, "A"); }
  return stamp(out(g), PAN_FOOT, 0, 6);
}
const PAN = [0, 1, 2, 3, 4, 5, 6].map(pan);
const PAN_STATES = { empty: 0, laid: 1, flames: [2, 2], embers: 4, dying: 5, ash: 6 };
// The door in its frame with a step, 12 × 20: 0 shut, 1 ajar, 2 open (the flat dark doorway, nothing in it).
function door(f) {
  const g = grid(12, 20), [P, H, V] = pen(g);
  H(0, 11, 0, "7"); H(0, 11, 1, "7");
  for (let y = 2; y <= 17; y++) { H(0, 1, y, "7"); H(10, 11, y, "7"); H(2, 9, y, f === 0 ? "D" : "m"); }
  if (f === 0) { P(8, 10, "y"); V(2, 2, 17, "2"); H(3, 8, 5, "2"); H(3, 8, 13, "2"); }
  if (f === 1) { for (let y = 2; y <= 17; y++) H(5, 9, y, "D"); P(6, 10, "y"); V(5, 2, 17, "2"); }
  if (f === 2) V(9, 2, 17, "D");
  H(0, 11, 18, "B"); H(0, 11, 19, "2");
  return out(g);
}

const art = (frames, o) => ({ frames, pal: PE_PAL, ...o });
const snow = (frames) => art(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, f]) => [[k, art(f)], [`${k}Snow`, snow(f)]])),
  ...Object.fromEntries(SEATS.map((k) => [`bust_${k}`, art(dress(BUSTS, k))])),
  chair: art(CHAIR), table: art(TABLE_BASE), plate: art([plate()]), matzot: art([MATZOT]), bowl: art([BOWL]), goblet: art(GOBLET), cup: art([CUP]),
  bookFlat: art(BOOK_FLAT), stack: art([STACK]), d1plate: art(D1_PLATE), prize: art([PRIZE]), piece: art([PIECE]), napkin: art(NAPKIN), note: art([NOTE]),
  candle: art(CANDLE), feather: art([FEATHER]), spoon: art([SPOON]), packet: art(PACKET), sack: art(SACK), book: art(BOOK), laid: art(LAID_OUT),
  pan: art(PAN), door: art([0, 1, 2].map(door)),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const TURN = DOOR_SCENE ? ["questions", "hunt", "door"] : ["questions", "hunt"];
// After nightfall: a night whose sun is not rising (or not known to be).
const afterNightfall = (ctx) => ctx.phase === "night" && ctx.rising !== true;
// The table's states (its data): what stands on it and who sits at it.
const T0 = { plate: 0, matzot: 0, bowl: 0, goblet: 0, cups: 0, books: 0, stack: 0, d1: 0, read: -1, arm: 0, s0: 0, s1: 0, s2: 0, s3: 0 };
const LAIDT = { ...T0, plate: 1, matzot: 1, bowl: 1, goblet: 1, cups: SMALL_CUPS ? 1 : 0, books: 4 };
const ALL = { s0: 1, s1: 1, s2: 1, s3: 1 };
const TABLES = {
  cloth: { ...T0, goblet: 1, cups: SMALL_CUPS ? 1 : 0 }, laid: LAIDT, seated: { ...LAIDT, ...ALL }, after: { ...LAIDT, books: 0, stack: 1 }, d1: { ...T0, d1: 1 },
  unbooked: { ...LAIDT, books: 0 }, // laid, the books still to be brought
  d1gather: { ...T0, matzot: 1 }, d1seated: { ...T0, matzot: 1, ...ALL }, setdown: { ...T0, matzot: 1, goblet: 1, cups: SMALL_CUPS ? 1 : 0, ...ALL, s1: 0 },
};
// The scene of a sequence. st: the date's marks; n: the window's sequence
// count. → { scene (the about file's name), opener, now (the code's scene),
// rite (the seder's turn), table (its state), packets (twists on the
// cards), flameMs, ... }
function plan(ctx, st, n) {
  const s = st && typeof st === "object" ? st : {}, k = n | 0, c = cell(ctx), f = ctx.family;
  const dark = afterNightfall(ctx) || (!NIGHTFALL_STRICT && ctx.phase === "dusk");
  const P = {
    cell: c, dark, opener: null, rite: null, table: null, packets: false, storm: f === "storm", wild: f === "exceptional",
    wind: windOf(ctx) >= 2, flameMs: f === "storm" ? 0 : f === "rain" ? 3000 : 6000,
  };
  const one = (scene, now, more) => Object.assign(P, { scene, now: now || scene }, more);
  if (ctx.part === "lead") {
    if (dark) return one("search", s.done ? "lastlook" : "search", { packets: true });
    if (c === 0) return one("ready", "tools");
    if (c === 4) return one("ready");
    return one("hide", "hide", { packets: true });
  }
  const d1 = (ctx.dayIndex | 0) > 0;
  if (dark) {
    const table = d1 && !SECOND_TABLE_BY_DAY && !s.laid ? "setdown" : "seated";
    return one("rites", "seder", { opener: "seder", rite: TURN[(s.n | 0) % TURN.length], table });
  }
  if (!d1) {
    if (c === 0 || (c === 1 && !BURN_AT_DAWN)) return one("bag");
    if (c <= 2) return one("burn", "burn", { burned: !!s.burned });
    if (c === 3) return one("lay", "lay", { table: s.books ? "laid" : s.laid ? "unbooked" : "cloth" });
    return one("gather", "gather", { table: s.sat ? "seated" : "laid" });
  }
  if (c === 0) return one("late", "late", { table: "after" });
  if (c === 4) return one("gather", "gather", { table: SECOND_TABLE_BY_DAY ? (s.sat ? "seated" : "laid") : s.sat ? "d1seated" : "d1gather" });
  return one("matzah", k % 2 ? "walk" : "matzah", { table: "d1" });
}
// How many twists are hidden on these cards: two a card, at most PIECES.
const pieceCount = (cards) => Math.min(Math.max(3, Math.min(10, PIECES)), 2 * cards);

// ---- the people
const WHO = { parent: { name: "parent" }, guest: { name: "guest" }, elder: { name: "elder" }, young: { name: "youngest" } };
const UMB = [8, -12];
// A member: { kind, a, load }. o: indoor (the indoor look), umbrella (a free hand), searcher (no glow: the candle is the light).
function person(X, C, kind, o = {}) {
  const { run, S } = X, look = o.indoor ? X.inLook : X.look, adult = kind === "parent" || kind === "guest", k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[kind], WHO[kind].name, {
    speed: (o.speed || (adult ? 54 : 58)) * k, cycle: 480 / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: adult && o.umbrella ? UMB : null, strips: { snow: S[`${kind}Snow`] }, glow: o.searcher ? 0 : 60, mouth: adult ? [4, 8] : [3, 7] }),
  });
  a.kind = kind; a.adult = adult;
  return { kind, a, load: null };
}
const STAND = 6;
const holdF = (m) => (m.a.adult ? AF.hold : KF.hold);
const standOf = (m) => (m.load ? holdF(m) : STAND);
// Something carried in both hands (a plate, the pan, the bag, the candle): pinned at the hands.
function carry(X, m, sp, f = 0, look = "prop") {
  const [hx, hy] = m.a.adult ? [22, 20] : [17, 16];
  m.load = wearFrame(m.a.el, sp, Math.round(hx - sp.w / 2 + 4), hy - sp.h + 4, look, f);
  m.a.carry = m.a.adult ? AF.carry : KF.carry;
  return m.load;
}
function unload(m) { if (m.load) { m.load.remove(); m.load = null; } m.a.carry = null; }
const pinAt = (box, x, y) => { if (box) { box.style.left = `${Math.round(x)}px`; box.style.top = `${Math.round(y)}px`; } };
// The candle: lit, a steady glow round its flame inside its own box (it never pulses).
function candle(X, m, lit) {
  const { S } = X, box = carry(X, m, S.candle, lit ? 1 : 0, "candle");
  pinAt(box, m.a.adult ? 20 : 16, m.a.adult ? 4 : 2);
  if (lit) box.insertAdjacentHTML("beforeend", steadyGlowHtml(20, 3, 3, { opacity: 0.3, attrs: "data-candle" }));
  if (X.P.wind && !m.a.adult) m.a.carry = KF.shieldWalk;
  return box;
}
// The feather and the spoon in the sweeper's hands; held up, or low to the floor while sweeping.
function sweeper(X, m) {
  const { S } = X, adult = m.a.adult;
  m.feather = wearFrame(m.a.el, S.feather, adult ? 16 : 12, adult ? 10 : 8, "feather");
  m.spoon = wearFrame(m.a.el, S.spoon, adult ? 18 : 12, adult ? 18 : 14, "spoon");
  m.low = (on) => {
    if (adult) { pinAt(m.feather, on ? 20 : 16, on ? 22 : 10); pinAt(m.spoon, on ? 24 : 18, on ? 30 : 18); }
    else { pinAt(m.feather, on ? 16 : 12, on ? 16 : 8); pinAt(m.spoon, on ? 18 : 12, on ? 22 : 14); }
  };
  m.a.carry = adult ? AF.carry : KF.carry;
}
// How a figure answers the sky: a hand out under rain, snow or a storm, else a nod.
function lookUp(X, C, m) {
  const how = skyLook(X.ctx, { grey: true });
  if (how === "palm") C.pose(m.a, m.a.adult ? AF.reach : KF.reach);
  else nod(X.run, m.a);
  return C.wait(1300);
}
const faceTo = (a, x) => Math.sign(x - a.x) || 1;
const fade = (C, a, from, to, ms = 600) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], ms);
const slipOf = (X) => X.look.slip && { who: (m) => !m.load, min: 90, frame: 5 };

// A walk over the cards to a thing at viewport x on card el: the group
// stops there for beat(C, M) (the first, nearest the thing, faces it);
// without a route, along the bottom edge.
function visit(X, el, x, kinds, beat, o = {}) {
  const { run, side, look } = X, r = el && x != null ? routeToCard(run, el, side, { room: 56, whole: true }) : null, k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs: r ? r.legs : null, speed: 54 * k, cycle: 480 / k, stand: STAND }, async (C, legs) => {
    const M = kinds.map((kind) => person(X, C, kind, o.who ? o.who(kind) : {}));
    if (o.setup) o.setup(C, M);
    const L = legs && legs[r.k], d = L && legDir(L);
    const stops = L && beat ? [{ leg: r.k, x: onLeg(L, x - d * (o.off || 20)), action: () => safe(() => beat(C, M)) }] : [];
    return groupPass(C, legs, M, { side, gap: o.gap || 22, stops, stand: standOf, slip: slipOf(X) });
  });
}

// ---- the decorations
// The table on a wide card, kept for the window: drawn from its data.
function tableHtml(S, b) {
  const at = (sp, f, x, y) => frameHtml(sp, f, x * 2, y * 2);
  let h = "";
  SEATS.forEach((k, i) => {
    const x = TBL.seats[i];
    if (b[`s${i}`]) h += at(S[`bust_${k}`], b.read === i ? 1 : i === 1 && b.arm ? 2 : 0, x, TBL.top[i]);
    else h += at(S.chair, 0, x, 7);
  });
  if (b.arm && b.s1) h += at(S.prize, 0, ...TBL.prize);
  h += at(S.table, 0, 0, 0);
  if (b.goblet) h += at(S.goblet, GOBLET_FILL ? 0 : 1, ...TBL.goblet);
  if (b.cups) TBL.cups.forEach((x) => { h += at(S.cup, 0, x, TBL.cupY); });
  if (b.matzot) h += at(S.matzot, 0, ...TBL.matzot);
  if (b.plate) h += at(S.plate, 0, ...TBL.plate);
  if (b.bowl) h += at(S.bowl, 0, ...TBL.bowl);
  if (b.d1) h += at(S.d1plate, b.d1 - 1, ...TBL.d1);
  if (b.stack) h += at(S.stack, 0, ...TBL.stack);
  for (let i = 0; i < Math.min(4, b.books); i++) if (b.read !== i) h += at(S.bookFlat, i % 2, TBL.books[i], TBL.bookY);
  return `<div data-pe="table" data-state="${b.state || ""}" data-read="${b.read}">${h}</div>`;
}
function tableOn(X, state) {
  const { run, S, U } = X, data = { ...TABLES[state], state };
  if (propLive(U.table) && firstBox(U.table)) { propSet(run, U.table, data); return U.table; }
  if (propLive(U.table)) DECOR.retire(U.table);
  const c = pickCard(DECOR.forPass(run.owner), S.table.w + (X.narrow ? 26 : 60), { room: 64, own: ownCard(run) });
  if (!c) return (U.table = null);
  return (U.table = run.decorate({
    id: "table", zone: "centre-top", at: 0.5, inset: 6, sink: 2, w: S.table.w, h: S.table.h, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data,
    draw: (box) => { box.el.innerHTML = tableHtml(S, box.data); },
  }));
}
const setTable = (X, o) => { if (propLive(X.U.table)) propSet(X.run, X.U.table, o, false); };
// Viewport x of a table column (its pixels), in the table's box b.
const tx = (b, col) => b.x + (col + 1) * 2;
const seatX = (b, i) => tx(b, TBL.seats[i] + 4);
// The things on the table where they are set down (viewport x).
const PLACE = { plate: (b) => tx(b, TBL.plate[0] + 7), matzot: (b) => tx(b, TBL.matzot[0] + 4), bowl: (b) => tx(b, TBL.bowl[0] + 2), goblet: (b) => tx(b, TBL.goblet[0] + 2) };

// The wrapped twists: two decorations (a twist at a quarter and at three
// quarters of each card), on the first cards from the top. → { list: [{ d, s, el }], cards } or null.
function packetsOn(X, frame) {
  const { run, S, U, D } = X;
  if (U.packets) return U.packets;
  const cards = byTop(DECOR.forPass(run.owner), (c) => c.r - c.l >= 90 && c.room >= 64).slice(0, Math.ceil(PIECES / 2));
  if (cards.length < 2) return (U.packets = null);
  const n = pieceCount(cards.length), found = D.st.found | 0;
  const mk = (id, odd) => {
    const list = cards.map((c, i) => ({ el: c.el, frac: odd ? 0.72 : 0.28, frame: 2 * i + (odd ? 1 : 0) < found ? 1 : frame, k: 2 * i + (odd ? 1 : 0) })).filter((q) => q.k < n);
    return list.length ? cardSpots(run, id, list, { h: S.packet.h, sprite: () => S.packet }) : null;
  };
  const a = mk("packets", false), b = mk("packets2", true), all = [];
  for (const d of [a, b]) if (d) for (const s of d.data.spots) all.push({ d, s, k: s.k, el: s.el });
  all.sort((p, q) => p.k - q.k);
  return (U.packets = { list: all, n, cards });
}
// The pan for the burning on a card 110 px wide (hidden until it is set down).
function panOn(X, state, hidden) {
  const { run, S, U } = X;
  if (propLive(U.pan) && firstBox(U.pan)) return U.pan;
  const c = pickCard(DECOR.forPass(run.owner), 110, { room: 64, own: ownCard(run) });
  if (!c) return (U.pan = null);
  return (U.pan = emberFire(run, c, {
    id: "pan", sprite: S.pan, frames: PAN_STATES, lit: PAN, state, glow: 26, glowAt: [S.pan.w / 2, S.pan.h * 0.5], smokeAt: [S.pan.w / 2, S.pan.h * 0.3],
    inset: 20, sink: 2, grow: fadeIn, leave: fadeOut, data: { hidden: hidden ? 1 : 0, el: c.el },
    drawn: (box) => { box.el.style.opacity = box.data.hidden ? "0" : ""; },
  }));
}
// One small picture on a card other than the table's (the napkin, the door): kept for the window.
function spotOn(X, key, sp, o = {}) {
  const { run, U } = X;
  if (propLive(U[key]) && firstBox(U[key])) return U[key];
  const tb = propLive(U.table) && firstBox(U.table), tc = tb && tb.card;
  let el = null;
  if (o.same && tc && tc.width >= 190) el = tc.el;
  else {
    const c = pickCard(DECOR.forPass(run.owner).filter((k) => !tc || k.el !== tc.el), sp.w + 40, { room: 64, own: ownCard(run) });
    el = c && c.el;
  }
  if (!el) return (U[key] = null);
  return (U[key] = cardSpots(run, key, [{ el, frac: o.frac != null ? o.frac : 0.7, frame: 0 }], { h: sp.h, sprite: () => sp }));
}

// ---- along the bottom edge (no cards to play on)
const STROLL = {
  hide: [["elder", "packet"]], search: [[CHILD_HOLDS_CANDLE ? "young" : "parent", "candle"], [CHILD_HOLDS_CANDLE ? "parent" : "young", "sweep"]],
  burn: [["parent", "sack"]], table: [["parent", "matzot"], ["young", "book"]], family: [["parent", null], ["young", null], ["elder", null]],
};
// The search's stand-in keeps the indoor look (the lit candle is carried
// through the house, not out in the rain); the others walk out of doors.
function strollers(X, what) {
  const { run, side, S } = X;
  return castPass(run, { side, legs: null, stand: STAND }, async (C) => {
    const M = STROLL[what].map(([kind, prop]) => {
      const m = person(X, C, kind, { searcher: what === "search", umbrella: !prop, indoor: what === "search" });
      if (prop === "candle") candle(X, m, true);
      else if (prop === "sweep") sweeper(X, m);
      else if (prop) carry(X, m, S[prop], prop === "sack" ? 1 : 0);
      return m;
    });
    await Promise.all(M.map((m, i) => C.wait(i * 1400).then((ok) => ok && C.stroll(m.a, side, 11000))));
  });
}

// ---- the evening before
// The small hours (and 14 Nisan's: the shut bag): laid out on a card; the parent looks them over and goes.
async function laidOut(X, f) {
  const { run, S } = X, c = pickCard(DECOR.forDecor(run.owner), 90, { room: 56, own: ownCard(run) });
  const d = c && cardSpots(run, "laid", [{ el: c.el, frac: 0.5, frame: f }], { h: S.laid.h, sprite: () => S.laid });
  if (d && !(await run.sleep(600))) return;
  const s = d && d.data.spots[0];
  return visit(X, s && s.cx != null ? s.el : null, s && s.cx, ["parent"], async (C, [m]) => {
    const face = faceTo(m.a, s.cx);
    await $(C.hold([[m.a, STAND, face]], 900));
    await $(C.hold([[m.a, AF.reach, face]], f ? 1200 : 800));
    C.pose(m.a, STAND, face);
    nod(run, m.a);
    return C.wait(800);
  }, { who: () => ({ umbrella: true }), off: 22 });
}
// By day: the elder child sets the twists, the youngest points; once hidden,
// the two walk by and count. The pieces are hidden round the house: the
// indoor look, as for the search (the stroll along the bottom of the screen
// without cards is out of doors).
async function hide(X) {
  const { run, D, side } = X, look = X.inLook, hidden = !!D.st.hidden, Q = packetsOn(X, hidden ? 0 : 1);
  if (!Q) return strollers(X, "hide");
  if (!(await run.sleep(600))) return;
  const legs = routeVia(run, { side, room: 64, want: new Set(Q.cards.map((c) => c.el)), max: 4 });
  if (!legs) return strollers(X, "hide");
  const k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs, speed: 58 * k, cycle: 460 / k, stand: STAND }, async (C) => {
    const M = [person(X, C, "elder", { indoor: true }), person(X, C, "young", { indoor: true })];
    const at = Q.list.filter((q) => q.s.cx != null && legOnCard(legs, q.el) >= 0 && (q.s.frame === 1 || hidden));
    const stops = hidden ? at.slice(0, 1) : at.slice(0, 6);
    return groupPass(C, legs, M, {
      side, gap: 24, stand: STAND, slip: slipOf({ look }),
      stops: stops.map((q) => {
        const g = legOnCard(legs, q.el), L = legs[g];
        return { leg: g, x: onLeg(L, q.s.cx + legDir(L) * 10), action: () => safe(async () => {
          const [e, y] = M, face = faceTo(e.a, q.s.cx);
          if (hidden) {
            await $(C.hold([[e.a, [KF.reach, STAND], face], [y.a, [STAND, KF.reach], face]], 1600, 400));
            nod(run, y.a);
            return C.wait(500);
          }
          await $(C.hold([[e.a, STAND, -face]], 450));
          await $(C.hold([[e.a, STAND, face]], 350));
          C.pose(e.a, KF.reach, face);
          spotFrame(q.d, q.s, 0);
          diaryMark(X.D, "hidden");
          C.pose(y.a, KF.reach, face);
          await $(C.wait(700));
          C.pose(e.a, STAND, face); C.pose(y.a, STAND);
          return C.wait(200);
        }) };
      }),
    });
  });
}
// Dusk: the parent hands the unlit candle to the child; they look at the sky and walk on.
function ready(X) {
  const { run, side, look, P } = X, k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, speed: 52 * k, cycle: 480 / k, stand: STAND }, async (C, legs) => {
    const pa = person(X, C, "parent"), ch = person(X, C, "young"), M = [pa, ch];
    candle(X, pa, false);
    pa.feather = wearFrame(pa.a.el, X.S.feather, 2, 14, "feather");
    pa.spoon = wearFrame(pa.a.el, X.S.spoon, 0, 20, "spoon");
    const stops = legs && !P.wild ? [{ leg: Math.min(1, legs.length - 1), x: (legs[Math.min(1, legs.length - 1)].x0 + legs[Math.min(1, legs.length - 1)].x1) / 2, action: () => safe(async () => {
      const face = faceTo(pa.a, ch.a.x);
      await $(C.hold([[pa.a, AF.hold, face], [ch.a, KF.reach, -face]], 900));
      unload(pa);
      candle(X, ch, false);
      C.pose(pa.a, STAND, face); C.pose(ch.a, KF.hold, -face);
      await $(C.wait(500));
      await Promise.all([lookUp(X, C, pa), lookUp(X, C, ch)]);
      C.pose(pa.a, STAND); C.pose(ch.a, KF.hold);
      return C.wait(300);
    }) }] : [];
    return groupPass(C, legs, M, { side, gap: 26, stops, stand: standOf, slip: slipOf(X) });
  });
}
// After nightfall: the search. The child lights the way with the candle; the
// parent sweeps each twist into the spoon with the feather and tips it into
// the bag. Three a sequence; when all are found, one more look and the bag folded shut.
async function search(X) {
  const { run, D, side, P } = X, Q = packetsOn(X, 0);
  if (!Q) return strollers(X, "search");
  if (!(await run.sleep(600))) return;
  const found = D.st.found | 0, batch = P.now === "lastlook" ? [] : Q.list.filter((q) => q.k >= found).slice(0, 3);
  const want = new Set((batch.length ? batch : Q.list).map((q) => q.el));
  const legs = routeVia(run, { side, room: 64, want, max: 3 });
  if (!legs) return strollers(X, "search");
  const [lightK, sweepK] = CHILD_HOLDS_CANDLE ? ["young", "parent"] : ["parent", "young"];
  return castPass(run, { side, legs, speed: 46, cycle: 520, stand: STAND }, async (C) => {
    const li = person(X, C, lightK, { indoor: true, searcher: true, speed: 46 }), sw = person(X, C, sweepK, { indoor: true, searcher: true, speed: 46 });
    candle(X, li, true);
    sweeper(X, sw);
    const sack = wearFrame(sw.a.el, X.S.sack, 0, sw.a.adult ? 16 : 10, "sack", 0);
    const low = li.a.adult ? AF.hold : KF.crouch, sweepF = sw.a.adult ? [AF.sweep, AF.sweep + 1] : [KF.crouch, KF.reach];
    const stops = [];
    for (const q of batch) {
      const g = legOnCard(legs, q.el);
      if (g < 0 || q.s.cx == null) continue;
      const L = legs[g], d = legDir(L);
      stops.push({ leg: g, x: onLeg(L, q.s.cx + d * 16), action: () => safe(async () => {
        C.pose(li.a, low, -d);
        await $(C.hold([[sw.a, STAND, d]], 500));
        sw.low(true);
        await $(C.hold([[sw.a, sweepF, d]], 1500, 375));
        spotFrame(q.d, q.s, 1);
        diaryMark(X.D, "found", Math.max(X.D.st.found | 0, q.k + 1));
        if ((X.D.st.found | 0) >= Q.n) diaryMark(X.D, "done");
        sw.low(false);
        await $(C.hold([[sw.a, sw.a.adult ? AF.reach : KF.reach, -d]], 600));
        C.pose(sw.a, STAND, d); C.pose(li.a, li.a.adult ? AF.hold : KF.hold, d);
        return C.wait(300);
      }) });
    }
    if (!batch.length) {
      const g = legs.length > 1 ? 1 : 0, L = legs[g];
      stops.push({ leg: g, x: (L.x0 + L.x1) / 2, action: () => safe(async () => {
        const d = legDir(L);
        C.pose(li.a, low, d);
        await $(C.hold([[sw.a, STAND, d]], 1400));
        setFrame(sack, X.S.sack, 1);
        nod(run, sw.a);
        C.pose(li.a, li.a.adult ? AF.hold : KF.hold, d);
        return C.wait(700);
      }) });
    }
    return groupPass(C, legs, [li, sw], { side, gap: 24, stops, stand: (m) => (m === li ? (m.a.adult ? AF.hold : KF.hold) : STAND), slip: false });
  });
}

// ---- 14 Nisan by day
// The burning: the pan set down, the bag in it, low steady flames, embers, ash; the children a step away.
async function burn(X) {
  const { run, P, D, side, look, S } = X, done = !!D.st.burned, d = panOn(X, done ? "dying" : "empty", !done);
  const b = d && firstBox(d);
  if (!b) return strollers(X, "burn");
  if (!(await run.sleep(500))) return;
  const px = b.x + b.w / 2, r = routeToCard(run, b.card.el, side, { room: 56, whole: true }), k = look.hurry ? LOOKS.HURRY : 1;
  if (!r) return strollers(X, "burn");
  return castPass(run, { side, legs: r.legs, speed: 50 * k, cycle: 480 / k, stand: STAND }, async (C, legs) => {
    const M = [person(X, C, "parent"), person(X, C, "elder"), person(X, C, "young")], pa = M[0];
    if (!done) carry(X, pa, S.pan, 0);
    const L = legs[r.k], dir = legDir(L);
    const stops = [{ leg: r.k, x: onLeg(L, px - dir * 22), action: () => safe(async () => {
      const face = faceTo(pa.a, px);
      M.forEach((m) => C.pose(m.a, standOf(m), face));
      if (!done) {
        await $(C.hold([[pa.a, AF.hold, face]], 500));
        unload(pa);
        setDecor(d, "hidden", 0);
        C.pose(pa.a, STAND, face);
        await $(C.wait(700));
        const bag = carry(X, pa, S.sack, 1);
        pinAt(bag, 16, 10);
        await $(C.hold([[pa.a, AF.reach, face]], 600));
        unload(pa);
        await emberSet(run, d, "laid", 900);
        C.pose(pa.a, STAND, face);
        await $(C.wait(800));
        if (P.flameMs) { await emberSet(run, d, "flames", 1500); diaryMark(D, "burned"); await $(C.wait(P.flameMs)); }
        else diaryMark(D, "burned");
        await emberSet(run, d, "embers", 2000);
        return C.wait(1200);
      }
      await emberSet(run, d, "ash", 2500);
      await $(C.hold([[pa.a, AF.reach, face]], 900));
      C.pose(pa.a, STAND, face);
      nod(run, pa.a);
      return C.wait(800);
    }) }];
    return groupPass(C, legs, M, { side, gap: 20, stops, stand: standOf, slip: slipOf(X) });
  });
}

// ---- at the table (indoors)
// A scene at the table on its card: the table in the plan's state, the leg along its card.
async function atTable(X, state, script, fallback = "table") {
  const { run } = X, d = tableOn(X, state);
  if (d && !(await run.sleep(500))) return;
  const pl = d && propLeg(run, d, 64);
  if (!pl || !pl.box) return strollers(X, fallback);
  return castPass(run, { side: X.side, legs: [pl.leg], speed: 50, cycle: 480, stand: STAND }, async (C) => script(C, pl.leg, firstBox(d) || pl.box, d));
}
const stepIn = (C, L, m, x, d) => routeStepIn({ C, L }, m.a, onLeg(L, x), d, 600, L.y, standOf(m));
const stepOut = async (C, m) => { await $(fade(C, m.a, 1, 0, 600)); return true; };
const sitDown = async (X, C, m, i) => { await $(fade(C, m.a, 1, 0, 600)); setTable(X, { [`s${i}`]: 1 }); return true; };
// The afternoon: the goblet and the cups already stand on the cloth (nobody
// lifts them); the plate, the covered matzot and the bowl are set beside them; then a book at each place.
const lay = (X) => atTable(X, X.P.table, async (C, L, b) => {
  const { S, D } = X;
  if (D.st.laid) {
    // the books brought to the places one by one (once brought, the
    // youngest goes round them again and touches each)
    const y = person(X, C, "young", { indoor: true }), bring = X.P.table === "unbooked";
    if (bring) carry(X, y, S.book, 0);
    await stepIn(C, L, y, seatX(b, 0) - 14, 1);
    for (let i = 0; i < 4; i++) {
      await $(C.walk(y.a, L, onLeg(L, seatX(b, i))));
      C.pose(y.a, KF.reach, 1);
      if (bring) setTable(X, { books: i + 1 });
      await $(C.wait(500));
    }
    if (bring) diaryMark(D, "books");
    unload(y);
    await $(C.walk(y.a, L, onLeg(L, seatX(b, 3) + 24)));
    return stepOut(C, y);
  }
  const put = async (m, sp, key, from, more = {}) => {
    carry(X, m, sp, 0);
    await stepIn(C, L, m, from, faceTo({ x: from }, PLACE[key](b)));
    await $(C.walk(m.a, L, onLeg(L, PLACE[key](b) - faceTo({ x: from }, PLACE[key](b)) * 10)));
    C.pose(m.a, holdF(m), faceTo(m.a, PLACE[key](b)));
    await $(C.wait(400));
    unload(m);
    setTable(X, { [key]: 1, ...more });
    C.pose(m.a, STAND);
    return C.wait(300);
  };
  const pa = person(X, C, "parent", { indoor: true }), el = person(X, C, "elder", { indoor: true }), y = person(X, C, "young", { indoor: true });
  const left = b.x - 14, right = b.x + b.w + 14;
  await put(pa, S.plate, "plate", left);
  await put(el, S.matzot, "matzot", right);
  await put(y, S.bowl, "bowl", right + 20);
  diaryMark(D, "laid");
  await $(C.wait(900));
  await Promise.all([pa, el, y].map((m, i) => C.wait(i * 250).then((ok) => ok && stepOut(C, m))));
  return true;
});
// Dusk: the guest comes over the cards, the parent waves, and the four sit down one by one.
async function gather(X) {
  const { run, D, side, P } = X, d = tableOn(X, P.table);
  if (d && !(await run.sleep(500))) return;
  const b = d && firstBox(d);
  if (!b) return strollers(X, "table");
  if (D.st.sat) {
    return atTable(X, P.table, async (C, L, bx) => {
      const y = person(X, C, "young", { indoor: true });
      setTable(X, { s3: 0 });
      await stepIn(C, L, y, seatX(bx, 3), -1);
      await $(lookUp(X, C, y));
      C.pose(y.a, STAND);
      await $(C.wait(500));
      await sitDown(X, C, y, 3);
      return C.wait(1500);
    });
  }
  const r = routeToCard(run, b.card.el, side, { room: 56 }), pl = propLeg(run, d, 64);
  const legs = r ? r.legs : pl && pl.box ? [pl.leg] : null;
  if (!legs) return strollers(X, "table");
  const g = r ? r.k : 0, k = X.look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs, speed: 54 * k, cycle: 480 / k, stand: STAND }, async (C) => {
    const L = legs[g], dir = legDir(L), host = { C, L };
    const fam = [["parent", 1], ["elder", 2], ["young", 3]].map(([kind, i]) => ({ ...person(X, C, kind, { indoor: true }), i }));
    const guest = { ...person(X, C, "guest", { umbrella: true }), i: 0, g: null };
    const end = dir > 0 ? b.x - 16 : b.x + b.w + 16;
    await Promise.all(fam.map((m, j) => C.wait(j * 300).then((ok) => ok && routeStepIn(host, m.a, onLeg(L, seatX(b, m.i) - dir * 6), -dir, 700))));
    const arrive = walkRoute(C, legs, guest, g, onLeg(L, end), { slip: (m, gg) => !!X.look.slip && gg === 0 && !guest.slipped && (guest.slipped = true) });
    await $(C.wait(1200));
    await $(C.hold([[fam[0].a, AF.wave, -dir]], 1400));
    C.pose(fam[0].a, STAND, -dir);
    if (!(await arrive)) return false;
    LOOKS.inside(guest.a.el);
    C.pose(guest.a, STAND, dir);
    nod(run, fam[0].a);
    await $(C.wait(600));
    diaryMark(D, "sat");
    await $(C.walk(guest.a, L, onLeg(L, seatX(b, 0))));
    await sitDown(X, C, guest, 0);
    for (const m of fam) { await $(C.wait(450)); await sitDown(X, C, m, m.i); }
    return C.wait(1500);
  });
}
// After nightfall: the seder. The reading passes round the table, then one of the evening's turns.
const seder = (X) => atTable(X, X.P.table, async (C, L, b) => {
  const { S, D, P, run } = X;
  if (P.table === "setdown") {
    const pa = person(X, C, "parent", { indoor: true }), dir = 1;
    await stepIn(C, L, pa, PLACE.plate(b) - 14, dir);
    for (const [key, more] of [["plate", {}], ["bowl", { books: 4 }]]) {
      await $(C.walk(pa.a, L, onLeg(L, PLACE[key](b) - 12)));
      C.pose(pa.a, AF.reach, 1);
      await $(C.wait(500));
      setTable(X, { [key]: 1, ...more });
      C.pose(pa.a, STAND, 1);
      await $(C.wait(300));
    }
    diaryMark(D, "laid");
    await $(C.walk(pa.a, L, onLeg(L, seatX(b, 1))));
    await sitDown(X, C, pa, 1);
    await $(C.wait(600));
  }
  for (let i = 0; i < 4; i++) { setTable(X, { read: i }); await $(C.wait(1500)); }
  setTable(X, { read: -1 });
  diaryMark(D, "n", (D.st.n | 0) + 1);
  await $(C.wait(600));
  let rite = P.rite;
  const nap = rite === "hunt" ? spotOn(X, "napkin", S.napkin) : null;
  const dr = rite === "door" ? spotOn(X, "door", S.door, { same: true, frac: 0.92 }) : null;
  if ((rite === "hunt" && !nap) || (rite === "door" && !dr)) rite = "questions";
  if (nap || dr) await $(C.wait(500));
  if (rite === "questions") return questions(X, C, L, b);
  if (rite === "hunt") return hunt(X, C, L, b, nap);
  return doorway(X, C, L, b, dr);
});
// The youngest stands at the table's end with an open book; four notes rise; the parent's book goes up in answer.
async function questions(X, C, L, b) {
  const { run, S, P } = X, y = person(X, C, "young", { indoor: true }), end = b.x + b.w + 14;
  setTable(X, { s3: 0 });
  carry(X, y, S.book, 1);
  await stepIn(C, L, y, end, -1);
  for (let i = 0; i < 4; i++) {
    const p = onActor(y.a, [10, 0]);
    rise(run, run.stage, S.note, p.x, p.y, { up: 22, ms: 1700, dx: P.wind ? 12 : (i % 2 ? 4 : -4), clear: true });
    await $(C.wait(1500));
  }
  setTable(X, { read: 1 });
  await $(C.wait(1500));
  setTable(X, { read: -1 });
  unload(y);
  await $(C.walk(y.a, L, onLeg(L, seatX(b, 3))));
  await sitDown(X, C, y, 3);
  return C.wait(800);
}
// The hunt: the napkin waits on another card; the children look, the youngest finds it and carries it back; the prize.
async function hunt(X, C, L, b, nap) {
  const { run, S, side } = X, s = nap.data.spots[0];
  spotFrame(nap, s, 0); // hidden again (a later hunt in the same window)
  const legs = routeVia(run, { side, start: b.card.el, want: new Set([s.el]), room: 56, max: 3 }), kp = legs ? legOnCard(legs, s.el) : -1;
  if (!legs || kp <= 0 || legOnCard(legs, b.card.el) !== 0 || s.cx == null) return questions(X, C, L, b);
  const route = legs.slice(0, kp + 1), back = route.slice().reverse().map((g) => ({ ...g, x0: g.x1, x1: g.x0 }));
  const y = { ...person(X, C, "young", { indoor: true }), g: 0 }, e = { ...person(X, C, "elder", { indoor: true }), g: 0 };
  setTable(X, { s2: 0, s3: 0 });
  const R0 = route[0];
  await Promise.all([stepIn(C, R0, e, seatX(b, 2), legDir(R0)), stepIn(C, R0, y, seatX(b, 3), legDir(R0))]);
  const Lp = route[kp], dp = legDir(Lp), wrong = onLeg(Lp, s.cx - dp * 60);
  await Promise.all([walkRoute(C, route, y, kp, wrong), C.wait(500).then((ok) => ok && walkRoute(C, route, e, kp, onLeg(Lp, wrong - dp * 24)))]);
  await $(C.hold([[y.a, KF.crouch, dp], [e.a, KF.crouch, dp]], 1100));
  await $(C.walk(y.a, Lp, onLeg(Lp, s.cx - dp * 10)));
  await $(C.hold([[y.a, KF.crouch, dp]], 700));
  spotFrame(nap, s, 1);
  carry(X, y, S.napkin, 0);
  await $(C.hold([[y.a, KF.cheer, dp]], 900));
  bob(run, e.a, [0, -3, 0], 500);
  C.pose(y.a, KF.hold, -dp);
  const home = onLeg(back[back.length - 1], seatX(b, 3) + 10);
  y.g = 0; e.g = 0;
  await Promise.all([walkRoute(C, back, y, back.length - 1, home), C.wait(400).then((ok) => ok && walkRoute(C, back, e, back.length - 1, onLeg(back[back.length - 1], seatX(b, 2))))]);
  unload(y);
  setTable(X, { arm: 1 });
  C.pose(y.a, KF.reach, -1);
  await $(C.wait(1200));
  setTable(X, { arm: 0 });
  carry(X, y, S.prize, 0);
  C.pose(y.a, KF.cheer, -1);
  await $(C.wait(800));
  await sitDown(X, C, e, 2);
  unload(y);
  await sitDown(X, C, y, 3);
  return C.wait(800);
}
// The door: the youngest opens it and stands still beside it; for three seconds nothing moves; then it is shut.
async function doorway(X, C, L, b, dr) {
  const { run, side } = X, s = dr.data.spots[0];
  if (s.cx == null) return questions(X, C, L, b);
  const same = s.el === b.card.el;
  let legs = [L], k = 0;
  if (!same) {
    const r = routeVia(run, { side, start: b.card.el, want: new Set([s.el]), room: 56, max: 3 }), kp = r ? legOnCard(r, s.el) : -1;
    if (!r || kp <= 0 || legOnCard(r, b.card.el) !== 0) return questions(X, C, L, b);
    legs = r.slice(0, kp + 1); k = kp;
  }
  const y = { ...person(X, C, "young", { indoor: true }), g: 0 }, R0 = legs[0], Lk = legs[k];
  setTable(X, { s3: 0 });
  await stepIn(C, R0, y, seatX(b, 3), legDir(R0));
  const dd = same ? faceTo(y.a, s.cx) : legDir(Lk), before = onLeg(Lk, s.cx - dd * 18);
  if (same) await $(C.walk(y.a, Lk, before)); else await $(walkRoute(C, legs, y, k, before));
  const frame = (f) => spotFrame(dr, s, f);
  C.pose(y.a, KF.reach, dd);
  await $(C.wait(500));
  frame(1); await $(C.wait(600)); frame(2);
  C.pose(y.a, STAND, dd);
  await $(C.wait(3000));
  C.pose(y.a, KF.reach, dd);
  frame(1); await $(C.wait(600)); frame(0);
  C.pose(y.a, STAND, -dd);
  await $(C.wait(400));
  if (same) await $(C.walk(y.a, Lk, onLeg(Lk, seatX(b, 3))));
  else {
    const back = legs.slice().reverse().map((g) => ({ ...g, x0: g.x1, x1: g.x0 }));
    y.g = 0;
    await $(walkRoute(C, back, y, back.length - 1, onLeg(back[back.length - 1], seatX(b, 3))));
  }
  await sitDown(X, C, y, 3);
  return C.wait(800);
}

// ---- 15 Nisan
// The small hours: the table after the meal; the parent leads the yawning youngest off, the prize in hand.
const late = (X) => atTable(X, "after", async (C, L, b) => {
  const pa = person(X, C, "parent", { indoor: true }), y = person(X, C, "young", { indoor: true }), d = legDir(L);
  carry(X, y, X.S.prize, 0);
  await Promise.all([stepIn(C, L, pa, seatX(b, 1), d), stepIn(C, L, y, seatX(b, 3), -d)]);
  await $(C.hold([[y.a, KF.yawn, -d]], 1500));
  C.pose(y.a, KF.hold, -d);
  await $(C.hold([[pa.a, AF.reach, d]], 800));
  C.pose(pa.a, STAND, -d);
  await $(C.walk(y.a, L, onLeg(L, seatX(b, 1) - d * 16)));
  await $(C.hold([[y.a, KF.yawn, -d]], 900));
  y.a.speed = 40; pa.a.speed = 40;
  await Promise.all([C.walk(pa.a, L, L.x0), C.wait(500).then((ok) => ok && C.walk(y.a, L, L.x0))]);
  await Promise.all([stepOut(C, pa), stepOut(C, y)]);
  return true;
}, "family");
// By day: matzah at the table; the youngest takes a square and eats it, the parent stands by.
const matzah = (X) => atTable(X, "d1", async (C, L, b) => {
  const pa = person(X, C, "parent", { indoor: true }), y = person(X, C, "young", { indoor: true }), px = tx(b, TBL.d1[0] + 5);
  await Promise.all([stepIn(C, L, pa, px - 30, 1), C.wait(300).then((ok) => ok && stepIn(C, L, y, px + 30, -1))]);
  await $(C.walk(y.a, L, onLeg(L, px + 14)));
  await $(C.hold([[y.a, KF.reach, -1]], 600));
  setTable(X, { d1: 2 });
  const piece = wearFrame(y.a.el, X.S.piece, 12, 6, "piece");
  await $(C.hold([[y.a, KF.mouth, -1]], 1600));
  piece.remove();
  nod(X.run, pa.a);
  await $(C.wait(1200));
  await Promise.all([stepOut(C, pa), C.wait(300).then((ok) => ok && stepOut(C, y))]);
  return true;
}, "family");
// By day: the four stroll over the cards, the youngest skipping ahead.
function walk(X) {
  const { run, side, look, P } = X, k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, speed: 50 * k, cycle: 500 / k, stand: STAND }, async (C, legs) => {
    const M = [person(X, C, "young"), person(X, C, "elder"), person(X, C, "parent", { umbrella: true }), person(X, C, "guest", { umbrella: true })];
    if (!legs) { await Promise.all(M.map((m, i) => C.wait(i * 1200).then((ok) => ok && C.stroll(m.a, side, 11000)))); return true; }
    const g = legs.length > 1 ? 1 : 0, L = legs[g];
    const stops = P.wild ? [] : [{ leg: g, x: (L.x0 + L.x1) / 2 + legDir(L) * 30, who: (m) => m.kind === "young", action: (m) => safe(async () => {
      if (!P.storm) for (let i = 0; i < 2; i++) await $(C.jump(m.a, m.a.x, m.a.y, 8, 4, 380));
      C.pose(m.a, STAND, -legDir(L));
      return C.wait(900);
    }) }];
    return groupPass(C, legs, M, { side, gap: 26, lag: (i) => (i === 0 ? 0 : (900 + i * 480)), stops, stand: STAND, beat: "each", slip: slipOf(X) });
  });
}

const RUN = { tools: (X) => laidOut(X, 0), bag: (X) => laidOut(X, 1), hide, ready, search, lastlook: search, burn, lay, gather, seder, late, matzah, walk };
// The code's scenes, and the about file's names for those it folds into one.
const SCENES = [...Object.keys(RUN), "rites", { tools: "ready", lastlook: "search", walk: "matzah", questions: "rites", hunt: "rites", door: "rites" }];

// ---- one sequence
async function show(run, ctx) {
  const U = run.pe || (run.pe = { seq: 0, table: null, pan: null, packets: null, napkin: null, door: null }), n = U.seq++;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "peDate"), P = plan(ctx, D.st, n);
  const X = { run, ctx, P, D, U, n, S: sprites(), side: n % 2 ? -1 : 1, narrow: innerWidth < 500, look: LOOKS.of(ctx), inLook: LOOKS.of(ctx, { indoor: true }) };
  await RUN[P.now](X);
  return run.sleep(1500);
}

defineSeason({
  id: "passover-us",
  name: "Passover",
  since: "0.3.2",
  cultures: ["usa"],
  region: "Jewish communities",
  date: DATE.hebrew(1, 14, 2),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "afternoon" },
    actor: { name: "the youngest", select: '[data-sf-actor="youngest"]' },
    decor: { name: "the table", id: "table", min: 1 },
  },
  internals: {
    ART, PE_PAL, PEOPLE, ADULT, KID, AF, KF, TBL, TABLES, SEATS, FOODS, PLATE_LAYOUT, PAN, PAN_STATES, LAID_OUT, CANDLE, TURN, SCENES,
    PLATE_SIX, DOOR_SCENE, CHILD_HOLDS_CANDLE, PIECES, NIGHTFALL_STRICT, SECOND_TABLE_BY_DAY, BURN_AT_DAWN, GOBLET_FILL, SMALL_CUPS,
    sprites, plan, pieceCount, plate, pan, door, tableHtml,
  },
});
} // end of the show's own code
}
