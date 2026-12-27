// Skyfolk 0.3.4, show file "boys-day-us": built from src/seasons/boys-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "boys-day-us";
export const helpers = ["diary","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, HAND_MS, KEEP, LOOKS, PAL, blank, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, frameHtml, grid, lazyArt, onCardEl, out, ownCard, pen, pickCard, puff, px, setFrame, shadesOn, snowTop, steadyGlowHtml, sway, turnReach, wearFrame, windOf } = K;
{ // the show's own code
// boys-day-us: Boys' Day (Hawaiʻi, 5 May: carp windsocks on a bamboo pole, the father's on top, the sons' below; they swim in the wind and hang in a calm; a leaf-wrapped rice cake handed to each boy in the afternoon)
//
// One pole stands on one card, and a family by it, on the side with more
// room; the carp stream to the other side. Each sequence is one scene, by
// the time of day: before it is light the father looks to the pole with a
// lantern, only his carp on it; at dawn the mother brings the two boys'
// carp in a basket; in the morning the pole is tipped away from the family,
// she hands the two up from the basket beside the father and it is
// raised; in the afternoon the rice cakes are handed over; at dusk and in
// the evening the family looks up. The wind is the weather's: the carp
// hang and then fill in a breeze, stream out in wind and storm, hang heavy
// in the rain and barely stir in fog.

// ---- art: the people (facing right), 12 wide
const BD_PAL = {
  ...PAL, H: "#2a1c14", s: "#c68a5e",
};
// frames: 0–3 walk, 4 jump, 5 stand, 6 look up, 7 reach, 8 hold out, 9 point, 10–11 walk holding
const F = { jump: 4, stand: 5, up: 6, reach: 7, hold: 8, point: 9, carry: 10 };
const STRIDE = [[2, 7], [3, 6], [4, 5], [3, 6]];
function person(h, torso, long) {
  const legTop = 5 + torso;
  return Array.from({ length: 12 }, (_, f) => {
    const g = grid(12, h), [P, Hl, V] = pen(g), up = f === F.up;
    Hl(4, 7, 0, "H"); Hl(3, 8, 1, "H");
    V(3, 2, long ? 7 : 3, "H");
    if (long) V(2, 3, 7, "H");
    for (let y = 2; y <= 4; y++) Hl(4, y === 4 ? 7 : 8, y, "s");
    // the eye; looking up, it moves to the front of the face and the brow
    // above it shows skin
    P(up ? 8 : 7, 2, "k"); if (up) P(8, 1, "s");
    for (let y = 5; y < legTop; y++) Hl(3, 8, y, "T");
    const legs = f < 4 ? STRIDE[f] : f === F.jump ? [2, 7] : f >= F.carry ? STRIDE[f === F.carry ? 0 : 2] : [3, 6];
    for (const x of legs) { for (let y = legTop; y < h - 1; y++) Hl(x, x + 1, y, y < legTop + 2 ? "J" : "s"); Hl(x, x + 2, h - 1, "k"); }
    Hl(3, 8, legTop, "J");
    // the near arm
    if (f === F.jump) { P(8, 5, "s"); P(9, 4, "s"); P(10, 3, "s"); }
    else if (f === F.reach) { P(7, 6, "T"); P(8, 6, "s"); P(9, 5, "s"); P(10, 4, "s"); }
    else if (f === F.hold || f >= F.carry) { Hl(5, 6, 6, "T"); Hl(6, 9, 7, "s"); P(10, 7, "s"); }
    else if (f === F.point) { Hl(6, 7, 6, "T"); Hl(8, 10, 5, "s"); P(11, 4, "s"); }
    else { V(5, 6, 7, "T"); V(5, 8, 4 + torso, "s"); P(6, 4 + torso, "s"); }
    return out(g);
  });
}
const PEOPLE = {
  father: { frames: person(19, 7), pal: { ...BD_PAL, T: "#3f8a4a", J: "#b59a6a" } },
  // name: the self-test's actor, as the conformance test reads it
  mother: { name: "mother", frames: person(18, 7, true), pal: { ...BD_PAL, T: "#e8705a", J: "#3a5a9a", H: "#1a100c" } },
  elder: { frames: person(15, 5), pal: { ...BD_PAL, T: "#f2c230", J: "#4a5a7a" } },
  little: { frames: person(13, 4), pal: { ...BD_PAL, T: "#7ac4ee", J: "#8a5a3a" } },
};
// dark glasses: on the eye row, which is the same in every frame
const eyeRow = () => [2, 5, 8];

// ---- the carp: mouth at the pole (left), tail away; frames 0 hang, 1 half
// lifted, 2–3 stream (a ripple), 4 hang wet
const CARP = [
  { len: 20, h: 8, C: "#2b4b9b", S: "#f0c24a", B: "#cfe0ff", F: "#1d2f66" },
  { len: 17, h: 7, C: "#d8402f", S: "#ffb08a", B: "#ffe3d0", F: "#9c2418" },
  { len: 14, h: 6, C: "#3c9a4f", S: "#bfe88a", B: "#e6f8d0", F: "#24683a" },
];
const HANG = 0, HALF = 1, OUT = 2, WET = 4;
function carp({ len, h }, angle, ripple, phase, wet) {
  const W = len + 1, Hh = len + Math.ceil(h / 2), a = (angle * Math.PI) / 180, g = grid(W, Hh);
  const ox = Math.max(1, (h / 2) * Math.sin(a)), oy = h / 2;
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
    const dx = x + 0.5 - ox, dy = y + 0.5 - oy, u = dx * Math.cos(a) + dy * Math.sin(a);
    if (u < -0.5 || u > len) continue;
    const t = u / len, v = -dx * Math.sin(a) + dy * Math.cos(a) - Math.sin(t * 6.28 + phase) * ripple * t;
    const R = h / 2, r = t < 0.6 ? R : t < 0.8 ? R - ((t - 0.6) / 0.2) * (R - 1.3) : 1.3 + ((t - 0.8) / 0.2) * (R - 1);
    if (Math.abs(v) > r || (t > 0.9 && Math.abs(v) < (t - 0.9) * len * 0.8)) continue;
    let ch = "C";
    if (u < 1.4) ch = "w";
    else if ((u - 4.4) ** 2 + (v + 0.8) ** 2 < 0.8) ch = "k";
    else if ((u - 4) ** 2 + (v + 0.8) ** 2 < 3) ch = "n";
    else if (t > 0.8) ch = "F";
    else if (u > 6 && (Math.floor(u) + (Math.floor(v + 8) % 2) * 2) % 4 === 0) ch = "S";
    else if (v > r * 0.4) ch = "B";
    g[y][x] = wet && "CSBF".includes(ch) ? ch.toLowerCase() : ch;
  }
  return out(g);
}
const darker = (hex) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.68).toString(16).padStart(2, "0")).join("");
const carpFrames = (c) => [carp(c, 80, 0, 0), carp(c, 36, 0.6, 0), carp(c, 0, 1.3, 0), carp(c, 0, 1.3, 3.14), carp(c, 84, 0, 0, true)];
const carpPal = (c) => ({ ...PAL, C: c.C, S: c.S, B: c.B, F: c.F, c: darker(c.C), s: darker(c.S), b: darker(c.B), f: darker(c.F) });

