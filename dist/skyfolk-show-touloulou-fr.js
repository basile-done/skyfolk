// Skyfolk 0.3.3, show file "touloulou-fr": built from src/seasons/touloulou-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "touloulou-fr";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, bob, boxesOf, breath, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeIn, firstBox, fr, frameHtml, grid, groupPass, hl, imgHtml, lampsLit, lazyArt, legDir, line, mirror, nod, onLeg, out, pickCard, propLive, puff, px, rise, routeVia, shadesOn, sharedArt, shown, snowTop, stamp, steadyGlowHtml, sway, tint, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// touloulou-fr: Carnaval de Guyane (Dimanche gras to Ash Wednesday, Western Easter − 49, 4 days; Friday and Saturday before: the kings' cake, a dress in the making and the masked ball; then the parade, Jé farin, red and black, and King Vaval carried off)
//
// French Guiana's carnival, its Touloulou: a woman covered from head to toe
// who asks a man to dance. Scenes by part and time of day (SCENES):
//   Fri   a drummer in the small hours and at dawn (the show's own), the
//         kings' cake shared by day, a Touloulou arriving in the evening.
//   Sat   the ball in the small hours, a walk home, a dress on a stand, the
//         arrival at dusk, the ball at night.
//   Sun   the ball, a walk home, the horn player, the parade and Jé farin in
//         turn in the afternoon, the parade at dusk, a walk home at night.
//   Mon   the ball, a walk home, the drum and horn (the show's own).
//   Tue   Touloulous in red and black; the ball in red at night.
//   Wed   the ball of the night before in the small hours, then Touloulous in
//         black and white carry King Vaval, a patched rag doll, and take him off.
// A Touloulou is covered: hood, half mask, veil and long gloves. Figures stand on one card (the stage) in fixed
// places; walks use the free side of that card or the other cards.
// Weather: umbrellas (at the hand, beside the head) and snow on heads outdoors, dark glasses on bare faces in
// the heat, pennants by the wind, breath from bare faces in a frost, a lit
// lamp at dusk, night and fog. The ball, the cake and the dress are indoors.

// ---- art
const TL_PAL = { ...PAL, P: "#d9608a", Q: "#545866", C: "#efe3c4", x: "#c68a5e", z: "#8a5a3c", M: "#2e2a2a", G: "#e3b53c", R: "#c0602f", T: "#2f8f8a", i: "#eea3bd", j: "#8b8f9c" };
const SKINS = ["s", "x", "z"];
const WALK = 0, ACT = 4, SPECIAL = 5, STAND = 6, HOLD = 7;

// The Touloulou, 18 × 24, facing right: hood, half mask, veil, long gloves,
// a wide dress, feet under the hem. c: { H hood, D dress, T tiers, G gloves,
// V and L the veil's lace }. 0–3 walk, 4 a gloved hand held out, 5 the back of the hood (a
// turn), 6 stand, 7 the hand forward and low (held).
function lady(c, f) {
  const g = grid(18, 24), sway = f < 4 ? [0, 1, 0, -1][f] : 0;
  const dress = (x0, x1, y, ch = c.D, dx = 0) => hl(g, x0 + dx, x1 + dx, y, ch);
  dress(7, 10, 0, c.H); dress(6, 11, 1, c.H); for (const y of [2, 3]) dress(5, 12, y, c.H);
  if (f === 5) { for (const y of [4, 5, 6]) dress(5, 12, y, c.H); }
  else {
    for (const y of [4, 5, 6]) dress(5, 7, y, c.H);
    dress(8, 12, 4, "M");
    for (const [y, x1] of [[5, 12], [6, 11]]) for (let x = 8; x <= x1; x++) px(g, x, y, (x + y) % 2 ? c.V : c.L); // the lace veil, two near tones
    px(g, 13, 4, c.H); px(g, 13, 5, c.H);
  }
  dress(6, 11, 7, c.H);
  dress(7, 10, 8);
  dress(6, 11, 9); for (const y of [10, 11, 12]) dress(6, 11, y);
  dress(6, 11, 13, c.T);
  dress(6, 11, 14); dress(5, 12, 15); dress(4, 13, 16, c.D, sway); dress(3, 14, 17, c.D, sway);
  dress(3, 14, 18, c.T, sway); dress(2, 15, 19, c.D, sway); dress(2, 15, 20, c.D, sway);
  dress(1, 16, 21, c.D, sway); dress(1, 16, 22, c.T, sway);
  const foot = [[5, 11], [6, 10], [7, 9], [6, 10]][f < 4 ? f : 1];
  for (const x of foot) hl(g, x, x + 1, 23, "M");
  // the arms in long gloves
  const rear = () => { px(g, 5, 9, c.D); px(g, 5, 10, c.G); px(g, 4, 11, c.G); px(g, 4, 12, c.G); px(g, 4, 13, c.G); };
  rear();
  if (f === 4) { px(g, 12, 9, c.D); hl(g, 12, 17, 10, c.G); px(g, 17, 9, c.G); }
  else if (f === 7) { px(g, 12, 9, c.D); px(g, 12, 10, c.G); hl(g, 13, 15, 11, c.G); px(g, 16, 12, c.G); }
  else if (f !== 5) { px(g, 12, 9, c.D); px(g, 12, 10, c.G); px(g, 13, 11, c.G); px(g, 13, 12, c.G); px(g, 13, 13, c.G); hl(g, 13, 14, 14, "G"); px(g, 13, 15, "G"); px(g, 14, 15, "G"); }
  else { px(g, 12, 9, c.D); px(g, 13, 10, c.G); px(g, 13, 11, c.G); px(g, 13, 12, c.G); }
  return out(g);
}
const DRESS = {
  pink: { H: "P", D: "P", T: "n", G: "n", V: "P", L: "i" },
  red: { H: "r", D: "r", T: "M", G: "M", V: "d", L: "r" },
  bw: { H: "Q", D: "Q", T: "n", G: "n", V: "Q", L: "j" },
};
const sheet = (draw, n = 8) => Array.from({ length: n }, (_, f) => draw(f));
const LADY = { pink: sheet((f) => lady(DRESS.pink, f)), red: sheet((f) => lady(DRESS.red, f)), bw: sheet((f) => lady(DRESS.bw, f)) };

