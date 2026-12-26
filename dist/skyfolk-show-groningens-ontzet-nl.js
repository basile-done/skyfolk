// Skyfolk 0.3.3, show file "groningens-ontzet-nl": built from src/seasons/groningens-ontzet-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "groningens-ontzet-nl";
export const helpers = ["church","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, TURN, blank, blankCost, boxesOf, breather, cardLeg, cast, castPass, defineSeason, fadeIn, firstBox, follow, frameHtml, glowHtml, grid, hl, keepChoice, lazyArt, line, mirror, out, plainCross, platforms, propLive, propSet, px, shadesAt, shadesOn, snowTop, spotNeed, windOf } = K;
{ // the show's own code
// groningens-ontzet-nl: Groningens Ontzet (Groningen, 28 August, on the 27th when the 28th is a Sunday; morning and afternoon only: in the morning the two bells of a tall church tower ring over the roofs and children ride a merry-go-round at the funfair; in the afternoon groomed horses are led one by one on a halter before two judges on a crowded square)
//
// The day in two cells (plan()):
//   morning    the tower's two bells swing over two roofs, a grown-up and a child
//              stop beside it and look up (bells; where no card can carry the
//              tower they walk past along the bottom edge); then a parent waves to the
//              children on the merry-go-round (fair).
//   afternoon  on the square (cobbles, a rope, a small crowd) a groom leads a
//              horse up to two judges, it stands, one notes it down, the pair
//              turn about (the groom in front, by the head) and go back, the
//              next follows (horses); the merry-go-round turns on another
//              card (fair).
// Weather: umbrellas in rain and storms (one over both judges; the groom has
// his hood up, a hand free for the horse); in a storm or exceptional weather the
// merry-go-round stands with nobody on it; in wind the horses' tails lift behind;
// snow on the roofs, the canopy and the heads; lamps and windows lit in fog.

// ---- art
const GO_PAL = {
  ...PAL,
  U: "#b9ae97", q: "#948a76", V: "#54606e", R: "#a2503c", r: "#c0392b", K: "#33302c", G: "#d9a520",
  X: "#8a4a26", H: "#b9713f", M: "#2b1d16", // bay
  B: "#4f433b", h: "#7d6e62", // black (its mane M)
  C: "#b0602a", c: "#dc8c4c", m: "#7a3a18", // chestnut
  Z: "#a8a8a6", z: "#d6d6d2", i: "#63615f", // grey
  P: "#2f6f8f", Q: "#4d8a4a", O: "#c9752f", W: "#7a4a86", T: "#54493f", D: "#3a4358", E: "#8a8f96",
  f: "#c9a13a", t: "#6b4a2c", x: "#a9a296",
  1: "#6d8fa3", 2: "#8b9c72", 3: "#c0956a", 4: "#95809f", 5: "#76809a", 6: "#94836f", 7: "#b07a72", // the onlookers' coats, paler than the groom's
};
const A = (frames, o = {}) => ({ frames, pal: GO_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });

// Legs 2 px wide from the hip (x, y0) to the foot (fx, y1), a hoof or shoe.
function leg(g, x, fx, y0, y1, col, shoe) {
  for (let y = y0; y < y1; y++) { const at = Math.round(x + ((fx - x) * (y - y0)) / (y1 - y0)); hl(g, at, at + 1, y, col); }
  hl(g, fx, fx + 1, y1, shoe);
}

// A figure facing right, h rows of 10 (child: 8). o: hair, coat, legs, hat.
// Frames: walk 0–3, 4 jump, 5 stand, 6 looking up, 7 waving, 8 noting.
function person(o) {
  const w = o.child ? 8 : 10, h = o.child ? 14 : 19, head = 6, waist = o.child ? 9 : 12;
  const draw = (feet, arm, up) => {
    const g = grid(w, h), x0 = o.child ? 1 : 2, mid = x0 + 2;
    const hy = up ? -1 : 0;
    hl(g, x0 + 1, x0 + 4, hy + 1, o.hair); hl(g, x0, x0 + 4, 2 + hy, o.hair); px(g, x0, 3 + hy, o.hair); px(g, x0, 4 + hy, o.hair);
    if (o.long) { px(g, x0, 5, o.hair); px(g, x0, 6, o.hair); }
    hl(g, x0 + 3, x0 + 4, 2 + hy, "s"); hl(g, x0 + 1, x0 + 5, 3 + hy, "s"); hl(g, x0 + 1, x0 + 5, 4 + hy, "s"); hl(g, x0 + 1, x0 + 4, 4, "s"); hl(g, x0 + 1, x0 + 4, 5, "s");
    px(g, x0 + 4, 3 + hy, "k");
    if (o.hat) { hl(g, x0, x0 + 4, hy + 1, o.hat); hl(g, x0 + 1, x0 + 3, Math.max(0, hy), o.hat); hl(g, x0 + 4, x0 + 6, 2 + hy, o.hat); }
    for (let y = head; y < waist; y++) hl(g, x0 + 1, x0 + 4, y, o.coat);
    const hand = waist - 1;
    leg(g, mid - 1, feet[0], waist, h - 1, o.legs, "k");
    leg(g, mid + 1, feet[1], waist, h - 1, o.legs, "k");
    const sh = head + 1;
    if (arm === "down") { for (let y = sh; y < hand; y++) px(g, mid, y, o.sleeve || "T"); px(g, mid, hand, "s"); }
    else if (arm === "wave") { px(g, mid + 1, sh, o.sleeve || "T"); px(g, mid + 2, sh - 1, o.sleeve || "T"); px(g, mid + 3, sh - 2, o.sleeve || "T"); px(g, mid + 4, sh - 3, "s"); px(g, mid + 4, sh - 4, "s"); }
    else if (arm === "umbrella") { px(g, mid + 1, sh + 1, o.sleeve || "T"); px(g, mid + 2, sh + 1, o.sleeve || "T"); px(g, mid + 3, sh + 1, o.sleeve || "T"); px(g, mid + 4, sh + 1, "s"); }
    else { // a blank board held before them, the hand on it
      const by = head + 2, up2 = arm === "note" ? 1 : 0;
      for (let y = by; y < by + 5; y++) hl(g, mid + 3, mid + 5, y, "n");
      hl(g, mid + 3, mid + 5, by, "E");
      px(g, mid, sh, o.sleeve || "T"); px(g, mid + 1, sh + 1, o.sleeve || "T"); px(g, mid + 2, sh + 2, o.sleeve || "T");
      px(g, mid + 3, by + 3 - up2 * 2, "s"); px(g, mid + 4, by + 3 - up2 * 2, "s");
      if (up2) px(g, mid + 5, by + 1, "k");
    }
    return out(g);
  };
  const a = o.child ? 1 : 2, m = o.child ? 3 : 4;
  const st = [m - 1, m + 1], wide = [a - 1, w - 3];
  const hold = o.arm || "down";
  return [draw(wide, hold), draw(st, hold), draw([a, w - 4], hold), draw(st, hold), draw(wide, hold), draw(st, hold),
    draw(st, hold, true), draw(st, o.arm ? hold : "wave", true), draw(st, o.arm === "board" ? "note" : hold)];
}

// A groom leading a horse on a halter, facing right, 41 × 22: the horse
// (columns 0–26), the groom ahead of it (columns 30–39), the lead rope from
// the noseband to his hand. Frames: walk 0–3, 4 jump, 5 standing square,
// 6–8 standing (the same), 9–13 turning about to the left (TURN): the horse
// from the side to head on and to its other side, the groom passing in front
// of it, near the viewer, a step a frame. o: wind (tail and mane streaming).
const HORSE_BODY = [
  ".....................M.M...",
  ".....................XXX...",
  "....................MXXXX..",
  "...................MMXkXXX.",
  "..................MMXXXXXXX",
  ".................MMXXXXXXXa",
  "................MMXXXXX..aa",
  "...............MMXXXXX.....",
  "....HHHHHHXXXXMMXXXXX......",
  "..HHXXXHHHXXXXXXXXXX.......",
  ".MXXXXXXXXXXXXXXXXXX.......",
  "MMXXXXXXXXXXXXXXXXXX.......",
  "MM.XXXXXXXXXXXXXXXX........",
  "MM.XXXXXXXXXXXXXXXX........",
  "MM..XXXXXXXXXXXXXX.........",
];
const STREAM = {
  1: "...................MMXXX...", 2: ".................MMMXXXXX..", 8: "MMMMHHHHHHXXXXMMXXXXX......",
  9: "MMHHXXXHHHXXXXXXXXXX.......", 10: "MMXXXXXXXXXXXXXXXXXX.......", 11: "M.XXXXXXXXXXXXXXXXXX.......",
  12: "...XXXXXXXXXXXXXXXX........", 13: "...XXXXXXXXXXXXXXXX........", 14: "....XXXXXXXXXXXXXX.........",
};
// The horse half turned to the viewer (20 wide) and head on (11 wide).
const QUARTER = [
  ".............M...M..",
  ".............XMMMX..",
  ".............XXMXX..",
  ".............XkHkX..",
  ".............XXHXX..",
  ".............XXHXX..",
  "............MLLLLL..",
  "............XXaaa...",
  "...HHHHHHXXXXXaaa...",
  "..XHHHHXXXXXXXXXXX..",
  ".MXXXXXXXXXXXXXXXXX.",
  "MMXXXXXXXXXXXHHXXXX.",
  "MMXXXXXXXXXXXHHXXXX.",
  "MMXXXXXXXXXXXXXXXXX.",
  "MM.XXXXXXXXXXXXXXX..",
  "MM.XX.MM....XX..XX..",
  "...XX.MM....XX..XX..",
  "...XX.MM....XX..XX..",
  "...XX.MM....XX..XX..",
  "...XX.MM....XX..XX..",
  "...nn.MM....nn..nn..",
  "...kk.kk....kk..kk..",
];
const HEAD_ON = [
  "...M...M...", "...XMMMX...", "...XXMXX...", "...XkHkX...", "...XXHXX...", "...XXHXX...", "...LLLLL...", "....aaa....", "...XaaaX...",
  ".XXXXXXXXX.", "XXXXXXXXXXX", "XXXXHHHXXXX", "XXXXHHHXXXX", "XXXXXXXXXXX", ".XXXXXXXXX.",
  ".XX..M..XX.", ".XX..M..XX.", ".XX..M..XX.", ".XX..M..XX.", ".XX..M..XX.", ".nn..k..nn.", ".kk.....kk.",
];
// Turning about: [the horse's side (1 half right, 0 head on, -1 half left),
// its left column, the groom's, his step]; the last two mirror the first. He
// is never before its head: only its ears would show round him.
const TURN = [[1, 2, 25, 0], [0, 11, 22, 1], [0, 12, 19, 2], [0, 19, 13, 0], [-1, 19, 7, 1]];
const WIND_BODY = HORSE_BODY.map((r, y) => STREAM[y] || r);
function rigRows(coat, groom, o = {}) {
  const [X, H, M, L] = coat;
  const body = (o.wind ? WIND_BODY : HORSE_BODY).map((r) => r.replace(/[XHMa]/g, (ch) => ({ X, H, M, a: "K" })[ch]));
  const G = person({ ...groom, arm: null });
  // hips at columns 4, 7, 13, 16; feet per step (the far pair darker)
  const STEPS = [[2, 9, 11, 18], [4, 7, 13, 16], [7, 4, 16, 13], [4, 7, 13, 16], [3, 7, 13, 16], [4, 7, 13, 16]];
  const hips = [4, 7, 13, 16];
  const frame = (k) => {
    const g = grid(41, 22), f = STEPS[k >= 4 ? 5 : k];
    for (const i of [1, 3]) leg(g, hips[i], f[i], 14, 21, M, "k");
    body.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y, ch)));
    for (const i of [0, 2]) leg(g, hips[i], f[i], 14, 21, X, "k");
    for (const x of [f[0], f[0] + 1, f[2], f[2] + 1]) px(g, x, 20, "n"); // white socks
    G[k >= 4 ? 5 : k].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, 30 + x, 3 + y, ch)));
    // the halter (a noseband and a cheek strap) and the rope to his hand
    for (const [x, y] of [[24, 4], [24, 5], [23, 6], [23, 3], [22, 2]]) px(g, x, y, L);
    line(g, 25, 7, 30, 13, L); line(g, 30, 13, 33, 14, L);
    px(g, 33, 14, "s"); px(g, 34, 14, "s");
    return out(g);
  };
  const on = (rows) => rows.map((r) => r.replace(/[XHMaL]/g, (ch) => ({ X, H, M, a: "K", L })[ch]));
  const turned = ([side, hx, gx, step]) => {
    const g = grid(41, 22), him = mirror(G[step]);
    if (side) {
      const q = side > 0 ? on(QUARTER) : mirror(on(QUARTER));
      q.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, hx + x, y, ch)));
    } else on(HEAD_ON).forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, hx + x, y, ch)));
    // the rope from under its chin to his hand, he over both
    const chin = side > 0 ? hx + 15 : side < 0 ? hx + 4 : hx + 5;
    line(g, chin, 9, gx + 4, 14, L);
    him.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, gx + x, 3 + y, ch)));
    return out(g);
  };
  return [...[0, 1, 2, 3, 0, 5, 5, 5, 5].map(frame), ...TURN.map(turned)];
}

