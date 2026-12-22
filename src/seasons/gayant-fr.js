// gayant-fr: Fêtes de Gayant (the Sunday, Monday and Tuesday after 5 July): the fair before, Douai's five giants in the street on their porters' feet, the walk home on Tuesday, a feather after
//
// The street is the bottom edge of the screen (the giants are far too tall
// for the gaps between cards, and a giant never hops); the fair stands on
// cards and people watch from the card tops. The giants keep their order of
// size: Gayant (helmet and plume, red cape edged black, lance, a shield with
// a plain D), Marie Cagenon (orange and black, white sleeves, feathered hat,
// feather fan), Jacquot (red doublet, blue cape, peacock feather), Fillon
// (blue dress, black hat, white feathers), Binbin (blue and white, padded
// bonnet, rattle, toy windmill). Porters' feet show under every wicker hem.
//   Lead (2 days)  by day the fair is up and a child looks up at the shut
//                  doors of the giants' house; from dusk the fair's lamps.
//   Sunday         morning: out of the house with a drum and the hobby-horse
//                  (first), then the turning, bowing dance, sweets thrown, a
//                  child lifted to kiss Binbin; afternoon: the procession,
//                  the hobby-horse in front bucking, the parents closing it.
//   Monday         by day the walk, Binbin trying a door too low for him;
//                  from dusk children with paper lanterns behind the band.
//   Tuesday        by day the giants call at the fair; from dusk the walk
//                  home: they feint at the door, dance again, then go in.
//   After          the fair goes on, the doors are shut, a feather lies on
//                  the cobbles.
// Weather (the show's own, nothing is recorded): rain: umbrellas in the
// crowd, Marie's feathers droop; wind: the cape streams and the windmill
// spins fast; heat: a porter ducks out to mop his brow and another ducks in;
// snow: snow on heads and hats; night and fog: the people carry a glow. No
// giant ever slips or falls. No fireworks, no drink, no float with a wheel.

// ---- art
const GY_PAL = {
  ...PAL,
  c: "#33415f", // porters' trousers
  h: "#d3d8de", q: "#8a919c", // steel
  O: "#e8781f", G: "#e0b43a", j: "#1f9c8f", t: "#f09a9a", // orange, gold, peacock, cheek
  m: "#cf9f57", M: "#8d672f", // wicker
  F: "#ffd98a", B: "#a8503c", S: "#d9cfbd", D: "#2f5f86", // paper light, brick, stone, door
};
const box = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
const col = (g, x, y0, y1, ch) => { for (let y = y0; y <= y1; y++) px(g, x, y, ch); };
const shape = (g, y, rows, ch) => rows.forEach(([a, b], i) => hl(g, a, b, y + i, ch));
// A woven wicker band: rows y0…y1, half width from w0 to w1 around cx.
function wicker(g, cx, y0, y1, w0, w1) {
  for (let y = y0; y <= y1; y++) {
    const w = Math.round(w0 + ((w1 - w0) * (y - y0)) / Math.max(1, y1 - y0));
    for (let x = cx - w; x <= cx + w; x++) px(g, x, y, ((x + (y % 4 < 2 ? 0 : 2)) >> 1) % 2 ? "m" : "M");
  }
}
// The porters' legs under a hem: rows y…y+n-1, legs 2 px wide at each x; in
// the steps 1 and 3 every other leg lifts its shoe.
function feet(g, xs, y, n, f) {
  xs.forEach((x, i) => {
    const up = f % 2 && i % 2 === (f >> 1) % 2 ? 1 : 0;
    box(g, x, x + 1, y, y + n - 2 - up, "c");
    hl(g, x - (i % 2 ? 0 : 1), x + 1 + (i % 2 ? 1 : 0), y + n - 1 - up, "k");
  });
}
// A letter D, 5 × 7, on the grid; flip: written backwards (for the sheet that
// is shown mirrored, so it reads the right way round on screen).
const LETTER_D = ["dddd.", "d...d", "d...d", "d...d", "d...d", "d...d", "dddd."];
const letterD = (g, x, y, flip) => LETTER_D.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && px(g, x + (flip ? 4 - i : i), y + j, ch)));

