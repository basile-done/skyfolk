// Skyfolk 0.3.6, show file "vingt-deux-me-fr": built from src/seasons/vingt-deux-me-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "vingt-deux-me-fr";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankCost, blankFirst, breath, cardLeg, castPass, defineSeason, diaryOf, edgeLeg, follow, fr, grid, lazyArt, line, onActor, out, padTo, pen, puff, px, rise, shown, smallHours, spotNeed, steadyGlowHtml, sweat, upperCards, windOf } = K;
{ // the show's own code
// vingt-deux-me-fr: 22 mé, Martinique marks the end of slavery (22 May): a conch at daybreak, rows of drummers, a walk over a hill, song and dance, torches at dusk
//
// A day of memory: people of today only, calm faces, no history drawn, no
// flag, no fire but the small flames in the hands. No umbrellas: in rain the
// figures wear coats with hoods, drawn here. The plain drum held between the
// knees, the clothes, the empty stools and the weather are the show's own.

// ---- art
const VM_PAL = {
  ...PAL,
  K: "#91603e", L: "#ae7a52", M: "#7d5138", h: "#2a1d18", G: "#d4cfc6",
  W: "#f4f1e8", E: "#e9dfc6", B: "#b9d4e8", Y: "#f0dfa0", V: "#cfe3c8", I: "#eccbc4", U: "#3b6fb6",
  T: "#b8ac94", D: "#6f747c", Q: "#5f7f8c", Z: "#5f8a5a", J: "#465a7a",
  x: "#e3c99a", p: "#f2c4bc", q: "#dd8f8a", j: "#fbe4da", f: "#ff9d2e", S: "#e0bd62", C: "#8d6a2e",
  "1": "#5c3526", "2": "#784732", "3": "#4a2a1e", "4": "#a9a49c", t: "#2f7a36", P: "#e7d8b0", m: "#8fa3b8", z: "#c9d3dc",
  "5": "#bb8254", "6": "#d09a66", "7": "#a86c47", "8": "#2b4c92", "9": "#2f6b46",
};
const GW = 40, GH = 36, CX = 20; // one grid for every figure; the feet on the bottom row
const WALK = [[-3, 3], [-1, 1], [3, -3], [1, -1]];
const limb = (g, pts, ch) => {
  for (let i = 1; i < pts.length; i++) {
    line(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], ch);
    line(g, pts[i - 1][0] + 1, pts[i - 1][1], pts[i][0] + 1, pts[i][1], ch);
  }
};
const hand = (g, x, y, skin) => { const [, H] = pen(g); H(x, x + 1, y, skin); H(x, x + 1, y + 1, skin); };
// An open palm held up, fingers apart, the thumb towards the face; its
// finger tips on row y, centred on x. s: the side of the body it is on.
const openHand = (g, skin, x, y, s) => { const [P, H] = pen(g); P(x - 1, y, skin); P(x + 1, y, skin); H(x - 1, x + 1, y + 1, skin); H(x - 1, x + 1, y + 2, skin); H(x - 1, x + 1, y + 3, skin); P(x - 2 * s, y + 2, skin); };
// every face's mouth: a darker tone of its own skin; LIT: the warm light on it
const MOUTH = { K: "1", L: "2", M: "3" };
const LIT = { K: "5", L: "6", M: "7" };
// An arm from the shoulder through the elbow to the hand; short: bare forearm.
const arm = (g, o, s, e, w) => {
  limb(g, [s, e], o.top);
  limb(g, [e, w], o.short ? o.skin : o.top);
  hand(g, w[0], w[1], o.skin);
};
// The conch: cream with pale brown whorls, its point at the left (the
// mouth), the dark opening at the wide end turned to the viewer.
const SHELL = [
  "........PP...",
  ".....PPlPPPP.",
  "...PlPPlPPPPP",
  "PPPPlPPPlpppP",
  "..PPlPPlp33pP",
  "....PPlp333p.",
  "......Pp33pP.",
  "........ppp..",
];
// The plain wooden drum with its light skin: its top row at y, centred on x.
const drum = (g, x, y, half, h) => {
  const [P, H] = pen(g);
  for (let i = 0; i < h; i++) {
    const w = half + (i > 2 && i < h - 2 ? 1 : 0);
    H(x - w, x + w, y + i, i === 0 || i === 3 || i === h - 1 ? "a" : i < 3 ? "x" : "b");
    if (i > 3 && i < h - 1) for (const d of [-2, 2]) P(x + d, y + i, "l");
  }
};
const flame = (g, x, y, lean) => { // its foot at (x, y); lean: blown forward, away from its bearer
  const [P, H] = pen(g);
  H(x - 1, x + 1, y, "f"); H(x - 1 + (lean ? 1 : 0), x + 1 + (lean ? 1 : 0), y - 1, "f"); P(x, y - 1, "y");
  H(x + (lean ? 1 : 0), x + (lean ? 2 : 0), y - 2, "f"); P(lean ? x + 3 : x, y - 3, "f"); P(x, y, "y");
};
const torch = (g, x, y, lean) => { const [, , V] = pen(g); V(x, y - 4, y + 2, "b"); V(x + 1, y - 4, y + 2, "a"); const [, H] = pen(g); H(x - 1, x + 2, y - 5, "k"); H(x - 1, x + 2, y - 4, "a"); flame(g, x, y - 6, lean); };
const lantern = (g, x, y) => { // hanging under the hand at (x, y)
  const [P, H, V] = pen(g);
  P(x, y + 2, "k"); P(x + 1, y + 2, "k"); H(x - 2, x + 3, y + 3, "k");
  for (let i = 4; i < 9; i++) { H(x - 1, x + 2, y + i, "y"); P(x - 2, y + i, "k"); P(x + 3, y + i, "k"); V(x, y + 4, y + 8, "x"); }
  H(x - 2, x + 3, y + 9, "k");
};
const hat = (g, x, hy) => { const [, H] = pen(g); H(x - 2, x + 2, hy - 2, "S"); H(x - 3, x + 3, hy - 1, "S"); H(x - 3, x + 3, hy, "C"); H(x - 6, x + 6, hy + 1, "S"); };
const scarf = (g, x, ty, half) => { const [, H, V] = pen(g); H(x - half + 1, x + half - 1, ty + 2, "r"); V(x + 1, ty + 3, ty + 5, "r"); V(x + 2, ty + 3, ty + 5, "d"); }; // low on the chest, well under the chin
// A head seen from the front. face: "" | "up" (lifted to the light) | "bow" | "side" (eyes to the figure's left) | "sing" | "smile"
// An old man has short white hair on the top of the head only, ears and clean cheeks.
function headFront(g, o, x, hy, face) {
  const [P, H, V] = pen(g), n = o.kid ? 5 : 6, hair = o.hair, oldMan = o.old && !o.woman;
  if (o.hood) for (let i = -1; i <= n + 1; i++) H(x - (i < 0 ? 3 : 4), x + (i < 0 ? 3 : 4), hy + i, o.top);
  if (oldMan && !o.hood) H(x - 2, x + 2, hy - 1, hair);
  const crown = oldMan && !o.hood ? 3 : 2;
  H(x - crown, x + crown, hy, hair); H(x - 3, x + 3, hy + 1, hair);
  for (let i = 2; i <= n; i++) H(x - (i === n ? 2 : 3), x + (i === n ? 2 : 3), hy + i, o.skin);
  if (!oldMan) { V(x - 3, hy + 2, hy + 3, hair); V(x + 3, hy + 2, hy + 3, hair); }
  else if (!o.hood) { V(x - 4, hy + 3, hy + 4, o.skin); V(x + 4, hy + 3, hy + 4, o.skin); }
  if (o.woman && !o.hood) { V(x - 4, hy + 1, hy + 7, hair); V(x + 4, hy + 1, hy + 7, hair); if (!o.hat) H(x - 1, x + 1, hy - 1, hair); }
  const mouth = MOUTH[o.skin];
  if (face === "bow") { if (!oldMan) H(x - 2, x + 2, hy + 2, hair); P(x - 1, hy + 3, "k"); P(x + 1, hy + 3, "k"); H(x - 1, x + 1, hy + 5, mouth); } // the calm face, lower
  else {
    const ey = hy + 3, my = ey + 2, dx = face === "side" ? -1 : face === "smile" ? 1 : 0;
    if (face === "up") { H(x - 2, x + 2, hy + 2, LIT[o.skin]); V(x + 2, hy + 3, hy + 4, LIT[o.skin]); }
    P(x - 1 + dx, ey, "k"); P(x + 1 + dx, ey, "k");
    if (face === "sing") V(x, hy + 4, hy + 5, "k");
    else if (face === "smile") { H(x, x + 1, my, mouth); }
    else H(x - 1 + dx, x + 1 + dx, my, mouth);
  }
  if (o.hat && !o.hood) hat(g, x, hy);
  if (o.snow && oldMan && !o.hood) H(x - 2, x + 2, hy - 1, "n"); // lying on the hair, no higher
  else if (o.snow) { const t = hy - (o.hat ? 2 : o.hood ? 1 : 0); H(x - 1, x + 1, t - 1, "n"); H(x - 3, x + 3, t, "n"); }
}
const dims = (o) => (o.kid ? { hy: 18, ty: 24, hip: 30, half: 3 } : { hy: 12, ty: 19, hip: 27, half: 4 });
const seat = (o) => (o.kid ? { hy: 19, ty: 25, hip: 31, half: 3 } : { hy: 15, ty: 22, hip: 29, half: 4 });
const torsoFront = (g, o, B, to) => {
  const [, H, V] = pen(g);
  for (let y = B.ty; y <= to; y++) H(CX - B.half, CX + B.half, y, o.top);
  if (o.coat) V(CX, B.ty + 2, to, "k");
  if (o.scarf) scarf(g, CX, B.ty, B.half);
};
const shoulders = (g, o, B) => { const [, H] = pen(g); if (o.snow) for (const s of [-1, 1]) { const x = CX + s * (B.half + 1); H(x - 1, x + 1, B.ty, "n"); H(x - (s > 0 ? 1 : 0), x + (s < 0 ? 1 : 0), B.ty - 1, "n"); } };
// ---- a drummer, seated, from the front, the drum between the knees
function seated(o, pose) {
  const g = grid(GW, GH), [P, H, V] = pen(g), B = seat(o), dt = o.kid ? 29 : 27, dh = GH - dt, half = o.kid ? 3 : 4;
  const legs = o.bottom; // the stool shows beside them
  for (const y of [B.hip, B.hip + 1]) H(CX - half - 3, CX + half + 3, y, legs);
  for (const s of [-1, 1]) {
    const x = s < 0 ? CX - half - 3 : CX + half + 2;
    V(x, B.hip + 2, 34, legs); V(x + 1, B.hip + 2, 34, legs); H(x - (s < 0 ? 1 : 0), x + (s < 0 ? 1 : 2), 35, "k");
  }
  torsoFront(g, o, B, B.hip);
  if (pose === "look") H(CX - 1, CX + 1, B.ty - 1, o.skin);
  const bow = pose === "bow", hy = B.hy + (bow ? 2 : pose === "look" ? -1 : 0);
  headFront(g, o, CX, hy, bow ? "bow" : pose === "look" ? "up" : pose === "lup" || pose === "ldown" ? "side" : pose === "smile" ? "smile" : "");
  drum(g, CX, dt, half, dh);
  const up = pose === "up" || pose === "lup";
  for (const s of [-1, 1]) {
    const sh = [CX + s * B.half - (s > 0 ? 1 : 0), B.ty + 1], ex = CX + s * (B.half + 5), elbow = [ex - (s > 0 ? 1 : 0), B.ty + 4];
    if (up) { // lifted to the chest only, palms down to the drum, fingers hanging
      const x = CX + s * 5, y = dt - 4;
      limb(g, [sh, elbow], o.top);
      limb(g, [elbow, [x - (s > 0 ? 1 : 0), y]], o.short ? o.skin : o.top);
      H(x - 1, x + 1, y - 1, "o"); V(x - 2, y, y + 2, "o"); V(x + 2, y, y + 2, "o"); P(x, y + 2, "o"); // set off from the coat
      H(x - 1, x + 1, y, o.skin); H(x - 1, x + 1, y + 1, o.skin); P(x - 1, y + 2, o.skin); P(x + 1, y + 2, o.skin);
    } else if (pose === "knees") arm(g, o, sh, [CX + s * (half + 3), B.ty + 4], [CX + s * (half + 3) - (s > 0 ? 1 : 0), B.hip - 1]);
    else if (s > 0 && (pose === "arm" || pose === "smile")) arm(g, o, sh, [CX + 10, B.ty + 2], [CX + 18, B.ty + 3]);
    else { // at rest: one hand at each side of the skin, well apart
      const x = CX + s * 4;
      limb(g, [sh, elbow], o.top);
      limb(g, [elbow, [x - (s > 0 ? 1 : 0), dt - 2]], o.top);
      line(g, elbow[0], elbow[1] + 1, x - (s > 0 ? 1 : 0), dt - 1, "o");
      H(x - 1, x + 1, dt - 1, o.skin); H(x - 1, x + 1, dt, o.skin); P(x - 1, dt + 1, o.skin); P(x + 1, dt + 1, o.skin);
    }
  }
  shoulders(g, o, B);
  return out(g);
}
// ---- the old man putting down his drum, from the front: held at the waist, then set on the ground
function setting(o, low) {
  const g = grid(GW, GH), [, H, V] = pen(g), d = low ? 6 : 0, B = { ...dims(o), hy: 12 + d, ty: 19 + d, hip: 29 };
  for (const x of [CX - 7, CX + 6]) { if (low) { V(x, B.hip, 34, o.bottom); V(x + 1, B.hip, 34, o.bottom); H(x, x + 1, 35, "k"); } }
  if (low) H(CX - 7, CX + 7, B.hip, o.bottom);
  else for (const x of [CX - 3, CX + 2]) { V(x, B.hip, 34, o.bottom); V(x + 1, B.hip, 34, o.bottom); H(x, x + 1, 35, "k"); }
  torsoFront(g, o, B, B.hip);
  headFront(g, o, CX, B.hy, low ? "bow" : "");
  const dt = low ? 27 : 23;
  drum(g, CX, dt, 4, low ? 9 : 8);
  for (const s of [-1, 1]) {
    const sh = [CX + s * 4 - (s > 0 ? 1 : 0), B.ty + 1], x = CX + s * 5 - (s > 0 ? 0 : 1);
    arm(g, o, sh, [CX + s * 7 - (s > 0 ? 1 : 0), B.ty + (low ? 3 : 4)], [x, low ? dt + 3 : dt + 2]);
  }
  return out(g);
}
// ---- a person standing, from the front
function front(o, pose) {
  const g = grid(GW, GH), [P, H, V] = pen(g), B = dims(o), child = o.child;
  const lifts = pose.startsWith("lift"), look = pose === "look";
  if (child) childFront(g, o.childLooks);
  for (const x of [CX - 3, CX + 2]) { V(x, B.hip, 34, o.bottom); V(x + 1, B.hip, 34, o.bottom); H(x, x + 1, 35, "k"); }
  if (o.skirt || o.woman) for (let y = B.ty + 5; y <= (o.skirt ? 33 : 31); y++) H(CX - Math.min(o.skirt ? 9 : 6, B.half + ((y - B.ty - 4) >> 1)), CX + Math.min(o.skirt ? 9 : 6, B.half + ((y - B.ty - 4) >> 1)), y, o.skirt ? o.skirtc : o.top);
  torsoFront(g, o, B, o.coat || o.hood ? B.hip + 3 : B.hip - 1);
  if (look) H(CX - 1, CX + 1, B.ty - 1, o.skin);
  headFront(g, o, CX, B.hy - (look ? 1 : 0), look ? "up" : pose === "sing" ? "sing" : "");
  if (child) for (const s of [-1, 1]) { const x = CX + s * 5 - (s > 0 ? 0 : 1); V(x, B.hy, B.ty + 3, o.childLooks.bottom); V(x + 1, B.hy, B.ty + 3, o.childLooks.bottom); H(x, x + 1, B.ty + 4, "n"); H(x, x + 1, B.ty + 5, "l"); H(CX + s * 2, CX + s * 5, B.hy - 1, o.childLooks.bottom); }
  const L = [CX - B.half, B.ty + 1], R = [CX + B.half - 1, B.ty + 1], down = (s) => arm(g, o, s < 0 ? L : R, [CX + s * (B.half + 2) - (s > 0 ? 1 : 0), B.ty + 4], [CX + s * (B.half + 2) - (s > 0 ? 1 : 0), B.ty + 8]);
  const stick = () => { if (o.stick) { V(CX - 7, B.ty + 7, 35, "a"); arm(g, o, L, [CX - 7, B.ty + 4], [CX - 8, B.ty + 6]); return true; } return false; };
  if (lifts) { // the elbow bent, the light held at face height
    const x = CX + (child ? 11 : 8), y = B.hy + 4;
    if (pose === "liftL") { arm(g, o, R, [x + 1, B.ty + 3], [x, B.hy + 2]); lantern(g, x, B.hy + 2); hand(g, x, B.hy + 2, o.skin); }
    else { torch(g, x, y, pose === "liftS"); arm(g, o, R, [x + 1, B.ty + 3], [x, y]); }
    if (child) arm(g, o, L, [CX - 8, B.ty + 4], [CX - 6, B.ty]); // on the shin, well above the foot
    else if (!stick()) down(-1);
  } else if (pose === "sing") { down(-1); arm(g, o, R, [CX + 9, B.ty + 2], [CX + 14, B.ty - 1]); }
  else if (pose === "clap0" || pose === "clap1") { // forearms outlined, the hands before the chest
    const shut = pose === "clap1";
    for (const s of [-1, 1]) {
      const e = [CX + s * (shut ? 7 : 8) - (s > 0 ? 1 : 0), B.ty + 5], w = shut ? [s < 0 ? CX - 3 : CX + 1, B.ty + 2] : [CX + s * 7 - (s > 0 ? 1 : 0), B.ty + 1];
      line(g, e[0], e[1] + 2, w[0] + (s < 0 ? 1 : 0), w[1] + 2, "o");
      arm(g, o, s < 0 ? L : R, e, w);
    }
    if (shut) for (const dy of [1, 4]) { P(CX - 1, B.ty + dy, "y"); P(CX, B.ty + dy, "y"); } // the clap, between the hands
  }
  else if (pose === "fan0" || pose === "fan1") {
    down(-1);
    const b = pose === "fan1" ? 1 : 0, fx = CX + 6 + b * 2, fy = B.hy + 3 + b * 2;
    [[2, 5], [1, 6], [0, 7], [0, 7], [1, 6], [2, 5]].forEach(([x0, x1], i) => { H(fx + x0, fx + x1, fy + i - 1, i === 0 ? "C" : "S"); if (i > 1) { P(fx + 2, fy + i - 1, "C"); P(fx + 5, fy + i - 1, "C"); } });
    V(fx + 3, fy + 5, fy + 7, "a");
    arm(g, o, R, [CX + 8, B.ty + 4], [fx + 2, fy + 6]);
  } else { if (!stick()) down(-1); down(1); }
  if (!o.child) shoulders(g, o, B);
  return out(g);
}
// The small child on the shoulders: seen from the front, above the father's head.
function childFront(g, c) {
  const [, H] = pen(g);
  for (let y = 6; y <= 12; y++) H(CX - 3, CX + 3, y, c.top);
  headFront(g, { ...c, kid: true, hat: c.hat }, CX, 1, "");
  H(CX - 5, CX - 4, 9, c.skin); H(CX + 4, CX + 5, 9, c.skin); H(CX - 4, CX - 3, 8, c.top); H(CX + 3, CX + 4, 8, c.top);
}
// ---- a person from the side, facing right
// pose: walk0..3, stand, k0..k2 (the shell), carry0..3 (the drum on the shoulder), bow1, bow2, rest (stopped for breath)
// hold: "" | "torch" | "lant" | "shelter" | "arm" (on a partner's arm) | "offer" (giving it)
function side(o, pose, hold = "") {
  const g = grid(GW, GH), [P, H, V] = pen(g), B = dims(o), m = /^(walk|carry)(\d)$/.exec(pose), step = m ? WALK[+m[2]] : [0, 0];
  const lean = pose === "bow1" ? 3 : pose === "bow2" ? 6 : pose === "rest" ? 4 : 0, drop = pose === "bow1" ? 1 : pose === "bow2" ? 3 : pose === "rest" ? 2 : 0;
  const sx = CX + lean, sy = B.ty + 1 + drop, hx = CX + lean + (lean ? 2 : 0), hy = B.hy + drop + (pose === "bow2" ? 2 : lean ? 1 : 0);
  const far = o.stick ? CX - 8 : 0;
  if (o.stick) { V(far, B.ty + 8 + (pose === "rest" ? 1 : 0), 35, "a"); arm(g, o, [sx - 2, sy], [CX - 5, B.ty + 6], [far, B.ty + 8]); }
  if (o.child) { // the child sits high, on the father's neck
    const c = o.childLooks;
    for (let y = 7; y <= B.hy + 1; y++) H(CX - 4, CX + 1, y, c.top);
    headFront(g, { ...c, kid: true }, CX - 1, 1, "");
  }
  if (pose.startsWith("carry")) drum(g, CX - 8, B.ty - 5, 4, 10);
  step.forEach((d, i) => { const k = i ? 1 : -1; limb(g, [[CX + k - 1, B.hip], [CX + k - 1 + d, 34]], o.bottom); H(CX + k - 1 + d, CX + k + 1 + d, 35, "k"); });
  if (o.skirt) for (let y = lean ? B.hip - 1 : B.ty + 4; y <= 33; y++) { const w = Math.min(lean ? 7 : 10, 3 + ((y - B.ty - 3) >> 1)); H(CX - w, CX + w, y, o.skirtc); }
  else if (o.woman) for (let y = B.ty + 4; y <= 31; y++) { const w = Math.min(5, 3 + ((y - B.ty - 4) >> 2)); H(CX - w, CX + w, y, o.top); }
  // the trunk, from the hip to the shoulder
  const bottom = o.coat || o.hood ? B.hip + 3 : B.hip, top = B.ty + drop;
  for (let y = top; y <= bottom; y++) {
    const d = y >= B.hip ? 0 : Math.round((lean * (B.hip - y)) / Math.max(1, B.hip - top));
    H(CX - 3 + d, CX + 3 + d, y, o.top);
  }
  if (o.scarf) scarf(g, sx, top, 4);
  // the head
  const n = o.kid ? 5 : 6;
  const oldMan = o.old && !o.woman;
  if (o.hood) for (let i = -1; i <= n + 1; i++) H(hx - 4, hx + (i < 1 ? 3 : 0), hy + i, o.top);
  if (oldMan && !o.hood) H(hx - 2, hx + 2, hy - 1, o.hair);
  H(hx - (oldMan && !o.hood ? 3 : 2), hx + (oldMan && !o.hood ? 3 : 2), hy, o.hair); H(hx - 3, hx + 3, hy + 1, o.hair);
  for (let i = 2; i <= n; i++) { H(hx - 3, hx - 2, hy + i, o.hood ? o.top : oldMan ? o.skin : o.hair); H(hx - 1, hx + 3 - (i === n ? 1 : 0), hy + i, o.skin); }
  if (oldMan && !o.hood) V(hx - 1, hy + 3, hy + 4, LIT[o.skin]); // the ear
  if (o.woman && !o.hood) { H(hx - 5, hx - 4, hy + 2, o.hair); H(hx - 5, hx - 4, hy + 3, o.hair); V(hx - 3, hy + 6, hy + 7, o.hair); }
  P(hx + 2, hy + (pose.startsWith("bow") ? 4 : 3), "k");
  H(hx + 1, hx + (o.kid ? 1 : 2), hy + 5, MOUTH[o.skin]); // behind the front of the face
  P(hx + 4, hy + 4, o.skin); // the nose
  if (o.hat && !o.hood) hat(g, hx, hy);
  if (o.snow) H(hx - 2, hx + 2, hy - (o.hat ? 2 : o.hood || oldMan ? 1 : 0), "n");
  if (o.child) { // his leg hangs down along his father's side
    const c = o.childLooks;
    limb(g, [[CX - 3, B.hy - 1], [CX - 2, B.ty - 1], [CX - 2, B.ty + 3]], c.bottom); H(CX - 2, CX - 1, B.ty + 4, "n"); H(CX - 2, CX - 1, B.ty + 5, "l");
    for (const x of [CX - 3, CX]) V(x, B.ty + 1, B.ty + 5, "o");
    H(CX - 2, CX - 1, B.ty + 6, "o"); // a leg and a foot, set off from the shirt
  }
  // the near arm
  const sh = [sx, sy];
  if (pose.startsWith("k")) {
    const at = pose === "k0" ? [CX + 3, B.ty + 4] : pose === "k1" ? [CX + 3, B.ty] : [hx + 4, hy + 2]; // k2: the point at her mouth
    stamp2(g, SHELL, at[0], at[1]);
    arm(g, o, sh, [CX + 2, at[1] + 8], [at[0] + 6, at[1] + 6]);
    arm(g, o, [sx - 1, sy], [CX + 1, at[1] + 6], [at[0] + 1, at[1] + 4]);
  } else if (pose.startsWith("carry")) { // the arm comes up round the drum, the hand laid over its top
    line(g, CX - 6, B.ty + 7, CX - 12, B.ty - 3, "o");
    arm(g, o, sh, [CX - 5, B.ty + 5], [CX - 11, B.ty - 5]);
    H(CX - 11, CX - 8, B.ty - 6, o.skin); H(CX - 11, CX - 8, B.ty - 5, o.skin); H(CX - 11, CX - 8, B.ty - 4, "o");
  } else if (pose === "bow1" || pose === "bow2") arm(g, o, sh, [sx - 4, sy + 4], [sx - 6, sy + 7]);
  else if (pose === "rest") arm(g, o, sh, [sx - 2, sy + 6], [sx + 2, sy + 2]);
  else if (hold === "torch" || hold === "shelter") {
    // in wind the torch is carried low in front, the flame blowing on ahead,
    // and further out from the child on a father's shoulders
    const x = CX + (hold === "shelter" && o.child ? 10 : 8), y = B.ty + (hold !== "shelter" ? 2 : o.kid ? 8 : 10);
    torch(g, x, y, hold === "shelter");
    arm(g, o, sh, [CX + 2, B.ty + 6], [x - 1, y]);
    if (hold === "shelter" && !o.child) { arm(g, o, [sx + 1, sy + 1], [CX + 2, y - 3], [CX + 4, y - 6]); if (o.kid) hand(g, CX + 4, y - 8, o.skin); else openHand(g, o.skin, CX + 5, y - 9, 1); } // on the side the wind comes from
  } else if (hold === "lant") { const x = CX + 8, y = o.kid ? B.ty - 1 : B.ty + 3; arm(g, o, sh, [CX + 2, B.ty + 6], [x, y]); lantern(g, x, y); } // a child holds it higher, off the ground
  else if (hold === "arm") arm(g, o, sh, [CX + 4, B.ty + 6], [CX + 11, B.ty + 5]);
  else if (hold === "offer") arm(g, o, [sx - 1, sy], [CX - 6, B.ty + 5], [CX, B.ty + 6]);
  else if (o.child) arm(g, o, sh, [sx + 2, sy + 4], [CX - 2, B.ty]); // holding the child's shin
  else arm(g, o, sh, [sx + (step[0] >> 1), sy + 4], [sx + step[0], sy + 8]);
  if (o.snow && !o.child) { const [, H] = pen(g); H(sx - 5, sx - 1, top, "n"); H(sx - 4, sx - 2, top - 1, "n"); }
  return out(g);
}
function stamp2(g, rows, x, y) { rows.forEach((r, i) => [...r].forEach((c, k) => { if (c !== ".") px(g, x + k, y + i, c); })); }

