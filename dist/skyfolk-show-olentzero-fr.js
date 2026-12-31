// Skyfolk 0.3.6, show file "olentzero-fr": built from src/seasons/olentzero-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "olentzero-fr";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blankFirst, bob, breath, cardLeg, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, hl, imgHtml, lampsLit, lazyArt, nod, out, pen, px, rise, setFrame, shown, smallHours, steadyGlowHtml, sweat, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// olentzero-fr: Olentzero, 23 and 24 December (the charcoal burner by his smoking mound; the straw figure stuffed, then carried from door to door on a laurel litter; his way down the mountain with his sack and his news; the log in the hearth)
//
// The French Basque Country. Sourced: the round with the straw figure, his way
// down from the mountain with the news of the longer days (two sources or
// more); the log at which he warms himself (one source). The mound, the
// stuffing, the news told with two hands, the basket, the robin and all the
// weather are the show's own. His face is an ordinary ruddy face with a few
// smudges of soot, the pipe is unlit, and no figure ever has an umbrella.

// ---- art
const OL_PAL = {
  ...PAL,
  c: "#e5866c", S: "#8a776d", K: "#3a2d26", M: "#8e3b30", B: "#27407a", D: "#1a2c58", T: "#6b4a33", t: "#3f2b1e",
  P: "#56627c", p: "#a48d68", O: "#3a281c", q: "#b97f45", J: "#b09568", j: "#7d6641", L: "#222028", Y: "#dcb448", h: "#e2cd9c",
  R: "#8e2b25", m: "#6a5c52", z: "#c9ad7c", Z: "#a68c62", G: "#87a09b", g: "#66827f", E: "#8a6a48", F: "#6c5038",
  V: "#3f7a41", U: "#2c5a30", W: "#eee9dc", C: "#c8453c", I: "#e7edf2", i: "#93a9c6", x: "#4a3b40", X: "#31272c",
  1: "#f2b450", 2: "#ffdf82", 3: "#ee7a2c", 4: "#8d93a3", 5: "#c9ced8", 6: "#3f74c0",
  7: "#5f708c", 8: "#eef3fa", 9: "#4f5057", N: "#c4603c", // 7, 8: a breath; 9: a dark pane; N: a chestnut
};
// A thick limb through pts, with a dark edge so it shows against the body.
const limbOn = (g, pts, ch, edge, hand = true) => {
  const at = [];
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = pts[i - 1], [c, d] = pts[i], n = Math.max(Math.abs(c - a), Math.abs(d - b), 1);
    for (let k = 0; k <= n; k++) at.push([Math.round(a + ((c - a) * k) / n), Math.round(b + ((d - b) * k) / n)]);
  }
  for (const [x, y] of at) for (let j = -1; j <= 2; j++) for (let i = -1; i <= 2; i++) if ((i > -1 && i < 2) || (j > -1 && j < 2)) px(g, x + i, y + j, edge);
  for (const [x, y] of at) { hl(g, x, x + 1, y, ch); hl(g, x, x + 1, y + 1, ch); }
  if (!hand) return;
  const [x, y] = pts[pts.length - 1];
  for (let j = -1; j <= 2; j++) hl(g, x - 1, x + 2, y + j, "s");
  px(g, x - 1, y - 1, edge); px(g, x + 2, y + 2, edge); px(g, x - 1, y + 2, edge); px(g, x + 2, y - 1, edge);
};
const STEP = [[-2, 2], [0, 0], [2, -2], [0, 0]];

// Olentzero, facing right. OW × OH; his feet on the last row.
const OW = 40, OH = 36;
const BERET = (H, hx, hy, snow) => {
  if (snow) { // a white round cake on the dark rim
    H(18 + hx, 22 + hx, hy - 3, "n"); H(15 + hx, 26 + hx, hy - 2, "n"); H(14 + hx, 28 + hx, hy - 1, "n"); H(13 + hx, 29 + hx, hy, "n"); H(11 + hx, 30 + hx, hy + 1, "n"); H(11 + hx, 30 + hx, hy + 2, "B"); H(11 + hx, 30 + hx, hy + 3, "B"); H(14 + hx, 27 + hx, hy + 4, "D");
    for (const [x0, x1, y] of [[12, 15, 2], [19, 24, 2], [28, 29, 2], [21, 22, 3], [16, 18, -1], [24, 25, 0]]) H(x0 + hx, x1 + hx, hy + y, y < 1 ? "I" : "n"); // uneven, over the rim
    return;
  }
  H(21 + hx, 22 + hx, hy - 1, "D"); H(16 + hx, 26 + hx, hy, "B"); H(13 + hx, 29 + hx, hy + 1, "B"); H(11 + hx, 30 + hx, hy + 2, "B"); H(11 + hx, 30 + hx, hy + 3, "B"); H(14 + hx, 27 + hx, hy + 4, "D");
};
const headOn = (g, hx, hy, o = {}) => {
  const [P, H] = pen(g);
  for (let y = 5; y <= 12; y++) H((y === 12 ? 16 : 15) + hx, 26 + hx, y + hy, "s");
  H(15 + hx, 16 + hx, hy + 5, "K"); H(15 + hx, 15 + hx, hy + 6, "K"); H(15 + hx, 15 + hx, hy + 7, "K"); P(17 + hx, hy + 8, "c");
  const e = o.eye || 0;
  P(21 + hx, hy + 7 + e, "k"); P(21 + hx, hy + 8 + e, "k"); P(25 + hx, hy + 7 + e, "k"); P(25 + hx, hy + 8 + e, "k");
  P(27 + hx, hy + 8, "s"); P(27 + hx, hy + 9, "c"); P(26 + hx, hy + 9, "c");
  H(18 + hx, 19 + hx, hy + 9, "c"); H(18 + hx, 19 + hx, hy + 10, "c"); P(25 + hx, hy + 10, "c");
  H(17 + hx, 18 + hx, hy + 6, "S"); P(23 + hx, hy + 9, "S"); if (o.wiped) { H(22 + hx, 24 + hx, hy + 5, "S"); P(20 + hx, hy + 5, "S"); }
  // the short black beard round the chin, his own small mouth in it
  H(15 + hx, 16 + hx, hy + 10, "K"); H(16 + hx, 19 + hx, hy + 11, "K"); H(24 + hx, 26 + hx, hy + 11, "K");
  H(17 + hx, 26 + hx, hy + 12, "K"); H(18 + hx, 25 + hx, hy + 13, "K"); H(20 + hx, 23 + hx, hy + 14, "K");
  H(21 + hx, 23 + hx, hy + 11, "M");
  if (o.pipe !== false && o.cold) { H(23 + hx, 24 + hx, hy + 13, "l"); H(25 + hx, 26 + hx, hy + 14, "l"); H(26 + hx, 28 + hx, hy + 15, "l"); H(26 + hx, 28 + hx, hy + 16, "q"); H(26 + hx, 28 + hx, hy + 14, "m"); } // in the cold it hangs low, clear of his breath
  else if (o.pipe !== false) { H(24 + hx, 29 + hx, hy + 11, "q"); P(29 + hx, hy + 10, "q"); H(29 + hx, 31 + hx, hy + 9, "q"); H(29 + hx, 31 + hx, hy + 8, "q"); P(30 + hx, hy + 7, "m"); }
};
const bellyOn = (g, coat, o = {}) => {
  const [P, H] = pen(g), thin = o.thin || 0;
  const rows = [[15, 26], [13, 28], [12, 29], [11, 30], [10, 31], [10, 31], [10, 31], [10, 31], [11, 30], [11, 30], [12, 29], [12, 29]];
  rows.forEach(([a, b], i) => H(a + (i > 3 && i < 10 ? thin : 0), b - (i > 2 && i < 10 ? thin * 2 : 0), 15 + i, coat));
  H(11 + thin, 30 - thin * 2, 23, "t");
  P(23 - thin, 17, "t"); P(23 - thin, 20, "t"); H(14, 16, 25, "t");
};
const ozFrame = (o, f) => {
  const g = grid(OW, OH), [P, H] = pen(g);
  const coat = o.hot ? "6" : "T"; // hot: his blue shirt, so the bare forearms show
  const walking = f < 4 ? f : f >= 12 && f <= 19 ? f % 4 : -1;
  const lean = f === 10 ? 4 : 0, [a, b] = walking < 0 ? [0, 0] : STEP[walking];
  // legs, patched trousers, boots heels down
  for (const [x, d, patch] of [[14, a, true], [23, b, false]]) {
    for (let y = 27; y <= 32; y++) { const s = Math.round((d * (y - 26)) / 6); H(x + s, x + s + 4, y, "P"); }
    if (patch) { H(x + 1 + Math.round(d / 2), x + 2 + Math.round(d / 2), 29, "p"); H(x + 1 + Math.round(d / 2), x + 2 + Math.round(d / 2), 30, "p"); }
    H(x + d, x + d + 5, 33, "O"); H(x + d - 0, x + d + 6, 34, "O"); H(x + d, x + d + 6, 35, "O");
  }
  bellyOn(g, coat);
  const hx = lean * 2, hy = 4 + (f === 10 ? 5 : f === 7 ? -1 : 0);
  if (f === 10) for (let y = 15; y <= 19; y++) H(22, 33, y + 1, coat);
  headOn(g, hx - (f === 7 ? 3 : 0), hy - 3, { eye: f === 7 ? -2 : 0, pipe: ![8, 9, 10, 11, 20].includes(f), wiped: o.wiped, cold: o.cold });
  if (f !== 10) BERET(H, f === 7 ? -6 : 0, f === 7 ? 2 : hy - 3, o.snow);
  else { H(17 + hx, 24 + hx, hy + 1, "K"); H(16 + hx, 26 + hx, hy + 2, "K"); H(15 + hx, 18 + hx, hy + 3, "K"); } // bareheaded: his hair
  if (o.cold) { H(15 + hx, 27 + hx, hy + 12, "C"); H(14 + hx, 28 + hx, hy + 13, "C"); H(14, 16, 18, "C"); H(14, 16, 19, "C"); H(14, 16, 20, "C"); }
  const arm = (pts) => {
    if (!o.hot) return limbOn(g, pts, coat, "t");
    const mid = [(pts[0][0] + pts[1][0]) >> 1, (pts[0][1] + pts[1][1]) >> 1]; // rolled above the elbow
    limbOn(g, pts, "s", "t"); limbOn(g, [pts[0], mid], coat, "t", false);
  };
  const carry = () => arm([[14, 18], [9, 20], [9, 15]]);
  if (f <= 4) { carry(); arm(f === 1 ? [[26, 18], [31, 22], [31, 25]] : f === 3 ? [[26, 18], [29, 23], [27, 26]] : [[26, 18], [31, 22], [30, 26]]); }
  else if (f === 5) { arm([[13, 18], [8, 22], [8, 27]]); arm([[27, 18], [32, 22], [32, 27]]); }
  else if (f === 6) { arm([[13, 18], [8, 22], [8, 27]]); arm([[27, 18], [35, 14], [30, 5]]); }
  else if (f === 7) { arm([[13, 18], [8, 22], [9, 27]]); arm([[27, 18], [32, 22], [32, 26]]); }
  else if (f === 8) { arm([[13, 18], [9, 23], [16, 19]]); arm([[28, 18], [32, 23], [25, 19]]); }
  else if (f === 9) { arm([[13, 18], [8, 18], [1, 16]]); arm([[27, 18], [32, 18], [37, 16]]); }
  else if (f === 10) { // bowing, the beret swept out in his hand
    arm([[14, 19], [10, 24], [13, 27]]); arm([[29, 19], [32, 24], [33, 27]]);
    H(30, 37, 28, "B"); H(28, 39, 29, o.snow ? "n" : "B"); H(29, 38, 30, "B"); H(31, 36, 31, "D");
  } else if (f === 11) { // a fist under his beard, one finger upright before his lips
    arm([[13, 18], [8, 22], [8, 27]]); arm([[27, 18], [34, 23], [24, 19]]);
    for (let y = 12; y <= 17; y++) { P(21, y, "k"); H(22, 23, y, "s"); P(24, y, "k"); } H(22, 23, 11, "k");
  }
  else if (f <= 15) { carry(); arm([[27, 18], [36, 12], [31, 4]]); }
  else if (f <= 19) { // the sack held over his head with both hands
    H(12, 30, 0, "J"); for (let y = 1; y <= 3; y++) H(9, 33, y, "J"); H(8, 34, 4, "J"); H(8, 34, 5, "j"); H(8, 11, 6, "J"); H(8, 10, 7, "J"); H(31, 34, 6, "J"); H(32, 34, 7, "J"); H(14, 16, 0, "L"); H(20, 23, 0, "L"); P(15, 2, "j"); P(26, 3, "j");
    arm([[14, 18], [7, 16], [9, 8]]); arm([[27, 18], [35, 16], [32, 8]]);
  } else if (f === 20) { arm([[13, 18], [13, 25], [24, 18]]); arm([[28, 18], [33, 23], [29, 17]]); }
  else { arm([[13, 18], [8, 22], [8, 27]]); arm([[27, 18], [36, 12], [31, 4]]); }
  return out(g);
};
const OZ_N = 22;
const ozSheet = (o) => Array.from({ length: OZ_N }, (_, f) => ozFrame(o, f));

