// Skyfolk 0.3.0, show file "bevrijdingsdag-nl": built from src/seasons/bevrijdingsdag-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "bevrijdingsdag-nl";
export const helpers = ["diary","doors","embers","props","route","sea","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, WILD, actorAt, bob, breath, byTop, cardLeg, cast, castPass, cell, cruise, defineSeason, diaryMark, diaryOf, emberFire, emberSet, evening, eyesOf, fadeIn, fadeOut, firstBox, follow, frameHtml, grid, hl, lampsLit, lazyArt, legDir, legOnCard, line, onCardEl, onLeg, out, ownCard, pen, pickCard, propLive, propSet, px, rise, route, routeStepIn, routeStepOut, routeToCard, routeVia, safe, seaOn, setDecor, skyLook, snowTop, stamp, steadyGlowHtml, stretchLeg, sway, throughDoor, tint, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// bevrijdingsdag-nl: Bevrijdingsdag, 5 May: runners carry a steady flame over the cards before dawn, a flag is put out on a house at sunrise, the flame lights a fire bowl on the square, a band plays to a picnic blanket, the flag comes in at dusk and a band plays on the water in the evening
//
// Liberation Day. The day begins at solar midnight of 5 May; the show is
// that one day.
// A quiet, glad show: at most four figures at a time, every flame a single
// steady frame with a glow that never pulses, every change of a fire a
// cross-fade. The national flag only as one small flag on one house, plain
// red, white and blue; it is put out and taken in furled with its pole, so it
// is never seen below the pole's tip, and it flies from sunrise to sunset.
// Red, white and blue appear together in that flag and nowhere else.
//
// The story, by time of day (playOf() decides; the unit tests pin it down):
//   small hours: "relay": two runners carry the flame over the dark cards;
//     one lights the other's torch from their own. The cast is the two runners.
//   dawn: "flag" (until it is out): a householder puts the flag out at the
//     door; then "arrive": a runner brings the flame to the fire bowl on the
//     square and lights it while three townspeople clap; then "relay" again.
//   morning: "arrive" (it lights the bowl if dawn did not), then "gather":
//     two townspeople come to look at the burning bowl.
//   afternoon: "festival": a band plays on a small stage, two visitors sit on
//     a picnic blanket by it; notes rise from the stage.
//   dusk: "strike" (until it is in): the flag is furled and taken in; then
//     "gather" at the bowl.
//   evening: "concert": a band plays on a floating stage on a ribbon of water
//     along the bottom of the screen; two listeners sit on a card.
// What stands on the cards follows from the time of day and what the date
// has seen (standing()), so a page opened at any hour is right.
// Weather: the shared looks for the townspeople (umbrella, snow, glow, hurry,
// slip, breath, sunglasses); the runners' hands are full with the torch (a
// small flame and a hand cupped by it in rain); the flag hangs, flies, flutters or streams
// with the wind; storms and the exceptional cover both stages (no music, no
// sitting); rain and snow keep the blanket rolled; the bowl burns low in a
// storm and steams in rain and snow.

// ---- art
const BV_PAL = {
  ...PAL, ...EMBER,
  R: "#ae1c28", J: "#21468b", // the flag only (its white is n)
  K: "#9a4a32", j: "#7c3b28", // brick and its courses
  V: "#f2e36b", M: "#8fd8b8", N: "#2c3a5c", W: "#8a8f99", // vests, shorts
  T: "#2f8f8a", C: "#c9952f", G: "#4f9a4a", c: "#efe6c8", // coats, jumper and canvas, cream
  I: "#4a4e57", i: "#2f3238", P: "#7a5a3a", p: "#a98a5a", D: "#6f7f5f", // iron, planks, tarpaulin
  Q: "#3b6ea5", q: "#7fb0de", L: "#ffe9a8", // water, a lit pane or bulb
};
const NIGHT_PAL = { ...BV_PAL, Q: "#1f3350", q: "#2f4c72", n: "#8fa6c0" };
const FOG_PAL = { ...BV_PAL, Q: "#c7d0d8", q: "#dfe5ea" };

// People, facing right. A grown-up 14 × 20, a child 12 × 16: hair, a face in
// profile, a top in a capital letter (tint gives each figure its own), legs.
const AD = { W: 14, H: 20, bx: 4, bw: 6, hx: 5, hw: 5, f1: 5, t0: 7, t1: 13, l0: 14, hair: "a", leg: () => "a" };
const KD = { W: 12, H: 16, bx: 3, bw: 5, hx: 4, hw: 4, f1: 4, t0: 5, t1: 9, l0: 10, hair: "b", leg: () => "u" };
const RN = { ...AD, hair: "l", leg: (y) => (y < AD.l0 + 2 ? "N" : "s") };
// arm paths from the shoulder ([dx, dy]; the last pixel is the hand)
const ARM = {
  down: [[0, 0], [0, 1], [0, 2], [0, 3]], swing: [[0, 0], [-1, 1], [-1, 2]],
  up: [[0, 0], [0, -1], [1, -2], [1, -3], [1, -4]], torch: [[0, 0], [1, -1], [1, -2], [1, -3], [1, -4], [1, -5]],
  fwd: [[0, 0], [1, 0], [2, 0], [3, 0]], reach: [[0, 0], [1, -1], [2, -2], [3, -3], [3, -4]], knee: [[0, 0], [1, 1], [1, 2], [1, 3], [1, 4]],
  clap: [[0, 0], [1, 1], [2, 1]], clap2: [[0, 0], [1, 1], [2, 2]], carry: [[0, 0], [1, 1], [1, 2]],
};
function fig(Z, o = {}) {
  const g = grid(Z.W, Z.H), [P, H] = pen(g), { bx, bw, hx, hw, f1, t0, t1, l0 } = Z, top = o.top || "T", sleeve = o.bare ? "s" : top;
  const sit = o.legs === "sit", dy = sit ? Z.H - 3 - t1 : o.bend ? 2 : 0, dx = o.bend ? 1 : 0, hd = o.lean || 0;
  const U = (x, y, c) => P(x + dx, y + dy, c), UH = (a, b, y, c) => H(a + dx, b + dx, y + dy, c);
  if (sit) { H(bx, bx + bw + 2, Z.H - 2, Z.leg(l0)); H(bx, bx + bw + 2, Z.H - 1, Z.leg(l0)); P(bx + bw + 3, Z.H - 1, "k"); P(bx + bw + 3, Z.H - 2, "k"); P(bx + bw + 3, Z.H - 3, "k"); }
  else if (o.legs === "tuck") {
    for (let y = l0; y < Z.H - 3; y++) { H(bx, bx + 1, y, Z.leg(y)); H(bx + bw - 2, bx + bw - 1, y, Z.leg(y)); }
    H(bx - 1, bx + 1, Z.H - 3, "k"); H(bx + bw - 1, bx + bw + 1, Z.H - 3, "k");
  } else {
    const [a, b] = o.legs || [0, 0];
    for (let y = l0; y < Z.H - 1; y++) { const t = (y - l0) / (Z.H - 2 - l0), A = Math.round(a * t), B = Math.round(b * t); H(bx + A, bx + 1 + A, y, Z.leg(y)); H(bx + bw - 2 + B, bx + bw - 1 + B, y, Z.leg(y)); }
    H(bx + a, bx + a + 2, Z.H - 1, "k"); H(bx + bw - 2 + b, bx + bw + b, Z.H - 1, "k");
  }
  UH(hx + hd, hx + hw - 2 + hd, 0, Z.hair); UH(hx - 1 + hd, hx + hw - 1 + hd, 1, Z.hair);
  for (let y = 2; y <= f1; y++) UH(hx + hd, hx + hw - 1 + hd, y, "s");
  U(hx - 1 + hd, 2, Z.hair); U(hx - 1 + hd, 3, Z.hair); U(hx + hw - 2 + hd, 3, "k");
  for (let y = f1 + 1; y < t0; y++) UH(hx + 1, hx + 2, y, "s");
  for (let y = t0; y <= t1; y++) UH(bx, bx + bw - 1, y, top);
  const arm = (sx, path) => path.forEach(([ax, ay], i) => U(sx + ax, t0 + 1 + ay, i === path.length - 1 ? "s" : sleeve));
  if (o.back !== null) arm(bx - 1, ARM[o.back || "down"]);
  arm(bx + bw, ARM[o.arm || "down"]);
  (o.hands || []).forEach(([x, y]) => U(bx + bw + x, t0 + 1 + y, "s"));
  return out(g);
}
const WALK = [[-1, 1], [0, 0], [1, -1], [0, 0]], RUN = [[-2, 2], [0, 0], [2, -2], [0, 0]];
// the townspeople: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 an arm up, 8-9 clap,
// 10 sit, 11 sit and sway; a grown-up also 12 reach up (the pole), 13-14 carry
const folk = (Z, more) => [
  ...WALK.map((legs) => fig(Z, { legs })), fig(Z, { legs: "tuck", arm: "up" }), fig(Z, { legs: [-2, 2], arm: "fwd" }), fig(Z),
  fig(Z, { arm: "up" }), fig(Z, { arm: "clap", back: null, hands: [[2, 0]] }), fig(Z, { arm: "clap2", back: null, hands: [[3, -1]] }),
  fig(Z, { legs: "sit", arm: "fwd" }), fig(Z, { legs: "sit", arm: "up", lean: -1 }), ...more,
];
const BUUR = folk(AD, [fig(AD, { arm: "reach" }), fig(AD, { legs: [-1, 1], arm: "carry" }), fig(AD, { legs: [1, -1], arm: "carry" })]);
const KIND = tint(folk(KD, []), { T: "G" }, true);
const F = { stand: 6, up: 7, clap: [8, 9], sit: 10, sway: [10, 11], reach: 12, carry: 13 };
// the runner: 0-3 run, 4 jump, 5 slip, 6 stand with the torch up, 7 the torch
// held forward, 8 bent, hands on the knees, 9 stand, the free hand cupped by the flame
const run4 = (o) => RUN.map((legs) => fig(RN, { legs, ...o }));
const RO = { top: "V", bare: true, arm: "torch", back: "swing" };
const LOPER = [...run4(RO), fig(RN, { ...RO, legs: "tuck" }), fig(RN, { ...RO, legs: [-3, 3], back: "up" }), fig(RN, { ...RO, back: "down" }),
  fig(RN, { ...RO, arm: "fwd", back: "down" }), fig(RN, { ...RO, bend: true, arm: "knee", back: null }), fig(RN, { ...RO, back: null, hands: [[2, -5]] })];
const R = { stand: 6, fwd: 7, bent: 8, cup: 9 };
// where the torch's grip is pinned (px in the runner's box), per frame
const GRIP_ART = { up: [11, 3], 7: [13, 8], 8: [12, 14] };
const gripOf = (f) => (GRIP_ART[f] || GRIP_ART.up).map((v) => (v + 1) * 2);
// The torch, 5 × 10: 0 the flame upright, 1 leaning back, 2 small, 3 unlit.
const STICK = [".III.", "..b..", "..b..", "..b..", "..b..", "..b.."];
const FAKKEL = [["..F..", ".FFE.", ".EFE.", ".EEE."], [".F...", "FFE..", ".EFE.", ".EEE."], [".....", ".....", "..F..", ".EEE."], [".....", ".....", ".....", ".aaa."]].map((f) => [...f, ...STICK]);
const T_GRIP = [6, 16], T_FLAME = [7, 6]; // the grip and the flame's middle, px in the torch's box

// The house front, 24 × 24: a step gable, windows, a green door and, on the
// left wall, the iron holder the flagpole stands in. 0 by day, 1 panes lit.
const HUIS = [0, 1].map((lit) => {
  const g = grid(24, 24), [P, H] = pen(g);
  [[10, 13, 0], [10, 13, 1], [7, 16, 2], [7, 16, 3], [4, 19, 4], [4, 19, 5]].forEach(([a, b, y]) => H(a, b, y, y % 2 ? "K" : "j"));
  for (let y = 6; y < 24; y++) H(2, 21, y, y % 4 === 2 ? "j" : "K");
  const win = (x, y, w, h) => { for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) P(x + c, y + r, r === 0 || r === h - 1 || c === 0 || c === w - 1 ? "n" : lit ? "L" : "k"); };
  win(10, 2, 4, 4); win(5, 8, 4, 5); win(15, 8, 4, 5); win(5, 16, 4, 5);
  H(14, 18, 15, "n");
  for (let y = 16; y < 23; y++) { P(14, y, "n"); H(15, 17, y, "e"); P(18, y, "n"); }
  P(16, 19, "y"); H(13, 19, 23, "H"); H(0, 1, 11, "i"); P(1, 12, "i");
  return out(g);
});
const HOLDER = [1, 11], DOOR = 16; // the holder and the door's middle (art px)
// The flag on its pole, 18 × 14: the pole stands in the holder at (17, 13)
// and slants up to the left; the flag is at its tip (8, 4). 0 furled round
// the pole, 1 limp (wet), 2 a breeze, 3-4 flutter, 5 streaming.
const VLAG = (() => {
  const base = () => { const g = grid(18, 14); line(g, 17, 13, 8, 4, "a"); return g; };
  const cloth = (x0, dy, y0 = 4) => { const g = base(); for (let x = x0; x <= 8; x++) ["R", "R", "n", "n", "J", "J"].forEach((c, k) => px(g, x, y0 + dy(x) + k, c)); return out(g); };
  const furl = base();
  for (let i = 0; i < 5; i++) { const c = ["R", "n", "J", "n", "R"][i]; px(furl, 9 + i, 4 + i, c); px(furl, 8 + i, 5 + i, c); }
  const limp = base();
  for (let y = 5; y < 13; y++) for (let x = 5; x <= 8; x++) px(limp, x, y, y < 8 ? "R" : y < 10 ? "n" : "J");
  return [out(furl), out(limp), cloth(1, (x) => (x < 3 ? 1 : 0)), cloth(0, (x) => (x % 4 < 2 ? 0 : 1)), cloth(0, (x) => ((x + 2) % 4 < 2 ? 0 : 1)), cloth(0, () => 0, 3)];
})();
const FLAG_OF_WIND = [1, 2, 3, 5]; // windOf → the flag's frame (2: 3-4 in turn)