// ---- the people
const who = (skin, hair, top, bottom, more) => ({ skin, hair, top, bottom, ...more });
const PEOPLE = {
  old: who("M", "G", "W", "T", { old: true }),
  d1: who("K", "h", "E", "V", { woman: true }),
  d2: who("L", "h", "W", "I", { woman: true }),
  d3: who("M", "h", "B", "D", {}),
  boy: who("L", "h", "Y", "T", { kid: true }),
  conch: who("K", "G", "U", "U", { woman: true, old: true }),
  w0: who("L", "G", "I", "I", { woman: true, old: true, stick: true }),
  w1: who("M", "h", "V", "D", {}),
  w2: who("K", "h", "E", "D", { child: true, childLooks: who("K", "h", "Y", "B", {}) }),
  w3: who("L", "h", "Y", "Y", { woman: true }),
  w4: who("M", "h", "B", "B", { kid: true, woman: true }),
  w5: who("K", "h", "W", "T", {}),
  singer: who("L", "h", "I", "I", { woman: true }),
  c0: who("M", "h", "V", "V", { woman: true }),
  c1: who("K", "h", "W", "D", {}),
  c2: who("L", "h", "B", "B", { woman: true }),
  she: who("K", "h", "W", "W", { woman: true, skirt: true, skirtc: "Y" }),
  he: who("M", "h", "E", "T", {}),
};
// The weather's dress: R rain coats with hoods, C coats and scarves, H short sleeves, T a straw hat, N snow.
const DRESS = ["", "R", "C", "RC", "N", "CN", "H", "HT", "RH"];
// no coat near a skin tone: a bare brown coat would read as a bare chest
const RAINCOAT = ["y", "Q", "Z"], COAT = ["9", "J", "Z"];
function dressed(name, v) {
  const n = Object.keys(PEOPLE).indexOf(name), o = { ...PEOPLE[name] };
  if (v.includes("C")) Object.assign(o, { top: name === "conch" ? "U" : name === "d3" ? "8" : COAT[n % 3], coat: true, scarf: true });
  if (v.includes("R")) Object.assign(o, { top: RAINCOAT[n % 3], coat: false, hood: true });
  if (v.includes("H")) o.short = true;
  if (v.includes("T")) o.hat = true;
  if (v.includes("N")) o.snow = true;
  if (o.childLooks) o.childLooks = { ...o.childLooks, hood: o.hood, top: o.hood ? "y" : o.coat ? "J" : o.childLooks.top, hat: o.hat, snow: o.snow };
  return o;
}
// The poses of each kind of figure: name → a frame's painter.
const WALKS = (hold, tag) => Object.fromEntries([0, 1, 2, 3].map((i) => [`${tag}${i}`, (o) => side(o, `walk${i}`, hold)]).concat([[`${tag}s`, (o) => side(o, "stand", hold)]]));
const SEATED = ["down", "up", "ldown", "lup", "look", "bow"];
const drummer = Object.fromEntries(SEATED.map((p) => [p, (o) => seated(o, p)]));
const KINDS = {
  old: {
    ...drummer, arm: (o) => seated(o, "arm"), smile: (o) => seated(o, "smile"), knees: (o) => seated(o, "knees"),
    hold: (o) => setting(o, false), low: (o) => setting(o, true),
    ...Object.fromEntries([0, 1, 2, 3].map((i) => [`c${i}`, (o) => side(o, `carry${i}`)])),
  },
  drummer,
  conch: { k0: (o) => side(o, "k0"), k1: (o) => side(o, "k1"), k2: (o) => side(o, "k2") },
  walker: {
    ...WALKS("", "w"), ...WALKS("torch", "t"), ...WALKS("lant", "n"), ...WALKS("shelter", "h"),
    look: (o) => front(o, "look"), lift: (o) => front(o, "lift"), liftL: (o) => front(o, "liftL"), liftS: (o) => front(o, "liftS"),
  },
  oldw: { rest: (o) => side(o, "rest"), ...WALKS("arm", "a") },
  young: { ...WALKS("offer", "o") },
  singer: { stand: (o) => front(o, "stand"), sing: (o) => front(o, "sing"), clap0: (o) => front(o, "clap0"), clap1: (o) => front(o, "clap1"), fan0: (o) => front(o, "fan0"), fan1: (o) => front(o, "fan1") },
  dancer: { ...WALKS("", "w"), bow1: (o) => side(o, "bow1"), bow2: (o) => side(o, "bow2") },
};
const kindsOf = (n) => (n === "old" ? ["old"] : /^d\d|boy/.test(n) ? ["drummer"] : n === "conch" ? ["conch"] : n === "w0" ? ["walker", "oldw"] : n === "w1" ? ["walker", "young"] : n[0] === "w" ? ["walker"] : n === "she" || n === "he" ? ["dancer"] : ["singer"]);
const posesOf = (n) => Object.assign({}, ...kindsOf(n).map((k) => KINDS[k]));
const IX = Object.fromEntries(Object.keys(PEOPLE).map((n) => [n, Object.fromEntries(Object.keys(posesOf(n)).map((p, i) => [p, i]))]));

