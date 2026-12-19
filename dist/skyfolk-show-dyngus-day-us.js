// Skyfolk 0.3.1, show file "dyngus-day-us": built from src/seasons/dyngus-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "dyngus-day-us";
export const helpers = ["route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, bob, byTop, cardLeg, cardSpots, cast, castPass, cell, defineSeason, edgeLeg, evening, follow, frameHtml, grid, lazyArt, legDir, line, onActor, out, ownCard, pen, pickCard, platforms, puff, px, rise, route, setDecor, setFrame, shown, snowTop, stamp, sway, tint, walkOff, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// dyngus-day-us: Dyngus Day (Polish American communities, Easter Monday: children splash each other with water and tap back with pussy willow branches, by turns; a walk in red and white with willow branches, a polka and a plate of pierogi)
//
// One main day, Easter Monday. Each sequence is one scene on one card:
// before it is light a child creeps up behind a friend with a bucket and is
// tapped back with a pussy willow branch, and the next time round the other
// one throws; by day the water fight goes both ways (a water pistol, the
// bucket, then both branches at once), and four walk the cards in file in
// red and white with willow branches; from the afternoon a couple dances a
// polka and a plate of pierogi goes round. A bucket of willow branches and a
// pail of water stand on the cards all day. The water answers the weather:
// umbrellas and the puddle in the rain, a sprinkle in snow and cold, two
// buckets at once in the heat, a frozen pail when it freezes (the willow
// taps alone), and nothing thrown in a storm.

// ---- colours
const WATER = "#9ad0ff", DEEP = "#5fa8e0";
const DD_PAL = {
  ...PAL, m: "#2f3e5c", h: "#e6c77a", c: "#d9dde3", z: "#a3aab5", t: "#7a4a32", i: "#c9d0d6", x: "#8a939b",
  q: WATER, Q: DEEP, f: "#4fbf5a", p: "#f1e2b8", P: "#d9c08a", j: "#44464f", G: "#a9a9b0", I: "#e4f3fb",
};
// the four, each in everyday early-spring clothes with red and white in them
// (H hair, B a braid, E its tie, C collar or scarf, D a scarf's tail, J the
// jumper or jacket, T the trousers); never a white top over red trousers
const WHO = {
  girl: { H: "b", B: "b", E: "r", C: "w", J: "r", T: "m" },
  boy: { H: "h", C: "r", D: "r", J: "w", T: "a" },
  woman: { H: "a", B: "a", C: "r", D: "r", J: "w", T: "m" },
  man: { H: "G", C: "w", J: "r", T: "j" },
};
const KIDS = ["girl", "boy"];
// the names the four go by on the stage
const NAME = { girl: { name: "girl" }, boy: { name: "boy" }, woman: { name: "woman" }, man: { name: "man" } };
// the willows and the pail on the cards
const THINGS = { id: "dd-things" };

// ---- the props drawn into a figure's frames
// a bucket hanging from a hand at (x, y): handle, rim, the water in it
function bucketAt(P, H, x, y, fill = "q") {
  P(x + 1, y, "k"); H(x, x + 2, y + 1, "i"); P(x + 1, y + 1, fill); H(x, x + 2, y + 2, "x"); P(x + 1, y + 2, "i");
}
// a pussy willow branch upright from (x, y0) to (x, y1), silver catkins on alternate sides
function branchUp(P, V, x, y0, y1) {
  V(x, y1, y0, "t");
  for (let y = y1, k = 0; y < y0 - 1; y += 2, k++) P(x + (k % 2 ? 1 : -1), y, "c");
}
// the branch held out to tap: a twig on a slant from (x, y), up and forward
function branchOut(g, P, x, y, n) {
  line(g, x, y, x + n, y - n, "t");
  P(x + 1, y - 2, "c"); P(x + 2, y, "z"); P(x + n, y - n - 1, "c"); if (n > 2) P(x + 3, y - 1, "z");
}

// ---- a child, facing right, 14 × 15: the body in columns 3-8, room ahead
// for a branch, a bucket or a water pistol and behind for a bucket swung back.
// o: legs [a, b] | "tuck", dy (hunched), sx (shifted: a shake), front/back
// (the arms: a path from the shoulder), laugh, wet (drops on hair and
// jumper), fly (drops shaken off), hold (the prop in the front hand).
const KARM = {
  side: [[2, 1], [2, 2], [2, 3]], up: [[2, 0], [3, -1], [3, -2]], out: [[2, 0], [3, -1]], fwd: [[2, 0], [3, 0], [4, 0]],
  low: [[2, 1], [3, 1], [4, 1]], carry: [[2, 1], [2, 2]], down: [[2, 1], [2, 2], [2, 3]], tap: [[2, 0], [3, -1]],
  back: [[-1, 1], [-2, 1], [-3, 1]], bup: [[-2, 0], [-3, -1], [-3, -2]], bout: [[-2, 0], [-3, -1]],
};
function child(o = {}) {
  const g = grid(14, 15), [P, H, V] = pen(g), dy = o.dy || 0, sx = o.sx || 0, X = (x) => x + sx;
  // the head: hair, face, eye; a braid and its tie behind
  H(X(4), X(6), dy, "H"); H(X(3), X(7), 1 + dy, "H");
  for (let y = 2; y <= 4; y++) { H(X(4), X(7), y + dy, "s"); P(X(3), y + dy, "H"); }
  P(X(6), 3 + dy, "k");
  if (o.laugh) P(X(7), 4 + dy, "d");
  P(X(2), 4 + dy, "B"); P(X(2), 5 + dy, "B"); P(X(1), 6 + dy, "B"); P(X(1), 7 + dy, "E");
  // the collar (or scarf) and its tail, the jumper
  H(X(4), X(7), 5 + dy, "C");
  P(X(2), 6 + dy, "D"); P(X(2), 7 + dy, "D");
  for (let y = 6 + dy; y <= 9; y++) H(X(3), X(7), y, "J");
  // the legs
  H(3, 7, 10, "T");
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(3, 7, 11, "T"); H(3, 4, 12, "T"); H(6, 7, 12, "T"); H(2, 4, 13, "k"); H(6, 8, 13, "k"); }
  else {
    const [a, b] = lg;
    for (let y = 11; y <= 13; y++) { const t = (y - 11) / 2, A = Math.round(a * t), B = Math.round(b * t); H(3 + A, 4 + A, y, "T"); H(6 + B, 7 + B, y, "T"); }
    H(2 + a, 4 + a, 14, "k"); H(6 + b, 8 + b, 14, "k");
  }
  // the arms: sleeve, then the hand
  const arm = (sh, path) => path.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay, i === path.length - 1 ? "s" : "J"));
  const fs = [X(6), 6 + dy], bs = [X(4), 6 + dy];
  if (o.back) arm(bs, KARM[o.back]);
  const fp = KARM[o.front || "side"] || [[0, 0]], hx = fs[0] + fp[fp.length - 1][0], hy = fs[1] + fp[fp.length - 1][1];
  if (o.front !== "none") arm(fs, fp);
  const bp = o.back && KARM[o.back], bx = bp && bs[0] + bp[bp.length - 1][0], by = bp && bs[1] + bp[bp.length - 1][1];
  if (o.hold === "bucket") bucketAt(P, H, hx, hy);
  if (o.hold === "swing") bucketAt(P, H, bx - 1, by + 1);
  if (o.hold === "tipped") { V(hx + 1, hy - 1, hy + 1, "x"); P(hx + 2, hy - 1, "i"); P(hx + 2, hy + 1, "i"); P(hx + 2, hy, "q"); P(hx + 3, hy, "Q"); }
  if (o.hold === "branch") branchUp(P, V, hx + 1, hy + 1, 1 + dy);
  if (o.hold === "tap") branchOut(g, P, hx + 1, hy - 1, 3);
  if (o.hold === "pistol") { H(hx + 1, hx + 3, hy, "f"); P(hx + 1, hy + 1, "f"); P(hx + 2, hy - 1, "f"); }
  if (o.hold === "iced") { P(11, 11, "k"); H(10, 12, 12, "i"); P(11, 12, "I"); H(10, 12, 13, "x"); P(11, 13, "i"); H(10, 12, 14, "x"); }
  // wet: drops on the hair and the jumper; shaken off: drops in the air
  if (o.wet) { P(X(5), dy, "q"); P(X(7), 1 + dy, "q"); P(X(4), 8, "q"); P(X(6), 9, "q"); }
  if (o.fly) { P(0, 2, "q"); P(13, 3, "q"); P(12, 7, "q"); P(0, 9, "q"); }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 tiptoe with the bucket, 9 the swing
