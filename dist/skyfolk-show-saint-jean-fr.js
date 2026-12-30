// Skyfolk 0.3.4, show file "saint-jean-fr": built from src/seasons/saint-jean-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "saint-jean-fr";
export const helpers = ["diary","embers","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, blankFirst, bob, boxesOf, breath, cardLeg, castPass, defineSeason, diaryMark, diaryOf, dots, emberFire, emberSet, fadeFrame, fadeIn, fadeOut, firstBox, follow, fr, grid, imgHtml, lazyArt, line, out, ownCard, paint, pen, propDrop, puff, px, rise, shown, smallHours, snowTop, steadyGlowHtml, sway, sweat, upperCards, windOf } = K;
{ // the show's own code
// saint-jean-fr: the Feux de la Saint-Jean, 22 to 24 June (the village's wood pile grows, the fire is lit at nightfall on the 23rd, a ring round it and a couple's jump over the embers, herbs in the dew and cold ashes for the garden on the 24th)
//
// The green is one decoration on one card (an ember fire with its grass, and
// on the 24th the garden bed and the house door); the people and every thing
// they hold are actors. No umbrellas: capes with hoods. Nobody jumps over
// flames: the fire is down to embers first. The date remembers that the fire
// was lit and which scene of a pair played last.

// ---- art: the people
const SJ_PAL = {
  ...PAL, ...EMBER,
  C: "#4f6272", c: "#3b4a57", R: "#e8705a", J: "#3f5f9f", Q: "#c8452a", T: "#2f8a86", Y: "#e0b13c", V: "#9a6fc0",
  O: "#6f8a4a", M: "#a84a3a", P: "#f4f1e8", G: "#8d8f94", h: "#e6e2da", t: "#cfa86a", q: "#b98d52", f: "#77b84c",
  i: "#478032", z: "#5e6368", m: "#9a9ca0", p: "#e88ab0", L: "#5b4a3a", W: "#fff3c4", S: "#c99a63", x: "#7a4a2a",
};
const PW = 16, PH = 20;
// shirt, sleeve, legs, skirt (dress), hair, look
const FOLK = {
  yw: { shirt: "R", skirt: "R", legs: "s", hair: "k", plait: true },
  ym: { shirt: "P", legs: "J", hair: "Q", curly: true },
  gf: { shirt: "O", legs: "L", hair: "h", beard: true },
  mo: { shirt: "T", skirt: "T", legs: "s", hair: "a", bun: true },
  bo: { shirt: "Y", legs: "L", hair: "b", kid: true },
  gi: { shirt: "V", skirt: "V", legs: "s", hair: "x", kid: true, tails: true },
  st: { shirt: "M", legs: "L", hair: "a", stout: true, hat: true, apron: true },
};
const WALK = [[-2, 2], [0, 0], [2, -2], [0, 0]];
// A pose: legs ("stand", 0-3, "jump", "sit"), lean (torso and head x), drop
// (torso and head down), hx, hy (head alone), near and far hand from the
// shoulder, look up, bare head (the hat is in the hand).
const POSES = {};
// (each walk's four frames stand side by side: one letter after the other)
const cycleOf = (letter, make) => [1, 0, -1, 0].forEach((s, i) => { POSES[`${letter}${i}`] = { legs: i, ...make(s) }; });
cycleOf("w", (s) => ({ near: [s * 2, 5], far: [-s * 2, 5] }));
cycleOf("f", (s) => ({ near: [8, 2], far: [-s * 2, 5] }));
cycleOf("b", (s) => ({ near: [-7, 2], far: [s * 2, 5] }));
cycleOf("c", (s) => ({ near: [-3, -1], far: [s, 5], load: true })); // a bundle on the shoulder
cycleOf("p", () => ({ near: [6, 3], far: [5, 2] }));
cycleOf("d", () => ({ near: [6, 3], far: [5, 2], lean: -2, hx: -1 }));
Object.assign(POSES, {
  stand: { near: [0, 5], far: [-1, 5] },
  join: { near: [8, 2], far: [-7, 2], kid: { near: [8, -2], far: [-7, -2] } },
  stride: { legs: 0, near: [8, 2], far: [-7, 2], kid: { near: [8, -2], far: [-7, -2] } },
  up: { near: [7, -5], far: [-6, -5], look: true },
  warm: { near: [7, 1], far: [6, -1], lean: 1 },
  hold: { near: [6, 3], far: [5, 2] },
  high: { near: [6, -5], far: [4, -6], look: true },
  bend: { near: [6, 7], far: [5, 7], lean: 3, drop: 3, hx: 1, hy: 1 },
  clapA: { near: [7, -3], far: [6, 4] },
  clapB: { near: [6, 0], far: [6, 0], lean: 1 },
  look: { near: [0, 5], far: [-1, 5], look: true, hx: -1 },
  skip1: { legs: "skip", near: [8, 1], far: [-7, 1], kid: { near: [8, -2], far: [-7, -2] } },
  skip2: { legs: "skip2", near: [8, 1], far: [-7, 1], kid: { near: [8, -2], far: [-7, -2] } },
  jump: { legs: "jump", near: [5, -3], far: [-5, -3] },
  jumpf: { legs: "jump", near: [8, 2], far: [-5, -3] },
  jumpb: { legs: "jump", near: [-7, 2], far: [5, -3] },
  sit: { legs: "sit", drop: 5, near: [4, 4], far: [2, 4], look: true, up: true },
  rest: { legs: "sit", drop: 5, near: [4, 4], far: [2, 4], lean: -1, hx: -3, hy: 1, look: true, up: true },
  pull: { legs: 2, near: [8, 3], far: [7, 2], lean: -3, hx: -1 },
  pull2: { legs: 0, near: [8, 3], far: [7, 2], lean: -3, hx: -1 },
  sniff: { near: [0, 5], far: [-1, 5], lean: 2, drop: 1, hx: 2 },
  sn1: { near: [2, 1], far: [1, 2], lean: -2, hx: -2, look: true },
  sn2: { near: [5, -1], far: [4, 0], lean: 3, drop: 2, hx: 3, hy: 3 },
  smell: { near: [4, -3], far: [3, -1], hy: 1 },
  shake: { near: [8, -2], far: [-1, 5] },
  fanA: { near: [7, -3], far: [-1, 5], bare: true },
  fanB: { near: [8, 3], far: [-1, 5], bare: true },
  point: { near: [8, -8], far: [-1, 5], look: true, up: true },
  gaze: { near: [0, 5], far: [-1, 5], look: true, up: true, hx: -1 },
  pocket: { near: [1, 6], far: [7, 2], hy: 1 },
  dip: { near: [10, 5], far: [8, 5], lean: 2, drop: 2, hx: 1, hy: 1 },
  // in the ring and in the couple's dance the arms are drawn from dancer to dancer
  rs: { noarm: true },
  rl: { noarm: true, look: true, up: true },
  rk1: { legs: "skip", noarm: true },
  rk2: { legs: "skip2", noarm: true },
});
// the pail: a hand on each side of the rim; "pinch": on one arm, the other hand down to a cabbage
const BOTH = { near: [5, 2], far: [-5, 2], kid: { near: [5, 2], far: [-5, 2] } };
cycleOf("rn", () => ({ noarm: true }));
cycleOf("pl", () => BOTH);
Object.assign(POSES, {
  plh: { ...BOTH },
  pour: { near: [9, 5], far: [7, 5], lean: 2, drop: 1, hx: 1 },
  pinch: { lean: 2, drop: 1, hx: 1, hy: 1, near: [7, 2], far: [-4, 0], kid: { near: [7, 2], far: [-4, 0] } },
});
const NAMES_OF_POSE = Object.keys(POSES);
const F = Object.fromEntries(NAMES_OF_POSE.map((k, i) => [k, i]));
// The hand of a pose in art px of the person's grid (near hand).
function handAt(key, pose) {
  const o = FOLK[key], p = POSES[pose], off = o.kid ? 5 : 0, q = o.kid && p.kid ? p.kid : p, k = o.kid && !p.kid ? 0.75 : 1;
  return [7 + (p.lean || 0) + Math.round(q.near[0] * k), 9 + off + (p.drop && !o.kid ? p.drop : p.drop ? 1 : 0) + Math.round(q.near[1] * k)];
}
// One frame. variant: "" summer, "H" hooded cape, "C" shawl and jacket, "S"
// rolled sleeves, "Wf" / "Wb" hair and skirt blown ahead / behind; bare: feet.
function personFrame(key, pose, variant, bare) {
  const o = FOLK[key], p = POSES[pose], g = grid(PW, PH), [P, H, V] = pen(g);
  const off = o.kid ? 5 : 0, lean = p.lean || 0, drop = p.drop ? (o.kid ? 1 : p.drop) : 0;
  const hood = variant === "H", cold = variant === "C", hot = variant === "S", wind = variant === "Wf" ? 3 : variant === "Wb" ? -3 : 0;
  const ht = 1 + off + drop + (p.hy || 0), hx = lean + (p.hx || 0);
  const sy = 9 + off + drop, sx = 7 + lean;
  const shirt = o.shirt, sleeve = hood ? "c" : cold ? "c" : o.shirt;
  const q = o.kid && p.kid ? p.kid : p, k = o.kid && !p.kid ? 0.75 : 1;
  const arm = ([dx, dy], c, from) => {
    const x = sx + Math.round(dx * k), y = sy + Math.round(dy * k);
    line(g, from, sy, x, y, c);
    line(g, from, sy + 1, x, y + 1, c);
    if (hot) { const mx = Math.round((from + x) / 2), my = Math.round((sy + y) / 2); line(g, mx, my, x, y, "s"); line(g, mx, my + 1, x, y + 1, "S"); P(mx, my, "P"); }
    H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s");
  };
  if (!p.noarm) arm(q.far, hood || cold ? "c" : sleeve, sx - 1);
  // legs
  const legTop = o.kid ? 16 : 14, legs = o.skirt ? "s" : o.legs, shoe = bare ? "s" : "k";
  if (p.legs === "jump") {
    H(7, 12, legTop, o.skirt ? o.skirt : o.legs); H(7, 12, legTop + 1, legs);
    V(11, legTop + 1, Math.min(PH - 2, legTop + 3), legs); V(12, legTop + 1, Math.min(PH - 2, legTop + 3), legs);
    H(10, 13, Math.min(PH - 1, legTop + 4), shoe);
  } else if (p.legs === "skip" || p.legs === "skip2") { // one knee high, the other leg straight
    const d = p.legs === "skip" ? 1 : -1, straight = d > 0 ? 5 : 8, up = d > 0 ? 8 : 5;
    for (let y = legTop; y <= PH - 2; y++) H(straight, straight + 1, y, legs);
    H(straight, straight + 2, PH - 1, shoe);
    H(up, up + 4, legTop, o.skirt || o.legs); V(up + 4, legTop + 1, legTop + 2, legs); H(up + 3, up + 5, legTop + 3, shoe);
  } else if (p.legs === "sit") {
    H(6, 13, PH - 3, o.skirt || o.legs); H(6, 13, PH - 2, legs); H(13, 14, PH - 2, shoe); P(14, PH - 3, shoe);
  } else {
    const d = typeof p.legs === "number" ? WALK[p.legs] : [0, 0];
    for (let y = legTop; y <= PH - 2; y++) {
      const t = (y - legTop + 1) / (PH - 1 - legTop), a = Math.round(d[0] * t), b = Math.round(d[1] * t);
      H(5 + a, 6 + a, y, legs); H(8 + b, 9 + b, y, o.skirt ? "S" : legs);
    }
    H(5 + d[0], 7 + d[0], PH - 1, shoe); H(8 + d[1], 10 + d[1], PH - 1, shoe);
  }
  // body
  const top = 8 + off + drop, waist = p.legs === "sit" ? PH - 3 : legTop;
  for (let y = top; y < waist; y++) {
    const sh = y < top + 3 ? lean : Math.round(lean / 2);
    if (o.stout) H(4 + sh, 11 + sh, y, shirt); else H(5 + sh, 9 + sh, y, shirt);
  }
  if (o.apron && !hood) for (let y = top + 2; y < Math.min(PH - 2, waist + 2); y++) H(8 + lean, 11 + Math.round(lean / 2), y, "P");
  if (o.skirt && p.legs !== "sit" && p.legs !== "jump") {
    const end = o.kid ? 17 : 16;
    for (let y = legTop - 2; y <= end; y++) {
      const w = Math.min(3, Math.round((y - legTop + 2) * 0.8)), s = y >= legTop ? wind : 0;
      H(5 - w + s, 9 + w + s, y, hood && y < legTop + 1 ? "C" : o.skirt);
    }
  } else if (!o.skirt && p.legs !== "sit") H(5, 9, waist - 1, "x");
  if (cold) { H(3 + lean, 11 + lean, top, "M" === o.shirt ? "J" : "M"); H(4 + lean, 10 + lean, top + 1, "M" === o.shirt ? "J" : "M"); H(6 + lean, 9 + lean, top + 2, "M" === o.shirt ? "J" : "M"); }
  // the cape hangs behind and over the shoulders; in front the clothes show
  if (hood) { H(4 + lean, 10 + lean, top, "C"); H(4 + lean, 6 + lean, top + 1, "C"); for (let y = top + 1; y <= Math.min(PH - 4, top + 8); y++) H(2 + Math.round(lean / 2) + (y < top + 3 ? 1 : 0), 5 + Math.round(lean / 2), y, "c"); }
  // the bundle on the shoulder, behind the head, the face free
  if (p.load) {
    for (let i = 0; i < 6; i++) line(g, 0, sy - 6 + i, 8 + lean, sy - 3 + i, i % 2 ? "b" : i === 2 ? "a" : "l");
    V(2, sy - 6, sy + 1, "t");
    P(0, sy - 8, "b"); P(1, sy - 7, "b"); P(3, sy - 7, "a"); P(4, sy - 8, "a"); P(0, sy + 1, "a");
  }
  // head (thrown back: the crown behind, the chin out)
  const tip = p.up ? -1 : 0;
  H(6 + hx + tip, 9 + hx + tip, ht, o.hair); H(5 + hx + tip, 10 + hx + tip, ht + 1, o.hair);
  for (let y = 2; y <= 5; y++) H(6 + hx + (y < 4 ? tip : 0), 10 + hx + (y < 4 ? tip : 0), ht + y, "s");
  H(7 + hx, 8 + hx, ht + 6, "s");
  V(5 + hx + tip, ht + 2, ht + 4, o.hair); P(6 + hx + tip, ht + 2, o.hair);
  if (p.up) { P(8 + hx, ht + 2, "k"); P(10 + hx, ht + 2, "s"); P(11 + hx, ht + 2, "s"); P(11 + hx, ht + 5, "s"); }
  else if (p.look) { P(9 + hx, ht + 2, "k"); P(11 + hx, ht + 2, "s"); } else { P(9 + hx, ht + 3, "k"); P(11 + hx, ht + 4, "s"); }
  const w = wind || 0;
  // in the wind the hair streams out sideways, ahead of the face's top or behind the head
  if (w > 0 && !hood) { H(8 + hx, 13 + hx, ht - 1, o.hair); H(11 + hx, 15, ht, o.hair); H(13 + hx, 15, ht + 1, o.hair); }
  if (w < 0 && !hood) { H(1 + hx, 6 + hx, ht, o.hair); H(Math.max(0, hx), 4 + hx, ht + 1, o.hair); H(Math.max(0, hx - 1), 2 + hx, ht + 2, o.hair); }
  if (o.plait && !hood) { for (let y = 2; y <= (p.load ? 3 : 11); y++) { const x = 3 + hx + Math.round((w * y) / 9); H(x, x + 1, ht + y, y % 3 === 2 ? "z" : "k"); } H(4 + hx, 5 + hx, ht + 2, "k"); }
  if (o.curly && !hood) { for (const [x, y] of [[6, -1], [8, -1], [10, -1], [4, 1], [11, 1], [4, 3], [5, 0], [10, 0], [7, -1], [9, 0]]) P(x + hx + (y < 1 ? Math.round(w / 2) : 0), ht + y, "Q"); H(4 + hx + Math.min(0, w), 5 + hx, ht + 4, "Q"); }
  if (o.bun && !hood) { H(3 + hx, 4 + hx, ht + 1, o.hair); H(3 + hx, 4 + hx, ht + 2, o.hair); if (w) H(3 + hx + w, 4 + hx + w, ht + 3, o.hair); }
  if (o.tails && !hood) for (let y = 2; y <= 6; y++) H(3 + hx + Math.round((w * y) / 6), 4 + hx + Math.round((w * y) / 6), ht + y, o.hair);
  if (w && !o.plait && !o.tails && !hood) H(5 + hx + w, 6 + hx + w, ht + 1, o.hair);
  if (o.beard) { H(7 + hx, 11 + hx, ht + 5, "n"); H(7 + hx, 11 + hx, ht + 6, "n"); H(8 + hx, 10 + hx, ht + 7, "n"); P(9 + hx, ht + 8, "n"); P(9 + hx, ht + 4, "n"); P(10 + hx, ht + 4, "n"); }
  if (o.stout) P(10 + hx, ht + 4, "a"), P(11 + hx, ht + 5, "a");
  if (o.hat && !hood && !p.bare) { H(6 + hx, 9 + hx, ht - 1, "t"); H(6 + hx, 9 + hx, ht, "q"); H(3 + hx, 12 + hx, ht + 1, "t"); }
  if (hood) { H(5 + hx, 10 + hx, ht - 1, "C"); H(4 + hx, 11 + hx, ht, "C"); H(4 + hx, 11 + hx, ht + 1, "C"); for (let y = 2; y <= 6; y++) H(3 + hx, 5 + hx, ht + y, "C"); H(4 + hx, 8 + hx, ht + 7, "C"); H(9 + hx, 10 + hx, ht + 2, o.hair); }
  if (!p.noarm) arm(q.near, sleeve, sx);
  // the straw hat in the fanning hand
  if (p.bare && o.hat) { const x = Math.min(11, sx + q.near[0] - 1), y = sy + q.near[1]; H(x - 1, x + 4, y - 1, "t"); H(x - 1, x + 4, y, "q"); H(x, x + 3, y - 2, "q"); H(x + 1, x + 2, y - 3, "t"); }
  return out(g);
}
const VARIANTS = ["", "H", "C", "S", "Wf", "Wb"];
const sheetOf = (key, variant, bare) => NAMES_OF_POSE.map((p) => personFrame(key, p, variant, bare));
const FOLK_DEFS = Object.fromEntries([...VARIANTS, "B", "HB", "CB"].map((v) => {
  const bare = v.endsWith("B") && v !== "Wb", base = bare ? v.slice(0, -1) : v;
  return [v, Object.fromEntries((bare ? ["yw"] : Object.keys(FOLK)).map((k) => [`${k}${v}`, { frames: sheetOf(k, base, bare), pal: SJ_PAL }]))];
}));
const folkArt = Object.fromEntries(Object.entries(FOLK_DEFS).map(([v, defs]) => [v, lazyArt(defs)]));
const sheetArt = (key, v) => folkArt[v]()[`${key}${v}`];

// ---- art: the fire and its pile, 44 x 32; the foot of pile and flames is row
// 29 (the two rows under it stay clear: the fire stands a little up the green)
const FW = 44, FH = 32, BASE = 29, FX = 22;
const PILE_H = [10, 14, 19, 23, 28];
function ashRing(P, H) {
  H(9, 34, BASE - 3, "A"); H(5, 9, BASE - 2, "A"); H(34, 38, BASE - 2, "A"); H(4, 6, BASE - 1, "A"); H(37, 39, BASE - 1, "A"); H(5, 38, BASE, "A"); H(10, 33, BASE + 1, "A");
}
function pileFrame(level, snow) {
  return pileArt(PILE_H[level - 1], level < 3 ? 12 : 13, snow);
}
// char 0 to 3: the wood black from the foot up, glowing in places.
function pileArt(h, bw, snow, char = 0) {
  const g = grid(FW, FH), [P, H] = pen(g);
  for (let i = 0; i < h; i++) {
    const y = BASE - i, w = Math.max(1, Math.round(bw * (1 - (i / h) * 0.86)));
    for (let x = FX - w; x <= FX + w; x++) {
      const v = ((x < FX ? x : -x) * 2 + i + 200) % 7;
      const black = char > 0 && i < h * (char / 2);
      P(x, y, black ? (char > 1 && (x * 5 + i * 3) % 11 === 0 ? "E" : v < 3 ? "a" : "L") : v < 2 ? "l" : v < 5 ? "b" : "a");
    }
    if (i % 4 === 1) { H(FX - w - 3, FX - w - 1, y - 1, char > 1 ? "L" : "b"); P(FX - w - 3, y - 2, "a"); }
    if (i % 4 === 3) { H(FX + w + 1, FX + w + 3, y - 1, "a"); P(FX + w + 3, y - 2, char > 1 ? "L" : "b"); }
    if (char < 2 && (i === Math.round(h * 0.3) || i === Math.round(h * 0.65))) H(FX - w, FX + w, y, "t");
  }
  if (char < 2) {
    line(g, FX - 3, BASE - h + 3, FX + 3, BASE - h - 1, "b");
    line(g, FX + 3, BASE - h + 3, FX - 3, BASE - h, "a");
  }
  if (snow) {
    H(FX - 3, FX + 3, BASE - h, "n"); H(FX - 2, FX + 2, BASE - h + 1, "n");
    for (let i = 1; i < h - 3; i += 4) { const w = Math.round(bw * (1 - (i / h) * 0.86)); H(FX - w - 3, FX - w + 1, BASE - i - 2, "n"); H(FX + w - 1, FX + w + 3, BASE - i - 3, "n"); }
  }
  return out(g);
}
const FLAMES = {
  full: [3, 7, 11, 9, 14, 18, 16, 20, 19, 15, 17, 12, 9, 11, 6, 3],
  mid: [2, 5, 8, 6, 10, 13, 11, 14, 13, 10, 12, 8, 6, 7, 4, 2],
  low: [0, 2, 3, 2, 4, 6, 5, 7, 6, 5, 6, 4, 3, 4, 2, 0],
  lower: [0, 0, 2, 2, 3, 4, 3, 5, 4, 3, 4, 3, 2, 2, 0, 0],
  catch: [0, 0, 0, 2, 3, 5, 3, 6, 4, 7, 3, 2, 0, 0, 0, 0],
};
function fireFrame(kind, v, lean) {
  const g = grid(FW, FH), [P, H] = pen(g);
  ashRing(P, H);
  if (kind === "catch") { // the pile still standing, small flames at its foot
    const rows = pileFrame(5, false);
    rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(x, y, c); }));
  }
  const hs = FLAMES[kind];
  const from = BASE - (kind === "catch" ? 0 : 2);
  hs.forEach((raw, c) => {
    const h = v ? hs[(c + 1) % 16] : raw;
    for (let i = 0; i < h; i++) {
      const x = 14 + c + Math.round((i / 20) * lean), inner = i < h * 0.55 && c > 3 && c < 12;
      P(x, from - i, inner ? (i < h * 0.28 ? "W" : "F") : "E");
    }
  });
  if (kind !== "catch") { line(g, 11, BASE, 30, BASE - 2, "a"); line(g, 33, BASE, 14, BASE - 2, "x"); H(12, 31, BASE, "a"); }
  return out(g);
}
function emberPic(kind, v) {
  const g = grid(FW, FH), [P, H] = pen(g);
  ashRing(P, H);
  if (kind === "emb") {
    for (let y = BASE - 2; y <= BASE; y++) for (let x = 10 + (BASE - y) * 3; x <= 33 - (BASE - y) * 3; x++) P(x, y, ["E", "a", "F", "E", "d", "E", "a"][(x * 3 + y * 5 + v * 2) % 7]);
  } else if (kind === "last") {
    H(11, 32, BASE, "A"); H(15, 28, BASE - 1, "A");
    for (const x of v ? [15, 21, 22, 29] : [16, 21, 27, 28]) { P(x, BASE, "E"); P(x, BASE - 1, x % 2 ? "F" : "E"); }
  } else {
    const n = kind === "ash" ? 4 : 2;
    for (let i = 0; i < n; i++) H(12 + i * 3, 31 - i * 3, BASE - i, i % 2 ? "H" : "A");
    for (let x = 13; x < 31; x += 4) P(x, BASE, "z");
  }
  return out(g);
}
// The catching fire, step by step: the flames climb, the wood blackens and sinks.
const BURN = [[28, 0, 0.3], [28, 1, 0.5], [27, 1, 0.75], [23, 2, 0.95], [17, 2, 1], [11, 3, 1]];
function burnFrame([h, char, share], v, lean) {
  const g = grid(FW, FH), [P, H] = pen(g);
  ashRing(P, H);
  pileArt(h, 13, false, char).forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(x, y, c); }));
  FLAMES.full.forEach((raw, c) => {
    const tall = Math.round((v ? FLAMES.full[(c + 1) % 16] : raw) * share);
    for (let i = 0; i < tall; i++) {
      const inner = i < tall * 0.55 && c > 3 && c < 12;
      P(14 + c + Math.round((i / 20) * lean), BASE - i, inner ? (i < tall * 0.28 ? "W" : "F") : "E");
    }
  });
  return out(g);
}
const FIRE_LIST = [], STATES = {};
const addState = (name, ...frames) => { STATES[name] = frames.length > 1 ? [FIRE_LIST.length, frames.length] : FIRE_LIST.length; FIRE_LIST.push(...frames); };
for (let l = 1; l <= 5; l++) addState(`p${l}`, pileFrame(l, false));
for (let l = 1; l <= 5; l++) addState(`p${l}s`, pileFrame(l, true));
for (const [suffix, lean] of [["", 0], ["R", 9], ["L", -9]]) for (const k of ["catch", "full", "mid", "low", "lower"]) addState(k + suffix, fireFrame(k, 0, lean), fireFrame(k, 1, lean));
addState("emb", emberPic("emb", 0), emberPic("emb", 1));
addState("last", emberPic("last", 0), emberPic("last", 1));
addState("ash", emberPic("ash", 0));
addState("ashless", emberPic("less", 0));
for (const [suffix, lean] of [["", 0], ["R", 9]]) BURN.forEach((b, i) => addState(`burn${i}${suffix}`, burnFrame(b, 0, lean), burnFrame(b, 1, lean)));

