// Skyfolk 0.3.1, show file "carnaval-nl": built from src/seasons/carnaval-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "carnaval-nl";
export const helpers = ["church","diary","doors","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, WILD, blank, bob, cardLeg, cast, castPass, cell, defineSeason, diaryMark, diaryOf, doorStop, evening, fadeIn, fadeOut, firstBox, frameHtml, grid, groupPass, lampsLit, lazyArt, legDir, line, lineAt, mirror, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propLive, propSet, puff, px, rise, roofSnow, route, routeStepIn, routeStepOut, routeVia, safe, setDecor, shadesAt, shadesOn, skyLook, snowTop, stamp, steadyGlowHtml, sway, throughDoor, tint, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// carnaval-nl: Carnaval (Limburg, Noord-Brabant; Sunday to Tuesday before Ash Wednesday, from the Friday: smocks off the washing line, the float finished, the key handed to the prince, the float and the dancing crowd, a brass band from café to café, the polonaise, a straw figure buried by lantern light, and the herring on Ash Wednesday)

// ---- art
const CV = {
  ...PAL, B: "#2f5fa8", j: "#244a86", K: "#d23a2e", Z: "#e0c36a", z: "#b08f3c", X: "#a8462f", x: "#843524", W: "#ece6d8", D: "#2f5d3a",
  G: "#e2b13c", Y: "#a87a1e", R: "#c8322b", Q: "#f2c230", E: "#2e8b4a", P: "#b5651d", p: "#5a3414", T: "#22222a", C: "#c8452e", c: "#2c2a33",
  h: "#c9ccd1", M: "#6b4a2f", m: "#8a6a45", I: "#3d4148", f: "#ffd98a", O: "#b9c4cc", i: "#5a6f84", S: "#f4f1e8", A: "#f08a2c", U: "#8a5a34",
  1: "#3a2a20", 2: "#8a5a2a", 3: "#c9a063", 4: "#3a3a44", 5: "#4f5a6a", 6: "#414a58", 7: "#7a3b52", 8: "#682f45", 9: "#56708a", 0: "#465c72",
};
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// A reveller, 14 × 20, facing right; capitals for the clothes (F coat, J
// sleeve, N neck, H hair, L legs). o: legs, arm, back, head, look, bow, yawn, over, fish.
const ARM = {
  side: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], up: [[0, 0], [1, -1], [1, -2], [1, -3], [1, -4]], fwd: [[0, 0], [1, 0], [2, 0], [3, 0]],
  reach: [[0, 0], [1, -1], [2, -2], [3, -3], [3, -4]], shoulder: [[0, 0], [1, -1], [1, -2]], neck: [[0, 0], [-1, -1]], high: [[0, 0], [1, -1], [1, -2], [1, -3], [1, -4], [1, -5], [1, -6], [1, -7]],
};
const BACK = { up: [[0, 0], [0, -1], [-1, -2], [-1, -3], [-1, -4]], neck: [[0, 0], [1, -1]] };
function fig(o = {}) {
  const g = grid(14, 20), [P, H, V] = pen(g), dy = o.bow ? 1 : 0, hd = o.head || "hair";
  if (hd === "kok") { for (let y = 0; y <= 2; y++) H(5, 9, y + dy, "S"); H(4, 10, 3 + dy, "S"); H(4, 10, 4 + dy, "H"); }
  else if (hd === "eend") { H(5, 9, 2 + dy, "Q"); H(4, 10, 3 + dy, "Q"); H(4, 10, 4 + dy, "Q"); H(10, 12, 4 + dy, "A"); V(4, 5 + dy, 8 + dy, "Q"); }
  else { H(5, 9, 3 + dy, "H"); H(4, 10, 4 + dy, "H"); P(4, 5 + dy, "H"); }
  for (let y = 5; y <= 8; y++) H(5, 10, y + dy, "s");
  const ey = (o.look ? 5 : 6) + dy;
  P(7, ey, "k"); P(9, ey, "k");
  if (o.yawn) H(9, 10, 8, "a");
  if (o.fish) P(10, 7, "a");
  if (!o.bow) H(6, 9, 9, "N");
  for (let y = 10; y <= 15; y++) H(y < 14 ? 4 : 3, y < 14 ? 9 : 10, y, "F");
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(5, 9, 16, "L"); H(4, 6, 17, "a"); H(8, 10, 17, "a"); }
  else {
    const [a, b] = lg;
    for (let y = 16; y <= 18; y++) { const t = (y - 16) / 2, A = Math.round(a * t), B = Math.round(b * t); H(5 + A, 6 + A, y, "L"); H(8 + B, 9 + B, y, "L"); }
    H(5 + a, 6 + a, 19, "a"); H(8 + b, 9 + b, 19, "a");
  }
  const arm = (path, x0, y0) => path.forEach(([dx, dyy], i) => P(x0 + dx, y0 + dyy, i === path.length - 1 ? "s" : "J"));
  if (o.back) arm(BACK[o.back], 3, 10);
  arm(ARM[o.arm || "side"], 10, 10);
  if (o.arm === "fwd") arm(ARM.fwd, 10, 11);
  if (o.over) { for (let y = 2; y <= 9; y++) H(4, 10, y, "B"); H(5, 9, 1, "B"); }
  if (o.fish === "up") { P(11, 4, "i"); V(11, 5, 7, "O"); }
  if (o.fish === "low") P(11, 7, "i");
  return out(g);
}
// 0-3 walk, 4 jump, 5 slip, 6 stand, then the poses named here (laden: a walk with an arm up, two frames)
const FF = { stand: 6, up: 7, shuffle: 8, hop: 10, look: 11, carry: 12, yawn: 13, reach: 14, over: 15, knot: 16, fish: 17, fishLow: 18, bow: 19, laden: 20 };
const folk = (head) => [
  ...W4.map((legs) => ({ legs })), { legs: "tuck", arm: "up" }, { legs: [-2, 2], arm: "up", back: "up" }, {},
  { arm: "up", back: "up" }, { legs: [-1, 1], arm: "fwd" }, { legs: [1, -1], arm: "fwd" }, { legs: "tuck", arm: "up", back: "up" }, { look: 1 },
  { arm: "shoulder" }, { arm: "up", back: "up", yawn: 1 }, { arm: "reach", look: 1 }, { arm: "up", back: "up", over: 1 }, { arm: "neck", back: "neck" },
  { arm: "high", look: 1, fish: "up" }, { arm: "up", look: 1, fish: "low" }, { bow: 1 },
  { legs: [-1, 1], arm: "shoulder" }, { legs: [1, -1], arm: "shoulder" },
].map((o) => fig({ head, ...o }));
// the clothes: the Brabant smock and red kerchief, a plain coat, overalls, the cook, the duck
const DRESS = {
  kielA: { F: "B", J: "j", N: "K", H: "1", L: "4" }, kielB: { F: "B", J: "j", N: "K", H: "2", L: "4" }, kielC: { F: "B", J: "j", N: "K", H: "3", L: "4" },
  burgerA: { F: "5", J: "6", N: "6", H: "1", L: "4" }, burgerB: { F: "7", J: "8", N: "8", H: "3", L: "4" }, burgerC: { F: "5", J: "6", N: "K", H: "2", L: "4" },
  bouwerA: { F: "9", J: "0", N: "9", H: "1", L: "9" }, bouwerB: { F: "9", J: "0", N: "9", H: "2", L: "9" },
  kok: { F: "S", J: "w", N: "S", H: "1", L: "4" }, eend: { F: "Q", J: "Q", N: "Q", H: "Q", L: "A" },
};
const BASE = { hair: folk("hair"), kok: folk("kok"), eend: folk("eend") };
const FOLK = Object.fromEntries(Object.entries(DRESS).map(([k, m]) => [k, tint(BASE[k === "kok" || k === "eend" ? k : "hair"], m, true)]));
// the cast: who may be drawn
const CAST = ["kiel", "burger", "bouwer", "kok", "eend", "prins", "adjudant", "muzikant"];

