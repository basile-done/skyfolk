// Skyfolk 0.3.4, show file "keti-koti-nl": built from src/seasons/keti-koti-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "keti-koti-nl";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, actorAt, bob, boxesOf, cardLeg, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, fr, frameEl, frameHtml, grid, groupPass, hl, keepChoice, lampsLit, lazyArt, legDir, line, out, pen, propLive, px, rise, route, routeVia, setFrame, snowTop, steadyGlowHtml, sway, sweat, wearFrame, windOf } = K;
{ // the show's own code
// keti-koti-nl: Keti Koti (1 July): paper garlands and the pot at home on 30 June; on the day a wreath laid in a park in the morning, the walk in festive dress with white parasols in the afternoon, heri heri shared, and supper by lamplight
//
// 30 June is quiet and indoors (a home on a card: garland, pot, lamp). 1 July
// begins at home, then a plain plinth in a park: people gather at dawn, lay
// the wreath in the morning (no hurry, no music), walk in festive dress in
// the afternoon, share heri heri from one pot, and eat together at dusk and
// in the evening. The wreath, the garland and the bead necklace stay as the
// date has seen them (the diary).

// ---- art
const KK_PAL = {
  ...PAL, 1: "#f6cf9f", 2: "#d29a68", 3: "#8a5632", 4: "#6a4026", // skins, light to deep
  p: "#9b59d0", O: "#ff8c2a", C: "#e8559a", T: "#22a39d", Z: "#e8685a", i: "#c8ccd2", h: "#4a5f96",
  m: "#f4ead0", x: "#8f99a4", X: "#c3cad2", z: "#3f8a55",
};
const F = { STAND: 4, REACH: 5, BOW: 6, JUMP: 7, SIT: 8 };
// A woman, 16 × 24, facing right: a head cloth in one soft fold, its tip leaning back,
// a short jacket ending under the bust and a wide long skirt in a print.
function womanRows(c, pose, step) {
  const g = grid(16, 24), [P, H] = pen(g), low = pose === F.SIT ? 4 : 0, bow = pose === F.BOW ? 1 : 0;
  const top = low + bow;
  H(3, 4, top, c.cloth); H(4, 10, top + 1, c.cloth); H(4, 11, top + 2, c.cloth); H(5, 10, top + 3, c.print);
  for (let y = 4; y <= 7; y++) H(6 + bow, y === 7 ? 9 + bow : 10 + bow, top + y, c.skin);
  P(9 + bow, top + 5, "k"); P(5, top + 4, c.cloth); P(5, top + 5, c.cloth);
  for (let y = 8; y <= 11; y++) H(y === 8 ? 6 : 5, y === 8 ? 9 : 10, low + y, c.jacket);
  if (pose === F.REACH) { H(11, 13, low + 9, c.jacket); H(14, 15, low + 9, c.skin); } else { P(11, low + 9, c.jacket); P(11, low + 10, c.jacket); P(11, low + 11, c.skin); P(12, low + 12, c.skin); }
  const from = 12 + low, rows = 23 - from;
  for (let y = from; y < 23; y++) {
    const w = Math.round(((y - from) / Math.max(1, rows - 1)) * 4), a = 5 - w, b = 10 + w;
    for (let x = a; x <= b; x++) P(x, y, (x * 3 + y * 5) % 7 === 0 ? c.dot : c.skirt);
  }
  const feet = pose === F.JUMP ? [] : [[5, 9], [6, 8], [4, 10], [6, 8]][step] || [5, 9];
  for (const x of feet) H(x, x + 1, 23, "k");
  return out(g);
}
// A man (12 × 22) or a child (10 × 17) in a plain festive shirt and trousers.
function plainRows(c, pose, step) {
  const W = c.kid ? 10 : 12, H0 = c.kid ? 17 : 22, g = grid(W, H0), [P, H, V] = pen(g);
  const low = pose === F.SIT ? (c.kid ? 3 : 4) : 0, bow = pose === F.BOW ? 1 : 0, top = low + bow;
  const l = c.kid ? 2 : 3, r = l + 4, neck = 6, waist = c.kid ? 11 : 14;
  H(l, r, top, c.hair); H(l - 1, r, top + 1, c.hair); P(l - 1, top + 2, c.hair);
  for (let y = 2; y <= 5; y++) H(l + bow + (y === 2 ? 1 : 0), r + bow + (y === 5 ? -1 : 0), top + y, c.skin);
  H(l, l + 1, top + 2, c.hair); P(r - 1 + bow, top + 3, "k");
  for (let y = neck; y < waist; y++) H(l, r, low + y, c.shirt);
  const arm = low + neck + 1;
  if (pose === F.REACH) { H(r + 1, r + 2, arm, c.shirt); P(Math.min(W - 1, r + 3), arm, c.skin); } else { V(r + 1, arm, arm + 2, c.shirt); P(r + 1, arm + 3, c.skin); }
  if (pose === F.SIT) {
    H(l, r + 2, low + waist, "h"); H(l, r + 2, low + waist + 1, "h");
    for (let y = low + waist + 2; y < H0 - 1; y++) H(r + 1, r + 2, y, "h");
    H(r + 1, r + 3, H0 - 1, "k");
  } else {
    const feet = pose === F.JUMP ? [l, r - 1] : [[l - 1, r], [l + 1, r - 2], [l - 2, r + 1], [l + 1, r - 2]][step] || [l, r - 1];
    H(l, r, waist, "h");
    for (let k = 0; k < 2; k++) {
      const hip = k ? r - 1 : l, end = pose === F.JUMP ? H0 - 3 : H0 - 1;
      for (let y = waist + 1; y < end; y++) { const x = Math.round(hip + ((feet[k] - hip) * (y - waist)) / (end - waist)); H(x, x + 1, y, "h"); }
      H(feet[k], feet[k] + 2, end, "k");
    }
  }
  return out(g);
}
const sheet = (fn, c) => [0, 1, 2, 3, F.STAND, F.REACH, F.BOW, F.JUMP, F.SIT].map((f) => fn(c, f < 4 ? -1 : f, f < 4 ? f : 4));
const AUNTIE = sheet(womanRows, { cloth: "y", print: "u", jacket: "y", skirt: "u", dot: "y", skin: "3" });
const NEIGHBOUR = sheet(womanRows, { cloth: "T", print: "Z", jacket: "T", skirt: "Z", dot: "T", skin: "4" });
const MAN = sheet(plainRows, { hair: "k", skin: "2", shirt: "z" });
const CHILD = sheet(plainRows, { hair: "o", skin: "3", shirt: "C", kid: true });

// A white parasol, 14 × 21, its stick in column 6: dry, snow on it, wet drops.
function parasolRows(look) {
  const g = grid(14, 21), [P, H, V] = pen(g);
  H(5, 8, 0, "n"); H(3, 10, 1, "n"); H(2, 11, 2, "n"); H(1, 12, 3, "n"); H(0, 13, 4, "n"); H(0, 13, 5, "w");
  for (const x of [0, 3, 6, 9, 12]) P(x, 6, "w");
  for (const [x, y] of [[4, 2], [3, 4], [9, 2], [10, 4], [6, 1], [6, 3]]) P(x, y, "i");
  V(6, 6, 20, "b");
  if (look === "snow") { H(4, 9, 0, "g"); H(2, 4, 1, "g"); H(9, 11, 1, "g"); }
  if (look === "rain") for (const x of [0, 3, 9, 12]) { P(x, 8, "v"); P(x + 1, 10, "v"); }
  return out(g);
}
const PARASOL = ["dry", "snow", "rain"].map(parasolRows);
// The wreath, 12 × 12: an open ring of leaves with white and yellow flowers.
function wreathRows() {
  const g = grid(12, 12);
  for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) { const r = Math.hypot(x - 5.5, y - 5.5); if (r <= 5.8 && r >= 2.7) px(g, x, y, (x + y) % 2 ? "e" : "z"); }
  for (const [x, y, c] of [[5, 1, "n"], [9, 3, "y"], [9, 8, "n"], [5, 10, "y"], [1, 8, "n"], [1, 3, "y"]]) { hl(g, x, x + 1, y, c); }
  return out(g);
}
// The plinth, 22 × 22: a plain grey block on a step, two grass tufts; frames:
// bare, with the wreath, and both with snow.
function plinthRows(wreath, snow) {
  const g = grid(22, 22), [P, H] = pen(g);
  H(4, 17, 4, "X"); H(4, 17, 5, "X");
  for (let y = 6; y < 19; y++) { H(5, 16, y, "x"); P(5, y, "X"); }
  H(3, 18, 19, "X"); H(2, 19, 20, "x"); H(2, 19, 21, "x");
  for (const x of [0, 20]) { P(x, 19, "e"); H(x, x + 1, 20, "e"); H(x, x + 1, 21, "z"); }
  if (snow) H(4, 17, 4, "n");
  if (wreath) wreathRows().forEach((r, y) => [...r].forEach((c, x) => c !== "." && P(x + 5, y + 8, snow && y < 2 ? "n" : c)));
  return out(g);
}
const PLINTH = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([w, s]) => plinthRows(w, s));
// The pot of heri heri, 14 × 10: open with food, lidded, lidded with snow, empty.
function potRows(lid, snow) {
  const g = grid(14, 10), [P, H] = pen(g);
  for (let y = 3; y < 10; y++) H(y === 9 ? 3 : 2, y === 9 ? 10 : 11, y, "r");
  P(0, 4, "d"); P(1, 4, "d"); P(12, 4, "d"); P(13, 4, "d"); H(2, 11, 3, "i");
  if (lid) { H(3, 10, 2, "r"); H(6, 7, 1, "d"); if (snow) H(3, 10, 1, "n"); } else { H(3, 10, 2, "m"); P(4, 2, "y"); P(8, 2, "y"); P(6, 1, "m"); }
  return out(g);
}
const POT = [potRows(false), potRows(true), potRows(true, true), potRows(false).map((r, y) => (y > 2 ? r : y === 2 ? "...dddddddd..." : "..............") )];
// A bowl, 8 × 5: with food (cream and yellow pieces, half an egg), empty.
const BOWL = [["..my.n..", ".mymnyn.", "iiiiiiii", ".iXXXXi.", "..iiii.."], ["........", "........", "iiiiiiii", ".iXXXXi.", "..iiii.."]];
const LAMP = [[".kk.", "kyyk", "kmyk", "kyyk", "kkkk", ".bb.", ".bb."], [".kk.", "kiik", "kiik", "kiik", "kkkk", ".bb.", ".bb."]];
// The outdoor table, 44 × 9: a purple cloth and two legs.
function tableRows() {
  const g = grid(44, 9), [, H, V] = pen(g);
  H(0, 43, 0, "X"); for (let y = 1; y < 5; y++) H(1, 42, y, y === 4 ? "O" : "p");
  for (const x of [4, 38]) { V(x, 5, 8, "b"); V(x + 1, 5, 8, "b"); }
  return out(g);
}
const TABLE = [tableRows()];
// The home, 48 × 30: a piece of wall with a window, and a table. The window:
// day, night, rain, snow, fog.
function wallRows(win) {
  const g = grid(48, 30), [P, H, V] = pen(g);
  for (let y = 0; y < 29; y++) H(1, 46, y, "m");
  H(0, 47, 29, "b"); V(0, 0, 28, "l"); V(47, 0, 28, "l"); H(0, 47, 0, "l");
  const sky = { day: "g", night: "h", rain: "x", snow: "i", fog: "X" }[win];
  for (let y = 8; y < 17; y++) H(5, 15, y, sky);
  H(4, 16, 7, "b"); H(4, 16, 17, "b"); V(4, 7, 17, "b"); V(16, 7, 17, "b"); V(10, 8, 16, "b");
  if (win === "night") { P(7, 10, "n"); P(13, 13, "n"); }
  if (win === "rain") for (const [x, y] of [[6, 9], [8, 13], [12, 10], [14, 14], [7, 15]]) { P(x, y, "v"); P(x, y + 1, "v"); }
  if (win === "snow") { for (const [x, y] of [[6, 10], [9, 13], [12, 9], [14, 12]]) P(x, y, "n"); H(5, 15, 16, "n"); }
  H(19, 45, 21, "l"); H(19, 45, 22, "b"); V(21, 23, 28, "b"); V(43, 23, 28, "b");
  return out(g);
}
const WINDOWS = ["day", "night", "rain", "snow", "fog"];
const WALL = WINDOWS.map(wallRows);
// The garland, 46 × 30, many colours strip to strip: a few strips on the table,
// hanging from one end, up.
const STRIPS = ["p", "O", "T", "u", "C", "O", "p", "C", "u", "T"];
function garlandRows(k) {
  const g = grid(46, 30), at = (i, x, y) => { const c = STRIPS[i % STRIPS.length]; hl(g, x, x + 1, y, c); hl(g, x, x + 1, y + 1, c); };
  if (k === 0) for (let i = 0; i < 6; i++) at(i, 20 + i * 2, 19 + (i % 2));
  if (k === 1) { for (let i = 0; i < 12; i++) at(i, 1 + i, 1 + Math.round(i * 1.6)); }
  if (k === 2) for (let i = 0; i < 22; i++) at(i, 1 + i * 2, 1 + Math.round(5 * Math.sin((Math.PI * i) / 21)));
  return out(g);
}
const GARLAND = [0, 1, 2].map(garlandRows);
const BASKET = [["..b..b..", ".lyelbl.", "bbbbbbbb", "blblblbl", ".bbbbbb."]];
const CLOTH = [["..y.....y...", ".yyyyuyyyyy.", "yyuyyyyyuyyy"]];
const LEANING = [["..b.", "..n.", ".nnn", ".nin", ".nin", ".nnn", "..n.", "..b.", ".b..", ".b..", "b...", "b..."]];
// Beads on a string, 9 × 4: one to five; and the necklace worn.
const BEAD_C = ["p", "O", "T", "u", "C"];
const BEADS = [1, 2, 3, 4, 5].map((n) => { const g = grid(9, 4); hl(g, 0, 8, 2, "m"); for (let i = 0; i < n; i++) { px(g, i * 2, 1, BEAD_C[i]); px(g, i * 2, 2, BEAD_C[i]); } return out(g); });
const NECKLACE = [["p.....C", ".O...u.", "..TOp.."]];
const STRIP_ROW = [1, 2, 3, 4].map((n) => { const g = grid(8, 3); for (let i = 0; i < n; i++) { hl(g, i * 2, i * 2 + 1, 0, STRIPS[i]); hl(g, i * 2, i * 2 + 1, 1, STRIPS[i]); } return out(g); });
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."]];
const STEAM = [[".i.", "i..", ".i."]];
const PIECE = [["my", "ym"]];
const flat = (rows) => ({ frames: rows, pal: KK_PAL });
const ART = {
  auntie: flat(AUNTIE), neighbour: flat(NEIGHBOUR), man: flat(MAN), child: flat(CHILD),
  manSnow: { frames: snowTop(MAN, { rel: true }), ring: false, pal: KK_PAL },
  childSnow: { frames: snowTop(CHILD, { rel: true }), ring: false, pal: KK_PAL },
  parasol: flat(PARASOL), wreath: flat([wreathRows()]), plinth: flat(PLINTH), pot: flat(POT), bowl: flat(BOWL), lamp: flat(LAMP),
  table: flat(TABLE), wall: flat(WALL), garland: flat(GARLAND), basket: flat(BASKET), cloth: flat(CLOTH), leaning: flat(LEANING),
  beads: flat(BEADS), necklace: flat(NECKLACE), paper: flat(STRIP_ROW), note: flat(NOTE), steam: flat(STEAM), piece: flat(PIECE),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
const LEAD = ["paper", "paper", "garlands", "pot", "pot", "resting"];
const DAYS = ["ready", "gather", "wreath", ["walk", "share"], "table", "supper"];
const sceneOf = (ctx) => (ctx.part === "lead" ? LEAD : DAYS)[cell(ctx)];
const INDOOR = ["paper", "garlands", "pot", "resting", "ready"];
const scenesOf = (ctx) => [].concat(sceneOf(ctx));
const isHome = (ctx) => scenesOf(ctx).every((s) => INDOOR.includes(s));
const hasPlinth = (ctx) => !isHome(ctx);
const hasTable = (ctx) => ctx.part === "day" && cell(ctx) >= 3;
// What stands: from the context and what the date has seen (st).
function stateOf(ctx, st = {}) {
  const sc = scenesOf(ctx)[0], c = cell(ctx), f = ctx.family;
  const wet = f === "rain" || f === "storm", snow = f === "snow";
  return {
    garland: sc === "paper" ? (c === 1 ? 1 : 0) : sc === "garlands" ? (st.hung ? 2 : 1) : 2,
    pot: sc === "pot" ? "cooking" : sc === "resting" || sc === "ready" ? "lid" : "empty",
    basket: sc === "garlands" || (sc === "paper" && c === 1),
    wreath: ctx.part === "day" && c >= 2 && (c >= 3 || !!st.laid),
    lamp: INDOOR.includes(sc) ? c === 0 || c >= 4 || f === "fog" : lampsLit(ctx),
    window: snow ? "snow" : wet ? "rain" : f === "fog" ? "fog" : ctx.phase === "night" ? "night" : "day",
    snow, lid: wet || snow, empty: c === 5,
    parasol: snow ? 1 : wet ? 2 : 0,
    steam: ctx.band === "freezing" ? 4 : ctx.band === "cold" || ctx.band === "cool" ? 3 : ctx.band === "hot" ? 1 : 2,
    necklace: !!st.strung || (ctx.part === "day" && c >= 4),
  };
}
// Where n figures stand beside the decorations on a card: outward from the
// box's edges, the wider side first, two a side before a third; each faces
// the box. card: { l, r }; box: { x, w }; others: boxes to keep off too.
const FIRST = 30, STEP = 40, EDGE = 16;
function slotsFor(card, box, n, others = []) {
  const all = [box, ...others];
  const free = (x) => x >= card.l + EDGE && x <= card.r - EDGE && all.every((b) => x <= b.x - FIRST + 0.5 || x >= b.x + b.w + FIRST - 0.5);
  const side = (dir) => {
    const list = [];
    for (let x = dir > 0 ? box.x + box.w + FIRST : box.x - FIRST; x >= card.l + EDGE && x <= card.r - EDGE && list.length < 8; x += dir * STEP) if (free(x)) list.push({ x, d: -dir });
    return list;
  };
  const [a, b] = [side(1), side(-1)].sort((p, q) => q.length - p.length);
  return [...a.slice(0, 2), ...b.slice(0, 2), ...a.slice(2), ...b.slice(2)].slice(0, n);
}

// Where the neighbour (at n.x, facing the table box B on card `from`) lands
// on card k and where her host stands there, so that her jump crosses neither
// the table nor the host; null when k will not do.
function visitSpots(n, B, from, k) {
  if (k.el === from.el) return null;
  const out = -n.d, fits = (x) => x >= k.l + 20 && x <= k.r - 20;
  let guest, host;
  if (Math.abs(k.top - from.top) > 60) {
    guest = Math.min(k.r - 20, Math.max(k.l + 20, n.x));
    host = guest + out * 44;
    if ((guest - n.x) * out < 0) return null;
  } else {
    if (out > 0 ? k.l < from.r - 2 : k.r > from.l + 2) return null;
    guest = out > 0 ? k.l + 24 : k.r - 24;
    host = guest + out * 44;
  }
  return fits(guest) && fits(host) ? { card: k, guest, host } : null;
}

// ---- the cast
const ROOM = 76;
const KINDS = {
  auntie: { name: "auntie", woman: true, mouth: [6, 14], hand: 26 }, neighbour: { name: "neighbour", woman: true, mouth: [6, 14], hand: 26 },
  man: { name: "man", um: [0, -12], mouth: [6, 12], hand: 22 }, child: { name: "child", um: [-2, -10], mouth: [4, 10], hand: 18 },
};
const lookOf = (ctx, indoor) => LOOKS.of(ctx, { indoor });
function member(run, S, C, ctx, name, o = {}) {
  const K = KINDS[name], indoor = !!o.indoor, look = lookOf(ctx, indoor), V = stateOf(ctx, run.kk.D.st), k = o.hurry && look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[name], K.name, {
    speed: 60 * k, cycle: 560 / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: K.um, strips: K.woman ? undefined : { snow: S[name + "Snow"] }, glow: 70, mouth: K.mouth, sweat: K.woman ? false : undefined }),
  });
  a.indoor = indoor;
  if (K.woman && !indoor) holdParasol(run, S, a, V, ctx);
  if (name === "child" && V.necklace && !indoor) wearFrame(a.el, S.necklace, 6, 16, "necklace");
  return a;
}
function holdParasol(run, S, a, V, ctx) {
  const p = wearFrame(a.el, S.parasol, 12, -22, "parasol", a.indoor ? 0 : V.parasol);
  const quiet = a.indoor || ctx.phase === "dawn" || ctx.phase === "morning";
  if (!quiet && windOf(ctx) > 1) sway(p, windOf(ctx), { origin: "44% 100%", k: 0.6 });
  return p;
}
// What a figure holds, at its hands (css px on the actor, facing right).
const HOLD = { wreath: { man: [12, 14] }, bowl: { auntie: [20, 22], neighbour: [20, 22], man: [14, 18], child: [10, 14] } };
const holdWreath = (S, a) => wearFrame(a.el, S.wreath, HOLD.wreath.man[0], HOLD.wreath.man[1], "wreath");
// how close to the plinth's edge he stands to lay it (his body meets it)
const NEAR = 12;
const holdBowl = (S, a, name) => wearFrame(a.el, S.bowl, HOLD.bowl[name][0], HOLD.bowl[name][1], "bowl");
const unpin = (a, look) => a.el.querySelectorAll(`[data-look="${look}"]`).forEach((e) => e.remove());

