// Skyfolk 0.3.6, show file "pfingstritt-de": built from src/seasons/pfingstritt-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "pfingstritt-de";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, breath, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, firstBox, frameEl, frameHtml, grid, imgHtml, inkCost, lazyArt, line, nod, out, pen, propDrop, propLive, puff, px, setDecor, snowTop, steadyGlowHtml, sway, sweat, westernEaster, windOf } = K;
{ // the show's own code
// pfingstritt-de: Pfingstritt, Bad Kötzting's Whitsun Ride on Whit Monday (no lead-up or afterglow; a horse asleep in the small hours, a man ties ribbons to its bridle at dawn, a quiet file behind a plain cross and a lantern rides out and back in the morning, a tiny gold and silver wreath is given on the square and the young couple walks in the afternoon, the wreath lies in a lit window at dusk and night)
//
// One day, told by the sun:
//   small hours  one horse stands asleep beside a lantern on a post.
//   dawn         a man ties two ribbons and a sprig of green to its bridle
//                (once), then brushes it and checks the girth.
//   morning      the ride goes out along a row of cards on a grass road and
//                comes back the other way on the paving, past house fronts.
//   afternoon    on the square the priest gives a young man a tiny wreath
//                (once); then he walks with his bride under a garland.
//   dusk, night  the wreath on a red cushion in a lit window; the young man
//                stops below with his hat in his hand.
// The ride is a prayer and is only seen passing: nothing is acted on
// horseback; what the priest carries there is never drawn and he is not in
// the file. No umbrellas: capes.

// ---- art
const PF_PAL = {
  ...PAL,
  J: "#30333c", H: "#25242a", T: "#4b4843", // the plain dark jacket, hat, trousers
  O: "#66786a", Q: "#4f5f54", // a rain cape and its shade
  R: "#ece7da", // the long robe
  D: "#a8466a", P: "#f1e4c8", // the bride's dress and hat
  G: "#68704a", I: "#8a6238", // the dawn man's work clothes
  W: "#4a6f9a", M: "#d8a83a", // the woman's dress; brass
  Y: "#ffd23a", S: "#e4ebf6", // the wreath's gold and silver
  C: "#6b4628", // the cross and the poles
  F: "#6f9a48", E: "#527c39", V: "#c9ac78", A: "#b9ac98", B: "#948a7a", // grass, path, paving
  0: "#ffc457", L: "#efe3c8", U: "#dcb98a", N: "#a0472f", K: "#38313a", Z: "#6b4226", // house walls, roof, openings, wood
  1: "#8a5630", 2: "#ffe27a", 3: "#c23b33", 4: "#c8503f", 5: "#3f78b8", 6: "#e2b53a", 7: "#3f7d3c", 8: "#8f3a30", 9: "#2d5683",
};
const art = (frames, o = {}) => ({ frames, pal: PF_PAL, ...o });
const bare = (frames, o = {}) => art(frames, { ring: false, ...o });

// ---- people (16 × 20, facing right). Frames: 0–3 walk, 4 stand, 5 a hand
// at the chest, 6 one hand out, 7 both hands out, 8 both lifted, 9 both at
// the chest, 10 hands apart, 11 hands together (a clap), 12 a nod, 13 a hand
// at the hat, 14 hand low in front, head back (looking up), 15 16 a hand laid
// high in front and drawn down (a pat on the neck).
const PF = { stand: 4, chest: 5, give: 6, take: 7, lift: 8, pin: 9, apart: 10, clap: 11, nod: 12, hat: 13, up: 14, pat: 15, patDown: 16 };
function personFrame(o, f) {
  const g = grid(16, 20), [P, H] = pen(g);
  const walk = f < 4, step = walk && f % 2 === 0;
  const coat = o.cape ? "O" : o.coat;
  // legs and feet
  if (o.long) { // a robe or a dress down to the ankles
    for (let y = 13; y <= 18; y++) H(5 - (y > 15 ? 1 : 0), 10 + (y > 15 ? 1 : 0), y, o.long);
    if (step) { H(4, 5, 19, "k"); H(11, 12, 19, "k"); } else H(6, 9, 19, "k");
  } else if (step) {
    const d = f === 0 ? 1 : -1;
    for (const s of [d, -d]) { line(g, 7, 14, 7 + s * 3, 18, "T"); line(g, 8, 14, 8 + s * 3, 18, "T"); H(7 + s * 3, 9 + s * 3, 19, "k"); }
  } else { for (let y = 14; y <= 18; y++) H(6, 9, y, "T"); H(6, 10, 19, "k"); }
  // body
  for (let y = 7; y <= 13; y++) H(y === 7 ? 6 : 5, y === 7 ? 9 : 10, y, o.long && !o.short ? o.long : o.coat);
  if (o.long && o.short) for (let y = 7; y <= 13; y++) H(y === 7 ? 6 : 5, y === 7 ? 9 : 10, y, o.coat);
  if (o.cape) for (let y = 7; y <= 15; y++) H(Math.max(3, 6 - (y - 6)), Math.min(12, 9 + (y - 6)), y, y === 15 ? "Q" : "O");
  // head
  const nx = f === PF.nod ? 1 : 0, ny = f === PF.nod ? 1 : 0;
  for (let y = 3; y <= 6; y++) H(6 + nx, 10 + nx, y + ny, "s");
  for (let y = 3; y <= 5; y++) P(6 + nx, y + ny, "a");
  P(9 + nx, (f === PF.up ? 3 : 4) + ny, "k");
  if (o.woman) { for (let y = 3; y <= 8; y++) { P(6, y, "a"); P(5, y, "a"); } }
  if (o.bare) { H(6 + nx, 10 + nx, 2 + ny, "a"); H(7 + nx, 9 + nx, 1 + ny, "a"); }
  else if (o.small) { H(6 + nx, 9 + nx, 2 + ny, o.hat); H(7 + nx, 9 + nx, 1 + ny, o.hat); }
  else { H(5 + nx, 12 + nx, 2 + ny, o.hat); H(6 + nx, 10 + nx, 1 + ny, o.hat); H(7 + nx, 9 + nx, ny, o.hat); }
  if (o.cape && o.woman) { H(5, 10, 0, "O"); H(4, 10, 1, "O"); for (let y = 2; y <= 8; y++) H(4, 6, y, "O"); H(7, 10, 2, "O"); }
  // arms: the near one, from the shoulder to its hand; `two`: the far hand beside it
  const arm = (pts, hand) => {
    let [x, y] = [7, 8];
    for (const [x1, y1] of pts) { line(g, x, y, x1, y1, o.cape ? "Q" : coat); if (!o.cape) line(g, x + 1, y, x1 + 1, y1, coat); x = x1; y = y1; }
    for (const [hx, hy] of hand) P(hx, hy, "s");
  };
  const far = (pts, hand) => { let [x, y] = [9, 8]; for (const [x1, y1] of pts) { line(g, x, y, x1, y1, o.cape ? "Q" : coat); x = x1; y = y1; } for (const [hx, hy] of hand) P(hx, hy, "s"); };
  if (o.hold === "f") arm([[10, 11], [13, 12]], [[14, 13], [15, 13]]);
  else if (o.hold === "b") arm([[4, 11], [2, 12]], [[0, 13], [1, 13]]);
  else if (f === 0) arm([[9, 12]], [[9, 13], [10, 13]]);
  else if (f === 2) arm([[4, 12]], [[4, 13], [5, 13]]);
  else if (f === PF.chest) arm([[8, 12], [10, 10]], [[10, 10], [11, 10]]);
  else if (f === PF.give) arm([[10, 10], [13, 10]], [[14, 10], [15, 10]]);
  else if (f === PF.take) { far([[13, 9]], [[14, 9], [15, 9]]); arm([[9, 11], [13, 11]], [[14, 11], [15, 11]]); }
  else if (f === PF.lift) { far([[12, 7]], [[13, 6], [14, 6]]); arm([[10, 9], [12, 8]], [[13, 8], [14, 8]]); }
  else if (f === PF.pin) { far([[11, 11]], [[10, 11]]); arm([[7, 12], [9, 9]], [[9, 9], [10, 9]]); }
  else if (f === PF.apart) { far([[12, 8]], [[13, 7]]); arm([[9, 12], [12, 12]], [[13, 12]]); }
  else if (f === PF.clap) { far([[13, 9]], [[13, 9], [14, 9]]); arm([[10, 11], [12, 10]], [[13, 10], [14, 10]]); }
  else if (f === PF.hat) arm([[11, 9], [12, 5]], [[11, 3], [12, 4]]);
  else if (f === PF.up) arm([[9, 11], [10, 12]], [[11, 13], [12, 13]]);
  else if (f === PF.pat) arm([[9, 9], [12, 7]], [[13, 5], [14, 5]]);
  else if (f === PF.patDown) arm([[9, 10], [12, 8]], [[13, 7], [14, 7]]);
  else arm([[7, 12]], [[7, 13], [8, 13]]);
  if (o.cross) { H(9, 11, 10, "Z"); P(10, 9, "Z"); P(10, 11, "Z"); P(10, 12, "Z"); }
  return out(g);
}
const sheet = (o) => Array.from({ length: 17 }, (_, f) => personFrame(o, f));
const YOUNG = { coat: "J", hat: "H" };
const PEOPLE = {
  young: YOUNG, lad: { coat: "J", hat: "I" }, youngBare: { ...YOUNG, bare: true },
  youngHold: { ...YOUNG, hold: "f" },
  priest: { coat: "R", long: "R", bare: true, cross: true },
  bride: { coat: "D", long: "D", woman: true, small: true, hat: "P", hold: "b" },
  brideTurn: { coat: "D", long: "D", woman: true, small: true, hat: "P", hold: "f" },
  woman: { coat: "W", long: "W", woman: true, bare: true },
  man: { coat: "G", hat: "I" },
};
const PEOPLE_ART = Object.fromEntries(Object.entries(PEOPLE).flatMap(([n, o]) => {
  const dry = sheet(o), wet = sheet({ ...o, cape: true });
  return [[n, art(dry)], [`${n}Cape`, art(wet)], [`${n}Snow`, bare(snowTop(dry, { rel: true }))]];
}));
// a child (10 × 13): 0 standing, 1 pointing
const CHILD = [0, 1].map((f) => {
  const g = grid(12, 13), [, H] = pen(g);
  H(3, 6, 0, "a"); H(3, 7, 1, "a"); for (let y = 2; y <= 3; y++) H(3, 6, y, "s"); px(g, 5, 2, "k"); px(g, 3, 2, "a");
  for (let y = 4; y <= 9; y++) H(3 - (y > 6 ? 1 : 0), 6 + (y > 6 ? 1 : 0), y, "6");
  for (let y = 10; y <= 11; y++) { H(3, 3, y, "T"); H(6, 6, y, "T"); }
  H(2, 3, 12, "k"); H(6, 7, 12, "k");
  if (f) { line(g, 5, 5, 9, 4, "6"); H(10, 11, 4, "s"); } else { line(g, 5, 5, 6, 8, "6"); px(g, 6, 9, "s"); }
  return out(g);
});

// ---- the horse (28 × 22, facing right), D clear rows above it for a rider.
// Frames: 0–3 walk, 4 stand, 5 asleep (head low, a hind hoof tipped),
// 6 7 a shake of the head (back and up, then down).
const HW = 28, HH = 22, RD = 15, HF = { stand: 4, doze: 5, shake: [6, 7] };
const POSES = [
  [-2, 2, 2, -2], [0, 1, 0, -1], [2, -2, -2, 2], [0, -1, 0, 1], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0],
];
// where the head's top left corner is in frame f
const headAt = (f) => (f === HF.doze ? [21, 10] : f === 6 ? [18, 2] : f === 7 ? [20, 7] : [20, 2]);
function horseRows(f, D) {
  const g = grid(HW, HH + D), [P, H] = pen(g);
  const leg = (x, dx, ch, tip) => {
    for (let y = 13; y <= 16; y++) H(x, x + 1, y + D, ch);
    if (tip) { H(x - 1, x, 17 + D, ch); H(x - 1, x, 18 + D, ch); P(x - 1, 19 + D, ch); P(x - 1, 20 + D, "k"); return; }
    for (let y = 17; y <= 20; y++) { const k = Math.round((dx * (y - 16)) / 4); H(x + k, x + 1 + k, y + D, ch); }
    H(x + dx, x + 1 + dx, 21 + D, "k");
  };
  const [a, b, c, d] = POSES[f];
  leg(8, b, "x"); leg(19 - 1, d, "x");
  // the tail
  for (let y = 8; y <= 17; y++) { H(y < 10 ? 2 : 1, y < 15 ? 3 : 2, y + D, "m"); }
  // the barrel
  [[5, 17], [4, 19], [3, 19], [3, 19], [3, 19], [4, 18], [6, 17]].forEach(([x0, x1], i) => H(x0, x1, 7 + i + D, "X"));
  leg(5, a, "X", f === HF.doze); leg(15, c, "X");
  // neck and head
  const [hx, hy] = headAt(f);
  if (f === HF.doze) {
    [[15, 19], [16, 19], [17, 20], [18, 21], [20, 22]].forEach(([x0, x1], i) => H(x0, x1, 7 + i + D, "X"));
    for (let i = 0; i < 6; i++) { P(16 + i, 7 + Math.floor(i * 0.7) + D, "m"); P(15 + i, 7 + Math.floor(i * 0.7) + D, "m"); }
  } else if (f === HF.shake[1]) {
    [[14, 19], [15, 20], [16, 22], [17, 22], [18, 22]].forEach(([x0, x1], i) => H(x0, x1, 6 + i + D, "X"));
    [[15, 6], [17, 7], [19, 7]].forEach(([x, y]) => { H(x - 1, x, y + D, "m"); });
  } else {
    [[18, 23], [18, 23], [17, 22], [16, 21], [15, 20]].forEach(([x0, x1], i) => H(x0 + (hx - 20) * (i < 2), x1 + (hx - 20) * (i < 2), 3 + i + D, "X"));
    [[19, 2], [18, 3], [17, 4], [16, 5], [15, 6]].forEach(([x, y]) => { H(x - 1, x, y + D, "m"); });
  }
  (f === HF.doze ? [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5]] : [[0, 3], [-1, 5], [0, 6], [2, 7], [3, 7], [4, 6]]).forEach(([x0, x1], i) => H(hx + x0, hx + x1, hy + i + D, "X"));
  const ear = f === HF.doze ? "x" : "X";
  P(hx, hy - 2 + D, ear); P(hx, hy - 1 + D, ear); P(hx + 2, hy - 1 + D, ear);
  if (f === HF.doze) H(hx + 1, hx + 2, hy + 2 + D, "k"); else P(hx + 3, hy + 1 + D, "k");
  if (f === HF.doze) H(hx + 3, hx + 5, hy + 5 + D, "a"); else H(hx + 5, hx + 6, hy + 4 + D, "a");
  return out(g);
}
const COATS = [
  { X: "#8a4b2a", x: "#6a3720", m: "#221a17" }, // bay
  { X: "#b56f33", x: "#8f5526", m: "#6b3612" }, // chestnut
  { X: "#4d3c36", x: "#382b27", m: "#17110f" }, // black-brown
  { X: "#cbc6bc", x: "#a6a198", m: "#6f6a66" }, // grey
];
const horseSheet = (D) => Array.from({ length: 8 }, (_, f) => horseRows(f, D));
// an overlay on the horse's outlined grid: draw(P, f), y counted from its own top row
const over = (D, draw, n = 8) => Array.from({ length: n }, (_, f) => { const g = grid(HW + 2, HH + D + 2); draw((x, y, ch) => px(g, x + 1, y + D + 1, ch), f); return out(g); });
const row = (P, x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) P(x, y, ch); };
const stroke = (P, x0, y0, x1, y1, ch) => { const n = Math.max(1, Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) P(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch); };
// the bare bridle: headpiece, cheek strap, noseband
const bridle = (D) => over(D, (P, f) => { const [x, y] = headAt(f); stroke(P, x + 1, y, x + 4, y + 3, "K"); stroke(P, x + 4, y + 2, x + 4, y + 5, "K"); P(x + 1, y + 1, "K"); });
// n: how much is on the bridle (1 a red ribbon, 2 a blue one too, 3 the green sprig too); blown: the ribbons stream back
const ribbons = (D, n, blown) => over(D, (P, f) => {
  const [x, y] = headAt(f), w = f % 2;
  const rib = (ax, ay, ch, sh) => {
    P(ax, ay, ch);
    for (let i = 1; i <= 4; i++) {
      if (blown) { P(ax - i, ay + ((i + w) % 3 === 0 ? 1 : 0) + Math.floor(i / 3), ch); P(ax - i, ay + 1 + Math.floor(i / 3), sh); }
      else { P(ax - (i > 2 ? w : 0), ay + i, ch); P(ax - 1 - (i > 2 ? w : 0), ay + i, sh); }
    }
  };
  if (n >= 1) rib(x + 2, y + 2, "r", "8");
  if (n >= 2) rib(x + 4, y + 5, "5", "9");
  if (n >= 3) { for (const [dx, dy] of [[0, -1], [1, -2], [2, -2], [2, 0], [3, -1], [1, -1]]) P(x + dx, y + dy, "e"); P(x + 1, y - 3, "7"); P(x + 3, y - 2, "7"); }
});
// a saddle and its girth on a horse at home
const saddle = (D) => over(D, (P) => { row(P, 8, 14, 6, "Z"); row(P, 7, 15, 7, "Z"); row(P, 8, 14, 8, "a"); stroke(P, 12, 9, 12, 13, "a"); });
const snowHorse = (D) => over(D, (P, f) => { row(P, 5, 9, 6, "n"); row(P, 13, 15, 6, "n"); const [x, y] = headAt(f); if (f !== HF.doze && f !== HF.shake[1]) { P(x, y - 3, "n"); P(17, 3, "n"); P(16, 4, "n"); } else P(x, y - 3, "n"); });
// a rider in the saddle, both hands at the reins (one: the near hand is busy elsewhere)
const riderArt = (cape, one) => over(RD, (P, f) => {
  const [hx, hy] = headAt(f), coat = cape ? "O" : "J";
  row(P, 7, 13, 7, "Z"); row(P, 8, 12, 8, "a");
  for (let y = 1; y <= 7; y++) row(P, 8 - (y === 1 ? -1 : 0), 12 - (y === 1 ? 1 : 0), y, coat);
  if (cape) { for (let y = 2; y <= 10; y++) row(P, Math.max(4, 9 - y), Math.min(14, 11 + Math.floor(y / 3)), y, y === 10 ? "Q" : "O"); }
  for (let y = -2; y <= 0; y++) row(P, 9, 12, y, "s");
  P(8, -2, "a"); P(8, -1, "a"); P(11, -1, "k");
  row(P, 7, 14, -3, "H"); row(P, 8, 12, -4, "H"); row(P, 9, 11, -5, "H");
  // the near leg
  stroke(P, 10, 8, 14, 11, "T"); stroke(P, 10, 9, 13, 11, "T"); stroke(P, 14, 11, 13, 15, "T"); stroke(P, 13, 11, 12, 15, "T"); row(P, 12, 14, 16, "k"); P(14, 17, "B"); P(13, 17, "B");
  // the reins back from the noseband, the arm and both hands
  stroke(P, hx + 4, hy + 4, 16, 6, "a");
  if (one) { stroke(P, 11, 2, 13, 5, coat); stroke(P, 13, 5, 15, 5, coat); P(15, 5, "s"); P(16, 6, "s"); return; }
  stroke(P, 10, 2, 12, 5, cape ? "Q" : "J"); stroke(P, 12, 5, 15, 5, cape ? "Q" : "J"); stroke(P, 11, 2, 13, 5, coat);
  P(15, 5, "s"); P(16, 5, "s"); P(16, 6, "s");
});
// what the three at the head hold: the cross, the lantern, the trumpet
const crossArt = (snow) => over(RD, (P) => {
  for (let y = -14; y <= 16; y++) P(15, y, "C");
  P(15, -15, "C"); row(P, 13, 17, -12, "C");
  if (snow) { P(15, -16, "n"); row(P, 13, 14, -13, "n"); row(P, 16, 17, -13, "n"); }
  P(15, 5, "s"); P(14, 5, "s");
});
const lanternArt = over(RD, (P) => {
  for (let y = -7; y <= 16; y++) P(15, y, "C");
  row(P, 14, 16, -13, "K"); P(15, -14, "K");
  for (let y = -12; y <= -9; y++) { row(P, 13, 17, y, "2"); P(13, y, "K"); P(17, y, "K"); }
  P(15, -11, "y"); P(15, -10, "y"); row(P, 13, 17, -8, "K");
  P(15, 5, "s"); P(14, 5, "s");
});
const trumpetArt = (up, cape) => over(RD, (P) => {
  const arm = cape ? "Q" : "J";
  if (!up) { // lying flat on the thigh, its flared bell at the knee, short of the neck
    row(P, 8, 12, 8, "k"); row(P, 8, 12, 10, "k"); stroke(P, 12, 7, 12, 11, "k"); stroke(P, 15, 7, 15, 11, "k"); row(P, 13, 14, 6, "k"); row(P, 13, 14, 12, "k");
    row(P, 8, 12, 9, "M"); P(7, 9, "Y"); stroke(P, 13, 8, 13, 10, "M"); stroke(P, 14, 7, 14, 11, "Y");
    stroke(P, 10, 2, 9, 5, arm); stroke(P, 9, 5, 10, 7, arm); P(10, 8, "s"); P(10, 9, "s"); return;
  }
  row(P, 12, 21, -1, "M"); row(P, 13, 16, 0, "Y"); stroke(P, 21, -3, 21, 1, "M"); P(22, -3, "Y"); P(22, 1, "Y"); P(22, -2, "M"); P(22, -1, "M"); P(22, 0, "M");
  stroke(P, 10, 3, 14, 4, arm); stroke(P, 14, 4, 15, 1, arm); P(15, 0, "s"); P(16, 0, "s");
});
const snowRider = over(RD, (P) => { row(P, 9, 11, -6, "n"); row(P, 7, 8, -4, "n"); row(P, 13, 14, -4, "n"); });
// the sound of the call, off the bell of the trumpet
const notes = [[".....y.", "..y...y", "...y..y", "...y..y", "..y...y", ".....y."]];
const HORSE_ART = Object.fromEntries(COATS.flatMap((c, i) => {
  const pal = { ...PF_PAL, ...c };
  return [[`horse${i}`, art(horseSheet(0), { pal })], [`mount${i}`, art(horseSheet(RD), { pal })]];
}));
const TACK_ART = {};
for (const [p, D] of [["g", 0], ["m", RD]]) {
  TACK_ART[`${p}bridle`] = bare(bridle(D));
  for (let n = 1; n <= 3; n++) { TACK_ART[`${p}rib${n}`] = bare(ribbons(D, n, false)); TACK_ART[`${p}blow${n}`] = bare(ribbons(D, n, true)); }
  TACK_ART[`${p}snow`] = bare(snowHorse(D));
}

