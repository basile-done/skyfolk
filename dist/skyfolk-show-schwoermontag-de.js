// Skyfolk 0.3.5, show file "schwoermontag-de": built from src/seasons/schwoermontag-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "schwoermontag-de";
export const helpers = ["diary","props","route","sea"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, PARTS, blankFirst, bob, boxesOf, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, fadeIn, fadeOut, fr, frameEl, frameHtml, grid, imgHtml, keepChoice, keepClear, lazyArt, line, out, pen, propSet, puff, px, rise, safe, seaOn, setFrame, steadyGlowHtml, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// schwoermontag-de: Schwörmontag, the second-to-last Monday of July (Ulm: the people look up at an empty oath balcony while a bell rings; in the afternoon the Nabada, rafts, a tub and a rubber boat drifting down the river along the bottom of the screen; before it a raft is built, after it pulled up and dried)
//
// The lord mayor is not drawn and not named: the balcony stays empty and the
// bell stands for the oath. The craft are plain (no theme, no satire, no
// writing, no flag). The raft building, the drying and the weather's changes
// are the show's own. No umbrellas: rain coats with hoods on land, a
// tarpaulin in a storm, when the river is empty.

// ---- art
const SM_PAL = {
  ...PAL,
  J: "#d9534f", L: "#3f6fb0", H: "#5a3b22", C: "#d9a520", T: "#e8d9a0",
  B: "#2f6fc4", D: "#1f4d8c", E: "#72a8ea", P: "#e9e1cc", Q: "#c9bda0", R: "#8d4a3a", G: "#4a3526",
  M: "#c9a24a", N: "#f0cf72", S: "#8a8f99", F: "#3f8f86", I: "#8fd0c4", K: "#2f6f74", O: "#f0a43c",
  X: "#263d5c", Y: "#4c6a93", Z: "#1d2e44", U: "#9aa6ae", V: "#c3ccd2", W: "#7b878f", z: "#54723f",
};
const PW = 20, PH = 22; // a figure's grid, facing right
// One figure. p: legs ("stand" | 0 1 2 3 | "kneel" | "sit"), arms [[x, y], [x, y]] (where the hands are), up (the head
// lifted), hood (up | down | none), coat, cap, hat, bare (bare feet), top (rows kept: a crew's upper body), bath,
// cord (a cord from both hands round what is in front), face ("front" | "back": a sitter turned to or from the screen).
function fig(p = {}) {
  const g = grid(PW, PH), [P, H] = pen(g);
  const sit = p.legs === "sit", kneel = p.legs === "kneel", d = sit ? 6 : kneel ? 4 : 0;
  const coat = p.coat, J = coat ? "C" : p.bath ? "s" : "J", L = "L";
  // legs
  if (kneel) {
    H(5, 9, 20, L); H(4, 9, 21, L); H(3, 4, 21, "k");
    for (let y = 17; y <= 18; y++) H(8, 12, y, L);
    H(11, 13, 18, L); H(12, 13, 19, "s"); H(12, 13, 20, "s"); H(12, 14, 21, "k");
  } else if (sit) {
    H(7, 11, 19, L); H(8, 12, 20, L); H(11, 13, 20, coat ? L : "s"); H(14, 16, 20, coat ? L : "s"); H(9, 16, 21, "s");
    if (coat) H(9, 14, 21, L);
    H(17, 18, 20, p.bare ? "s" : "k"); H(17, 18, 21, p.bare ? "s" : "k");
  } else if (p.legs === "pumpUp" || p.legs === "pumpDown") { // one foot on the pump
    const up = p.legs === "pumpUp" ? 16 : 18;
    for (let y = 14; y <= 20; y++) H(7, 8, y, y <= 16 || coat ? L : "s");
    H(7, 9, 21, "k");
    line(g, 10, 14, 14, up - 1, L); line(g, 11, 14, 15, up - 1, L); line(g, 14, up, 14, up + 1, coat ? L : "s"); line(g, 15, up, 15, up + 1, coat ? L : "s"); H(14, 17, up + 2, "k");
  } else {
    const [a, b] = [[-2, 2], [0, 0], [-1, 1], [0, 0]][typeof p.legs === "number" ? p.legs : 1];
    for (let y = 14; y <= 20; y++) {
      const k = (y - 14) / 6, ch = y <= 16 || coat ? L : "s", xa = Math.round(8 + a * k), xb = Math.round(10 + b * k);
      H(xa, xa + 1, y, ch); H(xb, xb + 1, y, ch);
    }
    H(8 + a, 10 + a, 21, p.bare ? "s" : "k"); H(10 + b, 12 + b, 21, p.bare ? "s" : "k");
  }
  if (p.face) { // the upper body from before or behind, one arm resting at the side (the other is the craft's)
    const front = p.face === "front", skin = p.bath && !coat;
    for (let y = 8; y <= 13; y++) H(7, 12, y, skin && y < 12 ? "s" : J === "s" ? "J" : J);
    H(9, 10, 7, "s");
    H(8, 11, 1, "H"); H(7, 12, 2, "H");
    if (front) { for (let y = 3; y <= 6; y++) { H(8, 11, y, "s"); P(7, y, "H"); P(12, y, "H"); } P(8, 4, "k"); P(11, 4, "k"); }
    else { for (let y = 3; y <= 5; y++) H(7, 12, y, "H"); H(8, 11, 6, "H"); }
    if (p.hat) { H(8, 11, 0, "T"); H(8, 11, 1, "T"); H(5, 14, 2, "T"); }
    if (p.cap) { H(8, 11, 0, "R"); H(7, 12, 1, "R"); H(7, 12, 2, "R"); }
    const ax = front ? 6 : 13;
    for (let y = 9; y <= 11; y++) P(ax, y, coat ? "C" : "s");
    P(ax, 12, "s");
    return out(g).slice(0, p.top || PH);
  }
  // torso
  for (let y = 8; y <= (coat && !kneel && !sit ? 16 : 13); y++) H(8, 11, y + d, J);
  if (p.bath && !coat) { H(8, 11, 12 + d, "J"); H(8, 11, 13 + d, "J"); }
  // head
  if (p.up) { // the face turned up: the chin out, the nose to the sky, the hair hanging back
    H(8, 10, 1 + d, "H"); H(7, 9, 2 + d, "H"); H(6, 8, 3 + d, "H"); H(6, 8, 4 + d, "H"); H(6, 8, 5 + d, "H"); H(7, 8, 6 + d, "H");
    H(11, 12, 1 + d, "s"); H(10, 13, 2 + d, "s"); H(9, 13, 3 + d, "s"); H(9, 12, 4 + d, "s"); H(9, 12, 5 + d, "s"); H(9, 11, 6 + d, "s"); H(9, 10, 7 + d, "s");
    P(13, 1 + d, "s"); P(11, 2 + d, "k");
  } else {
    H(8, 11, 1 + d, "H"); H(7, 11, 2 + d, "H"); H(7, 8, 3 + d, "H"); H(7, 8, 4 + d, "H");
    H(9, 12, 3 + d, "s"); H(9, 12, 4 + d, "s"); H(8, 12, 5 + d, "s"); H(9, 11, 6 + d, "s"); H(9, 10, 7 + d, "s");
    P(11, 4 + d, "k"); P(13, 4 + d, "s");
  }
  if (p.hat) { H(8, 11, 0 + d, "T"); H(8, 11, 1 + d, "T"); H(5, 14, 2 + d, "T"); }
  if (p.cap) { H(8, 11, 0 + d, "R"); H(7, 12, 1 + d, "R"); H(11, 14, 2 + d, "R"); }
  if (p.hood === "up") { H(8, 11, 0 + d, "C"); H(7, 12, 1 + d, "C"); H(6, 9, 2 + d, "C"); H(10, 12, 2 + d, "C"); for (let y = 3; y <= 7; y++) H(6, 8, y + d, "C"); P(9, 7 + d, "C"); if (!p.up) P(12, 3 + d, "C"); }
  if (p.hood === "down") { H(5, 8, 8 + d, "C"); H(5, 7, 9 + d, "C"); H(6, 7, 7 + d, "C"); }
  // arms: a sleeve from the shoulder, a bare forearm unless in a coat, the hand
  (p.arms || [[9, 14], [11, 14]]).forEach(([hx, hy]) => {
    const sx = 9, sy = 9 + d, y = hy + d, mx = Math.round((sx + hx) / 2), my = Math.round((sy + y) / 2);
    line(g, sx, sy, mx, my, coat ? "C" : p.bath ? "s" : "J");
    line(g, mx, my, hx, y, coat ? "C" : "s");
    P(hx, y, "s"); P(hx + 1, y, "s");
  });
  if (p.cord) { // a loop from the upper hand, round the end of what lies before him, to the lower hand
    const [[ax, ay], [bx, by]] = [...p.arms].sort((a, b) => a[1] - b[1]);
    line(g, ax + 2, ay + d, 19, 12, "T"); for (let y = 12; y <= 19; y++) P(19, y, "T"); line(g, 19, 19, bx + 1, by + d + 1, "T");
  }
  const rows = out(g);
  return p.top ? rows.slice(0, p.top) : rows;
}
// The poses every land figure has (the index is the frame).
const DOWN = [[8, 14], [11, 14]];
const POSES = [
  { legs: 0 }, { legs: 1 }, { legs: 2 }, { legs: 3 }, { legs: 1 }, // 0-3 walk, 4 stand
  { legs: 0, arms: [[14, 12], [15, 12]] }, { legs: 2, arms: [[14, 12], [15, 12]] }, // 5 6 carrying
  { legs: 0, arms: [[13, 11], [10, 13]] }, { legs: 2, arms: [[13, 11], [10, 13]] }, // 7 8 on the shoulder
  { up: true }, // 9 looking up
  { up: true, arms: [[14, 3], [10, 13]] }, // 10 a hand to the head, the hood or the cap
  { up: true, arms: [[10, 13], [13, 12]] }, // 11 looking up, something in the hand
  { arms: [[14, 3], [3, 4]] }, { arms: [[15, 6], [4, 2]] }, // 12 13 waving with both arms
  { legs: "kneel", arms: [[14, 11], [15, 12]] }, { legs: "kneel", arms: [[15, 9], [14, 13]] }, // 14 15 tying
  { legs: "kneel", arms: [[15, 9], [16, 9]] }, // 16 taking, giving
  { legs: "kneel", arms: [[13, 4], [14, 13]] }, { legs: "kneel", arms: [[9, 12], [15, 9]] }, // 17 18 the fist up, down
  { legs: 0, arms: [[14, 11], [13, 12]] }, { legs: 2, arms: [[14, 11], [13, 12]] }, // 19 20 hauling a rope
  { arms: [[15, 10], [3, 11]] }, // 21 shaking
  { legs: 1, arms: [[13, 2], [14, 3]] }, // 22 reaching up to a line
  { legs: "sit", arms: [[12, 12], [13, 13]] }, { legs: "sit", arms: [[14, 4], [4, 4]] }, // 23 24 sitting, arms up
  { arms: [[3, 6], [12, 12]] }, { arms: [[16, 5], [8, 13]] }, // 25 26 throwing
  { up: true, legs: "sit", arms: [[14, -2], [4, -2]] }, // 27 sitting, holding the tarpaulin up
  { legs: "pumpUp", arms: [[13, 12], [6, 13]] }, { legs: "pumpDown", arms: [[13, 12], [6, 13]] }, // 28 29 pumping
  { legs: "kneel", arms: [[14, 11], [15, 12]], cord: true }, { legs: "kneel", arms: [[15, 9], [14, 13]], cord: true }, // 30 31 tying a cord
];
const F = { walk: 0, stand: 4, carry: 5, shoulder: 7, look: 9, head: 10, holds: 11, waveA: 12, waveB: 13, tieA: 14, tieB: 15, take: 16, fistUp: 17, fistDown: 18, haul: 19, shake: 21, hang: 22, sit: 23, sitUp: 24, wind: 25, throw: 26, tarp: 27, pumpUp: 28, pumpDown: 29, cordA: 30, cordB: 31 };
const CLOTHES = [
  { J: "#d9534f", L: "#3f6fb0", H: "#5a3b22" }, { J: "#4f9a58", L: "#8a6a45", H: "#2e2018" }, { J: "#e08a2c", L: "#51606f", H: "#c9973f" },
  { J: "#7a5fb0", L: "#3b4a5c", H: "#7a3f22" }, { J: "#e6e2d6", L: "#2f4f7a", H: "#3a2a1c" }, { J: "#c94f86", L: "#6b7785", H: "#a86b30" },
];
const COATS = ["#e0b020", "#3f7ab8", "#c4573f", "#4d8a5a", "#8a63a8", "#d97b2a"];
// The dressing of one figure for the weather: "" summer, "Coat" a rain coat with the hood up, "Down" the hood pushed
// back, "Warm" a coat and a cap (snow, frost).
const DRESS = { "": {}, Coat: { coat: true, hood: "up" }, Down: { coat: true, hood: "down" }, Warm: { coat: true, cap: true }, Cap: { cap: true }, Bare: { bare: true } };
const colours = (i) => ({ ...CLOTHES[i], C: COATS[i] });
const sheet = (i, v) => { const c = colours(i); return { frames: POSES.map((p) => fig({ ...p, ...DRESS[v] })), pal: { ...SM_PAL, ...c } }; };
const PEOPLE = Object.fromEntries([0, 1, 2, 3, 4, 5].flatMap((i) => ["", "Coat", "Down", "Warm"].map((v) => [`p${i}${v}`, sheet(i, v)])));
PEOPLE.p2Bare = sheet(2, "Bare"); PEOPLE.p2BareCoat = { frames: POSES.map((p) => fig({ ...p, coat: true, hood: "up", bare: true })), pal: { ...SM_PAL, ...colours(2) } };
// A crew's upper body (14 rows): 0 sitting, 1 2 waving, 3 4 paddling with a hand, 5 6 splashing with cupped hands,
// 7 reaching down, 8 holding out, 9 at the horn, 10 11 at the drum,
// 12 13 seen from the front and from behind, 14 sitting with the arm left to the paddling sprite (below).
const CREW_ARMS = [
  [[11, 13], [13, 12]], [[14, 2], [3, 3]], [[16, 5], [4, 1]], [[15, 13], [10, 12]], [[13, 10], [10, 12]],
  [[15, 12], [14, 13]], [[17, 6], [16, 7]], [[17, 13], [16, 12]], [[17, 8], [10, 12]], [[14, 6], [17, 6]], [[15, 1], [14, 4]], [[15, 4], [14, 1]],
];
const crewSheet = (i, o) => ({ frames: [...CREW_ARMS.map((arms) => fig({ arms, top: 14, ...o })), ...["front", "back"].map((face) => fig({ face, top: 14, ...o })), fig({ arms: [], top: 14, ...o })], pal: { ...SM_PAL, ...colours(i) } });
const CREW_KINDS = { "": {}, Bath: { bath: true }, Hat: { hat: true }, Coat: { coat: true }, Warm: { coat: true, cap: true } };
const CREW = Object.fromEntries([0, 1, 2, 3, 4, 5].flatMap((i) => Object.entries(CREW_KINDS).map(([v, o]) => [`c${i}${v}`, crewSheet(i, o)])));
// A crew member out of the seat (jumping, climbing back): the whole figure with its legs, arms up.
const LEAP = Object.fromEntries([0, 1, 2, 3, 4, 5].flatMap((i) => Object.entries(CREW_KINDS).map(([v, o]) => [`l${i}${v}`, { frames: [fig({ arms: CREW_ARMS[1], bare: !o.coat, ...o })], pal: { ...SM_PAL, ...colours(i) } }])));
// The tub sailor's paddling arm, on a grid over the whole craft: from the shoulder above the rim, bent at the elbow,
// down outside the hull to a small hand in the water. Eight frames: the tub's four sides, two points of the stroke.
// The outline stays open at the shoulder, so the arm grows out of the body.
function oarRows(side, stroke, ch) {
  const end = side % 2 === 1, sx = end ? 16 : 13, [ex, ey] = end ? [20, 20] : [18, 19], [hx, hy] = (end ? [[22, 27], [20, 28]] : [[22, 27], [17, 28]])[stroke];
  const g = grid(26, 31), [P, H] = pen(g);
  line(g, sx, 19, ex, ey, ch); line(g, ex, ey, hx, hy, ch); H(hx, hx + 1, hy, "s"); H(hx, hx + 1, hy + 1, "s");
  const on = (x, y) => !!g[y] && g[y][x] !== undefined && g[y][x] !== "." && g[y][x] !== "k";
  for (let y = 0; y < 31; y++) for (let x = 0; x < 26; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1)) && !(x <= sx + 1 && y <= 19)) P(x, y, "k");
  return side < 2 ? out(g) : out(g.map((r) => Array.from(r, (_, x) => r[27 - x] || ".")));
}
const oarSheet = (ch) => ({ frames: [0, 1, 2, 3].flatMap((v) => [0, 1].map((k) => oarRows(v, k, ch))), pal: { ...SM_PAL, ...colours(2) }, ring: false });
// src drawn onto grid g in place ('.' is clear).
const put = (g, src, dx, dy) => src.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + dy, ch); }));
// A swimmer's head and shoulders in the water, two frames.
const swimRows = (f) => {
  const g = grid(PW, 11), [, H] = pen(g);
  put(g, fig({ top: 8, bath: true, arms: [[8, 9], [9, 9]] }), -1, f);
  H(3 - f, 17 + f, 9, "I"); H(2 + f, 6, 10, "n"); H(13, 17 - f, 10, "n");
  return out(g);
};
const SWIM = Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`s${i}`, { frames: [swimRows(0), swimRows(1)], pal: { ...SM_PAL, ...colours(i) } }]));
// A child on a grown-up's shoulders: 0 looking up, 1 pointing up, 2 3 walking, 4 turned to each other.
function shoulders(k, v) {
  const d = DRESS[v], g = grid(PW, 34), legs = k === 2 ? 0 : k === 3 ? 2 : 1, up = k < 2;
  const kid = fig({ ...d, up, arms: k === 1 ? [[11, 12], [17, 1]] : [[11, 12], [12, 12]], top: 14 });
  const big = fig({ ...d, legs, up, arms: [[13, 9], [12, 10]] });
  put(g, big, 0, 12);
  // the child on the shoulders: its head and body, its legs down in front
  put(g, kid, 0, 0);
  const [P, H] = pen(g);
  H(8, 12, 13, "L"); H(11, 13, 14, "L"); H(12, 13, 15, "L"); H(12, 13, 16, "s"); H(12, 13, 17, "s"); H(12, 13, 18, "s"); H(12, 14, 19, "k");
  return out(g);
}
const CARRIER = Object.fromEntries(["", "Coat", "Warm"].map((v) => [`kid${v}`, { frames: [0, 1, 2, 3, 4].map((k) => shoulders(k, v)), pal: { ...SM_PAL, ...colours(1), J: "#4f9a58" } }]));

