// st-urhos-day-us: St. Urho's Day (United States), 16 March (the day only: at dawn a small town and a vine of joke grapes; in the morning people put on purple and green, then a big bearded man plants his pitchfork and shouts bird-sized grasshoppers away from the grapes; in the afternoon a parade so short it is over at once; at dusk bowls of pale fish soup and flat bread; at night a purple scarf on its peg and one grasshopper looking back)
//
// A tall tale made up by Finnish Americans in Minnesota. The hero is a plain
// hearty man (a belted tunic, boots, a simple cap): nothing of a church. His
// pitchfork stays upright and nothing touches a grasshopper: they sit well
// ahead of him and hop away. The grapes are the joke.
//
// The scene of a sequence comes from sceneOf(ctx); a cell with two scenes
// takes turns, from the first in each window:
//   small hours, evening  peek: a grasshopper hops off, turns at the edge of
//                         the card, looks back at the scarf, hops away
//   dawn                  vine: an early riser stops by the vine
//   morning               colours, shout
//   afternoon             parade, shout
//   dusk                  soup, shout
// The vine stands from dawn to dusk. Weather (all the show's own): snow lying
// (snow, the freezing band) → hop-marks where grasshoppers take off
// and land; a thaw (rain, storm, wet ground, mild or warmer) → splashes; wind
// → scarves stream and the shout carries further; sunny or partly cloudy and
// mild or warmer → the grapes shine (still pixels, nothing blinks); rain →
// umbrellas, put away at the table; the rest is the shared looks.

// ---- art
const UR_PAL = {
  ...PAL,
  P: "#7a3fb0", p: "#552a80", G: "#a6dc8e", E: "#4f8f52", // royal purple, its shade, Nile green, its shade
  H: "#b05a28", M: "#7d3a18", // the auburn beard and hair
  Q: "#b9c2cc", q: "#77818e", t: "#4a4a55", T: "#6b7486", J: "#8a6d52", // metal, trousers, plain coats
  L: "#66d430", D: "#2f8a1a", // the grasshoppers' bright green
  C: "#efe6cf", Z: "#e6d9a8", X: "#c99a5a", // cream, pale soup, flat bread
  V: "#8b4bc4", W: "#d8c4f0", // grapes and their shine
};
const solid = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
const oval = (g, cx, cy, rx, ry, ch) => {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) px(g, x, y, ch);
};

// The hero, 23 × 30, facing right: a broad man with a big auburn beard, a
// Nile green cap, a purple belted tunic, trousers and boots, and a pitchfork
// held upright in his front hand (vertical in every frame).
// Frames: walk 0-3, jump 4, slip 5, stand 6, plant 7, shout 8 and 9, pleased 10.
const FORK_X = 19;
function urhoFrame(f) {
  const g = grid(23, 30), [P, H, V] = pen(g);
  const shout = f === 8 || f === 9, plant = f === 7;
  // the pitchfork: three tines, a crossbar, the long wooden shaft
  const up = plant ? -1 : 0;
  for (const x of [FORK_X - 2, FORK_X, FORK_X + 2]) V(x, 1 + up, 5 + up, "Q");
  P(FORK_X, 0 + up, "Q");
  H(FORK_X - 2, FORK_X + 2, 6 + up, "q");
  V(FORK_X, 7 + up, 29 + up, "l");
  // the legs and boots
  const legs = f === 4 ? "tuck" : f === 1 || f === 3 ? "mid" : f === 2 ? "wide2" : f === 0 ? "wide" : f === 5 ? "slide" : "stand";
  const leg = (x, y1, bx) => { solid(g, x, x + 2, 24, y1, "t"); solid(g, bx, bx + 3, y1 + 1, y1 + 2, "a"); };
  if (legs === "wide") { leg(4, 26, 2); leg(11, 26, 12); }
  else if (legs === "wide2") { leg(5, 26, 4); leg(10, 26, 11); }
  else if (legs === "mid") { leg(6, 27, 6); leg(9, 27, 10); }
  else if (legs === "tuck") { leg(5, 25, 4); leg(10, 25, 11); }
  else if (legs === "slide") { leg(3, 26, 1); leg(12, 26, 13); }
  else { leg(5, 27, 4); leg(10, 27, 11); }
  // the tunic: broad shoulders, a belt with a buckle, a short skirt
  solid(g, 3, 14, 15, 16, "P"); solid(g, 2, 15, 17, 18, "P"); solid(g, 3, 14, 19, 20, "P");
  solid(g, 3, 14, 21, 21, "a"); solid(g, 9, 10, 21, 21, "y");
  solid(g, 3, 14, 22, 24, "P"); H(3, 14, 24, "p"); V(8, 22, 24, "p");
  // the arms: the front one to the shaft, the back one free
  H(14, 17, 17, "P"); H(14, 17, 18, "p"); P(18, 17, "s"); P(19, 17, "s"); P(18, 18, "s"); P(19, 18, "s");
  if (shout) { H(0, 3, 16, "P"); H(0, 3, 17, "p"); P(0, 14, "s"); P(1, 14, "s"); P(0, 15, "s"); P(1, 15, "s"); }
  else if (f === 4 || f === 5) { H(0, 3, 15, "P"); P(0, 14, "s"); P(1, 14, "s"); }
  else if (f === 10) { V(2, 17, 19, "P"); H(2, 5, 20, "P"); P(5, 21, "s"); P(4, 21, "s"); }
  else { V(2, 17, 21, "P"); V(3, 18, 21, "p"); P(2, 22, "s"); P(3, 22, "s"); }
  // the head: a cap, the face, ears, a big beard
  const hy = shout ? -1 : 0;
  H(6, 12, 2 + hy, "G"); H(5, 13, 3 + hy, "G"); H(5, 13, 4 + hy, "G"); H(5, 15, 5 + hy, "E");
  solid(g, 6, 13, 6 + hy, 9 + hy, "s"); V(5, 6 + hy, 10 + hy, "M");
  P(14, 8 + hy, "s"); P(14, 7 + hy, "s");
  if (f === 10) { P(9, 7 + hy, "k"); P(10, 6 + hy, "k"); P(12, 6 + hy, "k"); P(13, 7 + hy, "k"); } else { P(9, 7 + hy, "k"); P(12, 7 + hy, "k"); }
  if (shout) { P(8, 6 + hy, "M"); P(9, 6 + hy, "M"); P(12, 6 + hy, "M"); P(13, 6 + hy, "M"); }
  solid(g, 5, 15, 10 + hy, 12 + hy, "H"); solid(g, 6, 14, 13 + hy, 14 + hy, "H"); H(8, 13, 15 + hy, "H"); P(6, 9 + hy, "H"); P(7, 9 + hy, "H");
  H(9, 14, 9 + hy, "M");
  if (shout) {
    // the mouth wide open: teeth, the dark throat, the tongue
    const b = f === 9 ? 15 : 14;
    solid(g, 8, 15, 10 + hy, b + hy, "d"); P(8, 10 + hy, "H"); P(15, b + hy, "H"); P(8, b + hy, "H");
    H(9, 14, 10 + hy, "n"); solid(g, 10, 13, b - 1 + hy, b + hy, "r"); solid(g, 10, 13, 11 + hy, b - 2 + hy, "o");
    H(6, 14, b + 1 + hy, "H"); H(8, 12, b + 2 + hy, "M");
  } else if (f === 10) { H(9, 13, 11, "n"); H(10, 12, 12, "d"); } else H(10, 13, 11, "M");
  return out(g);
}
const URHO = Array.from({ length: 11 }, (_, f) => urhoFrame(f));
const PLANT = 7, SHOUT = 8, PLEASED = 10;
// The mouth of a shout frame, px from the sprite's centre (towards the way he faces) and its top.
const MOUTH_AT = [2, 25];