// ---- small things
const ring = (rows) => rows;
const WREATH = [ring([".YS.", "Y..Y", "S..S", ".YY."])];
const PINNED = [["YS", "SY"]];
const HAT = [["..HHH..", ".HHHHH.", "HHHHHHH"]];
const BRUSH = [["ZZZZ", "llll"]];
const RIBBON = [["r...5", "r...5", "8...9"]];
const SPRIG = [[".7e", "7e7", "e7."]];
// the close view: the wreath between two hands, 25 px across, in a plain frame
const VIEW = (() => {
  const g = grid(24, 18), [, H] = pen(g);
  for (let y = 0; y < 18; y++) H(0, 23, y, y === 0 || y === 17 ? "Z" : "1");
  for (let y = 0; y < 18; y++) { px(g, 0, y, "Z"); px(g, 23, y, "Z"); }
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * 2 * Math.PI, x = Math.round(11.2 + 5.6 * Math.cos(a)), y = Math.round(7.8 + 5.6 * Math.sin(a)), ch = i % 2 ? "S" : "Y";
    H(x, x + 1, y, ch); H(x, x + 1, y + 1, ch);
  }
  for (const [x0, x1] of [[1, 6], [17, 22]]) { for (let y = 9; y <= 12; y++) H(x0, x1, y, "s"); }
  H(5, 8, 12, "s"); H(15, 18, 12, "s"); H(6, 8, 9, "s"); H(15, 17, 9, "s");
  for (let y = 10; y <= 14; y++) { H(1, 3, y, "J"); H(20, 22, y, "J"); }
  return out(g);
})();
// the lantern on its post, beside the sleeping horse
const POST = [(() => {
  const g = grid(7, 22), [, H] = pen(g);
  for (let y = 6; y < 22; y++) H(3, 3, y, "Z");
  H(1, 5, 21, "Z"); H(2, 4, 0, "K"); H(1, 5, 1, "K");
  for (let y = 2; y <= 5; y++) { H(1, 5, y, "K"); H(2, 4, y, "2"); }
  H(1, 5, 6, "K");
  return out(g);
})()];
const BUCKET = [["a.....a", "bvvvvvb", "bbbbbbb", "aaaaaaa", ".bbbbb.", ".aaaaa."]];
const TREE = [(() => {
  const g = grid(40, 36);
  for (const [cx, cy, r] of [[20, 11, 11], [10, 15, 9], [30, 15, 9], [15, 8, 8], [26, 7, 8]]) for (let y = 0; y < 36; y++) for (let x = 0; x < 40; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) px(g, x, y, (x * 3 + y * 5) % 11 === 0 ? "E" : "7");
  for (let y = 20; y < 36; y++) for (let x = 3; x <= 5; x++) px(g, x, y, "Z");
  return out(g);
})()];
// the ground under the hooves, one tile (art px): a grass road, the paving
const tile = (kind, snow) => {
  const g = grid(24, 4);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 24; x++) {
    if (snow) px(g, x, y, y === 0 || (x * 5 + y * 3) % 13 ? "n" : "g");
    else if (kind === "grass") px(g, x, y, y === 0 ? ((x * 7) % 5 < 2 ? "F" : "E") : y === 1 ? "V" : y === 2 ? ((x * 3) % 11 ? "V" : "l") : (x % 4 ? "F" : "E"));
    else px(g, x, y, y === 0 ? "A" : y === 2 ? "B" : (x + (y > 2 ? 3 : 0)) % 6 ? "A" : "B");
  }
  return g.map((r) => r.join(""));
};
// a house front (30 × 33): a pointed roof, two upper windows with plain
// cloths hung out, a door
function house(wall, snow) {
  const g = grid(30, 33), [, H] = pen(g);
  for (let y = 0; y < 10; y++) H(14 - Math.min(14, 2 + y * 2), 15 + Math.min(14, 2 + y * 2), y, snow && y < 3 ? "n" : y % 3 === 2 ? "8" : "N");
  if (snow) for (let y = 3; y < 10; y++) { H(14 - Math.min(14, 2 + y * 2), 15 - Math.min(14, 2 + y * 2), y, "n"); }
  for (let y = 10; y < 33; y++) H(2, 27, y, wall);
  H(2, 27, 10, "Z"); H(2, 27, 32, "B");
  for (const x of [5, 19]) { for (let y = 13; y <= 18; y++) H(x, x + 5, y, "K"); H(x - 1, x + 6, 19, snow ? "n" : "Z"); }
  for (let y = 22; y < 32; y++) H(12, 18, y, "Z"); H(12, 18, 21, "a"); px(g, 17, 27, "Y");
  return out(g);
}
// the house with the lit window (34 × 40): the wreath on its red cushion on the sill
function lamphouse(snow) {
  const g = grid(36, 40), [, H] = pen(g);
  for (let y = 0; y < 7; y++) H(Math.max(0, 6 - y), Math.min(35, 29 + y), y, snow && y < 3 ? "n" : y % 3 === 2 ? "8" : "N");
  for (let y = 7; y < 40; y++) H(2, 33, y, "U");
  H(2, 33, 39, "B"); H(2, 33, 7, "Z");
  for (let y = 9; y <= 20; y++) H(12, 24, y, y === 9 ? "Z" : "0");
  for (let y = 9; y <= 20; y++) { px(g, 11, y, "Z"); px(g, 25, y, "Z"); }
  H(10, 26, 21, snow ? "n" : "Z"); H(10, 26, 22, "Z");
  H(13, 23, 19, "3"); H(12, 24, 20, "3"); px(g, 12, 19, "6"); px(g, 24, 19, "6");
  // the wreath, lying on the cushion, edged dark against the light
  const gold = [[16, 14, "Y"], [17, 13, "S"], [18, 13, "Y"], [19, 13, "S"], [20, 14, "Y"], [15, 15, "S"], [21, 15, "S"], [15, 16, "Y"], [21, 16, "Y"], [16, 17, "S"], [20, 17, "S"], [17, 18, "Y"], [18, 18, "S"], [19, 18, "Y"]];
  for (const [x, y] of gold) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (y + dy < 19) px(g, x + dx, y + dy, "Z");
  for (const [x, y, c] of gold) px(g, x, y, c);
  for (let y = 27; y < 39; y++) H(5, 10, y, "Z"); px(g, 9, 33, "Y");
  return out(g);
}
const HOUSES = [house("L", false), house("U", false), house("L", true), house("U", true)];
const LAMPHOUSE = [lamphouse(false), lamphouse(true)];
// a pennant (hanging, streaming) and a cloth, in three colours
const PENNANT = ["4", "5", "6"].map((c) => [[`${c}${c}${c}${c}${c}`, `${c}${c}${c}${c}${c}`, `.${c}${c}${c}.`, `.${c}${c}${c}.`, `..${c}..`, `..${c}..`], [`${c}${c}.....`, `${c}${c}${c}${c}...`, `${c}${c}${c}${c}${c}${c}.`, `${c}${c}${c}${c}${c}..`, `${c}${c}.....`, "......."].map((r) => r.padEnd(7, ".").slice(0, 7))]);
const CLOTH = ["4", "5", "6"].map((c) => [Array.from({ length: 8 }, () => c.repeat(6))]);