// A grown-up, 12 × 22: A hair, s skin, J shirt, L trousers or skirt. 0–3
// walk, 4 the hand forward, 5 a bow, 6 stand, 7 the hand forward and low.
const EYE_ROW = 3;
function adult(f, o = {}) {
  const g = grid(12, 22), bow = f === 5, dy = bow ? 2 : 0, dx = bow ? 2 : 0;
  const R = (x0, x1, y, ch) => hl(g, x0 + dx, x1 + dx, y, ch);
  R(3, 7, dy, "A"); R(3, 8, 1 + dy, "A"); R(3, 4, 2 + dy, "A"); R(5, 8, 2 + dy, "s");
  R(3, 3, 3 + dy, "A"); R(4, 8, 3 + dy, "s"); px(g, 7 + dx, EYE_ROW + dy, "k");
  R(4, 8, 4 + dy, "s"); R(5, 7, 5 + dy, "s");
  for (let y = 6 + dy; y <= 13; y++) hl(g, 3 + (y < 8 ? dx : dx >> 1), 8 + (y < 8 ? dx : dx >> 1), y, "J");
  if (f === 4) { hl(g, 8, 11, 8, "J"); px(g, 11, 8, "s"); }
  else if (f === 7) { hl(g, 8, 9, 9, "J"); px(g, 10, 10, "J"); px(g, 11, 10, "s"); }
  else if (bow) { px(g, 9, 9, "J"); px(g, 9, 10, "J"); px(g, 9, 11, "s"); }
  else { hl(g, 2, 2, 8, "J"); px(g, 2, 9, "J"); px(g, 2, 10, "J"); px(g, 2, 11, "s"); }
  if (o.skirt) {
    for (let y = 14; y <= 19; y++) hl(g, y < 17 ? 3 : 2, y < 17 ? 8 : 9, y, "L");
    const feet = [[3, 7], [4, 6], [3, 7], [4, 6]][f < 4 ? f : 1];
    for (const x of feet) { px(g, x, 20, "L"); hl(g, x, x + 1, 21, "k"); }
  } else {
    const legs = [[3, 7], [4, 6], [3, 7], [4, 6]][f < 4 ? f : 0];
    const spread = f === 0 ? 1 : f === 2 ? -1 : 0;
    for (let y = 14; y <= 20; y++) { const k = y > 17 ? spread : 0; hl(g, legs[0] - k, legs[0] + 1 - k, y, "L"); hl(g, legs[1] + k, legs[1] + 1 + k, y, "L"); }
    hl(g, legs[0] - spread, legs[0] + 2 - spread, 21, "k"); hl(g, legs[1] + spread, legs[1] + 2 + spread, 21, "k");
  }
  return out(g);
}
const person = (wears, skin, o = {}) => tint(sheet((f) => adult(f, o)), { ...wears, s: skin }, "s");
const MEN = { man: { A: "a", J: "n", L: "M" }, manRed: { A: "a", J: "r", L: "M" }, drum: { A: "k", J: "u", L: "M" }, horn: { A: "b", J: "e", L: "a" }, host: { A: "k", J: "T", L: "a" }, guest: { A: "l", J: "R", L: "M" }, seam: { A: "k", J: "y", L: "T" } };
// The drum at the drummer's waist and the horn at the mouth are part of the body.
const withDrum = (frames) => frames.map((f, i) => stamp(f, ["a.....", ".CCCC.", "rrrrrr", "ryryry", "rrrrrr"].map((r, y) => (y === 0 && i === 4 ? ".....a" : r)), 6, 8));
const withHorn = (frames) => frames.map((f) => stamp(f, ["...G", "GGGG", "...G"], 8, 3));

// Jé farin, 14 × 28, all white, the baker: a tall cone hat with a gold band
// and a brim wider than his head, a round hood, a pale mask with a dot eye,
// a large cream apron with a flour pocket. 4 the hand raised (a wave; in the
// rain it holds the umbrella), 5 a bow.
function jefarin(f) {
  const g = grid(14, 28), bow = f === 5 ? 1 : 0, dx = f === 5 ? 2 : 0;
  const H = (x0, x1, y, ch) => hl(g, x0 + dx, x1 + dx, y + bow, ch);
  [[7, 7], [7, 7], [6, 8], [6, 8], [5, 9], [5, 9]].forEach(([a, b], y) => H(a, b, y, "n")); // the cone
  H(5, 9, 6, "G"); H(3, 11, 7, "n"); // the band, the brim
  H(4, 9, 8, "n"); for (const y of [9, 10, 11]) H(4, 10, y, "n"); H(5, 9, 12, "n"); // the hood
  for (const y of [9, 10, 11]) H(7, 10, y, "C"); // the pale mask
  H(9, 9, 9, "k"); // the eye
  for (let y = 13 + bow; y <= 21; y++) hl(g, 3, 10, y, "n");
  hl(g, 5, 8, 14, "C"); hl(g, 5, 8, 15, "C"); hl(g, 3, 10, 16, "G"); // the bib and the apron's tie
  for (let y = 17; y <= 21; y++) hl(g, 4, 9, y, "C");
  hl(g, 5, 8, 19, "b"); hl(g, 6, 7, 18, "n"); px(g, 4, 17, "n"); px(g, 9, 21, "n"); // the pocket of flour
  if (f === 4) { px(g, 11, 14, "n"); px(g, 12, 13, "n"); px(g, 12, 12, "n"); px(g, 12, 11, "n"); px(g, 12, 10, "n"); px(g, 12, 9, "C"); px(g, 13, 9, "C"); }
  else { px(g, 11, 14, "n"); px(g, 11, 15, "n"); px(g, 11, 16, "n"); px(g, 11, 17, "C"); }
  px(g, 2, 14, "n"); px(g, 2, 15, "n"); px(g, 2, 16, "n"); px(g, 2, 17, "C");
  const feet = [[4, 8], [5, 7], [4, 8], [5, 7]][f < 4 ? f : 0];
  for (const x of feet) { for (let y = 22; y <= 26; y++) hl(g, x, x + 1, y, "n"); hl(g, x, x + 2, 27, "C"); }
  return out(g);
}
const JE = sheet(jefarin);
// A child, 10 × 15.
function child(f, o) {
  const g = grid(10, 15);
  hl(g, 3, 7, 0, o.A); hl(g, 2, 7, 1, o.A); px(g, 2, 2, o.A); hl(g, 3, 7, 2, o.s); hl(g, 3, 7, 3, o.s); px(g, 6, 3, "k"); hl(g, 4, 6, 4, o.s);
  for (let y = 5; y <= 9; y++) hl(g, 3, 7, y, o.J);
  if (f === 4) { px(g, 1, 3, o.s); px(g, 2, 4, o.J); px(g, 8, 3, o.s); px(g, 8, 4, o.J); } else { px(g, 2, 6, o.J); px(g, 2, 7, o.s); px(g, 8, 6, o.J); px(g, 8, 7, o.s); }
  const legs = [[3, 6], [4, 5], [3, 6], [4, 5]][f < 4 ? f : 0];
  for (const x of legs) { for (let y = 10; y <= 13; y++) px(g, x, y, o.L); hl(g, x, x + 1, 14, "k"); }
  return out(g);
}
const KIDS = { k0: sheet((f) => child(f, { A: "a", J: "y", L: "u", s: "x" })), k1: sheet((f) => child(f, { A: "k", J: "T", L: "M", s: "z" })) };

