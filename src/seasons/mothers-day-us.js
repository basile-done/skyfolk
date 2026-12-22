// mothers-day-us: Mother's Day (USA, the second Sunday in May; one day: a child finishes a folded card at dawn, gives it with a single pink carnation in the morning, the family eats together in the afternoon and a grown child arrives with a bunch of flowers, the card stands on a shelf at dusk and in the evening)
//
// The day as the research has it: a carnation handed or pinned on, a card a
// child made, a family at a table, flowers held out. No part of the day is
// sourced, so which hour shows what is the show's own, and so is all the
// weather. Nothing is only American: an entry can play it on another date
// (no flag, no landmark, no words).
//
// Kept out: any white carnation (by custom it is for a mother who has died:
// every flower here is pink or red, and snow never lands on one), shops,
// prices, card companies, words on the card (only a drawn heart), the church
// service, the founder, slogans and trophies.
//
// The story, by phase (plan() decides; the unit tests pin it down):
//   still (the small hours): the card and the carnation on a shelf, nobody.
//   finish (dawn): a child at a table, the tip of the tongue out, draws the
//     heart on a folded card; the carnation waits in a glass.
//   give (the morning): the child walks to the mother, hands her the card,
//     then holds out the carnation; she takes it and holds it, and every
//     other time the child pins it on her instead.
//   meal (the afternoon): the family at a table, the carnation in the
//     middle; a grown child comes with a bunch of flowers, holds it out and
//     sits down.
//   shelf (dusk and the evening): the card on the shelf, the carnation
//     beside it; the mother and the child come to look.
// Weather: LOOKS on whoever walks (umbrellas, snow on heads, glow, breath,
// sweat, slip, hurry). Indoors a window shows the sky; in rain, storm and
// snow the bunch arrives under a coat; in wind the glass stands on a corner
// of the card; on a mild, warm or hot clear afternoon the table is in the
// garden.

// ---- art
const MD_PAL = {
  ...PAL,
  p: "#e8548f", m: "#ffa3c4", t: "#a92f66", // the carnation: pink, its light edges, its shade
  c: "#ffe08a", C: "#d9a93f", // the card's paper and its fold
  j: "#2f8288", J: "#205e66", // the mother's dress
  h: "#b9e0ee", i: "#6fa9c4", // glass
  z: "#8c5a32", Z: "#c08a52", // wood
  q: "#c79a63", f: "#7b4fa0", x: "#5f6b78", // wrapping paper, a plum jumper, the coat
  G: "#2f6b34", N: "#2e3f74", // the leaves in shade, the night sky
};

// The carnation's head, 9 × 6: a frilled edge, then the cup.
const HEAD = [".m.m.m.m.", "mpmpmpmpm", "pptpmptpp", "tpptptppt", ".tppppt..", "..ttpt..."];
const red = (rows) => rows.map((r) => r.replace(/[pmt]/g, (ch) => ({ p: "r", m: "r", t: "d" })[ch]));
// One carnation on its long thin stem, 9 × 22: the calyx, then the stem with
// two narrow blades.
const STEM = ["...eee...", "....e....", "....e....", "....e....", ".G..e....", "..G.e....", "...Ge....", "....e....", "....eG...", "....e.G..", "....e..G.", "....e....", "....e....", "....e....", "....e....", "....e...."];
const FLOWER = [...HEAD, ...STEM];
// Standing in a glass of water, 9 × 21: the stem is seen through the glass.
const VASE = [...HEAD, ...STEM.slice(0, 8), "i.h.e.h.i", "i...e...i", "ihhhehhhi", "ihhhehhhi", "ihhhhehhi", ".ihhhhhi.", "..iiiii.."];
// Pinned on a coat: the head alone on a short stem, 5 × 5.
const PIN = [".m.m.", "mpmpm", "tpppt", ".eee.", "..e.."];
// The bunch of flowers, 11 × 14: pink and red blooms in brown paper.
const BUNCH = [
  "..mm...rr..", ".mppm.rrrr.", ".pttp.rddr.", "..pprr.rr..", ".e.rrrr.mm.", "eeerddrmppm", ".eeerre.ptp", "..eeeeeee..",
  "..qqeeeqq..", "..qqqqqqq..", "...qqqqq...", "...qrqrq...", "....qqq....", ".....q.....",
];
// The coat held over the bunch in rain and snow, 15 × 9: collar, buttons, a hanging sleeve.
const COAT = ["......zz.......", "...zzzqqzzz....", "..zzzzqqzzzzz..", ".zzzzzzyzzzzzz.", "zzzzzzzzzzzzzzz", "zzz.zzzyzzz.zzz", "zz...........zz", "zz...........zz", "..............."];