// ---- the raft and the things
// The barrel raft: n barrels (of 4) under m planks (of 6), r: rope lashings, tw: the towel over it, narrow: half of it.
function raftRows(n, m, r, tw, narrow) {
  const W = narrow ? 24 : 46, g = grid(W, 12), [P, H, V] = pen(g), nb = narrow ? 2 : 4, np = narrow ? 3 : 6;
  const have = narrow ? Math.ceil(n / 2) : n, deck = narrow ? Math.ceil(m / 2) : m;
  for (let i = 0; i < have; i++) {
    const x = 2 + i * 11;
    for (let y = 4; y <= 11; y++) H(x + (y === 4 || y === 11 ? 1 : 0), x + 7 - (y === 4 || y === 11 ? 1 : 0), y, "B");
    H(x, x + 7, 6, "D"); H(x, x + 7, 9, "D"); V(x + 2, 4, 5, "E");
  }
  for (let i = 0; i < Math.min(np, deck); i++) { const x = i * 7 + 1; H(x, x + 6, 2, "l"); H(x, x + 6, 3, "b"); P(x + 6, 2, "b"); P(x + 1, 2, "a"); }
  if (r) for (let i = 0; i < nb; i++) if (i < have) { const x = 2 + i * 11; V(x + 4, 1, 11, "T"); P(x + 5, 3, "T"); }
  if (tw) { for (let y = 1; y <= 8; y++) H(narrow ? 6 : 14, narrow ? 17 : 29, y, y % 3 === 0 ? "n" : "r"); H(narrow ? 6 : 14, narrow ? 8 : 16, 9, "r"); H(narrow ? 15 : 27, narrow ? 17 : 29, 9, "r"); }
  return out(g);
}
const RAFT_KEY = (n, m, r, t) => `${n}.${m}.${r ? 1 : 0}.${t ? 1 : 0}`;
const RAFTS = [[2, 3, 0, 0], [2, 4, 0, 0], [3, 4, 0, 0], [3, 5, 0, 0], [4, 5, 0, 0], [4, 5, 1, 0], [4, 6, 1, 0], [4, 6, 1, 1]];
const raftSheet = (narrow) => RAFTS.map(([n, m, r, t]) => raftRows(n, m, r, t, narrow));
const raftFrame = (n, m, r, t) => Math.max(0, RAFTS.findIndex((q) => RAFT_KEY(...q) === RAFT_KEY(n, m, r, t)));
// The tub going round: 0 side on, its tap to the right, 1 end on from the tap's end, 2 side on, the tap to the left,
// 3 end on from the other end.
const tubRows = (k) => {
  const g = grid(26, 11), [P, H, V] = pen(g), end = k % 2 === 1, l = end ? 8 : 1, r = end ? 19 : 24;
  H(l, r, 1, "n"); H(l, r, 2, "w");
  for (let y = 3; y <= 8; y++) H(l + 1 + Math.max(0, y - 5), r - 1 - Math.max(0, y - 5), y, "n");
  H(end ? 11 : 6, end ? 16 : 19, 9, "w"); V(end ? 10 : 3, 9, 10, "M"); V(end ? 17 : 22, 9, 10, "M"); H(l + 3, r - 3, 7, "w");
  if (k === 0) { V(23, 0, 2, "S"); H(21, 23, 0, "S"); }
  if (k === 1) { V(13, 0, 3, "S"); V(14, 0, 3, "S"); H(12, 15, 0, "S"); }
  if (k === 2) { V(2, 0, 2, "S"); H(2, 4, 0, "S"); }
  return out(g);
};
const boatRows = () => {
  const g = grid(36, 9), [, H] = pen(g);
  H(3, 32, 1, "y"); H(1, 34, 2, "y"); H(0, 35, 3, "y"); H(0, 35, 4, "y"); H(1, 34, 5, "O"); H(2, 33, 6, "O"); H(4, 31, 7, "O"); H(5, 30, 4, "G"); H(3, 8, 2, "n");
  return out(g);
};
const bandRows = () => {
  const g = grid(62, 12);
  put(g, raftRows(4, 6, true, false, false), 0, 0);
  put(g, raftRows(4, 6, true, false, false), 16, 0);
  return out(g);
};
const ring = (w, h) => {
  const g = grid(12, 11), cx = 5.5, cy = 10 - h / 2;
  for (let y = 0; y < 11; y++) for (let x = 0; x < 12; x++) {
    const d = ((x - cx) / (w / 2)) ** 2 + ((y - cy) / (h / 2)) ** 2, ang = Math.atan2(y - cy, x - cx);
    if (d <= 1.05 && d > (h < 4 ? -1 : 0.18)) px(g, x, y, Math.floor((ang + Math.PI) / (Math.PI / 4)) % 2 ? "r" : "n");
  }
  return out(g);
};
const pumpRows = (down) => { const g = grid(14, 7), [P, H, V] = pen(g); H(2, 9, 6, "S"); H(3, 8, down ? 5 : 2, "r"); V(4, down ? 5 : 3, 5, "k"); V(7, down ? 5 : 3, 5, "k"); H(9, 13, 5, "k"); P(13, 4, "k"); return out(g); };
const rowsOf = (w, h, draw) => { const g = grid(w, h); draw(g, ...pen(g)); return out(g); };
const plank = rowsOf(16, 3, (g, P, H) => { H(0, 15, 0, "l"); H(0, 15, 1, "b"); H(0, 15, 2, "b"); P(2, 1, "a"); P(13, 1, "a"); });
const barrel = rowsOf(10, 9, (g, P, H, V) => { for (let y = 0; y < 9; y++) H(y === 0 || y === 8 ? 1 : 0, y === 0 || y === 8 ? 8 : 9, y, "B"); V(2, 1, 7, "D"); V(7, 1, 7, "D"); H(3, 4, 1, "E"); });
const coil = rowsOf(9, 8, (g, P, H, V) => { H(2, 6, 0, "T"); H(1, 7, 1, "M"); V(0, 2, 5, "T"); V(8, 2, 5, "T"); V(1, 2, 5, "M"); V(7, 2, 5, "M"); H(1, 7, 6, "T"); H(2, 6, 7, "M"); });
const paddle = rowsOf(15, 13, (g, P, H) => { line(g, 4, 3, 14, 11, "l"); line(g, 4, 4, 14, 12, "a"); for (let y = 0; y < 6; y++) H(y === 0 || y === 5 ? 1 : 0, y === 0 ? 3 : y === 5 ? 5 : 5, y, "b"); });
const towel = rowsOf(10, 12, (g, P, H) => { for (let y = 0; y < 12; y++) H(0, 9, y, y % 4 < 2 ? "r" : "n"); });
const towelRolled = rowsOf(8, 5, (g, P, H) => { for (let y = 0; y < 5; y++) H(0, 7, y, y % 2 ? "n" : "r"); });
const lamp = rowsOf(9, 26, (g, P, H, V) => { V(4, 7, 25, "G"); H(1, 7, 25, "G"); H(2, 6, 0, "G"); H(1, 7, 1, "G"); for (let y = 2; y <= 6; y++) H(2, 6, y, "N"); V(2, 2, 6, "G"); V(6, 2, 6, "G"); });
const lineRows = (hung) => rowsOf(30, 32, (g, P, H, V) => {
  V(1, 2, 31, "a"); V(28, 2, 31, "a"); H(1, 28, 4, "S");
  if (hung) for (let y = 4; y <= 18; y++) H(9, 20, y, y % 4 < 2 ? "r" : "n");
});
const bellRows = (k) => rowsOf(13, 12, (g, P, H) => {
  const s = [0, -2, 2][k];
  H(5, 7, 0, "G"); P(6, 1, "G");
  for (let y = 2; y <= 8; y++) { const w = y < 4 ? 2 : y < 8 ? 3 : 4, x = 6 + Math.round((s * (y - 1)) / 7); H(x - w, x + w, y, "M"); P(x - w + 1, y, "N"); }
  P(6 + s * 2 - (s ? Math.sign(s) * 2 : 0), 10, "k"); P(6 + s * 2 - (s ? Math.sign(s) * 2 : 0), 9, "k");
});
// The house front: a pale front, the bell in its opening, the balcony at first-floor height, its door shut behind it.
const HW = 40, HH = 62;
function houseRows(narrow) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  for (let y = 0; y < 5; y++) H(5 - y, HW - 6 + y, y, "R");
  H(0, HW - 1, 5, "G");
  for (let y = 6; y < HH; y++) H(1, HW - 2, y, "P");
  V(1, 6, HH - 1, "Q"); V(HW - 2, 6, HH - 1, "Q"); H(1, HW - 2, HH - 1, "Q"); H(1, HW - 2, HH - 2, "Q");
  for (let y = 7; y <= 20; y++) H(y < 9 ? 15 : 13, y < 9 ? 24 : 26, y, "G"); // the bell's opening
  for (let y = 23; y <= 37; y++) H(14, 25, y, "a"); V(19, 24, 37, "k"); V(20, 24, 37, "k"); P(17, 31, "M"); P(22, 31, "M"); H(13, 26, 22, "Q");
  for (const x of [4, 30]) { for (let y = 25; y <= 33; y++) H(x, x + 5, y, "u"); V(x + 2, 25, 33, "Q"); H(x, x + 5, 29, "Q"); H(x - 1, x + 6, 34, "Q"); }
  H(9, 30, 33, "G"); H(9, 30, 34, "Q"); for (let x = 9; x <= 30; x += 3) V(x, 34, 38, "G"); H(8, 31, 39, "Q"); H(8, 31, 40, "G"); // the balcony's rail and floor
  for (let y = 46; y < HH - 2; y++) H(16, 23, y, "a"); H(17, 22, 45, "a"); P(22, 54, "M");
  for (const x of [5, 29]) { for (let y = 47; y <= 54; y++) H(x, x + 5, y, "u"); V(x + 2, 47, 54, "Q"); H(x - 1, x + 6, 55, "Q"); }
  const rows = out(g);
  return narrow ? rows.map((r) => r.slice(0, 29)) : rows;
}
const marks = rowsOf(8, 11, (g, P, H) => { [[0, 4], [1, 5], [0, 6], [3, 2], [4, 3], [5, 4], [5, 5], [5, 6], [4, 7], [3, 8]].forEach(([x, y]) => H(x, x + 1, y, "M")); });
const tarpRows = (w) => rowsOf(w, 8, (g, P, H) => { H(3, w - 4, 0, "U"); H(1, w - 2, 1, "V"); H(0, w - 1, 2, "U"); H(0, w - 1, 3, "U"); for (let x = 1; x < w - 1; x += 6) { H(x, x + 2, 4, "W"); P(x + 1, 5, "W"); } });
const sun = rowsOf(8, 3, (g, P, H) => { H(2, 5, 0, "R"); H(1, 6, 1, "R"); H(4, 7, 2, "R"); });
const drip = rowsOf(10, 8, (g, P) => { [[1, 0], [1, 1], [8, 2], [8, 3], [4, 5], [4, 6]].forEach(([x, y]) => P(x, y, "v")); });
const drips = [drip, rowsOf(10, 8, (g, P) => { [[1, 3], [1, 4], [8, 5], [8, 6], [4, 0], [4, 1]].forEach(([x, y]) => P(x, y, "v")); })];
// The river's tile, one ripple per 32 px of art; light ripples on a darker band.
const water = (top, body, light, dark) => ({ frames: [rowsOf(32, 22, (g, P, H) => {
  for (let y = 2; y < 22; y++) H(0, 31, y, y < 4 ? top : body);
  H(2, 9, 1, top); H(17, 25, 1, top); H(3, 7, 2, light); H(18, 23, 2, light);
  H(12, 18, 7, light); H(26, 31, 10, light); H(0, 1, 10, light); H(6, 12, 14, light); H(19, 25, 17, light);
  H(20, 27, 6, dark); H(1, 8, 12, dark); H(13, 20, 19, dark);
})], pal: SM_PAL, ring: false });
const wake = rowsOf(62, 3, (g, P, H) => { H(2, 59, 1, "F"); H(0, 61, 2, "F"); for (let x = 1; x < 60; x += 7) H(x, x + 3, 0, "I"); });
const art = (frames, o) => ({ frames, pal: SM_PAL, ...o });
const ART = {
  ...PEOPLE, ...CREW, ...LEAP, ...SWIM, ...CARRIER,
  oarBare: oarSheet("s"), oarCoat: oarSheet("C"),
  raft: art(raftSheet(false)), half: art(raftSheet(true)), tub: art([0, 1, 2, 3].map(tubRows)), boat: art([boatRows()]), band: art([bandRows()]),
  ring: art([ring(10, 3), ring(10, 6), ring(11, 10)]), pump: art([pumpRows(false), pumpRows(true)]),
  plank: art([plank]), barrel: art([barrel]), coil: art([coil]), paddle: art([paddle]), towel: art([towel]), roll: art([towelRolled]),
  lamp: art([lamp]), line: art([lineRows(false), lineRows(true)]), bell: art([0, 1, 2].map(bellRows), { ring: false }),
  house: art([houseRows(false)]), halfHouse: art([houseRows(true)]), marks: art([marks]), tarp: art([tarpRows(56)]), cap: art([sun]), drips: art(drips, { ring: false }),
  waves: water("I", "F", "I", "K"), wavesNight: water("Y", "X", "Y", "Z"), wavesFog: water("V", "U", "V", "W"),
  wake: art([wake], { ring: false }),
  horn: art([rowsOf(13, 9, (g, P, H, V) => { H(0, 8, 4, "M"); H(2, 6, 6, "M"); V(2, 4, 6, "M"); V(6, 4, 6, "M"); for (let y = 1; y <= 7; y++) H(8 + (y > 2 && y < 6 ? 0 : 2), 11, y, "N"); V(12, 0, 8, "M"); P(3, 3, "N"); P(5, 3, "N"); })]),
  drum: art([rowsOf(11, 10, (g, P, H, V) => { for (let y = 1; y < 9; y++) H(0, 10, y, "r"); H(0, 10, 1, "n"); H(0, 10, 8, "n"); for (let x = 1; x < 10; x += 4) { P(x, 3, "n"); P(x + 1, 5, "n"); P(x, 7, "n"); } })]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const SCENES = ["build", "ready", "square", "nabada", "ashore", "dry"];
function plan(ctx) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain", snow = f === "snow" || ctx.band === "freezing";
  const t = ctx.temperature, known = Number.isFinite(t);
  const cold = !snow && (known ? t < 14 : ctx.band === "cold");
  const hot = !storm && !snow && (known ? t >= 28 : ctx.band === "hot");
  return {
    scene: SCENES[cell(ctx)],
    storm, rain, snow, cold, hot, fog: f === "fog", wind: windOf(ctx) >= 2,
    river: !storm, // whether craft are on the water
    coat: snow ? "Warm" : rain || storm ? "Coat" : "",
    crew: snow ? "Warm" : cold ? "Coat" : "",
  };
}
// The raft in the small hours, by the parts fitted: a plank, a barrel, a plank, a barrel; then rope.
const PARTS = ["plank", "barrel", "plank", "barrel"];
const partsAt = (n) => ({ barrels: 2 + Math.floor(Math.min(4, n) / 2), planks: 3 + Math.ceil(Math.min(4, n) / 2) });

// ---- the stage
const cardsOf = (run) => DECOR.forPass(run.owner);
const feet = (c) => c.top - (c.cap ? 2 : 0);
// A card for a scene: at least minW wide with room px above it, one with an empty spot above first, the same as before.
function stageCard(run, key, minW, room, w) {
  const st = run.sm || (run.sm = { keep: {} });
  const set = st.keep[key] || (st.keep[key] = new Set());
  const fit = (c) => c.width >= minW && c.room >= room && c.top <= innerHeight - 40;
  const cards = cardsOf(run).filter(fit);
  if (!cards.length) return null;
  const low = key === "raft" ? blankFirst(byTop(cards), { w, up: room - 6 }) : blankFirst(upperCards(cards, minW, 0.9), { w, up: room - 6 });
  return keepChoice(low.length ? low : cards, set, 1, fit, { w, up: room - 6 })[0] || null;
}
// A decoration on one card, made once in a window and kept: html(x0, h) draws it from data.
function prop(run, id, card, h, html, data = {}) {
  const st = run.sm, had = st[id];
  if (had && !had.dead && had.data.el === card.el) { Object.assign(had.data, data); DECOR.redraw(had); return had; }
  const d = run.decorate({
    id, zone: "top", h, inset: 0, sink: 2, data: { el: card.el, ...data },
    pick: (cs, k) => cs.filter((c) => c.el === k.data.el),
    draw: (box) => { box.el.innerHTML = html(box, box.data); },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return (st[id] = d);
}
// Scenery of one scene that must not stay when the next scene is another.
function clearProps(run, keep) {
  const st = run.sm;
  for (const id of ["sm-house", "sm-raft", "sm-line", "sm-pool", "sm-pump", "sm-ring", "sm-beached"]) {
    const d = st[id];
    if (d && !d.dead && !keep.includes(id)) { st[id] = null; DECOR.retire(d); }
  }
}
// the bystanders' name, written out for the self-test's conformance check
const WATCHER = { name: "bystander" };
function actor(X, name, i, v, x, y, dir, o = {}) {
  const { C, run, S, look } = X, a = C.actor(S[`p${i}${v}`] || S[`p${i}`], name, { speed: o.speed || 55, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, mouth: [6, 14] });
    if (o.dress) o.dress(el);
  } });
  a.i = i;
  C.place(a, x, y, dir);
  C.pose(a, F.stand, dir);
  if (o.fade !== false) { a.el.style.opacity = "0"; C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 350); }
  return a;
}
const gone = (X, a, ms = 350) => X.C.move(a.el, [{ opacity: +getComputedStyle(a.el).opacity }, { opacity: 0 }], ms);
// Walk to x and stand in frame f.
async function walkTo(X, a, x, f = F.stand, dir = x < a.x ? -1 : 1) {
  await $(X.C.walk(a, X.L, x));
  X.C.pose(a, f, dir);
  return true;
}
// A thing held in the hands of a figure facing its way: worn where the hands are (art px of the figure's grid).
const HANDS = { carry: [16, 12], shoulder: [12, 6], holds: [14, 12], take: [17, 13] };
function hold(X, a, sp, at = "carry", dy = 0, f = 0) {
  const [hx, hy] = HANDS[at];
  return wearFrame(a.el, sp, (hx + 1) * 2 - sp.w / 2, (hy + 1) * 2 - sp.h / 2 + dy, at === "shoulder" ? "load" : "held", f);
}
const puffAt = (X, x, y, colour = "#eef7fa", n = 6) => puff(X.run, x, y, { n, spread: 22, colour, fixed: !X.L });

