// Skyfolk 0.3.5, show file "strao-nl": built from src/seasons/strao-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "strao-nl";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, actorAt, blank, blankFirst, breath, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, grid, lazyArt, line, nod, out, pen, puff, px, rise, safe, snowTop, windOf } = K;
{ // the show's own code
// strao-nl: Straô, the second Saturday of February on Schouwen (three heavy horses with greenery in their manes judged by two villagers in the morning, ridden into the surf around midday, led home behind the band and given flat spice cakes in the afternoon)
//
// The ride of Renesse, one day told by the sun:
//   morning     `judging` once (the record): the horses in a row, each rider
//               at the head with a hand on the bridle; two judges walk along,
//               one looks at the legs, one writes. Then `ready`: the riders
//               mounted, the copper horn blown, the troop walks off.
//   after noon  `surf`: into the sea, the foam round the hooves, one hoof
//               lifted, the horn, the others pat their horses; out again.
//   afternoon   `surf` if the record has none, then `home` (band ahead) and
//               `cakes` in turn.
// No umbrellas: capes. The riders stay in the saddle in the water. The dress,
// the horses' colours and the greenery's form are the show's own; the washing
// is not a blessing and no clergy is drawn. With no card of 200 px the riders
// go along the bottom of the screen.

// ---- art
const ST_PAL = {
  ...PAL,
  J: "#31353f", S: "#4a505e", t: "#45424a", H: "#26262c", W: "#f4f2ea", C: "#7d6a55", // dress, saddle cloth
  c: "#a5662f", q: "#d8a15a", z: "#4f2c12", // a spice cake
  w: "#cfdef2", v: "#6d85ad", // snow lying on a horse and its shaded edge
  O: "#d9772f", Q: "#f6ab62", // copper
  Y: "#d8b648", // the band's brass
  E: "#86b95a", e: "#3f7a3a", // greenery
  A: "#a99470", B: "#917d5c", // wet sand
  G: "#6f9286", M: "#5e8076", // the sea
};
const A = (frames, o = {}) => ({ frames, pal: ST_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });

// The horse (28 × 20 under 6 rows for a rider, facing right). X coat, F the
// thick hair over the hooves. Frames: 0–3 walk (1 and 3 stand), 4 a front
// hoof lifted, 5 and 6 the head shaken.
const HW = 28, HDY = 6, HH = HDY + 20;
const HEAD_ROWS = [
  "......................X.X...",
  ".....................XXXX...",
  "....................XXXXXX..",
  "...................XXXXXkX..",
  "..................XXXXXXXXX.",
  ".................XXXXXXXXXXX",
  "................XXXXXXX.XXFF",
];
const BODY_ROWS = [
  "....XXXXXXXXXXXXXXXXXX......",
  "...XXXXXXXXXXXXXXXXXXX......",
  "..XXXXXXXXXXXXXXXXXXXXX.....",
  "..XXXXXXXXXXXXXXXXXXXXX.....",
  "..XXXXXXXXXXXXXXXXXXXX......",
  "...XXXXXXXXXXXXXXXXXXX......",
];
const HLEGS = {
  stand: ["...XXXXXX......XXXXXX.......", "....XX.XX......XX.XX........", "....XX.XX......XX.XX........", "....XX.XX......XX.XX........", "....XX.XX......XX.XX........", "...FFF.FFF....FFF.FFF.......", "...kkk.kkk....kkk.kkk......."],
  a: ["...XXXXXX......XXXXXX.......", "...XX..XX.....XX...XX.......", "...XX..XX.....XX...XX.......", "..XX....XX....XX....XX......", "..XX....XX...XX......XX.....", ".FFF...FFF...FFF....FFF.....", ".kkk...kkk...kkk....kkk....."],
  b: ["...XXXXXX......XXXXXX.......", ".....XXXX........XXXX.......", ".....XXXX........XXXX.......", ".....XXXX........XXXX.......", ".....XXXX........XXXX.......", "....FFFFFF......FFFFFF......", "....kkkkkk......kkkkkk......"],
  lift: ["...XXXXXX......XXXXXXXXX....", "....XX.XX......XX....XX.....", "....XX.XX......XX....FFF....", "....XX.XX......XX....kkk....", "....XX.XX......XX...........", "...FFF.FFF....FFF...........", "...kkk.kkk....kkk..........."],
};
const nudge = (rows, d) => rows.map((r) => (d > 0 ? ".".repeat(d) + r.slice(0, -d) : d < 0 ? r.slice(-d) + ".".repeat(-d) : r));
const horseRows = (head, legs, d = 0) => [...blank(HW, HDY), ...nudge(head, d), ...BODY_ROWS, ...legs];
const HORSE = [
  horseRows(HEAD_ROWS, HLEGS.a), horseRows(HEAD_ROWS, HLEGS.stand), horseRows(HEAD_ROWS, HLEGS.b), horseRows(HEAD_ROWS, HLEGS.stand),
  horseRows(HEAD_ROWS, HLEGS.lift), horseRows(HEAD_ROWS, HLEGS.stand, -2), horseRows(HEAD_ROWS, HLEGS.stand, 1),
];
const HF = { stand: 1, lift: 4, shake: 5, shook: 6 };
const COATS = { brown: { X: "#8a5230", F: "#d9b98f", m: "#2e1c14" }, grey: { X: "#b4b7bc", F: "#f1efe9", m: "#62656c" }, black: { X: "#38322f", F: "#776a62", m: "#141111" } };
const headShift = (f) => (f === HF.shake ? -2 : f === HF.shook ? 1 : 0);
// An overlay on the horse's outlined grid: draw(P, f), x and y in the grid's
// cells (y from the rider's top row).
const over = (draw) => HORSE.map((_, f) => { const g = grid(HW + 2, HH + 2); draw((x, y, ch) => px(g, x + 1, y + 1, ch), f, g); return out(g); });
const CREST = [[21, 7], [20, 8], [19, 9], [18, 10], [17, 11], [16, 12], [15, 13], [14, 13]];
// The mane and tail: calm, hang (wet), back / fwd (streaming with the wind).
const mane = (kind) => over((P, f) => {
  const d = headShift(f);
  CREST.forEach(([x0, y], i) => {
    const x = x0 + (y < 13 ? d : 0);
    P(x, y, "m"); P(x - 1, y, "m");
    if (kind === "calm") { if (i % 2) { P(x - 1, y + 1, "m"); P(x - d, y + 2, "m"); } }
    else if (kind === "hang") { P(x - 1, y + 1, "m"); P(x - 1, y + 2, "m"); if (i % 2) P(x - 1, y + 3, "m"); }
    else if (i % 2 === 0) { const s = kind === "back" ? -1 : 1; for (let k = 1; k <= 6; k++) P(x + s * (k + (s > 0 ? 0 : 1)), y - 1 - (k > 2 ? 1 : 0) - (k > 4 ? 1 : 0), "m"); }
  });
  const T = (x, y) => P(x, y + HDY, "m");
  if (kind === "back") { for (const y of [8, 10, 12]) for (let x = -1; x <= 3; x++) T(x, y - (x < 1 ? 1 : 0)); T(2, 9); T(2, 11); }
  else if (kind === "fwd") { for (let y = 8; y <= 11; y++) { T(2, y); T(3, y); } for (let k = 0; k < 5; k++) { T(3 + k, 12 + Math.floor(k / 2)); T(3 + k, 13 + Math.floor(k / 2)); } }
  else for (let y = 8; y <= (kind === "hang" ? 17 : 16); y++) { T(2, y); T(1, y); if (kind === "calm" && y > 11) T(0, y); }
});
// Sprigs of green with short ribbons, in the mane and the tail.
const trim = (kind) => over((P, f) => {
  const d = headShift(f);
  const knots = [[20 + d, 8, "r"], [17 + d, 11, "n"], [15, 13, "u"], [1, HDY + 10, "r"], [1, HDY + 14, "n"]];
  knots.forEach(([x, y, c], i) => {
    P(x, y - 1, "E"); P(x - 1, y, "e"); P(x, y, "e"); P(x + 1, y - 1, "e"); P(x - 1, y - 2, "E");
    const s = kind === "back" ? -1 : kind === "fwd" ? 1 : 0;
    const sw = kind === "calm" && headShift(f) ? -headShift(f) : 0;
    for (let k = 1; k <= (s ? 6 : 3); k++) {
      if (s) { P(x + s * k, y + (k > 2 ? 1 : 0) - (k > 4 ? 1 : 0), c); if (k > 2) P(x + s * k, y + 1 + (k > 2 ? 1 : 0) - (k > 4 ? 1 : 0), c); }
      else P(x + (kind === "hang" ? 0 : sw * (k > 1 ? 1 : 0) + (k === 3 && i % 2 ? 1 : 0)), y + k, c);
    }
  });
});
const SADDLE = over((P) => { for (let y = 13; y <= 16; y++) for (let x = 7; x <= 15; x++) P(x, y, y === 13 ? "a" : y === 16 ? "b" : "C"); });
const strap = (P, d) => { for (const [x, y] of [[23, 7], [23, 8], [24, 9], [24, 10], [25, 11], [25, 12]]) P(x + d, y, "z"); };
const BRIDLE = over((P, f) => strap(P, headShift(f)));
const REINS = over((P, f) => { strap(P, headShift(f)); for (let x = 17; x <= 26; x++) P(x + headShift(f) * (x > 22 ? 1 : 0), x < 21 ? 11 : 12, "a"); });
// (on top of the back and the crest, over the horse's own outline, with a
// shaded upper edge so that it shows on a white card)
const HSNOW = over((P, f) => {
  for (const [x0, x1] of [[3, 8], [15, 16]]) {
    for (let x = x0; x <= x1; x++) {
      const mid = x > x0 && x < x1;
      P(x, HDY + 5, mid ? "w" : "v"); if (mid && x % 3) P(x, HDY + 4, "v");
      P(x, HDY + 6, "w"); if (mid) P(x, HDY + 7, "w");
    }
    P(x0 - 1, HDY + 6, "v"); P(x1 + 1, HDY + 6, "v");
  }
  for (const [x, y] of [[21, HDY - 1], [20, HDY + 1], [19, HDY + 2], [18, HDY + 3]]) { P(x + headShift(f), y, "w"); P(x + headShift(f), y - 1, "v"); P(x + headShift(f) - 1, y, "v"); }
});

// A dark rim round what an overlay draws, as the outline of a painted figure.
const rim = (frames) => frames.map((rows) => rows.map((r, y) => [...r].map((c, x) => (c === "." && [rows[y - 1]?.[x], rows[y + 1]?.[x], r[x - 1], r[x + 1]].some((n) => n && n !== "." && n !== "o") ? "o" : c)).join("")));
// The wiping arm, its hand and forearm outlined against the face and the sky.
const raised = (frames) => { const r = rim(frames); return frames.map((rows, f) => rows.map((row, y) => (y <= 9 ? r[f][y] : row))); };
// A rider in the saddle. who: lead (cap, the horn's cord), woman (white cap
// tied under the chin), man (cap). wear: dry, cape, hot.
const DRESS = { dry: {}, cape: { J: "#3d4a45", S: "#53645c", H: "#2b3632" }, hot: { J: "#efede4", S: "#d9d6ca" } };
const seat = (who, wear) => over((P) => {
  const row = (x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) P(x, y, ch); };
  for (let y = 4; y <= 6; y++) row(11, 13, y, "s");
  row(11, 12, 7, "s"); P(13, 5, "k"); P(10, 4, "a"); P(10, 5, "a");
  row(10, 13, 7, "J"); for (let y = 8; y <= 13; y++) row(9, 13, y, "J");
  if (wear === "cape") {
    for (let y = 9; y <= 15; y++) row(y > 11 ? 6 : 8, 14, y, "J");
    row(10, 13, 1, "H"); row(9, 14, 2, "H"); row(9, 14, 3, "H"); for (let y = 4; y <= 8; y++) row(9, 10, y, "H"); row(10, 12, 8, "H");
  } else if (who === "woman") {
    row(10, 13, 2, "W"); row(9, 14, 3, "W"); for (let y = 4; y <= 6; y++) P(10, y, "W"); P(9, 4, "W"); P(9, 5, "W"); P(10, 7, "W"); P(11, 7, "W"); P(9, 8, "W");
  } else { row(10, 13, 2, "H"); row(10, 14, 3, "H"); }
  if (who === "lead") for (let k = 0; k < 5; k++) P(9 + k, 8 + k, "a");
  // the far arm keeps the reins
  for (let k = 0; k <= 4; k++) P(12 + k, k < 2 ? 9 : k < 4 ? 10 : 11, "S");
  P(16, 11, "s"); P(17, 11, "s");
  // the near leg down the flank
  for (let y = 13; y <= 14; y++) row(10, 15, y, "t");
  for (let y = 15; y <= 18; y++) row(13, 15, y, "t");
  row(13, 16, 19, "k");
});
// The near arm. rest (on the thigh; the lead rider's horn hangs at his side),
// lift (the horn on its way), blow, pat / pat2 (the horse's neck), wipe.
// the horn hanging on its cord at the hip
const HANGS = [[8, 12, "Q"], [8, 13], [8, 14], [9, 15], [10, 15], [11, 14], [11, 13, "Q"], [12, 12, "Q"], [12, 13], [12, 14, "Q"], [9, 14]];
const armOf = (who, wear, pose) => over((P) => {
  const seg = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); P(x, y, "S"); P(x + 1, y, "S"); } };
  const hand = (x, y) => { P(x, y, "s"); P(x + 1, y, "s"); P(x, y + 1, "s"); P(x + 1, y + 1, "s"); };
  const horn = (pts) => pts.forEach(([x, y, c]) => P(x, y, c || "O"));
  if (pose === "rest") {
    seg(10, 9, 10, 12); hand(11, 12);
    if (who === "lead") horn(HANGS);
  } else if (pose === "lift") {
    seg(10, 9, 13, 11); hand(14, 10);
    if (who === "lead") horn([[13, 8, "Q"], [13, 9], [14, 9], [15, 9], [16, 9], [17, 9], [18, 8], [19, 7], [19, 6, "Q"], [20, 6, "Q"], [21, 6, "Q"], [19, 8], [20, 7], [14, 12], [15, 12]]);
  } else if (pose === "blow") {
    seg(10, 10, 14, 9); hand(16, 7);
    horn([[14, 6, "Q"], [15, 6], [16, 6], [17, 6], [18, 6], [19, 5], [20, 4], [16, 7], [17, 7], [18, 7], [19, 6], [20, 5], [20, 2, "Q"], [20, 3], [21, 3], [21, 1, "Q"], [21, 2], [22, 2, "Q"], [22, 3, "Q"], [21, 4, "Q"]]);
  } else if (pose === "wipe" || pose === "wipe2") {
    const x = pose === "wipe" ? 14 : 12;
    seg(10, 9, 16, 8); seg(16, 8, x + 1, 5); hand(x, 3);
  } else { const y = pose === "pat" ? 12 : 10; seg(11, 9, 18, y - 1); hand(19, y - 1); if (who === "lead") horn(HANGS); }
});