// ---- the pole (plain bamboo), dry and with rime; the basket the mother carries, with the two boys' carp folded; the cake; the plate; the lantern
const POLE_PAL = { ...PAL, P: "#c9a85a", q: "#7a5c2a", i: "#eef6ff" };
function pole(h) {
  return [false, true].map((rime) => {
    const g = grid(3, h), [P, Hl, V] = pen(g);
    V(0, 0, h - 1, "P"); V(1, 0, h - 1, "P"); V(2, 0, h - 1, "q");
    for (let y = 9; y < h - 2; y += 11) Hl(0, 2, y, "q");
    Hl(0, 2, h - 1, "q");
    if (rime) for (let y = 0; y < h; y += 3) P(0, y, "i");
    return out(g);
  });
}
const BASKET = ["..rr...ee...", ".rrrr.eeee..", "bbbbbbbbbbbb", "blblblblblbl", ".blblblblbl.", ".bbbbbbbbbb."];
const BASKET_EMPTY = ["............", "............", ...BASKET.slice(2)];
const CAKE = [".nn..", "nnnn.", "eneee", ".eee."];
// the mother's plate with none, one and two cakes on it
const PLATE = [
  ["..........", "..........", "..........", "gggggggggg", ".gggggggg."],
  ["..........", ".....nn...", "....eeee..", "gggggggggg", ".gggggggg."],
  [".nn...nn..", "nnnn.nnnn.", "eeee.eeee.", "gggggggggg", ".gggggggg."],
];
const LANTERN = [".kk.", "kyyk", "kyyk", "kyyk", ".kk."];
const POLES = { long: { h: 44, slots: [2, 24, 44] }, short: { h: 36, slots: [1, 18, 34] } };