// The merry-go-round (46 × 42): a striped canopy, the middle pole, three
// white wooden horses on theirs going round, a child riding each. Frames: the
// turn (12 steps of 30°) + 12 × (riders aboard) + 24 × (lamps lit).
const WOODEN = ["........nn.", ".......nnkn", "k.....nnnnn", "kknnnnnnn..", ".knnrrnnn..", ".nnnnnnnn..", "..n.n..n.n."];
// a rider, 6 × 10: the head, the coat, a hand on the pole, a leg down the side
const RIDER = [".hhhh.", "hhhhss", "hhssks", ".sssss", ".ssss.", ".CCCCs", ".CCCs.", ".CCC..", "..LL..", "..LL..", "..kk.."];
const RIDERS = [["f", "P", "D"], ["a", "r", "D"], ["k", "O", "u"]].map(([h, C, L]) => RIDER.map((r) => r.replace(/[hCL]/g, (ch) => ({ h, C, L })[ch])));
function carousel(rot, riders, lit) {
  let g = grid(46, 42);
  px(g, 22, 0, "G"); px(g, 23, 0, "G"); hl(g, 22, 23, 1, "G");
  for (let y = 2; y <= 10; y++) { const half = 3 + Math.round((y - 2) * 2.45); for (let x = 23 - half; x < 23 + half; x++) px(g, x, y, Math.floor((x - 23 + 100 * 5) / 5) % 2 ? "u" : "y"); }
  for (let x = 0; x < 46; x++) { px(g, x, 11, "u"); px(g, x, 12, x % 4 === 1 ? (lit ? "n" : "y") : "u"); if (x % 4 >= 2) px(g, x, 13, "u"); }
  const mounts = [0, 1, 2].map((k) => { const t = ((rot * 30 + k * 120 + 15) * Math.PI) / 180; return { k, t, x: Math.round(22.5 + 16 * Math.sin(t)), y: 28 + Math.round(2 * Math.cos(t)), front: Math.cos(t) > 0 }; }).sort((a, b) => Math.cos(a.t) - Math.cos(b.t));
  const at = (pic, x0, y0) => pic.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x0 + x, y0 + y, ch)));
  const draw = (m) => {
    const turn = (pic) => (m.front ? pic : mirror(pic));
    for (let y = 14; y <= 36; y++) px(g, m.x, y, "G");
    at(turn(WOODEN), m.x - (m.front ? 4 : 6), m.y);
    if (riders) at(turn(RIDERS[m.k]), m.x - (m.front ? 3 : 2), m.y - 7);
  };
  mounts.filter((m) => !m.front).forEach(draw);
  for (let y = 14; y <= 36; y++) { hl(g, 21, 24, y, "R"); px(g, 22, y, "G"); }
  mounts.filter((m) => m.front).forEach(draw);
  hl(g, 1, 44, 37, "t"); hl(g, 0, 45, 38, "b"); hl(g, 0, 45, 39, "b"); hl(g, 2, 43, 40, "a");
  for (let x = 3; x < 44; x += 5) px(g, x, 39, lit ? "y" : "l");
  hl(g, 4, 6, 41, "a"); hl(g, 39, 41, 41, "a");
  return out(g);
}
const CAROUSEL = [0, 1].flatMap((lit) => [0, 1].flatMap((riders) => Array.from({ length: 12 }, (_, r) => carousel(r, riders, lit))));

