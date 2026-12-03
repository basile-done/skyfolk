// Skyfolk 0.2.3-beta.1, show file "thanksgiving": built from src/seasons/thanksgiving.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.3-beta.1";
export const id = "thanksgiving";
export const helpers = ["spots","trail"];
export default function (K) {
"use strict";
const { DATE, DECOR, LOOKS, PAL, actorNamed, blank, breath, cardPass, cardSpots, castPass, defineSeason, dots, flyby, follow, followTrail, fr, glowHtml, lazyArt, out, puff, px, rise, snowTop, spotFrame, stamp, sweat, upperCards } = K;
{ // the show's own code
// thanksgiving: Thanksgiving, the fourth Thursday of November (lead-up Tue: the family comes home, the car parked with bags on its roof, a plane overhead; Wed: pies cool on the cards while Grandma carries one more; the day: a turkey trot with a live turkey joining in and a plain-shaped parade balloon in the morning, the family table and a game of catch in the afternoon, thanks at dusk, pie at night, the roasting pan carried out in the small hours; after Fri: leftovers and a slow walk, a sandwich raid in the small hours)
//
// The great American family meal (research: s1, s2, s10, s11, s12). Food
// and family only: no Pilgrims, no Native imagery, no buckled hats (the
// Smithsonian's Native museum asks schools not to use them, s12). The
// characters are an ordinary present-day family (original, unnamed):
// a parent in a green sweater, Grandma with a grey bun, a fair-haired kid,
// and runners in race bibs, one in a turkey hat. A live turkey may wander
// through the race and the Friday walk; it is never harmed and never in the
// same scene as the dinner, where the roast is a plain brown shape on a
// platter. Parade balloons are plain shapes (a star, a fish, a turkey): no
// characters, no store names, no text anywhere. No shopping crowds on Friday.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, Tuesday: the family car on a card, bags on its roof; the parent
//     rolls a suitcase over the cards, the kid follows with a covered dish;
//     a plane crosses the sky.
//   lead, Wednesday: pies cool on up to three cards (steam rises from them);
//     the car stays, unloaded; Grandma carries one more pie over the cards.
//   day: dawn and morning, the turkey trot (a finish banner on a card, three
//     runners, every other sequence a turkey running after them) and then a
//     parade balloon drifting across the sky; afternoon, the long table on a
//     card (carved during the sequence) and the parent and the kid playing
//     catch with a football; dusk, the candles lit and each one at the table
//     raises their hands in turn with a little heart; night, Grandma brings
//     the pie and half of it goes; the small hours, Grandma carries the
//     foil-covered roasting pan out early by lantern glow.
//   after, Friday: leftovers on a card and a slow walk (Grandma and the
//     parent, every other sequence the turkey far behind them); the small
//     hours, the kid tiptoes past and the sandwich is gone.
// Weather (weatherOf()): the shared LOOKS on every walker (umbrella, snow,
// glow, sweat, breath, slip, hurry; the runners take no umbrella); pies
// under a checked cloth in rain, storm and snow, steam only when not warm;
// snow on the car's roof; no catch in rain or storm (the kid walks under an
// umbrella instead); the balloon is grounded in a storm and flies lower and
// rocks more in the wind and the rain. The table is indoors: only its
// candles react (lit at dusk, at night and in fog).

// ---- art
const TG_PAL = {
  ...PAL,
  c: "#e07a26", p: "#d9a25a", q: "#6e3d1c", t: "#9a5a2c", x: "#a3213f", m: "#f4ead0", i: "#b9bcc2",
  h: "#3f5f8f", f: "#2f6b4f", j: "#e3b23c", z: "#6b3f25", 1: "#8a4f26", 2: "#c98b4a", 3: "#ead2a2", 4: "#e8913a",
}; // c pumpkin, p crust, q pecan, t roast, x cranberry, m potato, i grey hair, h denim, f sweater, j mustard, z turkey, 1–3 tail bands, 4 balloon orange
// Template capitals → palette letters ({ H: "a", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));
const fit = (rows, w) => rows.map((r) => (r + ".".repeat(w)).slice(0, w));

// Adults, 12 × 17, facing right. H hair, R cap, C top, A sleeve, L hips,
// K legs, B shoes. Front hand at (10, 8), back hand at (2, 9), mouth (9, 4).
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHsssss..", "....ssss....",
  "...CCCCCC...", "..CCCCCCCC..", "..ACCCCCCAs.", "..sCCCCCC...", "...CCCCCC...", "...LLLLLL...",
];
const AD_LEGS = {
  a: ["...LL..LL...", "..KK....KK..", "..KK....KK..", ".KK......KK.", ".BB......BBB"],
  pass: ["....LLLL....", "....KKK.....", "....KKK.....", "....KK......", "....BBB....."],
  b: ["...LL..LL...", "...KK...KK..", "...KK....KK.", "..KK.....KK.", "..BB.....BBB"],
  pass2: ["....LLLL....", ".....KKK....", ".....KK.....", ".....KK.....", ".....BBB...."],
  stand: ["...LL..LL...", "...KK..KK...", "...KK..KK...", "...KK..KK...", "..BBB..BBB.."],
  jump: ["..LL...LL...", ".KK.....KK..", ".BB......BB.", "............", "............"],
  slip: [".LL......LL.", "KK........KK", "KK........KK", "BB........BB", "............"],
};
const AD_ARMS = {
  swing: { 8: "..CCCCCCCAs.", 9: "..sACCCCC..." },
  up: { 6: ".s.CCCCCC.s.", 7: ".ACCCCCCCCA.", 8: "...CCCCCC...", 9: "...CCCCCC..." },
  out: { 8: "sACCCCCCCCAs", 9: "...CCCCCC..." },
};
const AD_HAIR = {
  short: {},
  bun: { 0: ".HH.HHHH....", 1: "HHHHHHHHH...", 2: ".HHHHsssss.." },
  cap: { 0: "....RRRR....", 1: "...RRRRRRRR." },
  // the turkey hat: a brown cap, a banded tail fan at the back, a red snood in front
  turkey: { 0: ".32zzzzz....", 1: "321zzzzzzr..", 2: ".21zHsssss.." },
};
// Kids, 10 × 14, the same letters. Front hand at (8, 7), back hand (2, 8), mouth (7, 3).
const KD_TOP = [
  "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "..HHssss..",
  "...CCCC...", "..CCCCCC..", "..ACCCCAs.", "..sCCCC...", "...LLLL...",
];
const KD_LEGS = {
  a: ["..LL..LL..", ".KK....KK.", ".KK....KK.", ".BB....BBB"],
  pass: ["...LLL....", "...KKK....", "...KK.....", "...BBB...."],
  b: ["..LL..LL..", "..KK...KK.", "..KK...KK.", "..BB...BBB"],
  pass2: ["...LLL....", "....KK....", "....KK....", "....BBB..."],
  stand: ["..LL..LL..", "..KK..KK..", "..KK..KK..", ".BBB..BBB."],
  jump: [".LL...LL..", ".BB....BB.", "..........", ".........."],
  slip: ["LL......LL", "KK......KK", "BB......BB", ".........."],
};
const KD_ARMS = {
  swing: { 7: "..CCCCCAs.", 8: "..sACCC..." },
  up: { 5: ".s.CCCC.s.", 6: ".ACCCCCCA.", 7: "...CCCC...", 8: "...CCCC..." },
  out: { 7: "sACCCCCCAs", 8: "...CCCC..." },
};
// Frames: walk 0–3, jump 4, slip 5, stand 6, arms up 7 (a throw, a catch, a cheer).
const JUMP = 4, STAND = 6, UP = 7;
function person(top, legs, arms, hair, bib) {
  const up = (a) => fr(fr(top, hair || {}), a || {});
  const frames = [
    [...up(), ...legs.a], [...up(arms.swing), ...legs.pass], [...up(), ...legs.b], [...up(arms.swing), ...legs.pass2],
    [...up(arms.up), ...legs.jump], [...up(arms.out), ...legs.slip], [...up(), ...legs.stand], [...up(arms.up), ...legs.stand],
  ];
  // a white race bib with a number on the chest
  return bib ? frames.map((f) => dots(f, [[bib[0], bib[1], "N"], [bib[0] + 1, bib[1], "N"], [bib[0], bib[1] + 1, "N"], [bib[0] + 1, bib[1] + 1, "D"]])) : frames;
}
const adult = (hair, bib) => person(AD_TOP, AD_LEGS, AD_ARMS, AD_HAIR[hair], bib && [5, 8]);
const kid = (bib) => person(KD_TOP, KD_LEGS, KD_ARMS, {}, bib && [4, 7]);
const BIB = { N: "n", D: "k" };
const PEOPLE = {
  parent: [adult("short"), { H: "a", C: "f", A: "f", L: "h", K: "h", B: "k" }],
  grandma: [adult("bun"), { H: "i", C: "x", A: "x", L: "a", K: "a", B: "k" }],
  runner: [adult("cap", true), { H: "k", R: "r", C: "u", A: "s", L: "k", K: "s", B: "n", ...BIB }],
  runnerHat: [adult("turkey", true), { H: "b", C: "c", A: "s", L: "k", K: "s", B: "w", ...BIB }],
  kid: [kid(false), { H: "y", C: "r", A: "r", L: "u", K: "u", B: "n" }],
  kidRunner: [kid(true), { H: "y", C: "e", A: "s", L: "k", K: "s", B: "n", ...BIB }],
};
const peopleFrames = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const KIDS = ["kid", "kidRunner"];

// The live turkey, 14 × 13, facing right: walk 0–3, jump 4, slip 5.
const TK_TOP = [
  "..333.........", ".32223....zz..", "3211123..zzkz.", "321z1123.zzyy.", "321zzz12.zr...",
  ".21zzzzzzzr...", "..1zzzzzzz....", "...zzzzzzz....", "...zzzzzz.....", "....zzzz......",
];
const TK_LEGS = [
  [".....y.y......", "....y...y.....", "...yy...yy...."], [".....yy.......", ".....yy.......", ".....yyy......"],
  [".....y.y......", "......y.y.....", ".....yy.yy...."], [".....yy.......", "......y.......", "......yyy....."],
  ["....y...y.....", "...yy...yy....", ".............."], ["...y.....y....", "..y.......y...", ".yy.......yy.."],
];
const TURKEY = TK_LEGS.map((legs) => [...TK_TOP, ...legs]);

// Things carried (pinned in a hand, one frame each).
const SUITCASE = ["..kk..", ".k..k.", "uuuuuu", "uvvvvu", "uuuuuu", "uvvvvu", "k....k"];
const DISH = ["...kk...", ".gggggg.", "gggggggg", "llllllll", ".llllll."]; // a covered casserole
const PIE_PAN = [".pppppp.", "pccccccp", ".kkkkkk."];
const ROAST_PAN = ["..nnnnn..", ".nwnwnwn.", "kkkkkkkkk", ".kkkkkkk."]; // under foil: nothing seen inside
const FOOTBALL = [[".bbb.", "bnnnb", ".bbb."], ["..bbb", ".bnb.", "bbb.."]];
const HEART = [".r.r.", "rrrrr", ".rrr.", "..r.."];
const STEAM = [".i.", "i..", ".i.", "..i", ".i."];

// The family car parked on a card, 24 × 11: bags on the roof rack or not, snow on its roof or not.
const CAR_BODY = [
  "........uuuuuuuu........", ".......ugggguggggu......", "......ugggggugggggu.....", ".uuuuuuuuuuuuuuuuuuuuuu.",
  "uuuuuuuuuuuuuuuuuuuuuuuy", "kuuuuuuuuuuuuuuuuuuuuuuk", "kuu.kkk.uuuuuuuu.kkk.uuk", "....knk..........knk....",
];
const BAGS = [".........rrr.jjj........", "........rrrrrjjjj.......", "........kkkkkkkkk......."];
const NO_BAGS = ["........................", "........................", "........kkkkkkkkk......."];
const CAR = [
  [...BAGS, ...CAR_BODY],
  [...NO_BAGS, ...CAR_BODY],
  [...fr(BAGS, { 0: ".........nnn.nnn........" }), ...CAR_BODY],
  [...fr(NO_BAGS, { 2: "........nnnnnnnnn......." }), ...fr(CAR_BODY, { 0: "........nnnnnnnn........" })],
];
const CAR_BAGS = 0, CAR_EMPTY = 1, CAR_BAGS_SNOW = 2, CAR_EMPTY_SNOW = 3;

// Pies cooling, 11 × 4: pumpkin, pecan, under a checked cloth.
const PIES = [
  [".ccccccccc.", "pcccccccccp", "ppppppppppp", ".kkkkkkkkk."],
  [".qpqpqpqpq.", "pqqqqqqqqqp", "ppppppppppp", ".kkkkkkkkk."],
  [".rnrnrnrnr.", "rnrnrnrnrnr", "nrnrnrnrnrn", ".kkkkkkkkk."],
];
const PUMPKIN = 0, PECAN = 1, COVERED = 2;

// The finish banner, 30 × 14: two posts, a black-and-white checked banner, no text.
const FINISH = Array.from({ length: 14 }, (_, y) => "a" + (y < 3 ? Array.from({ length: 28 }, (_, x) => ((x + y) % 2 ? "k" : "n")).join("") : ".".repeat(28)) + "a");

// The long table, 44 × 18: four seated family members (busts 9 × 9 at
// TABLE_AT), dishes, a white cloth, two candles. Frames: dinner, carved,
// thanks 0–3 (that one raises their hands), pie, pie half eaten.
const BUST = [
  "..HHHHH..", ".HHHHHHH.", ".HsssssH.", ".sksssks.", "..ssrss..", "...sss...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC",
];
const RAISED = [[0, 3, "s"], [8, 3, "s"], [0, 4, "s"], [8, 4, "s"], [0, 5, "A"], [8, 5, "A"], [0, 6, "A"], [8, 6, "A"]];
const SEATED = [{ H: "i", C: "x", A: "x" }, { H: "a", C: "f", A: "f" }, { H: "y", C: "r", A: "r" }, { H: "k", C: "u", A: "u" }];
const TABLE_AT = [3, 13, 22, 32];
const ROAST = ["..tttt..", ".tttttt.", "tttttttt", "gggggggg"]; // a plain brown roast on a platter
const ROAST_CARVED = ["........", "...ttt..", ".tttttll", "gggggggg"];
const SIDES = [[[".mbm.", "mmmmm", ".ggg."], 8, 6], [[".xx.", "xxxx", ".gg."], 30, 6], [[".ccc.", "ccccc", ".ggg."], 35, 6]]; // potatoes with gravy, cranberry sauce, sweet potatoes
const TABLE_PIE = [".ppppppp.", "pcccccccp", ".kkkkkkk."], TABLE_PIE_HALF = ["....pppp.", "....ccccp", ".kkkkkkk."];
function table(dish, raised = -1) {
  let g = blank(44, 18);
  SEATED.forEach((map, k) => { g = stamp(g, tint([k === raised ? dots(BUST, RAISED) : BUST], map)[0], TABLE_AT[k], 0); });
  if (dish === "pie" || dish === "half") {
    g = stamp(g, dish === "pie" ? TABLE_PIE : TABLE_PIE_HALF, 17, 6);
    TABLE_AT.forEach((x) => { g = stamp(g, [".ggg."], x + 2, 8); });
  } else {
    g = stamp(g, dish === "carved" ? ROAST_CARVED : ROAST, 18, 5);
    SIDES.forEach(([art, x, y]) => { g = stamp(g, art, x, y); });
  }
  for (const x of [1, 42]) g = dots(g, [[x, 5, "y"], [x, 6, "r"], [x, 7, "r"], [x, 8, "r"]]);
  g = stamp(g, ["n".repeat(44), "w".repeat(44), "w".repeat(44), "n".repeat(44)], 0, 9);
  for (let y = 13; y < 18; y++) g = dots(g, [[2, y, "b"], [3, y, "b"], [40, y, "b"], [41, y, "b"]]);
  return g;
}
const TABLE = [table("roast"), table("carved"), ...[0, 1, 2, 3].map((k) => table("carved", k)), table("pie"), table("half")];
const DINNER = 0, CARVED = 1, THANKS = 2, PIE = 6, PIE_HALF = 7;
const CANDLES = [1, 42]; // their columns; the flames on row 5

// Leftovers on a card, 16 × 5: a sandwich on a plate and a box; then the sandwich gone.
const LEFTOVERS = [
  ["..lllll.........", ".eetxtee..nnnnn.", "..lllll..gggggg.", "ggggggggg.gccccg", ".ggggggg..gggggg"],
  ["................", "..........nnnnn.", ".........gggggg.", "gggglgggg.gccccg", ".ggggggg..gggggg"],
];
const FULL = 0, GONE = 1;

// Parade balloons (plain shapes) with three tether lines hanging, and a plane.
const TETHERS = (w, xs, n) => Array.from({ length: n }, () => [...".".repeat(w)].map((ch, x) => (xs.includes(x) ? "a" : ch)).join(""));
const STAR = fit([
  ".......y.......", "......yyy......", "......yyj......", ".....yyyjj.....", "yyyyyyyyjjjjjjj", ".yyyyyyyjjjjjj.", "..yyyykyjkjjj..",
  "...yyyyyjjjj...", "...yyyyyjjjj...", "..yyyyy.jjjjj..", "..yyyy...jjjj..", ".yyy.......jjj.", ".yy.........jj.",
], 15);
const FISH = fit([
  "..........vvvvv.......", "uu.....vvvvvvvvvvv....", "uuu..vvvvvvvvvvvvvvv..", ".uuuvvvgvvgvvgvvvnkvv.", "..uuvvvvvvvvvvvvvvvvvv",
  ".uuuvvvgvvgvvgvvvvvvv.", "uuu..uvvvvvvvvvvvvvv..", "uu.....uuvvvvvvvvu....", "..........uuuuu.......",
], 22);
// The turkey balloon: a banded fan behind a round body and a small head (drawn by distance from the fan's centre).
const TURKEY_BALLOON = Array.from({ length: 13 }, (_, y) => Array.from({ length: 20 }, (_, x) => {
  const r = Math.hypot(x - 9.5, (y - 8.5) * 1.1), hx = x - 9.5, hy = y - 3.5;
  if (Math.hypot(hx, hy) <= 1.8) return hx > 0.6 && hy < 0 ? "k" : "z";
  if (x === 12 && y === 3) return "y";
  if (x === 11 && (y === 4 || y === 5)) return "r";
  if (r <= 4) return "z";
  if (y > 9) return ".";
  return r <= 6 ? "1" : r <= 8 ? "2" : r <= 9.6 ? "3" : ".";
}).join(""));
const BALLOON_ART = {
  star: [...STAR, ...TETHERS(15, [4, 7, 10], 6)],
  fish: [...FISH, ...TETHERS(22, [6, 11, 16], 6)],
  turkey: [...TURKEY_BALLOON, ...TETHERS(20, [7, 9, 12], 6)],
};
const BALLOONS = ["star", "fish", "turkey"];
const PLANE = fit([
  ".nn.....................", ".nnr....................", ".nnnnnnnnnnnnnnnnnnnnn..", ".uuuuuuuuuuuuuuuuuuuuggn",
  "..nnnnnnnnnnnnnnnnnnnnn.", "..........nnnnnn........", "...........nnnn.........",
], 24);

const TG = (frames, o = {}) => ({ frames, pal: TG_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, TG(peopleFrames(who))], [`${who}Snow`, TG(snowTop(peopleFrames(who), { rel: true }), { ring: false })]])),
  turkey: TG(TURKEY), turkeySnow: TG(snowTop(TURKEY, { rel: true, maxRow: 4 }), { ring: false }),
  suitcase: TG([SUITCASE]), dish: TG([DISH]), piePan: TG([PIE_PAN]), roastPan: TG([ROAST_PAN]), football: TG(FOOTBALL),
  heart: TG([HEART]), steam: TG([STEAM], { ring: false }),
  car: TG(CAR), pies: TG(PIES), finish: TG([FINISH]), table: TG(TABLE), leftovers: TG(LEFTOVERS),
  ...Object.fromEntries(BALLOONS.map((k) => [`balloon-${k}`, TG([BALLOON_ART[k]])])),
  plane: TG([PLANE]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", windy = ctx.condition === "windy" || ctx.condition === "windy-variant";
  return {
    wet, storm: f === "storm", snow: f === "snow", windy,
    covered: wet || f === "snow", // the pies go under a cloth
    steam: !(ctx.band === "warm" || ctx.band === "hot"), thick: ctx.band === "freezing" || ctx.band === "cold",
    lit: ctx.phase === "dusk" || ctx.phase === "night" || f === "fog", // the candles
  };
}
// n: the sequence of the window (0, 1, …): it turns the balloon and brings the turkey every other time.
function plan(ctx, n = 0) {
  const w = weatherOf(ctx), ph = ctx.phase, small = ph === "night" && ctx.rising === true;
  if (ctx.part === "lead") {
    if ((ctx.daysToDay || 2) >= 2) return { scene: "journey", car: w.snow ? CAR_BAGS_SNOW : CAR_BAGS, plane: true };
    return { scene: "pies", car: w.snow ? CAR_EMPTY_SNOW : CAR_EMPTY, pies: w.covered ? [COVERED, COVERED, COVERED] : [PUMPKIN, PECAN, PUMPKIN], steam: !w.covered && w.steam, thick: w.thick };
  }
  if (ctx.part === "after") return small ? { scene: "raid", leftovers: FULL } : { scene: "walk", leftovers: FULL, turkey: n % 2 === 1 };
  if (ph === "dawn" || ph === "morning") return { scene: "trot", turkey: n % 2 === 1, balloon: w.storm ? null : BALLOONS[n % BALLOONS.length], low: w.windy || w.wet, rock: w.windy ? 3 : w.wet ? 0.6 : 1.4 };
  if (ph === "afternoon") return { scene: "dinner", table: n ? CARVED : DINNER, game: w.wet ? "walk" : "catch", candles: w.lit };
  if (ph === "dusk") return { scene: "thanks", table: CARVED, candles: true };
  if (small) return { scene: "early" };
  return { scene: "pie", table: PIE, candles: true };
}
// The decorations each scene keeps (the others leave when the scene changes inside a window).
const SCENERY = { journey: ["car"], pies: ["car", "pies"], trot: ["finish"], dinner: ["table"], thanks: ["table"], pie: ["table"], early: [], walk: ["leftovers"], raid: ["leftovers"] };

