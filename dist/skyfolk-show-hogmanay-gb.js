// Skyfolk 0.3.6, show file "hogmanay-gb": built from src/seasons/hogmanay-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "hogmanay-gb";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blank, blankFirst, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeIn, fadeOut, firstBox, frameHtml, grid, hl, lampsLit, lazyArt, legDir, line, nod, onCardEl, out, pen, platforms, puff, px, rise, route, routeStepOut, setFrame, settleIn, shadesAt, shadesOn, shown, snowTop, steadyGlowHtml, sway, upperCards, windOf } = K;
{ // the show's own code
// hogmanay-gb: Hogmanay (29 Dec: Edinburgh's Torchlight Procession, torches handed out in the afternoon, lit at dusk, in the evening Vikings, pipers and torch-bearers wind over the cards to the castle; 30 Dec: a quiet house; 31 Dec: the house is swept, the cold ash carried out and a new fire lit, and in the evening a ring of joined hands sings; 1 Jan: a dark-haired visitor comes over the doorstep with coal, shortbread, black bun and a bottle, later a steak pie; 2 Jan: the gifts on the table and a quiet fire)
//
// A house cut open, standing on a card. Sources (the research entry's ids):
// the house cleaned and the ash carried out before the bells, a new fire laid
// (s32, s97, s99); joined hands in a circle singing as midnight comes, arms
// crossed for the last verse and all to the middle (s31, s32, s97, s98); the
// first visitor over the threshold after midnight, by tradition a dark-haired
// man, with coal, shortbread, black bun and whisky in a bottle, the coal put
// on the fire (s31, s32, s97, s98, s99); steak pie for some families (s31,
// one source). The procession on 29 December: the squad of Vikings from
// Shetland, the pipes and drums and the crowd with torches, from the Meadows
// through the Old Town to the foot of the castle (s160 to s163); torches
// collected in the afternoon and lit by stewards before the start, put out
// under the castle (s161). The show's own: the cut-open house, the quiet hours, 30 December, 2 January,
// the guest staying for the pie, the next house, and all the weather.
//
// plan() decides the scene from the part, the day, the time of day and what
// the date has seen; standOf() what stands in the house. One play() is one
// scene. Nothing done is undone: the diary keeps the sweeping, the ash, the
// fire, the pie and each gift as it lands.

// ---- the lengths, in one place (the core reads date and parts below; a unit test holds the two in step)
const WHEN = { from: [12, 31], to: [1, 2], lead: 2, after: 0 };
// Scene lengths in ms.
const TIMES = { wait: 7000, nod: 900, sweepStep: 2200, fill: 1400, light: 2400, toss: 700, give: 900, knock: 420, settle: 2500, stay: 2000, sway: 8000, cross: 6000, middle: 2600, wave: 1800, hand: 1300, touch: 900, raise: 4200, out: 350 };

// ---- art
const HM_PAL = {
  ...PAL,
  X: "#454b5b", x: "#5d6577", t: "#9a958c", T: "#76716a", h: "#d9c3a0", H: "#c4ac88", W: "#3b4a63", J: "#ffe2a0",
  D: "#6f2f2a", G: "#2f5540", M: "#2c3e66", q: "#f28c28", z: "#b9b6b0", c: "#2f2a3a", i: "#4d8a5a", m: "#c9853a",
  f: "#e8c56a", F: "#b98a3a", p: "#f0d9a0", Q: "#5a3320", V: "#2a1b14", j: "#caa06a", E: "#7a4a2a",
  I: "#c3cad2", K: "#6f7884", U: "#2f7d7a", C: "#8b90a0", R: "#b23a48", // the Vikings' iron, tunic and cloaks
  L: "#3a5f4a", N: "#8e2f3a", // a tartan of the show's own
  O: "#4f5b6b", P: "#7e4b8b", Y: "#e3d84a", S: "#4a4f58", Z: "#6b6f78", // coats, the steward's vest, the castle rock
};

// People, 12 wide, facing right. Rows: two free (snow), hair, the face, a
// coat, legs. ex: taller (the visitor) or shorter (the child). Frames: walk
// 0-3, jump 4, stand 5, knock 6, reach 7, broom 8, carry 9, rub 10, wave 11.
const FR = { jump: 4, stand: 5, knock: 6, reach: 7, broom: 8, carry: 9, rub: 10, wave: 11 };
const ARMS = {
  hold: [[8, 9], [9, 10], [9, 11, "s"]],
  knock: [[9, 8], [10, 7], [11, 6, "s"]],
  reach: [[9, 8], [10, 9], [11, 9, "s"]],
  broom: [[8, 9], [9, 10], [10, 10, "s"]],
  carry: [[8, 10], [9, 11], [9, 12, "s"]],
  rub: [[8, 9], [9, 9], [10, 9, "s"], [10, 10, "s"]],
  wave: [[9, 8], [10, 7], [10, 6], [10, 5, "s"]],
  jump: [[9, 7], [10, 6, "s"], [2, 7], [1, 6, "s"]],
};
const LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  [".LL......LL.", "LL........LL", "BB........BB", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const PEOPLE = {
  footer: { A: "k", C: "M", S: "r", ex: 2 },
  host: { A: "a", C: "i", ex: 0, long: true },
  neighbour: { A: "l", C: "b", S: "y", ex: 0 },
  ringA: { A: "a", C: "u", ex: 0 },
  ringB: { A: "y", C: "d", ex: 0, long: true },
  ringC: { A: "k", C: "e", ex: 1 },
  ringD: { A: "b", C: "r", ex: 0, long: true },
  child: { A: "l", C: "y", ex: -4 },
};
function body(k, arm, legs) {
  const g = grid(12, 20 + k.ex), [P, H] = pen(g), end = 15 + k.ex;
  H(3, 7, 2, k.A);
  H(3, 8, 3, k.A);
  for (let y = 4; y <= 6; y++) { H(4, 8, y, "s"); P(3, y, k.A); }
  P(7, 4, "k");
  if (k.long) for (let y = 4; y <= 8; y++) P(2, y, k.A);
  H(3, 8, 7, k.S || k.C);
  for (let y = 8; y <= end; y++) H(y < 11 ? 3 : 2, y < 11 ? 8 : 9, y, k.C);
  for (const [x, y, c] of ARMS[arm]) P(x, y, c || "c");
  LEGS[legs].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, end + 1 + i, c === "L" ? "c" : "k"); }));
  return out(g);
}
const frames = (k) => [
  ...[0, 1, 2, 3].map((l) => body(k, "hold", l)), body(k, "jump", 4), body(k, "hold", 5), body(k, "knock", 5), body(k, "reach", 5),
  body(k, "broom", 5), body(k, "carry", 5), body(k, "rub", 5), body(k, "wave", 5),
];
const BODIES = Object.fromEntries(Object.entries(PEOPLE).map(([n, k]) => [n, frames(k)]));

// The gifts and small things.
const COAL = [["..kk..", ".kzkk.", "kkkkkk", "kkkzkk", ".kkkk."]];
const SHORT = [[".ffff..", "fpFppf.", "fppFpf.", ".ffff.."]];
const BUN = [[".pppp.", "pQVQQp", "pQQVQp", "pVQQQp", ".pppp."]];
const BOTTLE = [[".E.", ".m.", ".n.", "mmm", "mmm", "mmm", "mmm", "mmm"]];
const PIE = [["..FffF...", ".ffmfffm.", "nnnnnnnnn", ".uuuuuuu."]];
const BROOM = [["..a..", "..a..", "..a..", "..a..", "..a..", "..a..", "..a..", "..a..", "..a..", "..a..", ".jjj.", "jjjjj", "jjjjj", "j.j.j"]];
const BUCKET = [["kkkkkkk", "k.....k", "tzzzzzt", "tTTTTTt", ".tTTTt.", ".ttttt."]];
const DUST = [["..j....", ".jjTj..", "jTjjjTj"]];
const SMOKE = [
  ["..zz..", ".zzzz.", "..zz..", "...zz.", "..zz..", ".zz...", "..z..."],
  ["....zz", "...zzz", "...zz.", "..zz..", "..z...", ".zz...", "..z..."],
  ["......", "...zzz", "..zzzz", ".zz...", ".z....", "zz....", "..z..."],
];
const NOTE = [["..w..", "..ww.", "..w.w", "..w..", "www..", "www.."], [".wwww", ".w..w", ".w..w", ".w..w", "ww.ww", "ww.ww"]];