const ART = {
  ...PEOPLE,
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, d]) => [`${k}Snow`, { frames: snowTop(d.frames, { rel: true, maxRow: 1 }), ring: false }])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, d]) => [`${k}Shades`, { frames: shadesOn(d.frames, eyeRow), ring: false }])),
  ...Object.fromEntries(CARP.map((c, i) => [`carp${i}`, { frames: carpFrames(c), pal: carpPal(c) }])),
  ...Object.fromEntries(CARP.map((c, i) => [`carpSnow${i}`, { frames: snowTop(carpFrames(c), { rel: true, maxRow: 0 }), ring: false }])),
  poleLong: { frames: pole(POLES.long.h), pal: POLE_PAL }, poleShort: { frames: pole(POLES.short.h), pal: POLE_PAL },
  basket: { frames: [BASKET, BASKET_EMPTY] }, cake: { frames: [CAKE] }, plate: { frames: PLATE }, lantern: { frames: [LANTERN] },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene per time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening); in the morning the pole is raised first,
// in the afternoon the cakes are handed over first, once each: after that
// the carp just swim.
const SCENE_OF = ["lamp", "ready", "raise", "cake", "dusk", "night"];
const WINDS = ["wet", "breeze", "out", "hard"];
function plan(ctx, st = {}) {
  const c = cell(ctx), raised = !!st.raised, wind = ctx.family === "fog" ? "calm" : WINDS[windOf(ctx)];
  const first = SCENE_OF[c], done = (first === "raise" && raised) || (first === "cake" && st.cakeElder && st.cakeLittle);
  const scene = first === "raise" || first === "cake" ? "swim" : first;
  const opener = (first === "raise" || first === "cake") && !done ? first : undefined;
  const n = raised || c >= 3 ? 3 : 1;
  return {
    scene, opener, n, wind,
    // the basket in the mother's hands until the carp are on the pole
    basket: (c === 1 || c === 2) && !raised ? "full" : null,
    lamp: c >= 4, lantern: c === 0,
    elderCake: !!st.cakeElder || c >= 4, littleCake: !!st.cakeLittle || c >= 4,
    rime: ctx.band === "freezing", snow: ctx.family === "snow",
  };
}
// who stands where, from the pole outward, by scene; in raise the father at
// the foot and the mother beside him with the basket
const CAST = {
  lamp: ["father"], ready: ["mother", "elder"], raise: ["father", "mother", "elder", "little"], swim: ["father", "mother", "elder", "little"],
  cake: ["elder", "mother", "little", "father"], dusk: ["father", "elder", "little", "mother"], night: ["father", "elder", "little", "mother"],
};
// who stays when the card has fewer places than the cast (the rest keep
// their places' order): a parent and a boy first; in the evening the
// mother and the younger boy, who go first
const KEEP = { swim: ["father", "elder", "mother", "little"], dusk: ["father", "elder", "mother", "little"], night: ["mother", "little", "father", "elder"] };
const castOf = (scene, seats) => {
  const keep = (KEEP[scene] || CAST[scene]).slice(0, seats);
  return CAST[scene].filter((w) => keep.includes(w));
};
const POLE_W = 56, BODY = 28, TIP = 40;
// How far the tipped pole reaches past its box: it tips away from the
// family, to the right or (mirrored) to the left, so both sides are declared.
const poleReach = (h) => { const R = turnReach(POLE_W, h, [TIP], { origin: [5, h] }), w = Math.max(R.l, R.r); return { t: R.t, l: w, r: w }; };
// the carp's frame at rest, by wind
const restOf = (wind) => (wind === "wet" ? WET : wind === "out" || wind === "hard" ? OUT : HANG);