// Prince Carnaval and his adjutant, 16 × 24: the two-cornered hat with three
// or two pheasant feathers. 7 the key held high / a reach, 8 the key held
// out, 9 the hat off at the chest / a bow, 10-11 a walk with the key held high
const PF = { stand: 6, high: 7, turn: 8, bare: 9, march: 10 };
function lord(n, coat, cape, o = {}) {
  const g = grid(16, 24), [P, H, V] = pen(g), dy = o.bow ? 1 : 0;
  if (!o.bare) {
    H(6, 10, 2 + dy, "T"); H(4, 12, 3 + dy, "T"); H(3, 13, 4 + dy, "T"); H(4, 12, 5 + dy, "T"); P(9, 3 + dy, "Q");
    for (let i = 0; i < n; i++) for (let y = i; y <= 5; y++) P(4 - 2 * i, y + dy, y % 2 ? "p" : "P");
  } else { H(6, 11, 5, "1"); H(5, 11, 6, "1"); }
  for (let y = 6; y <= 9; y++) H(6, 11, y + dy, "s");
  P(8, 7 + dy, "k"); P(10, 7 + dy, "k");
  H(7, 10, 10, "Q");
  for (let y = 11; y <= 19; y++) { H(5, 11, y, coat); P(11, y, "Q"); V(3, 11, 19, cape); V(4, 11, 19, cape); }
  P(9, 13, "Q"); P(9, 16, "Q");
  const [a, b] = o.legs || [0, 0];
  for (let y = 20; y <= 22; y++) { const t = (y - 20) / 2; P(6 + Math.round(a * t), y, "S"); P(7 + Math.round(a * t), y, "S"); P(9 + Math.round(b * t), y, "S"); P(10 + Math.round(b * t), y, "S"); }
  H(6 + a, 7 + a, 23, "a"); H(9 + b, 10 + b, 23, "a");
  const arm = { side: [[0, 0], [0, 1], [0, 2], [0, 3]], up: [[0, 0], [1, -1], [1, -2], [1, -3], [1, -4]], fwd: [[0, 0], [1, 0], [2, 0]] }[o.arm || "side"];
  arm.forEach(([dx, d2], i) => P(12 + dx, 11 + d2, i === arm.length - 1 ? "s" : coat));
  if (o.key === "high") { V(13, 1, 5, "G"); P(14, 1, "Y"); P(14, 2, "Y"); P(12, 6, "G"); P(14, 6, "G"); }
  if (o.key === "fwd") { H(14, 15, 11, "G"); P(15, 10, "Y"); }
  if (o.bare) { H(10, 15, 13, "T"); H(11, 14, 12, "T"); H(8, 11, 14, "P"); }
  return out(g);
}
const lords = (n, coat, cape, last) => [
  ...W4.map((legs) => ({ legs })), { legs: [-1, 1], arm: "up" }, { legs: [-2, 2], arm: "up" }, {},
  { arm: "up", key: n === 3 ? "high" : null }, { arm: "fwd", key: "fwd" }, last, ...[[-1, 1], [1, -1]].map((legs) => ({ legs, arm: "up", key: n === 3 ? "high" : null })),
].map((o) => lord(n, coat, cape, o));
const PRINS = lords(3, "R", "E", { arm: "fwd", bare: 1 }), ADJUDANT = lords(2, "E", "R", { bow: 1 });

// The band, 16 × 24 each, in smocks: the trumpet, the bass drum on the
// chest, the tuba with its bell over the shoulder. 0-3 walk, 4 jump, 5 slip, 6-7 play, 8 lowered
const MF = { play: 6, low: 8 };
function player(kind, o, st) {
  const g = stamp(blank(16, 24), FOLK[kind === "tuba" ? "kielC" : kind === "trom" ? "kielB" : "kielA"][o], 0, 4).map((r) => [...r]), [P, H, V] = pen(g);
  if (kind === "trompet") {
    const y = st === "low" ? 20 : st === "play2" ? 10 : st === "play" ? 11 : 15;
    if (st === "low") { V(11, 17, 21, "G"); H(10, 12, 22, "G"); } else { H(11, 14, y, "G"); V(15, y - 1, y + 1, "G"); }
  }
  if (kind === "trom") {
    H(5, 12, 14, "R"); for (let y = 15; y <= 18; y++) H(5, 12, y, "S"); H(5, 12, 19, "R"); P(7, 16, "Q"); P(10, 17, "Q");
    if (st === "play") line(g, 13, 14, 15, 11, "U"); if (st === "play2") line(g, 13, 15, 15, 17, "U");
  }
  if (kind === "tuba") {
    const lo = st === "low" ? 3 : 0;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 9; x++) { const d = Math.hypot(x - 4, y - 3.5); if (d <= 3.9 && d >= 2.3) P(x, 13 + lo + y, d > 3.3 ? "Y" : "G"); }
    V(2, 4 + lo, 13 + lo, "G"); V(3, 5 + lo, 13 + lo, "G"); H(0, 5, 3 + lo, "G"); H(0, 5, 2 + lo, "Y"); H(9, 11, 16 + lo, "G");
  }
  return out(g);
}
const BAND = ["trompet", "trom", "tuba"];
const MUZ = Object.fromEntries(BAND.map((k) => [k, [0, 1, 2, 3, 4, 5, 6, 6, 6].map((f, i) => player(k, f, i < 4 ? "held" : i === 6 ? "play" : i === 7 ? "play2" : i === 8 ? "low" : "held"))]));

