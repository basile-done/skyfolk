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
// on its peg at dawn, the tree's shade, the arcade in rain, every other
// weather reaction.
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
};
const g2 = (w, h) => grid(w, h);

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
// Frames: 0–3 walk, 4 stand, 5–8 walk with the arms forward (carrying), 9
// stand with the arms forward, 10 reach up (and forward), 11 a hand to the
// head (his hat in wind, her hair), 12 stand, head bent, 13–16 walk with a
// hand to the head, 17 stand with the arms raised forward (holding out).
const PW = 16, PH = 27;
const FR = { stand: 4, carry: 5, held: 9, reach: 10, head: 11, bow: 12, windy: 13, offer: 17 };
// The legs' four steps: [near foot x, far foot x] from the hips, and a lift.
const STEP = [[2, -2], [0, 0], [-2, 2], [0, 0]];
function arm(g, pose, sleeve, shade, hand) {
  if (pose === "down") { thick(g, 7, 12, 7, 16, sleeve); line(g, 7, 12, 7, 16, shade); px(g, 7, 17, hand); px(g, 8, 17, hand); }
  else if (pose === "swing") { thick(g, 7, 12, 9, 16, sleeve); line(g, 7, 12, 9, 16, shade); px(g, 9, 17, hand); px(g, 10, 17, hand); }
  else if (pose === "back") { thick(g, 7, 12, 5, 16, sleeve); line(g, 7, 12, 5, 16, shade); px(g, 5, 17, hand); px(g, 6, 17, hand); }
  else if (pose === "carry") { thick(g, 7, 12, 8, 14, sleeve); line(g, 8, 14, 13, 14, sleeve); line(g, 8, 15, 13, 15, shade); px(g, 14, 14, hand); px(g, 15, 14, hand); px(g, 15, 13, hand); }
  else if (pose === "offer") { thick(g, 7, 12, 8, 12, sleeve); line(g, 8, 11, 13, 11, sleeve); line(g, 8, 12, 13, 12, shade); px(g, 14, 11, hand); px(g, 15, 11, hand); px(g, 15, 10, hand); }
  else if (pose === "reach") { thick(g, 7, 12, 10, 10, sleeve); line(g, 10, 10, 13, 6, sleeve); line(g, 11, 11, 14, 7, shade); px(g, 14, 5, hand); px(g, 14, 6, hand); px(g, 13, 5, hand); }
  else { thick(g, 7, 12, 11, 13, sleeve); line(g, 12, 13, 11, 6, sleeve); line(g, 13, 13, 12, 7, shade); px(g, 10, 5, hand); px(g, 11, 5, hand); px(g, 11, 4, hand); }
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
  if (a === 0 && b === 0) { thick(g, 7, 19, 7, 23, trouser); }
}
const head = (g, dy, o) => {
  // a face in profile: skin, a shaded jaw, an eye, a nose
  for (let y = 6; y <= 9; y++) hl(g, 7, 11, y + dy, "s");
  hl(g, 8, 10, 10 + dy, "s");
  px(g, 12, 8 + dy, "s"); // the nose
  px(g, 10, 7 + dy, "k"); // the eye
  px(g, 11, 9 + dy, "f"); // the mouth
  hl(g, 8, 9, 10 + dy, "f"); // under the chin
};
// The man. o: wreath (round the crown of his hat), perlica (the straw
// ornament on the waistcoat), coat/coatHi (his waistcoat), trouser, hat.
function man(f, o = {}) {
  const g = g2(PW, PH), bow = f === FR.bow, dy = bow ? 1 : 0, hx = bow ? 1 : 0;
  const k = f < 4 ? f : f >= FR.carry && f < FR.held ? f - FR.carry : f >= FR.windy && f < FR.offer ? f - FR.windy : 1;
  const V = o.coat || "V", J = o.coatHi || "J", T = o.trouser || "t";
  legs(g, k, T, "z", "k");
  // the body: a white shirt, a waistcoat open at the front
  for (let y = 11; y <= 18; y++) hl(g, 5, 10, y, "n");
  px(g, 5, 11, "."); px(g, 10, 11, "m");
  for (let y = 11; y <= 17; y++) { hl(g, 5, 8, y, V); px(g, 5, y, J); }
  px(g, 9, 14, V); px(g, 9, 15, V); px(g, 9, 16, V); px(g, 9, 17, V);
  hl(g, 5, 10, 18, "k"); // the belt
  hl(g, 8, 9, 11, "n");
  if (o.perlica) { px(g, 8, 13, "H"); px(g, 7, 13, "G"); px(g, 9, 13, "G"); px(g, 8, 12, "G"); px(g, 8, 14, "G"); px(g, 8, 15, "H"); px(g, 7, 12, "H"); px(g, 9, 14, "H"); }
  // the head (his hair short at the back, under the hat)
  const gh = g2(PW, PH);
  head(gh, 0, o);
  for (let y = 5; y <= 8; y++) hl(gh, 6, 7, y, "A");
  px(gh, 8, 6, "A");
  // the hat: a crown and a brim; the wreath sits round the crown
  hl(gh, 6, 11, 1, "h"); hl(gh, 6, 11, 2, "h"); hl(gh, 6, 11, 3, "h"); hl(gh, 6, 11, 4, "i");
  hl(gh, 7, 10, 0, "h");
  hl(gh, 3, 14, 5, "h"); hl(gh, 4, 13, 5, "h");
  if (o.wreath) {
    for (let x = 4; x <= 13; x++) { px(gh, x, 3, x % 2 ? "G" : "H"); px(gh, x, 4, x % 2 ? "H" : "q"); }
    // the ears standing out all round
    for (const [x, y] of [[4, 2], [6, 2], [8, 2], [10, 2], [12, 2], [3, 3], [14, 3], [5, 1], [9, 1], [12, 1]]) px(gh, x, y, "H");
    for (const [x, y] of [[3, 2], [5, 2], [7, 2], [9, 2], [11, 2], [13, 2]]) px(gh, x, y, "G");
  } else hl(gh, 6, 11, 4, "k");
  const body = out(g), hd = out(gh);
  let rows = stamp(body, hd, hx, dy);
  const gr = rows.map((r) => [...r]);
  const pose = f < 4 ? ["swing", "down", "back", "down"][f] : f === FR.offer ? "offer" : f === FR.stand || f === FR.bow ? "down" : f <= FR.held ? "carry" : f === FR.reach ? "reach" : "hat";
  arm(gr, pose, "n", "m", "s");
  return out(gr);
}
// The girl. o: perlica (the straw ornament in her bun), dress / shade /
// stitch (her colours), bun (a plaited bun: the bandašica's), scarf.
function woman(f, o = {}) {
  const g = g2(PW, PH), bow = f === FR.bow, dy = bow ? 2 : 1, hx = bow ? 1 : 0;
  const k = f < 4 ? f : f >= FR.carry && f < FR.held ? f - FR.carry : f >= FR.windy && f < FR.offer ? f - FR.windy : 1;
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
  const gh = g2(PW, PH);
  head(gh, 0, o);
  // her hair: parted and smooth, the plaited bun at the back
  hl(gh, 7, 11, 4, "A"); hl(gh, 6, 11, 5, "A"); hl(gh, 6, 8, 6, "A"); hl(gh, 6, 7, 7, "A"); hl(gh, 6, 7, 8, "B"); px(gh, 11, 6, "A");
  px(gh, 9, 4, "B");
  if (o.bun !== false) {
    for (let y = 5; y <= 9; y++) hl(gh, 3, 5, y, "A");
    px(gh, 2, 6, "A"); px(gh, 2, 7, "A"); px(gh, 2, 8, "A");
    for (const [x, y] of [[3, 6], [4, 7], [3, 8], [5, 5]]) px(gh, x, y, "B");
  }
  if (o.perlica) { for (const [x, y, ch] of [[3, 5, "H"], [4, 4, "H"], [2, 5, "G"], [3, 4, "G"], [4, 5, "G"], [3, 3, "H"], [2, 4, "H"], [5, 4, "G"]]) px(gh, x, y, ch); }
  if (o.scarf) { hl(gh, 7, 11, 3, o.scarf); hl(gh, 6, 11, 4, o.scarf); hl(gh, 5, 7, 5, o.scarf); hl(gh, 5, 6, 6, o.scarf); }
  let rows = stamp(out(g), out(gh), hx, dy);
  const gr = rows.map((r) => [...r]);
  const pose = f < 4 ? ["swing", "down", "back", "down"][f] : f === FR.offer ? "offer" : f === FR.stand || f === FR.bow || f >= FR.windy ? "down" : f <= FR.held ? "carry" : f === FR.reach ? "reach" : "hat";
  // her arms sit one row lower with her smaller height
  const ag = g2(PW, PH);
  arm(ag, pose, D, S, "s");
  return stamp(out(gr), out(ag), 0, pose === "reach" || pose === "hat" ? 0 : 1);
}
const FRAMES = Array.from({ length: 18 }, (_, i) => i);
const person = (draw, o) => FRAMES.map((f) => draw(f, o));
const CAST = {
  bandas: person(man, {}),
  bandasWreath: person(man, { wreath: true }),
  bandasBoth: person(man, { wreath: true, perlica: true }),
  bandasica: person(woman, {}),
  bandasicaStraw: person(woman, { perlica: true }),
  // people in their best, and the man with the lantern
  manA: person(man, { coat: "b", coatHi: "l" }),
  manB: person(man, { coat: "X", coatHi: "W", trouser: "h" }),
  womanA: person(woman, { dress: "u", shade: "h", stitch: null, bun: false, scarf: "n" }),
  womanB: person(woman, { dress: "d", shade: "o", stitch: null, scarf: "A" }),
};
const WHO = Object.keys(CAST);

