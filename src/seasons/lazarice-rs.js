// lazarice-rs: Lazarice (the Serbs of Sirinićka Župa, Lazarus Saturday, Orthodox Easter − 8): girls in white with red at the waist come through a yard gate, sing to the household and are given eggs, sweets and coins; at dawn a mother dresses her daughter, at dusk the eggs go into a bowl, in the evening the girls are home
//
// Only what the research entry records: on Lazarus Saturday the girls go from
// house to house in costume and sing to the household (the heart), the hosts
// give eggs, sweets and coins, a mother dresses her daughter in the morning,
// and, in one source, two older girls sing facing each other while two small
// girls pass three times between them. The costume is told in two ways, so it
// is drawn plainly: a white blouse and skirt with a little red stitching, red
// at the waist, a headscarf. The eggs are plain. The show's own, not the
// sources': the yard with its gate, the tree and the house, the basket and the
// bowl, the small hours, dusk and evening, and everything the weather does.
//
// Left out: Lazarus (nobody plays him), any church or service, willow and
// bells (the national Vrbica of the same day has them), the words of any song.
//
// The scene comes from the phase of the day only (plan(ctx)); every sequence
// is complete alone and nothing is remembered but which yard was last.
//   small hours  ready   the mother hangs the white dress by the door and
//                        ties the red sash to it
//   dawn         dress   on the porch she ties the red at her daughter's
//                        waist and puts the headscarf on; friends come to the
//                        gate and they go out together
//   morning      round   in at the gate, the lady of the house comes out, the
//                        song, the passing of the two small girls, eggs,
//                        sweets and coins, out by the gate
//   afternoon    onward  the same without the passing, the basket fuller
//   dusk         home    the eggs go from the basket into a bowl; the girls go
//   evening      rest    one girl comes in at the gate and goes indoors, the
//                        plain eggs waiting in the bowl
// Weather: rain and storm: under the porch, the headscarves shaken at the
// gate; a storm or the exceptional: a quicker walk, a short song, no passing;
// wind: the red ends stream and petals blow; frost: breath; snow on heads and
// roofs; clear or partly: the tree in blossom; fog and storm: the window lit.

// ---- palette: PAL plus the show's own colours (red is the only strong one;
// no blue anywhere)
const LZ_PAL = {
  ...PAL,
  C: "#ece3cc", // the headscarf
  H: "#c9c3b2", // the shade of white cloth
  R: "#c4262c", // the red at the waist
  D: "#8c1a20", // its shade and the stitching
  p: "#f4a9c4", // blossom
  x: "#7a5230", // wood
  X: "#54381f", // dark wood
  t: "#d9a866", // the house wall
  T: "#b5854a", // its shade
  V: "#9a4632", // roof tiles
  Q: "#722f22", // their shade
  z: "#5d5248", // an unlit window
  Z: "#ffd98a", // a lit one
  Y: "#6fbf5a", // new leaves
  j: "#f3ead5", // an egg
  J: "#c9b995", // its shade
  m: "#3d2b20", // the dark indoors
  q: "#a8663a", // the clay bowl
  i: "#e0b35a", // wicker
  I: "#a97c2e",
};

