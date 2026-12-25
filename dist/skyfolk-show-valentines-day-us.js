// Skyfolk 0.3.3, show file "valentines-day-us": built from src/seasons/valentines-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "valentines-day-us";
export const helpers = ["diary","props","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, bob, cardLeg, cardSpots, cast, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeIn, fadeOut, firstBox, flyby, fr, frameHtml, grid, groupPass, lazyArt, legDir, line, mirror, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propLeg, propLive, propSet, px, rise, route, routeStepIn, routeStepOut, routeToCard, safe, setFrame, shadesAt, shadesOn, shown, snowTop, spotFrame, stamp, steadyGlowHtml, stretchLeg, tint, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// valentines-day-us: Valentine's Day (USA, 14 Feb; lead-up 13 Feb: a child cuts and pastes paper-lace cards for the class at a table, a grown-up writes one more by the lamp and posts it at dusk; the day: a card taken from the letterbox at dawn, schoolchildren swap small cards and leave some on the teacher's table by day, cards for friends and family, red roses and a heart-shaped box from dusk; two doves on a card all day and now and then a small winged Cupid letting paper hearts fall)
//
// Cards, flowers and sweets as tokens of love and friendship, for every
// age: children and classmates first, then friends and family, then
// sweethearts (one couple young, one elderly). Nothing is written on
// anything: cards, envelopes and the box carry hearts and lace only, and no
// card or sweet maker's look. The letterbox is a plain grey-green box on a
// wooden post. Cupid is a small winged child in a white tunic with a pink
// sash, as on a greeting card; his arrow rests on his bow and is never
// drawn or loosed: he only lets paper hearts fall on the cards.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   13 February (the lead-up, the show's own): in the small hours a parent
//     writes one card at the table by lamplight ("write"); from dawn to the
//     afternoon a child cuts and pastes cards for the class and the pile on
//     the table grows to six ("make", its floor 0, 2, 4 by phase); at dusk
//     and in the evening the cards are tied up and the parent posts one
//     more in the letterbox ("seal").
//   14 February: the doves asleep and an envelope in the letterbox in the
//     small hours ("roost"); at dawn the card is taken out ("mail", once),
//     then the class; by day three children swap small cards and leave some
//     on the teacher's table ("class"); cards between friends and family
//     ("hand"); from dusk red roses, then the heart-shaped box ("sweet").
//   All day the two doves stand close on a card (they bow, raise their
//     bills, a heart now and then; asleep at night), and every third
//     sequence Cupid flies over (not in a storm or exceptional weather).
// The date remembers the pile (pile), the posted card (posted) and the card
// taken out (taken). Weather: the shared looks on every walker; indoors at
// the table nothing for the weather; doves hunched in rain, storm, frost and
// the exceptional, a wing lifted in the wind; snow on the doves and the
// letterbox; Cupid with a soft glow at night and in fog.

// ---- art
const VD_PAL = {
  ...PAL,
  p: "#f3a6b6", R: "#d8344a", c: "#fff6ea", L: "#e7d3cf", G: "#4f8a4a", m: "#7d8f86", M: "#5d6d66", D: "#c9ccd6", F: "#f4f4f8", i: "#f0d890",
  t: "#2f8f8a", j: "#d8a93a", q: "#7a4f9a", h: "#b9b9c2", x: "#3d4a6b", z: "#8a5a8a", 1: "#c68a5e", 2: "#8d5a3b", 3: "#5a7fa8", 4: "#c95f7a", 5: "#5f7f4a",
}; // p pink, R rose red, c cream paper, L lace shade, G leaf, m/M letterbox, D/F dove, i wing gold; t teal, j mustard, q purple, h grey hair, x navy, z plum, 1 2 skins, 3 denim, 4 rose wool, 5 green wool

// A child, 10 × 14, facing right: C woolly cap (or hair), H hair, J jacket,
// T trousers. Frames: walk 0-3, jump 4, slip 5, stand 6, hold out 7, sit and
// cut 8, sit and paste 9 (on a stool), cheer 10, wave up 11.
const KID_TOP = ["..........", "...CCCC...", "..CCCCCC..", "..HHssss..", "..Hssskss.", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", ".sJJJJJJs.", "...TTTT..."];
const KID_LEGS = [
  ["..TT..TT..", ".TT....TT.", ".TT....TT.", ".kk....kkk"], ["...TTT....", "...TT.....", "...TT.....", "...kkk...."],
  ["..TT..TT..", "..TT...TT.", "..TT...TT.", "..kk...kkk"], ["...TTT....", "....TT....", "....TT....", "....kkk..."],
  [".TT...TT..", ".kk....kk.", "..........", ".........."], ["TT......TT", "kk......kk", "..........", ".........."],
  ["..TT..TT..", "..TT..TT..", "..TT..TT..", ".kkk..kkk."],
];
const KID_SIT = ["...TTTTTT.", "..bbbb..T.", "...bb...T.", "..bbbb..kk"];
const KID_ARMS = [
  {}, { 8: "..JJJJJJs." }, {}, { 8: "..JJJJJJs." }, { 6: "s.JJJJJJ.s", 8: "..JJJJJJ.." }, { 8: "sJJJJJJJJs" }, {},
  { 7: "..JJJJJJss", 8: ".sJJJJJJ.." }, { 7: "..JJJJJJsw", 8: ".sJJJJJJ.." }, { 8: ".sJJJJJJsw" },
  { 5: "s..ssss..s", 6: ".sJJJJJJs.", 8: "..JJJJJJ.." }, { 3: "..HHssss.s", 4: "..HssskssJ", 5: "...ssss.J.", 6: "..JJJJJJJ.", 8: ".sJJJJJJ.." },
];
const KID_FEET = [0, 1, 2, 3, 4, 5, 6, 6, -1, -1, 6, 6];
const KID = KID_ARMS.map((arms, i) => [...fr(KID_TOP, arms), ...(KID_FEET[i] < 0 ? KID_SIT : KID_LEGS[KID_FEET[i]])]);
const K = { stand: 6, hold: 7, cut: 8, paste: 9, cheer: 10, wave: 11 };

// A grown-up, 12 × 18, facing right: H hair, S scarf, J coat, T trousers.
// Frames: walk 0-3, jump 4, slip 5, stand 6, hold out 7, hand to chest 8,
// sit and write 9 (on a stool), reach up 10 (the letterbox).
const AD_TOP = ["....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHssss...", "....SSSS....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...JJJJJJ...", "...TTTTTT..."];
const AD_LEGS = [
  ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".kk......kkk"],
  ["....TTTT....", "....TTT.....", "....TT......", "....TT......", "....kkk....."],
  ["...TT..TT...", "...TT...TT..", "..TT.....TT.", "..TT.....TT.", "..kk.....kkk"],
  ["....TTTT....", ".....TT.....", ".....TT.....", ".....TT.....", ".....kkk...."],
  ["..TT...TT...", ".TT.....TT..", ".kk......kk.", "............", "............"],
  [".TT......TT.", "TT........TT", "kk........kk", "............", "............"],
  ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "..kkk..kkk.."],
];
const AD_SIT = ["...TTTTTTTT.", "..bbbbb...T.", "...bbb....T.", "...bbb....T.", "..bbbbb...kk"];
const AD_ARMS = [
  {}, { 9: ".sJJJJJJ.s.." }, {}, { 9: ".sJJJJJJ.s.." }, { 6: ".s.JJJJJJ.s.", 9: "...JJJJJJ..." }, { 8: "sJJJJJJJJJJs", 9: "...JJJJJJ..." }, {},
  { 7: "..JJJJJJJJss", 9: "..sJJJJJJ..." }, { 8: "..JJJJJssJ..", 9: "...JJJJJJ..." }, { 9: "..sJJJJJJJsy" },
  { 2: "...HHsssss.s", 3: "...Hssskss.J", 4: "...HHssss.J.", 5: "....SSSS.J..", 9: "..sJJJJJJ..." },
];
const AD_FEET = [0, 1, 2, 3, 4, 5, 6, 6, 6, -1, 6];
const ADULT = AD_ARMS.map((arms, i) => [...fr(AD_TOP, arms), ...(AD_FEET[i] < 0 ? AD_SIT : AD_LEGS[AD_FEET[i]])]);
const A = { stand: 6, hold: 7, chest: 8, write: 9, reach: 10 };

