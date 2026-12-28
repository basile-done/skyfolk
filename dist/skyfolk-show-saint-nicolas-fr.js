// Skyfolk 0.3.4, show file "saint-nicolas-fr": built from src/seasons/saint-nicolas-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "saint-nicolas-fr";
export const helpers = ["props","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankCost, breath, breather, castPass, cell, defineSeason, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, heldArt, lampsLit, lazyArt, line, out, pen, pickCard, propLeg, propLive, puff, px, setDecor, settleIn, shadesAt, shadesOn, shown, snowTop, spotNeed, steadyGlowHtml, sway, wearFrame, windOf, zoneBox } = K;
{ // the show's own code
// saint-nicolas-fr: La Saint-Nicolas, 6 December (the eve, 5 Dec: a baker's window of gingerbread by day; at dusk a child sets shoes, a carrot, oats and a glass of milk by the door; in the night a grey donkey comes and eats the carrot, a bishop waiting behind it; the day: in the morning a gingerbread bishop and an orange lie where the carrot was and a baker sets out little brioche men; in the afternoon St Nicholas goes door to door with his donkey and gives a child a gingerbread; from dusk the shoes are back on their rack, with orange peel and hoof prints by the door)
//
// The donkey is the character of the nights; the bishop is seen by day, and
// at night only from the back. plan() picks the scene per part and phase
// (lead: bakery, set, donkey; day: donkey, found, brioche, visit, home).
// What the research records nothing for (the small hours of the 5th, the
// dawn of the 6th, the window on the 5th, the evening of the 6th) and
// everything the weather does is the show's own: snow (the donkey's hoof
// prints up to the things by the door, a cap on the carrot), rain (the shoes just inside, the
// donkey shakes itself), frost (ice on the milk, rime on the roof and the
// step), wind (he holds his mitre, the lamp swings).
// The donkey, and by day the bishop, come and go at walking pace, fading in
// and out at the card's end; at night the bishop, seen from the back, fades
// in and out where he stands. Nobody drops in or leaps off.

// ---- art
const SN_PAL = {
  ...PAL,
  P: "#6a47a0", Q: "#45296e", G: "#dcaa2c", N: "#9b9da6", M: "#63656f", W: "#ece7df", C: "#f57c14", D: "#c4590a",
  T: "#b0662c", E: "#7d4318", I: "#fff2dc", O: "#f7991c", Z: "#cfa264", X: "#8d6a3a", F: "#dccdb2", J: "#b7a284",
  R: "#8a4330", K: "#e6a84c", H: "#ffd97a", V: "#54739c", h: "#a9d8ff", q: "#f0dfa8", p: "#7f97b8",
  B: "#3fa9ec", L: "#6fa9dc", S: "#cfeaff",
};
const art = (w, h, draw) => { const g = grid(w, h), [P, H, V] = pen(g); draw(g, P, H, V); return out(g); };

// The donkey, 34 x 25, facing right: long ears, a white muzzle, a dark mane, two wicker baskets.
// Frames: walk 0-3, jump 4, stand 5, head down 6-7 (eating).
const LEGS = [[8, 11, 19, 22], [9, 10, 20, 21], [10, 9, 21, 20], [9, 10, 20, 21]];
function donkeyArt() {
  const mk = (pose) => art(34, 25, (g, P, H, V) => {
    const f = typeof pose === "number" ? pose : 1, down = pose === "eat" || pose === "chew";
    // tail
    V(5, 11, 15, "N"); P(6, 10, "N"); V(4, 16, 18, "M"); V(5, 16, 17, "M");
    // legs
    LEGS[pose === 4 ? 0 : f].forEach((x, i) => { const top = 17, c = i % 2 ? "M" : "N"; V(x, top, pose === 4 ? 21 : 23, c); V(x + 1, top, pose === 4 ? 21 : 23, c); H(x, x + 1, pose === 4 ? 22 : 24, "k"); });
    // body
    H(8, 21, 10, "N"); for (let y = 11; y <= 16; y++) H(6, 23, y, "N"); H(8, 21, 17, "N"); H(10, 19, 17, "W");
    // neck and head
    const head = (x, y) => {
      // ears, long and upright
      P(x - 1, y - 7, "M"); V(x, y - 6, y - 3, "N"); V(x + 1, y - 4, y - 1, "N"); V(x + 2, y - 2, y - 1, "M");
      P(x + 6, y - 7, "M"); V(x + 5, y - 6, y - 1, "N"); V(x + 6, y - 6, y - 4, "M"); V(x + 4, y - 3, y - 1, "N"); V(x + 5, y - 4, y - 2, "s");
      H(x, x + 5, y, "N"); H(x, x + 6, y + 1, "N"); H(x, x + 8, y + 2, "N"); H(x, x + 8, y + 3, "N"); H(x, x + 8, y + 4, "N"); H(x + 1, x + 7, y + 5, "N");
      H(x + 6, x + 8, y + 2, "W"); H(x + 5, x + 9, y + 3, "W"); H(x + 5, x + 9, y + 4, "W"); H(x + 6, x + 8, y + 5, "W");
      P(x + 3, y + 1, "n"); P(x + 4, y + 1, "k"); P(x + 8, y + 3, "k");
    };
    if (down) {
      for (let i = 0; i <= 6; i++) H(19 + Math.floor(i / 2) + (i > 3 ? 1 : 0), 24 + Math.floor(i / 2), 11 + i, "N");
      head(23, 17 - (pose === "chew" ? 1 : 0));
      for (let i = 0; i <= 5; i++) P(21 + i, 10 + i, "M");
    } else {
      for (let i = 0; i <= 5; i++) H(18 + i, 24 + Math.floor(i / 2), 11 - i, "N");
      head(23, 7);
      for (let i = 0; i <= 5; i++) P(18 + i, 10 - i, "M");
    }
    // the blanket and the two baskets
    H(9, 19, 10, "u"); H(10, 18, 9, "u");
    for (const x of [7, 16]) { H(x, x + 6, 10, "X"); for (let y = 11; y <= 15; y++) for (let i = 0; i < 7; i++) P(x + i, y, (i + y) % 2 ? "Z" : "X"); H(x + 1, x + 5, 16, "X"); }
    H(8, 12, 9, "q"); H(17, 21, 9, "q");
  });
  return [0, 1, 2, 3, 4, 5, "eat", "chew"].map((p) => mk(p === 5 ? 1 : p));
}
const DONKEY = { stand: 5, eat: 6, chew: 7 };

// St Nicholas, 22 x 34, facing right: a tall white mitre banded in gold, a long white beard, a violet cope with gold bands over a white alb, a gold crook behind him. Frames: walk 0-3, jump 4, stand 5, give 6 (the arm held out: the gingerbread is pinned in the hand, HELD). hand: the near hand on his mitre (wind).
function bishopArt(hand) {
  const mk = (pose) => art(22, 34, (g, P, H, V) => {
    const f = typeof pose === "number" ? pose : 1;
    for (let y = 16; y <= 31; y++) {
      const hw = 5 + Math.floor((y - 16) / 5);
      H(10 - hw, 10 + hw, y, "P"); P(10 - hw, y, "Q"); if (y >= 22) H(9, 13, y, "n"); P(8, y, "G"); P(14, y, "G"); if (y === 31) H(10 - hw, 10 + hw, y, "G");
    }
    H(5, 9, 15, "P"); H(12, 15, 15, "P");
    if (pose !== 4) [[7, 13], [8, 12], [9, 11], [8, 12]][f].forEach((x) => { P(x, 32, "k"); P(x + 1, 32, "k"); P(x, 33, "k"); P(x + 1, 33, "k"); P(x + 2, 33, "k"); });
    // mitre
    P(11, 0, "G"); H(10, 12, 1, "n"); H(9, 13, 2, "n"); H(9, 13, 3, "n"); H(8, 14, 4, "n"); H(8, 14, 5, "n"); H(8, 14, 6, "n"); V(11, 1, 6, "G"); H(8, 14, 7, "G"); V(8, 8, 12, "w"); V(7, 9, 13, "G");
    // face
    H(9, 13, 8, "s"); H(9, 14, 9, "s"); H(9, 14, 10, "s"); P(12, 9, "k"); P(14, 10, "s"); P(9, 8, "n"); V(9, 9, 11, "n"); H(11, 13, 8, "w");
    // the long beard
    H(10, 15, 11, "n"); H(9, 15, 12, "n"); H(9, 15, 13, "n"); H(9, 15, 14, "w"); H(9, 14, 15, "n"); H(10, 14, 16, "n"); H(10, 14, 17, "w"); H(11, 13, 18, "n"); H(11, 13, 19, "n"); P(12, 20, "n"); P(13, 11, "w");
    // the crook in the far hand
    V(2, 6, 33, "G"); V(2, 2, 5, "G"); H(2, 4, 1, "G"); H(3, 4, 0, "G"); P(5, 1, "G"); P(5, 2, "G"); P(5, 3, "G"); P(4, 4, "G");
    H(3, 5, 17, "P"); H(3, 5, 18, "P"); P(2, 19, "s"); P(3, 19, "s");
    // the near arm
    if (pose === "give") { V(14, 16, 18, "P"); H(14, 16, 18, "P"); H(14, 17, 19, "P"); H(15, 17, 20, "P"); H(17, 18, 21, "s"); }
    else if (hand) { for (let i = 0; i < 6; i++) { P(16, 16 - i, "P"); P(17, 16 - i, "P"); } H(15, 16, 10, "P"); H(15, 16, 6, "s"); P(15, 7, "s"); P(16, 8, "P"); P(16, 9, "P"); }
    else { V(15, 16, 21, "P"); V(16, 17, 21, "P"); P(15, 22, "s"); P(16, 22, "s"); }
  });
  return [0, 1, 2, 3, 4, 5, "give"].map((p) => mk(p === 5 ? 1 : p));
}
const BISHOP = { stand: 5, give: 6 };
// The same bishop from the back, for the night: the mitre with its two lappets, the cope with a gold band down the middle, the crook. Frames: 0 still; hand: on the mitre (wind).
function backArt(hand) {
  return [art(22, 34, (g, P, H, V) => {
    P(11, 0, "G"); H(10, 12, 1, "n"); H(9, 13, 2, "n"); H(9, 13, 3, "n"); H(8, 14, 4, "n"); H(8, 14, 5, "n"); H(8, 14, 6, "n"); V(11, 1, 6, "G"); H(8, 14, 7, "G");
    H(9, 13, 8, "w"); H(9, 13, 9, "w"); H(9, 13, 10, "w"); P(8, 10, "n"); P(14, 10, "n"); H(7, 15, 11, "G");
    for (let y = 12; y <= 31; y++) { const hw = Math.min(8, 5 + Math.floor((y - 12) / 4)); H(11 - hw, 11 + hw, y, "P"); P(11 - hw, y, "Q"); P(11 + hw, y, "Q"); }
    H(8, 14, 12, "P"); V(11, 12, 31, "G"); H(4, 18, 31, "G"); V(9, 11, 17, "n"); V(13, 11, 17, "n"); P(9, 18, "G"); P(13, 18, "G");
    H(8, 9, 32, "k"); H(13, 14, 32, "k"); H(8, 9, 33, "k"); H(13, 14, 33, "k");
    V(2, 6, 33, "G"); V(2, 2, 5, "G"); H(2, 4, 1, "G"); H(3, 4, 0, "G"); P(5, 1, "G"); P(5, 2, "G"); P(5, 3, "G"); P(4, 4, "G"); P(2, 20, "s"); P(3, 20, "s");
    if (hand) { for (let i = 0; i < 8; i++) { P(17 - Math.floor(i / 3), 14 - i, "P"); P(18 - Math.floor(i / 3), 14 - i, "P"); } H(15, 16, 6, "s"); P(15, 5, "s"); }
  })];
}

// The child, 14 x 19, facing right: a red cap, a green scarf, a blue coat. Frames: walk 0-3, jump 4, stand 5, crouch 6, both arms held out 7 (what it holds is pinned: HELD), walking so 8-9. umb: the near hand up on an umbrella's shaft (UMB_AT).
function kidArt(umb) {
  const mk = (pose) => art(14, 19, (g, P, H, V) => {
    const low = pose === "crouch", hold = pose === "hold" || pose === "hold0" || pose === "hold2";
    const f = typeof pose === "number" ? pose : pose === "hold0" ? 0 : pose === "hold2" ? 2 : 1, dy = low ? 3 : 0;
    H(5, 8, dy, "r"); H(4, 9, dy + 1, "r"); H(4, 9, dy + 2, "r"); H(9, 10, dy + 2, "d");
    H(5, 9, dy + 3, "s"); H(5, 9, dy + 4, "s"); P(8, dy + 4, "k"); H(5, 9, dy + 5, "s"); V(4, dy + 3, dy + 5, "a"); H(4, 9, dy + 6, "e"); P(4, dy + 7, "e"); P(3, dy + 8, "e");
    for (let y = dy + 7; y <= (low ? 15 : 13); y++) H(4, 9, y, "u");
    if (low) { H(3, 10, 16, "a"); H(3, 9, 17, "a"); H(8, 10, 18, "k"); H(3, 5, 18, "k"); }
    else {
      const x2 = pose === 4 ? [3, 9] : [[3, 9], [5, 8], [4, 8], [5, 7]][f];
      for (const x of x2) { V(x, 14, pose === 4 ? 15 : 17, "a"); V(x + 1, 14, pose === 4 ? 15 : 17, "a"); H(x, x + 2, pose === 4 ? 16 : 18, "k"); }
    }
    if (umb) { H(8, 9, dy + 9, "v"); H(9, 10, dy + 10, "v"); H(10, 12, dy + 12, "s"); H(10, 12, dy + 11, "s"); }
    else if (low) { P(10, 12, "u"); P(11, 13, "u"); P(12, 14, "s"); }
    else if (hold) { H(8, 10, 9, "v"); H(9, 10, 10, "v"); H(11, 12, 10, "s"); }
    else { V(9, 8, 11, "v"); P(9, 12, "s"); }
  });
  return [0, 1, 2, 3, 4, 5, "crouch", "hold", "hold0", "hold2"].map((p) => mk(p === 5 ? 1 : p));
}
const KID = { stand: 5, crouch: 6, hold: 7, carry: 8 };

// The things by the door. The house front, 22 x 32: frames door shut 0, open 1; + 2 with snow, + 4 with rime on the roof and the step. The lamp hangs from its bracket as a picture of its own (LAMP).
function houseArt() {
  const mk = (open, top) => art(22, 32, (g, P, H, V) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 22; x++) P(x, y, top === 1 && y < 2 ? "n" : top === 2 && (y ? x % 3 === 1 && y < 2 : x % 5 !== 3) ? "S" : (x + y * 2) % 4 ? "M" : "k");
    for (let y = 4; y < 30; y++) H(1, 20, y, "F");
    for (let y = 9; y < 30; y += 5) H(19, 20, y, "J");
    for (let y = 7; y < 30; y++) H(1, 17, y, "J");
    for (let y = 9; y < 30; y++) H(2, 16, y, open ? "H" : "R");
    if (open) { V(2, 9, 29, "R"); V(3, 9, 29, "R"); H(4, 16, 29, "X"); }
    else { for (const x of [6, 10, 13]) V(x, 10, 29, "a"); P(14, 20, "G"); P(15, 20, "G"); H(2, 16, 9, "a"); }
    H(17, 20, 10, "k"); P(17, 9, "k"); P(17, 11, "k");
    H(0, 21, 30, top === 1 ? "n" : "J"); if (top === 2) for (let x = 0; x < 22; x++) if (x % 4 !== 2) P(x, 30, "S"); H(0, 21, 31, "M");
  });
  return [0, 1, 2].flatMap((top) => [0, 1].map((open) => mk(open, top)));
}
const houseFrame = (open, w) => (open ? 1 : 0) + (w.snow ? 2 : w.ice ? 4 : 0);
// The lamp, 3 x 7, hung by its top: frames out, lit.
const LAMP = ["V", "y"].map((c) => art(3, 7, (g, P, H) => { P(1, 0, "k"); H(0, 2, 1, "k"); for (let y = 2; y <= 5; y++) H(0, 2, y, c); H(0, 2, 6, "k"); }));
// A pair of shoes, 17 x 7: two brown ankle shoes, toes to the right.
const SHOES = art(17, 7, (g, P, H, V) => { for (const x of [0, 9]) { H(x, x + 3, 0, "E"); H(x, x + 3, 1, "b"); H(x, x + 3, 2, "b"); P(x + 2, 1, "I"); H(x, x + 5, 3, "b"); H(x, x + 7, 4, "b"); H(x, x + 7, 5, "b"); P(x + 6, 4, "l"); H(x, x + 7, 6, "k"); } });
// The same pair held together in the hands, 12 x 8.
const PAIR = art(12, 8, (g, P, H) => { for (const [x, y] of [[4, 0], [0, 1]]) { H(x, x + 3, y, "E"); H(x, x + 3, y + 1, "b"); H(x, x + 3, y + 2, "b"); P(x + 2, y + 1, "I"); H(x, x + 5, y + 3, "b"); H(x, x + 7, y + 4, "b"); H(x, x + 7, y + 5, "b"); P(x + 6, y + 4, "l"); H(x, x + 7, y + 6, "k"); if (!x) for (let i = 0; i < 4; i++) if (i < 3) P(4, y + i, "o"); } });
// The carrot, 14 x 7, its leaves at the right: frames plain, with a cap of snow.
const carrot = (snow) => art(14, 7, (g, P, H) => {
  H(3, 8, 1, "C"); H(1, 10, 2, "C"); H(0, 10, 3, "C"); H(1, 10, 4, "C"); H(4, 9, 5, "D"); P(4, 3, "D"); P(7, 2, "D"); P(8, 4, "D");
  H(11, 13, 3, "e"); P(11, 2, "e"); P(12, 1, "e"); P(13, 0, "e"); P(11, 4, "e"); P(12, 5, "e"); P(13, 5, "e"); P(13, 2, "e");
  if (snow) { H(3, 8, 0, "n"); H(2, 9, 1, "n"); H(3, 7, 2, "n"); P(2, 2, "g"); }
});
// A blue bowl, 11 x 7: frames heaped with oats, empty.
const bowl = (full) => art(11, 7, (g, P, H) => {
  if (full) { H(3, 7, 0, "q"); H(2, 8, 1, "q"); H(1, 9, 2, "q"); P(3, 1, "l"); P(6, 2, "l"); P(5, 0, "l"); } else H(1, 9, 2, "u");
  H(0, 10, 3, "g"); H(0, 10, 4, "v"); H(1, 9, 5, "v"); H(3, 7, 6, "u");
});
// A glass of milk, 7 x 10, a tumbler narrower at its foot: frames plain, with a lid of clear blue ice (a glint, frost on the glass).
const milk = (ice) => art(7, 10, (g, P, H, V) => {
  V(0, 0, 4, "L"); V(6, 0, 4, "L"); V(1, 5, 9, "L"); V(5, 5, 9, "L"); H(1, 5, 9, "L"); H(1, 5, 0, "S"); H(1, 5, 1, "S");
  for (let y = 2; y <= 8; y++) { H(y < 5 ? 1 : 2, y < 5 ? 5 : 4, y, "n"); P(y < 5 ? 5 : 4, y, "F"); }
  if (ice) { H(1, 5, 0, "B"); H(0, 6, 1, "B"); H(1, 5, 2, "B"); H(1, 5, 3, "h"); P(2, 0, "n"); P(1, 1, "n"); P(4, 2, "S"); P(0, 4, "S"); P(1, 6, "S"); P(6, 3, "S"); }
});
// The gingerbread bishop, 12 x 14, flat: a pointed mitre with an iced cross band, dark eyes, a white beard, an iced crook on his left, a wide hem. The one picture lies by the door and is held in the bishop's hand and the child's.
const GINGER = [
  "......I.....",
  ".....III....",
  "....IITII...",
  "II.IIITIII..",
  "I.IEEEEEEE..",
  "I..ETkTkTE..",
  "I..ETTTTTE..",
  "I.ETIIIIITE.",
  "IIETIIIIITE.",
  "IETTTIIITTTE",
  "IETITTITTITE",
  "IETITTrTTITE",
  "IETITTTTTITE",
  "IEIIIIIIIIIE",
];
// The orange, 8 x 9.
const ORANGE = art(8, 9, (g, P, H) => { P(3, 0, "a"); H(4, 5, 0, "e"); P(4, 1, "e"); H(2, 5, 1, "O"); H(1, 6, 2, "O"); H(0, 7, 3, "O"); H(0, 7, 4, "O"); H(0, 7, 5, "O"); H(0, 7, 6, "O"); H(1, 6, 7, "D"); H(2, 5, 8, "D"); P(4, 1, "e"); P(2, 3, "I"); P(3, 3, "I"); P(2, 4, "I"); });
// One long curl of orange peel, its pale inside showing where it turns, 13 x 7.
const PEEL = [
  "...OOOOO.....",
  "..OIIIIIO....",
  ".OI...OOIO...",
  ".OI..OIDIO...",
  ".ODI..IIDO.OO",
  "..ODDDDDOIIOD",
  "....DDD.DDDD.",
];
// The shoe rack, 19 x 16: two shelves with the shoes put back.
const RACK = art(19, 16, (g, P, H, V) => {
  V(0, 0, 15, "X"); V(18, 0, 15, "X"); H(0, 18, 7, "Z"); H(0, 18, 14, "Z");
  for (const [x, y, c, s] of [[2, 3, "b", "E"], [11, 3, "r", "d"], [2, 10, "r", "d"], [11, 10, "b", "E"]]) { H(x, x + 2, y, s); H(x, x + 2, y + 1, c); H(x, x + 4, y + 2, c); H(x, x + 5, y + 3, c); P(x + 4, y + 2, "l"); }
});
// A hoof print, 6 x 4, its toe to the left (to the door, where that is on the left): a filled round hoof, notched at the heel, its rim darker; frames on bare ground, in snow.
const hoof = (c, k) => art(6, 4, (g, P, H) => { H(1, 5, 0, c); H(0, 4, 1, c); H(0, 4, 2, c); H(1, 5, 3, c); P(0, 1, k); P(0, 2, k); H(1, 2, 0, k); H(1, 2, 3, k); });
const HOOF = [hoof("b", "a"), hoof("p", "V")];

