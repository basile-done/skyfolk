// Skyfolk 0.3.4, show file "omelette-de-bessieres-fr": built from src/seasons/omelette-de-bessieres-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "omelette-de-bessieres-fr";
export const helpers = ["diary","embers","props","route"];
export default function (K) {
"use strict";
const { $, CSS, DATE, DECOR, EMBER, LIT, LOOKS, PAL, STOP, castPass, cell, defineSeason, diaryMark, diaryOf, dots, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, follow, fr, frameEl, frameHtml, grid, lazyArt, line, onCardEl, out, ownCard, pen, pickCard, propLive, px, rise, routeStepIn, setDecor, setFrame, snowTop, steadyGlowHtml, tint, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// omelette-de-bessieres-fr: L'omelette géante de Bessières, Easter Monday (the day: a giant pan over low embers, volunteers in yellow and white cracking eggs at a long table as the shells pile up, cooks in tall white hats stirring with long poles, free plates handed out; before it the pan waits clean, after it the pan stands empty beside a heap of shells)
//
// One big pan stands on a low iron stand over embers on one card, a long
// table with a heap of eggshells on another (or beside it on a wide card).
// Every figure comes to a spot of its own beside the pan or the table and
// leaves from it, so nobody crosses the art. The embers lie under the middle
// of the pan only; nobody stands within 28 px of them.
//
// The story, one scene for each time of day (plan() decides; the unit tests
// pin it):
//   small hours "ready" (a cook wipes the cold pan, a second egg crate is
//   brought), dawn "setup" (bowls set out, the empty pan warms), morning
//   "cook" (eggs cracked, poured, stirred, the first plate), afternoon "serve"
//   (stirred, carried to the table, handed out), dusk "empty" (the pan wiped,
//   the crates stacked), evening "rest" (a last wipe, the step swept).
// The date remembers what was seen (the second crate, the bowls, the shell
// heap, the eggs poured, the wedges served), so nothing runs backwards.

// ---- art
const OB_PAL = {
  ...PAL, ...EMBER,
  P: "#cfd6de", I: "#666b73", i: "#4a4f58", // the pan's pale rim, its iron, its inside
  Y: "#ffe066", N: "#f0a92c", m: "#8a5a34", C: "#e3b778", c: "#c9b48c", // raw egg, golden, wood, shell
  G: "#d5dbe3", x: "#6b6e75", // cloth shade, the cooks' trousers
  Q: "#97a9bf", q: "#eef2f7", // steam: its grey-blue body (reads on white and dark cards), its pale core
};
// Grown-ups 12 × 18 facing right: a top (13 rows) and legs (5 rows), drawn
// with placeholders (X hair, J top, T trousers, B shoes, A apron).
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
const ARM = {
  side: {}, swing: { 9: ".sJJJJJJ.s.." }, up: { 6: ".s.JJJJJJ.s.", 9: "...JJJJJJ..." }, wide: { 8: "sJJJJJJJJJJs", 9: "...JJJJJJ..." },
  a: { 7: "..JJJJJJJJss", 9: "...JJJJJJ..." }, // both arms forward (the pole, the bowl)
  b: { 8: "..JJJJJJJJss", 9: "...JJJJJJ..." },
  out: { 8: "..JJJJJJJJss", 9: "..sJJJJJJ..." }, // a hand out
  low: { 9: "..JJJJJJJJss", 10: "...JJJJJJ..." },
};
// Frames of every figure: 0-3 walk, 4 jump, 5 wide, 6 stand, 7 and 8 the
// work (stir, crack), 9 a hand out, 10 a hand low.
const POSES = [["side", 0], ["swing", 1], ["side", 2], ["swing", 3], ["up", 4], ["wide", 5], ["side", 6], ["a", 6], ["b", 6], ["out", 6], ["low", 6]];
const F = { jump: 4, stand: 6, a: 7, b: 8, out: 9, low: 10 };
const BASE = POSES.map(([arm, leg]) => [...fr(TOP, ARM[arm]), ...LEGS[leg]]);
// The cook: a tall puffed white toque, a white jacket with a yellow
// neckerchief, grey trousers.
const TOQUE = ["...nnnnnn...", "..nnnnnnnn..", ".nnnnnnnnnn.", "..nnnnnnnn..", "...nnnnnn...", "...wwwwww..."];
const hatted = (f) => [...TOQUE, ...f].map((r, y) => (y === 12 ? r.slice(0, 5) + "yy" + r.slice(7) : r));
const COOK = tint(BASE.map(hatted), { X: "b", J: "w", T: "x", B: "k" }, true);
// A volunteer: yellow shirt, a white apron, bare head.
const APRON = BASE.map((f) => f.map((r, y) => (y < 8 || y > 13 ? r : [...r].map((ch, x) => (x >= 4 && x <= 8 && (ch === "J" || ch === "T") ? "n" : ch)).join(""))));
// (in the two work poses an egg is in the hand)
const VOLUNTEER = tint(APRON, { X: "a", J: "y", T: "b", B: "k" }, true).map((f, i) => (i === 7 || i === 8 ? dots(f, [[11, i - 1, "n"]]) : f));
const GUEST = tint(BASE, { X: "a", J: "u", T: "b", B: "k" }, true);
const KTOP = ["..........", "...XXXX...", "..XXXXXX..", "..XXssss..", ".XXssskss.", ".X..ssss..", "..JJJJJJ..", "..JJJJJJ..", ".sJJJJJJs.", "...TTTT..."];
const KLEGS = [
  ["..TT..TT..", ".TT....TT.", ".TT....TT.", ".BB....BBB"], ["...TTT....", "...TT.....", "...TT.....", "...BBB...."],
  ["..TT..TT..", "..TT...TT.", "..TT...TT.", "..BB...BBB"], ["...TTT....", "....TT....", "....TT....", "....BBB..."],
  [".TT...TT..", ".BB....BB.", "..........", ".........."], ["TT......TT", "BB......BB", "..........", ".........."],
  ["..TT..TT..", "..TT..TT..", "..TT..TT..", ".BBB..BBB."],
];
const KARM = {
  side: {}, swing: { 8: "..JJJJJJs." }, up: { 6: "s.JJJJJJ.s", 8: "..JJJJJJ.." }, wide: { 8: "sJJJJJJJJs" },
  a: { 7: "..JJJJJJss", 8: ".sJJJJJJ.." }, b: { 7: "..JJJJJJss", 8: ".sJJJJJJ.." }, out: { 7: "..JJJJJJss", 8: ".sJJJJJJ.." },
  low: { 8: "..JJJJJJss" },
};
const CHILD = tint(POSES.map(([arm, leg]) => [...fr(KTOP, KARM[arm]), ...KLEGS[leg]]), { X: "l", J: "e", T: "u", B: "k" }, true);
const PEOPLE = { cook: COOK, volunteer: VOLUNTEER, guest: GUEST, child: CHILD };
// Sunglasses for the guests in the heat: a dark strip over each frame's eye.
const shades = (frames) => frames.map((f) => {
  const g = grid(f[0].length, f.length), [, H] = pen(g), y = f.findIndex((r) => r.includes("k"));
  const x = f[y].indexOf("k");
  H(x - 2, x + 1, y, "k");
  return out(g);
});

// The pan, 65 × 11: a wide shallow black pan seen a little from above, a
// long handle to the right. Frames: 0 clean, 1 raw egg, 2 golden, 3-5
// golden with one, two or three wedges gone, 6-9 the same as 2-5 with a
// pale patch of raw egg just poured in on the left (RAW + fill).
const RAW = 4;
function pan(f0) {
  const f = f0 > 5 ? f0 - RAW : f0;
  const g = grid(65, 11), [P, H] = pen(g);
  H(9, 42, 0, "P"); H(4, 47, 1, "P");
  for (let y = 1; y <= 5; y++) {
    const x0 = [0, 4, 2, 1, 2, 4][y], x1 = 51 - x0;
    H(x0, x1, y, "P");
    H(x0 + 2, x1 - 2, y, f === 0 ? "i" : f === 1 ? "Y" : "N");
    const gone = [0, 0, 0, 39, 27, 15][f];
    if (gone && x1 - 2 >= gone) H(Math.max(gone + (y % 2), x0 + 2), x1 - 2, y, "i");
  }
  H(1, 50, 6, "P"); H(3, 48, 7, "I"); H(6, 45, 8, "I"); H(12, 39, 9, "i");
  if (f >= 2) for (const [x, y] of [[9, 2], [10, 2], [19, 4], [12, 4], [23, 2]]) if (g[y][x] === "N") P(x, y, "b");
  if (f === 1) for (const [x, y] of [[12, 2], [26, 3], [37, 2], [18, 4], [33, 4]]) P(x, y, "N");
  if (f0 > 5) { H(6, 14, 2, "Y"); H(5, 16, 3, "Y"); H(6, 15, 4, "Y"); P(9, 3, "n"); P(13, 2, "n"); }
  line(g, 51, 4, 64, 1, "I"); line(g, 51, 5, 64, 2, "i");
  return out(g);
}
const PAN = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(pan);
// The stand and the fire under the pan, 98 × 9, no ring: two iron legs and,
// between them, the fire. Frames: 0 laid (cold wood), 1 embers, 2 dying,
// 3 ash. The pan rests on the stand with its foot 2 px above the box's
// (PAN_FOOT), so its dark underside covers rows 5 and 6 between x 29 and 56:
// the ember colours lie there only, hidden by the pan, and what shows at its
// foot is the steady glow and the bed of wood or ash in rows 7 and 8.
const STAND = [0, 1, 2, 3].map((f) => {
  const g = grid(98, 9), [P, H, V] = pen(g);
  for (const x of [22, 23, 62, 63]) V(x, 1, 8, "i");
  H(29, 56, 8, f === 3 ? "A" : "a");
  if (f === 0) { H(32, 53, 7, "b"); H(36, 49, 6, "a"); }
  if (f === 1) { H(31, 54, 7, "a"); H(30, 55, 6, "E"); for (let x = 32; x <= 53; x += 3) P(x, 6, "F"); H(33, 52, 5, "E"); for (let x = 36; x <= 50; x += 4) P(x, 5, "F"); }
  if (f === 2) { H(33, 52, 7, "A"); H(33, 52, 6, "A"); for (let x = 35; x <= 50; x += 4) P(x, 6, "E"); }
  if (f === 3) { H(33, 52, 7, "A"); for (let x = 36; x <= 49; x += 3) P(x, 7, "H"); }
  return out(g);
});
const FIRE = { laid: 0, embers: 1, dying: 2, ash: 3 };
// the fire's steady glow: its size and where it sits (stand px), at the pan's foot
const GLOW = 30, GLOW_Y = 14;
const litOf = (f) => (LIT.test(STAND[f].join("")) ? 1 : 0);
// The long pole, 26 × 5: from the hands forward and a little down, a flat
// paddle at its end; two frames of the stirring.
const POLE = [0, 3].map((dx) => {
  const g = grid(26, 5), [, H] = pen(g);
  line(g, 0, 0, 20 + dx / 3, 3, "C");
  H(20 + dx, 22 + dx, 3, "m"); H(20 + dx, 22 + dx, 4, "m");
  return out(g);
});
// The long table, 26 × 14: a white cloth on four legs. Frames: 0 bare, 1 one
// egg crate, 2 three crates, 3 the three crates (two stacked) and a bowl, 4
// plates of omelette, 5 the empty crates stacked, 6 two crates, 7 one empty
// crate left out, 8 (a later morning) two crates stacked, the bowl the eggs go
// into and two plates of omelette set down beside it; 9 one plate with room for
// two more (the afternoon before a tray comes), 10 frame 8 with one plate.
const TABLE = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((f) => {
  const g = grid(26, 14), [P, H, V] = pen(g);
  H(0, 25, 5, "n"); H(0, 25, 6, "n"); H(0, 25, 7, "n"); H(1, 24, 8, "G");
  for (const x of [2, 3, 22, 23]) V(x, 9, 13, "m");
  const crate = (x, y, full) => { H(x, x + 6, y + 1, "m"); H(x, x + 6, y + 2, "m"); if (full) for (let k = x + 1; k < x + 7; k += 2) { P(k, y, "w"); P(k - 1, y + 1, "C"); } else H(x + 1, x + 5, y + 1, "a"); };
  if (f === 1) crate(9, 2, true);
  if (f === 6) { crate(3, 2, true); crate(15, 2, true); }
  if (f === 2) { crate(1, 2, true); crate(10, 2, true); crate(19, 2, true); }
  if (f === 3) crate(1, 2, true);
  if (f === 3 || f === 8 || f === 10) { crate(18, 2, true); crate(18, -1, true); H(9, 16, 4, "w"); H(10, 15, 3, "y"); H(11, 14, 2, "Y"); }
  if (f === 8 || f === 10) for (const x of f === 8 ? [1, 5] : [1]) { H(x, x + 3, 4, "n"); H(x + 1, x + 2, 3, "N"); P(x + 3, 4, "."); }
  if (f === 4 || f === 9) for (const x of f === 4 ? [2, 10, 18] : [2]) { H(x, x + 5, 4, "n"); H(x + 1, x + 4, 3, "N"); H(x + 2, x + 3, 2, "Y"); }
  if (f === 5) { crate(10, 2, false); crate(10, -1, false); }
  if (f === 7) crate(10, 2, false);
  return out(g);
});
// The heap of shells, 13 × 9: nothing, a few, more, a cone of jagged halves;
// frames 4-7 the same with snow on their tops.
const SHELLS = [0, 1, 2, 3].map((f) => {
  const g = grid(13, 9), [P, H] = pen(g);
  const rows = [[], [[3, 9, 8], [5, 7, 7]], [[2, 10, 8], [3, 9, 7], [4, 8, 6], [6, 6, 5]], [[0, 12, 8], [1, 11, 7], [2, 10, 6], [3, 9, 5], [4, 8, 4], [5, 7, 3], [6, 6, 2]]][f];
  for (const [a, b, y] of rows) for (let x = a; x <= b; x++) P(x, y, (x + y * 2) % 3 === 0 ? "C" : "w");
  for (const [a, b, y] of rows) { if (a !== b) { P(a + 1, y - 1, "w"); P(b - 1, y - 1, "c"); } }
  return out(g);
});
const snowed = (rows) => rows.map((r, y) => [...r].map((ch, x) => (ch !== "." && (y === 0 || rows[y - 1][x] === ".") ? "n" : ch)).join(""));
const HEAP = [...SHELLS, ...SHELLS.map(snowed)];
// the bowl: full, then empty (poured)
const BOWL = [["..yyyy..", "nnnnnnnn", "nwwwwwwn", ".nwwwwn.", "..nnnn.."], ["........", "nnnnnnnn", "nwwwwwwn", ".nwwwwn.", "..nnnn.."]];
const TRAY = [[".NY.NY.NY.", "nnnnnnnnnn", "mmmmmmmmmm"]];
const PLATE = [["..NYN.", "nnnnnn", ".nnnn."]];
// Steam over the pan, 22 × 11: wisps rising from columns 2 to 9 of the
// bottom row, upright, leaning or blown nearly flat with the wind (0-2), thin
// or, in fog and the cold, thick (3-5: three wisps, wider for longer).
const STEAM_BASE = 6; // the plume's foot (art px from the left)
const STEAM = [false, true].flatMap((thick) => [0, 1, 2].map((lean) => {
  const g = grid(22, 11), [P] = pen(g), shift = [0, 6, 12][lean];
  (thick ? [2, 5, 8] : [3, 7]).forEach((x0, k) => {
    for (let up = 0; up < 11 - (k % 2) * 2; up++) {
      if (up > 7 && (up + k) % 3 === 0) continue;
      const t = up / 10, x = Math.round(x0 + Math.sin(up * 0.9 + k * 2) + shift * t * Math.sqrt(t)), y = 10 - Math.round(up * (lean === 2 ? 0.7 : 1));
      P(x, y, "Q");
      if (up < (thick ? 7 : 4)) P(x + 1, y, up % 2 ? "Q" : "q");
      else if (thick && up < 9) P(x, y, "q");
    }
  });
  return out(g);
}));
// an egg crate, full (0) or empty (1)
const CRATE = [["w.w.w.w.", "CwCwCwCw", "mmmmmmmm", "mmmmmmmm"], ["........", "maaaaaam", "mmmmmmmm", "mmmmmmmm"]];
const CLOTH = [["nnnnnn", "nGnGnn", ".nnnn."], [".nnnnn", "nnGnGn", "nnnnn."]];
const BROOM = [["m....", "m....", ".m...", ".m...", "..m..", "..m..", "...m.", "...m.", "..CCC", ".CCCC", "CCCCC"]];
const art = (frames, o) => ({ frames, pal: OB_PAL, ...o }), over = (frames) => art(frames, { ring: false });
// Snow on the white toque: a grey line under the snow, so it shows on the hat.
const edged = (frames) => frames.map((f) => f.map((r, y) => [...r].map((ch, x) => (ch === "." && y > 0 && f[y - 1][x] === "n" ? "G" : ch)).join("")));
const ART = {
  cook: art(PEOPLE.cook), volunteer: art(PEOPLE.volunteer), guest: art(PEOPLE.guest), child: art(PEOPLE.child),
  cookSnow: over(edged(snowTop(PEOPLE.cook, { rel: true, thick: 2 }))), volunteerSnow: over(snowTop(PEOPLE.volunteer, { rel: true })),
  guestSnow: over(snowTop(PEOPLE.guest, { rel: true })), childSnow: over(snowTop(PEOPLE.child, { rel: true })),
  guestShades: over(shades(PEOPLE.guest)), childShades: over(shades(PEOPLE.child)),
  pan: art(PAN), stand: over(STAND), pole: art(POLE), table: art(TABLE), heap: art(HEAP),
  steam: over(STEAM), bowl: art(BOWL), tray: art(TRAY), plate: art(PLATE), crate: art(CRATE), cloth: art(CLOTH), broom: art(BROOM),
};
const sprites = lazyArt(ART);

// ---- the layout (CSS px)
// The pan's box: cook spot A, the pan with its handle, spot B. The embers lie
// between x 58 and 114 of the box, 30 px from spot A's figure, under the
// pan, whose foot is PAN_FOOT px above the box's.
const PAN_W = 196, PAN_H = 40, PAN_AT = 32, PAN_FOOT = 2, SPOT_A = 14, SPOT_B = 182, PAN_MID = 86;
// The table's box: the shell heap, spot L, the table, spot R.
const TAB_W = 144, TAB_H = 34, HEAP_AT = 0, SPOT_L = 44, TABLE_AT = 56, SPOT_R = 128;

// ---- the plan
const SCENE_OF = ["ready", "setup", "cook", "serve", "empty", "rest"];
const obj = (v) => (v && typeof v === "object" ? v : {});
// plan(ctx, st): the scene for the time of day and how the pan, the table,
// the heap and the fire stand as it opens (st: the date's marks).
function plan(ctx, st) {
  const s = obj(st), c = cell(ctx), f = ctx.family, scene = SCENE_OF[c];
  const level = Math.min(3, Math.max(s.level | 0, c === 3 ? 1 : 0));
  return {
    scene,
    fire: ["laid", "embers", "embers", "embers", "dying", "ash"][c],
    fill: c === 2 ? (s.poured ? 2 + (s.level | 0) : 0) : c === 3 ? 2 + level : 0,
    level,
    heap: c >= 3 ? 3 : c === 2 ? s.heap | 0 : 0,
    table: [s.crate ? 6 : 1, s.bowls ? 3 : 2, s.served ? 10 : 3, 9, s.stacked ? 5 : 7, 5][c],
    wet: f === "rain" || f === "storm", snow: f === "snow",
    wind: windOf(ctx), thick: f === "fog" || ctx.band === "cold" || ctx.band === "cool" || ctx.band === "freezing",
  };
}

// ---- the pan and the table, on cards or along the bottom edge
const panY = (S, h) => h - PAN_FOOT - S.pan.h;
function panHtml(S, D, h) {
  return frameHtml(S.pan, D.fill, PAN_AT, panY(S, h), { attrs: "data-pan" });
}
function tableHtml(S, D, h) {
  return frameHtml(S.heap, D.heap + (D.snow ? 4 : 0), HEAP_AT, h - S.heap.h, { attrs: "data-heap" })
    + frameHtml(S.table, D.table, TABLE_AT, h - S.table.h, { attrs: "data-table" });
}
const gone = (d) => !propLive(d) || !firstBox(d);
// The decorations of the window: the pan on the best card, the table on a
// second card, else beside the pan when its card is wide enough.
function panOn(X) {
  const { run, S, P } = X, H = run.ob;
  if (!gone(H.pan)) return H.pan;
  if (propLive(H.pan)) DECOR.retire(H.pan);
  const c = pickCard(DECOR.forPass(run.owner), PAN_W + 12, { room: 64, own: ownCard(run), spot: { w: PAN_W, up: PAN_H } });
  if (!c) return (H.pan = null);
  H.pan = emberFire(run, c, {
    id: "pan", sprite: S.stand, frames: FIRE, lit: STAND, state: P.fire, w: PAN_W, h: PAN_H, zone: "top-left", sink: 2,
    glow: GLOW, glowAt: [PAN_MID, GLOW_Y], smoke: false, grow: fadeIn, leave: fadeOut,
    data: { fill: P.fill }, more: (box) => panHtml(S, box.data, box.h),
  });
  return H.pan;
}
function tableOn(X) {
  const { run, S, P } = X, H = run.ob;
  if (!gone(H.table)) return H.table;
  if (propLive(H.table)) DECOR.retire(H.table);
  const pb = firstBox(H.pan), cards = DECOR.forPass(run.owner), panCard = pb.card.el;
  let c = pickCard(cards, TAB_W + 12, { room: 64, own: ownCard(run), avoid: [panCard], spot: { w: TAB_W, up: TAB_H } }), follow = null;
  if (!c) {
    c = cards.find((k) => k.el === panCard && k.width >= PAN_W + TAB_W + 12);
    follow = H.pan;
  }
  if (!c) return (H.table = null);
  H.table = run.decorate({
    id: "eggtable", zone: follow ? "top-right" : "centre-top", w: TAB_W, h: TAB_H, inset: 6, sink: 2, ...(follow ? { follow } : {}),
    pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data: { table: P.table, heap: P.heap, snow: P.snow },
    draw: (box) => { box.el.innerHTML = tableHtml(S, box.data, box.h); },
  });
  return H.table;
}
// No card to stand on: the pan (and the table, when the screen is wide
// enough) along the bottom edge, fixed to the screen for the window.
function edgeOn(X) {
  const { run, S, P } = X, H = run.ob;
  if (H.edge && H.edge.el.isConnected) return H.edge;
  const both = innerWidth >= PAN_W + TAB_W + 20, total = both ? PAN_W + 12 + TAB_W : PAN_W;
  const x = Math.max(0, Math.round((innerWidth - total) / 2)), el = document.createElement("div");
  el.style.cssText = "position:fixed;left:0;top:0;width:0;height:0";
  el.dataset.sfFixed = "";
  const E = (H.edge = { el, D: { fill: P.fill, fire: FIRE[P.fire], table: P.table, heap: P.heap, snow: P.snow }, x, tx: both ? x + PAN_W + 12 : null });
  const y = innerHeight - 2;
  // the pan with its stand and glow; the glow and the stand's frame are
  // cross-faded by setFire, the filling by setPan
  const pan = `<div data-edge="pan" style="position:absolute;left:${E.x}px;top:${y + 2 - PAN_H}px;width:${PAN_W}px;height:${PAN_H}px">`
    + `<div data-edge-glow style="position:absolute;inset:0;opacity:${litOf(E.D.fire)}">${steadyGlowHtml(GLOW, PAN_MID, PAN_H - S.stand.h + GLOW_Y)}</div>`
    + frameHtml(S.stand, E.D.fire, 0, PAN_H - S.stand.h, { cls: "ob-f" }) + panHtml(S, E.D, PAN_H) + "</div>";
  const tab = E.tx == null ? "" : `<div data-edge="table" style="position:absolute;left:${E.tx}px;top:${y + 2 - TAB_H}px;width:${TAB_W}px;height:${TAB_H}px"></div>`;
  el.innerHTML = pan + tab;
  // the table and the heap: a plain redraw
  E.drawTable = () => { const t = el.querySelector('[data-edge="table"]'); if (t) t.innerHTML = tableHtml(S, E.D, TAB_H); };
  E.drawTable();
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  return E;
}
// The new pan filling fades in over the old ones in host (900 ms), which go
// when it is in; alive() says whether the host still stands.
function fadePan(run, S, host, fill, y, alive) {
  const olds = [...host.querySelectorAll("[data-pan],[data-pan-new]")], last = olds[olds.length - 1];
  if (!last) return false;
  last.insertAdjacentHTML("afterend", frameHtml(S.pan, fill, PAN_AT, y, { attrs: "data-pan-new" }));
  const nu = last.nextElementSibling;
  run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "forwards" }).finished.then(() => {
    if (!alive() || !nu.isConnected) return;
    for (const o of olds) o.remove();
    nu.setAttribute("data-pan", ""); nu.removeAttribute("data-pan-new");
  }, () => {});
  return true;
}
// Set the pan's fill, on a card or along the edge: the new filling fades in
// over the old.
function setPan(X, fill) {
  const { run, S, G } = X;
  if (G.edge) {
    const E = G.edge, host = E.el.querySelector('[data-edge="pan"]');
    if (E.D.fill === fill) return;
    E.D.fill = fill;
    fadePan(run, S, host, fill, panY(S, PAN_H), () => E.el.isConnected);
    return;
  }
  const d = run.ob.pan;
  if (!propLive(d) || d.data.fill === fill) return;
  d.data.fill = fill;
  const b = firstBox(d);
  if (b && !fadePan(run, S, b.el, fill, panY(S, b.h), () => !d.dead)) DECOR.redraw(d);
}
// The fire along the edge to frame f: the stand's frames and the glow
// cross-fade over 2 s, as emberSet does on a card.
function setFire(X, f) {
  const { run, S, G } = X, E = G.edge;
  if (!E || E.D.fire === f) return;
  const from = E.D.fire, host = E.el.querySelector('[data-edge="pan"]'), olds = [...host.querySelectorAll(".ob-f")], last = olds[olds.length - 1];
  const gw = host.querySelector("[data-edge-glow]"), o = { duration: 2000, easing: "ease-in-out", fill: "forwards" };
  E.D.fire = f;
  last.insertAdjacentHTML("afterend", frameHtml(S.stand, f, 0, PAN_H - S.stand.h, { cls: "ob-f", style: "opacity:0" }));
  const nu = last.nextElementSibling;
  run.fx(last, [{ opacity: 1 }, { opacity: 0 }], o);
  run.fx(gw, [{ opacity: litOf(from) }, { opacity: litOf(f) }], o);
  run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], o).finished.then(() => {
    if (!nu.isConnected) return;
    nu.style.opacity = "1"; gw.style.opacity = String(litOf(f));
    for (const e of olds) e.remove();
  }, () => {});
}
// The table's frame or the heap's stage: a plain redraw.
function setTable(X, o) {
  const { G, run } = X;
  if (G.edge) { Object.assign(G.edge.D, o); G.edge.drawTable(); return; }
  const d = run.ob.table;
  if (propLive(d)) for (const [k, v] of Object.entries(o)) setDecor(d, k, v);
}
// Plates set on the table, or back to the one left (frame), on a card or
// along the edge: the new table fades in over the old one, then the old one
// fades out under it, so the table itself never fades.
function layPlates(X, frame) {
  const { run, S, G } = X, E = G.edge, d = !E && run.ob.table;
  if (!E && !propLive(d)) return;
  const data = E ? E.D : d.data, box = E ? null : firstBox(d);
  const host = E ? E.el.querySelector('[data-edge="table"]') : box && box.el, old = host && host.querySelector("[data-table]");
  data.table = frame;
  if (!old) return;
  old.insertAdjacentHTML("afterend", frameHtml(S.table, frame, TABLE_AT, (E ? TAB_H : box.h) - S.table.h, { attrs: "data-table" }));
  const o = { duration: HAND_MS / 2, fill: "forwards" }, done = () => old.remove();
  run.fx(old.nextElementSibling, [{ opacity: 0 }, { opacity: 1 }], o).finished.then(() => run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o).finished).then(done, done);
}
// Where the spots are now (viewport px): the pan's A and B, the table's L and
// R (null with no table), and the foot line of each.
function spots(X) {
  const { run, G } = X;
  if (G.edge) {
    const E = G.edge, g = { y: innerHeight - 2, c: null };
    return { pan: { x: E.x, g }, tab: E.tx == null ? null : { x: E.tx, g } };
  }
  const at = (d) => {
    const b = !gone(d) && firstBox(d);
    return b ? { x: b.x, g: { c: b.card, y: b.card.top - (b.card.cap ? 2 : 0) } } : null;
  };
  return { pan: at(run.ob.pan), tab: at(run.ob.table) };
}
const spot = (X, k) => {
  const s = spots(X);
  if (k === "A" || k === "B") return s.pan && { x: s.pan.x + (k === "A" ? SPOT_A : SPOT_B), g: s.pan.g };
  return s.tab && { x: s.tab.x + (k === "L" ? SPOT_L : SPOT_R), g: s.tab.g };
};
// which way a figure at spot k faces: towards the pan or the table
const FACE = { A: 1, B: -1, L: 1, R: -1 };
const hasTable = (X) => !!spot(X, "L");

