// Skyfolk 0.3.3, show file "diwali-us": built from src/seasons/diwali-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "diwali-us";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, blankFirst, boxesOf, byTop, cardLeg, cast, castPass, cell, defineSeason, diaryMark, diaryOf, diwali, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, lazyArt, nod, onCardEl, out, ownCard, pen, propDrop, propLeg, propLive, px, routeStepIn, shadesAt, shadesOn, snowTop, steadyGlowHtml, tint, wearFrame, windOf } = K;
{ // the show's own code
// diwali-us: Diwali in the United States, the new-moon night by the Indian almanacs' date for New Delhi (the main day only: a house front with a sill and a step, small clay lamps set in rows and lit at dusk and in the evening, a round pattern of petals laid at the door, a box of sweets taken to the neighbours)
//
// One decoration, the doorstep, on one card: from its closed end a short path
// with four lamps, a gap to stand in, a house front with a window sill and
// its step, another gap, and the floor pattern at the open end. It is
// mirrored so the open end faces the middle of the card. Figures never stand
// on it: they stand in the gaps or past the open end.
//
// The story, by time of day (plan() decides; what a date has seen is kept in
// the diary and only moves forward):
//   small hours "quiet": the lamps wait in a basket; a grown-up looks out.
//   dawn "sweep": the ground before the door is swept.
//   morning "box": the sweets box is filled and closed.
//   afternoon "rangoli": the pattern is laid ring by ring.
//   dusk "light": lamps set on the sill and step, then lit one by one.
//   evening "sweets": the path lamps set and lit, sweets to the neighbours.
// Lamps are still pictures with a still glow: a clay cup that stays as it is,
// and, once lit, its flame and glow over it. Weather changes the flame's lean,
// a cloth awning over the path in rain, the roof's snow and the shared looks;
// no weather stops the day.

// ---- art
const DV_PAL = {
  ...PAL,
  T: "#b5562e", t: "#843a20", q: "#ff8a1f", f: "#ffd54a", // clay, its shade; a flame's edge and core
  h: "#e8d3ab", i: "#cdb285", j: "#8a4b3a", J: "#a9604a", D: "#7a5130", z: "#4d5578", 5: "#232a47", x: "#9fb6cf", // wall, roof, door, panes
  M: "#f29a1f", P: "#c8327a", G: "#3f9a4a", W: "#fff6e6", K: "#3a2030", // marigold, magenta, green, white, the ring outline
  R: "#c23a55", Y: "#e2b23c", C: "#f1dfae", O: "#ee8a1c", // the box: rose red, gold, a pale square, an orange spiral
  c: "#9a6a34", e: "#6f4a22", // basket
  2: "#c68a5e", 3: "#8a5a3a", // two more skin tones
};

// Grown-up, 12 × 18, facing right. Frames: walk 0-3, jump 4, stand 5, reach 6.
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
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const AD_ARMS = [{}, { 9: ".sCCCCCC.s.." }, {}, { 9: ".sCCCCCC.s.." }, { 6: ".s.CCCCCC.s.", 9: "...CCCCCC..." }, {}, { 7: "..CCCCCCCCss", 9: "..sCCCCCC..." }];
const ADULT = AD_ARMS.map((arms, i) => [...fr(AD_TOP, arms), ...AD_LEGS[i]]);
const KID_TOP = ["..........", "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "...ssss...", "..CCCCCC..", "..CCCCCC..", ".sCCCCCCs.", "...LLLL..."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...LL.....", "...BBB...."],
  ["..LL..LL..", "..LL...LL.", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", "..........", ".........."], ["..LL..LL..", "..LL..LL..", "..LL..LL..", ".BBB..BBB."],
  ["..LL..LL..", "..LL..LL..", "..LL..LL..", ".BBB..BBB."],
];
const KID_ARMS = [{}, { 8: "..CCCCCCs." }, {}, { 8: "..CCCCCCs." }, { 6: "s.CCCCCC.s", 8: "..CCCCCC.." }, {}, { 6: "..CCCCCCss", 8: ".sCCCCCC.." }];
const KID = KID_ARMS.map((arms, i) => [...fr(KID_TOP, arms), ...KID_LEGS[i]]);
// Everyday clothes; three skin tones.
const PEOPLE = {
  parent: tint(ADULT, { H: "a", C: "u", L: "k", B: "a" }, "s"),
  kid: tint(KID, { H: "k", C: "e", L: "u", B: "k", s: "2" }, "s"),
  neighbour: tint(ADULT, { H: "k", C: "d", L: "a", B: "k", s: "3" }, "s"),
};

// The house front, 44 × 38: a porch roof, a window with a deep sill, a plain
// door and the step. Frames by the light outside: 0 day, 1 dusk, 2 night.
const HOUSE_W = 44, HOUSE_H = 38;
function house(f) {
  const g = grid(HOUSE_W, HOUSE_H), [P, H, V] = pen(g);
  for (let y = 6; y < 36; y++) H(1, 42, y, y % 6 === 0 ? "i" : "h");
  for (let y = 0; y < 4; y++) H(3 - y, 40 + y, y, y % 2 ? "J" : "j");
  H(0, 43, 4, "j"); H(0, 43, 5, "i");
  const pane = ["x", "z", "5"][f];
  for (let y = 9; y < 23; y++) H(3, 21, y, pane);
  H(2, 22, 8, "w"); V(2, 8, 22, "w"); V(22, 8, 22, "w"); V(12, 9, 22, "w"); H(3, 21, 15, "w");
  H(1, 23, 23, "w"); H(1, 23, 24, "i");
  for (let y = 11; y < 36; y++) H(27, 37, y, "D");
  H(26, 38, 10, "w"); V(26, 10, 35, "w"); V(38, 10, 35, "w"); P(35, 23, "y");
  H(0, 43, 36, "w"); H(0, 43, 37, "i");
  return out(g);
}
// A lamp: a shallow clay cup, 5 wide, its lip to the right, with its wick.
const LAMP = [[".....", ".....", "...k.", "TTTTT", ".tTt."]];
// Its flame, drawn over the wick and never mirrored, so that in wind every
// flame leans the same way: 0 still, 1 leaning two pixels to the left.
const FLAME = [["..q..", ".qf.."], ["q....", ".qf.."]];
// The floor pattern, 22 × 8: a flat circle seen from the side, in rings and
// petal points, the same turned left to right and top to bottom. Frame k
// holds k steps: 0 the heart, then the next ring, the outer ring, the points.
function rangoli(k) {
  const g = grid(22, 8), [P] = pen(g);
  const ring = (rx, ry, ch) => {
    for (let y = 0; y < 8; y++) for (let x = 0; x < 22; x++) {
      const d = Math.hypot((x - 10.5) / rx, (y - 3.5) / ry);
      if (d <= 1) P(x, y, ch);
    }
  };
  if (k >= 4) ring(11, 4, "K");
  if (k >= 3) ring(10, 3.6, "G");
  if (k >= 2) { ring(7.5, 2.8, "W"); ring(5.5, 2.1, "P"); }
  if (k >= 1) ring(2.8, 1.2, "M");
  if (k >= 4) for (const [x, y] of [[2, 3], [5, 1], [8, 0], [2, 4], [5, 6], [8, 7]]) { P(x, y, "M"); P(21 - x, y, "M"); }
  return out(g);
}
const RANGOLI = [1, 2, 3, 4].map(rangoli);
// The sweets box, 12 × 7: 0 open and empty, 1 open and full, 2 closed.
const BOX = [
  ["............", "............", "............", "YYYYYYYYYYYY", "YKKKKKKKKKKY", "YRRRRRRRRRRY", "YRRRRRRRRRRY"],
  ["............", "............", ".CC.OO.CC.O.", "YCCYOOYCCYOY", "YCCYOOYCCYOY", "YRRRRRRRRRRY", "YRRRRRRRRRRY"],
  ["............", "............", "............", "YYYYYYYYYYYY", "YRRRRYYRRRRY", "YRRRRYYRRRRY", "YYYYYYYYYYYY"],
];
const BASKET = [["..TT..TT..", ".TTTTTTTT.", "cccccccccc", "cecececece", ".cccccccc."]];
const BROOM = [["...a", "...a", "...a", "..a.", "..a.", "..a.", ".a..", ".a..", "lll.", "llll", "llll"]];
const BOWL = [["MPWMPW", "cccccc", ".cccc."]];
const TAPER = [["....a", "...a.", "..a..", ".a...", "a...."]];
const TRAY = [["..k....k....k..", "TTTT.TTTTT.TTTT", ".tt...tTt...tt.", "aaaaaaaaaaaaaaa"]]; // three lamps, not yet lit
const art = (frames, o) => ({ frames, pal: DV_PAL, ...o });
const ART = {
  parent: art(PEOPLE.parent), kid: art(PEOPLE.kid), neighbour: art(PEOPLE.neighbour),
  parentSnow: art(snowTop(PEOPLE.parent, { rel: true }), { ring: false }),
  kidSnow: art(snowTop(PEOPLE.kid, { rel: true }), { ring: false }),
  neighbourSnow: art(snowTop(PEOPLE.neighbour, { rel: true }), { ring: false }),
  // the glasses are found on the untinted frames: their faces read "sks" in every skin tone
  parentShades: art(shadesOn(ADULT, shadesAt([], true)), { ring: false }),
  kidShades: art(shadesOn(KID, shadesAt([], true)), { ring: false }),
  neighbourShades: art(shadesOn(ADULT, shadesAt([], true)), { ring: false }),
  house: art([0, 1, 2].map(house)), lamp: art(LAMP), flame: art(FLAME), rangoli: art(RANGOLI), box: art(BOX),
  basket: art(BASKET), broom: art(BROOM), bowl: art(BOWL), taper: art(TAPER, { ring: false }), tray: art(TRAY),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SILL = 6, PATH = 4, RINGS = 4; // lamps on the sill and step (three each), lamps on the path, steps of the pattern
const SCENE_AT = ["quiet", "sweep", "box", "rangoli", "light", "sweets"]; // by cell(ctx)
// What the doorstep shows as a sequence opens, from the time of day and what
// the date has seen; nothing runs backwards from one time to the next.
function plan(ctx, st = {}) {
  const c = cell(ctx), scene = SCENE_AT[c];
  const rings = c < 3 ? 0 : c === 3 ? st.rings || 0 : RINGS;
  const set = c < 4 ? 0 : c === 4 ? st.set || 0 : SILL, lit = c < 4 ? 0 : c === 4 ? st.lit || 0 : SILL;
  const path = c < 5 ? 0 : st.path || 0, pathLit = c < 5 ? 0 : st.pathLit || 0;
  const box = c < 2 ? "none" : c === 2 ? (st.box ? "closed" : "open") : c === 5 && st.away ? "none" : "closed";
  const basket = c < 4 || (c === 4 && !set); // at the closed end, before the path lamps are set there
  return {
    scene, c, rings, set, lit, path, pathLit, box, basket,
    full: c === 2 && !!st.full, panes: c === 0 || c === 5 ? 2 : c === 4 || c === 1 ? 1 : 0,
    lean: windOf(ctx) >= 2, awning: ctx.family === "rain" || ctx.family === "storm", snow: ctx.family === "snow", fog: ctx.family === "fog",
  };
}

// ---- the doorstep: one decoration, drawn from data.v (a plan); mirrored so
// that its open end faces the middle of the card
const WIDE = 260, SMALL = 204, BOXH = 80;
// The places of the parts in a box w px wide, from the closed end: the lamps
// of the path, the gap A, the house, the gap B, the pattern; C is past the end
// (N, the neighbour's, beyond it).
function layout(w) {
  const full = w >= WIDE, a = full ? 56 : 0, hx = a + 34, b = hx + 88;
  return { full, hx, A: full ? a + 17 : 16, B: b + 17, C: w + 18, N: w + 50, pattern: b + 34, path: [0, 14, 28, 42] };
}
// Where the lamps and the basket stand in a box w x h, from the closed end
// (each 14 px square): three on the sill and three on the step; the path's
// four on the ground at the closed end, or in a narrow box a second row on
// the step, behind the first and closer set; the basket at the closed end,
// or on the sill.
const LAMP_PX = 14;
function spots(w, h) {
  const L = layout(w), sill = h - HOUSE_H * 2 + 46 - LAMP_PX, step = h - LAMP_PX;
  return {
    row: [0, 1, 2, 3, 4, 5].map((i) => ({ x: L.hx + 2 + (i % 3) * 14, y: i < 3 ? sill : step })),
    path: L.path.map((x, i) => (L.full ? { x, y: step } : { x: L.hx + 5 + i * 12, y: step - 6 })),
    basket: L.full ? { x: L.path[1], y: h - 14 } : { x: L.hx + 12, y: sill },
  };
}
const mirrored = (box) => box.x + box.w / 2 > box.card.left + box.card.width / 2 + 1;
// A part w px wide at x from the closed end, in a box boxW wide.
const at = (flip, boxW, x, w) => (flip ? boxW - x - w : x);
function drawStep(box) {
  const S = sprites(), v = box.data.v, L = layout(box.w), Q = spots(box.w, box.h), flip = mirrored(box), place = (x, w) => at(flip, box.w, x, w);
  let h = frameHtml(S.house, v.panes, place(L.hx - 2, S.house.w), box.h - S.house.h, { flip, attrs: 'data-k="house"' });
  // The cup is the same picture lit or not, so lighting it never redraws it:
  // only the flame and its glow are new, keyed apart, and come up together.
  const lamp = ({ x, y }, lit, key) => {
    const px0 = place(x, S.lamp.w), wick = px0 + (flip ? 4 : 8), cup = frameHtml(S.lamp, 0, px0, y, { flip, attrs: `data-k="${key}" data-lit="${lit ? 1 : 0}"` });
    if (!lit) return cup;
    const glow = steadyGlowHtml(v.fog ? 30 : 20, wick + 1 - (v.lean ? 4 : 0), y + 4, { opacity: v.fog ? 0.55 : 0.36, attrs: `data-k="glow-${key}"` });
    return glow + cup + frameHtml(S.flame, v.lean ? 1 : 0, wick - 6, y, { attrs: `data-k="flame-${key}"` });
  };
  // the path first (in a narrow box its row stands behind the step's), then the sill and the step
  for (let i = 0; i < v.path; i++) h += lamp(Q.path[i], i < v.pathLit, `path${i}`);
  for (let i = 0; i < v.set; i++) h += lamp(Q.row[i], i < v.lit, `row${i}`);
  if (v.awning && L.full) h += `<div data-k="awning" style="position:absolute;left:${place(0, 58)}px;top:${box.h - 34}px;width:58px;height:7px;background:repeating-linear-gradient(90deg,#c23a55 0 8px,#f1dfae 8px 16px);border:1px solid #33201f"></div>`
    + [2, 54].map((x, i) => `<div data-k="awning-post${i}" style="position:absolute;left:${place(x, 2)}px;top:${box.h - 27}px;width:2px;height:27px;background:#8b5a2e"></div>`).join("");
  if (v.snow) h += `<div data-k="snow" style="position:absolute;left:${place(L.hx + 2, 86)}px;top:${box.h - HOUSE_H * 2}px;width:86px;height:4px;background:#fff;border-radius:3px"></div>`;
  if (v.box !== "none") h += frameHtml(S.box, v.box === "closed" ? 2 : v.full ? 1 : 0, place(L.hx + 62, S.box.w), box.h - S.box.h, { attrs: `data-k="box" data-box="${v.box}"` });
  if (v.basket) h += frameHtml(S.basket, 0, place(Q.basket.x, S.basket.w), Q.basket.y, { attrs: 'data-k="basket"' });
  if (v.rings) h += frameHtml(S.rangoli, v.rings - 1, place(L.pattern, S.rangoli.w), box.h - S.rangoli.h + 2, { attrs: `data-k="rangoli" data-rings="${v.rings}"` });
  box.el.innerHTML = h;
}
// A change to the doorstep's view, redrawn at once; what is new (by its key
// alone) fades in to its own opacity, and what was there stays as it was.
function show(run, d, patch) {
  if (!propLive(d)) return;
  const had = new Set(boxesOf(d).flatMap((b) => [...b.el.querySelectorAll("[data-k]")].map((e) => e.dataset.k)));
  d.data.v = { ...d.data.v, ...patch };
  DECOR.redraw(d);
  for (const b of boxesOf(d)) for (const e of b.el.querySelectorAll("[data-k]")) if (!had.has(e.dataset.k)) run.fx(e, [{ opacity: 0.001 }, { opacity: +(e.style.opacity || 1) }], { duration: 400 });
}
// The doorstep's card, kept for the window.
function doorstep(run, v) {
  const H = run.dv;
  if (propLive(H.d) && firstBox(H.d)) { show(run, H.d, v); return H.d; }
  if (H.d && !H.d.dead) DECOR.retire(H.d);
  const own = ownCard(run), cards = DECOR.forDecor(run.owner).filter((c) => c.el !== own && c.top >= 0 && c.top < innerHeight * 0.8);
  const roomy = (c) => (c.room != null ? c.room : c.top - KEEP.y) >= BOXH;
  let w = WIDE, list = byTop(cards, (c) => c.width >= WIDE + 8);
  if (!list.length) { w = SMALL; list = byTop(cards, (c) => c.width >= SMALL + 4); }
  if (!list.length) return (H.d = null);
  const spot = { w, up: BOXH - 2 };
  const card = blankFirst([...list.filter(roomy), ...list.filter((c) => !roomy(c))], spot)[0];
  const el = card.el;
  H.d = run.decorate({
    id: "doorstep", zone: "centre-top", at: Math.max(0.2, 0.5 - 24 / card.width), inset: 2, sink: 2, w, h: BOXH,
    pick: onCardEl(el), grow: fadeIn, leave: fadeOut, data: { v }, draw: drawStep,
  });
  return H.d;
}

// ---- the people
const STAND = 5, REACH = 6;
const HOLD = { parent: [20, 17], kid: [16, 14], neighbour: [20, 17] }; // where the hands are, facing right
const WHO = { parent: { name: "parent" }, kid: { name: "kid" }, neighbour: { name: "neighbour" } }; // data-sf-actor
function actor(X, kind) {
  const { C, S, run, look, ctx } = X, k = look.hurry ? LOOKS.HURRY : 1;
  const shades = ctx.phase === "night" || ctx.phase === "dusk" ? null : S[kind + "Shades"];
  // the umbrella's shaft just in front of the face, at the hand
  const dress = (el) => LOOKS.dress(run, el, look, { umbrella: kind === "kid" ? [2, -12] : [4, -14], strips: { snow: S[kind + "Snow"], shades }, glow: 50, mouth: kind === "kid" ? [6, 9] : [8, 9] });
  return C.actor(S[kind], WHO[kind].name, { speed: 56 * k, cycle: 480 / k, dress });
}
// Something in the hands (the box at the middle, its foot on them).
const give = (X, a, kind, sp, look, f = 0) => wearFrame(a.el, sp, HOLD[kind][0] - Math.round(sp.w / 2), HOLD[kind][1] - sp.h + 6, look, f);
// Something in the hands that is put down again (propDrop takes it off).
const pin = (X, a, kind, sp, look) => X.run.wear(a.el, sp, HOLD[kind][0] - Math.round(sp.w / 2), HOLD[kind][1] - sp.h + 6, look);
const stepIn = (X, a, x, d) => routeStepIn(X, a, x, d, 700, X.L.y, STAND);
const stepOut = (X, ...list) => Promise.all(list.filter(Boolean).map((a) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], 600)));
const wait = (X, ms) => $(X.C.wait(ms));
// The places on the card from the doorstep's real box: A and B in its gaps,
// C past its open end and N, a visitor's, beyond C (each null without room
// there). o: the way to the open end; full: the wide box, whose path and
// basket lie beyond A at the closed end (in a narrow one they are on the
// house, the other way from A).
function places(box) {
  const L = layout(box.w), flip = mirrored(box), o = flip ? -1 : 1;
  const x = (u) => box.x + (flip ? box.w - u : u);
  const fits = (u) => u - 16 >= box.card.left && u + 16 <= box.card.left + box.card.width;
  const c = fits(x(L.C)) ? x(L.C) : null;
  return { o, full: L.full, A: x(L.A), B: x(L.B), C: c, N: c != null && fits(x(L.N)) ? x(L.N) : null };
}