// The card a child made, 12 × 11: a folded sheet (the back panel shows at
// the left), its drawing only a heart. 0 blank, 1 half the heart, 2 the
// heart, 3 the heart and a drawn stalk under it (done).
const cardArt = (stage) => {
  const g = grid(12, 11), [P, H, V] = pen(g);
  for (let y = 0; y < 11; y++) H(3, 11, y, "c");
  for (let y = 1; y < 11; y++) H(0, 2, y, "C");
  V(0, 0, 0, ".");
  const heart = [".rr.rr.", "rrrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."];
  heart.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "r" && (stage >= 2 || (stage === 1 && x <= 3))) P(4 + x, 1 + y, "r"); }));
  if (stage >= 3) { H(6, 8, 8, "e"); P(7, 7, "e"); P(7, 9, "e"); P(5, 9, "u"); P(9, 9, "u"); }
  return out(g);
};
const CARD = [0, 1, 2, 3].map(cardArt);
const CARD_DONE = 3;

// The child, 12 × 16, facing right. Frames: walk 0-3, jump 4, slip 5,
// stand 6, hold out 7 (both hands), reach up 8 (to pin the flower on).
const KID_TOP = ["...aaaaa....", "..aaaaaaa...", ".aaaaaaaaa..", ".aaasssssa..", ".aaassksk...", ".aasssssss..", "..asssssss..", "...sssss....", "..yyyyyy....", ".syyyyyys...", ".s.yyyy.s...", "...yyyy....."];
const KID_LEGS = [
  ["...uuuu.....", "..uu..uu....", ".ss....ss...", ".kk....kkk.."], ["...uuuu.....", "....uu......", "....ss......", "....kkk....."],
  ["...uuuu.....", "...uu.uu....", "..ss...ss...", "..kk...kkk.."], ["...uuuu.....", ".....uu.....", ".....ss.....", ".....kkk...."],
  ["..uu..uu....", ".ss....ss...", ".kk....kk...", "............"], [".uu....uu...", "uu......uu..", "ss......ss..", "kk......kk.."],
  ["...uuuu.....", "...u..u.....", "...s..s.....", "..kk..kk...."],
];
const KID_ARMS = [
  {}, { 9: ".syyyyyys...", 10: "...yyyys...." }, {}, { 9: ".syyyyyys...", 10: "...yyyys...." },
  { 8: "s.yyyyyy.s..", 9: ".yyyyyyyy...", 10: "...yyyy....." }, { 9: "syyyyyyyys..", 10: "...yyyy....." }, {},
  { 9: "..yyyyyyyyss", 10: "...yyyy....." }, { 6: "..asssssssss", 7: "...sssss.yy.", 8: "..yyyyyyyy..", 9: "..syyyy.....", 10: "..s.yyy....." },
];
const KID_FEET = [0, 1, 2, 3, 4, 5, 6, 6, 6];
const KID = KID_ARMS.map((arms, i) => [...fr(KID_TOP, arms), ...KID_LEGS[KID_FEET[i]]]);
const K = { stand: 6, hold: 7, pin: 8 };
// The child on a stool at the table, 13 × 15: the hand moves with the crayon
// (frames 0, 1); the tip of the tongue shows past the mouth.
const SIT_TOP = ["...aaaaa.....", "..aaaaaaa....", ".aaaaaaaaa...", ".aaasssssa...", ".aaassksk....", ".aasssssss...", "..assssssmm..", "...sssss.....", "..yyyyyy....."];
const SIT_LEGS = ["..uuuuuuuu...", "..zzzzz.uu...", "..z...z.ss...", "..z...z.kkk.."];
const KIDSIT = [
  [...SIT_TOP, ".syyyyyyyys..", "...yyyy..r...", ...SIT_LEGS],
  [...SIT_TOP, ".syyyyyyy....", "...yyyyyysr..", ...SIT_LEGS],
];

// The mother, 14 × 22, facing right: long hair, a teal dress. Frames: walk
// 0-3, jump 4, slip 5, stand 6, take 7 (an arm out), hold 8 (the hand up
// before her), pinned or not by what is worn on her.
const MUM_TOP = [
  "....bbbbb.....", "...bbbbbbb....", "..bbbbbbbbb...", "..bbbbsssss...", "..bbbsssksk...", "..bbbssssss...", "..bbb.sssss...", "..bbb.ssss....",
  "..bbjjjssjj...", "...jjjjjjjj...", "..sjjjjjjjs...", "..s.jjjjj.s...", "..s.jjjjj.s...", "....JJJJJ.....", "...jjjjjjj....", "...jjjjjjj....",
  "..jjjjjjjjj...", "..jjjjjjjjj...",
];
const MUM_LEGS = [
  ["...ss..ss.....", "..ss....ss....", ".ss......ss...", ".kk......kkk.."], ["....ssss......", "....sss.......", "....ss........", "....kkk......."],
  ["...ss..ss.....", "...ss...ss....", "..ss.....ss...", "..kk.....kkk.."], ["....ssss......", ".....ss.......", ".....ss.......", ".....kkk......"],
  ["..ss...ss.....", ".ss.....ss....", ".kk......kk...", ".............."], [".ss......ss...", "ss........ss..", "kk........kk..", ".............."],
  ["....ss.ss.....", "....ss.ss.....", "....ss.ss.....", "....kk.kkk...."],
];
const MUM_ARMS = [
  {}, {}, {}, {},
  { 9: ".s.jjjjjj.s...", 10: ".sjjjjjjjjs...", 11: "....jjjjj.....", 12: "....jjjjj....." }, { 9: "sjjjjjjjjjjs..", 11: "....jjjjj.....", 12: "....jjjjj....." }, {},
  { 10: "..sjjjjjjjjjss", 11: "..s.jjjjj.....", 12: "..s.jjjjj....." }, { 8: "..bbjjjssjj.s.", 9: "...jjjjjjjjjj.", 10: "..sjjjjjjj....", 11: "..s.jjjjj....." },
];
const MUM_FEET = [0, 1, 2, 3, 4, 5, 6, 6, 6];
const MUM = MUM_ARMS.map((arms, i) => [...fr(MUM_TOP, arms), ...MUM_LEGS[MUM_FEET[i]]]);
const M = { stand: 6, take: 7, hold: 8 };

