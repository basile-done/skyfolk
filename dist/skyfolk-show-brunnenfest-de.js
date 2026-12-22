// Skyfolk 0.3.2, show file "brunnenfest-de": built from src/seasons/brunnenfest-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "brunnenfest-de";
export const helpers = ["diary","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, WILD, blankFirst, boxesOf, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, frameHtml, grid, lazyArt, onCardEl, out, pen, puff, px, rise, safe, shadesOn, sharedArt, snowTop, sway, windOf } = K;
{ // the show's own code
// brunnenfest-de: Brunnenfest (Wunsiedel in Upper Franconia; the Saturday before 24 June and the Sunday: on Saturday neighbours dress stone fountains with garlands, flowers and wreaths, small lamps along the rim come on at dusk and three musicians walk from one lit fountain to the next; on Sunday the dressed fountains are visited quietly)
//
// The fountains are decorations that stand from the first frame: water runs in
// every scene. The dressing only grows on Saturday (0 bare, 1 green garland,
// 2 flowers, 3 wreath and lamps set); the date remembers what was seen. The
// neighbours, the three instruments, the lamps and the Sunday visitors are
// the show's own, as is everything the weather changes. In heat the water runs
// fuller. Figures appear at their places beside a fountain (from above on a
// card), and leave outwards, so nobody walks through a fountain or a person.

// ---- art: the fountain
const BF_PAL = {
  ...PAL, Z: "#c4c9cc", z: "#8b9299", G: "#2f6b38", e: "#4fa35a", m: "#e0679c", t: "#2a7f7a", q: "#e8dcc4",
  p: "#7a4a78", c: "#c94f3a", i: "#3d4148", V: "#3f78a8",
};
const FW = 40, FH = 36; // the fountain's art; painted it is 84 × 76 px
const BOX_W = (FW + 2) * 2, BOX_H = (FH + 2) * 2;
const FLOWERS = ["r", "y", "m", "n"], FLOWERS_B = ["y", "n", "r", "u"];
// stage 0 bare, 1 the green garland, 2 flowers, 3 the wreath on the pillar (B: in other colours)
function fountainArt(stage, b) {
  const g = grid(FW, FH), [P, H] = pen(g), cols = b ? FLOWERS_B : FLOWERS;
  for (let y = 8; y <= 23; y++) { H(18, 21, y, "Z"); P(21, y, "z"); }
  H(16, 23, 7, "Z"); H(16, 23, 8, "z");
  H(15, 17, 12, "i"); H(22, 24, 12, "i");
  H(7, 32, 22, "Z"); H(7, 32, 23, "u"); H(7, 32, 24, "u");
  for (const y of [23, 24]) { H(5, 6, y, "Z"); H(33, 34, y, "Z"); }
  H(18, 21, 23, "Z"); H(18, 21, 24, "z");
  H(5, 34, 25, "Z");
  for (let y = 26; y <= 32; y++) { H(6, 33, y, "Z"); for (const x of [13, 26, 33]) P(x, y, "z"); }
  H(4, 35, 33, "z"); H(4, 35, 34, "Z"); H(4, 35, 35, "z");
  if (stage >= 1) {
    for (let x = 6; x <= 33; x++) { const y = 26 + Math.round(3 * Math.sin((Math.PI * ((x - 6) % 9.34)) / 9.34)); P(x, y, "e"); P(x, y + 1, "G"); }
    for (let y = 9; y <= 21; y++) { const x = 18 + (y % 4); P(x, y, "e"); P(x, y + 1, "G"); }
  }
  if (stage >= 2) {
    for (let x = 7, k = 0; x <= 32; x += 3, k++) { const y = 26 + Math.round(3 * Math.sin((Math.PI * ((x - 6) % 9.34)) / 9.34)); P(x, y, cols[k % 4]); P(x + 1, y + 1, cols[(k + 1) % 4]); }
    for (let y = 10, k = 0; y <= 22; y += 3, k++) P(18 + (y % 4), y, cols[k % 4]);
  }
  if (stage >= 3) {
    for (let y = 0; y <= 9; y++) for (let x = 14; x <= 25; x++) {
      const r = Math.hypot(x - 19.5, y - 4.5);
      if (r > 5.1 || r < 3) continue;
      const k = (x * 3 + y * 5) % 7;
      P(x, y, k < 4 && (x + y) % 2 === 0 ? cols[k] : r > 3.9 ? "G" : "e");
    }
  }
  if (stage < 3) { // tubs of cut flowers waiting at the foot
    for (const x0 of [0, 36]) {
      for (let y = 31; y <= 35; y++) H(x0, x0 + 3, y, "b");
      H(x0, x0 + 3, 33, "a");
      H(x0, x0 + 3, 30, "e"); P(x0, 29, cols[0]); P(x0 + 2, 29, cols[1]); P(x0 + 1, 28, cols[2]); P(x0 + 3, 29, "e");
    }
  }
  return out(g);
}
const FOUNT = [0, 1, 2, 3].map((s) => fountainArt(s, false)), FOUNT_B = [0, 1, 2, 3].map((s) => fountainArt(s, true));
// the running water, on the fountain's grid: frames 0–2 a soft stream, 3–5 the fuller one of a hot day
const JET = [[14, 12], [13, 12], [12, 13], [11, 14], [10, 15], [10, 16], [9, 17], [9, 18], [9, 19], [8, 20], [8, 21], [8, 22]];
function waterArt(f, full) {
  const g = grid(FW, FH), [P] = pen(g);
  JET.forEach(([x, y], i) => {
    for (const [X, d] of [[x, 1], [FW - 1 - x, -1]]) {
      P(X, y, (i + 3 - f) % 3 === 0 ? "g" : "v");
      if (full) P(X + d, y + 1, (i + 4 - f) % 3 === 0 ? "n" : "v");
    }
  });
  for (const x of [7, 9, 30, 32]) P(x, 22 + ((x + f) % 2), "g");
  if (full) for (const x of [6, 11, 28, 33]) P(x, 20 + ((x + f) % 3), "g");
  for (let x = 10 + f; x <= 30; x += 5) P(x, 23, "g");
  return out(g);
}
const WATER = [0, 1, 2].map((f) => waterArt(f, false)).concat([0, 1, 2].map((f) => waterArt(f, true)));
const LAMP = [[".i.", "igi", "igi", "iii"], [".y.", "yny", "yyy", "iii"]]; // set but dark, lit
const HOOD = [["..ggg..", ".g...g.", "g.....g"]];
// snow on the top of each stage (the pillar's cap, or the wreath) and on the rim: frames 0–3, B's 4–7
const SNOWCAP = FOUNT.concat(FOUNT_B).map((f) => {
  const g = grid(FW, FH), [P, H] = pen(g);
  for (let x = 14; x <= 25; x++) { const y = f.findIndex((row) => row[x] !== "."); if (y >= 0 && y < 12) P(x, Math.max(0, y - 1), "n"); }
  H(5, 14, 25, "n"); H(25, 34, 25, "n"); H(7, 13, 22, "n"); H(26, 32, 22, "n");
  return out(g);
});
const ICE = (() => { const g = grid(FW, FH), [P] = pen(g); for (const x of [8, 11, 17, 23, 29, 32]) { P(x, 26, "g"); P(x, 27, "g"); if (x % 2) P(x, 28, "n"); } return [out(g)]; })();
const RIBBON = [["ee.", ".e.", ".r.", "..e", ".e.", ".y."]];
const ARCH = (() => {
  const g = grid(74, 32), [P, H, V] = pen(g);
  for (let x = 0; x <= 73; x++) { const y = Math.round(((x - 36.5) * (x - 36.5)) / 330); V(x, y, y + 3, "Z"); P(x, y + 3, "z"); if (x % 8 === 0) V(x, y, y + 3, "z"); }
  for (const x of [0, 70]) for (let y = 4; y <= 31; y++) { H(x, x + 3, y, y % 6 === 0 ? "z" : "Z"); P(x + 3, y, "z"); }
  return [out(g)];
})();
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."]];

// ---- art: the people, facing right, 18 × 20 (child 14 × 15)
// frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 and 8 the two poses of an action
const WHO = {
  neighbour: { t: "t", L: "t", h: "a", cap: "w", apron: "q", skirt: true },
  helper: { t: "w", L: "i", h: "b", vest: "G" },
  singer: { t: "p", L: "p", h: "a", skirt: true },
  guitarist: { t: "u", L: "i", h: "b" },
  accordionist: { t: "G", L: "a", h: "k", cap: "i" },
  woman: { t: "c", L: "c", h: "y", skirt: true },
  walker: { t: "V", L: "a", h: "a" },
  elder: { t: "a", L: "i", h: "Z", cap: "i" },
  parent: { t: "e", L: "u", h: "b" },
};
function person(who, pose, item) {
  const c = WHO[who], g = grid(18, 20), [P, H, V] = pen(g), x = 6, act = pose >= 7, B = pose === 8;
  // legs
  if (c.skirt && pose !== 4 && pose !== 5) {
    for (let y = 13; y <= 16; y++) H(x - (y > 14 ? 1 : 0), x + 4 + (y > 14 ? 1 : 0), y, c.L);
    for (const [a, b] of pose === 0 || pose === 2 ? [[x, x], [x + 3, x + 3]] : [[x + 1, x + 1], [x + 3, x + 3]]) { V(a, 17, 18, "s"); V(b, 17, 18, "s"); H(a, b + 1, 19, "k"); }
  } else {
    H(x, x + 4, 13, c.L); H(x, x + 4, 14, c.L);
    if (pose === 0 || pose === 2) { for (let y = 15; y <= 18; y++) { const s = y > 16 ? 2 : 1; H(x + 1 - s, x + 2 - s, y, c.L); H(x + 2 + s, x + 3 + s, y, c.L); } H(x - 1, x, 19, "k"); H(x + 4, x + 6, 19, "k"); }
    else if (pose === 4) { H(x - 1, x + 1, 15, c.L); H(x + 3, x + 5, 15, c.L); H(x - 2, x - 1, 16, "k"); H(x + 5, x + 6, 16, "k"); }
    else if (pose === 5) { for (let y = 15; y <= 18; y++) { H(x - (y - 14) + 1, x - (y - 14) + 2, y, c.L); H(x + 2 + (y - 14), x + 3 + (y - 14), y, c.L); } H(x - 4, x - 2, 19, "k"); H(x + 6, x + 8, 19, "k"); }
    else { for (let y = 15; y <= 18; y++) H(x + 1, x + 3, y, c.L); H(x + 1, x + 4, 19, "k"); }
  }
  // torso, head
  for (let y = 6; y <= 12; y++) H(x, x + 4, y, c.t);
  if (c.vest) for (let y = 7; y <= 12; y++) { H(x, x + 1, y, c.vest); P(x + 4, y, c.vest); }
  if (c.apron) for (let y = 9; y <= 16; y++) H(x + 2, x + 4, y, c.apron);
  H(x + 1, x + 3, 0, c.h); H(x, x + 4, 1, c.h);
  for (let y = 2; y <= 4; y++) { P(x, y, c.h); H(x + 1, x + 4, y, "s"); }
  P(x + 3, 3, "k"); H(x + 2, x + 3, 5, "s");
  if (c.cap) { H(x, x + 3, 0, c.cap); H(x, x + 4, 1, c.cap); P(x, 2, c.cap); }
  // the near arm
  const arm = c.t === "w" ? "q" : c.t;
  const reach = (dy) => { H(x + 2, x + 4, 8, arm); H(x + 4, x + 5, 8 + dy, arm); H(x + 6, x + 7, 8 + dy, "s"); };
  if (pose === 4) { V(x - 1, 4, 8, arm); P(x - 1, 3, "s"); V(x + 5, 4, 8, arm); P(x + 5, 3, "s"); }
  else if (pose === 5) { H(x - 3, x, 8, arm); P(x - 4, 8, "s"); H(x + 4, x + 7, 8, arm); P(x + 8, 8, "s"); }
  else if (act && !item) reach(B ? 2 : 0);
  else if (!item) { const s = pose === 0 ? 1 : pose === 2 ? -1 : 0; V(x + 2, 7, 9, "z"); V(x + 2 + s, 10, 11, "z"); P(x + 2 + s, 12, "s"); }
  if (item === "case") { for (let y = 9; y <= 18; y++) H(x + 5 + (y < 12 ? 1 : 0), x + 7 - (y < 12 ? 0 : -1), y, "a"); V(x + 6, 5, 8, "a"); H(x + 2, x + 5, 10, arm); P(x + 6, 10, "s"); }
  if (item === "accordion") {
    const w = B ? 1 : 0;
    for (let y = 7; y <= 12; y++) { H(x + 2, x + 3, y, "r"); H(x + 4, x + 7 + w, y, "q"); for (let i = x + 5; i <= x + 7 + w; i += 2) P(i, y, "z"); H(x + 8 + w, x + 9 + w, y, "r"); }
    H(x + 1, x + 2, 9, arm); P(x + 3, 9, "s"); P(x + 9 + w, 9, "s");
  }
  if (item === "guitar") {
    H(x + 2, x + 4, 9, "l"); H(x + 1, x + 6, 10, "l"); H(x + 1, x + 6, 11, "l"); H(x, x + 7, 12, "l"); H(x, x + 7, 13, "l"); H(x + 1, x + 6, 14, "l");
    P(x + 3, 11, "k"); P(x + 4, 11, "k"); P(x + 3, 12, "k"); P(x + 4, 12, "k");
    for (let i = 0; i < 5; i++) { P(x + 7 + i, 9 - i, "a"); P(x + 7 + i, 10 - i, "a"); }
    H(x + 1, x + 2, 8, arm); P(x + 2, B ? 13 : 9, "s"); P(x + 8, 8, "s");
  }
  if (item === "sheet") {
    for (let y = 7; y <= 12; y++) H(x + 6, x + 10, y, "n");
    H(x + 2, x + 5, 10, arm); P(x + 6, 10, "s");
    if (act) P(x + 4, 4, "d");
    if (B) P(x + 4, 5, "d");
  }
  if (item === "coil" || item === "wreath") {
    const cy = item === "wreath" ? (act ? 8 : 10) : act && B ? 11 : 12, r = 3.4;
    for (let y = cy - 4; y <= cy + 4; y++) for (let i = x + 4; i <= x + 11; i++) { const d = Math.hypot(i - (x + 7.5), y - cy); if (d <= r + 0.3 && d >= r - 1.6) P(i, y, item === "wreath" && (i + y) % 3 === 0 ? FLOWERS[(i * 2 + y) % 4] : (i + y) % 2 ? "e" : "G"); }
    H(x + 2, x + 4, 9, arm); P(x + 5, cy - 1, "s");
  }
  if (item === "basket" || item === "crate") {
    const top = act ? (B ? 8 : 9) : 11, col = item === "crate" ? "l" : "b";
    for (let y = top; y <= top + 3; y++) H(x + 5, x + 10, y, col);
    H(x + 5, x + 10, top + 2, "a");
    for (let i = 0; i < 6; i += 2) { P(x + 5 + i, top - 1, item === "crate" ? "y" : FLOWERS[i / 2]); P(x + 6 + i, top - 1, item === "crate" ? "g" : "e"); }
    H(x + 2, x + 4, 9, arm); P(x + 4, top + 1, "s");
  }
  if (item === "can") {
    const top = act ? 8 : 11;
    for (let y = top; y <= top + 3; y++) H(x + 5, x + 8, y, "z");
    H(x + 5, x + 8, top - 1, "i"); P(x + 9, top + 1, "z"); P(x + 10, top, "z"); P(x + 11, top, "z");
    H(x + 2, x + 4, 9, arm); P(x + 5, top - 1, "s");
    if (act) { P(x + 11, top + 2 + (B ? 1 : 0), "v"); P(x + 11, top + 4 + (B ? 1 : 0), "v"); }
  }
  if (item === "stick") { V(x + 7, 10, 19, "a"); P(x + 8, 10, "a"); H(x + 2, x + 6, 10, arm); P(x + 7, 10, "s"); if (act) { H(x + 2, x + 6, 7, arm); P(x + 7, 7, "s"); } }
  return out(g);
}
function child(pose) {
  const g = grid(14, 15), [P, H, V] = pen(g), x = 4, act = pose >= 7;
  H(x, x + 3, 10, "u");
  if (pose === 0 || pose === 2) { V(x - 1, 11, 13, "u"); V(x + 4, 11, 13, "u"); H(x - 2, x - 1, 14, "k"); H(x + 4, x + 5, 14, "k"); }
  else if (pose === 4 || pose === 5) { H(x - 2, x, 11, "u"); H(x + 3, x + 5, 11, "u"); P(x - 2, 12, "k"); P(x + 5, 12, "k"); }
  else { V(x, 11, 13, "u"); V(x + 3, 11, 13, "u"); H(x, x + 1, 14, "k"); H(x + 3, x + 4, 14, "k"); }
  for (let y = 5; y <= 9; y++) H(x, x + 3, y, "y");
  H(x, x + 3, 0, "b"); H(x - 1, x + 3, 1, "b");
  for (let y = 2; y <= 4; y++) { P(x - 1, y, "b"); H(x, x + 3, y, "s"); }
  P(x + 2, 2, "k");
  if (act) { const y = pose === 8 ? 4 : 6; H(x + 2, x + 4, 6, "y"); P(x + 5, y, "s"); P(x + 6, y - 1, "r"); P(x + 5, y - 2, "m"); P(x + 6, y - 2, "e"); }
  else if (pose === 4) { V(x + 4, 2, 6, "y"); P(x + 4, 1, "s"); }
  else V(x + 1, 6, 9, "l");
  return out(g);
}
const frames9 = (fn) => Array.from({ length: 9 }, (_, i) => fn(i));
// sprite name → [who, item]
const CAST = {
  nb: ["neighbour"], nbBasket: ["neighbour", "basket"], nbCoil: ["neighbour", "coil"], nbWreath: ["neighbour", "wreath"], nbCan: ["neighbour", "can"],
  hp: ["helper"], hpCoil: ["helper", "coil"], hpCrate: ["helper", "crate"],
  singer: ["singer", "sheet"], guitarist: ["guitarist", "guitar"], guitarCased: ["guitarist", "case"], accordionist: ["accordionist", "accordion"],
  woman: ["woman"], wmCoil: ["woman", "coil"], wmBasket: ["woman", "basket"], wmWreath: ["woman", "wreath"], wmCrate: ["woman", "crate"],
  walker: ["walker"], elder: ["elder", "stick"], parent: ["parent"],
};
const FIGS = { ...Object.fromEntries(Object.entries(CAST).map(([k, [w, i]]) => [k, frames9((p) => person(w, p, i))])), child: frames9(child) };
const headAt = (k) => (f) => (f.some((r) => r.includes("s")) ? (k === "child" ? [2, 5, 7] : [3, 7, 10]) : null);
const ART = {
  fount: { frames: FOUNT, pal: BF_PAL }, fountB: { frames: FOUNT_B, pal: BF_PAL },
  water: { frames: WATER, pal: BF_PAL, ring: false }, lamp: { frames: LAMP, pal: BF_PAL, ring: false }, hood: { frames: HOOD, pal: BF_PAL, ring: false },
  snow: { frames: SNOWCAP, pal: BF_PAL, ring: false }, ice: { frames: ICE, pal: BF_PAL, ring: false }, ribbon: { frames: RIBBON, pal: BF_PAL },
  arch: { frames: ARCH, pal: BF_PAL }, note: { frames: NOTE, pal: BF_PAL },
  ...Object.fromEntries(Object.entries(FIGS).flatMap(([k, frames]) => [
    [k, { frames, pal: BF_PAL }],
    [`${k}Snow`, { frames: snowTop(frames, { rel: true }), ring: false }],
    [`${k}Shades`, { frames: shadesOn(frames, headAt(k)), ring: false }],
  ])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const DAY_SCENES = ["bring", "greens", "flowers", "lamps", "lighting", "serenade"];
const AFTER_SCENES = ["homeward", "snuff", "fresh", "visit", "evening-walk", "quiet"];
const FLOOR = [0, 0, 1, 2, 3, 3], GOAL = [0, 1, 2, 3, 3, 3]; // the dressing on Saturday, by the time of day
const sceneOf = (ctx) => (ctx.part === "after" ? AFTER_SCENES : DAY_SCENES)[cell(ctx)];
// seen: what the date has seen, each marked the moment it is seen: { stage, set,
// lit, out } (set, lit and out count the lamps set, lit at dusk and put out at dawn)
function plan(ctx, seen = {}) {
  const after = ctx.part === "after", at = cell(ctx), scene = sceneOf(ctx);
  const f = ctx.family, rain = f === "rain" || f === "storm" || f === "exceptional", wild = WILD(f);
  const floor = after ? 3 : FLOOR[at], stage = Math.max(floor, seen.stage || 0);
  return {
    scene, stage, goal: Math.max(stage, after ? 3 : GOAL[at]),
    set: stage < 3 ? 0 : after || at >= 4 ? 6 : Math.min(6, seen.set || 0),
    lit: after ? (at === 0 ? 6 : at === 1 ? Math.max(0, 6 - (seen.out || 0)) : 0) : at === 5 ? 6 : at === 4 ? Math.min(6, seen.lit || 0) : 0,
    water: ctx.band === "hot" ? "full" : "soft", cool: ctx.band === "hot",
    hoods: rain, arch: rain, wind: windOf(ctx), snow: f === "snow", ice: ctx.band === "freezing", fog: f === "fog",
    haste: wild ? LOOKS.HURRY : 1, first: wild ? 4000 : 6500, second: wild ? 3000 : 4500,
    slip: !!LOOKS.of(ctx).slip,
  };
}

// ---- where everyone stands (pure)
const SW = 44, HW = 20, GAP = 8, ARCH_W = (74 + 2) * 2, ARCH_H = (32 + 2) * 2, ARCH_AT = [30, 74, 118];
const other = (s) => (s === "left" ? "right" : "left");
const faceOf = (s) => (s === "left" ? 1 : -1); // towards the fountain
// The free places beside box { x, w } on card { l, r }, the nearest first.
function slots(box, card) {
  const list = (s) => {
    const a = [];
    for (let i = 0; i < 6; i++) {
      const x = s === "left" ? box.x - GAP - HW - i * SW : box.x + box.w + GAP + HW + i * SW;
      if (x - HW < card.l || x + HW > card.r) break;
      a.push(x);
    }
    return a;
  };
  return { left: list("left"), right: list("right") };
}
// n figures who come from side `from`, and the neighbour: all n on one side
// (their own first) and she across, or she nearest and they beyond her on one
// side. With fewer places the players take theirs first and she what is left.
// arch: { x (left edge), side }: the group's places under it.
// → { nb: { x, face, side } | null, group: [{ x, face, side }] }
function arrange(box, card, from, n, o = {}) {
  const S = slots(box, card), spot = (x, side) => ({ x, side, face: faceOf(side) }), on = (s, xs) => xs.map((x) => spot(x, s));
  const want = o.nb !== false;
  if (o.arch) {
    const s = other(o.arch.side), at = ARCH_AT.map((d) => o.arch.x + d);
    if (o.arch.side === "left") at.reverse();
    return { nb: want && S[s].length ? spot(S[s][0], s) : null, group: on(o.arch.side, at.slice(0, n)) };
  }
  if (want) {
    for (const s of [from, other(from)]) if (S[s].length >= n && S[other(s)].length) return { nb: spot(S[other(s)][0], other(s)), group: on(s, S[s].slice(0, n)) };
    for (const s of [from, other(from)]) if (S[s].length > n) return { nb: spot(S[s][0], s), group: on(s, S[s].slice(1, n + 1)) };
  }
  let group, rest;
  if (S[from].length >= n) { group = on(from, S[from].slice(0, n)); rest = { [from]: S[from].slice(n), [other(from)]: S[other(from)] }; }
  else if (S[other(from)].length >= n) { group = on(other(from), S[other(from)].slice(0, n)); rest = { [from]: S[from], [other(from)]: S[other(from)].slice(n) }; }
  else {
    const k = n - S[from].length;
    group = on(from, S[from]).concat(on(other(from), S[other(from)].slice(0, k)));
    rest = { [from]: [], [other(from)]: S[other(from)].slice(k) };
  }
  const s = [other(from), from].find((t) => rest[t].length);
  return { nb: want && s ? spot(rest[s][0], s) : null, group };
}
// Where the rain arch stands beside box: side `from` first, else the other,
// always with a place left for the neighbour across the fountain; null without room.
function archFor(box, card, from) {
  for (const s of [from, other(from)]) {
    const x = s === "left" ? box.x - GAP / 2 - ARCH_W : box.x + box.w + GAP / 2;
    if (x >= card.l && x + ARCH_W <= card.r && slots(box, card)[other(s)].length) return { x, side: s };
  }
  return null;
}
// Where a figure comes in on side s: a step beyond its place, inside the card.
const entryX = (card, s, x) => (s === "left" ? Math.max(Math.min(x, card.l + HW), x - 60) : Math.min(Math.max(x, card.r - HW), x + 60));

// ---- the fountains
const LAMP_AT = [6, 10, 14, 23, 27, 31]; // art x of the six lamps along the rim
// The picture of a stage: the stone and its dressing, the ribbons, the snow on its top and rim.
function bodyHtml(S, D, b, stage) {
  let h = frameHtml(b ? S.fountB : S.fount, stage);
  if (stage >= 3) h += [-1, 1].map((d) => `<div data-ribbon="${d}">${frameHtml(S.ribbon, 0, d < 0 ? 24 : 52, 14, { flip: d < 0 })}</div>`).join("");
  if (D.snow) h += frameHtml(S.snow, stage + (b ? 4 : 0), 2, 2);
  return h;
}
function lampHtml(S, D, i) {
  const x = (LAMP_AT[i] + 1) * 2, y = 44, lit = i < D.lit ? 1 : 0, r = D.fog ? 15 : 10;
  return `<div data-lamp="${i}" data-lit="${lit}">${frameHtml(S.lamp, 0, x, y)}`
    + `<div class="on" style="position:absolute;left:0;top:0;opacity:${lit}">`
    + `<div style="position:absolute;left:${x + 3 - r}px;top:${y + 4 - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(rgba(255,196,70,.7),rgba(255,160,40,.25) 55%,rgba(255,160,40,0) 72%)"></div>`
    + `${frameHtml(S.lamp, 1, x, y)}</div>${D.hoods ? `<div data-hood="">${frameHtml(S.hood, 0, x - 4, y - 5)}</div>` : ""}</div>`;
}
function fountainHtml(S, D, b) {
  let h = `<div data-body="${D.stage}">${bodyHtml(S, D, b, D.stage)}</div><div data-water="${D.water}">${frameHtml(S.water, D.water === "full" ? 3 : 0, 2, 2)}</div>`;
  if (D.ice) h += frameHtml(S.ice, 0, 2, 2);
  h += "<div data-lamps=\"\">";
  if (D.stage >= 3) for (let i = 0; i < D.set; i++) h += lampHtml(S, D, i);
  return `${h}</div>`;
}
const swayRibbons = (el, D) => { if (D.wind >= 2) el.querySelectorAll("[data-ribbon]").forEach((r) => sway(r.firstElementChild, D.wind, { origin: "50% 0%", k: 1.5 })); };
function fountainFx(run, el, D) {
  const S = sprites(), img = el.querySelector("[data-water] img"), from = D.water === "full" ? 3 : 0;
  if (img) run.loop(img, S.water.w, 900, 3, from);
  if (D.wind >= 2) {
    const w = el.querySelector("[data-water]");
    if (w) w.style.transform = "skewX(-4deg)";
    swayRibbons(el, D);
  }
}
const drawFountain = (run, el, D, b) => { el.innerHTML = fountainHtml(sprites(), D, b); fountainFx(run, el, D); };
// the elements a fountain is drawn in now
const elsOf = (F) => (F.d ? boxesOf(F.d).map((b) => b.el) : [F.el]);
function refresh(run, F) {
  if (F.d) { if (!F.d.dead) DECOR.redraw(F.d); } else drawFountain(run, F.el, F.data, F.b);
}
// What the fountain stands on now: its box and its card, or null.
function placeOf(F) {
  if (!F.d) {
    const x = Math.round(innerWidth * F.frac - BOX_W / 2);
    return { box: { x, w: BOX_W }, card: { el: null, l: 0, r: innerWidth, top: innerHeight - 2 }, y: innerHeight - 2 };
  }
  const b = firstBox(F.d);
  return b && { box: { x: b.x, w: b.w }, card: b.card, y: b.card.top - (b.card.cap ? 2 : 0) };
}
// A new stage fades in over the old picture, which goes once the new one is fully there.
function setStage(run, F, stage) {
  if (F.data.stage >= stage) return;
  F.data.stage = stage;
  const S = sprites();
  for (const el of elsOf(F)) {
    const old = el.querySelector("[data-body]");
    if (!old) continue;
    const n = document.createElement("div");
    n.dataset.body = stage;
    n.innerHTML = bodyHtml(S, F.data, F.b, stage);
    delete old.dataset.body;
    old.after(n);
    swayRibbons(n, F.data);
    run.fx(n, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-in-out" }).finished.then(() => old.remove(), () => old.remove());
  }
  if (stage >= 3) setLamps(run, F, F.data.set, 0);
}
// The lamps up to n are set on the rim, still dark, each faded in.
function setLamps(run, F, n, from = F.data.set) {
  F.data.set = Math.max(F.data.set, n);
  if (F.data.stage < 3) return;
  const S = sprites();
  for (const el of elsOf(F)) {
    const box = el.querySelector("[data-lamps]");
    if (!box) continue;
    for (let i = from; i < F.data.set; i++) {
      if (box.querySelector(`[data-lamp="${i}"]`)) continue;
      box.insertAdjacentHTML("beforeend", lampHtml(S, F.data, i));
      run.fx(box.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" });
    }
  }
}
// Lamp i comes on (or goes out) by a soft fade, then stays so; a lamp already so is left alone.
function setLamp(run, F, i, on) {
  F.data.lit = on ? Math.max(F.data.lit, i + 1) : Math.min(F.data.lit, i);
  for (const el of elsOf(F)) {
    const l = el.querySelector(`[data-lamp="${i}"]`);
    if (!l || +l.dataset.lit === (on ? 1 : 0)) continue;
    l.dataset.lit = on ? 1 : 0;
    const o = l.querySelector(".on");
    o.style.opacity = on ? 1 : 0;
    run.fx(o, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: 2000, easing: "ease-in-out" });
  }
}

// ---- the cards of the window
const SPOT = { w: BOX_W, up: BOX_H };
const roomy = (c) => c.width >= 180 && c.room >= BOX_H + 4 && c.top < innerHeight * 0.92;
// The fountains' cards: two cards, or two ends of a wide one, or one.
function chooseCards(cards) {
  const list = blankFirst(byTop(cards, roomy), SPOT);
  if (!list.length) return [];
  const [a] = list, b = list.find((c) => c !== a && c.el !== a.el);
  // the first near one end: room there for the neighbour, the rest for the players
  const near = Math.min(0.5, Math.max(0.1, 100 / a.width));
  if (b) return [{ el: a.el, at: a.left + a.width / 2 < (b.left + b.width / 2) - 40 ? 1 - near : near }, { el: b.el, at: 0.5 }];
  return a.width >= 420 ? [{ el: a.el, at: 0 }, { el: a.el, at: 1 }] : [{ el: a.el, at: near }];
}
function fountains(run, P, D) {
  const st = run.bf || (run.bf = { n: 0, list: null, arch: null });
  const want = { stage: P.stage, water: P.water, wind: P.wind, snow: P.snow, ice: P.ice, fog: P.fog, hoods: P.hoods, set: P.set, lit: P.lit };
  // cards that came or went since (a resize, a late layout): choose again
  const cards = DECOR.forDecor(run.owner);
  const gone = st.list && st.list.some((F) => (F.d ? F.d.dead || !cards.some((c) => c.el === F.cardEl) : cards.some(roomy)));
  if (gone) {
    for (const F of st.list) { if (F.d) DECOR.remove(F.d); else F.el.remove(); }
    st.list = null;
  }
  if (!st.list) {
    const chosen = chooseCards(cards);
    st.list = chosen.map((c, i) => {
      const data = { ...want }, b = i === 1;
      const d = run.decorate({
        id: b ? "brunnen-2" : "brunnen", zone: "centre-top", at: c.at, w: BOX_W, h: BOX_H, inset: 4, sink: 3, data,
        pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, draw: (box) => drawFountain(run, box.el, box.data, b),
      });
      return { d, data: d.data, b, cardEl: c.el };
    });
    if (!chosen.length) { // no cards: the fountains stand along the bottom edge
      const at = innerWidth >= 600 ? [0.22, 0.76] : [0.5];
      st.list = at.map((frac, i) => {
        const el = document.createElement("div");
        el.dataset.sfFixed = ""; el.dataset.sfFountain = i ? "brunnen-2" : "brunnen";
        el.style.cssText = `position:absolute;left:0;top:0;width:${BOX_W}px;height:${BOX_H}px;transform:translate(${Math.round(innerWidth * frac - BOX_W / 2)}px,${innerHeight - BOX_H}px)`;
        run.stage.appendChild(el);
        const F = { d: null, el, data: { ...want }, b: i === 1, frac };
        drawFountain(run, el, F.data, F.b);
        return F;
      });
    }
  }
  // the weather redraws; the dressing and the lamps set never go back, and lamps fade on or out
  const looks = Object.keys(want).filter((k) => !["stage", "set", "lit"].includes(k));
  for (const F of st.list) {
    if (looks.some((k) => F.data[k] !== want[k])) { for (const k of looks) F.data[k] = want[k]; refresh(run, F); }
    setStage(run, F, want.stage);
    setLamps(run, F, want.set);
    for (let i = 0; i < 6; i++) setLamp(run, F, i, i < want.lit);
  }
  return st;
}
// The stone gateway beside the first fountain while it rains.
function archOn(run, st, P, F, from) {
  const pl = placeOf(F), a = P.arch && pl && pl.card.el && pl.card.room >= ARCH_H + 4 && st.list.length ? archFor(pl.box, pl.card, from) : null;
  if (st.arch && (!a || st.arch.d.dead || st.arch.x !== a.x)) { DECOR.remove(st.arch.d); st.arch = null; }
  if (a && !st.arch) {
    const c = pl.card;
    st.arch = {
      ...a,
      d: run.decorate({
        id: "brunnen-bogen", zone: "centre-top", at: (a.x + ARCH_W / 2 - c.left) / c.width, slide: false, inset: 0, sink: 2, w: ARCH_W, h: ARCH_H,
        pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, draw: (box) => { box.el.innerHTML = frameHtml(sprites().arch, 0); },
      }),
    };
  }
  return st.arch;
}

// ---- the figures
const UMBRELLA_AT = [12, -12], KID_UMBRELLA_AT = [8, -12]; // the shaft in the hand, not across the face
function figure(G, key, name, o = {}) {
  const { C, run, look } = G, S = sprites();
  const a = C.actor(S[key], name, {
    speed: (o.speed || 80) * G.P.haste, cycle: o.cycle || 460,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: o.dry ? null : o.kid ? KID_UMBRELLA_AT : UMBRELLA_AT, strips: { snow: S[`${key}Snow`], shades: S[`${key}Shades`] }, glow: 70, mouth: o.kid ? [5, 16] : [6, 14] }),
  });
  a.el.style.opacity = 0; // unseen until it comes in
  return a;
}
const legOf = (pl) => ({ c: pl.card.el ? pl.card : null, x0: pl.card.l, x1: pl.card.r, y: pl.y });
// In: dropped from above on a card (at its place, or a step beyond and walking
// in), faded in along the bottom edge.
async function arrive(G, a, pl, spot, o = {}) {
  const { C } = G, g = legOf(pl), x = o.here ? spot.x : entryX(pl.card, spot.side, spot.x), d = x > spot.x ? -1 : x < spot.x ? 1 : spot.face;
  C.place(a, x, g.y, d);
  a.el.style.opacity = "";
  if (g.c) await $(C.drop(a, g, x, d));
  else { C.pose(a, 6, d); await $(C.move(a.el, [{ ...C.at(a, x, g.y), opacity: 0 }, { ...C.at(a, x, g.y), opacity: 1 }], 500)); }
  if (o.slip && Math.abs(spot.x - x) > 30) {
    await $(C.walk(a, g, (x + spot.x) / 2));
    C.pose(a, 5, d);
    await $(C.wait(450));
  }
  if (Math.abs(spot.x - a.x) > 1) await $(C.walk(a, g, spot.x));
  C.pose(a, 6, spot.face);
}
// Out: a step outwards and a hop down, fading.
async function hopAway(G, a, dir) {
  const { C } = G;
  C.pose(a, 4, dir);
  return $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + dir * 22, a.y + 28), opacity: 0 }], 520, "ease-in"));
}
const together = (list) => Promise.all(list).then((r) => r.every((v) => v !== false));
const later = (C, ms, fn) => C.wait(ms).then((ok) => (ok ? safe(fn) : false));
const act = (G, list, ms, every = 420) => $(G.C.hold(list.filter(Boolean).map((w) => [w.a, [7, 8], w.face]), ms, every));
const stand = (G, list) => list.filter(Boolean).forEach((w) => G.C.pose(w.a, 6, w.face));
// Notes rise from the players.
async function notes(G, list, ms) {
  const t0 = performance.now(), note = sprites().note;
  if (!list.length) return true;
  for (let k = 0; performance.now() - t0 < ms; k++) {
    const w = list[k % list.length];
    const x = w.a.x + w.face * 6, y = w.a.y - 38;
    G.C.toss(note, 0, { x, y }, { x: x + w.face * (8 + (k % 3) * 5), y: y - 24 }, 5, 1100);
    if (!(await G.C.wait(1200))) return false;
  }
  return true;
}
const playAt = async (G, list, ms) => {
  if (!list.length) return;
  const r = await Promise.all([G.C.hold(list.map((w) => [w.a, [7, 8], w.face]), ms, 420), notes(G, list, ms)]);
  if (!r[0] || !r[1]) throw STOP;
  stand(G, list);
};
// The side a group comes from at the first fountain: towards the second when
// both share a card (or the bottom edge), else alternating.
function sideAt(G) {
  const [A, B] = G.pl;
  if (B && (!A.card.el || A.card.el === B.card.el)) return A.box.x < B.box.x ? "right" : "left";
  return G.n % 2 ? "right" : "left";
}
// The neighbour's (and helpers') own places at fountain A: side by side of it.
function sides(G, n) {
  const P = G.pl[0], from = sideAt(G), S = slots(P.box, P.card), list = [];
  for (const s of [other(from), from, other(from), from, from, other(from)]) if (S[s].length && list.length < n) list.push({ x: S[s].shift(), side: s, face: faceOf(s) });
  return list;
}
// Members { key, name, o } come in at the places given, the nearest first, one after another.
async function come(G, members, spots, pl, o = {}) {
  const list = spots.slice(0, members.length).map((spot, i) => ({ ...spot, a: figure(G, members[i].key, members[i].name, members[i].o) }));
  await $(together(list.map((w, i) => later(G.C, (o.wait || 0) + i * (o.lag || 700), () => arrive(G, w.a, pl, w, { here: o.here, slip: o.slip && i === 0 })))));
  return list;
}
// All leave outwards, the outermost first.
async function go(G, list, at = 0) {
  const mid = G.pl[at].box.x + G.pl[at].box.w / 2;
  const order = list.filter(Boolean).sort((p, q) => Math.abs(q.x - mid) - Math.abs(p.x - mid));
  await $(together(order.map((w, i) => later(G.C, i * 350, () => hopAway(G, w.a, -w.face)))));
}
// The first fountain's people and the second's neighbour leave together.
const goBoth = (G, list, w2) => Promise.all([go(G, list), w2 && go(G, [w2], 1)]);
// Walk (one card) or hop on from fountain A to the places at fountain B.
async function onward(G, list, stays) {
  const [A, B] = G.pl, along = !A.card.el || A.card.el === B.card.el, from = A.box.x < B.box.x ? "left" : "right";
  // on the same card, B's places stop short of whoever stays behind at A
  let card = B.card;
  if (along && stays && (stays.x - A.box.x) * (B.box.x - A.box.x) > 0) card = from === "left" ? { ...card, l: Math.max(card.l, stays.x + HW) } : { ...card, r: Math.min(card.r, stays.x - HW) };
  const { group } = arrange(B.box, card, from, list.length, { nb: false });
  // the one furthest towards B leaves first and takes the place nearest to it
  const order = [...list].sort((p, q) => (from === "left" ? q.x - p.x : p.x - q.x));
  const g = legOf(B);
  await $(together(order.slice(0, group.length).map((w, i) => later(G.C, i * 750, async () => {
    const spot = group[i];
    if (along) await $(G.C.walk(w.a, g, spot.x));
    else {
      const x = entryX(B.card, spot.side, spot.x), crosses = (w.a.x < B.box.x + B.box.w / 2) !== (x < B.box.x + B.box.w / 2);
      await $(G.C.jump(w.a, x, g.y, crosses ? 120 : 50, 4));
      G.C.land(w.a, g);
      if (Math.abs(spot.x - x) > 1) await $(G.C.walk(w.a, g, spot.x));
    }
    Object.assign(w, spot);
    G.C.pose(w.a, 6, w.face);
  }))));
  for (const w of order.slice(group.length)) await hopAway(G, w.a, -w.face);
  return order.slice(0, group.length);
}
const BAND = [{ key: "singer", name: "singer" }, { key: "guitarist", name: "guitarist" }, { key: "accordionist", name: "accordionist" }];
// The musicians' places at the first fountain (under the arch in rain) and the neighbour's.
function bandPlaces(G, nb) {
  const A = G.pl[0], from = sideAt(G), arch = G.arch;
  return arrange(A.box, A.card, arch ? arch.side : from, 3, { nb, arch });
}
const playersFor = (n, o) => BAND.slice(3 - n).map((m) => ({ ...m, o }));
// A splash of the running water.
const splash = (G, x, y) => puff(G.run, x, y, { n: 4, spread: 12, colour: "#9ad0ff" });
// A hot day: the neighbour cools her hands at the basin, a child splashes.
async function coolOff(G, nb, kid) {
  if (!G.P.cool) return;
  const A = G.pl[0];
  for (const w of [nb, kid].filter(Boolean)) {
    await act(G, [w], 700, 300);
    splash(G, w.x + w.face * 18, A.y - 18);
  }
}
// The second fountain's own neighbour: her place beside it, on its far side
// from the first when there is room (null without a second fountain or room).
function besideB(G) {
  const [A, B] = G.pl;
  if (!B) return null;
  const S = slots(B.box, B.card), far = A.box.x < B.box.x ? "right" : "left", s = S[far].length ? far : S[other(far)].length ? other(far) : null;
  return s && { x: S[s][0], side: s, face: faceOf(s) };
}
// Members at the first fountain's spots and, with a place there, one at the second's; together.
async function comeBoth(G, members, spots, second, o = {}) {
  const b2 = second && besideB(G);
  const [list, [w2]] = await Promise.all([come(G, members, spots, G.pl[0], o), b2 ? come(G, [second], [b2], G.pl[1], o) : []]);
  return [list, w2 ? { ...w2, k: 1 } : null];
}
const HAND = 8; // the reaching hand, in front of a figure's centre
const lampX = (pl, i) => pl.box.x + (LAMP_AT[i] + 1) * 2 + 3;
const pillarX = (pl) => pl.box.x + BOX_W / 2;
const walkTo = (G, w, x) => (Math.abs(w.a.x - x) > 1 ? G.C.walk(w.a, legOf(G.pl[w.k || 0]), x) : true);
// The crew ({ a, x, face, k: the fountain }) walk along the front of their
// basins lamp by lamp in order, in step; at each lamp the hands are over it as
// fn(i) changes it on every fountain. Then back to their places.
async function alongRim(G, crew, order, fn, ms = 640) {
  const d = order.length > 1 && order[1] < order[0] ? -1 : 1, home = crew.map((w) => w.x);
  for (const i of order) {
    await $(together(crew.map((w) => walkTo(G, w, lampX(G.pl[w.k || 0], i) - d * HAND))));
    crew.forEach((w) => G.C.pose(w.a, 8, d));
    fn(i);
    await $(G.C.wait(ms / 2));
    crew.forEach((w) => G.C.pose(w.a, 7, d));
    await $(G.C.wait(ms / 2));
  }
  await $(together(crew.map((w, j) => walkTo(G, w, home[j]))));
  stand(G, crew);
}
// The crew step up to the pillar of their basins, hold the wreath up and it is on, then back.
async function toPillar(G, crew, fn) {
  const at = (w) => { const pl = G.pl[w.k || 0], d = w.x < pillarX(pl) ? 1 : -1; return [pillarX(pl) - d * (HAND + 1), d]; };
  await $(together(crew.map((w) => walkTo(G, w, at(w)[0]))));
  await act(G, crew.map((w) => ({ a: w.a, face: at(w)[1] })), 800, 400);
  fn();
  await act(G, crew.map((w) => ({ a: w.a, face: at(w)[1] })), 1000, 500);
  await $(together(crew.map((w) => walkTo(G, w, w.x))));
  stand(G, crew);
}

