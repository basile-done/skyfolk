// Skyfolk 0.3.4, show file "pascha-us": built from src/seasons/pascha-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "pascha-us";
export const helpers = ["church","diary","eggs","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, WILD, blank, blankFirst, cardLeg, cast, castPass, cell, churchRows, defineSeason, diaryMark, diaryOf, dots, edgeLeg, eggArt, eggFrame, evening, fadeFrame, fadeIn, fadeOut, firstBox, fr, frameHtml, lazyArt, legDir, legOnCard, nod, onLeg, orthodoxEaster, out, pen, propLive, propSet, px, rise, roofSnow, routeStepIn, routeToCard, routeVia, setFrame, shown, snowTop, stamp, steadyGlowHtml, tint, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// pascha-us: Greek Easter in the United States, Holy Thursday to Easter Sunday (red eggs and the braided bread; a quiet Good Friday; the church lit on Holy Saturday evening; in Easter Sunday's small hours the light passed from candle to candle and carried home; the red eggs knocked end to end and the meal)
//
// Greek Americans keep Easter, Pascha, by the Orthodox reckoning. What the
// show draws comes from its sources (listed in the show's about file): on
// Holy Thursday the eggs are dyed one colour only, red, and the braided
// bread of three strands is baked, sometimes with a red egg set in it;
// Good Friday is solemn, with no work, and in the evening the epitaphios,
// a bier under a canopy heaped with flowers, is carried in procession with
// people walking behind it with candles; late on Saturday the church
// lights are put out and at midnight one flame is passed from candle to
// candle until the whole crowd outside the church holds a light, which
// people carry home with a hand cupped round it; soup ends the fast in the
// small hours; red eggs are knocked end to end, the eldest first, and the
// last unbroken egg brings luck for the year; lamb is the meal of the day.
//
// The light is given at midnight and carried home after it, so it plays
// in Easter Sunday's small hours only (the sun rising tells them from the
// evening; when the card cannot tell, no candle walk plays). Holy
// Saturday's evening is quiet: the church lit, people gathering at its
// door with their candles unlit. Nothing carries a light on Sunday
// evening. The first candle is seen already lit on a stand at the church
// door, with nobody behind it; the church is seen from outside only, its
// doorway dark. No flame ever goes out: flames are steady pictures with a
// steady glow, faded in, and the church windows go dark by slow
// cross-fades. The bier carries only flowers, fades in and out, walks
// slowly and never jumps; it stays in in a storm. The lamb is a covered
// roasting pan, opened to a plain brown roast. No cup or bottle anywhere.
//
// The show's own, not the sources': the family as drawn (an elder, a man,
// a girl) and the neighbours, the hour of Thursday's work, the dough
// looked at in the night, Saturday's candles taken from the table by day,
// the laying of the table and the tidying on Sunday, the look of the
// church, the table and the things on it.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   Holy Thursday: the small hours, the elder looks under the cloth at the
//     dough; else the kitchen: white eggs dipped and lifted out red into
//     the bowl, then the braid plaited, carried off and brought back
//     golden, a red egg set in it, then a last look.
//   Good Friday: quiet, the table covered, flowers at the church door, one
//     slow walker; from dusk the flower-covered bier along one card,
//     candles behind it.
//   Holy Saturday: quiet in the small hours; by day the family take thin
//     candles from the table, unlit; from dusk the church lit and people
//     gathering at its door.
//   Easter Sunday: the small hours, the windows go dark one by one, the
//     candle at the door, the light passed down the crowd, the family
//     walks home with it and sets it on the table, then the eggs knocked
//     over bowls of soup; dawn and morning the table laid, then the
//     knocking; afternoon and dusk the knocking, then the meal; the
//     evening, the plates carried off, the candle on the table and the one
//     whole egg beside it.
// The date keeps what it has seen (diaryOf, key paDate), marked the moment
// it happens. Weather: LOOKS on every figure out of doors; the work at the
// table is indoors (LOOKS.of's indoor). Candles go in paper cups in the
// rain and after it, their flames lean in the wind (never out), and the
// walk home goes leftwards into the wind with one stop, backs turned.
// Nobody holding a flame slips; on Saturday by day the one slip on ice is
// an unlit-candle walker's. Nobody with a candle has a lantern glow.

// One switch for the Good Friday procession: false plays Good Friday quiet
// all day; true plays the procession in its evening (the about file then
// gives Friday's dusk and evening as "bier", with a bier scene).
const BIER = false;

// ---- art
const PA_PAL = {
  ...PAL,
  R: "#a8201a", G: "#d9a441", c: "#ecd9a8", W: "#f7f3e6", f: "#ff9f1c", t: "#ffe27a", P: "#7d4fa3", m: "#6b3a5c", i: "#5f6b3a",
  q: "#2f6f73", h: "#b9b4ac", x: "#c9962e", j: "#e6e1d6", z: "#7a4a2a", U: "#d8d2c4", V: "#8a4b3a", K: "#3a3340", L: "#f2c260", C: "#5a5148",
}; // R dye red, G crust, c dough, W candle, f flame, t its tip, P purple flowers, m plum, i olive, q teal, h grey hair, x mustard, j enamel, z roast; the church: U wall, V roof, K opening, L lit window, C cross
const PA = (frames, o = {}) => ({ frames, pal: PA_PAL, ...o });

// A grown-up, 12 × 18, facing right, drawn once with capitals (H hair, J
// jacket or cardigan, T skirt or trousers, L the legs below them) and
// tinted per person. Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7
// (the front arm out at chest height), carry 8–9 (a candle held up in
// front), bowed 10, lift 11 (an egg held up), carry bowed 12–13.
const A_TOP = [
  "....HHHH....", "...HHHHHH...", "..HHHHssss..", "..HHHsssks..", "...HHssss...", ".....sss....",
  "...JJJJJJ...", "...JJJJJJJ..", "...JJJJJJJ..", "...JJJJJJJ..", "...JJJJJJs..", "...TTTTTT...",
];
const A_BOW = { 0: "............", 1: "....HHHH....", 2: "...HHHHHH...", 3: "..HHHHssss..", 4: "..HHHsssks..", 5: "...HHssss..." };
const A_ARMS = {
  jump: { 6: ".s.JJJJJJ.s.", 7: "..sJJJJJJs..", 10: "...JJJJJJ..." }, slip: { 8: ".sJJJJJJJJs.", 10: "...JJJJJJ..." },
  reach: { 7: "...JJJJJJJss", 8: "...JJJJJJJ..", 10: "...JJJJJJ..." }, carry: { 6: "...JJJJJJ.s.", 7: "...JJJJJJJs.", 10: "...JJJJJJ..." },
  lift: { 2: "..HHHHssss.s", 3: "..HHHsssksJ.", 4: "...HHssssJ..", 5: ".....sssJ...", 10: "...JJJJJJ..." },
};
const A_LEGS = {
  stand: ["...TTTTTT...", "...TTTTTT...", "....LL.LL...", "....LL.LL...", "....LL.LL...", "...kkk.kkk.."],
  w0: ["...TTTTTT...", "..TTTTTTTT..", "..LL....LL..", ".LL......LL.", ".LL......LL.", "kkk.....kkk."],
  w1: ["...TTTTTT...", "...TTTTTT...", ".....LLL....", ".....LL.....", ".....LL.....", ".....kkk...."],
  w2: ["...TTTTTT...", "...TTTTTTT..", "...LL...LL..", "..LL.....LL.", "..LL.....LL.", ".kkk.....kkk"],
  w3: ["...TTTTTT...", "...TTTTTT...", "....LLL.....", "....LL......", "....LL......", "....kkk....."],
  jump: ["...TTTTTT...", "..TTTTTTTT..", "..LL....LL..", ".LL......LL.", ".kk......kk.", "............"],
  slip: ["...TTTTTT...", "..TTTTTTTT..", ".LL......LL.", "LL........LL", "kk........kk", "............"],
};
const body = (top, legs) => [...top, ...legs];
const aTop = (...mods) => mods.reduce((t, m) => fr(t, m), A_TOP);
const ADULT = [
  ["w0"], ["w1"], ["w2"], ["w3"], ["jump", A_ARMS.jump], ["slip", A_ARMS.slip], ["stand"], ["stand", A_ARMS.reach], ["w0", A_ARMS.carry], ["w1", A_ARMS.carry],
  ["stand", A_BOW], ["stand", A_ARMS.lift], ["w0", A_BOW, A_ARMS.carry], ["w1", A_BOW, A_ARMS.carry],
].map(([legs, ...mods]) => body(aTop(...mods), A_LEGS[legs]));
// The same with a candle held: the jump, the slip and the stand keep the hand up.
const ADULT_C = ADULT.map((f, i) => (i === 4 ? body(aTop(A_ARMS.carry), A_LEGS.jump) : i === 5 ? body(aTop(A_ARMS.carry), A_LEGS.slip) : i === 6 ? body(aTop(A_ARMS.carry), A_LEGS.stand) : f));
// The girl, 10 × 14: H plait, J dress, n collar. Frames: walk 0–3, jump 4,
// slip 5, stand 6, reach 7, carry 8–9, lift 10, stoop 11 (looks into the bowl).
const G_TOP = ["...HHHH...", "..HHHHHH..", "..HHHssss.", ".HHHsssks.", ".HH.ssss..", ".H..nnnn..", ".H.JJJJJ..", "...JJJJJJ.", "...JJJJJs.", "..JJJJJJJ.", "..JJJJJJJ."];
const G_ARMS = {
  jump: { 6: "sH.JJJJJ.s", 8: "...JJJJJJ." }, slip: { 7: ".s.JJJJJJs", 8: "...JJJJJJ." }, reach: { 7: "...JJJJJss", 8: "...JJJJJJ." },
  carry: { 6: ".H.JJJJJs.", 7: "...JJJJJs.", 8: "...JJJJJJ." }, lift: { 1: "..HHHHHH.s", 2: "..HHHssssJ", 3: ".HHHsssksJ", 8: "...JJJJJJ." },
  stoop: { 0: "..........", 1: "....HHHH..", 2: "...HHHHHH.", 3: "..HHHHssss", 4: ".HHHHsssks", 5: ".H...nnnn." },
};
const G_LEGS = {
  stand: ["....s.s...", "....s.s...", "...kk.kk.."], w0: ["...s...s..", "..s.....s.", "..kk....kk"], w1: [".....s....", ".....s....", ".....kk..."],
  w2: ["....s..s..", "...s....s.", "..kk....kk"], w3: ["....s.....", "....s.....", "....kk...."], jump: ["...s...s..", "..kk...kk.", ".........."], slip: ["..s.....s.", ".s.......s", "kk......kk"],
};
const gTop = (m) => (m ? fr(G_TOP, m) : G_TOP);
const GIRL = [
  ["w0"], ["w1"], ["w2"], ["w3"], ["jump", G_ARMS.jump], ["slip", G_ARMS.slip], ["stand"], ["stand", G_ARMS.reach], ["w0", G_ARMS.carry], ["w1", G_ARMS.carry], ["stand", G_ARMS.lift], ["stand", G_ARMS.stoop],
].map(([legs, m]) => body(gTop(m), G_LEGS[legs]));
const GIRL_C = GIRL.map((f, i) => (i >= 4 && i <= 6 ? body(gTop(G_ARMS.carry), G_LEGS[["jump", "slip", "stand"][i - 4]]) : f));
const STAND = 6, REACH = 7, CARRY = 8, BOW = 10, BOW_CARRY = 12;
const LIFT = { adult: 11, girl: 10 }, STOOP = 11;
// Who is who: the family (an elder with grey hair in a bun, a man, a girl) and three neighbours.
const PEOPLE = {
  elder: [ADULT, { H: "h", J: "q", T: "m", L: "s" }], man: [ADULT, { H: "a", J: "i", T: "b", L: "b" }],
  c1: [ADULT, { H: "a", J: "m", T: "m", L: "s" }], c2: [ADULT, { H: "k", J: "x", T: "a", L: "a" }], c3: [ADULT, { H: "h", J: "z", T: "z", L: "a" }],
  girl: [GIRL, { H: "b", J: "x" }],
};
// Each figure's actor name (data-sf-actor): the elder is name: "elder", the one the self-test looks for.
const NAME = { elder: "elder", man: "man", girl: "girl", c1: "neighbour", c2: "neighbour", c3: "neighbour" };
const kindOf = (who) => (who === "girl" ? "girl" : "adult");
const sheetOf = (who, candle) => tint(candle ? (who === "girl" ? GIRL_C : ADULT_C) : PEOPLE[who][0], PEOPLE[who][1]);
// Where a hand is (art px): carry (a candle up in front), reach, lift, hold (the hand at the side).
const HAND = {
  adult: { carry: [10, 7], reach: [11, 7], lift: [11, 2], hold: [9, 10] },
  girl: { carry: [8, 7], reach: [9, 7], lift: [9, 1], hold: [8, 8] },
};

// The bier, 34 × 27, one sprite: two bearers seen from the side, the poles
// on their shoulders, the bier between them heaped with flowers under a
// plain wooden canopy on posts with flowers along its edge. Nothing but
// flowers on it. Frames: walk 0–3 (the legs only), stand 4–6.
const FLOWERS = "nrPnenPrnenrPn";
function bierRows(legs) {
  const b = body(aTop(A_ARMS.carry), A_LEGS[legs]);
  const g = stamp(stamp(blank(34, 27), tint([b], { H: "a", J: "z", T: "z", L: "a" })[0], 0, 9), tint([b], { H: "k", J: "i", T: "b", L: "b" })[0], 22, 9).map((r) => [...r]);
  const [P, H, V] = pen(g), fl = (x, y) => P(x, y, FLOWERS[(x * 3 + y) % FLOWERS.length]);
  H(3, 32, 15, "b");
  H(10, 23, 14, "a"); H(10, 23, 13, "l");
  V(10, 3, 12, "b"); V(23, 3, 12, "b"); H(9, 24, 2, "b");
  for (let x = 10; x <= 23; x++) fl(x, 12);
  for (let x = 11; x <= 22; x++) fl(x, 11);
  for (let x = 13; x <= 20; x++) fl(x, 10);
  for (let x = 9; x <= 24; x++) fl(x, 1);
  for (let x = 11; x <= 22; x++) fl(x, 0);
  return out(g);
}
const BIER_ROWS = ["w0", "w1", "w2", "w3", "stand", "stand", "stand"].map(bierRows);

// The church, 23 × 26 (churchRows, helper family church, with its plain
// cross): frames by how many nave windows have gone dark (0 all three lit
// … 3 none), then the same under snow.
function litWindows(rows, n) {
  if (!Array.isArray(rows)) return rows; // the build's facts sandbox draws no church
  const g = rows.map((r) => [...r]), xs = [];
  for (let x = 7; x < g[0].length; x++) if (g.some((r) => r[x] === "K")) xs.push(x);
  for (const x of xs.slice(0, n)) for (const r of g) if (r[x] === "K") r[x] = "L";
  return out(g);
}
const CHURCH_BASE = churchRows(23, 26, { nave: 7 });
const CHURCH = [0, 1, 2, 3].map((dark) => litWindows(CHURCH_BASE, 3 - dark));
const DOOR_FLOWERS = ["..e.e.e..", ".nrPnrPn.", "PnrnPnrnP", "rnPnrnPnr", ".eeeeeee."];
const STANDING = ["..b..", "..b..", "..b..", "..b..", "..b..", ".bbb."];
// The thin candle, 5 × 10: 0 unlit, 1 lit, 2 lit and leaning, 3–5 the same in a paper cup.
const STICK = Array(8).fill("..W..");
const CANDLE_0 = [".....", "..k..", ...STICK], CANDLE_1 = ["..t..", "..f..", ...STICK], CANDLE_2 = ["....t", "...f.", ...STICK];
// the paper cup: a solid red cup round the candle (no bar across the stick)
const cupped = (rows) => fr(rows, { 4: "RRRRR", 5: "RRRRR", 6: ".RRR." });
const CANDLE = [CANDLE_0, CANDLE_1, CANDLE_2, cupped(CANDLE_0), cupped(CANDLE_1), cupped(CANDLE_2)];
const TABLE_CANDLE = [CANDLE_0, CANDLE_1].map((r) => [...r, ".jjj.", "jjjjj"]);
// The table, 64 × 10: plain wood, a white runner. The things on it.
const TABLE = ["bb" + "W".repeat(60) + "bb", "b".repeat(64), ...Array(8).fill(".aa" + ".".repeat(58) + "aa.")];
const POT = [".bRRRRRRb.", "jjjjjjjjjj", "bjjjjjjjjb", ".jjjjjjjj.", ".jjjjjjjj.", "..jjjjjj.."];
const TRAY = ["l............l", "llllllllllllll", ".llllllllllll."];
const BOWL = ["jjjjjjjjjjjj", ".jqqqqqqqqj.", ".jjjjjjjjjj.", "..jjjjjjjj..", "....jjjj...."];
const braid = (X, Y, risen) => (risen
  ? ["....XXXXXXXXXX....", "..XXYXXYXXYXXYXX..", ".XYXXYXXYXXYXXYXX.", ".XXYXXYXXYXXYXXYX.", ".XYXXYXXYXXYXXYXX.", "..XXXXXXXXXXXXXX..", ".................."]
  : ["..................", "....XXXXXXXXXX....", "..XXYXXYXXYXXYXX..", ".XYXXYXXYXXYXXYXX.", ".XXYXXYXXYXXYXXYX.", "..XXXXXXXXXXXXXX..", ".................."]).map((r) => r.replace(/X/g, X).replace(/Y/g, Y));
// The bread, 18 × 7: 0 three ropes of dough, 1 plaited, 2 risen, 3 baked golden, 4 baked with a red egg set in one end.
const BREAD = [
  ["..................", "..................", ".cccccccccccccccc.", "..................", "..cccccccccccccc..", "..................", ".cccccccccccccccc."],
  braid("c", "l", false), braid("c", "l", true), braid("G", "b", true),
  dots(braid("G", "b", true), [[13, 0, "R"], [14, 0, "R"], [12, 1, "R"], [13, 1, "R"], [14, 1, "R"], [15, 1, "R"], [13, 2, "R"], [14, 2, "R"]]),
];
const CLOTH = ["......nnnnnnnnnn......", "...nnnnnnnnnnnnnnnn...", ".nnnnnnnnnnnnnnnnnnnn.", "nnnnnnnnnnnnnnnnnnnnnn", "nnnnnnnnnnnnnnnnnnnnnn", "nnnnnnnnnnnnnnnnnnnnnn", "iiiiiiiiiiiiiiiiiiiiii", "n.n.n.n.n.n.n.n.n.n.n."];
// Candles for the night in a jar, 7 × 10: three, two, one, none left.
const BUNDLE = [3, 2, 1, 0].map((n) => [
  ...Array.from({ length: 7 }, (_, y) => [1, 3, 5].reduce((r, x, i) => (i < n ? r.slice(0, x) + (y ? "W" : "k") + r.slice(x + 1) : r), ".......")),
  ".jjjjj.", ".jjjjj.", "..jjj..",
]);
const SOUP = ["jxxxxj", "jjjjjj", ".jjjj.", "..jj.."];
// Plates, 6 × 3: 0–3 stacked, 4 one plate with a piece of bread.
const PLATE = "jWWWWj";
const PLATES = [...[0, 1, 2, 3].map((n) => [...Array(3 - n).fill("......"), ...Array(n).fill(PLATE)]), ["..GG..", ".GGGG.", PLATE]];
// The roasting pan, 14 × 7: 0 lidded, 1 open on a plain brown roast.
const PAN = [
  ["......aa......", "...aaaaaaaa...", ".aaaaaaaaaaaa.", "kkkkkkkkkkkkkk", "kaaaaaaaaaaaak", ".aaaaaaaaaaaa.", "..aaaaaaaaaa.."],
  ["..............", "..............", "....zzzzzz....", "kzzzzzzzzzzzzk", "kaaaaaaaaaaaak", ".aaaaaaaaaaaa.", "..aaaaaaaaaa.."],
];
const STEAM = [".h..", "h.h.", ".h.h"];
const NOTE = ["..xx.", "..x.x", "..x..", "..x..", "xxx..", "xxx.."];

const snowOf = (frames) => PA(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [false, true].flatMap((c) => {
    const k = c ? `${who}C` : who, f = sheetOf(who, c);
    return [[k, PA(f)], [`${k}Snow`, snowOf(f)]];
  }))),
  bier: PA(BIER_ROWS), bierSnow: snowOf(BIER_ROWS),
  church: PA([...CHURCH, ...CHURCH.map((r) => roofSnow(r, "V", 3))]), flowers: PA([DOOR_FLOWERS]), stand: PA([STANDING]),
  candle: PA(CANDLE), tcandle: PA(TABLE_CANDLE), table: PA([TABLE]), pot: PA([POT]), tray: PA([TRAY]), bowl: PA([BOWL]), bread: PA(BREAD),
  cloth: PA([CLOTH]), bundle: PA(BUNDLE), soup: PA([SOUP]), plates: PA(PLATES), pan: PA(PAN), steam: PA([STEAM], { ring: false }), note: PA([NOTE]),
};
const sprites = lazyArt(ART);
// A sprite's size from its rows, as the art paints it (scale 2, a 1-pixel ring), for
// the card choice before anything is painted.
const artSize = (rows) => ({ w: (rows[0].length + 2) * 2, h: (rows.length + 2) * 2 });
// The eggs (the eggs family's, painted on first use inside play): small, 0 undyed, 1 red.
const EGG_LOOK = { colours: ["#f1ece2", "#a8201a"], pattern: "plain", size: "small" };
const eggs = () => eggArt(EGG_LOOK);
const WHITE = 0, RED = 1;