// ---- the loaf of new wheat: a round golden loaf on a white napkin, 18 × 11.
// 0 bare, 1 carried under a cloth (rain): the cloth over its crown.
function loafRows(cloth) {
  const g = g2(18, 12);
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
    hl(g, 3, 8, 4, "r");
  }
  return out(g);
}
const LOAF = [loafRows(false), loafRows(true)];
// A wreath of wheat ears, small (11 × 6) for her hands, in four stages.
function wreathRows(stage) {
  const g = g2(13, 7);
  const n = [5, 10, 15, 20][stage];
  for (let i = 0; i < n; i++) {
    const a = Math.PI + (i / 20) * Math.PI * 2, x = Math.round(6 + 5 * Math.cos(a)), y = Math.round(3 + 2.4 * Math.sin(a));
    px(g, x, y, i % 2 ? "G" : "H");
    px(g, x + (x < 6 ? -1 : 1), y, i % 3 ? "q" : "G");
    if (i % 2) px(g, x, y - 1, "H");
  }
  return out(g);
}
const WREATH = [0, 1, 2, 3].map(wreathRows);
// The wheat wreath hung on a peg (front): a full ring of ears, 15 × 15.
function ringRows() {
  const g = g2(15, 16);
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
  const g = g2(17, 34);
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
const SPARK = [["..n..", ".nHn.", "nHHHn", ".nHn.", "..n.."]];
// The cloth-covered table, 26 × 13: a white cloth with a thin red hem, falling
// in folds. Frames: 0 still, 1 and 2 its corners lifting (wind).
function tableRows(flap, snow) {
  const g = g2(30, 14);
  hl(g, 2, 27, 1, "n"); hl(g, 2, 27, 2, "n"); hl(g, 2, 27, 0, snow ? "n" : "m");
  for (let y = 3; y <= 9; y++) hl(g, 3, 26, y, "n");
  for (const x of [6, 11, 17, 22]) for (let y = 4; y <= 9; y++) px(g, x, y, "m");
  hl(g, 3, 26, 8, "r"); hl(g, 3, 26, 10, "m");
  for (let x = 4; x <= 25; x += 3) px(g, x, 10, "n");
  // corners
  for (let y = 2; y <= 7; y++) { px(g, 2, y, "n"); px(g, 27, y, "n"); }
  if (flap) {
    const up = flap === 2 ? 3 : 2;
    for (let i = 0; i < 4; i++) { px(g, 28 + (i > 1 ? 1 : 0), 7 - up - (i >> 1), "n"); px(g, 27, 8 - i, "n"); px(g, 28, 6 - (i >> 1), i % 2 ? "m" : "n"); }
  }
  for (const x of [5, 24]) for (let y = 11; y <= 13; y++) { px(g, x, y, "a"); px(g, x + 1, y, "b"); }
  return out(g);
}
const TABLE_LOOKS = [tableRows(0, false), tableRows(1, false), tableRows(2, false)];
// The table with the loaf on it (frames 0-2 as above), the loaf's napkin on
// the cloth's top; the covered loaf (rain) as 3 more.
const TABLE_H = 14, LOAF_UP = 10;
const withLoaf = (rows, cloth) => stamp(stamp(blank(32, 24), rows, 0, 10), loafRows(cloth), 6, 0);
const TABLE = [
  ...TABLE_LOOKS.map((t) => stamp(blank(32, 24), t, 0, 10)),
  ...TABLE_LOOKS.map((t) => withLoaf(t, false)),
  ...TABLE_LOOKS.map((t) => withLoaf(t, true)),
];
const tableFrame = (loaf, cloth, flap) => (loaf ? (cloth ? 6 : 3) : 0) + flap;

// ---- the wheat and stubble along a card's top, tiles 16 × 14: 0 standing,
// 1 bowing a little, 2 bowing hard (storm), 3 stubble.
function wheatRows(lean) {
  const g = g2(16, 16);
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
// A stook: sheaves leaning together, tied, 18 × 20.
function stookRows() {
  const g = g2(18, 20);
  for (const [x0, x1, ch] of [[1, 7, "q"], [16, 10, "q"], [4, 8, "G"], [13, 9, "G"], [8, 8, "H"], [10, 9, "G"]]) thick(g, x0, 19, x1, 5, ch, 2);
  for (const [x, y] of [[8, 1], [9, 2], [7, 3], [10, 3], [6, 4], [11, 4], [8, 4], [9, 5], [5, 5], [12, 5], [8, 0], [10, 1]]) { px(g, x, y, "H"); px(g, x, y + 1, "G"); }
  hl(g, 5, 12, 11, "a"); hl(g, 5, 12, 12, "Q");
  return out(g);
}
const STOOK = [stookRows()];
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
  const g = g2(RW, RH), turn = f < 4 ? f : 0;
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
    seated(g, 5, o.hood ? 9 : 7, "d", { hat: false });
    seated(g, 13, o.hood ? 9 : 7, "X", { hat: true });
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
// A leafy tree for shade, 48 × 50.
function treeRows() {
  const g = g2(48, 50);
  for (let y = 24; y < 50; y++) { hl(g, 22, 26, y, "a"); px(g, 22, y, "Q"); }
  line(g, 23, 30, 14, 22, "a"); line(g, 25, 28, 34, 20, "a");
  for (const [x, y, r] of [[12, 17, 11], [24, 12, 12], [36, 17, 11], [18, 24, 8], [31, 24, 9]]) oval(g, x, y, r, r * 0.82, "X");
  for (const [x, y, r] of [[10, 13, 8], [22, 8, 8], [34, 13, 8], [27, 18, 6], [16, 20, 5]]) oval(g, x, y, r, r * 0.7, "W");
  return out(g);
}
const TREE = [treeRows()];

// ---- the arcade (rain): three stone arches on pillars, 96 × 34, seen from
// the front; the figures stand before it.
function arcadeRows() {
  const g = g2(104, 34);
  for (let y = 0; y <= 33; y++) hl(g, 0, 103, y, y < 2 ? "U" : "S");
  hl(g, 0, 103, 2, "T"); hl(g, 0, 103, 3, "T");
  for (let a = 0; a < 3; a++) {
    const x0 = 6 + a * 33, cx = x0 + 12.5;
    for (let y = 5; y <= 33; y++) for (let x = x0; x <= x0 + 25; x++) {
      const inside = y >= 17 || ((x - cx) / 12.7) ** 2 + ((y - 17) / 12) ** 2 <= 1;
      if (inside) px(g, x, y, "U");
      const ring = y < 17 && ((x - cx) / 14.5) ** 2 + ((y - 17) / 14) ** 2 <= 1 && !inside;
      if (ring) px(g, x, y, "T");
    }
  }
  for (let a = 0; a < 4; a++) { const x = a === 0 ? 0 : a * 33 - 1; for (let y = 16; y <= 33; y++) { hl(g, x, x + 5, y, "T"); px(g, x + 5, y, "S"); } hl(g, x - 1, x + 6, 16, "w"); }
  return out(g);
}
const ARCADE = [arcadeRows()];

// ---- the kolo: a ring of dancers seen a little from above, joined hand in
// hand, turning. Each frame is drawn from the ring's angle: the far dancers
// higher and behind, the near ones lower and in front; a dancer on the near
// side shows its face, one on the far side its back.
const KW = 88, KH = 34, KF = 42, KN = 7;
const DANCERS = [
  { top: "n", skirt: "n", trim: "G", hair: "A", bun: true, straw: true }, // the bandašica, leading
  { top: "n", skirt: "t", vest: "V", hat: true, wreath: true }, // the bandaš beside her
  { top: "n", skirt: "u", vest: "d", hair: "A" },
  { top: "n", skirt: "t", vest: "b", hat: true },
  { top: "n", skirt: "d", vest: "V", hair: "b" },
  { top: "n", skirt: "t", vest: "X", hat: true },
  { top: "n", skirt: "X", vest: "d", hair: "k" },
];
function dancer(g, x, y, who, front, step) {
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
  for (let yy = b + 3; yy <= b + 7; yy++) hl(g, x - 2, x + 1, yy, front ? "s" : who.hair || "b");
  if (front) { px(g, x - 1, b + 5, "k"); px(g, x + 1, b + 5, "k"); hl(g, x - 1, x, b + 7, "f"); }
  else hl(g, x - 1, x, b + 7, "s");
  if (who.hat) {
    hl(g, x - 2, x + 1, b, "h"); hl(g, x - 2, x + 1, b + 1, "h"); hl(g, x - 4, x + 3, b + 2, "h");
    if (!front) { hl(g, x - 4, x + 3, b + 3, "i"); px(g, x - 2, b + 7, "s"); px(g, x + 1, b + 7, "s"); }
    if (who.wreath) { for (let i = -3; i <= 2; i++) { px(g, x + i, b + 1, i % 2 ? "G" : "H"); px(g, x + i, b, i % 2 ? "H" : "."); } }
  } else {
    hl(g, x - 2, x + 1, b + 2, who.hair || "A"); hl(g, x - 3, x + 2, b + 3, who.hair || "A");
    px(g, x - 3, b + 4, who.hair || "A"); px(g, x + 2, b + 4, who.hair || "A");
    if (who.bun) {
      if (front) { px(g, x + 2, b + 2, "A"); px(g, x + 3, b + 2, "H"); px(g, x + 3, b + 1, "H"); px(g, x + 2, b + 1, "G"); }
      else { oval(g, x, b + 5, 2, 2, "B"); px(g, x, b + 4, "H"); px(g, x + 1, b + 4, "G"); px(g, x - 1, b + 4, "H"); }
    }
  }
}
function koloFrame(t) {
  const g = g2(KW, KH), cx = KW / 2, rx = 31, ry = 5.6, base = KH - 1 - ry;
  const at = DANCERS.map((who, i) => {
    const a = Math.PI * 2 * (i / KN - t / KF) + Math.PI / 2, s = Math.sin(a);
    return { who, i, x: Math.round(cx + rx * Math.cos(a)), y: Math.round(base + ry * s), s };
  });
  // the joined hands: an arm from each to the next, drawn at the farther depth
  const items = at.map((q) => ({ d: q.y, draw: () => dancer(g, q.x, q.y, q.who, q.s >= 0, Math.floor(t / 2) + q.i) }));
  at.forEach((q, i) => {
    const n = at[(i + 1) % KN];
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

// ---- the sheets
const A = (frames, o = {}) => ({ frames, pal: DZ_PAL, ...o });
const flat = (frames) => A(frames, { ring: false });
const snowOf = (frames, o) => flat(snowTop(frames, o));
const ART = {
  ...Object.fromEntries(WHO.map((k) => [k, A(CAST[k])])),
  ...Object.fromEntries(WHO.map((k) => [`${k}Snow`, snowOf(CAST[k], { rel: true, maxRow: 2 })])),
  loaf: A(LOAF), wreath: A(WREATH), peg: A(PEG), table: A(TABLE), spark: flat(SPARK), wheat: flat(WHEAT), stook: A(STOOK), fan: A(FAN), lantern: A(LANTERN),
  ...Object.fromEntries(Object.entries(RIGS).map(([k, f]) => [k, A(f)])),
  ...Object.fromEntries(Object.entries(RIGS).map(([k, f]) => [`${k}Snow`, snowOf(f, { maxRow: 20 })])),
  tree: A(TREE), treeSnow: snowOf(TREE, { maxRow: 26 }),
  tableSnow: snowOf(TABLE, { maxRow: 24 }),
  arcade: A(ARCADE), arcadeSnow: snowOf(ARCADE, { maxRow: 0 }),
  kolo: A(KOLO),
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
// The card a scene is played on: the widest upper card, one with the most
// room above it first; kept for the window.
function homeCard(run) {
  const W = run.dz;
  const all = DECOR.forDecor(run.owner);
  if (W.home && all.some((c) => c.el === W.home)) return W.home;
  const up = upperCards(all, 150, 0.85);
  const best = blankFirst(up.slice().sort((a, b) => b.width - a.width), { w: 200, up: 66 })[0];
  W.home = best ? best.el : null;
  return W.home;
}
// The leg figures walk on: the home card's top when a figure of `room` px
// fits it, else the foot of the screen. → { L, card }
function stage(run, room) {
  const el = homeCard(run), c = el && DECOR.forPass(run.owner).find((k) => k.el === el && k.room >= room);
  if (c) return { L: cardLeg(c, 1, 12), card: c };
  return { L: null, card: null };
}
const floorLeg = () => ({ x0: 0, x1: innerWidth, y: innerHeight - 4, c: null });
// Where a decoration's first box is (viewport px), or null.
function spot(d) {
  const b = propLive(d, true) && firstBox(d);
  return b ? { x: b.x + b.w / 2, y: b.y + b.h, l: b.x, r: b.x + b.w, b } : null;
}

// ---- decorations
// A still picture standing on the home card at `at` (fraction of its width).
function stand(run, key, name, o) {
  const W = run.dz, have = propLive(W[key], true);
  if (have) { if (o.data) Object.assign(have.data, o.data); DECOR.redraw(have); return have; }
  const el = homeCard(run);
  if (!el) return null;
  const sp = sprites()[name];
  return (W[key] = run.decorate({
    id: key, zone: "centre-top", at: o.at != null ? o.at : 0.5, w: o.w || sp.w, h: sp.h, inset: 6, sink: 2, data: { f: 0, ...o.data },
    pick: onCardEl(el),
    draw: (box) => {
      box.el.innerHTML = o.draw ? o.draw(box, sp) : frameHtml(sp, box.data.f, 0, 0, { attrs: `data-frame="${box.data.f}"` });
      if (o.drawn) o.drawn(box, sp);
    },
  }));
}
// The table: empty, or with the loaf set down on it (data.loaf); its cloth
// lifts in wind; a lamp's glow from dusk and in fog.
function tableOn(run, p, loaf, cloth) {
  const data = { loaf, cloth, wind: p.windy, lit: p.lit, snow: p.snow };
  return stand(run, "table", "table", {
    data, at: 0.5,
    drawn: (box, sp) => {
      if (!box.data.wind) return;
      const img = box.el.querySelector("[data-table] img");
      if (img) run.loop(img, sp.w, 900, 2, tableFrame(box.data.loaf, box.data.cloth, 1));
    },
    draw: (box, sp) => {
      const d = box.data, f = tableFrame(d.loaf, d.cloth, 0), c = tableFrame(d.loaf, d.cloth, 1);
      let h = frameHtml(sp, d.wind ? c : f, 0, 0, { attrs: `data-table="${d.loaf ? (d.cloth ? "covered" : "loaf") : "empty"}"` });
      if (d.snow) h += frameHtml(sprites().tableSnow, d.wind ? c : f, 0, 0, { attrs: "data-snow" });
      if (d.lit) h = steadyGlowHtml(130, sp.w / 2, sp.h - 22, { opacity: 0.45 }) + h;
      return h;
    },
  });
}
// The wreath on its peg.
const pegOn = (run, p, at) => stand(run, "peg", "peg", { at });
// The wheat (or stubble, lean 3) along the home card and another.
function wheatOn(run, p, stubble) {
  const W = run.dz;
  if (propLive(W.wheat, true)) { W.wheat.data.f = stubble ? 3 : p.lean; DECOR.redraw(W.wheat); return W.wheat; }
  const el = homeCard(run);
  if (!el) return null;
  return (W.wheat = edgeStrip(run, "wheat", {
    h: sprites().wheat.h, sink: 3, inset: 4, max: 2, data: { f: stubble ? 3 : p.lean },
    sprite: () => sprites().wheat,
    frames: (box) => box.data.f,
    pick: (cards) => {
      const home = cards.filter((c) => c.el === el);
      return [...home, ...blankFirst(upperCards(cards.filter((c) => c.el !== el), 120, 0.85), { w: 120, up: 30 })].slice(0, 2);
    },
    drawn: (box) => { if (box.data.f === 1 || box.data.f === 2) box.el.querySelectorAll("img").forEach((img, i) => sway(img.parentElement, p.wind, { k: 0.4, origin: "50% 100%" })); },
  }));
}
function arcadeOn(run, p) {
  const W = run.dz;
  if (!p.wet) { if (propLive(W.arcade, true)) DECOR.retire(W.arcade); W.arcade = null; return null; }
  return stand(run, "arcade", "arcade", { at: 0.5 });
}
// Retire what this sequence's plan does not name.
function tidy(run, keep) {
  for (const k of ["table", "peg", "wheat", "stook", "arcade", "tree"]) {
    if (!keep.includes(k) && propLive(run.dz[k], true)) { DECOR.retire(run.dz[k]); run.dz[k] = null; }
  }
}

// ---- the people
// The bandaš's actor name, written as `name: "bandas"` for the self-test descriptor's check.
const BANDAS = { name: "bandas" };
const FIT = { umbrella: [8, -12], glow: 80, mouth: [6, 14] };
const WET_FREE = { glow: 80, mouth: [6, 14] }; // both hands taken: no umbrella
// A person takes the shared looks; a thing (the loaf, a carriage, the tree) only the snow lying on it.
function dressFor(run, look, name, o = FIT) {
  const snow = sprites()[`${name.replace(/(Wreath|Both|Straw)$/, "")}Snow`];
  return (el) => {
    if (CAST[name]) LOOKS.dress(run, el, look, { ...o, strips: { snow } });
    else if (look.acc === "snow" && snow) run.wear(el, snow, null, null, "snow");
  };
}
function actor(C, run, ctx, name, o) {
  const look = LOOKS.of(ctx), a = C.actor(sprites()[name], o && o.as ? o.as : name, { dress: dressFor(run, look, name, o && o.fit) });
  a.kind = name;
  return a;
}
// A figure changes its sheet (the wreath on his hat, the straw in her hair).
function become(run, C, a, name) {
  C.swap(a, sprites()[name]);
  a.kind = name;
}
// Put a where it starts (faded out) and fade it in.
function fadeIn(C, a, x, y, d, f = FR.stand) {
  C.place(a, x, y, d);
  C.pose(a, f, d);
  return C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], 500);
}
function vanish(C, a) { return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 400); }
// Walk to x over ms, facing d (also backwards), the legs stepping from frame
// `from`.
function step(C, a, x, ms, d, from = 0, rest = FR.stand) {
  const x0 = a.x;
  C.pose(a, { from, n: 4, ms: 560 }, d);
  a.x = x;
  return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms).then((ok) => { if (ok) C.pose(a, rest, d); return ok; });
}
const walkTo = (C, a, x, speed = 46, from = 0, rest = FR.stand) => step(C, a, x, Math.max(200, (Math.abs(x - a.x) / speed) * 1000), Math.sign(x - a.x) || a.d, from, rest);
// A thing pinned in a figure's hands: a picture at (x, y) of its own box.
const pin = (a, sp, x, y, f = 0, name = "held") => wearFrame(a.el, sp, x, y, name, f);
// The straw glint in the heat, slow (never a blink), at (x, y) of a
// figure's box or a decoration's (it goes with what it shines on).
function glint(run, parent, x, y) {
  const sp = sprites().spark, el = frameEl(sp, 0, x - sp.w / 2, y - sp.h / 2, { attrs: "data-glint" });
  el.style.opacity = "0";
  parent.appendChild(el);
  const an = run.fx(el, [{ opacity: 0 }, { opacity: 0.95 }, { opacity: 0 }], { duration: 4600, easing: "ease-in-out" });
  an.finished.then(() => el.remove(), () => el.remove());
}

// ---- the scenes
// Two days before: stubble and stooks; the girl plaits the wreath.
async function plait(run, ctx, p) {
  wheatOn(run, p, true);
  const st = stand(run, "stook", "stook", { at: 0.3, w: 130, draw: (box, sp) => [0, 44, 94].map((x, i) => frameHtml(sp, 0, x, i === 1 ? 4 : 0, { attrs: "data-stook" })).join("") });
  if (!(await run.settle(1500))) return;
  const S = sprites(), at = stage(run, 60), L = at.L || floorLeg(), s = spot(st), right = s ? s.r + 26 : innerWidth / 2 + 40;
  await castPass(run, { side: 1, legs: at.L ? [L] : null, stand: FR.stand }, async (C) => {
    const g = actor(C, run, ctx, "bandasica", { as: "girl" });
    const x = Math.min(right, Math.max(L.x0, L.x1) - 10);
    await $(fadeIn(C, g, Math.max(L.x0, L.x1) - 6, L.y, -1));
    await $(walkTo(C, g, x));
    C.pose(g, FR.held, -1);
    let w = null;
    for (let k = 0; k < 4; k++) {
      if (w) w.remove();
      w = pin(g, S.wreath, 22, 20, k);
      nod(run, g, 500);
      await $(C.wait(1500));
      if (k === 1) { C.pose(g, FR.bow, -1); w.style.visibility = "hidden"; await $(C.wait(700)); C.pose(g, FR.held, -1); w.style.visibility = ""; }
    }
    // she holds it up to see it
    w.remove();
    w = pin(g, S.wreath, 20, -2, 3);
    C.pose(g, FR.reach, -1);
    if (p.hot) glint(run, g.el, 8, 6);
    await $(C.wait(2600));
    w.remove();
    w = pin(g, S.wreath, 22, 20, 3);
    await $(walkTo(C, g, Math.max(L.x0, L.x1) - 6, 40, FR.carry, FR.held));
    await $(vanish(C, g));
  });
  await run.sleep(900);
}
// The day before: the loaf of new flour cools on the cloth, the wreath hangs
// on its peg.
async function cooling(run, ctx, p) {
  const table = tableOn(run, p, true, false);
  const pg = pegOn(run, p, 0.15);
  if (!(await run.settle(1500))) return;
  const at = stage(run, 60), L = at.L || floorLeg(), t = spot(table), cx = t ? t.x : innerWidth / 2;
  // she comes on the side of the table away from the peg
  const q = spot(pg), side = q && q.x > cx ? -1 : 1, end = side > 0 ? Math.max(L.x0, L.x1) - 6 : Math.min(L.x0, L.x1) + 6;
  await castPass(run, { side: 1, legs: at.L ? [L] : null, stand: FR.stand }, async (C) => {
    const g = actor(C, run, ctx, "bandasica", { as: "girl" });
    const beside = cx + side * 50;
    await $(fadeIn(C, g, side > 0 ? Math.min(end, cx + 120) : Math.max(end, cx - 120), L.y, -side));
    await $(walkTo(C, g, beside));
    C.pose(g, FR.stand, -side);
    // the warmth of the loaf rises; she fans it with a cloth
    const f = pin(g, sprites().fan, 26, 24, 0, "fan");
    C.pose(g, FR.held, -side);
    for (let k = 0; k < 5; k++) {
      puff(run, cx + (k % 2 ? 6 : -6), L.y - 46, { n: 2, spread: 10, colour: "#f4efe2", dy: -14 });
      run.fx(f.firstElementChild || f, [{ transform: "rotate(0deg)" }, { transform: "rotate(-22deg)" }, { transform: "rotate(0deg)" }], { duration: 800 });
      await $(C.wait(1100));
    }
    f.remove();
    C.pose(g, FR.bow, -side);
    await $(C.wait(1400));
    C.pose(g, FR.stand, -side);
    await $(C.wait(1200));
    await $(walkTo(C, g, end));
    await $(vanish(C, g));
  });
  await run.sleep(900);
}
// Before dawn: the carriage and pair wait, the horses' heads low (in heat
// under a tree); a man with a lantern looks them over.
async function stable(run, ctx, p) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), at = stage(run, 70), L = at.L || floorLeg(), W = Math.abs(L.x1 - L.x0), lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  const name = p.wet ? "rigWaitHood" : "rigWait";
  await castPass(run, { side: 1, legs: at.L ? [L] : null, stand: FR.stand }, async (C) => {
    const rx = Math.min(hi - S.rigWait.w / 2, lo + S.rigWait.w / 2 + Math.max(0, W - S.rigWait.w) * 0.2);
    let tree = null;
    if (p.hot) { tree = actor(C, run, ctx, "tree", { as: "tree", fit: {} }); await $(fadeIn(C, tree, rx - 4, L.y, 1, 0)); }
    const rig = actor(C, run, ctx, name, { as: "rig", fit: {} });
    await $(fadeIn(C, rig, rx, L.y, 1, 5));
    const man = actor(C, run, ctx, "manA", { as: "man" });
    await $(fadeIn(C, man, hi - 8, L.y, -1));
    pin(man, S.lantern, -2, 26, 0, "lantern");
    run.glow(man.el, 90, 8, 34);
    await $(walkTo(C, man, rx + S.rigWait.w / 2 + 14));
    // the near horse lifts its head to him and lowers it again
    C.pose(rig, 4, 1);
    nod(run, man, 600);
    await $(C.wait(2400));
    C.pose(rig, 5, 1);
    await $(C.wait(1200));
    await $(walkTo(C, man, hi - 8));
    await $(vanish(C, man));
    await $(C.wait(1200));
  });
  await run.sleep(900);
}
// At dawn: standing wheat, the wreath on its peg; she comes to look at it.
async function peg(run, ctx, p) {
  wheatOn(run, p, false);
  const pg = pegOn(run, p, 0.4);
  if (!(await run.settle(1500))) return;
  const at = stage(run, 60), L = at.L || floorLeg(), s = spot(pg), x = s ? s.x : innerWidth / 2;
  await castPass(run, { side: 1, legs: at.L ? [L] : null, stand: FR.stand }, async (C) => {
    const g = actor(C, run, ctx, "bandasica", { as: "girl" });
    await $(fadeIn(C, g, Math.max(L.x0, L.x1) - 6, L.y, -1));
    await $(walkTo(C, g, Math.min(x + 38, Math.max(L.x0, L.x1) - 10), 40));
    C.pose(g, FR.held, -1);
    await $(C.wait(900));
    C.pose(g, FR.reach, -1);
    const box = s && firstBox(pg);
    if (p.hot && box) glint(run, box.el, box.w / 2 + 6, 26);
    await $(C.wait(2400));
    C.pose(g, p.windy ? FR.head : FR.stand, -1);
    await $(C.wait(2000));
    C.pose(g, FR.bow, -1);
    await $(C.wait(900));
    await $(walkTo(C, g, Math.max(L.x0, L.x1) - 6, 40, p.windy ? FR.windy : 0));
    await $(vanish(C, g));
    await $(C.wait(1000));
  });
  await run.sleep(900);
}
// The morning: she sets the wreath on his hat, pins the straw ornament on his
// waistcoat and sets the matching one in her hair.
async function wreath(run, ctx, p) {
  const arc = arcadeOn(run, p);
  if (!(await run.settle(1500))) return;
  const S = sprites(), at = stage(run, 62), L = at.L || floorLeg(), lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  const under = arc && spot(arc), mid = under ? under.x : at.L ? (lo + hi) / 2 : innerWidth / 2;
  await castPass(run, { side: 1, legs: at.L ? [L] : null, stand: FR.stand }, async (C) => {
    const fit = p.wet ? WET_FREE : FIT; // under the arcade no umbrellas
    const him = actor(C, run, ctx, "bandas", { as: BANDAS.name, fit }), her = actor(C, run, ctx, "bandasica", { as: "bandasica", fit });
    await $(fadeIn(C, him, Math.max(lo + 14, mid - 60), L.y, 1));
    await $(walkTo(C, him, mid - 15));
    const start = Math.min(hi - 8, mid + 90);
    await $(fadeIn(C, her, start, L.y, -1, FR.held));
    let w = pin(her, S.wreath, 22, 20, 3);
    await $(walkTo(C, her, mid + 15, 42, FR.carry, FR.held));
    // he bends his head (a hand holds the hat down in wind)
    C.pose(him, p.windy ? FR.head : FR.bow, 1);
    await $(C.wait(900));
    C.pose(her, FR.reach, -1);
    w.remove();
    w = pin(her, S.wreath, 24, 0, 3);
    await $(C.wait(900));
    w.remove();
    become(run, C, him, "bandasWreath");
    C.pose(him, p.windy ? FR.head : FR.stand, 1);
    C.pose(her, FR.stand, -1);
    if (p.hot) glint(run, him.el, 26, 8);
    await $(C.wait(1700));
    // the straw ornament on his waistcoat
    C.pose(her, FR.held, -1);
    await $(C.wait(900));
    become(run, C, him, "bandasBoth");
    puff(run, him.x + 6, him.y - 28, { n: 3, spread: 8, colour: "#f0cf63", dy: -4 });
    await $(C.wait(900));
    // and the matching one in her own hair
    C.pose(her, FR.head, -1);
    await $(C.wait(900));
    become(run, C, her, "bandasicaStraw");
    puff(run, her.x - 6, her.y - 42, { n: 3, spread: 8, colour: "#f0cf63", dy: -4 });
    await $(C.wait(700));
    C.pose(her, FR.stand, -1);
    C.pose(him, p.windy ? FR.head : FR.stand, 1);
    nod(run, him, 600);
    nod(run, her, 700);
    await $(C.wait(2400));
    await Promise.all([walkTo(C, him, hi - 40, 40, p.windy ? FR.windy : 0), walkTo(C, her, hi - 10, 40)]);
    await $(Promise.all([vanish(C, him), vanish(C, her)]));
  });
  await run.sleep(900);
}
// The afternoon: along the foot of the screen (the town's street) the couple
// walk in front, the open carriages and people in their best behind; in the
// heat one carriage waits in a tree's shade.
async function procession(run, ctx, p) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, d = run.dzSide, phone = innerWidth < 600;
  const speed = 62 * k;
  await castPass(run, { side: d, legs: null, stand: FR.stand }, async (C) => {
    const y = innerHeight - 4, vw = innerWidth;
    const rig = p.wet ? "rigHood" : p.windy ? "rigWind" : "rig";
    // the horses in the shade, at the far side of the screen
    if (p.hot) {
      const sx = d > 0 ? vw - 70 : 70;
      const tree = actor(C, run, ctx, "tree", { as: "tree", fit: {} });
      await $(fadeIn(C, tree, sx, y, 1, 0));
      const rest = actor(C, run, ctx, "rigWait", { as: "shade-rig", fit: {} });
      await $(fadeIn(C, rest, sx - d * 10, y, -d, 5));
    }
    // [kind, how far behind the front, its name]
    const list = [["bandasicaStraw", 0, "bandasica"], ["bandasBoth", 26, BANDAS.name], [rig, 112, "rig"], ["womanA", 210, "guest"], ["manB", 236, "guest"]];
    if (!phone) list.push([rig, 330, "rig"], ["womanB", 420, "guest"], ["manA", 446, "guest"]);
    const far = list[list.length - 1][1];
    const M = list.map(([kind, back, as]) => {
      const a = actor(C, run, ctx, kind, { as, fit: as === "rig" ? {} : FIT });
      const x0 = d > 0 ? -60 - back : vw + 60 + back, x1 = d > 0 ? vw + 60 + far - back : -60 - far + back;
      C.place(a, x0, y, d);
      return { a, as, x0, x1 };
    });
    const ms = (Math.abs(M[0].x1 - M[0].x0) / speed) * 1000;
    M.forEach(({ a, as }) => {
      const held = p.windy && /^(bandas|manA|manB)/.test(a.kind);
      C.pose(a, as === "rig" ? { from: 0, n: 4, ms: 640 / k } : { from: held ? FR.windy : 0, n: 4, ms: 620 / k }, d);
    });
    if (p.hot) glint(run, M[1].a.el, 24, 8);
    await $(Promise.all(M.map((m) => C.move(m.a.el, [C.at(m.a, m.x0, y), C.at(m.a, m.x1, y)], ms))));
  });
  await run.sleep(900);
}
// Dusk, the heart: the bandaš and bandašica carry the loaf of new wheat
// between them, hold it out and set it down on the cloth-covered table.
// Nobody receives it.
const HALF = 30; // px from the loaf's middle to each carrier's
async function handing(run, ctx, p) {
  const table = tableOn(run, p, false, p.wet);
  if (!(await run.settle(1500))) return;
  const S = sprites(), at = stage(run, 62), L = at.L || floorLeg(), t = spot(table), lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  const cx = t ? t.x : innerWidth / 2, d = run.dzSide;
  await castPass(run, { side: d, legs: at.L ? [L] : null, stand: FR.stand }, async (C) => {
    let tb = null;
    if (!t) { tb = actor(C, run, ctx, "table", { as: "table", fit: {} }); await $(fadeIn(C, tb, cx, L.y, 1, tableFrame(false, p.wet, 0))); }
    // he behind on the side they come from, she ahead on the other, the loaf between
    const start = d > 0 ? Math.max(lo + HALF + 6, cx - 150) : Math.min(hi - HALF - 6, cx + 150);
    const him = actor(C, run, ctx, "bandasBoth", { as: BANDAS.name, fit: WET_FREE }), her = actor(C, run, ctx, "bandasicaStraw", { as: "bandasica", fit: WET_FREE });
    const loaf = actor(C, run, ctx, "loaf", { as: "loaf", fit: {} });
    const hold = L.y - 22, lf = p.wet ? 1 : 0;
    await $(Promise.all([fadeIn(C, him, start - HALF, L.y, 1, FR.held), fadeIn(C, her, start + HALF, L.y, -1, FR.held), fadeIn(C, loaf, start, hold, 1, lf)]));
    await $(C.wait(500));
    const ms = Math.max(1600, (Math.abs(cx - start) / 34) * 1000);
    C.pose(loaf, lf, 1);
    loaf.x = cx;
    await $(Promise.all([
      step(C, him, cx - HALF, ms, 1, FR.carry, FR.held),
      step(C, her, cx + HALF, ms, -1, FR.carry, FR.held),
      C.move(loaf.el, [C.at(loaf, start, hold), C.at(loaf, cx, hold)], ms),
    ]));
    loaf.y = hold;
    Object.assign(loaf.el.style, C.at(loaf, cx, hold));
    // hold it out, high between them
    await $(C.wait(600));
    const up = hold - 6;
    C.pose(him, FR.offer, 1);
    C.pose(her, FR.offer, -1);
    await $(C.move(loaf.el, [C.at(loaf, cx, hold), C.at(loaf, cx, up)], 900, "ease-in-out"));
    nod(run, him, 700);
    nod(run, her, 700);
    if (p.hot) glint(run, him.el, 26, 8);
    await $(C.wait(2600));
    // and set it down on the cloth
    const down = L.y - (TABLE_H + LOAF_UP - 1) * 2 + 2;
    C.pose(him, FR.held, 1);
    C.pose(her, FR.held, -1);
    await $(C.move(loaf.el, [C.at(loaf, cx, up), C.at(loaf, cx, down)], 1400, "ease-in-out"));
    loaf.y = down;
    if (t) {
      const d2 = tableOn(run, p, true, p.wet);
      if (!d2) return;
      await $(C.wait(200));
      await $(vanish(C, loaf));
    } else {
      C.pose(tb, tableFrame(true, p.wet, 0), 1);
      await $(vanish(C, loaf));
    }
    C.pose(him, FR.bow, 1);
    C.pose(her, FR.bow, -1);
    await $(C.wait(900));
    // they step back, hands free: a hat held down in the wind
    await Promise.all([step(C, him, cx - HALF - 10, 700, 1, 0, p.windy ? FR.head : FR.stand), step(C, her, cx + HALF + 10, 700, -1)]);
    await $(C.wait(3200));
    const off = d > 0 ? hi - 8 : lo + 8;
    await Promise.all([walkTo(C, him, off - d * 34, 40, p.windy ? FR.windy : 0), walkTo(C, her, off, 40)]);
    await $(Promise.all([vanish(C, him), vanish(C, her)]));
    await $(C.wait(2000));
  });
  await run.sleep(900);
}
// The evening: the bandašica comes, the ring joins and turns round; in rain
// it dances under the arcade.
async function kolo(run, ctx, p) {
  arcadeOn(run, p);
  if (!(await run.settle(1500))) return;
  const S = sprites(), at = stage(run, 62), L = at.L || floorLeg(), lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  const d = spot(run.dz.arcade), mid = d ? d.x : at.L ? (lo + hi) / 2 : innerWidth / 2;
  await castPass(run, { side: 1, legs: at.L ? [L] : null, stand: FR.stand }, async (C) => {
    const lead = actor(C, run, ctx, "bandasicaStraw", { as: "bandasica", fit: WET_FREE });
    await $(fadeIn(C, lead, Math.min(hi - 8, mid + 110), L.y, -1));
    await $(walkTo(C, lead, mid, 46));
    C.pose(lead, FR.reach, -1);
    await $(C.wait(800));
    const ring = C.actor(S.kolo, "kolo", { dress: (el) => { if (p.lit) run.glow(el, 120, S.kolo.w / 2, S.kolo.h / 2); } });
    C.place(ring, mid, L.y + 2, 1);
    C.pose(ring, { from: 0, n: KF, ms: p.wind >= 2 ? 9000 : 11000 }, 1);
    await $(C.move(ring.el, [{ ...C.at(ring, mid, L.y + 2), opacity: 0 }, { ...C.at(ring, mid, L.y + 2), opacity: 1 }], 900));
    await $(vanish(C, lead));
    // one looks on; in wind holding his hat
    let man = null;
    if (hi - mid > S.kolo.w / 2 + 24) {
      man = actor(C, run, ctx, "manB", { as: "man" });
      await $(fadeIn(C, man, mid + S.kolo.w / 2 + 16, L.y, -1, p.windy ? FR.head : FR.stand));
    }
    for (let i = 0; i < 4; i++) {
      await $(C.wait(2600));
      if (man) nod(run, man, 700);
    }
    lead.x = mid;
    await $(fadeIn(C, lead, mid, L.y, -1));
    await $(C.move(ring.el, [{ ...C.at(ring, mid, L.y + 2), opacity: 1 }, { ...C.at(ring, mid, L.y + 2), opacity: 0 }], 900));
    await $(walkTo(C, lead, Math.min(hi - 8, mid + 110)));
    await $(vanish(C, lead));
    if (man) await $(vanish(C, man));
  });
  await run.sleep(900);
}
const PLAY = { plait, cooling, stable, peg, wreath, procession, handing, kolo };
// The decorations each scene keeps.
const KEEPS = { plait: ["stook", "wheat"], cooling: ["table", "peg"], stable: [], peg: ["peg", "wheat"], wreath: ["arcade"], procession: [], handing: ["table"], kolo: ["arcade"] };

// ---- one sequence
async function duzijanca(run, ctx) {
  run.dz = run.dz || {};
  run.dzSide = -(run.dzSide || -1); // alternate the side they come from
  const p = plan(ctx);
  tidy(run, KEEPS[p.scene]);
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
  internals: { ART, DZ_PAL, CAST, LOAF, TABLE, WHEAT, KOLO, KF, KN, DANCERS, FR, SCENES, DAY_SCENES, KEEPS, plan, sceneOf, tableFrame, man, woman, sprites },
});
