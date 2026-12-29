// Skyfolk 0.3.4, show file "groningens-ontzet-nl": built from src/seasons/groningens-ontzet-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "groningens-ontzet-nl";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, WILD, blank, breath, cardLeg, castPass, defineSeason, diaryMark, diaryOf, follow, frameEl, grid, hl, lazyArt, line, out, puff, px, quietX, rise, routeStepIn, safe, setFrame, shown, snowTop, stamp, sway, turnOf } = K;
{ // the show's own code
// groningens-ontzet-nl: Groningens Ontzet (28 August, the 27th when that is a Sunday; morning and afternoon: the bells of a tall stone tower, a merry-go-round, a dragon boat, and horses led before two judges)
//
//   morning    bells, once: the tower stands over the roofs, its two bells
//              swing, a parent and a child stop at its foot and look up.
//              Then, turn about: the merry-go-round (three children wave, the
//              parent waves back) and the boat (four paddlers, a drummer).
//   afternoon  horses and the merry-go-round, turn about, horses first: two of
//              three horses a time are led in, looked at, trotted and led out.
// No umbrellas: in rain everybody wears a hooded coat. The siege the day
// remembers is not drawn, and nothing flashes.

// ---- art
const GO_PAL = {
  ...PAL,
  W: "#f7f5ee", V: "#dcd8c8", // the handlers' white
  J: "#353a4e", T: "#4a4650", H: "#24232b", // the judges' dark clothes and hats
  Y: "#e9c766", E: "#b98f38", // straw
  N: "#31496e", R: "#aebfd2", // coats in the rain
  X: "#a85528", Z: "#80401f", m: "#5e2c0e", q: "#dba15f", h: "#ecdca8", i: "#d8b36c", K: "#26211f", // a horse (chestnut)
  F: "#b7ab98", G: "#918573", S: "#d3c9b6", B: "#c99a3c", O: "#37303a", // stone, bronze, openings
  C: "#c4463c", c: "#f3ead6", D: "#7a5532", // canopy and wood
  z: "#4f86b8", x: "#9cc6e4", L: "#ffe27a",
};
const A = (frames, o = {}) => ({ frames, pal: GO_PAL, ...o });
const strip = (frames, pal = GO_PAL) => ({ frames, pal, ring: false });

// People (14 × 18, facing right). Frames: 0–3 walk, 4 stand, 5 a hand reaching
// forward (the halter, a neck, a clipboard), 6 the same hand lower, 7 bent
// forward, 8–9 clapping, 10 both arms up, 11–12 an arm raised (a wave, a
// point). lead: in 0–4 the back hand stays out behind, at the lead rope.
const LEGS = [
  [[6, 4], [8, 10]], [[6, 6], [8, 8]], [[6, 8], [8, 6]], [[6, 6], [8, 8]], // walk: [hip, foot]
];
const STILL = [[6, 6], [8, 8]];
const SPLIT = [[5, 5], [8, 8]]; // standing apart: the trousers read as two legs
const WALKARM = [[[10, 10], [5, 10]], [[8, 11], [6, 11]], [[5, 10], [10, 10]], [[8, 11], [6, 11]]]; // [front, back]
const POSES = [
  { legs: 0 }, { legs: 1 }, { legs: 2 }, { legs: 3 }, {},
  { f: [13, 7] }, { f: [13, 9] }, { bend: true, f: [13, 14] },
  { f: [11, 8], b: [11, 9] }, { f: [12, 6], b: [10, 11] }, { f: [12, 1], b: [2, 1] },
  { f: [12, 3] }, { f: [11, 1] },
  { f: [13, 4], b: [11, 9] }, { f: [13, 6], b: [11, 9] }, // patting a neck, the rope in the other hand
];
function body(look, o, pose, k) {
  const g = grid(14, 18), P = (x, y, ch) => px(g, x, y, ch);
  const top = look.top, sleeve = look.sleeve || top, legs = look.legs;
  const bend = !!pose.bend, dx = bend ? 3 : 0, dy = bend ? 4 : 0;
  const walking = pose.legs != null;
  let [f, b] = walking ? WALKARM[pose.legs] : [[9, 11], [6, 11]];
  if (pose.f) f = pose.f;
  if (pose.b) b = pose.b;
  if (o.lead && k <= 4) b = [1, 7];
  const arm = (to, ch) => {
    const from = [7 + (bend ? 2 : 0), bend ? 11 : 7];
    line(g, from[0], from[1], to[0], to[1], ch);
    if (look.short) line(g, Math.round((from[0] + to[0]) / 2), Math.round((from[1] + to[1]) / 2), to[0], to[1], "s");
    P(to[0], to[1], "s");
  };
  arm(b, sleeve);
  (walking ? LEGS[pose.legs] : look.split ? SPLIT : STILL).forEach(([hip, foot], i) => {
    const leg = look.bare ? "s" : i === 0 && look.farLeg ? look.farLeg : legs;
    line(g, hip, 12, foot, 16, leg); line(g, hip + 1, 12, foot + 1, 16, leg);
    if (look.bare) { P(hip, 12, legs); P(hip + 1, 12, legs); hl(g, hip, hip + 1, 13, legs); }
    hl(g, foot, foot + 2 - i * 0, 17, look.shoe || "K");
  });
  if (look.skirt) { for (let y = 11; y <= 14; y++) hl(g, 5 - (y > 12 ? 1 : 0), 9 + (y > 12 ? 1 : 0), y, look.skirt); }
  if (bend) { for (let i = 0; i < 6; i++) hl(g, 5 + Math.round((5 - i) * 0.7), 9 + Math.round((5 - i) * 0.7), 8 + i + (i > 3 ? 0 : 1), top); }
  else for (let y = 6; y <= 11; y++) hl(g, 5, 9, y, y === 11 && look.belt ? look.belt : top);
  if (look.coat) { for (let y = 12; y <= 14; y++) hl(g, 5, 9, y, top); }
  if (o.flap) { const edge = o.flap < 0 ? 4 : 10, y = look.coat ? 13 : 10; P(edge, y, top); P(edge, y + 1, top); P(edge + o.flap, y, top); P(edge + o.flap, y - 1, top); }
  // the head
  const at = (x, y, ch) => P(x + dx, y + dy, ch);
  if (o.up) tipped(at, look);
  else {
    for (let y = 2; y <= 4; y++) for (let x = 6; x <= 9; x++) at(x, y, "s");
    at(8, 3, "k"); at(7, 5, "s"); at(8, 5, "s");
  }
  if (o.up) {
    // drawn whole by tipped()
  } else if (look.hood) {
    for (let x = 5; x <= 9; x++) { at(x, 0, look.hood); at(x, 1, look.hood); }
    at(10, 1, look.hood);
    for (let y = 2; y <= 5; y++) { at(5, y, look.hood); at(6, y, look.hood); at(4, y + 1, look.hood); }
  } else {
    for (let x = 5; x <= 9; x++) at(x, 1, look.hair);
    for (let x = 6; x <= 8; x++) at(x, 0, look.hair);
    at(5, 2, look.hair); at(5, 3, look.hair);
    if (look.long) { for (let y = 3; y <= 7; y++) { at(5, y, look.hair); at(4, y, look.hair); } }
    if (o.flap) { at(o.flap < 0 ? 4 : 10, 1, look.hair); at(o.flap < 0 ? 3 : 11, 2, look.hair); }
    const hat = look.hat;
    if (hat === "brim") { for (let x = 6; x <= 9; x++) { at(x, -0, "H"); at(x, 1, "H"); } for (let x = 4; x <= 11; x++) at(x, 2, "H"); }
    else if (hat === "round") { for (let x = 6; x <= 8; x++) at(x, 0, "H"); for (let x = 5; x <= 9; x++) at(x, 1, "H"); for (let x = 5; x <= 10; x++) at(x, 2, "H"); }
    else if (hat === "straw") { for (let x = 6; x <= 8; x++) at(x, 0, "Y"); for (let x = 6; x <= 8; x++) at(x, 1, "C"); for (let x = 3; x <= 11; x++) at(x, 2, x % 3 ? "Y" : "E"); }
  }
  arm(f, sleeve);
  if (o.board) { const bx = pose.bend ? 11 : 10, by = pose.bend ? 11 : 8; for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) P(bx + x, by + y, y ? "n" : "D"); line(g, bx, by + 2, bx + 1, by + 2, "O"); P(bx - 1, by + 2, "s"); if (k === 5 || k === 6) P(f[0], f[1] - 1, "k"); }
  return out(g);
}
// A head tipped back to look up: the crown gone back, the eye high, the nose
// and the chin in the air.
function tipped(at, look) {
  const cap = look.hood || look.hair;
  const row = (y, x0, x1, ch) => { for (let x = x0; x <= x1; x++) at(x, y, ch); };
  row(0, 4, 6, cap); row(1, 3, 7, cap); at(8, 1, "s");
  row(2, 3, 4, cap); row(2, 5, 9, "s"); at(10, 2, "s"); at(7, 2, "k");
  at(4, 3, cap); row(3, 5, 9, "s");
  at(5, 4, cap); row(4, 6, 8, "s"); row(5, 7, 8, "s");
  if (look.hood) { row(3, 3, 4, cap); row(4, 3, 5, cap); }
}
// What each role wears in summer, in the cold and in the rain (and, for the
// judges, in the heat).
const coat = (c, rest) => ({ ...rest, top: c, sleeve: c, coat: true, short: false, bare: false, skirt: null });
const ROLES = {
  hw: { summer: { top: "W", legs: "W", hair: "a", long: true, shoe: "K", belt: "G", farLeg: "V", split: true }, lead: true },
  hm: { summer: { top: "W", legs: "W", hair: "b", belt: "G", farLeg: "V", split: true, shoe: "K" }, lead: true },
  jw: { summer: { top: "J", legs: "J", skirt: "T", hair: "a", hat: "round", long: true }, hot: { top: "v", legs: "J", skirt: "T", hair: "a", long: true, hat: "straw", short: true } },
  jm: { summer: { top: "J", legs: "T", hair: "a", hat: "brim" }, hot: { top: "v", legs: "T", hair: "a", hat: "straw", short: true }, board: true },
  o1: { summer: { top: "r", legs: "u", hair: "y", long: true, short: true, skirt: "r", bare: true, shoe: "b" } },
  o2: { summer: { top: "e", legs: "b", hair: "a", short: true, shoe: "K" } },
  o3: { summer: { top: "y", legs: "u", hair: "b", short: true, shoe: "K" } },
  par: { summer: { top: "v", legs: "T", hair: "l", short: true, shoe: "b" } },
};
const RAIN = { hw: "R", hm: "R", jw: "J", jm: "J", o1: "r", o2: "e", o3: "y", par: "N" };
const COLD = { hw: "c", hm: "c", jw: "J", jm: "J", o1: "d", o2: "e", o3: "D", par: "N" };
function lookFor(role, outfit) {
  const R = ROLES[role], base = R.summer;
  if (outfit === "rain") return coat(RAIN[role], { ...base, legs: base.legs === "W" ? "W" : base.legs, hood: RAIN[role], hat: null });
  if (outfit === "cold") return coat(COLD[role], base);
  return outfit === "hot" && R.hot ? R.hot : base;
}
const person = (role, outfit, flap) => POSES.map((pose, k) => body(lookFor(role, outfit), { lead: ROLES[role].lead, board: ROLES[role].board, flap }, pose, k));
const FR = { stand: 4, reach: 5, low: 6, bend: 7, clapA: 8, clapB: 9, up: 10, waveA: 11, waveB: 12, patA: 13, patB: 14 };
// A child's jacket in the cold: wide, a scarf, a woollen cap with a bobble.
function jacket(g, x0, x1, y0, y1, top, hx0, hx1, hy) {
  for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, top);
  for (let y = y0 + 1; y <= y1; y++) px(g, (x0 + x1 + 1) >> 1, y, "O"); // buttoned
  hl(g, x0, x1, y0, "c"); px(g, x0, y0 + 1, "c"); px(g, x0, y0 + 2, "c");
  hl(g, hx0, hx1, hy, top); hl(g, hx0 + 1, hx1 - 1, hy - 1, top); px(g, hx0 + 2, hy - 2, "c");
}