// The baker's window, 49 x 36: an awning, a lit shop, a shelf. Its frames: how much gingerbread stands on the shelf (0-3), + 4 with snow. The baker (BAKER) stands in it, the counter with the brioche men (COUNTER, 0-3 of them) in front of him.
const SLOT = (i) => 5 + 10 * i; // the art x of the place of the i-th thing set out
const BAKER_AT = (i) => SLOT(i) + 8; // where the baker stands to reach it
// a little gingerbread bishop, 7 x 11, and a little brioche man, 7 x 8, outlined
const GB = ["...I...", "..ITI..", ".TTITT.", ".IIIII.", ".TkTkT.", ".IIIII.", "TTIIITT", "TTTITTT", "TTTITTT", "TTTTTTT", "IIIIIII"];
const BR = ["..KKK..", "..kKk..", "..KKK..", "KKKKKKK", "..KKK..", "..KKK..", ".KK.KK.", ".KK.KK."];
const bake = (g, P, rows, x, y, edge) => rows.forEach((r, j) => [...r].forEach((c, i) => {
  if (c === ".") return;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if ((rows[j + dy] || "")[i + dx] === "." || !(rows[j + dy] || "")[i + dx]) P(x + i + dx, y + j + dy, edge);
  P(x + i, y + j, c);
}));
function shopArt() {
  const mk = (n, snow) => art(49, 36, (g, P, H, V) => {
    for (let y = 0; y < 36; y++) H(1, 47, y, "R");
    for (let x = 0; x < 49; x++) { const c = Math.floor(x / 4) % 2 ? "n" : "r"; V(x, 1, 5, c); if (x % 4 === 1 || x % 4 === 2) P(x, 6, c); }
    H(0, 48, 0, snow ? "n" : "d"); if (snow) H(0, 48, 1, "n");
    for (let y = 8; y < 29; y++) H(3, 45, y, "H");
    H(3, 45, 20, "X"); H(3, 45, 21, "Z");
    for (let i = 0; i < n; i++) bake(g, P, GB, SLOT(i), 9, "E");
    for (const x of [2, 3, 45, 46]) V(x, 8, 28, "a");
  });
  return [0, 1].flatMap((snow) => [0, 1, 2, 3].map((n) => mk(n, snow)));
}
// on the morning of the 6th the eve's three gingerbreads are still on the shelf
const shopFrame = (n, brioche, snow) => (brioche ? 3 : n) + (snow ? 4 : 0);
const counterArt = () => [0, 1, 2, 3].map((n) => art(49, 16, (g, P, H, V) => {
  H(2, 46, 8, "Z"); H(2, 46, 9, "X"); for (let y = 10; y < 15; y++) H(3, 45, y, "b"); for (const x of [13, 24, 35]) V(x, 10, 14, "a"); H(2, 46, 15, "a");
  for (let i = 0; i < n; i++) bake(g, P, BR, SLOT(i), 0, "D");
}));
// The baker, 13 x 20, facing us, his legs behind the counter. Frames: arms down 0, a hand on the shelf at his right (our left) 1, on the counter there 2, a gingerbread before him 3, a brioche man 4.
const bakerArt = () => [0, 1, 2, 3, 4].map((f) => art(13, 20, (g, P, H, V) => {
  H(4, 9, 0, "n"); H(3, 10, 1, "n"); H(3, 10, 2, "n"); H(4, 9, 3, "n"); H(4, 9, 4, "s"); H(4, 9, 5, "s"); P(5, 5, "k"); P(8, 5, "k"); H(4, 9, 6, "s"); H(5, 8, 7, "a");
  for (let y = 8; y < 20; y++) { H(2, 11, y, "v"); H(4, 9, y, "n"); }
  if (f < 3) V(12, 10, 15, "v");
  if (f === 0) { V(1, 9, 14, "v"); P(1, 15, "s"); }
  if (f === 1) { H(1, 2, 8, "v"); H(1, 2, 9, "v"); P(0, 8, "s"); P(0, 9, "s"); }
  if (f === 2) { V(1, 9, 13, "v"); P(0, 14, "v"); P(0, 15, "s"); P(0, 16, "s"); }
  if (f > 2) { V(1, 9, 13, "v"); V(12, 9, 13, "v"); bake(g, P, f === 3 ? GB : BR, 3, f === 3 ? 8 : 9, f === 3 ? "E" : "D"); H(1, 2, 14, "s"); H(10, 11, 14, "s"); }
}));
const BAKER = { stand: 0, shelf: 1, counter: 2, ginger: 3, brioche: 4 };