// ---- the plan (pure; the unit tests pin it down)
const DYE_N = 6;
const dayOf = (ctx) => (ctx.part === "day" ? "sun" : ["sat", "fri", "thu"][Math.min(3, Math.max(1, ctx.daysToDay || 1)) - 1]);
// The scene for a sequence. st: what the date has seen (dyed: eggs in the
// bowl; plait, baked, egged: the bread; taken: candles taken on Saturday;
// dark: windows gone dark; door: the door candle; lit: the light passed;
// home: the flame on the table; first: the first knocking in the night;
// laid: the table laid (1 uncovered, 2 the plates, 3 the pan); winner,
// won: the knocking; open: the pan; served: a plate handed).
// → { day, scene (and opener: played first; the about file's names), now
// (the scene this sequence plays), step }
function plan(ctx, st = {}, bier = BIER) {
  const day = dayOf(ctx), c = cell(ctx);
  if (day === "thu") {
    if (c === 0) return { day, scene: "dough", now: "dough" };
    return { day, scene: "kitchen", now: "kitchen", step: (st.dyed || 0) < DYE_N ? "dye" : !st.egged ? "braid" : "ready" };
  }
  if (day === "fri") { const s = bier && evening(ctx) && !WILD(ctx.family) ? "bier" : "quiet"; return { day, scene: s, now: s }; }
  if (day === "sat") { const s = c === 0 ? "quiet" : evening(ctx) ? "gather" : "candles"; return { day, scene: s, now: s }; }
  if (c === 0) return { day, opener: "light", scene: "tap", now: st.home ? "tap" : "light", step: st.lit ? "home" : "pass" };
  if (c === 1 || c === 2) return { day, opener: "lay", scene: "tap", now: (st.laid || 0) < 3 ? "lay" : "tap" };
  if (c === 3 || c === 4) return { day, opener: "tap", scene: "meal", now: st.won ? "meal" : "tap" };
  return { day, scene: "tidy", now: "tidy" };
}
// What stands on the cards (pure): the table every day, the church on
// Friday, Saturday and in Easter Sunday's small hours (prefer: which of
// the two a single narrow card keeps).
function needs(ctx) {
  const day = dayOf(ctx), church = day === "fri" || day === "sat" || (day === "sun" && cell(ctx) === 0);
  return { table: true, church, prefer: church ? "church" : "table" };
}
// What the table holds (pure), from the day, the time and the marks.
// set: thu (the kitchen), cover (Friday and Saturday: covered), small (the
// night's soup), sun (the day's table).
function tableOf(ctx, st = {}) {
  const day = dayOf(ctx), c = cell(ctx), dyed = Math.min(DYE_N, st.dyed || 0), cracked = Math.min(DYE_N, st.cracked || 0);
  if (day === "thu") return { set: "thu", tray: DYE_N - dyed, bowl: dyed - (st.egged ? 1 : 0), bread: st.egged ? 4 : st.baked ? 3 : st.plait ? 2 : 0, cover: !st.plait };
  if (day === "fri" || day === "sat") return { set: "cover", bundle: day === "sat" ? Math.max(0, 3 - (st.taken || 0)) : -1 };
  if (c === 0) return { set: "small", bowl: DYE_N, cracked, candle: st.home ? 1 : 0 };
  const laid = c === 1 || c === 2 ? st.laid || 0 : 3, eve = c === 5;
  return {
    set: "sun", bowl: DYE_N, cracked, cover: laid < 1, plates: laid < 2 ? 0 : Math.max(0, 3 - (st.served ? 1 : 0) - (eve ? st.cleared || 0 : 0)),
    pan: laid < 3 ? -1 : st.open || eve ? 1 : 0, candle: 1, egg: eve,
  };
}
// What the church shows (pure): f the windows gone dark (0 all lit … 3), flowers at the door, the door candle.
function churchOf(ctx, st = {}) {
  const day = dayOf(ctx), snow = ctx.family === "snow";
  if (day === "fri") return { f: 3, flowers: true, door: 0, snow };
  if (day === "sat") return { f: evening(ctx) ? 0 : 3, flowers: false, door: 0, snow };
  return { f: Math.min(3, st.dark || 0), flowers: false, door: st.door ? 1 : 0, snow, cup: candleLook(ctx).cup };
}
// A candle in this weather (pure): in a paper cup in the rain and while
// the cards are wet after it; its flame leaning in the wind (never out).
const candleLook = (ctx) => ({ cup: ctx.family === "rain" || ctx.family === "storm" || (ctx.wet || 0) > 0, lean: windOf(ctx) >= 2 });
// Where the things stand (pure): the table on the widest card of 180 px or
// more (else the first), the church in the top-right corner of another
// card (room first); on a single card both when it is 240 px wide or more,
// else only the one need.prefer names.
function layout(cards, need) {
  if (!cards.length) return { table: null, church: null };
  const t = blankFirst(cards.filter((c) => c.width >= 180).sort((a, b) => b.width - a.width), { w: artSize(TABLE).w, up: artSize(TABLE).h - 2 })[0] || cards[0];
  const o = blankFirst(cards.filter((c) => c.el !== t.el).sort((a, b) => (b.room >= 64) - (a.room >= 64) || a.top - b.top || a.left - b.left), { w: artSize(CHURCH_BASE).w, up: artSize(CHURCH_BASE).h - 2 })[0];
  if (!need.church) return { table: { el: t.el, zone: "centre-top" }, church: null };
  if (o) return { table: { el: t.el, zone: "centre-top" }, church: { el: o.el, zone: "top-right" } };
  if (t.width >= 240) return { table: { el: t.el, zone: "top-left" }, church: { el: t.el, zone: "top-right" } };
  return need.prefer === "church" ? { table: null, church: { el: t.el, zone: "top-right" } } : { table: { el: t.el, zone: "centre-top" }, church: null };
}