// A parent and a child hand in hand (20 × 18), the child in front. Frames:
// 0–3 walk, 4 stand, 5–6 the child points up and sways, 7–10 walk with the
// child pointing up. Both heads are tipped back.
function pairRows(outfit, k) {
  const rain = outfit === "rain", cold = outfit === "cold";
  const walk = k < 4 ? k : k >= 7 ? k - 7 : null;
  const par = body(lookFor("par", outfit), { up: true }, walk != null ? POSES[walk] : { b: [6, 11], f: [12, 11] }, 4);
  const kid = grid(20, 18), top = rain ? "y" : "r", sway = k === 6 ? 1 : 0;
  const x0 = 13 + sway, y0 = 5;
  for (let y = 5; y <= 8; y++) hl(kid, 14, 16, y0 + y, top);
  const step = walk != null && walk % 2 === 0 ? 1 : 0;
  line(kid, 14, 14, 14 - step, 16, rain || cold ? "u" : "s"); line(kid, 16, 14, 16 + step, 16, rain || cold ? "u" : "s");
  hl(kid, 14 - step, 15 - step, 17, "K"); hl(kid, 16 + step, 17 + step, 17, "K");
  if (cold) jacket(kid, 13, 17, y0 + 5, y0 + 9, top, x0 - 1, x0 + 2, y0);
  line(kid, 14, 11, 11, 11, "s"); // the hand in the parent's
  if (k >= 5) { line(kid, 16, 10, 18 + sway, 5, top); px(kid, 19, 4, "s"); px(kid, 18 + sway, 4, "s"); }
  else line(kid, 16, 11, 17, 13, top);
  // the head, tipped back
  const hair = rain ? "y" : cold ? top : "y";
  hl(kid, x0, x0 + 1, y0, hair); hl(kid, x0 - 1, x0 + 2, y0 + 1, hair); px(kid, x0 + 3, y0 + 1, "s");
  px(kid, x0 - 1, y0 + 2, hair); hl(kid, x0, x0 + 4, y0 + 2, "s"); px(kid, x0 + 2, y0 + 2, "k");
  px(kid, x0 - 1, y0 + 3, hair); hl(kid, x0, x0 + 3, y0 + 3, "s"); hl(kid, x0 + 1, x0 + 2, y0 + 4, "s");
  if (cold) px(kid, x0 + 1, y0 - 1, "c");
  return stamp(stamp(blank(20, 18), par), out(kid));
}
const pair = (outfit) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => pairRows(outfit, k));
// Frames: 0 stand, 1–2 clapping.
function carrierRows(outfit, k) {
  const rain = outfit === "rain";
  const par = body(lookFor("par", outfit), {}, { f: [9, 9], b: [6, 9] }, 4);
  const g = stamp(blank(14, 26), par, 0, 8).map((r) => [...r]);
  const cold = outfit === "cold", top = rain ? "y" : cold ? "r" : "e";
  for (let y = 6; y <= 10; y++) hl(g, 5, 8, y, top);
  for (let y = 1; y <= 5; y++) hl(g, 6, 8, y, "s");
  px(g, 8, 3, "k");
  if (rain) { hl(g, 5, 8, 0, top); hl(g, 4, 5, 1, top); for (let y = 2; y <= 5; y++) px(g, 5, y, top); }
  else { hl(g, 5, 8, 0, "a"); hl(g, 5, 7, 1, "a"); px(g, 5, 2, "a"); }
  if (cold) jacket(g, 4, 9, 6, 10, top, 5, 8, 1);
  line(g, 8, 10, 10, 11, "u"); line(g, 10, 11, 10, 14, "u"); px(g, 10, 15, "K"); px(g, 11, 15, "K");
  if (k === 1) { line(g, 8, 7, 11, 6, top); px(g, 12, 6, "s"); px(g, 12, 5, "s"); }
  else if (k === 2) { line(g, 8, 7, 11, 4, top); px(g, 12, 3, "s"); px(g, 12, 7, "s"); line(g, 8, 8, 11, 7, top); }
  else { line(g, 8, 7, 9, 10, top); px(g, 9, 11, "s"); }
  return out(g);
}
const carrier = (outfit) => [0, 1, 2].map((k) => carrierRows(outfit, k));