// The fire bowl, 18 × 20: an iron bowl on three legs; 0 laid with wood,
// 1 the flame catching, 2 burning, 3 burning low (a storm). One frame each.
const SCHAAL = [0, 1, 2, 3].map((s) => {
  const g = grid(18, 20), [P, H, V] = pen(g);
  H(5, 12, 9, "a"); line(g, 4, 9, 9, 6, "b"); line(g, 13, 9, 8, 6, "l");
  const fl = { 1: [[7, 10, 9], [7, 10, 8], [8, 9, 7], [8, 8, 6]], 2: [[4, 13, 9], [4, 13, 8], [5, 12, 7], [5, 12, 6], [6, 11, 5], [6, 11, 4], [7, 10, 3], [8, 10, 2], [9, 9, 1]], 3: [[3, 14, 9], [4, 13, 8], [5, 12, 7], [7, 10, 6]] }[s] || [];
  fl.forEach(([a, b, y]) => { H(a, b, y, "E"); if (b - a > 2 && y > fl[fl.length - 1][2]) H(a + 2, b - 2, y, "F"); });
  if (s === 1) P(8, 8, "F");
  H(1, 16, 10, "i"); H(2, 15, 11, "I"); H(3, 14, 12, "I"); H(5, 12, 13, "I");
  line(g, 6, 14, 3, 19, "I"); line(g, 11, 14, 14, 19, "I"); V(8, 14, 19, "i");
  return out(g);
});
const BOWL = { laid: 0, catch: 1, flame: 2, low: 3 };

