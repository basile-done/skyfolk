// Skyfolk 0.3.1, show file "lei-day-us": built from src/seasons/lei-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "lei-day-us";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, WIND_SWAY, bob, cardLeg, castPass, cell, defineSeason, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, lampsLit, lazyArt, legDir, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, safe, setDecor, snowTop, steadyGlowHtml, sway, sweat, windOf } = K;
{ // the show's own code
// lei-day-us: Lei Day (Hawaiʻi, 1 May: a lei strung on a long needle and laid over a friend's shoulders, the court of eight in the islands' colours, the contest lei on a rail, hula to ukulele and steel guitar; the morning after, lei laid one by one on a plain stone tomb)
//
// Everyone makes, wears and gives lei, the garlands of flowers or shells,
// on 1 May. Each sequence is one vignette on one card (the music in the
// afternoon on a second one): before the day is light a lei is strung and
// given; in the morning the court of eight walks in, each in one island's
// colour with its lei; in the afternoon the contest lei hang on a rail and
// the music plays for the hula; at dusk and in the evening the music goes
// on under a lamp. On 2 May the lei are laid quietly on a stone tomb in
// the morning, worn still in the afternoon and kept on a door at night.
// The flowers answer the weather: they sway and shed petals in the wind,
// hang wet in the rain, are kept fresh with water in the heat, and carry a
// little snow (or rime) where they hang, so the colours stand out on white.

// ---- colours
// The island colours, in the order of the court: Hawaiʻi red lehua, Maui
// pink lokelani, Oʻahu yellow ʻilima, Molokaʻi green kukui, Lānaʻi orange
// kaunaʻoa, Kahoʻolawe silver-grey hinahina, Kauaʻi purple mokihana, Niʻihau
// white shells. Each: [the flower, its shade, the dress or shirt, its print].
const ISLES = [
  ["#e0383a", "#a61e2a", "#a8262e", "#e0606a"], ["#f592b6", "#c95584", "#cf5f8c", "#f6b4cc"],
  ["#f7c835", "#cf8a1a", "#d49a18", "#f6dc7a"], ["#74b84e", "#3e7a30", "#3f8a3a", "#8ec86a"],
  ["#f58a2a", "#bf5a14", "#c9661c", "#f6b070"], ["#d6dbd8", "#879290", "#8f9894", "#c3c9c6"],
  ["#a066d0", "#64358e", "#6a3c96", "#a27ec2"], ["#fdfaf0", "#a59c88", "#e6dfcc", "#c9bfa6"],
];
const LEI_OF = { red: 0, pink: 1, yellow: 2, green: 3, orange: 4, silver: 5, purple: 6, white: 7 };
const LD_PAL = {
  ...PAL, N: "#22170f", s: "#c68a5e", q: "#9a6644", T: "#2f7f8a", p: "#f2c443", K: "#2f7f8a", J: "#e2d6b8",
  L: "#f7c835", M: "#cf8a1a", B: "#7a4e2c", b: "#c08a52", i: "#c9d2dc", w: "#f4f1e8", g: "#9ad0ff", G: "#2f7fd6",
};
const pal = (o) => ({ ...LD_PAL, ...o });
const lei = (k) => ({ L: ISLES[LEI_OF[k]][0], M: ISLES[LEI_OF[k]][1] });
// the people: the lei maker (a teal print dress), two friends, a visitor, the
// musicians and the dancers; each lei its own colour
const SKIN = ["#c68a5e", "#a86e48", "#e0b088", "#8a5a3a"];
const LOOK = {
  maker: { T: "#2f7f8a", p: "#f2c443", s: SKIN[1], N: "#22170f", ...lei("yellow") },
  friend: { T: "#c0392b", p: "#f6efe0", J: "#e2d6b8", s: SKIN[3], N: "#1a120c", ...lei("yellow") },
  visitor: { T: "#2d5ea8", p: "#eaf2fb", J: "#4a4a58", s: SKIN[2], N: "#5a3a22", ...lei("purple") },
  guest: { T: "#e07a3a", p: "#fbe2b8", s: SKIN[0], N: "#22170f", ...lei("purple") },
  uke: { T: "#3f8a3a", p: "#d6f0b0", J: "#e9e2cf", s: SKIN[1], N: "#6a6a6a", ...lei("orange") },
  steel: { T: "#f2efe4", p: "#5a8fd6", J: "#3a3a48", s: SKIN[0], N: "#22170f", ...lei("red") },
  dancer0: { T: "#f6f3ea", K: "#b8323a", p: "#f6f3ea", s: SKIN[1], N: "#1a120c", ...lei("pink") },
  dancer1: { T: "#f6f3ea", K: "#2f6f8a", p: "#f6f3ea", s: SKIN[0], N: "#22170f", ...lei("yellow") },
};
const courtPal = (i) => ({ T: ISLES[i][2], p: ISLES[i][3], L: ISLES[i][0], M: ISLES[i][1], s: SKIN[i % 4], N: i === 5 ? "#5a5a5a" : "#22170f", J: "#3a3a48" });

// ---- one person, facing right, on a 24 × 20 grid (the body from x 6 to 13,
// room ahead for a needle, an instrument or a lei held out).
// o: dress (a long dress; skirt: its own colour key), long (hair down the
// back), legs [a, b] | "tuck", dy (bent), bow (the head bowed), arm (ARMS),
// wear (a lei over the shoulders), haku (a lei on the hair), loop (a lei
// held, hanging from the hand), needle (the long needle, with n flowers on
// it), sprinkle (water flicked from the fingers), uke (strum 1 | 2), steel
// ("carry" | the bar's x), hula (0-3: the arms; sway the skirt).
const ARMS = {
  side: [[1, 1], [1, 2], [1, 3], [1, 4]], hold: [[1, 1], [2, 2], [3, 2]], out: [[1, 0], [2, 0], [3, -1], [4, -1]],
  reach: [[1, 0], [2, 0], [3, 0], [4, 0]], needle: [[1, 1], [2, 2], [3, 3]], low: [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5]],
  chin: [[1, 1], [1, 0], [2, -1]], wave: [[1, 0], [2, -1], [2, -2], [3, -3], [3, -4]], clasp: [[1, 1], [1, 2], [2, 3], [2, 4]],
  strum1: [[0, 1], [0, 2], [1, 3], [1, 4]], strum2: [[0, 1], [1, 2], [2, 3]],
};
// the hula's arms: [front arm, back arm] from the shoulder
const HULA = [
  [[[1, 0], [2, 0], [3, 0], [4, 0], [5, 1]], [[1, 1], [2, 1], [3, 2]]],
  [[[1, -1], [2, -2], [3, -3], [3, -4]], [[1, 2], [2, 3], [3, 4]]],
  [[[1, 0], [2, 0], [3, 0], [4, -1], [5, -2]], [[-5, 1], [-6, 2], [-7, 2]]],
  [[[1, 2], [2, 3], [3, 4]], [[1, 3], [2, 4]]],
];
function person(o = {}) {
  const g = grid(24, 20), [P, H, V] = pen(g), dy = o.dy || 0, hy = dy + (o.bow ? 1 : 0), hx = o.bow ? 1 : 0;
  const skirt = o.skirt || "T", loopAt = (x, y) => {
    // a lei hanging from a hand: a ring five wide, six deep
    const c = (k) => (k % 2 ? "M" : "L");
    H(x + 1, x + 3, y, "L"); P(x + 2, y, "M");
    for (let k = 1; k <= 4; k++) { P(x, y + k, c(k)); P(x + 4, y + k, c(k + 1)); }
    H(x + 1, x + 3, y + 5, "M"); P(x + 2, y + 5, "L");
  };
  // the head: hair, face, the eye (lower when bowed)
  H(7 + hx, 11 + hx, hy, o.haku ? "L" : "N"); H(6 + hx, 12 + hx, 1 + hy, "N");
  if (o.haku) { P(8 + hx, hy, "M"); P(10 + hx, hy, "M"); P(6 + hx, 1 + hy, "M"); P(12 + hx, 1 + hy, "L"); }
  for (let y = 2; y <= 5; y++) H(7 + hx, 12 + hx, y + hy, "s");
  for (let y = 2; y <= (o.long ? 8 : 4); y++) P(6 + hx - (y > 6 ? 1 : 0), y + hy, "N");
  P(11 + hx, (o.bow ? 4 : 3) + hy, "k");
  H(8, 10, 6 + dy, "s");
  // the shirt or the dress, with its print
  const bot = o.dress ? 18 : 12;
  for (let y = 7 + dy; y <= bot; y++) {
    const lo = o.dress && y >= 13, sw = lo && y >= 14 ? o.sway || 0 : 0;
    H((lo ? 6 : 7) + sw, (lo && y >= 14 ? 13 : 12) + sw, y, y >= 12 && o.dress ? skirt : "T");
  }
  if (o.yoke) for (let y = 7 + dy; y <= 9 + dy; y++) H(7, 12, y, "w");
  for (const [x, y] of [[8, 8], [11, 9], [9, 11], [12, 11], [7, 14], [10, 15], [12, 17], [8, 17]]) if ((!o.yoke || y > 9) && y + (y < 12 ? dy : 0) <= bot && (o.dress || y < 12)) P(x + (y >= 14 ? o.sway || 0 : 0), y + (y < 12 ? dy : 0), "p");
  // the legs (or the feet under the skirt)
  const lg = o.legs || [0, 0];
  if (o.dress) {
    if (lg === "tuck") { H(8, 9, 19, "a"); H(11, 12, 19, "a"); }
    else { const [a, b] = lg; H(8 + a, 9 + a, 19, "a"); H(11 + b, 12 + b, 19, "a"); }
  } else if (lg === "tuck") { H(8, 12, 13, "J"); H(8, 9, 14, "J"); H(11, 12, 14, "J"); H(7, 9, 15, "a"); H(11, 13, 15, "a"); }
  else {
    const [a, b] = lg, b0 = 12 + dy, n = 18 - b0;
    for (let y = b0 + 1; y <= 18; y++) { const t = (y - b0 - 1) / Math.max(1, n - 1), A = Math.round(a * t), B = Math.round(b * t); H(8 + A, 9 + A, y, "J"); H(11 + B, 12 + B, y, "J"); }
    H(7 + a, 9 + a, 19, "a"); H(11 + b, 13 + b, 19, "a");
  }
  // the lei over the shoulders: across the collar and down the front
  if (o.wear) {
    for (let x = 7; x <= 12; x++) { P(x, 7 + dy, x % 2 ? "L" : "M"); P(x + 1, 9 + dy, x % 2 ? "M" : "L"); }
    P(7, 8 + dy, "M"); P(12, 8 + dy, "L"); P(13, 8 + dy, "M"); P(12, 10 + dy, "L");
  }
  // the instruments: the ukulele against the chest, the steel guitar carried flat or on its legs
  if (o.uke) {
    H(11, 13, 9 + dy, "b"); H(10, 13, 10 + dy, "b"); H(11, 13, 11 + dy, "b"); P(12, 10 + dy, "B");
    P(14, 9 + dy, "B"); P(15, 8 + dy, "B"); P(16, 7 + dy, "B"); P(17, 6 + dy, "B"); P(16, 8 + dy, "q");
  }
  if (o.steel === "carry") { H(12, 21, 11 + dy, "b"); H(12, 21, 12 + dy, "B"); }
  else if (o.steel) {
    const bx = o.steel;
    H(13, 22, 11, "b"); H(13, 22, 12, "B"); for (let x = 14; x <= 21; x += 2) P(x, 11, "i");
    V(14, 13, 18, "B"); V(21, 13, 18, "B"); H(13, 15, 19, "B"); H(20, 22, 19, "B");
    line(g, 12, 8, 14, 10, "T"); P(15, 10, "s");
    line(g, 12, 7, bx - 1, 8, "T"); P(bx, 9, "s"); H(bx - 1, bx + 1, 10, "i");
  }
  // the arms
  const sh = [11, 7 + dy];
  if (o.hula != null) {
    const [front, back] = HULA[o.hula];
    back.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay, i === back.length - 1 ? "q" : i ? "q" : "T"));
    front.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay, i ? "s" : "T"));
  } else if (!(o.steel && o.steel !== "carry")) {
    const path = ARMS[o.arm || "side"];
    path.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay, i ? "s" : "T"));
    const last = path[path.length - 1], hx2 = sh[0] + last[0], hy2 = sh[1] + last[1];
    if (o.arm === "clasp") P(hx2 - 1, hy2, "q");
    if (o.loop) loopAt(hx2, hy2);
    if (o.needle != null) {
      H(hx2 + 1, 23, hy2, "i");
      for (let k = 0; k < o.needle; k++) { const x = hx2 + 1 + 2 * k; P(x, hy2 - 1, "L"); P(x + 1, hy2 - 1, "M"); P(x, hy2, "M"); P(x + 1, hy2, "L"); }
      P(hx2, hy2 + 1, "w"); P(hx2, hy2 + 2, "w");
    }
    // the water flicked from the fingers towards the basket: 1 thrown up, 2 falling on it
    if (o.sprinkle === 1) for (const [x, y] of [[2, -2], [3, -3], [4, -1], [5, -3], [3, 0], [6, -1]]) P(hx2 + x, hy2 + y, x % 2 ? "G" : "g");
    if (o.sprinkle === 2) for (const [x, y] of [[4, 1], [6, 2], [5, 4], [7, 4], [6, 6], [8, 6], [7, 8]]) P(hx2 + x, hy2 + y, x % 2 ? "G" : "g");
  }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// a sheet: walk 0-3, jump 4, slip 5, stand 6, then the extra frames