// The cast: one child and one grown-up drawn once, tinted (skin "s" may be
// recoloured: three skin tones). Two of the children wear a woolly cap.
const KIDS = {
  kidA: { C: "e", H: "a", J: "r", T: "3" },
  kidB: { C: "k", H: "k", J: "t", T: "x", s: "2" },
  kidC: { C: "y", H: "y", J: "j", T: "u" },
  kidD: { C: "p", H: "b", J: "q", T: "k", s: "1" },
};
const GROWN = {
  parent: { H: "a", S: "y", J: "5", T: "x" },
  teacher: { H: "b", S: "4", J: "4", T: "a" },
  friend: { H: "k", S: "R", J: "u", T: "k", s: "2" },
  friendB: { H: "y", S: "t", J: "j", T: "x" },
  elder: { H: "h", S: "p", J: "z", T: "a" },
  elderB: { H: "h", S: "y", J: "b", T: "k", s: "1" },
  sweetA: { H: "a", S: "R", J: "x", T: "k", s: "1" },
  sweetB: { H: "b", S: "p", J: "d", T: "a" },
};
const PEOPLE = Object.fromEntries([...Object.entries(KIDS).map(([k, m]) => [k, tint(KID, m, "s")]), ...Object.entries(GROWN).map(([k, m]) => [k, tint(ADULT, m, "s")])]);

// The doves, a pair on one card top (two doves 9 × 7 facing each other, 19 × 7).
// Frames: 0 stand, 1 bow, 2 bills raised, 3 fluffed and hunched, 4 asleep
// (heads tucked), 5 one lifts a wing, 6 one awake beside the other asleep.
const DOVE = [
  ["......FF.", ".....FFkp", "..DDFFFF.", ".DDDDFFF.", "DDDDDFFF.", ".DDDFFF..", "....p.p.."],
  [".........", ".........", "..DDFFF..", ".DDDDFFFF", "DDDDDFFkp", ".DDDFFF..", "....p.p.."],
  ["......FFp", ".....FFk.", "..DDFFF..", ".DDDDFF..", "DDDDDFF..", ".DDDFF...", "....p.p.."],
  [".........", "......FF.", "..DDFFFkp", ".DDDDFFFF", "DDDDDDFFF", ".DDDDFFF.", "...p.p..."],
  [".........", ".........", "..DDDFF..", ".DDDDFFF.", "DDDDDFFFF", ".DDDDFFF.", "...p.p..."],
  ["..D...FF.", "..DD.FFkp", "..DDFFFF.", ".DDDDFFF.", "DDDDDFFF.", ".DDDFFF..", "....p.p.."],
];
const DOVE_PAIRS = [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 0], [4, 0]];
const DOVES = DOVE_PAIRS.map(([a, b]) => DOVE[a].map((row, y) => row + "." + mirror(DOVE[b])[y]));
const DV = { stand: 0, bow: 1, bill: 2, hunched: 3, asleep: 4, wing: 5, stir: 6 };