// ---- the pole's picture (in its decoration box, or fixed to the screen)
// data: s (1 the carp to the right, -1 mirrored), short, n, k (each carp's
// frame), tip (degrees), wind, snow, rime, lamp
function paintPole(run, S, el, D) {
  const P = D.short ? POLES.short : POLES.long, sp = D.short ? S.poleShort : S.poleLong, H = sp.h;
  let carps = "";
  // the father's carp first, each smaller one over it, so every head shows
  // down the pole when they hang
  for (let i = 0; i < D.n; i++) {
    const c = S[`carp${i}`], y = P.slots[i];
    carps += `<div class="bd-carp" data-k="${i}" style="position:absolute;left:6px;top:${y}px;width:${c.w}px;height:${c.h}px;transform-origin:2px ${CARP[i].h}px">${frameHtml(c, D.k[i], 0, 0)}${D.snow ? frameHtml(S[`carpSnow${i}`], D.k[i], 0, 0) : ""}</div>`;
  }
  el.innerHTML = `<div class="bd-face" style="position:absolute;left:0;top:0;width:${POLE_W}px;height:${H}px${D.s < 0 ? ";transform:scaleX(-1)" : ""}">`
    + `<div class="bd-tilt" style="position:absolute;left:0;top:0;width:${POLE_W}px;height:${H}px;transform-origin:5px ${H}px;transform:rotate(${D.tip || 0}deg)">${frameHtml(sp, D.rime ? 1 : 0, 0, 0)}${carps}</div>`
    + (D.lamp ? `<div class="bd-lamp">${steadyGlowHtml(44, 16, H - 10, { opacity: 0.9 })}${frameHtml(S.lantern, 0, 11, H - S.lantern.h)}</div>` : "")
    + "</div>";
  const level = D.wind === "calm" ? 1 : WINDS.indexOf(D.wind);
  for (const box of el.querySelectorAll(".bd-carp")) {
    const i = +box.dataset.k;
    sway(box, level, { k: D.wind === "calm" ? 0.4 : [0.6, 0.8, 0.5, 0.45][level] });
    if (D.k[i] === OUT) for (const img of box.querySelectorAll("img")) run.loop(img, S[`carp${i}`].w, [500, 440, 280, 200][level], 2, OUT);
  }
}

// The pole for this sequence: on the card it has been on, else a card with
// room over it; without such a card, fixed at the bottom of the screen.
// → { d (the decoration, or null), el, data, card ({ el?, l, r }), H, redraw(), box() }
function standPole(run, S, st, P) {
  let B = run.bd;
  const pass = DECOR.forPass(run.owner);
  if (B && B.d && !B.d.dead && firstBox(B.d) && pass.some((c) => c.el === B.cardEl)) return B;
  if (B && B.d) DECOR.retire(B.d);
  const own = ownCard(run), fits = (room) => pass.filter((c) => c.room >= room && c.width >= 190 && c.el !== own);
  const list = fits(96).length ? fits(96) : fits(80), short = !fits(96).length;
  const kept = list.find((c) => c.el === st.card);
  // cards with a blank band over them first (the pole's height and more)
  const room = short ? 80 : 96;
  const card = kept || pickCard(list.filter((c) => c.width >= 230), 230, { own, room }) || pickCard(list, 190, { own, room });
  if (card) {
    // a pole that will be tipped declares its reach when it is made; one
    // made without it (earlier in the window) is not tipped
    const sp = short ? S.poleShort : S.poleLong, reach = P.opener === "raise" && !short ? poleReach(sp.h) : null;
    const data = { s: 1, short, n: P.n, k: [0, 0, 0].map(() => restOf(P.wind)), tip: 0, wind: P.wind };
    const d = run.decorate({
      id: "carp-pole", zone: "centre-top", at: 0.66, w: POLE_W, h: sp.h, sink: 2, inset: 4, data,
      ...(reach ? { reach } : {}),
      pick: onCardEl(card.el), draw: (box) => paintPole(run, S, box.el, box.data), grow: (box) => fadeIn(box, 700), leave: fadeOut,
    });
    const box = firstBox(d);
    if (box) {
      // the family on the side with more card, the carp to the other
      data.s = box.x - card.left >= card.left + card.width - box.x - POLE_W ? 1 : -1;
      DECOR.redraw(d);
      st.card = card.el;
      if (B && B.fixed) B.fixed.remove();
      return (run.bd = { d, cardEl: card.el, data, H: sp.h, reach: !!reach });
    }
    DECOR.retire(d);
  }
  if (B && B.fixed && B.fixed.isConnected) return B;
  const sp = S.poleLong, data = { s: 1, short: false, n: P.n, k: [0, 0, 0].map(() => restOf(P.wind)), tip: 0, wind: P.wind };
  const el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.dataset.bdFixed = "carp-pole";
  el.style.cssText = `position:absolute;left:140px;top:${innerHeight - sp.h}px;width:${POLE_W}px;height:${sp.h}px`;
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
  run.atEnd(() => run.fx(el, [{ opacity: 0 }], { duration: 600, fill: "forwards" }).finished.catch(() => {}));
  return (run.bd = { d: null, fixed: el, data, H: sp.h });
}

