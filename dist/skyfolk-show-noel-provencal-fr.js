// Skyfolk 0.3.3, show file "noel-provencal-fr": built from src/seasons/noel-provencal-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "noel-provencal-fr";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, actorAt, blankCost, blankFirst, bob, byTop, cardLeg, cast, castPass, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, fr, frameEl, frameHtml, grid, groupPass, lazyArt, legDir, line, mirror, onActor, onCardEl, onLeg, out, ownCard, pen, propLive, px, routeStepIn, routeStepOut, routeVia, safe, setFrame, shown, smallHours, snowTop, stamp, steadyGlowHtml, trailSpot, wearFrame, windOf } = K;
{ // the show's own code
// noel-provencal-fr: Noël en Provence, 24–25 Dec (lead-up 17–23 Dec: Saint Barbara's wheat a step taller in three saucers on the window sill and one more santon in the crib each day; the 24th: the last santon and the cloths from the cupboard by day, three white cloths with the wheat and three candles at dusk, then the thirteen desserts and the shepherds walking with a lamb in a little cart to pipe and drum; the 25th: the infant in the manger and the table again; 26–27 Dec: the crib and the wheat stay, the dishes thin out)
//
// The cards are the rooms of one home in Provence, and the village outside.
// From the research entry "noel-provencal": the wheat sown on 4 December
// (outside the window, not drawn) in three saucers on damp cotton, watered and
// greener to the 24th; the crib of moss and thyme sprigs with santons, small
// painted clay villagers (a shepherd with his sheep, a fishwife, a drummer,
// the man with raised arms, a miller, a fisherman, a second shepherd), the stable with the ox
// and the ass, the trumpet angel above; three white cloths, each smaller
// than the one below, the saucers and three candles; the thirteen desserts
// (flatbread, figs, raisins, almonds, walnuts, white and black nougat, dates,
// mandarins, grapes, apples, pears, oranges); shepherds with a newborn lamb
// in a little cart decked with greenery and ribbons, to a player of pipe and
// long drum, on their way (the mass is not drawn).
//
// The manger is empty until midnight on 24 December: it is filled on the
// 25th and after, and the 25th begins at solar midnight (the small hours).
// Mary and Joseph stand in the stable as small santons. Nothing in the crib
// moves. No drink, no bottle, no log, no tree, no gift-bringer.
//
// The show's own: the order in which the santons are set out, the last one
// (the angel) on the 24th, the cloths kept in a cupboard, the family, the two
// days after, and everything the weather does (the view through the window,
// the cloaks and ribbons in the wind, the umbrellas and snow on the walk).
// Candle flames are still pictures with a still glow.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   lead, 17–23: "quiet" in the small hours, else "lead" (in turns: the day's
//     santon is set, once set the crib is looked at; the wheat is watered).
//   24: small hours "quiet"; by day "ready" (in turns: the angel is hung, the
//     cloths go from the cupboard to the table; then the crib, the wheat and
//     the pile of cloths); dusk "lay"; evening "supper" (the dishes, then the
//     table and the shepherds' walk in turns).
//   25: small hours "return"; else "feast" (in turns: the table, the crib).
//   26–27: small hours "quiet"; else "keep" (in turns: a plate carried off,
//     the crib looked at).
// What the date has seen is marked the moment it shows (each cloth, the wheat
// moved, the candles, the dishes, the pile taken): a scroll or a resize in the
// middle of a beat goes on from there.

// ---- art
const NP_PAL = {
  ...PAL,
  P: "#b7b04a", L: "#a9c94a", M: "#74b23c", D: "#3f9030", F: "#276a22", // the wheat, paler to darker
  T: "#c0663a", t: "#8a4527", // terracotta
  h: "#ebebe4", H: "#d6d8d0", // the lower cloths' shade
  G: "#9a9aa0", // grey (the ass, an old man's hair)
  j: "#6f8f3a", J: "#4d6b28", z: "#8aa382", // moss, thyme
  q: "#d9c49a", // straw and plaster
  f: "#ffd54a", i: "#ff9d2e", // a flame
  p: "#6d3b5e", // figs, plum
  x: "#f1e6c8", N: "#4a2e22", // cream, black nougat
  m: "#2b3a67", c: "#2f5a3c", // navy, cypress
  1: "#a9d4f5", 2: "#e7b9a0", 3: "#233055", // sky by day, at dawn and dusk, at night
  4: "#b9c2cc", 5: "#8b97a6", 6: "#3d465c", // grey sky: day, dusk, night
  7: "#9d8fb8", 8: "#6d607f", 9: "#1a1f38", // the far hills: day, dusk, night
  C: "#a35a3a", Z: "#6e5a48", V: "#4f6d8f", // cloaks
  K: "#e58aa0", // the lamb's ear
  W: "#b3b5ae", // the shadow under a cloth's hem
  Y: "#d99a2b", // the glazed jug
  A: "#7d7d86", // the ass's mane and muzzle
  "(": "#a9b3be", ")": "#7a8694", "[": "#343c50", // the hills in fog: day, dusk, night
  "<": "#93a29f", ">": "#66747f", "]": "#2c3545", // the cypress in fog
};
const art = (frames, o) => ({ frames, pal: NP_PAL, ...o });
const draw = (w, h, f) => { const g = grid(w, h); f(...pen(g), g); return out(g); };

// Saint Barbara's wheat: seven steps, one for each lead day (17–23 December),
// each taller, thicker and greener. A saucer 16 px wide; the shoots are drawn
// on their own, standing on the cotton.
const WHEAT_H = [2, 3, 5, 7, 9, 11, 13];
const WHEAT_COLS = [[3, 6, 9, 12], [2, 4, 7, 9, 12], [2, 4, 6, 8, 10, 12], [2, 3, 5, 7, 8, 10, 12, 13], [2, 3, 4, 6, 7, 9, 10, 11, 13], [1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 14], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]];
const WHEAT_INK = [["P"], ["P", "L"], ["L"], ["L", "M"], ["M"], ["M", "D"], ["D", "F", "M"]];
const WHEAT = WHEAT_H.map((hh, k) => draw(16, 14, (P, H, V) => {
  WHEAT_COLS[k].forEach((x, i) => {
    const top = 14 - hh + (i % 3 === 1 ? 1 : 0), ink = WHEAT_INK[k][i % WHEAT_INK[k].length];
    V(x, top, 13, ink);
    if (k >= 3 && i % 3 === 0) P(x + 1, top + 1, ink); // a bent tip
  });
}));
const SAUCER = [["..wwwwwwwwwwww..", "TwwwwwwwwwwwwwwT", "TTTTTTTTTTTTTTTT", "..tttttttttttt.."]];

// The window onto the village, 54 × 34: the sky by the time of day and the
// weather (snow drifted against the pane, rain beading it, fog that pales the
// hills and the cypress), a cypress that leans in the wind, the stone sill.
// Frame = light × 10 + sky × 2 + windy.
const SKY = { clear: 0, cloud: 1, rain: 2, snow: 3, fog: 4 };
const DRIFT = 10; // rows of snow at the foot of the pane: over the rim of the saucers before it
function windowArt(light, sky, windy) {
  return draw(54, 34, (P, H, V) => {
    const fog = sky === SKY.fog, air = sky === SKY.clear ? "123"[light] : "456"[light], hill = fog ? "()["[light] : "789"[light];
    for (let y = 2; y < 30; y++) H(2, 51, y, air);
    for (let x = 2; x <= 51; x++) V(x, 24 - Math.round(3 * Math.sin(x / 8)), 29, hill);
    if (sky === SKY.clear && light < 2) for (let y = 0; y < 5; y++) H(7 + (y % 4 ? 0 : 1), 11 - (y % 4 ? 0 : 1), 4 + y, "y");
    if (sky === SKY.clear && light === 2) [[6, 5], [14, 10], [24, 4], [31, 11], [39, 6], [10, 16]].forEach(([x, y]) => P(x, y, "n"));
    if (sky === SKY.cloud || sky === SKY.rain) [[4, 5, 11], [21, 8, 12]].forEach(([x, y, w]) => { H(x, x + w, y, "H"); H(x + 3, x + w - 3, y - 1, "H"); });
    // the cypress, bent by the mistral
    for (let y = 6; y < 28; y++) { const lean = windy ? Math.round((28 - y) / 4.5) : 0, half = y < 9 ? 0 : y < 13 ? 1 : 2; H(43 + lean - half, 43 + lean + half, y, fog ? "<>]"[light] : "c"); }
    if (windy) [[5, 12, 8], [20, 16, 9], [27, 4, 7]].forEach(([x, y, w]) => H(x, x + w, y, "n"));
    if (sky === SKY.rain) for (let i = 0; i < 30; i++) { const x = 3 + ((i * 17) % 48), y = 3 + ((i * 11) % 24); P(x, y, "g"); P(x, y + 1, i % 3 ? "v" : "g"); }
    if (sky === SKY.snow) {
      for (let i = 0; i < 26; i++) P(3 + ((i * 23) % 48), 3 + ((i * 13) % 20), "n");
      for (let x = 2; x <= 51; x++) { const d = Math.min(...[1, 18, 35, 52].map((m) => Math.abs(x - m))), top = 30 - DRIFT + (d > 5 ? 2 : d > 2 ? 1 : 0); V(x, top, 29, "n"); P(x, top, "H"); }
    }
    // the frame and the sill
    H(0, 53, 0, "b"); H(0, 53, 1, "l");
    for (const x of [0, 1, 52, 53]) V(x, 0, 30, x === 1 || x === 52 ? "l" : "b");
    for (const x of [18, 35]) V(x, 2, 29, "l");
    H(0, 53, 30, "x"); H(0, 53, 31, "q"); H(1, 52, 32, "H"); H(3, 50, 33, "H");
  });
}
const WINDOW = [0, 1, 2].flatMap((light) => [0, 1, 2, 3, 4].flatMap((sky) => [0, 1].map((w) => windowArt(light, sky, w))));
const windowFrame = (ctx) => {
  const light = ctx.phase === "night" ? 2 : ctx.phase === "dawn" || ctx.phase === "dusk" ? 1 : 0, f = ctx.family;
  const sky = f === "snow" ? SKY.snow : f === "rain" || f === "storm" ? SKY.rain : f === "fog" ? SKY.fog : f === "cloudy" || f === "exceptional" ? SKY.cloud : SKY.clear;
  return light * 10 + sky * 2 + (windOf(ctx) >= 2 ? 1 : 0);
};