// A stage, 52 × 30: a canvas roof with a row of bulbs, plank floor and legs,
// three musicians (a guitar, an accordion, a drum). 0 empty, 1-2 playing,
// 3 under a tarpaulin; 4-7 the same with the bulbs lit.
function musicians(g, k) {
  const [P, H, V] = pen(g), man = (x, hair, coat) => { H(x + 1, x + 3, 7, hair); for (let y = 8; y <= 9; y++) H(x + 1, x + 3, y, "s"); P(x + 3, 8, "k"); for (let y = 10; y <= 15; y++) H(x, x + 3, y, coat); for (let y = 16; y <= 19; y++) { P(x, y, "k"); P(x + 3, y, "k"); } };
  man(7, "a", "T"); line(g, 9, 15, 16, 9, "l"); H(8, 11, 14, "b"); H(8, 11, 15, "b"); P(12, k === 1 ? 14 : 12, "s");
  man(21, "y", "C"); const w = k === 1 ? 6 : 4; for (let y = 12; y <= 14; y++) H(24, 23 + w, y, y === 13 ? "k" : "G"); P(24 + w, 12, "s");
  man(37, "b", "V"); for (let y = 15; y <= 19; y++) H(33, 38, y, y === 15 || y === 19 ? "b" : "c");
  if (k === 1) { P(39, 11, "l"); P(40, 10, "l"); } else { P(39, 13, "l"); P(40, 14, "l"); }
}
const PODIUM = Array.from({ length: 8 }, (_, f) => {
  const g = grid(52, 30), [P, H, V] = pen(g), k = f % 4, lit = f >= 4;
  [[18, 33], [10, 41], [3, 48], [0, 51], [0, 51]].forEach(([a, b], y) => { for (let x = a; x <= b; x++) P(x, y, Math.floor(x / 4) % 2 ? "c" : "G"); });
  for (let x = 0; x < 52; x++) if (x % 4 < 2) P(x, 5, Math.floor(x / 4) % 2 ? "c" : "G");
  for (let x = 4; x < 50; x += 6) P(x, 6, lit ? "L" : "H");
  V(1, 5, 19, "a"); V(50, 5, 19, "a");
  if (k === 3) for (let y = 6; y <= 19; y++) H(2, 49, y, y % 5 === 1 ? "I" : "D");
  else if (k) musicians(g, k);
  H(0, 51, 20, "p"); H(0, 51, 21, "P"); H(0, 51, 22, "P");
  for (let x = 6; x < 52; x += 9) P(x, 21, "a");
  V(3, 23, 29, "P"); V(25, 23, 29, "P"); V(48, 23, 29, "P"); line(g, 4, 24, 24, 28, "p");
  return out(g);
});
// The same stage on a raft, 56 × 34: the stage without its legs on a plank
// deck and two floats.
const PONTON = PODIUM.map((f) => {
  const g = grid(56, 34), [P, H] = pen(g);
  H(0, 55, 29, "p"); H(0, 55, 30, "P");
  for (let y = 31; y <= 33; y++) { H(y === 33 ? 5 : 4, y === 33 ? 20 : 21, y, "I"); H(y === 33 ? 35 : 34, y === 33 ? 50 : 51, y, "I"); }
  return stamp(out(g), f.slice(0, 23), 2, 6);
});
// The picnic blanket, 26 × 6, checked green and cream: 0 rolled, 1 spread,
// 2 spread with a basket.
const KLEED = [0, 1, 2].map((f) => {
  const g = grid(26, 6), [P, H] = pen(g);
  if (!f) { for (let y = 3; y <= 5; y++) H(9, 16, y, y === 4 ? "c" : "G"); P(16, 4, "G"); return out(g); }
  for (let y = 3; y <= 5; y++) for (let x = 0; x < 26; x++) P(x, y, (Math.floor(x / 2) + y) % 2 ? "G" : "c");
  if (f === 2) { H(19, 21, 0, "b"); P(18, 1, "b"); P(22, 1, "b"); for (let y = 2; y <= 4; y++) H(17, 23, y, y === 3 ? "b" : "l"); }
  return out(g);
});
const NOOT = [["...L.", "...LL", "...L.", "...L.", ".LLL.", ".LL.."], [".LLLL", ".L..L", ".L..L", ".L..L", "LL.LL", "L..L."]];
const GOLF = ["..n.......nn....", ".nqn.....nqqn...", "nqqqn...nqqqqn.n", "qqqqqnnnqqqqqqnq", "qqQqqqqqqqqQqqqq", "qqqqqqqQqqqqqqqq", "QqqqqQqqqqQqqqqQ", "QQQQQQQQQQQQQQQQ"];