// A grasshopper the size of a bird, 19 × 13, facing right: walk 0-3, leap 4,
// slip 5, sit 6, craning (head up, to look back) 7.
function hopperFrame(f) {
  const g = grid(19, 13), [P, H, V] = pen(g);
  const leap = f === 4, crouch = f === 1 || f === 3, crane = f === 7;
  const b = crouch ? 1 : 0;
  if (leap) {
    // the hind legs stretched out behind, the wings up
    line(g, 7, 7, 1, 10, "D"); line(g, 7, 8, 2, 11, "D"); line(g, 4, 9, 0, 12, "D");
    oval(g, 8, 7, 6, 2.6, "L"); line(g, 4, 3, 10, 5, "G"); line(g, 3, 4, 9, 6, "G");
    H(14, 17, 12, "D"); line(g, 12, 8, 14, 11, "D");
  } else {
    // the big bent hind leg, its knee high above the back
    oval(g, 8, 8 + b, 6, 2.4, "L"); H(4, 11, 6 + b, "D");
    line(g, 8, 8 + b, 3, 2 + b, "D"); line(g, 9, 8 + b, 4, 2 + b, "L"); line(g, 3, 2 + b, 1, 11, "D"); H(0, 3, 12, "D");
    V(10, 10 + b, 11, "D"); P(11, 12, "D"); V(13, 10 + b, 11, "D"); P(14, 12, "D");
  }
  const hy = crane ? -2 : b;
  oval(g, 13.5, 6 + hy, 2.8, 2.6, "L");
  if (crane) solid(g, 11, 13, 6, 8, "L");
  P(14, 5 + hy, "n"); P(15, 5 + hy, "k"); P(14, 6 + hy, "n"); H(14, 16, 8 + hy, "D");
  line(g, 14, 3 + hy, 17, 0 + Math.max(0, hy), "D"); line(g, 13, 3 + hy, 13, 0 + Math.max(0, hy), "D");
  return out(g);
}
const HOPPER = [0, 1, 0, 3, 4, 0, 0, 7].map(hopperFrame);
const LEAP = 4, SIT = 6, CRANE = 7;

// The giant parade grasshopper on its trolley, 36 × 22, facing right: a model
// with a rope from its front; 0 and 1 turn the wheels.
function floatFrame(f) {
  const g = grid(36, 22), [P, H, V] = pen(g);
  oval(g, 15, 11, 12, 4.4, "L"); H(6, 24, 8, "D"); H(8, 20, 14, "G");
  line(g, 16, 12, 7, 1, "D"); line(g, 17, 12, 8, 1, "D"); line(g, 18, 12, 9, 2, "L"); line(g, 7, 1, 3, 16, "D"); line(g, 8, 2, 4, 16, "D");
  oval(g, 27, 8, 5, 4.6, "L"); oval(g, 29, 6, 2, 2, "n"); P(30, 6, "k"); P(30, 7, "k"); H(28, 32, 11, "D");
  line(g, 28, 4, 34, 0, "D"); line(g, 25, 4, 27, 0, "D");
  V(20, 14, 16, "D"); V(25, 12, 16, "D");
  H(2, 30, 17, "b"); H(2, 30, 18, "a");
  H(31, 35, 18, "l");
  for (const x of [8, 25]) { oval(g, x, 19, 2.4, 2.4, "k"); P(x + (f ? 1 : -1), 19, "Q"); P(x, 19 + (f ? -1 : 1), "Q"); }
  return out(g);
}
// (7 frames: the cast's stand frame is 6)
const FLOAT = [0, 1, 0, 1, 0, 1, 0].map(floatFrame);

