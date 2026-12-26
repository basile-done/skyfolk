// Skyfolk 0.3.4, show file "eid-al-fitr-us": built from src/seasons/eid-al-fitr-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "eid-al-fitr-us";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, KF, LOOKS, PAL, blankFirst, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, lampsLit, lazyArt, mirror, nod, onCardEl, out, ownCard, padTo, pen, propDrop, propLive, propSet, px, shadesOn, shown, snowTop, stamp, steadyGlowHtml, sway, sweat, walkRoute, windOf, zoneBox } = K;
{ // the show's own code
// eid-al-fitr-us: Eid al-Fitr (USA, 1 Shawwal by the calculated calendar, the day only: a family in new clothes visits relatives, with an embrace and a wrapped gift for the child, a breakfast table with sugared cookies, a balloon fair in the afternoon, lit windows from dusk)
//
// Family customs only. One house stands on one card: the family's own, with
// a breakfast table beside it; for a visit it fades into a relative's house
// (the aunt's or the uncle's, roof, walls and door their own) before the
// family walks over the cards to it. plan() picks the scene
// from the time of day and what the date has already seen:
//   small hours   ready: the mother looks at the child's new outfit by the
//                 door and the covered plate; no children
//   dawn          dress (the child puts the new outfit on, father and child
//                 hug), then lay (the table is laid), then ready
//   morning       breakfast once, then the visit
//   afternoon     the visit, taking turns with the balloon fair
//   dusk          the visit, by lamplight, taking turns with the family at
//                 the table
//   evening       the visit, taking turns with the family at the table
// A visit ends with an embrace and a wrapped gift for the child. Nothing runs
// backwards: the outfit, the table and the gift stay as the date left them.
// Without a card to stand on the same figures walk along the bottom edge.

// ---- art
const EA_PAL = {
  ...PAL,
  T: "#1f9a92", t: "#14706a", // the mother's dress and headscarf
  G: "#f2c443", // gold bands
  B: "#3558c8", C: "#efe6cc", // the father's tunic and trousers
  O: "#f0705a", // the child's new dress
  J: "#8fa0b4", // morning clothes
  M: "#8a3f7a", E: "#3f8f4a", z: "#b9b9b9", // the aunt, the uncle, grey hair
  R: "#b0553a", Q: "#86402e", W: "#f2e6c8", H: "#d2c4a0", F: "#8f6a46", // the house
  D: "#2e5f9e", X: "#3f7a46", // the family's door, the uncle's door
  A: "#5b6f86", I: "#465a70", N: "#efd9c9", P: "#d3b9a6", // the aunt's house: slate roof, peach walls (her door is plum)
  U: "#7a5a3a", Y: "#5e4329", Z: "#d7e3f0", K: "#b3c3d6", // the uncle's house: brown roof, pale blue walls
  V: "#9fc4d8", L: "#ffd98a", // the window by day, lit
  p: "#d9a04a", q: "#fff6e0", // cookie and its sugar
  j: "#c4794a", // the clay jug and bread
  m: "#d8489c", // balloon animal
};

// A grown-up facing right, 18 × 22. o: hair, scarf, top, low (the lower
// half), long (a dress to the ankles), trim, beard, dy (bent), sit, arm, legs,
// hold ("plate" or "outfit").
const ARMS = {
  side: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], reach: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
  carry: [[1, 1], [2, 1], [3, 1], [4, 1]], wave: [[1, 0], [2, -1], [2, -2], [2, -3], [2, -4]],
  low: [[1, 1], [2, 2], [3, 3], [3, 4]], lap: [[1, 1], [2, 2], [3, 2]],
};
function adult(o) {
  const g = grid(18, 22), [P, H] = pen(g), sit = !!o.sit, top = (o.dy || 0) + (sit ? 3 : 0);
  const A = o.top, U = o.low, N = o.hair;
  H(5, 9, top, o.scarf || N); H(4, 10, 1 + top, o.scarf || N);
  if (o.scarf) { for (let y = 2; y <= 8; y++) H(3, 4, y + top, o.scarf); H(5, 7, 7 + top, o.scarf); }
  else { P(4, 2 + top, N); P(4, 3 + top, N); if (o.bun) { H(2, 3, 1 + top, N); H(2, 3, 2 + top, N); } }
  for (let y = 2; y <= 6; y++) H(5, 10, y + top, "s");
  P(8, 3 + top, "k"); P(10, 3 + top, "k");
  if (o.beard) { H(7, 10, 6 + top, N); P(10, 5 + top, N); }
  H(7, 8, 7 + top, "s");
  const bot = sit ? 16 : o.long ? 19 : 17;
  for (let y = 8 + top; y <= bot; y++) H(o.long && y > 14 ? 3 : 4, o.long && y > 14 ? 11 : 10, y, y > 13 ? U : A);
  if (o.trim) { H(6, 9, 8 + top, o.trim); H(o.long ? 3 : 4, o.long ? 11 : 10, sit ? 16 : bot, o.trim); }
  if (sit) {
    for (let y = 17; y <= 18; y++) H(4, 13, y, U);
    for (let y = 19; y <= 20; y++) H(12, 13, y, U);
    H(12, 15, 21, "a");
  } else {
    const [a, b] = o.legs || [0, 0];
    for (let y = bot + 1; y <= 20; y++) { const s = (y - bot) / (21 - bot), x = Math.round(a * s), w = Math.round(b * s); H(5 + x, 6 + x, y, o.long ? "s" : U === A ? "C" : U); H(8 + w, 9 + w, y, o.long ? "s" : U === A ? "C" : U); }
    H(4 + a, 6 + a, 21, "a"); H(8 + b, 10 + b, 21, "a");
  }
  const path = ARMS[o.arm || "side"];
  path.forEach(([dx, dy], i) => P(10 + dx, 9 + top + dy, i === path.length - 1 ? "s" : A));
  const hy = 9 + top;
  if (o.hold === "plate") { H(13, 15, hy - 2, "p"); P(14, hy - 3, "q"); H(12, 16, hy - 1, "q"); H(11, 17, hy, "n"); }
  if (o.hold === "outfit") { P(14, hy - 3, "a"); H(12, 16, hy - 2, "a"); H(13, 15, hy - 1, "O"); for (let y = hy; y <= hy + 4; y++) H(12, 16, y, y === hy + 1 ? "G" : "O"); }
  return { rows: out(g), eye: o.dy ? null : 3 + top };
}
// A child facing right, 14 × 17. o: top, low, trim, sit, arm, legs, bows.
const KARMS = { side: [[1, 0], [1, 1], [1, 2], [1, 3]], reach: [[1, 0], [2, 0], [3, 0]], up: [[1, -1], [1, -2], [1, -3], [1, -4]], out: [[1, -1], [2, -1], [3, -1]] };
function child(o) {
  const g = grid(14, 17), [P, H] = pen(g);
  H(4, 8, 0, "a"); H(3, 9, 1, "a"); P(3, 2, "a"); P(3, 3, "a");
  if (o.bows) { H(2, 3, 0, "G"); P(2, 1, "G"); }
  for (let y = 2; y <= 5; y++) H(4, 9, y, "s");
  P(7, 3, "k"); P(9, 3, "k");
  for (let y = 6; y <= 12; y++) H(y > 9 ? 2 : 3, y > 9 ? 10 : 9, y, o.top);
  if (o.trim) { H(3, 9, 9, o.trim); H(2, 10, 12, o.trim); }
  const [a, b] = o.legs || [0, 0];
  for (let y = 13; y <= 15; y++) { const s = (y - 12) / 3, x = Math.round(a * s), w = Math.round(b * s); P(4 + x, y, o.low); P(5 + x, y, o.low); P(7 + w, y, o.low); P(8 + w, y, o.low); }
  H(3 + a, 5 + a, 16, "a"); H(7 + b, 9 + b, 16, "a");
  const path = KARMS[o.arm || "side"];
  path.forEach(([dx, dy], i) => P(9 + dx, 7 + dy, i === path.length - 1 ? "s" : o.top));
  return { rows: out(g), eye: 3 };
}
const W4 = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const sheet = (make, list) => { const s = list.map(make); return { frames: s.map((q) => q.rows), eyes: s.map((q) => q.eye) }; };
// grown-ups: 0-3 walk, 4 jump, 5 stand, 6 reach, 7 wave, 8 bent over, 9 sit,
// 10-11 a plate carried, 12-13 the outfit carried
const grown = (base) => sheet(adult, [
  ...W4.map((legs) => ({ ...base, legs })), { ...base, legs: [-2, 2], arm: "reach" }, base,
  { ...base, arm: "reach" }, { ...base, arm: "wave" }, { ...base, dy: 2, arm: "low" }, { ...base, sit: 1, arm: "lap" },
  { ...base, legs: [-1, 1], arm: "carry", hold: "plate" }, { ...base, legs: [1, -1], arm: "carry", hold: "plate" },
  { ...base, legs: [-1, 1], arm: "carry", hold: "outfit" }, { ...base, legs: [1, -1], arm: "carry", hold: "outfit" },
]);
const GF = { stand: 5, reach: 6, wave: 7, bend: 8, sit: 9, plate: 10, outfit: 12 };
// children: 0-3 walk, 4 jump, 5 stand, 6 reach, 7 arms up, 8 arms out
const kid = (base) => sheet(child, [...W4.map((legs) => ({ ...base, legs })), { ...base, arm: "up" }, base, { ...base, arm: "reach" }, { ...base, arm: "up" }, { ...base, arm: "out", legs: [-1, 1] }]);
const KF = { stand: 5, reach: 6, up: 7, twirl: 8 };