// Where the pole and the family are now: { x (the pole box's left), fam
// (the family's side of it), room (px for them), outer (px beyond the pole),
// end (where they leave), y, g (the leg) }
function ground(B) {
  if (!B.d) {
    const y = innerHeight;
    return { x: 140, fam: -1, room: 140, y, g: { y, c: {} } };
  }
  const box = firstBox(B.d);
  if (!box) return null;
  const c = box.card, fam = -B.data.s, l = c.left, r = c.left + c.width;
  const y = c.top - (c.cap ? 2 : 0);
  return { x: box.x, fam, room: fam < 0 ? box.x - l : r - box.x - POLE_W, outer: fam < 0 ? r - box.x - POLE_W : box.x - l, end: fam < 0 ? l + 16 : r - 16, y, g: { c, x0: l + 14, x1: r - 14, y } };
}

// ---- the scenes
function repaint(B, run, S) { if (B.d) DECOR.redraw(B.d); else paintPole(run, S, B.fixed, B.data); }
const carpEls = (B) => [...(B.d ? firstBox(B.d)?.el : B.fixed)?.querySelectorAll(".bd-carp") || []];
// The carp's beat, told by the wind: in a breeze they hang, fill one after
// another from the top and swim, then ease; in a calm one tail stirs at a
// time; wet they hang and drip; in wind and storm they stream all along.
async function swim(X, ms = 8000) {
  const { C, B, run, S, P } = X, set = (i, f) => { if (B.data.k[i] !== f) { B.data.k[i] = f; repaint(B, run, S); } };
  const n = () => B.data.n;
  if (P.wind === "out" || P.wind === "hard") return C.wait(ms);
  if (P.wind === "wet") {
    for (let t = 0; t < ms; t += 700) {
      const G = X.at(), i = (t / 700) % n() | 0;
      if (G) puff(run, G.x + (B.data.s > 0 ? 14 : POLE_W - 14), G.y - B.H + (B.data.short ? POLES.short : POLES.long).slots[i] + CARP[i].len * 2, { n: 3, spread: 6, colour: "#4f8fd6", dy: 16, ms: 600 });
      if (!(await C.wait(700))) return false;
    }
    return true;
  }
  if (P.wind === "calm") {
    for (let i = 0; i < n(); i++) {
      set(i, HALF);
      if (!(await C.wait(1400))) return false;
      set(i, HANG);
      if (!(await C.wait(600))) return false;
    }
    return true;
  }
  for (const f of [HALF, OUT]) for (let i = 0; i < n(); i++) {
    set(i, f);
    if (!(await C.wait(300))) return false;
  }
  if (!(await C.wait(ms - 2000))) return false;
  for (const f of [HALF, HANG]) for (let i = n() - 1; i >= 0; i--) {
    set(i, f);
    if (!(await C.wait(250))) return false;
  }
  return true;
}