// (the bucket back), 10 the throw (the bucket tipped), 11-12 walk with a
// willow branch, 13 the tap, 14 aim (the water pistol, low), 15 soaked, 16
// shaking it off, 17 laugh, 18 peek (stooped), 19 reach, 20 peek at the
// iced-over bucket set down
const CHILD = [
  ...W4.map((legs) => child({ legs })),
  child({ legs: "tuck", front: "up", back: "bup" }),
  child({ legs: [-2, 2], front: "out", back: "bout" }),
  child({}),
  child({ legs: [-1, 1], dy: 1, front: "down", hold: "bucket" }),
  child({ legs: [1, -1], dy: 1, front: "down", hold: "bucket" }),
  child({ legs: [-1, 1], front: "none", back: "back", hold: "swing" }),
  child({ legs: [-1, 1], front: "fwd", hold: "tipped" }),
  child({ legs: [-1, 1], front: "carry", hold: "branch" }),
  child({ legs: [1, -1], front: "carry", hold: "branch" }),
  child({ legs: [-1, 1], front: "tap", hold: "tap" }),
  child({ legs: [-1, 1], front: "low", hold: "pistol" }),
  child({ legs: [-1, 1], dy: 1, front: "out", back: "bout", wet: 1 }),
  child({ legs: [-1, 1], dy: 1, sx: 1, front: "out", back: "bout", wet: 1, fly: 1 }),
  child({ legs: [-1, 1], front: "up", back: "bup", laugh: 1 }),
  child({ dy: 2, sx: 1, front: "down" }),
  child({ front: "fwd" }),
  child({ dy: 2, sx: 1, front: "down", hold: "iced" }),
];
const K = { stand: 6, jump: 4, slip: 5, tiptoe: 7, swing: 9, throw: 10, carry: 11, tap: 13, aim: 14, soaked: 15, shake: 16, laugh: 17, peek: 18, reach: 19, iced: 20 };