// The tower (42 × 54): a plain stone church tower with the plain cross, a
// belfry with a bell in each of its two arches, rising over two roofs. Frames
// 0–3: the bells swinging, one a step behind the other, their sound drawn as
// arcs beside them; 4: at rest.
// a bell hung from a beam: at rest, and swung to one side (the other side
// mirrored), the clapper left behind
const BELL = ["aaaaaaa", "..GGG..", "..GGG..", ".GGGGG.", ".GGGGG.", "GGGGGGG", "...l..."];
const BELL_SWUNG = ["aaaaaaa", "..GGG..", ".GGG...", ".GGGG..", "GGGGG..", "GGGGGG.", "....l.."];
function tower(f, lit) {
  const g = grid(42, 54), cx = 20;
  plainCross(g, cx, 0);
  for (let y = 3; y <= 13; y++) { const h = 1 + Math.floor((y - 3) * 0.7); hl(g, cx - h, cx + h, y, "V"); }
  hl(g, cx - 10, cx + 10, 14, "q");
  for (let y = 15; y <= 26; y++) hl(g, cx - 9, cx + 9, y, "U");
  const swing = [BELL_SWUNG, BELL, mirror(BELL_SWUNG), BELL];
  [cx - 8, cx + 2].forEach((x0, i) => { // the arches, 7 wide, a pier between them
    for (let y = 16; y <= 25; y++) hl(g, x0 + (y === 16 ? 1 : 0), x0 + 6 - (y === 16 ? 1 : 0), y, "K");
    (f < 4 ? swing[(f + i) % 4] : BELL).forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x0 + x, 17 + y, ch)));
  });
  hl(g, cx - 10, cx + 10, 27, "q"); hl(g, cx - 9, cx + 9, 28, "U");
  for (let y = 29; y <= 53; y++) { hl(g, cx - 8, cx + 8, y, "U"); px(g, cx - 8, y, "q"); px(g, cx + 8, y, "q"); }
  for (const y0 of [31, 40]) for (let y = y0; y < y0 + 5; y++) hl(g, cx - 1, cx + 1, y, lit ? "y" : "K");
  for (let y = 48; y <= 53; y++) hl(g, cx - 2 + (y === 48 ? 1 : 0), cx + 2 - (y === 48 ? 1 : 0), y, "a");
  // the roofs, one gabled house each side
  for (const [x0, x1, top, col] of [[0, 13, 36, "R"], [27, 41, 40, "R"]]) {
    const mid = Math.floor((x0 + x1) / 2);
    for (let y = top; y <= 53; y++) { const h = y - top; const a = Math.max(x0, mid - h), b = Math.min(x1, mid + 1 + h); if (y <= top + 7) hl(g, a, b, y, col); else { hl(g, x0 + 1, x1 - 1, y, "t"); } }
    for (const wx of [x0 + 3, x1 - 4]) for (let y = 47; y <= 50; y++) hl(g, wx, wx + 1, y, lit ? "y" : "g");
  }
  // the sound: a short arc by the belfry and, every other step, a taller one
  if (f < 4) for (const d of [-1, 1]) {
    px(g, cx + d * 13, 19, "n"); px(g, cx + d * 14, 20, "n"); px(g, cx + d * 14, 21, "n"); px(g, cx + d * 13, 22, "n");
    if (f % 2) { px(g, cx + d * 17, 16, "n"); for (let y = 17; y <= 24; y++) px(g, cx + d * (y < 19 || y > 22 ? 18 : 19), y, "n"); px(g, cx + d * 17, 25, "n"); }
  }
  return out(g);
}
const TOWER = [0, 1].flatMap((lit) => [0, 1, 2, 3, 4].map((f) => tower(f, lit)));

