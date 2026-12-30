// Skyfolk 0.3.5, show file "osmi-mart-rs": built from src/seasons/osmi-mart-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "osmi-mart-rs";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, UMBRELLA, blankFirst, bob, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, lampsLit, lazyArt, legHop, nod, onCardEl, onLeg, out, pen, propLive, propSet, px, routeStepIn, routeStepOut, shadesAt, shadesOn, snowTop, steadyGlowHtml, wearFrame, windOf } = K;
{ // the show's own code
// osmi-mart-rs: Osmi mart, International Women's Day (Serbia, 8 March): a pavement flower stall heaped with bouquets on a card, and women buying, giving and carrying flowers home
//
// On 8 March flowers are given to women of every age: stalls are heaped with
// bouquets, roses above all, and the streets are full of them. A striped
// stall (green and cream) stands on the widest card with a seller beside it.
// The cast, all grown-up: the seller, a young woman, a colleague with a
// shoulder bag, an older woman and a man who buys once for the colleague.
// One day, six scenes by the time of day (plan() decides):
//   setup  small hours: the seller carries buckets in (the show's own)
//   open   dawn: the last bucket, the first buyer (the show's own)
//   buy    morning: bought, carried home; a man buys for a colleague
//   home   afternoon: the fullest hour; a single red carnation
//   last   dusk: the stall sells down under its lamp
//   close  evening: the stall shut, a lit window with a vase (the show's own)
// The first sequence of a scene is its main one until it has played. The date
// remembers how full the stall got before the morning, so it never empties
// again early, and that the seller left in the evening, so she stays gone.

// ---- art
const OM_PAL = {
  ...PAL,
  G: "#2f7d4f", C: "#f3e4c4", R: "#d8344a", D: "#9d2436", P: "#f08db0", Y: "#f5c518", M: "#9aa3ad", N: "#c9d0d8",
  H: "#8a4b2a", L: "#dcdce4", Q: "#1f9e95", q: "#14706a", J: "#d8a225", j: "#a1761a", V: "#7a3f6d", z: "#582a4f",
  I: "#7c8ea6", i: "#5a6a80", X: "#2c3e66", x: "#1d2a48", E: "#3b4a6b", F: "#55525c", W: "#ffe39a",
};

// A grown-up, 14 × 20, facing right. p: hair, coat, shade (arms), legs,
// style, apron, bag. Frames: walk 0-3, jump 4, stand 5, hand out 6, arms
// round a bunch 7, bend 8, hand raised 9, hands rubbed 10, walking with the
// hand raised 11-12 (a stem held up). wet: in walk and stand the front hand
// is held forward at the chest (an umbrella's shaft ends in it).
const WHO = {
  seller: { name: "seller", h: "a", j: "I", k: "i", t: "F", style: "bun", apron: "G" },
  young: { name: "young", h: "k", j: "Q", k: "q", t: "E", style: "pony" },
  colleague: { name: "colleague", h: "H", j: "J", k: "j", t: "a", style: "bob", bag: true },
  older: { name: "older", h: "L", j: "V", k: "z", t: "F", style: "bun" },
  man: { name: "man", h: "k", j: "X", k: "x", t: "F", style: "short" },
};
const LEGS = [[[4, 5], [8, 9]], [[6, 7], [6, 7]], [[3, 4], [9, 10]], [[6, 7], [7, 8]]];
function figure(p, f, wet = false) {
  const g = grid(14, 20), [P, H] = pen(g);
  const bend = f === 8, ox = bend ? 2 : 0, oy = bend ? 2 : 0;
  const up = f === 9 || f === 11 || f === 12, legs = f === 11 ? 0 : f === 12 ? 2 : f;
  const h = (x0, x1, y, ch) => H(x0 + ox, x1 + ox, y + oy, ch), dot = (x, y, ch) => P(x + ox, y + oy, ch);
  // head
  h(5, 8, 0, p.h); h(4, 9, 1, p.h); h(4, 9, 2, p.h);
  for (let y = 3; y <= 5; y++) { h(4, 5, y, p.h); h(6, 9, y, "s"); }
  dot(8, 4, "k"); h(6, 8, 6, "s");
  if (p.style === "pony") { for (let y = 2; y <= 5; y++) dot(3, y, p.h); for (let y = 4; y <= 7; y++) dot(2, y, p.h); }
  if (p.style === "bob") for (let y = 3; y <= 6; y++) h(3, 4, y, p.h);
  if (p.style === "bun") for (let y = 0; y <= 2; y++) h(2, 3, y, p.h);
  if (p.style === "short") { dot(6, 3, p.h); dot(5, 6, "s"); }
  // coat and apron
  h(5, 8, 7, p.j); h(6, 7, 7, "s");
  for (let y = 8; y <= (p.style === "short" ? 12 : 14); y++) h(4, 9, y, p.j);
  if (p.style === "short") for (let y = 13; y <= 14; y++) h(4, 9, y, p.t);
  if (p.apron) for (let y = 10; y <= 15; y++) h(7, 9, y, p.apron);
  if (p.bag) { dot(5, 8, "b"); dot(4, 9, "b"); dot(3, 10, "b"); dot(3, 11, "b"); for (let y = 12; y <= 14; y++) h(2, 4, y, "b"); }
  // legs and shoes
  if (f === 4) { for (let y = 15; y <= 16; y++) { H(3, 5, y, p.t); H(8, 10, y, p.t); } H(2, 4, 17, "k"); H(9, 11, 17, "k"); }
  else if (bend) { for (let y = 17; y <= 18; y++) { H(4, 5, y, p.t); H(8, 9, y, p.t); } H(6, 9, 16, p.t); H(4, 6, 19, "k"); H(8, 10, 19, "k"); }
  else {
    const [a, b] = LEGS[legs < 4 ? legs : 3];
    for (let y = 15; y <= 18; y++) {
      const hip = y < 17;
      for (const [x0, x1] of [a, b]) { const x = hip ? Math.round((x0 + 6) / 2) : x0; H(x, x + (x1 - x0), y, p.t); }
    }
    H(a[0], a[1] + 1, 19, "k"); H(b[0], b[1] + 1, 19, "k");
  }
  // arm
  if (f === 4) { h(7, 9, 9, p.k); h(9, 10, 8, p.k); h(11, 11, 7, "s"); }
  else if (f === 6) { h(6, 10, 10, p.k); h(6, 7, 9, p.k); h(11, 12, 10, "s"); }
  else if (f === 7) { for (let y = 9; y <= 11; y++) h(6, 7, y, p.k); h(7, 9, 11, p.k); h(10, 11, 11, "s"); }
  else if (bend) { h(6, 7, 9, p.k); h(7, 8, 10, p.k); h(8, 9, 11, p.k); for (let y = 12; y <= 13; y++) h(9, 9, y, p.k); h(9, 10, 14, "s"); }
  else if (up) { h(6, 7, 10, p.k); h(8, 9, 9, p.k); h(10, 10, 8, p.k); h(11, 12, 8, "s"); }
  else if (f === 10) { h(6, 7, 9, p.k); h(7, 9, 10, p.k); h(10, 11, 10, "s"); h(10, 10, 9, "s"); }
  else if (wet) { h(6, 7, 9, p.k); h(6, 10, 10, p.k); P(11, 9, "s"); P(11, 10, "s"); }
  else {
    const sw = f === 0 ? 1 : f === 2 ? -1 : 0;
    for (let y = 9; y <= 13; y++) h(6 + (y > 11 ? sw : 0), 7 + (y > 11 ? sw : 0), y, p.k);
    h(6 + sw, 7 + sw, 14, "s");
  }
  return out(g);
}
const F = { jump: 4, stand: 5, offer: 6, cradle: 7, bend: 8, raise: 9, rub: 10, upWalk: 11, upWalk2: 12 };
const PEOPLE = Object.fromEntries(Object.entries(WHO).map(([k, p]) => [k, Array.from({ length: 13 }, (_, f) => figure(p, f))]));
const WET = Object.fromEntries(Object.entries(WHO).map(([k, p]) => [k, Array.from({ length: 13 }, (_, f) => figure(p, f, true))]));

// The stall, 40 × 28: a striped awning on two posts, a low table, zinc
// buckets on it and under it. level 0 shut (awning rolled, a cloth over the
// table), 1 a few buckets, 2 half full, 3 heaped. v: 0 dry, 1 drops, 2 snow.
// flap: the awning's edge moved by the wind.
function bloom(g, x, y, kind) {
  const [P, H] = pen(g);
  if (kind === 0) { H(x + 1, x + 2, y, "R"); H(x, x + 3, y + 1, "R"); P(x + 2, y + 1, "D"); H(x + 1, x + 2, y + 2, "R"); }
  else { const c = kind === 1 ? "Y" : "P"; P(x, y, c); P(x + 2, y, c); H(x, x + 2, y + 1, c); H(x, x + 2, y + 2, c); P(x + 1, y + 3, "e"); }
}
function bucket(g, x, y, fill, kind) {
  const [P, H] = pen(g);
  H(x, x + 5, y, "N");
  for (let k = 1; k <= 4; k++) H(x + (k > 2 ? 1 : 0), x + 5 - (k > 2 ? 1 : 0), y + k, "M");
  P(x + 1, y + 2, "N");
  if (!fill) { P(x + 1, y - 1, "e"); P(x + 3, y - 2, "e"); P(x + 3, y - 1, "e"); P(x + 4, y - 1, "e"); return; }
  H(x, x + 5, y - 1, "e"); H(x + 1, x + 4, y - 2, "e");
  bloom(g, x - 1, y - (fill > 1 ? 5 : 4), kind);
  bloom(g, x + 3, y - (fill > 1 ? 4 : 3), (kind + 1) % 3);
  if (fill > 1) bloom(g, x + 1, y - 7, (kind + 2) % 3);
}
function stall(level, v, flap) {
  const g = grid(40, 28), [P, H, V] = pen(g);
  V(2, 4, 27, "a"); V(37, 4, 27, "a");
  H(3, 36, 19, "l"); H(3, 36, 20, "b"); V(5, 21, 27, "b"); V(34, 21, 27, "b");
  if (level === 0) {
    for (let x = 1; x <= 38; x++) { const c = (x - 1) % 8 < 4 ? "G" : "C"; P(x, 2, c); P(x, 3, c); P(x, 4, c); }
    for (let y = 16; y <= 23; y++) H(4, 35, y, "I");
    H(4, 35, 16, "N"); for (let x = 7; x <= 32; x += 6) V(x, 17, 23, "i");
  } else {
    const on = level === 1 ? [6, 22] : [4, 13, 22, 31];
    on.forEach((x, i) => bucket(g, x, 14, level === 1 ? 0 : level - 1, i % 3));
    if (level === 3) [8, 18, 27].forEach((x, i) => bucket(g, x, 23, 2, (i + 1) % 3));
    for (let y = 1; y <= 4; y++) for (let x = y === 1 ? 3 : 1; x <= (y === 1 ? 36 : 38); x++) P(x, y, (x - 1) % 8 < 4 ? "G" : "C");
    for (let x = 1; x <= 38; x++) {
      const k = (x - 1 + (flap ? 2 : 0)) % 4;
      if (k === 1 || k === 2) P(x, 5, (x - 1) % 8 < 4 ? "G" : "C");
    }
  }
  if (v === 1) for (const [x, y] of [[5, 6], [12, 7], [21, 6], [29, 7], [35, 6], [9, 12], [27, 11]]) { P(x, y, "v"); P(x, y + 1, "g"); }
  if (v === 2) { H(3, 36, level === 0 ? 1 : 0, "n"); H(1, 38, level === 0 ? 2 : 1, "n"); }
  return out(g);
}
const stallFrame = (level, v, flap) => v * 8 + level * 2 + (flap ? 1 : 0);
const STALL = [0, 1, 2].flatMap((v) => [0, 1, 2, 3].flatMap((l) => [stall(l, v, false), stall(l, v, true)]));

// A bunch in a paper cone: 0 roses, 1 tulips, 2 mixed.
const CONE = ["CCCCCCCC", ".CCCCCC.", ".CCCbCC.", "..CCCC..", "..CCCC..", "...CC..."];
const BOUQUET = [
  [".RR..RR.", "RDRRRRDR", ".RRRDRRR", "eRDRRRRe", ".eReeRe.", ...CONE],
  ["Y.Y..P.P", "YYYPPPPP", "YYYPPPPP", ".eYYPPe.", ".eeeeee.", ...CONE],
  [".RR.YY..", "RDRRYYPP", ".RRnnPPP", "eRReYYPe", ".eeeeee.", ...CONE],
];
// One red carnation on its stem, and a bucket carried in.
const CARNATION = [[".R.R.", "RRRRR", "RDRDR", ".RRR.", "..e..", "..e..", ".ee..", "..e..", "..ee.", "..e..", "..e.."]];
const PAIL = [["R..Y.P.", "Re.e.e.", ".eeeee.", "NNNNNNN", "MNMMMMM", "MNMMMMM", ".MMMMM."]];
// A lit window with a vase of roses and tulips.
function windowArt(snow) {
  const g = grid(14, 18), [P, H, V] = pen(g);
  for (let y = 1; y <= 16; y++) H(1, 12, y, "a");
  for (let y = 2; y <= 14; y++) H(2, 11, y, "W");
  V(7, 2, 6, "a"); H(2, 11, 6, "a");
  H(0, 13, 16, "l"); H(0, 13, 17, "b");
  H(5, 8, 11, "Q"); for (let y = 12; y <= 14; y++) H(4, 9, y, "Q"); H(5, 8, 15, "q");
  V(5, 9, 10, "e"); V(7, 8, 10, "e"); V(9, 9, 10, "e");
  H(3, 5, 8, "R"); H(3, 5, 7, "R"); P(4, 7, "D"); H(6, 8, 7, "Y"); P(6, 6, "Y"); P(8, 6, "Y"); H(8, 10, 8, "P"); P(8, 7, "P"); P(10, 7, "P");
  if (snow) H(1, 12, 0, "n");
  return out(g);
}
const WINDOW = [windowArt(false), windowArt(true)];
// The stall's lamp, hung under the awning.
const LAMP = [["..a..", ".aaa.", "aWWWa", "WWWWW", ".WWW."]];
const PETAL = [["PP.", ".PP"]], BEE = [[".gg.", "YkYk", ".YkY"]], DROP = [["g.", "gv", "vv"]];

const art = (frames, o) => ({ frames, pal: OM_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, f]) => [
    [k, art(f)], [`${k}Wet`, art(WET[k])], [`${k}Snow`, art(snowTop(f, { rel: true }), { ring: false })], [`${k}Shades`, art(shadesOn(f, shadesAt([], true)), { ring: false })],
  ])),
  stall: art(STALL), bouquet: art(BOUQUET), carnation: art(CARNATION), pail: art(PAIL), window: art(WINDOW), lamp: art(LAMP),
  shade: art([UMBRELLA]), petal: art(PETAL, { ring: false }), bee: art(BEE), drop: art(DROP, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it)