// ---- an adult, facing right, 16 × 19 (row 0 free, for the polka's hop):
// the body in columns 4-9, room ahead for the branch, the plate, the hold.
const AARM = {
  side: [[2, 1], [2, 2], [2, 3], [2, 4]], up: [[2, -1], [3, -2], [3, -3]], out: [[2, 0], [3, -1], [4, -1]], fwd: [[2, 0], [3, 0], [4, 0]],
  carry: [[2, 1], [2, 2]], tap: [[2, 0], [3, -1], [4, -2]], bup: [[-2, -1], [-3, -2], [-3, -3]], bout: [[-2, 0], [-3, -1], [-4, -1]],
};
function adult(o = {}) {
  const g = grid(16, 19), [P, H, V] = pen(g), dy = o.dy || 0, sx = o.sx || 0, up = o.up || 0, X = (x) => x + sx, Y = (y) => y - up;
  H(X(5), X(8), Y(1 + dy), "H"); H(X(4), X(9), Y(2 + dy), "H");
  for (let y = 3; y <= 5; y++) { H(X(5), X(8), Y(y + dy), "s"); P(X(4), Y(y + dy), "H"); }
  P(X(7), Y(4 + dy), "k");
  if (o.laugh) P(X(8), Y(5 + dy), "d");
  // long hair down the back (B)
  P(X(3), Y(3 + dy), "B"); P(X(3), Y(4 + dy), "B"); P(X(3), Y(5 + dy), "B"); P(X(4), Y(6 + dy), "B");
  H(X(6), X(7), Y(6 + dy), "s");
  H(X(4), X(9), Y(7 + dy), "C");
  P(X(3), Y(8 + dy), "D"); P(X(3), Y(9 + dy), "D");
  for (let y = 8 + dy; y <= 12; y++) H(X(4), X(9), Y(y), "J");
  H(4, 9, Y(13), "T");
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(4, 9, 14, "T"); H(4, 5, 15, "T"); H(7, 8, 15, "T"); H(3, 5, 16, "k"); H(7, 9, 16, "k"); }
  else {
    const [a, b] = lg;
    for (let y = 14; y <= 17; y++) { const t = (y - 14) / 3, A = Math.round(a * t), B = Math.round(b * t); H(4 + A, 5 + A, Y(y), "T"); H(7 + B, 8 + B, Y(y), "T"); }
    H(3 + a, 5 + a, Y(18), "k"); H(7 + b, 9 + b, Y(18), "k");
  }
  const arm = (sh, path) => path.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay, i === path.length - 1 ? "s" : "J"));
  const fs = [X(8), Y(8 + dy)], bs = [X(5), Y(8 + dy)];
  if (o.back) arm(bs, AARM[o.back]);
  const fp = AARM[o.front || "side"], hx = fs[0] + fp[fp.length - 1][0], hy = fs[1] + fp[fp.length - 1][1];
  arm(fs, fp);
  // both arms forward: the other hand under the first (the dance hold, the plate)
  if (o.both) { P(hx - 2, hy + 2, "J"); P(hx - 1, hy + 2, "s"); }
  if (o.hold === "branch") branchUp(P, V, hx + 1, hy + 1, 2 + dy - up);
  if (o.hold === "tap") branchOut(g, P, hx + 1, hy - 1, 3);
  if (o.wet) { P(X(6), Y(1 + dy), "q"); P(X(8), Y(2 + dy), "q"); P(X(5), Y(10), "q"); P(X(8), Y(11), "q"); }
  if (o.fly) { P(1, 3, "q"); P(15, 4, "q"); P(14, 9, "q"); P(1, 11, "q"); }
  return out(g);
}
// 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 walk with a willow branch, 9 the
// tap, 10 the hold (both arms forward: the dance hold, the plate), 11 the
// polka's hop (the hold, a pixel up, feet apart), 12 soaked, 13 shaking it
// off, 14 laugh, 15 reach
const ADULT = [
  ...W4.map((legs) => adult({ legs })),
  adult({ legs: "tuck", front: "up", back: "bup" }),
  adult({ legs: [-2, 2], front: "out", back: "bout" }),
  adult({}),
  adult({ legs: [-1, 1], front: "carry", hold: "branch" }),
  adult({ legs: [1, -1], front: "carry", hold: "branch" }),
  adult({ legs: [-1, 1], front: "tap", hold: "tap" }),
  adult({ front: "fwd", both: 1 }),
  adult({ legs: [-1, 1], up: 1, front: "fwd", both: 1 }),
  adult({ legs: [-1, 1], dy: 1, front: "out", back: "bout", wet: 1 }),
  adult({ legs: [-1, 1], dy: 1, sx: 1, front: "out", back: "bout", wet: 1, fly: 1 }),
  adult({ legs: [-1, 1], front: "up", back: "bup", laugh: 1 }),
  adult({ front: "fwd" }),
];
const A = { stand: 6, jump: 4, carry: 7, tap: 9, hold: 10, hop: 11, soaked: 12, shake: 13, laugh: 14, reach: 15 };

// ---- the things on the cards
// The bucket the willows stand in (11 × 20; the branches above it are a
// picture of their own, TWIGS, so they can sway about its rim): 0, 1 snow on the rim.
function wbucket(snow) {
  const g = grid(11, 20), [P, H] = pen(g);
  H(1, 9, 13, "i"); H(1, 9, 14, "x");
  for (let y = 15; y <= 18; y++) { H(2, 8, y, "i"); P(2, y, "x"); P(8, y, "x"); }
  H(3, 7, 16, "x"); H(3, 7, 19, "x");
  if (snow) { H(1, 3, 12, "n"); H(7, 9, 12, "n"); }
  return out(g);
}
const WILLOWS = [wbucket(false), wbucket(true)];
// Four pussy willow branches fanning from the rim (11 × 13), silver catkins
// up each twig: 0 dry, 1 beaded with rain, 2 a pinch of snow on the catkins.
const TWIG_TIPS = [[1, 3], [4, 0], [7, 1], [10, 4]], TWIG_FOOT = [4, 5, 5, 6];
function twigs(f) {
  const g = grid(11, 13), [P] = pen(g);
  TWIG_TIPS.forEach(([tx, ty], i) => {
    const bx = TWIG_FOOT[i];
    line(g, bx, 12, tx, ty, "t");
    for (const [k, s] of [[0, 0.1], [1, 0.36], [2, 0.62]]) {
      const x = Math.round(tx + (bx - tx) * s), y = Math.round(ty + (12 - ty) * s), side = (i + k) % 2 ? 1 : -1;
      P(x + side, y, "n"); P(x + side, y + 1, "c");
      if (f === 1 && k === 1) P(x + side, y + 2, "q");
    }
    if (f === 2) { P(tx, ty - 1, "n"); P(tx + (i % 2 ? 1 : -1), ty - 1, "n"); }
  });
  return out(g);
}
const TWIGS = [0, 1, 2].map(twigs);
// The pail of water left on a card (7 × 7): 0 empty, 1 full, 2 brimming
// (rain), 3 heaped with snow, 4 iced over.
const PAIL_BODY = [".xiiix.", ".xiiix.", ".xiiix.", "..xxx.."];
const PAIL = [
  ["..kkk..", ".k...k.", "ixxxxxi", ...PAIL_BODY],
  ["..kkk..", ".k...k.", "iQQnQQi", ...PAIL_BODY],
  ["..kkk..", ".kqqqk.", "iQQnQQi", ".xiiixq", ".xiiix.", ".xiiixq", "..xxx.."],
  ["..nnn..", ".nnnnn.", "innnnni", ...PAIL_BODY],
  ["..kkk..", ".k...k.", "iIgnIgi", ...PAIL_BODY],
];
// The water: the sheet leaving the bucket, the arc, the crown at the hit (16 × 10).
const SPLASH = [
  ["................", "................", "................", "..qq............", ".qQQq...........", "qQqQQq..........", ".qQQq...........", "..q.Q...........", "................", "................"],
  ["................", "................", "......q..q......", "..qqqqQqqqq.q...", ".qQQQQQQQQQqq.q.", "qQQqQQqQQQQQqq..", ".qqQqqQqqQqq....", "...Q...q..Q.....", "................", "................"],
  ["..q....Q....q...", "...Q...q...Q....", "q...q..Q..q...q.", ".Q..qQ.Q.Qq..Q..", "..qQQqQQQqQQq...", "...qQQQQQQQq....", "....qqQQQqq.....", ".....Q.q.Q......", "................", "................"],
];
const DROP = [["qQ", "QQ"]];
// The plate of pierogi (9 × 4): 4, 3, 2, 1 pierogi, pale half-moons with a pinched edge.
const PIEROGI = [[3, 0], [0, 1], [3, 1], [6, 1]];
function plate(n) {
  const g = grid(9, 4), [P, H] = pen(g);
  H(0, 8, 3, "n"); P(0, 3, "z"); P(8, 3, "z");
  // the bottom three first, then the one on top; the last taken first
  [1, 2, 3, 0].slice(0, n).forEach((k) => { const [x, y] = PIEROGI[k]; P(x + 1, y, "p"); H(x, x + 2, y + 1, "p"); P(x + 1, y + 1, "P"); });
  return out(g);
}
const PLATE = [4, 3, 2, 1].map(plate);
// The notes of the music (5 × 6): two shapes, no letters.
const NOTE = [
  ["..rr.", "..r.r", "..r..", "..r..", "rrr..", "rrr.."],
  [".rrrr", ".r..r", ".r..r", ".r..r", "rr.rr", "rr.rr"],
];

