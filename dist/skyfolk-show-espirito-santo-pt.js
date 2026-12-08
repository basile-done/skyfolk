// Skyfolk 0.3.0, show file "espirito-santo-pt": built from src/seasons/espirito-santo-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "espirito-santo-pt";
export const helpers = ["doors","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, DOOR_PAL, LOOKS, PAL, WILD, cardLeg, castPass, cell, defineSeason, doorStop, edgeLeg, evening, fadeFrame, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, groupPass, hl, houseFront, lampsLit, lazyArt, legDir, legOnCard, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, rise, route, routeVia, setDecor, shown, snowTop, stamp, steadyGlowHtml, stretchLeg, sweat, trailSpot, walkRoute, westernEaster } = K;
{ // the show's own code
// espirito-santo-pt: Espírito Santo (the Azores, Pentecost Sunday and Monday; lead-up Friday and Saturday: the red flag with the white dove hung at the império, flowers about its door, the foliões playing their way over the cards with two young cattle in paper flowers walking behind, round sweet loaves handed out at a door in the evening; Sunday and Monday: the império's door open, the flag carried at the head of the foliões, the long table laid with loaves and soup with mint for whoever comes, each guest sent off with a loaf, a last tune at the lit império)
//
// The Festas do Espírito Santo: every village's brotherhood keeps a small
// painted house, the império, and on Pentecost Sunday and Monday it feeds
// whoever comes at long tables. Each sequence is one card: the império
// (blue and white, a bright roof, raised on steps, a white dove on a blue
// panel in its gable, the red flag with the white dove hanging from its
// window) and, where the card is wide enough, the long table or, in the
// lead-up evenings, a house door. The dove is drawn still, on the flag and
// in the gable, and nothing is ever done to it.

// ---- art
const ES_PAL = {
  ...PAL,
  O: "#c0222e", Q: "#8a1820", // the opas and caps, their fold
  F: "#cc2430", f: "#961a22", // the flag's red, its shade
  W: "#f6f3ea", H: "#d3d8de", // whitewash, its shade
  U: "#2f5fa8", V: "#86acdf", // the império's blue, the light blue of its panels
  Y: "#f4c21c", Z: "#c8930e", // the bright roof, its shade (also the cymbals)
  K: "#3b2a28", L: "#ffd98a", j: "#fff1bf", // the dark inside, lit, a lit pane
  t: "#c2bcb0", T: "#8e887c", // the stone steps, the plinth
  c: "#a9b1bb", // the tambourine's jingles
  P: "#ee6a9a", p: "#ffd24a", m: "#7cc4ee", // paper flowers: pink, yellow, blue
  B: "#c98234", q: "#f0bd70", // a round loaf, its light
  S: "#d9a250", M: "#3f9a4a", // the soup, the sprig of mint
  G: "#fbfaf4", i: "#d8d2c2", // the table cloth (and the bowls), its shade
  R: "#7a5230", // wood: trestles, the pole, drumsticks, the stand
  N: "#5a3e2c", J: "#f1efe8", D: "#4a5a78", // hair, a white shirt, trousers
  E: "#8a6a44", I: "#7a4a8a", A: "#7a8a3a", // a jacket, a dress, a rucksack
  X: "#8a4f2a", x: "#c08050", z: "#ecc9a6", h: "#f2e9d2", // the calves: coat, light, muzzle, horn
};
// The lead-up's house door (houseFront, doors): its own paints, the host's basket of loaves.
const CASA_PAL = { ...PAL, X: "#b5553a", x: "#8e3f2a", h: "#f6f3ea", H: "#d3d8de", ...DOOR_PAL.portaVerde, t: "#c2bcb0", l: "#b78a4e", O: "#c98234", P: "#f0bd70" };
const CASA_LIT = { ...CASA_PAL, v: "#ffd98a" };

// A small white dove in flight seen from the side, as the flag and the
// gable show it: facing right, a round head with a yellow beak, the wing
// raised from the middle of the back, a forked tail.
const DOVE = ["..nn......", "..nnn.....", "...nnn.nk.", "n.nnnnnnnY", "nnnnnnnn..", "...nnnn..."];

// People, facing right, 18 wide: o.h the grid's height (taller for the
// flag carried over the head), head(P, H, y), body: "opa" | "shirt" |
// "skirt", top (shirt colour), arm (a path from the shoulder, the last
// pixel the hand), legs [a, b] | "tuck", more(P, H, V, y) drawn last.
const ARMS = {
  side: [[10, 8], [11, 9], [11, 10], [11, 11], [11, 12]], reach: [[10, 8], [11, 8], [12, 8], [13, 8], [14, 8]],
  up: [[10, 8], [11, 7], [12, 6], [12, 5], [12, 4]], carry: [[10, 8], [11, 9], [12, 10], [13, 10]],
  wave: [[10, 8], [11, 7], [11, 6], [11, 5], [11, 4]], out: [[10, 8], [11, 8], [12, 8], [13, 9]],
  low: [[10, 8], [11, 9], [12, 10]], chest: [[10, 8], [11, 9], [12, 9]], lift: [[10, 8], [11, 8], [12, 8]],
};
function person(o) {
  const hh = o.h || 22, g = grid(18, hh), [P, H, V] = pen(g), Y0 = hh - 22, y = (v) => v + Y0, top = o.top || "J";
  if (o.back) o.back(P, H, V, y);
  for (let r = 2; r <= 6; r++) H(5, 10, y(r), "s");
  P(8, y(3), "k"); P(10, y(3), "k");
  o.head(P, H, y);
  const lg = o.legs || [0, 0];
  if (o.body === "opa") {
    for (let r = 7; r <= 19; r++) { const a = r < 10 ? 4 : 3, b = r < 13 ? 10 : 11; H(a, b, y(r), "O"); P(a, y(r), "Q"); }
    P(7, y(13), "Q"); P(7, y(14), "Q"); P(6, y(17), "Q"); P(6, y(18), "Q");
    if (lg === "tuck") H(5, 9, y(20), "k");
    else { const [a, b] = lg; H(4 + a, 6 + a, y(20), "k"); H(8 + b, 10 + b, y(20), "k"); }
  } else {
    const skirt = o.body === "skirt";
    for (let r = 7; r <= (skirt ? 11 : 13); r++) H(4, 10, y(r), top);
    if (skirt) for (let r = 12; r <= 18; r++) H(r < 15 ? 4 : 3, r < 15 ? 10 : 11, y(r), o.skirt || "I");
    const from = skirt ? 19 : 14;
    if (lg === "tuck") { for (let r = from; r <= 17; r++) H(5, 9, y(r), skirt ? "k" : o.low || "D"); H(4, 6, y(18), "k"); H(8, 10, y(18), "k"); }
    else {
      const [a, b] = lg;
      for (let r = from; r <= 20; r++) { const t = (r - from) / Math.max(1, 20 - from), A = Math.round(a * t), B = Math.round(b * t); H(5 + A, 6 + A, y(r), skirt ? "k" : o.low || "D"); H(8 + B, 9 + B, y(r), skirt ? "k" : o.low || "D"); }
      H(4 + a, 6 + a, y(21), "k"); H(8 + b, 10 + b, y(21), "k");
    }
  }
  const arm = ARMS[o.arm || "side"], sleeve = o.body === "opa" ? "O" : o.sleeve || top;
  arm.forEach(([ax, ay], i) => P(ax, y(ay), i === arm.length - 1 ? "s" : sleeve));
  if (o.more) o.more(P, H, V, y);
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// A sheet: 0-3 walk, 4 jump, 5 slip, 6 stand, then o.extra's frames.
const sheet = (o, walkArm, extra = []) => [
  ...W4.map((legs, i) => person({ ...o, legs, arm: typeof walkArm === "function" ? walkArm(i) : walkArm })),
  person({ ...o, legs: "tuck", arm: "out" }), person({ ...o, legs: [-2, 2], arm: "out" }), person({ ...o, arm: o.stand || "side" }),
  ...extra.map((e) => person({ ...o, ...e })),
];

// The foliões: the long red opa and a simple red cap; 0-3 walk playing, 4
// jump, 5 slip, 6 stand, 7 / 8 the two beats.
const FOLIAO_HEAD = (P, H, y) => { H(5, 9, y(0), "O"); H(4, 10, y(1), "O"); P(4, y(2), "N"); P(4, y(3), "N"); };
const INSTR = {
  // the drum at the waist, its sticks
  caixa: (beat) => (P, H, V, y) => {
    H(11, 16, y(11), "U"); for (let r = 12; r <= 14; r++) H(11, 16, y(r), "W"); H(11, 16, y(15), "U");
    P(12, y(13), "F"); P(14, y(12), "F"); P(16, y(13), "F"); P(13, y(14), "F"); P(15, y(14), "F");
    if (beat) { P(13, y(10), "R"); P(14, y(11), "R"); } else { P(13, y(9), "R"); P(14, y(8), "R"); P(15, y(7), "R"); }
  },
  // the two small cymbals: apart, then together
  pratos: (beat) => (P, H) => {
    const y0 = 7;
    if (beat) { H(12, 14, y0 + 2, "Y"); H(12, 14, y0 + 3, "Z"); H(12, 14, y0 + 4, "Y"); }
    else { H(12, 14, y0, "Y"); P(13, y0 + 1, "Z"); P(13, y0 + 5, "Z"); H(12, 14, y0 + 6, "Y"); }
  },
  // the tambourine held out at the chest, clear of the head, shaken: a
  // ring with its skin and two jingles on the rim
  pandeiro: (beat) => (P, H, V, y) => {
    const t = beat ? 7 : 8;
    H(14, 16, y(t), "b"); H(14, 16, y(t + 4), "b");
    for (let r = t + 1; r <= t + 3; r++) { P(13, y(r), r === t + 2 ? "c" : "b"); H(14, 16, y(r), "W"); P(17, y(r), r === t + 2 ? "c" : "b"); }
  },
};
const INSTR_ARM = { caixa: ["low", "low"], pratos: ["chest", "chest"], pandeiro: ["chest", "lift"] };
const foliao = (k) => {
  const o = { head: FOLIAO_HEAD, body: "opa" }, arm = INSTR_ARM[k], fr = (b) => ({ arm: arm[b], more: INSTR[k](b) });
  return [
    ...W4.map((legs, i) => person({ ...o, legs, ...fr(i % 2) })),
    person({ ...o, legs: "tuck", ...fr(0) }), person({ ...o, legs: [-2, 2], ...fr(0) }), person({ ...o, ...fr(0) }),
    person({ ...o, ...fr(0) }), person({ ...o, ...fr(1) }),
  ];
};
const FOLIOES = ["caixa", "pratos", "pandeiro"];

// Everyone else: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 reach, 8-9 carry
// (walking with it), 10 wave, 11 reach up.
const HEADS = {
  irmao: (P, H, y) => { H(5, 10, y(1), "N"); P(4, y(2), "N"); P(4, y(3), "N"); P(5, y(2), "N"); },
  homem: (P, H, y) => { H(5, 9, y(0), "E"); H(4, 11, y(1), "E"); P(4, y(2), "N"); P(4, y(3), "N"); },
  mulher: (P, H, y) => { H(5, 9, y(0), "N"); H(4, 10, y(1), "N"); for (let r = 2; r <= 5; r++) P(4, y(r), "N"); P(3, y(3), "N"); P(3, y(4), "N"); },
  forasteiro: (P, H, y) => { H(5, 10, y(0), "p"); H(3, 12, y(1), "p"); P(4, y(2), "N"); },
  forasteira: (P, H, y) => { H(5, 9, y(0), "P"); H(3, 11, y(1), "P"); for (let r = 2; r <= 6; r++) P(4, y(r), "p"); P(3, y(5), "p"); P(3, y(6), "p"); },
};
const PEOPLE = {
  irmao: { top: "J", low: "D" },
  homem: { top: "E", low: "D" },
  mulher: { top: "J", body: "skirt", skirt: "I", sleeve: "J" },
  forasteiro: { top: "e", low: "b", back: (P, H, V, y) => { for (let r = 8; r <= 13; r++) H(2, 3, y(r), "A"); P(3, y(7), "A"); } },
  forasteira: { top: "m", body: "skirt", skirt: "D", back: (P, H, V, y) => { for (let r = 9; r <= 12; r++) H(2, 3, y(r), "A"); } },
};
// what is carried: the member's basket of loaves, a guest's loaf under the arm
const BASKET = (P, H) => { H(12, 16, 9, "q"); P(13, 8, "B"); P(15, 8, "B"); H(12, 16, 10, "b"); H(12, 16, 11, "l"); H(13, 15, 12, "b"); };
const LOAF = (P, H) => { H(12, 14, 9, "q"); H(11, 15, 10, "B"); H(11, 15, 11, "B"); };
function people(kind) {
  const o = { head: HEADS[kind], ...PEOPLE[kind] }, thing = kind === "irmao" ? BASKET : LOAF;
  return sheet(o, "side", [{ arm: "reach" }, { arm: "carry", legs: [-1, 1], more: thing }, { arm: "carry", legs: [1, -1], more: thing }, { arm: "wave" }, { arm: "up" }]);
}
const PF = { stand: 6, reach: 7, carry: 8, wave: 10, up: 11 };
// The flag on its pole, carried by a member of the brotherhood: the red
// cloth hangs from the crossbar at the top, the white dove on it. He walks
// and stands upright with it (his hop from card to card is a walking step,
// and he has no slip frame: frames 4 and 5 are walking ones).
const FLAG_ON_POLE = (P, H, V) => {
  V(13, 0, 23, "R"); P(13, 0, "Y"); H(0, 13, 1, "R");
  for (let r = 2; r <= 9; r++) H(1, 12, r, r === 9 ? "f" : "F");
  for (let x = 1; x <= 12; x += 2) P(x, 10, "F");
};
const BEARER = (() => {
  const o = { head: HEADS.irmao, top: "J", low: "D", h: 34, stand: "low", more: FLAG_ON_POLE }, f = sheet(o, "low");
  f[4] = f[0]; f[5] = f[2];
  return f.map((rows) => stamp(rows, DOVE, 2, 3));
})();
// The young cattle, 26 × 16, facing right: paper flowers and ribbons on the
// horns. 0-3 walk, 4 and 5 (the hop and the slip in other sheets) walking
// steps too, 6 stand, 7 the head lowered: they only walk and stand.
function calf(legs, low) {
  const g = grid(26, 16), [P, H, V] = pen(g), dy = low ? 2 : 0;
  for (let r = 5; r <= 10; r++) H(4, 18, r, r === 10 ? "x" : "X");
  H(5, 17, 4, "X"); H(9, 12, 6, "W"); H(8, 13, 7, "W"); H(10, 11, 8, "W"); // a white patch
  V(3, 5, 9, "X"); P(2, 10, "k"); P(3, 10, "k");
  const [a, b] = legs;
  for (const [x, s] of [[5, a], [8, b], [14, b], [17, a]]) { V(x + s, 11, 13, "X"); P(x + s, 14, "k"); }
  // the head: forward and a little up, lowered on frame 7
  for (let r = 3; r <= 8; r++) H(18, 22, r + dy, "X");
  H(22, 24, 6 + dy, "z"); H(22, 24, 7 + dy, "z"); P(24, 5 + dy, "z"); P(23, 8 + dy, "z");
  P(21, 4 + dy, "k"); P(17, 3 + dy, "X"); P(16, 3 + dy, "x");
  P(19, 2 + dy, "h"); P(22, 2 + dy, "h");
  // paper flowers between the horns, a ribbon hanging behind them
  P(19, 1 + dy, "P"); P(20, 0 + dy, "p"); P(21, 1 + dy, "m"); P(22, 0 + dy, "P"); P(20, 1 + dy, "M");
  P(18, 2 + dy, "p"); P(17, 4 + dy, "p"); P(17, 5 + dy, "m");
  return out(g);
}
const CALF = [...W4.map((l) => calf(l)), calf(W4[0]), calf(W4[2]), calf([0, 0]), calf([0, 0], 1)];

// The império (36 × 42): a gable with a bright roof and the dove's panel, a
// blue-and-white front, a door up three steps on its plinth. Frames: state
// (0 shut and bare, 1 the flag hanging from the window, 2 flowers about the
// door, 3 the door open) + 4 when lit.
function imperio(f) {
  const s = f % 4, lit = f >= 4, g = grid(36, 42), [P, H, V] = pen(g);
  for (let r = 0; r <= 13; r++) {
    const half = Math.round(r * 1.3), a = 17 - half, b = 18 + half;
    H(a, b, r, "W"); P(a, r, "Y"); P(b, r, "Y");
    if (r) { P(a + 1, r, "Y"); P(b - 1, r, "Y"); } else H(a, b, r, "Y");
    if (r > 2) { P(a + 2, r, "Z"); P(b - 2, r, "Z"); }
  }
  H(0, 35, 14, "Y"); H(1, 34, 15, "Z"); H(3, 32, 16, "U");
  // the gable's panel (the white dove goes on it, below)
  for (let r = 5; r <= 12; r++) { const half = Math.round(r * 1.3); H(Math.max(11, 19 - half), Math.min(24, 16 + half), r, "U"); }
  // the front
  for (let r = 17; r <= 35; r++) { H(3, 32, r, "W"); P(33, r, "H"); }
  for (let r = 17; r <= 35; r++) { H(3, 4, r, "U"); H(31, 32, r, "U"); }
  H(3, 32, 34, "U"); H(3, 32, 35, "U");
  for (const wx of [7, 24]) {
    H(wx, wx + 5, 20, "U"); H(wx, wx + 5, 26, "U"); V(wx, 20, 26, "U"); V(wx + 5, 20, 26, "U");
    for (let r = 21; r <= 25; r++) H(wx + 1, wx + 4, r, lit ? "j" : "V");
    if (!lit) { P(wx + 1, 21, "W"); P(wx + 2, 22, "W"); }
  }
  // the door (an arch), shut or open
  H(14, 21, 19, "U"); V(13, 20, 33, "U"); V(22, 20, 33, "U");
  for (let r = 20; r <= 33; r++) H(14, 21, r, s === 3 ? (lit ? "L" : "K") : "V");
  P(14, 20, "U"); P(21, 20, "U");
  // shut: two plain upright panels, one on each leaf, and the two handles
  // between them (no bar across the door)
  if (s < 3) { for (const x of [15, 19]) for (let r = 22; r <= 31; r++) H(x, x + 1, r, "U"); P(17, 27, "Y"); P(18, 27, "Y"); }
  else {
    // the leaves folded back on an open doorway
    V(14, 20, 33, "V"); V(21, 20, 33, "V"); H(15, 20, 33, lit ? "q" : "T");
  }
  // the plinth and the three steps
  for (let r = 36; r <= 41; r++) { H(3, 32, r, "H"); P(33, r, "T"); }
  for (const [a, b, r] of [[13, 22, 36], [11, 24, 38], [9, 26, 40]]) { H(a, b, r, "t"); H(a, b, r + 1, "T"); }
  if (s >= 2) {
    // paper flowers and greenery about the door
    const fl = "PpmP";
    for (let r = 20, i = 0; r <= 33; r += 2, i++) { P(12, r, fl[i % 4]); P(23, r, fl[(i + 2) % 4]); P(12, r + 1, "e"); P(23, r + 1, "e"); }
    for (let x = 14, i = 0; x <= 21; x += 2, i++) { P(x, 18, fl[(i + 1) % 4]); P(x + 1, 18, "e"); }
  }
  if (s >= 1) {
    // the flag with the dove, hung out of the right window from a short
    // pole over its sill, the wall's blue base left showing under it
    H(21, 34, 25, "R");
    for (let r = 26; r <= 33; r++) H(22, 33, r, r === 33 ? "f" : "F");
    V(33, 26, 33, "f");
  }
  const rows = stamp(out(g), DOVE, 13, 6);
  return s >= 1 ? stamp(rows, DOVE, 23, 27) : rows;
}
const IMPERIO = [0, 1, 2, 3, 4, 5, 6, 7].map(imperio);

// The long table (64 × 12): a white cloth on trestles. What is on it is
// drawn per place: a round loaf and a bowl of soup with its sprig of mint.
function mesa() {
  const g = grid(64, 12), [P, H, V] = pen(g);
  for (let r = 0; r <= 3; r++) H(0, 63, r, r === 3 ? "i" : "G");
  for (let x = 1; x < 63; x += 3) P(x, 4, "i");
  for (const x of [3, 31, 59]) { V(x, 4, 11, "R"); V(x + 1, 5, 11, "R"); }
  H(4, 59, 8, "R");
  return out(g);
}
const MESA = [mesa()];
// An awning over the table in rain, storm and snow (66 × 21): striped
// canvas on two poles; 1 with snow on it.
function toldo(snow) {
  const g = grid(66, 21), [P, H, V] = pen(g);
  for (let r = 0; r <= 3; r++) for (let x = 0; x <= 65; x++) P(x, r, Math.floor(x / 4) % 2 ? "G" : "F");
  for (let x = 0; x <= 65; x++) if (x % 4 < 2) P(x, 4, Math.floor(x / 4) % 2 ? "G" : "F");
  if (snow) H(0, 65, 0, "n");
  V(1, 4, 20, "R"); V(64, 4, 20, "R");
  return out(g);
}
const TOLDO = [toldo(false), toldo(true)];
const THINGS = {
  pao: [[".qqB.", "qBBBB", "BBBBB"]],
  // a bowl: 0 full, the mint on top; 1 emptied
  tigela: [["..M..", "SSSSS", "GGGGG", ".GiG."], [".....", "iiiii", "GGGGG", ".GiG."]],
  // a note of the music, in the cymbals' gold (it reads on light and dark cards)
  nota: [["..Z", "..Z", "ZZZ", "ZZ."]],
};
// The house door of the lead-up evenings: the host holds a basket of round loaves.
const CASA = [0, 1, 2, 3, 4].map((f) => houseFront(f, { more: (g, k) => {
  const [x0, y0] = k === 2 ? [10, 11] : [4, 11];
  hl(g, x0, x0 + 1, y0, "O"); hl(g, x0 + 2, x0 + 2, y0, "P");
} }));

const art = (frames, o) => ({ frames, pal: ES_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const FOL = Object.fromEntries(FOLIOES.map((k) => [k, foliao(k)]));
const PPL = Object.fromEntries(Object.keys(PEOPLE).map((k) => [k, people(k)]));
const GUESTS = ["homem", "mulher", "forasteiro", "forasteira"];
const ART = {
  ...Object.fromEntries(FOLIOES.map((k) => [k, art(FOL[k])])),
  ...Object.fromEntries(FOLIOES.map((k) => [k + "Snow", over(snowTop(FOL[k], { rel: true }))])),
  ...Object.fromEntries(Object.keys(PPL).map((k) => [k, art(PPL[k])])),
  ...Object.fromEntries(Object.keys(PPL).map((k) => [k + "Snow", over(snowTop(PPL[k], { rel: true }))])),
  // seated at the table: the head and shoulders of the standing figure
  ...Object.fromEntries(GUESTS.map((k) => [k + "Sentado", art([PPL[k][PF.stand].slice(0, 13)])])),
  bandeira: art(BEARER), bandeiraSnow: over(snowTop(BEARER, { rel: true, skip: "RFfnY" })),
  bezerro: art(CALF), bezerroSnow: over(snowTop(CALF, { rel: true, skip: "PpmMh" })),
  // snow along the roof's two slopes and its eaves
  imperio: art(IMPERIO), imperioSnow: over(snowTop(IMPERIO, { maxRow: 15, thick: 2 })), mesa: art(MESA), toldo: art(TOLDO),
  casa: art(CASA, { pal: CASA_PAL }), casaLit: art(CASA, { pal: CASA_LIT }),
  ...Object.fromEntries(Object.entries(THINGS).map(([k, f]) => [k, art(f)])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene per time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening), per day: Friday, Saturday, Sunday, Monday.
const SCENE_OF = {
  lead: [["bandeira", "bandeira", "gado", "gado", "sovadas", "sovadas"], ["flores", "flores", "gado", "gado", "sovadas", "sovadas"]],
  day: [["porta", "porta", "cortejo", "mesa", "despedida", "noite"], ["porta", "porta", "cortejo", "segunda", "despedida", "noite"]],
};
const rowOf = (ctx) => (ctx.part === "lead" ? (ctx.daysToDay === 1 ? 1 : 0) : ctx.part === "day" ? Math.min(1, Math.max(0, ctx.dayIndex || 0)) : 1);
const sceneOf = (ctx) => SCENE_OF[ctx.part === "lead" ? "lead" : "day"][rowOf(ctx)][cell(ctx)];
// the império's state when the scene opens, and after it
const IMP_TO = { bandeira: 1, flores: 2, porta: 3 };
const impAt = (scene, row, lead) => (scene === "bandeira" ? 0 : scene === "flores" ? 1 : lead ? 1 + row : scene === "porta" ? 2 : 3);
// The places at the table (their centres on the table, art px) and who sits
// there when the scene opens; who comes to sit; what is on the table (per
// place: 0 nothing, 1 a loaf, 2 a loaf and a full bowl, 3 a loaf and an
// emptied bowl, 4 an emptied bowl).
const SEATS = [12, 32, 52];
// The table is bare until the afternoon lays it; the evening finds a loaf
// at each place. Monday's dusk sends home the strangers of its second sitting.
function tableOf(scene, wild, row = 0) {
  const two = (list) => (wild ? [list[0], null, list[2]] : list), none = [null, null, null];
  const empty = (list) => list.map((k) => (k ? 4 : 0));
  if (scene === "mesa") return { seated: none, come: two(["homem", "mulher", "forasteiro"]), set: [0, 0, 0] };
  if (scene === "segunda") return { seated: ["homem", "mulher", null], come: wild ? ["forasteira", null, null] : ["forasteira", null, "forasteiro"], set: [4, 4, 0] };
  if (scene === "despedida") {
    const seated = row ? (wild ? ["forasteira", null, null] : ["forasteira", null, "forasteiro"]) : two(["homem", "mulher", "forasteiro"]);
    return { seated, come: none, set: empty(seated) };
  }
  return { seated: none, come: none, set: scene === "noite" ? [1, 1, 1] : [0, 0, 0] };
}
// On ice one folião slips, once: the one with the cymbals, never the flag's
// bearer, never a calf; and nobody on the procession whose head the flag is
// carried at, nor on the card of the império (where the flag hangs). (m: a
// member { kind }, g: the leg it walks, k: the império's leg.)
const slipWho = (P, k) => (P.slip && !P.flag ? (m, g) => m.kind === "pratos" && g !== k : null);
const MAIN = { bandeira: "imp", flores: "imp", porta: "imp", gado: "imp", cortejo: "imp", noite: "imp", mesa: "mesa", segunda: "mesa", despedida: "mesa", sovadas: "casa" };
function plan(ctx) {
  const f = ctx.family, b = ctx.band, scene = sceneOf(ctx), row = rowOf(ctx), lead = ctx.part === "lead", wild = WILD(f);
  const lit = lampsLit(ctx), state = impAt(scene, row, lead), to = IMP_TO[scene] != null ? IMP_TO[scene] : state;
  return {
    scene, row, lead, wild, lit, main: MAIN[scene],
    imp: state + (lit ? 4 : 0), impTo: to + (lit ? 4 : 0),
    // beside the império on a wide card: the house door in the lead-up evenings, else (Sunday and Monday) the table
    beside: lead ? (scene === "sovadas" ? "casa" : null) : "mesa",
    table: tableOf(scene, wild, row),
    awning: f === "rain" || f === "storm" || f === "snow", snow: f === "snow",
    steam: f === "snow" || b === "freezing" || b === "cold",
    flag: scene === "cortejo", cattle: scene === "gado" ? (wild ? 1 : 2) : 0,
    loaves: wild ? 1 : 2, slip: !!LOOKS.of(ctx).slip,
  };
}

// ---- the card: the império on its left, the table (or the house door) on its right
const BOTH = 260, ONE = 160, ROOM = 96;
// (a card the people can walk to first; else, with none, one for the decorations alone)
function feastCard(run, st) {
  const o = { room: ROOM, own: ownCard(run) };
  for (const cards of [DECOR.forPass(run.owner), DECOR.forDecor(run.owner)]) for (const need of [BOTH, ONE]) {
    const c = pickCard(cards, need, { ...o, avoid: st.last ? [st.last] : [] }) || pickCard(cards, need, o);
    if (c) return c;
  }
  return null;
}
const deco = (run, spec, el) => run.decorate({ zone: "centre-top", inset: 4, sink: 2, pick: onCardEl(el), grow: fadeIn, leave: fadeOut, ...spec });
// the table's box: the awning's room above, the seated guests, the table, what is on it
const TY = 42, TBW = 136;
const seatX = (i) => 2 + (SEATS[i] + 1) * 2;
function drawTable(S, D) {
  let html = D.awning ? frameHtml(S.toldo, D.snow ? 1 : 0, 0, 0) : "";
  D.seats.forEach((k, i) => { if (k) html += frameHtml(S[k + "Sentado"], 0, seatX(i) - S[k + "Sentado"].w / 2, TY - 24); });
  html += frameHtml(S.mesa, 0, 2, TY);
  D.set.forEach((v, i) => {
    const x = seatX(i);
    if (v >= 1 && v <= 3) html += frameHtml(S.pao, 0, x - 18, TY + 4 - S.pao.h);
    if (v >= 2) html += frameHtml(S.tigela, v === 2 ? 0 : 1, x - 7, TY + 4 - S.tigela.h);
  });
  return html;
}
// dir: the way the people walk across the card; the império stands at its far
// end, the table or the house door at its near end (on a narrow card the
// scene's own thing alone, the império still towards the far end)
function setFeast(run, S, P, card, dir) {
  const far = (a) => (dir > 0 ? a : 1 - a);
  const wide = card.width >= BOTH, h = {}, I = S.imperio;
  if (wide || P.main === "imp") {
    h.imp = deco(run, { id: "imperio", at: far(wide ? 0.8 : 0.66), w: I.w, h: I.h, data: { f: P.imp },
      draw: (box) => {
        const lit = box.data.f >= 4, glow = lit ? steadyGlowHtml(56, I.w / 2, 60, { opacity: box.data.f === 7 ? 0.6 : 0.4 }) : "";
        box.el.innerHTML = glow + frameHtml(I, box.data.f, 0, 0) + (P.snow ? frameHtml(S.imperioSnow, box.data.f, 0, 0) : "");
      } }, card.el);
  }
  const other = wide ? P.beside : null;
  if (P.main === "mesa" || other === "mesa") {
    const T = P.table;
    h.mesa = deco(run, { id: "mesa", at: wide ? far(0.34) : 0.5, w: TBW, h: TY + S.mesa.h,
      data: { seats: T.seated.slice(), set: T.set.slice(), awning: P.awning, snow: P.snow },
      draw: (box) => { box.el.innerHTML = drawTable(S, box.data); } }, card.el);
  }
  if (P.main === "casa" || other === "casa") {
    const sp = P.lit ? S.casaLit : S.casa;
    h.casa = deco(run, { id: "casa", at: wide ? far(0.28) : 0.5, w: sp.w, h: sp.h, data: { f: 0 }, draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); } }, card.el);
  }
  return h;
}
const cxOf = (d) => { const b = firstBox(d); return b && b.x + b.w / 2; };
const tablePt = (d, i, up = 0) => { const b = firstBox(d); return b && { x: b.x + seatX(i), y: b.y + TY + 2 - up }; };

// ---- the people
function dressOf(X, kind, o = {}) {
  const { run, S, look } = X;
  return (el) => LOOKS.dress(run, el, look, { umbrella: o.umbrella === false ? null : o.umbrella || [-4, -12], strips: { snow: S[kind + "Snow"] }, glow: o.glow || 60, sweat: o.sweat, mouth: o.mouth || [9, 9] });
}
// data-sf-actor: each actor is named by its kind; the member's name is
// written out, as the live self-test's actor (selftest.actor) must be
const WHO = { irmao: { name: "irmao" } };
function actor(X, kind, o = {}) {
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  return X.C.actor(X.S[kind], (WHO[kind] || { name: kind }).name, { speed: (o.speed || 56) * k, cycle: 480 / k, dress: dressOf(X, kind, o) });
}
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
// a few steps back the way they came, a hop down, faded (Santo Amaro's leave)
async function leave(X, a, dir) {
  const { C, L } = X, x = onLeg(L, a.x + dir * 26);
  if (Math.abs(x - a.x) > 4 && !(await C.walk(a, L, x))) return false;
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + dir * 22, a.y + 30), opacity: 0 }], 520, "ease-in");
}
// a note rising from a folião's instrument (a small picture; no sound)
const note = (X, a) => { const p = onActor(a, [30, 8]); if (p && shown(a.el)) rise(X.run, X.run.stage, X.S.nota, p.x, p.y, { clear: true, up: 22, ms: 1600 }); };
// the foliões play where they stand: the two beats in turn, notes rising
async function playing(X, list, ms) {
  const { C, run } = X, fol = list.filter((m) => FOLIOES.includes(m.kind));
  for (let t = 0; t < ms; t += 700) C.wait(t).then((ok) => ok && fol.length && note(X, fol[(t / 700) % fol.length | 0].a));
  list.filter((m) => m.kind === "bezerro").forEach((m, i) => C.wait(600 + i * 900).then((ok) => ok && C.hold([[m.a, 7]], 900).then((v) => v && C.pose(m.a, 6))));
  return $(C.hold(fol.map((m, i) => [m.a, i % 2 ? [8, 7] : [7, 8]]), ms, 300));
}

