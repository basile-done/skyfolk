// Skyfolk 0.3.3, show file "duzijanca-rs": built from src/seasons/duzijanca-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "duzijanca-rs";
export const helpers = ["props","route","tiles","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, blank, blankFirst, cardLeg, castPass, cell, defineSeason, edgeStrip, evening, fadeIn, firstBox, frameEl, frameHtml, grid, hl, lampsLit, lazyArt, line, nod, onCardEl, out, propLive, puff, px, routeStepIn, setDecor, snowTop, stamp, steadyGlowHtml, sway, sweat, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// duzijanca-rs: Dužijanca, the harvest thanksgiving of the Bunjevci and Croats of northern Bačka (15 August, lead-up 13 and 14 August: a girl plaits a wreath of wheat ears among the stooks, a loaf of new flour cools on a cloth; 15 August: the carriage waits before dawn, the wreath hangs on its peg at dawn, she sets it on the young man's hat in the morning, the couple and the open carriages pass in the afternoon, the couple carry the loaf of new wheat and set it on a cloth-covered table at dusk, the bandašica's round dance turns in the evening)
//
// Facts (ids in the show's research notes): the loaf of new wheat carried by
// the bandaš and bandašica and handed over (a1, the heart); the wreath of
// wheat ears plaited by her and set on his hat (a2); the procession in
// costume with horses and open carriages (a3); the round dance led by the
// bandašica (a4); the straw ornament on his waistcoat and the matching one in
// her hair bun (a5). Costume, from one source only: her white dress with a
// little gold stitching, black shoes, plaited bun, bareheaded; his waistcoat
// and hat. Nothing more is added.
// The show's own: the two lead-up days, the carriage before dawn, the wreath
// on its peg at dawn, the tree's shade, the arcade and the straw roof in rain,
// every other weather reaction.
// Left out: the Mass and the priest, whoever receives the loaf (nobody is
// drawn receiving it), the bust, flags, arms, words, the straw crown, the
// white horse's rider, drink. The loaf is never eaten, cut or dropped.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, two days before: plait. The day before: cooling.
//   day: small hours stable; dawn peg; morning wreath; afternoon
//     procession; dusk handing; evening kolo.

// ---- art
const DZ_PAL = {
  ...PAL,
  G: "#c99a2e", H: "#f0cf63", // wheat gold, its light
  q: "#a97b22", // wheat shade, gold stitching's shade
  h: "#3b3138", i: "#56454e", // felt hat, its light
  V: "#2c3150", J: "#464d74", // waistcoat, its light
  t: "#35323a", z: "#4a4652", // trousers
  m: "#d9d5c9", // white cloth in shade
  F: "#f4c99d", f: "#c98f6b", // face light, face shade
  A: "#4a2f22", B: "#6d4632", // her hair
  c: "#8a4b2a", C: "#a7602f", D: "#633320", // bay horse, light, shade
  E: "#2e1a12", // mane, tail
  I: "#553022", // the far horse
  K: "#232026", L: "#3a3540", // carriage lacquer, its light
  R: "#8c2a2a", // carriage trim and seat
  M: "#c47d3a", N: "#9a5826", O: "#e4aa58", P: "#f6cf86", // loaf crust, dark, gold, highlight
  Q: "#7a5a3a", // post wood
  S: "#8f7c5c", // stone (the arcade)
  T: "#b9a67f", U: "#6b5c44", // stone light, stone dark
  W: "#4f8a3c", X: "#2f6b31", // tree leaves, shade
  Y: "#fff2b0", // lantern light
  p: "#6b3f66", x: "#7d6a8a", j: "#6f7440", // the others' clothes: plum, mauve, olive
};

// A thick line of pixels (w px wide, down and to the right of the path).
function thick(g, x0, y0, x1, y1, ch, w = 2) {
  for (let k = 0; k < w; k++) line(g, x0 + k, y0, x1 + k, y1, ch);
}
// A filled ellipse.
function oval(g, cx, cy, rx, ry, ch) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
    if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) px(g, x, y, ch);
  }
}

// ---- the couple and the people, in profile, facing right: PW × PH.
const PW = 16, PH = 27;
// Frames. Walks are four frames from the one named; the rest are poses.
const FR = {
  walk: 0, stand: 4,
  carry: 5, held: 9, // the arms forward at the waist, walking and standing
  reach: 10, // an arm up and forward
  head: 11, windy: 13, // a hand up behind the head (his hat's brim, her bun), standing and walking
  bow: 12,
  offer: 17, brolly: 23, // the hands before the chest (an umbrella's handle), standing and walking
  high: 18, raised: 22, // the hands held high (the loaf held out), walking and standing
};
const FRAME_N = 27;
const WALKS = [FR.walk, FR.carry, FR.windy, FR.high, FR.brolly];
// Frame f's step (0–3; standing: the feet together) and its arms.
function gait(f) {
  const w = WALKS.find((a) => f >= a && f < a + 4), k = w === undefined ? 1 : f - w;
  const pose = w === FR.walk ? ["swing", "down", "back", "down"][k] : w === FR.carry || f === FR.held ? "carry" : w === FR.windy || f === FR.head ? "hat"
    : w === FR.high || f === FR.raised ? "raised" : w === FR.brolly || f === FR.offer ? "offer" : f === FR.reach ? "reach" : "down";
  return { k, pose };
}
// The legs' four steps: [near foot x, far foot x] from the hips.
const STEP = [[2, -2], [0, 0], [-2, 2], [0, 0]];
function arm(g, pose, sleeve, shade, hand) {
  if (pose === "down") { thick(g, 7, 12, 7, 16, sleeve); line(g, 7, 12, 7, 16, shade); px(g, 7, 17, hand); px(g, 8, 17, hand); }
  else if (pose === "swing") { thick(g, 7, 12, 9, 16, sleeve); line(g, 7, 12, 9, 16, shade); px(g, 9, 17, hand); px(g, 10, 17, hand); }
  else if (pose === "back") { thick(g, 7, 12, 5, 16, sleeve); line(g, 7, 12, 5, 16, shade); px(g, 5, 17, hand); px(g, 6, 17, hand); }
  else if (pose === "carry") { thick(g, 7, 12, 8, 14, sleeve); line(g, 8, 14, 13, 14, sleeve); line(g, 8, 15, 13, 15, shade); px(g, 14, 14, hand); px(g, 15, 14, hand); px(g, 15, 13, hand); }
  else if (pose === "offer") { hl(g, 7, 13, 12, sleeve); hl(g, 7, 13, 13, shade); hl(g, 13, 14, 11, sleeve); hl(g, 14, 15, 10, hand); hl(g, 14, 15, 9, hand); }
  else if (pose === "raised") { hl(g, 7, 13, 12, sleeve); hl(g, 7, 13, 13, shade); for (let y = 6; y <= 11; y++) hl(g, 13, 14, y, y > 6 && y % 2 ? shade : sleeve); hl(g, 14, 15, 5, hand); hl(g, 14, 15, 4, hand); }
  else if (pose === "reach") { thick(g, 7, 12, 10, 10, sleeve); line(g, 10, 10, 13, 6, sleeve); line(g, 11, 11, 14, 7, shade); px(g, 14, 5, hand); px(g, 14, 6, hand); px(g, 13, 5, hand); }
  // behind the head, the face free: the elbow out at the back, the hand up
  else { line(g, 7, 12, 3, 11, sleeve); line(g, 7, 13, 3, 12, shade); for (let y = 7; y <= 11; y++) { px(g, 2, y, sleeve); px(g, 3, y, shade); } hl(g, 2, 3, 6, hand); hl(g, 2, 4, 5, hand); }
}
function legs(g, k, trouser, far, boot) {
  const [a, b] = STEP[k];
  // far leg first (darker), then the near one
  thick(g, 7, 19, 7 + b, 23, far);
  hl(g, 7 + b, 9 + b, 24, boot);
  hl(g, 7 + b, 10 + b, 25, boot);
  thick(g, 7, 19, 7 + a, 23, trouser);
  hl(g, 7 + a, 9 + a, 24, boot);
  hl(g, 7 + a, 10 + a, 25, boot);
}
// A face in profile: skin, a shaded jaw, an eye, a nose.
const head = (g) => {
  for (let y = 6; y <= 9; y++) hl(g, 7, 11, y, "s");
  hl(g, 8, 10, 10, "s");
  px(g, 12, 8, "s"); // the nose
  px(g, 10, 7, "k"); // the eye
  px(g, 11, 9, "f"); // the mouth
  hl(g, 8, 9, 10, "f"); // under the chin
};
// The man. o: wreath (round the crown of his hat), perlica (the straw
// ornament on the waistcoat), coat/coatHi (his waistcoat), trouser, hat.
function man(f, o = {}) {
  const g = grid(PW, PH), bow = f === FR.bow, dy = bow ? 1 : 0, hx = bow ? 1 : 0;
  const { k, pose } = gait(f);
  const V = o.coat || "V", J = o.coatHi || "J", T = o.trouser || "t";
  legs(g, k, T, "z", "k");
  // the body: a white shirt, a waistcoat open at the front
  for (let y = 11; y <= 18; y++) hl(g, 5, 10, y, "n");
  px(g, 5, 11, "."); px(g, 10, 11, "m");
  for (let y = 11; y <= 17; y++) { hl(g, 5, 8, y, V); px(g, 5, y, J); }
  px(g, 9, 14, V); px(g, 9, 15, V); px(g, 9, 16, V); px(g, 9, 17, V);
  hl(g, 5, 10, 18, "k"); // the belt
  hl(g, 8, 9, 11, "n");
  // the straw ornament needs his waistcoat buttoned: gold on dark, not on the shirt
  if (o.perlica) for (let y = 12; y <= 17; y++) hl(g, 8, 10, y, V);
  // the head (his hair short at the back, under the hat)
  const gh = grid(PW, PH);
  head(gh);
  for (let y = 5; y <= 8; y++) hl(gh, 6, 7, y, "A");
  px(gh, 8, 6, "A");
  // the hat: a crown and a brim; the wreath is a band of ears round the
  // crown, the hat's top over it and the dark brim under it
  hl(gh, 7, 10, 0, "h");
  for (let y = 1; y <= 4; y++) hl(gh, 6, 11, y, "h");
  hl(gh, 3, 14, 5, "h");
  if (o.wreath) {
    for (let x = 5; x <= 12; x++) { px(gh, x, 3, x % 2 ? "G" : "H"); px(gh, x, 4, x % 2 ? "H" : "G"); }
  } else hl(gh, 6, 11, 4, "k");
  const rows = stamp(out(g), out(gh), hx, dy);
  const gr = rows.map((r) => [...r]);
  arm(gr, pose, "n", "m", "s");
  if (o.perlica) { // on his chest, over the sleeve: a star of straw and its two tails
    for (const [x, y, ch] of [[8, 12, "G"], [9, 12, "H"], [10, 12, "G"], [8, 13, "H"], [9, 13, "G"], [10, 13, "H"], [9, 14, "H"], [8, 15, "G"], [10, 15, "G"]]) px(gr, x + hx, y + dy, ch);
  }
  return out(gr);
}
// The girl. o: perlica (the straw ornament in her bun), dress / shade /
// stitch (her colours), bun (a plaited bun: the bandašica's), scarf.
function woman(f, o = {}) {
  const g = grid(PW, PH), bow = f === FR.bow, dy = bow ? 2 : 1, hx = bow ? 1 : 0;
  const { k, pose } = gait(f);
  const D = o.dress || "n", S = o.shade || "m", St = o.stitch === undefined ? "G" : o.stitch;
  const [a, b] = STEP[k];
  // the shoes under the hem
  hl(g, 6 + b, 8 + b, 25, "k"); hl(g, 8 + a, 10 + a, 25, "k"); hl(g, 8 + a, 10 + a, 24, "k");
  // the skirt, bell shaped, swaying with the step; folds in shade
  for (let y = 17; y <= 24; y++) {
    const half = Math.min(5, 2 + Math.floor((y - 16) * 0.55)), sway = y >= 22 ? (a > 0 ? 1 : a < 0 ? -1 : 0) : 0;
    hl(g, 8 - half + sway, 8 + half - 1 + sway, y, D);
    px(g, 8 - half + sway, y, S); px(g, 7 + sway, y, y > 19 ? S : D); px(g, 8 - half + 1 + sway, y, S);
    if (y >= 20) px(g, 10 + sway, y, S);
  }
  // the bodice
  for (let y = 12; y <= 16; y++) { hl(g, 6, 10, y, D); px(g, 6, y, S); }
  if (St) {
    hl(g, 6, 10, 17, St); // the waist
    for (let x = 3; x <= 13; x += 2) px(g, x + (a > 0 ? 1 : a < 0 ? -1 : 0), 23, St);
    for (let x = 4; x <= 12; x += 2) px(g, x + (a > 0 ? 1 : a < 0 ? -1 : 0), 22, "q");
    px(g, 9, 13, St); px(g, 9, 15, St);
  }
  const gh = grid(PW, PH);
  head(gh);
  // her hair: parted and smooth, the plaited bun at the back
  hl(gh, 7, 11, 4, "A"); hl(gh, 6, 11, 5, "A"); hl(gh, 6, 8, 6, "A"); hl(gh, 6, 7, 7, "A"); hl(gh, 6, 7, 8, "B"); px(gh, 11, 6, "A");
  px(gh, 9, 4, "B");
  if (o.bun !== false) {
    ["AB.", "BAB", "ABA", ".BA"].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(gh, 3 + x, 5 + y, ch))); // the plait wound tight
  }
  if (o.perlica) { for (const [x, y, ch] of [[3, 5, "H"], [4, 4, "H"], [2, 5, "G"], [3, 4, "G"], [4, 5, "G"], [3, 3, "H"], [2, 4, "H"], [5, 4, "G"]]) px(gh, x, y, ch); }
  if (o.scarf) { hl(gh, 7, 11, 3, o.scarf); hl(gh, 6, 11, 4, o.scarf); hl(gh, 5, 7, 5, o.scarf); hl(gh, 5, 6, 6, o.scarf); }
  const rows = stamp(out(g), out(gh), hx, dy);
  const gr = rows.map((r) => [...r]);
  // her arms sit one row lower with her smaller height
  const ag = grid(PW, PH);
  arm(ag, pose, D, S, "s");
  return stamp(out(gr), out(ag), 0, ["reach", "offer", "raised"].includes(pose) ? 0 : 1);
}
const FRAMES = Array.from({ length: FRAME_N }, (_, i) => i);
const person = (draw, o) => FRAMES.map((f) => draw(f, o));
const CAST = {
  bandas: person(man, {}),
  bandasWreath: person(man, { wreath: true }),
  bandasBoth: person(man, { wreath: true, perlica: true }),
  bandasica: person(woman, {}),
  bandasicaStraw: person(woman, { perlica: true }),
  // people in their best, and the man with the lantern: earth colours, no red,
  // blue or green, so that with the white shirts nobody reads as a flag
  manA: person(man, { coat: "b", coatHi: "l" }),
  manB: person(man, { coat: "j", coatHi: "S", trouser: "h" }),
  womanA: person(woman, { dress: "x", shade: "h", stitch: null, bun: false, scarf: "n" }),
  womanB: person(woman, { dress: "p", shade: "o", stitch: null, scarf: "A" }),
};
const WHO = Object.keys(CAST);

