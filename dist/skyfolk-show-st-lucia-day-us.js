// Skyfolk 0.3.4, show file "st-lucia-day-us": built from src/seasons/st-lucia-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "st-lucia-day-us";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, actorAt, blank, blankFirst, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, firstBox, fr, frameHtml, grid, hl, lazyArt, line, nod, onActor, out, pen, pickCard, propLive, propSet, px, rise, routeStepIn, routeStepOut, setFrame, steadyGlowHtml, sweat, wearFrame, windOf } = K;
{ // the show's own code
// st-lucia-day-us: St. Lucia Day in the Swedish American communities of Minnesota and the Midwest, 13 December (in the dark morning a girl in a white dress and red sash walks in with a crown of candles, her attendants and star boys behind her, and sings; in the morning a tray of saffron buns goes round; the rest of the day the crown lies on a table by the buns, with a grown-up of the show's own)
//
// One room on one card (a wall with a window that shows the weather, and a
// doorway or a table), and the company on the side of it that has room. The
// custom is indoors, so everyone takes the indoor look: no umbrellas, no
// snow on heads, no hurry and no slip; weather shows in the window. Lucia is
// always first and tallest, never hurried, never sweating. Candle flames are
// one still picture with a soft steady halo.
//
// The story, by time of day (plan() decides; the unit tests pin it):
//   the small hours "set" (the table laid, the grown-up steps up to the
//   table and sets the askew plate straight; no children), dawn "enter" (the
//   procession comes in and sings), morning "sing" (they sing and the tray of
//   buns goes round from hand to hand until each holds one), afternoon, dusk
//   and evening "rest" (the unlit crown on the table, fewer buns, the
//   grown-up). The date remembers the plate straightened and each bun as it
//   is taken, so a later window goes on from there.

// ---- art
const SL_PAL = {
  ...PAL,
  F: "#f08a24", // the flames' lower half
  j: "#c99a2e", q: "#c3ccda", t: "#b9c3cf", // the crown's band, the dress's fold, tinsel
  C: "#2f5d46", x: "#6c7480", h: "#8a7564", // the grown-up: cardigan, trousers, hair
  1: "#1f2a48", 2: "#8b7fae", 3: "#a9d3f5", 4: "#9aa3ad", 5: "#4f5868", 6: "#d3d8de", 7: "#bd9f7c", 8: "#140f1a", // the sky in the window, cloud, fog, haze, the dark beyond the door
};

// The company, facing right. Frames: walk 0-3, a step 4, stand 5, sing 6
// (the mouth open).
const F = { stand: 5, sing: 6 };
// A long dress whose shoes step under the hem.
function walker(top, hem, shoes) {
  const f = (s) => [...top, ...hem, shoes[s]];
  return [f(0), f(1), f(0), f(2), f(1), f(0), [...fr(top, sing(top)), ...hem, shoes[0]]];
}
// The mouth: the row under the eyes' row, two rows down, gets a dark pixel.
function sing(top) {
  const y = top.findIndex((r) => r.includes("sksks")), x = top[y].indexOf("sksks"), m = top[y + 2];
  return { [y + 2]: m.slice(0, x + 2) + "k" + m.slice(x + 3) };
}
// Lucia, 14 × 25: five candles whose flames stand well clear of the band,
// long hair, a long white dress, a red sash with one hanging end.
const LUCIA = walker([
  "...y.y.y.y.y..", "...F.F.F.F.F..", "...w.w.w.w.w..", "...w.w.w.w.w..", "..jjjjjjjjjjj.",
  "....aaaaaaa...", "...aaaaaaaaa..", "...aasssssaa..", "...aasksksaa..", "...aasssssaa..", "...aa.sss.aa..",
  "...a.wwwww.a..", "...wwwwwwwww..", "...wqwsssww...", "...wqwwwwwqw..", "....rrrrrrr...",
  "....wqwwwrr...", "....wqwwwrr...", "...wwqwwwrrw..", "...wwqwwwrrw..",
], ["...wqwwwqwww..", "..wwqwwwqwwww.", "..wwqwwwqwwww.", "..wwwwwwwwwww."], ["....kk...kk...", "...kk.....kk..", ".....kk.kk...."]);
// An attendant, 12 × 21: tinsel round the head and the waist; holding a small
// candle out (att) or both hands forward for the tray (carrier).
const ATT_HEAD = ["...t.t.t....", "..tntntnt...", "..aaaaaaa...", "..aasssss...", "..aasksks...", "..aasssss...", "...a.sss...."];
const attendant = (arms) => walker([...ATT_HEAD, ...arms, "...tntntn...", "...wqwwwww..", "...wqwwwww..", "..wwqwwwwww.", "..wwqwwwwww.", "..wwwwwwwww."], [], ["....kk..kk..", "...kk....kk.", ".....kkkk..."]);
const ATT = attendant(["...wwwww..y.", "..wwwwwww.F.", "..wqwwwww.w.", "..wqwwwwwww.", "..swwwwwwws.", "..wwwwwwww.."]);
const CARRIER = attendant(["...wwwww....", "..wwwwwww...", "..wqwwwww...", "..wqwwwwwww.", "..wqwwwwwss.", "..wwwwwww..."]);
// A star boy, 12 × 22: bare-headed, in white, a plain star on a stick.
const STAR = walker([
  "........y...", "........y...", ".....yyyyyyy", "......yyyyy.", ".......yyy..", "......yy.yy.", "..aaaayb..y.",
  ".aaaaaab....", ".aasssssb...", ".aasksksb...", ".aasssssb...", "...sssssb...",
  "..wwwwwwb...", ".wwwwwwwb...", ".wqwwwwwsw..", ".wqwwwwwb...", ".swwwwww....",
  "..wwwwww....", "..wwwwww....", "..wqwwww....", "..wwwwww....",
], [], ["...kk..kk...", "..kk....kk..", "....kkkk...."]);
// The grown-up, 13 × 23: walk 0-3, jump 4, stand 5, reach 6, sit 7.
const ADULT_TOP = [
  "....hhhhh....", "...hhhhhhh...", "...hhsssss...", "...hhsksks...", "...hhsssss...", "....h.sss....", "......ss.....",
  "...CCCCCC....", "..CCCCCCCC...", "..CCCCnCCC...", "..CCCCnCCC...", "..CCCCnCCC...", "..sCCCnCCs...", "...CCCCCC....",
];
const ADULT_LEGS = [
  ["...xxxxxx....", "...xx..xx....", "..xx....xx...", "..xx....xx...", "..xx.....xx..", ".xx......xx..", ".xx.......xx.", ".kk.......kk.", ".kkk......kkk"],
  ["...xxxxxx....", "....xxxx.....", "....xxxx.....", "....xxxx.....", "....xx.xx....", "....xx.xx....", "....xx.xx....", "....kk.kk....", "....kkk.kkk.."],
  ["...xxxxxx....", "...xx..xx....", "...xx..xx....", "...xx..xx....", "...xx..xx....", "...xx..xx....", "...xx..xx....", "...kk..kk....", "...kkk.kkk..."],
];
const adult = (top, legs) => [...top, ...legs];
const ADULT = [
  adult(ADULT_TOP, ADULT_LEGS[0]), adult(ADULT_TOP, ADULT_LEGS[2]), adult(ADULT_TOP, ADULT_LEGS[1]), adult(ADULT_TOP, ADULT_LEGS[2]),
  adult(ADULT_TOP, ADULT_LEGS[0]), adult(ADULT_TOP, ADULT_LEGS[2]),
  adult(fr(ADULT_TOP, { 8: "..CCCCCCCCCC.", 9: "..CCCCnCCCCCs", 10: "..CCCCnCCC...", 12: "..sCCCnCC....", }), ADULT_LEGS[2]),
  [...blank(13, 4), ...ADULT_TOP.slice(0, 13), "..bCCCCCC....", "..bxxxxxxxx..", "..bbbbbbxxx..", "..b.....xx...", "..b.....kkk..", "..b.....kkk.."],
];

// A bun held, and the tray it goes round on: frame n holds n buns.
const BUN = [[".yy.", "yyyy", ".jj."]];
const TRAY = [0, 1, 2, 3, 4, 5].map((n) => {
  const g = grid(16, 3);
  for (let i = 0; i < n; i++) { hl(g, 1 + i * 3, 2 + i * 3, 0, "y"); hl(g, 1 + i * 3, 2 + i * 3, 1, "y"); }
  hl(g, 0, 15, 2, "b");
  return out(g);
});
// The table's plate: frame n holds n round buns, piled three, two, one;
// frame ASKEW the six of the small hours with the plate set askew (its far
// half a row higher), until the grown-up sets it straight.
const PILE = [[0, 5], [4, 5], [8, 5], [2, 3], [6, 3], [4, 1]], ASKEW = 7;
const PLATE = [0, 1, 2, 3, 4, 5, 6, 6].map((n, f) => {
  const g = grid(11, 8);
  for (const [x, y] of PILE.slice(0, n)) { hl(g, x, x + 2, y, "y"); px(g, x, y + 1, "j"); px(g, x + 1, y + 1, "y"); px(g, x + 2, y + 1, "j"); }
  hl(g, 0, 10, 7, "n");
  if (f === ASKEW) for (let x = 6; x < 11; x++) for (let y = 0; y < 8; y++) g[y][x] = y < 7 ? g[y + 1][x] : ".";
  return out(g);
});
// The crown laid on the table, its candles unlit.
const CROWN = [["w.w.w.w", "w.w.w.w", "w.w.w.w", "jjjjjjj", "jjjjjjj"]];
const NOTE = [[".jjj", ".j..", ".j..", "jj..", "jj.."]];
// The room: a plank wall, the window's frame, the doorway (shut, open), the
// table under its white cloth, the casement swung open.
function wallArt() {
  const g = grid(42, 28), [, H, V] = pen(g);
  for (let y = 0; y < 28; y++) H(0, 41, y, "a");
  for (let x = 6; x < 42; x += 7) V(x, 1, 26, "o");
  H(0, 41, 0, "l"); H(0, 41, 27, "l");
  return out(g);
}
function frameArt() {
  const g = grid(16, 14), [, H, V] = pen(g);
  for (let y = 0; y < 14; y++) H(0, 15, y, "l");
  for (let y = 1; y < 13; y++) H(1, 14, y, "8");
  return out(g);
}
function doorArt(open) {
  const g = grid(14, 26), [P, H, V] = pen(g);
  for (let y = 0; y < 26; y++) H(0, 13, y, "l");
  for (let y = 1; y < 26; y++) H(1, 12, y, open ? "5" : "b");
  if (!open) { V(4, 2, 24, "a"); V(9, 2, 24, "a"); P(10, 14, "y"); }
  return out(g);
}
function tableArt() {
  const g = grid(20, 11), [, H, V] = pen(g);
  H(0, 19, 0, "n"); H(0, 19, 1, "w"); H(0, 19, 2, "w"); H(0, 19, 3, "q");
  for (const x of [2, 3, 16, 17]) V(x, 4, 10, "b");
  return out(g);
}
const CASEMENT = [["ll.", "l3l", "l3l", "l3l", "lll", "l3l", "l3l", "l3l", "l3l", "l3l", "l3l", "l3l", "l3l", "ll."]];
// The pane, 14 × 12: frame (light × 8 + family) × 2 + step. light 0 dark,
// 1 dawn and dusk, 2 day.
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
function paneArt(light, fam, step) {
  const g = grid(14, 12), [P, H] = pen(g);
  let sky = ["1", "2", "3"][light];
  if (fam === "cloudy") sky = light ? "4" : "5";
  if (fam === "rain") sky = light === 2 ? "4" : "5";
  if (fam === "storm") sky = light === 2 ? "5" : "1";
  if (fam === "fog") sky = light ? "6" : "4";
  if (fam === "exceptional") sky = light ? "7" : "5";
  for (let y = 0; y < 12; y++) H(0, 13, y, sky);
  if (fam === "clear" && !light) for (const [x, y] of [[2, 2], [9, 1], [12, 6], [5, 5]]) P(x, y, "n");
  if (fam === "partly") { H(2, 6, 2, "6"); H(1, 8, 3, "6"); H(8, 12, 6, "4"); H(9, 11, 5, "4"); }
  if (fam === "cloudy") { H(1, 7, 2, "4"); H(0, 9, 3, "4"); H(6, 13, 6, "4"); H(8, 12, 5, "4"); }
  if (fam === "rain") for (let x = 1; x < 14; x += 3) for (let y = (x + step * 2) % 4; y < 12; y += 4) { P(x, y, "g"); P(x, y + 1, "g"); }
  if (fam === "storm") for (let x = 0; x < 16; x += 3) for (let y = (x + step * 2) % 4; y < 12; y += 4) { P(x, y, "g"); P(x - 1, y + 1, "g"); }
  if (fam === "snow") {
    for (const [x, y] of [[1, 1], [5, 4], [9, 0], [12, 5], [3, 8], [8, 7]]) P(x, y + step * 2, "n");
    H(0, 13, 10, "n"); H(0, 13, 11, "n");
  }
  if (fam === "fog") for (const y of [3, 4, 8, 9]) H(0, 13, y, "6");
  if (fam === "exceptional") for (const y of [4, 9]) H(0, 13, y, "4");
  return out(g);
}
const PANES = [];
for (let light = 0; light < 3; light++) for (const fam of FAMILIES) for (let step = 0; step < 2; step++) PANES.push(paneArt(light, fam, step));
// A bare twig outside: hanging (wet), stirring (two frames), bent (two).
const TWIG = [[[0, 0], [2, 4], [3, 9]], [[0, 9], [4, 6], [8, 5]], [[0, 9], [4, 6], [8, 4]], [[0, 10], [5, 9], [11, 6]], [[0, 10], [6, 9], [12, 8]]].map(([a, b, c]) => {
  const g = grid(14, 12);
  line(g, a[0], a[1], b[0], b[1], "o"); line(g, b[0], b[1], c[0], c[1], "o"); line(g, b[0], b[1], b[0] + 2, b[1] - 3, "o");
  return out(g);
});
const FROST = [(() => {
  const g = grid(14, 12);
  for (const [x, y] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [0, 2], [13, 0], [12, 0], [13, 1], [0, 11], [1, 11], [2, 11], [0, 10], [13, 11], [12, 11], [11, 11], [13, 10], [13, 9], [12, 10]]) px(g, x, y, "n");
  return out(g);
})()];