// ---- the girls: older 12 × 20, small 10 × 15, facing right.
// Frames: walk 0–3, jump 4, slip 5, stand 6, sing 7, wave 8, reach 9.
const FR = { jump: 4, slip: 5, stand: 6, sing: 7, wave: 8, reach: 9 };
const LEGS = {
  big: [
    ["...ww..ww...", "..kk....kkk."], ["....wwww....", "....kkkk...."], ["...ww..ww...", "..kkk..kk..."], ["....wwww....", "....kkk....."],
    ["..ww....ww..", ".kk......kk."], [".ww......ww.", "kk........kk"], ["...ww..ww...", "...kk..kkk.."],
  ],
  small: [
    ["..ww..ww..", ".kk...kkk."], ["...wwww...", "...kkkk..."], ["..ww..ww..", ".kkk..kk.."], ["...wwww...", "...kkk...."],
    [".ww....ww.", "kk......kk"], [".ww....ww.", "kk......kk"], ["..ww..ww..", "..kk..kk.."],
  ],
};
const legsOf = (size, f) => LEGS[size][f < 6 ? f : 6];
// o: scarf, sash (both default true), wind (the red ends stream behind).
// pose: the frame's arm and mouth.
function girlFrame(size, f, o = {}) {
  const big = size === "big", W = big ? 12 : 10, scarf = o.scarf !== false, sash = o.sash !== false;
  const g = grid(W, big ? 20 : 15), [P, H, V] = pen(g);
  const sing = f === FR.sing;
  // head
  const ox = big ? 0 : -1;
  H(4 + ox, 7 + ox, 0, scarf ? "C" : "a");
  H(3 + ox, 8 + ox, 1, scarf ? "C" : "a");
  if (scarf) { H(3 + ox, 8 + ox, 1, "C"); H(6 + ox, 8 + ox, 2, "D"); }
  const faceTop = 2, faceH = big ? 4 : 4;
  for (let y = faceTop; y < faceTop + faceH; y++) {
    H(3 + ox, 5 + ox, y, scarf ? "C" : "a");
    H(6 + ox, 9 + ox, y, "s");
  }
  if (scarf) { H(6 + ox, 8 + ox, 2, "a"); P(9 + ox, 2, "s"); H(3 + ox, 4 + ox, 5, "a"); P(2 + ox, 5, "C"); P(2 + ox, 6, "C"); }
  else { H(6 + ox, 8 + ox, 2, "a"); }
  P(8 + ox, 3, "k");
  if (sing) { P(8 + ox, 5, "D"); P(9 + ox, 5, "D"); } else P(9 + ox, 5, "s");
  H(6 + ox, 7 + ox, 6, "s"); // the chin and neck
  // the braid down the back, a red ribbon at its end
  const braidEnd = big ? 10 : 8;
  for (let y = 6; y <= braidEnd; y++) P(3 + ox, y, "a");
  P(3 + ox, braidEnd + 1, "R");
  // blouse
  const top = 7, waist = big ? 12 : 9;
  for (let y = top; y < waist; y++) H(4 + ox, 8 + ox, y, "w");
  P(4 + ox, top, "a");
  // the arm
  const cuff = (x, y) => { P(x, y, "D"); };
  if (f === FR.reach) { H(7 + ox, 9 + ox, top + 1, "H"); cuff(10 + ox, top + 1); P(W - 1, top + 1, "s"); }
  else if (sing) { P(7 + ox, top + 1, "H"); P(8 + ox, top + 2, "H"); cuff(9 + ox, top + 2); P(9 + ox, top + 1, "s"); }
  else if (f === FR.wave) { P(8 + ox, top, "H"); P(9 + ox, top - 1, "H"); cuff(10 + ox, top - 2); P(10 + ox, top - 3, "s"); }
  else if (f === FR.jump || f === FR.slip) { H(8 + ox, 9 + ox, top, "H"); P(10 + ox, top - 1, "s"); P(2 + ox, top, "H"); P(1 + ox, top - 1, "s"); }
  else { V(7 + ox, top + 1, waist - 2, "H"); cuff(7 + ox, waist - 1); P(7 + ox, waist, "s"); }
  // the red at the waist
  const belt = big ? 2 : 1;
  if (sash) {
    H(3 + ox, 8 + ox, waist, "R");
    if (big) { H(3 + ox, 8 + ox, waist + 1, "R"); P(5 + ox, waist + 1, "D"); }
    if (o.wind) { H(0, 2 + ox, waist, "R"); H(0, 1 + ox, waist + 2, "D"); P(2 + ox, waist + 1, "R"); P(0, waist - 1, "R"); }
    else { V(4 + ox, waist + belt, waist + (big ? 5 : 2), "R"); P(4 + ox, waist + (big ? 6 : 3), "D"); }
  } else {
    for (let y = waist; y < waist + belt; y++) H(4 + ox, 8 + ox, y, "w");
  }
  // the skirt, flaring, a line of red stitching near the hem
  const s0 = waist + belt, s1 = (big ? 20 : 15) - 3;
  for (let y = s0; y <= s1; y++) {
    const spread = Math.min(2, Math.floor((y - s0 + 1) / 2));
    const x0 = 4 + ox - spread, x1 = 8 + ox + spread;
    for (let x = x0; x <= x1; x++) if (g[y][x] !== "R" && g[y][x] !== "D") P(x, y, y === s1 - 1 && x % (big ? 2 : 3) === 0 ? "R" : x === x0 ? "H" : "w");
  }
  legsOf(size, f).forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, s1 + 1 + i, c); }));
  return out(g);
}
const girlSheet = (size, o) => Array.from({ length: 10 }, (_, f) => girlFrame(size, f, o));

// ---- the grown women, 13 × 23, facing right: the lady of the house and the
// mother, in plain village clothes. Role letters: K headscarf, W blouse,
// Q skirt, A apron. Frames as the girls'.
function womanFrame(f) {
  const g = grid(13, 23), [P, H, V] = pen(g);
  H(4, 8, 0, "K"); H(3, 9, 1, "K");
  for (let y = 2; y <= 5; y++) { H(3, 5, y, "K"); H(6, 9, y, "s"); }
  H(6, 8, 2, "a"); P(9, 2, "s"); P(8, 3, "k"); P(9, 4, "s");
  P(2, 5, "K"); P(2, 6, "K"); H(3, 4, 6, "K"); H(6, 7, 6, "s");
  for (let y = 7; y <= 12; y++) H(3, 9, y, "W");
  if (f === FR.reach) { H(8, 11, 9, "H"); P(12, 9, "s"); H(8, 10, 10, "H"); }
  else if (f === FR.wave) { P(9, 8, "H"); P(10, 7, "H"); P(11, 6, "H"); P(11, 5, "s"); P(11, 4, "s"); }
  else if (f === FR.sing) { P(8, 9, "H"); P(9, 10, "H"); P(9, 9, "s"); P(10, 9, "s"); }
  else { V(8, 8, 12, "H"); P(8, 13, "s"); }
  H(3, 9, 13, "A");
  for (let y = 14; y <= 20; y++) {
    const s = y > 17 ? 1 : 0;
    H(3 - s, 9 + s, y, "Q");
    if (y <= 19) H(6, 8, y, "A");
  }
  const legs = [["..kk....kk...", ".kkk....kkk.."], ["....kkkk.....", "....kkkk....."], ["...kk...kk...", "...kkk..kkk.."], ["....kkk......", "....kkkk....."],
    ["..kk.....kk..", ".kk.......kk."], [".kk.......kk.", "kk.........kk"], ["...kk..kk....", "...kkk.kkk..."]][f < 6 ? f : 6];
  legs.forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 21 + i, c); }));
  return out(g);
}
const WOMAN = Array.from({ length: 10 }, (_, f) => womanFrame(f));
const HOST_PAL = { ...LZ_PAL, K: "#4f7a4a", W: "#e8dcc4", Q: "#5f6b3c", A: "#3a3230" };
const MOTHER_PAL = { ...LZ_PAL, K: "#8a4a6a", W: "#e8dcc4", Q: "#4a3a34", A: "#8a6a3a" };

