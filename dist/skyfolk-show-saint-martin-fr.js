// Skyfolk 0.3.6, show file "saint-martin-fr": built from src/seasons/saint-martin-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "saint-martin-fr";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, STOP, actorAt, breath, castPass, defineSeason, diaryOf, evening, follow, fr, grid, lampsLit, lazyArt, line, mirror, onActor, out, pen, pickCard, px, rise, safe, smallHours, stamp, steadyGlowHtml, wearFrame, windOf } = K;
{ // the show's own code
// saint-martin-fr: La Saint-Martin, 10 November in French Flanders (children with glowing beet lanterns find the lost donkey in the dunes and are given buns; the day before, the beets are carved and one waits on a windowsill)
//
// Saint Martin is not drawn and nobody looks like him: the children and the
// donkey carry the legend. The lanterns glow steadily, no flame is seen. No
// umbrellas in this show: one hand holds the lantern, the other the bun or the
// rope, so in rain everybody wears a yellow hooded coat. The scenes at indoor
// things (the table, the sill, the show of lanterns) take no weather but heat.

// ---- art
const SM_PAL = {
  ...PAL,
  1: "#3f6fc0", 2: "#3f8a55", 3: "#7d559c", 4: "#bb443c", 5: "#2a4c8c", 6: "#2a603a", 7: "#563870", 8: "#86302a",
  Y: "#f4cf2c", Z: "#c2930c", H: "#dc5a1c", c: "#d9d2c0", m: "#8e342e", t: "#e8707c",
  q: "#ecd49a", p: "#d98a92", F: "#fff27a", x: "#6b3f34", E: "#2f6b33",
  J: "#2f3d63", j: "#56689a", G: "#8f9197", D: "#66686f", M: "#e0d8cc", R: "#7a3f22",
  P: "#e9d59e", Q: "#d0b77a", T: "#8c9c4c", N: "#dcd8cc", i: "#a6a39a", W: "#8a5a32", L: "#ffcf6a", V: "#5a6b86",
  h: "#f0c264", z: "#d8953a", v: "#7fb4ea", f: "#35a7a0",
};
const SW = 34, SH = 31, MID = 16; // a person's grid: feet on the bottom row, the body's middle at column 16, facing right

// The beet: 13 wide, a stump of leaves, a root. kind: "lit" (cut and glowing), "dark" (cut, unlit), "whole".
// Four faces: each a list of openings [x, y] in the body. A dark edge is cut round each, so the light reads.
const at2 = (x, y) => [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]];
const run = (y, x0, x1) => Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, y]);
const STAR = (x, y) => [[x, y], [x - 1, y + 1], [x, y + 1], [x + 1, y + 1], [x, y + 2]];
const FACES = [
  [...STAR(6, 0), ...at2(2, 3), ...at2(9, 3), ...run(6, 5, 7), ...run(7, 5, 7)], // a star, round eyes, a round mouth
  [...run(2, 3, 3), ...run(3, 2, 4), ...run(2, 9, 9), ...run(3, 8, 10), [3, 5], [9, 5], ...run(6, 4, 8)], // peaked eyes, a smile
  [...run(2, 1, 4), ...run(3, 2, 3), ...run(2, 8, 11), ...run(3, 9, 10), ...run(6, 3, 9), ...run(7, 5, 7)], // half moons, a wide grin
  [...STAR(3, 1), ...STAR(9, 1), [6, 5], ...run(6, 3, 3), ...run(6, 9, 9), ...run(7, 4, 8)], // star eyes and a grin
];
const BODY = [[3, 9], [1, 11], [0, 12], [0, 12], [0, 12], [0, 12], [0, 12], [1, 11], [3, 9]];
function beetRows(kind, face = 0) {
  const g = grid(13, BEET_H), [P, H] = pen(g);
  H(5, 5, 0, "e"); H(7, 7, 0, "e"); H(4, 4, 1, "E"); H(5, 5, 1, "e"); H(6, 6, 1, "E"); H(7, 7, 1, "e"); H(8, 8, 1, "E");
  BODY.forEach(([x0, x1], y) => H(x0, x1, y + 2, y > 4 ? "p" : "q"));
  H(6, 6, 11, "p");
  if (kind !== "whole") {
    const cut = new Set(FACES[face].map(([x, y]) => `${x},${y + 2}`));
    for (const [x, y] of FACES[face]) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if ((g[y + 2 + j] || [])[x + i] > "." && !cut.has(`${x + i},${y + 2 + j}`)) P(x + i, y + 2 + j, "x");
    for (const [x, y] of FACES[face]) P(x, y + 2, kind === "lit" ? "F" : "o");
  }
  return out(g);
}
const BEET_H = 12;
const LEVEL = 21; // the row of a person's grid at which hands meet