// ---- decorations: one card each, kept for the window. The table, with its
// lamps, never shares a card with the plinth: on a dashboard with a single
// card it takes it from the afternoon on, and the plinth goes.
const shared = (d, e) => boxesOf(d).some((b) => boxesOf(e).some((c) => c.card.el === b.card.el));
const redraw = (d) => d && !d.dead && DECOR.redraw(d);
function pickOne(cards, set, avoid, w) {
  const wide = keepChoice(cards, set, 1, (c) => c.width >= w && !avoid.has(c.el));
  return wide.length ? wide : keepChoice(cards, set, 1, (c) => c.width >= 160);
}
const HOB = '<div data-k="hob" style="position:absolute;left:48px;top:40px;width:36px;height:4px;background:#5b6068"></div>'; // under the pot
function decorate(run, S, K) {
  // only what stands already is redrawn: a box just made is left to fade in
  const old = [K.home, K.plinth, K.table].filter(propLive);
  const now = () => stateOf(K.ctx, K.D.st);
  if (isHome(K.ctx) && !propLive(K.home)) K.home = run.decorate({
    id: "home", zone: "top-left", w: S.wall.w, h: S.wall.h, inset: 8, sink: 2,
    pick: (cards) => pickOne(cards, K.homeSet, K.none, 240),
    keep: () => isHome(run.ctx()),
    draw: (box) => {
      const V = now(), lamp = V.lamp ? 0 : 1;
      box.el.dataset.garland = V.garland;
      box.el.dataset.pot = V.pot;
      box.el.innerHTML = frameHtml(S.wall, WINDOWS.indexOf(V.window), 0, 0)
        + frameHtml(S.garland, V.garland, 2, 2, { attrs: 'data-k="garland"' })
        + (V.pot === "cooking" || V.pot === "lid" ? HOB : "")
        + frameHtml(S.pot, V.pot === "lid" ? 1 : V.pot === "cooking" ? 0 : 3, 52, V.pot === "empty" ? 22 : 18, { attrs: 'data-k="pot"' })
        + (V.pot === "lid" && K.ctx.part === "lead" ? [0, 6].map((y) => frameHtml(S.bowl, 1, 38, 30 - y)).join("") : "")
        + (V.basket ? frameHtml(S.basket, 0, 56, 46, { attrs: 'data-k="basket"' }) : "")
        + (K.ctx.part === "day" ? frameHtml(S.cloth, 0, 22, 34, { attrs: 'data-k="cloth"' }) + frameHtml(S.leaning, 0, 86, 34, { attrs: 'data-k="leaning"' }) : "")
        + (V.lamp ? steadyGlowHtml(36, 82, 34) : "") + frameHtml(S.lamp, lamp, 78, 26, { attrs: 'data-k="lamp"' });
      // the folded parasol leans at the end of the home where she comes to stand
      const s = K.ctx.part === "day" && box.card && slotsFor(box.card, box, 1)[0];
      if (s && s.x < box.x) Object.assign(box.el.querySelector('[data-k="leaning"]').style, { left: "2px", transform: "scaleX(-1)" });
    },
    grow: fadeIn, leave: fadeOut,
  });
  if (hasTable(K.ctx) && !propLive(K.table)) K.table = run.decorate({
    id: "table", zone: "top-left", w: S.table.w, h: 44, inset: 8, sink: 2,
    pick: (cards) => pickOne(cards, K.tableSet, K.plinthSet, 240),
    keep: () => hasTable(run.ctx()),
    draw: (box) => {
      const V = now(), y = box.h - S.table.h;
      box.el.innerHTML = frameHtml(S.table, 0, 0, y)
        + frameHtml(S.pot, V.lid ? (V.snow ? 2 : 1) : 0, 30, y - S.pot.h + 2, { attrs: 'data-k="pot"' })
        + [8, 64].map((x, i) => frameHtml(S.bowl, V.empty && i ? 1 : 0, x, y - S.bowl.h + 4, { attrs: 'data-k="bowl"' })).join("")
        + [-1, 78].map((x) => (V.lamp ? steadyGlowHtml(34, x + 6, y - 10) : "") + frameHtml(S.lamp, V.lamp ? 0 : 1, x, y - S.lamp.h + 2, { attrs: 'data-k="lamp"' })).join("");
    },
    grow: fadeIn, leave: fadeOut,
  });
  if (hasPlinth(K.ctx) && !propLive(K.plinth)) K.plinth = run.decorate({
    id: "plinth", zone: "top-right", w: S.plinth.w, h: S.plinth.h, inset: 8, sink: 2,
    pick: (cards) => (hasTable(run.ctx()) ? keepChoice(cards, K.plinthSet, 1, (c) => c.width >= 160 && !K.tableSet.has(c.el)).filter((c) => !K.tableSet.has(c.el)) : pickOne(cards, K.plinthSet, K.tableSet, 200)),
    keep: () => hasPlinth(run.ctx()) && !(hasTable(run.ctx()) && shared(K.plinth, K.table)),
    draw: (box) => {
      const V = now();
      box.el.dataset.wreath = V.wreath ? 1 : 0;
      box.el.innerHTML = frameHtml(S.plinth, (V.wreath ? 1 : 0) + (V.snow ? 2 : 0), 0, 0);
    },
    grow: fadeIn, leave: fadeOut,
  });
  old.forEach(redraw);
}