// ---- cards and decorations
// A card for a decoration, not one another of this window's decorations stands on.
function cardFor(run, minW) {
  const used = run.tgUsed || (run.tgUsed = new Set());
  const c = upperCards(DECOR.forDecor(run.owner), minW, 0.8).find((k) => !used.has(k.el));
  if (c) used.add(c.el);
  return c || null;
}
// One decoration of this window, made once (null without a card for it).
function scenery(run, id, n, minW, frames, fracs, o = {}) {
  const D = run.tgD || (run.tgD = {});
  if (D[id] && !D[id].dead) return D[id];
  const sp = sprites()[o.sprite || id], list = [];
  for (let i = 0; i < n; i++) {
    const c = cardFor(run, minW + sp.w);
    if (!c) break;
    list.push({ el: c.el, frac: fracs[i % fracs.length], frame: frames[i % frames.length] });
  }
  if (!list.length) return null;
  return (D[id] = cardSpots(run, id, list, { h: sp.h, sink: o.sink != null ? o.sink : 2, sprite: () => sp, drawn: o.drawn }));
}
// The decorations a scene does not keep leave (their cards are free again).
function tidy(run, keep) {
  const D = run.tgD || {};
  for (const id of Object.keys(D)) {
    if (keep.includes(id)) continue;
    const d = D[id];
    delete D[id];
    if (!d) continue;
    for (const s of d.data.spots) run.tgUsed.delete(s.el);
    if (!d.dead) DECOR.retire(d);
  }
}
const setAll = (d, f) => { if (d && !d.dead) for (const s of d.data.spots) if (s.frame !== f) spotFrame(d, s, f); };
// The spot an actor's feet are at (on that card's top, within reach), or null.
const spotAt = (d, pos, reach = 16) => (d && !d.dead ? d.data.spots.find((s) => s.top != null && Math.abs(pos.y - s.top) < 8 && Math.abs(pos.x - s.cx) < reach) : null);
const boxOf = (d, s) => (d && !d.dead ? d.boxes.get(s.el) : null);
// Room above a decoration's picture for something rising from it (px under the keep-clear line).
const roomOver = (box, sp, need) => !box || box.card.room == null || box.card.room >= sp.h + need;