// ---- people
// o: coat, dark (its shade, also the arms and the cap), legs, torso (rows), hair, plaits, glasses, big (a coat too large),
// stache, apron, bare (no cap), jumper, night (a night shirt under an open coat)
const PEOPLE = {
  girl: { face: 0, coat: "1", dark: "5", legs: 4, torso: 8, hair: "H", plaits: true },
  tall: { face: 1, coat: "2", dark: "6", legs: 6, torso: 9, hair: "a" },
  small: { face: 2, coat: "3", dark: "7", legs: 3, torso: 7, hair: "b", big: true },
  specs: { face: 3, coat: "4", dark: "8", legs: 4, torso: 7, hair: "k", glasses: true, long: true },
  sleeper: { coat: "3", dark: "7", legs: 3, torso: 7, hair: "b", big: true, bare: true, night: true },
  gran: { coat: "J", dark: "J", legs: 7, torso: 10, hair: "i", stache: true, bare: true, jumper: true },
  neighbour: { coat: "2", dark: "6", legs: 7, torso: 9, hair: "a", apron: true, bare: true, long: true },
};
const topsOf = (o) => { const ty = SH - o.legs - o.torso; return { ty, fy: ty - 5 }; };
// An arm from the shoulder to the hand (two px thick, the hand two by two).
function armOn(g, o, from, to, w) {
  const [ax, ay] = from, [hx, hy] = to, sleeve = w.rain ? "Z" : o.dark === o.coat ? "j" : o.dark;
  const n = Math.max(Math.abs(hx - ax), Math.abs(hy - ay), 1);
  for (let i = 0; i <= n; i++) {
    const x = Math.round(ax + ((hx - ax) * i) / n), y = Math.round(ay + ((hy - ay) * i) / n), ch = w.hot && i > n * 0.45 ? "s" : sleeve;
    px(g, x, y, ch); px(g, x, y + 1, ch);
  }
  for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(g, hx + x, hy + y, "s");
}
// The free hand laid round the lantern against the wind: the arm across, the palm up its side, fingers under it.
function cup(g, o, front, sy, w) {
  const to = front ? 1 : -1, x = front ? 19 : 14;
  armOn(g, o, front ? [13, sy + 2] : [18, sy + 2], [front ? x - 1 : x, sy + 5], w);
  const hand = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5], [3, 5], [4, 5], [5, 5]].map(([i, j]) => [x + to * i, sy + j]);
  for (const [i, j] of hand) for (const [k, l] of [[1, 0], [-1, 0], [0, -1], [0, 1]]) if (g[j + l] && g[j + l][i + k] !== ".") px(g, i + k, j + l, "x");
  for (const [i, j] of hand) px(g, i, j, "s");
}
// One person. a: legs 0..2, front / back (hands, [x, y] from the shoulder line and the grid's columns), head (1 ahead, -1
// turned back), mouth ("m", "o", "tongue"), lean (the upper body px ahead), duck (rows the upper body drops), up (shoulders
// drawn up), lantern ("front" | "back"), beet (held in both arms). w: the weather's flags.
function personRows(o, a, w) {
  const g = grid(SW, SH), [P, H] = pen(g), { ty: ty0, fy: fy0 } = topsOf(o), duck = a.duck || 0, bow = !!a.bow;
  const ty = bow ? ty0 + 4 : ty0 + duck, fy = bow ? 14 : fy0 + duck;
  const lean = bow ? 9 : a.lean || 0, head = a.head || 1, coat = w.rain ? "Y" : o.coat, dark = w.rain ? "Z" : o.dark;
  const hx = (x) => (head > 0 ? x : 2 * MID - 1 - x) + lean + (lean > 2 ? 1 : 0);
  const hp = (x, y, ch) => P(hx(x), y, ch), hh = (x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) hp(x, y, ch); };
  // legs
  const top = ty0 + o.torso, step = a.legs === 1 ? 2 : a.legs === 2 ? -1 : 0;
  for (let y = top; y < SH; y++) {
    const k = (y - top) / Math.max(1, SH - 1 - top), boot = y >= SH - 2;
    const ch = boot ? (o.night ? "l" : "k") : o.night ? "w" : "V";
    const l = Math.round(13 - step * k), r = Math.round(17 + step * k);
    H(l, l + 1 + (boot ? 1 : 0), y, ch); H(r, r + 1 + (boot ? 1 : 0), y, ch);
  }
  // the coat
  const bot = o.big ? SH - 3 : o.long || w.rain ? top + 1 : top - 1;
  if (bow) { // the back bent from the hips to the shoulders, forward and down
    for (let y = 14; y < top + 1; y++) for (let x = 8; x < 28; x++) {
      const t = Math.max(0, Math.min(1, ((x - 15) * 7 + (y - top) * -5) / 74));
      if (Math.hypot(x - 15 - 7 * t, y - top + 5 * t) <= 3.6) P(x, y, x % 2 === 0 && y % 2 === 0 ? "j" : coat);
    }
  }
  for (let y = ty; y <= bot && !bow; y++) {
    const k = (y - ty) / Math.max(1, bot - ty), d = Math.round(lean * (1 - k)), wide = o.big ? 2 : 0;
    const flare = w.wind && k > 0.45 ? Math.round((k - 0.45) * 6) : 0, edge = y === ty ? 1 : 0;
    H(12 - wide - flare + d + edge, 19 + wide + d - edge, y, coat);
    P(12 - wide - flare + d + edge, y, dark);
    if (o.jumper && !w.rain && y % 2 === 0) for (let x = 13; x <= 18; x += 2) P(x + d, y, "j");
    if (o.night) { H(15 + d, 18 + d, y, "w"); }
    else if (w.hot && !o.jumper) H(17 + d, 18 + d, y, "w");
    else if (!o.jumper && !o.apron && y > ty && y % 3 === 0) P(18 + d, y, dark);
    if (o.apron && y > ty + 2) H(14 + d, 19 + d, y, "u");
    if (o.apron && y === ty + 2) { H(12 + d, 19 + d, y, "u"); }
  }
  if (o.night) for (let y = bot + 1; y < SH - 2; y++) H(13, 19, y, "w");
  if (o.apron) for (let y = bot + 1; y < SH - 3; y++) H(14, 19, y, "u");
  // the head
  const up = a.up ? 1 : 0;
  for (let y = fy + up; y < fy + 5 + up; y++) {
    const r = y - fy - up;
    hh(r === 4 ? 13 : 12, r === 4 || r === 0 ? 18 : 19, y, "s");
    if (r < 4) hp(12, y, o.hair);
    if (r < 2) hp(13, y, o.hair);
  }
  const ey = fy + 2 + up;
  hp(15, ey, "k"); hp(18, ey, "k");
  if (a.mouth === "o") hp(15, ey - 1, "k"), hp(18, ey - 1, "k");
  if (a.mouth === "copy") for (const x of [14, 15, 17, 18]) hp(x, ey, "k"), hp(x, ey - 1, "k"); // the lantern's round eyes
  if (o.glasses) { for (const x of [14, 16, 17, 19]) hp(x, ey, "D"); hp(15, ey + 1, "D"); hp(18, ey + 1, "D"); }
  const my = fy + 4 + up;
  if (o.stache) { hh(14, 20, my - 1, "n"); hp(17, my, "m"); }
  else if (a.mouth === "o") { hh(16, 17, my - 1, "m"); hh(16, 17, my, "m"); }
  else if (a.mouth === "copy") { hh(15, 17, my - 1, "m"); hh(15, 17, my, "m"); }
  else if (a.mouth === "tongue") { hh(15, 17, my, "m"); hp(18, my, "t"); hp(19, my, "t"); }
  else hh(16, 17, my, "m");
  if (w.rain) { // the hood
    hh(13, 18, fy - 2 + up, "Y"); hh(12, 19, fy - 1 + up, "Y"); hh(11, 20, fy + up, "Y");
    for (let y = fy + 1 + up; y <= fy + 4 + up; y++) { hp(11, y, "Y"); hp(12, y, "Y"); hp(20, y, "Y"); }
    hh(14, 18, fy + up, "Z");
  } else if (o.bare) {
    hh(13, 18, fy - 1 + up, o.hair); hh(12, 16, fy + up, o.hair);
    if (o.apron) { hh(10, 12, fy - 1 + up, o.hair); hh(10, 11, fy + up, o.hair); }
  } else {
    hh(14, 17, fy - 3 + up, dark); hh(13, 18, fy - 2 + up, coat); hh(12, 19, fy - 1 + up, coat); hp(20, fy - 1 + up, dark);
  }
  if (o.long && !o.apron && !w.rain) for (let y = fy + up; y <= fy + 6 + up; y++) { hp(11, y, o.hair); hp(12, y, o.hair); }
  if (o.plaits) { // two red plaits with a tie
    const n = 7;
    for (let i = 0; i < n; i++) {
      const x = w.wind ? 11 - i : 11 - (i > 3 ? 1 : 0), y = fy + 2 + up + (w.wind ? Math.floor(i / 3) : i);
      const ch = i === n - 2 ? "w" : "H";
      hp(x, y, ch); hp(x - (w.wind ? 0 : 1), y + (w.wind ? 1 : 0), ch);
      if (!w.wind && !w.rain) { hp(20, y, ch); if (i > 1) hp(21, y, ch); }
    }
  }
  if (w.cold) { // a thick scarf up to the chin, the mouth free
    hh(11, 20, fy + 5 + up, "f"); hh(11, 20, fy + 6 + up, "f"); hp(13, fy + 7 + up, "f");
    for (let y = fy + 7 + up; y <= fy + 9 + up; y++) { hp(11, y, "f"); hp(12, y, "f"); }
  }
  if (w.snow) { const y = w.rain ? fy - 2 + up : fy - (o.bare ? 1 : 3) + up; hh(14, 17, y, "n"); hp(13, y + 1, "n"); hp(18, y + 1, "n"); }
  if (a.up) for (const x of [9, 10, 11, 20, 21, 22]) for (let y = fy + (x < 10 || x > 21 ? 3 : 2); y <= fy + 6; y++) P(x, y, x === 9 || x === 22 ? dark : coat); // the shoulders drawn up round the head
  // arms and what they hold
  const sy = ty + 1 - up, at = (p) => [p[0], p[1] == null ? LEVEL : sy + p[1]];
  if (a.lantern) {
    const front = a.lantern === "front", lx = front ? 20 : 1, hand = front ? [25, sy - 7] : [6, sy - 7];
    armOn(g, o, front ? [18 + lean, sy] : [13 + lean, sy], hand, w);
    for (let y = sy - 5; y < sy - 3; y++) P(hand[0] + 1, y, "x");
    beetRows("lit", o.face || 0).forEach((r, j) => [...r].forEach((c, i) => c !== "." && P(lx + i, sy - 4 + j, c)));
    if (w.rain) for (const [x, y] of [[2, 3], [10, 2], [1, 7], [11, 8], [4, 9]]) P(lx + x, sy - 4 + y, "v");
    if (w.wind && !a.front && !a.back) cup(g, o, front, sy, w);
  }
  if (a.beet) {
    beetRows("whole").forEach((r, j) => [...r].forEach((c, i) => c !== "." && P(17 + i, sy - 4 + j, c)));
    armOn(g, o, [15, sy], [20, sy + 5], w); armOn(g, o, [13, sy], [28, sy + 4], w);
  }
  if (a.front) armOn(g, o, [18 + lean, sy], at(a.front), w);
  if (a.shake) armOn(g, o, [18 + lean, sy], [a.shake, LEVEL], w);
  if (a.back) armOn(g, o, bow ? [19, sy + 1] : [13 + lean, sy], bow ? [11, sy + 3] : at(a.back), w);
  const cupped = w.wind && a.lantern && !a.front && !a.back;
  if (!a.front && !a.shake && !a.beet && a.lantern !== "front" && !cupped) armOn(g, o, [18 + lean, sy], [20 + lean, sy + 6], w);
  if (!a.back && !a.beet && a.lantern !== "back" && !cupped) armOn(g, o, [12 + lean, sy], [9 + lean, sy + 6], w);
  return out(g);
}

