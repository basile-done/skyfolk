// Skyfolk 0.3.2, show file "purim-us": built from src/seasons/purim-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "purim-us";
export const helpers = ["doors","props","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, PARTS, cardSpots, cast, castPass, cell, defineSeason, doorStop, doorWaves, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, groupPass, lazyArt, legDir, line, lineAt, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propLeg, propLive, propSet, px, rise, route, routeToCard, routeVia, safe, setFrame, shown, snowTop, spotFrame, stamp, tint, wearFrame, windOf } = K;
{ // the show's own code
// purim-us: Purim in the United States, 14 Adar (14 Adar II in a Hebrew leap year) with its eve (the eve: nothing by day or at dusk, the Fast of Esther; after dark children in costume whirl their rattles and stamp in bursts at the evening reading; the day: the walk home before dawn, the three-cornered pastries packed into a basket at dawn, the costume parade and the basket carried to a neighbour's door by daylight, the festive meal from dusk into the evening)
//
// The cast: a parent and three children in costume, a little queen with a
// veil and a paper crown, a king with a cape and a crown, a fairy with
// wings and a flower circlet; each child has a rattle, a small flag of wood
// (the king's of tin) on a handle that spins with a clatter. On the eve the
// children stand in a row facing the same way, towards the reading, and
// sound their rattles in bursts, listening in between.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   the eve: the small hours "ready" (a crown and a rattle wait on a card; a
//     child in everyday clothes looks, yawns and is led off), the day plays
//     nothing (EVE_PHASES), dusk nothing too, or "gather" (the walk, rattles
//     still) when EVE_PHASES holds it, the evening "rattles" (a listen,
//     three bursts, stillness between).
//   the day: the small hours "home" (the walk home, one last whirl), dawn
//     "bake" (the tray to the table, the basket packed), morning and
//     afternoon "parade" and "basket" in turn (the costume parade stops to
//     whirl and stamp; the queen carries the basket to a neighbour's door),
//     dusk and the evening "feast" (the laid table; later a guest).
// Every scene is whole in one sequence; only the window's sequence count
// (run.pu.seq) chooses between the morning's and afternoon's two scenes and
// brings the guest. Weather: the shared looks; the bake and the feast are
// indoors; steam on the tray below the warm band; the veil streams and the
// clatter drifts in the wind.

// ---- the reader's choices (one constant each)
const ESTHER_COSTUME = true; // false: the queen's child wears the king's cape and crown instead
const EVE_RATTLES = true; // false: on the eve they stand and listen, rattles held still
const EVE_PHASES = ["night"]; // the eve's phases (the fast quiet until nightfall); ["dusk", "night"]: the dusk walk too; null: "ready" by day too
const BASKET_RETURN = false; // false: the neighbour takes the basket and only waves; true: hands a bag back

// ---- art
const PU_PAL = {
  ...PAL,
  G: "#e8b830", g: "#b8860b", V: "#efe3f0", v: "#cdb8d6", // crown gold and its shade; the veil's net and its shade
  Q: "#b4467a", q: "#8f3360", M: "#6a3d9a", m: "#523078", // the queen's dress and tights; the king's cape
  F: "#5fae7a", f: "#44875c", W: "#d8f0ea", // the fairy's dress and tights; her wings
  B: "#9a6a3a", T: "#9aa3ab", // rattle wood; tin (and the clatter marks)
  D: "#e3b45c", d: "#b97f2e", O: "#f08a24", P: "#4a2a3a", c: "#d9a066", // dough, its baked edge, apricot, prune; a round cookie
  L: "#c99a55", l: "#9a6f35", N: "#f4ead2", C: "#c85a4a", // wicker; the cloth and its stripe
  A: "#d8c19a", Z: "#bfa67c", E: "#f1e7cf", R: "#a8462f", S: "#56606e", X: "#2b2430", // wall, clapboard line, trim, door, pane, a dark doorway
  1: "#3a2a20", 2: "#8a4a2a", 3: "#d6a85a", 4: "#b8323a", 5: "#d9762b", 6: "#4a4a52", // hair dark, auburn, fair; king's tunic; a plain top; trousers
  7: "#7b3f6e", 8: "#c8a03a", 9: "#8a5a32", U: "#5e3c22", 0: "#b8bcc0", // the parent's plum sweater (the household of the Hanukkah show), the guest's coat; table wood, its shade; the tray
};

// A child, 14 × 18, facing right: G the crown's rows, H hair, C top, K the
// skirt or trousers, J a skirt's flare, L legs, B shoes.
const KID_TOP = [
  "...G.G.G.G....", "...GGGGGGG....", "....HHHHH.....", "...HHHHHHH....", "...HHsssss....", "...Hssskss....", "....sssss.....",
  "....CCCCC.....", "...CCCCCCC....", "...CCCCCCC....", "...sCCCCCs....", "....KKKKK.....", "...JKKKKKJ....",
];
const KID_LEGS = {
  w0: ["....LL..LL....", "...LL....LL...", "...LL....LL...", "..LL......LL..", "..BB......BBB."],
  w1: [".....LLLL.....", ".....LLL......", ".....LL.......", ".....LL.......", ".....BBB......"],
  w2: ["....LL..LL....", "....LL...LL...", "...LL.....LL..", "...LL.....LL..", "...BB.....BBB."],
  w3: [".....LLLL.....", "......LL......", "......LL......", "......LL......", "......BBB....."],
  jump: ["...LL...LL....", "..LL.....LL...", "..BB......BB..", "..............", ".............."],
  slip: ["..LL......LL..", ".LL........LL.", ".BB........BB.", "..............", ".............."],
  stand: ["....LL..LL....", "....LL..LL....", "....LL..LL....", "....LL..LL....", "....BBB.BBB..."],
  stamp: ["....LL..LL....", "....LL..LLL...", "....LL...BBB..", "....LL........", "....BBB......."],
};
const K_ARMS = {
  swing: { 9: "...CCCCCCCs...", 10: "...sCCCCC....." },
  jump: { 7: "...sCCCCCs....", 10: "....CCCCC....." },
  slip: { 8: "..sCCCCCCCs...", 10: "....CCCCC....." },
  // the near arm up over the head (the rattle whirled)
  up: { 3: "...HHHHHHH.s..", 4: "...HHsssss.s..", 5: "...Hssskss.s..", 6: "....sssss.s...", 7: "....CCCCCs....", 10: "...sCCCCC....." },
  carry: { 9: "...CCCCCCCss..", 10: "....CCCCC....." },
  yawn: { 5: "...Hssssss....", 6: "....ssskss....", 7: "....CCCCCs....", 10: "...sCCCCC....." },
  reach: { 8: "...CCCCCCCss..", 10: "...sCCCCC....." },
  mouth: { 6: "....ssssss....", 7: "....CCCCCs....", 10: "...sCCCCC....." },
  // the far hand up to the crown (set straight)
  fix: { 2: "..s.HHHHH.....", 3: "..sHHHHHHH....", 4: "..sHHsssss....", 5: "..sHssskss....", 6: "...ssssss.....", 10: "....CCCCCs...." },
};
// Frames: walk 0-3, jump 4, slip 5, stand 6, the rattle up 7 and with a
// foot stamped 8 (7 and 8 alternate), carry 9 (both hands forward; 10 and
// 11 walking), yawn 10 → 12, reach 13, hand to mouth 14, the crown set
// straight 15.
const KF = { stand: 6, up: 7, stamp: 8, carry: 9, carryWalk: 10, yawn: 12, reach: 13, mouth: 14, fix: 15 };
const KID_FRAMES = [
  [{}, "w0"], [K_ARMS.swing, "w1"], [{}, "w2"], [K_ARMS.swing, "w3"], [K_ARMS.jump, "jump"], [K_ARMS.slip, "slip"], [{}, "stand"],
  [K_ARMS.up, "stand"], [K_ARMS.up, "stamp"], [K_ARMS.carry, "stand"], [K_ARMS.carry, "w0"], [K_ARMS.carry, "w2"],
  [K_ARMS.yawn, "stand"], [K_ARMS.reach, "stand"], [K_ARMS.mouth, "stand"], [K_ARMS.fix, "stand"],
];
const KID = KID_FRAMES.map(([arms, legs]) => [...fr(KID_TOP, arms), ...KID_LEGS[legs]]);
// Pixels drawn behind the figure only (where the frame is clear).
const behind = (rows, pts) => rows.map((r, y) => [...r].map((ch, x) => { const p = pts.find((q) => q[0] === x && q[1] === y); return ch === "." && p ? p[2] : ch; }).join(""));
const col = (x, y0, y1, ch) => Array.from({ length: y1 - y0 + 1 }, (_, k) => [x, y0 + k, ch]);
// The costumes: a veil of net from the crown down the back (streaming in
// the wind), a cape from the shoulders, wings; the fairy's flower circlet.
const VEIL = [...col(2, 1, 11, "V"), ...col(1, 3, 11, "v")];
const VEIL_WIND = [[2, 1, "V"], [2, 2, "V"], [1, 2, "V"], [1, 3, "v"], [0, 3, "V"], [0, 4, "v"], [2, 3, "v"]];
const CAPE = [...col(2, 7, 13, "M"), ...col(1, 8, 13, "m")];
const WINGS = [[2, 6, "W"], [1, 6, "W"], [0, 7, "W"], [1, 7, "W"], [2, 7, "W"], [1, 8, "W"], [2, 8, "W"], [0, 9, "W"], [1, 9, "W"], [2, 9, "W"], [1, 10, "W"]];
const CIRCLET = [[3, 1, "e"], [4, 1, "y"], [5, 1, "e"], [6, 1, "r"], [7, 1, "e"], [8, 1, "y"], [9, 1, "e"]];
const COSTUMES = {
  queen: { map: { G: "G", H: "2", C: "Q", K: "Q", J: "Q", L: "q", B: "k" }, extra: VEIL },
  queenWind: { map: { G: "G", H: "2", C: "Q", K: "Q", J: "Q", L: "q", B: "k" }, extra: VEIL_WIND },
  king: { map: { G: "G", H: "1", C: "4", K: "6", L: "6", B: "k" }, extra: CAPE },
  crowned: { map: { G: "G", H: "2", C: "4", K: "6", L: "6", B: "k" }, extra: CAPE }, // the queen's child with ESTHER_COSTUME false
  fairy: { map: { H: "3", C: "F", K: "F", J: "F", L: "f", B: "k" }, extra: [...WINGS, ...CIRCLET] },
  child: { map: { H: "1", C: "5", K: "6", L: "6", B: "k" }, extra: [] },
};
const dressed = (k) => tint(KID, COSTUMES[k].map).map((f) => behind(f, COSTUMES[k].extra));
const QUEEN = ESTHER_COSTUME ? "queen" : "crowned";
const KIDS = { queen: dressed(QUEEN), queenWind: dressed(ESTHER_COSTUME ? "queenWind" : "crowned"), king: dressed("king"), fairy: dressed("fairy"), child: dressed("child") };

// A grown-up, 12 × 21, facing right: H hair, C sweater or coat, L trousers,
// B shoes. Frames: walk 0-3, jump 4, slip 5, stand 6, hold 7 (the tray; 8
// and 9 walking), reach 10, an arm up 11 (a wave, or the rattle).
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHssss...", ".....ss.....", "...CCCCCC...",
  "..CCCCCCCC..", "..CCCCCCCC..", "..CCCCCCCC..", "..sCCCCCCs..", "...CCCCCC...", "...CCCCCC...", "...LLLLLL...",
];
// legs: the first row twice more, so a grown-up stands a head over the children
const AD_LEGS0 = {
  w0: ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".LL......LL.", ".BB......BBB"],
  w1: ["....LLLL....", "....LLL.....", "....LL......", "....LL......", "....BBB....."],
  w2: ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..LL.....LL.", "..BB.....BBB"],
  w3: ["....LLLL....", ".....LL.....", ".....LL.....", ".....LL.....", ".....BBB...."],
  jump: ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............", "............"],
  slip: [".LL......LL.", "LL........LL", "BB........BB", "............", "............"],
  stand: ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "...BBB.BBB.."],
};
const AD_LEGS = Object.fromEntries(Object.entries(AD_LEGS0).map(([k, r]) => [k, k === "jump" || k === "slip" ? [...r, "............", "............"] : [r[0], r[0], ...r]]));
const A_ARMS = {
  swing: { 10: "..CCCCCCCCs." }, jump: { 6: ".s.CCCCCC.s.", 10: "..CCCCCCCC.." }, slip: { 9: "sCCCCCCCCCCs", 10: "..CCCCCCCC.." },
  hold: { 9: "..CCCCCCCsss", 10: "..CCCCCCCC.." }, reach: { 8: "..CCCCCCCCss", 10: "..sCCCCCC..." },
  up: { 1: "...HHHHHH.s.", 2: "...HHsssss.s", 3: "...Hssskss.s", 4: "...HHssss.s.", 5: ".....ss..s..", 6: "...CCCCCCs..", 10: "..sCCCCCC..." },
};
const AF = { stand: 6, hold: 7, holdWalk: 8, reach: 10, up: 11 };
const ADULT = [
  [{}, "w0"], [A_ARMS.swing, "w1"], [{}, "w2"], [A_ARMS.swing, "w3"], [A_ARMS.jump, "jump"], [A_ARMS.slip, "slip"], [{}, "stand"],
  [A_ARMS.hold, "stand"], [A_ARMS.hold, "w0"], [A_ARMS.hold, "w2"], [A_ARMS.reach, "stand"], [A_ARMS.up, "stand"],
].map(([arms, legs]) => [...fr(AD_TOP, arms), ...AD_LEGS[legs]]);
const ADULTS = { parent: tint(ADULT, { H: "a", C: "7", L: "6", B: "k" }), guest: tint(ADULT, { H: "2", C: "8", L: "a", B: "k" }) };

