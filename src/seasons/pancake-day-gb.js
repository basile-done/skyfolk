// pancake-day-gb: Pancake Day, Shrove Tuesday (United Kingdom): the bell and the batter in the morning, the pancake race around noon, the long rope on a seafront in the afternoon, a pancake tossed and eaten from the pan at dusk, then the empty pan and a lemon
//
// One day, the day itself; plan() picks the scene from the time of day:
//   small hours   "empty"  asleep at the table by the empty pan and a lemon
//   dawn          "batter" eggs into a jug and whisked
//   morning       "bell"   a bell rung in a church tower (once a date), then
//                 "batter"
//   the noon hour "race"   runners in aprons, a scarf or a hat, each tossing
//                 a pancake in a frying pan as they run
//   afternoon     "race" until the date has seen two passes (a dashboard with
//                 no sun entity has no noon hour), then "rope": a thick rope
//                 across a seafront road, turned at each end, ten jumping
//   dusk          "toss"   a thin pancake flipped, caught, eaten from the pan
//   evening       "toss" if the date has not seen it, then "empty"
// The scenes on a card are one decoration each, drawn from a small state and
// moved by one ticker, so a redraw after a scroll shows the same moment. The
// race is actors over the card tops. The indoor scenes show the weather
// in their window only. The date remembers the bell rung, the batter
// whisked, the race passes, the pancake caught and the one dropped.

// ---- art
const PD_PAL = {
  ...PAL,
  P: "#f2c46b", p: "#b06a2a", // pancake, its brown patches
  I: "#3d4149", i: "#6a707b", // iron pan
  J: "#c9d6df", j: "#8fa3b3", // the jug
  B: "#f7e2a6", f: "#fff3cf", // batter and its froth
  W: "#9a6a3e", q: "#c99a63", // wood and its light
  A: "#f4efe2", z: "#cdc4ae", // apron, its shade
  H: "#5a3a22", h: "#2f2a2a", G: "#d9a93c", // hair
  C: "#c8423b", c: "#2f7d6a", D: "#3565a8", E: "#7b4a9e", F: "#d9782a", // coats and scarves
  T: "#3a4358", t: "#6b5640", S: "#2a2323", // trousers, shoes
  X: "#ffe14a", x: "#c9a51f", // lemon
  M: "#b7bec8", m: "#7f8894", // stone
  V: "#a0483a", // roof
  R: "#c7a06a", Q: "#8a6a42", // rope
  L: "#3c6e9c", N: "#5f94c0", // the sea
  K: "#e2574c", // hob ring
};
const SKINS = ["s", "l"];

// The front-facing jumper, 8 × 17 (child 8 × 14): capitals J coat, T legs,
// O hair or hat, s skin. Frames: 0 standing, 1 in the air (arms out, knees up).
const HEADS = {
  hair: ["..OOOO..", ".OOOOOO.", ".OssssO.", ".sksks..", "..ssss.."],
  hat: ["..OOOO..", "..OOOO..", "OOOOOOOO", ".sksks..", "..ssss.."],
  scarf: ["..OOOO..", ".OOOOOO.", ".OssssO.", ".OkskO..", "..OssO.."],
};
const JBODY = [".JJJJJJ.", "JJJJJJJJ", "sJJJJJJs", "sJJJJJJs", ".JJJJJJ.", "..TTTT..", "..TTTT..", "..T..T..", "..T..T..", "..T..T..", ".SS..SS.", "........"];
const JAIR = ["sJJJJJJs", "sJJJJJJs", "..JJJJ..", "..JJJJ..", "..JJJJ..", "..TTTT..", ".TT..TT.", ".SS..SS.", "........", "........", "........", "........"];
const KBODY = [".JJJJJJ.", "sJJJJJJs", "..JJJJ..", "..TTTT..", "..T..T..", "..T..T..", "..T..T..", ".SS..SS.", "........"];
const KAIR = ["sJJJJJJs", "..JJJJ..", "..JJJJ..", "..TTTT..", ".TT..TT.", ".SS..SS.", "........", "........", "........"];
const jumper = (head, kid) => (kid ? [[...HEADS[head], ...KBODY], [...HEADS[head], ...KAIR]] : [[...HEADS[head], ...JBODY], [...HEADS[head], ...JAIR]]);
// ten in the row: [head, kid, coat, legs, hair or hat, skin]
const ROW = [
  ["hair", 0, "C", "T", "H", "s"], ["hat", 0, "D", "t", "c", "l"], ["scarf", 0, "c", "T", "C", "s"], ["hair", 1, "F", "T", "G", "s"], ["hair", 0, "E", "t", "h", "l"],
  ["hat", 1, "c", "T", "C", "s"], ["hair", 0, "F", "T", "H", "s"], ["scarf", 0, "D", "t", "F", "l"], ["hair", 1, "C", "T", "h", "l"], ["hat", 0, "E", "T", "D", "s"],
];
const jumperFrames = ([head, kid, J, T, O, s]) => tint(jumper(head, kid), { J, T, O, S: "S", s }, "s");

// The rope turner, 10 × 19, facing right, both hands out. Frames: hands low,
// waist high, high.
function turner(at, coat, hat) {
  const g = grid(10, 19), [P, H, V] = pen(g);
  H(2, 5, 0, hat); H(1, 6, 1, hat); H(2, 5, 2, "s"); P(2, 2, "H"); H(2, 5, 3, "s"); P(5, 3, "k"); H(3, 4, 4, "s");
  for (let y = 5; y <= 11; y++) H(1, 5, y, coat);
  H(1, 5, 12, "T");
  for (let y = 13; y <= 17; y++) { H(1, 2, y, "T"); H(4, 5, y, "T"); }
  H(0, 2, 18, "S"); H(4, 6, 18, "S");
  const hand = [9, 6, 3][at];
  line(g, 5, 7, 8, hand, coat); line(g, 5, 8, 8, hand + 1, coat); P(9, hand, "s"); P(9, hand + 1, "s");
  return g.map((r) => r.join(""));
}
// The rope, 108 × 26, its ends at the turners' hands; 8 steps of one turn,
// step 0 touching the road, step 4 overhead. bow: px the wind carries its middle.
const ROPE_W = 108, ROPE_H = 26;
const ropeAt = (k, x, bow = 0) => {
  const th = (k * Math.PI) / 4, t = x / (ROPE_W - 1), u = 2 * t - 1, s = 1 - u * u * u * u;
  const end = 13 + 3 * Math.cos(th), mid = 13 + 11 * Math.cos(th);
  return end + (mid - end) * s + bow * s * Math.sin(th);
};
function rope(k, bow) {
  const g = grid(ROPE_W, ROPE_H), [P] = pen(g);
  let last = null;
  for (let x = 0; x < ROPE_W; x++) {
    const y = Math.round(ropeAt(k, x, bow));
    const a = last == null ? y : Math.min(y, last), b = last == null ? y : Math.max(y, last);
    for (let v = a; v <= b; v++) { P(x, v, x % 4 < 2 ? "R" : "Q"); P(x, v + 1, "Q"); }
    last = y;
  }
  return g.map((r) => r.join(""));
}
const ROPES = [0, 2].flatMap((bow) => Array.from({ length: 8 }, (_, k) => rope(k, bow))); // 0-7 straight, 8-15 bowed
const LIFT = [5, 4, 1, 0, 0, 0, 1, 4]; // art px the jumpers' feet are off the road, by rope step