// The children's frames.
const L = "front", B = "back";
const KID = [
  { lantern: L }, { lantern: L, legs: 1, mouth: "o" }, { lantern: L }, { lantern: L, legs: 2, mouth: "o" },
  { lantern: L, back: [6, -11], mouth: "o" },          // 4 the free arm thrown up
  { lantern: B, front: [19, -6] },                     // 5 a hand shading the eyes (the lantern in the other)
  { lantern: L, head: -1, back: [5, 6] },              // 6 looking behind her own back
  { lantern: L, duck: 3, lean: 3, back: [15, 9] },     // 7 bent under the grass
  { lantern: L, head: -1, back: [3, 0], mouth: "o" },  // 8 pulling the sleeve of the one behind
  { lantern: L, back: [4, 3] }, { lantern: L, back: [4, 3], legs: 1 }, { lantern: L, back: [4, 3], legs: 2 }, // 9-11 the rope
  { lantern: B }, { lantern: B, front: [25, null] }, { lantern: B, front: [21, -3], mouth: "o" }, // 12 stand, 13 take, 14 eat
  { lantern: B, front: [25, null], head: -1 },         // 15 looking back over the shoulder
  { lantern: B, front: [26, -3], up: true },           // 16 the shrug
  { lantern: B, front: [22, -3], lean: 1, duck: 1 },   // 17 sniffing
  { lantern: B, mouth: "o" },                          // 18 surprised
  {}, { front: [30, null], mouth: "o" },               // 19 arms down, 20 shaking hands
  { beet: true }, { beet: true, legs: 1 }, { beet: true, legs: 2 }, // 21-23 a beet in both arms
  { lantern: B, front: [25, 5], mouth: "o" },          // 24 the sleeve pulled (from in front)
  { lantern: B, front: [27, 0], mouth: "o" },          // 25 pulling the sleeve of the one in front
  { lantern: L, head: -1, back: [5, 2], mouth: "o" },  // 26 the sleeve pulled (from behind)
  { front: [25, null], back: [6, -6] },                // 27 the lantern set down, a bun in hand
  { front: [29, 2], back: [21, 2] },                   // 28 a bun in both hands
  { front: [31, 2], back: [18, 2], mouth: "o" },       // 29 broken in two
  { front: [25, null], back: [19, 3] },                // 30 one half held out on the open palm
  { back: [15, -2], mouth: "o" },                      // 31 eating the other half
  { lantern: B, legs: 1 }, { lantern: B, legs: 2 },    // 32-33 a step aside
];
const K = { stand: 0, cheer: 4, shade: 5, behind: 6, crouch: 7, pull: 8, rope: 9, back: 12, take: 13, eat: 14, look: 15, shrug: 16, sniff: 17, oh: 18, plain: 19, shake: 20, beet: 21, tugged: 24, pullOn: 25, tuggedBack: 26, set: 27, two: 28, broke: 29, feed: 30, own: 31, aside: 32 };
const HB = [10, 6];
const GRAN = [
  { front: [11, 6], back: HB }, { front: [11, 6], back: HB, legs: 1 }, { front: [11, 6], back: HB }, { front: [11, 6], back: HB, legs: 2 },
  { back: HB, bow: true }, { shake: 29, back: HB },
];
const NEIGH = [
  { back: [7, 4] }, { back: [7, 4], legs: 1 }, { back: [7, 4] }, { back: [7, 4], legs: 2 },
  { back: [7, 4] }, { back: [7, 4], front: [25, null] },
];
const SLEEP = [{}, { legs: 1 }, {}, { legs: 2 }, { lean: 4, duck: 1 }, { lean: 4, duck: 1, mouth: "copy" }];
const BASKET = [".....WWWWW.....", "...WW.....WW...", "..W.........W..", ".hzh.hzh.hzhzh.", "WWWWWWWWWWWWWWW", "WlWlWlWlWlWlWlW", ".WlWlWlWlWlWlW.", "..WWWWWWWWWWW.."];
const personSheet = (who, frames, w) => frames.map((a) => {
  const rows = personRows(PEOPLE[who], a, w);
  return who === "neighbour" ? stamp(rows, BASKET, 0, topsOf(PEOPLE[who]).ty + 4) : rows;
});

// ---- the donkey, facing right: 46 x 28, its middle column 23, hooves on the bottom row
const DW = 46, DH = 28;
function donkeyRows(pose, w) {
  const g = grid(DW, DH), [P, H] = pen(g);
  const oval = (cx, cy, rx, ry, ch) => { for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) P(x, y, ch); };
  const thick = (x0, y0, x1, y1, ch, n) => { for (let i = 0; i < n; i++) line(g, x0 + i, y0, x1 + i, y1, ch); };
  const sw = pose === "walkA" ? 2 : pose === "walkB" ? -2 : 0;
  {
    for (const [x, d, ch] of [[11, -sw, "D"], [26, sw, "D"], [8, sw, "G"], [23, -sw, "G"]]) {
      thick(x, 18, x + d, 27, ch, 3);
      H(x + d, x + d + 2, 26, "k"); H(x + d, x + d + 2, 27, "k");
    }
    thick(6, 13, 3, 21, "D", 2); H(2, 4, 22, "k"); H(3, 4, 23, "k");
    oval(17, 16, 12.5, 5.5, "G"); H(10, 24, 20, "M"); H(12, 22, 21, "M");
  }
  // the head's top left: reaching forward, lowered to look, thrown up to bray
  const [hx, hy] = { reach: [33, 10], down: [31, 15], bray: [30, 6] }[pose] || [30, 9];
  // one neck in every pose, as thick as the head, from the shoulder into it; the mane along its top
  const sx = 24, sy = 15, vx = hx + 2 - sx, vy = hy + 3 - sy, len = Math.hypot(vx, vy);
  for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) {
    const t = Math.max(0, Math.min(1, ((x - sx) * vx + (y - sy) * vy) / (len * len)));
    const d = Math.hypot(x - sx - vx * t, y - sy - vy * t), above = (x - sx) * vy - (y - sy) * vx > 0;
    if (d <= 3.3) P(x, y, above && d > 1.9 && t > 0.05 ? "D" : "G");
  }
  for (let y = 0; y < 6; y++) H(hx + (y === 0 || y === 5 ? 1 : 0), hx + 6, hy + y, "G");
  // muzzle
  const up = pose === "bray" ? -2 : 0;
  for (let y = 1; y < 6; y++) H(hx + 6, hx + (y === 1 || y === 5 ? 8 : 9), hy + y + up, "M");
  P(hx + 8, hy + 2 + up, "k");
  if (pose === "bray") { for (let y = 5; y < 8; y++) H(hx + 5, hx + 9, hy + y - 2, y === 6 ? "t" : "x"); H(hx + 4, hx + 8, hy + 6, "M"); }
  else H(hx + 6, hx + 8, hy + 4, "D");
  P(hx + 3, hy + 2, "k"); P(hx + 4, hy + 2, "k"); P(hx + 3, hy + 1, "n");
  // the long ears
  const flick = pose === "flick" ? 3 : 0;
  const ear = (x, lean, ch) => { for (let i = 0; i < 9; i++) { const xx = x + Math.round((lean * i) / 8), y = hy - i; H(xx + (i === 8 ? 1 : 0), xx + (i === 8 ? 1 : 2), y, ch); if (i > 1 && i < 7 && ch === "G") P(xx + 1, y, "M"); } };
  ear(hx - 1, -3 - flick, "D"); ear(hx + 2, 1 + flick * 0, "G");
  // the rope halter
  line(g, hx + 6, hy + up + 1, hx + 6, hy + 5 + up, "R"); line(g, hx + 1, hy + 1, hx + 6, hy + 4 + up, "R"); line(g, hx + 1, hy + 1, hx + 1, hy + 5, "R");
  if (w.snow) { H(hx, hx + 3, hy - 1, "n"); H(hx + 1, hx + 2, hy - 2, "n"); H(10, 20, 10, "n"); H(12, 18, 11, "n"); }
  return out(g);
}
const DONKEY = ["walkA", "stand", "walkB", "stand", "bray", "reach", "flick", "down"];
const D = { stand: 1, bray: 4, reach: 5, flick: 6, down: 7 };

