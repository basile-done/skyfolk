// Skyfolk 0.3.4, show file "fastnacht-day-us": built from src/seasons/fastnacht-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "fastnacht-day-us";
export const helpers = ["diary","embers","props","route","trail"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, actorAt, actorNamed, blank, blankFirst, bob, cardLeg, cardPass, cast, castPass, cell, defineSeason, diaryMark, diaryOf, dots, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, followTrail, fr, frameHtml, grid, groupPass, kit, lazyArt, legDir, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propLive, propSet, puff, px, rise, route, routeStepIn, routeToCard, safe, setDecor, setFrame, shown, snowTop, stretchLeg, tint, trailPose, walkOff, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// fastnacht-day-us: Fastnacht Day, Shrove Tuesday (Pennsylvania Dutch; the day: before light the cook fries doughnuts in an iron pot on the kitchen stove, the smell brings the family down the stairs one by one and the last one down, a lad still in his nightcap, is teased as the Fastnacht; in the afternoon the farmer rubs the frying fat on the plough, the hoe and the scythe; at dusk the family carries a tray off to the supper; Ash Wednesday after: the same lad is last down again and carries the stove's ashes out to the ash pile)
//
// One kitchen on one card: the foot of the stairs (three steps, a banister,
// the dark opening above), the table with the plate, the iron stove with the
// pot on it and its firebox door. The stove is an ember fire (helper family
// embers): only the firebox door holds the ember colours, so the glow shows
// only while it burns; it is steady in every weather, as it is indoors.
// Figures in the kitchen wear nothing for the weather outside (the indoor
// look); out on the cards they take the shared looks.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   Shrove Tuesday: the small hours and dawn "fry" (the stove lit, the
//     doughnuts lifted from the pot onto the plate, the smell drifting up the
//     stairs); morning "wake" (the family down the stairs one by one, the
//     lad last in his nightcap: the three point and laugh, he shrugs and
//     still gets his doughnut); afternoon "tools" (the fat rubbed on the
//     plough, the hoe and the scythe); dusk "supper" (the tray carried off,
//     the lad a long way behind); "tag" (the lad crosses the cards and the
//     child follows in his steps) takes turns with each of the three by day;
//     the evening "bed" (the tease first if the morning did not come, the
//     tools by lantern on alternate windows if the afternoon did not come,
//     then up the stairs one by one, the lad first).
//   Ash Wednesday: the small hours "cold" (the stove cold, the plate bare),
//     dawn "rise" (three wait at the foot of the stairs), morning "ashes"
//     (the same lad last down again; he carries the stove's ashes out to the
//     ash pile), then by day "tidy" (the fork hung up) taking turns with the
//     ashes until they have been seen, and the evening "bed".
// The date remembers the stove lit before light (lit), the tease (teased),
// the tools greased (greased) and the ashes carried (ashes), each set the
// moment it is seen.

// ---- art
const FN_PAL = {
  ...PAL, ...EMBER,
  Q: "#b9772f", q: "#e0aa5c", // a doughnut and its light; n the sugar
  I: "#3b3f46", i: "#5d636d", M: "#a4532c", G: "#cfd6de", // iron, its light, a rust speck, the greased shine
  W: "#8a5a34", C: "#efe6d2", c: "#cfc3a8", // wood (l its light); cream cloth and its shade
  R: "#a8502f", x: "#7d7f86", K: "#4f5d6b", O: "#6b6b34", U: "#d1a12d", D: "#a3443c", // sweater, grey, slate cap, olive jacket, mustard, the nightcap
  z: "#55575c", // wet ash
};

// The grown-ups, 12 × 18, facing right, drawn once with placeholders (X
// hair, J top, T trousers or skirt, L legs, B shoes) and dressed per figure
// with tint. Rows 0-12 the body, 13-17 the legs.
const TOP = [
  "....XXXX....", "...XXXXXX...", "...XXsssss..", "...Xssskss..", "...XXssss...", ".....ss.....", "...JJJJJJ...",
  "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...JJJJJJ...", "...TTTTTT...",
];
const LEGS = [
  ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".BB......BBB"],
  ["....TTTT....", "....TTT.....", "....TT......", "....TT......", "....BBB....."],
  ["...TT..TT...", "...TT...TT..", "..TT.....TT.", "..TT.....TT.", "..BB.....BBB"],
  ["....TTTT....", ".....TT.....", ".....TT.....", ".....TT.....", ".....BBB...."],
  ["..TT...TT...", ".TT.....TT..", ".BB......BB.", "............", "............"],
  [".TT......TT.", "TT........TT", "BB........BB", "............", "............"],
  ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "..BBB..BBB.."],
];
// The cook's skirt to mid-shin, her stockings (L) and shoes below.
const SKIRT = [
  ["..TTTTTTT...", "..TTTTTTTT..", "...LL..LL...", "..LL....LL..", "..BB....BBB."],
  ["..TTTTTTT...", "..TTTTTTTT..", "....LLL.....", "....LL......", "....BBB....."],
  ["..TTTTTTT...", "..TTTTTTTT..", "...LL...LL..", "...LL....LL.", "...BB....BBB"],
  ["..TTTTTTT...", "..TTTTTTTT..", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..TTTTTTTT..", ".TTTTTTTTT..", "..LL...LL...", "..BB...BB...", "............"],
  [".TTTTTTTTT..", "TTTTTTTTTTT.", "LL.......LL.", "BB.......BB.", "............"],
  ["..TTTTTTT...", "..TTTTTTTT..", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
// Arms and faces, rows replaced on TOP.
const ARM = {
  side: {}, swing: { 9: ".sJJJJJJ.s.." }, up: { 6: ".s.JJJJJJ.s.", 9: "...JJJJJJ..." }, wide: { 8: "sJJJJJJJJJJs", 9: "...JJJJJJ..." },
  fork: { 8: "..JJJJJJJJs.", 9: "...JJJJJJ.sI", 10: "...JJJJJJ..I" }, // the long fork down in the pot
  lift: { 5: ".....ss...Q.", 6: "...JJJJJJ.I.", 7: "..JJJJJJJJs.", 9: "..sJJJJJJ..." }, // a doughnut up on its tines
  point: { 4: "...XXsssk...", 7: "..JJJJJJJJss", 9: "..sJJJJJJ..." }, // pointing, laughing
  out: { 8: "..JJJJJJJJss", 9: "..sJJJJJJ..." }, // a hand out (the stove, the table)
  carry: { 8: "..JJJJJJJJss", 9: "...JJJJJJ..." }, // both hands out under the tray
  eat: { 4: "...XXssssQ..", 5: ".....ss.s...", 6: "...JJJJJJs..", 9: "..sJJJJJJ..." },
  rub: { 9: "..sJJJJJJ...", 10: "...JJJJJJsC.", 11: "...JJJJJJ.C." }, // the rag on a tool
  rub2: { 9: "..sJJJJJJ...", 10: "...JJJJJJ.sC", 11: "...JJJJJJ..C" },
  peer: { 2: "...XXssssss.", 6: "...JJJJJJ.s.", 7: "..JJJJJJJJs.", 9: "..sJJJJJJ..." }, // a hand over the eyes
  stretch: { 4: "...XXsskk...", 5: ".s...ss...s.", 6: ".sJJJJJJJJs.", 9: "...JJJJJJ..." }, // a stretch and a yawn
  rubEye: { 3: "...Xsssass..", 5: ".....ss.s...", 6: "...JJJJJJs..", 9: "..sJJJJJJ..." },
  shrug: { 6: ".s.JJJJJJ.s.", 7: ".sJJJJJJJJs.", 9: "...JJJJJJ..." },
  bucket: { 9: "..sJJJJJJ...", 10: "...JJJJJJs.." }, // a bucket hanging from the near hand
  tip: { 7: "..JJJJJJJJss", 8: "..JJJJJJJJ.s", 9: "..sJJJJJJ..." },
};
const BASE = [["side", 0], ["swing", 1], ["side", 2], ["swing", 3], ["up", 4], ["wide", 5], ["side", 6]];
const build = (top, legs, list) => list.map(([arm, leg]) => [...fr(top, ARM[arm]), ...legs[leg]]);
// Recolour a placeholder in rows y0-y1 (and columns x0-x1) of every frame.
const recol = (frames, y0, y1, from, to, x0 = 0, x1 = 99) => frames.map((f) => f.map((r, y) => (y < y0 || y > y1 ? r : [...r].map((ch, x) => (ch === from && x >= x0 && x <= x1 ? to : ch)).join(""))));
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, then each figure's own.
const F = { stand: 6, fork: 7, lift: 8, point: 9, out: 10, carry: 11, eat: 7, rub: 8, peer: 10, fPoint: 12, stretch: 7, rubEye: 8, shrug: 9, lEat: 10, bucket: 11, tip: 13, cEat: 7, cPoint: 8 };
// The cook: hair tied back, a sweater with a cream yoke, a cream apron, a grey skirt.
const COOK = recol(recol(recol(build(fr(TOP, { 2: "..XXXsssss.." }), SKIRT, [...BASE, ["fork", 6], ["lift", 6], ["point", 6], ["out", 6], ["carry", 0], ["carry", 2]]), 6, 6, "J", "C"), 10, 13, "J", "C", 6, 8), 12, 14, "T", "C", 6, 8);
// The farmer: a short-billed cap, a work jacket, trousers, boots; clean-shaven.
const FARMER = build(fr(TOP, { 0: "....KKKK....", 1: "...KKKKKKK.." }), LEGS, [...BASE, ["eat", 6], ["rub", 6], ["rub2", 6], ["peer", 6], ["side", 6], ["point", 6]]);
// The lad: pyjamas with a pale stripe and the nightcap (a drooping tip and
// a bobble), or by day a shirt and trousers.
const LAD = build(TOP, LEGS, [...BASE, ["stretch", 6], ["rubEye", 6], ["shrug", 6], ["eat", 6], ["bucket", 0], ["bucket", 2], ["tip", 6]]);
const CAP = (frames) => frames.map((f) => dots(fr(f, { 0: "....DDDDD...", 1: "..DDDDDDD..." }), [[1, 2, "D"], [0, 3, "C"]]));
const LAD_NIGHT = CAP(recol(LAD, 8, 8, "J", "v"));
// The child, 10 × 14: two short pigtails, a sweater with one stripe.
const KTOP = ["..........", "...XXXX...", "..XXXXXX..", "..XXssss..", ".XXssskss.", ".X..ssss..", "..JJJJJJ..", "..JJJJJJ..", ".sJJJJJJs.", "...TTTT..."];
const KLEGS = [
  ["..TT..TT..", ".TT....TT.", ".TT....TT.", ".BB....BBB"], ["...TTT....", "...TT.....", "...TT.....", "...BBB...."],
  ["..TT..TT..", "..TT...TT.", "..TT...TT.", "..BB...BBB"], ["...TTT....", "....TT....", "....TT....", "....BBB..."],
  [".TT...TT..", ".BB....BB.", "..........", ".........."], ["TT......TT", "BB......BB", "..........", ".........."],
  ["..TT..TT..", "..TT..TT..", "..TT..TT..", ".BBB..BBB."],
];
const KARM = {
  side: {}, swing: { 8: "..JJJJJJs." }, up: { 6: "s.JJJJJJ.s", 8: "..JJJJJJ.." }, wide: { 8: "sJJJJJJJJs" },
  eat: { 4: ".XXssssksQ", 5: ".X..sssss.", 6: "..JJJJJJs.", 8: ".sJJJJJJ.." }, point: { 7: "..JJJJJJss", 8: ".sJJJJJJ.." },
  cheer: { 5: "sX..ssss.s", 6: ".sJJJJJJs.", 8: "..JJJJJJ.." }, yawn: { 5: "sX..sssk.s", 6: ".sJJJJJJs.", 8: "..JJJJJJ.." },
};
const CHILD = recol([...BASE, ["eat", 6], ["point", 6], ["cheer", 6], ["yawn", 6]].map(([arm, leg]) => [...fr(KTOP, KARM[arm]), ...KLEGS[leg]]), 7, 7, "J", "C");
const PEOPLE = {
  cook: tint(COOK, { X: "b", J: "R", T: "x", L: "a", B: "k" }, true),
  farmer: tint(FARMER, { X: "a", J: "O", T: "b", B: "k" }, true),
  lad: tint(LAD_NIGHT, { X: "a", J: "C", T: "C", B: "x" }, true),
  ladDay: tint(LAD, { X: "a", J: "u", T: "b", B: "k" }, true),
  child: tint(CHILD, { X: "l", J: "U", T: "u", B: "k" }, true),
};

// The doughnut, 5 × 3: a plain round-cornered pillow with sugar on top.
const DOUGHNUT = [".QnQ.", "QqQnQ", ".QQQ."];
// The plate, 11 × 6: 0 empty, 1-5 that many doughnuts, 6 crumbs.
const PLATE_AT = [[1, 2], [4, 2], [7, 2], [2, 0], [6, 0]];
const PLATE = [0, 1, 2, 3, 4, 5, 6].map((k) => {
  const g = grid(11, 6), [P, H] = pen(g);
  H(0, 10, 4, "c"); H(1, 9, 5, "c"); H(2, 8, 4, "C");
  PLATE_AT.slice(0, k < 6 ? k : 0).forEach(([x, y]) => { H(x, x + 2, y + 1, "Q"); P(x, y, "Q"); P(x + 1, y, "n"); P(x + 2, y, "Q"); });
  if (k === 6) { P(3, 3, "Q"); P(6, 3, "q"); P(8, 3, "Q"); }
  return out(g);
});
// The iron pot, 8 × 5: 0 empty, 1 the fat in it, 2-3 a doughnut bobbing.
const POT = [0, 1, 2, 3].map((k) => {
  const g = grid(8, 5), [P, H, V] = pen(g);
  V(0, 0, 3, "I"); V(7, 0, 3, "I"); H(0, 7, 4, "I"); for (let y = 1; y <= 3; y++) H(1, 6, y, "I"); H(1, 6, 3, "i");
  if (k) H(1, 6, 1, "C");
  if (k === 2) { H(2, 4, 1, "Q"); P(3, 0, "Q"); }
  if (k === 3) { H(3, 5, 1, "Q"); H(3, 5, 0, "Q"); P(4, 0, "n"); }
  return out(g);
});
// The tray, 12 × 4: 0 doughnuts on it, 1 under a cloth.
const TRAY = [["..QnQ.QnQ...", ".QQQQQQQQQ..", "WWWWWWWWWWWW", ".l........l."], ["..CCCCCCCC..", ".CcCCCCCcCC.", "WWWWWWWWWWWW", ".l........l."]];
// The ash bucket, 6 × 7: 0 full of ash, 1 empty.
const BUCKET = [["..ii..", ".i..i.", "IAHAHI", "IAAAAI", "IiiiiI", ".IIII.", ".IIII."], ["..ii..", ".i..i.", "I....I", "I....I", "IiiiiI", ".IIII.", ".IIII."]];
const CROCK = [[".WW.", "cCCc", "CCCC", "cCCc", ".cc."]];
const HOOK = [["I.", "I.", "i.", "i.", "i.", "i.", "i.", "i.", "I."]]; // the long fork hung up
const WHIFF = [["..c..", ".c...", "..c..", "...c.", "..c.."], ["...c.", "..c..", ".c...", "..c..", "...c."]];
const DOT = [["vv", "vv"]];

// The kitchen, 64 × 26: the stair foot (cols 0-15: three steps of two rising
// to the left, a banister, a dark opening above the top step), the table
// (24-41; a honey crock on it), the stove (48-63, 14 high, a short pipe).
// Frames: 0 cold, 1-2 lit (the firebox door's flames in two steps), 3
// embers, 4 the door open on grey ash. Only the door holds E or F.
const KW = 64, KH = 26;
const STEP = { top: [3, 20], mid: [8, 22], low: [13, 24] }, SPOT = { foot: 19, tableL: 28, table: 33, tableR: 37, stove: 46 };
function kitchen(f) {
  const g = grid(KW, KH), [P, H, V] = pen(g);
  for (let y = 1; y <= 19; y++) H(0, 8, y, "k");
  H(0, 9, 0, "W"); V(9, 0, 19, "W");
  for (let y = 20; y <= 25; y++) H(0, 5, y, y === 20 ? "l" : "W");
  for (let y = 22; y <= 25; y++) H(6, 10, y, y === 22 ? "l" : "W");
  for (let y = 24; y <= 25; y++) H(11, 15, y, y === 24 ? "l" : "W");
  line(g, 10, 10, 15, 15, "a"); V(15, 15, 23, "a"); P(15, 14, "l");
  H(24, 41, 18, "l"); H(24, 41, 19, "W"); V(25, 20, 25, "W"); V(40, 20, 25, "W");
  H(37, 39, 15, "W"); H(36, 40, 16, "l"); H(36, 40, 17, "l"); P(38, 16, "y");
  V(59, 0, 11, "I"); V(60, 0, 11, "i"); H(58, 61, 0, "I");
  H(48, 63, 12, "i");
  for (let y = 13; y <= 23; y++) H(48, 63, y, "I");
  H(48, 63, 14, "i");
  for (const x of [49, 50, 61, 62]) V(x, 24, 25, "I");
  H(51, 56, 16, "i"); H(51, 56, 21, "i"); V(51, 16, 21, "i"); V(56, 16, 21, "i");
  for (let y = 17; y <= 20; y++) H(52, 55, y, f === 1 || f === 2 ? "E" : "k");
  if (f === 1) { H(53, 54, 19, "F"); P(53, 18, "F"); P(54, 20, "F"); }
  if (f === 2) { H(53, 54, 18, "F"); P(54, 19, "F"); P(52, 20, "F"); }
  if (f === 3) { P(53, 20, "E"); P(55, 20, "E"); P(54, 19, "E"); }
  if (f === 4) { H(52, 55, 20, "A"); H(52, 55, 19, "A"); P(53, 19, "H"); P(54, 18, "A"); V(50, 16, 21, "i"); V(49, 17, 21, "i"); }
  return out(g);
}
const KITCHEN = [0, 1, 2, 3, 4].map(kitchen);
const STOVE = { cold: 0, lit: [1, 2], embers: 3, ash: 4 };
// The tools (helper-free pictures): the hand plough 22 × 12, the hoe 5 × 16,
// the scythe 11 × 16, the rail 18 × 9. Frames of each tool: 0 dull with two
// rust specks, 1 greased (the specks gone, one shine), 2 and 3 the same
// under snow.
function tool(kind, f) {
  const greased = f % 2 === 1, snow = f >= 2;
  const [w, h] = { plough: [22, 12], hoe: [5, 16], scythe: [11, 16] }[kind], g = grid(w, h), [P, H, V] = pen(g);
  if (kind === "plough") {
    line(g, 1, 1, 9, 8, "W"); line(g, 3, 1, 11, 8, "W"); H(9, 20, 8, "W"); V(13, 9, 10, "W");
    H(15, 20, 9, "I"); H(16, 21, 10, "I"); H(17, 21, 11, "i"); P(21, 9, "i");
    if (greased) P(18, 9, "G"); else { P(17, 10, "M"); P(20, 10, "M"); }
    if (snow) { P(1, 0, "n"); P(3, 0, "n"); H(10, 20, 7, "n"); }
  } else if (kind === "hoe") {
    line(g, 4, 0, 2, 12, "W"); H(0, 3, 13, "I"); H(0, 3, 14, "I"); H(0, 3, 15, "i"); P(2, 12, "I");
    if (greased) P(1, 13, "G"); else { P(0, 14, "M"); P(2, 15, "M"); }
    if (snow) P(4, 0, "n");
  } else {
    line(g, 9, 1, 7, 15, "W"); H(4, 9, 1, "I"); H(2, 4, 2, "I"); H(0, 1, 3, "I"); P(0, 4, "i"); H(5, 8, 2, "i"); H(6, 7, 8, "W");
    if (greased) P(6, 1, "G"); else { P(3, 2, "M"); P(7, 1, "M"); }
    if (snow) { H(4, 9, 0, "n"); P(2, 1, "n"); }
  }
  return out(g);
}
const TOOLS = ["plough", "hoe", "scythe"], TOOL_FRAMES = (k) => [0, 1, 2, 3].map((f) => tool(k, f));
const RAIL = [(() => { const g = grid(18, 9), [, H, V] = pen(g); H(0, 17, 0, "W"); V(1, 1, 8, "W"); V(16, 1, 8, "W"); return out(g); })()];
// Where each tool stands in the tools' box (art px, the box 48 × 20, every
// picture's foot on its floor): [x, y] of its picture's top left.
const TOOL_AT = { plough: [0, 6], hoe: [30, 2], scythe: [37, 2] }, RAIL_AT = [26, 9], TOOLS_W = 48, TOOLS_H = 20;
// The ash pile, 24 × 9, a darker rim along its foot so it reads on a white
// card: 0 a trace, 1 a mound, 2 a bigger mound, 3 a dark wet patch, 4 a grey
// patch on snow.
const PILE = [0, 1, 2, 3, 4].map((f) => {
  const g = grid(24, 9), [P, H] = pen(g);
  if (f === 0) { H(7, 16, 8, "x"); H(8, 15, 7, "A"); H(10, 13, 6, "A"); P(11, 6, "H"); }
  if (f === 1) { H(3, 20, 8, "x"); H(4, 19, 7, "A"); H(6, 17, 6, "A"); H(8, 15, 5, "A"); H(10, 13, 4, "A"); H(10, 12, 5, "H"); P(7, 6, "H"); P(15, 6, "H"); }
  if (f === 2) { H(0, 23, 8, "x"); H(1, 22, 7, "A"); H(2, 21, 6, "A"); H(4, 19, 5, "A"); H(6, 17, 4, "A"); H(8, 15, 3, "A"); H(10, 13, 2, "A"); H(9, 12, 3, "H"); H(5, 7, 6, "H"); H(16, 18, 5, "H"); P(11, 1, "H"); }
  if (f === 3) { H(1, 22, 8, "z"); H(2, 21, 7, "z"); H(5, 18, 6, "z"); H(9, 14, 5, "z"); }
  if (f === 4) { H(0, 23, 8, "n"); H(2, 21, 7, "x"); H(4, 19, 6, "A"); H(7, 16, 5, "A"); H(10, 13, 4, "A"); P(11, 5, "H"); }
  return out(g);
});

const art = (frames, o) => ({ frames, pal: FN_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  cook: art(PEOPLE.cook), farmer: art(PEOPLE.farmer), lad: art(PEOPLE.lad), ladDay: art(PEOPLE.ladDay), child: art(PEOPLE.child),
  cookSnow: over(snowTop(PEOPLE.cook, { rel: true })), farmerSnow: over(snowTop(PEOPLE.farmer, { rel: true })),
  ladSnow: over(snowTop(PEOPLE.lad, { rel: true })), ladDaySnow: over(snowTop(PEOPLE.ladDay, { rel: true })), childSnow: over(snowTop(PEOPLE.child, { rel: true })),
  kitchen: art(KITCHEN), plate: art(PLATE), pot: art(POT), tray: art(TRAY), bucket: art(BUCKET), crock: art(CROCK), hook: art(HOOK),
  doughnut: art([DOUGHNUT]), whiff: over(WHIFF), dot: over(DOT),
  plough: art(TOOL_FRAMES("plough")), hoe: art(TOOL_FRAMES("hoe")), scythe: art(TOOL_FRAMES("scythe")), rail: art(RAIL), pile: art(PILE),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// plan(ctx, st, n): the scene of this sequence and the kitchen as it opens.
// st: the date's marks (lit, teased, greased, ashes); n: the window's sequence
// count. opener and scene are what the cell plays over its windows (the
// first opens, the other follows or takes turns); now is this sequence's.
const obj = (v) => (v && typeof v === "object" ? v : {});
function plan(ctx, st, n) {
  const s = obj(st), k = n | 0, c = cell(ctx), wed = ctx.part === "after", f = ctx.family, wind = windOf(ctx);
  const P = {
    cell: c, wed, opener: null, scene: "fry", now: "fry", tease: false,
    stove: "lit", plate: wed ? 0 : [0, 2, 2, 3, 3, 6][c], pot: wed ? -1 : c === 0 ? -1 : 1, fork: wed,
    wet: f === "rain" || f === "storm", snow: f === "snow", wind, wild: f === "storm" || f === "exceptional", storm: f === "storm",
    steam: ctx.band === "freezing" || ctx.band === "cold" || ctx.band === "cool", cover: f === "rain" || f === "storm" || wind >= 2,
    greased: !!s.greased,
  };
  const turn = (open, scene, first) => Object.assign(P, { opener: open, scene, now: first ? open : scene });
  if (!wed) {
    if (c === 0 && !s.lit) Object.assign(P, { stove: "cold", plate: 0 });
    else if (c === 0) Object.assign(P, { plate: 1, pot: 1 });
    if (c <= 1) return Object.assign(P, { scene: "fry", now: "fry" });
    if (c === 2) return turn("wake", "tag", k % 2 === 0);
    if (c === 3) return turn("tools", "tag", k % 2 === 0);
    if (c === 4) return turn("supper", "tag", k % 2 === 0);
    P.tease = !s.teased;
    if (!s.greased) return turn("tools", "bed", k % 2 === 1);
    return Object.assign(P, { scene: "bed", now: "bed" });
  }
  P.pile = f === "snow" ? 4 : P.wet ? 3 : s.ashes ? 2 : 1;
  if (s.ashes) P.stove = "ash";
  if (c === 0) return Object.assign(P, { stove: "cold", scene: "cold", now: "cold" });
  if (c === 1) return Object.assign(P, { scene: "rise", now: "rise" });
  if (c === 2) return Object.assign(P, { scene: "ashes", now: "ashes" });
  if (c === 5) return s.ashes ? Object.assign(P, { scene: "bed", now: "bed" }) : turn("ashes", "bed", true);
  if (s.ashes) return Object.assign(P, { scene: "tidy", now: "tidy", fork: false });
  return Object.assign(turn("ashes", "tidy", k % 2 === 0), { fork: k % 2 === 0 });
}
// The pile's frame once the bucket is tipped: grown when dry, else as wet or snowy.
const pileAfter = (P) => (P.snow ? 4 : P.wet ? 3 : 2);
// How far the ash dust blows along the card, the way the lad faces (px).
const dustDx = (P) => [0, 0, 14, 20][P.wind] || 0;

// ---- the kitchen on its card (one decoration, the stove its fire)
function kitchenMore(S, box) {
  const t = box.h - S.kitchen.h, d = box.data, at = (sp, f, c, r, o) => frameHtml(sp, f, c * 2, t + r * 2, o);
  return (d.plate >= 0 ? at(S.plate, d.plate, 25, 12, { attrs: "data-plate" }) : "")
    + (d.pot >= 0 ? at(S.pot, d.pot, 50, 7, { attrs: "data-pot" }) : "")
    + (d.fork ? at(S.hook, 0, 57, 2, { attrs: "data-hook" }) : "");
}
function kitchenOn(X) {
  const { run, S, P } = X, H = run.fnd;
  if (propLive(H.kit) && firstBox(H.kit)) return H.kit;
  if (propLive(H.kit)) DECOR.retire(H.kit);
  const own = ownCard(run), need = S.kitchen.w + 24;
  let c = pickCard(DECOR.forPass(run.owner), need, { room: 70, own });
  if (!c) c = pickCard(DECOR.forDecor(run.owner), S.kitchen.w + 12, { own });
  if (!c) return (H.kit = null);
  H.kit = emberFire(run, c, {
    id: "kitchen", sprite: S.kitchen, frames: STOVE, lit: KITCHEN, state: P.stove, glow: 30, glowAt: [109, 39], smoke: false,
    inset: 6, sink: 3, grow: fadeIn, leave: fadeOut, data: { plate: P.plate, pot: P.pot, fork: P.fork, el: c.el }, more: (box) => kitchenMore(S, box),
  });
  return H.kit;
}
const setKit = (X, o) => { for (const [k, v] of Object.entries(o)) if (propLive(X.kit)) setDecor(X.kit, k, v); };
// The kitchen as the plan opens it: the stove's state (a soft change), the plate, the pot, the fork.
function prime(X) {
  const { run, kit, P } = X;
  setKit(X, { plate: P.plate, pot: P.pot, fork: P.fork });
  return emberSet(run, kit, P.stove, 2000);
}
// Viewport px of a kitchen column (its middle) and of the top of a row.
function kx(X, col) { const b = firstBox(X.kit); return b ? onLeg(X.L, b.x + Math.round((b.w - X.S.kitchen.w) / 2) + col * 2 + 3) : X.L.x0; }
function ky(X, row) { const b = firstBox(X.kit); return b ? b.y + b.h - X.S.kitchen.h + (row + 1) * 2 : X.L.y; }
// The stairs as viewport points, top step first, then the foot; null with
// no box, or too little room over the card (then figures fade in at the foot).
function stairs(X) {
  const b = firstBox(X.kit), c = X.L.c;
  if (!b || (c && c.room != null && c.room < 70)) return null;
  return [...Object.values(STEP).map(([col, row]) => ({ x: kx(X, col), y: ky(X, row) })), { x: kx(X, SPOT.foot), y: X.L.y }];
}

// ---- the people
// data-sf-actor names, written out for the self-test's conformance check
const WHO = { cook: { name: "cook" }, farmer: { name: "farmer" }, child: { name: "child" }, lad: { name: "lad" }, ladDay: { name: "lad" } };
const UMB = { cook: [-2, -12], farmer: [-2, -12], lad: [-2, -12], ladDay: [-2, -12], child: [-2, -10] };
function person(X, kind, out = false) {
  const { C, S, run } = X, look = out ? X.look : X.inLook, k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[kind], WHO[kind].name, {
    speed: (kind === "child" ? 58 : 54) * k, cycle: 480 / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: UMB[kind], strips: { snow: S[kind + "Snow"] }, glow: 60, mouth: kind === "child" ? [5, 8] : [6, 8] }),
  });
  a.kind = kind;
  return a;
}
const wait = (X, ms) => $(X.C.wait(ms));
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 360));
const fadeAway = (X, a, ms = 600) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms);
const goOut = (X, list) => Promise.all(list.filter(Boolean).map((a, i) => X.C.wait(i * 300).then((ok) => ok && fadeAway(X, a))));
// Down the stairs: on the top step (faded in), three small hops to the
// foot; each(i) between the hops (a stretch). Too little room: in at the foot.
async function down(X, a, each) {
  const { C } = X, s = stairs(X);
  if (!s) return routeStepIn(X, a, kx(X, SPOT.foot), 1, 500);
  C.place(a, s[0].x, s[0].y, 1); C.pose(a, F.stand, 1);
  await $(C.move(a.el, [{ ...C.at(a, s[0].x, s[0].y), opacity: 0 }, { ...C.at(a, s[0].x, s[0].y), opacity: 1 }], 400));
  for (let i = 1; i < s.length; i++) {
    if (each) await each(i);
    await $(C.jump(a, s[i].x, s[i].y, 5, 4, 320));
    C.land(a, null); C.pose(a, F.stand, 1);
  }
  return true;
}
// Up the stairs: to the foot, three hops up, faded out on the top step.
async function upstairs(X, a) {
  const { C, L } = X, s = stairs(X);
  await $(C.walk(a, L, kx(X, SPOT.foot)));
  if (s) for (let i = s.length - 2; i >= 0; i--) { await $(C.jump(a, s[i].x, s[i].y, 5, 4, 320)); C.land(a, null); C.pose(a, F.stand, -1); }
  return $(fadeAway(X, a, 500));
}
// Sleep from the stairs: three dots now and then, never a letter.
function sleepDots(X, times = 4) {
  const { run, S, C } = X;
  safe(async () => { for (let i = 0; i < times; i++) { if (!(await C.wait(1300))) return; if (firstBox(X.kit)) rise(run, run.stage, S.dot, kx(X, 5), ky(X, 7), { dx: 5, up: 14, ms: 1700, clear: true }); } });
}
// The smell of the frying: pale curls from the pot drifting to the stairs.
function whiffs(X, n) {
  const { run, S, C } = X;
  for (let i = 0; i < n; i++) C.wait(i * 700).then((ok) => { if (ok && firstBox(X.kit)) rise(run, run.stage, S.whiff, kx(X, 53), ky(X, 5), { dx: kx(X, 6) - kx(X, 53), up: 28, ms: 2600, clear: true, op: 0.85 }); });
}
function plateSteam(X) {
  const { run, P } = X;
  if (P.steam && P.cell !== 5 && X.ctx.band !== "hot" && firstBox(X.kit)) puff(run, kx(X, 30), ky(X, 11), { n: 3, spread: 6, colour: "#f4f1ea", dy: -8 });
}
// One doughnut: the fork down in the pot, up with a doughnut, a step to the
// table, onto the plate, back to the stove.
async function fryOne(X, cook) {
  const { C, L } = X;
  C.pose(cook, F.fork, 1); setKit(X, { pot: 2 });
  await wait(X, 800); setKit(X, { pot: 3 }); await wait(X, 600);
  C.pose(cook, F.lift, 1); setKit(X, { pot: 1 }); await wait(X, 700);
  await $(C.walk(cook, L, kx(X, SPOT.tableR)));
  C.pose(cook, F.out, -1); setKit(X, { plate: Math.min(5, (X.kit.data.plate | 0) + 1) }); plateSteam(X);
  await wait(X, 600);
  await $(C.walk(cook, L, kx(X, SPOT.stove)));
  C.pose(cook, F.stand, 1);
  return true;
}
// A doughnut taken from the plate and eaten.
async function takeOne(X, a, x, eat) {
  const { C, L } = X;
  await $(C.walk(a, L, x));
  C.pose(a, F.stand, x < kx(X, SPOT.table) ? 1 : -1);
  setKit(X, { plate: Math.max(0, (X.kit.data.plate | 0) - 1) });
  await wait(X, 300);
  return hold(X, a, eat, 1200);
}
// The tease: the others turn, point and laugh with a bounce; the lad shrugs.
async function tease(X, lad, others) {
  const { C, run } = X, pt = { cook: F.point, farmer: F.fPoint, child: F.cPoint };
  for (const a of others) { C.pose(a, pt[a.kind], Math.sign(lad.x - a.x) || -1); bob(run, a, [0, -3, 0, -3, 0], 900); }
  await wait(X, 1300);
  await hold(X, lad, F.shrug, 1100);
  for (const a of others) C.pose(a, F.stand);
  return true;
}