// ---- the things on the cards
const TB = { w: 132, h: 66 }, CH = { w: 92, h: 60 }, DOOR_X = 26;
// Where the things go on the table (art columns), per set.
const AX = {
  thu: { pot: 1, tray: 12, bread: 27, bowl: 47 }, cover: { bread: 3, bowl: 28, cloths: [1, 23], bundle: 52 },
  small: { bowl: 1, soups: [16, 24, 32], bread: 40, candle: 59 }, sun: { bread: 1, bowl: 20, cloths: [-1, 15], plates: 33, pan: 40, egg: 55, candle: 59 },
};
const HEAP = [[1, 0], [4, 0], [7, 0], [2.5, -3], [5.5, -3]];
function tableHtml(d) {
  const S = sprites(), E = eggs(), TY = TB.h - S.table.h, A = AX[d.set];
  const at = (sp, f, ax, attrs) => frameHtml(sp, f, ax * 2, TY + 4 - sp.h, { attrs });
  const heap = (ax, n, f, cracked) => {
    const top = TY + 4 - S.bowl.h;
    return HEAP.slice(0, n).map(([x, y], i) => frameHtml(E, eggFrame(E, f, i < cracked ? "cracked" : "whole"), ax * 2 + x * 2, top - 8 + y * 2)).join("");
  };
  let h = frameHtml(S.table, 0, 0, TY, { attrs: 'data-pa="table"' });
  if (d.set === "thu") {
    h += at(S.pot, 0, A.pot, 'data-pa="pot"');
    if (d.tray > 0) h += [...Array(Math.min(DYE_N, d.tray))].map((_, i) => frameHtml(E, eggFrame(E, WHITE), A.tray * 2 + 4 + (i % 3) * 8, TY + 4 - S.tray.h - 8 - (i < 3 ? 4 : 0))).join("");
    h += at(S.tray, 0, A.tray);
    if (d.bread >= 0) h += at(S.bread, d.bread, A.bread, `data-pa="bread" data-frame="${d.bread}"`);
    if (d.cover) h += at(S.cloth, 0, A.bread - 2, 'data-pa="cloth"');
    h += heap(A.bowl, Math.max(0, d.bowl), RED, 0) + at(S.bowl, 0, A.bowl, `data-pa="bowl" data-n="${d.bowl}"`);
  } else if (d.set === "cover") {
    h += at(S.bread, 4, A.bread) + heap(A.bowl, DYE_N, RED, 0) + at(S.bowl, 0, A.bowl) + A.cloths.map((x) => at(S.cloth, 0, x, 'data-pa="cloth"')).join("");
    if (d.bundle >= 0) h += at(S.bundle, 3 - d.bundle, A.bundle, `data-pa="bundle" data-n="${d.bundle}"`);
  } else if (d.set === "small") {
    h += heap(A.bowl, d.bowl, RED, d.cracked) + at(S.bowl, 0, A.bowl, `data-pa="bowl" data-cracked="${d.cracked}"`) + A.soups.map((x) => at(S.soup, 0, x, 'data-pa="soup"')).join("") + at(S.bread, 4, A.bread);
    if (d.candle) h += candleHtml(TY, A.candle);
  } else {
    h += at(S.bread, 4, A.bread) + heap(A.bowl, d.bowl, RED, d.cracked) + at(S.bowl, 0, A.bowl, `data-pa="bowl" data-cracked="${d.cracked}"`);
    if (d.cover) h += A.cloths.map((x) => at(S.cloth, 0, x, 'data-pa="cloth"')).join("");
    if (d.plates > 0) h += at(S.plates, d.plates, A.plates, `data-pa="plates" data-n="${d.plates}"`);
    if (d.pan >= 0) h += at(S.pan, d.pan, A.pan, `data-pa="pan" data-frame="${d.pan}"`);
    if (d.egg) h += frameHtml(E, eggFrame(E, RED), A.egg * 2, TY + 4 - E.h, { attrs: 'data-pa="whole-egg"' });
    if (d.candle) h += candleHtml(TY, A.candle);
  }
  return h;
}
// The candle on the table in its holder, lit, with its steady glow.
function candleHtml(TY, ax) {
  const sp = sprites().tcandle, x = ax * 2, y = TY + 4 - sp.h;
  return steadyGlowHtml(26, x + 7, y + 4, { opacity: 0.6 }) + frameHtml(sp, 1, x, y, { attrs: 'data-pa="table-candle"' });
}
function churchHtml(d) {
  const S = sprites(), H = CH.h;
  let h = "";
  // the door candle stands right at the church's door side
  if (d.door) h += steadyGlowHtml(26, DOOR_X + 7, H - 32, { opacity: 0.6 }) + frameHtml(S.stand, 0, DOOR_X, H - S.stand.h) + frameHtml(S.candle, d.cup ? 4 : 1, DOOR_X, H - 36, { attrs: 'data-pa="door-candle"' });
  if (d.flowers) h += frameHtml(S.flowers, 0, 24, H - S.flowers.h, { attrs: 'data-pa="door-flowers"' });
  return h + frameHtml(S.church, d.f + (d.snow ? 4 : 0), 40, H - S.church.h, { attrs: `data-pa="church" data-dark="${d.f}"` });
}
// The table and the church for this sequence (made once per window, set to the plan's state).
function scenery(run, ctx, D) {
  const W = run.pa, need = needs(ctx), at = layout(DECOR.forDecor(run.owner), need);
  const put = (key, spec, data) => {
    const d = propLive(W[key]);
    if (d) {
      if (Object.keys(data).some((k) => d.data[k] !== data[k])) { Object.assign(d.data, data); DECOR.redraw(d); }
      return d;
    }
    const where = at[key];
    if (!where) return null;
    return (W[key] = run.decorate({
      ...spec, zone: where.zone, at: 0.5, inset: 10, sink: 2, data: { el: where.el, ...data },
      pick: (cards, dd) => cards.filter((k) => k.el === dd.data.el), grow: (box) => fadeIn(box, 900), leave: fadeOut,
    }));
  };
  put("table", { id: "table", w: TB.w, h: TB.h, draw: (box) => { box.el.innerHTML = tableHtml(box.data); } }, tableOf(ctx, D.st));
  if (need.church) put("church", { id: "church", w: CH.w, h: CH.h, keep: () => needs(run.ctx()).church, draw: (box) => { box.el.innerHTML = churchHtml(box.data); } }, churchOf(ctx, D.st));
}
const tableSet = (run, data) => propSet(run, run.pa.table, data, false);
// Slow steam over the soup or the pot, inside the table's box.
function steamUp(run, axs) {
  const d = propLive(run.pa.table), box = d && firstBox(d), S = sprites();
  if (!box) return;
  const ax = axs[Math.floor(Math.random() * axs.length)];
  rise(run, box.el, S.steam, (ax + 3) * 2, TB.h - S.table.h - 8, { up: 10, ms: 2200 });
}

