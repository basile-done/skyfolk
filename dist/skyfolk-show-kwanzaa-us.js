// Skyfolk 0.3.4, show file "kwanzaa-us": built from src/seasons/kwanzaa-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "kwanzaa-us";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankCost, boxesOf, byTop, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, hopOut, lazyArt, nod, onCardEl, out, ownCard, pen, puff, px, shown, snowTop, spotNeed, steadyGlowHtml, tint, wearFrame } = K;
{ // the show's own code
// kwanzaa-us: Kwanzaa in the United States, 26 December to 1 January (a family at its table of mat, corn, fruit, cup and seven candles; each evening a child lights one more candle; on 31 December a feast with a drum, a poem and a story; on 1 January the children's gifts)
//
// One low table on one card: a plain indigo cloth, a straw mat, ears of
// corn, a bowl of fruit, a cup, parcels under it and the kinara, seven
// candles in one row (three red, one black, three green). The black candle
// is lit first; each evening adds one, red (left) and green (right) in
// turn from the centre outwards, so evening n shows n flames (the
// research's order, which no reader has confirmed yet).
// The flames are steady pictures with a still glow, faded in once.
//
// The story, by date and time of day (plan() decides; the unit tests pin it):
//   the small hours: "quiet", a grown-up at the table, candles unlit.
//   26-30 December: dawn and morning "lay" (an ear of corn for the mat),
//     afternoon "crops" (fruit), dusk and evening "light".
//   31 December: dawn and morning "lay", afternoon "ready" (the drum and
//     the dishes carried in), dusk "light", evening "feast" (lighting, drum, poem, story).
//   1 January: dawn "lay", morning "gifts", afternoon "enjoy", dusk and
//     evening "light".
// The date remembers the flames shown (lit), the parcels handed over
// (given), what was added to the table (corn, fruit), the drum carried in
// (drum), the dishes set (bowls), the feast seen (feast) and its beats begun
// (turn). The dishes of the feast steam below
// the warm band. Weather: the shared looks on the way to
// the table; at the table the family is indoors.

// ---- art
const KW_PAL = {
  ...PAL,
  1: "#8a5636", 2: "#6b4028", 3: "#2a1c16", 4: "#b9b4ae", 5: "#160d09", // two skins, hair, grey hair, eyes
  6: "#d2a02a", 7: "#2f8a86", 8: "#7b3f6e", 9: "#c46a2c", // mustard, teal, plum, rust orange
  B: "#8b5a2e", D: "#5c3a1e", T: "#d9b875", S: "#a8853f", // wood, its shade, straw, its stripes
  I: "#3b4a86", J: "#2c3766", // the indigo cloth
  R: "#c8302c", K: "#17141a", H: "#77707f", G: "#2f8f43", // the candles
  Y: "#f2c443", Z: "#b98a1c", L: "#d8d29a", O: "#e8862a", P: "#7a4a9a", // corn, kernels, husk, orange, grapes
  C: "#c99a3a", M: "#efe3c4", N: "#c9b68c", // the cup, cream, its shade
  f: "#ffd54a", q: "#ff8f2e", // a flame and its tip
  X: "#d8a13c", U: "#3f6fb5", // parcels
};

// Grown-ups 12 x 18, facing right: H hair, S skin, E eye, C top, L trousers,
// F shoes. Frames: walk 0-3, jump 4, stand 5, reach 6, sit 7, cheer 8,
// drum 9 (a hand up and out, on the drum's skin).
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHSSSSS..", "...HSSSESS..", "...HHSSSS...", ".....SS.....", "...CCCCCC...",
  "..CCCCCCCC..", "..CCCCCCCC..", "..SCCCCCCS..", "...CCCCCC...", "...CCCCCC...", "...LLLLLL...",
];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".LL......LL.", ".FF......FFF"],
  ["....LLLL....", "....LLL.....", "....LL......", "....LL......", "....FFF....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..LL.....LL.", "..FF.....FFF"],
  ["....LLLL....", ".....LL.....", ".....LL.....", ".....LL.....", ".....FFF...."],
  ["..LL...LL...", ".LL.....LL..", ".FF......FF.", "............", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..FFF..FFF.."],
];
const AD_ARMS = [{}, { 9: ".SCCCCCC.S.." }, {}, { 9: ".SCCCCCC.S.." }, { 6: ".S.CCCCCC.S.", 9: "...CCCCCC..." }];
const AD_SIT = [
  "............", "............", "............", "............",
  ...AD_TOP.slice(0, 9), "..SCCCCCCSS.", "...CCCCCC...", "...LLLLLLLL.", "...LLLLLLLL.", "........FFF.",
];
const adult = (top) => [
  ...[0, 1, 2, 3, 4].map((i) => [...fr(top, AD_ARMS[i]), ...AD_LEGS[i]]),
  [...top, ...AD_LEGS[5]],
  [...fr(top, { 7: "..CCCCCCCCSS", 9: "..SCCCCCC..." }), ...AD_LEGS[5]],
  [...AD_SIT.slice(0, 4), ...top.slice(0, 9), ...AD_SIT.slice(13)],
  [...fr(top, { 4: ".S.HHSSSS.S.", 5: ".C...SS...C.", 6: ".CCCCCCCCCC.", 9: "...CCCCCC..." }), ...AD_LEGS[5]],
  [...fr(top, { 5: ".....SS...SS", 6: "...CCCCCCCC.", 9: "..SCCCCCC..." }), ...AD_LEGS[5]],
];
const ADULT = adult(AD_TOP);
// The grandmother: grey hair in a bun, a long skirt over the legs.
// A blouse and a plain skirt in another colour, not one garment.
const ELDER = adult(fr(AD_TOP, { 0: ".HH.HHHH....", 1: ".HHHHHHHH...", 12: "...CCCCCC..." })).map((f, i) =>
  (i === 7 || i === 4 ? f : fr(f, { 13: "..LLLLLLLL..", 14: "..LLLLLLLL..", 15: "..LLLLLLLL.." })));