const sheet = (base, extra) => [...W4.map((legs) => ({ ...base, legs })), { ...base, legs: "tuck", ...(base.uke || base.steel ? {} : { arm: "reach" }) }, { ...base, legs: [-2, 2] }, base, ...extra.map((e) => ({ ...base, ...e }))].map(person);
// the lei maker: 7 a flower picked from the basket, 8-11 the strand on the
// needle growing, 12 the lei held out, 13 the hands out (given), 14-15 water
// flicked over the basket (thrown, falling), 16 a small bow
const MAKER_O = { dress: 1, long: 1 };
const MAKER = sheet(MAKER_O, [{ dy: 3, arm: "low" }, ...[1, 2, 3, 4].map((n) => ({ arm: "needle", needle: n })), { arm: "out", loop: 1 }, { arm: "reach" }, { arm: "out", sprinkle: 1 }, { arm: "out", sprinkle: 2 }, { bow: 1, arm: "clasp" }]);
// friends and visitors, with a lei on (wear) or without: 7 a small bow, 8 a
// wave, 9 a hand to the chin (looking), 10 the lei taken off and held out, 11 the hands out
const palSheet = (o) => sheet(o, [{ bow: 1, arm: "clasp" }, { arm: "wave" }, { arm: "chin" }, { arm: "out", loop: 1, wear: 0 }, { arm: "reach", wear: 0 }]);
const PAL_SHIRT = palSheet({}), PAL_SHIRT_LEI = palSheet({ wear: 1 }), PAL_DRESS = palSheet({ dress: 1, long: 1 }), PAL_DRESS_LEI = palSheet({ dress: 1, long: 1, wear: 1 });
// the court, each with its island's lei: 7 a small bow
// (a pale yoke under the lei, so a lei shows on a dress of its own colour)
const COURT_DRESS = sheet({ dress: 1, long: 1, wear: 1, yoke: 1 }, [{ bow: 1, arm: "clasp" }]);
const COURT_SHIRT = sheet({ wear: 1, yoke: 1 }, [{ bow: 1, arm: "clasp" }]);
// the next morning, a lei carried to the tomb: 7-8 carried (walking), 9 laid (bent), 10 the head bowed
const mournSheet = (o) => sheet(o, [{ arm: "hold", loop: 1, legs: [-1, 1] }, { arm: "hold", loop: 1, legs: [1, -1] }, { dy: 3, arm: "low", loop: 1 }, { bow: 1, arm: "clasp" }]);
const MOURN_DRESS = mournSheet({ dress: 1, long: 1, yoke: 1 }), MOURN_SHIRT = mournSheet({});
// the musicians: 7-8 the ukulele strummed, the steel guitar's bar slid along
const UKE = sheet({ wear: 1, uke: 1, arm: "strum1" }, [{ arm: "strum1" }, { arm: "strum2" }]);
const STEEL = sheet({ wear: 1, steel: "carry", arm: "hold" }, [{ steel: 18 }, { steel: 20 }]);
// a dancer, a lei on the hair and one over the shoulders: 7-10 the hula, slow
const DANCER = sheet({ dress: 1, long: 1, wear: 1, haku: 1, skirt: "K" }, [0, 1, 2, 3].map((h) => ({ hula: h, sway: [0, -1, 0, 1][h] })));
const F = { stand: 6, slip: 5, pick: 7, needle: 8, offer: 12, given: 13, sprinkle: 14, bow: 16 };
const G = { stand: 6, bow: 7, wave: 8, chin: 9, offer: 10, given: 11 };
const M = { stand: 6, carry: 7, lay: 9, bow: 10, play: 7, hula: 7, court: 7 };