// ---- the people
const FIT = { adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 }, girl: { umbrella: [2, -18], mouth: [5, 8], glow: 70 } };
// A candle in a hand: the unlit candle, the lit one over it (faded in,
// never out) and its steady glow; set where a hand is for a pose.
function candleOn(run, el, kind, o) {
  const sp = sprites().candle, base = o.cup ? 3 : 0;
  const stick = wearFrame(el, sp, 0, 0, "candle", base), flame = wearFrame(el, sp, 0, 0, "flame", base + (o.lean ? 2 : 1));
  el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(22, 0, 0, { attrs: 'data-look="candle-light"' }));
  const glow = el.fl.firstElementChild, GLOW = 0.7;
  const c = {
    lit: !!o.lit,
    place(pose) {
      const [hx, hy] = HAND[kind][pose], x = (hx - 2) * 2, y = (hy - 6) * 2;
      for (const b of [stick, flame]) Object.assign(b.style, { left: `${x}px`, top: `${y}px` });
      Object.assign(glow.style, { left: `${x - 4}px`, top: `${y - 7}px` });
    },
    light(ms = 600) {
      if (c.lit) return;
      c.lit = true;
      run.fx(flame, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, fill: "forwards" });
      run.fx(glow, [{ opacity: 0 }, { opacity: GLOW }], { duration: ms, fill: "forwards" });
    },
    lean(v) { setFrame(flame, sp, base + (v ? 2 : 1)); },
    remove() { stick.remove(); flame.remove(); glow.remove(); },
  };
  flame.style.opacity = c.lit ? "1" : "0";
  glow.style.opacity = c.lit ? `${GLOW}` : "0";
  c.place("carry");
  return c;
}
// A thing in a hand (an egg, a plate, the bread, the pan): grip, its art px held.
function pin(m, sp, f, look, grip) {
  const box = wearFrame(m.a.el, sp, 0, 0, look, f), it = { sp, box, grip };
  it.place = (pose) => { const [hx, hy] = HAND[m.kind][pose]; Object.assign(box.style, { left: `${(hx - grip[0]) * 2}px`, top: `${(hy - grip[1]) * 2}px` }); };
  it.place("hold");
  return it;
}
const EGG_GRIP = [1, 3];
// One of the cast: o.candle (with a candle: lit, cup, lean), o.bow (a bowed walk), o.from (the side it comes from).
function member(C, run, look, who, o = {}) {
  const S = sprites(), kind = kindOf(who), key = o.candle ? `${who}C` : who, m = { who, kind, from: o.from || -1 };
  m.a = C.actor(S[key], NAME[who], {
    speed: o.speed, cycle: o.cycle,
    dress: (el) => {
      const f = FIT[kind];
      LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: S[`${key}Snow`] }, mouth: f.mouth, ...(o.candle ? {} : { glow: f.glow }) });
      if (o.candle) m.candle = candleOn(run, el, kind, o.candle);
    },
  });
  if (o.candle) m.a.carry = o.bow ? BOW_CARRY : CARRY;
  return m;
}
const boxOf = (d) => (propLive(d) ? firstBox(d) : null);
const sideOf = (run) => (run.paSeq % 2 ? 1 : -1);
const fadeAway = (C, a, ms = 700) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], ms);
const fadeInAt = (C, a, x, y, d, ms = 700) => { C.place(a, x, y, d); C.pose(a, STAND, d); return C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], ms); };
const cardOf = (run, el, h) => DECOR.forPass(run.owner).find((k) => k.el === el && k.room >= h);