const ART = {
  lucia: { frames: LUCIA, pal: SL_PAL }, att: { frames: ATT, pal: SL_PAL }, carrier: { frames: CARRIER, pal: SL_PAL },
  star: { frames: STAR, pal: SL_PAL }, grownup: { frames: ADULT, pal: SL_PAL },
  bun: { frames: BUN, pal: SL_PAL }, tray: { frames: TRAY, pal: SL_PAL }, plate: { frames: PLATE, pal: SL_PAL },
  crown: { frames: CROWN, pal: SL_PAL }, note: { frames: NOTE, pal: SL_PAL },
  wall: { frames: [wallArt()], pal: SL_PAL }, frame: { frames: [frameArt()], pal: SL_PAL },
  door: { frames: [doorArt(false), doorArt(true)], pal: SL_PAL }, table: { frames: [tableArt()], pal: SL_PAL },
  casement: { frames: CASEMENT, pal: SL_PAL },
  pane: { frames: PANES, pal: SL_PAL, ring: false }, twig: { frames: TWIG, pal: SL_PAL, ring: false }, frost: { frames: FROST, pal: SL_PAL, ring: false },
};
const sprites = lazyArt(ART);

// ---- the plan
const SCENE = ["set", "enter", "sing", "rest", "rest", "rest"];
// Buns on the table's plate by cell; the morning's are on the tray.
const PLATES = [6, 0, 0, 3, 3, 2];
// The buns taken so far: the diary keeps a count as each is taken, true
// once all are.
const MAX_N = 5, servedOf = (v) => (v === true ? MAX_N : Math.max(0, Math.min(MAX_N, Math.floor(+v) || 0)));
// One sequence's plan; st: what the date has seen (laid: the plate set
// straight; served: how many have taken a bun, true: all).
function plan(ctx, st = {}) {
  st = st || {};
  const c = cell(ctx), scene = SCENE[c], table = scene === "set" || scene === "rest";
  return {
    cell: c, scene, table, buns: PLATES[c], laid: !!st.laid, served: servedOf(st.served),
    light: c === 2 || c === 3 ? 2 : c === 1 || c === 4 ? 1 : 0,
    fam: Math.max(0, FAMILIES.indexOf(ctx.family)), wind: windOf(ctx), lamp: ctx.phase === "night",
    frost: ctx.band === "freezing" || ctx.band === "cold", open: ctx.band === "warm" || ctx.band === "hot",
  };
}