// The sea front, 60 × 9: a stretch of sea (calm, white horses, rough), the
// wall with its rail, and the road below (dry, wet, snow).
function front(sea) {
  const g = grid(60, 9), [P, H, V] = pen(g);
  for (let y = 0; y <= 3; y++) H(0, 59, y + 1, y < 2 ? "N" : "L");
  if (sea === 0) for (let x = 3; x < 60; x += 14) H(x, x + 3, 2, "g");
  if (sea === 1) for (let x = 2; x < 60; x += 9) { H(x, x + 2, 1, "n"); P(x + 5, 3, "n"); }
  if (sea === 2) for (let x = 0; x < 60; x += 10) { H(x + 1, x + 4, 0, "n"); H(x, x + 6, 1, "n"); P(x + 8, 3, "n"); }
  H(0, 59, 5, "M"); H(0, 59, 8, "m"); H(0, 59, 6, "M"); H(0, 59, 7, "M");
  for (let x = 2; x < 60; x += 6) V(x, 5, 8, "m");
  return g.map((r) => r.join(""));
}
const ROAD = [["k", "w"], ["S", "v"], ["n", "g"]].map(([a, b]) => {
  const g = grid(60, 3), [, H] = pen(g);
  H(0, 59, 0, a === "k" ? "i" : a === "S" ? "I" : "n"); H(0, 59, 1, a === "n" ? "n" : "I"); H(0, 59, 2, "I");
  for (let x = 4; x < 60; x += 16) H(x, x + 6, 1, b);
  return g.map((r) => r.join(""));
});
const LAMP = [0, 1].map((lit) => {
  const g = grid(7, 28), [P, H, V] = pen(g);
  H(1, 5, 0, "S"); H(1, 5, 1, lit ? "y" : "J"); H(1, 5, 2, lit ? "y" : "J"); H(1, 5, 3, lit ? "y" : "j"); H(2, 4, 4, "S"); V(3, 5, 27, "S"); H(2, 4, 27, "S");
  return g.map((r) => r.join(""));
});

// The lamp over the kitchen table, 9 × 8: 0 out, 1 lit.
const LIGHT = [0, 1].map((lit) => {
  const g = grid(9, 8), [P, H, V] = pen(g);
  V(4, 0, 2, "S"); H(3, 5, 3, "c"); H(2, 6, 4, "c"); H(1, 7, 5, "c"); H(3, 5, 6, lit ? "y" : "J");
  return g.map((r) => r.join(""));
});

// The frying pan seen from the side: 14 × 3, handle to the left.
const PAN = ["..............", "kkkkkIIIIIIIII", "......iiiiiii."];
// The pancake, 10 × 5, turning: 0 flat, 1 tipped, 2 on edge (thin), 3 the
// other side (browned), 4 tipped back; 5 flat browned side.
const PANCAKE = [
  ["..........", "..........", ".PPPPPPPP.", "PPpPPPPpPP", ".........."],
  [".......PP.", ".....PPpP.", "...PPPPP..", ".PPpPP....", ".PP......."],
  ["..........", "..........", "pPpPPpPPpP", "..........", ".........."],
  [".PP.......", ".PpPPPP...", "..PPpPPP..", "....PPpPP.", ".......PP."],
  ["..........", "..PPPPPP..", "PPpPPPpPPP", "..pppppp..", ".........."],
  ["..........", "..........", ".PPpPPPpP.", "PPPPpPPPPP", ".........."],
];
// The flat pancake being eaten: whole, two thirds, a third.
const EATEN = [PANCAKE[0], PANCAKE[0].map((r) => r.slice(0, 7) + "..."), PANCAKE[0].map((r) => r.slice(0, 4) + "......")];