// The house cut open, 102 x 32: the doorstep (0-11, no roof), a roof with a
// chimney, plaster inside stone walls, the doorway at 14-23, a window, a floor.
// Art columns inside: the visitor's place 33, the table 38-67, the host's
// place by the hearth 73, the hearth 86-100 (her widest frame ends 12 px
// before its stone, a unit test holds it). A figure at column x covers
// columns x-5 to x+5, so nobody stands on a thing: the ash bucket is set on
// the step (1-7) from the doorway (18) and is gone by New Year's Day, when
// callers stand on the step (6); she sweeps each heap from 6 columns before it.
const HW = 102, HH = 32, HEARTH = HW - 16, HOST = HEARTH - 13, TABLE_AX = 38;
function shell() {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  for (let y = 2; y <= 7; y++) H(12 + Math.max(0, 7 - y) * 3, HW - 1 - Math.max(0, 7 - y) * 3, y, y % 2 ? "x" : "X");
  for (let y = 0; y <= 3; y++) H(HW - 12, HW - 7, y, y === 0 ? "T" : "t");
  for (let y = 8; y <= 29; y++) { H(12, HW - 1, y, y === 8 ? "H" : "h"); H(12, 13, y, y % 4 < 2 ? "t" : "T"); H(HW - 2, HW - 1, y, y % 4 < 2 ? "t" : "T"); }
  for (let y = 9; y <= 29; y++) H(14, 23, y, "V");
  V(13, 9, 29, "a"); V(24, 9, 29, "a"); H(13, 24, 8, "a");
  for (let y = 11; y <= 18; y++) H(49, 58, y, y === 11 || y === 18 ? "a" : "W");
  V(49, 11, 18, "a"); V(58, 11, 18, "a");
  H(12, HW - 1, 30, "b"); H(12, HW - 1, 31, "a");
  H(1, 11, 30, "t"); H(1, 11, 31, "T");
  return out(g);
}
const SHELL = shell();
// The door, 10 x 21: 0 shut, 1 open (edge on), 2 ajar.
const DOOR = [0, 1, 2].map((f) => {
  const g = grid(10, 21), [P, H] = pen(g);
  if (f === 0) { for (let y = 0; y < 21; y++) H(0, 9, y, y % 7 === 3 ? "d" : "D"); P(7, 11, "y"); }
  else for (let y = 0; y < 21; y++) H(0, f === 1 ? 2 : 6, y, "D");
  return out(g);
});
// The hearth, 15 x 14: a stone surround and the grate: 0 cold ash, 1 empty,
// 2 a new fire laid, 3 lit, 4 lit with the new coal.
const GRATES = [0, 1, 2, 3, 4].map((f) => {
  const g = grid(15, 14), [P, H, V] = pen(g);
  H(0, 14, 0, "T"); H(0, 14, 1, "t"); V(0, 2, 13, "t"); V(1, 2, 13, "T"); V(13, 2, 13, "T"); V(14, 2, 13, "t");
  for (let y = 2; y <= 13; y++) H(2, 12, y, "V");
  H(3, 11, 12, "k"); V(3, 9, 12, "k"); V(11, 9, 12, "k");
  if (f === 0) { H(4, 10, 11, "z"); H(5, 9, 10, "z"); }
  if (f === 2) { H(4, 10, 11, "a"); H(5, 9, 10, "b"); H(4, 7, 9, "k"); P(9, 9, "k"); }
  if (f >= 3) { H(4, 10, 11, "d"); H(4, 10, 10, "r"); H(5, 9, 9, "q"); H(5, 8, 8, "q"); H(6, 8, 7, "y"); P(7, 6, "y"); }
  if (f === 4) { H(5, 6, 11, "k"); P(9, 8, "y"); H(5, 9, 7, "q"); P(6, 6, "q"); P(7, 5, "y"); }
  return out(g);
});
const TABLE = [["n".repeat(30), "b".repeat(30), ...Array(5).fill(`.a${".".repeat(26)}a.`)]];
// Where each thing stands on the table (art column of its left edge): the pie, then the gifts in the order they come.
const ON_TABLE = { pie: 39, short: 49, bun: 57, bottle: 64 };
// The heaps of dust on 31 December (art column of each left edge), the last swept first.
const DUST_AT = [60, 48, 38];

// The ring, 48 x 24, seen from outside: three at the back facing us, two
// backs at the sides, joined hands, an open middle. Frames: 0 joined, 1
// swaying, 2 arms crossed, 3 all in to the middle.
function ringFrame(f) {
  const g = grid(48, 24), [P, H, V] = pen(g);
  const one = (x, y, k, back) => {
    H(x + 2, x + 5, y, k.A); H(x + 1, x + 6, y + 1, k.A);
    for (let r = 2; r <= 4; r++) H(x + 1, x + 6, y + r, back ? k.A : "s");
    if (!back) { P(x + 2, y + 3, "k"); P(x + 5, y + 3, "k"); P(x + 1, y + 2, k.A); P(x + 6, y + 2, k.A); }
    for (let r = 5; r <= 13; r++) H(x + 1, x + 6, y + r, k.C);
    for (let r = 14; r <= 17; r++) { H(x + 2, x + 3, y + r, "c"); H(x + 5, x + 6, y + r, "c"); }
  };
  const sway = f === 1 ? 1 : 0, mid = f === 3;
  const back = [[10, "ringA"], [20, "child"], [30, "ringB"]];
  back.forEach(([x, who], i) => {
    const k = PEOPLE[who], small = who === "child" ? 3 : 0;
    one(x + sway + (mid ? (1 - i) * 3 : 0), small + (mid ? 2 : 0), k, false);
  });
  one(mid ? 6 : 1, 6, PEOPLE.ringC, true);
  one(mid ? 34 : 39, 6, PEOPLE.ringD, true);
  const hand = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "c"); P(x0 + Math.round((x1 - x0) / 2), y0 + Math.round((y1 - y0) / 2), "s"); P(x0 + Math.round((x1 - x0) / 2) + 1, y0 + Math.round((y1 - y0) / 2), "s"); };
  if (f === 2) {
    for (const x of [10, 20, 30]) { const y = x === 20 ? 11 : 8; line(g, x + 1, y, x + 6, y + 3, "s"); line(g, x + 6, y, x + 1, y + 3, "s"); }
  }
  const hy = mid ? 8 : f === 2 ? 14 : 12;
  hand(mid ? 12 : 7, hy + 5, mid ? 16 : 11, hy);
  hand(17, hy, 21, hy + 1); hand(27, hy + 1, 31, hy);
  hand(mid ? 32 : 37, hy, mid ? 36 : 41, hy + 5);
  return out(g);
}
const RING = [0, 1, 2, 3].map(ringFrame);

const art = (f, o) => ({ frames: f, pal: HM_PAL, ...o }), over = (f) => art(f, { ring: false });

