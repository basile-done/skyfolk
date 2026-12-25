// Skyfolk 0.3.3, show file "wolfauslassen-de": built from src/seasons/wolfauslassen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "wolfauslassen-de";
export const helpers = ["props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blank, breath, castPass, defineSeason, dots, evening, fadeIn, fadeOut, firstBox, frameEl, frameHtml, grid, lazyArt, onCardEl, out, ownCard, pen, pickCard, propLive, propSet, puff, px, setFrame, smallHours, snowTop, steadyGlowHtml, sweat, windOf, zoneBox } = K;
{ // the show's own code
// wolfauslassen-de: Wolfauslassen (the Bavarian Forest, 10 November, the eve of St Martin's Day; one evening, dusk and night: young people with great bells at their hips walk in a double row behind the herdsman to a farmhouse, ring until the door opens, fall silent at his raised stick while he speaks, ring again once he is paid and go on; in the small hours the bells stand by the dark house and the herdsman comes with a lantern to look at them)
//
// The story, by time of day (plan() decides; the unit tests pin it down):
//   dusk and night, "round": the herdsman and the pairs come in ringing, stop
//     at the house; the door opens; the stick goes up and every sound mark
//     goes, the bells hang still; he speaks (his mouth only); a hand at the
//     door passes him a coin; the stick comes down, the bells start again and
//     the group turns and leaves the way it came.
//   the small hours (night before sunrise), "wait": the house dark, the bells
//     standing beside it, the herdsman alone with a lantern.
// The show plays at dusk and at night only (parts.day.phases).
// Weather (the show's own): an umbrella for the herdsman in the rain, drops
// off the bells; a hurry, a shorter silence and two pairs in a storm; snow
// caps on heads and bells, paler and fewer marks in snow and fog; the row
// leans into the wind; breath and sunglasses by the feel.

// ---- art
const WA_PAL = {
  ...PAL,
  J: "#4d5f82", j: "#7488ad", N: "#7a6252", M: "#9c8270", B: "#4a4f5c", // jackets (slate, brown) and their lit edges, trousers
  H: "#8a5a2c", F: "#c8902f", // hair
  T: "#aab3bd", t: "#727b87", E: "#e4e9ef", // a sheet-metal bell and its pale edge
  C: "#c0903c", c: "#8a6227", Z: "#f3d58f", // a round bell and its pale edge
  P: "#c89a5a", Q: "#f0dcae", // the stick and its knob
  R: "#9c4a36", r: "#c8503c", W: "#e9e2d0", X: "#4a2f22", D: "#8d5a32", G: "#ffd98a", // the house: roof, plaster, beams, door, lamp light
  A: "#d5dbe3", // an apron
  m: "#ffd34d", q: "#b4bdc8", // sound marks, and the dull ones
};

const BELL_BOX = ["...kk...", "..EEEE..", ".ETTTTt.", ".ETTTTt.", ".EttttT.", "ETTTTTTt", "ETTTTTTt", "ETttttTt", "ETTTTTTt", "EEEEEEEE"];
const BELL_ROUND = ["...kk...", "..ZZZC..", ".ZCCCCc.", "ZCCCCCCc", "ZCCCCCCc", "ZCCccCCc", "ZCCCCCCc", ".ZCCCCc.", "..kkkk..", "..ZZZZ.."];

// src put into the grid g at (dx, dy) ("." is clear)
const into = (g, src, dx, dy) => src.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + dy, ch); }));