// ---- the art
const fig = (frames, who) => ({ frames: tint(frames, WHO[who]), pal: DD_PAL });
const ART = {
  girl: fig(CHILD, "girl"), boy: fig(CHILD, "boy"), woman: fig(ADULT, "woman"), man: fig(ADULT, "man"),
  childSnow: { frames: snowTop(tint(CHILD, { H: "b", J: "r", C: "w", T: "m" }), { rel: true }), pal: DD_PAL, ring: false },
  adultSnow: { frames: snowTop(tint(ADULT, { H: "a", J: "r", C: "w", T: "m" }), { rel: true }), pal: DD_PAL, ring: false },
  willows: { frames: WILLOWS, pal: DD_PAL }, twigs: { frames: TWIGS, pal: DD_PAL }, pail: { frames: PAIL, pal: DD_PAL },
  splash: { frames: SPLASH, pal: DD_PAL, ring: false }, drop: { frames: DROP, pal: DD_PAL, ring: false },
  plate: { frames: PLATE, pal: DD_PAL }, note: { frames: NOTE, pal: DD_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes in turn in each cell of the day (the small hours, dawn,
// morning, afternoon, dusk, the evening); the sequences of a window go round them.
const CYCLE = [["sneak"], ["sneak", "splash"], ["splash", "parade"], ["splash", "parade", "polka", "pierogi"], ["splash", "polka", "pierogi"], ["splash", "polka", "pierogi"]];
const sceneOf = (ctx) => CYCLE[cell(ctx)];
// What the water does in this weather, first match: nothing thrown in wild
// weather (everyone hurries), the pail frozen when it freezes (the willow
// taps alone), the water pistol under umbrellas, a sprinkle in snow and the
// cold, two buckets at once in the heat, else the full bucket.
function waterOf(ctx) {
  if (WILD(ctx.family)) return "none";
  if (ctx.band === "freezing") return "ice";
  if (ctx.family === "rain") return "pistol";
  if (ctx.family === "snow" || ctx.band === "cold") return "sprinkle";
  if (ctx.band === "hot") return "double";
  return "full";
}
// One sequence: st = { n (the sequence in this window), flip (0 or 1, the
// window's first thrower), sp and sn (splash and sneak scenes so far) },
// kept in memory for the window only; narrow: a phone's width. first: the
// child who throws first (0 the girl, 1 the boy), counted per scene, so the
// two take turns each time the same scene comes round, within the window too.
function beatOf(ctx, st = {}, narrow = false) {
  const list = sceneOf(ctx), n = st.n || 0, water = waterOf(ctx), dash = water === "none", f = ctx.family, wind = windOf(ctx);
  const scene = list[n % list.length], played = scene === "sneak" ? st.sn || 0 : scene === "splash" ? st.sp || 0 : n;
  return {
    scene, first: (played + (st.flip || 0)) % 2, water, dash,
    // the soaked one stamps in a puddle at the other: just after the rain, or in it
    stamp: ctx.wet > 0 && ctx.band !== "freezing" && !dash,
    pail: f === "snow" ? 3 : water === "ice" ? 4 : f === "rain" || ctx.wet > 0 ? 2 : 1,
    willows: f === "snow" ? 2 : f === "rain" || f === "storm" ? 1 : 0,
    wind, drift: wind === 2,
    shiver: ctx.band === "cold",
    adult: scene === "splash" && (st.sp || 0) % 2 === 1 && !narrow,
    passer: (st.sp || 0) % 4 === 1 ? "woman" : "man",
    walkers: narrow ? ["woman", "girl", "boy"] : ["man", "woman", "girl", "boy"],
    notes: narrow ? 2 : 3,
    slow: f === "rain" ? 4 / 3 : 1,
  };
}
// the least card width each scene plays on, px
const NEED = { sneak: 150, splash: 150, parade: 120, polka: 170, pierogi: 140 };
// the cast of each scene when it only hurries past, and along the bottom of the screen
const DASH = { sneak: ["girl", "boy"], splash: ["boy", "girl"], parade: ["man", "woman", "girl", "boy"], polka: ["man", "woman"], pierogi: ["woman", "girl"] };
const STROLL = { sneak: ["boy", "girl"], splash: ["girl", "boy"], parade: ["woman", "girl", "boy"], polka: ["man", "woman"], pierogi: ["woman", "boy"] };

// ---- the stage: at most STAGE px in the middle of the card
const PAD = 16, STAGE = 260;
function stageLeg(card, d) {
  const L = cardLeg(card, d, PAD), lo = Math.min(L.x0, L.x1), w = Math.abs(L.x1 - L.x0), s = Math.min(w, STAGE), o = Math.round((w - s) / 2);
  return { ...L, x0: d > 0 ? lo + o : lo + o + s, x1: d > 0 ? lo + o + s : lo + o };
}

// ---- the willows and the pail: one decoration for the window, the willows
// on one card and the pail on a neighbour, set to the weather each sequence
function thingsOn(run, S, P, cards, first) {
  const st = run.dd;
  if (!st.things || st.things.dead) {
    const other = first && pickCard(cards.filter((c) => c.el !== first.el), 60, {});
    const spots = [first && { el: first.el, frac: 0.78, kind: "willows" }, other && { el: other.el, frac: 0.3, kind: "pail" }].filter(Boolean);
    if (!spots.length) return null;
    st.things = cardSpots(run, THINGS.id, spots, {
      h: S.willows.h + 4,
      sprite: (box) => S[box.data.spots.find((s) => s.el === box.card.el).kind],
      drawn: (box, s) => {
        if (s.kind !== "willows") return;
        box.el.insertAdjacentHTML("beforeend", frameHtml(S.twigs, s.tw || 0, s.x0 - box.x, box.h - S.willows.h, { cls: "dd-tw", foot: true }));
        sway(box.el.querySelector(".dd-tw"), box.data.wind, { k: 0.7, origin: "50% 100%" });
      },
    });
  }
  const d = st.things;
  for (const s of d.data.spots) {
    if (s.kind === "willows") { s.frame = P.willows === 2 ? 1 : 0; s.tw = P.willows; } else s.frame = P.pail;
  }
  d.data.wind = P.wind;
  setDecor(d, "key", `${P.pail}-${P.willows}-${P.wind}`);
  return d;
}
const spotFor = (d, kind, el) => (d && !d.dead ? d.data.spots.find((s) => s.kind === kind && (!el || s.el === el)) : null);

// ---- the people
function actor(X, who, o = {}) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1, kid = KIDS.includes(who);
  const a = C.actor(S[who], NAME[who].name, {
    speed: (o.speed || (kid ? 52 : 48)) * k, cycle: (o.cycle || 480) / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: kid ? [7, -12] : [8, -12], strips: { snow: kid ? S.childSnow : S.adultSnow }, glow: 90, mouth: kid ? [3, 8] : [3, 10] }),
  });
  a.kid = kid;
  return a;
}
const F_OF = (a) => (a.kid ? K : A);
const hold = (X, a, f, ms, d = a.d) => $(X.C.hold([[a, f, d]], ms, 300));
// a walk on the scene's leg; on ice, one slip on the first long walk of the sequence
const walkTo = (X, a, x, slip = true) => $(walkRoute(X.C, [X.L], { a, g: 0 }, 0, x, { slip: () => slip && X.slip.left && !(X.slip.left = false) }));
const goOff = async (X, a, d) => { await walkTo(X, a, d === legDir(X.L) ? X.L.x1 : X.L.x0, false); return $(X.C.exit(a, d)); };
const face = (a, b) => (b.x >= a.x ? 1 : -1);