// A horse (34 × 22, facing right; the lead rope from its halter to the
// handler's hand is drawn by the show). Its back is at a grown-up's shoulder. Frames: 0–3 walk,
// 4 stand, 5 drinking, 6–7 trot (the tail lifted). wind: 0 still, -1 mane and
// tail swept back, 1 swept forward.
const HG = { w: 34, h: 22, muzzle: 29, ropeEnd: 33, bodyTop: 10 };
const HOOVES = {
  stand: [[8, 8], [11, 11], [19, 19], [22, 22]],
  w0: [[8, 5], [11, 13], [19, 18], [22, 25]], w1: [[8, 8], [11, 10], [19, 19], [22, 22]],
  w2: [[8, 11], [11, 7], [19, 22], [22, 19]], w3: [[8, 9], [11, 11], [19, 19], [22, 22]],
  t0: [[8, 4], [11, 14], [19, 17], [22, 26]], t1: [[8, 11], [11, 8], [19, 23], [22, 19]],
};
function horseRows(kind, wind, wet) {
  const g = grid(HG.w, HG.h), drink = kind === "drink", trot = kind[0] === "t", up = trot ? -1 : 0;
  const R = (x0, x1, y, ch = "X") => hl(g, x0, x1, y + up, ch), P = (x, y, ch) => px(g, x, y + up, ch);
  // long legs (the far pair darker)
  (HOOVES[kind] || HOOVES.stand).forEach(([hip, foot], i) => {
    const c = i % 2 ? "X" : "Z", lift = trot && i % 2 === (kind === "t0" ? 1 : 0) ? 2 : 0;
    line(g, hip, 15 + up, hip, 17, c); line(g, hip + 1, 15 + up, hip + 1, 17, c);
    line(g, hip, 17, foot, 20 - lift, c); line(g, hip + 1, 17, foot + 1, 20 - lift, c);
    hl(g, foot, foot + 1, 21 - lift, "K");
  });
  R(9, 21, 10); R(7, 23, 11); R(7, 23, 12); R(7, 23, 13); R(7, 22, 14); R(8, 21, 15); hl(g, 12, 18, 15 + up, "Z");
  // the arched neck and the long head
  let crest;
  if (!drink) {
    R(20, 23, 9); R(20, 24, 8); R(21, 25, 7); R(22, 25, 6); R(22, 26, 5); R(23, 28, 4); R(23, 29, 5); R(27, 29, 6); R(28, 29, 7); R(23, 27, 3);
    P(24, 1, "X"); P(24, 2, "X"); P(26, 1, "X"); P(26, 2, "X"); P(26, 4, "K");
    crest = [[23, 3], [22, 5], [21, 6], [20, 8], [19, 9]];
    // the halter: nose band, cheek strap, and the lead rope to the hand
    P(27, 4, "h"); P(27, 5, "h"); P(27, 6, "h"); P(26, 3, "h"); P(25, 3, "h"); P(28, 5, "h");
  } else {
    // the neck reaches forward and down, the muzzle just over a bucket's rim
    R(20, 24, 9); R(22, 26, 10); R(23, 27, 11); R(25, 29, 12); R(26, 31, 13); R(28, 32, 14); R(29, 32, 15); R(30, 32, 16);
    P(26, 8, "X"); P(26, 9, "X"); P(28, 10, "X"); P(28, 11, "X"); P(28, 13, "K");
    crest = [[21, 9], [23, 10], [24, 11], [26, 12], [27, 13]];
    P(30, 13, "h"); P(30, 14, "h"); P(30, 15, "h"); P(29, 12, "h");
  }
  // the plaited mane: small knots along the crest
  crest.forEach(([x, y], k) => { P(x, y, "m"); P(x - 1, y, "q"); P(x - 1, y - 1, "m"); P(x - 1, y + 1, "m"); if (wind < 0) { P(x - 2, y - 1, "m"); P(x - 3, y - 2, k % 2 ? "m" : "q"); } if (wind > 0) { P(x, y - 2, "m"); P(x + 1, y - 3, "m"); P(x + 2, y - 3, k % 2 ? "m" : "q"); } });
  // the tail
  if (wind < 0) { for (let x = 0; x <= 7; x++) { P(x, 11, "m"); if (x > 0) P(x, 12, "m"); if (x < 5) P(x, x < 2 ? 9 : 10, "m"); } P(0, 11, "q"); }
  else if (wind > 0) { for (const [x, y] of [[6, 11], [5, 12], [6, 13], [7, 14], [8, 15], [9, 16], [10, 16], [11, 16], [12, 17], [13, 17]]) { P(x, y, "m"); P(x, y + 1, "m"); } P(14, 17, "q"); P(15, 18, "m"); P(5, 14, "m"); }
  else if (trot) { for (const [x, y] of [[6, 11], [5, 10], [4, 9], [3, 8], [3, 7], [2, 6]]) { P(x, y, "m"); P(x - 1, y, "m"); P(x, y + 1, "m"); } P(1, 7, "m"); P(1, 8, "m"); P(1, 9, "q"); }
  else { for (let y = 11; y <= 18; y++) { P(6, y, "m"); if (y > 11) P(5, y, "m"); if (y > 13) P(4, y, y % 2 ? "q" : "m"); } }
  if (wet) for (const [x, y] of [[9, 12], [10, 11], [15, 12], [16, 11], [21, 11]]) P(x, y, "g");
  return out(g);
}
const KINDS = ["w0", "w1", "w2", "w3", "stand", "drink", "t0", "t1"];
const HF = { stand: 4, drink: 5, trot: 6 };
const horse = (wind, wet) => KINDS.map((k) => horseRows(k, wind, wet));
const COATS = [
  { name: "black", X: "#3a3440", Z: "#25212b", m: "#121015", q: "#a79cb0", h: "#ecdca8" },
  { name: "chestnut", X: "#ae5a2a", Z: "#80401f", m: "#5a2a0e", q: "#e3ab66", h: "#f2e6ba" },
  { name: "grey", X: "#c9c6c4", Z: "#a19d9e", m: "#6d6a72", q: "#f4f2ee", h: "#8a3b2c" },
];
// wet coats: darker, with a shine
const darker = (hex) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.72).toString(16).padStart(2, "0")).join("");
const coatPal = (c, wet) => ({ ...GO_PAL, X: wet ? darker(c.X) : c.X, Z: wet ? darker(c.Z) : c.Z, m: c.m, q: c.q, h: c.h, g: "#a9c3e0" });
const SNOWBACK = KINDS.map((kind) => {
  const g = grid(HG.w + 2, HG.h + 2), up = kind[0] === "t" ? -1 : 0;
  for (const x of [10, 11, 13, 14, 15, 16, 18, 19, 20]) px(g, x, HG.bodyTop + 1 + up, "n");
  if (kind !== "drink") hl(g, 24, 28, 3 + up, "n");
  return out(g);
});

// The tower (44 × 80): a tall square stepped stone tower, two open arches with
// the bells at the top, roofs at its foot.
const TOWER = { w: 44, h: 80, arches: [[16, 17], [23, 17]], archW: 5, archH: 12 };
function towerRows(snow, lit) {
  const g = grid(TOWER.w, TOWER.h + 12);
  const block = (x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) { hl(g, x0, x1, y, "F"); px(g, x1, y, "G"); px(g, x1 - 1, y, "G"); px(g, x0, y, "S"); if ((y - y0) % 5 === 4) for (let x = x0 + 2; x < x1 - 1; x += 4) px(g, x, y, "G"); } };
  const ledge = (x0, x1, y) => { hl(g, x0, x1, y, "S"); hl(g, x0, x1, y + 1, "G"); if (snow) hl(g, x0, x1, y - 1, "n"); };
  block(16, 27, 8, 11); [[20, 23], [19, 24], [18, 25], [17, 26]].forEach(([a, b], i) => hl(g, a, b, 4 + i, snow ? "n" : "G"));
  block(14, 29, 14, 32); ledge(13, 30, 12);
  block(12, 31, 35, 57); ledge(11, 32, 33);
  block(10, 33, 60, 91); ledge(9, 34, 58);
  for (const [ax, ay] of TOWER.arches) { hl(g, ax + 1, ax + 3, ay, "O"); for (let y = ay + 1; y < ay + TOWER.archH; y++) hl(g, ax, ax + 4, y, "O"); hl(g, ax - 1, ax + 5, ay + TOWER.archH, "S"); }
  for (const y of [40, 50]) for (const x of [17, 26]) { px(g, x, y, "O"); px(g, x, y + 1, "O"); px(g, x, y + 2, "O"); }
  for (const x of [17, 26]) for (let y = 66; y < 71; y++) px(g, x, y, "O");
  // the roofs at its foot
  const house = (x, w, y, roof) => { const half = w >> 1; for (let i = 0; i < 6; i++) hl(g, x + half - 1 - i, x + half + i, y + i, snow && i < 3 ? "n" : roof); for (let yy = y + 6; yy < TOWER.h + 12; yy++) hl(g, x + 1, x + w - 2, yy, "c"); px(g, x + 3, y + 8, "O"); px(g, x + 3, y + 9, "O"); px(g, x + w - 4, y + 8, "O"); px(g, x + w - 4, y + 9, "O"); };
  house(0, 14, 78, "C"); house(30, 14, 80, "D"); house(14, 14, 82, "C");
  if (lit) { for (const [x, y] of [[20, 79], [23, 79]]) { px(g, x, y, "L"); px(g, x, y + 1, "L"); } }
  // five grown-ups tall: twelve rows of plain wall go
  return out(g).filter((row, y) => !((y >= 44 && y < 48) || (y >= 62 && y < 66) || (y >= 73 && y < 77)));
}
const BELL = [["..B..", ".BBB.", ".BBB.", ".BBB.", "BBBBB", "..K.."]];