// ---- the loaf of new wheat: a round golden loaf on a white napkin, 18 × 12.
// 0 bare, 1 carried under a cloth (rain): the cloth over its crown.
function loafRows(cloth) {
  const g = grid(18, 12);
  // the dome
  for (let y = 0; y <= 7; y++) {
    const half = [3, 5, 6, 7, 8, 8, 8, 7][y];
    hl(g, 9 - half, 8 + half, y, y <= 1 ? "O" : "M");
  }
  for (let y = 1; y <= 4; y++) hl(g, 4, 11 - y, y, "O");
  hl(g, 5, 8, 1, "P"); hl(g, 4, 6, 2, "P"); px(g, 4, 3, "P");
  hl(g, 2, 15, 6, "N"); hl(g, 3, 14, 7, "N");
  // the crust's two creases
  line(g, 9, 1, 12, 4, "N"); line(g, 6, 3, 9, 6, "N");
  px(g, 10, 1, "P"); px(g, 7, 3, "P");
  // the napkin under it, its ends hanging
  hl(g, 0, 17, 8, "n"); hl(g, 1, 16, 9, "n"); hl(g, 2, 15, 9, "m");
  hl(g, 0, 2, 9, "n"); hl(g, 15, 17, 9, "n"); hl(g, 0, 1, 10, "m"); hl(g, 16, 17, 10, "m");
  px(g, 3, 8, "r"); px(g, 14, 8, "r");
  if (cloth) {
    for (let y = 0; y <= 4; y++) { const half = [4, 6, 7, 8, 9][y]; hl(g, 9 - half, 8 + Math.max(0, half - y - 1), y, "n"); }
    for (const [x, y] of [[4, 1], [3, 2], [2, 3], [6, 0], [9, 2], [8, 3], [1, 4], [2, 5], [1, 5], [0, 4], [0, 5], [1, 6]]) px(g, x, y, "m");
  }
  return out(g);
}
const LOAF = [loafRows(false), loafRows(true)];
// A wreath of wheat ears for her hands, 9 × 6 (the band round his hat is 8
// wide), in four stages: a quarter more of the ring in each.
const WREATH_ROWS = ["..H.H.H..", ".HGHGHGH.", "HG.....GH", "GH.....HG", "HG.....GH", ".GHGHGHG."];
function wreathRows(stage) {
  const turn = (x, y) => (Math.atan2(y - 3, x - 4) / (Math.PI * 2) + 1.5) % 1; // 0–1 round the ring, from its left
  return WREATH_ROWS.map((r, y) => [...r].map((ch, x) => (turn(x, y) * 4 < stage + 1 ? ch : ".")).join(""));
}
const WREATH = [0, 1, 2, 3].map(wreathRows);
// The wheat wreath hung on a peg (front): a full ring of ears, 15 × 16.
function ringRows() {
  const g = grid(15, 16);
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2, x = 7 + 5 * Math.cos(a), y = 8 + 5 * Math.sin(a);
    oval(g, Math.round(x), Math.round(y), 1, 1, i % 3 === 0 ? "q" : i % 3 === 1 ? "G" : "H");
  }
  // the ears pointing out
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.2, x = Math.round(7 + 6.8 * Math.cos(a)), y = Math.round(8 + 6.8 * Math.sin(a));
    px(g, x, y, "H");
  }
  return out(g);
}
const RING = ringRows();
// The post with the peg and the wreath on it, 17 × 34.
function pegRows() {
  const g = grid(17, 34);
  for (let y = 2; y <= 33; y++) { hl(g, 7, 9, y, "Q"); px(g, 7, y, "l"); px(g, 9, y, "a"); }
  hl(g, 6, 10, 1, "a");
  hl(g, 6, 12, 7, "a"); // the peg
  let rows = out(g);
  rows = stamp(rows, RING, 1, 7);
  const t = rows.map((r) => [...r]);
  px(t, 8, 6, "a"); px(t, 8, 7, "a"); px(t, 8, 8, "l");
  return out(t);
}
const PEG = [pegRows()];
// The straw glint in the heat.
const SPARK = [["...Y...", "...Y...", "..YnY..", "YYnnnYY", "..YnY..", "...Y...", "...Y..."]];
// The straw ornament in her hand, before it is pinned on.
const STRAW = [["GHG", "HGH", ".H.", "G.G"]];
// The cloth-covered table with the loaf's room over it, TW × TH, the table 30
// wide in the middle: a white cloth with a thin red hem, falling in folds.
// flap: 0 still; 1 and 2 the wind under the cloth, its right side billowing
// out and the hem lifting off the legs.
const TW = 40, TH = 24;
function tableRows(flap) {
  const g = grid(TW, TH), X = 5, Y = 10, k = [0, 3, 5][flap];
  for (const x of [5, 24]) for (let y = 9; y <= 13; y++) { px(g, X + x, Y + y, "a"); px(g, X + x + 1, Y + y, "b"); }
  const hem = (x) => 10 - Math.round(k * Math.max(0, (x - 12) / 15) ** 1.5); // the cloth's lowest row
  for (let y = 0; y <= 10; y++) {
    const swell = Math.round(k * Math.max(0, (y - 2) / 6)), x1 = Math.min(34, 27 + swell);
    for (let x = 2; x <= x1; x++) {
      const low = hem(x);
      if (y > low || (y > 7 && (x < 3 || (!flap && x > 26)))) continue;
      const fold = y > 3 && [6, 11, 17, 22, 27].some((q) => x === q + Math.round((swell * q) / 27));
      px(g, X + x, Y + y, y === low - 2 ? "r" : y === 0 || y === low || fold ? "m" : "n");
    }
  }
  return out(g);
}
const TABLE_LOOKS = [0, 1, 2].map(tableRows);
// Frames 0–2 the table empty, 3–5 with the loaf on it, 6–8 with the covered
// loaf (rain); in each three still, then the two of the wind.
const TABLE = [...TABLE_LOOKS, ...[false, true].flatMap((cloth) => TABLE_LOOKS.map((t) => stamp(t, loafRows(cloth), (TW - 18) / 2, 0)))];
const tableFrame = (loaf, cloth, flap) => (loaf ? (cloth ? 6 : 3) : 0) + flap;
// The feet of the loaf on the table over the table's own, in px.
const LOAF_UP = (TH - 12) * 2;