const ART = {
  ...PEOPLE_ART, ...HORSE_ART, ...TACK_ART,
  child: art(CHILD),
  saddle: bare(saddle(0)),
  rider: bare(riderArt(false)), riderCape: bare(riderArt(true)), riderOne: bare(riderArt(false, true)), riderOneCape: bare(riderArt(true, true)), snowRider: bare(snowRider),
  cross: bare(crossArt(false)), crossSnow: bare(crossArt(true)), lantern: bare(lanternArt), trumpet: bare(trumpetArt(false)), trumpetUp: bare(trumpetArt(true)), trumpetCape: bare(trumpetArt(false, true)), trumpetUpCape: bare(trumpetArt(true, true)),
  notes: art(notes), wreath: art(WREATH), pinned: art(PINNED), hat: art(HAT), brush: art(BRUSH), ribbon: art(RIBBON), sprig: art(SPRIG),
  view: art([VIEW]), post: art(POST), bucket: art(BUCKET), tree: art(TREE),
  grass: bare([tile("grass", false)]), paving: bare([tile("paving", false)]), snowground: bare([tile("grass", true)]),
  houses: art(HOUSES), lamphouse: art(LAMPHOUSE),
  ...Object.fromEntries(PENNANT.flatMap((f, i) => [[`pennant${i}`, art([f[0].map((r) => r.padEnd(7, "."))])], [`stream${i}`, art([f[1]])]])),
  ...Object.fromEntries(CLOTH.map((f, i) => [`cloth${i}`, art(f)])),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
const SCENES = Object.freeze(["doze", "deck", "ready", "ride", "back", "wreath", "walk", "window"]);
// What plays now: `opener` (when the record still owes it) else `scene`.
function plan(ctx, st = {}) {
  const c = cell(ctx), fam = ctx.family, band = ctx.band;
  const wet = fam === "rain" || fam === "storm" || fam === "exceptional", snow = fam === "snow", hot = band === "hot" && !snow;
  let opener = null, scene = "window";
  if (c === 0) scene = "doze";
  else if (c === 1) { scene = "ready"; if (!st.deck) opener = "deck"; }
  else if (c === 2) { const back = (st.rides | 0) % 2 === 1; opener = back ? "back" : "ride"; scene = back ? "ride" : "back"; }
  else if (c === 3) { scene = "walk"; if (!st.wreath) opener = "wreath"; }
  return {
    cell: c, opener, scene, wet, snow, cape: wet || snow, fog: fam === "fog", hot, breath: band === "freezing",
    wind: windOf(ctx), stops: fam !== "storm", night: ctx.phase === "night",
    decked: c === 2 || c === 1 && !!st.deck,
  };
}
const sceneOf = (ctx, st) => { const p = plan(ctx, st); return p.opener || p.scene; };
// The file: the cross, the lantern, the trumpet (not on the way back the
// call), then the riders; gap: px from one horse's middle to the next's.
const HORSE_PX = (HW + 2) * 2;
function file(riders, fog, lead = true) {
  const kinds = ["cross", "lantern", ...(lead ? ["trumpet"] : []), ...Array(riders).fill("rider")];
  const gap = fog ? Math.round(HORSE_PX * 1.5) : HORSE_PX * 2;
  return { kinds, gap, offs: kinds.map((_, i) => i * gap), len: (kinds.length - 1) * gap };
}
// px a second: a slow walk, and never more than about a minute to cross
const SLOW = 36, HOT_SLOW = 28, CROSS = 62, HOT_CROSS = 72;
const speedOf = (len, hot) => Math.max(hot ? HOT_SLOW : SLOW, len / (hot ? HOT_CROSS : CROSS));

// ---- where things stand
const ROW_ROOM = 2 * (HH + RD + 3); // a mounted man with the cross
const WIDE = 440; // a narrower row has room for three riders only
// The row of cards with the least drawn above it: { cards, l, r, top, main
// (its widest) }, or null when there is no card of 170 px.
function rowOf(run) {
  const cards = DECOR.forPass(run.owner);
  const rows = [];
  for (const c of cards) { const r = rows.find((k) => Math.abs(k.top - c.top) < 6); if (r) r.cards.push(c); else rows.push({ top: c.top, cards: [c] }); }
  const found = rows.map((r) => {
    const l = Math.min(...r.cards.map((c) => c.l)), rr = Math.max(...r.cards.map((c) => c.r));
    const main = blankFirst(r.cards.filter((c) => c.width >= 170).sort((a, b) => b.width - a.width), { w: 170, up: TOWN_H })[0];
    const room = Math.min(...r.cards.map((c) => c.room));
    const busy = r.cards.reduce((n, c) => n + inkCost(c, c.left, c.width, ROW_ROOM), 0) / Math.max(1, rr - l);
    return { ...r, l, r: rr, main, room, busy };
  }).filter((r) => r.main && r.room >= 48);
  const fit = found.filter((r) => r.room >= ROW_ROOM);
  const wide = fit.filter((r) => r.r - r.l >= WIDE), pool = wide.length ? wide : fit.length ? fit : found;
  const main = blankFirst(pool.sort((a, b) => (fit.length ? a.busy - b.busy || (b.r - b.l) - (a.r - a.l) : b.room - a.room)).map((r) => r.main), { w: HORSE_PX, up: ROW_ROOM })[0];
  return pool.find((r) => r.main === main) || null;
}
// A card of minW with room px above it: where least is drawn there.
function cardFor(run, minW, room) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= minW && c.room >= room);
  const rank = (c) => inkCost(c, c.left + (c.width - Math.min(c.width, 240)) / 2, Math.min(c.width, 240), room) / 100 - c.width / 1000;
  return all.map((c) => [rank(c), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1])[0] || null;
}
const ground = (c) => (c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2);
const clamp01 = (v) => Math.max(0, Math.min(1, v));
// Keyframes of actor a from a function of the time: at(t) → { x, o }.
function moveBy(C, a, secs, y, at, step = 0.15) {
  const n = Math.max(1, Math.ceil(secs / step)), kf = [];
  for (let k = 0; k <= n; k++) { const q = at((secs * k) / n); kf.push({ ...C.at(a, q.x, y), opacity: Math.round(clamp01(q.o) * 100) / 100, offset: k / n }); }
  a.x = at(secs).x; a.y = y;
  return C.move(a.el, kf, secs * 1000);
}
// walk actor a to x at v px a second, then stand
async function walkTo(C, a, x, y, v = 40, f = PF.stand, face = null) {
  const d = x < a.x ? -1 : 1;
  C.pose(a, -1, d);
  await $(C.move(a.el, [C.at(a, a.x, y), C.at(a, x, y)], Math.max(1, (Math.abs(x - a.x) / v) * 1000)));
  a.x = x;
  C.pose(a, f, face || d);
}
const show = (C, a, x, y, d, f = PF.stand) => { C.place(a, x, y, d); C.pose(a, f, d); a.el.style.opacity = "1"; };
const fadeEl = (C, el, from, to, ms = 500) => C.move(el, [{ opacity: from }, { opacity: to }], ms);