// ---- the decorations away from the kitchen: the tools, the ash pile
function otherCard(X, need) {
  const { run } = X, kitEl = X.kit && X.kit.data.el, own = ownCard(run);
  return pickCard(DECOR.forPass(run.owner).filter((c) => c.el !== kitEl), need, { room: 64, own });
}
function toolsOn(X) {
  const { run, S, P } = X, H = run.fnd;
  if (propLive(H.tools) && firstBox(H.tools)) return H.tools;
  if (propLive(H.tools)) DECOR.retire(H.tools);
  const c = otherCard(X, TOOLS_W * 2 + 60);
  if (!c) return (H.tools = null);
  const g = P.greased ? 1 : 0, sn = P.snow ? 2 : 0;
  H.tools = run.decorate({
    id: "tools", zone: "centre-top", w: TOOLS_W * 2, h: TOOLS_H * 2, inset: 24, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    data: { plough: g + sn, hoe: g + sn, scythe: g + sn, el: c.el },
    draw: (box) => {
      const at = (sp, f, [x, y]) => frameHtml(sp, f, x * 2, y * 2);
      box.el.innerHTML = at(S.rail, 0, RAIL_AT) + TOOLS.map((k) => at(S[k], box.data[k], TOOL_AT[k])).join("");
    },
  });
  return H.tools;
}
// The ash pile's card: one a short hop from the kitchen's (beside it, or a
// row above or below), so the walk out with the bucket stays on the card
// edges; the nearest first, those with a blank spot for the pile first.
const HOP = { dx: 120, dy: 140 };
const hopGap = (a, b) => ({ dx: Math.max(0, b.l - a.r, a.l - b.r), dy: Math.abs(b.top - a.top) });
function pileCard(X) {
  const kc = kitchenCard(X), own = ownCard(X.run);
  if (!kc) return null;
  const near = DECOR.forPass(X.run.owner).filter((c) => {
    const g = hopGap(kc, c);
    return c.el !== kc.el && c.el !== own && c.width >= 120 && !(c.room < 64) && g.dx <= HOP.dx && g.dy <= HOP.dy;
  });
  const far = (c) => { const g = hopGap(kc, c); return Math.hypot(g.dx, g.dy); };
  return blankFirst(near.sort((a, b) => far(a) - far(b) || a.left - b.left), { w: X.S.pile.w, up: X.S.pile.h })[0] || null;
}
function pileOn(X) {
  const { run, S, P } = X, H = run.fnd;
  if (propLive(H.pile) && firstBox(H.pile)) return H.pile;
  if (propLive(H.pile)) DECOR.retire(H.pile);
  const c = pileCard(X) || otherCard(X, 120);
  if (!c) return (H.pile = null);
  H.pile = run.decorate({
    id: "ashpile", zone: "centre-top", w: S.pile.w, h: S.pile.h, inset: 30, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    data: { f: P.pile, el: c.el }, draw: (box) => { box.el.innerHTML = frameHtml(S.pile, box.data.f, 0, 0); },
  });
  return H.pile;
}
// The middle of a tool in the box (viewport x).
const toolX = (b, k) => b.x + (TOOL_AT[k][0] + { plough: 17, hoe: 3, scythe: 7 }[k]) * 2;