const LOOK_OF = {
  mum: { hair: "k", scarf: "t", top: "T", low: "T", long: 1, trim: "G" },
  dad: { hair: "k", top: "B", low: "B", trim: "G", beard: 1 },
  aunt: { hair: "z", bun: 1, top: "M", low: "M", long: 1, trim: "G" },
  uncle: { hair: "z", top: "E", low: "k", beard: 1 },
};
const SHEETS = {
  mum: grown(LOOK_OF.mum), dad: grown(LOOK_OF.dad), aunt: grown(LOOK_OF.aunt), uncle: grown(LOOK_OF.uncle),
  child: kid({ top: "O", low: "s", trim: "G", bows: 1 }), childpj: kid({ top: "J", low: "J" }),
};

// Two who embrace: a on the left facing right, b turned to meet them, an arm
// of each round the other. A child (dy) is lower than the grown-up.
function hug(a, b, ca, cb, dy = 0) {
  const w = 26, left = padTo(a, w);
  const g = stamp(left, mirror(b), dy ? 9 : 7, dy).map((r) => [...r]);
  const [P, H] = pen(g);
  H(10, 17, 11 + (dy ? 2 : 0), ca); P(18, 11 + (dy ? 2 : 0), "s");
  H(9, 14, 13, cb); P(8, 13, "s");
  return out(g);
}
// Where the two pairs of eyes are in each hug ([row, x0, x1] for shadesOn).
const HUG_EYES = { hugAunt: [[3, 7, 10], [3, 14, 17]], hugUncle: [[3, 7, 10], [3, 14, 17]], hugKid: [[3, 7, 10], [8, 13, 16]] };
const hugShades = (k, f) => { const [p, q] = HUG_EYES[k], b = shadesOn(f, () => q); return shadesOn(f, () => p).map((g, i) => stamp(g, b[i])); };
const HUG = {
  hugAunt: [hug(SHEETS.mum.frames[GF.stand], SHEETS.aunt.frames[GF.stand], "T", "M")],
  hugUncle: [hug(SHEETS.dad.frames[GF.stand], SHEETS.uncle.frames[GF.stand], "B", "E")],
  hugKid: [hug(SHEETS.dad.frames[GF.stand], SHEETS.child.frames[KF.stand], "B", "O", 5)],
};

