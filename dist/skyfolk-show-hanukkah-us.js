// Skyfolk 0.3.0, show file "hanukkah-us": built from src/seasons/hanukkah-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "hanukkah-us";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, NAMES, PAL, STOP, bob, boxesOf, byTop, cardLeg, cast, castPass, cell, defineSeason, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, lazyArt, legDir, legOnCard, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, rise, route, routeVia, setFrame, shown, snowTop, steadyGlowHtml, stretchLeg, walkOff, walkRoute, wearFrame } = K;
{ // the show's own code
// hanukkah-us: Hanukkah in the United States, 25 Kislev for eight days (the eve: the lamp set in the window and the first light lit at nightfall; each day the night's candles set by day, one more each night, and lit at nightfall with the helper candle, the family singing, the dreidel, the latkes and a small gift; the eighth day ends at nightfall with nothing new lit)
//
// One house front on one card: a strip of wall with a window, and on its
// sill the eight-light lamp. Its form: a plain bar lamp of warm gold, eight
// candles in one row at one height, and the helper candle in a cup of its
// own, raised on the stem above the middle and set apart from the others.
// Candles are set from the right, each new one to the left of the last, and
// lit newest first with the helper candle. The lamp follows the night: on
// the eve one light at nightfall, on main day k (0 to 6) k + 2, on the
// eighth day nothing new (the festival ends at nightfall). By day it stands
// unlit; in the small hours last night's candles stand burned down. The
// lights are steady: each flame is a still picture with a still glow,
// faded in once as it is lit.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   the small hours of every date: "quiet", the lamp as last night left it.
//   by day: on the eve "ready" (the lamp set on the sill, one candle and the
//     helper), on days 0-6 "set" (tonight's candles, then the dreidel), on
//     day 7 "last" (the dreidel by the empty lamp).
//   dusk and evening: on the eve "first" (one light; a passer-by stops to
//     look), on days 0-6 "light" (the lighting and a song; once lit, the
//     dreidel, the latkes or a gift, and a passer-by), on day 7 "over" (the
//     lamp stays dark).
// The date remembers that tonight's candles were set (set) and lit (lit),
// so a later window shows them as they are. Weather: the shared looks (an
// umbrella for the passer-by in rain and storm; the family is at its own
// window), snow caps, steam on the latkes below the warm band.

// ---- art
const HK_PAL = {
  ...PAL,
  1: "#d9a53a", 2: "#9a6a1e", 3: "#f4d27a", // the lamp's gold, its shade, its light
  c: "#f4e8c8", f: "#ffd54a", q: "#ff9d2e", // a candle; a flame and its tip
  h: "#cdb48c", i: "#ab946e", j: "#4e3f3a", t: "#efe3c4", m: "#c8b994", // wall, its board lines, the roof's edge, the trim, its shade
  p: "#6b7a86", x: "#8e9ca7", z: "#4d4a62", 4: "#67627e", 5: "#20243a", 6: "#2e3450", // panes by day, at dawn and dusk, at night (each with its sheen)
  7: "#7b3f6e", 8: "#d9762b", 9: "#3a2a20", 0: "#4a4a52", // plum, orange, dark hair, charcoal
  R: "#3f5a6e", Y: "#d9a53a", V: "#6e5440", // the passer-by's cap, scarf and coat
  M: "#c98d4a", N: "#ecc283", O: "#8f5a28", // the dreidel's wood
  W: "#ece6da", P: "#d29a3c", Q: "#9a6424", E: "#d8a060", J: "#b8323a", // the plate, a latke and its edge, a doughnut and its jam
  G: "#e0a032", K: "#4a2f45", // the gift's paper; the note
};
// Template capitals → palette letters; other capitals clear.
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// A grown-up, 12 × 18, facing right: H hair, C top, L trousers, B shoes
// (T cap, Z scarf for the passer-by). Frames: walk 0-3, jump 4, slip 5,
// stand 6, reach 7 (an arm into the window), hold 8 (both hands out).
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHssss...", ".....ss.....", "...CCCCCC...",
  "..CCCCCCCC..", "..CCCCCCCC..", "..sCCCCCCs..", "...CCCCCC...", "...CCCCCC...", "...LLLLLL...",
];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".LL......LL.", ".BB......BBB"],
  ["....LLLL....", "....LLL.....", "....LL......", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..LL.....LL.", "..BB.....BBB"],
  ["....LLLL....", ".....LL.....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............", "............"],
  [".LL......LL.", "LL........LL", "BB........BB", "............", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const AD_ARMS = [
  {}, { 9: ".sCCCCCC.s.." }, {}, { 9: ".sCCCCCC.s.." }, { 6: ".s.CCCCCC.s.", 9: "...CCCCCC..." }, { 8: "sCCCCCCCCCCs", 9: "...CCCCCC..." }, {},
  { 7: "..CCCCCCCCss", 9: "..sCCCCCC..." }, { 9: "..CCCCCCCsss" },
];
const adult = (top) => AD_ARMS.map((arms, i) => [...fr(top, arms), ...AD_LEGS[Math.min(i, 6)]]);
const ADULT = adult(AD_TOP);
const PASSER = adult(fr(AD_TOP, { 0: "....TTTT....", 1: "...TTTTTT...", 5: "....ZZZZ...." }));
// A child, 10 × 14: walk 0-3, jump 4, slip 5, stand 6, reach 7, crouch 8, cheer 9.
const KID_TOP = ["..........", "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "...ssss...", "..CCCCCC..", "..CCCCCC..", ".sCCCCCCs.", "...LLLL..."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...LL.....", "...BBB...."],
  ["..LL..LL..", "..LL...LL.", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", "..........", ".........."], ["LL......LL", "BB......BB", "..........", ".........."],
  ["..LL..LL..", "..LL..LL..", "..LL..LL..", ".BBB..BBB."],
];
const KID_ARMS = [{}, { 8: "..CCCCCCs." }, {}, { 8: "..CCCCCCs." }, { 6: "s.CCCCCC.s", 8: "..CCCCCC.." }, { 8: "sCCCCCCCCs" }, {}, { 6: "..CCCCCCss", 8: ".sCCCCCC.." }];
const KID_CROUCH = [".".repeat(10), ".".repeat(10), ".".repeat(10), ".".repeat(10), ...fr(KID_TOP, { 8: ".sCCCCCCss" }).slice(1, 9), "..LLLLLL..", ".BBB.BBBB."];
const KID_CHEER = [...fr(KID_TOP, { 5: "s..ssss..s", 6: ".sCCCCCCs.", 8: "..CCCCCC.." }), ...KID_LEGS[6]];
const KID = [...KID_ARMS.map((arms, i) => [...fr(KID_TOP, arms), ...KID_LEGS[Math.min(i, 6)]]), KID_CROUCH, KID_CHEER];
const F = { stand: 6, reach: 7, hold: 8, crouch: 8, cheer: 9 };
const PEOPLE = {
  parent: tint(ADULT, { H: "a", C: "7", L: "0", B: "k" }),
  kid: tint(KID, { H: "9", C: "8", L: "b", B: "k" }),
  passer: tint(PASSER, { H: "a", T: "R", Z: "Y", C: "V", L: "0", B: "k" }),
};

// The house front, 45 × 29: the roof's edge, clapboard, the window (trim,
// the panes, the sill). Frames by the light outside: 0 day, 1 dawn or dusk,
// 2 night.
const HOUSE_W = 45, PANES = { x0: 5, x1: 39, y0: 3, y1: 24 };
function house(f) {
  const g = grid(HOUSE_W, 29), [P, H, V] = pen(g), [pane, sheen] = [["p", "x"], ["z", "4"], ["5", "6"]][f];
  H(0, 44, 0, "j"); H(0, 44, 1, "j");
  for (let y = 2; y < 29; y++) H(0, 44, y, y % 3 === 1 ? "i" : "h");
  for (let y = 2; y <= 25; y++) { P(4, y, "t"); P(40, y, "t"); }
  H(4, 40, 2, "t");
  for (let y = PANES.y0; y <= PANES.y1; y++) H(PANES.x0, PANES.x1, y, pane);
  [[7, 5], [8, 4], [33, 21], [34, 20], [35, 19]].forEach(([x, y]) => P(x, y, sheen)); // a little sheen on the glass
  H(3, 41, 25, "t"); H(3, 41, 26, "m");
  V(4, 27, 27, "m"); V(40, 27, 27, "m");
  return out(g);
}
// The lamp, 29 × 11: the helper candle's cup raised on the stem in the
// middle (row 0), the eight cups in one row (row 4), each on a post of its
// own over the bar (rows 5-6: eight holders standing apart, so that even an
// empty lamp reads as a lamp, never as a beam on a stand), the stem and the
// foot. Candles stand in the cups (drawn on their own).
const LIGHTS = [1, 4, 7, 10, 18, 21, 24, 27], HELPER = 14, LAMP_AT = [8, 14], CUPS = 4;
function lamp() {
  const g = grid(29, 11), [P, H, V] = pen(g);
  H(13, 15, 0, "1"); P(14, 0, "3");
  V(14, 1, 8, "1");
  for (const x of LIGHTS) { P(x, CUPS, "3"); P(x, CUPS + 1, "1"); }
  H(0, 28, CUPS + 2, "1"); H(1, 27, CUPS + 3, "2");
  H(10, 18, 9, "1"); H(9, 19, 10, "2");
  return out(g);
}
// A candle, one pixel wide (in a frame of 2 × 6, its right column clear):
// 0 new (its wick), 1 lit (a two-pixel flame over the wick), 2 burned down.
const CANDLE = [["..", "..", "k.", "c.", "c.", "c."], ["q.", "f.", "k.", "c.", "c.", "c."], ["..", "..", "..", "..", "k.", "c."]];
// The dreidel, 7 × 8: three frames turning (the light on another face; no
// letters), then fallen on its side.
const DREIDEL = [
  ["...O...", "...O...", ".NNNMO.", ".NNNMO.", ".NNNMO.", ".NNNMO.", "..NMO..", "...M..."],
  ["...O...", "...O...", ".NMMMO.", ".NMMMO.", ".NMMMO.", ".NMMMO.", "..MMO..", "...M..."],
  ["...O...", "...O...", ".MONNN.", ".MONNN.", ".MONNN.", ".MONNN.", "..ONN..", "...N..."],
  [".......", ".......", ".......", ".......", ".......", ".NNNNM.", "ONNNNMM", ".OOOOM."],
];
const PLATE = [[".PPQ.EE..", "PPPPQEJE.", "WWWWWWWWW", ".WWWWWWW."], ["....EE...", ".PPQEJE..", "WWWWWWWWW", ".WWWWWWW."]];
const GIFT = [
  ["..7.7..", "...7...", "GGG7GGG", "GGG7GGG", "7777777", "GGG7GGG", "GGG7GGG"],
  [".......", ".......", "GkkkkkG", "GkkkkkG", "7777777", "GGG7GGG", "GGG7GGG"],
];
const NOTE = [["...K.", "...KK", "...K.", "...K.", ".KKK.", ".KK.."]];
const LATKE = [["PPQ", "QPP"]];

const art = (frames, o) => ({ frames, pal: HK_PAL, ...o });
const ART = {
  parent: art(PEOPLE.parent), kid: art(PEOPLE.kid), passer: art(PEOPLE.passer),
  parentSnow: art(snowTop(PEOPLE.parent, { rel: true }), { ring: false }),
  kidSnow: art(snowTop(PEOPLE.kid, { rel: true }), { ring: false }),
  passerSnow: art(snowTop(PEOPLE.passer, { rel: true }), { ring: false }),
  house: art([0, 1, 2].map(house)), lamp: art([lamp()]), candle: art(CANDLE, { ring: false }),
  dreidel: art(DREIDEL), plate: art(PLATE), gift: art(GIFT), note: art(NOTE), latke: art(LATKE),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const NONE = 0, NEW = 1, LIT = 2, STUB = 3;
// The lights stand from the right (as the one who sets them faces the
// lamp): the first night's on the right, each new one to its left.
const FIRST_RIGHT = true;
// n candles in a state, in the places they take; the rest empty.
const row = (n, s) => LIGHTS.map((_, i) => ((FIRST_RIGHT ? i >= 8 - n : i < n) ? s : NONE));
// The order tonight's n lights are lit: the newest first.
const litOrder = (n) => [...Array(n).keys()].map((k) => (FIRST_RIGHT ? 8 - n + k : n - 1 - k));
// [last night's lights, tonight's]: the eve 0 and 1; main day k (0-6) k + 1
// and k + 2; the eighth day (7) eight, and none (it ends at nightfall).
function nights(ctx) {
  if (ctx.part === "lead") return [0, 1];
  const k = Math.max(0, Math.min(7, ctx.dayIndex | 0));
  return [k + 1, k < 7 ? k + 2 : 0];
}
const CUSTOMS = ["dreidel", "latkes", "gift"];
// The lamp's state as a sequence opens and the scene; st: what the date has
// seen (set: tonight's candles set, lit: tonight's lights lit, n: the
// evenings' sequences since).
function plan(ctx, st = {}) {
  const c = cell(ctx), [last, tonight] = nights(ctx), lead = ctx.part === "lead", eighth = !lead && tonight === 0;
  const panes = c === 0 || c === 5 ? 2 : c === 1 || c === 4 ? 1 : 0;
  const base = { last, tonight, panes, lamp: true, cand: row(0, NONE), helper: NONE, place: false, light: false, custom: null };
  if (c === 0) return { ...base, scene: "quiet", lamp: !lead, cand: row(last, STUB), helper: last ? STUB : NONE };
  if (c >= 4) {
    if (eighth) return { ...base, scene: "over" };
    const lit = !!st.lit;
    return {
      ...base, scene: lead ? "first" : "light", cand: row(tonight, lit ? LIT : NEW), helper: lit ? LIT : NEW, light: !lit,
      custom: lit && !lead ? CUSTOMS[(st.n || 0) % CUSTOMS.length] : null,
    };
  }
  if (eighth) return { ...base, scene: "last" };
  const set = !!st.set;
  return { ...base, scene: lead ? "ready" : "set", lamp: !lead || set, cand: row(set ? tonight : 0, NEW), helper: set ? NEW : NONE, place: !set };
}
// How the latkes look: steaming below the warm band (they are eaten hot).
const steams = (ctx) => ctx.band !== "warm" && ctx.band !== "hot";

// ---- the window: one decoration, drawn in layers ("slots") so that one
// candle can change without the rest of the picture
const SLOTS = ["win", "lamp", ...LIGHTS.map((_, i) => `c${i}`), "helper", "hand"];
const bx = (x) => (x + 1) * 2; // house art x (or y) → px in the box
const CAND_Y = LAMP_AT[1] + CUPS - 6, HELPER_Y = LAMP_AT[1] - 6; // the candles' top rows (house art)
const flame = (x, y) => steadyGlowHtml(22, bx(x) + 1, bx(y) + 2, { opacity: 0.32 });
function candleHtml(S, s, x, y) {
  if (!s) return "";
  return (s === LIT ? flame(x, y) : "") + frameHtml(S.candle, s - 1, bx(x), bx(y));
}
function slotHtml(S, key, D) {
  let h = "";
  if (key === "win") h = frameHtml(S.house, D.panes, 0, 0);
  else if (key === "lamp") h = D.lamp ? frameHtml(S.lamp, 0, LAMP_AT[0] * 2, LAMP_AT[1] * 2) : "";
  else if (key === "helper") h = D.hand < 0 ? candleHtml(S, D.helper, LAMP_AT[0] + HELPER, HELPER_Y) : "";
  else if (key === "hand") h = D.hand >= 0 ? candleHtml(S, LIT, LAMP_AT[0] + LIGHTS[D.hand] - 1, CAND_Y) : "";
  else { const i = +key.slice(1); h = candleHtml(S, D[key], LAMP_AT[0] + LIGHTS[i], CAND_Y); }
  const tag = key[0] === "c" ? ` data-light="${key.slice(1)}" data-state="${D[key]}"` : key === "helper" ? ` data-state="${D.hand < 0 ? D.helper : 0}"` : "";
  return `<div data-slot="${key}"${tag} style="position:absolute;inset:0">${h}</div>`;
}
const stateOf = (P) => ({ panes: P.panes, lamp: P.lamp ? 1 : 0, helper: P.helper, hand: -1, ...Object.fromEntries(P.cand.map((s, i) => [`c${i}`, s])) });
// One slot to a new value: the new layer fades in over the old, which fades
// out under it and goes (never a cut, and never the whole picture at once).
async function swap(run, d, key, v, ms = 500) {
  if (!d || d.dead || run.dead) return false;
  if (d.data[key] === v) return true;
  d.data[key] = v;
  const S = sprites(), o = { duration: ms, easing: "ease-in-out", fill: "forwards" }, fades = [];
  for (const b of DECOR.state === "shown" ? boxesOf(d) : []) {
    for (const k of key === "hand" || key === "helper" ? ["helper", "hand"] : [key]) {
      const old = b.el.querySelector(`[data-slot="${k}"]`);
      if (!old) continue;
      old.insertAdjacentHTML("afterend", slotHtml(S, k, d.data));
      const nu = old.nextElementSibling;
      fades.push(run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], o).finished.catch(() => {}));
      fades.push(run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o).finished.then(() => old.remove(), () => old.remove()));
    }
  }
  if (!fades.length) DECOR.redraw(d);
  await Promise.all(fades);
  return !d.dead && !run.dead;
}
// Text and icons on the view (viewport rects): what a thing standing on a
// card must leave readable on the card above it (its title, its value).
const INK_TAGS = new Set(["svg", "img", "canvas", "video", "input", "ha-icon", "ha-state-icon", "ha-svg-icon", "ha-slider", "ha-control-slider"]);
function inkRects(run, root) {
  const out = [], stack = [root || document.body], r = document.createRange();
  for (let seen = 0; stack.length && seen < 8000; seen++) {
    const n = stack.pop();
    if (n.nodeType === 3) {
      if (!n.data.trim()) continue;
      r.selectNodeContents(n);
      for (const b of r.getClientRects()) if (b.width && b.height) out.push(b);
      continue;
    }
    if (n.nodeType !== 1 && n.nodeType !== 11) continue;
    const tag = n.localName;
    if (n === run.owner || tag === "style" || tag === "script" || tag === "template" || (n.id && [NAMES.decor, NAMES.show, NAMES.layer].includes(n.id))) continue;
    if (INK_TAGS.has(tag)) { const b = n.getBoundingClientRect(); if (b.width && b.height) out.push(b); continue; }
    if (n.shadowRoot) stack.push(n.shadowRoot);
    for (let c = n.lastChild; c; c = c.previousSibling) stack.push(c);
  }
  return out;
}
// Shares 0 … 1 of a span in n steps, from the left, the right or the middle out.
function spotOrder(n, from) {
  const ts = [...Array(n + 1).keys()].map((k) => k / n);
  return from === "right" ? ts.reverse() : from === "mid" ? ts.sort((a, b) => Math.abs(a - 0.5) - Math.abs(b - 0.5)) : ts;
}
// The first place, in the order of the cards in list (on each from the
// left, from the right with o.from "right", from the middle out with "mid"),
// where a w × h box standing on a card (sunk o.sink px, o.inset px in from
// its sides) covers no text or icon; else the least covered one. o.avoid:
// [{ el, l, r }], spans of a card already taken. → { el, at (the box's
// middle as a share of the card's width), cover, l, r }, or null.
function clearSpot(run, list, w, h, o = {}) {
  const inset = o.inset || 0, sink = o.sink || 0, pad = 3, ink = list.length ? inkRects(run, DECOR.forDecor(run.owner).root) : [];
  let best = null;
  for (const c of list) {
    const span = c.width - 2 * inset - w, y0 = c.top + sink - h - pad, y1 = c.top + sink;
    if (span < 0) continue;
    const n = Math.max(2, Math.round(span / 8));
    for (const t of spotOrder(n, o.from)) {
      const x0 = c.left + inset + span * t, x1 = x0 + w;
      if ((o.avoid || []).some((a) => a.el === c.el && x0 < a.r + 8 && x1 > a.l - 8)) continue;
      let cover = 0;
      for (const b of ink) {
        const dx = Math.min(x1 + pad, b.right) - Math.max(x0 - pad, b.left), dy = Math.min(y1, b.bottom) - Math.max(y0, b.top);
        if (dx > 0 && dy > 0) cover += dx * dy;
      }
      if (!best || cover < best.cover) best = { el: c.el, at: (x0 + w / 2 - c.left) / c.width, cover, l: x0, r: x1 };
      if (!cover) return best;
    }
  }
  return best;
}
// The window's card, kept for the window, and its place on it: one of the
// first cards as pickCard would choose them (wide enough, with room above
// it), where the house front leaves the text of the card above readable;
// the lamp as the sequence opens.
const NEED = 170, SMALL = 110;
function windowOn(run, S, P) {
  const H = run.hk, state = stateOf(P);
  if (H.win && !H.win.dead && firstBox(H.win)) return H.win;
  if (H.win && !H.win.dead) DECOR.retire(H.win);
  const cards = DECOR.forDecor(run.owner), own = ownCard(run);
  const fit = (need) => byTop(cards, (c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75);
  const roomy = (c) => (c.room != null ? c.room : c.top - KEEP.y) >= 70, wide = fit(NEED), first = [...wide.filter(roomy), ...wide.filter((c) => !roomy(c))];
  const mix = [...first.slice(0, 4).sort(() => Math.random() - 0.5), ...first.slice(4)], o = { sink: 2, from: "mid" };
  const a = clearSpot(run, mix, S.house.w, S.house.h, { ...o, inset: 36 }); // room beside it for the family
  const b = (!a || a.cover) && clearSpot(run, fit(SMALL).filter((c) => c.width < NEED), S.house.w, S.house.h, { ...o, inset: 4 });
  const at = b && (!a || b.cover < a.cover) ? b : a;
  if (!at) return (H.win = null);
  H.win = run.decorate({
    id: "window", zone: "centre-top", at: at.at, inset: 4, sink: 2, w: S.house.w, h: S.house.h, pick: onCardEl(at.el), grow: fadeIn, leave: fadeOut, data: { ...state, el: at.el },
    draw: (box) => { box.el.innerHTML = SLOTS.map((k) => slotHtml(S, k, box.data)).join(""); },
  });
  return H.win;
}
// The window to the plan's state (a soft change of what differs).
const prime = (run, d, P) => Promise.all(Object.entries(stateOf(P)).map(([k, v]) => swap(run, d, k, v, 900)));

// ---- the lamp's beats (with or without a figure beside it)
const pose = (X, a, f, d) => (X.C && a ? X.C.pose(a, f, d) : null);
const wait = (X, ms) => (X.C ? $(X.C.wait(ms)) : X.run.sleep(ms));
// Candles set from the right, then the helper candle in its cup.
async function placeAll(X, a, d) {
  const { run, win, P, st } = X;
  pose(X, a, F.reach, d);
  st.set = true;
  for (const i of litOrder(P.tonight).reverse()) { if (!(await swap(run, win, `c${i}`, NEW, 450))) return false; await wait(X, 150); }
  if (!(await swap(run, win, "helper", NEW, 450))) return false;
  pose(X, a, F.stand, d);
  return wait(X, 600);
}
// The helper candle lit, taken to each light (the newest first), then set back.
async function lightAll(X, a, d) {
  const { run, win, P, st } = X, order = litOrder(P.tonight);
  pose(X, a, F.reach, d);
  st.lit = true;
  if (!(await swap(run, win, "helper", LIT, 700))) return false;
  await wait(X, 500);
  for (const i of order) {
    if (!(await swap(run, win, "hand", i, 350))) return false;
    await wait(X, 200);
    if (!(await swap(run, win, `c${i}`, LIT, 500))) return false;
    await wait(X, 250);
  }
  if (!(await swap(run, win, "hand", -1, 400))) return false;
  pose(X, a, F.stand, d);
  return wait(X, 800);
}

// ---- the people
const STAND = F.stand;
const WHO = { parent: { name: "parent" }, kid: { name: "kid" }, passer: { name: "passer" }, dreidel: { name: "dreidel" }, gift: { name: "gift" } }; // data-sf-actor
function actor(X, kind, home) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  const dress = (el) => LOOKS.dress(run, el, look, { umbrella: home ? null : [-3, -12], strips: { snow: S[kind + "Snow"] }, glow: 60, mouth: kind === "kid" ? [6, 9] : [8, 9] });
  return C.actor(S[kind], WHO[kind].name, { speed: 56 * k, cycle: 480 / k, dress });
}
// a figure of the house fades in where it stands, and out again
async function appear(X, a, x, d, ms = 800) {
  const { C, L } = X;
  C.place(a, x, L.y, d); C.pose(a, STAND, d);
  return $(C.move(a.el, [{ ...C.at(a, x, L.y), opacity: 0 }, { ...C.at(a, x, L.y), opacity: 1 }], ms));
}
const fadeAway = (X, a, ms = 700) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms);
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
// Places beside the window on its card: left and right of the house front.
function spots(X) {
  const b = firstBox(X.win), L = X.L;
  if (!b) return null;
  return { left: onLeg(L, b.x - 14), right: onLeg(L, b.x + b.w + 14), cx: b.x + b.w / 2 };
}
// The family by the window: the parent on one side, the child on the
// other; together: the child beside the parent, further out, face to face.
async function family(X, kid = true, together = false) {
  const at = spots(X);
  if (!at) throw STOP;
  const ps = X.seq % 2 ? 1 : -1, px0 = ps < 0 ? at.left : at.right, pa = actor(X, "parent", true), k = kid ? actor(X, "kid", true) : null;
  const pd = together ? ps : -ps, kx = together ? onLeg(X.L, px0 + ps * 34) : ps < 0 ? at.right : at.left, kd = together ? -ps : ps;
  await Promise.all([appear(X, pa, px0, pd), k && X.C.wait(300).then((ok) => ok && appear(X, k, kx, kd))]);
  return { pa, pd, k, kd, at };
}
const goIn = (X, ...list) => Promise.all(list.filter(Boolean).map((a, i) => X.C.wait(i * 300).then((ok) => ok && fadeAway(X, a))));
// The song after the lighting: a few notes rise from the family.
function sing(X, list) {
  const { run, S } = X;
  list.filter(Boolean).forEach((a, j) => [0, 700, 1400].forEach((t, i) => X.C.wait(t + j * 350).then((ok) => {
    if (!ok) return;
    const m = onActor(a, [a.w / 2 + 6, 6]);
    rise(run, run.stage, S.note, m.x, m.y, { dx: a.d * (6 + i * 3), up: 26, ms: 1700, clear: true });
  })));
  return Promise.all(list.filter(Boolean).map((a) => bob(run, a, [0, -2, 0, -2, 0], 2200)?.finished?.catch(() => {}))).then(() => $(X.C.wait(600)));
}
// The dreidel: the child crouches, spins it on the card, it slows and falls.
async function dreidel(X, k, kd) {
  const { C, S, run, L } = X, x = onLeg(L, k.x + kd * 16), dr = C.actor(S.dreidel, WHO.dreidel.name);
  C.pose(k, F.crouch, kd);
  await $(C.wait(400));
  C.place(dr, x, L.y, 1);
  C.cycle(dr, 0, 3, 360);
  const wob = bob(run, dr, [0, -1, 0, 1, 0], { duration: 700, iterations: 5 }, "X");
  await $(C.move(dr.el, [{ ...C.at(dr, x, L.y), opacity: 0 }, { ...C.at(dr, x, L.y), opacity: 1 }], 300));
  C.pose(k, F.stand, kd);
  await $(C.wait(2600));
  C.cycle(dr, 0, 3, 720);
  await $(C.wait(1200));
  if (wob) wob.cancel();
  C.pose(dr, 3, kd);
  nod(run, dr);
  await $(C.wait(500));
  await hold(X, k, F.cheer, 900, kd);
  C.pose(k, F.stand, kd);
  await $(C.wait(700));
  await $(C.move(dr.el, [{ ...C.at(dr, x, L.y), opacity: 1 }, { ...C.at(dr, x, L.y), opacity: 0 }], 500));
  return true;
}
// The latkes: the parent holds out the plate, the child takes one.
async function latkes(X, f) {
  const { C, S, run, ctx } = X, { pa, pd, k, kd } = f;
  const plate = wearFrame(pa.el, S.plate, Math.round(pa.w / 2) + 4, Math.round(pa.h * 0.42), "plate", 0);
  C.pose(pa, F.hold, pd);
  if (steams(ctx)) [0, 900, 1800].forEach((t) => C.wait(t).then((ok) => { if (ok) { const p = onActor(pa, [pa.w / 2 + 13, pa.h * 0.42]); puff(run, p.x, p.y - 4, { n: 3, spread: 6, colour: "#f4f1ea", dy: -8 }); } }));
  await $(C.wait(1200));
  await hold(X, k, F.reach, 600, kd);
  setFrame(plate, S.plate, 1);
  await $(C.toss(S.latke, 0, onActor(pa, [pa.w / 2 + 12, pa.h * 0.42]), onActor(k, [k.w / 2 + 6, 12]), 10, 600));
  C.pose(k, F.stand, kd);
  bob(run, k, [0, 1, 0, 1, 0], 700);
  await $(C.wait(1400));
  nod(run, pa);
  await $(C.wait(600));
  plate.remove();
  C.pose(pa, F.stand, pd);
  return true;
}
// The gift: the parent holds it out, sets it down by the child, who opens it.
async function gift(X, f) {
  const { C, S, run, L } = X, { pa, pd, k, kd } = f;
  const held = wearFrame(pa.el, S.gift, Math.round(pa.w / 2) + 4, Math.round(pa.h * 0.36), "gift", 0);
  C.pose(pa, F.hold, pd);
  await $(C.wait(1000));
  const g = C.actor(S.gift, WHO.gift.name), x = onLeg(L, k.x + kd * 13);
  held.remove();
  C.pose(pa, F.stand, pd);
  C.place(g, x, L.y, 1);
  await $(C.move(g.el, [{ ...C.at(g, x, L.y), opacity: 0 }, { ...C.at(g, x, L.y), opacity: 1 }], 400));
  C.pose(k, F.crouch, kd);
  await $(C.wait(900));
  C.pose(g, 1, 1);
  nod(run, g);
  await hold(X, k, F.cheer, 1200, kd);
  C.pose(k, F.stand, kd);
  await $(C.wait(1200));
  return $(C.move(g.el, [{ ...C.at(g, x, L.y), opacity: 1 }, { ...C.at(g, x, L.y), opacity: 0 }], 500));
}
// A passer-by along the cards: stops beside the window, looks, walks on.
async function passer(X) {
  const { C, legs, k, L } = X, d = legDir(L), at = spots(X);
  if (!at) return true;
  const m = { a: actor(X, "passer", false) }, slip = { on: X.slip };
  const x = d > 0 ? at.left : at.right;
  await $(walkRoute(C, legs, m, k, x, { slip: () => slip.on && !(slip.on = false) }));
  C.pose(m.a, STAND, d);
  await $(C.wait(1600));
  nod(X.run, m.a);
  await $(C.wait(900));
  return $(walkOff(C, legs, m, {}));
}