// Monsieur Gayant, 32 × 52: the knight. o: cape (streaming), flip (the D).
function gayant(f, o = {}) {
  const g = grid(32, 52);
  // the red cape behind, edged with black
  for (let y = 18; y <= 43; y++) {
    const s = Math.floor((y - 18) / 6), wave = o.cape ? Math.max(0, Math.round((y - 20) / 4) + (f % 2)) : 0;
    const a = Math.max(0, 6 - s - wave), b = Math.min(31, 26 + s);
    hl(g, a, b, y, "r");
    px(g, a, y, "k"); px(g, a + 1, y, "k"); px(g, b, y, "k"); px(g, b - 1, y, "k");
    if (y >= 42) hl(g, a, b, y, "k");
  }
  // the lance, upright, with a small pennon
  col(g, 3, 3, 40, "a"); col(g, 3, 0, 1, "h"); hl(g, 2, 4, 2, "h");
  shape(g, 4, [[4, 10], [4, 9], [4, 7], [4, 5]], "r");
  // the plume and the helmet
  shape(g, 1, [[18, 20], [16, 21], [15, 21], [14, 19], [14, 17]], "r"); hl(g, 16, 19, 3, "n"); hl(g, 15, 16, 4, "n");
  shape(g, 6, [[13, 19], [12, 20], [11, 21]], "h"); hl(g, 11, 21, 9, "q"); px(g, 16, 6, "q"); px(g, 16, 7, "q");
  box(g, 13, 19, 10, 16, "s"); col(g, 11, 10, 15, "h"); col(g, 12, 10, 15, "q"); col(g, 20, 10, 15, "q"); col(g, 21, 10, 15, "h");
  px(g, 14, 11, "a"); px(g, 15, 11, "a"); px(g, 17, 11, "a"); px(g, 18, 11, "a"); px(g, 14, 12, "k"); px(g, 18, 12, "k");
  hl(g, 14, 18, 14, "a"); hl(g, 14, 18, 15, "a"); hl(g, 15, 17, 16, "a"); px(g, 16, 15, "s");
  // the wicker skirt, then the armour
  wicker(g, 16, 32, 46, 6, 9);
  shape(g, 17, [[12, 20], [10, 22]], "q");
  box(g, 11, 21, 19, 30, "h"); col(g, 11, 19, 30, "q"); col(g, 21, 19, 30, "q"); col(g, 16, 20, 29, "q"); col(g, 13, 20, 26, "n");
  hl(g, 11, 21, 31, "G"); hl(g, 11, 21, 30, "a");
  // the arms: the right hand (ours on the left) holds the lance
  box(g, 8, 10, 19, 23, "h"); box(g, 6, 8, 23, 26, "q"); box(g, 2, 6, 25, 28, "a");
  box(g, 22, 24, 19, 23, "h"); box(g, 23, 24, 24, 27, "q");
  // the sword at his left side
  hl(g, 25, 29, 39, "G"); col(g, 27, 36, 38, "a"); col(g, 27, 40, 45, "h");
  // the shield with its plain D
  shape(g, 25, [[21, 29], [21, 29], [21, 29], [21, 29], [21, 29], [21, 29], [21, 29], [21, 29], [21, 29], [21, 29], [22, 28], [23, 27], [24, 26]], "G");
  shape(g, 26, [[22, 28], [22, 28], [22, 28], [22, 28], [22, 28], [22, 28], [22, 28], [22, 28], [22, 28], [23, 27], [24, 26]], "n");
  letterD(g, 23, 28, o.flip);
  feet(g, [8, 12, 18, 22], 47, 5, f);
  return out(g);
}
// Marie Cagenon, 30 × 40: orange and black, white sleeves, a red and white hat
// with white feathers and a red ribbon, a feather fan in her left hand.
// o: wet (the hat's feathers droop).
function marie(f, o = {}) {
  const g = grid(30, 40);
  if (o.wet) { shape(g, 4, [[8, 11], [6, 9], [5, 8], [5, 7], [5, 6]], "n"); shape(g, 4, [[17, 20], [19, 22], [20, 23], [21, 23], [22, 23]], "n"); }
  else { shape(g, 0, [[9, 11], [8, 12], [9, 13]], "n"); shape(g, 0, [[17, 19], [16, 20], [15, 19]], "n"); shape(g, 1, [[13, 15], [13, 15]], "n"); }
  shape(g, 3, [[11, 17], [10, 18]], "r"); hl(g, 10, 18, 5, "n"); hl(g, 10, 18, 6, "r"); hl(g, 8, 20, 7, "r");
  box(g, 11, 17, 8, 13, "s"); col(g, 10, 8, 14, "a"); col(g, 18, 8, 14, "a");
  px(g, 12, 10, "k"); px(g, 16, 10, "k"); hl(g, 13, 15, 12, "r"); px(g, 12, 11, "t"); px(g, 16, 11, "t");
  hl(g, 10, 18, 14, "n");
  box(g, 10, 18, 15, 23, "O"); col(g, 14, 16, 23, "k"); col(g, 10, 17, 23, "k"); col(g, 18, 17, 23, "k"); hl(g, 10, 18, 23, "k");
  hl(g, 11, 17, 15, "s"); hl(g, 12, 16, 16, "y"); px(g, 14, 17, "y"); px(g, 14, 18, "j");
  shape(g, 16, [[8, 9], [7, 10], [7, 10], [8, 9]], "n"); shape(g, 16, [[19, 20], [18, 21], [18, 21], [19, 20]], "n");
  box(g, 6, 8, 20, 24, "O"); box(g, 6, 7, 25, 26, "s"); box(g, 20, 21, 20, 22, "O"); box(g, 21, 22, 23, 24, "s");
  // the feather fan
  shape(g, 15, [[23, 25], [22, 27], [21, 28], [21, 28], [22, 28], [22, 27], [22, 26]], "n");
  [[24, 16], [23, 18], [27, 18], [25, 17], [25, 19], [23, 20]].forEach(([x, y]) => px(g, x, y, "g"));
  px(g, 23, 22, "G"); px(g, 22, 23, "G");
  // the dress over the wicker, and the wicker showing at the hem
  for (let y = 24; y <= 33; y++) {
    const w = 5 + Math.round(((y - 24) * 6) / 9);
    for (let x = 14 - w; x <= 14 + w; x++) px(g, x, y, Math.abs(x - 14) % 4 === 2 ? "k" : "O");
  }
  hl(g, 3, 25, 33, "k");
  wicker(g, 14, 34, 36, 11, 11);
  feet(g, [6, 10, 17, 21], 37, 3, f);
  return out(g);
}
// Jacquot, 20 × 29: red doublet with green and gold bands, white ruff, a small
// blue cape, a blue cap with a peacock feather, a sword.
function jacquot(f) {
  const g = grid(20, 29);
  shape(g, 0, [[13, 15], [13, 16], [13, 16], [12, 14]], "j"); px(g, 14, 1, "u"); px(g, 15, 1, "y"); px(g, 12, 4, "e");
  shape(g, 3, [[7, 11], [6, 12], [5, 13]], "u"); hl(g, 5, 13, 6, "D");
  box(g, 6, 12, 7, 11, "s"); px(g, 7, 9, "k"); px(g, 11, 9, "k"); hl(g, 8, 10, 11, "r"); col(g, 5, 7, 10, "a"); col(g, 13, 7, 10, "a");
  shape(g, 12, [[4, 14], [3, 15], [2, 16], [2, 16], [1, 17], [1, 17], [1, 17], [1, 17], [1, 17]], "u");
  shape(g, 12, [[6, 12], [5, 13]], "n");
  box(g, 6, 12, 14, 21, "r"); hl(g, 6, 12, 16, "e"); hl(g, 6, 12, 17, "G"); hl(g, 6, 12, 20, "e"); hl(g, 6, 12, 21, "G"); col(g, 9, 14, 21, "G");
  box(g, 4, 5, 14, 18, "r"); box(g, 4, 5, 19, 20, "s"); box(g, 13, 14, 14, 18, "r"); box(g, 13, 14, 19, 20, "s");
  hl(g, 14, 17, 18, "G"); col(g, 16, 19, 24, "h");
  wicker(g, 9, 22, 25, 5, 6);
  feet(g, [6, 11], 26, 3, f);
  return out(g);
}
// Fillon, 20 × 26: blue dress with a black and gold band, black hat with white
// feathers, a gold chain.
function fillon(f) {
  const g = grid(20, 26);
  shape(g, 0, [[6, 8], [5, 9], [6, 8]], "n"); shape(g, 0, [[12, 13], [11, 14]], "n");
  shape(g, 2, [[7, 11], [6, 12], [4, 14]], "k");
  box(g, 6, 12, 5, 9, "s"); px(g, 7, 7, "k"); px(g, 11, 7, "k"); hl(g, 8, 10, 9, "r"); col(g, 5, 5, 11, "y"); col(g, 13, 5, 11, "y");
  hl(g, 7, 11, 10, "n");
  box(g, 6, 12, 11, 14, "u");
  px(g, 7, 11, "G"); px(g, 8, 12, "G"); px(g, 9, 13, "G"); px(g, 10, 12, "G"); px(g, 11, 11, "G");
  for (let y = 15; y <= 21; y++) { const w = 3 + Math.round((y - 15) * 0.8); hl(g, 9 - w, 9 + w, y, "u"); }
  hl(g, 3, 15, 19, "k"); hl(g, 3, 15, 20, "G");
  box(g, 4, 5, 11, 15, "u"); box(g, 4, 5, 16, 17, "s"); box(g, 13, 14, 11, 15, "u"); box(g, 13, 14, 16, 17, "s");
  wicker(g, 9, 22, 22, 7, 7);
  feet(g, [6, 11], 23, 3, f);
  return out(g);
}
// Binbin, 20 × 22: a baby with a padded bonnet, a blue and white child's
// dress, a gold bead necklace, a plain rattle; his windmill is a picture of
// its own (it spins). Drawn kindly, with plain eyes.
function binbin(f) {
  const g = grid(20, 22);
  shape(g, 0, [[7, 11], [6, 12]], "n"); hl(g, 5, 13, 2, "n"); hl(g, 5, 13, 3, "u"); hl(g, 5, 13, 4, "n");
  box(g, 6, 12, 5, 10, "s"); col(g, 5, 5, 9, "n"); col(g, 13, 5, 9, "n");
  px(g, 7, 7, "k"); px(g, 11, 7, "k"); px(g, 7, 8, "t"); px(g, 11, 8, "t"); hl(g, 8, 10, 9, "r");
  [6, 8, 10, 12].forEach((x) => px(g, x, 11, "G")); [7, 9, 11].forEach((x) => px(g, x, 11, "y"));
  for (let y = 12; y <= 17; y++) { const w = 3 + Math.round((y - 12) * 0.7); for (let x = 9 - w; x <= 9 + w; x++) px(g, x, y, (x + 1) % 4 < 2 ? "u" : "n"); }
  hl(g, 3, 15, 17, "u");
  box(g, 4, 5, 12, 14, "n"); box(g, 3, 4, 14, 15, "s"); box(g, 13, 14, 12, 14, "n"); box(g, 14, 15, 14, 15, "s");
  // the rattle in his left hand
  box(g, 15, 17, 9, 11, "y"); px(g, 16, 10, "n"); col(g, 15, 12, 13, "G");
  wicker(g, 9, 18, 19, 7, 7);
  feet(g, [6, 11], 20, 2, f);
  return out(g);
}
const WINDMILL = [
  ["..r....", "..rr...", ".urkee.", "uu.k...", "...y...", "...a...", "...a...", "...a..."],
  ["u....r.", ".u..r..", "..uk...", "..ky...", ".e..r..", "e..a...", "...a...", "...a..."],
];
const STEPS = [0, 1, 2, 3];
const GIANT = {
  gayant: STEPS.map((f) => gayant(f)), gayantL: STEPS.map((f) => gayant(f, { flip: true })),
  gayantWind: STEPS.map((f) => gayant(f, { cape: true })), gayantWindL: STEPS.map((f) => gayant(f, { cape: true, flip: true })),
  marie: STEPS.map((f) => marie(f)), marieWet: STEPS.map((f) => marie(f, { wet: true })),
  jacquot: STEPS.map(jacquot), fillon: STEPS.map(fillon), binbin: STEPS.map(binbin),
};