// ---- things
// The dune: asymmetric, its crest at column CREST, with tufts of long grass.
const DUNE_H = 33, CREST = 33, DUNE_W = 76, LOW_W = 69; // the lower dune ends sooner, inside a narrow card
const duneHeight = (col, tall = DUNE_H, right = DUNE_W - CREST) => { const d = col < CREST ? (CREST - col) / 33 : (col - CREST) / right; return d >= 1 ? 0 : tall * (1 - d ** 2.3); };
function duneRows(tall, w, wide = DUNE_W) {
  const g = grid(wide, tall + 6), [P] = pen(g), H0 = tall + 5;
  for (let x = 0; x < wide; x++) {
    const h = Math.round(duneHeight(x, tall, wide - CREST));
    for (let i = 0; i <= h; i++) P(x, H0 - i, w.snow && i >= h - 2 ? "n" : (x > CREST + 3 && (x + i) % 9 < 4) || (i % 8 === 3 && x % 7 < 4) ? "Q" : "P");
  }
  for (const x of [6, 17, 44, 55, wide - 10]) {
    const y = H0 - Math.round(duneHeight(x, tall, wide - CREST)) + 1;
    for (const [a, b] of [[-3, -3], [-1, -5], [1, -4], [3, -2]]) line(g, x, y, x + (w.wind ? a - 4 : a), y + (w.wind ? Math.round(b * 0.6) : b), "T");
  }
  return out(g);
}
const TUFT = ["..T...T...", "T..T.T..T.", ".T.T.T.T..", ".TT.TTT.T.", "..TTTTTTT."];
function tableRows(w) {
  const g = grid(w, 7), [P, H] = pen(g);
  H(0, w - 1, 0, "N"); H(0, w - 1, 1, "N"); H(0, w - 1, 2, "N");
  for (let x = 2; x < w - 4; x += 8) { H(x, x + 3, 1, "i"); H(x + 4, x + 5, 2, "i"); }
  for (let x = 1; x < w - 1; x += 5) H(x, x + 2, 3, "N");
  for (const x of [3, w - 5]) for (let y = 3; y < 7; y++) H(x, x + 1, y, "W");
  return out(g);
}
const CAT_C = ["..q.......q..", "..qq.....qq..", "..qqqqqqqqq..", ".qqqqqqqqqqq.", "qqqxqqqqqxqqq", "qqqqqqtqqqqqq", "qqqqqxqxqqqqq", "ppppppppppppp", "ppppppppppppp", "ppppppppppppp", ".ppppppppppp.", "...ppppppp..."];
const CAT_W = [
  ["........q.q", "........qqq", "q.......qxq", "q......qqqt", ".qqqqqqqqq.", ".ppppppppp.", ".p.p...p.p.", ".p.p...p.p."],
  ["........q.q", "........qqq", ".q......qxq", "..q....qqqt", ".qqqqqqqqq.", ".ppppppppp.", "..pp....pp.", "..p.p..p.p."],
];
const catRows = (f) => { const g = out(grid(13, 12)); return f < 2 ? stamp(g, CAT_W[f], 1, 4) : stamp(g, CAT_C, 0, 0); };
const beetsRows = () => {
  let g = stamp(out(grid(82, 19)), tableRows(82), 0, 12);
  for (let i = 0; i < 4; i++) g = stamp(g, beetRows("whole"), 1 + i * 14, 0);
  return g;
};
// The carving, one picture: the grandfather left, the girl right, the table and the beet between them.
const CW = 62, CH = 33;
function carveRows(f, w) {
  const gran = personRows(PEOPLE.gran, {}, w), girlA = { mouth: f < 4 ? "tongue" : "m" };
  const strip = (rows, o) => { const t = topsOf(o).ty; return rows.map((r, y) => (y > t && y < t + 9 ? r.split("").map((c, x) => (x < 12 || x > 19 ? "." : c)).join("") : r)); };
  const girl = mirror(strip(personRows(PEOPLE.girl, girlA, w), PEOPLE.girl));
  let g = out(grid(CW, CH));
  const GX = 12; // he stands behind the table at her side, so that his arm to her hand is short
  g = stamp(g, strip(gran, PEOPLE.gran), GX, CH - SH);
  g = stamp(g, girl, 28, CH - SH);
  g = stamp(g, tableRows(30), 16, CH - 7);
  g = g.map((r) => r.split(""));
  const [P, H] = pen(g), gy = CH - SH + topsOf(PEOPLE.gran).ty + 1, ky = CH - SH + topsOf(PEOPLE.girl).ty + 1;
  const G = PEOPLE.gran, K0 = PEOPLE.girl, gs = [GX + 18, gy], ks = [42, ky];
  const beet = (kind, x, y, from = 0) => beetRows(kind).forEach((r, j) => j >= from && [...r].forEach((c, i) => c !== "." && P(x + i, y + j, c)));
  // a star with points: the outline she cuts, then cut through
  const STAR7 = ["...x...", "..xxx..", "xxxxxxx", ".xxxxx.", ".xx.xx.", ".x...x."];
  const starAt = (sx, sy, ch, rows = STAR7) => rows.forEach((r, j) => [...r].forEach((c, i) => c !== "." && P(sx + i, sy + j, ch)));
  const hand = (x, y) => { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x + i, y + j, "s"); };
  if (f < 6 || f === 8) {
    const bx = 24, by = CH - 7 - BEET_H, cutting = f === 4 || f === 5 || f === 8;
    // his other hand: the arm passes behind the beet
    if (!cutting) armOn(g, G, gs, [36, by + 8], w);
    beet("whole", bx, by, 3); // the top cut off, hollow inside
    H(bx + 2, bx + 10, by + 2, "x"); H(bx + 3, bx + 9, by + 3, "x");
    if (f === 4) starAt(bx + 3, by + 5, "o", ["...x...", "..xxx..", "...x..."]);
    if (f === 5) starAt(bx + 3, by + 5, "o", STAR7.slice(0, 4));
    if (f === 8) starAt(bx + 3, by + 5, "o");
    armOn(g, G, [gs[0] - 6, gs[1]], [23, by + 7], w);
    if (!cutting) {
      hand(35, by + 8);
      const lift = f === 1 ? 4 : 0, tip = [31, by + 3 - lift];
      armOn(g, K0, ks, [37, by - lift - 1], w);
      line(g, 37, by - lift, tip[0], tip[1], "D");
      H(tip[0] - 2, tip[0], tip[1], "n"); H(tip[0] - 2, tip[0], tip[1] + 1, "D");
      if (f === 1) { H(tip[0] - 2, tip[0], tip[1] - 1, "q"); P(tip[0] - 1, tip[1] - 2, "p"); }
    } else {
      // she cuts from the beet's side; his arm goes down and forward from his shoulder, his hand on hers
      const tip = [33, by + (f === 4 ? 7 : f === 5 ? 8 : 9)], hx = 37, hy = by + 6;
      line(g, hx, hy + 1, tip[0], tip[1], "n"); line(g, hx + 1, hy + 1, tip[0] + 1, tip[1], "D"); line(g, hx, hy + 1, hx - 1, hy + 2, "W");
      armOn(g, K0, ks, [hx, hy], w);
      armOn(g, G, gs, [hx - 1, hy - 2], w);
      H(hx - 1, hx + 2, hy, "s"); H(hx - 1, hx + 2, hy + 1, "s"); // her fingers round the handle
      H(hx - 1, hx + 2, hy - 1, "p"); H(hx - 1, hx + 2, hy - 2, "s"); // his palm over them
    }
    H(15, 19, CH - 8, "q"); H(16, 18, CH - 9, "e"); // the lid beside it
    // the curl of beet: flying, then on his moustache
    const curl = (x, y) => { H(x, x + 2, y, "q"); P(x - 1, y + 1, "q"); P(x - 1, y + 2, "p"); P(x, y + 3, "p"); P(x + 1, y + 2, "p"); };
    if (f === 2) curl(23, by - 6);
    if (f >= 3) { const y = CH - SH + topsOf(G).fy + 3; H(GX + 19, GX + 21, y - 1, "q"); P(GX + 21, y, "q"); P(GX + 21, y + 1, "p"); P(GX + 20, y + 1, "p"); } // it hangs on the end of his moustache
  } else { // she holds it up before her face and looks at him through the star
    const fy = CH - SH + topsOf(K0).fy, bx = 36, by = fy - 6;
    beet("whole", bx, by);
    for (const [i, j] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) starAt(bx + 3 + i, by + 4 + j, "x");
    starAt(bx + 3, by + 4, "s");
    P(bx + 6, by + 6, "k"); P(bx + 7, by + 6, f === 7 ? "s" : "k");
    armOn(g, K0, [ks[0] - 3, ks[1]], [bx - 1, by + 8], w);
    armOn(g, K0, ks, [bx + 11, by + 8], w);
    armOn(g, G, [gs[0] - 6, gs[1]], [GX + 9, gy + 7], w);
    armOn(g, G, gs, [GX + 22, gy + 7], w);
    const y = CH - SH + topsOf(G).fy + 3; H(GX + 19, GX + 21, y - 1, "q"); P(GX + 21, y, "q"); P(GX + 21, y + 1, "p"); P(GX + 20, y + 1, "p"); // the curl, still there
  }
  return out(g);
}
// The window and its stone sill (sticking out to the left), the finished lantern on it.
function windowRows() {
  const g = grid(30, 34), [P, H] = pen(g);
  for (let y = 0; y < 24; y++) H(8, 29, y, y < 2 || y > 21 ? "W" : "V");
  for (let y = 2; y < 22; y++) { H(8, 9, y, "W"); H(28, 29, y, "W"); H(18, 19, y, "W"); }
  H(10, 27, 11, "W");
  for (let y = 4; y < 9; y++) { P(12, y, "g"); P(22, y, "g"); }
  H(0, 29, 24, "M"); H(0, 29, 25, "G"); H(1, 29, 26, "D");
  for (let y = 27; y < 34; y++) H(5, 29, y, y % 3 === 0 ? "d" : "r");
  beetRows("lit").forEach((r, j) => [...r].forEach((c, i) => c !== "." && P(i + 1, 24 - BEET_H + j, c)));
  return out(g);
}
function doorRows() {
  const g = grid(26, 36), [P, H] = pen(g);
  for (let y = 0; y < 36; y++) H(0, 25, y, y % 4 === 0 ? "d" : "r");
  for (let y = 4; y < 36; y++) H(3, 22, y, "W");
  for (let y = 6; y < 36; y++) { H(5, 20, y, "L"); H(5, 6, y, "F"); }
  for (let y = 6; y < 36; y++) H(17, 20, y, "a");
  P(17, 21, "y");
  return out(g);
}
const NOTE = [".......", "...FF..", "...F.F.", "...F...", ".FFF...", ".FFF...", "......."]; // light, with a dark edge: seen on any card
const BRAY = [".......", ".F.....", "..F..F.", "....F..", ".FF....", "....F..", "..F..F.", ".F.....", "......."];
const BUN3 = [".hh.hh.hh", "hzzzhzzzz", "zzzazzazz", ".za.za.za"];
// whole, two balls, one ball, and the two halves of a broken one
const BUNS = [BUN3, BUN3.map((r) => "." + r.slice(0, 6) + ".."), BUN3.map((r) => "..." + r.slice(0, 3) + "..."), BUN3.map((r) => ".." + r.slice(0, 5) + ".."), BUN3.map((r) => ".." + r.slice(4) + "..")];
const PUFFS = [[".vv..", "vnnv.", "vnnnv", ".vvv."]];
const STEAM = [["n..n.", ".n..n", "n..n."]];