// ---- the yard: gate, fence, a tree behind it, the house with its porch. 120
// × 44 art px (240 × 88 on screen). The gate is at the left, the house at the
// right (mirrored when the girls come from the right).
const YW = 120, YH = 44;
const GATE_X = 10, DOOR_X = 94, WINDOW_X = 109; // art px, the middles
function yardFrame(open, door, blossom) {
  const g = grid(YW, YH), [P, H, V] = pen(g);
  // the tree behind the fence
  for (let y = 18; y < YH - 1; y++) H(31, 34, y, y % 7 === 3 ? "X" : "x");
  P(30, 24, "x"); P(29, 23, "x"); P(35, 28, "x"); P(36, 27, "x");
  const crown = (cx, cy, rx, ry) => {
    for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) {
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1) continue;
      // clumps of two pixels, scattered (no stripes)
      const n = Math.abs(Math.imul((x >> 1) * 73856093 ^ (y >> 1) * 19349663, 2654435761) >> 24) % 12;
      P(x, y, blossom ? (n < 3 ? "n" : n === 3 ? "e" : "p") : n < 2 ? "Y" : "e");
    }
  };
  crown(26, 14, 9, 8); crown(39, 12, 10, 9); crown(32, 9, 9, 8);
  // the fence: low pickets and two rails
  for (let x = 21; x <= 79; x += 6) { P(x, 33, "l"); for (let y = 34; y < YH; y++) { P(x, y, "l"); P(x + 1, y, "i"); } }
  H(19, 81, 36, "x"); H(19, 81, 41, "x");
  // the gate: two posts with caps, a leaf of pickets that swings open
  for (const x of [1, 17]) for (let y = 15; y < YH; y++) { P(x, y, "x"); P(x + 1, y, "x"); P(x + 2, y, "X"); }
  // a little roof over the gate
  H(0, 20, 14, "Q"); H(1, 19, 13, "V"); H(3, 17, 12, "V"); H(6, 14, 11, "Q");
  for (let x = 2; x <= 18; x += 3) P(x, 13, "Q");
  if (!open) {
    for (let x = 5; x <= 14; x += 3) { P(x, 27, "i"); for (let y = 28; y < YH - 1; y++) { P(x, y, "i"); P(x + 1, y, "l"); } }
    H(4, 16, 31, "X"); H(4, 16, 39, "X"); line(g, 4, 38, 16, 32, "X");
  } else {
    for (let y = 29; y < YH - 1; y++) { P(4, y, "i"); P(5, y, "l"); }
    H(4, 5, 31, "X"); H(4, 5, 39, "X");
  }
  // the house: whitened ochre wall, tiled roof, a porch over the yard side
  for (let y = 15; y < YH; y++) { H(82, 118, y, y >= YH - 3 ? "T" : "t"); P(118, y, "T"); }
  for (let y = 3; y <= 14; y++) H(92 - (y - 3), Math.min(119, 108 + (y - 3)), y, y % 3 === 0 ? "Q" : "V");
  H(78, 119, 15, "Q");
  V(106, 1, 4, "Q"); V(107, 1, 5, "Q"); H(105, 108, 1, "X"); // the chimney
  for (let x = 40; x <= 81; x++) { const y = 14 + Math.floor((81 - x) / 16); V(x, y, y + 2, x % 4 === 0 ? "Q" : "V"); P(x, y + 3, "X"); }
  V(43, 20, YH - 1, "x"); V(44, 20, YH - 1, "X"); // the porch post
  // the door
  H(87, 101, 17, "X"); V(87, 17, YH - 1, "X"); V(101, 17, YH - 1, "X");
  for (let y = 18; y < YH; y++) H(88, 100, y, door ? "m" : "x");
  if (!door) { V(91, 19, YH - 2, "X"); V(95, 19, YH - 2, "X"); V(98, 19, YH - 2, "X"); P(90, 31, "y"); }
  else V(100, 18, YH - 1, "x");
  // the window
  H(104, 115, 21, "X"); H(103, 116, 33, "x");
  for (let y = 22; y <= 32; y++) { P(104, y, "X"); P(115, y, "X"); H(105, 114, y, "z"); }
  V(109, 22, 32, "X"); H(105, 114, 27, "X");
  return out(g);
}
const YARD = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => yardFrame(f & 1, f & 2, f & 4));
const yardIndex = (gate, door, blossom) => (gate ? 1 : 0) + (door ? 2 : 0) + (blossom ? 4 : 0);
// the lit panes (over the window) and the snow lying on roofs, caps and rails
const PANES = [Array.from({ length: 11 }, (_, y) => (y === 5 ? "XXXXXXXXXX" : "ZZZZXZZZZZ"))];
function yardSnow() {
  const rows = yardFrame(0, 0, 0), g = grid(YW, YH), [P] = pen(g);
  for (let x = 0; x < YW; x++) {
    if (x >= 18 && x <= 50) continue; // the tree keeps its crown
    for (let y = 0; y < YH; y++) if (rows[y][x] !== ".") { P(x, y, "n"); if (rows[y][x] === "V" || rows[y][x] === "Q") P(x, y + 1, "n"); break; }
  }
  return out(g);
}

