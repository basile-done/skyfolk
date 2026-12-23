// stir-up-sunday-gb: Stir-up Sunday, the last Sunday before Advent (United Kingdom; in the morning the ingredients come out, in the afternoon the bowl goes from hand to hand and each of the family stirs with eyes shut to make a wish before a silver coin drops in, at dusk the covered pot steams, in the evening it is put away on a shelf)
//
// One kitchen on one card, one decoration: the stove with its covered pot,
// the table with the family behind it, a shelf, a window, a clock, a lamp
// and a cat. Everything is in the one box, so it all stands on one floor on
// every layout. The custom is indoors: the figures wear nothing for the
// weather (LOOKS indoor) and the window shows it, in every family, with
// frost on the panes in the cold and a drop on each brow in the heat.
//
// The story, by time of day (plan() decides; the unit tests pin it):
//   the small hours "asleep" (the cat asleep in the dark kitchen), dawn
//   "wake" (the empty bowl carried to the table), morning "gather" (dried
//   fruit, peel, breadcrumbs, spice and sugar brought out), afternoon
//   "stir" (mum, the girl, dad and the boy in turn, eyes shut, the spoon the
//   same way round for each; mum drops the coin in after her turn; the bowl
//   goes back along the table),
//   dusk "steam" (the covered pot steaming, the clock going round), the
//   evening "shelve" (the pot carried up to the shelf), then "kept".
// A scene is a pure function of its time: state(scene, t), and layers()
// turns a state into the pictures to draw, so hands, bowl, coin and pot can
// be checked at every moment.

// ---- art. All frames are in art px on the kitchen's grid; scale 2.
const SU_PAL = {
  ...PAL, S: "#d99a74", P: "#e98f86", // skin's shade, a cheek
  Q: "#efe6d2", q: "#c9bb9c", B: "#4a6fb0", // cream crockery, its shade, the bowl's band
  M: "#6b3d22", m: "#94603a", h: "#3f2416", // the mixture, its light, a dark lump
  G: "#b9c0c8", V: "#e6ebf0", W: "#8a5a34", H: "#b07c4c", // metal, its shine, wood and its light
  I: "#3b3f46", i: "#5d636d", E: "#e07b2a", F: "#f7b23c", // iron, the fire behind the little door
  R: "#a8402f", t: "#7d2c20", U: "#3d7a57", T: "#2f5e43", X: "#d1a12d", Y: "#a47c1c", Z: "#4f6b95", z: "#394f72", // jumpers and their shade
  K: "#4a4f5c", L: "#343843", // trousers
  A: "#a7aeb8", C: "#6d7580", // cloud
  1: "#232c4d", 2: "#e4a98c", 3: "#9fcdf0", 4: "#d98a62", 5: "#8d97a5", // the sky: night, dawn, day, dusk, grey
};
const W = 96, FLOOR = 42, H = FLOOR + 1, PW = 27, PC = 13; // the kitchen's art size; a person's picture and its centre column
const TABLE_X = 22, TABLE_Y = 31, STOVE_Y = 29;
const SLOT = [29, 42, 55, 68]; // mum, the girl, dad, the boy: their places at the table
const FAMILY = [
  { id: "mum", adult: true, hair: "W", hairL: "H", style: "bun", top: "R", shade: "t", apron: true, legs: "K" },
  { id: "girl", adult: false, hair: "a", hairL: "b", style: "tails", top: "X", shade: "Y", legs: "Z" },
  { id: "dad", adult: true, hair: "h", hairL: "a", style: "short", top: "Z", shade: "z", legs: "L" },
  { id: "boy", adult: false, hair: "b", hairL: "l", style: "tuft", top: "U", shade: "T", legs: "K" },
];
const headTop = (p) => (p.adult ? 6 : 9);

// The head, 17 × 15 (the head itself 11 × 11 in its middle). Frames: 0 eyes
// open, 1 shut and smiling, 2 looking left, 3 looking up, 4 a yawn.
const FACES = ["open", "shut", "left", "up", "yawn"];
function head(p, face) {
  const g = grid(17, 15), [P, L, V] = pen(g), c = 8, y0 = 3;
  [5, 9, 11, 11, 11, 11, 11, 11, 11, 9, 5].forEach((w, i) => L(c - (w >> 1), c + (w >> 1), y0 + i, "s"));
  V(c + 5, y0 + 4, y0 + 7, "S"); V(c + 4, y0 + 8, y0 + 9, "S"); L(c - 2, c + 2, y0 + 10, "S");
  // hair: the crown and the sides, then each one's own shape
  L(c - 2, c + 2, y0, p.hair); L(c - 4, c + 4, y0 + 1, p.hair); L(c - 5, c + 5, y0 + 2, p.hair);
  V(c - 5, y0 + 3, y0 + 5, p.hair); V(c + 5, y0 + 3, y0 + 5, p.hair);
  L(c - 2, c, y0 + 1, p.hairL);
  if (p.style === "bun") { L(c - 2, c + 2, y0 - 1, p.hair); L(c - 1, c + 1, y0 - 2, p.hair); P(c, y0 - 2, p.hairL); V(c - 5, y0 + 6, y0 + 8, p.hair); V(c + 5, y0 + 6, y0 + 8, p.hair); L(c - 4, c - 2, y0 + 3, p.hair); }
  if (p.style === "tails") { for (const d of [-1, 1]) { V(c + d * 6, y0 + 4, y0 + 9, p.hair); V(c + d * 7, y0 + 5, y0 + 8, p.hair); P(c + d * 6, y0 + 3, "r"); P(c + d * 6, y0 + 4, "r"); } L(c - 4, c + 4, y0 + 3, p.hair); P(c, y0 + 3, "s"); }
  if (p.style === "short") { L(c + 1, c + 4, y0 + 3, p.hair); }
  if (p.style === "tuft") { P(c - 1, y0 - 1, p.hair); P(c + 1, y0 - 1, p.hair); P(c + 2, y0 - 2, p.hair); L(c - 4, c - 1, y0 + 3, p.hair); L(c + 2, c + 4, y0 + 3, p.hair); }
  const ey = y0 + 5, look = face === "left" ? -1 : 0, lift = face === "up" ? -1 : 0;
  for (const d of [-1, 1]) {
    const x = c + d * 3 - (d > 0 ? 1 : 0) + look;
    if (face === "shut") { L(c + d * 3 - 1, c + d * 3 + 1, ey + 1, "k"); }
    else if (face === "yawn") { L(x, x + 1, ey + 1, "k"); }
    else { L(x, x + 1, ey + lift, "k"); L(x, x + 1, ey + 1 + lift, "k"); P(x, ey + lift, "n"); }
  }
  P(c - 4, y0 + 7, "P"); P(c + 4, y0 + 7, "P");
  if (face === "yawn") { L(c - 1, c + 1, y0 + 7, "d"); L(c - 1, c + 1, y0 + 8, "d"); }
  else if (face === "shut") { P(c - 2, y0 + 7, "d"); L(c - 1, c + 1, y0 + 8, "d"); P(c + 2, y0 + 7, "d"); }
  else L(c - 1, c + 1, y0 + 8, "d");
  return out(g);
}