// The cook, 12 × 22, facing right in an apron. Frames: 0 the pan held, 1 the
// hand low (the dip), 2 the hand high (the flick), 3 a shrug, 4 the hand
// raised over the jug.
const HAND_Y = [11, 13, 8, 0, 6];
function cook(at) {
  const g = grid(12, 22), [P, H, V] = pen(g);
  H(3, 6, 0, "H"); H(2, 7, 1, "H"); H(2, 3, 2, "H"); H(4, 7, 2, "s"); H(2, 3, 3, "H"); H(4, 7, 3, "s"); P(6, 3, "k"); P(2, 4, "H"); H(3, 7, 4, "s"); H(4, 5, 5, "s");
  for (let y = 6; y <= 14; y++) H(2, 7, y, "D");
  V(4, 6, 8, "A"); H(4, 7, 9, "A"); for (let y = 10; y <= 17; y++) H(3, 7, y, "A"); H(3, 7, 17, "z");
  for (let y = 15; y <= 20; y++) { if (y > 17) { H(3, 4, y, "T"); H(6, 7, y, "T"); } else { P(2, y, "T"); } }
  H(2, 4, 21, "S"); H(6, 8, 21, "S");
  if (at === 3) { line(g, 2, 8, 0, 10, "D"); line(g, 7, 8, 10, 10, "D"); P(0, 9, "s"); P(10, 9, "s"); P(11, 9, "s"); }
  else {
    const y = HAND_Y[at];
    line(g, 5, 8, 8, y, "D"); line(g, 5, 9, 8, y + 1, "D"); H(9, 10, y, "s"); H(9, 10, y + 1, "s");
  }
  return g.map((r) => r.join(""));
}
// The child, 9 × 15, facing right. Frames: 0 standing, 1 the fork out, 2 the
// fork to the mouth, 3 laughing, arms up.
function child(at) {
  const g = grid(12, 15), [P, H, V] = pen(g);
  H(2, 5, 0, "G"); H(1, 6, 1, "G"); P(1, 2, "G"); H(2, 6, 2, "s"); H(2, 6, 3, "s"); P(5, 3, "k"); P(1, 3, "G"); H(2, 5, 4, "s");
  for (let y = 5; y <= 9; y++) H(2, 5, y, "C");
  H(2, 5, 10, "T"); for (let y = 11; y <= 13; y++) { P(2, y, "T"); P(5, y, "T"); } H(1, 2, 14, "S"); H(5, 6, 14, "S");
  if (at === 1) { line(g, 5, 7, 7, 8, "C"); P(8, 8, "s"); H(9, 11, 8, "m"); }
  if (at === 2) { line(g, 5, 7, 7, 6, "C"); P(7, 5, "s"); line(g, 6, 4, 7, 5, "m"); P(6, 4, "P"); }
  if (at === 3) { line(g, 2, 6, 0, 3, "C"); P(0, 2, "s"); line(g, 5, 6, 8, 3, "C"); P(8, 2, "s"); P(5, 4, "d"); }
  if (at === 0) { V(6, 6, 9, "C"); P(6, 10, "s"); }
  return g.map((r) => r.join(""));
}
// Someone at the table, 14 × 17, facing left. Frames: 0-1 asleep, the head on
// their arms (breathing); 2 sitting back, full; 3 a yawn.
function sitter(at) {
  const g = grid(14, 17), [P, H, V] = pen(g);
  H(7, 11, 12, "W"); V(12, 5, 16, "W"); V(8, 13, 16, "W"); // the chair
  if (at < 2) {
    const d = at;
    for (let y = 6 + d; y <= 12; y++) H(6, 11, y, "c"); H(5, 10, 13, "T"); V(5, 13, 15, "T"); H(3, 5, 16, "S");
    H(0, 7, 7, "c"); H(0, 7, 8, "c"); P(0, 7, "s"); P(0, 8, "s"); // the arms, on the table
    H(2, 6, 4 + d, "H"); H(1, 7, 5 + d, "H"); H(2, 7, 6 + d, "s"); H(3, 4, 6 + d, "t"); P(7, 6 + d, "H"); if (!d) H(2, 6, 7, "s");
  } else {
    for (let y = 6; y <= 12; y++) H(7, 11, y, "c"); H(5, 10, 13, "T"); V(5, 13, 15, "T"); H(3, 5, 16, "S");
    H(7, 10, 0, "H"); H(6, 11, 1, "H"); H(10, 11, 2, "H"); H(6, 9, 2, "s"); H(6, 9, 3, "s"); P(7, 2, "k"); P(11, 3, "H"); H(7, 9, 4, "s"); H(8, 9, 5, "s");
    if (at === 3) { P(7, 4, "d"); line(g, 7, 7, 4, 5, "c"); P(6, 4, "s"); line(g, 10, 7, 12, 2, "c"); P(12, 1, "s"); }
    else { line(g, 8, 7, 6, 10, "c"); P(5, 10, "s"); H(6, 8, 11, "c"); }
  }
  return g.map((r) => r.join(""));
}
// The table, 26 × 10, the long ones 32 wide (the low one to whisk at), and the hob, 16 × 8 (a plain steady ring, no flame).
const tableOf = (w, h) => { const g = grid(w, h), [, H, V] = pen(g); H(0, w - 1, 0, "q"); H(0, w - 1, 1, "W"); V(2, 2, h - 1, "W"); V(w - 3, 2, h - 1, "W"); return g.map((r) => r.join("")); };
const HOB = (() => { const g = grid(16, 8), [P, H, V] = pen(g); H(1, 14, 0, "K"); H(0, 15, 1, "m"); for (let y = 2; y <= 7; y++) H(0, 15, y, "M"); H(3, 12, 3, "I"); H(3, 12, 6, "I"); V(3, 3, 6, "I"); V(12, 3, 6, "I"); H(4, 11, 4, "j"); P(2, 2, "S"); P(5, 2, "S"); P(8, 2, "S"); return g.map((r) => r.join("")); })();
// The lemon, 9 × 5; the sugar bowl 7 × 5.
const LEMON = [["...XXX...", "..XfXXX..", "XXXXXXXXX", "..XXXXx..", "...xxx..."]];
const SUGAR = [["..nnn..", ".nnnnn.", "JJJJJJJ", ".JJJJJ.", "..JJJ.."]];
const EGG = [[".nn.", "nnnn", "nwwn", ".ww."], ["n..n", ".yy.", "n..n", "...."]];
const MILK = [[".jj.", ".JJ.", "JnnJ", "JnnJ", "JnnJ", "JnnJ", "JJJJ"]];
const FLOUR = [[".t.t.t.", ".ttttt.", "tqqqqqt", "tqnnnqt", "tqnnnqt", "tqqqqqt", "ttttttt"]];
// The jug, 11 × 8: 0 a little flour in it, 1 eggs on the flour, 2 whisked
// halfway, 3 full and frothy.
const JUG = [0, 1, 2, 3].map((k) => {
  const g = grid(12, 8), [P, H, V] = pen(g);
  H(0, 8, 0, "j"); for (let y = 1; y <= 6; y++) H(1, 7, y, "J"); H(1, 7, 7, "j"); V(8, 1, 6, "j");
  H(9, 10, 1, "j"); V(10, 2, 4, "j"); H(9, 10, 5, "j");
  const top = [6, 5, 3, 2][k];
  for (let y = top; y <= 6; y++) H(2, 6, y, k === 0 ? "n" : "B");
  if (k === 1) { P(3, 5, "y"); P(5, 5, "y"); }
  if (k >= 2) H(2, 6, top, "f");
  return g.map((r) => r.join(""));
});
// The whisk, 11 × 9, from the hand down into the jug, three places.
const WHISK = [-1, 0, 1].map((d) => {
  const g = grid(11, 9), [P] = pen(g);
  line(g, 0, 0, 7 + d, 4, "q"); line(g, 7 + d, 4, 5 + d, 7, "m"); line(g, 7 + d, 4, 9 + d, 7, "m"); line(g, 7 + d, 4, 7 + d, 8, "m"); P(6 + d, 8, "m"); P(8 + d, 8, "m");
  return g.map((r) => r.join(""));
});
// The kitchen window, 16 × 13: what the weather and the time of day are doing
// out there. 0 clear, 1 partly, 2 cloudy, 3-4 rain, 5 storm, 6-7 snow, 8 fog,
// 9 dawn, 10 dusk, 11 night.
const SKY = ["g", "g", "j", "j", "j", "i", "j", "j", "J", "s", "F", "I"];
function windowPane(k) {
  const g = grid(16, 13), [P, H, V] = pen(g);
  for (let y = 1; y <= 11; y++) H(1, 14, y, SKY[k]);
  const cloud = (x, y, c) => { H(x + 1, x + 3, y, c); H(x, x + 5, y + 1, c); };
  if (k === 0) { H(10, 11, 2, "y"); H(9, 12, 3, "y"); H(10, 11, 4, "y"); }
  if (k === 1) { H(10, 12, 2, "y"); H(10, 12, 3, "y"); cloud(3, 4, "n"); cloud(8, 7, "n"); }
  if (k === 2) { cloud(2, 2, "J"); cloud(8, 3, "J"); cloud(4, 7, "J"); }
  if (k === 3 || k === 4) { cloud(2, 1, "i"); cloud(8, 1, "i"); for (let i = 0; i < 9; i++) { const x = 2 + ((i * 5) % 12), y = 4 + ((i * 3 + (k - 3) * 2) % 6); V(x, y, y + 1, "g"); } }
  if (k === 5) { cloud(2, 1, "I"); cloud(8, 2, "I"); cloud(5, 4, "I"); for (let i = 0; i < 8; i++) line(g, 2 + ((i * 3) % 12), 6 + (i % 4), 3 + ((i * 3) % 12), 8 + (i % 4), "g"); }
  if (k === 6 || k === 7) for (let i = 0; i < 12; i++) P(2 + ((i * 5) % 12), 1 + ((i * 7 + (k - 6) * 2) % 11), "n");
  if (k === 8) for (let y = 3; y <= 11; y += 3) H(2, 13, y, "n");
  if (k === 9) { H(1, 14, 8, "y"); H(5, 9, 9, "y"); H(1, 14, 10, "F"); H(1, 14, 11, "c"); }
  if (k === 10) { H(1, 14, 7, "C"); H(1, 14, 8, "E"); H(5, 9, 6, "y"); H(1, 14, 9, "E"); H(1, 14, 10, "T"); H(1, 14, 11, "T"); }
  if (k === 11) { H(9, 10, 2, "f"); P(9, 3, "f"); H(9, 10, 4, "f"); for (const [x, y] of [[3, 3], [6, 7], [12, 8], [4, 9]]) P(x, y, "n"); }
  H(0, 15, 0, "W"); H(0, 15, 12, "q"); V(0, 0, 12, "W"); V(15, 0, 12, "W"); V(7, 1, 11, "W"); H(1, 14, 6, "W");
  return g.map((r) => r.join(""));
}
const WINDOW = SKY.map((_, k) => windowPane(k));
const DROP = [[".g.", "gvg", ".v."]];
const DOTS = [["vv", "vv"]];
const RING = [["..yy..", ".y....", "y.....", "y.....", ".y....", "..yy.."]];