// The house, 28 × 30. Frame: door open (1) + window lit (2) + the child's
// outfit hung beside the door (4, the family's only) + whose house × 8 (0 the
// family's, 1 the aunt's, 2 the uncle's: roof, walls and door all their own).
const WIN = [16, 13];
const HOMES = [{ roof: "RQ", wall: "W", side: "H", door: "D" }, { roof: "AI", wall: "N", side: "P", door: "M" }, { roof: "UY", wall: "Z", side: "K", door: "X" }];
function house(f) {
  const g = grid(28, 30), [P, H, V] = pen(g), open = f & 1, lit = f & 2, who = f >> 3, K = HOMES[who], door = K.door;
  [[9, 18], [7, 20], [5, 22], [3, 24], [1, 26], [0, 27]].forEach(([a, b], y) => { for (let x = a; x <= b; x++) P(x, y + 1, K.roof[(x + y) % 3 ? 0 : 1]); });
  H(0, 27, 7, K.roof[1]);
  for (let y = 8; y <= 28; y++) { H(1, 25, y, K.wall); P(26, y, K.side); }
  for (let y = 15; y <= 28; y++) H(3, 9, y, open ? "k" : door);
  V(2, 14, 28, "F"); V(10, 14, 28, "F"); H(2, 10, 14, "F");
  if (open) { V(3, 15, 28, door); if (lit) for (let y = 19; y <= 28; y++) H(6, 8, y, "L"); }
  else P(8, 22, "G");
  if (f & 4 && !who) { P(13, 14, "a"); H(12, 14, 15, "a"); H(12, 14, 16, "O"); for (let y = 17; y <= 22; y++) H(y > 19 ? 11 : 12, y > 19 ? 15 : 14, y, y === 19 ? "G" : "O"); }
  const [wx, wy] = WIN;
  for (let y = wy; y <= wy + 8; y++) H(wx, wx + 8, y, y === wy || y === wy + 8 || y === wy + 4 ? "F" : lit ? "L" : "V");
  V(wx, wy, wy + 8, "F"); V(wx + 4, wy, wy + 8, "F"); V(wx + 8, wy, wy + 8, "F");
  H(0, 27, 29, K.side);
  return out(g);
}
const HOUSE = [...Array(24).keys()].map(house);
// The table, 36 × 24, a white cloth and a stool at each end. Frames: 0 the
// cloth and a covered plate; 1 half laid; 2 full; 3 full with the child
// sitting behind it; 4 the same with the child's wrapped gift.
const STOOLS = [3, 32];
function table(f) {
  const g = grid(36, 24), [P, H, V] = pen(g);
  if (f >= 3) {
    H(15, 19, 2, "a"); H(14, 20, 3, "a"); for (let y = 4; y <= 7; y++) H(15, 20, y, "s"); P(17, 5, "k"); P(19, 5, "k"); H(13, 14, 2, "G");
    for (let y = 8; y <= 14; y++) H(13, 21, y, y === 8 ? "G" : "O");
  }
  for (const x of STOOLS) { H(x - 2, x + 2, 19, "b"); V(x - 2, 20, 23, "a"); V(x + 2, 20, 23, "a"); }
  H(6, 29, 14, "n"); H(6, 29, 15, "n"); H(7, 28, 16, "H"); V(8, 17, 23, "a"); V(27, 17, 23, "a");
  if (f === 0) { H(16, 19, 11, "w"); H(15, 20, 12, "w"); H(14, 21, 13, "v"); }
  if (f >= 1) {
    H(8, 11, 12, "j"); H(8, 12, 13, "j"); P(9, 11, "j"); // bread
    V(26, 9, 13, "j"); V(27, 9, 13, "j"); P(28, 10, "j"); P(25, 9, "j"); // the jug
    H(21, 24, 13, "v"); P(21, 12, "r"); P(23, 12, "y"); P(24, 12, "e");
  }
  if (f >= 2) {
    H(13, 20, 13, "n"); for (const [x, y] of [[14, 12], [16, 12], [18, 12], [15, 11], [17, 11], [16, 10]]) { H(x, x + 1, y, "p"); P(x, y, "q"); P(x + 1, y - 1, "q"); }
  }
  if (f === 4) { for (let y = 10; y <= 13; y++) H(10, 13, y, "y"); V(11, 10, 13, "r"); H(10, 13, 11, "r"); P(10, 9, "r"); P(12, 9, "r"); }
  return out(g);
}
const TABLE = [0, 1, 2, 3, 4].map(table);
const PROPS = {
  gift: [["..r...r..", "...r.r...", "yyyyryyyy", "yyyyryyyy", "rrrrrrrrr", "yyyyryyyy", "yyyyryyyy", "yyyyryyyy"]],
  satchel: [["a..a", "a..a", "bbbb", "bGbb", "bbbb"]],
  dog: [["mm.....m.", "mm....mm.", ".m....m..", ".mmmmmm..", ".mmmmmm..", ".m....m..", "mm...mm.."]],
  bunch: [["....rrr.....", "...rrrrr....", ".yyrrrrr....", "yyyyrrrvvv..", "yyyyyr.vvvvv", ".yyyk..vvvvv", "..yk....vvv.", "...k.....k..", "....k...k...", ".....k.k....", "......k.....", "......k.....", "......k.....", "......k....."]],
};
const art = (frames, o) => ({ frames, pal: EA_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const looks = (k, sh, x0) => ({
  [k]: art(sh.frames), [k + "Snow"]: over(snowTop(sh.frames, { rel: true })),
  [k + "Shades"]: over(shadesOn(sh.frames, (g, i) => (sh.eyes[i] == null ? null : [sh.eyes[i], x0, x0 + 3]))),
});
const ART = {
  ...looks("mum", SHEETS.mum, 7), ...looks("dad", SHEETS.dad, 7), ...looks("aunt", SHEETS.aunt, 7), ...looks("uncle", SHEETS.uncle, 7),
  ...looks("child", SHEETS.child, 6), ...looks("childpj", SHEETS.childpj, 6),
  ...Object.fromEntries(Object.entries(HUG).flatMap(([k, f]) => [[k, art(f)], [k + "Snow", over(snowTop(f, { rel: true }))], [k + "Shades", over(hugShades(k, f))]])),
  house: art(HOUSE), table: art(TABLE),
  ...Object.fromEntries(Object.entries(PROPS).map(([k, f]) => [k, art(f)])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// st: what the date has seen: dressed, laid, breakfast, gift, turn (the last
// of visit, fair, home).
function sceneOf(ctx, st = {}) {
  switch (cell(ctx)) {
    case 0: return "ready";
    case 1: return !st.dressed ? "dress" : !st.laid ? "lay" : "ready";
    case 2: return st.breakfast ? "visit" : "breakfast";
    case 3: return st.turn === "visit" ? "fair" : "visit";
    default: return st.turn === "visit" ? "home" : "visit"; // dusk and evening
  }
}
// The scenes away from the family's door and table: no walk past stands in
// for them without a house.
const AWAY = new Set(["visit", "fair"]);
// What each scene leaves seen.
const AFTER = { dress: { dressed: true }, lay: { laid: true }, breakfast: { breakfast: true }, visit: { turn: "visit" }, fair: { turn: "fair" }, home: { turn: "home" } };
// now: the scene to play; opener, scene: it and the one that follows once it
// is seen (the two the about text names for this time of day).
function plan(ctx, st = {}) {
  const now = sceneOf(ctx, st), next = sceneOf(ctx, { ...st, ...AFTER[now] }), c = cell(ctx);
  return {
    now, opener: next === now ? undefined : now, scene: next,
    outfit: c <= 1 && !st.dressed,
    table: c >= 2 || st.laid ? 2 : 0,
    lit: lampsLit(ctx) || c <= 1 || ["rain", "storm", "snow"].includes(ctx.family),
    wind: windOf(ctx),
  };
}
const houseFrame = (open, lit, who, outfit) => (open ? 1 : 0) + (lit ? 2 : 0) + (outfit ? 4 : 0) + (who || 0) * 8;
// Whose house stands for a scene: on a visit the relative's (n: the aunt,
// then the uncle, by turns), else the family's own.
const whoFor = (P, n) => (P.now === "visit" ? 1 + (n % 2) : 0);

// ---- the house on one card, the table beside it on the far side from where
// the visitors come (the side of the card with more room)
const GAP = 12, ROOM = 146; // px between house and table; free card the visitors need
const IN = 22; // px in from the card's end where the visitors step on (a grown-up's half and 4)
const widthOf = (S, withTable) => S.house.w + (withTable ? GAP + S.table.w : 0);
// The house's place on a card: centre-top, wide enough for the table too
// when one stands beside it.
const houseSpec = (S, at, withTable, slide) => ({ zone: "centre-top", at, slide, w: widthOf(S, withTable), h: S.house.h, inset: 4, sink: 2 });
function setDecor1(run, S, card, at, withTable, P, who) {
  const h = S.house.h;
  return run.decorate({
    ...houseSpec(S, at, withTable, false), id: "eid-house", pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { open: 0, lit: P.lit, who, outfit: P.outfit, f: P.table, table: withTable },
    draw: (box) => {
      const D = box.data, c = box.card;
      D.fwd = box.x - c.left >= c.left + c.width - box.x - box.w;
      const hx = D.fwd ? 0 : box.w - S.house.w, tx = D.fwd ? S.house.w + GAP : box.w - S.house.w - GAP - S.table.w;
      D.hx = hx; D.tx = tx;
      const winX = hx + (D.fwd ? (WIN[0] + 5.5) * 2 : S.house.w - (WIN[0] + 5.5) * 2);
      box.el.innerHTML = (D.lit ? steadyGlowHtml(46, winX, (WIN[1] + 5) * 2, { opacity: 0.55 }) : "")
        + frameHtml(S.house, houseFrame(D.open, D.lit, D.who, D.outfit), hx, 0, { flip: !D.fwd })
        + (D.table && !D.who ? frameHtml(S.table, D.f, tx, h - S.table.h, { flip: !D.fwd }) : "");
    },
  });
}
// The house's card: wide enough for the table too when one is, with room
// above, never the weather card. Each place is measured first (zoneBox: the
// box the core would draw, slid off what is drawn above the card); where it
// would stand too near the middle for the visitors, it stays at the card's
// end. Only the place kept is drawn, held where it was measured.
// → the decoration, or null.
function setHouse(run, S, P, seq, who) {
  const cards = DECOR.forDecor(run.owner), own = ownCard(run), at = seq % 2 ? 1 : 0;
  const z0 = cards.clear, y = z0 ? z0.y : null, under = z0 && z0.under < Infinity ? z0.under : null;
  for (const withTable of [true, false]) {
    const W = widthOf(S, withTable), need = W + ROOM + 6;
    const fit = byTop(cards, (c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.85);
    const roomy = fit.filter((c) => (c.room != null ? c.room : c.top - KEEP.y) >= 70);
    const list = blankFirst(roomy.length ? roomy : fit, { w: W, up: S.house.h }).slice(0, 4);
    for (const slide of [true, false]) {
      for (const c of list) {
        const z = zoneBox(houseSpec(S, at, withTable, slide), c, y, under, !!cards.standIn);
        // the free card on the visitors' side of the house
        if (z && Math.max(z.x - c.left, c.left + c.width - z.x - z.w) >= ROOM) return setDecor1(run, S, c, (z.x + W / 2 - c.left) / c.width, withTable, P, who);
      }
    }
  }
  return null;
}
// Viewport x of the house's edge the visitors reach, and of a stool.
const edgeOf = (d) => { const b = firstBox(d); return b.x + d.data.hx + (d.data.fwd ? 0 : sprites().house.w); };
const stoolX = (d, i) => { const b = firstBox(d), S = sprites(); return b.x + d.data.tx + (d.data.fwd ? (STOOLS[i] + 1) * 2 + 1 : S.table.w - (STOOLS[i] + 1) * 2 - 1); };

// ---- the people
const MOTHER = { name: "mum" }; // data-sf-actor
const NAMES_OF = { mum: MOTHER.name, dad: "dad", aunt: "relative", uncle: "relative", child: "child", childpj: "child", hugAunt: "hug", hugUncle: "hug", hugKid: "hug" };
const small = (kind) => kind.startsWith("child");
function actor(X, kind) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  const dress = (el) => LOOKS.dress(run, el, look, {
    umbrella: small(kind) ? [5, -13] : kind.startsWith("hug") ? [9, -13] : [8, -11], // the shaft in front of the face
    strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] }, glow: small(kind) ? 44 : 60, sweat: true, mouth: small(kind) ? [5, 9] : [7, 11],
  });
  const a = C.actor(S[kind], NAMES_OF[kind], { speed: 66 * k, cycle: 480 / k, dress });
  if (kind === "child" && X.D.st.gift) satchel(X, a);
  return a;
}
const satchel = (X, a) => X.run.wear(a.el, X.S.satchel, 2, a.h - 18, "satchel");
const opacity = (X, a, from, to, ms = 600) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: from }, { ...X.C.at(a, a.x, a.y), opacity: to }], ms));
// faded away and taken off the stage
const goIn = async (X, a, ms) => { await opacity(X, a, 1, 0, ms); a.el.remove(); return true; };
// fade a figure in at x, standing, facing d
const fadeInAt = async (X, a, x, d = X.d, f = GF.stand, ms = 700) => {
  X.C.place(a, x, X.y, d); X.C.pose(a, f, d);
  return opacity(X, a, 0, 1, ms);
};
const hold = (X, list, ms) => $(X.C.hold(list, ms, 400));
const spot = (X, back) => X.e - X.d * back; // back px from the house's edge, on the visitors' side
const house1 = (X, o) => { if (X.h) propSet(X.run, X.h, o, false); };
const tableTo = (X, f) => (X.h ? fadeFrame(X.run, X.h, f, 700) : Promise.resolve(true));
// Walk in over the cards to back px from the house (drop, hop, walk).
const walkIn = (X, a, back) => (X.legs
  ? walkRoute(X.C, X.legs, { a }, X.legs.length - 1, spot(X, back))
  : (X.C.place(a, X.d > 0 ? -40 : innerWidth + 40, X.y, X.d), X.C.walk(a, null, spot(X, back)).then((ok) => { if (ok) X.C.pose(a, GF.stand); return ok; })));