const SCENE_NAMES = ["setup", "open", "buy", "home", "last", "close"];
// How full the stall stands, by the time of day.
const LEVELS = [1, 2, 3, 3, 2, 0];
// → { scene, level (the stall), lamp, gone (the seller has left the shut
// stall) }. st: what the date has seen (level: the fullest the stall got
// before the morning; gone: the seller set off in the evening).
function plan(ctx, st = {}) {
  const c = cell(ctx), s = st || {};
  const level = c <= 1 ? Math.min(3, Math.max(LEVELS[c], s.level || 0)) : LEVELS[c];
  return { scene: SCENE_NAMES[c], level, lamp: lampsLit(ctx), gone: c === 5 && !!s.gone };
}
// Where the figures stand beside the stall's box (stall and seller) on its
// card: the open side is the one with more room (equal: right). → { open (1
// right, -1 left), seller, buyer, friend (a second figure, further out), far
// (the open end of the card), room (px on the open side), edge (the box's
// end on the open side) }, all centres.
function places(card, box) {
  const L = card.left, R = card.left + card.width;
  const right = R - (box.x + box.w), left = box.x - L;
  const open = right >= left ? 1 : -1;
  const edge = open > 0 ? box.x + box.w : box.x;
  const far = open > 0 ? R - 18 : L + 18;
  return { open, seller: edge - open * 16, buyer: edge + open * 24, friend: edge + open * 68, far, room: Math.max(right, left), edge };
}
// Where a figure walking home from the open end (P.far) lands on card c
// (l, r), and whether that is out on the open side, so the hop to it never
// passes back over the stall.
const landAt = (c, P) => Math.min(c.r - 18, Math.max(c.l + 18, P.far));
const homeSide = (c, P) => (landAt(c, P) - P.edge) * P.open >= 40;