// ---- the people
// data-sf-actor names, written out for the self-test's conformance check
const WHO = { cook: { name: "cook" }, volunteer: { name: "volunteer" }, guest: { name: "guest" }, child: { name: "child" } };
const UMB = { guest: [-2, -12], child: [-2, -10] };
const SHADES = { guest: "guestShades", child: "childShades" };
function person(X, kind) {
  const { C, S, run, look } = X;
  return C.actor(S[kind], WHO[kind].name, {
    jumpK: look.hurry ? 1 / LOOKS.HURRY : 1,
    dress: (el) => LOOKS.dress(run, el, look, {
      umbrella: UMB[kind], glow: 56, mouth: kind === "child" ? [5, 8] : [6, kind === "cook" ? 20 : 8],
      strips: { snow: S[kind + "Snow"], ...(SHADES[kind] ? { shades: S[SHADES[kind]] } : {}) },
    }),
  });
}
const wait = (X, ms) => $(X.C.wait(ms));
const hold = (X, a, f, ms, d, every = 360) => $(X.C.hold([[a, f, d]], ms, every));
// Into the spot k from above (on a card), or faded in (along the edge).
async function enter(X, a, k) {
  const { C, G } = X, s = spot(X, k), d = FACE[k];
  if (!s) throw STOP;
  if (G.edge) await routeStepIn({ C, L: { y: s.g.y } }, a, s.x, d, 500);
  else await $(C.drop(a, s.g, s.x, d));
  C.pose(a, F.stand, d);
  return a;
}
// To spot k: a high jump over whoever and whatever stands between when it is
// on the same row and near; to another card or far along it, a hop out and
// in again at k (what it holds goes with it), never a leap over the cards.
async function hopTo(X, a, k) {
  const { C } = X, s = spot(X, k);
  if (!s) throw STOP;
  if (Math.abs(s.g.y - a.y) > 24 || Math.abs(s.x - a.x) > 200) {
    await hopOff(X, a, -a.d);
    a.el.style.opacity = "";
    await enter(X, a, k);
    return true;
  }
  await $(C.jump(a, s.x, s.g.y, 64, F.jump));
  C.pose(a, F.stand, FACE[k]);
  return true;
}
// Out: a small hop away (d), faded out.
async function hopOff(X, a, d) {
  const { C } = X;
  C.pose(a, F.jump, d);
  await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + d * 10, a.y - 10), opacity: 0.6, offset: 0.5 }, { ...C.at(a, a.x + d * 18, a.y + 6), opacity: 0 }], 520));
  a.el.style.opacity = "0";
}
// Out from spot k, away from the pan or the table.
const hopAway = (X, a, k) => hopOff(X, a, -FACE[k]);
// A thing taken up where it can be seen: it fades into the hand. → its box.
const HAND_MS = 400, SLIDE_MS = 500;
function take(X, a, sp, x, y, look = "prop", f = 0) {
  const el = wearFrame(a.el, sp, x, y, look, f);
  X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: HAND_MS });
  return el;
}
// a figure puts down what it holds (data-look: prop, pole or rag): it fades
// out of the hand. → Promise (false if the scene halted meanwhile).
const shed = (X, a, look = "prop") => Promise.all([...a.el.querySelectorAll(`[data-look="${look}"]`)].map((e) => {
  const done = () => e.remove();
  return X.run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: HAND_MS, fill: "forwards" }).finished.then(done, done);
})).then(() => !X.C.halted);
// The pole in a cook's hands, and the stirring of it.
function takePole(X, a) {
  const { S, run } = X, el = take(X, a, S.pole, 22, 28, "pole");
  run.loop(el.querySelector("img"), S.pole.w, 720, 2);
}
const stirring = (X, list, ms) => $(X.C.hold(list.map(([a, k]) => [a, [F.a, F.b], FACE[k]]), ms, 360));
// Steam over the pan while it is filled: a plume of pictures that rise
// from across the omelette and fade, upright when calm, leaning with the wind
// and blown nearly flat in a storm, thicker in fog and the cold; in rain or
// snow small wisps at the foot of the stand too, beside the pan.
const STEAM_DX = [0, 2, 14, 24], STEAM_LEAN = [0, 0, 1, 2];
// One wisp on the stage: frame f of the steam with its foot at (x, y)
// (viewport px), rising up px and drifting dx px as it fades in and out;
// fixed to the screen with the pan along the bottom edge.
function wisp(run, sp, f, x, y, o) {
  const el = frameEl(sp, f, 0, 0), base = `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h)}px)`;
  if (o.fixed) el.dataset.sfFixed = "";
  run.stage.appendChild(el);
  run.fx(el, [{ transform: `${base} translate(0px,0px)`, opacity: 0 }, { transform: `${base} translate(${Math.round(o.dx * 0.25)}px,${-Math.round(o.up * 0.25)}px)`, opacity: o.op, offset: 0.25 },
    { transform: `${base} translate(${Math.round(o.dx)}px,${-o.up}px)`, opacity: 0 }], { duration: o.ms, delay: o.delay || 0, easing: "ease-out", fill: "both" })
    .finished.then(() => el.remove(), () => el.remove());
}
function steam(X, ms) {
  const { run, C, P, S, G } = X, sp = S.steam, frame = STEAM_LEAN[P.wind] + (P.thick ? 3 : 0);
  const foot = sp.w / 2 - (STEAM_BASE + 1) * 2, n = P.thick ? 3 : 2, fixed = !!G.edge;
  for (let i = 0; i * 450 < ms; i++) C.wait(i * 450).then((ok) => {
    const s = ok && spots(X).pan;
    if (!s) return;
    const x = s.x + PAN_MID + foot, dx = STEAM_DX[P.wind];
    for (let k = 0; k < n; k++) wisp(run, sp, frame, x + (k - (n - 1) / 2) * 30 + (Math.random() - 0.5) * 12, s.g.y - 18, { up: P.wind === 3 ? 12 : 22, dx: dx + (Math.random() - 0.5) * 4, ms: 1500, delay: k * 140, op: 0.95, fixed });
    if ((P.wet || P.snow) && i % 2 === 0) for (const fx of [44, 128]) wisp(run, sp, STEAM_LEAN[P.wind], s.x + fx + foot, s.g.y, { up: 12, dx: dx / 2, ms: 1300, op: 0.8, fixed });
  });
}
const wipe = async (X, a, ms, k) => {
  const rag = take(X, a, X.S.cloth, 22, 32, "rag");
  X.run.loop(rag.querySelector("img"), X.S.cloth.w, 600, 2);
  await $(X.C.hold([[a, [F.out, F.low], FACE[k]]], ms, 300));
  await $(shed(X, a, "rag"));
};