// A scene at the table, indoors: cast [{ who, from (the side it comes
// from), x(T) (where it stands), d (its facing there) }] come onto the
// table's card from its ends, beat(C, M, T) plays, and they go off the way
// they came. T: { pos(ax) (viewport x of a table column), L (the leg, or
// null along the bottom edge) }. Without room on the table's card: the
// same poses along the bottom of the screen, out of doors.
async function atTable(run, ctx, cast, beat) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), d = propLive(run.pa.table), box = d && firstBox(d), card = box && cardOf(run, box.card.el, S.elder.h + 6);
  const leg = card ? cardLeg(card, 1, 10) : null;
  return castPass(run, { side: 1, legs: leg ? [leg] : null, speed: 54, stand: STAND }, async (C, legs) => {
    const L = legs ? leg : edgeLeg(1), look = legs ? LOOKS.of(ctx, { indoor: true }) : LOOKS.of(ctx);
    const T = { L: legs ? leg : null, pos: (ax) => (legs ? box.x + (ax + 1) * 2 : innerWidth / 2 + (ax - 32) * 2) };
    const M = cast.map((q) => Object.assign(member(C, run, look, q.who, q), { q }));
    const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
    const ins = await Promise.all(M.map(async (m, i) => {
      // dropped in close beside the table, not at the far ends of a wide card
      const near = legs ? (m.from < 0 ? Math.max(lo, box.x - 30) : Math.min(hi, box.x + box.w + 30)) : null;
      const from = near != null ? near : m.from < 0 ? lo : hi, dir = m.from < 0 ? 1 : -1, x = Math.min(hi, Math.max(lo, m.q.x(T)));
      m.home = from;
      if (!(await C.wait(i * 700))) return false;
      if (legs) { if (!(await C.drop(m.a, L, from, dir))) return false; } else if (!(await fadeInAt(C, m.a, from, L.y, dir, 400))) return false;
      if (!(await C.walk(m.a, T.L, x))) return false;
      C.pose(m.a, STAND, m.q.d || dir);
      return true;
    }));
    if (!ins.every(Boolean) || !(await beat(C, M, T))) return;
    await Promise.all(M.map(async (m, i) => {
      if (!(await C.wait(i * 400)) || !(await C.walk(m.a, T.L, m.home))) return false;
      return legs ? C.exit(m.a, m.from < 0 ? -1 : 1) : fadeAway(C, m.a, 400);
    }));
  });
}
// Step to a table column so the hand is over it, and reach.
async function reachTo(C, T, m, ax, hold = 600) {
  const x = T.pos(ax), dir = x >= m.a.x ? 1 : -1, to = x - 10 * dir;
  if (Math.abs(to - m.a.x) > 3 && !(await C.walk(m.a, T.L, to))) return false;
  C.pose(m.a, REACH, dir);
  return C.wait(hold);
}
const stand = (C, m, d) => { C.pose(m.a, STAND, d); return true; };

// Walkers over the cards, out of doors, one behind the other: list [{ who,
// candle }]; o.to (a card element) with o.stop { x() (viewport px, or
// null), beat(C, m), indoor } for the first; o.look (changes to the look:
// Friday's walker never hurries or slips), o.slip (the one slip on ice),
// o.speed. Without cards: along the bottom edge.
async function cross(run, ctx, list, o = {}) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = { ...LOOKS.of(ctx), ...(o.look || {}) }, side = o.side || sideOf(run), k = look.hurry ? LOOKS.HURRY : 1, room = S.elder.h + 8;
  const R = o.to ? routeToCard(run, o.to, side, { whole: true, room }) : null;
  const legs = R ? R.legs : routeVia(run, { side, max: 3, room });
  const speed = (o.speed || 46) * k;
  return castPass(run, { side, legs, speed, cycle: 560 / k, stand: STAND }, async (C, L) => {
    const M = list.map((q) => member(C, run, look, q.who, { candle: q.candle, speed }));
    if (!L) return Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, side, 9000))));
    let slipped = !(o.slip && look.slip);
    const slip = (m) => !slipped && !(m.candle && m.candle.lit) && (slipped = true);
    return Promise.all(M.map(async (m, i) => {
      if (!(await C.wait(i * 800))) return false;
      if (i === 0 && o.stop && R) {
        const x = o.stop.x(L[R.k]);
        if (x != null) {
          if (!(await walkRoute(C, L, m, R.k, x, { speed, slip }))) return false;
          const ok = await (o.stop.indoor ? LOOKS.within([m.a.el], () => o.stop.beat(C, m)) : o.stop.beat(C, m));
          if (!ok) return false;
        }
      }
      return walkOff(C, L, m, { speed, slip });
    }));
  });
}