// ---- things
// wider than the sitter, so that its ends and both legs show beside him
const stool = (snow, kid) => {
  const g = grid(21, 7), [, H, V] = pen(g), x0 = kid ? 1 : 0, x1 = 20 - x0;
  H(x0, x1, 0, snow ? "n" : "l"); H(x0, x1, 1, snow ? "n" : "l"); H(x0, x1, 2, "a");
  for (const x of [x0, x1 - 1]) { V(x, 3, 6, "b"); V(x + 1, 3, 6, "a"); }
  return out(g);
};
const HILL_H = 12; // drawn at scale 3: 36 px
const rise2 = (t) => Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, t))), 1.5); // the road over the hill, 0..1
const hill = (w, snow) => {
  const g = grid(w, HILL_H + 1), [P, H] = pen(g);
  for (let x = 0; x < w; x++) {
    const top = HILL_H - Math.round(HILL_H * rise2((x + 0.5) / w));
    for (let y = top; y <= HILL_H; y++) P(x, y, y < top + 2 ? (snow && y === top ? "n" : "P") : y === top + 2 ? "t" : snow && (x * 3 + y * 5) % 17 === 0 ? "n" : (x + y * 3) % 13 === 0 ? "t" : "e");
  }
  return out(g);
};
const fog = (() => {
  const w = 76, h = 16, g = grid(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const d = Math.min(...[[14, 10, 13, 6], [30, 7, 16, 7], [48, 8, 17, 8], [62, 10, 13, 6]].map(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2));
    if (d < 0.7 || (d < 1 && (x + y) % 2)) px(g, x, y, "z");
  }
  return out(g);
})();
const art = (frames, o) => ({ frames, pal: VM_PAL, ...o });
const ART = {
  stool: art([stool(false), stool(true), stool(false, true), stool(true, true)]),
  hill: art([hill(113, false), hill(113, true)], { scale: 3 }),
  hillNarrow: art([hill(82, false), hill(82, true)], { scale: 3 }),
  hillTiny: art([hill(64, false), hill(64, true)], { scale: 3 }),
  fog: art([fog], { ring: false }),
  // sound going out from the shell (to the left): three sizes
  wave: art([["..y", ".y.", "y..", "y..", "y..", ".y.", "..y"], ["...y", "..y.", ".y..", "y...", "y...", "y...", ".y..", "..y.", "...y"]].map((r) => padTo([...r, ...blank(4, 9 - r.length)], 4))),
  note: art([["..yy.", "..y.y", "..y..", "..y..", "yyy..", "yyy.."]]),
  star: art([["..y..", "..n..", "ynnny", "..n..", "..y.."], [".....", "..y..", ".yny.", "..y..", "....."]]),
  puff: art([[".mmm..", "mnnnm.", "mnnnnm", "mnnnm.", ".mmm.."]], { ring: false }),
};
for (const n of Object.keys(PEOPLE)) for (const v of DRESS) {
  let made = null;
  Object.defineProperty(ART, `${n}${v}`, { enumerable: true, get: () => made || (made = art(Object.values(posesOf(n)).map((f) => f(dressed(n, v))))) });
}
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
//   scene: wait (the small hours), conch (dawn), dance (the afternoon), torches
//   (dusk and night). The morning has two in turn: the opener (drums), then
//   the scene (march), and so on.
function plan(ctx) {
  const f = ctx.family, t = ctx.temperature, small = smallHours(ctx), phase = ctx.phase;
  const scene = small ? "wait" : phase === "dawn" ? "conch" : phase === "morning" ? "march" : phase === "dusk" || phase === "night" ? "torches" : "dance";
  const rain = f === "rain" || f === "storm", cold = ctx.band === "freezing", snow = f === "snow";
  const hot = Number.isFinite(t) ? t >= 25 : ctx.band === "hot";
  const byDay = phase === "morning" || phase === "afternoon" || phase === "dawn";
  const wind = windOf(ctx) >= 2 && !rain;
  const flame = f === "storm" && (phase === "dusk" || phase === "night") ? "lant" : wind ? "shelter" : "torch";
  const plain = (rain ? "R" : "") + (cold ? "C" : "") + (snow ? "N" : "");
  const dress = plain + (hot && !cold && !snow ? "H" : "");
  return {
    scene, opener: scene === "march" ? "drums" : null, rain, cold, snow, hot, wind, flame, fog: f === "fog", dress,
    walkerDress: hot && !rain && !cold && !snow && byDay ? "HT" : dress,
  };
}
// The hill that fits a card w px wide (pure): it never hangs past the card.
const hillFor = (w) => (w >= 348 ? "hill" : w >= 260 ? "hillNarrow" : "hillTiny");
// No card for a row: the walkers along the bottom, with torches from dusk.
const lit = (ctx) => smallHours(ctx) || ctx.phase === "dusk" || ctx.phase === "night";
// The places on a card w px wide (pure), px from its left edge.
function stageOn(w) {
  if (w < 200) return null;
  const narrow = w < 260, mid = Math.round(w / 2);
  const gap = narrow ? 56 : Math.min(58, Math.floor((w - 52) / 4));
  const keys = narrow ? ["d1", "old", "boy"] : ["d1", "d3", "d2", "old", "boy"];
  // the boy sits close by the old man, within reach of his arm
  const xs = keys.map((k, i) => i * gap - (k === "boy" ? gap - 46 : 0));
  const shift = Math.round(mid - (xs[0] + xs[xs.length - 1]) / 2);
  const row = Object.fromEntries(keys.map((k, i) => [k, xs[i] + shift]));
  const g = Math.min(340, w - 8), x0 = Math.round((w - g) / 2), at = (f) => Math.round(x0 + g * f);
  const dance = narrow
    ? { singer: 60, chorus: [22], she: [at(0.52), at(0.57)], drum: w - 30 }
    : { singer: at(0.32), chorus: [at(0.035), at(0.125), at(0.215)], she: [at(0.43), at(0.6)], he: [at(0.74), at(0.72)], drum: at(0.915) };
  const walkers = narrow ? [["w2", 0], ["w1", 48], ["w0", 82]] : [["w2", 0], ["w3", 34], ["w5", 80], ["w4", 114], ["w1", 160], ["w0", 194]];
  return { narrow, keys, row, dance, walkers };
}