// One ringer, facing right, from column x and row y (20 rows): lean 0..2
// (the back bent back), swing -1..2 (the bell thrown back or forward), legs.
function ringer(g, x, y, o, who) {
  const [P, H] = pen(g), { lean, swing, legs } = o, J = who.coat, j = who.lit;
  const hx = x + 2 - lean; // the head goes back with the lean
  H(hx, hx + 3, y, who.hair); H(hx - 1, hx + 4, y + 1, who.hair);
  for (let r = 2; r <= 5; r++) { P(hx - 1, y + r, who.hair); P(hx, y + r, r < 3 ? who.hair : "s"); H(hx + 1, hx + 3, y + r, "s"); }
  P(hx + 3, y + 3, "k");
  if (who.tail) { P(hx - 2, y + 3, who.hair); P(hx - 2, y + 4, who.hair); P(hx - 2, y + 5, who.hair); P(hx - 2, y + 6, who.hair); }
  for (let r = 6; r <= 12; r++) { const s = x + 1 - Math.round((lean * (12 - r)) / 6); H(s, s + 4, y + r, J); P(s + 4, y + r, j); }
  H(x + 1, x + 6, y + 12, "a"); // the strap
  if (legs === "tuck") { H(x + 1, x + 6, y + 13, "B"); H(x + 2, x + 7, y + 14, "B"); H(x + 2, x + 3, y + 15, "k"); H(x + 6, x + 7, y + 15, "k"); }
  else {
    const [a, b] = legs === "a" ? [-1, 1] : legs === "b" ? [1, -1] : [0, 0];
    for (let r = 13; r <= 18; r++) { const k = (r - 13) / 5; H(x + 1 + Math.round(a * k), x + 2 + Math.round(a * k), y + r, "B"); H(x + 4 + Math.round(b * k), x + 5 + Math.round(b * k), y + r, "B"); }
    H(x + 1 + a, x + 3 + a, y + 19, "k"); H(x + 4 + b, x + 6 + b, y + 19, "k");
  }
  const bx = x + 5 + swing, by = y + 10 - (swing > 1 ? 1 : 0);
  into(g, who.bell, bx, by);
  P(bx - 1, by - 1, J); P(bx, by, J); P(bx + 1, by, "s"); // an arm down to the hand on the bell
}
// The double row as one picture: the rear ringer higher and behind.
const PAIR_POSES = [
  { lean: 1, swing: 1, legs: "a" }, { lean: 2, swing: 0, legs: "stand" }, { lean: 1, swing: -1, legs: "b" }, { lean: 0, swing: 0, legs: "stand" },
  { lean: 0, swing: 0, legs: "tuck" }, { lean: 2, swing: 2, legs: "stand" }, { lean: 0, swing: -1, legs: "stand" }, { lean: 0, swing: 0, legs: "stand" },
];
const RINGERS = [
  { coat: "J", lit: "j", hair: "H", tail: true, bell: BELL_BOX }, // a girl
  { coat: "N", lit: "M", hair: "a", bell: BELL_ROUND }, // a boy
  { coat: "N", lit: "M", hair: "F", tail: true, bell: BELL_ROUND },
  { coat: "J", lit: "j", hair: "k", bell: BELL_BOX },
];
function pairFrames(rear, front, windy) {
  return PAIR_POSES.map((p) => {
    const g = grid(28, 24), q = windy && p.legs !== "tuck" ? { ...p, lean: -1 } : p; // bent into the wind
    ringer(g, 3, 0, q, rear);
    ringer(g, 13, 4, q, front);
    return out(g);
  });
}
// The herdsman, 16 × 30: a brimmed dark hat, a stick taller than he is.
// Frames: 0-3 walk, 4 jump, 5 slip, 6 the stick raised, 7 stand (the pairs'
// stand is 7 too: the frame castPass ends every walk with), 8 raised and
// speaking, 9 raised, the other hand out for the coin.
const HIRTE_POSES = [
  { legs: "a" }, { legs: "stand" }, { legs: "b" }, { legs: "stand" }, { legs: "tuck" }, { legs: "slip" },
  { legs: "stand", up: true }, { legs: "stand" }, { legs: "stand", up: true, talk: true }, { legs: "stand", up: true, reach: true },
];
function hirte(o) {
  const g = grid(16, 30), [P, H, V] = pen(g), y = 8;
  H(6, 9, y, "k"); H(6, 9, y + 1, "k"); H(4, 11, y + 2, "k");
  for (let r = 3; r <= 6; r++) { P(5, y + r, "a"); H(6, 9, y + r, "s"); }
  P(9, y + 4, "k");
  if (o.talk) { P(8, y + 6, "d"); P(9, y + 6, "d"); }
  for (let r = 7; r <= 13; r++) { H(5, 10, y + r, "N"); P(10, y + r, "M"); }
  H(5, 10, y + 13, "a");
  if (o.legs === "tuck") { H(5, 11, y + 14, "B"); H(5, 11, y + 15, "B"); H(5, 6, y + 16, "k"); H(10, 11, y + 16, "k"); }
  else {
    const [a, b] = o.legs === "a" ? [-1, 1] : o.legs === "b" ? [1, -1] : o.legs === "slip" ? [-3, 3] : [0, 0];
    for (let r = 14; r <= 20; r++) { const k = (r - 14) / 6; H(5 + Math.round(a * k), 6 + Math.round(a * k), y + r, "B"); H(8 + Math.round(b * k), 9 + Math.round(b * k), y + r, "B"); }
    H(5 + a, 7 + a, y + 21, "k"); H(8 + b, 10 + b, y + 21, "k");
  }
  if (o.up) { V(2, 2, 18, "P"); H(1, 3, 0, "Q"); H(1, 3, 1, "Q"); H(3, 5, y + 8, "N"); P(2, y + 8, "s"); }
  else { V(13, y + 4, y + 21, "P"); H(12, 14, y + 2, "Q"); H(12, 14, y + 3, "Q"); H(10, 12, y + 10, "N"); P(13, y + 10, "s"); }
  if (o.reach) { H(10, 13, y + 9, "N"); P(14, y + 9, "s"); }
  else if (o.up) { V(11, y + 8, y + 11, "N"); P(11, y + 12, "s"); }
  return out(g);
}
const HIRTE = HIRTE_POSES.map(hirte);
// Snow on both heads of a pair (the front one starts at row 4) and on the
// front bell (the rear bell's top sits by the front ringer's chin, where
// snow would read as a bar across the face); sunglasses for the herdsman.
const bellTops = (p) => [[13, 4]].flatMap(([x, y]) => [0, 1, 2, 3].map((i) => [x + 7 + p.swing + i, y + 10 - (p.swing > 1 ? 1 : 0)]));
const pairSnow = (frames) => snowTop(frames, { rel: true, maxRow: 5 }).map((f, i) => dots(f, bellTops(PAIR_POSES[i]).map(([x, y]) => [x, y, "n"]), 1, 1));
const HIRTE_SHADES = HIRTE_POSES.map(() => dots(blank(18, 32), [[8, 12, "k"], [9, 12, "k"], [10, 12, "k"], [11, 12, "k"]].map(([x, y, c]) => [x, y + 1, c])));