// ---- where everyone stands (pure, from the room's real box and the card)
// BESIDE: the grown-up's place by the table; REACH: where she stands to set
// the plate straight, her hand (13 px in front of her) over its first pixels.
const BOX_W = 88, BOX_H = 60, GAP = 32, CLEAR = 8, DOOR_IN = 18, BESIDE = 22, REACH = 9, MIN_CARD = 296;
// lo, hi: the card's ends; bx, bw: the room's box; pref: the side on a tie.
// → { dir (1: the company right of the room, walking right), free, n (the
// company: 3 to 5, 0 when neither side holds three), edge (the box's side),
// door (x of the doorway), stops (x of each, Lucia first and farthest), end }.
function layout(lo, hi, bx, bw, pref = 1) {
  const L = bx - lo, R = hi - (bx + bw), dir = Math.abs(L - R) < 8 ? pref : R > L ? 1 : -1;
  const free = dir > 0 ? R : L, n = Math.max(0, Math.min(5, Math.floor((free - CLEAR) / GAP))), edge = dir > 0 ? bx + bw : bx;
  const count = n >= 3 ? n : 0;
  const stops = Array.from({ length: count }, (_, i) => edge + dir * (CLEAR + GAP / 2 + (count - 1 - i) * GAP));
  return { dir, free, n: count, edge, door: edge - dir * DOOR_IN, stops, end: dir > 0 ? hi - 16 : lo + 16 };
}
// Who comes, Lucia first; the attendant with the tray comes last.
const COMPANY = { 3: ["lucia", "star", "carrier"], 4: ["lucia", "att", "star", "carrier"], 5: ["lucia", "att", "star", "star", "carrier"] };
const company = (n) => COMPANY[n] || [];
// The tray round for n figures when k buns are already taken: it starts with
// the carrier at the back, who takes the first, and goes forward from hand
// to hand to Lucia, who takes the last. A round cut off midway goes on from
// its count; a finished one is finished, and the next entrance brings a new
// round with a full tray. → { held: who holds one from the start, takes: who
// takes one in this round, in order, tray: buns on it }.
function round(n, k) {
  const order = Array.from({ length: n }, (_, j) => n - 1 - j);
  k = Math.max(0, Math.floor(+k) || 0);
  if (k >= n) k = 0;
  return { held: order.slice(0, k), takes: order.slice(k), tray: n - k };
}
// Where each figure holds a bun (sprite px), and the height of the tray's
// top; the tray is held centred on the body, so it stays in its own gap.
const HOLD = { lucia: [16, 28], att: [7, 24], star: [7, 36], carrier: [18, 24] };
const TRAY_Y = { lucia: 28, att: 24, star: 30, carrier: 22 };