// The santons: small, stiff, on a little round base, brightly painted, in old
// village dress. 15 wide (the shepherd with his sheep) or 9, 14 high.
function santon(w, o) {
  return draw(w, 14, (P, H, V) => {
    const c = 4; // the middle column
    H(c - 1, c + 1, 2, "s"); H(c - 1, c + 1, 3, "s"); P(c + 1, 2, "k");
    H(c - 2, c + 2, 1, o.hat); H(c - 1, c + 1, 0, o.hat);
    for (let y = 4; y <= 10; y++) H(c - (y > 7 ? 2 : 1) - 0, c + (y > 7 ? 2 : 1), y, o.top);
    if (o.skirt) for (let y = 7; y <= 11; y++) H(c - 2, c + 2, y, o.skirt);
    else { V(c - 1, 11, 11, o.legs || "a"); V(c + 1, 11, 11, o.legs || "a"); }
    if (o.apron) for (let y = 7; y <= 10; y++) H(c, c + 1, y, o.apron);
    V(c - 2, 5, 7, o.top); V(c + 2, 5, 7, o.top); P(c - 2, 8, "s"); P(c + 2, 8, "s");
    H(c - 3, c + 3, 12, "t"); H(c - 2, c + 2, 13, "t");
    if (o.more) o.more(P, H, V);
  });
}
// A sheep beside its shepherd: the woolly body, its bare pale face, the legs.
const SHEEP = (P, H, x, y) => { H(x + 1, x + 4, y - 1, "n"); for (const k of [0, 1]) H(x, x + 5, y + k, "n"); H(x + 1, x + 4, y + 2, "h"); P(x + 2, y, "H"); P(x + 4, y + 1, "H"); H(x + 5, x + 6, y - 2, "n"); H(x + 5, x + 6, y - 1, "2"); H(x + 5, x + 6, y, "2"); P(x + 5, y - 1, "k"); for (const k of [1, 4]) for (const j of [3, 4]) P(x + k, y + j, "a"); };
const SANTON_LIST = [
  ["shepherd", santon(15, { hat: "a", top: "C", more: (P, H, V) => { V(1, 2, 11, "l"); P(2, 1, "l"); SHEEP(P, H, 8, 7); H(1, 7, 12, "t"); H(7, 14, 12, "t"); H(8, 13, 13, "t"); } })],
  ["fishwife", santon(9, { hat: "n", top: "u", skirt: "r", apron: "x", more: (P, H) => { H(6, 8, 7, "l"); H(6, 8, 8, "b"); P(6, 6, "v"); P(8, 6, "G"); } })],
  ["drummer", santon(9, { hat: "k", top: "r", legs: "n", more: (P, H, V) => { for (let y = 6; y <= 10; y++) H(6, 8, y, "l"); H(6, 8, 6, "d"); H(6, 8, 10, "d"); P(6, 3, "l"); P(7, 4, "l"); P(8, 5, "l"); } })],
  ["ravi", santon(9, { hat: "n", top: "e", legs: "u", more: (P, H, V) => { P(2, 8, "e"); P(6, 8, "e"); V(1, 1, 5, "e"); V(7, 1, 5, "e"); P(2, 5, "e"); P(6, 5, "e"); P(1, 0, "s"); P(7, 0, "s"); H(0, 1, 1, "s"); H(7, 8, 1, "s"); } })],
  ["miller", santon(9, { hat: "n", top: "n", legs: "G", apron: "H", more: (P, H) => { H(0, 2, 3, "q"); H(0, 3, 4, "q"); H(0, 2, 5, "q"); P(1, 2, "a"); } })],
  ["fisherman", santon(9, { hat: "r", top: "v", legs: "m", more: (P, H, V) => { H(3, 5, 6, "n"); H(3, 5, 8, "n"); V(7, 6, 10, "q"); P(6, 10, "q"); P(8, 10, "q"); H(6, 8, 11, "G"); } })],
  ["herder", santon(9, { hat: "Z", top: "l", skirt: "Z", more: (P, H, V) => { H(3, 5, 4, "x"); V(7, 2, 11, "b"); H(5, 7, 1, "b"); P(7, 7, "s"); } })],
];
const SANTON_ORDER = SANTON_LIST.map(([n]) => n); // one more each lead day, in this order

// The stable, 34 × 23: a straw roof, the dark inside, the ox and the ass at
// the back, Mary (blue) and Joseph (brown, his staff) small and still, the
// manger in front. Frame 0: the manger empty; 1: a small still figurine in it.
function stableArt(filled) {
  return draw(34, 23, (P, H, V) => {
    for (let y = 0; y < 6; y++) H(16 - 3 * y, 17 + 3 * y, y, y % 2 ? "q" : "y");
    for (let y = 6; y < 21; y++) { H(2, 31, y, "N"); H(2, 3, y, "b"); H(30, 31, y, "b"); }
    // the ass (grey: its neck and head, the dark muzzle high over the manger) and the ox (brown, horns)
    V(8, 7, 8, "G"); V(10, 7, 8, "G"); H(8, 11, 9, "G"); H(8, 12, 10, "G"); H(9, 13, 11, "G"); H(12, 13, 10, "A"); H(12, 13, 11, "A"); P(10, 10, "k"); H(7, 7, 9, "A"); H(6, 9, 11, "G"); P(6, 10, "A"); H(4, 9, 12, "G"); H(4, 6, 13, "G"); H(4, 5, 14, "G");
    H(18, 19, 9, "x"); H(23, 24, 9, "x"); P(20, 10, "x"); P(22, 10, "x"); H(19, 23, 11, "C"); H(19, 23, 12, "C"); H(19, 23, 13, "C"); H(19, 22, 14, "q"); P(22, 12, "k");
    // Mary and Joseph
    H(7, 9, 13, "u"); H(7, 9, 14, "s"); P(9, 14, "u"); H(6, 10, 15, "u"); H(6, 10, 16, "u"); H(6, 10, 17, "v"); H(5, 11, 18, "v"); H(5, 11, 19, "v"); H(5, 11, 20, "t"); P(10, 17, "s");
    H(25, 27, 12, "a"); H(25, 27, 13, "s"); H(25, 27, 14, "a"); for (let y = 15; y <= 19; y++) H(24, 28, y, "Z"); H(23, 29, 20, "t"); V(29, 11, 19, "l"); P(24, 17, "s");
    // the manger with its straw
    H(14, 20, 17, "q"); H(13, 21, 18, "l"); H(14, 20, 19, "b"); P(14, 20, "b"); P(20, 20, "b"); P(13, 16, "q"); P(21, 16, "q"); P(15, 16, "y"); P(19, 16, "y");
    if (filled) { H(16, 18, 16, "n"); P(19, 16, "s"); P(19, 15, "s"); H(16, 17, 17, "n"); }
    H(0, 33, 21, "j"); H(0, 33, 22, "J");
    for (let x = 1; x < 34; x += 3) P(x, 21, "J");
  });
}
const STABLE = [stableArt(false), stableArt(true)];
// The trumpet angel above the stable, 13 × 9, hung by its thread.
const ANGEL = [draw(13, 9, (P, H, V) => {
  P(5, 0, "H"); H(4, 6, 1, "y"); H(4, 6, 2, "s"); P(6, 2, "k"); P(4, 2, "y");
  H(0, 2, 2, "n"); H(0, 3, 3, "n"); H(1, 3, 4, "n");
  H(4, 6, 3, "v"); H(4, 7, 4, "v"); H(3, 7, 5, "v"); H(3, 7, 6, "n"); H(2, 7, 7, "n"); H(2, 4, 8, "n");
  H(7, 10, 3, "y"); V(11, 2, 4, "y"); V(12, 1, 5, "y"); P(7, 4, "s");
})];
// A sprig of thyme for an olive tree, 7 × 11.
const THYME = [["..zz...", ".zzzz..", "zzjzzz.", "zzzzjzz", ".zjzzz.", "..zzz..", "...a...", "..a.a..", "...a...", "...a...", "..aaa.."]];
// The mossy hill behind the villagers, 95 × 11, dug out for the stable.
const HILL = [draw(95, 11, (P, H, V) => {
  for (let x = 0; x < 95; x++) {
    const top = 2 + Math.max(0, 3 - Math.min(x, 94 - x)) - (Math.sin(x / 2.3) > 0.6 ? 1 : 0);
    V(x, top, 10, "j"); if (Math.sin(x / 2.3) > 0) P(x, top + 1, "z");
    for (let y = top + 3; y < 11; y += 3) if ((x * 5 + y * 3) % 7 === 0) P(x, y, "J");
  }
})];
const MOSS = [draw(8, 3, (P, H) => { H(1, 6, 0, "j"); H(0, 7, 1, "j"); H(0, 7, 2, "J"); P(2, 1, "J"); P(5, 0, "J"); })];