// Each after the one before, so nobody drops onto another.
const walkInAll = (X, list) => $(Promise.all(list.map(([a, back], i) => X.C.wait(i * 800).then((ok) => ok && walkIn(X, a, back)))));
const umbrellaShown = (a, on) => LOOKS.stow(a.el, "umbrella", !on);
// In a hug picture the half facing d is drawn 8 px behind its centre and the
// other half 6 px ahead, 14 px apart: the one who comes to embrace walks up
// to HUG_GAP px further from the house than the one met.
const HUG_GAP = 14;
// a (facing X.d) and b (facing it) embrace: the hug picture kind takes their
// places in one frame, at full strength, held ms, and gives them back the
// same way. Both stand where their halves are drawn.
async function embrace(X, kind, a, b, ms) {
  const h = actor(X, kind), both = [a, b];
  X.C.pose(a, GF.stand, X.d); X.C.pose(b, KF.stand, -X.d); // the same frame for both sheets
  X.C.place(h, a.x + X.d * 8, X.y, X.d); X.C.pose(h, 0, X.d);
  both.forEach((p) => { p.el.style.visibility = "hidden"; });
  try { await hold(X, [[h, 0, X.d]], ms); } finally {
    both.forEach((p) => { p.el.style.visibility = ""; });
    h.el.remove();
  }
  return true;
}