const kidFrames = kidArt(false);
const ART = {
  donkey: { frames: donkeyArt(), pal: SN_PAL },
  donkeySnow: { frames: snowTop(donkeyArt(), { rel: true, maxRow: 9 }), pal: SN_PAL, ring: false },
  bishop: { frames: bishopArt(false), pal: SN_PAL }, bishopWind: { frames: bishopArt(true), pal: SN_PAL },
  bishopSnow: { frames: snowTop(bishopArt(false), { rel: true, skip: "G" }), pal: SN_PAL, ring: false },
  back: { frames: backArt(false), pal: SN_PAL }, backWind: { frames: backArt(true), pal: SN_PAL },
  backSnow: { frames: snowTop(backArt(false), { rel: true, skip: "G" }), pal: SN_PAL, ring: false },
  kid: { frames: kidFrames, pal: SN_PAL }, kidUmb: { frames: kidArt(true), pal: SN_PAL },
  kidSnow: { frames: snowTop(kidFrames, { rel: true }), pal: SN_PAL, ring: false },
  kidShades: { frames: shadesOn(kidFrames, shadesAt([], true)), pal: SN_PAL, ring: false },
  house: { frames: houseArt(), pal: SN_PAL }, lamp: { frames: LAMP, pal: SN_PAL },
  shoes: { frames: [SHOES], pal: SN_PAL }, pair: { frames: [PAIR], pal: SN_PAL },
  carrot: { frames: [carrot(false), carrot(true)], pal: SN_PAL },
  bowl: { frames: [bowl(true), bowl(false)], pal: SN_PAL },
  milk: { frames: [milk(false), milk(true)], pal: SN_PAL },
  ginger: { frames: [GINGER], pal: SN_PAL },
  orange: { frames: [ORANGE], pal: SN_PAL },
  peel: { frames: [PEEL], pal: SN_PAL },
  rack: { frames: [RACK], pal: SN_PAL },
  hoof: { frames: HOOF, pal: SN_PAL, ring: false },
  shop: { frames: shopArt(), pal: SN_PAL }, baker: { frames: bakerArt(), pal: SN_PAL }, counter: { frames: counterArt(), pal: SN_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
const SCENES = ["bakery", "set", "donkey", "found", "brioche", "visit", "home"];
// cell: 0 small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night
const TABLE = {
  lead: ["bakery", "bakery", "bakery", "bakery", "set", "donkey"],
  day: ["donkey", "found", "brioche", "visit", "home", "home"],
};
function plan(ctx) {
  const scene = TABLE[ctx.part === "lead" ? "lead" : "day"][cell(ctx)];
  const w = weatherOf(ctx);
  // in the morning the child's find plays first, the baker's brioche after it
  return { scene, opener: scene === "brioche" ? "found" : null, lit: lampsLit(ctx), ...w };
}
function weatherOf(ctx) {
  const f = ctx.family;
  return { rain: f === "rain" || f === "storm", snow: f === "snow", ice: ctx.band === "freezing", wind: windOf(ctx) >= 2, storm: f === "storm" };
}

// Where things stand in the door's box (art px from its left edge, the door on the left): [x, width]. 154 px on screen: a tile card holds it. "door" is the doorway.
const BOX = { w: 77, h: 34 };
const SPOT = { house: [0, 22], door: [2, 15], rack: [24, 19], milk: [25, 7], shoes: [35, 17], oats: [52, 11], carrot: [63, 14], ginger: [60, 12], orange: [69, 8], peel: [48, 13] };
const INSIDE = [1, 17]; // the shoes in rain: just inside the door, on the sill
const REACH = 8; // px from the middle of a child to the near edge of what it holds (HELD.kid)
// The one place of a thing by the door, for the drawing and for the child at it: x, w (art px in the box), up (px above the foot line), face (1: a child at it faces away from the house, -1: towards it), stand (px in the box: where the child's middle is, the thing at its hands).
function place(name, w) {
  const inside = name === "shoes" && w.rain, [x, wd] = inside ? INSIDE : SPOT[name];
  return { x, w: wd, up: inside ? 4 : 0, face: inside ? -1 : 1, stand: inside ? (x + wd + 1) * 2 + REACH : (x - 1) * 2 - REACH };
}
// What lies by the door in a scene (names of SPOT), in drawing order.
const ITEMS = {
  donkey: ["milk", "shoes", "oats", "carrot"],
  set: [], // laid one by one
  found: ["shoes", "ginger", "oats", "orange"], // the gingerbread and the orange where the carrot was
  visit: [],
  home: ["rack", "peel"],
};
const shoesIn = (d, w) => w.rain && d.items.includes("shoes");

// ---- the door (two decorations on one card): the house front with its lamp, tall, which the core slides to where the card above is empty, and beside it the low things. The door's data: { open, items: [names], full: the oats, fresh: just carried out (no snow or ice on them yet) }
const HOUSE_W = SPOT.house[1] * 2; // px
const WIDE = 2 * BOX.w * 2 - HOUSE_W + 12; // px: a card where the things fit beside the house wherever it stands
const ROOM = 250; // px from the house's closed edge that the longest scene (the donkey, the bishop behind it) needs
// Which way the things and the figures are from the house, the side with more room, and the page x of its closed edge.
function sideOf(box) {
  const c = box.card, side = c.r - (box.x + box.w) >= box.x - c.l ? 1 : -1;
  return { side, edge: side > 0 ? box.x : box.x + box.w };
}
const put = (box, side, sp, f, x, up, name, attrs = "") => {
  const wd = sp.w / 2 - 2;
  return frameHtml(sp, f, (side < 0 ? box.w / 2 - x - wd : x) * 2 - 2, BOX.h * 2 - sp.h - up, { flip: side < 0, attrs: `data-sn="${name}"${attrs}` });
};
function houseHtml(box) {
  const S = sprites(), d = box.data, w = weatherOf(box.ctx), lit = lampsLit(box.ctx) ? 1 : 0, { side } = sideOf(box);
  const open = d.open || shoesIn(d, w);
  let html = put(box, side, S.house, houseFrame(open, w), 0, 0, "house", ` data-open="${open ? 1 : 0}"`) + put(box, side, S.lamp, lit, 18, S.house.h - 22 - S.lamp.h, "lamp", ` data-lit="${lit}"`);
  if (lit) html += steadyGlowHtml(36, (side < 0 ? box.w - 40 : 38) + 1, BOX.h * 2 - S.house.h + 30, { opacity: 0.6 });
  return html;
}
function thingsHtml(box, d, side) {
  const S = sprites(), w = weatherOf(box.ctx), cold = !d.fresh;
  return d.items.map((name) => {
    const at = place(name, w), f = name === "oats" ? (d.full ? 0 : 1) : name === "carrot" ? (w.snow && cold ? 1 : 0) : name === "milk" ? (w.ice && cold ? 1 : 0) : 0;
    return put(box, side, S[name === "oats" ? "bowl" : name], f, at.x, at.up, name, name === "oats" ? ` data-full="${d.full ? 1 : 0}"` : name === "shoes" ? ` data-inside="${at.face < 0 ? 1 : 0}"` : name === "milk" ? ` data-ice="${f}"` : name === "carrot" ? ` data-snow="${f}"` : "");
  }).join("");
}
// How the house would stand on card c: from which end the core slides it, how wide the box it measures is (the house alone, on a card with little room the things too), what it would cover there and whether the scenes have room beside it.
function siteOn(d, c) {
  const wide = c.width >= WIDE, w = wide ? HOUSE_W : BOX.w * 2;
  const at = ["top-right", "top-left"].flatMap((zone) => {
    const z = zoneBox({ ...d, zone, w, follow: null }, c);
    return z ? [{ zone, w, cover: z.slid ? Math.round(z.slid.cost) : 0, room: Math.max(c.r - z.x, z.x + w - c.l) >= ROOM }] : [];
  });
  return at.find((k) => !k.cover && k.room) || at.find((k) => k.room) || at[0] || null;
}
// A change of what stands there between two sequences comes with a soft fade, never a cut.
const soften = (run, d) => { if (propLive(d) && d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.1, offset: 0 }], { duration: 500, easing: "ease-out" }); };
const redrawDoor = (run) => { for (const d of [run.snDoor, run.snThings]) if (propLive(d)) DECOR.redraw(d); };
function noDoor(run) { for (const k of ["snDoor", "snThings"]) { if (propLive(run[k])) DECOR.retire(run[k]); run[k] = undefined; } }
function door(run, data) {
  if (run.snShop && !run.snKeepShop) { DECOR.retire(run.snShop); run.snShop = undefined; }
  if (propLive(run.snDoor)) { Object.assign(run.snDoor.data, data); redrawDoor(run); soften(run, run.snDoor); soften(run, run.snThings); return run.snDoor; }
  noDoor(run);
  run.snDoor = run.decorate({
    id: "door", zone: "top-right", w: HOUSE_W, h: BOX.h * 2, inset: 6, sink: 2, reach: { l: 2, r: 2 }, data: { open: false, items: [], full: true, fresh: false, ...data },
    pick: (cards, d) => {
      let c = cards.find((k) => k.el === run.snCard);
      if (!c) {
        // where it covers nothing and the figures have room, else where they have room, else a card that holds it all
        const site = new Map(cards.filter((k) => k.width >= BOX.w * 2 + 12).map((k) => [k, siteOn(d, k)]));
        for (const ok of [(k) => k.room && !k.cover, (k) => k.room, () => true]) if (!c) c = pickCard(cards.filter((k) => site.get(k) && ok(site.get(k))), BOX.w * 2 + 12, { room: 72, tall: 64, spot: null, avoid: [run.snShopCard] });
        run.snZone = c ? site.get(c).zone : undefined;
      }
      run.snCard = c ? c.el : null;
      if (!c) return [];
      d.w = c.width >= WIDE ? HOUSE_W : BOX.w * 2;
      d.zone = run.snZone || "top-right";
      return [c];
    },
    draw: (box) => {
      box.el.innerHTML = houseHtml(box);
      const wind = windOf(box.ctx), lamp = box.el.querySelector('[data-sn="lamp"]');
      if (wind >= 2) sway(lamp, wind, { origin: "50% 0%" });
    },
    grow: (box) => settleIn(run, box),
    leave: fadeOut,
  });
  // the things: on the same foot line, from the house's closed edge out, placed by it
  const house = () => (propLive(run.snDoor) && firstBox(run.snDoor)) || null;
  run.snThings = run.decorate({
    id: "things", zone: "centre-top", slide: false, w: BOX.w * 2, h: BOX.h * 2, inset: 0, sink: 2, data: {},
    pick: (cards, d) => cards.filter((c) => {
      const D = house();
      if (!D || D.card.el !== c.el) return false;
      const { side, edge } = sideOf(D);
      d.at = ((side > 0 ? edge : edge - BOX.w * 2) + BOX.w - c.left) / c.width;
      return true;
    }),
    draw: (box) => { const D = house(); box.el.innerHTML = D ? thingsHtml(box, run.snDoor.data, sideOf(D).side) : ""; },
    grow: (box) => settleIn(run, box),
    leave: fadeOut,
  });
  return run.snDoor;
}
// The hoof prints, along the top edge of the door's card, two rows, the toes to the door, up to where the donkey stood at the bowl (never across the things): how far along they are (px from the house's closed edge).
const PRINT = { from: 128, step: 24, max: 24 };
const printsTo = (len) => { const list = []; for (let u = PRINT.from; u <= len && list.length < PRINT.max; u += PRINT.step) list.push([u, list.length % 2 ? 0 : 7]); return list; };
// Lay the trail (a decoration of its own, on the door's card): data.seen: only the prints farther from the door than this are there (0: all).
function trail(run, seen) {
  if (propLive(run.snTrail)) { setDecor(run.snTrail, "seen", seen); return; }
  run.snTrail = run.decorate({
    id: "trail", zone: "top", inset: 0, h: 16, sink: 15, data: { seen },
    pick: (cards) => cards.filter((k) => k.el === run.snCard),
    draw: (box) => {
      const D = propLive(run.snDoor) && firstBox(run.snDoor), S = sprites();
      if (!D || D.card.el !== box.card.el) { box.el.innerHTML = ""; return; }
      const { side, edge } = sideOf(D), x0 = edge - box.x, len = side > 0 ? box.w - x0 : x0, f = box.ctx.family === "snow" ? 1 : 0;
      box.el.innerHTML = printsTo(len - 18).filter(([u]) => u >= box.data.seen).map(([u, y]) => frameHtml(S.hoof, f, side > 0 ? x0 + u : x0 - u - S.hoof.w, y, { flip: side < 0, attrs: 'data-sn="print"' })).join("");
    },
    grow: (box) => { if (!box.data.seen) fadeIn(box); },
    leave: fadeOut,
  });
}
const noTrail = (run) => { if (propLive(run.snTrail)) DECOR.retire(run.snTrail); run.snTrail = undefined; };
// The door set out for a scene: the house's box, the leg of its card and the open side. null without a card.
async function atDoor(run, data) {
  const d = door(run, data);
  for (let t = 0; propLive(d) && !firstBox(d) && t < 1500; t += 100) if (!(await run.sleep(100))) return false;
  const on = propLive(d) && firstBox(d) ? propLeg(run, d, 66) : null;
  if (!on || !on.box) return null;
  const box = on.box, c = box.card, { side, edge } = sideOf(box);
  const inward = (x) => Math.min(c.r - 14, Math.max(c.l + 14, x));
  // the page x of u px from the house's closed edge (kept on the card), and back
  const px = (u) => inward(edge + side * u), along = (x) => (x - edge) * side;
  const mid = (name) => (SPOT[name][0] + SPOT[name][1] / 2) * 2;
  return { d, box, side, px, along, mid, home: px(mid("door")), leg: { ...on.leg, x0: c.l + 14, x1: c.r - 14 }, far: side > 0 ? c.r - 26 : c.l + 26 };
}
const lay = (run, data) => { const d = propLive(run.snDoor); if (d) { Object.assign(d.data, data); redrawDoor(run); } };
const without = (G, name) => G.d.data.items.filter((n) => n !== name);