// ---- the figures
function person(X, C, kind, name, o = {}) {
  const S = X.S, sp = S[X.P.cape ? `${kind}Cape` : kind];
  const a = C.actor(sp, name, { cycle: 640, dress: (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false, strips: { snow: S[`${kind}Snow`] } }) });
  a.el.style.opacity = "0";
  a.el.style.zIndex = o.z || 2;
  if (X.P.breath) mist(X.run, a.el, "man", 24, 13, 6, true);
  return a;
}
// Where the middle of art cell (x, y) of a figure's unmirrored box is, for a picture sp.
const pin = (sp, x, y) => [(x + 1) * 2 + 1 - Math.round(sp.w / 2), (y + 1) * 2 + 1 - Math.round(sp.h / 2)];
// the picture `look` in figure a's hand (or on it) at art cell (x, y)
function hold(X, a, look, sp, x, y) {
  const old = a.el.querySelector(`[data-look="${look}"]`);
  if (old) old.remove();
  return X.run.wear(a.el, sp, ...pin(sp, x, y), look);
}
const BEARER = { name: "cross-bearer" }; // the actor the self-test looks for
// Breath in the frost: two puffs in turn that stay with the figure, just in
// front of the mouth or muzzle at (x, y) of its unmirrored box; size: px.
// edged: a thin blue-grey rim, so it shows on a pale wall or a white card too.
function mist(run, el, who, x, y, size, edged) {
  for (let i = 0; i < 2; i++) {
    const p = document.createElement("div");
    p.dataset.breath = who;
    p.style.cssText = `position:absolute;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size - 2}px;border-radius:50%;background:#eef3fb;opacity:0${edged ? ";box-shadow:0 0 0 1px rgba(100,122,160,.7)" : ""}`;
    el.fl.appendChild(p);
    run.fx(p, [{ transform: "translate(0px,0px) scale(.7)", opacity: 0.4 }, { transform: "translate(3px,-1px) scale(1)", opacity: 0.95, offset: 0.3 }, { transform: "translate(8px,-3px) scale(1.5)", opacity: 0 }], { duration: 1400, delay: i * 700, iterations: Infinity });
  }
}
// A mounted man of the file. kind: cross, lantern, trumpet, rider.
function mounted(X, C, kind, i) {
  const S = X.S, P = X.P;
  const a = C.actor(S[`mount${i % 4}`], kind === "rider" ? "rider" : kind === "cross" ? BEARER.name : kind === "lantern" ? "lantern-bearer" : "trumpeter", { n: 4, cycle: 900 });
  a.el.style.opacity = "0";
  C.wear(a, S.mbridle, "bridle");
  C.wear(a, S[P.wind >= 2 ? "mblow3" : "mrib3"], "ribbons");
  if (P.snow) C.wear(a, S.msnow, "snow"); // on the horse, under the man
  C.wear(a, S[`${kind === "trumpet" ? "riderOne" : "rider"}${P.cape ? "Cape" : ""}`], "man");
  if (kind === "cross") C.wear(a, S[P.snow ? "crossSnow" : "cross"], "cross");
  if (kind === "lantern") {
    C.wear(a, S.lantern, "lantern");
    a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.fog ? 68 : 34, 2 * 16 + 1, 2 * (RD - 10), { opacity: P.fog ? 0.9 : 0.55, attrs: `data-lantern-glow="${P.fog ? "wide" : "small"}"` }));
  }
  if (kind === "trumpet") C.wear(a, S[P.cape ? "trumpetCape" : "trumpet"], "trumpet");
  if (P.snow) C.wear(a, S.snowRider, "snowman");
  if (P.breath) {
    mist(X.run, a.el, "horse", 2 * 29 + 1, 2 * (RD + 7), 9);
    mist(X.run, a.el, "man", 2 * 14 + 1, 2 * (RD + 1), 6);
  }
  return a;
}
// the trumpet's one call: up, the sound mark, down
async function call(X, C, a) {
  const S = X.S;
  const swap = (from, to) => { a.el.querySelector(`[data-look="${from}"]`).remove(); C.wear(a, S[X.P.cape ? `${to}Cape` : to], to); C.pose(a, -1, a.d); };
  // no puff while his mouth is at the trumpet
  const puffs = (v) => a.el.querySelectorAll('[data-breath="man"]').forEach((p) => { p.style.display = v; });
  puffs("none");
  swap("trumpet", "trumpetUp");
  await $(C.wait(350));
  X.run.wear(a.el, S.notes, 2 * 24, 2 * (RD - 5), "notes");
  await $(C.wait(1900));
  propDrop(a, "notes");
  swap("trumpetUp", "trumpet");
  puffs("");
}