// The grown child, 12 × 20, facing right: short hair, a plum jumper. Frames:
// walk 0-3, jump 4, slip 5, stand 6, hold out 7.
const GR_TOP = ["....kkkkk...", "...kkkkkkk..", "...kksssss..", "...kssksks..", "...kssssss..", "....sssss...", ".....sss....", "...ffffff...", "..ffffffff..", "..ffffffff..", "..sffffffs..", "..sffffff...", "...ffffff...", "...uuuuuu..."];
const GR_LEGS = [
  ["...uu..uu...", "..uu....uu..", "..uu....uu..", "..uu....uu..", ".uu......uu.", ".kk......kkk"],
  ["....uuuu....", "....uuu.....", "....uu......", "....uu......", "....uu......", "....kkk....."],
  ["...uu..uu...", "...uu...uu..", "...uu...uu..", "..uu.....uu.", "..uu.....uu.", "..kk.....kkk"],
  ["....uuuu....", ".....uu.....", ".....uu.....", ".....uu.....", ".....uu.....", ".....kkk...."],
  ["..uu...uu...", ".uu.....uu..", ".uu.....uu..", ".kk......kk.", "............", "............"],
  [".uu......uu.", "uu........uu", "uu........uu", "kk........kk", "............", "............"],
  ["...uu..uu...", "...uu..uu...", "...uu..uu...", "...uu..uu...", "...uu..uu...", "..kkk..kkk.."],
];
const GR_ARMS = [{}, {}, {}, {}, { 8: ".sffffffffs.", 9: "..ffffffff..", 10: "...ffffff..." }, { 9: "sffffffffffs", 10: "...ffffff..." }, {}, { 9: "..ffffffffss", 10: "..sffffff..." }];
const GR_FEET = [0, 1, 2, 3, 4, 5, 6, 6];
const GROWN = GR_ARMS.map((arms, i) => [...fr(GR_TOP, arms), ...GR_LEGS[GR_FEET[i]]]);
const G = { stand: 6, hold: 7 };