// ---- the raft on its card
function raftHtml(box, d) {
  const S = sprites(), x = d.x, sp = S[d.narrow ? "half" : "raft"], lp = S.lamp;
  let html = "";
  if (d.lamp) {
    const lx = x - lp.w - 2;
    html += steadyGlowHtml(46, lx + lp.w / 2, box.h - lp.h + 10, { opacity: 0.9 });
    html += imgHtml(lp, lx, box.h - lp.h, { attrs: 'data-lamp="1"' });
  }
  html += `<div data-raft="${d.key}" data-fitted="${d.fitted}" data-towel="${d.towel ? 1 : 0}" style="position:absolute;left:${Math.round(x)}px;top:${box.h - sp.h}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, d.f, 0, 0)}</div>`;
  (d.cords || []).forEach((c) => { // the cords tied so far, round the deck
    html += `<div data-cord="1" style="position:absolute;left:${Math.round(x + c)}px;top:${box.h - sp.h + 2}px;width:3px;height:10px;background:${SM_PAL.T};box-shadow:0 0 0 1px ${SM_PAL.k}"></div>`;
  });
  return html;
}
const raftData = (narrow, x, n, m, r, t, lamp, fitted, cords = []) => ({ narrow, x, f: raftFrame(n, m, r, t), key: `${n}-${m}-${r ? "rope" : "loose"}`, towel: !!t, lamp, fitted, cords });
// Where the builder ties while n parts are in: by the raft's end, one place for each length it has had (px from its left).
const lashes = (narrow, n) => [...new Set(Array.from({ length: n + 1 }, (_, i) => raftEnd(narrow, partsAt(i)) - 11))];
const raftW = (narrow) => (narrow ? 52 : 96);
// How far the deck or the barrels reach, and the middle of the last plank or barrel (px from the raft's left).
const halves = (narrow, at) => (narrow ? { barrels: Math.ceil(at.barrels / 2), planks: Math.ceil(at.planks / 2) } : at);
const raftEnd = (narrow, at) => { const h = halves(narrow, at); return 2 * Math.max(h.planks * 7 + 1, h.barrels * 11 - 1); };
const slotAt = (narrow, at, kind) => { const h = halves(narrow, at); return kind === "plank" ? h.planks * 14 - 5 : kind === "barrel" ? h.barrels * 22 - 10 : raftEnd(narrow, at) - 12; };
// The raft's card: → { card, narrow, x0 (the raft's left, px on the screen) }.
function raftStage(run) {
  const card = stageCard(run, "raft", 220, 56, 200) || stageCard(run, "raft", 170, 56, 160);
  if (!card) return null;
  const narrow = card.width < 240;
  const x0 = card.l + Math.max(26, Math.min(Math.round(card.width * 0.14), 60));
  return { card, narrow, x0 };
}