// Cupid, 16 × 14, flying right: blond curls, a white tunic with a pink sash
// across it, gold wings (0 up, 1 down), his leading hand on the bow (column
// BOW) with its string straight (column STRING) and the arrow lying across
// the grip (row ARROW), never drawn back.
const BOW = 13, STRING = 12, ARROW = 5;
function cupid(up) {
  const g = grid(16, 14), [P, H, V] = pen(g);
  H(5, 7, 0, "y"); H(4, 8, 1, "y"); P(4, 2, "y"); H(5, 8, 2, "s"); P(7, 2, "k"); H(5, 8, 3, "s"); H(5, 7, 4, "s");
  for (let y = 5; y <= 7; y++) H(4, 8, y, "n");
  H(5, 8, 8, "n");
  [[4, 5], [5, 6], [6, 7], [7, 8]].forEach(([x, y]) => P(x, y, "p"));
  H(4, 5, 9, "s"); P(3, 10, "s"); H(7, 7, 9, "s"); P(7, 10, "s"); P(8, 11, "s");
  if (up) { P(3, 1, "i"); H(2, 3, 2, "i"); H(1, 3, 3, "i"); H(0, 3, 4, "i"); H(1, 3, 5, "i"); P(2, 6, "w"); }
  else { H(1, 3, 6, "i"); H(0, 3, 7, "i"); H(0, 2, 8, "i"); P(1, 9, "i"); P(3, 5, "w"); }
  P(STRING, 1, "a"); P(STRING, 11, "a"); V(BOW, 2, 10, "a"); V(STRING, 2, 10, "w");
  H(9, BOW, 6, "s"); // the arm, its hand on the grip
  H(9, 14, ARROW, "l"); P(9, ARROW, "p"); P(15, ARROW, "k"); // the arrow resting on the bow
  return out(g);
}
const CUPID = [cupid(true), cupid(false)];

// The table, 24 × 12: frame 0 paper, scissors and the paste pot; 1-6 that
// many finished cards fanned on it (the tools beside them); 7 the cards in
// envelopes, tied in a bundle; 8-17 the teacher's table, bare, then with 1
// to 9 small cards, one laid at a time. The home table has a little lamp (its glow from dusk).
const PILE_MAX = 6, BUNDLE = 7, TEACHER = 8, TEACHER_MAX = TEACHER + 9;
const CARD5 = [["LcLcL", "cRcRc", "cRRRc", "LcRcL"], ["LcLcL", "cpcpc", "cpppc", "LcpcL"]];
const SMALL_AT = [[2, 5], [7, 5], [12, 5], [4, 3], [10, 3], [15, 5], [7, 1], [13, 3], [1, 3]];
function table(f) {
  let g = grid(24, 12);
  const [P, H, V] = pen(g);
  H(0, 23, 7, "b"); H(1, 22, 8, "a"); V(2, 9, 11, "a"); V(21, 9, 11, "a");
  if (f < TEACHER) { H(20, 23, 1, "j"); H(19, 23, 2, "j"); V(21, 3, 6, "a"); H(20, 22, 6, "a"); } // the lamp
  if (f <= PILE_MAX) { P(16, 6, "R"); P(16, 5, "R"); P(17, 5, "D"); P(17, 4, "D"); H(18, 19, 5, "w"); H(18, 19, 6, "w"); P(19, 4, "l"); P(19, 3, "l"); } // scissors, the paste pot and its brush
  let rows = out(g);
  if (f === 0) rows = stamp(rows, ["..ppppp", "nnnnnnn"], 3, 5);
  else if (f <= PILE_MAX) for (let k = 0; k < f; k++) rows = stamp(rows, CARD5[k % 2], 1 + 2 * k, 3 - (k % 2));
  else if (f === BUNDLE) rows = stamp(rows, ["....R.R...", "cccccRcccc", "LLLLLRLLLL", "RRRRRRRRRR", "LLLLLRLLLL", "cccccRcccc"], 5, 1);
  else for (let k = 0; k < f - TEACHER; k++) rows = stamp(rows, ["cRc", "LcL"], SMALL_AT[k][0], SMALL_AT[k][1]);
  return rows;
}
const TABLE = Array.from({ length: TEACHER_MAX + 1 }, (_, f) => table(f));

// The letterbox, 9 × 16: a plain grey-green box on a wooden post with a
// slot; 0 shut, 1 an envelope's corner in the slot, 2 open and empty; 3-5
// the same with one white row of snow on top.
function letterbox(f, snow) {
  const g = grid(9, 16), [P, H, V] = pen(g);
  H(1, 7, 2, "m");
  for (let y = 3; y <= 7; y++) H(0, 8, y, "m");
  H(0, 8, 8, "M"); V(3, 9, 15, "b"); V(4, 9, 15, "a"); H(2, 6, 15, "a");
  if (f === 2) { for (let y = 3; y <= 7; y++) H(1, 7, y, "k"); H(0, 8, 9, "m"); H(0, 8, 10, "M"); }
  else { H(2, 6, 4, "k"); if (f === 1) { H(3, 5, 3, "c"); P(4, 4, "c"); } }
  if (snow) H(1, 7, 1, "n");
  return out(g);
}
const LETTERBOX = [0, 1, 2, 0, 1, 2].map((f, i) => letterbox(f, i > 2));

// Small things: a card with a paper-lace edge (red or pink heart), a small
// card, an envelope, red roses in a paper cone, the heart-shaped box (shut,
// open with the chocolates), a paper heart (red, pink).
const CARD = [["LcLcL", "cRcRc", "cRRRc", "LcRcL", "cLcLc"], ["LcLcL", "cpcpc", "cpppc", "LcpcL", "cLcLc"]];
const SMALL = [["LcL", "cRc", "LcL"], ["LcL", "cpc", "LcL"]];
const ENVELOPE = [["ccccc", "LcccL", "cLRLc", "ccccc"]];
const ROSES = [[".RR.RR.", ".RRdRR.", "..RRR..", ".G.G.G.", ".nGGGn.", ".nnGnn.", "..nnn..", "..nnn..", "...n..."]];
const HEART_BOX = [
  [".RRR.RRR.", "RRRRpRRRR", "ppppppppp", "RRRRpRRRR", ".RRRpRRR.", "..RRpRR..", "....R...."],
  [".ddd.ddd.", "dcacacacd", "dacacacad", "dcacacacd", ".dacacad.", "..dcacd..", "....d...."],
];
const HEART = [".R.R.", "RRRRR", "RRRRR", ".RRR.", "..R.."];