// Olentzero sitting (on a stump, on a stool too small), facing right.
const SW = 48, SH = 34;
const sitFrame = (o, f) => {
  const g = grid(SW, SH), [P, H] = pen(g);
  const belly = f === 8 ? 4 : f === 9 ? -2 : 0, feet = f === 6;
  // legs forward, the boots on or off
  for (let y = 25; y <= 29; y++) H(22, 33, y, "P");
  H(27, 30, 26, "p"); H(27, 30, 27, "p");
  if (o.socks) {
    if (feet) { // both feet up to the warmth, soles to the fire, a toe out of one sock
      for (let y = 24; y <= 28; y++) H(30, 39, y, "P");
      for (let y = 19; y <= 28; y++) H(y < 21 || y > 26 ? 41 : 40, y < 21 || y > 26 ? 45 : 46, y, "4");
      H(40, 41, 27, "5"); H(40, 41, 28, "5");
      for (let y = 15; y <= 19; y++) H(y === 15 ? 43 : 42, y === 15 ? 45 : 46, y, "s"); P(45, 16, "c"); H(42, 46, 20, "O");
    }
    else { for (let y = 28; y <= 31; y++) H(31, 34, y, "P"); H(31, 39, 32, "5"); H(31, 39, 33, "4"); H(32, 36, 31, "5"); H(40, 42, 31, "s"); H(40, 42, 32, "s"); P(42, 31, "c"); }
  } else { for (let y = 28; y <= 31; y++) H(30, 34, y, "P"); H(30, 37, 32, "O"); H(30, 37, 33, "O"); }
  bellyOn(g, "T", { thin: belly });
  const back = f === 7;
  if (back) { // his head turned right round to the corner
    const h = grid(SW, SH);
    headOn(h, 0, 1, { pipe: false }); BERET((a, b, y, c) => hl(h, a, b, y, c), 0, 1, o.snow);
    for (let y = 0; y < 16; y++) for (let x = 0; x < SW; x++) if (h[y][x] !== ".") px(g, 33 - x, y + 3, h[y][x]);
  } else { headOn(g, 0, 1, { pipe: f === 4, cold: o.cold }); BERET(H, 0, 1, o.snow); }
  if (o.cold) { H(15, 27, 16, "C"); H(14, 28, 17, "C"); }
  const arm = (pts) => limbOn(g, pts, "T", "t");
  const bowl = (x, y) => { H(x, x + 11, y, "h"); H(x, x + 11, y + 1, "q"); H(x + 1, x + 10, y + 2, "q"); H(x + 2, x + 9, y + 3, "q"); H(x + 4, x + 7, y + 4, "O"); };
  const spoon = (x, y) => { H(x, x + 2, y, "4"); H(x, x + 2, y + 1, "4"); P(x + 3, y + 2, "4"); P(x + 4, y + 3, "4"); P(x + 5, y + 4, "4"); };
  if (f === 0 || f === 2) { bowl(27, 21); spoon(f ? 29 : 34, 17); arm([[14, 19], [18, 26], [27, 24]]); arm([[27, 18], [36, 16], [f ? 33 : 37, 19]]); }
  else if (f === 1) { bowl(27, 21); arm([[14, 19], [18, 26], [27, 24]]); arm([[27, 18], [35, 21], [30, 14]]); spoon(24, 11); }
  else if (f === 3) { // the bowl turned over, high, and he peers up under it
    H(30, 37, 2, "O"); H(28, 39, 3, "q"); H(27, 40, 4, "q"); H(26, 41, 5, "q"); H(26, 41, 6, "h");
    arm([[14, 19], [22, 21], [27, 9]]); arm([[27, 18], [37, 17], [39, 9]]);
  } else if (f === 4) { bowl(27, 21); arm([[14, 19], [18, 26], [27, 24]]); arm([[27, 18], [36, 24], [38, 22]]); }
  else if (f === 5) { arm([[15, 19], [24, 22], [39, 17]]); arm([[27, 18], [34, 15], [43, 13]]); }
  else if (f === 10) { arm([[14, 19], [12, 24], [17, 27]]); arm([[27, 18], [34, 21], [38, 19]]); H(37, 42, 15, "L"); H(36, 43, 16, "L"); H(36, 43, 17, "L"); H(37, 41, 18, "L"); }
  else if (f === 11) { arm([[14, 19], [12, 24], [17, 27]]); arm([[27, 18], [36, 21], [45, 24]]); }
  else if (f === 12) { arm([[14, 19], [6, 21], [3, 26]]); arm([[27, 18], [33, 23], [30, 26]]); } // back into his sack
  else { arm([[14, 19], [11, 24], [15, 28]]); arm([[27, 18], [33, 23], [30, 26]]); }
  return out(g);
};
const sitSheet = (o) => Array.from({ length: 13 }, (_, f) => sitFrame(o, f));
const sackRows = (() => {
  const g = grid(14, 18), [P, H] = pen(g);
  H(6, 9, 1, "L"); H(5, 11, 2, "L"); H(8, 10, 0, "L"); H(4, 7, 3, "L");
  H(3, 11, 4, "j"); H(3, 11, 5, "J");
  for (let y = 6; y <= 17; y++) H(y > 15 ? 2 : y < 8 ? 2 : 0, y > 15 ? 11 : y < 8 ? 11 : 13, y, "J");
  H(3, 4, 9, "j"); H(8, 10, 13, "j"); P(2, 14, "j"); H(4, 6, 6, "j"); H(9, 10, 3, "L");
  return out(g);
})();
const coatOver = ["....tTTWWTTt....", "..tTTTTWWTTTTt..", ".tTTTTTttTTTTTt.", "tTTTtTTqtTTtTTTt", "tTTttTTttTTttTTt", "tTTttTTqtTTttTTt", "tTTttTTttTTttTTt", "ttt.tTTttTTt.ttt", "sss.tTTttTTt....", "....tttttttt...."].map((r) => r.replace(/s/g, "t"));
const fist = ["ssss", "ssss", "ssss", ".ss."];
const robin = ["....aaa..", "...aakaay", "a..aaCCC.", "aaaaCCCC.", ".aaCCCC..", "...O..O.."];
const drips = [0, 1].map((k) => {
  const g = grid(OW + 2, 22), [P] = pen(g);
  for (const [x, y] of [[11, 9], [16, 11], [29, 10], [33, 8], [9, 7]]) { P(x, y + k * 5, "v"); P(x, y + 1 + k * 5, "g"); P(x, y + 2 + k * 5, "u"); }
  return out(g);
});

// The children, facing right. coat, hair, beret colour, girl, tall; wet (cape and hood), hot (shirt), cold (scarf), night.
const KW = 24;
const kidFrame = (o, f) => {
  const tall = o.tall ? 4 : 0, H0 = 25 + tall, g = grid(KW, H0), [P, H] = pen(g);
  const walk = f < 4 ? f : f >= 5 && f <= 8 ? f - 5 : -1, [a, b] = walk < 0 ? [0, 0] : STEP[walk];
  const coat = o.hot && !o.wet ? "W" : o.coat;
  for (const [x, d] of [[9, a], [13, b]]) {
    for (let y = 18 + tall; y < H0 - 1; y++) { const s = Math.round((d * (y - 17 - tall)) / 6); H(x + s, x + s + 1, y, o.girl ? "O" : "P"); }
    H(x + d, x + d + 2, H0 - 1, "k");
  }
  for (let y = 11; y <= 18 + tall; y++) { const w = o.girl || o.wet ? Math.floor((y - 11) / 3) : 0; H(8 - w, 15 + w, y, coat); }
  if (o.hot) H(8, 15, 18 + tall, o.coat);
  for (let y = 3; y <= 9; y++) H(8, 15, y, "s");
  H(9, 14, 10, "s");
  H(8, 15, 2, o.hair); H(8, 9, 3, o.hair); H(8, 9, 4, o.hair); H(8, 8, 5, o.hair); H(8, 8, 6, o.hair);
  if (o.girl) { for (let y = 5; y <= 12; y++) H(6, 8, y, o.hair); H(6, 7, 13, o.hair); }
  const open = f === 10 || f === 19;
  P(12, 5, "k"); P(12, 6, "k"); P(15, 5, "k"); P(15, 6, "k"); P(11, 7, "c"); P(10, 7, "c");
  if (open) { H(12, 14, 8, "M"); H(12, 14, 9, "M"); } else H(13, 14, 8, "M");
  if (o.wet) { H(9, 14, 0, coat); H(7, 16, 1, coat); H(7, 16, 2, coat); for (let y = 3; y <= 11; y++) H(6, 8, y, coat); H(16, 16, 3, coat); }
  else if (o.beret) { H(10, 14, 0, o.beret); H(7, 16, 1, o.beret); H(7, 16, 2, o.beret); }
  if (o.cold) { H(8, 15, 11, "C"); H(8, 15, 12, "C"); H(7, 8, 13, "C"); H(7, 8, 14, "C"); }
  if (o.hood) { /* the night shirt's collar */ }
  const arm = (pts) => {
    if (!o.hot) return limbOn(g, pts, coat, "t");
    limbOn(g, pts, "s", "t"); limbOn(g, pts.slice(0, 2), coat, "t", false);
  };
  const t = tall >> 1;
  const hold = () => arm([[14, 13], [19, 16], [18, 11]]); // the hand up on the pole at the shoulder
  const basketArm = () => arm([[14, 12], [18, 15], [21, 13]]); // bent: the basket hangs by the elbow
  if (o.basket) { if (f === 11) arm([[15, 12], [19, 10], [22, 8]]); else arm([[7, 12], [4, 16], [5, 19]]); basketArm(); }
  else if (f === 18) { arm([[7, 12], [4, 16], [5, 19]]); arm([[14, 13], [17, 16], [18, 18]]); } // stooping to set the litter down
  else if (f === 19) { arm([[7, 12], [4, 16], [5, 19]]); hold(); }
  else if (f === 20) { arm([[7, 12], [3, 19], [2, 24]]); arm([[16, 12], [20, 19], [21, 24]]); } // holding the sleeves
  else if (f === 21) { arm([[7, 12], [2, 12], [6, 9]]); arm([[16, 12], [22, 12], [19, 9]]); } // the beret lowered
  else if (f === 22) { arm([[7, 12], [2, 8], [6, 1]]); arm([[16, 12], [22, 8], [19, 1]]); } // the beret held up
  else if (f === 23) { arm([[8, 13], [8, 17], [13, 15]]); arm([[14, 12], [13, 16], [16, 12]]); } // straw drawn back, to push
  else if (f < 4 || f === 4) { const s = walk === 0 ? 2 : walk === 2 ? -2 : 0; arm([[7, 12], [4 - s / 2, 15 + t], [4 - s, 18 + t]]); arm([[15, 12], [18 + s / 2, 15 + t], [18 + s, 18 + t]]); }
  else if (f <= 9) { arm([[7, 12], [4, 16], [5, 19]]); hold(); }
  else if (f === 10) { arm([[7, 12], [3, 16], [4, 19]]); arm([[15, 12], [19, 16], [18, 19]]); }
  else if (f === 11) { arm([[7, 12], [4, 16], [4, 19]]); arm([[14, 12], [18, 14], [21, 10]]); }
  else if (f === 12) { arm([[8, 13], [13, 17], [19, 14]]); arm([[14, 12], [18, 13], [21, 11]]); }
  else if (f === 13) { arm([[8, 13], [13, 18], [19, 18]]); arm([[14, 12], [19, 15], [21, 16]]); }
  else if (f === 14) { arm([[7, 12], [3, 17], [10, 16]]); arm([[15, 12], [20, 17], [14, 17]]); }
  else if (f === 15) { arm([[7, 12], [4, 12], [1, 11]]); arm([[15, 12], [18, 12], [21, 11]]); }
  else if (f === 16) { arm([[8, 13], [12, 15], [19, 14 + t]]); arm([[14, 12], [18, 12], [21, 12 + t]]); }
  else { hold(); arm([[9, 12], [3, 9], [2, 3]]); }
  return out(g);
};
const kidSheet = (o) => Array.from({ length: 24 }, (_, f) => kidFrame(o, f));
const KIDS = [
  { coat: "C", hair: "a", beret: "B" }, { coat: "6", hair: "b", beret: "" }, { coat: "y", hair: "k", beret: "R", girl: true },
  { coat: "3", hair: "b", beret: "" }, { coat: "u", hair: "a", beret: "", girl: true, tall: true },
];
const KID_LOOKS = { "": {}, Wet: { wet: true }, Hot: { hot: true }, Cold: { cold: true }, WetCold: { wet: true, cold: true } };

