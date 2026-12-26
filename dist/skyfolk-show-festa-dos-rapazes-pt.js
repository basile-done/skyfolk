// Skyfolk 0.3.4, show file "festa-dos-rapazes-pt": built from src/seasons/festa-dos-rapazes-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "festa-dos-rapazes-pt";
export const helpers = ["diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankCost, blankFirst, boxesOf, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, frameEl, frameHtml, glowOver, grid, keepChoice, lampsLit, lazyArt, line, out, pen, platforms, propLive, puff, px, rise, setDecor, setFrame, snowTop, spotNeed, stamp, steadyGlowHtml, windOf } = K;
{ // the show's own code
// festa-dos-rapazes-pt: Festa dos Rapazes (25 December, Bragança district): masked lads in shaggy rag suits with cowbells leap along the cards, go from door to door behind a piper with a branched pole for the gifts, act for the neighbours in the square and stand with them by the embers in the evening; no lead-up, no afterglow
//
// The careto here is a plain mask with a long nose over a bushy suit of rags.
// One play() is one scene of the day, picked from the sun's phase; the date
// remembers how many masks are on and how many gifts hang on the pole.

// ---- art
const FR_PAL = {
  ...PAL, A: "#2f62b5", B: "#d9a521", C: "#4f8a48", D: "#c0562c", E: "#7d4f9e", F: "#e8dcb6", G: "#a98a5c",
  m: "#d8a13a", M: "#a87522", t: "#b9bec4", z: "#f4f6f8", h: "#3b2a22", j: "#6b4632", J: "#4e3222", x: "#8c8f96", X: "#64676d",
  V: "#2f6a45", v: "#22503a", y: "#ffd46a", Q: "#8a8f9a", q: "#5f6470", O: "#ff8a2a", R: "#d64420", p: "#c99a62", P: "#8c6438", S: "#a8432c", U: "#d9a04c",
};
const WET_PAL = { ...FR_PAL, A: "#254d8c", B: "#a98220", C: "#3c6837", D: "#94431f", E: "#5f3c78", F: "#bdb393", G: "#836b47" };
const RAGS = ["A", "B", "F", "C", "D", "E", "G", "F", "B", "A"];
// Which rag a cell belongs to: uneven patches, never rows.
const patch = (x, y, v) => RAGS[(((x + ((y * 3) >> 2)) >> 1) * 7 + ((y + (x >> 2)) >> 1) * 3 + v * 4 + ((x * y) >> 4)) % RAGS.length];
// The suit's outline, row by row: [from, to] with ragged edges.
const SHAG = [[5, 10], [4, 11], [3, 12], [3, 11], [2, 11], [3, 11], [2, 11], [3, 11], [4, 11], [3, 12], [2, 13], [3, 12], [2, 12], [1, 13], [3, 12], [2, 13], [3, 12], [2, 13], [3, 12]];
const LEGS = {
  r0: [[5, 4], [10, 11]], r1: [[6, 6], [9, 9]], r2: [[5, 5], [10, 10]], r3: [[7, 7], [8, 9]],
  leap: [[3, 1], [12, 13]], land: [[4, 3], [11, 12]], stand: [[5, 5], [10, 10]],
};
// Cowbells at the waist: a ring, a body with a glint, a dark mouth.
const BELL = [".kk.", "kzmk", "kmmk", "kMMk", "kkkk"];
// Rows drawn onto a grid in place ("." clear).
const put = (g, rows, dx, dy) => rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + dy, ch); }));
// The mask, the face of it from (9, 1) and the long nose pointing down; a
// dark edge sets it off from the hood.
function maskOn(g, dx = 0, dy = 0) {
  const [P, H] = pen(g);
  H(9 + dx, 13 + dx, 1 + dy, "h"); column(g, 8 + dx, 2 + dy, 8 + dy, "h"); H(9 + dx, 12 + dx, 9 + dy, "h");
  for (let y = 2; y <= 8; y++) H(9 + dx, 13 + dx, y + dy, "m");
  H(9 + dx, 13 + dx, 2 + dy, "M"); column(g, 10 + dx, 3 + dy, 4 + dy, "k"); column(g, 12 + dx, 3 + dy, 4 + dy, "k");
  H(13 + dx, 14 + dx, 5 + dy, "m"); H(13 + dx, 15 + dx, 6 + dy, "m"); H(14 + dx, 16 + dx, 7 + dy, "m"); H(15 + dx, 16 + dx, 8 + dy, "M");
}
// o: bare (a plain face, the mask in the hand), lift (with bare: the arm bent
// and the mask held before the chin, on its way to the face), up (the near arm swung up
// and forward, for a bound), high (the far arm straight up over the head),
// v (rag variant), blow (strips stream back), limp (wet rags hang close).
function caretoFrame(legs, o = {}) {
  const g = grid(18, 24), [P, H] = pen(g), v = o.v || 0;
  SHAG.forEach(([a, b], y) => {
    const l = o.limp ? Math.max(a, 3) : a, r = o.limp ? Math.min(b, 12) : b;
    for (let x = l; x <= r; x++) P(x, y, patch(x, y, v));
    if (o.blow && y % 3 === 1 && y > 2) H(Math.max(0, l - 2), l - 1, y, patch(l, y + 1, v));
  });
  const [back, front] = LEGS[legs];
  [back, front].forEach((xs) => {
    H(xs[0], xs[0] + 2, 19, patch(xs[0], 19, v)); H(xs[0], xs[0] + 2, 20, patch(xs[0], 20, v));
    H(xs[1], xs[1] + 2, 21, patch(xs[1], 21, v)); H(xs[1], xs[1] + 1, 22, "G"); H(xs[1], xs[1] + 3, 23, "h");
  });
  // the face
  if (o.bare) {
    H(9, 11, 2, "h"); for (let y = 3; y <= 7; y++) H(9, 12, y, "s");
    P(11, 4, "k"); P(13, 5, "s"); H(10, 11, 7, "d");
  } else maskOn(g);
  // the near arm and its glove
  if (o.lift) { for (let y = 10; y <= 13; y++) H(12, 13, y, patch(12, y, v + 2)); H(14, 15, 13, patch(14, 13, v + 2)); H(14, 15, 12, patch(14, 12, v + 2)); maskOn(g, 1, 4); H(14, 15, 11, "h"); }
  else if (o.up) { for (const [x, y] of [[12, 10], [13, 9], [14, 8], [15, 7], [15, 6]]) { P(x, y, patch(x, y, v + 1)); P(x - 1, y, patch(x, y + 2, v + 1)); } P(15, 5, "h"); P(14, 5, "h"); }
  else { for (let y = 10; y <= 13; y++) H(12, 13, y, patch(12, y, v + 2)); H(12, 13, 14, "h"); }
  if (o.high) { column(g, 0, 1, 9, "h"); column(g, 3, 1, 2, "h"); for (let y = 2; y <= 10; y++) H(1, 2, y, "G"); H(1, 2, 0, "h"); H(1, 2, 1, "h"); }
  if (o.bare && !o.lift) put(g, ["mm.", "kmm", "mmmm", ".M.."], 12, 13);
  H(3, 12, 14, "h");
  put(g, BELL, 1, 15); put(g, BELL, 6, 16); put(g, BELL, 11, 15);
  return out(g);
}
const WALKS = ["r0", "r1", "r2", "r3"];
// frames: 0–3 walk, 4 leap, 5 land, 6 stand, 7 an arm straight up (FR_F)
const FR_F = { leap: 4, stand: 6, up: 7, play: 8 };
const careto = (o = {}) => [...WALKS.map((l) => caretoFrame(l, o)), caretoFrame("leap", { ...o, up: !o.bare }), caretoFrame("land", o), caretoFrame("stand", o), caretoFrame("stand", { ...o, high: true })];
// The piper: a smooth dark coat and brimmed hat, a cream bag under the arm,
// the long drone over the shoulder, the chanter down.
function piperFrame(legs, finger = 0) {
  const g = grid(20, 24), [P, H] = pen(g);
  line(g, 9, 11, 2, 0, "P"); line(g, 10, 11, 3, 0, "p"); H(1, 3, 0, "F"); H(3, 4, 3, "F"); H(5, 6, 6, "F");
  const [back, front] = LEGS[legs];
  [back, front].forEach((xs) => { for (let y = 17; y <= 21; y++) H(xs[0] + 1, xs[0] + 2, y, "J"); H(xs[1] + 1, xs[1] + 2, 22, "J"); H(xs[1] + 1, xs[1] + 3, 23, "k"); });
  for (let y = 9; y <= 17; y++) H(6, 12, y, "j");
  H(8, 10, 9, "n");
  for (let y = 3; y <= 8; y++) H(8, 11, y, "s");
  P(10, 5, "k"); H(7, 12, 2, "h"); H(5, 14, 3, "h"); H(8, 11, 1, "h");
  for (let y = 11; y <= 15; y++) H(y === 11 || y === 15 ? 10 : 9, y === 11 || y === 15 ? 14 : 15, y, "F");
  line(g, 12, 11, 12, 7, "P");
  line(g, 14, 15, 16, 21, "P"); H(15, 17, 21, "F");
  for (let y = 11; y <= 16; y++) P(y < 14 ? 7 : y - 6, y, "J");
  P(14, 17 + finger, "s"); P(15, 19 - finger, "s");
  return out(g);
}
const PIPER = [...WALKS.map((l) => piperFrame(l)), piperFrame("leap"), piperFrame("stand"), piperFrame("stand"), piperFrame("stand"), piperFrame("stand", 1)];
// The lad with the pole: a careto and a pale wooden stick with three branches.
const SAUSAGE = [".SSS.", "S...S", "S...S", "SS.SS"], LOAF = [".UUU.", "UUFUU", "UUUUU", ".PPP."], NUTS = [".p.", "bPb", ".p.", "PbP", ".b."];
const hold = (f) => stamp(blank(26, 32), f, 0, 8);
function withPole(f, n) {
  const g = grid(26, 32), [P, H] = pen(g);
  put(g, f, 0, 8);
  for (let y = 0; y <= 31; y++) H(17, 18, y, "p");
  line(g, 17, 7, 13, 2, "p"); line(g, 18, 11, 22, 6, "p"); line(g, 18, 19, 22, 15, "p");
  // the arm out to the stick, the hand round it
  H(13, 16, 20, "B"); H(13, 16, 21, "A"); H(16, 19, 20, "h"); H(16, 19, 21, "h");
  if (n >= 1) put(g, SAUSAGE, 10, 3);
  if (n >= 2) put(g, LOAF, 19, 7);
  if (n >= 3) put(g, NUTS, 20, 16);
  return out(g);
}
// Neighbours: 0 standing, 1 laughing (head back, shoulders up).
function nbFrame(who, laugh) {
  const g = grid(12, 20), [P, H] = pen(g), up = laugh ? 1 : 0, top = who === "w";
  for (let y = 2 - up; y <= 7 - up; y++) H(4, 8, y, "s");
  if (top) { H(3, 8, 1 - up, "a"); H(3, 5, 2 - up, "a"); column(g, 3, 3 - up, 6 - up, "a"); } else { H(3, 8, 1 - up, "X"); H(3, 9, 2 - up, "X"); }
  P(7, 4 - up, "k"); if (laugh) H(6, 8, 6 - up, "d");
  for (let y = 8 - up; y <= 13; y++) H(top ? 2 : 3, 9, y, top ? (y < 11 ? "D" : "J") : (y < 14 ? "q" : "J"));
  if (top) { for (let y = 14; y <= 17; y++) H(2, 9, y, "J"); H(5, 7, 9 - up, "F"); }
  else for (let y = 14; y <= 17; y++) { H(3, 5, y, "J"); H(7, 9, y, "J"); }
  H(9, 10, 10 - up, "s");
  H(3, 5, 18, "k"); H(7, 10, 18, "k"); H(3, 5, 19, "k"); H(7, 10, 19, "k");
  return out(g);
}
function column(g, x, y0, y1, ch) { for (let y = y0; y <= y1; y++) px(g, x, y, ch); }
const NB_W = [nbFrame("w"), nbFrame("w", true)], NB_M = [nbFrame("m"), nbFrame("m", true)];
// The house front: 0 shut and dark, 1 shut and lit, 2 open (a woman), 3 open
// (a man), 4 shut, a neighbour at the lit window; 5 and 6 are 2 and 3 with
// the window and lamp dark (opening the door changes the door only).
function houseFrame(f) {
  const g = grid(26, 30), [P, H] = pen(g), lit = f >= 1 && f <= 4, open = f === 2 || f === 3 || f === 5 || f === 6;
  for (let y = 0; y <= 7; y++) H(Math.max(0, 9 - y - (y >> 1)), Math.min(25, 16 + y + (y >> 1)), y, y % 2 ? "q" : "Q");
  for (let y = 8; y <= 29; y++) for (let x = 1; x <= 24; x++) P(x, y, y % 4 === 3 || (x + ((y >> 2) % 2) * 3) % 6 === 0 ? "X" : "x");
  for (let y = 12; y <= 29; y++) H(9, 16, y, "X");
  for (let y = 13; y <= 29; y++) H(10, 15, y, open ? "k" : "V");
  if (open) put(g, (f === 2 || f === 5 ? NB_W : NB_M)[0].slice(0, 16), 7, 14);
  else { column(g, 12, 14, 28, "v"); P(14, 21, "y"); }
  for (let y = 14; y <= 19; y++) H(2, 7, y, lit ? "y" : "q");
  H(2, 7, 16, "X"); column(g, 5, 14, 19, "X");
  if (f === 4) put(g, [".aa.", "asss", "asks", ".DD."], 4, 16);
  H(20, 22, 13, "k"); P(21, 12, "k"); for (let y = 14; y <= 16; y++) H(20, 22, y, lit ? "y" : "Q"); H(20, 22, 17, "k");
  return out(g);
}
const HOUSE = [0, 1, 2, 3, 4, 5, 6].map(houseFrame);
// The open door for the house's frame f now: the window and lamp keep their light.
const openF = (f, i = 0) => (f > 0 ? 2 : 5) + (i % 2);
// The embers: a low bed, no flame; 1: behind a low stone wall (a storm).
function emberBed(wall) {
  const g = grid(24, 11), [P, H] = pen(g);
  H(8, 15, 4, "R"); H(6, 17, 5, "O"); H(5, 18, 6, "R"); H(4, 19, 7, "O");
  for (const [x, y] of [[9, 5], [13, 4], [11, 6], [15, 6], [7, 7], [17, 7], [12, 7]]) P(x, y, "y");
  line(g, 1, 9, 13, 7, "J"); line(g, 1, 10, 13, 8, "j"); line(g, 10, 7, 22, 9, "J"); line(g, 10, 8, 22, 10, "j"); H(8, 15, 9, "R");
  if (wall) { for (let y = 3; y <= 10; y++) { H(0, 3, y, y % 3 ? "x" : "X"); H(20, 23, y, y % 3 ? "x" : "X"); } }
  return out(g);
}
const BED = [emberBed(false), emberBed(true)];
const CLANG = [["y...y", ".y.y.", ".....", "y...y"]];
const FROST = [["..z..", ".zzz.", "zzzzz"]];
const GIFTS = [SAUSAGE.map((r) => r.padEnd(5, ".")), LOAF, [".p.b.", "bPbPb", ".b.p.", "....."]].map((r) => r.slice(0, 4));
// every sheet, dry and wet, streaming in wind
const SHEETS = {};
for (const [k, o, pal] of [["", {}, FR_PAL], ["Wet", { limp: true }, WET_PAL], ["Blow", { blow: true }, FR_PAL]]) {
  for (const v of [0, 1]) {
    SHEETS[`careto${v}${k}`] = { frames: careto({ ...o, v }), pal };
    SHEETS[`bare${v}${k}`] = { frames: careto({ ...o, v, bare: true }), pal };
    SHEETS[`lift${v}${k}`] = { frames: careto({ ...o, v, bare: true, lift: true }), pal };
  }
  const base = careto({ ...o, v: 1 });
  for (let n = 0; n < 4; n++) SHEETS[`vara${n}${k}`] = { frames: base.map((f) => withPole(f, n)), pal };
}
const over = (frames) => ({ frames, pal: FR_PAL, ring: false });
const snowy = (frames) => over(snowTop(frames, { rel: true, thick: 2 }));
const ART = {
  ...SHEETS,
  piper: { frames: PIPER, pal: FR_PAL }, nbW: { frames: NB_W, pal: FR_PAL }, nbM: { frames: NB_M, pal: FR_PAL },
  house: { frames: HOUSE, pal: FR_PAL }, bed: { frames: BED, pal: FR_PAL }, gift: { frames: GIFTS, pal: FR_PAL },
  clang: over(CLANG), frost: over(FROST),
  caretoSnow: snowy(careto()), varaSnow: snowy(careto().map(hold)), piperSnow: snowy(PIPER), nbWSnow: snowy(NB_W), nbMSnow: snowy(NB_M),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["dress", "setOut", "round", "leap", "gather", "fire"]; // by the cell of the day
const sceneOf = (ctx) => SCENES[cell(ctx)];
const GIFTS_FULL = 3;
const giftsFor = (scene, st) => (scene === "dress" || scene === "setOut" ? 0 : scene === "round" ? Math.min(GIFTS_FULL, (st && st.gifts) || 0) : GIFTS_FULL);
function plan(ctx, st) {
  const scene = sceneOf(ctx), f = ctx.family, storm = f === "storm", exc = f === "exceptional", wet = f === "rain" || storm;
  const cold = ctx.band === "cold" || ctx.band === "freezing";
  return {
    scene,
    stage: scene === "gather" || scene === "fire" ? "fire" : "house",
    houses: scene === "round" ? 2 : 1,
    neighbours: scene === "leap" || scene === "fire" ? 2 : scene === "gather" ? 1 : 0,
    indoors: storm, // neighbours keep to the doorway
    leap: scene === "dress" ? null : exc ? { n: 3, len: 30, lift: 10 } : storm ? { n: 3, len: 44, lift: 14 } : wet ? { n: 3, len: 48, lift: 20 } : { n: 3, len: 58, lift: 28 },
    speed: (storm || exc ? 140 : ctx.band === "hot" ? 80 : 105) * (scene === "dress" ? 0.6 : 1),
    gifts: giftsFor(scene, st),
    masks: scene === "dress" ? Math.min(2, (st && st.masks) || 0) : 2, // once on, the masks stay on
    sheet: wet ? "Wet" : windOf(ctx) === 2 ? "Blow" : "",
    frost: cold && !wet,
    lit: scene === "dress" || scene === "setOut" || lampsLit(ctx),
    glow: wet ? 0.45 : scene === "gather" ? 0.65 : 0.95,
    wall: storm, steam: wet,
  };
}

// ---- where the figures stand (pure)
const GAP = 48, HALF = 24; // px between two standing figures' centres; half the widest figure
const CLEAR = { house: 8, fire: 32 }; // px of bare card between a figure and the thing
// The standing places beside a thing at [x, x + w] on a card from l to r,
// nearest first, the roomier side first (pref breaks a tie) → [{ x, s, k }]
// (s: the side, 1 right of it; k: how far out on that side).
function places(x, w, l, r, clear, pref = 1) {
  const room = (s) => (s > 0 ? r - (x + w) : x - l);
  const first = pref, second = -pref;
  const sides = room(second) > room(first) + 1 ? [second, first] : [first, second];
  const list = [];
  for (const s of sides) {
    const n = Math.floor((room(s) - clear - 2 * HALF) / GAP) + 1;
    for (let k = 0; k < n; k++) list.push({ x: Math.round((s > 0 ? x + w : x) + s * (clear + HALF + k * GAP)), s, k });
  }
  return list;
}
// The leap's way on the stage card: away from the thing, starting beyond
// everyone standing on that side → { x0, dir, n, len, lift, room } (room:
// px from x0 to that end of the card, less HALF).
function leapWay(x, w, l, r, clear, used, want, pref = 1) {
  const way = (s) => {
    const out = used.filter((u) => u.s === s).reduce((m, u) => Math.max(m, u.k + 1), 0);
    const x0 = (s > 0 ? x + w : x) + s * (clear + HALF + out * GAP);
    return { x0: Math.round(x0), dir: s, room: (s > 0 ? r - HALF - x0 : x0 - l - HALF) };
  };
  const a = way(pref), b = way(-pref), best = b.room > a.room ? b : a;
  if (best.room < 20) return null;
  const n = Math.max(1, Math.min(want.n, Math.floor(best.room / want.len)));
  return { x0: best.x0, dir: best.dir, n, len: Math.min(want.len, best.room), lift: want.lift, room: best.room };
}

// ---- the decorations
const roomy = (c) => c.width >= 240 && c.top < innerHeight * 0.92;
// The house and the embers go on a card only where the figures can stand
// with them: with one row of cards right under the strip (stand-ins, no
// platforms for characters) they stand along the bottom of the screen
// instead, once, beside the figures (stageOf).
const onPlatforms = () => DECOR.cards.length > 0 && !DECOR.cards.standIn;
const none = (st) => { st.cards.clear(); return []; };
// The card for the embers: the one whose band above hides least under the
// whole group (the bed, 32 px clear and two places on each side, figures
// 48 px high; none of it where the band is blank); among equals, one blank for
// the embers alone first, a wide one first; the card chosen is kept.
const GROUP = { w: 280, up: 48 };
function fireCard(cards, chosen) {
  const ok = cards.filter(roomy), wide = [...ok.filter((c) => c.width >= 360), ...ok.filter((c) => c.width < 360)];
  const need = spotNeed(GROUP), best = blankFirst(wide, DECOR.picking).sort((a, b) => blankCost(a, need) - blankCost(b, need))[0];
  return onPlatforms() ? keepChoice(ok.filter((c) => chosen.has(c.el) || c === best), chosen, 1) : none({ cards: chosen });
}
// The house's frame: the face at the window in the small hours, else lit or dark.
const houseF = (P) => (P.scene === "dress" ? 4 : P.lit ? 1 : 0);
// The embers' look, one key for a cross-fade: the glow's strength, the wall.
const fireK = (P) => `${P.glow}/${P.wall ? 1 : 0}`;
function houseDecor(run, P) {
  const S = sprites(), st = run.fd;
  if (!propLive(st.house)) {
    st.house = run.decorate({
      id: "portas", zone: "top-right", w: S.house.w, h: S.house.h, inset: 8, sink: 2,
      pick: (cards) => (onPlatforms() ? keepChoice(cards.filter(roomy), st.cards, st.want, roomy) : none(st)),
      draw: (box) => {
        const d = box.data;
        box.el.innerHTML = frameHtml(S.house, d.open === box.card.el ? openF(d.f, box.i) : d.f);
        if (d.f > 0) box.el.insertAdjacentHTML("beforeend", steadyGlowHtml(22, 43, 31, { opacity: 0.55 }));
      },
      grow: fadeIn, leave: fadeOut, data: { f: houseF(P), open: null },
    });
  }
  return st.house;
}
// The embers' glow: FIRE_GLOW px, centred 10 px above the bed's foot. The
// box is as wide as the glow's visible part and tall enough to hold it
// (glowOver, pulse included), the bed at its bottom centre.
const FIRE_GLOW = 64;
function fireDecor(run, P) {
  const S = sprites(), st = run.fd;
  if (!propLive(st.fire)) {
    const w = Math.max(S.bed.w, Math.ceil(2 * glowOver(FIRE_GLOW, 0))), h = Math.max(S.bed.h, Math.ceil(glowOver(FIRE_GLOW, -10)));
    st.fire = run.decorate({
      id: "lume", zone: "top-right", w, h, inset: Math.max(0, 8 - (w - S.bed.w) / 2), sink: 2, // the bed 8 px in, as before the glow's room
      pick: (cards) => fireCard(cards, st.cards),
      draw: (box) => {
        const d = box.data;
        box.el.innerHTML = steadyGlowHtml(FIRE_GLOW, w / 2, h - 10, { opacity: d.glow, bg: "radial-gradient(circle, rgba(255,170,60,.85) 0, rgba(255,120,30,.45) 40%, rgba(90,30,10,.16) 62%, transparent 72%)" })
          + frameHtml(S.bed, d.wall ? 1 : 0, (w - S.bed.w) / 2, h - S.bed.h);
      },
      grow: fadeIn, leave: fadeOut, data: { glow: P.glow, wall: P.wall, k: fireK(P) },
    });
  }
  return st.fire;
}
function frostDecor(run, P) {
  const S = sprites(), st = run.fd;
  if (!P.frost) { if (propLive(st.frost)) { DECOR.retire(st.frost); st.frost = null; } return; }
  if (propLive(st.frost)) return;
  st.frost = run.decorate({
    id: "geada", zone: "top", h: 6, inset: 14, sink: 2,
    pick: (cards) => cards.filter((c) => st.cards.has(c.el)),
    draw: (box) => { box.el.innerHTML = [0.06, 0.23, 0.41, 0.6, 0.77, 0.93].map((k) => frameHtml(S.frost, 0, Math.round(box.w * k) - 6, 0)).join(""); },
    grow: fadeIn, leave: fadeOut,
  });
}
// The thing and the card it stands on → { tied, g, y, l, r, x, w, el }; with
// no card for it, along the bottom of the screen (the thing is put there).
function stageOf(run, P, d, i) {
  const boxes = boxesOf(d), box = boxes.length ? boxes[i % boxes.length] : null;
  const c = box && DECOR.forPass(run.owner).find((k) => k.el === box.card.el);
  // the embers' box is wider than the bed (it holds the glow): places are
  // measured from the bed
  const bw = P.stage === "fire" ? sprites().bed.w : box && box.w;
  if (c) return { tied: true, g: { c, y: c.top - (c.cap ? 2 : 0) }, y: c.top - (c.cap ? 2 : 0), l: c.l, r: c.r, x: box.x + (box.w - bw) / 2, w: bw, el: c.el, box };
  const S = sprites(), sp = P.stage === "fire" ? S.bed : S.house, y = innerHeight - 2;
  const x = Math.round(innerWidth * 0.06), prop = frameEl(sp, P.stage === "fire" ? (P.wall ? 1 : 0) : houseF(P), x, y - sp.h, { attrs: `data-fd-prop="${P.stage}"` });
  run.stage.appendChild(prop);
  run.fx(prop, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" });
  return { tied: false, g: null, y, l: 0, r: innerWidth, x, w: sp.w, el: null, prop };
}

// ---- the figures
const LAD = { name: "careto" }; // the self-test's actor
function figure(X, sp, name, snow, o = {}) {
  const { run, look } = X;
  const a = X.C.actor(sp, name, {
    dress: (el) => LOOKS.dress(run, el, look, { strips: { snow }, mouth: [9, 14], umbrella: o.umbrella, glow: o.glow }),
  });
  return a;
}
const lad = (X, v) => figure(X, X.S[`careto${v}${X.P.sheet}`], LAD.name, X.S.caretoSnow);
const barer = (X, v) => figure(X, X.S[`bare${v}${X.P.sheet}`], LAD.name, X.S.caretoSnow);
const bearer = (X) => figure(X, X.S[`vara${X.P.gifts}${X.P.sheet}`], "vara", X.S.varaSnow);
const piper = (X) => figure(X, X.S.piper, "gaiteiro", X.S.piperSnow, { glow: 70 });
const neighbour = (X, i) => figure(X, i % 2 ? X.S.nbM : X.S.nbW, "vizinho", i % 2 ? X.S.nbMSnow : X.S.nbWSnow, { umbrella: [4, -20] });
const ground = (X) => X.at.g || { c: null, y: X.at.y };
const end = (X, s) => (X.at.tied ? (s > 0 ? X.at.r - 22 : X.at.l + 22) : s > 0 ? innerWidth + 40 : -40);
// Appear standing at a place (stepping out, or out of the dusk).
async function standAt(X, a, p, frame) {
  X.C.place(a, p.x, X.at.y, p.d != null ? p.d : -p.s);
  X.C.pose(a, frame);
  X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  return X.C.wait(100);
}
// In at the far end of their side, one behind another, each to its place.
async function arrive(X, list) {
  const lag = (GAP / X.P.speed) * 1000 + 250, seen = { 1: 0, "-1": 0 };
  const all = list.map((m) => {
    const i = seen[m.p.s]++;
    return (async () => {
      if (!(await X.C.wait(i * lag))) return false;
      const { a, p } = m, g = X.at.g;
      if (X.at.tied) { if (!(await X.C.drop(a, g, end(X, p.s), -p.s))) return false; }
      else X.C.place(a, end(X, p.s), X.at.y, -p.s);
      if (!(await X.C.walk(a, g, p.x))) return false;
      X.C.pose(a, FR_F.stand, -p.s);
      return true;
    })();
  });
  return (await Promise.all(all)).every(Boolean);
}
// Out the way they came, the outermost first.
async function goOut(X, list) {
  const lag = (GAP / X.P.speed) * 1000 + 150;
  const all = list.map((m) => (async () => {
    const out = list.filter((o) => o.p.s === m.p.s && o.p.k > m.p.k).length;
    if (!(await X.C.wait(out * lag))) return false;
    if (!(await X.C.walk(m.a, X.at.g, end(X, m.p.s)))) return false;
    return X.at.tied ? X.C.exit(m.a, m.p.s) : true;
  })());
  return (await Promise.all(all)).every(Boolean);
}
function clang(X, a) {
  rise(X.run, a.el, X.S.clang, a.d > 0 ? 14 : a.w - 14, 30, { up: 16, ms: 800, cls: "fd-clang", dx: -a.d * 8 });
}
// n long bounds of len px from x0 the way dir goes, the bells at each landing.
async function hops(X, a, g, x0, dir, n, len, lift) {
  for (let i = 1; i <= n; i++) {
    if (!(await X.C.jump(a, x0 + dir * len * i, g.y, lift, FR_F.leap, 520))) return false;
    X.C.land(a, g);
    clang(X, a);
    if (!(await X.C.wait(140))) return false;
  }
  return true;
}
// One lad's leaping run on a card: drop in, long bounds with the bells, off the screen.
async function bounds(X, a, g, way) {
  if (!(await X.C.drop(a, g, way.x0, way.dir))) return false;
  if (!(await hops(X, a, g, way.x0, way.dir, way.n, way.len, way.lift))) return false;
  return X.C.exit(a, way.dir);
}
// Along the bottom of the screen nothing falls past the weather strip, and
// the way in never crosses the thing or whoever stands by it: the lads walk
// in from the far end of the way, one behind another, and bound back
// towards the group, the first up to the first free place at the most, each
// next one a place further out; then out the way they came, the outermost
// first.
async function boundsIn(X, runners, way) {
  const C = X.C, g = ground(X), d = way.dir, far = d > 0 ? innerWidth + 40 : -40;
  const list = way.room - (runners.length - 1) * GAP < 20 ? runners.slice(0, 1) : runners;
  const room = way.room - (list.length - 1) * GAP, len = Math.min(way.len, room), n = Math.max(1, Math.min(way.n, Math.floor(room / len)));
  const ins = list.map((a, i) => (async () => {
    if (!(await C.wait(i * 650))) return false;
    const from = way.x0 + d * (way.room - (list.length - 1 - i) * GAP);
    C.place(a, far, g.y, -d);
    if (!(await C.walk(a, null, from))) return false;
    if (!(await hops(X, a, g, from, -d, n, len, way.lift))) return false;
    C.pose(a, FR_F.stand, -d);
    return true;
  })());
  if (!(await Promise.all(ins)).every(Boolean)) return false;
  const lag = (GAP / X.P.speed) * 1000 + 150;
  const outs = list.map((a, i) => C.wait((list.length - 1 - i) * lag).then((ok) => ok && C.walk(a, null, far)));
  return (await Promise.all(outs)).every(Boolean);
}
// The ways off a card at [l, r] that cross none of the stage cards (the
// jump off runs from the card to the screen's edge): 1 to the right, -1 to
// the left, the nearer edge first. → [] when a stage card is above or
// under the card itself (the drop-in would pass it).
function waysOff(l, r, stage, width) {
  if (stage.some((s) => s.l < r && s.r > l)) return [];
  const ok = [1, -1].filter((d) => stage.every((s) => (d > 0 ? s.r <= l : s.l >= r)));
  return ok.sort((a, b) => (a > 0 ? width - r : l) - (b > 0 ? width - r : l));
}
// The heart of the day: on a card with nothing on it when there is one whose
// way off crosses no stage card (pure: unit-tested), else on the stage card,
// away from the thing and from whoever stands by it.
function leapOn(X, used, runners, want = X.P.leap) {
  const P = X.P, at = X.at;
  if (at.tied) {
    const pass = DECOR.forPass(X.run.owner), stage = pass.filter((c) => X.run.fd.cards.has(c.el)).concat(pass.filter((c) => c.el === at.el));
    const free = pass.filter((c) => c.room >= 56 && !X.run.fd.cards.has(c.el) && c.el !== at.el && c.r - c.l >= 240).map((c) => ({ c, ways: waysOff(c.l, c.r, stage, innerWidth) })).find((f) => f.ways.length);
    if (free) {
      const c = free.c, dir = free.ways[0], x0 = dir > 0 ? c.l + HALF + 4 : c.r - HALF - 4, g = { c, y: c.top - (c.cap ? 2 : 0) };
      return run2(X, runners, g, { x0, dir, n: want.n, len: want.len, lift: want.lift });
    }
  }
  const way = leapWay(at.x, at.w, at.l, at.r, CLEAR[P.stage], used, want, X.side);
  if (!way) return X.C.wait(1);
  return at.tied ? run2(X, runners, ground(X), way) : boundsIn(X, runners, way);
}
// The runners one behind another on the same way.
async function run2(X, runners, g, way) {
  const all = runners.map((a, i) => X.C.wait(i * 650).then((ok) => ok && bounds(X, a, g, way)));
  return (await Promise.all(all)).every(Boolean);
}
const sided = (list) => list.filter(Boolean);
const TRIAL = { n: 2, len: 40, lift: 18 }; // the small hours' trial leap

// The house door on the stage card (or along the bottom of the screen) opens
// or shuts by a short fade, the neighbour in it with it: the house as it was
// lies on top and fades away, so no wall of any house ever fades.
const DOOR_MS = 400, MASK_UP = 350;
function swingDoor(run, d, el) {
  if (d.dead || d.data.open === el) return Promise.resolve(!d.dead);
  if (d.fading) return d.fading.then(() => swingDoor(run, d, el));
  const box = () => boxesOf(d).find((b) => b.card.el === (el || was)), was = d.data.open;
  const old = box() && box().el;
  setDecor(d, "open", el);
  const now = box() && box().el;
  if (!old || !now || old === now) return Promise.resolve(true);
  now.after(old);
  const done = () => { d.fading = null; old.remove(); return !d.dead && !run.dead; };
  return (d.fading = run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: DOOR_MS, fill: "forwards" }).finished.then(done, done));
}
function doorway(X, on) {
  if (X.at.tied) return swingDoor(X.run, X.deco, on ? X.at.el : null);
  const prop = X.at.prop, f = houseF(X.P), old = prop.cloneNode(true);
  old.removeAttribute("data-fd-prop");
  prop.after(old);
  setFrame(prop, X.S.house, on ? openF(f) : f);
  const gone = () => old.remove();
  return X.run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: DOOR_MS, fill: "forwards" }).finished.then(gone, gone);
}