// ---- the things on the cards
// The basket of flowers (14 × 8): 0 dry, 1 beaded with the water flicked over it in the heat.
const BASKET0 = [
  "...r.y..P.U...", "..yPrUyPnrPy..", ".rUyPnrUyPrny.", ".xxxxxxxxxxxx.",
  ".XxXxXxXxXxXx.", ".xXxXxXxXxXxX.", "..XxXxXxXxXx..", "..xxxxxxxxxx..",
];
const BASKET = [BASKET0, fr(BASKET0, { 0: ".G.r.yG.P.UG..", 1: "..yPGUyPnGPy..", 2: ".rUyPnrGyPrny." })];
// A lantern on a short post (5 × 14): 0 unlit, 1 lit.
const LAMP0 = [".kkk.", "kjjjk", "kjjjk", "kjjjk", ".kkk.", "..a..", "..a..", "..a..", "..a..", "..a..", "..a..", "..a..", "..a..", ".aaa."];
const LAMP = [LAMP0, fr(LAMP0, { 1: "kFFFk", 2: "kFYFk", 3: "kYYYk" })];
// The contest rail (70 × 22): two posts and a bar, six lei along it. 0 dry, 1 snow on the bar, 2 rime.
function rail(f) {
  const g = grid(70, 22), [P, H, V] = pen(g);
  H(0, 69, 1, "b"); H(0, 69, 2, "B");
  for (const x of [1, 67]) { V(x, 3, 20, "B"); V(x + 1, 3, 20, "b"); }
  H(0, 4, 21, "B"); H(65, 69, 21, "B");
  if (f === 1) { H(0, 69, 0, "n"); H(0, 4, 20, "n"); H(65, 69, 20, "n"); }
  if (f === 2) for (let x = 0; x < 70; x += 3) P(x, 1, "n");
  return out(g);
}
const RAIL = [0, 1, 2].map(rail);
// A lei hanging from the rail or a hook (8 × 12), a long loop: 0 dry, 1 wet (drops), 2 snow on it.
const HANG0 = ["........", "LMLMLMLM", "ML....ML", "LM....LM", "ML....ML", "LM....LM", "ML....ML", "LM....LM", ".LM..ML.", "..LMLM..", "........", "........"];
const HANG = [HANG0, fr(HANG0, { 3: "Lg....LM", 6: "ML....gL", 10: "...g....", 11: "......g." }), fr(HANG0, { 0: ".nnnnnn.", 1: "nMLMLMLn" })];
// A lei laid on the tomb (8 × 4), draped over its front edge.
const DRAPE = [["LMLMLMLM", "M......L", ".LM..ML.", "...LM..."]];
// The ribbon pinned on the judged lei (4 × 6).
const RIBBON = [[".RR.", "RSSR", ".RR.", ".RR.", "R..R", "R..R"]];
// A plain stone tomb (32 × 13): a slab on a block on a base. 0 dry, 1 snow on it, 2 rime.
function tomb(f) {
  const g = grid(32, 13), [P, H, V] = pen(g);
  H(2, 29, 1, "Q"); H(1, 30, 2, "Q"); H(1, 30, 3, "h");
  for (let y = 4; y <= 9; y++) H(3, 28, y, "Z");
  H(3, 28, 7, "h"); V(11, 4, 6, "h"); V(21, 4, 6, "h"); V(16, 8, 9, "h");
  H(1, 30, 10, "W"); H(0, 31, 11, "W"); H(0, 31, 12, "W");
  if (f === 1) { H(2, 29, 0, "n"); H(1, 30, 1, "n"); P(0, 10, "n"); P(31, 10, "n"); }
  if (f === 2) for (let x = 2; x < 30; x += 3) P(x, 1, "n");
  return out(g);
}
const TOMB = [0, 1, 2].map(tomb);
// A front door with a wall lamp (16 × 24): 0 by day, 1 the lamp lit, 2-3 the same with snow on the eave.
function door(f) {
  const g = grid(16, 24), [P, H, V] = pen(g), lit = f % 2 === 1;
  if (f >= 2) H(0, 15, 0, "n");
  H(0, 15, 1, "X"); H(0, 15, 2, "x");
  for (let y = 3; y <= 23; y++) { H(0, 14, y, "V"); P(15, y, "I"); }
  for (let y = 5; y <= 23; y++) { P(3, y, "E"); P(11, y, "E"); } H(3, 11, 5, "E");
  for (let y = 6; y <= 23; y++) H(4, 10, y, "O");
  H(5, 9, 8, "U"); H(5, 9, 14, "U"); V(5, 8, 12, "U"); V(9, 8, 12, "U"); P(9, 16, "y"); P(7, 7, "k");
  H(13, 14, 7, "k"); for (let y = 8; y <= 10; y++) H(13, 14, y, lit ? (y === 9 ? "Y" : "F") : "j"); H(13, 14, 11, "k");
  H(2, 12, 23, "W");
  return out(g);
}
const DOOR = [0, 1, 2, 3].map(door);