// The table, 78 × 37: its top seen a little from above and its front. The
// bare wood is one picture; each of the three white cloths is another, laid
// over it: each smaller than the one below, so all three hems show, a soft
// shadow under each hem and no line down the sides of the upper two.
const TABLE_W = 78, TABLE_TOP = 14, TABLE_FRONT = 26, TABLE_H = 37;
const TABLE = [draw(TABLE_W, TABLE_H, (P, H, V) => {
  for (let y = TABLE_TOP; y < TABLE_FRONT; y++) H(2, 75, y, "l");
  for (const x of [5, 8, 68, 71]) for (let y = TABLE_FRONT; y < TABLE_H; y++) H(x, x + 1, y, "a");
  H(2, 75, TABLE_FRONT - 1, "b"); H(2, 75, TABLE_FRONT, "b"); H(2, 75, TABLE_FRONT + 1, "a");
})];
const CLOTHS = [[0, 35, "H"], [4, 32, "h"], [8, 29, "n"]]; // [inset, hem row, shade], the lowest first
const CLOTH = CLOTHS.map(([inset, hem, ink], k) => draw(TABLE_W, TABLE_H, (P, H, V) => {
  for (let x = inset; x <= TABLE_W - 1 - inset; x++) {
    const edge = Math.min(x - inset, TABLE_W - 1 - inset - x), low = hem - (Math.sin(x / 3.2 + k * 2) > 0.45 ? 1 : 0) - (edge < 1 ? 1 : 0);
    V(x, TABLE_TOP + (edge < 2 ? 1 : 0), low, ink);
    if (k) P(x, low + 1, "W"); // its shadow on the cloth below
    else P(x, low, "W");
    if (Math.sin(x / 3.2 + k * 2) < -0.9) V(x, TABLE_FRONT + 1, low - 1, k ? "H" : "W"); // a fold of the drape
  }
}));
// The cloths folded, waiting on the table: frame n - 1 for n of them; and the
// armful the grandmother carries.
const PILE = [["nnnnnnnnnnnn", "WWWWWWWWWWWW"], ["hhhhhhhhhhhh", "WWWWWWWWWWWW"], ["HHHHHHHHHHHH", "WWWWWWWWWWWW"]];
const FOLDED = [1, 2, 3].map((n) => [...Array(6 - 2 * n).fill("............"), ...PILE.slice(0, n).flat()]);
const ARMFUL = [["nnnnnnnn", "WWWWWWWW", "hhhhhhhh", "WWWWWWWW", "HHHHHHHH"]];
// A candle, 4 × 12: unlit, lit (a still flame).
const CANDLE = [false, true].map((lit) => draw(4, 12, (P, H, V) => {
  V(1, 4, 10, "x"); V(2, 4, 10, "q"); H(0, 3, 11, "y"); P(1, 3, "k");
  if (lit) { P(1, 0, "i"); H(1, 2, 1, "f"); H(1, 2, 2, "f"); P(2, 3, "i"); }
}));

// The thirteen desserts, each in a small dish 8 × 6.
const dish = (rows) => [...rows, "TTTTTTTT", ".tttttt."];
const DESSERTS = [
  ["flatbread", dish(["........", "..yyyy..", ".ylylyy.", "yyylylyy"])],
  ["figs", dish(["........", ".p...p..", "ppp.ppp.", "pppppppp"])],
  ["raisins", dish(["........", "..NpN...", ".pNpNpN.", "NpNNpNpN"])],
  ["almonds", dish(["........", "...ll...", ".ll.lbl.", "lblllbll"])],
  ["walnuts", dish(["........", ".bb..bb.", "babbbbab", "bbab.abb"])],
  ["white nougat", dish(["........", ".GGGGGG.", "GxexlxxG", "GxxxexxG"])],
  ["black nougat", dish(["........", ".NNNNNN.", ".NlNNlN.", ".NNNlNN."])],
  ["dates", dish(["........", "..da....", ".da.da..", "da.da.da"])],
  ["mandarins", dish(["....e...", "...ii...", ".ii.iii.", "iiiiiiii"])],
  ["grapes", dish(["....a...", "..pppe..", ".pppppe.", "..pppp.."])],
  ["apples", dish(["..a...a.", ".rr..rr.", "rrrrrrrr", "rrrrrrrr"])],
  ["pears", dish(["..a..a..", "..L..L..", ".LL..LL.", "LLLLLLLL"])],
  ["oranges", dish(["........", ".yi..iy.", "yiiiyiii", "iiiiiiii"])],
];
// Where each dish stands on the table (its left, its top): a back row of six, a front row of seven.
const DISH_AT = [...[0, 1, 2, 3, 4, 5].map((i) => [12 + i * 9, 14]), ...[0, 1, 2, 3, 4, 5, 6].map((i) => [8 + i * 9, 20])];
// Which dishes are on the table when there are n of them (thinning after the day).
const DISH_KEEP = { 13: DESSERTS.map((_, i) => i), 8: [0, 2, 3, 5, 7, 8, 10, 11], 4: [0, 8, 3, 11] };

// The cupboard, 22 × 34: 0 shut, 1 open with the folded cloths, 2 open, the cloths taken.
const CUPBOARD = [0, 1, 2].map((k) => draw(22, 34, (P, H, V) => {
  H(1, 20, 0, "a"); H(0, 21, 1, "b"); H(0, 21, 2, "a");
  for (let y = 3; y <= 30; y++) H(1, 20, y, "b");
  V(1, 3, 30, "a"); V(20, 3, 30, "a"); H(1, 20, 30, "a"); V(2, 31, 33, "a"); V(19, 31, 33, "a");
  if (!k) { V(10, 4, 29, "a"); V(11, 4, 29, "a"); for (const x of [4, 13]) { H(x, x + 4, 6, "l"); H(x, x + 4, 27, "l"); V(x, 6, 27, "l"); V(x + 4, 6, 27, "l"); } P(9, 17, "y"); P(12, 17, "y"); return; }
  for (let y = 4; y <= 29; y++) H(4, 17, y, "N");
  H(4, 17, 13, "l"); H(4, 17, 22, "l"); V(2, 4, 29, "l"); V(19, 4, 29, "l");
  H(5, 9, 21, "q"); H(5, 9, 20, "q"); H(12, 16, 28, "T"); H(12, 16, 29, "t");
  if (k === 1) [[16, "n"], [17, "H"], [18, "n"], [19, "H"], [20, "n"], [21, "H"]].forEach(([y, c]) => H(6, 15, y - 9, c));
}));