// ---- the scenes (X: the run, the window, the route to its card, the cast)
const SCENES = {
  // the small hours: the lamp as last night left it; the parent looks in
  quiet: async (X) => {
    const f = await family(X, false);
    await hold(X, f.pa, STAND, 2200, f.pd);
    nod(X.run, f.pa);
    await $(X.C.wait(900));
    await goIn(X, f.pa);
    return $(X.C.wait(3000));
  },
  // the eve by day: the lamp set on the sill, one candle on the right and the helper
  ready: async (X) => {
    if (!X.P.place) return passer(X);
    const f = await family(X);
    await hold(X, f.pa, F.reach, 700, f.pd);
    await swap(X.run, X.win, "lamp", 1, 900);
    X.C.pose(f.pa, STAND, f.pd);
    await $(X.C.wait(500));
    if (!(await placeAll(X, f.k, f.kd))) return;
    nod(X.run, f.pa); nod(X.run, f.k);
    await $(X.C.wait(900));
    return goIn(X, f.k, f.pa);
  },
  // the days by day: tonight's candles set, one more than last night; the dreidel
  set: async (X) => {
    const f = await family(X);
    if (X.P.place && !(await placeAll(X, f.k, f.kd))) return;
    nod(X.run, f.pa);
    await dreidel(X, f.k, -f.kd);
    return goIn(X, f.k, f.pa);
  },
  // the eighth day by day: nothing to set; the dreidel by the empty lamp
  last: async (X) => {
    const f = await family(X);
    await $(X.C.wait(600));
    await dreidel(X, f.k, -f.kd);
    nod(X.run, f.pa);
    return goIn(X, f.k, f.pa);
  },
  // the eve at nightfall: the first light; a passer-by stops to look
  first: async (X) => {
    const f = await family(X, X.P.light);
    if (X.P.light) {
      if (!(await lightAll(X, f.pa, f.pd))) return;
      nod(X.run, f.k);
    } else await hold(X, f.pa, STAND, 1800, f.pd);
    await $(X.C.wait(700));
    await goIn(X, f.k, f.pa);
    return passer(X);
  },
  // the nights: the lighting and a song; once lit, a custom of the evening, and a passer-by
  light: async (X) => {
    const P = X.P, f = await family(X, true, !P.light && P.custom !== "dreidel");
    if (P.light) {
      if (!(await lightAll(X, f.pa, f.pd))) return;
      await sing(X, [f.pa, f.k]);
    } else {
      X.st.n = (X.st.n || 0) + 1;
      if (P.custom === "dreidel") await dreidel(X, f.k, -f.kd);
      else if (P.custom === "latkes") await latkes(X, f);
      else await gift(X, f);
    }
    await goIn(X, f.k, f.pa);
    return passer(X);
  },
  // the eighth day's evening: the festival is over; nothing new is lit
  over: async (X) => {
    const f = await family(X);
    await $(X.C.hold([[f.pa, STAND, f.pd], [f.k, STAND, f.kd]], 2400, 1200));
    nod(X.run, f.pa); nod(X.run, f.k);
    await $(X.C.wait(900));
    await goIn(X, f.k, f.pa);
    return $(X.C.wait(2500));
  },
};
// Without a route to the window's card (no cards for a figure, or the window
// on a card no figure can reach): the lamp's beat plays by itself while one
// of them walks along the bottom of the screen.
async function lampOnly(X) {
  const { run, win, P } = X;
  if (P.scene === "ready" && P.place) { await swap(run, win, "lamp", 1, 900); return placeAll(X); }
  if (P.scene === "set" && P.place) return placeAll(X);
  if ((P.scene === "first" || P.scene === "light") && P.light) return lightAll(X);
  return true;
}
function stroll(X0) {
  const { run, side, P } = X0, kind = P.scene === "set" || P.scene === "last" ? "kid" : P.scene === "first" || P.scene === "light" ? "passer" : "parent";
  return castPass(run, { side, legs: null }, async (C) => C.stroll(actor({ ...X0, C }, kind, kind !== "passer"), side, 11000));
}