const art = (frames, o) => ({ frames, pal: SM_PAL, ...o });
const THINGS = {
  table: art([beetsRows()]), cat: art([catRows(0), catRows(1), catRows(2)]), window: art([windowRows()]), door: art([doorRows()], { ring: false }),
  lantern: art([0, 1, 2, 3].map((i) => beetRows("dark", i))), lamp: art([0, 1, 2, 3].map((i) => beetRows("lit", i))),
  note: art([NOTE]), bray: art([BRAY]), bun: art(BUNS), breath: art(PUFFS, { ring: false }), steam: art(STEAM, { ring: false }),
  tuft: art([TUFT]), shadow: art(DONKEY.map((p) => donkeyRows(p, {}).map((r) => r.replace(/[^.]/g, "D")))),
};
// One sheet of figures for each weather: the sky (dry, rain, wind, snow) and the feel (cold, hot), made when first worn.
const WEARS = ["", "rain", "wind", "snow"].flatMap((sky) => ["", "cold", "hot"].map((feel) => sky + "-" + feel));
const flagsOf = (key) => Object.fromEntries(key.split("-").filter(Boolean).map((k) => [k, true]));
const CAST = { girl: KID, tall: KID, small: KID, specs: KID, sleeper: SLEEP, gran: GRAN, neighbour: NEIGH };
const wearArt = (key) => {
  const w = flagsOf(key);
  return {
    ...Object.fromEntries(Object.entries(CAST).map(([who, frames]) => [who, art(personSheet(who, frames, w))])),
    donkey: art(DONKEY.map((p) => donkeyRows(p, w))),
    carve: art([0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => carveRows(f, w))),
    dune: art([duneRows(DUNE_H, w)]), duneLow: art([duneRows(24, w, LOW_W)]),
  };
};
const ART_BY = Object.fromEntries(WEARS.map((k) => [k, wearArt(k)]));
const LAZY = Object.fromEntries(Object.entries(ART_BY).map(([k, v]) => [k, lazyArt(v)]));
const things = lazyArt(THINGS);
const ART = { ...THINGS, ...Object.fromEntries(Object.entries(ART_BY).flatMap(([k, v]) => Object.entries(v).map(([n, d]) => [`${n}${k}`, d]))) };

// ---- the story's choices (pure; the unit tests check it)
const INSIDE = ["beets", "carve", "sill", "show"];
function sceneOf(ctx) {
  const small = smallHours(ctx), ph = ctx.phase;
  if (ctx.part === "lead") return [small || ph === "dawn" ? "beets" : ph === "morning" || ph === "afternoon" ? "carve" : "sill"];
  if (small) return ["sill"];
  if (ph === "dawn" || ph === "morning" || ph === "afternoon") return ["show"];
  return ctx.family === "storm" ? ["buns"] : ["search", "buns"];
}
// The scene of this sequence (turn counts the evening's sequences), and what the weather changes in it.
function planOf(ctx, turn = 0) {
  const list = sceneOf(ctx), scene = list[turn % list.length], inside = INSIDE.includes(scene);
  const f = ctx.family, hot = ctx.band === "hot" || ctx.temperature >= 25;
  const sky = inside ? "" : f === "rain" || f === "storm" ? "rain" : windOf(ctx) >= 2 ? "wind" : f === "snow" ? "snow" : "";
  const cold = !inside && ctx.band === "freezing";
  return {
    scene, from: ctx.phase === "afternoon" ? 4 : 0, wear: sky + "-" + (cold ? "cold" : hot ? "hot" : ""),
    door: scene === "buns" && f === "storm", breath: cold, steam: cold, fog: !inside && f === "fog", flick: hot, wind: sky === "wind",
    evening: ph(ctx),
  };
}
const ph = (ctx) => (ctx.phase === "dusk" || ctx.phase === "night") && !smallHours(ctx);
// Where a scene stands on a card w px wide (null: no card fits, the screen's bottom edge).
function stageOn(w) {
  if (w < 200) return null;
  const big = w >= 260, crest = Math.round((w * 2) / 3), front = crest - 68, n = big ? 4 : 2;
  const gap = Math.max(30, Math.min(44, Math.floor((front - 20) / Math.max(1, n - 1))));
  return { big, crest, front, n, tall: big ? DUNE_H : 24, gap, slots: Array.from({ length: n }, (_, i) => front - i * gap) };
}

// ---- playing
const DIARY = "smDate";
const ORDER = ["girl", "small", "tall", "specs"]; // front to back on the way to the dune
const GLOW = { front: [26.5, 6], back: [7.5, 6] };
const WARM = "radial-gradient(circle,rgba(255,190,50,.95) 0,rgba(255,176,40,.6) 48%,rgba(255,176,40,0) 72%)";
const FOGGY = "radial-gradient(circle,rgba(255,224,110,.95) 0,rgba(255,212,100,.6) 48%,rgba(255,205,100,0) 72%)";
const glowOf = (X, x, y) => steadyGlowHtml(X.P.fog ? 66 : 50, x, y, { opacity: X.P.fog || X.lit ? 1 : 0.8, bg: X.P.fog ? FOGGY : WARM, attrs: `data-sm="glow"${X.P.fog ? ' data-fog="1"' : ""}` });
function glowOn(X, a, who, side) {
  if (a.glow) a.glow.remove();
  a.glow = null;
  if (!side) return;
  const { ty } = topsOf(PEOPLE[who]), [col] = GLOW[side];
  a.el.fl.insertAdjacentHTML("afterbegin", glowOf(X, col * 2, (ty + 4) * 2));
  a.glow = a.el.fl.firstElementChild;
}
// A breath at the mouth, coming and going for as long as the figure is there.
function breathOn(X, a, x, y) {
  if (!X.P.breath) return;
  const puffs = X.run.wear(a.el, X.T.breath, x, y, "breath");
  X.run.fx(puffs, [{ opacity: 0, transform: "translate(0px,0px)" }, { opacity: 1, transform: "translate(3px,-1px)", offset: 0.3 }, { opacity: 0, transform: "translate(8px,-4px)" }], { duration: 1700, delay: Math.random() * 900, iterations: Infinity });
}
function person(X, who, side = null) {
  const a = X.C.actor(X.S[who], who, { speed: 52, cycle: 560 });
  a.who = who;
  a.el.style.opacity = "0";
  glowOn(X, a, who, side);
  breathOn(X, a, 41, (topsOf(PEOPLE[who]).fy + 3) * 2);
  if (X.P.wind) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "rotate(-5deg)"; }
  return a;
}
function donkeyOf(X, sheet) {
  const a = X.C.actor(sheet || X.S.donkey, "donkey", { speed: 40, cycle: 640 });
  a.el.style.opacity = "0";
  if (X.P.breath) breathOn(X, a, 82, 26);
  return a;
}
const thing = (X, sp, name, x, y, f = 0) => { const a = X.C.actor(sp, name); X.C.place(a, x, y, 1); X.C.pose(a, f, 1); return a; };
const fadeTo = (X, a, to, ms = 500) => X.C.move(a.el, [{ opacity: +(a.el.style.opacity || 1) }, { opacity: to }], ms);
const stand = (X, a, x, d, f = 0, y = X.y) => { X.C.place(a, x, y, d); X.C.pose(a, f, d); return fadeTo(X, a, 1); };
// Fade in standing at x0 after `wait` ms, walk to x1, stand in frame f.
async function comeIn(X, a, wait, x0, x1, f = 0) {
  if (wait) await $(X.C.wait(wait));
  X.C.place(a, x0, X.y, Math.sign(x1 - x0) || 1);
  X.C.pose(a, 0);
  await $(fadeTo(X, a, 1, 350));
  if (Math.abs(x1 - x0) > 1) await $(X.C.walk(a, X.leg, x1));
  X.C.pose(a, f);
  return true;
}
// Walk to x1 and fade out as it gets there.
async function goOut(X, a, x1, f) {
  const ms = (Math.abs(x1 - a.x) / a.speed) * 1000;
  const walk = X.C.walk(a, X.leg, x1);
  if (f != null) { a.carry = f; X.C.pose(a, -1); }
  await $(X.C.wait(Math.max(0, ms - 450)));
  await $(fadeTo(X, a, 0, 450));
  return walk;
}
const all = (list) => Promise.all(list.map((p) => safe(() => p))).then((r) => { if (r.some((v) => v === false)) throw STOP; return true; });
// A bun in the hand of frame a[hand] (frame: its index in the person's table); gone: the picture of BUNS.
function bunAt(X, a, frame, gone = 0, hand = "front", look = "bun") {
  const slot = look === "bun" ? "bun" : "half";
  if (a[slot]) a[slot].remove();
  a[slot] = null;
  if (frame == null) return;
  const { ty } = topsOf(PEOPLE[a.who]), [col, dy] = (a.who === "neighbour" ? NEIGH : KID)[frame][hand];
  const row = dy == null ? LEVEL : ty + 1 + dy;
  a[slot] = wearFrame(a.el, X.T.bun, (col + 1) * 2 - X.T.bun.w / 2, row * 2 - 6, look, gone);
  if (X.P.steam && frame === K.take) rise(X.run, X.run.stage, X.T.steam, a.x + a.d * 20, X.y - (SH - ty) * 2, { up: 14, ms: 1500 });
}
// The rope from the donkey's halter to the hand that holds it.
function ropeOn(X, donkey, holder) {
  const el = donkey.el, ty = topsOf(PEOPLE[holder.who]).ty;
  el.insertAdjacentHTML("beforeend", '<svg data-sm="rope" width="1" height="1" style="position:absolute;left:0;top:0;overflow:visible"><path fill="none" stroke="#5a3a1a" stroke-width="4" stroke-linecap="round"/><path fill="none" stroke="#e2bd7c" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 2"/></svg>');
  const r = el.lastElementChild;
  // it hangs slack from the halter to the hand
  const tie = () => {
    const d = actorAt(el), h = actorAt(holder.el);
    if (!d || !h) return;
    const from = onActor(d, [75, 30]), to = onActor(h, [10, (ty + 4) * 2]), ax = from.x - d.left, ay = from.y - d.top, bx = to.x - d.left, by = to.y - d.top;
    const path = `M${ax} ${ay}Q${(ax + bx) / 2} ${Math.max(ay, by) + 10} ${bx} ${by}`;
    for (const p of r.children) p.setAttribute("d", path);
  };
  tie();
  follow(X.run, el, tie, 40);
}
function flicks(X, donkey) {
  if (!X.P.flick) return;
  let n = 0;
  follow(X.run, donkey.el, () => { if (donkey.idle) X.C.pose(donkey, ++n % 4 === 0 ? D.flick : D.stand); }, 260);
}