// The square (cobbles, a rope on posts, a small crowd behind it): w art px,
// n people along the rope and the heads of a second row between them. Frames: 0 dry, 1 umbrellas, 2 snow on their heads.
const COATS = ["1", "2", "3", "4", "5", "6", "7"], HAIRS = ["t", "f", "k", "a", "E"];
const JUDGES_PLACE = 27; // art px at the right end, with nobody behind the judges
function square(w, n, f) {
  const g = grid(w, 22), step = (w - JUDGES_PLACE - 4) / n;
  for (let i = 0; i < n; i++) { // the second row, looking over
    const x = Math.round(2 + step * i + (step - 7) / 2 + step / 2), top = 4 + (i % 2), hair = HAIRS[(i * 3 + 2) % HAIRS.length], coat = COATS[(i * 5 + 1) % COATS.length];
    hl(g, x + 2, x + 4, top, f === 2 ? "n" : hair); hl(g, x + 1, x + 5, top + 1, hair); hl(g, x + 1, x + 5, top + 2, "s"); hl(g, x + 2, x + 4, top + 3, "s");
    px(g, i > n / 2 ? x + 2 : x + 4, top + 2, "k");
    for (let y = top + 4; y <= 14; y++) hl(g, x + 1, x + 5, y, coat);
  }
  for (let i = 0; i < n; i++) {
    const x = Math.round(2 + step * i + (step - 7) / 2), small = i % 4 === 2 ? 3 : i % 3 === 0 ? 0 : 1, top = 6 + small;
    const coat = COATS[(i * 3) % COATS.length], hair = HAIRS[(i * 2 + 1) % HAIRS.length], left = i > n / 2;
    hl(g, x + 2, x + 4, top, hair); hl(g, x + 1, x + 5, top + 1, hair);
    hl(g, x + 2, x + 4, top + 2, "s"); hl(g, x + 2, x + 4, top + 3, "s");
    px(g, left ? x + 1 : x + 5, top + 2, hair);
    px(g, left ? x + 2 : x + 4, top + 2, "k");
    hl(g, x + 1, x + 5, top + 4, coat);
    for (let y = top + 5; y <= 17; y++) hl(g, x, x + 6, y, coat);
    if (i % 5 === 1) { hl(g, x + 1, x + 5, top - 1, "D"); hl(g, x + 1, x + 5, top, "D"); hl(g, x, x + 6, top + 1, "D"); }
    if (f === 2) { hl(g, x + 2, x + 4, top - (i % 5 === 1 ? 2 : 0), "n"); }
    if (f === 1 && i % 2 === 0) {
      const col = i % 4 ? "Q" : "u";
      hl(g, x + 2, x + 6, top - 5, col); hl(g, x, x + 8, top - 4, col); hl(g, x - 1, x + 9, top - 3, col);
      for (let y = top - 2; y <= top + 5; y++) px(g, x + 7, y, "k");
    }
  }
  hl(g, 0, w - 1, 15, "f");
  for (let x = 1; x < w; x += 18) for (let y = 14; y <= 19; y++) px(g, x, y, "a");
  for (let y = 19; y <= 21; y++) for (let x = 0; x < w; x++) px(g, x, y, (x + (y % 2) * 2) % 5 === 0 ? "E" : f === 2 ? "n" : "x");
  return out(g);
}
const SQUARE_WIDE = [0, 1, 2].map((f) => square(120, 9, f));
const SQUARE_MID = [0, 1, 2].map((f) => square(104, 7, f)); // where the wide one would cover something
const SQUARE_NARROW = [0, 1, 2].map((f) => square(82, 5, f)); // a half-width card at 390 px
const SQUARE_SMALL = [0, 1, 2].map((f) => square(68, 4, f)); // at 360 px, and tiles from 144 px