// ---- routes
// to the feast card: the legs up to it (its leg stretched across the card), or one leg on it
function routeTo(run, el, side, whole) {
  const cards = DECOR.forPass(run.owner), card = cards.find((c) => c.el === el);
  if (!card) return null;
  const legs = routeVia(run, { cards, side, want: new Set([el]), max: whole ? 4 : 3, room: 60 }), k = legOnCard(legs, el);
  if (k < 0) return { legs: [cardLeg(card, side, 12)], k: 0 };
  return { legs: whole ? legs : legs.slice(0, k + 1), k };
}
async function atFeast(X0, act) {
  const { run, side, P, r, look } = X0, k0 = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs: r.legs, stand: 6, speed: 56 * k0, cycle: 480 / k0 }, async (C, legs) => {
    // d: the way they walk; first / last: the table's near and far places
    // that way (the places are numbered from the left)
    const L = legs[r.k], d = legDir(L), first = d > 0 ? 0 : 2, last = 2 - first;
    // (the member who brings the flag on Friday never slips)
    const X = { ...X0, C, legs, k: r.k, L, d, first, last, near: [first, 1, last], slip: P.slip && P.scene !== "bandeira" };
    if (!X.whole) stretchLeg(L, L.x0 - d * 200, L.x1 + d * 200, 8);
    await act(X);
  });
}
// (one route member per actor, so a second walk goes on from where it is)
const walkIn = (X, a, x) => walkRoute(X.C, X.legs, a.m || (a.m = { a }), X.k, x, { slip: (m, g) => g < X.k && X.slip && !(X.slip = false) });
// someone already at the table or the door fades in where they stand
async function appear(X, a, x, d, ms = 800) {
  const { C, L } = X;
  C.place(a, x, L.y, d); C.pose(a, 6, d);
  return $(C.move(a.el, [{ ...C.at(a, x, L.y), opacity: 0 }, { ...C.at(a, x, L.y), opacity: 1 }], ms));
}