// Children 10 x 14, the same frames.
const KID_TOP = ["..........", "...HHHH...", "..HHHHHH..", "..HHSSSS..", "..HSSSESS.", "...SSSS...", "..CCCCCC..", "..CCCCCC..", ".SCCCCCCS.", "...LLLL..."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".LL....LL.", ".FF....FFF"], ["...LLL....", "...LL.....", "...LL.....", "...FFF...."],
  ["..LL..LL..", "..LL...LL.", "..LL...LL.", "..FF...FFF"], ["...LLL....", "....LL....", "....LL....", "....FFF..."],
  [".LL...LL..", ".FF....FF.", "..........", ".........."], ["..LL..LL..", "..LL..LL..", "..LL..LL..", ".FFF..FFF."],
];
const KID_ARMS = [{}, { 8: "..CCCCCCS." }, {}, { 8: "..CCCCCCS." }, { 6: "S.CCCCCC.S", 8: "..CCCCCC.." }];
const kid = (top) => [
  ...[0, 1, 2, 3, 4].map((i) => [...fr(top, KID_ARMS[i]), ...KID_LEGS[i]]),
  [...top, ...KID_LEGS[5]],
  [...fr(top, { 6: "..CCCCCCSS", 8: ".SCCCCCC.." }), ...KID_LEGS[5]],
  ["..........", "..........", "..........", ...top.slice(0, 9), "..LLLLLLL.", ".......FF."],
  [...fr(top, { 5: "S..SSSS..S", 6: ".SCCCCCCS.", 8: "..CCCCCC.." }), ...KID_LEGS[5]],
];
const KID = kid(KID_TOP);
// a girl's two puffs of hair
const GIRL_KID = kid(fr(KID_TOP, { 0: "..HH..HH..", 1: "..HHHHHH.." }));
const F = { jump: 4, stand: 5, reach: 6, sit: 7, cheer: 8 };
// the grown-ups' drumming frame, and how much nearer than the others the
// drummer stands to the drum, so that the hand lands on it
const DRUMMING = 9, DRUM_REACH = 14;
// each one's body and colours (H hair, S skin, E eyes, C top, L legs, F shoes)
const FAMILY = [
  { name: "mother", body: ADULT, look: { H: "3", S: "1", E: "5", C: "8", L: "u", F: "a" } },
  { name: "father", body: ADULT, look: { H: "3", S: "2", E: "5", C: "7", L: "a", F: "D" } },
  { name: "grandmother", body: ELDER, look: { H: "4", S: "2", E: "5", C: "6", L: "8", F: "a" } },
  { name: "girl", body: GIRL_KID, look: { H: "3", S: "1", E: "5", C: "6", L: "7", F: "a" } },
  { name: "boy", body: KID, look: { H: "3", S: "2", E: "5", C: "9", L: "u", F: "a" } },
];
const PEOPLE = Object.fromEntries(FAMILY.map((p) => [p.name, tint(p.body, p.look)]));
// sunglasses over the eyes of every frame (on the ringed sheet's grid)
const shadesOf = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2), [P] = pen(g);
  f.forEach((row, y) => { const x = row.indexOf("5"); if (x >= 0) { P(x, y + 1, "k"); P(x + 1, y + 1, "k"); P(x + 2, y + 1, "k"); } });
  return g.map((r) => r.join(""));
});