// ---- the scenes
// Quiet: the things stand, nobody comes (Saturday's small hours).
async function still(run) { await run.sleep(9000); }
// Holy Thursday's small hours: the elder lifts the cloth off the dough, looks, lays it back.
async function dough(run, ctx) {
  const A = AX.thu;
  await atTable(run, ctx, [{ who: "elder", from: -1, x: (T) => T.pos(A.bread + 9) - 10 }], async (C, [e], T) => {
    if (!(await reachTo(C, T, e, A.bread + 9, 700))) return false;
    tableSet(run, { cover: false });
    stand(C, e, 1);
    if (!(await C.wait(1800))) return false;
    C.pose(e.a, REACH, 1);
    if (!(await C.wait(500))) return false;
    tableSet(run, { cover: true });
    stand(C, e, 1);
    return C.wait(900);
  });
  await run.sleep(1200);
}
// Holy Thursday: the eggs dyed, the braid, a last look.
async function kitchen(run, ctx, p, D) {
  const A = AX.thu, E = eggs();
  if (p.step === "dye") {
    // white eggs from the tray, dipped in the pot, lifted out red into the bowl: the elder two, the girl one
    run.pa.carry = 0;
    const shown = () => ({ tray: DYE_N - (D.st.dyed || 0) - run.pa.carry, bowl: D.st.dyed || 0 });
    const one = async (C, T, m) => {
      if ((D.st.dyed || 0) + run.pa.carry >= DYE_N) return true;
      if (!(await reachTo(C, T, m, A.tray + 7, 500))) return false;
      run.pa.carry++;
      tableSet(run, shown());
      const egg = pin(m, E, eggFrame(E, WHITE), "egg", EGG_GRIP);
      egg.place("reach");
      if (!(await C.wait(400))) return false;
      egg.place("hold");
      if (!(await reachTo(C, T, m, A.pot + 5, 300))) return false;
      egg.box.style.opacity = "0";
      steamUp(run, [A.pot + 2]);
      if (!(await C.wait(1300))) return false;
      setFrame(egg.box, E, eggFrame(E, RED));
      egg.box.style.opacity = "1";
      if (!(await C.wait(400))) return false;
      egg.place("hold");
      if (!(await reachTo(C, T, m, A.bowl + 6, 400))) return false;
      egg.box.remove();
      run.pa.carry--;
      diaryMark(D, "dyed", Math.min(DYE_N, (D.st.dyed || 0) + 1));
      tableSet(run, shown());
      return C.wait(300);
    };
    await atTable(run, ctx, [{ who: "elder", from: -1, x: (T) => T.pos(A.tray + 7) - 10 }, { who: "girl", from: -1, x: (T) => T.pos(A.pot) - 22 }], async (C, [e, g], T) => {
      for (let n = 0; n < 2; n++) if (!(await one(C, T, e))) return false;
      if (!(await C.walk(e.a, T.L, T.pos(A.bowl + 6) + 12))) return false;
      stand(C, e, -1);
      if (!(await one(C, T, g))) return false;
      stand(C, g, 1);
      return C.wait(900);
    });
    run.pa.carry = 0;
  } else if (p.step === "braid" && !D.st.plait) {
    // the three ropes plaited by the elder and the girl, the loaf rising
    const mid = A.bread + 9;
    await atTable(run, ctx, [{ who: "elder", from: -1, x: (T) => T.pos(mid) - 14, d: 1 }, { who: "girl", from: 1, x: (T) => T.pos(mid) + 14, d: -1 }], async (C, [e, g], T) => {
      C.pose(e.a, REACH, 1);
      if (!(await C.wait(600))) return false;
      tableSet(run, { cover: false });
      for (let n = 0; n < 3; n++) {
        C.pose(e.a, n % 2 ? STAND : REACH, 1); C.pose(g.a, n % 2 ? REACH : STAND, -1);
        if (!(await C.wait(650))) return false;
      }
      diaryMark(D, "plait");
      propSet(run, run.pa.table, { bread: 1, cover: false });
      stand(C, e, 1); stand(C, g, -1);
      if (!(await C.wait(1600))) return false;
      propSet(run, run.pa.table, { bread: 2 });
      return C.wait(1400);
    });
  } else if (p.step === "braid") {
    // the loaf carried off and brought back golden; the elder sets a red egg in it
    const mid = A.bread + 9;
    await atTable(run, ctx, [{ who: "man", from: 1, x: (T) => T.pos(mid) + 10, d: -1 }, { who: "elder", from: -1, x: (T) => T.pos(A.pot) - 12, d: 1 }], async (C, [mn, e], T) => {
      if (!D.st.baked) {
        if (!(await reachTo(C, T, mn, mid, 500))) return false;
        tableSet(run, { bread: -1 });
        const loaf = pin(mn, sprites().bread, 2, "bread", [6, 5]);
        stand(C, mn, 1);
        const back = mn.a.x, end = Math.max(T.L ? T.L.x0 : -24, T.L ? T.L.x1 : innerWidth + 24);
        if (!(await C.walk(mn.a, T.L, Math.min(end, back + 60))) || !(await fadeAway(C, mn.a, 600))) return false;
        if (!(await C.wait(2200))) return false;
        setFrame(loaf.box, sprites().bread, 3);
        if (!(await C.move(mn.a.el, [{ ...C.at(mn.a, mn.a.x, mn.a.y), opacity: 0 }, { ...C.at(mn.a, mn.a.x, mn.a.y), opacity: 1 }], 600))) return false;
        if (!(await reachTo(C, T, mn, mid, 400))) return false;
        loaf.box.remove();
        diaryMark(D, "baked");
        tableSet(run, { bread: 3 });
        stand(C, mn, -1);
      }
      if (!(await reachTo(C, T, e, A.bowl + 6, 500))) return false;
      tableSet(run, { bowl: (D.st.dyed || 0) - 1 });
      const egg = pin(e, E, eggFrame(E, RED), "egg", EGG_GRIP);
      if (!(await reachTo(C, T, e, A.bread + 14, 600))) return false;
      egg.box.remove();
      diaryMark(D, "egged");
      propSet(run, run.pa.table, { bread: 4 });
      stand(C, e, -1);
      return C.wait(1500);
    });
  } else {
    // ready: the girl looks into the bowl, the elder straightens the runner
    await atTable(run, ctx, [{ who: "girl", from: 1, x: (T) => T.pos(A.bowl + 6) + 10, d: -1 }, { who: "elder", from: -1, x: (T) => T.pos(A.tray + 7) - 10, d: 1 }], async (C, [g, e]) => {
      C.pose(g.a, STOOP, -1); C.pose(e.a, REACH, 1);
      if (!(await C.wait(900))) return false;
      propSet(run, run.pa.table, { tick: !run.pa.table.data.tick });
      stand(C, e, 1);
      if (!(await C.wait(1600))) return false;
      stand(C, g, -1);
      return C.wait(900);
    });
  }
  await run.sleep(1200);
}
// Good Friday: one walker crosses the cards slowly; every second sequence stops at the church, bowed.
async function quiet(run, ctx) {
  const who = ["c3", "c1", "elder", "c2"][Math.floor((run.paSeq - 1) / 2) % 4], cb = boxOf(run.pa.church);
  const stop = run.paSeq % 2 === 0 && cb ? { to: cb.card.el, stop: { x: (G) => { const b = boxOf(run.pa.church); return b && G ? onLeg(G, b.x - 8) : null; }, beat: async (C, m) => { C.pose(m.a, BOW, 1); return (await C.wait(2200)) && stand(C, m, 1) && C.wait(400); } } } : {};
  await cross(run, ctx, [{ who }], { ...stop, speed: 40, look: { hurry: false, slip: false } });
  await run.sleep(1500);
}
// Good Friday evening: the bier fades in at the church end of a wide card,
// walks it slowly with candles behind it and fades out. It never jumps: on
// a halt it is hidden at once (no hop).
async function bier(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), cl = candleLook(ctx), cb = boxOf(run.pa.church);
  const cards = DECOR.forPass(run.owner).filter((k) => k.room >= S.bier.h + 4);
  const own = cb && cards.find((k) => k.el === cb.card.el && k.width >= 200), card = own || blankFirst(cards.slice().sort((a, b) => b.width - a.width), { w: S.bier.w, up: S.bier.h - 2 })[0];
  const side = own ? (cb.x + cb.w / 2 > (own.l + own.r) / 2 ? -1 : 1) : sideOf(run), L = card ? cardLeg(card, side, 12) : null;
  const n = innerWidth < 600 ? 2 : 3, hide = (C) => C.actors.forEach((a) => { a.el.style.opacity = "0"; });
  await castPass(run, { side, legs: L ? [L] : null, speed: 22, cycle: 1100, stand: STAND, halt: hide }, async (C, legs) => {
    const b = C.actor(S.bier, "bier", { cycle: 1200, dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.bierSnow } }) });
    const F = ["c3", "c1", "elder"].slice(0, n).map((who) => member(C, run, look, who, { candle: { lit: true, cup: cl.cup, lean: cl.lean }, bow: true, cycle: 1100 }));
    if (!legs) return Promise.all([b, ...F.map((m) => m.a)].map((a, i) => C.wait(i * 2600).then((ok) => ok && C.stroll(a, side, 15000))));
    const G = legs[0], dir = legDir(G), ms = (Math.abs(G.x1 - G.x0) / 22) * 1000;
    const walkIt = async (a, wait, back) => {
      if (!(await C.wait(wait)) || !(await fadeInAt(C, a, G.x0, G.y, dir, 1000))) return false;
      C.pose(a, -1, dir);
      if (!(await C.walk(a, G, G.x1 - dir * back))) return false;
      return fadeAway(C, a, 1200);
    };
    const lead = S.bier.w / 2 + 18;
    return Promise.all([walkIt(b, 0, 0), ...F.map((m, i) => walkIt(m.a, ((lead + i * 26) / 22) * 1000, lead + i * 26))]).then((r) => r.every(Boolean) && ms > 0);
  });
  await run.sleep(6000);
}
// Holy Saturday by day: one of the family takes a thin candle from the
// table and walks off with it unlit; after the third, a neighbour passes with one.
async function candles(run, ctx, p, D) {
  const taken = D.st.taken || 0, cl = candleLook(ctx), tb = boxOf(run.pa.table);
  if (taken >= 3 || !tb) {
    if (taken < 3) diaryMark(D, "taken", taken + 1);
    await cross(run, ctx, [{ who: ["c1", "c2"][run.paSeq % 2], candle: { lit: false, cup: cl.cup } }], { slip: true });
    return run.sleep(1500);
  }
  const who = ["elder", "man", "girl"][taken], A = AX.cover;
  await cross(run, ctx, [{ who }], {
    to: tb.card.el, slip: true,
    stop: {
      indoor: true,
      x: (G) => { const b = boxOf(run.pa.table); return b && G ? onLeg(G, b.x + (A.bundle + 4) * 2 - 10 * legDir(G)) : null; },
      beat: async (C, m) => {
        C.pose(m.a, REACH);
        if (!(await C.wait(700))) return false;
        diaryMark(D, "taken", taken + 1);
        tableSet(run, { bundle: 2 - taken });
        C.swap(m.a, sprites()[`${who}C`]);
        m.a.carry = CARRY;
        m.candle = candleOn(run, m.a.el, m.kind, { lit: false, cup: cl.cup });
        C.pose(m.a, STAND);
        return C.wait(700);
      },
    },
  });
  await run.sleep(1500);
}
// The crowd at the church door: standing places, the nearest by the door.
const crowdOf = (n) => ["elder", "c1", "girl", "c2", "man"].slice(0, n);
function churchLeg(run) {
  const d = propLive(run.pa.church), box = d && firstBox(d), card = box && cardOf(run, box.card.el, sprites().elder.h + 8);
  return card ? { box, card, L: cardLeg(card, 1, 12) } : null;
}
// Holy Saturday evening: the church lit; people come to its door with their candles unlit and go in.
async function gather(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), cl = candleLook(ctx), K = churchLeg(run), who = crowdOf(innerWidth < 600 ? 2 : 3);
  const side = K ? -1 : sideOf(run), R = K ? routeToCard(run, K.card.el, 1, { room: S.elder.h + 8 }) : null;
  await castPass(run, { side: R ? 1 : side, legs: R ? R.legs : null, speed: 42, stand: STAND }, async (C, legs) => {
    const M = who.map((w) => member(C, run, look, w, { candle: { lit: false, cup: cl.cup } }));
    if (!legs) return Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, side, 9000))));
    const door = K.box.x + 51, G = legs[R.k];
    const r = await Promise.all(M.map(async (m, i) => (await C.wait(i * 900)) && (await walkRoute(C, legs, m, R.k, onLeg(G, door - 16 - i * 24), {})) && stand(C, m, 1)));
    if (!r.every(Boolean) || !(await C.wait(3000))) return;
    for (const m of M) {
      if (!(await C.walk(m.a, G, onLeg(G, door))) || !(await fadeAway(C, m.a, 800))) return;
    }
  });
  await run.sleep(1500);
}
// Easter Sunday's small hours: the light. pass: the windows go dark one by
// one, the candle at the door shows lit with nobody behind it, the nearest
// lights hers from it and turns to light the next, down the crowd; two
// notes of the hymn rise; they go with their flames. home: the family
// walks home with theirs, cupped, and the elder sets hers on the table.
async function light(run, ctx, p, D) {
  if (p.step === "home") return walkHome(run, ctx, D);
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), cl = candleLook(ctx), K = churchLeg(run), ch = propLive(run.pa.church);
  const who = crowdOf(innerWidth < 600 ? 3 : 5);
  await castPass(run, { side: 1, legs: K ? [K.L] : null, speed: 40, stand: STAND }, async (C, legs) => {
    const L = legs ? K.L : edgeLeg(1), door = legs ? K.box.x + DOOR_X + 7 : innerWidth / 2 + 60, lo = Math.min(L.x0, L.x1);
    const xs = who.map((_, i) => door - 14 - i * 26).filter((x, i) => i < 2 || x >= lo);
    const M = xs.map((x, i) => member(C, run, look, who[i], { candle: { lit: !legs && i === 0, cup: cl.cup, lean: cl.lean } }));
    const X = { C, L };
    for (const [i, m] of M.entries()) { if (!(await C.wait(i ? 250 : 0))) return; await routeStepIn(X, m.a, xs[i], 1, 700); }
    if (legs && ch) {
      for (let k = (D.st.dark || 0) + 1; k <= 3; k++) {
        if (!(await fadeFrame(run, ch, k, 2200)) || C.halted) return;
        diaryMark(D, "dark", k);
      }
      if (!(await C.wait(600))) return;
      await fadeFrame(run, ch, 1, 600, "door");
      diaryMark(D, "door");
      if (!(await C.wait(700))) return;
      // the nearest lights hers from the door candle
      C.pose(M[0].a, REACH, 1); M[0].candle.place("reach");
      if (!(await C.wait(700))) return;
      M[0].candle.light();
      if (!(await C.wait(600))) return;
      C.pose(M[0].a, STAND, 1); M[0].candle.place("carry");
    }
    for (let i = 1; i < M.length; i++) {
      const g = M[i - 1];
      C.pose(g.a, REACH, -1); g.candle.place("reach");
      if (!(await C.wait(700))) return;
      M[i].candle.light();
      if (!(await C.wait(500))) return;
      C.pose(g.a, STAND, 1); g.candle.place("carry");
    }
    diaryMark(D, "lit");
    const box = ch && firstBox(ch);
    for (const [k, m] of [M[1], M[M.length - 1]].entries()) {
      if (box && legs) rise(run, box.el, S.note, m.a.x - box.x, CH.h - 30, { up: 14, ms: 2000, delay: k * 700 });
    }
    if (!(await C.wait(4000))) return;
    await Promise.all(M.map(async (m, i) => (await C.wait(i * 300)) && (await C.walk(m.a, legs ? L : null, onLeg(L, m.a.x - 36))) && fadeAway(C, m.a, 800)));
  });
  await run.sleep(1500);
}
// The walk home with the flame, a hand cupped round it, from the church's
// side to the table's card; in the wind leftwards, into it, flames leaning,
// slower, with one stop on the way where they turn their backs to it.
async function walkHome(run, ctx, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), cl = candleLook(ctx), wind = cl.lean, k = (look.hurry ? LOOKS.HURRY : 1) * (wind ? 0.8 : 1);
  const tb = boxOf(run.pa.table), cb = boxOf(run.pa.church), room = S.elder.h + 8;
  const side = wind ? -1 : cb && tb && cb.card.el !== tb.card.el && cb.card.left < tb.card.left ? 1 : -1;
  let legs = null, kk = 0;
  if (tb) {
    const want = new Set([tb.card.el]), all = routeVia(run, { side, max: 3, room, want, ...(wind || !cb ? {} : { start: cb.card.el }) });
    kk = legOnCard(all, tb.card.el);
    const tc = cardOf(run, tb.card.el, room);
    legs = kk >= 0 ? all.slice(0, kk + 1) : tc ? [cardLeg(tc, side, 12)] : all;
    if (kk < 0) kk = tc ? 0 : -1;
  } else { legs = routeVia(run, { side, max: 3, room }); kk = -1; }
  await castPass(run, { side, legs, speed: 40 * k, cycle: 600 / k, stand: STAND }, async (C, L) => {
    const M = ["elder", "man", "girl"].map((w) => member(C, run, look, w, { candle: { lit: true, cup: cl.cup, lean: cl.lean }, speed: 40 * k }));
    if (!L) return Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, side, 10000))));
    const dir = legDir(L[0]);
    const go = async (m, i) => {
      if (!(await C.wait(i * 700))) return false;
      if (wind && L[0]) {
        const L0 = L[0], mid = (L0.x0 + L0.x1) / 2 - dir * i * 24;
        if (!(await walkRoute(C, L, m, 0, mid, {}))) return false;
        C.pose(m.a, STAND, -dir); m.candle.lean(false);
        if (!(await C.wait(1200))) return false;
        m.candle.lean(true);
      }
      if (kk < 0) return walkOff(C, L, m, {});
      const G = L[kk], d = legDir(G), x = onLeg(G, tb.x + (AX.small.candle + 3) * 2 - 10 * d - d * i * 24);
      return (await walkRoute(C, L, m, kk, x, {})) && stand(C, m, d);
    };
    const r = await Promise.all(M.map(go));
    if (!r.every(Boolean) || kk < 0) return;
    const e = M[0], ok = await LOOKS.within(M.map((m) => m.a.el), async () => {
      C.pose(e.a, REACH); e.candle.place("reach");
      if (!(await C.wait(800))) return false;
      e.candle.remove();
      diaryMark(D, "home");
      tableSet(run, { candle: 1 });
      C.pose(e.a, STAND);
      return C.wait(1500);
    });
    if (!ok) return;
    await Promise.all(M.map((m, i) => C.wait(i * 500).then((go2) => go2 && walkOff(C, L, m, {}))));
  });
  await run.sleep(1500);
}
// The egg knocking (tsougrisma) at the table: the elder and the man each
// hold a red egg in the fist, the elder knocks first, one cracks; the
// winner turns to the girl and knocks again; the one whose egg is whole
// lifts it. In the small hours over the bowls of soup, by the candle.
async function tap(run, ctx, p, D) {
  const small = cell(ctx) === 0, E = eggs(), win = D.st.winner || (Math.random() < 0.5 ? "elder" : "man"), wd = win === "elder" ? -1 : 1, mid = 32;
  if (small && D.st.first && run.paSeq % 2 === 0) {
    // the neighbours pass with their flames on the way home
    const cl = candleLook(ctx);
    await cross(run, ctx, [{ who: "c1", candle: { lit: true, cup: cl.cup, lean: cl.lean } }, { who: "c2", candle: { lit: true, cup: cl.cup, lean: cl.lean } }], { speed: 40 });
    return run.sleep(1500);
  }
  let puffing = small;
  const steam = () => { if (!puffing || run.dead) return; steamUp(run, AX.small.soups); run.later(1400, steam); };
  steam();
  await atTable(run, ctx, [
    { who: "elder", from: -1, x: (T) => T.pos(mid) - 14, d: 1 }, { who: "man", from: 1, x: (T) => T.pos(mid) + 14, d: -1 },
    { who: "girl", from: wd, x: (T) => T.pos(mid) + wd * 42, d: -wd },
  ], async (C, [e, mn, g], T) => {
    const W = win === "elder" ? e : mn, Lo = W === e ? mn : e;
    const hold = (m, d) => { const it = pin(m, E, eggFrame(E, RED), "egg", EGG_GRIP); C.pose(m.a, REACH, d); it.place("reach"); return it; };
    const knock = async (a, b) => {
      for (let n = 0; n < 3; n++) {
        run.fx(a.box, [{ transform: "translateX(0)" }, { transform: "translateX(3px)", offset: 0.5 }, { transform: "translateX(0)" }], { duration: 320 });
        if (!(await C.wait(480))) return false;
      }
      setFrame(b.box, E, eggFrame(E, RED, "cracked"));
      run.fx(b.box, [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.85)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 360 });
      return C.wait(900);
    };
    const ee = hold(e, 1), me = hold(mn, -1);
    if (!(await C.wait(600)) || !(await knock(ee, W === e ? me : ee))) return false;
    diaryMark(D, "winner", win);
    if (small) diaryMark(D, "first");
    const we = W === e ? ee : me, le = W === e ? me : ee;
    C.pose(Lo.a, STAND); le.place("hold");
    C.pose(W.a, REACH, wd); we.place("reach");
    const ge = hold(g, -wd);
    if (!(await C.wait(600)) || !(await knock(we, ge))) return false;
    C.pose(g.a, STAND); ge.place("hold");
    C.pose(W.a, LIFT.adult, -wd); we.place("lift");
    diaryMark(D, "won");
    if (!(await C.wait(1600))) return false;
    for (const it of [le, ge]) it.box.remove();
    diaryMark(D, "cracked", Math.min(DYE_N, (D.st.cracked || 0) + 2));
    tableSet(run, { cracked: D.st.cracked });
    C.pose(W.a, STAND); we.place("hold");
    return C.wait(900);
  });
  puffing = false;
  await run.sleep(1200);
}
// Easter Sunday morning: the elder uncovers the bread and the eggs, the girl sets the plates, the man brings the lidded pan.
async function lay(run, ctx, p, D) {
  const A = AX.sun, mark = (n) => { if ((D.st.laid || 0) < n) diaryMark(D, "laid", n); };
  await atTable(run, ctx, [
    { who: "elder", from: -1, x: (T) => T.pos(A.bread + 6) - 10, d: 1 }, { who: "girl", from: -1, x: (T) => T.pos(A.bread) - 22, d: 1 }, { who: "man", from: 1, x: (T) => T.pos(A.pan + 7) + 24, d: -1 },
  ], async (C, [e, g, mn], T) => {
    if ((D.st.laid || 0) < 1) {
      if (!(await reachTo(C, T, e, A.bread + 6, 700))) return false;
      mark(1); tableSet(run, { cover: false });
      stand(C, e, 1);
      if (!(await C.wait(500))) return false;
    }
    if (!(await C.walk(e.a, T.L, T.pos(A.bread) - 12))) return false;
    stand(C, e, 1);
    if ((D.st.laid || 0) < 2) {
      const pl = pin(g, sprites().plates, 3, "plates", [3, 2]);
      if (!(await reachTo(C, T, g, A.plates + 3, 700))) return false;
      pl.box.remove();
      mark(2); tableSet(run, { plates: 3 });
      stand(C, g, 1);
    }
    if ((D.st.laid || 0) < 3) {
      const pan = pin(mn, sprites().pan, 0, "pan", [4, 5]);
      if (!(await reachTo(C, T, mn, A.pan + 7, 700))) return false;
      pan.box.remove();
      mark(3); tableSet(run, { pan: 0 });
      stand(C, mn, -1);
    }
    return C.wait(1400);
  });
  await run.sleep(1200);
}
// Easter Sunday afternoon, once an egg has won: the pan opened, the elder hands the girl a plate with bread.
async function meal(run, ctx, p, D) {
  const A = AX.sun;
  await atTable(run, ctx, [
    { who: "man", from: 1, x: (T) => T.pos(A.pan + 7) + 10, d: -1 }, { who: "elder", from: -1, x: (T) => T.pos(A.plates + 3) - 10, d: 1 }, { who: "girl", from: -1, x: (T) => T.pos(A.plates + 3) - 36, d: 1 },
  ], async (C, [mn, e, g], T) => {
    if (!D.st.open) {
      if (!(await reachTo(C, T, mn, A.pan + 7, 700))) return false;
      diaryMark(D, "open"); tableSet(run, { pan: 1 });
      stand(C, mn, -1);
    }
    if (!(await reachTo(C, T, e, A.plates + 3, 600))) return false;
    tableSet(run, { plates: Math.max(0, (propLive(run.pa.table) ? run.pa.table.data.plates : 1) - 1) });
    const pl = pin(e, sprites().plates, 4, "plate", [3, 2]);
    pl.place("reach");
    C.pose(e.a, REACH, -1);
    C.pose(g.a, REACH, 1);
    if (!(await C.wait(900))) return false;
    pl.box.remove();
    pin(g, sprites().plates, 4, "plate", [3, 2]);
    diaryMark(D, "served");
    stand(C, e, -1); stand(C, g, 1);
    return C.wait(2400);
  });
  await run.sleep(1200);
}
// Easter Sunday evening: the man and the girl carry the plates off (the
// date keeps how many: cleared); once none is left they stand and look at
// the candle and the one whole egg that stay on the table.
async function tidy(run, ctx, p, D) {
  const A = AX.sun, left = () => { const d = propLive(run.pa.table); return d ? d.data.plates : 0; };
  if (left() <= 0) {
    await atTable(run, ctx, [{ who: "man", from: 1, x: (T) => T.pos(A.candle) + 14, d: -1 }, { who: "girl", from: -1, x: (T) => T.pos(A.egg) - 12, d: 1 }], async (C, M) => {
      if (!(await C.wait(2600))) return false;
      nod(run, M[1].a);
      return C.wait(1800);
    });
    return run.sleep(1500);
  }
  await atTable(run, ctx, [{ who: "man", from: 1, x: (T) => T.pos(A.plates + 3) + 10, d: -1 }, { who: "girl", from: -1, x: (T) => T.pos(A.plates + 3) - 10, d: 1 }], async (C, M) => {
    for (const m of M) {
      const n = left();
      if (n <= 0) break;
      C.pose(m.a, REACH);
      if (!(await C.wait(700))) return false;
      tableSet(run, { plates: n - 1 });
      diaryMark(D, "cleared", (D.st.cleared || 0) + 1);
      pin(m, sprites().plates, 1, "plate", [3, 2]);
      stand(C, m);
      if (!(await C.wait(500))) return false;
    }
    return C.wait(1200);
  });
  await run.sleep(1500);
}
const SCENES = { dough, kitchen, quiet: (run, ctx, p) => (p.day === "sat" ? still(run) : quiet(run, ctx)), bier, candles, gather, light, tap, lay, meal, tidy };