// The band: the flag at the head on Sunday and Monday mornings, the three
// foliões, and in the lead-up the young cattle walking behind.
function band(X) {
  const { P } = X, list = [];
  if (P.flag) list.push({ kind: "bandeira", a: actor(X, "bandeira", { umbrella: false }) });
  for (const k of FOLIOES) list.push({ kind: k, a: actor(X, k, { umbrella: [-5, -12], mouth: [9, 9] }) });
  for (let i = 0; i < P.cattle; i++) list.push({ kind: "bezerro", a: actor(X, "bezerro", { umbrella: false, sweat: false, mouth: [12, 12], glow: 50, speed: 50 }) });
  return list;
}
// The band walks in file, each a little under its own width behind the one
// before (the cattle are longer). Its leader stops on leg L at the império
// (centre cx, half its width hw): just before the house when the leg
// reaches that far back, else far enough past it that the whole file
// stands clear of it.
function fileOf(M) {
  let acc = 0;
  return M.map((m, i) => (acc += i ? Math.round(((M[i - 1].a.w + m.a.w) / 2) * 0.8) : 0));
}
function stopAt(L, cx, hw, M, back) {
  const d = legDir(L), before = cx - d * (hw + M[0].a.w / 2 + 4);
  return (before - L.x0) * d >= 0 ? before : onLeg(L, cx + d * (hw + M[M.length - 1].a.w / 2 + 4 + back[back.length - 1]));
}
// The band's walk over the cards (or along the bottom of the screen), with
// a stop at the império to play when it is on the route.
function procession(X0, legs, k) {
  const { run, side, look, h } = X0, kk = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs, stand: 6, speed: 50 * kk, cycle: 520 / kk }, async (C, legs) => {
    const X = { ...X0, C, legs }, M = band(X), cx = h && h.imp ? cxOf(h.imp) : null, ms = look.hurry ? 2200 : 4200;
    const back = fileOf(M), hw = X.S.imperio.w / 2;
    const stops = legs && k >= 0 && cx != null ? [{ leg: k, x: stopAt(legs[k], cx, hw, M, back), action: () => playing(X, M, ms) }]
      : [{ leg: 0, x: legs ? (legs[0].x0 + legs[0].x1) / 2 : innerWidth / 2, action: () => playing(X, M, ms) }];
    // at the stop everyone turns to the império
    const arrive = (m) => C.pose(m.a, 6, cx != null && legs ? Math.sign(cx - m.a.x) || 1 : m.a.d);
    const spot = (st, m, i) => trailSpot(legs || [edgeLeg(side)], st.leg, st.x, back[i]), lag = (i) => (back[i] / M[0].a.speed) * 1000;
    return groupPass(C, legs, M, { side, stops, stand: 6, arrive, spot, lag, slip: slipWho(X.P, k) && { who: slipWho(X.P, k), min: 90, frame: 5 } });
  });
}