// ---- people, 12 × 17: C coat, T trousers, H hair. 0–3 walk, 4 arms up
// (cheer), 5 hands at the mouth (boo), 6 head back (looking up), 7 a hand
// pointing up.
function person(f, o = {}) {
  const kid = o.kid, h = kid ? 13 : 17, g = grid(12, h);
  const hy = f === 6 || f === 7 ? 0 : 1;
  hl(g, 4, 7, hy, "H"); hl(g, 3, 8, hy + 1, "H");
  box(g, 4, 7, hy + 2, hy + 4, "s");
  if (hy === 0) { px(g, 5, 2, "k"); px(g, 7, 2, "k"); hl(g, 3, 8, 5, "H"); } else { px(g, 5, 4, "k"); px(g, 7, 4, "k"); }
  const top = 6, bot = h - 5;
  box(g, 3, 8, top, bot, "C");
  if (f === 4) { col(g, 2, 3, 7, "C"); col(g, 9, 3, 7, "C"); px(g, 2, 2, "s"); px(g, 9, 2, "s"); }
  else if (f === 5) { hl(g, 2, 3, 7, "C"); hl(g, 8, 9, 7, "C"); px(g, 4, 5, "s"); px(g, 8, 5, "s"); px(g, 4, 6, "s"); px(g, 8, 6, "s"); }
  else if (f === 7) { col(g, 9, 4, 7, "C"); px(g, 10, 3, "s"); px(g, 10, 2, "s"); col(g, 2, 7, 9, "C"); px(g, 2, 10, "s"); }
  else { col(g, 2, 7, bot - 1, "C"); col(g, 9, 7, bot - 1, "C"); px(g, 2, bot, "s"); px(g, 9, bot, "s"); }
  const apart = f === 1 || f === 3;
  const L = apart ? 3 : 4, R = apart ? 7 : 6;
  box(g, L, L + 1, bot + 1, h - 2, "T"); box(g, R, R + 1, bot + 1, h - 2, "T");
  hl(g, L - 1, L + 1, h - 1, "k"); hl(g, R, R + 2, h - 1, "k");
  return out(g);
}
const PERSON = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => person(f));
const CHILD = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => person(f, { kid: true }));
const WHO = [{ C: "r", T: "c", H: "a" }, { C: "e", T: "a", H: "y" }, { C: "u", T: "k", H: "b" }, { C: "O", T: "c", H: "k" }];
const dressed = (frames, i) => tint(frames, WHO[i]);
// The drummer, 16 × 17: a person with a drum; 0–3 the sticks in turn.
const DRUMMER = [0, 1, 2, 3].map((f) => {
  const g = grid(16, 17), p = dressed(PERSON, 2)[f];
  p.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x + 1, y + 0, ch === "o" ? "." : ch)));
  const base = stamp(blank(16, 17), out(g), 0, 0).map((r) => [...r]);
  hl(base, 8, 13, 8, "r"); box(base, 8, 13, 9, 11, "l"); col(base, 8, 9, 11, "r"); col(base, 13, 9, 11, "r"); hl(base, 8, 13, 12, "r");
  px(base, 10, 10, "y"); px(base, 11, 11, "y");
  const up = f % 2;
  px(base, up ? 12 : 13, up ? 5 : 7, "a"); px(base, 12, 6, "a"); px(base, 11, 7, "a");
  return out(base);
});
// The horn player, 16 × 17: a gold horn at the mouth.
const HORN = [0, 1, 2, 3].map((f) => {
  const g = blank(16, 17).map((r) => [...r]), p = dressed(PERSON, 3)[f];
  p.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y, ch)));
  const up = f % 2 ? 1 : 0;
  hl(g, 8, 12, 6 - up, "G"); col(g, 13, 4 - up, 8 - up, "G"); col(g, 14, 3 - up, 9 - up, "y"); px(g, 9, 7, "s"); px(g, 9, 8, "C"); hl(g, 9, 9, 8, "r");
  return out(g);
});
// The fool on his wicker hobby-horse, 30 × 24, facing right: cap of red and
// green with bells, the horse draped in red and green. 0–1 walk, 2 buck.
function fool(f) {
  const g = grid(30, 24), buck = f === 2, dy = buck ? -1 : f === 1 ? 1 : 0;
  // the fool
  shape(g, 1 + dy, [[9, 10], [8, 11], [11, 15], [10, 15]], "r"); shape(g, 2 + dy, [[14, 17], [15, 18]], "e"); px(g, 8, 2 + dy, "y"); px(g, 18, 4 + dy, "y");
  box(g, 11, 15, 5 + dy, 8 + dy, "s"); px(g, 14, 6 + dy, "k"); hl(g, 13, 15, 8 + dy, "r");
  box(g, 10, 15, 9 + dy, 13 + dy, "r"); box(g, 13, 15, 9 + dy, 13 + dy, "e"); px(g, 11, 11 + dy, "y");
  hl(g, 16, 18, 11 + dy, "e"); px(g, 19, 11 + dy, "s"); col(g, buck ? 8 : 9, buck ? 6 : 10, buck ? 10 : 13, "r"); px(g, buck ? 8 : 9, buck ? 5 : 14, "s");
  // the horse's neck and wicker head
  const hy = buck ? -4 : 0;
  shape(g, 10 + hy, [[22, 24], [22, 27], [21, 28], [21, 23], [20, 23], [19, 22], [19, 22]], "m");
  px(g, 24, 9 + hy, "M"); px(g, 22, 9 + hy, "M"); px(g, 25, 11 + hy, "k"); hl(g, 26, 28, 12 + hy, "M"); col(g, 21, 12 + hy, 15 + hy, "a");
  if (buck) box(g, 19, 22, 13, 15, "m");
  // the drape, red and green
  for (let y = 14; y <= 20; y++) {
    const w = y - 14, x0 = 5 - Math.min(2, w >> 1), x1 = 22 + Math.min(3, w >> 1), lift = buck && y > 17 ? 1 : 0;
    for (let x = x0; x <= x1; x++) px(g, x, y - lift, ((x + 1) >> 2) % 2 ? "e" : "r");
  }
  hl(g, 3, 25, buck ? 19 : 20, "G");
  col(g, 3, 13, 17, "a"); col(g, 2, 16, 19, "a"); // the tail
  const a = f === 1 ? 9 : 11, b = f === 1 ? 19 : 17;
  box(g, a, a + 1, buck ? 20 : 21, 22, "c"); box(g, b, b + 1, buck ? 20 : 21, 22, "c"); hl(g, a - 1, a + 1, 23, "k"); hl(g, b, b + 2, 23, "k");
  return out(g);
}
const FOOL = [0, 1, 2].map(fool);
// A parent with a small child, 16 × 23: 0–3 walking with the child at the
// chest, 4 the child lifted up high.
const PARENT = [0, 1, 2, 3, 4].map((f) => {
  const g = grid(16, 26);
  const par = tint(PERSON, WHO[1])[f === 4 ? 0 : f];
  par.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y + 9, ch)));
  const lift = f === 4, cx = lift ? 9 : 8, cy = lift ? 4 : 11;
  hl(g, cx, cx + 3, cy, "a"); box(g, cx, cx + 3, cy + 1, cy + 3, "s"); px(g, cx + 2, cy + 2, "k"); px(g, cx + 3, cy + 3, "t");
  box(g, cx, cx + 3, cy + 4, cy + 7, "u"); box(g, cx, cx + 1, cy + 8, cy + 9, "c"); box(g, cx + 2, cx + 3, cy + 8, cy + 9, "c");
  if (lift) { col(g, 9, 12, 15, "e"); col(g, 12, 12, 15, "e"); px(g, 9, 11, "s"); px(g, 12, 11, "s"); }
  else { hl(g, 7, 11, 17, "e"); px(g, 12, 17, "s"); }
  return out(g);
});
// A porter come out from under a skirt, 12 × 17 (the person, in white shirt
// sleeves): 0–3 walk, 4 mopping his brow with a cloth.
const PORTER = [0, 1, 2, 3, 4].map((f) => {
  const base = tint(PERSON, { C: "n", T: "c", H: "a" })[f === 4 ? 0 : f];
  if (f !== 4) return base;
  const g = base.map((r) => [...r]);
  for (let y = 7; y < 12; y++) { px(g, 10, y, "."); }
  [[10, 7], [10, 6], [10, 5]].forEach(([x, y]) => px(g, x, y, "n")); px(g, 10, 4, "s"); box(g, 7, 9, 3, 4, "v");
  return out(g);
});
// A child with a paper lantern on a stick, 17 × 14: 0–3 walk.
const LANTERN_KID = [0, 1, 2, 3].map((f) => {
  const g = grid(17, 14);
  const p = tint(CHILD, WHO[0])[f];
  p.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y + 1, ch)));
  hl(g, 10, 13, 7, "s"); hl(g, 11, 14, 6, "a"); px(g, 14, 2, "a"); col(g, 14, 2, 6, "a");
  hl(g, 13, 15, 3, "k"); box(g, 12, 16, 4, 7, "O"); col(g, 14, 4, 7, "F"); hl(g, 13, 15, 8, "k");
  return out(g);
});
const SWEET = [["r...r", ".rnr.", ".rrr.", "r...r"], ["u...u", ".unu.", ".uuu.", "u...u"], ["O...O", ".OnO.", ".OOO.", "O...O"]];
const NOTE = ["...k.", "...kk", "...k.", "...k.", ".yyk.", "yyyk.", ".yy.."];
const FEATHER = [["........nnn.", ".....nnnnnn.", "...nnngnnn..", "..nngnnn....", ".gannn......", "a..........."]];
// The giants' house, 44 × 68: a plain brick front with tall double doors,
// shut (0) or open (1).
function house(open) {
  const g = grid(44, 68);
  shape(g, 0, [[6, 37], [4, 39], [2, 41], [1, 42]], "a");
  for (let y = 4; y <= 66; y++) for (let x = 1; x <= 42; x++) px(g, x, y, y % 4 === 0 || (x + (y >> 2) * 4) % 8 === 0 ? "S" : "B");
  hl(g, 1, 42, 4, "S"); box(g, 3, 6, 9, 14, "v"); box(g, 37, 40, 9, 14, "v"); col(g, 5, 9, 14, "n"); col(g, 38, 9, 14, "n");
  box(g, 6, 37, 9, 67, "S");
  if (open) { box(g, 9, 34, 12, 67, "k"); box(g, 9, 11, 12, 67, "D"); box(g, 32, 34, 12, 67, "D"); }
  else {
    box(g, 9, 34, 12, 67, "D"); col(g, 21, 12, 67, "k"); col(g, 22, 12, 67, "k");
    for (const x of [11, 24]) for (const y of [15, 34, 52]) { hl(g, x, x + 8, y, "v"); hl(g, x, x + 8, y + 12, "c"); col(g, x, y, y + 12, "v"); col(g, x + 8, y, y + 12, "c"); }
    px(g, 19, 42, "G"); px(g, 24, 42, "G");
  }
  return out(g);
}
const HOUSE = [house(false), house(true)];
// A plain door far too low for Binbin, 16 × 15.
const LOW_DOOR = (() => {
  const g = grid(16, 15);
  for (let y = 0; y <= 14; y++) for (let x = 0; x <= 15; x++) px(g, x, y, y % 4 === 0 || (x + (y >> 2) * 4) % 8 === 0 ? "S" : "B");
  box(g, 3, 12, 2, 14, "S"); box(g, 4, 11, 3, 14, "D"); col(g, 6, 4, 13, "c"); col(g, 9, 4, 13, "c"); px(g, 10, 9, "G");
  return [out(g)];
})();
// The fair: a stall with a striped awning, and a roundabout (two frames).
const STALL = (() => {
  const g = grid(28, 22);
  col(g, 3, 5, 21, "a"); col(g, 24, 5, 21, "a");
  for (let x = 1; x <= 26; x++) { const c = ((x - 1) >> 2) % 2 ? "n" : "r"; col(g, x, 2, 5, c); if (((x - 1) % 4 === 1) || ((x - 1) % 4 === 2)) px(g, x, 6, c); }
  hl(g, 3, 24, 1, "r"); hl(g, 6, 21, 0, "r");
  box(g, 2, 25, 15, 17, "l"); box(g, 4, 23, 18, 21, "b");
  [[6, "r"], [10, "y"], [14, "e"], [18, "O"], [21, "u"]].forEach(([x, c]) => box(g, x, x + 1, 13, 14, c));
  box(g, 9, 11, 9, 11, "t"); box(g, 17, 19, 9, 11, "y");
  return [out(g)];
})();
const ROUND = [0, 1].map((f) => {
  const g = grid(36, 30);
  px(g, 17, 0, "G"); px(g, 18, 0, "G");
  for (let y = 1; y <= 7; y++) { const w = 2 + y * 2 + 1; for (let x = 18 - w; x <= 17 + w; x++) px(g, x, y, ((x + f * 2) >> 2) % 2 ? "y" : "r"); }
  hl(g, 1, 34, 8, "G"); for (let x = 2; x <= 34; x += 4) px(g, x + f, 9, "F");
  box(g, 17, 18, 9, 26, "h");
  // a wooden horse: head up to the right, a mane, a tail, four legs
  const horse = (x, y, c) => {
    col(g, x + 3, 9, y - 1, "G");
    shape(g, y - 2, [[x + 6, x + 6], [x + 5, x + 7], [x + 5, x + 8], [x + 1, x + 6], [x, x + 6], [x + 1, x + 5]], c);
    px(g, x + 4, y - 1, "a"); px(g, x + 4, y, "a"); px(g, x, y + 3, "a"); px(g, x - 1, y + 3, "a");
    [x + 1, x + 2, x + 5, x + 6].forEach((lx, i) => col(g, lx, y + 4, y + 5 - (i % 2), c));
  };
  horse(2, f ? 18 : 16, "n"); horse(13, f ? 16 : 19, "l"); horse(25, f ? 18 : 16, "n");
  hl(g, 1, 34, 27, "G"); box(g, 2, 33, 28, 29, "u");
  return out(g);
});