// ---- one sequence
const paState = (run) => diaryOf(run, "paDate");
async function pascha(run, ctx) {
  run.pa = run.pa || {};
  run.paSeq = (run.paSeq || 0) + 1;
  if (!(await run.settle(1500))) return;
  const D = paState(run), p = plan(ctx, D.st);
  scenery(run, ctx, D);
  await SCENES[p.now](run, ctx, p, D);
}

defineSeason({
  id: "pascha-us",
  name: "Greek Easter",
  since: "0.3.2",
  aka: ["Pascha", "Greek Orthodox Easter"], // other names it is known by in the United States, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["usa"],
  date: DATE.orthodoxEaster(0),
  region: "Greek American communities",
  parts: { lead: { days: 3 }, after: { days: 0 } },
  play: pascha,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the elder", select: '[data-sf-actor="elder"]' },
    decor: { name: "the table", id: "table", min: 1 },
  },
  internals: {
    ART, PA_PAL, PEOPLE, ADULT, ADULT_C, GIRL, GIRL_C, BIER_ROWS, CHURCH, CANDLE, BREAD, PAN, PLATES, BUNDLE, HAND, AX, TB, CH, BIER, DYE_N, EGG_LOOK,
    STAND, REACH, CARRY, BOW, BOW_CARRY, LIFT, STOOP,
    plan, needs, tableOf, churchOf, candleLook, layout, litWindows, dayOf, sprites, paState,
  },
});
} // end of the show's own code
}