// ---- a scene beside one decoration (on its card, or without cards along the
// bottom of the screen with the thing itself as a picture): script(G)
const EDGE_PROP = { home: "wall", plinth: "plinth", table: "table" };
async function stage(run, S, K, which, script) {
  const ctx = K.ctx, box = propLive(K[which]) && firstBox(K[which]);
  const card = box && DECOR.forPass(run.owner).find((c) => c.el === box.card.el);
  const legs = card ? [cardLeg(card, 1)] : null;
  K.prop = null;
  return castPass(run, { legs, stand: F.STAND, jump: F.JUMP }, async (C) => {
    let B = box, l = 0, r = innerWidth, y = innerHeight - 2, others = [];
    if (card) {
      l = card.l; r = card.r; y = legs[0].y;
      others = [K.home, K.plinth, K.table].filter((d) => d && d !== K[which]).flatMap(boxesOf).filter((b) => b.card.el === card.el);
    } else {
      const sp = S[EDGE_PROP[which]], p = C.actor(sp, which), x = Math.round(innerWidth / 2);
      C.place(p, x, y, 1);
      const V = stateOf(ctx, K.D.st);
      C.pose(p, which === "plinth" ? (V.wreath ? 1 : 0) + (V.snow ? 2 : 0) : which === "home" ? WINDOWS.indexOf(V.window) : 0);
      B = { x: x - p.w / 2, w: p.w };
      if (which === "home") {
        wearFrame(p.el, S.garland, 2, 2, "garland", V.garland);
        if (V.pot === "cooking" || V.pot === "lid") p.el.fl.insertAdjacentHTML("beforeend", HOB);
        wearFrame(p.el, S.pot, 52, V.pot === "empty" ? 22 : 18, "pot", V.pot === "lid" ? 1 : V.pot === "cooking" ? 0 : 3);
      }
      if (which === "table") {
        wearFrame(p.el, S.pot, 30, 2 - S.pot.h, "pot", V.lid ? (V.snow ? 2 : 1) : 0);
        for (const [i, bx] of [8, 64].entries()) wearFrame(p.el, S.bowl, bx, 4 - S.bowl.h, "served", V.empty && i ? 1 : 0);
        for (const lx of [-1, 78]) wearFrame(p.el, S.lamp, lx, 2 - S.lamp.h, "lamp", V.lamp ? 0 : 1);
      }
      K.prop = p;
      fadeThing(C, p.el, 0, 1);
    }
    const slots = slotsFor({ l, r }, B, 6, others);
    let used = 0;
    const G = {
      C, B, y, l, r, card, leg: card ? legs[0] : null, box: card ? box : null,
      // a figure drops in on the next free slot; null when the card has no
      // room. o.hold(a): what it brings, in its hands before it is seen
      async join(name, o = {}) {
        const s = slots[used];
        if (!s) return null;
        used++;
        const a = member(run, S, C, ctx, name, o);
        if (o.hold) o.hold(a);
        if (card) await $(C.drop(a, legs[0], s.x, s.d));
        else { C.place(a, s.x, y, s.d); C.pose(a, F.STAND, s.d); await $(C.move(a.el, [{ ...C.at(a, s.x, y), opacity: 0 }, { ...C.at(a, s.x, y), opacity: 1 }], 600)); }
        return a;
      },
      // every figure hops out where it stands: nobody walks past anyone; then the thing itself, without cards
      leave: async () => {
        await Promise.all(C.actors.filter((a) => a !== K.prop && a.el.isConnected).map((a) => fadeUp(C, a)));
        if (K.prop) await fadeThing(C, K.prop.el, 1, 0);
      },
    };
    await script(G);
  });
}
const toss = (G, sp, from, to, o = {}) => $(G.C.toss(sp, o.f || 0, from, to, o.lift != null ? o.lift : 18, o.ms || 800));
const handOf = (a, name) => ({ x: a.x + a.d * 12, y: a.y - a.h + KINDS[name].hand + 6 });
const poseAll = (G, list, f) => list.forEach((a) => a && G.C.pose(a, f));
// Steam from the pot's rim, rising inside the decoration's own box (kept
// under the keep-clear line there) or on its picture without cards.
function steamUp(run, G, K, which, n) {
  const S = sprites(), parent = G.box ? G.box.el : K.prop && K.prop.el.fl;
  if (!parent) return;
  const y0 = which === "table" ? (G.box ? G.box.h - S.table.h : 0) + 2 - S.pot.h : 18, x = which === "table" ? 44 : 66;
  for (let i = 0; i < n; i++) rise(run, parent, S.steam, x + (i - (n - 1) / 2) * 5, y0 + 5, { delay: i * 350, up: 16, ms: 1600, dx: (i - (n - 1) / 2) * 2 });
}
// A thing in a hand that comes or goes where its holder stands: it fades.
const FADE = 400;
const fadeThing = (C, el, from, to) => C.move(el, [{ opacity: from }, { opacity: to }], FADE);
const fadeUp = (C, a) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y - 14), opacity: 0 }], 600);
// Notes from a singer: each starts above the figure's head and its parasol
// or umbrella, where it stands at that moment, and rises from there; under
// the keep-clear line the rise is shortened, and where less than 8 px is
// left no note is drawn: a note is never moved down onto the card. Placed
// by its transform from the stage's origin (not by left/top, as rise does),
// so the safety net reads where it really is and does not push it down.
function notes(run, a, n) {
  const sp = sprites().note;
  for (let i = 0; i < n; i++) run.later(i * 600, () => {
    const at = actorAt(a.el), fr = a.el.querySelector(".fr");
    if (!at || !fr) return;
    const t0 = fr.getBoundingClientRect().top, tops = [...a.el.querySelectorAll('[data-look="parasol"], [data-look="umbrella"]')].map((e) => e.getBoundingClientRect()).filter((r) => r.height).map((r) => r.top - t0);
    const y = Math.floor(at.top + Math.min(0, ...tops)) - 2, up = Math.min(30, Math.floor(y - sp.h - KEEP.y - 4));
    if (up < 8) return;
    const x = Math.round(at.x + (i % 2 ? 6 : -6) - sp.w / 2), y0 = y - sp.h, dx = Math.round((Math.random() - 0.5) * 10);
    const el = frameEl(sp, 0, 0, 0, { cls: "kk-note" });
    run.stage.appendChild(el);
    run.fx(el, [{ transform: `translate(${x}px,${y0}px)`, opacity: 0 }, { transform: `translate(${x}px,${y0 - Math.min(8, up)}px)`, opacity: 1, offset: 0.25 }, { transform: `translate(${x + dx}px,${y0 - up}px)`, opacity: 0 }],
      { duration: 1800, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  });
}
const potAt = (G) => ({ x: G.box ? G.B.x + 66 : G.B.x + G.B.w / 2, y: G.y - (G.box ? 36 : 20) });

// The walk's route: each leg runs on to its card's far end (26 px in), or
// up to the next card's start when the next leg goes the same way, so the
// hops between cards are short and the walk on the cards is long.
const walked = (legs) => legs.reduce((s, L) => s + Math.abs(L.x1 - L.x0), 0);
function lengthen(legs) {
  (legs || []).forEach((L, g) => {
    const d = legDir(L), N = legs[g + 1], far = d > 0 ? L.c.r - 26 : L.c.l + 26;
    const want = !N ? far : legDir(N) === d ? N.x0 - d * 24 : L.x1, x = d > 0 ? Math.min(want, far) : Math.max(want, far);
    if ((x - L.x1) * d > 0) L.x1 = x;
  });
  return legs;
}

const SCENES = {
  paper: (run, S, K) => stage(run, S, K, "home", async (G) => {
    let strip;
    const C = G.C, a = await G.join("auntie", { indoor: true, hold: (w) => { strip = wearFrame(w.el, S.paper, 20, 24, "paper"); } });
    if (!a) return;
    for (let i = 0; i < 4; i++) { setFrame(strip, S.paper, i); C.pose(a, i % 2 ? F.BOW : F.REACH); await $(C.wait(1400)); }
    if (cell(K.ctx) === 1) {
      let basket;
      const m = await G.join("man", { indoor: true, hold: (w) => { basket = wearFrame(w.el, S.basket, 14, 20, "basket"); } });
      if (m) { await $(C.wait(1500)); C.pose(m, F.BOW); await $(fadeThing(C, basket, 1, 0)); unpin(m, "basket"); await $(C.wait(500)); C.pose(m, F.STAND); }
    }
    C.pose(a, F.STAND);
    await $(C.wait(2500));
    await G.leave();
  }),
  garlands: (run, S, K) => stage(run, S, K, "home", async (G) => {
    const C = G.C, a = await G.join("auntie", { indoor: true }), m = await G.join("man", { indoor: true }), c = await G.join("child", { indoor: true });
    if (!K.D.st.hung) {
      poseAll(G, [m, c], F.REACH);
      await $(C.wait(2600));
      diaryMark(K.D, "hung");
      redraw(K.home);
      if (K.prop) setFrame(K.prop.el.querySelector('[data-look="garland"]'), S.garland, 2);
    }
    poseAll(G, [m, c], F.STAND);
    if (a) { C.pose(a, F.BOW); await $(C.wait(1800)); C.pose(a, F.STAND); }
    await $(C.wait(3000));
    await G.leave();
  }),
  pot: (run, S, K) => stage(run, S, K, "home", async (G) => {
    const C = G.C, a = await G.join("auntie", { indoor: true }), c = await G.join("child", { indoor: true, hold: (k) => holdBowl(S, k, "child") });
    const m = cell(K.ctx) === 4 ? await G.join("man", { indoor: true }) : null;
    const p = potAt(G), V = stateOf(K.ctx, K.D.st);
    for (let i = 0; i < 3 && a; i++) {
      C.pose(a, F.REACH);
      await toss(G, S.piece, handOf(a, "auntie"), p);
      steamUp(run, G, K, "home", V.steam);
      C.pose(a, F.STAND);
      await $(C.wait(700));
    }
    if (c) {
      C.pose(c, F.REACH);
      unpin(c, "bowl");
      await toss(G, S.bowl, handOf(c, "child"), a ? handOf(a, "auntie") : p);
      if (a) holdBowl(S, a, "auntie");
      C.pose(c, F.STAND);
    }
    if (m) { C.pose(m, F.REACH); await $(C.wait(1200)); C.pose(m, F.STAND); }
    await $(C.wait(2000));
    await G.leave();
  }),
  resting: (run, S, K) => stage(run, S, K, "home", async (G) => {
    const C = G.C, a = await G.join("auntie", { indoor: true }), m = await G.join("man", { indoor: true }), c = await G.join("child", { indoor: true });
    poseAll(G, [a, m], F.SIT);
    if (c) {
      for (let i = 0; i < 3; i++) { C.pose(c, i % 2 ? F.STAND : F.REACH); await $(C.wait(700)); }
      await $(fadeUp(C, c));
      c.el.remove();
    }
    await $(C.wait(6000));
    await G.leave();
  }),
  ready: (run, S, K) => stage(run, S, K, "home", async (G) => {
    const C = G.C, a = await G.join("auntie", { indoor: true });
    if (!a) return;
    for (let i = 0; i < 4; i++) { C.pose(a, i % 2 ? F.BOW : F.REACH); await $(C.wait(1300)); }
    C.pose(a, F.STAND);
    // she takes it up to try it, and leans it back: one fades as the other comes
    const leaning = G.box && G.box.el.querySelector('[data-k="leaning"]');
    const swap = async (out, into) => {
      C.pose(a, F.REACH);
      await $(Promise.all([out && fadeThing(C, out, 1, 0), into && fadeThing(C, into, 0, 1)]));
    };
    const open = holdParasol(run, S, a, stateOf(K.ctx), K.ctx);
    await swap(leaning, open);
    C.pose(a, F.STAND);
    await $(C.wait(4000));
    await swap(open, leaning);
    unpin(a, "parasol");
    C.pose(a, F.STAND);
    await $(C.wait(1500));
    await G.leave();
  }),
  gather: (run, S, K) => stage(run, S, K, "plinth", async (G) => {
    const C = G.C;
    await G.join("man", { hold: (m) => holdWreath(S, m) });
    await $(C.wait(500));
    await G.join("auntie");
    await $(C.wait(500));
    await G.join("neighbour");
    await $(C.wait(9000));
    await G.leave();
  }),
  wreath: (run, S, K) => stage(run, S, K, "plinth", async (G) => {
    const C = G.C, laid = !!K.D.st.laid, m = await G.join("man", laid ? {} : { hold: (w) => holdWreath(S, w) });
    const a = await G.join("auntie"), n = await G.join("neighbour"), c = await G.join("child");
    if (m && !laid) {
      await $(C.wait(600));
      // he carries it up to the plinth and sets it down: it never leaves him
      // before it is over the stone
      await $(C.walk(m, G.leg, m.d > 0 ? G.B.x - NEAR : G.B.x + G.B.w + NEAR, 16));
      poseAll(G, [m, a], F.REACH);
      await $(C.wait(900));
      unpin(m, "wreath");
      const from = { x: m.x + m.d * (HOLD.wreath.man[0] + S.wreath.w / 2 - m.w / 2), y: m.y + 2 - m.h + HOLD.wreath.man[1] + S.wreath.h };
      await $(C.toss(S.wreath, 0, from, { x: G.B.x + G.B.w / 2, y: G.y - 4 }, 4, 900, { attrs: 'data-look="wreath-set"' }));
      diaryMark(K.D, "laid");
      if (G.box) redraw(K.plinth);
      else C.pose(K.prop, 1 + (K.ctx.family === "snow" ? 2 : 0));
      await $(C.wait(700));
    }
    poseAll(G, [m, a, n, c], F.BOW);
    await $(C.wait(laid ? 6000 : 4500));
    poseAll(G, [m, a, n, c], F.STAND);
    await $(C.wait(1500));
    await G.leave();
  }),
  share: (run, S, K) => stage(run, S, K, "table", async (G) => {
    const C = G.C, p = potAt(G), V = stateOf(K.ctx, K.D.st);
    const a = await G.join("auntie"), c = await G.join("child"), n = await G.join("neighbour");
    // the next card, without a decoration, for the neighbour's bowl
    const busy = [K.plinth, K.table].flatMap(boxesOf).map((b) => b.card.el);
    const far = (v) => Math.hypot(v.guest - n.x, v.card.top - G.card.top);
    const to = (G.card && n ? DECOR.forPass(run.owner) : []).filter((k) => !busy.includes(k.el) && k.room >= ROOM)
      .map((k) => visitSpots(n, G.B, G.card, k)).filter(Boolean).sort((u, v) => far(u) - far(v))[0] || null;
    let m = null;
    const g = to && { c: to.card, y: to.card.top - (to.card.cap ? 2 : 0) };
    if (to) { m = member(run, S, C, K.ctx, "man"); await $(C.drop(m, g, to.host, Math.sign(to.guest - to.host))); }
    const pot = G.box ? G.box.el.querySelector('[data-k="pot"]') : K.prop && K.prop.el.querySelector('[data-look="pot"]');
    if (a) {
      if (V.lid) setFrame(pot, S.pot, 0);
      C.pose(a, F.REACH); steamUp(run, G, K, "table", V.steam); await toss(G, S.piece, p, handOf(a, "auntie"));
      if (V.lid) setFrame(pot, S.pot, V.snow ? 2 : 1);
    }
    if (n) {
      await toss(G, S.bowl, a ? handOf(a, "auntie") : p, handOf(n, "neighbour"));
      holdBowl(S, n, "neighbour");
    }
    if (a) C.pose(a, F.STAND);
    if (n && m) {
      await $(C.jump(n, to.guest, g.y, 40));
      C.pose(n, F.REACH, Math.sign(to.host - to.guest));
      await $(C.wait(1000));
      unpin(n, "bowl");
      await toss(G, S.bowl, handOf(n, "neighbour"), handOf(m, "man"));
      holdBowl(S, m, "man");
      C.pose(n, F.STAND);
    }
    if (c) {
      if (!K.D.st.strung) {
        unpin(c, "necklace");
        const string = wearFrame(c.el, S.beads, 8, 18, "beads");
        await $(fadeThing(C, string, 0, 1));
        for (let i = 0; i < 5; i++) { setFrame(string, S.beads, i); C.pose(c, F.REACH); await $(C.wait(800)); }
        const worn = wearFrame(c.el, S.necklace, 6, 16, "necklace");
        await $(Promise.all([fadeThing(C, string, 1, 0), fadeThing(C, worn, 0, 1)]));
        unpin(c, "beads");
        diaryMark(K.D, "strung");
        C.pose(c, F.STAND);
      }
    }
    await $(C.wait(2500));
    await G.leave();
  }),
  table: (run, S, K) => supper(run, S, K, false),
  supper: (run, S, K) => supper(run, S, K, true),
  walk: async (run, S, K) => {
    const ctx = K.ctx, side = (K.walks = (K.walks || 0) + 1) % 2 ? 1 : -1, busy = [K.plinth, K.table].flatMap(boxesOf).map((b) => b.card.el);
    const free = DECOR.forPass(run.owner).filter((c) => !busy.includes(c.el) && c.room >= ROOM);
    const legs = lengthen(routeVia(run, { cards: free, side, max: 4, tries: 8, score: walked, enough: Infinity }));
    // a slow, even walk of 15 s or more on the cards, never much past 20 s
    const speed = Math.min(70, Math.max(legs ? 32 : 28, (legs ? walked(legs) : innerWidth + 48) / (legs ? 20 : 16))), k = lookOf(ctx).hurry ? LOOKS.HURRY : 1;
    return castPass(run, { legs, side, speed, cycle: 560, stand: F.STAND, jump: F.JUMP }, async (C) => {
      const M = ["auntie", "neighbour", "man", "child"].map((name) => {
        const a = member(run, S, C, ctx, name, { hurry: true });
        a.speed = speed * k;
        a.cycle = Math.round((560 * 65) / speed / k);
        return { a, name };
      });
      const sway2 = async () => {
        M.forEach((m, i) => notes(run, m.a, m.name === "auntie" ? 3 : i < 2 ? 2 : 0));
        M.forEach((m) => bob(run, m.a, [0, -3, 0, -3, 0], 1800));
        return C.wait(2200);
      };
      // the sway at the end of the last leg, where everyone hops out in
      // place: nobody leaves in a leap over the other cards
      const stops = legs ? [{ leg: legs.length - 1, x: legs[legs.length - 1].x1, action: sway2, end: (m) => fadeUp(C, m.a) }] : [{ leg: 0, x: innerWidth * 0.6, action: sway2 }];
      await groupPass(C, legs, M, { side, gap: legs ? 46 : 52, stops, stand: F.STAND });
    });
  },
};
// The meal outdoors: everyone with a bowl; at dusk notes and the women
// swaying, in the evening the neighbour comes later with her own bowl.
function supper(run, S, K, late) {
  return stage(run, S, K, "table", async (G) => {
    const C = G.C, names = late ? ["auntie", "man", "child"] : ["auntie", "man", "child", "neighbour"], list = [];
    for (const name of names) {
      const a = await G.join(name, { hold: (f) => holdBowl(S, f, name) });
      if (a) list.push(a);
      await $(C.wait(300));
    }
    if (late) {
      await $(C.wait(1500));
      const n = await G.join("neighbour", { hold: (f) => holdBowl(S, f, "neighbour") });
      if (n) list.push(n);
    }
    for (let i = 0; i < 3; i++) {
      list.forEach((a, j) => { C.pose(a, (i + j) % 2 ? F.REACH : F.STAND); if (a.sp === S.auntie || a.sp === S.neighbour) bob(run, a, [0, -2, 0], 900); });
      if (!late && list.length) notes(run, list[i % list.length], 2);
      await $(C.wait(2200));
    }
    poseAll(G, list, F.STAND);
    await $(C.wait(1500));
    await G.leave();
  });
}

async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "ketiKotiDate", {});
  const K = run.kk || (run.kk = { n: 0, turn: 0, homeSet: new Set(), plinthSet: new Set(), tableSet: new Set(), none: new Set() });
  K.n++;
  K.ctx = ctx;
  K.D = D;
  decorate(run, S, K);
  if (!(await run.settle(1500))) return;
  const list = scenesOf(ctx), scene = list[list.length > 1 ? K.turn++ % list.length : 0];
  await SCENES[scene](run, S, K);
}

defineSeason({
  id: "keti-koti-nl",
  name: "Keti Koti",
  since: "0.3.4",
  version: 2,
  aka: ["Ketikoti", "Dag der Vrijheden"],
  cultures: ["netherlands"],
  date: DATE.fixed(7, 1),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a woman in the walk", select: '[data-sf-actor="auntie"]' },
    decor: { name: "the table with the pot", id: "table", min: 1 },
  },
  internals: { ART, KK_PAL, F, KINDS, HOLD, STRIPS, BEAD_C, sceneOf, stateOf, slotsFor, visitSpots, hasPlinth, hasTable, isHome },
});
} // end of the show's own code
}