const art = (frames, o) => ({ frames, pal: VD_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, f]) => [
    [k, art(f)], [`${k}Snow`, art(snowTop(f, { rel: true }), { ring: false })], [`${k}Shades`, art(shadesOn(f, shadesAt()), { ring: false })],
  ])),
  doves: art(DOVES), doveSnow: art(snowTop(DOVES, { rel: true }), { ring: false }),
  cupid: art(CUPID), table: art(TABLE), letterbox: art(LETTERBOX),
  card: art(CARD), small: art(SMALL), envelope: art(ENVELOPE), roses: art(ROSES), heartBox: art(HEART_BOX),
  heart: art([HEART]), heartPink: art([HEART.map((r) => r.replace(/R/g, "p"))]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it)
// The pile's floor on the 13th by cell (the small hours … the evening): it
// never waits for an earlier phase.
const FLOORS = [0, 0, 2, 4, BUNDLE, BUNDLE];
const pileFloor = (c) => FLOORS[c] != null ? FLOORS[c] : 0;
// → { opener (the scene of the even sequences where two take turns: the
// about file lists it first), scene, pile (the table's frame, or null: no
// table), doves (their frame, or null: none), cupid (he may fly), box (the
// letterbox's frame, or null: none) }. st: what the date has seen (pile,
// posted, taken).
function plan(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, none = { doves: null, cupid: false, box: null };
  if (ctx.part !== "day") {
    if (c === 0) return { ...none, scene: "write", pile: 0 };
    if (c <= 3) return { ...none, scene: "make", pile: Math.min(PILE_MAX, Math.max(pileFloor(c), st.pile || 0)) };
    return { ...none, scene: "seal", pile: BUNDLE, box: st.posted ? 1 : 0 };
  }
  const doves = c === 0 || c === 5 ? DV.asleep : WILD(f) || f === "rain" || ctx.band === "freezing" ? DV.hunched : DV.stand;
  const base = { doves, cupid: !WILD(f), pile: null, box: null };
  if (c === 0) return { ...base, scene: "roost", box: st.taken ? 0 : 1 };
  if (c === 1) return st.taken ? { ...base, scene: "class", pile: TEACHER, box: 0 } : { ...base, opener: "mail", scene: "class", pile: TEACHER, box: 1 };
  if (c === 2) return { ...base, scene: "class", pile: TEACHER };
  if (c === 3) return { ...base, opener: "class", scene: "hand", pile: TEACHER };
  if (c === 4) return { ...base, opener: "hand", scene: "sweet" };
  return { ...base, opener: "sweet", scene: "hand" };
}
const SCENE_NAMES = ["write", "make", "seal", "roost", "mail", "class", "hand", "sweet"];
// Who gives what in turn: [giver, taker, thing].
const PAIRS = [["kidB", "elder", "card"], ["friend", "friendB", "card"], ["kidC", "parent", "card"]];
const COUPLES = [["sweetA", "sweetB", "roses"], ["elder", "elderB", "box"]];
// The lamp over the home table: from dusk (the 13th's evening and small hours).
const lampOn = (ctx) => ctx.phase === "dusk" || ctx.phase === "night";