// The tractor, 22 × 16, facing right (a builder in the cab); 0-1 the wheels turning.
function tractorArt(f) {
  const g = grid(22, 16), [P, H, V] = pen(g), disc = (cx, cy, r) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 22; x++) { const d = Math.hypot(x - cx, y - cy); if (d <= r) P(x, y, d <= r * 0.35 ? "h" : "c"); } };
  H(9, 18, 1, "C"); V(10, 2, 8, "C"); V(17, 2, 8, "C"); for (let y = 2; y <= 7; y++) H(11, 16, y, "g");
  H(12, 14, 3, "1"); for (let y = 4; y <= 6; y++) H(12, 14, y, "s"); P(13, 5, "k"); H(12, 15, 7, "9");
  for (let y = 8; y <= 11; y++) H(1, 17, y, "C"); V(0, 8, 11, "I"); P(1, 7, "Q"); V(6, 3, 7, "I");
  disc(16, 11, 4.6); disc(4, 13, 2.6);
  if (f) { P(13, 11, "h"); P(19, 11, "h"); } else { P(16, 8, "h"); P(16, 14, "h"); }
  return mirror(out(g));
}
const TRACTOR = [tractorArt(0), tractorArt(1)];
// The float, 36 × 28: a wagon carrying a giant two-cornered hat. 0 laths,
// 1 the hat, 2-4 one to three feathers, 5-6 nodding, 7 flat, 8 a sheet; +9 snow.
const WF = { frame: 0, hat: 1, done: 5, flat: 7, sheet: 8, snow: 9 };
function wagenArt(f) {
  const g = grid(36, 28), [P, H, V] = pen(g), disc = (cx, cy, r) => { for (let y = 22; y < 28; y++) for (let x = cx - 3; x <= cx + 3; x++) { const d = Math.hypot(x - cx, y - cy); if (d <= r) P(x, y, d <= 1 ? "h" : "c"); } };
  for (let y = 8; y <= 18; y++) {
    const w = Math.round(14 * Math.sqrt(Math.max(0, 1 - ((18 - y) / 10.5) ** 2)));
    if (f === WF.sheet) { H(17 - w - 1, 18 + w + 1, y - 1, "S"); P(17 - w - 1, y - 1, "W"); }
    else if (f === WF.frame) { P(17 - w, y, "U"); P(18 + w, y, "U"); if (y === 8 || y === 18) H(17 - w, 18 + w, y, "U"); }
    else H(17 - w, 18 + w, y, y === 18 ? "Q" : "T");
  }
  if (f === WF.frame) for (let x = 7; x <= 28; x += 5) V(x, 12, 18, "U");
  if (f !== WF.frame && f !== WF.sheet) { H(21, 23, 11, "Q"); H(20, 24, 12, "Q"); H(21, 23, 13, "Q"); }
  const n = f >= 5 ? 3 : Math.max(0, f - 1), nodd = f === 6 ? 1 : 0;
  if (f === WF.flat) for (let i = 0; i < 3; i++) for (let x = 0; x <= 12; x++) P(x, 8 + i, x % 2 ? "p" : "P");
  else if (f !== WF.sheet) for (let i = 0; i < n; i++) for (const dx of [0, 1]) line(g, 10 + i * 3 + dx, 11 - i, 2 + i * 4 + nodd + dx, i, dx ? "p" : "P");
  H(0, 35, 19, "U");
  for (let y = 20; y <= 23; y++) for (let x = 0; x <= 35; x++) P(x, y, ["R", "Q", "E"][Math.floor(x / 4) % 3]);
  H(33, 35, 21, "I");
  disc(7, 25, 2.6); disc(28, 25, 2.6);
  return out(g);
}
const WAGEN = Array.from({ length: 9 }, (_, f) => wagenArt(f));
// The town hall, 30 × 36: 0 the key on its hook, 1 gone, 2 the doors open; +3 lit, +6 snow.
function hallArt(f, lit) {
  const g = grid(30, 36), [P, H, V] = pen(g), glass = lit ? "f" : "I";
  [[12, 17], [9, 20], [6, 23], [3, 26]].forEach(([a, b], i) => { for (let y = i * 3; y < i * 3 + 3; y++) H(a, b, y, "X"); H(a, a + 2, i * 3, "W"); H(b - 2, b, i * 3, "W"); });
  H(14, 15, 7, glass);
  for (let y = 12; y <= 33; y++) { H(1, 28, y, "X"); if (y % 3 === 0) for (let x = 3 + (y % 2) * 2; x < 28; x += 5) P(x, y, "x"); }
  H(0, 29, 12, "W");
  for (const x0 of [5, 19]) { H(x0, x0 + 5, 14, "W"); for (let y = 15; y <= 19; y++) { H(x0, x0 + 5, y, glass); P(x0 + 2, y, "W"); } H(x0, x0 + 5, 20, "W"); }
  H(10, 19, 22, "W"); for (let y = 23; y <= 33; y++) { P(10, y, "W"); P(19, y, "W"); H(11, 18, y, f === 2 ? "f" : "D"); }
  if (f < 2) { V(14, 23, 33, "k"); P(13, 28, "G"); P(16, 28, "G"); } else for (let y = 23; y <= 33; y++) { P(11, y, "D"); P(18, y, "D"); }
  H(21, 22, 24, "I");
  if (f === 0) { H(21, 23, 25, "G"); P(21, 26, "G"); P(23, 26, "G"); H(21, 23, 27, "G"); V(22, 28, 32, "G"); H(23, 24, 31, "Y"); }
  H(8, 21, 34, "W"); H(7, 22, 35, "W");
  return out(g);
}
const RAAD = [0, 1].flatMap((sn) => [0, 1].flatMap((lit) => [0, 1, 2].map((f) => (sn ? roofSnow(hallArt(f, lit), "WX") : hallArt(f, lit)))));
// A café front, 22 × 26, its door in doorStop's order (0 shut … 4 a wave); +5 lit, +10 snow.
function cafeArt(f, lit) {
  const g = grid(22, 26), [P, H, V] = pen(g), glass = lit ? "f" : "I";
  H(0, 21, 0, "W"); H(0, 21, 1, "W"); H(1, 20, 2, "x");
  for (let y = 3; y <= 23; y++) { H(0, 21, y, "X"); if (y % 3 === 0) for (let x = 2 + (y % 2) * 2; x < 21; x += 5) P(x, y, "x"); }
  H(2, 9, 8, "W"); for (let y = 9; y <= 17; y++) { H(2, 9, y, glass); P(2, y, "W"); P(9, y, "W"); } H(2, 9, 13, "W"); H(2, 9, 18, "W");
  V(12, 4, 5, "I"); P(13, 5, "I"); P(13, 6, lit ? "f" : "W");
  H(14, 20, 8, "W"); for (let y = 9; y <= 23; y++) { P(14, y, "W"); P(20, y, "W"); H(15, 19, y, f ? (lit ? "f" : "k") : "D"); }
  if (f === 0) P(18, 16, "G");
  if (f === 1) for (let y = 9; y <= 23; y++) H(15, 16, y, "D");
  if (f >= 2) {
    P(15, 9, "D"); V(15, 9, 23, "D"); H(16, 19, 10, "1"); for (let y = 11; y <= 13; y++) H(16, 19, y, "s"); P(18, 12, "k");
    for (let y = 14; y <= 23; y++) H(16, 19, y, "S");
    if (f === 3) { P(19, 16, "s"); P(18, 16, "s"); } else if (f === 4) { P(20, 12, "s"); P(20, 13, "S"); } else P(19, 18, "s");
  }
  H(13, 21, 24, "W"); H(0, 21, 25, "W");
  return out(g);
}
const CAFE = [0, 1].flatMap((sn) => [0, 1].flatMap((lit) => [0, 1, 2, 3, 4].map((f) => (sn ? roofSnow(cafeArt(f, lit), "W") : cafeArt(f, lit)))));
// The washing line, 48 × 22 (its posts and line), and what hangs on it: a smock 8 × 11, a kerchief 4 × 5.
const LIJN = (() => { const g = grid(48, 22), [P, H, V] = pen(g); V(1, 2, 21, "U"); V(46, 2, 21, "U"); H(0, 2, 2, "U"); H(45, 47, 2, "U"); H(2, 45, 3, "w"); return [out(g)]; })();
const KIEL_HANG = [["..U..U..", "BBBBBBBB", "BBBBBBBB", "BB.BB.BB", ".BBBBBj.", ".BBBBBj.", ".BBBBBj.", ".BBBBBj.", ".BBBBBj.", ".BBBBBj.", ".BBBBBj."]];
const DOEK_HANG = [[".U..", "KKKK", "KKKK", ".KK.", ".K.."]];
const HANG_X = { s: [4, 18, 32], k: [13, 27, 41] }; // the line's pegs (art x)
// The plot, 26 × 10: 0 marked, 1 open, 2 the straw in it, 3 a mound, 4 open and wet, 5 a snowy mound.
function kuilArt(f) {
  const g = grid(26, 10), [P, H, V] = pen(g);
  if (f === 0) { H(2, 22, 9, "M"); H(4, 20, 8, "m"); P(2, 7, "U"); P(22, 7, "U"); }
  else if (f === 3 || f === 5) { H(2, 22, 9, "M"); H(3, 21, 8, "M"); H(5, 19, 7, "M"); H(8, 16, 6, "m"); if (f === 5) { H(8, 16, 6, "n"); H(5, 7, 7, "n"); H(17, 19, 7, "n"); } }
  else {
    H(1, 15, 9, "M"); for (let y = 6; y <= 8; y++) { H(3, 13, y, "k"); P(2, y, "M"); P(14, y, "M"); }
    for (let y = 4; y <= 9; y++) H(18 - (y - 4), 20 + (y - 4), y, y === 4 ? "m" : "M");
    if (f === 2) { H(4, 12, 7, "Z"); H(5, 11, 8, "z"); }
    if (f === 4) H(3, 13, 8, "u");
  }
  return out(g);
}
const KUIL = [0, 1, 2, 3, 4, 5].map(kuilArt);
const SMALL = {
  stropop: [[".z............z.", "zZZZzZZZZzZZZzZz", "ZZZZzZZZZzZZZzZZ", "ZZZZzZZZZzZZZzZZ", "zZZZzZZZZzZZZzZz", ".z............z."]],
  schop: [["UUU", ".U.", ".U.", ".U.", ".U.", ".U.", ".U.", ".U.", ".U.", "III", "III", ".I."]],
  lantaarn: [["..I..", ".III.", "I...I", "IkkkI", "IkkkI", "IkkkI", "I...I", "IIIII"], ["..I..", ".III.", "I...I", "IfffI", "IfffI", "IfffI", "I...I", "IIIII"]],
  sleutel: [[".GGG.", "G...G", "G...G", ".GGG.", "..G..", "..G..", "..G..", "..G..", "..G..", "..G..", "..GYY", "..G..", "..GYY", "....."]],
  veer: [[".P.", ".p.", "PP.", ".p.", ".PP", ".p.", "PP.", ".p.", ".P.", ".P."]],
  haring: [["..iiii.i", "kOOOOOOi", "..OOOO.i"]],
  tafeltje: [0, 1, 2, 3].map((n) => [
    "................", [0, 1, 2].map((i) => (i < n ? ".i." : "...")).join("").padStart(13, ".").padEnd(16, "."), [0, 1, 2].map((i) => (i < n ? "OOO" : "...")).join("").padStart(13, ".").padEnd(16, "."),
    "...SSSSSSSSSS...", "SSSSSSSSSSSSSSSS", "UUUUUUUUUUUUUUUU", ".U............U.", ".U............U.", ".U............U.", ".U............U.", ".U............U.", ".U............U.",
  ]),
  noot: [["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kkk.."]],
};
const art = (frames, o) => ({ frames, pal: CV, ...o }), over = (frames) => art(frames, { ring: false });
const shades = (frames, skip) => over(shadesOn(frames, shadesAt(skip)));
const ART = {
  ...Object.fromEntries(Object.entries(FOLK).flatMap(([k, f]) => [[k, art(f)], [k + "Snow", over(snowTop(f, { rel: true }))], [k + "Shades", shades(f, [FF.over])]])),
  prins: art(PRINS), prinsSnow: over(snowTop(PRINS, { rel: true })), prinsShades: shades(PRINS, []),
  adjudant: art(ADJUDANT), adjudantSnow: over(snowTop(ADJUDANT, { rel: true })), adjudantShades: shades(ADJUDANT, []),
  ...Object.fromEntries(BAND.flatMap((k) => [[k, art(MUZ[k])], [k + "Snow", over(snowTop(MUZ[k], { rel: true, skip: "GY" }))], [k + "Shades", shades(MUZ[k], [])]])),
  tractor: art(TRACTOR), wagen: art([...WAGEN, ...WAGEN.map((r) => roofSnow(r, "TSU"))]), raadhuis: art(RAAD), cafe: art(CAFE), lijn: art(LIJN),
  kielHang: art(KIEL_HANG), doekHang: art(DOEK_HANG), kuil: art(KUIL),
  ...Object.fromEntries(Object.entries(SMALL).map(([k, f]) => [k, art(f)])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes per day and cell (the small hours, dawn, morning, afternoon,
// dusk, the evening); a pair takes turns from one sequence to the next.
const DAYS = {
  fri: ["line", "line", "dress", "dress", "out", "out"],
  sat: ["homeward", "build", "build", "build", "build", "out"],
  sun: ["hall", "hall", "key", "float", "float", "float"],
  mon: ["homeward", "homeward", "band", ["band", "polonaise"], ["polonaise", "band"], ["polonaise", "band"]],
  tue: ["homeward", "homeward", "band", ["float", "carry"], "carry", "farewell"],
  wed: ["lantern", "herring", "herring", "herring", "herring", "herring"],
};
const dayOf = (ctx) => (ctx.part === "lead" ? (ctx.daysToDay >= 2 ? "fri" : "sat") : ctx.part === "after" ? "wed" : ["sun", "mon", "tue"][Math.min(2, Math.max(0, ctx.dayIndex | 0))]);
// st: the date's marks. The evening opens with what the date has not seen
// yet: Sunday the key handed over, Tuesday the burial (then the band's farewell).
function plan(ctx, st) {
  const day = dayOf(ctx), c = cell(ctx), v = DAYS[day][c], turns = Array.isArray(v) ? v : null, f = ctx.family, wind = windOf(ctx), m = st || {};
  let opener = turns ? turns[0] : null;
  if (c === 5 && day === "sun" && !m.key) opener = "key";
  if (c === 5 && day === "tue" && !m.buried) opener = "burial";
  return {
    day, scene: turns ? turns[1] : v, opener, turns, stage: [4, 1, 2, 3, 3, 4][c], finish: c >= 4,
    lit: lampsLit(ctx), wind, cover: f === "rain", flat: WILD(f), chase: wind >= 2, cafes: ctx.band === "hot" ? 1 : 2,
    slow: f === "fog", snow: f === "snow", wet: f === "rain", frost: ctx.band === "freezing", slip: !!LOOKS.of(ctx).slip,
    sky: skyLook(ctx, { grey: true, warm: true }), late: evening(ctx), prince: day === "sun",
  };
}
// the scene to play in sequence `seq` of a window
const sceneAt = (P, seq) => (P.turns ? P.turns[seq % 2] : P.opener || P.scene);
// an umbrella only for a free hand: the polonaise's leader, nobody in the band or the carry
const lookFor = (look, scene, i, k) => (look.acc === "umbrella" && ((scene === "polonaise" && i > 0) || scene === "carry" || BAND.includes(k)) ? { ...look, acc: null } : look);
// How wide a card each scene needs (px), and the room above it.
const NEED = { line: [190, 56], dress: [190, 56], build: [180, 70], hall: [170, 84], key: [210, 84], float: [300, 70], carry: [200, 56], burial: [200, 56], farewell: [190, 56], lantern: [190, 56], herring: [180, 56] };

// ---- places
const at = (X, u) => (X.s > 0 ? X.card.l + u : X.card.r - u);
// kept by id while the same scene plays again on the card (data: an object, or a function of the kept one's data)
function deco(X, id, sp, w, h, u, data, draw) {
  const { run, card, s, keep } = X, cx = s > 0 ? u : card.width - u, old = propLive(keep[id]);
  if (typeof data === "function") data = data(old && old.data);
  if (old) { propSet(run, old, data); return old; }
  return (keep[id] = run.decorate({ id, zone: "centre-top", at: cx / card.width, inset: 2, sink: 2, w, h, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data, draw }));
}
// the viewport point of art pixel (ax, ay) of a picture drawn at (ox, oy) in d's box
const pt = (d, ax, ay, ox = 0, oy = 0) => { const b = firstBox(d); return b && { x: b.x + ox + (ax + 1) * 2 + 1, y: b.y + oy + (ay + 1) * 2 }; };
const cxOf = (d, fb) => { const b = firstBox(d); return b ? b.x + b.w / 2 : fb; };

// ---- the people
// data-sf-actor: the cast name (the self-test looks for the prince by his)
const PRINCE = { name: "prins" };
const NAME = (k) => (BAND.includes(k) ? "muzikant" : k.replace(/[A-C]$/, ""));
function actor(X, k, i = 0) {
  const { C, S, run } = X, look = lookFor(X.look, X.key, i, k), sp = S[k], q = (look.hurry ? LOOKS.HURRY : 1) * (X.fast || 1);
  return C.actor(sp, NAME(k), {
    speed: 56 * q, cycle: 480 / q, dress: (el) => LOOKS.dress(run, el, look, {
      umbrella: [-3, FOLK[k] ? -12 : -8], strips: { snow: S[k + "Snow"], shades: S[k + "Shades"] }, glow: 60, mouth: [9, 13],
    }),
  });
}
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
const walkTo = (X, a, x) => $(walkRoute(X.C, [X.L], { a, g: 0 }, 0, x, { slip: () => X.slip && !(X.slip = false) }));
const stepIn = (X, a, u, d, ms = 700) => routeStepIn(X, a, at(X, u), d, ms);
const put = (X, a, x, d) => routeStepIn(X, a, onLeg(X.L, x), d, 700);
const $all = (ps) => $(Promise.all(ps).then((r) => r.every(Boolean)));
const outAll = (X, list, d) => $all(list.map((a, i) => X.C.wait(i * 250).then((ok) => ok && routeStepOut(X, a, d, 30))));
// drop a onto the card u px in and send it on to x; its walk joins ws
const goTo = (X, ws, a, u, x) => $(X.C.drop(a, X.L, at(X, u), X.s)).then(() => { ws.push(walkTo(X, a, x).catch(() => false)); });
const notes = (X, a, n = 2, p = [15, 10]) => { for (let i = 0; i < n; i++) X.run.later(i * 500, () => { const q = onActor(a, p); rise(X.run, X.run.stage, X.S.noot, q.x, q.y, { up: 26, ms: 1600, clear: true }); }); };
// the frames of a decoration by the weather: lit windows, snow on top
const litOf = (X, n) => (X.P.lit ? n : 0) + (X.P.snow ? 2 * n : 0);

// ---- the washing line: s smocks and k kerchiefs, swaying in the wind
function lijn(X, u, data) {
  const { S, P } = X, L = S.lijn;
  return deco(X, "lijn", L, L.w, L.h, u, data, (box) => {
    const D = box.data;
    let h = frameHtml(L, 0, 0, 0);
    for (let i = 0; i < 3; i++) {
      if (i < D.s) h += frameHtml(S.kielHang, 0, (HANG_X.s[i] - 3) * 2, 8, { cls: "cv-h" });
      if (i < D.k && i !== D.gone) h += frameHtml(S.doekHang, 0, (HANG_X.k[i] - 1) * 2, 8, { cls: "cv-h" });
    }
    box.el.innerHTML = h;
    box.el.querySelectorAll(".cv-h").forEach((el) => sway(el, P.wind, { origin: "50% 0%", k: 1.2 }));
  });
}
// the viewport x of what hangs at peg i ("s" a smock, "k" a kerchief)
const hangX = (d, k, i) => { const b = firstBox(d); return b ? b.x + (HANG_X[k][i] - (k === "s" ? 3 : 1)) * 2 + (k === "s" ? 10 : 6) : 0; };
// a kerchief blows off the line; the reveller hops after it and catches it
async function chase(X, a, d) {
  const { C, S, s } = X, p = pt(d, HANG_X.k[0] + 1, 4);
  if (!p) return;
  setDecor(d, "gone", 0);
  const to = { x: p.x + s * 70, y: X.L.y - 30 };
  await $all([C.toss(S.doekHang, 0, p, to, 26, 900, { spin: 200 }), C.wait(250).then((ok) => ok && C.jump(a, to.x, X.L.y, 24, FF.up, 650))]);
  C.land(a, X.L);
  await hold(X, a, FF.up, 500, -s);
  await walkTo(X, a, p.x - s * 6);
  await hold(X, a, FF.reach, 600, s);
  setDecor(d, "gone", -1);
}

// ---- the scenes on one card
// one walks up to decoration d, looks at it, nods and walks on
async function visit(X, d, k) {
  const { C, s } = X, a = actor(X, k);
  await $(C.drop(a, X.L, at(X, 16), s));
  await walkTo(X, a, cxOf(d, at(X, 150)) - s * 10);
  await hold(X, a, FF.look, 1600, s);
  nod(X.run, a);
  await walkTo(X, a, at(X, X.card.width - 30));
  return $(routeStepOut(X, a, s, 20));
}
function scene(X0, act) {
  const { run, card, s } = X0, L = cardLeg(card, s, 8);
  return castPass(run, { side: s, legs: [L], stand: 6 }, async (C) => act({ ...X0, C, L, slip: X0.P.slip }));
}
const SCENES = {
  // the smocks and kerchiefs on the line; a householder straightens one and looks at the sky
  line: (X0) => scene(X0, async (X) => {
    const { C, P, s } = X, d = lijn(X, X.card.width * 0.55, { s: 3, k: 3, gone: -1 }), a = actor(X, "burgerA"), x0 = hangX(d, "s", 1) - s * 14;
    await $(C.drop(a, X.L, at(X, 16), s));
    await walkTo(X, a, x0);
    await hold(X, a, FF.reach, 800, s);
    await hold(X, a, FF.look, 900, s);
    if (P.sky === "palm") await hold(X, a, FF.reach, 700, s);
    else if (P.sky === "warm") await hold(X, a, [FF.knot, FF.stand], 1200);
    else if (P.sky === "shrug") bob(X.run, a, [0, -3, 0], 500);
    else nod(X.run, a);
    if (P.chase) await chase(X, a, d);
    await $(C.wait(500));
    return $(routeStepOut(X, a, -s, 30));
  }),
  // two in plain coats pull the smocks off the line, over their heads, and knot the kerchiefs
  dress: (X0) => scene(X0, async (X) => {
    const { C, S, P, s, run } = X, d = lijn(X, X.card.width * 0.55, (o) => (o ? { ...o, gone: -1 } : { s: 3, k: 3, gone: -1 })), n = d.data.s;
    if (!n) return visit(X, d, "kielC");
    const M = [["burgerA", "kielA"], ["burgerB", "kielB"]].slice(0, n).map(([k, to], i) => ({ a: actor(X, k, i), to }));
    await $(C.drop(M[0].a, X.L, at(X, 16), s));
    const spot = (i) => hangX(d, "s", n - 1 - i) - s * 14;
    await Promise.all([walkTo(X, M[0].a, spot(0)), M[1] && C.wait(500).then((ok) => ok && C.drop(M[1].a, X.L, at(X, 16), s)).then((ok) => ok && walkTo(X, M[1].a, spot(1)))]);
    for (const [i, m] of M.entries()) {
      await hold(X, m.a, FF.reach, 600, s);
      setDecor(d, "s", d.data.s - 1); setDecor(d, "k", d.data.k - 1);
      await hold(X, m.a, FF.over, 800, s);
      C.swap(m.a, S[m.to]);
      await hold(X, m.a, FF.knot, 700, s);
      await hold(X, m.a, FF.up, 600, s);
      if (i === 0 && P.chase) await chase(X, m.a, d);
    }
    await $(C.hold(M.map((m) => [m.a, [FF.hop, FF.stand]]), 1200, 300));
    nod(run, M[0].a);
    return outAll(X, M.map((m) => m.a), -s);
  }),
  // the builders set a feather on the float's hat; at dusk the tractor comes for it
  build: (X0) => scene(X0, async (X) => {
    const { C, S, P, s, run } = X, Wg = S.wagen, sn = P.snow ? WF.snow : 0;
    const d = deco(X, "wagen", Wg, Wg.w, Wg.h, X.card.width * 0.58, (o) => { const k = o ? o.f % WF.snow : 0; return { f: (P.cover ? WF.sheet : k && k < WF.sheet ? Math.max(k, P.stage) : P.stage) + sn }; }, (box) => { box.el.innerHTML = frameHtml(Wg, box.data.f, 0, 0); });
    const f0 = d.data.f - sn;
    if (f0 === 4 && !P.finish) return visit(X, d, "bouwerA");
    const cx = cxOf(d, at(X, 150)), A = actor(X, "bouwerA"), B = actor(X, "bouwerB", 1);
    await $(C.drop(B, X.L, at(X, 18), s));
    await walkTo(X, B, cx - s * 22);
    if (P.cover) {
      await $(C.drop(A, X.L, at(X, 18), s));
      await walkTo(X, A, cx - s * 50);
      await $(C.hold([[A, [FF.look, FF.stand]], [B, [FF.stand, FF.look]]], 3600, 900));
      nod(run, B);
      return outAll(X, [A, B], -s);
    }
    A.carry = FF.laden;
    const feather = run.wear(A.el, S.veer, 22, -2, "prop");
    await $(C.drop(A, X.L, at(X, 18), s));
    await walkTo(X, A, cx - s * 48);
    A.carry = null;
    C.pose(A, FF.reach, s);
    feather.remove();
    const tip = pt(d, 9, 9);
    await hold(X, B, FF.reach, 400, s);
    if (tip) await $(C.toss(S.veer, 0, onActor(A, [26, 6]), tip, 20, 650));
    const f1 = P.finish ? WF.done : Math.min(4, f0 + 1);
    propSet(run, d, (P.flat && f1 >= WF.done ? WF.flat : f1) + sn);
    await $(C.hold([[A, FF.stand, s], [B, FF.look, s]], 1000));
    if (P.finish) {
      const tr = C.actor(S.tractor, "tractor", { n: 2 });
      if (P.lit) tr.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(22, S.tractor.w - 3, 18, { opacity: 0.55 }));
      await routeStepIn(X, tr, onLeg(X.L, cx + s * (Wg.w / 2 + S.tractor.w / 2 - 2)), s, 900, X.L.y, 0);
      await $(C.hold([[A, FF.up, s], [B, FF.up, s]], 1400, 300));
    }
    await $(C.wait(600));
    return outAll(X, [A, B], -s);
  }),
  // the town hall, the key on its hook; a reveller looks up at it and walks on
  hall: (X0) => scene(X0, (X) => visit(X, raadhuis(X, 0), "kielA")),
  // the key off its hook, handed to the prince, who opens the town hall with it
  key: (X0) => scene(X0, async (X) => {
    const { C, S, s, run } = X, d = raadhuis(X, 0), cx = cxOf(d, at(X, 160));
    const adj = actor(X, "adjudant"), pr = actor(X, "prins"), K = [actor(X, "kielA", 1), ...(X.phone ? [] : [actor(X, "kielB", 2)])];
    const all = [pr, adj, ...K], spot = new Map([[pr, cx - 30], [adj, cx + 26], [K[0], cx - 60], [K[1], cx - 86]]), ws = [];
    // the farthest place first, so no one walks through another
    for (const a of [...all].sort((p, q) => s * (spot.get(q) - spot.get(p)))) { await goTo(X, ws, a, 16, spot.get(a)); await $(C.wait(450)); }
    await $all(ws);
    C.pose(pr, PF.stand, 1); K.forEach((a) => C.pose(a, FF.stand, 1));
    await hold(X, adj, PF.high, 700, -1);
    propSet(run, d, 1 + litOf(X, 3));
    diaryMark(X.D, "key");
    await hold(X, adj, PF.turn, 600, -1);
    await $(C.toss(S.sleutel, 0, onActor(adj, [30, 22]), onActor(pr, [27, 20]), 10, 500));
    C.pose(adj, PF.stand, -1);
    pr.carry = PF.march;
    await $(C.hold([[pr, PF.high, 1], ...K.map((a) => [a, [FF.up, FF.hop], 1])], 1800, 360));
    await walkTo(X, pr, cx - 16);
    await hold(X, pr, PF.turn, 1000, 1);
    propSet(run, d, 2 + litOf(X, 3));
    await $(C.hold([[pr, PF.high, 1], ...K.map((a) => [a, FF.up, 1])], 1400));
    return outAll(X, all, s);
  }),
  // the tractor pulls the float past; the onlookers dance (Sunday: the prince walks ahead with the key)
  float: (X0) => scene(X0, async (X) => {
    const { C, S, P, s, run, card } = X, Wg = S.wagen, Tr = S.tractor, w = card.width, sn = P.snow ? WF.snow : 0, sp = P.slow ? 13 : 26;
    // a phone: four on the card at most
    const look = X.phone ? (P.prince ? [0.8] : [0.7, 0.86]) : [0.68, 0.8, 0.92], who = ["kielA", "kok", "kielC"];
    const L = look.map((k, i) => actor(X, who[i], i));
    for (const [i, a] of L.entries()) await stepIn(X, a, w * look[i] - 8, -s, 500);
    const pr = P.prince ? actor(X, "prins") : null, gap = Tr.w / 2 + Wg.w / 2 - 4, u0 = Wg.w + Tr.w / 2 - 20;
    if (pr) { pr.carry = PF.march; await $(C.drop(pr, X.L, at(X, u0 + 40), s)); walkTo(X, pr, at(X, w * 0.58)).catch(() => {}); }
    const tr = C.actor(Tr, "tractor", { n: 2, speed: sp, cycle: 500 }), wg = C.actor(Wg, "wagen", { speed: sp, cycle: 900 });
    if (P.lit) tr.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(22, Tr.w - 3, 18, { opacity: 0.55 }));
    if (P.flat) wg.still = WF.flat + sn; else wg.carry = WF.done + sn;
    const t0 = at(X, u0), w0 = t0 - s * gap;
    C.place(tr, t0, X.L.y, s); C.place(wg, w0, X.L.y, s); C.pose(tr, -1, s); C.pose(wg, -1, s);
    await $all([C.move(tr.el, [{ ...C.at(tr, t0, X.L.y), opacity: 0 }, { ...C.at(tr, t0, X.L.y), opacity: 1 }], 800), C.move(wg.el, [{ ...C.at(wg, w0, X.L.y), opacity: 0 }, { ...C.at(wg, w0, X.L.y), opacity: 1 }], 800)]);
    const roll = (dx) => { C.pose(tr, -1, s); C.pose(wg, -1, s); return $all([tr, wg].map((a) => { const x0 = a.x; a.x += s * dx; return C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], (dx / sp) * 1000); })); };
    const mid = Math.min(120, Math.max(40, w * 0.4 - u0));
    if (P.flat) await Promise.all([roll(mid + 40), $(C.hold(L.map((a) => [a, [FF.up, FF.stand], -s]), 2600, 400))]);
    else {
      await roll(mid);
      C.pose(tr, 0, s); C.pose(wg, WF.done + sn, s);
      await $(C.hold([...L.map((a, i) => [a, i % 2 ? [FF.up, FF.hop] : [FF.hop, FF.up], -s]), ...(pr ? [[pr, PF.high, -s]] : [])], 4000, 380));
      await roll(30);
    }
    await $all([tr, wg].map((a) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + s * 20, a.y), opacity: 0 }], 900)));
    return outAll(X, [...L, ...(pr ? [pr] : [])], s);
  }),
  // the straw figure carried shoulder-high to the plot, which is dug (at dusk by lantern light)
  carry: (X0) => scene(X0, async (X) => {
    const { C, S, P, s, run } = X, d = plot(X, (o) => o || { f: 0, straw: 0, lantern: 0, spade: 0 }), px = cxOf(d, at(X, 150));
    if (d.data.straw) return visit(X, d, "kielB");
    const A = actor(X, "kielA"), B = actor(X, "kielB", 1), G = actor(X, "kielC", 2), ws = [];
    A.carry = B.carry = G.carry = FF.laden;
    const straw = run.wear(A.el, S.stropop, -S.stropop.w + 12, 10, "prop"), spade = run.wear(G.el, S.schop, 18, -8, "prop");
    // the spade ahead; from the right the front carrier stands nearer the plot's far end, the straw between the two
    if (s > 0) { await goTo(X, ws, G, 16, px - 22); await $(C.wait(900)); }
    await goTo(X, ws, A, 42, px - (s > 0 ? 66 : 92)); await goTo(X, ws, B, 16, px - (s > 0 ? 92 : 66));
    if (s < 0) { await $(C.wait(900)); await goTo(X, ws, G, 16, px - 22); }
    await $all(ws);
    A.carry = B.carry = G.carry = null;
    straw.remove(); setDecor(d, "straw", 1);
    C.pose(A, FF.stand, 1); C.pose(B, FF.stand, 1); C.pose(G, FF.carry, 1);
    if (P.lit) { setDecor(d, "lantern", 1); await $(C.wait(500)); propSet(run, d, { lantern: 2 }); }
    if (P.frost) bob(run, G, [0, -4, 0, -4, 0], 900);
    await $(C.wait(P.frost ? 900 : 200));
    await dig(X, G, d, 1);
    spade.remove();
    propSet(run, d, { f: P.wet ? 4 : 1, spade: 2 });
    await $(C.hold([[A, FF.stand, 1], [B, FF.stand, 1], [G, FF.stand, 1]], 900));
    nod(run, A);
    return outAll(X, [G, A, B], s);
  }),
  // at night the figure is lowered and covered by lantern light; the prince bares his head, all bow
  burial: (X0) => scene(X0, async (X) => {
    const { C, S, P, s, run } = X, d = plot(X, { f: P.wet ? 4 : 1, straw: 1, lantern: P.lit ? 2 : 1, spade: 2 }), px = cxOf(d, at(X, 150));
    const A = actor(X, "kielA"), B = actor(X, "kielB", 1), pr = actor(X, "prins"), adj = X.phone ? null : actor(X, "adjudant");
    await put(X, A, px - 62, 1); await put(X, B, px - 88, 1);
    await put(X, pr, px + 70, -1); if (adj) await put(X, adj, px + 96, -1);
    await $(C.hold([[A, FF.reach, 1], [B, FF.reach, 1]], 900));
    setDecor(d, "straw", 0); propSet(run, d, 2);
    diaryMark(X.D, "buried");
    await $(C.wait(800));
    await walkTo(X, A, px - 22);
    await hold(X, A, FF.reach, 500, 1);
    setDecor(d, "spade", 0);
    const spade = run.wear(A.el, S.schop, 18, -8, "prop");
    await dig(X, A, d, 1);
    spade.remove();
    propSet(run, d, { f: P.snow ? 5 : 3, spade: 1 });
    await walkTo(X, A, px - 50);
    await $(C.hold([[pr, PF.bare, -1], ...(adj ? [[adj, PF.bare, -1]] : []), [A, FF.bow, 1], [B, FF.bow, 1]], P.flat ? 800 : 3000));
    await $(C.wait(400));
    return outAll(X, [pr, ...(adj ? [adj] : []), A, B], s);
  }),
  // the band plays one slow tune at the mound, lowers the instruments and goes home
  farewell: (X0) => scene(X0, async (X) => {
    const { C, P, s } = X, d = plot(X, { f: P.snow ? 5 : 3, straw: 0, lantern: P.lit ? 2 : 1, spade: 1 }), px = cxOf(d, at(X, 150));
    const M = (X.card.width >= 300 ? BAND : BAND.slice(0, 2)).map((k, i) => actor(X, k, i));
    const ws = [], n = M.length;
    for (const [i, a] of M.entries()) { await goTo(X, ws, a, 16, px - 70 - (s > 0 ? i : n - 1 - i) * 30); await $(C.wait(500)); }
    await $all(ws);
    M.forEach((a) => notes(X, a, 1));
    await $(C.hold(M.map((a) => [a, [MF.play, MF.play + 1], 1]), 4200, 900));
    await $(C.hold(M.map((a) => [a, MF.low, 1]), 1400));
    return outAll(X, M, -s);
  }),
  // a last reveller carries the lantern home
  lantern: (X0) => scene(X0, async (X) => {
    const { C, S, P, s, run } = X, d = plot(X, { f: P.snow ? 5 : 3, straw: 0, lantern: 2, spade: 1 }), px = cxOf(d, at(X, 150));
    const a = actor(X, "kielB");
    await $(C.drop(a, X.L, at(X, 16), s));
    await walkTo(X, a, d.lamp() + 22);
    await hold(X, a, FF.reach, 700, -1);
    setDecor(d, "lantern", 0);
    wearFrame(a.el, S.lantaarn, 24, 18, "prop", 1);
    a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(26, 29, 26, { opacity: 0.35 }));
    await $(C.wait(500));
    await walkTo(X, a, at(X, X.card.width - 24));
    return $(routeStepOut(X, a, s, 20));
  }),
  // Ash Wednesday: a herring lowered into the mouth by the tail; the smock dries on the line
  herring: (X0) => scene(X0, async (X) => {
    const { C, S, P, s, run } = X, T = S.tafeltje, wide = X.card.width >= 220;
    const t = deco(X, "tafeltje", T, T.w, T.h, X.card.width * (wide ? 0.72 : 0.6), { f: 3 }, (box) => { box.el.innerHTML = frameHtml(T, box.data.f, 0, 0); });
    const l = wide ? lijn(X, X.card.width * 0.3, (o) => o || { s: 1, k: 0, gone: -1 }) : null, tx = cxOf(t, at(X, 150));
    const M = ["burgerC", "burgerA"].map((k, i) => actor(X, k, i));
    await $(C.drop(M[0], X.L, at(X, 16), s));
    walkTo(X, M[0], tx - s * 30).catch(() => {});
    await $(C.wait(600));
    await $(C.drop(M[1], X.L, at(X, 16), s));
    await walkTo(X, M[1], tx - s * 58);
    for (const a of M) {
      await hold(X, a, FF.reach, 500, s);
      propSet(run, t, t.data.f - 1, false);
      await hold(X, a, FF.fish, 1300, s);
      await hold(X, a, FF.fishLow, 900, s);
      nod(run, a);
      await $(C.wait(300));
    }
    if (l && P.late && l.data.s) {
      const b = M[1];
      await walkTo(X, b, hangX(l, "s", 0) - s * 14);
      await hold(X, b, FF.reach, 600, s);
      setDecor(l, "s", 0);
      run.wear(b.el, S.kielHang, 12, 10, "prop");
      b.carry = FF.laden;
      await $(C.wait(300));
    }
    return outAll(X, M, -s);
  }),
};
// the town hall on the scene's card (its frame: the key on the hook, gone, the doors open)
function raadhuis(X, f) {
  const R = X.S.raadhuis;
  return deco(X, "raadhuis", R, R.w + 20, R.h, X.card.width * 0.68, { f: f + litOf(X, 3) }, (box) => {
    box.el.innerHTML = (box.data.f % 6 >= 3 ? steadyGlowHtml(30, 10 + 10 * 2, 17 * 2, { opacity: 0.4 }) + steadyGlowHtml(30, 10 + 24 * 2, 17 * 2, { opacity: 0.4 }) : "") + frameHtml(R, box.data.f, 10, 0);
  });
}
// the plot, and by it the straw figure, the lantern (1 unlit, 2 lit; in wind on the lee side, before the straw), the spade (1 in the mound, 2 lying)
function plot(X, data) {
  const { S, P } = X, K = S.kuil, st = S.stropop, la = S.lantaarn, sc = S.schop, w = st.w + K.w + la.w + 8, h = sc.h + 12, sx = P.chase ? la.w + 4 : 0, kx = sx + st.w + 4, lx = sx ? 0 : kx + K.w + 4;
  const d = deco(X, "kuil", K, w, h, X.card.width * 0.62, data, (box) => {
    const D = box.data;
    let html = frameHtml(K, D.f, kx, h - K.h);
    if (D.straw) html += frameHtml(st, 0, sx, h - st.h);
    if (D.spade) html += frameHtml(sc, 0, kx + (D.spade > 1 ? 39 : 18), h - K.h + (D.spade > 1 ? 29 : 16) - sc.h, D.spade > 1 ? { style: "transform:rotate(80deg)" } : {});
    if (D.lantern) html += (D.lantern === 2 ? steadyGlowHtml(26, lx + la.w / 2, h - la.h / 2, { opacity: 0.35 }) : "") + frameHtml(la, D.lantern - 1, lx, h - la.h);
    box.el.innerHTML = html;
  });
  d.hole = () => pt(d, 8, 5, kx, h - K.h);
  d.lamp = () => { const b = firstBox(d); return b ? b.x + lx + la.w / 2 : 0; };
  return d;
}
// three spade strokes, earth flying from the hole
async function dig(X, a, d, dir) {
  for (let i = 0; i < 3; i++) {
    await hold(X, a, FF.carry, 320, dir); await hold(X, a, FF.stand, 320, dir);
    const q = d.hole(); if (q) puff(X.run, q.x, q.y, { n: 4, spread: 8, colour: CV.M, dy: -8 });
  }
}