// The umbrella's top, px over the figure's: the shaft runs down beside the
// face to half the figure's height on everyone (the father's -14 for his
// 19 rows), so it sits higher over the shorter boys and never runs down past
// a boy's hands to his legs.
const umbrellaY = (who) => -14 - (19 - PEOPLE[who].frames[0].length);
function makeActor(X, who) {
  const { C, S, look, run, P } = X;
  const a = C.actor(S[who], who, { speed: X.speed, cycle: 520 });
  a.who = who;
  LOOKS.dress(run, a.el, look, { umbrella: [3, umbrellaY(who)], strips: { snow: S[`${who}Snow`], shades: S[`${who}Shades`] }, glow: 70, mouth: [8, 10] });
  a.strips = a.el.querySelectorAll("img.st");
  // before it is light the father carries a small lantern
  if (P.lantern) {
    run.wear(a.el, S.lantern, 12, a.h - 18, "lantern");
    a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(34, 18, a.h - 12, { opacity: 0.85 }));
  }
  if ((who === "elder" && P.elderCake) || (who === "little" && P.littleCake)) holdCake(X, a);
  // the mother brings the boys' carp folded in a basket, at dawn and to the raising
  if (who === "mother" && P.basket) {
    a.basket = wearFrame(a.el, X.S.basket, 10, a.h - 26, "basket", 0);
    a.holding = true;
    a.carry = F.carry;
  }
  return a;
}
// a cake in the hands: held out, also while walking
function holdCake(X, a) {
  wearFrame(a.el, X.S.cake, 17, a.h - (a.who === "elder" ? 20 : 18), "cake");
  a.holding = true;
  a.carry = F.carry;
}
const restPose = (a) => (a.holding ? F.hold : F.stand);
// Actor a to its place i from the pole: dropped in, or (along the bottom
// edge) walking in from the side; it faces the pole.
async function arrive(X, a, i) {
  const { C, G, B } = X, x = X.spot(i), d = -G.fam;
  if (!B.d) {
    C.place(a, -20 - 4 * i, G.y, 1);
    if (!(await C.walk(a, G.g, x, 110))) return false;
  } else if (!(await C.drop(a, G.g, x, d))) return false;
  a.i = i;
  C.pose(a, restPose(a), d);
  return true;
}
// off the family's side, the one farthest from the pole first
async function goOff(X, list) {
  const { C, G, B } = X;
  const order = list.slice().sort((m, n) => n.i - m.i);
  await Promise.all(order.map(async (a, k) => {
    await $(C.wait(k * 500));
    const end = B.d ? G.end : -30;
    if ((end - a.x) * G.fam > 0) await $(C.walk(a, G.g, end));
    if (B.d) await $(C.exit(a, G.fam));
  }));
}
// the family in its places, coming in one after another
async function gather(X, names) {
  const list = names.map((w) => makeActor(X, w));
  await Promise.all(list.map(async (a, i) => { await $(X.C.wait(i * 250)); await $(arrive(X, a, i)); }));
  return list;
}
// The two boys' carp go from the basket (its box on the screen, from) to
// their tie points on the pole tipped by tip degrees: each starts at the
// basket and slides to its place in the pole's own (turned, mirrored) frame,
// the elder's first, the younger's when it is on (it waits at the basket).
const HAND_MS = 1600, HAND_GAP = 2000;
function handUp(X, from, tip) {
  const { B, run } = X, P = B.data.short ? POLES.short : POLES.long, H = B.H, s = B.data.s;
  const boxEl = B.d ? firstBox(B.d)?.el : B.fixed;
  if (!boxEl) return;
  const o = boxEl.getBoundingClientRect(), r = (tip * Math.PI) / 180, cs = Math.cos(r), sn = Math.sin(r);
  for (const el of carpEls(B)) {
    const i = +el.dataset.k;
    if (!i) continue;
    // the tie point (the carp's mouth) in the face, turned about the foot
    const px = 8 - 5, py = P.slots[i] + CARP[i].h - H, fx = 5 + px * cs - py * sn, fy = H + px * sn + py * cs;
    let dx = 0, dy = 20 + 20 * (2 - i);
    if (from) {
      const vx = (from.left + from.width / 2 - (o.left + (s > 0 ? fx : POLE_W - fx))) * s, vy = from.top + from.height / 2 - (o.top + fy);
      dx = vx * cs + vy * sn;
      dy = -vx * sn + vy * cs;
    }
    for (const part of el.children) run.fx(part, [{ transform: `translate(${Math.round(dx)}px,${Math.round(dy)}px)` }, { transform: "none" }], { duration: HAND_MS, delay: (i - 1) * HAND_GAP, easing: "ease-out", fill: "backwards" });
  }
}
const look = (X, list, f) => { for (const a of list) X.C.pose(a, a.holding ? F.hold : f, -X.G.fam); };