// The family, facing right, the child 12 × 17 and the grandmother 12 × 21:
// walk 0–3, jump 4, slip 5, stand 6, reach 7, walking with both arms out 8–9
// (something carried), an arm held high 10.
function person(o) {
  const [head, waist, hem] = o.kid ? [5, 9, 13] : [6, 11, 18], hh = hem + 4;
  return ["step", "stand", "pace", "stand", "leap", "leap", "stand", "reach", "carry", "carry2", "high"].map((p) => draw(12, hh, (P, H, V) => {
    H(4, 7, 0, o.hair); H(3, 7, 1, o.hair);
    for (let y = 2; y < head; y++) { H(3, 4, y, o.hair); H(5, 7, y, "s"); }
    P(7, head - 3, "k"); H(4, 5, head - 1, "s"); P(3, head - 1, o.hair);
    if (o.bun) { H(1, 2, 1, o.hair); H(1, 2, 2, o.hair); }
    if (o.plait) { V(3, head - 1, head + 2, o.hair); P(3, head + 3, "r"); }
    for (let y = head; y <= hem; y++) { const wide = y > waist + 3 ? 2 : y > waist ? 1 : 0; H(4 - wide, 7 + wide, y, o.dress); }
    if (o.apron) { for (let y = waist; y < hem; y++) H(6, 8, y, o.apron); H(4, 7, waist, o.apron); }
    H(4, 7, head, o.collar);
    const feet = p === "step" || p === "carry" ? [3, 7] : p === "pace" ? [5, 6] : p === "leap" ? [2, 8] : p === "carry2" ? [5, 6] : [4, 7];
    for (const x of feet) { V(x, hem + 1, hem + 2, "s"); H(x, x + 1, p === "leap" ? hem + 2 : hem + 3, o.shoe); }
    const arm = head + 2;
    if (p === "reach" || p === "carry" || p === "carry2") { H(5, 9, arm, o.sleeve); H(10, 11, arm, "s"); }
    else if (p === "high") { P(7, head + 1, o.sleeve); P(8, head, o.sleeve); P(9, head - 1, o.sleeve); P(9, head - 2, o.sleeve); P(10, head - 3, "s"); P(10, head - 4, "s"); }
    else if (p === "leap") { P(3, head + 1, o.sleeve); P(2, head, "s"); P(8, head + 1, o.sleeve); P(9, head, "s"); }
    else { V(5, head + 1, waist - 1, o.sleeve); P(p === "step" ? 6 : p === "pace" ? 4 : 5, waist, "s"); }
  }));
}
const PEOPLE = {
  child: person({ kid: true, hair: "a", dress: "v", sleeve: "u", collar: "n", shoe: "k", plait: true }),
  grandmother: person({ hair: "G", bun: true, dress: "p", sleeve: "m", collar: "x", apron: "x", shoe: "k" }),
};

// The shepherds and the drummer on their way, 16 × 22, facing right: a wide
// hat, a long cloak (blown back when windy), plain. Walk 0–3, jump 4, slip 5, stand 6.
function cloaked(o, windy) {
  return [1, 0, 2, 0, 1, 2, 0].map((p, i) => draw(16, 22, (P, H, V) => {
    H(6, 10, 1, o.hat); H(6, 10, 2, o.hat); H(4, 12, 3, o.hat);
    for (let y = 4; y <= 7; y++) H(7, 10, y, "s"); V(6, 4, 7, "a"); P(9, 5, "k");
    for (let y = 8; y <= 18; y++) { const back = Math.floor((y - 8) / 4) + (windy && y > 10 ? Math.floor((y - 9) / 2) - (i % 2) : 0); H(Math.max(0, 5 - back), 10 + (y > 13 ? 1 : 0), y, o.cloak); }
    H(6, 10, 8, o.cape); H(5, 11, 9, o.cape); H(5, 11, 10, o.cape); V(8, 11, 18, o.cape);
    const feet = [[6, 9], [5, 10], [7, 8]][p];
    for (const x of feet) { V(x, 19, 20, "a"); H(x, x + 1, 21, "k"); }
    if (o.more) o.more(P, H, V, i);
  }));
}
const crook = { hat: "a", cloak: "C", cape: "t", more: (P, H, V) => { V(14, 2, 21, "l"); H(12, 14, 1, "l"); P(12, 2, "l"); H(11, 13, 12, "s"); } };
// The tambourinaire: the pipe in one hand, the long drum hung from that arm, the stick in the other.
const piper = { hat: "k", cloak: "V", cape: "m", more: (P, H, V, i) => {
  H(10, 13, 7, "l"); P(14, 8, "l"); H(12, 13, 8, "s");
  H(10, 13, 11, "s"); H(11, 15, 12, "d"); for (let y = 13; y <= 18; y++) H(11, 15, y, y % 2 ? "l" : "q"); H(11, 15, 19, "d");
  H(7, 8, 11, "s"); if (i % 2) { P(9, 11, "a"); P(10, 11, "a"); P(11, 11, "a"); P(12, 11, "n"); } else { P(9, 10, "a"); P(10, 9, "a"); P(11, 8, "a"); P(12, 8, "n"); }
} };
// A shepherd pulling the little cart, 36 × 22: the newborn lamb lying in it,
// greenery along its rim, ribbons; the wheel turns as he walks.
function carter(windy) {
  return cloaked({ hat: "a", cloak: "Z", cape: "b" }, windy).map((f, i) => stamp(draw(36, 22, (P, H, V) => {
    // the lamb, lying: its woolly body, its head up, the legs folded
    H(5, 13, 7, "n"); H(3, 15, 8, "n"); H(3, 15, 9, "n"); H(3, 15, 10, "n"); H(4, 14, 11, "n");
    H(13, 17, 4, "n"); H(13, 18, 5, "n"); H(13, 18, 6, "n"); H(13, 16, 7, "n"); P(16, 5, "k"); P(18, 6, "K"); P(18, 6, "s"); H(11, 12, 4, "h"); P(12, 5, "s");
    P(6, 9, "h"); P(9, 8, "h"); P(11, 10, "h");
    // the cart, its greenery and ribbons
    H(1, 18, 12, "e"); for (let x = 1; x <= 18; x += 2) { P(x, 11, x % 4 === 1 ? "e" : "D"); P(x + 1, 13, "D"); }
    for (let y = 13; y <= 16; y++) H(2, 17, y, y === 13 ? "e" : "b");
    for (const [x, ink] of [[2, "r"], [16, "y"]]) { const b = windy ? 1 : 0; P(x - b, 13, ink); P(x - 2 * b - (i % 2 && windy ? 1 : 0), 14, ink); P(x - 3 * b, 15 - b, ink); P(x + 1, 14, ink); P(x + 1, 15, ink); }
    P(1, 11, "r"); P(18, 11, "u");
    // the wheel and the shaft to the hand
    H(8, 12, 15, "a"); H(7, 13, 16, "a"); for (let y = 17; y <= 19; y++) { P(6, y, "a"); P(14, y, "a"); } H(7, 13, 20, "a"); H(8, 12, 21, "a");
    if (i % 2) { V(10, 17, 19, "l"); H(8, 12, 18, "l"); } else { P(8, 17, "l"); P(12, 17, "l"); P(10, 18, "l"); P(8, 19, "l"); P(12, 19, "l"); }
    H(18, 27, 14, "a");
  }), f, 20, 0));
}
const WALKERS = {
  piper: cloaked(piper, false), piperWind: cloaked(piper, true),
  shepherd: cloaked(crook, false), shepherdWind: cloaked(crook, true),
  carter: carter(false), carterWind: carter(true),
};
// Small things carried, and a note of the pipe.
// The jug of water: held upright (the handle to the hand) and tipped, its
// spout down; the water falling from it, in two steps.
const JUG = [[".YYY...", "Y.YYY.Y", "Y.YYYY.", "Y.TYYT.", ".TTTTT.", "..TTT.."], ["..YY...", ".Y.YY..", ".YYYYY.", "..TYYYY", "...TTYY", "....T.Y"]];
const WATER = [["g.", "gn", "vg", "ng", "gv", "gn", "vg", "ng"], ["g.", "vg", "ng", "gv", "gn", "vg", "ng", "gv"]];
const PLATE = [["........", "wwwwwwww", ".WWWWWW."]];
const NOTE = [["...K.", "...KK", "...K.", "...K.", ".KKK.", ".KK.."]];

const ART = {
  wheat: art(WHEAT, { ring: false }), saucer: art(SAUCER), window: art(WINDOW), stable: art(STABLE), angel: art(ANGEL),
  thyme: art(THYME), moss: art(MOSS), hill: art(HILL), table: art(TABLE), cloth0: art([CLOTH[0]]), cloth1: art([CLOTH[1]], { ring: false }), cloth2: art([CLOTH[2]], { ring: false }), folded: art(FOLDED), armful: art(ARMFUL), candle: art(CANDLE), cupboard: art(CUPBOARD),
  jug: art(JUG), water: art(WATER, { ring: false }), plate: art(PLATE), note: art(NOTE),
  ...Object.fromEntries(SANTON_LIST.map(([n, f]) => [`santon-${n}`, art([f])])),
  ...Object.fromEntries(DESSERTS.map(([, f], i) => [`dessert${i}`, art([f], { ring: false })])),
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, art(snowTop(f, { rel: true }), { ring: false })]])),
  ...Object.fromEntries(Object.entries(WALKERS).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, art(snowTop(f, { rel: true }), { ring: false })]])),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// The wheat's step (1–7) and the santons standing on a date. Lead day k (0 on