// ---- the scenes on a route over the cards
function routed(X0, kinds, act, o = {}) {
  const { run, side, P } = X0, legs = routeVia(run, { side, room: o.room || 56, max: 4 });
  const fast = X0.key === "polonaise" && P.cover ? 1.25 : 1;
  return castPass(run, { side, legs, stand: 6 }, async (C, lg) => {
    const X = { ...X0, C, legs: lg, fast }, M = kinds.map((k, i) => ({ k, i, a: actor(X, k, i) }));
    if (!lg) return C.stroll(M[0].a, side, 11000);
    return act(X, M);
  });
}
const pass = (X, M, stops, o = {}) => groupPass(X.C, X.legs, M, { side: X.side, gap: o.gap || 30, stops, stand: 6, slip: X.P.slip && { leg: 0, frame: 5, who: (m) => m.i === 0 }, ...o });
const midOf = (L) => (L.x0 + L.x1) / 2;
// a stop on the longest leg, far enough in for the group of n to stand on it
function groupStop(legs, n, gap) {
  const len = (k) => Math.abs(legs[k].x1 - legs[k].x0), g = legs.reduce((a, L, k) => (len(k) > len(a) ? k : a), 0);
  const L = legs[g];
  return { leg: g, x: L.x0 + legDir(L) * Math.min(len(g), Math.max(len(g) / 2, (n - 1) * gap + 10)) };
}
const ROUTED = {
  // revellers out over the cards, a dance at a stop (Saturday: the finished float)
  out: (X0) => routed(X0, ["kielA", "kielB", "kok", ...(X0.phone ? [] : ["eend"])], async (X, M) => {
    const { C, S, P, legs, run } = X, stops = [];
    if (P.day === "sat") {
      const Wg = S.wagen, c = legs[legs.length - 1].c;
      const d = run.decorate({ id: "wagen", zone: "centre-top", at: 0.5, w: Wg.w, h: Wg.h, inset: 2, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data: { f: (P.flat ? WF.flat : WF.done) + (P.snow ? WF.snow : 0) },
        draw: (box) => { box.el.innerHTML = (P.lit ? steadyGlowHtml(60, Wg.w / 2, Wg.h * 0.55, { opacity: 0.35 }) : "") + frameHtml(Wg, box.data.f, 0, 0); } });
      X.decos.push(d);
      const k = legs.length - 1;
      stops.push({ ...lineAt(legs, k, cxOf(d, midOf(legs[k])), 50, M.length, 26), action: () => safe(() => $(C.hold(M.map((m) => [m.a, FF.look]), 2000))) });
    }
    else stops.push({ ...groupStop(legs, M.length, 30), action: () => safe(() => $(C.hold(M.map((m, i) => [m.a, i % 2 ? [FF.up, FF.hop] : [FF.hop, FF.up]]), 2400, 360))) });
    return pass(X, M, stops);
  }, { room: X0.P.day === "sat" ? 70 : 56 }),
  // two smocks walk home in the small hours; the second stretches and yawns
  homeward: (X0) => routed(X0, X0.phone ? ["kielB"] : ["kielA", "kielB"], async (X, M) => {
    const { C, legs } = X, last = M[M.length - 1];
    return pass(X, M, [{ ...groupStop(legs, M.length, 30), action: () => safe(() => $(C.hold([[last.a, FF.yawn]], 1600))) }]);
  }),
  // the polonaise: a line of smocks, hands on the shoulders of the one ahead; it bobs in step at a stop
  polonaise: (X0) => routed(X0, ["kielA", "kielB", "kielC", "kielA", "kielB"].slice(0, X0.phone ? 3 : 5), async (X, M) => {
    const { C, run, legs } = X;
    M.slice(1).forEach((m) => { m.a.carry = FF.shuffle; });
    return pass(X, M, [{ ...groupStop(legs, M.length, 24), action: () => safe(async () => { M.forEach((m, i) => bob(run, m.a, [0, -3, 0], { duration: 500, iterations: 6, delay: i * 80 })); return $(C.wait(3000)); }) }], { gap: 24 });
  }),
  // the band goes from café to café; it plays, the door opens, the host claps and waves
  band: (X0) => routed(X0, X0.phone ? ["trompet", "trom"] : BAND, async (X, M) => {
    const { C, S, P, legs, run } = X, Cf = S.cafe, n = Math.min(P.flat ? 1 : P.cafes, X.phone ? 1 : 2, legs.length);
    const ks = n === 1 ? [Math.min(1, legs.length - 1)] : [0, legs.length - 1], stops = [];
    for (const [j, k] of ks.entries()) {
      const c = legs[k].c, d = run.decorate({ id: "cafe", zone: "centre-top", at: 0.5, w: Cf.w + 20, h: Cf.h, inset: 2, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
        data: { f: 0 }, draw: (box) => { box.el.innerHTML = (P.lit ? steadyGlowHtml(30, 10 + 6 * 2, 14 * 2, { opacity: 0.4 }) : "") + frameHtml(Cf, box.data.f + litOf(X, 5), 10, 0); } });
      X.decos.push(d);
      const door = (f) => setDecor(d, "f", f), cx = cxOf(d, midOf(legs[k])) + 7;
      stops.push({ ...lineAt(legs, k, cx, 34, M.length, 28), end: P.flat ? true : undefined, action: () => safe(async () => {
        const dir = Math.sign(cx - M[0].a.x) || 1, play = async () => {
          M.forEach((m) => notes(X, m.a, 3));
          if (P.snow && j === 0) { const t = M.find((m) => m.k === "tuba"); if (t) { const q = onActor(t.a, [6, 6]); puff(run, q.x, q.y, { n: 5, spread: 6, dy: -8 }); } }
          return $(C.hold(M.map((m) => [m.a, [MF.play, MF.play + 1], dir]), 2600, 420));
        };
        const ok = await doorStop(C, door, { at: { ajar: 1600, open: 2200 }, hold: play, gifts: 1, give: () => C.wait(1400), after: async () => {
          if (P.flat) { for (const m of M) await $(throughDoor(C, m.a, cx, false, { L: legs[k], step: 6 })); notes(X, { x: cx, y: legs[k].y, d: 1, w: 0, h: 20 }, 4, [0, 0]); return C.wait(1800); }
          if (P.cafes === 1) return $(C.hold(M.map((m) => [m.a, MF.low, dir]), 1600));
          return C.wait(900);
        } });
        return ok;
      }) });
    }
    return pass(X, M, stops, { formation: "line", beat: "all", gap: 28 });
  }, { room: 64 }),
};
// no card for a one-card scene: one figure of it strolls along the bottom of the screen
const STROLL = { line: "kielA", dress: "kielA", build: "bouwerA", hall: "kielA", key: "prins", float: "prins", carry: "kielC", burial: "kielB", farewell: "trompet", lantern: "kielB", herring: "burgerC" };
function stroll(X0) {
  const { run, side, P, key } = X0, k = key === "float" && !P.prince ? "kielA" : STROLL[key];
  return castPass(run, { side, legs: null }, async (C) => {
    const a = actor({ ...X0, C }, k);
    if (k === "prins") a.carry = PF.march;
    if (key === "key") diaryMark(X0.D, "key");
    if (key === "burial") diaryMark(X0.D, "buried");
    await C.stroll(a, side, 11000);
  });
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), D = diaryOf(run, "cvDate"), st = run.cv || (run.cv = { seq: 0, last: null, keep: {} }), seq = st.seq++, side = seq % 2 ? -1 : 1;
  const P = plan(ctx, D.st), key = sceneAt(P, seq), drop = () => { Object.values(st.keep).forEach((d) => propLive(d) && DECOR.retire(d)); st.keep = {}; };
  // a scene's decorations stand while it plays again on their card; another scene or card: they go
  if (key !== st.key) drop();
  st.key = key;
  const X0 = { run, S, ctx, P, D, key, side, s: side, look: LOOKS.of(ctx), phone: innerWidth < 600, decos: [] };
  if (!(await run.settle(1500))) return;
  try {
    if (ROUTED[key]) await ROUTED[key](X0);
    else {
      const cards = DECOR.forPass(run.owner), own = ownCard(run), [need, room] = NEED[key], w = key === "float" && X0.phone ? 220 : need;
      const card = (Object.keys(st.keep).length && cards.find((c) => c.el === st.last && c.width >= w)) || pickCard(cards, w, { room, own, avoid: st.last ? [st.last] : [] }) || pickCard(cards, w, { room, own });
      if (!card || (card.room != null ? card.room : card.top - KEEP.y) < room) { drop(); await stroll(X0); }
      else { if (card.el !== st.last) drop(); st.last = card.el; await SCENES[key]({ ...X0, card, keep: st.keep }); }
    }
    await run.sleep(1200);
  } finally {
    for (const d of X0.decos) if (d && !d.dead) DECOR.retire(d);
  }
}

defineSeason({
  id: "carnaval-nl",
  name: "Carnaval",
  aka: ["Vastelaovend"],
  since: "0.3.1",
  cultures: ["netherlands"],
  date: DATE.westernEaster(-49, 3),
  region: ["Limburg", "Noord-Brabant"],
  parts: { lead: { days: 2 }, after: { days: 1 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the prince", select: `[data-sf-actor="${PRINCE.name}"]` },
    decor: { name: "the town hall", id: "raadhuis", min: 1 },
  },
  internals: {
    ART, sprites, CV, FOLK, FF, DRESS, CAST, PRINS, ADJUDANT, PF, MUZ, MF, BAND, TRACTOR, WAGEN, WF, RAAD, CAFE, LIJN, KIEL_HANG, DOEK_HANG, KUIL, SMALL,
    DAYS, NEED, SCENES, ROUTED, STROLL, plan, sceneAt, lookFor, dayOf,
  },
});
} // end of the show's own code
}