const PROP_PAL = pal({
  X: "#b98a4e", x: "#8a6236", P: "#f592b6", U: "#a066d0", j: "#d9dde2", Y: "#ffd98a", F: "#fff2c4",
  R: "#2f6fd0", S: "#f2c443", Q: "#cfcbc0", Z: "#aaa69b", h: "#8d897f", W: "#96918a",
  V: "#e4d6b4", I: "#c2b38e", E: "#f2ecdc", O: "#3f7f7a",
});
const DOOR_PAL = { ...PROP_PAL, X: "#8a4a32", x: "#6a3624", U: "#2f625e" };
const WET_PAL = { ...PROP_PAL, Q: "#a9a59b", Z: "#87837a", h: "#6b6862", W: "#76726b" };

// ---- the art
const art = (frames, p, o) => ({ frames, pal: p, ...o });
const snowOf = (frames) => ({ frames: snowTop(frames, { rel: true }), pal: LD_PAL, ring: false });
// name → [frames, palette]; each gets its snow strip too (name + "Snow")
const PEOPLE = {
  maker: [MAKER, LOOK.maker],
  friend: [PAL_SHIRT, LOOK.friend], friendLei: [PAL_SHIRT_LEI, LOOK.friend],
  visitor: [PAL_SHIRT_LEI, LOOK.visitor], visitorBare: [PAL_SHIRT, LOOK.visitor],
  guest: [PAL_DRESS, LOOK.guest], guestLei: [PAL_DRESS_LEI, LOOK.guest],
  uke: [UKE, LOOK.uke], steel: [STEEL, LOOK.steel], dancer0: [DANCER, LOOK.dancer0], dancer1: [DANCER, LOOK.dancer1],
  ...Object.fromEntries(ISLES.map((_, i) => [`court${i}`, [i % 3 === 1 ? COURT_SHIRT : COURT_DRESS, courtPal(i)]])),
  mourn0: [MOURN_DRESS, courtPal(0)], mourn1: [MOURN_DRESS, courtPal(6)], mourn2: [MOURN_SHIRT, { ...LOOK.friend, ...lei("yellow") }],
};
// the snow strips by the shape of the sheet (the same head on every sheet of a shape)
const SNOW_OF = new Map([[MAKER, "makerSnow"], [PAL_SHIRT, "shirtSnow"], [PAL_SHIRT_LEI, "shirtSnow"], [PAL_DRESS, "dressSnow"], [PAL_DRESS_LEI, "dressSnow"],
  [COURT_DRESS, "dressSnow"], [COURT_SHIRT, "shirtSnow"], [MOURN_DRESS, "mournDressSnow"], [MOURN_SHIRT, "mournShirtSnow"], [UKE, "ukeSnow"], [STEEL, "steelSnow"], [DANCER, "dancerSnow"]]);
// Dark glasses (the hot look by day) on every sheet: in profile, a lens of
// three by two over the eye and the arm back to the ear, with a glint; they
// follow the eye down when the head is bowed
function shadesOf(frames) {
  return frames.map((f) => {
    const g = grid(f[0].length + 2, f.length + 2), [P, H] = pen(g);
    const y = f.findIndex((r, i) => i < 8 && r.includes("k"));
    if (y >= 0) {
      const x = f[y].indexOf("k") + 1;
      H(x - 3, x + 1, y + 1, "k"); H(x - 1, x + 1, y + 2, "k"); P(x, y + 1, "i");
    }
    return out(g);
  });
}
const shadesStrip = (frames) => ({ frames: shadesOf(frames), pal: LD_PAL, ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, [f, p]]) => [k, art(f, pal(p))])),
  makerSnow: snowOf(MAKER), shirtSnow: snowOf(PAL_SHIRT), dressSnow: snowOf(PAL_DRESS), mournDressSnow: snowOf(MOURN_DRESS),
  mournShirtSnow: snowOf(MOURN_SHIRT), ukeSnow: snowOf(UKE), steelSnow: snowOf(STEEL), dancerSnow: snowOf(DANCER),
  ...Object.fromEntries([...new Set(SNOW_OF.values())].map((k) => [k.replace("Snow", "Shades"), shadesStrip([...SNOW_OF].find(([, v]) => v === k)[0])])),
  ...Object.fromEntries(ISLES.map(([L, Mc], i) => [`hang${i}`, art(HANG, pal({ L, M: Mc }))])),
  ...Object.fromEntries(ISLES.map(([L, Mc], i) => [`drape${i}`, art(DRAPE, pal({ L, M: Mc }))])),
  basket: art(BASKET, PROP_PAL), lamp: art(LAMP, PROP_PAL), rail: art(RAIL, PROP_PAL), ribbon: art(RIBBON, PROP_PAL),
  tomb: art(TOMB, PROP_PAL), tombWet: art(TOMB, WET_PAL), door: art(DOOR, DOOR_PAL),
};
const sprites = lazyArt(ART);
const snowKey = (kind) => SNOW_OF.get(PEOPLE[kind][0]);
const shadesKey = (kind) => snowKey(kind).replace("Snow", "Shades");