// King Vaval on a pole between two Touloulous in black and white: a patched
// rag doll with a small crown and no face. 0–3 walk, 6 stand. low: held
// lower (a storm).
// Each bearer's arm on the pole is its own line: the copied figure loses the
// arm on that side (the back one's front arm, the front one's rear arm) and
// the bag.
const BAG = [[13, 14], [14, 14], [13, 15], [14, 15]];
const FRONT_ARM = [[12, 9], [12, 10], [13, 11], [13, 12], [13, 13], ...BAG], REAR_ARM = [[5, 9], [5, 10], [4, 11], [4, 12], [4, 13], ...BAG];
function vaval(f, low) {
  const g = grid(46, 34), a = lady(DRESS.bw, f < 4 ? f : 6), dy = low ? 4 : 0;
  const put = (rows, x, y, skip = []) => rows.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && !skip.some(([sx, sy]) => sx === i && sy === j) && px(g, x + i, y + j, ch)));
  put(a, 0, 10, FRONT_ARM);
  put(a, 28, 10, REAR_ARM);
  for (let y = 9 + dy; y <= 25; y++) hl(g, 22, 23, y, "b");
  for (const [x0, x1] of [[13, 21], [31, 24]]) { line(g, x0, 19, x1, 23, "Q"); line(g, x0, 20, x1, 24, "Q"); px(g, x1, 23, "n"); px(g, x1, 24, "n"); } // gloved hands on the pole
  const doll = ["..G.G.G..", "..GGGGG..", "..CCCCC..", "..CCCCC..", "..CCCCC..", "...CCC...", "..RRyTT..", ".RRRyTTT.", "R.RyyRT.T", "C.eeeuu.C", "..eeeuu..", "..e...u..", "..a...a.."];
  put(doll, 18, dy);
  return out(g);
}
const VAVAL = sheet((f) => vaval(f, false), 8), VAVAL_LOW = sheet((f) => vaval(f, true), 8);

// Things: a lamp on a post, a short pennant post (by the wind), a dance-floor
// strip, the cake table (0 whole, 1 a slice out), a slice, a
// dress on a stand (0 plain, 1 a ribbon on, 2 turned), a curtain, a cart.
const LAMP = [["..kkk..", ".kyyyk.", ".kyyyk.", "..kkk..", "...k...", "...k...", "...k...", "...k...", "...k...", "...k...", "...k...", "...k...", "...k...", "...k...", "..kkk.."]];
function pennants(wind, cols) {
  const g = grid(12, 18);
  for (let y = 0; y < 18; y++) px(g, 1, y, "a");
  const [tx, drop] = [[3, 4], [7, 3], [10, 2], [11, 0]][wind];
  cols.forEach((ch, k) => { const y0 = k * 6 + 1; for (let w = 0; w < 3; w++) line(g, 2, y0 + w, tx, y0 + 1 + drop, ch); });
  return out(g);
}
const PENNANTS = { mix: [0, 1, 2, 3].map((w) => pennants(w, ["y", "e", "P"])), red: [0, 1, 2, 3].map((w) => pennants(w, ["r", "M", "r"])), bw: [0, 1, 2, 3].map((w) => pennants(w, ["n", "M", "n"])) };
const FLOOR = [Array.from({ length: 3 }, (_, y) => (y === 0 ? "l".repeat(60) : y === 1 ? "bbbbbbbbbl".repeat(6) : "a".repeat(60)))];
function table(cut) {
  const g = grid(26, 14);
  hl(g, 8, 17, 2, "G"); hl(g, 6, 19, 3, "y"); hl(g, 5, 20, 4, "l"); hl(g, 5, 20, 5, "l"); hl(g, 5, 20, 6, "b");
  if (cut) { for (let y = 2; y <= 6; y++) hl(g, 17, 20, y, "."); for (let y = 3; y <= 6; y++) px(g, 16, y, "C"); }
  hl(g, 0, 25, 7, "n"); hl(g, 0, 25, 8, "n"); hl(g, 1, 24, 9, "C");
  for (let y = 10; y <= 13; y++) { px(g, 3, y, "a"); px(g, 22, y, "a"); }
  return out(g);
}
const TABLE = [table(false), table(true)];
const SLICE = [["ylll.", "lllll", "nnnnn"]];
function dressStand(f) {
  const g = grid(20, 26), a = lady({ H: ".", D: "P", T: "n", G: ".", V: ".", L: "." }, f === 2 ? 1 : 6);
  for (let y = 9; y <= 22; y++) [...a[y]].forEach((ch, x) => ch !== "." && ch !== "M" && ch !== "G" && px(g, x + 1, y - 2, ch));
  hl(g, 9, 10, 5, "b"); hl(g, 9, 10, 6, "b"); for (let y = 21; y <= 24; y++) hl(g, 9, 10, y, "b"); hl(g, 5, 14, 25, "a");
  if (f >= 1) { hl(g, 7, 12, 11, "G"); px(g, 8, 12, "G"); px(g, 11, 12, "G"); px(g, 7, 13, "G"); px(g, 12, 13, "G"); }
  return out(g);
}
const DRESS_F = [0, 1, 2].map(dressStand);
const CURTAIN = [Array.from({ length: 26 }, (_, y) => (y === 0 ? "a".repeat(12) : "uvuuvuuvuuvu"))];
function cart(f) {
  const g = grid(26, 16);
  hl(g, 3, 22, 6, "G"); for (let y = 7; y <= 10; y++) hl(g, 2, 23, y, y < 9 ? "P" : "T");
  for (const x of [5, 11, 17]) { hl(g, x, x + 2, 4, "y"); hl(g, x, x + 2, 5, "e"); px(g, x + 1, 3, "r"); }
  // the wheels: a spoke through the hub, turned an eighth of a turn a frame
  const [sx, sy] = [[0, 1], [1, 1], [1, 0], [1, -1]][f % 4];
  for (const cx of [6, 19]) {
    hl(g, cx - 1, cx + 1, 11, "k"); for (let y = 12; y <= 14; y++) hl(g, cx - 2, cx + 2, y, "k"); hl(g, cx - 1, cx + 1, 15, "k");
    px(g, cx, 13, "l"); px(g, cx + sx, 13 - sy, "l"); px(g, cx - sx, 13 + sy, "l");
  }
  return out(g);
}
const CART = sheet(cart);
// The walk cycle (four frames) is half a turn of the spoke: half the wheel's
// round (5 art px across, 10 px on screen: about 16 px) a cycle.
const CART_CYCLE = Math.round((Math.PI * 10 / 2 / 46) * 1000);
const NOTE = [["...k.", "...kk", "...k.", ".kkk.", "kkkk.", ".kk.."]];

