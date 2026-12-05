// Skyfolk 0.2.6, show file "noel-fr": built from src/seasons/noel-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "noel-fr";
export const helpers = ["sleigh","tree"];
export default function (K) {
"use strict";
const { CALENDAR, DATE, LOOKS, PAL, blank, breath, bringerPass, bringerStops, defineSeason, dots, evening, fr, giftArt, giftsUnder, lazyArt, out, shown, smallHours, snowTop, stamp, sweat, treeOn, wrapsOn } = K;
{ // the show's own code
// noel-fr: Noël in France, 24–25 Dec (lead-up 22–23 Dec: a child opens the day's window of the Advent calendar under the tree; the 24th by day the last window and the long table laid; from dusk on the 24th the réveillon: a parent carries the bûche to the table, a child lines up the family's shoes at the foot of the tree, and Père Noël walks over the cards with the hotte on his back and fills the shoes, no sleigh; the 25th the presents found in and around the shoes, a child takes one, the wrappings on the cards; afterglow 26 Dec: a grandmother brings a present for the wider family)
//
// The cards are the rooms of one home. Only what the sources record (their
// ids in the show's research notes): the Advent calendar, a window a day
// (s54, s53), the tree with the shoes at its foot, lined up by the children
// before bed and filled by Père Noël (s54), the long supper of the 24th at a
// laid table ending with the bûche carried in (s54, s53), the presents found
// in and around the shoes in the morning (s54), presents for the wider
// family in the days after (s54, s1). Père Noël is the show's own figure: a
// long hooded robe in wine red tied with a cord, white fur round the hood
// only, a long beard, and the hotte: a tall basket on his back on two
// shoulder straps, wider at the top, toys over its rim (s89, s90, s91, s92);
// not the card's other Santas, not any company's. A gold star on the tree's
// top, already in place (s95, s96, s97). The crib at the foot of the tree, a
// little stable with clay santons, villagers at their trades (s51, s54): the
// shepherd and the miller, with the stable's ox and donkey; the manger empty
// until the night of the 24th and the infant in it after midnight (s51),
// drawn small and still. It stays on every day of the window (it is kept
// until Candlemas: s51, s53, s7). No sleigh (none in the sources), no
// clergy, no mass, no foie gras, no wine: plain glasses and a plain jug.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, 22–23 Dec: the calendar (the child walks to it and opens the day's
//     window: the sleigh family's bringerPass, the calendar its stop); in the
//     small hours a parent walks quietly past, the window still shut.
//   day, 24 Dec: in the small hours the quiet walk; by day the last window,
//     the table laid; from dusk, in turns: the supper (the parent brings the bûche to
//     the table; the child lines up the shoes at the foot of the tree) and
//     Père Noël (he fills the shoes: a present in each, two boxes beside).
//   day, 25 Dec: in the small hours (still the night of the 24th) Père Noël;
//     else the presents (full shoes, wrappings; the child takes a box).
//   after, 26 Dec: the visit (the grandmother sets a present under the tree).
// Weather (LOOKS on every walker, weatherOf() for the rest): umbrellas in
// rain and storm, snow on heads and on the tree, lantern glow at night and in
// fog, a hurry in storms, one slip on ice, breath in a frost, sweat in the
// heat; the bûche under a glass cover in rain, storm and snow; the tree's
// lights lit at dusk, at night and in fog, steady. The tree has the tree
// family's generic lights and balls and its gold star; the table no candles
// (none is recorded for France).

// ---- art
const NF_PAL = {
  ...PAL,
  x: "#8e1f3a", z: "#5e1428", m: "#2b3a67", c: "#f1e6c8", q: "#c09050", h: "#7d5a2c", j: "#3a3446", f: "#3f6b4a", G: "#c9c9cf", t: "#ffd65a",
}; // x wine robe, z its shadow, m navy, c cream, q h wicker, j dark coat, f green coat, G grey hair, t flame
// Template capitals → palette letters ({ H: "a", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 14, facing right: H cap, A hair, S scarf, C coat, L
// trousers, B boots. Front hand (8, 7). Frames: walk 0–3, jump 4, slip 5,
// stand 6, reach 7 (up, to a calendar window), kneel 8.
const KID_TOP = ["...HHHH...", "..HHHHHH..", "..AAssss..", "..Asssks..", "...ssss...", "..SSSSSS..", "..SCCCCC..", "..CCCCCCs.", "..CCCCCC..", "..CCCCCC..", "...LLLL..."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], ["..LL..LL..", "..LL..LL..", ".BBB..BBB."], ["..LL..LL..", "..LL..LL..", ".BBB..BBB."],
];
const KID_ARMS = [{}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, { 7: "sCCCCCCCCs" }, { 7: "sCCCCCCCCs", 8: "..CCCCCC.." }, {}, { 3: "..Asssks.s", 4: "...ssss.C.", 5: "..SSSSSSC.", 6: "..SCCCCCC.", 7: "..CCCCCC.." }];
const KID = [...KID_LEGS.map((legs, i) => [...fr(KID_TOP, KID_ARMS[i]), ...legs]), ["..........", "..........", ...fr(KID_TOP.slice(0, 9), { 7: "..CCCCCCCs" }), "..LLLLLL..", "..LL..LLL.", ".BB....BB."]];
// The parent and the grandmother, 12 × 17: H hair, C coat, J jumper, L
// legs, B shoes. Front hand (9, 8). Frames: walk 0–3, jump 4, slip 5, stand 6, give 7.
const AD_TOP = ["....HHHH....", "...HHHHHH...", "..HHHsssss..", "..HHsssks...", "...HHssss...", "....ssss....", "...CCCCCC...", "..CCJJJJCC..", "..CCJJJJCs..", "..sCJJJJC...", "...CJJJJC...", "...CCCCCC...", "...CCCCCC..."];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."], ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const AD_ARMS = [{}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, {}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, { 6: ".s.CCCCCC.s.", 7: "..CCJJJJCC.." }, { 8: "sCCCJJJJCCCs", 9: "...CJJJJC..." }, {}, { 8: "..CCJJJJCCCs", 9: "...CJJJJC..." }];
const ADULT = AD_LEGS.map((legs, i) => [...fr(AD_TOP, AD_ARMS[i]), ...legs]);
const PEOPLE = {
  kid: [KID, { H: "r", A: "a", S: "r", C: "m", L: "k", B: "a" }],
  parent: [ADULT, { H: "k", C: "j", J: "c", L: "j", B: "a" }],
  granny: [ADULT.map((f) => fr(f, { 0: "..HH.HHH....", 1: ".HHHHHHHH..." })), { H: "G", C: "f", J: "c", L: "f", B: "a" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const STAND = 6, REACH = 7, KNEEL = 8, GIVE = 7;

// Père Noël, 16 × 22, facing right: the hood with its fur edge, a long white
// beard, the wine-red robe to the ankles tied with a gold cord, the hotte on
// his back (a tall basket, wider at the top, toys over the rim, two shoulder
// straps across the robe), brown boots. Frames: walk 0–3, jump 4, slip 5,
// give 6 (bending to the shoes).
const PN_TOP = [
  "......xxxx......", ".....xxxxxxx....", ".ry.xxnnnnnnn...", "qyuqxxnsssssn...", "qhqqxxnssskss...", "qqhqxxnnsssss...",
  "qhqqxxxnnnnnnn..", "qqhqxxxnnnnnnn..", "qhqqxxxxnnnnnxs.", "qqhqxxxxxnnnxx..", ".qqqxxxxxxnnxx..", "....xyyyyyyyyx..",
  "....xxxxxxxxxx..", "....xxxxxxxxzx..", "....xxxxxxxxzx..", "...xxxxxxxxxzxx.", "...xxxxxxxxxzxx.", "...xxxxxxxxxxzx.", "...zzzzzzzzzzzz.", "..zzzzzzzzzzzzz.",
];
const PN_FEET = [
  ["...aa.....aa....", "..aaa......aaa.."], ["......aaa.......", ".....aaaa......."], ["....aa....aa....", "...aaa.....aaa.."], [".......aaa......", "......aaaa......"],
  ["...aa......aa...", "................"], [".aa.........aa..", "aaa..........aaa"], ["....aa...aa.....", "...aaa..aaa....."],
];
const PN_ARMS = [
  {}, { 8: "qhqqxxxxnnnnnx..", 9: "qqhqxxxxxnnnxxs." }, {}, { 8: "qhqqxxxxnnnnnx..", 9: "qqhqxxxxxnnnxxs." },
  { 6: "qhqqxxxnnnnnnnxs", 8: "qhqqxxxxnnnnnx.." }, { 8: "qhqqxxxxnnnnnxxs", 9: "qqhqxxxxxnnnxx.." },
  { 8: "qhqqxxxxnnnnnxx.", 9: "qqhqxxxxxnnnxxx.", 10: ".qqqxxxxxxnnxxxs" },
];
// The hotte, columns 0–3 of rows 0–10 (q h the basket's weave, its rim h);
// its two straps (a) over the shoulder and round the waist.
const HOTTE = [".y..", "ry.u", "rruu", "hhhh", "qhqq", "qqhq", "qhqq", "qqhq", ".hqq", ".qhq", "..qq"];
const HOTTE_STRAPS = [[4, 6, "a"], [5, 7, "a"], [6, 8, "a"], [4, 9, "a"], [5, 10, "a"]];
const PERE_NOEL = PN_FEET.map((feet, i) => {
  const top = fr(PN_TOP, PN_ARMS[i]).map((r, y) => (y < HOTTE.length ? "...." + r.slice(4) : r));
  return [...dots(stamp(top, HOTTE), HOTTE_STRAPS), ...feet];
});
const PN_FRAMES = { walk: 4, jump: 4, slip: 5, give: 6 };

// The Advent calendar, 19 × 17: a little roof, a dark red board, 24 small
// doors in four rows of six, shut gold; frame k: the first 21 + k open (cream,
// a sweet behind each). The child's stop: waiting at the doors open so far, filled one more.
const CAL_DOOR_X = [1, 4, 7, 10, 13, 16], CAL_DOOR_Y = [5, 8, 11, 14];
const CALENDAR = [21, 22, 23, 24].map((open) => {
  let g = ["........xxx........", "......xxxxxxx......", "....xxxxxxxxxxx....", "..xxxxxxxxxxxxxxx..", ...Array.from({ length: 13 }, () => "d".repeat(19))];
  for (let i = 0; i < 24; i++) {
    const x = CAL_DOOR_X[i % 6], y = CAL_DOOR_Y[Math.floor(i / 6)], o = i < open;
    g = dots(g, [[x, y, o ? "c" : "y"], [x + 1, y, o ? "r" : "y"], [x, y + 1, o ? "c" : "q"], [x + 1, y + 1, o ? "c" : "q"]]);
  }
  return g;
});

// The table, 26 × 10: a red cloth with a gold edge, plates, plain glasses, a
// plain jug; no candles (the sources have the laid table only). Frames: 0
// laid, 1 the bûche on it. The parent's stop.
const TABLE_ROWS = [
  "...........HR.............", ".g........BDBBDB..v.....g.", ".gww.....BBBDBBBE.vv.wwgg.",
  "yyyyyyyyyyyyyyyyyyyyyyyyyy", "rdrrrrrrrrrrrrrrrrrrrrrrdr", "rdrrrrrrrrrrrrrrrrrrrrrrdr", ".a......................a.", ".a......................a.", ".a......................a.", ".a......................a.",
];
const TABLE = [0, 1].map((buche) => tint([TABLE_ROWS], buche ? { B: "b", D: "a", E: "l", H: "e", R: "r" } : {})[0]);
const LAID = 0, BUCHE = 1;

// The bûche, 10 × 6, carried on its board: plain (0), under a glass cover (1).
const BUCHE_CARRY = [
  ["..........", "....er....", ".bbabbbbl.", ".babbbabl.", ".bbbbbbbl.", "wwwwwwwwww"],
  ["...vvvv...", ".vv.er.vv.", "vbbabbbblv", "vbabbbablv", "vbbbbbbblv", "wwwwwwwwww"],
];
// A pair of shoes, 9 × 6 (S the leather): 0 not there yet (clear), 1 empty,
// 2 a little present in each.
const SHOE = ["SS...SS..", "SSSS.SSSS", "kkkk.kkkk"];
const SHOES = [blank(9, 6), [...blank(9, 3), ...SHOE], [".........", "r....y...", "yy...ee..", ...SHOE]];
const SHOE_INK = ["a", "r", "v"]; // a grown-up's, a child's, the little one's
const SHOES_CARRY = ["rr.aa.", "rrraaa", "kkkkkk"]; // in the child's arms
const NOT_YET = 0, EMPTY = 1, FILLED = 2;
// The crib, 20 × 12: a little stable (a roof, o its dark inside, y straw), the
// clay santons: the shepherd with his crook outside on the left, the miller
// in white, a belt, a sack of flour on his shoulder, on the right, the ox and the donkey
// inside, the manger between them. Frames: 0 the manger empty, 1 the infant
// in it (after midnight on the 24th).
const CRIB_STABLE = [
  "........aaaa........", "......aaaaaaaa......", "....aaaaaaaaaaaa....", "...aaaaaaaaaaaaaa...",
  ...Array.from({ length: 7 }, () => "....b" + "o".repeat(10) + "b...."), "...yyyyyyyyyyyyyy...",
];
const SANTONS = [
  [1, 3, "q"], [0, 4, "q"], ...[5, 6, 7, 8, 9, 10, 11].map((y) => [0, y, "q"]), [1, 5, "a"], [2, 5, "a"], [1, 6, "s"], [2, 6, "s"], // the shepherd
  ...[7, 8, 9, 10].flatMap((y) => [[1, y, "h"], [2, y, "h"]]), [1, 11, "a"], [2, 11, "a"],
  [17, 4, "n"], [18, 4, "n"], [17, 5, "s"], [18, 5, "s"], [18, 3, "l"], [19, 3, "l"], [19, 4, "l"], [19, 5, "l"], // the miller, his sack
  ...[6, 7, 8, 9, 10].flatMap((y) => [[17, y, "w"], [18, y, "w"]]), [17, 7, "a"], [18, 7, "a"], [17, 11, "a"], [18, 11, "a"],
  [6, 6, "c"], [8, 6, "c"], [7, 7, "l"], [8, 7, "l"], [5, 8, "l"], [6, 8, "l"], [7, 8, "l"], [5, 9, "l"], [6, 9, "l"], [7, 9, "l"], [5, 10, "l"], [7, 10, "l"], // the ox
  [13, 5, "G"], [13, 6, "G"], [11, 7, "G"], [12, 7, "G"], [13, 7, "G"], [12, 8, "G"], [13, 8, "G"], [14, 8, "G"], [12, 9, "G"], [13, 9, "G"], [14, 9, "G"], [12, 10, "G"], [14, 10, "G"], // the donkey
  [8, 9, "b"], [9, 9, "y"], [10, 9, "y"], [11, 9, "b"], [8, 10, "b"], [9, 10, "b"], [10, 10, "b"], [11, 10, "b"], // the manger
];
const CRIB = [dots(CRIB_STABLE, SANTONS), dots(CRIB_STABLE, [...SANTONS, [9, 8, "n"], [10, 8, "s"]])];
const CRIB_EMPTY = 0, CRIB_FILLED = 1;

const NF = (frames, o = {}) => ({ frames, pal: NF_PAL, ...o });
const snowOf = (frames) => NF(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, NF(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  pereNoel: NF(PERE_NOEL), pereNoelSnow: snowOf(PERE_NOEL),
  calendar: NF(CALENDAR), table: NF(TABLE), crib: NF(CRIB), buche: NF([BUCHE_CARRY[0]]), bucheCovered: NF([BUCHE_CARRY[1]]),
  ...Object.fromEntries(SHOE_INK.map((ink, i) => [`shoes${i}`, NF(tint(SHOES, { S: ink }))])), shoesCarry: NF([SHOES_CARRY]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// The family's generic lights and balls and its gold star on top, already in place. i: the family's light green, never its fir green.
const NF_TREE = { stage: 3, topper: "star", lightColours: ["r", "y", "v", "i"], baubles: ["r", "y", "n"] };
const GIFTS = [["y", "r"], ["u", "n"], ["e", "y"]];
function weatherOf(ctx) {
  const f = ctx.family;
  return { covered: f === "rain" || f === "storm" || f === "snow" };
}
// n: the sequence of the window (0, 1, …). The scene, and what the scenery
// shows as it starts: cal (the calendar's frame, or null), table (its frame,
// or null), crib (its frame: the manger filled from the small hours of the
// 25th on), shoes (their frame, or null: put away), gifts (boxes by the
// tree), wraps (the wrappings on the cards).
function plan(ctx, n = 0) {
  const eve = evening(ctx), small = smallHours(ctx), born = ctx.part === "after" || (ctx.part === "day" && ctx.dayIndex >= 1);
  const base = { cal: null, table: null, crib: born ? CRIB_FILLED : CRIB_EMPTY, shoes: NOT_YET, gifts: 0, wraps: false };
  if (ctx.part === "lead") return { ...base, scene: small ? "quiet" : "calendar", cal: Math.max(0, Math.min(1, 2 - (ctx.daysToDay || 2))) };
  if (ctx.part === "after") return { ...base, scene: "visit", shoes: null, gifts: 2, wraps: true };
  if (!ctx.dayIndex) {
    if (small) return { ...base, scene: "quiet", cal: 2 };
    if (!eve) return { ...base, scene: "calendar", cal: 2, table: LAID };
    return n % 2 ? { ...base, scene: "pereNoel", table: BUCHE, shoes: EMPTY } : { ...base, scene: "supper", table: LAID };
  }
  if (small) return { ...base, scene: "pereNoel", table: BUCHE, shoes: EMPTY };
  return { ...base, scene: "presents", shoes: FILLED, gifts: 2, wraps: true };
}
// What stands at the foot of the tree: the crib (frame p.crib), the three
// pairs of shoes (frame s, or none when s is null) and k boxes.
const row = (S, p, s, k) => [{ sprite: S.crib, frame: p.crib }, ...(s == null ? [] : SHOE_INK.map((_, i) => ({ sprite: S[`shoes${i}`], frame: s }))), ...GIFTS.slice(0, k).map((g) => giftArt(...g))];

// ---- the scenery: the tree, the row at its foot, the table, the calendar, the wrappings
function scenery(run, ctx, p) {
  const S = sprites(), tree = treeOn(run, NF_TREE);
  const under = tree ? giftsUnder(run, tree, row(S, p, p.shoes, p.gifts), { room: row(S, p, FILLED, 2) }) : null;
  run.nfUnder = under && !under.dead ? under : null;
  if (run.nfUnder && run.nfCrib != null && run.nfCrib !== p.crib && run.nfUnder.g && run.nfUnder.boxes.size) run.fx(run.nfUnder.g, [{ opacity: 0.3, offset: 0 }], { duration: 600, easing: "ease-out" }); // the manger filled: a soft dip, not a pop
  run.nfCrib = p.crib;
  const keep = [tree, run.nfUnder].filter(Boolean).map((d) => d.data.el);
  if (p.wraps && tree) wrapsOn(run, { tree, cards: run.nfUnder && run.nfUnder.data.el !== tree.data.el ? 1 : 2 });
  if (p.table != null) keep.push(...onceStop(run, { sprite: S.table, id: "table", from: LAID, avoid: keep.slice() }, p.table, S.parent.h));
  if (p.cal != null) onceStop(run, { sprite: S.calendar, id: "calendar", from: p.cal, avoid: keep.slice() }, p.cal, S.kid.h);
  return tree;
}
// A stop of the show's own picture, put on one card the first time (by the
// family, where a walker of height h can go), shown in frame f. → its cards.
function onceStop(run, st, f, h) {
  const key = `nf:${st.id}`, d = bringerStops(run, st, { frame: f, n: run[key] ? 0 : 1, h });
  if (d && d.data.spots.length) run[key] = true;
  return d ? d.data.spots.map((s) => s.el) : [];
}
// The row at the foot of the tree as the stop of a walk (no picture of the family's: giftsUnder draws it).
function rowStop(run) {
  const st = { id: "row", from: 0, n: 0, ms: 1300 };
  if (run.nfUnder) bringerStops(run, st, { at: [{ decor: run.nfUnder }], frame: 0 });
  return st;
}

// ---- the walkers
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 }, pn: { umbrella: [8, -14], mouth: [10, 12], glow: 96 } };
const HOLD = { kid: [10, 8], adult: [12, 10] };
const FRAMES = (give) => ({ walk: 4, jump: 4, slip: 5, stand: STAND, give });
function walker(run, ctx, who, o) {
  const S = sprites(), look = LOOKS.of(ctx), fit = FIT[who === "kid" ? "kid" : who === "pereNoel" ? "pn" : "adult"];
  return bringerPass(run, {
    sprite: S[who], name: o.name, look, side: run.nfSide, speed: o.speed, frames: o.frames, stops: o.stops, onStop: o.onStop,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth });
      if (o.prop) run.wear(el, o.prop, ...HOLD[who === "kid" ? "kid" : "adult"], "prop");
    },
  });
}
const drop = (a) => { const img = a.el.querySelector('img[data-look="prop"]'); if (img) img.remove(); };

// ---- the scenes
async function calendar(run, ctx, p) {
  const S = sprites();
  await walker(run, ctx, "kid", { name: "kid", speed: 58, frames: FRAMES(REACH), stops: { sprite: S.calendar, id: "calendar", from: p.cal, n: 0, ms: 1500 } });
  await run.sleep(1400);
}
// The small hours before a day with a window: a parent walks quietly past, nobody opens anything.
async function quiet(run, ctx) {
  await walker(run, ctx, "parent", { name: "parent", speed: 44, frames: FRAMES(GIVE) });
  await run.sleep(1600);
}
async function supper(run, ctx, p, tree) {
  const S = sprites(), cover = weatherOf(ctx).covered;
  const r = await walker(run, ctx, "parent", {
    name: "parent", speed: 54, frames: FRAMES(GIVE), prop: cover ? S.bucheCovered : S.buche,
    stops: { sprite: S.table, id: "table", from: p.table, n: 0, ms: 1200 }, onStop: (spot, a) => drop(a),
  });
  if (run.dead || !r.done || !(await run.sleep(900)) || !tree) return;
  await walker(run, ctx, "kid", {
    name: "kid", speed: 56, frames: FRAMES(KNEEL), prop: S.shoesCarry, stops: rowStop(run),
    onStop: (spot, a) => { drop(a); giftsUnder(run, tree, row(S, p, EMPTY, 0)); },
  });
  await run.sleep(1400);
}
async function pereNoel(run, ctx, p, tree) {
  const S = sprites();
  await walker(run, ctx, "pereNoel", {
    name: "pere-noel", speed: 52, frames: PN_FRAMES, stops: rowStop(run),
    onStop: () => { if (tree) giftsUnder(run, tree, row(S, p, FILLED, 2)); },
  });
  await run.sleep(1500);
}
async function presents(run, ctx, p, tree) {
  const S = sprites();
  await walker(run, ctx, "kid", {
    name: "kid", speed: 58, frames: FRAMES(KNEEL), stops: rowStop(run),
    onStop: (spot, a) => { if (tree) giftsUnder(run, tree, row(S, p, FILLED, 1)); run.wear(a.el, giftArt(...GIFTS[1]), ...HOLD.kid, "prop"); },
  });
  await run.sleep(1400);
}
async function visit(run, ctx, p, tree) {
  const S = sprites();
  await walker(run, ctx, "granny", {
    name: "granny", speed: 46, frames: FRAMES(GIVE), prop: giftArt(...GIFTS[2]), stops: rowStop(run),
    onStop: (spot, a) => { drop(a); if (tree) giftsUnder(run, tree, row(S, p, null, 3)); },
  });
  await run.sleep(1500);
}
const SCENES = { calendar, quiet, supper, pereNoel, presents, visit };

// ---- one sequence
async function noelFr(run, ctx) {
  run.nfSide = -(run.nfSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const n = run.nfN || 0;
  run.nfN = n + 1; // counted once a sequence plays, so that a lost one does not hand the turn on
  const p = plan(ctx, n);
  const tree = scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p, tree);
}

defineSeason({
  id: "noel-fr",
  name: "Noël",
  cultures: ["france"],
  date: DATE.fixed(12, 24, 12, 25),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 1 } },
  snowCaps: true,
  play: noelFr,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a child", select: '[data-sf-actor="kid"]' },
    decor: { name: "the tree", id: "tree", min: 1 },
  },
  internals: {
    ART, NF_PAL, PEOPLE, KID, ADULT, PERE_NOEL, PN_FRAMES, HOTTE, CRIB, CRIB_EMPTY, CRIB_FILLED, CALENDAR, TABLE, BUCHE_CARRY, SHOES, SHOE_INK, SHOES_CARRY,
    NF_TREE, GIFTS, LAID, BUCHE, NOT_YET, EMPTY, FILLED, STAND, REACH, KNEEL, GIVE, plan, weatherOf, people, sprites,
  },
});
} // end of the show's own code
}