// ---- the scenes in the kitchen (X: the run, the plan, the kitchen, the leg on its card, the cast)
const KSCENES = {
  // the small hours and dawn: the stove lit, the doughnuts lifted onto the plate
  fry: async (X) => {
    const { C, P, run } = X, cook = person(X, "cook");
    if (P.cell === 0) {
      sleepDots(X);
      await down(X, cook);
      await $(C.walk(cook, X.L, kx(X, SPOT.stove)));
      if (P.stove === "cold") {
        await hold(X, cook, F.out, 900, 1);
        diaryMark(X.D, "lit");
        await emberSet(run, X.kit, "lit", 1500);
        setKit(X, { pot: 1 });
        await wait(X, 700);
      }
    } else await routeStepIn(X, cook, kx(X, SPOT.stove), 1);
    const times = P.cell === 0 ? 1 : 3;
    for (let i = 0; i < times; i++) {
      if (P.cell === 1) whiffs(X, X.narrow ? 2 : 4);
      await fryOne(X, cook);
    }
    await wait(X, 900);
    return fadeAway(X, cook);
  },
  // the morning: down the stairs one by one, the lad last in his nightcap; the tease
  wake: async (X) => {
    const { C, D, n } = X, cook = person(X, "cook");
    await routeStepIn(X, cook, kx(X, SPOT.stove), 1);
    whiffs(X, X.narrow ? 2 : 3);
    await fryOne(X, cook);
    const kinds = X.narrow ? [n % 4 < 2 ? "farmer" : "child"] : ["farmer", "child"], spots = [SPOT.tableL, SPOT.tableR], fam = [];
    for (const [i, kind] of kinds.entries()) {
      const a = person(X, kind);
      fam.push(a);
      await down(X, a);
      await takeOne(X, a, kx(X, spots[i]), kind === "child" ? F.cEat : F.eat);
    }
    const lad = person(X, "lad");
    await down(X, lad, () => hold(X, lad, [F.stretch, F.rubEye][Math.random() < 0.5 ? 0 : 1], 600, 1));
    diaryMark(D, "teased");
    await tease(X, lad, [cook, ...fam]);
    await takeOne(X, lad, kx(X, SPOT.foot - 2), F.lEat);
    await wait(X, 600);
    return goOut(X, [lad, ...fam, cook]);
  },
  // the evening: at the table by the stove's glow (the tease first if not yet
  // seen), then up the stairs one by one, the lad first, the cook last
  bed: async (X) => {
    const { C, P, D, run } = X, cook = person(X, "cook"), fam = [person(X, "farmer"), person(X, "child")], lad = person(X, P.tease ? "lad" : "ladDay");
    await Promise.all([routeStepIn(X, cook, kx(X, SPOT.stove), -1), routeStepIn(X, fam[0], kx(X, SPOT.tableL), 1), C.wait(300).then((ok) => ok && routeStepIn(X, fam[1], kx(X, SPOT.tableR), -1))]);
    if (P.tease) {
      await down(X, lad);
      diaryMark(D, "teased");
      await tease(X, lad, [cook, ...fam]);
    } else await routeStepIn(X, lad, kx(X, SPOT.foot), 1);
    await hold(X, lad, F.rubEye, 900);
    await upstairs(X, lad);
    for (const a of fam) await upstairs(X, a);
    await hold(X, cook, F.out, 800, 1);
    await emberSet(run, X.kit, "embers", 1500);
    await wait(X, 500);
    return upstairs(X, cook);
  },
  // Ash Wednesday, the small hours: the stove cold, the plate bare; the cook looks up the stairs
  cold: async (X) => {
    const { C } = X, cook = person(X, "cook");
    sleepDots(X, 3);
    await down(X, cook);
    await $(C.walk(cook, X.L, kx(X, SPOT.stove)));
    await hold(X, cook, F.out, 1400, 1);
    await hold(X, cook, F.stand, 1800, -1);
    nod(X.run, cook);
    await wait(X, 800);
    return fadeAway(X, cook);
  },
  // Ash Wednesday, dawn: two come down and three wait at the foot of the stairs
  rise: async (X) => {
    const { C, run, n } = X, cook = person(X, "cook");
    await routeStepIn(X, cook, kx(X, SPOT.stove), -1);
    const kinds = X.narrow ? [n % 4 < 2 ? "farmer" : "child"] : ["farmer", "child"], at = [SPOT.tableL, SPOT.tableR], fam = [];
    for (const [i, kind] of kinds.entries()) {
      const a = person(X, kind);
      fam.push(a);
      await down(X, a);
      await $(C.walk(a, X.L, kx(X, at[i])));
      C.pose(a, F.stand, -1);
    }
    const kid = fam.find((a) => a.kind === "child");
    if (kid) bob(run, kid, [0, -2, 0, -2, 0, -2, 0], 1800);
    await wait(X, 2600);
    return goOut(X, [...fam, cook]);
  },
  // Ash Wednesday by day: the cook wipes the bare table and hangs the long
  // fork up; the lad passes with the empty bucket
  tidy: async (X) => {
    const { C, L, S } = X, cook = person(X, "cook");
    await routeStepIn(X, cook, kx(X, SPOT.tableR), -1);
    await hold(X, cook, [F.out, F.stand], 1800, -1);
    await $(C.walk(cook, L, kx(X, SPOT.stove)));
    await hold(X, cook, F.lift, 700, 1);
    setKit(X, { fork: true });
    C.pose(cook, F.stand, 1);
    const lad = person(X, "ladDay"), d = legDir(L);
    wearFrame(lad.el, S.bucket, 15, 21, "prop", 1);
    lad.carry = F.bucket;
    await routeStepIn(X, lad, L.x0, d, 600);
    await $(C.walk(lad, L, L.x1));
    await Promise.all([fadeAway(X, lad), C.wait(300).then((ok) => ok && fadeAway(X, cook))]);
    return true;
  },
};