// ---- the figures
// the drummers' name, written out for the self-test's conformance check
const DRUMMER = { name: "drummer" };
// In the wind a figure leans with it, away from the sky's side; one that turns
// to the front stands upright, so that its eyes stay level.
const FRONT = /^(look|lift|sing|stand|clap|fan)/;
const hold = (a, pose, d = a.d) => {
  if (a.leans) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = FRONT.test(pose) ? "" : "rotate(7deg)"; }
  return a.C.pose(a, IX[a.key][pose], d);
};
const walking = (a, tag, d) => a.C.cycle(a, IX[a.key][`${tag}0`], 4, 560, d);
const fadeTo = (C, a, from, to, ms = 500) => C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// A figure's mouth, from its box's left (facing right) and top.
function breathe(X, a) {
  let next = performance.now() + 300 + Math.random() * 900;
  follow(X.run, a.el, (at) => {
    if (performance.now() < next || !at || !shown(a.el)) return;
    next = performance.now() + 1500 + Math.random() * 500;
    const kid = PEOPLE[a.key].kid, seatedOne = a.seated, hy = seatedOne ? (kid ? 19 : 15) : kid ? 18 : 12;
    const side_ = !seatedOne && !a.frontal;
    const { x, y } = onActor(at, [side_ ? 56 : 42, (hy + 6) * 2 + 4]);
    rise(X.run, X.run.stage, X.S.puff, x + (side_ ? a.d * 6 : 8), y + 5, { dx: a.d * 8, up: 6, ms: 1300 });
  }, 150);
}
function figure(X, key, name, x, y, pose, d = 1, o = {}) {
  const { C, S, P, run, look } = X, sp = S[`${key}${o.dress != null ? o.dress : P.dress}`];
  const a = C.actor(sp, name, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, sweat: false }) });
  a.key = key; a.C = C; a.seated = !!o.seated; a.speed = o.speed || 28;
  a.el.dataset.who = key;
  a.leans = P.wind && !a.seated;
  hold(a, pose, d);
  C.place(a, x, y, d);
  a.el.style.opacity = "0";
  if (P.cold) breathe(X, a);
  return a;
}
const show = (C, list, ms = 600) => Promise.all(list.map((a) => fadeTo(C, a, 0, 1, ms)));
const hide = (C, list, ms = 600) => Promise.all(list.map((a) => fadeTo(C, a, 1, 0, ms)));
function stoolAt(X, x, y, key) {
  const { C, S, P } = X, a = C.actor(S.stool, "stool");
  C.pose(a, (P.snow ? 1 : 0) + (PEOPLE[key].kid ? 2 : 0), 1);
  C.place(a, x, y, 1);
  a.el.style.opacity = "0";
  return a;
}
function thing(X, sp, name, x, y, op = 1, d = 1) {
  const a = X.C.actor(sp, name);
  X.C.pose(a, 0, d);
  X.C.place(a, x, y, d);
  a.el.style.opacity = String(op);
  return a;
}
// The row on its stools: → the drummers by key (the boy made before the old man, whose hand lies on him).
function row(X, keys, at, y) {
  const stools = keys.map((k) => stoolAt(X, at[k], y, k));
  const M = {};
  [...keys].sort((a, b) => (a === "old") - (b === "old")).forEach((k) => { M[k] = figure(X, k, DRUMMER.name, at[k], y, "down", 1, { seated: true }); });
  return { M, list: keys.map((k) => M[k]), stools };
}
const beat = async (X, list, ms = 900) => {
  list.forEach((a) => hold(a, a.key === "boy" ? "lup" : "up"));
  await $(X.C.wait(ms / 2));
  list.forEach((a) => hold(a, a.key === "boy" ? "ldown" : "down"));
  await $(X.C.wait(ms / 2));
};