// The rattle, 7 × 7: a small flag on a handle turning round it (flag right,
// edge on, left, edge on), then held hanging; frames 5-9 the same in tin.
const RATTLE_WOOD = [
  ["...BBBB", "...BbbB", "...BBBB", "...b...", "...b...", "...b...", "...b..."],
  ["...B...", "...B...", "...B...", "...b...", "...b...", "...b...", "...b..."],
  ["BBBB...", "BbbB...", "BBBB...", "...b...", "...b...", "...b...", "...b..."],
  ["...B...", "...B...", "...B...", "...b...", "...b...", "...b...", "...b..."],
  ["...b...", "...b...", "...b...", "...BB..", "...BB..", "...BB..", "......."],
];
const RATTLE = [...RATTLE_WOOD, ...RATTLE_WOOD.map((f) => f.map((r) => r.replace(/B/g, "T")))];
const TIN = 5, HANG = 4;
// The clatter: small grey ticks that rise and fade.
const TICK = [["T..", ".T.", "..T"], ["..T", ".T.", "T.."]];
// A three-cornered pastry, 5 × 4, seen from the side: the dough folded up
// round the filling (poppy seed, apricot, prune).
const FILLINGS = ["k", "O", "P"];
const PASTRY = FILLINGS.map((x) => ["..D..", `.D${x}D.`, `DD${x}DD`, "ddddd"]);
// A row of n small pastries on a line, as they stand on a tray or a platter.
function pastries(g, n, x0, y, step = 3) {
  const [P] = pen(g);
  for (let i = 0; i < n; i++) { const x = x0 + i * step; P(x, y, "D"); P(x - 1, y + 1, "D"); P(x, y + 1, FILLINGS[i % 3]); P(x + 1, y + 1, "D"); }
}
// The baking tray carried in, 17 × 3.
function tray() {
  const g = grid(17, 3), [, H] = pen(g);
  pastries(g, 5, 2, 0);
  H(0, 16, 2, "0");
  return out(g);
}
// The basket, 9 × 8: 0 empty, 1 half, 2 full (pastry corners and a round cookie).
function basket(f) {
  const g = grid(9, 8), [P, H] = pen(g);
  H(2, 6, 0, "l"); P(1, 1, "l"); P(7, 1, "l"); P(1, 2, "l"); P(7, 2, "l");
  if (f >= 1) { P(3, 2, "D"); P(2, 3, "D"); P(3, 3, "k"); P(4, 3, "D"); }
  if (f >= 2) { P(5, 2, "D"); P(6, 3, "c"); P(5, 3, "O"); P(6, 2, "c"); P(4, 2, "D"); }
  H(0, 8, 3, "L");
  if (f >= 1) { P(2, 3, "D"); P(3, 3, "k"); P(4, 3, "D"); }
  if (f >= 2) { P(5, 3, "O"); P(6, 3, "c"); }
  H(0, 8, 4, "L"); [0, 2, 4, 6, 8].forEach((x) => P(x, 4, "l"));
  H(1, 7, 5, "L"); H(1, 7, 6, "L"); [2, 4, 6].forEach((x) => P(x, 6, "l")); H(2, 6, 7, "L");
  return out(g);
}
// The bag given back, 6 × 7: a paper bag tied with a ribbon.
const BAG = [["..yy..", "..y...", "rrrrrr", "rrrrrr", "rryrrr", "rrrrrr", "dddddd"]];
// The house front, 24 × 26: the eave, clapboard, a window, the door in its
// trim; frames 0 shut, 1 ajar, 2 open with the neighbour, 3 the neighbour's
// arm out, 4 a wave. The neighbour faces right, towards a caller on the
// door's side (the picture is mirrored for a caller from the left).
const HOUSE_W = 24, DOOR = { x0: 13, x1: 20, hand: [23, 17] };
function house(f) {
  const g = grid(HOUSE_W, 26), [P, H, V] = pen(g);
  H(0, 23, 0, "U"); H(0, 23, 1, "9");
  for (let y = 2; y < 26; y++) H(0, 23, y, y % 3 === 1 ? "Z" : "A");
  for (let y = 7; y <= 15; y++) H(2, 9, y, "E");
  for (let y = 8; y <= 14; y++) H(3, 8, y, "S");
  H(3, 8, 11, "E"); V(6, 8, 14, "E");
  for (let y = 8; y <= 25; y++) H(12, 21, y, "E");
  for (let y = 9; y <= 25; y++) H(DOOR.x0, DOOR.x1, y, f === 0 ? "R" : "X");
  if (f === 0) { P(14, 17, "y"); for (const y of [11, 18]) H(14, 19, y, "U"); }
  if (f === 1) { for (let y = 9; y <= 25; y++) H(16, 20, y, "R"); P(17, 17, "y"); }
  if (f >= 2) {
    H(15, 18, 11, "2"); H(15, 19, 12, "2"); P(15, 13, "2"); H(16, 17, 13, "s"); P(18, 13, "k"); P(19, 13, "s"); H(16, 19, 14, "s"); H(17, 18, 15, "s");
    for (let y = 16; y <= 21; y++) H(14, 19, y, "8");
    for (let y = 22; y <= 24; y++) { H(15, 16, y, "6"); H(17, 18, y, "6"); }
    H(14, 16, 25, "k"); H(17, 19, 25, "k");
    if (f === 2) { P(13, 20, "s"); P(20, 20, "s"); }
    if (f === 3) { H(20, DOOR.hand[0], DOOR.hand[1], "s"); P(19, 17, "8"); }
    if (f === 4) { V(21, 11, 15, "s"); P(20, 16, "s"); }
  }
  return out(g);
}
// The table, 34 × 14: 0 bare wood, 1 the tray full, 2 three left, 3 one
// left, 4 laid (the cloth, two plates, the platter of pastries and two
// baskets), 5 the platter one fewer. Nothing to drink on it.
function table(f) {
  const g = grid(34, 14), [P, H, V] = pen(g);
  const legs = (y0) => { V(2, y0, 13, "U"); V(3, y0, 13, "9"); V(30, y0, 13, "9"); V(31, y0, 13, "U"); };
  if (f < 4) {
    H(0, 33, 8, "9"); H(1, 32, 9, "U"); legs(10);
    if (f >= 1) { H(3, 19, 7, "0"); pastries(g, [5, 3, 1][f - 1], 5, 5); }
    return out(g);
  }
  H(0, 33, 8, "N"); H(0, 33, 9, "N"); H(0, 33, 10, "C"); H(0, 33, 11, "N"); legs(12);
  H(7, 11, 7, "w"); H(22, 26, 7, "w"); H(13, 20, 7, "w");
  pastries(g, f === 4 ? 3 : 2, 14, 5);
  for (const x0 of [0, 28]) {
    H(x0 + 1, x0 + 3, 1, "l"); P(x0, 2, "l"); P(x0 + 4, 2, "l"); P(x0, 3, "l"); P(x0 + 4, 3, "l"); P(x0 + 1, 3, "D"); P(x0 + 2, 3, "k"); P(x0 + 3, 3, "c");
    H(x0, x0 + 4, 4, "L"); [x0 + 1, x0 + 3].forEach((x) => P(x, 5, "l")); P(x0, 5, "L"); P(x0 + 2, 5, "L"); P(x0 + 4, 5, "L"); H(x0, x0 + 4, 6, "L"); H(x0 + 1, x0 + 3, 7, "L");
  }
  return out(g);
}
// A crown and a rattle lying on a card, 12 × 6.
const LAID = [["............", "........BB..", "........BB..", "G.G.G.G.BB..", "GGGGGGG..b..", ".........bbb"]];
const STEAM = [["..w", ".w.", "w..", ".w.", "..w"], ["w..", ".w.", "..w", ".w.", "w.."]];