// ---- one sequence
function routeTo(run, el, side) {
  const cards = DECOR.forPass(run.owner), card = cards.find((c) => c.el === el);
  if (!card) return null;
  const legs = routeVia(run, { cards, side, want: new Set([el]), max: 3, room: 48 }), k = legOnCard(legs, el);
  if (k < 0) return { legs: [cardLeg(card, side, 12)], k: 0 };
  return { legs: legs.slice(0, k + 1), k };
}
// What this date has seen, kept on the card for the windows that follow (a
// new date starts afresh).
function dateState(run) {
  const o = run.owner, had = o.hkDate;
  return had && had.day === run.day ? had : (o.hkDate = { day: run.day, st: {} });
}
async function show(run, ctx) {
  const S = sprites(), H = run.hk || (run.hk = { seq: 0, win: null }), D = dateState(run);
  const seq = H.seq++, side = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), look = LOOKS.of(ctx), win = windowOn(run, S, P);
  const X0 = { run, S, ctx, P, st: D.st, seq, side, win, look, slip: !!look.slip };
  if (win) await prime(run, win, P);
  const el = win && win.data.el, r = el && routeTo(run, el, side);
  if (!r) { await Promise.all([stroll(X0), win ? lampOnly(X0) : true]); return run.sleep(1200); }
  await castPass(run, { side, legs: r.legs, stand: STAND, speed: 56, cycle: 480 }, async (C, legs) => {
    const L = legs[r.k];
    stretchLeg(L, L.x0 - legDir(L) * 200, L.x1 + legDir(L) * 200, 8);
    await SCENES[P.scene]({ ...X0, C, legs, k: r.k, L });
  });
  return run.sleep(1500);
}

defineSeason({
  id: "hanukkah-us",
  name: "Hanukkah",
  since: "0.3.0",
  cultures: ["usa"],
  region: "Jewish communities",
  date: DATE.hebrew(9, 25, 8),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the parent", select: '[data-sf-actor="parent"]' },
    decor: { name: "the window", id: "window", min: 1 },
  },
  internals: {
    ART, sprites, PEOPLE, F, LIGHTS, HELPER, LAMP_AT, CUPS, CANDLE, DREIDEL, NONE, NEW, LIT, STUB, FIRST_RIGHT, CUSTOMS, SCENES, SLOTS,
    row, litOrder, nights, plan, steams, stateOf, house, lamp,
  },
});
} // end of the show's own code
}