const snowG = (frames) => snowTop(frames, { rel: true, maxRow: 5 });
const snowP = (frames) => snowTop(frames, { rel: true, maxRow: 1 });
const shadesP = (frames) => shadesOn(frames, (f) => { const e = eyesOf(f, true); return e ? [e[0], e[1] - 1, e[2] + 1] : null; });
const A = (frames, o = {}) => ({ frames, pal: GY_PAL, ...o });
const over = (frames) => A(frames, { ring: false });
const PEOPLE = { p0: dressed(PERSON, 0), p1: dressed(PERSON, 1), p2: dressed(PERSON, 2), p3: dressed(PERSON, 3), c0: dressed(CHILD, 0), c1: dressed(CHILD, 1), c2: dressed(CHILD, 2) };
const ART = {
  ...Object.fromEntries(Object.entries(GIANT).map(([k, v]) => [k, A(v)])),
  ...Object.fromEntries(Object.entries(GIANT).map(([k, v]) => [`${k}Snow`, over(snowG(v))])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, v]) => [k, A(v)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, v]) => [`${k}Snow`, over(snowP(v))])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, v]) => [`${k}Shades`, over(shadesP(v))])),
  drummer: A(DRUMMER), horn: A(HORN), fool: A(FOOL), parent: A(PARENT), porter: A(PORTER), lanternKid: A(LANTERN_KID),
  drummerSnow: over(snowP(DRUMMER)), hornSnow: over(snowP(HORN)), foolSnow: over(snowP(FOOL)), parentSnow: over(snowP(PARENT)), porterSnow: over(snowP(PORTER)), lanternKidSnow: over(snowP(LANTERN_KID)),
  windmill: A(WINDMILL), sweet: A(SWEET), note: A([NOTE], { ring: false }), feather: A(FEATHER),
  house: A(HOUSE), lowDoor: A(LOW_DOOR), stall: A(STALL), roundabout: A(ROUND),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const GIANTS = ["gayant", "marie", "jacquot", "fillon", "binbin"];