const A = (frames, o = {}) => ({ frames, pal: TL_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const eyes = (skip) => (f, i) => (skip.includes(i) ? null : [EYE_ROW, 5, 8]);
const MAN_PLAIN = sheet((f) => adult(f)), SKIRT_PLAIN = sheet((f) => adult(f, { skirt: true }));
const ART = {
  lady_pink: A(LADY.pink), lady_red: A(LADY.red), lady_bw: A(LADY.bw),
  jefarin: A(JE), vaval: A(VAVAL), vavalLow: A(VAVAL_LOW), cart: A(CART),
  k0: A(KIDS.k0), k1: A(KIDS.k1),
  lamp: A(LAMP), pennMix: A(PENNANTS.mix), pennRed: A(PENNANTS.red), pennBw: A(PENNANTS.bw), floor: A(FLOOR, { ring: false }),
  table: A(TABLE), slice: A(SLICE), dress: A(DRESS_F), curtain: A(CURTAIN), note: A(NOTE, { ring: false }),
  ladySnow: strip(snowTop(LADY.pink, { rel: true })), jeSnow: strip(snowTop(JE, { rel: true })), manSnow: strip(snowTop(MAN_PLAIN, { rel: true })),
  // Vaval: snow on the doll and on both bearers' hoods (their tops at row 10)
  kidSnow: strip(snowTop(KIDS.k0, { rel: true })), vavalSnow: strip(snowTop(VAVAL, { maxRow: 12 })), vavalLowSnow: strip(snowTop(VAVAL_LOW, { maxRow: 12 })),
  manShades: strip(shadesOn(MAN_PLAIN, eyes([5]))),
};
for (const [who, wears] of Object.entries(MEN)) SKINS.forEach((s, i) => {
  const frames = person(wears, s, { skirt: who === "seam" });
  ART[who + i] = A(who === "drum" ? withDrum(frames) : who === "horn" ? withHorn(frames) : frames);
});
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene per day and cell (the small hours, dawn, morning, afternoon,
// dusk, evening); a list takes turns, the first opening.
const TURNS = Object.freeze(["parade", "jefarin"]);
const SCENES = Object.freeze({
  fri: ["band", "band", "cake", "cake", "cake", "arrive"],
  sat: ["ball", "home", "dress", "dress", "arrive", "ball"],
  sun: ["ball", "home", "band", TURNS, "parade", "home"],
  mon: ["ball", "home", "band", "band", "band", "band"],
  tue: ["redblack", "redblack", "redblack", "redblack", "redblack", "redball"],
  wed: ["redball", "vaval", "vaval", "vaval", "vaval", "vaval"],
});
const INDOOR = new Set(["ball", "redball", "cake", "dress"]);
function rowOf(ctx) {
  if (ctx.part !== "lead") return ["sun", "mon", "tue", "wed"][Math.max(0, Math.min(3, ctx.dayIndex | 0))];
  return (ctx.daysToDay ? ctx.daysToDay === 1 : (ctx.dayIndex | 0) >= 1) ? "sat" : "fri";
}
const dressOf = (row, scene) => (scene === "redblack" || scene === "redball" ? "red" : scene === "vaval" ? "bw" : "pink");
// → { row, cell, scene, opener, now, stage (what stands on the card), indoor,
// dress, wind }. st: what the date has seen ({ turns: scenes of a cell that
// takes turns played to the end (Sunday afternoon's own count),
// cake: a slice cut, ribbon: the ribbon on }).
function plan(ctx, st) {
  st = st || {};
  const row = rowOf(ctx), c = cell(ctx), v = SCENES[row][c], list = Array.isArray(v);
  const opener = list ? v[0] : null, scene = list ? v[1] : v, now = list && !((st.turns | 0) % 2) ? opener : scene;
  return { row, cell: c, scene, opener, now, stage: list ? "jefarin" : scene, indoor: INDOOR.has(now), dress: dressOf(row, now), wind: windOf(ctx) };
}
const sceneOf = (ctx, st) => plan(ctx, st).now;

// ---- the stage: what stands on one card. W: its width; res: the figures
// standing (lx: centre, from the stage's back end; d: facing, 1 = towards
// the open end); props: the things, drawn first.
function layout(P, st) {
  const lamp = (lx) => ({ sp: "lamp", lx, lamp: true });
  const penn = (lx, k) => ({ sp: k, lx, wind: true });
  const drum = { key: "drum", sp: "drum0", lx: 20, d: 1 };
  switch (P.stage) {
    case "ball": case "redball": return { W: 176, props: [{ sp: "floor", lx: 116, floor: true }], res: [drum, { key: "horn", sp: "horn1", lx: 46, d: 1 }, { key: "man", sp: P.stage === "redball" ? "manRed2" : "man0", lx: 76, d: 1 }] };
    case "cake": return { W: 132, props: [{ sp: "table", lx: 36, f: st.cake ? 1 : 0 }], res: [{ key: "host", sp: "host1", lx: 82, d: -1 }] };
    case "dress": return { W: 112, props: [{ sp: "curtain", lx: 16 }, { sp: "dress", lx: 40, f: st.ribbon ? 1 : 0, key: "dress" }], res: [{ key: "seam", sp: "seam2", lx: 76, d: -1 }] };
    case "arrive": case "home": return { W: 80, props: [lamp(62)], res: [{ ...drum, lx: 24 }] };
    case "jefarin": return { W: 132, props: [], res: [{ key: "kid0", sp: "k0", lx: 22, d: 1, kid: true }, { key: "je", sp: "jefarin", lx: 66, d: 1, je: true }] };
    case "parade": return { W: 72, props: [penn(56, "pennMix")], res: [drum] };
    case "redblack": return { W: 72, props: [penn(56, "pennRed")], res: [drum] };
    case "vaval": return { W: 72, props: [penn(56, "pennBw")], res: [drum] };
    default: return { W: 72, props: [penn(56, "pennMix")], res: [drum] };
  }
}
const STAGE_H = 60;
// A visit's card: the stage plus room beside it for a Touloulou (40 px) and
// 12 px, on one side at least wherever the stage slides (8 px insets).
const VISIT_ROOM = 120;
const snowOf = (r) => (r.je ? "jeSnow" : r.kid ? "kidSnow" : "manSnow");
// The stage as a decoration: the props, then the figures not taken up by a
// scene (data.away), in the weather's look (indoors: none).
function drawStage(box, S, ctx) {
  const d = box.data, L = d.lay, look = LOOKS.of(ctx, { indoor: d.indoor }), flip = d.mirror, W = L.W;
  const x = (lx, w) => (flip ? W - lx : lx) - w / 2;
  let html = "";
  for (const p of L.props) {
    const sp = S[p.sp], f = p.wind ? d.wind : p.key === "dress" ? d.dressF : p.f || 0;
    if (p.lamp && lampsLit(ctx)) html += steadyGlowHtml(LAMP_GLOW, (flip ? W - p.lx : p.lx), STAGE_H - sp.h + 8, { opacity: 0.8, attrs: "data-lamp-glow" });
    html += frameHtml(sp, f, x(p.lx, sp.w), STAGE_H - (p.floor ? 4 : sp.h), { flip, attrs: `data-prop="${p.sp}"` });
  }
  const wet = look.acc === "umbrella", rest = (r) => (r.je && wet ? ACT : STAND);
  for (const r of L.res) {
    if (d.away[r.key]) continue;
    const sp = S[r.sp], left = x(r.lx, sp.w), mirrored = (r.d < 0) !== flip;
    html += frameHtml(sp, rest(r), left, STAGE_H - sp.h, { flip: mirrored, attrs: `data-res="${r.key}"` });
  }
  box.el.innerHTML = html;
  for (const r of L.res) {
    const win = box.el.querySelector(`[data-res="${r.key}"] > div`);
    if (!win) continue;
    const sp = S[r.sp], left = x(r.lx, sp.w), add = (s) => win.insertAdjacentHTML("beforeend", imgHtml(s, 0, 0, { style: `transform:translateX(${-rest(r) * s.w}px)` }));
    if (look.acc === "snow") add(S[snowOf(r)]);
    if (look.acc === "shades" && !r.je && !r.kid) add(S.manShades);
    const u = wet && (r.je || r.kid) && umbOf(r.sp);
    if (u) { // Jé farin and the child under umbrellas, as when they act
      const um = sharedArt().umbrella, mirrored = (r.d < 0) !== flip;
      box.el.insertAdjacentHTML("beforeend", imgHtml(um, mirrored ? left + sp.w - u[0] - um.w : left + u[0], STAGE_H - sp.h + u[1], { attrs: 'data-res-umbrella=""' }));
    }
  }
}
// The stage of this sequence: kept while its scene and its look hold,
// replaced when they change. On the widest-enough card with room; null
// without cards.
async function stageFor(X) {
  const { run, ctx, P, S, W } = X, L = layout(P, X.st), indoor = P.stage === "ball" || P.stage === "redball" || P.stage === "cake" || P.stage === "dress";
  const key = [P.stage, indoor ? "in" : LOOKS.of(ctx).acc, P.wind, lampsLit(ctx)].join(" ");
  const old = propLive(W.stage);
  if (old && W.key === key) {
    // the same stage: what the date has seen since it was made
    const t = old.data.lay.props, now = L.props;
    now.forEach((p, i) => { if (p.f !== undefined && t[i]) t[i].f = p.f; });
    if (P.stage === "dress") old.data.dressF = X.st.ribbon ? 1 : 0;
    if (boxesOf(old).length) DECOR.redraw(old);
    return { d: old, L };
  }
  if (old) await DECOR.retire(old);
  W.stage = null;
  const wet = !indoor && LOOKS.of(ctx).acc === "umbrella" && P.stage === "jefarin";
  // a visit walks beside the stage: a card with room for her on one side
  const visit = P.now === "arrive" || P.now === "home" || P.now === "band";
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= STAGE_H + (wet ? 22 : 0) && c.width >= L.W + (visit ? VISIT_ROOM : 24));
  const c = cards.length && pickCard(cards, L.W, { room: STAGE_H, rnd: () => 0 });
  if (!c) return { d: null, L };
  const d = run.decorate({
    id: "tl-stage", zone: "centre-top", at: 0.5, w: L.W, h: STAGE_H, inset: 8, sink: 2,
    ...(wet ? { reach: 24 } : {}),
    data: { el: c.el, lay: L, away: {}, mirror: null, indoor, wind: P.wind, dressF: X.st.ribbon ? 1 : 0 },
    pick: (list, dec) => list.filter((k) => k.el === dec.data.el),
    draw: (box) => {
      // the back end (musicians, table) stands on the card's nearer edge
      if (box.data.mirror === null) box.data.mirror = box.x + box.w / 2 > box.card.left + box.card.width / 2 + 2;
      drawStage(box, S, run.ctx());
    },
    grow: (box) => fadeIn(box, 500),
  });
  W.stage = d;
  W.key = key;
  return { d, L };
}
// Where the stage is on screen: its box on a card, else along the bottom edge
// (at: 0 the left side, 0.5 the middle). sx(lx) → x; y the feet; M 1 or -1.
function place(d, L, at = 0) {
  const box = d && firstBox(d);
  if (box) {
    const M = box.data.mirror ? -1 : 1, x0 = box.x;
    return { box, M, y: box.y + box.h - 2, sx: (lx) => x0 + (M > 0 ? lx : L.W - lx) };
  }
  const x0 = Math.round(at ? Math.max(4, (innerWidth - L.W) * at) : 8);
  return { box: null, M: 1, y: innerHeight - 2, sx: (lx) => x0 + lx };
}
// A scene on the stage: castPass with one leg under the stage (tied), or at
// the bottom edge (fixed). script(C, at, leg): at.take(key, look, f) gives a
// figure standing there as an actor (the decoration's picture goes), in frame
// f (STAND). Without cards the stage's things (the table, the dress on its
// stand, the curtain, the lamp, the pennants, the floor) stand along the
// bottom edge as pictures of their own at their places; at.frame(sp, f) sets
// a thing's frame on the stage or there.
async function onStage(X, script, o = {}) {
  const { run, S } = X, { d, L } = await stageFor(X);
  const P0 = place(d, L, o.at);
  const card = P0.box && P0.box.card;
  const leg = card ? { c: card, x0: card.l + 8, x1: card.r - 8, y: P0.y } : null;
  const taken = [];
  try {
    return await castPass(run, { legs: leg ? [leg] : null, stand: STAND, speed: X.speed, cycle: X.cycle }, async (C) => {
      const at = { ...P0, L, C, leg, d }, things = {};
      if (!at.box) for (const p of L.props) {
        const lit = p.lamp && lampsLit(X.ctx), t = C.actor(S[p.sp], p.sp, { dress: (el) => { if (lit) el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(LAMP_GLOW, S[p.sp].w / 2, 8, { opacity: 0.8, attrs: "data-lamp-glow" })); } });
        C.place(t, at.sx(p.lx), at.y, 1);
        C.pose(t, p.wind ? X.P.wind : p.key === "dress" ? (X.st.ribbon ? 1 : 0) : p.f || 0, 1);
        things[p.sp] = t;
      }
      at.frame = (sp, f) => {
        if (!at.box) { if (things[sp]) C.pose(things[sp], f, 1); return; }
        if (sp === "dress") d.data.dressF = f;
        else for (const lay of [L, d.data.lay]) { const p = lay.props.find((q) => q.sp === sp); if (p) p.f = f; }
        DECOR.redraw(d);
      };
      at.take = (key, look, f = STAND) => {
        const r = L.res.find((q) => q.key === key), a = figure(X, C, r.sp, { name: nameOf(r), look: look || (X.P.indoor ? X.inLook : X.look), glow: 0 });
        C.place(a, at.sx(r.lx), at.y, r.d * at.M);
        C.pose(a, f, r.d * at.M);
        if (at.box) { taken.push(key); d.data.away[key] = true; DECOR.redraw(d); }
        return a;
      };
      // without cards nothing is drawn: the other figures stand as actors
      at.rest = (...keys) => (at.box ? [] : L.res.filter((r) => keys.includes(r.key)).map((r) => at.take(r.key)));
      await script(C, at, leg);
    });
  } finally {
    if (d && !d.dead) { for (const k of taken) delete d.data.away[k]; DECOR.redraw(d); }
  }
}
const nameOf = (r) => (r.je ? "jefarin" : r.kid ? "child" : r.key);

// ---- the figures
const speeds = (look, v) => { const k = look.hurry ? LOOKS.HURRY : 1; return { speed: v * k, cycle: 480 / k }; };
// Where the shared umbrella goes on a figure, [x, y] in px from its top left
// (one art px is 2 px; both pictures have the same 1 px ring): its shaft
// (the umbrella's column 8) runs down beside the head, never over it, and
// ends at the front hand. The Touloulou: column 15, ending by her glove and
// bag (13–14, rows 13–15); Jé farin: column 13, ending in the hand he raises
// (frame 4), the canopy above his cone; a child: column 9, ending by the
// front hand (8, 7); a grown-up: column 1, by the hand at 2, 11. Musicians
// and Vaval's bearers have their hands full: none.
const UMB = { lady: [14, -6], jefarin: [10, -16], kid: [2, -20], adult: [-14, -14] };
const umbOf = (kind) => (kind.startsWith("drum") || kind.startsWith("horn") || kind.startsWith("vaval") || kind === "cart" ? null
  : kind.startsWith("lady") ? UMB.lady : kind === "jefarin" ? UMB.jefarin : kind === "k0" || kind === "k1" ? UMB.kid : UMB.adult);
// One actor in the weather's look. kind: a sprite name; o.name, o.look,
// o.glow (its size; 0: none). A figure who comes and goes glows less than the
// lamp (LAMP_GLOW); one of the stage's figures never glows, taken as an actor
// or standing in the decoration.
const FIGURE_GLOW = 30, LAMP_GLOW = 48;
function figure(X, C, kind, o = {}) {
  const { run, S } = X, sp = S[kind], look = o.look || X.look, covered = kind.startsWith("lady") || kind === "jefarin" || kind.startsWith("vaval");
  const kid = kind === "k0" || kind === "k1", cart = kind === "cart";
  const snow = kind.startsWith("lady") ? "ladySnow" : kind === "jefarin" ? "jeSnow" : kind === "vavalLow" ? "vavalLowSnow" : kind === "vaval" ? "vavalSnow" : kid ? "kidSnow" : "manSnow";
  return C.actor(sp, o.name || kind, {
    ...(cart ? { cycle: CART_CYCLE / (look.hurry ? LOOKS.HURRY : 1) } : {}),
    dress: (el) => {
      if (cart) return;
      LOOKS.dress(run, el, look, {
        umbrella: umbOf(kind),
        strips: { snow: S[snow], shades: covered || kid ? null : S.manShades },
        glow: o.glow === undefined ? FIGURE_GLOW : o.glow, mouth: covered || kid ? null : [4, 10],
      });
    },
  });
}
// A tune: a note from each musician.
function notes(X, list) {
  for (const a of list) if (shown(a.el)) rise(X.run, a.el, X.S.note, a.w / 2 + 6, 6, { up: 16, ms: 1200 });
}

// ---- the ball: she asks, he takes her hand, they dance, they part with a
// bow and she walks on
async function ballScene(X) {
  return onStage(X, async (C, at) => {
    at.rest("drum", "horn");
    const man = at.take("man"), her = figure(X, C, "lady_" + X.P.dress, { name: "touloulou", look: X.inLook });
    const { sx, y, M } = at, out1 = 156;
    C.place(her, sx(out1), y, -M);
    C.pose(her, STAND, -M);
    await $(C.move(her.el, [{ ...C.at(her, sx(out1), y), opacity: 0 }, { ...C.at(her, sx(out1), y), opacity: 1 }], 500));
    await $(C.walk(her, at.leg, sx(112), 36));
    C.pose(her, ACT, -M); // her gloved hand, held out
    await $(C.wait(3000));
    C.pose(man, ACT, M);
    await $(C.wait(900));
    C.pose(her, HOLD, -M);
    C.pose(man, HOLD, M);
    const glide = async (to, ms) => {
      const move = (a, x) => { const x0 = a.x; a.x = x; return C.move(a.el, [C.at(a, x0, y), C.at(a, x, y)], ms, "ease-in-out"); };
      return (await Promise.all([move(man, sx(to)), move(her, sx(to + 36))])).every(Boolean);
    };
    await $(glide(96, 1500)); // she leads him onto the floor
    for (let i = 0; i < 6; i++) { // three slow turns, she on the leading side
      C.pose(her, i % 2 ? HOLD : SPECIAL, -M);
      if (at.box && i % 2 === 0) puff(X.run, sx(30), y - 46, { n: 2, spread: 14, colour: TL_PAL.G, ms: 800 });
      await $(glide(i % 2 ? 90 : 102, 1250));
    }
    await $(glide(96, 500));
    C.pose(her, STAND, -M);
    C.pose(man, SPECIAL, M); // a small bow, and hers
    nod(X.run, her);
    await $(C.wait(1100));
    C.pose(man, STAND, -M); // he turns to the band as she walks on
    await $(C.walk(her, at.leg, sx(out1), 36));
    await $(C.move(her.el, [{ ...C.at(her, her.x, y), opacity: 1 }, { ...C.at(her, her.x, y), opacity: 0 }], 500));
    await $(C.walk(man, at.leg, sx(76), 36));
    C.pose(man, STAND, M);
  }, { at: 0.5 });
}

// ---- the kings' cake
async function cakeScene(X) {
  const { run, S, D } = X;
  return onStage(X, async (C, at) => {
    const { sx, y, M } = at, host = at.take("host", X.inLook);
    const g = figure(X, C, "guest2", { name: "guest", look: X.inLook });
    C.place(g, sx(116), y, -M);
    C.pose(g, STAND, -M);
    await $(C.move(g.el, [{ ...C.at(g, g.x, y), opacity: 0 }, { ...C.at(g, g.x, y), opacity: 1 }], 700));
    await $(C.hold([[host, [ACT, STAND]]], 1500, 350)); // he cuts, facing the table
    at.frame("table", 1);
    diaryMark(D, "cake"); // the slice is cut where it can be seen
    // he turns to the guest with the slice in his hand; the guest takes it
    C.pose(host, ACT, M);
    const held = wearFrame(host.el, S.slice, 20, 22, "slice");
    await $(C.wait(900));
    C.pose(g, ACT, -M);
    await $(C.wait(400));
    held.remove();
    const slice = wearFrame(g.el, S.slice, 20, 22, "slice");
    C.pose(host, STAND, M);
    await $(C.wait(1200));
    // the charm found: a gold sparkle and a little hop
    puff(run, g.x, y - 50, { n: 5, spread: 14, colour: TL_PAL.G, ms: 900 });
    bob(run, g, [0, -5, 0], 450);
    await $(C.wait(2600));
    await $(C.move(g.el, [{ ...C.at(g, g.x, y), opacity: 1 }, { ...C.at(g, g.x, y), opacity: 0 }], 700));
    slice.remove();
    C.pose(host, STAND, -M); // back to the table
    await $(C.wait(600));
  });
}

// ---- the dress on its stand
async function dressScene(X) {
  const { run, D } = X;
  return onStage(X, async (C, at) => {
    const { M, sx, y } = at, s = at.take("seam", X.inLook);
    for (let i = 0; i < 6; i++) {
      C.pose(s, i % 2 ? STAND : ACT, -M);
      if (i % 2) puff(run, sx(52), y - 34, { n: 1, spread: 4, colour: TL_PAL.G, ms: 500 });
      await $(C.wait(550));
    }
    const set = (f) => at.frame("dress", f);
    set(1);
    diaryMark(D, "ribbon");
    await $(C.wait(900));
    C.pose(s, ACT, -M);
    set(2); // the skirt turned on the stand
    await $(C.wait(1300));
    set(1);
    C.pose(s, STAND, -M);
    await $(C.wait(900));
  });
}

// ---- the visits on the stage's card: the horn player's tune, a Touloulou
// arriving, a Touloulou going home. They walk on the free side of the card.
async function visitScene(X) {
  const { P } = X, arrive = P.now === "arrive", home = P.now === "home";
  return onStage(X, async (C, at, leg) => {
    const [drum] = at.box ? [at.take("drum")] : at.rest("drum");
    const { M, y, box } = at, kind = P.now === "band" ? "horn0" : "lady_" + P.dress;
    const a = figure(X, C, kind, { name: P.now === "band" ? "horn" : "touloulou" });
    const half = a.w / 2 + 6;
    let side, near, far;
    if (box) {
      const c = box.card, left = box.x - c.l, right = c.r - (box.x + box.w);
      side = right >= left ? 1 : -1; // the side of the stage with the most card
      near = side > 0 ? box.x + box.w + half : box.x - half; // always beside the stage, never in it
      far = side > 0 ? Math.max(near, c.r - half) : Math.min(near, c.l + half);
    } else {
      side = 1;
      near = at.sx(at.L.W) + half;
      far = innerWidth + a.w;
    }
    const ex = { ...(box ? leg : edgeLeg(-1)), y };
    const face = -side;
    const appear = async (x) => { C.place(a, x, y, face); C.pose(a, STAND, face); return C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], 600); };
    const vanish = () => C.move(a.el, [{ ...C.at(a, a.x, y), opacity: 1 }, { ...C.at(a, a.x, y), opacity: 0 }], 700);
    if (home) {
      await $(appear(near));
      await $(C.wait(900));
      C.pose(drum, ACT, side * 1);
      await $(C.wait(700));
      C.pose(drum, STAND, side);
      await $(C.walk(a, ex, far, 38));
      await $(vanish());
    } else {
      if (box) await $(C.drop(a, ex, far, face)); else C.place(a, far, y, face), a.el.style.opacity = "";
      await $(C.walk(a, ex, near, arrive ? 38 : 45));
      C.pose(a, STAND, face);
      C.pose(drum, STAND, side);
      if (arrive) {
        await $(C.wait(1200));
        C.pose(drum, ACT, side);
        await $(C.wait(2200));
        C.pose(drum, STAND, side);
        await $(vanish()); // she goes in
      } else {
        for (let i = 0; i < 8; i++) {
          C.pose(drum, i % 2 ? STAND : ACT, side);
          C.pose(a, i % 4 < 2 ? STAND : HOLD, face);
          if (i % 2 === 0) notes(X, [drum, a]);
          await $(C.wait(550));
        }
        await $(C.walk(a, ex, far, 45));
        await $(vanish());
      }
    }
  });
}