async function drums(X, G) {
  const { C } = X, { M, list, stools } = row(X, G.keys, G.x, G.y);
  await $(show(C, [...stools, ...list]));
  await $(C.wait(700));
  for (let i = 0; i < 3; i++) await beat(X, [M.old], 1600);
  const order = G.keys.filter((k) => k !== "old"), on = [M.old];
  for (const k of order) { // one after the other, the boy last
    on.push(M[k]);
    if (k === "boy") hold(M.boy, "ldown");
    for (let i = 0; i < (k === "boy" ? 2 : 1); i++) await beat(X, on, 1300);
  }
  for (let i = 0; i < 9; i++) await beat(X, list, 1000);
  list.forEach((a) => hold(a, "down"));
  await $(C.wait(1400));
  hold(M.old, "smile");
  hold(M.boy, "ldown");
  await $(C.wait(4200));
  hold(M.old, "down");
  await $(C.wait(600));
  await $(hide(C, [...stools, ...list]));
  return true;
}
// Sound marks from (x, y), going out towards d, small or full.
function sound(X, x, y, d, small) {
  const { C, S, run } = X, a = thing(X, S.wave, "wave", x, y, 0, -d);
  if (small) a.el.sq.style.transform = "scale(0.8)";
  else C.pose(a, 1, -d);
  C.move(a.el, [{ ...C.at(a, x, y), opacity: 1 }, { ...C.at(a, x + d * (small ? 24 : 60), y - 6), opacity: 0 }], 1300).then(() => a.el.remove());
  run.later(1700, () => a.el.remove());
}
async function conch(X, G) {
  const { C } = X, keys = G.keys.slice(), n = keys.length;
  // the row moves over to leave her the end of the card
  const room = G.card.width - G.x[keys[n - 1]] + G.card.l;
  const over = Math.min(0, room - 74), at = Object.fromEntries(keys.map((k) => [k, Math.max(G.card.l + 22, G.x[k] + over)]));
  if (over && at[keys[0]] === G.card.l + 22) keys.forEach((k, i) => { at[k] = G.card.l + 22 + i * Math.min(52, (G.card.width - 100) / (n - 1)) - (k === "boy" ? 6 : 0); });
  const { M, list, stools } = row(X, keys, at, G.y);
  hold(M.old, "bow");
  const wx = Math.min(G.card.r - 24, at[keys[n - 1]] + 56);
  const her = figure(X, "conch", "blower", wx, G.y, "k0", -1);
  await $(show(C, [...stools, ...list, her]));
  await $(C.wait(1200));
  hold(her, "k1");
  await $(C.wait(800));
  hold(her, "k2");
  await $(C.wait(500));
  const mouth = G.y - 40;
  for (let i = 0; i < 11; i++) {
    sound(X, wx - 34, mouth, -1);
    if (i === 3) hold(M.old, "look");
    await $(C.wait(480));
  }
  await $(C.wait(800));
  hold(her, "k1");
  await $(C.wait(600));
  hold(her, "k0");
  await $(C.wait(900));
  // a second shell answers from far off, on the other side
  for (let i = 0; i < 6; i++) { sound(X, G.card.l + 16, mouth - 20, 1, true); await $(C.wait(600)); }
  await $(C.wait(1800));
  await $(hide(C, [...stools, ...list, her]));
  return true;
}
async function dance(X, G) {
  const { C, S, run, P } = X, D = G.dance, x = (v) => G.card.l + v, y = G.y;
  const seatStool = stoolAt(X, x(D.drum), y, "old");
  const old = figure(X, "old", DRUMMER.name, x(D.drum), y, "down", 1, { seated: true });
  const singer = figure(X, "singer", "singer", x(D.singer), y, "stand");
  const chorus = D.chorus.map((v, i) => figure(X, `c${i}`, "chorus", x(v), y, "stand"));
  [singer, ...chorus].forEach((a) => { a.frontal = true; });
  const fans = P.hot ? chorus.slice(0, 1) : [];
  fans.forEach((a) => hold(a, "fan0", -1)); // on her outer side, clear of the others
  await $(show(C, [seatStool, old, singer, ...chorus]));
  let beating = true, n = 0;
  const tick = () => {
    if (!beating || C.halted || run.dead) return;
    hold(old, n++ % 2 ? "down" : "up");
    fans.forEach((a) => hold(a, n % 2 ? "fan1" : "fan0"));
    run.later(550, tick);
  };
  tick();
  const call = async () => {
    hold(singer, "sing");
    for (let i = 0; i < 3; i++) {
      const { x: nx, y: ny } = onActor(singer, [68, 30]);
      rise(run, run.stage, S.note, nx, ny, { dx: 10, up: 24, ms: 1500 });
      await $(C.wait(650));
    }
    hold(singer, "stand");
    for (let i = 0; i < 4; i++) {
      chorus.filter((a) => !fans.includes(a)).forEach((a) => hold(a, "clap1"));
      await $(C.wait(300));
      chorus.filter((a) => !fans.includes(a)).forEach((a) => hold(a, "clap0"));
      await $(C.wait(300));
    }
    chorus.filter((a) => !fans.includes(a)).forEach((a) => hold(a, "stand"));
    return true;
  };
  await $(call());
  // the dancers come, one from each side, and turn round each other
  const [sx, mx] = G.narrow ? [x(D.she[0]), 0] : [x(D.she[0]), x(D.he[0])];
  const inX = [sx, mx || 0], she = figure(X, "she", "dancer", inX[0], y, "ws", 1);
  const two = [she];
  if (!G.narrow) two.push(figure(X, "he", "dancer", inX[1], y, "ws", -1));
  await $(show(C, two));
  const step = async (a, to, ms) => { // feet on the card all the way
    const from = a.x, d = Math.sign(to - from) || a.d;
    walking(a, "w", d);
    await $(C.move(a.el, [C.at(a, from, y), C.at(a, to, y)], ms || (Math.abs(to - from) / 30) * 1000));
    C.place(a, to, y, d);
    hold(a, "ws", d);
    return true;
  };
  const singing = call();
  singing.catch(() => {});
  if (two.length === 2) {
    const c = Math.round((sx + mx) / 2), l = c - 17, r = c + 17, m = two[1];
    await Promise.all([step(she, l), step(m, r)]);
    for (const [a, b] of [[r, l], [l, r]]) { m.el.parentNode.appendChild(a === r ? m.el : she.el); await Promise.all([step(she, a, 1500), step(m, b, 1500)]); }
    await Promise.all([step(she, x(D.she[1]) - 8), step(m, x(D.he[1]))]);
  } else {
    await $(step(she, sx + 26));
    for (const to of [sx - 8, x(D.she[1])]) await $(step(she, to, 1500));
  }
  two.forEach((a) => hold(a, "ws", 1));
  await $(singing);
  await $(C.wait(700));
  two.forEach((a) => hold(a, "bow1"));
  await $(C.wait(500));
  two.forEach((a) => hold(a, "bow2"));
  beating = false;
  await $(C.wait(700));
  hold(old, "bow");
  await $(C.wait(3000));
  two.forEach((a) => hold(a, "bow1"));
  hold(old, "down");
  await $(C.wait(500));
  two.forEach((a) => hold(a, "ws"));
  await $(C.wait(1200));
  await $(hide(C, [seatStool, old, singer, ...chorus, ...two]));
  return true;
}
// A walker goes from where it is to x1, its feet on the road (yAt).
async function go(X, a, x1, v, tag, yAt) {
  const { C } = X, x0 = a.x, n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / 6));
  if (Math.abs(x1 - x0) < 1) return true;
  walking(a, tag, 1);
  const kf = Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return C.at(a, x, yAt(x)); });
  await $(C.move(a.el, kf, (Math.abs(x1 - x0) / v) * 1000));
  C.place(a, x1, yAt(x1), 1);
  hold(a, `${tag}s`, 1);
  return true;
}
const goneOff = async (X, a, end, v, tag, yAt) => { await $(go(X, a, end, v, tag, yAt)); await $(fadeTo(X.C, a, 1, 0, 450)); return true; };
async function march(X, G) {
  const { C, S, P } = X, c = G.card, y = G.y, mid = c.l + c.width / 2;
  const sp = S[hillFor(c.width)], hw = sp.w - 6;
  const yAt = (x) => y - Math.round(HILL_H * 3 * rise2((x - (mid - hw / 2)) / hw));
  const hillA = thing(X, sp, "hill", mid, y, 0);
  C.pose(hillA, P.snow ? 1 : 0, 1);
  await $(fadeTo(C, hillA, 0, 1, 700));
  const bank = P.fog ? thing(X, S.fog, "fog", mid, y - HILL_H * 3 + 10, 0.95) : null;
  const list = G.walkers, span = list[list.length - 1][1], start = c.l + 16, end = c.r - 16;
  const v = Math.max(30, (end - start) / 26), lead = Math.min(end - 30, Math.round(mid + span / 2));
  const W = list.map(([key, off]) => ({ key, off, a: figure(X, key, "walker", start, yAt(start), "ws", 1, { dress: P.walkerDress }) }));
  const old = W.find((w) => w.key === "w0"), young = W.find((w) => w.key === "w1");
  const stopAt = Math.max(start + 8, mid - hw * 0.34);
  const come = async (w) => {
    await $(C.wait((w.off / v) * 1000));
    await $(fadeTo(C, w.a, 0, 1));
    if (w === old || w === young) {
      await $(go(X, w.a, stopAt + (w === young ? old.off - young.off : 0), v, "w", yAt));
      return true;
    }
    return go(X, w.a, lead - w.off, v, "w", yAt);
  };
  const front_ = W.filter((w) => w !== old && w !== young).map(come);
  const pair = (async () => {
    await Promise.all([come(old), come(young)]);
    // she stops for breath; he waits, gives her his arm, and they go on together
    hold(old.a, "rest");
    await $(C.wait(2200));
    hold(young.a, "os");
    await $(C.wait(900));
    hold(old.a, "as");
    await $(C.wait(1000));
    await Promise.all([go(X, young.a, lead - young.off, v, "o", yAt), go(X, old.a, lead - old.off, v, "a", yAt)]);
    return true;
  })();
  await Promise.all([...front_, pair]);
  await $(C.wait(300));
  // the light they turn their faces to: soft and warm, high over the top of the road
  hillA.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(170, sp.w / 2, -88, { opacity: 0, attrs: "data-light", bg: "radial-gradient(circle,rgba(255,226,150,.85),rgba(255,226,150,.35) 45%,rgba(255,226,150,0) 70%)" }));
  const light = hillA.el.fl.querySelector("[data-light]");
  C.move(light, [{ opacity: 0 }, { opacity: 1 }], 900);
  W.forEach((w) => hold(w.a, "look"));
  await $(C.wait(2800));
  C.move(light, [{ opacity: 1 }, { opacity: 0 }], 900);
  W.forEach((w) => hold(w.a, w === old ? "as" : w === young ? "os" : "ws", 1));
  await $(C.wait(300));
  await Promise.all(W.map((w) => goneOff(X, w.a, end, v, w === old ? "a" : w === young ? "o" : "w", yAt)));
  await $(fadeTo(C, hillA, 1, 0, 700));
  if (bank) bank.el.remove();
  return true;
}
// A small steady light round the flame or the lantern's glass: wide and soft in fog.
function glowOn(X, a, up) {
  const { P, lamp } = X, kid = PEOPLE[a.key].kid, hy = kid ? 18 : 12, ty = kid ? 24 : 19;
  const wide = lamp === "shelter" && PEOPLE[a.key].child ? 2 : 0;
  const x = up ? (CX + (PEOPLE[a.key].child ? 11 : 8) + 1) * 2 : (CX + 9 + wide) * 2 + 2;
  const fy = lamp === "lant" ? (up ? hy + 8 : kid ? ty + 5 : ty + 9) : up ? hy - 4 : lamp === "shelter" ? ty + (kid ? 1 : 3) : ty - 5;
  a.el.fl.querySelectorAll("[data-glow]").forEach((e) => e.remove());
  a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.fog ? 52 : 26, x, (fy + 1) * 2, { opacity: P.fog ? 1 : 0.75, attrs: `data-glow="${P.fog ? "wide" : "small"}"` }));
}
// The walkers along a card (or along the bottom of the screen), with their torches or without.
async function parade(X, G, lights) {
  const { C, P } = X, y = G.y, start = G.start, end = G.end;
  // in the wind each stands further back, so that no flame reaches the one ahead
  const list = P.wind ? G.walkers.map(([key, off], i) => [key, off + 8 * i]) : G.walkers, span = list[list.length - 1][1];
  const v = Math.max(24, (end - start) / 30), lead = Math.min(end - 24, Math.round((start + end) / 2 + span / 2));
  const lamp = lights ? P.flame : "", tag = lamp === "lant" ? "n" : lamp === "shelter" ? "h" : lamp ? "t" : "w";
  X.lamp = lamp;
  const yAt = () => y;
  const W = list.map(([key, off]) => ({ key, off, a: figure(X, key, "walker", start, y, `${tag}s`, 1, { dress: P.walkerDress }) }));
  if (lamp) W.forEach((w) => glowOn(X, w.a, false));
  await Promise.all(W.map(async (w) => {
    await $(C.wait((w.off / v) * 1000));
    await $(fadeTo(C, w.a, 0, 1));
    return go(X, w.a, Math.max(start, lead - w.off), v, tag, yAt);
  }));
  await $(C.wait(300));
  if (lamp) { // they stop, turn to the front and lift them together
    const up = lamp === "lant" ? "liftL" : lamp === "shelter" ? "liftS" : "lift";
    W.forEach((w) => { hold(w.a, up, 1); glowOn(X, w.a, true); });
    await $(C.wait(3200));
    W.forEach((w) => { hold(w.a, `${tag}s`, 1); glowOn(X, w.a, false); });
    await $(C.wait(400));
  }
  await Promise.all(W.map((w) => goneOff(X, w.a, end, v, tag, yAt)));
  return true;
}
// The small hours: empty stools under the stars; the old man brings his drum, sits and waits.
async function waiting(X, G) {
  const { C, S } = X, y = G.y, keys = G.keys, x = G.x.old;
  const stools = keys.map((k) => stoolAt(X, G.x[k], y, k));
  const stars = [[0.06, 62], [0.2, 90], [0.31, 54], [0.45, 80], [0.57, 58], [0.68, 96], [0.8, 66], [0.93, 84]]
    .map(([f, up], i) => { const a = thing(X, S.star, "star", G.card.l + G.card.width * f, y - up, 0); C.pose(a, i % 3 ? 1 : 0, 1); return a; });
  await $(show(C, [...stools, ...stars], 900));
  await $(C.wait(1200));
  const from = G.card.r - 16;
  const old = figure(X, "old", DRUMMER.name, from, y, "c1", -1);
  await $(fadeTo(C, old, 0, 1));
  C.cycle(old, IX.old.c0, 4, 560, -1);
  const v = Math.max(30, Math.abs(from - x) / 7);
  await $(C.move(old.el, [C.at(old, from, y), C.at(old, x, y)], (Math.abs(from - x) / v) * 1000));
  C.place(old, x, y, 1);
  hold(old, "hold", 1);
  await $(C.wait(900));
  hold(old, "low");
  await $(C.wait(1200));
  old.seated = true;
  hold(old, "knees");
  await $(C.wait(1100));
  hold(old, "down");
  await $(C.wait(1600));
  hold(old, "look");
  await $(C.wait(4000));
  await $(hide(C, [...stools, ...stars, old], 900));
  return true;
}