// Where the two hands are in a pose, [x from the person's centre, row]
// (l: the hand on the left of the screen, r: on the right). The bowl's sides
// are 7 from its middle.
const KNOB = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = (k * Math.PI) / 4; return [Math.round(5 * Math.sin(a)), Math.round(-1.4 * Math.cos(a))]; }); // the spoon's handle, clockwise from the back
const KNOB_Y = 21;
const REST = { l: [-7, 29], r: [7, 29] };
const POSES = {
  rest: REST,
  "hold-9": { l: REST.l, r: [-1, 27] }, "hold-4": { l: [-12, 27], r: [4, 27] }, hold0: { l: [-8, 27], r: [8, 27] },
  hold4: { l: [-4, 27], r: [12, 27] }, hold9: { l: [1, 27], r: REST.r },
  ...Object.fromEntries(KNOB.map(([x, y], k) => [`stir${k}`, { l: [-8, 27], r: [x + 1, KNOB_Y + y] }])),
  carryBowl: { l: [-8, 23], r: [8, 23] },
  carry2: { l: [-4, 26], r: [4, 26] }, set2: { l: [-4, 30], r: [4, 30] },
  coinUp: { l: [-9, 15], r: [8, 27] }, coinSide: { l: [-9, 21], r: [8, 27] }, coinOver: { l: [-6, 19], r: [8, 27] },
  yawn: { l: [-9, 21], r: [9, 21] },
  potSide: { l: [-8, 27], r: REST.r }, carryPot: { l: [-7, 27], r: [7, 27] },
  // the right hand under the pot's left side, out to the shelf and up
  out1: { l: REST.l, r: [0, 27] }, out2: { l: REST.l, r: [6, 27] }, out3: { l: REST.l, r: [11, 27] },
  up1: { l: REST.l, r: [11, 22] }, up2: { l: REST.l, r: [11, 17] }, up3: { l: REST.l, r: [11, 13] },
};
const POSE_NAMES = Object.keys(POSES);
const WALKS = ["rest", "carryBowl", "carry2", "carryPot"]; // poses that are also walked
// The body's frames: every pose standing, then each walking pose's two steps.
const BODY_FRAMES = [...POSE_NAMES.map((n) => [n, 0]), ...WALKS.flatMap((n) => [[n, 1], [n, 2]])];
const bodyFrame = (pose, step = 0) => (step ? POSE_NAMES.length + WALKS.indexOf(pose) * 2 + step - 1 : POSE_NAMES.indexOf(pose));
function body(p, [name, step]) {
  const g = grid(PW, H), [P, L, V] = pen(g), pose = POSES[name], c = PC, t = headTop(p) + 11, hip = 33;
  // legs and shoes (the walk: feet apart, then together)
  const spread = [2, 4, 1][step];
  for (const d of [-1, 1]) {
    const foot = c + d * spread;
    for (let y = hip; y <= FLOOR - 2; y++) { const x = Math.round(c + d * 2 + ((foot - c - d * 2) * (y - hip)) / (FLOOR - 2 - hip)); L(x - 1, x + (d > 0 ? 1 : 0), y, p.legs); }
    L(foot - 2, foot + 1, FLOOR - 1, "k"); L(foot - 2, foot + 1, FLOOR, "k");
  }
  // the jumper: shoulders, a shaded right side, a collar
  for (let y = t; y <= hip; y++) { const w = y === t ? 3 : y === t + 1 ? 5 : y < hip - 3 ? 5 : 4; L(c - w, c + w, y, p.top); L(c + w - 1, c + w, y, p.shade); }
  L(c - 2, c + 2, t, "w"); P(c, t + 1, "w");
  if (p.apron) { for (let y = t + 6; y <= hip + 2; y++) L(c - 3, c + 3, y, "Q"); L(c - 3, c + 3, t + 9, "q"); V(c - 3, t + 1, t + 5, "Q"); V(c + 3, t + 1, t + 5, "Q"); }
  // sleeves to the hands, an elbow out to the side
  for (const [side, d] of [["l", -1], ["r", 1]]) {
    const [hx, hy] = pose[side], sx = c + d * 5, sy = t + 2, ex = Math.round((sx + c + hx) / 2) + d * 2, ey = Math.round((sy + hy) / 2) + 1;
    for (const o of [0, 1]) { line(g, sx, sy + o, ex, ey + o, o ? p.shade : p.top); line(g, ex, ey + o, c + hx, hy + o, o ? p.shade : p.top); }
  }
  return out(g);
}
// The hands alone, on the same grid: drawn over the bowl and what they hold.
function hands(p, [name]) {
  const g = grid(PW, H), [, L] = pen(g), pose = POSES[name];
  for (const side of ["l", "r"]) { const [x, y] = pose[side]; L(PC + x - 1, PC + x + 1, y, "s"); L(PC + x - 1, PC + x, y + 1, "s"); L(PC + x + 1, PC + x + 1, y + 1, "S"); }
  return out(g);
}