const SCENES = {
  // before it is light: the father alone, a lantern in his hand
  lamp: async (X) => {
    const { C } = X, [a] = await gather(X, castOf("lamp", X.seats));
    C.pose(a, F.reach);
    await $(C.wait(1200));
    C.pose(a, F.stand);
    const s = swim(X);
    await $(C.wait(900));
    look(X, [a], F.up);
    await $(s);
    await $(C.wait(600));
    await goOff(X, [a]);
  },
  // dawn: the mother brings the basket with the boys' carp to the pole
  ready: async (X) => {
    const { C } = X, list = await gather(X, castOf("ready", X.seats)), [, b] = list;
    await $(C.wait(1200));
    const s = swim(X);
    await $(C.wait(700));
    look(X, list, F.up);
    await $(C.wait(3500));
    if (b) { C.pose(b, F.point); await $(C.wait(1200)); C.pose(b, F.reach); }
    await $(s);
    look(X, list, F.stand);
    await goOff(X, list);
  },
  // the morning: the family by the pole with only the father's carp, the
  // pole tipped away, the boys' carp handed up from the mother's basket to
  // their tie points one after the other, the pole raised again
  raise: async (X) => {
    const { C, B, D, run, S } = X, list = await gather(X, castOf("raise", X.seats));
    const [dad] = list, mum = list.find((a) => a.who === "mother");
    C.pose(dad, F.reach);
    const tilt = () => carpEls(B)[0]?.parentNode;
    // tipped only where the pole declared that reach (its spot was measured
    // for it) and the card has room for it beyond the pole, where the pole
    // stands now; else the carp run up it on a cord
    const now = X.at();
    const tip = (B.tipped = !!(B.d && B.reach && !B.data.short && now && now.outer >= 50));
    const turn = async (from, to, ms) => {
      const el = tilt();
      if (el) await $(C.move(el, [{ transform: `rotate(${from}deg)` }, { transform: `rotate(${to}deg)` }], ms, "ease-in-out"));
      B.data.tip = to;
      repaint(B, run, S);
    };
    try {
      await $(C.wait(1500));
      if (tip) await turn(0, TIP, 1700);
      await $(C.wait(400));
      // where the basket is now, before the carp leave it
      const from = mum.basket && mum.basket.isConnected ? mum.basket.getBoundingClientRect() : null;
      B.data.n = 3;
      repaint(B, run, S);
      if (mum.basket) setFrame(mum.basket, S.basket, 1);
      diaryMark(D, "raised");
      handUp(X, from, tip ? TIP : 0);
      await $(C.wait(HAND_GAP + HAND_MS + 300));
      if (tip) await turn(TIP, 0, 2000);
    } finally {
      if (B.data.tip) { B.data.tip = 0; repaint(B, run, S); }
    }
    look(X, list, F.up);
    const s = swim(X, 7000);
    await $(C.wait(1500));
    for (const a of list) if (a.who === "elder" || a.who === "little") C.pose(a, F.point);
    await $(s);
    await goOff(X, list);
  },
  // the carp swim and the family looks on; the little one steps out and points
  swim: async (X) => {
    const { C, G } = X, list = await gather(X, castOf("swim", X.seats));
    const s = swim(X);
    await $(C.wait(800));
    look(X, list, F.up);
    const kid = list.find((a) => a.who === "little");
    if (kid && G.room >= list.length * X.gap + 30) {
      const x = kid.x;
      await $(C.walk(kid, G.g, x + G.fam * 16, 30));
      C.pose(kid, kid.holding ? F.hold : F.point, -G.fam);
      await $(C.wait(1500));
      await $(C.walk(kid, G.g, x, 30));
      C.pose(kid, restPose(kid), -G.fam);
    } else if (kid) C.pose(kid, kid.holding ? F.hold : F.point, -G.fam);
    await $(s);
    await goOff(X, list);
  },
  // the afternoon: a leaf-wrapped rice cake handed to each boy
  cake: async (X) => {
    const { C, S, D, G } = X;
    const wide = X.seats >= 3, list = await gather(X, wide ? castOf("cake", X.seats) : ["mother", "elder"]);
    const mum = list.find((a) => a.who === "mother");
    let left = (D.st.cakeElder ? 0 : 1) + (D.st.cakeLittle ? 0 : 1);
    const plate = wearFrame(mum.el, S.plate, 12, mum.h - 26, "plate", left);
    mum.holding = true;
    mum.carry = F.carry;
    C.pose(mum, F.hold, -G.fam);
    const s = swim(X, 9000);
    const give = async (boy, mark) => {
      if (D.st[mark] || !boy) return;
      // she turns to him, he to her
      const d = Math.sign(boy.x - mum.x) || G.fam;
      C.pose(mum, F.hold, d);
      C.pose(boy, F.reach, -d);
      await $(C.wait(1300));
      setFrame(plate, S.plate, --left);
      holdCake(X, boy);
      diaryMark(D, mark);
      C.pose(boy, F.hold, -d);
      await $(C.wait(1100));
    };
    await $(C.wait(1000));
    await give(list.find((a) => a.who === "elder"), "cakeElder");
    if (wide) await give(list.find((a) => a.who === "little"), "cakeLittle");
    else if (!D.st.cakeLittle) {
      const elder = list[1];
      await goOff(X, [elder]);
      const kid = makeActor(X, "little");
      list[1] = kid;
      await $(arrive(X, kid, 1));
      await give(kid, "cakeLittle");
    }
    await $(s);
    await goOff(X, list.filter((a) => a.el.isConnected));
  },
  // dusk: all four look up, the lamp lit at the foot
  dusk: async (X) => {
    const list = await gather(X, castOf("dusk", X.seats)), s = swim(X);
    await $(X.C.wait(900));
    look(X, list, F.up);
    await $(s);
    await $(X.C.wait(700));
    await goOff(X, list);
  },
  // the evening: a last look; the mother and the little one go first
  night: async (X) => {
    const list = await gather(X, castOf("night", X.seats)), s = swim(X);
    await $(X.C.wait(900));
    look(X, list, F.up);
    await $(s);
    look(X, list, F.stand);
    await $(X.C.wait(500));
    await goOff(X, list);
  },
};