// The card the row stands on: 260 px or more, else 200. Of those with room
// over them, the one where the row covers the least of what is above it.
function stageCard(run) {
  const cards = DECOR.forPass(run.owner);
  let pool = upperCards(cards, 260, 0.95);
  if (!pool.length) pool = upperCards(cards, 200, 0.95);
  const roomy = pool.filter((c) => c.room >= 66), list = blankFirst(roomy.length ? roomy : pool, { w: 200, up: 64 });
  const cost = (c) => blankCost(c, spotNeed({ w: Math.min(280, c.width - 8), up: 64 }));
  return list.reduce((best, c) => (!best || cost(c) < cost(best) ? c : best), null);
}

async function vingtDeuxMe(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "vm22", { n: 0 });
  const P = plan(ctx), scene = P.opener && D.n % 2 === 0 ? P.opener : P.scene, S = sprites();
  const card = stageCard(run), at = card && stageOn(card.width);
  const L = card ? cardLeg(card, 1, 14) : edgeLeg(1, 40);
  return castPass(run, { legs: card ? [L] : null, speed: 28 }, async (C) => {
    const X = { run, ctx, P, S, C, look: LOOKS.of(ctx) };
    if (!card) { // no card wide enough: walkers along the bottom of the screen
      await parade(X, { y: L.y, start: 20, end: innerWidth - 20, walkers: stageOn(360).walkers }, lit(ctx));
      return true;
    }
    const y = card.top - (card.cap ? 2 : 0);
    const G = { ...at, card, y, x: Object.fromEntries(at.keys.map((k) => [k, card.l + at.row[k]])), start: card.l + 16, end: card.r - 16 };
    if (scene === "wait") await waiting(X, G);
    else if (scene === "conch") await conch(X, G);
    else if (scene === "drums") await drums(X, G);
    else if (scene === "march") await march(X, G);
    else if (scene === "dance") await dance(X, G);
    else await parade(X, G, true);
    if (ctx.phase === "morning") D.n++;
    await C.wait(900);
    return true;
  });
}

defineSeason({
  id: "vingt-deux-me-fr",
  name: "22 mé",
  since: "0.3.4",
  version: 2,
  cultures: ["france"],
  date: DATE.fixed(5, 22),
  region: "Martinique",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: vingtDeuxMe,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a drummer", select: '[data-sf-actor="drummer"]' },
  },
  internals: { ART, IX, PEOPLE, DRESS, VM_PAL, SHELL, MOUTH, plan, lit, hillFor, stageOn, dressed, rise2, sprites },
});
} // end of the show's own code
}