// The old woman in the blue pinafore, facing right: 0 stand, 1 2 clapping, 3 holding the food out, 4 reaching up, 5 reaching,
// 6 laying a thing in the basket, 7 putting the chestnut in the straw hand.
const womanFrame = (f) => {
  const g = grid(22, 28), [P, H] = pen(g);
  for (let y = 24; y <= 26; y++) { H(8, 9, y, "O"); H(13, 14, y, "O"); }
  H(8, 10, 27, "k"); H(13, 15, 27, "k");
  for (let y = 11; y <= 23; y++) { const w = Math.floor((y - 11) / 4); H(7 - w, 15 + w, y, "x"); }
  for (let y = 14; y <= 23; y++) H(10, 15 + Math.floor((y - 11) / 5), y, "v");
  H(10, 14, 13, "v"); H(10, 10, 11, "v"); H(10, 10, 12, "v"); H(14, 14, 11, "v"); H(14, 14, 12, "v");
  for (let y = 4; y <= 10; y++) H(8, 15, y, "s");
  H(8, 15, 2, "4"); H(7, 14, 3, "4"); H(7, 9, 4, "4"); H(7, 8, 5, "4"); H(7, 8, 6, "4"); H(8, 11, 1, "4"); H(5, 7, 1, "5"); H(4, 7, 2, "5"); H(5, 7, 3, "5");
  P(12, 6, "k"); P(15, 6, "k"); P(11, 8, "c"); H(13, 14, 9, "M");
  g.unshift(...grid(22, 8));
  const arm = (pts) => limbOn(g, pts.map(([x, y]) => [x, y + 8]), "x", "X");
  if (f === 0) { arm([[7, 12], [4, 16], [5, 19]]); arm([[15, 12], [18, 16], [17, 19]]); }
  else if (f === 1) { arm([[8, 13], [13, 17], [16, 12]]); arm([[15, 12], [19, 15], [17, 12]]); }
  else if (f === 2) { arm([[8, 13], [12, 18], [16, 17]]); arm([[15, 12], [19, 10], [18, 6]]); }
  else if (f === 3) { arm([[8, 13], [12, 17], [16, 16]]); arm([[14, 12], [17, 15], [20, 14]]); }
  else if (f === 4) { arm([[7, 12], [4, 16], [5, 19]]); arm([[14, 12], [20, 5], [20, -7]]); }
  else if (f === 5) { arm([[7, 12], [4, 16], [5, 19]]); arm([[14, 12], [18, 13], [20, 11]]); }
  else if (f === 6) { arm([[8, 13], [12, 17], [16, 16]]); arm([[14, 12], [18, 15], [21, 16]]); }
  else { arm([[7, 12], [4, 16], [5, 19]]); arm([[14, 12], [18, 9], [20, 5]]); }
  return out(g);
};
// The straw figure, sitting, facing right: 0 half full, 1 nearly full, 2 whole, 3 its head nodding forward. No beret: that is its own picture.
const strawFrame = (f) => { // 4 5: half and nearly full, a sleeve held out on each side
  const held = f > 3, g = grid(24, 24), [P, H] = pen(g), fill = held ? f - 4 : Math.min(f, 2), nod = f === 3 ? 3 : 0;
  const w = fill === 0 ? 3 : fill === 1 ? 1 : 0;
  // legs out in front, straw at the ankles
  for (let y = 19; y <= 22; y++) H(9, 19 - w, y, "P");
  H(14, 15, 20, "p"); H(20 - w, 22 - w, 19, "Y"); H(20 - w, 23 - w, 21, "Y"); H(20 - w, 22 - w, 23, "Y");
  // the old coat, fat with straw
  const rows = [[7, 14], [5, 16], [4, 17], [3, 18], [3, 18], [3, 18], [3, 18], [4, 17], [5, 16]];
  rows.forEach(([a, b], i) => H(a + w, b - w, 11 + i, "T"));
  H(4 + w, 17 - w, 17, "t"); P(12, 13, "t"); P(12, 15, "t"); H(6, 8, 14, "p"); H(6, 8, 15, "p");
  if (fill < 2) { P(5, 22, "Y"); P(4, 23, "Y"); P(7, 23, "Y"); }
  // the rag head with its stitched face and little beard
  for (let y = 3; y <= 11; y++) H((y < 4 || y > 10 ? 9 : 8) + nod, (y < 4 || y > 10 ? 15 : 16) + nod, y + (nod ? 2 : 0), "z");
  const hy = nod ? 2 : 0;
  H(11 + nod, 12 + nod, 6 + hy, "k"); H(11 + nod, 12 + nod, 7 + hy, "k"); H(14 + nod, 15 + nod, 6 + hy, "k"); H(14 + nod, 15 + nod, 7 + hy, "k"); H(11 + nod, 15 + nod, 10 + hy, "F"); P(11 + nod, 9 + hy, "F"); P(13 + nod, 9 + hy, "F"); P(15 + nod, 9 + hy, "F"); P(9 + nod, 7 + hy, "Z"); P(9 + nod, 9 + hy, "Z");
  H(15 + nod, 19 + nod, 9 + hy, "q"); H(19 + nod, 20 + nod, 8 + hy, "q"); H(19 + nod, 20 + nod, 7 + hy, "q");
  for (const [x, y] of [[7, 4], [6, 3], [7, 7], [6, 8], [17, 5], [18, 4]]) P(x + nod, y + hy, "Y");
  H(9, 15, 12, "Y"); P(8, 13, "Y"); P(16, 13, "Y"); P(11, 13, "Y");
  // the arm, straw bursting from the wrist
  if (held) {
    limbOn(g, [[6 + w, 12], [3, 14], [1, 15]], "T", "t", false); limbOn(g, [[17 - w, 12], [20, 14], [21, 15]], "T", "t", false);
    for (const [x, y] of [[0, 17], [1, 18], [2, 17], [21, 17], [22, 18], [23, 17]]) P(x, y, "Y");
  } else {
    limbOn(g, [[7 + w, 13], [10, 17], [15, 16]], "T", "t", false);
    for (const [x, y] of [[17, 15], [18, 14], [19, 13], [17, 16], [18, 16], [19, 16], [20, 16], [17, 17], [18, 18], [19, 19]]) P(x, y, "Y");
  }
  return out(g);
};
const BERET_S = ["......DD......", "...BBBBBBBB...", ".BBBBBBBBBBBB.", "BBBBBBBBBBBBBB", "..DDDDDDDDDD.."];
const BERET_ASKEW = ["..BBBB........", ".BBBBBBB......", "BBBBBBBBBB....", "DDBBBBBBBBBB..", "...DDDBBBBBBB.", "......DDBBBBBB", ".........DDD.."];
const sheetPad = (frames) => { const h = Math.max(...frames.map((f) => f.length)); return frames.map((f) => [...Array(h - f.length).fill(".".repeat(f[0].length)), ...f]); };
const oilcloth = (() => { // a checked blue and white one
  const g = grid(20, 12), [, H] = pen(g), at = (x, y) => px(g, x, y, ((x >> 1) + (y >> 1)) % 2 ? "W" : "6");
  for (let y = 0; y <= 10; y++) { const w = Math.min(9, 3 + y); for (let x = 10 - w; x <= 9 + w; x++) at(x, y); }
  for (const x of [1, 2, 3, 8, 9, 10, 11, 16, 17, 18]) at(x, 11);
  H(7, 12, 0, "u");
  return out(g);
})();
// The box, heaped with laurel leaves and twigs, on short legs; its poles are apart.
const litterRows = (snow, w = 34) => {
  const g = grid(w, 17), [P, H] = pen(g);
  for (let y = 9; y <= 14; y++) H(3, w - 4, y, y === 9 ? "E" : "F");
  for (let y = 15; y <= 16; y++) { H(4, 6, y, "O"); H(w - 7, w - 5, y, "O"); }
  for (let j = 0; j < 6; j++) for (let i = 0; i * 4 < w - 2; i++) {
    if (j === 0 && (i % 3 === 0 || i * 4 > w - 8)) continue;
    const x = i * 4 + (j % 2) * 2 + ((i * 7 + j * 3) % 3) - 1, y = 2 + j * 2 + ((i * 5 + j) % 3) - 1, up = (i + j) % 2 ? 1 : -1;
    const c = (i * 2 + j) % 4 === 0 ? "e" : (i + j * 2) % 3 ? "V" : "U";
    P(x, y + up, c); H(x + 1, x + 2, y, c); H(x + 1, x + 2, y + 1, c === "U" ? "V" : "U"); P(x + 3, y - up, c);
    if (snow && j < 2) H(x + 1, x + 2, y, "n");
  }
  for (const [x, y] of [[1, 6], [2, 7], [w - 2, 4], [w - 3, 5], [9, 1], [10, 2], [w - 11, 0], [w - 11, 1]]) P(x, y, "b");
  return out(g);
};
const poleRows = (w) => { const g = grid(w, 3), [, H] = pen(g); H(0, w - 1, 0, "l"); H(0, w - 1, 1, "q"); H(0, w - 1, 2, "E"); return out(g); };
const gripRows = [".ss.", "ssss", "ssss"];
const lampRows = [".OOO.", "OOOOO", "O222O", "O212O", "OOOOO"];
const basketRows = (n) => {
  const g = grid(14, 11), [P, H, V] = pen(g);
  H(4, 9, 0, "E"); P(3, 1, "E"); P(10, 1, "E"); V(2, 2, 5, "E"); V(11, 2, 5, "E");
  if (n > 0) { H(4, 6, 3, "l"); H(3, 7, 4, "l"); H(3, 7, 5, "b"); }
  if (n > 1) { H(9, 10, 3, "d"); H(8, 10, 4, "d"); }
  if (n > 2) { H(5, 8, 2, "l"); }
  if (n > 3) { H(8, 10, 2, "d"); }
  H(0, 13, 6, "E"); for (let y = 7; y <= 10; y++) H(y > 9 ? 2 : 1, y > 9 ? 11 : 12, y, y % 2 ? "q" : "E"); H(5, 8, 7, "W"); H(6, 7, 8, "W");
  return out(g);
};
const loafRows = ["..llll..", ".llllll.", "llbllbll", "bbbbbbbb"];
const sausageRows = ["dd......", ".ddddd..", "...ddddd", "......dd"];
const chestnutRows = [".NNN.", "NhhNN", "NhNNN", "NNNNN", ".lll."];
const noteRows = ["...uu..", "...uuu.", "...u.uu", "...u..u", "...u...", ".uuu...", "uuuu...", "uuuu...", ".uu...."];
const breathRows = [".7777.", "788887", ".7777."];
const printRows = [".4444...", "444444.4", "444444.4", ".4444..."];