// The mixing bowl, 15 × 7, wide open so the mixture shows. Frames: 0 empty,
// 1 with the mixture.
const BOWL = [0, 1].map((k) => {
  const g = grid(15, 7), [P, L] = pen(g), in_ = k ? "M" : "q";
  L(3, 11, 0, "Q"); L(1, 13, 1, "Q"); L(0, 14, 2, "Q"); L(0, 14, 3, "Q");
  L(3, 11, 1, in_); L(1, 13, 2, in_); L(2, 12, 3, in_);
  if (k) { P(3, 2, "h"); P(9, 1, "h"); P(11, 2, "m"); P(5, 1, "m"); P(4, 3, "m"); P(10, 3, "h"); }
  L(1, 13, 4, "B"); L(2, 12, 5, "Q"); L(4, 10, 6, "q"); P(13, 3, "q"); P(12, 5, "q");
  return out(g);
});
// The spoon in the bowl, 13 × 8 (row 0 = art row 20): 8 frames, the handle
// and the swirl in the mixture going round.
const SPOON = KNOB.map(([kx, ky]) => {
  const g = grid(13, 8), [P, L] = pen(g), x = 6 + kx, y = 1 + ky, mx = 6 + Math.round(-kx * 0.5), my = 5 + (ky > 0 ? 1 : 0);
  line(g, x, y, mx, my, "G");
  L(x, x + 1, y, "V"); P(6 + Math.round(kx * 0.6), 6, "m"); P(mx - 1, my, "m");
  return out(g);
});
// The silver coin: 0 whole, 1 going under.
const COIN_ART = [[".VVV.", "VnVGG", "VVGVG", "VGVGG", ".GGG."], [".....", ".....", "VnVGG", "VVGVG", ".GGG."]];
// The ingredients, each 7 × 7, foot on the bottom row: dried fruit, peel,
// breadcrumbs in small dishes, a paper bag of sugar, a jar of spice.
const dish = (rows) => [".......", ".......", ...rows, "BQQQQQB", ".qqqqq."];
const ITEMS = {
  fruit: dish([".......", "..hdh..", ".dhrhd."]),
  peel: dish(["....E..", ".E.EFE.", "EFEEFEE"]),
  crumbs: dish([".......", "..lyl..", ".lylyl."]),
  sugar: [".l...l.", ".lllll.", "llllllH", "lnnnnlH", "lnnnnlH", "llllllH", "llllllH"],
  spice: [".......", "..WWW..", "..HHH..", ".GmMmG.", ".GMmMG.", ".GmMmG.", ".GGGGG."],
};
// The covered pot, 14 × 9: a lid with its knob, two handles.
const POT = [[
  "......GG......", "...iiiiiiii...", ".iiiiiiiiiiii.", ".GGGGGGGGGGGG.", "IIIIIIIIIIIIII", "I.IiIIIIIIII.I", "I.IiIIIIIIII.I", "..IIIIIIIIII..", "...IIIIIIII...",
]];
// Steam, 10 × 16: four frames of two wisps climbing.
const STEAM = [0, 1, 2, 3].map((f) => {
  const g = grid(10, 16), [P] = pen(g);
  for (let y = 0; y < 16; y++) {
    const k = (y + f * 2) % 8;
    if (k < 6) { const x = 2 + Math.round(1.6 * Math.sin((y + f * 2) * 0.8)); P(x, y, "C"); P(x + 1, y, "A"); if (y > 3) P(x + 2, y, "V"); }
    if ((k + 4) % 8 < 5 && y > 2) { const x = 7 + Math.round(1.2 * Math.sin((y + f * 2) * 0.8 + 2)); P(x, y, "C"); P(x + 1, y, "A"); }
  }
  return out(g);
});
// The stove, 20 × 14: 0 cold, 1 with a steady glow behind its little door.
const STOVE = [0, 1].map((f) => {
  const g = grid(20, 14), [P, L, V] = pen(g);
  L(0, 19, 0, "i"); for (let y = 1; y <= 11; y++) L(1, 18, y, "I");
  L(2, 17, 2, "i"); for (let y = 4; y <= 9; y++) L(4, 11, y, f ? "E" : "k");
  if (f) { L(5, 10, 8, "F"); L(6, 9, 7, "F"); }
  V(6, 4, 9, "I"); V(9, 4, 9, "I"); L(3, 12, 3, "i"); L(3, 12, 10, "i");
  P(15, 5, "G"); P(15, 8, "G"); V(2, 12, 13, "I"); V(3, 12, 13, "I"); V(16, 12, 13, "I"); V(17, 12, 13, "I");
  return out(g);
});
// The kitchen table, 55 × 12.
const TABLE = [(() => {
  const g = grid(55, 12), [, L, V] = pen(g);
  L(0, 54, 0, "H"); L(0, 54, 1, "W"); L(2, 52, 2, "a");
  for (const x of [2, 3, 51, 52]) V(x, 3, 11, "W");
  return out(g);
})()];
const SHELF = [["HHHHHHHHHHHHHHHH", "WWWWWWWWWWWWWWWW", ".aa..........aa.", ".a............a."]];
// The window, 14 × 13: the sky (night, dawn, day, dusk, grey) behind a frame,
// then what the weather does in it on a clear overlay (two frames each).
const SKY = ["1", "2", "3", "4", "5"].map((c) => {
  const g = grid(14, 13), [, L] = pen(g);
  for (let y = 0; y < 13; y++) L(0, 13, y, y === 0 || y === 12 ? "W" : c);
  for (let y = 1; y < 12; y++) { g[y][0] = "W"; g[y][13] = "W"; }
  return out(g);
});
const KINDS = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "windy", "exceptional"];
function cloud(P, L, x, y, ch) { L(x + 2, x + 4, y, ch); L(x + 1, x + 6, y + 1, ch); L(x, x + 7, y + 2, ch); }
function weatherPane(kind, night, f) {
  const g = grid(14, 13), [P, L, V] = pen(g);
  const orb = () => {
    if (night) { L(8, 9, 2, "V"); L(7, 8, 3, "V"); L(7, 8, 4, "V"); L(8, 9, 5, "V"); P(3, 3, "n"); P(5, 8, "n"); P(11, 8, "n"); }
    else { L(8, 9, 2, "y"); for (let y = 3; y <= 4; y++) L(7, 10, y, "y"); L(8, 9, 5, "y"); }
  };
  if (kind === "clear") { orb(); if (!night) { P(3 + f, 8, "n"); P(4 + f, 8, "n"); } }
  if (kind === "partly") { orb(); cloud(P, L, 2 + f, 5, "w"); }
  if (kind === "cloudy") { cloud(P, L, 1 + f, 2, "A"); cloud(P, L, 5 - f, 6, "w"); L(1, 12, 10, "A"); }
  if (kind === "rain" || kind === "storm") {
    const heavy = kind === "storm";
    cloud(P, L, 1, 1, heavy ? "C" : "A"); cloud(P, L, 5, 2, heavy ? "C" : "A"); if (heavy) L(1, 12, 1, "C");
    for (let x = 2; x <= 11; x += heavy ? 2 : 3) for (let y = 5 + ((x + f * 2) % 4); y <= 10; y += 4) { P(x, y, "v"); P(heavy ? x - 1 : x, y + 1, "u"); }
  }
  if (kind === "snow") { cloud(P, L, 2, 1, "A"); for (const [x, y] of [[2, 5], [6, 4], [10, 6], [4, 8], [8, 8], [11, 3]]) P(x + (f && y % 2), Math.min(10, y + f), "n"); L(1, 12, 11, "n"); L(3, 7, 10, "n"); }
  if (kind === "fog") for (let y = 2; y <= 10; y += 2) { L(1 + ((y / 2 + f) % 3), 10 + ((y / 2 + f) % 3), y, "w"); L(1, 12, y + 1, "A"); }
  if (kind === "windy") { line(g, 1, 10, 7, 6 + f, "a"); line(g, 7, 6 + f, 11, 5 + f, "a"); P(6, 5 + f, "e"); P(9, 4 + f, "e"); for (const [x, y] of [[3, 3], [8, 9], [10, 2]]) P(x + f * 2, y + f, "l"); L(2 + f, 6 + f, 2, "w"); L(6 - f, 9 - f, 8, "w"); }
  if (kind === "exceptional") { for (let y = 2; y <= 10; y++) for (let x = 1; x <= 12; x++) if ((x + y * 3 + f * 2) % 5 === 0) P(x, y, "l"); L(1, 12, 10, "l"); L(1, 12, 11, "b"); }
  // the glazing bars
  V(7, 1, 11, "W"); L(1, 12, 6, "W");
  return out(g);
}
const WEATHER = KINDS.flatMap((k) => [false, true].flatMap((night) => [0, 1].map((f) => weatherPane(k, night, f))));
const weatherFrame = (kind, night, f) => KINDS.indexOf(kind) * 4 + (night ? 2 : 0) + f;
const FROST = [(() => {
  const g = grid(14, 13), [P, L] = pen(g);
  for (const [x, y, dx, dy] of [[1, 1, 1, 1], [12, 1, -1, 1], [1, 11, 1, -1], [12, 11, -1, -1]]) { for (let i = 0; i < 4; i++) { P(x + dx * i, y, "n"); P(x, y + dy * i, "n"); } P(x + dx, y + dy, "n"); P(x + dx * 2, y + dy, "g"); }
  return out(g);
})()];
// The clock, 9 × 9: eight places of its long hand.
const CLOCK = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
  const g = grid(9, 9), [P, L] = pen(g), a = (k * Math.PI) / 4;
  [3, 5, 7, 7, 7, 5, 3].forEach((w, i) => L(4 - (w >> 1), 4 + (w >> 1), 1 + i, "Q"));
  line(g, 4, 4, 4 + Math.round(3 * Math.sin(a)), 4 - Math.round(3 * Math.cos(a)), "k"); line(g, 4, 4, 5, 5, "r"); P(4, 4, "k");
  return out(g);
});
// The hanging lamp, 7 × 6: 0 unlit, 1 lit.
const LAMP = [0, 1].map((f) => ["...k...", "...k...", "..RRR..", ".RRRRR.", "RRRRRRR", f ? "..FyF.." : "..qqq.."]);
// The cat, 15 × 9: 0 and 1 curled asleep (breathing), 2 stretching.
const CAT = [
  ["...............", "...............", ".E...E.........", ".EE.EE.........", ".EEEEE.ttEtt...", "EEEEEEEEtEEtEE.", "EkkEkkEEEEEEEEt", "EEEPEEEEEEEEEtt", ".QQQEtttttttttt"],
  ["...............", ".E...E.........", ".EE.EE..tEt....", ".EEEEEEEtEEtE..", "EEEEEEEEtEEtEE.", "EkkEkkEEEEEEEEE", "EEEEEEEEEEEEEEt", "EEEPEEEEEEEEEtt", ".QQQEtttttttttt"],
  [".............t.", ".E...E.......t.", ".EE.EE......tt.", ".EEEEE......E..", "EEkEkEEEEEEEE..", "EEEPEEtEEtEEE..", ".QQQEEEEEEEEE..", "..EE.E...E..EE.", "..QQ.QQ..QQ.QQ."],
];
// The wish: a small star, 0 small, 1 full.
const STAR = [["...y...", "...y...", "..yny..", "...y...", "...y..."], ["...y...", "..yny..", "yynnnyy", "..yny..", "...y..."]];
const DROP = [["v.", "gv", "vv"]];
const SPLASH = [[".m.....m.", "...m.m...", "m.......m"]];