// The bell tower, 22 × 34, the plain cross on its roof, the belfry open.
function tower(snow) {
  const g = grid(22, 34), [P, H, V] = pen(g);
  plainCross(g, 10, 0, "a");
  for (let y = 0; y <= 6; y++) H(10 - y - 2, 11 + y + 2, 5 + y, "V");
  if (snow) for (let y = 0; y <= 6; y++) { P(8 - y, 5 + y, "n"); P(13 + y, 5 + y, "n"); P(9 - y, 5 + y, "n"); P(12 + y, 5 + y, "n"); }
  H(1, 20, 12, "m");
  for (let y = 13; y <= 33; y++) H(2, 19, y, "M");
  for (let y = 14; y <= 22; y++) H(y === 14 ? 7 : y === 15 ? 6 : 5, y === 14 ? 14 : y === 15 ? 15 : 16, y, "I");
  H(3, 18, 23, "m"); V(2, 13, 33, "m"); V(19, 13, 33, "m");
  for (let y = 27; y <= 33; y++) H(8, 13, y, "a"); H(9, 12, 26, "a");
  H(17, 21, 16, "a"); // the beam the bell rope runs over
  return g.map((r) => r.join(""));
}
const TOWER = [tower(false), tower(true)];
// The bell, 12 × 9, swinging: -2 -1 0 1 2.
const BELL = [-2, -1, 0, 1, 2].map((d) => {
  const g = grid(14, 9), [P, H] = pen(g);
  H(5, 8, 0, "a");
  const x = (y) => Math.round((d * y) / 4);
  for (let y = 1; y <= 6; y++) H((y < 3 ? 5 : y < 5 ? 4 : 3) + x(y), (y < 3 ? 8 : y < 5 ? 9 : 10) + x(y), y, "G");
  H(2 + x(7), 11 + x(7), 7, "x"); P(6 - d + 0, 8, "S"); P(7 - d, 8, "S");
  return g.map((r) => r.join(""));
});
// The ringer, 10 × 18, facing left to the rope. Frames: hands high, hands low.
function ringer(at) {
  const g = grid(11, 18), [P, H, V] = pen(g);
  H(4, 7, 0, "h"); H(3, 8, 1, "h"); H(3, 6, 2, "s"); H(7, 8, 2, "h"); P(4, 2, "k"); H(3, 6, 3, "s"); H(4, 6, 4, "s");
  for (let y = 5; y <= 11; y++) H(4, 8, y, "E"); H(4, 8, 11, "T");
  for (let y = 12; y <= 16; y++) { H(4, 5, y, "T"); H(7, 8, y, "T"); } H(3, 5, 17, "S"); H(6, 8, 17, "S");
  const y = at ? 9 : 2;
  line(g, 4, 6, 1, y, "E"); line(g, 4, 7, 1, y + 1, "E"); P(0, y, "s"); P(0, y + 1, "s");
  return g.map((r) => r.join(""));
}

// The runner, 20 × 19, facing right, the pan held out in front: capitals J
// coat, O hat or scarf. Frames: 0-3 the run, 4 jump, 5 slip, 6 standing.
const RHEAD = {
  scarf: ["....OOOO", "...OOOOOO", "..OOOsssO", "..OOssksk", "..O.ssss", "....OsO"],
  hat: ["....OOOO", "....OOOO", "..OOOOOOOO", "...Hsksk", "...Hssss", ".....ss"],
};
const RLEGS = [
  ["...TT.TT", "..TT...TT", ".TT.....TT", ".S.......SS", "SS........."],
  ["....TTT", "....TTT", "....TT.T", "....T..SS", "...SS"],
  ["...TTTT", "..TTTT", "..TT.TT", ".SS...TT", ".......SS"],
  ["....TTT", "....TTT", "...T.TT", "..SS..T", ".......SS"],
  ["..TT..TT", ".TT....TT", ".SS....SS", "........", "........"],
  [".TT....TT", "TT......TT", "SS......SS", "........", "........"],
  ["....TTTT", "....T..T", "....T..T", "....T..T", "...SS..SS"],
];
function runner(head, leg) {
  const g = grid(20, 19), put = (rows, y0) => rows.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y0 + y, ch)));
  put(RHEAD[head], 0);
  put(["...JJJJ", "..JJJJAAJ", "..JJJAAAAJ", "..JJJAAAAJJJ", "..AAAAAAA.JJss", "...JAAAAA...ss", "....AAAAAA", "....AAAAAz"], 6);
  put(RLEGS[leg], 14);
  const [, H] = pen(g);
  H(12, 13, 10, "s"); H(12, 13, 11, "k"); H(14, 19, 11, "I"); H(15, 18, 12, "i");
  return g.map((r) => r.join(""));
}
const RUNNERS = [["scarf", "C", "C"], ["hat", "c", "D"], ["scarf", "E", "D"], ["hat", "D", "a"]];
const runnerFrames = ([head, J, O]) => tint([0, 1, 2, 3, 4, 5, 6].map((k) => runner(head, k)), { J, O, T: "T", S: "S", A: "A", H: "H", I: "I" }, "");

const art = (frames, o = {}) => ({ frames, pal: PD_PAL, ...o });
const bare = (frames) => art(frames, { ring: false });
const jShades = (f) => shadesOn(f, shadesAt([], true));
const ART = {
  rope: art(ROPES), sea: bare([front(0), front(1), front(2)]), road: bare(ROAD), lamp: art(LAMP), light: art(LIGHT),
  turnerL: art([0, 1, 2].map((k) => turner(k, "D", "C"))), turnerR: art([0, 1, 2].map((k) => turner(k, "c", "F"))),
  turnerSnow: bare(snowTop([0, 1, 2].map((k) => turner(k, "D", "C")), { rel: true })),
  pan: art([PAN]), cake: art(PANCAKE), eaten: art(EATEN), cook: art([0, 1, 2, 3, 4].map(cook)), child: art([0, 1, 2, 3].map(child)), sitter: art([0, 1, 2, 3].map(sitter)),
  table: art([tableOf(26, 10)]), longTable: art([tableOf(32, 10)]), shortTable: art([tableOf(18, 10)]), lowTable: art([tableOf(32, 6)]), hob: art([HOB]), lemon: art(LEMON), sugar: art(SUGAR), egg: art(EGG), milk: art(MILK), flour: art(FLOUR), jug: art(JUG), whisk: bare(WHISK),
  window: art(WINDOW), drop: art(DROP), dots: bare(DOTS), ringMark: bare(RING), tower: art(TOWER), bell: art(BELL), ringer: art([ringer(0), ringer(1)]),
  ringerSnow: bare(snowTop([ringer(0), ringer(1)], { rel: true })),
};
ROW.forEach((r, i) => {
  const f = jumperFrames(r);
  ART[`jumper${i}`] = art(f); ART[`jumperSnow${i}`] = bare(snowTop(f, { rel: true })); ART[`jumperShades${i}`] = bare(jShades(f));
});
RUNNERS.forEach((r, i) => {
  const f = runnerFrames(r);
  ART[`runner${i}`] = art(f); ART[`runnerSnow${i}`] = bare(snowTop(f, { rel: true })); ART[`runnerShades${i}`] = bare(jShades(f));
});
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["empty", "batter", "bell", "race", "rope", "toss"];
const obj = (v) => (v && typeof v === "object" ? v : {});
// Which pane the kitchen window shows.
function paneOf(ctx) {
  const f = ctx.family, wet = f === "rain" ? 3 : f === "storm" ? 5 : f === "snow" ? 6 : f === "fog" ? 8 : null;
  if (ctx.phase === "night") return wet == null || wet === 8 ? 11 : wet;
  if (wet != null) return wet;
  if (ctx.phase === "dawn") return 9;
  if (ctx.phase === "dusk") return 10;
  return f === "partly" ? 1 : f === "cloudy" || f === "exceptional" ? 2 : 0;
}
// The weather as the scenes answer it.
function weatherOf(ctx) {
  const f = ctx.family, wind = windOf(ctx), rough = f === "storm" || f === "exceptional";
  return {
    pane: paneOf(ctx), wet: f === "rain" || f === "storm", snow: f === "snow", rough, windy: wind >= 2, fog: f === "fog",
    hot: ctx.band === "hot", freezing: ctx.band === "freezing", lamp: lampsLit(ctx),
    sea: rough ? 2 : wind >= 2 ? 1 : 0, bow: rough || wind >= 2 ? 1 : 0,
  };
}
// plan(ctx, st): the scene of this sequence. st: what the date has seen
// (rung, whisked, races, tossed, dropped). opener, then scene: what the time
// of day plays over its sequences; now is this one's.
function plan(ctx, st) {
  const s = obj(st), c = cell(ctx), turn = (opener, scene, done) => ({ cell: c, opener, scene, now: done ? scene : opener });
  const one = (scene) => ({ cell: c, opener: null, scene, now: scene });
  if (ctx.noon === true && (c === 2 || c === 3)) return one("race");
  if (c === 0) return { ...one("empty"), asleep: true };
  if (c === 1) return one("batter");
  if (c === 2) return turn("bell", "batter", !!s.rung);
  if (c === 3) return turn("race", "rope", (s.races | 0) >= 2);
  if (c === 4) return one("toss");
  return turn("toss", "empty", !!s.tossed);
}