// ---- the figures, dressed for the weather
const UMB_AT = [6, -12]; // the foot of the shaft on the child's raised hand
const CROUCH = 6; // px the hands are lower in a crouch
const kidSheet = (look) => sprites()[look.acc === "umbrella" ? "kidUmb" : "kid"];
function dressKid(run, a, look) { LOOKS.dress(run, a.el, look, { umbrella: UMB_AT, strips: { snow: sprites().kidSnow, shades: sprites().kidShades }, glow: 80, mouth: [6, 10], brow: [6, 8] }); }
// The child bent down (frame crouch) or up again, facing d, its umbrella with it.
function bend(C, kid, down, d, frame = KID.stand) {
  C.pose(kid, down ? KID.crouch : frame, d);
  const u = kid.el.querySelector('[data-look="umbrella"]');
  if (u) u.style.top = `${UMB_AT[1] + (down ? CROUCH : 0)}px`;
}
// What a figure holds (as it comes from the house: no snow or ice on it yet) is a picture pinned in front of it: [x, y] px in its box. kid: x of anything it holds, and how high the foot of each thing is held; bishop: the gingerbread in his outstretched hand.
const HELD = { kid: { x: 24, foot: { shoes: 34, milk: 38, oats: 34, carrot: 34, ginger: 36 } }, bishop: { x: 38, y: 28 } };
const heldArt = (name) => sprites()[name === "shoes" ? "pair" : name === "oats" ? "bowl" : name];
function pin(a, name) {
  const sp = heldArt(name), bishop = a.sp.h > 60;
  const el = wearFrame(a.el, sp, bishop ? HELD.bishop.x : HELD.kid.x, bishop ? HELD.bishop.y : HELD.kid.foot[name] - sp.h, "prop", 0);
  el.dataset.held = name;
  if (!bishop) a.carry = KID.carry;
  return el;
}
const unpin = (a) => { a.el.querySelectorAll('[data-look="prop"]').forEach((e) => e.remove()); a.carry = 0; };
// The held thing down to the ground (up px above the foot line), or up from it.
const liftOf = (kid, name) => kid.h - HELD.kid.foot[name];
const lower = (C, kid, el, name, up, back) => { const t = [{ transform: "translateY(0px)" }, { transform: `translateY(${liftOf(kid, name) - up}px)` }]; return C.move(el, back ? t.reverse() : t, 420, "ease-in-out"); };
// The bishop takes no umbrella and no dark glasses: snow on his mitre and shoulders, his breath in the cold.
function dressBishop(run, a, look, sp) { if (look.acc === "snow") run.wear(a.el, sp, null, null, "snow"); if (look.breath) follow(run, a.el, breather(run, [8, 20], { every: 1500 }), 150); }
function dressDonkey(run, a, look) { if (look.acc === "snow") run.wear(a.el, sprites().donkeySnow, null, null, "snow"); if (look.breath) { const up = breather(run, [30, 16], { every: 1100 }), low = breather(run, [32, 42], { every: 1100 }); follow(run, a.el, (pos, el) => (a.low ? low : up)(pos, el), 150); } }
// A figure's dress goes on as it is made (C.actor's dress), so that what lies on the body steps with its frames.
const dressed = (run, look, snow) => (el, a) => { const who = el.dataset.sfActor; if (who === "kid") dressKid(run, a, look); else if (who === "donkey") dressDonkey(run, a, look); else dressBishop(run, a, look, snow); };
const speedOf = (look, v) => (look.hurry ? v * LOOKS.HURRY : v);