// ---- the wheat and stubble along a card's top, tiles 16 × 16: 0 standing,
// 1 bowing a little, 2 bowing hard (storm), 3 stubble.
function wheatRows(lean) {
  const g = grid(16, 16);
  if (lean === 3) {
    for (let x = 0; x < 16; x += 2) { const h = 2 + ((x * 7) % 3); for (let y = 16 - h; y < 16; y++) px(g, x, y, y === 16 - h ? "H" : "q"); }
    return out(g);
  }
  [[1, 9], [5, 12], [9, 8], [12, 11]].forEach(([x, h], i) => {
    const bend = lean === 0 ? 0 : lean === 1 ? 3 : 5, top = 16 - h + (lean === 2 ? 3 : 0);
    for (let y = 15; y >= top; y--) {
      const t = (15 - y) / Math.max(1, 15 - top);
      px(g, x + Math.round(bend * t * t), y, i % 2 ? "G" : "q");
    }
    const ex = x + bend, ey = top;
    px(g, ex, ey - 2, "H"); px(g, ex, ey - 1, "G"); px(g, ex, ey, "H"); px(g, ex - 1, ey - 1, "H"); px(g, ex + 1, ey, "q");
  });
  return out(g);
}
const WHEAT = [0, 1, 2, 3].map(wheatRows);
// A patch of it for the foot of the screen, where no card is under the scene.
const FIELD = WHEAT.map((r) => r.map((row) => row.repeat(6)));
// Stooks: three sheaves leaning together, tied, 18 × 20; three stooks side by
// side, the ears shaking in the wind (frame 1).
function stookRows(lean) {
  const g = grid(20, 20), at = (y) => (y < 7 ? lean : 0);
  for (const [x0, x1, ch] of [[1, 7, "q"], [16, 10, "q"], [4, 8, "G"], [13, 9, "G"], [8, 8, "H"], [10, 9, "G"]]) thick(g, x0, 19, x1 + at(5), 5, ch, 2);
  for (const [x, y] of [[8, 1], [9, 2], [7, 3], [10, 3], [6, 4], [11, 4], [8, 4], [9, 5], [5, 5], [12, 5], [8, 0], [10, 1]]) { px(g, x + at(y), y, "H"); px(g, x + at(y), y + 1, "G"); }
  hl(g, 5, 12, 11, "a"); hl(g, 5, 12, 12, "Q");
  return out(g);
}
const STOOKS = [0, 2].map((lean) => [0, 22, 44].reduce((rows, x, i) => stamp(rows, stookRows(lean), x, i === 1 ? 2 : 0), blank(64, 22)));
// A straw roof on two posts, 44 × 36: where she plaits in the rain.
function hutRows() {
  const g = grid(44, 36);
  for (const x of [5, 36]) for (let y = 9; y <= 35; y++) { hl(g, x, x + 2, y, "Q"); px(g, x + 2, y, "a"); }
  for (let y = 0; y <= 11; y++) {
    const x0 = Math.max(0, 9 - y), x1 = 43 - x0;
    for (let x = x0; x <= x1; x++) px(g, x, y, y === 0 ? "H" : (x * 5 + y * 3) % 7 === 0 ? "q" : (x + y) % 3 ? "G" : "H");
  }
  for (let x = 0; x < 44; x += 3) px(g, x, 12, "q");
  return out(g);
}
const HUT = [hutRows()];
// The straw cloth she fans with (lead-up), and a lantern.
const FAN = [["nnnnn..", "nnnnnn.", "nrrrrrn", "nnnnnnn", ".nnnnn."]];
const LANTERN = [["..k..", ".kkk.", "kYYYk", "kYnYk", "kYYYk", ".kkk."]];

// ---- the rig: two horses side by side (the far one darker) and the open
// carriage behind them, facing right, RW × RH. Frames 0–3 walk and the wheels
// turn; 4 stands; 5 stands, heads low (resting).
const RW = 80, RH = 34;
const LEG_PHASE = [0, 0.5, 0.25, 0.75];
function horseLeg(g, hx, hy, phase, ch, hoof) {
  // hip → knee → hoof: forward and lifted in the swing half, back along the
  // ground in the other
  let dx = 0, lift = 0;
  if (phase != null) {
    const p = phase % 1;
    if (p < 0.5) dx = Math.round(3 - 12 * p);
    else { dx = Math.round(-3 + 12 * (p - 0.5)); lift = p === 0.75 ? 2 : 1; }
  }
  const fx = hx + dx, fy = 32 - lift, kx = Math.round((hx + fx) / 2) + (lift ? 1 : 0), ky = 27 - (lift ? 1 : 0);
  thick(g, hx, hy, kx, ky, ch, 2);
  line(g, kx, ky, fx, fy - 1, ch);
  if (lift) line(g, kx + 1, ky, fx + 1, fy - 1, ch);
  hl(g, fx, fx + 1, fy, hoof);
}
// A horse's neck and head, head up and head lowered to rest (c body, C
// light, D shade, E mane, k eye and nostril).
const NECK_UP = [
  "........D.D...",
  ".......EcDcD..",
  "......EECccc..",
  ".....EEcCckcc.",
  ".....Eccccccc.",
  "....EEcccccccc",
  "....Ecccc..cDk",
  "...EEcccc...DD",
  "...Eccccc.....",
  "..EEccccc.....",
  "..Eccccccc....",
  ".Ecccccccc....",
  "cccccccccc....",
];
const NECK_REST = [
  "..EE..........",
  "..cEEE........",
  ".ccccEEE......",
  "cccccccEED.D..",
  "ccccccccEcDc..",
  "cccccccccccc..",
  "...ccccccCkcc.",
  ".......ccccccc",
  "........cccccc",
  "..........cDkD",
];
// One horse, its chest at about x0 + 20; f: frame; off: the step's offset.
function horse(g, x0, y0, f, off, pal) {
  const [body, light, dark] = pal, walking = f < 4, p = (k) => (walking ? (f / 4 + LEG_PHASE[k] + off) : null);
  // far legs
  horseLeg(g, x0 + 5, 22 + y0, p(1), dark, "k");
  horseLeg(g, x0 + 17, 22 + y0, p(3), dark, "k");
  // tail
  for (const [x, y] of [[2, 16], [1, 17], [1, 18], [0, 19], [0, 20], [1, 21], [0, 22], [1, 19], [2, 17], [0, 23]]) px(g, x0 + x, y0 + y, "E");
  // the barrel, haunch and chest, with a lit back and a shaded belly
  oval(g, x0 + 11, y0 + 19, 8.5, 4.6, body);
  oval(g, x0 + 6, y0 + 18.5, 4.6, 4.8, body);
  oval(g, x0 + 17, y0 + 19, 4.4, 4.8, body);
  hl(g, x0 + 5, x0 + 15, y0 + 15, light); hl(g, x0 + 4, x0 + 8, y0 + 16, light);
  hl(g, x0 + 7, x0 + 17, y0 + 23, dark); hl(g, x0 + 9, x0 + 14, y0 + 22, dark);
  const rest = f === 5, neck = (rest ? NECK_REST : NECK_UP).map((r) => r.replace(/c/g, "1").replace(/C/g, "2").replace(/D/g, "3").replace(/1/g, body).replace(/2/g, light).replace(/3/g, dark));
  neck.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x0 + (rest ? 17 : 13) + x, y0 + (rest ? 14 : 5) + y, ch)));
  // near legs
  horseLeg(g, x0 + 7, 22 + y0, p(0), body, "k");
  horseLeg(g, x0 + 19, 22 + y0, p(2), body, "k");
  // harness: a collar and a girth, a brass stud
  line(g, x0 + 17, y0 + 15, x0 + 21, y0 + 22, "k"); px(g, x0 + 19, y0 + 18, "y");
  for (let y = 15; y <= 22; y++) px(g, x0 + 10, y0 + y, "k");
  if (!rest) line(g, x0 + 23, y0 + 8, x0 + 25, y0 + 11, "k");
}
// A spoked wheel at (cx, cy), radius r, turned by k.
function wheel(g, cx, cy, r, k) {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.hypot(x, y);
    if (d <= r + 0.3 && d > r - 1.4) px(g, cx + x, cy + y, "K");
    else if (d <= r - 1.4) px(g, cx + x, cy + y, ".");
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4 + k / 16) * Math.PI * 2;
    line(g, cx - Math.round(Math.cos(a) * (r - 1)), cy - Math.round(Math.sin(a) * (r - 1)), cx + Math.round(Math.cos(a) * (r - 1)), cy + Math.round(Math.sin(a) * (r - 1)), "l");
  }
  oval(g, cx, cy, 1.2, 1.2, "y");
}
// A seated figure from the waist: face, hair or hat, shoulders in best.
function seated(g, x, y, coat, o) {
  if (o.hat) { hl(g, x + 1, x + 3, y, "h"); hl(g, x + 1, x + 3, y + 1, "h"); hl(g, x, x + 5, y + 2, "h"); }
  else { hl(g, x + 1, x + 3, y + 1, "A"); hl(g, x, x + 3, y + 2, "A"); px(g, x, y + 3, "A"); px(g, x, y + 4, "A"); }
  for (let yy = y + 3; yy <= y + 5; yy++) hl(g, x + 1, x + 3, yy, "s");
  px(g, x + 3, y + 4, "k"); px(g, x + 4, y + 4, "s");
  for (let yy = y + 6; yy <= y + 11; yy++) hl(g, x, x + 4, yy, coat);
  px(g, x + 2, y + 6, "n"); px(g, x + 2, y + 7, "n");
  px(g, x + 4, y + 9, "s"); px(g, x + 5, y + 9, "s");
}
// o: passengers (the driver and two behind), hood (raised: rain), mane
// (streaming: wind).
function rigRows(f, o = {}) {
  const g = grid(RW, RH), turn = f < 4 ? f : 0;
  // the far horse, a shade darker, a little up and ahead
  horse(g, 49, -3, f, 0.5, ["I", "D", "E"]);
  // the shaft and traces
  line(g, 30, 23, 48, 21, "a"); line(g, 30, 24, 48, 22, "b");
  horse(g, 41, 0, f, 0, ["c", "C", "D"]);
  if (o.mane) for (const [x, y] of [[58, 6], [57, 7], [56, 6], [55, 8], [56, 9], [54, 10], [40, 17], [39, 18], [38, 18], [39, 20]]) px(g, x, y, "E");
  // the carriage: the seat back, the people, then the body over their knees
  if (o.hood) {
    for (let y = 5; y <= 21; y++) { const w = y < 9 ? 6 + (y - 5) * 3 : 18; hl(g, 1 + Math.max(0, 8 - y), 1 + w, y, "K"); }
    hl(g, 8, 17, 5, "L"); line(g, 4, 9, 8, 6, "L");
  }
  if (o.passengers) {
    seated(g, 5, o.hood ? 9 : 7, "p", { hat: false });
    seated(g, 13, o.hood ? 9 : 7, "j", { hat: true });
    seated(g, 27, 3, "b", { hat: true }); // the driver on his box
  }
  // the hood folded back
  if (!o.hood) { oval(g, 3, 17, 3.5, 3.5, "K"); hl(g, 1, 5, 15, "L"); }
  // the body: a low curved side with a red line, the box seat in front
  for (let y = 17; y <= 24; y++) hl(g, 3 + Math.max(0, y - 21), 22 - Math.max(0, y - 22) + (y < 19 ? 0 : 1), y, "K");
  hl(g, 4, 22, 18, "L"); hl(g, 5, 22, 22, "R");
  for (let y = 15; y <= 17; y++) hl(g, 22, 25, y, "R");
  for (let y = 16; y <= 24; y++) hl(g, 24, 33, y, "K");
  hl(g, 26, 33, 15, "R"); hl(g, 25, 33, 20, "R"); line(g, 33, 16, 36, 12, "K"); line(g, 34, 17, 37, 13, "K");
  hl(g, 30, 35, 25, "a"); // the footboard
  wheel(g, 11, 25, 8, turn);
  wheel(g, 30, 27, 6, turn);
  // the rein from the driver's hand to the bit
  if (o.passengers) { line(g, 33, 14, 50, 17, "a"); line(g, 50, 17, 63, 12, "a"); }
  return out(g);
}
const RIG_F = [0, 1, 2, 3, 4, 5];
const RIGS = {
  rig: RIG_F.map((f) => rigRows(f, { passengers: true })),
  rigWind: RIG_F.map((f) => rigRows(f, { passengers: true, mane: true })),
  rigHood: RIG_F.map((f) => rigRows(f, { passengers: true, hood: true })),
  rigWait: RIG_F.map((f) => rigRows(f, {})),
  rigWaitHood: RIG_F.map((f) => rigRows(f, { hood: true })),
};
// A leafy tree, 60 × 58, its crown wide and high enough to shade the pair.
function treeRows() {
  const g = grid(60, 58);
  for (let y = 24; y < 58; y++) { hl(g, 28, 32, y, "a"); px(g, 28, y, "Q"); }
  line(g, 29, 32, 18, 22, "a"); line(g, 31, 30, 42, 20, "a");
  for (const [x, y, r] of [[13, 17, 12], [30, 12, 13], [46, 17, 12], [22, 23, 9], [39, 23, 10]]) oval(g, x, y, r, r * 0.82, "X");
  for (const [x, y, r] of [[11, 13, 9], [28, 8, 9], [44, 13, 9], [34, 18, 7], [20, 19, 6]]) oval(g, x, y, r, r * 0.7, "W");
  return out(g);
}
const TREE = [treeRows()];
const TREE_AT = 28; // px from the rig's middle to the trunk, towards the horses: behind them, clear of the shaft