// ---- the scenes on a card: each { w, h (art px), html(S, q), tick(box, q, now, S) }
// q: the scene's state (set by its script); the ticker draws it.
const $q = (box, k) => box.el.querySelector(`[data-p="${k}"]`);
// A picture at art (x, y): its foot row y (the outline goes under it).
const at = (sp, f, x, y, k, o = {}) => frameHtml(sp, f, x * 2 - 2, y * 2 - sp.h + 2, { ...o, attrs: `data-p="${k}"${o.data || ""}` });
const fade = (on, ms = 1200) => `opacity:${on ? 1 : 0};transition:opacity ${ms}ms;`;
const move = (el, x, y) => { if (el) el.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; };
const see = (el, on) => { if (el) el.style.opacity = on ? 1 : 0; };
const frame = (box, k, sp, f) => setFrame($q(box, k), sp, f);
// A new pane in the window fades in over the one before.
function paneHtml(S, q, x, y, lx) {
  const lit = q.look.lamp ? 1 : 0;
  return at(S.window, q.look.pane, x, y, "pane0") + at(S.window, q.look.pane, x, y, "pane1", { style: fade(false, 1500) })
    + steadyGlowHtml(44, lx * 2 + 7, 25, { opacity: lit ? 0.55 : 0, attrs: 'data-p="glow"' }) + at(S.light, 0, lx, 13, "lamp") + at(S.light, 1, lx, 13, "lit", { style: fade(lit, 1500) });
}
function paneTick(box, q, now, S) {
  const l = q.look, k = l.pane === 3 ? 3 + (((now / 260) | 0) % 2) : l.pane === 6 ? 6 + (((now / 620) | 0) % 2) : l.pane;
  if (q.paneWas !== l.pane) { q.paneOld = q.paneWas == null ? l.pane : q.paneWas; q.paneWas = l.pane; q.paneAt = now; }
  const t = (now - q.paneAt) / 1500, a = $q(box, "pane0"), b = $q(box, "pane1");
  setFrame(a, S.window, t < 1 ? q.paneOld : k); setFrame(b, S.window, k);
  if (b) b.style.opacity = t < 1 ? Math.min(1, t * 1.4) : 0;
  see($q(box, "lit"), l.lamp);
  const glow = $q(box, "glow");
  if (glow) { glow.style.transition = "opacity 1500ms"; glow.style.opacity = l.lamp ? 0.55 : 0; }
}
// A drop from the brow when it is hot.
function brow(box, q, now, x, y) {
  const el = $q(box, "brow"), p = (now % 2200) / 2200;
  see(el, q.look.hot && p < 0.6);
  move(el, 0, p * 14);
}
const browHtml = (S, x, y) => at(S.drop, 0, x, y, "brow", { style: "opacity:0;" });