// ---- art: things
const rows = (...r) => [r];
// (as long in the arms and on the pile as it is on the shoulder)
const BUNDLE = rows(
  "b...t....t..b.",
  ".bb.t...bt.bb.",
  "lllbtbbbbtllt.",
  "aaaatallaatbbb",
  "bbblttbbbbtllb",
  "..a.tataaatt..",
  ".a..b.....b.a.");
const TWIG = rows("..........b...", ".b.......b....", "..b.....b.....", "bbbbbbbbbbbbbb", "......b.......", ".......b......");
const branchRows = () => {
  const g = grid(42, 13), [P, H] = pen(g);
  line(g, 0, 8, 41, 8, "a"); line(g, 0, 9, 30, 9, "b");
  for (const [x, y] of [[10, 1], [18, 2], [26, 1], [34, 3]]) { line(g, x - 5, 8, x + 3, y + 1, "a"); for (const [a, b] of [[2, 0], [3, 0], [4, 1], [1, 1], [3, 2], [0, 2], [5, 2]]) P(x + a, y + b - 1 < 0 ? 0 : y + b - 1, (a + b) % 2 ? "e" : "i"); }
  for (const x of [15, 23, 31]) { line(g, x, 9, x + 5, 12, "a"); P(x + 6, 12, "e"); }
  for (let x = 36; x < 42; x++) { P(x, 6, "e"); P(x, 10, "i"); if (x % 2) { P(x, 5, "i"); P(x, 11, "e"); } }
  return [out(g)];
};
const BRANCH = branchRows();
const STICK = rows(".........F.", "........EFE", "........EFE", ".......bbE.", ".....bb....", "...bb......", ".bb........", "b..........");
const ladderRows = () => {
  const g = grid(17, 28);
  line(g, 0, 27, 11, 0, "l"); line(g, 1, 27, 12, 0, "b"); line(g, 5, 27, 16, 0, "l"); line(g, 6, 27, 16, 2, "b");
  for (let y = 2; y < 28; y += 4) { const x = Math.round(11 - (y * 11) / 27); line(g, x + 1, y, x + 5, y, "l"); }
  return [out(g)];
};
const LADDER = ladderRows();
// herbs: long stems with small yellow and white flowers
const PLANT = rows("yy.....", "yy..nn.", ".f..nn.", ".f...f.", "..f.f..nn", "..f.f.f..", "...fff...", "....f....", "....f....").map((f) => f.map((r) => r.padEnd(9, ".")));
const RIME = PLANT.map((f) => f.map((r, y) => r.replace(/f/g, (m, x) => ((x + y) % 2 ? "n" : "f"))));
const SPRIG1 = rows("yy.", "yy.", ".f.", ".f.", ".f.", ".f.", ".f.");
const SPRIG2 = rows("yy..nn", "yy..nn", ".f..f.", ".f.f..", "..ff..", "..f...", "..f...");
const BUNCH = rows("yy.nn.yy", "yy.nn.yy", ".f..f..f", ".f..f.f.", "..f.ff..", "...ff...", "...ff...", "..f.f.f.");
const TIED = rows("yy.nn.yy", "yy.nn.yy", ".f..f..f", ".f..f.f.", "..f.ff..", ".QQQQQQ.", "...ff..Q", "..f.f.f.");
const HUNG = rows("..f.f.f.", "...ff...", ".QQQQQQ.", "..f.ff..", ".f..f.f.", ".f..f..f", "yy.nn.yy", "yy.nn.yy");
const THREAD = rows("QQQ..", "...Q.", "..QQ.", ".Q...", ".QQQ.");
const SHOVEL = rows("..........zmm", "bbbbbbbbbbmmm", "..........zmm");
const HEAP = rows(".HH.", "HAHH", "AHAH");
// (knee high on a grown-up)
const pailRows = (n) => rows(n > 1 ? ".HAHH." : n ? "..HA.." : "......", "zzzzzz", "mmmmmm", "mzzzzm", ".mmmm.");
const CABBAGE = rows("..ff..", ".fefe.", "ffefff", "feffef", "iffffi", ".iiii.");
const CABBAGE_S = rows("..nn..", ".nnnn.", "nnefnn", "feffef", "iffffi", ".iiii.");
const doorRows = () => {
  const g = grid(16, 26), [P, H, V] = pen(g);
  H(1, 14, 0, "m"); H(0, 15, 1, "m"); H(0, 15, 2, "z");
  for (let y = 3; y < 26; y++) { H(0, 1, y, y % 4 ? "m" : "z"); H(14, 15, y, y % 4 ? "m" : "z"); for (let x = 2; x <= 13; x++) P(x, y, x % 4 === 1 ? "a" : "b"); }
  P(8, 5, "k"); P(7, 5, "k"); P(12, 15, "y"); H(2, 13, 9, "a"); H(2, 13, 20, "a");
  return [out(g)];
};
const DOOR = doorRows();
const HOG = [
  ["....aaaa....", "..aalalala..", ".alalalalas.", "alalalalasks", "aaaaaaaassss", ".ssssssssss.", "..k..k..k..."],
  ["....aaaa....", "..aalalala..", ".alalalalas.", "alalalalasks", "aaaaaaaassss", ".ssssssssss.", ".k..k....k.."],
];
const NOTE = rows("..yy.", "..y.y", "..y..", "..y..", "yyy..", "yyy..");
const PUFFS = rows(".WW..", "WWWWW", ".WWW.");
const THING_DEFS = {
  bundle: { frames: BUNDLE }, twig: { frames: TWIG }, branch: { frames: BRANCH }, stick: { frames: STICK },
  ladder: { frames: LADDER }, plant: { frames: PLANT }, rime: { frames: RIME }, sprig1: { frames: SPRIG1 }, sprig2: { frames: SPRIG2 }, bunch: { frames: BUNCH }, tied: { frames: TIED }, hung: { frames: HUNG },
  thread: { frames: THREAD }, shovel: { frames: SHOVEL }, heap: { frames: HEAP }, pail0: { frames: pailRows(0) }, pail1: { frames: pailRows(1) }, pail2: { frames: pailRows(2) },
  cabbage: { frames: CABBAGE }, cabbageSnow: { frames: CABBAGE_S }, door: { frames: DOOR }, hog: { frames: HOG }, note: { frames: NOTE },
  puff: { frames: PUFFS, pal: { ...SJ_PAL, o: "#7f97b8", W: "#f4f8ff" } },
  smoke: { frames: PUFFS, pal: { ...SJ_PAL, o: "#6d717b", W: "#c4c7cf" } },
};
for (const d of Object.values(THING_DEFS)) d.pal = d.pal || SJ_PAL;
const FIRE_DEF = { fire: { frames: FIRE_LIST, pal: SJ_PAL, ring: false } };
const sprites = lazyArt({ ...THING_DEFS, ...FIRE_DEF });
const ART = { ...THING_DEFS, ...FIRE_DEF, ...Object.assign({}, ...Object.values(FOLK_DEFS)) };

