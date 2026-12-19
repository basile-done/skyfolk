// Skyfolk 0.3.1, show file "rosh-hashanah-us": built from src/seasons/rosh-hashanah-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "rosh-hashanah-us";
export const helpers = ["diary","props","route","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, WILD, blank, boxesOf, breath, cast, castPass, cell, cycleTiles, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, fr, frameEl, frameHtml, grid, groupPass, lazyArt, legDir, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propDrop, px, route, routeStepIn, routeToCard, setFrame, shown, skyLook, snowTop, stamp, steadyGlowHtml, stretchLeg, sweat, tilesHtml, tint, walkOff, walkRoute, windOf } = K;
{ // the show's own code
// rosh-hashanah-us: Rosh Hashanah in the United States, 1 Tishrei for two days with the eve before it (the eve: the table laid by day with a cloth, a round loaf, honey and apples, two candles lit at dusk and apple slices dipped in honey in the evening; the first day: the family at the morning table before it walks off, crumbs cast on running water in the afternoon, the candles again and a pomegranate cut open in the evening; the second day: the morning again, a quiet walk in the afternoon, the table cleared at nightfall)
//
// One table on one card, indoors, and on one afternoon a short run of
// moving water on another card, out of doors. A family keeps the days: a
// parent, a child and an elder. The tone is quiet: a nod, a look, a still
// stand; nobody cheers or dances, and nothing sparkles.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   the eve: in the small hours the bare table, the parent looks it over; by
//     day the table laid one step a sequence (the cloth, the round loaf, the
//     bowl of apples and the honey, the two candles), then the family stands
//     back; at dusk the two candles lit; in the evening the child dips an
//     apple slice in the honey, the parent tears and dips a piece of the loaf.
//   the first day: in the small hours last night's table; at dawn and in the
//     morning the family stops at the table (with SHOFAR, the ram's horn
//     lies still on its folded cloth beside a closed book, not when the
//     first day is a Saturday) and walks off over the cards; in the afternoon they walk to the water and cast crumbs
//     from their pockets, then stand still; at dusk the candles again, then
//     the pomegranate cut open; later the dipping and the fruit in turn.
//   the second day: the morning as the first; in the afternoon a quiet walk
//     (the casting, when the first day was a Saturday); at dusk the family
//     sits a while at the table without candles, in the evening the cloth is
//     folded and the table left bare (later sequences: the bare table, the
//     parent looks at it and nods).
// The date remembers what it has seen (the cloth, the loaf, the bowl, the
// candles set and lit, the loaf torn, the fruit cut, the cloth folded, the
// sequences), so a
// later window carries on. Weather: the table scenes are indoors and do not
// change; the walks and the water take the shared looks (umbrellas, snow on
// the head, breath, a slip on ice, sweat); in rain the water dimples and the
// stand is short, in the wind and after rain it runs faster.

// ---- art
const RH_PAL = {
  ...PAL,
  p: "#8a6238", q: "#5e4226", c: "#f2efe6", f: "#d6d1c2", // the table's wood; the cloth and its fold
  Q: "#f4e8c8", R: "#ffd54a", S: "#ff9d2e", G: "#b9a36a", // a candle, its flame and tip, the holder
  D: "#c98a3c", E: "#96602a", F: "#e3b062", // the loaf's crust, its spiral, its shine
  X: "#e0a020", Y: "#f4c64a", U: "#d9d2c2", Z: "#b3aa96", // honey and its light; a bowl and its shade
  A: "#c8372d", K: "#8f2420", M: "#f3e6c0", // an apple, its dark, a slice's flesh
  P: "#a3262e", O: "#7c1c24", J: "#e2475a", h: "#f1dcc4", // the pomegranate, its crown, seeds, pith
  I: "#e9dfc3", t: "#b89466", N: "#6e4a2c", W: "#5a4636", // the horn's ivory, tan and brown; the book
  1: "#4f86a8", 2: "#3a6a8c", 3: "#9cc4d8", 4: "#d5e8f0", 5: "#6b5a3e", m: "#e8d5a3", // water, deep, light, a ring; the bank; a crumb
  6: "#7b3f6e", 7: "#4a4a52", 8: "#d9762b", 9: "#3a3a42", 0: "#b9b6b0", j: "#2f7f7a", x: "#3f3f46", z: "#3a2a20", // clothes and hair (the elder in teal)
};

// The people, facing right, drawn once and tinted: H hair, s skin, k the eye,
// C top, L trousers (the elder's skirt), B shoes, l a stool.
// A grown-up, 12 × 18: walk 0-3, jump 4, slip 5, stand 6, reach 7 (an arm
// up), hold 8 (both hands out), sit 9 (lower, knees forward), dip 10 (seated,
// the near arm forward and down), pocket 11 (the near hand at the hip), cast
// 12 (the near arm out and a little up, the hand open), look 13 (the head
// tipped down), up 14 (the head tipped back, to the sky).
const F = { walk: 0, jump: 4, slip: 5, stand: 6, reach: 7, hold: 8, sit: 9, dip: 10, pocket: 11, cast: 12, look: 13, up: 14 };
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHssss...", "...Hssssks..", "....sssss...", "......ss....",
  "...CCssCC...", "..CCCCCCCC..", "..CCCCCCCC..", "..CCCCCCCC..", "..sCCCCCCs..", "...LLLLLL...",
];
const AD_LEGS = [
  ["...LLLLL....", "..LL...LL...", "..LL....LL..", ".LL.....LL..", ".LL.....LL..", ".BB.....BBB."],
  ["....LLLL....", "....LLL.....", "....LL......", "....LLL.....", "....LLL.....", "....BBBB...."],
  ["...LLLLL....", "...LL..LL...", "..LL....LL..", "..LL.....LL.", "..LL.....LL.", "..BB.....BBB"],
  ["....LLLL....", ".....LLL....", ".....LL.....", ".....LLL....", ".....LLL....", ".....BBBB..."],
  ["..LL...LL...", ".LL.....LL..", ".BB.....BB..", "............", "............", "............"],
  [".LL.....LL..", "LL.......LL.", "BB........BB", "............", "............", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const AD_ARMS = {
  1: { 10: "...CCCCCC.s." }, 3: { 10: ".s.CCCCCC..." },
  4: { 7: ".sCCCCCCCCs.", 10: "...CCCCCC..." }, 5: { 8: "sCCCCCCCCCCs", 10: "...CCCCCC..." },
  7: { 3: "...Hssssks.s", 4: "....sssss.C.", 5: "......ss.C..", 6: "...CCssCCC..", 10: "..sCCCCCC..." },
  8: { 9: "..CCCCCCCCss", 10: "...CCCCCC..." },
  11: { 10: "..sCCCCCsC.." },
  12: { 6: "...CCssCC..s", 7: "..CCCCCCCCCs", 10: "..sCCCCCC..." },
  13: { 1: "...HHHHHH...", 2: "...HHHsss...", 3: "...HHsssss..", 4: "....Hssssk..", 5: "......ss...." },
  14: { 1: "...HHHHHHs..", 2: "...HHHssks..", 3: "...HHsssss..", 4: "....HHsss..." },
};
const AD_SEAT = ["..ll....LL..", "..l.l...LL..", "..l.l...BBB."];
const adSeated = (arms) => [...blank(12, 3), ...fr(AD_TOP, { ...arms, 11: "...LLLLLLLL." }), ...AD_SEAT];
const ADULT = Array.from({ length: 15 }, (_, i) => {
  if (i === F.sit) return adSeated({});
  if (i === F.dip) return adSeated({ 9: "..sCCCCCCCC.", 10: "...CCCCCC.ss" });
  return [...fr(AD_TOP, AD_ARMS[i] || {}), ...AD_LEGS[i < 6 ? i : 6]];
});
// A child, 10 × 14: the same frames.
const KID_TOP = ["...HHHH...", "..HHHHHH..", "..HHssss..", "..Hsssks..", "...ssss...", "...CssC...", "..CCCCCC..", "..CCCCCC..", "..sCCCCs..", "...LLLL..."];
const KID_LEGS = [
  ["..LLLLL...", ".LL...LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...LLL....", "...BBBB..."],
  ["..LLLLL...", "..LL...LL.", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....LLL...", "....BBBB.."],
  ["..LL..LL..", ".BB....BB.", "..........", ".........."], [".LL....LL.", "BB......BB", "..........", ".........."],
  ["..LL..LL..", "..LL..LL..", "..LL..LL..", ".BBB..BBB."],
];
const KID_ARMS = {
  1: { 8: "...CCCCs.." }, 3: { 8: "..sCCCC..." },
  4: { 6: ".sCCCCCCs.", 8: "...CCCC..." }, 5: { 7: "sCCCCCCCCs", 8: "...CCCC..." },
  7: { 2: "..HHssss.s", 3: "..Hsssks.C", 4: "...ssss.C.", 5: "...CssCC..", 8: "..sCCCC..." },
  8: { 7: "..CCCCCCss", 8: "...CCCC..." },
  11: { 8: "..sCCCsC.." },
  12: { 5: "...CssC..s", 6: "..CCCCCCs.", 8: "..sCCCC..." },
  13: { 2: "..HHHsss..", 3: "..HHsssss.", 4: "...Hsssk.." },
  14: { 1: "..HHHHHHs.", 2: "..HHHssks.", 3: "..HHssss..", 4: "...HHss..." },
};
const kidSeated = (arms) => [...blank(10, 2), ...fr(KID_TOP, { ...arms, 9: "...LLLLLL." }), "..ll..LL..", "..l...BBB."];
const KID = Array.from({ length: 15 }, (_, i) => {
  if (i === F.sit) return kidSeated({});
  if (i === F.dip) return kidSeated({ 7: "..sCCCCCC.", 8: "...CCCC.ss" });
  return [...fr(KID_TOP, KID_ARMS[i] || {}), ...KID_LEGS[i < 6 ? i : 6]];
});
// The elder: the grown-up in a skirt (every frame but the seated ones).
const ELDER = ADULT.map((f, i) => (i === F.sit || i === F.dip ? f : fr(f, { 11: "...LLLLLL...", 12: "..LLLLLLLL..", 13: "..LLLLLLLL.." })));
const PEOPLE = {
  parent: tint(ADULT, { H: "a", C: "6", L: "7", B: "k" }), // the household of the Hanukkah show: plum, charcoal
  child: tint(KID, { H: "z", C: "8", L: "b", B: "k" }), // and orange
  elder: tint(ELDER, { H: "0", C: "j", L: "x", B: "k" }),
};

// A dark edge round what is drawn (every clear pixel beside a drawn one), so
// a layer reads on a white and on a dark card.
function outline(rows) {
  const at = (x, y) => (rows[y] && rows[y][x]) || ".";
  return rows.map((r, y) => [...r].map((ch, x) => (ch === "." && (at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1)) !== "...." ? "o" : ch)).join(""));
}
// The things on the table (rows; their foot on the table's top row).
// The round loaf seen a little from above: a dome, one spiral line, a shine;
// torn, a piece gone from its near side.
const LOAF = ["..DDDDD..", ".DFFDDDD.", "DFDEEEDDD", "DDEDDDEDD", "DDDEEEDDD", ".DDDDDDD."];
const LOAF_TORN = ["..DDDDD..", ".DFFDDDD.", "DFDEEEDDD", "DDEDDDFF.", "DDDEEFF..", ".DDDDF..."];
const HONEY = ["UXYXU", "UUUUU", ".ZZZ."];
const APPLE_BOWL = ["..AAA..", "AAAKAAA", "AKAAAKA", "UUUUUUU", ".ZUUUZ."];
const SLICES = ["MAMAMAM", "UUUUUUU"];
const POM = ["O.O.O", ".OOO.", "PPPPP", "PPPPP", ".PPP.", "UUUUU"];
const POM_CUT = ["PJJP.PJJP", "PhJP.PJhP", ".PPJ.JPP.", "UUUUJUUUU"];
// The ram's horn lying still on a folded cloth, a closed book beside it: a
// natural horn, its narrow end brown and curving up to the left, its bell
// ivory and 4 px across at the right, its hollow showing dark, a ridge line
// along its back.
const HORN = ["NN..........", ".Nt.........", ".ttI.....IIt", "..tII...IINt", "...tIIIIIINt", "....ttttIIIt"];
const HORN_CLOTH = ["cccccccccccccc", "ffffffffffffff"];
const BOOK = ["WWWWW", "WWWWW", "WWWWW"];
// Two candles 2 × 10 (the flame, the wick, the candle, the holder): 1 unlit,
// 2 lit, 3 burned down (the holders empty); each flame a still picture.
const CANDLE = {
  1: ["..", "..", ".k", "QQ", "QQ", "QQ", "QQ", "QQ", "GG", "GG"],
  2: [".S", "RR", ".k", "QQ", "QQ", "QQ", "QQ", "QQ", "GG", "GG"],
  3: ["..", "..", "..", "..", "..", "..", "..", "..", "GG", "GG"],
};
// The table, 44 × 22: its top board on rows 13-14 (art x 2-41), two legs;
// what stands on it has its foot on row 12. Where each thing stands: [x, y].
const TW = 44, TH = 22, AT = {
  loaf: [10, 7], honey: [28, 10], apples: [35, 8], slices: [35, 11], pom: [2, 7], pomCut: [1, 9],
  horn: [2, 5], hornCloth: [1, 11], book: [17, 10], candles: [20, 25], candleY: 3,
};
const layer = (items) => outline(items.reduce((rows, [r, x, y]) => stamp(rows, r, x, y), blank(TW, TH)));
function board() {
  const g = grid(TW, TH), [, H, V] = pen(g);
  H(2, 41, 13, "p"); H(2, 41, 14, "q");
  for (const x of [3, 4, 39, 40]) V(x, 15, 21, x === 3 || x === 40 ? "q" : "p");
  return outline(out(g));
}
function cloth() {
  const g = grid(TW, TH), [, H, V] = pen(g);
  H(1, 42, 13, "c"); H(1, 42, 14, "f");
  for (const x of [1, 2, 41, 42]) V(x, 15, 17, x === 1 || x === 42 ? "f" : "c");
  return outline(out(g));
}
const candlesRows = (v) => layer(v === 4 ? [[CANDLE[2], AT.candles[0], AT.candleY], [CANDLE[1], AT.candles[1], AT.candleY]] : AT.candles.map((x) => [CANDLE[v], x, AT.candleY]));
const TABLE_ART = {
  board: [board()],
  cloth: [cloth()],
  candles: [1, 2, 3, 4].map(candlesRows), // states 1-4 (4: the first one lit), frame = state - 1
  loaf: [layer([[LOAF, ...AT.loaf]]), layer([[LOAF_TORN, ...AT.loaf]])],
  honey: [layer([[HONEY, ...AT.honey]])],
  apples: [layer([[APPLE_BOWL, ...AT.apples]]), layer([[SLICES, ...AT.slices]])],
  fruit: [layer([[POM, ...AT.pom]]), layer([[POM_CUT, ...AT.pomCut]])],
  horn: [layer([[HORN_CLOTH, ...AT.hornCloth], [HORN, AT.horn[0], AT.horn[1]], [BOOK, ...AT.book]])],
};

// The water: a tile 16 × 4, frames 0-3 the flow (light dashes moving one
// way, 2 px a frame), 4-7 the same with rain dimples. Never frozen.
function waterTile(f, rain) {
  const g = grid(16, 4), [P, H] = pen(g);
  H(0, 15, 0, "1"); H(0, 15, 1, "1"); H(0, 15, 2, "2"); H(0, 15, 3, "2");
  for (const p of [0, 8]) { const a = (p + 2 * f) % 16, b = (p + 4 + 2 * f) % 16; P(a, 0, "3"); P((a + 1) % 16, 0, "3"); P(b, 1, "3"); P((b + 1) % 16, 1, "3"); }
  if (rain) for (const x of [(5 + 5 * f) % 16, (12 + 3 * f) % 16]) { P(x, 0, "4"); P(x, 1, "2"); }
  return out(g);
}
const WATER = [0, 1, 2, 3].map((f) => waterTile(f, false)).concat([0, 1, 2, 3].map((f) => waterTile(f, true)));
// The bank's lip at the water's landward end, 2 × 5: 0 bare, 1 a white rim of snow.
const LIP = [["..", "55", "55", "55", "55"], ["nn", "55", "55", "55", "55"]];
// Small pictures: a crumb, a honey drop, a seed (one pixel in a 2 × 2 frame); a ring on the water
// (7 × 2, two frames, widening); an apple slice and a torn piece of loaf
// (3 × 2), carried in a hand.
const BITS = [["m.", ".."], ["X.", ".."], ["J.", ".."]];
const RING = [["..444..", ".4...4."], [".4...4.", "4.....4"]];
const SLICE = ["MMA", ".MA"], PIECE = ["DD.", "DFD"];
const art = (frames, o) => ({ frames, pal: RH_PAL, ...o });
const flat = (frames) => art(frames, { ring: false });
const ART = {
  parent: art(PEOPLE.parent), child: art(PEOPLE.child), elder: art(PEOPLE.elder),
  parentSnow: flat(snowTop(PEOPLE.parent, { rel: true })), childSnow: flat(snowTop(PEOPLE.child, { rel: true })), elderSnow: flat(snowTop(PEOPLE.elder, { rel: true })),
  ...Object.fromEntries(Object.entries(TABLE_ART).map(([k, v]) => [`t_${k}`, flat(v)])),
  water: flat(WATER), lip: flat(LIP), bits: art(BITS, { scale: 2, ring: false }), ring: flat(RING),
  slice: art([SLICE]), piece: art([PIECE]), seed: art([BITS[2]]), loafCarried: art([LOAF]), bowlCarried: art([APPLE_BOWL]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// What stands on the evening table.
const TABLE = { loaf: true, honey: true, apples: true };
// The walk to the water and the casting (false: the afternoon walk only).
const TASHLICH = true;
// The pomegranate on the second evening.
const NEW_FRUIT = true;
// The horn lying on its cloth on the two mornings (off: the morning table
// holds the cloth and the bowl only; turning it on needs no other change).
const SHOFAR = false;
// No horn on a first day that is a Saturday.
const SAT_NO_HORN = true;
// The casting on the second afternoon when the first day is a Saturday.
const SAT_TASHLICH_LATER = true;
// The evenings with the two candles, as offsets from the first day (-1 the eve).
const CANDLE_EVES = [-1, 0];
// The text's scenes (the about file's names).
const SCENES = ["quiet", "laying", "candles", "dipping", "morning", "water", "fruit", "close"];
const WET = new Set(["rain", "storm", "exceptional"]);
const offset = (ctx) => (ctx.part === "lead" ? -1 : ctx.part === "after" ? 1 + (ctx.dayIndex | 0) : ctx.dayIndex | 0);
// The first day is a Saturday (the calendar day only: the date's weekday less
// the days since the first).
function sat0(ctx) {
  const d = ctx && ctx.date instanceof Date ? ctx.date.getDay() : -1;
  return d >= 0 && (((d - offset(ctx)) % 7) + 7) % 7 === 6;
}
const tashDay = (ctx) => (sat0(ctx) && SAT_TASHLICH_LATER ? 1 : 0);
const hornDay = (ctx) => SHOFAR && ctx.part === "day" && !(sat0(ctx) && (ctx.dayIndex | 0) === 0 && SAT_NO_HORN);
const candleEve = (ctx) => CANDLE_EVES.includes(offset(ctx));
const T0 = { cloth: 0, candles: 0, loaf: 0, honey: 0, apples: 0, fruit: 0, horn: 0 };
// The table as the gates allow it.
const gate = (t) => ({ ...t, loaf: TABLE.loaf ? t.loaf : 0, honey: TABLE.honey ? t.honey : 0, apples: TABLE.apples ? t.apples : 0, fruit: NEW_FRUIT ? t.fruit : 0, horn: SHOFAR ? t.horn : 0 });
// The scene (the about file's name), the beat (the code's), where it plays
// (the table, the water, or neither) and the table's state as the sequence
// opens. st: what the date has seen (cloth, loaf, bowl, set, lit, torn, cut, n).
function plan(ctx, st = {}) {
  const c = cell(ctx), off = offset(ctx), n = st.n | 0, eve = off < 0, lit = candleEve(ctx);
  const P = (scene, beat, set, table, more) => ({ scene, beat, set, table: gate({ ...T0, ...table }), horn: false, cast: 0, ...more });
  const laid = { cloth: 1, loaf: st.torn ? 2 : 1, honey: 1, apples: 2 };
  if (eve) {
    if (c === 0) return P("quiet", "quiet", "table", {});
    if (c <= 3) {
      // one step a sequence until done; the table is whole by the afternoon
      const done = c === 3 || (st.cloth && st.loaf && st.bowl && st.set);
      const step = done ? "ready" : !st.cloth ? "cloth" : !st.loaf ? "loaf" : !st.bowl ? "bowl" : "set";
      const on = (m) => (done || m ? 1 : 0);
      return P("laying", step, "table", { cloth: on(st.cloth), loaf: on(st.loaf), apples: on(st.bowl), honey: on(st.bowl), candles: on(st.set) }, { step });
    }
    if (c === 4 && lit && !st.lit) return P("dipping", "candles", "table", { ...laid, candles: 1 }, { opener: "candles" });
    return P("dipping", "dip", "table", { ...laid, candles: lit ? 2 : 0 });
  }
  const day1 = off >= 1;
  if (c === 0) return P("quiet", "quiet", "table", { cloth: 1, candles: 3, loaf: 2, honey: 1, fruit: day1 ? 2 : 0 });
  if (c <= 2) {
    const horn = hornDay(ctx);
    return P("morning", "morning", "table", { cloth: 1, apples: 1, horn: horn ? 1 : 0 }, { horn: horn && SHOFAR });
  }
  if (c === 3) {
    const cast = TASHLICH && off === tashDay(ctx);
    return cast ? P("water", "tashlich", "water", {}, { cast: n % 2 ? 2 : 3 }) : P("water", "walk", null, {});
  }
  if (!day1) {
    const fruitT = { ...laid, fruit: st.cut ? 2 : 1 };
    if (c === 4 && lit && !st.lit) return P("fruit", "candles", "table", { ...fruitT, candles: 1 }, { opener: "candles" });
    const beat = !NEW_FRUIT ? "dip" : !st.cut || n % 2 === 0 ? "fruit" : "dip";
    return P("fruit", beat, "table", { ...fruitT, candles: lit ? 2 : 0 });
  }
  // the second day: no candles (the days end at nightfall); the cloth folded,
  // then the bare table stays
  if (c === 5 && st.folded) return P("close", "bare", "table", {});
  const closeT = { cloth: 1, apples: 1, loaf: 2, candles: lit ? 2 : 0 };
  return P("close", c === 4 ? "sit" : "fold", "table", closeT);
}
// What the beats mark, as a later window will read it (the unit tests):
// the next marks after a beat played.
function marked(st, p) {
  const n = st.n | 0;
  switch (p.beat) {
    case "laying": case "cloth": return { ...st, cloth: true };
    case "loaf": return { ...st, loaf: true };
    case "bowl": return { ...st, bowl: true };
    case "set": return { ...st, set: true };
    case "candles": return { ...st, lit: true };
    case "dip": return { ...st, torn: true, n: n + 1 };
    case "torn": return { ...st, torn: true };
    case "fruit": return { ...st, cut: true, n: n + 1 };
    case "tashlich": return { ...st, n: n + 1 };
    case "fold": return { ...st, folded: true };
    default: return st;
  }
}

// ---- the table: one decoration drawn in slots, so that one thing can
// change (a cross-fade) without the rest of the picture
const SLOTS = ["board", "cloth", "horn", "fruit", "loaf", "candles", "honey", "apples"];
const flameGlow = (x) => steadyGlowHtml(20, (x + 1) * 2, (AT.candleY + 1) * 2, { opacity: 0.3 });
function slotHtml(S, key, D) {
  const v = key === "board" ? 1 : D[key] | 0;
  let h = "";
  if (v) {
    if (key === "candles") h = (v === 2 ? AT.candles.map(flameGlow).join("") : v === 4 ? flameGlow(AT.candles[0]) : "") + frameHtml(S.t_candles, v - 1, 0, 0);
    else h = frameHtml(S[`t_${key}`], v - 1, 0, 0);
  }
  return `<div data-slot="${key}" data-state="${v}" style="position:absolute;inset:0">${h}</div>`;
}
const lastSlot = (b, key) => [...b.el.querySelectorAll(`[data-slot="${key}"]`)].pop() || null;
// One slot to a new value: the new layer fades in over the old, which fades
// out under it and goes (never a cut, never the whole picture at once).
async function swap(run, d, key, v, ms = 500) {
  if (!d || d.dead || run.dead) return false;
  if (d.data[key] === v) return true;
  d.data[key] = v;
  const S = sprites(), o = { duration: ms, easing: "ease-in-out", fill: "forwards" }, fades = [];
  for (const b of DECOR.state === "shown" ? boxesOf(d) : []) {
    const old = lastSlot(b, key);
    if (!old) continue;
    old.insertAdjacentHTML("afterend", slotHtml(S, key, d.data));
    const nu = old.nextElementSibling;
    fades.push(run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], o).finished.catch(() => {}));
    fades.push(run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o).finished.then(() => old.remove(), () => old.remove()));
  }
  if (!fades.length) DECOR.redraw(d);
  await Promise.all(fades);
  return !d.dead && !run.dead;
}
// The table's card, kept for the window: a card at least 150 px wide with
// 56 px of room above it, where the band above is empty if there is one.
const NEED = 150, ROOM = 56, ELDER_AT = 230, WATER_NEED = 190;
function tableOn(run, S, P) {
  const H = run.rh;
  if (H.table && !H.table.dead && firstBox(H.table)) return H.table;
  if (H.table && !H.table.dead) DECOR.retire(H.table);
  const cards = DECOR.forDecor(run.owner), own = ownCard(run);
  const kept = H.tableEl && cards.find((c) => c.el === H.tableEl && c.width >= NEED);
  const c = kept || pickCard(cards, NEED, { room: ROOM, own, spot: { w: TW * 2, up: TH * 2 + 4 } });
  if (!c) return (H.table = null);
  H.tableEl = c.el;
  H.table = run.decorate({
    id: "rh-table", zone: "centre-top", at: 0.5, inset: 4, sink: 2, w: TW * 2, h: TH * 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    data: { ...P.table, el: c.el, elder: c.width >= ELDER_AT },
    keep: () => H.where() === "table",
    draw: (box) => { box.el.innerHTML = SLOTS.map((k) => slotHtml(S, k, box.data)).join(""); },
  });
  return H.table;
}
// The table to the plan's state (a soft change of what differs).
const prime = (run, d, P) => Promise.all(Object.entries(P.table).map(([k, v]) => swap(run, d, k, v, 900)));

// The water: a run on part of a card top, half the card (96 to 180 px), at
// the end of the card the family's route does not come from, sunk 4 px into
// the card top, a darker lip at its landward end. The tiles step faster in
// the wind and after rain; dimples in rain.
const flowMs = (ctx) => (windOf(ctx) >= 2 || (ctx.wet | 0) >= 2 ? 600 : 900);
function waterOn(run, S, side) {
  const H = run.rh;
  if (H.water && !H.water.dead && firstBox(H.water)) return H.water;
  if (H.water && !H.water.dead) DECOR.retire(H.water);
  const cards = DECOR.forDecor(run.owner), own = ownCard(run), avoid = H.tableEl ? [H.tableEl] : [];
  const kept = H.waterEl && cards.find((c) => c.el === H.waterEl);
  const c = kept || pickCard(cards, WATER_NEED, { room: ROOM, own, avoid }) || pickCard(cards, NEED, { room: ROOM, own, avoid }) || pickCard(cards, NEED, { own });
  if (!c) return (H.water = null);
  H.waterEl = c.el;
  const w = Math.max(96, Math.min(180, Math.round(c.width / 4) * 2)), right = H.waterSide != null ? H.waterSide : (H.waterSide = side > 0);
  H.water = run.decorate({
    id: "rh-water", zone: right ? "top-right" : "top-left", slide: false, inset: 6, sink: 4, w, h: 10, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    data: { el: c.el, right, w, narrow: c.width < WATER_NEED },
    keep: () => H.where() === "water",
    draw: (box) => {
      const ctx = box.ctx || run.ctx(), rain = WET.has(ctx.family), sw = S.water;
      const lipX = right ? 0 : box.w - S.lip.w, flip = right ? "" : "transform:scaleX(-1);";
      box.el.innerHTML = tilesHtml(sw, rain ? 4 : 0, box.w, 0, 2, { style: flip }) + frameHtml(S.lip, ctx.family === "snow" ? 1 : 0, lipX, 0);
      cycleTiles(box.el.firstChild, sw, rain ? 4 : 0, 4, flowMs(ctx));
    },
  });
  return H.water;
}

// ---- the people
const WHO = { parent: { name: "parent" }, child: { name: "child" }, elder: { name: "elder" } }; // data-sf-actor
const MOUTH = { parent: [4, 9], child: [4, 7], elder: [4, 9] };
// A figure dressed for the scene's look: indoors nothing for the weather; out
// of doors the umbrella for the grown-ups (the child walks beside the parent
// under it), snow on the head, the glow, breath and sweat.
function actor(X, kind) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  const dress = (el) => LOOKS.dress(run, el, look, { umbrella: kind === "child" ? null : [-3, -12], strips: { snow: S[kind + "Snow"] }, glow: 60, mouth: MOUTH[kind] });
  return C.actor(S[kind], WHO[kind].name, { speed: 54 * k, cycle: 480 / k, dress });
}
const mark = (X, beat) => { const nx = marked(X.D.st, { beat }); for (const [k, v] of Object.entries(nx)) if (X.D.st[k] !== v) diaryMark(X.D, k, v); };
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
const fadeAway = (X, a, ms = 700) => a && X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms);
const goIn = (X, ...list) => Promise.all(list.filter(Boolean).map((a, i) => X.C.wait(i * 300).then((ok) => ok && fadeAway(X, a))));
// What a figure carries, pinned at its hands (look "carried"), and put down
// again with the shared propDrop, its arms free.
const carry = (X, a, sp, dx = 4, dy = 0.4) => X.run.wear(a.el, sp, Math.round(a.w / 2) + dx, Math.round(a.h * dy), "carried");
const handsFree = (a) => { if (a) { propDrop(a, "carried"); a.still = undefined; } };
// Places at the table (viewport x on the leg): the seats at its ends (the
// parent left facing in, the child right, the elder beside the child), its sides.
function spots(X) {
  const b = firstBox(X.table), L = X.L;
  if (!b) throw STOP;
  const at = (ax) => onLeg(L, b.x + ax * 2);
  return {
    b, at, seat: { parent: onLeg(L, b.x - 10), child: onLeg(L, b.x + b.w + 10), elder: onLeg(L, b.x + b.w + 32) },
    face: { parent: 1, child: -1, elder: -1 }, left: onLeg(L, b.x - 34), right: onLeg(L, b.x + b.w + 50),
    pt: (ax, ay) => ({ x: b.x + ax * 2, y: b.y + ay * 2 }),
  };
}
// The family comes to the table: each steps in at a side and walks to its
// seat (on a narrow card it steps in at its seat; the elder stays away).
// o.who: the members; o.carry: { kind: sprite }; o.at: { kind: x }.
async function family(X, o = {}) {
  const at = spots(X), narrow = !X.table.data.elder, who = (o.who || ["parent", "child", "elder"]).filter((k) => k !== "elder" || !narrow);
  const f = { at };
  await Promise.all(who.map((kind, i) => X.C.wait(i * 450).then(async (ok) => {
    if (!ok) return;
    const a = (f[kind] = actor(X, kind));
    if (o.inside) LOOKS.inside(a.el);
    const to = o.at && o.at[kind] != null ? onLeg(X.L, o.at[kind]) : at.seat[kind];
    const from = narrow ? to : kind === "parent" ? at.left : at.right, sp = o.carry && o.carry[kind];
    await routeStepIn(X, a, from, kind === "parent" ? 1 : -1);
    if (sp) { carry(X, a, sp); a.still = F.hold; }
    if (Math.abs(to - a.x) > 2) await $(X.C.walk(a, X.L, to));
    X.C.pose(a, F.stand, to <= at.b.x + at.b.w / 2 ? 1 : -1);
  })));
  if (!f.parent && who.includes("parent")) throw STOP;
  return f;
}
const seated = (f) => ["parent", "child", "elder"].filter((k) => f[k]);
const sitAll = (X, f) => seated(f).forEach((k) => X.C.pose(f[k], F.sit, f.at.face[k]));
// A small picture dropping a few px inside the table's box and fading (a drop
// of honey falling back into the bowl).
function dropIn(X, f, ax, ay) {
  const b = firstBox(X.table);
  if (!b) return;
  const el = frameEl(X.S.bits, f, ax * 2, ay * 2);
  b.el.appendChild(el);
  X.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: "translate(0px,5px)", opacity: 0 }], { duration: 700, easing: "ease-in", fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}