// The flight of the pancake: t 0-1 → [art px right, art px up, frame].
function flight(t, drop) {
  const p = Math.max(0, Math.min(1, t)), k = drop ? (p < 0.85 ? [0, 1, 2, 3, 4][Math.min(4, (p * 6) | 0)] : 4) : [0, 1, 2, 3, 4, 5][Math.min(5, (p * 6.4) | 0)];
  return drop ? [p * 14, 4 * 17 * p * (1 - p) - p * p * 10, k] : [0, 4 * 17 * p * (1 - p), k];
}
const FLIGHT_MS = 1500, TOSS_W = 66, TOSS_H = 36, CHILD_X = 36, CHILD_EATS = 20;
// The pan's handle starts at the cook's hand; its top row is one above it.
const panPlace = (hand) => ({ x: 10, y: HAND_Y[hand] + 15 });
const EGGS = [32, 36];
const DECOS = {
  toss: {
    w: TOSS_W, h: TOSS_H,
    html(S, q) {
      return paneHtml(S, q, 31, 16, 50) + at(S.hob, 0, 12, 35, "hob") + at(S.shortTable, 0, 48, 35, "table") + at(S.lemon, 0, 49, 25, "lemon") + at(S.sugar, 0, 58, 25, "sugar")
        + at(S.cook, 0, 0, 35, "cook") + at(S.child, 0, CHILD_X, 35, "child", { flip: true }) + at(S.pan, 0, 10, 26, "pan") + at(S.cake, 0, 15, 25, "cake", { style: "transition:opacity 500ms;" }) + browHtml(S, 8, 16);
    },
    tick(box, q, now, S) {
      paneTick(box, q, now, S);
      let hand = 0, cake = null, frameK = 0, kid = 0, cooks = null;
      const t = q.flip ? (now - q.flip.t0) / FLIGHT_MS : -1;
      if (q.flip && t < -0.18) hand = 1;
      else if (q.flip && t < 0.12) hand = 2;
      const where = panPlace(hand);
      if (q.flip && t >= 0 && t < 1) {
        const [dx, up, f] = flight(t, q.flip.drop);
        cake = [where.x + 5 + dx, panPlace(0).y - 1 - up]; frameK = f;
      } else if (q.flip && t >= 1 && q.flip.drop) { cake = [where.x + 19, 35]; frameK = 4; cooks = 3; kid = 3; }
      else cake = [where.x + 5, where.y - 1];
      if (q.gone) cake = null;
      if (q.eat) { hand = 1; const p = panPlace(1); cake = [p.x + 5, p.y - 1]; kid = now - q.eat.t0 < 900 ? 0 : (((now - q.eat.t0) / 450) | 0) % 2 ? 2 : 1; }
      const eaten = q.eat ? Math.min(3, Math.max(0, ((now - q.eat.t0 - 900) / 1400) | 0)) : 0;
      frame(box, "cook", S.cook, cooks == null ? hand : cooks);
      frame(box, "child", S.child, kid);
      // the child comes over to the pan to eat from it, and goes back after
      const near = q.eat ? Math.min(1, (now - q.eat.t0) / 900) : q.left ? Math.max(0, 1 - (now - q.left) / 900) : 0;
      move($q(box, "child"), (CHILD_EATS - CHILD_X) * 2 * near, 0);
      const pos = panPlace(hand), pan = $q(box, "pan"), c = $q(box, "cake");
      move(pan, (pos.x - 10) * 2, (pos.y - 26) * 2);
      see(c, cake && eaten < 3);
      if (cake) move(c, (cake[0] - 15) * 2, (cake[1] - 25) * 2);
      if (c) {
        const img = c.querySelector("img");
        if (q.eat) { if (img && img.src !== S.eaten.url) { img.src = S.eaten.url; img.width = S.eaten.w * S.eaten.n; } setFrame(c, S.eaten, Math.min(2, eaten)); }
        else { if (img && img.src !== S.cake.url) { img.src = S.cake.url; img.width = S.cake.w * S.cake.n; } setFrame(c, S.cake, frameK); }
        c.dataset.air = q.flip && t >= 0 && t < 1 ? "1" : "";
      }
      brow(box, q, now);
    },
  },
  batter: {
    w: 53, h: 36,
    html(S, q) {
      return paneHtml(S, q, 27, 14, 44) + at(S.lowTable, 0, 20, 35, "table") + at(S.flour, 0, 44, 29, "flour") + at(S.milk, 0, 40, 29, "milk")
        + EGGS.map((x, i) => at(S.egg, 0, x, 29, `egg${i}`)).join("")
        + at(S.cook, 4, 7, 35, "cook") + at(S.jug, q.jug, 21, 29, "jug") + at(S.whisk, 1, 17, 28, "whisk") + browHtml(S, 16, 16);
    },
    tick(box, q, now, S) {
      paneTick(box, q, now, S);
      const beating = now < q.beatUntil, w = beating ? [0, 1, 2, 1][((now / 110) | 0) % 4] : 1;
      frame(box, "cook", S.cook, q.hand);
      frame(box, "jug", S.jug, q.jug);
      frame(box, "whisk", S.whisk, w);
      // the whisk is in the cook's hand while the cook holds it over the jug
      see($q(box, "whisk"), q.hand === 4);
      EGGS.forEach((x, i) => {
        const el = $q(box, `egg${i}`), e = q.eggs[i];
        if (!el) return;
        if (!e) { see(el, !q.done); move(el, 0, 0); setFrame(el, S.egg, 0); return; }
        const p = Math.min(1, (now - e) / 900);
        see(el, p < 1);
        move(el, (24 - x) * 2 * p, (-7 * p - 6 * 4 * p * (1 - p)) * 2);
        setFrame(el, S.egg, p > 0.75 ? 1 : 0);
      });
      brow(box, q, now);
    },
  },
  empty: {
    w: 58, h: 36,
    html(S, q) {
      return paneHtml(S, q, 40, 15, 14) + at(S.longTable, 0, 1, 35, "table") + at(S.pan, 0, 2, 25, "pan") + at(S.lemon, 0, 18, 25, "lemon")
        + at(S.sitter, q.asleep ? 0 : 2, 27, 35, "sitter") + [0, 1, 2].map((i) => at(S.dots, 0, 32 + i * 2, 17 - i * 3, `z${i}`, { style: "opacity:0;transition:opacity 400ms;" })).join("");
    },
    tick(box, q, now, S) {
      paneTick(box, q, now, S);
      const p = now % 6400;
      frame(box, "sitter", S.sitter, q.asleep ? ((now / 1600) | 0) % 2 : p > 4200 ? 3 : 2);
      for (let i = 0; i < 3; i++) see($q(box, `z${i}`), q.asleep && p > 900 + i * 700 && p < 4200);
    },
  },
  bell: {
    w: 38, h: 36,
    html(S, q) {
      return at(S.tower, q.look.snow ? 1 : 0, 2, 35, "tower") + at(S.tower, 1, 2, 35, "towerSnow", { style: fade(q.look.snow) })
        + at(S.bell, 2, 5, 24, "bell") + at(S.ringer, 0, 23, 35, "ringer") + at(S.ringerSnow, 0, 23, 35, "cap", { style: fade(q.look.snow) })
        + '<div data-p="rope" style="position:absolute;left:47px;top:34px;width:2px;height:12px;background:#c7a06a"></div>'
        + [0, 1].map((i) => at(S.ringMark, 0, 26, 10 + i * 5, `ring${i}`, { style: "opacity:0;transition:opacity 250ms;" })).join("");
    },
    tick(box, q, now, S) {
      // the swing grows from rest, rings, and dies away
      const t = now - q.t0, amp = Math.max(0, Math.min(1, (t - 600) / 1800, (q.until - now) / 2000)), ang = Math.sin(t / 290) * 2 * amp;
      const k = 2 + Math.round(ang);
      frame(box, "tower", S.tower, 0);
      see($q(box, "towerSnow"), q.look.snow); see($q(box, "cap"), q.look.snow);
      frame(box, "bell", S.bell, k);
      const down = amp > 0.15 && ang > 0 ? 1 : 0;
      frame(box, "ringer", S.ringer, down); frame(box, "cap", S.ringerSnow, down);
      const rp = $q(box, "rope");
      if (rp) rp.style.height = `${down ? 24 : 10}px`;
      for (let i = 0; i < 2; i++) {
        const el = $q(box, `ring${i}`), p = ((t / 900) + i * 0.5) % 1;
        see(el, amp > 0.6 && p < 0.7);
        move(el, p * 14, -p * 8);
      }
      box.el.dataset.swing = String(k);
    },
  },
  rope: {
    w: 136, h: 33,
    html(S, q) {
      const l = q.look, G = 32, lamp = (x) => at(S.lamp, 0, x, G, `lamp${x}`) + at(S.lamp, 1, x, G, `lit${x}`, { style: fade(l.lamp, 1500) });
      // the sea and the road of each weather lie on the calm, dry ones, and fade in over them
      const layer = (sp, f, y, n, on) => [0, 60, 76].map((x, i) => at(sp, f, x, y, `${n}${i}`, on == null ? {} : { style: fade(on, 1500) })).join("");
      return layer(S.sea, 0, G - 2, "sea") + layer(S.sea, 1, G - 2, "swell", l.sea === 1) + layer(S.sea, 2, G - 2, "surf", l.sea === 2)
        + layer(S.road, 0, G + 1, "road") + layer(S.road, 1, G + 1, "wet", l.wet && !l.snow) + layer(S.road, 2, G + 1, "white", l.snow)
        + lamp(0) + lamp(129) + [7, 265].map((x, i) => steadyGlowHtml(40, x, 8, { opacity: l.lamp ? 0.7 : 0, attrs: `data-p="shine${i}"` })).join("")
        + at(S.rope, 0, 16, G, "back", { style: "opacity:0;" })
        + at(S.turnerL, 1, 7, G, "left") + at(S.turnerR, 1, 123, G, "right", { flip: true })
        + at(S.turnerSnow, 1, 7, G, "leftSnow", { style: fade(l.snow) }) + at(S.turnerSnow, 1, 123, G, "rightSnow", { style: fade(l.snow), flip: true })
        + ROW.map((r, i) => at(S[`jumper${i}`], 0, 21 + i * 10, G, `j${i}`) + at(S[`jumperSnow${i}`], 0, 21 + i * 10, G, `s${i}`, { style: fade(l.snow) })
          + at(S[`jumperShades${i}`], 0, 21 + i * 10, G, `h${i}`, { style: fade(l.hot) })).join("")
        + at(S.rope, 0, 16, G, "front");
    },
    tick(box, q, now, S) {
      const l = q.look, step = l.rough ? 170 : 125;
      // the row turns from the rope lying still: a beat at rest, then round
      if (q.phase == null) { q.phase = 0; q.last = now; }
      if (now >= q.from) q.phase += Math.min(100, now - q.last) / step;
      q.last = now;
      // in front of the row only at the feet; anywhere higher it goes behind, never across a face
      const still = now < q.from, k = still ? 0 : Math.floor(q.phase) % 8, back = k >= 2 && k <= 6;
      const rp = k + (l.bow ? 8 : 0), b = $q(box, "back"), f = $q(box, "front");
      setFrame(b, S.rope, rp); setFrame(f, S.rope, rp);
      see(b, back); see(f, !back);
      const hand = k === 0 || k === 1 || k === 7 ? 0 : k === 2 || k === 6 ? 1 : 2;
      for (const n of ["left", "right"]) { frame(box, n, S.turnerL, hand); frame(box, `${n}Snow`, S.turnerSnow, hand); see($q(box, `${n}Snow`), l.snow); }
      const lift = still ? 0 : LIFT[k];
      ROW.forEach((r, i) => {
        const up = lift, pose = up > 1 ? 1 : 0;
        for (const [n, sp] of [["j", S[`jumper${i}`]], ["s", S[`jumperSnow${i}`]], ["h", S[`jumperShades${i}`]]]) {
          const el = $q(box, `${n}${i}`);
          setFrame(el, sp, pose); move(el, 0, -up * 2);
        }
        see($q(box, `s${i}`), l.snow); see($q(box, `h${i}`), l.hot);
      });
      for (let i = 0; i < 3; i++) {
        const sway = Math.sin(now / 400) * 3;
        see($q(box, `swell${i}`), l.sea === 1); see($q(box, `surf${i}`), l.sea === 2);
        see($q(box, `wet${i}`), l.wet && !l.snow); see($q(box, `white${i}`), l.snow);
        move($q(box, `swell${i}`), sway, 0); move($q(box, `surf${i}`), sway, 0);
      }
      for (const x of [0, 129]) see($q(box, `lit${x}`), l.lamp);
      for (let i = 0; i < 2; i++) { const g = $q(box, `shine${i}`); if (g) { g.style.transition = "opacity 1500ms"; g.style.opacity = l.lamp ? 0.7 : 0; } }
      box.el.dataset.k = String(k);
      box.el.dataset.lift = String(lift);
    },
  },
};