// ---- the story's choices (pure; the unit tests check them)
const partDay = (ctx) => (ctx.part === "lead" ? -1 : ctx.dayIndex || 0);
const hourOf = (ctx) => (smallHours(ctx) ? "small" : ctx.phase);
const windy = (ctx) => windOf(ctx) === 2;
const fireFor = (ctx, kind) => kind + (windy(ctx) ? "R" : "");
// which variant of the clothes
function dressOf(ctx) {
  if (ctx.family === "rain" || ctx.family === "storm") return "H";
  if (ctx.band === "freezing") return "C";
  if (ctx.band === "hot" || ctx.temperature >= 25) return "S";
  return windy(ctx) ? "W" : "";
}
function planOf(ctx, st = {}) {
  const d = partDay(ctx), h = hourOf(ctx), early = h === "small" || h === "dawn";
  let scene;
  if (d < 0) scene = early || h === "night" ? "asleep" : "bring";
  else if (d === 0) {
    scene = early ? "asleep" : h === "morning" ? "bring" : h === "afternoon" ? "top" : h === "dusk" ? (st.lit ? "ring" : "light") : st.last === "ring" ? "jump" : "ring";
    if ((scene === "ring" || scene === "jump") && ctx.family === "storm") scene = "warm";
  } else scene = h === "small" ? "glow" : h === "dawn" ? "herbs" : h === "morning" ? "ashes" : h === "afternoon" ? (st.last === "ashes" ? "hang" : "ashes") : "hang";
  // the pile's step at the start of a scene
  const level = scene === "bring" ? (d === 0 ? 3 : h === "morning" ? 1 : h === "afternoon" ? 2 : 3)
    : scene === "asleep" ? (d < 0 && h !== "night" ? 1 : 3) : scene === "top" ? 4 : 5;
  const soft = ctx.family === "rain" || ctx.family === "storm" || ctx.band === "hot" || ctx.temperature >= 25;
  const big = fireFor(ctx, soft ? "mid" : "full"), knee = fireFor(ctx, soft ? "lower" : "low");
  const snow = ctx.family === "snow" ? "s" : "";
  const fire = scene === "asleep" || scene === "bring" || scene === "top" || scene === "light" ? `p${level}${snow}`
    : scene === "ring" || scene === "warm" ? (h === "dusk" ? big : knee) : scene === "jump" ? "emb" : scene === "glow" ? "last" : "ash";
  return { scene, level, fire, home: scene === "ashes" || scene === "hang", bunch: scene === "hang" && (h === "dusk" || h === "night") };
}
// Every scene a window of this context can play, in order, from a fresh date.
function sceneOf(ctx) {
  const list = [];
  let st = {};
  for (let i = 0; i < 4; i++) {
    const s = planOf(ctx, st).scene;
    if (!list.includes(s)) list.push(s);
    st = { ...st, lit: st.lit || s === "light", last: s };
  }
  return list;
}
// The green on a card w px wide: its width, and whether there is room for a
// ring (260 px or more); null below 200 px.
function stageOn(w) {
  if (w < 200) return null;
  const width = 4 * Math.floor(Math.min(w - 4, 380) / 4), half = width / 2;
  return { w: width, half, ring: w >= 260, gap: Math.min(28, Math.floor((half - 16) / 4)) };
}
// How far up the green (px) somebody stands at dx in the ring.
const ringLift = (dx, gap) => Math.round(16 * Math.max(0, 1 - (dx / (4.4 * gap)) ** 2));
const RING = ["st", "mo", "bo", "yw", "ym", "gi", "gf"];
// Where each stands round the fire, degrees from the front: nobody at the
// front's middle (0) or the back's (180), so the flames are seen between them
// and nobody stands still in them.
const RING_AT = [31, 90, 143, 217, 251, 296, 329];
// Passing behind the fire's middle, a dancer is smaller: 0 (where they stand)
// to 1 (right behind).
const behind = (th) => (Math.cos(th) < 0 ? Math.max(0, 1 - Math.abs(Math.sin(th)) / 0.5) : 0);