// The white house with dark red beams: 0 shut, 1 open. eave: a long porch roof to stand under.
const houseRows = (open, lit, snow) => {
  const g = grid(36, 44), [P, H, V] = pen(g);
  for (let y = 0; y <= 8; y++) H(Math.max(0, 12 - y * 2), Math.min(35, 23 + y * 2), y, y % 3 === 2 ? "d" : "R");
  H(0, 35, 8, "d");
  for (let y = 9; y <= 43; y++) H(2, 33, y, "w");
  H(2, 33, 9, "R"); H(2, 33, 10, "R"); V(2, 9, 43, "R"); V(3, 9, 43, "R"); V(32, 9, 43, "R"); V(33, 9, 43, "R");
  for (let y = 15; y <= 24; y++) H(7, 13, y, lit ? "1" : "9");
  V(10, 15, 24, "R"); H(7, 13, 19, "R"); H(6, 14, 14, "R"); H(6, 14, 25, "R"); V(6, 14, 25, "R"); V(14, 14, 25, "R");
  H(17, 29, 12, "R"); H(17, 29, 13, "R"); V(17, 12, 43, "R"); V(18, 12, 43, "R"); V(28, 12, 43, "R"); V(29, 12, 43, "R");
  for (let y = 14; y <= 43; y++) H(19, 27, y, open ? (y < 18 ? "X" : "x") : "R");
  if (!open) { V(22, 15, 42, "d"); V(25, 15, 42, "d"); P(26, 29, "y"); P(26, 30, "y"); }
  else for (let y = 14; y <= 43; y++) H(19, 20, y, "d");
  if (snow) { for (let y = 0; y <= 7; y++) { P(Math.max(0, 12 - y * 2), y, "n"); P(Math.min(35, 23 + y * 2), y, "n"); P(Math.max(0, 13 - y * 2), y, "n"); } H(12, 23, 0, "n"); }
  return out(g);
};
const eaveRows = (() => { const g = grid(46, 6), [, H] = pen(g); H(0, 41, 0, "d"); H(0, 43, 1, "R"); H(0, 45, 2, "R"); H(0, 45, 3, "d"); return out(g); })();
const postRows = Array.from({ length: 42 }, () => "Rd");

// The mountain with its path, w cells wide and 46 tall. PATH: the path's bends as [fraction of w, cells above the ground].
const PATH = [[0.687, 20], [0.36, 18], [0.58, 9], [0.5, 0]];
const MH = 46;
const mountain = (w, snow) => {
  const g = grid(w, MH), [P, H] = pen(g);
  const top = (x) => {
    const u = x / w, a = 4 + Math.abs(u - 0.3) * 76, b = 16 + Math.abs(u - 0.76) * 80;
    return Math.round(Math.min(a, b) + ((x * 7) % 5 < 2 ? 1 : 0));
  };
  for (let x = 0; x < w; x++) for (let y = Math.min(MH, top(x)); y < MH; y++) P(x, y, y < top(x) + 2 ? (snow || (x / w > 0.22 && x / w < 0.38 && y < 9) ? "n" : "g") : y > MH - 9 && (x + y) % 7 < 2 ? "g" : "G");
  for (let i = 1; i < PATH.length; i++) {
    const [u0, h0] = PATH[i - 1], [u1, h1] = PATH[i], n = 60;
    for (let k = 0; k <= n; k++) {
      const x = Math.round((u0 + ((u1 - u0) * k) / n) * w), y = Math.round(MH - 1 - (h0 + ((h1 - h0) * k) / n)), th = i === 1 ? 1 : i === 2 ? 2 : 3;
      for (let t = 0; t < th; t++) H(x - th, x + th, y + t, snow ? "n" : t ? "Z" : "z");
    }
  }
  return out(g);
};
// The rock at the path's bend, higher and wider than he is when far off.
const rockRows = (snow) => {
  const g = grid(36, 32), [P, H] = pen(g);
  // its ragged outline: [from, to] of each row, two knobs at the top
  const edge = [[11, 14], [9, 16], [8, 18], [7, 19], [7, 25], [6, 28], [4, 29], [4, 29], [5, 30], [4, 32], [2, 32], [2, 31], [3, 32], [2, 33], [1, 33], [1, 34], [2, 34], [1, 33], [0, 33], [0, 34], [1, 35], [0, 35], [0, 34], [1, 34], [0, 35], [0, 35], [1, 35], [0, 34], [0, 35], [0, 35], [1, 34], [2, 33]];
  edge.forEach(([a, b], y) => { H(a, b, y, "4"); H(a, a + 2, y, "5"); H(b - 4 - (y % 3), b, y, "S"); });
  // cracks running aslant, and tufts of moss
  for (const [x, y, n, d] of [[13, 3, 9, 1], [24, 9, 8, -1], [6, 14, 9, 1], [19, 19, 10, 1], [10, 23, 7, -1]]) for (let k = 0; k < n; k++) { const cx = x + d * (k >> 1); P(cx, y + k, "9"); P(cx + 1, y + k, "5"); }
  for (const [x, y] of [[5, 27], [28, 29], [26, 6], [9, 10], [15, 30]]) { H(x, x + 3, y, "U"); H(x + 1, x + 2, y - 1, "V"); }
  if (snow) edge.slice(0, 6).forEach(([a, b], y) => H(a, b, y, y < 4 ? "n" : "I"));
  return out(g);
};
const moundRows = (snow) => {
  const g = grid(34, 30), [P, H] = pen(g);
  for (let y = 4; y < 30; y++) { const d = Math.round(16 * Math.sqrt((y - 3) / 27)); H(17 - d, 16 + d, y, y % 6 === 0 ? "F" : "E"); }
  H(13, 20, 3, "F"); H(15, 18, 4, "X");
  for (const [x, y] of [[8, 16], [22, 12], [13, 22], [26, 21], [18, 17], [6, 25], [21, 27]]) { H(x, x + 3, y, "F"); P(x + 1, y - 1, "U"); P(x + 2, y - 1, "U"); }
  if (snow) { H(10, 14, 6, "n"); H(19, 23, 6, "n"); H(8, 10, 9, "n"); H(24, 26, 9, "n"); }
  return out(g);
};
const smokeRows = (k, flat) => {
  const g = grid(24, 18), [, H] = pen(g);
  if (flat) for (let x = 0; x < 20; x++) { const y = 16 - (x > 6 ? 2 : 1) - ((x + k * 3) % 8 < 4 ? 0 : 1); H(x + 2, x + 3, y, x > 12 ? "5" : "4"); }
  else for (let y = 17; y >= 0; y--) { const x = 10 + Math.round(Math.sin((y + k * 4) / 3) * 2.5); H(x, x + (y < 7 ? 2 : 1), y, y < 7 ? "5" : "4"); }
  return out(g);
};
const lanternRows = ["..OO..", ".O..O.", "OOOOOO", "O2122O", "O2222O", "O2122O", "OOOOOO", "444444", "4555554".slice(0, 6)];
const stumpRows = ["..llllllllll..", ".lbllllllbll..", ".aaaaaaaaaaaa.", ".aabaaaaabaaa.", ".aabaaaaabaaa.", "aaaaaaaaaaaaaa"];
// The village at night: two house fronts, the window with the child on the first.
const villageRows = (snow) => {
  const g = grid(100, 58), [, H, V] = pen(g);
  const pane = (x0, x1, y0, y1) => {
    for (let y = y0; y <= y1; y++) H(x0, x1, y, "1");
    H(x0 - 1, x1 + 1, y0 - 1, "R"); H(x0 - 1, x1 + 1, y1 + 1, "R"); V(x0 - 1, y0, y1, "R"); V(x1 + 1, y0, y1, "R");
  };
  const house = (x0, x1, y0, win) => {
    for (let y = 0; y <= 7; y++) H(x0 + Math.max(0, 8 - y * 2), x1 - Math.max(0, 8 - y * 2), y0 + y, snow && y < 2 ? "n" : "R");
    for (let y = y0 + 8; y < 58; y++) H(x0 + 2, x1 - 2, y, "5");
    H(x0 + 2, x1 - 2, y0 + 8, "R"); V(x0 + 2, y0 + 8, 57, "R"); V(x1 - 2, y0 + 8, 57, "R");
    if (win) { pane(x0 + 6, x0 + 29, 28, 47); H(x0 + 4, x0 + 31, 49, "R"); pane(x0 + 14, x0 + 22, y0 + 12, y0 + 18); }
    else { // a door a head above a grown-up
      H(x1 - 18, x1 - 3, 11, "R"); for (let y = 12; y < 58; y++) H(x1 - 17, x1 - 4, y, "d"); V(x1 - 13, 13, 56, "R"); V(x1 - 8, 13, 56, "R"); H(x1 - 6, x1 - 5, 38, "y");
      pane(x0 + 7, x0 + 13, 16, 24); V(x0 + 10, 16, 24, "R"); H(x0 + 7, x0 + 13, 20, "R");
    }
  };
  house(0, 37, 4, true); house(62, 99, 0, false);
  return out(g);
};
const winKid = [0, 1].map((f) => {
  const g = grid(24, 18), [P, H] = pen(g);
  for (let y = 1; y <= 8; y++) H(8, 15, y, "s");
  H(8, 15, 0, "b"); H(7, 16, 1, "b"); H(7, 8, 2, "b"); H(7, 8, 3, "b"); H(15, 16, 2, "b"); P(10, 4, "k"); P(13, 4, "k"); P(9, 6, "c"); P(14, 6, "c"); H(11, 12, 7, "M");
  for (let y = 9; y <= 17; y++) H(8, 15, y, "W");
  H(10, 13, 9, "v");
  if (f) { limbOn(g, [[8, 10], [1, 6]], "W", "t"); limbOn(g, [[14, 10], [21, 6]], "W", "t"); }
  else { limbOn(g, [[7, 11], [6, 15]], "W", "t"); limbOn(g, [[15, 11], [16, 15]], "W", "t"); }
  return out(g);
});
// The room at night: a dark wall and floor, the stone hearth with its one big log.
const roomRows = (() => {
  const g = grid(100, 44), [P, H, V] = pen(g);
  for (let y = 0; y < 44; y++) H(y < 2 ? 2 : 0, y < 2 ? 97 : 99, y, y >= 40 ? "F" : "x");
  H(0, 99, 40, "E");
  for (let y = 8; y < 40; y++) H(66, 98, y, (y % 6 === 0 || (y % 12 < 6 ? y : y + 3) % 9 === 0) ? "4" : "5");
  H(63, 99, 6, "4"); H(63, 99, 7, "5"); H(63, 99, 8, "4");
  for (let y = 17; y < 40; y++) H(y < 20 ? 73 : 71, y < 20 ? 92 : 94, y, "L");
  H(69, 96, 40, "4"); H(69, 96, 41, "4");
  return out(g);
})();
const logRows = ["..aaaaaaaaaaaaaaaaaa..", "laaabaaaaaaaaabaaaaaal", "llaaaaaabaaaaaaaaaabll", "laaaaaaaaaaaabaaaaaall", "..OOOOOOOOOOOOOOOOOO.."];
const flameRows = [0, 1].map((k) => {
  const g = grid(22, 14), [, H] = pen(g);
  const h = k ? [3, 7, 10, 7, 12, 8, 11, 6, 8, 4, 2] : [4, 6, 9, 8, 11, 9, 12, 7, 7, 5, 2];
  h.forEach((v, i) => { for (let y = 14 - v; y < 14; y++) H(i * 2, i * 2 + 1, y, y > 14 - v / 2 ? "2" : "3"); });
  return out(g);
});
const stoolRows = ["qqqqqqqqqqqq", "EEEEEEEEEEEE", ".EE......EE.", ".EE......EE.", ".EE......EE."];
const bootRows = ["OOOO...OOOO..", "OOOO...OOOO..", "OOOO...OOOO..", "OOOOOO.OOOOOO", "OOOOOO.OOOOOO"];
const lumpRows = ["..LL..", "LLLLL.", "LLLLLL", ".LLLL."];
const tuftRows = ["..Y.Y.Y..", "Y.YYYYY.Y", ".YYYYYYY.", "YYYlYYYYY", ".YYYYYlY."];
const heapRows = ["........Y.Y.......", ".....Y.YYYYY.Y....", "...YYYYYlYYYYYY...", ".YYlYYYYYYYYlYYY.Y", "YYYYYYlYYYYYYYYYYY"];
const buttonRows = [".WWW.", "WkWkW", "WWWWW", "WkWkW", ".hhh."];
const bankRows = (() => {
  const g = grid(52, 30), [P] = pen(g);
  for (let y = 0; y < 30; y++) for (let x = 0; x < 52; x++) {
    const d = Math.min(((x - 18) / 18) ** 2 + ((y - 19) / 12) ** 2, ((x - 34) / 17) ** 2 + ((y - 14) / 13) ** 2);
    if (d <= 0.6 || (d <= 1 && (x + y) % 2)) P(x, y, "5");
  }
  return out(g);
})();