// ---- the scenes
// The member at the império: the flag hung from its window, the flowers
// about its door, the door opened.
const atImperio = (X0) => atFeast(X0, async (X) => {
  const { C, h, P, run, d } = X, cx = cxOf(h.imp);
  if (cx == null) return;
  const m = actor(X, "irmao"), win = P.scene === "bandeira", at = onLeg(X.L, cx + (win ? 18 : 0) - d * 16);
  await $(walkIn(X, m, at));
  await hold(X, m, win ? PF.up : PF.reach, 900, d);
  await fadeFrame(run, h.imp, P.impTo, 1100);
  await hold(X, m, PF.stand, 900, d);
  nod(run, m);
  await $(C.wait(600));
  await $(C.walk(m, X.L, onLeg(X.L, at - d * 20)));
  await hold(X, m, PF.stand, 1800, d);
  return $(leave(X, m, -d));
});
// Guests walk to their places and sit (the figure fades into the seated one behind the table).
async function sit(X, a, i, kind) {
  const { C, h, d } = X, p = tablePt(h.mesa, i);
  if (!p) return false;
  await $(walkIn(X, a, onLeg(X.L, p.x)));
  C.pose(a, 6, d);
  await $(C.wait(300));
  want(X, "seats", i, kind, 500);
  return $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y - 4), opacity: 0 }], 500));
}
// a seated guest rises: the standing figure fades in in front of the place
async function rise1(X, i) {
  const { h, d } = X, kind = seatOf(X, i), p = tablePt(h.mesa, i);
  if (!kind || !p) return null;
  const a = actor(X, kind);
  want(X, "seats", i, null, 500);
  await appear(X, a, onLeg(X.L, p.x), d, 500);
  return a;
}
// The table's places and what is on them change by cross-fades that may
// queue: each change is made on the state wanted, and the whole of it is handed on.
function want(X, k, i, v, ms) {
  const d = X.h.mesa, w = d.want || (d.want = { seats: d.data.seats.slice(), set: d.data.set.slice() });
  w[k][i] = v;
  return fadeFrame(X.run, d, w[k].slice(), ms, k);
}
const setAt = (X, i, v, ms = 400) => want(X, "set", i, v, ms);
const seatOf = (X, i) => (X.h.mesa.want || X.h.mesa.data).seats[i];
// the member walks along the table, setting a loaf and a bowl at each place
async function lay(X, m, places) {
  const { C, d } = X;
  m.a.carry = PF.carry;
  for (const i of places) {
    const p = tablePt(X.h.mesa, i);
    if (!p) return false;
    await $(walkIn(X, m.a, onLeg(X.L, p.x - d * 14)));
    await hold(X, m.a, PF.reach, 450, d);
    await setAt(X, i, 1);
    await hold(X, m.a, PF.reach, 450, d);
    await setAt(X, i, 2);
    if (X.P.steam) steam(X, i);
  }
  m.a.carry = null;
  return true;
}
const steam = (X, i) => { const p = tablePt(X.h.mesa, i, 6); if (p) puff(X.run, p.x + 2, p.y, { n: 4, spread: 4, colour: "#f4f6f8", dy: -10, ms: 1300 }); };
// the bowls emptied one by one while the guests sit
async function eat(X, places) {
  for (const i of places) {
    if (X.P.steam) steam(X, i);
    await $(X.C.wait(900));
    await setAt(X, i, 3, 600);
  }
  return true;
}
// the member at the table works without an umbrella (an awning stands over it in the wet)
const TABLE = { umbrella: false };
const SCENES = {
  bandeira: atImperio, flores: atImperio, porta: atImperio,
  // the walk: the foliões over the cards, the young cattle behind; Sunday
  // and Monday mornings the flag at the head; the evening's last tune
  gado: (X0) => procession(X0, X0.r.legs, X0.r.k),
  cortejo: (X0) => procession(X0, X0.r.legs, X0.r.k),
  noite: (X0) => procession(X0, X0.r.legs, X0.r.k),
  // Sunday afternoon: the table laid, and whoever comes sits down
  mesa: (X0) => atFeast(X0, async (X) => {
    const { C, h, P, d } = X;
    if (!firstBox(h.mesa)) return;
    const m = { a: actor(X, "irmao", TABLE) }, come = P.table.come.map((k, i) => k && { k, i }).filter(Boolean);
    // laid from the near place to the far one; he then waits past the far end
    await $(lay(X, m, X.near));
    await hold(X, m.a, PF.wave, 900, -d);
    const guests = come.map((g, j) => C.wait(j * 1300).then((ok) => ok && sit(X, actor(X, g.k), g.i, g.k)));
    await $(C.walk(m.a, X.L, onLeg(X.L, tablePt(h.mesa, X.last).x + d * 26)));
    C.pose(m.a, 6, -d);
    await $(Promise.all(guests));
    await eat(X, come.map((g) => g.i));
    await hold(X, m.a, PF.stand, 1200, -d);
    nod(X.run, m.a);
    await $(C.wait(800));
    return $(leave(X, m.a, d));
  }),
  // Monday afternoon: the table cleared and laid again; strangers sit down
  segunda: (X0) => atFeast(X0, async (X) => {
    const { C, h, P, d } = X;
    if (!firstBox(h.mesa)) return;
    const m = { a: actor(X, "irmao", TABLE) };
    // the member comes to the table's near end; the first guests rise and go
    await $(walkIn(X, m.a, onLeg(X.L, tablePt(h.mesa, X.first).x - d * 34)));
    await hold(X, m.a, PF.wave, 900, d);
    const up = await Promise.all([0, 1].map((i) => C.wait(i * 500).then((ok) => ok && rise1(X, i))));
    await $(Promise.all(up.map((a, j) => a && C.wait(400 + j * 500).then((ok) => ok && leave(X, a, -d)))));
    // cleared from the near place to the far one, laid again on the way back
    m.a.carry = PF.carry;
    for (const i of X.near) {
      const p = tablePt(h.mesa, i);
      await $(walkIn(X, m.a, onLeg(X.L, p.x - d * 14)));
      await hold(X, m.a, PF.reach, 500, d);
      await setAt(X, i, 0);
    }
    await $(lay(X, m, X.near.slice().reverse()));
    const come = P.table.come.map((k, i) => k && { k, i }).filter(Boolean);
    await $(C.walk(m.a, X.L, onLeg(X.L, tablePt(h.mesa, X.first).x - d * 30)));
    C.pose(m.a, 6, d);
    await $(Promise.all(come.map((g, j) => C.wait(j * 1300).then((ok) => ok && sit(X, actor(X, g.k), g.i, g.k)))));
    await eat(X, come.map((g) => g.i));
    await hold(X, m.a, PF.wave, 1000, d);
    return $(leave(X, m.a, -d));
  }),
  // dusk: each guest rises, is handed a loaf, and goes off with it
  despedida: (X0) => atFeast(X0, async (X) => {
    const { C, h, S, d, run } = X;
    if (!firstBox(h.mesa)) return;
    const m = actor(X, "irmao", TABLE);
    m.carry = PF.carry;
    // he stands past the far end; the guests rise from the far place to the near one
    const end = onLeg(X.L, tablePt(h.mesa, X.last).x + d * 30);
    await $(walkIn(X, m, end));
    C.pose(m, PF.carry, -d);
    for (const i of X.near.slice().reverse()) {
      if (!seatOf(X, i)) continue;
      const a = await rise1(X, i);
      if (!a) return;
      C.pose(a, 6, d);
      await hold(X, m, PF.reach, 400, -d);
      await $(C.toss(S.pao, 0, onActor(m, [28, 20]), onActor(a, [28, 22]), 14, 600));
      a.carry = PF.carry;
      C.pose(a, PF.carry, d);
      await $(C.wait(300));
      C.pose(m, PF.carry, -d);
      C.wait(200).then((ok) => ok && leave(X, a, -d));
      await $(C.wait(900));
    }
    await hold(X, m, PF.stand, 900, -d);
    nod(run, m);
    await $(C.wait(700));
    return $(leave(X, m, d));
  }),
  // the lead-up evenings: at a house door, the host hands each neighbour a round sweet loaf
  sovadas: (X0) => atFeast(X0, async (X) => {
    const { C, h, S, P, run } = X, cx = cxOf(h.casa), b = firstBox(h.casa);
    if (cx == null) return;
    const kinds = P.loaves > 1 ? ["mulher", "homem"] : ["mulher"];
    const M = kinds.map((k) => ({ k, a: actor(X, k) }));
    await $(Promise.all(M.map((g, j) => C.wait(j * 900).then((ok) => ok && walkIn(X, g.a, onLeg(X.L, cx - 26 - j * 30)).then((v) => v && C.pose(g.a, 6, 1))))));
    const frame = (f) => setDecor(h.casa, "f", f);
    const ok = await doorStop(C, frame, {
      at: { ajar: 300 }, hold: () => C.wait(900), gifts: M.length, gap: 300,
      give: async (C2, i) => {
        const g = M[i], from = { x: b.x + 12, y: b.y + 24 };
        await $(C.toss(S.pao, 0, from, onActor(g.a, [28, 22]), 12, 600));
        g.a.carry = PF.carry;
        C.pose(g.a, PF.carry, 1);
        return true;
      },
      after: () => C.wait(900),
    });
    if (!ok) return;
    nod(run, M[0].a);
    await $(C.wait(500));
    return $(Promise.all(M.map((g, j) => C.wait(j * 400).then((v) => v && leave(X, g.a, -1)))));
  }),
};

