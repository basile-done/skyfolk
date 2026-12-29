// Skyfolk 0.3.4, show file "johannistag-de": built from src/seasons/johannistag-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "johannistag-de";
export const helpers = ["diary","embers","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, DECOR_ID, EMBER, LOOKS, PAL, blankCost, blankFirst, cardLeg, castPass, defineSeason, diaryMark, diaryOf, emberFire, emberSet, emberSmoke, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, imgHtml, lazyArt, line, nod, onCardEl, out, ownCard, paint, pen, propDrop, px, shadesOn, shown, smallHours, snowTop, spotNeed, steadyGlowHtml, sway, sweat, trailing, upperCards, windOf } = K;
{ // the show's own code
// johannistag-de: Johannistag, 24 June (a stone well hung with flowers and ribbons, the last asparagus of the year carried past it, a steady St John's fire on a grass hill with a ring of villagers standing well back, and once in the night a couple jumping hand in hand over the flat embers)
//
// The hill is one decoration (an ember fire with the grass under it), the
// well another on a card of its own. Nobody stands nearer to burning flames
// than KEEP_OFF px; close only to unlit wood or to flat embers. No umbrellas:
// hoods. The date remembers what was seen (dressed, sold, lit, fired,
// jumped). Without two card rows or a card of 170 px, a figure walks along
// the bottom of the screen.

// ---- art
const JO_PAL = {
  ...PAL, ...EMBER,
  h: "#2f7f86", H: "#c9c4bc", J: "#4a6da8", T: "#3f8a55", R: "#b8503f", Y: "#e0b13c", V: "#8a6fb0", G: "#7b7f86",
  L: "#5b4a3a", M: "#39404e", P: "#f4f1e8", q: "#b98d52", Q: "#8a6438", B: "#6e4a2c", c: "#9a7648", t: "#caa46a",
  m: "#8a8f94", N: "#b4b9bd", z: "#5e6368", g: "#5f9e3e", f: "#77b84c", i: "#478032", p: "#e88ab0", I: "#8f7ac4",
  W: "#f3efd9", X: "#c7d0a0", x: "#a6a29a",
};

// A person facing right, 12 x 19 (the child stands 5 rows lower). Frames:
// 0-3 walk, 4 jump, 5 6 stand, 7 point up, 8 both hands out, 9 reach forward
// and down, 10 bend to the ground, 11 12 clap, 13 look up, 14 an arm out at
// shoulder height, 15 reach up, 16 brush, 17 nod, 18 tie (both arms forward,
// the ribbon between the hands), 19 without the near arm (it is drawn by
// itself: an arm round a shoulder, a sweep). The arm sheet "Z" stands and
// walks without the near arm too: the thing carried brings its own.
const PW = 12, PH = 19;
const LEGDX = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const headTop = (o, f) => (o.kid ? 5 : 0) + (f === 17 ? 1 : f === 10 ? 2 : 0);
function personFrame(o, arm, hood, f) {
  const g = grid(PW, PH), [P, H, V] = pen(g);
  const off = o.kid ? 5 : 0, bend = f === 10 ? 2 : 0, ht = headTop(o, f), hx = f === 10 ? 2 : 0;
  const legTop = o.kid ? 15 : 13;
  // legs and shoes
  const d = f < 4 ? LEGDX[f] : [0, 0];
  if (f === 4) { H(2, 4, legTop + 2, o.legs); H(6, 9, legTop + 2, o.legs); P(1, legTop + 3, "k"); P(10, legTop + 3, "k"); }
  else {
    for (let y = legTop; y <= 17; y++) {
      const k = (y - legTop) / Math.max(1, 17 - legTop), a = Math.round(d[0] * k), b = Math.round(d[1] * k);
      const c = o.skirt ? "s" : o.legs;
      H(3 + a, 4 + a, y, c); H(6 + b, 7 + b, y, c);
    }
    H(3 + d[0], 5 + d[0], 18, "k"); H(6 + d[1], 8 + d[1], 18, "k");
  }
  // body
  const top = 7 + off + (o.kid ? 0 : 0) + bend - (bend ? 1 : 0), waist = o.kid ? 15 : 13;
  for (let y = top; y < waist; y++) H(3 + (y < top + 3 ? hx >> 1 : 0), 7 + (y < top + 3 ? hx >> 1 : 0), y, o.shirt);
  if (o.skirt) {
    for (let y = 12; y <= 16; y++) H(y > 13 ? 2 : 3, y > 13 ? 8 : 7, y, o.skirt);
    if (o.apron) for (let y = 11; y <= 16; y++) H(6, y > 13 ? 8 : 7, y, "P");
  } else H(3, 7, waist - 1, "B");
  // head
  H(4 + hx, 7 + hx, ht, o.hair); H(3 + hx, 7 + hx, ht + 1, o.hair);
  for (let y = 2; y <= 5; y++) H(4 + hx, 8 + hx, ht + y, "s");
  V(3 + hx, ht + 2, ht + (o.long ? 8 : 4), o.hair); P(4 + hx, ht + 2, o.hair);
  if (o.long) V(2 + hx, ht + 3, ht + 7, o.hair);
  H(5 + hx, 6 + hx, ht + 6, "s");
  if (f === 13) { P(7 + hx, ht + 2, "k"); P(8 + hx, ht + 1, "s"); } else P(7 + hx, ht + 3, "k");
  if (o.hat) { H(3 + hx, 8 + hx, ht, o.hat); H(3 + hx, 8 + hx, ht + 1, o.hat); H(1 + hx, 10 + hx, ht + 2, o.hat); }
  if (hood) { H(3 + hx, 8 + hx, ht, "h"); H(2 + hx, 8 + hx, ht + 1, "h"); V(2 + hx, ht + 2, ht + 7, "h"); V(3 + hx, ht + 2, ht + 6, "h"); P(8 + hx, ht + 2, "h"); P(4 + hx, ht + 2, "h"); P(2 + hx, ht - 1 < 0 ? ht : ht - 1, "h"); H(2 + hx, 7 + hx, ht + 7, "h"); }
  // arms: the sleeve from the shoulder, then the hand
  const sy = 8 + off + (f === 10 ? 1 : 0), sx = 5 + (f === 10 ? 1 : 0), J = o.sleeve || o.shirt;
  const to = (x, y, hands) => { line(g, sx, sy, x, y + off, J); for (const [a, b] of hands) P(a, b + off, "s"); };
  if (f === 7 && o.kid) to(9, 2, [[9, 1], [10, 0], [10, -1]]); // a child points high over its head
  else if (f === 7) to(8, 4, [[9, 3], [9, 2]]);
  else if (f === 8) to(8, 9, [[9, 9], [10, 9]]);
  else if (f === 9) to(8, 12, [[9, 13], [10, 13]]);
  else if (f === 10) to(9, 14, [[9, 15], [10, 15]]);
  else if (f === 11) to(7, 9, [[8, 9], [9, 9]]);
  else if (f === 12) { to(7, 10, [[8, 11], [8, 10]]); to(8, 8, [[9, 7], [10, 7]]); }
  else if (f === 14) to(9, 8, [[10, 8], [11, 8]]);
  else if (f === 15) to(8, 6, [[9, 5], [10, 5]]);
  else if (f === 16) to(8, 11, [[9, 12], [10, 12]]);
  else if (f === 18) {
    line(g, sx, 8 + off, 9, 8 + off, J);
    line(g, sx, 10 + off, 9, 10 + off, J);
    for (const y of [8, 10]) { P(10, y + off, "s"); P(11, y + off, "s"); }
    for (const [y, c] of [[7, "r"], [9, "v"], [11, "r"], [12, "v"]]) P(11, y + off, c);
  } else if (f === 19 || arm === "Z") { /* the near arm is drawn by itself */ }
  else if (arm === "C") to(7, 10, [[8, 10], [9, 10]]);
  else if (arm === "B") to(3, 10, [[2, 11], [1, 11]]);
  else { const s = f < 4 ? [1, 0, -1, 0][f] : 0; to(5 + s, 11, [[5 + s, 12]]); }
  return out(g);
}
const FIGS = {
  v0: { shirt: "J", legs: "L", hair: "a" },
  v1: { shirt: "R", legs: "L", skirt: "R", hair: "y", long: true },
  v2: { shirt: "Y", legs: "M", hair: "b", kid: true },
  v3: { shirt: "T", legs: "M", hair: "k" },
  v4: { shirt: "P", sleeve: "P", legs: "M", skirt: "u", hair: "a", long: true },
  wa: { shirt: "T", legs: "L", skirt: "T", apron: true, hair: "b", long: true },
  wb: { shirt: "V", legs: "L", skirt: "V", hair: "Y", long: true },
  gr: { shirt: "G", legs: "L", hair: "a", hat: "t" },
  pa: { shirt: "R", legs: "M", hair: "a" },
  la: { shirt: "M", sleeve: "M", legs: "L", hair: "x" },
};
const ARMS = { v0: ["", "C", "B", "Z"], v1: ["", "C"], v2: [""], v3: ["", "B"], v4: ["", "C"], wa: ["", "Z"], wb: ["", "Z"], gr: ["Z"], pa: [""], la: ["", "C"] };
const NFRAMES = 20;
const SHEETS = {};
for (const [k, o] of Object.entries(FIGS)) for (const arm of ARMS[k]) for (const hood of ["", "H"]) SHEETS[k + arm + hood] = { o, arm, hood, frames: Array.from({ length: NFRAMES }, (_, f) => personFrame(o, arm, !!hood, f)) };
const eyeStrip = (s) => shadesOn(s.frames, (_, f) => [headTop(s.o, f) + 3, 6 + (f === 10 ? 2 : 0), 8 + (f === 10 ? 2 : 0)]);

// The fire on its hill's top: FIRE_W x 30, the last HILL_H rows left clear
// (the pile's foot stands on the hill). The pile is 8 rows (hip high), the
// flames 19 (a person high); nothing stands on the pile.
const FIRE_W = 20, FIRE_H = 30, FOOT = 19, HILL_H = 11;
// Three layers of round logs, each with its two cut ends showing and a dark
// line under it: c = [bark, light, dark].
const logs = (g, c) => {
  const [P, H] = pen(g);
  [[3, 16, FOOT - 2], [4, 15, FOOT - 5], [6, 13, FOOT - 8]].forEach(([a, b, y]) => {
    H(a + 2, b - 2, y, c[1]);
    H(a + 2, b - 2, y + 1, c[0]);
    H(a + 2, b - 2, y + 2, c[2]);
    for (const x of [a, b - 1]) { H(x, x + 1, y, "t"); H(x, x + 1, y + 1, "t"); P(x + (x === a ? 1 : 0), y + 1, c[2]); H(x, x + 1, y + 2, c[2]); }
  });
};
const flame = (g, hs, y0) => {
  const [, , V] = pen(g);
  hs.forEach((h, i) => { if (!h) return; const x = 4 + i; V(x, y0 - h + 1, y0, "E"); if (h > 4) V(x, y0 - Math.round(h * 0.55), y0, "F"); });
};
const fireFrame = (state, v = 0) => {
  const g = grid(FIRE_W, FIRE_H), [P, H] = pen(g);
  if (state === "laid" || state === "laidSnow") {
    logs(g, ["c", "q", "B"]);
    if (state === "laidSnow") { H(6, 13, FOOT - 8, "n"); H(4, 5, FOOT - 5, "n"); H(14, 15, FOOT - 5, "n"); H(3, 3, FOOT - 2, "n"); H(16, 16, FOOT - 2, "n"); }
  } else if (state === "catching") {
    logs(g, ["c", "q", "B"]);
    flame(g, [0, 0, 3, 5, v ? 7 : 6, 4, 6, v ? 5 : 6, 3, 0, 0, 0], FOOT - 1);
  } else if (state === "burning") {
    logs(g, ["B", "Q", "a"]);
    flame(g, v ? [3, 7, 10, 14, 17, 19, 17, 15, 14, 9, 6, 3] : [3, 6, 11, 14, 16, 19, 18, 15, 13, 10, 6, 3], FOOT - 3);
  } else if (state === "low") {
    logs(g, ["B", "Q", "a"]);
    flame(g, v ? [0, 2, 4, 6, 7, 5, 6, 4, 3, 2, 0, 0] : [0, 2, 4, 5, 7, 6, 5, 5, 3, 2, 0, 0], FOOT - 4);
  } else if (state === "embers") {
    for (let y = FOOT - 2; y <= FOOT; y++) { const a = 3 + (FOOT - y) * 2 - 0, b = 16 - (FOOT - y) * 2; H(a, b, y, "A"); for (let x = a + 1; x < b; x += 2) P(x, y, (x + y) % 3 ? "E" : "F"); }
  } else { // covered: a grey cloth over the pile
    const rows = [[7, 12], [6, 13], [5, 14], [4, 15], [3, 16], [3, 16], [3, 16], [2, 17], [2, 17]];
    rows.forEach(([a, b], i) => { H(a, b, FOOT - 8 + i, "m"); P(a, FOOT - 8 + i, "z"); P(b, FOOT - 8 + i, "z"); });
    H(8, 10, FOOT - 7, "N"); for (let y = FOOT - 4; y <= FOOT; y++) { P(7, y, "z"); P(13, y, "z"); }
    H(2, 17, FOOT, "z");
    if (state === "coveredSnow") { H(7, 12, FOOT - 8, "n"); H(6, 13, FOOT - 7, "n"); }
  }
  return out(g);
};
const FIRE_STATES = ["laid", "catching", "catching", "burning", "burning", "low", "low", "embers", "covered", "laidSnow", "coveredSnow"];
const FIRE_ROWS = FIRE_STATES.map((s, i) => fireFrame(s, (i === 2 || i === 4 || i === 6) ? 1 : 0));
const STATES = { laid: 0, catching: [1, 2], burning: [3, 2], low: [5, 2], embers: 7, covered: 8, laidSnow: 9, coveredSnow: 10 };

// The grass hill, w art px wide (the fire's middle at fx): a flat top three
// people wide, long low slopes down to the card. Pure.
const TOP_HALF = 14, REACH_ART = 58;
const hillSides = (w, fx) => ({ l: Math.max(TOP_HALF + 2, Math.min(REACH_ART, fx)), r: Math.max(TOP_HALF + 2, Math.min(REACH_ART, w - fx)) });
function hillHeight(dx, side) { // art px above the card at dx art px from the fire's middle
  const a = Math.abs(dx), e = side;
  if (a <= TOP_HALF) return HILL_H;
  if (a >= e) return 0;
  const t = (a - TOP_HALF) / (e - TOP_HALF);
  return Math.round(HILL_H * (1 - t * t * (3 - 2 * t) * 0.85 - t * 0.15));
}
function hillRows(w, fx, snow) {
  const g = grid(w, HILL_H), [P] = pen(g), sides = hillSides(w, fx);
  for (let x = 0; x < w; x++) {
    const dx = x - fx, h = hillHeight(dx, dx < 0 ? sides.l : sides.r);
    for (let i = 0; i < h; i++) {
      const y = HILL_H - 1 - i, top = i >= h - 1;
      P(x, y, snow ? (top ? "n" : (x * 7 + y * 11) % 19 === 0 ? "g" : "P") : top ? "f" : (x * 7 + y * 11) % 17 === 0 ? "i" : (x * 5 + y * 3) % 23 === 0 ? "f" : "g");
    }
    if (!snow && h > 2 && h < HILL_H && x % 11 === 3) P(x, HILL_H - h, "W");
    if (!snow && h > 3 && x % 19 === 8) P(x, HILL_H - 2, "p");
  }
  return out(g);
}

// The well: a round stone rim at hip height, two posts, a small roof above
// head height, a bucket on a rope. WW x WH; the rim's top is row RIM.
const WW = 30, WH = 30, RIM = 22;
function wellFrame(garland, posy, snow) {
  const g = grid(WW, WH), [P, H, V] = pen(g);
  for (let y = 0; y < 7; y++) { const a = Math.max(0, 10 - y * 2), b = Math.min(WW - 1, 19 + y * 2); H(a, b, y, y === 6 ? "d" : y % 2 ? "R" : "r"); }
  for (const x of [4, 5, 24, 25]) V(x, 7, RIM, x === 4 || x === 24 ? "B" : "Q");
  H(6, 23, 8, "Q");
  V(15, 9, 14, "t"); H(13, 17, 15, "a"); for (let y = 16; y <= 19; y++) H(13, 17, y, y === 17 ? "z" : "q");
  H(3, 26, RIM, "N"); H(4, 25, RIM + 1, "k");
  for (let y = RIM + 2; y < WH; y++) {
    const inset = y === WH - 1 ? 4 : 3;
    H(inset, WW - 1 - inset, y, "m");
    for (let x = inset + ((y % 2) * 3); x < WW - inset; x += 6) P(x, y, "z");
    if (y % 3 === 0) H(inset, WW - 1 - inset, y, "z");
  }
  if (snow) { for (let y = 0; y < 3; y++) H(Math.max(0, 10 - y * 2), Math.min(WW - 1, 19 + y * 2), y, "n"); H(3, 26, RIM - 1, "n"); }
  const n = [0, 8, 17, 25][garland];
  const FL = ["p", "y", "P", "I", "r"];
  for (let i = 0; i < n; i++) { const x = 3 + i, y = RIM + 1 + (i % 6 === 3 ? 1 : i % 6 === 0 ? -1 : 0); P(x, y, "e"); P(x, y - 1, FL[(i >> 1) % 5]); if (i % 3 === 1) P(x, y + 1, "e"); }
  if (posy) for (const [x, c] of [[8, "p"], [11, "y"], [14, "P"]]) { P(x, WH - 4, c); P(x + 1, WH - 4, c); P(x, WH - 3, c); P(x + 1, WH - 2, "e"); P(x + 2, WH - 1, "e"); }
  return out(g);
}
// garland 0..3, then the three flowers laid at its foot, then the same with snow
const WELL_KEYS = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [3, 1]];
const WELL_ROWS = [false, true].flatMap((snow) => WELL_KEYS.map(([a, b]) => wellFrame(a, b, snow)));
const wellF = (garland, posy, snow) => WELL_KEYS.findIndex(([a, b]) => a === garland && b === posy) + (snow ? WELL_KEYS.length : 0);

const rows = (...r) => [r];
const THINGS = {
  ribbon: rows("rrbb....", "rr.vv...", "rr.vv...", ".rr.vv..", ".rr.vv..", ".rr..vv.", "..rr.vv.", "..rr..vv", "..y...v.").map((f) => f.map((r) => r.replace(/b/g, "v"))),
  ribbonW: rows("rrrr........", "vv.rrrr.....", ".vvv..rrrr..", "...vvvv..rrr", ".....vvvv...", "........vvv."),
  basket: rows(".p.yP.I..", "pepyePeIv", ".qqqqqqv.", "qQqQqQqQq", "qqqqqqqqq", ".QqQqQqQ.", "..qqqqq.."),
  asparagus: rows("..IXWBWWWW.", ".xxxxBxxxx.", "IXWWWBWWWW.", ".xxxxBxxxx.", "..IXWBWWWW.", "qqqqqqqqqqq", ".QqQqQqQqQ.", "..qqqqqqq.."),
  garland: rows("p.y.P.I.r", "epeyePeIe", ".e.e.e.e."),
  ribbons: rows("rr.vv", "rr.vv", ".rr.v", ".rr.v", "..r.v"),
  flowers: rows("p.y.P", "pyyyP", ".eee.", "..e.."),
  taper: rows("tt............", "..tt..........", "....tt........", "......tt......", "........tt....", "..........tt..", "............tE", "............EF"),
  lantern: rows("..k..", ".kkk.", "kyyyk", "kyFyk", "kyFyk", "kyyyk", "kkkkk"),
  logs: rows("cqqqqqqqa", "BccccccBa", ".cqqqqqqq", ".BccccccB"),
};
// The smoke of a windy day: puffs trailing up from the flames to the right.
const PLUME = (() => {
  const g = grid(26, 18);
  [[2, 14, 2], [6, 11, 2], [11, 8, 3], [17, 5, 3], [22, 3, 3]].forEach(([cx, cy, r]) => {
    for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) px(g, x, y, y <= cy ? "H" : "A");
  });
  return [out(g)];
})();
// The near arm by itself, pinned over what it holds (a sleeve from the
// shoulder, then the hand), in the figure's art px: [0, 0] of the picture is
// x 4, y oy of the person's grid (pinned at px 8, 2 * oy of the figure's box).
// path: the arm's points; hands: the hand's pixels.
function armRows(J, path, hands, oy = 7, thick = 1) {
  const g = grid(15, 18 - oy), [P] = pen(g);
  for (let i = 1; i < path.length; i++) for (let t = 0; t < thick; t++) line(g, path[i - 1][0] - 4, path[i - 1][1] - oy + t, path[i][0] - 4, path[i][1] - oy + t, J);
  for (const [x, y] of hands) P(x - 4, y - oy, "s");
  return [out(g)];
}
const GRIP_AT = [8, 14];
const GRIPS = {
  basket: [[[5, 8], [6, 12]], [[7, 12], [8, 12]]],
  asparagus: [[[5, 8], [6, 13], [7, 15]], [[8, 15], [9, 15], [15, 15], [16, 15]]],
  flowers: [[[5, 8], [8, 11], [9, 12]], [[10, 12], [11, 12]]],
  ribbons: [[[5, 8], [7, 11], [8, 11]], [[9, 11], [10, 11]]],
  garland: [[[5, 8], [6, 12]], [[7, 13], [8, 13]]],
};
const HOLDERS = ["wa", "wb", "gr"];
const sleeveOf = (k) => FIGS[k].sleeve || FIGS[k].shirt;
// An arm laid round a shoulder: the hand `up` art px over its own shoulder,
// on the far shoulder of the one before it.
const ROUND = ["v0", "v1", "v3", "v4"], ROUND_UP = 6;
const roundRows = (k, up) => armRows(sleeveOf(k), [[5, 8], [9, 8 - up], [14, 8 - up]], [[15, 8 - up], [16, 8 - up], [15, 9 - up], [16, 9 - up]], 0, 2);
// The man's arm stretched out to sweep the snow off the pile.
const SWEEP = [(() => {
  const g = grid(13, 2), [P, H] = pen(g);
  H(0, 10, 0, sleeveOf("v0"));
  for (const y of [0, 1]) H(11, 12, y, "s");
  P(10, 1, sleeveOf("v0"));
  return out(g);
})()];
// The taper while the man's near arm brushes snow: upright in his other hand
// behind him; then brought over (up and forward, level) down to the wood.
// One worn picture that changes its frame, in the figure's art px from x -2.
const taperRows = (sleeve, hand, from, to) => {
  const g = grid(26, 19), [P] = pen(g);
  const seg = ([a, b], [c, d], ch) => line(g, a + 2, b, c + 2, d, ch);
  if (from) {
    seg(from, to, "t");
    P(to[0] + 2, to[1], "E");
    P(to[0] + 2, to[1] - 1, "F");
  } else THINGS.taper[0].forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(12 + x, 11 + y, c); }));
  for (let i = 1; i < sleeve.length; i++) seg(sleeve[i - 1], sleeve[i], sleeveOf("v0"));
  for (const [x, y] of hand) P(x + 2, y, "s");
  return [out(g)];
};
const TAPER_UP = [
  taperRows([[4, 9], [2, 10], [1, 11]], [[0, 11], [0, 10]], [0, 9], [0, 1]),
  taperRows([[5, 8], [6, 11], [7, 12]], [[8, 12], [9, 12]], [10, 11], [16, 5]),
  taperRows([[5, 8], [6, 10], [7, 10]], [[8, 10], [9, 10]], [10, 10], [20, 12]),
  taperRows([[5, 8], [6, 10], [7, 10]], [[8, 10], [9, 10]]),
];
const art = (frames, o) => ({ frames, pal: JO_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).flatMap(([k, s]) => [
    [k, art(s.frames)],
    [`${k}N`, art(snowTop(s.frames, { maxRow: 3, rel: true }), { ring: false })],
    [`${k}G`, art(eyeStrip(s), { ring: false })],
  ])),
  fire: art(FIRE_ROWS, { ring: false }),
  ...Object.fromEntries(HOLDERS.flatMap((k) => Object.entries(GRIPS).map(([thing, [path, hands]]) => [`grip_${k}_${thing}`, art(armRows(sleeveOf(k), path, hands))]))),
  ...Object.fromEntries(ROUND.flatMap((k) => Array.from({ length: ROUND_UP + 1 }, (_, up) => [`round_${k}_${up}`, art(roundRows(k, up))]))),
  sweep: art(SWEEP),
  ...Object.fromEntries(TAPER_UP.map((f, i) => [`taperUp${i}`, art(f)])),
  plume: art(PLUME, { ring: false }),
  fireFog: art(FIRE_ROWS, { ring: false, pal: { ...JO_PAL, E: "#ffd2a0", F: "#fff0d4" } }),
  well: art(WELL_ROWS),
  ...Object.fromEntries(Object.entries(THINGS).map(([k, f]) => [k, art(f, { ring: k !== "taper" })])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
const JUMPLESS = ["rain", "storm", "snow"];
function plan(ctx, st = {}) {
  const f = ctx.family, storm = f === "storm", small = smallHours(ctx), ph = ctx.phase;
  let scene, well = 3;
  if (small) { scene = "laid"; well = 0; }
  else if (ph === "dawn") { scene = "early"; well = 0; }
  else if (ph === "morning") { scene = st.dressed ? "look" : "dress"; well = st.dressed ? 3 : 0; }
  else if (ph === "afternoon") scene = st.sold ? "look" : "asparagus";
  else if (ph === "dusk") scene = storm ? "cover" : st.lit ? "fire" : "light";
  else scene = storm ? "cover" : st.fired && !st.jumped && !JUMPLESS.includes(f) ? "jump" : "fire";
  const burning = !small && (ph === "night" || (ph === "dusk" && st.lit));
  let pile = storm ? "covered" : burning ? (f === "rain" ? "low" : "burning") : "laid";
  if (f === "snow" && (pile === "laid" || pile === "covered")) pile += "Snow";
  return { scene, pile, well };
}
// Every scene a window of this context can play, in order, from a fresh date.
function sceneOf(ctx) {
  const out = [];
  let st = {};
  for (let i = 0; i < 4; i++) {
    const p = plan(ctx, st);
    if (!out.includes(p.scene)) out.push(p.scene);
    st = { ...st, ...({ dress: { dressed: true }, asparagus: { sold: true }, light: { lit: true }, fire: { fired: true }, jump: { jumped: true } }[p.scene] || {}) };
  }
  return out;
}
function looksOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  return {
    hood: f === "rain" || f === "storm", wind: windOf(ctx) >= 2, snow: f === "snow", fog: f === "fog",
    cold: ctx.band === "freezing" || ctx.band === "cold" || (Number.isFinite(t) && t < 10),
    hot: ctx.band === "hot" || (Number.isFinite(t) && t >= 25),
    day: ["dawn", "morning", "afternoon"].includes(ctx.phase),
  };
}
// Nobody stands nearer to burning flames than this (a grown-up's height, px),
// from the pile's edge (FIRE_HALF px from its middle) to the figure's nearest
// edge (REACH px from its middle, a hand held out included).
const KEEP_OFF = 40, FIRE_HALF = 14, REACH = 10;
const NEAR = FIRE_HALF + KEEP_OFF + REACH;
// The stage of the hill on a card w px wide (pure): the hill's width, where
// the fire's middle is in it, and the ring's places [{ who, dx }] (dx px from
// the fire's middle, the man who lights it "v0", the couple in pair). null
// below 170 px. wind: the fire to the right, everybody left of it.
function stageOn(w, wind, hot = false) {
  if (w < 170) return null;
  const hw = 2 * Math.floor(Math.min(w - 8, 240) / 2), five = w >= 240;
  const gap = w >= 300 && !hot ? 23 : 19, away = NEAR + (w >= 300 ? 4 : 0);
  const pair = five ? ["v3", "v4"] : ["v0", "v1"];
  const left = wind ? (five ? ["v3", "v4", "v0", "v2", "v1"] : ["v0", "v1", "v2"]) : pair;
  const right = wind ? [] : five ? ["v0", "v2", "v1"] : ["v2"];
  const need = (list, a) => (list.length ? a + (list.length - 1) * gap + 12 : 0);
  const spare = hw - need(left, away) - Math.max(need(right, away), wind ? 62 : 0);
  const back = hot ? Math.max(0, Math.min(10, Math.floor(spare / 2))) : 0;
  const nl = need(left, away + back), nr = Math.max(need(right, away + back), wind ? 62 : 0);
  const fx = Math.round(wind ? Math.max(nl, hw - nr - Math.max(0, hw - nl - nr) / 4) : nl + (hw - nl - nr) / 2);
  const spots = [
    ...left.map((who, i) => ({ who, dx: -(away + back + i * gap) })),
    ...right.map((who, i) => ({ who, dx: away + back + i * gap })),
  ];
  return { w: hw, fx: Math.round(fx / 2) * 2, spots, pair, five, gap };
}