// ---- the things
const EGGS = [".jj...jj.", "jjjj.jjjj", "jjjJ.jjjJ", ".JJ...JJ."];
const SWEET = ["R.yyyy.R", "RRyRyyRR", "R.yyyy.R"];
const COINS = [".yy....", "yyyy.yy", "yIIy.yy", ".yy...."];
// The basket, 9 × 9: 0 empty, 1 eggs, 2 and sweets, 3 and coins, 4 heaped.
function basketFrame(n) {
  const g = grid(9, 9), [P, H] = pen(g);
  H(3, 5, 0, "I"); P(2, 1, "I"); P(6, 1, "I"); P(1, 2, "I"); P(7, 2, "I"); P(1, 3, "I"); P(7, 3, "I");
  for (let y = 5; y <= 8; y++) for (let x = y > 6 ? 2 : 1; x <= (y > 6 ? 6 : 7); x++) P(x, y, (x + y) % 2 ? "i" : "I");
  H(0, 8, 4, "I");
  if (n >= 1) { H(1, 2, 3, "j"); P(2, 2, "j"); H(3, 4, 3, "j"); }
  if (n >= 2) { H(5, 6, 3, "R"); P(5, 2, "y"); }
  if (n >= 3) { P(7, 3, "y"); P(4, 2, "y"); }
  if (n >= 4) { H(3, 4, 1, "j"); H(5, 6, 2, "j"); P(6, 1, "R"); P(3, 2, "j"); }
  return out(g);
}
const BASKET = [0, 1, 2, 3, 4].map(basketFrame);
// The bowl on its stool, 14 × 16: 0 empty, 1 with plain eggs.
function bowlFrame(full) {
  const g = grid(14, 16), [P, H, V] = pen(g);
  H(1, 12, 8, "l"); H(1, 12, 9, "x"); V(2, 10, 15, "x"); V(11, 10, 15, "x"); H(3, 10, 13, "X");
  H(1, 12, 4, "q"); H(2, 11, 5, "q"); H(3, 10, 6, "q"); H(4, 9, 7, "q"); H(2, 11, 6, "q");
  if (full) { for (const [x, y] of [[2, 2], [5, 1], [8, 2], [4, 3], [7, 3], [10, 3]]) { H(x, x + 1, y, "j"); H(x, x + 1, y + 1, "j"); P(x + 1, y + 1, "J"); } }
  return out(g);
}
const BOWL = [0, 1].map(bowlFrame);
// The white dress hung out, 13 × 20: 0 without the red, 1 with it tied on.
function dressFrame(sash) {
  const g = grid(13, 20), [P, H, V] = pen(g);
  P(6, 0, "X"); P(6, 1, "X"); P(5, 2, "X"); H(2, 10, 3, "x");
  for (let y = 4; y <= 7; y++) H(3, 9, y, "w");
  for (const x of [1, 11]) { V(x, 4, 9, "w"); P(x, 9, "R"); }
  H(2, 2, 4, "w"); H(10, 10, 4, "w");
  for (let y = 8; y <= 19; y++) { const s = Math.min(3, Math.floor((y - 7) / 3)); H(4 - s, 8 + s, y, y === 17 ? "H" : "w"); if (y === 17) for (let x = 4 - s; x <= 8 + s; x += 2) P(x, y, "R"); }
  P(6, 4, "R"); P(6, 6, "R");
  if (sash) { H(2, 10, 9, "R"); H(3, 9, 10, "R"); V(4, 11, 15, "R"); P(4, 16, "D"); V(7, 11, 13, "D"); }
  return out(g);
}
const DRESS = [0, 1].map(dressFrame);
const SASH = ["RRRRRRR", "R.....R", "R.....D", "D......"];
const NOTE = [
  ["...yy.", "...y.y", "...y..", "...y..", ".yyy..", "yyyy..", ".yy..."],
  [".yyyyy", ".y...y", ".y...y", ".y...y", "yy..yy", "yy..yy", "......"],
];