// The family at the table: busts 9 × 11 (head and shoulders), H hair, C top.
const BUST_SHORT = ["..HHHHH..", ".HHHHHHH.", ".HsssssH.", ".sksssks.", ".sssssss.", "..sssss..", "...sss...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC", "CCCCCCCCC"];
const BUST_LONG = ["..HHHHH..", ".HHHHHHH.", "HHsssssHH", "HsksssksH", "HsssssssH", "HHsssssHH", "HH.sss.HH", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC", "CCCCCCCCC"];
const BUST_KID = [".........", ".........", "..HHHHH..", ".HHHHHHH.", ".HsssssH.", ".sksssks.", "..sssss..", "...sss...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC"];
const CHAIR = [".zzzzzzz.", ".z.....z.", ".zzzzzzz.", ".z.....z.", ".zzzzzzz.", ".z.....z.", ".z.....z.", ".z.....z.", ".z.....z.", ".z.....z."];
// Who sits, left to right: another grown-up, the child, the mother, the
// grown child (who arrives: an empty chair until then).
const SEATS = [
  { bust: BUST_SHORT, map: { H: "k", C: "x" }, x: 2 }, { bust: BUST_KID, map: { H: "a", C: "y" }, x: 13 },
  { bust: BUST_LONG, map: { H: "b", C: "j" }, x: 33 }, { bust: BUST_SHORT, map: { H: "k", C: "f" }, x: 43 },
];
const PLATE = [".CCC.", "ggggg"];
// The table, 64 × 19: chairs' backs, the busts, a red-checked cloth, legs.
// Frames: 0 three at the table and the empty chair, 1 the mother holds the
// bunch, 2 all four, the bunch stood at the end.
function tableArt(f) {
  let g = blank(64, 19);
  SEATS.forEach((q, k) => { g = stamp(g, k === 3 && f < 2 ? CHAIR : tint([q.bust], q.map)[0], q.x, k === 3 && f < 2 ? 2 : 0); });
  const top = ["z".repeat(64), "Z".repeat(64)];
  g = stamp(g, top, 0, 11);
  g = stamp(g, [Array.from({ length: 60 }, (_, i) => (i % 4 < 2 ? "r" : "d")).join(""), Array.from({ length: 60 }, (_, i) => (i % 4 < 2 ? "d" : "r")).join("")], 2, 13);
  for (const x of [4, 58]) for (let y = 15; y < 19; y++) g = stamp(g, ["zz"], x, y);
  for (const x of [4, 14, 35, ...(f === 2 ? [45] : [])]) g = stamp(g, PLATE, x, 10);
  if (f === 1) g = stamp(g, BUNCH.slice(0, 11), 30, 1);
  if (f === 2) g = stamp(g, [...BUNCH.slice(0, 8), ".hhhhhhhhh.", "..ihhhhhi..", "..iiiiiii.."], 53, 0);
  return g;
}
const TABLE = [0, 1, 2].map(tableArt);
const SERVED = 0, HANDED = 1, SEATED = 2;
const VASE_X = 22; // the carnation's place on the table (art px)

// The table the child draws at, 28 × 7, and the shelf unit, 30 × 9.
const DESK = ["z".repeat(28), "Z".repeat(28), ...Array(5).fill(".zz......................zz.")];
const SHELF = [
  "z".repeat(30), "Z".repeat(30), "z.rr.uu.ee.ff..........yy....z", "z.rr.uu.ee.ff...ZZZZ...yy....z", "z.rr.uu.ee.ff...ZZZZ...yy....z",
  "z".repeat(30), "Z".repeat(30), "zz..........................zz", "zz..........................zz",
];

// The window, 18 × 16: a pale frame, four panes between drawn curtains, the
// sky in them by weather: clear, cloudy, rain, snow, fog, wind, dusk, night.
const SKIES = ["sun", "cloud", "rain", "snow", "fog", "wind", "dusk", "night"];
function windowArt(sky) {
  const g = grid(14, 15), [P, H, V] = pen(g);
  const bg = { sun: "v", cloud: "g", rain: "x", snow: "x", fog: "g", wind: "v", dusk: "v", night: "N" }[sky];
  for (let y = 1; y < 13; y++) H(1, 12, y, bg);
  if (sky === "sun") { H(8, 10, 2, "y"); H(8, 10, 3, "y"); H(8, 10, 4, "y"); }
  if (sky === "cloud") { H(3, 6, 3, "x"); H(2, 7, 4, "x"); H(8, 11, 8, "x"); H(7, 11, 9, "x"); }
  if (sky === "rain") [[2, 2], [5, 4], [9, 2], [11, 5], [3, 8], [8, 9], [10, 11], [4, 11]].forEach(([x, y]) => { P(x, y, "v"); P(x, y - 1, "v"); });
  if (sky === "snow") [[2, 2], [5, 5], [9, 3], [11, 6], [3, 9], [8, 8], [10, 11], [5, 11]].forEach(([x, y]) => P(x, y, "n"));
  if (sky === "fog") { for (const y of [3, 6, 9]) { H(2, 9, y, "n"); H(5, 11, y + 1, "x"); } }
  if (sky === "wind") { H(1, 8, 4, "b"); H(5, 10, 5, "b"); H(9, 11, 6, "b"); H(3, 4, 3, "e"); H(8, 9, 4, "e"); H(11, 12, 7, "e"); H(9, 10, 10, "e"); H(4, 5, 9, "e"); }
  if (sky === "dusk") { for (let y = 5; y <= 9; y++) H(1, 12, y, y < 8 ? "m" : "p"); H(3, 4, 8, "y"); H(2, 5, 9, "y"); H(1, 12, 10, "y"); H(1, 12, 11, "G"); H(1, 12, 12, "G"); }
  if (sky === "night") { H(8, 9, 2, "y"); H(7, 8, 3, "y"); H(7, 8, 4, "y"); H(8, 9, 5, "y"); P(3, 4, "n"); P(5, 9, "n"); P(10, 10, "n"); }
  H(0, 13, 0, "w"); H(0, 13, 13, "w"); H(0, 13, 14, "Z"); V(0, 0, 13, "w"); V(13, 0, 13, "w"); V(6, 1, 12, "w"); V(7, 1, 12, "w"); H(1, 12, 7, "w");
  // the curtains, tied back at the sill's height, under their rod
  let rows = stamp(blank(18, 16), out(g), 2, 1);
  const drape = ["fff", "fff", "fff", "fff", "fff", "fff", "ff.", "ff.", "yy.", "ff.", "ff.", "fff", "fff", "fff", "fff"];
  rows = stamp(stamp(rows, drape, 0, 1), mirror(drape), 15, 1);
  return stamp(rows, ["z".repeat(18)], 0, 0);
}
const WINDOW = SKIES.map(windowArt);

// The garden: a young tree, 15 × 24, and a tuft of grass, 9 × 4.
const TREE = [
  "....eeeeee.....", "..eeeGeeeee....", ".eeGeeeeeGeee..", ".eeeeeGeeeeee..", "eeGeeeeeeeGeee.", "eeeeeeGeeeeeee.", ".eeGeeeeeeGee..", ".eeeeeeGeeeee..",
  "..eeGeeeeeee...", "....eezeeee....", "......zz.......", "......zz.......", "......zz.......", "......zz.......", ".....zzzz......",
];
const TUFT = ["..e...e..", "e.e.e.e.e", "eeeeeeeee", "GGGGGGGGG"];
const HEART = [".r.r.", "rrrrr", ".rrr.", "..r.."];

const art = (frames, o) => ({ frames, pal: MD_PAL, ...o });
const PEOPLE = { child: KID, mother: MUM, grown: GROWN };
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, f]) => [[k, art(f)], [`${k}Snow`, art(snowTop(f, { rel: true }), { ring: false })]])),
  childsit: art(KIDSIT), card: art(CARD), cardDone: art([CARD[CARD_DONE]]), flower: art([FLOWER]), flowerred: art([red(FLOWER)]), vase: art([VASE]), pin: art([PIN]), bunch: art([BUNCH]), coat: art([COAT]),
  table: art(TABLE), desk: art([DESK]), shelf: art([SHELF]), window: art(WINDOW), tree: art([TREE]), tuft: art([TUFT]), heart: art([HEART]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it)