// ---- the scenes out on the cards
const kitchenCard = (X) => X.kit && DECOR.forPass(X.run.owner).find((c) => c.el === X.kit.data.el);
// A scene in the kitchen: one leg along its card.
function atStove(X, scene) {
  const c = kitchenCard(X);
  if (!c || !firstBox(X.kit)) return stroll(X);
  return castPass(X.run, { side: X.side, legs: [cardLeg(c, X.side, 10)], stand: F.stand }, async (C, legs) => scene({ ...X, C, legs, L: legs[0] }));
}
// No kitchen to play in: figures stroll along the bottom edge, the child
// behind: on Tuesday the cook with the tray and the lad in his nightcap,
// on Ash Wednesday the cook empty-handed and the lad with the bucket.
function stroll(X) {
  const { run, side, S, P } = X;
  return castPass(run, { side, legs: null }, async (C) => {
    const Y = { ...X, C, inLook: X.look }, cook = person(Y, "cook", true), lad = person(Y, "lad", true), kid = person(Y, "child", true);
    if (P.wed) { wearFrame(lad.el, S.bucket, 15, 21, "prop", 0); lad.carry = F.bucket; }
    else { wearFrame(cook.el, S.tray, 14, 14, "prop", P.cover ? 1 : 0); cook.carry = F.carry; }
    await Promise.all([C.stroll(cook, side, 11000), C.wait(1400).then((ok) => ok && C.stroll(lad, side, 11000)), C.wait(2600).then((ok) => ok && C.stroll(kid, side, 10000))]);
  });
}
// The afternoon (and the evening by lantern): the farmer rubs the frying fat
// on the plough, the hoe and the scythe; in a storm the plough only.
async function tools(X) {
  const { run, P, D, S, side, ctx } = X, t = toolsOn(X), b = t && firstBox(t);
  const r = b && routeToCard(run, b.card.el, side, { room: 56 });
  if (!r) return atStove(X, toolsAtStove);
  await castPass(run, { side, legs: r.legs, stand: F.stand }, async (C, legs) => {
    const Y = { ...X, C, legs }, L = legs[r.k], d = legDir(L), f = person(Y, "farmer", true), m = { a: f };
    stretchLeg(L, toolX(b, "plough") - 60, toolX(b, "scythe") + 60);
    stretchLeg(L, toolX(b, "scythe") + 60, toolX(b, "plough") - 60);
    wearFrame(f.el, S.crock, 17, 17, "prop");
    let order = P.storm ? ["plough"] : TOOLS.slice();
    if (d < 0) order.reverse();
    const slip = { on: !!X.look.slip };
    for (const k of order) {
      const box = firstBox(t);
      if (!box) break;
      const x = onLeg(L, toolX(box, k) - d * (k === "plough" ? 26 : 14));
      await $(walkRoute(C, legs, m, r.k, x, { slip: () => slip.on && !(slip.on = false) }));
      C.pose(f, F.stand, d);
      if (t.data[k] >= 2) {
        await hold(Y, f, F.rub, 500, d);
        const p = onActor(f, [f.w - 2, f.h - 8]);
        puff(run, p.x, p.y, { n: 5, spread: 10 });
        propSet(run, t, { [k]: t.data[k] - 2 });
      }
      await hold(Y, f, F.peer, 900, d);
      await $(C.hold([[f, [F.rub, F.rub + 1], d]], P.storm ? 1200 : 2000, 300));
      propSet(run, t, { [k]: 1 });
      diaryMark(D, "greased");
      await hold(Y, f, F.stand, 400, d);
    }
    nod(run, f);
    await wait(Y, 500);
    return $(walkOff(C, legs, m, {}));
  });
  return true;
}
// One usable card only: the farmer rubs a hoe he holds by the stairs.
async function toolsAtStove(X) {
  const { C, S, D, run } = X, f = person(X, "farmer");
  const hoe = wearFrame(f.el, S.hoe, 20, 4, "prop", 0);
  await routeStepIn(X, f, kx(X, SPOT.foot + 4), 1);
  await hold(X, f, F.peer, 900, 1);
  await $(C.hold([[f, [F.rub, F.rub + 1], 1]], 2000, 300));
  setFrame(hoe, S.hoe, 1);
  diaryMark(D, "greased");
  nod(run, f);
  await wait(X, 700);
  return fadeAway(X, f);
}
// Ash Wednesday: the same lad last down, handed the bucket of the stove's
// ashes, out over the cards to the ash pile; he tips it and walks on.
async function ashes(X) {
  const { run, P, side, S, D } = X, kit = X.kit, kc = kitchenCard(X);
  if (!kc || !firstBox(kit)) return stroll(X);
  const pile = pileOn(X), pb = pile && firstBox(pile);
  // the pile a short hop away: the kitchen's card towards it, one hop, the pile's card
  const pc = pb && DECOR.forPass(run.owner).find((c) => c.el === pb.card.el), g = pc && hopGap(kc, pc);
  const to = pc && (Math.sign(pc.l + pc.r - kc.l - kc.r) || side);
  let legs = g && g.dx <= HOP.dx && g.dy <= HOP.dy ? [cardLeg(kc, to, 10), cardLeg(pc, to)] : null, kp = legs ? 1 : -1;
  if (!legs) legs = [cardLeg(kc, side, 10)];
  await castPass(run, { side, legs, stand: F.stand }, async (C, legs) => {
    const L = legs[0], d = legDir(L), Y = { ...X, C, legs, L };
    stretchLeg(L, d > 0 ? kc.l : kc.r, d > 0 ? kc.r : kc.l, 10);
    const cook = person(Y, "cook"), fam = X.narrow ? [] : [person(Y, "farmer"), person(Y, "child")];
    await Promise.all([routeStepIn(Y, cook, kx(Y, SPOT.stove), -1), ...fam.map((a, i) => C.wait(250 * (i + 1)).then((ok) => ok && routeStepIn(Y, a, kx(Y, [SPOT.tableL, SPOT.tableR][i]), -1)))]);
    const lad = person(Y, "lad", true);
    LOOKS.inside(lad.el);
    await down(Y, lad, () => hold(Y, lad, F.rubEye, 500, 1));
    const kid = fam[1];
    if (kid) { C.pose(kid, F.cPoint, -1); bob(run, kid, [0, -3, 0, -3, 0], 900); }
    await wait(Y, 1100);
    if (kid) C.pose(kid, F.stand, -1);
    await emberSet(run, kit, "ash", 2000);
    await $(C.walk(lad, L, kx(Y, SPOT.stove - 9)));
    await hold(Y, cook, F.out, 700, -1);
    C.pose(cook, F.stand, -1);
    const bucket = wearFrame(lad.el, S.bucket, 15, 21, "prop", 0);
    diaryMark(D, "ashes");
    lad.carry = F.bucket;
    C.pose(lad, F.bucket, d);
    await wait(Y, 500);
    LOOKS.inside(lad.el, false);
    C.wait(1600).then((ok) => ok && goOut(Y, [...fam, cook]));
    const m = { a: lad, g: 0 }, slip = { on: !!X.look.slip };
    const onSlip = () => {
      if (!slip.on) return false;
      slip.on = false;
      run.later((40 / lad.speed) * 1000 + 450, () => { const p = actorAt(lad.el); if (p && shown(lad.el)) puff(run, p.x + p.d * 10, p.y - 14, { n: 4, spread: 6, colour: "#8d8f94", dy: -6 }); });
      return true;
    };
    if (kp < 0) {
      await $(walkRoute(C, legs, m, 0, L.x1, { slip: onSlip }));
      return $(C.exit(lad, d));
    }
    const b2 = firstBox(pile), px = b2 ? b2.x + b2.w / 2 : legs[kp].x1, Lp = legs[kp], dp = legDir(Lp);
    await $(walkRoute(C, legs, m, kp, onLeg(Lp, px - dp * 18), { slip: onSlip }));
    C.pose(lad, F.tip, dp);
    await wait(Y, 300);
    setFrame(bucket, S.bucket, 1);
    if (!P.wet) { const p = onActor(lad, [lad.w + 4, lad.h - 6]); puff(run, p.x, p.y, { n: 7, spread: 10, colour: "#8d8f94", dy: -4, dx: dp * dustDx(P) }); }
    propSet(run, pile, pileAfter(P));
    await wait(Y, 900);
    C.pose(lad, F.stand, dp);
    nod(run, lad);
    await wait(Y, 500);
    return $(walkOff(C, legs, m, {}));
  });
  return true;
}
// A route cut before its first hop down or up past a tall card (more than
// HOP.dy), so the family on it never hangs in the air over a card's face.
function shortHops(legs) {
  if (!legs) return legs;
  const k = legs.findIndex((L, i) => i && Math.abs(L.y - legs[i - 1].y) > HOP.dy);
  return k < 0 ? legs : legs.slice(0, k);
}
// Dusk: the tray carried off the screen to the supper, the farmer and the
// child behind, the lad a long gap last; the child turns once and points back.
function supper(X) {
  const { run, side, S, P, n } = X, wild = P.wild && X.ctx.family === "exceptional";
  return castPass(run, { side, stand: F.stand, legs: shortHops(route(DECOR.forPass(run.owner), 26, innerWidth, innerHeight, side)) }, async (C, legs) => {
    const Y = { ...X, C, legs }, kinds = X.narrow || wild ? ["cook", "child", "ladDay"] : ["cook", "farmer", "child", "ladDay"];
    const M = kinds.map((kind) => ({ kind, a: person(Y, kind, true) })), cook = M[0].a;
    wearFrame(cook.el, S.tray, 14, 14, "prop", P.cover ? 1 : 0);
    cook.carry = F.carry;
    const gap = wild ? 20 : 30, speed = cook.speed, lag = (i) => (i * gap + (kinds[i] === "ladDay" ? 70 : 0)) / speed * 1000;
    const kid = M.find((m) => m.kind === "child");
    const stops = legs && legs.length > 1 && !wild ? [{ leg: 1, x: (legs[1].x0 + legs[1].x1) / 2, who: (m) => m === kid, action: (m) => C.hold([[m.a, F.cPoint, -legDir(legs[1])]], 900) }] : [];
    return groupPass(C, legs, M, { side, gap, lag, stops, beat: "each", stand: F.stand, slip: X.look.slip && { frame: 5, min: 60 } });
  });
}
// The teasing goes on: the lad crosses the cards, the child in his steps.
function tag(X) {
  const { run, side, S } = X, look = X.look;
  const p = cardPass(run, { sprite: S.ladDay, name: WHO.lad.name, side, look, frames: { walk: 4, jump: 4, slip: 5 }, dress: (el) => LOOKS.dress(run, el, look, { umbrella: UMB.ladDay, strips: { snow: S.ladDaySnow }, glow: 60, mouth: [6, 8] }) });
  const lead = actorNamed(run, WHO.lad.name), kid = run.actor(S.child, WHO.child.name);
  LOOKS.dress(run, kid, look, { umbrella: UMB.child, strips: { snow: S.childSnow }, glow: 50, mouth: [5, 8] });
  return Promise.all([p, followTrail(run, lead, [{ el: kid, lag: 1100, cycle: 420 }], { pose: (f, m) => trailPose(run, f, m) })]);
}

