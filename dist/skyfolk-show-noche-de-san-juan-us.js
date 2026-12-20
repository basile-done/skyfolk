// Skyfolk 0.3.2, show file "noche-de-san-juan-us": built from src/seasons/noche-de-san-juan-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "noche-de-san-juan-us";
export const helpers = ["diary","embers","props","route","sea","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, KF, LOOKS, PAL, WILD, bob, breath, cardLeg, cast, castPass, cell, defineSeason, diaryMark, diaryOf, edgeStrip, emberFire, emberSet, emberSmoke, evening, fadeIn, fadeOut, firstBox, frameHtml, grid, groupPass, lazyArt, legDir, line, onLeg, out, ownCard, pen, pickCard, propLive, propSet, puff, px, rise, route, routeStepIn, routeStepOut, routeToCard, routeVia, safe, seaOn, setDecor, shadesAt, shadesOn, shown, snowTop, tint, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// noche-de-san-juan-us: Noche de San Juan (Puerto Rico, 23–24 June: a family camps on the sand from the afternoon with folding chairs, a cooler and a radio, a small wood fire is lit at dusk, and in the evening they wade into the sea along the bottom of the screen and fall backwards into it an odd number of times; a last pair goes in in the small hours of the 24th and at first light, and in the morning the camp is packed up)
//
// The sea rolls along the bottom of the screen in every scene (the sea
// family: seaOn), fixed to the screen. On the widest card the family's camp
// stands as one decoration: the fire of wood on a little mound of sand in
// the middle (the embers family), the chairs, the cooler and the radio
// round it, a strip of sand along the card's top edge. The family sits
// there and walks over the cards; the bathers are other figures, fixed to
// the screen and half sunk in the waves, so nothing crosses between the
// cards and the sea.
//
// Each date remembers what it has seen (the diary): the camp set out, the
// wood laid, the fire lit, the camp packed.

// ---- art
const NSJ = {
  ...PAL, ...EMBER,
  s: "#c68a5e", 1: "#e0a878", 2: "#8a5a3c", N: "#2e1d14", h: "#b8b2a8", R: "#f2a531", D: "#b0386a", T: "#2f9c8f", K: "#4a7fc0", W: "#f4f1e8", Y: "#ffd98a",
  Z: "#e8d3a0", z: "#cdb27a", 6: "#c4a878", 7: "#a48a5e", q: "#3fb7b0", Q: "#2f8f9c", 3: "#d8dcdf", 4: "#7d8288", 5: "#45494f", 8: "#2c3a48",
}; // skin (1 lighter, 2 darker), N hair, h grey hair, R orange, D pink, T teal, K blue, W white, Y yellow; Z z dry sand, 6 7 wet sand;
// q Q n the sea by day; 3 the chair's pale frame, 4 5 the radio's grey and grille, 8 wet wood
const SEA_NIGHT = { ...NSJ, q: "#1c3a5a", Q: "#16304c", n: "#8fb0c8" };
const SEA_FOG = { ...NSJ, q: "#9fb4b6", Q: "#8aa0a4", n: "#dfe8e8" };

// An adult, 14 × 19, facing right, drawn with capitals (H hair, B a bun, J
// the top, L shorts or skirt) and tinted per person. o.bun: hair in a bun;
// o.skirt: a sundress (the top and the skirt one colour). Frames: walk 0-3,
// jump 4, slip 5, stand 6, sit 7 (on a chair, legs forward), carry 8-9 (a
// load held in front), crouch 10, look 11 (a hand over the brow), lean 12
// (arms out, tipping back), back 13 (gone over: arms and knees up, low in
// the frame), up 14 (both arms in the air), warm 15 (arms hugged).
const AW = 14, AH = 19;
const AF = { walk: 0, jump: 4, slip: 5, stand: 6, sit: 7, carry: 8, crouch: 10, look: 11, lean: 12, back: 13, up: 14, warm: 15 };
function adult(pose, o = {}) {
  const g = grid(AW, AH), [P, H, V] = pen(g);
  const head = (x, y) => {
    H(x + 1, x + 4, y, "H"); H(x, x + 5, y + 1, "H");
    P(x, y + 2, "H"); H(x + 1, x + 5, y + 2, "s");
    P(x, y + 3, "H"); H(x + 1, x + 5, y + 3, "s"); P(x + 4, y + 3, "k");
    P(x, y + 4, "H"); H(x + 1, x + 4, y + 4, "s");
    H(x + 2, x + 3, y + 5, "s");
    if (o.bun) { P(x - 1, y + 1, "B"); P(x - 1, y + 2, "B"); P(x - 2, y + 1, "B"); }
  };
  const top = (x, y, n) => { for (let r = 0; r < n; r++) H(x, x + 5, y + r, "J"); };
  const bottom = (x, y) => {
    if (!o.skirt) { H(x, x + 5, y, "L"); H(x, x + 5, y + 1, "L"); return; }
    H(x, x + 5, y, "L"); for (let r = 1; r < 4; r++) H(x - 1, x + 6, y + r, "L");
  };
  const LEGS = {
    stand: () => { for (let y = 13; y <= 17; y++) { H(4, 5, y, "s"); H(8, 9, y, "s"); } H(4, 6, 18, "a"); H(8, 10, 18, "a"); },
    a: () => { for (const y of [13, 14]) { H(4, 5, y, "s"); H(8, 9, y, "s"); } for (const y of [15, 16]) { H(3, 4, y, "s"); H(9, 10, y, "s"); } H(2, 3, 17, "s"); H(10, 11, 17, "s"); H(1, 3, 18, "a"); H(10, 12, 18, "a"); },
    pass: () => { for (let y = 13; y <= 17; y++) H(6, 7, y, "s"); H(6, 8, 18, "a"); },
    b: () => { for (const y of [13, 14, 15]) { H(4, 5, y, "s"); H(8, 9, y, "s"); } for (const y of [16, 17]) { H(3, 4, y, "s"); H(9, 10, y, "s"); } H(2, 4, 18, "a"); H(9, 11, 18, "a"); },
    jump: () => { for (const y of [13, 14]) { H(4, 5, y, "s"); H(8, 9, y, "s"); } for (const y of [15, 16]) { H(3, 4, y, "s"); H(9, 10, y, "s"); } H(2, 4, 17, "a"); H(9, 11, 17, "a"); },
    slip: () => { for (const y of [13, 14]) { H(4, 5, y, "s"); H(8, 9, y, "s"); } for (const y of [15, 16]) { H(2, 3, y, "s"); H(10, 11, y, "s"); } H(1, 2, 17, "s"); H(11, 12, 17, "s"); H(0, 2, 18, "a"); H(11, 13, 18, "a"); },
  };
  const ARMS = {
    down: () => { P(3, 6, "J"); P(3, 7, "J"); P(10, 6, "J"); P(10, 7, "J"); V(3, 8, 10, "s"); V(10, 8, 10, "s"); },
    swing: () => { P(3, 6, "J"); P(3, 7, "J"); P(10, 6, "J"); P(10, 7, "J"); P(2, 8, "s"); P(2, 9, "s"); P(11, 8, "s"); P(11, 9, "s"); },
    up: () => { P(3, 6, "J"); P(10, 6, "J"); P(3, 5, "s"); P(10, 5, "s"); V(2, 1, 4, "s"); V(11, 1, 4, "s"); },
    out: () => { P(3, 6, "J"); P(10, 6, "J"); H(0, 2, 7, "s"); H(11, 13, 7, "s"); },
    carry: () => { P(3, 6, "J"); P(3, 7, "J"); P(10, 6, "J"); P(10, 7, "J"); V(3, 8, 9, "s"); H(11, 12, 8, "s"); P(12, 9, "s"); },
    look: () => { P(3, 6, "J"); P(3, 7, "J"); V(3, 8, 10, "s"); P(10, 6, "J"); V(11, 3, 5, "s"); H(9, 11, 2, "s"); },
    warm: () => { P(3, 6, "J"); P(3, 7, "J"); P(10, 6, "J"); P(10, 7, "J"); H(3, 10, 8, "s"); },
  };
  const standing = (arms, legs) => { LEGS[legs](); head(4, 0); top(4, 6, 5); bottom(4, 11); ARMS[arms](); };
  switch (pose) {
    case "walk0": standing("down", "a"); break;
    case "walk1": standing("swing", "pass"); break;
    case "walk2": standing("down", "b"); break;
    case "walk3": standing("swing", "pass"); break;
    case "jump": standing("up", "jump"); break;
    case "slip": standing("out", "slip"); break;
    case "stand": standing("down", "stand"); break;
    case "carry0": standing("carry", "a"); break;
    case "carry1": standing("carry", "b"); break;
    case "look": standing("look", "stand"); break;
    case "up": standing("up", "stand"); break;
    case "warm": standing("warm", "stand"); break;
    case "sit":
      head(3, 4); top(3, 10, 4);
      P(9, 10, "J"); P(9, 11, "s"); P(10, 12, "s");
      if (o.skirt) { H(2, 11, 14, "L"); H(9, 11, 15, "L"); } else { H(3, 9, 14, "L"); H(10, 11, 14, "s"); H(10, 11, 15, "s"); }
      H(10, 11, 16, "s"); H(10, 11, 17, "s"); H(10, 13, 18, "a");
      break;
    case "crouch":
      head(4, 6); top(4, 12, 4);
      P(3, 12, "J"); V(3, 13, 14, "s"); P(10, 12, "J"); P(11, 13, "s"); P(11, 14, "s"); P(12, 15, "s");
      H(o.skirt ? 3 : 4, 10, 16, "L"); if (o.skirt) H(3, 10, 17, "L"); else { H(4, 5, 17, "s"); H(9, 10, 17, "s"); }
      H(3, 5, 18, "a"); H(9, 11, 18, "a");
      break;
    case "lean":
      for (const y of [14, 15, 16, 17]) { H(4, 5, y, "s"); H(8, 9, y, "s"); } H(4, 6, 18, "a"); H(8, 10, 18, "a");
      head(3, 1); top(3, 7, 5); bottom(4, 12);
      P(9, 7, "J"); H(10, 12, 7, "s"); P(2, 7, "J"); P(1, 8, "s");
      break;
    case "back":
      V(2, 7, 11, "s"); V(5, 8, 11, "s"); P(2, 6, "s"); P(5, 7, "s");
      H(1, 4, 12, "H"); H(5, 8, 12, "J"); H(8, 9, 12, "L"); H(9, 10, 11, "s"); H(10, 11, 10, "s");
      H(2, 8, 13, "J"); H(9, 11, 13, "L"); H(3, 9, 14, "J");
      break;
  }
  return out(g);
}
const ADULT_POSES = ["walk0", "walk1", "walk2", "walk3", "jump", "slip", "stand", "sit", "carry0", "carry1", "crouch", "look", "lean", "back", "up", "warm"];
const adultSheet = (o) => ADULT_POSES.map((p) => adult(p, o));
const BASE = adultSheet({}), BUN = adultSheet({ bun: true }), SKIRT = adultSheet({ skirt: true });

// The child, 10 × 14 (orange shirt, blue shorts): walk 0-3, jump 4, slip 5,
// stand 6, sit 7 (on the sand, knees up), hand 8 (an arm up to the
// parent's hand), lean 9, back 10, up 11, point 12.
const KF = { walk: 0, jump: 4, slip: 5, stand: 6, sit: 7, hand: 8, lean: 9, back: 10, up: 11, point: 12 };
function child(pose) {
  const g = grid(10, 14), [P, H, V] = pen(g);
  const head = (x, y) => {
    H(x + 1, x + 3, y, "H"); H(x, x + 4, y + 1, "H");
    P(x, y + 2, "H"); H(x + 1, x + 4, y + 2, "s");
    P(x, y + 3, "H"); H(x + 1, x + 4, y + 3, "s"); P(x + 3, y + 3, "k");
    H(x + 1, x + 3, y + 4, "s");
  };
  const LEGS = {
    stand: () => { for (const y of [10, 11, 12]) { H(3, 4, y, "s"); H(6, 7, y, "s"); } H(2, 4, 13, "a"); H(6, 8, 13, "a"); },
    a: () => { for (const y of [10, 11]) { H(3, 4, y, "s"); H(6, 7, y, "s"); } H(2, 3, 12, "s"); H(7, 8, 12, "s"); H(1, 3, 13, "a"); H(7, 9, 13, "a"); },
    pass: () => { for (const y of [10, 11, 12]) H(4, 5, y, "s"); H(4, 6, 13, "a"); },
    b: () => { for (const y of [10, 11, 12]) { H(3, 4, y, "s"); H(6, 7, y, "s"); } H(2, 4, 13, "a"); H(7, 9, 13, "a"); },
    jump: () => { for (const y of [10, 11]) { H(3, 4, y, "s"); H(6, 7, y, "s"); } H(2, 4, 12, "a"); H(6, 8, 12, "a"); },
    slip: () => { H(3, 4, 10, "s"); H(6, 7, 10, "s"); H(2, 3, 11, "s"); H(7, 8, 11, "s"); H(1, 2, 12, "s"); H(8, 9, 12, "s"); H(0, 2, 13, "a"); H(8, 9, 13, "a"); },
  };
  const ARMS = {
    down: () => { P(2, 5, "J"); P(8, 5, "J"); V(2, 6, 7, "s"); V(8, 6, 7, "s"); },
    swing: () => { P(2, 5, "J"); P(8, 5, "J"); P(1, 6, "s"); P(9, 6, "s"); },
    up: () => { P(2, 5, "J"); P(8, 5, "J"); V(1, 1, 4, "s"); V(9, 1, 4, "s"); },
    out: () => { P(2, 5, "J"); P(8, 5, "J"); P(1, 6, "s"); P(0, 6, "s"); P(9, 6, "s"); },
    hand: () => { P(2, 5, "J"); V(2, 6, 7, "s"); P(8, 5, "J"); V(9, 1, 4, "s"); },
    point: () => { P(2, 5, "J"); V(2, 6, 7, "s"); P(8, 5, "J"); P(9, 5, "s"); },
  };
  const standing = (arms, legs) => { LEGS[legs](); head(3, 0); for (let y = 5; y <= 8; y++) H(3, 7, y, "J"); H(3, 7, 9, "L"); ARMS[arms](); };
  switch (pose) {
    case "walk0": standing("down", "a"); break;
    case "walk1": standing("swing", "pass"); break;
    case "walk2": standing("down", "b"); break;
    case "walk3": standing("swing", "pass"); break;
    case "jump": standing("up", "jump"); break;
    case "slip": standing("out", "slip"); break;
    case "stand": standing("down", "stand"); break;
    case "hand": standing("hand", "stand"); break;
    case "up": standing("up", "stand"); break;
    case "point": standing("point", "stand"); break;
    case "sit":
      head(2, 4); for (let y = 9; y <= 11; y++) H(2, 6, y, "J");
      H(2, 6, 12, "L"); H(2, 7, 13, "L"); P(7, 9, "J"); P(7, 10, "s"); H(7, 8, 11, "s"); P(8, 12, "s"); H(8, 9, 13, "a");
      break;
    case "lean":
      for (const y of [11, 12]) { H(3, 4, y, "s"); H(6, 7, y, "s"); } H(2, 4, 13, "a"); H(6, 8, 13, "a");
      head(2, 1); for (let y = 6; y <= 9; y++) H(2, 6, y, "J"); H(3, 7, 10, "L"); P(7, 6, "J"); H(8, 9, 6, "s");
      break;
    case "back":
      V(1, 4, 8, "s"); V(3, 5, 8, "s"); H(1, 3, 9, "H"); H(4, 6, 9, "J"); H(6, 7, 8, "s"); H(7, 8, 7, "s");
      H(2, 6, 10, "J"); H(6, 8, 10, "L"); H(2, 7, 11, "J");
      break;
  }
  return out(g);
}
const KID = ["walk0", "walk1", "walk2", "walk3", "jump", "slip", "stand", "sit", "hand", "lean", "back", "up", "point"].map(child);

// The people: the sheet and its colours; keep "s" lets a person's skin take another tint.
const PEOPLE = {
  dad: [BASE, { H: "N", J: "W", L: "K", s: "1" }], mom: [BUN, { H: "N", B: "N", J: "D", L: "T" }], abuela: [SKIRT, { H: "h", J: "Y", L: "Y" }],
  friend: [BASE, { H: "N", J: "R", L: "T" }], friend2: [BASE, { H: "N", J: "R", L: "T", s: "2" }], kid: [KID, { H: "N", J: "R", L: "K" }],
};
const peopleFrames = (who) => tint(PEOPLE[who][0], PEOPLE[who][1], "s");
const SNOW_OF = { dad: "adultSnow", mom: "bunSnow", abuela: "adultSnow", friend: "adultSnow", friend2: "adultSnow", kid: "kidSnow" };
const SHADES_OF = (who) => (who === "kid" ? "kidShades" : "adultShades");

// The folding chair, 9 × 10, its back on the left (it faces right): 0
// folded (lying flat or carried), 1 open, 2 open with snow on it.
function chair(state) {
  const g = grid(9, 10), [P, H] = pen(g);
  if (state === 0) { H(1, 7, 7, "T"); P(3, 7, "W"); H(0, 8, 8, "3"); H(2, 6, 8, "T"); P(4, 8, "W"); H(1, 7, 9, "3"); return out(g); }
  for (let y = 0; y <= 2; y++) { P(0, y, "T"); P(1, y, y === 1 ? "W" : "T"); }
  for (let y = 3; y <= 4; y++) { P(1, y, "T"); P(2, y, y === 3 ? "W" : "T"); }
  H(2, 7, 5, "T"); P(4, 5, "W"); P(8, 5, "3");
  line(g, 2, 6, 7, 9, "3"); line(g, 7, 6, 2, 9, "3");
  if (state === 2) { P(0, 0, "n"); P(1, 0, "n"); H(3, 7, 4, "n"); }
  return out(g);
}
const CHAIR = [0, 1, 2].map(chair);
// The cooler, 9 × 7: a plain blue box with a white lid and a handle.
const COOLER = [["...kkk...", "..k...k..", "WWWWWWWWW", "KKKKKKKKK", "KKKKKKKKK", "KKKKKKKKK", "5KKKKKKK5"]];
// The radio, 8 × 7: a grey box, a round grille, an aerial.
const RADIO = [[".....k..", "......k.", "44444444", "45544334", "55554444", "45544334", "44444444"]];
// A note rising from the radio, 5 × 6, two frames.
const NOTE = [["..WW.", "..W.W", "..W..", "..W..", "WWW..", "WW..."], [".WWWW", ".W..W", ".W..W", ".W..W", "WW.WW", "WW.WW"]];
// The firewood carried as a short bundle under the arm, 7 × 3.
const WOOD = [["lbbbbbl", "abbbbba", "lbbbbbl"]];

// The fogata, 13 × 12: the wood crossed on a two-row mound of sand. 0 laid,
// 1-3 flames, 4 embers, 5 dying, 6 ash, 7 wet (unlit, dark), 8 nothing.
// Only the lit frames (1-5) hold E or F.
const FLAMES = [
  [[6, 1, "F"], [5, 2, "F"], [6, 2, "E"], [5, 3, "E"], [6, 3, "F"], [7, 3, "E"], [4, 4, "E"], [5, 4, "F"], [6, 4, "F"], [7, 4, "E"], [4, 5, "E"], [5, 5, "F"], [6, 5, "F"], [7, 5, "E"], [8, 5, "E"]],
  [[7, 1, "F"], [6, 2, "F"], [7, 2, "E"], [5, 3, "E"], [6, 3, "F"], [7, 3, "F"], [5, 4, "E"], [6, 4, "F"], [7, 4, "F"], [8, 4, "E"], [4, 5, "E"], [5, 5, "F"], [6, 5, "F"], [7, 5, "F"], [8, 5, "E"]],
  [[5, 2, "F"], [5, 3, "E"], [6, 3, "F"], [4, 4, "E"], [5, 4, "F"], [6, 4, "F"], [7, 4, "E"], [8, 3, "E"], [4, 5, "E"], [5, 5, "F"], [6, 5, "F"], [7, 5, "F"], [8, 5, "E"]],
];
function fogata(state) {
  const g = grid(13, 12), [P, H] = pen(g);
  if (state === 8) return out(g);
  H(2, 10, 10, "Z"); P(1, 10, "z"); P(11, 10, "z"); H(1, 11, 11, "z"); H(3, 9, 11, "Z");
  if (state === 6) { H(4, 8, 8, "H"); H(3, 9, 9, "A"); P(5, 9, "H"); P(8, 9, "H"); P(6, 8, "a"); return out(g); }
  const wood = state === 7 ? "8" : state === 5 ? "a" : "b", end = state === 7 ? "a" : "l";
  line(g, 2, 9, 10, 6, wood); line(g, 2, 6, 10, 9, wood); H(4, 8, 9, wood);
  P(2, 9, end); P(10, 9, end); P(2, 6, end); P(10, 6, end);
  if (state >= 1 && state <= 3) { for (const [x, y, c] of FLAMES[state - 1]) P(x, y, c); for (let x = 4; x <= 8; x++) P(x, 6 + (x % 2), x % 2 ? "F" : "E"); H(5, 7, 7, "E"); H(4, 8, 8, "E"); }
  if (state === 4) { P(5, 7, "E"); P(7, 7, "E"); P(6, 6, "F"); H(4, 8, 8, "E"); P(6, 8, "F"); P(3, 8, "E"); P(9, 8, "E"); }
  if (state === 5) { P(6, 7, "E"); P(5, 8, "E"); P(8, 8, "E"); H(4, 8, 9, "A"); }
  return out(g);
}
const FIRE = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(fogata);
const FIRE_STATES = { laid: 0, flames: [1, 3], embers: 4, dying: 5, ash: 6, wet: 7, none: 8 };

// The sea, 16 × 10 tiles (a low calm swell, two crest pixels a tile), and
// the sand along the camp's card, 16 × 3: dry, wet.
const WAVES = [
  "......nn........", "...qqqqqqqq.....", "qqqqqqqqqqqqqqqq", "qqqqqqqqqqqqqqqq", "qqqQqqqqqqqqQqqq",
  "qqqqqqqQqqqqqqqq", "QqqqqqqqqqqQqqqq", "qqqqQqqqqqqqqqqQ", "qqqqqqqqQqqqqqqq", "QQqqqqqqqqqqQQqq",
];
const SAND = [["ZZZZZZZZZZZZZZZZ", "ZzZZZZZzZZZZZZzZ", "ZZZZzZZZZZZzZZZZ"], ["6666666666666666", "6766666676666676", "6666766666667666"]];

const A = (frames, o) => ({ frames, pal: NSJ, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, A(peopleFrames(who))])),
  adultSnow: A(snowTop(BASE, { rel: true }), { ring: false }), bunSnow: A(snowTop(BUN, { rel: true }), { ring: false }), kidSnow: A(snowTop(KID, { rel: true }), { ring: false }),
  adultShades: A(shadesOn(BASE, shadesAt([AF.back], true)), { ring: false }), kidShades: A(shadesOn(KID, shadesAt([KF.back], true)), { ring: false }),
  chair: A(CHAIR), cooler: A(COOLER), radio: A(RADIO), note: A(NOTE), wood: A(WOOD), fire: A(FIRE),
  waves: A([WAVES], { ring: false }), wavesNight: A([WAVES], { ring: false, pal: SEA_NIGHT }), wavesFog: A([WAVES], { ring: false, pal: SEA_FOG }),
  sand: A(SAND, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene for each time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening), on the 23rd and on the 24th; the evening