// ---- decorations
const liveScene = (run, X) => sceneOf(run.ctx(), X.D.st);
const keepFor = (run, X, list) => () => list.includes(liveScene(run, X)) || list.includes(X.W.scene);
function decor(run, X, key, make) {
  const d = X.W.decor[key];
  if (!propLive(d)) X.W.decor[key] = make();
  return X.W.decor[key];
}
// the ground along the row's cards
function roadDecor(run, X, row, kind) {
  return decor(run, X, `road-${kind}`, () => {
    const els = new Set(row.cards.map((c) => c.el)), sp = X.S[X.P.snow ? "snowground" : kind];
    return run.decorate({
      id: "pf-road", zone: "top", h: sp.h, inset: 2, sink: 4,
      data: {},
      pick: (cards) => cards.filter((c) => els.has(c.el)),
      draw: (box) => { box.el.innerHTML = `<div data-road="${kind}" style="position:absolute;left:0;top:0;width:${box.w}px;height:${sp.h}px;background:url(${sp.url});image-rendering:pixelated"></div>`; },
      grow: fadeIn, leave: fadeOut,
      keep: keepFor(run, X, kind === "grass" ? ["ride"] : ["back", "wreath", "walk"]),
    });
  });
}
// A line of pennants from (x0, y) to (x1, y), sagging.
function pennants(S, P, x0, x1, y) {
  let html = "";
  const n = Math.max(2, Math.round((x1 - x0) / 20)), sag = (k) => Math.round(y + Math.sin(k * Math.PI) * 6);
  for (let i = 0; i <= 24; i++) html += `<div style="position:absolute;left:${Math.round(x0 + ((x1 - x0) * i) / 25)}px;top:${sag(i / 24)}px;width:${Math.ceil((x1 - x0) / 25) + 1}px;height:2px;background:#5a4a3a"></div>`;
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n, sp = S[`${P.wind >= 2 ? "stream" : "pennant"}${i % 3}`];
    html += imgHtml(sp, x0 + (x1 - x0) * k - 6, sag(k), { attrs: `data-pennant="${P.wind >= 2 ? "stream" : "hang"}"`, style: `transform-origin:30% 0;${P.wet ? "filter:brightness(.68);" : ""}` });
  }
  return html;
}
// Two house fronts at the ends of a stretch w px wide, pennants between, a
// cloth at each window (and in the walk a green garland across the street).
const TOWN_H = 72;
function townHtml(X, w, garland) {
  const S = X.S, P = X.P, hs = S.houses, top = TOWN_H - hs.h;
  let html = frameHtml(hs, P.snow ? 2 : 0, 0, top, { attrs: "data-house" }) + frameHtml(hs, P.snow ? 3 : 1, w - hs.w, top, { attrs: "data-house" });
  for (const [x, i] of [[12, 0], [40, 1], [w - hs.w + 12, 2], [w - hs.w + 40, 0]]) {
    const sp = S[`cloth${i}`];
    html += imgHtml(sp, x - 1, top + 40, { attrs: "data-cloth", style: `transform-origin:50% 0;${P.wet ? "filter:brightness(.68);" : ""}` });
  }
  html += pennants(S, P, hs.w - 6, w - hs.w + 6, top + 4);
  if (garland) for (let i = 0, n = Math.round((w - 2 * hs.w + 12) / 5); i <= n; i++) {
    const x = hs.w - 6 + i * 5, y = top + 16 + Math.round(Math.sin((i / n) * Math.PI) * 6);
    html += `<div data-garland style="position:absolute;left:${x}px;top:${y + (i % 2) * 2}px;width:6px;height:6px;border-radius:3px;background:${i % 4 === 2 ? "#6da04a" : "#3f7d3c"}"></div>`;
  }
  return html;
}
function townDecor(run, X, card, key, garland, keep) {
  return decor(run, X, key, () => run.decorate({
    id: "pf-town", zone: "top", h: TOWN_H, inset: 3, sink: 2, reach: { t: 0, l: 3, r: 3 },
    data: {},
    pick: (cards) => cards.filter((c) => c.el === card.el),
    draw: (box) => {
      const w = Math.min(box.w, 320), left = Math.round((box.w - w) / 2);
      box.el.innerHTML = `<div data-town style="position:absolute;left:${left}px;top:0;width:${w}px;height:${TOWN_H}px">${townHtml(X, w, garland)}</div>`;
      for (const el of box.el.querySelectorAll("[data-pennant], [data-cloth]")) sway(el, X.P.wet && X.P.wind < 3 ? 0 : X.P.wind, { k: 0.9 });
    },
    grow: fadeIn, leave: fadeOut, keep,
  }));
}
// The horse at home: asleep, or standing while the man works. d.data: n (what
// is on its bridle), f (its frame).
const HOME_W = HORSE_PX + 16;
function homeDecor(run, X, card, n) {
  return decor(run, X, "home", () => run.decorate({
    id: "pf-horse", zone: "centre-top", at: 0.5, w: HOME_W, h: X.S.horse0.h, inset: 8, sink: 2,
    data: { n, f: X.P.cell === 0 ? HF.doze : HF.stand, saddle: X.P.cell === 1 },
    pick: (cards) => cards.filter((c) => c.el === card.el),
    draw: (box) => {
      const S = X.S, v = box.data, x = 16, top = box.h - S.horse0.h;
      const layer = (sp, a) => frameHtml(sp, v.f, x, top, { attrs: a });
      const rib = v.n ? S[`${X.P.wind >= 2 ? "gblow" : "grib"}${v.n}`] : null;
      box.el.innerHTML = imgHtml(S.post, 0, box.h - S.post.h, { attrs: "data-post" })
        + steadyGlowHtml(X.P.fog ? 60 : 30, S.post.w / 2, box.h - S.post.h + 9, { opacity: 0.55 })
        + layer(S.horse0, `data-horse data-frame="${v.f}"`) + (v.saddle ? layer(S.saddle, "data-saddle") : "")
        + layer(S.gbridle, "data-bridle") + (v.n > 1 ? layer(S[`${X.P.wind >= 2 ? "gblow" : "grib"}${v.n - 1}`], "data-tied") : "") + (rib ? layer(rib, `data-ribbons="${v.n}"`) : "") + (X.P.snow ? layer(S.gsnow, "data-snow") : "");
    },
    grow: fadeIn, leave: fadeOut,
    keep: keepFor(run, X, ["doze", "deck", "ready"]),
  }));
}
// the house with the lit window
function windowDecor(run, X, card) {
  const sp = X.S.lamphouse;
  return decor(run, X, "window", () => run.decorate({
    id: "pf-window", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: {},
    pick: (cards) => cards.filter((c) => c.el === card.el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, X.P.snow ? 1 : 0, 0, 0, { attrs: "data-window" }) + steadyGlowHtml(X.P.night ? 76 : 64, 38, 31, { opacity: X.P.night ? 0.9 : 0.75, attrs: "data-light", bg: "radial-gradient(circle, rgba(255,233,140,.6) 0%, rgba(255,200,80,.42) 40%, rgba(255,180,60,0) 70%)" }); },
    grow: fadeIn, leave: fadeOut,
    keep: keepFor(run, X, ["window"]),
  }));
}
// the hot day: a horse in a tree's shade with a bucket of water, on a card
// beside the row, only where no text or control is behind it
function shadeSpot(c, w, h) {
  if (c.room < h) return null;
  // no text, icon or control behind it (a picture or a graph may be)
  const solid = { ...c, ink: Array.isArray(c.ink) ? c.ink.filter((q) => q.k >= 1) : c.ink };
  for (let x = c.left + 4; x + w <= c.left + c.width - 4; x += 6) if (!inkCost(solid, x, w, h)) return x;
  return null;
}
function shadeDecor(run, X, row) {
  return decor(run, X, "shade", () => {
    const inRow = new Set(row.cards.map((c) => c.el)), tree = X.S.tree, w = tree.w + 12;
    let chosen = null;
    return run.decorate({
      id: "pf-shade", zone: "top", h: tree.h, inset: 0, sink: 2,
      data: {},
      pick: (cards) => {
        const free = cards.filter((c) => !inRow.has(c.el) && shadeSpot(c, w, tree.h) !== null);
        const best = free.find((c) => c.el === chosen) || free[0];
        if (!best) return [];
        chosen = best.el;
        return [best];
      },
      draw: (box) => {
        const S = X.S, h = S.horse1, x = Math.round(shadeSpot(box.card, w, tree.h) - box.x), foot = box.h - h.h;
        const at = (sp, a) => frameHtml(sp, HF.doze, x + 14, foot, { attrs: a });
        box.el.innerHTML = imgHtml(tree, x, box.h - tree.h, { attrs: "data-tree" }) + at(h, "data-shade-horse") + at(S.gbridle, "data-bridle") + at(S.grib3, "data-ribbons-shade")
          + imgHtml(S.bucket, x + 14 + h.w - 12, box.h - S.bucket.h, { attrs: "data-bucket" });
      },
      grow: fadeIn, leave: fadeOut,
      keep: keepFor(run, X, ["ride", "back"]),
    });
  });
}