// The lead day's night and dawn: four beets on the newspaper, and a cat that makes a fifth.
async function beets(X) {
  const { C, T } = X, w = T.table.w, x = Math.round(X.mid - w / 2);
  const table = thing(X, T.table, "table", x + w / 2, X.y);
  await $(fadeTo(X, table, 1, 100));
  const top = X.y - 15, cat = C.actor(T.cat, "cat", { speed: 16, cycle: 500, n: 2 });
  cat.el.style.opacity = "0";
  await $(C.wait(2500));
  C.place(cat, x + w - 14, top, -1);
  C.pose(cat, -1);
  await $(fadeTo(X, cat, 1, 700));
  await $(C.walk(cat, null, x + 2 * (1 + 4 * 14) + 14));
  C.pose(cat, 2, -1);
  await $(C.wait(9500));
  return all([fadeTo(X, cat, 0), fadeTo(X, table, 0)]);
}
// The grandfather and the girl hollow one beet and cut its star.
async function carve(X) {
  const { C, S } = X, a = thing(X, S.carve, "carve", X.mid, X.y, X.P.from);
  a.el.style.opacity = "0";
  await $(fadeTo(X, a, 1, 400));
  const show = async (f, ms) => { C.pose(a, f, 1); a.el.dataset.step = f; await $(C.wait(ms)); };
  if (X.P.from === 0) {
    for (let i = 0; i < 4; i++) { await show(0, 700); await show(1, 700); }
    await show(2, 500);
    await show(3, 2600);
  }
  await show(4, 2000); await show(5, 2400); await show(8, 4600); // the star grows once and stays
  for (let i = 0; i < 3; i++) { await show(6, 1600); await show(7, 800); }
  return fadeTo(X, a, 0);
}
// The finished lantern on the sill; the small boy in his night shirt comes to look.
async function sill(X) {
  const { C, T } = X, wx = Math.round(X.mid - 6);
  const win = thing(X, T.window, "window", wx, X.y);
  win.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(56, 15, 36, { opacity: 0.9, bg: WARM }));
  await $(fadeTo(X, win, 1, 100));
  const boy = person(X, "sleeper"), lanternX = wx - win.w / 2 + 4, x1 = lanternX - 11;
  boy.speed = 30;
  await $(C.wait(1800));
  await $(comeIn(X, boy, 0, x1 - 70, x1 - 8));
  await $(C.wait(1200));
  C.place(boy, x1 - 6, X.y, 1);
  C.pose(boy, 4);
  boy.el.dataset.step = "nose";
  await $(C.wait(2600));
  C.pose(boy, 5);
  boy.el.dataset.step = "mimic";
  await $(C.wait(3200));
  delete boy.el.dataset.step;
  C.pose(boy, 0, -1);
  await $(C.wait(600));
  await $(goOut(X, boy, x1 - 80));
  await $(C.wait(1200));
  return fadeTo(X, win, 0);
}
// The four lanterns stand in a row, unlit; the grandfather judges each and shakes every hand.
async function showing(X) {
  const { C, T } = X, gap = Math.max(36, Math.min(62, Math.floor((X.cw - 70) / 4))), x0 = X.mid - 1.5 * gap + 16;
  const xs = [0, 1, 2, 3].map((i) => Math.round(x0 + i * gap));
  const kids = ORDER.map((who, i) => person(X, who));
  const lamps = xs.map((x, i) => thing(X, T.lantern, "lantern", x - 2, X.y, i));
  const gran = person(X, "gran");
  await all([...kids.map((k, i) => stand(X, k, xs[i] + 6, -1, K.plain)), ...lamps.map((l) => fadeTo(X, l, 1, 100))]);
  gran.speed = 36;
  await $(comeIn(X, gran, 800, xs[0] - 60, xs[0] - 34));
  for (const [i, x] of xs.entries()) {
    if (i) await $(C.walk(gran, X.leg, x - 34));
    C.pose(gran, 4, 1);
    gran.el.dataset.step = "bend";
    await $(C.wait(1400));
    delete gran.el.dataset.step;
    C.pose(gran, 0, 1);
    await $(C.wait(300));
  }
  for (let i = 3; i >= 0; i--) {
    await $(C.walk(gran, X.leg, xs[i] - 48));
    C.pose(gran, 5, 1);
    C.pose(kids[i], K.shake, -1);
    gran.el.dataset.step = "shake";
    await $(C.wait(300));
    const shake = [{ transform: "translateY(0px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0px)" }];
    for (let n = 0; n < 3; n++) await all([C.move(gran.el.sq, shake, 300), C.move(kids[i].el.sq, shake, 300)]);
    await $(C.wait(350));
    delete gran.el.dataset.step;
    C.pose(kids[i], K.plain, -1);
    C.pose(gran, 0, 1);
  }
  await $(C.wait(1200));
  return all([gran, ...kids, ...lamps].map((a) => fadeTo(X, a, 0)));
}
// The walk to the dune, the search, the ears, the donkey, the rope.
async function search(X) {
  const { C, S, T, at } = X, x = (v) => X.left + v, crest = x(at.crest);
  const height = (px0) => 2 * Math.max(0, duneHeight(CREST + (px0 - crest) / 2, at.tall)), ground = (px0) => X.y - height(px0);
  const donkey = donkeyOf(X, X.P.fog ? T.shadow : null);
  const dune = thing(X, at.big ? S.dune : S.duneLow, "dune", crest + DUNE_W - 2 * CREST - 1, X.y);
  dune.el.style.opacity = "0";
  const tuft = thing(X, T.tuft, "tuft", x(at.front) + 24, X.y);
  await all([fadeTo(X, dune, 1, 100), fadeTo(X, tuft, 1, 100)]);
  const who = ORDER.slice(0, at.n), kids = who.map((w) => person(X, w, "front"));
  const start = x(20), speed = Math.max(50, (at.front - 20) / 5);
  const sing = (ms) => (async () => { for (let t = 0; t < ms; t += 500) { const k = kids[(t / 500) % kids.length]; if (+k.el.style.opacity > 0.5 && k.x > start + 4) rise(X.run, X.run.stage, T.note, k.x, X.y - (SH - topsOf(PEOPLE[k.who]).fy) * 2 - 8, { up: 24, ms: 1500, clear: true }); await $(C.wait(500)); } return true; })();
  kids.forEach((k, i) => { k.speed = speed; k.el.style.zIndex = String(kids.length - i); }); // the one ahead on top: a glow lies behind their face
  const gapMs = (Math.max(at.gap, 40) / speed) * 1000;
  const arrive = kids.map((k, i) => comeIn(X, k, i * gapMs, start, x(at.slots[i])));
  await all([...arrive, sing((at.n * gapMs) + ((at.front - 20) / speed) * 1000 - 1000)]);
  await $(C.wait(700));
  // they look round
  const look = { girl: K.crouch, small: K.stand, tall: K.shade, specs: K.behind };
  kids.forEach((k) => C.pose(k, at.n === 2 && k.who === "small" ? K.shade : look[k.who], 1));
  const shader = kids.find((k) => k.who === (at.n === 2 ? "small" : "tall"));
  glowOn(X, shader, shader.who, "back");
  kids.forEach((k) => { k.el.dataset.step = "look"; });
  await $(C.wait(3400));
  kids.forEach((k) => { C.pose(k, K.stand, 1); delete k.el.dataset.step; });
  glowOn(X, shader, shader.who, "front");
  // two long ears behind the crest
  const dx = crest + 14;
  C.place(donkey, dx, X.y, -1);
  C.pose(donkey, D.stand, -1);
  donkey.el.style.opacity = "1";
  const earsY = X.y - (at.tall * 2 - 34);
  donkey.el.dataset.step = "ears";
  await $(C.move(donkey.el, [C.at(donkey, dx, X.y), C.at(donkey, dx, earsY)], 1400, "ease-out"));
  C.place(donkey, dx, earsY, -1);
  await $(C.wait(900));
  // the small one takes the other's sleeve: the tall one behind him, or (two children) the girl in front
  const small = kids.find((k) => k.who === "small"), other = kids.find((k) => k.who === "tall") || kids[0];
  const behind = at.n > 2, from0 = small.x, held = behind ? other.x + 44 : other.x - 44;
  const shift = (k, to) => C.move(k.el, [C.at(k, k.x, X.y), C.at(k, to, X.y)], 350).then((ok) => { if (ok) C.place(k, to, X.y); return ok; });
  await $(shift(small, held));
  C.pose(small, behind ? K.pull : K.pullOn, 1);
  if (!behind) glowOn(X, small, small.who, "back");
  small.el.dataset.step = "pull";
  C.pose(other, behind ? K.tugged : K.tuggedBack, 1);
  if (behind) glowOn(X, other, other.who, "back");
  const third = behind ? kids.find((k) => k.who === "specs") : null, from3 = third && third.x;
  if (third) await $(shift(third, from3 - 20)); // room for the lantern in the tall one's other hand
  const tug = [{ transform: "translateX(0px)" }, { transform: `translateX(${behind ? 4 : -4}px)` }, { transform: "translateX(0px)" }];
  for (let i = 0; i < 4; i++) await all([C.move(small.el.sq, tug, 450), C.move(other.el.sq, tug, 450)]);
  await $(C.wait(700));
  delete small.el.dataset.step;
  C.pose(small, K.stand, 1); C.pose(other, K.stand, 1);
  glowOn(X, small, small.who, "front"); glowOn(X, other, other.who, "front");
  await $(shift(small, from0));
  if (third) await $(shift(third, from3));
  // it steps up on the crest and brays
  delete small.el.dataset.step;
  C.pose(small, K.stand, 1);
  if (X.P.fog) C.swap(donkey, S.donkey);
  donkey.el.dataset.step = "crest";
  const top = X.y - at.tall * 2 + 4;
  await $(C.move(donkey.el, [C.at(donkey, dx, earsY), C.at(donkey, dx, top)], 1100, "ease-in-out"));
  C.place(donkey, dx, top, -1);
  donkey.idle = true;
  flicks(X, donkey);
  await $(C.wait(700));
  donkey.idle = false;
  C.pose(donkey, D.down, -1); // it looks down at the four lights
  donkey.el.dataset.step = "watch";
  await $(C.wait(1700));
  C.pose(donkey, D.bray, -1);
  donkey.el.dataset.step = "bray";
  const mark = thing(X, T.bray, "bray", dx - 52, top - 40);
  kids.forEach((k) => C.pose(k, K.cheer, 1));
  for (let i = 0; i < 5; i++) await $(fadeTo(X, mark, i % 2 ? 0.35 : 1, 320));
  mark.el.remove();
  await $(C.wait(700));
  C.pose(donkey, D.stand, -1);
  kids.forEach((k) => C.pose(k, K.stand, 1));
  // the girl takes the rope; the others stand back and the donkey follows her down
  const girl = kids[0];
  const meet = dx - 56;
  girl.speed = 30;
  C.pose(girl, K.stand, 1);
  for (let i = 0, x0 = girl.x; i < 6; i++) {
    const p = x0 + ((meet - x0) * i) / 6, q = x0 + ((meet - x0) * (i + 1)) / 6;
    await $(C.move(girl.el, [C.at(girl, p, i ? ground(p - 8) : X.y), C.at(girl, q, ground(q - 8))], 250));
  }
  C.place(girl, meet, ground(meet - 8), -1);
  C.pose(girl, K.rope, -1);
  tuft.el.after(donkey.el); // led: in front of the dune from here
  ropeOn(X, donkey, girl);
  donkey.el.dataset.step = "led";
  await $(C.wait(800));
  // down the dune's side to the ground at its foot, and there it stands
  const foot = crest - 66, gx = foot - (at.big ? 52 : 46), steps = 8, from = girl.x, donkeyFrom = donkey.x, donkeyTop = donkey.y;
  const onSide = (px0, i) => (i === steps ? X.y : Math.max(donkeyTop, ground(px0)));
  const walkDown = (a, x0, x1, i, yOf) => {
    const p = x0 + ((x1 - x0) * i) / steps, q = x0 + ((x1 - x0) * (i + 1)) / steps;
    return C.move(a.el, [C.at(a, p, yOf(p, i)), C.at(a, q, yOf(q, i + 1))], 520).then((ok) => { if (ok) C.place(a, q, yOf(q, i + 1), -1); return ok; });
  };
  const spots = at.n > 2 ? [foot + 66, Math.max(x(26), gx - 40), Math.max(x(26), gx - 76)] : [foot + 66];
  const others = kids.slice(1).map((k, i) => safe(async () => { await $(C.walk(k, X.leg, spots[i], 60)); C.pose(k, K.stand, spots[i] > foot ? -1 : 1); return true; }));
  for (let i = 0; i < steps; i++) {
    C.pose(girl, i % 2 ? 10 : 11, -1);
    C.pose(donkey, i % 2 ? 0 : 2, -1);
    await all([walkDown(girl, from, gx, i, (p) => ground(p - 8)), walkDown(donkey, donkeyFrom, foot, i, onSide)]);
    C.pose(girl, K.rope, -1);
    C.pose(donkey, D.stand, -1);
    await $(C.wait(150));
  }
  await all(others);
  await $(C.wait(3000));
  return all([donkey, ...kids, dune, tuft].map((a) => fadeTo(X, a, 0, 700)));
}
// The buns: from the neighbour's hand into theirs, the small boy's sniff, the donkey's share, and off.
async function buns(X) {
  const { C, S, T, at, P } = X, big = at.big, x = (v) => X.left + v, w = X.cw;
  const scale = Math.min(1, (w - 8) / 366), place = (v) => x(Math.round(v * scale));
  const spot = big ? { specs: place(34), tall: place(100), small: place(196), girl: place(272) } : { small: x(Math.round(w * 0.43)), girl: x(Math.round(w * 0.43) + 68) };
  const dxh = big ? place(136) : x(Math.round(w * 0.43) - 56);
  const home = x(w - 30), door = P.door ? thing(X, T.door, "door", home - 4, X.y) : null;
  if (door) { door.el.style.opacity = "0"; door.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(80, 28, 46, { opacity: 0.9 })); }
  const nb = person(X, "neighbour");
  nb.who = "neighbour";
  const who = big ? ["specs", "tall", "small", "girl"] : ["small", "girl"];
  const kids = Object.fromEntries(who.map((n) => [n, person(X, n, "back")]));
  const donkey = donkeyOf(X), list = who.map((n) => kids[n]);
  list.forEach((k) => { k.el.style.zIndex = "1"; }); // the donkey stands behind them all
  nb.el.style.zIndex = "3"; // the neighbour passes in front
  donkey.el.style.zIndex = "0";
  if (door) await $(fadeTo(X, door, 1, 300));
  // the tall one waits further along until the girl with glasses has her bun: room for the neighbour between them
  const aside = big ? place(138) : 0;
  await all([...list.map((k) => stand(X, k, big && k.who === "tall" ? aside : spot[k.who], 1, K.back)), stand(X, donkey, dxh, 1, D.stand)]);
  donkey.idle = true;
  flicks(X, donkey);
  nb.speed = 60;
  nb.el.style.opacity = "0";
  C.place(nb, home, X.y, -1);
  await $(C.wait(900));
  C.pose(nb, 0, -1);
  await $(fadeTo(X, nb, 1, 500));
  // from her hand into theirs: the two hands meet
  const give = async (k) => {
    await $(C.walk(nb, X.leg, k.x + 36));
    C.pose(nb, 5, -1);
    bunAt(X, nb, 5);
    X.run.fx(nb.bun, [{ transform: "translate(-38px,2px)" }, { transform: "translate(0px,0px)" }], { duration: 600 }); // out of the basket
    await $(C.wait(650));
    C.pose(k, K.take, 1);
    await $(C.wait(550));
    await $(C.wait(450));
    bunAt(X, nb, null);
    bunAt(X, k, K.take);
    nb.el.dataset.step = "give";
    await $(C.wait(500));
    delete nb.el.dataset.step;
    C.pose(nb, 4, -1);
    return true;
  };
  const stepBack = async (k, to) => {
    C.cycle(k, K.aside, 2, 560, 1);
    await $(C.move(k.el, [C.at(k, k.x, X.y), C.at(k, to, X.y)], 900));
    C.place(k, to, X.y, 1);
    C.pose(k, K.back, 1);
    return true;
  };
  // the small one last, so that she is soon out of his way
  for (const n of big ? ["specs", "girl", "tall", "small"] : ["girl", "small"]) {
    const moved = big && n === "girl" ? stepBack(kids.tall, spot.tall) : null;
    await $(give(kids[n]));
    if (moved) await $(moved);
  }
  const small = kids.small, others = list.filter((k) => k !== small);
  await $(C.walk(nb, X.leg, home - 6));
  C.pose(nb, 4, -1);
  const hold = (k, f, gone = 0, hand = "front") => { C.pose(k, f, 1); bunAt(X, k, f, gone, hand); };
  // he sniffs, looks at the donkey, at the bun, and shrugs
  const act = async (f, ms, step) => { hold(small, f); small.el.dataset.step = step; await $(C.wait(ms)); };
  await act(K.sniff, 1500, "sniff");
  await act(K.look, 1500, "donkey");
  await act(K.take, 1000, "bun");
  hold(small, K.shrug);
  small.el.dataset.step = "shrug";
  await $(C.wait(500));
  hold(small, K.take);
  await $(C.wait(250));
  hold(small, K.shrug);
  await $(C.wait(900));
  delete small.el.dataset.step;
  // they eat, and the buns get smaller
  [small, ...others].forEach((k) => hold(k, K.eat));
  await $(C.wait(1200));
  others.forEach((k) => hold(k, K.take, 1));
  hold(small, K.take, 2); // the last ball of his
  await $(C.wait(700));
  // the donkey comes up right behind him, its head beside his
  const behind = small.x - 14;
  const step = async (to, pose, ms = 800) => {
    donkey.idle = false;
    C.pose(donkey, -1, 1);
    await $(C.move(donkey.el, [C.at(donkey, donkey.x, X.y), C.at(donkey, to, X.y)], ms));
    C.place(donkey, to, X.y, 1);
    C.pose(donkey, pose, 1);
    return true;
  };
  // it takes the piece off his open palm with its mouth, and chews
  const takes = async (gone, clear) => {
    await $(C.wait(1300));
    clear();
    const mouth = wearFrame(donkey.el, T.bun, 82 - T.bun.w / 2, 26, "mouthful", gone);
    await $(C.wait(1200));
    mouth.remove();
    await $(C.wait(300));
    return true;
  };
  await $(step(behind, D.reach));
  donkey.el.dataset.step = "neck";
  await $(takes(2, () => bunAt(X, small, null)));
  delete donkey.el.dataset.step;
  C.pose(small, K.back, 1);
  others.forEach((k) => hold(k, K.eat, 1));
  await $(step(dxh, D.stand));
  others.forEach((k) => hold(k, K.take, 2));
  // her extra one: he sets the lantern down, breaks it in two
  await $(give(small));
  const nbOut = safe(() => goOut(X, nb, home));
  const lamp = thing(X, T.lamp, "lamp", small.x - 19, X.y, PEOPLE.small.face);
  lamp.el.style.zIndex = "1";
  lamp.el.fl.insertAdjacentHTML("afterbegin", glowOf(X, 13, 12));
  glowOn(X, small, "small", null);
  small.el.style.zIndex = "2";
  small.el.dataset.step = "share";
  hold(small, K.set);
  await $(C.wait(800));
  hold(small, K.two);
  bunAt(X, small, K.two, 0);
  await $(C.wait(1100));
  bunAt(X, small, null);
  C.pose(small, K.broke, 1);
  bunAt(X, small, K.broke, 4);
  bunAt(X, small, K.broke, 3, "back", "half");
  await $(C.wait(1500));
  C.pose(small, K.feed, 1);
  bunAt(X, small, K.feed, 4);
  bunAt(X, small, K.feed, 3, "back", "half");
  await $(step(behind, D.reach, 700));
  await $(takes(4, () => bunAt(X, small, null)));
  C.pose(donkey, D.stand, 1);
  // his own half, then the lantern again
  C.pose(small, K.own, 1);
  bunAt(X, small, K.own, 3, "back", "half");
  others.forEach((k) => hold(k, K.eat, 2));
  await $(C.wait(1300));
  bunAt(X, small, null, 0, "back", "half");
  others.forEach((k) => bunAt(X, k, null));
  await $(C.wait(400));
  C.pose(small, K.back, 1);
  others.forEach((k) => C.pose(k, K.back, 1));
  glowOn(X, small, "small", "back");
  lamp.el.remove();
  delete small.el.dataset.step;
  await $(step(dxh, D.stand, 700));
  await $(nbOut);
  if (door) fadeTo(X, door, 0, 900);
  // off together, lanterns up
  list.forEach((k) => { glowOn(X, k, k.who, "front"); C.pose(k, K.stand, 1); k.speed = 40; k.el.dataset.step = "off"; });
  const shift = x(w - 26) - Math.max(...list.map((k) => k.x));
  return all([...list, donkey].map((a) => goOut(X, a, Math.min(x(w - 26), a.x + Math.max(shift, 90)))));
}
// No card wide enough: along the bottom of the screen, in the evening the two with lanterns and the donkey led behind,
// by day a child with a beet in both arms. They fade in and out whole, well inside the screen.
async function along(X) {
  const { C } = X, w = innerWidth;
  if (!X.P.evening) {
    const k = person(X, "girl");
    k.speed = Math.max(40, w / 14);
    await $(comeIn(X, k, 0, 40, 40, K.beet));
    await $(goOut(X, k, w - 40, 22));
    return true;
  }
  const donkey = donkeyOf(X), girl = person(X, "girl", "front"), small = person(X, "small", "front");
  const speed = Math.max(28, w / 16), list = [[donkey, 50], [girl, 120], [small, 170]];
  list.forEach(([a]) => { a.speed = speed; });
  girl.carry = 10;
  const up = all(list.map(([a, x0]) => stand(X, a, x0, 1, a === girl ? K.rope : a === donkey ? D.stand : K.stand)));
  ropeOn(X, donkey, girl); // there from the first frame, fading in with them
  await $(up);
  const dist = w - 34 - 170;
  return all(list.map(([a, x0]) => goOut(X, a, x0 + dist)));
}
const PLAY = { beets, carve, sill, show: showing, search, buns };