// One sequence's plan → { scene, opener (plays first in a window), part,
// day, wind, cape, droop, heat, fair (null | "day" | "lamps"), crowd (people
// watching from the cards), feather, lamps, speed }. Scenes: asleep (the
// doors shut), waiting, fairlamps, sortie, rigodon, procession, walk,
// lanterns, faircall, rentree, after.
function plan(ctx) {
  const ph = ctx.phase, late = ph === "dusk" || ph === "night", small = ph === "night" && ctx.rising === true;
  const part = ctx.part, day = part === "day" ? Math.max(0, Math.min(2, ctx.dayIndex | 0)) : 0;
  let scene, opener = null;
  if (part === "after") scene = "after";
  else if (small) scene = "asleep";
  else if (part === "lead") scene = late ? "fairlamps" : "waiting";
  else if (day === 0) {
    if (ph === "morning") { opener = "sortie"; scene = "rigodon"; }
    else scene = ph === "afternoon" ? "procession" : "asleep";
  } else if (ph === "dawn") scene = "asleep";
  else if (day === 1) scene = late ? "lanterns" : "walk";
  else scene = late ? "rentree" : "faircall";
  const wet = ctx.family === "rain" || ctx.family === "storm", wind = windOf(ctx);
  const fair = scene === "waiting" || scene === "faircall" ? "day" : scene === "fairlamps" ? "lamps"
    : scene === "after" ? (late ? "lamps" : "day") : null;
  return {
    scene, opener, part, day, wind, cape: wind >= 2, droop: wet, heat: ctx.band === "hot" && !wet && ctx.family !== "snow",
    fair, crowd: part === "day" && scene !== "asleep", feather: scene === "after", lamps: lampsLit(ctx),
    speed: ctx.family === "storm" || ctx.family === "exceptional" ? 120 : 92,
  };
}
// Where a row of figures stands: widths → centres, left to right, in order,
// centred on `mid` (kept between lo and hi), gap px apart, closer (never
// less than 0.62 of their widths) when the screen is narrow.
function lineUp(widths, mid, lo, hi, gap = 10) {
  const sum = widths.reduce((s, w) => s + w, 0), n = widths.length - 1, room = hi - lo;
  const g = n ? Math.min(gap, (room - sum) / n) : 0, k = g < 0 ? Math.max(0.62, room / sum) : 1, gg = Math.max(0, g);
  const total = sum * k + gg * n, x0 = Math.max(lo, Math.min(hi - total, mid - total / 2));
  let x = x0;
  return widths.map((w) => { const c = x + (w * k) / 2; x += w * k + gg; return Math.round(c); });
}

// ---- the figures in the street
const floorY = () => innerHeight - 2;
const street = (side, pad = 70) => edgeLeg(side, pad);
// The sheet of a giant facing d (Gayant's D must read either way), with the
// wind in his cape and the rain on her feathers.
const sheetOf = (name, P, d) => (name === "gayant" ? `gayant${P.cape ? "Wind" : ""}${d < 0 ? "L" : ""}` : name === "marie" && P.droop ? "marieWet" : name);
// An actor of the street: a giant (no umbrella, no glow, no sweat: the
// porters carry on) or a person, who takes the shared looks.
function figure(C, run, S, ctx, P, name, d = 1) {
  const look = LOOKS.of(ctx), giant = GIANTS.includes(name), key = giant ? sheetOf(name, P, d) : name;
  const a = C.actor(S[key], giant || name === "fool" || name === "porter" || name === "parent" || name === "drummer" || name === "horn" ? name : name === "lanternKid" ? "lantern-kid" : "watcher", {
    dress: (el) => {
      el.dataset.sfFixed = "";
      const person = !giant;
      LOOKS.dress(run, el, look, {
        umbrella: person && /^(p\d|c\d|parent)$/.test(name) ? [-6, name === "parent" ? 4 : -14] : null,
        strips: { snow: S[`${key}Snow`], shades: S[`${key}Shades`] },
        glow: person && name !== "lanternKid" ? 56 : 0, sweat: person ? undefined : false,
      });
      if (name === "lanternKid") run.glow(el, 40, 29, 11);
      if (name === "binbin") {
        const m = wearFrame(el, S.windmill, -2, 12, "windmill", 0);
        run.loop(m.querySelector("img"), S.windmill.w, P.cape ? 220 : 900, 2);
      }
    },
  });
  a.name = name;
  return a;
}
// Turn a figure to face d (a giant swaps to the sheet for that side).
function face(C, S, P, a, d, f = 0) {
  if (GIANTS.includes(a.name)) C.swap(a, S[sheetOf(a.name, P, d)]);
  C.pose(a, f, d);
}
// The giant's sway while it walks: a small rocking from the foot.
function sway8(run, a, on) {
  if (a.sw) { a.sw.cancel(); a.sw = null; }
  if (!on) return;
  a.el.sq.style.transformOrigin = "50% 100%";
  a.sw = run.fx(a.el.sq, [{ transform: "rotate(-2.6deg)" }, { transform: "rotate(2.6deg)" }], { duration: GIANTS.indexOf(a.name) < 2 ? 700 : 450, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
}
// Walk a figure to x (the giants sway), then stand.
async function go(C, run, a, x, speed) {
  if (Math.abs(x - a.x) < 1) return true;
  if (GIANTS.includes(a.name)) sway8(run, a, true);
  a.speed = speed || a.speed;
  const ok = await C.walk(a, street(1), x);
  sway8(run, a, false);
  if (ok) C.pose(a, 0);
  return ok;
}
// Put a figure on the street at x, facing d, shown.
function stand(C, a, x, d, fade) {
  C.place(a, x, floorY(), d);
  C.pose(a, 0, d);
  a.el.style.opacity = "";
  return fade ? C.move(a.el, [{ ...C.at(a, x, a.y), opacity: 0 }, { ...C.at(a, x, a.y), opacity: 1 }], fade) : Promise.resolve(true);
}
const hidden = (a) => { a.el.style.opacity = "0"; return a; };
// A giant turns right round and bows.
async function turnBow(C, run, S, P, a, delay) {
  if (delay && !(await C.wait(delay))) return false;
  a.el.sq.style.transformOrigin = "50% 100%";
  const half = async (d) => {
    const k = run.fx(a.el.sq, [{ transform: "scaleX(1)" }, { transform: "scaleX(.25)", offset: 0.5 }, { transform: "scaleX(1)" }], { duration: 520 });
    if (!(await C.wait(260))) { k.cancel(); return false; }
    face(C, S, P, a, d);
    return C.wait(280);
  };
  const d = a.d;
  if (!(await half(-d)) || !(await half(d))) return false;
  run.fx(a.el.sq, [{ transform: "translateY(0) scaleY(1)" }, { transform: "translateY(0) scaleY(.9)", offset: 0.45 }, { transform: "translateY(0) scaleY(1)" }], { duration: 800, easing: "ease-in-out" });
  return C.wait(850);
}
function note(run, S, a) { if (shown(a.el)) rise(run, run.stage, S.note, a.x + a.d * a.w * 0.4, a.y - a.h, { up: 18, ms: 1400 }); }
function music(C, run, S, a, n, ms = 800) {
  (async () => { for (let i = 0; i < n; i++) { note(run, S, a); if (!(await C.wait(ms))) return; } })();
}
// The drummer's sticks while he stands.
const drum = (C, a, ms) => C.cycle(a, 0, 4, ms || 560);
// In the heat: a porter ducks out from under Gayant's skirt, mops his brow,
// and another ducks in.
async function porterSwap(C, run, S, ctx, P, g, side) {
  const out1 = hidden(figure(C, run, S, ctx, P, "porter")), in1 = hidden(figure(C, run, S, ctx, P, "porter"));
  const free = g.x + side * (g.w / 2 + 16);
  if (!(await stand(C, out1, g.x, side, 250)) || !(await go(C, run, out1, free, 45))) return false;
  C.pose(out1, 4, side);
  if (!(await C.wait(900))) return false;
  if (!(await stand(C, in1, free + side * 26, -side, 250)) || !(await go(C, run, in1, g.x, 60))) return false;
  if (!(await C.move(in1.el, [{ ...C.at(in1, in1.x, in1.y), opacity: 1 }, { ...C.at(in1, in1.x, in1.y), opacity: 0 }], 300))) return false;
  in1.el.style.opacity = "0";
  return C.move(out1.el, [{ ...C.at(out1, out1.x, out1.y), opacity: 1 }, { ...C.at(out1, out1.x, out1.y), opacity: 0 }], 500).then((ok) => { out1.el.style.opacity = "0"; return ok; });
}

// The giants' house at one end of the street. → { a, x, open(o), }
function houseAt(C, run, S, ctx, side) {
  const sp = S.house, a = C.actor(sp, "house", { dress: (el) => { el.dataset.sfFixed = ""; if (lampsLit(ctx)) run.glow(el, 44, 10, 34); } });
  const x = side > 0 ? innerWidth - sp.w / 2 - 6 : sp.w / 2 + 6;
  stand(C, a, x, 1, 600);
  return { a, x, open: (on) => C.pose(a, on ? 1 : 0, 1) };
}
const fadeAway = (C, a, ms = 600) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], ms).then((ok) => { a.el.style.opacity = "0"; return ok; });