// ---- coming and going: at walking pace, feet on the card, never a drop or a leap
const FADE = 34; // px of its way over which a walker comes into view, or goes out of it
const seenAs = (C, a, o0, o1) => [{ ...C.at(a, a.x, a.y), opacity: o0 }, { ...C.at(a, a.x, a.y), opacity: o1 }];
// a comes into view at x0 on leg g and walks on to x1; fades in where it stands when the two are close.
async function comeIn(C, a, g, x0, x1, d) {
  C.place(a, x0, g.y, d);
  a.el.style.opacity = "0";
  const f = Math.min(FADE, Math.abs(x1 - x0)), xm = x0 + Math.sign(x1 - x0) * f;
  C.pose(a, f > 4 ? -1 : a.stand, d);
  a.x = xm;
  if (!(await C.move(a.el, [{ ...C.at(a, x0, a.y), opacity: 0 }, { ...C.at(a, xm, a.y), opacity: 1 }], Math.max(700, (f / a.speed) * 1000)))) return false;
  return Math.abs(x1 - xm) > 1 ? C.walk(a, g, x1) : (C.pose(a, a.stand, d), true);
}
// a walks to x1 and goes out of view over the last of the way.
async function goOut(C, a, g, x1, d) {
  const xm = x1 - d * FADE;
  if ((xm - a.x) * d > 1 && !(await C.walk(a, g, xm))) return false;
  const x0 = a.x;
  C.pose(a, Math.abs(x1 - x0) > 4 ? -1 : a.stand, d);
  a.x = x1;
  return C.move(a.el, [{ ...C.at(a, x0, a.y), opacity: 1 }, { ...C.at(a, x1, a.y), opacity: 0 }], Math.max(700, (Math.abs(x1 - x0) / a.speed) * 1000));
}
// a fades in, or away, where it stands.
const fadeAt = (C, a, x, y, d, f, ms) => { C.place(a, x, y, d); C.pose(a, f, d); return C.move(a.el, seenAs(C, a, 0, 1), ms); };
const fadeAway = (C, a, ms = 500) => C.move(a.el, seenAs(C, a, 1, 0), ms);
// How far apart the middles of the bishop and the donkey behind him are: the two pictures (48 and 72 px) and a clear gap.
const APART = 68;
// Between the bishop and the child as he gives, and how far down the gingerbread goes from his hand to the child's: it changes hands where it is.
const GIVE = 50, GIFT_DOWN = 6;