// ---- the small hours and dawn
const homeCard = (run, X) => {
  const had = firstBox(X.W.decor.home);
  return had ? had.card : cardFor(run, 170, 52);
};
async function dozeScene(X) {
  const c = homeCard(X.run, X);
  if (c) homeDecor(X.run, X, c, 0);
  else return castPass(X.run, { legs: null }, async (C) => {
    // no card for it: the horse at the bottom of the screen
    const h = C.actor(X.S.horse0, "horse");
    C.wear(h, X.S.gbridle, "bridle");
    show(C, h, innerWidth / 2, ground(null), 1, HF.doze);
    await $(C.wait(9000));
    await fadeEl(C, h.el, 1, 0);
  });
  await X.run.sleep(10000);
}
// The horse as the man sees it: on the card (decoration) or along the bottom.
function stable(X, C, c, n) {
  const S = X.S, run = X.run;
  if (c) {
    const d = homeDecor(run, X, c, n), box = () => firstBox(d);
    const x = () => { const b = box(); return b ? b.x + 16 + HORSE_PX / 2 : (c.l + c.r) / 2; };
    return { x: x(), y: ground(c), frame: (f) => setDecor(d, "f", f), deck: (k) => {
      setDecor(d, "n", k);
      for (const b of d ? d.boxes.values() : []) for (const el of b.el.querySelectorAll("[data-ribbons]")) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 350 });
    } };
  }
  const h = C.actor(S.horse0, "horse"), x = innerWidth / 2, y = ground(null);
  C.wear(h, S.saddle, "saddle");
  C.wear(h, S.gbridle, "bridle");
  show(C, h, x, y, 1, HF.stand);
  const deck = (k) => { propDrop(h, "ribbons"); C.wear(h, S[`grib${k}`], "ribbons"); C.pose(h, HF.stand, 1); };
  if (n) deck(n);
  return { x, y, frame: (f) => C.pose(h, f, 1), deck };
}
async function deckScene(X) {
  const c = homeCard(X.run, X), S = X.S;
  return castPass(X.run, { legs: c ? [cardLeg(c, 1, 2)] : null }, async (C) => {
    const H = stable(X, C, c, 0), y = H.y;
    const m = person(X, C, "man", "man", { z: 3 });
    const at = H.x + 38, from = Math.min(at + 46, c ? c.r - 10 : innerWidth);
    show(C, m, from, y, -1);
    await $(fadeEl(C, m.el, 0, 1));
    await walkTo(C, m, at, y, 36, PF.stand, -1);
    await $(C.wait(500));
    for (const [k, sp] of [[1, S.ribbon], [2, S.ribbon], [3, S.sprig]]) {
      // out of his pocket, up to the bridle with both hands
      C.pose(m, PF.stand, -1);
      hold(X, m, "thing", sp, 8, 12);
      await $(C.wait(350));
      C.pose(m, PF.take, -1);
      hold(X, m, "thing", sp, 14, 10);
      await $(C.wait(700));
      C.pose(m, PF.lift, -1);
      hold(X, m, "thing", sp, 14, 8);
      await $(C.wait(500));
      C.pose(m, PF.take, -1);
      await $(C.wait(350));
      C.pose(m, PF.lift, -1);
      if (k === 1) diaryMark(X.D, "deck");
      H.deck(k);
      propDrop(m, "thing");
      await $(C.wait(800));
    }
    C.pose(m, PF.stand, -1);
    for (const f of [...HF.shake, ...HF.shake, HF.stand]) { H.frame(f); await $(C.wait(f === HF.stand ? 400 : 340)); }
    // beside the neck, his hand laid on it
    await walkTo(C, m, H.x - 4, y, 36, PF.stand, 1);
    for (let i = 0; i < 3; i++) { C.pose(m, PF.pat, 1); await $(C.wait(500)); C.pose(m, PF.patDown, 1); await $(C.wait(450)); }
    C.pose(m, PF.stand, 1);
    await $(C.wait(300));
    await walkTo(C, m, from, y, 36);
    await $(fadeEl(C, m.el, 1, 0));
  });
}
async function readyScene(X) {
  const c = homeCard(X.run, X), S = X.S;
  return castPass(X.run, { legs: c ? [cardLeg(c, 1, 2)] : null }, async (C) => {
    const H = stable(X, C, c, X.P.decked ? 3 : 0), y = H.y;
    const m = person(X, C, "man", "man", { z: 3 });
    // behind the horse's middle, facing its head
    const from = Math.max(H.x - 62, c ? c.l + 10 : 0), flank = H.x - 24;
    show(C, m, from, y, 1);
    await $(fadeEl(C, m.el, 0, 1));
    await walkTo(C, m, flank, y, 36, PF.stand, 1);
    hold(X, m, "brush", S.brush, 8, 12);
    await $(C.wait(300));
    for (let i = 0; i < 4; i++) {
      C.pose(m, PF.lift, 1); hold(X, m, "brush", S.brush, 14, 7);
      await $(C.wait(420));
      C.pose(m, PF.give, 1); hold(X, m, "brush", S.brush, 15, 10);
      await $(C.wait(420));
      C.pose(m, PF.up, 1); hold(X, m, "brush", S.brush, 12, 13);
      await $(C.wait(420));
    }
    C.pose(m, PF.stand, 1); hold(X, m, "brush", S.brush, 8, 12);
    await $(C.wait(300));
    propDrop(m, "brush"); // into his pocket
    // the girth: a step nearer, a hand on the strap
    await walkTo(C, m, H.x - 18, y, 30, PF.take, 1);
    await $(C.wait(700));
    C.pose(m, PF.up, 1);
    await $(C.wait(700));
    C.pose(m, PF.take, 1);
    await $(C.wait(700));
    await walkTo(C, m, from, y, 36);
    await $(fadeEl(C, m.el, 1, 0));
  });
}