// of the 23rd and the morning of the 24th open with a scene of their own.
const SCENE_OF = [
  ["shore", "shore", "shore", "arrive", "fogata", "plunge"],
  ["late", "last", "shore", "shore", "shore", "shore"],
];
const SCENES_PLAYED = ["shore", "arrive", "fogata", "plunge", "late", "last", "home"];
function plan(ctx, st) {
  st = st || {};
  const c = cell(ctx), day = ctx.dayIndex ? 1 : 0, f = ctx.family, wild = WILD(f), rain = f === "rain", snow = f === "snow", band = ctx.band, wind = windOf(ctx);
  const scene = SCENE_OF[day][c], opener = day === 0 && c === 5 ? "fogata" : day === 1 && c === 2 && !st.packed ? "home" : null;
  return {
    scene, ...(opener ? { opener } : {}), day, cell: c,
    // nobody goes into the sea in wild weather; the fire is never lit in rain or wild weather
    swim: !wild, wild, fire: wild ? "none" : rain ? "wet" : "lit", radio: !wild && !rain,
    light: c === 4 && !st.lit, damp: !rain && !wild && (ctx.wet || 0) >= 2,
    sand: !snow, wetSand: rain || f === "storm" || (ctx.wet || 0) > 0,
    seaMs: wild ? 700 : wind === 2 ? 1000 : 1600, drift: wind === 2 ? 14 : 0,
    fog: f === "fog", snow, hot: band === "hot", huddle: band === "freezing",
    warm: snow || band === "freezing" ? "each" : band === "cold" ? "last" : null, few: snow || band === "freezing" || band === "cold",
    glow: f === "fog" ? 70 : 54, scale: band === "hot" ? 0.7 : 1,
    camped: !!st.camped, laid: !!st.laid, lit: !!st.lit, packed: !!st.packed,
  };
}
// The scene a sequence plays: the evening of the 23rd opens each window with
// the fire and then goes into the sea twice for each time at the fire; the
// 24th's morning packs up until the date has seen it packed.
function sequenceOf(P, seq) {
  if (P.opener === "fogata") return seq % 3 === 0 ? "fogata" : "plunge";
  if (P.opener === "home") return "home";
  return P.scene;
}
// How many times the bathers fall backwards: always odd, 7 and 3 in turn;
// 7 every time in the heat, 3 in the cold, in snow, on a phone and in the
// small hours and at first light of the 24th.
function fallsOf(P, scene, seq, narrow) {
  if (scene === "late" || scene === "last" || narrow || (P.few && !P.hot)) return 3;
  if (P.hot) return 7;
  return seq % 2 ? 7 : 3;
}
// Who bathes in each scene (the child always beside its mother).
function bathersOf(scene, narrow) {
  if (narrow) return ["mom", "kid"];
  return { plunge: ["dad", "mom", "kid", "friend", "friend2"], late: ["dad", "mom"], last: ["mom", "kid", "friend"] }[scene] || [];
}
// The camp as a scene starts: chairs (a frame each, -1 none), the cooler
// (shown or not), the radio, the fire's state; null: no camp at all.
function campStart(P, scene, seq) {
  const open = P.snow ? 2 : 1, out = (chairs, more) => ({ chairs, cooler: chairs >= 0, radio: false, fire: "none", ...more });
  if (scene === "shore") return P.day ? out(-1, { cooler: false, fire: "ash" }) : null;
  if (scene === "arrive") return P.wild || !P.camped ? out(-1, { cooler: false }) : out(open, { radio: P.radio, fire: P.laid ? (P.fire === "wet" ? "wet" : "laid") : "none" });
  if (scene === "home") return out(open, { radio: P.radio, fire: "ash" });
  if (scene === "last") return P.wild ? out(0, { fire: "ash" }) : out(open, { fire: "ash" });
  if (P.wild) return out(0, { fire: scene === "late" ? "ash" : "none" });
  if (scene === "late") return out(open, { radio: P.radio, fire: P.fire === "wet" ? "wet" : seq ? "dying" : "embers" });
  return out(open, { radio: P.radio, fire: P.fire === "wet" ? "wet" : scene === "fogata" && P.light ? "laid" : "flames" });
}