// The parade truck, 30 × 17, facing right: a pickup in royal purple with a
// Nile green band, a driver in a green cap at the window.
function truckFrame(f) {
  const g = grid(30, 17), [P, H, V] = pen(g);
  solid(g, 1, 16, 6, 12, "P"); H(1, 16, 6, "p"); solid(g, 1, 16, 8, 9, "G");
  solid(g, 17, 25, 2, 12, "P"); H(17, 24, 2, "p"); solid(g, 26, 28, 7, 12, "P"); H(26, 28, 7, "p"); P(29, 10, "y"); solid(g, 17, 28, 8, 9, "G");
  solid(g, 19, 24, 3, 6, "g"); H(20, 22, 3, "G"); H(20, 22, 4, "s"); P(22, 4, "k"); H(20, 22, 5, "s"); H(19, 23, 6, "E");
  // a purple and a green bale in the bed
  solid(g, 3, 8, 2, 5, "G"); solid(g, 10, 14, 3, 5, "V");
  for (const x of [6, 23]) { oval(g, x, 13, 3, 3, "k"); P(x, 13, "G"); P(x + (f ? 1 : -1), 13, "G"); P(x, 13 + (f ? 1 : -1), "G"); }
  return out(g);
}
const TRUCK = [0, 1, 0, 1, 0, 1, 0].map(truckFrame);

// A townsperson, 16 × 18, facing right: brown hair, a plain winter coat and
// trousers. The purple and green are pinned on (the overlays below).
// Frames: walk 0-3, jump 4, slip 5, stand 6, cheer 7.
const A_TOP = [
  "......aaaa......", ".....aaaaaa.....", ".....asssks.....", ".....asssssss...", "......sssss.....", "......sssss.....",
  ".....JJJJJJ.....", "....JJJJJJJJ....", "....JJJJJJJJ....", "....JJJJJJJJ....", "....sJJJJJJs....", ".....JJJJJJ.....", ".....TTTTTT.....", ".....TTTTTT.....",
];
const A_LEGS = {
  a: [".....TT..TT.....", "....TT....TT....", "....TT....TT....", "...kkk....kkk..."], b: ["......TTTT......", "......TTTT......", "......TTTT......", "......kkkkk....."],
  c: [".....TT..TT.....", ".....TT...TT....", "....TT....TT....", "....kk....kkk..."], stand: [".....TT..TT.....", ".....TT..TT.....", ".....TT..TT.....", "....kkk..kkk...."],
  tuck: [".....TTTTTT.....", ".....TT..TT.....", ".....kk..kk.....", "................"], wide: ["....TT....TT....", "...TT......TT...", "..TT........TT..", "..kk........kk.."],
};
const A_UP = { 5: "...s..sssss..s..", 6: "...s.JJJJJJ.s...", 7: "....JJJJJJJJ....", 10: ".....JJJJJJ....." };
const ADULT = [["a"], ["b"], ["c"], ["b"], ["tuck", A_UP], ["wide"], ["stand"], ["stand", A_UP]].map(([l, arms]) => [...fr(A_TOP, arms || {}), ...A_LEGS[l]]);
const CHEER = 7;
const overlay = (frames, list) => frames.map((f) => dots(blank(f[0].length + 2, f.length + 2), list, 1, 1));
const row = (x0, x1, y, ch) => Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, y, ch]);
const hat = (c, s) => [...row(7, 8, -1, "n"), ...row(6, 9, 0, c), ...row(5, 10, 1, c), ...row(5, 10, 2, s), [5, 3, s]];
// The scarf: hanging down the back, or streaming behind in the wind.
const scarf = (c, s, wind) => [...row(5, 10, 6, c), ...row(6, 9, 5, c),
  ...(wind ? [...row(0, 4, 5, c), ...row(1, 4, 6, s), [0, 4, c], [2, 6, c], [0, 5, s]] : [...[7, 8, 9, 10, 11].flatMap((y) => [[3, y, c], [4, y, c]]), [3, 12, s], [4, 12, s]])];
const jacket = (c, s) => [...row(5, 10, 7, c), ...row(4, 11, 8, c), ...row(4, 11, 9, c), ...row(5, 10, 10, c), ...row(5, 10, 11, c), [5, 10, c], [10, 10, c], [8, 7, s], [8, 8, s], [8, 9, s], [8, 10, s], [8, 11, s]];
const WEAR = {
  hatG: hat("G", "E"), hatP: hat("P", "p"), jacketP: jacket("P", "p"),
  scarfP: scarf("P", "p", false), scarfPw: scarf("P", "p", true), scarfG: scarf("G", "E", false), scarfGw: scarf("G", "E", true),
};
// Who wears what: purple and green together on each.
const OUTFITS = [["scarfP", "hatG"], ["scarfG", "hatP"], ["jacketP", "scarfG", "hatG"]];

// A child beating a pot with a spoon, 11 × 15, facing right: a purple knit
// hat, a Nile green coat. Walk 0-3 (the spoon up and down), jump 4, slip 5,
// stand 6.
function kidFrame(f) {
  const g = grid(13, 16), [P, H, V] = pen(g);
  H(3, 6, 0, "n"); H(2, 7, 1, "P"); H(2, 7, 2, "p");
  P(2, 3, "a"); H(3, 7, 3, "s"); P(6, 3, "k"); H(3, 7, 4, "s"); H(4, 6, 5, "s");
  solid(g, 2, 7, 6, 10, "G"); V(5, 6, 10, "E");
  const beat = f === 0 || f === 2;
  H(7, 8, 8, "G"); P(9, 8, "s");
  solid(g, 8, 11, 9, 11, "Q"); H(8, 11, 9, "q"); P(12, 10, "q");
  H(7, 8, 7, "G"); P(9, beat ? 7 : 5, "s"); line(g, 9, beat ? 7 : 5, 11, beat ? 9 : 3, "l");
  const l = f === 0 ? [2, 7] : f === 2 ? [3, 6] : [4, 5];
  if (f === 4) { H(2, 3, 11, "T"); H(6, 7, 11, "T"); H(1, 2, 12, "k"); H(7, 8, 12, "k"); }
  else { for (const x of l) { V(x, 11, 13, "T"); H(x, x + 1, 14, "k"); } }
  return out(g);
}
const KID = [0, 1, 2, 3, 4, 1, 1].map(kidFrame);