// ---- the stall on its card
const BOX_W = 120, BOX_H = 60, SELLER_X = 88, STALL_X = 36;
// Where the seller's picture starts in the box: bent over the stems she has
// stepped in to the buckets.
const sellerAt = (d) => (d.open > 0 ? SELLER_X : 0) - (d.pose === F.bend ? d.open * 18 : 0);
const STEP_MS = 250; // her step in to the buckets, or back
// The box's picture from its data: the stall, and the seller on the open side.
function boxHtml(S, d) {
  const open = d.open, tx = open > 0 ? 0 : STALL_X;
  let h = d.lamp ? steadyGlowHtml(54, tx + 42, 22, { opacity: 0.75 }) : "";
  h += frameHtml(S.stall, stallFrame(d.level, d.v, false), tx, BOX_H - S.stall.h, { attrs: `data-level="${d.level}" data-stall` });
  // the lamp itself under the awning, its light in front of the flowers
  if (d.lamp) h += steadyGlowHtml(30, tx + 42, 18, { opacity: 0.6 }) + frameHtml(S.lamp, 0, tx + 35, 9, { attrs: "data-lamp" });
  if (d.seller) {
    // she faces the open side; bent over the stems she turns to the stall
    // and steps in to the buckets (draw moves her there)
    const bend = d.pose === F.bend, flip = bend ? open > 0 : open < 0, x = sellerAt(d), y = BOX_H - S.seller.h;
    h += frameHtml(d.v === 1 ? S.sellerWet : S.seller, d.pose, x, y, { flip, attrs: "data-seller" });
    if (d.v === 2) h += frameHtml(S.sellerSnow, d.pose, x, y, { flip, attrs: "data-snow" });
    // under her umbrella (kept up through a hand-over) no dark glasses
    if (d.hot && d.v !== 1) h += frameHtml(S.sellerShades, d.pose, x, y, { flip, attrs: "data-shades" });
    // the shaft in front of her face, down to her hand
    if (d.v === 1) h += frameHtml(S.shade, 0, flip ? x - 12 : x + 6, y - 14, { attrs: "data-umbrella" });
    // the bunch she has taken up, held where a buyer holds one
    if (d.bunch != null) h += frameHtml(S.bouquet, d.bunch, flip ? x + S.seller.w - BUNCH[0] - S.bouquet.w : x + BUNCH[0], y + BUNCH[1], { flip, attrs: "data-bunch" });
  }
  return h;
}
function draw(run, S, el, d) {
  el.innerHTML = boxHtml(S, d);
  // her step, with all she wears and holds: she slides, never jumps
  const was = d.at, now = d.seller ? sellerAt(d) : null;
  d.at = now;
  if (was != null && now != null && was !== now) {
    for (const e of el.querySelectorAll("[data-seller], [data-snow], [data-shades], [data-umbrella], [data-bunch]")) run.fx(e, [{ translate: `${was - now}px` }, { translate: "0px" }], { duration: STEP_MS, easing: "ease-in-out" });
  }
  // the awning's edge flaps in the wind
  const img = el.querySelector("[data-stall] img");
  if (d.wind >= 2 && d.level > 0 && img) {
    const f = stallFrame(d.level, d.v, false), w = S.stall.w;
    run.fx(img, [{ transform: `translateX(${-f * w}px)` }, { transform: `translateX(${-(f + 2) * w}px)` }], { duration: d.wind > 2 ? 500 : 900, easing: "steps(2)", iterations: Infinity });
  }
}
const stallData = (ctx, p) => ({
  level: p.level, lamp: p.lamp, look: lookOf(p), wind: windOf(ctx), hot: ctx.band === "hot",
  v: ctx.family === "rain" || ctx.family === "storm" ? 1 : ctx.family === "snow" ? 2 : 0,
});
// The stall's level and lamp as one key: a change of either cross-fades.
const lookOf = (d) => `${d.level}${d.lamp ? 1 : 0}`;
// Redraw the stall with data; a new level or lamp fades in over ms while the
// old picture fades out (never a dip or a cut). → a Promise (the fade).
function restock(run, S, d, data, ms = 2000) {
  const look = lookOf({ ...d.data, ...data });
  if (d.data.look === look) { set({ run, S, d, V: run.om }, data); return Promise.resolve(true); }
  if (d === run.om.still) {
    const old = d.el.cloneNode(true);
    delete old.dataset.sfStill;
    d.el.before(old);
    Object.assign(d.data, data, { look });
    draw(run, S, d.el, d.data);
    const o = { duration: ms, easing: "ease-in-out", fill: "forwards" };
    run.fx(d.el, [{ opacity: 0 }, { opacity: 1 }], o);
    const gone = () => { old.remove(); d.fading = null; return !run.dead; };
    return (d.fading = run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o).finished.then(gone, gone));
  }
  // the new look is written by the fade itself (written first, it would
  // find nothing to change)
  const { look: _, ...rest } = data;
  Object.assign(d.data, rest);
  return fadeFrame(run, d, look, ms, "look");
}
// The card for the stall: the widest with room over it for it and a buyer
// at either end; else one wide enough with the stall held at its left end.
function stallCard(cards) {
  const fit = (w) => {
    const ok = cards.filter((c) => c.top < innerHeight * 0.85 && c.width >= w);
    const high = ok.filter((c) => c.room == null || c.room >= BOX_H);
    const list = (high.length ? high : ok).sort((a, b) => b.width - a.width || a.top - b.top);
    return blankFirst(list, { w: BOX_W, up: BOX_H - 2 })[0];
  };
  const wide = fit(250);
  if (wide) return { card: wide, slide: true };
  const c = fit(190);
  return c ? { card: c, slide: false } : null;
}
function stallOn(run, S, ctx, p) {
  // only on a card the figures walk on (never a stand-in of one row of
  // cards: the figures play at the foot of the screen then, and so does it)
  const V = run.om, data = stallData(ctx, p), cards = DECOR.forPass(run.owner);
  let d = propLive(V.stall);
  if (d && !cards.some((c) => c.el === V.el)) { DECOR.retire(d); V.stall = d = null; return null; }
  if (d) {
    restock(run, S, d, { ...data, seller: !V.gone, pose: F.stand, bunch: null });
    return d;
  }
  const pick = stallCard(cards);
  if (!pick) return null;
  V.el = pick.card.el;
  d = V.stall = run.decorate({
    id: "stall", zone: "top-left", w: BOX_W, h: BOX_H, inset: 8, sink: 2, slide: pick.slide,
    pick: onCardEl(pick.card.el), grow: fadeIn, leave: fadeOut,
    data: { ...data, seller: !V.gone, pose: F.stand, bunch: null, open: 1 },
    draw: (box) => {
      box.data.open = places(box.card, box).open;
      draw(run, S, box.el, box.data);
    },
  });
  return d;
}
// Without a card for it, the stall stands at the bottom left of the screen:
// it fades in on its first draw and out as the window ends.
function stallStage(run, S, ctx, p) {
  const V = run.om;
  if (!V.still || !V.still.el.isConnected) {
    const el = document.createElement("div");
    el.style.cssText = `position:absolute;left:0;top:0;width:${BOX_W}px;height:${BOX_H}px;transform:translate(8px,calc(100vh - ${BOX_H}px))`;
    el.dataset.sfStill = "stall";
    run.stage.appendChild(el);
    V.still = { el, data: {} };
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" });
    run.atEnd(() => (el.isConnected ? run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 2000, fill: "forwards" }).finished : true));
  }
  const data = { ...stallData(ctx, p), seller: !V.gone, pose: F.stand, bunch: null, open: 1 };
  if (V.still.data.look == null) { Object.assign(V.still.data, data); draw(run, S, V.still.el, V.still.data); }
  else restock(run, S, V.still, data);
  return V.still;
}
// Change the standing picture (a pose, the seller in or out).
function set(X, data) {
  const { run, S, d } = X;
  if (d === X.V.still) { Object.assign(d.data, data); draw(run, S, d.el, d.data); }
  else propSet(run, d, data, false);
}
function windowOn(run, S, ctx) {
  const V = run.om;
  if (propLive(V.win)) return V.win;
  const all = DECOR.forDecor(run.owner).filter((c) => c.top < innerHeight * 0.85 && (c.room == null || c.room >= S.window.h - 2));
  const other = all.filter((c) => c.el !== V.el && c.width >= 110);
  const stallBox = propLive(V.stall) && firstBox(V.stall);
  const c = blankFirst(other, { w: S.window.w, up: S.window.h - 2 })[0] || all.find((k) => k.el === V.el && k.width >= 340);
  if (!c) return null;
  const same = c.el === V.el;
  V.winEl = c.el;
  return (V.win = run.decorate({
    id: "window", zone: same && stallBox && places(stallBox.card, stallBox).open < 0 ? "top-left" : "top-right",
    w: S.window.w, h: S.window.h, inset: 12, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    keep: () => cell(run.ctx()) === 5,
    data: { v: ctx.family === "snow" ? 1 : 0 },
    draw: (box) => { box.el.innerHTML = steadyGlowHtml(48, S.window.w / 2, S.window.h / 2, { opacity: 0.6 }) + frameHtml(S.window, box.data.v, 0, 0, { attrs: "data-window" }); },
  }));
}