// ---- the scenes
const SCENE = {
  async bring(G) {
    const { C } = G, [at] = sides(G, 1);
    if (!at) return;
    const [nb] = await come(G, [{ key: "nbBasket", name: "neighbour" }], [at], G.pl[0]);
    await act(G, [nb], 2600, 500);
    C.swap(nb.a, sprites().nb);
    for (let i = 0; i < 3; i++) { await act(G, [nb], 900, 450); splash(G, nb.x + nb.face * 18, G.pl[0].y - 16); }
    stand(G, [nb]);
    await $(C.wait(1500));
    await go(G, [nb]);
  },
  async greens(G) {
    const [a, b] = sides(G, 2);
    if (!a) return;
    // the coils only while the garland is not yet on; after, they come to tend it
    const coils = G.st.list.some((F) => F.data.stage < 1);
    const [list, w2] = await comeBoth(G, [{ key: coils ? "nbCoil" : "nb", name: "neighbour" }, { key: coils ? "hpCoil" : "hp", name: "helper" }], [a, b].filter(Boolean), { key: coils ? "wmCoil" : "woman", name: "neighbour2" });
    const all = list.concat(w2 || []);
    if (coils) {
      await act(G, all, 4200, 600);
      dress(G, 1);
      await act(G, all, 3000, 600);
      list.forEach((w, i) => G.C.swap(w.a, sprites()[i ? "hp" : "nb"]));
      if (w2) G.C.swap(w2.a, sprites().woman);
    } else await act(G, all, 2400, 600);
    stand(G, all);
    await $(G.C.wait(2000));
    await goBoth(G, list, w2);
  },
  async flowers(G) {
    const spots = sides(G, 3);
    if (!spots.length) return;
    // the baskets only while the flowers are not yet in; after, they come to tend them
    const blooms = G.st.list.some((F) => F.data.stage < 2);
    const [list, w2] = await comeBoth(G, [{ key: blooms ? "nbBasket" : "nb", name: "neighbour" }, { key: "hp", name: "helper" }, { key: "child", name: "child", o: { kid: true } }], spots, { key: blooms ? "wmBasket" : "woman", name: "neighbour2" });
    const [nb, hp, kid] = list;
    if (blooms) {
      await act(G, [kid || nb, nb, hp, w2], 3600);
      dress(G, 2);
      await act(G, [nb, hp, kid, w2], 3200);
    } else await act(G, [nb, hp, kid, w2], 2400);
    await coolOff(G, nb, kid);
    stand(G, list.concat(w2 || []));
    await $(G.C.wait(1500));
    await goBoth(G, list, w2);
  },
  async lamps(G) {
    const spots = sides(G, 3);
    if (!spots.length) return;
    // the wreath only while it is not yet on; after, she comes with plain hands
    const S = sprites(), wreath = G.st.list.some((F) => F.data.stage < 3);
    const [list, w2] = await comeBoth(G, [{ key: wreath ? "nbWreath" : "nb", name: "neighbour" }, { key: "hpCrate", name: "helper" }, { key: "child", name: "child", o: { kid: true } }], spots, { key: wreath ? "wmWreath" : "wmCrate", name: "neighbour2" });
    const [nb, hp, kid] = list;
    if (wreath) {
      await act(G, [nb, w2], 1400, 600);
      // she holds it up at the pillar and it leaves her hands as it goes on; at the second fountain the same
      await toPillar(G, [nb, w2].filter(Boolean), () => {
        dress(G, 3);
        G.C.swap(nb.a, S.nb);
        if (w2) G.C.swap(w2.a, S.wmCrate);
      });
    }
    // the lamps are set one by one where the hands put them, still dark
    const from = Math.min(...G.st.list.map((F) => F.data.set));
    if (from < 6) {
      await alongRim(G, [hp || nb, w2].filter(Boolean), [0, 1, 2, 3, 4, 5].slice(from), (i) => {
        for (const F of G.st.list) setLamps(G.run, F, i + 1);
        diaryMark(G.D, "set", i + 1);
      }, 520);
    } else await act(G, [hp || nb, w2], 2500);
    if (w2) G.C.swap(w2.a, S.woman);
    await coolOff(G, nb, kid);
    await act(G, [kid], 1600);
    stand(G, list.concat(w2 || []));
    await $(G.C.wait(1500));
    await goBoth(G, list, w2);
  },
  async lighting(G) {
    const { nb: at, group } = bandPlaces(G, true), A = G.pl[0];
    let nb = null, w2 = null;
    if (at) [[nb], w2] = await comeBoth(G, [{ key: "nb", name: "neighbour" }], [at], { key: "woman", name: "neighbour2" }, { here: true });
    // she walks along the basin and each lamp comes on as her hand is over it; the second fountain's neighbour the same
    const from = Math.min(...G.st.list.map((F) => F.data.lit));
    if (nb && from < 6) {
      await alongRim(G, [nb, w2].filter(Boolean), [0, 1, 2, 3, 4, 5].slice(from), (i) => {
        for (const F of G.st.list) setLamp(G.run, F, i, true);
        diaryMark(G.D, "lit", i + 1);
      });
    } else if (from < 6) { // no place beside the fountain: they come on slowly by themselves
      for (let i = from; i < 6; i++) { for (const F of G.st.list) setLamp(G.run, F, i, true); diaryMark(G.D, "lit", i + 1); await $(G.C.wait(600)); }
    }
    const band = await come(G, playersFor(group.length, { dry: !!G.arch }), group, A, { slip: G.P.slip });
    await playAt(G, band, G.P.second + 1000);
    await Promise.all([go(G, band.concat(nb || [])), w2 && go(G, [w2], 1)]);
  },
  async serenade(G) {
    const { C } = G, A = G.pl[0], { nb: at, group } = bandPlaces(G, true);
    let nb = null;
    if (at) [nb] = await come(G, [{ key: "nb", name: "neighbour" }], [at], A, { here: true });
    // the child stands beside the neighbour when there is room
    let kid = null;
    if (at) {
      const x = at.x - at.face * SW;
      if (x - HW >= A.card.l && x + HW <= A.card.r && group.every((s) => Math.abs(s.x - x) >= SW)) [kid] = await come(G, [{ key: "child", name: "child", o: { kid: true } }], [{ ...at, x }], A, { here: true });
    }
    let band = await come(G, playersFor(group.length, { dry: !!G.arch }), group, A, { slip: G.P.slip });
    await playAt(G, band, G.P.first);
    await coolOff(G, nb, kid);
    if (G.pl[1] && band.length) {
      if (G.arch) for (const w of band) if (G.look.acc === "umbrella") G.run.wear(w.a.el, sharedArt().umbrella, UMBRELLA_AT[0], UMBRELLA_AT[1], "umbrella");
      band = await onward(G, band, kid || nb);
      if (band.length) await playAt(G, band, G.P.second);
    }
    await $(C.wait(400));
    await go(G, band, G.pl[1] ? 1 : 0);
    await go(G, [kid, nb]);
  },
  async homeward(G) {
    const [a, b] = sides(G, 2);
    if (!a) return;
    const list = await come(G, [{ key: "guitarCased", name: "guitarist" }, { key: "nb", name: "neighbour" }], [a, b].filter(Boolean), G.pl[0], { lag: 1200 });
    await $(G.C.wait(2500));
    await notes(G, [list[0]], 1400);
    await $(G.C.wait(2500));
    await go(G, list);
  },
  async snuff(G) {
    const [a] = sides(G, 1);
    if (!a) return;
    const [[nb], w2] = await comeBoth(G, [{ key: "nb", name: "neighbour" }], [a], { key: "woman", name: "neighbour2" });
    await $(G.C.wait(800));
    // she walks along the basin and each lamp goes out as her hand is over it, from the last
    const left = Math.max(...G.st.list.map((F) => F.data.lit));
    if (left > 0) {
      await alongRim(G, [nb, w2].filter(Boolean), [5, 4, 3, 2, 1, 0].slice(6 - left), (i) => {
        for (const F of G.st.list) setLamp(G.run, F, i, false);
        diaryMark(G.D, "out", 6 - i);
      });
    } else await act(G, [nb, w2], 2400);
    await $(G.C.wait(1800));
    await goBoth(G, [nb], w2);
  },
  async fresh(G) {
    const [a, b] = sides(G, 2);
    if (!a) return;
    const list = await come(G, [{ key: "nbCan", name: "neighbour" }, { key: "elder", name: "elder", o: { speed: 55 } }], [a, b].filter(Boolean), G.pl[0], { lag: 2200 });
    await act(G, [list[0]], 3600, 500);
    splash(G, list[0].x + list[0].face * 22, G.pl[0].y - 20);
    stand(G, [list[0]]);
    if (list[1]) await act(G, [list[1]], 2000, 700);
    await coolOff(G, list[0]);
    stand(G, list);
    await $(G.C.wait(2000));
    await go(G, list);
  },
  visit: (G) => visitors(G, [[{ key: "woman", name: "woman" }, { key: "walker", name: "walker" }], [{ key: "parent", name: "parent" }, { key: "child", name: "child", o: { kid: true } }]][G.n % 2], 75),
  "evening-walk": (G) => visitors(G, [{ key: "woman", name: "woman" }, { key: "walker", name: "walker" }], 55),
  async quiet(G) {
    const [a, b] = sides(G, 2);
    if (!a) return;
    const list = await come(G, [{ key: "nb", name: "neighbour" }, { key: "elder", name: "elder", o: { speed: 50 } }], [a, b].filter(Boolean), G.pl[0], { lag: 2500 });
    await $(G.C.wait(3500));
    if (list[1]) await act(G, [list[1]], 1400, 700);
    await coolOff(G, list[0]);
    stand(G, list);
    await $(G.C.wait(2500));
    await go(G, list.slice().reverse());
  },
};
// Sunday's visitors: to one fountain, a look and a pointing hand, on to the next.
async function visitors(G, members, speed) {
  const A = G.pl[0], { group } = arrange(A.box, A.card, sideAt(G), members.length, { nb: false });
  if (!group.length) return;
  let list = await come(G, members.map((m) => ({ ...m, o: { ...m.o, speed } })), group, A, { slip: G.P.slip });
  await $(G.C.wait(1500));
  await act(G, [list[0]], 1800, 600);
  stand(G, list);
  await coolOff(G, list[0], list.find((w) => w.a.sp === sprites().child));
  stand(G, list);
  if (G.pl[1]) {
    list = await onward(G, list);
    await $(G.C.wait(2200));
    if (list.length) await act(G, [list[list.length - 1]], 1400, 600);
    stand(G, list);
  }
  await $(G.C.wait(800));
  await go(G, list, G.pl[1] ? 1 : 0);
}
// Saturday's dressing, seen: both fountains to the stage, and remembered.
function dress(G, stage) {
  for (const F of G.st.list) setStage(G.run, F, stage);
  diaryMark(G.D, "stage", stage);
}