// The vine, 32 × 28: two posts and a bar, bare twisted canes, three big
// bunches of dark grapes. 0 plain, 1 with snow, 2 shining.
function bunch(g, x, y, shine) {
  px(g, x + 3, y - 1, "a");
  const rows = [[0, 6], [0, 6], [0, 6], [1, 5], [1, 5], [2, 4], [3, 3]];
  rows.forEach(([a, b], i) => hl(g, x + a, x + b, y + i, "V"));
  for (const [dx, dy] of [[2, 0], [5, 1], [1, 2], [4, 2], [3, 3], [2, 4], [4, 4], [3, 5]]) px(g, x + dx, y + dy, "p");
  for (const [dx, dy] of shine ? [[1, 0], [1, 1], [2, 1], [4, 0], [3, 4]] : [[1, 0]]) px(g, x + dx, y + dy, shine ? "n" : "W");
}
function vineFrame(f) {
  const g = grid(32, 28), [P, H, V] = pen(g);
  for (const x of [2, 28]) { V(x, 4, 27, "b"); V(x + 1, 4, 27, "a"); }
  H(0, 31, 6, "b"); H(0, 31, 7, "a");
  // the twisted bare canes
  line(g, 4, 27, 6, 18, "a"); line(g, 6, 18, 4, 11, "a"); line(g, 4, 11, 9, 4, "a"); line(g, 9, 4, 16, 7, "a");
  line(g, 16, 5, 23, 3, "a"); line(g, 23, 3, 29, 9, "a"); line(g, 6, 18, 9, 16, "a"); line(g, 27, 9, 26, 3, "a"); line(g, 9, 4, 8, 1, "a");
  bunch(g, 5, 10, f === 2); bunch(g, 13, 9, f === 2); bunch(g, 20, 11, f === 2);
  if (f === 1) { H(0, 31, 5, "n"); H(2, 3, 4, "n"); H(28, 29, 3, "n"); H(9, 15, 3, "n"); H(20, 24, 2, "n"); }
  return out(g);
}
const VINE = [0, 1, 2].map(vineFrame);

// Two small houses of the town, 40 × 22: 0 bare roofs, 1 snow on the roofs and
// old snow at their feet.
function townFrame(f) {
  const g = grid(40, 22), [P, H, V] = pen(g);
  const house = (x, w, top, wall, roof) => {
    const mid = x + w / 2, eave = top + 6;
    for (let i = 0; i <= 6; i++) H(Math.round(mid - 1 - (i * (w / 2)) / 6), Math.round(mid + (i * (w / 2)) / 6), top + i, roof);
    solid(g, x + 1, x + w - 2, eave + 1, 21, wall);
    solid(g, x + 4, x + 7, eave + 3, eave + 6, "y"); V(x + 5, eave + 3, eave + 6, "a");
    solid(g, x + w - 7, x + w - 4, eave + 3, 21, "a");
    if (f === 1) for (let i = 0; i <= 5; i++) { P(Math.round(mid - 1 - (i * (w / 2)) / 6), top + i, "n"); P(Math.round(mid + (i * (w / 2)) / 6), top + i, "n"); if (i < 2) H(Math.round(mid - 1 - (i * (w / 2)) / 6), Math.round(mid + (i * (w / 2)) / 6), top + i, "n"); }
  };
  solid(g, 30, 32, 3, 8, "d");
  house(1, 19, 5, "r", "t"); house(20, 19, 2, "u", "a");
  if (f === 1) { H(0, 4, 21, "n"); H(17, 23, 21, "n"); H(18, 22, 20, "n"); H(36, 39, 21, "n"); }
  return out(g);
}
const TOWN = [0, 1].map(townFrame);

// The long table in the hall, 48 × 15: a cloth edged purple and green, three
// bowls of pale fish soup, rounds of flat bread. Nothing to drink.
function tableFrame() {
  const g = grid(48, 16), [P, H, V] = pen(g);
  H(0, 47, 7, "C"); H(0, 47, 8, "n"); H(0, 47, 9, "n"); H(0, 47, 10, "P"); for (let x = 1; x < 47; x += 3) P(x, 10, "G");
  for (const x of [3, 4, 43, 44]) V(x, 11, 15, "b");
  for (const x of [4, 20, 36]) {
    H(x, x + 8, 3, "n"); H(x + 1, x + 7, 3, "Z"); P(x + 3, 3, "n"); P(x + 6, 3, "l");
    H(x, x + 8, 4, "g"); H(x + 1, x + 7, 5, "g"); H(x + 2, x + 6, 6, "v");
  }
  for (const x of [15, 31]) { oval(g, x, 5.5, 2.5, 1.2, "X"); P(x, 5, "l"); P(x - 1, 6, "b"); }
  return out(g);
}
const TABLE = [tableFrame()];
// The peg rail on its two posts with the purple scarf looped over a peg,
// 24 x 26 (the scarf blows to the left): 0 limp, 1 a breeze, 2 streaming.
function pegFrame(w) {
  const g = grid(24, 26), [P, H, V] = pen(g);
  for (const x of [1, 21]) { V(x, 2, 25, "b"); V(x + 1, 2, 25, "a"); }
  solid(g, 0, 23, 3, 4, "b"); H(0, 23, 5, "a");
  solid(g, 13, 14, 6, 8, "l");
  // the loop over the peg
  solid(g, 10, 17, 7, 9, "P"); H(11, 16, 6, "P"); H(11, 16, 9, "p");
  const fringe = (x, y) => { for (const dx of [0, 2]) V(x + dx, y, y + 1, "V"); };
  if (w === 0) {
    solid(g, 9, 12, 10, 21, "P"); solid(g, 15, 18, 10, 18, "P"); V(12, 10, 21, "p"); V(18, 10, 18, "p");
    H(9, 12, 17, "G"); H(9, 12, 18, "G"); H(15, 18, 14, "G"); H(15, 18, 15, "G"); fringe(9, 22); fringe(15, 19);
  } else if (w === 1) {
    for (let i = 0; i < 11; i++) H(9 - (i >> 2), 12 - (i >> 2), 10 + i, i === 7 || i === 8 ? "G" : "P");
    for (let i = 0; i < 8; i++) H(14 - (i >> 2), 17 - (i >> 2), 10 + i, i === 4 || i === 5 ? "G" : "P");
    fringe(7, 21); fringe(13, 18);
  } else {
    for (let i = 0; i < 9; i++) { const x = 10 - i, y = 7 + (i > 2 && i < 6 ? 1 : 0); V(x, y, y + 3, i === 5 || i === 6 ? "G" : "P"); }
    for (let i = 0; i < 8; i++) { const x = 14 - i, y = 13 + (i > 1 && i < 5 ? 1 : 0); V(x, y, y + 2, i === 4 || i === 5 ? "G" : "P"); }
    for (const y of [8, 10]) H(0, 0, y, "V"); for (const y of [13, 15]) H(5, 6, y, "V");
  }
  return out(g);
}
const PEG = [0, 1, 2].map(pegFrame);
// The sound of the shout: an arc, 6 × 13 (no letters).
const RING = ["yy....", ".yy...", "..yy..", "...yy.", "...yy.", "....yy", "....yy", "....yy", "...yy.", "...yy.", "..yy..", ".yy...", "yy...."];
// A hop-mark in the snow, 9 × 3.
const MARK = [["qq...qq..", ".qq...qq.", "........."]];
const STEAM = [[".n.", "n..", ".n.", "..n", ".n."]];