// ---- the procession of 29 December
// A marcher on a grid of 18 columns: body() set 2 in and 9 down, so that the
// torch and the pipes have room. Frames: walk 0-3, jump 4, stand 5, torch
// high 6. torch: "cold" (not lit), "lit", "wind" (the flame streams back) or
// null. The flame's frames differ by one pixel: a steady fire.
const MW = 18, MX = 2, MY = 9, HIGH = 6;
const MARCHERS = {
  jarl: { A: "l", C: "f", ex: 2, helm: true, beard: true, cloak: "R", shield: true },
  viking: { A: "a", C: "U", ex: 1, helm: true, beard: true, cloak: "C", shield: true },
  piper: { A: "a", C: "c", ex: 1, kilt: true, plays: "pipes" },
  drummer: { A: "k", C: "c", ex: 0, kilt: true, plays: "drum" },
  bearerA: { A: "a", C: "r", ex: 0, long: true, hat: "y" },
  bearerB: { A: "k", C: "M", ex: 1, hat: "O", S: "y" },
  bearerC: { A: "l", C: "P", ex: 0, long: true, S: "w" },
  bearerD: { A: "k", C: "i", ex: 0, hat: "d" },
  steward: { A: "b", C: "Y", ex: 1, hat: "k" },
};
const BEARERS = ["bearerA", "bearerB", "bearerC", "bearerD"];
ARMS.torch = [[8, 9], [9, 9], [10, 9], [11, 9, "s"]];
ARMS.high = [[9, 8], [10, 7], [11, 6, "s"]];
ARMS.none = [];
function flame(g, x, y, wind, v) { // (x, y): the top of the torch
  const [P, H] = pen(g);
  if (wind) {
    H(x - 1, x + 1, y - 1, "q"); H(x - 3, x + 1, y - 2, "q"); H(x - 5 - v, x, y - 3, "q"); H(x - 6, x - 3, y - 4, "q");
    H(x - 1, x, y - 1, "J"); H(x - 2, x, y - 2, "J"); H(x - 3, x - 2, y - 3, "J");
  } else {
    H(x - 1, x + 1, y - 1, "q"); H(x - 2, x + 2, y - 2, "q"); H(x - 1, x + 1, y - 3, "q"); H(x - 1 + v, x + v, y - 4, "q"); P(x + v, y - 5, "q");
    P(x, y - 1, "J"); H(x - 1, x + 1, y - 2, "J"); P(x, y - 3, "J"); P(x, y - 4, "y");
  }
}
function marcher(k, o) {
  const g = grid(MW, 20 + k.ex + MY), [P, H, V] = pen(g), end = 15 + k.ex, high = o.arm === "high";
  const X = (x) => x + MX, Q = (y) => y + MY;
  if (k.cloak) for (let y = 8; y <= end + 1; y++) { const f = o.torch === "wind" ? Math.round((y - 8) * 0.4) : y > 11 ? 1 : 0; H(Math.max(0, X(2) - f), X(3), Q(y), k.cloak); }
  body(k, o.torch ? (high ? "high" : "torch") : o.arm || "none", o.legs).forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") P(X(x), Q(y), c); }));
  if (k.kilt) {
    for (let y = end - 3; y <= end; y++) for (let x = 2; x <= 9; x++) P(X(x), Q(y), (x + y) % 4 === 0 ? "N" : (x * y) % 3 === 0 ? "e" : "L");
    for (let y = end + 1; y <= end + 4; y++) for (let x = 0; x < MW; x++) if (g[Q(y)][x] === "c") g[Q(y)][x] = y < end + 3 ? "s" : "w";
  }
  // on the head: a helmet, a hood in the rain, a hat or the pipers' cap
  if (k.helm) { H(X(4), X(7), Q(1), "I"); H(X(3), X(8), Q(2), "I"); H(X(3), X(8), Q(3), "K"); V(X(3), Q(4), Q(5), "K"); }
  else if (o.wet) { H(X(3), X(7), Q(1), "O"); H(X(2), X(8), Q(2), "O"); H(X(2), X(8), Q(3), "O"); V(X(2), Q(4), Q(7), "O"); V(X(3), Q(4), Q(7), "O"); }
  else if (k.kilt) { H(X(3), X(8), Q(2), "k"); H(X(3), X(8), Q(1), "k"); P(X(3), Q(3), "N"); }
  else if (k.hat) { H(X(4), X(7), Q(1), k.hat); H(X(3), X(8), Q(2), k.hat); H(X(3), X(8), Q(3), k.hat); }
  if (k.beard) { H(X(5), X(8), Q(6), k.A); H(X(5), X(7), Q(7), k.A); P(X(8), Q(6), k.A); }
  if (k === MARCHERS.steward) { H(X(3), X(8), Q(11), "w"); }
  if (k.shield) {
    [[3, 5], [2, 6], [1, 7], [1, 7], [1, 7], [2, 6], [3, 5]].forEach(([a, b], i) => { H(X(a), X(b), Q(9 + i), "j"); P(X(a), Q(9 + i), "E"); P(X(b), Q(9 + i), "E"); });
    P(X(4), Q(12), "I"); P(X(4), Q(11), "K");
  }
  if (k.plays === "pipes") {
    line(g, X(4), Q(9), X(-1), Q(1), "k"); line(g, X(4), Q(9), X(1), Q(-1), "k"); line(g, X(5), Q(9), X(3), Q(-2), "k");
    P(X(-1), Q(1), "w"); P(X(1), Q(-1), "w"); P(X(3), Q(-2), "w");
    for (let y = 9; y <= 12; y++) H(X(5), X(y === 9 || y === 12 ? 8 : 9), Q(y), (y % 2) ? "N" : "L");
    line(g, X(9), Q(6), X(9), Q(9), "k"); line(g, X(10), Q(10), X(11), Q(14), "k"); P(X(10), Q(11), "s"); P(X(11), Q(13), "s");
  }
  if (k.plays === "drum") {
    for (let y = 10; y <= 14; y++) H(X(7), X(13), Q(y), y === 10 || y === 14 ? "k" : y === 12 ? "w" : "N");
    H(X(8), X(12), Q(10), "w");
    const up = o.legs % 2; line(g, X(9), Q(9), X(12), Q(up ? 6 : 8), "a"); P(X(9), Q(9), "s"); P(X(8), Q(8), k.C);
  }
  if (o.torch) {
    const x = X(12), y = Q(high ? 1 : 4);
    V(x, y, y + 7, "E"); H(x - 1, x + 1, y + 3, "p"); P(x, y + (high ? 5 : 5), "s"); P(x, y, "k");
    if (o.torch !== "cold") flame(g, x, y, o.torch === "wind", o.v || 0);
  }
  return out(g);
}
const marchFrames = (k, o) => [
  ...[0, 1, 2, 3].map((l) => marcher(k, { ...o, legs: l, v: l > 1 ? 1 : 0 })), marcher(k, { ...o, legs: 4 }),
  marcher(k, { ...o, legs: 5 }), marcher(k, { ...o, legs: 5, arm: o.torch ? "high" : "reach" }),
];
// The middle of the flame (css px in the unmirrored box, walking and standing).
const FLAME_AT = [2 * (MX + 12 + 1) + 1, 2 * (MY + 4 - 2)];
// A castle on its rock, the show's own: walls, a round battery, a hall, lit windows.
const CASTLE = (() => {
  const g = grid(60, 34), [P, H] = pen(g);
  for (let y = 17; y <= 33; y++) { const i = Math.round(((33 - y) / 16) ** 1.4 * 7) + (y % 3 === 0 ? 1 : 0); for (let x = i; x <= 59 - Math.round(i * 0.7); x++) P(x, y, (x * 5 + y * 3) % 11 < 3 ? "Z" : "S"); }
  const wall = (x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) P(x, y, (y % 3 === 0 && (x + y) % 4 === 0) ? "T" : "t"); for (let x = x0; x <= x1; x += 2) P(x, y0 - 1, "t"); };
  wall(8, 53, 13, 18);
  wall(32, 46, 6, 13);
  for (let y = 2; y <= 5; y++) H(32 + (5 - y) * 2, 46 - (5 - y) * 2, y, "X");
  wall(12, 24, 9, 14); wall(48, 53, 8, 13);
  for (let y = 0; y <= 5; y++) P(39, y, "T");
  for (const [x, y] of [[35, 9], [39, 9], [43, 9], [15, 11], [20, 11], [50, 10]]) { P(x, y, "J"); P(x, y + 1, "J"); }
  return out(g);
})();
const CRATE = [["..q..q.q..".replace(/q/g, "p"), ".pEpEpEpE.", ".EEEEEEEE.", "jjjjjjjjjj", "jEEEEEEEEj", "jjjjjjjjjj", "jEEEEEEEEj", "jjjjjjjjjj"]];
const sheetsOf = (n) => {
  const k = MARCHERS[n], one = (o, wet) => art(marchFrames(k, { ...o, wet })), bare = marchFrames(k, {});
  const S = { [`${n}Snow`]: art(snowTop(marchFrames({ ...k, plays: null }, {}), { rel: true }), { ring: false }) };
  if (!k.helm) S[`${n}Shades`] = art(shadesOn(bare, shadesAt([], true)), { ring: false });
  for (const w of ["", "Wet"]) {
    if (k.helm && w) continue; // a helmet needs no hood
    if (!k.cloak) S[`${n}${w}`] = one({}, !!w);
    if (!k.plays) for (const t of ["Cold", "Lit", "Wind"]) S[`${n}${w}${t}`] = one({ torch: t.toLowerCase() }, !!w);
  }
  return S;
};

const ART = {
  ...Object.fromEntries(Object.entries(BODIES).map(([n, f]) => [n, art(f)])),
  footerSnow: over(snowTop(BODIES.footer, { rel: true })),
  footerShades: over(shadesOn(BODIES.footer, shadesAt([], true))),
  neighbourSnow: over(snowTop(BODIES.neighbour, { rel: true })),
  neighbourShades: over(shadesOn(BODIES.neighbour, shadesAt([], true))),
  shell: art([SHELL]), shellSnow: over(snowTop([SHELL], { maxRow: 7 })),
  door: art(DOOR), hearth: art(GRATES), table: art(TABLE), coal: art(COAL), short: art(SHORT), bun: art(BUN), bottle: art(BOTTLE),
  pie: art(PIE), broom: art(BROOM), bucket: art(BUCKET), dust: art(DUST), smoke: art(SMOKE), ring: art(RING), note0: art([NOTE[0]]), note1: art([NOTE[1]]),
};
const sprites = lazyArt(ART);
// The procession's sheets, painted only when it plays.
const MARCH_ART = { ...Object.assign({}, ...Object.keys(MARCHERS).map(sheetsOf)), castle: art([CASTLE]), castleSnow: over(snowTop([CASTLE], { maxRow: 18 })), crate: art(CRATE) };
const marchSprites = lazyArt(MARCH_ART);