// Without a card with room: the figures walk the bottom edge, one clear of the other.
async function along(run, ctx, who) {
  const S = sprites(), look = LOOKS.of(ctx), wind = weatherOf(ctx).wind, side = (run.snSide = -(run.snSide || -1)), ms = 9000 / (look.hurry ? LOOKS.HURRY : 1);
  noTrail(run);
  return castPass(run, { side, legs: null }, async (C) => {
    const go = who.map((kind, i) => {
      const a = C.actor(kind === "kid" ? kidSheet(look) : kind === "bishop" && wind ? S.bishopWind : S[kind], kind, { dress: dressed(run, look, S.bishopSnow) });
      return C.wait((i * ms * (APART + 30)) / (innerWidth + 48)).then((ok) => ok && C.stroll(a, side, ms));
    });
    await Promise.all(go);
  });
}

// The donkey's shake in the rain: a quick shiver and a few drops.
async function shake(run, C, a) {
  const sq = a.el.querySelector(".sq") || a.el;
  puff(run, a.x, a.y - 30, { n: 8, spread: 30, colour: "#9ad0ff" });
  return C.move(sq, [0, -3, 3, -3, 3, -2, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), 700);
}

const SCENE = {};
// The eve's night (and the small hours of the 6th): the donkey comes, eats the carrot and then the oats and goes off again, never nearer the door than the bowl, clear of the shoes and the milk; the bishop waits a step behind, seen from the back.
const MUZZLE = 28; // px from the middle of the donkey to its lowered muzzle
SCENE.donkey = async (run, ctx, p) => {
  const G = await atDoor(run, { open: false, items: ITEMS.donkey, full: true, fresh: false });
  if (G === false) return;
  if (!G) return along(run, ctx, ["donkey"]);
  const S = sprites(), look = LOOKS.of(ctx), { side, leg } = G, dir = -side;
  noTrail(run);
  await castPass(run, { side, legs: [leg], stand: DONKEY.stand }, async (C) => {
    // made first: behind the donkey where a card is short
    const bishop = C.actor(p.wind ? S.backWind : S.back, "bishop", { dress: dressed(run, look, S.backSnow) });
    const donkey = C.actor(S.donkey, "donkey", { speed: speedOf(look, 55), cycle: 560, dress: dressed(run, look) });
    donkey.stand = DONKEY.stand;
    const atCarrot = G.px(G.mid("carrot") + MUZZLE), atOats = G.px(G.mid("oats") + MUZZLE);
    // in snow each print is there once the donkey has gone over it
    let near = 1e4;
    if (p.snow) { trail(run, near); follow(run, donkey.el, (pos) => { const u = Math.ceil((G.along(pos.x) + 12) / PRINT.step) * PRINT.step; if (donkey.x > -99 && shown(donkey.el) && u < near) trail(run, (near = u)); }, 120); }
    if (!(await comeIn(C, donkey, leg, G.far, atCarrot, dir))) return;
    if (p.rain && !(await shake(run, C, donkey))) return;
    const eat = (ms) => { donkey.low = true; return C.hold([[donkey, [DONKEY.eat, DONKEY.chew], dir]], ms, 300).then((ok) => { donkey.low = false; return ok; }); };
    if (!(await fadeAt(C, bishop, G.px(G.mid("carrot") + MUZZLE + APART), leg.y, dir, 0, 1200))) return;
    if (!(await eat(2000))) return;
    lay(run, { items: without(G, "carrot") });
    if (!(await eat(900)) || !(await C.walk(donkey, leg, atOats)) || !(await eat(2000))) return;
    lay(run, { full: false });
    if (p.snow) trail(run, (near = 0));
    if (!(await C.hold([[donkey, DONKEY.stand, dir]], 1800)) || !(await fadeAway(C, bishop, 1200))) return;
    await goOut(C, donkey, leg, G.far, side);
  });
};