// ---- small hours: a part comes, is fitted, and stays
async function build(X, T) {
  const { C, run, S, P } = X, { card, narrow, x0 } = T, y = feet(card), D = X.D;
  const n = D.st.fitted || 0, step = D.st.steps || 0, rope = !!D.st.rope;
  const kind = n < 4 ? PARTS[n] : "coil", at = partsAt(n), rw = raftW(narrow);
  const d = prop(run, "sm-raft", card, 58, raftHtml, raftData(narrow, x0 - card.l, at.barrels, at.planks, rope, false, true, n, rope ? [] : lashes(narrow, n)));
  // he kneels with his hands on the raft's edge; to lay a part he shuffles back until it is over its place
  const after = partsAt(n + 1), slotX = x0 + slotAt(narrow, kind === "coil" ? at : after, kind);
  const bx = x0 + raftEnd(narrow, at) + 8, lay = slotX + 16, px = lay + 34, far = Math.min(card.r - 14, lay + 130);
  const who = actor(X, "builder", narrow ? 3 : 0, P.coat, bx, y, -1);
  C.cycle(who, F.cordA, 2, 700, -1);
  if (!narrow || far - bx > 50) await $(C.wait(1500));
  const carrier = actor(X, "passer", 1, P.coat, far, y, -1, { speed: 60 });
  carrier.carry = F.carry;
  let load = hold(X, carrier, S[kind]);
  await $(C.walk(carrier, X.L, px));
  C.pose(carrier, F.carry, -1);
  C.pose(who, F.take, 1); // turns to take it
  await $(C.wait(700));
  load.remove();
  load = hold(X, who, S[kind], "take");
  C.pose(carrier, F.stand, -1);
  await $(C.wait(700));
  C.pose(who, F.take, -1);
  await $(C.wait(600));
  // carried to its place and laid there, on the deck (a barrel under it)
  C.pose(who, F.take, -1);
  await $(C.move(who.el, [C.at(who, bx, y), C.at(who, lay, y)], 450));
  who.x = lay;
  const sp = S[kind], thing = C.actor(sp, "part"), from = [lay - 16, y - 16 + sp.h / 2];
  const slot = [slotX, kind === "plank" ? y - 16 : kind === "barrel" ? y - 1 : y - 12];
  C.place(thing, from[0], from[1], 1);
  load.remove();
  C.pose(who, F.tieB, -1);
  await $(C.move(thing.el, [C.at(thing, from[0], from[1]), C.at(thing, slot[0], slot[1])], 600, "ease-in-out"));
  if (kind !== "coil") {
    diaryMark(D, "fitted", n + 1);
    propSet(run, d, raftData(narrow, x0 - card.l, after.barrels, after.planks, rope, false, true, n + 1, rope ? [] : lashes(narrow, n + 1)), false);
    await $(C.wait(150));
    await $(gone(X, thing, 250));
    walkTo(X, carrier, far, F.stand, 1).then(() => gone(X, carrier), () => {}).catch(() => {});
    for (let k = 0; k < 3; k++) { // knocked down with a fist
      C.pose(who, F.fistUp, -1);
      await $(C.wait(360));
      C.pose(who, F.fistDown, -1);
      puffAt(X, who.x - 12, y - 18, "#d8c49a", 3);
      await $(C.wait(300));
    }
  } else {
    walkTo(X, carrier, far, F.stand, 1).then(() => gone(X, carrier), () => {}).catch(() => {});
    C.cycle(who, F.cordA, 2, 500, -1);
    await $(C.wait(1800));
    diaryMark(D, "rope");
    propSet(run, d, raftData(narrow, x0 - card.l, after.barrels, after.planks, true, false, true, n), false);
    await $(gone(X, thing, 250));
  }
  diaryMark(D, "steps", step + 1);
  C.cycle(who, F.cordA, 2, 700, -1);
  await $(C.wait(2600));
  await $(gone(X, who, 500));
  return true;
}