// ---- the stage
// The grass's height (px) at dx from the fire, on a green width px wide.
const hillAt = (dx, width) => 2 * Math.min(10, Math.max(2, Math.round(10 * (1 - Math.abs(dx / (width * 0.42)) ** 2.4))));
const groundCache = new Map();
// the grass under the fire, two art rows thick at its ends, a low rise in the middle
function groundPic(width, snow) {
  const key = `${width},${snow}`;
  if (!groundCache.has(key)) {
    const w = width / 2, H = 10, g = grid(w, H), [P] = pen(g), R = w * 0.42;
    for (let x = 0; x < w; x++) {
      const dx = x - w / 2, n = Math.max(2, Math.round(10 * (1 - Math.abs(dx / R) ** 2.4)));
      for (let i = 0; i < Math.min(n, H); i++) {
        const y = H - 1 - i, topRow = i === Math.min(n, H) - 1;
        let c = topRow ? "e" : (x * 7 + y * 11) % 13 === 0 ? "e" : "i";
        // (the snow is gone in a ring round the fire)
        if (snow) c = Math.abs(dx) < 26 && i < Math.round(5 * Math.sqrt(1 - (dx / 26) ** 2)) ? ((x * 3 + y) % 7 ? "i" : "L") : topRow ? "n" : (x * 7 + y * 11) % 17 === 0 ? "g" : "P";
        P(x, y, c);
      }
    }
    groundCache.set(key, paint([out(g)], 2, false, SJ_PAL));
  }
  return groundCache.get(key);
}
// Where the garden and the door stand, px from the green's left.
function homeAt(width) {
  const half = width / 2, door = half >= 150 ? width - 64 : width - 40;
  const step = Math.min(13, Math.floor((door - half - 2) / 6));
  return { door, bed: door - 4 - step * 6, step };
}
function drawGreen(run, box) {
  const S = sprites(), b = box.data, st = b.stage, wrap = box.el.querySelector(".ember-w");
  if (!wrap) return;
  const g = groundPic(st.w, b.snow);
  wrap.insertAdjacentHTML("beforebegin", imgHtml(g, 0, box.h - g.h, { attrs: 'data-sj="ground"' }));
  if (b.fog) wrap.insertAdjacentHTML("beforebegin", `<div data-sj="fog" style="position:absolute;left:${st.half - 60}px;top:${box.h - 76}px;width:120px;height:76px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,215,160,.9),rgba(255,190,120,.5) 55%,rgba(255,190,120,0))"></div>`);
  if (b.home) {
    const at = homeAt(st.w);
    let html = `<div data-sj="home">${imgHtml(S.door, at.door, box.h - S.door.h - 2, { attrs: 'data-sj="door"' })}`;
    if (b.bunch) html += imgHtml(S.hung, at.door + 8, box.h - S.door.h + 10, { attrs: 'data-sj="hung"' });
    html += `<div data-sj="soil" style="position:absolute;left:${at.bed - 2}px;top:${box.h - 6}px;width:${at.step * 6 + 4}px;height:6px;background:#6a4a2a"></div>`;
    const cab = b.snow ? S.cabbageSnow : S.cabbage;
    for (let i = 0; i < 6; i++) html += imgHtml(cab, at.bed + i * at.step - 2, box.h - cab.h - 1, { attrs: 'data-sj="cabbage"' });
    wrap.insertAdjacentHTML("afterend", html + "</div>");
  }
}
function greenDecor(run, card, stage, p, looks) {
  let d = run.sjGreen;
  const data = { stage, snow: looks.snow, fog: looks.fog && !/^(p\d|ash)/.test(p.fire), home: p.home, bunch: p.bunch };
  data.v = `${data.snow}${data.fog}${data.home}${data.bunch}`;
  if (d && !d.dead) {
    // what stands on the green changes by a cross-fade, never a cut
    const { stage: _s, v, ...next } = data;
    Object.assign(d.data, next);
    fadeFrame(run, d, v, 900, "v").catch(() => {});
    return d;
  }
  const S = sprites();
  d = run.sjGreen = emberFire(run, card, {
    id: "sj-green", sprite: S.fire, frames: STATES, lit: FIRE_LIST, state: p.fire, at: 0.5, zone: "centre-top",
    w: stage.w, inset: 2, sink: 1, step: 420, glow: 56, glowMax: 56, glowAt: [FW, 48], smokeAt: [FW, 24],
    lean: (ctx) => (windOf(ctx) >= 2 ? 34 : 0), data, grow: fadeIn, leave: fadeOut, drawn: (box) => drawGreen(run, box),
  });
  return d;
}
function pickStage(run) {
  const own = ownCard(run), all = DECOR.forPass(run.owner);
  let card = all.find((c) => c.el === run.sjCard && c.width >= 200);
  if (!card) {
    const fits = upperCards(all, 200, 0.95).filter((c) => c.el !== own && (c.room == null || c.room >= 72));
    const sorted = fits.slice().sort((a, b) => (b.width >= 260) - (a.width >= 260));
    card = blankFirst(sorted, { w: 240, up: 72 })[0] || null;
  }
  run.sjCard = card && card.el;
  return card || null;
}

// ---- the people
// the young woman, written out for the self-test's conformance check
const HEROINE = { name: "yw" };
const speedOf = (X) => Math.max(44, X.width / 8);
function figure(X, key, o = {}) {
  const bare = o.bare && key === "yw";
  let v = X.dress === "W" ? "Wf" : X.dress;
  if (bare) v = v === "H" || v === "C" ? `${v}B` : "B";
  const sp = sheetArt(key, v);
  const a = X.C.actor(sp, o.name || (key === "yw" ? HEROINE.name : key), { speed: o.speed || X.speed, cycle: 560, dress: (el) => {
    const strips = {};
    if (X.look.acc === "snow") strips.snow = paintSnow(key, v);
    LOOKS.dress(X.run, el, X.look, { umbrella: null, strips, sweat: false });
  } });
  a.key = key;
  a.v = v;
  // the wind blows one way on the screen, whichever way somebody faces
  if (X.dress === "W") a.wind = [sp, sheetArt(key, "Wb")];
  a.el.style.opacity = "0";
  if (X.fog) a.el.fr.style.filter = "saturate(.35) brightness(1.15)";
  if (X.look.breath) {
    let next = performance.now() + Math.random() * 900;
    follow(X.run, a.el, (pos, el) => {
      if (performance.now() < next || X.C.halted || !shown(el)) return;
      next = performance.now() + 1500 + Math.random() * 700;
      rise(X.run, X.run.stage, sprites().puff, pos.x + pos.d * 15, pos.top + (FOLK[key].kid ? 24 : 16), { up: 8, ms: 1100, dx: pos.d * 10 });
    }, 120).catch(() => {});
  }
  return a;
}
const snowCache = new Map();
function paintSnow(key, v) {
  const id = key + v;
  if (!snowCache.has(id)) snowCache.set(id, paint(snowTop(sheetOf(key, v.replace(/B$/, ""), v.endsWith("B") && v !== "Wb"), { maxRow: 3, rel: true }), 2, false, SJ_PAL));
  return snowCache.get(id);
}
const groundY = (X, lift = 0) => X.ground - lift;
const pose = (X, a, name, d) => X.C.pose(a, F[name], d != null ? d : a.d);
const alpha = (X) => (X.fog ? 0.82 : 1);
const fade = (X, a, from, to, ms = 500) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
const show = (X, a, ms) => fade(X, a, 0, alpha(X), ms);
const gone = (X, a, ms = 500) => fade(X, a, alpha(X), 0, ms);
const at = (X, a, dx, d, lift = 0, name = "stand") => { X.C.place(a, X.cx + dx, groundY(X, lift), d); pose(X, a, name, d); };
// Walk to dx. o: legs ("w", "c", "p", "f", "b", "d"), lift, end (pose), face, speed.
async function go(X, a, dx, o = {}) {
  const x = X.cx + dx, y = groundY(X, o.lift || 0), legs = o.legs || "w";
  const len = Math.hypot(x - a.x, y - a.y), dir = o.dir || Math.sign(x - a.x) || a.d;
  if (len > 1) {
    X.C.pose(a, { from: F[`${legs}0`], n: 4, ms: o.cycle || 560 }, dir);
    if (!(await X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, x, y)], (len / (o.speed || a.speed)) * 1000))) return false;
  }
  a.x = x;
  a.y = y;
  pose(X, a, o.end || "stand", o.face || dir);
  return true;
}
// The first steps from a place in the ring back to the grass's line (px).
const SLOPE_STEP = 24;
// Come in: fade in standing at the green's end of side (-1 left, 1 right),
// then walk to dx (o.via: there first, on the grass's line).
async function enter(X, a, side, dx, o = {}) {
  at(X, a, side * X.edge, -side);
  if (!(await show(X, a, 350))) return false;
  if (o.via != null && !(await go(X, a, o.via, { legs: o.legs }))) return false;
  return go(X, a, dx, o);
}
// Several from their own ends: the one going farthest first, a body apart.
function troop(X, list, o = {}) {
  const order = list.slice().sort((p, q) => Math.abs(p.dx) - Math.abs(q.dx));
  const count = {};
  return Promise.all(order.map(async (p) => {
    const side = Math.sign(p.dx) || -1, i = (count[side] = (count[side] || 0) + 1) - 1;
    p.a.speed = X.speed * 1.3;
    if (!(await X.C.wait((i * 36 / p.a.speed) * 1000))) return false;
    // (in front of the fire: along the grass's own line, then down to the spot)
    const via = p.lift < 0 ? p.dx + side * SLOPE_STEP : null;
    return enter(X, p.a, side, p.dx, { lift: p.lift, via, face: p.face || -side, end: p.end, legs: p.legs || o.legs });
  })).then((r) => r.every(Boolean));
}
// Leave by their own ends, the outermost first. o: legs, end; slope: from a
// place higher or lower on the green, back to the grass's line in the first
// steps.
function goHome(X, list, o = {}) {
  const order = list.slice().sort((a, b) => Math.abs(b.x - X.cx) - Math.abs(a.x - X.cx));
  const count = {};
  return Promise.all(order.map(async (a) => {
    const side = a.x < X.cx ? -1 : 1, i = (count[side] = (count[side] || 0) + 1) - 1;
    a.speed = X.speed * 1.4;
    if (!(await X.C.wait((i * 36 / a.speed) * 1000))) return false;
    if (o.slope && !(await go(X, a, a.x - X.cx + side * SLOPE_STEP, { dir: side, legs: o.legs }))) return false;
    if (!(await go(X, a, side * X.edge, { dir: side, legs: o.legs, end: o.end }))) return false;
    return gone(X, a, 350);
  })).then((r) => r.every(Boolean));
}
// A thing in the near hand of a pose: (ax, ay) is the art px of the thing
// that lies in the hand.
function give(X, a, thing, ax, ay, name, poseName) {
  const [hx, hy] = handAt(a.key, poseName);
  const img = X.run.wear(a.el, sprites()[thing], 2 * (hx + 1) - 2 * (ax + 1), 2 * (hy + 1) - 2 * (ay + 1), name || thing);
  // in one step: never a half-clear bundle or stem on its way
  img.getAnimations().forEach((f) => f.cancel());
  return img;
}
const take = (a, name) => {
  const img = a.el.querySelector(`img[data-look="${name}"]`);
  if (img) img.sfOut = true;
  propDrop(a, name);
};
// A thing by itself, its bottom middle dx from the fire, up px above the card.
function prop(X, thing, dx, up = 0, d = 1, name) {
  const a = X.C.actor(sprites()[thing], name || thing);
  X.C.place(a, X.cx + dx, X.ground - up, d);
  a.el.style.opacity = "0";
  return a;
}
const moveTo = async (X, a, dx, up, ms) => {
  const x = X.cx + dx, y = X.ground - up;
  if (!(await X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, x, y)], ms))) return false;
  a.x = x;
  a.y = y;
  return true;
};
// A warm light on a face, while the fire burns.
const warm = (a) => a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(30, 20, FOLK[a.key].kid ? 24 : 14, { opacity: 0.55, bg: "radial-gradient(closest-side,rgba(255,196,60,.9),rgba(255,180,50,0))", attrs: 'data-look="warm"' }));
// Wood and ash never turn see-through: from or to a picture with them, at
// once; flames and embers alone cross-fade.
const WHOLE = /^(p\d|catch|burn|ash)/;
const wholeFrame = (f) => Object.entries(STATES).some(([name, v]) => WHOLE.test(name) && (Array.isArray(v) ? f >= v[0] && f < v[0] + v[1] : v === f));
const fadeMs = (from, state, ms) => (WHOLE.test(state) || wholeFrame(from) ? 0 : ms);
const setFire = (X, state, ms = 1500) => emberSet(X.run, X.green, state, fadeMs(X.green.data.f, state, ms));
// Hot: the stout man takes off his hat and fans himself with it.
async function fanning(X, a) {
  for (let i = 0; i < 8 && !X.C.halted && !X.run.dead; i++) {
    pose(X, a, i % 2 ? "fanB" : "fanA");
    if (!(await X.C.wait(280))) return false;
  }
  pose(X, a, "stand");
  return true;
}