// ---- the scenes
const SCENES = {
  // the small hours, and the quiet end of dawn: the mother looks things over
  async ready(X) {
    const mum = actor(X, "mum");
    house1(X, { open: 1 });
    await fadeInAt(X, mum, spot(X, 24), -X.d);
    await hold(X, [[mum, GF.stand, X.d]], 1800);
    if (X.P.outfit) await hold(X, [[mum, GF.reach, X.d]], 2200);
    await hold(X, [[mum, GF.stand, -X.d]], 2000);
    nod(X.run, mum);
    await hold(X, [[mum, GF.stand, X.d]], 1200);
    await goIn(X, mum, 900);
    house1(X, { open: 0 });
    return X.C.wait(6000);
  },
  // the child puts the new outfit on; father and child embrace
  async dress(X) {
    const dad = actor(X, "dad"), pj = actor(X, "childpj");
    house1(X, { open: 1 });
    await fadeInAt(X, dad, spot(X, 70), X.d);
    await fadeInAt(X, pj, spot(X, 24), -X.d, KF.stand);
    await hold(X, [[pj, KF.reach, X.d], [dad, GF.stand, X.d]], 1600);
    await goIn(X, pj, 700);
    if (X.h) await $(fadeFrame(X.run, X.h, false, 600, "outfit")); // taken in
    await $(X.C.wait(500));
    const kid1 = actor(X, "child");
    await fadeInAt(X, kid1, spot(X, 24), -X.d, KF.stand, 900);
    diaryMark(X.D, "dressed");
    for (let i = 0; i < 2; i++) { await hold(X, [[kid1, KF.twirl, X.d]], 500); await hold(X, [[kid1, KF.twirl, -X.d]], 500); }
    await hold(X, [[kid1, KF.stand, -X.d], [dad, GF.wave, X.d]], 900);
    await $(X.C.walk(dad, X.L, spot(X, 24 + HUG_GAP)));
    await embrace(X, "hugKid", dad, kid1, 2400);
    await hold(X, [[kid1, KF.stand, -X.d], [dad, GF.stand, X.d]], 900);
    await $(Promise.all([goIn(X, kid1), goIn(X, dad)]));
    house1(X, { open: 0 });
    return X.C.wait(2000);
  },
  // the table laid, the cookies last; the child watches from the door
  async lay(X) {
    const mum = actor(X, "mum"), dad = actor(X, "dad"), kid1 = actor(X, "child");
    house1(X, { open: 1 });
    await fadeInAt(X, kid1, spot(X, 24), X.d, KF.stand);
    await LOOKS.within([mum.el, dad.el], async () => { // at the table
      await fadeInAt(X, mum, stoolX(X.h, 0), X.d);
      await fadeInAt(X, dad, stoolX(X.h, 1), -X.d);
      await hold(X, [[mum, GF.bend, X.d], [dad, GF.stand, -X.d]], 1800);
      await $(tableTo(X, 1));
      await hold(X, [[mum, GF.stand, X.d], [dad, GF.bend, -X.d]], 1800);
      await $(tableTo(X, 2));
      diaryMark(X.D, "laid");
      await hold(X, [[mum, GF.stand, X.d], [dad, GF.stand, -X.d], [kid1, KF.up, X.d]], 1800);
      await $(Promise.all([goIn(X, mum), goIn(X, dad), goIn(X, kid1)]));
    });
    house1(X, { open: 0 });
    return X.C.wait(3000);
  },
  // the family in new clothes comes out of the door, then sits at the full table
  async breakfast(X) {
    const mum = actor(X, "mum"), dad = actor(X, "dad"), kid1 = actor(X, "child");
    house1(X, { open: 1 });
    await fadeInAt(X, mum, spot(X, 24), -X.d);
    await fadeInAt(X, kid1, spot(X, 62), X.d, KF.stand);
    await fadeInAt(X, dad, spot(X, 104), X.d);
    await hold(X, [[kid1, KF.twirl, -X.d], [mum, GF.wave, -X.d], [dad, GF.stand, X.d]], 1400);
    await $(Promise.all([mum, dad].map((p) => opacity(X, p, 1, 0)).concat(goIn(X, kid1)))); // the parents come back, to their stools
    house1(X, { open: 0 });
    await $(tableTo(X, 3));
    await LOOKS.within([mum.el, dad.el], async () => { // at the table
      await fadeInAt(X, mum, stoolX(X.h, 0), X.d, GF.sit);
      await fadeInAt(X, dad, stoolX(X.h, 1), -X.d, GF.sit);
      diaryMark(X.D, "breakfast");
      await hold(X, [[mum, GF.sit, X.d], [dad, GF.sit, -X.d]], 1500);
      for (let i = 0; i < 2; i++) { nod(X.run, mum); await $(X.C.wait(900)); nod(X.run, dad); await $(X.C.wait(900)); }
      await $(X.C.wait(1500));
      await $(Promise.all([goIn(X, mum), goIn(X, dad)]));
    });
    await $(tableTo(X, 2));
    return X.C.wait(800);
  },
  // the visit: over the cards to a relative's house, an embrace, a wrapped
  // gift for the child. The lead and the child walk in; the last comes on
  // once the child has gone up to the door, so all wait inside the card.
  async visit(X) {
    const n = X.n % 2, rel = n ? "uncle" : "aunt", lead = actor(X, n ? "dad" : "mum"), kid1 = actor(X, "child"), last = actor(X, n ? "mum" : "dad");
    const far = (b) => (X.legs ? b : b + 8);
    await walkInAll(X, [[lead, far(66)], [kid1, far(104)]]);
    house1(X, { open: 1 });
    const host = actor(X, rel);
    await fadeInAt(X, host, spot(X, 24), -X.d, GF.wave);
    await hold(X, [[host, GF.wave, -X.d], [lead, GF.wave, X.d]], 900);
    X.C.pose(host, GF.stand, -X.d);
    await $(X.C.walk(lead, X.L, spot(X, 24 + HUG_GAP)));
    await embrace(X, n ? "hugUncle" : "hugAunt", lead, host, 2600);
    await hold(X, [[lead, GF.stand, X.d], [host, GF.stand, -X.d]], 500);
    await goIn(X, lead, 700); // shown in
    await $(X.C.walk(kid1, X.L, spot(X, 62)));
    const lastIn = X.C.wait(300).then((ok) => ok && walkIn(X, last, far(100)));
    for (const d of [-X.d, X.d]) await hold(X, [[kid1, KF.twirl, d]], 450);
    await hold(X, [[kid1, KF.reach, X.d], [host, GF.reach, -X.d]], 500);
    umbrellaShown(kid1, false);
    const hand = (a, dx) => ({ x: a.x + a.d * dx, y: a.y - a.h / 2 + 6 });
    await $(X.C.toss(X.S.gift, 0, hand(host, 16), { x: kid1.x + X.d * 6, y: kid1.y - kid1.h - 2 }, 22, 800));
    X.run.wear(kid1.el, X.S.gift, kid1.w / 2 - 8, -18, "gift");
    diaryMark(X.D, "turn", "visit");
    await hold(X, [[kid1, KF.up, X.d], [host, GF.stand, -X.d]], 2000);
    propDrop(kid1, "gift");
    if (!X.D.st.gift) satchel(X, kid1);
    diaryMark(X.D, "gift");
    await $(lastIn);
    await hold(X, [[kid1, KF.stand, X.d], [host, GF.wave, -X.d], [last, GF.wave, X.d]], 900);
    umbrellaShown(kid1, true);
    await goIn(X, kid1);
    await $(X.C.walk(last, X.L, spot(X, 66)));
    await hold(X, [[last, GF.wave, X.d], [host, GF.wave, -X.d]], 1000);
    await $(Promise.all([goIn(X, last), goIn(X, host)]));
    house1(X, { open: 0 });
    return X.C.wait(1200);
  },
  // the afternoon's fair: the uncle with balloons hands the child a twisted one
  async fair(X) {
    const uncle = actor(X, "uncle"), kid1 = actor(X, "child"), mum = actor(X, "mum");
    const bunch = X.run.wear(uncle.el, X.S.bunch, uncle.w - 16, -20, "bunch");
    uncle.el.dataset.sfReach = "30"; // the bunch swings above the head
    sway(bunch, X.P.wind, { origin: "50% 100%", k: 0.8 });
    await fadeInAt(X, uncle, spot(X, 24), -X.d);
    await walkInAll(X, [[kid1, 66], [mum, 108]]);
    await hold(X, [[kid1, KF.up, X.d], [uncle, GF.stand, -X.d]], 1600);
    await hold(X, [[uncle, GF.bend, -X.d], [kid1, KF.up, X.d]], 1800);
    await hold(X, [[uncle, GF.reach, -X.d], [kid1, KF.reach, X.d]], 700);
    await $(X.C.toss(X.S.dog, 0, { x: uncle.x - X.d * 14, y: uncle.y - 18 }, { x: kid1.x + X.d * 10, y: kid1.y - 14 }, 16, 700));
    X.run.wear(kid1.el, X.S.dog, kid1.w - 12, 8, "dog");
    diaryMark(X.D, "turn", "fair");
    await hold(X, [[kid1, KF.twirl, X.d], [mum, GF.wave, X.d], [uncle, GF.wave, -X.d]], 2200);
    await hold(X, [[kid1, KF.stand, -X.d], [mum, GF.stand, -X.d], [uncle, GF.wave, -X.d]], 600);
    await $(Promise.all([goIn(X, mum, 900), goIn(X, kid1, 900)])); // faded where they stand
    await goIn(X, uncle);
    return X.C.wait(1500);
  },
  // the evening at home: the family at the table, the child with the gift
  async home(X) {
    const mum = actor(X, "mum"), dad = actor(X, "dad");
    await $(tableTo(X, 4));
    await LOOKS.within([mum.el, dad.el], async () => { // at the table
      await fadeInAt(X, mum, stoolX(X.h, 0), X.d, GF.sit);
      await fadeInAt(X, dad, stoolX(X.h, 1), -X.d, GF.sit);
      diaryMark(X.D, "turn", "home");
      for (let i = 0; i < 3; i++) { nod(X.run, i % 2 ? dad : mum); await $(X.C.wait(1700)); }
      await $(Promise.all([goIn(X, mum), goIn(X, dad)]));
    });
    await $(tableTo(X, 2));
    return X.C.wait(3000);
  },
};
// Without a house (no card to stand on), a scene at home is its people
// walking by: who, and what the mother carries. At dawn the child walks by
// in the new dress, so the dress is seen.
const WALKS = {
  ready: [["mum"], GF.outfit], dress: [["dad", "child"], null], lay: [["mum", "dad", "child"], GF.plate],
  breakfast: [["mum", "child", "dad"], GF.plate], home: [["mum", "child", "dad"], GF.plate],
};
const MARKS = { dress: "dressed", lay: "laid", breakfast: "breakfast" };
// ms after a walk past starts by which its last walker is well in view
const SEEN_MS = 2500;
async function walkBy(X) {
  const [kinds, carry] = WALKS[X.P.now];
  const list = kinds.map((k) => actor(X, k));
  if (carry != null && !(carry === GF.outfit && !X.P.outfit)) list[0].carry = carry; // once worn, not carried again
  const mark = MARKS[X.P.now] || (X.P.now === "home" ? "turn" : null);
  const seen = mark ? X.C.wait((list.length - 1) * 800 + SEEN_MS).then((ok) => ok && (mark === "turn" ? diaryMark(X.D, "turn", "home") : diaryMark(X.D, mark))) : null;
  await $(Promise.all(list.map((a, i) => X.C.wait(i * 800).then((ok) => ok && X.C.stroll(a, X.d, 11000)))));
  await seen;
  return X.C.wait(1200);
}