// ---- dawn: the raft finished; a foot pump and a swim ring, one tries the deck
async function ready(X, T) {
  const { C, run, S, P } = X, { card, narrow, x0 } = T, y = feet(card), rw = raftW(narrow);
  prop(run, "sm-raft", card, 58, raftHtml, raftData(narrow, x0 - card.l, 4, 6, true, false, false, 4));
  const px = Math.min(card.r - 34, x0 + rw + 64), far = Math.min(card.r - 14, px + 90);
  const pumpD = prop(run, "sm-pump", card, 16, (box, d) => imgFrame(sprites().pump, d.f, d.x, box.h - sprites().pump.h, 'data-pump="1"'), { x: px - card.l - 32, f: 0 });
  const ringAt = px - 46;
  const pumper = actor(X, "pumper", 3, P.coat, Math.min(card.r - 14, px + 40), y, -1);
  const flat = hold(X, pumper, S.ring, "holds", -4);
  await $(walkTo(X, pumper, px, F.holds, -1));
  flat.remove();
  const rg = C.actor(S.ring, "swimring");
  C.place(rg, ringAt, y, 1);
  C.pose(rg, 0, 1);
  let sitter = null;
  if (!narrow) {
    sitter = actor(X, "sitter", 5, P.coat, Math.min(card.r - 14, x0 + rw + 6), y, -1, { speed: 45 });
    await $(walkTo(X, sitter, x0 + rw - 24, F.stand, -1));
    await $(C.jump(sitter, x0 + rw - 40, y - 17, 14, F.walk, 500));
    C.pose(sitter, F.sit, 1);
  }
  for (let k = 1; k <= 3; k++) { // three strokes: the ring swells
    C.pose(pumper, F.pumpDown, -1);
    propSet(run, pumpD, { f: 1 }, false);
    await $(C.wait(500));
    C.pose(rg, k === 1 ? 1 : k === 2 ? 1 : 2, 1);
    C.pose(pumper, F.pumpUp, -1);
    propSet(run, pumpD, { f: 0 }, false);
    await $(C.wait(700));
    if (k === 2 && sitter) { // one bounce on the deck
      C.pose(sitter, F.sitUp, 1);
      await $(C.jump(sitter, sitter.x, sitter.y, 12, F.sitUp, 500));
      C.pose(sitter, F.sit, 1);
    }
  }
  await $(C.wait(1800));
  // he takes the ring up and off
  C.pose(pumper, F.take, -1);
  await $(C.wait(350));
  const up = hold(X, pumper, S.ring, "take", 2, 2);
  rg.el.remove();
  await $(C.wait(300));
  pumper.carry = F.carry;
  up.style.left = `${34 - S.ring.w / 2}px`;
  if (sitter) await $(C.jump(sitter, x0 + rw - 20, y, 10, F.walk, 500));
  const leave = [C.walk(pumper, X.L, far).then(() => gone(X, pumper))];
  if (sitter) leave.push(C.walk(sitter, X.L, far - 34).then(() => gone(X, sitter)));
  await $(Promise.all(leave).then((r) => r.every(Boolean)));
  return true;
}
const imgFrame = (sp, f, x, y, attrs) => frameHtml(sp, f, x, y, { attrs });

// ---- morning: the front with its empty balcony, the bell, the people below looking up
function houseHtml(box, d) {
  const S = sprites(), sp = S[d.narrow ? "halfHouse" : "house"], x = d.x, top = box.h - sp.h;
  const bx = x + 41 - S.bell.w / 2;
  return `<div data-house="${d.narrow ? "half" : "full"}" style="position:absolute;left:${Math.round(x)}px;top:${top}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, 0, 0, 0)}</div>`
    + frameHtml(S.bell, d.bell, bx, top + 16, { attrs: `data-bell="${d.bell}"` });
}
// The crowd's places: → [{ who, x }] from the house on; narrow: three people.
function squareSpots(w, narrow) {
  const hw = narrow ? 70 : 92, from = hw + 24, list = narrow ? ["kid", 0] : ["kid", 0, 2, 3];
  const gap = Math.max(26, Math.min(34, Math.floor((w - from - 40) / list.length)));
  return list.map((who, i) => ({ who, x: from + i * gap }));
}
async function square(X, stage) {
  const { C, run, S, P, D } = X, { card, narrow } = stage || {};
  const y = stage ? feet(card) : X.edge, x0 = stage ? card.l + 8 : 0;
  let house = null, spots, bellX, bellY;
  if (stage) {
    house = prop(run, "sm-house", card, 128, houseHtml, { narrow, x: 8, bell: 0 });
    spots = squareSpots(card.width, narrow).map((s) => ({ ...s, x: card.l + s.x }));
    bellX = x0 + 46; bellY = y - 94;
  } else {
    const w = innerWidth, gap = Math.min(40, Math.floor((w - 80) / 4));
    spots = ["kid", 0, 2, 3].map((who, i) => ({ who, x: Math.round(w * 0.16) + i * gap }));
    bellX = -2; bellY = y - 90;
  }
  const face = -1; // looking up and to one side, to the balcony
  const M = spots.map((s, k) => {
    if (s.who === "kid") {
      const sp = S[`kid${P.coat}`], a = C.actor(sp, "kid", { speed: 40, dress: (el) => LOOKS.dress(run, el, X.look, { umbrella: null }) });
      C.place(a, s.x, y, face); C.pose(a, 0, face); a.el.style.opacity = "0"; C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500);
      return { a, k, kid: true };
    }
    const a = actor(X, WATCHER.name, s.who, P.coat, s.x, y, face, { speed: 40 });
    C.pose(a, F.look, face);
    return { a, k };
  });
  const lean = (m) => { if (P.storm) { m.a.el.sq.style.transformOrigin = "50% 100%"; m.a.el.sq.style.transform = "rotate(9deg)"; } };
  M.forEach(lean);
  await $(C.wait(1800));
  // one pushes the hood back to see
  if (P.rain) {
    const m = M.filter((q) => !q.kid)[1] || M[1];
    C.pose(m.a, F.head, face);
    await $(C.wait(500));
    C.swap(m.a, S[`p${m.a.i}Down`]);
    C.pose(m.a, F.head, face);
    await $(C.wait(500));
    C.pose(m.a, F.look, face);
  }
  // the bell: three slow marks
  for (let k = 0; k < 3; k++) {
    propSet(run, house, { bell: 1 }, false);
    rise(run, run.stage, S.marks, stage ? bellX + 26 : 4, bellY + 14, stage ? { up: 16, dx: 16, ms: 1500 } : { up: 10, dx: 54, ms: 1800 });
    if (stage) rise(run, run.stage, S.marks, bellX + 40, bellY + 24, { up: 14, dx: 20, ms: 1500, delay: 250 });
    await $(C.wait(550));
    propSet(run, house, { bell: 2 }, false);
    await $(C.wait(550));
  }
  propSet(run, house, { bell: 0 }, false);
  // everybody a little straighter; the child points up
  M.forEach((m) => {
    if (m.kid) C.pose(m.a, 1, face);
    else { run.fx(m.a.el.sq, [{ transform: m.a.el.sq.style.transform || "none" }, { transform: `${m.a.el.sq.style.transform || ""} scaleY(1.05)` }], { duration: 300, fill: "forwards" }); m.a.el.sq.style.transformOrigin = "50% 100%"; }
  });
  await $(C.wait(1200));
  // the latecomer, once for the day
  let late = null;
  if (!D.st.late) {
    diaryMark(D, "late");
    const last = spots[spots.length - 1].x, stop = last + 30;
    const from = stage ? Math.min(card.r - 12, stop + 90) : Math.min(innerWidth - 14, stop + 110);
    late = actor(X, "late", 4, P.coat, from, y, -1, { speed: 85 });
    const onHead = P.coat ? null : run.wear(late.el, S.cap, 14, -2, "cap");
    await $(C.walk(late, X.L, Math.min(stop, card ? card.r - 14 : innerWidth - 14)));
    C.pose(late, F.stand, -1);
    await $(C.wait(600));
    C.pose(late, F.head, -1);
    await $(C.wait(500));
    if (onHead) {
      onHead.remove();
      const inHandCap = hold(X, late, S.cap, "holds", 0);
      inHandCap.dataset.look = "cap-held";
    }
    C.pose(late, F.holds, -1);
    await $(C.wait(1400));
    M.push({ a: late, k: M.length });
  } else await $(C.wait(1800));
  await $(C.wait(1600));
  // the bell stops; they turn to one another and walk off towards the river side
  M.forEach((m, i) => { if (m.kid) C.pose(m.a, 4, i % 2 ? -1 : 1); else C.pose(m.a, F.stand, i % 2 ? -1 : 1); });
  await $(C.wait(1400));
  // a short way only, then they fade: a wide card or screen takes no longer to leave
  const far = stage ? card.r - 14 : innerWidth - 14, dist = Math.max(30, Math.min(300, far - Math.max(...M.map((m) => m.a.x))));
  const off = M.map((m) => {
    if (m.kid) { C.cycle(m.a, 2, 2, 500, 1); return C.move(m.a.el, [C.at(m.a, m.a.x, y), C.at(m.a, m.a.x + dist, y)], (dist / 40) * 1000); }
    return C.walk(m.a, X.L, m.a.x + dist);
  });
  await $(C.wait(Math.max(0, (dist / 40) * 1000 - 500)));
  await $(Promise.all(M.map((m) => gone(X, m.a, 500))).then((r) => r.every(Boolean)));
  await Promise.all(off);
  return true;
}