// ---- Jé farin and the children: they hop beside him and never touch him.
// In the rain he keeps his hand raised, holding his umbrella (no wave, no bow).
async function jefarinScene(X) {
  return onStage(X, async (C, at) => {
    const wet = X.look.acc === "umbrella";
    const { sx, y, M } = at, je = at.take("je", null, wet ? ACT : STAND), k0 = at.take("kid0"), k1 = figure(X, C, "k1", { name: "child" });
    C.place(k1, sx(112), y, -M);
    C.pose(k1, STAND, -M);
    await $(C.move(k1.el, [{ ...C.at(k1, k1.x, y), opacity: 0 }, { ...C.at(k1, k1.x, y), opacity: 1 }], 600));
    for (let i = 0; i < 5; i++) {
      C.pose(je, i % 2 && !wet ? STAND : ACT, i % 2 ? M : -M); // he turns to the child who hops
      C.pose(k0, i % 2 ? STAND : ACT, M);
      C.pose(k1, i % 2 ? ACT : STAND, -M);
      bob(X.run, i % 2 ? k1 : k0, [0, -10, 0], 600);
      await $(C.wait(1000));
    }
    C.pose(je, wet ? ACT : SPECIAL, M);
    C.pose(k0, STAND, M);
    C.pose(k1, STAND, -M);
    await $(C.wait(1500));
    C.pose(je, ACT, M);
    await $(C.wait(1200));
    C.pose(je, wet ? ACT : STAND, M); // as he stands on the card
    await $(C.move(k1.el, [{ ...C.at(k1, k1.x, y), opacity: 1 }, { ...C.at(k1, k1.x, y), opacity: 0 }], 600));
  });
}