// ---- the cast
// coat, its light, mane and tail, and a halter that shows on it
const HORSES = [["C", "c", "m", "n"], ["Z", "z", "i", "r"], ["X", "H", "M", "n"], ["B", "h", "M", "n"]];
const GROOMS = [
  { hair: "t", coat: "Q", legs: "D", sleeve: "Q" },
  { hair: "f", coat: "P", legs: "T", sleeve: "P", long: true },
  { hair: "k", coat: "O", legs: "D", sleeve: "O", hat: "D" },
  { hair: "a", coat: "W", legs: "T", sleeve: "W" },
];
const PEOPLE = {
  judgeA: { hair: "E", coat: "D", legs: "K", sleeve: "D", hat: "t", arm: "board" },
  judgeB: { hair: "a", coat: "T", legs: "D", sleeve: "T", long: true, arm: "board" },
  grown: { hair: "a", coat: "e", legs: "D", sleeve: "e", long: true },
  child: { child: true, hair: "f", coat: "r", legs: "D", sleeve: "r" },
  parent: { hair: "t", coat: "P", legs: "K", sleeve: "P" },
};
// dark glasses: two pixels, the eye and one towards the ear (the nose stays skin)
const found = shadesAt([], true);
const eyes = (f) => { const at = found(f, 0); return at && [at[0], at[1], at[1] + 1]; };
const body = (name, frames, um) => ({
  [name]: A(frames), [name + "Snow"]: strip(snowTop(frames, { rel: true })), [name + "Shades"]: strip(shadesOn(frames, eyes)),
  ...(um ? { [name + "Um"]: A(um) } : {}),
});
// the groom's eye on the rig (the only "sks" there), for his shades: the eye
// and one pixel towards the ear, on whichever side it is
const rigEye = (f, i) => { for (let y = 0; y < 12; y++) { const x = f[y].indexOf("sks"); if (x >= 0) return i > 8 ? [y, x + 1, x + 2] : [y, x, x + 1]; } return null; };
const RIGS = {}, hooded = (o) => ({ ...o, hair: o.coat, hat: null, long: true });
for (let i = 0; i < 4; i++) for (const w of [0, 1]) {
  RIGS[`rig${i}${w}`] = A(rigRows(HORSES[i], GROOMS[i], { wind: w }));
  RIGS[`rig${i}${w}Wet`] = A(rigRows(HORSES[i], hooded(GROOMS[i]), { wind: w }));
}
const rig0 = rigRows(HORSES[0], GROOMS[0]);
// Snow on a groom's own hair or hat and on the horse's ears and poll, not
// along the crest of its neck, where it reads as a white mane.
const rigSnow = (groom) => {
  const f = rigRows(HORSES[0], groom), ears = snowTop(f, { rel: true, maxRow: 2 });
  return snowTop(f, { rel: true, maxRow: 5, skip: HORSES[0].slice(0, 3).join("") }).map((g, i) => g.map((r, y) => [...r].map((ch, x) => (ch === "." ? ears[i][y][x] : ch)).join("")));
};
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([n, o]) => Object.entries(body(n, person(o), n === "judgeA" ? null : person({ ...o, arm: "umbrella" }))))),
  ...RIGS,
  ...Object.fromEntries(GROOMS.map((o, i) => [`rigSnow${i}`, strip(rigSnow(o))])), rigShades: strip(shadesOn(rig0, rigEye)),
  carousel: A(CAROUSEL), carouselSnow: strip(snowTop([CAROUSEL[0]], { maxRow: 12 })),
  tower: A(TOWER), towerSnow: strip(snowTop([TOWER[4]], { maxRow: 45, skip: "C" })), // the cross stays bare
  squareWide: A(SQUARE_WIDE), squareMid: A(SQUARE_MID), squareNarrow: A(SQUARE_NARROW), squareSmall: A(SQUARE_SMALL),
  hand: strip([["sss", "sss"]]), // on the umbrella's shaft, over it
};
const sprites = lazyArt(ART);