// ---- the camp: one decoration on the widest card (the fire in the middle,
// the chairs, the cooler and the radio round it), the sand under it
const CAMP_W = 216, CAMP_N = 160;
// where the things stand in the camp's box (px from its left): chairs to
// the left of the fire face right, the last one (wide) on its right faces left
function layout(w, spread) {
  const fc = w / 2;
  if (w < CAMP_W) return { fc, chairs: [{ x: fc - 30 - spread, d: 1 }, { x: fc - 52 - spread, d: 1 }], cooler: fc + 40 + spread, radio: null };
  return { fc, chairs: [{ x: fc - 36 - spread, d: 1 }, { x: fc - 60 - spread, d: 1 }, { x: fc + 36 + spread, d: -1 }], cooler: fc + 60 + spread, radio: fc + 82 + spread };
}
const spreadOf = (P) => (P.hot ? 14 : P.huddle ? -6 : 0);
function campHtml(S, box) {
  const D = box.data, L = layout(box.w, D.spread), h = box.h;
  let s = "";
  L.chairs.forEach((c, i) => { const f = D.chairs[i]; if (f != null && f >= 0) s += frameHtml(S.chair, f, c.x - S.chair.w / 2, h - S.chair.h, { flip: c.d < 0 }); });
  if (D.cooler) s += frameHtml(S.cooler, 0, L.cooler - S.cooler.w / 2, h - S.cooler.h);
  if (D.radio && L.radio != null) s += frameHtml(S.radio, 0, L.radio - S.radio.w / 2, h - S.radio.h, { cls: "nsj-radio" });
  return s;
}
// The camp's place on the screen now (null: none shown): the box, its
// layout, and viewport x of a place in it.
function campAt(M) {
  const b = propLive(M.camp) && firstBox(M.camp);
  if (!b) return null;
  const L = layout(b.w, b.data.spread);
  return { b, L, x: (px) => b.x + px, foot: b.y + b.h };
}
function setCamp(run, S, P, st, narrow) {
  const M = run.nsj;
  if (!st) { if (propLive(M.camp)) { propSet(run, M.camp, { chairs: [-1, -1, -1], cooler: false, radio: false }, false); emberSet(run, M.camp, "none", 1500); } return; }
  if (!propLive(M.camp)) {
    const cards = DECOR.forDecor(run.owner), pass = new Set(DECOR.forPass(run.owner).map((c) => c.el)), own = ownCard(run);
    // the widest cards (those people can walk on first); a narrow camp on a card under CAMP_W
    const fitting = (w) => { const f = cards.filter((c) => c.el !== own && c.width >= w + 12 && c.top < innerHeight * 0.85), p = f.filter((c) => pass.has(c.el)); return (p.length ? p : f).sort((a, b) => b.width - a.width).slice(0, 3); };
    let w = narrow ? CAMP_N : CAMP_W, widest = fitting(w);
    if (!widest.length && !narrow) widest = fitting((w = CAMP_N));
    const card = pickCard(widest, w + 12, { own, room: 64 }) || widest[0];
    if (!card) return;
    M.campEl = card.el;
    sandUp(run, S, P);
    M.camp = emberFire(run, card, {
      id: "camp", sprite: S.fire, frames: FIRE_STATES, lit: FIRE, state: st.fire, w, h: S.chair.h + 4, at: 0.5,
      glow: P.glow, glowMax: 70, glowAt: [S.fire.w / 2, S.fire.h * 0.55], smokeAt: [S.fire.w / 2, S.fire.h * 0.25], scale: P.scale,
      data: { chairs: [st.chairs, st.chairs, st.chairs], cooler: st.cooler, radio: st.radio, spread: spreadOf(P) },
      more: (box) => campHtml(S, box), grow: (box) => fadeIn(box, 1200), leave: fadeOut,
    });
    return;
  }
  sandUp(run, S, P);
  setDecor(M.sand, "wet", P.wetSand);
  propSet(run, M.camp, { chairs: [st.chairs, st.chairs, st.chairs], cooler: st.cooler, radio: st.radio, spread: spreadOf(P), glow: P.glow, scale: P.scale }, false);
  emberSet(run, M.camp, st.fire, 1500);
}
// The sand along the camp's card: added when missing, gone once snow lies.
function sandUp(run, S, P) {
  const M = run.nsj;
  M.sandOn = P.sand;
  if (!P.sand || propLive(M.sand, true) || !M.campEl) return;
  const el = M.campEl;
  M.sand = edgeStrip(run, "nsj-sand", {
    h: S.sand.h, inset: 6, sink: 3, data: { wet: P.wetSand }, sprite: () => S.sand, frames: (box) => (box.data.wet ? 1 : 0),
    pick: (cs) => cs.filter((k) => k.el === el), keep: () => run.nsj.sandOn && run.nsj.campEl === el,
  });
}
const campSet = (X, data) => propSet(X.run, X.M.camp, data);
const chairSet = (X, i, f) => { const d = propLive(X.M.camp); if (d) { const c = [...d.data.chairs]; c[i] = f; campSet(X, { chairs: c }); } };
const fireTo = (X, s, ms) => emberSet(X.run, X.M.camp, s, ms);