// drips off a soaked figure for about 3 s (six ticks)
function drips(X, a) {
  let t = 0;
  follow(X.run, a.el, (pos) => {
    if (!pos || ++t > 6 || !shown(a.el)) return;
    puff(X.run, pos.x + (Math.random() * 10 - 5), pos.y - 8, { n: 1 + (Math.random() < 0.5 ? 1 : 0), spread: 4, colour: WATER, dy: 7, ms: 500, fixed: X.fixed });
  }, 500);
}
// the water from a's bucket onto b: the sheet leaving, the arc, the crown,
// drops at the hit (drifting downwind in the wind)
async function bucketThrow(X, a, b) {
  const { C, S, run, P } = X;
  const from = onActor(a, [26, 14]), to = onActor(b, [13, 22]);
  const el = await C.toss(S.splash, 1, from, to, 10, 380, { wait: 140, f0: 0, keep: true, attrs: `data-dd="splash"${X.fixed ? " data-sf-fixed" : ""}` });
  if (!el) return false;
  if (a.d < 0) el.firstChild.style.transform = "scaleX(-1)";
  setFrame(el, S.splash, 2);
  puff(run, to.x, to.y - 10, { n: 7, spread: 16, colour: DEEP, dx: P.drift ? 10 : 0, dy: -4, ms: 520, fixed: X.fixed });
  run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: "ease-in", fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  return true;
}
// three drops from a's water pistol at b
async function squirt(X, a, b, n = 3) {
  const { C, S } = X;
  C.pose(a, K.aim, face(a, b));
  await $(C.wait(250));
  for (let i = 0; i < n; i++) {
    const from = onActor(a, [28, 14]), to = onActor(b, [14, 18]);
    if (!(await C.toss(S.drop, 0, from, to, 4, 240, { attrs: `data-dd="drop"${X.fixed ? " data-sf-fixed" : ""}` }))) return false;
    puff(X.run, to.x, to.y - 2, { n: 2, spread: 6, colour: DEEP, ms: 360, fixed: X.fixed });
  }
  return true;
}
// soaked: hunched, drips, shaken off (not in the heat: arms up at once), a
// shiver in the cold, then a laugh
async function soak(X, b, o = {}) {
  const { C, run, P } = X, F = F_OF(b);
  drips(X, b);
  if (o.light) { await hold(X, b, F.soaked, 600); C.pose(b, F.stand); return true; }
  if (P.water === "double") return hold(X, b, F.laugh, 1000);
  await $(C.hold([[b, [F.soaked, F.shake, F.soaked, F.shake], b.d]], 1200, 300));
  if (P.shiver) { bob(run, b, [0, -1, 1, -1, 0], 500, "X"); await $(C.wait(500)); }
  await hold(X, b, F.laugh, 900);
  C.pose(b, F.stand);
  return true;
}
// the puddle stamp: a jumps in the puddle and splashes b
async function stamp(X, a, b) {
  const { C, run } = X, dir = face(a, b);
  await $(C.jump(a, a.x, a.y, 12, K.jump, 420));
  C.land(a);
  puff(run, a.x + dir * 6, a.y - 2, { n: 6, spread: 10, colour: DEEP, dx: dir * 22, dy: -6, ms: 520, fixed: X.fixed });
  await $(C.wait(250));
  return soak(X, b, { light: true });
}
// a throws at b, the way the weather allows; → true when played
async function douse(X, a, b) {
  const { C, P } = X;
  if (P.water === "pistol" || P.water === "sprinkle") { await $(squirt(X, a, b)); return soak(X, b, { light: P.water === "sprinkle" }); }
  await hold(X, a, K.swing, 420, face(a, b));
  C.pose(a, K.throw);
  if (P.water === "ice") {
    // the pail is frozen: nothing comes out; both stoop to look
    await $(C.wait(800));
    await $(C.hold([[a, K.iced, face(a, b)], [b, K.peek, face(b, a)]], 1600, 1600));
    return $(C.hold([[a, K.laugh, face(a, b)], [b, K.laugh, face(b, a)]], 800, 800));
  }
  await $(bucketThrow(X, a, b));
  // in the wind the water drifts and comes back on the thrower too
  const both = P.drift ? [soak(X, a)] : [];
  await Promise.all([soak(X, b), ...both, C.wait(450).then((ok) => ok && C.pose(a, K.stand))]);
  return true;
}
// the willow taps: b taps a twice; a hops, laughing
async function tapBack(X, b, a) {
  const { C } = X;
  await Promise.all([
    $(C.hold([[b, [K.tap, K.carry, K.tap, K.carry], face(b, a)]], 1600, 400)),
    (async () => {
      for (let i = 0; i < 2; i++) {
        await $(C.wait(300));
        await $(C.jump(a, a.x, a.y, 8, K.laugh, 360));
        C.land(a);
      }
    })(),
  ]);
  return $(C.hold([[a, K.laugh, face(a, b)], [b, K.laugh, face(b, a)]], 900, 900));
}