// ---- the card a scene stands on, and the one ticker
// The core's measure does not count a painted element with children (a
// slider's track, a row of buttons), so a scene would stand on one and call
// the place blank. So the show looks itself, once when it chooses a place,
// at the cards close above (a read of layout only): the stretches of the
// band taken by words, controls and bars, [left, right] px. A picture, a
// graph or a dial is taller than 48 px and is not counted.
function takenAbove(c, all, up) {
  const top = c.top - up, out = [];
  const add = (r) => { if (r.width > 1 && r.height > 1 && r.height <= 48 && r.bottom > top && r.top < c.top && r.right > c.l && r.left < c.r) out.push([r.left, r.right]); };
  const look = (root) => {
    for (const e of root.querySelectorAll("*")) {
      if (e.shadowRoot) look(e.shadowRoot);
      if (e.localName === "ha-card" || e.localName === "style") continue;
      for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { const rg = document.createRange(); rg.selectNodeContents(n); add(rg.getBoundingClientRect()); }
      const r = e.getBoundingClientRect();
      if (r.height > 48 || r.bottom <= top || r.top >= c.top || e.closest("svg") !== null && e.localName !== "svg") continue;
      if (e.localName === "svg" || e.localName === "button" || e.localName === "input") { add(r); continue; }
      const bg = getComputedStyle(e).backgroundColor;
      if (bg && !/^(transparent|rgba\(.*,\s*0\))$/.test(bg)) add(r);
    }
  };
  for (const k of all) if (k.el !== c.el && k.top < c.top && k.top + k.height > top && k.l < c.r && k.r > c.l) { look(k.el); if (k.el.shadowRoot) look(k.el.shadowRoot); }
  return out.sort((p, q) => p[0] - q[0]);
}
// Where along c a scene w px wide covers least of them: { x (its left edge),
// bad (px of its width on something taken) }. A clear place sits in the
// middle of the widest clear stretch.
function placeOn(c, taken, w) {
  const lo = c.l + 4, hi = c.r - 4 - w, spans = [];
  for (const [a, b] of taken) {
    const last = spans[spans.length - 1];
    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
    else spans.push([a, b]);
  }
  let at = lo, clear = null;
  for (const [a, b] of [...spans, [c.r - 4, c.r]]) {
    const room = Math.min(a, c.r - 4) - at;
    if (room >= w && (!clear || room > clear.room)) clear = { room, x: at + (room - w) / 2 };
    at = Math.max(at, b);
  }
  if (clear) return { x: clear.x, bad: 0 };
  let best = { x: lo, bad: Infinity };
  for (const v of [lo, hi, ...spans.flatMap(([a, b]) => [a - w, b])]) {
    const x = Math.min(hi, Math.max(lo, v)), bad = spans.reduce((n, [a, b]) => n + Math.max(0, Math.min(b, x + w) - Math.max(a, x)), 0);
    if (bad < best.bad) best = { x, bad };
  }
  return best;
}
// A card for a scene w px wide reaching up px over its top, and where on it:
// the least taken place, then the least drawn on by the core's measure (which
// weighs pictures lightly), then the upper card. Cards with that much room
// under the line first, on the screen, never the weather card. Where every
// place would cover words or controls there is none.
function quietest(run, all, w, up, own) {
  const every = perches(run.owner), wide = all.filter((c) => c.width >= w + 8 && c.el !== own), seen = wide.filter((c) => c.top < innerHeight - 8);
  const roomy = seen.filter((c) => !(c.room < up));
  const list = roomy.length ? roomy : seen.length ? seen : wide;
  const spots = new Map(list.map((c) => [c, placeOn(c, takenAbove(c, every, up), w)])), cost = new Map(list.map((c) => [c, spotCost(c, w, up)]));
  const clear = byTop(list, (c) => spots.get(c).bad <= 8).sort((p, q) => spots.get(p).bad - spots.get(q).bad || cost.get(p) - cost.get(q));
  const card = blankFirst(clear, { w, up })[0];
  return card ? { card, x: spots.get(card).x } : null;
}
function show(run, name, q) {
  const P = run.pk, S = sprites(), D = DECOS[name], w = D.w * 2, h = D.h * 2;
  q.look = P.look;
  if (P.name === name && P.deco && !P.deco.dead) { Object.assign(P.q, { look: P.look }); return P.q; }
  const own = ownCard(run), all = DECOR.forDecor(run.owner);
  const spot = quietest(run, all, w, h - 2, own);
  if (!spot) return null;
  const c = spot.card, at = (spot.x + w / 2 - c.left) / c.width;
  P.name = name; P.q = q;
  P.deco = run.decorate({
    id: name, zone: "centre-top", w, h, inset: 4, sink: 2, slide: false, at, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    draw: (box) => {
      box.el.innerHTML = D.html(S, P.name === name ? P.q : q);
      D.tick(box, P.name === name ? P.q : q, performance.now(), S);
    },
  });
  return q;
}
async function retireScene(run) {
  const P = run.pk, d = P.deco;
  if (!d) return true;
  P.deco = null; P.name = null;
  if (!d.dead) await DECOR.retire(d);
  return !run.dead;
}
function ticker(run) {
  if (run.pk.ticking) return;
  run.pk.ticking = true;
  safe(async () => {
    while (await run.sleep(45)) {
      const P = run.pk, box = P.deco && !P.deco.dead && firstBox(P.deco);
      if (box) DECOS[P.name].tick(box, P.q, performance.now(), sprites());
    }
  });
}
// The scene is up and can be seen (a mark is set only then).
const seen = (run) => !!(run.pk.deco && !run.pk.deco.dead && firstBox(run.pk.deco) && DECOR.state === "shown");
const spotX = (run, x, y) => { const b = firstBox(run.pk.deco); return b && { x: b.x + x * 2, y: b.y + y * 2 }; };