// The farmhouse, 26 × 24 (the house 24 wide, two columns on the right for
// the hand): a dark gable, pale walls, a window on the left, the door at the
// right end. Frames: 0 dark and shut, 1 lamp lit, 2 the door ajar, 3 open
// with the householder, 4 the hand out of the door with a coin, 5 a wave.
// Drawn for a group on the right; mirrored (doorFlip) for one on the left,
// so the door always faces the group and the arm reaches straight out of it.
function house(state, warm) {
  const g = grid(26, 24), [P, H, V] = pen(g);
  for (let r = 0; r <= 8; r++) { H(11 - Math.round(r * 1.35), 12 + Math.round(r * 1.35), r, "X"); if (r > 1) H(13 - Math.round(r * 1.35), 10 + Math.round(r * 1.35), r, "R"); }
  for (let r = 9; r <= 23; r++) H(1, 22, r, "W");
  H(0, 23, 9, "X"); H(1, 22, 23, "X"); V(1, 9, 23, "X"); V(22, 9, 23, "X");
  for (let r = 12; r <= 17; r++) H(3, 8, r, state ? "G" : "B");
  V(5, 12, 17, "X"); H(3, 8, 14, "X"); H(2, 9, 18, "X");
  if (warm) { V(2, 12, 17, "D"); H(6, 8, 15, "B"); H(6, 8, 16, "B"); H(6, 8, 17, "B"); } // a sash open
  for (let r = 11; r <= 22; r++) H(14, 22, r, "X");
  const door = state < 2 ? "D" : "G";
  for (let r = 12; r <= 22; r++) H(15, 21, r, state === 2 ? "D" : door);
  if (state < 2) { P(16, 17, "y"); V(18, 12, 22, "a"); }
  if (state === 2) V(21, 12, 22, "G"); // ajar on the hinge side away from the group
  if (state >= 3) {
    H(17, 19, 13, "H"); H(16, 20, 14, "H"); H(17, 19, 15, "s"); H(17, 19, 16, "s"); P(17, 15, "k"); P(19, 15, "k");
    for (let r = 17; r <= 22; r++) { H(16, 20, r, "u"); if (r > 18) H(17, 19, r, "A"); }
    if (state === 4) { H(21, 23, 18, "u"); P(24, 18, "s"); P(25, 18, "s"); } // out of the door, past the jamb
    if (state === 5) { V(21, 14, 17, "u"); P(21, 13, "s"); P(22, 13, "s"); }
  }
  return out(g);
}
const HOUSE = [0, 1, 2, 3, 4, 5].map((s) => house(s, false));
const HOUSE_WARM = [0, 1, 2, 3, 4, 5].map((s) => house(s, true));
// Three great bells standing on the ground.
const STANDING = (() => { const g = grid(26, 12); into(g, BELL_BOX, 0, 2); into(g, BELL_ROUND, 9, 2); into(g, BELL_BOX, 18, 2); return out(g); })();
const COIN = [".CC.", "CyyC", "CyyC", ".CC."];
const LANTERN = [".kkk.", ".kkk.", "kyGyk", "kGnGk", "kyGyk", ".kkk."];
const MARK = ["mm...", "..m..", "m..m.", ".m..m", ".m..m", "m..m.", "..m..", "mm..."];
const MARK_DULL = MARK.map((r) => r.replace(/m/g, "q"));