// ---- the morning: the ride out and the way back
async function rideScene(X, back) {
  const { run, S, P, D } = X, row = rowOf(run);
  if (row) roadDecor(run, X, row, back ? "paving" : "grass");
  const townCard = back && row && row.main.room >= TOWN_H ? row.main : null;
  if (townCard) townDecor(run, X, townCard, "town-back", false, keepFor(run, X, ["back"]));
  if (row && P.hot) shadeDecor(run, X, row);
  const leg = row ? [{ c: { ...row.main, l: row.l, r: row.r }, x0: row.l, x1: row.r, y: row.main.top }] : null;
  return castPass(run, { legs: leg }, async (C) => {
    const y = ground(row && row.main), dir = back ? -1 : 1;
    const l = row ? row.l : 0, r = row ? row.r : innerWidth;
    // where the row ends at a side of the screen the file walks off it whole
    const lo = l < 40 ? -HORSE_PX / 2 : l + 16, hi = innerWidth - r < 40 ? innerWidth + HORSE_PX / 2 : r - 16;
    const riders = !row ? 2 : r - l < WIDE ? 3 : 5;
    const F = file(riders, P.fog, !!row);
    const x0 = dir > 0 ? lo : hi, span = hi - lo, total = span + F.len, v = speedOf(total, P.hot);
    const men = F.kinds.map((kind, i) => { const a = mounted(X, C, kind, i); a.el.style.zIndex = 4; return a; });
    const vis = (x) => Math.min((x - lo) / 22, (hi - x) / 22);
    const secs = total / v;
    const moves = men.map((a, i) => {
      C.place(a, x0 - dir * F.offs[i], y, dir);
      C.pose(a, -1, dir);
      return moveBy(C, a, secs, y, (t) => { const x = x0 + dir * (v * t - F.offs[i]); return { x, o: vis(x) }; }, 0.25);
    });
    diaryMark(D, "rides", (D.st.rides | 0) + 1);
    const beats = [];
    const i = F.kinds.indexOf("trumpet");
    if (!back && i >= 0) beats.push((async () => {
      // once he and the two before him are well in
      await $(C.wait(((F.offs[i] + Math.min(150, span * 0.4)) / v) * 1000));
      await call(X, C, men[i]);
    })());
    let watchers = [];
    if (townCard) {
      const b = firstBox(X.W.decor["town-back"]), w = Math.min(townCard.width - 6, 320);
      const left = (b ? b.x : townCard.l + 3) + Math.max(0, Math.round((townCard.width - 6 - w) / 2));
      const woman = person(X, C, "woman", "woman", { z: 1 }), child = C.actor(S.child, "child");
      child.el.style.zIndex = 1;
      if (P.breath) mist(run, child.el, "child", 17, 9, 6, true);
      // at the door the file comes to last, so the child sees it coming
      const cx = left + 60;
      show(C, woman, left + 36, y - 4, 1);
      show(C, child, cx, y - 4, 1, 0);
      watchers = [woman, child];
      beats.push((async () => {
        await Promise.all(watchers.map((a) => fadeEl(C, a.el, 0, 1, 900)));
        await $(C.wait((Math.max(0, hi - cx - 130) / v) * 1000));
        C.pose(child, 1, 1);
        await $(C.wait(1800));
        C.pose(child, 0, 1);
      })());
    }
    beats.forEach((p) => p.catch(() => {}));
    await Promise.all(moves);
    await Promise.all(beats);
    if (watchers.length) await Promise.all(watchers.map((a) => fadeEl(C, a.el, 1, 0)));
  });
}