// A person on foot (14 × 22, the figure 18 tall from row 4; facing right).
// Frames: 0–3 walk, 4 stand, 5 a hand up to a bridle, 6 the same with the
// other hand reaching back, 7 … with that hand at the mouth, 8 bent forward,
// 9 a hand held out, 10 the hat lifted, 11 12 waving, 13 wiping the brow.
// 7 (turned from the horse, the bridle hand behind): the free hand at the
// mouth; 14 the same with that hand lowered.
const PF = { stand: 4, hold: 5, reach: 6, eat: 7, bend: 8, give: 9, hat: 10, wave: 11, wave2: 12, wipe: 13, keep: 14 };
// where a cake lies in each pose: on the hand, not over the mouth
const HANDS = { reach: [1, 9.8], eat: [11, 8.5], give: [12, 8], keep: [11, 11.5] };
const WHO = {
  lead: { hat: "cap", coat: {}, horn: true },
  woman: { hat: "white", coat: {} },
  man: { hat: "cap", coat: {} },
  judge: { hat: "brim", coat: { J: "#66503d", S: "#80664e", H: "#3b2c20" }, coat_: true },
  scribe: { hat: "brim", coat: { J: "#4c5a66", S: "#64747f", H: "#2a333b" }, book: true, coat_: true },
  drum: { hat: "cap", coat: { J: "#283450", S: "#3c4b6e", H: "#1c2438" }, drum: true },
  horn1: { hat: "cap", coat: { J: "#283450", S: "#3c4b6e", H: "#1c2438" }, horn2: true },
  horn2: { hat: "cap", coat: { J: "#33333b", S: "#4a4a55", H: "#202028" }, horn2: true },
  server: { hat: "hair", coat: { J: "#7a3f4a", S: "#94545f", H: "#4a2630" }, coat_: true, plate: true },
  child: { hat: "wool", coat: { J: "#3f6f5c", S: "#568a74", H: "#b8473a" }, small: true, coat_: true },
};
function personRows(o, wear, f) {
  const g = grid(14, 22), [P, H, V] = pen(g);
  const small = o.small, top = small ? 9 : 4; // the hat's row
  const bend = f === 8, dx = bend ? 3 : 0, dy = bend ? 3 : 0;
  const neck = top + 6, hip = small ? 19 : 17;
  // legs
  const step = f === 0 || f === 2 ? 1 : 0;
  for (let y = hip; y < 22; y++) {
    const s = step ? Math.min(2, Math.ceil((y - hip + 1) / 2)) : 0, c = y === 21 ? "k" : "t";
    H(5 - s, 6 - s, y, c); H(8 + s, 9 + s, y, c);
  }
  // the coat (a cape flares wider and longer)
  const long = wear === "cape" || (o.coat_ && wear !== "hot") ? (small ? 0 : 1) : 0;
  for (let y = neck + dy; y < hip + long; y++) {
    const lean = bend ? Math.max(0, Math.round((hip - y) / 2)) : 0, flare = wear === "cape" && y > neck + 2 ? 1 : 0;
    H(4 + lean - flare, 9 + lean + flare, y, "J");
  }
  // the head
  const hx = dx, hy = dy;
  for (let y = top + 2; y <= top + 5; y++) H(6 + hx, 8 + hx, y + hy, "s");
  P(8 + hx, top + 3 + hy, "k"); V(5 + hx, top + 2 + hy, top + 3 + hy, "a");
  const hat = (up) => {
    const y = top + hy - up;
    if (o.hat === "brim") { H(6 + hx, 8 + hx, y - 1, "H"); H(6 + hx, 8 + hx, y, "H"); H(4 + hx, 10 + hx, y + 1, "H"); }
    else if (o.hat === "cap") { H(5 + hx, 8 + hx, y, "H"); H(5 + hx, 9 + hx, y + 1, "H"); }
    else if (o.hat === "white") { H(5 + hx, 8 + hx, y, "W"); H(4 + hx, 9 + hx, y + 1, "W"); V(5 + hx, y + 2, y + 5, "W"); V(4 + hx, y + 2, y + 3, "W"); H(6 + hx, 7 + hx, y + 6, "W"); }
    else if (o.hat === "wool") { H(6 + hx, 7 + hx, y - 1, "n"); H(5 + hx, 8 + hx, y, "H"); H(5 + hx, 8 + hx, y + 1, "H"); }
    else { H(5 + hx, 8 + hx, y, "a"); H(4 + hx, 8 + hx, y + 1, "a"); V(4 + hx, y + 2, y + 5, "a"); P(5 + hx, y + 4, "a"); }
  };
  if (wear === "cape") {
    H(5 + hx, 8 + hx, top + hy - 1, "J"); H(4 + hx, 9 + hx, top + hy, "J"); H(4 + hx, 9 + hx, top + 1 + hy, "J");
    for (let y = top + 2; y <= top + 6; y++) H(4 + hx, 5 + hx, y + hy, "J");
    H(5 + hx, 7 + hx, top + 6 + hy, "J");
  } else hat(f === 10 ? 3 : 0);
  // arms: a sleeve from the shoulder to a hand
  const sh = [6 + (bend ? 2 : 0), neck + 1 + dy];
  const arm = (x, y) => { line(g, sh[0], sh[1], x, y, "S"); line(g, sh[0] + 1, sh[1], x + 1, y, "S"); H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s"); };
  const low = hip - 2 + (small ? 0 : 0);
  const front = (x, y) => arm(x, y);
  if (o.drum) {
    // the drum before the belly, a stick in each hand
    // a round drum, its skin to the front, a brown hoop round it
    [[9, 12], [8, 13], [8, 13], [8, 13], [8, 13], [9, 12]].forEach(([a, b], i) => { H(a, b, 13 + i, "b"); if (i > 0 && i < 5) H(a + 1, b - 1, 13 + i, "n"); });
    const hit = f % 2 === 0;
    line(g, 10, hit ? 9 : 10, 12, hit ? 12 : 11, "a"); front(9, hit ? 9 : 10);
    line(g, 8, 11, 10, 12, "a"); P(7, 11, "s"); P(7, 12, "s");
  } else if (o.horn2) {
    for (const [x, y] of [[9, 9], [10, 9], [11, 9], [12, 9], [13, 8], [13, 9], [13, 10], [10, 11], [11, 11], [12, 10], [9, 10], [13, 7], [13, 11]]) P(x, y, "Y");
    front(10, 11); H(11, 12, 12, "s");
  } else if (o.plate) {
    H(7, 13, 15, "n"); H(8, 12, 16, "g");
    line(g, sh[0], sh[1], 7, 15, "S"); P(8, 16, "s"); P(9, 16, "s");
    if (f === 9) front(11, 9);
    else if (f === 10) front(9, 9);
    else front(5, low);
  } else {
    // the far arm's thing: the notebook, always
    const book = () => { for (let y = 12; y <= 14; y++) H(10, 12, y, "n"); P(10, 13, "g"); line(g, sh[0], sh[1], 9, 14, "S"); H(10, 11, 15, "s"); };
    if (o.book) book();
    if (f === 5 || f === 6) {
      line(g, 7, neck + 1, 11, 9, "S"); line(g, 7, neck + 2, 11, 10, "S"); H(12, 13, 9, "s"); H(12, 13, 10, "s");
      if (f === 6) { line(g, 5, neck + 1, 1, 11, "S"); H(0, 1, 11, "s"); H(0, 1, 12, "s"); }
      else arm(4, low);
    } else if (f === 7 || f === 14) {
      line(g, 5, neck + 1, 1, 10, "S"); line(g, 5, neck + 2, 1, 11, "S"); H(0, 1, 9, "s"); H(0, 1, 10, "s");
      if (f === 7) { line(g, 7, neck + 2, 9, 13, "S"); line(g, 9, 13, 10, 11, "S"); line(g, 10, 13, 11, 11, "S"); H(10, 11, 10, "s"); H(10, 11, 11, "s"); }
      else front(10, 13);
    } else if (f === 8) arm(11, hip - 1);
    else if (f === 10) front(o.hat === "brim" && wear !== "cape" ? 9 : 10, top - (wear === "cape" ? -2 : 1));
    else if (f === 11) front(11, small ? top - 1 : top + 1);
    else if (f === 12) front(12, small ? top + 1 : top + 3);
    else if (f === 13) front(9, top + (small ? 5 : 2));
    else if (f === 9) front(11, small ? 15 : 9);
    else if (o.book) { front(8, 12); line(g, 9, 11, 11, f % 2 ? 9 : 10, "y"); }
    else front(step ? 8 : 5, low);
    if (o.horn) for (const [x, y] of [[3, 13], [3, 14], [3, 15], [4, 16], [5, 16], [6, 15], [6, 14]]) P(x, y, "O");
    if (o.horn) { line(g, 4, neck, 3, 12, "a"); P(7, 13, "Q"); P(6, 13, "Q"); }
  }
  return out(g);
}
const PFRAMES = Array.from({ length: 15 }, (_, f) => f);
const WEARS = ["dry", "cape", "hot"];
const personSheet = (who, wear) => PFRAMES.map((f) => personRows(WHO[who], wear, f));
const dressed = (who, wear) => ({ ...ST_PAL, ...WHO[who].coat, ...(wear === "cape" ? DRESS.cape : wear === "hot" ? DRESS.hot : {}) });

// The strip of sea: behind the horses wet sand and water, before their hooves
// water with two lines of foam that slide in and back (8 frames).
const TW = 32, SLIDE = [0, 1, 2, 3, 3, 2, 1, 0];
const tile = (h, draw) => { const g = grid(TW, h); draw(g); return out(g); };
const BACK_TILE = [false, true].map((snow) => tile(9, (g) => {
  for (let x = 0; x < TW; x++) {
    for (let y = 0; y < 4; y++) px(g, x, y, (x * 5 + y * 3) % 13 === 0 ? "B" : "A");
    if (snow) px(g, x, 2, x % 5 ? "n" : "g");
    for (let y = 4; y < 9; y++) px(g, x, y, y === 4 ? ((x + 3) % 8 < 3 ? "g" : "M") : "G");
  }
}));
const front = (h, more) => SLIDE.map((s, f) => tile(h, (g) => {
  for (let x = 0; x < TW; x++) {
    const w = (x + f * 2) % 16, crest = w < 4 ? 0 : w < 8 ? 1 : w < 12 ? 2 : 1;
    const top = Math.max(0, (s > 1 ? 0 : 1) + (crest > 1 ? 1 : 0));
    for (let y = top; y < h; y++) px(g, x, y, (x + y * 3) % 11 === 0 ? "M" : "G");
    if ((x + s * 3) % 16 < 11) px(g, x, top, "n");
    const low = h - 2 - (s > 1 ? 1 : 0) + ((x + 8 + f * 2) % 16 < 8 ? 0 : -1);
    if ((x + 16 - s * 2) % 16 < 9) px(g, x, Math.max(top + 1, low), "n");
    if (more && (x + f * 3) % 8 < 3) px(g, x, Math.min(h - 1, top + 2), "n");
  }
}));

const CAKE = [["cqcqc", "zzzzz"]]; // a flat spice cake
// sound: a horn's marks (arcs), wide and soft in fog
const ARCS = [["y...y..", ".y...y.", ".y...y.", ".y...y.", "y...y.."]];
const WIDE_ARCS = [["CC........CC....", "..CC........CC..", "...CC........CC.", "...CC........CC.", "...CC........CC.", "...CC........CC.", "..CC........CC..", "CC........CC...."]];
const NOTE = [["..nn.", "..n.n", "..n..", "nnn..", "nnn.."]];

const ART = {
  ...Object.fromEntries(Object.entries(COATS).flatMap(([c, pal]) => [
    [`horse_${c}`, A(HORSE, { pal: { ...ST_PAL, ...pal } })],
    ...["calm", "hang", "back", "fwd"].map((k) => [`mane_${c}_${k}`, A(mane(k), { pal: { ...ST_PAL, ...pal }, ring: false })]),
  ])),
  ...Object.fromEntries(["calm", "hang", "back", "fwd"].map((k) => [`trim_${k}`, strip(trim(k))])),
  saddle: strip(SADDLE), bridle: strip(BRIDLE), reins: strip(REINS), hsnow: strip(HSNOW),
  ...Object.fromEntries(["lead", "woman", "man"].flatMap((who) => WEARS.flatMap((w) => [
    [`seat_${who}_${w}`, A(rim(seat(who, w)), { pal: { ...ST_PAL, ...DRESS[w] }, ring: false })],
    ...["rest", "lift", "blow", "pat", "pat2", "wipe", "wipe2"].map((p) => [`arm_${who}_${w}_${p}`, A(p.startsWith("wipe") ? raised(armOf(who, w, p)) : armOf(who, w, p), { pal: { ...ST_PAL, ...DRESS[w] }, ring: false })]),
  ]))),
  riderSnow: strip(over((P) => { for (let x = 10; x <= 13; x++) P(x, 2, "n"); P(10, 3, "g"); P(9, 8, "n"); P(10, 8, "n"); P(9, 9, "g"); })),
  ...Object.fromEntries(Object.keys(WHO).flatMap((who) => [
    ...WEARS.map((w) => [`${who}_${w}`, A(personSheet(who, w), { pal: dressed(who, w) })]),
    [`${who}_snow`, strip(snowTop(personSheet(who, "dry"), { rel: true, maxRow: 2 }))],
    [`${who}_capesnow`, strip(snowTop(personSheet(who, "cape"), { rel: true, maxRow: 2 }))],
  ])),
  sandback: A(BACK_TILE, { ring: false }), surf: A(front(4, false), { ring: false }), surfmore: A(front(4, true), { ring: false }), surfhigh: A(front(6, true), { ring: false }),
  cake: A(CAKE, { ring: false }), bite: A([["..cqc", "...zz"]], { ring: false }),
  arcs: A(ARCS), widearcs: A(WIDE_ARCS, { ring: false }), note: A(NOTE),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
const SCENES = Object.freeze(["judging", "ready", "surf", "home", "cakes"]);
// What plays now. st: the date's record (judging, surf, turn).
function plan(ctx, st = {}) {
  const fam = ctx.family, band = ctx.band;
  const storm = fam === "storm" || fam === "exceptional", wet = storm || fam === "rain", snow = fam === "snow";
  const hot = band === "hot" && !wet && !snow;
  let scene;
  if (ctx.phase !== "afternoon" && ctx.phase !== "dusk") scene = st.judging ? "ready" : "judging";
  else if (ctx.noon || !st.surf) scene = "surf";
  else scene = (st.turn | 0) % 2 ? "cakes" : "home";
  const wind = windOf(ctx);
  return {
    scene, storm, wet, snow, hot, wear: wet ? "cape" : hot ? "hot" : "dry",
    fog: fam === "fog", breath: band === "freezing",
    mane: wet ? "hang" : wind >= 2 ? "wind" : "calm", pace: storm ? 1.5 : 1, horn: !storm,
    surf: storm ? "surfhigh" : wind >= 2 ? "surfmore" : "surf",
  };
}
// The scenes of this part of the day; with the date's record, the one now.
function sceneOf(ctx, st) {
  if (st) return plan(ctx, st).scene;
  if (ctx.phase !== "afternoon" && ctx.phase !== "dusk") return ["judging", "ready"];
  return ctx.noon ? ["surf"] : ["surf", "home", "cakes"];
}
const ORDER = [["lead", "brown"], ["woman", "grey"], ["man", "black"]];
// The row on a card w px wide: how many horses (lead rider first, the
// rightmost) and their middles from the card's left edge; null: no row.
function rowOf(w) {
  if (w < 200) return null;
  const n = w >= 260 ? 3 : 2, pitch = Math.min(108, Math.floor((w - 88) / (n - 1)));
  const x0 = Math.round((w - (n - 1) * pitch) / 2) - 9;
  return { n, pitch, xs: Array.from({ length: n }, (_, i) => Math.max(32, x0) + (n - 1 - i) * pitch) };
}
// px a second: a walk, and a long way never takes much over half a minute
const speedOf = (dist, pace = 1) => Math.max(42, dist / 32) * pace;
const PITCH = 120; // one length between horses, one behind another

// ---- on stage
const ground = (c) => (c ? c.top - (c.cap ? 2 : 0) : innerHeight - 1);
// The card of the ride: the widest row's card with room for a man on horseback.
function cardFor(run) {
  const all = DECOR.forPass(run.owner).filter((c) => c.room >= 56);
  for (const min of [260, 200]) {
    const fit = all.filter((c) => c.width >= min);
    if (fit.length) return blankFirst(byTop(fit), { w: 260, up: 52 })[0];
  }
  return null;
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));
// Where an actor shows on the stretch [l, r]: faded at its ends.
const shownAt = (x, l, r) => clamp01((x - l + 6) / 30) * clamp01((r + 6 - x) / 30);
function go(C, a, x, secs, edge) {
  const from = a.x, n = Math.max(2, Math.ceil(secs * 5)), kf = [];
  for (let k = 0; k <= n; k++) {
    const q = from + ((x - from) * k) / n;
    kf.push({ ...C.at(a, q, a.y), opacity: edge ? Math.round(shownAt(q, edge.l, edge.r) * 100) / 100 : 1, offset: k / n });
  }
  a.x = x;
  return C.move(a.el, kf, Math.max(1, secs * 1000));
}
const put = (C, a, x, y, d, f, o = 1) => { C.place(a, x, y, d); C.pose(a, f, d); a.el.style.opacity = String(o); };
// Where the middle of art cell (x, y) of a figure's unmirrored box is, for sp.
const pin = (sp, x, y) => [(x + 1) * 2 + 1 - Math.round(sp.w / 2), (y + 1) * 2 + 1 - Math.round(sp.h / 2)];
const lookOff = (a, look) => a.el.querySelectorAll(`[data-look="${look}"]:not([data-sf-leaving])`).forEach((e) => e.remove());
const lookOn = (X, a, look, sp, at) => { lookOff(a, look); return X.run.wear(a.el, sp, ...pin(sp, ...at), look); };
// Breath in the frost: two puffs in turn before a mouth at (x, y) of the box.
function mist(run, a, who, x, y, size) {
  for (let i = 0; i < 2; i++) {
    const p = document.createElement("div");
    p.dataset.breath = who;
    p.style.cssText = `position:absolute;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size - 2}px;border-radius:50%;background:#d9e5f5;opacity:0;box-shadow:0 0 0 1px rgba(90,115,155,.75)`;
    a.el.fl.appendChild(p);
    run.fx(p, [{ transform: "translate(0px,0px) scale(.7)", opacity: 0.5 }, { transform: "translate(4px,-1px) scale(1)", opacity: 1, offset: 0.35 }, { transform: "translate(10px,-4px) scale(1.5)", opacity: 0 }], { duration: 1500, delay: i * 750, iterations: Infinity });
  }
}
function person(X, C, who, name = who, z = 3) {
  const a = C.actor(X.S[`${who}_${X.P.wear}`], name, { cycle: 640 * (X.P.storm ? 0.7 : 1) });
  a.el.style.opacity = "0";
  a.el.style.zIndex = z;
  a.el.dataset.who = who;
  a.el.dataset.wear = X.P.wear;
  if (X.P.snow) C.wear(a, X.S[`${who}_${X.P.wear === "cape" ? "capesnow" : "snow"}`], "snow");
  if (X.P.breath) mist(X.run, a, "man", 2 * 10 + 6, 2 * (who === "child" ? 16 : 11) + 1, 7);
  return a;
}
const windKind = (X, d) => (X.P.mane === "wind" ? (d > 0 ? "back" : "fwd") : X.P.mane);
// the mane, the tail and the trimmings as the wind has them for facing d
function windblown(X, C, a, d) {
  const k = windKind(X, d);
  if (a.wind === k) return;
  a.wind = k;
  a.el.querySelectorAll('[data-look="mane"], [data-look="trim"]').forEach((e) => e.remove());
  const m = C.wear(a, X.S[`mane_${a.coat}_${k}`], "mane"), t = C.wear(a, X.S[`trim_${k}`], "trim");
  const s = a.el.querySelector('[data-look="saddle"]');
  if (s) s.before(m, t); // under the saddle and the man
}
// in fog a figure farther back has paler colours, on a solid body
const paler = (i) => `contrast(${1 - 0.22 * i}) brightness(${1 + 0.16 * i}) saturate(${1 - 0.2 * i})`;
const HEAVY = { name: "horse" }; // the actor the self-test looks for
// A horse, with its rider in the saddle when `rider`.
function horse(X, C, i, rider, d = 1) {
  const [who, coat] = ORDER[i], S = X.S;
  const a = C.actor(S[`horse_${coat}`], HEAVY.name, { cycle: 1100 / X.P.pace });
  a.el.style.opacity = "0";
  a.el.style.zIndex = 2;
  a.el.dataset.coat = coat;
  a.el.dataset.mane = X.P.mane;
  a.who = who; a.coat = coat; a.d = d;
  C.wear(a, S.saddle, "saddle");
  C.wear(a, S[rider ? "reins" : "bridle"], "bridle");
  if (X.P.snow) C.wear(a, S.hsnow, "hsnow");
  if (rider) {
    a.el.dataset.rider = who;
    a.el.dataset.wear = X.P.wear;
    C.wear(a, S[`seat_${who}_${X.P.wear}`], "man");
    C.wear(a, S[`arm_${who}_${X.P.wear}_rest`], "arm-rest");
    a.arm = "rest";
    if (X.P.snow) C.wear(a, S.riderSnow, "snow");
  }
  windblown(X, C, a, d);
  if (X.P.breath) { mist(X.run, a, "horse", 2 * 29, 2 * 13, 10); if (rider) mist(X.run, a, "man", 2 * 17, 2 * 7, 7); }
  // in fog the far end of the row is paler
  if (X.P.fog && i) a.el.fl.style.filter = paler(i);
  return a;
}
function arm(X, C, a, pose) {
  if (a.arm === pose) return;
  lookOff(a, `arm-${a.arm}`);
  a.arm = pose;
  C.wear(a, X.S[`arm_${a.who}_${X.P.wear}_${pose}`], `arm-${pose}`);
}
// marks rising from a point of the screen
function mark(X, sp, x, y, o) { rise(X.run, X.run.stage, sp, x, y, { clear: true, cls: "st-mark", ...o }); }
// The lead rider lifts the horn, blows and lowers it again.
async function blowHorn(X, C, a) {
  if (!X.P.horn) return $(C.wait(1500));
  arm(X, C, a, "lift");
  await $(C.wait(450));
  arm(X, C, a, "blow");
  const puffs = (v) => a.el.querySelectorAll('[data-breath="man"]').forEach((p) => { p.style.display = v; });
  puffs("none");
  const sp = X.P.fog ? X.S.widearcs : X.S.arcs;
  for (let i = 0; i < 4; i++) {
    await $(C.wait(550));
    mark(X, sp, (actorAt(a.el) || a).x + a.d * (30 + (X.P.fog ? 14 : 8)), a.y - 40, { dx: a.d * (X.P.fog ? 34 : 18), up: 10, ms: X.P.fog ? 2200 : 1400, op: X.P.fog ? 0.8 : 1 });
  }
  await $(C.wait(900));
  arm(X, C, a, "lift");
  await $(C.wait(400));
  arm(X, C, a, "rest");
  puffs("");
}
// A strip of sea from l to r, its foot at y: sand and water behind, foam
// before the hooves.
function sea(X, C, l, r, y) {
  const S = X.S, P = X.P;
  const lay = (sp, name, z, dy, loop) => {
    for (let x = l, i = 0; x < r; x += sp.w, i++) {
      const a = C.actor(sp, name);
      a.el.style.zIndex = z;
      put(C, a, x + sp.w / 2, y + dy, 1, P.snow && name === "sea" ? 1 : 0);
      if (x + sp.w > r) a.el.style.clipPath = `inset(0 ${x + sp.w - r}px 0 0)`;
      a.el.dataset.sea = name === "surf" ? X.P.surf : "back";
      if (loop) C.cycle(a, 0, 8, P.storm ? 2400 : 3600);
    }
  };
  lay(S.sandback, "sea", 0, 2);
  lay(S[P.surf], "surf", 4, P.storm ? 4 : 2, true); // the storm's: to the middle of the lower leg
}
// Every so often now and then: the hot day's wiping of the brow.
async function wipe(X, C, a, after) {
  await $(C.wait(after));
  if (!X.P.hot) return;
  for (let i = 0; i < 6; i++) { arm(X, C, a, i % 2 ? "wipe2" : "wipe"); await $(C.wait(380)); }
  arm(X, C, a, "rest");
}

// ---- the scenes on a card
// The morning's row: the riders at their horses' heads and two judges.
async function judging(X, C, c, row) {
  const y = ground(c), edge = { l: c.l, r: c.r };
  const H = row.xs.map((dx, i) => {
    const h = horse(X, C, i, false);
    put(C, h, c.l + dx, y, 1, HF.stand);
    const m = person(X, C, ORDER[i][0], "rider");
    put(C, m, c.l + dx + 38, y, -1, PF.hold);
    if (X.P.fog && i) m.el.fl.style.filter = paler(i);
    return { h, m, x: c.l + dx };
  }).reverse(); // left to right
  const judge = person(X, C, "judge", "judge", 6), scribe = person(X, C, "scribe", "judge", 6), J = [scribe, judge];
  const fy = y + 4, v = 46 * X.P.pace;
  put(C, scribe, c.l - 20, fy, 1, PF.stand, 0);
  put(C, judge, c.l + 6, fy, 1, PF.stand, 0);
  const walk = async (to, f) => {
    J.forEach((a, k) => C.pose(a, -1, to[k] < a.x ? -1 : 1));
    await $(Promise.all(J.map((a, k) => go(C, a, to[k], Math.max(0.3, Math.abs(to[k] - a.x) / v), edge))));
    J.forEach((a, k) => C.pose(a, f[k], 1));
  };
  if (X.P.hot) safe(async () => { await $(C.wait(7000)); C.pose(H[0].m, PF.wipe, -1); await $(C.wait(1600)); C.pose(H[0].m, PF.hold, -1); });
  await $(C.wait(1200));
  for (let k = 0; k < H.length; k++) {
    await walk([H[k].x - 34, H[k].x - 6], [PF.stand, PF.bend]);
    if (k === 1) safe(async () => {
      for (let i = 0; i < 4; i++) {
        C.pose(H[k].h, HF.shake, 1); await $(C.wait(220));
        C.pose(H[k].h, HF.shook, 1); await $(C.wait(220));
      }
      C.pose(H[k].h, HF.stand, 1);
    });
    for (let i = 0; i < 6; i++) { C.pose(scribe, i % 2 ? PF.stand : 1, 1); await $(C.wait(400)); }
  }
  // they nod to each other, lift their hats and walk off
  const last = H[H.length - 1].x;
  await walk([last - 34, last + 4], [PF.stand, PF.stand]);
  C.pose(judge, PF.stand, -1);
  for (let i = 0; i < 2; i++) { nod(X.run, scribe.el.fl); nod(X.run, judge.el.fl); await $(C.wait(600)); }
  C.pose(scribe, PF.hat, 1); C.pose(judge, PF.hat, -1);
  await $(C.wait(1400));
  C.pose(scribe, PF.stand, 1); C.pose(judge, PF.stand, -1);
  await walk([c.r + 30, c.r + 64], [PF.stand, PF.stand]);
  await $(C.wait(500));
}
async function ready(X, C, c, row) {
  const y = ground(c), H = row.xs.map((dx, i) => { const h = horse(X, C, i, true); put(C, h, c.l + dx, y, 1, HF.stand); return h; });
  await $(C.wait(1500));
  safe(() => wipe(X, C, H[H.length - 1], 500));
  await blowHorn(X, C, H[0]);
  await $(C.wait(700));
  // off at the card's edge, one behind another, keeping their places
  const dist = c.r + 40 - H[H.length - 1].x, secs = dist / speedOf(dist, X.P.pace);
  H.forEach((h) => C.pose(h, -1, 1));
  await $(Promise.all(H.map((h) => go(C, h, h.x + dist, secs, { l: c.l - 60, r: c.r }))));
}
async function surf(X, C, c, row) {
  const y = ground(c), edge = { l: c.l, r: c.r };
  sea(X, C, c.l, c.r, y);
  const dist = row.xs[0] + 40, secs = dist / speedOf(dist, X.P.pace);
  const H = row.xs.map((dx, i) => { const h = horse(X, C, i, true); put(C, h, c.l + dx - dist, y, 1, HF.stand, 0); return h; });
  H.forEach((h) => C.pose(h, -1, 1));
  await $(Promise.all(H.map((h) => go(C, h, h.x + dist, secs, edge))));
  H.forEach((h) => C.pose(h, HF.stand, 1));
  await $(C.wait(2600));
  // a hoof up, and down with a splash
  const k = H[1];
  C.pose(k, HF.lift, 1);
  await $(C.wait(2200));
  C.pose(k, HF.stand, 1);
  puff(X.run, k.x + 16, y - 6, { n: 9, spread: 16, colour: "#ffffff" });
  await $(C.wait(1600));
  safe(async () => {
    await $(C.wait(700));
    for (let i = 0; i < 5; i++) { H.slice(1).forEach((h) => arm(X, C, h, i % 2 ? "pat2" : "pat")); await $(C.wait(550)); }
    H.slice(1).forEach((h) => arm(X, C, h, "rest"));
    await wipe(X, C, H[2] || H[1], 700); // the man in the dark cap
  });
  await blowHorn(X, C, H[0]);
  await $(C.wait(2200));
  // turn and out the way they came
  H.forEach((h) => { h.d = -1; C.pose(h, -1, -1); windblown(X, C, h, -1); });
  const back = H[0].x - c.l + 40;
  await $(Promise.all(H.map((h) => go(C, h, h.x - back, back / speedOf(back, X.P.pace), edge))));
  await $(C.wait(400));
}
// The band ahead, the riders behind: a column over [l, r] with its foot at y.
async function parade(X, C, l, r, y, o = {}) {
  const band = o.band ? ["drum", "horn1", "horn2"] : [];
  const M = band.map((who, i) => ({ a: person(X, C, who, "band"), back: i * 34 }));
  // the lead rider first, one horse's length between them
  const start = band.length ? 34 * (band.length - 1) + 72 : 0;
  ORDER.forEach((_, i) => M.push({ a: horse(X, C, i, true), back: start + i * PITCH, rider: true }));
  const dist = r - l + M[M.length - 1].back + 70, v = speedOf(dist, X.P.pace), head = l - 30;
  M.forEach((m) => { put(C, m.a, head - m.back, y, 1, PF.stand, 0); C.pose(m.a, -1, 1); });
  const all = Promise.all(M.map((m) => go(C, m.a, m.a.x + dist, dist / v, { l, r })));
  let done = false;
  safe(async () => {
    for (let i = 0; !done; i++) {
      await $(C.wait(450));
      const m = M[i % Math.max(1, band.length)];
      if (band.length) {
        const q = actorAt(m.a.el);
        if (q && q.x > l + 10 && q.x < r - 10) mark(X, X.S.note, q.x + 6, q.y - 40, { up: 24, ms: 1600 });
      }
    }
  });
  if (X.P.hot) safe(() => wipe(X, C, M[band.length + 2].a, (M[band.length + 2].back + (r - l) / 2) / v * 1000));
  if (X.P.horn && !band.length) safe(() => blowHorn(X, C, M[0].a));
  await $(all);
  done = true;
}
async function home(X, C, c) {
  const y = ground(c);
  // a child at the side waves
  const kid = person(X, C, "child", "child", 7);
  put(C, kid, c.r - 24, y + 4, -1, PF.wave, 0);
  await $(C.move(kid.el, [{ opacity: 0 }, { opacity: 1 }], 600));
  let done = false;
  safe(async () => { for (let i = 0; !done; i++) { C.pose(kid, i % 2 ? PF.wave2 : PF.wave, -1); await $(C.wait(420)); } });
  await parade(X, C, c.l, c.r, y, { band: true });
  done = true;
  await $(C.move(kid.el, [{ opacity: 1 }, { opacity: 0 }], 600));
}
// Two riders beside their horses, the woman with the plate, the child.
async function cakes(X, C, c) {
  const y = ground(c), S = X.S, mid = Math.max(c.l + 96, Math.min(c.r - 140, (c.l + c.r) / 2));
  const riders = [[0, -1], [1, 1]].map(([i, side]) => {
    const h = horse(X, C, i, false, -side);
    put(C, h, mid + side * 64, y, -side, HF.stand);
    const m = person(X, C, ORDER[i][0], "rider");
    put(C, m, mid + side * 26, y, side, PF.hold);
    return { m, side };
  });
  const end = Math.min(c.r - 14, mid + 134);
  const kid = person(X, C, "child", "child", 5);
  put(C, kid, end - 26, y + 1, 1, PF.stand);
  const w = person(X, C, "server", "woman", 7);
  put(C, w, end + 24, y + 3, -1, PF.stand, 0);
  const places = [[7, 14], [11.8, 14], [9.5, 13]]; // lying flat on the plate
  places.forEach((p, i) => lookOn(X, w, `plate${i}`, S.cake, p));
  const walk = async (x, d) => { C.pose(w, -1, x < w.x ? -1 : 1); await $(go(C, w, x, Math.abs(x - w.x) / (48 * X.P.pace), { l: c.l, r: c.r + 20 })); C.pose(w, PF.stand, d); };
  if (X.P.hot) safe(async () => { await $(C.wait(500)); C.pose(riders[0].m, PF.wipe, -1); await $(C.wait(1500)); C.pose(riders[0].m, PF.hold, -1); });
  // each takes a cake with the free hand and bites: turned from the horse,
  // the cake under the chin, a piece gone, then the hand comes down
  const eat = async (m, d) => {
    await $(C.wait(1100));
    C.pose(m, PF.eat, d);
    lookOn(X, m, "cake", S.cake, HANDS.eat);
    await $(C.wait(1400));
    lookOn(X, m, "cake", S.bite, HANDS.eat);
    await $(C.wait(1500));
    C.pose(m, PF.keep, d);
    lookOn(X, m, "cake", S.bite, HANDS.keep);
  };
  const give = async (n, x, d, take) => {
    await walk(x, d);
    await $(C.wait(300));
    lookOff(w, `plate${n}`);
    C.pose(w, PF.give, d);
    lookOn(X, w, "gift", S.cake, HANDS.give);
    await $(C.wait(700));
    await take();
    await $(C.wait(300));
    C.pose(w, PF.stand, d);
  };
  for (let n = 0; n < 2; n++) {
    const { m, side } = riders[n];
    await give(2 - n, m.x - side * 25, side, async () => {
      C.pose(m, PF.reach, side);
      await $(C.wait(350));
      lookOff(w, "gift");
      lookOn(X, m, "cake", S.cake, HANDS.reach);
      await $(C.wait(900));
      safe(() => eat(m, -side));
    });
  }
  // the child reaches up for the last one
  await give(0, kid.x + 25, -1, async () => {
    C.pose(kid, PF.wave, 1);
    await $(C.wait(350));
    lookOff(w, "gift");
    lookOn(X, kid, "cake", S.cake, [12, 7]);
    await $(C.wait(900));
    C.pose(kid, PF.wipe, 1);
    lookOn(X, kid, "cake", S.cake, [11.5, 13]);
    await $(C.wait(1300));
    lookOn(X, kid, "cake", S.bite, [11.5, 13]);
    await $(C.wait(1200));
    C.pose(kid, PF.give, 1);
    lookOn(X, kid, "cake", S.bite, [12, 14]);
  });
  await $(C.wait(2600));
  await $(Promise.all([...X.run.stage.querySelectorAll('[data-sf-actor="horse"], [data-sf-actor="rider"], [data-sf-actor="child"], [data-sf-actor="woman"]')].map((el) => C.move(el, [{ opacity: 1 }, { opacity: 0 }], 600))));
}
// No card wide enough: the riders along the bottom of the screen.
async function bottom(X, C) {
  const y = ground(null), P = X.P, W = innerWidth;
  if (P.scene === "surf") sea(X, C, 0, W, y);
  if (P.scene === "judging") {
    // the judges stand once at the side as they pass
    ["judge", "scribe"].forEach((who, i) => put(C, person(X, C, who, "judge", 6), 22 + i * 30, y, 1, PF.stand));
  }
  if (P.scene === "cakes") return cakes(X, C, { l: 0, r: W, top: y, cap: false });
  await parade(X, C, 0, W, y, { band: P.scene === "home" });
}

// ---- one sequence
const SCENE_FN = { judging, ready, surf, home, cakes };
async function play(run, ctx) {
  const D = diaryOf(run, "straoDate", {});
  const P = plan(ctx, D.st), S = sprites(), X = { run, S, P };
  if (!(await run.settle(1500))) return;
  if (P.scene === "judging") diaryMark(D, "judging");
  if (P.scene === "surf") diaryMark(D, "surf");
  if (P.scene === "home" || P.scene === "cakes") diaryMark(D, "turn", (D.st.turn | 0) + 1);
  const c = cardFor(run), row = c && rowOf(c.width);
  await castPass(run, { legs: c ? [cardLeg(c, 1, 2)] : null }, (C) => (c ? SCENE_FN[P.scene](X, C, c, row) : bottom(X, C)));
  await run.sleep(900);
}

defineSeason({
  id: "strao-nl",
  name: "Straô",
  aka: ["strao rijden", "straô-rieën", "strarijden"],
  since: "0.3.4",
  version: 2,
  cultures: ["netherlands"],
  region: "Zeeland",
  date: DATE.nthWeekday(2, 6, 2), // the second Saturday of February: Renesse
  parts: { lead: { days: 0 }, after: { days: 0 }, day: { phases: ["morning", "afternoon"] } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "a heavy horse", select: '[data-sf-actor="horse"]' },
  },
  internals: { now: plan, sceneOf, SCENES, rowOf, speedOf, PF, HF, ORDER, PITCH, personRows, WHO },
});
} // end of the show's own code
}