// ---- the scenes (X: the run, the cast, the leg, the doorstep, the diary)
const SCENES = {
  async quiet(X) {
    const { P } = X, a = actor(X, "parent"), d = P.full ? -P.o : P.o; // towards the basket
    await stepIn(X, a, P.A, d);
    await wait(X, 1600);
    nod(X.run, a);
    await wait(X, 1200);
    X.C.pose(a, REACH, d);
    await wait(X, 2200);
    X.C.pose(a, STAND, d);
    await wait(X, 1400);
    await stepOut(X, a);
    return wait(X, 2500);
  },
  async sweep(X) {
    const { P, S } = X, a = actor(X, "parent");
    wearFrame(a.el, S.broom, 18, a.h - S.broom.h, "broom"); // its head on the ground
    await stepIn(X, a, P.B, P.o);
    for (let i = 0; i < 6; i++) {
      X.C.pose(a, i % 2 ? STAND : REACH, P.o);
      await wait(X, 800);
    }
    nod(X.run, a);
    await wait(X, 800);
    await stepOut(X, a);
    return wait(X, 2000);
  },
  async box(X) {
    const { P, run, st, D } = X, a = actor(X, "parent"), k = P.C != null ? actor(X, "kid") : null;
    await stepIn(X, a, P.B, -P.o);
    if (k) await stepIn(X, k, P.C, -P.o);
    if (!st.box) {
      X.C.pose(a, REACH, -P.o);
      if (k) X.C.pose(k, REACH, -P.o);
      await wait(X, 1800);
      show(run, X.d, { full: true });
      diaryMark(D, "full");
      await wait(X, 2600);
      show(run, X.d, { box: "closed" });
      diaryMark(D, "box");
    }
    X.C.pose(a, STAND, -P.o);
    if (k) X.C.pose(k, STAND, -P.o);
    await wait(X, 1400);
    nod(run, a);
    if (k) nod(run, k);
    await wait(X, 1400);
    await stepOut(X, a, k);
    return wait(X, 1500);
  },
  async rangoli(X) {
    const { P, S, run, D, st } = X, a = actor(X, "parent"), k = P.C != null ? actor(X, "kid") : null;
    const done = st.rings || 0;
    if (done < RINGS) pin(X, a, "parent", S.bowl, "bowl");
    await stepIn(X, a, P.B, P.o);
    if (k) await stepIn(X, k, P.C, -P.o);
    for (let i = done + 1; i <= RINGS; i++) {
      const who = i === RINGS && k ? k : a, d = who === a ? P.o : -P.o;
      X.C.pose(who, REACH, d);
      await wait(X, 1300);
      show(run, X.d, { rings: i });
      diaryMark(D, "rings", i);
      await wait(X, 900);
      X.C.pose(who, STAND, d);
      await wait(X, 300);
    }
    propDrop(a, "bowl");
    await wait(X, 800);
    nod(run, a);
    if (k) nod(run, k);
    await wait(X, 2000);
    await stepOut(X, a, k);
    return wait(X, 1500);
  },
  async light(X) {
    const { P, S, run, D, st } = X, a = actor(X, "parent"), k = actor(X, "kid");
    await stepIn(X, a, P.A, P.o);
    await stepIn(X, k, P.B, -P.o);
    for (let i = (st.set || 0) + 1; i <= SILL; i++) {
      X.C.pose(a, REACH, P.o);
      show(run, X.d, { set: i, basket: false });
      diaryMark(D, "set", i);
      await wait(X, 550);
    }
    X.C.pose(a, STAND, P.o);
    const from = D.st.lit || 0;
    if (from < SILL) {
      await wait(X, 500);
      pin(X, a, "parent", S.taper, "taper");
      X.C.pose(a, REACH, P.o);
      for (let i = from + 1; i <= SILL; i++) {
        await wait(X, 800);
        show(run, X.d, { lit: i });
        diaryMark(D, "lit", i);
        await wait(X, 400);
      }
      propDrop(a, "taper");
      X.C.pose(a, STAND, P.o);
    } else {
      X.C.pose(k, REACH, -P.o);
      await wait(X, 2500);
      X.C.pose(k, STAND, -P.o);
    }
    await wait(X, 600);
    nod(run, a); nod(run, k);
    await wait(X, 2200);
    await stepOut(X, a, k);
    return wait(X, 1200);
  },
  async sweets(X) {
    const { P, S, run, D } = X;
    if ((D.st.pathLit || 0) < PATH) {
      const a = actor(X, "parent"), k = actor(X, "kid"), d = P.full ? -P.o : P.o; // towards the path's lamps
      await stepIn(X, a, P.A, d);
      await stepIn(X, k, P.B, -P.o);
      for (let i = (D.st.path || 0) + 1; i <= PATH; i++) {
        X.C.pose(a, REACH, d);
        show(run, X.d, { path: i });
        diaryMark(D, "path", i);
        await wait(X, 450);
      }
      pin(X, a, "parent", S.taper, "taper");
      for (let i = (D.st.pathLit || 0) + 1; i <= PATH; i++) {
        await wait(X, 700);
        show(run, X.d, { pathLit: i });
        diaryMark(D, "pathLit", i);
        await wait(X, 300);
      }
      propDrop(a, "taper");
      X.C.pose(a, STAND, d);
      await wait(X, 800);
      await stepOut(X, a, k);
      return carry(X);
    }
    // a neighbour calls and someone goes out, by turns
    const turn = D.st.n || 0;
    diaryMark(D, "n", turn + 1); // as the beat starts
    return turn % 2 === 0 && P.N != null ? visit(X) : carry(X);
  },
};
// The sweets to the neighbours: from the gap beside the step, where the box
// is taken up from the step as it comes into the hands (or, once the step is
// bare, brought out of the house), with a hop over the pattern past its open
// end, along the card (to a neighbour on the next card when there is one)
// and off. The box does not come back to the step.
async function carry(X) {
  const { C, P, S, run, D, L } = X, inside = P.C == null, o = P.o;
  const a = actor(X, "parent"), onStep = X.d.data.v.box !== "none";
  let sweets = onStep ? null : give(X, a, "parent", S.box, "sweets", 2);
  await stepIn(X, a, P.B, -o);
  if (onStep) {
    C.pose(a, REACH, -o);
    await wait(X, 600);
    show(run, X.d, { box: "none" });
    sweets = give(X, a, "parent", S.box, "sweets", 2);
    diaryMark(D, "away");
    await wait(X, 600);
  }
  C.pose(a, STAND, o);
  await wait(X, 400);
  // without room past the open end the box is taken up and away from the gap
  if (!inside) {
    await $(C.jump(a, P.C, L.y, 30));
    C.land(a, L);
    const end = o > 0 ? X.L.c.r - 14 : X.L.c.l + 14;
    if ((end - a.x) * o > 20) await $(C.walk(a, L, end));
  }
  const next = X.other;
  if (next && !inside) {
    const n = actor(X, "neighbour"), g = cardLeg(next, o, 26), nx = (g.x0 + g.x1) / 2;
    await stepIn({ C, L: g }, n, nx + 22 * o, -o);
    await $(C.jump(a, nx - 18 * o, g.y, 30));
    C.land(a, g);
    C.pose(a, REACH, o);
    await wait(X, 700);
    sweets.remove();
    give(X, n, "neighbour", S.box, "sweets", 2);
    C.pose(a, STAND, o);
    nod(run, a); nod(run, n);
    await wait(X, 1100);
    await stepOut(X, n);
  }
  await $(C.exit(a, o));
  return wait(X, 1000);
}
// A neighbour comes with a box, from the open end of the card to N; someone
// steps out at C, beside them, takes it from their hands and carries it in
// with a hop back over the pattern.
async function visit(X) {
  const { C, P, S, run, L } = X, o = P.o, n = actor(X, "neighbour"), end = o > 0 ? L.c.r - 14 : L.c.l + 14;
  const gift = give(X, n, "neighbour", S.box, "sweets", 2);
  await stepIn(X, n, (end - P.N) * o > 0 ? end : P.N, -o);
  await $(C.walk(n, L, P.N));
  C.pose(n, STAND, -o);
  const a = actor(X, "parent");
  await stepIn(X, a, P.C, o);
  nod(run, n);
  await wait(X, 900);
  C.pose(a, REACH, o);
  gift.remove();
  give(X, a, "parent", S.box, "sweets", 2);
  await wait(X, 1400);
  C.pose(a, STAND, o);
  nod(run, a); nod(run, n);
  await wait(X, 1600);
  await Promise.all([stepOut(X, n), $(C.jump(a, P.B, L.y, 30)).then(() => C.land(a, L))]);
  await wait(X, 500);
  await stepOut(X, a);
  return wait(X, 1000);
}
// Without cards, or a doorstep no figure can reach: along the bottom of the
// screen with what the hour needs, the child behind (never in the small hours).
const CARRIED = { quiet: "basket", sweep: "broom", box: "box", rangoli: "bowl", light: "tray", sweets: "box" };
function stroll(X) {
  const { run, side, scene } = X;
  return castPass(run, { side, legs: null }, async (C) => {
    const Y = { ...X, C }, a = actor(Y, "parent");
    if (scene === "sweep") wearFrame(a.el, X.S.broom, 18, a.h - X.S.broom.h, "held");
    else give(Y, a, "parent", X.S[CARRIED[scene]], "held", scene === "box" || scene === "sweets" ? 2 : 0);
    const k = scene === "quiet" ? null : actor(Y, "kid");
    if (k && scene === "sweets") give(Y, k, "kid", X.S.lamp, "held", 0); // a lamp not yet lit
    const first = C.stroll(a, side, 11000);
    const second = k && C.wait(1100).then((ok) => ok && C.stroll(k, side, 11000));
    await Promise.all([first, second]);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), H = run.dv || (run.dv = { seq: 0, d: null }), D = diaryOf(run, "dvDate");
  const side = H.seq++ % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const p = plan(ctx, D.st), look = LOOKS.of(ctx), d = doorstep(run, p);
  const X = { run, S, ctx, p, st: D.st, D, side, look, d, scene: p.scene };
  const at0 = d && propLeg(run, d, 40), pass = DECOR.forPass(run.owner), box = at0 && at0.box;
  if (!box || !pass.some((c) => c.el === box.card.el)) {
    // no figure on the card: the doorstep goes on by itself
    if (d) {
      const n = plan(ctx, { ...D.st, full: true, box: true, rings: RINGS, set: SILL, lit: SILL, path: PATH, pathLit: PATH });
      show(run, d, n);
      if (p.c === 2) { diaryMark(D, "full"); diaryMark(D, "box"); }
      if (p.c === 3) diaryMark(D, "rings", RINGS);
      if (p.c === 4) { diaryMark(D, "set", SILL); diaryMark(D, "lit", SILL); }
      if (p.c === 5) { diaryMark(D, "path", PATH); diaryMark(D, "pathLit", PATH); }
    }
    await stroll(X);
    return run.sleep(1200);
  }
  X.P = places(box);
  const L = { ...at0.leg, c: box.card };
  X.other = byTop(pass, (c) => c.el !== box.card.el && c.width >= 120 && c.top > box.card.top - 8 && (X.P.o > 0 ? c.l >= box.card.r - 4 : c.r <= box.card.l + 4))[0];
  await castPass(run, { side: X.P.o, legs: [L], stand: STAND, speed: 56, cycle: 480 }, async (C) => SCENES[p.scene]({ ...X, C, L }));
  return run.sleep(1500);
}

defineSeason({
  id: "diwali-us",
  name: "Diwali",
  since: "0.3.4",
  aka: ["Festival of Lights"],
  cultures: ["usa"],
  region: ["Indian American communities", "South Asian American communities"],
  date: DATE.diwali(),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the parent", select: '[data-sf-actor="parent"]' },
    decor: { name: "the doorstep", id: "doorstep", min: 1 },
  },
  internals: { ART, sprites, PEOPLE, LAMP, FLAME, RANGOLI, SILL, PATH, RINGS, SCENE_AT, SCENES, WIDE, SMALL, BOXH, HOUSE_W, plan, layout, spots, places, house, rangoli },
});
} // end of the show's own code
}