// ---- the scenes (each a castPass on the street: legs null)
const pass = (run, o, script) => castPass(run, { side: o.side, legs: null, speed: o.speed, cycle: 480 }, script);
// A march across the street: the list walks in from side, halts in a row
// (leader furthest along), plays halt(), walks out the other side.
async function march(C, run, S, P, M, side, halt, o = {}) {
  const W = innerWidth, gap = o.gap != null ? o.gap : 8;
  const order = side > 0 ? M.slice().reverse() : M.slice();
  const xs = lineUp(order.map((a) => a.w), W / 2, 4, W - 4, gap);
  const at = new Map(order.map((a, i) => [a, xs[i]]));
  M.forEach((a, i) => { hidden(a); C.place(a, side > 0 ? -a.w : W + a.w, floorY(), side); });
  const speed = Math.max(P.speed, W / 9);
  const arrived = await Promise.all(M.map(async (a, i) => {
    if (!(await C.wait(i * 260))) return false;
    face(C, S, P, a, side);
    a.el.style.opacity = "";
    return go(C, run, a, at.get(a), speed);
  }));
  if (!arrived.every(Boolean)) return false;
  if (halt && !(await halt(at))) return false;
  return (await Promise.all(M.map(async (a, i) => {
    if (!(await C.wait(i * 220))) return false;
    face(C, S, P, a, side);
    return go(C, run, a, side > 0 ? W + a.w + 10 : -a.w - 10, speed);
  }))).every(Boolean);
}

async function sortie(run, S, ctx, P, side) {
  return pass(run, { side, speed: P.speed }, async (C) => {
    const W = innerWidth, from = -side, H = houseAt(C, run, S, ctx, from);
    if (!(await C.wait(900))) return;
    H.open(true);
    const M = ["drummer", "fool", "binbin", "jacquot", "fillon", "gayant", "marie"].map((n) => hidden(figure(C, run, S, ctx, P, n, side)));
    const speed = Math.max(P.speed, W / 9);
    const done = await Promise.all(M.map(async (a, i) => {
      if (!(await C.wait(300 + i * 820))) return false;
      if (!(await stand(C, a, H.x, side, 300))) return false;
      if (a.name === "drummer") { drum(C, a); music(C, run, S, a, 9, 900); }
      a.speed = speed;
      if (GIANTS.includes(a.name)) sway8(run, a, true);
      const ok = await C.walk(a, street(1), side > 0 ? W + a.w + 10 : -a.w - 10);
      sway8(run, a, false);
      if (a.name === "marie" && ok) { H.open(false); fadeAway(C, H.a, 900); }
      return ok;
    }));
    if (done.every(Boolean)) await C.wait(500);
  });
}

async function rigodon(run, S, ctx, P, side) {
  return pass(run, { side, speed: P.speed }, async (C) => {
    const W = innerWidth, band = figure(C, run, S, ctx, P, "horn", 1), tap = figure(C, run, S, ctx, P, "drummer", 1);
    const G = ["jacquot", "gayant", "marie", "fillon", "binbin"].map((n) => figure(C, run, S, ctx, P, n, 1));
    const wide = W >= 700, xs = lineUp([...G.map((a) => a.w), ...(wide ? [34] : [])], W / 2, 4, W - 4, wide ? 18 : 6);
    hidden(band); hidden(tap);
    const speed = Math.max(P.speed * 1.4, W / 6);
    const came = await Promise.all(G.map((a, i) => { C.place(a, xs[i] - W / 2 - 120, floorY(), 1); face(C, S, P, a, 1); return go(C, run, a, xs[i], speed); }));
    if (!came.every(Boolean)) return;
    if (wide) { // the band strikes up once the giants are in their places
      await Promise.all([stand(C, tap, xs[0] - G[0].w, 1, 500), stand(C, band, xs[0] - G[0].w - 36, 1, 500)]);
      drum(C, tap, 600); music(C, run, S, band, 9, 900); music(C, run, S, tap, 8, 1100);
    }
    if (!wide) G.forEach((a, i) => { if (i % 2) music(C, run, S, a, 4, 900); });
    // the dance: they turn and bow, sweets thrown
    const toss = async () => {
      for (let i = 0; i < 9; i++) {
        const x = xs[1] + ((i * 53) % Math.max(60, xs[4] - xs[1]));
        C.toss(S.sweet, i % 3, { x: xs[2], y: floorY() - 90 }, { x: x + (i % 2 ? 24 : -24), y: floorY() }, 30 + (i % 3) * 14, 900, { spin: 180 });
        if (!(await C.wait(420))) return;
      }
    };
    toss();
    if (!(await Promise.all(G.map((a, i) => turnBow(C, run, S, P, a, (i % 2) * 450)))).every(Boolean)) return;
    if (P.heat && !(await porterSwap(C, run, S, ctx, P, G[1], -1))) return;
    // a child is lifted to kiss Binbin
    const b = G[4], p = figure(C, run, S, ctx, P, "parent", -1), px0 = Math.min(W - 18, b.x + b.w / 2 + 3);
    C.place(p, W + p.w, floorY(), -1);
    if (!(await go(C, run, p, px0, Math.max(90, (W - px0) / 1.8)))) return;
    face(C, S, P, b, 1);
    if (!(await C.wait(250))) return;
    C.pose(p, 4, -1);
    run.fx(b.el.sq, [{ transform: "rotate(0)" }, { transform: "rotate(5deg)", offset: 0.5 }, { transform: "rotate(0)" }], { duration: 1400 });
    for (let i = 0; i < 2; i++) { if (!(await C.wait(500))) return; puff(run, b.x + b.w * 0.3, b.y - b.h + 14, { n: 3, spread: 10, colour: GY_PAL.t, fixed: true }); }
    if (!(await C.wait(1800))) return;
    C.pose(p, 0, -1);
    if (!(await C.wait(400))) return;
    await Promise.all([...G, p, ...(wide ? [tap, band] : [])].map((a) => fadeAway(C, a, 900)));
  });
}