const art = (frames, o) => ({ frames, pal: BV_PAL, ...o }), over = (frames) => art(frames, { ring: false });
// Dark glasses that read at card size (the hot look): an overlay on the
// outlined grid, per frame the eye row (found in the top 13 rows) dark
// across the face (the lens and the arm back to the hair) and a lens row
// under it on the front half.
const bigShades = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2), e = eyesOf(f.slice(0, 13), true);
  if (e) {
    const [y, x] = e, row = f[y], face = (c) => c === "s" || c === "k";
    let l = x, r = x;
    while (l > 0 && face(row[l - 1])) l--;
    while (r < row.length - 1 && face(row[r + 1])) r++;
    hl(g, l + 1, r + 1, y + 1, "k");
    const [a, b] = r - x <= x - l ? [x - 1, r] : [l, x + 1];
    for (let k = a; k <= b; k++) if (f[y + 1] && face(f[y + 1][k])) px(g, k + 1, y + 2, "k");
  }
  return out(g);
});
const body = (name, frames, shades = true) => ({ [name]: art(frames), [name + "Snow"]: over(snowTop(frames, { rel: true })), ...(shades ? { [name + "Shades"]: over(bigShades(frames)) } : {}) });
const ART = {
  ...body("loper", LOPER, false), ...body("loperB", tint(LOPER, { V: "M", N: "W" }, true), false),
  ...body("buur", BUUR), ...body("buurvrouw", tint(BUUR, { T: "C" }, true)), ...body("bewoner", tint(BUUR, { T: "c" }, true)), ...body("kind", KIND),
  fakkel: art(FAKKEL), huis: art(HUIS), vlag: art(VLAG), schaal: art(SCHAAL), podium: art(PODIUM), ponton: art(PONTON), kleed: art(KLEED), noot: art(NOOT),
  golf: art([GOLF], { ring: false }), golfNight: art([GOLF], { ring: false, pal: NIGHT_PAL }), golfFog: art([GOLF], { ring: false, pal: FOG_PAL }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes of each time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening), the first opening.
const CELL_SCENES = [["relay"], ["flag", "arrive", "relay"], ["arrive", "gather"], ["festival"], ["strike", "gather"], ["concert"]];
const sceneOf = (ctx) => CELL_SCENES[cell(ctx)];
// The scene of sequence n of this time of day in the window, from what the
// date has seen (st: up, the flag is out; lit, the bowl is lit; down, the flag is in).
function playOf(ctx, st = {}, n = 0) {
  switch (cell(ctx)) {
    case 0: return "relay";
    case 1: return !st.up ? "flag" : !st.lit || n % 3 === 0 ? "arrive" : "relay";
    case 2: return !st.lit || n % 3 === 0 ? "arrive" : "gather";
    case 3: return "festival";
    case 4: return !st.down ? "strike" : "gather";
    default: return "concert";
  }
}
// What stands on the cards and how it looks (a function of the time of day,
// the weather and the date's marks).
function standing(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, wind = windOf(ctx), wild = WILD(f);
  return {
    c, house: c > 0,
    flag: c === 1 ? !!st.up : c === 2 || c === 3 ? true : c === 4 ? !st.down : false,
    bowl: c === 0 ? null : c <= 2 && !st.lit ? "laid" : f === "storm" ? "low" : "flame",
    stage: c === 3, sea: c === 5, lit: lampsLit(ctx), wild,
    sit: !wild && f !== "rain" && f !== "snow", // the blanket spread, the visitors sitting
    ff: FLAG_OF_WIND[wind], wind,
    flame: f === "rain" ? 2 : wind >= 2 ? 1 : 0, // the torch's flame
    stand: f === "rain" ? R.cup : R.stand, // a runner standing still
    warm: skyLook(ctx, { warm: true }) === "warm", // hands rubbed at the bowl
  };
}
const stageFrame = (P) => (P.wild ? 3 : 1) + (P.lit ? 4 : 0);

// ---- what stands on the cards
const SC = 2, HX = 36, HY = 6, HB_W = HX + 52, HB_H = HY + 52; // the house's box: the flag left of the house
const FX = HX + (HOLDER[0] + 1) * SC - 36, FY = HY + (HOLDER[1] + 1) * SC - 28; // the flag's foot on the holder
const narrow = () => innerWidth < 600;
const flagEl = (d) => { const b = firstBox(d); return b && b.el.querySelector('[data-k="flag"]'); };
function houseOn(X) {
  const { run, S, W, P } = X;
  return run.decorate({
    id: "house", zone: "top-right", w: HB_W, h: HB_H, inset: 6, sink: 0, reach: 6,
    pick: onCardEl(W.houseEl), data: { lit: P.lit ? 1 : 0, flag: P.flag ? 1 : 0, ff: P.ff, wind: P.wind },
    draw: (box) => {
      const D = box.data, sp = S.vlag;
      box.el.innerHTML = frameHtml(S.huis, D.lit, HX, HY) + (D.flag ? `<div data-k="flag" style="position:absolute;left:${FX}px;top:${FY}px;width:${sp.w}px;height:${sp.h}px;transform-origin:36px 28px">${frameHtml(sp, D.ff, 0, 0)}</div>` : "");
      const w = box.el.querySelector('[data-k="flag"]');
      if (!w || !D.flag || D.ff === 0) return;
      if (D.ff === 3) run.loop(w.querySelector("img"), sp.w, 640, 2, 3);
      sway(w, D.wind, { k: 0.5 });
    },
    grow: fadeIn, leave: fadeOut,
  });
}
// The flag put out (its pole with the furled flag fades in at the holder,
// then it unfurls) or taken in (furled, then faded out with its pole).
async function flagSet(X, out) {
  const { run, W, P } = X, d = W.house;
  if (!propLive(d)) return;
  const step = async (ff) => { setDecor(d, "ff", ff); await run.sleep(300); };
  if (out) {
    Object.assign(d.data, { flag: 1, ff: 0 });
    DECOR.redraw(d);
    const w = flagEl(d);
    if (w) await run.fx(w, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }).finished.catch(() => {});
    if (P.ff !== 1) await step(1);
    return step(P.ff);
  }
  if (d.data.ff !== 1) await step(1);
  await step(0);
  const w = flagEl(d);
  if (w) await run.fx(w, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.catch(() => {});
  setDecor(d, "flag", 0);
}
// the fire's glow held still (the embers' own glow breathes)
const steady = (box) => box.el.querySelectorAll(".glow").forEach((g) => { g.style.animation = "none"; });
function bowlOn(X) {
  const { run, S, W, P } = X, sp = S.schaal;
  return emberFire(run, { el: W.bowlEl }, {
    id: "fire", sprite: sp, frames: BOWL, lit: SCHAAL, state: P.bowl, glow: 64, glowMax: 64, glowAt: [sp.w / 2, sp.h * 0.3], smokeAt: [sp.w / 2, 6],
    at: 0.5, grow: fadeIn, leave: fadeOut, drawn: steady,
  });
}
function stageOn(X) {
  const { run, S, W, P } = X, sp = S.podium, h = sp.h + 36;
  W.stage = run.decorate({
    id: "stage", zone: "top-left", w: sp.w, h, inset: 10, sink: 2, pick: onCardEl(W.stageEl), data: { f: stageFrame(P) },
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, box.data.f, 0, h - sp.h, { attrs: 'data-k="podium"' });
      if (box.data.f % 4 !== 3) run.loop(box.el.querySelector("img"), sp.w, 1200, 2, box.data.f);
    },
    grow: fadeIn, leave: fadeOut,
  });
  // the blanket beside the stage (asked 12 px right of it; the core may put it on the other side), on a card wide enough for both
  const kb = S.kleed, c = DECOR.forDecor(run.owner).find((k) => k.el === W.stageEl);
  W.blanket = !c || c.width < 200 ? null : run.decorate({
    id: "blanket", zone: "centre-top", at: (10 + sp.w + 12 + kb.w / 2) / c.width, follow: W.stage, w: kb.w, h: kb.h, inset: 10, sink: 2, pick: onCardEl(W.stageEl), data: { f: -1 },
    draw: (box) => { box.el.innerHTML = box.data.f < 0 ? "" : frameHtml(kb, box.data.f, 0, 0); },
  });
}
// The water along the bottom of the screen and the floating stage moored on
// it, fixed to the screen, for the rest of the window.
function seaUp(X) {
  const { run, S, ctx, W, P } = X, sp = S.ponton;
  W.sea = seaOn(run, ctx, { waves: S.golf, wavesNight: S.golfNight, wavesFog: S.golfFog }, { ms: 1800 });
  const el = (W.raft = run.actor(sp, "ponton")), img = el.querySelector("img.st"), f = stageFrame(P);
  el.dataset.sfFixed = "";
  el.style.zIndex = "1";
  if (f % 4 === 3) img.style.transform = `translateX(${-f * sp.w}px)`; else run.loop(img, sp.w, 1200, 2, f);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, fill: "both" });
  cruise(run, el, sp.w, sp.h, 1, Math.max(30000, run.left()), { lift: W.sea.H - 8, still: 0.5, bob: 1 });
}
function seaDown(X) {
  const { run, W } = X, el = W.raft;
  W.sea.remove();
  run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  W.sea = W.raft = null;
}
// Choose the cards (kept for the window) and bring what stands on them in
// line with the time of day and the date's marks.
function place(X, scene) {
  const { run, W, P } = X, cards = DECOR.forDecor(run.owner), own = ownCard(run), has = (el) => !!el && cards.some((c) => c.el === el);
  const pick = (need, room, avoid, list = cards) => { const c = pickCard(list, need, { room, own, avoid }); return c ? c.el : null; };
  if (!has(W.bowlEl)) W.bowlEl = pick(160, 70, [W.houseEl]);
  // the house on a narrow card when there is one, leaving the wide ones to the stage
  if (!has(W.houseEl)) W.houseEl = pick(110, 66, [W.bowlEl], cards.filter((c) => c.width < 200)) || pick(110, 66, [W.bowlEl]);
  if (P.stage && !has(W.stageEl)) {
    // a card wide enough for the blanket beside the stage first, else any that holds the stage
    W.stageEl = pick(200, 100, [W.houseEl, W.bowlEl]) || pick(190, 100, [W.houseEl, W.bowlEl]);
    const hc = !W.stageEl && cards.find((c) => c.el === W.houseEl);
    if (hc && hc.width >= 190) W.stageEl = W.houseEl; // only two cards: the stage takes the house's
  }
  const wantHouse = P.house && W.houseEl && !(P.stage && W.stageEl === W.houseEl);
  if (wantHouse && !propLive(W.house)) W.house = houseOn(X);
  else if (!wantHouse && propLive(W.house)) { DECOR.retire(W.house); W.house = null; }
  if (propLive(W.house)) {
    setDecor(W.house, "lit", P.lit ? 1 : 0);
    setDecor(W.house, "wind", P.wind);
    if (scene !== "flag" && scene !== "strike") { setDecor(W.house, "ff", P.flag ? P.ff : 0); setDecor(W.house, "flag", P.flag ? 1 : 0); }
  }
  if (P.bowl && W.bowlEl && !propLive(W.fire)) W.fire = bowlOn(X);
  else if (propLive(W.fire) && P.bowl && !(scene === "arrive" && P.bowl === "laid")) emberSet(run, W.fire, P.bowl, 1500);
  if (P.stage && W.stageEl && !propLive(W.stage)) stageOn(X);
  else if (propLive(W.stage) && !P.stage) { DECOR.retire(W.stage); if (propLive(W.blanket)) DECOR.retire(W.blanket); W.stage = W.blanket = null; }
  if (propLive(W.stage)) setDecor(W.stage, "f", stageFrame(P));
  if (P.sea && !W.sea) seaUp(X);
  else if (!P.sea && W.sea) seaDown(X);
}

