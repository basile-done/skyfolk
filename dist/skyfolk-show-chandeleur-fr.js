// Skyfolk 0.3.1, show file "chandeleur-fr": built from src/seasons/chandeleur-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "chandeleur-fr";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, boxesOf, breath, byTop, castPass, defineSeason, dots, edgeLeg, evening, firstBox, fr, frameHtml, glowHtml, grid, groupPass, hl, lazyArt, legDir, legOnCard, onLeg, out, pickCard, puff, px, rise, route, routeVia, shadesOn, shown, snowTop, stretchLeg, wearFrame, windOf } = K;
{ // the show's own code
// chandeleur-fr: La Chandeleur (France, 2 February, the day only): Mamie tosses the first crêpe with a gold coin raised in her other hand while her grandchild holds their breath, the first one goes on top of the wardrobe, candles burn on the cards, and the two of them read the real sky: a sign spins up and settles on a snowflake (winter stays) or a bud (winter is ending)
//
// One day, one visit to Mamie's kitchen on the cards per sequence (a bowl of
// batter and a plate of crêpes on one card, a wardrobe with a chair on
// another, a brass candlestick). Each sequence starts from its phase's own
// state (nothing is remembered between sequences):
//   dawn       the batter stirred, the first toss of the day onto the plate
//   morning    the crib is put away, as it is on this day: beside the
//              wardrobe the crib's santons stand in a row by their open box
//              of straw (small Provençal clay figures: a shepherd, a miller,
//              the ox and the donkey). The child wraps them in paper one by
//              one, carefully, and lays each in the box; the last one gets a
//              pat first. The lid goes on and the closed box goes up onto
//              the wardrobe; a toss. The figurines never move by themselves
//              and are never dropped: they go from the card to the child's
//              hands to the box. (A wardrobe card too narrow for the row: the
//              box is carried up already packed.)
//   afternoon  the goûter: a toss onto the plate and the child eats one, or
//              the crêpe folded round the coin goes up onto the wardrobe
//   dusk       the child lights the candles card by card; the first crêpe,
//              folded round the coin, goes onto the wardrobe
//   night      the evening: a toss by candlelight, the child eats one; the
//              small hours: the child alone tiptoes to the plate for one
// The punchline, after every toss (but in the small hours): the two look up
// and read the real sky as the sayings do. A sign spins out above them and
// settles: sun (the sun "fait lanterne": forty more days of winter) and snow
// (winter "prend vigueur") give the snowflake; rain ("si la Chandeleur
// pleure, l'hiver ne demeure") and fog (dew: "l'hiver à sa dernière heure")
// give the bud; partly cloudy and overcast ("se meurt ou prend vigueur") spin
// and fade undecided; a clear night shows the stars and no sign; exceptional
// weather reads nothing. The toss misses now and then (more in the wind):
// the child eats the fallen one and the next lands. Rain: the child holds
// the umbrella over Mamie and the toss is low; cold: the pan steams.
// The church side of the feast is the candle alone; the coin is a plain disc.
// The santons are small still figurines, drawn as families set them out:
// two of the crib's villagers (the shepherd and the miller, as the France
// research names them among the santons) and the ox and the donkey. Only four are packed on screen, so
// the Holy Family is not among them and no figure of the Child is drawn.
// The feast's own story (the Presentation in the Temple) is not shown: it
// is a rite, and the custom kept at home is the crêpes, the candle and the
// crib put away.

// ---- art
const CH_PAL = {
  ...PAL,
  p: "#f2c45a", // crêpe gold
  P: "#c4862e", // crêpe browning, lace spots
  c: "#ffd23f", // coin face
  C: "#a87810", // coin edge, candlestick shade
  G: "#cfcfcf", // Mamie's grey hair
  B: "#3d5fa8", // Mamie's cardigan
  t: "#f7e8bc", // batter
  m: "#fff3d8", // candle wax
  f: "#ffb23a", // flame
  F: "#fff3a6", // flame core
  E: "#8fd46a", // bud, light leaf
  x: "#d9b98a", // cardboard
  q: "#efe7d4", // wrapping paper
  Q: "#bdb29a", // wrapping paper, a fold
  D: "#8e8984", // the donkey's grey
  N: "#d9d2c6", // the donkey's muzzle and belly
};
const STEAM = "#b9c9da"; // grey-blue: reads on white and dark cards
const pts = (g, list, ch) => list.forEach(([x, y]) => px(g, x, y, ch));
const COIN = (g, x, y) => { px(g, x, y, "c"); px(g, x + 1, y, "c"); px(g, x, y + 1, "C"); };

// Mamie, 16 × 20, facing right: grey hair with a bun at the back, a blue
// cardigan, a white apron, a dark skirt; the black pan in the front hand.
// o: arms (front), back (the back hand), legs, up (head tipped back), bend.
function cook(o) {
  const g = grid(16, 20), P = (x, y, ch) => px(g, x, y, ch), b = o.bend ? 1 : 0;
  // head (rows 2–6; one row higher when tipped back, the bun lower)
  const hy = o.up ? 1 : 2;
  hl(g, 4 + b, 7 + b, hy, "G"); hl(g, 3 + b, 8 + b, hy + 1, "G");
  for (let y = hy + 2; y <= hy + 3; y++) { P(3 + b, y, "G"); hl(g, 4 + b, 8 + b, y, "s"); }
  hl(g, 5 + b, 7 + b, hy + 4, "s");
  P(7 + b, hy + 2, "k"); P(9 + b, hy + 2, "s");
  if (o.up) { P(8 + b, hy + 4, "s"); pts(g, [[1, 4], [2, 4], [2, 5]], "G"); } else pts(g, [[1 + b, 3], [2 + b, 3], [1 + b, 4], [2 + b, 4]], "G");
  if (!o.up) P(6 + b, 6, "s");
  // body: cardigan, apron, skirt, hem
  for (let y = 7; y <= 11; y++) hl(g, 3 + (y < 10 ? b : 0), 8 + (y < 10 ? b : 0), y, "B");
  for (let y = 12; y <= 15; y++) hl(g, 2, 8, y, "a");
  hl(g, 2, 8, 16, "k");
  for (let y = 8; y <= 15; y++) hl(g, 6 + (y < 10 ? b : 0), 8 + (y < 10 ? b : 0), y, "n");
  for (let y = 12; y <= 15; y++) P(6, y, "w");
  // legs and shoes
  const L = { a: [[3, 17], [3, 18], [7, 17], [7, 18], [2, 19], [3, 19], [7, 19], [8, 19]], b: [[4, 17], [4, 18], [6, 17], [6, 18], [4, 19], [5, 19], [6, 19], [7, 19]], tuck: [[3, 17], [4, 17], [6, 17], [7, 17]], splay: [[2, 17], [8, 17], [1, 18], [9, 18], [0, 19], [1, 19], [9, 19], [10, 19]] }[o.legs || "b"];
  pts(g, L, "k");
  // the front arm and the pan
  const S = (list) => pts(g, list, "B"), H = (x, y) => P(x, y, "s"), K = (list) => pts(g, list, "k");
  switch (o.arms) {
    case "flick": S([[9, 8], [10, 8]]); H(11, 8); P(12, 7, "a"); K([[13, 7], [14, 7], [15, 6], [13, 6]]); break;
    case "up": S([[9, 8], [10, 7]]); H(11, 6); P(12, 5, "a"); K([[13, 5], [14, 4], [15, 4], [13, 4]]); break;
    case "tip": S([[9, 9], [10, 9]]); H(11, 9); P(12, 9, "a"); K([[13, 10], [14, 11], [15, 12]]); break;
    case "stir": S([[9 + b, 8], [10, 9]]); H(10 + (o.k || 0), 10); P(10 + (o.k || 0), 11, "a"); break;
    default: S([[9, 8], [9, 9], [9, 10]]); H(9, 11); P(10, 11, "a"); K([[11, 11], [12, 11], [13, 11], [14, 11], [15, 11], [11, 10], [15, 10]]); hl(g, 12, 14, 10, "G"); // a light rim: a pan on white and dark cards
  }
  // the back hand (the coin in frames 6–8 and 11)
  switch (o.back) {
    case "shoulder": S([[2, 8], [1, 8]]); H(1, 7); COIN(g, 0, 5); break;
    case "high": S([[2, 8], [1, 7], [1, 6], [1, 5]]); H(1, 4); COIN(g, 0, 2); break;
    case "brow": S([[9, 7], [10, 6], [10, 5]]); H(9, 3); H(10, 4); COIN(g, 10, 2); break;
    case "out": S([[2, 9], [1, 9]]); H(0, 9); break;
    case "pan": S([[2, 8], [2, 9], [2, 10]]); H(2, 11); P(1, 12, "a"); K([[1, 13], [1, 14], [1, 15], [0, 14], [0, 15]]); break;
    default: S([[2, 8], [2, 9], [2, 10]]); H(2, 11);
  }
  return out(g);
}
// 0–3 walk, 4 jump, 5 slip, 6 ready (the coin raised), 7 flick, 8 cheer
// (coin high), 9 shrug, 10 look up, 11 shading the eyes (coin at the brow),
// 12–13 stir (the pan held back).
const COOK = [
  { legs: "a" }, { legs: "b" }, { legs: "a" }, { legs: "b" }, { legs: "tuck" },
  { arms: "up", back: "out", legs: "splay" },
  { back: "shoulder" }, { arms: "flick", back: "shoulder" }, { back: "high" },
  { arms: "tip", back: "out" }, { up: true }, { back: "brow" },
  { arms: "stir", back: "pan", bend: true }, { arms: "stir", back: "pan", bend: true, k: 1 },
].map(cook);
// The eye row of a cook frame (one higher when the head is tipped back).
const cookEyes = (f, i) => (i === 10 ? [3, 6, 8] : [4, 6 + (i >= 12 ? 1 : 0), 8 + (i >= 12 ? 1 : 0)]);

// The grandchild, 12 × 15, facing right: short brown hair, a red jumper,
// dark trousers. o: arms, legs, tip (on tiptoe), up (head back).
function child(o) {
  const g = grid(12, 15), P = (x, y, ch) => px(g, x, y, ch), t = o.tip ? 1 : 0;
  const hy = (o.up ? 1 : 2) - t;
  hl(g, 4, 7, hy, "b"); hl(g, 3, 8, hy + 1, "b");
  P(3, hy + 2, "b"); hl(g, 4, 8, hy + 2, "s"); P(7, hy + 2, "k");
  hl(g, 4, 7, hy + 3, "s");
  if (o.up) P(8, hy + 3, "s");
  for (let y = 6 - t; y <= 9 - t; y++) hl(g, 3, 8, y, "r");
  hl(g, 3, 8, 10 - t, "k");
  const L = {
    a: [[3, 11], [3, 12], [7, 11], [7, 12], [2, 13], [3, 13], [7, 13], [8, 13]],
    b: [[4, 11], [4, 12], [6, 11], [6, 12], [4, 13], [5, 13], [6, 13], [7, 13]],
    tuck: [[3, 11], [4, 11], [6, 11], [7, 11]],
    splay: [[2, 11], [8, 11], [1, 12], [9, 12], [0, 13], [1, 13], [9, 13], [10, 13]],
    tip: [[4, 10], [4, 11], [6, 10], [6, 11], [4, 12], [6, 12]],
    close: [[4, 11], [4, 12], [5, 11], [5, 12], [4, 13], [5, 13], [6, 13]],
  }[o.legs || "b"];
  pts(g, L, "k");
  const R = (list) => pts(g, list, "r"), H = (list) => pts(g, list, "s");
  switch (o.arms) {
    case "clasp": R([[9, 6 - t]]); H([[9, 7 - t], [8, 7 - t]]); break;
    case "up": R([[2, 5], [2, 4], [9, 5], [9, 4]]); H([[2, 3], [9, 3]]); break;
    case "reach": R([[2, 5], [2, 4], [9, 5], [9, 4]]); H([[2, 3], [2, 2], [9, 3], [9, 2], [10, 2]]); break;
    case "mouth": R([[2, 7], [2, 8], [9, 7]]); H([[2, 9], [9, 6]]); break;
    case "carry": R([[2, 7], [9, 7]]); H([[10, 7], [11, 7]]); break;
    case "hug": R([[2, 7], [2, 8]]); H([[4, 8], [7, 8]]); break;
    case "catch": R([[2, 7], [2, 8], [9, 6], [10, 5]]); H([[2, 9], [10, 4], [11, 3]]); break;
    case "out": R([[2, 7], [1, 7], [9, 7], [10, 7]]); H([[0, 7], [11, 7]]); break;
    case "jump": R([[2, 6], [1, 5], [9, 6], [10, 5]]); H([[1, 4], [10, 4]]); break;
    case "wrap": R([[2, 7], [9, 7], [10, 8]]); H([[11, 8], [11, 9]]); break;
    case "patUp": R([[2, 7], [2, 8], [9, 6], [10, 5]]); H([[2, 9], [11, 4]]); break;
    case "patDown": R([[2, 7], [2, 8], [9, 6], [10, 6]]); H([[2, 9], [11, 5]]); break;
    default: R([[2, 7], [2, 8], [9, 7], [9, 8]]); H([[2, 9], [9, 9]]);
  }
  return [".".repeat(12), ...out(g).slice(0, 14)]; // one row down: the feet on the bottom row
}
// 0–3 walk, 4 jump, 5 slip, 6 watch (tiptoe, hands clasped), 7 cheer, 8
// reach up, 9 eat, 10 look up, 11 carry, 12 shiver, 13 catch, 14 wrap (both
// hands low in front: wrapping a figurine, laying it in the box), 15–16 a
// pat (the hand up, then down on the figurine's head).
const CHILD_FR = [
  { legs: "a" }, { legs: "b" }, { legs: "a" }, { legs: "b" }, { arms: "jump", legs: "tuck" }, { arms: "out", legs: "splay" },
  { arms: "clasp", legs: "tip", tip: true }, { arms: "up" }, { arms: "reach" }, { arms: "mouth" }, { up: true },
  { arms: "carry" }, { arms: "hug", legs: "close" }, { arms: "catch" },
  { arms: "wrap" }, { arms: "patUp" }, { arms: "patDown" },
];
const WRAP = 14, PAT = [15, 16];
const CHILD = CHILD_FR.map(child);
// The same child carrying something (the walk, the jump and the slip hold it).
const CHILD_CARRY = CHILD.map((f, i) => (i < 6 ? child({ ...CHILD_FR[i], arms: "carry" }) : f));
const childEyes = (f, i) => (i === 10 || i === 6 ? [4, 6, 8] : [5, 6, 8]);

// The crêpe, 10 × 4: 0 flat, 1 tilted, 2 edge-on, 3 flat (the other side), 4 folded round the coin.
const CREPE = [
  ["..........", "..........", "..PppPpP..", ".PppPppPP."],
  ["....ppP...", "...Pppp...", "..pppPp...", "..Ppp....."],
  ["....pP....", "....Pp....", "....pP....", "....Pp...."],
  ["..........", "..........", "..pppppp..", ".ppppPppp."],
  ["..........", "....ppp...", "...ppppP..", "..PPPPPc.."],
];
// What the child holds, 6 × 3: 0 the folded crêpe, 1 the box, 2 a figure
// wrapped in paper, 3 an animal wrapped in paper.
const HELD = [[".pppp.", "pppppP", "PPPPcP"], [".l..l.", "bbbbbb", "xxxxxx"], ["..qQ..", ".qqqq.", ".qQqq."], ["...qQ.", ".qqqqq", "qqQqqq"]];
// The crib's box, 8 × 6: closed, two straws under the lid.
const BOX = ["..l.....", "..l..l..", "bbbbbbbb", "xxxxxxxx", "xxxxxxxx", "xxxxxxxx"];
// The box open beside the santons, 8 × 6: straw inside, the lid off; 0–4
// with that many wrapped figures in it (their paper tops in the straw); 5
// closed (the lid on).
const OPEN = ["........", "........", "bllllllb", "xxxxxxxx", "xxxxxxxx", "xxxxxxxx"];
const IN_BOX = [[[1, 1], [2, 1], [1, 2], [2, 2]], [[5, 1], [6, 1], [5, 2], [6, 2]], [[3, 1], [4, 1], [3, 2], [4, 2]], [[2, 0], [3, 0], [3, 1]]];
const PACKBOX = [...[0, 1, 2, 3, 4].map((k) => dots(OPEN, IN_BOX.slice(0, k).flatMap((list, i) => list.map(([x, y], j) => [x, y, (i + j) % 3 ? "q" : "Q"])))), BOX];
// The santons, 8 × 10 each, facing right, standing still: small painted
// clay figures, original drawings. 0 the shepherd (a wide hat, a brown
// cloak, a red scarf, his crook), 1 the miller (a white cap, floury white
// clothes, blue trousers, a sack on his shoulder), 2 the ox (lying, red-brown,
// pale horns), 3 the donkey (grey, standing, long ears). 4 a figure wrapped
// in paper, 5 an animal wrapped in paper.
const SANTON = [
  ["......ll", "..aaa..l", ".aaaaa.l", "..ssk..l", "..sss..l", ".brrrb.l", ".bbbbbsl", ".bbebb.l", ".bbbbb.l", "..k.k..l"],
  ["........", "...nn...", "..nnnn..", "ww.ssk..", "wwwsss..", "wwnnnn..", ".wnnnns.", "..nnnn..", "..uuuu..", "..k..k.."],
  ["........", "........", "........", "........", "......l.", ".....bbl", ".bbbbbbn", "bbbbbbb.", "bbbbbbb.", ".a.a.a.."],
  ["........", "........", "......D.", ".....DD.", ".....DDN", ".DDDDDD.", "DDNNNDD.", ".DDDDD..", ".D.D.D..", ".k.k.k.."],
  ["........", "...qQ...", "...qq...", "..qqqq..", ".qqQqqq.", ".qqqqQq.", ".qQqqqq.", ".qqqqqq.", ".qqqQqq.", "..qqqq.."],
  ["........", "........", "........", "........", "........", ".....qQ.", "..qqqqq.", ".qqQqqqq", ".qqqqQqq", "..qqqqq."],
];
// Which santons are packed (in the row's order) and how each looks wrapped.
const SANTONS = [0, 1, 2, 3], WRAPPED = [4, 4, 5, 5];
// A sparkle, 5 × 5.
const SPARKLE = ["..c..", "..c..", "ccFcc", "..c..", "..c.."];
// The sky's sign, 9 × 9: 0 the snowflake (white on blue), 1 the bud (a
// seedling: a stem, two opposite leaves, a closed bud), 2 edge-on (a plain
// rim, neither face's colour).
const SIGN = [
  ["..uuuuu..", ".uuunuuu.", "uunuuunuu", "uuunnnuuu", "unnnnnnnu", "uuunnnuuu", "uunuuunuu", ".uuunuuu.", "..uuuuu.."],
  ["..wwwww..", ".wwwEwww.", "wwwEeEwww", "wwwwewwww", "wEwwewwEw", "wwEEeEEww", "wwwwewwww", ".wwwewww.", "..wwwww.."],
  ["...CCC...", "...CwC...", "...CwC...", "...CwC...", "...CwC...", "...CwC...", "...CwC...", "...CwC...", "...CCC..."],
];

// The kitchen, 22 × 11: the batter bowl with its ladle, the plate with 0–6 crêpes.
function kitchen(n) {
  const g = grid(22, 11);
  pts(g, [[6, 3], [6, 4], [6, 5]], "a");
  hl(g, 0, 7, 6, "n"); hl(g, 1, 6, 6, "t"); hl(g, 0, 7, 7, "n"); hl(g, 0, 7, 8, "u"); hl(g, 1, 6, 9, "n"); hl(g, 2, 5, 10, "n");
  hl(g, 10, 21, 9, "n"); hl(g, 11, 20, 10, "w");
  for (let k = 0; k < n; k++) {
    const x0 = 11 + Math.ceil(k / 2), x1 = 20 - Math.floor(k / 2), y = 8 - k;
    px(g, x0, y, "P"); hl(g, x0 + 1, x1 - 1, y, "p"); px(g, x1, y, "P");
  }
  return out(g);
}
const KITCHEN = [0, 1, 2, 3, 4, 5, 6].map(kitchen);
// The wardrobe and its chair, 22 × 28: 0 bare top, 1 the box, 2 box and crêpe, 3 crêpe only.
function armoire(f) {
  const g = grid(22, 28);
  hl(g, 0, 14, 4, "a"); hl(g, 0, 14, 5, "a");
  for (let y = 6; y <= 25; y++) { hl(g, 1, 12, y, "l"); px(g, 13, y, "b"); }
  for (let y = 7; y <= 24; y++) px(g, 7, y, "a");
  px(g, 6, 15, "y"); px(g, 8, 15, "y");
  hl(g, 1, 13, 25, "b");
  pts(g, [[2, 26], [2, 27], [12, 26], [12, 27]], "a");
  if (f === 1 || f === 2) { pts(g, [[2, 0], [5, 0]], "l"); hl(g, 1, 7, 1, "b"); hl(g, 1, 7, 2, "x"); hl(g, 1, 7, 3, "x"); }
  if (f === 2 || f === 3) { hl(g, 10, 12, 2, "p"); hl(g, 9, 12, 3, "p"); px(g, 13, 3, "c"); px(g, 9, 2, "P"); }
  // the chair: the back post with its slats, the seat, the legs
  for (let y = 15; y <= 27; y++) px(g, 21, y, "b");
  pts(g, [[20, 16], [20, 18], [20, 20]], "l");
  hl(g, 15, 21, 22, "l");
  for (let y = 23; y <= 27; y++) { px(g, 15, y, "b"); px(g, 20, y, "b"); }
  return out(g);
}
const ARMOIRE = [0, 1, 2, 3].map(armoire);
// The candlestick, 5 × 12: 0 unlit, 1–2 lit (two flame shapes), 3–4 leaning in the wind.
function candle(f) {
  const g = grid(5, 12);
  hl(g, 0, 3, 11, "y"); px(g, 4, 11, "C"); hl(g, 2, 2, 10, "y"); px(g, 3, 10, "C"); hl(g, 1, 3, 9, "y"); px(g, 4, 9, "C");
  for (let y = 3; y <= 8; y++) { px(g, 2, y, "m"); px(g, 3, y, "m"); }
  const flame = {
    0: [[2, 2, "k"]],
    1: [[2, 0, "f"], [2, 1, "F"], [3, 1, "f"], [2, 2, "f"], [3, 2, "F"]],
    2: [[3, 0, "f"], [2, 1, "f"], [3, 1, "F"], [2, 2, "F"], [3, 2, "f"]],
    3: [[4, 0, "f"], [3, 1, "F"], [4, 1, "f"], [2, 2, "f"], [3, 2, "F"]],
    4: [[4, 1, "f"], [3, 1, "f"], [4, 2, "F"], [2, 2, "f"], [3, 2, "F"]],
  }[f];
  for (const [x, y, ch] of flame) px(g, x, y, ch);
  return out(g);
}
const CANDLE = [0, 1, 2, 3, 4].map(candle);

const ART = {
  cook: { frames: COOK, pal: CH_PAL },
  cookSnow: { frames: snowTop(COOK, { rel: true }), ring: false, pal: CH_PAL },
  cookShades: { frames: shadesOn(COOK, cookEyes), ring: false, pal: CH_PAL },
  child: { frames: CHILD, pal: CH_PAL },
  childCarry: { frames: CHILD_CARRY, pal: CH_PAL },
  childSnow: { frames: snowTop(CHILD, { rel: true }), ring: false, pal: CH_PAL },
  childShades: { frames: shadesOn(CHILD, childEyes), ring: false, pal: CH_PAL },
  crepe: { frames: CREPE, pal: CH_PAL },
  held: { frames: HELD, pal: CH_PAL },
  box: { frames: [BOX], pal: CH_PAL },
  packbox: { frames: PACKBOX, pal: CH_PAL },
  santon: { frames: SANTON, pal: CH_PAL },
  sparkle: { frames: [SPARKLE], pal: CH_PAL },
  sign: { frames: SIGN, pal: CH_PAL },
  kitchen: { frames: KITCHEN, pal: CH_PAL },
  armoire: { frames: ARMOIRE, pal: CH_PAL },
  candle: { frames: CANDLE, pal: CH_PAL },
};
const sprites = lazyArt(ART);
// ---- the story's choices (pure; unit-tested)
const ROOM = 64; // px a card needs above it to be walked on
// px wished above the kitchen's card (the umbrella, raised over Mamie's
// head, and the sign) and the wardrobe's (the umbrella on the chair); a
// card with ROOM will do when none has them.
const KROOM = 72, WROOM = 84;
// Each scene's starting state, read from the phase and never remembered:
// the crêpes on the plate, the wardrobe's top (0 bare, 1 the box, 2 box and
// crêpe), how many cards carry a candle and which are lit (none, the
// kitchen's, all).
const START = {
  dawn: { stack: 0, wardrobe: 0, candles: 1, lit: "k" },
  morning: { stack: 2, wardrobe: 0, candles: 1, lit: "k" },
  afternoon: { stack: 3, wardrobe: 1, candles: 1, lit: "k" },
  dusk: { stack: 4, wardrobe: 1, candles: 3, lit: "none" },
  evening: { stack: 5, wardrobe: 2, candles: 3, lit: "all" },
  small: { stack: 6, wardrobe: 2, candles: 3, lit: "k" },
};
// The scene: the phase, the night split into the evening and the small hours.
const sceneOf = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "small" : "evening") : START[ctx.phase] ? ctx.phase : "afternoon");
// The sky reading, as the sayings have it: sun (a clear day: forty more
// days of winter), stars (a clear night: no sun to judge), rain (rain and
// storm: winter will not stay), dew (fog), snow (winter gathers strength),
// either (partly cloudy, overcast: it dies or gathers strength), none
// (exceptional weather).
function omen(ctx) {
  const f = ctx.family;
  if (f === "exceptional") return "none";
  if (f === "clear") return ctx.phase === "night" ? "stars" : "sun";
  if (f === "rain" || f === "storm") return "rain";
  if (f === "fog") return "dew";
  if (f === "snow") return "snow";
  return "either";
}
// The face the sign settles on: 0 the snowflake (winter stays), 1 the bud
// (winter is ending); none for either, stars and none.
const FACE = { sun: 0, snow: 0, rain: 1, dew: 1 };
// Puffs of steam from the pan and the plate after a landing, by band.
const steamOf = (band, scene) => (band === "freezing" ? 4 : band === "cold" ? 3 : band === "cool" && scene !== "morning" && scene !== "afternoon" ? 2 : 0);
// One sequence's plan. → { scene, stack0, wardrobe0, candles, lit, omen,
// toss (Mamie tosses; not in the small hours), reading (the sky reading),
// lift (the highest toss, px), drift (px the wind carries it), miss (the
// first toss lands on the card), missAt (px behind Mamie it lands), toWardrobe (the crêpe, folded round the
// coin, goes up onto the wardrobe), box (the crib's box goes up), light
// (the child lights the candles), stir (the batter), eat (the child eats
// one from the plate), again (Mamie tosses another to make up for it),
// steam, snowy, umbrella (the child's; never Mamie's), gap, flame (a fixed
// flame frame, or null: the two shapes in turn), glow (the candles' glow),
// cheerJump }
function plan(ctx, rnd = Math.random) {
  if (typeof rnd !== "function") rnd = Math.random;
  const scene = sceneOf(ctx), s = START[scene], f = ctx.family, ph = ctx.phase;
  const wet = f === "rain" || f === "storm", exc = f === "exceptional", w = windOf(ctx), windy = w >= 2;
  const careful = wet || exc, quiet = f === "storm" || exc, om = omen(ctx), toss = scene !== "small";
  const r = [rnd(), rnd(), rnd(), rnd(), rnd()];
  const toWardrobe = toss && !quiet && (scene === "dusk" || (scene === "afternoon" && r[1] < 0.5));
  const eat = toss && !quiet && (scene === "evening" || (scene === "afternoon" && !toWardrobe));
  return {
    scene, stack0: s.stack, wardrobe0: s.wardrobe, candles: s.candles, lit: s.lit, omen: om,
    toss, reading: toss && om !== "none",
    lift: careful ? 16 : 40,
    drift: toss && windy ? (r[2] < 0.5 ? -14 : 14) : 0,
    miss: toss && !careful && r[0] < (windy ? 0.4 : 0.2), missAt: 14 + Math.round(r[4] * 8),
    toWardrobe, box: scene === "morning" && !quiet, light: scene === "dusk",
    stir: scene === "dawn", eat, again: eat && scene === "afternoon",
    steam: steamOf(ctx.band, scene), snowy: f === "snow",
    umbrella: wet ? [4, -32] : null, gap: careful ? 16 : 22,
    flame: [1, null, 3, 4][w], // the wind's shared levels (windOf)
    glow: ph === "night" || ph === "dusk" ? 0.7 : f === "fog" || f === "storm" ? 0.5 : 0,
    cheerJump: r[3] < 1 / 3,
  };
}
// For the tests only: a fixed chance for the plan (rnd), a forced miss or
// wardrobe (true or false).
const FORCE = { rnd: null, miss: null, toWardrobe: null };