// ---- the scenes
async function asleep(X) {
  const { C } = X, S = sprites();
  // stars over the dark green
  [[-96, 74], [-62, 96], [-24, 82], [30, 100], [66, 72], [104, 90]].filter(([dx]) => Math.abs(dx) <= X.edge).forEach(([dx, up], i) => {
    const r = document.createElement("div");
    r.dataset.sj = "star";
    r.dataset.sfTied = "";
    r.style.cssText = `position:absolute;left:${X.cx + dx}px;top:${X.ground - up}px;width:2px;height:2px;background:#fff6c0;box-shadow:-2px 0 #ffd75a,2px 0 #ffd75a,0 -2px #ffd75a,0 2px #ffd75a,0 0 5px 2px rgba(255,215,90,.6)`;
    X.run.stage.appendChild(r);
    X.extra.push(r);
    X.run.fx(r, [{ opacity: 1 }, { opacity: 0.45 }, { opacity: 1 }], { duration: 1600 + i * 230, iterations: Infinity });
  });
  const twig = prop(X, "twig", -20, 0);
  await $(show(X, twig));
  const h = C.actor(S.hog, "hedgehog", { speed: 34 });
  C.place(h, X.cx - X.edge, X.ground, 1);
  h.el.style.opacity = "0";
  const trot = async (dx) => {
    const x = X.cx + dx;
    C.pose(h, { from: 0, n: 2, ms: 260 }, Math.sign(x - h.x) || 1);
    if (!(await C.move(h.el, [C.at(h, h.x, h.y), C.at(h, x, h.y)], (Math.abs(x - h.x) / h.speed) * 1000))) return false;
    h.x = x;
    C.pose(h, 0);
    return true;
  };
  await $(fade(X, h, 0, 1));
  await $(trot(-46));
  for (let i = 0; i < 3; i++) { bob(X.run, h, [0, -4, 0], 420); await $(C.wait(600)); }
  // the end of the twig in its snout: it pulls it out backwards
  twig.el.parentNode.appendChild(twig.el);
  C.pose(h, { from: 0, n: 2, ms: 260 }, 1);
  await $(Promise.all([C.move(h.el, [C.at(h, h.x, h.y), C.at(h, X.cx - 66, h.y)], 900), moveTo(X, twig, -40, 0, 900)]).then((r) => r.every(Boolean)));
  h.x = X.cx - 66;
  C.pose(h, 0);
  await $(C.wait(500));
  // round goes its head, the twig with it
  C.pose(h, 0, -1);
  await $(moveTo(X, twig, -92, 0, 300));
  await $(C.wait(700));
  // off with it in its mouth, the same way it came
  const x1 = X.cx - X.edge, ms = (Math.abs(x1 - h.x) / h.speed) * 1000;
  C.pose(h, { from: 0, n: 2, ms: 260 }, -1);
  await $(Promise.all([C.move(h.el, [C.at(h, h.x, h.y), C.at(h, x1, h.y)], ms), moveTo(X, twig, -X.edge - 26, 0, ms)]).then((r) => r.every(Boolean)));
  h.x = x1;
  await $(Promise.all([fade(X, h, 1, 0), gone(X, twig)]).then((r) => r.every(Boolean)));
}
async function bring(X) {
  const { C, p } = X, snow = X.looks.snow ? "s" : "";
  // the young woman, a bundle on her shoulder: into both arms and onto the pile
  const yw = figure(X, "yw");
  await $(enter(X, yw, -1, -46, { legs: "c", end: "c1", face: 1 }));
  await $(C.wait(900));
  pose(X, yw, "hold", 1);
  give(X, yw, "bundle", 4, 3, "bundle", "hold");
  await $(C.wait(900));
  const hers = prop(X, "bundle", -26, 8);
  hers.el.style.opacity = "1";
  take(yw, "bundle");
  pose(X, yw, "bend", 1);
  await $(moveTo(X, hers, -14, 6, 700));
  await $(C.wait(700));
  pose(X, yw, "stand", 1);
  await $(C.wait(300));
  await $(go(X, yw, -X.edge, { dir: -1, speed: 66 }));
  await $(gone(X, yw, 350));
  // the grandfather, one thin twig in both hands
  const gf = figure(X, "gf", { speed: X.speed * 0.8 });
  give(X, gf, "twig", 4, 3, "twig", "p0");
  await $(enter(X, gf, -1, -48, { legs: "p", end: "hold" }));
  await $(C.wait(900));
  const twig = prop(X, "twig", -30, 14);
  twig.el.style.opacity = "1";
  take(gf, "twig");
  pose(X, gf, "bend", 1);
  await $(moveTo(X, twig, -8, 14, 900));
  await $(C.wait(700));
  pose(X, gf, "stand", 1);
  await $(go(X, gf, -Math.min(100, X.edge - 8), { dir: -1, face: 1 }));
  // the boy drags a branch three times his size, walking backwards
  const start = Math.min(X.edge - 80, 92), stop = 40;
  const bo = figure(X, "bo"), br = prop(X, "branch", start + 50, 2);
  at(X, bo, start, 1, 0, "pull");
  await $(Promise.all([show(X, bo), show(X, br)]).then((r) => r.every(Boolean)));
  for (let i = 1; i <= 2; i++) {
    const dx = start - ((start - stop) * i) / 2;
    pose(X, bo, i % 2 ? "pull2" : "pull", 1);
    await $(Promise.all([go(X, bo, dx, { legs: "d", dir: -1, face: 1, end: "pull", speed: 24 }), moveTo(X, br, dx + 50, 2, (Math.abs(bo.x - X.cx - dx) / 24) * 1000)]).then((r) => r.every(Boolean)));
    await $(C.wait(450));
  }
  // the young man takes the other end, and together they set it up
  const ym = figure(X, "ym", { speed: 70 }), far = Math.min(X.edge, stop + 104);
  await $(enter(X, ym, 1, far, { face: -1 }));
  pose(X, ym, "bend", -1);
  await $(C.wait(500));
  pose(X, ym, "hold", -1);
  await $(C.wait(700));
  // the foot stays on the ground (the branch turns about its thick end), the top goes over onto the pile
  br.el.sq.style.transformOrigin = "2px 18px";
  X.run.fx(br.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(-142deg)" }], { duration: 2600, easing: "ease-in-out", fill: "forwards" });
  pose(X, bo, "high", 1);
  await $(Promise.all([
    moveTo(X, br, 90, -10, 700),
    go(X, bo, stop - 6, { legs: "d", dir: -1, face: 1, end: "high", speed: 30 }),
    go(X, ym, 70, { legs: "p", dir: -1, end: "high", speed: 28 }),
  ]).then((r) => r.every(Boolean)));
  br.el.sq.style.transform = "rotate(-142deg)";
  await $(C.wait(1100));
  pose(X, bo, "stand", 1);
  pose(X, ym, "stand", -1);
  await $(C.wait(700));
  // what was laid is the pile now
  // the bundle and the twig are part of the pile, between one picture and the next
  const grown = setFire(X, `p${p.level + 1}${snow}`);
  for (const t of [hers, twig]) t.el.style.opacity = "0";
  await $(grown);
  await $(C.wait(900));
  await $(goHome(X, [gf, bo, ym]));
  await $(gone(X, br, 900));
}
async function top(X) {
  const { C } = X;
  const ladder = prop(X, "ladder", -30, 0);
  await $(show(X, ladder));
  const st = figure(X, "st"), ym = figure(X, "ym"), yw = figure(X, "yw");
  const watchers = [["mo", 48], ["gf", 82], ["gi", 116]].filter(([, dx]) => dx <= X.edge).map(([k, dx]) => ({ a: figure(X, k), dx }));
  await $(Promise.all([
    troop(X, [{ a: ym, dx: -30, face: 1 }, { a: st, dx: -54, face: 1, end: "hold" }]),
    troop(X, watchers),
  ]).then((r) => r.every(Boolean)));
  st.el.parentNode.appendChild(st.el);
  await $(enter(X, yw, 1, 20, { face: -1, legs: "c", end: "c1" }));
  // up the ladder
  ladder.el.parentNode.insertBefore(ladder.el, ym.el);
  pose(X, ym, "w1", 1);
  await $(go(X, ym, -30, { lift: 14, dir: 1, speed: 22 }));
  await $(go(X, ym, -23, { lift: 24, dir: 1, speed: 22, face: -1 }));
  st.el.parentNode.appendChild(st.el);
  // she reaches him the last bundle: both have it for a moment
  await $(C.wait(500));
  pose(X, yw, "high", -1);
  give(X, yw, "bundle", 6, 3, "bundle", "high");
  await $(go(X, yw, 8, { legs: "p", dir: -1, end: "high", speed: 24 }));
  await $(C.wait(600));
  pose(X, ym, "bend", 1);
  await $(C.wait(800));
  give(X, ym, "bundle", 6, 3, "bundle", "hold");
  take(yw, "bundle");
  pose(X, yw, "look", -1);
  pose(X, ym, "hold", 1);
  await $(C.wait(500));
  await $(go(X, ym, -18, { lift: 30, dir: 1, speed: 18, legs: "p", end: "high" }));
  take(ym, "bundle");
  give(X, ym, "bundle", 6, 3, "bundle", "high");
  await $(C.wait(900));
  const last = prop(X, "bundle", -1, 42);
  last.el.style.opacity = "1";
  take(ym, "bundle");
  await $(C.wait(800));
  await $(go(X, ym, -23, { lift: 24, dir: 1, face: 1, speed: 20 }));
  await $(go(X, ym, -36, { lift: 0, dir: -1, face: 1, speed: 26 }));
  // everybody looks up at it, some pointing
  [st, ym, yw, ...watchers.map((w) => w.a)].forEach((a, i) => pose(X, a, i % 2 ? "gaze" : "point", a.x < X.cx ? 1 : -1));
  await $(C.wait(3600));
  await $(gone(X, ladder));
  await $(goHome(X, [st, ym, yw, ...watchers.map((w) => w.a)]));
  await $(gone(X, last, 900));
}
async function light(X) {
  const { C, p } = X;
  diaryMark(X.D, "lit");
  const spots = [["yw", -46], ["gf", -76], ["st", -110], ["bo", -140], ["mo", 46], ["ym", 78], ["gi", 110]].filter(([, dx]) => Math.abs(dx) <= X.edge);
  const R = Object.fromEntries(spots.map(([k, dx]) => [k, figure(X, k)]));
  const { yw, gf } = R;
  give(X, gf, "stick", 1, 6, "stick", "w0");
  await $(troop(X, spots.map(([k, dx]) => ({ a: R[k], dx }))));
  await $(C.wait(600));
  // from hand to hand
  pose(X, gf, "hold", 1);
  take(gf, "stick");
  give(X, gf, "stick", 1, 6, "stick", "hold");
  pose(X, yw, "hold", -1);
  await $(go(X, yw, -55, { legs: "p", dir: -1, end: "hold", speed: 20 }));
  await $(C.wait(900));
  give(X, yw, "stick", 1, 6, "stick", "hold");
  take(gf, "stick");
  pose(X, gf, "stand", 1);
  await $(C.wait(500));
  pose(X, yw, "hold", 1);
  take(yw, "stick");
  give(X, yw, "stick", 1, 6, "stick", "hold");
  await $(go(X, yw, -40, { legs: "p", dir: 1, end: "hold", speed: 18 }));
  pose(X, yw, "bend", 1);
  take(yw, "stick");
  give(X, yw, "stick", 1, 5, "stick", "bend");
  await $(C.wait(1600));
  await $(setFire(X, fireFor(X.ctx, "catch"), 700));
  // she leaves the stick in the foot of the pile
  const lit = prop(X, "stick", -18, 2);
  lit.el.style.opacity = "1";
  take(yw, "stick");
  await $(moveTo(X, lit, -12, 0, 400));
  await $(C.wait(500));
  pose(X, yw, "stand", 1);
  await $(Promise.all([go(X, yw, -46, { dir: -1, face: 1 }), gone(X, lit, 1200)]).then((r) => r.every(Boolean)));
  // the flames climb, the wood burns down
  for (let i = 0; i < BURN.length; i++) {
    await $(setFire(X, fireFor(X.ctx, `burn${i}`), 350));
    await $(C.wait(700));
  }
  const hot = X.ctx.band === "hot" || X.ctx.temperature >= 25 || X.ctx.family === "rain" || X.ctx.family === "storm";
  await $(setFire(X, fireFor(X.ctx, hot ? "mid" : "full"), 900));
  Object.values(R).forEach((a) => { warm(a); pose(X, a, "look"); });
  await $(C.wait(2000));
  Object.values(R).forEach((a) => pose(X, a, "warm"));
  if (X.dress === "S" && R.st) await $(fanning(X, R.st));
  await $(C.wait(3200));
  Object.values(R).forEach((a) => pose(X, a, "stand"));
  await $(goHome(X, Object.values(R)));
}
// The flames over the figures behind the fire: the same picture, on top.
function flamesOver(X) {
  const wrap = boxesOf(X.green).length && firstBox(X.green).el.querySelector(".ember-w");
  if (!wrap) return null;
  const r = wrap.getBoundingClientRect(), S = sprites(), v = STATES[X.p.fire];
  const a = X.C.actor(S.fire, "sj-flames");
  X.C.place(a, r.left + r.width / 2, r.bottom - 2, 1);
  if (Array.isArray(v)) X.C.pose(a, { from: v[0], n: v[1], ms: 420 * v[1] }, 1);
  else X.C.pose(a, v, 1);
  a.el.style.zIndex = 3;
  return a;
}
function notes(X, list, n) {
  for (let i = 0; i < n; i++) {
    const a = list[(i * 3) % list.length];
    X.run.later(i * 700, () => { if (!X.C.halted && a.el.isConnected) rise(X.run, X.run.stage, sprites().note, a.x + a.d * 6, a.y - a.h - 2, { up: 22, ms: 1600 }); });
  }
}
// ---- joined hands: arms drawn from dancer to dancer, on a small canvas
function armLayer(X, left, top, w, h, z) {
  const c = document.createElement("canvas");
  c.width = Math.ceil(w / 2);
  c.height = Math.ceil(h / 2);
  c.dataset.sj = "arms";
  c.dataset.sfTied = "";
  c.style.cssText = `position:absolute;left:${Math.round(left)}px;top:${Math.round(top)}px;width:${c.width * 2}px;height:${c.height * 2}px;image-rendering:pixelated;z-index:${z};pointer-events:none;opacity:${alpha(X)}`;
  X.run.stage.appendChild(c);
  X.extra.push(c);
  const g = c.getContext("2d"), ox = Math.round(left), oy = Math.round(top);
  return {
    clear: () => g.clearRect(0, 0, c.width, c.height),
    remove: () => c.remove(),
    // one arm, shoulder to hand, in the sleeve's colour
    arm(x0, y0, x1, y1, colour) {
      const ax = Math.round((x0 - ox) / 2), ay = Math.round((y0 - oy) / 2), bx = Math.round((x1 - ox) / 2), by = Math.round((y1 - oy) / 2);
      const n = Math.max(1, Math.abs(bx - ax), Math.abs(by - ay));
      const dots = Array.from({ length: n + 1 }, (_, i) => [Math.round(ax + ((bx - ax) * i) / n), Math.round(ay + ((by - ay) * i) / n)]);
      g.fillStyle = "#24170f";
      for (const [x, y] of dots) g.fillRect(x, y - 1, 1, 3);
      g.fillRect(bx - 1, by - 1, 3, 4);
      g.fillStyle = colour;
      for (const [x, y] of dots) g.fillRect(x, y, 1, 1);
      g.fillStyle = SJ_PAL.s;
      g.fillRect(bx - 1, by, 3, 2);
    },
  };
}
const sleeveOf = (a) => SJ_PAL[/^[HC]/.test(a.v) ? "c" : FOLK[a.key].shirt];
const shoulderOf = (a, toward) => ({ x: a.x + (toward < a.x ? -5 : 5) * (a.sc || 1), y: a.y - (FOLK[a.key].kid ? 12 : 22) * (a.sc || 1) });
// Two neighbours' hands, at the middle between them; k 0 hanging to 1 joined,
// up 0 to 1 lifted towards (cx, over their heads).
function clasp(layer, a, b, k = 1, up = 0, cx = 0, high = 16) {
  const p = shoulderOf(a, b.x), q = shoulderOf(b, a.x);
  let x = (p.x + q.x) / 2, y = (p.y + q.y) / 2 + 5;
  x += (cx - x) * 0.3 * up;
  y -= (high + 5) * up;
  for (const [s, who] of [[p, a], [q, b]]) layer.arm(s.x, s.y, s.x + (x - s.x) * k, s.y + 10 + (y - s.y - 10) * k, sleeveOf(who));
}
const ease = (p) => p - (0.6 * Math.sin(2 * Math.PI * p)) / (2 * Math.PI);
// The ring's turns: [ms, turns, skipping]; they end where they began.
const ROUND = [[7500, 1, false], [5000, 1, true], [700, 0, false], [5000, -1, true], [6000, -1, false]];
// f(how far 0 to 1, ms gone) every 40 ms for ms. → false once halted.
async function tween(X, ms, f) {
  const t0 = performance.now();
  for (;;) {
    const p = Math.min(1, (performance.now() - t0) / ms);
    f(p, p * ms);
    if (p >= 1) return true;
    if (!(await X.C.wait(40))) return false;
  }
}
// Fewer than 260 px: the couple on one side, two others on the other, each
// pair swaying hand in hand.
async function sway2(X) {
  const edge = X.edge;
  const list = [["yw", -Math.min(62, edge - 28)], ["ym", -Math.min(90, edge)], ["mo", Math.min(62, edge - 28)], ["gi", Math.min(90, edge)]].map(([k, dx]) => ({ a: figure(X, k), dx }));
  await $(troop(X, list));
  list.forEach((s) => warm(s.a));
  const all = list.map((s) => s.a), [yw, ym, mo, gi] = all, pairs = [[ym, yw], [mo, gi]];
  notes(X, all, 14);
  const layer = armLayer(X, X.cx - edge - 30, X.ground - 92, 2 * edge + 60, 120, 5);
  // the joined arms of the two, and each one's free arm hanging
  const link = (k, up) => {
    layer.clear();
    for (const [a, b] of pairs) {
      clasp(layer, a, b, k, up, (a.x + b.x) / 2, 20);
      for (const [who, other] of [[a, b], [b, a]]) {
        const side = other.x > who.x ? -1 : 1, s = shoulderOf(who, who.x + side);
        layer.arm(s.x, s.y, s.x + side * 4, s.y + (FOLK[who.key].kid ? 7 : 11), sleeveOf(who));
      }
    }
  };
  const inward = (s) => (pairs.some(([a]) => a === s.a) ? 1 : -1);
  list.forEach((s) => pose(X, s.a, "rs", inward(s)));
  await $(tween(X, 600, (p) => link(p, 0)));
  await $(tween(X, 13000, (p, t) => {
    const sway = 5 * Math.sin((Math.PI * t) / 1000) * (p < 1 ? 1 : 0), step = `rn${Math.floor(t / 220) % 4}`;
    list.forEach((s) => {
      X.C.place(s.a, X.cx + s.dx + sway, s.a.y, s.a.d);
      const name = p < 1 ? step : "rs";
      if (s.name !== name) pose(X, s.a, (s.name = name), inward(s));
    });
    link(1, 0);
  }));
  list.forEach((s) => pose(X, s.a, "rl", inward(s)));
  await $(tween(X, 700, (p) => link(1, p)));
  await $(X.C.wait(1800));
  await $(tween(X, 600, (p) => link(1, 1 - p)));
  layer.remove();
  list.forEach((s) => pose(X, s.a, "stand", inward(s)));
  await $(goHome(X, all));
}
async function ring(X) {
  const { C, stage } = X;
  diaryMark(X.D, "last", "ring");
  if (!stage.ring) return sway2(X);
  // the fire first (it was embers after a jump), then the flames' copy before those behind
  await $(setFire(X, X.p.fire, 900));
  const over = flamesOver(X);
  if (over) { over.el.style.opacity = "0"; await $(fade(X, over, 0, 1, 300)); }
  // round the fire: behind it a little higher, in front of it a little lower on the card
  const rx = Math.min(72, stage.half - 30), ry = 17, cy = X.ground - 3, n = RING.length;
  const list = RING.map((k, i) => {
    const th = (RING_AT[i] * Math.PI) / 180;
    const a = figure(X, k);
    a.el.style.zIndex = Math.cos(th) > 0 ? 4 : 1;
    return { a, th, dx: rx * Math.sin(th), lift: X.ground - (cy + ry * Math.cos(th)) };
  });
  const all = list.map((s) => s.a);
  await $(troop(X, list.map((s) => ({ a: s.a, dx: s.dx, lift: s.lift, face: s.dx > 0 ? -1 : 1 }))));
  all.forEach(warm);
  await $(C.wait(500));
  if (X.dress === "S") await $(fanning(X, all[0]));
  const left = X.cx - rx - 50, top = X.ground - 92;
  const back = armLayer(X, left, top, 2 * rx + 100, 120, 2), front = armLayer(X, left, top, 2 * rx + 100, 120, 5);
  // in the wind they lean a little against it
  if (windy(X.ctx)) all.forEach((a) => (a.el.sq.style.rotate = "-7deg"));
  const link = (k, up) => {
    back.clear();
    front.clear();
    for (let i = 0; i < n; i++) {
      const a = all[i], b = all[(i + 1) % n];
      clasp((a.y + b.y) / 2 < cy - 2 ? back : front, a, b, k, up, X.cx);
    }
  };
  const set = (s, name, d) => {
    if (s.name === name && s.a.d === d) return;
    s.name = name;
    X.C.pose(s.a, F[name], d);
  };
  // they take hands
  list.forEach((s) => set(s, "rs", s.dx > 0 ? -1 : 1));
  await $(tween(X, 700, (p) => link(p, 0)));
  await $(C.wait(600));
  notes(X, all, 30);
  // round at a walk, then at a skip, then the other way
  let turned = 0;
  for (const [ms, turns, skip] of ROUND) {
    await $(tween(X, ms, (p, t) => {
      list.forEach((s, i) => {
        const th = s.th + (turned + turns * ease(p)) * 2 * Math.PI, cos = Math.cos(th);
        const hop = skip && p < 1 ? Math.abs(Math.sin((Math.PI * t) / 320)) * 7 : 0;
        const d = turns && Math.abs(cos) > 0.25 ? (turns * cos > 0 ? 1 : -1) : s.a.d;
        const far = behind(th);
        s.a.sc = 1 - 0.2 * far;
        s.a.el.sq.style.transformOrigin = "50% 100%";
        s.a.el.sq.style.scale = `${s.a.sc}`;
        X.C.place(s.a, X.cx + rx * Math.sin(th), cy + ry * cos - hop - 6 * far, s.a.d);
        s.a.el.style.zIndex = cos > 0 ? 4 : 1;
        set(s, !turns || p >= 1 ? "rs" : skip ? (Math.floor(t / 320) % 2 ? "rk1" : "rk2") : `rn${(Math.floor(t / 170) + i) % 4}`, d);
      });
      link(1, 0);
    }));
    turned += turns;
  }
  // the joined hands go up, towards the fire
  list.forEach((s) => set(s, "rl", s.dx > 0 ? -1 : 1));
  await $(tween(X, 800, (p) => link(1, p)));
  await $(C.wait(2200));
  await $(tween(X, 700, (p) => link(1, 1 - p)));
  await $(tween(X, 500, (p) => link(1 - p, 0)));
  back.remove();
  front.remove();
  all.forEach((a) => { pose(X, a, "stand", a.x > X.cx ? -1 : 1); a.el.sq.style.rotate = ""; });
  await $(goHome(X, all, { slope: true }));
  if (over) await $(gone(X, over, 300));
}
async function jump(X) {
  const { C, stage } = X;
  diaryMark(X.D, "last", "jump");
  await $(setFire(X, "emb", 2000));
  // a run of several steps: they start far out at one end
  const e = X.edge, tail0 = -Math.min(156, e), lead0 = tail0 + 28, lead1 = Math.min(72, e - 20), tail1 = lead1 - 28;
  const spots = stage.ring
    ? [["gf", -Math.min(96, e), 18], ["st", -Math.min(136, e), 18], ["mo", Math.min(116, e), 0], ["gi", Math.min(144, e), 0], ["bo", Math.min(172, e), 0]].filter((s, i, l) => !l.slice(0, i).some((q) => Math.abs(q[1] - s[1]) < 24))
    : [["mo", -24, 20], ["gf", 24, 20]];
  const others = spots.map(([k, dx, lift]) => ({ a: figure(X, k), dx, lift: Math.max(0, Math.min(lift, hillAt(dx, stage.w) - 5)), k }));
  // the couple, hand in hand at one end (he behind, she ahead), in first
  const ym = figure(X, "ym"), yw = figure(X, "yw");
  await $(troop(X, [{ a: yw, dx: lead0, face: 1, end: "b1", legs: "b" }, { a: ym, dx: tail0, face: 1, end: "f1", legs: "f" }, ...others]));
  others.forEach((s) => warm(s.a));
  warm(yw);
  warm(ym);
  // they look at each other
  pose(X, yw, "f1", -1);
  await $(C.wait(1600));
  pose(X, yw, "b1", 1);
  await $(C.wait(500));
  // run, and leap side by side
  const run2 = Math.max(lead0, -40), steps = ((run2 - lead0) / 72) * 1000;
  for (const a of [yw, ym]) if (steps > 0) bob(X.run, a, [0, -5, 0], { duration: 260, iterations: Math.max(1, Math.round(steps / 260)) });
  await $(Promise.all([go(X, yw, run2, { legs: "b", speed: 72, cycle: 300, end: "b0" }), go(X, ym, run2 - 28, { legs: "f", speed: 72, cycle: 300, end: "f0" })]).then((r) => r.every(Boolean)));
  await $(Promise.all([
    C.jump(yw, X.cx + lead1, X.ground, 34, F.jumpb, 1500),
    C.jump(ym, X.cx + tail1, X.ground, 34, F.jumpf, 1500),
  ]).then((r) => r.every(Boolean)));
  C.land(yw, null);
  C.land(ym, null);
  pose(X, yw, "b1", 1);
  pose(X, ym, "f1", 1);
  await $(C.wait(800));
  for (let i = 0; i < 5; i++) {
    others.forEach((s) => pose(X, s.a, i % 2 ? "clapB" : "clapA"));
    await $(C.wait(340));
  }
  others.forEach((s) => pose(X, s.a, "stand", s.dx < 0 ? 1 : -1));
  // the grandfather steps up, looks, and walks round
  const gf = others.find((s) => s.k === "gf");
  if (stage.ring) {
    await $(go(X, gf.a, -40, { speed: 34, face: 1, dir: 1 }));
    pose(X, gf.a, "sniff", 1);
    await $(C.wait(1500));
    await $(go(X, gf.a, -16, { lift: 12, speed: 26 }));
    await $(go(X, gf.a, 10, { lift: 12, speed: 26 }));
    await $(go(X, gf.a, 30, { speed: 26, face: -1 }));
    await $(C.wait(900));
  } else {
    pose(X, gf.a, "look", -1);
    await $(C.wait(1500));
  }
  await $(goHome(X, [yw, ym, ...others.map((s) => s.a)]));
}
// A storm: everybody close at the fire, hands out to it.
async function warmScene(X) {
  const { C } = X;
  diaryMark(X.D, "last", "warm");
  const spots = [["yw", -36], ["mo", 36], ["ym", -66], ["gf", 66], ["gi", 96], ["st", -96], ["bo", 126]].filter(([, dx]) => Math.abs(dx) <= X.edge);
  const list = spots.map(([k, dx]) => ({ a: figure(X, k), dx, end: "warm" }));
  await $(troop(X, list));
  list.forEach((s) => { warm(s.a); pose(X, s.a, "warm", s.dx < 0 ? 1 : -1); });
  for (let i = 0; i < 5; i++) {
    await $(C.wait(1500));
    list.forEach((s, j) => pose(X, s.a, (i + j) % 3 ? "warm" : "hold"));
  }
  await $(goHome(X, list.map((s) => s.a)));
}
async function glow(X) {
  const { C } = X;
  const e = X.edge, yw = figure(X, "yw"), ym = figure(X, "ym");
  await $(Promise.all([
    enter(X, yw, -1, -Math.min(42, e - 26), { legs: "b", end: "b1" }),
    C.wait(500).then(() => enter(X, ym, -1, -Math.min(68, e), { legs: "f", end: "f1" })),
  ]).then((r) => r.every(Boolean)));
  let smoking = true;
  const smoke = () => {
    if (!smoking || C.halted || X.run.dead) return;
    rise(X.run, X.run.stage, sprites().smoke, X.cx - 8 + Math.random() * 16, X.ground - 10, { up: 46, ms: 2600, dx: (Math.random() - 0.5) * 12 });
    X.run.later(520, smoke);
  };
  smoke();
  await $(C.wait(500));
  pose(X, ym, "sit", 1);
  pose(X, yw, "sit", 1);
  await $(C.wait(1200));
  await $(go(X, yw, -Math.min(42, e - 26) - 6, { legs: "w", end: "sit", face: 1, dir: 1, speed: 400 }));
  pose(X, yw, "rest", 1);
  await $(C.wait(6500));
  smoking = false;
  pose(X, ym, "stand", 1);
  pose(X, yw, "stand", 1);
  await $(C.wait(500));
  await $(goHome(X, [yw, ym]));
}
async function herbs(X) {
  const { C } = X, rime = X.ctx.band === "freezing" ? "rime" : "plant", e = X.edge;
  const spots = [-Math.min(120, e - 30), -Math.min(84, e - 16), -Math.min(48, e - 2)];
  const plants = [...spots, -Math.min(140, e), 40, 66, 92, 120].filter((dx) => Math.abs(dx) <= e).map((dx) => prop(X, rime, dx, 0));
  plants.forEach((q) => { q.el.style.opacity = "1"; });
  if (rime === "plant") for (let i = 0; i < 16; i++) { // dew on the grass
    const dx = ((i * 53) % (2 * e)) - e, r = document.createElement("div");
    r.dataset.sj = "dew";
    r.style.cssText = `position:absolute;left:${X.cx + dx}px;top:${X.ground - 3 - (i % 3)}px;width:2px;height:2px;background:#ffffff;box-shadow:0 0 3px 1px #9ad0ff`;
    r.dataset.sfTied = "";
    X.run.stage.appendChild(r);
    X.extra.push(r);
  }
  const yw = figure(X, "yw", { bare: true, speed: 30 });
  await $(enter(X, yw, -1, spots[0] - 14, { face: 1 }));
  const bunch = [["sprig1", 1, 5], ["sprig2", 2, 5], ["bunch", 3, 5]];
  for (let i = 0; i < 3; i++) {
    if (i) await $(go(X, yw, spots[i] - 14, { legs: "p", end: "hold", face: 1 }));
    // what she holds goes down to the grass with her hand
    if (i) {
      take(yw, "herb");
      give(X, yw, bunch[i - 1][0], bunch[i - 1][1], bunch[i - 1][2] + 1, "herb", "bend");
    }
    pose(X, yw, "bend", 1);
    await $(C.wait(900));
    const q = plants[i];
    q.el.style.opacity = "0";
    if (i) take(yw, "herb");
    give(X, yw, bunch[i][0], bunch[i][1], bunch[i][2] + 1, "herb", "bend");
    await $(C.wait(700));
    take(yw, "herb");
    give(X, yw, bunch[i][0], bunch[i][1], bunch[i][2], "herb", "shake");
    pose(X, yw, "shake", 1);
    for (let k = 0; k < 3; k++) {
      puff(X.run, yw.x + 20, yw.y - 26, { n: 4, spread: 16, colour: "#9ad0ff", ms: 450, dy: 6 });
      bob(X.run, yw, [0, -4, 0, -4, 0], 400);
      await $(C.wait(400));
    }
    take(yw, "herb");
    give(X, yw, bunch[i][0], bunch[i][1], bunch[i][2], "herb", "hold");
    pose(X, yw, "hold", 1);
    await $(C.wait(300));
  }
  // a thread from her pocket: the free hand goes to her skirt and comes up with it
  pose(X, yw, "pocket", 1);
  take(yw, "herb");
  give(X, yw, "bunch", 3, 5, "herb", "hold");
  await $(C.wait(1000));
  give(X, yw, "thread", 0, 0, "thread", "pocket");
  await $(C.wait(1200));
  take(yw, "thread");
  pose(X, yw, "hold", 1);
  give(X, yw, "thread", 0, 0, "thread", "hold");
  await $(C.wait(1200));
  take(yw, "thread");
  take(yw, "herb");
  give(X, yw, "tied", 3, 4, "herb", "hold");
  await $(C.wait(1500));
  take(yw, "herb");
  pose(X, yw, "smell", 1);
  give(X, yw, "tied", 3, 5, "herb", "smell");
  await $(C.wait(2400));
  // home, the bunch carried before her in both hands
  take(yw, "herb");
  pose(X, yw, "hold", -1);
  give(X, yw, "tied", 3, 5, "herb", "hold");
  await $(goHome(X, [yw], { legs: "p", end: "hold" }));
  await $(Promise.all(plants.slice(3).map((q) => gone(X, q))).then((r) => r.every(Boolean)));
}
// Ash from a hand: fine grey dust that falls and spreads, no lumps.
function strew(X, x0, y0, x1) {
  for (let i = 0; i < 22; i++) {
    const r = document.createElement("div"), tx = x1 - x0 + ((i * 7) % 23) - 11, ty = X.ground - 4 - y0 - ((i * 5) % 7);
    r.dataset.sj = "ash-dust";
    r.dataset.sfTied = "";
    r.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${2 + (i % 2)}px;height:2px;background:${i % 3 ? "#8d8a86" : "#c2beb8"}`;
    X.run.stage.appendChild(r);
    X.extra.push(r);
    X.run.fx(r, [{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${tx * 0.6}px,${ty * 0.2 - 6}px)`, opacity: 1, offset: 0.4 }, { transform: `translate(${tx}px,${ty}px)`, opacity: 1, offset: 0.85 }, { transform: `translate(${tx}px,${ty}px)`, opacity: 0 }], { duration: 900 + (i % 5) * 80, delay: (i % 6) * 40, fill: "both" });
    X.run.later(1700, () => r.remove());
  }
}
async function ashes(X) {
  const { C } = X, h = homeAt(X.width), bed0 = h.bed - X.width / 2;
  diaryMark(X.D, "last", "ashes");
  const mo = figure(X, "mo"), gi = figure(X, "gi");
  const pail = (n, on = "plh") => { take(gi, "pail"); give(X, gi, `pail${n}`, on === "pinch" ? 15 : 7, 1, "pail", on); };
  pail(0, "pl0");
  give(X, mo, "shovel", 2, 1, "shovel", "p0");
  await $(Promise.all([
    enter(X, gi, -1, -2, { legs: "pl", end: "plh", face: -1 }),
    C.wait(700).then(() => enter(X, mo, -1, -44, { legs: "p", end: "pour", face: 1 })),
  ]).then((r) => r.every(Boolean)));
  take(mo, "shovel");
  give(X, mo, "shovel", 2, 1, "shovel", "pour");
  mo.el.parentNode.appendChild(mo.el);
  for (let i = 0; i < 3; i++) {
    pose(X, mo, "bend", 1);
    take(mo, "shovel");
    give(X, mo, "shovel", 2, 1, "shovel", "bend");
    await $(C.wait(600));
    give(X, mo, "heap", -8, 3, "heap", "bend");
    await $(C.wait(500));
    pose(X, mo, "pour", 1);
    take(mo, "shovel");
    take(mo, "heap");
    give(X, mo, "shovel", 2, 1, "shovel", "pour");
    const load = give(X, mo, "heap", -8, 2, "heap", "pour");
    await $(C.wait(600));
    // it slides off the blade and drops into the pail
    X.run.fx(load, [{ translate: "0 0" }, { translate: "0 8px" }], { duration: 350, easing: "ease-in", fill: "forwards" });
    puff(X.run, mo.x + 38, mo.y - 10, { n: 5, spread: 6, colour: "#c9c4bc", ms: 500, dy: 6 });
    await $(C.wait(350));
    take(mo, "heap");
    pail(i ? 2 : 1);
    if (i === 1) await $(setFire(X, "ashless", 800));
    await $(C.wait(500));
  }
  // the shovel is laid down on the grass
  pose(X, mo, "bend", 1);
  const spade = prop(X, "shovel", mo.x - X.cx + 18, 12);
  spade.el.style.opacity = "1";
  take(mo, "shovel");
  await $(moveTo(X, spade, mo.x - X.cx + 18, 0, 350));
  await $(C.wait(300));
  pose(X, mo, "stand", 1);
  // to the garden bed, side by side
  await $(Promise.all([
    go(X, gi, bed0 + 53, { legs: "pl", end: "plh", face: -1, speed: 36 }),
    C.wait(300).then(() => go(X, mo, bed0 + 30, { face: 1, speed: 36 })),
  ]).then((r) => r.every(Boolean)));
  for (let i = 0; i < 4; i++) {
    if (i) await $(Promise.all([
      go(X, gi, bed0 + 53 + i * h.step, { legs: "pl", end: "plh", face: -1, dir: 1, speed: 24 }),
      go(X, mo, bed0 + 30 + i * h.step, { face: 1, speed: 24 }),
    ]).then((r) => r.every(Boolean)));
    // a handful out of the pail
    gi.el.parentNode.appendChild(gi.el);
    mo.el.parentNode.appendChild(mo.el);
    pose(X, mo, "dip", 1);
    await $(C.wait(700));
    give(X, mo, "heap", 1, 1, "heap", "dip");
    pail(i > 1 ? 1 : 2);
    await $(C.wait(300));
    take(mo, "heap");
    // and scattered between the cabbages, away from the girl
    pose(X, mo, "shake", -1);
    give(X, mo, "heap", 1, 1, "heap", "shake");
    await $(C.wait(500));
    take(mo, "heap");
    const from = { x: mo.x - 20, y: mo.y - 26 };
    strew(X, from.x, from.y, mo.x - 32);
    puff(X.run, mo.x - 30, mo.y - 12, { n: 8, spread: 24, colour: "#aaa49c", ms: 800, dy: 10 });
    await $(C.wait(900));
  }
  await $(go(X, mo, bed0 - 24, { dir: -1, face: 1 }));
  // the girl gives each cabbage a pinch, the pail on one arm
  for (let i = 5; i >= 0; i -= 1) {
    const x = bed0 + i * h.step + 24;
    if (Math.abs(gi.x - X.cx - x) > 1) await $(go(X, gi, x, { legs: "pl", end: "plh", face: -1, speed: 30 }));
    pose(X, gi, "pinch", -1);
    pail(1, "pinch");
    await $(C.wait(300));
    give(X, gi, "heap", 1, 1, "heap", "pinch");
    await $(C.wait(300));
    take(gi, "heap");
    strew(X, gi.x - 18, gi.y - 14, gi.x - 18);
    await $(C.wait(500));
    pose(X, gi, "plh", -1);
    pail(1);
  }
  await $(C.wait(800));
  await $(Promise.all([goHome(X, [mo]), go(X, gi, -X.edge, { legs: "pl", end: "plh", dir: -1, speed: 60 }).then((ok) => ok && gone(X, gi, 350))]).then((r) => r.every(Boolean)));
  await $(gone(X, spade, 600));
}
async function hang(X) {
  const { C, p } = X, h = homeAt(X.width), door = h.door - X.width / 2, hung = p.bunch;
  diaryMark(X.D, "last", "hang");
  const stand = Math.max(-X.edge, door - 8), back = Math.max(-X.edge, door - 34);
  const yw = figure(X, "yw");
  if (!hung) give(X, yw, "tied", 3, 5, "herb", "p0");
  await $(enter(X, yw, -1, hung ? back : stand, { legs: hung ? "w" : "p", end: hung ? "stand" : "hold", face: 1 }));
  if (!hung) {
    take(yw, "herb");
    give(X, yw, "tied", 3, 5, "herb", "hold");
    await $(C.wait(600));
    take(yw, "herb");
    pose(X, yw, "high", 1);
    give(X, yw, "hung", 3, 1, "herb", "high");
    await $(C.wait(1400));
    Object.assign(X.green.data, { bunch: true });
    DECOR.redraw(X.green);
    take(yw, "herb");
    await $(C.wait(900));
    await $(go(X, yw, back, { dir: -1, face: 1, speed: 22 }));
  }
  pose(X, yw, "look", 1);
  await $(C.wait(1800));
  // the boy sniffs at it, and sneezes
  const bo = figure(X, "bo"), from = door + 52 <= X.width / 2 - 14 ? X.width / 2 - 14 : X.edge;
  at(X, bo, from, -1);
  await $(show(X, bo, 350));
  await $(go(X, bo, door + 34, { face: -1, speed: 34 }));
  await $(C.wait(500));
  for (let i = 0; i < 2; i++) {
    pose(X, bo, "sniff", -1);
    await $(C.wait(500));
    pose(X, bo, "stand", -1);
    await $(C.wait(300));
  }
  pose(X, bo, "sniff", -1);
  await $(C.wait(700));
  pose(X, bo, "sn1", -1);
  await $(C.wait(900));
  pose(X, bo, "sn2", -1);
  bob(X.run, bo, [0, 3, 0], 300);
  for (let i = 0; i < 4; i++) rise(X.run, X.run.stage, sprites().puff, bo.x - 18 - i * 5, bo.y - 18 + (i % 2) * 7, { up: 3, dx: -20 - i * 4, ms: 1100, delay: i * 60 });
  bob(X.run, bo, [0, -5, 3, 0], 450, "X");
  await $(C.wait(1400));
  pose(X, bo, "stand", -1);
  pose(X, yw, "clapA", 1);
  await $(C.wait(1200));
  await $(go(X, bo, from, { speed: 40 }));
  await $(gone(X, bo, 350));
  await $(goHome(X, [yw]));
}
const SCENES = { asleep, bring, top, light, ring, jump, warm: warmScene, glow, herbs, ashes, hang };