// ---- one sequence: one scene by the pole
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "bdDate", { card: null });
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), name = P.opener || P.scene, wx = LOOKS.of(ctx);
  const B = standPole(run, S, D, P);
  Object.assign(B.data, { n: name === "raise" ? 1 : P.n, k: [0, 0, 0].map(() => restOf(P.wind)), tip: 0, wind: P.wind, snow: P.snow, rime: P.rime, lamp: P.lamp });
  repaint(B, run, S);
  const G = ground(B);
  if (!G) return run.sleep(500);
  const gap = wx.acc === "umbrella" ? 38 : BODY;
  const seats = Math.max(2, Math.min(4, Math.floor((G.room - 2) / gap)));
  // the places, from the pole outward (closer when the card is narrow)
  const step = Math.min(gap, Math.max(20, (G.room - 4) / seats));
  const edge = G.fam < 0 ? G.x : G.x + POLE_W;
  const spot = (i) => edge + G.fam * (13 + i * step);
  const X0 = { run, S, ctx, P, D, B, G, look: wx, gap: step, seats, spot, speed: 58 * (wx.hurry ? LOOKS.HURRY : 1), at: () => ground(B) };
  await castPass(run, { side: -G.fam, legs: B.d ? [G.g] : null, stand: F.stand }, (C) => SCENES[name]({ ...X0, C }));
  await run.sleep(1500);
}

defineSeason({
  id: "boys-day-us",
  name: "Boys' Day",
  since: "0.3.4",
  aka: ["Children's Day", "Tango no Sekku"],
  cultures: ["usa"],
  date: DATE.fixed(5, 5),
  region: "Hawaii",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the mother", select: '[data-sf-actor="mother"]' },
    decor: { name: "the carp pole", id: "carp-pole", min: 1 },
  },
  internals: { umbrellaY, ART, F, CARP, POLES, CAST, KEEP, castOf, poleReach, SCENES, SCENE_OF, HANG, HALF, OUT, WET, POLE_W, plan, restOf, person, carp, sprites },
});
} // end of the show's own code
}