// ---- the room: one picture, on a card or (no card) on the screen's edge
function roomHtml(S, d) {
  const win = d.dir > 0 ? 0 : 44, fur = d.dir > 0 ? 44 : 0, wx = win + 2;
  let h = frameHtml(S.wall, 0, 0, 0) + frameHtml(S.frame, 0, wx + 2, 8)
    + frameHtml(S.pane, d.pane, wx + 6, 12, { attrs: 'data-k="pane"' })
    + frameHtml(S.twig, d.wind === 0 ? 0 : d.wind === 1 ? 1 : 3, wx + 6, 12, { attrs: 'data-k="twig"' });
  if (d.frost) h += frameHtml(S.frost, 0, wx + 6, 12, { attrs: 'data-k="frost"' });
  if (d.sash) h += frameHtml(S.casement, 0, d.dir > 0 ? wx - 3 : wx + 33, 9, { attrs: 'data-k="sash"' });
  if (!d.table) h += frameHtml(S.door, d.open ? 1 : 0, d.dir > 0 ? BOX_W - 34 : 2, 4, { attrs: `data-k="door" data-open="${d.open ? 1 : 0}"` });
  else {
    const near = d.dir > 0 ? fur + 18 : fur, far = d.dir > 0 ? fur : fur + 26;
    h += frameHtml(S.table, 0, fur, 34, { attrs: 'data-k="table"' })
      + frameHtml(S.crown, 0, far, 22, { attrs: 'data-k="crown"' })
      + frameHtml(S.plate, d.askew ? ASKEW : d.buns, near, 16, { attrs: `data-k="plate" data-buns="${d.buns}" data-askew="${d.askew ? 1 : 0}"`, flip: d.dir < 0 });
  }
  if (d.lamp) h += steadyGlowHtml(56, 44, 30, { opacity: 0.45, attrs: 'data-k="lamp"' });
  return h;
}
const roomData = (P, dir) => ({ dir, table: P.table, buns: P.buns, askew: P.scene === "set" && !P.laid, open: false, pane: (P.light * 8 + P.fam) * 2, wind: P.wind, frost: P.frost, sash: P.open, lamp: P.lamp });
// Rain, storm and snow fall; the twig stirs.
function alive(run, S, el, d) {
  const pane = el.querySelector('[data-k="pane"] img'), twig = el.querySelector('[data-k="twig"] img');
  if (pane && /rain|storm|snow/.test(FAMILIES[((d.pane >> 1) % 8)])) run.loop(pane, S.pane.w, 900, 2, d.pane);
  if (twig && d.wind > 0) run.loop(twig, S.twig.w, d.wind === 1 ? 2400 : d.wind === 2 ? 900 : 600, 2, d.wind === 1 ? 1 : 3);
}
const roomSpec = (run, S, st, data) => ({
  id: "room", zone: "top-left", w: BOX_W, h: BOX_H, inset: 4, sink: 2,
  pick: (cards) => cards.filter((c) => c.el === st.el),
  draw: (box) => { box.el.innerHTML = roomHtml(S, box.data); alive(run, S, box.el, box.data); },
  grow: fadeIn, data,
});
// The card the room stands on: one wide enough for the company on either side.
function cardFor(run, st) {
  const cands = DECOR.forPass(run.owner).filter((c) => c.r - c.l >= MIN_CARD && c.room >= BOX_H + 4);
  return cands.find((c) => c.el === st.el) || pickCard(cands, MIN_CARD, { room: BOX_H + 4 }) || blankFirst(byTop(cands), { w: BOX_W, up: BOX_H })[0] || null;
}