// ---- one sequence
const SCENES = ["fry", "wake", "tag", "tools", "supper", "bed", "cold", "rise", "ashes", "tidy"];
async function show(run, ctx) {
  const S = sprites(), H = run.fnd || (run.fnd = { seq: 0, kit: null, tools: null, pile: null }), D = diaryOf(run, "fnDate");
  const n = H.seq++, side = n % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st, n);
  const X = { run, S, ctx, P, D, n, side, narrow: innerWidth < 600, look: LOOKS.of(ctx), inLook: LOOKS.of(ctx, { indoor: true }) };
  X.kit = kitchenOn(X);
  if (X.kit) await prime(X);
  if (P.now === "tools") await tools(X);
  else if (P.now === "ashes") await ashes(X);
  else if (P.now === "supper") await supper(X);
  else if (P.now === "tag") await tag(X);
  else await atStove(X, KSCENES[P.now]);
  return run.sleep(1500);
}

defineSeason({
  id: "fastnacht-day-us",
  name: "Fastnacht Day",
  since: "0.3.2",
  cultures: ["usa"],
  region: "Pennsylvania Dutch",
  date: DATE.westernEaster(-47),
  parts: { lead: { days: 0 }, after: { days: 1 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "morning" },
    actor: { name: "the cook", select: '[data-sf-actor="cook"]' },
    decor: { name: "the kitchen", id: "kitchen", min: 1 },
  },
  internals: {
    ART, sprites, PEOPLE, F, KITCHEN, STOVE, STEP, SPOT, PLATE, POT, TRAY, BUCKET, DOUGHNUT, PILE, TOOLS, SCENES, KW, KH,
    plan, pileAfter, dustDx, tool, kitchen,
  },
});
} // end of the show's own code
}