function cardFor(run, scene) {
  const cards = DECOR.forPass(run.owner);
  const fit = (min, room) => pickCard(cards.filter((c) => c.width >= min), min, { room });
  if (scene === "search") return fit(260, 120) || fit(200, 90) || fit(260, 0) || fit(200, 0);
  return fit(260, 70) || fit(200, 70) || fit(200, 0);
}
async function saintMartin(run, ctx) {
  if (!(await run.settle(800))) return;
  const Dy = diaryOf(run, DIARY, { turn: 0 });
  const P = planOf(ctx, Dy.turn);
  if (sceneOf(ctx).length > 1) Dy.turn++;
  const card = cardFor(run, P.scene);
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const leg = card ? { c: card, x0: card.l, x1: card.r, y } : null;
  return castPass(run, { legs: card ? [leg] : null, speed: 50, cycle: 560 }, async (C) => {
    const X = { run, ctx, P, C, S: LAZY[P.wear](), T: things(), leg, y, lit: lampsLit(ctx), left: card ? card.l : 0, cw: card ? card.width : innerWidth, at: card ? stageOn(card.width) : null };
    X.mid = X.left + Math.round(X.cw / 2);
    run.stage.dataset.scene = card ? P.scene : "along";
    if (!card) await $(along(X));
    else await $(PLAY[P.scene](X));
    return true;
  });
}

// the child's name, written out for the self-test's conformance check
const CHILD = { name: "girl", select: '[data-sf-actor="girl"]' };

defineSeason({
  id: "saint-martin-fr",
  name: "La Saint-Martin",
  since: "0.3.4",
  version: 2,
  aka: ["Sint-Maarten"],
  cultures: ["france"],
  date: DATE.fixed(11, 10),
  region: ["Hauts-de-France"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: saintMartin,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: CHILD,
  },
  internals: { ART, PEOPLE, KID, K, D, DONKEY, beetRows, personRows, donkeyRows, duneHeight, sceneOf, planOf, stageOn, WEARS, flagsOf },
});
} // end of the show's own code
}