// ---- the arcade (rain): a tiled roof coming forward on a post at each end,
// 104 × 36, and behind it a wall of three arches in its shade; the figures
// stand between the posts, under the roof.
function arcadeRows() {
  const g = grid(104, 36);
  for (let y = 6; y <= 35; y++) hl(g, 6, 97, y, y < 8 ? "a" : "S"); // the wall, dark under the eaves
  for (let a = 0; a < 3; a++) {
    const x0 = 10 + a * 30, cx = x0 + 11.5;
    for (let y = 9; y <= 35; y++) for (let x = x0; x <= x0 + 23; x++) {
      if (y >= 18 || ((x - cx) / 12) ** 2 + ((y - 18) / 9) ** 2 <= 1) px(g, x, y, "U");
    }
  }
  // the roof: rows of tiles, wider towards the eaves
  for (let y = 0; y <= 5; y++) for (let x = 5 - y; x <= 98 + y; x++) px(g, x, y, y === 0 || y === 5 || (x + (y >> 1) * 2) % 4 === 0 ? "D" : y % 2 ? "c" : "C");
  // the posts it rests on, in front
  for (const x of [1, 98]) {
    for (let y = 6; y <= 35; y++) { hl(g, x, x + 4, y, "T"); px(g, x + 4, y, "S"); }
    hl(g, x - 1, x + 5, 6, "w"); hl(g, x - 1, x + 5, 35, "S");
  }
  return out(g);
}
const ARCADE = [arcadeRows()];

// ---- the kolo: a ring of dancers seen a little from above, joined hand in
// hand, turning. Each frame is drawn from the ring's angle: the far dancers
// higher and behind, the near ones lower and in front; a dancer on the near
// side shows its face, one on the far side its back.
const KW = 88, KH = 36, KF = 72, KN = 7;
const DANCERS = [
  { top: "n", skirt: "n", trim: "G", hair: "A", bun: true, straw: true }, // the bandašica, leading
  { top: "n", skirt: "t", vest: "V", hat: true, wreath: true }, // the bandaš beside her
  { top: "n", skirt: "p", vest: "b", hair: "A" },
  { top: "n", skirt: "t", vest: "j", hat: true },
  { top: "n", skirt: "x", vest: "p", hair: "B" },
  { top: "n", skirt: "t", vest: "b", hat: true },
  { top: "n", skirt: "j", vest: "p", hair: "k" },
];
function dancer(g, x, y, who, front, step, snow) {
  // x, y: the middle of the feet. 10 × 22.
  const man = !!who.hat, b = y - 21 - (step % 2 ? 1 : 0);
  const k = step % 4, l = k === 0 ? -2 : k === 2 ? 2 : -1, r = k === 0 ? 1 : k === 2 ? -1 : 1;
  // legs or the shoes under the skirt
  if (man) {
    thick(g, x - 2, y - 7, x - 2 + l, y - 2, who.skirt, 2); thick(g, x + 1, y - 7, x + 1 + r, y - 2, who.skirt, 2);
    hl(g, x - 3 + l, x - 1 + l, y - 1, "k"); hl(g, x + r, x + 2 + r, y - 1, "k");
  } else {
    hl(g, x - 3 + l, x - 2 + l, y - 1, "k"); hl(g, x + 1 + r, x + 2 + r, y - 1, "k");
    for (let yy = y - 9; yy <= y - 2; yy++) {
      const half = 2 + Math.floor((yy - (y - 9)) * 0.55), sw = yy > y - 5 ? (k === 0 ? -1 : k === 2 ? 1 : 0) : 0;
      hl(g, x - half + sw, x + half - 1 + sw, yy, who.skirt);
      px(g, x - half + sw, yy, who.skirt === "n" ? "m" : "o"); px(g, x + sw, yy, who.skirt === "n" ? "m" : who.skirt);
    }
    if (who.trim) for (let i = -3; i <= 3; i += 2) px(g, x + i, y - 3, who.trim);
  }
  // the body
  for (let yy = b + 8; yy <= b + 13; yy++) hl(g, x - 3, x + 2, yy, who.top);
  if (who.vest) { for (let yy = b + 8; yy <= b + 13; yy++) { px(g, x - 3, yy, who.vest); px(g, x - 2, yy, who.vest); px(g, x + 1, yy, who.vest); px(g, x + 2, yy, who.vest); if (!front) hl(g, x - 3, x + 2, yy, who.vest); } }
  if (who.trim) hl(g, x - 3, x + 2, b + 13, who.trim);
  if (who.wreath && front) { px(g, x, b + 10, "H"); px(g, x, b + 11, "G"); px(g, x - 1, b + 11, "H"); }
  // the head
  for (let yy = b + 3; yy <= b + 7; yy++) hl(g, x - 2, x + 1, yy, front ? "s" : who.hair || "A");
  if (front) { px(g, x - 1, b + 5, "k"); px(g, x + 1, b + 5, "k"); hl(g, x - 1, x, b + 7, "f"); }
  else hl(g, x - 1, x, b + 7, "s");
  if (who.hat) {
    for (let yy = b - 1; yy <= b + 1; yy++) hl(g, x - 2, x + 1, yy, "h"); hl(g, x - 4, x + 3, b + 2, "h");
    if (!front) { hl(g, x - 4, x + 3, b + 3, "i"); px(g, x - 2, b + 7, "s"); px(g, x + 1, b + 7, "s"); }
    if (who.wreath) for (let i = -3; i <= 2; i++) { px(g, x + i, b + 1, i % 2 ? "G" : "H"); px(g, x + i, b, i % 2 ? "H" : "G"); }
    if (snow) { hl(g, x - 2, x + 1, b - 1, "n"); for (const i of [-4, -3, 2, 3]) px(g, x + i, b + 2, "n"); }
  } else {
    hl(g, x - 2, x + 1, b + 2, who.hair || "A"); hl(g, x - 3, x + 2, b + 3, who.hair || "A");
    px(g, x - 3, b + 4, who.hair || "A"); px(g, x + 2, b + 4, who.hair || "A");
    if (who.bun) {
      if (front) { px(g, x + 2, b + 2, "A"); px(g, x + 3, b + 2, "H"); px(g, x + 3, b + 1, "H"); px(g, x + 2, b + 1, "G"); }
      else { oval(g, x, b + 5, 2, 2, "B"); px(g, x, b + 4, "H"); px(g, x + 1, b + 4, "G"); px(g, x - 1, b + 4, "H"); }
    }
    if (snow) { hl(g, x - 2, x + 1, b + 2, "n"); px(g, x - 3, b + 3, "n"); px(g, x + 2, b + 3, "n"); }
  }
}
// t: the frame; gap: the bandašica not in her place yet (at t 0 the nearest,
// in the middle), nobody holding a hand there; snow: on every head.
function koloFrame(t, gap = false, snow = false) {
  const g = grid(KW, KH), cx = KW / 2, rx = 31, ry = 5.6, base = KH - 1 - ry;
  const at = DANCERS.map((who, i) => {
    const a = Math.PI * 2 * (i / KN - t / KF) + Math.PI / 2, s = Math.sin(a);
    return { who, i, x: Math.round(cx + rx * Math.cos(a)), y: Math.round(base + ry * s), s };
  });
  // the joined hands: an arm from each to the next, drawn at the farther depth
  const items = at.filter((q) => !gap || q.i).map((q) => ({ d: q.y, draw: () => dancer(g, q.x, q.y, q.who, q.s >= 0, Math.floor(t / 2) + q.i, snow) }));
  at.forEach((q, i) => {
    const n = at[(i + 1) % KN];
    if (gap && (!q.i || !n.i)) return;
    items.push({
      d: Math.min(q.y, n.y) - 0.5,
      draw: () => {
        // arms held low, hand in hand
        const mx = Math.round((q.x + n.x) / 2), my = Math.round((q.y + n.y) / 2) - 7;
        for (const k of [0, 1]) { line(g, q.x, q.y - 12 + k, mx, my + k, k ? "m" : "n"); line(g, n.x, n.y - 12 + k, mx, my + k, k ? "m" : "n"); }
        for (const k of [0, 1]) { px(g, mx, my + k, "s"); px(g, mx - 1, my + k, "s"); px(g, mx + 1, my + k, k ? "f" : "s"); }
      },
    });
  });
  items.sort((a, b) => a.d - b.d).forEach((it) => it.draw());
  return out(g);
}
const KOLO = Array.from({ length: KF }, (_, t) => koloFrame(t));
const KOLO_GAP = [koloFrame(0, true)];
// The snow on their heads alone, as an overlay on the outlined grid: what the
// snow changes in each frame (so none where another dancer stands in front).
const koloSnow = (t, gap) => { const a = koloFrame(t, gap), b = koloFrame(t, gap, true); return stamp(blank(KW + 2, KH + 2), b.map((r, y) => [...r].map((ch, x) => (ch !== a[y][x] ? "n" : ".")).join("")), 1, 1); };
const KOLO_SNOW = KOLO.map((_, t) => koloSnow(t, false));