// ---- the beats at the table (X: the run, the table, its leg, the cast)
// One figure dips: a slice of apple (or a torn piece of the loaf) into the honey.
async function dipOne(X, f, kind) {
  const { C, run, S } = X, a = f[kind];
  if (!a) return;
  const face = f.at.face[kind];
  if (kind === "parent") { mark(X, "torn"); await swap(run, X.table, "loaf", TABLE.loaf ? 2 : 0, 500); }
  const held = carry(X, a, kind === "parent" ? S.piece : S.slice, 5, kind === "child" ? 0.5 : 0.55);
  await hold(X, a, F.dip, 900, face);
  if (TABLE.honey) dropIn(X, 1, AT.honey[0] + 2, AT.honey[1] - 2);
  C.pose(a, F.sit, face);
  await $(C.wait(700));
  held.remove();
  for (const k of seated(f)) if (k !== kind) nod(run, f[k]);
  await $(C.wait(800));
}
const BEATS = {
  // the small hours: the parent steps in, looks the table over, nods, goes
  quiet: async (X) => {
    const f = await family(X, { who: ["parent"], at: { parent: spots(X).b.x + 10 } });
    await hold(X, f.parent, F.look, 2000, 1);
    nod(X.run, f.parent);
    await $(X.C.wait(1000));
    await goIn(X, f.parent);
    return $(X.C.wait(2500));
  },
  // the eve by day: one step of laying the table, then both stand back
  laying: async (X) => {
    const { run, S, table } = X, step = X.P.step, at = spots(X);
    if (step === "ready") {
      const f = await family(X, { who: ["parent", "child"], at: { parent: at.left + 10, child: at.right - 20 } });
      X.C.pose(f.parent, F.look, 1); X.C.pose(f.child, F.look, -1);
      await $(X.C.wait(1800));
      nod(run, f.parent); nod(run, f.child);
      await $(X.C.walk(f.child, X.L, at.seat.child));
      await hold(X, f.child, F.hold, 600, -1);
      const el = firstBox(table) && lastSlot(firstBox(table), "apples");
      if (el) run.fx(el, [{ transform: "rotate(0deg)" }, { transform: "rotate(1.5deg)" }, { transform: "rotate(0deg)" }], { duration: 700 });
      await $(X.C.wait(800));
      X.C.pose(f.child, F.stand, -1);
      await $(X.C.wait(1200));
      return goIn(X, f.child, f.parent);
    }
    const carryK = step === "loaf" ? { parent: S.loafCarried } : step === "bowl" ? { child: S.bowlCarried } : {};
    const f = await family(X, { who: ["parent", "child"], carry: carryK, at: { parent: at.seat.parent + 4, child: at.seat.child - 4 } });
    const who = step === "bowl" ? "child" : "parent", a = f[who], face = who === "parent" ? 1 : -1;
    await hold(X, a, step === "set" ? F.reach : F.hold, 800, face);
    mark(X, step);
    handsFree(a);
    if (step === "cloth") await swap(run, table, "cloth", 1, 900);
    else if (step === "loaf") await swap(run, table, "loaf", TABLE.loaf ? 1 : 0, 700);
    else if (step === "bowl") await Promise.all([swap(run, table, "apples", TABLE.apples ? 1 : 0, 700), swap(run, table, "honey", TABLE.honey ? 1 : 0, 700)]);
    else await swap(run, table, "candles", 1, 700);
    X.C.pose(a, F.stand, face);
    await $(X.C.wait(900));
    nod(run, f.parent); nod(run, f.child);
    await $(X.C.wait(1400));
    return goIn(X, f.child, f.parent);
  },
  // dusk on a candle evening: the parent reaches, the two flames come up one
  // after the other and burn steadily; the family sits
  candles: async (X) => {
    const f = await family(X);
    await hold(X, f.parent, F.reach, 900, 1);
    mark(X, "candles");
    await swap(X.run, X.table, "candles", 4, 500);
    await $(X.C.wait(400));
    await swap(X.run, X.table, "candles", 2, 500);
    await hold(X, f.parent, F.stand, 700, 1);
    sitAll(X, f);
    await $(X.C.wait(3500));
    return goIn(X, f.elder, f.child, f.parent);
  },
  // the evening (the heart): apple slices and the round loaf dipped in honey
  dip: async (X) => {
    const f = await family(X);
    sitAll(X, f);
    await $(X.C.wait(800));
    const order = ["child", "parent", "elder"], n = X.D.st.n | 0, turn = [...order.slice(n % 3), ...order.slice(0, n % 3)];
    mark(X, "dip");
    for (const k of turn) await dipOne(X, f, k);
    await $(X.C.wait(3000));
    return goIn(X, f.elder, f.child, f.parent);
  },
  // the first day's evening: the pomegranate cut open, the child takes seeds
  fruit: async (X) => {
    const { C, run, S } = X, f = await family(X);
    sitAll(X, f);
    await $(C.wait(800));
    await hold(X, f.parent, F.dip, 1200, 1);
    mark(X, "fruit");
    await swap(run, X.table, "fruit", NEW_FRUIT ? 2 : 0, 900);
    C.pose(f.parent, F.sit, 1);
    if (f.elder) nod(run, f.elder);
    await $(C.wait(700));
    for (let i = 0; i < 2; i++) {
      const held = carry(X, f.child, S.seed, 5, 0.55);
      await hold(X, f.child, F.dip, 700, -1);
      C.pose(f.child, F.sit, -1);
      await $(C.wait(600));
      held.remove();
    }
    nod(run, f.parent);
    await $(C.wait(3000));
    return goIn(X, f.elder, f.child, f.parent);
  },
  // the second day at dusk: the family sits a while, rises, looks at the table, nods
  sit: async (X) => {
    const f = await family(X);
    sitAll(X, f);
    await $(X.C.wait(6000));
    for (const k of seated(f)) X.C.pose(f[k], F.look, f.at.face[k]);
    await $(X.C.wait(1800));
    for (const k of seated(f)) nod(X.run, f[k]);
    await $(X.C.wait(1200));
    return goIn(X, f.elder, f.child, f.parent);
  },
  // the second day ends: the bowl and the loaf carried off, the cloth folded,
  // the bare table left; all three look, nod and go in
  fold: async (X) => {
    const { C, run, S, table } = X, f = await family(X);
    await hold(X, f.parent, F.hold, 700, 1);
    carry(X, f.parent, S.bowlCarried);
    await swap(run, table, "apples", 0, 600);
    f.parent.still = F.hold;
    await hold(X, f.child, F.hold, 700, -1);
    carry(X, f.child, S.loafCarried);
    await Promise.all([swap(run, table, "loaf", 0, 600), swap(run, table, "honey", 0, 600)]);
    await $(C.wait(500));
    handsFree(f.parent); handsFree(f.child);
    await hold(X, f.parent, F.hold, 600, 1);
    mark(X, "fold");
    await swap(run, table, "cloth", 0, 900);
    for (const k of seated(f)) C.pose(f[k], F.look, f.at.face[k]);
    await $(C.wait(1500));
    for (const k of seated(f)) nod(run, f[k]);
    await $(C.wait(900));
    return goIn(X, f.elder, f.child, f.parent);
  },
  // after the cloth is folded: the parent comes to the bare table, looks at
  // it a while, nods and goes in
  bare: async (X) => {
    const f = await family(X, { who: ["parent"] });
    await hold(X, f.parent, F.look, 2200, 1);
    nod(X.run, f.parent);
    await $(X.C.wait(900));
    await goIn(X, f.parent);
    return $(X.C.wait(2000));
  },
  // the morning: the family comes to the table; the child stops a step from
  // the horn and looks at it, the elder nods, and the three walk off over
  // the cards (stepped out again for the way)
  morning: async (X) => {
    const { C, run, legs, k } = X, at = spots(X), list = ["parent", "child", "elder"].filter((n) => n !== "elder" || X.table.data.elder);
    const f = await family(X, { who: list, inside: true, at: { child: at.pt(0, 0).x - 8, parent: at.pt(22, 0).x, elder: at.pt(40, 0).x } });
    if (X.P.horn) {
      await hold(X, f.child, F.look, 2000, 1);
      if (f.elder) nod(run, f.elder);
      await $(C.wait(900));
    } else {
      await $(C.wait(1200));
      nod(run, f.parent);
      await $(C.wait(800));
    }
    C.pose(f.child, F.stand, 1);
    for (const n of seated(f)) LOOKS.inside(f[n].el, false);
    const slip = { on: X.look.slip };
    await Promise.all(seated(f).map((n, i) => C.wait(i * 500).then((ok) => ok && walkOff(C, legs, { a: f[n], g: k }, { slip: () => slip.on && !(slip.on = false) }))));
    return true;
  },
};
// Without a route to the table's card: its beat plays by itself while the
// family walks along the bottom of the screen.
async function tableOnly(X) {
  const { run, table: d, P } = X, b = P.beat;
  if (P.step && P.step !== "ready") {
    mark(X, P.step);
    const key = { cloth: ["cloth"], loaf: ["loaf"], bowl: ["apples", "honey"], set: ["candles"] }[P.step];
    return Promise.all(key.map((k) => swap(run, d, k, 1, 700)));
  }
  if (b === "candles") { mark(X, "candles"); await swap(run, d, "candles", 4, 500); return swap(run, d, "candles", 2, 500); }
  if (b === "dip") { mark(X, "dip"); return swap(run, d, "loaf", TABLE.loaf ? 2 : 0, 700); }
  if (b === "fruit") { mark(X, "fruit"); return swap(run, d, "fruit", NEW_FRUIT ? 2 : 0, 900); }
  if (b === "fold") { mark(X, "fold"); return Promise.all(["apples", "loaf", "honey", "cloth"].map((k) => swap(run, d, k, 0, 900))); }
  return true;
}
// The family strolls along the bottom of the screen (the parent carrying the
// round loaf on the eve).
function stroll(X0) {
  const { run, side, ctx } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C, look: LOOKS.of(ctx) }, M = ["parent", "child", "elder"].map((k) => ({ kind: k, a: actor(X, k) }));
    if (ctx.part === "lead") { carry(X, M[0].a, X.S.loafCarried); M[0].a.still = F.hold; }
    return groupPass(C, null, M, { side, gap: 22, stand: F.stand, maxMs: 14000 });
  });
}