// ---- the walks over the cards: the parade, red and black, Vaval carried off
// The cards a walk may use: all but the stage's, and in the stage's row only
// those on one side of it (no jump goes over the stage).
function walkCards(run, d) {
  const all = DECOR.forPass(run.owner), box = d && firstBox(d);
  if (!box) return all;
  const c = box.card, row = all.filter((k) => k.el !== c.el && Math.abs(k.top - c.top) < 30);
  const left = row.filter((k) => k.l < c.l), right = row.filter((k) => k.l > c.l);
  const drop = new Set([c.el, ...(left.length >= right.length ? right : left).map((k) => k.el)]);
  return all.filter((k) => !drop.has(k.el));
}
function walkersOf(P, ctx, phone) {
  if (P.now === "vaval") return [{ kind: ctx.family === "storm" || ctx.family === "exceptional" ? "vavalLow" : "vaval", name: "vaval" }];
  const calm = ctx.family !== "storm" && ctx.family !== "exceptional";
  const n = P.now === "redblack" ? (phone ? 2 : 3) : phone ? 2 : 3;
  const list = Array.from({ length: n }, () => ({ kind: "lady_" + P.dress, name: "touloulou" }));
  if (P.now === "parade") {
    list.push({ kind: "horn1", name: "horn" });
    if (calm && !phone) list.unshift({ kind: "cart", name: "float" });
  }
  return list;
}
async function walkScene(X) {
  const { run, ctx, P, side, phone } = X, { d } = await stageFor(X);
  const cards = walkCards(run, d).filter((c) => c.room >= 70);
  let legs = routeVia(run, { side, room: 70, max: 3, cards });
  if (!legs && cards.length === 1 && d && firstBox(d) && cards[0].width >= 220) legs = [cardLeg(cards[0], side, 26)];
  // The float only rolls: on the cards it goes along one leg alone (the
  // first, else the longest; none shorter than 90 px), fading in at its
  // start and out at its end, never dropping in or hopping; along the bottom
  // edge it leads the group, which crosses the screen without a hop.
  let kinds = walkersOf(P, ctx, phone);
  const len = (L) => Math.abs(L.x1 - L.x0), ROLL_MIN = 90;
  const float = legs && kinds.some((q) => q.kind === "cart") ? (len(legs[0]) >= ROLL_MIN ? legs[0] : legs.reduce((a, b) => (len(b) > len(a) ? b : a))) : null;
  if (legs) kinds = kinds.filter((q) => q.kind !== "cart");
  const roll = float && len(float) >= ROLL_MIN ? float : null;
  return castPass(run, { legs, side, stand: STAND, ...speeds(X.look, P.now === "vaval" ? 34 : 46) }, async (C) => {
    let rolling = null;
    if (roll) {
      const cart = figure(X, C, "cart", { name: "float" }), dir = legDir(roll), y = roll.y;
      C.place(cart, roll.x0, y, dir);
      C.pose(cart, STAND, dir);
      rolling = (async () => {
        if (!(await C.move(cart.el, [{ ...C.at(cart, roll.x0, y), opacity: 0 }, { ...C.at(cart, roll.x0, y), opacity: 1 }], 600))) return false;
        if (!(await C.walk(cart, roll, roll.x1))) return false;
        return C.move(cart.el, [{ ...C.at(cart, cart.x, y), opacity: 1 }, { ...C.at(cart, cart.x, y), opacity: 0 }], 600);
      })();
      // the group drops in once the float is a gap ahead
      if (!(await C.wait(600 + (56 / speeds(X.look, 46).speed) * 1000))) return;
    }
    const M = kinds.map((k) => ({ a: figure(X, C, k.kind, { name: k.name }) }));
    const k = legs ? Math.min(1, legs.length - 1) : 0, L = legs ? legs[k] : edgeLeg(side);
    const stops = [{ leg: k, x: legs ? onLeg(L, (L.x0 + L.x1) / 2 + legDir(L) * 30) : innerWidth / 2, action: async () => {
      const dir = legDir(L);
      if (P.now === "vaval") return C.wait(2500);
      // the Touloulous turn; the horn player keeps his horn up and stands
      for (const f of [SPECIAL, STAND]) if (!(await C.hold(M.filter((m) => m.a.el.dataset.sfActor !== "float").map((m) => [m.a, m.a.el.dataset.sfActor === "horn" ? STAND : f, dir]), 900))) return false;
      return true;
    } }];
    if (kinds.some((q) => q.name === "horn")) (async () => { while (!C.done && !C.halted && !run.dead) { notes(X, M.filter((m, i) => kinds[i].name === "horn").map((m) => m.a)); if (!(await run.sleep(900))) return; } })();
    await groupPass(C, legs, M, { side, stops, stand: STAND, formation: "trail", gap: 56, wait: 20000 });
    if (rolling) await rolling;
  });
}