// ---- the company
// The actors' names: the carrier is one of the attendants.
const WHO = { lucia: { name: "lucia" }, att: { name: "att" }, carrier: { name: "att" }, star: { name: "star" }, grownup: { name: "grownup" } };
function figure(X, kind) {
  const { C, S, run, look } = X;
  const a = C.actor(S[kind], WHO[kind].name, {
    speed: 30, cycle: 640,
    dress: (el) => LOOKS.dress(run, el, look, { sweat: kind !== "lucia" }),
  });
  a.kind = kind;
  if (kind === "lucia") a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(22, a.w / 2, 8, { opacity: 0.6, attrs: 'data-look="halo"' }));
  return a;
}
const giveBun = (X, a) => wearFrame(a.el, X.S.bun, HOLD[a.kind][0] - 6, HOLD[a.kind][1] - 5, "bun", 0);
const trayX = (X, a) => Math.round((a.w - X.S.tray.w) / 2);
const holdTray = (X, a, n) => wearFrame(a.el, X.S.tray, trayX(X, a), TRAY_Y[a.kind], "tray", n);
// Notes rise over the singers and their mouths open in turn.
async function song(X, M, ms) {
  const { C, S, run } = X, singers = M.filter((a) => a.kind !== "carrier" || !X.tray);
  for (let k = 0; k * 600 < ms; k++) {
    singers.forEach((a, i) => C.pose(a, (k + i) % 2 ? F.stand : F.sing));
    const a = singers[k % singers.length], at = actorAt(a.el), up = Math.max(4, Math.min(20, at ? at.top - S.note.h - KEEP.y - 2 : 20));
    rise(run, a.el, S.note, a.w / 2 + a.d * 8, 4, { cls: "sl-note", up, ms: 1600, dx: a.d * 6 });
    await $(C.wait(600));
  }
  M.forEach((a) => C.pose(a, F.stand));
}
// The tray (R: round()) goes forward along the line from hand to hand, each
// one turning to take it from the one behind; whoever has no bun yet takes
// one, and the date counts it at once. Lucia takes the last and the empty
// tray is put away.
async function passTray(X, M, R) {
  const { C, S, D, at } = X, n = M.length, carrier = M[n - 1], takes = new Set(R.takes);
  let left = R.tray, k = n - R.tray, tray = carrier.el.querySelector('[data-look="tray"]');
  const hands = (a) => onActor(a, [a.w / 2, TRAY_Y[a.kind] + S.tray.h]);
  const take = async (a) => {
    await $(C.wait(500));
    giveBun(X, a);
    setFrame(tray, S.tray, --left);
    diaryMark(D, "served", ++k >= n ? true : k);
    await $(C.wait(500));
  };
  if (takes.has(n - 1)) await take(carrier);
  let from = carrier;
  for (let i = n - 2; i >= 0; i--) {
    const to = M[i];
    C.pose(to, F.stand, -at.dir);
    from.el.querySelectorAll('[data-look="tray"]').forEach((e) => e.remove());
    await $(C.toss(S.tray, left, hands(from), hands(to), 0, 900, { attrs: 'data-k="passing"' }));
    tray = holdTray(X, to, left);
    if (takes.has(i)) await take(to); else await $(C.wait(300));
    C.pose(to, F.stand, at.dir);
    from = to;
  }
  await $(C.move(tray, [{ opacity: 1 }, { opacity: 0 }], 400));
  tray.remove();
  X.tray = false;
}
// The procession: out of the doorway one after another, Lucia first, to
// their places beside the room; they sing (in the morning the buns go
// round), then go on off the card's end.
async function procession(X) {
  const { C, P, at, leg } = X, kinds = company(at.n);
  const morning = P.scene === "sing";
  // the carrier is an attendant: with her candle until the morning's tray
  const M = kinds.map((k) => figure(X, k === "carrier" && !morning ? "att" : k));
  M.forEach((a) => { a.el.style.opacity = 0; });
  // the morning goes on from the buns the date has seen taken
  const R = morning ? round(M.length, P.served) : null;
  X.tray = !!(R && R.tray);
  if (R) {
    for (const i of R.held) giveBun(X, M[i]);
    if (R.tray) holdTray(X, M[M.length - 1], R.tray);
  }
  await $(C.wait(300));
  X.door(true);
  await $(C.wait(500));
  await Promise.all(M.map(async (a, i) => {
    await $(C.wait(i * 1200));
    await routeStepIn({ C, L: leg }, a, at.door, at.dir, 300, leg.y, F.stand);
    await $(C.walk(a, leg, at.stops[i]));
    C.pose(a, F.stand, at.dir);
  }));
  X.door(false);
  await song(X, M, morning ? 3600 : 6600);
  if (X.tray) { await passTray(X, M, R); await song(X, M, 2400); }
  await Promise.all(M.map(async (a) => {
    await $(C.walk(a, leg, at.end));
    await $(routeStepOut({ C, L: leg }, a, at.dir, 0));
  }));
}
// The grown-up beside the table: in the small hours she steps up to the
// table's end, sets the askew plate straight once, steps back, looks out of
// the window and sits; later she sits, gets up, looks out and sits down again.
async function grownup(X) {
  const { C, P, at, leg, D } = X, a = figure(X, "grownup"), x = at.edge + at.dir * BESIDE, face = -at.dir;
  a.el.style.opacity = 0;
  const look = async (ms) => { C.pose(a, F.stand, face); await $(C.wait(ms)); };
  if (P.scene === "set" && !P.laid) {
    await routeStepIn({ C, L: leg }, a, x + at.dir * 40, face, 450, leg.y, F.stand);
    await $(C.walk(a, leg, at.edge + at.dir * REACH));
    C.pose(a, 6, face);
    await $(C.wait(700));
    X.room({ askew: false });
    diaryMark(D, "laid");
    await $(C.wait(700));
    await $(C.walk(a, leg, x));
    await look(4000);
    C.pose(a, 7, face);
    await $(C.wait(9000));
  } else {
    await routeStepIn({ C, L: leg }, a, x, face, 450, leg.y, 7);
    await $(C.wait(5000));
    await look(3500);
    if (P.cell === 4) { nod(X.run, a); await $(C.wait(900)); }
    C.pose(a, 7, face);
    await $(C.wait(7000));
  }
  await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 500));
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.sl || (run.sl = { seq: 0, el: null, d: null }), D = diaryOf(run, "slDate");
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), look = LOOKS.of(ctx, { indoor: true }), pref = st.seq++ % 2 ? -1 : 1;
  const c = cardFor(run, st);
  let box = null, stage = null;
  if (c) {
    if (st.el !== c.el && propLive(st.d)) { DECOR.remove(st.d); st.d = null; }
    st.el = c.el;
    if (!propLive(st.d)) st.d = run.decorate(roomSpec(run, S, st, roomData(P, pref)));
    for (let i = 0; i < 10 && !firstBox(st.d); i++) if (!(await run.sleep(100))) return;
    box = firstBox(st.d);
  } else if (propLive(st.d)) { DECOR.remove(st.d); st.d = null; }
  const lo = box ? c.l : 0, hi = box ? c.r : innerWidth;
  const bx = box ? box.x : innerWidth < 600 ? 4 : Math.round(innerWidth / 2 - BOX_W / 2);
  const at = layout(lo, hi, bx, BOX_W, pref);
  const leg = box ? { c, x0: lo, x1: hi, y: c.top - (c.cap ? 2 : 0) } : { c: null, x0: lo, x1: hi, y: innerHeight - 2 };
  const data = roomData(P, at.dir);
  let setRoom;
  if (box) {
    propSet(run, st.d, data, false);
    setRoom = (patch) => propSet(run, st.d, patch, false);
  } else {
    stage = document.createElement("div");
    stage.dataset.sfRoom = "";
    stage.dataset.sfFixed = "";
    stage.style.cssText = `position:absolute;left:${bx}px;top:${innerHeight - BOX_H}px;width:${BOX_W}px;height:${BOX_H}px`;
    stage.innerHTML = roomHtml(S, data);
    run.stage.appendChild(stage);
    alive(run, S, stage, data);
    run.fx(stage, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    setRoom = (patch) => { stage.innerHTML = roomHtml(S, Object.assign(data, patch)); alive(run, S, stage, data); };
  }
  try {
    await castPass(run, { legs: box ? [leg] : null, stand: F.stand }, async (C) => {
      const X = { run, S, C, P, D, at, leg, look, room: setRoom, door: (open) => setRoom({ open }) };
      await (P.table ? grownup(X) : procession(X));
    });
  } finally {
    if (stage) {
      const a = run.dead ? null : run.fx(stage, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }), gone = () => stage.remove();
      if (a && a.finished) a.finished.then(gone, gone); else gone();
    }
  }
  await run.sleep(P.table ? 300 : 1500);
}

defineSeason({
  id: "st-lucia-day-us",
  name: "St. Lucia Day",
  aka: ["Santa Lucia"],
  since: "0.3.4",
  cultures: ["usa"],
  region: "Swedish American communities",
  date: DATE.fixed(12, 13),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "Lucia", select: '[data-sf-actor="lucia"]' },
    decor: { name: "the room", id: "room", min: 1 },
  },
  internals: { ART, sprites, F, SCENE, PLATES, FAMILIES, COMPANY, HOLD, TRAY_Y, ASKEW, BOX_W, BOX_H, GAP, CLEAR, BESIDE, REACH, MIN_CARD, plan, layout, company, round, roomData, LUCIA, ATT, CARRIER, STAR, ADULT },
});
} // end of the show's own code
}