const art = (frames, o) => ({ frames, pal: PU_PAL, ...o });
const snow = (frames) => art(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(KIDS).flatMap(([k, f]) => [[k, art(f)], [`${k}Snow`, snow(f)]])),
  ...Object.fromEntries(Object.entries(ADULTS).flatMap(([k, f]) => [[k, art(f)], [`${k}Snow`, snow(f)]])),
  rattle: art(RATTLE), tick: art(TICK), pastry: art(PASTRY), tray: art([tray()]), basket: art([0, 1, 2].map(basket)), bag: art(BAG),
  house: art([0, 1, 2, 3, 4].map(house)), table: art([0, 1, 2, 3, 4, 5].map(table)), laid: art(LAID), steam: art(STEAM, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const PARTS = EVE_PHASES ? { lead: { days: 1, phases: EVE_PHASES }, after: { days: 0 } } : { lead: { days: 1 }, after: { days: 0 } };
const BURSTS = [1600, 1200, 2000]; // the eve's three bursts (ms); stillness between
// The scene of a sequence: seq is the window's sequence count (0 first).
// The morning and the afternoon have two scenes in turn: `opener` plays
// first, then `scene`, and so on. → { scene, opener, now (what plays this
// sequence), ... }
function plan(ctx, seq = 0) {
  const c = cell(ctx), wild = ctx.family === "exceptional";
  const base = {
    cell: c, steam: ctx.band !== "warm" && ctx.band !== "hot", bursts: ctx.family === "storm" ? 1 : 2, stops: !wild, wave: !wild,
    wind: windOf(ctx) >= 2, rattle: true, guest: false,
  };
  let p;
  if (ctx.part === "lead") p = { scene: c === 0 ? "ready" : c === 4 ? "gather" : c === 5 ? "rattles" : "ready", rattle: EVE_RATTLES };
  else if (c === 0) p = { scene: "home" };
  else if (c === 1) p = { scene: "bake" };
  else if (c === 2) p = { opener: "parade", scene: "basket" };
  else if (c === 3) p = { opener: "basket", scene: "parade" };
  else p = { scene: "feast", guest: seq > 0 };
  return { ...base, ...p, now: p.opener && seq % 2 === 0 ? p.opener : p.scene };
}

// ---- the people
const R_LOW = { kid: [12, 20], adult: [11, 20] }, R_HIGH = { kid: [16, -8], adult: [14, -12] }; // the rattle's box on the figure (px)
const BASKET_AT = [20, 14], TRAY_AT = [18, 12], BAG_AT = [21, 18];
const UMB = [2, -16];
const ADULT_KINDS = ["parent", "guest"];
// the actors' names (data-sf-actor), written out for the self-test
const WHO = { queen: { name: "queen" }, king: { name: "king" }, fairy: { name: "fairy" }, child: { name: "child" }, parent: { name: "parent" }, guest: { name: "guest" } };
// A member of the cast: { kind, a (the actor), t ("kid" or "adult"), r (its rattle) }.
function member(X, C, kind, o = {}) {
  const { run, S, look, P } = X, t = ADULT_KINDS.includes(kind) ? "adult" : "kid", k = look.hurry ? LOOKS.HURRY : 1;
  const key = kind === "queen" && P.wind ? "queenWind" : kind;
  const a = C.actor(S[key], WHO[kind].name, {
    speed: (o.speed || 58) * k, cycle: 460 / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: t === "adult" && o.umbrella !== false ? UMB : null, strips: { snow: S[`${key}Snow`] }, glow: 64, mouth: t === "adult" ? [4, 10] : [4, 14] }),
  });
  const m = { kind, a, t, load: null };
  if (o.rattle) m.r = { box: wearFrame(a.el, S.rattle, ...R_LOW[t], "rattle", (kind === "king" ? TIN : 0) + HANG), base: kind === "king" ? TIN : 0, loop: null };
  if (o.basket != null) { m.load = wearFrame(a.el, S.basket, ...BASKET_AT, "basket", o.basket); m.fill = o.basket; a.carry = KF.carryWalk; }
  if (o.tray) { m.load = wearFrame(a.el, S.tray, ...TRAY_AT, "tray"); a.carry = AF.holdWalk; }
  return m;
}
const stand = (m) => (m.load && m.t === "kid" ? KF.carry : m.load ? AF.hold : KF.stand);
// The rattle whirled over the head (on) or hanging still.
function whirl(X, m, on) {
  const r = m.r;
  if (!r) return;
  if (r.loop) { r.loop.cancel(); r.loop = null; }
  const [x, y] = (on ? R_HIGH : R_LOW)[m.t];
  r.box.style.left = `${x}px`; r.box.style.top = `${y}px`;
  if (on) r.loop = X.run.loop(r.box.querySelector("img"), X.S.rattle.w, 480, 4, r.base);
  else setFrame(r.box, X.S.rattle, r.base + HANG);
}
// The clatter of a burst: ticks rising from the whirling rattles (downwind when windy).
function clatter(X, C, who, ms) {
  const { run, S, P } = X, n = Math.floor(ms / 240);
  for (let i = 0; i < n; i++) C.wait(i * 240).then((ok) => {
    const m = who[i % who.length];
    if (!ok || !m || !shown(m.a.el)) return;
    const [x, y] = R_HIGH[m.t], p = onActor(m.a, [x + 9, y + 3]);
    rise(run, run.stage, S.tick, p.x, p.y, { dx: (P.wind ? 12 : 0) + (Math.random() - 0.5) * 10, up: 12, ms: 900, frame: i % 2, clear: true });
  });
}
// One burst: the rattles whirled over the head, a foot stamped, the ticks; then still.
async function burst(X, C, who, ms) {
  who.forEach((m) => { whirl(X, m, true); if (m.t === "kid") C.cycle(m.a, KF.up, 2, 520); else C.pose(m.a, AF.up); });
  clatter(X, C, who, ms);
  const ok = await C.wait(ms);
  who.forEach((m) => { whirl(X, m, false); C.pose(m.a, KF.stand); });
  return ok;
}
const listen = (C, M, ms) => C.hold(M.map((m) => [m.a, stand(m)]), ms);
// A line of n on the longest leg (its middle), all facing the way they walk.
function lineOn(legs, n, gap) {
  let j = 0;
  legs.forEach((L, g) => { if (Math.abs(L.x1 - L.x0) > Math.abs(legs[j].x1 - legs[j].x0)) j = g; });
  const L = legs[j], d = legDir(L), mid = (L.x0 + L.x1) / 2;
  return lineAt(legs, j, mid + (d * gap * (n - 1)) / 2, 0, n, gap);
}
// A group on a route over the cards (or along the bottom edge without
// cards): kinds (the first leads), stops(legs, M) the group's stops.
function troupe(X, kinds, o = {}) {
  const { run, look, side } = X, k = look.hurry ? LOOKS.HURRY : 1;
  const legs = routeVia(run, { side, room: 64, max: o.max || 3 });
  return castPass(run, { side, legs, speed: 58 * k, cycle: 460 / k, stand: KF.stand }, async (C, L) => {
    const M = kinds.map((kind) => member(X, C, kind, { rattle: o.rattle && o.rattle(kind) }));
    const stops = (o.stops ? o.stops(C, L, M) : []).map((s) => ({ ...s, action: (m, q) => safe(() => s.action(m, q)) }));
    return groupPass(C, L, M, {
      side, gap: o.gap || 24, stops, stand: (m) => stand(m), formation: o.line ? "line" : "trail", beat: o.line ? "all" : undefined,
      slip: look.slip && { who: (m) => !m.load, min: 90, frame: 5 },
    });
  });
}