// ---- one sequence
const PLAY = { ball: ballScene, redball: ballScene, cake: cakeScene, dress: dressScene, band: visitScene, arrive: visitScene, home: visitScene, jefarin: jefarinScene, parade: walkScene, redblack: walkScene, vaval: walkScene };
async function play(run, ctx) {
  const S = sprites(), W = run.tl || (run.tl = { pass: 0 }), D = diaryOf(run, "tlDate");
  const P = plan(ctx, D.st), look = LOOKS.of(ctx);
  const X = { run, S, ctx, P, D, W, st: D.st, side: W.pass++ % 2 ? -1 : 1, phone: innerWidth < 600, look, inLook: LOOKS.of(ctx, { indoor: true }), ...speeds(look, 40) };
  if (!(await run.settle(1500))) return;
  const ok = await PLAY[P.now](X);
  if (ok !== false && !run.halted && P.opener) diaryMark(D, "turns", (D.st.turns | 0) + 1); // a turn seen to the end
  await run.sleep(1200 + Math.random() * 800);
}

defineSeason({
  id: "touloulou-fr",
  name: "Carnaval de Guyane",
  aka: ["bal paré-masqué"],
  since: "0.3.4",
  cultures: ["france"],
  region: "Guyane",
  date: DATE.westernEaster(-49, 4), // Dimanche gras to Ash Wednesday
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a Touloulou", select: '[data-sf-actor="touloulou"]' },
    decor: { name: "the stage", id: "tl-stage", min: 1 },
  },
  internals: { ART, TL_PAL, SCENES, LADY, JE, VAVAL, DRESS, UMB, umbOf, WALK, ACT, SPECIAL, STAND, HOLD, sprites, plan, sceneOf, rowOf, layout, walkersOf },
});
} // end of the show's own code
}