// The merry-go-round: a striped canopy over a centre pole (44 rows to the
// finial), a round platform, and wooden horses on poles (with their riders).
const RIDE = { w: 66, h: 42, poleTop: 13, floor: 37, radius: 44 };
function canopyRows(snow, wind) {
  const g = grid(RIDE.w, 14);
  for (let y = 1; y <= 9; y++) { const half = 4 + (y - 1) * 3.4; for (let x = Math.round(33 - half); x <= Math.round(32 + half); x++) px(g, x, y, snow && y < 4 ? "n" : Math.floor((x - 33) / (1 + y * 0.72) + 20) % 2 ? "C" : "c"); }
  px(g, 32, 0, "y"); px(g, 33, 0, "y");
  if (snow) for (let x = 4; x < 62; x += 3) px(g, x, 9, "n");
  hl(g, 1, 64, 10, "D");
  for (let x = 1; x <= 64; x++) { const i = (x - 1) % 8, depth = i < 6 ? (i === 0 || i === 5 ? 1 : 2) : 0; for (let y = 0; y < depth; y++) px(g, x - (wind ? y + 1 : 0), 11 + y, Math.floor((x - 1) / 8) % 2 ? "C" : "c"); }
  return out(g);
}
function platformRows(snow) {
  const g = grid(RIDE.w, 6);
  hl(g, 6, 59, 0, "l"); hl(g, 2, 63, 1, "l"); hl(g, 1, 64, 2, "C"); hl(g, 1, 64, 3, "C"); hl(g, 4, 61, 4, "D"); hl(g, 10, 55, 5, "D");
  for (let x = 4; x < 64; x += 6) px(g, x, 2, "y");
  if (snow) hl(g, 8, 57, 0, "n");
  return out(g);
}
const POLE = [Array.from({ length: 24 }, (_, y) => (y % 4 < 2 ? "yy" : "DD"))];
// Frames: 0 an empty horse, then per child (red, yellow, green): riding, waving.
const RIDERS = ["r", "y", "e"];
function mountRows(who, wave, hood, cold) {
  const g = grid(16, 24);
  for (let y = 0; y < 24; y++) px(g, 8, y, y % 4 < 2 ? "y" : "D");
  // the wooden horse
  for (let y = 13; y <= 16; y++) hl(g, 3, 11, y, "n");
  hl(g, 10, 12, 12, "n"); hl(g, 11, 14, 11, "n"); hl(g, 11, 14, 10, "n"); px(g, 12, 9, "n"); px(g, 13, 10, "k"); px(g, 10, 11, "a"); px(g, 9, 12, "a"); px(g, 11, 10, "a");
  px(g, 2, 13, "a"); px(g, 1, 14, "a"); px(g, 1, 15, "a"); hl(g, 6, 9, 13, "C");
  for (const x of [3, 5, 10, 12]) { px(g, x, 17, "n"); px(g, x + (x > 7 ? 1 : -1), 18, "D"); }
  if (who) {
    const top = who;
    for (let y = 9; y <= 12; y++) hl(g, 6, 8, y, top);
    for (let y = 6; y <= 8; y++) hl(g, 6, 8, y, "s");
    px(g, 8, 7, "k"); hl(g, 5, 8, 5, hood ? top : "a"); px(g, 5, 6, hood ? top : "a"); if (hood) { px(g, 5, 7, top); px(g, 5, 8, top); hl(g, 6, 7, 4, top); }
    if (cold) jacket(g, 5, 9, 9, 12, top, 5, 8, 5);
    line(g, 8, 13, 9, 15, "u");
    if (wave) { line(g, 6, 9, 3, 5, top); px(g, 3, 4, "s"); px(g, 2, 3, "s"); }
    else line(g, 8, 10, 9, 11, top);
  }
  return out(g);
}
const mounts = (hood, cold) => [mountRows(null), ...RIDERS.flatMap((w) => [mountRows(w, false, hood, cold), mountRows(w, true, hood, cold)])];

// The boat (74 × 20, going right): a long plain hull, a carved dragon's head
// at the bow, four paddlers and a drummer facing them. Frames 0–3: the
// stroke (reach, dip, pull, lift), all paddles together.
const STROKE = [[[5, 14]], [[3, 17]], [[-4, 17]], [[-2, 13]]];
function boatRows(f, hood) {
  const g = grid(76, 21);
  const seat = (x, y, dir, top) => {
    for (let dy = 0; dy < 4; dy++) hl(g, x - 2, x + 1, y + 4 + dy, top);
    for (let dy = 1; dy <= 3; dy++) hl(g, x - 1, x + 1, y + dy, "s");
    px(g, x + dir, y + 2, "k");
    hl(g, x - 1, x + 1, y, hood ? top : "a"); if (hood) { for (let dy = 1; dy <= 3; dy++) px(g, x - dir * 2, y + dy, top); px(g, x - dir * 2, y, top); }
  };
  // the dragon's head and neck, and the tail of the hull
  for (const [x0, x1, y] of [[66, 72, 2], [66, 74, 3], [65, 70, 4], [66, 74, 5], [64, 68, 6], [63, 67, 7], [63, 67, 8], [62, 67, 9], [62, 67, 10], [61, 68, 11]]) hl(g, x0, x1, y, "e");
  px(g, 68, 3, "y"); px(g, 69, 3, "k"); px(g, 67, 1, "y"); px(g, 66, 0, "y"); px(g, 70, 1, "y"); hl(g, 71, 74, 4, "d");
  hl(g, 2, 6, 10, "D"); hl(g, 1, 4, 9, "D"); hl(g, 1, 2, 8, "D");
  for (const x of [13, 23, 33, 43]) seat(x, 4, 1, "u");
  seat(58, 3, -1, "u");
  // the drum in front of the drummer, and his beating arm
  for (let y = 9; y <= 11; y++) hl(g, 49, 53, y, "C"); hl(g, 49, 53, 8, "c"); px(g, 50, 10, "y"); px(g, 52, 10, "y");
  const beat = f % 2;
  line(g, 56, 8, 52, beat ? 7 : 3, "u"); px(g, 51, beat ? 7 : 2, "s");
  // the hull
  hl(g, 4, 68, 12, "l"); hl(g, 5, 68, 13, "b"); hl(g, 6, 67, 14, "b"); hl(g, 8, 65, 15, "C"); hl(g, 11, 62, 16, "a");
  for (const x of [13, 23, 33, 43]) {
    const [bx, by] = STROKE[f][0];
    line(g, x + 1, 9, x + 1 + bx, by, "n");
    hl(g, x + bx, x + bx + 2, by, "y"); hl(g, x + bx, x + bx + 2, by + 1, "y"); hl(g, x + bx, x + bx + 2, by + 2, "y");
    px(g, x + 2, 10, "s"); line(g, x, 9, x + 2, 10, "u");
  }
  return out(g);
}
const BOAT = [0, 1, 2, 3].map((f) => boatRows(f, false)), BOAT_HOOD = [0, 1, 2, 3].map((f) => boatRows(f, true));

// The waist-high rope between posts (one post a tile), water, the bank, the
// bucket, a note, a sound mark (and the soft wide one of fog).
const ROPE = [["DD..............", "Dii............i", "DD.ii.......ii..", "DD...iiiiiii....", "DD..............", "DD..............", "DD..............", "DD..............", "DD.............."]];
const WATER = [["..xx........xx..", "xxzzxxxxxxxxzzxx", "zzzzzzzzzzzzzzzz", "zzzzxxzzzzzzzzxz", "zzzzzzzzzzzzzzzz"]];
const BANK = [["..e.....e.......", "eeeeeeeeeeeeeeee", "bbbbbbbbbbbbbbbb"]];
const BUCKET = [["D.....D", "DxxxxxD", "DxxxxxD", ".DCCCD.", ".DDDDD.", "..DDD.."]];
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kkk."]];
const SOUND = [["..k...", "...k..", "k...k.", ".k...k", ".k...k", ".k...k", "k...k.", "...k..", "..k..."]];
const SOFT = [["...uu....", ".....uu..", "uu.....u.", "..u.....u", "..u.....u", "..u.....u", "uu.....u.", ".....uu..", "...uu...."]];