// The legs a visit walks: a card above the house's card or level with it,
// with room for a figure (need px) up to the card right above it, on the
// visitors' side of where they step onto the house's card, so that every
// step and hop goes towards the house; then the house's card as far as the
// house. Without such a card they drop straight onto the house's card.
function legsTo(run, d, box, need) {
  const c = box.card, e = d > 0 ? box.x : box.x + box.w, room = d > 0 ? e - c.left : c.left + c.width - e;
  const all = DECOR.forPass(run.owner), card = all.find((k) => k.el === c.el); // the house's card is one of them (show)
  const y = card.top - (card.cap ? 2 : 0);
  const L = { c: card, x0: e - d * Math.min(room - IN, 170), x1: e - d * 4, y };
  const earlier = all.filter((k) => k.el !== c.el && (k.free != null ? k.free : k.room) >= need && k.top <= card.top + 8)
    .map((k) => {
      const P = cardLeg(k, d, 26);
      if ((P.x1 - L.x0) * d > 0) P.x1 = L.x0; // ends before the step onto the house's card
      if ((P.x1 - P.x0) * d > 150) P.x0 = P.x1 - d * 150;
      return { P, far: Math.hypot(P.x1 - L.x0, (k.top - card.top) * 2) };
    })
    .filter((q) => (q.P.x1 - q.P.x0) * d >= 60)
    .sort((a, b) => a.far - b.far);
  return earlier.length ? [earlier[0].P, L] : [L];
}