// ---- the scenes
const SCENE_PLAY = {
  // small hours: the masks go on by the lit house, the piper comes last;
  // once they are on (the date remembers each), the lads come masked and
  // one tries a leap first
  async dress(X, spots) {
    const C = X.C, on = X.P.masks;
    if (on >= 2) await $(leapOn(X, [], [lad(X, 0)], TRIAL));
    const lads = sided([0, 1].map((i) => spots[i] && { i, p: spots[i], a: i < on ? lad(X, i) : barer(X, i) }));
    await $(arrive(X, lads));
    await $(C.wait(1500));
    for (const m of lads.filter((l) => l.i >= on)) {
      await $(C.move(m.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(3px)" }, { transform: "translateY(0)" }], 500));
      // the mask is seen going up: in the hand, before the chin, on the face
      C.swap(m.a, X.S[`lift${m.i}${X.P.sheet}`]);
      await $(C.wait(MASK_UP));
      C.swap(m.a, X.S[`careto${m.i}${X.P.sheet}`]);
      diaryMark(X.D, "masks", Math.max(X.D.st.masks || 0, m.i + 1));
      await $(C.wait(700));
    }
    const last = spots[2] && { p: spots[2], a: piper(X) };
    if (last) { await $(arrive(X, [last])); await $(C.hold([[last.a, [FR_F.play, FR_F.stand]]], 2400, 600)); }
    await $(C.wait(1200));
    return goOut(X, sided([...lads, last]));
  },
  // dawn: a leap, then out of the house, the piper leading
  async setOut(X, spots) {
    const C = X.C;
    await $(leapOn(X, [], [lad(X, 0)]));
    const who = [() => lad(X, 1), () => bearer(X), () => piper(X)];
    const party = sided(who.map((f, i) => spots[i] && { p: spots[i], a: f() }));
    for (const m of party) await $(standAt(X, m.a, { x: m.p.x, s: m.p.s, d: m.p.s }, FR_F.stand));
    await $(C.wait(1800));
    return goOut(X, party);
  },
  // morning: the leap, then to a door; the neighbour hands a gift to the pole
  async round(X, spots) {
    const C = X.C, run = X.run;
    await $(leapOn(X, [], [lad(X, 0)]));
    const who = [() => piper(X), () => bearer(X), () => lad(X, 1), () => lad(X, 0)].slice(0, innerWidth < 600 ? 3 : 4);
    const party = sided(who.map((f, i) => spots[i] && { p: spots[i], a: f() }));
    await $(arrive(X, party));
    const mouth = { x: X.at.x + X.at.w / 2, y: X.at.y - 14 };
    doorway(X, true);
    const piping = party[0], pole = party[1];
    if (piping) C.pose(piping.a, FR_F.play);
    await $(C.wait(700));
    // every round hands something over: onto a bare branch while there is
    // one, then onto the laden pole, which keeps all it holds
    if (pole) {
      const full = X.P.gifts >= GIFTS_FULL, k = full ? X.run.fd.n % GIFTS_FULL : X.P.gifts;
      await $(C.toss(X.S.gift, k, mouth, { x: pole.a.x + pole.a.d * 10, y: pole.a.y - pole.a.h + 24 }, 46, 800, { attrs: 'data-fd="gift"' }));
      if (!full) {
        const n = X.P.gifts + 1;
        C.swap(pole.a, X.S[`vara${n}${X.P.sheet}`]);
        diaryMark(X.D, "gifts", n);
      }
    }
    if (piping) await $(C.hold([[piping.a, [FR_F.play, FR_F.stand]]], 2000, 420));
    for (const m of party.slice(2)) clang(X, m.a);
    await $(C.wait(700));
    doorway(X, false);
    return goOut(X, party);
  },
  // afternoon: the long leap, then the sketch in the square
  async leap(X, spots) {
    const C = X.C;
    await $(leapOn(X, [], [lad(X, 0), lad(X, 1)]));
    const nbs = X.P.indoors ? [] : sided([0, 1].map((i) => spots[i] && { p: spots[i], a: neighbour(X, i) }));
    for (const m of nbs) await $(standAt(X, m.a, { x: m.p.x, s: m.p.s, d: m.p.s }, 0));
    if (X.P.indoors) doorway(X, true);
    const who = [() => lad(X, 0), () => bearer(X), () => lad(X, 1)];
    const lads = sided(who.map((f, i) => { const p = spots[i + (X.P.indoors ? 0 : 2)]; return p && { p, a: f() }; }));
    await $(arrive(X, lads));
    const actor = lads[0];
    if (actor) {
      await $(C.hold([[actor.a, FR_F.up, -actor.p.s]], 1400));
      C.pose(actor.a, FR_F.stand, -actor.p.s);
    }
    const shake = (m) => X.run.fx(m.a.el.sq, [0, -3, 0, -3, 0, -2, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 1300 });
    [...nbs, ...lads.slice(1)].forEach(shake);
    await $(C.hold(nbs.map((m) => [m.a, [1, 0]]), 1500, 300));
    if (actor) { await $(C.hold([[actor.a, FR_F.up]], 800)); [...nbs, actor].forEach(shake); }
    await $(C.hold(nbs.map((m) => [m.a, [1, 0]]), 1400, 300));
    await $(C.wait(500));
    await $(goOut(X, lads));
    if (X.P.indoors) doorway(X, false);
    for (const m of nbs) X.run.fx(m.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" });
    return C.wait(650);
  },
  // dusk: the leap, then the party comes to the embers and stands back
  async gather(X, spots) {
    const C = X.C;
    await $(leapOn(X, [], [lad(X, 0)]));
    const nbs = X.P.indoors ? [] : sided([spots[0] && { p: spots[0], a: neighbour(X, 0) }]);
    for (const m of nbs) await $(standAt(X, m.a, { x: m.p.x, s: m.p.s }, 0));
    const who = [() => piper(X), () => bearer(X), () => lad(X, 1)];
    const party = sided(who.map((f, i) => spots[i + nbs.length] && { p: spots[i + nbs.length], a: f() }));
    await $(arrive(X, party));
    steam(X);
    await $(C.wait(3500));
    steam(X);
    await $(C.wait(1500));
    return fadeAll(X, [...nbs, ...party]);
  },
  // evening: a leap nearby, then standing round the embers while the piper plays
  async fire(X, spots) {
    await $(leapOn(X, [], [lad(X, 0)]));
    const C = X.C, inner = spots.filter((p) => p.k === 0);
    const near = [...inner, ...spots.filter((p) => p.k > 0)];
    const near1 = X.P.indoors ? [] : [() => neighbour(X, 0)], near2 = X.P.indoors ? [] : [() => neighbour(X, 1)];
    const who = [() => piper(X), ...near1, () => lad(X, 1), ...near2];
    const all = sided(who.map((f, i) => near[i] && { p: near[i], a: f() }));
    for (const m of all) await $(standAt(X, m.a, { x: m.p.x, s: m.p.s }, m.a.el.dataset.sfActor === "vizinho" ? 0 : FR_F.stand));
    const pipe = all.find((m) => m.a.el.dataset.sfActor === "gaiteiro");
    const tune = (ms) => (pipe ? C.hold([[pipe.a, [FR_F.play, FR_F.stand]]], ms, 420) : C.wait(ms));
    const notes = () => pipe && X.run.fx(pipe.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0)" }], { duration: 420, iterations: 8 });
    notes();
    await $(tune(1500));
    steam(X);
    for (const m of all) if (m !== pipe) X.run.fx(m.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }], { duration: 500, iterations: 3, delay: m.p.k * 120 });
    notes();
    await $(tune(4000));
    return fadeAll(X, all);
  },
};
function steam(X) {
  if (X.P.steam) puff(X.run, X.at.x + X.at.w / 2, X.at.y - 18, { n: 4, spread: 12, colour: "#c9d2dc", ms: 1200 });
}
async function fadeAll(X, list) {
  for (const m of list) X.run.fx(m.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
  return X.C.wait(750);
}

// ---- one sequence
async function play(run, ctx) {
  const st = run.fd || (run.fd = { cards: new Set(), n: 0 });
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "fdDate"), P = plan(ctx, D.st);
  st.n++;
  st.want = P.houses;
  for (const el of [...st.cards].slice(P.houses)) st.cards.delete(el);
  const other = P.stage === "fire" ? "house" : "fire";
  if (propLive(st[other])) { DECOR.retire(st[other]); st[other] = null; st.cards.clear(); }
  const deco = P.stage === "fire" ? fireDecor(run, P) : houseDecor(run, P);
  // a change of light or weather cross-fades (fadeFrame), never a cut
  if (P.stage === "fire") { if (propLive(deco) && deco.data.k !== fireK(P)) { Object.assign(deco.data, { glow: P.glow, wall: P.wall }); fadeFrame(run, deco, fireK(P), 2000, "k"); } }
  else if (propLive(deco)) { if (deco.data.open) swingDoor(run, deco, null); fadeFrame(run, deco, houseF(P)); }
  frostDecor(run, P);
  const at = stageOf(run, P, deco, st.n - 1);
  const side = st.n % 2 ? 1 : -1;
  const spots = places(at.x, at.w, at.l, at.r, CLEAR[P.stage], side);
  try {
    await castPass(run, { legs: at.tied ? [{ c: at.g.c, x0: at.l, x1: at.r, y: at.y }] : null, speed: P.speed, cycle: 46000 / P.speed, stand: FR_F.stand }, async (C) => {
      const X = { run, ctx, P, D, C, at, deco, side, S: sprites(), look: LOOKS.of(ctx) };
      await SCENE_PLAY[P.scene](X, spots);
    });
  } finally {
    const prop = at.prop;
    if (prop) run.fx(prop, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }).finished.then(() => prop.remove(), () => prop.remove());
  }
  await run.sleep(800);
}

defineSeason({
  id: "festa-dos-rapazes-pt",
  name: "Festa dos Rapazes",
  since: "0.3.4",
  version: 2,
  aka: ["Festa de Natal", "Festa dos Caretos"],
  cultures: ["portugal"],
  date: DATE.fixed(12, 25),
  region: "Bragança",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the masked lads", select: '[data-sf-actor="careto"]' },
    decor: { name: "the house doors", id: "portas", min: 1 },
  },
  internals: { ART, FR_PAL, SCENES, FR_F, GAP, HALF, CLEAR, plan, sceneOf, giftsFor, places, leapWay, waysOff, openF },
});
} // end of the show's own code
}