// ---- the people
// Pinned props per who (px on the painted sprite), umbrella spot, mouth.
const HOLD = {
  suitcase: [-6, 18], dish: [10, 10], piePan: [12, 12], roastPan: [12, 12],
};
const FIT = { adult: { umbrella: [4, -16], mouth: [6, 10] }, kid: { umbrella: [0, -18], mouth: [4, 10] } };
const fitOf = (who) => (KIDS.includes(who) ? FIT.kid : FIT.adult);
// The looks and a prop on any actor (a pass's, a follower's, a scene's).
function dress(run, el, look, who, o = {}) {
  const S = sprites(), F = fitOf(who);
  if (who === "turkey") return LOOKS.dress(run, el, look, { strips: { snow: S.turkeySnow }, glow: 60, mouth: [10, 6] });
  LOOKS.dress(run, el, look, { umbrella: o.umbrella === false ? null : F.umbrella, strips: { snow: S[`${who}Snow`] }, glow: 76, mouth: F.mouth });
  if (o.prop) run.wear(el, S[o.prop], HOLD[o.prop][0], HOLD[o.prop][1], o.prop);
}
// A pass of one walker over the cards; o.tick(pos) follows it; o.follow: [{ who, lag, prop }] on its trail.
function walk(run, ctx, who, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx), side = run.tgSide;
  const p = cardPass(run, { sprite: S[who], name: o.name || who, side, look, speed: o.speed, cycle: o.cycle, dress: (el) => dress(run, el, look, who, o) });
  const el = actorNamed(run, o.name || who);
  if (el && o.tick) follow(run, el, o.tick);
  if (!o.follow || !o.follow.length) return p;
  const list = o.follow.map((f) => {
    const a = run.actor(S[f.who], f.name || f.who);
    dress(run, a, look, f.who, { umbrella: o.umbrella, prop: f.prop });
    return { el: a, lag: f.lag, cycle: (o.cycle || 480) / (look.hurry ? LOOKS.HURRY : 1), stand: f.who === "turkey" ? 0 : STAND, frame: null, loops: null };
  });
  return Promise.all([p, followTrail(run, el, list, { pose: (s, m) => trailPose(run, s, m) })]);
}
// A follower's frame from its movement on the trail: walking, jumping or standing.
function trailPose(run, s, m) {
  const f = Math.abs(m.dy) > 1.5 ? JUMP : Math.abs(m.dx) > 0.3 ? -1 : s.stand;
  if (s.frame === f) return;
  s.frame = f;
  if (s.loops) s.loops.forEach((a) => a.cancel());
  s.loops = null;
  const imgs = [...s.el.querySelectorAll("img.st")];
  if (f < 0) s.loops = imgs.map((img) => run.loop(img, s.w, s.cycle, 4));
  else imgs.forEach((img) => { img.style.transform = `translateX(${-f * s.w}px)`; });
}