// ---- one sequence: one scene
async function show(run, ctx) {
  const S = sprites(), st = run.eid || (run.eid = { seq: 0, h: null });
  if (!(await run.settle(1500))) return;
  // n: the visits the date has seen (the aunt's, then the uncle's)
  const D = diaryOf(run, "eidDate"), P = plan(ctx, D.st), seq = st.seq++, n = D.st.visits || 0, who = whoFor(P, n);
  const fresh = !propLive(st.h);
  if (fresh) st.h = setHouse(run, S, P, seq, who);
  const h = st.h && firstBox(st.h) ? st.h : null;
  if (h) {
    // before anyone comes on: whose house, the window, the outfit and the
    // table, each cross-faded (at once while the decorations are hidden)
    propSet(run, h, { open: 0 }, false);
    for (const [k, v] of [["who", who], ["lit", P.lit], ["outfit", P.outfit], ["f", P.table]]) if (h.data[k] !== v) await fadeFrame(run, h, v, 900, k);
    // a house just put up fades in (its grow) before the door opens: a
    // redraw meanwhile would show it at once
    if (fresh && !(await run.sleep(1100))) return;
  }
  // calm again after those waits (no scroll or dialog since), as a card pass needs
  if (!(await run.settle(1500))) return;
  // The figures stand only on a card characters may use (DECOR.forPass);
  // on a stand-in card (one row of cards right under the strip) the house
  // stands alone and they walk along the bottom edge, as without cards.
  const hb = h && firstBox(h), H = hb && DECOR.forPass(run.owner).some((k) => k.el === hb.card.el) ? h : null;
  // Out of doors everywhere (the door, the street, the cards); the beats at
  // the table step in (LOOKS.within).
  const look = LOOKS.of(ctx);
  const d = H ? (H.data.fwd ? 1 : -1) : seq % 2 ? -1 : 1;
  const box = H && firstBox(H);
  const needsTable = P.now === "lay" || P.now === "breakfast" || P.now === "home";
  const walks = !AWAY.has(P.now) && (!H || (needsTable && !H.data.table));
  const legs = H && !walks ? legsTo(run, d, box, S.mum.h + (look.acc === "umbrella" ? 22 : 0)) : null;
  // e: the house's edge (without one, a meeting place mid screen)
  const L = legs ? legs[legs.length - 1] : edgeLeg(d, 24);
  const e = H ? edgeOf(H) : innerWidth / 2 + d * 70;
  const tied = !!H && !walks;
  await castPass(run, { legs: tied ? legs : null, stand: GF.stand, speed: 66, cycle: 480, side: d }, async (C, got) => {
    const X = { run, S, C, D, P, h: tied ? H : null, d, L, e, y: tied ? L.y : innerHeight - 2, legs: got, look, n };
    await (walks ? walkBy(X) : SCENES[P.now](X));
    if (P.now === "visit") diaryMark(D, "visits", n + 1);
  });
  if (h) propSet(run, h, { open: 0 }, false);
  await run.sleep(1200);
}