// ---- the story's choices (pure; unit-tested)
// One scene per time of day (cell: the small hours, dawn, morning, afternoon, dusk, the evening).
const SCENE_OF = {
  day: ["string", "string", "court", "contest", "hula", "evening"],
  after: ["tomb", "tomb", "tomb", "worn", "door", "door"],
};
const sceneOf = (ctx) => (SCENE_OF[ctx.part] || SCENE_OF.day)[cell(ctx)];
// the contest lei on the rail, in order along it (colours), and the ones laid on the tomb by turns
const RAIL_LEI = [0, 2, 6, 1, 4, 7];
const railX = (k) => (9 + 10 * k + 1) * 2; // a lei's centre on the rail, px
const MOURNERS = [["mourn0", 0], ["mourn2", 2], ["mourn1", 6]];
function plan(ctx) {
  const f = ctx.family, scene = sceneOf(ctx), wild = WILD(f), snow = f === "snow", wet = f === "rain" || f === "storm";
  const wind = windOf(ctx);
  return {
    scene, wild, snow, wet,
    // rime on the rail and the tomb when it is freezing and dry
    frost: !snow && !wet && ctx.band === "freezing",
    wind, gust: wind >= 2, petals: wind >= 2,
    // the heat: the flowers kept fresh with a little water
    hot: ctx.band === "hot" && !wet && !snow,
    lamp: lampsLit(ctx),
    stages: wild ? 2 : 4,
    mourners: wild ? 2 : 3,
    dancers: scene === "hula" ? 2 : scene === "contest" ? 1 : 0,
    // the stone a shade darker in the rain
    stone: wet ? "tombWet" : "tomb",
  };
}
// the frames of the things in the weather
const railFrame = (P) => (P.snow ? 1 : P.frost ? 2 : 0);
const hangFrame = (P) => (P.snow ? 2 : P.wet ? 1 : 0);
const tombFrame = (P) => (P.snow ? 1 : P.frost ? 2 : 0);
const doorFrame = (P) => (P.snow ? 2 : 0) + (P.lamp ? 1 : 0);
// the scene's width on its card, and the least it can play on
const NEED = { string: [220, 170], court: [300, 180], contest: [260, 190], hula: [240, 170], evening: [280, 200], tomb: [220, 170], worn: [200, 150], door: [200, 150] };
// the tomb's places for the lei laid on it (art x of each centre), in order;
// the slot of the next lei (counted in st.layN), the oldest's once all are taken
const TOMB_SLOTS = [8, 16, 24, 12, 20, 28, 6, 26];
// where the tomb and the door stand on their stage, from its left edge: the
// same spot in every sequence, whichever way that sequence walks (the
// bearers and the visitor come from either side)
const TOMB_AT = 0.6, DOOR_AT = 0.7;
const layAt = (st) => { const n = st.layN || 0; st.layN = n + 1; return n % TOMB_SLOTS.length; };
// the bearers' pace: ms between them, px/s, and the ms each stands at the
// stone (carried, laid, stood, bowed, stood)
const TOMB_GAP = 4000, TOMB_SPEED = 38, TOMB_HOLD = [500, 900, 500, 1800, 400];

// ---- the props: one decoration per sequence along the card's top
const PAD = 16;
// The stage: the scene is played on at most STAGE px in the middle of its
// card, so a wide card does not make a sequence longer. → { o: its offset
// in a box w wide, w: its width }
const STAGE = 300;
const stageOf = (w) => { const s = Math.min(w, STAGE); return { o: Math.round((w - s) / 2), w: s }; };
// x of a fraction along the way the scene is played (d), on the stage of a box w wide
const along = (w, f, d) => { const s = stageOf(w); return s.o + Math.round(d > 0 ? s.w * f : s.w * (1 - f)); };
// a card's leg cut to its stage, walked in d
const stageLeg = (card, d) => {
  const L = cardLeg(card, d, PAD), lo = Math.min(L.x0, L.x1), s = stageOf(Math.abs(L.x1 - L.x0));
  return { ...L, x0: d > 0 ? lo + s.o : lo + s.o + s.w, x1: d > 0 ? lo + s.o + s.w : lo + s.o };
};
function prop(run, card, o, draw) {
  return run.decorate({
    zone: "top", inset: PAD, sink: 2, ...o, pick: onCardEl(card.el), grow: (box) => fadeIn(box, 1200), leave: fadeOut,
    draw: (box) => { box.el.innerHTML = draw(box, box.data); box.el.querySelectorAll(".ld-sw").forEach((el, i) => swayLei(el, box.data, i)); },
  });
}
// a lei hanging (from the rail or a hook) sways with the wind, each out of
// step: a fixed pace and phase for each lei on the page's clock, so a redraw
// (the ribbon pinned, a lei hung) carries on the sway where it was
function swayLei(el, D, i) {
  const an = sway(el, D.wind, { k: D.wind >= 2 ? 1 : 0.6, origin: "50% 10%" });
  if (!an) return;
  const w = WIND_SWAY[Math.max(0, Math.min(WIND_SWAY.length - 1, Math.round(Number(D.wind)) || 0))];
  an.effect.updateTiming({ duration: Math.round(w.ms * (0.9 + (i % 3) * 0.1)), delay: 0 });
  an.startTime = -i * 377;
}
const vx = (dd, x) => { const b = firstBox(dd); return b ? b.x + x : null; };
const lampHtml = (S, x, h, lit) => (lit ? steadyGlowHtml(34, x, h - S.lamp.h + 9, { opacity: 0.8 }) : "") + frameHtml(S.lamp, lit ? 1 : 0, x - S.lamp.w / 2, h - S.lamp.h);

// ---- the people
const WHO = {
  maker: { name: "maker" }, friend: { name: "friend" }, visitor: { name: "visitor" }, guest: { name: "guest" }, court: { name: "court" },
  uke: { name: "musician" }, steel: { name: "musician" }, dancer: { name: "dancer" }, bearer: { name: "bearer" },
};
function actor(X, kind, o = {}) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1, who = WHO[kind.replace(/\d|Lei|Bare/g, "").replace("mourn", "bearer")].name;
  return C.actor(S[kind], who, {
    speed: (o.speed || 54) * k, cycle: (o.cycle || 520) / k,
    // dark glasses while the sun is up (morning, afternoon); at dawn, dusk and night a sweat drop instead
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [10, -18], strips: { snow: S[snowKey(kind)], shades: X.sunUp ? S[shadesKey(kind)] : null }, glow: 64, mouth: [2, 10], brow: [2, 6] }),
  });
}
const hold = (X, a, f, ms, d = a.d) => $(X.C.hold([[a, f, d]], ms, 300));
// A walk on the scene's leg; on ice one slip on the first long walk of the
// sequence (X.slip is shared by every leg of it; a dancer never slips).
async function walkTo(X, a, x) {
  const { C, L, run } = X;
  x = onLeg(L, x);
  if (X.slip.left && !a.noSlip && Math.abs(x - a.x) > 70) {
    X.slip.left = false;
    const s = Math.sign(x - a.x), mid = onLeg(L, a.x + s * 24);
    await $(C.walk(a, L, mid));
    C.pose(a, F.slip, s);
    const x0 = a.x;
    a.x = onLeg(L, x0 + s * 26);
    puff(run, x0, L.y - 1, { n: 5, spread: 10, colour: "#eef3fb", dx: -s * 6, ms: 600 });
    await $(C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)"));
    await $(C.wait(300));
  }
  return $(C.walk(a, L, x));
}
const leave = async (X, a, d) => { await walkTo(X, a, d === legDir(X.L) ? X.L.x1 : X.L.x0); return $(X.C.exit(a, d)); };
// The lei passed from the giver's hands onto the receiver's shoulders: held
// out, carried across on a low arc, and the receiver wears it; a small bow
// each. bare: the giver's sheet without the lei, worn from the moment it is given.
async function giveLei(X, g, r, colour, to, gf = G, bare) {
  const { C, S, run } = X;
  await hold(X, g, gf.offer, 700);
  const from = onActor(g, [36, 24]), at = onActor(r, [22, 18]);
  if (bare) C.swap(g, S[bare]);
  C.pose(g, gf.given);
  await $(C.toss(S[`hang${colour}`], 0, from, { x: at.x, y: at.y + 14 }, 8, 520));
  C.swap(r, S[to]);
  C.pose(r, G.stand);
  bob(run, r, [0, -2, 0], 400);
  await $(C.wait(500));
  await $(C.hold([[g, gf.bow, g.d], [r, G.bow, r.d]], 1100, 1100));
  C.pose(g, gf.stand); C.pose(r, G.stand);
  return $(C.wait(400));
}
// petals blown off in the wind, from (x, y), towards the side the wind takes them
function petals(X, x, y, colour) {
  if (X.P.petals) puff(X.run, x, y, { n: X.P.wind >= 3 ? 5 : 3, spread: 8, colour, dx: 28, dy: 4 });
}