// ---- the plan (pure; unit-tested)
const SCENES = Object.freeze(["bells", "horses", "fair"]);
const openerOf = (ctx) => (ctx.phase === "morning" || ctx.phase === "dawn" || (ctx.phase === "night" && ctx.rising === true) ? "bells" : "horses");
function plan(ctx) {
  const f = ctx.family, wild = f === "storm" || f === "exceptional", wet = f === "rain" || f === "storm";
  return {
    opener: openerOf(ctx), scene: "fair",
    turning: !wild, wind: windOf(ctx) >= 2 ? 1 : 0, snow: f === "snow", umbrellas: wet, lit: f === "fog",
    crowd: wet ? 1 : f === "snow" ? 2 : 0,
    cold: ctx.band === "freezing", pace: LOOKS.of(ctx).hurry ? LOOKS.HURRY : 1,
    horses: wild ? 1 : 2,
  };
}

// ---- decorations: the tower and the square only on platforms, cards people
// can walk on (one row right under the strip has none: DECOR.cards are then
// stand-ins, or empty), so that the scenery is never apart from its people
const platformsOf = (cards) => (DECOR.cards.length && !DECOR.cards.standIn ? cards : []);
// The merry-go-round may stand on a stand-in, lowered onto it: a tall one first.
const heldBy = (cards, h) => { const tall = DECOR.cards.standIn ? cards.filter((c) => c.height >= h) : []; return tall.length ? tall : cards; };
// each on a card of its own, chosen among those it fits
const OWN = ["square", "tower", "fair"];
const taken = (G, but) => OWN.filter((k) => k !== but && propLive(G[k])).flatMap((k) => boxesOf(G[k])).map((b) => b.card.el);
// Among the cards that hold it (sizes: [its width, the card's], widest first)
// with h px of room over them, one nothing else of the show stands on, where
// it covers nothing, else where it covers least, ranked for the size that is
// then drawn (d.w); a card that no longer fits after a scroll is left for one
// that does. None free: one with less room, then a shared one.
function choose(G, key, cards, d, sizes, h) {
  const set = d.data.cards, off = taken(G, key), free = cards.filter((c) => !off.includes(c.el));
  const share = key === "square" ? cards : key === "fair" ? cards.filter((c) => c.width >= 2 * sizes[0][1] + 100) : [];
  for (const pool of [free.filter((c) => c.room == null || c.room >= h), free, share]) {
    const stay = pool.filter((c) => set.has(c.el) && sizes.some(([w, need]) => w === d.w && c.width >= need));
    if (stay.length) return keepChoice(stay, set, 1);
    let best = null;
    for (const [w, need] of sizes) for (const c of pool) {
      if (c.width < need) continue;
      const cost = blankCost(c, spotNeed({ zone: d.zone, h: d.h, sink: d.sink, inset: d.inset, w }));
      if (!best || cost < best.cost - 0.5) best = { w, cost, cards: [c] };
      else if (w === best.w && Math.abs(cost - best.cost) <= 0.5) best.cards.push(c);
    }
    if (best) { d.w = best.w; return keepChoice(best.cards, set, 1); }
  }
  return [];
}
const fade = (box) => fadeIn(box, 700);
function towerDecor(run, S, G) {
  const sp = S.tower;
  return run.decorate({
    id: "go-tower", zone: "centre-top", at: 0.6, w: sp.w, h: sp.h, inset: 4, sink: 2,
    data: { cards: new Set(), ring: false, lit: 0, snow: false },
    pick: (cards, d) => choose(G, "tower", platformsOf(cards), d, [[sp.w, sp.w + 56]], sp.h - 2),
    draw: (box) => {
      const D = box.data, base = D.lit * 5;
      box.el.innerHTML = frameHtml(sp, base + 4, 0, 0, { attrs: 'data-k="tower"' }) + (D.snow ? frameHtml(S.towerSnow, 0, 0, 0) : "");
      if (D.ring) { box.el.dataset.ring = "1"; run.loop(box.el.querySelector('[data-k="tower"] img'), sp.w, 1400, 4, base); }
      else delete box.el.dataset.ring;
    },
    grow: fade,
  });
}
function fairDecor(run, S, G) {
  const sp = S.carousel;
  return run.decorate({
    id: "go-fair", zone: "centre-top", at: 0.4, w: sp.w, h: sp.h, inset: 4, sink: 2,
    data: { cards: new Set(), turn: true, lit: 0, snow: false },
    pick: (cards, d) => choose(G, "fair", heldBy(cards, sp.h), d, [[sp.w, sp.w + 40]], sp.h - 2),
    draw: (box) => {
      const D = box.data, base = D.lit * 24 + (D.turn ? 12 : 0);
      box.el.innerHTML = (D.lit ? glowHtml(70, sp.w / 2, 30) : "") + frameHtml(sp, base, 0, 0, { attrs: 'data-k="round"' }) + (D.snow ? frameHtml(S.carouselSnow, 0, 0, 0) : "");
      box.el.dataset.turn = D.turn ? "1" : "0";
      if (D.turn) run.loop(box.el.querySelector('[data-k="round"] img'), sp.w, 4200, 12, base);
    },
    grow: fade,
  });
}
function squareDecor(run, S, G) {
  const sizes = [S.squareWide, S.squareMid, S.squareNarrow, S.squareSmall];
  return run.decorate({
    id: "go-square", zone: "centre-top", at: 0.5, w: sizes[0].w, h: sizes[0].h, inset: 2, sink: 2,
    data: { cards: new Set(), f: 0 },
    pick: (cards, d) => choose(G, "square", platformsOf(cards), d, sizes.map((sp) => [sp.w, sp.w + 4]), 72),
    draw: (box) => { box.el.innerHTML = frameHtml(sizes.find((sp) => box.w >= sp.w) || sizes[3], box.data.f, 0, 0, { attrs: 'data-k="square"' }); },
    grow: fade,
  });
}
// The decorations of this sequence, set for its weather.
async function dressCards(run, S, G, P) {
  const bells = P.opener === "bells", old = bells ? G.square : G.tower;
  if (propLive(old)) await DECOR.retire(old); // the other phase's: the day has moved on
  if (bells && !propLive(G.tower)) G.tower = towerDecor(run, S, G);
  if (!bells && !propLive(G.square)) G.square = squareDecor(run, S, G);
  if (!propLive(G.fair)) G.fair = fairDecor(run, S, G);
  propSet(run, G.tower, { lit: P.lit ? 1 : 0, snow: P.snow }, false);
  propSet(run, G.square, { f: P.crowd }, false);
  propSet(run, G.fair, { turn: P.turning, lit: P.lit ? 1 : 0, snow: P.snow }, false);
}