async function procession(run, S, ctx, P, side) {
  return pass(run, { side, speed: P.speed }, async (C) => {
    const W = innerWidth, f = figure(C, run, S, ctx, P, "fool", side);
    const M = ["binbin", "jacquot", "fillon", "marie", "gayant"].map((n) => figure(C, run, S, ctx, P, n, side));
    hidden(f);
    const jester = (async () => {
      C.place(f, side > 0 ? -f.w : W + f.w, floorY(), side);
      f.el.style.opacity = "";
      f.speed = Math.max(150, W / 5);
      if (!(await C.walk(f, street(1), side > 0 ? W * 0.72 : W * 0.28))) return false;
      // the hobby-horse bucks, the way stays clear
      for (let i = 0; i < 4; i++) {
        C.pose(f, 2, side);
        run.fx(f.el.sq, [{ transform: "translateY(0) rotate(0)" }, { transform: `translateY(-10px) rotate(${-9 * side}deg)`, offset: 0.5 }, { transform: "translateY(0) rotate(0)" }], { duration: 460 });
        if (!(await C.wait(460))) return false;
        C.pose(f, 0, side);
        if (!(await C.wait(200))) return false;
      }
      return C.walk(f, street(1), side > 0 ? W + f.w + 10 : -f.w - 10);
    })();
    if (!(await C.wait(1500))) return;
    const body = march(C, run, S, P, M, side, async () => {
      if (P.heat) return porterSwap(C, run, S, ctx, P, M[4], side > 0 ? -1 : 1);
      return C.wait(1200);
    });
    await Promise.all([jester, body]);
  });
}

async function walk(run, S, ctx, P, side) {
  return pass(run, { side, speed: P.speed }, async (C) => {
    const W = innerWidth, doorX = side > 0 ? W - 30 : 30;
    const door = C.actor(S.lowDoor, "low-door", { dress: (el) => { el.dataset.sfFixed = ""; } });
    stand(C, door, doorX, 1, 500);
    const M = ["gayant", "marie", "jacquot", "fillon"].map((n) => figure(C, run, S, ctx, P, n, side));
    const b = hidden(figure(C, run, S, ctx, P, "binbin", side));
    const others = march(C, run, S, P, M, side, async () => (P.heat ? porterSwap(C, run, S, ctx, P, M[0], side > 0 ? -1 : 1) : C.wait(900)));
    const tiot = (async () => {
      if (!(await C.wait(2600))) return false;
      C.place(b, side > 0 ? -b.w : W + b.w, floorY(), side);
      b.el.style.opacity = "";
      const at = doorX - side * (b.w / 2 + 3);
      if (!(await go(C, run, b, at, Math.max(150, W / 4)))) return false;
      // too tall for the door: he leans at it twice
      for (let i = 0; i < 2; i++) {
        b.el.sq.style.transformOrigin = "50% 100%";
        run.fx(b.el.sq, [{ transform: "translateX(0) rotate(0)" }, { transform: `translateX(${side * 7}px) rotate(${side * 9}deg)`, offset: 0.5 }, { transform: "translateX(0) rotate(0)" }], { duration: 700, easing: "ease-in-out" });
        if (!(await C.wait(850))) return false;
      }
      face(C, S, P, b, -side);
      if (!(await C.wait(500))) return false;
      return go(C, run, b, side > 0 ? -b.w - 10 : W + b.w + 10, Math.max(150, W / 4));
    })();
    await Promise.all([others, tiot]);
    await fadeAway(C, door, 500);
  });
}

async function lanterns(run, S, ctx, P, side) {
  return pass(run, { side, speed: 70 }, async (C) => {
    const W = innerWidth, H = houseAt(C, run, S, ctx, -side);
    H.open(true);
    const M = ["horn", "drummer", "lanternKid", "lanternKid", "lanternKid"].map((n) => hidden(figure(C, run, S, ctx, P, n, side)));
    if (!(await C.wait(700))) return;
    const speed = Math.max(70, W / 13);
    const done = await Promise.all(M.map(async (a, i) => {
      if (!(await C.wait(i * (i > 1 ? 900 : 700)))) return false;
      if (!(await stand(C, a, H.x, side, 300))) return false;
      if (a.name === "drummer") { drum(C, a, 640); music(C, run, S, a, 10, 1100); }
      if (a.name === "horn") music(C, run, S, a, 10, 1300);
      a.speed = speed;
      if (a.name === "lanternKid") run.fx(a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)" }], { duration: 420 + i * 40, iterations: Infinity, direction: "alternate" });
      return C.walk(a, street(1), side > 0 ? W + a.w + 10 : -a.w - 10);
    }));
    if (done.every(Boolean)) { H.open(false); await fadeAway(C, H.a, 700); }
  });
}

async function faircall(run, S, ctx, P, side) {
  return pass(run, { side, speed: P.speed }, async (C) => {
    const M = ["gayant", "marie", "jacquot", "fillon", "binbin"].map((n) => figure(C, run, S, ctx, P, n, side));
    await march(C, run, S, P, M, side, async () => {
      if (P.heat) return porterSwap(C, run, S, ctx, P, M[0], side > 0 ? -1 : 1);
      return (await Promise.all(M.map((a, i) => turnBow(C, run, S, P, a, i * 180)))).every(Boolean);
    });
  });
}

// Tuesday: the crowd walks them home. At the door they pretend to go in
// (boos), come back and dance (cheers), twice, then go in and the doors shut.
async function rentree(run, S, ctx, P) {
  return pass(run, { side: 1, speed: P.speed }, async (C) => {
    const W = innerWidth, H = houseAt(C, run, S, ctx, 1);
    H.open(true);
    const G = ["binbin", "jacquot", "fillon", "marie", "gayant"].map((n) => figure(C, run, S, ctx, P, n, 1));
    const narrow = W < 700, crowdN = narrow ? 0 : 3;
    const F = Array.from({ length: crowdN }, (_, i) => hidden(figure(C, run, S, ctx, P, ["p0", "c1", "p3"][i], 1)));
    const lo = 4 + crowdN * 30, hi = H.x - S.house.w / 2 + 8;
    const xs = lineUp(G.map((a) => a.w), hi - (narrow ? 0 : 60), lo, hi, narrow ? 2 : 12);
    F.forEach((a, i) => stand(C, a, 20 + i * 28, 1, 500));
    const cheer = (f) => F.forEach((a, i) => run.later(i * 120, () => { if (!C.done && !C.halted) C.pose(a, f, 1); }));
    const speed = Math.max(P.speed, W / 9);
    const came = await Promise.all(G.map((a, i) => { C.place(a, xs[i] - hi, floorY(), 1); face(C, S, P, a, 1); return go(C, run, a, xs[i], speed * 1.3); }));
    if (!came.every(Boolean)) return;
    const two = [G[4], G[3]], home = two.map((a) => a.x);
    for (let n = 0; n < 2; n++) {
      // a pretence of going in
      const near = [H.x - 8, H.x - 40];
      if (!(await Promise.all(two.map((a, i) => { face(C, S, P, a, 1); return go(C, run, a, near[i], 90); }))).every(Boolean)) return;
      cheer(5);
      const half = two[0];
      if (!(await C.move(half.el, [{ ...C.at(half, half.x, half.y), opacity: 1 }, { ...C.at(half, half.x, half.y), opacity: 0.45 }], 500))) return;
      half.el.style.opacity = ".45";
      if (!(await C.wait(700))) return;
      half.el.style.opacity = "";
      // back out, to dance once more
      if (!(await Promise.all(two.map((a, i) => { face(C, S, P, a, -1); return go(C, run, a, home[i], 90); }))).every(Boolean)) return;
      cheer(4);
      if (P.heat && !n && !(await porterSwap(C, run, S, ctx, P, two[0], -1))) return;
      if (!(await Promise.all(G.map((a, i) => turnBow(C, run, S, P, a, i * 100)))).every(Boolean)) return;
      cheer(0);
    }
    // the last time: in they go, and the doors shut
    cheer(4);
    const inside = await Promise.all(G.slice().reverse().map(async (a, i) => {
      if (!(await C.wait(i * 500))) return false;
      face(C, S, P, a, 1);
      return (await go(C, run, a, H.x, 130)) && fadeAway(C, a, 350);
    }));
    if (!inside.every(Boolean)) return;
    H.open(false);
    cheer(0);
    if (!(await C.wait(1400))) return;
    await Promise.all([H.a, ...F].map((a) => fadeAway(C, a, 700)));
  });
}