// ---- the people
// data-sf-actor names: the runners loper and loperB, the townspeople buur, buurvrouw, bewoner and kind
// (the self-test looks for the visitor by this name)
const WHO = { name: "buur" };
const hurry = (X) => (X.look.hurry ? LOOKS.HURRY : 1);
function person(X, C, kind, umb) {
  const { run, S, look } = X, k = hurry(X), kid = kind === "kind";
  return C.actor(S[kind], kind, { speed: (kid ? 58 : 52) * k, cycle: 480 / k, dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: umb || (kid ? [-10, -18] : [-8, -16]), strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] }, glow: 60, mouth: kid ? [5, 10] : [6, 12],
  }) });
}
// A runner with a torch (lit or not), both hands busy with it in any weather;
// the flame a single frame with a steady glow.
function runner(X, C, kind, lit) {
  const { run, S, look, P } = X, k = hurry(X), sp = S.fakkel;
  const a = C.actor(S[kind], kind, { speed: 95 * k, cycle: 360 / k, dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S[kind + "Snow"] }, mouth: [6, 12] }) });
  const t = (a.torch = wearFrame(a.el, sp, 0, 0, "torch", 3));
  t.insertAdjacentHTML("afterbegin", steadyGlowHtml(44, T_FLAME[0], T_FLAME[1], { attrs: 'data-k="tglow"', opacity: lit ? 0.9 : 0 }));
  t.insertAdjacentHTML("beforeend", frameHtml(sp, P.flame, 0, 0, { attrs: 'data-k="flame"', style: `opacity:${lit ? 1 : 0}` }));
  grip(a, R.stand);
  return a;
}
function grip(a, f) { const [x, y] = gripOf(f); a.torch.style.left = `${x - T_GRIP[0]}px`; a.torch.style.top = `${y - T_GRIP[1]}px`; }
const tp = (C, a, f, d) => { C.pose(a, f, d); grip(a, f); };
// the torch lit from another's: the flame and its glow fade in, never a cut
async function light(X, a) {
  const o = { duration: 800, easing: "ease-in-out", fill: "forwards" }, fl = a.torch.querySelector('[data-k="flame"]'), gl = a.torch.querySelector('[data-k="tglow"]');
  X.run.fx(gl, [{ opacity: 0 }, { opacity: 0.9 }], o);
  return X.run.fx(fl, [{ opacity: 0 }, { opacity: 1 }], o).finished.then(() => true, () => false);
}
// a runner with the torch up and its glow is 64 px tall: the room a runner's route asks
const TORCH_ROOM = 66;
const slipper = (X) => () => X.slip && !(X.slip = false);
const hold = (C, list, ms, every = 420) => $(C.hold(list, ms, every));
// a figure stepping back in at a door: fades where it stands
const inDoor = (C, a) => $(throughDoor(C, a, a.x, false, { step: 0, ms: 500 }));
// notes rising every 1.5 s from where at() says ({ parent, x, y, fixed }), until stopped
function notes(X, at) {
  const { run, S, P } = X;
  let go = !P.wild;
  const tick = () => {
    if (!go || run.dead) return;
    const p = at();
    if (p) {
      rise(run, p.parent, S.noot, p.x, p.y, { frame: Math.random() < 0.5 ? 0 : 1, up: 26, dx: P.wind >= 2 ? 16 : (Math.random() - 0.5) * 14, clear: p.fixed });
      if (p.fixed) p.parent.lastElementChild.dataset.sfFixed = "";
    }
    run.later(1500, tick);
  };
  tick();
  return () => { go = false; };
}