const OUTFITS = ["summer", "cold", "rain", "hot"], FLAPS = [0, -1, 1];
const key = (role, outfit, flap) => `${role}_${outfit}_${flap + 1}`;
const ART = {
  ...Object.fromEntries(Object.keys(ROLES).flatMap((role) => OUTFITS.filter((o) => o !== "hot" || ROLES[role].hot).flatMap((o) => FLAPS.map((fl) => [key(role, o, fl), A(person(role, o, fl))])))),
  ...Object.fromEntries(COATS.flatMap((c) => [false, true].flatMap((wet) => FLAPS.map((w) => [`${c.name}_${wet ? 1 : 0}_${w + 1}`, { frames: horse(w, wet), pal: coatPal(c, wet) }])))),
  ...Object.fromEntries(["summer", "cold", "rain"].flatMap((o) => [[`pair_${o}`, A(pair(o))], [`carrier_${o}`, A(carrier(o))]])),
  // snow on each figure's own shape, frame by frame (it goes down when one crouches)
  ...Object.fromEntries(Object.keys(ROLES).map((role) => [`snow_${role}`, strip(snowTop(person(role, "cold", 0), { rel: true }))])),
  snow_carrier: strip(snowTop(carrier("cold"), { rel: true })),
  horseSnow: strip(SNOWBACK),
  tower0: A([towerRows(false, false), towerRows(false, true), towerRows(true, false), towerRows(true, true)]),
  bell: A(BELL),
  canopy: A([canopyRows(false, false), canopyRows(false, true), canopyRows(true, false), canopyRows(true, true)]),
  platform: A([platformRows(false), platformRows(true)]),
  pole: A(POLE), mount: A(mounts(false)), mountHood: A(mounts(true)), mountCold: A(mounts(false, true)),
  boat: A(BOAT), boatHood: A(BOAT_HOOD),
  rope: A(ROPE), water: strip(WATER), bank: strip(BANK), bucket: A(BUCKET), note: A(NOTE, { ring: false }), sound: A(SOUND, { ring: false }), soft: A(SOFT, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
const SCENES = Object.freeze(["bells", "fair", "boats", "horses"]);
const morningOf = (ctx) => ctx.phase !== "afternoon" && ctx.phase !== "dusk";
// the scenes a sequence may play now
const sceneOf = (ctx) => (morningOf(ctx) ? (WILD(ctx.family) ? ["bells", "fair"] : ["bells", "fair", "boats"]) : ["horses", "fair"]);
// the one that comes next, from what the date has seen
function nextScene(ctx, st = {}) {
  if (morningOf(ctx)) {
    const n = st.am | 0;
    if (!n) return "bells";
    return n % 2 || WILD(ctx.family) ? "fair" : "boats";
  }
  return (st.pm | 0) % 2 ? "fair" : "horses";
}
// The horses come in a fixed order, counted by the record: black, chestnut,
// grey, and round again.
const coatOf = (n) => COATS[n % COATS.length].name;
function lookOf(ctx) {
  const rain = ctx.family === "rain" || ctx.family === "storm" || ctx.family === "exceptional";
  const freezing = ctx.band === "freezing", storm = WILD(ctx.family), snow = ctx.family === "snow";
  const hot = !rain && !snow && (ctx.band === "hot" || ctx.temperature >= 25);
  return {
    rain, storm, snow, freezing, hot, fog: ctx.family === "fog",
    wind: storm || ctx.condition === "windy" || ctx.condition === "windy-variant",
    outfit: rain ? "rain" : freezing || snow ? "cold" : "summer",
    judges: rain ? "rain" : hot ? "hot" : freezing || snow ? "cold" : "summer",
    trot: !storm,
  };
}

// ---- the pieces of a scene
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const at = (x, y) => `translate(${Math.round(x)}px,${Math.round(y)}px)`;
// Where on card c a scene w wide standing up px above it covers least.
function spotOn(c, w, up, x0) {
  const lo = c.left + 4, hi = Math.max(lo, c.left + c.width - 4 - w);
  const ink = Array.isArray(c.ink) ? c.ink.filter((q) => q.k >= 1 && q.b - q.t > 8) : c.ink;
  const best = quietX({ top: c.top, left: c.left, width: c.width, ink, free: c.free, room: c.room }, Math.round(x0 == null ? lo + (hi - lo) / 2 : Math.max(lo, Math.min(hi, x0))), w, up, lo, hi);
  return { x: Math.round(best.x), cost: best.cost };
}
// A card at least minW wide with room px above it: the one where the scene
// covers least of what is drawn, then the widest; none: null.
function cardFor(X, minW, room, w = minW, up = room) {
  const all = DECOR.forPass(X.run.owner).filter((c) => c.width >= minW && c.room >= room);
  const rank = (c) => spotOn(c, Math.min(w, c.width - 8), up).cost * 1000 - c.width;
  return all.map((c) => [rank(c), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1])[0] || null;
}
const ground = (c) => (c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2);
// A scene on card c (none: along the bottom of the screen). Its own things
// come by a fade and go by one, also when the scene is halted.
function scene(X, c, script) {
  const extra = [];
  const clear = (ms) => Promise.all(extra.splice(0).map((e) => {
    const done = () => e.remove();
    return X.run.fx(e, [{ opacity: getComputedStyle(e).opacity, transform: e.style.transform }, { opacity: 0, transform: e.style.transform }], { duration: ms, fill: "forwards" }).finished.then(done, done);
  }));
  X.extra = (el, z, fade = 700) => {
    if (c) el.dataset.sfTied = ""; else el.dataset.sfFixed = "";
    el.style.zIndex = z;
    X.run.stage.appendChild(el);
    extra.push(el);
    if (fade) X.run.fx(el, [{ transform: el.style.transform, opacity: 0 }, { transform: el.style.transform, opacity: 1 }], { duration: fade });
    return el;
  };
  return castPass(X.run, { legs: c ? [cardLeg(c, 1, 2)] : null, halt: () => { clear(200).catch(() => {}); } }, async (C) => {
    await script(C);
    if (!C.halted && !X.run.dead) await clear(600);
  }).finally(() => { extra.splice(0).forEach((e) => e.remove()); });
}
// A piece of scenery on the stage: frame f of sp with its top left at (x, y).
function piece(X, sp, f, x, y, z, attrs, fade) {
  const e = frameEl(sp, f, 0, 0, { attrs });
  e.style.transform = at(x, y);
  return X.extra(e, z, fade);
}
// A strip of tiles w px wide.
function tiles(X, sp, x, y, w, z, attrs) {
  const e = document.createElement("div");
  e.setAttribute(attrs, "");
  e.style.cssText = `position:absolute;left:0;top:0;width:${Math.round(w)}px;height:${sp.h}px;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${sp.h}px;image-rendering:pixelated;transform:${at(x, y)}`;
  return X.extra(e, z);
}
// A breath in the cold: a small soft puff beside the mouth, part of the figure
// (it goes along with a trotting horse). (x, y): its centre in el's box.
function goBreath(run, el, x, y, d) {
  const e = document.createElement("div");
  e.dataset.breath = "";
  e.style.cssText = "position:absolute;left:0;top:0;width:7px;height:5px;border-radius:50%;background:rgba(126,152,192,.8);box-shadow:0 0 2px 1px rgba(140,165,202,.45);z-index:11";
  el.appendChild(e);
  run.fx(e, [{ transform: `${at(x - 3, y - 2)} scale(.6)`, opacity: 0 }, { transform: at(x - 3 + d, y - 3), opacity: 1, offset: 0.25 }, { transform: `${at(x - 3 + 3 * d, y - 5)} scale(1.2)`, opacity: 0 }], { duration: 900, fill: "both" }).finished.then(() => e.remove(), () => e.remove());
}
// mouths() → [[dx, dy], …]: the puff from a figure's middle (the way it faces)
// and its top; several mouths take turns.
function breathes(run, el, mouths, every) {
  let next = 0, i = 0;
  follow(run, el, (p) => {
    const now = performance.now();
    if (now < next || !shown(el)) return;
    next = now + every + Math.random() * 600;
    const list = mouths(), [dx, dy] = list[i++ % list.length];
    goBreath(run, el, p.w / 2 + p.d * dx, dy, p.d);
  }, 100).catch(() => {});
}
// The lead rope, from the halter to the hand that holds it: a straight line
// drawn anew while the horse is on the stage. h.f and g.f: the frames shown.
const HALTER = { stand: [28, 7], drink: [31, 15] };
const handOf = (f) => (f === FR.reach ? [13, 7] : f === FR.low ? [13, 9] : f === FR.patA || f === FR.patB ? [11, 9] : [1, 7]);
function leadRope(X, h, g) {
  // two halves: the halter's passes behind the handler's head where it would cross the face
  const parts = [0, 1].map(() => {
    const q = document.createElement("div");
    q.dataset.leadRope = "";
    q.style.cssText = "position:absolute;left:0;top:0;width:0;height:2px;background:#d8b36c;box-shadow:0 1px 0 #6b4a24;transform-origin:0 50%";
    return X.extra(q, 7, 0);
  });
  const point = (a, [px0, py0]) => {
    const b = a.el.getBoundingClientRect(), x = (px0 + 1.5) * 2;
    return [b.left + (a.d < 0 ? b.width - x : x), b.top + (py0 + 1.5) * 2];
  };
  const draw = () => {
    const base = X.run.stage.getBoundingClientRect(), up = h.f === HF.trot ? -1 : 0;
    const halter = h.f === HF.drink ? HALTER.drink : [HALTER.stand[0], HALTER.stand[1] + up];
    const p0 = point(h, halter);
    // crossing over, the hand behind is away from the horse: the other one has it
    let hand = handOf(g.f);
    if (hand[0] === 1 && (point(g, [6, 7])[0] - p0[0]) * g.d < 0) hand = [9, 10];
    const p2 = point(g, hand);
    const b = g.el.getBoundingClientRect(), face = [point(g, [3, 0])[0], point(g, [11, 0])[0]].sort((a, z) => a - z);
    const p1 = ropeBend(p0, p2, face, b.top + 17);
    [[p0, p1], [p1, p2]].forEach(([[x0, y0], [x1, y1]], k) => {
      parts[k].style.zIndex = crosses([x0, y0], [x1, y1], face, b.top + 17) ? 5 : 7;
      parts[k].style.width = `${Math.round(Math.hypot(x1 - x0, y1 - y0))}px`;
      parts[k].style.transform = `${at(x0 - base.left, y0 - base.top - 1)} rotate(${Math.atan2(y1 - y0, x1 - x0)}rad)`;
    });
    const seen = String(Math.min(+getComputedStyle(h.el).opacity, +getComputedStyle(g.el).opacity));
    for (const q of parts) q.style.opacity = seen;
  };
  h.rope = g.rope = draw; // a turn moves halter and hand at once
  const off = () => parts.forEach((q) => q.remove());
  (async () => { do draw(); while ((await X.run.sleep(16)) && parts[0].isConnected && h.el.isConnected); off(); })().catch(off);
}
// Does the line from p to q lie across the face (x from face[0] to face[1],
// down to chin)?
function crosses(p, q, face, chin) {
  for (let i = 0; i <= 20; i++) {
    const x = p[0] + ((q[0] - p[0]) * i) / 20, y = p[1] + ((q[1] - p[1]) * i) / 20;
    if (x >= face[0] && x <= face[1] && y < chin) return true;
  }
  return false;
}
// Where the rope from p0 (the halter) to p2 (the hand) bends so as not to lie
// across the face: below the chin, at the face's side towards the halter.
// Else half way.
function ropeBend(p0, p2, face, chin) {
  if (crosses(p0, p2, face, chin)) return [Math.max(face[0], Math.min(face[1], p0[0])), chin + 2];
  return [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2];
}
// A figure of role r at (x, y) facing d, dressed for the weather; hidden
// until it is brought in.
function figure(X, C, role, name, o = {}) {
  const P = X.P, judge = role === "jw" || role === "jm";
  const sheet = (d) => (o.sp ? o.sp : X.S[key(role, judge ? P.judges : P.outfit, P.wind ? (d > 0 ? -1 : 1) : 0)]);
  const a = C.actor(sheet(o.d || 1), name, { cycle: o.cycle || 480, speed: 60 });
  if (P.snow && !o.noSnow) C.wear(a, X.S[`snow_${o.sp ? "carrier" : role}`], "snow");
  a.el.style.opacity = "0";
  a.el.style.zIndex = o.z || 5;
  a.sheet = sheet;
  if (P.freezing || P.snow) breathes(X.run, a.el, () => o.mouths || [a.f === FR.bend ? [18, 21] : [12, 13]], 1100);
  return a;
}
// pose facing d, in the sheet whose wind goes the screen's one way
function pose(X, C, a, f, d = a.d) {
  if (a.sheet && X.P.wind) C.swap(a, a.sheet(d));
  // turning round: the last breath is not left on the side the head has left
  if (d !== a.d) for (const e of a.el.querySelectorAll("[data-breath]")) X.run.fx(e, [{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "forwards" }).finished.then(() => e.remove(), () => e.remove());
  C.pose(a, f, d);
  a.f = f;
  if (a.rope) a.rope();
}
// a figure fades in where it stands, in frame f facing d (the shared step in)
const stepIn = (C, a, x, y, f = FR.stand, d = a.d) => routeStepIn({ C }, a, x, d, 600, y, f);
const vanish = (C, a, ms = 500) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], ms);
// move a to (x, y) in ms, keeping its pose
const slide = (C, a, x, y, ms, o0 = 1, o1 = 1) => {
  const kf = [{ ...C.at(a, a.x, a.y), opacity: o0 }, { ...C.at(a, x, y), opacity: o1 }];
  a.x = x; a.y = y;
  return C.move(a.el, kf, ms).then((ok) => { if (ok) a.el.style.opacity = String(o1); return ok; });
};

// ---- the horses
// The handler's place ahead of the horse (its centre to hers): her hand at
// the end of the lead rope.
const AHEAD = (HG.ropeEnd + 1.5) * 2 - (HG.w + 2) + 13; // (row 11 of the horse, 10 rows over its hooves: her hand)
const JUDGE_GAP = 26;
const HORSE = { name: "horse" };
// The square's places, from its left edge L and width W.
function square(L, W, two) {
  const R = L + W, man = R - 18, woman = two ? man - JUDGE_GAP : null, front = two ? woman : man;
  const stop = front - 28 - AHEAD;
  return { L, R, man, woman, stop, rear: stop - 48, far: L + 38, turn: L + 60 };
}
async function horsesScene(X) {
  const { run, S, P, D } = X;
  const c = cardFor(X, 260, 56, 320, 56) || cardFor(X, 200, 56, 240, 56);
  const full = !!c && c.width >= 260;
  return scene(X, c, async (C) => {
    const W = c ? Math.min(c.width - 8, 320) : Math.min(innerWidth - 8, 340);
    const L = c ? spotOn(c, W, 56).x : 4, y = ground(c);
    const two = full || !c, Q = square(L, W, two);
    const judges = [figure(X, C, "jm", "judge", { d: -1, z: 5 })];
    if (two) judges.push(figure(X, C, "jw", "judge", { d: -1, z: 5 }));
    const [man, woman] = judges;
    for (const [a, x] of [[man, Q.man], [woman, Q.woman]]) if (a) { pose(X, C, a, FR.stand, -1); safe(stepIn(C, a, x, y, FR.stand, -1)).catch(() => {}); }
    let crowd = [];
    if (full) {
      const rw = Math.max(80, Q.stop - 20 - L);
      tiles(X, S.rope, L + 6, y - S.rope.h + 0, Math.floor(rw / S.rope.w) * S.rope.w + 6, 2, "data-rope");
      const sp = X.S[`carrier_${P.outfit}`];
      crowd = [["o1", L + 18], ["o2", L + 42]].map(([role, x], i) => { const a = figure(X, C, role, "onlooker", { z: 1, d: 1 }); pose(X, C, a, FR.stand, 1); safe(stepIn(C, a, x, y - 6, FR.stand, 1)).catch(() => {}); return a; });
      const k = figure(X, C, "par", "onlooker", { sp, z: 1, mouths: [[10, 27], [9, 11]] });
      C.pose(k, 0, 1);
      safe(stepIn(C, k, L + 70, y - 6, 0, 1)).catch(() => {});
      crowd.push(k);
      k.carrier = true;
    }
    if (P.hot) piece(X, S.bucket, 0, Q.far + 29 - S.bucket.w / 2, y - S.bucket.h + 2, 3, "data-bucket");
    await $(C.wait(700));
    const count = c ? 2 : 1;
    for (let n = 0; n < count; n++) {
      const seen = D.st.horse | 0, name = coatOf(seen);
      diaryMark(D, "horse", seen + 1);
      await inspect(X, C, { c, Q, y, two, man, woman, crowd, name, handler: n % 2 ? "hm" : "hw" });
    }
    await $(Promise.all(judges.concat(crowd).map((a) => vanish(C, a))));
  });
}
async function inspect(X, C, o) {
  const { run, S, P } = X, { c, Q, y, two, man, woman, crowd, name } = o;
  const sheet = (d) => S[`${name}_${P.rain ? 1 : 0}_${P.wind ? (d > 0 ? 0 : 2) : 1}`];
  const h = C.actor(sheet(1), HORSE.name, { cycle: 720 });
  h.el.dataset.coat = name;
  h.sheet = sheet;
  if (P.snow) C.wear(h, S.horseSnow, "snow");
  h.el.style.opacity = "0";
  h.el.style.zIndex = 4;
  const g = figure(X, C, o.handler, "handler", { z: 6, d: 1 });
  if (P.freezing || P.snow) breathes(run, h.el, () => [h.f === HF.drink ? [34, 33] : [32, 18]], 900);
  leadRope(X, h, g);
  if (P.rain) {
    let was = null;
    follow(run, h.el, (p) => { if (was != null && Math.abs(p.x - was) > 2) puff(run, p.x - 12 + Math.random() * 24, p.y - 1, { n: 5, spread: 14, ms: 520, colour: "#4d86c6", fixed: !c }); was = p.x; }, 180).catch(() => {});
  }
  const paces = (a, d, f) => { if (f === "trot") C.cycle(a, HF.trot, 2, 260, d); else C.pose(a, f, d); a.f = f === "trot" ? HF.trot : f; };
  // the pair together: horse to x, the handler AHEAD of it in the way it faces
  const lead = (x, d, ms, o0 = 1, o1 = 1, trot = false) => {
    pose(X, C, h, -1, d); paces(h, d, trot ? "trot" : -1);
    pose(X, C, g, -1, d);
    if (trot) { C.cycle(g, 0, 4, 300, d); g.f = -1; }
    return Promise.all([slide(C, h, x, y, ms, o0, o1), slide(C, g, x + d * AHEAD, y, ms, o0, o1)]).then((r) => r.every(Boolean));
  };
  const halt = (d) => { pose(X, C, h, HF.stand, d); pose(X, C, g, FR.stand, d); };
  // turning round: the handler crosses in front to the other side of its head
  const turn = async (d) => {
    pose(X, C, g, -1, d);
    const p = slide(C, g, h.x + d * AHEAD, y, 560);
    await $(C.wait(280));
    pose(X, C, h, HF.stand, d);
    await $(p);
    return true;
  };
  // in, from the far end (a fade), at a walk
  const x0 = c ? Q.far + 4 : -20;
  C.place(h, x0, y, 1); C.place(g, x0 + AHEAD, y, 1);
  if (P.hot) {
    // it waits its turn at the bucket and drinks
    pose(X, C, h, HF.stand, 1); pose(X, C, g, FR.stand, 1);
    h.x = Q.far; g.x = Q.far + AHEAD;
    await Promise.all([stepIn(C, h, h.x, y, HF.stand, 1), stepIn(C, g, g.x, y, FR.stand, 1)]);
    pose(X, C, h, HF.drink, 1);
    await $(C.wait(1800));
    await $(lead(Q.stop, 1, Math.max(1200, (Q.stop - Q.far) * 13)));
  } else {
    await $(lead(x0, 1, 40, 0, 0));
    const ms = Math.max(1700, Math.min(2500, (Q.stop - x0) * 13));
    const fadeAt = 350 / ms, mid = x0 + (Q.stop - x0) * fadeAt;
    await $(lead(mid, 1, 350, 0, 1));
    await $(lead(Q.stop, 1, ms - 350));
  }
  // before the judges: the handler turns to it and holds its head up
  pose(X, C, h, HF.stand, 1);
  pose(X, C, g, FR.reach, -1);
  const writer = two ? man : null;
  let writing = true;
  const scribble = safe(async () => {
    for (let k = 0; writing; k++) { pose(X, C, man, k % 2 ? FR.low : FR.reach, -1); await $(C.wait(340)); }
  });
  const looker = two ? woman : man;
  const home = two ? Q.woman : Q.man;
  await $(C.wait(200));
  if (!two) { writing = false; await $(scribble.then(() => true)); }
  // one walks round behind it, bends to its legs, and comes back in front
  looker.el.style.zIndex = 3;
  pose(X, C, looker, -1, -1);
  await $(slide(C, looker, Q.rear, y, Math.max(700, (home - Q.rear) * 7)));
  pose(X, C, looker, FR.bend, 1);
  await $(C.wait(700));
  looker.el.style.zIndex = 8;
  pose(X, C, looker, -1, 1);
  await $(slide(C, looker, home, y, Math.max(700, (home - Q.rear) * 7)));
  looker.el.style.zIndex = 5;
  pose(X, C, looker, FR.stand, -1);
  writing = false;
  await $(scribble.then(() => true));
  if (two) pose(X, C, man, FR.stand, -1);
  if (!c) {
    // no square: the judges have seen it, and it is led back out
    await $(C.wait(600));
    await $(turn(-1));
    await $(lead(x0 + 30, -1, Math.max(1500, (h.x - x0) * 20)));
    await $(lead(-30, -1, 900, 1, 0));
    return;
  }
  // to the far end and back: trotting beside her (walking in a storm)
  await $(turn(-1));
  const run2 = Math.max(P.trot ? 800 : 1800, Math.abs(h.x - Q.turn) * (P.trot ? 8 : 17));
  await $(lead(Q.turn, -1, run2, 1, 1, P.trot));
  await $(turn(1));
  await $(lead(Q.stop, 1, run2, 1, 1, P.trot));
  halt(1);
  // the onlookers clap; she pats its neck
  const clap = safe(async () => {
    for (let k = 0; k < 5; k++) { for (const a of crowd) { if (a.carrier) C.pose(a, k % 2 ? 2 : 1, 1); else pose(X, C, a, k % 2 ? FR.clapB : FR.clapA, 1); } await $(C.wait(220)); }
    for (const a of crowd) { if (a.carrier) C.pose(a, 0, 1); else pose(X, C, a, FR.stand, 1); }
  });
  pose(X, C, g, -1, -1);
  await $(slide(C, g, h.x + 28, y, 300));
  for (let k = 0; k < 4; k++) { pose(X, C, g, k % 2 ? FR.patB : FR.patA, -1); await $(C.wait(240)); }
  await $(clap.then(() => true));
  // and leads it out
  await $(turn(-1));
  const out1 = Math.max(Q.turn - 6, Q.L + AHEAD);
  await $(lead(out1, -1, Math.max(800, (h.x - out1) * 10)));
  await $(lead(out1 - 14, -1, 450, 1, 0));
}

// ---- the funfair
const PERIOD = 8000;
async function fairScene(X) {
  const { run, S, P } = X, c = cardFor(X, 200, 92, 200, 92);
  // no card for the ride: by day the parent and child, after noon the horse
  if (!c) return morningOf(run.ctx()) ? walkBy(X) : horsesScene(X);
  return scene(X, c, async (C) => {
    const y = ground(c), L = spotOn(c, 196, 92).x, cx = L + 70, top = y - RIDE.h * 2 - 2;
    const snow = P.snow ? 1 : 0;
    const floorY = y - S.platform.h + 2;
    piece(X, S.platform, snow, cx - S.platform.w / 2, floorY, 2, "data-platform");
    piece(X, S.pole, 0, cx - S.pole.w / 2, top + 24, 4, "data-centre");
    piece(X, S.canopy, (P.wind ? 1 : 0) + snow * 2, cx - S.canopy.w / 2, top, 9, "data-canopy");
    if (P.fog) for (let i = 0; i < 6; i++) {
      const e = document.createElement("div");
      e.style.cssText = `position:absolute;left:0;top:0;width:4px;height:4px;background:#ffe27a;box-shadow:0 0 9px 5px rgba(255,214,90,.55);transform:${at(cx - 62 + i * 24, top + 24)}`;
      e.dataset.lamp = "";
      X.extra(e, 10);
    }
    const storm = P.storm, sheet = P.rain ? S.mountHood : P.outfit === "cold" ? S.mountCold : S.mount;
    const riders = [0, 1, 2, null];
    const mountAt = (i, a) => {
      const s = Math.sin(a), k = Math.cos(a);
      return { x: cx + s * RIDE.radius - sheet.w / 2, y: top + 25 + k * 4 + (storm ? 0 : Math.round(Math.sin(a * 3) * 2)) - 2, front: k > 0, s, k };
    };
    const angle = (i, t) => (i * Math.PI) / 2 + 0.3 + (storm ? 0 : (2 * Math.PI * t) / PERIOD);
    const horses = riders.map((who, i) => piece(X, sheet, storm || who === null ? 0 : 1 + who * 2, 0, 0, 3, "data-mount", 0));
    const secs = storm ? 12 : 16, steps = secs * 10;
    horses.forEach((e, i) => {
      const kf = Array.from({ length: steps + 1 }, (_, n) => { const m = mountAt(i, angle(i, (secs * 1000 * n) / steps)); return { transform: at(m.x, m.y), opacity: n ? 1 : 0, offset: n / steps }; });
      e.style.transform = kf[0].transform;
      C.move(e, kf, secs * 1000).catch(() => {});
    });
    const stand = (i, t) => {
      const m = mountAt(i, angle(i, t)), e = horses[i];
      e.style.zIndex = m.front ? 6 : 3;
      e.firstChild.style.transform = m.k >= 0 ? "" : "scaleX(-1)";
      const who = riders[i];
      const waving = !storm && who !== null && m.front && Math.abs(m.s) < 0.62;
      if (who !== null && !storm) { setFrame(e, sheet, 1 + who * 2 + (waving && Math.floor(t / 280) % 2 === 0 ? 1 : 0)); e.dataset.waving = waving ? "1" : ""; }
      return waving;
    };
    let parent = null, two = null;
    if (storm) {
      two = figure(X, C, "par", "family", { sp: S[`pair_${P.outfit}`], z: 8, noSnow: true, mouths: [[7, 6], [20, 19]] });
    } else {
      parent = figure(X, C, "par", "parent", { d: -1, z: 8 });
      pose(X, C, parent, FR.stand, -1);
      safe(stepIn(C, parent, cx + 82, y, FR.stand, -1)).catch(() => {});
    }
    const family = two && safe(async () => {
      const x1 = cx + 92;
      C.pose(two, -1, -1);
      C.place(two, x1 + 40, y, -1);
      await $(slide(C, two, x1, y, 2200, 0, 1));
      C.pose(two, 4, -1);
      await $(C.wait(3600));
      C.pose(two, -1, 1);
      await $(slide(C, two, x1 + 44, y, 2400, 1, 0));
    });
    const t0 = performance.now();
    let note = 0, huff = 600, turnOf = 0;
    for (;;) {
      const t = performance.now() - t0;
      if (t >= secs * 1000) break;
      let any = false;
      horses.forEach((_, i) => { any = stand(i, t) || any; });
      if (parent) pose(X, C, parent, any ? (Math.floor(t / 300) % 2 ? FR.waveA : FR.waveB) : FR.stand, -1);
      if (!storm && P.outfit === "cold" && t > huff) {
        huff = t + 350;
        const i = turnOf++ % 3, m = mountAt(i, angle(i, t));
        const d = m.k >= 0 ? 1 : -1;
        goBreath(run, horses[i], sheet.w / 2 + 8 * d, 17, d);
      }
      if (!storm && t > note) { note = t + 1100; rise(run, run.stage, S.note, cx - 34 + Math.random() * 68, top - 2, { clear: true, up: 20 }); }
      await $(C.wait(100));
    }
    if (family) await family;
    if (parent) await $(vanish(C, parent));
  });
}

// ---- the bells
async function bellsScene(X) {
  const { run, S, P } = X;
  const c = cardFor(X, 200, TOWER.h * 2 + 8, 170, TOWER.h * 2 + 8);
  if (!c) return walkBy(X);
  return scene(X, c, async (C) => {
    const y = ground(c), sp = S.tower0, L = spotOn(c, sp.w, TOWER.h * 2 + 8, c.left + c.width - sp.w - 56).x;
    const side = c.left + c.width - (L + sp.w) >= 52 ? 1 : -1;
    const tx = L, ty = y - sp.h + 2, lit = P.fog ? 1 : 0;
    piece(X, sp, lit + (P.snow ? 2 : 0), tx, ty, 2, "data-tower");
    if (P.fog) {
      const e = document.createElement("div");
      e.style.cssText = `position:absolute;left:0;top:0;width:4px;height:4px;box-shadow:0 0 12px 8px rgba(255,214,90,.5);background:#ffe27a;transform:${at(tx + 44, ty + 138)}`;
      e.dataset.lamp = "";
      X.extra(e, 3);
    }
    const bells = TOWER.arches.map(([ax, ay]) => {
      const e = piece(X, S.bell, 0, tx + (ax + 1) * 2 + 5 - S.bell.w / 2, ty + (ay + 2) * 2, 3, "data-bell");
      e.firstChild.style.transformOrigin = "50% 0";
      e.style.clipPath = "inset(-4px 2px -8px 2px)"; // behind the arch's sides
      return e;
    });
    const two = figure(X, C, "par", "family", { sp: S[`pair_${P.outfit}`], z: 6, noSnow: true, mouths: [[7, 6], [20, 19]] });
    const at1 = side > 0 ? tx + sp.w + 22 : tx - 22;
    C.place(two, at1 + side * 36, y, -side);
    C.pose(two, -1, -side);
    await $(slide(C, two, at1, y, 2000, 0, 1));
    C.pose(two, 4, -side);
    const swing = (e, delay) => run.fx(e.firstChild, [{ transform: "rotate(0deg)" }, { transform: "rotate(32deg)", offset: 0.25 }, { transform: "rotate(-32deg)", offset: 0.75 }, { transform: "rotate(0deg)" }], { duration: 1600, delay, iterations: 7, easing: "ease-in-out" });
    swing(bells[0], 0); swing(bells[1], 800);
    const mark = P.fog ? S.soft : S.sound;
    for (let k = 0; k < 14; k++) {
      const i = k % 2, [ax, ay] = TOWER.arches[i];
      const mx = tx + (i ? (ax + 8) * 2 : (ax - 3) * 2);
      const m = frameEl(mark, 0, 0, 0, { attrs: "data-sound" });
      if (!i) m.firstChild.style.transform = "scaleX(-1)";
      const px0 = mx - mark.w / 2 + 2, py = ty + ay * 2 + 4;
      run.stage.appendChild(m);
      m.dataset.sfTied = "";
      m.style.zIndex = 4;
      run.fx(m, [{ transform: at(px0, py), opacity: 0 }, { transform: at(px0 + (i ? 10 : -10), py - 4), opacity: P.fog ? 0.6 : 1, offset: 0.3 }, { transform: at(px0 + (i ? 22 : -22), py - 10), opacity: 0 }], { duration: 1400, fill: "both" }).finished.then(() => m.remove(), () => m.remove());
      if (k > 1) C.pose(two, k % 2 ? 5 : 6, -side);
      await $(C.wait(800));
    }
    C.pose(two, 4, -side);
    await $(C.wait(500));
    await $(vanish(C, two));
  });
}

// ---- the boat
async function boatScene(X) {
  const { run, S, P } = X, c = cardFor(X, 260, 56, 320, 56);
  if (!c) return walkBy(X);
  return scene(X, c, async (C) => {
    const y = ground(c), W = c.width - 8, L = c.left + 4;
    const sp = P.rain ? S.boatHood : S.boat;
    const wy = y - 14;
    tiles(X, S.water, L, wy + 2, W, 3, "data-water"); // in front of the hull's foot
    tiles(X, S.bank, L, y - S.bank.h + 2, W, 4, "data-bank");
    const who = figure(X, C, "o3", "onlooker", { z: 6 });
    const wx = L + Math.round(W * 0.56);
    pose(X, C, who, FR.stand, 1);
    await stepIn(C, who, wx, y, FR.stand, 1);
    const boat = piece(X, sp, 0, 0, 0, 2, "data-boat", 0);
    const x0 = L - 6, x1 = L + W - sp.w + 6, by = wy - sp.h + 15, secs = 13;
    const n = 40, kf = Array.from({ length: n + 1 }, (_, i) => { const t = (secs * i) / n; return { transform: at(x0 + ((x1 - x0) * i) / n, by), opacity: clamp01(Math.min(t / 1.2, (secs - t) / 1.2)), offset: i / n }; });
    boat.style.transform = kf[0].transform;
    boat.style.opacity = "0";
    run.loop(boat.querySelector("img"), sp.w, 1000, 4);
    const sail = C.move(boat, kf, secs * 1000);
    sail.catch(() => {});
    // as the dragon's head draws level with him, he runs along and cheers
    const level = clamp01((wx - x0 - sp.w + 20) / Math.max(1, x1 - x0)) * secs;
    await $(C.wait(Math.max(800, level * 1000)));
    pose(X, C, who, -1, 1);
    C.cycle(who, 0, 4, 300, 1);
    await $(slide(C, who, Math.min(L + W - 16, wx + 48), y, 900));
    pose(X, C, who, FR.up, 1);
    await $(C.wait(2400));
    pose(X, C, who, FR.stand, 1);
    await $(sail);
    await $(vanish(C, who));
  });
}

// ---- no card fit for it: a parent and a child walk by, looking up
async function walkBy(X) {
  const { run, S, P } = X;
  return scene(X, null, async (C) => {
    const a = figure(X, C, "par", "family", { sp: S[`pair_${P.outfit}`], z: 6, noSnow: true, mouths: [[7, 6], [20, 19]] });
    const y = innerHeight - 2, x0 = -24, x1 = innerWidth + 24, secs = Math.min(30, (x1 - x0) / 34);
    C.place(a, x0, y, 1);
    a.el.style.opacity = "1";
    C.cycle(a, 7, 4, a.cycle || 480, 1);
    const go = slide(C, a, x1, y, secs * 1000);
    go.catch(() => {});
    for (let t = 0; t < secs - 1; t += 0.9) {
      const x = x0 + ((x1 - x0) * t) / secs;
      if (x > 6 && x < innerWidth - 20) rise(run, run.stage, P.fog ? S.soft : S.sound, x + 14, y - a.h - 2, { clear: true, up: 22 });
      await $(C.wait(900));
    }
    await $(go);
  });
}

// ---- one sequence
const SCENE_FN = { bells: bellsScene, fair: fairScene, boats: boatScene, horses: horsesScene };
async function play(run, ctx) {
  const P = lookOf(ctx), S = sprites();
  const D = diaryOf(run, "goDate", {});
  const X = { run, S, P, D };
  if (!(await run.settle(1500))) return;
  const next = nextScene(ctx, D.st), k = morningOf(ctx) ? "am" : "pm";
  diaryMark(D, k, (D.st[k] | 0) + 1);
  await SCENE_FN[next](X);
  await run.sleep(800);
}

defineSeason({
  id: "groningens-ontzet-nl",
  name: "Groningens Ontzet",
  aka: ["Bommen Berend", "Gronings Ontzet"],
  since: "0.3.4",
  version: 2,
  cultures: ["netherlands"],
  region: "Groningen",
  date: DATE.fixedMoved(8, 28, 0, -1),
  parts: { lead: { days: 0 }, after: { days: 0 }, day: { phases: ["morning", "afternoon"] } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a horse led before the judges", select: '[data-sf-actor="horse"]' },
  },
  internals: { GO_PAL, ART, sprites, SCENES, COATS, ROLES, HG, AHEAD, TOWER, RIDE, sceneOf, nextScene, coatOf, lookOf, square },
});
} // end of the show's own code
}