// ---- the scripts: one sequence of each card scene
const SCRIPTS = {
  async toss(run, q, D) {
    const flip = async (drop) => {
      q.flip = { t0: performance.now() + 700, drop };
      if (!(await run.sleep(700 + FLIGHT_MS + (drop ? 1800 : 500)))) return false;
      if (!drop) { if (seen(run)) diaryMark(D, "tossed"); q.flip = null; }
      return true;
    };
    if (!(await run.sleep(1200))) return false;
    if (!(await flip(false))) return false;
    // one pancake a date lands on the floor; another is tossed after it
    if (!D.st.dropped && D.st.tossed) {
      if (!(await flip(true))) return false;
      if (seen(run)) diaryMark(D, "dropped");
      q.gone = true; q.flip = null;
      if (!(await run.sleep(900))) return false;
      q.gone = false;
    }
    if (!(await flip(false))) return false;
    if (!(await flip(false))) return false;
    q.eat = { t0: performance.now() };
    if (!(await run.sleep(5200))) return false;
    q.eat = null; q.gone = true; q.left = performance.now();
    if (!(await run.sleep(700))) return false;
    q.gone = false;
    return true;
  },
  async batter(run, q, D) {
    if (!q.done) {
      if (!(await run.sleep(1500))) return false;
      for (let i = 0; i < EGGS.length; i++) {
        q.eggs[i] = performance.now();
        if (!(await run.sleep(1100))) return false;
        q.jug = 1;
      }
      q.hand = 4;
      for (const level of [1, 2, 3]) {
        q.jug = level; q.beatUntil = performance.now() + 2600;
        if (!(await run.sleep(2700))) return false;
      }
      if (seen(run)) diaryMark(D, "whisked");
      q.done = true;
    } else {
      if (!(await run.sleep(2000))) return false;
      q.hand = 4; q.beatUntil = performance.now() + 4000;
      if (!(await run.sleep(5000))) return false;
    }
    // the batter left to stand: a step back, a shrug at the wait
    q.hand = 3;
    if (!(await run.sleep(2200))) return false;
    q.hand = 0;
    if (!(await run.sleep(1500))) return false;
    return true;
  },
  async empty(run) { return run.sleep(14000); },
  async bell(run, q, D) {
    q.t0 = performance.now(); q.until = q.t0 + 13000;
    for (let i = 0; i < 9; i++) {
      if (!(await run.sleep(1500))) return false;
      if (i === 1 && seen(run)) diaryMark(D, "rung");
      const m = spotX(run, 26, 21);
      if (m && seen(run) && q.look.freezing) breath(run, m.x, m.y);
      if (m && seen(run) && q.look.hot) sweat(run, m.x + 8, m.y - 6);
    }
    return true;
  },
  async rope(run, q) {
    const wet = () => {
      const l = q.look, p = spotX(run, 71, 32);
      if (!p || DECOR.state !== "shown") return;
      if (l.wet) puff(run, p.x + (Math.random() - 0.5) * 120, p.y - 2, { n: 4, spread: 26, colour: "#9ad0ff" });
      if (l.snow) puff(run, p.x + (Math.random() - 0.5) * 120, p.y - 2, { n: 4, spread: 26, colour: "#ffffff" });
      if (l.rough) puff(run, p.x + (Math.random() - 0.5) * 200, p.y - 18, { n: 5, spread: 30, colour: "#eaf4fb" });
      if (l.freezing) for (const x of [21, 51, 91]) { const m = spotX(run, x + 6, 18); if (m) breath(run, m.x, m.y); }
      if (l.hot) { const m = spotX(run, 12, 16); if (m) sweat(run, m.x, m.y); }
    };
    for (let i = 0; i < 16; i++) { if (!(await run.sleep(1000))) return false; wet(); }
    return true;
  },
};
const FRESH = {
  toss: () => ({ flip: null, eat: null, gone: false, left: 0 }),
  batter: (D) => ({ jug: D.st.whisked ? 3 : 0, done: !!D.st.whisked, hand: 0, eggs: [0, 0], beatUntil: 0 }),
  empty: (D, p) => ({ asleep: !!p.asleep }),
  bell: () => ({ t0: performance.now(), until: 0 }),
  rope: () => ({ from: performance.now() + 1800, phase: null }),
};

// ---- the race: runners over the card tops, a pancake going up out of each pan
// The pancake pinned over the pan: up and down, each runner out of step.
function tossing(run, a, i, o) {
  const S = sprites(), sp = S.cake, box = wearFrame(a.el, sp, 26, 22 - sp.h + 6, "cake", 0), t0 = performance.now() + i * 330;
  safe(async () => {
    while (a.el.isConnected) {
      if (!(await run.sleep(45))) return;
      if (o.dropped.has(i)) { box.style.opacity = 0; continue; }
      const p = (((performance.now() - t0) % 1300) + 1300) % 1300 / 850;
      if (p < 1) {
        move(box, -o.drift * Math.sin(Math.PI * p), -o.high * 4 * p * (1 - p));
        setFrame(box, sp, [0, 1, 2, 3, 4, 5][Math.min(5, (p * 6) | 0)]);
      } else { move(box, 0, 0); setFrame(box, sp, 0); }
      box.dataset.up = p < 1 && p > 0.2 && p < 0.8 ? "1" : "";
    }
  });
}
async function race(run, ctx, D) {
  const S = sprites(), w = run.pk.look, look = LOOKS.of(ctx);
  run.pk.passes = (run.pk.passes | 0) + 1;
  const side = run.pk.passes % 2 ? 1 : -1, n = innerWidth < 600 ? 3 : 4;
  const o = { high: w.rough ? 18 : 28, drift: w.windy ? 9 : 0, dropped: new Set() };
  return castPass(run, { side, pad: 30, speed: 92 * (look.hurry ? LOOKS.HURRY : 1), cycle: 340 / (look.hurry ? LOOKS.HURRY : 1), jump: 4, stand: 6 }, async (C, legs) => {
    const M = Array.from({ length: n }, (_, k) => {
      const i = (k + run.pk.passes - 1) % 4;
      const a = C.actor(S[`runner${i}`], "runner", {
        dress: (el) => {
          LOOKS.dress(run, el, look, { strips: { snow: S[`runnerSnow${i}`], shades: S[`runnerShades${i}`] }, glow: 56, mouth: [6, 8] });
        },
      });
      tossing(run, a, k, o);
      return { a, k };
    });
    // on ice, one runner slips and the pancake is left where it fell
    const slip = look.slip ? {
      leg: legs ? Math.min(1, legs.length - 1) : 0, frame: 5, at: 0.4, by: 22, who: (m) => m.k === n - 1,
      fx: (m) => {
        o.dropped.add(m.k);
        const p = actorAt(m.a.el);
        if (!p) return;
        const el = frameEl(S.cake, 4, p.x + p.d * 18, p.y - S.cake.h + 4, { attrs: 'data-fallen' });
        run.stage.appendChild(el);
        const gone = run.fx(el, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 2600, fill: "forwards" });
        gone.finished.then(() => el.remove(), () => el.remove());
      },
    } : null;
    if (w.wet) safe(async () => { while (await C.wait(380)) for (const m of M) { const p = actorAt(m.a.el); if (p && m.moving && shown(m.a.el)) puff(run, p.x - p.d * 8, p.y - 2, { n: 2, spread: 10, colour: "#9ad0ff" }); } });
    safe(async () => { await C.wait(2600); if (M.some((m) => shown(m.a.el))) diaryMark(D, "races", (D.st.races | 0) + 1); });
    return groupPass(C, legs, M, { side, gap: 48, slip });
  });
}

// ---- one sequence
async function play(run, ctx) {
  if (!run.pk) run.pk = { deco: null, name: null, q: null, passes: 0 };
  const P = run.pk;
  P.look = weatherOf(ctx);
  if (P.q) P.q.look = P.look;
  const D = diaryOf(run, "pancakeDate"), p = plan(ctx, D.st);
  if (!(await run.settle(1500))) return;
  if (p.now === "race") {
    if (!(await retireScene(run))) return;
    await race(run, ctx, D);
    return;
  }
  if (P.name !== p.now && !(await retireScene(run))) return;
  const q = show(run, p.now, FRESH[p.now](D, p));
  // no quiet place for a scene: the runners come instead, but not in the night
  if (!q) { if (p.cell !== 0) await race(run, ctx, D); return; }
  if (p.now === "empty") q.asleep = !!p.asleep;
  if (p.now === "batter" && D.st.whisked) Object.assign(q, { jug: 3, done: true, eggs: [0, 0] });
  ticker(run);
  await SCRIPTS[p.now](run, q, D);
}

defineSeason({
  id: "pancake-day-gb",
  name: "Pancake Day",
  since: "0.3.4",
  aka: ["Shrove Tuesday", "Pancake Tuesday"],
  cultures: ["uk"],
  region: "nationwide",
  date: DATE.westernEaster(-47),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    decor: { name: "the pancake pan", id: "toss", min: 1 },
  },
  internals: { ART, SCENES, plan, weatherOf, paneOf, ROPES, LIFT, ropeAt, ROW, RUNNERS, PANCAKE, JUG, flight, DECOS },
});