// ---- the decorations of the window: the table, the letterbox, the doves
const lit = (S, d) => (d.f < TEACHER && d.lit ? steadyGlowHtml(30, (21.5 + 1) * 2, 10 + 5, { opacity: 0.6 }) : "") + frameHtml(S.table, d.f, 0, 10, { attrs: `data-f="${d.f}"` });
function tableOn(run, S, ctx, f, cards) {
  const V = run.vd, d = propLive(V.table), lamp = lampOn(ctx);
  if (d) {
    if (f >= TEACHER && d.data.f >= TEACHER) f = Math.max(f, d.data.f); // the cards already laid stay
    propSet(run, d, { f, lit: lamp }, d.data.f !== f);
    return d;
  }
  const own = ownCard(run), avoid = [V.boxEl, V.doveEl].filter(Boolean);
  const c = pickCard(cards, 150, { room: 56, own, avoid }) || pickCard(cards, 60, { own, avoid }) || pickCard(cards, 60, { own });
  if (!c) return (V.table = null);
  V.tableEl = c.el;
  return (V.table = run.decorate({
    id: "table", zone: "centre-top", at: 0.5, w: S.table.w + 4, h: S.table.h + 10, inset: 6, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    data: { f, lit: lamp },
    draw: (box) => { box.el.innerHTML = lit(S, box.data); },
  }));
}
function boxOn(run, S, ctx, f, cards) {
  const V = run.vd, d = propLive(V.box), snow = ctx.family === "snow";
  if (d) { propSet(run, d, { f, snow }, d.data.f !== f); return d; }
  const own = ownCard(run), c = pickCard(cards, 90, { room: 48, own, avoid: [V.tableEl] }) || pickCard(cards, 40, { own, avoid: [V.tableEl] }) || pickCard(cards, 40, { own });
  if (!c) return (V.box = null);
  V.boxEl = c.el;
  return (V.box = run.decorate({
    id: "letterbox", zone: "top-right", w: S.letterbox.w, h: S.letterbox.h, inset: 14, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    data: { f, snow },
    draw: (box) => { box.el.innerHTML = frameHtml(S.letterbox, box.data.f + (box.data.snow ? 3 : 0), 0, 0, { attrs: `data-f="${box.data.f}"` }); },
  }));
}
function dovesOn(run, S, ctx, f, cards) {
  const V = run.vd, d = propLive(V.doves);
  if (d) { setDoves(run, f); return d; }
  const own = ownCard(run), onBox = V.boxEl && cards.find((k) => k.el === V.boxEl && k.width >= 150);
  const c = onBox || pickCard(cards, 70, { own, avoid: [V.tableEl] }) || pickCard(cards, 40, { own });
  if (!c) return (V.doves = null);
  V.doveEl = c.el;
  const snow = ctx.family === "snow";
  return (V.doves = cardSpots(run, "doves", [{ el: c.el, frac: onBox ? 0.45 : 0.75, frame: f }], {
    h: S.doves.h, sprite: () => S.doves,
    drawn: (box, s) => { if (snow) box.el.insertAdjacentHTML("beforeend", frameHtml(S.doveSnow, s.frame || 0, s.x0 - box.x, s.y0 - box.y, { attrs: "data-snow" })); },
  }));
}
// The doves to frame f (their snow with them).
function setDoves(run, f) {
  const d = propLive(run.vd.doves), s = d && d.data.spots[0];
  if (!s || s.frame === f) return;
  spotFrame(d, s, f);
  const box = d.boxes.get(s.el), snow = box && box.el.querySelector("[data-snow]");
  if (snow) setFrame(snow, sprites().doveSnow, f);
}
// The window's things for this sequence's plan; what the plan has no use
// for any more goes (the teacher's table after the afternoon).
function setUp(run, S, ctx, P) {
  const V = run.vd, cards = DECOR.forDecor(run.owner);
  if (P.pile == null) { if (propLive(V.table)) DECOR.retire(V.table); V.table = null; }
  if (P.box == null) { if (propLive(V.box)) DECOR.retire(V.box); V.box = null; }
  if (P.pile != null) tableOn(run, S, ctx, P.pile, cards);
  if (P.box != null) boxOn(run, S, ctx, P.box, cards);
  if (P.doves != null) dovesOn(run, S, ctx, P.doves, cards);
}

// ---- the people
function person(X, C, kind, look = X.look) {
  const { run, S } = X, kid = kind.startsWith("kid"), k = look.hurry ? LOOKS.HURRY : 1;
  const dress = (el) => LOOKS.dress(run, el, look, { umbrella: kid ? [-6, -14] : [-4, -12], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: 60, mouth: kid ? [5, 9] : [7, 9] });
  return C.actor(S[kind], kind, { speed: (kid ? 62 : 56) * k, cycle: 480 / k, dress });
}
const isKid = (a) => a.w < 26;
// Where a held thing is pinned on a figure: in the hand held out (hold),
// at the chest, or carried while walking; 2 px nearer the body under an
// umbrella, and leaning back in the wind.
function hand(a, at, sp, X) {
  const kid = isKid(a), wet = X.look.acc === "umbrella" ? 2 : 0;
  // the thing's bottom edge: by the hand held out, below the chest (a tall
  // bunch of roses or the box held low, clear of the face), at the hip
  const tall = sp.h > 16, x = at === "chest" ? (kid ? 10 : 12) : at === "carry" ? (kid ? 12 : 14) : (kid ? 16 : 20) - wet;
  const bottom = at === "chest" ? (tall ? 36 : 26) : at === "carry" ? (kid ? 28 : tall ? 38 : 30) : 22;
  return [x, bottom - sp.h];
}
function pin(X, a, sp, at, f = 0) {
  const [x, y] = hand(a, at, sp, X), el = wearFrame(a.el, sp, x, y, "prop", f);
  if (windOf(X.ctx) >= 2) el.style.transform = "rotate(-8deg)";
  return el;
}
const heartUp = (X, a, k = 0) => { const p = onActor(a, [a.w / 2 + 4, 6]); rise(X.run, X.run.stage, k % 2 ? X.S.heartPink : X.S.heart, p.x, p.y, { clear: true, up: 26, dx: a.d * 4 }); };
const hold = (C, a, f, ms, d) => $(C.hold([[a, f, d]], ms, 300));
// A child standing on the cards waves up at Cupid while he flies over.
async function waveUp(X, C, list) {
  const kids = list.filter((a) => a && isKid(a));
  if (!X.V.flying || !kids.length) return true;
  await $(C.hold(kids.map((a) => [a, [K.wave, K.stand]]), 1400, 350));
  kids.forEach((a) => C.pose(a, K.stand));
  return true;
}
// A walk to x on leg L with the one slip on ice of the sequence (the route
// family's; never for one carrying the box open, nor along the bottom edge;
// nothing on a short walk).
const stepTo = (X, C, a, L, x, may = true) => $(walkRoute(C, [L], { a, g: 0 }, 0, x, { slip: () => may && !!L.c && X.slip && !(X.slip = false) }));