// ---- one sequence
async function play(run, ctx) {
  const D = diaryOf(run, "bfDate", {}), P = plan(ctx, D.st);
  if (!(await run.settle(1500))) return;
  const st = fountains(run, P, D), n = st.n++;
  // nothing starts under a scroll or a dialog
  if ((n && !(await run.sleep(500))) || !(await run.settle(1500))) return;
  const pl = st.list.map(placeOf).filter(Boolean);
  if (!pl.length) return;
  const G0 = { pl, n, P };
  // the gateway only where the musicians play under it
  const arch = archOn(run, st, { ...P, arch: P.arch && (P.scene === "lighting" || P.scene === "serenade") }, st.list[0], sideAt(G0));
  await castPass(run, { legs: pl[0].card.el ? pl.map(legOf) : null, stand: 6 }, async (C) => {
    await SCENE[P.scene]({ ...G0, C, run, D, st, arch, look: LOOKS.of(ctx) });
  });
  await run.sleep(900);
}

defineSeason({
  id: "brunnenfest-de",
  name: "Brunnenfest",
  since: "0.3.3",
  cultures: ["germany"],
  date: DATE.weekdayOnOrAfter(6, 17, 6),
  region: ["Bavaria"],
  parts: { lead: { days: 0 }, after: { days: 1 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    actor: { name: "the neighbour", select: '[data-sf-actor="neighbour"]' },
    decor: { name: "the fountain", id: "brunnen", min: 1 },
  },
  internals: {
    ART, BF_PAL, FIGS, FOUNT, FOUNT_B, WATER, LAMP_AT, BOX_W, BOX_H, SW, HW, GAP, ARCH_W, sprites,
    sceneOf, plan, slots, arrange, archFor, entryX, chooseCards,
  },
});
} // end of the show's own code
}