// ---- the decorations: the kitchen, the wardrobe, the candles (made once a
// window, each kept on its card; set to the scene's start every sequence)
const PLATE_X = 33, CHAIR_X = 39, SEAT_Y = 46; // px in their boxes
// The crib's row on the wardrobe's card, right of the wardrobe and its
// chair: the open box, the child's place, then the santons a step apart
// (px in its box, which starts PACK.at px from the card's left). Mamie
// watches from past the row, so the card needs PACK.card px.
const PACK = { at: 60, box: 20, work: 34, first: 52, step: 20, w: 132, card: 260 };
// ms the child is held at the packing stop (groupPass's wait): the act runs
// about 15 s (four santons wrapped and laid in, the lid, the walk to the
// chair, the box put up), with room to spare
const PACK_WAIT = 24000;
// The cards nearest card element el first, those on its row before those
// above or below (a route walks along a row: so one route can take them all).
const nearTo = (cards, el) => {
  const k = cards.find((c) => c.el === el), cx = (c) => c.left + c.width / 2, far = (c) => Math.abs(cx(c) - cx(k)) + 3 * Math.abs(c.top - k.top);
  return k ? cards.slice().sort((p, q) => far(p) - far(q)) : byTop(cards);
};
const stackTop = (b, n) => b.y + b.h - sprites().kitchen.h + (10 - n) * 2;
function decorate(run, S, P, st) {
  const had = [st.k, st.w, st.c].map((d) => d && !d.dead);
  if (!st.k || st.k.dead) {
    const sp = S.kitchen;
    st.k = run.decorate({
      id: "kitchen", zone: "centre-top", at: 0.4, w: sp.w, h: sp.h, sink: 1, data: { stack: P.stack0 },
      pick: (cards) => {
        let c = cards.find((q) => q.el === st.kEl);
        if (!c) { c = pickCard(cards, 130, { room: KROOM }) || pickCard(cards, 130, { room: ROOM }); st.kEl = c ? c.el : null; }
        return c ? [c] : [];
      },
      draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.stack, 0, box.h - sp.h); },
      grow: (box) => run.fx(box.el.firstChild, [{ transform: "translateY(-10px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 520, easing: "ease-out", fill: "backwards" }),
    });
  }
  if (!st.w || st.w.dead) {
    const sp = S.armoire, wide = P.box;
    st.w = run.decorate({
      id: "armoire", zone: "top-left", inset: 8, w: sp.w, h: sp.h, sink: 1, data: { f: P.wardrobe0 },
      pick: (cards) => {
        let c = cards.find((q) => q.el === st.wEl && q.el !== st.kEl);
        if (!c) {
          // on the morning the crib is put away, a card with room for its row
          // first, if it is one of the three nearest (so one walk takes both)
          const ok = (room, w = 110) => (q) => q.el !== st.kEl && !(q.room < room) && q.width >= w && q.top < innerHeight * 0.8, near = nearTo(cards, st.kEl);
          const close = near.filter(ok(ROOM)).slice(0, 3);
          c = (wide && (close.find(ok(WROOM, PACK.card)) || close.find(ok(ROOM, PACK.card)))) || near.find(ok(WROOM)) || near.find(ok(ROOM)); st.wEl = c ? c.el : null;
        }
        return c ? [c] : [];
      },
      draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, box.h - sp.h); },
      grow: (box) => run.fx(box.el.firstChild, [{ transform: "scaleY(.2)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 600, easing: "ease-out", fill: "backwards" }),
    });
  }
  // the crib's row, on the mornings it is put away
  if (P.box && (!st.p || st.p.dead)) {
    st.p = run.decorate({
      id: "santons", zone: "top-left", inset: PACK.at, w: PACK.w, h: S.santon.h, sink: 1, data: packStart(),
      pick: (cards) => { const c = cards.find((q) => q.el === st.wEl && q.width >= PACK.card); return c ? [c] : []; },
      draw: (box) => drawPack(S, box),
      grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out", fill: "backwards" }),
    });
  } else if (st.p && !st.p.dead) { Object.assign(st.p.data, packStart(), { on: !!P.box }); DECOR.redraw(st.p); }
  if (!st.c || st.c.dead) {
    const sp = S.candle, chosen = new Set();
    // the box 8 px taller than the candle: its glow stays inside it
    st.c = run.decorate({
      id: "candles", zone: "top-right", inset: 10, w: sp.w, h: sp.h + 8, sink: 1, data: { max: P.candles, mode: P.lit, lit: new Set(), fresh: new Set(), out: new Map(), flame: P.flame, glow: P.glow },
      pick: (cards, d) => {
        const k = cards.filter((c) => c.el === st.kEl), max = Math.max(0, d.data.max - k.length);
        const rest = cards.filter((c) => chosen.has(c.el));
        for (const c of nearTo(cards, st.kEl)) {
          if (rest.length >= max) break;
          if (!chosen.has(c.el) && c.el !== st.kEl && c.el !== st.wEl && !(c.room < 40) && c.width >= 90 && c.top < innerHeight * 0.8) { chosen.add(c.el); rest.push(c); }
        }
        return [...k, ...rest.slice(0, max)];
      },
      draw: (box) => drawCandle(run, sp, box, st),
    });
  }
  const K = st.k.data, W = st.w.data, D = st.c.data;
  // the candles lit now: one that the new scene puts out dies away (drawCandle)
  const was = had[2] ? boxesOf(st.c).filter((b) => litHere(b, st)).map((b) => [b.card.el, { flame: D.flame, glow: D.glow }]) : [];
  K.stack = P.stack0; W.f = P.wardrobe0;
  Object.assign(D, { max: P.candles, mode: P.lit, flame: P.flame, glow: P.glow, out: new Map(was) });
  D.lit.clear(); D.fresh.clear();
  [st.k, st.w, st.c].forEach((d, i) => had[i] && DECOR.redraw(d));
}
// The crib's row as a morning finds it: every santon standing, the box open
// and empty.
const packStart = () => ({ on: true, wrapped: [], taken: [], inBox: 0, closed: false, gone: false });
function drawPack(S, box) {
  const D = box.data;
  if (!D.on) { box.el.innerHTML = ""; return; }
  box.el.innerHTML = (D.gone ? "" : frameHtml(S.packbox, D.closed ? 5 : D.inBox, 0, box.h - S.packbox.h, { cls: "pk" }))
    + SANTONS.map((f, i) => (D.taken[i] ? "" : frameHtml(S.santon, D.wrapped[i] ? WRAPPED[i] : f, PACK.first + PACK.step * i, 0, { cls: "sn" }))).join("");
}
// Is the candle on this box lit?
const litHere = (box, st) => { const D = box.data, el = box.card.el; return D.mode === "all" || D.lit.has(el) || (D.mode === "k" && (el === st.kEl || (!st.kEl && box.i === 0))); };
// A candle: lit, its flame takes two shapes in turn (or leans in the wind)
// and its glow breathes (3 s each way). A newly lit one's flame and glow
// come up over 2 s over the unlit candle; one put out (D.out: how it was
// lit) dies away over 2 s. A redraw ends the old one's animations.
function drawCandle(run, sp, box, st) {
  const D = box.data, el = box.card.el, on = litHere(box, st), L = on ? D : D.out.get(el), fresh = on && D.fresh.delete(el), y = box.h - sp.h;
  D.out.delete(el);
  (box.an || []).forEach((a) => a.cancel());
  const an = (box.an = []), glow = L && L.glow;
  box.el.innerHTML = (glow ? `<div style="position:absolute;left:0;top:0;opacity:${glow}">${glowHtml(36, sp.w / 2, y + 6)}</div>` : "") +
    (L ? frameHtml(sp, L.flame || 1, 0, y, { style: "z-index:1" }) : "") + (!on || fresh ? frameHtml(sp, 0, 0, y) : "");
  if (!L) return;
  const g = glow && box.el.firstElementChild, lit = g ? g.nextElementSibling : box.el.firstElementChild;
  const fade = (e, a, b) => an.push(run.fx(e, [{ opacity: a }, { opacity: b }], { duration: 2000, easing: "ease-in-out", fill: "forwards" }));
  if (!L.flame) an.push(run.loop(lit.querySelector("img"), sp.w, 1400, 2, 1));
  if (!on) { fade(lit, 1, 0); if (g) fade(g, glow, 0); return; }
  if (fresh) { fade(lit, 0, 1); if (g) fade(g, 0, glow); }
  if (g) an.push(run.fx(g, [{ opacity: glow }, { opacity: glow * 0.72 }, { opacity: glow }], { duration: 6000, delay: fresh ? 2000 : 0, easing: "ease-in-out", iterations: Infinity }));
}
function lightCandle(st, el) {
  const d = st.c;
  if (!d || d.dead) return;
  d.data.lit.add(el); d.data.fresh.add(el);
  DECOR.redraw(d);
}
function setStack(st, n) {
  if (!st.k || st.k.dead) return;
  st.k.data.stack = Math.max(0, Math.min(6, n));
  DECOR.redraw(st.k);
}

// ---- the people
// What the child holds, pinned at its hands: carry (frame 11 and the
// carrying walk), reach (frame 8, arms up), mouth (frame 9).
const HOLD = { carry: [15, 10], reach: [7, 0], mouth: [12, 10] };
function pin(S, kid, f, where) {
  unpin(kid);
  kid.held = wearFrame(kid.a.el, S.held, HOLD[where][0], HOLD[where][1], "held", f);
}
function unpin(kid) {
  if (kid.held) kid.held.remove();
  kid.held = null;
}
// The child's pose, or the carrying one while it carries something.
const kidPose = (C, kid, f, d) => C.pose(kid.a, kid.carry ? 11 : f, d);
// px of a toss: what the card's room leaves (the pan is 18 px up), lower under the umbrella.
const liftOf = (L, P) => Math.round((L && L.c && L.c.room != null ? Math.max(12, Math.min(40, L.c.room - 32)) : 40) * (P.lift / 40));
// x kept on leg L (on the screen without cards).
const keepX = (L, x) => (L && L.c ? onLeg(L, x) : Math.max(24, Math.min(innerWidth - 24, x)));

// A small glow at Mamie's raised fist (the coin), up and down once.
function coinGlow(run, a) {
  const w = document.createElement("div");
  w.style.cssText = "position:absolute;left:0;top:0;opacity:0";
  w.innerHTML = glowHtml(14, 3, 12);
  a.el.fl.appendChild(w);
  run.fx(w, [{ opacity: 0 }, { opacity: 0.7, offset: 0.4 }, { opacity: 0 }], { duration: 1500, easing: "ease-in-out" }).finished.then(() => w.remove(), () => w.remove());
}

// The toss (the heart of a visit): the coin raised, the flick, the hang at
// the top, and where it comes down: the pan (a cheer, a sparkle from the
// coin, then onto the plate or folded round the coin into the child's
// hands, after the sky reading: handOver) or, on a miss, the card (the
// child eats it and the next one lands; never while it carries something).
// The wind: Mamie steps after the crêpe, never onto the kitchen's box, and
// back to her spot after it. → true when it played to the end.
async function toss(run, S, P, st, C, ck, kid, L, tgt, o = {}) {
  const a = ck.a, d = a.d, home = a.x, kb = tgt && tgt.box;
  const miss = !o.second && !kid.carry && C.tied && (FORCE.miss != null ? FORCE.miss : P.miss);
  C.pose(a, 6, d); kidPose(C, kid, 6, Math.sign(a.x - kid.a.x) || kid.a.d);
  coinGlow(run, a);
  if (!(await C.wait(800))) return false;
  C.pose(a, 7, d);
  const c = C.actor(S.crepe, "crepe");
  C.place(c, a.x + d * 10, a.y - 18, d);
  C.pose(c, { from: 0, n: 4, ms: 360 });
  let tx = P.drift ? keepX(L, a.x + P.drift) : a.x;
  if (kb) tx = home < kb.x + kb.w / 2 ? Math.min(tx, Math.max(home, kb.x - 16)) : Math.max(tx, Math.min(home, kb.x + kb.w + 16));
  const dr = Math.round(tx - a.x);
  ck.back = async () => Math.abs(a.x - home) < 1 || ((await C.walk(a, L.c ? L : null, home)) && (C.pose(a, 1, d), true));
  let x1 = a.x + dr + d * 10, y1 = a.y - 18;
  // a miss flies back over her shoulder, towards the child
  if (miss) { x1 = keepX(L, a.x - d * P.missAt + dr); y1 = L.y; }
  const top = async () => { C.pose(c, 0); C.pose(a, 6, d); const ok = await C.wait(260); C.pose(c, { from: 0, n: 4, ms: 360 }); return ok; };
  const flight = C.lob(c, x1, y1, liftOf(L, P), { up: 520, down: 440, at: (c.x + x1) / 2, top });
  const step = dr && !miss ? C.wait(260).then((go) => go && C.walk(a, L.c ? L : null, a.x + dr)) : true;
  if (!(await flight) || !(await step)) return false;
  if (miss) {
    C.pose(a, 9, d);
    if (!(await C.wait(600))) return false;
    C.pose(a, 8, d);
    const dd = Math.sign(x1 - kid.a.x) || kid.a.d;
    if (!(await C.walk(kid.a, L, keepX(L, x1 - dd * 10)))) return false;
    C.pose(a, 1, d);
    C.pose(kid.a, 4, dd);
    if (!(await C.wait(300))) return false;
    c.el.remove();
    pin(S, kid, 0, "mouth");
    C.pose(kid.a, 9, dd);
    if (!(await C.wait(900))) return false;
    unpin(kid);
    C.pose(kid.a, 1, Math.sign(a.x - kid.a.x) || dd);
    return toss(run, S, P, st, C, ck, kid, L, tgt, { ...o, second: true });
  }
  // landed in the pan
  run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1,.9)" }, { transform: "scale(1,1)" }], { duration: 160 });
  if (P.steam) puff(run, x1, y1 - 2, { n: P.steam, spread: 8, colour: STEAM, ms: 900, dy: -10 });
  C.pose(a, 8, d);
  C.pose(c, 0);
  if (P.cheerJump && C.tied && !kid.carry && L.c) C.jump(kid.a, kid.a.x, kid.a.y, 12, 4, 420).then((ok) => ok && C.pose(kid.a, 7));
  else kidPose(C, kid, 7);
  rise(run, a.el, S.sparkle, d > 0 ? 4 : a.w - 4, 6, { up: 10, ms: 1600, dx: 0 });
  if (!(await C.wait(700))) return false;
  const up = !!o.toWardrobe;
  // for the wardrobe it waits in the pan through the sky reading
  if (up) ck.pan = c;
  else if (tgt) {
    // onto the plate (folded round the coin when the wardrobe is out of reach)
    if (o.fold) C.pose(c, 4);
    const n = st.k.data.stack, bx = tgt.box.x + PLATE_X;
    if (!(await C.lob(c, bx, stackTop(tgt.box, n), 10, { up: 190, down: 190 }))) return false;
    c.el.remove();
    setStack(st, n + 1);
    const ty = stackTop(tgt.box, n + 1);
    if (P.steam) puff(run, bx, ty, { n: P.steam, spread: 8, colour: STEAM, ms: 900, dy: -10 });
    if (P.snowy) puff(run, bx, ty, { n: 3, spread: 10, colour: "#ffffff", ms: 700 });
  } else {
    if (!(await C.wait(300))) return false;
    c.el.remove();
  }
  C.pose(a, 1, d);
  if (!kid.carry) C.pose(kid.a, 1);
  if (!(await C.wait(400)) || (!up && !(await ck.back()))) return false;
  if (tgt && !up && P.eat && !o.second && !o.ate) {
    // the child takes one from the plate and eats it
    const n = st.k.data.stack, bx = tgt.box.x + PLATE_X, kd = Math.sign(bx - kid.a.x) || kid.a.d;
    const e = C.actor(S.crepe, "crepe");
    C.place(e, bx, stackTop(tgt.box, n), kd);
    C.pose(e, 3);
    setStack(st, n - 1);
    C.pose(kid.a, 13, kd);
    if (!(await C.lob(e, kid.a.x + kd * 9, kid.a.y - 22, 10, { up: 190, down: 190 }))) return false;
    e.el.remove();
    pin(S, kid, 0, "mouth");
    C.pose(kid.a, 9, kd);
    if (!(await C.wait(900))) return false;
    unpin(kid);
    C.pose(kid.a, 1, kd);
    if (P.again) return toss(run, S, P, st, C, ck, kid, L, tgt, { second: true, ate: true });
  }
  return true;
}
// After the reading: the crêpe in the pan, folded round the coin, into the
// child's hands; Mamie back to her spot.
async function handOver(S, C, ck, kid) {
  const c = ck.pan, kd = Math.sign(ck.a.x - kid.a.x) || kid.a.d;
  ck.pan = null;
  C.pose(c, 4);
  C.pose(kid.a, 13, kd);
  if (!(await C.lob(c, kid.a.x + kd * 9, kid.a.y - 12, 8, { up: 190, down: 190 }))) return false;
  c.el.remove();
  kid.carry = "crepe";
  C.swap(kid.a, S.childCarry);
  pin(S, kid, 0, "carry");
  C.pose(kid.a, 11, kd);
  return ck.back();
}

// The sky reading: both look up; the sign comes out above the child's head,
// spins and settles on the saying's face (or spins and fades, undecided);
// they react. A clear night: they look up at the stars, no sign.
async function reading(run, S, P, C, ck, kid, L) {
  const A = ck.a, B = kid.a;
  C.pose(A, 10); kidPose(C, kid, 10);
  if (P.omen === "stars") {
    if (!(await C.wait(1200))) return false;
    C.pose(A, 8);
    if (!(await C.wait(700))) return false;
    C.pose(A, 1);
    return true;
  }
  if (!(await C.wait(500))) return false;
  const g = C.actor(S.sign, "sign"), face = FACE[P.omen];
  // between the two, its bottom above the child's head (the lower one): clear of Mamie's
  const x = Math.round((A.x + B.x) / 2), y0 = B.y - B.h - 2;
  const up = L && L.c && L.c.room != null ? Math.max(4, Math.min(24, L.c.room - 58)) : 24;
  const f0 = face == null ? 0 : 1 - face;
  C.place(g, x, y0, 1); C.pose(g, f0);
  g.el.style.opacity = "0";
  const at = (y, op, offset) => ({ ...C.at(g, x, y), opacity: op, ...(offset != null ? { offset } : {}) });
  const rising = C.move(g.el, [at(y0, 0), at(y0 - up * 0.15, 1, 0.125), at(y0 - up, 1)], 2400, "ease-out");
  const spin = async (next) => {
    run.fx(g.el.sq, [{ transform: "scaleX(1)" }, { transform: "scaleX(.1)" }, { transform: "scaleX(1)" }], { duration: 360, easing: "ease-in-out" });
    if (!(await C.wait(150))) return false;
    C.pose(g, 2);
    if (!(await C.wait(60))) return false;
    C.pose(g, next);
    return C.wait(150);
  };
  const react = C.wait(900).then((go) => {
    if (!go) return false;
    const R = { sun: [11, 12], rain: [8, 7], dew: [8, 7], snow: [9, 13], either: [9, 10] }[P.omen] || [8, 7];
    C.pose(A, R[0]); kidPose(C, kid, R[1]);
    return true;
  });
  let f = f0;
  const fade = () => C.move(g.el, [at(y0 - up, 1), at(y0 - up, 0)], 600);
  if (face == null) {
    // undecided: it spins all the way up and fades out still turning
    let going = true;
    const turning = (async () => { while (going) if (!(await spin((f = 1 - f)))) return false; return true; })();
    const ok = (await rising) && (await react) && (await fade());
    going = false;
    if (!ok || !(await turning)) return false;
  } else {
    for (let i = 0; i < 3; i++) if (!(await spin((f = 1 - f)))) return false;
    C.pose(g, face);
    if (!(await rising) || !(await react) || !(await C.wait(900)) || !(await fade())) return false;
  }
  g.el.remove();
  if (!(await C.wait(300))) return false;
  C.pose(A, 1); kidPose(C, kid, 1);
  return true;
}

// The wardrobe: the child climbs onto the chair, puts what it carries up
// on top (the box, or the first crêpe folded round the coin), and hops down.
async function wardrobe(run, S, st, C, kid, wb, L, ck) {
  const a = kid.a, what = kid.carry;
  if (!what) return true;
  const cx = wb.x + CHAIR_X, sy = wb.y + wb.h - S.armoire.h + SEAT_Y, x0 = a.x, y0 = a.y;
  if (!(await C.jump(a, cx, sy, 14, 4, 420))) return false;
  pin(S, kid, what === "box" ? 1 : 0, "reach");
  C.pose(a, 8, Math.sign(wb.x + 16 - a.x) || a.d);
  if (!(await C.wait(500))) return false;
  unpin(kid);
  const box = what === "box", t = C.actor(box ? S.box : S.crepe, box ? "box" : "crepe");
  C.place(t, a.x - a.d * 2, a.y - 30, a.d);
  C.pose(t, box ? 0 : 4);
  const tx = wb.x + (box ? 10 : 24), ty = wb.y + wb.h - S.armoire.h + 10;
  if (!(await C.lob(t, tx, ty, 8, { up: 190, down: 190 }))) return false;
  t.el.remove();
  const W = st.w.data;
  W.f = box ? (W.f === 3 ? 2 : 1) : W.f === 1 || W.f === 2 ? 2 : 3;
  DECOR.redraw(st.w);
  kid.carry = null;
  C.swap(a, S.child);
  if (!(await C.wait(300))) return false;
  if (!(await C.jump(a, x0, y0, 10, 4, 360))) return false;
  C.land(a, L);
  C.pose(a, 7);
  if (ck) C.pose(ck.a, 8, Math.sign(a.x - ck.a.x) || ck.a.d);
  if (!(await C.wait(500))) return false;
  C.pose(a, 1);
  if (ck) C.pose(ck.a, 1);
  return true;
}

// The crib put away: one santon after another, from the nearest, the child
// steps up to it, wraps it in paper (the last one gets a pat first), takes
// it in both hands, carries it back to the box and lays it in; then the lid
// goes on and the child takes the closed box up in its arms. Nothing is
// thrown or dropped: a figure is on the card, in the child's hands or in
// the box. Mamie watches from past the row. → true when it played to the end.
async function pack(S, st, C, kid, L, ck) {
  const a = kid.a, D = st.p && !st.p.dead ? st.p.data : null, b = st.p && firstBox(st.p);
  if (!D || !b) return true;
  const redraw = () => DECOR.redraw(st.p), work = onLeg(L, b.x + PACK.work);
  if (ck) C.pose(ck.a, 1, Math.sign(a.x - ck.a.x) || ck.a.d);
  for (let i = 0; i < SANTONS.length; i++) {
    const sx = b.x + PACK.first + PACK.step * i + S.santon.w / 2;
    if (!(await C.walk(a, L, onLeg(L, sx - 14)))) return false;
    C.pose(a, WRAP, 1);
    if (i === SANTONS.length - 1 && !(await C.hold([[a, [...PAT, ...PAT], 1]], 1200, 300))) return false;
    if (!(await C.hold([[a, WRAP, 1]], 500))) return false;
    D.wrapped[i] = true;
    redraw();
    if (!(await C.wait(300))) return false;
    D.taken[i] = true;
    redraw();
    kid.carry = "santon";
    C.swap(a, S.childCarry);
    pin(S, kid, WRAPPED[i] === 5 ? 3 : 2, "carry");
    C.pose(a, 11, -1);
    if (!(await C.walk(a, L, work))) return false;
    unpin(kid);
    kid.carry = null;
    C.swap(a, S.child);
    C.pose(a, WRAP, -1);
    D.inBox = i + 1;
    redraw();
    if (!(await C.wait(500))) return false;
  }
  D.closed = true;
  redraw();
  if (!(await C.wait(500))) return false;
  D.gone = true;
  redraw();
  kid.carry = "box";
  C.swap(a, S.childCarry);
  pin(S, kid, 1, "carry");
  C.pose(a, 11, -1);
  return C.wait(300);
}

// ---- one visit
async function visit(run, S, ctx, P, st) {
  if (!(await run.settle(1500))) return false;
  const look = LOOKS.of(ctx), small = P.scene === "small", hk = look.hurry ? LOOKS.HURRY : 1;
  const speed = (small ? 45 : 70) * hk, cycle = (small ? 640 : 480) / hk;
  let side = st.step++ % 2 ? -1 : 1;
  const toWardrobe = FORCE.toWardrobe != null ? FORCE.toWardrobe && P.toss : P.toWardrobe;
  const kb = firstBox(st.k), wb = P.box || toWardrobe || small ? firstBox(st.w) : null;
  const pb = P.box && wb && st.p ? firstBox(st.p) : null; // the crib's row, when the card has room for it
  // the morning's box goes up first (from the wardrobe towards the kitchen),
  // the crêpe after the toss (from the kitchen towards it); else each side in turn
  const cxOf = (b) => b.card.l + b.card.width / 2;
  if (kb && wb && !small) side = (P.box ? cxOf(kb) > cxOf(wb) : cxOf(wb) > cxOf(kb)) ? 1 : -1;
  const cbs = P.light ? boxesOf(st.c) : [];
  const want = new Set([kb, wb, ...cbs].filter(Boolean).map((b) => b.card.el));
  const kI = (legs) => (kb ? legOnCard(legs, kb.card.el) : -1), wI = (legs) => (wb ? legOnCard(legs, wb.card.el) : -1);
  // the kitchen; the wardrobe before it (the box) or after it (the crêpe);
  // the candles, lit before the toss by them
  const score = (legs) => {
    const k = kI(legs), w = wI(legs), cs = cbs.map((b) => legOnCard(legs, b.card.el)).filter((g) => g >= 0);
    return (k >= 0 ? 8 : 0) + (w >= 0 ? 4 : 0) + (k >= 0 && w >= 0 && (P.box ? w < k : w > k) ? 2 : 0) + cs.length + cs.filter((g) => g < k).length;
  };
  const best = (kb ? 8 : 0) + (wb ? 6 : 0) + Math.max(0, 2 * cbs.length - 1);
  const start = P.box && wb ? wb.card.el : P.light ? null : kb && kb.card.el;
  let legs = want.size ? routeVia(run, { side, room: ROOM, want, start, max: 4, score, tries: 12, enough: best }) : routeVia(run, { side, room: ROOM, max: 3 });
  // A route walks on to the nearest card ahead, so with the wardrobe right
  // under the kitchen (one column) it can take the card below instead, on
  // every try: then the visit goes over the two cards alone, in the beat's
  // order (the box first, the crêpe after the toss).
  if (kb && wb && !small && (kI(legs) < 0 || wI(legs) < 0)) {
    const two = DECOR.forPass(run.owner).filter((c) => c.el === kb.card.el || c.el === wb.card.el);
    legs = routeVia(run, { side, room: ROOM, cards: two, start: P.box ? wb.card.el : kb.card.el, max: 2 }) || legs;
  }
  return castPass(run, { side, legs, speed, cycle }, async (C) => {
    const dressCook = (el) => LOOKS.dress(run, el, look, { strips: { snow: S.cookSnow, shades: S.cookShades }, glow: 90, mouth: [6, 12] });
    const dressKid = (el) => LOOKS.dress(run, el, look, { umbrella: P.umbrella, strips: { snow: S.childSnow, shades: S.childShades }, glow: 70, mouth: [5, 13] });
    const ck = small ? null : { name: "cook", a: C.actor(S.cook, "cook", { dress: dressCook }) };
    const wI0 = legs ? wI(legs) : -1, packing = P.box && wI0 >= 0 && !!pb && pb.card.el === wb.card.el, carryBox = P.box && wI0 >= 0 && !packing;
    const kid = { name: "child", a: C.actor(carryBox ? S.childCarry : S.child, "child", { dress: dressKid }), carry: carryBox ? "box" : null, held: null };
    if (carryBox) pin(S, kid, 1, "carry");
    const M = ck ? [ck, kid] : [kid];
    const stops = [];
    // where on the route (for the order of the stops)
    const pos = (g, x) => g * 1e5 + (x - legs[g].x0) * legDir(legs[g]);
    let tossAt = null;
    if (!legs) {
      // no cards: along the bottom edge, one stop in the middle of the screen
      const L = edgeLeg(side);
      stops.push({ leg: 0, x: innerWidth / 2, action: small ? () => snack(kid, null) : () => kitchenBeat(L, null, false) });
    } else {
      const ki = kI(legs);
      if (ki >= 0) {
        // Mamie by the box, facing it, on the side the route comes from if
        // there is room for the child behind her, else on the other side
        const L = legs[ki], d = legDir(L), sp = small ? 10 : 16, g = small ? 0 : P.gap;
        const lo = L.c.l + 26, hi = L.c.r - 26, left = kb.x - sp, right = kb.x + kb.w + sp;
        const fitL = left - g >= lo, fitR = right + g <= hi;
        const atLeft = d > 0 ? fitL || !fitR : !(fitR || !fitL);
        const mx = Math.max(lo, Math.min(hi, atLeft ? left : right)), kx = Math.max(lo, Math.min(hi, atLeft ? mx - g : mx + g));
        const x0 = Math.min(mx, kx) - 4, x1 = Math.max(mx, kx) + 4;
        stretchLeg(L, d > 0 ? x0 : x1, d > 0 ? x1 : x0);
        tossAt = { leg: ki, x: onLeg(L, mx), spots: small ? null : [{ leg: ki, x: onLeg(L, mx) }, { leg: ki, x: onLeg(L, kx) }] };
      } else {
        const g = legs.reduce((b, L, i) => (Math.abs(L.x1 - L.x0) > Math.abs(legs[b].x1 - legs[b].x0) ? i : b), 0);
        tossAt = { leg: g, x: (legs[g].x0 + legs[g].x1) / 2 };
      }
      const tgt = ki >= 0 ? { box: kb, leg: legs[ki] } : null;
      const wi = wI0;
      let wAt = null;
      if (wi >= 0) {
        // the wardrobe is at the card's left, the chair at its right: the
        // child by the chair, Mamie beyond it, whichever way the route goes
        const L = legs[wi], cx = wb.x + CHAIR_X, far = packing ? pb.x + pb.w + 22 : cx + 44;
        if (legDir(L) > 0) stretchLeg(L, cx - 10, far + 6); else stretchLeg(L, far + 6, cx - 10);
        // with the crib's row: the child at its place by the box, Mamie past the santons
        wAt = { leg: wi, x: onLeg(L, packing ? pb.x + PACK.work : cx + 14), mx: onLeg(L, far) };
      }
      const upOk = toWardrobe && wAt && pos(wAt.leg, wAt.x) > pos(tossAt.leg, tossAt.x) + 30 && !small;
      if (small) {
        stops.push({ ...tossAt, action: () => snack(kid, tgt) });
        if (wAt) stops.push({ leg: wAt.leg, x: onLeg(legs[wAt.leg], wb.x + 16), action: () => C.hold([[kid.a, 10]], 800).then((ok) => ok && C.pose(kid.a, 1)) });
      } else {
        stops.push({ ...tossAt, action: () => kitchenBeat(legs[tossAt.leg], tgt, upOk) });
        if (wAt && (carryBox || upOk || packing)) {
          const L = legs[wAt.leg];
          const up = () => wardrobe(run, S, st, C, kid, wb, L, ck);
          stops.push({ leg: wAt.leg, x: wAt.mx, spots: [{ leg: wAt.leg, x: wAt.mx }, { leg: wAt.leg, x: wAt.x }], action: packing ? () => pack(S, st, C, kid, L, ck).then((ok) => ok && C.walk(kid.a, L, onLeg(L, wb.x + CHAIR_X + 14))).then((ok) => ok && up()) : up });
        }
        for (const b of cbs) {
          const g = legOnCard(legs, b.card.el);
          if (g < 0) continue;
          const L = legs[g], d = legDir(L), cx = b.x + b.w / 2;
          stretchLeg(L, cx - d * 30, cx);
          const sx = onLeg(L, cx - d * 12);
          stops.push({ leg: g, x: sx, who: (m) => m === kid, spots: [null, { leg: g, x: sx }], action: () => lightBeat(kid, b) });
        }
      }
    }
    // Mamie at the kitchen: the batter stirred at dawn, the toss, the sky reading.
    async function kitchenBeat(L, tgt, upOk) {
      const a = ck.a;
      if (tgt) C.pose(a, 1, Math.sign(tgt.box.x + tgt.box.w / 2 - a.x) || a.d);
      if (P.stir && tgt) {
        C.cycle(a, 12, 2, 600);
        if (!(await C.hold([[kid.a, [10, 10, 6, 6]]], 1600, 400))) return false;
        C.pose(a, 1);
      }
      if (P.toss && !(await toss(run, S, P, st, C, ck, kid, L, tgt, { toWardrobe: !!upOk, fold: !upOk && toWardrobe }))) return false;
      if (P.reading && !(await reading(run, S, P, C, ck, kid, L))) return false;
      if (ck.pan && !(await handOver(S, C, ck, kid))) return false;
      return C.wait(400);
    }
    // The small hours: the child alone takes one from the plate and eats it.
    async function snack(k, tgt) {
      const a = k.a;
      if (tgt) {
        const n = st.k.data.stack;
        C.pose(a, 11, Math.sign(tgt.box.x + PLATE_X - a.x) || a.d);
        if (!(await C.wait(500))) return false;
        if (n) setStack(st, n - 1);
      }
      pin(S, k, 0, "mouth");
      C.pose(a, 9);
      if (!(await C.wait(1200))) return false;
      unpin(k);
      C.pose(a, 1);
      return C.wait(300);
    }
    // Dusk: the child lights a candle.
    async function lightBeat(k, b) {
      kidPose(C, k, 8, Math.sign(b.x + b.w / 2 - k.a.x) || k.a.d);
      if (!(await C.wait(600))) return false;
      lightCandle(st, b.card.el);
      if (!(await C.wait(400))) return false;
      kidPose(C, k, 1);
      return true;
    }
    // the packing act (four santons wrapped and laid in, the lid, the walk
    // to the chair, the box up) runs about 15 s: the child is held at the
    // stop for all of it, not let go after the default 12 s
    return groupPass(C, legs, M, {
      side, gap: P.gap, stops, stand: (m) => (m.carry ? 11 : 1), wait: packing ? PACK_WAIT : undefined,
      slip: look.slip && { frame: 5 },
    });
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.ch || (run.ch = { step: 0 });
  const P = plan(ctx, FORCE.rnd != null ? () => FORCE.rnd : Math.random);
  decorate(run, S, P, st);
  if (!(await run.sleep(900))) return;
  await visit(run, S, ctx, P, st);
  if (run.dead) return;
  await run.sleep(1200 + Math.random() * 800);
}

defineSeason({
  id: "chandeleur-fr",
  name: "La Chandeleur",
  since: "0.2.6",
  cultures: ["france"],
  date: DATE.fixed(2, 2), // Candlemas, forty days after Christmas
  region: "nationwide",
  // The day only: every household makes crêpes on the day and the sayings
  // read the day's own sky; nothing is documented before or after it.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true, // the scene covers no card top
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", temperature: 6, phase: "afternoon" },
    actor: { name: "Mamie with the pan", select: '[data-sf-actor="cook"]' },
    decor: { name: "the crêpes", id: "kitchen", min: 1 },
  },
  internals: {
    plan, omen, START, sceneOf, steamOf, FACE, FORCE, CH_PAL, ART, sprites,
    COOK, CHILD, CHILD_CARRY, CREPE, HELD, BOX, SPARKLE, SIGN, KITCHEN, ARMOIRE, CANDLE, liftOf,
    PACKBOX, SANTON, SANTONS, WRAPPED, PACK, PACK_WAIT, WRAP, PAT,
  },
});
} // end of the show's own code
}