// ---- the scenes
const CRUMBS = "#c99a63", STEAM_C = "#f4f1ea";
async function journey(run, ctx, p) {
  const car = scenery(run, "car", 1, 20, [p.car], [0.25]);
  setAll(car, p.car);
  await walk(run, ctx, "parent", { prop: "suitcase", follow: [{ who: "kid", lag: 900, prop: "dish" }] });
  if (!(await run.sleep(600))) return;
  const S = sprites(), d = run.tgSide;
  await flyby(run, { sprite: S.plane, name: "plane", dir: d, ms: 6000, glow: LOOKS.of(ctx).glow ? { size: 26, x: 8, y: 6 } : null });
}
async function pies(run, ctx, p) {
  const car = scenery(run, "car", 1, 20, [p.car], [0.25]);
  setAll(car, p.car);
  const d = scenery(run, "pies", 3, 20, p.pies, [0.7, 0.4, 0.6], { sprite: "pies" });
  if (d) d.data.spots.forEach((s, i) => { if (s.frame !== p.pies[i]) spotFrame(d, s, p.pies[i]); });
  const S = sprites(), done = new Set();
  const steam = (s) => {
    const box = boxOf(d, s);
    if (!box || !roomOver(box, S.pies, 26)) return;
    for (let k = 0; k < (p.thick ? 3 : 2); k++) rise(run, box.el, S.steam, s.cx - box.x + (k - 1) * 6, box.h - S.pies.h + 2, { up: 12, ms: 1700, delay: k * 350, dx: 2 });
  };
  await walk(run, ctx, "grandma", {
    prop: "piePan", speed: 55,
    tick: (pos) => { const s = spotAt(d, pos); if (s && !done.has(s)) { done.add(s); if (p.steam) steam(s); } },
  });
  if (p.steam && d) for (const s of d.data.spots) steam(s);
  await run.sleep(1800);
}
async function trot(run, ctx, p) {
  scenery(run, "finish", 1, 24, [0], [0.5]);
  const follow = [{ who: "runnerHat", lag: 550 }, { who: "kidRunner", lag: 1150 }];
  if (p.turkey) follow.push({ who: "turkey", lag: 2300 });
  await walk(run, ctx, "runner", { name: "runner", umbrella: false, speed: 120, cycle: 300, follow });
  if (!p.balloon || !(await run.sleep(500))) return;
  const S = sprites(), d = run.tgSide, base = p.low ? 30 : 22, rock = p.rock;
  await flyby(run, {
    sprite: S[`balloon-${p.balloon}`], name: "balloon", dir: d, ms: 11000,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: base + rock * Math.sin(t * Math.PI * 5) }),
  });
}
// The table on a wide card; its candles glow when lit.
function tableFor(run, p) {
  const S = sprites();
  const d = scenery(run, "table", 1, 16, [p.table], [0.5], {
    drawn: (box, s) => {
      if (!box.data.lit) return;
      const top = box.h - S.table.h;
      box.el.insertAdjacentHTML("afterbegin", CANDLES.map((x) => glowHtml(34, s.x0 - box.x + (x + 1) * 2 + 1, top + 12)).join(""));
    },
  });
  if (d) {
    const lit = !!p.candles;
    if (d.data.lit !== lit) { d.data.lit = lit; DECOR.redraw(d); }
    setAll(d, p.table);
  }
  return d;
}
async function dinner(run, ctx, p) {
  const d = tableFor(run, p);
  if (d && p.table === DINNER) {
    if (!(await run.sleep(2600))) return;
    setAll(d, CARVED);
    const s = d.data.spots[0];
    puff(run, s.cx, s.top - 14, { parent: d.g, n: 5, spread: 14, colour: STEAM_C, ms: 700 });
  }
  if (!(await run.sleep(800)) || !(await run.settle(1500))) return;
  if (p.game === "walk") await walk(run, ctx, "kid", { prop: "dish" });
  else await catchGame(run, ctx);
}
// The parent and the kid throw a football to and fro on one card.
function catchGame(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), side = run.tgSide;
  return castPass(run, { side, pad: 26, stand: STAND }, async (C, legs) => {
    const A = C.actor(S.parent, "parent", { dress: (el) => dress(run, el, look, "parent", { umbrella: false }) });
    const B = C.actor(S.kid, "kid", { dress: (el) => dress(run, el, look, "kid", { umbrella: false }) });
    if (!legs) {
      await Promise.all([C.stroll(A, side, 9000), C.wait(900).then((go) => go && C.stroll(B, side, 9000))]);
      return;
    }
    const L = legs.reduce((a, g) => (Math.abs(g.x1 - g.x0) > Math.abs(a.x1 - a.x0) ? g : a), legs[0]);
    const dir = Math.sign(L.x1 - L.x0) || 1;
    if (!(await C.drop(A, L, L.x0, dir)) || !(await C.drop(B, L, L.x1, -dir))) return;
    const ball = C.actor(S.football, "football");
    let from = A, to = B;
    for (let i = 0; i < 4; i++) {
      C.pose(from, UP, from.d);
      C.place(ball, from.x + from.d * 6, from.y - from.h + 10);
      C.cycle(ball, 0, 2, 240);
      if (!(await C.wait(250))) return;
      C.pose(from, STAND, from.d);
      const lift = 22 + Math.min(18, Math.abs(to.x - from.x) * 0.08);
      if (!(await C.lob(ball, to.x - to.d * -6, to.y - to.h + 10, lift, { up: 480 + Math.abs(to.x - from.x) * 0.6 }))) return;
      C.pose(to, UP, to.d);
      C.pose(ball, 0);
      if (!(await C.wait(500))) return;
      C.pose(to, STAND, to.d);
      [from, to] = [to, from];
    }
    ball.el.style.opacity = "0";
    C.pose(A, UP, A.d);
    C.pose(B, UP, B.d);
    if (!(await C.wait(700))) return;
    await Promise.all([C.exit(A, -dir), C.exit(B, dir)]);
  });
}
async function thanks(run, ctx, p) {
  const d = tableFor(run, p);
  if (!d) return walk(run, ctx, "parent");
  const S = sprites(), s = d.data.spots[0];
  for (let k = 0; k < 4; k++) {
    if (!(await run.sleep(k ? 1700 : 1200)) || d.dead) return;
    spotFrame(d, s, THANKS + k);
    const box = boxOf(d, s);
    if (box && roomOver(box, S.table, 24)) rise(run, box.el, S.heart, s.x0 - box.x + (TABLE_AT[k] + 5) * 2, box.h - S.table.h + 6, { up: 8, ms: 1500, dx: 0 });
  }
  if (await run.sleep(1700)) spotFrame(d, s, CARVED);
  await run.sleep(1500);
}
async function pie(run, ctx, p) {
  const d = tableFor(run, { ...p, table: CARVED });
  await walk(run, ctx, "grandma", { prop: "piePan", speed: 55 });
  if (!d || d.dead) return;
  setAll(d, PIE);
  if (!(await run.sleep(3000)) || d.dead) return;
  setAll(d, PIE_HALF);
  const s = d.data.spots[0];
  puff(run, s.cx, s.top - 12, { parent: d.g, n: 5, spread: 16, colour: CRUMBS, ms: 600 });
  await run.sleep(2500);
}
async function walkAfter(run, ctx, p) {
  scenery(run, "leftovers", 1, 20, [p.leftovers], [0.6]);
  const follow = [{ who: "parent", lag: 1100 }];
  if (p.turkey) follow.push({ who: "turkey", lag: 3400 });
  await walk(run, ctx, "grandma", { speed: 42, cycle: 640, follow });
  await run.sleep(1200);
}
async function raid(run, ctx, p) {
  const d = scenery(run, "leftovers", 1, 20, [p.leftovers], [0.6]);
  setAll(d, FULL);
  await walk(run, ctx, "kid", {
    speed: 36, cycle: 760,
    tick: (pos) => {
      const s = spotAt(d, pos, 22);
      if (!s || s.frame === GONE) return;
      spotFrame(d, s, GONE);
      puff(run, s.cx, s.top - 6, { parent: d.g, n: 4, spread: 12, colour: CRUMBS, ms: 500 });
    },
  });
  await run.sleep(1500);
}
const SCENES = { journey, pies, trot, dinner, thanks, pie, early: (run, ctx) => walk(run, ctx, "grandma", { prop: "roastPan", speed: 45, cycle: 640 }), walk: walkAfter, raid };