// ---- the afternoon: the craft on the river (fixed to the screen; a scroll leaves them be)
const WATERLINE = 24; // px above the screen's bottom where the hulls sit
function craft(X, name, hull, riders, o = {}) {
  const { run, S, P } = X, sp = S[hull], el = document.createElement("div");
  const W = sp.w, H = 62;
  el.dataset.sfActor = name;
  el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;z-index:${o.z || 3};transform:translate(-999px,-999px)${P.fog ? ";opacity:0.6" : ""}`;
  run.stage.appendChild(el);
  const back = [];
  riders.forEach((r) => {
    const sprite = S[r.sheet], top = H - sp.h - sprite.h + (r.sink || 10);
    const box = frameEl(sprite, 0, r.x, top, { attrs: `data-crew="${r.sheet}"`, flip: r.flip });
    el.appendChild(box);
    back.push({ ...r, box, sp: sprite, top });
    // soaked: water running off the head and shoulders
    if (P.rain) el.appendChild(frameEl(S.drips, 0, r.x + 8, top + 2, { attrs: 'data-drips="1" data-wet="1"', style: "z-index:2" }));
  });
  const hullEl = frameEl(sp, hull === "raft" ? raftFrame(4, 6, true, false) : 0, 0, H - sp.h, { attrs: `data-hull="${hull}"` });
  el.appendChild(hullEl);
  const wk = S.wake;
  el.insertAdjacentHTML("beforeend", `<div style="position:absolute;left:0;top:${H - 4}px;width:${W}px;height:${wk.h}px;background:url(${wk.url}) repeat-x;image-rendering:pixelated"></div>`);
  return { el, w: W, h: H, sp, hull: hullEl, crew: back, name };
}
const pose = (m, f) => setFrame(m.box, m.sp, f);
// Drive a craft along [[seconds, x], …] of the screen.
function drift(X, c, path, bob) {
  const T = path[path.length - 1][0], y = innerHeight - WATERLINE - c.h;
  const kf = path.map(([t, x], i) => ({ transform: `translate(${Math.round(x)}px,${y + (i % 2 ? bob : 0)}px)`, offset: t / T }));
  return X.run.fx(c.el, kf, { duration: T * 1000, easing: "linear", fill: "forwards" });
}
const xAt = (path, t) => {
  let i = 1;
  while (i < path.length - 1 && path[i][0] < t) i++;
  const [t0, x0] = path[i - 1], [t1, x1] = path[i];
  return x0 + ((x1 - x0) * Math.max(0, Math.min(1, (t - t0) / (t1 - t0))));
};
// The craft's paths over 28 s, right to left: in, abreast in the middle (the boat catches the tub), off.
function paths(w, hot) {
  const wide = w >= 900, s = wide ? 1.6 : 1;
  const raftMid = Math.round(wide ? w * 0.3 : 26), tubAt = Math.round(raftMid + 104 * s + (wide ? 0 : 4)), boatAt = Math.round(tubAt + 64 * s);
  // off together, at one pace, so nobody runs into the craft ahead
  // (later on a hot day: the ring is fished once the crews are back aboard)
  const D = boatAt + 78, late = hot ? 3.5 : 0, off = (x) => [[22 + late, x], [28 + late, x - D]];
  const raft = [[0, w], [3, raftMid + 80 * s], [6, raftMid + 36 * s], [12, raftMid + 14], [18, raftMid], ...off(raftMid - 14)];
  const tub = [[0, w + 20], [3, w + 20], [8, tubAt + 40], [12, tubAt + 12], [18, tubAt], ...off(tubAt - 10)];
  const boat = [[0, w + 110], [6, w + 110], [11, boatAt + 30], [14, boatAt], [20, boatAt - 8], ...off(boatAt - 12)];
  const band = [[0, w + 240], [13, w + 40], [19, boatAt + 200], [23, boatAt + 140], [34, -150]];
  return { raft, tub, boat, band };
}
const crewName = (i, P, extra = "") => `c${i}${P.crew || extra}`;
// Keep a rider's frames going until the craft is gone: f() → [frame, ms].
function animate(X, c, f) {
  (async () => {
    for (let k = 0; c.el.isConnected; k++) {
      const [fr, ms] = f(k);
      c.crew.forEach((m, i) => { if (!m.busy) pose(m, fr(m, i)); });
      if (!(await X.run.sleep(ms))) return;
    }
  })().catch(() => {});
}
const rider = (i, P, extra, x, o = {}) => ({ i, sheet: crewName(i, P, extra), x, ...o });
function fleet(X) {
  const { P, S } = X, wide = innerWidth >= 900;
  const raft = craft(X, "raft", "raft", [rider(0, P, "Hat", 2), rider(1, P, "Bath", 46, { flip: true })]);
  const tub = craft(X, "tub", "tub", [rider(2, P, "Bath", 8, { sink: 8 })]);
  const boat = craft(X, "boat", "boat", [rider(3, P, "", 2, { sink: 9, flip: true }), rider(5, P, "Bath", 34, { sink: 9, flip: true })]);
  const band = wide ? craft(X, "band", "band", [rider(4, P, "", 8), rider(1, P, "", 84, { flip: true })]) : null;
  if (band) {
    // behind the player, so that both hands show on it
    band.el.insertBefore(frameEl(S.horn, 0, 32, band.h - band.sp.h - 16, { attrs: 'data-horn="1"' }), band.crew[0].box);
    band.el.appendChild(frameEl(S.drum, 0, 74, band.h - band.sp.h - 10, { attrs: 'data-drum="1"' }));
  }
  return { raft, tub, boat, band, all: [raft, tub, boat, band].filter(Boolean) };
}
// An arm over a hull, which hides the rider's own: sleeve and skin from the shoulder to the hand (craft px).
function limb(X, c, i, name) {
  const coat = !!X.P.crew, k = colours(i), skin = SM_PAL.s, sleeve = coat ? k.C : k.J, el = document.createElement("div");
  el.dataset.sm = name;
  el.style.cssText = `position:absolute;left:0;top:0;height:4px;margin-top:-2px;transform-origin:0 50%;z-index:4;box-shadow:0 0 0 1px ${SM_PAL.k};background:linear-gradient(90deg,${sleeve} ${coat ? 100 : 35}%,${skin} 0)`;
  el.innerHTML = `<i style="position:absolute;right:-3px;top:-1px;width:6px;height:6px;background:${skin};box-shadow:0 0 0 1px ${SM_PAL.k}"></i>`;
  c.el.appendChild(el);
  return el;
}
const reach = (sx, sy, hx, hy) => ({ transform: `translate(${sx}px,${sy}px) rotate(${Math.atan2(hy - sy, hx - sx)}rad)`, width: `${Math.round(Math.hypot(hx - sx, hy - sy))}px` });
function river(run, ctx, S, P) {
  const st = run.sm, key = `${ctx.phase}.${ctx.family}.${P.wind}`;
  if (st.river && st.river.el.isConnected && st.river.key === key) return st.river;
  if (st.river) st.river.remove();
  st.river = seaOn(run, ctx, S, { cls: "sm-river", ms: P.wind ? 1100 : 2600 });
  st.river.el.dataset.smRiver = P.fog ? "grey" : "green";
  st.river.key = key;
  return st.river;
}
async function fleetRun(X) {
  const { run, P, S } = X, t0 = performance.now(), W = innerWidth, F_ = fleet(X), at = paths(W, P.hot);
  const secs = () => (performance.now() - t0) / 1000;
  const { raft, tub, boat, band } = F_;
  F_.all.forEach((c) => drift(X, c, at[c.name], c.name === "raft" ? 1 : 2));
  // the raft waves, the boat sits and splashes, the tub paddles going slowly round
  animate(X, raft, (k) => [() => (k % 2 ? 1 : 2), 380]);
  // its arm is over the rim and in the water, except in the fight and overboard: an arm for each side it shows
  const fightEnd = P.hot ? 13.8 : 17.5, fighting = () => secs() > 12.5 && secs() < fightEnd;
  const sheet_ = S[P.crew ? "oarCoat" : "oarBare"], oar = frameEl(sheet_, 0, 0, 0, { attrs: 'data-sm="paddle-arm"', style: "z-index:4;display:none" });
  tub.el.appendChild(oar);
  // side, end, other side, other end; held side on, towards the boat, in the fight and overboard
  const ticks = P.wind ? [2, 2, 2, 2] : [4, 3, 4, 3], round = ticks.flatMap((n, v) => Array(n).fill(v));
  animate(X, tub, (k) => {
    const hold_ = tub.crew[0].over || fighting(), v = hold_ ? 0 : round[k % round.length];
    pose({ box: tub.hull, sp: S.tub }, v);
    tub.hull.dataset.turn = v;
    if (!hold_) tub.crew[0].box.firstChild.style.transform = v === 2 ? "scaleX(-1)" : "";
    setFrame(oar, sheet_, 2 * v + (k % 2));
    oar.style.display = hold_ ? "none" : "";
    return [() => (hold_ ? 0 : [14, 12, 14, 13][v]), 360];
  });
  animate(X, boat, (k) => [() => (fighting() ? (k % 2 ? 5 : 6) : 0), 320]);
  if (band) animate(X, band, (k) => {
    if (k % 3 === 0 && secs() > 15 && secs() < 25) rise(run, run.stage, S.marks, xAt(at.band, secs()) + 66, innerHeight - WATERLINE - 40, { up: 18, dx: -10, ms: 1100 });
    return [(m, i) => (i ? 10 + (k % 2) : 9), 400];
  });
  if (P.rain) F_.all.forEach((c) => c.el.querySelectorAll("[data-drips] img").forEach((img, i) => run.loop(img, S.drips.w, 500 + i * 70, 2)));
  // the splash fight
  run.later(12500, () => {
    if (!tub.el.isConnected) return;
    // both arms splash: the paddling one goes at once
    oar.style.display = "none";
    pose(tub.crew[0], 0);
    animate(X, { el: tub.el, crew: [] }, (k) => {
      const t = secs();
      if (t > fightEnd) { tub.crew[0].busy = !!tub.crew[0].over; return [() => 0, 4000]; }
      const bx = xAt(at.boat, t), tx = xAt(at.tub, t), y = innerHeight - WATERLINE - 24;
      tub.crew[0].busy = k % 2 === 1;
      if (tub.crew[0].busy) { tub.crew[0].box.querySelector("div").style.transform = ""; pose(tub.crew[0], 6); }
      const [from, to] = k % 2 ? [tx + 40, bx + 20] : [bx + 14, tx + 34];
      for (let j = 0; j < 4; j++) splash(X, from + ((to - from) * j) / 5, y - 10 - [0, 10, 12, 8][j], j * 70);
      return [() => 0, 460];
    });
  });
  // the hot day: swimmers' heads, and halfway everybody jumps in and climbs back
  if (P.hot) {
    [[1, 2.5], [4, 4]].forEach(([i, delay], k) => {
      const sp = S[`s${i}`], el = frameEl(sp, 0, 0, 0, { attrs: 'data-swimmer="1"' });
      el.dataset.sfFixed = el.dataset.sfActor = "";
      el.dataset.sfActor = "swimmer";
      el.style.zIndex = 4;
      run.stage.appendChild(el);
      const y = innerHeight - WATERLINE - sp.h + 8 + k * 6;
      run.fx(el, [{ transform: `translate(${W + 40 + k * 80}px,${y}px)` }, { transform: `translate(${Math.round(W * (k ? 0.04 : 0.55))}px,${y + 3}px)`, offset: 0.6 }, { transform: `translate(${-90}px,${y}px)` }], { duration: (24 + delay) * 1000, fill: "forwards" });
      F_.all.push({ el, crew: [] });
      animate(X, { el, crew: [] }, (n) => { setFrame(el, sp, n % 2); return [() => 0, 450]; });
    });
    run.later(14000, () => F_.all.forEach((c) => c.crew.forEach((m) => jumpIn(X, c, m))));
  }
  return { F: F_, at, secs };
}
// A splash of water flung through the air.
function splash(X, x, y, delay) {
  const d = document.createElement("div");
  d.dataset.sfFixed = "";
  d.dataset.sm = "splash";
  d.style.cssText = "position:absolute;left:0;top:0;width:6px;height:6px;background:#bfe6f5;box-shadow:0 0 0 1px #3f7ab8;border-radius:2px;z-index:5;opacity:0";
  X.run.stage.appendChild(d);
  const a = X.run.fx(d, [{ transform: `translate(${Math.round(x)}px,${Math.round(y)}px)`, opacity: 1 }, { transform: `translate(${Math.round(x - 4)}px,${Math.round(y + 14)}px)`, opacity: 0 }], { duration: 520, delay, easing: "ease-in" });
  a.finished.then(() => d.remove(), () => d.remove());
}
// A rider jumps in beside its craft, swims, and climbs back.
function jumpIn(X, c, m) {
  const { run, S } = X, sw = S[`s${m.i}`], out_ = m.x < c.w / 2 ? -10 : 10;
  // out of the seat the whole figure shows, legs and all, in place of the sitter's upper body
  const up = S[`l${m.sheet.slice(1)}`], box = frameEl(up, 0, m.x, m.top, { attrs: 'data-leap="1"' }), dy = c.h - sw.h + 16 - m.top;
  box.firstChild.style.transform = m.box.firstChild.style.transform;
  // nothing of the body shows below the rim while it goes over the side: not under the hull
  const rim = c.h - c.sp.h + 6, at_ = (x, y) => ({ transform: `translate(${x}px,${y}px)`, clipPath: `inset(-20px -20px ${m.top + y + up.h - rim}px -20px)` });
  // its paddling arm goes before both arms go up
  c.el.querySelectorAll('[data-sm="paddle-arm"]').forEach((e) => { e.style.display = "none"; });
  m.busy = m.over = true;
  m.box.after(box);
  m.box.style.visibility = "hidden";
  run.fx(box, [at_(0, 0), { ...at_(out_ / 2, -18), offset: 0.4 }, at_(out_, dy)], { duration: 650, fill: "forwards", easing: "ease-in" });
  run.later(560, () => {
    if (!c.el.isConnected) return;
    const water = frameEl(sw, 0, m.x + out_, c.h - sw.h + 16, { attrs: 'data-overboard="1"' });
    c.el.appendChild(water);
    run.fx(box, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" });
    run.fx(water, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    const r = c.el.getBoundingClientRect();
    puff(run, r.left + m.x + out_ + 20, r.bottom - 10, { n: 8, spread: 30, colour: "#e8f7fb", fixed: true });
    let k = 0;
    const paddle_ = () => { if (water.isConnected && k < 8) { setFrame(water, sw, ++k % 2); run.later(400, paddle_); } };
    paddle_();
    run.later(3600, () => {
      run.fx(box, [{ ...at_(out_, dy), opacity: 0 }, { ...at_(out_, dy), opacity: 1, offset: 0.2 }, { ...at_(out_ / 2, -12), opacity: 1, offset: 0.6 }, { ...at_(0, 0), opacity: 1 }], { duration: 900, fill: "forwards" });
      run.fx(water, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" }).finished.then(() => water.remove(), () => water.remove());
      run.later(900, () => { box.remove(); pose(m, 1); m.box.style.visibility = ""; m.busy = m.over = false; });
    });
  });
}
// The bank: the lowest card with room above its top edge, well above the river.
function bankCard(run) {
  const cards = cardsOf(run).filter((c) => c.width >= 100 && c.room >= 46 && c.top <= innerHeight - 100);
  return byTop(cards).pop() || null;
}
// The people on the bank: three or four, waving back; one throws a swim ring into the water.
async function bank(X, Q, card) {
  const { C, run, S, P } = X, y = feet(card), n = card.width >= 260 ? 4 : 3;
  const gap = Math.min(48, Math.floor((card.width - 40) / n));
  const M = Array.from({ length: n }, (_, i) => {
    const a = actor(X, "bank", [2, 5, 0, 3][i], P.coat, card.l + 24 + i * gap, y, i % 2 ? -1 : 1);
    if (P.fog) a.el.fl.style.opacity = "0.55";
    return a;
  });
  const wave = (from) => M.slice(from).forEach((a, i) => run.later(i * 190, () => { if (!C.halted && a.el.isConnected) C.cycle(a, F.waveA, 2, 620 + i * 60, a.d); }));
  await $(C.wait(2500));
  wave(1);
  await $(C.wait(14000));
  // the ring: wound up and thrown, into the water before the raft, fished out by its crew
  const who = M[0], raft = Q.F.raft;
  if (P.river) {
    // on a hot day the crews are back aboard first
    if (P.hot) await $(C.wait(Math.max(0, (19.6 - Q.secs()) * 1000)));
    C.pose(who, F.wind, who.d);
    const held = hold(X, who, S.ring, "shoulder", -8, 2);
    await $(C.wait(900));
    const land = { x: xAt(Q.at.raft, Q.secs() + 0.9), y: innerHeight - WATERLINE + 4 };
    C.pose(who, F.throw, who.d);
    held.remove();
    const ringEl = await $(C.toss(S.ring, 2, { x: who.x + 8 * who.d, y: y - 34 }, land, 40, 900, { keep: true, attrs: 'data-sm="ring" data-sf-fixed=""' }));
    splash(X, land.x, land.y - 10, 0); splash(X, land.x + 8, land.y - 14, 60); splash(X, land.x - 8, land.y - 12, 120);
    // floating at the raft's end until the man there turns, reaches down and takes it
    const top = raft.h - S.ring.h + 4, float_ = frameEl(S.ring, 1, -S.ring.w / 2, top, { attrs: 'data-sm="floating"', style: "z-index:3" });
    raft.el.appendChild(float_);
    if (ringEl && ringEl.remove) ringEl.remove();
    const m = raft.crew[0];
    m.busy = true;
    m.box.style.transition = "translate .4s";
    m.box.style.scale = "-1 1";
    m.box.style.translate = "-6px 4px";
    pose(m, 7);
    await $(C.wait(400));
    const arm = limb(X, raft, m.i, "reach"), sx = 16, sy = m.top + 22;
    run.fx(arm, [reach(sx, sy, 10, 46), reach(sx, sy, 4, 57)], { duration: 500, fill: "forwards" });
    await $(C.wait(800));
    pose(m, 8);
    setFrame(float_, S.ring, 2);
    // hand and ring come up together
    const way = [0, 0.25, 0.5, 0.75, 1].map((q) => [4 - 3 * q, 57 - 17 * q]);
    run.fx(arm, way.map(([hx, hy]) => reach(sx, sy, hx, hy)), { duration: 700, fill: "forwards" });
    run.fx(float_, way.map(([hx, hy], i) => ({ transform: `translate(${hx - 4 - i}px,${hy - (top + 10) - 2}px)` })), { duration: 700, fill: "forwards" });
    await $(C.wait(1900));
  }
  wave(0);
  await $(C.wait(P.river ? 3500 : 9000));
  await $(Promise.all(M.map((a) => gone(X, a, 600))).then((r) => r.every(Boolean)));
  return true;
}
// The storm: no craft on the river; they lie on the bank, the crews beside them under a tarpaulin held in both hands.
async function shelter(X) {
  const { C, run, S, P } = X;
  const card = stageCard(run, "bank", 200, 60, 200) || stageCard(run, "bank", 170, 60, 160);
  if (!card) return C.wait(9000);
  const y = feet(card), narrow = card.width < 260;
  prop(run, "sm-beached", card, 40, (box, d) => {
    const s = sprites(), raft = s[d.narrow ? "half" : "raft"];
    return frameHtml(raft, raftFrame(4, 6, 1, 0), d.x, box.h - raft.h, { attrs: 'data-beached="raft"' })
      + (d.narrow ? "" : frameHtml(s.tub, 0, d.x + 190, box.h - s.tub.h, { attrs: 'data-beached="tub"' }));
  }, { x: 10, narrow });
  const x0 = card.l + (narrow ? 82 : 128);
  // the crews sit beside their craft, the tarpaulin over their heads in both hands
  const M = [3, 5, 0].map((i, k) => {
    const a = actor(X, "crew", i, "Coat", x0 + k * 30, y, 1);
    C.pose(a, F.tarp, 1);
    return a;
  });
  const tarp = C.actor(S.tarp, "tarpaulin");
  C.place(tarp, x0 + 34, y - 32, 1);
  tarp.el.style.opacity = "0";
  C.move(tarp.el, [{ opacity: 0 }, { opacity: 1 }], 350);
  for (let k = 0; k < 10; k++) { // the wind tugs at it
    await $(C.move(tarp.el, [C.at(tarp, x0 + 34, y - 32), C.at(tarp, x0 + 34 + (k % 2 ? 2 : -2), y - 33), C.at(tarp, x0 + 34, y - 32)], 1100));
  }
  await $(Promise.all([tarp, ...M].map((a) => gone(X, a, 600))).then((r) => r.every(Boolean)));
  return true;
}
// Where the screen's bottom is not to be had (the weather card sits low): water and two craft along a card.
async function pool(X) {
  const { C, run, S, P } = X;
  const card = stageCard(run, "pool", 170, 50, 170);
  if (!card) return C.wait(9000);
  const d = prop(run, "sm-pool", card, 46, (box) => {
    const s = sprites(), w = s[P.fog ? "wavesFog" : "waves"], wd = box.w;
    return `<div data-pool="1" style="position:absolute;left:0;top:${box.h - 14}px;width:${wd}px;height:14px;background:url(${w.url}) repeat-x;image-rendering:pixelated"></div>`
      + (P.river ? frameHtml(s[`c0${P.crew}`], 1, 14, box.h - 44) + frameHtml(s.raft, raftFrame(4, 6, 1, 0), 10, box.h - 28)
        + frameHtml(s[`c2${P.crew || "Bath"}`], 3, 118, box.h - 40) + frameHtml(s.tub, 0, 110, box.h - 24) : "");
  });
  await $(C.wait(14000));
  return !!d;
}

async function nabada(X) {
  const { run, ctx, S, P } = X;
  const low = keepClear(run.owner).floor < Infinity;
  let Q = { F: null };
  // the strip has come down low: the river of an earlier sequence must not lie over it
  if (low && run.sm.river) { run.sm.river.remove(); run.sm.river = null; }
  if (!low) {
    river(run, ctx, S, P);
    if (P.river) Q = await fleetRun(X);
  }
  const card = low ? null : bankCard(run), t0 = performance.now();
  try {
    await castPass(run, { legs: card ? [cardLeg(card, -1, 14)] : [edgeLeg(-1, 40)], speed: 60, cycle: 480, stand: F.stand }, async (C) => {
      const Y = { ...X, C, L: card ? cardLeg(card, -1, 14) : null };
      if (low) return pool(Y);
      const jobs = [];
      if (P.storm) jobs.push(safe(() => shelter(Y)));
      else if (card) jobs.push(safe(() => bank(Y, Q, card)));
      return (await Promise.all(jobs)).every((r) => r !== false);
    });
    // the craft finish their way across
    if (Q.F) {
      await run.sleep(Math.max(0, (Q.F.band ? 34000 : P.hot ? 31500 : 28000) - (performance.now() - t0)));
    } else if (!low && !card && !P.storm) await run.sleep(9000);
  } finally {
    if (Q.F) Q.F.all.forEach((c) => c.el.remove());
  }
}

// ---- dusk: the raft pulled up by a rope, dripping; shakes, a towel on the line, a passer with a paddle
async function ashore(X, T) {
  const { C, run, S, P, D } = X, { card, narrow } = T, y = feet(card), rw = raftW(narrow);
  const x0 = Math.min(T.x0 + 44, card.r - rw - 90); // room on the left for the two who haul
  const up = run.sm.up === card.el, dist = up ? 40 : Math.max(60, Math.min(130, card.r - x0 - rw - 30));
  const lineX = Math.min(card.r - 34, x0 + rw + 90);
  const line = narrow || card.width < 250 ? null : prop(run, "sm-line", card, 68, (box, d) => frameHtml(sprites().line, d.hung, d.x, box.h - sprites().line.h, { attrs: `data-line="${d.hung}"` }), { x: lineX - card.l - 30, hung: run.sm.hung ? 1 : 0 });
  const d = prop(run, "sm-raft", card, 58, raftHtml, raftData(narrow, x0 - card.l + dist, 4, 6, true, false, false, 4));
  // the haulers stand to the left of the raft and walk left, the rope between their hands and it
  const first = x0 + dist - 40, H = (narrow ? [0] : [0, 1]).map((i) => {
    const a = actor(X, "hauler", i ? 5 : 0, P.snow ? "Warm" : "", first - i * 26, y, 1, { speed: 26, dress: P.rain || P.storm ? (el) => {
      run.loop(wearFrame(el, S.drips, 14, 0, "wet").querySelector("img"), S.drips.w, 500, 2);
    } : null });
    C.pose(a, F.haul, 1);
    return a;
  });
  const ropeEl = document.createElement("div");
  ropeEl.dataset.sm = "rope";
  ropeEl.style.cssText = `position:absolute;left:0;top:0;width:${(H.length - 1) * 26 + 34}px;height:3px;background:#b79256;border-bottom:1px solid #4a3526;z-index:6`;
  run.stage.appendChild(ropeEl);
  const ry = y - 22, rx = first - (H.length - 1) * 26 + 8;
  const ropeAt = (dx, yy) => ({ transform: `translate(${Math.round(rx - dx)}px,${Math.round(yy)}px)` });
  C.move(ropeEl, [ropeAt(0, ry), ropeAt(0, ry)], 1);
  const drops = (done) => puffAt(X, x0 + dist * (1 - done) + 10 + Math.random() * (rw - 20), y - 4, "#7fbde8", 4);
  try {
    await $(C.wait(600));
    // hauled: the raft, the rope and the two go together
    H.forEach((a) => C.cycle(a, F.haul, 2, 520, 1));
    const ms = (dist / 26) * 1000, moves = H.map((a) => C.move(a.el, [C.at(a, a.x, y), C.at(a, a.x - dist, y)], ms));
    moves.push(C.move(ropeEl, [ropeAt(0, ry), ropeAt(dist, ry)], ms));
    const box = () => boxesOf(d)[0];
    const b = box();
    if (b) moves.push(C.move(b.el, [{ transform: "translateX(0px)" }, { transform: `translateX(${-dist}px)` }], ms));
    for (let t = 0; t < ms; t += 200) { drops(t / ms); await $(C.wait(Math.min(200, ms - t))); }
    await $(Promise.all(moves).then((r) => r.every(Boolean)));
    H.forEach((a) => { a.x -= dist; });
    const after = box();
    if (after) after.el.style.transform = "";
    propSet(run, d, { x: x0 - card.l }, false);
    run.sm.up = card.el;
    // the rope is let go on the ground
    H.forEach((a) => C.pose(a, F.stand, 1));
    await $(C.move(ropeEl, [ropeAt(dist, ry), ropeAt(dist, y - 3)], 350, "ease-in"));
    // they shake like dogs
    for (let k = 0; k < 8; k++) {
      H.forEach((a, i) => { C.pose(a, F.shake, (k + i) % 2 ? 1 : -1); if (k % 2 === 0) puffAt(X, a.x, a.y - 30, "#8ec5ee", 4); });
      await $(C.wait(170));
    }
    H.forEach((a) => C.pose(a, F.stand, 1));
    if (H[1]) await $(gone(X, H[1], 400));
    // the towel, from his hands onto the line
    if (line && !run.sm.hung) {
      const a = H[0];
      const roll = hold(X, a, S.roll, "holds");
      a.carry = F.carry;
      roll.style.left = `${32 - S.roll.w / 2}px`;
      a.speed = 70;
      await $(C.walk(a, X.L, lineX - 22));
      C.pose(a, F.hang, 1);
      await $(C.wait(500));
      roll.remove();
      await $(C.wait(450));
      run.sm.hung = true;
      propSet(run, line, { hung: 1 }, false);
      await $(C.wait(500));
      C.pose(a, F.stand, 1);
    }
    await $(gone(X, H[0], 450));
    // a passer with a paddle on the shoulder
    const pass = actor(X, "paddler", 2, P.coat, Math.min(card.r - 14, lineX + 110), y, -1, { speed: 62 });
    pass.carry = F.shoulder;
    wearFrame(pass.el, S.paddle, 0, 4, "load");
    await $(C.walk(pass, X.L, Math.max(card.l + 14, x0 - 70)));
    await $(gone(X, pass));
    await $(C.wait(600));
    await $(C.move(ropeEl, [{ opacity: 1 }, { opacity: 0 }], 400));
  } finally { ropeEl.remove(); const b = boxesOf(d)[0]; if (b) b.el.style.transform = ""; }
  return true;
}