// ---- the scenes
// The eve's small hours: a crown and a rattle laid out; a child stops, looks, yawns and is led off.
async function ready(X) {
  const { run, S, side } = X, c = pickCard(DECOR.forDecor(run.owner), 90, { room: 56, own: ownCard(run) });
  const d = c && cardSpots(run, "laid", [{ el: c.el, frac: 0.5, frame: 0 }], { h: S.laid.h, sprite: () => S.laid });
  if (d && !(await run.sleep(500))) return;
  const s = d && d.data.spots[0], r = s && s.cx != null ? routeToCard(run, c.el, side, { room: 56, whole: true }) : null;
  return castPass(run, { side, legs: r ? r.legs : null, speed: 50, cycle: 480, stand: KF.stand }, async (C, legs) => {
    const M = [member(X, C, "child"), member(X, C, "parent")];
    const L = legs && legs[r.k], stops = L ? [{ leg: r.k, x: onLeg(L, s.cx - legDir(L) * 18), action: () => safe(async () => {
      const face = Math.sign(s.cx - M[0].a.x) || 1;
      await $(C.hold([[M[0].a, KF.stand, face]], 1200));
      await $(C.hold([[M[0].a, KF.yawn, face]], 1500));
      nod(run, M[1].a);
      await $(C.hold([[M[1].a, AF.reach]], 700));
      return C.wait(300);
    }) }] : [];
    return groupPass(C, legs, M, { side, gap: 26, stops, stand: KF.stand, slip: X.look.slip && { who: (m) => m.t === "adult", min: 90, frame: 5 } });
  });
}
// The eve's dusk: the walk to the reading in costume, rattles still; the queen sets her crown straight.
const gather = (X) => troupe(X, ["parent", "queen", "king", "fairy"], {
  rattle: (k) => k !== "parent",
  stops: (C, legs) => (X.P.stops && legs ? [{ leg: Math.min(1, legs.length - 1), x: (legs[Math.min(1, legs.length - 1)].x0 + legs[Math.min(1, legs.length - 1)].x1) / 2, who: (m) => m.kind === "queen", action: (m) => C.hold([[m.a, KF.fix]], 900) }] : []),
});
// The eve's evening: a line facing one way; they listen, then three bursts with stillness between.
function rattles(X) {
  const narrow = innerWidth < 500, kinds = narrow ? ["queen", "king", "fairy"] : ["queen", "king", "fairy", "parent"];
  return troupe(X, kinds, {
    line: true, gap: narrow ? 16 : 24, rattle: () => true,
    stops: (C, legs, M) => {
      const play = async () => {
        if (!(await listen(C, M, 2000))) return false;
        for (let i = 0; i < BURSTS.length; i++) {
          const who = M.filter((m) => m.t === "kid" || i > 0);
          if (!(await (X.P.rattle ? burst(X, C, who, BURSTS[i]) : listen(C, M, BURSTS[i])))) return false;
          if (!(await listen(C, M, 1100))) return false;
        }
        return true;
      };
      if (!legs) return X.P.rattle ? [{ leg: 0, x: innerWidth / 2, action: () => burst(X, C, M, 1600) }] : [];
      const narrowCard = (() => { const L = lineOn(legs, 1, 0); return legs[L.leg].c && legs[L.leg].c.width < 200; })();
      return [{ ...lineOn(legs, M.length, narrowCard ? 16 : 24), action: play }];
    },
  });
}
// The day's small hours: the walk home, rattles hanging; the last one whirls once and runs to catch up; the queen yawns.
const home = (X) => troupe(X, ["parent", "queen", "king", "fairy"], {
  rattle: (k) => k !== "parent",
  stops: (C, legs) => {
    if (!legs || !X.P.stops) return [];
    const g = legs.length > 1 ? 1 : 0, L = legs[g], mid = (L.x0 + L.x1) / 2, d = legDir(L);
    return [
      { leg: g, x: mid + d * 20, who: (m) => m.kind === "queen", action: (m) => C.hold([[m.a, KF.yawn]], 1000) },
      { leg: g, x: mid - d * 10, who: (m) => m.kind === "fairy", action: async (m) => {
        if (!(await burst(X, C, [m], 1100))) return false;
        m.a.speed *= 1.6;
        return true;
      } },
    ];
  },
});
// Morning or afternoon: the costume parade stops on the widest card to whirl and stamp, then marches on.
const parade = (X) => troupe(X, ["queen", "king", "fairy", "parent"], {
  line: true, rattle: (k) => k !== "parent",
  stops: (C, legs, M) => {
    if (!X.P.stops) return [];
    const kids = M.filter((m) => m.r), act = async () => {
      for (let i = 0; i < X.P.bursts; i++) {
        if (!(await listen(C, M, 500)) || !(await burst(X, C, kids, 1400))) return false;
      }
      return listen(C, M, 700);
    };
    return legs ? [{ ...lineOn(legs, M.length, innerWidth < 500 ? 18 : 24), action: act }] : [{ leg: 0, x: innerWidth / 2, action: act }];
  },
});