// ---- the sheets
const A = (frames, o = {}) => ({ frames, pal: DZ_PAL, ...o });
const flat = (frames) => A(frames, { ring: false });
const snowOf = (frames, o) => flat(snowTop(frames, o));
const ART = {
  ...Object.fromEntries(WHO.map((k) => [k, A(CAST[k])])),
  ...Object.fromEntries(WHO.map((k) => [`${k}Snow`, snowOf(CAST[k], { rel: true, maxRow: 5, skip: "snm" })])),
  loaf: A(LOAF), loafSnow: snowOf(LOAF, { maxRow: 24 }), wreath: A(WREATH), straw: A(STRAW), peg: A(PEG), table: A(TABLE), spark: flat(SPARK), fan: A(FAN), lantern: A(LANTERN),
  wheat: flat(WHEAT), field: flat(FIELD), stooks: A(STOOKS), stooksSnow: snowOf(STOOKS, { maxRow: 6 }), hut: A(HUT), hutSnow: snowOf(HUT, { maxRow: 9 }),
  ...Object.fromEntries(Object.entries(RIGS).map(([k, f]) => [k, A(f)])),
  ...Object.fromEntries(Object.entries(RIGS).map(([k, f]) => [`${k}Snow`, snowOf(f, { maxRow: 20 })])),
  tree: A(TREE), treeSnow: snowOf(TREE, { maxRow: 26 }),
  tableSnow: snowOf(TABLE, { maxRow: 24 }),
  arcade: A(ARCADE), arcadeSnow: snowOf(ARCADE, { maxRow: 0 }),
  kolo: A(KOLO), koloSnow: flat(KOLO_SNOW), koloGap: A(KOLO_GAP), koloGapSnow: flat([koloSnow(0, true)]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
const SCENES = ["plait", "cooling", "stable", "peg", "wreath", "procession", "handing", "kolo"];
const DAY_SCENES = ["stable", "peg", "wreath", "procession", "handing", "kolo"]; // by cell(ctx)
function sceneOf(ctx) {
  if (ctx.part === "lead") return ctx.daysToDay >= 2 ? "plait" : "cooling";
  return DAY_SCENES[cell(ctx)];
}
// → { scene, wet (rain or storm: the loaf under a cloth, the arcade, the
// hood), wind (0–3), windy (hats held), hot (the shade, the glint), snow,
// lit (a lamp), lean (the wheat's frame) }.
function plan(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", wind = windOf(ctx);
  return {
    scene: sceneOf(ctx), wet, wind, windy: wind >= 2, hot: ctx.band === "hot", snow: ctx.family === "snow", lit: lampsLit(ctx),
    lean: wind >= 3 ? 2 : wind === 2 ? 1 : 0,
  };
}

// ---- where things are
// One ground for a scene: the figures and everything they use stand on the
// same card, or, where no card has the room (one row of cards under the
// strip, narrow cards), all of it at the foot of the screen and nothing on a
// card. up: px the scene reaches over the card; wide: px it needs along it.
// The widest upper card, one blank above first; kept for the window.
// → { el (the card's element, or null), L (the leg), lo, hi, mid }
function ground(run, up, wide) {
  const W = run.dz, cards = upperCards(DECOR.forPass(run.owner).filter((c) => c.room >= up), wide, 0.85);
  const c = cards.find((k) => k.el === W.home) || blankFirst(cards.sort((a, b) => b.width - a.width), { w: 200, up: 60 })[0] || null;
  if ((c && c.el) !== W.home) { tidy(run, []); W.home = c && c.el; }
  const L = c ? cardLeg(c, 1, 12) : { c: null, x0: 12, x1: innerWidth - 12, y: innerHeight - 4 };
  return { el: c && c.el, L, lo: L.x0, hi: L.x1, mid: (L.x0 + L.x1) / 2 };
}
// The ground with its decorations set out on it (set: only on a card), once
// nothing scrolls; null when the cards moved meanwhile or the window ended.
async function place(run, up, wide, set) {
  const was = ground(run, up, wide);
  if (was.el && set) set();
  if (!(await run.settle(1500))) return null;
  const G = ground(run, up, wide);
  if (G.el === was.el) return G;
  await run.sleep(300);
  return null;
}
// Play a scene on its ground (fixed to the screen at the foot of it).
const onGround = (run, G, script, o) => castPass(run, { side: 1, legs: G.el ? [G.L] : null, stand: FR.stand, ...o }, script);
// Where a decoration's first box is (viewport px): its middle and its foot, or null.
function spot(d) {
  const b = propLive(d, true) && firstBox(d);
  return b ? { x: b.x + b.w / 2, y: b.y + b.h } : null;
}

// ---- decorations
// A still picture standing on the scene's card at `at` (fraction of its width).
function stand(run, key, name, o = {}) {
  const W = run.dz, have = propLive(W[key], true);
  if (have) { if (o.data) Object.assign(have.data, o.data); DECOR.redraw(have); return have; }
  const sp = sprites()[name];
  return (W[key] = run.decorate({
    id: key, zone: "centre-top", at: o.at != null ? o.at : 0.5, w: sp.w, h: sp.h, inset: o.inset || 6, sink: 2, data: { ...o.data },
    pick: onCardEl(W.home),
    draw: (box) => {
      const snow = box.ctx && box.ctx.family === "snow" && sprites()[`${name}Snow`];
      box.el.innerHTML = o.draw ? o.draw(box, sp, snow) : frameHtml(sp, 0, 0, 0) + (snow ? frameHtml(snow, 0, 0, 0, { attrs: "data-snow" }) : "");
      if (o.drawn) o.drawn(box, sp);
    },
    grow: (box) => fadeIn(box, 500),
  }));
}
// Step every picture of a decoration's box through n frames from `from`.
const stepAll = (run, box, sp, from, n, ms) => box.el.querySelectorAll("img").forEach((img) => run.loop(img, sp.w, ms, n, from));
const BILLOW = 1300; // ms the cloth takes to swell and sink in the wind
// The table: empty, or with the loaf set down on it (data.loaf); its cloth
// billows in wind; a lamp's glow from dusk and in fog. data.under: the same
// table is drawn in front of the couple now (frontTable), so not here.
const TABLE_LAMP = { size: 130, up: 22, opacity: 0.45 };
function tableOn(run, p, loaf) {
  return stand(run, "table", "table", {
    data: { loaf, cloth: p.wet, wind: p.windy, lit: p.lit, under: false }, inset: 40, // room for a figure at each side
    drawn: (box, sp) => { if (box.data.wind) stepAll(run, box, sp, tableFrame(box.data.loaf, box.data.cloth, 1), 2, BILLOW); },
    draw: (box, sp, snow) => {
      const d = box.data, f = tableFrame(d.loaf, d.cloth, d.wind ? 1 : 0), hide = d.under ? "visibility:hidden" : "";
      return (d.lit ? steadyGlowHtml(TABLE_LAMP.size, sp.w / 2, sp.h - TABLE_LAMP.up, { opacity: TABLE_LAMP.opacity }) : "")
        + frameHtml(sp, f, 0, 0, { style: hide, attrs: `data-table="${d.under ? "under" : d.loaf ? (d.cloth ? "covered" : "loaf") : "empty"}"` })
        + (snow ? frameHtml(snow, f, 0, 0, { style: hide, attrs: "data-snow" }) : "");
    },
  });
}
// The wreath on its peg.
const pegOn = (run, at) => stand(run, "peg", "peg", { at });
// The stooks, their ears shaking in wind.
const stooksOn = (run, p) => stand(run, "stook", "stooks", { at: 0.3, data: { wind: p.windy }, drawn: (box, sp) => { if (box.data.wind) stepAll(run, box, sp, 0, 2, 900); } });
// The wheat (or stubble, lean 3) along the scene's card and another.
function wheatOn(run, p, stubble) {
  const W = run.dz, f = stubble ? 3 : p.lean, el = W.home;
  if (propLive(W.wheat, true)) { setDecor(W.wheat, "f", f); return W.wheat; }
  return (W.wheat = edgeStrip(run, "wheat", {
    h: sprites().wheat.h, sink: 3, inset: 4, data: { f },
    sprite: () => sprites().wheat,
    frames: (box) => box.data.f,
    pick: (cards) => {
      const home = cards.filter((c) => c.el === el);
      return [...home, ...blankFirst(upperCards(cards.filter((c) => c.el !== el), 120, 0.85), { w: 120, up: 30 })].slice(0, 2);
    },
    drawn: (box) => { if (box.data.f === 1 || box.data.f === 2) box.el.querySelectorAll("img").forEach((img) => sway(img.parentElement, p.wind, { k: 0.4, origin: "50% 100%" })); },
  }));
}
const arcadeOn = (run) => stand(run, "arcade", "arcade");
const hutOn = (run) => stand(run, "hut", "hut", { at: 0.78 });
// Retire what this sequence does not name.
function tidy(run, keep) {
  for (const k of ["table", "peg", "wheat", "stook", "arcade", "hut"]) {
    if (!keep.includes(k) && run.dz[k]) { if (propLive(run.dz[k], true)) DECOR.retire(run.dz[k]); run.dz[k] = null; }
  }
}

// ---- the people
const BROW = [-1, 17]; // sweat starts at the temple, behind the eye
const FIT = { umbrella: [12, -12], glow: 80, mouth: [6, 14], brow: BROW }; // the umbrella's handle in the hand of FR.offer
const BUSY = { glow: 80, mouth: [6, 14], brow: BROW }; // both hands taken, or under a roof: no umbrella
// A person takes the shared looks; a thing (the loaf, a carriage, the tree) only the snow lying on it.
function dressFor(run, look, name, o = FIT) {
  const snow = sprites()[`${name.replace(/(Wreath|Both|Straw)$/, "")}Snow`];
  return (el) => {
    if (CAST[name]) LOOKS.dress(run, el, look, { ...o, strips: { snow } });
    else if (look.acc === "snow" && snow) run.wear(el, snow, null, null, "snow");
  };
}
function actor(C, run, ctx, name, as = name, fit = FIT) {
  const a = C.actor(sprites()[name], as, { dress: dressFor(run, LOOKS.of(ctx), name, fit) });
  a.kind = name;
  return a;
}
// How a figure with nothing else in its hands stands and walks: an umbrella
// up in rain (wet), a hand on the hat in wind (hat).
const rest = (p, wet, hat) => (wet && p.wet ? FR.offer : hat && p.windy ? FR.head : FR.stand);
const gang = (p, wet, hat) => (wet && p.wet ? FR.brolly : hat && p.windy ? FR.windy : FR.walk);
// The bandaš's actor name, in the form the self-test descriptor looks for.
const BANDAS = { name: "bandas" };
// A figure changes its sheet (the wreath on his hat, the straw in her hair).
function become(C, a, name) {
  C.swap(a, sprites()[name]);
  a.kind = name;
}
// a fades in where it starts: at (x, y), in frame f, facing d.
const arrive = (C, a, x, y, d, f = FR.stand) => routeStepIn({ C }, a, x, d, 500, y, f);
const vanish = (C, ...list) => Promise.all(list.filter(Boolean).map((a) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 500))).then((r) => r.every(Boolean));
const both = (...list) => Promise.all(list).then((r) => r.every(Boolean));
// A thing of the scene at the foot of the screen, where it cannot be a decoration.
async function thing(C, run, ctx, name, x, y, f = 0, d = 1) {
  const a = actor(C, run, ctx, name);
  await $(arrive(C, a, x, y, d, f));
  return a;
}
// Walk to x over ms, facing d (also backwards), the legs stepping from frame
// `from`.
function step(C, a, x, ms, d, from = 0, end = FR.stand) {
  const x0 = a.x;
  C.pose(a, { from, n: 4, ms: 560 }, d);
  a.x = x;
  return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms).then((ok) => { if (ok) C.pose(a, end, d); return ok; });
}
const walkTo = (C, a, x, speed = 46, from = 0, end = FR.stand) => step(C, a, x, Math.max(200, (Math.abs(x - a.x) / speed) * 1000), Math.sign(x - a.x) || a.d, from, end);
// A thing pinned in a figure's hands: a picture at (x, y) of its own box, mirrored with it.
const pin = (a, sp, x, y, f = 0, name = "held") => wearFrame(a.el, sp, x, y, name, f);
// The straw glint in the heat, slow (never a blink), its middle at (x, y) of
// parent (an actor's mirrored layer, a decoration's box): it goes with it.
const HAT = [18, 9], RING_AT = [18, 32]; // the wreath's middle on his hat, on the peg
const GLINT = 4600; // ms, up and down
function glint(run, parent, [x, y]) {
  const sp = sprites().spark, el = frameEl(sp, 0, x - sp.w / 2, y - sp.h / 2, { attrs: "data-glint" });
  el.style.opacity = "0";
  parent.appendChild(el);
  const an = run.fx(el, [{ opacity: 0 }, { opacity: 0.95 }, { opacity: 0 }], { duration: GLINT, easing: "ease-in-out" });
  an.finished.then(() => el.remove(), () => el.remove());
}

