// Skyfolk 0.3.4, show file "martinisingen-de": built from src/seasons/martinisingen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "martinisingen-de";
export const helpers = ["diary","doors","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, KF, LOOKS, PAL, STOP, arcFrames, breath, cardLeg, cardSpots, castPass, defineSeason, diaryMark, diaryOf, doorStop, evening, frameEl, frameHtml, grid, keepChoice, lazyArt, line, mirror, nod, onActor, out, paint, pen, px, rise, setFrame, smallHours, snowTop, spotFrame, steadyGlowHtml, sweat, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// martinisingen-de: Martinisingen, 10 November (the evening: three children with lit paper lanterns, one with a beet lantern, sing at lit doorways and are given treats; the small hours: a cat and the beet lantern wait at a dark door)
//
// In the Protestant north of Germany children go from door to door at dusk
// with lanterns, sing and are given sweets, biscuits or fruit. The show tells
// that and no more: three children, their lanterns (one of them a beet with a
// friendly face glowing through it), a doorway, and a hand with a bowl that
// comes no further out than its forearm. Every sequence holds the whole visit.
//   small hours  one dark doorway, the beet lantern unlit on the step and a
//                cat asleep beside it.
//   dusk         two doorways with lit windows; the children come with empty
//                bags, ring, sing and get a treat each at both.
//   evening      the same, lamps and lanterns brighter, the bags already
//                filled a little.
// Dawn, morning and afternoon are outside the show's phases.
// Weather: umbrellas and lanterns held close in rain; a hand round each
// lantern in wind (the glow stays steady); a quick visit in a storm; snow on
// heads and gables; wider halos in fog; breath and one slip in frost; doors
// already ajar in warmth; sweat in heat.

// ---- art
const MS_PAL = {
  ...PAL, H: "#2b4a8a", C: "#c0392b", c: "#8d2a20", T: "#f2c14e", F: "#3a2a22", L: "#4a3a2a",
  B: "#a8553f", m: "#c98a6a", R: "#7a3b2e", G: "#3f6b4a", t: "#9a9a92", W: "#efe6d2",
  V: "#ffd76a", v: "#3d4660", Y: "#ffe48a", A: "#fff0b0", q: "#d9902b", Z: "#b23a48", j: "#6a7f4a",
  x: "#efe0b4", X: "#c9a35c",
  O: "#e8913a", Q: "#b8651f",
};
const COATS = { red: { C: "#c0392b", c: "#8d2a20", H: "#2b4a8a" }, blue: { C: "#2f6db5", c: "#214c80", H: "#b8332c" }, green: { C: "#3d8b4f", c: "#2a6137", H: "#d6a12a" } };
const COAT_NAMES = ["red", "blue", "green"];

// A child, 14 × 18, facing right: 0-3 walk, 4 jump, 5 slip, then KF.
const KF = { stand: 6, sing: 7, shield: 8, singShield: 9, reach: 10 };
const LEGS = [
  ["....LL..LL....", "...LL....LL...", "...LL....LL...", "..FFF....FFF.."],
  [".....LLLL.....", ".....LLLL.....", ".....LL.LL....", ".....FFFFF...."],
  ["....LL.LL.....", "....LL..LL....", "...LL....LL...", "...FF....FFF.."],
  [".....LLLL.....", ".....LLLL.....", ".....LLLL.....", ".....FFFFF...."],
  ["....LL..LL....", "...LL....LL...", "..FF......FF..", ".............."],
  ["...LL....LL...", "..LL......LL..", ".LL........LL.", "FFF........FFF"],
  ["....LL..LL....", "....LL..LL....", "....LL..LL....", "...FFF..FFF..."],
];
function kidFrame(arm, legs, mouth) {
  const g = grid(14, 18), [P, H] = pen(g);
  H(5, 8, 0, "H"); H(4, 9, 1, "H"); H(3, 10, 2, "H");
  for (let y = 3; y <= 7; y++) H(4, 9, y, "s");
  P(3, 3, "a"); P(3, 4, "a"); P(3, 5, "a"); P(4, 3, "a");
  P(8, 4, "k"); P(6, 4, "k");
  if (mouth) { P(7, 6, "k"); P(8, 6, "k"); P(7, 7, "k"); } else H(7, 8, 6, "d");
  H(4, 9, 8, "T");
  for (let y = 9; y <= 13; y++) H(y > 11 ? 3 : 4, y > 11 ? 10 : 9, y, "C");
  for (let y = 9; y <= 13; y++) P(6, y, "c");
  // the back hand on the lantern's stick
  P(3, 9, "c"); P(2, 10, "c"); P(1, 10, "s");
  if (arm === "shield") { H(9, 11, 9, "c"); P(12, 9, "s"); }
  else if (arm === "reach") { H(9, 11, 10, "c"); P(12, 10, "s"); }
  else { P(10, 9, "c"); P(10, 10, "c"); P(11, 11, "s"); }
  if (arm === "slip") { H(10, 12, 8, "c"); P(13, 8, "s"); H(1, 3, 8, "c"); P(0, 8, "s"); }
  // the cloth bag at the front hand
  H(10, 12, 12, "l"); H(9, 13, 13, "l"); H(9, 13, 14, "l"); H(10, 12, 15, "b");
  LEGS[legs].forEach((row, i) => { [...row].forEach((c, x) => { if (c !== ".") P(x, 14 + i, c); }); });
  return out(g);
}
const KID = [
  ...[0, 1, 2, 3, 4].map((l) => kidFrame("down", l, false)), kidFrame("slip", 5, false),
  kidFrame("down", 6, false), kidFrame("down", 6, true), kidFrame("shield", 6, false), kidFrame("shield", 6, true), kidFrame("reach", 6, false),
];

// The lanterns. Paper: round (yellow) and drum (red-orange), 8 × 9.
const ROUND = ["..kkkk..", "..OqqO..", ".YYqYYY.", "YYqYYqYY", "YAqAYqYY", "YYqYYqYY", ".YYqYYY.", "..OqqO..", "..kkkk.."];
const DRUM = ["kkkkkkkk", ".CCCCCC.", "COOqOOOC", "CYOqOYOC", "CYOqOYOC", "COOqOOOC", ".CCCCCC.", "kkkkkkkk", "...kk..."];
// The beet lantern, 10 × 13: a hollowed sugar beet, cream with ochre
// shading, broad shoulders tapering to a root point, green stalks; frame 0
// unlit (its face dim), 1 its friendly face glowing warm through it: two
// round eyes and a small soft smile.
const BEET_ROWS = [[3, 2, 7], [4, 1, 8], [5, 0, 9], [6, 0, 9], [7, 0, 9], [8, 1, 8], [9, 2, 7], [10, 3, 6], [11, 4, 5]];
function beet(lit) {
  const g = grid(10, 13), [P, H] = pen(g);
  P(3, 0, "e"); P(4, 1, "e"); P(5, 0, "j"); P(6, 1, "e"); P(7, 0, "e"); P(4, 2, "j"); P(5, 2, "e");
  for (const [y, l, r] of BEET_ROWS) { H(l, r, y, "x"); P(r, y, "X"); if (y >= 9) P(l, y, "X"); }
  H(5, 8, 8, "X"); P(4, 12, "X");
  const f = lit ? "A" : "R";
  for (const x of [2, 6]) { H(x, x + 1, 6, f); H(x, x + 1, 7, f); }
  P(3, 9, f); P(6, 9, f); H(4, 5, 10, f);
  return out(g);
}
const BEET = [beet(false), beet(true)];
const STICK = Array(12).fill("a.");
const HAND = [".ss.", "ssss", "ss..", "...."];
// Treats, 4 × 4: a wrapped sweet, a biscuit, a red apple, a nut.
const TREAT = [["y..y", "yZZy", "yZZy", "y..y"], [".ll.", "llal", "lall", ".ll."], ["..e.", ".rr.", "rnrr", ".rr."], [".bb.", "blbb", "bblb", ".bb."]];
// What shows over the top of a bag: nothing, a few, heaped.
const HEAP = [["......", "......", "......"], ["......", "...y..", ".rlrl."], ["..y...", ".rlr..", "lrlyrl"]];
const NOTE = ["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kk..."];
const PALE = ["..AA.", "..A.A", "..A..", "..A..", "AAA..", "AA..."];
const DROP = ["v.", "v."];

// The doorway, 26 × 26, its arm towards the left (mirrored for the right):
// 0 shut, 1 ajar, 2 open, 3 a forearm with a bowl, 4 a hand waving.
function door(f) {
  const g = grid(26, 26), [P, H] = pen(g);
  for (let y = 0; y < 8; y++) H(12 - Math.min(12, y * 2), 13 + Math.min(12, y * 2), y, y % 2 ? "R" : "d");
  for (let y = 8; y < 25; y++) { H(1, 24, y, "B"); if (y % 3 === 0) for (let x = (y / 3) % 2 ? 2 : 4; x < 24; x += 4) P(x, y, "m"); }
  H(4, 15, 9, "W"); for (let y = 10; y < 25; y++) { P(4, y, "W"); P(15, y, "W"); }
  for (let y = 10; y < 25; y++) H(5, 14, y, f < 2 ? "G" : "V");
  if (f === 0) { P(13, 18, "y"); H(8, 11, 12, "j"); }
  if (f === 1) { for (let y = 10; y < 25; y++) H(12, 14, y, "V"); P(10, 18, "y"); }
  if (f >= 2) { for (let y = 10; y < 25; y++) { H(13, 14, y, "G"); P(5, y, "A"); } }
  if (f === 3) {
    H(7, 12, 18, "u"); H(7, 12, 19, "H"); P(6, 18, "s"); P(6, 19, "s"); P(5, 18, "s");
    H(1, 6, 19, "b"); H(2, 5, 20, "a"); P(2, 18, "r"); P(3, 18, "r"); P(3, 17, "e"); P(4, 18, "l"); P(1, 18, "l");
  }
  if (f === 4) { H(11, 12, 18, "u"); H(10, 11, 17, "u"); H(9, 10, 16, "u"); H(7, 9, 14, "s"); H(7, 9, 15, "s"); P(6, 13, "s"); P(8, 13, "s"); }
  // the window and the lamp by the door
  H(18, 23, 12, "W"); H(18, 23, 18, "W");
  for (let y = 13; y < 18; y++) { P(18, y, "W"); P(23, y, "W"); H(19, 22, y, "V"); P(20, y, "W"); }
  H(19, 22, 15, "W");
  P(16, 11, "k"); P(17, 11, "k"); P(16, 12, "Y"); P(17, 12, "Y");
  H(3, 16, 25, "t"); H(0, 25, 25, "t");
  return out(g);
}
const DOOR = [0, 1, 2, 3, 4].map(door);
// The small hours' doorway, shut, with room on its left for the beet lantern
// and on its right for the cat (art px), so that the spot the core measures
// holds all three.
const STEP_L = 13, STEP_R = 19;
const STEP = DOOR[0].map((row) => ".".repeat(STEP_L) + row + ".".repeat(STEP_R));

// The cat, 16 × 11, facing right: 0-1 walk, 2 curled, 3 curled breathing, 4
// awake, 5 stretching.
function cat(f) {
  const g = grid(16, 11), [P, H] = pen(g);
  const head = (x, y, shut) => { P(x, y - 1, "O"); P(x + 3, y - 1, "O"); H(x, x + 3, y, "O"); H(x, x + 3, y + 1, "O"); H(x, x + 3, y + 2, "W"); P(x + 1, y + 1, shut ? "Q" : "k"); P(x + 3, y + 1, shut ? "Q" : "k"); };
  if (f === 2 || f === 3) {
    const u = f === 3 ? 4 : 5;
    for (let y = u; y <= 9; y++) H(y === u ? 4 : 2, y === u ? 10 : 11, y, "O");
    H(2, 12, 10, "Q"); P(5, u + 1, "Q"); P(8, u + 1, "Q");
    head(10, 6, true);
  } else {
    const up = f === 5;
    H(3, 11, up ? 4 : 5, "O"); H(2, 11, 6, "O"); H(3, 11, 7, "O"); H(8, 11, 7, "W");
    P(1, 5, "O"); P(1, 4, "O"); P(1, 3, "O"); P(2, 2, "O");
    head(11, up ? 5 : 3, false);
    const legs = f === 0 ? [3, 6, 8, 11] : f === 1 ? [4, 5, 9, 10] : f === 5 ? [2, 3, 12, 13] : [3, 5, 9, 11];
    for (const x of legs) { P(x, 8, "O"); P(x, 9, "Q"); }
  }
  return out(g);
}
const CAT = [0, 1, 2, 3, 4, 5].map(cat);

const art = (frames, o) => ({ frames, pal: MS_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const DOOR_PAINTS = { green: "#3f6b4a", blue: "#2f5fa8" };
const DOOR_LIGHT = { dusk: { V: "#ffd76a", Y: "#ffe48a" }, night: { V: "#ffe27a", Y: "#fff4c0" }, dark: { V: "#3d4660", Y: "#6b6b75" } };
const doorName = (paint, light) => `door_${paint}_${light}`;
const ART = {
  ...Object.fromEntries(COAT_NAMES.map((n) => [`kid_${n}`, art(KID, { pal: { ...MS_PAL, ...COATS[n] } })])),
  ...Object.fromEntries(COAT_NAMES.map((n) => [`snow_${n}`, over(snowTop(KID, { rel: true, maxRow: 2 }))])),
  round: art([ROUND]), drum: art([DRUM]), beet: art(BEET, { pal: { ...MS_PAL, A: "#f5a030" } }), stick: art([STICK], { ring: false }), hand: art([HAND]),
  treat: art(TREAT), heap: art(HEAP, { ring: false }), note: art([NOTE], { ring: false }), notePale: art([PALE], { ring: false }), drop: art([DROP], { ring: false }),
  ...Object.fromEntries(Object.entries(DOOR_PAINTS).flatMap(([p, G]) => Object.entries(DOOR_LIGHT).map(([l, c]) => [doorName(p, l), art(DOOR, { pal: { ...MS_PAL, G, ...c } })]))),
  ...Object.fromEntries(Object.entries(DOOR_PAINTS).map(([p, G]) => [`step_${p}`, art([STEP], { pal: { ...MS_PAL, G, ...DOOR_LIGHT.dark } })])),
  doorSnow: over(snowTop([DOOR[0]], { maxRow: 3, thick: 2 })), stepSnow: over(snowTop([STEP], { maxRow: 3, thick: 2 })),
  cat: art(CAT),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// A child's half width (px).
const HALF = 16;
// What the date has seen (st.fill) never empties a bag.
function plan(ctx, st = {}) {
  const f = ctx.family, small = smallHours(ctx), evening = ctx.phase === "night" && !small;
  const scene = small ? "sleep" : ctx.phase === "dusk" || ctx.phase === "night" ? "doors" : "none";
  const rain = f === "rain" || f === "storm";
  // held close (rain, storm, wind): the front arm raised, its hand round the lantern
  const hold = rain ? "rain" : windOf(ctx) >= 2 ? "wind" : "stick";
  const hurry = f === "storm" || f === "exceptional";
  return {
    scene,
    fill: Math.min(2, Math.max(evening ? 1 : 0, st.fill || 0)),
    hold, shield: hold !== "stick",
    gap: hold === "stick" ? 36 : 40, d0: hold === "stick" ? 18 : 28,
    halo: Math.round((evening ? 42 : 30) * (f === "fog" ? 1.3 : 1)),
    door: ctx.band === "warm" || ctx.band === "hot" ? 1 : 0,
    song: hurry ? 1600 : 3600, hurry,
    doors: 2,
    stroll: scene === "sleep" && !(f === "rain" || f === "storm" || f === "snow"),
    curl: ctx.band === "freezing" || f === "rain" || f === "snow" || f === "storm",
    slip: LOOKS.of(ctx).slip,
  };
}
// Where three children stand by a door's box (x0 its left, w wide) on card c:
// prefer the side asked for (1 right, -1 left), else the other, then closer
// together; → { side, xs: [nearest the door, …] } or null (no room).
function lineFor(c, x0, w, prefer, gap, d0) {
  for (const g of [gap, Math.min(gap, 32)]) for (const side of [prefer, -prefer]) {
    const edge = side > 0 ? x0 + w : x0, room = side > 0 ? c.r - edge : edge - c.l;
    if (room >= d0 + 2 * g + HALF + 2) return { side, xs: [0, 1, 2].map((i) => edge + side * (d0 + i * g)) };
  }
  return null;
}

// ---- the doorways
// the decoration's and the actor's names, written out for the self-test
const DOOR_DECOR = { id: "doors" }, KID_ACTOR = { name: "kid" };
const lightOf = (ctx) => (smallHours(ctx) ? "dark" : ctx.phase === "night" ? "night" : "dusk");
const PAINTS = Object.keys(DOOR_PAINTS);
// The cards a child can stand on at a door, top first.
const roomy = (run) => DECOR.forPass(run.owner).filter((c) => c.room >= 66 && c.r - c.l >= 165);
// The lamp's glow by the door, x in the box: on the lamp, mirrored with the door.
const lampX = (box, s, sp) => s.x0 - box.x + (s.flip ? sp.w - 35 : 35);
// small: the small hours' wide spot (STEP), the door STEP_L art px in from its left.
function weatherOnDoor(X, box, s, sp, small) {
  const c = box.ctx || X.ctx, left = s.x0 - box.x, top = box.h - sp.h, off = small ? STEP_L * 2 : 0, w = small ? X.S[doorName("green", "dark")].w : sp.w;
  if (!small) box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(c.family === "fog" ? 44 : 34, lampX(box, s, sp), top + 26, { opacity: 0.8, attrs: "data-lamp" }));
  if (c.family === "snow") box.el.insertAdjacentHTML("beforeend", frameHtml(small ? X.S.stepSnow : X.S.doorSnow, 0, left, top, { attrs: "data-snow", flip: s.flip }));
  if (c.family === "rain" || c.family === "storm") for (const [i, dx] of [4, w - 6].entries()) {
    const d = frameEl(X.S.drop, 0, left + off + dx, top + 16, { attrs: "data-drip" });
    box.el.appendChild(d);
    X.run.fx(d, [{ transform: "translateY(0px)", opacity: 0.9 }, { transform: `translateY(${sp.h - 22}px)`, opacity: 0 }], { duration: 900, delay: i * 420, iterations: Infinity });
  }
}
// The small hours' step, inside the wide spot: the beet lantern left of the
// door, the cat on its right.
function doorstep(X, box, s, sp) {
  const left = s.x0 - box.x, hi = s.card.r - box.x, S = X.S;
  const beetX = left, catX = left + sp.w - S.cat.w;
  box.el.insertAdjacentHTML("beforeend", frameHtml(S.beet, 0, beetX, box.h - S.beet.h, { attrs: 'data-ms="step-beet"' })
    + frameHtml(S.cat, s.cat != null ? s.cat : 2, catX, box.h - S.cat.h, { attrs: 'data-ms="cat"' }));
  s.catAway = 1;
  s.catRoom = hi - (catX + S.cat.w);
}
function doorsFor(X) {
  const { run, S, ms, P } = X, small = P.scene === "sleep", light = lightOf(X.ctx);
  const key = `${small}`;
  if (ms.doors && !ms.doors.dead && ms.key === key) {
    if (ms.light !== light) { ms.light = light; DECOR.redraw(ms.doors); }
    return ms.doors;
  }
  if (ms.doors && !ms.doors.dead) DECOR.retire(ms.doors);
  ms.doors = null;
  const list = (small ? DECOR.forDecor(run.owner).filter((c) => c.r - c.l >= 165) : roomy(run));
  const picked = keepChoice(upperCards(list, 165), (ms.els = ms.els || new Set()), small ? 1 : P.doors);
  if (!picked.length) return null;
  ms.key = key;
  ms.light = light;
  const h = S[doorName("green", "dusk")].h;
  // each door wished at the end of its card away from the other door's card,
  // so that the children stand, and hop on, between the two
  const mid = (c) => (c.l + c.r) / 2;
  const end = (c, i) => { const o = picked[1 - i]; return !o || mid(o) === mid(c) ? (i ? 0 : 1) : mid(o) > mid(c) ? 0 : 1; };
  // the small hours' door is the wide one that holds the beet and the cat; in heat the doors start ajar
  const spriteOf = (s) => S[small ? `step_${s.paint}` : doorName(s.paint, ms.light)];
  ms.doors = cardSpots(run, DOOR_DECOR.id, picked.map((c, i) => ({ el: c.el, frac: end(c, i), frame: small ? 0 : P.door, paint: PAINTS[i % 2] })), {
    h, sink: 2,
    sprite: (box) => spriteOf(box.data.spots.find((k) => k.el === box.card.el)),
    drawn: (box, s) => {
      const sp = spriteOf(s);
      s.card = box.card;
      weatherOnDoor(X, box, s, sp, small);
      if (small) doorstep(X, box, s, sp);
    },
  });
  return ms.doors;
}
// The doorway fixed to the bottom edge, where no card can take the children.
function screenDoor(X) {
  const { run, S, ms, P } = X, light = lightOf(X.ctx);
  if (ms.screen && ms.screen.el.isConnected) return ms.screen;
  const sp = S[doorName("green", light)], x0 = Math.round(innerWidth / 2 - sp.w / 2), y0 = innerHeight - 2 - sp.h;
  const el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.dataset.ms = "screen-door";
  el.style.cssText = `position:absolute;left:0;top:0;transform:translate(${x0}px,${y0}px)`;
  el.innerHTML = frameHtml(sp, P.door, 0, 0, { attrs: "data-spot" });
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  return (ms.screen = { el, sp, x0, y0, w: sp.w });
}

// ---- the children
function kid(X, i) {
  const { C, S, run, look, P } = X, coat = COAT_NAMES[i];
  const a = C.actor(S[`kid_${coat}`], KID_ACTOR.name, { dress: (el) => {
    el.dataset.ms = coat;
    // the shaft behind the head, clear of the face
    LOOKS.dress(run, el, look, { umbrella: [-11, -22], strips: { snow: S[`snow_${coat}`] }, mouth: [8, 14] });
  } });
  const isBeet = i === 2, sp = isBeet ? S.beet : i ? S.drum : S.round;
  // where the lantern hangs: over the head on its stick, or held close in
  // front of the chest, clear of the face and above the bag and its heap
  const close = P.hold !== "stick";
  const x = close ? 22 : isBeet ? -1 : 1, y = close ? (isBeet ? -10 : -2) : -sp.h;
  a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(P.halo, x + sp.w / 2, y + sp.h * (isBeet ? 0.6 : 0.5), { attrs: "data-halo" }));
  if (!close) run.wear(a.el, S.stick, 2, -2, "stick");
  // the beet glows from inside: its lit frame
  if (isBeet) wearFrame(a.el, sp, x, y, "beet", 1);
  else run.wear(a.el, sp, x, y, "lantern");
  if (close) run.wear(a.el, S.hand, x + sp.w - 6, y + sp.h - 8, "hand");
  const m = { a, coat, heap: null, fill: P.fill, i };
  m.heap = wearFrame(a.el, S.heap, 20, 20, "heap", m.fill);
  return m;
}
const standF = (X) => (X.P.shield ? KF.shield : KF.stand);
function setFill(X, m, v) { m.fill = v; setFrame(m.heap, X.S.heap, v); }
// Walk on to x, with the one slip of a dry frost on the way (never at the door).
async function walkTo(X, m, g, x) {
  const { C } = X;
  if (X.P.slip && !X.slipped && Math.abs(x - m.a.x) > 30) {
    X.slipped = true;
    const mid = m.a.x + (x - m.a.x) / 2;
    await $(C.walk(m.a, g, mid));
    await $(C.hold([[m.a, 5]], 260));
  }
  await $(C.walk(m.a, g, x));
  C.pose(m.a, standF(X));
  return true;
}
// A note rising from a singer's head: on the child's own (unmirrored) body
// layer, in its box's px, so it starts just over the head wherever the child
// stands, and rises no higher than the keep-clear line.
function note(X, m) {
  const sp = X.ctx.dark ? X.S.notePale : X.S.note, a = m.a, y = -4;
  const up = Math.min(18, Math.floor(a.y - a.h + 2 + y - sp.h - KEEP.y - 2));
  if (up < 4) return;
  rise(X.run, a.el.sq, sp, a.d > 0 ? 20 : a.w - 20, y, { up, ms: 1400, dx: a.d * 5, cls: "ms-note" });
}
async function sing(X, M) {
  const { C, P } = X, f = P.shield ? [KF.singShield, KF.shield] : [KF.sing, KF.stand];
  const end = performance.now() + P.song;
  for (let k = 0; performance.now() < end; k++) {
    M.forEach((m, i) => {
      C.pose(m.a, f[(k + i) % 2], m.a.d);
      nod(X.run, m.a.el.sq, { duration: 350 });
    });
    if (k % 2 === 0) note(X, M[(k / 2) % M.length]);
    await $(C.wait(380));
  }
  M.forEach((m) => C.pose(m.a, standF(X)));
  return true;
}
// One treat in a low arc from the bowl into a child's bag.
async function treat(X, bowl, m) {
  const { C, S, D } = X, to = onActor(m.a, [24, 28]);
  C.pose(m.a, KF.reach, m.a.d);
  await $(C.toss(S.treat, Math.floor(Math.random() * 4), bowl, { x: to.x, y: to.y + 6 }, 18, 620, { attrs: 'data-ms="treat"' }));
  setFill(X, m, Math.min(2, m.fill + 1));
  diaryMark(D, "fill", Math.max(D.st.fill || 0, m.fill));
  C.pose(m.a, standF(X));
  return true;
}
// The visit at one door: the ring, the song, the door opens, a treat each.
async function visit(X, M, D0) {
  const { C, P } = X;
  M.forEach((m) => C.pose(m.a, standF(X), D0.face));
  const ok = await doorStop(C, D0.frame, {
    hold: async () => {
      await $(C.wait(P.hurry ? 150 : 400));
      D0.ring();
      await $(C.wait(P.hurry ? 150 : 450));
      await sing(X, M);
      D0.frame(1);
      await $(C.wait(300));
      return true;
    },
    gifts: M.length, gap: P.hurry ? 60 : 180,
    give: async (C2, i) => { await treat(X, D0.bowl, M[i]); return true; },
    after: async () => {
      await Promise.all(M.map((m) => C.jump(m.a, m.a.x, m.a.y, 5, KF.reach, 300)));
      M.forEach((m) => C.pose(m.a, standF(X)));
      await $(C.wait(P.hurry ? 200 : 600));
      return true;
    },
    close: 700, rest: P.door,
  });
  if (!ok) throw STOP;
  return true;
}
// The door of spot s as a visit needs it, the children standing on side.
function cardDoor(X, d, s, side) {
  const c = s.card, sp = X.S[doorName(s.paint, X.ms.light)], flip = side > 0;
  spotFrame(d, s, X.P.door, flip);
  // the lamp's glow and the gable's snow mirror with the door
  const box = !d.dead && d.boxes.get(s.el), lamp = box && box.el.querySelector("[data-lamp]"), snow = box && box.el.querySelector("[data-snow]");
  if (lamp) lamp.style.left = `${Math.round(lampX(box, s, sp) - parseFloat(lamp.style.width) / 2)}px`;
  if (snow) snow.firstChild.style.transform = flip ? "scaleX(-1)" : "";
  return {
    face: -side,
    frame: (f) => spotFrame(d, s, f, flip),
    ring: () => { const el = spotFrame(d, s, s.frame, flip); if (el) X.run.fx(el, [{ transform: "translateX(0px)" }, { transform: "translateX(1px)" }, { transform: "translateX(0px)" }], { duration: 220, iterations: 2 }); },
    bowl: { x: s.x0 + (flip ? sp.w - 8 : 8), y: c.top - 14 },
  };
}
// Off the screen in d as C.exit does (90 px lift, landing 100 px lower), but
// so that the feet pass over each doorway on the way ({ l, r, t }: its
// picture's left, right and top): the arc raised, and where the keep-clear
// line does not allow that, landing less low.
function exitOver(C, a, d, doors) {
  const x1 = d > 0 ? C.vw + a.w : -a.w, n = 8;
  // the feet along the jump as it is played: arcFrames' n + 1 keyframes, straight between them
  const footAt = (dy, lift, t) => {
    const i = Math.min(n - 1, Math.floor(t * n)), y = (u) => a.y + dy * u - lift * 4 * u * (1 - u);
    return y(i / n) + (y((i + 1) / n) - y(i / n)) * (t * n - i);
  };
  const fits = (dy, lift) => {
    for (let k = 0; k <= 40; k++) if (footAt(dy, lift, k / 40) - a.h + 2 < KEEP.y + 2) return false;
    for (const b of doors) for (let x = b.l - HALF; x <= b.r + HALF; x += 2) {
      const t = (x - a.x) / (x1 - a.x);
      if (t > 0 && t < 1 && footAt(dy, lift, t) > b.t - 6) return false;
    }
    return true;
  };
  for (const dy of [100, 50, 0, -30, -60]) for (let lift = 90; lift <= 200; lift += 10) if (fits(dy, lift)) return C.jump(a, x1, a.y + dy, lift);
  for (const dy of [0, -30, -60]) for (let lift = 80; lift >= 30; lift -= 10) if (fits(dy, lift)) return C.jump(a, x1, a.y + dy, lift);
  return C.exit(a, d);
}
async function cardVisits(X, d) {
  const { run, P, S, ms } = X;
  const spots = d.data.spots.filter((s) => s.cx != null && s.card).sort((a, b) => a.card.top - b.card.top);
  const w = S[doorName("green", "dusk")].w;
  const from = (ms.side = -(ms.side || 1));
  // the line stands towards the other door (and at that one, towards the first), so no hop crosses a doorway
  const stops = spots.map((s, i) => ({ s, line: lineFor(s.card, s.x0, w, (spots.length > 1 && Math.sign(spots[i ? 0 : 1].cx - s.cx)) || from, P.gap, P.d0) })).filter((e) => e.line);
  if (!stops.length) return false;
  const legs = stops.map((e) => cardLeg(e.s.card, -e.line.side, HALF));
  const k = P.hurry ? LOOKS.HURRY : 1;
  await castPass(run, { legs, speed: 62 * k, cycle: 480 / k, stand: standF(X) }, async (C) => {
    X.C = C;
    const M = [0, 1, 2].map((i) => kid(X, i));
    let order = M;
    for (let v = 0; v < stops.length; v++) {
      const { s, line } = stops[v], g = legs[v], entry = line.xs[2];
      // the child nearest the next door goes first, so nobody hops over one still standing
      if (v) order = [...order].sort((m, n) => Math.abs(m.a.x - entry) - Math.abs(n.a.x - entry));
      const door = cardDoor(X, d, s, line.side);
      await Promise.all(order.map(async (m, i) => {
        if (i) await $(C.wait((v ? 700 : 900) * i));
        if (!v) await $(C.drop(m.a, g, entry, -line.side));
        else {
          await $(C.jump(m.a, entry, g.y, 30));
          C.land(m.a, g);
        }
        C.pose(m.a, standF(X), -line.side);
        await walkTo(X, m, g, line.xs[i]);
        return true;
      }));
      await visit(X, order, door);
    }
    const last = stops[stops.length - 1].line.side;
    const out = [...order].sort((m, n) => (n.a.x - m.a.x) * last);
    // the doorways passed on the way off (all but the last), as boxes on the screen
    const pass = stops.slice(0, -1).map(({ s }) => ({ l: s.x0, r: s.x0 + w, t: s.y0 }));
    await Promise.all(out.map(async (m, i) => {
      if (i) await $(C.wait(450 * i));
      await $(exitOver(C, m.a, last, pass));
      return true;
    }));
  });
  return true;
}
// Along the bottom of the screen: the doorway there, the children up to it
// from one side, and back the way they came.
async function bottomVisit(X) {
  const { run, P, ms } = X, sd = screenDoor(X), k = P.hurry ? LOOKS.HURRY : 1;
  const prefer = (ms.side = -(ms.side || 1));
  const line = lineFor({ l: 0, r: innerWidth }, sd.x0, sd.w, prefer, P.gap, P.d0);
  const side = line ? line.side : -1, xs = line ? line.xs : [0, 1, 2].map((i) => sd.x0 - P.d0 - i * 30);
  const start = side > 0 ? innerWidth + 30 : -30, y = innerHeight - 2, flip = side > 0;
  const frame = (f) => { if (sd.el.isConnected) { setFrame(sd.el.firstChild, sd.sp, f); sd.el.firstChild.firstChild.style.transform = flip ? "scaleX(-1)" : ""; } };
  frame(P.door);
  await castPass(run, { legs: null, speed: 70 * k, cycle: 480 / k, stand: standF(X) }, async (C) => {
    X.C = C;
    const M = [0, 1, 2].map((i) => kid(X, i));
    await Promise.all(M.map(async (m, i) => {
      if (i) await $(C.wait(900 * i));
      C.place(m.a, start, y, -side);
      await walkTo(X, m, null, xs[i]);
      return true;
    }));
    await visit(X, M, {
      face: -side, frame,
      ring: () => run.fx(sd.el.firstChild, [{ transform: "translateX(0px)" }, { transform: "translateX(1px)" }, { transform: "translateX(0px)" }], { duration: 220, iterations: 2 }),
      bowl: { x: sd.x0 + (flip ? sd.w - 8 : 8), y: sd.y0 + sd.sp.h - 16 },
    });
    const out = [...M].reverse();
    await Promise.all(out.map(async (m, i) => {
      if (i) await $(C.wait(450 * i));
      await $(C.walk(m.a, null, start));
      return true;
    }));
  });
}
async function doorsScene(X) {
  const { run, ms } = X;
  const can = roomy(run).length >= 1;
  if (can) {
    if (ms.screen) { ms.screen.el.remove(); ms.screen = null; }
    const d = doorsFor(X);
    if (d) {
      for (let i = 0; i < 20 && d.data.spots.some((s) => s.cx == null); i++) if (!(await run.sleep(100))) return;
      if (await cardVisits(X, d)) return;
    }
  }
  if (ms.doors && !ms.doors.dead) { DECOR.retire(ms.doors); ms.doors = null; }
  await bottomVisit(X);
}

// ---- the small hours
// The cat by the step: it breathes, wakes, stretches, goes a few steps and
// back, and curls up again; in the cold and the wet, and on the bottom edge,
// it only breathes.
async function sleepScene(X) {
  const { run, P, S } = X, d = doorsFor(X);
  const frameOf = (f) => {
    if (!d || d.dead) return null;
    const s = d.data.spots[0];
    s.cat = f;
    const box = d.boxes.get(s.el), el = box && box.el.querySelector('[data-ms="cat"]');
    if (el) setFrame(el, S.cat, f);
    return el && { el, s };
  };
  if (!d) {
    const sd = screenDoor({ ...X, P: { ...P, door: 0 } });
    if (!sd.el.querySelector('[data-ms="step-beet"]')) sd.el.insertAdjacentHTML("beforeend", frameHtml(S.beet, 0, -S.beet.w - 2, sd.sp.h - S.beet.h, { attrs: 'data-ms="step-beet"' })
      + frameHtml(S.cat, 2, sd.w + 2, sd.sp.h - S.cat.h, { attrs: 'data-ms="cat"' }));
    const el = sd.el.querySelector('[data-ms="cat"]');
    for (let k = 0; k < 10; k++) { setFrame(el, S.cat, P.curl ? 2 : 2 + (k % 2)); if (!(await run.sleep(1100))) return; }
    return;
  }
  // in the cold and the wet it stays curled up, breathing
  if (P.curl) { for (let k = 0; k < 8; k++) { frameOf(2 + (k % 2)); if (!(await run.sleep(1100))) return; } return; }
  for (let k = 0; k < 6; k++) { frameOf(2 + (k % 2)); if (!(await run.sleep(1100))) return; }
  const c = frameOf(4);
  if (!c || !(await run.sleep(1500))) return;
  frameOf(5);
  if (!(await run.sleep(1400))) return;
  const w = frameOf(4);
  if (w && P.stroll) {
    const step = Math.max(0, Math.min(36, w.s.catRoom)) * w.s.catAway;
    for (const [to, from, face] of [[step, 0, 1], [0, step, -1]]) {
      const c2 = frameOf(0);
      if (!c2 || !step) break;
      const flip = c2.s.catAway * face < 0;
      c2.el.firstChild.style.transform = flip ? "scaleX(-1)" : "";
      const an = run.fx(c2.el, [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: 2000, fill: "forwards" });
      for (let i = 0; i < 8; i++) { setFrame(c2.el, S.cat, i % 2); if (!(await run.sleep(250))) return; }
      await an.finished.catch(() => {});
      c2.el.style.transform = `translateX(${to}px)`;
      an.cancel();
    }
    const e = frameOf(4);
    if (e) e.el.firstChild.style.transform = e.s.catAway < 0 ? "scaleX(-1)" : "";
  }
  if (!(await run.sleep(900))) return;
  frameOf(2);
  if (leaf(X)) await run.sleep(1500);
}
// A leaf drifting past in the breeze (never in wet weather).
function leaf(X) {
  const { run, ctx, S } = X;
  if (ctx.family === "rain" || ctx.family === "storm" || ctx.family === "snow") return false;
  const x = innerWidth * (0.2 + Math.random() * 0.6), y = Math.round(innerHeight * 0.5);
  const el = frameEl(S.treat, 1, 0, 0, { attrs: 'data-ms="leaf"' });
  el.dataset.sfFixed = "";
  run.stage.appendChild(el);
  run.fx(el, [{ transform: `translate(${x}px,${y}px) rotate(0deg)`, opacity: 0 }, { transform: `translate(${x + 40}px,${y + 40}px) rotate(120deg)`, opacity: 0.8, offset: 0.5 }, { transform: `translate(${x + 80}px,${y + 90}px) rotate(240deg)`, opacity: 0 }], { duration: 3000, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  return true;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), ms = run.ms || (run.ms = {}), D = diaryOf(run, "msDate");
  const P = plan(ctx, D.st);
  if (P.scene === "none") return run.sleep(2000);
  if (!(await run.settle(1500))) return;
  const X = { run, ctx, P, S, ms, D, look: LOOKS.of(ctx) };
  // at night the glasses stay off: only umbrellas, snow and the rest of the looks
  if (X.look.acc === "shades") X.look = { ...X.look, acc: null };
  await (P.scene === "sleep" ? sleepScene(X) : doorsScene(X));
  await run.sleep(1200);
}

defineSeason({
  id: "martinisingen-de",
  name: "Martinisingen",
  since: "0.3.3",
  aka: ["Sünnematten", "Mattenherrn", "Matten Matten Mären"],
  cultures: ["germany"],
  date: DATE.fixed(11, 10),
  region: ["Lower Saxony", "Bremen"],
  // one evening, at dusk and after (the small hours count as night)
  parts: { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    actor: { name: "a child with a lantern", select: '[data-sf-actor="kid"]' },
    decor: { name: "the doorways", id: "doors", min: 1 },
  },
  internals: { ART, MS_PAL, KF, KID, BEET, CAT, DOOR, COAT_NAMES, sprites, plan, sceneOf: (ctx) => plan(ctx).scene, lineFor, HALF },
});
} // end of the show's own code
}