// The first of Shawwal by the Umm al-Qura calendar, the one the browser
// carries, written down so that the show has its day also in a browser
// without that calendar. In other years the browser's decides.
const TABLE_DATES = {
  2026: "2026-03-20", 2027: "2027-03-09", 2028: "2028-02-26", 2029: "2029-02-14", 2030: "2030-02-04", 2031: "2031-01-24", 2032: "2032-01-14",
  2033: ["2033-01-03", "2033-12-23"], 2034: "2034-12-12", 2035: "2035-12-01", 2036: "2036-11-19", 2037: "2037-11-09", 2038: "2038-10-29",
  2039: "2039-10-19", 2040: "2040-10-07", 2041: "2041-09-27", 2042: "2042-09-16", 2043: "2043-09-05", 2044: "2044-08-24", 2045: "2045-08-14", 2046: "2046-08-04",
};

defineSeason({
  id: "eid-al-fitr-us",
  name: "Eid al-Fitr",
  since: "0.3.4",
  version: 3,
  cultures: ["usa"],
  date: DATE.islamic(10, 1, 1, TABLE_DATES),
  region: "Muslim communities nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the mother", select: '[data-sf-actor="mum"]' },
    decor: { name: "the house", id: "eid-house", min: 1 },
  },
  internals: { ART, sprites, GF, KF, HOUSE, TABLE, HUG, WALKS, SCENES, AWAY, sceneOf, plan, houseFrame, whoFor, TABLE_DATES },
});
} // end of the show's own code
}