const art = (frames, o) => ({ frames, pal: SU_PAL, ...o });
const ART = {
  ...Object.fromEntries(FAMILY.flatMap((p) => [
    [p.id, art(BODY_FRAMES.map((f) => body(p, f)))],
    [`${p.id}Head`, art(FACES.map((f) => head(p, f)))],
    [`${p.id}Hands`, art(BODY_FRAMES.map((f) => hands(p, f)))],
  ])),
  bowl: art(BOWL), spoon: art(SPOON), coin: art(COIN_ART),
  ...Object.fromEntries(Object.entries(ITEMS).map(([k, v]) => [k, art([v])])),
  pot: art(POT), steam: art(STEAM, { ring: false }), stove: art(STOVE), table: art(TABLE), shelf: art(SHELF),
  sky: art(SKY), weather: art(WEATHER, { ring: false }), frost: art(FROST, { ring: false }), clock: art(CLOCK), lamp: art(LAMP), cat: art(CAT),
  star: art(STAR), drop: art(DROP), splash: art(SPLASH, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const PHASES = ["asleep", "wake", "gather", "stir", "steam", "shelve"]; // by cell: the small hours … the evening
const SKY_AT = [0, 1, 2, 2, 3, 0]; // the window's sky by cell
function weatherKind(ctx) {
  const f = ctx.family;
  if (f === "rain" || f === "storm" || f === "snow" || f === "fog" || f === "exceptional") return f;
  return windOf(ctx) >= 2 ? "windy" : f;
}
function plan(ctx) {
  const c = cell(ctx), kind = weatherKind(ctx), grey = !["clear", "partly", "windy"].includes(kind);
  return {
    cell: c, scene: c === 5 ? "kept" : PHASES[c], opener: c === 5 ? "shelve" : null,
    kind, night: c === 0 || c === 5, sky: grey && c !== 0 && c !== 5 ? 4 : SKY_AT[c],
    frost: ctx.band === "freezing" || ctx.band === "cold", sweat: ctx.band === "hot",
    lamp: c !== 0 && lampsLit(ctx), fire: c !== 0,
  };
}

// ---- the scenes (pure): state(scene, t) → who is where and what they hold
const PHASE = 150, ROUNDS = 2; // ms a spoon's eighth of a turn; turns each
const TURN = { grip: 400, stir: ROUNDS * 8 * PHASE, smile: 500, pass: 900 }; // one person's turn
const STIR_FROM = 900; // the family at their places
const COIN = { up: 900, side: 300, over: 300, fall: 600, sink: 300, stir: 8 * PHASE };
const COIN_MS = Object.values(COIN).reduce((a, b) => a + b, 0);
// mum stirs, drops the coin in, and only then does the bowl move on
const turnStart = (i) => STIR_FROM + i * (TURN.grip + TURN.stir + TURN.smile + TURN.pass) + (i ? COIN_MS : 0);
const COIN_FROM = turnStart(0) + TURN.grip + TURN.stir + TURN.smile;
const COIN_END = COIN_FROM + COIN_MS;
const BACK = 800; // the bowl back along the table, one place at a time
const BACK_FROM = turnStart(3) + TURN.grip + TURN.stir + TURN.smile;
const DUR = { asleep: 12000, wake: 13000, gather: 19000, stir: BACK_FROM + 3 * BACK + 900, steam: 15000, shelve: 15000, kept: 13000 };
const WALK = 45; // ms a px
const SHELF_POT = [88, 13], STOVE_POT = [10, 28]; // the pot's middle and foot
const BOWL_Y = 30; // the bowl's foot on the table
const LAMP_X = 74; // the hanging lamp, clear of the wishes
const who = (i, x, o = {}) => ({ i, x: Math.round(x), pose: "rest", step: 0, face: "open", op: 1, ...o });
const blink = (t, i) => (t % 3700) > 3550 - i * 400 && (t % 3700) < 3700 - i * 400;
const ease = (t, from, ms) => Math.max(0, Math.min(1, (t - from) / ms));
const lerp = (a, b, k) => Math.round(a + (b - a) * k);
// A walk from x0 to x1 starting at from: where, and the step while moving.
function walking(t, from, x0, x1) {
  const ms = Math.abs(x1 - x0) * WALK, k = ease(t, from, ms);
  return { x: lerp(x0, x1, k), step: k > 0 && k < 1 ? 1 + (Math.floor((t - from) / 180) % 2) : 0, done: k >= 1, end: from + ms };
}
const STATES = {
  asleep: () => ({ people: [], cat: "sleep", bowl: null }),
  wake(t) {
    const w = walking(t, 1200, 80, SLOT[2]), set = w.end + 700, m = who(0, w.x, { step: w.step, op: ease(t, 700, 500) });
    const down = t >= set;
    m.pose = !down ? "carryBowl" : t < set + 500 ? "hold0" : t > set + 2200 && t < set + 4000 ? "yawn" : "rest";
    m.face = m.pose === "yawn" ? "yawn" : blink(t, 0) ? "shut" : "open";
    return { people: [m], cat: t > 5000 && t < 7500 ? "stretch" : "sleep", bowl: { x: down ? SLOT[2] : w.x, y: down ? BOWL_Y : 26, full: false, spoon: null } };
  },
  gather(t) {
    // [who, when, the things carried: name, x from the middle]
    const list = [[0, 500, [["bowl", 0]]], [1, 3600, [["fruit", -4], ["peel", 4]]], [2, 7000, [["crumbs", 0]]], [3, 10000, [["sugar", -4], ["spice", 4]]]];
    const people = [], items = [];
    let bowl = null;
    for (const [i, from, things] of list) {
      if (t < from) continue;
      const w = walking(t, from + 400, 82, SLOT[i]), down = t >= w.end + 500, p = who(i, w.x, { step: w.step, op: ease(t, from, 400) });
      const carry = things[0][0] === "bowl" ? "carryBowl" : "carry2";
      p.pose = t < w.end + 250 ? carry : t < w.end + 900 ? (things[0][0] === "bowl" ? "hold0" : "set2") : "rest";
      p.face = blink(t, i) ? "shut" : t > 15000 && i !== 0 ? "left" : "open";
      people.push(p);
      const y = t < w.end + 250 ? 26 : down ? BOWL_Y : 28;
      for (const [name, dx] of things) {
        if (name === "bowl") bowl = { x: w.x + dx, y, full: false, spoon: 1, op: p.op };
        else items.push({ name, x: w.x + dx, y, op: p.op });
      }
    }
    return { people, items, bowl };
  },
  stir(t) {
    // no blinking here: shut eyes mean the wish, and nothing else
    const fade = ease(t, 0, 600), people = FAMILY.map((_, i) => who(i, SLOT[i], { op: fade }));
    const bowl = { x: SLOT[0], y: BOWL_Y, full: true, spoon: 0 };
    people[0].pose = "hold0";
    let star = null, coin = null, splash = false;
    for (let i = 0; i < 4; i++) {
      const a = turnStart(i), stirFrom = a + TURN.grip, stirTo = stirFrom + TURN.stir, passFrom = stirTo + TURN.smile + (i ? 0 : COIN_MS);
      if (t < a) break;
      bowl.x = SLOT[i];
      const p = people[i];
      p.pose = "hold0";
      if (t >= a + 150 && t < stirTo + 100) p.face = "shut";
      if (t >= stirFrom && t < stirTo) {
        const k = Math.floor((t - stirFrom) / PHASE) % 8;
        p.pose = `stir${k}`;
        bowl.spoon = k;
        if (t >= stirFrom + 500) star = { i, x: SLOT[i], rise: Math.min(3, Math.floor((t - stirFrom - 500) / 250)) };
      } else if (t >= stirTo && t < stirTo + TURN.smile) star = { i, x: SLOT[i], rise: 3 };
      if (i < 3 && t >= passFrom && t < passFrom + TURN.pass) {
        // hand to hand: the giver lets go as the taker takes hold
        const k = Math.min(3, Math.floor((t - passFrom) / (TURN.pass / 4))), off = [0, 4, 9, 13][k];
        bowl.x = SLOT[i] + off;
        p.pose = ["hold0", "hold4", "hold9", "rest"][k];
        people[i + 1].pose = ["rest", "hold-9", "hold-4", "hold0"][k];
      }
    }
    if (t >= COIN_FROM && t < COIN_END) {
      const p = people[0], c = SLOT[0];
      let at = COIN_FROM;
      const in_ = (name) => { const from = at; at += COIN[name]; return t >= from && t < at; };
      bowl.spoon = 0; p.face = "open"; star = null;
      if (in_("up")) { p.pose = "coinUp"; coin = { x: c - 9, y: 13, f: 0 }; }
      if (in_("side")) { p.pose = "coinSide"; coin = { x: c - 9, y: 19, f: 0 }; }
      if (in_("over")) { p.pose = "coinOver"; coin = { x: c - 3, y: 19, f: 0 }; }
      const fallFrom = at;
      if (in_("fall")) { p.pose = "coinOver"; coin = { x: c - 3, y: lerp(19, 26, Math.floor(ease(t, fallFrom, COIN.fall) * 7) / 7), f: 0 }; }
      if (in_("sink")) { p.pose = "hold0"; coin = { x: c - 3, y: 26, f: 1 }; splash = true; }
      const stirFrom = at;
      if (in_("stir")) { const k = Math.floor((t - stirFrom) / PHASE) % 8; p.pose = `stir${k}`; bowl.spoon = k; }
    } else if (t >= BACK_FROM) {
      // the bowl goes back from hand to hand, ready for the next turn
      for (let j = 3; j > 0; j--) {
        const from = BACK_FROM + (3 - j) * BACK;
        if (t < from) break;
        const k = Math.min(3, Math.floor((t - from) / (BACK / 4))), off = [0, 4, 9, 13][k];
        people[j].pose = ["hold0", "hold-4", "hold-9", "rest"][k];
        people[j - 1].pose = ["rest", "hold9", "hold4", "hold0"][k];
        bowl.x = SLOT[j] - off;
      }
    }
    return { people, bowl, star, coin, splash, cat: null };
  },
  steam(t) {
    const fade = ease(t, 0, 600);
    const people = [who(0, 28, { op: fade, face: t % 6000 > 3500 ? "left" : blink(t, 0) ? "shut" : "open" }),
      who(1, 45, { op: fade, face: t % 7000 > 1500 ? "left" : blink(t, 1) ? "shut" : "open" }),
      who(3, 62, { op: fade, face: t > 9000 && t < 11000 ? "yawn" : blink(t, 3) ? "shut" : "left", pose: t > 9000 && t < 11000 ? "yawn" : "rest" })];
    return { people, steam: true, clock: Math.floor(t / 1500) % 8, bowl: null, cat: "sleep" };
  },
  shelve(t) {
    // mum takes the pot off the stove, carries it along and sets it up on the shelf
    const beside = 24, at = 70, m = who(0, beside, { op: ease(t, 0, 500) });
    let pot = { x: STOVE_POT[0], y: STOVE_POT[1] };
    const w = walking(t, 3000, beside, at), k = (from) => t >= from;
    if (k(1200)) m.pose = "potSide";
    if (k(2000)) { m.pose = "carryPot"; pot = { x: lerp(STOVE_POT[0], beside, ease(t, 2000, 800)), y: STOVE_POT[1] }; }
    if (k(3000)) { m.x = w.x; m.step = w.step; pot = { x: w.x, y: STOVE_POT[1] }; }
    const out0 = w.end + 400;
    for (const [j, x] of [[0, at + 7], [1, at + 13], [2, SHELF_POT[0]]]) if (k(out0 + j * 350)) { m.pose = `out${j + 1}`; pot = { x, y: 28 }; }
    for (const [j, y] of [[0, 23], [1, 18], [2, SHELF_POT[1]]]) if (k(out0 + 1300 + j * 450)) { m.pose = `up${j + 1}`; pot = { x: SHELF_POT[0], y: j === 2 ? SHELF_POT[1] : y }; }
    const done = out0 + 1300 + 900 + 800;
    if (k(done)) { m.pose = "rest"; m.face = t > done + 500 && !blink(t, 0) ? "up" : "open"; }
    else if (blink(t, 0)) m.face = "shut";
    return { people: [m], pot, bowl: null, cat: "sleep" };
  },
  kept(t) {
    const fade = ease(t, 0, 600);
    const people = [who(0, 58, { op: fade, face: t % 5000 > 1800 ? "up" : blink(t, 0) ? "shut" : "open" }),
      who(1, 72, { op: fade, face: t % 6000 > 2600 ? "up" : blink(t, 1) ? "shut" : "open", pose: t > 7000 && t < 8800 ? "yawn" : "rest" })];
    if (people[1].pose === "yawn") people[1].face = "yawn";
    return { people, pot: { x: SHELF_POT[0], y: SHELF_POT[1] }, bowl: null, cat: "sleep" };
  },
};
function state(scene, t) {
  const s = STATES[scene](Math.max(0, Math.min(DUR[scene], t)));
  return { items: [], pot: { x: STOVE_POT[0], y: STOVE_POT[1] }, steam: false, clock: 1, star: null, coin: null, splash: false, cat: null, ...s };
}

// ---- the pictures of a moment, back to front: [{ key, sp, f, x, y, op }]
// (x, y: art px of the frame's top left; the ring outline is one px more).
function layers(P, scene, t) {
  const s = state(scene, t), tick = Math.floor(t / 400) % 2, L = [];
  const add = (key, sp, f, x, y, op = 1) => { if (op > 0) L.push({ key, sp, f, x, y, op }); };
  const foot = (key, sp, f, cx, fy, op) => { const fr0 = ART[sp].frames[0]; add(key, sp, f, cx - (fr0[0].length >> 1), fy - fr0.length + 1, op); };
  add("lamp", "lamp", P.lamp ? 1 : 0, LAMP_X, 0);
  add("clock", "clock", s.clock, 13, 3);
  add("sky", "sky", P.sky, 81, 20);
  add("weather", "weather", weatherFrame(P.kind, P.night, tick), 81, 20);
  if (P.frost) add("frost", "frost", 0, 81, 20);
  add("shelf", "shelf", 0, 80, 14);
  const bodies = s.people.map((p) => ({ p, f: FAMILY[p.i], frame: bodyFrame(p.pose, p.step), x: p.x - PC }));
  for (const b of bodies) add(`body-${b.f.id}`, b.f.id, b.frame, b.x, 0, b.p.op);
  add("stove", "stove", P.fire ? 1 : 0, 0, STOVE_Y);
  add("table", "table", 0, TABLE_X, TABLE_Y);
  if (s.steam) add("steam", "steam", Math.floor(t / 320) % 4, 5, 4);
  for (const b of bodies) add(`head-${b.f.id}`, `${b.f.id}Head`, Math.max(0, FACES.indexOf(b.p.face)), b.p.x - 8, headTop(b.f) - 3, b.p.op);
  foot("pot", "pot", 0, s.pot.x, s.pot.y);
  for (const it of s.items) foot(`item-${it.name}`, it.name, 0, it.x, it.y, it.op);
  if (s.bowl) {
    foot("bowl", "bowl", s.bowl.full ? 1 : 0, s.bowl.x, s.bowl.y, s.bowl.op);
    if (s.bowl.spoon != null) add("spoon", "spoon", s.bowl.spoon, s.bowl.x - 6, s.bowl.y - 10, s.bowl.op);
  }
  if (s.splash) add("splash", "splash", 0, s.coin.x - 4, 22);
  if (s.coin) add("coin", "coin", s.coin.f, s.coin.x - 2, s.coin.y - 2);
  for (const b of bodies) add(`hands-${b.f.id}`, `${b.f.id}Hands`, b.frame, b.x, 0, b.p.op);
  if (s.cat) add("cat", "cat", s.cat === "stretch" ? 2 : Math.floor(t / 1300) % 2, 35, FLOOR - 8);
  if (s.star) add("star", "star", s.star.rise > 1 ? 1 : 0, s.star.x - 3, 3 - Math.min(3, s.star.rise), 1);
  if (P.sweat) for (const b of bodies) add(`sweat-${b.f.id}`, "drop", 0, b.p.x + 6, headTop(b.f) + 2 + (Math.floor(t / 700) % 3), b.p.op);
  return L;
}

// ---- the kitchen on its card (one decoration)
const BOX = { w: W * 2, h: H * 2 };
function paintBox(S, el, data) {
  const list = layers(data.plan, data.scene, data.t), old = new Map([...el.children].filter((n) => n.dataset.k).map((n) => [n.dataset.k, n]));
  let prev = null;
  for (const l of list) {
    const sp = S[l.sp], ring = ART[l.sp].ring === false ? 0 : 1;
    let n = old.get(l.key);
    if (!n) { n = frameEl(sp, l.f, 0, 0, { attrs: `data-k="${l.key}"` }); }
    old.delete(l.key);
    const tf = `translate(${(l.x - ring) * 2}px,${(l.y - ring) * 2}px)`;
    if (n.style.transform !== tf) n.style.transform = tf;
    if (n.style.opacity !== String(l.op)) n.style.opacity = String(l.op);
    if (n.dataset.f !== String(l.f)) { setFrame(n, sp, l.f); n.dataset.f = String(l.f); }
    // keep the drawing order
    const after = prev ? prev.nextSibling : el.firstChild;
    if (n !== after) el.insertBefore(n, after);
    prev = n;
  }
  for (const n of old.values()) n.remove();
  // the two steady glows: the stove's door and the lit lamp
  const glow = (key, on, size, x, y) => {
    let g = el.querySelector(`[data-glow="${key}"]`);
    if (!on) { if (g) g.remove(); return; }
    if (!g) el.insertAdjacentHTML("beforeend", steadyGlowHtml(size, x, y, { opacity: 0.55, attrs: `data-glow="${key}"`, bg: "radial-gradient(circle,rgba(255,180,70,.75),rgba(255,160,60,0) 68%)" }));
  };
  glow("stove", data.plan.fire, 24, 16, (STOVE_Y + 7) * 2);
  glow("lamp", data.plan.lamp, 20, (LAMP_X + 3) * 2 + 1, 11);
}
function kitchenOn(run) {
  const H0 = run.sus || (run.sus = {});
  if (H0.kit && !H0.kit.dead && firstBox(H0.kit)) return H0.kit;
  if (H0.kit && !H0.kit.dead) DECOR.retire(H0.kit);
  const own = ownCard(run), cards = DECOR.forPass(run.owner);
  const c = pickCard(cards, BOX.w + 8, { room: BOX.h, own }) || pickCard(DECOR.forDecor(run.owner), 120, { room: 40, own }) || pickCard(DECOR.forDecor(run.owner), 120, {});
  if (!c) return (H0.kit = null);
  const S = sprites();
  H0.kit = run.decorate({
    id: "kitchen", zone: "centre-top", w: BOX.w, h: BOX.h, inset: 4, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    data: { plan: plan(run.ctx()), scene: "asleep", t: 0 }, draw: (box) => paintBox(S, box.el, box.data),
  });
  return H0.kit;
}

const STEP_MS = 75;
async function play(run, ctx) {
  const P = plan(ctx);
  if (!(await run.settle(900))) return false;
  const kit = kitchenOn(run), H0 = run.sus || (run.sus = {});
  if (!kit) return run.sleep(1000); // no card on the page
  const n = (H0.n = (H0.n || 0) + 1), scene = P.opener && n === 1 ? P.opener : P.scene;
  const S = sprites(), seen = H0.scene;
  H0.scene = scene;
  const show = (t) => {
    Object.assign(kit.data, { plan: P, scene, t });
    for (const b of boxesOf(kit)) paintBox(S, b.el, b.data);
  };
  show(0);
  if (seen) for (const b of boxesOf(kit)) b.el.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 500 });
  const from = performance.now();
  for (;;) {
    if (!(await run.sleep(STEP_MS))) return false;
    if (kit.dead) return false;
    const t = performance.now() - from;
    show(Math.min(DUR[scene], t));
    if (t >= DUR[scene]) return true;
  }
}

defineSeason({
  id: "stir-up-sunday-gb",
  name: "Stir-up Sunday",
  since: "0.3.4",
  cultures: ["uk"],
  date: DATE.weekdayOnOrAfter(11, 20, 0),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "afternoon" },
    decor: { name: "the kitchen", id: "kitchen", min: 1 },
  },
  internals: { ART, SU_PAL, FAMILY, POSES, KNOB, FACES, KINDS, DUR, SLOT, TURN, turnStart, COIN_FROM, COIN_END, COIN, BACK_FROM, BACK, PHASE, SHELF_POT, STOVE_POT, plan, state, layers, weatherKind },
});