// 17 December): step k + 1; k santons until the day's one is set, then k + 1.
const leadDay = (ctx) => Math.max(0, Math.min(6, ctx.dayIndex | 0));
const wheatStep = (ctx) => (ctx.part === "lead" ? leadDay(ctx) + 1 : 7);
const santonCount = (ctx, st = {}) => (ctx.part === "lead" ? leadDay(ctx) + (st.santon ? 1 : 0) : 7);
const born = (ctx) => ctx.part === "after" || (ctx.part === "day" && ctx.dayIndex >= 1);
// The dishes on the table after the day: eight on the 26th, four on the 27th.
const dishesAfter = (ctx) => ((ctx.daysFromDay || 1) >= 2 ? 4 : 8);
// What the sequence shows as it opens, and its scene. st: what the date has
// seen (santon: the day's one set; angel: hung; cloths: the pile taken from
// the cupboard; spread: how many cloths lie on the table; wheat: moved to it;
// candles: set on it; dishes: how many stand there); n: the sequences since
// the window began, for the turns.
function plan(ctx, st = {}, n = 0) {
  const small = smallHours(ctx), dim = ctx.phase === "dusk" || ctx.phase === "night";
  const p = {
    scene: "quiet", turn: null, wheat: wheatStep(ctx), santons: santonCount(ctx, st), angel: !born(ctx) ? !!st.angel : true,
    infant: born(ctx), sill: true, table: null, cupboard: null,
  };
  const table = (o) => ({ cloths: 3, pile: 0, wheat: true, candles: true, lit: dim, dishes: 0, ...o });
  const bare = (pile) => table({ cloths: 0, pile, wheat: false, candles: false, lit: false });
  if (ctx.part === "lead") {
    p.angel = false;
    if (!small) { p.scene = "lead"; p.turn = n % 2 ? "water" : st.santon ? "look" : "santon"; }
    return p;
  }
  if (ctx.part === "day" && !ctx.dayIndex) {
    if (small) return p;
    if (ctx.phase === "dusk") {
      const spread = st.spread || 0;
      p.scene = "lay"; p.angel = true;
      p.sill = !st.wheat;
      p.table = table({ cloths: spread, pile: 3 - spread, wheat: !!st.wheat, candles: !!st.candles, lit: !!st.candles });
    } else if (ctx.phase === "night") {
      p.scene = "supper"; p.angel = true; p.sill = false;
      p.turn = (st.dishes || 0) < 13 ? "serve" : n % 2 ? "shepherds" : "table";
      p.table = table({ dishes: st.dishes || 0 });
    } else {
      p.scene = "ready";
      p.turn = st.angel && st.cloths ? ["look", "water", "pile"][n % 3] : n % 2 ? (st.cloths ? "water" : "cloths") : st.angel ? "look" : "angel";
      p.cupboard = st.cloths ? null : 1; // once empty, it leaves
      p.table = bare(st.cloths ? 3 : 0);
    }
    return p;
  }
  p.sill = false;
  if (ctx.part === "day") {
    p.scene = small ? "return" : "feast";
    p.turn = small ? null : n % 2 ? "crib" : "table";
    p.table = table({ dishes: 13 });
    return p;
  }
  p.scene = small ? "quiet" : "keep";
  p.turn = small ? null : n % 2 ? "look" : "tidy";
  p.table = table({ dishes: dishesAfter(ctx), lit: dim && !small });
  return p;
}

// ---- the home's things, each a decoration on a card of its own
const bx = (x) => (x + 1) * 2; // art x (or y) inside an outlined sprite → px
const WIN = { w: 112, h: 72 }, TAB = { w: (TABLE_W + 2) * 2, h: (TABLE_H + 2) * 2 }, CUP = { w: 48, h: 72 };
// The crib's places (art px from its left): the villagers either side of the
// stable, filled from it outwards, so the next one's outer side is still
// free: that is where the child stands to set it. The drummer and the
// fisherman stand higher, on the hill behind the others.
const CRIB_X = { ravi: 1, drummer: 7, fishwife: 13, shepherd: 22, miller: 70, fisherman: 76, herder: 82 }, UP_HILL = { drummer: 8, fisherman: 8 };
const CRIB_STABLE_X = 36, CRIB = { w: 194, h: 76, ground: 72 }; // ground: px, where every base stands
const THYME_AT = [0, 36, 176]; // px: up on the hill, clear of the stable and of the shepherd's sheep
// Every piece of a thing names its slot (data-k) and its look (data-v), so a
// change fades in what is new and leaves the rest as it stands (change()).
const slot = (k, v = "", more = "") => ({ attrs: `data-k="${k}" data-v="${v}" ${more}` });
// A saucer of wheat at (x, y) px of its box: the saucer and, on its cotton, the shoots.
const saucerHtml = (S, i, step, x, y) => frameHtml(S.saucer, 0, x, y, slot(`saucer${i}`, "", "data-saucer")) + frameHtml(S.wheat, step - 1, x + 2, y - 24, slot(`wheat${i}`, step, `data-wheat="${step}"`));
function windowHtml(S, d) {
  // the mild sun on the wheat, kept inside the pane
  const sun = d.sun ? `<div ${slot("sun").attrs} style="position:absolute;left:6px;top:6px;width:100px;height:58px;opacity:.4;background:radial-gradient(65px 65px at 50% 86%,#ffdf70cc,#ffe38a88 55%,#ffe38a00)"></div>` : "";
  return frameHtml(S.window, d.frame, 0, 0, slot("window", d.frame, `data-window="${d.frame}"`)) + (d.sill ? [2, 19, 36].map((x, i) => saucerHtml(S, i, d.step, bx(x) - 2, 52)).join("") : "") + sun;
}
// The px a santon or the angel is drawn at in the crib's box: [left, top].
const santonAt = (S, name) => [CRIB_X[name] * 2, CRIB.ground - S[`santon-${name}`].h - 2 * (UP_HILL[name] || 0)];
const ANGEL_AT = [CRIB_STABLE_X * 2 + 22, 6];
function cribHtml(S, d) {
  let h = "";
  for (let x = 0; x < CRIB.w - 16; x += 16) h += frameHtml(S.moss, 0, x, CRIB.h - S.moss.h);
  for (const x of THYME_AT) h += frameHtml(S.thyme, 0, x, CRIB.ground - S.thyme.h - 18, { attrs: "data-thyme" });
  h += frameHtml(S.hill, 0, 0, CRIB.h - S.hill.h - 2);
  const out = SANTON_ORDER.slice(0, d.santons), figure = (name) => frameHtml(S[`santon-${name}`], 0, ...santonAt(S, name), slot(name, "", `data-santon="${name}"`));
  h += out.filter((name) => UP_HILL[name]).map(figure).join("");
  h += frameHtml(S.stable, d.infant ? 1 : 0, CRIB_STABLE_X * 2, CRIB.h - S.stable.h, slot("stable", +d.infant, `data-manger="${d.infant ? "filled" : "empty"}"`));
  if (d.angel) h += frameHtml(S.angel, 0, ...ANGEL_AT, slot("angel", "", "data-angel"));
  return h + out.filter((name) => !UP_HILL[name]).map(figure).join("");
}
function tableHtml(S, d) {
  let h = frameHtml(S.table, 0, 0, 0, slot("table", "", `data-cloths="${d.cloths}"`));
  for (let k = 0; k < d.cloths; k++) h += frameHtml(S[`cloth${k}`], 0, k && 2, k && 2, { ...slot(`cloth${k}`), style: `transform-origin:50% ${TABLE_TOP * 2}px;` });
  if (d.pile) h += frameHtml(S.folded, d.pile - 1, 66, 26, slot("pile", d.pile, `data-folded="${d.pile}"`));
  if (d.candles) [24, 48, 71].forEach((x, i) => { h += (d.lit ? steadyGlowHtml(30, bx(x) + 4, 6, { opacity: 0.4, ...slot(`glow${i}`) }) : "") + frameHtml(S.candle, d.lit ? 1 : 0, bx(x), 4, slot(`candle${i}`, "", `data-candle="${d.lit ? "lit" : "unlit"}"`)); });
  if (d.wheat) [6, 30, 53].forEach((x, i) => { h += saucerHtml(S, i, d.step, bx(x), 22); });
  (DISH_KEEP[d.dishes] || DISH_KEEP[13].slice(0, d.dishes)).forEach((i) => {
    const [x, y] = DISH_AT[i];
    h += frameHtml(S[`dessert${i}`], 0, bx(x) - 2, bx(y), slot(`dish${i}`, "", `data-dish="${i}"`));
  });
  return h;
}
const HTML = { window: windowHtml, crib: cribHtml, table: tableHtml, cupboard: (S, d) => frameHtml(S.cupboard, d.open, 0, 0, slot("cupboard", d.open, `data-cupboard="${d.open}"`)) };
const SIZE = { window: WIN, crib: CRIB, table: TAB, cupboard: CUP };
// The thing id set to data (flat fields, compared by value) and redrawn only
// when something in it differs. Never a dip of the whole thing: a piece that
// is new fades in (a cloth falls open), one that is gone fades out, a new look
// comes up over the old one, and all else, the lit candles too, stays as it
// stands. cut: a slot shown at once (the santon the child has just put down).
function change(run, id, data, cut) {
  const d = propLive(run.np[id]);
  if (!d || Object.keys(data).every((k) => d.data[k] === data[k])) return;
  const pieces = () => { const b = firstBox(d); return new Map(b ? [...b.el.querySelectorAll("[data-k]")].map((e) => [e.dataset.k, e]) : []); };
  const was = pieces();
  Object.assign(d.data, data);
  DECOR.redraw(d);
  const now = pieces(), box = firstBox(d);
  if (!box || [...now].every(([k, e]) => was.get(k) === e)) return; // not on view: drawn when it is again
  const gone = (e, kf, ms) => { for (const k of Object.keys(e.dataset)) delete e.dataset[k]; run.fx(e, kf, { duration: ms, fill: "forwards" }).finished.then(() => e.remove(), () => e.remove()); }; // no piece any more
  for (const [k, e] of now) {
    const old = was.get(k);
    if (k === cut || (old && old.dataset.v === e.dataset.v)) continue;
    if (old) { e.before(old); gone(old, [{ opacity: 1 }, { opacity: 1 }], 450); }
    run.fx(e, [k.startsWith("cloth") ? { opacity: 0, transform: "scaleY(.35)", offset: 0 } : { opacity: 0, offset: 0 }], { duration: 400, easing: "ease-out" });
  }
  for (const [k, e] of was) if (!now.has(k)) { box.el.appendChild(e); gone(e, [{ opacity: 0, offset: 1 }], 400); }
}
// Where the thing id stands (a card, or null): the card in view where it hides
// least of what is drawn above it, one with room for a figure beside it and
// none of the home's things on it before the others. Words and buttons count
// fully (blankCost), pictures and graphs a sixth of the little they do there:
// these things are wide, and a wide stretch of a graph is still less than a label.
// clear: only a card where it hides no words or buttons, else null.
const FIGURE = 44; // px beside a thing for somebody to stand on its card
function cardFor(run, id, clear = false) {
  const sz = SIZE[id], own = ownCard(run), used = Object.values(run.np.on), spot = { w: sz.w, up: sz.h - 2 };
  const ok = byTop(DECOR.forDecor(run.owner), (c) => c.el !== own && c.width >= sz.w + 8 && c.top >= 0 && c.top < innerHeight - 24);
  const harm = (c) => blankCost(Array.isArray(c.ink) ? { ...c, ink: c.ink.map((q) => (q.k < 1 ? { ...q, k: q.k / 6 } : q)) } : c, spot);
  const cost = new Map(ok.map((c) => [c, harm(c) + (c.width < sz.w + FIGURE ? 2000 : 0) + ((c.room != null ? c.room : c.top - KEEP.y) < sz.h ? 1e5 : 0)]));
  const best = (list) => blankFirst(list.sort((a, b) => cost.get(a) - cost.get(b)), spot)[0];
  const c = best(ok.filter((c) => !used.includes(c.el))) || best(ok)
    || blankFirst(byTop(DECOR.forDecor(run.owner), (c) => c.el !== own).sort((a, b) => b.width - a.width), spot)[0] || null;
  const words = (k) => (Array.isArray(k.ink) ? blankCost({ ...k, ink: k.ink.filter((q) => q.k >= 1) }, spot) : harm(k));
  return c && clear && words(c) > 0 ? null : c;
}
// The thing id on its card, kept for the window. Once the wheat has left the
// sill (from dusk on the 24th) the window is only the view, and it comes only
// where it hides no words (on a phone the table and the crib take the cards
// that have room).
function thing(run, id, data) {
  const H = run.np;
  if (propLive(H[id])) { change(run, id, data); return H[id]; }
  const S = sprites(), sz = SIZE[id], c = cardFor(run, id, id === "window" && !data.sill);
  if (!c) return null;
  H.on[id] = c.el;
  H[id] = run.decorate({
    id, zone: "centre-top", at: 0.5, inset: 4, sink: 2, w: sz.w, h: sz.h, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data: { ...data },
    draw: (box) => { box.el.innerHTML = HTML[id](S, box.data); },
  });
  return H[id];
}
// The mild light on the wheat: under a clear sky until nightfall, while the saucers are on the sill.
const sunOnWheat = (ctx, sill = true) => !!sill && (ctx.family === "clear" || ctx.family === "partly") && ctx.phase !== "night";
// The home as the plan p has it; a thing of an earlier time of day that the
// plan has no more (the cupboard, once it is dusk) leaves.
function home(run, ctx, p) {
  const H = run.np, want = {
    table: p.table && { ...p.table, step: p.wheat },
    crib: { santons: p.santons, angel: p.angel, infant: p.infant },
    window: { frame: windowFrame(ctx), sill: p.sill, step: p.wheat, sun: sunOnWheat(ctx, p.sill) },
    cupboard: p.cupboard != null && { open: p.cupboard },
  };
  for (const id of Object.keys(want)) {
    if (want[id]) thing(run, id, want[id]);
    else if (H[id]) { DECOR.retire(H[id]); delete H[id]; delete H.on[id]; }
  }
}