// ---- no card: along the bottom of the screen
// The couple, hands joined all the way: a few skips, then she turns under the lifted arms.
async function dance(X, T) {
  const { C } = X, ym = figure(X, "ym"), yw = figure(X, "yw"), y = innerHeight - 2;
  for (const a of [yw, ym]) a.el.style.opacity = String(alpha(X));
  const layer = armLayer(X, 0, y - 76, innerWidth, 80, 1), t0 = performance.now();
  const set = (a, name, d) => {
    if (a.name === name && a.d === d) return;
    a.name = name;
    C.pose(a, F[name], d);
  };
  try {
    for (;;) {
      const t = performance.now() - t0, p = t / T, mid = -60 + (innerWidth + 120) * p, m = t % 3400, turning = m > 2000;
      const up = turning ? Math.min(1, (m - 2000) / 250, (3400 - m) / 250) : 0;
      const hop = turning ? 0 : Math.abs(Math.sin((Math.PI * t) / 330)) * 8, swing = turning ? 0 : Math.sin((Math.PI * t) / 660) * 4;
      C.place(ym, mid - 20 + swing, y - hop, ym.d);
      C.place(yw, mid + 20 + swing, y - hop - up * 3, yw.d);
      const legs = Math.floor(t / 330) % 2 ? "rk1" : "rk2";
      set(ym, turning ? "rs" : legs, 1);
      set(yw, turning ? `rn${Math.floor(t / 120) % 4}` : legs, turning ? (Math.floor((m - 2000) / 350) % 2 ? -1 : 1) : -1);
      layer.clear();
      clasp(layer, ym, yw, 1, up, mid + 20, 24);
      if (p >= 1) return true;
      if (!(await C.wait(40))) return false;
    }
  } finally {
    layer.remove();
  }
}
// With no card: the couple dances at dusk and at night of the 23rd; else walkers.
const dancesBelow = (ctx) => partDay(ctx) === 0 && ["dusk", "night"].includes(ctx.phase) && !smallHours(ctx);
async function bottom(X) {
  const { C, ctx } = X;
  const ms = (w) => Math.min(30000, ((innerWidth + 2 * w) / 45) * 1000);
  if (dancesBelow(ctx)) return dance(X, ms(48));
  const who = ctx.part === "lead" ? "gf" : "yw", a = figure(X, who);
  a.el.style.opacity = "1";
  // (the walk "c" has the bundle on the shoulder)
  if (partDay(ctx) === 1) give(X, a, "tied", 3, 5, "herb", "p0");
  const legs = partDay(ctx) === 1 ? "p" : "c";
  const at2 = (u, on = 0) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w) + on}px),calc(100vh - ${a.h}px))` });
  C.pose(a, { from: F[`${legs}0`], n: 4, ms: 560 }, 1);
  return C.move(a.el, [at2(0), at2(1, a.w)], ms(a.w));
}

async function saintJean(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "sjDate"), p = planOf(ctx, D.st);
  const looks = { snow: ctx.family === "snow", fog: ctx.family === "fog" };
  const base = { run, ctx, D, p, looks, fog: looks.fog, look: LOOKS.of(ctx), dress: dressOf(ctx), extra: [] };
  const card = pickStage(run);
  const blow = (C) => {
    const turn = C.pose;
    C.pose = (a, f, d = a.d) => { turn(a, f, d); if (a.wind) a.strips[0].src = a.wind[d < 0 ? 1 : 0].url; };
  };
  if (!card) {
    return castPass(run, { legs: null, speed: 46 }, (C) => (blow(C), bottom({ ...base, C, speed: 46 })).then(() => true).finally(() => base.extra.forEach((el) => el.remove())));
  }
  const green = greenDecor(run, card, stageOn(card.width), p, looks), stage = green.data.stage;
  return castPass(run, { legs: [cardLeg(card, 1, 14)], speed: 46, cycle: 560 }, async (C) => {
    try {
      blow(C);
      if (!(await C.wait(500))) return false;
      // a fire that changed since it was drawn cross-fades (the jump burns down in sight)
      if (p.scene !== "jump") setFire({ ...base, green }, p.fire, 1600).catch(() => {});
      const b = firstBox(green);
      if (!b) return false;
      const ground = card.top - (card.cap ? 2 : 0);
      const X = { ...base, C, green, stage, cx: b.x + stage.half, ground, width: stage.w, edge: stage.half - 16, speed: 0 };
      X.speed = speedOf(X);
      // rain: white steam off the lower fire, puff after puff
      let steam = X.dress === "H" && !/^(p\d|ash)/.test(p.fire);
      const hiss = () => {
        if (!steam || C.halted || run.dead) return;
        rise(run, run.stage, sprites().puff, X.cx - 12 + Math.random() * 24, ground - 16, { up: 30, ms: 1600, dx: (Math.random() - 0.5) * 16 });
        run.later(420, hiss);
      };
      hiss();
      try { await SCENES[p.scene](X); } finally { steam = false; }
      return true;
    } finally {
      base.extra.forEach((el) => el.remove());
    }
  });
}

defineSeason({
  id: "saint-jean-fr",
  name: "Feux de la Saint-Jean",
  since: "0.3.4",
  version: 2,
  aka: ["la Saint-Jean", "feu de la Saint-Jean"],
  cultures: ["france"],
  date: DATE.fixed(6, 23, 6, 24),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: saintJean,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night", rising: false },
    actor: { name: "the young woman", select: '[data-sf-actor="yw"]' },
    decor: { name: "the green and its fire", id: "sj-green", min: 1 },
  },
  internals: { ART, SJ_PAL, FOLK, POSES, F, FIRE_LIST, STATES, planOf, sceneOf, stageOn, homeAt, ringLift, dressOf, handAt, RING, RING_AT, behind, fadeMs, hillAt, dancesBelow },
});
} // end of the show's own code
}