// The eve at dusk: the child carries the shoes, the milk, the oats and the carrot out one after another and sets each by the door (in rain the shoes just inside it, turned to the house).
SCENE.set = async (run, ctx, p) => {
  const G = await atDoor(run, { open: false, items: [], full: true, fresh: true });
  if (G === false) return;
  if (!G) return along(run, ctx, ["kid"]);
  const look = LOOKS.of(ctx), { side, leg, home } = G;
  noTrail(run);
  await castPass(run, { side, legs: [leg], stand: KID.stand }, async (C) => {
    const kid = C.actor(kidSheet(look), "kid", { speed: speedOf(look, 56), dress: dressed(run, look) });
    lay(run, { open: true });
    for (const name of ["shoes", "milk", "oats", "carrot"]) {
      const at = place(name, p), d = at.face * side;
      if (name !== "shoes") { if (!(await C.walk(kid, leg, home)) || !(await C.hold([[kid, KID.stand, -side]], 350))) return; }
      const el = pin(kid, name);
      if (name === "shoes") { if (!(await fadeAt(C, kid, home, leg.y, side, KID.hold, 600))) return; }
      C.pose(kid, KID.hold, side);
      if (!(await C.wait(200)) || !(await C.walk(kid, leg, G.px(at.stand)))) return;
      bend(C, kid, true, d);
      if (!(await lower(C, kid, el, name, at.up))) return;
      unpin(kid);
      lay(run, { items: [...G.d.data.items, name] });
      if (!(await C.wait(450))) return;
      bend(C, kid, false, d);
    }
    if (!(await C.hold([[kid, KID.stand, -side]], 1500)) || !(await C.walk(kid, leg, home)) || !(await fadeAway(C, kid))) return;
    lay(run, { open: false });
    if (!(await C.wait(1200))) return;
    door(run, { fresh: false }); // snow on the carrot, ice on the milk, once they have stood there
    await C.wait(2500);
  });
};

// The 6th, dawn and morning: a gingerbread bishop and an orange where the carrot was, the bowl empty; the child finds them, lifts the gingerbread and carries it in.
SCENE.found = async (run, ctx, p) => {
  const G = await atDoor(run, { open: false, items: ITEMS.found, full: false });
  if (G === false) return;
  if (!G) return along(run, ctx, ["kid"]);
  const look = LOOKS.of(ctx), { side, leg, home } = G;
  if (p.snow) trail(run, 0); else noTrail(run);
  await castPass(run, { side, legs: [leg], stand: KID.stand }, async (C) => {
    const kid = C.actor(kidSheet(look), "kid", { speed: speedOf(look, 50), dress: dressed(run, look) });
    if (!(await C.wait(1200))) return;
    lay(run, { open: true });
    if (!(await fadeAt(C, kid, home, leg.y, side, KID.stand, 600)) || !(await C.wait(900))) return;
    if (!(await C.walk(kid, leg, G.px(place("ginger", p).stand)))) return;
    bend(C, kid, true, side);
    if (!(await C.wait(800))) return;
    lay(run, { items: without(G, "ginger") });
    const el = pin(kid, "ginger");
    el.style.transform = `translateY(${liftOf(kid, "ginger")}px)`;
    bend(C, kid, false, side, KID.hold);
    if (!(await lower(C, kid, el, "ginger", 0, true)) || !(await C.wait(3200))) return;
    if (!(await C.walk(kid, leg, home)) || !(await fadeAway(C, kid))) return;
    lay(run, { open: false });
    await C.wait(2000);
  });
};

// The 6th, afternoon: St Nicholas and his donkey come to the door; he gives the child a gingerbread and goes on his way.
SCENE.visit = async (run, ctx, p) => {
  const G = await atDoor(run, { open: false, items: [], full: true });
  if (G === false) return;
  if (!G) return along(run, ctx, ["bishop", "donkey"]);
  const S = sprites(), look = LOOKS.of(ctx), { side, leg } = G, dir = -side;
  if (p.snow) trail(run, 0); else noTrail(run); // the night's prints
  await castPass(run, { side, legs: [leg], stand: BISHOP.stand }, async (C) => {
    const kid = C.actor(kidSheet(look), "kid", { dress: dressed(run, look) });
    const o = { speed: speedOf(look, 42), cycle: 640, dress: dressed(run, look, S.bishopSnow) };
    const donkey = C.actor(S.donkey, "donkey", o);
    const bishop = C.actor(p.wind ? S.bishopWind : S.bishop, "bishop", o);
    bishop.stand = BISHOP.stand; donkey.stand = DONKEY.stand;
    // the gingerbread in his hand and in the child's are at the same place: GIVE px between their middles
    const kidU = G.mid("door") + 5, bx = G.px(kidU + GIVE), dx = G.px(kidU + GIVE + APART);
    lay(run, { open: true });
    if (!(await fadeAt(C, kid, G.px(kidU), leg.y, side, KID.stand, 700))) return;
    const first = comeIn(C, bishop, leg, G.far, bx, dir);
    if (!(await C.wait((APART / bishop.speed) * 1000))) return;
    // on a short card the donkey's place is past the bishop's start: it waits until he has gone on
    if (Math.abs(G.far - bx) < APART + 8 && !(await first)) return;
    if (!(await comeIn(C, donkey, leg, side * (dx - G.far) > 0 ? dx : G.far, dx, dir)) || !(await first)) return;
    if (p.rain && !(await shake(run, C, donkey))) return;
    if (!(await C.wait(500))) return;
    C.pose(bishop, BISHOP.give, dir);
    const gift = pin(bishop, "ginger");
    if (!(await C.move(gift, [{ opacity: 0, transform: "translateX(-8px)" }, { opacity: 1, transform: "translateX(0px)" }], 450, "ease-out")) || !(await C.wait(1300))) return;
    C.pose(kid, KID.hold, side);
    if (!(await C.wait(300)) || !(await C.move(gift, [{ transform: "translateY(0px)" }, { transform: `translateY(${GIFT_DOWN}px)` }], 500, "ease-in-out"))) return;
    unpin(bishop);
    pin(kid, "ginger");
    if (!(await C.wait(600))) return;
    C.pose(bishop, BISHOP.stand, dir);
    if (!(await C.wait(1300))) return;
    // the donkey turns first and leads, the bishop behind it
    const on = goOut(C, donkey, leg, G.far, side);
    if (!(await C.wait(500)) || !(await goOut(C, bishop, leg, G.far, side)) || !(await on)) return;
    if (!(await C.wait(900)) || !(await fadeAway(C, kid))) return;
    lay(run, { open: false });
    await C.wait(1200);
  });
};