// With no card: the band's scenes parade along the bottom of the screen;
// in the others the member walks across it with his basket of loaves.
const BAND = ["gado", "cortejo", "noite"];
function stroll(X0) {
  const { run, side, look } = X0, k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs: null, stand: 6, speed: 56 * k, cycle: 480 / k }, async (C) => {
    const L = edgeLeg(side), a = actor({ ...X0, C }, "irmao");
    a.carry = PF.carry;
    C.place(a, L.x0, L.y, side);
    a.el.style.opacity = "";
    await $(C.walk(a, L, L.x1));
  });
}

// ---- one sequence: one card
async function show(run, ctx) {
  const S = sprites(), st = run.es || (run.es = { seq: 0, last: null });
  const seq = st.seq++, P = plan(ctx), side = seq % 2 ? -1 : 1, look = LOOKS.of(ctx), X0 = { run, S, ctx, P, st, side, look };
  if (!(await run.settle(1500))) return;
  const card = feastCard(run, st);
  if (!card) { await (BAND.includes(P.scene) ? procession(X0, null, -1) : stroll(X0)); return run.sleep(1200); }
  st.last = card.el;
  const whole = BAND.includes(P.scene), r = routeTo(run, card.el, side, whole);
  const h = setFeast(run, S, P, card, r ? legDir(r.legs[r.k]) : side);
  try {
    await (r ? SCENES[P.scene]({ ...X0, card, h, r, whole }) : procession({ ...X0, h }, null, -1));
    await run.sleep(1200);
  } finally {
    for (const d of Object.values(h)) if (d && !d.dead) DECOR.retire(d);
  }
}

defineSeason({
  id: "espirito-santo-pt",
  name: "Espírito Santo",
  aka: ["Festas do Espírito Santo", "Festas do Divino Espírito Santo"],
  since: "0.3.0",
  cultures: ["portugal"],
  date: DATE.westernEaster(49, 2),
  region: "Açores",
  // Friday and Saturday before: the cattle walked, the loaves handed out; nothing after Monday
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the member of the brotherhood", select: '[data-sf-actor="irmao"]' },
    decor: { name: "the long table", id: "mesa", min: 1 },
  },
  internals: {
    ART, sprites, FOL, PPL, BEARER, CALF, IMPERIO, MESA, TOLDO, THINGS, CASA, DOVE, PF, SEATS, GUESTS, FOLIOES,
    SCENE_OF, SCENES, IMP_TO, MAIN, sceneOf, plan, tableOf, slipWho, rowOf, BOTH, ONE,
  },
});
} // end of the show's own code
}