// ---- the family: indoors, each comes onto the thing's own card
const FIG = 14, HAND = 18; // px: half a figure's width; where what it holds begins, from its back edge
const WHO = { child: { name: "child" }, grandmother: { name: "grandmother" } }; // data-sf-actor
const dress = (run, el, look, who) => LOOKS.dress(run, el, look, { strips: { snow: sprites()[`${who}Snow`] }, glow: 56 });
// A leg along the card a thing stands on, with room for a figure; and the thing's box.
function legAt(run, id) {
  const box = propLive(run.np[id]) && firstBox(run.np[id]);
  const c = box && DECOR.forPass(run.owner).find((k) => k.el === box.card.el && k.room >= 48);
  return c ? { box, leg: { c, x0: c.l + 16, x1: c.r - 16, y: c.top - (c.cap ? 2 : 0) } } : null;
}
// Where a figure stands on the leg L for something it tends from x = at(s),
// s the side of it it stands on (-1 left, 1 right): the wished side, or the
// other one when the card has no room for it there (never on top of the thing
// while there is a way round). → { s, x, turned }.
function standAt(L, side, at) {
  const l = Math.min(L.x0, L.x1) - 2, r = Math.max(L.x0, L.x1) + 2, over = (s) => Math.max(0, l - at(s), at(s) - r);
  const s = over(side) <= over(-side) ? side : -side;
  return { s, x: onLeg(L, at(s)), turned: s !== side };
}
const sideOf = (box, gap = FIG + 4) => (s) => (s < 0 ? box.x - gap : box.x + box.w + gap);
// What a figure holds in its hands (one thing at a time): sprite sp, its top at y.
const letGo = (a) => { const e = a.el.querySelector('[data-look="prop"]'); if (e) e.remove(); };
const hold = (a, sp, y, x = HAND, f = 0) => { letGo(a); return wearFrame(a.el, sp, x, y, "prop", f); };
// Figures at things of the home, in one scene: each fades in on the thing's
// card at its end nearest the place, walks up to it, plays beat(C, a, d)
// facing it and goes back the way it came. list: { who, at (the thing), side
// (the wished one), spot(at) → a side's x, take(a, d) (what it brings), beat,
// stay, after }. Two at one side stand one behind the other. Where no thing
// has a card with room, the first strolls along the bottom of the screen, and
// after() puts the home as it would be.
async function visit(run, ctx, ...list) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), all = list.map((o) => ({ ...o, spot: o.spot || ((at) => sideOf(at.box)), at: legAt(run, o.at) })), here = all.filter((o) => o.at);
  const cast = here.length ? here : all.slice(0, 1), look = LOOKS.of(ctx, { indoor: !!here.length }), side = run.npSide, stood = [];
  return castPass(run, { side, legs: here.length ? here.map((o) => o.at.leg) : null, speed: 54, stand: 6 }, (C, legs) => Promise.all(cast.map((o) => safe(async () => {
    const a = C.actor(S[o.who], WHO[o.who].name, { dress: (el) => dress(run, el, look, o.who) });
    if (!legs) { if (o.after) o.after(); await C.stroll(a, side, 7000); return; }
    const L = o.at.leg, at = o.spot(o.at), near = standAt(L, o.side || -side, at);
    const queue = stood.filter((q) => q.el === L.c.el && q.s === near.s && Math.abs(q.x - near.x) < 2 * FIG).length;
    const x = onLeg(L, near.x + near.s * queue * (2 * FIG + 6)), d = -near.s, X = { C, L };
    stood.push({ el: L.c.el, s: near.s, x });
    // the end of the card on that side; a place in front of the thing is stepped up to where it is
    const from = near.turned && o.inFront ? x : near.s < 0 ? L.x0 : L.x1;
    if (o.take) { o.take(a, d); a.carry = 8; }
    await routeStepIn(X, a, from, d, 600, L.y, o.take ? 7 : 6);
    if (Math.abs(x - from) > 4) await $(C.walk(a, L, x));
    C.pose(a, o.take ? 7 : 6, d);
    if (o.beat) await $(o.beat(C, a, d, o.at));
    C.pose(a, a.carry ? 7 : 6, d);
    await $(C.wait(o.stay || 900));
    if (Math.abs(x - from) > 4) await $(C.walk(a, L, from));
    await routeStepOut(X, a, near.s);
  }))));
}
const reach = async (C, a, d, ms) => { C.pose(a, 7, d); return C.wait(ms); };
// Pleased with what it sees: two small hops where it stands.
const glad = async (run, C, a, d) => { C.pose(a, 6, d); if (!(await C.wait(900))) return false; bob(run, a, [0, -5, 0, -4, 0], 700); return C.wait(1500); };
// The jug lifted over the nearest saucer and tipped: the water falls from its
// spout onto the cotton.
const JUG_AT = 12, SPOUT = 24; // px: the jug's top as it is carried; the spout tipped, from the figure's middle
const saucerSide = ({ box }) => (s) => (s < 0 ? box.x + 20 - SPOUT : box.x + box.w - 20 + SPOUT);
async function pour(run, C, a, d) {
  const S = sprites();
  if (!(await C.wait(400))) return false;
  C.pose(a, 10, d); hold(a, S.jug, -8, 20);
  if (!(await C.wait(350))) return false;
  hold(a, S.jug, -6, 22, 1);
  const w = wearFrame(a.el, S.water, 36, 7, "water");
  for (let k = 0; k < 14; k++) { setFrame(w, S.water, k % 2); if (!(await C.wait(150))) break; }
  w.remove();
  C.pose(a, 7, d); hold(a, S.jug, JUG_AT);
  return C.wait(400);
}
const looking = (run, o = {}) => ({ who: "child", at: "crib", beat: (C, a, d) => glad(run, C, a, d), ...o });
const watering = (run) => ({ who: "child", at: "window", spot: saucerSide, take: (a) => hold(a, sprites().jug, JUG_AT), beat: (C, a, d) => pour(run, C, a, d) });
const SCENE = {
  // the small hours: the grandmother looks in, at the wheat or the table
  async quiet(run, ctx, p) {
    await visit(run, ctx, { who: "grandmother", at: p.table ? "table" : "window", stay: 3600 });
  },
  async lead(run, ctx, p, D) {
    if (p.turn === "water") return visit(run, ctx, watering(run));
    if (p.turn === "look") return visit(run, ctx, looking(run));
    // the day's santon: carried to its place in the child's hands, lowered and let go there
    const S = sprites(), name = SANTON_ORDER[leadDay(ctx)], sp = S[`santon-${name}`], [px0, top] = santonAt(S, name), LIFT = 8;
    const put = () => { diaryMark(D, "santon"); change(run, "crib", { santons: santonCount(ctx, D.st) }, name); };
    const low = S.child.h - (CRIB.h - top); // its top in the child's box when it stands on the moss
    return visit(run, ctx, {
      who: "child", at: "crib", side: CRIB_X[name] < CRIB_STABLE_X ? -1 : 1, inFront: true, after: put,
      spot: ({ box }) => (s) => box.x + px0 + sp.w / 2 + s * (HAND + sp.w / 2 - FIG),
      take: (a, d) => { const e = hold(a, sp, low - LIFT); if (d < 0) e.firstChild.style.transform = "scaleX(-1)"; }, // never its mirror image
      beat: async (C, a, d) => {
        if (!(await C.wait(400))) return false;
        const e = a.el.querySelector('[data-look="prop"]');
        if (!(await C.move(e, [{ transform: "translateY(0px)" }, { transform: `translateY(${LIFT}px)` }], 450, "ease-in-out"))) return false;
        letGo(a); a.carry = null; put();
        if (!(await reach(C, a, d, 500))) return false;
        C.pose(a, 6, d);
        return C.wait(900);
      },
    });
  },
  async ready(run, ctx, p, D) {
    if (p.turn === "cloths") return bringCloths(run, ctx, D);
    if (p.turn === "water") return visit(run, ctx, watering(run));
    if (p.turn === "look") return visit(run, ctx, looking(run));
    if (p.turn === "pile") return visit(run, ctx, { who: "grandmother", at: "table", beat: (C, a, d) => C.hold([[a, [7, 6], d]], 2600, 650) }); // the pile smoothed
    // the angel: held up beside the stable, it goes up on its thread to its place above
    const S = sprites(), hang = () => { diaryMark(D, "angel"); change(run, "crib", { angel: true }, "angel"); }, mid = ANGEL_AT[0] + S.angel.w / 2;
    return visit(run, ctx, {
      who: "child", at: "crib", after: hang, spot: ({ box }) => (s) => box.x + mid + s * 34, take: (a) => hold(a, S.angel, 6, HAND - 4),
      beat: async (C, a, d, at) => {
        if (!(await C.wait(300))) return false;
        C.pose(a, 10, d); hold(a, S.angel, -14, HAND - 4);
        if (!(await C.wait(400))) return false;
        const from = onActor(a, [HAND - 4 + S.angel.w / 2, -14 + S.angel.h]);
        letGo(a); a.carry = null;
        if (!(await C.toss(S.angel, 0, from, { x: at.box.x + mid, y: at.box.y + ANGEL_AT[1] + S.angel.h }, 0, 1000))) return false;
        hang();
        if (!(await C.wait(500))) return false;
        return glad(run, C, a, d);
      },
    });
  },
  // Each step is marked as it shows; begun again, the laying goes on from there.
  async lay(run, ctx, p, D) {
    const step = (mark, v, data) => { diaryMark(D, mark, v); change(run, "table", data); };
    const spread = (k) => step("spread", k, { cloths: k, pile: 3 - k });
    const wheat = () => { step("wheat", true, { wheat: true }); change(run, "window", { sill: false, sun: false }); };
    const candles = () => step("candles", true, { candles: true, lit: true });
    if (D.st.candles) return visit(run, ctx, { who: "grandmother", at: "table", stay: 3000 }, looking(run));
    return visit(run, ctx, {
      who: "grandmother", at: "table", after: () => { spread(3); wheat(); candles(); },
      beat: async (C, a, d) => {
        C.pose(a, 7, d);
        if (!(await C.wait(400))) return false;
        for (let k = (D.st.spread || 0) + 1; k <= 3; k++) { spread(k); C.pose(a, 7, d); if (!(await C.wait(900))) return false; C.pose(a, 6, d); if (!(await C.wait(350))) return false; }
        C.pose(a, 7, d);
        if (!D.st.wheat) { wheat(); if (!(await C.wait(1100))) return false; }
        candles();
        return C.wait(1100);
      },
    });
  },
  async supper(run, ctx, p, D) {
    if (p.turn === "shepherds") return walk(run, ctx, D);
    if (p.turn === "table") return visit(run, ctx, { who: "grandmother", at: "table", stay: 2600 }, { who: "child", at: "table", side: run.npSide, stay: 2600 });
    const serve = (n) => { diaryMark(D, "dishes", n); change(run, "table", { dishes: n }); };
    return visit(run, ctx, {
      who: "grandmother", at: "table", after: () => serve(13), take: (a) => hold(a, sprites().plate, 10),
      beat: async (C, a, d) => {
        for (const n of [4, 9, 13]) if (n > (D.st.dishes || 0)) { serve(n); if (!(await C.wait(1200))) return false; }
        letGo(a); a.carry = null;
        return true;
      },
    });
  },
  // the night of the 24th, after midnight: home again, the child at the crib
  async return(run, ctx) {
    await visit(run, ctx, { who: "child", at: "crib", stay: 3400 }, { who: "grandmother", at: "table", stay: 3400 });
  },
  async feast(run, ctx, p) {
    if (p.turn === "crib") await visit(run, ctx, looking(run));
    else await visit(run, ctx, { who: "grandmother", at: "table", stay: 3000 }, { who: "child", at: "table", side: run.npSide, stay: 3000 });
  },
  async keep(run, ctx, p) {
    if (p.turn === "look") await visit(run, ctx, looking(run));
    else await visit(run, ctx, { who: "grandmother", at: "table", beat: async (C, a, d) => { if (!(await reach(C, a, d, 800))) return false; hold(a, sprites().plate, 10); a.carry = 8; return C.wait(500); } });
  },
};
// The grandmother takes the folded cloths from the cupboard to the table. The
// pile taken is marked at once: whatever stops her then, it lies on the table.
async function bringCloths(run, ctx, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), from = legAt(run, "cupboard"), to = legAt(run, "table"), side = run.npSide;
  const lay = () => { change(run, "cupboard", { open: 0 }); change(run, "table", { pile: 3 }); };
  const look = LOOKS.of(ctx, { indoor: !!(from && to) });
  await castPass(run, { side, legs: from && to ? [from.leg, to.leg] : null, speed: 54, stand: 6 }, async (C, legs) => {
    const a = C.actor(S.grandmother, WHO.grandmother.name, { dress: (el) => dress(run, el, look, "grandmother") });
    if (!legs) { diaryMark(D, "cloths"); lay(); await C.stroll(a, side, 7000); return; }
    const end = (L, s) => (s < 0 ? L.x0 : L.x1), one = from.leg.c.el === to.leg.c.el;
    const A = standAt(from.leg, -side, sideOf(from.box)), B = standAt(to.leg, from.box.x < to.box.x ? -1 : 1, sideOf(to.box));
    await routeStepIn({ C, L: from.leg }, a, end(from.leg, A.s), -A.s, 600);
    await $(C.walk(a, from.leg, A.x));
    await $(reach(C, a, -A.s, 800));
    diaryMark(D, "cloths");
    change(run, "cupboard", { open: 2 });
    hold(a, S.armful, 6); a.carry = 8;
    await $(C.wait(900));
    change(run, "cupboard", { open: 0 });
    if (!one) { // out of that card's room and into the table's
      await $(C.walk(a, from.leg, end(from.leg, A.s)));
      await routeStepOut({ C, L: from.leg }, a, A.s);
      await routeStepIn({ C, L: to.leg }, a, end(to.leg, B.s), -B.s, 600, to.leg.y, 7);
    }
    await $(C.walk(a, to.leg, B.x));
    await $(reach(C, a, -B.s, 600));
    letGo(a); a.carry = null;
    lay();
    await $(C.wait(700));
    C.pose(a, 6, -B.s);
    await $(C.wait(700));
    await routeStepOut({ C, L: to.leg }, a, B.s);
  });
  if (D.st.cloths) lay();
}
// The shepherds on their way, out of doors: the piper ahead, a shepherd with
// his crook, and last the one who pulls the cart, so that nobody walks over
// the lamb. BACK: how far each keeps behind the piper, px. Cloaks and ribbons
// blow in the wind; the weather's looks on the way.
const ORDER = ["piper", "shepherd", "carter"], BACK = [0, 50, 118];
const UMBRELLA_AT = { shepherd: [8, -20], carter: [20, -20] };
// How often a walk along legs, its jumps and its leap off the screen pass in
// front of a box of the home (pure): legs { x0, x1, y }, boxes { x, y, w, h },
// a figure WIDE × TALL px about the point it walks on.
const WIDE = 76, TALL = 50;
function crossings(legs, boxes, vw) {
  const last = legs[legs.length - 1], d = legDir(last), path = [];
  const hop = (a, b, lift) => { for (let k = 0; k <= 12; k++) { const t = k / 12; path.push([a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - lift * 4 * t * (1 - t)]); } };
  legs.forEach((L, g) => {
    hop({ x: L.x0, y: L.y }, { x: L.x1, y: L.y }, 0);
    const N = legs[g + 1];
    if (N) hop({ x: L.x1, y: L.y }, { x: N.x0, y: N.y }, 30 + Math.abs(N.x0 - L.x1) * 0.15);
  });
  hop({ x: last.x1, y: last.y }, { x: d > 0 ? vw + WIDE : -WIDE, y: last.y + 100 }, 90);
  return path.filter(([x, y]) => boxes.some((b) => x + WIDE / 2 > b.x && x - WIDE / 2 < b.x + b.w && y > b.y && y - TALL < b.y + b.h)).length;
}
// The way through the village, never in front of the home's things: over cards
// that hold none of them, else along one such card, else (null) along the
// bottom of the screen.
function wayOut(run, side) {
  const H = run.np, used = Object.values(H.on), boxes = Object.keys(HTML).map((id) => propLive(H[id]) && firstBox(H[id])).filter(Boolean), clear = (legs) => legs && !crossings(legs, boxes, innerWidth);
  const free = DECOR.forPass(run.owner).filter((c) => !used.includes(c.el) && c.room >= 66);
  const via = (cards) => cards.length > 1 && routeVia(run, { cards, side, max: 3, pad: 42, tries: 16, score: (l) => 3 - crossings(l, boxes, innerWidth), enough: 3 });
  // any of them; else only those that can be the last one, their leap off the screen clear too
  for (const cards of [free, free.filter((c) => clear([cardLeg(c, side, 42)]))]) { const legs = via(cards); if (clear(legs)) return legs; }
  return byTop(free, (c) => c.width >= 260).map((c) => [cardLeg(c, side, 42)]).find(clear) || null;
}
async function walk(run, ctx, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), windy = windOf(ctx) >= 2 ? "Wind" : "", side = windy || D.walks % 2 ? -1 : 1, k = look.hurry ? LOOKS.HURRY : 1, legs = wayOut(run, side);
  D.walks = (D.walks || 0) + 1; // the next one comes from the other side (in wind always into it: the cypress leans to the right)
  await castPass(run, { side, legs, speed: 40 * k, cycle: 640 / k, stand: 6, halt: () => run.stage.querySelectorAll("[data-note]").forEach((e) => e.remove()) }, async (C, L) => {
    const M = ORDER.map((who) => ({
      who,
      a: C.actor(S[who + windy], who, {
        dress: (el) => LOOKS.dress(run, el, look, {
          umbrella: UMBRELLA_AT[who] || null, strips: { snow: S[`${who}${windy}Snow`] }, glow: who === "carter" ? 0 : 74, mouth: who === "carter" ? [28, 12] : [8, 12],
        }),
      }),
    }));
    const notes = async (m) => {
      for (let i = 0; i < 4; i++) {
        const now = shown(M[0].a.el) && actorAt(M[0].a.el); // where he is seen, in the air too
        if (!now) { if (!(await C.wait(450))) return false; continue; }
        const at = onActor(now, [M[0].a.w - 4, 12]);
        // (moved by its place on the screen, as the overlay's own things are, so it starts at the pipe)
        const e = frameEl(S.note, 0, 0, 0, { attrs: "data-note" }), d = now.d, go = (dx, up) => ({ transform: `translate(${Math.round(at.x + d * dx - S.note.w / 2)}px,${Math.round(at.y - up - S.note.h)}px)` });
        run.stage.appendChild(e);
        run.fx(e, [{ ...go(0, 0), opacity: 0 }, { ...go(3, 8), opacity: 1, offset: 0.25 }, { ...go(8 + i * 3, 24), opacity: 0 }], { duration: 1500, easing: "ease-out", fill: "both" }).finished.then(() => e.remove(), () => e.remove());
        if (!(await C.wait(450))) return false;
      }
      return true;
    };
    // they stop for a tune where the card has room for all three; on a short one the piper plays as he goes
    const len = L ? Math.abs(L[0].x1 - L[0].x0) : 0, room = len >= BACK[2];
    const stops = L ? [{ leg: 0, x: L[0].x0 + legDir(L[0]) * (room ? Math.max(BACK[2], len / 2 + 30) : len / 2), cue: !room, action: notes }] : [];
    await groupPass(C, L, M, { side, stops, stand: 6, beat: "lead", lag: (i) => (BACK[i] / M[0].a.speed) * 1000, spot: (s, m, i) => trailSpot(L, s.leg, s.x, BACK[i]) });
  });
  await run.sleep(600);
}