// The table, 46 x 28: the kinara's bar in the middle of the mat, corn to the
// left, the cup and the fruit to the right, the cloth and the legs.
const TW = 46, TH = 28, HOLD = 13, CANDLE_Y = 6, PITCH = 3;
function table() {
  const g = grid(TW, TH), [P, H, V] = pen(g);
  // the kinara's bar
  H(HOLD - 1, HOLD + 20, 14, "B"); H(HOLD - 1, HOLD + 20, 15, "D"); H(HOLD, HOLD + 19, 16, "B");
  // two ears of corn with their husks
  for (const [x, y] of [[2, 12], [3, 15]]) { H(x, x + 6, y - 1, "Y"); H(x, x + 7, y, "Y"); H(x + 1, x + 7, y + 1, "Y"); P(x + 2, y, "Z"); P(x + 4, y, "Z"); P(x + 3, y + 1, "Z"); P(x + 6, y + 1, "Z"); P(x - 1, y - 1, "L"); P(x - 1, y, "L"); P(x - 2, y - 2, "L"); P(x, y + 1, "L"); }
  // the cup: bowl, stem, foot
  H(34, 37, 11, "C"); H(34, 37, 12, "C"); H(35, 36, 13, "C"); V(35, 14, 15, "C"); V(36, 14, 15, "C"); H(34, 37, 16, "C");
  // the fruit in its bowl
  for (const [x, y, c] of [[39, 12, "O"], [42, 11, "Y"], [41, 13, "P"]]) { H(x, x + 1, y, c); H(x, x + 1, y + 1, c); }
  H(38, 45, 14, "D"); H(39, 44, 15, "B"); H(40, 43, 16, "B");
  // the straw mat, its ends frayed
  for (let x = 1; x < TW - 1; x++) { P(x, 17, x % 4 === 0 ? "S" : "T"); P(x, 18, x % 4 === 2 ? "S" : "T"); }
  P(0, 17, "S"); P(TW - 1, 18, "S");
  // the cloth and the legs
  H(1, TW - 2, 19, "I"); H(1, TW - 2, 20, "I"); H(2, TW - 3, 21, "J");
  for (let y = 22; y < TH; y++) { H(3, 4, y, "D"); H(TW - 5, TW - 4, y, "D"); }
  return g.map((r) => r.join(""));
}
// Candle frames 0-2 full (red, black, green), 3-5 burnt: 1 shorter, a dark wick.
const CANDLE = [false, true].flatMap((burnt) => ["R", "K", "G"].map((c) => {
  const body = c === "K" ? "KH" : c + c;
  return burnt ? ["..", "k.", ...Array(6).fill(body)] : ["k.", ...Array(7).fill(body)];
}));
const FLAME = [[".q", "qq", "qf", "ff"]];
const CORN = [["L..YYY..", ".LYZYZY.", "L.YYZYY."]];
const FRUIT = [[".OO.", "OOOO", ".OO."]];
const BOWL = [["MMOOMMM", "DDDDDDD", ".BBBBB."]];
const PARCEL = [["..aa..", "XXaXXX", "aaaaaa", "XXaXXX", "XXaXXX"], ["..aa..", "UUaUUU", "aaaaaa", "UUaUUU", "UUaUUU"]];
const TOY = [["..DD....", "..DBB...", "BBBBBBB.", "BBBBBBBD", ".D....D.", "DMD..DMD", ".D....D."]];
const PAPER = [["MMMMMM", "MMMMMM", "MMMMMM", "MMMMMM", "MMMMMM", "NNNNNN", "......"]];
const DRUM = [[
  "..MMMMMM..", ".MMMMMMMN.", ".NMMMMMNN.", "DDNNNNNNDD", "BMBBBBBBMB", "BBMBBBBMBB", ".BBMBBMBB.", "..BBMMBB..", "..BBBBBB..",
  "...BBBB...", "...DDDD...", "...BBBB...", "..BBBBBB..", "..DDDDDD..",
]];

const art = (frames, o) => ({ frames, pal: KW_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k, art(f)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k + "Snow", art(snowTop(f, { rel: true }), { ring: false })])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k + "Shades", art(shadesOf(f), { ring: false })])),
  table: art([table()]), candle: art(CANDLE, { ring: false }), flame: art(FLAME, { ring: false }),
  corn: art(CORN), fruit: art(FRUIT), bowl: art(BOWL), parcel: art(PARCEL), toy: art(TOY), paper: art(PAPER), drum: art(DRUM),
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
// places left to right: red red red black green green green; ORDER is the
// order of lighting, the first n of it on evening n
const COLOURS = [0, 0, 0, 1, 2, 2, 2], ORDER = [3, 2, 4, 1, 5, 0, 6];
const dayOf = (ctx) => Math.max(0, Math.min(6, ctx.dayIndex | 0));
function plan(ctx, st = {}) {
  const c = cell(ctx), k = dayOf(ctx), eve = c >= 4;
  const scene = c === 0 ? "quiet"
    : eve ? (k === 5 && c === 5 ? "feast" : "light")
      : k === 6 ? (c === 1 ? "lay" : c === 2 ? "gifts" : "enjoy")
        : c < 3 ? "lay" : k === 5 ? "ready" : "crops";
  const given = Math.min(2, st.given || 0);
  return {
    scene, day: k, target: k + 1,
    lit: eve ? Math.min(k + 1, st.lit || 0) : 0,
    parcels: k < 6 || scene === "quiet" || scene === "lay" ? 2 : scene === "gifts" ? 2 - given : 0,
    given: scene === "gifts" ? given : 0,
    corn: c >= 3 || !!st.corn, fruit: c >= 4 || !!st.fruit,
    drum: (k === 5 && (c >= 4 || (c === 3 && !!st.drum))) || (k === 6 && c === 0),
    bowls: k === 5 && (c >= 4 || (c === 3 && !!st.bowls)),
    toys: k === 6 && (c >= 3 || (scene === "gifts" && given >= 2)),
  };
}
// Who comes, in the order they are given a place (a narrow card drops the last).
function castOf(P, seq = 0) {
  const kids = seq % 2 ? ["boy", "girl"] : ["girl", "boy"];
  return {
    quiet: ["mother"], lay: ["mother", kids[0]], crops: ["girl", "grandmother", "boy"], ready: ["father", "mother", kids[0]],
    light: [kids[0], "mother", "grandmother", kids[1], "father"], feast: [kids[0], "father", "mother", "grandmother", kids[1]],
    gifts: ["girl", "mother", "boy", "grandmother"], enjoy: ["girl", "grandmother", "boy"],
  }[P.scene];
}
// The places beside what stands on the card. list: [{ name, w }]; block
// { l, r }: the table (and drum) on the card; card { l, r }; first: the side
// (-1 left, 1 right) of the first; want: { name: side }. Each takes the next
// free place outwards on its side, else on the other; with no room, none.
// → { name: { x, side } }
const GAP = 4;
function places(list, block, card, first = -1, want = {}) {
  const edge = { "-1": block.l, 1: block.r }, out = {};
  list.forEach(({ name, w }, i) => {
    const pref = want[name] || (i % 2 ? -first : first);
    for (const s of [pref, -pref]) {
      const far = edge[s] + s * (GAP + w);
      if (s < 0 ? far < card.l : far > card.r) continue;
      out[name] = { x: edge[s] + s * (GAP + w / 2), side: s };
      edge[s] = far;
      return;
    }
  });
  return out;
}