// ---- the stage
const DECOR_ID = { hill: "jo-hill", well: "jo-well" };
// the man of the ring who lights the fire, written out for the self-test's conformance check
const LIGHTER = { name: "v0" };
const hillCache = new Map();
function hillPic(w, fx, snow) {
  const key = `${w},${fx},${snow}`;
  if (!hillCache.has(key)) hillCache.set(key, paint([hillRows(w, fx, snow)], 2, false, JO_PAL));
  return hillCache.get(key);
}
// Hill card and well card (the well never on the hill's card, nor where its
// picture and the hill's would cross); null without two rows of cards or a
// card of 170 px.
function pickStage(run, D) {
  const all = DECOR.forPass(run.owner);
  const rowsOf = new Set(all.map((c) => Math.round(c.top / 8)));
  if (rowsOf.size < 2) return { hill: null, well: null };
  const own = ownCard(run), find = (el) => all.find((c) => c.el === el);
  // the cards with least written in the band above their top, the wide first
  const cost = (c, w, up) => blankCost(c, spotNeed({ w: Math.min(c.width - 8, w), up }));
  const best = (list, w, up) => blankFirst(list.slice().sort((a, b) => (b.width >= 240) - (a.width >= 240) || cost(a, w, up) - cost(b, w, up)), { w, up })[0] || null;
  let hill = find(D.hill);
  if (!hill || hill.width < 170) {
    hill = best(upperCards(all, 170, 0.95).filter((c) => c.el !== own && c.room >= 72), 240, 72);
  }
  let well = find(D.well);
  const clash = (c) => {
    if (!hill) return false;
    const hb = { l: hill.left, r: hill.left + hill.width, t: hill.top - 80, b: hill.top }, wb = { l: c.left + c.width / 2 - 40, r: c.left + c.width / 2 + 40, t: c.top - 66, b: c.top };
    return hb.l < wb.r && wb.l < hb.r && hb.t < wb.b && wb.t < hb.b;
  };
  if (!well || well.el === (hill && hill.el) || well.width < 170 || clash(well)) {
    const free = upperCards(all, 170, 0.95).filter((c) => (!hill || c.el !== hill.el) && c.el !== own && !clash(c) && c.room >= 60);
    well = best(free, 80, 62);
  }
  D.hill = hill && hill.el;
  D.well = well && well.el;
  return { hill: hill || null, well };
}
function drawHill(run, box, X) {
  const S = sprites(), b = box.data, st = b.stage, wrap = box.el.querySelector(".ember-w"), pic = hillPic(st.w / 2, st.fx / 2, b.snow);
  if (!wrap) return;
  wrap.style.left = `${st.fx - FIRE_W}px`;
  wrap.insertAdjacentHTML("beforebegin", imgHtml(pic, 0, box.h - pic.h, { attrs: 'data-jo="hill"' }));
  if (b.fog && b.f > 0 && b.f < 8) wrap.insertAdjacentHTML("beforebegin", `<div data-jo="fog" style="position:absolute;left:${st.fx - 75}px;top:${box.h - 100}px;width:150px;height:96px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,224,170,.85),rgba(255,205,140,.45) 55%,rgba(255,200,130,0))"></div>`);
  if (b.wind && b.f > 0 && b.f < STATES.covered) wrap.insertAdjacentHTML("afterend", imgHtml(S.plume, st.fx + 4, box.h - S.fire.h - 14, { attrs: 'data-jo="plume"', style: "opacity:.75" }));
}
function hillDecor(run, card, stage, p, w) {
  let d = run.joHill;
  if (d && !d.dead) { d.data.snow = w.snow; d.data.fog = w.fog; d.data.wind = w.wind; return d; }
  const S = sprites();
  d = run.joHill = emberFire(run, card, {
    id: DECOR_ID.hill, sprite: w.fog ? S.fireFog : S.fire, frames: STATES, lit: FIRE_ROWS, state: p.pile, at: 0.5, zone: "centre-top",
    w: stage.w, inset: 2, sink: 1, step: 900, glow: 70, glowMax: 70, glowAt: [FIRE_W, 24], smokeAt: [FIRE_W + stage.fx - stage.w / 2, 8],
    lean: (ctx) => (windOf(ctx) >= 2 ? 34 : 0),
    data: { stage, snow: w.snow, fog: w.fog, wind: w.wind }, grow: fadeIn, leave: fadeOut, drawn: (box) => drawHill(run, box),
  });
  // in a wind a slow trail of smoke, all of it to the same side
  const trail = () => {
    if (d.dead || d.leaving || run.dead) return;
    if (windOf(run.ctx()) >= 2 && d.data.f > 0 && d.data.f < STATES.covered) emberSmoke(run, d, { n: 3, dx: 42, dy: -14, spread: 6, ms: 2400 });
    run.later(700, trail);
  };
  run.later(900, trail);
  return d;
}
function drawWell(run, box) {
  const S = sprites(), b = box.data, sp = S.well, x = Math.round((box.w - sp.w) / 2), y = box.h - sp.h;
  // while something is added the well as it was stands under the new picture
  let html = b.under != null ? frameHtml(sp, b.under, x, y, { attrs: 'data-jo="under"' }) : "";
  html += frameHtml(sp, wellF(b.f, b.p, b.snow), x, y, { attrs: `data-jo="well" data-garland="${b.f}"` });
  const rib = b.wind ? S.ribbonW : S.ribbon;
  // one ribbon on each post, tied at its upper part (the first on the right)
  for (let i = 0; i < b.r; i++) html += imgHtml(rib, x + (i === 0 ? 2 * 24 + 2 : 2 * 4 + 2), y + 34, { attrs: `data-jo="ribbon" data-post="${i}"` });
  box.el.innerHTML = html;
  for (const el of box.el.querySelectorAll('[data-jo="ribbon"]')) sway(el, b.windy, { origin: "2px 2px", k: b.wind ? 1 : 0.5 });
}
// The well with something more (data's patch: a longer garland, a ribbon,
// the flowers at its foot): only the new piece fades in, the well stays solid.
function wellSet(run, d, patch, ms = 700) {
  if (!d || d.dead) return Promise.resolve(true);
  if (d.adding) return d.adding.then(() => wellSet(run, d, patch, ms));
  const was = { ...d.data }, under = wellF(was.f, was.p, was.snow);
  Object.assign(d.data, patch, { under });
  DECOR.redraw(d);
  const fades = [];
  for (const [, box] of DECOR.state === "shown" ? d.boxes : []) {
    const fresh = [box.el.querySelector('[data-jo="well"]'), ...[...box.el.querySelectorAll('[data-jo="ribbon"]')].slice(was.r)];
    for (const el of fresh) if (el) fades.push(run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-in-out", fill: "backwards" }).finished);
  }
  const done = () => { d.adding = null; d.data.under = null; if (!d.dead) DECOR.redraw(d); return !d.dead && !run.dead; };
  return (d.adding = Promise.all(fades).then(done, done));
}
function wellDecor(run, card, garland, w, ctx) {
  let d = run.joWell;
  const data = { f: garland, p: 0, r: garland === 3 ? 2 : 0, snow: w.snow, wind: w.wind, windy: windOf(ctx) };
  if (d && !d.dead) {
    const changed = Object.entries(data).some(([k, v]) => k !== "p" && d.data[k] !== v);
    const { p, ...next } = data;
    if (changed && d.data.snow === w.snow && garland >= d.data.f && next.r >= d.data.r) wellSet(run, d, next, 1200);
    else {
      if (changed) fadeFrame(run, d, garland, 1200);
      Object.assign(d.data, data);
      if (changed) DECOR.redraw(d);
    }
    return d;
  }
  const S = sprites();
  d = run.joWell = run.decorate({
    id: DECOR_ID.well, zone: "centre-top", at: 0.45, w: Math.min(180, Math.floor(card.width) - 4), h: S.well.h, inset: 2, sink: 1, reach: { t: 0, l: 8, r: 8 },
    data, pick: onCardEl(card.el), draw: (box) => drawWell(run, box), grow: fadeIn, leave: fadeOut,
  });
  return d;
}

// ---- the figures
// X: { run, ctx, C, S, w (looksOf), look, ground, cx (the fire's middle), sides }
const sheetName = (X, key, arm, hood) => key + arm + ((hood != null ? hood : X.w.hood) ? "H" : "");
function figure(X, key, o = {}) {
  const { C, S, run, w, look } = X, arm = o.arm || "", name = sheetName(X, key, arm, o.hood);
  const a = C.actor(S[name], o.name || (key === "v0" ? LIGHTER.name : key), { speed: o.speed || 46, cycle: 560, dress: (el) => {
    const strips = { snow: S[`${name}N`] };
    if (w.day) strips.shades = S[`${name}G`];
    LOOKS.dress(run, el, look, { umbrella: null, strips, mouth: [6, FIGS[key].kid ? 18 : 8], sweat: false });
  } });
  a.key = key;
  a.hood = o.hood;
  a.el.style.opacity = "0";
  return a;
}
// Another arm sheet for the body (the strips keep their own grid).
function arms(X, a, arm) {
  const name = sheetName(X, a.key, arm, a.hood);
  X.C.swap(a, X.S[name]);
  for (const [look, k] of [["snow", "N"], ["shades", "G"]]) {
    const img = a.el.querySelector(`img[data-look="${look}"]`);
    if (img) img.src = X.S[name + k].url;
  }
}
const fade = (X, a, from, to, ms = 500) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
const show = (X, a) => fade(X, a, 0, 1);
const gone = (X, a, ms = 500) => fade(X, a, 1, 0, ms);
const place = (X, a, x, y, d) => { X.C.place(a, x, y, d); X.C.pose(a, 6, d); };
// Walk through points [[x, y], …] from where it is, then stand (frame end).
async function go(X, a, pts, o = {}) {
  const all = [[a.x, a.y], ...pts], len = [0];
  for (let i = 1; i < all.length; i++) len.push(len[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
  const total = len[len.length - 1], end = pts[pts.length - 1];
  const dir = o.dir || Math.sign(end[0] - a.x) || a.d;
  if (total > 1) {
    X.C.pose(a, -1, dir);
    const kf = all.map(([x, y], i) => ({ ...X.C.at(a, x, y), offset: len[i] / total }));
    if (!(await X.C.move(a.el, kf, (total / a.speed) * 1000, "linear"))) return false;
  }
  a.x = end[0];
  a.y = end[1];
  X.C.pose(a, o.end != null ? o.end : 6, o.face || dir);
  return true;
}
const pose = (X, a, f, d) => X.C.pose(a, f, d != null ? d : a.d);
// On the hill: the ground under dx from the fire's middle, and a path to it.
const yAt = (X, dx) => X.ground - 2 * hillHeight(dx / 2, dx < 0 ? X.sides.l : X.sides.r);
const onHill = (X, dx) => [X.cx + dx, yAt(X, dx)];
function up(X, a, dx, o) {
  const from = a.x - X.cx, n = 8;
  return go(X, a, Array.from({ length: n }, (_, i) => onHill(X, from + ((dx - from) * (i + 1)) / n)), o);
}
// A thing held: pinned at (x, y) in the figure's box, mirrored with it.
// A carried thing comes with the arm and hand that hold it, over it.
const hold = (X, a, key, x, y) => {
  X.run.wear(a.el, X.S[key], x, y, key);
  const grip = X.S[`grip_${a.key}_${key}`];
  if (grip) X.run.wear(a.el, grip, GRIP_AT[0], GRIP_AT[1], `${key}-grip`);
};
const unhold = (a, key) => { propDrop(a, key); propDrop(a, `${key}-grip`); };
// A thing lying or standing by itself, its bottom middle at (x, y).
function lie(X, key, x, y, name) {
  const a = X.C.actor(X.S[key], name || key);
  X.C.place(a, x, y, 1);
  a.el.style.opacity = "0";
  return a;
}
// the holds: [x, y] in a grown-up's box (28 x 42 px; the carrying hand at 20, 22)
const BASKET_AT = [16, 20], ASPARAGUS_AT = [14, 16], GARLAND_AT = [14, 20], RIBBONS_AT = [18, 20], FLOWERS_AT = [16, 14], TAPER_AT = [19, 21], LANTERN_AT = [19, 22], LANTERN_UP = [20, 8], LOGS_AT = [12, 18];
const lanternIn = (X, a, at) => {
  hold(X, a, "lantern", at[0], at[1]);
  const lamp = a.el.querySelector('[data-look="lamp"]');
  if (lamp) lamp.remove();
  a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(36, at[0] + 7, at[1] + 10, { opacity: X.w.day ? 0.4 : 0.85, attrs: 'data-look="lamp"' }));
};
// A warm light on a face, while the fire burns.
const warm = (X, a) => a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(24, 16, FIGS[a.key].kid ? 18 : 8, { opacity: 0.3, attrs: 'data-look="warm"' }));
const speedFor = (card) => Math.max(46, card.width / 7);

// ---- the hill's scenes
const setPile = (X, state, ms = 2500) => emberSet(X.run, X.hill, state, ms);
const faceFire = (dx) => (dx < 0 ? 1 : -1);
// A figure of the ring at its place (not yet shown).
function ringAt(X, who, dx, o = {}) {
  const a = figure(X, who, o);
  a.dx = dx;
  place(X, a, X.cx + dx, yAt(X, dx), faceFire(dx));
  return a;
}
const standing = (X, a) => (a.who === "round" ? 14 : X.w.cold && a.key !== undefined ? 8 : 6);
function ring(X, o = {}) {
  const list = X.stage.spots.map((s) => ringAt(X, s.who, s.dx, o.who ? { ...o.who(s.who) } : {}));
  const [p0, p1] = X.stage.pair.map((k) => list.find((a) => a.key === k));
  return { list, p0, p1 };
}
// The one behind lays an arm round the shoulders of the one before it.
function armRound(X, R) {
  const [a, b] = Math.abs(R.p0.dx) > Math.abs(R.p1.dx) ? [R.p0, R.p1] : [R.p1, R.p0];
  a.x = b.x - faceFire(b.dx) * 16;
  a.y = yAt(X, a.x - X.cx);
  X.C.place(a, a.x, a.y, a.d);
  a.who = "round";
  pose(X, a, 19);
  const up = Math.max(0, Math.min(ROUND_UP, Math.round((a.y - b.y) / 2)));
  X.run.wear(a.el, X.S[`round_${a.key}_${up}`], GRIP_AT[0], 0, "round");
  a.el.parentNode.appendChild(a.el);
}
// Back along the front of the hill to dx: both of a couple in the same time
// and evenly in x, so the room between them stays.
async function roundFront(X, a, dx, ms) {
  const x0 = a.x, y0 = a.y, x1 = X.cx + dx, y1 = yAt(X, dx), n = 10;
  X.C.pose(a, -1, -1);
  const kf = Array.from({ length: n + 1 }, (_, i) => ({ ...X.C.at(a, x0 + ((x1 - x0) * i) / n, i === 0 ? y0 : i === n ? y1 : X.ground), offset: i / n }));
  if (!(await X.C.move(a.el, kf, ms, "linear"))) return false;
  a.x = x1;
  a.y = y1;
  X.C.pose(a, standing(X, a), faceFire(dx));
  return true;
}
async function fireScene(X) {
  const { C } = X;
  D_MARK(X, "fired");
  const R = ring(X);
  armRound(X, R);
  R.list.forEach((a) => { if (a.who !== "round") pose(X, a, standing(X, a)); warm(X, a); });
  await Promise.all(R.list.map((a) => show(X, a)));
  await $(C.wait(2500));
  const kid = R.list.find((a) => a.key === "v2");
  if (kid) pose(X, kid, 7);
  await $(C.wait(4000));
  if (kid) pose(X, kid, standing(X, kid));
  if (X.w.wind) emberSmoke(X.run, X.hill, { n: 4, dx: 40, spread: 12 });
  await $(C.wait(2000));
  if (X.w.wind) emberSmoke(X.run, X.hill, { n: 4, dx: 40, spread: 12 });
  R.list.forEach((a) => { if (a.who !== "round") pose(X, a, X.w.cold ? 8 : 13); });
  await $(C.wait(3000));
  R.list.forEach((a) => { if (a.who !== "round") pose(X, a, standing(X, a)); });
  await $(C.wait(2500));
  await Promise.all(R.list.map((a) => gone(X, a)));
}
async function jumpScene(X) {
  const { C, run } = X;
  D_MARK(X, "jumped");
  const R = ring(X), lead = Math.abs(R.p0.dx) < Math.abs(R.p1.dx) ? R.p0 : R.p1, back = lead === R.p0 ? R.p1 : R.p0;
  R.list.forEach((a) => { warm(X, a); pose(X, a, standing(X, a)); });
  await Promise.all(R.list.map((a) => show(X, a)));
  // the fire burns down and the ring opens a gap
  if (!(await setPile(X, "low", 2000))) return;
  if (!(await setPile(X, "embers", 2500))) return;
  const others = R.list.filter((a) => a !== lead && a !== back);
  const shifted = others.filter((a) => (X.w.wind ? a.dx < 0 : a.dx > 0));
  const out14 = (a) => Math.sign(a.dx) * Math.min(14, Math.max(0, (X.w.wind ? X.stage.fx : X.stage.w - X.stage.fx) - 12 - Math.abs(a.dx)));
  await Promise.all(shifted.map((a) => up(X, a, a.dx + out14(a), { dir: Math.sign(a.dx), face: faceFire(a.dx), end: standing(X, a) })));
  // the couple takes hands, runs three steps and jumps over the embers
  arms(X, lead, "B");
  arms(X, back, "C");
  lead.x = X.cx - 62; lead.y = yAt(X, -62); back.x = lead.x - 16; back.y = yAt(X, -78);
  const ways = [lead, back].map((a, i) => up(X, a, -62 - i * 16, { dir: 1 }));
  await Promise.all(ways);
  await $(C.wait(700));
  [lead, back].forEach((a) => { a.speed = 75; });
  await Promise.all([up(X, lead, -28, { dir: 1, end: 6 }), up(X, back, -44, { dir: 1, end: 6 })]);
  [lead, back].forEach((a) => a.el.parentNode.appendChild(a.el));
  const land = Math.min(46, ...others.map((a) => a.x - X.cx).filter((dx) => dx > 0).map((dx) => dx - 20));
  await Promise.all([[lead, land], [back, land - 16]].map(([a, dx]) => C.jump(a, X.cx + dx, yAt(X, dx), 40, 4, 1500)));
  [lead, back].forEach((a) => C.land(a, null));
  [lead, back].forEach((a) => pose(X, a, 6, 1));
  await $(C.wait(1200));
  // the ring claps twice
  for (let i = 0; i < 2; i++) {
    others.forEach((a) => pose(X, a, 11));
    await $(C.wait(380));
    others.forEach((a) => pose(X, a, 12));
    await $(C.wait(380));
  }
  others.forEach((a) => pose(X, a, standing(X, a)));
  // back to their places round the front of the hill
  [lead, back].forEach((a) => { arms(X, a, ""); });
  const ms = (Math.max(...[lead, back].map((a) => a.x - X.cx - a.dx)) / 55) * 1000;
  await Promise.all([lead, back].map((a) => roundFront(X, a, a.dx, ms)));
  await Promise.all(shifted.map((a) => up(X, a, a.dx, { face: faceFire(a.dx), end: standing(X, a) })));
  // two pieces of fresh wood, laid on the embers
  const man = R.list.find((a) => a.key === "v0"), s = faceFire(man.dx), home = man.dx;
  const wood = lie(X, "logs", man.x + s * 9, man.y + 2, "wood");
  await $(show(X, wood));
  pose(X, man, 10, s);
  await $(C.wait(600));
  arms(X, man, "C");
  hold(X, man, "logs", LOGS_AT[0], LOGS_AT[1]);
  wood.el.remove();
  await $(C.wait(400));
  man.el.parentNode.appendChild(man.el);
  await $(up(X, man, -s * 26, { dir: s, end: 6 }));
  pose(X, man, 10, s);
  await $(C.wait(600));
  const laid = lie(X, "logs", X.cx - s * 4, yAt(X, 0) - 1, "wood");
  propDrop(man, "logs");
  await $(show(X, laid));
  arms(X, man, "");
  pose(X, man, 6, s);
  await $(C.wait(1200));
  await $(up(X, man, home, { dir: -s, face: s, end: standing(X, man) }));
  gone(X, laid, 2500);
  if (!(await setPile(X, "burning", 3000))) return;
  await $(C.wait(1500));
  await Promise.all(R.list.map((a) => gone(X, a)));
  void run;
}
const fadeTaper = (X, a, from, to) => X.run.fx(a.el.querySelector('[data-look="taper"]'), [{ opacity: from }, { opacity: to }], { duration: 600, fill: "forwards" }).finished.then(() => !X.run.dead);
// Close to the unlit pile, three strokes of the arm over its top and down
// its front while the snow goes.
async function sweep(X, man, s) {
  const { C } = X;
  if (!(await up(X, man, -s * 26, { dir: s, end: 19 }))) return false;
  pose(X, man, 19, s);
  X.run.wear(man.el, X.S.sweep, 10, 16, "sweep");
  const arm = man.el.querySelector('[data-look="sweep"]');
  arm.style.transformOrigin = "3px 3px";
  const swing = (from, to, ms) => X.run.fx(arm, [{ transform: `rotate(${from}deg)` }, { transform: `rotate(${to}deg)` }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished;
  await swing(20, -15, 300);
  const snow = setPile(X, "laid", 2400);
  for (let i = 0; i < 3; i++) {
    await swing(-15, 55, 550);
    await swing(55, -15, 350);
  }
  await snow;
  if (!(await C.wait(200))) return false;
  propDrop(man, "sweep");
  pose(X, man, 6, s);
  return C.wait(300);
}
async function lightScene(X) {
  const { C, stage } = X;
  const [p0, p1] = stage.pair, first = new Set(["v0", ...(stage.five ? [p0, p1] : ["v1", "v2"])]);
  const R = {};
  for (const s of stage.spots.filter((q) => first.has(q.who))) R[s.who] = ringAt(X, s.who, s.dx, { arm: s.who === "v0" && !X.w.snow ? "C" : "" });
  const man = R.v0, s = faceFire(man.dx), home = man.dx;
  // in snow it is upright behind him from the start: the near arm has to brush
  if (X.w.snow) X.run.wear(man.el, X.S.taperUp0, -4, 0, "taper");
  else hold(X, man, "taper", TAPER_AT[0], TAPER_AT[1]);
  await Promise.all(Object.values(R).map((a) => show(X, a)));
  await $(C.wait(1200));
  man.el.parentNode.appendChild(man.el);
  if (X.w.snow) await $(sweep(X, man, s));
  // the taper's end at the pile's foot
  await $(up(X, man, -s * 50, { dir: s, end: 6 }));
  if (X.w.snow) { // down to the wood
    arms(X, man, "Z");
    for (const i of [1, 2, 3]) {
      man.el.querySelector('[data-look="taper"]').src = X.S[`taperUp${i}`].url;
      await $(C.wait(220));
    }
  }
  await $(C.wait(2200));
  if (X.w.hood) { // the first time nothing catches
    await $(up(X, man, -s * 62, { dir: -s, face: s, end: 6 }));
    await $(C.wait(900));
    await $(up(X, man, -s * 50, { dir: s, end: 6 }));
    await $(C.wait(2200));
  }
  man.speed = 34;
  await $(up(X, man, home, { dir: -s, face: s, end: 6 }));
  await $(fadeTaper(X, man, 1, 0));
  propDrop(man, "taper");
  arms(X, man, "");
  // the fire catches
  if (!(await setPile(X, "catching", 2500))) return;
  await $(C.wait(1000));
  D_MARK(X, "lit");
  if (!(await setPile(X, X.w.hood ? "low" : "burning", 3000))) return;
  Object.values(R).forEach((a) => warm(X, a));
  // the others walk up the hill and take their places
  const rest = stage.spots.filter((q) => !first.has(q.who));
  await Promise.all(rest.map(async (q, i) => {
    const a = figure(X, q.who), sd = Math.sign(q.dx), end = sd < 0 ? -(stage.fx - 8) : stage.w - stage.fx - 8;
    const start = sd * Math.max(Math.abs(end), Math.abs(q.dx) + 30);
    a.dx = q.dx;
    a.speed = 36;
    place(X, a, X.cx + start, yAt(X, start), -sd);
    R[q.who] = a;
    warm(X, a);
    show(X, a);
    return up(X, a, q.dx, { dir: -sd, face: -sd, end: 6 });
  }));
  await $(C.wait(2000));
  await Promise.all(Object.values(R).map((a) => gone(X, a)));
}
// A storm: two at the foot of the hill look up at the covered pile and go.
async function coverScene(X) {
  const { C, stage } = X;
  const foot = -Math.min(stage.fx - 14, 2 * X.sides.l - 4);
  const two = ["v4", "v3"].map((k, i) => {
    const a = figure(X, k, { hood: true });
    a.speed = 46;
    place(X, a, X.cx + foot - 34 + i * 22, X.ground, 1);
    show(X, a);
    return a;
  });
  await Promise.all(two.map((a, i) => up(X, a, foot + i * 22, { dir: 1, end: 6 })));
  await $(C.wait(900));
  two.forEach((a) => pose(X, a, 13));
  await $(C.wait(3500));
  two.forEach((a) => pose(X, a, 6));
  await $(C.wait(800));
  two.forEach((a) => { gone(X, a, 1500); });
  await Promise.all(two.map((a, i) => up(X, a, foot - 34 + i * 22, { dir: -1 })));
}
// The small hours: a man with a lantern looks the laid pile over.
async function laidScene(X) {
  const { C } = X, end = X.stage.w - X.stage.fx - 8;
  const a = figure(X, "la", { arm: "C", name: "lantern-man" });
  a.speed = 30;
  place(X, a, X.cx + end, yAt(X, end), -1);
  lanternIn(X, a, LANTERN_AT);
  show(X, a);
  await $(up(X, a, 28, { dir: -1, end: 6 }));
  await $(C.wait(700));
  pose(X, a, 15);
  propDrop(a, "lantern");
  lanternIn(X, a, LANTERN_UP);
  await $(C.wait(1800));
  pose(X, a, 6);
  propDrop(a, "lantern");
  lanternIn(X, a, LANTERN_AT);
  await $(C.wait(700));
  X.run.later(((end - 28) / a.speed) * 1000 - 500, () => gone(X, a));
  await $(up(X, a, end, { dir: 1 }));
  await $(C.wait(500));
}

// ---- the well's scenes (wx: the well's middle; g: the card's top)
const garland = (X, v, ms = 700) => wellSet(X.run, X.well, { f: v }, ms);
async function goOff(X, a, x, dir) {
  X.run.later(Math.max(0, (Math.abs(x - a.x) / a.speed) * 1000 - 500), () => gone(X, a));
  return go(X, a, [[x, a.y]], { dir });
}
function walker(X, key, x, d, o = {}) {
  const a = figure(X, key, o);
  a.speed = X.speed;
  place(X, a, x, X.wellGround, d);
  return a;
}
// Come in from the card's end (side -1 left, 1 right) to x.
async function come(X, a, x) {
  show(X, a);
  return go(X, a, [[x, a.y]], { end: 6 });
}
const BASKET_DX = -54;
async function earlyScene(X) {
  const { C } = X, wx = X.wx, y = X.wellGround;
  const a = walker(X, "wa", X.wellLeft + 14, 1, { arm: "Z" });
  hold(X, a, "basket", BASKET_AT[0], BASKET_AT[1]);
  await $(come(X, a, wx - 68));
  const basket = lie(X, "basket", wx + BASKET_DX, y, "flowers");
  unhold(a, "basket");
  basket.el.style.opacity = "1";
  arms(X, a, "");
  pose(X, a, 10, 1);
  await $(C.wait(900));
  pose(X, a, 6);
  await $(C.wait(500));
  await $(go(X, a, [[wx - 38, y]], { end: 9, face: 1 }));
  await $(C.wait(1800));
  pose(X, a, 13, 1);
  await $(C.wait(3000));
  pose(X, a, 6);
  await $(C.wait(800));
  await Promise.all([gone(X, a), gone(X, basket)]);
}
async function dressScene(X) {
  const { C } = X, wx = X.wx, y = X.wellGround;
  const basket = lie(X, "basket", wx + BASKET_DX, y, "flowers");
  const a = walker(X, "wa", X.wellLeft + 14, 1), b = walker(X, "wb", X.wellRight - 14, -1, { arm: "Z" });
  hold(X, b, "ribbons", RIBBONS_AT[0], RIBBONS_AT[1]);
  await $(show(X, basket));
  await Promise.all([come(X, a, wx - 70), come(X, b, wx + 56)]);
  pose(X, a, 10, 1);
  await $(C.wait(600));
  pose(X, a, 6, 1);
  arms(X, a, "Z");
  hold(X, a, "garland", GARLAND_AT[0], GARLAND_AT[1]);
  await $(C.wait(300));
  a.el.parentNode.appendChild(a.el);
  await $(go(X, a, [[wx - 40, y]], { end: 6 }));
  D_MARK(X, "dressed");
  for (let i = 1; i <= 3; i++) {
    pose(X, a, i % 2 ? 9 : 6, 1);
    await garland(X, i, 900);
    if (i < 3) await $(go(X, a, [[wx - 40 + i * 6, y]], { end: i % 2 ? 9 : 6 }));
    await $(C.wait(500));
  }
  unhold(a, "garland");
  arms(X, a, "");
  await $(go(X, a, [[wx - 76, y]], { dir: -1, face: 1 }));
  basket.el.parentNode.appendChild(basket.el);
  // the ribbons: the right post, then the left, with both hands
  await $(go(X, b, [[wx + 34, y]], { end: 6 }));
  unhold(b, "ribbons");
  arms(X, b, "");
  pose(X, b, 18, -1);
  await $(C.wait(1500));
  await $(wellSet(X.run, X.well, { r: 1 }));
  await $(C.wait(700));
  arms(X, b, "Z");
  hold(X, b, "ribbons", RIBBONS_AT[0], RIBBONS_AT[1]);
  pose(X, b, 6, -1);
  await $(go(X, b, [[wx - 32, y]], { dir: -1, face: 1 }));
  unhold(b, "ribbons");
  arms(X, b, "");
  pose(X, b, 18, 1);
  await $(C.wait(1500));
  await $(wellSet(X.run, X.well, { r: 2 }));
  await $(C.wait(700));
  pose(X, b, 6, 1);
  // they step back side by side and look
  await $(go(X, b, [[wx - 56, y]], { dir: -1, face: 1 }));
  await $(C.wait(2500));
  // the one walks off past the well, then the other carries the basket away
  await $(goOff(X, b, X.wellRight - 10, 1));
  await $(go(X, a, [[wx + BASKET_DX - 16, y]], { face: 1 }));
  pose(X, a, 10, 1);
  await $(C.wait(700));
  pose(X, a, 6, 1);
  arms(X, a, "Z");
  hold(X, a, "basket", BASKET_AT[0], BASKET_AT[1]);
  basket.el.remove();
  await $(C.wait(500));
  pose(X, a, 6, -1);
  await $(goOff(X, a, X.wellLeft + 10, -1));
}
async function lookScene(X) {
  const { C } = X, wx = X.wx, y = X.wellGround, n = X.D.st.looks || 0;
  D_MARK(X, "looks", n + 1);
  if (n % 2 === 0) {
    const a = walker(X, "pa", X.wellRight - 14, -1);
    await $(come(X, a, wx + 42));
    await $(C.wait(3200));
    await $(goOff(X, a, X.wellLeft + 14, -1));
  } else {
    const a = walker(X, "wa", X.wellLeft + 14, 1, { arm: "Z" });
    hold(X, a, "flowers", FLOWERS_AT[0] + 2, FLOWERS_AT[1] + 4);
    await $(come(X, a, wx - 34));
    unhold(a, "flowers");
    arms(X, a, "");
    pose(X, a, 10, 1);
    await wellSet(X.run, X.well, { p: 1 }, 500);
    await $(C.wait(1500));
    arms(X, a, "");
    pose(X, a, 6, 1);
    await $(C.wait(1500));
    await $(goOff(X, a, X.wellLeft + 14, -1));
  }
}
async function asparagusScene(X) {
  const { C } = X, wx = X.wx, y = X.wellGround;
  D_MARK(X, "sold");
  const g = walker(X, "gr", X.wellRight - 14, -1, { arm: "Z" });
  g.speed = X.speed * 0.9;
  hold(X, g, "asparagus", ASPARAGUS_AT[0], ASPARAGUS_AT[1]);
  await $(come(X, g, wx + 52));
  const w = walker(X, "wa", X.wellLeft + 14, 1);
  w.speed = X.speed * 1.3;
  w.el.parentNode.appendChild(w.el);
  await $(come(X, w, wx + 14));
  pose(X, w, 17, 1);
  await $(C.wait(1600));
  for (let i = 0; i < 2; i++) { pose(X, w, 6, 1); await $(C.wait(300)); pose(X, w, 17, 1); await $(C.wait(300)); }
  pose(X, w, 6, 1);
  await $(C.wait(500));
  await Promise.all([goOff(X, w, X.wellLeft + 14, -1), C.wait(900).then(() => goOff(X, g, X.wellLeft + 14, -1))]);
}
const WELL_SCENES = { early: earlyScene, dress: dressScene, look: lookScene, asparagus: asparagusScene };
const HILL_SCENES = { laid: laidScene, light: lightScene, fire: fireScene, jump: jumpScene, cover: coverScene };

// ---- no hill, no well: a walker along the bottom of the screen
async function bottom(X) {
  const { C, ctx } = X, key = ctx.phase === "morning" ? "wa" : ctx.phase === "afternoon" ? "gr" : "la";
  const a = figure(X, key, { arm: key === "la" ? "C" : "Z", name: key === "la" ? "lantern-man" : key });
  a.el.style.opacity = "1";
  if (key === "wa") hold(X, a, "basket", BASKET_AT[0], BASKET_AT[1]);
  else if (key === "gr") hold(X, a, "asparagus", ASPARAGUS_AT[0], ASPARAGUS_AT[1]);
  else lanternIn(X, a, LANTERN_AT);
  return C.stroll(a, 1, Math.min(30000, ((innerWidth + 2 * a.w) / 45) * 1000));
}

const D_MARK = (X, mark, v) => diaryMark(X.D, mark, v);
async function johannistag(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "joDate", { hill: null, well: null }), p = plan(ctx, D.st), w = looksOf(ctx);
  const cards = pickStage(run, D), S = sprites();
  let hill = null, stage = null, well = null;
  if (cards.hill) {
    stage = stageOn(cards.hill.width, w.wind, w.hot && !w.day);
    hill = hillDecor(run, cards.hill, stage, p, w);
    stage = hill.data.stage;
  }
  if (cards.well) well = wellDecor(run, cards.well, p.well, w, ctx);
  if (!hill && !well) return castPass(run, { legs: null, speed: 46 }, (C) => bottom({ run, ctx, C, S, w, look: LOOKS.of(ctx), D, sides: null }).then(() => true));
  const wellScene = WELL_SCENES[p.scene], scene = wellScene && well ? wellScene : null;
  const card = scene ? cards.well : cards.hill;
  if (!card || (!scene && !hill)) return run.sleep(3000);
  return castPass(run, { legs: [cardLeg(card, 1, 14)], speed: 46, cycle: 560, stand: 6 }, async (C) => {
    if (!(await C.wait(400))) return false;
    const look = LOOKS.of(ctx), X = { run, ctx, C, S, w, look, D, hill, well, speed: speedFor(card) };
    if (hill) {
      // a pile that changed since it was drawn (a storm, a part of the day) cross-fades
      setPile(X, p.pile, 2000);
    }
    if (scene) {
      const b = firstBox(well);
      if (!b) return false;
      X.wx = b.x + b.w / 2;
      X.wellGround = card.top - (card.cap ? 2 : 0);
      X.wellLeft = card.l;
      X.wellRight = card.r;
      await scene(X);
    } else {
      const b = firstBox(hill);
      if (!b) return false;
      X.stage = hill.data.stage;
      X.cx = b.x + X.stage.fx;
      X.ground = card.top - (card.cap ? 2 : 0);
      X.sides = hillSides(X.stage.w / 2, X.stage.fx / 2);
      const run1 = HILL_SCENES[p.scene] || null;
      if (run1) await run1(X);
      else await $(C.wait(3000)); // no card for the well: the hill alone
    }
    return true;
  });
}

defineSeason({
  id: "johannistag-de",
  name: "Johannistag",
  since: "0.3.4",
  version: 2,
  aka: ["Johannisfeuer", "Johanni", "Johannisnacht"],
  cultures: ["germany"],
  date: DATE.fixed(6, 24),
  region: "nationwide",
  parts: { lead: { days: 0 }, day: {}, after: { days: 0 } },
  play: johannistag,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night", rising: false },
    actor: { name: "one of the ring", select: '[data-sf-actor="v0"]' },
    decor: { name: "the hill and its fire", id: "jo-hill", min: 1 },
  },
  internals: { ART, JO_PAL, FIGS, SHEETS, FIRE_ROWS, STATES, WELL_ROWS, THINGS, KEEP_OFF, FIRE_HALF, REACH, NEAR, PH, planOf: plan, sceneOf, looksOf, stageOn, hillRows, hillHeight, wellF, sprites },
});
} // end of the show's own code
}