// ---- the scenes (each on the scene's card leg)
const SCENES = {
  // before it is light: a lei strung from the basket and laid over a friend's shoulders
  string: async (X) => {
    const { C, S, P, L, d, run } = X, bx = X.at(0.38);
    const dd = prop(run, X.card, { id: "lei-basket", h: 30, data: { wet: false } }, (box, D) => {
      const x = along(box.w, 0.38, d);
      return (P.lamp ? lampHtml(S, along(box.w, 0.16, d), box.h, true) : "") + frameHtml(S.basket, D.wet ? 1 : 0, x - S.basket.w / 2, box.h - S.basket.h);
    });
    X.dd.push(dd);
    if (bx == null) return;
    const a = actor(X, "maker", { speed: 50 });
    await $(C.drop(a, L, L.x0, d));
    await walkTo(X, a, bx - d * 26);
    C.pose(a, F.stand, d);
    // the flowers kept fresh in the heat: water flicked over the basket, a
    // few flicks at first and two again after each stretch of the strand;
    // the flowers stay beaded with it
    const flick = async (n) => {
      for (let i = 0; i < n; i++) {
        await hold(X, a, F.sprinkle, 400);
        C.pose(a, F.sprinkle + 1, d);
        puff(run, bx, L.y - 18, { n: 8, spread: 18, colour: "#2f7fd6", dy: 10, ms: 700 });
        setDecor(dd, "wet", true);
        await $(C.wait(500));
      }
      C.pose(a, F.stand, d);
    };
    if (P.hot) await flick(3);
    const friend = safe(async () => {
      await $(C.wait(P.stages * 1100));
      const f = actor(X, "friend");
      await $(C.drop(f, L, L.x1, -d));
      await walkTo(X, f, bx + d * 44);
      await $(C.hold([[f, [G.wave, G.stand], -d]], 1200, 400));
      return f;
    });
    for (let s = 1; s <= P.stages; s++) {
      await hold(X, a, F.pick, 450);
      petals(X, bx, L.y - 12, "#f592b6");
      await hold(X, a, F.needle + (P.stages < 4 ? s * 2 - 1 : s - 1), 700);
      if (P.hot) await flick(2);
    }
    await hold(X, a, F.offer, 600);
    const f = await friend;
    if (!f) return;
    a.still = F.offer;
    await walkTo(X, a, bx + d * 10);
    a.still = null;
    await giveLei(X, a, f, LEI_OF.yellow, "friendLei", F);
    await Promise.all([leave(X, f, d), C.wait(500).then((ok) => ok && leave(X, a, d))]);
  },
  // the morning: the court of eight walks in, each in an island's colour with its lei
  court: async (X) => {
    const { C, L, d, P } = X, span = Math.abs(L.x1 - L.x0), gap = Math.max(16, Math.min(30, (span - 60) / 7));
    const list = ISLES.map((_, i) => actor(X, `court${i}`, { speed: 44, cycle: 600 }));
    const lag = (gap / list[0].speed) * 1000 + 250;
    await Promise.all(list.map(async (a, i) => {
      await $(C.wait(i * lag));
      await $(C.drop(a, L, L.x0, d));
      await walkTo(X, a, L.x1 - d * (30 + i * gap));
      C.pose(a, M.stand, d);
    }));
    await $(C.wait(P.wild ? 500 : 1200));
    await $(C.hold(list.map((a) => [a, M.court, d]), P.wild ? 700 : 1400, 1400));
    list.forEach((a) => C.pose(a, M.stand, d));
    await $(C.wait(600));
    await Promise.all(list.map((a, i) => C.wait(i * 300).then((ok) => ok && leave(X, a, d))));
  },
  // the afternoon: the contest lei on a rail, looked at one by one; a ribbon
  // on one; the visitor's own lei given to a friend. The music on another card.
  contest: async (X) => {
    const { C, S, P, L, d, run, st } = X;
    const rib = st.ribbon != null ? st.ribbon : (st.ribbon = 1 + (X.seq % 5));
    const dd = prop(run, X.card, { id: "lei-rail", h: S.rail.h + 2, data: { wind: P.wind, ribbon: st.ribbonShown ? rib : -1 } }, (box, D) => {
      const x0 = Math.round((box.w - S.rail.w) / 2);
      let h = frameHtml(S.rail, railFrame(P), x0, box.h - S.rail.h);
      RAIL_LEI.forEach((c, k) => {
        const sp = S[`hang${c}`], cx = x0 + railX(d > 0 ? k : 5 - k);
        h += frameHtml(sp, hangFrame(P), cx - sp.w / 2, box.h - S.rail.h + 2, { cls: "ld-sw" });
        if (D.ribbon === k) h += frameHtml(S.ribbon, 0, cx - S.ribbon.w / 2, box.h - S.rail.h + 10, { cls: "ld-rib" });
      });
      return h;
    });
    X.dd.push(dd);
    const b = firstBox(dd);
    if (!b) return;
    const x0 = b.x + Math.round((b.w - S.rail.w) / 2), leiX = (k) => x0 + railX(d > 0 ? k : 5 - k);
    const music = X.musicLeg ? safe(band(X, X.musicLeg, P.dancers, X.by)) : null;
    const a = actor(X, "visitor", { speed: 46 });
    await $(C.drop(a, L, L.x0, d));
    for (const k of [0, 2, 3, 5]) {
      await walkTo(X, a, leiX(k) - d * 6);
      await hold(X, a, G.chin, 1000, d);
      if (k === 3) petals(X, leiX(k), L.y - 30, "#f7c835");
    }
    // judged: the ribbon on one of them
    if (!st.ribbonShown) {
      st.ribbonShown = true;
      setDecor(dd, "ribbon", rib);
      const r = firstBox(dd) && firstBox(dd).el.querySelector(".ld-rib");
      if (r) run.fx(r, [{ opacity: 0 }, { opacity: 1 }], { duration: 1600, easing: "ease-in-out" });
      await $(C.wait(800));
    }
    await hold(X, a, G.stand, 500, -d);
    const g = actor(X, "guest");
    await $(C.drop(g, L, L.x1, -d));
    await walkTo(X, g, a.x + d * 36);
    C.pose(a, G.stand, d);
    await giveLei(X, a, g, LEI_OF.purple, "guestLei", G, "visitorBare");
    await Promise.all([leave(X, g, d), C.wait(400).then((ok) => ok && leave(X, a, d))]);
    X.by.on = false;
    await music;
  },
  // dusk: the hula, two dancers to ukulele and steel guitar, a lamp lit beside them
  hula: async (X) => {
    const { S, P, run, d } = X;
    if (P.lamp) X.dd.push(prop(run, X.card, { id: "lei-lamp", h: S.lamp.h + 2, data: {} }, (box) => lampHtml(S, along(box.w, 0.04, d), box.h, true)));
    X.by.on = false;
    X.by.until = P.wild ? 8000 : 12000;
    await band(X, X.L, P.dancers, X.by);
  },
  // the evening: the music plays on under a lamp; a lei given as friends stop to listen
  evening: async (X) => {
    const { C, S, P, L, d, run } = X;
    X.dd.push(prop(run, X.card, { id: "lei-lamp", h: S.lamp.h + 2, data: {} }, (box) => lampHtml(S, along(box.w, 0.96, d), box.h, P.lamp)));
    const span = L.x1 - L.x0, at = (f) => L.x0 + span * f;
    const music = safe(band(X, { ...L, x0: at(0.55), x1: L.x1 }, 0, X.by, true));
    await $(C.wait(1600));
    const a = actor(X, "visitor", { speed: 42 }), g = actor(X, "guest", { speed: 42 });
    await $(C.drop(a, L, L.x0, d));
    const gIn = C.wait(700).then((ok) => ok && C.drop(g, L, L.x0, d)).then((ok) => ok && C.walk(g, L, onLeg(L, at(0.14))));
    await walkTo(X, a, at(0.36));
    await $(gIn);
    C.pose(a, G.stand, -d);
    C.pose(g, G.stand, d);
    await giveLei(X, a, g, LEI_OF.purple, "guestLei", G, "visitorBare");
    C.pose(a, G.stand, d); C.pose(g, G.stand, d);
    for (let i = 0; i < 3; i++) { bob(run, a, [0, 1, 0], 900); bob(run, g, [0, 1, 0], 900); await $(C.wait(1000)); }
    X.by.on = false;
    await Promise.all([leave(X, a, -d), C.wait(300).then((ok) => ok && leave(X, g, -d))]);
    await music;
  },
  // the next morning: lei laid one by one on a plain stone tomb, quietly
  tomb: async (X) => {
    const { C, S, P, L, d, run, st } = X;
    // the lei on the stone, one per slot (laid[k]: its colour); once every
    // slot has one, a new lei takes the place of the oldest
    const laid = st.laid || (st.laid = []);
    const dd = prop(run, X.card, { id: "lei-tomb", h: S.tomb.h + 4, data: { n: st.layN || 0 } }, (box) => {
      const x0 = along(box.w, TOMB_AT, 1) - S.tomb.w / 2, y0 = box.h - S.tomb.h;
      let h = frameHtml(S[P.stone], tombFrame(P), x0, y0);
      laid.forEach((c, k) => {
        const sp = S[`drape${c}`], cx = x0 + (TOMB_SLOTS[k] + 1) * 2;
        h += frameHtml(sp, 0, cx - sp.w / 2, y0 + 2, { attrs: `data-k="${k}"` });
      });
      return h;
    });
    X.dd.push(dd);
    const tx = X.at(TOMB_AT, 1);
    if (tx == null) return;
    const front = tx - d * (S.tomb.w / 2 + 6);
    const one = async ([kind, colour], i) => {
      const a = actor(X, kind, { speed: TOMB_SPEED, cycle: 680 });
      a.carry = M.carry;
      await $(C.drop(a, L, L.x0, d));
      await walkTo(X, a, front - d * i * 4);
      await hold(X, a, M.carry, TOMB_HOLD[0], d);
      await hold(X, a, M.lay, TOMB_HOLD[1], d);
      const k = layAt(st);
      laid[k] = colour;
      setDecor(dd, "n", st.layN);
      const b = firstBox(dd), el = b && b.el.querySelector(`[data-k="${k}"]`);
      if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" });
      a.carry = null;
      await hold(X, a, M.stand, TOMB_HOLD[2], d);
      await walkTo(X, a, a.x - d * 14);
      await hold(X, a, M.bow, TOMB_HOLD[3], d);
      await hold(X, a, M.stand, TOMB_HOLD[4], d);
      return leave(X, a, -d);
    };
    const list = MOURNERS.slice(0, P.mourners);
    await Promise.all(list.map((m, i) => C.wait(i * TOMB_GAP).then((ok) => ok && one(m, i))));
  },
  // the next afternoon: two friends still wearing their lei meet and walk on together
  worn: async (X) => {
    const { C, L, d, run } = X, mid = (L.x0 + L.x1) / 2;
    const a = actor(X, "friendLei"), b = actor(X, "visitor");
    await Promise.all([C.drop(a, L, L.x0, d), C.wait(500).then((ok) => ok && C.drop(b, L, L.x1, -d))].map($));
    await Promise.all([walkTo(X, a, mid - d * 18), walkTo(X, b, mid + d * 18)]);
    await $(C.hold([[a, [G.wave, G.stand], d], [b, [G.stand, G.wave], -d]], 1600, 400));
    nod(run, a); nod(run, b);
    await $(C.hold([[a, G.stand, d], [b, G.chin, -d]], 1400, 1400));
    C.pose(b, G.stand, d);
    await Promise.all([leave(X, a, d), C.wait(600).then((ok) => ok && leave(X, b, d))]);
  },
  // the next evening: a lei hung on the door to keep, the lamp lit beside it
  door: async (X) => {
    const { C, S, P, L, d, run, st } = X;
    const dd = prop(run, X.card, { id: "lei-door", h: S.door.h + 2, data: { wind: P.wind, lei: !!st.hung } }, (box, D) => {
      const x = along(box.w, DOOR_AT, 1) - S.door.w / 2, y = box.h - S.door.h;
      let h = (P.lamp ? steadyGlowHtml(38, x + (13.5 + 1) * 2, y + (9 + 1) * 2, { opacity: 0.8 }) : "") + frameHtml(S.door, doorFrame(P), x, y);
      if (D.lei) h += frameHtml(S.hang6, hangFrame(P), x + (7 + 1) * 2 + 1 - S.hang6.w / 2, y + 12, { cls: "ld-sw ld-hung" });
      return h;
    });
    X.dd.push(dd);
    const dx = X.at(DOOR_AT, 1);
    if (dx == null) return;
    const hook = dx + (7 - 7.5) * 2;
    if (!st.hung) {
      const a = actor(X, "visitor", { speed: 44 });
      await $(C.drop(a, L, L.x0, d));
      await walkTo(X, a, hook - d * 18);
      await hold(X, a, G.offer, 900, d);
      C.swap(a, S.visitorBare);
      st.hung = true;
      setDecor(dd, "lei", true);
      const b = firstBox(dd), el = b && b.el.querySelector(".ld-hung");
      if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" });
      await hold(X, a, G.given, 400, d);
      await walkTo(X, a, a.x - d * 12);
      await hold(X, a, G.chin, 1600, d);
      return goIn(X, a, dx);
    }
    // the lei already kept on the door: someone home stops to look at it, then goes in
    const a = actor(X, "guestLei", { speed: 44 });
    await $(C.drop(a, L, L.x0, d));
    await walkTo(X, a, hook - d * 30);
    await hold(X, a, G.chin, 1800, d);
    nod(run, a);
    await $(C.wait(500));
    return goIn(X, a, dx);
  },
};
// in at the door: up to it, then gone through it (a fade, a small step in)
async function goIn(X, a, x) {
  const { C } = X;
  await walkTo(X, a, x);
  return $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y - 2), opacity: 0 }], 700));
}
// The music: a ukulele and a steel guitar, and n dancers between them, on
// leg Lb. They come in, play while by.on (at least by.until ms), and go.
async function band(X0, Lb, n, by, quiet) {
  const X = { ...X0, L: Lb }, { C, d } = X, at = (f) => Lb.x0 + (Lb.x1 - Lb.x0) * f;
  const uke = actor(X, "uke", { speed: 46 }), steel = actor(X, "steel", { speed: 42 });
  const dancers = Array.from({ length: n }, (_, i) => actor(X, `dancer${i}`, { speed: 40, cycle: 600 }));
  for (const a of dancers) a.noSlip = true;
  const spots = n ? [[uke, 0.18, d], [steel, 0.86, -d], ...dancers.map((a, i) => [a, n > 1 ? 0.42 + i * 0.2 : 0.52, i % 2 ? -d : d])] : [[uke, quiet ? 0.2 : 0.25, d], [steel, quiet ? 0.66 : 0.78, -d]];
  await Promise.all(spots.map(async ([a, f, dir], i) => {
    await $(C.wait(i * 600));
    const fromEnd = f > 0.5;
    await $(C.drop(a, Lb, fromEnd ? Lb.x1 : Lb.x0, fromEnd ? -d : d));
    await walkTo(X, a, at(f));
    C.pose(a, M.stand, dir);
  }));
  for (const [a, , dir] of spots) C.cycle(a, a === uke || a === steel ? M.play : M.hula, a === uke || a === steel ? 2 : 4, a === uke || a === steel ? 760 : 4000, dir);
  const t0 = performance.now(), least = by.until || 7000;
  while (by.on || performance.now() - t0 < least) {
    if (performance.now() - t0 > 30000) break;
    await $(C.wait(400));
  }
  for (const [a, , dir] of spots) C.pose(a, M.stand, dir);
  await $(C.wait(500));
  await Promise.all(spots.map(([a, f], i) => C.wait(i * 300).then((ok) => ok && leave(X, a, f > 0.5 ? d : -d))));
}