// ---- what stands: the table (and the drum), on a card or along the bottom
const px2 = (x, y) => ({ x: (x + 1) * 2, y: (y + 1) * 2 }); // table art → px in its box
const candleAt = (i) => px2(HOLD + i * PITCH, CANDLE_Y);
const wickOf = (i, short) => { const p = candleAt(i); return { x: p.x + 2, y: p.y + (short ? 2 : 0) }; };
const shortened = (i, day) => ORDER.indexOf(i) < day;
function flameHtml(S, i, day, ctx) {
  const w = wickOf(i, shortened(i, day));
  return `<div data-flame="${i}" style="position:absolute;left:0;top:0">${steadyGlowHtml(ctx.phase === "night" ? 26 : 18, w.x - 1, w.y - 3, { opacity: 0.34 })}${frameHtml(S.flame, 0, w.x - 2, w.y - 7)}</div>`;
}
const BOWL_AT = [{ x: 12, y: 30 }, { x: 62, y: 30 }]; // the feast's dishes, standing on the mat
function extraHtml(S, key) {
  const at = (sp, x, y, f = 0) => frameHtml(sp, f, x, y, { attrs: `data-extra="${key}"` });
  if (key === "corn") return at(S.corn, 2, 16);
  if (key === "fruit") return at(S.fruit, 78, 14);
  if (key === "drum") return at(S.drum, S.table.w, S.table.h - S.drum.h);
  if (key === "bowls") return BOWL_AT.map((p) => at(S.bowl, p.x, p.y)).join("");
  return "";
}
const PARCEL_AT = [{ x: 18, y: 46 }, { x: 62, y: 46 }]; // under the table
function tableHtml(S, D, ctx) {
  let h = frameHtml(S.table, 0, 0, 0);
  for (let i = 0; i < 7; i++) {
    const p = candleAt(i);
    h += frameHtml(S.candle, COLOURS[i] + (shortened(i, D.day) ? 3 : 0), p.x, p.y, { attrs: `data-candle="${i}"` });
  }
  for (const i of ORDER.slice(0, D.lit)) h += flameHtml(S, i, D.day, ctx);
  for (const key of ["corn", "fruit", "bowls", "drum"]) if (D[key]) h += extraHtml(S, key);
  // the second parcel is the first to go
  for (let n = 0; n < D.parcels; n++) h += frameHtml(S.parcel, n, PARCEL_AT[n].x, PARCEL_AT[n].y, { attrs: `data-parcel="${n}"` });
  return h;
}
const hostsOf = (X) => (X.fixed ? [X.fixed] : boxesOf(X.W.table).map((b) => b.el));
// add to what stands, with a fade, and keep it for the redraws
// (fade false: what lands there from the air, shown before the one in the air goes)
function addTo(X, html, sel, fade = true) {
  for (const el of hostsOf(X)) {
    el.insertAdjacentHTML("beforeend", html);
    if (fade) for (const n of sel ? el.querySelectorAll(sel) : [el.lastElementChild]) X.run.fx(n, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-in" });
  }
}
function setData(X, k, v) {
  const d = X.fixed ? null : X.W.table;
  if (d && !d.dead) d.data[k] = v;
  X.data[k] = v;
}
function lightOne(X, i) {
  addTo(X, flameHtml(X.S, i, X.P.day, X.ctx), `[data-flame="${i}"]`);
  setData(X, "lit", ORDER.indexOf(i) + 1);
}
function addExtra(X, key, fade) {
  if (X.data[key]) return;
  setData(X, key, true);
  addTo(X, extraHtml(X.S, key), `[data-extra="${key}"]`, fade);
}
function takeParcel(X, n) {
  setData(X, "parcels", n);
  for (const el of hostsOf(X)) for (const p of el.querySelectorAll(`[data-parcel="${n}"]`)) p.remove();
}

// The table's card, kept for the window: wide enough for the family when
// there is one, else for the table with a child and a grown-up. On 31
// December, and whenever the drum stands there, the box is wider, the drum's
// place at its right end. ROOM px stay free at each end of a card that has
// them, so there is a place beside both.
const NEED = 170, WIDE = 250, ROOM = 36;
const widthOf = (S, P) => S.table.w + (P.day === 5 || P.drum ? S.drum.w : 0);
// Of the cards at least need px wide (never the weather card), the one with
// the least drawn above it where the table (w px) and the family would stand;
// the topmost of those as good.
function cardFor(run, need, w) {
  const own = ownCard(run), spot = spotNeed({ w: w + 2 * ROOM, up: 44 });
  const fit = byTop(DECOR.forDecor(run.owner), (c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75);
  const cost = (c) => +blankCost(c, spot) || 0;
  return fit.reduce((best, c) => (!best || cost(c) < cost(best) ? c : best), null);
}
function stand(run, S, P, data) {
  const H = run.kw, w = widthOf(S, P);
  // one row of cards under the strip (stand-ins): the family cannot stand on
  // them, so the table goes along the bottom edge with them, never on a card
  if (DECOR.forDecor(run.owner).standIn) { if (H.table && !H.table.dead) DECOR.retire(H.table); H.table = null; return null; }
  if (H.table && !H.table.dead && firstBox(H.table) && H.w === w) {
    // the date's state (a new date, another hour): redraw only what changed
    if (Object.keys(data).some((k) => H.table.data[k] !== data[k])) { Object.assign(H.table.data, data); DECOR.redraw(H.table); }
    return H;
  }
  if (H.table && !H.table.dead) DECOR.retire(H.table);
  H.table = null;
  const card = cardFor(run, w + WIDE - S.table.w, w) || cardFor(run, w + NEED - S.table.w, w);
  if (!card) return null;
  H.el = card.el;
  H.w = w;
  H.table = run.decorate({
    id: "table", zone: "centre-top", w, h: S.table.h, inset: card.width >= w + 2 * ROOM ? ROOM : 4, sink: 2, pick: onCardEl(H.el), grow: fadeIn, leave: fadeOut, data: { ...data },
    draw: (box) => { box.el.innerHTML = tableHtml(S, box.data, run.ctx()); },
  });
  return H;
}
// Along the bottom edge (no card can take the table): the same table, fixed,
// kept for the window like the card's (redrawn in place when the date's state
// changes) and faded out when the window ends.
function fadeGone(run, el, ms = 600) {
  const a = run.fx(el, [{ opacity: +getComputedStyle(el).opacity }, { opacity: 0 }], { duration: ms, fill: "forwards" });
  return a.finished.then(() => el.remove(), () => el.remove());
}
function fixedTable(X) {
  const { run, S, W: H } = X, w = widthOf(S, X.P);
  let el = H.fixed;
  if (el && (!el.isConnected || H.fixedW !== w)) { fadeGone(run, el); el = null; }
  if (!el) {
    el = document.createElement("div");
    el.dataset.sfActor = "table";
    el.dataset.sfFixed = "";
    el.innerHTML = tableHtml(S, X.data, X.ctx);
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    H.fixed = el;
    H.fixedW = w;
    if (!H.fixedEnd) { H.fixedEnd = true; run.atEnd(() => H.fixed && fadeGone(run, H.fixed)); }
  } else if (Object.keys(X.data).some((k) => H.fixedData[k] !== X.data[k])) el.innerHTML = tableHtml(S, X.data, X.ctx);
  el.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${S.table.h}px;transform:translate(${Math.round((innerWidth - w) / 2)}px,${Math.round(innerHeight - S.table.h)}px)`;
  H.fixedData = X.data; // what it shows now: lightOne and the rest write into it
  X.fixed = el;
}

// ---- the family
const WALK = 60;
function person(X, name) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1, kidly = name === "girl" || name === "boy";
  const dress = (el) => LOOKS.dress(run, el, look, {
    umbrella: kidly ? [-5, -12] : [-3, -12], strips: { snow: S[name + "Snow"], shades: S[name + "Shades"] }, glow: 56, mouth: kidly ? [6, 9] : [8, 9],
  });
  return C.actor(S[name], name, { speed: WALK * k, cycle: 480 / k, dress });
}
// Everyone to their place: on the side the scene comes from, along the card
// from its end, the one who goes farthest first; on the other side down
// onto the place. Nobody crosses the table. At a table on a card they are
// indoors.
async function arrive(X) {
  const { C, L, M, spot, side } = X, names = Object.keys(spot);
  const queue = (s) => names.filter((n) => spot[n].side === s).sort((a, b) => s * (spot[a].x - spot[b].x));
  const one = async (name, delay, walk) => {
    if (!(await C.wait(delay))) return false;
    const a = M[name] = person(X, name), p = spot[name];
    const edge = L ? (p.side < 0 ? Math.min(p.x, X.card.l + a.w / 2) : Math.max(p.x, X.card.r - a.w / 2)) : p.side < 0 ? -a.w : innerWidth + a.w;
    if (L) { if (!(await C.drop(a, L, walk ? edge : p.x, -p.side))) return false; } else C.place(a, walk ? edge : p.x, X.y, -p.side);
    if (walk && !(await C.walk(a, L, p.x))) return false;
    C.pose(a, F.stand, -p.side);
    if (L) LOOKS.inside(a.el); // along the bottom edge they stay out of doors
    return true;
  };
  const near = queue(side).map((n, i) => one(n, i * 800, true));
  const far = queue(-side).map((n, i) => one(n, i * 500, !L));
  return (await Promise.all([...near, ...far])).every(Boolean);
}
// where the hands are (viewport px), and a picture held in them
const handOf = (a, d = a.d) => ({ x: a.x + d * (a.w / 2 - 3), y: a.y - a.h + 2 + Math.round(a.h * 0.55) });
const inHands = (a, sp, f = 0, look = "prop") => wearFrame(a.el, sp, a.w - 4 - Math.round(sp.w / 2), Math.round(a.h * 0.55 - sp.h / 2), look, f);
// a thing taken up fades in (inHands alone: it lands there from the air)
const hold = (run, a, sp, f, look) => run.fx(inHands(a, sp, f, look), [{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-in" });
const letGo = (a, look = "prop") => a && a.el.querySelectorAll(`[data-look="${look}"]`).forEach((n) => n.remove());
const putAway = (run, a, look = "prop") => a && a.el.querySelectorAll(`[data-look="${look}"]`).forEach((n) => fadeGone(run, n, 500));
const tableBox = (X) => (X.fixed ? X.fixed : hostsOf(X)[0]).getBoundingClientRect();
const onTable = (X, x, y) => { const r = tableBox(X); return { x: r.left + x, y: r.top + y }; };
const NOD = { duration: 500, iterations: 2 }; // two nods (the toolkit's nod)

// The taper: one long thin rod from the child's hand, its tip lit the whole
// time; between candles it turns and draws out from wick to wick, and at the
// end it fades out.
function taperAim(X, a, i) {
  const h = handOf(a), r = tableBox(X), w = wickOf(i, shortened(i, X.P.day));
  const hx = Math.round(h.x - r.left), hy = Math.round(h.y - r.top), dx = w.x - hx, dy = w.y - 3 - hy;
  return { hx, hy, len: Math.round(Math.hypot(dx, dy)), deg: +((Math.atan2(dy, dx) * 180) / Math.PI).toFixed(2) };
}
// the transforms of the taper, its rod and its tip
const taperTf = (t) => [`translate(0px,0px) rotate(${t.deg}deg)`, `translate(0px,0px) scaleX(${t.len})`, `translate(${t.len}px,0px)`];
function taperHtml(t) {
  const [o, r, p] = taperTf(t);
  return `<div data-taper style="position:absolute;left:${t.hx}px;top:${t.hy}px;width:0;height:0;transform:${o}">`
    + `<div style="position:absolute;left:0;top:-1px;width:1px;height:2px;background:#b98a1c;transform-origin:0 50%;transform:${r}"></div>`
    + `<div style="position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:#ffb12e;transform:${p}"></div></div>`;
}
const TURN_MS = 450;
function turnTaper(X, from, to) {
  const a = taperTf(from), b = taperTf(to), o = { duration: TURN_MS, easing: "ease-in-out", fill: "forwards" };
  for (const el of hostsOf(X)) for (const t of el.querySelectorAll("[data-taper]")) {
    [t, t.children[0], t.children[1]].forEach((n, k) => { n.style.transform = b[k]; X.run.fx(n, [{ transform: a[k] }, { transform: b[k] }], o); });
  }
}
function dropTaper(X, ms = 600) {
  for (const el of hostsOf(X)) for (const t of el.querySelectorAll("[data-taper]")) if (!t.dataset.going) { t.dataset.going = ""; fadeGone(X.run, t, ms); }
}
// The child lights the day's candles, one by one, with the taper.
async function lightUp(X, name) {
  const { C, M, P, D } = X, a = M[name];
  if (D.st.lit >= P.target) return true;
  if (!a) return false;
  C.pose(a, F.reach);
  let aim = null;
  for (let n = Math.min(P.target, D.st.lit || 0); n < P.target; n++) {
    const i = ORDER[n], next = taperAim(X, a, i);
    if (aim) turnTaper(X, aim, next); else addTo(X, taperHtml(next), "[data-taper]");
    aim = next;
    if (!(await C.wait(n ? 650 : 1400))) return false;
    lightOne(X, i);
    diaryMark(D, "lit", n + 1);
    if (!(await C.wait(n ? 450 : 900))) return false;
  }
  dropTaper(X);
  if (!(await C.wait(600))) return false;
  C.pose(a, F.stand);
  return true;
}
// Grown-up and child turn to each other and nod; the grandmother sits.
async function talk(X) {
  const { C, M, spot } = X;
  if (M.grandmother) C.pose(M.grandmother, F.sit);
  const list = Object.values(M), first = list[0], other = list[1];
  if (other) {
    C.pose(first, F.stand, Math.sign(other.x - first.x));
    C.pose(other, other === M.grandmother ? F.sit : F.stand, Math.sign(first.x - other.x));
  }
  for (let i = 0; i < 4; i++) {
    for (const a of i % 2 && other ? [other] : [first]) nod(X.run, a, NOD);
    if (!(await C.wait(1600))) return false;
  }
  for (const name of Object.keys(spot)) if (M[name]) nod(X.run, M[name], NOD);
  return C.wait(2200);
}
async function drumBeat(X) {
  const { C, M, run, ctx } = X, dad = M.father, hot = ctx.band === "warm" || ctx.band === "hot", dancer = M[X.cast[0]] && M[X.cast[4]] ? M[X.cast[4]] : M[X.cast[0]];
  for (let i = 0; i < 20; i++) {
    if (dad) C.pose(dad, i % 2 ? (X.spot.father.side > 0 ? DRUMMING : F.reach) : F.stand);
    if (dancer && i % 2 === 0) C.pose(dancer, i % 4 ? F.cheer : F.stand, i % 8 < 4 ? 1 : -1);
    if (!hot && i % 4 === 0) for (const x of [19, 69]) { const p = onTable(X, x, 28); puff(run, p.x, p.y, { n: 2, spread: 8, colour: "#f2efe8", ms: 900 }); } // the dishes steam
    if (!(await C.wait(320))) return false;
  }
  if (dancer) C.pose(dancer, F.stand);
  if (dad) C.pose(dad, F.stand);
  return true;
}
async function poemBeat(X) {
  const { C, M, S } = X, a = M.mother || M[X.cast[0]];
  C.pose(a, F.reach);
  hold(X.run, a, S.paper, 0, "paper");
  for (let i = 0; i < 4; i++) { nod(X.run, a, NOD); if (!(await C.wait(1100))) return false; }
  putAway(X.run, a, "paper");
  if (!(await C.wait(500))) return false;
  C.pose(a, F.stand);
  return true;
}
async function storyBeat(X) {
  const { C, M } = X, g = M.grandmother || M.mother || M[X.cast[0]];
  C.pose(g, F.sit);
  for (const n of ["girl", "boy"]) if (M[n] && M[n] !== g) C.pose(M[n], F.sit, Math.sign(g.x - M[n].x) || M[n].d);
  for (let i = 0; i < 4; i++) { nod(X.run, g, NOD); if (!(await C.wait(1200))) return false; }
  return true;
}
// a small thing from one place to another, in a low arc (→ the picture in
// the air, kept until landed() has put the one that stays in its place)
const pass = (X, sp, f, from, to) => X.C.toss(sp, f, from, to, 18, 800, { mid: true, keep: true });
const landed = (el, put) => { if (!el) return false; put(); el.remove(); return true; };
async function bring(X, name, sp, key, to) {
  const { C, M, D } = X, a = M[name];
  if (!a) return true;
  C.pose(a, F.reach);
  hold(X.run, a, sp);
  if (!(await C.wait(900))) return false;
  const held = handOf(a);
  letGo(a);
  if (!landed(await pass(X, sp, 0, held, onTable(X, to.x, to.y)), () => addExtra(X, key, false))) return false;
  diaryMark(D, key);
  C.pose(a, F.stand);
  return C.wait(700);
}
// One parcel to one child: from under the table into its hands, then opened.
async function giveOne(X, n, name) {
  const { C, M, S, D } = X, a = M[name], grown = M.mother || M.grandmother;
  if (!a) return true;
  C.pose(a, F.reach);
  if (grown) C.pose(grown, F.reach, Math.sign(a.x - grown.x) || grown.d);
  const from = onTable(X, PARCEL_AT[n].x + S.parcel.w / 2, PARCEL_AT[n].y + S.parcel.h / 2);
  takeParcel(X, n);
  const take = () => inHands(a, S.parcel, n);
  if (grown) {
    if (!landed(await pass(X, S.parcel, n, from, handOf(grown)), () => inHands(grown, S.parcel, n))) return false;
    if (!(await C.wait(600))) return false;
    const held = handOf(grown);
    letGo(grown);
    C.pose(grown, F.stand);
    if (!landed(await pass(X, S.parcel, n, held, handOf(a)), take)) return false;
  } else if (!landed(await pass(X, S.parcel, n, from, handOf(a)), take)) return false;
  diaryMark(D, "given", 2 - n);
  if (!(await C.wait(900))) return false;
  putAway(X.run, a); // the parcel goes as the toy comes
  C.pose(a, F.cheer);
  if (!a.el.querySelector('[data-look="toy"]')) hold(X.run, a, S.toy, 0, "toy");
  return C.wait(1500);
}
async function showToys(X) {
  const { C, M } = X, g = M.grandmother;
  if (g) C.pose(g, F.sit);
  for (const n of ["girl", "boy"]) {
    const a = M[n];
    if (!a) continue;
    if (!a.el.querySelector('[data-look="toy"]')) hold(X.run, a, X.S.toy, 0, "toy");
    C.pose(a, F.reach, g ? Math.sign(g.x - a.x) || a.d : a.d);
    if (g) nod(X.run, g, NOD);
    if (!(await C.wait(2200))) return false;
    C.pose(a, F.cheer);
    if (!(await C.wait(900))) return false;
  }
  return true;
}

const SCENES = {
  async quiet(X) {
    const a = X.M.mother;
    if (!(await X.C.wait(1500))) return;
    X.C.pose(a, F.reach);
    if (!(await X.C.wait(1600))) return;
    X.C.pose(a, F.stand);
    await X.C.wait(5000);
  },
  async lay(X) {
    if (!(await bring(X, "mother", X.S.corn, "corn", { x: 12, y: 20 }))) return;
    const k = X.cast[1];
    if (X.M[k]) await bring(X, k, X.S.fruit, "fruit", { x: 82, y: 18 });
    await X.C.wait(3000);
  },
  async crops(X) {
    if (X.M.grandmother) X.C.pose(X.M.grandmother, F.sit);
    if (!(await bring(X, "girl", X.S.fruit, "fruit", { x: 82, y: 18 }))) return;
    if (!(await bring(X, "boy", X.S.fruit, "fruit", { x: 82, y: 18 }))) return;
    await X.C.wait(3000);
  },
  async ready(X) {
    const { C, M, S, D } = X, dad = M.father;
    if (dad && !D.st.drum) {
      C.pose(dad, F.reach);
      hold(X.run, dad, S.drum, 0, "drum");
      if (!(await C.wait(1200))) return;
      const held = handOf(dad);
      letGo(dad, "drum");
      if (!landed(await pass(X, S.drum, 0, held, onTable(X, S.table.w + S.drum.w / 2, S.table.h - S.drum.h / 2)), () => addExtra(X, "drum", false))) return;
      diaryMark(D, "drum");
      C.pose(dad, F.stand);
    }
    // the dishes, carried in and set on the table (each to the nearer place)
    const bearers = ["mother", X.cast[2]].filter((n) => M[n]).map((n) => M[n]).sort((p, q) => p.x - q.x);
    if (D.st.bowls || !bearers.length) {
      for (const a of Object.values(M)) nod(X.run, a, NOD);
      return void (await C.wait(4000));
    }
    for (const a of bearers) { C.pose(a, F.reach); hold(X.run, a, S.bowl); }
    if (!(await C.wait(1200))) return;
    const to = (j) => onTable(X, BOWL_AT[j].x + S.bowl.w / 2, BOWL_AT[j].y + S.bowl.h / 2);
    const moved = await Promise.all(bearers.map((a, j) => { const held = handOf(a); letGo(a); return pass(X, S.bowl, 0, held, to(bearers.length > 1 ? j : +(a.x > to(0).x + 25))); }));
    if (!moved.every(Boolean)) return void moved.forEach((el) => el && el.remove());
    addExtra(X, "bowls", false);
    moved.forEach((el) => el.remove());
    diaryMark(D, "bowls");
    for (const a of bearers) C.pose(a, F.stand);
    await C.wait(3500);
  },
  async light(X) {
    const toy = X.P.toys && X.M[X.cast[3]];
    if (toy) hold(X.run, toy, X.S.toy, 0, "toy");
    if (!(await lightUp(X, X.cast[0]))) return;
    await talk(X);
  },
  // the first time all three beats, then one in turn; each is marked as it
  // starts, so a halt never plays a beat already seen again
  async feast(X) {
    const { D } = X, all = [drumBeat, poemBeat, storyBeat];
    if (!(await lightUp(X, X.cast[0]))) return;
    for (const j of D.st.feast ? [(D.st.turn || 0) % 3] : [0, 1, 2]) {
      diaryMark(D, "feast");
      diaryMark(D, "turn", (D.st.turn || 0) + 1);
      if (!(await all[j](X))) return;
    }
  },
  async gifts(X) {
    const { P, M } = X;
    if (!P.parcels) return void (await showToys(X));
    const kids = ["girl", "boy"].filter((n) => M[n]), to = (n) => M[kids[(1 - n) % kids.length]];
    // whoever already had a parcel holds the toy from the start
    for (let n = P.parcels; n < 2 && kids.length; n++) hold(X.run, to(n), X.S.toy, 0, "toy");
    for (let n = P.parcels - 1; n >= 0; n--) {
      if (!(await giveOne(X, n, kids[(1 - n) % kids.length]))) return;
    }
    await X.C.wait(2500);
  },
  async enjoy(X) { await showToys(X); },
};

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), H = run.kw || (run.kw = { seq: 0 }), D = diaryOf(run, "kwDate");
  const seq = H.seq++, side = seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), look = LOOKS.of(ctx);
  const data = { day: P.day, lit: P.lit, parcels: P.parcels, corn: P.corn, fruit: P.fruit, bowls: P.bowls, drum: P.drum };
  const stood = stand(run, S, P, data);
  const X = { run, S, ctx, P, D, look, side, seq, W: H, M: {}, data, fixed: null };
  // wait for the table's box: the core shows decorations a moment after a scroll
  for (let t = 0; stood && !firstBox(H.table) && t < 2000; t += 100) if (!(await run.sleep(100))) return;
  const box = stood && firstBox(H.table), card = box && DECOR.forPass(run.owner).find((c) => c.el === box.card.el);
  if (!card && H.table) { if (!H.table.dead) DECOR.retire(H.table); H.table = null; } // one table only: the fixed one below
  if (card) {
    if (H.fixed) { fadeGone(run, H.fixed); H.fixed = null; }
    X.card = { l: card.l, r: card.r };
    X.L = { c: card, x0: card.l, x1: card.r, y: card.top - (card.cap ? 2 : 0) };
    X.y = X.L.y;
  } else {
    fixedTable(X);
    X.card = { l: 0, r: innerWidth };
    X.L = null;
    X.y = innerHeight - 2;
  }
  const r = tableBox(X), block = { l: r.left, r: r.left + widthOf(S, P) };
  X.cast = castOf(P, seq);
  // the child who lights stands on the side the scene comes from; on 31
  // December the father stands by the drum, the child across from him
  const spot = places(X.cast.map((name) => ({ name, w: S[name].w })), block, X.card, side, P.day === 5 ? { father: 1, [X.cast[0] === "father" ? "mother" : X.cast[0]]: -1 } : {});
  // the drummer at the drum's side stands close enough to play it
  if (P.scene === "feast" && spot.father && spot.father.side > 0) spot.father.x -= DRUM_REACH;
  X.spot = spot;
  try {
    await castPass(run, { side, legs: X.L ? [X.L] : null, stand: F.stand, jump: F.jump, speed: WALK }, async (C) => {
      X.C = C;
      if (!(await arrive(X))) return;
      await SCENES[P.scene](X);
      if (C.halted) return;
      for (const a of C.actors) LOOKS.inside(a.el, false);
      await Promise.all(C.actors.map((a) => run.fx(a.el, hopOut(a.el, 1), { duration: 400, easing: "ease-out", fill: "forwards" }).finished.catch(() => {})));
    });
  } finally {
    dropTaper(X, 400);
  }
  await run.sleep(1200);
}

defineSeason({
  id: "kwanzaa-us",
  name: "Kwanzaa",
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  region: "African American communities",
  date: DATE.fixed(12, 26, 1, 1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the mother", select: '[data-sf-actor="mother"]' },
    decor: { name: "the table", id: "table", min: 1 },
  },
  internals: { ART, sprites, PEOPLE, F, CANDLE, COLOURS, ORDER, SCENES, plan, castOf, places, table, shortened, widthOf, extraHtml },
});
} // end of the show's own code
}