// ---- out of doors: the walk to the water and the casting, and the quiet walk
// Bits on the stage (crumbs, rings) that a halt or the end removes.
function bit(X, sp, f, x, y) {
  const el = frameEl(sp, f, Math.round(x - sp.w / 2), Math.round(y - sp.h / 2));
  X.run.stage.appendChild(el);
  X.bits.add(el);
  return el;
}
const unbit = (X, el) => { el.remove(); X.bits.delete(el); };
// A crumb lands: a ring widens and fades where it fell, the crumb drifts
// with the flow (further downwind in the wind and a storm) and fades.
function landed(X, p, dir) {
  const { run, S, ctx } = X, drift = dir * (12 + (windOf(ctx) === 3 ? 6 : windOf(ctx) === 2 ? 4 : 0));
  const r = bit(X, S.ring, 0, p.x, p.y), c = bit(X, S.bits, 0, p.x, p.y - 1);
  run.later(450, () => setFrame(r, S.ring, 1));
  run.fx(r, [{ opacity: 0.9 }, { opacity: 0 }], { duration: 900, easing: "ease-out", fill: "forwards" }).finished.then(() => unbit(X, r), () => unbit(X, r));
  run.fx(c, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: `translate(${drift}px,0px)`, opacity: 0 }], { duration: 1600, easing: "linear", fill: "forwards" }).finished.then(() => unbit(X, c), () => unbit(X, c));
}
// One figure casts: a hand in the pocket, the arm out, three crumbs in low
// arcs onto the first third of the water.
async function castOne(X, a, w) {
  const { C, S } = X, d = w.dir;
  await hold(X, a, F.pocket, 400, d);
  C.pose(a, F.cast, d);
  const hand = onActor(a, [a.w - 2, a === X.kid ? 10 : 12]);
  await Promise.all([0, 1, 2].map((i) => C.wait(i * 120).then(async (ok) => {
    if (!ok) return;
    const to = { x: w.x0 + d * w.w * (0.08 + 0.1 * i + Math.random() * 0.05), y: w.y };
    if (await C.toss(S.bits, 0, hand, to, 12, 600)) landed(X, to, w.flow);
  })));
  await $(C.wait(500));
  C.pose(a, F.stand, d);
  await $(C.wait(400));
}
// The casting: the family walks to the water's card over the route, stands
// on the bank facing it (the child nearest), each casts in turn, then all
// stand still while only the water moves; a nod, and they walk on.
async function tashlich(X) {
  const { C, legs, k, run, P, ctx } = X, b = firstBox(X.water);
  if (!b) throw STOP;
  const right = X.water.data.right, dir = right ? 1 : -1, L = legs[k];
  const w = { dir, flow: dir, x0: right ? b.x : b.x + b.w, w: b.w, y: b.y + 5 };
  const narrow = X.water.data.narrow, kinds = narrow ? ["child", "parent"] : ["child", "parent", "elder"];
  const M = kinds.map((kind) => ({ kind, a: actor(X, kind) }));
  X.kid = M[0].a;
  const spotX = (i) => onLeg(L, w.x0 - dir * (12 + i * 22));
  const slip = { on: X.look.slip };
  await Promise.all(M.map((m, i) => C.wait(i * 650).then((ok) => ok && $(walkRoute(C, legs, m, k, spotX(i), { slip: () => slip.on && !(slip.on = false) })))));
  M.forEach((m) => C.pose(m.a, F.stand, dir));
  await $(C.wait(600));
  mark(X, "tashlich");
  const casters = M.slice(0, Math.min(M.length, P.cast || M.length));
  for (const m of casters) await castOne(X, m.a, w);
  const wild = WILD(ctx.family), wet = WET.has(ctx.family);
  M.forEach((m) => C.pose(m.a, F.look, dir));
  await $(C.wait(wild ? 600 : wet ? 2000 : 4000));
  M.forEach((m) => { C.pose(m.a, F.stand, dir); nod(run, m.a); });
  await $(C.wait(700));
  await Promise.all(M.map((m, i) => C.wait(i * 500).then((ok) => ok && walkOff(C, legs, m, {}))));
  return true;
}
// The quiet walk: the three walk the cards together, stop once on the way,
// look up at the sky and nod (under a grey sky they look and do not nod; in
// rain the child holds a palm out), and go on.
async function walk(X) {
  const { C, legs, run, ctx, side } = X, M = ["parent", "child", "elder"].map((kind) => ({ kind, a: actor(X, kind) }));
  const answer = skyLook(ctx, { grey: true });
  const action = async () => {
    for (const m of M) C.pose(m.a, answer === "palm" && m.kind === "child" ? F.cast : F.up, m.a.d);
    await $(C.wait(1800));
    if (answer !== "shrug") for (const m of M) nod(run, m.a);
    await $(C.wait(800));
    for (const m of M) C.pose(m.a, F.stand, m.a.d);
    return true;
  };
  const mid = legs ? Math.min(legs.length - 1, 1) : 0, Lm = legs ? legs[mid] : null;
  const stops = [{ leg: mid, x: Lm ? (Lm.x0 + Lm.x1) / 2 : innerWidth / 2, action }];
  return groupPass(C, legs, M, { side, gap: 22, stops, stand: F.stand, slip: X.look.slip && { leg: 0, frame: F.slip } });
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), D = diaryOf(run, "rhDate");
  const H = run.rh || (run.rh = { seq: 0, table: null, water: null, bits: new Set() });
  H.where = () => plan(run.ctx(), D.st).set;
  const seq = H.seq++, side = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), X0 = { run, S, ctx, P, D, seq, side, bits: H.bits };
  const clear = () => { for (const el of H.bits) el.remove(); H.bits.clear(); };
  if (P.set === "table") {
    const table = tableOn(run, S, P);
    if (!table) { await stroll(X0); return run.sleep(1200); }
    await prime(run, table, P);
    const r = routeToCard(run, table.data.el, side, { room: ROOM, whole: true });
    const X1 = { ...X0, table, look: P.beat === "morning" ? LOOKS.of(ctx) : LOOKS.of(ctx, { indoor: true }) };
    if (!r) { await Promise.all([stroll(X1), tableOnly(X1)]); return run.sleep(1200); }
    await castPass(run, { side, legs: r.legs, stand: F.stand, speed: 54, cycle: 480 }, async (C, legs) => {
      const L = { ...legs[r.k] };
      stretchLeg(L, L.x0 - legDir(L) * 200, L.x1 + legDir(L) * 200, 8);
      await BEATS[P.step ? "laying" : P.beat]({ ...X1, C, legs, k: r.k, L });
    });
    return run.sleep(1500);
  }
  if (P.set === "water") {
    const water = waterOn(run, S, side);
    if (!water) { await stroll(X0); return run.sleep(1200); }
    const r = routeToCard(run, water.data.el, water.data.right ? 1 : -1, { room: ROOM, whole: true });
    if (!r || r.legs.length < 1) { await stroll(X0); return run.sleep(1200); }
    await castPass(run, { side: water.data.right ? 1 : -1, legs: r.legs, stand: F.stand, speed: 54, cycle: 480, halt: clear }, (C, legs) => tashlich({ ...X0, water, look: LOOKS.of(ctx), C, legs, k: r.k }));
    clear();
    return run.sleep(1500);
  }
  await castPass(run, { side, stand: F.stand, speed: 50, cycle: 500 }, (C, legs) => walk({ ...X0, look: LOOKS.of(ctx), C, legs }));
  return run.sleep(1500);
}

defineSeason({
  id: "rosh-hashanah-us",
  name: "Rosh Hashanah",
  aka: ["Rosh HaShanah"],
  since: "0.3.2",
  cultures: ["usa"],
  region: "Jewish communities",
  date: DATE.hebrew(7, 1, 2),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "lead",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the parent", select: '[data-sf-actor="parent"]' },
    decor: { name: "the table", id: "rh-table", min: 1 },
  },
  internals: {
    ART, sprites, PEOPLE, F, TABLE, TASHLICH, NEW_FRUIT, SHOFAR, SAT_NO_HORN, SAT_TASHLICH_LATER, CANDLE_EVES, SCENES,
    TABLE_ART, LOAF, LOAF_TORN, HORN, BOOK, POM, POM_CUT, APPLE_BOWL, SLICES, HONEY, CANDLE, AT, TW, TH, WATER, LIP, RING, SLICE, PIECE, SLOTS, BEATS,
    NEED, WATER_NEED, ELDER_AT,
    plan, marked, sat0, tashDay, hornDay, candleEve, flowMs, outline,
  },
});
} // end of the show's own code
}