// ---- the figures
function person(X, C, kind) {
  const { run, S, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  // under an umbrella the front hand is held forward and the shaft, in
  // front of the face, ends in it
  const wet = look.acc === "umbrella";
  const dress = (el) => LOOKS.dress(run, el, look, { umbrella: [6, -14], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: 60, mouth: [7, 10] });
  return C.actor(S[wet ? `${kind}Wet` : kind], WHO[kind].name, { speed: 58 * k, cycle: 480 / k, dress });
}
const BUNCH = [14, 12], STEM = [18, 0], PAIL_AT = [14, 22];
// What a figure holds (one thing at a time), and putting it down.
const hold = (a, sp, at, f = 0) => (a.held = wearFrame(a.el, sp, at[0], at[1], "prop", f));
const pinBunch = (X, a, f) => hold(a, X.S.bouquet, BUNCH, f);
// The stem is held up in the raised hand, standing (F.raise), walking
// (a.carry: F.upWalk) and in a hop (the jump's hand is there too).
const pinStem = (X, a) => { a.carry = F.upWalk; return hold(a, X.S.carnation, STEM); };
const letGo = (a) => { if (a.held) a.held.remove(); a.held = null; a.carry = null; };
// Off the screen (or faded out on a card) and gone at once: a figure that has
// left does not wait out the scene unseen.
const away = async (C, a, d) => { await $(C.exit(a, d)); a.el.remove(); return true; };
const fadeAway = async (Y, a, d) => { await $(routeStepOut(Y, a, d)); a.el.remove(); return true; };
const gc = (L) => (L.c ? L : null);
const go = (C, a, L, x) => $(C.walk(a, gc(L), x));
const face = (C, a, d, f = F.stand) => C.pose(a, f, d);
// In at x on leg L, from under the strip (from the screen's edge without cards).
async function arrive(C, a, L, x, d) {
  if (L.c) return $(C.drop(a, L, x, d));
  C.place(a, C.vw + a.w, L.y, d);
  return go(C, a, L, x);
}
// Where a buyer comes in on the open side: at most 220 px out.
const startX = (P, spot) => spot + P.open * Math.max(0, Math.min(220, (P.far - spot) * P.open));
// Home: back the way they came, on to the next card, and off.
async function goHome(X, C, a) {
  const { L, P, next } = X;
  await go(C, a, L, a.x + P.open * Math.max(0, (P.far - a.x) * P.open));
  if (next) {
    const x = onLeg(next, a.x);
    const far = x - next.x0 > next.x1 - x ? next.x0 : next.x1;
    await $(legHop(C, a, { ...next, x0: x }, F.jump));
    await go(C, a, next, far);
    return away(C, a, far === next.x0 ? -1 : 1);
  }
  return away(C, a, P.open);
}
// A bucket comes into the hands, or leaves them, in a fade.
const pailFade = (run, a, from, to, ms) => run.fx(a.held, [{ opacity: from }, { opacity: to }], { duration: ms, fill: "forwards" });
// The seller bends to the flowers, comes up with the bunch and passes it over
// to a buyer standing at the stall.
async function serve(X, C, a, f) {
  const { run, P, L, S, d } = X;
  const drawn = () => (d === X.V.still ? d.el : firstBox(d)?.el)?.querySelector("[data-bunch]");
  face(C, a, -P.open, F.offer);
  set(X, { pose: F.bend });
  await $(C.wait(600));
  set(X, { pose: F.cradle, bunch: f });
  const held = drawn();
  if (held) run.fx(held, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  await $(C.wait(500));
  // it leaves her from where it is drawn
  const r = drawn()?.getBoundingClientRect(), o = run.stage.getBoundingClientRect();
  const from = r ? { x: r.left + r.width / 2 - o.left, y: r.bottom - o.top } : { x: P.seller + P.open * 8, y: L.y - 6 };
  set(X, { pose: F.offer, bunch: null });
  await $(C.toss(S.bouquet, f, from, { x: a.x - P.open * 8, y: L.y - 4 }, 12, 800));
  pinBunch(X, a, f);
  face(C, a, -P.open, F.cradle);
  set(X, { pose: F.stand });
  await $(C.wait(1500));
}
async function buy(X, C, kind, f) {
  const a = person(X, C, kind), P = X.P;
  await arrive(C, a, X.L, startX(P, P.buyer), -P.open);
  await go(C, a, X.L, P.buyer);
  await serve(X, C, a, f);
  return goHome(X, C, a);
}
// A woman passing with flowers: along another card; with none, out on the
// open side of the stall's card and back.
async function passer(X, C, kind, f, delay = 0) {
  const { P } = X, other = X.other, a = person(X, C, kind);
  await $(C.wait(delay));
  pinBunch(X, a, f);
  if (other) {
    const d = X.seq % 2 ? -1 : 1, Y = { C, L: other };
    await routeStepIn(Y, a, d > 0 ? other.x0 : other.x1, d, 700, other.y, F.stand);
    await go(C, a, other, d > 0 ? other.x1 - 26 : other.x0 + 26);
    return fadeAway(Y, a, d);
  }
  const Y = { C, L: X.L }, turn = P.buyer + P.open * Math.max(0, Math.min(30, (P.far - P.buyer) * P.open));
  if (!X.L.c) { C.place(a, C.vw + a.w, X.L.y, -1); await go(C, a, X.L, turn); await go(C, a, X.L, C.vw + a.w); a.el.remove(); return true; }
  await routeStepIn(Y, a, P.far, -P.open, 700, X.L.y, F.stand);
  await go(C, a, X.L, turn);
  await go(C, a, X.L, P.far);
  return away(C, a, P.open);
}
// Both at once on two cards, else one after the other.
const both = (X, C, first, second) => (X.other ? Promise.all([first(), second()]) : first().then(second));

// The seller goes out for a bucket and sets it down; the stall fills.
async function fetch1(X, C, to) {
  const { S, P, L, D } = X;
  if (X.d.data.level >= to) return true;
  const a = person(X, C, "seller");
  C.place(a, P.seller, L.y, P.open);
  face(C, a, P.open);
  set(X, { seller: false });
  const out1 = P.seller + P.open * Math.max(60, Math.min(160, (P.far - P.seller) * P.open));
  await go(C, a, L, L.c ? (P.open > 0 ? Math.min(out1, P.far) : Math.max(out1, P.far)) : out1);
  face(C, a, P.open, F.bend);
  hold(a, S.pail, PAIL_AT);
  pailFade(X.run, a, 0, 1, 300);
  await $(C.wait(500));
  await go(C, a, L, P.seller);
  face(C, a, -P.open, F.bend);
  await $(C.wait(900));
  // the bucket goes from her hands as the fuller stall comes
  restock(X.run, S, X.d, { level: to }, 500);
  pailFade(X.run, a, 1, 0, 500);
  diaryMark(D, "level", to);
  await $(C.wait(500));
  letGo(a);
  await $(C.wait(200));
  set(X, { seller: true });
  a.el.remove();
  return true;
}
// The seller at her stall: [pose, ms] in turn.
async function tend(X, C, list) {
  for (const [pose, ms] of list) {
    set(X, { pose });
    await $(C.wait(ms));
  }
  set(X, { pose: F.stand });
  return true;
}
const SORT = [[F.bend, 1400], [F.stand, 900], [F.bend, 1400], [F.stand, 1600]];
const RUB = [[F.rub, 500], [F.offer, 300], [F.rub, 500], [F.offer, 300], [F.rub, 700]];
const chilly = (ctx) => ctx.band === "freezing" || ctx.band === "cold";

const SCENES = {
  async setup(X, C, main) {
    if (main) { await fetch1(X, C, 2); return tend(X, C, chilly(X.ctx) ? RUB : SORT.slice(0, 2)); }
    await tend(X, C, SORT);
    if (chilly(X.ctx)) await tend(X, C, RUB);
    return tend(X, C, [[F.raise, 900], [F.stand, 2500]]);
  },
  async open(X, C, main) {
    if (main) { await fetch1(X, C, 3); return buy(X, C, "young", 1); }
    return Promise.all([passer(X, C, "colleague", 2), tend(X, C, SORT)]);
  },
  async buy(X, C, main) {
    if (main) return both(X, C, () => buy(X, C, "young", 2), () => passer(X, C, "older", 0, X.other ? 1500 : 0));
    const V = X.run.om, P = X.P;
    if (!V.man && P.room >= 86) return forHer(X, C);
    return buy(X, C, "older", 0);
  },
  async home(X, C, main) {
    if (main) return both(X, C, () => buy(X, C, "young", 2), () => passer(X, C, "older", 0).then(() => passer(X, C, "colleague", 1)));
    // the carnation once a window, and a bouquet carried by meanwhile
    if (!X.V.carn && X.P.room >= 86) { X.V.carn = true; return both(X, C, () => carnation(X, C), () => passer(X, C, "colleague", 1, X.other ? 2500 : 0)); }
    return both(X, C, () => buy(X, C, "colleague", 0), () => passer(X, C, "young", 1, X.other ? 2500 : 0));
  },
  async last(X, C, main) {
    if (main) return both(X, C, () => buy(X, C, "colleague", 0), () => passer(X, C, "young", 2, X.other ? 2000 : 0));
    return buy(X, C, "older", 1);
  },
  async close(X, C, main) {
    const V = X.run.om, walker = () => evening(X, C, main ? "young" : "colleague", main ? 2 : 0);
    if (!main || V.gone) return walker();
    const leave = async () => {
      await $(C.wait(4000));
      const a = person(X, C, "seller");
      C.place(a, X.P.seller, X.L.y, X.P.open);
      face(C, a, X.P.open);
      set(X, { seller: false });
      V.gone = true;
      diaryMark(X.D, "gone");
      face(C, a, -X.P.open, F.bend);
      hold(a, X.S.pail, PAIL_AT);
      pailFade(X.run, a, 0, 1, 300);
      await $(C.wait(700));
      if (X.L.c) { await go(C, a, X.L, X.P.far); return away(C, a, X.P.open); }
      return go(C, a, X.L, C.vw + a.w);
    };
    // on the stall's own card (or along the bottom) the walker is gone first
    return X.winLeg && X.winLeg.c.el !== V.el ? Promise.all([walker(), leave()]) : walker().then(leave);
  },
};
// The man buys and hands the bunch to the colleague, a nod, and they part:
// she goes home first, then he. Once a window.
async function forHer(X, C) {
  const { P, L, S } = X, a = person(X, C, "man");
  await arrive(C, a, L, startX(P, P.buyer), -P.open);
  await go(C, a, L, P.buyer);
  await serve(X, C, a, 2);
  face(C, a, P.open, F.cradle);
  const b = person(X, C, "colleague");
  await arrive(C, b, L, startX(P, P.friend), -P.open);
  await go(C, b, L, P.friend);
  face(C, a, P.open, F.offer);
  face(C, b, -P.open, F.offer);
  letGo(a);
  await $(C.toss(S.bouquet, 2, { x: a.x + P.open * 10, y: L.y - 6 }, { x: b.x - P.open * 8, y: L.y - 6 }, 10, 700));
  pinBunch(X, b, 2);
  X.run.om.man = true;
  face(C, a, P.open);
  face(C, b, -P.open, F.cradle);
  await $(C.wait(500));
  nod(X.run, a);
  nod(X.run, b);
  await $(C.wait(1100));
  await goHome(X, C, b);
  return away(C, a, P.open);
}
// The young woman hands the older one a single red carnation; the older one
// walks on with it held up.
async function carnation(X, C) {
  const { P, L, S } = X, a = person(X, C, "older"), b = person(X, C, "young");
  await arrive(C, a, L, startX(P, P.buyer), -P.open);
  await go(C, a, L, P.buyer);
  face(C, a, P.open);
  pinStem(X, b);
  await arrive(C, b, L, startX(P, P.friend), -P.open);
  await go(C, b, L, P.friend);
  face(C, b, -P.open, F.raise);
  face(C, a, P.open, F.offer);
  await $(C.wait(600));
  letGo(b);
  await $(C.toss(S.carnation, 0, { x: b.x - P.open * 12, y: L.y - 14 }, { x: a.x + P.open * 12, y: L.y - 14 }, 8, 700));
  pinStem(X, a);
  face(C, a, P.open, F.raise);
  face(C, b, -P.open);
  nod(X.run, a);
  await $(C.wait(1500));
  await away(C, b, P.open);
  return goHome(X, C, a);
}
// Evening: a woman walks home with flowers, stops by the lit window, and
// goes back the way she came.
async function evening(X, C, kind, f) {
  const a = person(X, C, kind), w = X.winLeg;
  pinBunch(X, a, f);
  if (!w) {
    const P = X.P;
    if (!X.L.c) { C.place(a, C.vw + a.w, X.L.y, -1); await go(C, a, X.L, P.buyer); await $(C.wait(1500)); return go(C, a, X.L, C.vw + a.w); }
    await arrive(C, a, X.L, startX(P, P.buyer), -P.open);
    await go(C, a, X.L, P.buyer);
    await $(C.wait(1500));
    return goHome(X, C, a);
  }
  const Y = { C, L: w };
  await routeStepIn(Y, a, w.from, w.d, 700, w.y, F.stand);
  await go(C, a, w, w.stop);
  face(C, a, w.d);
  await $(C.wait(2600));
  await go(C, a, w, w.from);
  return away(C, a, -w.d);
}
// The walk past the window: from the roomier side of it up to it.
function windowLeg(cards, V, stallBox) {
  const box = propLive(V.win) && firstBox(V.win);
  if (!box) return null;
  const c = cards.find((k) => k.el === box.card.el);
  if (!c) return null;
  let lo = c.l + 18, hi = c.r - 18;
  if (stallBox && c.el === V.el) { if (stallBox.x < box.x) lo = Math.max(lo, stallBox.x + stallBox.w + 18); else hi = Math.min(hi, stallBox.x - 18); }
  const left = box.x - 20 - lo, right = hi - (box.x + box.w + 20);
  if (Math.max(left, right) < 30) return null;
  const d = left >= right ? 1 : -1, stop = d > 0 ? box.x - 20 : box.x + box.w + 20;
  return { c, x0: lo, x1: hi, y: c.top - (c.cap ? 2 : 0), d, stop, from: d > 0 ? Math.max(lo, stop - 170) : Math.min(hi, stop + 170) };
}
const legOf = (c) => ({ c, x0: c.l + 18, x1: c.r - 18, y: c.top - (c.cap ? 2 : 0) });
// The card to walk home on (lower, or past the open end, and landed on out
// on the open side of the stall) and another one for a passer-by.
function waysOn(cards, V, c0, P) {
  const free = cards.filter((c) => c.el !== V.el && c.el !== V.winEl && c.top < innerHeight * 0.9 && c.r - c.l >= 100 && (c.room == null || c.room >= 44));
  const next = blankFirst(free.filter((c) => (c.top - c0.top > 50 || (P.open > 0 ? c.l >= c0.r - 10 : c.r <= c0.l + 10)) && homeSide(c, P))
    .sort((a, b) => Math.abs(a.top - c0.top) - Math.abs(b.top - c0.top) || Math.abs(a.l - c0.l) - Math.abs(b.l - c0.l)), { w: 32, up: 44 })[0] || null;
  const other = free.find((c) => c !== next) || null;
  return { next: next && legOf(next), other: other && legOf(other) };
}
// A petal or two in the wind, a bee on a bright mild day, water over the
// buckets in the heat.
async function extras(X, C) {
  const { S, ctx, L, P } = X, x = P.open > 0 ? P.seller - 76 : P.seller + 76;
  if (windOf(ctx) >= 2) for (let k = 0; k < 3; k++) {
    await $(C.toss(S.petal, 0, { x: x - 20 + 12 * k, y: L.y - 30 }, { x: x + 40 + 14 * k, y: L.y - 2 }, 18, 1500, { spin: 200 }));
  }
  else if (ctx.band === "hot") for (let k = 0; k < 6; k++) {
    await $(C.toss(S.drop, 0, { x: P.seller - P.open * 12, y: L.y - 34 }, { x: x + P.open * (20 - 8 * k), y: L.y - 22 }, 12, 600));
  }
  else if (ctx.family === "clear" && (ctx.band === "mild" || ctx.band === "warm") && ctx.phase !== "night") {
    let at = { x: x - 40, y: L.y - 34 };
    for (const [dx, dy] of [[-12, -46], [20, -38], [-4, -48], [36, -36]]) {
      const to = { x: x + dx, y: L.y + dy };
      await $(C.toss(S.bee, 0, at, to, 6, 900));
      at = to;
    }
  }
  return true;
}

// ---- one sequence per call: the scene of the time of day
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  const V = run.om || (run.om = { n: {} });
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "osDate");
  const p = plan(ctx, D.st);
  V.gone = p.gone;
  const d = stallOn(run, S, ctx, p) || stallStage(run, S, ctx, p);
  if (d !== V.still && V.still) { V.still.el.remove(); V.still = null; }
  // a new time of day: the stall's change has faded in before anyone comes
  if (d.fading && !(await d.fading)) return;
  if (p.scene === "close") windowOn(run, S, ctx);
  const cards = DECOR.forPass(run.owner);
  const box = d === V.still ? { x: 8, w: BOX_W, card: { left: 0, width: innerWidth } } : firstBox(d);
  if (!box) return;
  const P = places(box.card, box), c0 = d !== V.still && cards.find((c) => c.el === box.card.el);
  const L = c0 ? { c: c0, x0: c0.l, x1: c0.r, y: c0.top - (c0.cap ? 2 : 0) } : { c: null, x0: 0, x1: innerWidth, y: innerHeight - 2 };
  const ways = c0 ? waysOn(cards, V, c0, P) : { next: null, other: null };
  const winLeg = p.scene === "close" ? windowLeg(cards, V, d !== V.still ? box : null) : null;
  // the main sequence stays first until it has played to its end
  const seq = V.n[p.scene] || 0, main = !seq;
  const X = { run, ctx, S, look, V, D, d, P, L, ...ways, winLeg, seq };
  await castPass(run, { side: -P.open, legs: c0 ? [L] : null, stand: F.stand, halt: () => set(X, { seller: !V.gone, pose: F.stand, bunch: null }) }, async (C) => {
    const beat = SCENES[p.scene](X, C, main);
    await Promise.all([beat, p.level && p.scene !== "setup" ? extras(X, C) : true]);
    V.n[p.scene] = seq + 1;
    await $(C.wait(600));
  });
}

defineSeason({
  id: "osmi-mart-rs",
  name: "Osmi mart",
  since: "0.3.4",
  version: 2,
  aka: ["Dan žena"],
  cultures: ["serbia"],
  date: DATE.fixed(3, 8),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the young woman", select: '[data-sf-actor="young"]' },
    decor: { name: "the flower stall", id: "stall", min: 1 },
  },
  internals: { ART, PEOPLE, F, STALL, SCENES: SCENE_NAMES, LEVELS, BOX_W, BOX_H, stallFrame, plan, places, landAt, homeSide },
});
} // end of the show's own code
}