// ---- the story's choices (pure; unit-tested)
// The day of the show (0: 31 Dec and the two days before, 1: 1 Jan, 2: 2 Jan).
const dayOf = (ctx) => isLead(ctx) ? 0 : Math.max(0, Math.min(2, ctx.dayIndex || 0));
// The two days before (29 and 30 Dec), and how many days are still to go.
const isLead = (ctx) => ctx.part === "lead", toDay = (ctx) => ctx.daysToDay || 1;
// The scene. st: what the date has seen (dustGone, swept, ashUp, ashOut, ashes, lit, …).
function plan(ctx, st = {}) {
  const day = dayOf(ctx), c = cell(ctx);
  let scene = "quiet";
  if (isLead(ctx)) {
    // 29 December; where no night comes, the procession walks in the last light
    const last = c >= 3 && ctx.phase === ctx.lastPhase;
    scene = toDay(ctx) < 2 || c < 3 ? "home" : c === 5 || last ? "march" : c === 4 ? "light" : "collect";
  } else if (day === 0) scene = c < 2 ? "wait" : c === 2 ? (st.swept ? "wait" : "sweep") : c === 3 ? (st.ashes ? "wait" : "ashes") : c === 4 ? (st.lit ? "wait" : "fire") : "ring";
  else if (day === 1) scene = c < 4 ? "foot" : "pie";
  return { scene };
}
// What stands in the house (without the weather). The house's gifts (g: how
// many have landed: coal, shortbread, black bun, bottle) come from st.g.
// 31 December goes on from each step as it was seen: the heaps of dust
// swept so far (st.dustGone), the ash lifted into the bucket (st.ashUp: the
// bucket stands by the door), the bucket set outside (st.ashOut), the new
// fire laid (st.ashes) and lit (st.lit).
const GRATE = { ash: 0, empty: 1, laid: 2, lit: 3, coal: 4 };
const GLOW = { lit: 0.6, coal: 0.75 };
function standOf(ctx, st = {}) {
  const day = dayOf(ctx), c = cell(ctx);
  const s = { dust: 0, grate: "lit", broom: false, bucket: false, pail: false, table: day > 0, g: 0, pie: false, guest: false, hx: HOST, door: 0 };
  // the days before: the fire burns and the dust to be swept on the 31st gathers
  if (isLead(ctx)) { s.dust = 3 - Math.min(2, toDay(ctx)); return s; }
  if (day === 0) {
    const early = c <= 2, out = !!(st.ashOut || st.ashes);
    s.dust = early && !st.swept ? 3 - Math.max(0, Math.min(3, st.dustGone || 0)) : 0;
    s.grate = early ? "ash" : c === 3 ? (st.ashes ? "laid" : st.ashUp || out ? "empty" : "ash") : c === 4 ? (st.lit ? "lit" : "laid") : "lit";
    s.broom = c === 2 || (early && (!!st.swept || (c === 1 && !!st.broom)));
    s.bucket = c >= 4 || (c === 3 && out);
    s.pail = c === 3 && !!st.ashUp && !out;
    return s;
  }
  // the ash bucket has gone from the step by New Year's Day: callers stand there
  s.g = day === 2 || c >= 4 ? 4 : st.g || 0;
  s.grate = day === 1 && s.g >= 1 ? "coal" : "lit";
  s.pie = day === 1 && (c === 5 || (c === 4 && !!st.pie));
  s.guest = (day === 1 && c >= 4) || (day === 2 && c === 5);
  return s;
}

// ---- the house on the screen
const BOXW = (HW + 2) * 2, BOXH = (HH + 2) * 2, FLOOR = HH + 2 - 2; // css px; the floor art row's bottom (feet)
const MIN_W = BOXW + 14, HOUSE_SPOT = { w: BOXW, up: BOXH - 2 };
// css px from the box's left edge to art column ax (its left edge), mirrored or not
const artX = (ax, m) => 2 + 2 * (m ? HW - ax : ax);
// a piece w art wide at art column ax (its left edge unmirrored), row ay
const piece = (sp, f, ax, ay, m, o = {}) => frameHtml(sp, f, (m ? artX(ax, m) - (sp.w - 4) : artX(ax, m)) - 2, 2 * ay, { ...o, flip: m });
// What the house looks like: data = standOf() plus { v (door colour), sb..., ajar, lamp, wind, snow }.
function houseHtml(S, d, m) {
  const g = d.g, doorF = d.door ? 1 : d.ajar ? 2 : 0;
  let h = frameHtml(S.shell, 0, 0, 0, { flip: m, attrs: 'data-hm="shell"' });
  if (GLOW[d.grate]) h += piece(S.smoke, d.wind, HW - 6, 0, m, { attrs: 'data-hm="smoke"' });
  if (d.lamp) h += steadyGlowHtml(46, artX(53, m), 30, { opacity: 0.55, attrs: 'data-hm="lamp"' })
    + `<div data-hm="pane" style="position:absolute;left:${artX(m ? 58 : 50, m)}px;top:26px;width:16px;height:12px;background:${HM_PAL.J};opacity:.85"></div>`;
  h += piece(S.door, doorF, 14, 9, m, { attrs: `data-hm="door" data-f="${doorF}"`, filter: d.v ? `hue-rotate(${d.v * 110}deg)` : "" });
  if (GLOW[d.grate]) h += steadyGlowHtml(48, artX(HEARTH + 7, m), 2 * 26, { opacity: GLOW[d.grate], attrs: 'data-hm="glow"' });
  h += piece(S.hearth, GRATE[d.grate], HEARTH, 17, m, { attrs: `data-hm="hearth" data-grate="${d.grate}"` });
  for (let i = 0; i < d.dust; i++) h += piece(S.dust, 0, DUST_AT[i], 28, m, { attrs: 'data-hm="dust"' });
  if (d.broom) h += piece(S.broom, 0, 25, 17, m, { attrs: 'data-hm="broom"' });
  if (d.bucket) h += piece(S.bucket, 0, 1, 25, m, { attrs: 'data-hm="bucket"' });
  if (d.pail) h += piece(S.bucket, 0, 30, 25, m, { attrs: 'data-hm="pail"' });
  if (d.table) h += piece(S.table, 0, TABLE_AX, 24, m, { attrs: 'data-hm="table"' });
  const on = (sp, name) => piece(sp, 0, ON_TABLE[name], 25 - (sp.h / 2 - 2), m, { attrs: `data-hm="${name}"` });
  if (d.table) {
    if (g >= 2) h += on(S.short, "short");
    if (g >= 3) h += on(S.bun, "bun");
    if (g >= 4) h += on(S.bottle, "bottle");
    if (d.pie) h += on(S.pie, "pie");
  }
  const person = (sp, ax, f, flip, name) => frameHtml(sp, f, artX(ax, m) - sp.w / 2, 2 * FLOOR - sp.h + 2, { flip, attrs: `data-hm="${name}"` });
  if (d.guest) h += person(S.footer, 33, FR.stand, m, "guest");
  h += person(S.host, d.hx, d.hf, d.hl ? !m : m, "host");
  if (d.held) h += piece(S[d.held], 0, d.hx + (d.hl ? -8 : 4), d.held === "broom" ? 17 : 22, m, { attrs: 'data-hm="held"' });
  if (d.snow) h += frameHtml(S.shellSnow, 0, 0, 0, { flip: m, attrs: 'data-hm="snow"' });
  return h;
}
// The weather's side of the house.
const skyOf = (ctx) => ({ ajar: ctx.band === "warm" || ctx.band === "hot", lamp: lampsLit(ctx) || ctx.family === "storm", wind: Math.max(0, Math.min(2, windOf(ctx) - 1)), snow: ctx.family === "snow" });

// Cards the house can stand on (the platforms only: with none, it stands on the screen's edge).
const houseCards = (run) => DECOR.forPass(run.owner).filter((c) => c.r - c.l >= MIN_W && c.room >= BOXH);
const ringCards = (run) => DECOR.forPass(run.owner).filter((c) => c.r - c.l >= 170 && c.room >= 60);