const A = (frames, o = {}) => ({ frames, pal: UR_PAL, ...o }), O = (frames) => A(frames, { ring: false });
const ART = {
  urho: A(URHO), hopper: A(HOPPER), float: A(FLOAT), truck: A(TRUCK), kid: A(KID), adult: A(ADULT),
  urhoSnow: O(snowTop(URHO, { rel: true, maxRow: 4, skip: "Qql" })), adultSnow: O(snowTop(ADULT, { rel: true })), kidSnow: O(snowTop(KID, { rel: true })),
  ...Object.fromEntries(Object.entries(WEAR).map(([k, list]) => [k, O(overlay(ADULT, list))])),
  vine: A(VINE), town: A(TOWN), table: A(TABLE), peg: A(PEG), ring: A([RING]), mark: O(MARK), steam: O(STEAM),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes of a sequence's moment, in the order they take turns.
function sceneOf(ctx) {
  switch (ctx.phase) {
    case "dawn": return ["vine"];
    case "morning": return ["colours", "shout"];
    case "afternoon": return ["parade", "shout"];
    case "dusk": return ["soup", "shout"];
    default: return ["peek"]; // the evening and the small hours
  }
}
const sceneAt = (ctx, n = 0) => { const list = sceneOf(ctx); return list[(n > 0 ? n : 0) % list.length]; };
const VINE_PHASES = ["dawn", "morning", "afternoon", "dusk"];
const snowLies = (ctx) => ctx.family === "snow" || ctx.band === "freezing";
const mildUp = (ctx) => ctx.band === "mild" || ctx.band === "warm" || ctx.band === "hot";
const thawOf = (ctx) => !snowLies(ctx) && (ctx.family === "rain" || ctx.family === "storm" || (ctx.wet || 0) > 0 || mildUp(ctx));
const shineOf = (ctx) => (ctx.family === "clear" || ctx.family === "partly") && mildUp(ctx);
const vineFrameOf = (ctx) => (ctx.family === "snow" ? 1 : shineOf(ctx) ? 2 : 0);
// How far a ring of the shout travels, px.
const reachOf = (ctx) => (windOf(ctx) >= 2 ? 96 : 54);
const pegFrameOf = (ctx) => Math.min(2, windOf(ctx));
const wearOf = (item, ctx) => (item.startsWith("scarf") && windOf(ctx) >= 2 ? `${item}w` : item);
// Where the shout stands on a card { l, r } with the vine centred at vx: he
// faces the side with more room, his back to the vine; the grasshoppers sit n
// ahead of him, never closer than MIN_GAP px to his middle.
const MIN_GAP = 62;
function shoutAt(c, vx, vineW, n) {
  const d = vx < (c.l + c.r) / 2 ? 1 : -1, lo = c.l + 16, hi = c.r - 16, cl = (v) => Math.min(hi, Math.max(lo, v));
  const man = cl(vx + d * (vineW / 2 + 10));
  const room = d > 0 ? hi - man : man - lo, step = n > 1 ? Math.max(20, Math.min(38, (room - MIN_GAP) / (n - 1))) : 0;
  return { d, man, hoppers: Array.from({ length: n }, (_, i) => cl(man + d * (MIN_GAP + i * step))) };
}

// ---- decorations on the cards
const spot = (run, key, id, need, spec) => {
  if (propLive(run[key])) return run[key];
  const sp = sprites()[spec.art];
  const taken = ["urVine", "urTown", "urTable", "urPeg"].map((k) => propLive(run[k]) && run[k].data.el).filter(Boolean);
  const all = DECOR.forDecor(run.owner), o = { room: sp.h };
  const c = pickCard(all, need, { ...o, avoid: taken }) || pickCard(all, need, o);
  if (!c) return null;
  return (run[key] = run.decorate({
    id, zone: spec.zone || "top-left", w: sp.w, h: sp.h, inset: 10, sink: 2,
    data: { el: c.el },
    keep: () => spec.keep(run.ctx()),
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => {
      const ctx = box.ctx || run.ctx(), lamp = (ctx.phase === "night" || ctx.family === "fog") && spec.lamp;
      box.el.innerHTML = (lamp ? glowHtml(56, sp.w * 0.75, sp.h * 0.3) : "") + frameHtml(sp, spec.frame ? spec.frame(ctx) : 0, 0, 0, { foot: true, attrs: `data-k="${id}"` });
    },
    grow: (box) => fadeIn(box, 600),
  }));
};
const vineOn = (run) => spot(run, "urVine", "vine", 230, { art: "vine", frame: vineFrameOf, keep: (c) => VINE_PHASES.includes(c.phase) });
const townOn = (run) => spot(run, "urTown", "town", 130, { art: "town", frame: (c) => (snowLies(c) ? 1 : 0), keep: (c) => c.phase === "dawn" });
const tableOn = (run) => spot(run, "urTable", "table", 210, { art: "table", zone: "centre-top", keep: (c) => c.phase === "dusk" });
const pegOn = (run) => spot(run, "urPeg", "peg", 200, { art: "peg", frame: pegFrameOf, lamp: true, keep: (c) => c.phase === "night" });

// ---- the cast
const FOLK = { name: "townsperson" };
const HEADS = { urho: [8, 22], adult: [4, 10], kid: [5, 10] };
// An actor in its looks: urho, a townsperson or a child.
function person(X, C, kind, name, o = {}) {
  const { run, S, look } = X, sp = S[kind], k = look.hurry ? LOOKS.HURRY : 1;
  return C.actor(sp, name, {
    speed: (o.speed || 62) * k, cycle: (o.cycle || 520) / k,
    dress: (el) => {
      for (const item of o.wear || []) run.wear(el, S[wearOf(item, X.ctx)], null, null, item);
      LOOKS.dress(run, el, look, { umbrella: [Math.round(sp.w / 2) - (kind === "urho" ? 27 : 19), kind === "urho" ? -28 : -24], strips: { snow: S[`${kind}Snow`] }, glow: 70, mouth: HEADS[kind] });
    },
  });
}
const hopperActor = (X, C) => C.actor(X.S.hopper, "grasshopper", { speed: 40, cycle: 360 });
// A figure comes onto leg L at x: dropped onto a card, faded in along the bottom edge.
const enter = (C, a, L, x, d) => (C.tied ? C.drop(a, L, x, d) : routeStepIn({ C, L }, a, x, d, 500, L.y, SIT));
// What a grasshopper's take-off or landing leaves: a mark in lying snow, a splash in a thaw.
function trace(X, x, y) {
  const { run, S, ctx } = X;
  if (thawOf(ctx)) puff(run, x, y - 2, { n: 6, spread: 16, colour: "#6fb4f5" });
  if (!snowLies(ctx)) return;
  const sp = S.mark, el = frameEl(sp, 0, 0, 0, { attrs: 'data-mark' });
  el.dataset.sfTied = "";
  el.style.transform = `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - 4)}px)`;
  run.stage.appendChild(el);
  X.bits.add(el);
  run.fx(el, [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 3200, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}
// One ring of the shout from the mouth (x, y), towards d.
function ring(X, x, y, d) {
  const { run, S, ctx } = X, sp = S.ring, far = reachOf(ctx), el = frameEl(sp, 0, 0, 0, { attrs: 'data-ring' });
  el.dataset.sfTied = "";
  const at = (dx, s) => `translate(${Math.round(x + d * dx - sp.w / 2)}px,${Math.round(y - sp.h / 2)}px) scale(${d * s},${s})`;
  el.style.transform = at(6, 0.6);
  run.stage.appendChild(el);
  X.bits.add(el);
  run.fx(el, [{ transform: at(6, 0.6), opacity: 1 }, { transform: at(far * 0.7, 1.1), opacity: 1, offset: 0.65 }, { transform: at(far, 1.3), opacity: 0 }], { duration: 750, easing: "ease-out", fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}
// A cast scene: o as castPass takes it; the show's bits (marks, rings) go on a halt.
const scene = (X, o, script) => castPass(X.run, { side: X.side, stand: SIT, halt: () => { for (const el of X.bits) el.remove(); X.bits.clear(); }, ...o }, script);

// ---- the scenes
// The tale: the grasshoppers gather before the grapes; the man comes, plants
// his pitchfork and shouts; they hop away, not one of them touched.
async function shout(X) {
  const { run, S } = X, d0 = X.side, vine = vineOn(run), box = vine && firstBox(vine);
  const card = box && DECOR.forPass(run.owner).find((c) => c.el === box.card.el && c.room >= S.urho.h);
  const n = innerWidth < 600 ? 2 : 3;
  const at = card ? shoutAt(card, box.x + S.vine.w / 2, S.vine.w, n) : { d: d0, man: innerWidth / 2 - d0 * 90, hoppers: Array.from({ length: n }, (_, i) => innerWidth / 2 - d0 * 90 + d0 * (MIN_GAP + i * 44)) };
  const d = at.d, L = card ? cardLeg(card, d, 16) : edgeLeg(d);
  await scene(X, { legs: card ? [L] : null }, async (C) => {
    const hoppers = at.hoppers.map(() => hopperActor(X, C));
    const landed = hoppers.map((h, i) => C.wait(i * 280).then((ok) => ok && enter(C, h, L, at.hoppers[i], -d)).then((ok) => { if (ok) { C.pose(h, SIT, -d); trace(X, at.hoppers[i], L.y); } return ok; }));
    for (const p of landed) await $(p);
    await $(C.wait(700));
    const man = person(X, C, "urho", "urho", { speed: 55, cycle: 600 });
    const from = d > 0 ? Math.max(L.c ? L.c.l + 16 : -40, at.man - 46) : Math.min(L.c ? L.c.r - 16 : innerWidth + 40, at.man + 46);
    await $(C.tied ? C.drop(man, L, from, d) : routeStepIn({ C, L }, man, from, d, 500, L.y, SIT));
    C.pose(man, SIT, d);
    await $(C.walk(man, L, at.man));
    // he plants the pitchfork
    C.pose(man, PLANT, d);
    await $(C.wait(420));
    C.pose(man, SIT, d);
    bob(run, man, [0, 3, 0], 220);
    puff(run, man.x + d * 18, man.y - 2, { n: 5, spread: 12, colour: "#c99a63" });
    await $(C.wait(650));
    const mouth = () => [man.x + d * MOUTH_AT[0], man.y - man.h + MOUTH_AT[1]];
    // the shout: the mouth wide open, ring after ring
    const flee = async (h, i) => {
      await $(C.wait(500 + i * 240));
      C.pose(h, 1, -d);
      await $(C.wait(260));
      for (let k = 0; k < 2; k++) {
        const to = h.x + d * 46;
        if (L.c && (to > L.c.r - 8 || to < L.c.l + 8)) break;
        trace(X, h.x, L.y);
        await $(C.jump(h, to, L.y, 30, LEAP, 420));
        C.pose(h, 1, d);
        trace(X, to, L.y);
        await $(C.wait(120));
      }
      trace(X, h.x, L.y);
      await $(C.jump(h, d > 0 ? innerWidth + h.w : -h.w, L.y + 70, 90, LEAP, 900));
    };
    const call = async () => {
      for (let k = 0; k < 11; k++) {
        C.pose(man, SHOUT + (k % 2), d);
        if (k % 2 === 0) ring(X, ...mouth(), d);
        await $(C.wait(330));
      }
    };
    await Promise.all([safe(call), ...hoppers.map((h, i) => safe(() => flee(h, i)))]);
    await $(C.wait(1));
    await $(C.hold([[man, PLEASED, d]], 1500));
    bob(run, man, [0, -3, 0, -3, 0], 700);
    await $(C.wait(800));
    await $(C.exit(man, -d));
  });
}
// Morning: in their winter clothes, they put on purple and green.
async function colours(X) {
  const { run, S, ctx } = X, phone = innerWidth < 600;
  const legs = routeVia(run, { side: X.side, room: 48, max: 3, score: (ls) => Math.max(...ls.map((L) => Math.abs(L.x1 - L.x0))) });
  await scene(X, { legs }, async (C, legs) => {
    const R = legs || [edgeLeg(X.side)];
    let k = 0;
    R.forEach((L, i) => { if (Math.abs(L.x1 - L.x0) > Math.abs(R[k].x1 - R[k].x0)) k = i; });
    const M = OUTFITS.slice(0, phone ? 2 : 3).map((items) => ({ items, a: person(X, C, "adult", FOLK.name) })), gap = 34, L = R[k];
    const x = legs ? L.x0 + legDir(L) * Math.min(Math.abs(L.x1 - L.x0) - 4, Math.max(Math.abs(L.x1 - L.x0) * 0.65, gap * (M.length - 1) + 8)) : innerWidth / 2;
    const dress = async () => {
      for (let i = 0; i < 3; i++) {
        for (const m of M) {
          const item = m.items[i];
          if (!item) continue;
          C.wear(m.a, S[wearOf(item, ctx)], item);
          bob(run, m.a, [0, -6, 0], 320);
          puff(run, m.a.x, m.a.y - m.a.h + 14, { n: 4, spread: 12, colour: item.includes("P") ? "#b98be6" : "#a6dc8e" });
          if (!(await C.wait(380))) return false;
        }
      }
      return C.hold(M.map((m) => [m.a, [CHEER, SIT]]), 1500, 380);
    };
    await groupPass(C, legs, M, { side: X.side, gap, stand: SIT, stops: [{ leg: k, x, action: dress }] });
  });
}
// Dawn: an early riser in purple and green stops by the vine and the town.
async function vineScene(X) {
  const { run, S } = X, vine = vineOn(run);
  townOn(run);
  const box = vine && firstBox(vine), to = box && routeToCard(run, box.card.el, X.side, { room: 48 });
  await scene(X, { legs: to ? to.legs : undefined }, async (C, legs) => {
    const R = legs || [edgeLeg(X.side)], k = to ? to.k : 0, L = R[k], d = legDir(L);
    const x = to ? onLeg(L, box.x + S.vine.w / 2 - d * (S.vine.w / 2 + 8)) : innerWidth / 2;
    const M = [{ a: person(X, C, "adult", FOLK.name, { wear: OUTFITS[0], speed: 48 }) }];
    await groupPass(C, legs, M, { side: X.side, stand: SIT, stops: [{ leg: k, x, action: async () => {
      if (!(await C.wait(2200))) return false;
      bob(run, M[0].a, [0, -4, 0], 380);
      return C.hold([[M[0].a, CHEER]], 800);
    } }] });
  });
}
// The parade: a truck in purple and green, the giant grasshopper on its
// trolley and children beating pots, along one card, over almost at once.
async function parade(X) {
  const { run, S, look } = X, phone = innerWidth < 600;
  const need = S.float.h, cards = DECOR.forPass(run.owner).filter((c) => c.room >= need);
  const card = blankFirst(cards.sort((a, b) => b.width - a.width || a.top - b.top), { w: S.float.w, up: S.float.h })[0];
  const L = card ? cardLeg(card, X.side, 14) : edgeLeg(X.side, 40), d = legDir(L), k = look.hurry ? LOOKS.HURRY : 1;
  await scene(X, { legs: card ? [L] : null }, async (C) => {
    const truck = C.actor(S.truck, "truck", { speed: 82 * k, cycle: 300, n: 2 });
    const float = C.actor(S.float, "giant-grasshopper", { speed: 82 * k, cycle: 300, n: 2 });
    const kids = Array.from({ length: phone ? 1 : 3 }, () => person(X, C, "kid", "kid", { speed: 82, cycle: 400 }));
    const list = [truck, float, ...kids];
    let back = 0;
    const lags = list.map((a, i) => { if (i) back += (list[i - 1].w + a.w) / 2 - (i === 1 ? 6 : 2); return (back / (82 * k)) * 1000; });
    await Promise.all(list.map((a, i) => safe(async () => {
      await $(C.wait(lags[i]));
      await routeStepIn({ C, L }, a, L.x0, d, 350, L.y, 0);
      if (kids.includes(a)) follow(run, a.el, breather(run, [0, 0], { every: 900, fx: (r, px0, py0) => puff(r, px0, py0 - 4, { n: 3, spread: 9, colour: "#f2c443" }) }), 150);
      await $(C.walk(a, L, L.x1));
      await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + d * 14, a.y), opacity: 0 }], 350));
      a.el.style.opacity = "0";
    })));
  });
}
// Dusk: in the hall, bowls of pale fish soup and flat bread on a long table.
async function soup(X) {
  const { run, S } = X, table = tableOn(run), box = table && firstBox(table), to = box && routeToCard(run, box.card.el, X.side, { room: 48 });
  const st = { on: true };
  if (box) (async () => {
    while (st.on) {
      const b = firstBox(table);
      if (b) rise(run, b.el, S.steam, [18, 50, 82][Math.floor(Math.random() * 3)], 8, { up: 16, ms: 1500, clear: true });
      if (!(await run.sleep(550))) return;
    }
  })();
  await scene(X, { legs: to ? to.legs : undefined }, async (C, legs) => {
    const R = legs || [edgeLeg(X.side)], k = to ? to.k : 0, L = R[k], d = legDir(L);
    const M = OUTFITS.slice(0, innerWidth < 600 ? 2 : 3).map((wear) => ({ a: person(X, C, "adult", FOLK.name, { wear }) }));
    // one at each end of the table and a third beyond the far end
    const left = to ? box.x - 14 : innerWidth / 2 - 62, right = to ? box.x + S.table.w + 14 : innerWidth / 2 + 62;
    const xs = d > 0 ? [right, left, right + 34] : [left, right, left - 34];
    if (legs) stretchLeg(L, d > 0 ? Math.min(...xs) : Math.max(...xs), d > 0 ? Math.max(...xs) : Math.min(...xs), 16);
    const spots = M.map((m, i) => ({ leg: k, x: legs ? onLeg(L, xs[i]) : xs[i] }));
    await groupPass(C, legs, M, { side: X.side, stand: SIT, gap: 30, stops: [{ leg: k, x: spots[0].x, spots, indoor: true, action: async () => {
      M.forEach((m, i) => C.pose(m.a, SIT, spots[i].x < (left + right) / 2 ? 1 : -1));
      for (let t = 0; t < 8; t++) {
        bob(run, M[t % M.length].a, [0, 2, 0], 500);
        if (!(await C.wait(650))) return false;
      }
      return true;
    } }] });
  });
  st.on = false;
}
// Night: the scarf on its peg; a grasshopper hops off, turns at the card's
// edge and cranes to look back in, then hops away.
async function peek(X) {
  const { run, S } = X, peg = pegOn(run), box = peg && firstBox(peg);
  const card = box && DECOR.forPass(run.owner).find((c) => c.el === box.card.el && c.room >= S.hopper.h);
  const px0 = card ? box.x + S.peg.w / 2 : innerWidth / 2;
  const d = card ? (px0 < (card.l + card.r) / 2 ? 1 : -1) : X.side;
  const L = card ? cardLeg(card, d, 16) : edgeLeg(d);
  await scene(X, { legs: card ? [L] : null }, async (C) => {
    const h = hopperActor(X, C), cl = (v) => (card ? Math.min(card.r - 16, Math.max(card.l + 16, v)) : v);
    const start = cl(px0 + d * 44);
    await $(enter(C, h, L, start, d));
    C.pose(h, SIT, d);
    await $(C.wait(900));
    for (let k = 1; k <= 3; k++) {
      const to = cl(start + d * k * 40);
      if (Math.abs(to - h.x) < 12) break;
      trace(X, h.x, L.y);
      await $(C.jump(h, to, L.y, 28, LEAP, 440));
      C.pose(h, SIT, d);
      trace(X, to, L.y);
      await $(C.wait(450));
    }
    C.pose(h, SIT, -d);
    await $(C.wait(900));
    C.pose(h, CRANE, -d);
    await $(C.wait(3200));
    C.pose(h, SIT, -d);
    await $(C.wait(900));
    trace(X, h.x, L.y);
    await $(C.jump(h, d > 0 ? innerWidth + h.w : -h.w, L.y + 70, 80, LEAP, 1000));
  });
  await run.sleep(1500);
}
const SCENES = { vine: vineScene, colours, shout, parade, soup, peek };

async function play(run, ctx) {
  const n = run.urSeq || 0;
  run.urSeq = n + 1;
  const X = { run, ctx, S: sprites(), look: LOOKS.of(ctx), side: n % 2 ? -1 : 1, bits: new Set() };
  if (!(await run.settle(900))) return;
  if (VINE_PHASES.includes(ctx.phase)) vineOn(run);
  await SCENES[sceneAt(ctx, n)](X);
}

defineSeason({
  id: "st-urhos-day-us",
  name: "St. Urho's Day",
  since: "0.3.4",
  aka: ["St. Urho Days", "Pyhän Urhon päivä"],
  cultures: ["usa"],
  date: DATE.fixed(3, 16),
  region: ["Finnish American communities", "Minnesota", "Michigan"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a townsperson", select: '[data-sf-actor="townsperson"]' },
    decor: { name: "the vine", id: "vine", min: 1 },
  },
  internals: { ART, sceneOf, sceneAt, snowLies, thawOf, shineOf, vineFrameOf, reachOf, pegFrameOf, wearOf, shoutAt, MIN_GAP, URHO, HOPPER, PLANT, SHOUT, PLEASED, FORK_X, OUTFITS },
});