// ---- the table (write, make, seal's table side): figures step in at it,
// indoors; without a figure's way to it, the pile grows by itself while
// someone strolls along the bottom of the screen
async function tableAlone(X, kind) {
  const { run, S, V, D, P } = X, T = propLive(V.table);
  const grow = async () => {
    if (P.scene !== "make" || !T || T.data.f >= PILE_MAX || !(await run.sleep(3500)) || !propLive(T)) return;
    const f = T.data.f + 1, b = firstBox(T);
    propSet(run, T, f);
    diaryMark(D, "pile", f);
    if (b && DECOR.state === "shown") rise(run, run.stage, S.heart, b.x + 10 + 4 * f, b.y + 14, { clear: true });
  };
  const post = async () => {
    if (P.scene !== "seal" || !propLive(V.box) || !(await run.sleep(5000))) return;
    propSet(run, V.box, { f: 1 });
    diaryMark(D, "posted");
  };
  await Promise.all([castPass(run, { side: X.side, legs: null }, async (C) => C.stroll(person(X, C, kind), X.side, 11000)), grow(), post()]);
}
async function atTable(X, mode) {
  const { run, S, ctx, V, D } = X, T = propLive(V.table), at = T && propLeg(run, T, 48);
  if (!at || !at.box) return tableAlone(X, mode === "make" ? "kidA" : "parent");
  const inLook = LOOKS.of(ctx, { indoor: true });
  return castPass(run, { side: X.side, legs: [at.leg], stand: 6 }, async (C, legs) => {
    const L = legs[0], b = at.box, Y = { C, L }, left = onLeg(L, b.x - 6), right = onLeg(L, b.x + b.w + 6);
    if (mode === "write") {
      const pa = person(X, C, "parent", inLook);
      await routeStepIn(Y, pa, left, 1, 900, L.y, A.write);
      await hold(C, pa, A.write, 1400, 1);
      bob(run, pa, [0, 1, 0, -1, 0], { duration: 700, iterations: 3 }, "X"); // the pencil moves over the card
      await hold(C, pa, A.write, 2200, 1);
      let p = pin(X, pa, S.card, "chest", 1);
      await hold(C, pa, A.chest, 1500, 1);
      heartUp(X, pa, 1);
      await $(C.wait(1200));
      p.remove();
      p = pin(X, pa, S.envelope, "hold");
      await hold(C, pa, A.hold, 1500, 1);
      p.remove();
      nod(run, pa);
      await $(C.wait(900));
      return routeStepOut(Y, pa, -1);
    }
    const kid = person(X, C, "kidA", inLook), pa = person(X, C, "parent", inLook);
    await Promise.all([routeStepIn(Y, kid, left, 1, 800, L.y, K.cut), C.wait(400).then((ok) => ok && routeStepIn(Y, pa, right, -1))]);
    if (mode === "seal") {
      const n = X.seq % 2 ? [K.hold, K.stand] : [K.cheer, K.stand];
      await $(C.hold([[kid, n, 1]], 2600, 420));
      nod(run, pa);
      heartUp(X, kid);
      await $(C.wait(1400));
      return Promise.all([routeStepOut(Y, kid, -1), routeStepOut(Y, pa, 1)]);
    }
    const f0 = T.data.f;
    if (f0 >= PILE_MAX) { // done: the top card held up, a cheer
      const p = pin(X, kid, S.card, "hold");
      await hold(C, kid, K.hold, 1400, 1);
      p.remove();
      await $(C.hold([[kid, [K.cheer, K.stand], 1], [pa, A.chest, -1]], 2400, 400));
      heartUp(X, pa);
    } else {
      await $(C.hold([[kid, [K.cut, K.cut, K.paste, K.paste], 1]], 3600, 450));
      const p = pin(X, kid, S.card, "hold", f0 % 2);
      await hold(C, kid, K.hold, 1300, 1);
      heartUp(X, kid, f0);
      p.remove();
      propSet(run, T, f0 + 1);
      diaryMark(D, "pile", f0 + 1);
      nod(run, pa);
      await $(C.wait(1200));
      if (f0 + 1 >= PILE_MAX) await $(C.hold([[kid, K.cheer, 1], [pa, A.chest, -1]], 1600, 400));
    }
    C.pose(pa, A.stand, -1); C.pose(kid, K.stand, 1);
    await $(C.wait(700));
    return Promise.all([routeStepOut(Y, kid, -1), routeStepOut(Y, pa, 1)]);
  });
}

// ---- the letterbox (seal's posting, mail): a walk over the cards to it,
// out of doors in the weather's look
function boxRoute(X) {
  const bx = propLive(X.V.box), b = bx && firstBox(bx);
  return b ? { b, r: routeToCard(X.run, b.card.el, X.side, { room: 48 }) } : null;
}
async function atBox(X, C, legs, k, b, kind, mode) {
  const { run, S, D, V } = X, L = legs[k], m = { a: person(X, C, kind) }, a = m.a, cx = b.x + b.w / 2;
  let held = mode === "post" ? pin(X, a, S.envelope, "carry") : null;
  const x = onLeg(L, cx + (legDir(L) > 0 ? -1 : 1) * 16);
  await $(walkRoute(C, legs, m, k, x, { slip: () => X.slip && !(X.slip = false) }));
  const d = Math.sign(cx - a.x) || 1;
  await hold(C, a, A.reach, 700, d);
  if (mode === "post") {
    held.remove();
    propSet(run, V.box, { f: 1 });
    diaryMark(D, "posted");
  } else {
    propSet(run, V.box, { f: 2 });
    await $(C.wait(700));
    held = pin(X, a, S.envelope, "hold");
    C.pose(a, A.hold, d);
    diaryMark(D, "taken");
    await $(C.wait(800));
    propSet(run, V.box, { f: 0 });
    held.remove();
    held = pin(X, a, S.card, "chest");
    C.pose(a, A.chest, d);
  }
  heartUp(X, a);
  await $(C.wait(1500));
  C.pose(a, A.stand, d);
  return walkOff(C, legs, m, {});
}