const ART = {
  pairA: { frames: pairFrames(RINGERS[0], RINGERS[1]), pal: WA_PAL },
  pairB: { frames: pairFrames(RINGERS[2], RINGERS[3]), pal: WA_PAL },
  windA: { frames: pairFrames(RINGERS[0], RINGERS[1], true), pal: WA_PAL },
  windB: { frames: pairFrames(RINGERS[2], RINGERS[3], true), pal: WA_PAL },
  pairSnow: { frames: pairSnow(pairFrames(RINGERS[0], RINGERS[1])), pal: WA_PAL, ring: false },
  hirte: { frames: HIRTE, pal: WA_PAL },
  hirteSnow: { frames: snowTop(HIRTE, { rel: true }), pal: WA_PAL, ring: false },
  hirteShades: { frames: HIRTE_SHADES, pal: WA_PAL, ring: false },
  haus: { frames: HOUSE, pal: WA_PAL },
  hausWarm: { frames: HOUSE_WARM, pal: WA_PAL },
  bells: { frames: [STANDING], pal: WA_PAL },
  coin: { frames: [COIN], pal: WA_PAL },
  lantern: { frames: [LANTERN], pal: WA_PAL },
  mark: { frames: [MARK, MARK_DULL], pal: WA_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
function plan(ctx) {
  const scene = smallHours(ctx) ? "wait" : "round", f = ctx.family, look = LOOKS.of(ctx), wind = windOf(ctx);
  const wild = WILD(f), dull = f === "fog" || f === "snow";
  return {
    scene,
    pairs: wild ? 2 : 3, // the most; the card may hold fewer
    speed: 75 * (look.hurry ? LOOKS.HURRY : 1) * (ctx.band === "hot" ? 0.8 : 1),
    silence: wild ? 3000 : 4200, // ms the bells hang still
    before: f === "exceptional" ? 1200 : 2000, // ms of ringing before the door
    dull, markEvery: dull ? 3 : 2, // ticks between sound marks
    windy: wind >= 2, drift: wind >= 2 ? 6 : 0, // the wind holds the marks back: they drift less far ahead of the row
    drops: f === "rain" || f === "storm",
    warm: ctx.band === "warm",
    lit: scene === "round", night: ctx.phase === "night",
    slip: !!look.slip,
  };
}

// ---- where they stand (pure)
const PAIR_GAP = 62, HIRTE_OFF = 24, ONE_PAIR = 108;
// the house is drawn for a group on its right: mirrored for one on the left
const doorFlip = (d) => d > 0;
const pairsIn = (room, max) => (room >= ONE_PAIR ? Math.min(max, 1 + Math.floor((room - ONE_PAIR) / PAIR_GAP)) : 0);
// l, r: the card's edges; L, R: the edges of what stands on it. → the side the
// group comes from (d: the way it walks in), how many pairs, everyone's x
// and where they come in from; null when neither side holds them. solo: the
// herdsman alone. prefer: the d when both sides hold as many.
function layout({ l, r, L, R, max = 3, prefer = 1, solo = false }) {
  const left = L - l, right = r - R;
  const count = (room) => (solo ? (room >= 48 ? 1 : 0) : pairsIn(room, max));
  const nl = count(left), nr = count(right);
  if (!nl && !nr) return null;
  const d = nl > nr ? 1 : nr > nl ? -1 : prefer, n = d > 0 ? nl : nr, edge = d > 0 ? L : R;
  const hirteX = edge - d * HIRTE_OFF;
  return {
    d, hirte: hirteX,
    pairs: solo ? [] : Array.from({ length: n }, (_, i) => hirteX - d * (54 + PAIR_GAP * i)),
    start: d > 0 ? l + 30 : r - 30,
  };
}

// ---- the sound marks: soft arcs off each bell, drifting and fading
function ring(X, a) {
  const { S, P, run } = X, d = a.d;
  for (const [bx, by] of [[21, 17], [31, 25]]) {
    const x = d > 0 ? bx * 2 - 2 : a.w - (bx * 2 - 2) - S.mark.w;
    const el = frameEl(S.mark, P.dull ? 1 : 0, x, by * 2 - 24, { flip: d < 0, attrs: 'data-mark=""' });
    a.el.appendChild(el);
    X.marks.add(el);
    const dx = d * ((P.dull ? 8 : 14) - P.drift);
    const an = run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: `translate(${dx / 2}px,-4px)`, opacity: P.dull ? 0.6 : 0.95, offset: 0.4 }, { transform: `translate(${dx}px,-9px)`, opacity: 0 }], { duration: 1100, fill: "both" });
    an.finished.then(() => { el.remove(); X.marks.delete(el); }, () => {});
  }
}
// every mark gone within a quarter of a second
function hush(X) {
  X.ringing = false;
  for (const el of X.marks) {
    X.run.fx(el, [{ opacity: 0.5 }, { opacity: 0 }], { duration: 200, fill: "forwards" });
    X.run.later(220, () => { el.remove(); X.marks.delete(el); });
  }
}
// The one clock of the ringing: everyone standing swings in step.
async function ringers(X) {
  const { C, P } = X;
  for (let t = 0; !X.over && !C.halted; t++) {
    if (X.ringing) for (const m of X.M) {
      if (m.there) C.pose(m.a, 5 + (t % 2), m.d);
      if (m.in && t % P.markEvery === 0) ring(X, m.a);
      if (m.in && P.drops && t % 3 === 0) puff(X.run, m.a.x + m.a.d * 14, m.a.y - 18, { n: 2, spread: 10, colour: "#8cc2ea", dy: 8, ms: 500 });
    }
    if (!(await C.wait(380))) return;
  }
}