// ---- the scenes
// Two days before: stubble and stooks; the girl plaits the wreath, in rain
// under a straw roof on posts.
async function plait(run, ctx, p) {
  const G = await place(run, 74, p.wet ? 270 : 200, () => { wheatOn(run, p, true); stooksOn(run, p); if (p.wet) hutOn(run); });
  if (!G) return;
  const S = sprites(), { L, hi } = G;
  await onGround(run, G, async (C) => {
    let x, props = [];
    if (G.el) {
      const st = spot(run.dz.stook), hut = p.wet && spot(run.dz.hut);
      x = hut ? hut.x : Math.min((st ? st.x : G.mid) + S.stooks.w / 2 + 26, hi - 10);
    } else {
      x = G.mid + 60;
      props = [await thing(C, run, ctx, "field", G.mid - 70, L.y, 3), await thing(C, run, ctx, "stooks", G.mid - 70, L.y)];
      if (p.windy) C.pose(props[1], { from: 0, n: 2, ms: 900 });
      if (p.wet) props.push(await thing(C, run, ctx, "hut", x, L.y));
    }
    const g = actor(C, run, ctx, "bandasica", "girl", BUSY), from = Math.min(hi - 6, x + (p.wet ? 70 : 130)); // in rain clear of the stooks
    await $(arrive(C, g, from, L.y, -1));
    await $(walkTo(C, g, x));
    C.pose(g, FR.held, -1);
    let w = null;
    for (let k = 0; k < 4; k++) {
      if (w) w.remove();
      w = pin(g, S.wreath, 26, 20, k);
      nod(run, g, 500);
      await $(C.wait(1500));
    }
    // she holds it up to see it (lower under the straw roof)
    w.remove();
    const [ux, uy] = p.wet ? [24, 10] : [21, -1];
    w = pin(g, S.wreath, ux, uy, 3);
    C.pose(g, p.wet ? FR.offer : FR.reach, -1);
    // in heat it shines, and stays up until the glint has gone
    if (p.hot) glint(run, g.el.fl, [ux + S.wreath.w / 2, uy + S.wreath.h / 2]);
    await $(C.wait(p.hot ? GLINT + 200 : 2600));
    w.remove();
    w = pin(g, S.wreath, 26, 20, 3);
    await $(walkTo(C, g, from, 40, FR.carry, FR.held));
    await $(vanish(C, g, ...props));
  });
  await run.sleep(900);
}
// The day before: the loaf of new flour cools on the cloth, the wreath hangs
// on its peg. She fans it; in rain it lies covered and she holds her umbrella
// over it.
async function cooling(run, ctx, p) {
  const G = await place(run, 74, 240, () => { tableOn(run, p, true); pegOn(run, 0.12); });
  if (!G) return;
  const { L, lo, hi } = G;
  await onGround(run, G, async (C) => {
    let cx = G.mid, qx = G.mid - 110, props = [], hung = null;
    if (G.el) {
      const t = spot(run.dz.table), q = spot(run.dz.peg);
      if (t) cx = t.x;
      if (q) { qx = q.x; hung = firstBox(run.dz.peg).el; }
    } else {
      props = [await thing(C, run, ctx, "peg", qx, L.y), await frontTable(C, run, ctx, p, { x: cx, y: L.y + 2 }, true, true)];
      hung = props[0].el.fl;
    }
    // she comes on the side of the table away from the peg
    const side = qx > cx ? -1 : 1, beside = cx + side * 50, from = side > 0 ? Math.min(hi - 6, cx + 130) : Math.max(lo + 6, cx - 130);
    const g = actor(C, run, ctx, "bandasica", "girl");
    await $(arrive(C, g, from, L.y, -side, rest(p, true)));
    await $(walkTo(C, g, beside, 46, gang(p, true), rest(p, true)));
    C.pose(g, rest(p, true), -side);
    if (p.hot && hung) glint(run, hung, RING_AT);
    if (p.wet) { nod(run, g, 900); await $(C.wait(3000)); nod(run, g, 900); await $(C.wait(3500)); }
    else {
      // the warmth of the loaf rises; she fans it with a cloth
      const f = pin(g, sprites().fan, 26, 24, 0, "fan");
      C.pose(g, FR.held, -side);
      for (let k = 0; k < 5; k++) {
        puff(run, cx + (k % 2 ? 6 : -6), L.y - 46, { n: 2, spread: 10, colour: "#f4efe2", dy: -14, fixed: !G.el });
        run.fx(f.firstElementChild || f, [{ transform: "rotate(0deg)" }, { transform: "rotate(-22deg)" }, { transform: "rotate(0deg)" }], { duration: 800 });
        await $(C.wait(1100));
      }
      f.remove();
      C.pose(g, FR.bow, -side);
      await $(C.wait(1400));
      C.pose(g, FR.stand, -side);
      await $(C.wait(1200));
    }
    await $(walkTo(C, g, from, 46, gang(p, true), rest(p, true)));
    await $(vanish(C, g, ...props));
  });
  await run.sleep(900);
}
// The carriage and pair at rest, in heat with the tree's crown over the
// horses: both fade in. d: the way they face. → { rig, tree }
async function resting(C, run, ctx, p, x, y, d, as) {
  const tree = p.hot ? actor(C, run, ctx, "tree") : null, rig = actor(C, run, ctx, p.wet ? "rigWaitHood" : "rigWait", as);
  await $(both(tree ? arrive(C, tree, x + d * TREE_AT, y, d, 0) : true, arrive(C, rig, x, y, d, 5)));
  return { rig, tree };
}
// Before dawn: the carriage and pair wait, the horses' heads low; a man with
// a lantern looks them over. In heat in the middle of the foot of the
// screen, as in the afternoon: the tree is taller than the room above a card.
async function stable(run, ctx, p) {
  const G = await place(run, p.hot ? Infinity : 74, 250);
  if (!G) return;
  const S = sprites(), { L } = G, half = S.rigWait.w / 2, lo = Math.max(G.lo, G.mid - 240), hi = Math.min(G.hi, G.mid + 240);
  await onGround(run, G, async (C) => {
    const rx = p.hot ? G.mid - 20 : lo + half + Math.max(0, hi - lo - S.rigWait.w) * 0.15;
    const { rig, tree } = await resting(C, run, ctx, p, rx, L.y, 1, "rig");
    const man = actor(C, run, ctx, "manA", "man", BUSY);
    // the lantern hangs from the hand he holds out before him
    pin(man, S.lantern, 25, 30, 0, "lantern");
    run.glow(man.el.fl, 90, 32, 38);
    await $(arrive(C, man, hi - 8, L.y, -1, FR.held));
    await $(walkTo(C, man, Math.min(hi - 8, rx + half + 20), 46, FR.carry, FR.held));
    // the near horse lifts its head to him and lowers it again
    C.pose(rig, 4, 1);
    nod(run, man, 600);
    await $(C.wait(2400));
    C.pose(rig, 5, 1);
    await $(C.wait(1200));
    await $(walkTo(C, man, hi - 8, 46, FR.carry, FR.held));
    await $(vanish(C, man));
    await $(C.wait(1200));
    await $(vanish(C, rig, tree));
  });
  await run.sleep(900);
}
// At dawn: standing wheat, the wreath on its peg; she comes to look at it.
async function peg(run, ctx, p) {
  const G = await place(run, 74, 170, () => { wheatOn(run, p, false); pegOn(run, 0.4); });
  if (!G) return;
  const { L, hi } = G;
  await onGround(run, G, async (C) => {
    let x = G.mid, props = [], hung = null;
    if (G.el) {
      const s = spot(run.dz.peg);
      if (s) { x = s.x; hung = firstBox(run.dz.peg).el; }
    } else {
      props = [await thing(C, run, ctx, "field", x - 30, L.y, p.lean), await thing(C, run, ctx, "peg", x, L.y)];
      hung = props[1].el.fl;
    }
    const g = actor(C, run, ctx, "bandasica", "girl"), from = Math.min(hi - 6, x + 200);
    await $(arrive(C, g, from, L.y, -1, rest(p, true)));
    await $(walkTo(C, g, Math.min(x + 28, hi - 10), 40, gang(p, true), rest(p, true)));
    await $(C.wait(900));
    if (!p.wet) C.pose(g, FR.reach, -1); // in rain that hand holds the umbrella
    if (p.hot && hung) glint(run, hung, RING_AT);
    await $(C.wait(2400));
    C.pose(g, rest(p, true, true), -1);
    await $(C.wait(2000));
    nod(run, g, 900);
    await $(C.wait(900));
    await $(walkTo(C, g, from, 40, gang(p, true, true), rest(p, true, true)));
    await $(vanish(C, g, ...props));
    await $(C.wait(1000));
  });
  await run.sleep(900);
}
// The morning: she sets the wreath on his hat, pins the straw ornament on his
// waistcoat and sets the matching one in her hair; in rain under an arcade.
async function wreath(run, ctx, p) {
  const G = await place(run, 74, p.wet ? 226 : 180, () => { if (p.wet) arcadeOn(run); });
  if (!G) return;
  const S = sprites(), { L, lo, hi } = G;
  await onGround(run, G, async (C) => {
    let mid = G.mid, arc = null;
    if (p.wet) { if (G.el) mid = (spot(run.dz.arcade) || { x: mid }).x; else arc = await thing(C, run, ctx, "arcade", mid, L.y); }
    const him = actor(C, run, ctx, "bandas", BANDAS.name, BUSY), her = actor(C, run, ctx, "bandasica", "bandasica", BUSY);
    await $(arrive(C, him, Math.max(lo + 14, mid - 60), L.y, 1));
    await $(walkTo(C, him, mid - 15));
    const start = Math.min(hi - 8, mid + 90);
    let w = pin(her, S.wreath, 26, 20, 3);
    await $(arrive(C, her, start, L.y, -1, FR.held));
    await $(walkTo(C, her, mid + 15, 42, FR.carry, FR.held));
    // he bends his head (a hand holds the hat down in wind)
    C.pose(him, p.windy ? FR.head : FR.bow, 1);
    await $(C.wait(900));
    C.pose(her, FR.reach, -1);
    w.remove();
    w = pin(her, S.wreath, 28, 3, 3);
    await $(C.wait(900));
    w.remove();
    become(C, him, "bandasWreath");
    C.pose(him, p.windy ? FR.head : FR.stand, 1);
    C.pose(her, FR.stand, -1);
    if (p.hot) glint(run, him.el.fl, HAT);
    await $(C.wait(1500));
    // the straw ornament: in her hand, then on his waistcoat
    C.pose(her, FR.held, -1);
    w = pin(her, S.straw, 28, 24, 0, "straw");
    await $(C.wait(1300));
    w.remove();
    become(C, him, "bandasBoth");
    puff(run, him.x + 4, him.y - 28, { n: 3, spread: 8, colour: "#f0cf63", dy: -4, fixed: !G.el });
    await $(C.wait(900));
    // and the matching one: in her hand, then in the bun of her own hair
    w = pin(her, S.straw, 28, 24, 0, "straw");
    await $(C.wait(900));
    C.pose(her, FR.head, -1);
    w.remove();
    w = pin(her, S.straw, 3, 8, 0, "straw");
    await $(C.wait(800));
    w.remove();
    become(C, her, "bandasicaStraw");
    puff(run, her.x + 10, her.y - 42, { n: 3, spread: 8, colour: "#f0cf63", dy: -4, fixed: !G.el });
    await $(C.wait(700));
    C.pose(her, FR.stand, -1);
    nod(run, him, 600);
    nod(run, her, 700);
    await $(C.wait(2400));
    const out = Math.min(hi - 10, mid + (p.wet ? 85 : 200)); // in rain they stay under the arcade
    await $(both(walkTo(C, him, out - 34, 40, gang(p, false, true), rest(p, false, true)), walkTo(C, her, out, 40)));
    await $(vanish(C, him, her, arc));
  });
  await run.sleep(900);
}
// The afternoon, along the foot of the screen (the town's street): the couple
// walk in front, the open carriages and people in their best behind. In the
// heat a carriage first waits in a tree's shade and is gone before they come.
// [who, how far behind the front, its name]: a clear body's width between the
// horses and whoever walks before them.
const TRAIN = [["bandasicaStraw", 0, "bandasica"], ["bandasBoth", 32, BANDAS.name], ["rig", 168, "rig"], ["womanA", 272, "guest"], ["manB", 304, "guest"], ["rig", 440, "rig"], ["womanB", 544, "guest"], ["manA", 576, "guest"]];
async function procession(run, ctx, p) {
  if (!(await run.settle(1500))) return;
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, d = run.dzSide, speed = 66 * k;
  await castPass(run, { side: d, legs: null, stand: FR.stand }, async (C) => {
    const y = innerHeight - 4, vw = innerWidth;
    if (p.hot) {
      const { rig, tree } = await resting(C, run, ctx, p, vw / 2 - d * 20, y, d, "shade-rig");
      await $(C.wait(1800));
      C.pose(rig, 4, d);
      await $(C.wait(1500));
      C.pose(rig, 5, d);
      await $(C.wait(1200));
      await $(vanish(C, rig, tree));
    }
    const list = vw < 600 ? TRAIN.slice(0, 5) : TRAIN, far = list[list.length - 1][1];
    const M = list.map(([who, back, as]) => {
      const kind = who === "rig" ? (p.wet ? "rigHood" : p.windy ? "rigWind" : "rig") : who, a = actor(C, run, ctx, kind, as);
      const x0 = d > 0 ? -60 - back : vw + 60 + back, x1 = d > 0 ? vw + 90 + far - back : -90 - far + back;
      C.place(a, x0, y, d);
      C.pose(a, who === "rig" ? { from: 0, n: 4, ms: 640 / k } : { from: gang(p, true, /^(bandas|man)[A-Z]/.test(kind)), n: 4, ms: 620 / k }, d);
      return { a, x0, x1 };
    });
    if (p.hot) for (const s of [3000, 11000]) run.later(s, () => { if (!C.halted) glint(run, M[1].a.el.fl, HAT); });
    const ms = (Math.abs(M[0].x1 - M[0].x0) / speed) * 1000;
    await $(both(...M.map((m) => C.move(m.a.el, [C.at(m.a, m.x0, y), C.at(m.a, m.x1, y)], ms))));
  });
  await run.sleep(900);
}
// The table drawn among the figures, so that they pass behind it: over the
// decoration (hidden meanwhile) on a card, or the only one (lone, with its own
// lamp) at the foot of the screen. t: its middle and foot.
async function frontTable(C, run, ctx, p, t, loaf, lone) {
  const a = actor(C, run, ctx, "table");
  const look = (on) => tableFrame(on, p.wet, p.windy ? 1 : 0);
  a.show = (on) => { const f = look(on); a.el.dataset.table = on ? (p.wet ? "covered" : "loaf") : "empty"; C.pose(a, p.windy ? { from: f, n: 2, ms: BILLOW } : f, 1); };
  if (lone && p.lit) a.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(TABLE_LAMP.size, a.w / 2, a.h - TABLE_LAMP.up, { opacity: TABLE_LAMP.opacity }));
  if (lone) await $(arrive(C, a, t.x, t.y - 2, 1, look(loaf)));
  else C.place(a, t.x, t.y - 2, 1);
  a.show(loaf);
  return a;
}
// Dusk, the heart: the bandaš and bandašica carry the loaf of new wheat
// between them, stop and hold it out high for all to see, bring it so over
// the cloth-covered table and lower it onto the cloth. Nobody receives it.
// One loaf: the carried one ends where the table's own is drawn and the two
// change places in one step.
const HALF = 30; // px from the loaf's middle to each carrier's
const CARRY_UP = 22, OFFER_UP = 32, HIGH_UP = 42; // the loaf's foot over theirs, in the hands of FR.held, .offer, .raised
async function handing(run, ctx, p) {
  // a loaf from the time before: that table goes first, and a fresh one is laid
  const old = propLive(run.dz.table, true);
  if (old && old.data.loaf) {
    run.dz.table = null;
    await DECOR.retire(old);
    if (!(await run.sleep(600))) return;
  }
  const G = await place(run, 74, 230, () => tableOn(run, p, false));
  if (!G) return;
  const { L, lo, hi } = G, table = G.el && run.dz.table, s = spot(table), d = run.dzSide;
  if (G.el && !s) return;
  const t = s || { x: G.mid, y: L.y + 2 }, cx = t.x;
  let front = null;
  const lay = (under) => { if (table) setDecor(table, "under", under); };
  await onGround(run, G, async (C) => {
    const start = d > 0 ? Math.max(lo + HALF + 6, cx - 170) : Math.min(hi - HALF - 6, cx + 170);
    // he always on the left, she on the right, the loaf between; the table is
    // drawn in front of them, the loaf in front of all
    const him = actor(C, run, ctx, "bandasBoth", BANDAS.name, BUSY), her = actor(C, run, ctx, "bandasicaStraw", "bandasica", BUSY);
    front = await frontTable(C, run, ctx, p, t, false, !table);
    lay(true);
    const loaf = actor(C, run, ctx, "loaf"), lf = p.wet ? 1 : 0;
    const pair = (f) => { C.pose(him, f, 1); C.pose(her, f, -1); };
    const carry = (x, from, end) => {
      const x0 = loaf.x, ms = (Math.abs(x - x0) / 36) * 1000;
      if (ms < 100) return Promise.resolve(true);
      loaf.x = x;
      return both(step(C, him, x - HALF, ms, 1, from, end), step(C, her, x + HALF, ms, -1, from, end), C.move(loaf.el, [C.at(loaf, x0, loaf.y), C.at(loaf, x, loaf.y)], ms));
    };
    // the loaf up or down with the hands under it, to `up` over their feet
    const lift = (y, f, ms) => {
      const y0 = loaf.y;
      loaf.y = y;
      return both(C.move(loaf.el, [C.at(loaf, loaf.x, y0), C.at(loaf, loaf.x, y)], ms), C.wait(ms / 2).then((ok) => { if (ok) pair(f); return ok; }));
    };
    await $(both(arrive(C, him, start - HALF, L.y, 1, FR.held), arrive(C, her, start + HALF, L.y, -1, FR.held), arrive(C, loaf, start, L.y - CARRY_UP, 1, lf)));
    await $(C.wait(400));
    // they stop short of the table and hold it out, high between them
    const before = d > 0 ? Math.max(start, cx - 100) : Math.min(start, cx + 100);
    await $(carry(before, FR.carry, FR.held));
    await $(lift(L.y - OFFER_UP, FR.offer, 500));
    await $(lift(L.y - HIGH_UP, FR.raised, 500));
    nod(run, him, 700);
    nod(run, her, 700);
    if (p.hot) glint(run, him.el.fl, HAT);
    await $(C.wait(2600));
    // held high over the table, one at each end of it
    await $(carry(cx, FR.high, FR.raised));
    await $(C.wait(500));
    // and down onto the cloth, in their hands all the way
    await $(lift(L.y - OFFER_UP, FR.offer, 700));
    await $(lift(t.y - 2 - LOAF_UP, FR.held, 800));
    await $(C.wait(300));
    front.show(true);
    if (table) table.data.loaf = true;
    loaf.el.style.display = "none";
    pair(FR.bow);
    await $(C.wait(1000));
    // they step back, hands free: a hat held down in the wind
    await $(both(step(C, him, cx - HALF - 16, 800, 1, 0, rest(p, false, true)), step(C, her, cx + HALF + 16, 800, -1)));
    await $(C.wait(2800));
    // and leave, each on their own side: nothing crosses the loaf
    const go = (a, x) => walkTo(C, a, x, 40, gang(p, false, a === him), rest(p, false, a === him));
    await $(both(go(him, Math.max(lo + 8, cx - 170)), go(her, Math.min(hi - 8, cx + 170))));
    await $(vanish(C, him, her));
    await $(C.wait(2500));
    if (!table) await $(vanish(C, front));
    else { lay(false); front.el.style.display = "none"; }
  }, { halt: () => { if (table && front) { lay(false); front.el.remove(); } } });
  lay(false);
  await run.sleep(900);
}
// The evening: the others stand in a ring, hand in hand, with a place left
// open; the bandašica comes and takes it, and the ring turns once round with
// her. In rain it dances under an arcade.
async function kolo(run, ctx, p) {
  const G = await place(run, 76, 226, () => { if (p.wet) arcadeOn(run); });
  if (!G) return;
  const S = sprites(), { L, lo, hi } = G, round = p.wind >= 2 ? 9000 : 10800;
  await onGround(run, G, async (C) => {
    let mid = G.mid, arc = null;
    if (p.wet) { if (G.el) mid = (spot(run.dz.arcade) || { x: mid }).x; else arc = await thing(C, run, ctx, "arcade", mid, L.y); }
    const troupe = (name, snow) => C.actor(S[name], name === "kolo" ? name : "kolo-gap", { dress: (el) => { if (p.lit) run.glow(el, 120, S.kolo.w / 2, S.kolo.h / 2); if (p.snow) run.wear(el, S[snow], null, null, "snow"); } });
    const gap = troupe("koloGap", "koloGapSnow"), ring = troupe("kolo", "koloSnow");
    ring.el.style.opacity = "0";
    C.place(ring, mid, L.y + 2, 1);
    C.pose(ring, 0, 1);
    await $(arrive(C, gap, mid, L.y + 2, 1, 0));
    // one looks on, on the side she does not come from
    let man = null;
    if (hi - mid > S.kolo.w / 2 + 24) {
      man = actor(C, run, ctx, "manB", "man");
      await $(arrive(C, man, mid + S.kolo.w / 2 + 18, L.y, -1, rest(p, true, true)));
    }
    const lead = actor(C, run, ctx, "bandasicaStraw", "bandasica", BUSY), from = Math.max(lo + 8, mid - 150);
    await $(arrive(C, lead, from, L.y, 1));
    await $(walkTo(C, lead, mid, 46));
    // she is in her place: from here the ring is drawn with her in it
    const inRing = (on) => { ring.el.style.opacity = on ? "1" : "0"; for (const a of [gap, lead]) a.el.style.opacity = on ? "0" : "1"; };
    await $(C.wait(300));
    inRing(true);
    await $(C.wait(700));
    C.pose(ring, { from: 0, n: KF, ms: round }, 1);
    for (let i = 0; i < 4; i++) {
      await $(C.wait(round / 4));
      if (man) nod(run, man, 700);
    }
    C.pose(ring, 0, 1);
    await $(C.wait(700));
    inRing(false);
    await $(walkTo(C, lead, from));
    await $(vanish(C, lead));
    await $(vanish(C, gap, man, arc));
  });
  await run.sleep(900);
}
const PLAY = { plait, cooling, stable, peg, wreath, procession, handing, kolo };
// The decorations each scene keeps from one pass to the next (wet: only in rain).
const KEEPS = { plait: ["stook", "wheat"], cooling: ["table", "peg"], stable: [], peg: ["peg", "wheat"], wreath: [], procession: [], handing: ["table"], kolo: [] };
const KEEPS_WET = { plait: ["hut"], wreath: ["arcade"], kolo: ["arcade"] };

// ---- one sequence
async function duzijanca(run, ctx) {
  run.dz = run.dz || {};
  run.dzSide = -(run.dzSide || -1); // alternate the side they come from
  const p = plan(ctx);
  tidy(run, [...KEEPS[p.scene], ...((p.wet && KEEPS_WET[p.scene]) || [])]);
  await PLAY[p.scene](run, ctx, p);
}

defineSeason({
  id: "duzijanca-rs",
  name: "Dužijanca",
  since: "0.3.4",
  aka: ["Дужијанца", "Dan Dužijance"],
  cultures: ["serbia"],
  date: DATE.fixed(8, 15),
  region: "Northern Bačka",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: duzijanca,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the bandaš", select: '[data-sf-actor="bandas"]' },
    decor: { name: "the table", id: "table", min: 1 },
  },
  internals: { ART, DZ_PAL, CAST, RIGS, WREATH, LOAF, TABLE, WHEAT, KOLO, KF, KN, DANCERS, FR, SCENES, DAY_SCENES, KEEPS, TRAIN, STOOKS, LOAF_UP, plan, sceneOf, tableFrame, man, woman, sprites },
});
} // end of the show's own code
}