// ---- scenes
// A visit to the thing on card el: the route there, then act(X, C, legs, k, L, d);
// without a route a stand-in walks along the bottom of the screen.
async function atCard(X, el, act, kind = WHO.name, room = 60, r = el && routeToCard(X.run, el, X.side, { room })) {
  const { run, side } = X;
  if (!r) return stroll(X, kind);
  return castPass(run, { side, legs: r.legs, stand: 6 }, async (C, legs) => {
    const L = legs[r.k];
    return act({ ...X, C, L }, C, legs, r.k, L, legDir(L));
  });
}
function stroll(X, kind) {
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const a = kind === "loper" ? runner(X, C, kind, true) : person(X, C, kind);
    await C.stroll(a, X.side, 10000);
  });
}
// the bowl's middle (viewport px), or null
const bowlX = (W) => { const b = firstBox(W.fire); return b && b.x + b.w / 2; };
// the householder at the door, an arm up as the runners pass (dawn, the flag out)
async function doorWave(X, C, legs) {
  const { W } = X, g = legOnCard(legs, W.houseEl), b = firstBox(W.house);
  if (g < 0 || !b) return;
  const L = legs[g], h = person(X, C, "bewoner"), door = b.x + HX + (DOOR + 1) * SC;
  stretchLeg(L, door - 20, door + 20, 12);
  await routeStepIn({ C, L }, h, onLeg(L, door), 1, 800);
  await hold(C, [[h, F.up, 1]], 9000);
  await inDoor(C, h);
}

// At the house: without a route to it the flag still goes out (or in), and the householder walks along the bottom.
async function atHouse(X, out, act) {
  const r = routeToCard(X.run, X.W.houseEl, X.side, { room: 60 });
  if (r) return atCard(X, X.W.houseEl, act, "bewoner", 60, r);
  diaryMark(X.D, out ? "up" : "down");
  await flagSet(X, out);
  return stroll(X, "bewoner");
}