// ---- people
// The looks, and under an umbrella the hand closed round its shaft.
function dress(run, S, el, look, o) {
  LOOKS.dress(run, el, look, o);
  if (look.acc === "umbrella" && o.umbrella) run.wear(el, S.hand, o.umbrella[0] + 16, o.hand, "hand");
}
// An actor of one of PEOPLE, dressed for the weather (the judge with the
// board has no umbrella of his own: he stands under the other's).
function figure(run, S, C, ctx, P, { kind, name = kind }) {
  const look = LOOKS.of(ctx);
  const sheet = P.umbrellas && S[kind + "Um"] ? S[kind + "Um"] : S[kind];
  const child = kind === "child";
  return C.actor(sheet, name, {
    speed: 44 * P.pace, cycle: 560 / P.pace,
    dress: (el) => dress(run, S, el, look, {
      umbrella: !S[kind + "Um"] ? null : child ? [-1, -16] : [2, -14], hand: 18,
      strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] },
      glow: 60, mouth: child ? [6, 8] : [8, 8],
    }),
  });
}
// The rig of horse i, going at speed px/s, its steps to match.
function horse(run, S, C, ctx, P, i, speed) {
  const look = LOOKS.of(ctx), key = `rig${i}${P.wind}`;
  const a = C.actor(S[P.umbrellas ? key + "Wet" : key], "horse", {
    speed, cycle: Math.round(23000 / speed),
    dress: (el) => dress(run, S, el, look, { strips: { snow: S[`rigSnow${i}`], shades: S.rigShades }, glow: 60, mouth: [38, 12] }),
  });
  if (P.cold) follow(run, a.el, breather(run, [13, 12], { every: 1700 }), 150);
  return a;
}
// Fade in where it stands, or out again.
async function fadeActor(C, a, x, y, d, f, from = 0, to = 1) {
  C.place(a, x, y, d);
  C.pose(a, f, d);
  return $(C.move(a.el, [{ ...C.at(a, x, y), opacity: from }, { ...C.at(a, x, y), opacity: to }], 600));
}
const vanish = (C, a) => fadeActor(C, a, a.x, a.y, a.d, 5, 1, 0);
const cardOf = (run, d) => { const b = propLive(d) && firstBox(d); const c = b && DECOR.forPass(run.owner).find((k) => k.el === b.card.el); return c ? { b, c } : null; };