// ---- the scenes
async function seal(X) {
  const { run, V } = X, T = propLive(V.table), at = T && propLeg(run, T, 48), go = boxRoute(X);
  if (!go || !go.r) return atTable(X, "seal").then(() => (propLive(V.box) ? tableAlone(X, "parent") : true));
  const inLook = LOOKS.of(X.ctx, { indoor: true });
  return castPass(run, { side: X.side, legs: go.r.legs, stand: 6 }, async (C, legs) => {
    const kidBeat = async () => {
      if (!at || !at.box) return true;
      const L = at.leg, Y = { C, L }, kid = person(X, C, "kidA", inLook);
      await routeStepIn(Y, kid, onLeg(L, at.box.x - 6), 1, 800, L.y, K.stand);
      await $(C.hold([[kid, X.seq % 2 ? [K.hold, K.stand] : [K.cheer, K.stand], 1]], 3200, 420));
      heartUp(X, kid);
      await $(C.wait(3500));
      return routeStepOut(Y, kid, -1);
    };
    await Promise.all([kidBeat(), C.wait(600).then((ok) => ok && atBox(X, C, legs, go.r.k, go.b, "parent", "post"))]);
  });
}
async function mail(X) {
  const go = boxRoute(X);
  if (!go || !go.r) {
    await Promise.all([castPass(X.run, { side: X.side, legs: null }, async (C) => C.stroll(person(X, C, "friend"), X.side, 10000)),
      X.run.sleep(4500).then((ok) => { if (ok && propLive(X.V.box)) { propSet(X.run, X.V.box, { f: 0 }); diaryMark(X.D, "taken"); } })]);
    return;
  }
  return castPass(X.run, { side: X.side, legs: go.r.legs, stand: 6 }, async (C, legs) => atBox(X, C, legs, go.r.k, go.b, "friend", "mail"));
}
// The small hours of the 14th: the doves asleep, the envelope in the box;
// one dove lifts its head and settles again.
async function roost(X) {
  const { run } = X;
  if (!(await run.sleep(3500))) return;
  setDoves(run, DV.stir);
  if (!(await run.sleep(2400))) return;
  setDoves(run, DV.asleep);
  if (!(await run.sleep(2500))) return;
  // a passer-by by lantern light, so a figure is always there
  await castPass(run, { side: X.side }, async (C, legs) => {
    const a = person(X, C, "friendB");
    if (!legs) return C.stroll(a, X.side, 9000);
    return walkOff(C, legs, { a }, { slip: () => X.slip && !(X.slip = false) });
  });
}
// The class: children walk to the teacher's table (indoors at the stop),
// swap small cards with each other and lay one each on the table.
async function klass(X) {
  const { run, S, V, ctx } = X, T = propLive(V.table), b = T && firstBox(T), r = b ? routeToCard(run, b.card.el, X.side, { room: 48, whole: true }) : null;
  const legs = r ? r.legs : null;
  return castPass(run, { side: X.side, legs, stand: 6 }, async (C, lg) => {
    const L = lg && lg[r.k], d = L ? legDir(L) : X.side;
    if (L) stretchLeg(L, L.x0 - d * 300, L.x1 + d * 300, 14);
    const room = L ? Math.abs(L.x1 - L.x0) : innerWidth, three = room >= 200 && !X.narrow;
    const M = (three ? ["kidA", "kidB", "kidC"] : ["kidD", "kidB"]).map((k) => ({ a: person(X, C, k) }));
    let teacher = null;
    const tx = b && L ? onLeg(L, d > 0 ? b.x + b.w + 8 : b.x - 8) : null, sx = b && L ? (d > 0 ? b.x - 6 : b.x + b.w + 6) : innerWidth / 2;
    if (L && b) teacher = person(X, C, "teacher", LOOKS.of(ctx, { indoor: true }));
    if (teacher) await routeStepIn({ C, L }, teacher, tx, -d);
    // out of doors (no table to step in at) nothing is tossed under umbrellas or in the wind
    const toss = teacher || (X.look.acc !== "umbrella" && windOf(ctx) < 2);
    const swapCards = async () => {
      const kids = M.map((m) => m.a), order = !toss ? [] : kids.length === 3 ? [[0, 1], [1, 2], [2, 0], [1, 0], [2, 1], [0, 2]] : [[0, 1], [1, 0]];
      for (const [i, j] of order) {
        const p = kids[i], q = kids[j], dd = Math.sign(q.x - p.x) || p.d;
        C.pose(p, K.hold, dd);
        await $(C.toss(S.small, (i + j) % 2, onActor(p, [p.w / 2 + 8, 16]), onActor(q, [q.w / 2, 18]), 8, 560));
        C.pose(p, K.stand, d);
        await $(C.wait(160));
      }
      if (teacher && propLive(T)) for (const p of kids) {
        C.pose(p, K.hold, d);
        await $(C.toss(S.small, 0, onActor(p, [p.w / 2 + 8, 16]), { x: b.x + b.w / 2 + (Math.random() - 0.5) * 20, y: b.y + 26 }, 10, 520));
        propSet(run, T, Math.min(TEACHER_MAX, T.data.f + 1), false);
        C.pose(p, K.stand, d);
      }
      if (teacher) {
        await hold(C, teacher, A.chest, 300, -d);
        heartUp(X, teacher); heartUp(X, teacher, 1);
        await $(C.wait(1400));
        C.pose(teacher, A.stand, -d);
      } else kids.forEach((p, i) => heartUp(X, p, i));
      await waveUp(X, C, kids);
      return true;
    };
    const stop = { leg: lg ? r.k : 0, x: sx, indoor: !!teacher, ends: !!lg, action: swapCards };
    await groupPass(C, lg, M, { side: X.side, gap: 22, formation: "line", beat: "all", stand: 6, stops: [stop], slip: X.slip && { leg: 0, frame: 5, min: 90 } });
    if (teacher) await routeStepOut({ C, L }, teacher, d);
  });
}
// Two figures come onto one wide card from both ends, meet in the middle,
// a card, the roses or the box changes hands, and both walk off one way.
async function meet(X, kind) {
  // the evening opens with the box of chocolates, dusk with the roses
  const { run, S, V } = X, list = kind === "sweet" ? COUPLES : PAIRS, first = kind === "sweet" && cell(X.ctx) === 5 ? 1 : 0;
  const n = (V[kind] = (V[kind] || 0) + 1) - 1 + first, [gk, tk, thing] = list[n % list.length];
  const cards = DECOR.forPass(run.owner), c = cards.length >= 2 ? pickCard(cards, 110, { room: 48, own: ownCard(run) }) : null;
  const side = X.side;
  return castPass(run, { side, legs: c ? [cardLeg(c, side, 16)] : null, stand: 6 }, async (C, legs) => {
    const L = legs ? legs[0] : edgeLeg(side, 30), d = legDir(L), mid = (L.x0 + L.x1) / 2;
    const g = person(X, C, gk), t = person(X, C, tk), gap = isKid(g) ? 13 : 15;
    const sp = thing === "roses" ? S.roses : thing === "box" ? S.heartBox : S.card, look = thing === "card" ? n % 2 : 0;
    let held = pin(X, g, sp, "carry", look);
    if (legs) await Promise.all([C.drop(g, L, L.x0, d), C.wait(500).then((ok) => ok && C.drop(t, L, L.x1, -d))]);
    else { // along the bottom edge: a brisker walk across the screen
      g.speed = t.speed = Math.max(g.speed, innerWidth / 10);
      C.place(g, L.x0, L.y, d); C.place(t, L.x1, L.y, -d);
    }
    await Promise.all([stepTo(X, C, g, L, mid - d * gap, thing !== "box"), stepTo(X, C, t, L, mid + d * gap, false)]);
    held.remove();
    held = pin(X, g, sp, "hold", look);
    await hold(C, g, isKid(g) ? K.hold : A.hold, 1100, d);
    held.remove();
    held = pin(X, t, sp, "chest", look);
    C.pose(g, isKid(g) ? K.stand : A.stand, d);
    C.pose(t, A.chest, -d);
    heartUp(X, t, n);
    if (thing !== "card") heartUp(X, g, n + 1);
    await $(C.wait(1300));
    if (thing === "box") { // opened, each takes one
      setFrame(held, S.heartBox, 1);
      await $(C.wait(900));
      nod(run, g); nod(run, t);
      await $(C.wait(1000));
    }
    await waveUp(X, C, [g]);
    C.pose(t, A.stand, d);
    await $(C.wait(500));
    // both walk off the giver's way
    const off = async (a, lag) => {
      if (!(await C.wait(lag))) return false;
      await stepTo(X, C, a, L, L.x1, false);
      return legs ? C.exit(a, d) : true;
    };
    await Promise.all([off(t, 0), off(g, 450)]);
  });
}
const SCENES = {
  write: (X) => atTable(X, "write"),
  make: (X) => atTable(X, "make"),
  seal,
  roost,
  mail,
  class: klass,
  hand: (X) => meet(X, "hand"),
  sweet: (X) => meet(X, "sweet"),
};