const snowOf = (frames, pal) => ({ frames: snowTop(frames, { rel: true, maxRow: 2 }), ring: false, pal });
const SHEETS = {
  big: girlSheet("big", {}), bigWind: girlSheet("big", { wind: true }),
  small: girlSheet("small", {}), smallWind: girlSheet("small", { wind: true }),
  bare: girlSheet("big", { scarf: false, sash: false }), sashed: girlSheet("big", { scarf: false }),
};
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([k, frames]) => [k, { frames, pal: LZ_PAL }])),
  bigSnow: snowOf(SHEETS.big, LZ_PAL), smallSnow: snowOf(SHEETS.small, LZ_PAL),
  host: { frames: WOMAN, pal: HOST_PAL }, mother: { frames: WOMAN, pal: MOTHER_PAL },
  womanSnow: snowOf(WOMAN, LZ_PAL),
  yard: { frames: YARD, pal: LZ_PAL },
  yardSnow: { frames: [yardSnow()], ring: false, pal: LZ_PAL },
  panes: { frames: PANES, ring: false, pal: LZ_PAL },
  eggs: { frames: [EGGS], pal: LZ_PAL },
  sweet: { frames: [SWEET], pal: LZ_PAL },
  coins: { frames: [COINS], pal: LZ_PAL },
  basket: { frames: BASKET, pal: LZ_PAL },
  bowl: { frames: BOWL, pal: LZ_PAL },
  dress: { frames: DRESS, pal: LZ_PAL },
  sash: { frames: [SASH], pal: LZ_PAL },
  note0: { frames: [NOTE[0]], pal: LZ_PAL }, note1: { frames: [NOTE[1]], pal: LZ_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["ready", "dress", "round", "onward", "home", "rest"];
// The cast of a scene: lead (an older girl who goes furthest in), two small
// ones, the other older one; a grown woman.
const CAST = { ready: ["mother"], dress: ["mother", "daughter", "a", "s1"], round: ["a", "s1", "s2", "b", "host"], onward: ["a", "s1", "s2", "b", "host"], home: ["a", "s1", "s2", "b", "mother"], rest: ["daughter", "mother"] };
// Where a girl stands in the yard (art px from the gate end): in the open
// yard, or under the porch in the rain; the host comes to host.
const SPOTS = {
  open: { a: 26, s1: 37, s2: 48, b: 64, host: 79 },
  porch: { a: 45, s1: 54, s2: 63, b: 73, host: 89 },
};
const BASKETS = { round: [0, 3], onward: [3, 4], home: [4, 0] };
function sceneOf(ctx) {
  return ["ready", "dress", "round", "onward", "home", "rest"][cell(ctx)];
}
function plan(ctx) {
  const scene = sceneOf(ctx), f = ctx.family, wild = WILD(f), wet = f === "rain" || f === "storm";
  const look = LOOKS.of(ctx);
  return {
    scene, cast: CAST[scene], spots: wet ? "porch" : "open", wet,
    pass: scene === "round" && !wild, // the two small girls pass between the older two
    song: wild || f === "rain" ? 2200 : 3600,
    wind: windOf(ctx) >= 2, blossom: f === "clear" || f === "partly",
    lit: scene === "ready" || scene === "home" || scene === "rest" || f === "fog" || f === "storm",
    snow: f === "snow", breath: ctx.band === "freezing",
    speed: Math.round(70 * (look.hurry ? LOOKS.HURRY : 1) * (ctx.band === "hot" ? 0.85 : 1)),
    basket: BASKETS[scene] || null,
    bowl: scene === "rest" ? 1 : scene === "home" ? 0 : null,
  };
}

// ---- the yard on a card
const YARDS = { id: "yard" }; // data-sf-decor
const W_PX = (YW + 2) * 2, SPOT = { w: W_PX, up: (YH + 2) * 2 };
const MIN_W = W_PX + 16;
// Extra pictures in the yard: a box's left and top are the yard sprite's.
// art (x, y) → px in the box, mirrored with the yard.
const atArt = (s, x, w) => (s.flip ? W_PX - 2 * (x + 1) - w / 2 : 2 * (x + 1) - w / 2);
function yardExtras(S, s, left, top) {
  let html = "";
  const put = (sp, f, x, y, attrs, o) => { html += frameHtml(sp, f, left + atArt(s, x, sp.w), top + 2 * y, { attrs, flip: s.flip, ...o }); };
  if (s.snow) put(S.yardSnow, 0, (YW - 1) / 2, 0, "data-snow");
  if (s.lit) { put(S.panes, 0, WINDOW_X, 22, "data-pane"); html += steadyGlowHtml(46, left + atArt(s, WINDOW_X, 0), top + 2 * 28, { opacity: 0.5 }); }
  if (s.bowl != null) put(S.bowl, s.bowl, 76, 28, `data-bowl="${s.bowl}"`);
  if (s.dress != null) put(S.dress, s.dress, 70, 18, `data-dress="${s.dress}"`);
  return html;
}
const spotOfBox = (box) => box.data.spots.find((k) => k.el === box.card.el) || {};
function drawYard(run, S, s) {
  return cardSpots(run, YARDS.id, [s], {
    h: (YH + 2) * 2, sink: 2, sprite: () => S.yard,
    drawn: (box, sp) => { box.el.insertAdjacentHTML("beforeend", yardExtras(S, spotOfBox(box), sp.x0 - box.x, box.h - (YH + 2) * 2)); },
  });
}
// The yard's handle: change what shows (gate, door, bowl, dress) and where
// things are on the screen.
function yardOf(run, st, S, s, stage) {
  const frame = () => yardIndex(s.gate, s.door, s.blossom);
  const redraw = () => {
    s.frame = frame();
    if (stage) { stage.innerHTML = frameHtml(S.yard, s.frame, 0, 0, { attrs: "data-spot", flip: s.flip }) + yardExtras(S, s, 0, 0); return; }
    DECOR.redraw(st.yard);
  };
  return {
    s, stage, frame,
    set(o) { Object.assign(s, o); redraw(); },
    // the screen x of an art px (from the gate end), and the sprite's top
    x: (xa) => (s.flip ? s.x0 + W_PX - 2 * (xa + 1) : s.x0 + 2 * (xa + 1)),
    y: (ya) => s.y0 + 2 * (ya + 1),
  };
}
// The yard for a window: on one of the two best cards, turn and turn about
// (the next house, the second one mirrored); else along the bottom edge. A
// yard already on the chosen card stays where it is.
function placeYard(run, st, S, p) {
  const cards = blankFirst(upperCards(DECOR.forPass(run.owner), MIN_W, 0.9), SPOT);
  const list = keepChoice(cards, new Set(), 2, () => true, SPOT);
  const i = list.length ? st.n % list.length : 0, card = list[i] || null, flip = i === 1;
  const s = { el: card && card.el, frac: flip ? 0 : 1, flip, gate: false, door: false, blossom: p.blossom, lit: p.lit, snow: p.snow, bowl: p.bowl, dress: p.scene === "ready" ? 0 : null };
  s.frame = yardIndex(false, false, p.blossom);
  const old = st.yard && !st.yard.dead ? st.yard.data.spots[0] : null;
  if (old && card && old.el === card.el && old.flip === flip) {
    Object.assign(old, s);
    DECOR.redraw(st.yard);
    return { card, s: old };
  }
  if (st.yard && !st.yard.dead) DECOR.retire(st.yard);
  st.yard = card ? drawYard(run, S, s) : null;
  return { card, s };
}
// Without a card wide enough: the yard stands on the screen's bottom edge.
function stageYard(run, S, s) {
  const el = document.createElement("div");
  el.dataset.sfStageYard = "";
  const x0 = Math.round((innerWidth - W_PX) / 2), y0 = innerHeight - (YH + 2) * 2 + 2;
  el.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${W_PX}px;height:${(YH + 2) * 2}px`;
  run.stage.appendChild(el);
  Object.assign(s, { x0, y0 });
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  return el;
}

// ---- the figures
const KIND = { a: "big", b: "big", s1: "small", s2: "small", daughter: "big", host: "host", mother: "mother" };
const ACTOR = { a: { name: "lazarka" }, b: { name: "lazarka" }, s1: { name: "lazarka" }, s2: { name: "lazarka" }, daughter: { name: "daughter" }, host: { name: "host" }, mother: { name: "mother" } }; // data-sf-actor
const isGirl = (who) => who !== "host" && who !== "mother";
function figure(X, who) {
  const { C, S, run, look, P } = X, kind = KIND[who], girl = isGirl(who);
  const art = girl ? S[kind + (P.wind ? "Wind" : "")] : S[kind];
  const a = C.actor(art, ACTOR[who].name, {
    speed: girl ? P.speed : P.speed * 0.9,
    dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S[girl ? (kind === "small" ? "smallSnow" : "bigSnow") : "womanSnow"] }, mouth: [6, girl && kind === "small" ? 8 : 11] }),
  });
  a.el.dataset.who = who;
  return { a, who, kind, girl };
}
const stand = (X, m, d = m.a.d) => X.C.pose(m.a, FR.stand, d);
// A note rising from a singer's mouth, held under the keep-clear line.
function note(X, m, f) {
  const a = m.a, sp = X.S[`note${f}`], at = actorAt(a.el);
  const up = Math.max(4, Math.min(24, at ? at.top - sp.h - KEEP.y - 2 : 24));
  rise(X.run, a.el, sp, a.w / 2 + 4, 6, { cls: "lz-note", up, ms: 1500, dx: (Math.random() - 0.3) * 10 });
}
// The song: the singers' mouths open and close, notes rise, they sway.
async function sing(X, list, ms) {
  const { C, run } = X, step = 420, n = Math.max(3, Math.round(ms / step));
  for (let k = 0; k < n; k++) {
    list.forEach((m, i) => C.pose(m.a, (k + i) % 3 === 2 ? FR.stand : FR.sing, m.a.d));
    list.forEach((m, i) => bob(run, m.a, [0, -2, 0], { duration: step, delay: i * 40 }));
    note(X, list[k % list.length], k % 2);
    if (X.P.breath) breath(run, list[k % list.length].a.x + list[k % list.length].a.d * 8, list[k % list.length].a.y - list[k % list.length].a.h + 14, X.C.tied ? undefined : { fixed: true });
    if (!(await C.wait(step))) return false;
  }
  list.forEach((m) => stand(X, m));
  return true;
}

// ---- the walking
// Girls in from the gate end to their spots, the one going furthest first.
async function comeIn(X, list, spots, stagger = 450) {
  const { C, Y, L, d } = X;
  const order = list.slice().sort((m, n) => spots[n.who] - spots[m.who]);
  let opened = false;
  const done = await Promise.all(order.map((m, i) => C.wait(i * stagger).then(async (go) => {
    if (!go) return false;
    if (!(await (X.P.drop ? C.drop(m.a, L, L.x0, d) : C.move(m.a.el, [{ ...C.at(m.a, L.x0, L.y), opacity: 0 }, { ...C.at(m.a, L.x0, L.y), opacity: 1 }], 300).then((ok) => { if (ok) C.place(m.a, L.x0, L.y, d); return ok; })))) return false;
    C.place(m.a, L.x0, L.y, d);
    if (!(await C.walk(m.a, L, Y.x(GATE_X) - d * 18))) return false;
    if (!opened) { opened = true; Y.set({ gate: true }); }
    if (!(await C.walk(m.a, L, Y.x(spots[m.who])))) return false;
    stand(X, m, d);
    return true;
  })));
  return done.every(Boolean);
}
// Out by the gate the way they came, nearest the gate first.
async function goOut(X, list, spots, o = {}) {
  const { C, Y, L, d } = X;
  const order = list.slice().sort((m, n) => spots[m.who] - spots[n.who]);
  const done = await Promise.all(order.map((m, i) => C.wait(i * 420).then(async (go) => {
    if (!go) return false;
    if (!(await C.walk(m.a, L, Y.x(GATE_X) - d * 6))) return false;
    if (o.shake) await shake(X, m);
    if (!(await C.walk(m.a, L, L.x0))) return false;
    if (!L.c) return C.move(m.a.el, [{ ...C.at(m.a, m.a.x, m.a.y), opacity: 1 }, { ...C.at(m.a, m.a.x - d * 20, m.a.y), opacity: 0 }], 350);
    return routeStepOut({ C, L }, m.a, -d, 0);
  })));
  return done.every(Boolean);
}
// The wet headscarf shaken at the gate: a wriggle and a few drops.
async function shake(X, m) {
  const { C, run } = X;
  C.pose(m.a, FR.wave, m.a.d);
  bob(run, m.a, [0, -3, 3, -3, 3, 0], 420, "X");
  puff(run, m.a.x, m.a.y - m.a.h + 8, { n: 5, spread: 16, colour: "#dfe8ee", ms: 520, ...(C.tied ? {} : { fixed: true }) });
  return C.wait(380);
}
// A grown woman comes out of the door to a spot, or goes back in.
async function comeOut(X, m, xa) {
  const { C, Y, L, d } = X;
  Y.set({ door: true });
  C.place(m.a, Y.x(DOOR_X), L.y, -d);
  if (!(await throughDoor(C, m.a, Y.x(DOOR_X), true, { d: -d, stand: FR.stand }))) return false;
  return C.walk(m.a, L, Y.x(xa)).then((ok) => { if (ok) stand(X, m, -d); return ok; });
}
async function goIn(X, m) {
  const { C, Y, L } = X;
  if (!(await throughDoor(C, m.a, Y.x(DOOR_X), false, { L, stand: FR.stand }))) return false;
  Y.set({ door: false });
  return true;
}
// A thing handed over: held out in the woman's hand a moment, then into the
// basket the girl holds.
async function give(X, host, girl, sp) {
  const { C } = X, hand = onActor(host.a, [27, 20]), basket = onActor(girl.a, [27, 24]);
  C.pose(host.a, FR.reach, host.a.d);
  C.pose(girl.a, FR.reach, girl.a.d);
  const ok = await C.toss(sp, 0, { x: hand.x, y: hand.y + sp.h / 2 }, { x: basket.x, y: basket.y }, 14, 520, { wait: 560, attrs: "data-sf-gift" });
  if (ok && girl.basket) { girl.bf = Math.min(4, girl.bf + 1); setFrame(girl.basket, X.S.basket, girl.bf); }
  stand(X, host);
  return ok;
}
const BASKET_X = 16; // px in her box: in front of her
function basketOn(X, m, f) {
  m.bf = f;
  m.basket = wearFrame(m.a.el, X.S.basket, BASKET_X, 18, "basket", f);
}

// ---- the scenes (each a script on the yard; false once halted)
const roundScene = async (X, M, pass) => {
  const { C, P, Y } = X, host = M.find((m) => m.who === "host"), girls = M.filter((m) => m.girl);
  const by = Object.fromEntries(M.map((m) => [m.who, m])), spots = { ...SPOTS[P.spots] };
  basketOn(X, by.b, P.basket[0]);
  if (!(await comeIn(X, girls, spots))) return false;
  if (!(await comeOut(X, host, spots.host))) return false;
  C.pose(host.a, FR.sing, host.a.d); // listening, a hand to her heart
  if (!(await sing(X, girls, P.song))) return false;
  if (pass) {
    const { a, b, s1, s2 } = by, L = X.L, d = X.d;
    stand(X, a, d); stand(X, b, -d);
    b.basket.style.left = "-10px"; // behind her while the small ones pass
    let at1 = spots.s1, at2 = spots.s2;
    for (let i = 0; i < 3; i++) { // the two small ones pass three times between the older two
      [at1, at2] = [at2, at1];
      s1.a.el.style.zIndex = "2";
      note(X, a, i % 2); note(X, b, (i + 1) % 2);
      C.pose(a.a, FR.sing, d); C.pose(b.a, FR.sing, -d);
      const both = await Promise.all([C.walk(s1.a, L, Y.x(at1), 46), C.walk(s2.a, L, Y.x(at2), 46)]);
      if (!both.every(Boolean)) return false;
    }
    stand(X, a, d); stand(X, b, d);
    b.basket.style.left = `${BASKET_X}px`;
    stand(X, s1, d); stand(X, s2, d);
    spots.s1 = at1;
    spots.s2 = at2;
  }
  // the lady of the house steps up to the girl with the basket
  if (!(await C.walk(host.a, X.L, Y.x(spots.b + 17)))) return false;
  stand(X, host, -X.d);
  stand(X, by.b, X.d);
  for (const sp of [X.S.eggs, X.S.sweet, X.S.coins]) {
    if (!(await give(X, host, by.b, sp))) return false;
    if (!(await C.wait(120))) return false;
  }
  girls.forEach((m) => C.pose(m.a, FR.wave, m.a.d));
  C.pose(host.a, FR.wave, -X.d);
  if (!(await C.wait(600))) return false;
  if (!(await goOut(X, girls, spots, { shake: P.wet }))) return false;
  Y.set({ gate: false });
  if (!(await C.walk(host.a, X.L, Y.x(DOOR_X - 9)))) return false;
  return goIn(X, host);
};
const BEATS = {
  // the small hours: the dress is hung by the door and the red tied to it
  async ready(X, M) {
    const { C, S, Y, d } = X, [mother] = M;
    if (!(await comeOut(X, mother, 81))) return false;
    stand(X, mother, -d);
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.wait(1600))) return false;
    stand(X, mother, -d);
    if (!(await C.wait(700))) return false;
    const hand = onActor(mother.a, [28, 22]), to = { x: Y.x(70), y: Y.y(29) };
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.toss(S.sash, 0, hand, to, 8, 600, { wait: 800 }))) return false;
    Y.set({ dress: 1 });
    stand(X, mother, -d);
    if (!(await C.wait(1900))) return false;
    if (!(await C.walk(mother.a, X.L, Y.x(DOOR_X - 9)))) return false;
    return goIn(X, mother);
  },
  // dawn: the red at her daughter's waist, the headscarf, friends at the gate
  async dress(X, M) {
    const { C, S, Y, L, d } = X, [mother, girl, a, s1] = M;
    C.swap(girl.a, S.bare);
    Y.set({ door: true });
    C.place(girl.a, Y.x(DOOR_X), L.y, -d);
    if (!(await throughDoor(C, girl.a, Y.x(DOOR_X), true, { d: -d, stand: FR.stand }))) return false;
    if (!(await C.walk(girl.a, L, Y.x(58)))) return false;
    stand(X, girl, d);
    if (!(await comeOut(X, mother, 78))) return false;
    stand(X, mother, -d);
    if (!(await C.wait(400))) return false;
    // the red at the waist, held out and tied on
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.toss(S.sash, 0, onActor(mother.a, [28, 22]), { x: girl.a.x, y: girl.a.y - 14 }, 10, 560, { wait: 900, attrs: "data-sf-gift" }))) return false;
    C.swap(girl.a, S.sashed);
    stand(X, mother, -d);
    if (!(await C.wait(600))) return false;
    C.pose(mother.a, FR.reach, -d);
    if (!(await C.wait(900))) return false;
    C.swap(girl.a, S.big);
    stand(X, mother, -d);
    C.pose(girl.a, FR.wave, d);
    if (!(await C.wait(700))) return false;
    stand(X, girl, -d);
    if (!(await comeIn(X, [a, s1], { a: 27, s1: 39 }, 500))) return false;
    C.pose(a.a, FR.wave, d); C.pose(s1.a, FR.wave, d);
    if (!(await C.walk(girl.a, L, Y.x(49)))) return false;
    stand(X, girl, -d);
    if (!(await C.wait(500))) return false;
    C.pose(mother.a, FR.wave, -d);
    if (!(await goOut(X, [girl, a, s1], { daughter: 49, a: 27, s1: 39 }, { shake: X.P.wet }))) return false;
    Y.set({ gate: false });
    if (!(await C.walk(mother.a, L, Y.x(DOOR_X - 9)))) return false;
    return goIn(X, mother);
  },
  round: (X, M) => roundScene(X, M, X.P.pass),
  onward: (X, M) => roundScene(X, M, false),
  // dusk: the eggs out of the basket into the bowl; the girls go home
  async home(X, M) {
    const { C, S, Y, L, P, d } = X, girls = M.filter((m) => m.girl), mother = M.find((m) => m.who === "mother");
    const by = Object.fromEntries(M.map((m) => [m.who, m])), spots = SPOTS[P.spots];
    basketOn(X, by.b, P.basket[0]);
    if (!(await comeOut(X, mother, 89))) return false;
    if (!(await comeIn(X, girls, spots))) return false;
    C.pose(mother.a, FR.wave, -d);
    if (!(await C.walk(by.b.a, L, Y.x(63)))) return false;
    stand(X, by.b, d);
    stand(X, mother, -d);
    const bowl = { x: Y.x(76), y: Y.y(33) };
    for (let i = 0; i < 3; i++) {
      C.pose(by.b.a, FR.reach, d);
      if (!(await C.toss(S.eggs, 0, onActor(by.b.a, [22, 22]), bowl, 16, 560, { wait: 350, attrs: "data-sf-gift" }))) return false;
      by.b.bf = Math.max(0, by.b.bf - 2);
      setFrame(by.b.basket, S.basket, by.b.bf);
      Y.set({ bowl: 1 });
    }
    stand(X, by.b, -d);
    girls.forEach((m) => C.pose(m.a, FR.wave, m.a.d));
    if (!(await C.wait(700))) return false;
    if (!(await goOut(X, girls, { ...spots, b: 63 }, { shake: P.wet }))) return false;
    Y.set({ gate: false });
    if (!(await C.walk(mother.a, L, Y.x(DOOR_X - 9)))) return false;
    return goIn(X, mother);
  },
  // the evening: a girl comes in and goes indoors; the eggs wait in the bowl
  async rest(X, M) {
    const { C, Y, L, d } = X, [girl, mother] = M;
    if (!(await comeIn(X, [girl], { daughter: 56 }))) return false;
    if (!(await comeOut(X, mother, 86))) return false;
    C.pose(mother.a, FR.wave, -d);
    C.pose(girl.a, FR.wave, d);
    if (!(await C.wait(900))) return false;
    Y.set({ gate: false });
    stand(X, girl, d);
    if (!(await C.wait(500))) return false;
    if (!(await throughDoor(C, girl.a, Y.x(DOOR_X), false, { L, stand: FR.stand }))) return false;
    stand(X, mother, -d);
    if (!(await C.wait(1500))) return false;
    if (!(await C.walk(mother.a, L, Y.x(DOOR_X - 9)))) return false;
    return goIn(X, mother);
  },
};

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), P = plan(ctx), st = run.lr || (run.lr = { n: 0 });
  if (!(await run.settle(1500))) return;
  const { card, s } = placeYard(run, st, S, P);
  const side = s.flip ? -1 : 1;
  st.n++;
  let stage = null;
  if (!card) stage = stageYard(run, S, s);
  else {
    for (let i = 0; i < 20 && s.cx == null; i++) if (!(await run.sleep(100))) return;
    if (s.cx == null) return;
  }
  const Y = yardOf(run, st, S, s, stage);
  if (stage) Y.set({});
  // the girls come in from the card's end beside the gate; on the bottom edge, from just before it
  const d = side, L = card
    ? cardLeg(card, side, 14)
    : { c: null, x0: Y.x(GATE_X) - d * 60, x1: Y.x(DOOR_X), y: innerHeight - 2 };
  try {
    await castPass(run, { side, legs: card ? [L] : null, speed: P.speed, stand: FR.stand }, async (C) => {
      const X = { run, ctx, S, P: { ...P, drop: !!card }, C, Y, L, d, look: LOOKS.of(ctx) };
      const M = P.cast.map((who) => figure(X, who));
      if (P.wind) puff(run, Y.x(40), Y.y(12), { n: 7, spread: 60, colour: "#ffd9e6", ms: 1200, dx: -40 * d });
      else if (P.blossom) puff(run, Y.x(40), Y.y(14), { n: 3, spread: 24, colour: "#ffd9e6", ms: 1400, dy: 26 });
      await BEATS[P.scene](X, M);
    });
  } finally {
    if (stage) {
      const a = run.dead ? null : run.fx(stage, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }), gone = () => stage.remove();
      if (a && a.finished) a.finished.then(gone, gone); else gone();
    }
  }
  await run.sleep(1200);
}

defineSeason({
  id: "lazarice-rs",
  name: "Lazarice",
  since: "0.3.4",
  aka: ["Лазарице", "Lazareva subota"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.orthodoxEaster(-8), // Lazarus Saturday, the day before Palm Sunday
  region: "Sirinićka Župa",
  // One day: only it is dated, and the next is Palm Sunday.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true, // the yard covers only part of one card top
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a girl in white with a red sash", select: '[data-sf-actor="lazarka"]' },
    decor: { name: "the yard", id: "yard", min: 1 },
  },
  internals: {
    LZ_PAL, ART, FR, SCENES, CAST, SPOTS, BASKETS, YW, YH, W_PX, MIN_W, GATE_X, DOOR_X,
    sceneOf, plan, girlFrame, womanFrame, yardFrame, yardIndex, basketFrame, bowlFrame, dressFrame, sprites,
  },
});