// → { scene, lamp (the room's lamp), sky (the window's frame name), garden
// (the table outdoors), windy (the glass stands on the card), coat (the
// bunch arrives under it) }.
const SCENE_NAMES = ["still", "finish", "give", "meal", "shelf"];
const BY_CELL = ["still", "finish", "give", "meal", "shelf", "shelf"];
function skyOf(ctx) {
  const f = ctx.family, p = ctx.phase;
  if (f === "rain" || f === "storm") return "rain";
  if (f === "snow") return "snow";
  if (f === "fog") return "fog";
  if (windOf(ctx) >= 2) return "wind";
  if (p === "night") return "night";
  if (p === "dusk" || p === "dawn") return "dusk";
  return f === "clear" ? "sun" : "cloud";
}
function plan(ctx) {
  const scene = BY_CELL[cell(ctx)], f = ctx.family, windy = windOf(ctx) >= 2;
  return {
    scene,
    lamp: ctx.phase === "dusk" || (ctx.phase === "night" && ctx.rising !== true),
    sky: skyOf(ctx),
    garden: scene === "meal" && (f === "clear" || f === "partly") && !windy && ["mild", "warm", "hot"].includes(ctx.band),
    windy,
    coat: f === "rain" || f === "storm" || f === "snow",
  };
}