// ---- the people
// data-sf-actor names; written as `name: "…"` because the conformance suite
// finds the self-test's actor in the source that way
const WHO = { hirte: { name: "hirte" }, ringers: { name: "ringers" } };
function herdsman(X) {
  const { C, S, run, look } = X;
  return C.actor(S.hirte, WHO.hirte.name, { speed: X.P.speed, cycle: 34000 / X.P.speed, dress: (el) => LOOKS.dress(run, el, look, { umbrella: [-12, 2], strips: { snow: S.hirteSnow, shades: S.hirteShades }, glow: 64, mouth: [6, 30], sweat: false }) });
}
function pair(X, i) {
  const { C, S, run, look, P } = X, sp = S[`${P.windy ? "wind" : "pair"}${i % 2 ? "B" : "A"}`];
  return C.actor(sp, WHO.ringers.name, { speed: P.speed, cycle: 34000 / P.speed, dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.pairSnow }, glow: 64, mouth: [8, 18], sweat: false }) });
}
// A walk to x on the one clock of the steps (X.t0): whoever walks, whenever
// they set off, shows the same walk frame at the same moment, so the bells
// swing in step on the way too.
function stride(X, a, x) {
  const go = X.C.walk(a, X.leg, x);
  for (const an of a.walk) an.startTime = X.t0;
  return go;
}
// a comes in from the edge of the card (or of the screen) and walks to x
async function arrive(X, a, x, d) {
  const { C, leg } = X;
  if (C.tied) await $(C.drop(a, leg, leg.x0, d));
  else { C.place(a, leg.x0, leg.y, d); a.el.style.opacity = ""; }
  await $(stride(X, a, x));
}
async function goOn(X, a, d) {
  const { C, leg } = X;
  await $(stride(X, a, leg.x0));
  if (C.tied) await $(C.exit(a, -d));
  else a.el.style.opacity = "0";
}