// The doors shut. waiting: a child comes up and looks up at them; after: a
// feather on the cobbles (it skips along in the wind).
async function doors(run, S, ctx, P, side) {
  return pass(run, { side, speed: 55 }, async (C) => {
    const W = innerWidth, H = houseAt(C, run, S, ctx, side);
    let f = null;
    if (P.feather) {
      f = C.actor(S.feather, "feather", { dress: (el) => { el.dataset.sfFixed = ""; } });
      const x = H.x - side * (S.house.w / 2 + 28);
      stand(C, f, x, 1, 800);
      if (P.wind >= 2) C.move(f.el, [C.at(f, x, floorY()), C.at(f, x - side * 20, floorY() - 16), C.at(f, x - side * 52, floorY()), C.at(f, x - side * 68, floorY() - 8), C.at(f, x - side * 90, floorY())], 3200, "ease-in-out", 900).then((ok) => { if (ok) f.x = x - side * 90; });
    }
    if (P.scene === "waiting") {
      const kid = hidden(figure(C, run, S, ctx, P, "c0", side)), at = H.x - side * (S.house.w / 2 + 10);
      if (!(await C.wait(700))) return;
      C.place(kid, side > 0 ? at - Math.min(260, W * 0.5) : at + Math.min(260, W * 0.5), floorY(), side);
      kid.el.style.opacity = "";
      if (!(await go(C, run, kid, at, 60))) return;
      C.pose(kid, 6, side);
      if (!(await C.wait(2200))) return;
      C.pose(kid, 7, side);
      if (!(await C.wait(1800))) return;
      C.pose(kid, 6, side);
      if (!(await C.wait(1400))) return;
      if (!(await go(C, run, kid, -side > 0 ? W + 20 : -20, 80))) return;
    } else if (!(await C.wait(P.feather ? 8000 : 9000))) return;
    await Promise.all([H.a, ...(f ? [f] : [])].map((a) => fadeAway(C, a, 900)));
  });
}

// ---- on the cards
// The fair: a stall and a roundabout, lamps from dusk.
function fairDecor(run, S, P, st) {
  const lamps = P.fair === "lamps";
  return [["fair", S.roundabout, "top-right", 2], ["fair-stall", S.stall, "top-left", 1]].map(([id, sp, zone]) => run.decorate({
    id, zone, w: sp.w, h: sp.h, inset: 10, sink: 3, data: { kind: P.fair },
    pick: (cards) => keepChoice(cards, st[id] || (st[id] = new Set()), 1, (c) => c.width >= sp.w + 30 && !(id === "fair-stall" && st.fair && st.fair.has(c.el) && cards.length > 1)),
    draw: (b) => {
      b.el.innerHTML = (lamps ? steadyGlowHtml(70, sp.w / 2, sp.h - 18, { opacity: 0.9 }) : "") + frameHtml(sp, 0, 0, 0, { foot: true });
      if (sp.n > 1) run.loop(b.el.querySelector("img"), sp.w, P.wind >= 2 ? 700 : 1100, sp.n);
    },
    grow: fadeIn, leave: fadeOut,
  }));
}
// People watching from the card tops.
function crowdDecor(run, S, ctx) {
  const look = LOOKS.of(ctx), acc = look.acc === "snow" ? "Snow" : look.acc === "shades" ? "Shades" : "";
  const cards = byTop(DECOR.forDecor(run.owner), (c) => c.width >= 100);
  if (!cards.length) return null;
  const want = innerWidth < 700 ? 2 : 4, step = Math.max(1, Math.floor(cards.length / want));
  const spots = [];
  for (let i = 0; i < cards.length && spots.length < want; i += step) spots.push({ el: cards[i].el, frac: [0.8, 0.15, 0.55, 0.9][spots.length % 4], frame: 0, who: ["p1", "c2", "p0", "c1"][spots.length % 4], flip: spots.length % 2 === 1 });
  const nameOf = (b) => spots.find((s) => s.el === b.card.el).who;
  return cardSpots(run, "crowd", spots, {
    h: S.p0.h, sprite: (b) => S[nameOf(b)],
    drawn: (b, s) => {
      const ov = acc && S[`${s.who}${acc}`];
      if (ov) b.el.querySelector("[data-spot] > div").insertAdjacentHTML("beforeend", imgHtml(ov, 0, 0, { style: `transform:translateX(${-(s.frame || 0) * ov.w}px)` }));
      if (look.acc === "umbrella") b.el.insertAdjacentHTML("beforeend", imgHtml(sharedArt().umbrella, s.x0 - b.x - 5, s.y0 - b.y - 16));
      if (look.glow) b.el.insertAdjacentHTML("afterbegin", glowHtml(36, s.cx - b.x, s.y0 - b.y + 16));
    },
  });
}
// The crowd waves now and then; on the way home it cheers and boos.
async function crowdLife(run, d, P, n) {
  const frames = P.scene === "rentree" ? [4, 0, 5, 0] : [4, 0, 0, 0];
  for (let i = 0; i < 14; i++) {
    if (!(await run.sleep(900)) || !d || d.dead) return;
    d.data.spots.forEach((s, j) => spotFrame(d, s, frames[(i + (P.scene === "rentree" ? 0 : j)) % frames.length]));
  }
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), P = plan(ctx), st = run.gy || (run.gy = { step: 0, decor: [], fairKind: null });
  const scene = P.opener && st.step % 3 === 0 ? P.opener : P.scene, side = st.step++ % 2 ? -1 : 1;
  if (st.fairKind !== P.fair || st.decor.some((d) => d.dead)) {
    for (const d of st.decor) if (!d.dead) DECOR.retire(d);
    st.decor = P.fair ? fairDecor(run, S, P, st) : [];
    st.fairKind = P.fair;
  }
  if (!(await run.settle(1500))) return;
  if (P.crowd && (!st.crowd || st.crowd.dead)) st.crowd = crowdDecor(run, S, ctx);
  else if (!P.crowd && st.crowd && !st.crowd.dead) { DECOR.retire(st.crowd); st.crowd = null; }
  if (st.crowd) crowdLife(run, st.crowd, P);
  if (scene === "sortie") await sortie(run, S, ctx, P, 1);
  else if (scene === "rigodon") await rigodon(run, S, ctx, P, side);
  else if (scene === "procession") await procession(run, S, ctx, P, side);
  else if (scene === "walk") await walk(run, S, ctx, P, side);
  else if (scene === "lanterns") await lanterns(run, S, ctx, P, side);
  else if (scene === "faircall") await faircall(run, S, ctx, P, side);
  else if (scene === "rentree") await rentree(run, S, ctx, P);
  else await doors(run, S, ctx, P, st.step % 4 < 2 ? 1 : -1);
  await run.sleep(900 + Math.random() * 600);
}

defineSeason({
  id: "gayant-fr",
  name: "Fêtes de Gayant",
  since: "0.3.4",
  aka: ["Gayant", "faire Gayant"],
  cultures: ["france"],
  date: DATE.weekdayOnOrAfter(7, 6, 0, 3), // the Sunday, Monday and Tuesday after 5 July
  region: ["Hauts-de-France"],
  parts: { lead: { days: 2 }, after: { days: 1 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    decor: { name: "the people watching", id: "crowd", min: 1 },
  },
  internals: { ART, GIANT, PERSON, CHILD, FOOL, HOUSE, LOW_DOOR, GY_PAL, sprites, plan, lineUp, sheetOf, GIANTS },
});