// ---- night: the towel over the raft under a lamp, one sits by it barefoot, a ring goes home round a neck
async function dry(X, T) {
  const { C, run, S, P } = X, { card, narrow, x0 } = T, y = feet(card), rw = raftW(narrow);
  prop(run, "sm-raft", card, 58, raftHtml, raftData(narrow, x0 - card.l, 4, 6, true, true, true, 4));
  const sx = Math.min(card.r - 40, x0 + rw + 12);
  const sitter = actor(X, "sitter", 2, P.coat ? "BareCoat" : "Bare", sx, y, 1);
  C.pose(sitter, F.sit, 1);
  await $(C.wait(1400));
  const from = Math.min(card.r - 74, sx + 46), far = Math.min(card.r - 14, from + 170);
  const walker = actor(X, "walker", 3, P.coat, from, y, 1, { speed: 34 });
  wearFrame(walker.el, S.ring, 21 - S.ring.w / 2, 6, "neck", 1);
  await $(C.wait(900));
  await $(C.walk(walker, X.L, far));
  await $(gone(X, walker, 500));
  await $(C.wait(1200));
  await $(gone(X, sitter, 600));
  return true;
}

async function schwoermontag(run, ctx) {
  if (!(await run.settle(800))) return;
  const P = plan(ctx), S = sprites(), st = run.sm || (run.sm = { keep: {} });
  const D = diaryOf(run, "smDate", {});
  if (st.river && (P.scene !== "nabada")) { st.river.remove(); st.river = null; }
  const keep = { build: ["sm-raft"], ready: ["sm-raft", "sm-pump"], square: ["sm-house"], nabada: ["sm-pool", "sm-beached"], ashore: ["sm-raft", "sm-line"], dry: ["sm-raft"] }[P.scene];
  clearProps(run, keep);
  const X = { run, ctx, P, S, D, look: LOOKS.of(ctx), C: null, L: null, edge: innerHeight - 4 };
  if (P.scene === "nabada") return nabada(X);
  let T = null;
  if (P.scene === "square") {
    const card = stageCard(run, "house", 240, 130, 200);
    const small = card ? null : stageCard(run, "house", 170, 130, 160);
    T = card ? { card, narrow: false } : small ? { card: small, narrow: true } : null;
  } else T = raftStage(run);
  const L = T ? cardLeg(T.card, -1, 14) : edgeLeg(-1, 40);
  if (!T && P.scene !== "square") return run.sleep(4000);
  const scene = { build, ready, square, ashore, dry }[P.scene];
  return castPass(run, { legs: T ? [L] : null, speed: 55, cycle: 480, stand: F.stand }, async (C) => {
    const Y = { ...X, C, L: T ? L : null };
    if (!(await C.wait(200))) return false;
    await scene(Y, T);
    return true;
  });
}

defineSeason({
  id: "schwoermontag-de",
  name: "Schwörmontag",
  since: "0.3.3",
  version: 2,
  aka: ["Nabada"],
  cultures: ["germany"],
  date: DATE.weekdayOnOrAfter(7, 18, 1),
  region: ["Ulm"],
  parts: { lead: { days: 0 }, day: {}, after: { days: 0 } },
  play: schwoermontag,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a person looking up", select: '[data-sf-actor="bystander"]' },
    decor: { name: "the house front", id: "sm-house", min: 1 },
  },
  internals: { ART, SM_PAL, POSES, F, SCENES, plan, partsAt, lashes, tubRows, raftEnd, slotAt, PARTS, raftRows, raftFrame, RAFTS, paths, xAt, squareSpots, sprites },
});
} // end of the show's own code
}
