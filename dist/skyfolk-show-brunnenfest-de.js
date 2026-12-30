// Skyfolk 0.3.5, show file "brunnenfest-de": built from src/seasons/brunnenfest-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "brunnenfest-de";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blankFirst, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, frameHtml, grid, keepChoice, lazyArt, line, nod, onActor, out, pen, puff, px, rise, safe, snowTop, steadyGlowHtml, sway, upperCards, windOf } = K;
{ // the show's own code
// brunnenfest-de: Wunsiedler Brunnenfest, the Saturday before St John's Day and the Sunday (a stone fountain is bound with green, tied with flowers, crowned with a wreath and lit with small steady lamps; at nightfall a singer, a guitarist and an accordionist play at one fountain and walk on to the next; on Sunday the dressed fountain is snuffed, watered and visited)
//
// Neighbours of Wunsiedel dress their town's fountains and musicians walk from
// one to the next with a serenade. The green, flowers, wreath and lamps in
// this order, their hours, who sings and plays, all of Sunday and everything
// the weather changes are the show's own. The lamps glow steadily: nothing
// flickers. No design is copied from a real fountain.

// ---- art
const BF_PAL = {
  ...PAL,
  Z: "#c6cacd", z: "#8d949a", i: "#3f444a", G: "#3f8a44", F: "#2c6433", m: "#d9609a", V: "#e8f4ff",
  1: "#ffd23a", 2: "#fff3b0", 3: "#9a7848", 4: "#6e5330", 8: "#2f86d0", W: "#f2efe6", B: "#8b5a2e", T: "#6b4423", C: "#a8763f", A: "#8f2f3a", q: "#4b4f57",
};
// The fountain: 32 x 36 cells, its centre between columns 15 and 16, the floor under row 35.
// Rim at hip height (row 29), pillar cap at row 7: a head above a person.
function fountainRows() {
  const g = grid(32, 36), [P, H, V] = pen(g);
  for (let y = 9; y <= 28; y++) { H(13, 18, y, "Z"); P(18, y, "z"); P(17, y, y % 5 === 0 ? "z" : "Z"); }
  H(11, 20, 7, "Z"); H(12, 19, 8, "z");
  H(19, 21, 17, "i"); P(21, 18, "i"); // the spout
  H(2, 12, 28, "g"); H(19, 29, 28, "g"); // water standing in the basin
  H(0, 31, 29, "Z"); H(1, 30, 30, "z");
  for (let y = 31; y <= 34; y++) { H(2, 29, y, "Z"); for (let x = 6 + (y % 2) * 3; x < 29; x += 7) P(x, y, "z"); }
  H(4, 27, 35, "z");
  return out(g);
}
// The stream from the spout, two steps of its glints; full: the hot day's.
function waterRows(alt, full) {
  const g = grid(32, 36), [P, H] = pen(g);
  for (let y = 18; y <= 28; y++) {
    P(22, y, (y + alt * 2) % 4 ? "g" : "n");
    if (full) { P(23, y, (y + alt * 2 + 1) % 4 ? "g" : "v"); P(21, y > 19 ? y : 20, "g"); }
  }
  H(full ? 19 : 20, full ? 27 : 25, 28, "g");
  P(alt ? 20 : 25, 27, "n"); if (full) { P(alt ? 26 : 19, 26, "n"); P(alt ? 19 : 26, 27, "n"); }
  H(5 + alt * 2, 6 + alt * 2, 28, "n");
  return out(g);
}
// The garland, k of 8: four stretches round the rim, then four turns up the pillar.
function garlandRows(k) {
  const g = grid(32, 36), [P, H] = pen(g);
  const to = [0, 7, 15, 23, 31][Math.min(4, k)];
  for (let x = 0; x <= to && k; x++) {
    P(x, 29, x % 3 === 2 ? "F" : "G"); P(x, 30, x % 3 ? "F" : "G");
    if (x % 8 >= 2 && x % 8 <= 5) P(x, 31, x % 2 ? "G" : "F");
  }
  const turns = [[23, 27], [18, 21], [11, 14], [9, 9]];
  for (let t = 0; t < k - 4; t++) {
    const [a, b] = turns[t];
    if (t === 3) { H(12, 19, 9, "G"); H(13, 18, 10, "F"); continue; }
    for (let x = 12; x <= 19; x++) { const y = b - Math.round(((x - 12) * (b - a)) / 7); P(x, y, "G"); P(x, y + 1, "F"); }
  }
  return out(g);
}
// Where the eight flowers sit, px from the centre and above the floor, in the order they are tied: by turns on the rim at the
// right (where the child stands) and up the pillar.
const FLOWERS = [[27, 12, "r"], [-4, 18, "y"], [21, 10, "u"], [3, 29, "m"], [15, 12, "y"], [-3, 45, "r"], [9, 10, "m"], [4, 50, "u"]];
const flowerRows = (c) => [c + c, c + c];
// A loose end of green with two flowers: it sways with the wind.
const tailRows = (c) => ["GF.", ".G.", ".Gc", "cF.", ".G."].map((r) => r.replace(/c/g, c));
function wreathRows(snow) {
  const g = grid(12, 7), [P, H, V] = pen(g);
  H(3, 8, 0, "G"); H(1, 10, 1, "G"); H(0, 2, 2, "G"); H(9, 11, 2, "F"); V(0, 2, 4, "G"); V(1, 2, 4, "F"); V(10, 2, 4, "F"); V(11, 2, 4, "G");
  H(0, 2, 4, "F"); H(9, 11, 4, "G"); H(1, 10, 5, "F"); H(3, 8, 6, "G"); H(3, 8, 5, "G"); H(3, 8, 1, "F");
  [[2, 1, "r"], [6, 0, "y"], [9, 1, "u"], [0, 3, "m"], [11, 3, "r"], [3, 5, "y"], [8, 6, "m"]].forEach(([x, y, c]) => P(x, y, c));
  if (snow) { H(3, 8, 0, "n"); H(1, 10, 1, "n"); H(0, 1, 2, "n"); H(10, 11, 2, "n"); }
  return out(g);
}
const LAMP = (glass, core) => [".i.", "iii", `${glass}${core}${glass}`, `${glass}${glass}${glass}`, "iii"];
const HOODED = (glass, core) => [".ggg.", "g...g", ...LAMP(glass, core).map((r) => `g${r}g`)];
const tubRows = (full) => {
  const g = grid(8, 7), [P, H] = pen(g);
  H(0, 7, 3, "C"); for (let y = 4; y <= 6; y++) H(y > 5 ? 1 : 0, y > 5 ? 6 : 7, y, y === 5 ? "T" : "B");
  H(1, 6, 2, "G");
  [[1, 1, "r"], [4, 1, "u"], [6, 2, "y"]].concat(full ? [[2, 0, "y"], [3, 2, "m"], [5, 0, "r"]] : []).forEach(([x, y, c]) => P(x, y, c));
  return out(g);
};
const coilRows = (k) => {
  const g = grid(9, 5), [P, H] = pen(g);
  if (k < 3) { H(1, 7, 4, "G"); H(2, 6, 3, "F"); P(0, 4, "F"); P(8, 4, "F"); }
  if (k < 2) { H(2, 6, 2, "G"); H(3, 5, 1, "F"); }
  if (k < 1) { H(3, 5, 0, "G"); P(1, 3, "G"); P(7, 3, "G"); }
  return out(g);
};
const STRAND = ["GF.....", "..GF...", "....GF.", "......G", "......F"];
const ARMFUL = [".r.y.u.", "yGmGrGm", "rGGyGGy", ".FGGGF.", "..FFF..", "...F..."];
// the loose end once tied in: a short loop lying in the garland
const KNOT = ["GGrGG", "F.G.F"];
const BLOOM = [".c.", "cyc", ".c.", ".G."];
const NOTE = ["...yyy.", "...y..y", "...y..y", "...y...", "...y...", "yyyy...", "yyyy...", ".yy...."];
function archRows(snow) {
  const g = grid(54, 31), [P, H, V] = pen(g);
  for (let x = 0; x < 54; x++) {
    const d = (x - 26.5) / 27, top = Math.round(11 * (1 - Math.sqrt(Math.max(0, 1 - d * d))));
    for (let y = top; y < top + 4; y++) P(x, y, (x % 6 === 0) ? "z" : "Z");
    if (snow) P(x, top, "n");
  }
  for (let y = 9; y < 31; y++) { H(0, 2, y, y % 5 ? "Z" : "z"); H(51, 53, y, y % 5 ? "Z" : "z"); }
  return out(g);
}
function iceRows() {
  const g = grid(32, 36), [P] = pen(g);
  [[3, 3], [7, 2], [12, 3], [18, 2], [23, 3], [28, 2]].forEach(([x, n]) => { for (let k = 0; k < n; k++) P(x, 31 + k, k ? "g" : "V"); });
  return out(g);
}
function snowRows(wreath) {
  const g = grid(32, 36), [P, H] = pen(g);
  H(0, 31, 29, "n"); H(0, 3, 28, "n"); H(28, 31, 28, "n");
  if (!wreath) { H(11, 20, 6, "n"); H(13, 18, 5, "n"); }
  return out(g);
}

// ---- people: 16 x 22 cells facing right, feet in row 21. J coat, j its sleeve, P trousers, H hair, c hat or cap.
// Frames: walk 0-3, jump 4, bend 5, stand 6, reach low 7, reach 8, both up 9, carry (walking) 10-11, carry 12,
// clap apart 13, together 14, point 15, reach high 16, walk with the arm still 17-18, look up 19.
const ARMS = {
  down: [[7, 14]], fwd: [[9, 14]], back: [[5, 14]], low: [[12, 13], [11, 14]], mid: [[13, 10]], up: [[11, 2], [13, 3]],
  carry: [[12, 12]], apart: [[12, 7], [12, 13]], clap: [[12, 10]], point: [[14, 3]], high: [[13, 5]],
};
const HANDS = { stand: [7, 14], low: [12, 13], mid: [13, 10], up: [11, 2], carry: [12, 12], high: [13, 5] };
function person(o, arm, legs, up) {
  const g = grid(16, 22), [P, H, V] = pen(g), bend = arm === "bend", wash = arm === "wash" || arm === "wash2";
  const hx = bend ? 3 : wash ? 2 : arm === "nod" ? 3 : 0, hy = bend ? 4 : wash ? 2 : arm === "nod" ? 3 : 0;
  // legs
  const feet = legs === 1 ? [3, 10] : legs === 2 ? [9, 5] : [6, 8];
  if (legs === 3) { V(5, 15, 18, "P"); V(6, 15, 18, "P"); V(9, 15, 18, "P"); V(10, 15, 18, "P"); H(4, 6, 19, "k"); H(9, 11, 19, "k"); }
  else feet.forEach((fx, i) => {
    const top = i ? 8 : 6;
    line(g, top, 15, fx, 20, o.skirt ? "s" : "P"); line(g, top + 1, 15, fx + 1, 20, o.skirt ? "s" : "P");
    H(fx, fx + 2, 21, "k");
  });
  // body
  if (bend) { for (let y = 12; y <= 15; y++) H(4 + (15 - y), 9 + (15 - y), y, "J"); H(5, 9, 16, "J"); if (o.apron) H(9, 11, 14, "n"); }
  else {
    for (let y = 8; y <= 14; y++) H(5, 10, y, "J");
    if (o.skirt) for (let y = 14; y <= 18; y++) H(y > 15 ? 3 : 4, y > 15 ? 12 : 11, y, "J");
    else H(5, 10, 14, "q");
    H(7, 9, 8, "W");
    if (o.apron) { for (let y = 11; y <= 18; y++) H(8, y > 14 ? 11 : 10, y, "n"); H(5, 10, 11, "n"); }
  }
  // head
  const h = (x0, x1, y, ch) => H(x0 + hx, x1 + hx, y + hy, ch);
  h(5, 9, 1, "H"); h(4, 10, 2, "H"); h(4, 5, 3, "H"); h(6, 10, 3, "s"); h(4, 5, 4, "H"); h(6, 10, 4, "s"); h(5, 5, 5, "H"); h(6, 10, 5, "s"); h(6, 9, 6, "s"); h(6, 8, 7, "s");
  P(9 + hx, (up ? 3 : 4) + hy, "k");
  if (o.long) { h(4, 5, 5, "H"); h(3, 5, 6, "H"); h(3, 5, 7, "H"); h(3, 4, 8, "H"); }
  if (o.hood) { h(5, 9, 0, "J"); h(4, 10, 1, "J"); h(3, 10, 2, "J"); for (let y = 3; y <= 7; y++) h(3, 5, y, "J"); h(6, 9, 8, "J"); }
  else if (o.cap) { h(5, 9, 0, "c"); h(4, 10, 1, "c"); h(4, 12, 2, "c"); }
  else if (o.hat) { h(5, 9, 0, "c"); h(5, 9, 1, "c"); h(3, 12, 2, "c"); }
  return g;
}
const armOn = (g, to, sx = 7) => {
  line(g, sx, 9, to[0], to[1], "j"); line(g, sx + 1, 9, to[0] + (to[0] < 14 ? 1 : 0), to[1], "j");
  px(g, to[0], to[1], "s"); px(g, to[0] + 1, to[1], "s"); px(g, to[0], to[1] + 1, "s");
};
const FRAMES = [["fwd", 1], ["down", 0], ["back", 2], ["down", 0], ["mid", 3], ["bend", 0], ["down", 0], ["low", 0], ["mid", 0], ["up", 0],
  ["carry", 1], ["carry", 2], ["carry", 0], ["apart", 0], ["clap", 0], ["point", 0], ["high", 0], ["down", 1], ["down", 2], ["down", 0], ["nod", 0], ["wash", 0], ["wash2", 0]];
// 20 the head bowed, 21-22 both hands in a basin
function folkRows(o, extra) {
  return FRAMES.map(([arm, legs], i) => {
    const g = person(o, arm, legs, i === 19 || i === 15 || i === 9);
    if (arm === "bend") { line(g, 10, 13, 12, 18, "j"); line(g, 11, 13, 13, 18, "j"); px(g, 13, 19, "s"); px(g, 12, 19, "s"); }
    else if (arm === "wash" || arm === "wash2") {
      const a = arm === "wash", near = [a ? 11 : 12, 14], far = [14, a ? 14 : 13];
      for (const [to, sx] of [[far, 9], [near, 7]]) { line(g, sx, 10, to[0], to[1], "j"); line(g, sx + 1, 10, to[0] + 1, to[1], "j"); px(g, to[0], to[1], "s"); px(g, to[0] + 1, to[1], "s"); }
      // the water over their fingers, and round them
      for (let x = 10; x < 16; x++) px(g, x, 15, x % 2 === (a ? 0 : 1) ? "8" : "g");
      px(g, 13, 14, "g"); px(g, a ? 10 : 11, 14, "8");
    } else for (const [k, to] of ARMS[arm === "nod" ? "down" : arm].entries()) armOn(g, to, k ? 6 : 7);
    if (extra) extra(g, arm, i);
    return out(g);
  });
}
// what a figure holds from its first frame to its last
const basket = (g) => { const [P, H] = pen(g); H(2, 6, 14, "l"); P(2, 15, "l"); P(6, 15, "l"); for (let y = 16; y <= 18; y++) H(2, 6, y, y === 17 ? "b" : "l"); H(3, 5, 15, "i"); };
// the cap on a stick: carried low in front of him, raised over a lamp (arm "mid"), let down over it (arm "low")
const snuffer = (g, arm) => {
  const [P, H] = pen(g);
  if (arm === "low" || arm === "mid") {
    const top = arm === "low" ? 9 : 7, hand = arm === "low" ? [8, 13] : [9, 10];
    armOn(g, hand);
    line(g, hand[0] + 1, hand[1], 11, top, "a");
    for (let k = 0; k < 4; k++) H(11, 15, top + k, k > 1 ? "i" : "z");
  } else { line(g, 7, 14, 13, 17, "a"); H(13, 15, 17, "i"); P(13, 18, "i"); P(15, 18, "i"); }
};
const can = (g, arm) => {
  const [P, H] = pen(g);
  if (arm === "mid") { for (let y = 8; y <= 11; y++) H(10, 13, y + (y > 9 ? 0 : 0), "z"); line(g, 13, 9, 15, 7, "z"); line(g, 13, 10, 15, 13, "z"); P(15, 13, "i"); P(13, 8, "s"); P(12, 7, "i"); P(11, 7, "i"); }
  else { H(6, 9, 15, "i"); for (let y = 16; y <= 19; y++) H(5, 10, y, "z"); line(g, 10, 17, 13, 15, "z"); P(13, 14, "i"); P(7, 15, "s"); }
};
const stick = (g) => { line(g, 12, 12, 13, 21, "a"); px(g, 11, 11, "a"); px(g, 12, 11, "a"); armOn(g, [11, 12]); };
const guitarCase = (g) => { // held by its neck in front of him, from the hip to the ground
  const [P, H, V] = pen(g);
  armOn(g, [11, 13]);
  V(12, 14, 15, "i"); H(11, 13, 16, "q"); H(11, 13, 17, "q"); P(12, 17, "i"); H(12, 12, 18, "q"); for (let y = 18; y <= 21; y++) H(10, 14, y, "q"); H(11, 13, 19, "i");
};
// ---- the musicians: walk 0-3, stand 6, playing 9 and 10, lowered 12 (the singer's sheet)
function musicRows(o, kind) {
  return Array.from({ length: 13 }, (_, i) => {
    const legs = i < 4 ? [1, 0, 2, 0][i] : 0, g = person(o, "down", legs), [P, H, V] = pen(g), alt = i === 10;
    if (kind === "singer") {
      const y = i === 12 || i < 4 ? 11 : 8;
      armOn(g, [11, y + 3], 6);
      for (let k = 0; k < 6; k++) H(10, 14, y + k - 1, k % 2 ? "Z" : "n");
      armOn(g, [10, y + 3]);
      if (i === 9) P(10, 5, "k");
    } else if (kind === "guitar") {
      line(g, 5, 8, 10, 13, "i"); // the strap
      for (let y = 10; y <= 15; y++) H(y === 10 || y === 15 ? 6 : 5, y === 10 || y === 15 ? 9 : 10, y, "C");
      H(7, 8, 12, "T"); H(7, 8, 13, "T");
      line(g, 10, 11, 14, 7, "T"); line(g, 10, 12, 15, 7, "T"); P(15, 6, "i");
      armOn(g, [8, alt ? 13 : 11], 5); armOn(g, [12, 9]);
    } else {
      const w = alt ? 2 : 0;
      for (let y = 9; y <= 14; y++) { V(6 - w / 2, y, y, "A"); H(6 - w / 2, 7 - w / 2, y, "A"); for (let x = 8 - w / 2; x <= 11 + w / 2; x++) P(x, y, x % 2 ? "n" : "k"); H(12 + w / 2, 13 + w / 2, y, "A"); }
      P(6 - w / 2, 10, "y"); P(13 + w / 2, 10, "y");
      line(g, 5, 8, 7, 10, "i");
      armOn(g, [13 + w / 2, 12]); armOn(g, [5 - w / 2, 12], 6);
    }
    return out(g);
  });
}
// the child, 12 x 16: walk 0-3, jump 4, reach into a tub 5, stand 6, shake 7 and 16, hold up 9, clap apart 13,
// together 14, a hand over the rim in the water 15
function childRows(hood) {
  return Array.from({ length: 17 }, (_, i) => {
    const g = grid(12, 16), [P, H, V] = pen(g), legs = i < 4 ? [1, 0, 2, 0][i] : 0;
    H(3, 7, 0, "H"); H(2, 8, 1, "H"); H(2, 3, 2, "H"); H(4, 8, 2, "s"); H(2, 3, 3, "H"); H(4, 8, 3, "s"); P(7, 3, "k"); H(4, 7, 4, "s"); H(4, 6, 5, "s");
    if (hood) { H(2, 8, 0, "J"); H(1, 8, 1, "J"); for (let y = 2; y <= 5; y++) H(1, 3, y, "J"); }
    for (let y = 6; y <= 10; y++) H(3, 8, y, "J");
    const feet = legs === 1 ? [2, 8] : legs === 2 ? [7, 3] : [4, 6];
    feet.forEach((fx, k) => { const t = k ? 6 : 4; line(g, t, 11, fx, 14, "P"); H(fx, fx + 1, 15, "k"); });
    const to = { 4: [9, 7], 5: [11, 10], 7: [10, 8], 9: [9, 1], 13: [10, 5], 14: [10, 7], 15: [10, 8], 16: [10, 4] }[i] || [5, 10];
    line(g, 5, 7, to[0], to[1], "j"); P(to[0], to[1], "s"); P(to[0] + 1, to[1], "s");
    if (i === 13) { line(g, 5, 7, 10, 9, "j"); P(10, 9, "s"); }
    return out(g);
  });
}
const LOOKS_BF = {
  ann: { o: { long: true, skirt: true, apron: true }, pal: { J: "#3d7ab5", j: "#2b5a8a", P: "#4a4a55", H: "#6a4a2a" } },
  ben: { o: {}, pal: { J: "#c8643c", j: "#9c4526", P: "#4b5870", H: "#2e2a2a" } },
  cla: { o: { long: true }, pal: { J: "#5b8f4e", j: "#40693a", P: "#6b5a48", H: "#b5803a" } },
  old: { o: { hat: true }, pal: { J: "#77767e", j: "#57565e", P: "#45444c", H: "#d8d8d8", c: "#4d3f30" } },
  visW: { o: { long: true, skirt: true }, pal: { J: "#d8a23a", j: "#a87a22", P: "#4a4a55", H: "#2e2a2a" } },
  visM: { o: {}, pal: { J: "#3f8f8a", j: "#2c6864", P: "#54453a", H: "#8a5a2a" } },
  lovW: { o: { long: true, skirt: true }, pal: { J: "#a4558f", j: "#7b3d6b", P: "#4a4a55", H: "#c99a4a" } },
  lovM: { o: {}, pal: { J: "#566a9c", j: "#3e4d75", P: "#3f3f46", H: "#4a3320" } },
  singer: { o: { long: true, skirt: true }, pal: { J: "#b0455a", j: "#853144", P: "#4a4a55", H: "#3a2a1c" }, kind: "singer" },
  guitar: { o: {}, pal: { J: "#7a8a55", j: "#5a683c", P: "#46506a", H: "#7a4a22" }, kind: "guitar" },
  accord: { o: { cap: true }, pal: { J: "#5d6470", j: "#434954", P: "#54453a", H: "#2e2a2a", c: "#2f3a52" }, kind: "accord" },
};
// the things a neighbour has in hand for a whole scene
const WITH = {
  basket_ben: ["ben", basket], basket_ann: ["ann", basket], basket_cla: ["cla", basket],
  snuff_ben: ["ben", snuffer], snuff_cla: ["cla", snuffer], can_ann: ["ann", can], can_cla: ["cla", can],
  stick: ["old", stick], case: ["guitar", guitarCase],
};
const art = (frames, o) => ({ frames, pal: BF_PAL, ...o });
const thing = (frames, pal) => art(frames, { ring: false, ...(pal ? { pal } : {}) });
const figure = (who, extra, hood) => {
  const L = LOOKS_BF[who], o = { ...L.o, hood };
  return art(L.kind && !extra ? musicRows(o, L.kind) : folkRows(o, extra), { pal: { ...BF_PAL, ...L.pal } });
};
const ART = {
  ...Object.fromEntries(Object.keys(LOOKS_BF).flatMap((w) => [[w, figure(w)], [`${w}H`, figure(w, null, true)]])),
  ...Object.fromEntries(Object.entries(WITH).flatMap(([k, [w, f]]) => [[k, figure(w, f)], [`${k}H`, figure(w, f, true)]])),
  child: art(childRows(false), { pal: { ...BF_PAL, J: "#e0b83a", j: "#a8862a", P: "#3d5f8a", H: "#c99a4a" } }),
  childH: art(childRows(true), { pal: { ...BF_PAL, J: "#e0b83a", j: "#a8862a", P: "#3d5f8a", H: "#c99a4a" } }),
  fountain: art([fountainRows()]),
  water: thing([waterRows(0), waterRows(1)]), waterFull: thing([waterRows(0, true), waterRows(1, true)]),
  garland: thing([0, 1, 2, 3, 4, 5, 6, 7, 8].map(garlandRows)),
  flowers: art(["r", "y", "u", "m"].map(flowerRows), { ring: false, scale: 1 }),
  tail: thing([tailRows("r")]), tail2: thing([tailRows("y")]), tail3: thing([tailRows("m")]),
  wreath: art([wreathRows(false)]), wreathSnow: art([wreathRows(true)]),
  lampDark: thing([LAMP("3", "4")]), lampLit: thing([LAMP("1", "2")]),
  hoodDark: thing([HOODED("3", "4")]), hoodLit: thing([HOODED("1", "2")]),
  tub: art([tubRows(true)]), tubLow: art([tubRows(false)]),
  knot: thing([KNOT]), coil: art([0, 1, 2, 3].map(coilRows)), strand: thing([STRAND]), armful: art([ARMFUL]),
  ...Object.fromEntries(["r", "y", "u", "m"].map((c) => [`bloom_${c}`, art([BLOOM.map((r) => r.replace(/c/g, c))])])),
  note: art([NOTE], { scale: 1 }),
  drop: thing([[".8.", "888", ".8."]]),
  fist: art([["ss", "ss"]]),
  arch: art([archRows(false)]), archSnow: art([archRows(true)]),
  ice: thing([iceRows()]), snow: thing([snowRows(false)]), snowWreath: thing([snowRows(true)]),
};
// snow on every head: a strip on each figure's own frames
for (const n of [...Object.keys(LOOKS_BF), ...Object.keys(WITH), "child"]) ART[`${n}Snow`] = thing(snowTop(ART[n].frames, { rel: true }));
const sprites = lazyArt(ART);

// ---- the story (pure; the unit tests check it)
const SCENES = {
  day: ["bring", "greens", "flowers", "lamps", "lighting", "serenade"],
  after: ["homeward", "snuff", "fresh", "visit", "stroll", "quiet"],
};
const ONCE = new Set(["greens", "flowers", "lamps", "lighting", "snuff"]);
const sceneOf = (part, c, st) => {
  const s = SCENES[part === "after" ? "after" : "day"][c];
  if (!ONCE.has(s) || !st[s]) return s;
  return s === "lighting" ? "serenade" : "tend";
};
// How the fountain is dressed in cell c with the marks st: green 0..8, flowers 0..8, the wreath, lamps (0 none, 1 dark, 2 lit), the tubs.
function stateAt(part, c, st) {
  const s = { green: 8, flowers: 8, wreath: true, lamps: 1, tubs: false, coil: -1, full: true };
  if (part === "after") return { ...s, lamps: c === 0 || (c === 1 && !st.snuff) ? 2 : 1 };
  const bare = { ...s, green: 0, flowers: 0, wreath: false, lamps: 0, tubs: true };
  if (c === 0) return bare;
  if (c === 1) return { ...bare, green: st.greens ? 8 : 0 };
  if (c === 2) return { ...bare, green: 8, flowers: st.flowers ? 8 : 0 };
  if (c === 3) return st.lamps ? s : { ...bare, green: 8, flowers: 8 };
  if (c === 4) return { ...s, lamps: st.lighting ? 2 : 1 };
  return { ...s, lamps: 2 };
}
function plan(ctx) {
  const f = ctx.family, part = ctx.part === "after" ? "after" : "day", c = cell(ctx);
  // at dusk the lamps are lit first, and the serenade follows
  const first = sceneOf(part, c, {}), lit = first === "lighting";
  return {
    part, c, scene: lit ? "serenade" : first, opener: lit ? first : undefined,
    wet: f === "rain" || f === "storm", storm: f === "storm", wind: windOf(ctx), snow: f === "snow",
    frost: ctx.band === "freezing", fog: f === "fog", hot: ctx.band === "hot",
    speed: f === "storm" ? 74 : f === "exceptional" ? 66 : 50,
  };
}
// A card w px wide with its musicians' side s (1: right of the fountain): the fountain's centre f px along it,
// whether it is narrow and whether the stone arch has room. null: too narrow for a fountain.
function stageOn(w, s = 1) {
  if (w < 170) return null;
  const narrow = w < 220, third = narrow ? Math.round(w * 0.42) : Math.max(76, Math.round(w / 3));
  const f = s > 0 ? third : w - third;
  const arch = s > 0 ? f + 144 <= w - 2 : f - 144 >= 2;
  return { narrow, f, arch, s };
}
const LAMP_X = [-30, -19, -8, 8, 19, 30];
const WREATH_UP = 56; // the wreath's foot above the floor, on the pillar's cap
// how long the three play at the first and at the second fountain: half as long in a storm
const playMs = (P) => (P.storm ? [3500, 2100] : [7000, 4200]);
const PLACE = [54, 86, 118]; // the musicians' places, px from the fountain's centre
const RIM = 14; // the rim's height above the floor
const END_X = -31, END_UP = 4; // the left loose end: from the rim down over the stone

// ---- the fountain on its card
function drawFountain(box) {
  const S = sprites(), c = box.card, spot = box.data.spots.find((k) => k.el === c.el), P = box.data.P;
  const g = stageOn(c.width, spot.side), s = spot.s;
  const cx = Math.round(c.l + g.f - box.x), H = box.h;
  spot.g = g;
  spot.cx = box.x + cx;
  const put = (sp, f, dx, up, attrs) => frameHtml(sp, f, cx + dx - sp.w / 2, H - up - sp.h, { attrs });
  const big = (sp, f, attrs) => put(sp, f, 0, 0, attrs);
  let html = "";
  if (P.wet && g.arch) html += put(P.snow ? S.archSnow : S.arch, 0, spot.side * 88, 0, 'data-bf="arch"');
  html += big(S.fountain, 0, 'data-bf="fountain"');
  html += big(P.hot ? S.waterFull : S.water, 0, 'data-bf="water"');
  if (s.green) html += big(S.garland, s.green, `data-bf="garland" data-k="${s.green}"`);
  // s.end, the left loose end: 0 hanging from the rim, 1 in a neighbour's hand, 2 tied in
  if (s.green === 8) {
    if (!s.end) html += put(S.tail, 0, END_X, END_UP, 'data-bf="tail" data-end="left"');
    if (s.end === 2) html += put(S.knot, 0, END_X + 2, 9, 'data-bf="knot"');
    html += [["tail2", 31, 2], ["tail3", -10, 40]].map(([n, dx, up]) => put(S[n], 0, dx, up, 'data-bf="tail"')).join("");
  }
  FLOWERS.slice(0, s.flowers).forEach(([dx, up, ch]) => { html += put(S.flowers, "ryum".indexOf(ch), dx, up - 1, 'data-bf="flower"'); });
  if (P.frost) html += big(S.ice, 0, 'data-bf="ice"');
  if (P.snow) html += big(s.wreath ? S.snowWreath : S.snow, 0, 'data-bf="snow"');
  if (s.wreath) html += put(P.snow ? S.wreathSnow : S.wreath, 0, 0, WREATH_UP, 'data-bf="wreath"');
  (s.lampList || LAMP_X.map(() => s.lamps)).forEach((v, i) => {
    if (!v) return;
    const sp = lampArt(S, P, v);
    if (v === 2) html += steadyGlowHtml(P.fog ? 36 : 20, cx + LAMP_X[i], H - RIM - 5, { opacity: P.fog ? 1 : 0.85, attrs: `data-bf="halo"` });
    html += put(sp, 0, LAMP_X[i], RIM, `data-bf="lamp" data-lit="${v === 2 ? 1 : 0}"`);
  });
  if (s.tubs) [[-62, s.full], [58, true]].forEach(([dx, full], i) => { if (!(s.gone & (1 << i))) html += put(full ? S.tub : S.tubLow, 0, dx, 0, `data-bf="tub"`); });
  if (s.coil >= 0 && s.coil < 3) html += put(S.coil, s.coil, -52, 0, 'data-bf="coil"');
  box.el.innerHTML = html;
  // the tied end works loose again before somebody comes to tie it
  const slipped = s.slip && box.el.querySelector('[data-end="left"]');
  if (slipped) box.data.run.fx(slipped, [{ opacity: 0 }, { opacity: 1 }], { duration: 900 });
  s.slip = false;
  const water = box.el.querySelector('[data-bf="water"] img');
  if (water) box.data.run.loop(water, (P.hot ? S.waterFull : S.water).w, 560, 2);
  box.el.querySelectorAll('[data-bf="tail"]').forEach((t) => { if (P.wind >= 2) sway(t, P.wind, { origin: "50% 0%" }); });
}
const lampArt = (S, P, v) => S[(P.wet ? "hood" : "lamp") + (v === 2 ? "Lit" : "Dark")];
// The fountains on their cards (two where two wide cards are): → { d, spots }, or null.
function fountainsFor(run, P) {
  const st = run.bf || (run.bf = { els: new Set() });
  if (!st.d || st.d.dead) {
    const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 68), spot = { w: 180, up: 70 };
    let pool = blankFirst(upperCards(cards, 220, 0.95), spot), max = 2;
    if (!pool.length) { pool = blankFirst(upperCards(cards, 170, 0.95), spot); max = 1; }
    const list = keepChoice(pool, st.els, max, (c) => pool.some((k) => k.el === c.el), spot);
    if (!list.length) return null;
    const both = byTop(list);
    // the second fountain: reached from the left when it stands to the right, else from the right
    st.spots = both.map((c, i) => ({ el: c.el, side: i && c.l >= both[0].r - 20 ? -1 : 1, s: stateAt(P.part, P.c, {}) }));
    st.d = run.decorate({
      id: "bf-fountain", zone: "top", h: 80, inset: 0, sink: 2, slide: false,
      data: { spots: st.spots, P, run },
      pick: (cs, d) => cs.filter((c) => d.data.spots.some((s) => s.el === c.el)),
      draw: drawFountain,
      grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  }
  st.d.data.P = P;
  return { d: st.d, spots: st.spots };
}

// ---- figures
// written out for the self-test's conformance check
const NEIGHBOUR = { name: "bf-neighbour" };
const face = (a, to) => (to >= a.x ? 1 : -1);
function man(X, who, name, o = {}) {
  const { C, S, run, P } = X, sp = S[who + (P.wet ? "H" : "")];
  const a = C.actor(sp, name, { speed: o.speed || P.speed, cycle: o.cycle || 480, dress: (el) => {
    LOOKS.dress(run, el, X.look, { umbrella: null, brow: [4, 12], mouth: [6, who === "child" ? 12 : 14] });
    if (P.snow) run.wear(el, S[`${who}Snow`], null, null, "snowcap");
  } });
  a.el.dataset.who = who;
  a.el.style.opacity = "0";
  return a;
}
const show = (X, a, ms = 350) => X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
const hide = (X, a, ms = 350) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
const walk = (X, a, x) => $(X.C.walk(a, X.g(a), x));
const pose = (X, a, f, dir) => X.C.pose(a, f, dir == null ? a.d : dir);
const rest = (X, ms) => $(X.C.wait(ms));
const hand = (a, key) => onActor(a, [HANDS[key][0] * 2 + 3, HANDS[key][1] * 2 + 3]);
// in from x0 (fading in), to x, then looking `dir`
async function come(X, a, x0, x, y, dir, frame = 6) {
  X.C.place(a, x0, y, face({ x: x0 }, x));
  const seen = show(X, a);
  await walk(X, a, x);
  await $(seen);
  pose(X, a, frame, dir);
  return true;
}
// off to x, fading out at the end
async function go(X, a, x) {
  const ms = (Math.abs(x - a.x) / a.speed) * 1000;
  X.run.later(Math.max(0, ms - 400), () => { if (!X.C.halted && a.el.isConnected) hide(X, a, 400).catch(() => {}); });
  await walk(X, a, x);
  await rest(X, 50);
  a.el.style.opacity = "0";
  return true;
}
// up onto the rim's step, or down from it
const step = async (X, a, x, y) => { await $(X.C.jump(a, x, y, 5, 4, 420)); pose(X, a, 6); return true; };
// Several figures moving as one, the same distance in one step, each seen only while it is on the card (l..r).
async function block(X, list, xs, y, l, r, fromX, dir) {
  const n = list.length, ends = xs;
  const lead = dir < 0 ? Math.min(...ends) : Math.max(...ends);
  const jobs = list.map((a, i) => {
    const x1 = ends[i], x0 = fromX != null ? fromX + (x1 - lead) : a.x, d = face({ x: x0 }, x1);
    if (fromX != null) { X.C.place(a, x0, y, d); a.el.style.opacity = "0"; }
    const dist = Math.abs(x1 - x0) || 1, at = (x) => Math.max(0, Math.min(1, Math.abs(x - x0) / dist)) * dist / a.speed * 1000;
    const edge = d > 0 ? r : l;
    if (fromX != null) X.run.later(Math.max(0, at(d > 0 ? l : r)), () => { if (!X.C.halted && a.el.isConnected) show(X, a, 300).catch(() => {}); });
    else X.run.later(Math.max(0, at(edge) - 300), () => { if (!X.C.halted && a.el.isConnected) hide(X, a, 300).catch(() => {}); });
    return X.C.walk(a, X.g(a), x1);
  });
  if ((await Promise.all(jobs)).some((v) => !v)) throw STOP;
  return n;
}

// ---- the fountain's states in a scene
const redraw = (F) => { if (F.d && !F.d.dead) DECOR.redraw(F.d); };
const dress = (X, k, o) => { Object.assign(k.s, o); redraw(X.F); };
// two hands over the sides of the wreath (its top-left at x, y in the figure's box)
const gripOn = (X, a, x, y) => [x - 2, x + S_W - 4].map((fx, i) => X.run.wear(a.el, X.S.fist, fx, y + 6, `fist${i}`));
const S_W = 24; // the wreath's width in px
// The lamps stay part of the fountain: whoever walks in front of it is in front of them too.
function setLamp(X, k, i, v) {
  k.s.lampList = k.s.lampList.map((o, j) => (j === i ? v : o));
  redraw(X.F);
}
// The loose end taken in the hand (the neighbour 42 px left of the fountain's centre, facing it), lifted, and tied into
// the garland: it goes where the hand goes, and a short knot is left.
async function tieEnd(X, k, n) {
  const { S, run } = X;
  let worn = [];
  const hold = (frame, sp, x, y, name, gx, gy) => {
    pose(X, n, frame, 1);
    worn.forEach((e) => e.remove());
    worn = [run.wear(n.el, sp, x, y, name), run.wear(n.el, S.fist, gx, gy, "grip")];
  };
  pose(X, n, 7, 1);
  await rest(X, 500);
  dress(X, k, { end: 1 });
  hold(7, S.tail, 24, 30, "end", 24, 28);
  await rest(X, 500);
  hold(8, S.tail, 25, 23, "end", 26, 21);
  await rest(X, 1100);
  hold(7, S.knot, 24, 31, "knot", 24, 28);
  await rest(X, 500);
  hold(8, S.knot, 24, 31, "knot", 26, 21);
  await rest(X, 250);
  hold(7, S.knot, 24, 31, "knot", 28, 28);
  await rest(X, 450);
  dress(X, k, { end: 2 });
  worn.forEach((e) => e.remove());
  pose(X, n, 6, 1);
}
const drops = (X, x, y, n = 5) => puff(X.run, x, y, { n, spread: 8, colour: "#2f86d0" });
// a splash: drops thrown up and out, falling again
const splash = (X, x, y, n = 6) => Array.from({ length: n }, (_, i) => X.C.toss(X.S.drop, 0, { x, y }, { x: x + (i - (n - 1) / 2) * 6, y: y + 8 }, 12 + (i % 3) * 5, 520, { mid: true }));
const mark = (X, m) => diaryMark(X.D, m);
// a bloom (or another picture) from a hand to a place on the fountain
const fly = (X, sp, f, from, to, ms = 500) => $(X.C.toss(sp, f, from, to, 8, ms, { mid: true }));

// ---- the scenes at one fountain k = { cx, y, l, r, s, i, narrow }
const WORK = {
  // the small hours: an armful of flowers into the tub, a sprinkle of water
  async bring(X, k) {
    const { S, run } = X, a = man(X, k.i ? "cla" : "ann", NEIGHBOUR.name), F = k.cx, y = k.y;
    const held = run.wear(a.el, S.armful, 20, 17, "armful");
    a.carry = 10;
    await come(X, a, k.l + 10, F - 46, y, -1, 12);
    await rest(X, 700);
    pose(X, a, 5);
    held.remove();
    a.carry = null;
    const low = run.wear(a.el, S.armful, 19, 30, "armful");
    await rest(X, 900);
    dress(X, k, { full: true });
    await $(X.C.move(low, [{ opacity: 1 }, { opacity: 0 }], 350));
    low.remove();
    await rest(X, 900);
    pose(X, a, 7, 1);
    await rest(X, 700);
    drops(X, F - 27, y - 15, 4);
    await rest(X, 600);
    pose(X, a, 8, -1);
    for (let n = 0; n < 3; n++) { drops(X, F - 62, y - 22, 4); await rest(X, 450); }
    pose(X, a, 6, -1);
    await rest(X, 600);
    await go(X, a, k.l + 10);
    return true;
  },
  // the garland: held at the rim on one side, walked round, then wound up the pillar
  async greens(X, k) {
    const { C, S, run } = X, F = k.cx, y = k.y, alone = k.i || k.narrow;
    dress(X, k, { coil: 0 });
    const b = man(X, k.i ? "cla" : "ben", NEIGHBOUR.name), h = alone ? null : man(X, "ann", NEIGHBOUR.name);
    const jobs = [come(X, b, k.l + 10, F - 40, y, 1)];
    if (h) jobs.push(come(X, h, k.r - 10, F + 44, y, -1));
    await Promise.all(jobs);
    pose(X, b, 5, -1);
    await rest(X, 800);
    const end = run.wear(b.el, S.strand, 20, 24, "strand");
    mark(X, "greens");
    dress(X, k, { coil: 1 });
    pose(X, b, 7, 1);
    const held = h && run.wear(h.el, S.strand, 20, 24, "strand");
    if (h) pose(X, h, 7);
    await rest(X, 600);
    dress(X, k, { green: 1 });
    b.speed = 14;
    b.carry = 10;
    const stops = alone ? [F - 20, F, F + 20, F + 38] : [F - 28, F - 16, F - 4, F + 8];
    for (let n = 0; n < 4; n++) {
      await walk(X, b, stops[n]);
      dress(X, k, { green: n + 1 });
    }
    pose(X, b, 7, alone ? -1 : 1);
    await rest(X, 1200);
    // up onto the rim and round the pillar, hand over hand
    b.speed = X.P.speed;
    b.carry = null;
    const pair = h ? [b, h] : [b];
    if (h) await Promise.all([step(X, b, F - 18, y - RIM), step(X, h, F + 18, y - RIM)]);
    else await step(X, b, F + 18, y - RIM);
    for (let n = 0; n < 4; n++) {
      pair.forEach((a, j) => pose(X, a, (n + j) % 2 ? 16 : 8, a === b && h ? 1 : -1));
      await rest(X, 700);
      dress(X, k, { green: 5 + n, coil: n < 2 ? 2 : -1 });
      await rest(X, 300);
    }
    end.remove();
    if (held) held.remove();
    if (h) await Promise.all([step(X, b, F - 40, y), step(X, h, F + 44, y)]);
    else await step(X, b, F + 40, y);
    await rest(X, 500);
    await Promise.all([go(X, b, h ? k.l + 10 : k.r - 10), h && go(X, h, k.r - 10)].filter(Boolean));
    return true;
  },
  // flowers, one by one: the child holds them up, a neighbour ties them in
  async flowers(X, k) {
    const { C, S, run } = X, F = k.cx, y = k.y, alone = k.i || k.narrow;
    const n1 = man(X, k.i ? "cla" : "ann", NEIGHBOUR.name), n2 = alone ? null : man(X, "ben", NEIGHBOUR.name);
    const child = alone ? null : man(X, "child", "bf-child");
    const at1 = F + 38;
    const jobs = [come(X, n1, k.r - 10, at1, y, -1)];
    if (child) jobs.push(C.wait(1100).then((ok) => $(ok) && come(X, child, k.r - 10, F + 72, y, -1)));
    if (n2) jobs.push(come(X, n2, k.l + 10, F - 40, y, 1));
    await Promise.all(jobs);
    if (n2) await step(X, n2, F - 18, y - RIM);
    const set = async (n) => { if (!n) mark(X, "flowers"); dress(X, k, { flowers: n + 1 }); };
    const bloomOf = (n) => S[`bloom_${FLOWERS[n][2]}`];
    // the pose that brings a hand to flower n from a figure whose feet are `lift` above the floor, and where its bloom hangs
    const reach = (n, lift) => {
      const up = FLOWERS[n][1] - lift;
      return up < 8 ? { f: 5, x: 11, at: [24, 36] } : up < 22 ? { f: 7, x: 9, at: [22, 24] } : up < 30 ? { f: 8, x: 11, at: [24, 18] }
        : up < 36 ? { f: 16, x: 11, at: [24, 8] } : { f: 9, x: 7, at: [20, 2] };
    };
    // on the way a bloom is carried in front, in the hand (b: where it was until now)
    const bring = (a, n, b) => {
      b.remove();
      pose(X, a, 12);
      a.carry = 10;
      return run.wear(a.el, bloomOf(n), 24, 24, "bloom1");
    };
    // bloom b in a's hand up to the green: a stays there a moment and the flower stays
    const tie = async (a, n, b, lift, dir) => {
      const r = reach(n, lift), x = F + FLOWERS[n][0] - dir * r.x;
      if (Math.abs(x - a.x) > 2) { b = bring(a, n, b); await walk(X, a, x); }
      a.carry = null;
      b.remove();
      pose(X, a, r.f, dir);
      const held = run.wear(a.el, bloomOf(n), r.at[0], r.at[1], "bloom1");
      await rest(X, 450);
      await set(n);
      held.remove();
    };
    if (!alone) {
      // on the right the child holds a bloom up and the neighbour turns and takes it; on the step the other ties up the pillar
      for (let n = 0; n < 4; n++) {
        const own = n * 2, other = own + 1;
        pose(X, child, 5);
        await rest(X, 400);
        const b = run.wear(child.el, bloomOf(own), 18, 0, "bloom");
        pose(X, child, 9);
        await walk(X, n1, F + 53);
        pose(X, n1, 16, 1);
        await rest(X, 250);
        b.remove();
        const taken = run.wear(n1.el, bloomOf(own), 24, 8, "bloom1");
        await rest(X, 300);
        pose(X, child, 6);
        await tie(n1, own, taken, 0, -1);
        const b2 = run.wear(n2.el, bloomOf(other), 20, 24, "bloom2");
        await $(C.move(b2, [{ opacity: 0 }, { opacity: 1 }], 250));
        await tie(n2, other, b2, RIM, 1);
        pose(X, n2, 6, 1);
      }
      await walk(X, n2, F - 18);
      await step(X, n2, F - 40, y);
    } else {
      // alone: out of the tub on the right, then to the green; from the step for the high ones
      for (let n = 0; n < 8; n++) {
        const high = FLOWERS[n][1] > 30;
        await walk(X, n1, F + 48);
        pose(X, n1, 5, 1);
        await rest(X, 350);
        const b = run.wear(n1.el, bloomOf(n), 24, 36, "bloom");
        await rest(X, 200);
        const taken = bring(n1, n, b);
        if (high) await step(X, n1, F + 12, y - RIM);
        await tie(n1, n, taken, high ? RIM : 0, -1);
        if (high) await step(X, n1, F + 30, y);
      }
    }
    dress(X, k, { flowers: 8 });
    pose(X, n1, 6);
    await rest(X, 800);
    await Promise.all([go(X, n1, alone ? k.l + 10 : k.r - 10), child && go(X, child, k.r - 10), n2 && go(X, n2, k.l + 10)].filter(Boolean));
    return true;
  },
  // the wreath onto the cap, six dark lamps onto the rim, the tubs carried off
  async lamps(X, k) {
    const { C, S, run } = X, F = k.cx, y = k.y, alone = k.i || k.narrow;
    const who = k.i ? "cla" : "ann";
    // alone, she also sets the lamps: their basket is on her arm from the start and goes away with her
    const n1 = man(X, alone ? `basket_${who}` : who, NEIGHBOUR.name);
    const carried = run.wear(n1.el, S.wreath, 14, 20, "wreath"), fists = gripOn(X, n1, 14, 20);
    n1.carry = 10;
    await come(X, n1, k.l + 10, F - 40, y, 1, 12);
    await step(X, n1, F - 18, y - RIM);
    n1.carry = null;
    pose(X, n1, 12);
    await rest(X, 700);
    pose(X, n1, 9);
    carried.remove();
    fists.forEach((e) => e.remove());
    const high = run.wear(n1.el, S.wreath, 13, 0, "wreath"), up = gripOn(X, n1, 13, 0);
    await rest(X, 1400);
    const from = onActor(n1, [13 + S.wreath.w / 2, S.wreath.h / 2]);
    high.remove();
    up.forEach((e) => e.remove());
    mark(X, "lamps");
    await fly(X, S.wreath, 0, from, { x: F, y: y + 2 - WREATH_UP - S.wreath.h / 2 }, 450);
    dress(X, k, { wreath: true });
    await rest(X, 400);
    await step(X, n1, F - 42, y);
    pose(X, n1, 19, 1);
    await rest(X, 1100);
    // the lamps, from a basket, along the rim from right to left
    const n2 = alone ? null : man(X, "basket_ben", NEIGHBOUR.name);
    const setter = n2 || n1;
    if (n2) await come(X, n2, k.r - 10, F + 40, y, -1);
    else { await walk(X, n1, F + 40); pose(X, n1, 6, -1); await rest(X, 300); }
    k.s.lampList = [0, 0, 0, 0, 0, 0];
    redraw(X.F);
    for (let i = 5; i >= 0; i--) {
      await walk(X, setter, F + LAMP_X[i] + 13);
      pose(X, setter, 7, -1);
      await rest(X, 200);
      await fly(X, lampArt(S, X.P, 1), 0, hand(setter, "low"), { x: F + LAMP_X[i], y: y - RIM - 3 }, 300);
      setLamp(X, k, i, 1);
      await rest(X, 250);
    }
    await rest(X, 700);
    dress(X, k, { lamps: 1, lampList: null });
    // a tub each; alone, the one on the left first and then the other on top of it
    const take = async (a, i, dx, dir, top) => {
      await walk(X, a, F + dx - dir * 9);
      pose(X, a, 5, dir);
      await rest(X, 500);
      k.s.gone = (k.s.gone || 0) | (1 << i);
      redraw(X.F);
      const to = () => onActor(a, [27, top + 7]);
      pose(X, a, 12, dir);
      await fly(X, S.tub, 0, { x: F + dx, y: y + 2 - S.tub.h / 2 }, to(), 350);
      run.wear(a.el, S.tub, 19, top, `tub${i}`);
      a.carry = 10;
      await rest(X, 300);
    };
    const lift = async (a, i, dx, dir, off) => { await take(a, i, dx, dir, 21); await go(X, a, off); };
    if (n2) await Promise.all([lift(n1, 0, -62, -1, k.l + 10), lift(n2, 1, 58, 1, k.r - 10)]);
    else { await take(n1, 0, -62, -1, 21); await take(n1, 1, 58, 1, 11); await go(X, n1, k.r - 10); }
    dress(X, k, { tubs: false, gone: 0 });
    return true;
  },
  // a look, a loose end tucked in; the child's hand in the water
  async tend(X, k) {
    const { C, S, run, P } = X, F = k.cx, y = k.y, alone = k.i || k.narrow;
    const n = man(X, k.i ? "cla" : "ben", NEIGHBOUR.name), child = alone ? null : man(X, "child", "bf-child");
    await Promise.all([come(X, n, k.l + 10, F - 37, y, 1), child && come(X, child, k.r - 10, F + 40, y, -1)].filter(Boolean));
    if (k.s.end) dress(X, k, { end: 0, slip: true });
    n.speed = 22;
    pose(X, n, 6, 1);
    const at = (x) => C.at(n, x, y);
    await $(C.move(n.el, [at(F - 40), at(F - 52)], 600));
    n.x = F - 52;
    pose(X, n, 19, 1);
    await rest(X, 1000);
    await walk(X, n, F - 42);
    await tieEnd(X, k, n);
    await rest(X, 600);
    if (P.hot) {
      await walk(X, n, F - 36);
      for (let i = 0; i < 8; i++) { pose(X, n, i % 2 ? 22 : 21, 1); if (i % 3 === 0) splash(X, F - 24, y - 17, 3); await rest(X, 350); }
    }
    if (child) {
      await walk(X, child, F + 35);
      pose(X, child, 15, -1);
      await rest(X, 900);
      if (P.hot) splash(X, F + 24, y - 18, 8);
      await rest(X, P.hot ? 700 : 200);
      for (let i = 0; i < 8; i++) {
        pose(X, child, i % 2 ? 7 : 16, -1);
        if (!(i % 2)) splash(X, child.x - 9, y - 22, 4);
        await rest(X, 200);
      }
      pose(X, child, 6, -1);
    }
    pose(X, n, 6, 1);
    await rest(X, 800);
    await Promise.all([go(X, n, k.l + 10), child && go(X, child, k.r - 10)].filter(Boolean));
    return true;
  },
  // the lamps lit one by one as a hand reaches each
  async lighting(X, k) {
    const { C, S } = X, F = k.cx, y = k.y;
    const n = man(X, k.i ? "cla" : "ben", NEIGHBOUR.name);
    k.s.lampList = [1, 1, 1, 1, 1, 1];
    redraw(X.F);
    await come(X, n, k.l + 10, F - 42, y, 1);
    await rest(X, 700);
    n.speed = 24;
    for (let i = 0; i < 6; i++) {
      await walk(X, n, F + LAMP_X[i] - 13);
      pose(X, n, 7, 1);
      await rest(X, 500);
      if (!i) mark(X, "lighting");
      setLamp(X, k, i, 2);
      await rest(X, 400);
    }
    dress(X, k, { lamps: 2, lampList: null });
    pose(X, n, 6, 1);
    n.speed = X.P.speed;
    await walk(X, n, F - 44);
    pose(X, n, 6, 1);
    X.listen[k.i] = n;
    return true;
  },
  // Sunday at dawn: the lamps put out one by one with a cap on a stick
  async snuff(X, k) {
    const F = k.cx, y = k.y;
    const n = man(X, k.i ? "snuff_cla" : "snuff_ben", NEIGHBOUR.name);
    k.s.lampList = [2, 2, 2, 2, 2, 2];
    redraw(X.F);
    await come(X, n, k.l + 10, F - 46, y, 1);
    n.speed = 22;
    for (let i = 0; i < 6; i++) {
      pose(X, n, 6, 1);
      await walk(X, n, F + LAMP_X[i] - 11);
      pose(X, n, 8, 1);
      await rest(X, 350);
      pose(X, n, 7, 1);
      await rest(X, 800);
      if (!i) mark(X, "snuff");
      setLamp(X, k, i, 1);
      await rest(X, 250);
      pose(X, n, 8, 1);
      await rest(X, 250);
    }
    dress(X, k, { lamps: 1, lampList: null });
    n.speed = X.P.speed;
    await go(X, n, k.r - 10);
    return true;
  },
  // Sunday morning: the flowers watered from the can, the old man comes to look
  async fresh(X, k) {
    const F = k.cx, y = k.y;
    const n = man(X, k.i ? "can_cla" : "can_ann", NEIGHBOUR.name);
    n.carry = 17;
    await come(X, n, k.r - 10, F + 40, y, -1, 6);
    const old = k.i ? null : man(X, "stick", "bf-oldman", { speed: 30 });
    if (old) old.still = null;
    const pour = async () => {
      pose(X, n, 8, -1);
      for (let i = 0; i < 9; i++) { drops(X, F + 21, y - 23, 3); await rest(X, 500); }
      pose(X, n, 6, -1);
      await rest(X, 600);
      n.carry = 17;
      await go(X, n, k.r - 10);
    };
    const look = async () => {
      if (!old) return;
      await rest(X, 1200);
      await come(X, old, k.l + 10, F - 46, y, 1, 6);
      old.el.sq.style.transformOrigin = "50% 100%";
      await $(X.C.move(old.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(7deg)" }], 600));
      await rest(X, 3500);
      await $(X.C.move(old.el.sq, [{ transform: "rotate(7deg)" }, { transform: "rotate(0deg)" }], 400));
      await go(X, old, k.l + 10);
    };
    await Promise.all([pour(), look()]);
    return true;
  },
};

// ---- the musicians
const BAND = ["singer", "guitar", "accord"];
const PLAY = (a) => (a.el.dataset.who === "singer" ? [6, 9] : [9, 10]);
async function play(X, band, dir, ms) {
  const t0 = performance.now();
  for (let i = 0; performance.now() - t0 < ms; i++) {
    band.forEach((a, j) => {
      const f = PLAY(a)[(i + j) % 2];
      pose(X, a, f, dir);
      if ((i + j * 2) % 4 === 0) rise(X.run, X.run.stage, X.S.note, a.x + dir * 8, a.y - 48, { up: 24, dx: dir * 8, clear: true, cls: "bf-note" });
    });
    await rest(X, 420);
  }
  band.forEach((a) => pose(X, a, 6, dir));
  return true;
}
const placesFor = (k, n) => (k.s2 ? [...PLACE.slice(0, n)].reverse() : PLACE.slice(0, n)).map((d) => k.cx + k.side * d);
function bandOf(X, k) {
  const band = BAND.slice(0, k.narrow ? 2 : 3).map((w) => man(X, w, `bf-${w === "guitar" ? "guitarist" : w === "accord" ? "accordionist" : w}`));
  return band;
}
// in from the card's edge on their side, to their places
async function bandIn(X, k, band) {
  const xs = placesFor(k, band.length), from = k.side > 0 ? k.r - 8 : k.l + 8;
  await block(X, band, xs, k.y, k.l + 6, k.r - 6, from, -k.side);
  band.forEach((a) => pose(X, a, 6, -k.side));
  return true;
}
const bandOff = (X, k, band) => block(X, band, band.map((a) => a.x + k.side * (k.side > 0 ? k.r + 20 - Math.min(...band.map((b) => b.x)) : Math.max(...band.map((b) => b.x)) - k.l + 20)), k.y, k.l + 6, k.r - 6, null, k.side);
// From the first fountain's card to the second's: off the right end, a hop each, on to their places.
async function between(X, k, k2, band) {
  const P = X.P, order = [...band].reverse(); // the outermost first
  const exit = k.r - 14, enter = k2.side < 0 ? k2.l + 14 : k2.r - 14;
  const places = PLACE.slice(0, band.length).map((d) => k2.cx + k2.side * d);
  const total = Math.abs(exit - k.cx) + Math.abs(places[0] - enter) + 60;
  const speed = Math.max(P.speed, total / 22);
  await Promise.all(order.map(async (a, i) => {
    a.speed = speed;
    await rest(X, (i * 34000) / speed);
    a.g = k;
    await walk(X, a, exit);
    a.g = null;
    await $(X.C.jump(a, enter, k2.y, 30, 4, 700));
    a.g = k2;
    await walk(X, a, places[i]);
    pose(X, a, 6, -k2.side);
  }));
  return true;
}
// The serenade: neighbour and child listening at the first fountain, then on to the second.
async function serenade(X, K) {
  const { C, P } = X, k = K[0], F = k.cx, y = k.y;
  const band = bandOf(X, k);
  band.forEach((a) => (a.g = k));
  const n = X.listen[0] || man(X, "ben", NEIGHBOUR.name), child = k.narrow ? null : man(X, "child", "bf-child");
  const jobs = [bandIn(X, k, band)];
  if (!X.listen[0]) jobs.push(come(X, n, k.l + 10, F - 36, y, 1));
  if (child) jobs.push(C.wait(1300).then((ok) => $(ok) && come(X, child, k.l + 10, F - 63, y, 1)));
  await Promise.all(jobs);
  const sway_ = child && X.run.fx(child.el.sq, [{ transform: "rotate(-7deg)" }, { transform: "rotate(7deg)" }], { duration: 800, iterations: Infinity, direction: "alternate" });
  if (child) child.el.sq.style.transformOrigin = "50% 100%";
  await play(X, band, -k.side, playMs(P)[0]);
  if (sway_) sway_.cancel();
  const singer = band[0];
  pose(X, singer, 12);
  await rest(X, P.storm ? 500 : 1000);
  if (!P.storm) {
    for (let i = 0; i < 2; i++) {
      pose(X, n, 13); if (child) pose(X, child, 13);
      await rest(X, 280);
      pose(X, n, 14); if (child) pose(X, child, 14);
      await rest(X, 280);
    }
    pose(X, n, 6); if (child) pose(X, child, 6);
    await rest(X, 400);
  }
  const k2 = K[1];
  const leave = Promise.all([rest(X, 1200).then(() => go(X, n, k.l + 10)), child && rest(X, 900).then(() => go(X, child, k.l + 10))].filter(Boolean));
  leave.catch(() => {});
  if (!k2) { await bandOff(X, k, band); await $(leave); return true; }
  await between(X, k, k2, band);
  const third = man(X, "cla", NEIGHBOUR.name);
  const away = k2.side < 0 ? k2.r - 10 : k2.l + 10;
  await come(X, third, away, k2.cx - k2.side * 34, k2.y, k2.side);
  await play(X, band, -k2.side, playMs(P)[1]);
  await rest(X, 400);
  await Promise.all([bandOff(X, k2, band), go(X, third, away), leave]);
  return true;
}
// The heart: the lamps lit at both fountains, then the three walk in and play.
async function lighting(X, K) {
  await Promise.all(K.map((k) => WORK.lighting(X, k)));
  const k = K[0], band = bandOf(X, k);
  band.forEach((a) => (a.g = k));
  await rest(X, 500);
  await bandIn(X, k, band);
  await play(X, band, -k.side, 4500);
  await Promise.all([bandOff(X, k, band), ...K.map((s, i) => X.listen[i] && go(X, X.listen[i], s.l + 10)).filter(Boolean)]);
  return true;
}

// ---- Sunday's other callers (the first fountain, and on towards the second)
const PEOPLE = {
  async homeward(X, K) {
    const k = K[0], F = k.cx, y = k.y;
    const g = man(X, "case", "bf-guitarist", { speed: 36 }), n = man(X, "ben", NEIGHBOUR.name, { speed: 36 });
    await Promise.all([come(X, g, k.r - 10, F + 46, y, -1), come(X, n, k.l + 10, F - 44, y, 1)]);
    await rest(X, 3200);
    for (let i = 0; i < 2; i++) {
      pose(X, g, 20); pose(X, n, 20);
      await rest(X, 550);
      pose(X, g, 6); pose(X, n, 6);
      await rest(X, 450);
    }
    await rest(X, 600);
    await Promise.all([go(X, g, k.r - 10), go(X, n, k.l + 10)]);
    return true;
  },
  async visit(X, K) {
    const k = K[0], y = k.y, F = k.cx;
    const w = man(X, "visW", "bf-visitor", { speed: 36 }), m = man(X, "visM", "bf-visitor", { speed: 36 });
    await block(X, [w, m], [F + 42, F + 76], (w.g = m.g = k).y, k.l + 6, k.r - 6, k.r - 8, -1);
    pose(X, w, 6, -1); pose(X, m, 6, -1);
    await rest(X, 800);
    pose(X, w, 15, -1);
    await rest(X, 900);
    pose(X, m, 19, -1);
    await rest(X, 2600);
    pose(X, w, 19, -1);
    await rest(X, 1200);
    await onward(X, K, [w, m]);
    return true;
  },
  async stroll(X, K) {
    const k = K[0], y = k.y, F = k.cx;
    const w = man(X, "lovW", "bf-couple", { speed: 26, cycle: 700 }), m = man(X, "lovM", "bf-couple", { speed: 26, cycle: 700 });
    w.g = m.g = k;
    await block(X, [w, m], [F + 40, F + 70], y, k.l + 6, k.r - 6, k.r - 8, -1);
    pose(X, w, 6, -1); pose(X, m, 6, -1);
    await rest(X, 2200);
    await onward(X, K, [w, m]);
    return true;
  },
  async quiet(X, K) {
    const k = K[0], F = k.cx, y = k.y;
    const n = man(X, "ben", NEIGHBOUR.name, { speed: 34 }), old = man(X, "stick", "bf-oldman", { speed: 34 });
    n.g = old.g = k;
    await block(X, [n, old], [F + 44, F + 72], y, k.l + 6, k.r - 6, k.r - 8, -1);
    pose(X, n, 6, -1); pose(X, old, 6, -1);
    await rest(X, 4500);
    await block(X, [n, old], [n.x + k.r - F, old.x + k.r - F], y, k.l + 6, k.r - 6, null, 1);
    return true;
  },
};
// two walk on: to the second fountain where there is one, else off the card
async function onward(X, K, list) {
  const k = K[0], k2 = K[1];
  if (!k2) return block(X, list, list.map((a) => a.x + k.r + 20 - Math.min(...list.map((b) => b.x))), k.y, k.l + 6, k.r - 6, null, 1);
  const order = [...list].reverse(), exit = k.r - 14, enter = k2.side < 0 ? k2.l + 14 : k2.r - 14;
  const far = Math.abs(exit - list[0].x) + Math.abs(k2.cx + k2.side * 78 - enter);
  list.forEach((a) => { a.speed = Math.max(a.speed, far / 22); });
  await Promise.all(order.map(async (a, i) => {
    await rest(X, (i * 34000) / a.speed);
    await walk(X, a, exit);
    a.g = null;
    await $(X.C.jump(a, enter, k2.y, 30, 4, 700));
    a.g = k2;
    await walk(X, a, k2.cx + k2.side * (46 + 32 * i));
    pose(X, a, 19, -k2.side);
  }));
  await rest(X, 1400);
  // back together, so that nobody passes through the other
  const shift = enter - order[0].x;
  await block(X, order, order.map((a) => a.x + shift), k2.y, k2.l + 6, k2.r - 6, null, k2.side);
  return true;
}

// ---- no card wide enough: along the bottom of the screen
async function alongBottom(X) {
  // a crossing takes about half a minute at most, however wide the screen
  const { P } = X, w = innerWidth, y = X.y, pace = (v) => Math.max(v, w / 30);
  const across = async (list, stop, ms) => {
    const dx = (i) => i * 34;
    list.forEach((a, i) => { X.C.place(a, -30 - dx(i), y, 1); a.el.style.opacity = "1"; });
    const legTo = async (x) => { if ((await Promise.all(list.map((a, i) => X.C.walk(a, null, x - dx(i))))).some((v) => !v)) throw STOP; };
    if (stop) { await legTo(stop); await ms(); }
    await legTo(w + 40 + dx(list.length - 1));
  };
  if (P.part === "after") await across([man(X, "stick", "bf-oldman", { speed: pace(46) })]);
  else if (P.c >= 4) {
    const band = BAND.map((n) => man(X, n, `bf-${n === "guitar" ? "guitarist" : n === "accord" ? "accordionist" : n}`, { speed: pace(56) }));
    await across([...band].reverse(), Math.round(w * 0.62), () => play(X, band, 1, 5000));
  } else {
    const a = man(X, "ann", NEIGHBOUR.name, { speed: pace(46) });
    X.run.wear(a.el, X.S.armful, 20, 17, "armful");
    a.carry = 10;
    await across([a]);
  }
  return true;
}

async function brunnenfest(run, ctx) {
  const P = plan(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "bfDate");
  const F = fountainsFor(run, P);
  const scene = sceneOf(P.part, P.c, D.st);
  const settle = () => {
    if (!F) return;
    F.spots.forEach((s) => { const tied = s.s.end === 2; s.s = stateAt(P.part, P.c, D.st); if (tied) s.s.end = 2; if (s.s.tubs && scene === "bring") s.s.full = false; });
    redraw(F);
  };
  settle();
  const cards = F ? DECOR.forPass(run.owner) : [];
  const K = F ? F.spots.map((spot, i) => {
    const c = cards.find((x) => x.el === spot.el), g = c && stageOn(c.width, spot.side);
    return g && { i, cx: Math.round(c.l + g.f), y: c.top - (c.cap ? 2 : 0), l: c.l, r: c.r, narrow: g.narrow, side: spot.side, s2: false, c,
      get s() { return spot.s; } };
  }).filter(Boolean) : [];
  const legs = K.length ? K.map((k) => cardLeg(k.c, 1, 8)) : null;
  try {
    return await castPass(run, { legs, speed: P.speed, cycle: 480, stand: 6 }, async (C) => {
      const X = { run, ctx, P, S, C, D, F, look: LOOKS.of(ctx), listen: [], y: innerHeight - 2 };
      X.g = (a) => { const k = a.g === undefined ? K.find((q) => a.x >= q.l && a.x <= q.r && Math.abs(a.y - q.y) < 20) : a.g; return k ? { c: k.c } : null; };
      if (!K.length) return alongBottom(X);
      if (!(await C.wait(300))) return false;
      await safe(async () => {
        if (scene === "serenade") await serenade(X, K);
        else if (scene === "lighting") await lighting(X, K);
        else if (PEOPLE[scene]) await PEOPLE[scene](X, K);
        else await Promise.all(K.map((k) => WORK[scene](X, k)));
        await rest(X, 600);
      });
      return true;
    });
  } finally { if (F && !run.dead && !run.halted) settle(); }
}

defineSeason({
  id: "brunnenfest-de",
  name: "Brunnenfest",
  since: "0.3.3",
  version: 2,
  aka: ["Wunsiedler Brunnenfest"],
  cultures: ["germany"],
  date: DATE.weekdayOnOrAfter(6, 17, 6),
  region: ["Bavaria"],
  parts: { lead: { days: 0 }, after: { days: 1 } },
  play: brunnenfest,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a neighbour at the fountain", select: '[data-sf-actor="bf-neighbour"]' },
    decor: { name: "the fountain", id: "bf-fountain", min: 1 },
  },
  internals: { ART, BF_PAL, SCENES, ONCE, sceneOf, stateAt, stageOn, plan, playMs, FLOWERS, LAMP_X, sprites },
});
} // end of the show's own code
}