// ---- running through every sequence of the 14th: the doves, and Cupid
async function doveLoop(X) {
  const { run, S, V, P, ctx } = X, d = propLive(V.doves);
  if (!d || P.doves == null || P.doves === DV.asleep || P.doves === DV.hunched) return;
  const wind = windOf(ctx) >= 2, steps = [DV.bow, DV.stand, DV.bill, DV.stand];
  for (let i = 0; !X.over; i++) {
    if (!(await run.sleep(2400 + Math.random() * 1400)) || X.over || !propLive(d)) return;
    const f = wind && i % 3 === 2 ? DV.wing : steps[i % steps.length], s = d.data.spots[0];
    setDoves(run, f);
    if (f === DV.bill && s.cx != null && DECOR.state === "shown") rise(run, run.stage, i % 8 < 4 ? S.heart : S.heartPink, s.cx, s.y0 + 4, { clear: true, up: 22, dx: 0 });
  }
}
function cupidOver(X) {
  const { run, S, ctx, V, narrow } = X, dir = (V.cupidDir = -(V.cupidDir || -1)), soft = ctx.phase === "night" || ctx.family === "fog";
  V.flying = true;
  return flyby(run, {
    sprite: S.cupid, name: "cupid", dir, ms: 7000, frames: 2, frameMs: 280, glow: soft ? { size: 60 } : undefined,
    drop: { sprites: [S.heart, S.heartPink], name: "paper-heart", n: narrow ? 1 : 2 },
  }).then((ok) => { V.flying = false; return ok; });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), V = run.vd || (run.vd = { seq: 0 }), seq = V.seq++, side = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "vdDate"), P = plan(ctx, D.st), look = LOOKS.of(ctx), narrow = innerWidth < 600;
  const scene = P.opener && seq % 2 === 0 ? P.opener : P.scene;
  setUp(run, S, ctx, P);
  const X = { run, S, ctx, P, D, V, seq, side, look, narrow, slip: !!look.slip, over: false };
  const every = narrow ? 4 : 3;
  if (P.cupid && seq % every === 0) cupidOver(X);
  const doves = doveLoop(X);
  await safe(() => SCENES[scene](X));
  X.over = true;
  await doves;
  return run.sleep(1200);
}

defineSeason({
  id: "valentines-day-us",
  name: "Valentine's Day",
  since: "0.3.2",
  cultures: ["usa"],
  region: "nationwide",
  date: DATE.fixed(2, 14),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the doves", id: "doves", min: 1 },
  },
  internals: {
    ART, sprites, PEOPLE, KIDS, GROWN, K, A, DV, DOVES, CUPID, BOW, STRING, ARROW, TABLE, LETTERBOX, PILE_MAX, BUNDLE, TEACHER, TEACHER_MAX, FLOORS,
    PAIRS, COUPLES, SCENES: SCENE_NAMES, plan, pileFloor, lampOn,
  },
});
} // end of the show's own code
}