// the herdsman's umbrella (in rain) lowered and raised again: it fades over
// 400 ms, never cut
const umbrella = (X, a, up) => {
  const w = a.el.querySelector('[data-look="umbrella"]');
  if (!w) return;
  if (w.fade) w.fade.cancel();
  w.fade = X.run.fx(w, [{ opacity: up ? 0 : 1 }, { opacity: up ? 1 : 0 }], { duration: 400, fill: "forwards" });
};

async function round(X) {
  const { C, P, S, spot } = X, d = spot.d;
  const h = { a: herdsman(X), d, in: false, there: false };
  X.M = spot.pairs.map((x, i) => ({ a: pair(X, i), x, d, in: false, there: false }));
  X.marks = new Set(); X.ringing = true; X.over = false; X.t0 = document.timeline.currentTime;
  const clock = ringers(X);
  // in: the herdsman first, the pairs one after another
  const come = async (m, x, i) => {
    await $(C.wait(i * (80000 / P.speed + 350))); // 80 px of walking and the drop-in, so no pair drops onto the one in front
    m.in = true;
    await arrive(X, m.a, x, d);
    m.there = true;
  };
  const lead = (async () => {
    if (X.slip && X.leg.c) {
      const a = h.a, x = X.leg.x0 + (spot.hirte - X.leg.x0) / 2;
      await arrive(X, a, x, d);
      C.pose(a, 5, d);
      a.x += d * 16;
      await $(C.move(a.el, [C.at(a, a.x - d * 16, a.y), C.at(a, a.x, a.y)], 500, "ease-out"));
      await $(stride(X, a, spot.hirte));
    } else await arrive(X, h.a, spot.hirte, d);
    C.pose(h.a, 7, d);
  })();
  try {
    await Promise.all([lead, ...X.M.map((m, i) => come(m, m.x, i + 1))]);
    await $(C.wait(P.before / 2));
    X.set(2);
    await $(C.wait(300));
    X.set(3);
    await $(C.wait(P.before / 2));
    // the stick goes up: silence
    hush(X);
    for (const m of X.M) C.pose(m.a, 7, d);
    C.pose(h.a, 6, d);
    umbrella(X, h.a, false); // lowered while the stick is up, so the stick reads
    for (const m of [h, ...X.M]) m.a.el.dataset.sfIndoor = ""; // no breath in the silence (the toolkit's indoor mark)
    await $(C.wait(500));
    for (let i = 0; i < 5; i++) { C.pose(h.a, i % 2 ? 6 : 8, d); await $(C.wait((P.silence - 2000) / 5)); }
    C.pose(h.a, 9, d);
    X.set(4);
    // the coin, hand to hand
    // the householder's hand, out of the door on the group's side (art x 24-25, row 18)
    const b = X.box(), from = { x: d > 0 ? b.x + 2 : b.x + b.w - 2, y: b.y + 42 };
    await $(C.toss(S.coin, 0, from, { x: h.a.x + d * 14, y: h.a.y - 22 }, 2, 800, { wait: 400 }));
    X.set(3);
    await $(C.wait(300));
    // the stick drops and the bells start again
    C.pose(h.a, 7, d);
    for (const m of [h, ...X.M]) delete m.a.el.dataset.sfIndoor;
    umbrella(X, h.a, true);
    X.ringing = true;
    X.set(5);
    await $(C.wait(1800));
    X.set(1);
    // on to the next house the way they came: the last pair first
    const go = async (m, i) => {
      await $(C.wait((i * 60000) / P.speed));
      m.there = false;
      await goOn(X, m.a, d);
      m.in = false;
    };
    await Promise.all([...X.M.slice().reverse(), h].map(go));
  } finally {
    X.over = true;
    hush(X);
    await clock;
  }
}
async function wait(X) {
  const { C, S, run, spot } = X, d = spot.d, a = herdsman(X);
  X.t0 = document.timeline.currentTime;
  run.wear(a.el, S.lantern, 26, 34, "lantern");
  await arrive(X, a, spot.hirte, d);
  C.pose(a, 7, d);
  await $(C.wait(4500));
  await goOn(X, a, d);
}