// No card to stand on: the scene's people along the bottom of the screen.
const STROLL = { string: ["maker"], court: ["court0", "court1", "court2"], contest: ["visitor"], hula: ["dancer0", "uke"], evening: ["visitor", "guest"], tomb: ["mourn0"], worn: ["friendLei", "visitor"], door: ["visitor"] };
function stroll(run, X0) {
  return castPass(run, { side: X0.d, legs: null }, async (C) => {
    const X = { ...X0, C };
    await Promise.all(STROLL[X.P.scene].map((k, i) => C.wait(i * 1300).then((ok) => {
      if (!ok) return false;
      const a = actor(X, k, { speed: 44 });
      if (X.P.scene === "tomb") a.carry = M.carry;
      return C.stroll(a, X0.d, 12000);
    })));
  });
}

// ---- one sequence: one scene on one card (the music on a second card in the afternoon)
const CALM = new Set(["tomb"]), KEPT = new Set(["tomb", "door"]);
async function show(run, ctx) {
  const S = sprites(), st = run.ld || (run.ld = { seq: 0, last: null });
  const seq = st.seq++, P = plan(ctx), d = seq % 2 ? -1 : 1;
  // the tomb is visited quietly in every weather: no hurry, no slip
  const look = CALM.has(P.scene) ? { ...LOOKS.of(ctx), hurry: false, slip: false } : LOOKS.of(ctx);
  const X0 = { run, S, ctx, P, look, d, st, seq, sunUp: ctx.phase === "morning" || ctx.phase === "afternoon", slip: { left: !!look.slip }, dd: [], by: { on: true } };
  if (!(await run.settle(1500))) return;
  const pass = DECOR.forPass(run.owner), own = ownCard(run), [need, min] = NEED[P.scene];
  const pick = (w, avoid) => pickCard(pass, w, { own, avoid, room: 64 });
  // the tomb and the door stay on their card from one sequence to the next; other scenes move on
  const again = KEPT.has(P.scene) && st.lastScene === P.scene && st.last ? pickCard(pass.filter((c) => c.el === st.last), min, { own, room: 64 }) : null;
  const card = again || pick(need, st.last ? [st.last] : []) || pick(need, []) || pick(min, []);
  if (!card) { await stroll(run, X0); return run.sleep(1200); }
  st.last = card.el;
  st.lastScene = P.scene;
  const second = P.scene === "contest" ? pick(200, [card.el]) || pick(150, [card.el]) : null;
  const L = stageLeg(card, d), musicLeg = second ? stageLeg(second, -d) : null;
  const legs = musicLeg ? [L, musicLeg] : [L];
  // viewport x of a fraction along the scene's card, as its props are laid
  // out (dir: counted from the left whichever way the sequence walks)
  const at = (f, dir = d) => card.left + PAD + along(Math.round(card.width - 2 * PAD), f, dir);
  try {
    await castPass(run, { side: d, legs, stand: F.stand }, (C) => SCENES[P.scene]({ ...X0, C, L, card, musicLeg, at }));
    await run.sleep(1200);
  } finally {
    for (const dd of X0.dd) if (dd && !dd.dead) DECOR.retire(dd);
  }
}

