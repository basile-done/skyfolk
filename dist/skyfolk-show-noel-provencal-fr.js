// Skyfolk 0.3.6, show file "noel-provencal-fr": built from src/seasons/noel-provencal-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "noel-provencal-fr";
export const helpers = ["diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, breather, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, follow, footsteps, fr, frameEl, frameHtml, grid, lazyArt, line, middleOf, onCardEl, out, ownCard, pen, propLive, px, rise, safe, setFrame, steadyGlowHtml } = K;
{ // the show's own code
// noel-provencal-fr: Christmas in Provence, 17 to 27 December (wheat grows in three saucers, the crib fills with santons, a table with three cloths and thirteen desserts, shepherds with a lamb)
//
// A room on one card: the chest with the crib, the table, a window whose sill
// holds the wheat. The family walks in from the card's ends. On the evening of
// the 24th they lay three cloths, at night they set thirteen dishes, and on
// another card shepherds walk by with a lamb in a little cart, to pipe and
// drum. The figures in the crib never move. No umbrella, no church, no wine,
// no decorated tree; the mass is not drawn.

// ---- art: the people
const NP_PAL = {
  ...PAL,
  S: "#e8b48a", H: "#4a3020", J: "#3f6fb0", A: "#31598f", T: "#3b3f52", m: "#6e3a30", d: "#dbe0e8", e: "#eceef2", F: "#b0713f",
  W: "#f7f6f1", E: "#c3ccd8", R: "#c23a34", G: "#3f8a48", g: "#63b05a", O: "#8a5a33", o: "#5f3d22",
  Y: "#e6b84a", b: "#2f9df0", q: "#8d939c", Q: "#c9d1da", C: "#8b5e3c", c: "#6b4429", M: "#a9502f", N: "#7d3820",
  B: "#2c2b31", K: "#d9b27a", P: "#8d6aa8", i: "#f08c2e", Z: "#d7c9a8", z: "#b4a37e",
};
const NP_W = 18;
// h: rows; hip: the waist's row
const KIN = {
  gran: { h: 26, hip: 16, hair: "#f2f1ee", top: "#7d5a86", sleeve: "#66496f", low: "#4d6b58", skirt: true, shawl: true, bun: true },
  father: { h: 26, hip: 16, hair: "#4a3020", top: "#f1ede2", sleeve: "#dcd5c4", low: "#3b3f52", vest: true },
  boy: { h: 22, hip: 14, hair: "#8a4b22", top: "#3f6fb0", sleeve: "#31598f", low: "#3b3f52", freckles: true },
  girl: { h: 19, hip: 13, hair: "#a5632a", top: "#c23a34", sleeve: "#9c2b27", low: "#41466a", skirt: true, plaits: true },
};
const F = { stand: 4, sheep: 5, crouch: 6, lean: 7, look: 8 };
// bodies only: the arms are drawn apart (see "hands, things and people")
const POSES = [{ legs: 1 }, { legs: 0 }, { legs: 2 }, { legs: 0 }, {}, { sheep: true }, { crouch: true }, { lean: 2 }, { up: true }];
function kinFrame(k, p) {
  const g = grid(NP_W, k.h), [P, H, V] = pen(g), end = k.h - 1;
  if (p.sheep) { // on all fours
    const y = end - 9;
    for (let r = y; r < y + 5; r++) H(3, 12, r, "J");
    for (const x of [3, 4]) V(x, y + 5, end - 1, "T");
    for (const x of [11, 12]) V(x, y + 4, end - 1, "A");
    H(2, 4, end, "k"); H(11, 13, end, "S");
    for (let r = y - 3; r <= y + 2; r++) H(11, 15, r, "S");
    H(11, 15, y - 4, "H"); H(11, 14, y - 3, "H"); V(11, y - 3, y, "H");
    P(14, y - 1, "k"); H(14, 15, y + 1, "m");
    return out(g);
  }
  const dy = p.crouch ? end - k.hip - 2 : 0, hip = k.hip + dy, lean = p.lean || 0, S = 8 + dy;
  // legs
  if (p.crouch) { H(6, 12, end - 2, "T"); H(6, 12, end - 1, "T"); H(7, 9, end, "k"); H(11, 13, end, "k"); }
  else {
    const [a, b] = [[7, 9], [5, 11], [8, 8], [7, 9]][p.legs == null ? 0 : p.legs];
    for (const [top, foot] of [[7, a], [9, b]]) { line(g, top, hip, foot, end - 1, "T"); line(g, top + 1, hip, foot + 1, end - 1, "T"); H(foot, foot + 2, end, "k"); }
  }
  // torso
  for (let y = S; y < hip; y++) { const d = Math.round(((hip - y) * lean) / 8); H(6 + d, 11 + d, y, "J"); }
  if (k.vest) for (let y = S; y < hip; y++) { const d = Math.round(((hip - y) * lean) / 8); H(6 + d, 8 + d, y, "C"); P(9 + d, y, "c"); }
  if (k.skirt && !p.crouch) for (let y = hip - 1; y < end - (k.shawl ? 1 : 4); y++) {
    const w = Math.min(3, (y - hip + 2) >> 1);
    H(6 - w, 11 + w, y, "T");
    if (k.shawl) for (let x = 6 - w; x <= 11 + w; x++) if ((x * 2 + y * 3) % 7 === 0) P(x, y, (x + y) % 2 ? "Y" : "W");
  }
  if (k.shawl) { H(5 + lean, 12 + lean, S, "R"); H(5 + lean, 12 + lean, S + 1, "R"); H(6 + lean, 10 + lean, S + 2, "R"); H(7 + lean, 9 + lean, S + 3, "R"); P(8 + lean, S + 4, "R"); }
  // head
  const x = lean + (lean ? 1 : 0), y = dy + (p.crouch ? 1 : 0);
  if (p.up) { // tipped back: the face to the sky
    for (let r = 2; r <= 7; r++) H(r < 4 ? 8 : 6, r < 6 ? 12 : 10, r, "S");
    H(6, 9, 1, "H"); for (let r = 2; r <= 6; r++) H(4, r < 4 ? 7 : 6, r, "H");
    H(10, 11, 2, "k"); H(11, 12, 4, "m"); P(10, 1, "S");
    if (k.bun) { H(3, 5, 6, "H"); H(3, 5, 7, "H"); }
  } else {
    for (let r = 2; r <= 6; r++) H(6 + x, 11 + x, r + y, "S");
    H(8 + x, 10 + x, 7 + y, "S"); P(12 + x, 4 + y, "S");
    H(6 + x, 10 + x, 0 + y, "H"); H(5 + x, 11 + x, 1 + y, "H"); H(5 + x, 11 + x, 2 + y, "H");
    for (let r = 3; r <= 5; r++) H(5 + x, 6 + x, r + y, "H");
    P(10 + x, 4 + y, "k"); P(11 + x, 6 + y, "m");
    if (k.freckles) { P(8 + x, 5 + y, "F"); P(10 + x, 5 + y, "F"); }
    if (k.bun) { for (let r = 1; r <= 4; r++) H(3 + x, 5 + x, r + y, "H"); P(4 + x, 2 + y, "E"); P(5 + x, 3 + y, "E"); }
  }
  // two short plaits, one on each side: thin, away from the head, each with its ribbon
  if (k.plaits) {
    for (const [pts, end] of [[[[4, 4], [3, 5], [2, 6], [2, 7], [2, 8]], [1, 3]], [[[12, 4], [13, 5], [14, 6], [14, 7], [14, 8]], [13, 15]]]) {
      pts.forEach(([px0, r], n) => P(px0 + x, r + y, n % 2 ? "o" : "H"));
      H(end[0] + x, end[1] + x, 9 + y, "Y");
    }
  }
  return out(g);
}
const kinSheet = (k) => ({ frames: POSES.map((p) => kinFrame(k, p)), pal: { ...NP_PAL, H: k.hair, J: k.top, A: k.sleeve, T: k.low } });

// ---- the shepherds and the drummer: 22 × 29, facing right; walk 0-3, stand 4
function roadFrame(who, look, f, bare) {
  const g = grid(22, 29), [P, H, V] = pen(g), [a, b] = [[8, 12], [10, 11], [12, 8], [11, 10], [9, 11], [9, 11]][f];
  const wind = look === "wind", hot = look === "hot", rain = look === "rain", s = f % 2;
  for (const [top, foot] of [[9, a], [11, b]]) { line(g, top, 19, foot, 27, "T"); line(g, top + 1, 19, foot + 1, 27, "T"); H(foot, foot + 2, 28, "k"); }
  if (who === "drum") {
    for (let y = 10; y < 20; y++) H(8, 13, y, "W");
    for (let y = 10; y < 19; y++) { H(8, 9, y, "B"); P(13, y, "B"); }
  } else {
    for (let y = 10; y < 20; y++) H(8, 13, y, who === "old" ? "Z" : "K");
    if (!hot && !bare) { // the long caped cloak
      for (let y = 10; y < 25; y++) { const w = (y - 10) >> 2, t = wind && y > 13 ? Math.round((y - 13) / 2) + s : 0; H(7 - w - t, 11, y, "J"); P(7 - w - t, y, "A"); }
      for (let y = 10; y < 14; y++) H(6 - (wind ? y - 9 + s : 0), 14, y, y === 13 ? "A" : "J");
    }
  }
  // head
  for (let y = 4; y <= 8; y++) H(9, 13, y, "S");
  P(14, 6, "S"); H(10, 12, 9, "S"); P(12, 6, "k"); P(13, 8, "m");
  for (let y = 4; y <= 7; y++) H(8, 9, y, "H");
  if (who === "old") { H(9, 13, 9, "H"); H(10, 12, 10, "H"); P(13, 8, "H"); H(11, 12, 8, "m"); }
  if (who === "young") for (let y = 8; y <= 12; y++) H(7, 8, y, "H");
  const brim = who === "drum" ? "B" : "O", band = who === "drum" ? "B" : "o";
  H(9, 13, 1, brim); H(9, 13, 2, brim); H(9, 13, 3, band); H(5, 17, 4, brim);
  if (rain) { H(8, 13, 0, "J"); for (let y = 1; y <= 3; y++) H(7, 14, y, "J"); H(5, 17, 4, "J"); for (let y = 5; y <= 10; y++) H(6, 8, y, "J"); }
  const arm = (pts, ch = "A") => {
    let [x, y] = [11, 11];
    for (const [tx, ty] of pts) { line(g, x, y, tx, ty, ch); line(g, x, y + 1, tx, ty + 1, ch); [x, y] = [tx, ty]; }
    if (hot) line(g, Math.round((11 + x) / 2), Math.round((11 + y) / 2), x, y, "S");
  };
  const fist = (x, y) => { H(x, x + 1, y, "S"); H(x, x + 1, y + 1, "S"); };
  if (who === "drum") {
    // the long narrow drum hangs from the arm that holds the pipe
    for (let y = 15; y <= 25; y++) { H(14, 18, y, "M"); P(14, y, "N"); }
    H(14, 18, 14, "W"); H(14, 18, 26, "W"); H(14, 18, 17, "Y"); H(14, 18, 23, "Y");
    arm([[16, 13], [18, 9]], "W"); V(16, 12, 14, "o");
    line(g, 15, 8, 21, 11, "Y"); line(g, 15, 9, 21, 12, "o"); fist(17, 8); // the pipe at the lips
    const [hx, hy] = f % 2 ? [11, 17] : [11, 19];
    arm([[8, 15], [hx, hy]], "W"); line(g, hx + 1, hy, 16, hy + 3 - (f % 2) * 4, "K"); line(g, hx + 1, hy + 1, 16, hy + 4 - (f % 2) * 4, "o"); fist(hx, hy);
    if (wind) for (const [x, y] of [[7, 14], [6, 15], [7, 16]]) P(x - s, y, "W"); // the sleeve's edge flutters
  } else if (who === "old") {
    if (hot) { for (let y = 15; y <= 22; y++) H(13, 16, y, "J"); V(13, 15, 22, "A"); }
    V(20, 1, 27, "o"); H(18, 19, 0, "o"); P(17, 1, "o"); P(17, 2, "o"); // the tall crook
    arm([[15, 15], [19, 15]]); fist(19, 15);
    if (f === 5) { arm([[15, 16], [18, 18]]); fist(18, 18); } else fist(8, 18);
  } else {
    if (hot) { for (let y = 15; y <= 22; y++) H(13, 16, y, "J"); V(13, 15, 22, "A"); }
    V(20, 2, 27, "o"); H(18, 19, 1, "o"); P(17, 2, "o"); P(17, 3, "o"); arm([[15, 15], [19, 15]]); fist(19, 15);
    arm([[8, 15], [3, 17]]); fist(2, 17); // the cart's pole, behind her
  }
  if (wind) { // the hat tied under the chin with a red ribbon, its ends streaming
    V(9, 5, 9, "R"); H(9, 12, 10, "R"); H(10, 11, 11, "R"); H(5 - s, 8, 9 + s, "R"); H(6 - s, 8, 11 - s, "R");
  }
  return out(g);
}
const roadSheet = (who, look, bare) => ({
  frames: [0, 1, 2, 3, 4, 5].map((f) => roadFrame(who, look, f, bare)),
  pal: { ...NP_PAL, H: who === "old" ? "#e4e2dc" : who === "young" ? "#6b3b1e" : "#2e241e", J: who === "old" ? "#7a5130" : who === "young" ? "#a9502f" : "#2c2b31", A: who === "old" ? "#5b3b21" : who === "young" ? "#7d3820" : "#e9e6dc", T: "#4a4038" },
});
// over the shepherds: a sheepskin on the shoulders, snow on the hat (on their grid, outlined)
const skinRows = () => { const g = grid(24, 31), [P, H] = pen(g); for (let y = 11; y <= 16; y++) for (let x = 7 - (y > 13 ? 1 : 0); x <= 12; x++) P(x, y, (x + y) % 3 ? "W" : "Z"); H(8, 14, 11, "W"); return out(g); };
const hatSnow = () => { const g = grid(24, 31), [, H] = pen(g); H(10, 14, 1, "n"); H(9, 15, 2, "n"); H(6, 9, 5, "n"); H(15, 18, 5, "n"); H(8, 10, 11, "n"); return out(g); };

// ---- things, at one screen px a dot
const box = (w, h, fn) => { const g = grid(w, h); fn(...pen(g), g); return out(g); };
const WHEAT_H = [5, 6, 8, 9, 11, 12, 14, 16]; // by the day, 17 to 24 December
const wheatRows = (h, tied) => box(14, 21, (P, H, V) => {
  for (let i = 0; i < 4; i++) { const x = 1 + i * 3, t = h - (i % 2); V(x, 17 - t, 16, "g"); V(x + 1, 18 - t, 16, "G"); }
  if (tied) { const y = 17 - Math.round(h / 3); H(0, 13, y, "R"); H(0, 13, y + 1, "R"); P(6, y + 2, "R"); P(8, y + 2, "R"); P(5, y + 3, "R"); P(9, y + 3, "R"); }
  H(0, 13, 17, "W"); H(0, 13, 18, "W"); H(2, 11, 19, "E"); H(3, 10, 20, "W");
});
// The thirteen desserts, each on a small plate (11 × 9)
const DISHES = ["flatbread", "figs", "raisins", "almonds", "walnuts", "nougat-white", "nougat-black", "dates", "mandarins", "grapes", "apples", "pears", "oranges"];
const dishRows = (k) => box(11, 9, (P, H, V) => {
  const balls = (ch, hi) => { for (const x of [1, 6]) { H(x + 1, x + 2, 2, ch); H(x, x + 3, 3, ch); H(x, x + 3, 4, ch); H(x + 1, x + 2, 5, ch); P(x + 1, 3, hi); P(x + 2, 1, "G"); } };
  if (k === 0) { H(2, 8, 2, "K"); H(1, 9, 3, "Y"); H(0, 10, 4, "Y"); H(1, 9, 5, "K"); for (const x of [3, 5, 7]) V(x, 3, 4, "O"); }
  else if (k === 1) { for (const [x, y] of [[0, 3], [4, 2], [7, 3]]) { H(x + 1, x + 2, y, "P"); H(x, x + 3, y + 1, "P"); H(x, x + 3, y + 2, "P"); P(x + 1, y - 1, "o"); } }
  else if (k === 2) { for (let y = 2; y <= 5; y++) for (let x = 1 + (y < 3 ? 2 : 0); x <= 9 - (y < 3 ? 2 : 0); x++) P(x, y, (x + y) % 2 ? "o" : "N"); }
  else if (k === 3) { for (const [x, y] of [[1, 4], [4, 2], [6, 4]]) { H(x, x + 2, y, "K"); H(x + 1, x + 3, y + 1, "K"); P(x + 2, y, "Y"); } }
  else if (k === 4) { for (const [x, y] of [[0, 3], [6, 3], [3, 1]]) { H(x + 1, x + 3, y, "C"); H(x, x + 4, y + 1, "C"); H(x + 1, x + 3, y + 2, "c"); V(x + 2, y, y + 2, "o"); } }
  else if (k === 5 || k === 6) { const ch = k === 5 ? "W" : "o"; for (let y = 2; y <= 5; y++) H(1, 9, y, ch); for (const [x, y] of [[2, 3], [5, 4], [8, 3], [4, 2]]) P(x, y, k === 5 ? "K" : "Y"); }
  else if (k === 7) { for (const [x, y] of [[0, 4], [3, 2], [6, 4]]) { H(x + 1, x + 4, y, "N"); H(x, x + 3, y + 1, "M"); P(x + 2, y, "i"); } }
  else if (k === 8) balls("i", "Y");
  else if (k === 9) { for (const [x, y] of [[2, 2], [5, 2], [8, 2], [3, 4], [6, 4], [5, 6]]) { H(x - 1, x, y - 1, "g"); H(x - 1, x, y, "G"); } V(5, 0, 1, "o"); }
  else if (k === 10) balls("R", "i");
  else if (k === 11) { for (const x of [1, 6]) { V(x + 1, 0, 0, "o"); H(x + 1, x + 2, 1, "g"); H(x + 1, x + 2, 2, "g"); for (let y = 3; y <= 5; y++) H(x, x + 3, y, y === 3 ? "Y" : "g"); } }
  else { H(3, 7, 0, "i"); for (let y = 1; y <= 5; y++) H(y === 1 || y === 5 ? 3 : 2, y === 1 || y === 5 ? 7 : 8, y, "i"); P(4, 2, "Y"); H(5, 6, 0, "G"); }
  H(0, 10, 6, "W"); H(0, 10, 7, "E"); H(2, 8, 8, "E");
});
// The table, 84 × 30: the top is seen from a little above (rows 0-8). k cloths, each smaller than the one below.
const tableRows = (k) => box(84, 30, (P, H, V) => {
  for (let y = 0; y <= 8; y++) H(2, 81, y, y === 8 ? "o" : "O");
  for (let y = 9; y <= 11; y++) H(4, 79, y, "o");
  for (const x of [6, 74]) for (let y = 12; y <= 29; y++) H(x, x + 3, y, "O");
  const cloth = [null, { in: 0, low: 28 }, { in: 4, low: 21 }, { in: 8, low: 15 }];
  for (let i = 1; i <= k; i++) {
    const c = cloth[i];
    for (let y = 0; y <= c.low; y++) H(c.in, 83 - c.in, y, y < 9 ? "W" : "deW"[i - 1]);
    H(c.in, 83 - c.in, c.low, "q"); H(c.in, 83 - c.in, c.low - 1, "E");
    for (const x of [c.in, 83 - c.in]) V(x, 1, c.low, "q");
    for (let x = c.in + 8; x < 78 - c.in; x += 13) V(x, 11, c.low - 3, "Q");
  }
  if (k) H(1, 82, 9, "E");
});
const candleRows = (lit) => box(5, 15, (P, H, V) => {
  for (let y = 5; y <= 12; y++) H(1, 3, y, "W");
  V(3, 5, 12, "E"); V(2, 4, 4, "k"); H(0, 4, 13, "Y"); H(0, 4, 14, "O");
  if (lit) { P(2, 0, "i"); H(1, 3, 1, "i"); H(1, 3, 2, "Y"); P(2, 3, "Y"); P(2, 2, "n"); }
});
const HOLLY = box(11, 7, (P, H) => { H(0, 3, 2, "G"); H(1, 4, 3, "g"); H(6, 9, 1, "G"); H(7, 10, 2, "g"); H(3, 8, 4, "G"); for (const x of [4, 6]) { H(x, x + 1, 3, "R"); H(x, x + 1, 2, "R"); } });
const CLOTH = box(20, 5, (P, H) => { H(1, 18, 0, "W"); for (let y = 1; y <= 3; y++) H(0, 19, y, "W"); H(0, 19, 4, "q"); H(2, 17, 2, "Q"); P(19, 1, "q"); P(0, 1, "q"); });
// a cloth held out and coming down: its top edge taut, the hem in folds
const SHEET = box(92, 18, (P, H, V) => {
  for (let x = 0; x < 92; x++) { const low = 12 + Math.round(3 * Math.sin(x / 6)); V(x, x < 4 || x > 87 ? 2 : 0, low, "W"); P(x, low, "q"); P(x, low - 1, "E"); if (x % 14 === 7) V(x, 3, low - 3, "Q"); }
  H(4, 87, 0, "q");
});
// the chest and what stands on it, 92 × 30: tufts of moss, sprigs of thyme as trees, a river of foil
const CHEST = box(92, 30, (P, H, V) => {
  for (let x = 0; x < 92; x += 4) { H(x + 1, x + 2, 1 + ((x >> 2) % 2), "g"); H(x, x + 3, 2 + ((x >> 2) % 2), "g"); }
  for (let y = 3; y <= 4; y++) for (let x = 0; x < 92; x++) P(x, y, (x + y) % 4 ? "G" : "g");
  for (let y = 7; y <= 29; y++) H(0, 91, y, "O");
  H(0, 91, 9, "o"); H(3, 88, 18, "o"); for (const x of [2, 45, 89]) V(x, 11, 27, "o");
  for (let y = 5; y <= 8; y++) H(0, 91, y, "b");
  for (let x = 3; x < 90; x += 9) { H(x, x + 2, 6, "n"); P(x + 4, 7, "n"); }
  for (const x of [23, 68]) for (const y of [13, 24]) { H(x - 2, x + 2, y, "Y"); }
});
const SPRIG = box(9, 16, (P, H, V) => { V(4, 9, 15, "o"); for (const [x, y] of [[4, 1], [2, 3], [6, 3], [4, 5], [1, 7], [7, 7], [3, 9], [6, 10], [4, 3]]) { H(x - 1, x + 1, y, "G"); P(x, y - 1, "g"); H(x - 1, x, y + 1, "g"); } });
// the stable, 48 × 26: a plain roof, the ass at one end, the ox at the other
const STABLE = box(48, 26, (P, H, V) => {
  for (let y = 6; y <= 25; y++) H(2, 45, y, "c");
  for (let i = 0; i < 6; i++) { H(22 - i * 4, 25 + i * 4, i, "K"); H(22 - i * 4, 25 + i * 4, i + 1, "z"); }
  for (const x of [0, 1, 46, 47]) V(x, 7, 25, "O");
  // the ass, grey, long ears
  V(3, 7, 11, "q"); V(4, 7, 11, "q"); V(8, 7, 11, "q"); V(9, 7, 11, "q"); for (let y = 12; y <= 18; y++) H(3, 10, y, "q"); H(5, 12, 17, "Q"); H(5, 12, 18, "Q"); P(7, 14, "k"); P(11, 17, "k"); for (let y = 19; y <= 25; y++) H(3, 8, y, "q");
  // the ox, brown, horns
  H(36, 37, 10, "Z"); H(44, 45, 10, "Z"); H(37, 38, 11, "Z"); H(43, 44, 11, "Z"); for (let y = 12; y <= 18; y++) H(37, 44, y, "C"); H(35, 42, 17, "K"); H(35, 42, 18, "K"); P(40, 14, "k"); P(37, 17, "k"); for (let y = 19; y <= 25; y++) H(39, 44, y, "C");
});
const MANGER = [0, 1].map((full) => box(14, 9, (P, H) => {
  H(1, 12, 4, "Y"); H(0, 13, 5, "O"); H(1, 12, 6, "O"); H(2, 3, 7, "o"); H(10, 11, 7, "o"); H(1, 2, 8, "o"); H(11, 12, 8, "o"); P(3, 3, "Y"); P(10, 3, "Y");
  if (full) { H(2, 4, 1, "S"); H(2, 4, 2, "S"); P(3, 2, "k"); P(2, 1, "a"); H(5, 11, 2, "W"); H(4, 11, 3, "W"); H(7, 9, 2, "v"); }
}));
// the santons, 12 × 16, each on a small base: shepherd, sheep, fishwife, miller, drummer, the man with raised arms, Mary, Joseph
const santonRows = (k) => box(12, 16, (P, H, V, g) => {
  const head = (x, y, hat) => { H(x, x + 2, y, "S"); H(x, x + 2, y + 1, "S"); H(x, x + 2, y + 2, "S"); P(x, y + 1, "k"); P(x + 2, y + 1, "k"); if (hat) { H(x, x + 2, y - 1, hat); H(x - 1, x + 3, y, hat); } };
  const body = (x0, x1, y0, ch) => { for (let y = y0; y <= 13; y++) H(x0 - (y > 9 ? 1 : 0), x1 + (y > 9 ? 1 : 0), y, ch); };
  if (k === 0) { head(4, 3, "o"); body(4, 6, 6, "C"); V(10, 1, 13, "K"); P(9, 1, "K"); H(7, 9, 8, "C"); }
  else if (k === 1) { for (const [x, y] of [[0, 9], [5, 7]]) { H(x + 1, x + 4, y, "W"); H(x, x + 5, y + 1, "W"); H(x, x + 5, y + 2, "W"); H(x + 1, x + 4, y + 3, "E"); H(x + 5, x + 6, y - 1, "k"); H(x + 5, x + 6, y, "k"); V(x + 1, y + 4, 13, "k"); V(x + 4, y + 4, 13, "k"); } }
  else if (k === 2) { head(5, 1, null); H(5, 7, 0, "W"); H(4, 8, 1, "W"); body(5, 7, 4, "v"); H(5, 7, 7, "W"); body(5, 7, 8, "u"); for (const [x, y] of [[4, 5], [3, 6], [2, 7], [3, 8], [4, 8], [8, 5], [9, 6], [10, 7], [9, 8], [8, 8]]) { P(x, y, "R"); } H(0, 3, 11, "O"); H(0, 3, 12, "o"); H(0, 3, 10, "Q"); P(1, 9, "Q"); }
  else if (k === 3) { head(3, 3, "W"); body(3, 5, 6, "W"); H(6, 10, 2, "K"); for (let y = 3; y <= 7; y++) H(6, 11, y, "Z"); H(6, 7, 3, "K"); line(g, 4, 7, 7, 4, "E"); }
  else if (k === 4) { head(3, 3, "B"); body(3, 5, 6, "B"); V(4, 6, 8, "W"); for (let y = 7; y <= 12; y++) H(8, 10, y, "M"); H(8, 10, 6, "W"); H(8, 10, 13, "W"); H(6, 10, 5, "Y"); }
  else if (k === 5) { head(5, 3, "R"); body(5, 7, 6, "Y"); line(g, 4, 6, 1, 1, "Y"); line(g, 8, 6, 11, 1, "Y"); P(1, 0, "S"); P(11, 0, "S"); }
  else if (k === 6) { H(3, 6, 3, "u"); head(3, 4, null); H(3, 5, 3, "u"); V(2, 4, 8, "u"); body(3, 6, 7, "u"); H(6, 8, 9, "S"); }
  else { head(5, 2, null); H(5, 7, 1, "a"); H(5, 7, 4, "a"); P(5, 5, "a"); body(5, 7, 5, "C"); V(2, 2, 13, "K"); H(2, 4, 8, "C"); P(2, 8, "S"); }
  H(1, 10, 14, "l"); H(2, 9, 15, "O");
});
const MOUSE = [0, 1].map((f) => box(11, 6, (P, H) => {
  H(0, 1, 4 - f, "q"); H(3, 7, 1, "q"); for (let y = 2; y <= 4; y++) H(2, 8, y, "q"); H(8, 9, 3, "q"); P(10, 3, "R"); H(7, 8, 0, "q"); P(9, 2, "k"); H(f ? 3 : 4, f ? 4 : 5, 5, "k"); H(f ? 7 : 6, f ? 8 : 7, 5, "k");
}));
// the window, 52 × 50: frame and glazing bars (frame 0), open casements in the heat (frame 1)
const winRows = (open) => box(52, 50, (P, H, V) => {
  H(0, 51, 0, "W"); H(0, 51, 1, "E"); for (const x of [0, 1, 50, 51]) V(x, 0, 47, "W");
  if (!open) { V(25, 2, 46, "W"); V(26, 2, 46, "E"); H(2, 49, 22, "W"); }
  else for (const [x0, d] of [[2, 1], [49, -1]]) for (let i = 0; i < 7; i++) { V(x0 + i * d, 2 + i, 46 - i, i === 0 || i === 6 ? "W" : "g"); }
  for (let y = 46; y <= 49; y++) H(0, 51, y, y === 49 ? "o" : "l");
});
const shutterRows = () => box(14, 45, (P, H, V) => { for (let y = 0; y < 45; y++) H(0, 13, y, y % 4 === 3 ? "o" : "G"); V(0, 0, 44, "o"); V(13, 0, 44, "o"); });
const BRANCH = [0, 1].map((snow) => box(30, 34, (P, H, V, g) => {
  for (const [a, b, c, d] of [[29, 30, 18, 20], [18, 20, 8, 17], [8, 17, 1, 9], [18, 20, 16, 8], [16, 8, 9, 1], [16, 12, 24, 4], [10, 17, 7, 24]]) { line(g, a, b, c, d, "o"); line(g, a, b + 1, c, d + 1, "o"); if (snow) line(g, a, b - 1, c, d - 1, "n"); }
}));
const fallRows = (k) => box(44, 56, (P) => {
  for (let y = 0; y < 56; y++) for (let x = 0; x < 44; x++) {
    if (k === 0 && x % 6 === 2 && (y + (x % 4) * 3) % 12 < 4) P(x, y, "v");
    if (k === 1 && (x + (y % 12)) % 9 === 0 && y % 12 < 6) P(x, y, "v");
    if (k === 2 && ((x % 9 === 2 && y % 14 < 2) || (x % 9 === 6 && (y + 7) % 14 < 2))) P(x, y, "n");
  }
});
const frostRows = () => box(48, 42, (P) => { for (let y = 0; y < 42; y++) for (let x = 0; x < 48; x++) { const e = Math.min(x, y, 47 - x, 41 - y); if (e < 2 || (e < 6 && (x * 7 + y * 5) % (e + 2) === 0)) P(x, y, (x + y) % 3 ? "n" : "v"); } });
// closed; open with three, two, one folded cloths and none
const CUP = [0, 1, 2, 3, 4].map((f) => box(30, 34, (P, H, V) => {
  const open = f > 0;
  for (let y = 0; y < 34; y++) H(0, 29, y, "o");
  H(0, 29, 0, "l"); H(0, 29, 33, "O");
  if (open) { for (let y = 3; y < 31; y++) H(3, 26, y, "c"); for (const x of [0, 27]) for (let y = 2; y < 32; y++) H(x, x + 2, y, "O"); H(3, 26, 30, "l"); for (const y of [27, 22, 17].slice(0, 4 - f)) { H(5, 24, y, "W"); H(5, 24, y + 1, "W"); H(5, 24, y + 2, "q"); } }
  else { for (let y = 2; y < 32; y++) { H(2, 13, y, "O"); H(16, 27, y, "O"); } V(12, 15, 18, "Y"); V(17, 15, 18, "Y"); }
}));
const LAMP = box(10, 13, (P, H, V) => { H(3, 6, 0, "Y"); P(2, 1, "Y"); P(7, 1, "Y"); H(2, 7, 2, "o"); for (let y = 3; y <= 9; y++) H(2, 7, y, "Y"); for (let y = 4; y <= 8; y++) H(3, 6, y, "y"); V(4, 5, 7, "n"); H(2, 7, 10, "o"); H(1, 8, 11, "O"); H(1, 8, 12, "o"); });
const SPOON = box(10, 4, (P, H) => { H(0, 6, 1, "Q"); H(0, 6, 2, "q"); H(7, 9, 0, "Q"); H(6, 9, 1, "Q"); H(6, 9, 2, "Q"); H(7, 9, 3, "q"); });
const DROP = box(3, 5, (P, H, V) => { P(1, 0, "v"); V(0, 2, 3, "v"); V(1, 1, 4, "v"); V(2, 2, 3, "g"); });
const PARCEL = box(11, 13, (P, H, V) => { for (let y = 3; y <= 12; y++) H(1, 9, y, "Z"); H(2, 8, 2, "Z"); P(5, 1, "Z"); P(4, 0, "Z"); P(6, 0, "Z"); H(1, 9, 7, "R"); V(5, 3, 12, "R"); P(2, 4, "n"); });
const CARRIED = ["shepherd", "sheep", "fishwife", "miller", "drummer", "raised", "mary", "joseph"];
// fingers held up, 0 to 5 (one picture a hand)
const INFANT = box(10, 5, (P, H) => { H(0, 2, 0, "Y"); H(0, 2, 1, "S"); H(0, 2, 2, "S"); P(1, 1, "k"); H(3, 9, 1, "W"); H(3, 9, 2, "W"); H(2, 8, 3, "W"); H(5, 7, 1, "v"); H(5, 7, 2, "v"); });
const PAPER = box(22, 7, (P, H) => { H(0, 3, 0, "Z"); H(18, 21, 0, "Z"); H(1, 5, 1, "Z"); H(16, 20, 1, "Z"); H(3, 18, 2, "Z"); H(2, 19, 3, "K"); H(3, 18, 4, "Z"); H(5, 16, 5, "z"); P(1, 4, "R"); H(2, 3, 5, "R"); });
const LOAF = box(16, 7, (P, H) => { H(3, 12, 0, "K"); for (let y = 1; y <= 5; y++) H(y > 3 ? 1 : 0, y > 4 ? 14 : 15, y, "Y"); for (const x of [4, 8, 12]) for (let y = 2; y <= 4; y++) P(x, y, "O"); H(3, 12, 6, "K"); });
const BASKET = box(16, 11, (P, H) => { H(4, 11, 0, "o"); P(3, 1, "o"); P(12, 1, "o"); P(2, 2, "o"); P(13, 2, "o"); H(3, 5, 3, "i"); H(8, 11, 3, "Y"); H(0, 15, 4, "O"); for (let y = 5; y <= 9; y++) for (let x = 1; x <= 14; x++) P(x, y, (x + y) % 2 ? "K" : "O"); H(3, 12, 10, "o"); });
const KNIFE = box(12, 4, (P, H) => { H(0, 7, 1, "Q"); H(1, 7, 2, "q"); H(8, 11, 1, "o"); H(8, 11, 2, "o"); });
const ROAST = box(14, 9, (P, H) => { H(3, 9, 0, "M"); H(1, 11, 1, "M"); for (let y = 2; y <= 4; y++) H(0, 12, y, "M"); H(2, 10, 5, "N"); H(4, 7, 2, "i"); H(0, 13, 6, "W"); H(0, 13, 7, "E"); H(3, 10, 8, "E"); });
// the black nougat: the last piece, on its plate, and a half of it
const SLAB = box(14, 7, (P, H) => { for (let y = 0; y < 7; y++) H(0, 13, y, "o"); for (const [x, y] of [[2, 1], [7, 3], [11, 1], [4, 5], [10, 5]]) { H(x, x + 1, y, "Y"); } });
const HALF = box(7, 7, (P, H) => { for (let y = 0; y < 7; y++) H(0, 6 - (y % 2), y, "o"); for (const [x, y] of [[1, 1], [3, 4]]) H(x, x + 1, y, "Y"); });
// the cloak off his back, in his hands: the collar, the wide hem
const CLOAK = box(20, 14, (P, H) => {
  for (let y = 0; y < 13; y++) { const w = 3 + Math.min(6, Math.round(y * 0.6)); H(10 - w, 9 + w, y, "C"); P(10 - w, y, "c"); P(9 + w, y, "c"); }
  H(7, 12, 0, "c"); H(9, 10, 1, "K");
  for (let x = 1; x <= 18; x++) P(x, x % 6 < 3 ? 13 : 12, "c");
  for (let y = 3; y < 12; y++) { P(9 - (y >> 2), y, "c"); P(10 + (y >> 2), y, "c"); }
});
const fingerRows = (n) => box(14, 15, (P, H, V) => { for (let i = 0; i < n; i++) { const top = i === 0 || i === 4 ? 3 : i === 2 ? 0 : 1; V(i * 3, top, 10, "S"); V(i * 3 + 1, top, 10, "S"); } for (let y = 10; y <= 14; y++) H(0, Math.max(7, n * 3 - 2) - (y > 12 ? 2 : 0), y, "S"); });
const NUT = box(6, 5, (P, H) => { H(1, 3, 0, "K"); H(0, 4, 1, "K"); H(1, 5, 2, "K"); H(2, 5, 3, "Y"); H(3, 4, 4, "Y"); });
const FIG = box(7, 7, (P, H) => { P(3, 0, "o"); H(2, 4, 1, "P"); H(1, 5, 2, "P"); for (let y = 3; y <= 5; y++) H(0, 6, y, "P"); H(1, 5, 6, "P"); });
const DATE_FRUIT = box(5, 4, (P, H) => { H(1, 3, 0, "o"); H(0, 4, 1, "o"); H(0, 4, 2, "o"); H(1, 3, 3, "o"); P(1, 1, "C"); });
const BREAD = box(8, 7, (P, H) => { H(2, 5, 0, "K"); for (let y = 1; y <= 5; y++) H(y > 3 ? 1 : 0, 7 - (y > 4 ? 1 : 0), y, "Y"); P(3, 3, "O"); H(2, 4, 6, "K"); });
const MANDARIN = box(9, 9, (P, H) => { H(3, 5, 0, "G"); H(2, 6, 1, "i"); for (let y = 2; y <= 6; y++) H(y === 2 || y === 6 ? 1 : 0, y === 2 || y === 6 ? 7 : 8, y, "i"); H(2, 6, 7, "i"); P(3, 3, "Y"); });
const NOTE = box(7, 9, (P, H, V) => { for (const [x, y] of [[0, 3], [1, 2], [1, 4], [0, 5]]) P(x, y, "Y"); for (const [x, y] of [[3, 1], [4, 2], [4, 3], [4, 4], [4, 5], [4, 6], [3, 7]]) P(x, y, "Y"); P(2, 0, "Y"); P(2, 8, "Y"); });
// the lamb's cart, 44 × 34, the lamb facing the way it goes: head down 0, up 1, bleating 2
const cartRows = (head, look, draped) => box(46, 34, (P, H, V, g) => {
  const up = head ? 6 : 0;
  line(g, 33, 21, 41, 11, "o"); line(g, 33, 22, 42, 11, "o"); // the shaft, up to her hand
  for (let y = 13; y <= 18; y++) H(12, 26, y, "W");
  H(14, 24, 12, "W"); H(13, 25, 19, "E");
  for (let y = 9 - up; y <= 15 - up; y++) H(25, 32, y, "W");
  H(31, 34, 12 - up, "W"); H(31, 34, 13 - up, "W"); P(29, 11 - up, "k"); P(34, 12 - up, "m"); H(22, 25, 10 - up, "E"); H(23, 25, 11 - up, "E"); if (head) for (let y = 9; y <= 14; y++) H(23, 27, y, "W");
  if (head === 2) { H(31, 34, 15 - up, "m"); H(31, 33, 16 - up, "W"); }
  for (let y = 19; y <= 26; y++) H(5, 38, y, "O");
  H(5, 38, 19, "l"); H(5, 38, 26, "o");
  for (let x = 4; x < 40; x += 3) { H(x, x + 2, 18, "G"); P(x + 1, 17, "g"); P(x + 1, 20, "G"); }
  for (const x of [8, 22, 35]) { H(x, x + 2, 18, "R"); V(x, 19, 22, "R"); V(x + 2, 19, 21, "R"); if (look === "wind") { H(x - 5, x, 18, "R"); H(x - 6, x - 3, 17, "R"); } }
  // one large spoked wheel in the middle of the side
  for (let y = 16; y <= 33; y++) for (let x = 11; x <= 29; x++) {
    const dx = x - 20, dy = y - 24.5, r = Math.hypot(dx, dy);
    if (r > 9) continue;
    if (r > 6.8) P(x, y, "o");
    else if (Math.abs(dx) < 1 || Math.abs(dy) < 1 || Math.abs(Math.abs(dx) - Math.abs(dy)) < 0.9) P(x, y, "Y");
    else P(x, y, "c");
  }
  H(19, 21, 24, "o"); H(19, 21, 25, "o");
  if (look === "rain") { for (let y = 10; y <= 19; y++) H(9, 27, y, "v"); H(11, 26, 9, "v"); H(9, 27, 19, "u"); }
  if (look === "snow") { H(5, 11, 19, "n"); H(33, 38, 19, "n"); H(14, 22, 11, "n"); }
  if (look === "hot") { V(10, 2, 19, "o"); V(9, 2, 19, "o"); for (const [x, y] of [[5, 2], [9, 3], [13, 2], [17, 4], [8, 5], [13, 6], [20, 3]]) { H(x - 1, x + 2, y, "G"); H(x, x + 1, y - 1, "g"); } H(9, 18, 2, "o"); }
  // the old shepherd's cloak, left over the lamb, its head and nose clear
  if (draped) { // a mound over its back, the wide hem hanging in scallops over the side
    [[15, 21], [12, 23], [11, 24], [10, 25], [9, 26], [8, 26], [8, 26], [7, 26], [7, 26], [7, 26], [7, 26], [7, 26]].forEach(([a, b], n) => { H(a, b, 10 + n, "C"); P(a, 10 + n, "c"); P(b, 10 + n, "c"); });
    for (let x = 7; x <= 26; x++) { if ((x - 7) % 5 < 3) P(x, 22, "C"); P(x, (x - 7) % 5 < 3 ? 23 : 22, "c"); }
    H(15, 21, 10, "c"); line(g, 18, 11, 14, 20, "c"); line(g, 19, 11, 22, 20, "c");
  }
});
const one = (rows, extra = {}) => ({ frames: [rows], pal: NP_PAL, scale: 1, ...extra });
const many = (frames, extra = {}) => ({ frames, pal: NP_PAL, scale: 1, ...extra });
const ROAD_LOOKS = ["fine", "rain", "wind", "hot"];
const ART = {
  ...Object.fromEntries(Object.entries(KIN).flatMap(([k, v]) => [[k, kinSheet(v)], [`${k}-hot`, kinSheet(v)]])),
  ...Object.fromEntries(["drum", "young", "old"].flatMap((w) => ROAD_LOOKS.map((l) => [`${w}-${l}`, roadSheet(w, l)]))),
  ...Object.fromEntries(ROAD_LOOKS.map((l) => [`old-${l}-bare`, roadSheet("old", l, true)])),
  skins: { frames: Array(6).fill(skinRows()), pal: NP_PAL, ring: false },
  hatsnow: { frames: Array(6).fill(hatSnow()), pal: NP_PAL, ring: false },
  wheat: many([...WHEAT_H.map((h) => wheatRows(h, false)), wheatRows(16, true)]),
  dish: many(DISHES.map((d, i) => dishRows(i))),
  table: many([0, 1, 2, 3].map(tableRows)),
  candle: many([candleRows(false), candleRows(true)]),
  holly: one(HOLLY), cloth: one(CLOTH), sheet: one(SHEET), chest: one(CHEST), sprig: one(SPRIG), stable: one(STABLE),
  manger: many(MANGER), santon: many(CARRIED.map((s, i) => santonRows(i))), mouse: many(MOUSE),
  win: many([winRows(false), winRows(true)]), shutter: one(shutterRows()), branch: many(BRANCH), fall: many([0, 1, 2].map(fallRows), { ring: false }),
  frost: one(frostRows(), { ring: false }), cup: many(CUP), lamp: one(LAMP), spoon: one(SPOON), drop: one(DROP), parcel: one(PARCEL),
  fingers: many([0, 1, 2, 3, 4, 5].map(fingerRows)), nut: one(NUT), fig: one(FIG), nougat: one(SLAB), half: one(HALF), infant: one(INFANT), paper: one(PAPER), loaf: one(LOAF), basket: one(BASKET), knife: one(KNIFE), roast: one(ROAST), cloak: one(CLOAK), date: one(DATE_FRUIT), bread: one(BREAD), mandarin: one(MANDARIN),
  note: one(NOTE),
  cart: many(["fine", "rain", "wind", "snow", "hot"].flatMap((l) => [0, 1, 2, 3, 4, 5].map((i) => cartRows(i % 3, l, i > 2)))),
};
const sprites = lazyArt(ART);
const CART_LOOKS = ["fine", "rain", "wind", "snow", "hot"];

// ---- the story, pure
// By cell (small hours, dawn, morning, afternoon, dusk, night): the scenes, in turn.
const TABLE_OF = {
  lead: [["moonlit"], ["water"], ["water", "santon"], ["santon", "water"], ["santon"], ["moonlit"]],
  eve: [["moonlit"], ["water"], ["cupboard"], ["cupboard"], ["lay"], ["thirteen", "lamb"]],
  christmas: [["manger"], ["manger"], ["feast"], ["feast"], ["feast"], ["moonlit"]],
  after: [["moonlit"], ["moonlit"], ["crumbs"], ["crumbs"], ["crumbs"], ["moonlit"]],
};
const whichDay = (ctx) => (ctx.part === "lead" ? "lead" : ctx.part === "after" ? "after" : ctx.dayIndex ? "christmas" : "eve");
function plan(ctx, st = {}) {
  const k = cell(ctx), when = whichDay(ctx), day = when === "lead" ? Math.max(0, Math.min(6, 7 - ctx.daysToDay)) : 7;
  let scenes = TABLE_OF[when][k];
  if (ctx.family === "storm") scenes = scenes.filter((s) => s !== "lamb");
  const set = when !== "lead" || !!st.set || k >= 4;
  const santons = when === "lead" ? day + (set ? 1 : 0) : 7; // santons of days, the 23rd's being Mary and Joseph
  const manger = when === "after" || (when === "christmas" && (k >= 2 || !!st.child));
  const eveLaid = when === "eve" && (k === 5 || !!st.laid);
  const cloths = eveLaid ? 3 : when === "christmas" ? 2 : when === "after" ? 1 : 0;
  const dishes = when === "eve" ? (st.dishes ? 13 : 0) : when === "christmas" ? (k < 2 ? 13 : 8) : when === "after" ? (ctx.dayIndex ? 3 : 6) : 0;
  const onTable = eveLaid || when === "christmas" || when === "after";
  return { cell: k, when, day, scenes, opener: scenes.length > 1 ? scenes[0] : null, scene: scenes[scenes.length - 1], set, santons, manger, cloths, dishes, wheat: WHEAT_H[day], wheatAt: onTable ? "table" : "sill", candles: eveLaid };
}
function weatherOf(ctx) {
  const f = ctx.family, hot = ctx.band === "hot", wet = f === "rain" || f === "storm", wind = !wet && (ctx.condition === "windy" || ctx.condition === "windy-variant");
  const snow = f === "snow", dark = ctx.phase === "dusk" || ctx.phase === "night", fog = f === "fog";
  const sky = fog ? "#dfe3e6" : wet ? (dark ? "#333c50" : "#7f8ea0") : snow ? (dark ? "#3e4766" : "#b9c4d3")
    : { night: "#1f2b52", dawn: "#d9a3a8", morning: "#a5d2ef", afternoon: "#85bfe8", dusk: "#6a608c" }[ctx.phase] || "#85bfe8";
  return {
    sky, hot, wet, wind, snow, fog, storm: f === "storm", freezing: ctx.band === "freezing",
    road: wet ? "rain" : wind ? "wind" : hot ? "hot" : "fine",
    cart: wet ? "rain" : snow ? "snow" : wind ? "wind" : hot ? "hot" : "fine",
    fall: f === "rain" ? 0 : f === "storm" ? 1 : snow ? 2 : -1,
    moon: ctx.phase === "night" && (f === "clear" || f === "partly"),
  };
}

// ---- the room: one box on a card. Heights are px above the card's edge.
const H0 = 88;
// x of each piece in the box; null: not there (a narrow card shows one piece)
function layout(narrow, scene) {
  if (!narrow) return { mode: "full", w: 256, chest: 0, table: 116, win: 202, cup: 88 };
  const mode = scene === "water" ? "window" : scene === "cupboard" ? "cupboard" : ["lay", "thirteen", "feast", "lamb"].includes(scene) ? "table" : "crib";
  if (mode === "window") return { mode, w: 150, chest: null, table: null, win: 62, cup: null };
  if (mode === "cupboard") return { mode, w: 150, chest: null, table: null, win: null, cup: 30 };
  if (mode === "table") return { mode, w: 150, chest: null, table: 33, win: null, cup: null };
  return { mode, w: 150, chest: 0, table: null, win: null, cup: null };
}
// the crib: where each santon stands (x in the chest, its foot above the card)
const PLACE = [[0, 22], [10, 22], [71, 22], [81, 22], [5, 30], [76, 30], [33, 25], [48, 25]];
const santonsIn = (n) => [0, 1, 2, 3, 4, 5, 6, 7].filter((i) => (i === 7 ? n >= 7 : i === 6 ? n >= 6.5 : i < n));
const WHEAT_X = [2, 19, 36]; // the saucers on the sill, x in the window
// the saucers close together at one end, the candles beside them, the rest free for the family
const BACK = [1, 15, 29], CANDLE_X = [47, 53, 59], FRONT = [[0, 6], [2, 12]]; // on the table: saucers, candles, the two rows of dishes [x, foot row]
const DISH_AT = Array.from({ length: 13 }, (_, i) => (i < 7 ? [1 + i * 12, 8] : [7 + (i - 7) * 12, 15]));
const SILL = 24, TABLE_TOP = 30; // the sill's and the table's (its box's) height
const at = (sp, f, x, h, o) => frameHtml(sp, f, x, H0 - h - (sp.h - 0), o); // a picture whose foot is h px up
function tableHtml(S, d) {
  let h = at(S.table, d.cloths, -1, -1, { attrs: `data-cloths="${d.cloths}"` });
  const top = H0 - TABLE_TOP;
  if (d.wheatAt === "table") for (let i = 0; i < d.saucers; i++) h += frameHtml(S.wheat, d.ribbon ? 8 : d.day, BACK[i], top + 5 - S.wheat.h, { attrs: 'data-wheat="table"' });
  if (d.holly) h += frameHtml(S.holly, 0, 64, top + 3 - S.holly.h, { attrs: "data-holly" });
  if (d.roast) h += frameHtml(S.roast, 0, 72, top - 3, { attrs: "data-roast" });
  for (let i = 0; i < d.candles; i++) {
    const x = CANDLE_X[i] - 3, y = top + 4 - S.candle.h;
    if (d.lit > i) h += steadyGlowHtml(26, x + 3, y + 3, { opacity: 0.8 });
    h += frameHtml(S.candle, d.lit > i ? 1 : 0, x, y, { attrs: `data-candle="${d.lit > i ? 1 : 0}"` });
  }
  const shown_ = d.pick || DISHES.map((_, i) => i).slice(0, d.dishes);
  for (const i of shown_) h += !i && d.broken ? `<div data-plate style="position:absolute;left:${DISH_AT[0][0]}px;top:${top + DISH_AT[0][1] + 4}px;width:9px;height:3px;background:#f7f6f1;border:1px solid #8d939c;border-radius:3px"></div>` : frameHtml(S.dish, i, DISH_AT[i][0] - 1, top + DISH_AT[i][1] - 1, { attrs: `data-dish="${i}"` });
  if (d.knife) h += frameHtml(S.knife, 0, 68, top + 1, { attrs: "data-knife-down" });
  if (d.nougat) h += frameHtml(S.nougat, 0, 46, top, { attrs: 'data-nougat="on the table"' });
  if (d.pile) for (let i = 0; i < d.pile; i++) h += frameHtml(S.cloth, 0, 52, top - 3 - i * 4, { attrs: "data-pile" });
  return h;
}
function roomHtml(S, d) {
  const L = d.layout, W = d.wx;
  let h = "";
  if (L.win != null) {
    const x = L.win, y = H0 - SILL - 46;
    if (d.moonlit) h += steadyGlowHtml(72, x + 26, H0 - 36, { bg: "radial-gradient(circle,rgba(190,215,255,.6),rgba(170,200,255,0) 70%)" });
    let pane = `<div data-sky="${W.sky}" style="position:absolute;inset:0;background:${W.sky}"></div>`;
    if (W.moon) pane += `<div data-moon style="position:absolute;left:8px;top:6px;width:11px;height:11px;border-radius:6px;background:#f4f1d8"></div>`;
    pane += `<div data-branch style="position:absolute;left:20px;top:4px;width:32px;height:36px;transform-origin:30px 30px">${frameHtml(S.branch, W.snow ? 1 : 0, 0, 0)}</div>`;
    if (W.fall >= 0) pane += `<div data-fall="${W.fall}" style="position:absolute;left:0;top:-12px">${frameHtml(S.fall, W.fall, 0, 0)}</div>`;
    if (W.fog) pane += `<div data-fog style="position:absolute;inset:0;background:rgba(232,235,238,.85)"></div>`;
    if (W.freezing) pane += frameHtml(S.frost, 0, 0, 0, { attrs: "data-frost" });
    if (W.storm) pane += frameHtml(S.shutter, 0, 1, -2, { attrs: "data-shutter" }) + frameHtml(S.shutter, 0, 35, -2, { attrs: "data-shutter" });
    h += `<div data-pane style="position:absolute;left:${x + 2}px;top:${y + 3}px;width:48px;height:43px;overflow:hidden">${pane}</div>`;
    h += frameHtml(S.win, W.hot ? 1 : 0, x, y - 1, { attrs: `data-window="${W.hot ? "open" : "shut"}"` });
    if (W.snow) h += `<div data-sillsnow style="position:absolute;left:${x}px;top:${y + 45}px;width:54px;height:3px;background:#fff;border-radius:2px"></div>`;
    for (let i = 3 - (d.sill || 0); i < 3; i++) h += frameHtml(S.wheat, d.day, x + WHEAT_X[i] - 1, H0 - SILL - S.wheat.h + 1, { attrs: `data-wheat="sill" data-high="${d.wheat}"` });
  }
  if (L.chest != null) {
    const x = L.chest;
    if (d.moonlit) h += steadyGlowHtml(96, x + 46, H0 - 38, { bg: "radial-gradient(circle,rgba(190,215,255,.75),rgba(170,200,255,0) 70%)", attrs: "data-moonlight" });
    h += at(S.chest, 0, x, 0);
    h += at(S.sprig, 0, x - 1, 28) + at(S.sprig, 0, x + 83, 28);
    h += at(S.stable, 0, x + 21, 24, { attrs: "data-stable" });
    if (d.scene === "lay" && !d.sprigAway) h += at(S.holly, 0, x + 76, 26, { attrs: "data-sprig" });
    // the ones behind first
    for (const i of santonsIn(d.santons).sort((p, q) => PLACE[q][1] - PLACE[p][1])) h += at(S.santon, i, x + PLACE[i][0] - 1, PLACE[i][1] - 1, { attrs: `data-santon="${CARRIED[i]}"`, flip: (d.turned || []).includes(i) });
    h += at(S.manger, d.manger ? 1 : 0, x + 39, 21, { attrs: `data-manger="${d.manger ? 1 : 0}"` });
  }
  if (L.table != null) h += `<div data-table style="position:absolute;left:${L.table}px;top:0;width:86px;height:${H0}px">${tableHtml(S, d)}</div>`;
  return h;
}
const moveRoom = (run) => (el, d) => {
  const f = el.querySelector("[data-fall]"), b = el.querySelector("[data-branch]");
  if (f) run.fx(f, [{ transform: "translateY(0px)" }, { transform: "translateY(12px)" }], { duration: d.wx.fall === 2 ? 2400 : d.wx.fall === 1 ? 380 : 620, iterations: Infinity });
  if (b && (d.wx.wind || d.wx.storm)) run.fx(b, [{ transform: "rotate(-9deg)" }, { transform: "rotate(10deg)" }], { duration: 420, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
};

// ---- where
function choose(cards, own) {
  const list = (w) => {
    const ok = cards.filter((c) => c.width >= w && c.room >= H0 && c.top < innerHeight * 0.95);
    const l = ok.some((c) => c.el !== own) ? ok.filter((c) => c.el !== own) : ok;
    return blankFirst(byTop(l), { w: w > 250 ? 256 : 150, up: H0 - 2 });
  };
  const wide = list(260)[0];
  if (wide) return { c: wide, narrow: false };
  const small = list(200)[0];
  return small ? { c: small, narrow: true } : null;
}
function roadCard(cards, roomEl) {
  const ok = cards.filter((c) => c.width >= 200 && c.room >= 62 && c.top < innerHeight * 0.97);
  return byTop(ok.filter((c) => c.el !== roomEl))[0] || ok[0] || null;
}
function stage(run, H, card, narrow, scene, data) {
  const L = layout(narrow, scene);
  if (H.room && propLive(H.room) && firstBox(H.room) && H.mode === L.mode) { Object.assign(H.room.data, data, { layout: L }); DECOR.redraw(H.room); }
  else {
    if (H.room) DECOR.retire(H.room);
    H.mode = L.mode;
    H.room = run.decorate({
      id: "np-room", zone: "centre-top", at: 0.5, inset: 0, sink: 2, w: L.w, h: H0, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
      data: { ...data, layout: L }, draw: (b) => { b.el.innerHTML = roomHtml(sprites(), b.data); moveRoom(run)(b.el, b.data); },
    });
  }
  return firstBox(H.room);
}

// ---- hands, things and people
// A person is a body (a sprite without arms) and two arms, each in a layer of
// its own that goes wherever the body goes. The hand is the end of the sleeve;
// a thing held rides on the hand, and leaves it only onto a surface, into
// another hand or into the mouth.
const SPEED = 80, ARM = 24; // px/s; how far to the side a hand goes before the figure steps nearer
const GRAN = { name: "grandmother" }; // her actor's name
const SLEEVE = { gran: "#66496f", father: "#dcd5c4", boy: "#31598f", girl: "#9c2b27" };
const xOf = (p) => ({ transform: `translate(${Math.round(p[0])}px,${Math.round(p[1])}px)` });
// hands: width, height
const SHAPES = { fist: [7, 7], flat: [12, 5], up: [5, 12], two: [5, 4], point: [11, 5], fingers: [16, 17] };
function div(css) {
  const e = document.createElement("div");
  e.style.cssText = `position:absolute;left:0;top:0;${css}`;
  return e;
}
const stageDiv = (X, css) => {
  const e = div(css);
  e.dataset.sfTied = "";
  X.run.stage.appendChild(e);
  X.things.add(e);
  return e;
};
const drop_ = (X, el) => { X.things.delete(el); el.remove(); };
// A thing on the stage, its middle at p.
function thing(X, sp, f, p, z = 5, attr = "") {
  const el = frameEl(sp, f, 0, 0, { attrs: attr });
  el.style.cssText += `;left:0;top:0;z-index:${z};transform:${xOf([p[0] - sp.w / 2, p[1] - sp.h / 2]).transform}`;
  el.dataset.sfTied = "";
  X.run.stage.appendChild(el);
  X.things.add(el);
  el.np = { sp, p: [...p] };
  return el;
}
function moveThing(X, el, to, ms) {
  const { sp, p } = el.np;
  el.np.p = [...to];
  return X.C.move(el, [p, to].map((q) => xOf([q[0] - sp.w / 2, q[1] - sp.h / 2])), ms, "ease-in-out");
}
// fade a thing of the stage in or out
function fade(X, el, on, ms = 350) {
  el.style.opacity = on ? 0 : 1;
  return $(X.C.move(el, [{ transform: el.style.transform || "none", opacity: on ? 0 : 1 }, { transform: el.style.transform || "none", opacity: on ? 1 : 0 }], ms));
}

// x from the figure's middle, height above its feet → inside its layer
const local = (a, p) => [a.w / 2 + p[0], a.h - 2 - p[1]];
const world = (a, p) => [a.x + p[0], a.y - p[1]];
const shoulderOf = (arm) => [arm.side * 5, arm.a.sh - arm.a.low];
const restOf = (arm) => [arm.side * 9, arm.a.hip + 1 - arm.a.low];
const halfway = (s, p) => [(s[0] + p[0]) / 2, (s[1] + p[1]) / 2];
// near: the angle of the step before, so that a turn never goes the long way round
const segment = (a, s, p, near = {}) => {
  const u = local(a, s), v = local(a, p);
  let turn = Math.atan2(v[1] - u[1], v[0] - u[0]);
  if (near.turn != null) turn += 2 * Math.PI * Math.round((near.turn - turn) / (2 * Math.PI));
  near.turn = turn;
  return { transform: `translate(${u[0].toFixed(1)}px,${(u[1] - 3).toFixed(1)}px) rotate(${turn.toFixed(4)}rad) scaleX(${(Math.hypot(v[0] - u[0], v[1] - u[1]) / 100).toFixed(3)})` };
};
const handAt = (arm, p) => { const [w, h] = SHAPES[arm.shape], q = local(arm.a, p); return xOf([q[0] - w / 2, q[1] - h / 2]); };
const itemAt = (arm, p) => { const it = arm.item, q = local(arm.a, p); return xOf([q[0] + it.off[0] - it.w / 2, q[1] + it.off[1] - it.h / 2]); };
function draw(arm) {
  const s = shoulderOf(arm), e = arm.e || halfway(s, arm.p);
  Object.assign(arm.up.style, segment(arm.a, s, e));
  Object.assign(arm.fore.style, segment(arm.a, e, arm.p));
  Object.assign(arm.hand.style, handAt(arm, arm.p));
  if (arm.item) Object.assign(arm.item.el.style, itemAt(arm, arm.p));
}
// the hand's shape; n: the fingers held up
function shape(X, arm, kind, n) {
  arm.shape = kind;
  const [w, h] = SHAPES[kind], fingers = kind === "fingers";
  Object.assign(arm.hand.style, { width: `${w}px`, height: `${h}px`, background: fingers ? "none" : "#e8b48a", border: fingers ? "0" : "1px solid #3a2a24" });
  arm.hand.innerHTML = fingers ? frameHtml(X.S.fingers, n, 0, 0) : "";
  if (fingers) arm.hand.dataset.fingers = n;
  else delete arm.hand.dataset.fingers;
  draw(arm);
}
function newArm(X, a, side) {
  const layer = stageDiv(X, `width:${a.w}px;height:${a.h}px;transform:translate(-999px,-999px);z-index:${a.z};pointer-events:none`);
  const sl = SLEEVE[a.who], bg = X.wx.hot ? "#e8b48a" : sl;
  const seg = (c) => layer.appendChild(div(`width:100px;height:6px;box-sizing:border-box;border:solid #3a2a24;border-width:1px 0;transform-origin:0 50%;background:${c}`));
  const up = seg(sl), fore = seg(bg), hand = layer.appendChild(div("box-sizing:border-box;border-radius:2px"));
  hand.dataset.npHand = a.who;
  const arm = { a, side, layer, up, fore, hand, e: null, item: null, shape: "fist" };
  arm.p = restOf(arm);
  shape(X, arm, "fist");
  return arm;
}
// A figure of the family: behind the table, or before it.
function person(X, who, front) {
  const sp = X.S[X.wx.hot ? `${who}-hot` : who], z = front ? 4 : 1;
  const a = X.C.actor(sp, who === "gran" ? GRAN.name : who, { speed: SPEED, cycle: 520, dress: (el) => { el.style.zIndex = z; if (X.wx.hot) el.dataset.sleeves = "rolled"; LOOKS.dress(X.run, el, X.inLook, {}); } });
  Object.assign(a, { who, z, low: 0, hip: sp.h - 4 - 2 * KIN[who].hip, sh: sp.h - 22 });
  a.arms = [newArm(X, a, -1), newArm(X, a, 1)];
  [a.left, a.right] = a.arms;
  return a;
}
const layers = (a) => [a.el, ...a.arms.map((m) => m.layer)];
const slide = (X, a, kf, ms) => $(Promise.all(layers(a).map((el) => X.C.move(el, kf, ms))).then((r) => r.every(Boolean)));
function place(X, a, x, d = a.d) {
  X.C.place(a, x, X.floor, d);
  a.arms.forEach((m) => Object.assign(m.layer.style, X.C.at(a, x, a.y)));
}
// a pose of the body; the arms follow their shoulders
function pose(X, a, f, d = a.d) {
  X.C.pose(a, f, d);
  const was = a.arms.map((m) => m.p.join() === restOf(m).join());
  a.low = f === F.crouch ? 2 * (KIN[a.who].h - KIN[a.who].hip - 3) : 0;
  a.arms.forEach((m, i) => { if (was[i]) m.p = restOf(m); m.layer.style.visibility = f === F.sheep ? "hidden" : ""; draw(m); });
}
const lift = (arm, z) => { arm.layer.style.zIndex = z == null ? arm.a.z : z; };
const depth = (a, z) => { a.z = z; a.el.style.zIndex = z; a.arms.forEach((m) => lift(m)); };
const quiet = (p) => { p.catch(() => {}); return p; };
// The hand to p (from the figure's middle, above its feet); e: the elbow.
function arm_(X, arm, p, ms = 500, e = null) {
  const a = arm.a, s = shoulderOf(arm), from = arm.p, via = arm.e || halfway(s, from), to = e || halfway(s, p);
  const ts = Array.from({ length: 9 }, (_, i) => i / 8), between = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t];
  const P = ts.map((t) => between(from, p, t)), E = ts.map((t) => between(via, to, t));
  arm.p = [...p];
  arm.e = e && [...e];
  const upper = {}, lower = {};
  // often nobody waits for an arm: when the pass stops, its stop is nobody's error
  return quiet($(Promise.all([
    X.C.move(arm.up, E.map((q) => segment(a, s, q, upper)), ms),
    X.C.move(arm.fore, E.map((q, i) => segment(a, q, P[i], lower)), ms),
    X.C.move(arm.hand, P.map((q) => handAt(arm, q)), ms),
    arm.item ? X.C.move(arm.item.el, P.map((q) => itemAt(arm, q)), ms) : true,
  ]).then((r) => r.every(Boolean))));
}
const home = (X, arm, ms = 400) => quiet(arm_(X, arm, restOf(arm), ms).then((ok) => { lift(arm); return ok; }));
// The hand to a point of the screen; a figure too far off steps nearer.
async function reach(X, arm, at_, ms = 600, o = {}) {
  const a = arm.a;
  let walk = true;
  if (!o.stay && Math.abs(at_[0] - a.x) > ARM) walk = go(X, a, at_[0] - Math.sign(at_[0] - a.x) * 18);
  return together(walk, arm_(X, arm, [at_[0] - a.x, a.y - at_[1]], ms, o.elbow));
}
// Put el (w × h) into the hand, its middle off from the hand's.
function take(arm, el, w, h, off = [0, 0]) {
  arm.layer.insertBefore(el, arm.hand);
  el.style.zIndex = "";
  arm.item = { el, w, h, off };
  draw(arm);
  return el;
}
// a thing too small to be seen behind the hand lies on it
const onTop = (arm, el) => arm.layer.appendChild(el);
const hold = (X, arm, sp, f, off, attr = "") => take(arm, frameEl(sp, f, 0, 0, { attrs: attr }), sp.w, sp.h, off);
const middleOf = (arm) => { const q = world(arm.a, arm.p); return [q[0] + arm.item.off[0], q[1] + arm.item.off[1]]; };
// into another hand, where it is
function pass_(from, to) {
  const it = from.item, m = middleOf(from), q = world(to.a, to.p);
  from.item = null;
  take(to, it.el, it.w, it.h, [m[0] - q[0], m[1] - q[1]]);
}
// let go of it: onto a surface (→ the thing, on the stage), or gone
function letGo(X, arm, z = 5) {
  const it = arm.item, m = middleOf(arm);
  arm.item = null;
  it.el.style.zIndex = z;
  it.el.style.transform = xOf([m[0] - it.w / 2, m[1] - it.h / 2]).transform;
  it.el.dataset.sfTied = "";
  X.run.stage.appendChild(it.el);
  X.things.add(it.el);
  it.el.np = { sp: it, p: m };
  return it.el;
}
const gone = (arm) => { arm.item.el.remove(); arm.item = null; };
// to the mouth, and gone
async function eat(X, arm) {
  const a = arm.a;
  await arm_(X, arm, [a.d * 6, a.sh + 6], 600);
  await pause(X, 400);
  gone(arm);
  await home(X, arm);
}
// onto the card at its end on side s (-1 left), fade in, walk to x
async function enter(X, a, x, s) {
  const c = X.card, edge = s < 0 ? c.l + 14 : c.r - 14;
  place(X, a, edge, -s);
  pose(X, a, F.stand, -s);
  const at_ = X.C.at(a, edge, a.y);
  await slide(X, a, [{ ...at_, opacity: 0 }, { ...at_, opacity: 1 }], 300);
  layers(a).forEach((el) => (el.style.opacity = 1));
  await go(X, a, x);
  return a;
}
async function go(X, a, x, speed = SPEED) {
  if (Math.abs(x - a.x) < 2) return true;
  const d = Math.sign(x - a.x), from = a.x, ms = (Math.abs(x - a.x) / speed) * 1000;
  pose(X, a, F.stand, d);
  X.C.pose(a, -1, d);
  a.x = x;
  await slide(X, a, [X.C.at(a, from, a.y), X.C.at(a, x, a.y)], ms);
  pose(X, a, F.stand, d);
  return true;
}
async function depart(X, a, s) {
  const c = X.card, edge = s < 0 ? c.l + 14 : c.r - 14;
  await go(X, a, edge);
  const at_ = X.C.at(a, edge, a.y);
  await slide(X, a, [{ ...at_, opacity: 1 }, { ...at_, opacity: 0 }], 300);
  a.el.remove();
  a.arms.forEach((m) => drop_(X, m.layer));
  return true;
}
// Several leave by one end, the nearest first, a body apart.
async function allOff(X, list, s) {
  const order = list.filter(Boolean).sort((p, q) => (q.x - p.x) * s);
  await Promise.all(order.map(async (a, i) => { await $(X.C.wait(i * 650)); await depart(X, a, s); }));
}
const together = (...list) => Promise.all(list);
const pause = (X, ms) => $(X.C.wait(ms));
const record = (X, k, v) => diaryMark(X.D, k, v);
const redraw = (X, more) => {
  Object.assign(X.H.room.data, more);
  DECOR.redraw(X.H.room);
  if (X.front) X.front.innerHTML = tableHtml(X.S, X.H.room.data);
};
// screen places
const tx = (X, x) => X.bx + X.L.table + x, up = (X, h) => X.floor - h;
const atDish = (X, i) => [tx(X, DISH_AT[i][0] + 5), up(X, TABLE_TOP - DISH_AT[i][1] - 4)];

// ---- the scenes
async function water(X) {
  const { S, L } = X, wx0 = X.bx + L.win;
  const pour = person(X, L.mode === "full" ? "boy" : "gran", true), girl = person(X, "girl", true);
  const hand = pour.right, sill = up(X, SILL), mid = (i) => wx0 + WHEAT_X[i] + 6, top = sill - X.P.wheat - 10;
  hold(X, hand, S.spoon, 0, [6, -1], "data-spoon");
  arm_(X, hand, [13, pour.sh - 4], 1);
  await enter(X, pour, wx0 - 18, -1);
  for (let i = 0; i < 3; i++) {
    await reach(X, hand, [mid(i) - 10, top], 700);
    for (let k = 0; k < 3; k++) {
      const d = thing(X, S.drop, 0, [mid(i), top + 2], 5, "data-drop");
      await $(moveThing(X, d, [mid(i), sill - 6], 420));
      drop_(X, d);
      await pause(X, 120);
    }
  }
  // he steps back, the spoon in his hand, to let her at the sill
  await arm_(X, hand, [13, pour.sh - 4], 400);
  await go(X, pour, wx0 - 44);
  pose(X, pour, F.stand, 1);
  // the girl measures the wheat with her hand upright beside it
  await enter(X, girl, wx0 - 12, 1);
  pose(X, girl, F.stand, 1);
  const g = girl.right, side = wx0;
  shape(X, g, "up");
  g.hand.dataset.measure = "hand";
  await reach(X, g, [side, sill - 4], 900, { stay: true });
  await pause(X, 700);
  await reach(X, g, [side, sill - X.P.wheat - 3], 1000, { stay: true });
  await pause(X, 900);
  // and shows him the height, one flat hand over the other
  pose(X, girl, F.stand, -1);
  const gap = Math.max(9, X.P.wheat);
  shape(X, g, "flat");
  shape(X, girl.left, "flat");
  girl.el.dataset.npSpan = X.P.wheat;
  delete g.hand.dataset.measure;
  await together(arm_(X, girl.left, [-18, 15], 600), arm_(X, g, [-18, 15 + gap], 600, [-2, 14 + gap]));
  await pause(X, 2000);
  delete girl.el.dataset.npSpan;
  shape(X, g, "fist");
  shape(X, girl.left, "fist");
  await together(home(X, girl.left), home(X, g));
  // herself against the window's frame, a flat hand on her head
  await go(X, girl, wx0 - 9);
  pose(X, girl, F.stand, -1);
  shape(X, g, "flat");
  girl.el.dataset.npPose = "measure";
  await arm_(X, g, [1, girl.h - 2], 700, [16, girl.h - 8]);
  await pause(X, 2600);
  shape(X, g, "fist");
  await home(X, g);
  delete girl.el.dataset.npPose;
  await depart(X, girl, 1);
  await depart(X, pour, -1);
}
// the boy takes a santon's pose: [left hand, left elbow, right hand, right elbow]
function mimic(X, a, k) {
  const h = a.sh, w = a.hip;
  if (k === 1) return pose(X, a, F.sheep, -1); // on all fours
  const P = [
    [[-16, h - 2], [-11, h - 10], null, null], // a shepherd with his crook
    null,
    [[-6, w + 2], [-17, w + 6], [6, w + 2], [17, w + 6]], // hands on hips
    [[-2, h + 3], [-15, h - 2], [9, h + 3], [15, h - 6]], // a sack on his shoulder
    [[-7, w + 4], [-14, w + 9], [7, w + 4], [14, w + 9]], // the drum before him
    [[-17, a.h], [-13, h], [17, a.h], [13, h]], // both arms up
  ][k];
  if (P[0]) arm_(X, a.left, P[0], 500, P[1]);
  if (P[2]) arm_(X, a.right, P[2], 500, P[3]);
}
// the parcel, open: the paper spread, the santon standing in it
function openParcel(X, k) {
  const { S } = X, el = div("width:24px;height:22px");
  el.innerHTML = frameHtml(S.paper, 0, 0, 13) + frameHtml(S.santon, k, 5, 0, { attrs: 'data-in-paper=""' });
  el.dataset.carried = "santon";
  el.dataset.parcel = "open";
  return el;
}
async function santon(X) {
  const { S, L, P, D } = X, cx = X.bx + L.chest, full = L.mode === "full";
  const day = P.day, fresh = !P.set, mine = fresh ? day : day ? (D.st.q = ((D.st.q || 0) + 1)) % day : 0;
  const gran = person(X, "gran", false), girl = person(X, "girl", true), boy = full ? person(X, "boy", true) : null;
  const gx = cx + 110, spotX = (i) => cx + PLACE[i][0] + 5, footUp = (i) => PLACE[i][1];
  if (fresh) {
    // the girl brings the parcel in both hands
    hold(X, girl.left, S.parcel, 0, [8, -1], 'data-parcel="1"');
    arm_(X, girl.left, [-8, girl.sh - 3], 1, [-13, girl.sh - 10]);
    arm_(X, girl.right, [8, girl.sh - 3], 1, [13, girl.sh - 10]);
    await enter(X, gran, gx, 1);
    await enter(X, girl, gx + 30, 1);
    pose(X, girl, F.stand, -1);
    pose(X, gran, F.stand, 1);
    await pause(X, 600);
    // into the grandmother's hand
    const meet = [gx + 16, up(X, 28)];
    lift(gran.right, 5);
    await arm_(X, girl.left, [-16, 24], 500);
    await reach(X, gran.right, [meet[0] - 4, meet[1]], 500, { stay: true });
    pass_(girl.left, gran.right);
    await together(home(X, girl.left), home(X, girl.right));
    await go(X, girl, gx + 42);
    pose(X, girl, F.stand, -1);
    await arm_(X, gran.right, [9, 24], 400);
    // she folds the paper open
    lift(gran.left, 5);
    await reach(X, gran.left, [gran.x + 6, up(X, 28)], 500, { stay: true });
    await pause(X, 400);
    gone(gran.right);
    const wrap = openParcel(X, Math.min(6, mine));
    take(gran.right, wrap, 24, 22, [3, -9]);
    await reach(X, gran.left, [gran.x + 2, up(X, 29)], 700, { stay: true });
    await home(X, gran.left);
    await pause(X, 1600);
    // the girl takes the santon
    const fm = middleOf(gran.right);
    await reach(X, girl.left, [fm[0] + 6, fm[1] - 1], 700, { stay: true });
    await pause(X, 300);
    const fig = frameEl(S.santon, Math.min(6, mine), 0, 0, { attrs: 'data-carried="santon"' });
    wrap.lastChild.remove();
    delete wrap.dataset.carried;
    const at_ = world(girl, girl.left.p);
    take(girl.left, fig, S.santon.w, S.santon.h, [fm[0] + 0 - at_[0], fm[1] - 2 - at_[1]]);
    await arm_(X, girl.left, [-12, girl.sh], 500);
    // the paper is put on the table (or stays in her hand)
    if (L.table != null) {
      // behind the girl, to the far part of the table, where it lies flat
      lift(gran.right, 3);
      await go(X, gran, tx(X, 52));
      pose(X, gran, F.stand, 1);
      await reach(X, gran.right, [tx(X, 66), up(X, TABLE_TOP - 3)], 600, { stay: true });
      const paper = letGo(X, gran.right, 3);
      paper.dataset.paper = "on the table";
      await home(X, gran.right);
    } else await arm_(X, gran.right, [9, gran.hip + 3], 500);
    pose(X, girl, F.stand, -1);
    // she looks for a place, sets it in the moss, turns it round
    const g = girl.left;
    const set = async (i, shownThen) => {
      const stand = spotX(i) + 19, p = [spotX(i), up(X, footUp(i) + 9)];
      await go(X, girl, Math.min(stand + 14, gx - 2), 60);
      pose(X, girl, F.stand, -1);
      await arm_(X, g, [-17, footUp(i) + 9], 500);
      await pause(X, 600);
      await go(X, girl, stand, 45);
      pose(X, girl, F.stand, -1);
      g.item.off = [0, 0];
      await reach(X, g, p, 1100, { stay: true });
      await pause(X, 500);
      // round, so that it looks the other way
      const face = g.item.el.firstChild;
      face.dataset.turned = "";
      X.run.fx(face, [{ transform: "scaleX(1)" }, { transform: "scaleX(.15)", offset: 0.5 }, { transform: "scaleX(-1)" }], { duration: 900, fill: "forwards" });
      await pause(X, 1500);
      redraw(X, { santons: shownThen, turned: [...(X.H.room.data.turned || []), i] });
      gone(g);
      await home(X, g);
    };
    await go(X, gran, L.table != null ? tx(X, 34) : cx + 128);
    if (day < 6) await set(day, day + 1);
    else {
      await set(6, 6.5);
      // Joseph, from the grandmother's hand into the girl's
      await go(X, gran, cx + 96);
      pose(X, gran, F.stand, -1);
      await arm_(X, gran.left, [-2, gran.hip + 2], 300);
      hold(X, gran.left, S.santon, 7, [0, -5], 'data-carried="santon"');
      await arm_(X, gran.left, [-18, 30], 500);
      await go(X, girl, gran.x - 36);
      pose(X, girl, F.stand, 1);
      const m = middleOf(gran.left);
      await reach(X, girl.right, [m[0] - 1, m[1] + 6], 500, { stay: true });
      pass_(gran.left, girl.right);
      await home(X, gran.left);
      await arm_(X, girl.left, [3, girl.sh - 2], 400);
      await arm_(X, girl.right, [3, girl.sh - 2], 400);
      pass_(girl.right, girl.left);
      await home(X, girl.right);
      await set(7, 7);
    }
    record(X, "set", true);
  } else {
    await enter(X, gran, gx, 1);
    await enter(X, girl, gx + 30, 1);
  }
  // they step back and look; the boy copies the figure
  await together(go(X, gran, gx - 4), (async () => { await pause(X, 300); await go(X, girl, gx + 30); })());
  pose(X, gran, F.stand, -1);
  pose(X, girl, F.stand, -1);
  const copies = day < 6 || !fresh, k = Math.min(mine, 5);
  if (boy) {
    await enter(X, boy, gx + 66, 1);
    pose(X, boy, F.stand, -1);
    await pause(X, 600);
    if (copies) {
      mimic(X, boy, k);
      boy.el.dataset.npPose = CARRIED[k];
    }
  }
  await pause(X, 1800);
  if (copies) {
    // one finger up, then she points at the right one
    const g = gran.left;
    gran.el.dataset.npPose = "one";
    shape(X, g, "fingers", 1);
    await arm_(X, g, [-15, gran.sh + 9], 600, [-13, gran.sh - 8]);
    await pause(X, 1400);
    shape(X, g, "point");
    gran.el.dataset.npPose = "point";
    const s = shoulderOf(g), to = [spotX(mine) - gran.x, PLACE[mine][1] + 9], len = Math.hypot(to[0] - s[0], to[1] - s[1]);
    await arm_(X, g, [s[0] + ((to[0] - s[0]) / len) * 27, s[1] + ((to[1] - s[1]) / len) * 27], 600);
    await pause(X, 2200);
    shape(X, g, "fist");
    await home(X, g);
    delete gran.el.dataset.npPose;
  } else await pause(X, 2600);
  if (boy) { pose(X, boy, F.stand, -1); boy.arms.forEach((m) => home(X, m)); delete boy.el.dataset.npPose; }
  await pause(X, 600);
  await allOff(X, [girl, gran, boy], 1);
}
async function moonlit(X) {
  const { S, L } = X, x0 = X.bx + (L.chest != null ? L.chest : 0), y = up(X, 27);
  await pause(X, 2500);
  if (L.chest == null) return pause(X, 9000);
  const from = x0 + 84, m = thing(X, S.mouse, 0, [from, y], 5, "data-mouse");
  m.firstChild.style.transform = "scaleX(-1)"; // it runs to the left
  await fade(X, m, true, 400);
  const run_ = async (to, ms) => {
    const a = X.run.loop(m.querySelector("img"), S.mouse.w, 160, 2);
    await $(moveThing(X, m, [to, y], ms));
    a.cancel();
  };
  await run_(x0 + 28, 2200);
  m.dataset.mouse = "still";
  await pause(X, 4000);
  m.dataset.mouse = "run";
  await run_(x0 + 8, 1200);
  await fade(X, m, false, 400);
  drop_(X, m);
  await pause(X, 2500);
}
// the boy carrying on his arms, facing d: elbows at his sides, hands before him
const carry = (X, a, d, ms) => together(arm_(X, a.left, [d * 14, a.sh], ms, [d * -3, a.sh - 9]), arm_(X, a.right, [d * 18, a.sh - 2], ms, [d * 2, a.sh - 11]));
async function cupboard(X) {
  const { S, L } = X, cx = X.bx + L.cup + 15, full = L.mode === "full", h = 48 + S.cup.h;
  const cup = thing(X, S.cup, 0, [cx, up(X, h - S.cup.h / 2)], 0, 'data-cupboard="0"');
  await fade(X, cup, true, 500);
  const gran = person(X, "gran", true), boy = person(X, "boy", true), girl = full ? person(X, "girl", true) : null;
  await enter(X, boy, cx - 30, -1);
  await enter(X, gran, cx + 16, 1);
  pose(X, boy, F.stand, 1);
  await carry(X, boy, 1, 500);
  pose(X, gran, F.stand, -1);
  const shelf = [cx + 3, up(X, 60)];
  await reach(X, gran.left, shelf, 700, { stay: true });
  setFrame(cup, S.cup, 1);
  cup.dataset.cupboard = "1";
  await pause(X, 700);
  const stack = div("width:22px;height:19px");
  for (let i = 0; i < 3; i++) {
    await reach(X, gran.left, shelf, 500, { stay: true });
    setFrame(cup, S.cup, 2 + i); // one fewer on the shelf
    hold(X, gran.left, S.cloth, 0, [-9, 0], `data-cloth="${i}"`);
    await pause(X, 300);
    await reach(X, gran.left, [boy.x + 24, up(X, boy.sh + 1 + i * 5)], 900, { stay: true });
    // onto his arms
    const m = middleOf(gran.left), c = gran.left.item.el;
    gran.left.item = null;
    if (!i) { stack.dataset.carried = "cloths"; take(boy.right, stack, 22, 19, [m[0] - world(boy, boy.right.p)[0], up(X, boy.sh + 3) - world(boy, boy.right.p)[1]]); }
    c.style.cssText += `;left:0;top:${12 - i * 5}px;transform:none`;
    stack.appendChild(c);
    await pause(X, 250);
  }
  await home(X, gran.left);
  setFrame(cup, S.cup, 0);
  cup.dataset.cupboard = "0";
  await depart(X, gran, 1);
  // he sets off towards the table, the stack up to his nose
  boy.right.item.off = [-3, -4];
  await carry(X, boy, 1, 500);
  // she comes behind him and takes him by both elbows
  if (girl) {
    await enter(X, girl, boy.x - 24, -1);
    pose(X, girl, F.stand, 1);
    const elbow = (m) => [boy.x + m.e[0], up(X, m.e[1])];
    await together(reach(X, girl.left, elbow(boy.left), 500, { stay: true, elbow: [-2, girl.sh - 9] }), reach(X, girl.right, elbow(boy.right), 500, { stay: true }));
  }
  await fade(X, cup, false, 500);
  drop_(X, cup);
  await pause(X, 900);
  const to = full ? tx(X, 40) : boy.x + 34;
  await together(go(X, boy, to, 22), girl ? go(X, girl, to - 24, 22) : true);
  await pause(X, 1500);
  if (full) {
    // the three cloths on the table, ready
    boy.right.item.off = [2, -4];
    await reach(X, boy.right, [tx(X, 61), up(X, 33)], 900, { stay: true });
    redraw(X, { pile: 3 });
    gone(boy.right);
    await together(home(X, boy.left), home(X, boy.right), girl ? home(X, girl.left) : true, girl ? home(X, girl.right) : true);
    await pause(X, 900);
  }
  await allOff(X, [boy, girl], 1);
}
// the cloth held out from x0 to x1 at height y
const span = (X, x0, x1, y) => ({ transform: `translate(${x0.toFixed(1)}px,${(y - 3).toFixed(1)}px) scaleX(${((x1 - x0) / X.S.sheet.w).toFixed(3)})` });
async function lay(X) {
  const { S, L, D } = X, full = L.mode === "full", x0 = tx(X, 0);
  const dad = person(X, full ? "father" : "gran", true), gran = full ? person(X, "gran", false) : null, girl = person(X, "girl", true), boy = full ? person(X, "boy", true) : null;
  const other = gran || girl;
  if (D.st.laid) { // laid already: a moment in the glow
    await together(enter(X, dad, full ? tx(X, 98) : x0 - 14, full ? 1 : -1), gran ? enter(X, gran, tx(X, 72), 1) : true);
    await together(enter(X, girl, x0 - 10, -1), boy ? enter(X, boy, x0 - 38, -1) : true);
    await pause(X, 6000);
    await allOff(X, [boy, girl], -1);
    return allOff(X, [dad, gran], 1);
  }
  if (full) await enter(X, gran, tx(X, 94), 1);
  await enter(X, dad, full ? x0 - 12 : tx(X, 80), full ? -1 : 1);
  if (!full) await enter(X, girl, x0 - 12, -1);
  else await enter(X, girl, x0 - 40, -1);
  // the two hands that hold the cloth: at the right end, then at the left
  const R = full ? gran.left : dad.right, l = full ? dad.right : girl.right;
  const rx = tx(X, 82);
  for (let k = 1; k <= 3; k++) {
    const half = 44 * (1 - (k - 1) * 0.09), lx = tx(X, 42) - half, endR = tx(X, 42) + half;
    // the folded cloth off the pile
    lift(R, 4);
    await reach(X, R, [tx(X, 62), up(X, 36 - (3 - k) * 4 + 4)], 450, { stay: !full });
    redraw(X, { pile: 3 - k });
    const sheet = stageDiv(X, "width:92px;height:18px;z-index:3;transform-origin:0 0");
    sheet.dataset.sheet = k;
    sheet.innerHTML = frameHtml(S.sheet, 0, 0, 0);
    Object.assign(sheet.style, span(X, R.p[0] + R.a.x - 9, R.p[0] + R.a.x + 9, up(X, 38)));
    const open = (a0, a1, y, ms) => { const from = sheet.style.transform; return $(X.C.move(sheet, [{ transform: from }, span(X, a0, a1, y)], ms)); };
    lift(l, 4);
    await together(reach(X, l, [R.a.x + R.p[0] - 12, up(X, 38)], 600), open(R.a.x + R.p[0] - 16, R.a.x + R.p[0] + 2, up(X, 38), 600));
    // drawn out between them
    await together(go(X, R.a, full ? tx(X, 94) : tx(X, 80), 110), go(X, l.a, full ? x0 - 12 : x0 - 4, 110), open(lx, endR, up(X, 38), 750));
    await together(reach(X, R, [endR, up(X, 48)], 600, { stay: true }), reach(X, l, [lx, up(X, 48)], 600, { stay: true }), open(lx, endR, up(X, 48), 600));
    pose(X, dad, F.stand, full ? 1 : -1);
    pose(X, other, F.stand, full ? -1 : 1);
    await together(reach(X, R, [endR, up(X, 48)], 200, { stay: true }), reach(X, l, [lx, up(X, 48)], 200, { stay: true }), open(lx, endR, up(X, 48), 200));
    await pause(X, 400);
    const sink = (ms, h) => together(reach(X, l, [lx, up(X, h)], ms, { stay: true }), reach(X, R, [endR, up(X, h)], ms, { stay: true }), open(lx, endR, up(X, h), ms));
    if (k === 1 && full) {
      await sink(1000, 40);
      // the girl runs under it and looks out at the hem
      depth(girl, 2);
      await together(sink(1500, 34), go(X, girl, tx(X, 26)));
      girl.el.dataset.npUnder = "";
      pose(X, girl, F.crouch, 1);
      await pause(X, 2400);
      delete girl.el.dataset.npUnder;
      await together(sink(900, 31), go(X, girl, tx(X, -40)));
      depth(girl, 4);
      pose(X, girl, F.stand, 1);
    } else await sink(1100, 31);
    await pause(X, 300);
    redraw(X, { cloths: k });
    await fade(X, sheet, false, 250);
    drop_(X, sheet);
    await together(home(X, R), home(X, l));
    await pause(X, 200);
  }
  // the three saucers off the sill, each with a red ribbon
  const setter = boy || dad;
  if (boy) { await go(X, dad, tx(X, 108)); pose(X, dad, F.stand, -1); }
  if (gran) { await go(X, gran, tx(X, 76)); pose(X, gran, F.stand, -1); }
  if (boy) await enter(X, boy, x0 - 16, -1);
  const fromSill = L.win != null, wx0 = fromSill ? X.bx + L.win : 0;
  if (boy) depth(dad, 3);
  redraw(X, { wheatAt: fromSill ? "sill" : "table", saucers: 0, ribbon: true, sill: fromSill ? 3 : 0 });
  for (let i = 0; i < 3; i++) {
    const h = setter.left;
    if (fromSill) {
      const from = [wx0 + WHEAT_X[i] + 6, up(X, SILL + 10)];
      await reach(X, h, from, 500);
      redraw(X, { sill: 2 - i });
      hold(X, h, S.wheat, 8, [0, -6], 'data-saucer="ribbon"');
    } else {
      await arm_(X, h, [-2, setter.hip + 4], 300);
      hold(X, h, S.wheat, 8, [0, -6], 'data-saucer="ribbon"');
    }
    await arm_(X, h, [-9, setter.sh], 300);
    const spot = [tx(X, BACK[i] + 7), up(X, TABLE_TOP + 9)];
    await go(X, setter, spot[0] + 19, 120);
    pose(X, setter, F.stand, -1);
    await reach(X, h, [spot[0], spot[1] + 4], 450, { stay: true });
    redraw(X, { wheatAt: "table", saucers: i + 1, sill: 2 - i });
    gone(h);
    await home(X, h, 250);
  }
  // and the girl a sprig of holly, from the chest
  if (L.chest != null) {
    const cx = X.bx + L.chest;
    await reach(X, girl.left, [cx + 82, up(X, 29)], 600);
    redraw(X, { sprigAway: true });
  } else await arm_(X, girl.left, [-2, girl.hip + 4], 300);
  hold(X, girl.left, S.holly, 0, [0, 0], 'data-carried="holly"');
  if (boy) await go(X, boy, x0 - 40);
  await go(X, girl, tx(X, -10));
  pose(X, girl, F.stand, 1);
  await reach(X, girl.right, world(girl, girl.left.p), 300, { stay: true });
  pass_(girl.left, girl.right);
  await home(X, girl.left, 200);
  await reach(X, girl.right, [tx(X, 70), up(X, TABLE_TOP - 2)], 900);
  redraw(X, { holly: true });
  gone(girl.right);
  await home(X, girl.right);
  await go(X, girl, tx(X, -12));
  pose(X, girl, F.stand, 1);
  // three candles, one after another, and the taper
  const granny = gran || dad;
  await go(X, granny, tx(X, 72));
  pose(X, granny, F.stand, -1);
  if (!gran) depth(granny, 1);
  const c = granny.left;
  redraw(X, { candles: 0, lit: 0 });
  for (let i = 0; i < 3; i++) {
    await arm_(X, c, [-10, 14], 300); // behind the table
    hold(X, c, S.candle, 0, [0, 0], 'data-carried="candle"');
    await arm_(X, c, [-10, 46], 350);
    lift(c, 3);
    await reach(X, c, [tx(X, CANDLE_X[i]), up(X, TABLE_TOP + 3)], 500, { stay: true });
    redraw(X, { candles: i + 1 });
    gone(c);
    await arm_(X, c, [-10, 46], 250);
    lift(c);
  }
  await arm_(X, c, [-10, 14], 300);
  hold(X, c, S.spoon, 0, [-6, 0], "data-taper");
  await arm_(X, c, [-8, 48], 400);
  lift(c, 3);
  for (let i = 2; i >= 0; i--) {
    await reach(X, c, [tx(X, CANDLE_X[i] + 9), up(X, TABLE_TOP + 13)], 600, { stay: true });
    redraw(X, { lit: 3 - i });
    await pause(X, 250);
  }
  await arm_(X, c, [-9, granny.sh], 400);
  record(X, "laid", true);
  if (boy) { await go(X, dad, tx(X, 98)); pose(X, dad, F.stand, -1); depth(dad, 1); pose(X, boy, F.stand, 1); }
  await pause(X, 4200);
  await allOff(X, [girl, boy], -1);
  await allOff(X, [dad, gran], 1);
}
// the girl's two hands up, or a hand held out: n fingers
const count = (X, arm, n, p, e) => { shape(X, arm, "fingers", n); return arm_(X, arm, p, 500, e); };
async function thirteen(X) {
  const { S, L, D } = X, full = L.mode === "full";
  const gran = person(X, "gran", false), girl = person(X, "girl", true), boy = full ? person(X, "boy", true) : null, dad = full ? person(X, "father", true) : null;
  await enter(X, gran, tx(X, 72), 1);
  pose(X, gran, F.stand, -1);
  if (!D.st.dishes) {
    redraw(X, { dishes: 0, pick: [] });
    const shown_ = [];
    const down = (i) => { shown_.push(i); redraw(X, { pick: [...shown_], dishes: shown_.length }); };
    // out of the baskets behind the table, the grandmother's part
    const fromGran = async (i) => {
      const h = gran.left;
      await arm_(X, h, [-12, 14], 200);
      hold(X, h, S.dish, i, [0, -2], `data-setting="${i}"`);
      await arm_(X, h, [-12, 44], 300);
      lift(h, 3);
      await reach(X, h, atDish(X, i), 400, { stay: true });
      down(i);
      gone(h);
      await arm_(X, h, [-12, 44], 200);
      lift(h);
    };
    // the father's part, out of the basket on his arm
    const fromDad = async (i) => {
      const h = dad.left, p = atDish(X, i);
      await go(X, dad, p[0] + 17, 110);
      pose(X, dad, F.stand, -1);
      await arm_(X, h, [9, dad.hip + 7], 200);
      hold(X, h, S.dish, i, [0, -2], `data-setting="${i}"`);
      await reach(X, h, p, 350, { stay: true });
      down(i);
      gone(h);
    };
    if (dad) {
      hold(X, dad.right, S.basket, 0, [2, 6], "data-basket");
      arm_(X, dad.right, [11, dad.hip + 9], 1);
      await enter(X, dad, tx(X, -8), -1);
      await together((async () => { for (const i of [6, 12, 5, 11, 4, 10]) await fromGran(i); })(), (async () => { for (const i of [0, 7, 1, 8, 2, 9, 3]) await fromDad(i); })());
      await home(X, dad.left);
    } else for (const i of [6, 12, 5, 11, 4, 10, 3, 9, 2, 8, 1, 7, 0]) await fromGran(i);
    await home(X, gran.left);
    record(X, "dishes", true);
    redraw(X, { pick: null, dishes: 13 });
    if (dad) await go(X, dad, tx(X, 118));
  } else if (dad) await enter(X, dad, tx(X, 118), 1);
  if (dad) pose(X, dad, F.stand, -1);
  // the girl counts on her fingers
  await enter(X, girl, tx(X, -10), -1);
  pose(X, girl, F.stand, 1);
  if (boy) { await enter(X, boy, girl.x - 54, -1); pose(X, boy, F.stand, 1); }
  const L_ = girl.left, R_ = girl.right, y = girl.sh + 8;
  await together(count(X, L_, 0, [-16, y], [-15, girl.sh - 9]), count(X, R_, 0, [16, y], [15, girl.sh - 9]));
  for (let n = 1; n <= 10; n++) {
    shape(X, L_, "fingers", Math.min(5, n));
    shape(X, R_, "fingers", Math.max(0, n - 5));
    await pause(X, 420);
  }
  await pause(X, 1100);
  if (boy) {
    // and he holds out three of his
    await count(X, boy.right, 3, [19, boy.sh + 5], [13, boy.sh - 7]);
    await pause(X, 2600);
    shape(X, boy.right, "fist");
    await home(X, boy.right);
  } else await pause(X, 2000);
  shape(X, L_, "fist");
  shape(X, R_, "fist");
  await together(home(X, L_), home(X, R_));
  // she takes a mandarin
  const home_ = girl.x, m8 = atDish(X, 8);
  await reach(X, R_, [m8[0], m8[1] - 2], 700);
  hold(X, R_, S.mandarin, 0, [1, -3], 'data-carried="mandarin"');
  await arm_(X, R_, [11, girl.sh - 1], 500);
  await go(X, girl, home_);
  pose(X, girl, F.stand, -1);
  // he breaks the flatbread and gives everybody a piece
  const breaker = boy || gran, b1 = breaker.left, b2 = breaker.right, chest = breaker.sh - 5;
  if (boy) {
    const f0 = atDish(X, 0);
    await reach(X, b2, f0, 600);
  } else await arm_(X, b2, [8, 14], 400);
  hold(X, b2, S.loaf, 0, [-6, 0], 'data-carried="bread"');
  redraw(X, { broken: true }); // its plate is left empty
  await together(arm_(X, b2, [6, chest], 500), arm_(X, b1, [-6, chest], 500));
  lift(b1, boy ? null : 3);
  lift(b2, boy ? null : 3);
  if (boy) { await go(X, boy, home_ - 34); }
  const snap = async () => {
    // both hands on it, then each with its own piece
    await together(arm_(X, b1, [-4, chest], 350), arm_(X, b2, [4, chest], 350));
    const had = b2.item || b1.item;
    if (had) gone(b2.item ? b2 : b1);
    hold(X, b1, S.bread, 0, [0, -2], 'data-carried="bread"');
    hold(X, b2, S.bread, 0, [0, -2], 'data-carried="bread"');
    await together(arm_(X, b1, [-13, chest + 3], 350), arm_(X, b2, [13, chest + 3], 350));
    await pause(X, 700);
  };
  const give = async (from, to, at_) => {
    await reach(X, from, at_, 500, { stay: true });
    await reach(X, to, at_, 500, { stay: true });
    pass_(from, to);
    await pause(X, 200);
    await together(home(X, from, 300), arm_(X, to, [to.side * 11, to.a.sh - 3], 400));
  };
  await snap();
  if (boy) {
    pose(X, boy, F.stand, 1);
    await give(b2, girl.left, [(boy.x + girl.x) / 2, up(X, 22)]);
    await go(X, boy, tx(X, 40));
  } else {
    // the girl comes along the table to her
    await go(X, girl, gran.x - 28);
    pose(X, girl, F.stand, 1);
    await give(b1, girl.left, [gran.x - 14, up(X, 26)]);
    await go(X, girl, home_);
    pose(X, girl, F.stand, -1);
  }
  await snap();
  if (boy) {
    lift(gran.left, 5);
    await give(b2, gran.left, [tx(X, 56), up(X, 34)]);
    lift(gran.left); // her hand stays behind him
    await go(X, boy, tx(X, 95));
    await snap();
    await give(b2, dad.left, [tx(X, 106), up(X, 32)]);
    await arm_(X, b1, [-10, breaker.sh - 3], 300);
    await go(X, boy, home_ - 40);
    pose(X, boy, F.stand, 1);
  }
  await pause(X, 2500);
  await allOff(X, [boy, girl], -1);
  await allOff(X, [gran, dad], 1);
}
async function manger(X) {
  const { S, L, D } = X, cx = X.bx + L.chest, spot = [cx + 46, up(X, 27)];
  const gran = person(X, "gran", true), girl = person(X, "girl", true), laid = !!D.st.child;
  const gx = cx + 104, gap = 32;
  // hand in hand, the lamp in the grandmother's other hand
  const lamp = () => {
    const el = frameEl(S.lamp, 0, 0, 0, { attrs: 'data-carried="lamp" data-look="lamp"' });
    el.insertAdjacentHTML("afterbegin", steadyGlowHtml(60, 6, 7, { opacity: 0.85 }));
    take(gran.right, el, S.lamp.w, S.lamp.h, [1, 5]);
  };
  lamp();
  arm_(X, gran.right, [13, gran.hip + 9], 1);
  const join = (ms) => together(arm_(X, gran.left, [-gap / 2, 17], ms), arm_(X, girl.right, [gap / 2, 17], ms));
  join(1);
  const c = X.card, edge = c.r - 14;
  place(X, girl, edge - gap, -1);
  place(X, gran, edge, -1);
  await together(...[girl, gran].map((a) => slide(X, a, [{ ...X.C.at(a, a.x, a.y), opacity: 0 }, { ...X.C.at(a, a.x, a.y), opacity: 1 }], 300)));
  [girl, gran].forEach((a) => layers(a).forEach((el) => (el.style.opacity = 1)));
  await together(go(X, girl, gx - 2, 36), go(X, gran, gx - 2 + gap, 36));
  pose(X, gran, F.stand, -1);
  pose(X, girl, F.stand, -1);
  await pause(X, 700);
  if (!laid) {
    // the small clay infant, from the grandmother's hand to the girl's
    await together(home(X, gran.left), home(X, girl.right));
    await arm_(X, gran.left, [-2, gran.hip + 2], 400);
    hold(X, gran.left, S.infant, 0, [-2, -3], 'data-carried="infant"');
    pose(X, girl, F.stand, 1);
    const meet = [gran.x - 15, up(X, 27)];
    await reach(X, gran.left, meet, 800, { stay: true });
    await reach(X, girl.right, [meet[0] - 2, meet[1] + 1], 600, { stay: true });
    await pause(X, 700);
    pass_(gran.left, girl.right);
    await home(X, gran.left);
    await arm_(X, girl.right, [3, girl.sh - 1], 400);
    await reach(X, girl.left, world(girl, girl.right.p), 300, { stay: true });
    pass_(girl.right, girl.left);
    await home(X, girl.right);
    pose(X, girl, F.stand, -1);
    await go(X, girl, spot[0] + 21, 40);
    pose(X, girl, F.stand, -1);
    const it = girl.left.item;
    it.off = [0, 0];
    shape(X, girl.left, "two");
    await reach(X, girl.left, [spot[0], spot[1] - 9], 1000, { stay: true });
    await reach(X, girl.left, [spot[0], up(X, 27)], 1200, { stay: true });
    await pause(X, 600);
    record(X, "child", true);
    redraw(X, { manger: true });
    gone(girl.left);
    shape(X, girl.left, "fist");
    await home(X, girl.left, 600);
    await go(X, girl, gx - 2, 40);
    pose(X, girl, F.stand, -1);
    await join(500);
    await pause(X, 4500);
  } else await pause(X, 8000);
  await together(go(X, girl, edge - gap, 36), go(X, gran, edge, 36));
  await together(...[girl, gran].map((a) => slide(X, a, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], 300)));
  for (const a of [girl, gran]) { a.el.remove(); a.arms.forEach((m) => drop_(X, m.layer)); }
}
// A dish from the table, from one hand to the next, and back onto the table.
async function pass(X, a, b, i) {
  const rest_ = DISHES.map((_, j) => j).slice(0, X.H.room.data.dishes);
  lift(a, 3);
  await reach(X, a, atDish(X, i), 600, { stay: true });
  redraw(X, { pick: rest_.filter((j) => j !== i) });
  hold(X, a, X.S.dish, i, [0, -3], `data-passed="${i}"`);
  const meet = [tx(X, 85), up(X, 36)];
  await reach(X, a, [meet[0] - 4, meet[1]], 700, { stay: true });
  lift(b, 5);
  await reach(X, b, [meet[0] + 4, meet[1]], 500, { stay: true });
  await pause(X, 500);
  pass_(a, b);
  await home(X, a, 500);
  await pause(X, 700);
  await reach(X, b, atDish(X, i), 800, { stay: true });
  redraw(X, { pick: null });
  gone(b);
  await home(X, b, 400);
}
async function feast(X) {
  const { S, L } = X, full = L.mode === "full";
  const gran = person(X, "gran", false), girl = person(X, "girl", true), boy = full ? person(X, "boy", true) : null, dad = full ? person(X, "father", false) : null;
  redraw(X, { roast: true, knife: true });
  await together(enter(X, gran, tx(X, 66), 1), dad ? (async () => { await pause(X, 600); await enter(X, dad, tx(X, 98), 1); })() : true);
  await together(boy ? enter(X, boy, tx(X, -2), -1) : true, (async () => { await pause(X, 500); await enter(X, girl, tx(X, boy ? -28 : -8), -1); })());
  if (boy) pose(X, boy, F.stand, -1);
  pose(X, girl, F.stand, 1);
  pose(X, gran, F.stand, 1);
  // the father carves
  const carver = dad || gran, k = dad ? carver.left : carver.right;
  pose(X, carver, F.stand, dad ? -1 : 1);
  lift(k, 3);
  await reach(X, k, [tx(X, dad ? 80 : 74), up(X, 34)], 600, { stay: true });
  redraw(X, { knife: false });
  hold(X, k, S.knife, 0, [-6, 0], "data-knife");
  for (let i = 0; i < 4; i++) { await reach(X, k, [tx(X, 80), up(X, 32)], 300, { stay: true }); await reach(X, k, [tx(X, 86), up(X, 36)], 300, { stay: true }); }
  await reach(X, k, [tx(X, dad ? 80 : 74), up(X, 34)], 400, { stay: true });
  redraw(X, { knife: true });
  gone(k);
  await home(X, k);
  // dishes go from hand to hand
  if (dad) {
    await pass(X, gran.right, dad.left, 5);
    await pass(X, dad.left, gran.right, 6);
  } else {
    // from the grandmother's hand to the girl's
    await go(X, girl, tx(X, 26));
    lift(gran.left, 5);
    await reach(X, gran.left, atDish(X, 3), 600);
    hold(X, gran.left, S.dish, 3, [0, -3], 'data-passed="3"');
    const meet = [(gran.x + girl.x) / 2, up(X, 32)];
    await reach(X, gran.left, meet, 600, { stay: true });
    await reach(X, girl.right, meet, 500, { stay: true });
    pass_(gran.left, girl.right);
    await pause(X, 800);
    await reach(X, girl.right, atDish(X, 3), 600);
    gone(girl.right);
    await together(home(X, girl.right), home(X, gran.left));
    await go(X, girl, tx(X, -8));
  }
  if (boy) {
    // his last date, under the edge of the table
    await go(X, girl, tx(X, 43));
    await go(X, boy, tx(X, 9));
    pose(X, boy, F.stand, 1);
    pose(X, girl, F.stand, -1);
    await arm_(X, boy.right, [3, boy.hip + 1], 400);
    onTop(boy.right, hold(X, boy.right, S.date, 0, [0, -2], 'data-carried="date"'));
    const meet = [(boy.x + girl.x) / 2, up(X, 11)];
    await reach(X, boy.right, [meet[0] - 2, meet[1]], 900, { stay: true });
    pose(X, gran, F.lean, -1);
    await reach(X, girl.left, [meet[0] + 3, meet[1]], 600, { stay: true });
    await pause(X, 1200);
    pass_(boy.right, girl.left);
    // into the middle of her own hand
    girl.left.item.off = [0, -2];
    onTop(girl.left, girl.left.item.el);
    await pause(X, 1200);
    pose(X, gran, F.look, -1);
    gran.el.dataset.npLook = "ceiling";
    await together(home(X, boy.right, 600), arm_(X, girl.left, [-9, girl.hip + 3], 600));
    await pause(X, 2800);
    delete gran.el.dataset.npLook;
    pose(X, gran, F.stand, -1);
  }
  await pause(X, 800);
  await allOff(X, [girl, boy], -1);
  await allOff(X, [gran, dad], 1);
}
async function crumbs(X) {
  const { S, L } = X, full = L.mode === "full";
  if (L.table == null) { await pause(X, 2000); return pause(X, 8000); }
  const shown_ = X.H.room.data.dishes > 3 ? [6, 3, 1, 0, 8, 10] : [6, 3, 1];
  redraw(X, { pick: shown_, nougat: true });
  const dad = person(X, full ? "father" : "gran", true), gran = full ? person(X, "gran", true) : null, girl = person(X, "girl", true), boy = full ? person(X, "boy", true) : null;
  const taken = async (a, sp, i, name) => {
    const h = a.left, p = atDish(X, i);
    await reach(X, h, [p[0], p[1] - 2], 800);
    hold(X, h, sp, 0, [0, -3], `data-carried="${name}"`);
    await arm_(X, h, [-10, a.sh - 2], 600);
    await pause(X, 700);
    await eat(X, h);
  };
  await enter(X, dad, tx(X, -20), -1);
  pose(X, dad, F.stand, -1); await pause(X, 700);
  pose(X, dad, F.stand, 1); await pause(X, 700);
  await taken(dad, S.nut, 3, "almond");
  await go(X, dad, tx(X, -28));
  pose(X, dad, F.stand, 1);
  if (gran) {
    await enter(X, gran, tx(X, 66), 1);
    await taken(gran, S.fig, 1, "fig");
    await go(X, gran, tx(X, 108));
    depth(gran, 1);
  }
  // both children at once: four hands over the last piece
  const kids = [girl, boy].filter(Boolean);
  await together(enter(X, girl, tx(X, 30), -1), boy ? enter(X, boy, tx(X, 76), 1) : true);
  pose(X, girl, F.stand, 1);
  if (boy) pose(X, boy, F.stand, -1);
  const piece = [tx(X, 53), up(X, TABLE_TOP - 4)];
  await together(...kids.map((a) => {
    const s = a.x < piece[0] ? -1 : 1;
    return together(arm_(X, a.left, [piece[0] + s * 11 - a.x, TABLE_TOP], 900), arm_(X, a.right, [piece[0] + s * 10 - a.x, TABLE_TOP - 9], 900));
  }));
  girl.el.dataset.npOver = "";
  await pause(X, 2600);
  delete girl.el.dataset.npOver;
  // the grandmother takes it in both hands and breaks it
  const maker = gran || dad;
  await together(...kids.map((a) => together(home(X, a.left), home(X, a.right))));
  await go(X, girl, tx(X, 18));
  pose(X, girl, F.stand, 1);
  if (boy) { await go(X, boy, tx(X, 92)); pose(X, boy, F.stand, -1); }
  depth(maker, 1);
  await go(X, maker, tx(X, 58));
  pose(X, maker, F.stand, -1);
  lift(maker.left, 3);
  lift(maker.right, 3);
  await together(reach(X, maker.left, [piece[0] - 5, piece[1]], 600, { stay: true }), reach(X, maker.right, [piece[0] + 5, piece[1]], 600, { stay: true }));
  redraw(X, { nougat: false });
  hold(X, maker.left, S.nougat, 0, [5, 0], 'data-nougat="whole" data-carried="nougat"');
  await together(arm_(X, maker.left, [-5, maker.sh + 2], 600), arm_(X, maker.right, [5, maker.sh + 2], 600));
  await pause(X, 900);
  gone(maker.left);
  hold(X, maker.left, S.half, 0, [0, -2], 'data-nougat="broken" data-carried="nougat"');
  hold(X, maker.right, S.half, 0, [0, -2], 'data-nougat="broken" data-carried="nougat"');
  await together(arm_(X, maker.left, [-13, maker.sh + 1], 500), arm_(X, maker.right, [13, maker.sh + 1], 500));
  await pause(X, 1200);
  const give = async (from, to, at_) => {
    await reach(X, from, at_, 700, { stay: true });
    await reach(X, to, at_, 600, { stay: true });
    pass_(from, to);
    await together(home(X, from, 400), arm_(X, to, [to.side * 11, to.a.sh - 2], 500));
  };
  await go(X, girl, maker.x - 30);
  pose(X, girl, F.stand, 1);
  await give(maker.left, girl.right, [maker.x - 16, up(X, 31)]);
  if (boy) {
    await go(X, boy, maker.x + 30);
    pose(X, boy, F.stand, -1);
    await give(maker.right, boy.left, [maker.x + 16, up(X, 31)]);
  }
  await pause(X, 1800);
  await allOff(X, [girl, dad], -1);
  await allOff(X, [boy, gran], 1);
}

// ---- the shepherds' road
const BREATH_AT = { drum: [13, 16], young: [11, 18], old: [11, 20] };
function puffs(run, small) {
  return (run_, x, y) => {
    const p = document.createElement("div");
    p.dataset.npBreath = small ? "lamb" : "person";
    p.dataset.sfTied = "";
    p.style.cssText = `position:absolute;left:0;top:0;z-index:6;width:${small ? 5 : 8}px;height:${small ? 3 : 5}px;background:rgba(176,196,220,.6);border-radius:4px`;
    run.stage.appendChild(p);
    const d = p.dataset.dir === "-1" ? -1 : 1;
    run.fx(p, [{ transform: `translate(${Math.round(x)}px,${Math.round(y)}px)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: `translate(${Math.round(x + 9 * d)}px,${Math.round(y - 5)}px)`, opacity: 0 }], { duration: 950, fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  };
}
// The drummer, the young woman and the cart, the old shepherd behind: [name, how far behind the first]
const ORDER = [["drum", 0], ["young", 46], ["cart", 82], ["old", 122]];
const SHAFT = ORDER[2][1] - ORDER[1][1]; // the cart behind the hand that draws it
async function road(X, C, c) {
  const { S, wx } = X, d = 1, y = c ? c.top : innerHeight - 2, x0 = c ? c.l + 18 : -30, x1 = c ? c.r - 18 : innerWidth + 30;
  const dist = x1 - x0, span = ORDER[ORDER.length - 1][1];
  const speed = Math.max(c ? 24 : 40, (dist + span) / 22);
  const cartLook = CART_LOOKS.indexOf(wx.cart) * 6;
  const make = (who) => {
    if (who === "cart") { const a = C.actor(S.cart, "lamb-cart", { dress: (el) => { el.dataset.look = wx.cart; el.style.zIndex = 2; } }); C.pose(a, cartLook, d); return a; }
    const a = C.actor(S[`${who}-${wx.road}`], who === "drum" ? "drummer" : `shepherd-${who}`, {
      speed, cycle: 640,
      dress: (el) => {
        el.style.zIndex = who === "old" ? 4 : 3;
        el.dataset.look = wx.road;
        if (wx.freezing && who !== "drum") X.run.wear(el, S.skins, null, null, "sheepskin");
        if (wx.snow) X.run.wear(el, S.hatsnow, null, null, "snow");
        if (wx.freezing) follow(X.run, el, breather(X.run, BREATH_AT[who], { fx: puffs(X.run), every: 1200 }), 150);
      },
    });
    a.who = who === "old" ? "old" : who;
    return a;
  };
  const sound = async (a) => {
    while (!C.done && !C.halted && a.el.isConnected) {
      const r = a.el.getBoundingClientRect();
      if (r.width && +a.el.style.opacity !== 0) rise(X.run, X.run.stage, S.note, r.left + r.width / 2 + d * 24, r.top + 24, { dx: d * 10, up: 18, ms: 1100, clear: true });
      if (!(await C.wait(1400))) return;
    }
  };
  if (wx.fog) { // the drum is heard before anyone is seen
    for (let i = 0; i < 4; i++) { rise(X.run, X.run.stage, S.note, x0 + 12 + i * 4, y - 30, { up: 20, ms: 1300, clear: true }); await $(C.wait(700)); }
  }
  const all = ORDER.map(([who]) => make(who));
  const veil = wx.fog ? stageDiv(X, `width:96px;height:66px;z-index:1;transform:translate(${Math.round(x0 - 30)}px,${Math.round(y - 62)}px);background:radial-gradient(ellipse at 40% 70%,rgba(176,184,192,.95),rgba(190,196,202,.6) 45%,rgba(200,205,210,0) 72%)`) : null;
  if (veil) veil.dataset.npVeil = "";
  // out of the fog: grey shapes first, then their colours
  const colour = (a) => {
    if (!veil) return;
    X.run.fx(a.el.fl, [{ filter: "brightness(0) opacity(.3)" }, { filter: "brightness(0) opacity(.45)", offset: 0.45 }, { filter: "grayscale(1) opacity(.7)", offset: 0.75 }, { filter: "none" }], { duration: 3600, fill: "backwards" });
  };
  // each fades in at the start once the one before is well on, walks, and fades out at the end
  const go_ = async (a, x, dur, f) => {
    const from = a.x;
    if (f) C.pose(a, { from: 0, n: 4, ms: 700 }, d);
    a.x = x;
    await $(C.move(a.el, [C.at(a, from, a.y), C.at(a, x, a.y)], dur));
    if (f) C.pose(a, 4, d);
  };
  const half = x0 + dist * 0.5 + 40; // where the leader stands while the lamb wakes
  const [drum, young, cart, old] = all;
  const member = async (i, stop) => {
    // the cart keeps to the hand that draws it: it comes, goes and fades with her
    const a = all[i], walker = a !== cart, lag = walker ? ORDER[i][1] : ORDER[1][1], back = walker ? 0 : SHAFT;
    const start = x0 - back, end = x1 - back;
    await $(C.wait((lag / speed) * 1000));
    C.place(a, start, y, d);
    if (walker) C.pose(a, 4, d);
    colour(a);
    await $(C.move(a.el, [{ ...C.at(a, start, y), opacity: 0 }, { ...C.at(a, start, y), opacity: 1 }], 400));
    if (i === 0) sound(a);
    const mid = Math.max(x0, half - lag) - back;
    if (c && walker) footsteps(X.run, c, start, mid, ((mid - start) / speed) * 1000, 320, d, () => C.halted);
    await go_(a, mid, Math.max(1, ((mid - start) / speed) * 1000), walker);
    await stop();
    if (veil && i === 0) fade(X, veil, false, 2500);
    await go_(a, end, Math.max(1, ((end - a.x) / speed) * 1000), walker);
    await $(C.move(a.el, [{ ...C.at(a, end, y), opacity: 1 }, { ...C.at(a, end, y), opacity: 0 }], 400));
    a.el.remove();
  };
  // the stop, once everybody has arrived: the lamb lifts its head and bleats; the old shepherd draws his cloak over it
  let waiting = 0, go2;
  const gate = new Promise((ok) => (go2 = ok));
  const stop = async () => {
    if (++waiting === all.length) lambBeat().then(go2, go2);
    await gate;
    await $(!C.halted && !X.run.dead);
  };
  const lambBeat = () => safe(async () => {
    await $(C.wait(800));
    C.pose(cart, cartLook + 1, d);
    cart.el.dataset.head = "up";
    await $(C.wait(1200));
    for (let i = 0; i < 2; i++) {
      C.pose(cart, cartLook + 2, d);
      rise(X.run, X.run.stage, S.note, cart.x + 26, y - 30, { dx: 8, up: 16, ms: 900, clear: true });
      if (wx.freezing) puffs(X.run, true)(X.run, cart.x + 16, y - 20);
      await $(C.wait(600));
      C.pose(cart, cartLook + 1, d);
      await $(C.wait(400));
    }
    if (wx.hot) return; // the cloaks are over their arms then, and the lamb has its shade
    // he takes off his cloak and lays it over the lamb
    C.pose(old, 5, d);
    C.swap(old, S[`old-${wx.road}-bare`]);
    old.el.dataset.cloak = "off";
    const hands = () => [old.x + 16, y - 24];
    const cloak = thing(X, S.cloak, 0, hands(), 5, 'data-cloak="over"');
    await fade(X, cloak, true, 300);
    await $(C.wait(700));
    const near = cart.x - 30;
    await together(go_(old, near, 500, false), $(moveThing(X, cloak, [near + 16, y - 24], 500)));
    C.pose(old, 5, d);
    await $(moveThing(X, cloak, [cart.x - 6, y - 36], 600));
    await $(moveThing(X, cloak, [cart.x - 4, y - 21], 600));
    // it stays on the lamb, and goes on with the cart
    C.pose(cart, cartLook + 3, d);
    cart.el.dataset.head = "covered";
    await fade(X, cloak, false, 300);
    drop_(X, cloak);
    await $(C.wait(900));
    C.pose(old, 4, d);
  });
  await Promise.all(all.map((a, i) => safe(() => member(i, stop))));
}
// Without a card for the room: the children with a saucer of wheat each.
async function children(X, C) {
  const { S } = X, y = innerHeight - 2, side = X.H.seq++ % 2 ? -1 : 1;
  X.C = C;
  X.floor = y;
  const list = [["boy", 0], ["girl", 44]].map(([who, lag]) => {
    const a = person(X, who, true);
    hold(X, a.right, S.wheat, X.P.day, [-7, -7], 'data-saucer=""');
    arm_(X, a.left, [side * 9 - 7, a.sh - 8], 1);
    arm_(X, a.right, [side * 9 + 7, a.sh - 8], 1);
    return { a, lag };
  });
  const from = side > 0 ? -30 : innerWidth + 30, to = side > 0 ? innerWidth + 30 : -30;
  await Promise.all(list.map(async ({ a, lag }) => {
    place(X, a, from - side * lag, side);
    C.pose(a, { from: 0, n: 4, ms: 520 }, side);
    layers(a).forEach((el) => { delete el.dataset.sfTied; el.dataset.sfFixed = ""; });
    return slide(X, a, [C.at(a, from - side * lag, y), C.at(a, to - side * lag, y)], Math.min(30000, (Math.abs(to - from) / 70) * 1000));
  }));
}

const SCENES = { water, santon, moonlit, cupboard, lay, thirteen, manger, feast, crumbs };

async function noel(run, ctx) {
  const S = sprites(), H = run.np || (run.np = { room: null, mode: null, seq: 0 });
  const D = diaryOf(run, "npDate");
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), wx = weatherOf(ctx);
  const key = `${P.when}${P.cell}`, n = D.st[key] || 0;
  const scene = P.scenes[n % P.scenes.length];
  diaryMark(D, key, n + 1);
  const X = { run, ctx, S, H, P, D, wx, inLook: LOOKS.of(ctx, { indoor: true }), things: new Set(), kept: {} };
  const tidy = () => { X.things.forEach((e) => e.remove()); X.things.clear(); if (X.front) X.front.remove(); X.front = null; };
  const cards = DECOR.forPass(run.owner), spot = choose(cards, ownCard(run));
  if (!spot) {
    if (P.when === "eve" && !wx.storm) await castPass(run, { legs: null, stand: 4, halt: tidy }, async (C) => { try { await road({ ...X, C }, C, null); } finally { tidy(); } });
    else await castPass(run, { legs: null, stand: F.stand, halt: tidy }, async (C) => { try { await children(X, C); } finally { tidy(); } });
    return run.sleep(2500);
  }
  const data = {
    wx, day: P.day, wheat: P.wheat, wheatAt: P.wheatAt, santons: P.santons, manger: P.manger, cloths: P.cloths, dishes: P.dishes,
    saucers: 3, ribbon: true, holly: P.candles, candles: P.candles ? 3 : 0, lit: P.candles ? 3 : 0, pick: null, scene,
    moonlit: scene === "moonlit", sill: P.wheatAt === "sill" ? 3 : 0, sprigAway: !!D.st.laid, roast: false, knife: false, nougat: false, turned: [],
    pile: scene === "lay" && !D.st.laid ? 3 : 0,
  };
  const boxed = stage(run, H, spot.c, spot.narrow, scene, data);
  if (!boxed) return run.sleep(1500);
  const b = firstBox(H.room);
  X.card = b.card; X.L = H.room.data.layout; X.bx = b.x; X.floor = b.card.top;
  const rc = scene === "lamb" ? roadCard(cards, b.card.el) : null;
  const leg = rc || b.card;
  await castPass(run, { legs: [{ c: leg, x0: leg.l + 14, x1: leg.r - 14, y: leg.top }], stand: F.stand, halt: tidy }, async (C) => {
    X.C = C;
    // the table stands in front of whoever is behind it
    if (X.L.table != null && scene !== "lamb") {
      const front = document.createElement("div");
      front.dataset.npFront = "";
      front.dataset.sfTied = "";
      front.style.cssText = `position:absolute;left:${b.x + X.L.table}px;top:${b.y}px;width:86px;height:${H0}px;z-index:2;opacity:0`;
      front.innerHTML = tableHtml(S, H.room.data);
      run.stage.appendChild(front);
      X.front = front;
      run.fx(front, [{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "forwards" });
    }
    try {
      if (scene === "lamb") await road(X, C, rc);
      else await SCENES[scene](X);
    } finally { tidy(); }
  });
  return run.sleep(1500);
}

defineSeason({
  id: "noel-provencal-fr",
  name: "Noël en Provence",
  since: "0.3.4",
  version: 2,
  aka: ["fêtes calendales", "lou gros soupa"],
  cultures: ["france"],
  region: ["Provence-Alpes-Côte d'Azur"],
  date: DATE.fixed(12, 24, 12, 25),
  parts: { lead: { days: 7 }, after: { days: 2 } },
  play: noel,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the grandmother", select: '[data-sf-actor="grandmother"]' },
    decor: { name: "the room", id: "np-room", min: 1 },
  },
  internals: { plan, weatherOf, layout, choose, roadCard, santonsIn, WHEAT_H, DISHES, TABLE_OF, ORDER, F, KIN, PLACE, BACK, CANDLE_X },
});
} // end of the show's own code
}