// ---- one sequence
const NEEDS = [300, 236, 180]; // card widths, best first
const BOX = { id: "haus", zone: "centre-top", inset: 4, sink: 2, grow: fadeIn, leave: fadeOut };
async function play(run, ctx) {
  const S = sprites(), st = run.wa || (run.wa = { seq: 0, last: null });
  const P = plan(ctx), look = LOOKS.of(ctx), seq = st.seq++, side = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const all = DECOR.forPass(run.owner), o = { room: 68, own: ownCard(run) };
  const pickAt = (need, avoid) => pickCard(all, need, { ...o, avoid });
  const solo = P.scene === "wait", things = [];
  const house = P.warm ? S.hausWarm : S.haus;
  const max = Math.min(P.pairs, innerWidth < 600 ? 2 : 3);
  const first = P.scene === "round" ? 1 : 0;
  let spot = null, deco = null, box = null, card = null;
  // in the small hours the standing bells are part of the same picture as
  // the house, on the side the herdsman comes from (hd: the way he walks in)
  const bellsW = solo ? S.bells.w + 4 : 0, w = house.w + bellsW;
  let hd = side;
  const houseX = () => (hd > 0 ? bellsW : 0), bellsX = () => (hd > 0 ? 0 : house.w + 4);
  const doorX = (fl) => houseX() + (fl ? house.w - 37 : 37); // the lit door, for the glow
  const spec = (c) => ({ ...BOX, at: side > 0 ? 0.92 : 0.08, w, h: house.h, pick: onCardEl(c.el) });
  const hold = (c, b) => b && layout({ l: c.l, r: c.r, L: b.x, R: b.x + b.w, max, prefer: side, solo });
  // Every usable card is measured without drawing anything: zoneBox gives
  // the house's box after the core's slide. The cards pickCard offers come
  // first, the one used last time after the others, then every other card
  // wide enough; the first that holds two pairs (one on a card too short for
  // two) wins, else the one that holds the most. Only the winner is drawn.
  const cands = [];
  for (const n of NEEDS) for (const av of [st.last ? [st.last] : [], []]) { const c = pickAt(n, av); if (c && !cands.includes(c)) cands.push(c); }
  const rest = all.filter((c) => !cands.includes(c) && pickCard([c], NEEDS[NEEDS.length - 1], o));
  rest.sort((a, b) => (a.el === st.last) - (b.el === st.last));
  const want = solo ? 0 : Math.min(2, max);
  let best = null;
  for (const c of [...cands, ...rest]) {
    const sp = hold(c, zoneBox(spec(c), c));
    if (sp && (!best || sp.pairs.length > best.spot.pairs.length)) best = { c, spot: sp };
    if (best && best.spot.pairs.length >= want) break;
  }
  if (best) {
    hd = best.spot.d;
    const dc = run.decorate({
      ...spec(best.c), data: { f: first, flip: doorFlip(best.spot.d) },
      draw: (b) => {
        b.el.innerHTML = (P.lit && P.night ? steadyGlowHtml(30, doorX(b.data.flip), house.h - 16, { opacity: 0.35 }) : "") + frameHtml(house, b.data.f, houseX(), 0, { flip: b.data.flip })
          + (solo ? frameHtml(S.bells, 0, bellsX(), house.h - S.bells.h, { attrs: 'data-bells=""' }) : "");
      },
    });
    // where it really stands (another decoration on the card may have moved it)
    const sp = hold(best.c, firstBox(dc));
    if (sp) {
      card = best.c; deco = dc; spot = sp; hd = sp.d;
      st.last = card.el;
      things.push(deco);
      box = () => { const b = firstBox(deco); return { x: b.x + houseX(), y: b.y, w: house.w, h: house.h }; };
    } else DECOR.retire(dc);
  }
  let fixed = null, pic = null; // pic: the house picture at the foot of the screen
  // the house (and bells) at the foot of the screen fade out over 500 ms,
  // never cut: at the end of the sequence and at the window's end
  const fadeFixed = () => Promise.all((fixed || []).splice(0).map((el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove())));
  if (!card) {
    // along the foot of the screen: the house a picture there
    const hx = Math.round(side > 0 ? innerWidth - 40 - w : 40), y = innerHeight - 2;
    spot = layout({ l: -60, r: innerWidth + 60, L: hx, R: hx + w, max, prefer: side, solo });
    if (!spot) return run.sleep(1000);
    hd = spot.d;
    spot.start = spot.d > 0 ? -40 : innerWidth + 40;
    const put = (sp, x) => { const el = frameEl(sp, 0, x, y - sp.h + 2, { attrs: 'data-haus=""' }); run.stage.appendChild(el); run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 }); return el; };
    fixed = [put(house, hx + houseX())];
    if (solo) fixed.push(put(S.bells, hx + bellsX()));
    pic = fixed[0];
    setFrame(pic, house, first);
    run.atEnd(fadeFixed); // the window's end fades them too
    box = () => ({ x: hx + houseX(), y: y - house.h + 2, w: house.w, h: house.h });
  }
  // the door faces the group, and the hand reaches out of it towards them
  const flip = doorFlip(spot.d);
  if (deco) { deco.data.flip = flip; DECOR.redraw(deco); }
  else { const inner = pic.firstChild; inner.style.transform = flip ? "scaleX(-1)" : ""; }
  const set = (f) => (deco ? propSet(run, deco, { f }, false) : setFrame(pic, house, f));
  const leg = card ? { c: card, x0: spot.start, x1: spot.hirte, y: card.top - (card.cap ? 2 : 0) } : { c: null, x0: spot.start, x1: spot.hirte, y: innerHeight - 2 };
  try {
    await castPass(run, { side: spot.d, legs: card ? [leg] : null, speed: P.speed, stand: 7 }, async (C) => {
      const X = { run, S, P, C, look, spot, leg, set, box, slip: P.slip };
      await (solo ? wait(X) : round(X));
    });
    await run.sleep(900);
  } finally {
    for (const x of things) if (propLive(x)) DECOR.retire(x);
    await fadeFixed();
  }
}

defineSeason({
  id: "wolfauslassen-de",
  name: "Wolfauslassen",
  since: "0.3.3",
  aka: ["Wolfausläuten"],
  cultures: ["germany"],
  date: DATE.fixed(11, 10),
  region: ["Bavaria"],
  parts: { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the herdsman", select: '[data-sf-actor="hirte"]' },
    decor: { name: "the farmhouse", id: "haus", min: 1 },
  },
  internals: { ART, sprites, plan, layout, doorFlip, PAIR_GAP, HIRTE_OFF, ONE_PAIR, PAIR_POSES, HIRTE_POSES },
});
} // end of the show's own code
}