// The volunteers crack eggs at both ends of the table; the heap grows.
async function cracking(X, L, R, ms) {
  const { C, D } = X;
  const steps = 3;
  for (let i = 0; i < steps; i++) {
    await $(C.hold([[L, [F.a, F.b], FACE.L], [R, [F.b, F.a], FACE.R]], ms / steps, 300));
    const heap = Math.min(3, (D.st.heap | 0) + 1);
    diaryMark(D, "heap", heap);
    setTable(X, { heap });
  }
}
// Cook B sets the plates on the table (frame: the table with them; marked
// "served" as they show): the pole put away, the tray held up at the pan a
// second, carried over, held a second at the table, set down, back.
async function serveTray(X, cook, home, frame) {
  await $(shed(X, cook, "pole"));
  take(X, cook, X.S.tray, 14, 26);
  X.C.pose(cook, F.out, FACE[home]);
  await wait(X, 1000);
  await hopTo(X, cook, "R");
  X.C.pose(cook, F.out, FACE.R);
  await wait(X, 1000);
  diaryMark(X.D, "served");
  layPlates(X, frame);
  await $(shed(X, cook));
  await hopTo(X, cook, home);
}
// A guest comes to the table, takes a plate from the volunteer, holds it a
// while and tastes, then goes: the plate is in sight about 3 s. The plate
// slides along the table from the volunteer's hand into the guest's. back:
// the last guest of the round, the table goes back to this frame.
async function guest(X, kind, L, back) {
  const a = person(X, kind), [x, y] = kind === "child" ? [12, 14] : [18, 16];
  await enter(X, a, "R");
  const plate = L && take(X, L, X.S.plate, 18, 16);
  if (L) X.C.pose(L, F.out, FACE.L);
  await wait(X, 600);
  X.C.pose(a, F.out, FACE.R);
  if (plate) {
    const held = wearFrame(a.el, X.S.plate, x, y, "prop", 0);
    held.style.opacity = "0";
    const from = plate.getBoundingClientRect(), to = held.getBoundingClientRect();
    await $(X.C.move(plate, [{ transform: "translate(0px,0px)" }, { transform: `translate(${Math.round(to.left - from.left)}px,${Math.round(to.top - from.top)}px)` }], SLIDE_MS, "ease-in-out"));
    plate.remove();
    held.style.opacity = "";
    X.C.pose(L, F.stand, FACE.L);
  } else take(X, a, X.S.plate, x, y);
  if (back != null) layPlates(X, back);
  await wait(X, 1000);
  await hold(X, a, [F.a, F.out], 1800, FACE.R, 450);
  await hopAway(X, a, "R");
}