// ---- the scenes (each on the scene's card leg)
const SCENES = {
  // before it is light: one child creeps up with the bucket; the soaked one
  // taps back with a willow branch; next time the other one throws
  sneak: async (X) => {
    const { C, P, L, d, run } = X, at = (f) => L.x0 + (L.x1 - L.x0) * f;
    const thrower = actor(X, KIDS[P.first]), target = actor(X, KIDS[1 - P.first]);
    // the target stops to look at the willows when they stand on this card
    const wl = spotFor(X.things, "willows", X.card.el);
    const stop = wl && wl.cx ? Math.min(Math.max(wl.cx - d * 22, Math.min(at(0.5), at(0.9))), Math.max(at(0.5), at(0.9))) : at(0.66);
    target.carry = K.carry;
    await $(C.drop(target, L, L.x0, d));
    await walkTo(X, target, stop, false);
    target.carry = null;
    C.pose(target, K.stand, d);
    await $(C.wait(400));
    await $(C.drop(thrower, L, L.x0, d));
    const bucket = P.water !== "pistol" && P.water !== "sprinkle";
    if (bucket) thrower.carry = K.tiptoe;
    thrower.speed = 28;
    thrower.cycle = 640;
    await walkTo(X, thrower, stop - d * 34);
    thrower.carry = null;
    C.pose(thrower, K.stand, d);
    await douse(X, thrower, target);
    if (P.stamp && P.water !== "ice") await stamp(X, target, thrower);
    C.pose(target, K.stand, -d);
    await $(C.wait(300));
    await tapBack(X, target, thrower);
    target.carry = K.carry;
    await Promise.all([goOff(X, target, d), C.wait(300).then((ok) => ok && goOff(X, thrower, d))]);
  },
  // by day: a water fight on equal terms, then willow against willow; every
  // second time a grown-up walks through and gets it from both sides
  splash: async (X) => {
    const { C, P, L, d, run } = X, mid = (L.x0 + L.x1) / 2;
    const a = actor(X, KIDS[P.first]), b = actor(X, KIDS[1 - P.first]);
    a.carry = K.carry; b.carry = K.carry;
    await Promise.all([
      $(C.drop(a, L, L.x0, d)).then(() => walkTo(X, a, mid - d * 22)),
      C.wait(400).then((ok) => $(ok && C.drop(b, L, L.x1, -d))).then(() => walkTo(X, b, mid + d * 22, false)),
    ]);
    a.carry = null; b.carry = null;
    C.pose(a, K.stand, d); C.pose(b, K.stand, -d);
    await $(C.wait(400));
    if (P.water === "double") {
      // the heat: both bring a full bucket and throw at once
      await Promise.all([hold(X, a, K.swing, 420, d), hold(X, b, K.swing, 420, -d)]);
      C.pose(a, K.throw, d); C.pose(b, K.throw, -d);
      await Promise.all([bucketThrow(X, a, b), bucketThrow(X, b, a)]);
      await Promise.all([soak(X, a), soak(X, b)]);
    } else if (P.water === "full") {
      // the pistol, answered with the full bucket
      await $(squirt(X, a, b));
      await soak(X, b, { light: true });
      await douse(X, b, a);
    } else if (P.water === "pistol") {
      // under umbrellas: the pistol, answered with the puddle
      await $(squirt(X, a, b));
      await soak(X, b, { light: true });
      await stamp(X, b, a);
    } else if (P.water === "sprinkle") {
      await $(squirt(X, a, b));
      await soak(X, b, { light: true });
      await $(squirt(X, b, a));
      await soak(X, a, { light: true });
    } else await douse(X, a, b);
    if (P.stamp && P.water !== "pistol" && P.water !== "ice") await stamp(X, a, b);
    C.pose(a, K.stand, d); C.pose(b, K.stand, -d);
    await $(C.wait(300));
    // willow against willow, both at once, a step closer
    a.carry = K.carry; b.carry = K.carry;
    await Promise.all([walkTo(X, a, mid - d * 13, false), walkTo(X, b, mid + d * 13, false)]);
    a.carry = null; b.carry = null;
    await $(C.hold([[a, [K.tap, K.carry], d], [b, [K.carry, K.tap], -d]], 1800, 450));
    await $(C.hold([[a, K.laugh, d], [b, K.laugh, -d]], 900, 900));
    C.pose(a, K.stand, d); C.pose(b, K.stand, -d);
    if (P.adult) {
      // a grown-up walks through the middle with a branch, gets squirted from
      // both sides (only a sprinkle: never the bucket), taps both lightly
      await Promise.all([walkTo(X, a, mid - d * 26, false), walkTo(X, b, mid + d * 26, false)]);
      C.pose(a, K.stand, d); C.pose(b, K.stand, -d);
      const g = actor(X, P.passer);
      g.carry = A.carry;
      await $(C.drop(g, L, L.x0, d));
      await walkTo(X, g, mid, false);
      g.carry = null;
      C.pose(g, A.stand, d);
      if (P.water !== "ice") {
        await Promise.all([squirt(X, a, g, 2), C.wait(200).then((ok) => ok && squirt(X, b, g, 2))]);
        await soak(X, g);
      }
      await hold(X, g, A.tap, 600, -d);
      await hold(X, g, A.tap, 600, d);
      C.pose(a, K.laugh, d); C.pose(b, K.laugh, -d);
      g.carry = A.carry;
      await goOff(X, g, d);
      C.pose(a, K.stand, d); C.pose(b, K.stand, -d);
    }
    a.carry = K.carry; b.carry = K.carry;
    await Promise.all([goOff(X, a, -d), C.wait(300).then((ok) => ok && goOff(X, b, d))]);
  },
  // the couple's polka: arms joined, they gallop along the card, swap sides
  // with a small jump and gallop back, twice; the children clap; notes rise
  polka: async (X) => {
    const { C, S, P, L, d, run } = X, at = (f) => L.x0 + (L.x1 - L.x0) * f;
    const man = actor(X, "man"), woman = actor(X, "woman");
    const kids = KIDS.map((k) => actor(X, k));
    // the children come in first and stand at the near end
    await Promise.all(kids.map((k, i) => C.wait(i * 300).then((ok) => $(ok && C.drop(k, L, L.x0, d))).then(() => walkTo(X, k, at(0.04 + i * 0.12), false)).then(() => C.pose(k, K.stand, d))));
    await Promise.all([
      $(C.drop(man, L, L.x1, -d)).then(() => walkTo(X, man, at(0.5), false)),
      C.wait(350).then((ok) => $(ok && C.drop(woman, L, L.x1, -d))).then(() => walkTo(X, woman, at(0.5) + d * 18, false)),
    ]);
    C.pose(man, A.hold, d); C.pose(woman, A.hold, -d);
    // the music: notes rise above the children's end of the card while they dance
    const on = { go: true };
    const music = (async () => {
      for (let i = 0; on.go && !C.halted && !run.dead; i++) {
        const k = kids[i % 2];
        if (k.el.isConnected && shown(k.el)) rise(run, k.el, S.note, k.w / 2 + (i % 3) * 4 - 4, 10, { frame: i % 2, up: 16, ms: 1800, dx: d * 6, cls: "dd-note" });
        if (!(await run.sleep(1800 / P.notes))) return;
      }
    })();
    // the children clap along (a laugh, arms up, and down again)
    const clapping = Promise.all(kids.map(async (k, i) => {
      for (let t = i; on.go; t++) {
        C.pose(k, t % 2 ? K.laugh : K.stand, d);
        if (t % 2) bob(run, k, [0, -2, 0], 300);
        if (!(await C.wait(340))) return;
      }
    }));
    const pace = 46 / P.slow, step = 300 * P.slow;
    const gallop = async (x1) => {
      const dx = x1 - man.x, ms = (Math.abs(dx) / pace) * 1000;
      C.cycle(man, A.hold, 2, step * 2, man.d); C.cycle(woman, A.hold, 2, step * 2, woman.d);
      const m0 = man.x, w0 = woman.x;
      man.x += dx; woman.x += dx;
      return (await Promise.all([C.move(man.el, [C.at(man, m0, man.y), C.at(man, man.x, man.y)], ms), C.move(woman.el, [C.at(woman, w0, woman.y), C.at(woman, woman.x, woman.y)], ms)])).every(Boolean);
    };
    const swap = async () => {
      const mx = man.x, wx = woman.x;
      const ok = await Promise.all([C.jump(man, wx, man.y, 10, A.hop, 420), C.jump(woman, mx, woman.y, 10, A.hop, 420)]);
      C.land(man); C.land(woman);
      C.pose(man, A.hold, -man.d); C.pose(woman, A.hold, -woman.d);
      return ok.every(Boolean);
    };
    try {
      const far = at(0.94) - d * 18, near = at(0.44);
      for (let r = 0; r < 2; r++) {
        if (!(await gallop(far))) return;
        if (!(await swap())) return;
        if (!(await gallop(near))) return;
        if (!(await swap())) return;
      }
    } finally { on.go = false; }
    await Promise.all([music, clapping]);
    C.pose(man, A.laugh, man.d); C.pose(woman, A.laugh, woman.d);
    kids.forEach((k) => C.pose(k, K.laugh, d));
    await $(C.wait(800));
    await Promise.all([goOff(X, man, d), C.wait(200).then((ok) => ok && goOff(X, woman, d)), ...kids.map((k, i) => C.wait(500 + i * 250).then((ok) => ok && goOff(X, k, d)))]);
  },
  // a plate of pierogi passed round: the woman stops mid-card, each comes up,
  // takes one and nibbles; all walk off
  pierogi: async (X) => {
    const { C, S, L, d, run } = X, mid = (L.x0 + L.x1) / 2;
    const woman = actor(X, "woman");
    const plateBox = wearFrame(woman.el, S.plate, Math.round(26 - S.plate.w / 2), Math.round(17 - S.plate.h + 2), "plate", 0);
    woman.still = A.hold;
    await $(C.drop(woman, L, L.x0, d));
    await walkTo(X, woman, mid - d * 14);
    C.pose(woman, A.hold, d);
    const takers = ["girl", "boy", "man"];
    const done = [];
    for (let i = 0; i < takers.length; i++) {
      const t = actor(X, takers[i]), F = F_OF(t);
      await $(C.drop(t, L, L.x1, -d));
      await walkTo(X, t, mid + d * (t.kid ? 22 : 26), false);
      await hold(X, t, F.reach, 700, -d);
      setFrame(plateBox, S.plate, i + 1);
      C.pose(t, F.stand, -d);
      bob(run, woman, [0, 1, 0], 300);
      await walkTo(X, t, mid + d * (44 + i * 14), false);
      C.pose(t, F.stand, -d);
      bob(run, t, [0, -2, 0, -2, 0], 900);
      done.push(t);
      await $(C.wait(500));
    }
    await $(C.wait(600));
    await Promise.all([goOff(X, woman, d), ...done.map((t, i) => C.wait(300 + i * 300).then((ok) => ok && goOff(X, t, d)))]);
  },
};
// wild weather: nothing thrown and no stops; the scene's cast hurries over
// the card, the children waving their branches
async function dash(X) {
  const { C, L, d, P } = X;
  await Promise.all(DASH[P.scene].map((who, i) => C.wait(i * 600).then(async (ok) => {
    if (!ok) return false;
    const a = actor(X, who);
    a.carry = a.kid ? K.carry : P.scene === "parade" ? A.carry : null;
    await $(C.drop(a, L, L.x0, d));
    return goOff(X, a, d);
  })));
}
// the walk: the cast on the route over the cards, in file, the adults in
// front; without cards along the bottom of the screen
function parade(run, X0) {
  return castPass(run, { side: X0.d, stand: K.stand }, async (C, legs) => {
    const X = { ...X0, C };
    const who = X.P.walkers, lag = 900;
    if (!legs) return strollOf(X, who);
    await Promise.all(who.map((k, i) => C.wait(i * lag).then(async (ok) => {
      if (!ok) return false;
      const a = actor(X, k, { speed: 44 });
      a.carry = a.kid ? K.carry : A.carry;
      return walkOff(C, legs, { a }, { slip: () => (X.slip.left ? !(X.slip.left = false) : false) });
    })));
  });
}
// no card for the sneak or the splash (fewer than two platforms, or none wide
// enough): the two children meet mid-screen along the bottom edge for one
// throw, the way the weather allows, and the taps back, then walk on together
async function edgeSplash(X) {
  const { C, P, L, d } = X, mid = innerWidth / 2;
  const a = actor(X, KIDS[P.first]), b = actor(X, KIDS[1 - P.first]);
  a.speed = b.speed = Math.max(a.speed, innerWidth / 10);
  a.carry = b.carry = K.carry;
  C.place(a, L.x0, L.y, d); C.place(b, L.x1, L.y, -d);
  await Promise.all([walkTo(X, a, mid - d * 22), C.wait(300).then((ok) => $(ok) && walkTo(X, b, mid + d * 22, false))]);
  a.carry = b.carry = null;
  C.pose(a, K.stand, d); C.pose(b, K.stand, -d);
  await $(C.wait(300));
  await douse(X, a, b);
  C.pose(b, K.stand, -d);
  await $(C.wait(300));
  await tapBack(X, b, a);
  a.carry = b.carry = K.carry;
  await Promise.all([walkTo(X, b, L.x1, false), C.wait(300).then((ok) => $(ok) && walkTo(X, a, L.x1, false))]);
}
// no card to stand on: the scene's people along the bottom of the screen
function strollOf(X, list) {
  const { C, d } = X;
  return Promise.all(list.map((k, i) => C.wait(i * 1100).then((ok) => {
    if (!ok) return false;
    const a = actor(X, k, { speed: 44 });
    if (a.kid) a.carry = K.carry;
    else if (X.P.scene === "pierogi") { wearFrame(a.el, X.S.plate, Math.round(26 - X.S.plate.w / 2), Math.round(17 - X.S.plate.h + 2), "plate", 0); a.still = A.hold; }
    else if (X.P.scene === "parade") a.carry = A.carry;
    return C.stroll(a, d, 12000);
  })));
}