// ---- the beats
// Morning: a grown-up and a child come up beside the tower and look up while
// the bells ring; without a tower they only walk past.
async function bellsBeat(run, S, G, ctx, P, side) {
  propSet(run, G.tower, { ring: true }, false);
  const at = cardOf(run, G.tower);
  const L = at && cardLeg(at.c, 1, 4);
  const done = await castPass(run, { side, legs: L ? [L] : null, stand: 5 }, async (C) => {
    const g = figure(run, S, C, ctx, P, { kind: "grown" }), k = figure(run, S, C, ctx, P, { kind: "child" });
    if (!L) { // no tower: nothing to look up at, they walk past together
      const y = innerHeight - 2, mid = innerWidth / 2, half = Math.min(150, mid - 40);
      await Promise.all([[k, 14], [g, -14]].map(async ([a, dx]) => {
        await fadeActor(C, a, mid + side * (dx - half), y, side, 5);
        await $(C.walk(a, null, mid + side * (dx + half)));
        await vanish(C, a);
      }));
      return;
    }
    // the side of the tower with more room
    const { b, c } = at, left = b.x - c.l, right = c.r - (b.x + b.w), d = left >= right ? 1 : -1;
    const near = d > 0 ? b.x - 4 : b.x + b.w + 4, kx = near - d * 9, gx = near - d * 30;
    const end = d > 0 ? c.l + 12 : c.r - 12;
    const clamp = (x) => Math.min(c.r - 9, Math.max(c.l + 9, x));
    // too little room for two beside it (a narrow card): the child alone
    const two = Math.max(left, right) >= 42;
    const come = async (a, x, wait) => {
      await $(C.wait(wait));
      await fadeActor(C, a, clamp(end), L.y, d, 5);
      await $(C.walk(a, L, clamp(x)));
      C.pose(a, 5, d);
    };
    if (!two) g.el.remove();
    const both = two ? [g, k] : [k];
    await Promise.all([come(k, kx, 0), two && come(g, gx, 500)]);
    C.pose(k, 6, d);
    await $(C.wait(700));
    if (two) C.pose(g, 6, d);
    await $(C.wait(3600));
    both.forEach((a) => C.pose(a, 5, d));
    await $(C.wait(500));
    await Promise.all(both.map(async (a, i) => {
      await $(C.wait(i * 600));
      await $(C.walk(a, L, clamp(end)));
      await vanish(C, a);
    }));
  });
  propSet(run, G.tower, { ring: false }, false);
  return done;
}
// Afternoon: horses led up to the judges one by one, on the square's card;
// without a square, along the bottom of the screen.
const RIG_HALF = 43, TURN_AT = 9;
// Where the judges stand (j), and the horse stops before them, starts and
// goes back to; its speed: a short way (a half-width card) is walked slower.
function ground(run, G, P) {
  const at = cardOf(run, G.square), b = at && at.b, tight = !!b && b.w < 200;
  // in the wet they share one umbrella
  const gap = tight || P.umbrellas ? 20 : 24, j1 = b ? b.x + b.w - 13 : Math.round(innerWidth * 0.75);
  const stop = j1 - gap - (tight ? 12 : 14) - RIG_HALF;
  // from the square's left end; on a small square from further back, its
  // hind legs on the card beside the paving, the whole rig on the screen
  const from = Math.min(stop, !b ? Math.max(RIG_HALF + 2, stop - 160) : tight ? Math.max(RIG_HALF + 2, at.c.l + 28, b.x + 14) : b.x + RIG_HALF);
  const L = at ? cardLeg(at.c, 1, 4) : null;
  return { L, y: L ? L.y : innerHeight - 2, j: [j1 - gap, j1], stop, from, back: Math.max(from, stop - 90), speed: Math.min(40, Math.max(14, (stop - from) / 2.2)) * P.pace };
}
async function horsesBeat(run, S, G, ctx, P, side) {
  const g = ground(run, G, P), ms = (x) => (Math.abs(x - g.stop) / g.speed) * 1000;
  return castPass(run, { side, legs: g.L ? [g.L] : null, stand: 5 }, async (C) => {
    const judges = ["judgeA", "judgeB"].map((k) => figure(run, S, C, ctx, P, { kind: k, name: "judge" }));
    await Promise.all(judges.map((a, i) => fadeActor(C, a, g.j[i], g.y, -1, 5)));
    for (let n = 0; n < P.horses; n++) {
      const i = (G.turn = (G.turn == null ? -1 : G.turn) + 1) % 4, a = horse(run, S, C, ctx, P, i, g.speed);
      // it comes in sight on its first steps
      C.place(a, g.from, g.y, 1);
      const seen = C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 600);
      await $(C.walk(a, g.L, g.stop));
      await $(seen);
      await $(C.wait(400));
      if (!P.umbrellas) C.pose(judges[1], 6, -1);
      await $(C.wait(400));
      for (let k = 0; k < 3; k++) { C.pose(judges[0], 8, -1); await $(C.wait(280)); C.pose(judges[0], 5, -1); await $(C.wait(200)); }
      C.pose(judges[1], 5, -1);
      await $(C.wait(300));
      // they turn about, the groom in front of the horse, and he leads it back
      for (let k = 0; k < TURN.length; k++) { C.pose(a, TURN_AT + k, 1); await $(C.wait(180 / P.pace)); }
      const gone = C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600, "linear", Math.max(0, ms(g.back) - 600));
      await $(C.walk(a, g.L, g.back, g.speed));
      await $(gone);
      a.el.remove();
      await $(C.wait(200));
    }
    await Promise.all(judges.map((a) => vanish(C, a)));
  });
}
// The fair: in the morning a parent comes to wave to the riders; in the
// afternoon it turns on its own card while the horses are led.
async function fairBeat(run, S, G, ctx, P, side) {
  const at = P.opener === "bells" && P.turning && cardOf(run, G.fair);
  if (!at) return run.sleep(P.opener === "bells" ? 1200 : 300);
  const { b, c } = at, L = cardLeg(c, 1, 4), left = b.x - c.l, right = c.r - (b.x + b.w), d = left >= right ? 1 : -1;
  if (Math.max(left, right) < 24) return run.sleep(1200);
  const x = d > 0 ? b.x - 10 : b.x + b.w + 10, end = d > 0 ? Math.max(c.l + 10, x - 120) : Math.min(c.r - 10, x + 120);
  return castPass(run, { side, legs: [L], stand: 5 }, async (C) => {
    const a = figure(run, S, C, ctx, P, { kind: "parent" });
    await fadeActor(C, a, end, L.y, d, 5);
    await $(C.walk(a, L, x));
    for (let k = 0; k < 3; k++) { C.pose(a, P.umbrellas ? 6 : 7, d); await $(C.wait(600)); C.pose(a, 5, d); await $(C.wait(400)); }
    await $(C.wait(600));
    await $(C.walk(a, L, end));
    await vanish(C, a);
  });
}

async function play(run, ctx) {
  const S = sprites(), G = run.go || (run.go = { step: 0 }), P = plan(ctx), side = G.step++ % 2 ? -1 : 1;
  await dressCards(run, S, G, P);
  if (!(await run.settle(1500))) return;
  const first = P.opener === "bells" ? bellsBeat : horsesBeat;
  if (!(await first(run, S, G, ctx, P, side))) return;
  await fairBeat(run, S, G, ctx, P, side);
}

defineSeason({
  id: "groningens-ontzet-nl",
  name: "Groningens Ontzet",
  aka: ["Bommen Berend", "Gronings Ontzet"],
  since: "0.3.4",
  date: DATE.fixedMoved(8, 28, 0, -1), // 28 August; the 27th when the 28th is a Sunday
  cultures: ["netherlands"],
  region: "Groningen",
  parts: { lead: { days: 0 }, day: { phases: ["morning", "afternoon"] }, after: { days: 0 } },
  art: ART,
  play,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a judge", select: '[data-sf-actor="judge"]' },
    decor: { name: "the square", id: "go-square", min: 1 },
  },
  internals: { plan, SCENES, ART, sprites, GO_PAL, HORSES, GROOMS, TURN, choose },
});
} // end of the show's own code
}