// ---- one sequence
async function thanksgiving(run, ctx) {
  const n = run.tgN || 0;
  run.tgN = n + 1;
  run.tgSide = -(run.tgSide || -1); // alternate the side
  const p = plan(ctx, n);
  tidy(run, SCENERY[p.scene]);
  if (!(await run.settle(1500))) return;
  await SCENES[p.scene](run, ctx, p);
}

defineSeason({
  id: "thanksgiving",
  name: "Thanksgiving",
  cultures: ["usa"],
  date: DATE.nthWeekday(11, 4, 4),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 1 } },
  snowCaps: true,
  play: thanksgiving,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a runner", select: '[data-sf-actor="runner"]' },
    decor: { name: "the finish banner", id: "finish", min: 1 },
  },
  internals: {
    ART, TG_PAL, PEOPLE, TURKEY, CAR, PIES, TABLE, LEFTOVERS, BALLOON_ART, BALLOONS, PLANE, FINISH, ROAST, ROAST_CARVED, SCENERY,
    peopleFrames, table, weatherOf, plan, sprites,
    CAR_BAGS, CAR_EMPTY, CAR_BAGS_SNOW, CAR_EMPTY_SNOW, PUMPKIN, PECAN, COVERED, DINNER, CARVED, THANKS, PIE, PIE_HALF, FULL, GONE, JUMP, STAND, UP,
  },
});
} // end of the show's own code
}