const SCENES = {
  // the small hours (and now and then at dawn): the flame carried over the cards, one torch lit from the other
  relay: (X) => {
    const { run, side, P, ctx } = X, legs = routeVia(run, { side, room: TORCH_ROOM, max: 4 });
    return castPass(run, { side, legs, stand: 6 }, async (C, legs) => {
      const a = runner(X, C, "loper", true), m = { a }, slip = slipper(X);
      if (!legs) return C.stroll(a, side, 9000);
      if (cell(ctx) === 1 && X.D.st.up) safe(doorWave(X, C, legs));
      // the stop: a leg on a card with room for the two (the middle one when it has it)
      const long = (L) => !!L.c && L.c.r - L.c.l - 24 >= 100, mid = Math.floor(legs.length / 2), k = long(legs[mid]) ? mid : legs.findIndex(long);
      if (k < 0) return $(walkOff(C, legs, m, { slip }));
      const L = stretchLeg(legs[k], legs[k].x0 - legDir(legs[k]) * 60, legs[k].x1 + legDir(legs[k]) * 60, 12), d = legDir(L), x = L.x0 + (L.x1 - L.x0) * 0.6, b = runner(X, C, "loperB", false);
      await routeStepIn({ C, L }, b, x, -d, 800, L.y, P.stand);
      grip(b, P.stand);
      await $(walkRoute(C, legs, m, k, x - d * 30, { slip }));
      tp(C, a, R.fwd, d); tp(C, b, R.fwd, -d);
      await $(C.wait(700));
      await light(X, b);
      await $(C.wait(900));
      tp(C, a, P.stand, d); tp(C, b, R.stand, d);
      await $(C.wait(400));
      await Promise.all([
        $(walkOff(C, legs, { a: b, g: k })),
        (async () => { tp(C, a, R.bent, d); await $(C.wait(1200)); tp(C, a, R.stand, d); await $(C.wait(400)); await $(walkOff(C, legs, m, { slip })); })(),
      ]);
    });
  },
  // dawn: the householder puts the flag out; a child comes to look up at it
  flag: (X) => atHouse(X, true, async (X, C, legs, k, L) => {
    const { W, D } = X, b = firstBox(W.house);
    if (!b) return;
    const door = b.x + HX + (DOOR + 1) * SC;
    stretchLeg(L, door - 110, door + 110, 12);
    const h = person(X, C, "bewoner");
    await routeStepIn({ C, L }, h, onLeg(L, door), -1, 800);
    C.pose(h, F.reach, -1);
    await $(C.wait(400));
    diaryMark(D, "up");
    await flagSet(X, true);
    C.pose(h, F.stand, -1);
    const kid = person(X, C, "kind"), spot = onLeg(L, b.x + FX + 8);
    await Promise.all([
      (async () => { await hold(C, [[h, F.stand, -1]], 2000); await inDoor(C, h); })(),
      (async () => { await $(walkRoute(C, legs, { a: kid }, k, spot)); await hold(C, [[kid, F.up, Math.sign(b.x + FX + 18 - kid.x) || 1]], 2600); await $(routeStepOut({ C, L }, kid, -legDir(L))); })(),
    ]);
  }),
  // dusk: the flag furled and taken in
  strike: (X) => atHouse(X, false, async (X, C, legs, k, L) => {
    const { W, D } = X, b = firstBox(W.house);
    if (!b) return;
    const door = b.x + HX + (DOOR + 1) * SC, h = person(X, C, "bewoner");
    stretchLeg(L, door - 60, door + 60, 12);
    await routeStepIn({ C, L }, h, onLeg(L, door), -1, 800);
    await hold(C, [[h, F.stand, -1]], 800);
    C.pose(h, F.reach, -1);
    diaryMark(D, "down");
    await flagSet(X, false);
    await hold(C, [[h, F.stand, -1]], 1200);
    await inDoor(C, h);
  }),
  // dawn and morning: a runner brings the flame to the bowl on the square and lights it (or lifts the torch by it), three townspeople clap
  arrive: async (X) => {
    const { run, W, D, P } = X;
    const r = W.fire && bowlX(W) != null && routeToCard(run, W.bowlEl, X.side, { room: TORCH_ROOM });
    // no bowl to reach on this dashboard: it is lit unseen (or not at all), and the story goes on
    if (!r) {
      if (!D.st.lit) { diaryMark(D, "lit"); if (propLive(W.fire)) emberSet(run, W.fire, "flame", 1500); }
      return stroll(X, "loper");
    }
    return atCard(X, W.bowlEl, async (X, C, legs, k, L, d) => {
      const cx = bowlX(W);
      if (cx == null) return;
      stretchLeg(L, cx - d * 160, cx + d * 160, 12);
      const room = (onLeg(L, cx + d * 400) - cx) * d, kinds = (narrow() ? ["buur", "kind"] : ["buurvrouw", "buur", "kind"]).slice(0, Math.max(0, Math.floor((room - 34) / 24) + 1));
      const folk = kinds.map((kind, i) => person(X, C, kind, i === 0 && P.wind === 0 ? [12, -16] : null));
      await Promise.all(folk.map((p, i) => C.wait(i * 250).then((ok) => ok && routeStepIn({ C, L }, p, onLeg(L, cx + d * (34 + 24 * i)), -d, 700))));
      const a = runner(X, C, "loper", true), m = { a };
      await $(walkRoute(C, legs, m, k, onLeg(L, cx - d * 30), { slip: slipper(X) }));
      tp(C, a, P.stand, d);
      if (!X.D.st.lit) {
        await $(C.wait(400));
        tp(C, a, R.fwd, d);
        await $(C.wait(500));
        diaryMark(D, "lit");
        emberSet(run, W.fire, "catch", 800);
        await $(C.wait(1000));
        emberSet(run, W.fire, P.bowl === "low" ? "low" : "flame", 1500);
        await $(C.wait(700));
        tp(C, a, P.stand, d);
      } else await $(C.wait(800));
      if (folk.length) await hold(C, folk.map((p) => [p, F.clap, -d]), 2000, 250);
      tp(C, a, R.bent, d);
      await $(C.wait(1200));
      tp(C, a, R.stand, d);
      await $(C.wait(400));
      await Promise.all([$(walkOff(C, legs, m)), C.wait(700).then((ok) => ok && Promise.all(folk.map((p) => $(routeStepOut({ C, L }, p, d)))))]);
    }, "loper", TORCH_ROOM, r);
  },
  // morning and dusk: two townspeople come to look at the burning bowl
  gather: (X) => atCard(X, X.W.bowlEl, async (X, C, legs, k, L, d) => {
    const { P, W } = X, cx = bowlX(W);
    if (cx == null) return;
    stretchLeg(L, cx - d * 160, cx + d * 60, 12);
    const kid = person(X, C, "kind"), ad = person(X, C, "buurvrouw"), slip = slipper(X);
    await Promise.all([
      $(walkRoute(C, legs, { a: kid }, k, onLeg(L, cx - d * 30), { slip })),
      C.wait(600).then((ok) => ok && $(walkRoute(C, legs, { a: ad }, k, onLeg(L, cx - d * 56), { slip }))),
    ]);
    await hold(C, [[kid, F.stand, d], [ad, F.stand, d]], 800);
    await hold(C, [[kid, F.up, d], [ad, F.stand, d]], 1500);
    await hold(C, [[kid, P.warm ? F.clap : F.stand, d], [ad, P.warm ? F.clap : F.stand, d]], 3000, P.warm ? 300 : 420);
    await Promise.all([kid, ad].map((p) => $(routeStepOut({ C, L }, p, -d))));
  }, "buurvrouw"),
  // the afternoon: the band on the stage, two visitors on the picnic blanket
  festival: (X) => atCard(X, X.W.stageEl, async (X, C, legs, k, L, d) => {
    const { S, W, P } = X, sb = firstBox(W.stage);
    if (!sb) return;
    const stop = notes(X, () => { const b = firstBox(W.stage); return b && { parent: b.el, x: b.w * (0.2 + 0.6 * Math.random()), y: b.h - S.podium.h + 16 }; });
    try {
      const bl = propLive(W.blanket) ? W.blanket : null, bb = bl && firstBox(bl), mid = sb.x + sb.w / 2;
      const spot = bb ? bb.x + bb.w / 2 : sb.x + sb.w + 26, face = Math.sign(mid - spot) || 1;
      stretchLeg(L, spot - 140, spot + 140, 12);
      const ad = person(X, C, "buur"), kid = person(X, C, "kind"), xa = onLeg(L, spot - face * 12), xk = onLeg(L, spot + face * 12);
      const sit = P.sit && !!bl, seat = L.y - 4;
      if (bl && !P.wild && bl.data.f < 0) {
        ad.carry = F.carry;
        const roll = wearFrame(ad.el, S.kleed, -3, 12, "roll", 0);
        await Promise.all([$(walkRoute(C, legs, { a: ad }, k, xa)), C.wait(700).then((ok) => ok && $(walkRoute(C, legs, { a: kid }, k, xk)))]);
        ad.carry = null;
        roll.remove();
        C.pose(ad, F.stand, face);
        propSet(X.run, bl, sit ? 2 : 0);
      } else if (bl && !P.wild) {
        await Promise.all([[ad, xa], [kid, xk]].map(([p, x]) => routeStepIn({ C, L }, p, x, face, 700, sit ? seat : L.y, sit ? F.sit : F.stand)));
      } else await Promise.all([$(walkRoute(C, legs, { a: ad }, k, xa)), C.wait(700).then((ok) => ok && $(walkRoute(C, legs, { a: kid }, k, xk)))]);
      if (sit) {
        for (const p of [ad, kid]) C.place(p, p.x, seat, face);
        await hold(C, [[ad, F.sway, face], [kid, F.sway, face]], 4200, 700);
        C.place(kid, kid.x, L.y, face);
        await hold(C, [[ad, F.sway, face], [kid, [F.stand, F.up], face]], 4000, 500);
        C.place(kid, kid.x, seat, face);
        await hold(C, [[ad, F.sway, face], [kid, F.sway, face]], 3500, 700);
        for (const p of [ad, kid]) C.place(p, p.x, L.y, face);
      } else await hold(C, [[ad, P.wild ? F.stand : [F.stand, F.up], face], [kid, P.wild ? F.stand : [F.stand, F.up], face]], P.wild ? 2500 : 7000, 600);
      await hold(C, [[ad, F.stand, face], [kid, F.stand, face]], 500);
      await Promise.all([ad, kid].map((p) => $(routeStepOut({ C, L }, p, -face))));
    } finally { stop(); }
  }),
  // the evening: the band on the floating stage, two listeners on a card
  concert: async (X) => {
    const { run, side, W, P } = X;
    const stop = notes(X, () => { const p = W.raft && actorAt(W.raft); return p && { parent: run.stage, x: p.x + (Math.random() - 0.5) * 60, y: p.top + 26, fixed: true }; });
    try {
      // the lowest card clear of the water and the raft at the bottom
      const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 48 && c.width >= 160 && c.top < innerHeight - 90), low = byTop(cards).pop();
      if (!low) return await stroll(X, "buur");
      return await castPass(run, { side, legs: [cardLeg(low, side, 20)], stand: 6 }, async (C, legs) => {
        const L = legs[0], d = legDir(L), kinds = narrow() ? ["buur"] : ["buur", "kind"];
        const as = kinds.map((kind) => person(X, C, kind)), xs = as.map((a, i) => onLeg(L, (L.x0 + L.x1) / 2 + d * (14 - 30 * i)));
        await Promise.all(as.map((a, i) => C.wait(i * 700).then((ok) => ok && $(walkRoute(C, legs, { a }, 0, xs[i])))));
        const face = (a) => Math.sign(innerWidth / 2 - a.x) || 1;
        if (P.sit) { await hold(C, as.map((a) => [a, F.sit, face(a)]), 600); await hold(C, as.map((a) => [a, F.sway, face(a)]), 9800, 700); }
        else await hold(C, as.map((a) => [a, F.stand, face(a)]), P.wild ? 2500 : 8000);
        await hold(C, as.map((a) => [a, F.stand, d]), 500);
        await Promise.all(as.map((a) => $(routeStepOut({ C, L }, a, d))));
      });
    } finally { stop(); }
  },
};

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), W = run.bv || (run.bv = { seq: 0, cell: -1, n: 0 }), D = diaryOf(run, "bvDate");
  const c = cell(ctx), n = W.cell === c ? ++W.n : ((W.cell = c), (W.n = 0));
  if (!(await run.settle(1500))) return;
  const look = LOOKS.of(ctx), X = { run, S, ctx, W, D, n, look, side: W.seq++ % 2 ? -1 : 1, slip: look.slip };
  let scene = playOf(ctx, D.st, n);
  X.P = standing(ctx, D.st);
  place(X, scene);
  // no house on this dashboard: the flag goes out (or in) unseen, and the story goes on
  if ((scene === "flag" || scene === "strike") && !propLive(W.house)) {
    diaryMark(D, scene === "flag" ? "up" : "down");
    scene = playOf(ctx, D.st, n);
    X.P = standing(ctx, D.st);
    place(X, scene);
  }
  await SCENES[scene](X);
  await run.sleep(1200);
}

defineSeason({
  id: "bevrijdingsdag-nl",
  name: "Bevrijdingsdag",
  since: "0.3.1",
  cultures: ["netherlands"],
  region: "nationwide",
  date: DATE.fixed(5, 5),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a festival visitor", select: '[data-sf-actor="buur"]' },
    decor: { name: "the stage", id: "stage", min: 1 },
  },
  internals: {
    ART, sprites, BV_PAL, LOPER, BUUR, KIND, FAKKEL, HUIS, VLAG, SCHAAL, BOWL, PODIUM, PONTON, KLEED, NOOT, GOLF, F, R, FLAG_OF_WIND, CELL_SCENES, SCENES,
    sceneOf, playOf, standing, stageFrame, gripOf,
  },
});
} // end of the show's own code
}