// The house front for the basket: one upper card, kept for the window.
function houseOn(X) {
  const { run, S } = X, U = X.U;
  if (propLive(U.house)) return U.house;
  const c = pickCard(DECOR.forDecor(run.owner), innerWidth < 500 ? 60 : 110, { room: 60, own: ownCard(run) });
  if (!c) return (U.house = null);
  return (U.house = cardSpots(run, "house", [{ el: c.el, frac: 0.7, frame: 0 }], { h: S.house.h, sprite: () => S.house }));
}
// The basket: the queen carries it card to card to a neighbour's door; the
// door opens, the neighbour takes it (with BASKET_RETURN, hands a bag back),
// waves; she walks off. In the rain the parent walks with her under the umbrella.
async function basketRun(X) {
  const { run, S, side, look, P } = X, d = houseOn(X);
  if (d && !(await run.sleep(500))) return;
  const s = d && d.data.spots[0], r = s && s.cx != null ? routeToCard(run, s.el, side, { room: 56, whole: true }) : null;
  const kinds = look.acc === "umbrella" ? ["queen", "parent"] : ["queen"], k = look.hurry ? LOOKS.HURRY : 1;
  if (d && !r) doorWaves(run, d, (q, f) => spotFrame(d, q, f), 0);
  return castPass(run, { side, legs: r ? r.legs : null, speed: 54 * k, cycle: 480 / k, stand: KF.stand }, async (C, legs) => {
    const M = kinds.map((kind) => member(X, C, kind, { basket: kind === "queen" ? 2 : null, speed: 54 })), q = M[0];
    const L = legs && legs[r.k], stops = [];
    if (L) {
      const flip = legDir(L) > 0, door = s.x0 + (flip ? S.house.w - (DOOR.x0 + 5) * 2 : (DOOR.x0 + 5) * 2);
      spotFrame(d, s, 0, flip);
      const frame = (f) => spotFrame(d, s, f, flip), hand = () => ({ x: s.x0 + (flip ? S.house.w - (DOOR.hand[0] + 1) * 2 : (DOOR.hand[0] + 1) * 2), y: s.y0 + (DOOR.hand[1] + 1) * 2 });
      stops.push({ ...lineAt(legs, r.k, door, 28, M.length, 20), action: () => safe(async () => {
        const face = Math.sign(door - q.a.x) || 1;
        M.forEach((m) => C.pose(m.a, stand(m), face));
        return $(doorStop(C, frame, {
          hold: async () => { nod(run, q.a); await $(C.wait(700)); frame(1); return C.wait(500); },
          gifts: 1,
          give: async () => {
            await $(C.hold([[q.a, KF.reach, face]], 500));
            if (q.load) { q.load.remove(); q.load = null; }
            await $(C.wait(BASKET_RETURN ? 500 : 900));
            if (BASKET_RETURN) {
              await $(C.toss(S.bag, 0, hand(), onActor(q.a, [BAG_AT[0] + 6, BAG_AT[1] + 12]), 8, 550));
              q.load = wearFrame(q.a.el, S.bag, ...BAG_AT, "bag");
            }
            C.pose(q.a, q.load ? KF.carry : KF.stand, face);
            q.a.carry = q.load ? KF.carryWalk : null;
            return C.wait(300);
          },
          after: async () => {
            if (!P.wave) { frame(2); return C.wait(200); }
            if (!q.load) await $(C.hold([[q.a, KF.fix, face]], 700));
            return C.wait(900);
          },
          close: P.wave ? 900 : 300,
        }));
      }) });
    }
    return groupPass(C, legs, M, { side, gap: 20, stops, stand: (m) => stand(m), formation: "line", beat: "all", slip: look.slip && { who: (m) => !m.load, min: 90, frame: 5 } });
  });
}