// A house on the screen: a decoration on card el, or (el null) fixed on the bottom edge.
// → V: { el, d (data), m, x (art column → screen x), y (feet), root(), set(patch), leg(), drop() }
function makeHouse(run, el, k, data) {
  const S = sprites(), V = { el };
  if (el) {
    const card = DECOR.forPass(run.owner).find((c) => c.el === el);
    const deco = run.decorate({
      id: "hoose", zone: "centre-top", at: [0.78, 0.22][k % 2], w: BOXW, h: BOXH, inset: 8, sink: 2,
      data: { ...data, el },
      pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
      draw(box) {
        const c = box.card, mid = box.x + box.w / 2 - (c.left + c.width / 2);
        // the doorstep faces the side of the card with room to walk
        box.data.m = mid < -4 ? true : mid > 4 ? false : k % 2 === 1;
        box.el.innerHTML = houseHtml(S, box.data, box.data.m);
      },
      grow: (box) => settleIn(run, box),
    });
    Object.assign(V, {
      deco, d: deco.data, card,
      root: () => (firstBox(deco) ? firstBox(deco).el : null),
      redraw: () => DECOR.redraw(deco),
    });
    if (!card) return null;
    Object.defineProperties(V, {
      m: { get: () => !!deco.data.m },
      left: { get: () => (firstBox(deco) ? firstBox(deco).x : card.left) },
      y: { get: () => (firstBox(deco) ? firstBox(deco).y + BOXH - 2 : card.top) - (card.cap ? 2 : 0) },
    });
  } else {
    const div = document.createElement("div"), left = Math.round(innerWidth / 2 - BOXW / 2), top = innerHeight - BOXH;
    div.dataset.sfStageHouse = "";
    div.dataset.sfFixed = "";
    div.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${BOXW}px;height:${BOXH}px`;
    const d = { ...data }, m = k % 2 === 1;
    div.innerHTML = houseHtml(S, d, m);
    run.stage.appendChild(div);
    run.fx(div, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    run.atEnd(() => run.fx(div, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.catch(() => {}));
    Object.assign(V, { d, m, left, y: innerHeight - 2, root: () => div, redraw: () => { div.innerHTML = houseHtml(S, d, m); }, node: div });
  }
  V.x = (ax) => V.left + artX(ax, V.m);
  V.part = (name) => { const r = V.root(); return r && r.querySelector(`[data-hm="${name}"]`); };
  // A change redraws the house. The hearth's glow only rises, from what it
  // shows now to its new strength over TIMES.light: a redraw while it rises
  // goes on from where it was, and a glow already at its strength stays.
  V.set = (patch) => {
    const was = V.part("glow"), from = was ? +getComputedStyle(was).opacity : GLOW[V.d.grate] ? null : 0;
    Object.assign(V.d, patch);
    V.redraw();
    const el = V.part("glow"), to = GLOW[V.d.grate], now = performance.now();
    if (!el || from == null || from >= to - 0.01) return;
    if (V.glowTo !== to || now >= V.glowEnd) Object.assign(V, { glowTo: to, glowEnd: now + TIMES.light });
    run.fx(el, [{ opacity: from }, { opacity: to }], { duration: Math.max(200, V.glowEnd - now) });
  };
  V.drop = async () => {
    const r = V.root();
    if (r) await run.fx(r, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }).finished.catch(() => {});
    if (V.deco) { V.d.el = null; V.redraw(); } else V.node.remove();
  };
  return V;
}

// The house the scene plays in (made once per window and per place), with what stands now.
function houseFor(run, D, fresh) {
  const list = D.st.houses || [];
  if (!fresh && list.length) return;
  const used = new Set(list.map((h) => h.el));
  const free = blankFirst(byTop(houseCards(run), (c) => !used.has(c.el)), HOUSE_SPOT)[0];
  const last = list[list.length - 1], next = { el: free ? free.el : null, v: last ? (last.v + 1) % 3 : 0, g: 0, n: last ? last.n + 1 : 0 };
  const rest = list.slice();
  if (last && (rest.length >= 2 || !free)) { // the older house makes room
    const old = rest.shift();
    if (!free) next.el = old.el;
  }
  diaryMark(D, "houses", rest.concat(next));
}
// Every house of the date on view (kept by number for the window); → the newest.
async function houses(run, ctx, D) {
  const W = run.hm, cards = houseCards(run), list = D.st.houses;
  // a house that made room has faded out before the next one stands
  for (const [n, V] of W.views) if (!list.some((h) => h.n === n)) { W.views.delete(n); await V.drop(); }
  if (run.dead) return null;
  let last = null;
  list.forEach((h, k) => {
    // a card gone (a narrower screen): the house moves to one that is there
    if (h.el && !cards.some((c) => c.el === h.el)) h.el = cards.length ? cards[0].el : null;
    if (!h.el && cards.length) h.el = cards[0].el;
    const newest = k === list.length - 1;
    // the guest and his pie are in the newest house only: an older one keeps its gifts
    const s = { ...standOf(ctx, { ...D.st, g: h.g }), ...skyOf(ctx), held: null, hf: FR.stand, door: 0 };
    s.hl = dayOf(ctx) === 0 ? s.hx > 50 : true;
    if (!newest) Object.assign(s, { guest: false, pie: false });
    let V = W.views.get(h.n);
    if (V && (V.el !== h.el || (V.deco && V.deco.dead))) { W.views.delete(h.n); V.drop(); V = null; }
    if (!V && (h.el || newest)) {
      V = makeHouse(run, h.el, h.n, { ...s, v: h.v });
      if (V) W.views.set(h.n, V);
    }
    if (V) V.set(s);
    if (newest) last = V || null;
  });
  return last;
}

// ---- the figures
// A walker's weather looks.
const outdoor = (run, el, look, who) => LOOKS.dress(run, el, look, {
  umbrella: [8, who === "footer" ? -14 : -16], strips: { snow: sprites()[`${who}Snow`], shades: sprites()[`${who}Shades`] }, glow: 60, mouth: [6, 11],
});
// The gifts the visitor carries, stacked at his front hand (art coords of his frame), in the order he gives them.
const GIFTS = [["coal", 8, 11], ["short", 7, 7], ["bun", 8, 16], ["bottle", 5, 11]];
const lookFor = (ctx, o) => ({ ...LOOKS.of(ctx, o), slip: false });

// The route a scene's walkers take: along the house's card, from the side the doorstep faces.
function legFor(V) {
  const c = V.card;
  if (!c) return null;
  return { c, x0: c.l + 14, x1: c.r - 14, y: V.y };
}
const dirOf = (V) => (V.m ? -1 : 1);
// Where a walker starts: up to 200 px before the doorstep on its card, else on the step.
function startX(run, V, g) {
  const d = dirOf(V), step = V.x(6);
  if (!g) return d > 0 ? -24 : innerWidth + 24;
  const far = d > 0 ? Math.max(g.c.l + 14, step - 200) : Math.min(g.c.r - 14, step + 200);
  return (step - far) * d > 30 ? far : step;
}
async function arrive(C, a, g, V) {
  const d = dirOf(V), from = startX(C.run, V, g), step = V.x(6);
  if (g) { if (!(await C.drop(a, g, from, d))) throw STOP; } else C.place(a, from, V.y, d);
  C.pose(a, FR.stand, d);
  await $(C.walk(a, g, step));
}
// Back off the doorstep the way it came, and down off the card (or off the screen).
async function goOut(C, a, g, V) {
  const d = dirOf(V), from = startX(C.run, V, g);
  await $(C.walk(a, g, from));
  if (g) await $(routeStepOut({ C, L: g }, a, -d, 14));
  else a.el.style.opacity = "0";
}

// ---- the host, drawn in the house
const hostImg = (V) => V.part("host");
const hostSet = (V, f) => V.set({ hf: f });
// The host walks to art column ax (in her own walk frames), holding what she
// holds: the held thing is drawn at the new place too and moves with her.
async function hostWalk(C, V, ax) {
  const run = C.run, S = sprites(), from = V.d.hx;
  if (from === ax) return;
  const dx = 2 * (from - ax) * (V.m ? -1 : 1), ms = Math.abs(from - ax) * 55;
  V.set({ hx: ax, hf: FR.stand, hl: ax < from });
  const el = hostImg(V), held = V.part("held");
  if (!el) return;
  const kf = [{ transform: `translateX(${dx}px)` }, { transform: "translateX(0px)" }];
  if (held) run.fx(held, kf, { duration: ms, fill: "forwards" });
  const loop = run.loop(el.querySelector("img"), S.host.w, 480, 4, 0);
  const ok = await C.move(el, kf, ms);
  if (loop && loop.cancel) loop.cancel();
  if (!ok) throw STOP;
  const now = hostImg(V);
  if (now) setFrame(now, S.host, FR.stand);
}
function hostNod(C, V) {
  const el = hostImg(V);
  if (el) C.run.fx(el, [{ transform: "translateY(0px)" }, { transform: "translateY(2px)" }, { transform: "translateY(0px)" }], { duration: TIMES.nod });
}
// A thing from the hand at art column a to art column b, row ay (art), in the house.
const at = (V, ax, ay) => ({ x: V.x(ax), y: V.y + 2 - 2 * (HH - ay) });
// The host's hands at her place (reaching left to the table, right to the
// hearth), the grate, and the middle of a thing's spot on the table.
const HAND_L = [HOST - 6, 20], HAND_R = [HOST + 5, 20], GRATE_AT = [HEARTH + 7, 27];
const tableAt = (name, sp) => [ON_TABLE[name] + (sp.w - 4) / 4, 25];
const toss = async (C, V, sp, from, to, lift = 8) => { if (!(await C.toss(sp, 0, at(V, ...from), at(V, ...to), lift, TIMES.toss))) throw STOP; };
// Marked only while it can be seen.
const markSeen = (run, D, mark, v) => { if (run.calm()) diaryMark(D, mark, v); };

// ---- the scenes (each inside one castPass)
const SCENES = {
  // 31 Dec small hours and dawn, and after a step is done: the host at home.
  async wait(C, V, g, ctx, D) {
    for (let t = 0; t < TIMES.wait; t += 2400) {
      await $(C.wait(1500));
      hostNod(C, V);
      await $(C.wait(900));
    }
    if (ctx.band === "freezing") { hostSet(V, FR.rub); await $(C.wait(1200)); hostSet(V, FR.stand); }
    // at dawn the broom is stood by the door
    if (!isLead(ctx) && dayOf(ctx) === 0 && cell(ctx) === 1 && !V.d.broom) {
      V.set({ held: "broom", hf: FR.broom });
      await hostWalk(C, V, 31);
      V.set({ held: null, broom: true, hf: FR.stand, hl: false });
      markSeen(C.run, D, "broom", true);
      await hostWalk(C, V, HOST);
    }
  },
  // 29 Dec until noon and 30 Dec: a quiet house.
  home: (...a) => SCENES.wait(...a),
  // 31 Dec morning: the broom from beside the door, and the floor swept from
  // the door side; each heap is marked as it goes, so a halt keeps it gone.
  async sweep(C, V, g, ctx, D) {
    await hostWalk(C, V, 31);
    V.set({ broom: false, held: "broom", hf: FR.broom, hl: false });
    // she stands before each heap, the broom on it
    for (const [ax, left] of [[DUST_AT[2] - 6, 2], [DUST_AT[1] - 6, 1], [DUST_AT[0] - 6, 0]]) {
      if (left >= V.d.dust) continue;
      await hostWalk(C, V, ax);
      V.set({ hf: FR.broom, hl: false });
      await $(C.wait(TIMES.sweepStep / 2));
      V.set({ dust: left });
      markSeen(C.run, D, "dustGone", 3 - left);
      if (!left) markSeen(C.run, D, "swept", true);
      await $(C.wait(TIMES.sweepStep / 2));
    }
    await hostWalk(C, V, 31);
    V.set({ broom: true, held: null, hf: FR.stand, hl: false });
    await hostWalk(C, V, HOST);
    V.set({ hl: false });
    await $(C.wait(TIMES.settle));
  },
  // 31 Dec afternoon: the cold ash into the bucket, the bucket out, a new fire
  // laid. Each step is marked as it is seen and the scene goes on from it.
  async ashes(C, V, g, ctx, D) {
    if (V.d.grate === "ash") {
      V.set({ hl: false, hf: FR.reach });
      await $(C.wait(TIMES.fill));
      V.set({ grate: "empty", held: "bucket", hf: FR.carry });
      markSeen(C.run, D, "ashUp", true);
      await $(C.wait(TIMES.fill / 2));
    } else if (V.d.pail) {
      await hostWalk(C, V, 33);
      V.set({ pail: false, held: "bucket", hf: FR.carry });
    }
    if (!V.d.bucket) {
      // from the doorway she sets it down on the step, clear of her feet
      V.set({ door: 1 });
      await hostWalk(C, V, 18);
      V.set({ held: null, hf: FR.reach, hl: true });
      await toss(C, V, sprites().bucket, [13.5, 27], [4.5, 30], 4);
      V.set({ bucket: true });
      markSeen(C.run, D, "ashOut", true);
      await $(C.wait(TIMES.fill));
      await hostWalk(C, V, HOST);
      V.set({ door: 0 });
    }
    V.set({ hl: false, hf: FR.reach });
    await $(C.wait(TIMES.fill));
    V.set({ grate: "laid", hf: FR.stand });
    markSeen(C.run, D, "ashes", true);
    await $(C.wait(TIMES.settle));
  },
  // 31 Dec dusk: the new fire is lit; hands warmed at a distance.
  async fire(C, V, g, ctx, D) {
    await $(C.wait(1200));
    V.set({ hl: false, hf: FR.reach });
    await $(C.wait(TIMES.fill));
    V.set({ grate: "lit", hf: FR.stand });
    markSeen(C.run, D, "lit", true);
    await $(C.wait(TIMES.light));
    V.set({ hf: FR.rub });
    await $(C.wait(TIMES.settle));
    V.set({ hf: FR.stand });
  },
  // 31 Dec evening: five come in one after another, join hands, sway, cross their arms, go to the middle and step back.
  async ring(C, V, g, ctx, D, R) {
    const S = sprites(), look = lookFor(ctx, { indoor: true }), d = 1, cx = R.cx;
    const kinds = ["ringA", "ringB", "child", "ringC", "ringD"];
    const M = kinds.map((n) => C.actor(S[n], n, { dress: (el) => { if (look.glow) C.run.glow(el, 50, S[n].w / 2, S[n].h / 2); } }));
    const spot = (i) => cx + (2 - i) * 28, from = g ? Math.max(g.c.l + 14, spot(4) - 130) : -20;
    const y = g ? g.y : innerHeight - 2;
    await Promise.all(M.map((a, i) => C.wait(i * 900).then(async (ok) => {
      if (!ok) return;
      if (g) { if (!(await C.drop(a, g, from, d))) return; } else C.place(a, from, y, d);
      await C.walk(a, g, spot(i));
      C.pose(a, FR.stand, i < 2 ? -1 : 1);
    })));
    await $(C.wait(300));
    const ring = C.actor(S.ring, "ring");
    ring.el.style.opacity = "0";
    C.place(ring, cx, y, 1);
    C.pose(ring, 0, 1);
    const fade = async (el, a, b) => { if (!(await C.move(el, [{ opacity: a }, { opacity: b }], 500))) throw STOP; };
    await Promise.all([fade(ring.el, 0, 1), ...M.map((m) => fade(m.el, 1, 0))]);
    const note = (i) => rise(C.run, ring.el, S[`note${i % 2}`], ring.w * (0.25 + 0.25 * (i % 3)), 2, { up: 18, ms: 1700 });
    for (let t = 0, i = 0; t < TIMES.sway; t += 800, i++) { C.pose(ring, i % 2, 1); note(i); await $(C.wait(800)); }
    C.pose(ring, 2, 1);
    for (let t = 0, i = 0; t < TIMES.cross; t += 1000, i++) { note(i); await $(C.wait(1000)); }
    C.pose(ring, 3, 1);
    await $(C.wait(TIMES.middle));
    C.pose(ring, 0, 1);
    await $(C.wait(TIMES.settle));
    await Promise.all([fade(ring.el, 1, 0), ...M.map((m) => fade(m.el, 0, 1))]);
    // the last in leaves first
    for (let i = M.length - 1; i >= 0; i--) {
      const a = M[i];
      await $(C.walk(a, g, from, 100));
      if (g) await $(routeStepOut({ C, L: g }, a, -d, 14));
      else await fade(a.el, 1, 0);
    }
  },
  // 1 Jan: the heart. Knock, the door, over the threshold, the gifts one by one.
  async foot(C, V, g, ctx, D, R) {
    const S = sprites(), look = lookFor(ctx), run = C.run, d = dirOf(V);
    const house = () => D.st.houses.find((h) => h.n === R.n), had = house().g;
    const a = C.actor(S.footer, "footer", { speed: look.hurry ? 105 : 70, dress: (el) => {
      outdoor(run, el, look, "footer");
      GIFTS.slice(had).forEach(([name, x, y]) => run.wear(el, S[name], 2 * x, 2 * y, name));
    } });
    V.set({ hl: true });
    await arrive(C, a, g, V);
    for (let k = 0; k < 2; k++) {
      C.pose(a, FR.knock, d); await $(C.wait(TIMES.knock));
      C.pose(a, FR.stand, d); await $(C.wait(TIMES.knock / 2));
    }
    V.set({ door: 1 });
    await $(C.wait(500));
    if (ctx.family === "rain") puff(run, V.x(18), V.y - 40, { n: 5, spread: 14, colour: "#7bc8f6" });
    LOOKS.inside(a.el);
    await $(C.walk(a, g, V.x(33), 45));
    V.set({ door: 0 });
    C.pose(a, FR.reach, d);
    for (let k = had; k < GIFTS.length; k++) {
      const name = GIFTS[k][0], sp = S[name];
      C.pose(a, FR.reach, d);
      await $(C.wait(TIMES.give / 2));
      const img = a.el.querySelector(`img[data-look="${name}"]`);
      if (img) img.remove();
      V.set({ hl: true, hf: FR.reach });
      await toss(C, V, sp, [39, 20], HAND_L);
      V.set({ held: name });
      await $(C.wait(TIMES.give / 2));
      if (name === "coal") {
        // she turns at her place and the coal goes from her hand onto the fire
        V.set({ hl: false, held: null });
        await toss(C, V, sp, HAND_R, GRATE_AT, 12);
        V.set({ grate: "coal" });
        await $(C.wait(TIMES.give));
      } else {
        V.set({ held: null });
        await toss(C, V, sp, HAND_L, tableAt(name, sp));
      }
      // landed: the house has it now
      house().g = k + 1;
      diaryMark(D, "houses", D.st.houses.slice());
      V.set({ g: k + 1, hf: FR.stand, hl: true });
    }
    C.pose(a, FR.stand, d);
    hostNod(C, V);
    await $(C.wait(TIMES.stay));
    V.set({ door: 1 });
    await $(C.walk(a, g, V.x(6), 45));
    LOOKS.inside(a.el, false);
    V.set({ door: 0 });
    await goOut(C, a, g, V);
  },
  // 1 Jan dusk and evening: the pie comes to the table; the guest nods.
  async pie(C, V, g, ctx, D) {
    const S = sprites();
    V.set({ hl: true });
    if (!V.d.pie) {
      V.set({ held: "pie", hf: FR.carry });
      await $(C.wait(TIMES.fill));
      V.set({ held: null, hf: FR.reach });
      await toss(C, V, S.pie, HAND_L, tableAt("pie", S.pie));
      V.set({ pie: true, hf: FR.stand });
      markSeen(C.run, D, "pie", true);
    }
    for (let k = 0; k < 3; k++) {
      await $(C.wait(1600));
      const guest = V.part("guest");
      if (guest && k % 2 === 0) C.run.fx(guest, [{ transform: "translateY(0px)" }, { transform: "translateY(2px)" }, { transform: "translateY(0px)" }], { duration: TIMES.nod });
      else hostNod(C, V);
    }
  },
  // 2 Jan: the quiet second day.
  async quiet(C, V, g, ctx) {
    const c = cell(ctx), S = sprites(), run = C.run;
    V.set({ hl: true });
    await $(C.wait(1500));
    if (c === 2 || c === 3) {
      const look = lookFor(ctx), d = dirOf(V);
      const a = C.actor(S.neighbour, "neighbour", { speed: look.hurry ? 90 : 55, dress: (el) => outdoor(run, el, look, "neighbour") });
      await arrive(C, a, g, V);
      C.pose(a, FR.wave, d);
      V.set({ hf: FR.wave });
      await $(C.wait(TIMES.wave));
      V.set({ hf: FR.stand });
      await goOut(C, a, g, V);
    } else if (c === 4) {
      V.set({ hl: false, hf: FR.reach });
      await toss(C, V, S.coal, HAND_R, GRATE_AT, 12);
      V.set({ grate: "lit", hf: FR.stand });
      await $(C.wait(TIMES.settle * 2));
    } else {
      for (let k = 0; k < 3; k++) { hostNod(C, V); await $(C.wait(2000)); }
    }
    if (ctx.band === "freezing") { hostSet(V, FR.rub); await $(C.wait(1200)); hostSet(V, FR.stand); }
  },
};

// ---- the scenes of the procession (C, g: the card they are on or null, d: the way they go)
const NEED = 72, CASTLE_W = 124, FILE = 28; // px over a card for a torch; the castle's width; from one marcher to the next
// The look of the procession in this weather. No umbrellas: hands are full
// and hoods go up.
function marchLook(ctx) {
  const w = windOf(ctx), f = ctx.family, wet = f === "rain" || f === "storm";
  return { wet, windy: w >= 2, lit: w >= 2 ? "Wind" : "Lit", glow: f === "fog" ? 62 : 46, speed: LOOKS.of(ctx).hurry ? 105 : 74 };
}
// Who walks, n of them: Vikings first, then pipes and drum, then the crowd.
// A short line has one piper, the shortest no drummer, so that a crowd still follows.
const lineUp = (n) => {
  const first = n < 7 ? ["jarl", "viking", "piper"] : n < 9 ? ["jarl", "viking", "piper", "drummer"] : ["jarl", "viking", "piper", "piper", "drummer"];
  return Array.from({ length: n }, (_, i) => first[i] || BEARERS[(i - first.length) % BEARERS.length]);
};
// How far marcher i is behind the first (px): more behind a piper, whose
// drones lean back.
const behind = (line, i) => i * FILE + 10 * line.slice(0, i).filter((k) => k === "piper").length;
// The streets it winds through: cards side by side in a row (12 px apart at
// most) are one street. From the lowest up, up to three and 1500 px in all; the
// last one has the castle, on the card at its end. keep: the card the castle
// is on already; rank: puts the cards with a blank spot first.
// → { legs: [{ c, x0, x1, y }], castle (is there one), n (how many walk) }, or null without a card.
function streets(cards, windy, side, rank = (l) => l, keep = null) {
  const rows = [];
  for (const c of upperCards(cards, 90, 0.95).filter((k) => k.room >= NEED).sort((a, b) => a.l - b.l)) {
    const r = rows.find((q) => Math.abs(q.top - c.top) <= 2 && c.l - q.r <= 12 && c.l >= q.r - 2);
    if (r) { r.cards.push(c); r.r = c.r; } else rows.push({ cards: [c], l: c.l, r: c.r, top: c.top });
  }
  const ok = byTop(rows.filter((r) => r.r - r.l >= 150).map((r) => ({ ...r, left: r.l })));
  const last = (r, d) => r.cards[d > 0 ? r.cards.length - 1 : 0], can = (r) => r.r - r.l >= 280 && last(r, side).width >= CASTLE_W + 12;
  const ends = ok.filter(can), pick = rank(ends.map((r) => last(r, side)));
  const end = ends.find((r) => last(r, side).el === keep) || ends.find((r) => last(r, side) === pick[0]) || ok[0];
  if (!end) return null;
  const list = [end];
  let long = end.r - end.l;
  for (const r of ok.filter((q) => q !== end).reverse().sort((a, b) => (b.top > end.top) - (a.top > end.top))) {
    if (list.length > 2 || long + r.r - r.l > 1500) continue;
    list.splice(list.length - 1, 0, r);
    long += r.r - r.l;
  }
  const legs = list.map((r, i) => {
    const d = windy ? 1 : (list.length - 1 - i) % 2 ? -side : side, c = last(r, d);
    return { c, x0: d > 0 ? r.l + 14 : r.r - 14, x1: d > 0 ? r.r - 14 : r.l + 14, y: cardLeg(c, d).y };
  });
  const castle = ends.includes(end), room = end.r - end.l - 28 - CASTLE_W;
  return { legs, castle, n: castle ? Math.max(5, Math.min(12, Math.floor((room - 20) / FILE) + 1)) : 7 };
}
function marcherActor(C, ctx, n, state, name = n) {
  const S = marchSprites(), L = marchLook(ctx), k = MARCHERS[n], look = LOOKS.of(ctx), run = C.run;
  const sp = S[`${n}${L.wet && !k.helm ? "Wet" : ""}${state}`];
  const a = C.actor(sp, name, { speed: L.speed, cycle: 560, dress: (el) => {
    LOOKS.dress(run, el, { ...look, acc: look.acc === "umbrella" ? null : look.acc }, { strips: { snow: S[`${n}Snow`], shades: S[`${n}Shades`] }, brow: [3, 26], mouth: [6, 32] });
    if (state === "Lit" || state === "Wind") torchGlow(run, el, L.glow, 0);
  } });
  a.kind = n;
  a.el.style.opacity = "0";
  return a;
}
// A torch's glow: held still. ms: it comes up over that time.
function torchGlow(run, el, size, ms) {
  el.fl.insertAdjacentHTML("afterbegin", `<div data-hm="torchglow" style="position:absolute;left:0;top:0">${steadyGlowHtml(size, FLAME_AT[0], FLAME_AT[1], { opacity: 0.8 })}</div>`);
  if (ms) run.fx(el.fl.firstElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: ms });
}
const torchTo = (C, ctx, a, state) => {
  const L = marchLook(ctx), glow = a.el.querySelector('[data-hm="torchglow"]');
  C.swap(a, marchSprites()[`${a.kind}${L.wet && !MARCHERS[a.kind].helm ? "Wet" : ""}${state}`]);
  if (state === "Lit" || state === "Wind") torchGlow(C.run, a.el, L.glow, 1200);
  else if (glow) C.run.fx(glow, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => glow.remove(), () => glow.remove());
};
const fadeActor = async (C, a, from, to, ms = 400) => { await $(C.move(a.el, [{ opacity: from }, { opacity: to }], ms)); a.el.style.opacity = to; };
// a stands at x and fades in, facing d.
async function fadeInAt(C, a, x, y, d, f = FR.stand) {
  C.place(a, x, y, d);
  C.pose(a, f, d);
  await fadeActor(C, a, 0, 1);
}
// The castle stands on the last street while the procession plays.
function castleOn(run, c, right, snow) {
  const W = run.hm, S = marchSprites();
  if (W.castle && !W.castle.dead && W.castle.data.el === c.el && W.castle.data.right === right && W.castle.data.snow === snow) return;
  noCastle(run);
  W.castle = run.decorate({
    id: "castle", zone: "centre-top", at: right ? 1 : 0, slide: false, // it is where the procession ends
    pick: onCardEl(c.el), w: S.castle.w, h: S.castle.h, inset: 6, sink: 2, data: { el: c.el, right, snow }, grow: fadeIn, leave: fadeOut,
    draw: (box) => { box.el.innerHTML = frameHtml(S.castle, 0, 0, 0, { flip: !right, attrs: 'data-hm="castle"' }) + (box.data.snow ? frameHtml(S.castleSnow, 0, 0, 0, { flip: !right }) : ""); },
  });
}
function noCastle(run) {
  const W = run.hm;
  if (W.castle && !W.castle.dead) DECOR.retire(W.castle);
  W.castle = null;
}
const MARCH = {
  // Afternoon: a steward with a box of torches; three come and take one each.
  async collect(C, ctx, legs, d) {
    const S = marchSprites(), L = legs[0], mid = (L.x0 + L.x1) / 2, box = C.actor(S.crate, "crate");
    box.el.style.opacity = "0";
    box.el.style.zIndex = "1"; // who walks by passes behind it
    const st = marcherActor(C, ctx, "steward", "");
    await Promise.all([fadeInAt(C, box, mid + d * 26, L.y, d, 0), fadeInAt(C, st, mid + d * 48, L.y, -d)]);
    const take = async (n, i) => {
      await $(C.wait(i * 3600));
      const a = marcherActor(C, ctx, n, "");
      await fadeInAt(C, a, L.c ? L.x0 : L.x0 + d * 40, L.y, d);
      await $(C.walk(a, L.c ? L : null, mid - d * 10));
      C.pose(st, HIGH, -d);
      C.pose(a, HIGH, d);
      await $(C.wait(TIMES.hand / 2));
      torchTo(C, ctx, a, "Cold");
      C.pose(a, FR.stand, d);
      await $(C.wait(TIMES.hand / 2));
      C.pose(st, FR.stand, -d);
      await $(C.walk(a, L.c ? L : null, L.c ? L.x1 : L.x1 - d * 40));
      await fadeActor(C, a, 1, 0);
    };
    await Promise.all(BEARERS.slice(0, 3).map(take));
    await $(C.wait(900));
    await Promise.all([fadeActor(C, box, 1, 0), fadeActor(C, st, 1, 0)]);
  },
  // Dusk: a row of people with torches not yet lit; the steward lights one after
  // another, and all go off with them.
  async light(C, ctx, legs, d) {
    const L = legs[0], lit = marchLook(ctx).lit, w = Math.abs(L.x1 - L.x0), g = L.c ? L : null;
    const n = Math.max(2, Math.min(6, Math.floor((w - 90) / 58) + 1)), mid = (L.x0 + L.x1) / 2, at = (i) => mid + d * (((n - 1) / 2 - i) * 58 - 12);
    const row = Array.from({ length: n }, (_, i) => marcherActor(C, ctx, BEARERS[i % 4], "Cold"));
    await Promise.all(row.map((a, i) => fadeInAt(C, a, at(i), L.y, d)));
    const st = marcherActor(C, ctx, "steward", lit);
    await fadeInAt(C, st, at(0) + d * 30, L.y, -d);
    // along the row, stopping before each, torch to torch
    for (let i = 0; i < n; i++) {
      await $(C.walk(st, g, at(i) + d * 30));
      C.pose(st, FR.stand, -d);
      await $(C.wait(TIMES.touch));
      torchTo(C, ctx, row[i], lit);
      await $(C.wait(TIMES.touch));
    }
    await $(C.walk(st, g, at(n - 1) - d * 30));
    C.pose(st, FR.stand, d);
    [st, ...row].forEach((a) => C.pose(a, HIGH, d));
    await $(C.wait(TIMES.raise / 2));
    // off they go, one behind the other
    await Promise.all([...row, st].map(async (a) => {
      await $(C.walk(a, g, L.c ? L.x1 : L.x1 - d * 40));
      await fadeActor(C, a, 1, 0);
    }));
  },
  // Evening: the procession winds from card to card, up to the castle.
  async march(C, ctx, legs, d, P) {
    const run = C.run, lit = marchLook(ctx).lit, hw = sprites();
    const line = lineUp(P.n), M = line.map((n) => marcherActor(C, ctx, n, MARCHERS[n].plays ? "" : lit));
    const speed = Math.max(M[0].speed, P.fixed ? Math.abs(legs[0].x1 - legs[0].x0) / 16 : 0);
    M.forEach((a) => { a.speed = speed; });
    const end = legs.length - 1, stop = (i) => (P.castle ? legs[end].x1 - legDir(legs[end]) * (CASTLE_W - 4 + behind(line, i)) : null);
    let home = 0, k = 0;
    const tune = (async () => { // notes over the pipers as they go
      while (await C.wait(900)) {
        const pipers = M.filter((m) => m.kind === "piper"), a = pipers[k % pipers.length];
        if (shown(a.el)) rise(run, a.el, hw[`note${k % 2}`], a.w * 0.3, 8, { up: 16, ms: 1600 });
        k++;
        if (home < 0) return;
      }
    })();
    await Promise.all(M.map(async (a, i) => {
      await $(C.wait((behind(line, i) * 1000) / speed));
      for (let j = 0; j <= end; j++) {
        const L = legs[j], dir = legDir(L);
        await fadeInAt(C, a, L.x0, L.y, dir);
        await $(C.walk(a, L.c ? L : null, j === end && P.castle ? stop(i) : L.x1));
        if (j < end || !P.castle) await fadeActor(C, a, 1, 0);
      }
      home++;
    }));
    if (P.castle) {
      const dir = legDir(legs[end]);
      M.forEach((a) => { if (!MARCHERS[a.kind].plays) C.pose(a, HIGH, dir); });
      await $(C.wait(TIMES.raise));
      // under the castle the torches are put out, one after another
      for (const a of M) {
        C.pose(a, FR.stand, dir);
        if (MARCHERS[a.kind].plays) continue;
        torchTo(C, ctx, a, "Cold");
        await $(C.wait(TIMES.out));
      }
      await $(C.wait(1200));
      await Promise.all(M.map((a) => fadeActor(C, a, 1, 0, 700)));
    }
    home = -1;
    await tune;
  },
};
async function playMarch(run, ctx, scene) {
  // the house makes room for the street; the castle keeps its card and its side for the window
  for (const [n, view] of run.hm.views) { run.hm.views.delete(n); view.drop(); }
  const L = marchLook(ctx), W = run.hm, side = (W.side = W.side || (Math.random() < 0.5 ? -1 : 1)), d = L.windy ? 1 : side, cards = DECOR.forPass(run.owner);
  const S = streets(cards, L.windy, d, (list) => blankFirst(list, { w: CASTLE_W, up: 70 }), W.castle && !W.castle.dead ? W.castle.data.el : null);
  let P = { fixed: true, castle: false, n: 9 }, legs = null;
  if (S) {
    P = S;
    // the other scenes stand still on one street, the longest
    legs = scene === "march" ? S.legs : [S.legs.slice().sort((a, b) => Math.abs(b.x1 - b.x0) - Math.abs(a.x1 - a.x0))[0]];
  }
  if (scene === "march" && P.castle) castleOn(run, legs[legs.length - 1].c, legDir(legs[legs.length - 1]) > 0, ctx.family === "snow"); else noCastle(run);
  await castPass(run, { side: d, legs, stand: FR.stand, speed: L.speed }, async (C) => MARCH[scene](C, ctx, legs || [edgeLeg(d, 0)], d, P));
  await run.sleep(1200);
}

// ---- one sequence
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  run.hm = run.hm || { views: new Map() };
  const D = diaryOf(run, "hmDate", {}), P = plan(ctx, D.st), R = {};
  if (MARCH[P.scene]) return playMarch(run, ctx, P.scene);
  noCastle(run);
  let V = null, g = null;
  if (P.scene === "ring") {
    // the ring stands on a card without the house; with only one card, the ring alone
    houseFor(run, D, false);
    const list = D.st.houses, hel = list[list.length - 1].el;
    const other = blankFirst(byTop(ringCards(run), (c) => c.el !== hel), { w: 100, up: 50 })[0];
    const card = other || ringCards(run)[0] || null;
    if (hel && other) await houses(run, ctx, D);
    else for (const [n, view] of run.hm.views) { run.hm.views.delete(n); view.drop(); }
    g = card ? { c: card, x0: card.l + 14, x1: card.r - 14, y: card.top - (card.cap ? 2 : 0) } : null;
    R.cx = card ? Math.max(card.l + 80, Math.min(card.r - 70, (card.l + card.r) / 2)) : innerWidth / 2;
  } else {
    // a visit that is over goes on to the next house
    const list = D.st.houses;
    houseFor(run, D, P.scene === "foot" && !!list && list[list.length - 1].g >= GIFTS.length);
    V = await houses(run, ctx, D);
    if (!V) return;
    R.n = D.st.houses[D.st.houses.length - 1].n;
    g = legFor(V);
  }
  await castPass(run, { side: 1, legs: g ? [g] : null, stand: FR.stand, speed: 60 }, async (C) => SCENES[P.scene](C, V, g, ctx, D, R));
  if (V) V.set({ held: null, hf: FR.stand, door: 0 });
  await run.sleep(1200);
}

defineSeason({
  id: "hogmanay-gb",
  name: "Hogmanay",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.fixed(12, 31, 1, 2),
  region: "Scotland",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play,
  art: { ...ART, ...MARCH_ART },
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the house", id: "hoose", min: 1 },
  },
  internals: { ART, ART_MARCH: MARCH_ART, sprites, BODIES, FR, PEOPLE, WHEN, TIMES, plan, standOf, houseHtml, artX, GIFTS, ON_TABLE, HW, HH, HEARTH, HOST, BOXW, BOXH, MIN_W, MARCHERS, BEARERS, HIGH, lineUp, behind, streets, marchLook, SCENES, MARCH },
});
} // end of the show's own code
}