// ---- one sequence: one scene on one card (the walk over several)
async function show(run, ctx) {
  const S = sprites(), st = run.dd || (run.dd = { n: 0, flip: Math.random() < 0.5 ? 0 : 1, sp: 0, sn: 0, things: null });
  const narrow = innerWidth < 500, P = beatOf(ctx, st, narrow), d = st.n % 2 ? -1 : 1;
  st.n++;
  if (P.scene === "splash") st.sp++;
  if (P.scene === "sneak") st.sn++;
  const look = LOOKS.of(ctx);
  const X0 = { run, S, ctx, P, look, d, st, slip: { left: !!look.slip } };
  if (!(await run.settle(1500))) return;
  const pass = DECOR.forPass(run.owner), own = ownCard(run), need = NEED[P.scene];
  const pick = (w, avoid = []) => pickCard(pass, w, { own, avoid, room: 64 });
  // the sneak plays by the willows when their card fits
  const wl = spotFor(st.things, "willows");
  const home = P.scene === "sneak" && wl ? pickCard(pass.filter((c) => c.el === wl.el), need, { own, room: 64 }) : null;
  const card = home || pick(need, st.last ? [st.last] : []) || pick(need);
  // the willows and the pail, once a window: by the first scene's card, or on the stand-in cards
  const deco = DECOR.forDecor(run.owner);
  X0.things = thingsOn(run, S, P, deco, (card && deco.find((c) => c.el === card.el)) || byTop(deco)[0] || null);
  if (P.scene === "parade") { await parade(run, X0); return run.sleep(1200); }
  if (!card) {
    const water = !P.dash && (P.scene === "sneak" || P.scene === "splash");
    await castPass(run, { side: d, legs: null }, (C) => (water ? edgeSplash({ ...X0, C, L: edgeLeg(d, 30), fixed: true }) : strollOf({ ...X0, C }, STROLL[P.scene])));
    return run.sleep(1200);
  }
  st.last = card.el;
  const L = stageLeg(card, d);
  await castPass(run, { side: d, legs: [L], stand: K.stand }, (C) => {
    const X = { ...X0, C, L, card };
    return P.dash ? dash(X) : SCENES[P.scene](X);
  });
  await run.sleep(1200);
}

defineSeason({
  id: "dyngus-day-us",
  name: "Dyngus Day",
  since: "0.3.2",
  cultures: ["usa"],
  region: "Polish American communities",
  date: DATE.westernEaster(1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the willows and the pail", id: "dd-things", min: 1 },
  },
  internals: {
    ART, sprites, DD_PAL, WHO, KIDS, CHILD, ADULT, K, A, WILLOWS, TWIGS, PAIL, SPLASH, DROP, PLATE, NOTE, CYCLE, NEED, DASH, STROLL, STAGE, PAD,
    sceneOf, waterOf, beatOf, child, adult,
  },
});
} // end of the show's own code
}