// ---- the afternoon
const SQUARE_W = 240;
async function wreathScene(X) {
  const { run, S, P, D } = X, c = cardFor(run, SQUARE_W, 56);
  if (c && c.room >= TOWN_H) { roadDecor(run, X, { cards: [c] }, "paving"); townDecor(run, X, c, "town-wreath", false, keepFor(run, X, ["wreath", "walk"])); }
  return castPass(run, { legs: c ? [cardLeg(c, 1, 2)] : null }, async (C) => {
    const y = ground(c), cx = Math.round(c ? (c.l + c.r) / 2 : innerWidth / 2), mid = cx - 14;
    const priest = person(X, C, "priest", "priest"), young = person(X, C, "young", "groom");
    const lads = [person(X, C, "lad", "lad"), person(X, C, "lad", "lad")];
    // the priest from the left, the young man and his lads from the right
    const px0 = mid - 16, yx = mid + 16, far = 46;
    const men = [[priest, px0, -far, 1], [young, yx, far, -1], [lads[0], yx + 30, far, -1], [lads[1], yx + 56, far, -1]];
    for (const [a, x, d, face] of men) show(C, a, x + d, y, face);
    const chest = () => hold(X, priest, "wreath", S.wreath, 10, 13);
    chest();
    await Promise.all(men.map(async ([a, x, , face]) => {
      await $(fadeEl(C, a.el, 0, 1, 700));
      await walkTo(C, a, x, y, 26, PF.stand, face);
    }));
    await $(C.wait(1000));
    // he takes it from his chest
    C.pose(priest, PF.chest, 1); hold(X, priest, "wreath", S.wreath, 11, 10);
    diaryMark(D, "wreath");
    // the close view: above the two, or beside them where there is no room
    const above = !c || c.room >= 100;
    const vx = above ? mid - S.view.w / 2 : Math.max(c.l + 4, mid - 80 - S.view.w / 2);
    const vy = above ? y - 50 - S.view.h : y - S.view.h - 6;
    const view = frameEl(S.view, 0, 0, 0, { attrs: "data-view" });
    view.style.transform = `translate(${Math.round(vx)}px,${Math.round(vy)}px)`;
    view.style.opacity = "0"; view.style.zIndex = 5;
    if (c) view.dataset.sfTied = ""; else view.dataset.sfFixed = "";
    run.stage.appendChild(view);
    try {
      const tr = view.style.transform;
      await $(C.move(view, [{ transform: tr, opacity: 0 }, { transform: tr, opacity: 1 }], 800));
      await $(C.wait(1200));
      // into the young man's two hands
      C.pose(priest, PF.give, 1); hold(X, priest, "wreath", S.wreath, 14, 10);
      C.pose(young, PF.take, -1);
      await $(C.wait(1100));
      propDrop(priest, "wreath"); hold(X, young, "wreath", S.wreath, 14, 10);
      await $(C.wait(1200));
      C.pose(priest, PF.stand, 1);
      await $(C.wait(1000));
      // he lifts it and looks; the lads clap twice
      C.pose(young, PF.lift, -1); hold(X, young, "wreath", S.wreath, 14, 7);
      await $(C.wait(900));
      for (let i = 0; i < 2; i++) {
        lads.forEach((a) => C.pose(a, PF.apart, -1)); await $(C.wait(350));
        lads.forEach((a) => C.pose(a, PF.clap, -1)); await $(C.wait(350));
      }
      lads.forEach((a) => C.pose(a, PF.stand, -1));
      await $(C.wait(700));
      // pinned on; the view goes; the priest nods and walks off
      C.pose(young, PF.pin, -1); hold(X, young, "wreath", S.wreath, 10, 9);
      await $(C.wait(1100));
      propDrop(young, "wreath"); hold(X, young, "pinned", S.pinned, 9, 9);
      await $(C.move(view, [{ transform: tr, opacity: 1 }, { transform: tr, opacity: 0 }], 800));
      view.remove();
      C.pose(young, PF.stand, -1);
      await $(C.wait(700));
      C.pose(priest, PF.nod, 1);
      await $(C.wait(700));
      await walkTo(C, priest, priest.x - far, y, 30);
      await $(fadeEl(C, priest.el, 1, 0));
      await $(C.wait(900));
      await Promise.all(men.slice(1).map(async ([a]) => { await walkTo(C, a, a.x + far, y, 30); await $(fadeEl(C, a.el, 1, 0)); }));
    } finally { view.remove(); }
  });
}
// The couple and the lads: how far behind the young man each walks.
const train = (lads) => [["groom", 0], ["bride", 30], ...[-36, -62, -100, -126].slice(0, lads).map((o) => ["lad", o])];
async function walkScene(X) {
  const { run, S, P } = X, c = cardFor(run, SQUARE_W, 56);
  if (c && c.room >= TOWN_H) { roadDecor(run, X, { cards: [c] }, "paving"); townDecor(run, X, c, "town-walk", true, keepFor(run, X, ["walk"])); }
  return castPass(run, { legs: c ? [cardLeg(c, 1, 2)] : null }, async (C) => {
    const y = ground(c), lo = c ? c.l + 10 : 0, hi = c ? c.r - 10 : innerWidth;
    const T = train(c && c.width >= 300 ? 4 : 2);
    const list = T.map(([kind, off]) => {
      const a = person(X, C, kind === "groom" ? "youngHold" : kind, kind);
      if (kind === "groom") hold(X, a, "pinned", S.pinned, 9, 9);
      return { a, off, kind };
    });
    const [groom, bride] = list, back = -Math.min(...T.map((t) => t[1])), v = 30;
    const vis = (x) => Math.min((x - lo) / 16, (hi - x) / 16);
    const go = (from, to) => {
      const secs = Math.abs(to - from) / v;
      return Promise.all(list.map(({ a, off }) => {
        C.pose(a, -1, 1);
        return moveBy(C, a, secs, y, (t) => { const x = from + off + v * t; return { x, o: vis(x) }; });
      }));
    };
    const start = lo, end = hi + back, mid = Math.round((lo + hi) / 2 - 14);
    list.forEach(({ a, off }) => { C.place(a, start + off, y, 1); });
    if (!P.stops) return go(start, end);
    await go(start, mid);
    if (C.halted) return;
    list.forEach(({ a }) => C.pose(a, PF.stand, 1));
    // the couple turns to each other
    const b = bride.a, sp = S[P.cape ? "brideTurnCape" : "brideTurn"];
    await $(C.wait(500));
    C.swap(b, sp);
    C.pose(b, PF.stand, -1);
    await $(C.wait(2200));
    C.swap(b, S[P.cape ? "brideCape" : "bride"]);
    C.pose(b, PF.stand, 1);
    await $(C.wait(500));
    await go(mid, end);
  });
}

// ---- dusk and night: the window
async function windowScene(X) {
  const { run, S, P } = X, had = firstBox(X.W.decor.window), c = had ? had.card : cardFor(run, 170, 84) || cardFor(run, 170, 56);
  if (c && c.room >= S.lamphouse.h) windowDecor(run, X, c);
  return castPass(run, { legs: c ? [cardLeg(c, 1, 2)] : null }, async (C) => {
    const y = ground(c);
    let el = null;
    const box = c && firstBox(X.W.decor.window);
    let hx = box ? box.x : c ? (c.l + c.r) / 2 - 36 : innerWidth / 2 - 36;
    if (!box) { // the window stands at the bottom of the screen
      el = frameEl(S.lamphouse, P.snow ? 1 : 0, 0, 0, { attrs: "data-window" });
      el.style.transform = `translate(${Math.round(hx)}px,${Math.round(y - S.lamphouse.h + 2)}px)`;
      el.style.opacity = "0"; el.style.zIndex = 1;
      el.dataset[c ? "sfTied" : "sfFixed"] = "";
      run.stage.appendChild(el);
    }
    try {
      if (el) { const tr = el.style.transform; await $(C.move(el, [{ transform: tr, opacity: 0 }, { transform: tr, opacity: 1 }], 900)); }
      await $(C.wait(1500));
      const a = person(X, C, "youngBare", "groom");
      const stop = hx + 36, from = Math.max(c ? c.l + 10 : 10, stop - 90), to = Math.min(c ? c.r - 10 : innerWidth - 10, stop + 110);
      const hat = (x, yy) => hold(X, a, "hat", S.hat, x, yy);
      show(C, a, from, y, 1);
      hat(8, 1);
      await $(fadeEl(C, a.el, 0, 1));
      await walkTo(C, a, stop, y, 26, PF.stand, 1);
      await $(C.wait(600));
      C.pose(a, PF.hat, 1); hat(10, 2);
      await $(C.wait(600));
      C.pose(a, PF.give, 1); hat(13, 8);
      await $(C.wait(300));
      C.pose(a, PF.up, 1); hat(12, 12);
      await $(C.wait(3600));
      C.pose(a, PF.give, 1); hat(13, 8);
      await $(C.wait(300));
      C.pose(a, PF.hat, 1); hat(10, 2);
      await $(C.wait(500));
      C.pose(a, PF.stand, 1); hat(8, 1);
      await $(C.wait(600));
      await walkTo(C, a, to, y, 26);
      await $(fadeEl(C, a.el, 1, 0));
    } finally { if (el) el.remove(); }
  });
}

// ---- one sequence
const SCENE_FN = {
  doze: dozeScene, deck: deckScene, ready: readyScene, ride: (X) => rideScene(X, false), back: (X) => rideScene(X, true),
  wreath: wreathScene, walk: walkScene, window: windowScene,
};
async function play(run, ctx) {
  const D = diaryOf(run, "pfrDate", {});
  const P = plan(ctx, D.st), S = sprites(), W = run.pfr || (run.pfr = { decor: {} });
  const X = { run, S, P, W, D, look: LOOKS.of(ctx) };
  W.scene = P.opener || P.scene;
  if (!(await run.settle(1500))) return;
  await SCENE_FN[W.scene](X);
  if (W.scene !== "doze") await run.sleep(900);
}

defineSeason({
  id: "pfingstritt-de",
  name: "Pfingstritt",
  aka: ["Kötztinger Pfingstritt", "Pfingsthochzeit"],
  since: "0.3.4",
  version: 2,
  cultures: ["germany"],
  region: ["Bavaria"],
  date: DATE.westernEaster(50), // Whit Monday
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the cross-bearer", select: '[data-sf-actor="cross-bearer"]' },
  },
  internals: { plan, sceneOf, SCENES, PF, HF, RD, file, speedOf, train, personFrame, PEOPLE, horseRows },
});
} // end of the show's own code
}