// The table: one card with room beside it, kept for the window.
function tableOn(X, f) {
  const { run, S } = X, U = X.U;
  if (propLive(U.table)) { propSet(run, U.table, f); return U.table; }
  const c = pickCard(DECOR.forDecor(run.owner), S.table.w + (innerWidth < 500 ? 24 : 60), { room: 60, own: ownCard(run) });
  if (!c) return (U.table = null);
  return (U.table = run.decorate({
    id: "table", zone: "centre-top", at: 0.5, inset: 6, sink: 2, w: S.table.w, h: S.table.h, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data: { f },
    draw: (box) => { box.el.innerHTML = frameHtml(S.table, box.data.f, 0, 0, { attrs: `data-pu="table" data-f="${box.data.f}"` }); },
  }));
}
// Steam from the table's tray or platter (on the stage, kept clear of the strip).
function steamOn(X, d, ax) {
  const { run, S, P } = X, b = firstBox(d);
  if (!b || !P.steam) return;
  for (let k = 0; k < 3; k++) rise(run, run.stage, S.steam, b.x + (ax + 1) * 2 + (k - 1) * 7, b.y + 10, { up: 14, ms: 1700, delay: k * 380, dx: P.wind ? 10 : 2, clear: true });
}
// The bake and the feast stand at the table: no route, the table's card alone
// (indoors). Without one, the stand-in stroll along the bottom of the screen
// is out of doors, in the weather's look.
async function atTable(X, f, script) {
  const { run, side } = X, d = tableOn(X, f);
  if (d && !(await run.sleep(500))) return;
  const pl = d && propLeg(run, d, 56);
  if (!pl || !pl.box) return carryAcross({ ...X, look: LOOKS.of(X.ctx) });
  return castPass(run, { side, legs: [pl.leg], speed: 50, cycle: 480, stand: KF.stand }, (C) => script(C, pl.leg, pl.box, d));
}
const enter = async (C, m, L, x, to, face) => {
  await $(C.drop(m.a, L, x, Math.sign(to - x) || 1));
  await $(C.walk(m.a, L, onLeg(L, to)));
  C.pose(m.a, stand(m), face);
};
const walkOut = async (C, m, L, x, d) => { await $(C.walk(m.a, L, x)); return C.exit(m.a, d); };
// Dawn: the parent brings the steaming tray; the queen packs the pastries into her basket and lifts it.
const bake = (X) => atTable(X, 0, async (C, L, b, d) => {
  const { run, S } = X, pa = member(X, C, "parent", { tray: true, umbrella: false }), q = member(X, C, "queen", { basket: 0 });
  const left = b.x - 12, right = b.x + b.w + 12;
  await enter(C, pa, L, L.x0, left, 1);
  if (pa.load) { pa.load.remove(); pa.load = null; }
  pa.a.carry = null;
  propSet(run, d, 1);
  C.pose(pa.a, KF.stand, 1);
  steamOn(X, d, 11);
  await enter(C, q, L, L.x1, right, -1);
  for (let i = 1; i <= 2; i++) {
    await $(C.hold([[q.a, KF.reach, -1]], 400));
    C.pose(q.a, KF.carry, -1);
    for (const n of [7 - 2 * i, 6 - 2 * i]) await $(C.toss(S.pastry, n % 3, { x: b.x + (5 + 3 * (n - 1) + 1) * 2, y: b.y + 14 }, onActor(q.a, [BASKET_AT[0] + 10, BASKET_AT[1] + 8]), 12, 520));
    propSet(run, d, 1 + i);
    setFrame(q.load, S.basket, i);
    nod(run, pa.a);
    await $(C.wait(500));
  }
  await $(C.jump(q.a, q.a.x, q.a.y, 6, KF.carry, 360));
  await $(C.wait(400));
  await Promise.all([walkOut(C, q, L, L.x1, 1), C.wait(700).then((ok) => ok && walkOut(C, pa, L, L.x0, -1))]);
});
// Dusk and evening: the laid table; the parent and two children come to it, a child takes a pastry; later a guest is waved in.
const feast = (X) => atTable(X, 4, async (C, L, b, d) => {
  const { run, P } = X, narrow = innerWidth < 500, pa = member(X, C, "parent", { umbrella: false });
  const kids = (narrow ? ["fairy"] : ["fairy", "king"]).map((kind) => member(X, C, kind));
  const left = b.x - 12, right = b.x + b.w + 12;
  await Promise.all([
    enter(C, pa, L, L.x0, left, 1),
    ...kids.map((m, i) => C.wait(300 + i * 500).then((ok) => ok && enter(C, m, L, L.x1, right + i * 22, -1))),
  ]);
  steamOn(X, d, 17);
  await $(C.wait(800));
  const k0 = kids[0];
  await $(C.hold([[k0.a, KF.reach, -1]], 500));
  propSet(run, d, 5);
  await $(C.hold([[k0.a, KF.mouth, -1]], 1400));
  C.pose(k0.a, KF.stand, -1);
  nod(run, pa.a);
  let g = null;
  if (P.guest && !narrow) {
    g = member(X, C, "guest", { umbrella: false });
    await $(C.drop(g.a, L, L.x0, 1));
    await $(C.walk(g.a, L, onLeg(L, left - 50)));
    C.pose(g.a, KF.stand, 1);
    await $(C.hold([[pa.a, AF.up, -1]], 900));
    C.pose(pa.a, KF.stand, 1);
    await $(C.walk(g.a, L, onLeg(L, left - 26)));
    C.pose(g.a, KF.stand, 1);
    nod(run, g.a);
  }
  await $(C.wait(2000));
  // they go round the table to the meal (out of sight)
  await Promise.all([pa, ...kids, g].filter(Boolean).map(({ a }, i) => C.wait(i * 250).then((ok) => ok && C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 700))));
  return C.wait(1200);
});
// Without a table or cards for it: the queen carries the full basket across.
function carryAcross(X) {
  const { run, side } = X;
  return castPass(run, { side, legs: null, speed: 54, cycle: 480, stand: KF.carry }, (C) => groupPass(C, null, [member(X, C, "queen", { basket: 2 })], { side, stand: KF.carry }));
}
const SCENES = { ready, gather, rattles, home, bake, parade, basket: basketRun, feast };

// ---- one sequence
async function show(run, ctx) {
  const U = run.pu || (run.pu = { seq: 0, side: 1, table: null, house: null }), seq = U.seq++;
  U.side = -U.side;
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, seq), indoor = P.now === "bake" || P.now === "feast";
  const X = { run, ctx, P, U, S: sprites(), side: U.side, look: LOOKS.of(ctx, indoor ? { indoor: true } : {}) };
  await SCENES[P.now](X);
  await run.sleep(1500);
}

defineSeason({
  id: "purim-us",
  name: "Purim",
  since: "0.3.2",
  cultures: ["usa"],
  region: "Jewish communities",
  date: DATE.hebrew(13, 14),
  parts: PARTS,
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the queen", select: '[data-sf-actor="queen"]' },
  },
  internals: {
    ART, PU_PAL, KID, KIDS, ADULTS, KF, AF, COSTUMES, RATTLE, PASTRY, LAID, BAG, BURSTS, SCENES, PARTS, HOUSE_W, DOOR,
    ESTHER_COSTUME, EVE_RATTLES, EVE_PHASES, BASKET_RETURN, sprites, plan, house, table, basket, tray,
  },
});
} // end of the show's own code
}