defineSeason({
  id: "lei-day-us",
  name: "Lei Day",
  since: "0.3.0",
  cultures: ["usa"],
  date: DATE.fixed(5, 1),
  region: "Hawaiʻi",
  parts: { lead: { days: 0 }, after: { days: 1 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the visitor", select: '[data-sf-actor="visitor"]' },
    decor: { name: "the rail of lei", id: "lei-rail", min: 1 },
  },
  internals: {
    ART, sprites, ISLES, LEI_OF, PEOPLE, MAKER, PAL_SHIRT, PAL_SHIRT_LEI, PAL_DRESS, PAL_DRESS_LEI, COURT_DRESS, COURT_SHIRT, MOURN_DRESS, MOURN_SHIRT, UKE, STEEL, DANCER,
    HANG, DRAPE, RAIL, TOMB, DOOR, LAMP, BASKET, RAIL_LEI, MOURNERS, TOMB_SLOTS, TOMB_AT, DOOR_AT, TOMB_GAP, TOMB_SPEED, TOMB_HOLD, layAt, STAGE, stageOf, along, PAD, CALM, KEPT, F, G, M,
    SCENE_OF, SCENES, NEED, sceneOf, plan, railFrame, hangFrame, tombFrame, doorFrame, person, shadesOf,
  },
});
} // end of the show's own code
}