// The sea along the bottom of the screen, put up in a window's first
// sequence and kept; put up again when its tile or its pace changes.
function seaUp(run, ctx, S, P) {
  const M = run.nsj, key = `${ctx.phase === "night" || ctx.phase === "dusk" ? "night" : P.fog ? "fog" : "day"}:${P.seaMs}`;
  if (M.sea && M.seaKey === key) return M.sea;
  if (M.sea) M.sea.remove();
  M.seaKey = key;
  return (M.sea = seaOn(run, ctx, S, { ms: P.seaMs, cls: "nsj-sea" }));
}

// ---- the people on the cards
// the actors' names (data-sf-actor) of the people on the cards
const ACT = { dad: { name: "dad" }, mom: { name: "mom" }, abuela: { name: "abuela" }, friend: { name: "friend" }, friend2: { name: "friend2" }, kid: { name: "kid" } };
const FIT = { adult: { umbrella: [8, -12], mouth: [4, 10], glow: 80 }, kid: { umbrella: [6, -10], mouth: [4, 8], glow: 64 } };
function person(X, who, o = {}) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1, fit = who === "kid" ? FIT.kid : FIT.adult;
  const a = C.actor(S[who], ACT[who].name, {
    speed: (o.speed || 64) * k, cycle: 460 / k,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: fit.umbrella, strips: { snow: S[SNOW_OF[who]], shades: S[SHADES_OF(who)] }, glow: fit.glow, mouth: fit.mouth });
      if (!X.legs) el.style.zIndex = "1"; // along the bottom edge: the waves cover their feet
    },
  });
  a.who = who;
  a.F = who === "kid" ? KF : AF;
  return a;
}
const hold = (X, a, f, ms, d = a.d) => $(X.C.hold([[a, f, d]], ms, 360));
// The cast of a camp scene (a phone: the parents and the child).
const family = (X) => (X.narrow ? ["dad", "mom", "kid"] : ["dad", "mom", "abuela", "kid"]);
// Each person's place at the camp: a chair (seated, facing the fire), the
// sand by the fire (the child), the fire (a friend crouching), the cooler.
function placeOf(X, who) {
  const c = X.camp, L = c.L, ch = (i) => L.chairs[i] && { x: c.x(L.chairs[i].x + 3 * L.chairs[i].d), d: L.chairs[i].d, chair: i };
  if (who === "dad") return ch(0);
  if (who === "mom") return ch(1);
  if (who === "abuela") return ch(2) || { x: c.x(L.fc + 26), d: -1 };
  if (who === "kid") return X.narrow ? { x: c.x(L.fc + 22), d: -1 } : { x: c.x(L.fc - 20), d: 1 };
  if (who === "friend") return { x: c.x(L.fc + 17), d: -1 };
  return { x: c.x(L.cooler + 4), d: -1 };
}
// Somebody fades in at their place, seated if their chair is open.
async function sitIn(X, a, ms = 700) {
  const p = placeOf(X, a.who), seated = p.chair != null && X.M.camp.data.chairs[p.chair] > 0;
  await routeStepIn({ C: X.C, L: X.L }, a, onLeg(X.L, p.x), p.d, ms, X.L.y, a.who === "kid" ? KF.sit : seated ? AF.sit : AF.stand);
  a.seated = seated || a.who === "kid";
  return true;
}
// …and gets up and goes at the end of a sequence: a step and a hop down, fading.
async function getUp(X, list) {
  for (const a of list) { if (a.seated) X.C.pose(a, a.F.stand); }
  await Promise.all(list.map((a, i) => X.C.wait(i * 160).then((go) => go && routeStepOut({ C: X.C, L: X.L }, a, -a.d, 20))));
}
// Notes rising from the radio, drifting downwind in the wind.
function notes(X, n) {
  const c = campAt(X.M), d = X.M.camp;
  if (!c || !d.data.radio || c.L.radio == null || DECOR.state !== "shown") return;
  for (let i = 0; i < n; i++) rise(X.run, d.g, X.S.note, c.x(c.L.radio) + 2, c.foot - X.S.radio.h + 4, { frame: i % 2, dx: X.P.drift + (Math.random() - 0.5) * 10, up: 26, ms: 1900, delay: i * 650, clear: true });
}