// ---- one sequence
async function noelProvencal(run, ctx) {
  run.np = run.np || { on: {} };
  run.npSide = -(run.npSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "npDate"), n = run.npN || 0, p = plan(ctx, D.st, n);
  run.npN = n + 1;
  home(run, ctx, p);
  await SCENE[p.scene](run, ctx, p, D);
  await run.sleep(1200);
}

defineSeason({
  id: "noel-provencal-fr",
  name: "Noël en Provence",
  since: "0.3.4",
  aka: ["fêtes calendales", "lou gros soupa"],
  cultures: ["france"],
  date: DATE.fixed(12, 24, 12, 25),
  region: ["Provence-Alpes-Côte d'Azur"],
  parts: { lead: { days: 7 }, after: { days: 2 } },
  snowCaps: true,
  play: noelProvencal,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the crib", id: "crib", min: 1 },
  },
  internals: {
    ART, NP_PAL, WHEAT, WHEAT_H, SAUCER, SANTON_LIST, SANTON_ORDER, STABLE, ANGEL, TABLE, CLOTH, FOLDED, CANDLE, DESSERTS, DISH_AT, DISH_KEEP, CRIB_X, CRIB_STABLE_X, UP_HILL, THYME_AT, DRIFT, BACK, ORDER, standAt, crossings,
    CUPBOARD, PEOPLE, WALKERS, SKY, plan, wheatStep, santonCount, windowFrame, sunOnWheat, dishesAfter, SCENES: ["quiet", "lead", "ready", "lay", "supper", "return", "feast", "keep"],
  },
});
} // end of the show's own code
}