// ---- the scenery
// The window (or the tree) stands left of the thing; both on one card.
const WIN_GAP = 4;
function roomHtml(S, D, h) {
  if (D.garden) return frameHtml(S.tree, 0, 0, h - S.tree.h, { attrs: 'data-md="tree"' });
  return frameHtml(S.window, SKIES.indexOf(D.sky), 0, Math.max(0, h - S.window.h - 14), { attrs: `data-md="window" data-sky="${D.sky}"` });
}
// Where the card and the glass stand on a top (x from its left, px): apart,
// or in wind the glass on the card's corner.
const onTop = (S, windy) => ({ card: 4, vase: windy ? 4 + S.card.w - 10 : 4 + S.card.w + 8 });
const SHAPES = {
  desk(S, D) {
    const h = S.vase.h + S.desk.h - 2, x = S.window.w + WIN_GAP, T = x + S.childsit.w - 8, top = h - S.desk.h + 2, at = onTop(S, D.windy);
    return {
      w: T + S.desk.w, h,
      html: () => roomHtml(S, D, h)
        + frameHtml(S.desk, 0, T, h - S.desk.h, { attrs: 'data-md="desk"' })
        + frameHtml(S.childsit, D.arm, x, h - S.childsit.h, { attrs: 'data-md="childsit"' })
        + frameHtml(S.card, D.card, T + at.card, top - S.card.h, { attrs: `data-md="card" data-frame="${D.card}"` })
        + frameHtml(S.vase, 0, T + at.vase + 4, top - S.vase.h, { attrs: 'data-md="vase"' }),
    };
  },
  shelf(S, D) {
    const h = S.vase.h + S.shelf.h - 2, x = S.window.w + WIN_GAP, top = h - S.shelf.h + 2, at = onTop(S, D.windy);
    return {
      w: x + S.shelf.w, h,
      html: () => roomHtml(S, D, h)
        + frameHtml(S.shelf, 0, x, h - S.shelf.h, { attrs: 'data-md="shelf"' })
        + frameHtml(S.card, CARD_DONE, x + at.card + 4, top - S.card.h, { attrs: `data-md="card" data-frame="${CARD_DONE}"` })
        + frameHtml(S.vase, 0, x + at.vase + 4, top - S.vase.h, { attrs: 'data-md="vase"' }),
    };
  },
  table(S, D) {
    // the glass stands on the table top (art row 11), so it rises over the heads
    const lift = S.vase.h - 24, h = S.table.h + Math.max(0, lift), x = S.window.w + WIN_GAP, y = h - S.table.h;
    return {
      w: x + S.table.w, h,
      html: () => roomHtml(S, D, h)
        + frameHtml(S.table, D.f, x, y, { attrs: `data-md="table" data-frame="${D.f}"` })
        + frameHtml(S.vase, 0, x + 2 * VASE_X + 2, y + 24 - S.vase.h, { attrs: 'data-md="vase"' })
        + (D.garden ? [0, S.table.w - S.tuft.w].map((dx) => frameHtml(S.tuft, 0, x + dx, h - S.tuft.h, { attrs: 'data-md="tuft"' })).join("") : ""),
    };
  },
};
// The one thing of a scene, on its card: made once a window, the others
// leave; its data set to what the plan says now.
function scenery(run, id, data) {
  const W = run.md, S = sprites();
  for (const k of Object.keys(SHAPES)) if (k !== id && W[k]) { if (!W[k].dead) DECOR.retire(W[k]); delete W[k]; }
  if (!SHAPES[id]) return null; // a walking scene: nothing stands
  if (W[id] && !W[id].dead) {
    Object.assign(W[id].data, data);
    DECOR.redraw(W[id]);
    return W[id];
  }
  const size = SHAPES[id](S, { arm: 0, card: 0, f: 0, ...data });
  const c = blankFirst(byTop(DECOR.forDecor(run.owner), (k) => k.width >= size.w + 12), { w: size.w, up: size.h - 2 })[0];
  if (!c) return null;
  return (W[id] = run.decorate({
    id, zone: "centre-top", at: 0.5, w: size.w, h: size.h, inset: 6, sink: 2, data: { el: c.el, arm: 0, card: 0, f: 0, ...data },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const lamp = box.data.lamp ? steadyGlowHtml(Math.min(90, box.h + 20), box.w / 2 + 16, box.h / 2 + 6, { attrs: 'data-md="lamp"' }) : "";
      box.el.innerHTML = lamp + SHAPES[id](S, box.data).html();
    },
    grow: fadeIn, leave: fadeOut,
  }));
}
function set(d, k, v) {
  if (d && !d.dead) setDecor(d, k, v);
}
const part = (d, name) => { const b = d && !d.dead && firstBox(d); return b ? b.el.querySelector(`[data-md="${name}"]`) : null; };
// A heart over someone on the stage: placed by transform alone, so the run
// keeps it under the weather strip as it does the actors.
function heartOver(run, x, y) {
  const sp = sprites().heart, el = frameEl(sp, 0, 0, 0, { attrs: 'data-md="heart"' });
  const at = (dy, k) => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h - dy)}px) scale(${k})`;
  run.stage.appendChild(el);
  run.fx(el, [{ transform: at(0, 0.6), opacity: 0 }, { transform: at(8, 1), opacity: 1, offset: 0.25 }, { transform: at(26, 1), opacity: 0 }], { duration: 2000, easing: "ease-out", fill: "both" })
    .finished.then(() => el.remove(), () => el.remove());
}

// ---- the people
const FIT = {
  child: { umbrella: [0, -20], mouth: [6, 12], glow: 60 }, mother: { umbrella: [2, -18], mouth: [6, 12], glow: 80 }, grown: { umbrella: [0, -18], mouth: [6, 10], glow: 80 },
};
function dress(run, el, look, who, o = {}) {
  LOOKS.dress(run, el, look, { umbrella: o.umbrella === false ? null : FIT[who].umbrella, strips: { snow: sprites()[`${who}Snow`] }, glow: FIT[who].glow, mouth: FIT[who].mouth });
}
// The names the figures carry on the stage (data-sf-actor).
const ACTOR = { child: { name: "child" }, mother: { name: "mother" }, grown: { name: "grown" } };
const cast = (run, C, look, who, o) => C.actor(sprites()[who], ACTOR[who].name, { dress: (el) => dress(run, el, look, who, o) });
// Pin a picture on an actor: its grip (art px of the picture) on the hand
// (art px of the figure).
const hold = (run, a, what, hand, grip, look = what) => run.wear(a.el, sprites()[what], 2 * (hand[0] - grip[0]), 2 * (hand[1] - grip[1]), look);
const HAND = { child: [11, 9], childUp: [11, 6], mother: [12, 10], motherUp: [12, 9], grown: [13, 10] };
const CARD_GRIP = [2, 7], STEM_GRIP = [4, 16], BUNCH_GRIP = [5, 11];
// A scene's one card (room for the tallest there), as a castPass leg.
function legOn(run, need, minW, want) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= minW && c.room >= need);
  const c = (want && all.find((k) => k.el === want)) || blankFirst(byTop(all), { w: minW, up: need })[0];
  return c ? { c, x0: c.l + 14, x1: c.r - 14, y: c.top - (c.cap ? 2 : 0) } : null;
}

// ---- the scenes
// The small hours: the card and the carnation, nobody.
async function still(run, ctx, p) {
  scenery(run, "shelf", p);
  await run.sleep(9000);
}
// Dawn: the child draws the heart; the card done, a heart rises.
async function finish(run, ctx, p) {
  const d = scenery(run, "desk", p);
  if (!d) return run.sleep(6000);
  set(d, "card", 0);
  if (!(await run.sleep(1200))) return;
  for (let i = 1; i <= 18; i++) {
    set(d, "arm", i % 2);
    if (i % 6 === 0) {
      set(d, "card", Math.min(CARD_DONE, i / 6));
      const c = part(d, "card");
      if (c) run.fx(c, [{ transform: "scale(1)" }, { transform: "scale(1.14)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
    }
    if (!(await run.sleep(420))) return;
  }
  const box = firstBox(d), c = part(d, "card");
  if (box && c) rise(run, box.el, sprites().heart, parseFloat(c.style.left) + sprites().card.w / 2, parseFloat(c.style.top), { dx: 0, up: 20, ms: 2000 });
  await run.sleep(3000);
}
// The morning: the card, then the carnation, handed or (every other time) pinned on.
async function give(run, ctx, p) {
  scenery(run, "none", p);
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), pinned = run.md.pass % 2 === 0;
  const leg = legOn(run, S.mother.h + 16, 190);
  await castPass(run, { side: 1, legs: leg ? [leg] : null, speed: 46, stand: K.stand }, async (C, L) => {
    const mum = cast(run, C, look, "mother"), kid = cast(run, C, look, "child");
    hold(run, kid, "cardDone", HAND.child, CARD_GRIP, "card");
    if (!L) {
      await Promise.all([C.stroll(mum, -1, 9000), C.wait(500).then((ok) => ok && C.stroll(kid, -1, 9000))]);
      return;
    }
    const w = leg.x1 - leg.x0, mx = Math.round(leg.x0 + Math.max(70, Math.min(w - 20, w * 0.66))), kx = mx - 34;
    if (!(await C.drop(mum, leg, mx, -1))) return;
    C.pose(mum, M.stand, -1);
    if (!(await C.drop(kid, leg, Math.max(leg.x0, kx - 90), 1)) || !(await C.walk(kid, leg, kx))) return;
    // the card held out, and taken
    if (!(await C.hold([[kid, K.hold, 1], [mum, M.stand, -1]], 1300))) return;
    propDrop(kid, "card");
    hold(run, mum, "cardDone", HAND.mother, CARD_GRIP, "card");
    if (!(await C.hold([[kid, K.hold, 1], [mum, M.take, -1]], 1600))) return;
    // she keeps the card at her feet, so her hand is free
    propDrop(mum, "card");
    const put = frameEl(S.cardDone, 0, mx + 10, leg.y - S.card.h + 2, { attrs: 'data-md="given"' });
    run.stage.appendChild(put);
    try {
      hold(run, kid, "flower", HAND.child, STEM_GRIP);
      if (!(await C.hold([[kid, K.hold, 1], [mum, M.stand, -1]], 2200))) return;
      propDrop(kid, "flower");
      if (pinned) {
        C.pose(kid, K.pin, 1);
        hold(run, kid, "pin", HAND.childUp, [2, 3]);
        if (!(await C.walk(kid, null, mx - 22)) || !(await C.hold([[kid, K.pin, 1], [mum, M.stand, -1]], 900))) return;
        propDrop(kid, "pin");
        hold(run, mum, "pin", [8, 10], [2, 2]);
      } else {
        hold(run, mum, "flower", HAND.motherUp, STEM_GRIP);
        C.pose(mum, M.hold, -1);
      }
      const after = pinned ? M.stand : M.hold;
      heartOver(run, mx - 16, leg.y - S.mother.h);
      if (!(await C.hold([[kid, K.stand, 1], [mum, after, -1]], 3200))) return;
      put.remove(); // she takes her card with her
      propDrop(mum, "flower");
      hold(run, mum, "cardDone", HAND.mother, CARD_GRIP, "card");
      if (!pinned) hold(run, mum, "flower", HAND.motherUp, STEM_GRIP);
      await Promise.all([C.walk(mum, leg, leg.x1).then((ok) => ok && C.exit(mum, 1)), C.wait(600).then((ok) => ok && C.walk(kid, leg, leg.x1 - 10)).then((ok) => ok && C.exit(kid, 1))]);
    } finally {
      put.remove();
    }
  });
  await run.sleep(1200);
}
// The afternoon: the family at the table; the grown child arrives with the bunch.
async function meal(run, ctx, p) {
  const d = scenery(run, "table", p);
  if (!d) return run.sleep(6000);
  set(d, "f", SERVED);
  if (!(await run.sleep(2500)) || !(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), box = firstBox(d);
  if (!box) return;
  const leg = legOn(run, S.grown.h + 16, 100, box.card.el);
  const onCard = !!leg && leg.c.el === box.card.el;
  await castPass(run, { side: -1, legs: onCard ? [leg] : null, speed: p.coat ? 30 : 52, stand: G.stand }, async (C, L) => {
    const a = cast(run, C, look, "grown", { umbrella: !p.coat });
    hold(run, a, "bunch", HAND.grown, BUNCH_GRIP);
    if (p.coat) hold(run, a, "coat", [15, 5], [7, 5]);
    if (!L) {
      set(d, "f", SEATED);
      await C.stroll(a, -1, 8000);
      return;
    }
    // at the table's right end (the empty chair's side), or left of it when there is no room there
    const tableRight = box.x + box.w, right = tableRight + 14 <= leg.x1;
    const x = right ? tableRight + 10 : Math.max(leg.x0, box.x - 4), from = right ? Math.min(leg.x1, x + 110) : Math.max(leg.x0, x - 60), d0 = right ? -1 : 1;
    if (!(await C.drop(a, leg, from, d0)) || !(await C.walk(a, leg, x))) return;
    if (p.coat) { if (!(await C.hold([[a, G.stand, d0]], 1600))) return; propDrop(a, "coat"); }
    if (!(await C.hold([[a, G.hold, d0]], 2600))) return;
    propDrop(a, "bunch");
    set(d, "f", HANDED);
    const s = sprites().table;
    heartOver(run, box.x + box.w - s.w + 2 * 38, box.y + box.h - s.h);
    if (!(await C.hold([[a, G.stand, d0]], 2400))) return;
    a.el.style.opacity = "0"; // sits down: the chair is taken
    set(d, "f", SEATED);
    await C.wait(300);
  });
  set(d, "f", SEATED);
  await run.sleep(3500);
}
// Dusk and the evening: the card on the shelf; the mother and the child come to look.
async function shelf(run, ctx, p) {
  const d = scenery(run, "shelf", p);
  if (!d) return run.sleep(6000);
  if (!(await run.sleep(2500)) || !(await run.settle(1500))) return;
  const S = sprites(), box = firstBox(d);
  if (!box) return;
  const leg = legOn(run, S.mother.h + 4, 100, box.card.el);
  if (!leg || leg.c.el !== box.card.el) return run.sleep(6000);
  const look = LOOKS.of(ctx, { indoor: true });
  await castPass(run, { side: -1, legs: [leg], speed: 40, stand: M.stand }, async (C) => {
    const mum = cast(run, C, look, "mother"), kid = cast(run, C, look, "child");
    const right = box.x + box.w + 56 <= leg.x1, d0 = right ? -1 : 1;
    const at = right ? box.x + box.w + 8 : Math.max(leg.x0 + 30, box.x - 6), step = right ? 26 : -26;
    const from = (n) => Math.max(leg.x0, Math.min(leg.x1, at + n));
    if (!(await C.drop(mum, leg, from(right ? 70 : -40), d0)) || !(await C.walk(mum, leg, at))) return;
    if (!(await C.drop(kid, leg, from(right ? 90 : -60), d0)) || !(await C.walk(kid, leg, from(step), 40))) return;
    if (!(await C.hold([[mum, M.stand, d0], [kid, K.stand, d0]], 1400))) return;
    heartOver(run, at, leg.y - S.mother.h);
    if (!(await C.hold([[mum, M.take, d0], [kid, K.hold, d0]], 2400))) return;
    await Promise.all([C.walk(mum, leg, from(right ? 60 : -50)).then((ok) => ok && C.exit(mum, -d0)), C.wait(400).then((ok) => ok && C.walk(kid, leg, from(right ? 80 : -60))).then((ok) => ok && C.exit(kid, -d0))]);
  });
  await run.sleep(1500);
}
const SCENES = { still, finish, give, meal, shelf };

// ---- one sequence
async function mothersDay(run, ctx) {
  run.md = run.md || { pass: 0 };
  run.md.pass++;
  if (!(await run.settle(1500))) return;
  const p = plan(ctx);
  await SCENES[p.scene](run, ctx, p);
}

defineSeason({
  id: "mothers-day-us",
  name: "Mother's Day",
  since: "0.3.4",
  cultures: ["usa"],
  date: DATE.nthWeekday(5, 0, 2),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: mothersDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
  },
  internals: {
    ART, MD_PAL, SCENE_NAMES, SKIES, SEATS, plan, skyOf, sprites,
    HEAD, FLOWER, VASE, PIN, BUNCH, CARD, CARD_DONE, KID, KIDSIT, MUM, GROWN, TABLE, VASE_X, SERVED, HANDED, SEATED, K, M, G,
  },
});