// ---- the bathers: figures fixed to the screen, half sunk in the waves
// (their feet sea.H - 12 px above the screen's bottom, the child's sea.H -
// 6), behind the waves; placed with run.fx in vw and px, never run.move.
const SWIM = { lean: 250, back: 450, up: 500, rest: 300 };
function bather(X, who) {
  const sp = X.S[who], el = X.run.actor(sp, who === "kid" ? "kid-bather" : `${who}-bather`);
  el.dataset.sfFixed = "";
  el.style.zIndex = "1";
  return { el, sp, w: sp.w, h: sp.h, who, F: who === "kid" ? KF : AF, sink: who === "kid" ? 6 : 12, loop: null, d: 1 };
}
function frameOf(b, f, d = b.d) {
  if (b.loop) { b.loop.cancel(); b.loop = null; }
  b.d = d;
  b.el.fl.style.transform = d < 0 ? "scaleX(-1)" : "";
  b.el.querySelector("img.st").style.transform = `translateX(${-f * b.w}px)`;
}
const walkFrames = (X, b, d) => { frameOf(b, 0, d); b.loop = X.run.loop(b.el.querySelector("img.st"), b.w, 420, 4); };
// the child hand in hand with its mother, bobbing as it wades
const handFrames = (X, b, d) => { frameOf(b, KF.hand, d); b.loop = bob(X.run, { el: b.el }, [0, -2, 0], { duration: 420, iterations: Infinity }); };
// x: [u (0 … 1 of the screen's width), px]
const bAt = (X, b, u, px, dy = 0) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round(px - b.w / 2)}px),calc(100vh - ${Math.round(b.h + X.sea.H - b.sink - dy)}px))` });
async function bGo(X, b, kf, ms, easing = "linear") {
  if (X.run.dead) return false;
  const an = X.run.fx(b.el, kf, { duration: ms, easing, fill: "forwards" });
  try { await an.finished; } catch (e) { return false; }
  if (X.run.dead) return false;
  b.el.style.transform = kf[kf.length - 1].transform;
  an.cancel();
  return true;
}
// a fall's splash: a few pale drops and one ring widening on the water line, fading
function splash(X, x) {
  const { run, sea } = X, y = innerHeight - sea.H + 3;
  puff(run, x, y, { n: 5, spread: 16, colour: "#eef6f4", dy: -12, ms: 700, fixed: true });
  const r = document.createElement("div");
  r.className = "nsj-ring";
  r.dataset.sfFixed = "";
  r.style.cssText = "position:absolute;left:0;top:0;width:28px;height:6px;border:1px solid rgba(255,255,255,.8);border-radius:50%;z-index:3";
  run.stage.appendChild(r);
  const at = `translate(${Math.round(x - 14)}px,${Math.round(y - 3)}px)`;
  run.fx(r, [{ transform: `${at} scale(.3)`, opacity: 0.9 }, { transform: `${at} scale(2,1.5)`, opacity: 0 }], { duration: 1400, easing: "ease-out", fill: "forwards" }).finished.then(() => r.remove(), () => r.remove());
}
// Where the bathers stand: the middle third of the screen (the middle fifth
// in fog), those from the left in its left half and those from the right in
// its right half; the child beside its mother, on the shore's side.
function bathPlaces(list, fog) {
  const [u0, u1] = fog ? [0.4, 0.6] : [1 / 3, 2 / 3], mid = (u0 + u1) / 2, out = [];
  const adults = list.filter((w) => w !== "kid"), sides = adults.map((w, i) => (w === "mom" ? -1 : i % 2 ? 1 : -1));
  const left = adults.filter((w, i) => sides[i] < 0), right = adults.filter((w, i) => sides[i] > 0);
  const spot = (group, i, lo, hi) => lo + ((hi - lo) * (i + 0.5)) / group.length;
  left.forEach((w, i) => out.push({ who: w, side: -1, u: spot(left, i, u0 + 0.02, mid - 0.01), px: 0 }));
  right.forEach((w, i) => out.push({ who: w, side: 1, u: spot(right, i, mid + 0.01, u1 - 0.02), px: 0 }));
  if (list.includes("kid")) { const m = out.find((p) => p.who === "mom"); out.push({ who: "kid", side: m.side, u: m.u, px: m.side * 18 }); }
  return out;
}
// The plunge: they wade in from both sides, turn to face the shore they came
// from, fall backwards together `falls` times (lean, gone over with a
// splash, up with their arms in the air, a breath), cheer, drip and wade out.
// A scroll changes nothing (they are fixed to the screen).
async function bathe(X, list, falls) {
  const { run, P } = X;
  if (!X.sea || !list.length) return true;
  const places = bathPlaces(list, P.fog), B = places.map((p) => ({ ...p, b: bather(X, p.who) }));
  const off = (p) => (p.side < 0 ? [0, -p.b.w - 8 - (p.who === "kid" ? 0 : 20)] : [1, p.b.w + 8 + (p.who === "kid" ? 0 : 20)]);
  const ms = Math.min(4200, Math.max(1800, (innerWidth * 0.42 / 120) * 1000));
  try {
    for (const p of B) { const [u, px] = off(p); Object.assign(p.b.el.style, bAt(X, p.b, u, px)); }
    // in: the child hand in hand with its mother
    await Promise.all(B.map((p) => {
      const [u, px] = off(p), d = -p.side;
      if (p.who === "kid") handFrames(X, p.b, d); else walkFrames(X, p.b, d);
      return bGo(X, p.b, [bAt(X, p.b, u, px), bAt(X, p.b, p.u, p.px)], ms * (0.9 + Math.random() * 0.15), "ease-out");
    }));
    if (run.dead) return false;
    for (const p of B) frameOf(p.b, p.b.F.stand, p.side);
    if (!(await run.sleep(500))) return false;
    for (let i = 0; i < falls; i++) {
      for (const p of B) frameOf(p.b, p.b.F.lean, p.side);
      if (!(await run.sleep(SWIM.lean))) return false;
      for (const p of B) { frameOf(p.b, p.b.F.back, p.side); splash(X, p.u * innerWidth + p.px - p.side * 6); }
      if (!(await run.sleep(SWIM.back))) return false;
      for (const p of B) frameOf(p.b, p.b.F.up, p.side);
      if (!(await run.sleep(SWIM.up))) return false;
      const warm = P.warm === "each" || (P.warm === "last" && i === falls - 1);
      for (const p of B) frameOf(p.b, warm && p.who !== "kid" ? AF.warm : p.b.F.stand, p.side);
      if (!(await run.sleep(warm ? 700 : SWIM.rest))) return false;
    }
    // the cheer, and the drips
    for (const p of B) { frameOf(p.b, p.b.F.up, p.side); bob(run, { el: p.b.el }, [0, -3, 0], 420); }
    for (const p of B) puff(run, p.u * innerWidth + p.px, innerHeight - X.sea.H - p.b.h + p.b.sink + 14, { n: 3, spread: 10, colour: "#cfe8f0", dy: 8, ms: 700, fixed: true });
    if (!(await run.sleep(P.huddle ? 600 : 1000))) return false;
    // out the way they came, the child first, with its mother
    await Promise.all(B.map((p) => {
      const [u, px] = off(p);
      if (p.who === "kid") handFrames(X, p.b, p.side); else walkFrames(X, p.b, p.side);
      return bGo(X, p.b, [bAt(X, p.b, p.u, p.px), bAt(X, p.b, u, px)], ms * (p.who === "kid" ? 0.85 : 0.95) * (P.huddle ? 0.8 : 1), "ease-in");
    }));
    return !run.dead;
  } finally {
    for (const p of B) { if (p.b.loop) p.b.loop.cancel(); p.b.el.remove(); }
  }
}

// ---- the scenes
// X: { run, S, ctx, P, look, D, M, side, seq, narrow, sea } and, inside a
// castPass, C, legs, L (the leg on the camp's card) and camp (campAt).
const SCENES = {
  // the beach as it is: one walker over the cards, a look at the sea on the
  // widest card; on the 23rd's morning with a folded chair under the arm
  async shore(X) {
    return castPass(X.run, { side: X.side, stand: AF.stand }, async (C, legs) => {
      const Y = { ...X, C, legs }, a = person(Y, X.P.day ? "friend" : "friend2"), m = { a };
      if (X.P.day === 0 && X.P.cell === 2) { a.carry = AF.carry; wearFrame(a.el, X.S.chair, 12, 2, "prop", 0); }
      if (!legs) return C.stroll(a, X.side, 13000);
      let k = 0;
      legs.forEach((L, i) => { if (Math.abs(L.x1 - L.x0) > Math.abs(legs[k].x1 - legs[k].x0)) k = i; });
      const L = legs[k];
      let slipped = !X.look.slip;
      await $(walkRoute(C, legs, m, k, (L.x0 + L.x1) / 2, { slip: () => !slipped && (slipped = true) }));
      await hold(Y, a, a.carry ? AF.carry : AF.look, 1800, legDir(L));
      if (!a.carry) await hold(Y, a, AF.stand, 500, legDir(L));
      return walkOff(C, legs, m);
    });
  },
  // the afternoon of the 23rd: the family carries chairs, the cooler and the
  // radio to the widest card and sets them out; later they sit, the child
  // runs to the card's end and points at the sea, and the friends bring the
  // wood and lay it; in wild weather they come, look and go
  async arrive(X) {
    if (!X.camp) return stroll(X, family(X), true);
    if (X.P.wild || !X.P.camped) return setUp(X);
    return atCamp(X, async (Y, list) => {
      const kid = list.find((a) => a.who === "kid"), L = Y.L, end = onLeg(L, legDir(L) > 0 ? L.x1 : L.x0);
      const p = placeOf(Y, "kid");
      Y.C.pose(kid, KF.stand);
      await $(Y.C.walk(kid, L, end, 90));
      await hold(Y, kid, KF.point, 1600, legDir(L));
      await $(Y.C.walk(kid, L, onLeg(L, p.x), 90));
      await hold(Y, kid, KF.sit, 300, p.d);
      notes(Y, 3);
      if (!Y.P.laid && Y.P.fire !== "none") await layWood(Y);
      else await Y.C.wait(2600);
    });
  },
  // dusk of the 23rd and the opening of its evening: the camp round the
  // fire; at dusk a friend lights the laid wood (twice on damp wood after
  // rain), then they sit, notes rise and somebody looks at the sea
  async fogata(X) {
    if (!X.camp) return stroll(X, family(X), false);
    if (X.P.wild) return storm(X);
    return atCamp(X, async (Y, list) => {
      const lighter = list.find((a) => a.who === (Y.narrow ? "dad" : "friend")), f = placeOf(Y, "friend");
      if (Y.P.fire === "wet") {
        // rain: the wood will not catch; a wisp, a shrug
        await $(Y.C.walk(lighter, Y.L, onLeg(Y.L, f.x), 70));
        await hold(Y, lighter, AF.crouch, 1500, f.d);
        emberSmoke(Y.run, Y.M.camp, { n: 1, spread: 4 });
        await hold(Y, lighter, AF.stand, 700, f.d);
        bob(Y.run, lighter, [0, -2, 0], 400);
        await Y.C.wait(2500);
        return;
      }
      if (Y.P.light) {
        await $(Y.C.walk(lighter, Y.L, onLeg(Y.L, f.x), 70));
        if (Y.P.damp) for (let i = 0; i < 2; i++) {
          await hold(Y, lighter, AF.crouch, 1300, f.d);
          emberSmoke(Y.run, Y.M.camp, { n: 2, spread: 4 });
          if (i === 0) { await Y.C.wait(500); emberSmoke(Y.run, Y.M.camp, { n: 2, spread: 4 }); }
          await hold(Y, lighter, AF.stand, 600, f.d);
        }
        await hold(Y, lighter, AF.crouch, 900, f.d);
        fireTo(Y, "flames", 2000);
        diaryMark(Y.D, "lit");
        await hold(Y, lighter, AF.crouch, 1600, f.d);
        await hold(Y, lighter, Y.P.huddle ? AF.warm : AF.stand, 1200, f.d);
      } else {
        diaryMark(Y.D, "lit");
        notes(Y, 3);
        await Y.C.wait(1600);
      }
      // somebody stands and looks at the sea
      const dad = list.find((a) => a.who === "dad");
      await hold(Y, dad, AF.stand, 400);
      await hold(Y, dad, AF.look, 1800);
      if (Y.M.camp.data.chairs[0] > 0 && Math.abs(dad.x - placeOf(Y, "dad").x) < 4) await hold(Y, dad, AF.sit, 1200);
      notes(Y, 2);
      await Y.C.wait(1800);
    }, { friends: !X.narrow });
  },
  // the evening of the 23rd: all but the grandmother get up and go down to
  // the sea, wade in and fall backwards into it, 3 or 7 times
  async plunge(X) {
    if (!X.P.swim) return X.camp ? storm(X) : stroll(X, family(X), false);
    const falls = fallsOf(X.P, "plunge", X.seq, X.narrow), done = { v: false };
    const sea = X.run.sleep(X.camp ? 2600 : 600).then((go) => go && bathe(X, bathersOf("plunge", X.narrow), falls)).then((r) => { done.v = true; return r; });
    if (X.camp) {
      await atCamp(X, async (Y, list) => {
        const stay = list.find((a) => a.who === (Y.narrow ? "dad" : "abuela"));
        await Y.C.wait(900);
        // they get up and go down to the water (off the card)
        const go = list.filter((a) => a !== stay);
        for (const a of go) Y.C.pose(a, a.F.stand);
        await Y.C.wait(500);
        await Promise.all(go.map((a, i) => Y.C.wait(i * 220).then((ok) => ok && Y.C.exit(a, a.who === "mom" || a.who === "kid" ? -1 : 1)).then((ok) => { a.gone = true; return ok; })));
        while (!done.v && (await Y.C.wait(300)));
        if (Y.P.huddle) await hold(Y, stay, AF.warm, 600);
        return [stay];
      }, { friends: !X.narrow, notes: true });
    }
    await sea;
  },
  // the small hours of the 24th: the fire at its embers, the grandmother and
  // a friend sit by it; the parents still in the sea, three last falls
  async late(X) {
    if (!X.P.swim) return X.camp ? storm(X) : stroll(X, family(X), false);
    const done = { v: false }, sea = X.run.sleep(800).then((go) => go && bathe(X, bathersOf("late", X.narrow), 3)).then((r) => { done.v = true; return r; });
    if (X.camp) await atCamp(X, async (Y) => { while (!done.v && (await Y.C.wait(300))); }, { who: X.narrow ? ["dad"] : ["abuela", "friend"] });
    await sea;
  },
  // dawn of the 24th: the fire is ash; a parent and the child, hand in
  // hand, and a friend fall backwards three times at first light
  async last(X) {
    if (!X.P.swim) return X.camp ? storm(X) : stroll(X, family(X), false);
    const done = { v: false }, sea = X.run.sleep(800).then((go) => go && bathe(X, bathersOf("last", X.narrow), 3)).then((r) => { done.v = true; return r; });
    if (X.camp) await atCamp(X, async (Y) => { while (!done.v && (await Y.C.wait(300))); }, { who: ["dad"] });
    await sea;
  },
  // the morning of the 24th: the chairs folded, the radio and the cooler
  // carried home over the cards; the ash stays on the sand
  async home(X) {
    if (!X.camp) { diaryMark(X.D, "packed"); return stroll(X, family(X), true); }
    return packUp(X);
  },
};

// A scene at the camp (a castPass on a route that starts on the camp's
// card): the cast fades in at its places, plays `beat`, then gets up and
// goes. o.friends: the two friends too (one at the fire, one by the
// cooler); o.who: only these; beat may return those who leave last.
async function atCamp(X, beat, o = {}) {
  const legs = fromCamp(X);
  return castPass(X.run, { side: X.side, legs, stand: AF.stand }, async (C) => {
    const Y = { ...X, C, legs, L: campLeg(X, legs[0]) };
    Y.camp = campAt(X.M);
    if (!Y.camp) return;
    const who = o.who || [...family(Y), ...(o.friends ? ["friend", "friend2"] : [])];
    const list = who.map((w) => person(Y, w));
    await Promise.all(list.map((a, i) => C.wait(i * 120).then((go) => go && safe(sitIn(Y, a)))));
    if (o.notes) notes(Y, 2);
    const last = await beat(Y, list);
    const gone = list.filter((a) => !a.gone && (!last || !last.includes(a)));
    await getUp(Y, gone);
    if (last) await getUp(Y, last);
  });
}
// The route of a camp scene: from the camp's card on, else that card alone.
function fromCamp(X) {
  const card = DECOR.forPass(X.run.owner).find((c) => c.el === X.M.campEl);
  const legs = routeVia(X.run, { side: X.side, start: X.M.campEl, room: 56, max: 3 });
  return legs && legs[0].c.el === X.M.campEl ? legs : [cardLeg(card, X.side, 12)];
}
// the camp card's leg, as long as the card (12 px in), the route's way kept
function campLeg(X, L) {
  const c = L.c, d = legDir(L);
  return { ...L, x0: d > 0 ? c.l + 12 : c.r - 12, x1: d > 0 ? c.r - 12 : c.l + 12 };
}
// a friend brings the wood under the arm and lays it on the mound
async function layWood(Y) {
  const { C, L } = Y, f = placeOf(Y, "friend"), a = person(Y, "friend");
  const from = legDir(L) > 0 ? L.x1 : L.x0;
  a.carry = AF.carry;
  const wood = wearFrame(a.el, Y.S.wood, 14, 14, "prop", 0);
  await $(C.drop(a, L, from, -legDir(L)));
  await $(C.walk(a, L, onLeg(L, f.x)));
  a.carry = null;
  wood.remove();
  await hold(Y, a, AF.crouch, 900, f.d);
  fireTo(Y, Y.P.fire === "wet" ? "wet" : "laid", 900);
  diaryMark(Y.D, "laid");
  await hold(Y, a, AF.crouch, 700, f.d);
  await hold(Y, a, AF.stand, 900, f.d);
  return $(C.exit(a, legDir(L)));
}
// The family comes to the camp's card from the cards before it, each adult
// carrying a folded chair (the father the cooler, the radio on it); the
// chairs open one by one, the cooler and the radio go down, notes rise,
// and they sit. In wild weather they stand, look at the sea and go.
async function setUp(X) {
  const r = routeToCard(X.run, X.M.campEl, X.side, { room: 56, whole: true });
  if (!r) return stroll(X, family(X), true);
  const legs = r.legs, k = r.k;
  return castPass(X.run, { side: X.side, legs, stand: AF.stand }, async (C) => {
    const Y = { ...X, C, legs, L: campLeg(X, legs[k]) };
    Y.camp = campAt(X.M);
    if (!Y.camp) return;
    legs[k] = Y.L;
    const list = family(Y).map((w) => person(Y, w)), M = list.map((a) => ({ a }));
    for (const a of list) {
      if (a.who === "kid") continue;
      a.carry = AF.carry;
      a.prop = a.who === "dad" ? wearFrame(a.el, Y.S.cooler, 14, 16, "prop", 0) : wearFrame(a.el, Y.S.chair, 12, 2, "prop", 0);
    }
    // to their places one after the other
    const arrive = M.map((m, i) => C.wait(i * 650).then((go) => go && safe(async () => {
      const p = placeOf(Y, m.a.who) || placeOf(Y, "abuela");
      await $(walkRoute(C, legs, m, k, onLeg(Y.L, p.x)));
      C.pose(m.a, m.a.F.stand, p.d);
      return true;
    })));
    await Promise.all(arrive);
    if (Y.P.wild) {
      // the sea is too rough: they look, the child points, a shake of the head, and they go
      await $(C.hold(list.map((a) => [a, a.who === "kid" ? KF.point : a.carry ? AF.carry : AF.look, a.d]), 1600, 400));
      bob(Y.run, list[0], [0, 3, -3, 0], 600, "X");
      await C.wait(700);
    } else {
      let first = true;
      for (const a of list) {
        if (a.who === "kid") continue;
        const p = placeOf(Y, a.who);
        await hold(Y, a, AF.crouch, 500, p.d);
        if (a.prop) { a.prop.remove(); a.prop = null; }
        a.carry = null;
        if (a.who === "dad") campSet(Y, { cooler: true, radio: Y.P.radio && !Y.narrow });
        else chairSet(Y, p.chair, Y.P.snow ? 2 : 1);
        if (first) { diaryMark(Y.D, "camped"); first = false; }
        await hold(Y, a, AF.stand, 300, p.d);
      }
      // the father's chair last, the radio on
      const dad = list[0], p0 = placeOf(Y, "dad");
      chairSet(Y, 0, Y.P.snow ? 2 : 1);
      notes(Y, 3);
      for (const a of list) {
        const p = placeOf(Y, a.who);
        C.place(a, onLeg(Y.L, p.x), Y.L.y, p.d);
        C.pose(a, a.who === "kid" ? KF.sit : p.chair != null ? AF.sit : AF.stand, p.d);
        a.seated = true;
      }
      C.pose(dad, AF.sit, p0.d);
      await C.wait(3200);
      return getUp(Y, list);
    }
    // in wild weather they walk on with their things
    await Promise.all(M.map((m, i) => C.wait(i * 200).then((go) => go && walkOff(C, legs, m))));
  });
}
// Wild weather at the camp: the chairs lie folded, no fire, no radio; the
// family stands under umbrellas and looks at the sea, the child points, a
// parent shakes the head, and they pick up their things and hurry off.
async function storm(X) {
  return castPass(X.run, { side: X.side, legs: fromCamp(X), stand: AF.stand }, async (C, legs) => {
    const Y = { ...X, C, legs, L: campLeg(X, legs[0]) };
    Y.camp = campAt(X.M);
    if (!Y.camp) return;
    legs[0] = Y.L;
    const list = family(Y).map((w) => person(Y, w));
    await Promise.all(list.map((a, i) => C.wait(i * 120).then((go) => go && safe(routeStepIn({ C, L: Y.L }, a, onLeg(Y.L, placeOf(Y, a.who).x), placeOf(Y, a.who).d, 600)))));
    await $(C.hold(list.map((a) => [a, a.who === "kid" ? KF.point : AF.look, 1]), 1500, 400));
    bob(Y.run, list[1], [0, 3, -3, 0], 600, "X");
    await C.wait(600);
    let i = 0;
    for (const a of list) {
      if (a.who === "kid") continue;
      const p = placeOf(Y, a.who);
      await hold(Y, a, AF.crouch, 400, p.d);
      if (a.who === "dad") { campSet(Y, { cooler: false }); a.prop = wearFrame(a.el, Y.S.cooler, 14, 16, "prop", 0); }
      else { chairSet(Y, p.chair, -1); wearFrame(a.el, Y.S.chair, 12, 2, "prop", 0); }
      a.carry = AF.carry;
      i++;
    }
    campSet(Y, { chairs: [-1, -1, -1], cooler: false, radio: false });
    await Promise.all(list.map((a, k) => C.wait(k * 150).then((go) => go && walkOff(C, legs, { a, g: 0 }))));
  });
}
// Packing up on the 24th: each adult folds a chair, the radio goes in, the
// father lifts the cooler, and they walk off over the cards.
async function packUp(X) {
  return castPass(X.run, { side: X.side, legs: fromCamp(X), stand: AF.stand }, async (C, legs) => {
    const Y = { ...X, C, legs, L: campLeg(X, legs[0]) };
    Y.camp = campAt(X.M);
    if (!Y.camp) return;
    legs[0] = Y.L;
    const list = family(Y).map((w) => person(Y, w));
    await Promise.all(list.map((a, i) => C.wait(i * 120).then((go) => go && safe(sitIn(Y, a)))));
    await C.wait(900);
    for (const a of list) if (a.seated) C.pose(a, a.F.stand);
    await C.wait(400);
    for (const a of list) {
      if (a.who === "kid") continue;
      const p = placeOf(Y, a.who);
      if (p.chair != null) {
        await hold(Y, a, AF.crouch, 600, p.d);
        chairSet(Y, p.chair, 0);
        await hold(Y, a, AF.crouch, 500, p.d);
        chairSet(Y, p.chair, -1);
        wearFrame(a.el, Y.S.chair, 12, 2, "prop", 0);
        a.carry = AF.carry;
        await hold(Y, a, AF.carry, 300, p.d);
      }
    }
    // the radio away, the cooler up: the camp is packed
    const dad = list[0], c = placeOf(Y, "friend2");
    await $(C.walk(dad, Y.L, onLeg(Y.L, c.x - 14), dad.speed));
    await hold(Y, dad, AF.crouch, 700, 1);
    campSet(Y, { radio: false, cooler: false, chairs: [-1, -1, -1] });
    dad.el.querySelectorAll('[data-look="prop"]').forEach((e) => e.remove());
    wearFrame(dad.el, Y.S.cooler, 14, 16, "prop", 0);
    dad.carry = AF.carry;
    diaryMark(Y.D, "packed");
    await hold(Y, dad, AF.carry, 500, legDir(Y.L));
    await Promise.all(list.map((a, k) => C.wait(k * 300).then((go) => go && walkOff(C, legs, { a, g: 0 }))));
  });
}
// No camp on the cards (no card wide enough), or no cards: the family walks
// the cards (or the shallows at the bottom of the screen) with their things.
function stroll(X, who, laden) {
  return castPass(X.run, { side: X.side, stand: AF.stand }, async (C, legs) => {
    const Y = { ...X, C, legs }, list = who.map((w, i) => ({ i, a: person(Y, w) }));
    if (laden) for (const m of list) if (m.a.who !== "kid") { m.a.carry = AF.carry; wearFrame(m.a.el, Y.S.chair, 12, 2, "prop", 0); }
    if (!legs) { await Promise.all(list.map((m, i) => C.wait(i * 700).then((go) => go && C.stroll(m.a, X.side, 12000)))); return; }
    await groupPass(C, legs, list, { side: X.side, gap: 26, stand: AF.stand, slip: X.look.slip && { frame: AF.slip, who: (m) => m.i === 0, min: 90 } });
  });
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), M = run.nsj || (run.nsj = { seq: 0, side: -1 });
  const D = diaryOf(run, "nsjDate");
  const P = plan(ctx, D.st), seq = M.seq++, scene = sequenceOf(P, seq), look = LOOKS.of(ctx), narrow = innerWidth < 600;
  M.side = -M.side;
  const sea = seaUp(run, ctx, S, P);
  if (!(await run.settle(1500))) return;
  const st = campStart(P, scene, seq);
  setCamp(run, S, P, st, narrow);
  const pass = DECOR.forPass(run.owner), hasCamp = !!(st && propLive(M.camp) && pass.some((c) => c.el === M.campEl));
  const X = { run, S, ctx, P, look, D, M, side: M.side, seq, narrow: narrow || (hasCamp && firstBox(M.camp) && firstBox(M.camp).w < CAMP_W), sea, camp: hasCamp };
  await SCENES[scene](X);
  await run.sleep(1200);
}

defineSeason({
  id: "noche-de-san-juan-us",
  name: "Noche de San Juan",
  aka: ["Víspera de San Juan"],
  since: "0.3.2",
  cultures: ["usa"],
  region: "Puerto Rico",
  date: DATE.fixed(6, 23, 6, 24),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the father", select: '[data-sf-actor="dad"]' },
    decor: { name: "the camp", id: "camp", min: 1 },
  },
  internals: {
    ART, NSJ, sprites, PEOPLE, BASE, BUN, SKIRT, KID, AF, KF, CHAIR, COOLER, RADIO, NOTE, WOOD, FIRE, FIRE_STATES, WAVES, SAND, CAMP_W, CAMP_N,
    SCENE_OF, SCENES_PLAYED, SCENES, plan, sequenceOf, fallsOf, bathersOf, campStart, layout, bathPlaces, peopleFrames,
  },
});
} // end of the show's own code
}