// The 6th from dusk: the shoes back on their rack, orange peel, hoof prints to the door; the child looks at the prints.
SCENE.home = async (run, ctx) => {
  const G = await atDoor(run, { open: false, items: ITEMS.home, full: false });
  if (G === false) return;
  if (!G) return along(run, ctx, ["kid"]);
  const look = LOOKS.of(ctx), { side, leg, home } = G;
  trail(run, 0);
  await castPass(run, { side, legs: [leg], stand: KID.stand }, async (C) => {
    const kid = C.actor(kidSheet(look), "kid", { speed: speedOf(look, 40), dress: dressed(run, look) });
    if (!(await C.wait(1500))) return;
    lay(run, { open: true });
    if (!(await fadeAt(C, kid, home, leg.y, side, KID.stand, 600)) || !(await C.walk(kid, leg, G.px(G.mid("carrot"))))) return;
    bend(C, kid, true, side);
    if (!(await C.wait(1800))) return;
    bend(C, kid, false, side);
    if (!(await C.wait(1800)) || !(await C.walk(kid, leg, home)) || !(await fadeAway(C, kid))) return;
    lay(run, { open: false });
    await C.wait(3000);
  });
};

// ---- the baker's window (a decoration): data { n: what is set out, brioche, at: the place he stands at, pose }
function shop(run, data) {
  if (propLive(run.snShop)) { Object.assign(run.snShop.data, data); DECOR.redraw(run.snShop); soften(run, run.snShop); return run.snShop; }
  run.snShop = run.decorate({
    id: "shop", zone: "top-right", w: 102, h: 74, inset: 12, sink: 2, data: { n: 0, brioche: false, at: 0, pose: BAKER.stand, ...data },
    pick: (cards, d) => {
      let c = cards.find((k) => k.el === run.snShopCard);
      if (!c) {
        // where the window covers least of what is drawn above the card: its real size, no blank spot being as wide as this on many dashboards
        const need = spotNeed(d), can = cards.filter((k) => k.width >= 130 && k.top >= 0 && k.top < innerHeight * 0.75 && k.room >= 76), rest = can.filter((k) => k.el !== run.snCard);
        const list = rest.length ? rest : can, least = Math.min(...list.map((k) => blankCost(k, need)));
        c = pickCard(list.length ? list.filter((k) => blankCost(k, need) <= least + 1) : cards, 130, { room: 76, tall: 72, spot: null });
      }
      run.snShopCard = c ? c.el : null;
      return c ? [c] : [];
    },
    draw: (box) => {
      const S = sprites(), d = box.data, snow = box.ctx.family === "snow", y = 74 - S.shop.h;
      box.el.innerHTML = (lampsLit(box.ctx) ? steadyGlowHtml(150, 51, 40, { opacity: 0.45 }) : "") + frameHtml(S.shop, shopFrame(d.n, d.brioche, snow), 0, y, { attrs: `data-sn="shop" data-n="${d.n}" data-brioche="${d.brioche ? 1 : 0}"` })
        + frameHtml(S.baker, d.pose, BAKER_AT(d.at) * 2, y + 18, { attrs: `data-sn="baker" data-at="${d.at}" data-pose="${d.pose}"` }) + frameHtml(S.counter, d.brioche ? d.n : 0, 0, y + 40);
    },
    grow: (box) => settleIn(run, box),
    leave: fadeOut,
  });
  return run.snShop;
}
// The baker sets out three, one beside the other: he holds one before him, puts it in its place with his hand on it, and steps along to the next. → false once the run ended.
async function setOut(run, brioche) {
  const set = (data) => { const d = propLive(run.snShop); if (d) { Object.assign(d.data, data); DECOR.redraw(d); } };
  if (!(await run.sleep(900))) return false;
  for (let i = 0; i < 3; i++) {
    if (i) {
      set({ at: i, pose: BAKER.stand });
      const box = propLive(run.snShop) && firstBox(run.snShop), el = box && box.el.querySelector('[data-sn="baker"]');
      if (el) run.fx(el, Array.from({ length: 11 }, (_, k) => ({ transform: `translate(${-20 + k * 2}px,${k % 4 > 1 ? -2 : 0}px)`, easing: "steps(1)" })), { duration: 800 });
      if (!(await run.sleep(900))) return false;
    }
    set({ pose: brioche ? BAKER.brioche : BAKER.ginger });
    if (!(await run.sleep(900))) return false;
    set({ n: i + 1, pose: brioche ? BAKER.counter : BAKER.shelf });
    if (!(await run.sleep(700))) return false;
    set({ pose: BAKER.stand });
    if (!(await run.sleep(300))) return false;
  }
  return run.sleep(3500);
}
// The window on a card, else (no card holds it) the child walks the bottom edge.
async function atShop(run, ctx, brioche) {
  const d = shop(run, { n: 0, brioche, at: 0, pose: BAKER.stand });
  for (let t = 0; propLive(d) && !firstBox(d) && t < 1500; t += 100) if (!(await run.sleep(100))) return false;
  if (!propLive(d) || !firstBox(d)) return along(run, ctx, ["kid"]);
  return setOut(run, brioche);
}
SCENE.bakery = async (run, ctx) => {
  noDoor(run);
  noTrail(run);
  await atShop(run, ctx, false);
};
SCENE.brioche = (run, ctx) => atShop(run, ctx, true);

async function play(run, ctx) {
  const p = plan(ctx);
  run.snPass = (run.snPass || 0) + 1;
  if (!(await run.settle(1500))) return;
  run.snKeepShop = p.scene === "brioche";
  // in the morning: the find, then the baker, turn about
  const scene = p.opener && run.snPass % 2 ? p.opener : p.scene;
  await SCENE[scene](run, ctx, p);
  await run.sleep(600);
}

defineSeason({
  id: "saint-nicolas-fr",
  name: "Saint-Nicolas",
  since: "0.3.4",
  aka: ["La Saint-Nicolas", "Nikloos"],
  cultures: ["france"],
  date: DATE.fixed(12, 6),
  region: ["Grand Est", "Hauts-de-France"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", decor: { name: "the door", id: "door", min: 1 } },
  internals: { ART, SCENES, TABLE, BOX, SPOT, ITEMS, INSIDE, MUZZLE, HOUSE_W, WIDE, ROOM, sideOf, REACH, HELD, UMB_AT, CROUCH, KID, BISHOP, APART, GIVE, GIFT_DOWN, PRINT, SLOT, BAKER_AT, BAKER, place, printsTo, plan, weatherOf, houseFrame, shopFrame },
});
} // end of the show's own code
}