const art = (frames, o) => ({ frames, pal: OL_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const OZ_LOOKS = { "": {}, Hot: { hot: true }, Cold: { cold: true }, Snow: { snow: true }, SnowCold: { snow: true, cold: true }, Wiped: { wiped: true }, WipedHot: { wiped: true, hot: true }, WipedCold: { wiped: true, cold: true }, WipedSnow: { wiped: true, snow: true }, WipedSnowCold: { wiped: true, snow: true, cold: true } };
const ART = {
  ...Object.fromEntries(Object.entries(OZ_LOOKS).map(([v, o]) => [`oz${v}`, art(ozSheet(o))])),
  sit: art(sitSheet({})), sitCold: art(sitSheet({ cold: true })), sitSnow: art(sitSheet({ snow: true })), sitLog: art(sitSheet({ socks: true })),
  ...Object.fromEntries(KIDS.flatMap((o, i) => Object.entries(KID_LOOKS).map(([v, more]) => [`kid${i}${v}`, art(kidSheet({ ...o, ...more }))]))),
  ...Object.fromEntries(Object.entries(KID_LOOKS).map(([v, more]) => [`girl${v}`, art(kidSheet({ ...KIDS[4], ...more, basket: true }))])),
  woman: art(Array.from({ length: 8 }, (_, f) => womanFrame(f))),
  straw: art(Array.from({ length: 6 }, (_, f) => strawFrame(f))),
  beret: art(sheetPad([BERET_S, BERET_ASKEW])), beretSnow: art(sheetPad([["......nn......", "...nnnnInnn...", ".BnnnnnnnnnnB.", "BBnnBBnnnnBnBB", "BBBBBBBBBnBBBB", "..DDDDDDDDDD.."], ["..nnnn........", ".nnInnnn......", "BnnnnnnnnB....", "DDBnBBnnnnnB..", "...DDDBBnnBnB.", "......DDBBBBBB", ".........DDD.."]])),
  oilcloth: art([oilcloth]), litter: art([litterRows(false)]), litterSnow: art([litterRows(true)]), lamp: art([lampRows]),
  litterSm: art([litterRows(false, 24)]), litterSmSnow: art([litterRows(true, 24)]), grip: art([gripRows]),
  pole80: art([poleRows(80)]), pole66: art([poleRows(66)]), pole52: art([poleRows(52)]),
  sack: art([sackRows]), coat: art([coatOver]), fist: art([fist]), robin: art([robin]), drips: over(drips),
  basket: art([0, 1, 2, 3, 4].map(basketRows)), loaf: art([loafRows]), sausage: art([sausageRows]), chestnut: art([chestnutRows]),
  note: art([noteRows]), breath: over([breathRows]), print: over([printRows]),
  house: art([houseRows(false, false, false), houseRows(true, false, false)]), houseLit: art([houseRows(false, true, false), houseRows(true, true, false)]),
  houseSnow: art([houseRows(false, false, true), houseRows(true, false, true)]), houseSnowLit: art([houseRows(false, true, true), houseRows(true, true, true)]), eave: art([eaveRows]), post: art([postRows]),
  mount: art([mountain(100, false)], { ring: false }), mountSnow: art([mountain(100, true)], { ring: false }),
  mountBig: art([mountain(120, false)], { ring: false }), mountBigSnow: art([mountain(120, true)], { ring: false }),
  rock: art([rockRows(false)]), rockSnow: art([rockRows(true)]), mound: art([moundRows(false)]), moundSnow: art([moundRows(true)]), smoke: over([smokeRows(0), smokeRows(1)]), smokeFlat: over([smokeRows(0, true), smokeRows(1, true)]),
  lantern: art([lanternRows]), stump: art([stumpRows]),
  village: art([villageRows(false)]), villageSnow: art([villageRows(true)]), winKid: art(winKid),
  room: art([roomRows], { ring: false }), log: art([logRows]), flame: over(flameRows), stool: art([stoolRows]), boots: art([bootRows]), lump: art([lumpRows]),
  tuft: art([tuftRows]), heap: art([heapRows]), button: art([buttonRows]), bank: art([bankRows], { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
//   scene (and opener): stack, stuff, round, down, news, log; now: the one this sequence plays.
//   st: what the date has seen: turn (the scenes of the dusk so far), news.
function plan(ctx, st = {}) {
  const one = (scene) => ({ scene, now: scene });
  if (smallHours(ctx) || ctx.phase === "dawn") return { ...one("stack"), ...looksOf(ctx) };
  const day = ctx.phase === "morning" || ctx.phase === "afternoon";
  let p;
  if (ctx.part === "lead") p = one(day ? "stuff" : "stack");
  else if (day) p = one("round");
  else if (ctx.phase === "dusk") p = { opener: "down", scene: "round", now: (st.turn || 0) % 2 ? "round" : "down" };
  else p = st.news ? one("log") : { opener: "news", scene: "log", now: "news" };
  return { ...p, ...looksOf(ctx) };
}
function looksOf(ctx) {
  const f = ctx.family, storm = f === "storm", wet = f === "rain" || storm;
  return {
    wet, storm, wind: !wet && windOf(ctx) >= 2, snow: f === "snow", cold: ctx.band === "freezing", fog: f === "fog",
    hot: ctx.band === "hot" || (Number.isFinite(ctx.temperature) && ctx.temperature >= 25),
    lamps: lampsLit(ctx), eve: ctx.phase === "dusk" || ctx.phase === "night",
  };
}
const ozName = (P, wiped) => "oz" + (wiped ? "Wiped" : "") + (P.snow ? "Snow" : "") + (P.cold ? "Cold" : !P.snow && P.hot && !P.wet ? "Hot" : "");
const kidName = (P, i) => (i === "girl" ? "girl" : `kid${i}`) + (P.wet ? "Wet" : "") + (P.cold ? "Cold" : !P.wet && P.hot ? "Hot" : "");
// Which scene a card can hold (pure): how wide each needs it, how tall it stands over it.
const SIZE = { stack: [200, 92], down: [200, 96], round: [200, 92], stuff: [200, 72], news: [200, 116], log: [200, 90] };
// The litter's carriers as [kid, px from the litter's centre (towards its front: minus), far partner].
const carriersOn = (w) => (w >= 300 ? [[0, -64, true], [3, -48, false], [1, 62, true], [2, 46, false]] : w >= 260 ? [[0, -48, true], [3, -34, false], [1, 48, true], [2, 34, false]] : [[0, -36, false], [1, 38, false]]);

// ---- the stage: one decoration on one card
function stageDraw(box) {
  const S = sprites(), s = box.data, P = s.P;
  let h = "";
  const put = (sp, x, y, o = {}) => { h += frameHtml(sp, o.f || 0, x, box.h - y - sp.h, { attrs: o.a || "", flip: o.flip }); };
  if (s.kind === "stack" || s.kind === "down") {
    const m = S[(s.big ? "mountBig" : "mount") + (P.snow ? "Snow" : "")];
    h += `<div style="position:absolute;left:0;top:0;width:${box.w}px;height:${box.h}px;opacity:.66">${imgHtml(m, 0, box.h - m.h)}</div>`;
    if (s.kind === "stack") {
      const mx = Math.round(box.w * 0.62);
      put(S[P.snow ? "moundSnow" : "mound"], mx, 0, { a: "data-ol=mound" });
      put(S[P.wind ? "smokeFlat" : "smoke"], mx + (P.wind ? 36 : 12), 52, { a: "data-ol=smoke" });
      const lx = Math.round(box.w * 0.05);
      h += steadyGlowHtml(30, lx + 8, box.h - 16, { opacity: P.lamps ? 0.9 : 0.4 });
      put(S.lantern, lx, 0, { a: "data-ol=lantern" });
      put(S.stump, s.seat - 16, 0, { a: "data-ol=stump" });
    }
  } else if (s.kind === "round") {
    const sp = S["house" + (P.snow ? "Snow" : "") + (P.eve ? "Lit" : "")];
    if (P.storm) { put(S.post, box.w - 6, 0); for (const ex of [56, 122, 188]) h += frameHtml(S.eave, 0, Math.min(ex, box.w - S.eave.w), box.h - 86, {}); }
    put(sp, 0, 0, { f: s.open ? 1 : 0, a: `data-ol=house data-open=${s.open ? 1 : 0}` });
  } else if (s.kind === "news") {
    put(S[P.snow ? "villageSnow" : "village"], 0, 0, { a: "data-ol=village" });
  } else if (s.kind === "log") {
    h += `<div style="position:absolute;left:0;top:0;opacity:.96">${imgHtml(S.room, 0, box.h - S.room.h)}</div>`;
    h += steadyGlowHtml(s.stoked ? 96 : 64, 165, box.h - 26, { opacity: s.stoked ? 1 : 0.75, attrs: `data-ol=glow data-stoked=${s.stoked ? 1 : 0}` });
    put(S.flame, 143, 16, { a: "data-ol=flame" });
    put(S.log, 141, 8, { a: "data-ol=hearthlog" });
    if (s.stoked) put(S.lump, 146, 16, { a: "data-ol=coal" });
    // the straw figure sits in the corner: it belongs to the room
    put(S.straw, 0, 6, { f: 2, a: "data-ol=straw" });
    h += frameHtml(S[P.snow ? "beretSnow" : "beret"], 0, 12, box.h - 6 - S.straw.h - 2, {});
    put(S.sack, s.seat - 50, 4, { a: "data-ol=sack" });
    put(S.stool, s.seat - 20, 6, { a: "data-ol=stool" });
    put(S.boots, s.seat - 4, 4, { a: "data-ol=boots" });
  }
  box.el.innerHTML = h;
  if (s.kind === "stack" || s.kind === "log") {
    const img = box.el.querySelector(s.kind === "stack" ? "[data-ol=smoke] img" : "[data-ol=flame] img"), sp = S[s.kind === "stack" ? "smoke" : "flame"];
    if (img && s.run) s.run.loop(img, sp.w, s.kind === "stack" ? 1600 : 900, 2);
  }
}
// The decoration for a scene of this kind on its card → { d, box, card, y } or null (no card wide enough).
async function stageFor(run, kind, P) {
  const st = run.ol || (run.ol = {});
  const [minW, up] = SIZE[kind];
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= minW && c.room >= up - 16);
  if (!cards.length) return null;
  let card = cards.find((c) => c.el === st.el);
  if (!card) {
    const roomy = cards.filter((c) => c.room >= up), wide = (roomy.length ? roomy : cards).filter((c) => kind !== "round" || c.width >= 260);
    card = blankFirst(upperCards(wide.length ? wide : cards, minW, 0.92), { w: minW, up })[0] || cards[0];
    st.el = card.el;
  }
  if (st.d && !st.d.dead && (st.kind !== kind || st.on !== card.el)) { const old = st.d; st.d = null; await DECOR.retire(old); }
  const big = card.width >= 290 && (kind === "down" || kind === "stack");
  const w = kind === "round" ? (P.storm ? Math.min(282, card.width) : 72) : big ? 240 : 200;
  const data = { kind, P, big, run, open: false, stoked: false, seat: kind === "log" ? 92 : Math.round(w * 0.3) };
  if (!st.d || st.d.dead) {
    st.kind = kind; st.on = card.el;
    st.d = run.decorate({
      id: "ol-stage", zone: "top-left", w, h: up, inset: 0, sink: 2, slide: kind !== "round",
      data, pick: (cs) => cs.filter((c) => c.el === card.el), draw: stageDraw, grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  } else { Object.assign(st.d.data, data); DECOR.redraw(st.d); }
  const box = firstBox(st.d);
  if (!box) return null;
  return { d: st.d, box, card, x: box.x, y: card.top - (card.cap ? 2 : 0) };
}
const setStage = (X, o) => { if (X.A && !X.A.d.dead) { Object.assign(X.A.d.data, o); DECOR.redraw(X.A.d); } };

// ---- the figures
const LEAN = -8;
const leanOn = (X, a, deg = LEAN) => { if (X.P.wind) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = `rotate(${deg}deg)`; } };
// One breath, and another, for as long as the figure is shown: from its mouth,
// mx px before its middle and my px over its feet. It is part of the figure,
// so it goes where the figure goes and looks, and is seen only when it is.
function breathe(X, a, mx, my) {
  if (!X.P.cold) return;
  const { run, S, C } = X;
  const puffOut = () => {
    if (C.done || C.halted || !a.el.isConnected) return;
    if (shown(a.el) && !a.hush) rise(run, a.el.fl, S.breath, parseFloat(a.el.style.width) / 2 + mx + 5, parseFloat(a.el.style.height) - my + 6, { dx: 9, up: 3, ms: 1100, cls: "ol-breath" });
    run.later(1300, puffOut);
  };
  run.later(500, puffOut);
}
function person(X, sp, name, o = {}) {
  const a = X.C.actor(sp, name, { speed: X.speed, cycle: o.cycle || 560, dress: (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: o.sweat }) });
  a.el.style.opacity = "0";
  return a;
}
const fade = (X, a, from, to, ms = 500) => { const p = X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms); a.el.style.opacity = String(to); return p; };
// A thing or a pose moved on the level, at the walkers' pace or in ms.
function glide(X, a, x, y, ms) {
  const x0 = a.x, y0 = a.y;
  const p = X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x, y)], ms, "linear");
  X.C.place(a, x, y, a.d);
  return p;
}
function thing(X, sp, name, x, y, d = 1, f = 0) {
  const a = X.C.actor(sp, name);
  X.C.place(a, x, y, d);
  X.C.pose(a, f, d);
  return a;
}
// his name, written out for the self-test's conformance check
const BURNER = { name: "olentzero" };
// Olentzero, with his sack on his back and the fist that holds it.
function burner(X, sacked = true) {
  const { S, run, P, look } = X;
  const a = person(X, S[ozName(P)], BURNER.name, { cycle: 800, sweat: false });
  a.sack = () => {
    wearFrame(a.el, S.sack, -4, 22, "sack");
    if (P.hot && !P.wet && !P.cold) wearFrame(a.el, S.coat, -6, 30, "coat");
    wearFrame(a.el, S.fist, 17, 28, "fist");
  };
  a.unsack = () => ["sack", "coat", "fist"].forEach((k) => a.el.querySelector(`[data-look="${k}"]`)?.remove());
  if (sacked && !P.storm) a.sack();
  if (P.wet && !P.storm) { const img = wearFrame(a.el, S.drips, 0, -4, "drips").querySelector("img"); if (img) run.loop(img, S.drips.w, 700, 2); }
  leanOn(X, a, -6);
  a.base = P.storm ? 16 : P.wind ? 12 : 0;
  breathe(X, a, 4, 50);
  return a;
}
const walkPose = (X, a, dir) => X.C.cycle(a, a.base, 4, 800, dir);
const standFrame = (P) => (P.storm ? 16 : P.wind ? 21 : 4);
async function stride(X, a, x, y = a.y) {
  const d = x < a.x ? -1 : 1, ms = (Math.hypot(x - a.x, y - a.y) / a.speed) * 1000;
  walkPose(X, a, d);
  X.C.place(a, a.x, a.y, d);
  const p = X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, x, y)], ms, "linear");
  X.C.place(a, x, y, d);
  await $(p);
  X.C.pose(a, standFrame(X.P), d);
}
// Very large footprints behind him.
function prints(X, x0, y0, x1, y1, clear = 1e9) { // none right of clear: the rock
  if (!X.P.snow) return;
  const { run, S } = X, n = Math.max(1, Math.floor(Math.abs(x1 - x0) / 20)), ms = (Math.hypot(x1 - x0, y1 - y0) / X.speed) * 1000;
  for (let i = 0; i < n; i++) run.later((ms * (i + 0.5)) / n + 800, () => {
    if (X.C.done || X.C.halted || x0 + ((x1 - x0) * i) / n > clear) return;
    run.stage.insertAdjacentHTML("afterbegin", imgHtml(S.print, x0 + ((x1 - x0) * i) / n - 8, y0 + ((y1 - y0) * i) / n - 6, { attrs: 'data-ol="print"' }));
    const img = run.stage.firstElementChild;
    run.fx(img, [{ opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 7000, fill: "forwards" }).finished.then(() => img.remove(), () => img.remove());
  });
}

// ---- his way down the mountain
async function down(X) {
  const { C, S, run, P, A } = X, { x, y, box } = A;
  const at = (i) => ({ x: x + PATH[i][0] * box.w, y: y - PATH[i][1] * 2, s: [0.5, 0.64, 0.8, 1][i] });
  // he starts hidden behind the rock at the bend (in fog, in the bank)
  const from = { x: at(0).x + 3, y: at(0).y };
  let bank = null;
  if (P.fog) { bank = thing(X, S.bank, "fogbank", at(0).x, at(0).y + 8); bank.el.style.opacity = "0.9"; }
  const a = burner(X);
  const sq = a.el.sq, lean = P.wind ? " rotate(-6deg)" : "";
  sq.style.transformOrigin = "50% 100%";
  const size = (s) => (sq.style.transform = `scale(${s})${lean}`);
  size(at(0).s);
  a.k = at(0).s;
  C.place(a, from.x, from.y, -1);
  const rock = P.fog ? null : thing(X, S[P.snow ? "rockSnow" : "rock"], "rock", at(0).x, y - 32);
  // far off, his own colours half mixed with the pale blue-grey of the mountains
  let haze = null;
  if (!P.fog) {
    run.stage.insertAdjacentHTML("afterbegin", '<svg width="0" height="0" style="position:absolute"><filter id="ol-haze" color-interpolation-filters="sRGB"><feColorMatrix type="matrix"/></filter></svg>');
    haze = run.stage.firstElementChild;
  }
  const mix = (k) => haze.querySelector("feColorMatrix").setAttribute("values", `${1 - k} 0 0 0 ${k * 0.68} 0 ${1 - k} 0 0 ${k * 0.76} 0 0 ${1 - k} 0 ${k * 0.8} 0 0 0 1 0`);
  if (P.fog) {
    Object.assign(sq.style, { filter: "saturate(0) contrast(.12)", maskImage: "linear-gradient(#000 50%, transparent 72%)", maskSize: "100% 300%", maskRepeat: "no-repeat", maskPosition: "0 100%" });
    run.fx(sq, [{ maskPosition: "0 100%" }, { maskPosition: "0 0%" }], { duration: 3000, delay: 1400, fill: "both" });
    run.later(5200, () => { if (C.done || C.halted) return; run.fx(sq, [{ filter: "saturate(0) contrast(.12)" }, { filter: "saturate(1) contrast(1)" }], { duration: 2500, fill: "forwards" }).finished.then(() => { sq.style.filter = sq.style.maskImage = ""; }, () => {}); });
  }
  walkPose(X, a, -1);
  if (haze) { // clearer as he comes nearer
    mix(0.5);
    sq.style.filter = "url(#ol-haze)";
    for (let i = 1; i <= 16; i++) run.later(2500 + i * 320, () => { if (C.done || C.halted) return; mix(0.5 * (1 - i / 16)); if (i === 16) { sq.style.filter = ""; haze.remove(); } });
    await $(fade(X, rock, 0, 1, 600));
    a.el.style.opacity = "1"; // behind it: nothing of him shows
  } else await $(fade(X, a, 0, 1, 1600));
  for (let i = 1; i < 4; i++) {
    const q = at(i), p = i === 1 ? { ...at(0), ...from } : at(i - 1), d = q.x < p.x ? -1 : 1, ms = i === 1 ? 4200 : 3000;
    walkPose(X, a, d);
    C.place(a, a.x, a.y, d);
    const m = C.move(a.el, [C.at(a, p.x, p.y), C.at(a, q.x, q.y)], ms, "linear");
    C.move(sq, [{ transform: `scale(${p.s})${lean}` }, { transform: `scale(${q.s})${lean}` }], ms, "linear");
    size(q.s);
    a.k = q.s;
    C.place(a, q.x, q.y, d);
    prints(X, p.x, p.y, q.x, q.y, rock && i === 1 ? rock.x - 44 : 1e9);
    await $(m);
    if (i === 1 && rock) a.el.parentNode.appendChild(a.el); // out whole: from here he is nearer than the rock
    if (bank && i === 1) fade(X, bank, 0.9, 0, 3000);
  }
  C.pose(a, standFrame(P), 1);
  await $(C.wait(700));
  // the sack set down at his side, his brow wiped, one more smudge
  const ground = thing(X, S.sack, "sack", a.x - 36, y); // in a storm: off his head
  a.unsack();
  if (P.hot && !P.wet && !P.cold) wearFrame(ground.el, S.coat, -4, 8, "coat");
  C.pose(a, 5, 1);
  await $(C.wait(1000));
  C.pose(a, 6, 1);
  await $(C.wait(1200));
  C.swap(a, S[ozName(P, true)]);
  C.pose(a, 6, 1);
  await $(C.wait(700));
  C.pose(a, 5, 1);
  await $(C.wait(700));
  if (P.cold) { C.pose(a, 20, 1); await $(C.wait(2000)); }
  C.pose(a, 7, 1);
  await $(C.wait(1800));
  C.pose(a, 8, 1);
  await $(C.wait(1800));
  C.pose(a, 9, 1);
  await $(C.wait(2600));
  C.pose(a, 5, 1);
  await $(C.wait(600));
  if (!P.storm) a.sack(); // in a storm the pose holds it
  ground.el.remove();
  C.pose(a, standFrame(P), 1);
  await $(C.wait(600));
  const end = A.card.r - 24;
  run.later(Math.max(0, ((end - a.x) / a.speed) * 1000 - 600), () => { if (!C.done && !C.halted) fade(X, a, 1, 0, 600); });
  await stride(X, a, end, y);
  await $(C.wait(300));
  return true;
}
// No mountain: he walks the bottom of the screen (or a card) with his sack.
async function walkBy(X, L) {
  const { C } = X, a = burner(X), x0 = L.x0, x1 = L.x1, d = x1 < x0 ? -1 : 1;
  a.speed = Math.max(a.speed, Math.abs(x1 - x0) / 26);
  C.place(a, x0 + (L.c ? d * 10 : d * 40), L.y, d);
  C.pose(a, standFrame(X.P), d);
  await $(fade(X, a, 0, 1, 600));
  prints(X, a.x, L.y, x1, L.y);
  await stride(X, a, L.c ? x1 - d * 10 : x1 - d * 40, L.y);
  await $(fade(X, a, 1, 0, 600));
  return true;
}

// ---- the mound
async function stack(X) {
  const { C, S, run, P, A } = X, { x, y } = A, seat = x + A.d.data.seat;
  const a = person(X, S[P.snow ? "sitSnow" : P.cold ? "sitCold" : "sit"], BURNER.name, { sweat: false });
  C.place(a, seat + 10, y - 2, 1);
  C.pose(a, 0, 1);
  wearFrame(a.el, S.robin, 36, P.snow ? -12 : -8, "robin");
  breathe(X, a, -4, 46);
  await $(fade(X, a, 0, 1, 700));
  const eat = [[0, 900], [1, 1100], [0, 800], [1, 1100], [0, 800], [1, 1100], [4, 900], [2, 350], [0, 350], [2, 350], [0, 350], [2, 350], [0, 350], [2, 600], [3, 3000], [4, 2400]];
  for (const [f, ms] of eat) { C.pose(a, f, 1); await $(C.wait(ms)); }
  await $(fade(X, a, 1, 0, 600));
  return true;
}

// ---- the straw figure and its beret
function strawMan(X, x, y, d, f) {
  const a = thing(X, X.S.straw, "straw", x, y, d, f);
  a.beret = wearFrame(a.el, X.S[X.P.snow ? "beretSnow" : "beret"], 12, -2, "beret");
  return a;
}
const notes = (X, x, y) => rise(X.run, X.run.stage, X.S.note, x, y, { up: 26, ms: 1600 });

// ---- the litter: two poles on the carriers' shoulders, a hand of each on them
// Heights over the ground, px: the near and the far pole, and how far they go down when it is set down.
const NEAR = 28, FAR = 36, LIFT = 14;
// Its parts behind (far) and before (not far) the near carriers, as members
// { a, dx, up } of the group; list: the carriers it rests on that are there.
function litterPart(X, cx, y, half, list, far) {
  const { S, P, run } = X, G = [];
  const put = (sp, name, dx, up, o = {}) => { const a = thing(X, sp, name, cx + dx, y - up, -1, o.f || 0); G.push({ a, dx, up, prop: true, grip: !!o.grip }); return a; };
  const two = list.every((c) => !c[2]);
  const pole = S["pole" + (half + 8)];
  const grips = () => list.filter((c) => !!c[2] === far).forEach((c) => put(S.grip, "grip", c[1] - 14, (c[2] ? FAR : NEAR) - 5, { grip: true }));
  if (far) {
    put(pole, "pole", 0, (two ? NEAR + 4 : FAR) - 5);
    grips();
    const box = put(S[(half < 58 ? "litterSm" : "litter") + (P.snow ? "Snow" : "")], "litter", 0, LIFT);
    const straw = strawMan(X, cx, y - LIFT - 30, -1, 2);
    G.push({ a: straw, dx: 0, up: LIFT + 30, prop: true });
    if (P.wet) wearFrame(straw.el, S.oilcloth, 4, 26, "oilcloth");
    if (P.wind) { leanOn(X, straw, -10); box.el.sq.style.transformOrigin = "50% 100%"; box.el.sq.style.transform = "skewX(-10deg)"; }
    return { G, box, straw };
  }
  put(pole, "pole", 0, NEAR - 5);
  const lamp = put(S.lamp, "lamp", -(half + 5), NEAR - 14); // hung under the front tip of the near pole
  if (P.lamps) run.glow(lamp.el, 34, lamp.w / 2, lamp.h / 2);
  grips();
  return { G, lamp };
}

// ---- the round from door to door
async function round(X) {
  const { C, S, run, P, A } = X;
  const card = A.card, y = A.y, door = A.x + 48, D = X.D, four = card.width >= 260;
  const basket = () => Math.min(4, (D.basket || 0));
  const list = carriersOn(card.width), half = card.width >= 300 ? 72 : four ? 58 : 44;
  const stop = door + 44 + half + 36; // the litter's centre
  const start = Math.max(stop, card.r - half - 10);
  const gap = half + 36; // the tall girl ahead of the centre
  const G = [];
  const kid = ([i, dx, isFar]) => {
    const a = person(X, S[kidName(P, i)], "carrier", { cycle: 520 });
    const m = { a, dx, up: isFar ? 8 : 0, i };
    leanOn(X, a);
    // only where no other face is before the mouth: the front one behind, the back one before
    if (four ? (dx < 0) === isFar : true) breathe(X, a, 3, 36);
    G.push(m);
    return m;
  };
  list.filter((c) => c[2]).forEach(kid);
  // the litter and its straw passenger, the lamp hung at the front
  const back = litterPart(X, start, y, half, list, true), straw = back.straw, askew = straw.beret;
  G.push(...back.G);
  setFrame(askew, S[P.snow ? "beretSnow" : "beret"], 0);
  list.filter((c) => !c[2]).forEach(kid);
  const front = litterPart(X, start, y, half, list, false), litter = back.box;
  G.push(...front.G);
  const girl = person(X, S[kidName(P, "girl")], "girl", { cycle: 520 });
  leanOn(X, girl);
  breathe(X, girl, 3, 44);
  const bk = wearFrame(girl.el, S.basket, 26, 32, "basket", basket());
  G.push({ a: girl, dx: -gap, up: 0 });
  const kids = G.filter((m) => !m.prop && m.a !== girl), props = G.filter((m) => m.prop), grips = G.filter((m) => m.grip);
  const all = (f, d = -1) => kids.forEach((m) => C.pose(m.a, f, d));
  let down = false; // the litter stands: the carriers' hands are off it
  const sung = (open) => all(down ? (open ? 10 : 4) : open ? 19 : 9);
  G.forEach((m) => { C.place(m.a, start + m.dx, y - m.up, -1); m.a.el.style.opacity = "0"; });
  const bobbing = (ms) => G.forEach((m) => { if (m.a !== girl) bob(run, m.a, [0, -2, 0], { duration: 520, iterations: Math.max(1, Math.round(ms / 520)) }); });
  const march = async (to) => {
    const from = litter.x, ms = (Math.abs(from - to) / X.speed) * 1000;
    if (ms < 100) return true;
    kids.forEach((m) => C.cycle(m.a, 5, 4, 520, -1));
    C.cycle(girl, 0, 4, 520, -1);
    bobbing(ms);
    let k = 0;
    const nodding = () => { if (C.done || C.halted || k++ * 520 >= ms) return; C.pose(straw, k % 2 ? 3 : 2, -1); run.later(520, nodding); };
    nodding();
    const moves = G.map((m) => glide(X, m.a, to + m.dx, y - m.up, ms));
    if ((await Promise.all(moves)).some((v) => !v)) throw STOP;
    all(9);
    C.pose(girl, 4, -1);
    C.pose(straw, 2, -1);
    return true;
  };
  // the carriers stoop with it, set it down and let go; or take it up again
  const to = (m, k) => glide(X, m.a, m.a.x, y - m.up + LIFT * k, 450);
  const lower = async (on) => {
    const move = (k) => Promise.all(props.map((m) => to(m, k))).then((v) => { if (!v.every(Boolean)) throw STOP; });
    if (on) {
      await move(0.5);
      all(18);
      await move(1);
      await $(C.wait(300));
      grips.forEach((m) => fade(X, m.a, 1, 0, 250));
      all(4);
    } else {
      all(18);
      grips.forEach((m) => fade(X, m.a, 0, 1, 250));
      await $(C.wait(400));
      await move(0.5);
      all(9);
      await move(0);
    }
    down = on;
  };
  all(9);
  C.pose(girl, 4, -1);
  C.pose(straw, 2, -1);
  if ((await Promise.all(G.map((m) => fade(X, m.a, 0, 1, 600)))).some((v) => !v)) throw STOP;
  // the litter a little askew on its way
  setFrame(askew, S[P.snow ? "beretSnow" : "beret"], 1);
  await march(stop);
  if (P.storm) await lower(true); // under the eaves
  // the knock
  const girlAt = door + 44;
  C.cycle(girl, 0, 4, 520, -1);
  await $(glide(X, girl, girlAt, y, (Math.abs(girl.x - girlAt) / X.speed) * 1000 + 100));
  for (let i = 0; i < 3; i++) { C.pose(girl, 11, -1); await $(C.wait(320)); C.pose(girl, 4, -1); await $(C.wait(220)); }
  // they sing, the straw man nods
  const sing = async (n) => {
    for (let t = 0; t < n; t++) {
      sung(!(t % 2));
      C.pose(girl, t % 2 ? 4 : 10, -1);
      C.pose(straw, t % 2 ? 2 : 3, -1);
      const m = kids[t % kids.length];
      notes(X, m.a.x, m.a.y - 50);
      if (t % 2 === 0) notes(X, girl.x + 6, y - 58);
      await $(C.wait(560));
    }
    sung(false);
    C.pose(girl, 4, -1);
    C.pose(straw, 2, -1);
  };
  await sing(6);
  // she opens and claps to the time
  setStage(X, { open: true });
  const w = person(X, S.woman, "woman", { sweat: false });
  breathe(X, w, 5, 40);
  C.place(w, door, y, 1);
  C.pose(w, 0, 1);
  await $(fade(X, w, 0, 1, 500));
  C.pose(girl, 10, -1);
  for (let t = 0; t < 8; t++) { C.pose(w, t % 2 ? 2 : 1, 1); sung(!(t % 2)); if (t % 2 === 0) notes(X, kids[(t >> 1) % kids.length].a.x, y - 58); await $(C.wait(430)); }
  sung(false);
  C.pose(girl, 4, -1);
  // in, and back with a loaf in one hand and a sausage in the other; each is laid in the basket by hand
  C.pose(w, 0, 1);
  await $(fade(X, w, 1, 0, 450));
  await $(C.wait(900));
  C.pose(w, 3, 1);
  const onHand = (el, hx, hy) => Object.assign(el.style, { left: `${hx - 10}px`, top: `${hy - 9}px` });
  const loaf = wearFrame(w.el, S.loaf, 34, 39, "loaf"), saus = wearFrame(w.el, S.sausage, 26, 43, "sausage");
  await $(fade(X, w, 0, 1, 500));
  await $(C.wait(1200));
  for (const el of [loaf, saus]) {
    C.pose(w, 3, 1);
    onHand(el, 44, 48); // in her front hand
    await $(C.wait(500));
    C.pose(w, 6, 1);
    onHand(el, 46, 52); // over the basket
    await $(C.wait(900));
    el.remove();
    D.basket = Math.min(4, basket() + 1);
    setFrame(bk, S.basket, basket());
    await $(C.wait(400));
  }
  // the litter set down; the beret straightened, a chestnut into the straw hand
  if (!down) await lower(true);
  const beside = straw.x - (four ? 28 : 16); // between the litter and the front carrier
  C.pose(w, 0, 1);
  w.el.parentNode.appendChild(w.el); // in front of the children
  w.hush = true;
  C.cycle(girl, 0, 4, 520, -1);
  C.pose(girl, 4, -1);
  await $(glide(X, w, beside, y, (Math.abs(w.x - beside) / X.speed) * 1000 + 300));
  await $(C.wait(700));
  C.pose(w, 4, 1);
  await $(C.wait(900));
  setFrame(askew, S[P.snow ? "beretSnow" : "beret"], 0);
  await $(C.wait(1200));
  C.pose(w, 3, 1);
  const held = wearFrame(w.el, S.chestnut, 37, 37, "chestnut");
  await $(C.wait(1200));
  await $(glide(X, w, straw.x - 35, y, 300));
  C.pose(w, 7, 1);
  Object.assign(held.style, { left: "37px", top: "19px" });
  await $(C.wait(900));
  held.remove();
  const inHandOfStraw = wearFrame(straw.el, S.chestnut, 34, 26, "chestnut");
  await $(C.wait(1400));
  C.pose(w, 0, 1);
  await $(glide(X, w, door, y, (Math.abs(w.x - door) / X.speed) * 1000 + 200));
  await $(fade(X, w, 1, 0, 450));
  setStage(X, { open: false });
  await lower(false);
  // they walk on, out of the picture; the smallest carrier takes the chestnut as they go
  const walkOn = march(-(half + 50));
  const taker = kids.filter((m) => m.dx < 0).pop(); // the smallest, at the front
  await $(C.wait(500));
  C.pose(taker.a, 17, -1);
  await $(C.wait(500));
  inHandOfStraw.remove();
  const got = wearFrame(taker.a.el, S.chestnut, 1, 3, "chestnut");
  await $(C.wait(900));
  C.cycle(taker.a, 5, 4, 520, -1);
  got.remove();
  const inMouth = wearFrame(taker.a.el, S.chestnut, 26, 14, "chestnut");
  await $(C.wait(700));
  inMouth.remove();
  await $(walkOn);
  return true;
}
// No card for the round: two children carry the litter along the bottom of the screen.
async function carry(X) {
  const { C, S, run, P, L } = X, y = L.y, w = innerWidth;
  const half = 44, list = carriersOn(0), from = w + half + 70, to = -(half + 60);
  const speed = Math.max(X.speed, (from - to) / 26);
  const back = litterPart(X, from, y, half, list, true);
  const kids = list.map(([i, dx]) => ({ a: person(X, S[kidName(P, i)], "carrier", { cycle: 520 }), dx, up: 0 }));
  const front = litterPart(X, from, y, half, list, false);
  const G = [...back.G, ...kids, ...front.G];
  G.forEach((m) => { C.place(m.a, from + m.dx, y - m.up, -1); m.a.el.style.opacity = "1"; });
  kids.forEach((m) => { C.cycle(m.a, 5, 4, 520, -1); leanOn(X, m.a); breathe(X, m.a, 3, 36); });
  const ms = ((from - to) / speed) * 1000;
  G.forEach((m) => bob(run, m.a, [0, -2, 0], { duration: 520, iterations: Math.max(1, Math.round(ms / 520)) }));
  if ((await Promise.all(G.map((m) => glide(X, m.a, to + m.dx, y - m.up, ms)))).some((v) => !v)) throw STOP;
  return true;
}

// ---- the stuffing, the day before
async function stuff(X) {
  const { C, S, run, P, A, ctx } = X, { x, y } = A, mid = x + 100;
  const nearly = ctx.phase === "afternoon", full = nearly ? 1 : 0;
  const helper = (i, name, px_, d, lift = 0) => {
    const a = person(X, S[kidName(P, i)], name);
    C.place(a, px_, y - lift, d);
    C.pose(a, 4, d);
    breathe(X, a, 3, i === 4 ? 44 : 36);
    leanOn(X, a);
    return a;
  };
  // the tall girl behind the figure, a hand at each sleeve
  const girl = helper(4, "girl", mid, 1, 8);
  C.pose(girl, 20, 1);
  const heaps = [thing(X, S.heap, "straw-heap", mid + 80, y), thing(X, S.heap, "straw-heap", mid - 80, y)];
  const figure = strawMan(X, mid, y - 2, 1, 4 + full);
  figure.beret.remove();
  if (P.wet) wearFrame(figure.el, S.oilcloth, 4, 26, "oilcloth");
  const hands = [-19, 19].map((dx) => thing(X, S.grip, "grip", mid + dx, y - 14, 1));
  const one = helper(0, "helper", mid - 36, 1), two = helper(1, "helper", mid + 36, -1);
  hands.forEach((h) => h.el.parentNode.appendChild(h.el)); // her hands stay in sight
  if ((await Promise.all([girl, one, two, ...heaps, figure, ...hands].map((a) => fade(X, a, 0, 1, 600)))).some((v) => !v)) throw STOP;
  // straw from the hand into the coat
  const work = async (n) => {
    const tufts = [one, two].map((a) => wearFrame(a.el, S.tuft, 25, 21, "tuft"));
    for (let t = 0; t < n; t++) {
      for (const [k, a] of [one, two].entries()) {
        const push = (t + k) % 2;
        C.pose(a, push ? 16 : 23, a.d);
        tufts[k].style.left = `${push ? 36 : 25}px`;
        tufts[k].style.visibility = push ? "hidden" : "";
      }
      await $(C.wait(650));
    }
    tufts.forEach((b) => b.remove());
  };
  const walk = async (a, to, ms, d = a.d, to_y = y) => {
    C.cycle(a, 0, 4, 520, d);
    await $(glide(X, a, to, to_y, ms));
    C.pose(a, 4, d);
  };
  // a walk that keeps the arms as they are
  const walk16 = async (a, to, ms, d) => { C.pose(a, 16, d); bob(run, a, [0, -2, 0], { duration: 350, iterations: 2 }); await $(glide(X, a, to, y, ms)); };
  await work(9);
  // not fat enough: a pat on his own belly, and wider
  C.pose(two, 4, -1);
  await walk(one, mid - 54, 600, 1);
  for (let t = 0; t < 4; t++) { C.pose(one, t % 2 ? 4 : 14, 1); await $(C.wait(450)); }
  C.pose(one, 15, 1);
  await $(C.wait(1600));
  // a whole armful more, out of the heaps: off goes a button
  await Promise.all([walk(one, mid - 62, 600, -1), walk(two, mid + 62, 900, 1)]);
  C.pose(one, 18, -1);
  C.pose(two, 18, 1);
  await $(C.wait(500));
  const big = [one, two].map((a) => wearFrame(a.el, S.heap, 26, 36, "armful"));
  await $(C.wait(500));
  C.pose(one, 16, -1);
  C.pose(two, 16, 1);
  big.forEach((b) => (b.style.top = "18px"));
  await $(C.wait(700));
  await Promise.all([walk16(one, mid - 34, 700, 1), walk16(two, mid + 32, 700, -1)]);
  await $(C.wait(300));
  big.forEach((b) => { b.style.visibility = "hidden"; b.remove(); }); // in the coat
  C.pose(figure, 4 + 1, 1);
  bob(run, figure, [0, -4, 0], 300);
  const button = C.toss(S.button, 0, { x: mid + 4, y: y - 22 }, { x: mid + 62, y: y - 2 }, 48, 1500, { attrs: 'data-ol="button"' });
  C.pose(one, 4, 1);
  C.pose(two, 4, -1);
  await $(button);
  await $(C.wait(500));
  // she lets go of the sleeves and sets the big beret on it
  hands.forEach((h) => fade(X, h, 1, 0, 300));
  C.pose(figure, 2, 1);
  C.pose(girl, 22, 1);
  const hat = thing(X, S[P.snow ? "beretSnow" : "beret"], "hat", mid + 2, y - 62);
  const held = [-13, 17].map((dx) => thing(X, S.grip, "grip", mid + dx, y - 62, 1));
  [hat, ...held].forEach((a) => (a.el.style.opacity = "0"));
  await Promise.all([hat, ...held].map((a) => fade(X, a, 0, 1, 400)));
  await $(C.wait(900));
  C.pose(girl, 21, 1);
  const set = [hat, ...held].map((a) => glide(X, a, a.x, y - 42, 1000));
  if ((await Promise.all(set)).some((v) => !v)) throw STOP;
  figure.beret = wearFrame(figure.el, S[P.snow ? "beretSnow" : "beret"], 12, -2, "beret");
  await $(C.wait(700));
  hat.el.remove();
  held.forEach((h) => fade(X, h, 1, 0, 300));
  // they step back, and it sinks slowly to one side
  await Promise.all([walk(one, mid - 66, 700, 1), walk(two, mid + 58, 700, -1), walk(girl, mid - 38, 800, 1)]);
  await $(C.wait(700));
  const sq = figure.el.sq;
  sq.style.transformOrigin = "20% 100%";
  figure.el.dataset.sfReach = "8";
  await $(C.move(sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(-24deg)" }], 1800, "ease-in"));
  sq.style.transform = "rotate(-24deg)";
  await $(C.wait(500));
  await Promise.all([walk(one, mid - 36, 500, 1), walk(two, mid + 36, 500, -1)]);
  C.pose(one, 16, 1);
  C.pose(two, 16, -1);
  C.move(sq, [{ transform: "rotate(-24deg)" }, { transform: "rotate(0deg)" }], 900);
  sq.style.transform = "";
  await $(C.wait(1800));
  if ((await Promise.all([girl, one, two, ...heaps, figure].map((a) => fade(X, a, 1, 0, 600)))).some((v) => !v)) throw STOP;
  return true;
}

// ---- the news at a window
async function news(X) {
  const { C, S, run, P, A } = X, { x, y } = A;
  const child = thing(X, S.winKid, "window-child", x + 36, y - 20);
  child.el.style.opacity = "0";
  const a = burner(X);
  C.place(a, x + 176, y, -1);
  C.pose(a, standFrame(P), -1);
  await $(fade(X, a, 0, 1, 700));
  fade(X, child, 0, 1, 900);
  prints(X, a.x, y, x + 112, y);
  await stride(X, a, x + 112, y);
  await $(C.wait(900));
  diaryMark(X.diary, "news");
  a.unsack();
  const ground = thing(X, S.sack, "sack", a.x + 40, y);
  a.hush = true;
  C.pose(a, 10, -1);
  await $(C.wait(2400));
  a.hush = false;
  C.pose(a, 5, -1);
  await $(C.wait(700));
  for (let i = 0; i < 2; i++) {
    C.pose(a, 8, -1);
    await $(C.wait(1100));
    C.pose(a, 9, -1);
    await $(C.wait(1500));
  }
  C.pose(child, 1, 1);
  C.pose(a, 5, -1);
  await $(C.wait(2600));
  a.hush = true;
  C.pose(a, 11, -1);
  await $(C.wait(2200));
  a.hush = false;
  C.pose(child, 0, 1);
  if (!P.storm) a.sack(); // in a storm the pose holds it
  ground.el.remove();
  C.pose(a, standFrame(P), -1);
  await $(C.wait(500));
  const end = x + 20;
  await $(fade(X, child, 1, 0, 500));
  run.later(Math.max(0, ((a.x - end) / a.speed) * 1000 - 600), () => { if (!C.done && !C.halted) fade(X, a, 1, 0, 600); });
  prints(X, a.x, y, end, y);
  await stride(X, a, end, y);
  return true;
}

// ---- the log in the hearth
async function hearth(X) {
  const { C, S, run, P, A } = X, { x, y } = A, seat = x + A.d.data.seat;
  const a = person(X, S.sitLog, BURNER.name, { sweat: false });
  C.place(a, seat + 4, y - 6, 1);
  C.pose(a, 4, 1);
  await $(fade(X, a, 0, 1, 900));
  const say = async (f, ms) => { C.pose(a, f, 1); await $(C.wait(ms)); };
  await say(4, 800);
  await say(5, 3200);
  await say(6, 3400);
  await say(4, 600);
  await say(7, 2400);
  await say(4, 500);
  await say(7, 1200);
  await say(8, 2400);
  await say(9, 1800);
  await say(12, 1200);
  await say(10, 1600);
  await say(11, 700);
  setStage(X, { stoked: true });
  await say(11, 500);
  await say(5, 3000);
  await $(fade(X, a, 1, 0, 700));
  return true;
}

const SCENES = { stack, stuff, round, down, news, log: hearth };

async function olentzero(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "olDate", { basket: 0 });
  const P = plan(ctx, D.st), kind = P.now;
  const A = await stageFor(run, kind, P);
  if (run.dead) return false;
  const daytime = ctx.phase === "morning" || ctx.phase === "afternoon";
  const L = A ? cardLeg(A.card, 1, 14) : edgeLeg(1, 0);
  const speed = 44;
  if (ctx.phase === "dusk" && ctx.part === "day") diaryMark(D, "turn", (D.st.turn || 0) + 1);
  return castPass(run, { legs: A ? [L] : null, speed }, async (C) => {
    const X = { run, ctx, P, C, A, D, diary: D, S: sprites(), L, speed, look: LOOKS.of(ctx) };
    if (!(await C.wait(500))) return false;
    if (A) { await SCENES[kind](X); return true; }
    if (kind === "news") diaryMark(D, "news");
    if (daytime) await carry(X); else await walkBy(X, L);
    return true;
  });
}

defineSeason({
  id: "olentzero-fr",
  name: "Olentzero",
  since: "0.3.4",
  version: 2,
  aka: ["Olentzaro", "Orentzaro", "Onentzaro"],
  cultures: ["france"],
  date: DATE.fixed(12, 24),
  region: ["Nouvelle-Aquitaine"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: olentzero,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "Olentzero with his sack", select: '[data-sf-actor="olentzero"]' },
    decor: { name: "the mountain", id: "ol-stage", min: 1 },
  },
  internals: { ART, OL_PAL, PATH, SIZE, plan, carriersOn, ozName, kidName, sprites },
});
} // end of the show's own code
}