// ---- the scenes
const SCENES = {
  // the small hours: a cook wipes the cold pan, a volunteer brings a crate
  ready: async (X) => {
    const { C, D } = X, cook = person(X, "cook");
    await enter(X, cook, "A");
    const wiping = wipe(X, cook, 7000, "A");
    wiping.catch(() => {});
    await wait(X, 1800);
    if (hasTable(X)) {
      // the second crate once; later the volunteer comes to straighten them
      const v = person(X, "volunteer"), first = !D.st.crate;
      if (first) wearFrame(v.el, X.S.crate, 14, 16, "prop", 0);
      await enter(X, v, "R");
      await hold(X, v, first ? F.out : [F.out, F.low], 1200, FACE.R, 400);
      if (first) {
        shed(X, v);
        diaryMark(D, "crate");
        setTable(X, { table: 6 });
      }
      await wait(X, 2200);
      C.pose(v, F.stand, FACE.R);
      await hopAway(X, v, "R");
    }
    await wiping;
    await wait(X, 1500);
    await hopAway(X, cook, "A");
  },
  // dawn: the bowls set out, the empty pan warmed, the pole tried
  setup: async (X) => {
    const { C, D } = X, cook = person(X, "cook");
    await enter(X, cook, "A");
    const t = hasTable(X), L = t && person(X, "volunteer"), R = t && person(X, "volunteer");
    if (t) {
      wearFrame(L.el, X.S.bowl, 18, 12, "prop", 0);
      wearFrame(R.el, X.S.bowl, 18, 12, "prop", 0);
      await Promise.all([enter(X, L, "L"), C.wait(300).then((ok) => ok && enter(X, R, "R"))]);
      await $(C.hold([[L, F.out, FACE.L], [R, F.out, FACE.R]], 1500, 400));
      for (const a of [L, R]) shed(X, a);
      diaryMark(D, "bowls");
      setTable(X, { table: 3 });
    }
    takePole(X, cook);
    await stirring(X, [[cook, "A"]], 5000);
    C.pose(cook, F.stand, FACE.A);
    await wait(X, 2200);
    await Promise.all([hopAway(X, cook, "A"), ...(t ? [hopAway(X, L, "L"), hopAway(X, R, "R")] : [])]);
  },
  // the morning, the heart: cracked, poured, stirred, the first plates
  cook: async (X) => {
    const { C, D, S } = X, t = hasTable(X);
    let L = null, R = null;
    if (t) {
      L = person(X, "volunteer");
      R = person(X, "volunteer");
      await Promise.all([enter(X, L, "L"), C.wait(300).then((ok) => ok && enter(X, R, "R"))]);
    }
    if (t) {
      await cracking(X, L, R, 4200);
      C.pose(L, F.stand, FACE.L);
    }
    // the bowl to the pan, poured from spot A (B lies past the handle)
    const carrier = t ? R : person(X, "volunteer");
    // at the table it is taken up in view, else it comes in with the volunteer
    const bowl = t ? take(X, carrier, S.bowl, 18, 12) : wearFrame(carrier.el, S.bowl, 18, 12, "prop", 0);
    if (t) await hopTo(X, carrier, "A");
    else await enter(X, carrier, "A");
    C.pose(carrier, F.out, FACE.A);
    await wait(X, 700);
    // the first bowl into the clean pan; a later one shows as a pale patch
    // of raw egg on the golden, stirred in below
    if (!D.st.poured) {
      diaryMark(D, "poured");
      setPan(X, 1);
    } else setPan(X, RAW + 2 + Math.min(3, D.st.level | 0));
    setFrame(bowl, S.bowl, 1);
    await wait(X, 800);
    await hopAway(X, carrier, "A");
    const A = person(X, "cook"), B = person(X, "cook");
    await Promise.all([enter(X, A, "A"), C.wait(250).then((ok) => ok && enter(X, B, "B"))]);
    takePole(X, A);
    takePole(X, B);
    steam(X, 7000);
    await stirring(X, [[A, "A"], [B, "B"]], 1800);
    setPan(X, 2 + (D.st.level | 0));
    await stirring(X, [[A, "A"], [B, "B"]], 5000);
    C.pose(A, F.stand, FACE.A);
    if (t) {
      diaryMark(D, "level", Math.max(1, D.st.level | 0));
      setPan(X, 2 + D.st.level);
      await serveTray(X, B, "B", 8);
      await guest(X, "guest", L, 10);
    } else {
      diaryMark(D, "level", Math.max(1, D.st.level | 0));
      setPan(X, 2 + D.st.level);
      shed(X, B, "pole");
      C.pose(B, F.stand, FACE.B);
      await wait(X, 600);
    }
    await Promise.all([hopAway(X, A, "A"), hopAway(X, B, "B"), ...(t ? [hopAway(X, L, "L")] : [])]);
  },
  // the afternoon: stirred, a tray to the table, free plates
  serve: async (X) => {
    const { C, D, P } = X, A = person(X, "cook"), B = person(X, "cook"), t = hasTable(X);
    await Promise.all([enter(X, A, "A"), C.wait(250).then((ok) => ok && enter(X, B, "B"))]);
    const L = t && person(X, "volunteer");
    if (t) await enter(X, L, "L");
    takePole(X, A);
    takePole(X, B);
    steam(X, 6500);
    await stirring(X, [[A, "A"], [B, "B"]], 6000);
    const level = Math.min(3, Math.max(P.level, D.st.level | 0) + 1);
    diaryMark(D, "level", level);
    setPan(X, 2 + level);
    C.pose(A, F.stand, FACE.A);
    if (t) {
      await serveTray(X, B, "B", 4);
      await guest(X, "guest", L, X.narrow ? 9 : null);
      if (!X.narrow) await guest(X, "child", L, 9);
    } else {
      await $(shed(X, B, "pole"));
      await hopAway(X, B, "B");
      const g = person(X, "guest");
      await enter(X, g, "B");
      take(X, g, X.S.plate, 18, 16);
      await hold(X, g, F.out, 1200, FACE.B);
      await hold(X, g, [F.a, F.out], 1800, FACE.B, 450);
      await hopAway(X, g, "B");
    }
    await Promise.all([hopAway(X, A, "A"), ...(t ? [hopAway(X, L, "L"), hopAway(X, B, "B")] : [])]);
  },
  // dusk: the empty pan wiped (from A) and scraped with the pole (from B,
  // past the handle), the crates stacked, a last guest waves
  empty: async (X) => {
    const { C } = X, A = person(X, "cook"), B = person(X, "cook"), t = hasTable(X);
    await Promise.all([enter(X, A, "A"), C.wait(250).then((ok) => ok && enter(X, B, "B"))]);
    takePole(X, B);
    const scraping = stirring(X, [[B, "B"]], 7000).then(() => { shed(X, B, "pole"); C.pose(B, F.stand, FACE.B); });
    const wiping = Promise.all([wipe(X, A, 7000, "A"), scraping]);
    wiping.catch(() => {});
    if (t) {
      // the last crate stacked once; later the volunteer straightens them
      const L = person(X, "volunteer"), first = !X.D.st.stacked;
      if (first) wearFrame(L.el, X.S.crate, 14, 16, "prop", 1);
      await enter(X, L, "L");
      await hold(X, L, first ? F.out : [F.out, F.low], 1500, FACE.L, 400);
      if (first) {
        shed(X, L);
        diaryMark(X.D, "stacked");
        setTable(X, { table: 5 });
      }
      await wait(X, 600);
      const g = person(X, "child");
      await enter(X, g, "R");
      for (let i = 0; i < 3; i++) await hold(X, g, [F.b, F.stand], 700, FACE.R, 250);
      await Promise.all([hopAway(X, g, "R"), hopAway(X, L, "L")]);
    }
    await wiping;
    await wait(X, 800);
    await Promise.all([hopAway(X, A, "A"), hopAway(X, B, "B")]);
  },
  // the evening: a last wipe, the step beside the heap swept
  rest: async (X) => {
    const { C } = X, cook = person(X, "cook");
    await enter(X, cook, "A");
    const wiping = wipe(X, cook, 6000, "A");
    wiping.catch(() => {});
    if (hasTable(X)) {
      const v = person(X, "volunteer");
      await enter(X, v, "L");
      take(X, v, X.S.broom, 20, 14);
      for (let i = 0; i < 6; i++) await hold(X, v, i % 2 ? F.low : F.out, 800, -1);
      await hopAway(X, v, "L");
    }
    await wiping;
    await wait(X, 1800);
    await hopAway(X, cook, "A");
  },
};

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), H = run.ob || (run.ob = { pan: null, table: null, edge: null }), D = diaryOf(run, "obDate");
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st);
  const X = { run, S, ctx, P, D, narrow: innerWidth < 600, look: { ...LOOKS.of(ctx), slip: false } };
  const pan = panOn(X);
  X.G = {};
  if (pan) {
    if (!firstBox(pan)) return run.sleep(1500);
    tableOn(X);
    if (H.edge) { H.edge.el.remove(); H.edge = null; }
    emberSet(run, pan, P.fire, 2000);
    setPan(X, P.fill);
    setTable(X, { table: P.table, heap: P.heap, snow: P.snow });
  } else {
    // along the edge, kept for the window: what changed since the last
    // sequence fades over as on a card
    X.G.edge = edgeOn(X);
    setFire(X, FIRE[P.fire]);
    setPan(X, P.fill);
    setTable(X, { table: P.table, heap: P.heap, snow: P.snow });
  }
  await castPass(run, { legs: pan ? [spots(X).pan.g] : null, stand: F.stand }, async (C) => SCENES[P.scene]({ ...X, C }));
  return run.sleep(1200);
}

defineSeason({
  id: "omelette-de-bessieres-fr",
  name: "L'omelette géante de Bessières",
  aka: ["The giant Easter omelette of Bessières"],
  since: "0.3.4",
  version: 2,
  cultures: ["france"],
  region: "Occitanie",
  date: DATE.westernEaster(1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "morning" },
    actor: { name: "a volunteer", select: '[data-sf-actor="volunteer"]' },
    decor: { name: "the pan", id: "pan", min: 1 },
  },
  internals: {
    ART, sprites, PEOPLE, F, PAN, RAW, STEAM, STAND, TABLE, HEAP, FIRE, SCENES, SCENE_OF, PAN_W, PAN_H, PAN_AT, PAN_FOOT, PAN_MID, SPOT_A, SPOT_B, TAB_W, SPOT_L, SPOT_R,
    plan,
  },
});
} // end of the show's own code
}
