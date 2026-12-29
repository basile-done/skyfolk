// Skyfolk 0.3.4, show file "festzug-muenchen-de": built from src/seasons/festzug-muenchen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "festzug-muenchen-de";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorAt, boxesOf, breath, byTop, cardLeg, cast, castPass, cell, defineSeason, diaryMark, diaryOf, fadeFrame, fadeIn, fadeOut, firstBox, follow, frameEl, frameHtml, grid, hl, inkCost, lazyArt, line, nod, onActor, out, pen, propLive, puff, px, quietX, rise, setFrame, shown, snowTop, steadyGlowHtml, sway, sweat, wearFrame, windOf } = K;
{ // the show's own code
// festzug-muenchen-de: Münchner Festzug (the Saturday after 15 September and the Sunday: the brewery horses draw a garlanded wagon of closed barrels behind the Münchner Kindl on horseback; on Sunday a column in old festive dress with a horn, a drum and a flag thrower; a big wheel turns far off)
//
// The day told by the sun (the cell of the day), Saturday / Sunday:
//   small hours  a horse dozes by the stable / the thrower brushes his hat under the lamp.
//   dawn         the garland is hung once, then hoof and collar / everybody gathers.
//   morning      the parade: the Kindl and the barrel wagon, or the landlords'
//                carriage and two players / the column, the flag tossed.
//   afternoon    the wagon goes home, or a couple strolls / the flag at the corner.
//   dusk         the pair is unhitched once, then the wagon alone / home once, then a stroll.
//   night        hay, the collar on its peg / a stroll, or a greeting with a lantern.
// No drinking, tap, mug or gun; no lettering, arms or festival name. No umbrella:
// every hand is full, so capes. The stable, the dawn, the evenings, the walkers'
// plain dress and everything the weather changes are the show's own.

// ---- art
const FZ_PAL = {
  ...PAL,
  X: "#8d5a33", x: "#6b4124", m: "#e3cfa6", W: "#efe8da", // horse coat, its far legs, mane and feather
  H: "#4a3022", Y: "#f4cb45", // harness leather and its brass studs
  K: "#1b1920", // the habit
  J: "#2f3140", G: "#3f4d3a", B: "#6a4a33", R: "#8a3b36", N: "#3d5f66", C: "#c9b99a", // coats
  t: "#45403a", z: "#d9d5ca", // trousers, stockings
  h: "#2b2622", i: "#5b4632", // hats, hair
  F: "#3f9a4a", E: "#2f6b39", q: "#c8d98a", // flag and garland greens, hop cones
  M: "#d9a83a", // brass horn
  V: "#7a6a52", U: "#5f523f", // the rain cape
  Q: "#a9a294", S: "#75695a", // stone, wood shade
  T: "#b07a45", D: "#7d5230", // barrel wood
  I: "#8b9098", P: "#5c626b", // iron
  1: "#ffd97a", 2: "#4a6f9a",
};
const A = (frames, o = {}) => ({ frames, pal: FZ_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const cp = (g) => g.map((r) => [...r]);
const put = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((c, k) => c !== "." && px(g, x + k, y + j, c)));
const disc = (g, cx, cy, r, ch) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) px(g, cx + x, cy + y, ch); };
const block = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };

// ---- a heavy horse (30 × 32, facing right; the top 10 rows are a rider's).
// Frames 0–3 walk, 4 stand, 5 dozing (head low, a hind hoof on its toe), 6 a
// fore hoof lifted forward into a hand, 7 the same hoof half way.
const HG = { w: 30, h: 32, dy: 10 };
const HEAD_UP = [
  ".......X.X..",
  "......mXXX..",
  ".....mmXXXX.",
  "....mmXXXkXX",
  "...mmXXXXXXX",
  "..mmXXXXXXXX",
  ".mmXXXXX.XXx",
  "mmXXXXX.....",
  "mXXXXXX.....",
];
// Dozing: the neck hangs forward and the head low before the chest, the eye shut.
const HEAD_DOWN = [
  "mm..........",
  "mmXX........",
  ".mmXXX......",
  "..mmXXXX....",
  "...mxXXXX...",
  "....xxXXXXX.",
  "......xXXmXm",
  "......xXXXXX",
  ".......xXkkX",
  ".......xXXXX",
  "........XXXX",
  "........xaa.",
];
function horseFrame(f) {
  const g = grid(HG.w, HG.h), T = HG.dy;
  const doze = f === 5, lift = f === 6, half = f === 7;
  // legs: hip x, foot offset, near or far
  const walk = [[2, -2, -2, 2], [0, 0, 0, 0], [-2, 2, 2, -2], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]][f];
  const leg = (x, dx, ch) => {
    for (let r = 0; r < 8; r++) {
      const at = Math.round(x + (dx * r) / 7), foot = r >= 5;
      hl(g, at, at + (foot ? 3 : 2), T + 14 + r, r === 7 ? "k" : foot ? (ch === "X" ? "W" : "m") : ch);
    }
  };
  // rows of [from, to, colour] under the belly
  const bent = (rows) => rows.forEach(([a, b, ch], r) => hl(g, a, b, T + 14 + r, ch));
  leg(8, walk[1], "x");
  leg(17, walk[3], "x");
  // at rest one hind hoof stands on its toe, the heel clear of the ground
  // (the dark sole runs slanting from the raised heel down to the toe)
  if (doze) { bent([[4, 6, "X"], [4, 6, "X"], [4, 6, "X"], [3, 6, "W"], [3, 6, "W"], [4, 7, "W"], [5, 7, "k"], [6, 7, "k"]]); hl(g, 3, 4, T + 18, "k"); hl(g, 4, 5, T + 19, "k"); }
  else leg(4, walk[0], "X");
  if (lift) bent([[20, 23, "X"], [23, 26, "W"], [23, 26, "k"]]);
  else if (half) bent([[20, 22, "X"], [20, 22, "X"], [21, 23, "X"], [22, 24, "W"], [22, 24, "W"], [22, 25, "k"]]);
  else leg(20, walk[2], "X");
  // barrel, haunch and chest
  [[6, 21], [4, 23], [3, 23], [3, 23], [3, 23], [4, 22], [4, 22]].forEach(([a, b], i) => hl(g, a, b, T + 8 + i, "X"));
  // tail
  for (let r = 0; r < (doze ? 8 : 11); r++) hl(g, r < 2 ? 2 : 1, r < 2 ? 3 : r > 7 ? 2 : 3, T + 9 + r, "m");
  // neck and head (dozing: lower and forward)
  put(g, doze ? HEAD_DOWN : HEAD_UP, doze ? 18 : 17, T + (doze ? 8 : 0));
  return out(g);
}
const HORSE = [0, 1, 2, 3, 4, 5, 6, 7].map(horseFrame);
// An overlay on the horse's outlined grid (one pixel more each side), one per frame.
const over = (draw) => HORSE.map((_, f) => { const g = grid(HG.w + 2, HG.h + 2); draw((x, y, ch) => px(g, x + 1, y + 1, ch), f); return out(g); });
const collarAt = (P, x, y, f) => [[2, 0], [3, 0], [1, 1], [2, 1], [1, 2], [2, 2], [1, 3], [2, 3], [2, 4], [3, 4], [2, 5], [3, 5], [3, 6], [4, 6], [3, 7], [4, 7], [4, 8], [5, 8]].forEach(([a, b], i) => P(x + a, y + b, i % 4 === 1 ? "Y" : "H"));
const COLLAR_AT = [17, HG.dy + 5]; // the collar's place on the horse's art
const harness = (collar) => over((P, f) => {
  const d = f === 5 ? 2 : 0;
  if (collar) collarAt(P, COLLAR_AT[0] + d, COLLAR_AT[1] + d, f);
  for (let x = 6; x <= 20; x++) P(x, HG.dy + 11, x % 3 ? "H" : "Y"); // the trace along the side
  for (let y = 8; y <= 13; y++) { P(12, HG.dy + y, y % 2 ? "H" : "Y"); P(5, HG.dy + y, y % 2 ? "H" : "Y"); }
});
const horseSnow = over((P, f) => { for (let x = 5; x <= 16; x++) P(x, HG.dy + 8, "n"); for (let x = 3; x <= 5; x++) P(x, HG.dy + 10, "n"); P(f === 5 ? 25 : 24, HG.dy + (f === 5 ? 6 : 1), "n"); });
const horseSheet = over((P) => { for (let y = 8; y <= 13; y++) for (let x = 5; x <= 17; x++) P(x, HG.dy + y, y === 13 || x === 5 || x === 17 ? "U" : "2"); });
// The Kindl's horse: the rider is part of the picture. A black hooded habit
// edged with yellow, both hands on the reins.
function kindlFrame(f) {
  const g = cp(horseFrame(f)), R = (x, y, ch) => px(g, x + 1, y + 1, ch), H = (a, b, y, ch) => { for (let x = a; x <= b; x++) R(x, y, ch); };
  // the hood up, the face in it
  H(10, 13, 2, "K"); H(9, 14, 3, "K"); H(9, 14, 4, "K"); H(9, 14, 5, "K"); H(9, 13, 6, "K"); H(10, 13, 7, "K");
  H(12, 14, 4, "s"); H(12, 14, 5, "s"); R(13, 4, "k"); R(11, 4, "Y"); R(11, 5, "Y"); H(12, 14, 3, "Y"); H(12, 13, 6, "Y");
  // the body and wide sleeves to the hands
  for (let y = 8; y <= 17; y++) H(8, 14 + (y > 14 ? 1 : 0), y, "K");
  H(12, 17, 11, "K"); H(13, 18, 12, "K"); R(17, 11, "Y"); R(18, 12, "Y");
  H(19, 20, 12, "s"); H(19, 20, 13, "s");
  // the habit falling over the saddle, its hem yellow
  for (let y = 18; y <= 21; y++) H(10, 16, y, "K");
  H(10, 16, 22, "Y"); H(13, 16, 23, "k");
  // the reins from her hands to the horse's mouth
  for (let i = 0; i <= 8; i++) R(Math.round(20 + i), Math.round(13 + (i * 4) / 8 - (i > 3 && i < 7 ? -1 : 0)) - 1, "H");
  return out(g);
}
const KINDL = [0, 1, 2, 3, 4].map(kindlFrame);
const kindlSnow = [0, 1, 2, 3, 4].map(() => { const g = grid(HG.w + 2, HG.h + 2); hl(g, 11, 14, 3, "n"); for (let x = 5; x <= 8; x++) px(g, x + 1, HG.dy + 9, "n"); return out(g); });

// ---- people (14 × 22, facing right; 18 rows tall, 4 spare above).
// Frames: 0–3 walk, 4 stand, 5 6 working (the hands ahead), 7 bent, 8 the hat
// lifted, 9 carrying (both arms), 10 11 carrying and walking, 12 looking up,
// 13 an arm straight ahead, 14 a hand high, 15 seated, 16 hat in hand (bare),
// 17 brushing it, 18–21 walking arm in arm, 22 standing arm in arm, 23 bent
// with the hand low, 24 a nod, 25–28 walking with a hand on the staff over the
// shoulder, 29 a nod with a hand on a staff, 30 bent with the arm out under a
// hoof.
const FR = { stand: 4, work: 5, work2: 6, bent: 7, hat: 8, carry: 9, lookUp: 12, reach: 13, high: 14, sit: 15, bare: 16, brush: 17, link: 22, low: 23, nod: 24, shoulder: 25, nodHold: 29, hoof: 30 };
const CARRY_WALK = 10;
const STEP = [[-2, 2], [0, 0], [-1, 1], [0, 0]];
function figure(o, f) {
  const g = grid(14, 22), [P, H] = pen(g);
  const walk = f < 4 ? f : f === 10 ? 0 : f === 11 ? 2 : f >= 18 && f <= 21 ? f - 18 : f >= 25 && f <= 28 ? f - 25 : 1;
  const bend = f === 7 || f === 23 || f === 30 ? 3 : 0, sit = f === 15, nodding = f === 24 || f === 29;
  const bare = f === 16 || f === 17;
  const lx = (y) => (bend && y < 16 ? Math.round((16 - y) / 3) : 0);
  // legs or skirt
  if (sit) { H(5, 11, 16, "t"); H(9, 11, 17, "t"); H(10, 11, 18, "t"); H(10, 12, 19, "k"); }
  else if (o.skirt) {
    [[5, 8], [4, 9], [4, 9], [3, 10], [3, 10], [3, 10]].forEach(([a, b], i) => H(a, b, 15 + i, o.skirt));
    [[6, 8], [6, 9], [6, 9], [6, 9], [6, 10]].forEach(([a, b], i) => H(a, b, 15 + i, o.apron));
    const [a, b] = STEP[walk]; H(5 + Math.sign(a), 6 + Math.sign(a), 21, "k"); H(8 + Math.sign(b), 9 + Math.sign(b), 21, "k");
  } else {
    const [a, b] = STEP[walk];
    for (let i = 0; i < 5; i++) {
      const y = 17 + i, k = i / 4, xa = Math.round(5 + a * k), xb = Math.round(7 + b * k), ch = i === 4 ? "k" : o.breeches && i > 1 ? "z" : o.legs || "t";
      H(xa, xa + 1 + (i === 4 ? 1 : 0), y, ch); H(xb, xb + 1 + (i === 4 ? 1 : 0), y, ch);
    }
  }
  // torso
  for (let y = 10; y <= 16; y++) H((y === 10 ? 5 : 4) + lx(y), (y === 10 ? 8 : 9) + lx(y), y, o.coat);
  if (o.apronM) for (let y = 13; y <= 19; y++) H(7 + lx(y), 9 + lx(y), y, o.apronM);
  if (o.shirt) P(8 + lx(11), 11, "w");
  // head
  // (a nod: the head alone goes forward and down, the body stays)
  const hx = lx(5) + (nodding ? 1 : 0), hy = bend || nodding ? 2 : 0;
  H(5 + hx, 8 + hx, 6 + hy, "s"); H(5 + hx, 9 + hx, 7 + hy, "s"); H(5 + hx, 8 + hx, 8 + hy, "s"); H(6 + hx, 7 + hx, 9 + hy, "s");
  // looking up under a hat, head and hat tip back: the brim rises in front and
  // the eye stays clear of it, with the nose above it
  const up = f === 12, tipped = up && !!o.hat;
  P(8 + hx, (up && !tipped ? 6 : 7) + hy, "k");
  if (tipped) { P(9 + hx, 5 + hy, "s"); P(9 + hx, 6 + hy, "s"); P(10 + hx, 6 + hy, "s"); }
  H(4 + hx, 5 + hx, 6 + hy, o.hair || "i"); P(4 + hx, 7 + hy, o.hair || "i");
  if (o.skirt) { H(5 + hx, 8 + hx, 4 + hy, o.hair || "i"); H(4 + hx, 9 + hx, 5 + hy, o.hair || "i"); P(3 + hx, 7 + hy, o.hair || "i"); P(3 + hx, 8 + hy, o.hair || "i"); P(4 + hx, 8 + hy, o.hair || "i"); }
  else if (bare || f === 8 || !o.hat) { H(5 + hx, 8 + hx, 5 + hy, o.hair || "i"); H(5 + hx, 7 + hx, 4 + hy, o.hair || "i"); }
  else if (tipped) { H(4 + hx, 7 + hx, 3 + hy, o.hat); H(4 + hx, 8 + hx, 4 + hy, o.hat); H(3 + hx, 4 + hx, 6 + hy, o.hat); H(5 + hx, 8 + hx, 5 + hy, o.hat); H(9 + hx, 10 + hx, 4 + hy, o.hat); }
  else { H(5 + hx, 8 + hx, 3 + hy, o.hat); H(5 + hx, 8 + hx, 4 + hy, o.hat); H(3 + hx, 10 + hx, 5 + hy, o.hat); }
  if (o.cape) {
    // a plain rain cape with its hood up: the face stays free
    for (let y = 10; y <= 18; y++) H(3 + lx(y) - (y > 14 ? 1 : 0), 9 + lx(y) + (y > 13 ? 1 : 0), y, y === 18 ? "U" : "V");
    if (!bare) { H(4 + hx, 8 + hx, 3 + hy, "V"); H(3 + hx, 9 + hx, 4 + hy, "V"); if (tipped) { H(3 + hx, 8 + hx, 5 + hy, "U"); H(9 + hx, 10 + hx, 4 + hy, "U"); } else H(3 + hx, 9 + hx, 5 + hy, "U"); for (let y = 6; y <= 9; y++) H(3 + hx, 4 + hx, y + hy, "V"); P(9 + hx, 6 + hy, "U"); }
  }
  // the instrument, then the arms over everything
  const sleeve = o.cape ? "U" : o.sleeve || (o.coat === "J" ? "P" : "S");
  const arm = (x1, y1, x0 = 7, y0 = 11) => { line(g, x0 + lx(y0), y0, x1, y1, sleeve); line(g, x0 + lx(y0), y0 + 1, x1, y1 + 1, sleeve); P(x1, y1, "s"); P(x1, y1 + 1, "s"); };
  if (o.horn) {
    H(9, 11, 8, "M"); P(9, 9, "M"); H(9, 11, 12, "M"); P(9, 10, "M"); P(9, 11, "M"); P(11, 9, "M");
    for (let y = 6; y <= 11; y++) P(y === 6 || y === 11 ? 12 : 13, y, "M");
    P(12, 7, "M"); P(12, 8, "M"); P(12, 9, "M"); P(12, 10, "M");
    arm(10, 11);
    return out(g);
  }
  if (o.drum) {
    line(g, 5, 10, 9, 14, "W");
    H(8, 12, 13, "w"); for (let y = 14; y <= 17; y++) { H(8, 12, y, "R"); P(8, y, "d"); } H(8, 12, 18, "w"); P(9, 15, "w"); P(11, 16, "w");
    const beat = f === 1 || f === 6 || (f === 3 && 0);
    arm(10, beat ? 11 : 8); line(g, 11, beat ? 12 : 8, 13, beat ? 12 : 5, "l");
    arm(8, beat ? 8 : 11, 6, 11); line(g, 9, beat ? 8 : 12, 12, beat ? 5 : 12, "l");
    return out(g);
  }
  if (f === 5) arm(11, 13); else if (f === 6) arm(12, 10);
  else if (f === 7) arm(11, 17, 8, 12);
  else if (f === 23) arm(13, 19, 8, 12);
  else if (f === 30) arm(13, 17, 8, 12);
  else if (f >= 25 && f <= 28) arm(10, 11);
  else if (f === 29) arm(11, 13);
  else if (f === 8) { if (o.lamp) arm(11, 13); arm(10, 3); H(8, 12, 1, o.hat || "h"); H(9, 11, 0, o.hat || "h"); }
  else if (f === 9 || f === 10 || f === 11) { arm(11, 12); arm(10, 13, 5, 11); }
  else if (f === 13) arm(12, 11);
  else if (f === 14) arm(11, 6);
  else if (f === 15) arm(10, 13);
  else if (f === 16 || f === 17) { arm(9, 13); H(8, 12, 14, o.hat || "h"); H(9, 11, 12, o.hat || "h"); H(9, 11, 13, o.hat || "h"); if (f === 17) arm(12, 12, 6, 11); else arm(11, 11, 6, 11); }
  else if (f >= 18 && f <= 22) { line(g, 7, 11, 9, 13, sleeve); line(g, 9, 13, 12, 12, sleeve); P(12, 12, "s"); }
  else { const sw = f < 4 ? [1, 0, -1, 0][f] : 0; arm(7 + sw, 15); }
  return out(g);
}
const WHO = {
  driver: { coat: "J", hat: "h", legs: "t" },
  stableman: { coat: "B", hat: "i", legs: "t", apronM: "C", hair: "h" },
  second: { coat: "G", hat: "h", legs: "t", hair: "a" },
  horn: { coat: "J", hat: "h", legs: "t", horn: true },
  drum: { coat: "J", hat: "h", legs: "t", drum: true, hair: "a" },
  thrower: { coat: "J", hat: "h", legs: "k", breeches: true, shirt: true },
  man: { coat: "B", hat: "h", legs: "k", breeches: true, shirt: true, hair: "a" },
  man2: { coat: "G", hat: "h", legs: "k", breeches: true, shirt: true },
  woman: { coat: "R", skirt: "E", apron: "C", hair: "a" },
  woman2: { coat: "N", skirt: "R", apron: "w", hair: "i" },
  walkerM: { coat: "N", legs: "P", hair: "h" },
  walkerW: { coat: "C", skirt: "J", apron: "J", hair: "a" },
  neighbour: { coat: "P", hat: "i", legs: "t", hair: "z", lamp: true },
};
const N_FRAMES = 31;
const PEOPLE = Object.fromEntries(Object.entries(WHO).flatMap(([k, o]) => [[k, o], [`${k}C`, { ...o, cape: true }]]).map(([k, o]) => [k, Array.from({ length: N_FRAMES }, (_, f) => figure(o, f))]));

// ---- the barrel wagon (40 × 26, facing right): five closed barrels on a flat
// bed, the driver's box in front. Frames: the spokes turn.
const WG = { w: 40, h: 26 };
const BARREL = ["..DDDD..", ".DTTTTD.", "DTITTITD", "DTTTTTTD", "DTTDDTTD", "DTITTITD", ".DTTTTD.", "..DDDD.."];
const BARRELS = [[1, 9], [10, 9], [19, 9], [5, 2], [15, 2]];
const wheel = (g, cx, cy, r, f) => {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.hypot(x, y), a = Math.atan2(y, x) + (f * Math.PI) / 16;
    if (d > r + 0.4) continue;
    if (d >= r - 1) px(g, cx + x, cy + y, "k"); else if (d < 1.2) px(g, cx + x, cy + y, "I"); else if (Math.abs(Math.sin(a * 4)) < 0.4) px(g, cx + x, cy + y, "a");
  }
};
// One length of the garland (7 × 5): green, pale hop cones, a flower.
const SEG = (i, wet) => {
  const g = grid(7, 5), G = wet ? "E" : "F", E = wet ? "o" : "E";
  [[1, 5], [0, 6], [0, 6], [1, 5]].forEach(([a, b], y) => hl(g, a, b, y, y % 2 ? G : E));
  px(g, 1, 1, "q"); px(g, 1, 2, "q"); px(g, 5, 2, "q"); px(g, 5, 3, "q"); px(g, 2, 4, E);
  const c = ["r", "y", "n"][i % 3]; px(g, 3, 1, c); px(g, 2, 2, c); px(g, 4, 2, c); px(g, 3, 2, "Y");
  return out(g);
};
const SEG_N = 6, segX = (i) => 1 + i * 6, SEG_Y = 16;
// The garland's two loose ends, over the wagon's ends: in wind they swing.
const tails = (f) => {
  const g = grid(WG.w, WG.h);
  for (const x of [2, 35]) {
    // hanging down past the wagon's bed; the wind lifts them out and back
    [0, 0, 0, 1, 2, 3, 3].forEach((d, y) => {
      const l = x + (x < 20 ? -1 : 1) * f * Math.min(d, 2), at = 18 + y - (f && y > 4 ? y - 4 : 0);
      px(g, l, at, y % 2 ? "E" : "F"); px(g, l + 1, at, y === 6 ? "y" : y === 3 ? "q" : "F");
    });
  }
  return out(g);
};
function wagonRows(f, gar, lit) {
  const g = grid(WG.w, WG.h);
  for (const [x, y] of BARRELS) put(g, BARREL, x, y);
  block(g, 0, 17, 37, 18, "b"); hl(g, 0, 37, 19, "a"); hl(g, 0, 37, 17, "l");
  block(g, 30, 13, 36, 16, "b"); hl(g, 29, 36, 12, "l"); // the box
  block(g, 37, 14, 37, 16, "a"); hl(g, 37, 39, 19, "a");
  wheel(g, 7, 21, 4, f); wheel(g, 29, 21, 4, f);
  if (gar) for (let i = 0; i < SEG_N; i++) { const s = SEG(i, gar === 2); put(g, s, segX(i), SEG_Y); }
  // the lantern on its iron at the front
  hl(g, 37, 38, 8, "I"); for (let y = 8; y <= 13; y++) px(g, 37, y, "I");
  block(g, 38, 9, 39, 11, lit ? "1" : "P"); hl(g, 38, 39, 12, "I");
  return out(g);
}
const WAGONS = Object.fromEntries([0, 1, 2].flatMap((gar) => [0, 1].map((lit) => [`wagon${gar}${lit}`, A([0, 1, 2, 3].map((f) => wagonRows(f, gar, lit)))])));
// overlays on the wagon's outlined grid: the cloth over the barrels, snow
const overW = (draw) => [0, 1, 2, 3].map(() => { const g = grid(WG.w + 2, WG.h + 2); draw(g); return out(g); });
const COVER = overW((g) => { [[7, 22], [6, 23], [5, 25], [3, 26], [2, 27], [2, 28], [2, 28], [1, 28], [1, 28], [1, 28], [1, 28], [1, 28], [1, 28], [1, 29], [1, 29]].forEach(([a, b], i) => hl(g, a, b, 2 + i, i % 5 === 4 || i === 14 ? "U" : "V")); });
const WSNOW = overW((g) => { for (const [x, y] of BARRELS) { hl(g, x + 3, x + 6, y + 1, "n"); } hl(g, 31, 37, 13, "n"); });
// ---- the flower carriage (40 × 26, facing right) with the landlord and his
// wife in plain festive clothes and hats. Frames: 0 1 rolling, 2 3 she waves.
function carriageRows(f, cape) {
  const g = grid(40, 26);
  const person = (x, coat, hat, woman) => {
    hl(g, x + 1, x + 4, 2, hat); hl(g, x + 1, x + 4, 3, hat); hl(g, x, x + 5, 4, hat);
    block(g, x + 1, 5, x + 4, 7, "s"); px(g, x + 4, 6, "k"); if (woman) block(g, x, 5, x + 1, 9, "a");
    block(g, x, 9, x + 5, 16, coat); hl(g, x + 2, x + 3, 8, "s"); if (!woman) px(g, x + 4, 10, "w");
    // a plain rain cape with its hood up over hat and hair, the face free
    if (cape) {
      hl(g, x + 1, x + 4, 2, "V"); hl(g, x, x + 4, 3, "V"); hl(g, x, x + 5, 4, "U"); block(g, x, 5, x + 1, 8, "V"); px(g, x + 5, 4, ".");
      block(g, x, 9, x + 5, 16, "V"); hl(g, x, x + 5, 9, "U"); for (let y = 10; y <= 16; y++) px(g, x, y, "U");
    }
  };
  person(8, "J", "h"); person(19, "R", "i", true);
  const arm = cape ? "U" : "R";
  if (f >= 2) { line(g, 23, 11, 27, 9, arm); line(g, 27, 9, f === 2 ? 27 : 29, 5, arm); px(g, f === 2 ? 27 : 29, 4, "s"); px(g, f === 2 ? 28 : 30, 4, "s"); }
  line(g, 13, 11, 17, 14, cape ? "U" : "P"); px(g, 18, 14, "s"); line(g, 24, 11, 28, 14, arm);
  // the open body, curved
  [[4, 30], [3, 31], [3, 31], [4, 30], [6, 28], [8, 26]].forEach(([a, b], i) => hl(g, a, b, 14 + i, i === 0 ? "l" : "R"));
  block(g, 30, 12, 34, 13, "b"); line(g, 31, 14, 37, 19, "a");
  wheel(g, 9, 20, 5, f % 2); wheel(g, 28, 21, 4, f % 2);
  // flowers along the side
  for (let i = 0; i < 9; i++) { const x = 4 + i * 3, y = 15 + (i % 2); px(g, x, y + 1, "F"); px(g, x + 1, y + 1, "F"); px(g, x, y, ["n", "y", "r"][i % 3]); px(g, x + 1, y, ["n", "y", "r"][i % 3]); px(g, x + 2, y + 1, "E"); }
  return out(g);
}
const CARRIAGE = [0, 1, 2, 3].map((f) => carriageRows(f));
const CARRIAGE_C = [0, 1, 2, 3].map((f) => carriageRows(f, true));
// snow on the two hats or hoods, on the carriage's outlined grid
const carriageSnow = [0, 1, 2, 3].map(() => { const g = grid(42, 28); for (const x of [8, 19]) { hl(g, x + 2, x + 5, 3, "n"); px(g, x + 1, 5, "n"); px(g, x + 6, 5, "n"); } return out(g); });
// a line of leather from a driver's hand to a horse's mouth, sagging a little
const rein = (w, h) => { const g = grid(w, h + 3); for (let i = 0; i < w; i++) { const k = i / (w - 1); px(g, i, Math.round(k * h + Math.sin(k * Math.PI) * 2), "H"); } return out(g); };
// ---- the flag on its short staff: two plain colours in quarters, no arms, no
// letters. (30 × 30; the hand is at column 15, row 27 in every frame.)
// Frames: 0 1 open and upright, 2 3 open over the shoulder, 4 furled over the
// shoulder, 5 furled upright, 6 half furled upright.
const HAND = [15, 27];
const cloth = (g, x0, y0, w, h, wave, lean = 0) => {
  for (let x = 0; x < w; x++) {
    const dy = wave ? Math.round(Math.sin((x / w) * Math.PI * 2 + wave * 1.6)) : 0, l = Math.round((x * lean) / w);
    for (let y = 0; y < h; y++) px(g, x0 + x, y0 + y + dy + l, (x < w / 2) === (y < h / 2) ? "F" : "y");
  }
};
function flagRows(f) {
  const g = grid(30, 30);
  if (f < 2) { cloth(g, 16, 12, 12, 10, f + 1); line(g, 15, 11, 15, 28, "a"); }
  else if (f < 4) { line(g, 17, 29, 3, 12, "a"); cloth(g, 0, 11, 9, 9, f - 1, 3); line(g, 9, 19, 3, 12, "a"); }
  else if (f === 4) { line(g, 17, 29, 3, 12, "a"); line(g, 4, 12, 11, 21, "F"); line(g, 5, 12, 12, 21, "y"); line(g, 4, 13, 11, 22, "F"); }
  else { line(g, 15, 11, 15, 28, "a"); if (f === 5) { block(g, 14, 12, 14, 21, "F"); block(g, 16, 12, 16, 21, "y"); px(g, 15, 14, "y"); px(g, 15, 18, "F"); } else cloth(g, 16, 12, 6, 10, 0); }
  px(g, 15, f < 2 || f > 4 ? 10 : 29, f < 2 || f > 4 ? "Y" : "a");
  return out(g);
}
const FLAG = [0, 1, 2, 3, 4, 5, 6].map(flagRows);
// the hand closed round the staff, over it
const FIST = (() => { const g = grid(2, 2); put(g, ["ss", "ss"], 0, 0); return out(g); })();

// A stroking hand and a bit of sleeve, come over the horse's neck from the far side.
const STROKE = (sleeve) => { const g = grid(8, 7); put(g, ["......SS", "......SS", "......SS", "....SSSS", "..SSSS..", "ssSS....", "ss......"].map((r) => r.replace(/S/g, sleeve)), 0, 0); return out(g); };
// ---- the stable's front (36 × 36): a wooden wall under a roof, the open
// door, a peg to its right. Frames: dry, snow.
function stableRows(snow) {
  const g = grid(36, 36);
  for (let i = 0; i < 7; i++) hl(g, 6 - i < 0 ? 0 : 6 - i, 29 + i > 35 ? 35 : 29 + i, i, snow && i < 3 ? "n" : "d");
  if (snow) hl(g, 0, 35, 6, "n");
  block(g, 1, 7, 34, 35, "b");
  for (let x = 5; x < 34; x += 5) for (let y = 7; y < 36; y++) px(g, x, y, "a");
  block(g, 9, 11, 25, 35, "a"); block(g, 11, 13, 23, 35, "o"); hl(g, 11, 23, 13, "k");
  hl(g, 29, 31, 17, "I"); px(g, 30, 18, "I");
  return out(g);
}
const STABLE = [false, true].map(stableRows);
const LANTERN = (lit) => { const g = grid(5, 8); put(g, ["..I..", ".III.", lit ? "I111I" : "IPPPI", lit ? "I1Y1I" : "IPPPI", lit ? "I111I" : "IPPPI", ".III."], 0, 0); return out(g); };
// a studded collar: on the peg or in two hands (7 × 10)
const COLLAR = (() => { const g = grid(7, 10); put(g, ["..HHH..", ".HY.YH.", ".H...H.", "HY...YH", "H.....H", "HY...YH", "H.....H", ".H...H.", ".HY.YH.", "..HHH.."], 0, 0); return out(g); })();
const HAY = (() => { const g = grid(13, 7); put(g, ["....yl.y.....", "..lyylyylyl..", ".ylylylylyly.", "lylylylylylyl", ".yylylylylyy.", "ylylylylylyly", ".l.ll.l.ll.l."], 0, 0); return out(g); })();
const BUCKET = (() => { const g = grid(8, 8); put(g, [".IIIIII.", "I......I", "IvvvvvvI", "bbbbbbbb", "IIIIIIII", ".bbbbbb.", ".bbbbbb.", ".IIIIII."], 0, 0); return out(g); })();
const CLOTH = (() => { const g = grid(4, 3); put(g, [".ww.", "wwww", "ww.."], 0, 0); return out(g); })();
const BRUSH = (() => { const g = grid(6, 3); put(g, ["aaaaaa", "llllll", "l.l.l."], 0, 0); return out(g); })();
const POST = [false, true].map((lit) => { const g = grid(11, 42); block(g, 4, 9, 5, 39, "P"); block(g, 3, 38, 6, 41, "I"); block(g, 2, 2, 7, 8, "I"); block(g, 3, 3, 6, 7, lit ? "1" : "g"); hl(g, 1, 8, 1, "I"); hl(g, 3, 6, 0, "I"); return out(g); });
const RING_MARK = [[".Y..", "..Y.", "Y.Y.", "..Y.", ".Y.."].map((r) => r)];
const NOTE = [["..yy", "..y.", "..y.", "yyy.", "yy.."]];
// ---- the big wheel (44 × 46), far off: it turns through an eighth, the
// cabins hanging upright, so the sixteen frames go round without a seam.
function wheelRows(k, lit) {
  const g = grid(44, 46), cx = 22, cy = 21, r = 17;
  line(g, cx, cy, 11, 45, "P"); line(g, cx, cy, 33, 45, "P"); hl(g, 8, 36, 45, "P");
  const a0 = (k / 16) * (Math.PI / 4);
  for (let t = 0; t < 360; t += 2) px(g, Math.round(cx + r * Math.cos((t * Math.PI) / 180)), Math.round(cy + r * Math.sin((t * Math.PI) / 180)), "I");
  for (let i = 0; i < 8; i++) {
    const a = a0 + (i * Math.PI) / 4, x = Math.round(cx + r * Math.cos(a)), y = Math.round(cy + r * Math.sin(a));
    line(g, cx, cy, x, y, "I");
    if (lit) for (const q of [0.4, 0.7]) px(g, Math.round(cx + r * q * Math.cos(a)), Math.round(cy + r * q * Math.sin(a)), "1");
    if (lit) px(g, Math.round(cx + r * Math.cos(a + Math.PI / 8)), Math.round(cy + r * Math.sin(a + Math.PI / 8)), "1");
    block(g, x - 1, y + 1, x + 2, y + 3, i % 2 ? "R" : "N"); hl(g, x - 1, x + 2, y + 1, lit ? "1" : "C");
  }
  disc(g, cx, cy, 2, "P");
  return out(g);
}
const WHEEL = [0, 1].map((lit) => Array.from({ length: 16 }, (_, k) => wheelRows(k, lit)));

const ART = {
  horse: A(HORSE), farHorse: A(HORSE, { pal: { ...FZ_PAL, X: "#5f3a22", x: "#472a18", m: "#c4ab7c", W: "#d8d0c0" } }), kindl: A(KINDL), harness: strip(harness(true)), stroke: strip([STROKE("S")]), strokeC: strip([STROKE("U")]), straps: strip(harness(false)), horseSnow: strip(horseSnow), sheet: strip(horseSheet), kindlSnow: strip(kindlSnow),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k, A(f)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [`${k}Snow`, strip(snowTop(f, { rel: true }))])),
  ...WAGONS, cover: strip(COVER), wagonSnow: strip(WSNOW), tails: A([tails(0), tails(1)], { ring: false }),
  ...Object.fromEntries([0, 1].flatMap((w) => Array.from({ length: SEG_N }, (_, i) => [`seg${w ? "W" : ""}${i}`, A([SEG(i, w)])]))),
  carriage: A(CARRIAGE), carriageC: A(CARRIAGE_C), carriageSnow: strip(carriageSnow), fist: A([FIST]), reins: A([rein(30, 2)]), lead: A([rein(12, 5)]), flag: A(FLAG),
  stable: A(STABLE), lantern: A([LANTERN(false), LANTERN(true)]), collar: A([COLLAR]), hay: A([HAY]), bucket: A([BUCKET]), cloth: A([CLOTH]), brush: A([BRUSH]), post: A(POST),
  mark: A(RING_MARK), note: A(NOTE), wheel: A(WHEEL[0]), wheelLit: A(WHEEL[1]),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
const TABLE = [
  ["asleep", ["garland", "brush"], ["einzug", "carriage"], ["homeward", "stroll"], ["unharness", "yard"], "stable"],
  ["brushing", "gather", "column", "flags", ["goinghome", "stroll"], ["stroll", "greet"]],
];
const ONCE = ["garland", "unharness", "goinghome"]; // the first of its pair, once for each record
// The second of the two days (by the date too: a day forced by name has index 0).
const sundayOf = (ctx) => ctx.dayIndex === 1 || !!(ctx.date && ctx.date.getDay() === 0);
// The scene: st the record's marks, n how many of this cell have played.
function sceneFor(ctx, st = {}, n = 0) {
  const e = TABLE[sundayOf(ctx) ? 1 : 0][cell(ctx)];
  if (typeof e === "string") return e;
  if (ONCE.includes(e[0])) return st[e[0]] ? e[1] : e[0];
  return e[n % 2];
}
// The parade's scenes go along one card, the stable's and the corner's on another.
const PARADE = ["einzug", "carriage", "homeward", "column", "goinghome"];
const DAY_CELL = (c) => c === 2 || c === 3;
function plan(ctx, st = {}) {
  const c = cell(ctx), fam = ctx.family, sunday = sundayOf(ctx), temp = ctx.temperature;
  const rain = fam === "rain" || fam === "storm", storm = fam === "storm", wind = windOf(ctx);
  // the cell's scene; of a pair, the first is the opener
  const e = TABLE[sunday ? 1 : 0][c], pair = typeof e !== "string";
  return {
    opener: pair ? e[0] : undefined, scene: pair ? e[1] : e,
    cell: c, sunday, rain, storm, fog: fam === "fog", snow: fam === "snow", cape: rain, umbrella: false,
    windy: wind >= 2, wind, breath: ctx.band === "freezing", warm: temp >= 20, hot: temp >= 25,
    lit: c === 0 || c >= 4 || fam === "fog", wheelLit: c >= 4 || c === 0,
    pace: (storm ? 1.35 : 1) * (temp >= 25 ? 0.75 : 1), toss: storm ? 0.5 : 1,
    // from the morning on the garland is on; at dawn once it has been hung
    garland: !sunday && (c >= 2 || (c === 1 && !!st.garland)),
  };
}
// What stands at the stable (or the corner) as a scene begins.
function stageState(P, scene, st = {}) {
  const atStable = !P.sunday;
  return {
    corner: P.sunday,
    wagon: atStable && !DAY_CELL(P.cell),
    garland: P.garland ? (P.rain ? 2 : 1) : 0,
    horse: atStable && ["asleep", "garland", "brush", "stable"].includes(scene) ? (scene === "asleep" ? 5 : 4) : -1,
    worn: scene === "stable" && !st.collar, // the horse comes in still wearing its collar
    peg: atStable && !(scene === "stable" && !st.collar) && !(scene === "unharness"),
    hay: scene === "stable" && !!st.hay,
    flag: P.sunday && scene === "brushing",
    bucket: atStable && P.warm && !DAY_CELL(P.cell),
    lit: P.lit, rain: P.rain, sway: P.windy, snow: P.snow,
  };
}
// How fast a column goes over dist px (px a second): in about secs, never
// slower than a slow walk; along a bare screen never over 40 s, however wide.
const paceOf = (dist, secs, pace = 1) => Math.max(30, Math.min(75, dist / secs), dist / 45) * pace;

// ---- cards
const NEEDS = { parade: [260, 100], stable: [220, 100], wheel: [170, 94] };
// Which cards the parade, the stable and the wheel take. day: with one card
// only, the parade has it by day and the stable otherwise.
function cardsFor(all, c, cost = () => 0, sunday = false) {
  const fit = (need, taken) => all.filter((k) => !taken.includes(k.el) && k.width >= NEEDS[need][0] && k.room >= NEEDS[need][1]);
  // (low: what a card with less than roomy above it costs; the stable, which
  // stays, would rather be low than stand over a button)
  const best = (list, roomy, low = 1e6) => list.map((k, i) => [k, (k.room >= roomy ? 0 : low) + cost(k) * 100 + i]).sort((a, b) => a[1] - b[1]).map((x) => x[0])[0] || null;
  // the stable stands where it covers least; the parade, which passes, takes another card
  let stable = best(fit("stable", []), sunday ? 150 : 100, 1e3);
  let parade = best(fit("parade", stable ? [stable.el] : []), 150);
  if (!parade && stable && DAY_CELL(c) && fit("parade", []).includes(stable)) { parade = stable; stable = null; }
  return { parade: parade && parade.el, stable: stable && stable.el };
}
const ground = (c) => (c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2);
const byEl = (run, el) => (el ? DECOR.forPass(run.owner).find((c) => c.el === el) : null) || null;
function chooseCards(X) {
  const { run, P } = X, W = X.W;
  const all = DECOR.forPass(run.owner), still = (el) => el && all.some((c) => c.el === el);
  // what is written or can be pressed counts, a picture does not
  // (the box stands in the card's middle; on Sunday only the lamp post stays)
  const cost = (k) => {
    const left = k.left + (k.width - LAY.w) / 2;
    return inkCost({ ...k, ink: solid(k) }, P.sunday ? left + LAY.post - 10 : left, P.sunday ? 20 : LAY.w, LAY.h);
  };
  let want = cardsFor(all, P.cell, cost, P.sunday);
  // one card is left to the wheel, where it can stand over nothing written
  const sp = X.S.wheel, wheel = all.filter((k) => k.width >= NEEDS.wheel[0] && k.room >= NEEDS.wheel[1] && k.el !== want.stable && !written(k, sp.w, sp.h)).sort((a, b) => b.room - a.room)[0];
  if (wheel) {
    const rest = cardsFor(all.filter((k) => k.el !== wheel.el), P.cell, cost, P.sunday);
    if ((!want.parade || rest.parade) && (!want.stable || rest.stable)) want = rest;
  }
  if (!still(W.parade) || W.cell !== P.cell) W.parade = want.parade;
  if (!still(W.stable) || W.cell !== P.cell) W.stable = want.stable;
  W.cell = P.cell;
}

// ---- decorations: the wheel, the stable or the corner
// What is written or can be pressed under the quietest w × up place above card c.
const solid = (c) => (Array.isArray(c.ink) ? c.ink.filter((q) => q.k >= 1 && q.b - q.t > 8) : c.ink);
function written(c, w, up) {
  const ink = solid(c);
  const lo = c.left + 4, hi = Math.max(lo, c.left + c.width - 4 - w);
  return quietX({ top: c.top, left: c.left, width: c.width, ink, free: c.free, room: c.room }, Math.round((lo + hi) / 2), w, up, lo, hi).cost;
}
function wheelDecor(run, X) {
  const S = X.S, sp = S.wheel;
  return run.decorate({
    id: "fz-wheel", zone: "centre-top", at: 0.75, w: sp.w, h: sp.h, inset: 6, sink: 2,
    data: { cards: new Set(), s: { lit: X.P.wheelLit, storm: X.P.storm } },
    pick: (cards, d) => {
      const free = (c) => c.width >= NEEDS.wheel[0] && c.el !== X.W.parade && c.el !== X.W.stable && c.room >= NEEDS.wheel[1] && !written(c, sp.w, sp.h);
      const had = cards.filter((c) => d.data.cards.has(c.el) && free(c));
      if (had.length) return had.slice(0, 1);
      const best = byTop(cards, free)[0];
      d.data.cards.clear();
      if (!best) return [];
      d.data.cards.add(best.el);
      return [best];
    },
    draw: (box) => {
      const { lit, storm } = box.data.s, s = lit ? S.wheelLit : S.wheel;
      box.el.innerHTML = frameHtml(s, 0, 0, 0, { attrs: `data-wheel data-lit="${lit ? 1 : 0}" data-slow="${storm ? 1 : 0}"` });
      const img = box.el.querySelector("img");
      run.fx(img, [{ transform: "translateX(0px)" }, { transform: `translateX(${-16 * s.w}px)` }], { duration: storm ? 10000 : 5000, easing: "steps(16)", iterations: Infinity });
    },
    grow: fadeIn,
    leave: fadeOut,
  });
}
// The stable's layout, px from its left: everything in it faces the door.
const LAY = { w: 224, h: 76, door: 36, doorway: 44, peg: 60, horse: 108, wagon: 178, lantern: 8, post: 36 };
function stageHtml(S, s) {
  const feet = LAY.h - 2, at = (sp, f, cx, y, o) => frameHtml(sp, f, cx - sp.w / 2, y - sp.h, o);
  if (s.corner) {
    return at(S.post, s.lit ? 1 : 0, LAY.post, feet + 2, { attrs: "data-post" })
      + (s.lit ? steadyGlowHtml(46, LAY.post, feet - 72, { opacity: 0.55, attrs: "data-glow" }) : "")
      + (s.flag ? frameHtml(S.flag, 5, LAY.post + 8 - (HAND[0] + 1) * 2, feet - (HAND[1] + 2) * 2, { attrs: 'data-leaning style="x"' }).replace('data-leaning style="x"', "data-leaning") : "");
  }
  let h = at(S.stable, s.snow ? 1 : 0, 36, feet + 2, { attrs: "data-stable" })
    + at(S.lantern, s.lit ? 1 : 0, LAY.lantern + 2, feet - 34, { attrs: `data-lamp="${s.lit ? 1 : 0}"` })
    + (s.lit ? steadyGlowHtml(38, LAY.lantern + 2, feet - 42, { opacity: 0.55, attrs: "data-glow" }) : "")
    + (s.peg ? at(S.collar, 0, LAY.peg + 2, feet - 14, { attrs: "data-peg" }) : "");
  if (s.wagon) {
    const sp = S[`wagon${s.garland}${s.lit ? 1 : 0}`], x = LAY.wagon - sp.w / 2, y = feet + 2 - sp.h;
    h += frameHtml(sp, 0, x, y, { flip: true, attrs: `data-wagon data-garland="${s.garland}"` })
      + (s.sway && s.garland ? frameHtml(S.tails, 0, x, y, { flip: true, attrs: "data-tails" }) : "")
      + (s.rain ? frameHtml(S.cover, 0, x, y, { flip: true, attrs: "data-cover" }) : "")
      + (s.snow ? frameHtml(S.wagonSnow, 0, x, y, { flip: true, attrs: "data-wsnow" }) : "")
      + (s.lit ? steadyGlowHtml(36, x + 4, y + 20, { opacity: 0.55, attrs: "data-glow" }) : "");
  }
  if (s.horse >= 0) {
    const x = LAY.horse - S.horse.w / 2, y = feet + 2 - S.horse.h, layer = (sp, a) => frameHtml(sp, s.horse, x, y, { flip: true, attrs: a });
    h += layer(S.horse, `data-horse="${s.horse}"`) + (s.worn ? layer(S.harness, "data-worn") : "") + (s.rain ? layer(S.sheet, "data-sheet") : "") + (s.snow ? layer(S.horseSnow, "data-hsnow") : "");
  }
  if (s.hay) h += at(S.hay, 0, 55, feet + 2, { attrs: "data-hay" });
  if (s.bucket) h += at(S.bucket, 0, 66, feet + 2, { attrs: "data-bucket" });
  return h;
}
function stageDecor(run, X, s) {
  const S = X.S;
  return run.decorate({
    id: "fz-stable", zone: "centre-top", at: 0.5, w: LAY.w, h: LAY.h, inset: 0, sink: 2,
    // (the corner does not slide: the box is nearly all empty, and the card
    // was chosen by what its post covers in the middle)
    slide: !s.corner,
    data: { s },
    pick: (cards) => cards.filter((c) => c.el === X.W.stable),
    draw: (box) => {
      box.el.innerHTML = stageHtml(S, box.data.s);
      const t = box.el.querySelector("[data-tails] img");
      if (t) swing(run, t, S.tails);
    },
    grow: fadeIn,
    leave: fadeOut,
    keep: () => !!X.W.stable && X.W.stable !== X.W.parade,
  });
}
// Set up the decorations for this sequence.
function dress(X, scene) {
  const { run, W, P } = X;
  if (!propLive(W.wheel)) W.wheel = wheelDecor(run, X);
  else {
    const s = W.wheel.data.s;
    if (s.lit !== P.wheelLit || s.storm !== P.storm) fadeFrame(run, W.wheel, { lit: P.wheelLit, storm: P.storm }, 1200, "s");
    else if (!W.wheel.boxes.size) DECOR.redraw(W.wheel);
  }
  if (W.stable && W.stable === W.parade) W.parade = null;
  const card = byEl(run, W.stable);
  if (!card) return null;
  const s = stageState(P, scene, W.D.st);
  if (!propLive(W.stage) || (boxesOf(W.stage)[0] && boxesOf(W.stage)[0].card.el !== W.stable)) {
    if (W.stage) { W.stage.data.s = s; DECOR.redraw(W.stage); }
    if (!propLive(W.stage) || !boxesOf(W.stage).length) W.stage = stageDecor(run, X, s);
  } else if (JSON.stringify(W.stage.data.s) !== JSON.stringify(s)) fadeFrame(run, W.stage, s, 900, "s");
  return card;
}
const setStage = (X, o) => { const d = X.W.stage; if (!propLive(d)) return; Object.assign(d.data.s, o); DECOR.redraw(d); };

// ---- the cast
const clamp01 = (v) => Math.max(0, Math.min(1, v));
// A breath in the cold at m = [dx ahead of the middle, dy under the top]: it
// starts before the mouth and drifts on as fast as its owner walks, so the
// walker never leaves it behind on its own face.
function breathe(run, el, m, every = 1100) {
  let was = null, next = performance.now() + 400 + Math.random() * 500;
  follow(run, el, (pos) => {
    const now = performance.now(), v = was ? (pos.x - was.x) / Math.max(1, now - was.t) : 0;
    was = { x: pos.x, t: now };
    if (now < next || !shown(el)) return;
    next = now + every + Math.random() * 500;
    puff(run, pos.x + pos.d * m[0], pos.top + m[1], { n: 9, spread: 11, ms: 800, colour: "#b6cce6", dx: v * 950, dy: 5, fixed: "sfFixed" in el.dataset });
  }, 100);
}
function cast1(X, C, key, name, o = {}) {
  const { S, P, run } = X, k = P.cape ? `${key}C` : key;
  const a = C.actor(S[k], name, { dress: (el) => LOOKS.dress(run, el, X.look, { umbrella: null, strips: { snow: S[`${k}Snow`] }, sweat: false }) });
  if (P.breath) breathe(run, a.el, [12, 20], 1300);
  a.stand = FR.stand;
  if (o.hidden !== false) a.el.style.opacity = "0";
  return a;
}
function horse1(X, C, o = {}) {
  const { S, P, run } = X, sp = o.kindl ? S.kindl : S.horse;
  const a = C.actor(o.far ? S.farHorse : sp, o.name || "horse", { cycle: 800 * (P.hot ? 1.3 : 1) });
  a.el.style.opacity = "0";
  if (o.harness) C.wear(a, S.harness, "harness");
  if (P.snow) C.wear(a, o.kindl ? S.kindlSnow : S.horseSnow, "snow");
  if (P.breath) breathe(run, a.el, [34, 33], 900);
  return a;
}
// A rig: horses, what they draw and who sits on it; one picture that comes,
// goes and moves together. → parts [{ a, dx, dy }] about its middle.
// two frames of a strip, back and forth for as long as it is shown
const swing = (run, img, sp) => run.fx(img, [{ transform: "translateX(0px)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 560, easing: "steps(2)", iterations: Infinity });
function wagonRig(X, C, y) {
  const { S, P, run } = X, gar = P.garland ? (P.rain ? 2 : 1) : 0;
  const far = horse1(X, C, { name: "team", harness: true, far: true });
  const wagon = C.actor(S[`wagon${gar}${P.lit ? 1 : 0}`], "wagon", { n: 4, cycle: 800 });
  wagon.el.style.opacity = "0";
  wagon.el.dataset.garland = gar;
  if (gar && P.windy) swing(run, C.wear(wagon, S.tails, "tails"), S.tails);
  if (P.rain) C.wear(wagon, S.cover, "cover");
  if (P.snow) C.wear(wagon, S.wagonSnow, "snow");
  if (P.lit) run.glow(wagon.el, 36, 78, 22);
  const driver = cast1(X, C, "driver", "driver");
  driver.still = FR.sit;
  const near = horse1(X, C, { name: "team", harness: true });
  const reins = C.actor(S.reins, "reins");
  reins.el.style.opacity = "0";
  const parts = [{ a: far, dx: 80, dy: -6 }, { a: wagon, dx: 0, dy: 0 }, { a: driver, dx: 24, dy: -20, f: FR.sit }, { a: near, dx: 62, dy: 0 }, { a: reins, dx: 58, dy: -22, f: 0 }];
  return { parts, far, near, wagon, driver, reins };
}
const poseRig = (C, rig, dir, moving) => rig.parts.forEach((p) => C.pose(p.a, p.f != null ? p.f : moving ? -1 : p.a.w === 62 ? 4 : 0, dir));
// Keyframes of actor a from a function of the time: at(t) → { x, y, o }.
function moveBy(C, a, secs, at, step = 0.15) {
  const n = Math.max(2, Math.ceil(secs / step)), kf = [];
  for (let k = 0; k <= n; k++) { const q = at((secs * k) / n); kf.push({ ...C.at(a, q.x, q.y), opacity: Math.round(clamp01(q.o) * 100) / 100, offset: k / n }); }
  const last = at(secs);
  a.x = last.x; a.y = last.y;
  return C.move(a.el, kf, secs * 1000);
}
// Units through a card (or the bare screen) from one end to the other. A
// unit: { parts, off (px behind the first), mid (px its middle is ahead of
// off) }; it fades as one at the card's ends. stop: { at (s), for (s) }.
function through(X, C, c, dir, units, o = {}) {
  const l = c ? c.l : 0, r = c ? c.r : innerWidth, enter = dir > 0 ? l : r, leave = dir > 0 ? r : l, y = ground(c);
  const last = Math.max(...units.map((u) => u.off)), dist = r - l + last + 30;
  const v = o.v || paceOf(dist, (o.secs || 20) - (o.stop ? o.stop.for : 0), X.P.pace);
  const stop = o.stop, secs = dist / v + (stop ? stop.for : 0);
  const stopAt = stop ? (stop.dist / v) : 0;
  const clock = (t) => (!stop || t < stopAt ? t : t < stopAt + stop.for ? stopAt : t - stop.for);
  const moves = [];
  for (const u of units) {
    const mid = (t) => enter + dir * (v * clock(t) - u.off);
    const alpha = (t) => Math.min(dir * (mid(t) - enter) / 24 + 0.2, dir * (leave - mid(t)) / 24 + 0.2);
    for (const p of u.parts) moves.push(moveBy(C, p.a, secs, (t) => ({ x: mid(t) + dir * p.dx, y: y + p.dy, o: alpha(t) })));
  }
  return { v, secs, stopAt, y, enter, leave, done: Promise.all(moves) };
}
const one = (a, off, o = {}) => ({ parts: [{ a, dx: 0, dy: 0, ...o }], off });
// A sound mark at the collars, now and then.
function sounds(X, C, list, sp, every, dy, until) {
  const tick = async () => {
    for (let i = 0; i * every < until * 1000; i++) {
      if (!(await C.wait(every))) return;
      for (const a of list) if (shown(a.el)) { const q = actorAt(a.el); if (q) rise(X.run, X.run.stage, sp, q.x + q.d * 10 + (i % 2) * 6, q.top + dy, { up: 16, ms: 1100 }); }
    }
  };
  tick().catch(() => {});
}
const scene = (X, c, script) => {
  const extra = [];
  const clear = () => extra.splice(0).forEach((e) => e.remove());
  X.extra = (el) => { if (c) el.dataset.sfTied = ""; else el.dataset.sfFixed = ""; X.run.stage.appendChild(el); extra.push(el); return el; };
  return castPass(X.run, { side: 1, legs: c ? [cardLeg(c, 1, 2)] : null, halt: clear, speed: 34 * X.P.pace, cycle: X.P.hot ? 700 : 560, stand: FR.stand }, async (C) => { try { await script(C); } finally { clear(); } });
};

// ---- the parade
async function einzug(X, c) {
  const { S } = X;
  return scene(X, c, async (C) => {
    const k = horse1(X, C, { kindl: true, name: "kindl" });
    const rig = wagonRig(X, C, 0);
    C.pose(k, -1, 1); poseRig(C, rig, 1, true);
    // two horse lengths between her horse's tail and the team's heads
    const units = [one(k, 0), { parts: rig.parts, off: 28 + 120 + 102 }];
    const t = through(X, C, c, 1, units, { secs: 24 });
    sounds(X, C, [rig.near], S.mark, 900, 26, t.secs);
    await t.done;
  });
}
async function carriagePass(X, c) {
  const { S, P, run } = X;
  return scene(X, c, async (C) => {
    const h = horse1(X, C, { harness: true });
    const car = C.actor(P.cape ? S.carriageC : S.carriage, "carriage", { n: 2, cycle: 500 });
    car.el.style.opacity = "0";
    car.el.dataset.seated = 2;
    if (P.cape) car.el.dataset.cape = 2;
    if (P.snow) C.wear(car, S.carriageSnow, "snow");
    if (P.breath) breathe(run, car.el, [12, 14], 1500);
    const reins = C.actor(S.reins, "reins");
    reins.el.style.opacity = "0";
    const horn = cast1(X, C, "horn", "horn"), drum = cast1(X, C, "drum", "drum");
    C.pose(h, -1, 1); C.pose(car, -1, 1); C.pose(horn, -1, 1); C.pose(drum, -1, 1); C.pose(reins, 0, 1);
    const units = [{ parts: [{ a: h, dx: 56, dy: 0 }, { a: car, dx: 0, dy: 0 }, { a: reins, dx: 34, dy: -20 }], off: 70 }, one(drum, 144), one(horn, 184)];
    const t = through(X, C, c, 1, units, { secs: 20 });
    sounds(X, C, [horn, drum], S.note, 1100, -2, t.secs);
    // she waves once, at the middle of the card
    const mid = ((t.leave - t.enter) / 2 + 70) / t.v;
    C.wait(mid * 1000).then(async (ok) => {
      if (!ok) return;
      car.el.dataset.waves = 1;
      C.cycle(car, 2, 2, 600, 1);
      if (await C.wait(1800)) C.pose(car, -1, 1);
    }).catch(() => {});
    await t.done;
  });
}
async function homeward(X, c) {
  return scene(X, c, async (C) => {
    const rig = wagonRig(X, C, 0);
    poseRig(C, rig, -1, true);
    const t = through(X, C, c, -1, [{ parts: rig.parts, off: 60 }], { secs: 18 });
    await t.done;
  });
}
// Two walk arm in arm, she on the near side a step behind his shoulder.
const pairUnit = (m, w, off) => ({ parts: [{ a: m, dx: 9, dy: -1 }, { a: w, dx: -10, dy: 0 }], off });
// (only she reaches for his arm: he walks as anybody does)
const linkWalk = (C, a, dir) => C.pose(a, { from: 18, n: 4, ms: a.cycle }, dir);
// The thrower walking with the staff over his shoulder: his hand stays on it.
const shoulderWalk = (C, a, dir) => C.pose(a, { from: 25, n: 4, ms: a.cycle }, dir);
async function strollPass(X, c, toWheel) {
  return scene(X, c, async (C) => {
    const m = cast1(X, C, "walkerM", "stroller"), w = cast1(X, C, "walkerW", "stroller");
    C.pose(m, -1, 1); linkWalk(C, w, 1);
    const l = c ? c.l : 0, r = c ? c.r : innerWidth, v = paceOf((r - l) / 1 + 40, 8.5, X.P.pace);
    const t = through(X, C, c, 1, [pairUnit(m, w, 20)], { v, stop: { dist: (r - l) / 2 + 20, for: 3 } });
    C.wait(t.stopAt * 1000).then(async (ok) => {
      if (!ok) return;
      // they stop, look up towards the wheel, and walk on
      const d = toWheel < (l + r) / 2 ? -1 : 1;
      C.pose(m, FR.lookUp, d); C.pose(w, FR.lookUp, d);
      if (await C.wait(2950)) { C.pose(m, -1, 1); linkWalk(C, w, 1); }
    }).catch(() => {});
    await t.done;
  });
}

// ---- the stable
const boxX = (X, c) => { const b = firstBox(X.W.stage); return b && b.card.el === c.el ? b.x : Math.round((c.l + c.r) / 2 - LAY.w / 2); };
const fade = (C, a, from, to, ms = 500) => C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// someone comes out of the door, or goes back in
async function out_(X, C, a, x0, x, y, secs) {
  C.place(a, x0, y, x < x0 ? -1 : 1);
  C.pose(a, -1);
  await $(moveBy(C, a, secs, (t) => ({ x: x0 + ((x - x0) * t) / secs, y, o: t / 0.5 })));
  C.pose(a, a.stand);
}
async function in_(X, C, a, x, secs) {
  const x0 = a.x, y = a.y;
  C.pose(a, -1, x < x0 ? -1 : 1);
  await $(moveBy(C, a, secs, (t) => ({ x: x0 + ((x - x0) * t) / secs, y, o: (secs - t) / 0.5 })));
}
const walk = async (C, a, x, face) => { if (Math.abs(x - a.x) > 1) await $(C.walk(a, null, x)); C.pose(a, a.stand, face != null ? face : a.d); };
async function asleep(X, c) {
  const { S, P } = X;
  return scene(X, c, async (C) => {
    const x = boxX(X, c), y = ground(c), man = cast1(X, C, "stableman", "stableman");
    // He is on the far side: the whole horse, the same pixels as the stable's
    // own picture, is laid over him, and only his hand comes over its neck.
    man.el.style.zIndex = 1;
    const far = y - 12, at = x + LAY.horse + 2, door = x + LAY.door;
    await $(C.wait(1500));
    const s = X.W.stage.data.s;
    for (const [sp, name] of [[S.horse, "nearhorse"], s.rain && [S.sheet, "nearsheet"], s.snow && [S.horseSnow, "nearsnow"]].filter(Boolean)) {
      const a = C.actor(sp, name);
      a.el.style.zIndex = 2;
      C.place(a, x + LAY.horse, y, -1);
      C.pose(a, s.horse, -1);
    }
    C.place(man, door, y, 1);
    C.pose(man, -1);
    await $(moveBy(C, man, 2, (t) => ({ x: door + ((at - door) * t) / 2, y: y - (12 * t) / 2, o: t / 0.5 })));
    C.pose(man, man.stand, -1);
    const hand = C.actor(P.cape ? S.strokeC : S.stroke, "hand"), hx = x + LAY.horse - 4, hy = y - 22;
    hand.el.style.zIndex = 3;
    hand.el.style.opacity = "0";
    C.place(hand, hx, hy, 1);
    C.pose(hand, 0, 1);
    await $(fade(C, hand, 0, 1, 250));
    hand.el.style.opacity = "1";
    // two long strokes down the neck, along the mane
    const stroke = (d) => Promise.all([
      C.move(man.el, [C.at(man, at - d, far), C.at(man, at - 6 + d, far)], 900),
      C.move(hand.el, [C.at(hand, hx - d, hy + d), C.at(hand, hx - 6 + d, hy + 6 - d)], 900),
    ]);
    for (let i = 0; i < 2; i++) { await $(stroke(0)); await $(stroke(6)); }
    await $(fade(C, hand, 1, 0, 250));
    hand.el.style.opacity = "0";
    man.x = at; man.y = far;
    C.pose(man, -1, -1);
    await $(moveBy(C, man, 2, (t) => ({ x: at + ((door - at) * t) / 2, y: far + (12 * t) / 2, o: (2 - t) / 0.5 })));
    await $(C.wait(1000));
  });
}
async function garlandScene(X, c) {
  const { S, P, run } = X;
  return scene(X, c, async (C) => {
    const x = boxX(X, c), y = ground(c), feet = y + 2;
    const second = cast1(X, C, "second", "second"), man = cast1(X, C, "stableman", "stableman");
    // the brush stays in his hand, coming and going
    second.stand = FR.work; second.carry = CARRY_WALK;
    run.wear(second.el, S.brush, 20, 24, "brush");
    await out_(X, C, second, x + LAY.door, x + LAY.horse - 18, y, 1.6);
    // long strokes along the horse's side while the other hangs the garland
    let brushing = true;
    const brush = (async () => {
      while (brushing) {
        for (const [f, dx] of [[FR.reach, 14], [FR.work, -14]]) {
          C.pose(second, f, 1);
          await $(C.move(second.el, [C.at(second, second.x, y), C.at(second, second.x + dx, y)], 750));
          second.x += dx;
        }
      }
      C.pose(second, FR.work, 1);
    })();
    brush.catch(() => {});
    // the garland over both arms: what is left of it goes with him
    man.stand = FR.carry; man.carry = CARRY_WALK;
    const seg = (i) => S[`seg${P.rain ? "W" : ""}${i}`];
    const load = [0, 1, 2].map((i) => run.wear(man.el, seg(i), [10, 18, 14][i], [22, 22, 28][i], `garland${i}`));
    const wx = x + LAY.wagon - 40, wy = feet - S.wagon01.h;
    const segAt = (i) => wx + 80 - ((segX(i) + 1) * 2 + seg(i).w / 2);
    await out_(X, C, man, x + 196 + 40, segAt(0) + 14, y, 2.2);
    for (let i = 0; i < SEG_N; i++) {
      await walk(C, man, segAt(i) + 13, -1);
      C.pose(man, FR.reach, -1);
      await $(C.wait(380));
      const el = X.extra(frameEl(seg(i), 0, segAt(i) - seg(i).w / 2, wy + SEG_Y * 2, { attrs: `data-hung="${i}"` }));
      run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      if (i % 2) load[(i - 1) / 2].remove();
      C.pose(man, FR.carry, -1);
      await $(C.wait(i === 0 ? 700 : 250));
    }
    man.stand = FR.stand; man.carry = null;
    C.pose(man, FR.stand, -1);
    // hung: the wagon keeps it
    diaryMark(X.W.D, "garland");
    setStage(X, { garland: P.rain ? 2 : 1 });
    clearHung(X);
    await $(C.wait(600));
    brushing = false;
    await brush;
    await in_(X, C, man, x + 236, 2);
    await in_(X, C, second, x + LAY.door, 2);
  });
}
const clearHung = (X) => X.run.stage.querySelectorAll("[data-hung]").forEach((e) => e.remove());
async function brushScene(X, c) {
  const { S, run } = X;
  return scene(X, c, async (C) => {
    const x = boxX(X, c), y = ground(c);
    const second = cast1(X, C, "second", "second"), man = cast1(X, C, "stableman", "stableman");
    await Promise.all([out_(X, C, second, x + LAY.door + 8, x + LAY.horse - 34, y, 1.4), (async () => {
      man.stand = FR.work; man.carry = CARRY_WALK;
      run.wear(man.el, S.cloth, 21, 25, "cloth");
      await out_(X, C, man, x + LAY.door, x + LAY.peg - 18, y, 1);
    })()]);
    const polish = (async () => {
      const x0 = man.x;
      for (let i = 0; i < 9; i++) { if (!(await C.move(man.el, [C.at(man, x0 + (i % 2 ? 3 : 0), y), C.at(man, x0 + (i % 2 ? 0 : 3), y)], 420))) return; }
    })();
    // the hand goes under the hoof, goes up with it and comes down with it
    C.pose(second, FR.low, 1);
    await $(C.wait(700));
    setStage(X, { horse: 7 });
    await $(C.wait(450));
    setStage(X, { horse: 6 });
    C.pose(second, FR.hoof, 1);
    await $(C.wait(2000));
    setStage(X, { horse: 7 });
    C.pose(second, FR.low, 1);
    await $(C.wait(550));
    setStage(X, { horse: 4 });
    await $(C.wait(600));
    C.pose(second, FR.stand, 1);
    await polish;
    await $(C.wait(400));
    await Promise.all([in_(X, C, second, x + LAY.door + 8, 1.6), in_(X, C, man, x + LAY.door, 1.2)]);
  });
}
// a walks dx px on; what of it is left of the line at cut is cut off
function doorIn(C, a, dx, secs, cut) {
  const x0 = a.x, y = a.y, n = Math.ceil(secs / 0.1), kf = [];
  const clip = (x) => `inset(-60px -60px -60px ${Math.round(cut - (x - a.w / 2))}px)`;
  const hidden = (x) => (cut > x - a.w / 2 ? clip(x) : "none");
  for (let k = 0; k <= n; k++) { const x = x0 + (dx * k) / n; kf.push({ ...C.at(a, x, y), clipPath: clip(x), offset: k / n }); }
  a.x = x0 + dx;
  return C.move(a.el, kf, secs * 1000).then((ok) => { if (ok) a.el.style.clipPath = hidden(a.x); return ok; });
}
async function unharness(X, c) {
  const { S } = X;
  return scene(X, c, async (C) => {
    const x = boxX(X, c), y = ground(c), wx = x + LAY.wagon;
    const rig = wagonRig(X, C, y);
    // the wagon is the stable's own picture: the rig's is not shown
    const team = [rig.far, rig.near], driver = rig.driver;
    const place = (p) => C.place(p.a, wx - p.dx, y + p.dy, -1);
    for (const p of rig.parts) if (p.a !== rig.wagon) { place(p); C.pose(p.a, p.a === driver ? FR.sit : p.a === rig.reins ? 0 : 4, -1); }
    driver.still = null;
    await Promise.all([...team, driver, rig.reins].map((a) => fade(C, a, 0, 1, 700)));
    await $(C.wait(2000));
    // he climbs down behind the team and unhooks the pair
    C.pose(driver, FR.stand, -1);
    await $(C.move(driver.el, [C.at(driver, driver.x, driver.y), C.at(driver, driver.x + 2, y)], 900, "ease-in"));
    driver.x += 2; driver.y = y;
    C.pose(driver, FR.bent, -1);
    await $(C.wait(1200));
    await $(fade(C, rig.reins, 1, 0, 400));
    // round to their heads, and he leads them in
    await walk(C, driver, rig.near.x - 36, 1);
    const rope = C.actor(S.lead, "rope");
    const ropeAt = () => C.place(rope, driver.x + 14, y - 22, 1);
    ropeAt();
    rope.el.style.opacity = "0";
    await $(fade(C, rope, 0, 1, 300));
    C.pose(driver, FR.stand, -1);
    await $(C.wait(700));
    // far enough for the last of them to be through the doorway
    const cut = x + LAY.doorway, go = cut - 36 - rig.near.x, secs = 5.5;
    C.pose(driver, -1, -1);
    team.forEach((a) => C.pose(a, -1, -1));
    C.pose(rope, 0, 1);
    // whatever has passed into the doorway is not seen any more
    await Promise.all([driver, rope, ...team].map((a) => doorIn(C, a, go, secs, cut)));
    diaryMark(X.W.D, "unharness");
    await $(C.wait(1500));
  });
}
async function yard(X, c) {
  return scene(X, c, async (C) => {
    const x = boxX(X, c), y = ground(c), man = cast1(X, C, "driver", "driver");
    await $(C.wait(800));
    await out_(X, C, man, x + LAY.door, x + LAY.wagon - 10, y, 3);
    C.pose(man, FR.reach, 1);
    man.el.dataset.hand = "barrel";
    await $(C.wait(2200));
    C.pose(man, FR.lookUp, 1);
    await $(C.wait(1800));
    await in_(X, C, man, x + LAY.door, 2.6);
  });
}
async function stableScene(X, c) {
  const { S, run, W } = X;
  return scene(X, c, async (C) => {
    const x = boxX(X, c), y = ground(c), man = cast1(X, C, "stableman", "stableman");
    man.stand = FR.carry; man.carry = CARRY_WALK;
    const hay = run.wear(man.el, S.hay, 8, 18, "hay");
    await out_(X, C, man, x + LAY.door - 14, x + 46, y, 1.6);
    C.pose(man, FR.bent, 1);
    await $(C.wait(700));
    hay.remove();
    diaryMark(W.D, "hay");
    setStage(X, { hay: true });
    await $(C.wait(700));
    man.stand = FR.stand; man.carry = null;
    C.pose(man, FR.stand, 1);
    if (W.stage && W.stage.data.s.worn) {
      // the collar off the horse's neck into both hands, and up on its peg
      await walk(C, man, x + LAY.horse - 34, 1);
      const col = C.actor(S.collar, "collar"), nx = x + LAY.horse - 13, ny = y - 14;
      C.place(col, nx, ny, 1);
      col.el.style.opacity = "0";
      C.pose(man, FR.reach, 1);
      await $(fade(C, col, 0, 1, 200));
      setStage(X, { worn: false });
      C.pose(man, FR.carry, 1);
      await $(C.move(col.el, [C.at(col, nx, ny), C.at(col, man.x + 12, y - 10)], 600));
      col.x = man.x + 12; col.y = y - 10;
      man.stand = FR.carry; man.carry = CARRY_WALK;
      const to = x + LAY.peg - 14, secs = Math.abs(to - man.x) / 26 + 0.3, dx = to + 12 - col.x;
      await Promise.all([C.walk(man, null, to, 26), C.move(col.el, [C.at(col, col.x, col.y), C.at(col, col.x + dx, col.y)], (Math.abs(to - man.x) / 26) * 1000 || 300)]);
      col.x += dx;
      man.stand = FR.stand; man.carry = null;
      C.pose(man, FR.reach, 1);
      await $(C.move(col.el, [C.at(col, col.x, col.y), C.at(col, x + LAY.peg + 2, y - 12)], 700));
      diaryMark(W.D, "collar");
      setStage(X, { peg: true });
      col.el.remove();
      await $(C.wait(400));
    }
    await walk(C, man, x + LAY.horse - 40, 1);
    for (let i = 0; i < 2; i++) { C.pose(man, FR.reach, 1); await $(C.move(man.el, [C.at(man, man.x, y), C.at(man, man.x + 8, y)], 700)); await $(C.move(man.el, [C.at(man, man.x + 8, y), C.at(man, man.x, y)], 700)); }
    C.pose(man, FR.stand, 1);
    await $(C.wait(600));
    await in_(X, C, man, x + LAY.door, 2);
  });
}

// ---- Sunday: the flag
// The flag in a thrower's hand, per way of holding it: the hand on the figure (art px) and the frame.
const HOLD = { up: { at: [11, 13], f: 0 }, sh: { at: [10, 12], f: 2 }, furled: { at: [10, 12], f: 4 }, stand: { at: [11, 13], f: 5 }, half: { at: [11, 13], f: 6 } };
const flagOff = (how) => [(HOLD[how].at[0] - HAND[0]) * 2, (HOLD[how].at[1] - HAND[1]) * 2];
function holdFlag(X, a, how) {
  const [x, y] = flagOff(how), sp = X.S.flag;
  let el = a.el.querySelector('[data-look="flag"]');
  if (!el) el = wearFrame(a.el, sp, x, y, "flag", HOLD[how].f);
  el.style.left = `${x}px`; el.style.top = `${y}px`;
  setFrame(el, sp, HOLD[how].f);
  el.dataset.how = how;
  // his hand is in front of the staff
  let fist = a.el.querySelector('[data-look="fist"]');
  if (!fist) fist = wearFrame(a.el, X.S.fist, 0, 0, "fist", 0);
  fist.style.left = `${HOLD[how].at[0] * 2 - 2}px`; fist.style.top = `${HOLD[how].at[1] * 2 - 2}px`;
  // the open cloth flutters, harder in the wind
  if (a.flutter) a.flutter();
  let on = true;
  a.flutter = () => { on = false; };
  if (how === "up" || how === "sh") (async () => {
    for (let i = 1; on && el.isConnected; i++) { if (!(await X.run.sleep(X.P.windy ? 170 : 620))) return; if (on) setFrame(el, sp, HOLD[how].f + (i % 2)); }
  })().catch(() => {});
  return el;
}
// The flag high, once round, and back into the same hand.
async function tossFlag(X, C, a) {
  const { S, P, run } = X, sp = S.flag;
  const el = a.el.querySelector('[data-look="flag"]'), q = actorAt(a.el);
  const room = X.room || 200, lift = Math.round(Math.max(20, Math.min(72, room - 70)) * P.toss);
  const [ox, oy] = flagOff("up"), at = onActor(q, [ox + sp.w / 2, oy + sp.h]);
  C.pose(a, FR.high, a.d);
  a.flutter && a.flutter();
  const flown = C.toss(sp, 0, at, at, lift, 1300, { attrs: `data-fz="tossed" data-lift="${lift}"` });
  const air = run.stage.querySelector('[data-fz="tossed"]');
  if (el) el.remove();
  const fist = a.el.querySelector('[data-look="fist"]');
  if (fist) fist.remove();
  if (air) {
    // it turns once about its own middle, the cloth fluttering in the wind
    const inner = air.firstChild;
    inner.style.transformOrigin = "50% 50%";
    if (a.d < 0) air.style.scale = "-1 1";
    run.fx(inner, [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: 1300 });
    if (P.windy) run.fx(air.querySelector("img"), [{ transform: "translateX(0px)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 340, easing: "steps(2)", iterations: Infinity });
  }
  await $(flown);
  C.pose(a, 6, a.d);
  holdFlag(X, a, "up");
}
async function brushing(X, c) {
  return scene(X, c, async (C) => {
    const x = boxX(X, c), y = ground(c), man = cast1(X, C, "thrower", "thrower");
    C.place(man, x + LAY.post + 36, y, -1);
    C.pose(man, FR.bare, -1);
    await $(fade(C, man, 0, 1));
    await $(C.wait(1200));
    for (let i = 0; i < 10; i++) { C.pose(man, i % 2 ? FR.bare : FR.brush, -1); await $(C.wait(450)); }
    C.pose(man, FR.hat, -1);
    await $(C.wait(500));
    C.pose(man, FR.stand, -1);
    await $(C.wait(1800));
    await $(fade(C, man, 1, 0));
  });
}
// The company of the column: the horn and the drum, two couples, the thrower.
function company(X, C) {
  const horn = cast1(X, C, "horn", "horn"), drum = cast1(X, C, "drum", "drum");
  const m1 = cast1(X, C, "man", "dancer"), w1 = cast1(X, C, "woman", "dancer"), m2 = cast1(X, C, "man2", "dancer"), w2 = cast1(X, C, "woman2", "dancer");
  return { horn, drum, pairs: [[m1, w1], [m2, w2]] };
}
async function gather(X, c) {
  const { run } = X;
  return scene(X, c, async (C) => {
    const l = c.l, r = c.r, y = ground(c), x = boxX(X, c);
    const man = cast1(X, C, "thrower", "thrower");
    holdFlag(X, man, "stand");
    const tx = x + LAY.post + 34;
    C.place(man, tx, y, 1);
    C.pose(man, FR.work, 1);
    await $(fade(C, man, 0, 1));
    const { horn, pairs } = company(X, C);
    const spots = [[horn, tx + 44], [pairs[0][0], tx + 74], [pairs[0][1], tx + 96], [pairs[1][0], tx + 126], [pairs[1][1], tx + 148]].map(([a, sx]) => [a, Math.min(sx, r - 14)]);
    // the one who goes furthest goes first: nobody walks through another
    await Promise.all(spots.map(async ([a, sx]) => {
      const from = r + 6 + (sx - tx - 44) * 1.2, secs = (from - sx) / 34;
      C.place(a, from, y, -1);
      C.pose(a, -1, -1);
      await $(moveBy(C, a, secs, (t) => ({ x: from + ((sx - from) * t) / secs, y, o: (from + ((sx - from) * t) / secs < r - 6 ? 1 : 0.2) })));
      C.pose(a, FR.stand, -1);
    }));
    await $(C.wait(700));
    // hats lifted and nods
    const men = [horn, pairs[0][0], pairs[1][0]], women = [pairs[0][1], pairs[1][1]];
    men.forEach((a) => a !== horn && C.pose(a, FR.hat, -1));
    C.pose(man, FR.nodHold, 1);
    women.forEach((a) => C.pose(a, FR.nod, -1));
    await $(C.wait(700));
    C.pose(man, FR.work, 1);
    women.forEach((a) => C.pose(a, FR.stand, -1));
    await $(C.wait(700));
    men.forEach((a) => C.pose(a, FR.stand, -1));
    await $(C.wait(2500));
    await Promise.all([man, horn, ...pairs.flat()].map((a) => fade(C, a, 1, 0, 700)));
  });
}
async function column(X, c) {
  const { S } = X;
  return scene(X, c, async (C) => {
    const { horn, drum, pairs } = company(X, C), man = cast1(X, C, "thrower", "thrower");
    holdFlag(X, man, "sh");
    const l = c ? c.l : 0, r = c ? c.r : innerWidth, half = (r - l) / 2;
    const k = Math.min(1, Math.max(0.75, (half - 16) / 166));
    const units = [one(man, Math.round(166 * k)), pairUnit(pairs[1][0], pairs[1][1], Math.round(116 * k)), pairUnit(pairs[0][0], pairs[0][1], Math.round(70 * k)), one(drum, Math.round(32 * k)), one(horn, 0)];
    C.pose(horn, -1, 1); C.pose(drum, -1, 1); shoulderWalk(C, man, 1);
    pairs.forEach(([m, w]) => { C.pose(m, -1, 1); linkWalk(C, w, 1); });
    const t = through(X, C, c, 1, units, { secs: 24, stop: { dist: half + Math.round(166 * k), for: 3.6 } });
    sounds(X, C, [horn], S.note, 1100, -2, t.secs);
    await $(C.wait(t.stopAt * 1000));
    // he stops in the middle of the card, the couples look back, the flag goes up
    C.pose(man, FR.stand, 1); C.pose(horn, FR.stand, 1); C.pose(drum, FR.stand, 1);
    pairs.flat().forEach((a) => C.pose(a, FR.stand, -1));
    holdFlag(X, man, "up");
    C.pose(man, 6, 1);
    await $(C.wait(500));
    await tossFlag(X, C, man);
    await $(C.wait(Math.max(0, 3600 - 500 - 1300 - 200)));
    holdFlag(X, man, "sh");
    shoulderWalk(C, man, 1); C.pose(horn, -1, 1); C.pose(drum, -1, 1);
    pairs.forEach(([m, w]) => { C.pose(m, -1, 1); linkWalk(C, w, 1); });
    await t.done;
  });
}
async function flags(X, c) {
  const { S } = X;
  return scene(X, c, async (C) => {
    const y = ground(c), x = boxX(X, c);
    const man = cast1(X, C, "thrower", "thrower"), drum = cast1(X, C, "drum", "drum"), m = cast1(X, C, "man", "dancer"), w = cast1(X, C, "woman", "dancer");
    const tx = x + LAY.post + 58, dx = tx - 36, cx = tx + 88;
    holdFlag(X, man, "up");
    C.place(man, tx, y, 1); C.pose(man, 6, 1);
    C.place(drum, dx - 6, y, 1); C.pose(drum, FR.stand, 1);
    C.place(m, cx + 11, y, -1); C.place(w, cx - 11, y, 1);
    C.pose(m, FR.stand, -1); C.pose(w, FR.stand, 1);
    await Promise.all([man, drum, m, w].map((a) => fade(C, a, 0, 1, 700)));
    // the drum beats time
    C.cycle(drum, 0, 2, 800, 1);
    sounds(X, C, [drum], S.note, 1600, -2, 17);
    await $(C.wait(1200));
    const toss = async () => { C.pose(man, 6, 1); await $(C.wait(400)); await tossFlag(X, C, man); await $(C.wait(1200)); };
    await toss();
    await toss();
    // the couple goes once round, arm in arm
    const secs = 4, turn = (a, p0) => {
      const n = 24, kf = [];
      for (let k = 0; k <= n; k++) { const p = p0 + (k / n) * 2 * Math.PI; kf.push({ ...C.at(a, cx + 10 * Math.cos(p), y + Math.round(5 * Math.sin(p))), offset: k / n }); }
      return C.move(a.el, kf, secs * 1000);
    };
    // the two change sides at each quarter: they turn so that her arm is
    // always towards him; the one in front changes at each half
    const face = async () => {
      for (let q = 0; q < 4; q++) {
        const left = q === 1 || q === 2; // he is left of her
        C.pose(m, -1, left ? 1 : -1); C.pose(w, { from: 18, n: 4, ms: 500 }, left ? -1 : 1);
        m.el.style.zIndex = q < 2 ? 2 : 0; w.el.style.zIndex = q < 2 ? 0 : 2;
        if (q < 3 && !(await C.wait(secs * 250))) return;
      }
    };
    m.el.dataset.turn = 1;
    face().catch(() => {});
    await $(Promise.all([turn(m, 0), turn(w, Math.PI)]).then((v) => v.every(Boolean)));
    delete m.el.dataset.turn;
    C.pose(m, FR.stand, -1); C.pose(w, FR.stand, 1);
    await $(C.wait(500));
    await toss();
    await $(C.wait(600));
    man.flutter && man.flutter();
    await Promise.all([man, drum, m, w].map((a) => fade(C, a, 1, 0, 700)));
  });
}
async function goinghome(X, c) {
  return scene(X, c, async (C) => {
    const l = c ? c.l : 0, r = c ? c.r : innerWidth, y = ground(c);
    const man = cast1(X, C, "thrower", "thrower"), drum = cast1(X, C, "drum", "drum"), m = cast1(X, C, "man", "dancer"), w = cast1(X, C, "woman", "dancer");
    diaryMark(X.W.D, "goinghome");
    const x0 = Math.round(l + (r - l) * 0.2);
    holdFlag(X, man, "up");
    C.place(man, x0, y, 1); C.pose(man, 5, 1);
    C.place(drum, x0 + 40, y, 1); C.pose(drum, FR.stand, 1);
    C.place(m, x0 + 86, y, 1); C.place(w, x0 + 67, y, 1); C.pose(m, FR.stand, 1); C.pose(w, FR.stand, 1);
    await Promise.all([man, drum, m, w].map((a) => fade(C, a, 0, 1, 700)));
    await $(C.wait(1500));
    // both hands furl it round its staff, and it goes over the shoulder
    for (const how of ["half", "stand"]) { C.pose(man, how === "half" ? 6 : FR.carry, 1); await $(C.wait(800)); holdFlag(X, man, how); await $(C.wait(600)); }
    C.pose(man, FR.carry, 1);
    await $(C.wait(500));
    holdFlag(X, man, "furled");
    C.pose(man, FR.shoulder + 1, 1);
    await $(C.wait(700));
    shoulderWalk(C, man, 1); C.pose(drum, -1, 1); C.pose(m, -1, 1); linkWalk(C, w, 1);
    const dist = r + 10 - x0, v = paceOf(dist, 9, X.P.pace), secs = dist / v;
    await Promise.all([man, drum, m, w].map((a) => {
      const ax = a.x, ay = a.y;
      return moveBy(C, a, secs, (t) => ({ x: ax + v * t, y: ay, o: (r + 6 - (ax + v * t)) / 24 }));
    }));
  });
}
async function greet(X, c) {
  const { run, S } = X;
  return scene(X, c, async (C) => {
    const y = ground(c), x = boxX(X, c), r = c.r;
    const m = cast1(X, C, "walkerM", "stroller"), w = cast1(X, C, "walkerW", "stroller"), n = cast1(X, C, "neighbour", "neighbour");
    const at = x + LAY.post + 50;
    C.place(m, at + 20, y, 1); C.place(w, at, y, 1);
    C.pose(m, FR.stand, 1); C.pose(w, FR.stand, 1);
    await Promise.all([m, w].map((a) => fade(C, a, 0, 1, 700)));
    n.stand = FR.work; n.carry = CARRY_WALK;
    const lamp = wearFrame(n.el, S.lantern, 20, 26, "lantern", 1);
    lamp.insertAdjacentHTML("beforebegin", steadyGlowHtml(34, 26, 34, { opacity: 0.55, attrs: "data-glow" }));
    const from = Math.min(r + 4, at + 160), meet = at + 50, secs = (from - meet) / 30;
    C.place(n, from, y, -1);
    C.pose(n, -1, -1);
    await $(moveBy(C, n, secs, (t) => ({ x: from - 30 * t, y, o: t / 0.8 })));
    C.pose(n, FR.work, -1);
    await $(C.wait(500));
    C.pose(n, FR.hat, -1);
    await $(C.wait(900));
    C.pose(m, FR.nod, 1); C.pose(w, FR.nod, 1);
    await $(C.wait(700));
    C.pose(m, FR.stand, 1); C.pose(w, FR.stand, 1);
    await $(C.wait(400));
    C.pose(n, FR.work, -1);
    await $(C.wait(500));
    // on his way, past them on the street's near side
    const end = Math.max(c.l, at - 70), s2 = (meet - end) / 30;
    n.el.style.zIndex = 3;
    C.pose(n, -1, -1);
    await $(moveBy(C, n, s2, (t) => ({ x: meet - 30 * t, y: y + Math.min(5, t * 10), o: (s2 - t) / 0.8 })));
    await Promise.all([m, w].map((a) => fade(C, a, 1, 0, 700)));
  });
}
// No card for it: along the bottom of the screen.
async function alone(X) {
  const { P, S } = X;
  return scene(X, null, async (C) => {
    const w = innerWidth, dist = w + 90, v = paceOf(dist, 16, P.pace);
    if (!P.sunday && P.cell === 2) {
      const k = horse1(X, C, { kindl: true, name: "kindl" });
      C.pose(k, -1, 1);
      await through(X, C, null, 1, [one(k, 30)], { v }).done;
    } else if (!P.sunday) {
      const man = cast1(X, C, "stableman", "stableman"), h = horse1(X, C);
      const rope = C.actor(S.lead, "rope");
      rope.el.style.opacity = "0";
      C.pose(man, -1, 1); C.pose(h, -1, 1); C.pose(rope, 0, 1);
      await through(X, C, null, 1, [{ parts: [{ a: man, dx: 36, dy: 0 }, { a: h, dx: -14, dy: 0 }, { a: rope, dx: 26, dy: -22 }], off: 50 }], { v }).done;
    } else {
      const man = cast1(X, C, "thrower", "thrower"), tosses = DAY_CELL(P.cell);
      holdFlag(X, man, "furled");
      shoulderWalk(C, man, 1);
      const t = through(X, C, null, 1, [one(man, 20)], { v, stop: tosses ? { dist: w / 2 + 20, for: 3.2 } : null });
      if (tosses) {
        X.room = 200;
        await $(C.wait(t.stopAt * 1000));
        C.pose(man, 6, 1); holdFlag(X, man, "up");
        await $(C.wait(300));
        await tossFlag(X, C, man);
        await $(C.wait(600));
        holdFlag(X, man, "furled");
        shoulderWalk(C, man, 1);
      }
      await t.done;
    }
  });
}

const PLAY = { asleep, garland: garlandScene, brush: brushScene, einzug, carriage: carriagePass, homeward, stroll: strollPass, unharness, yard, stable: stableScene, brushing, gather, column, flags, goinghome, greet };

async function festzug(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "fzDate", { n: {}, W: {} });
  const P = plan(ctx, D.st), W = D.W;
  W.D = D;
  const n = D.n[P.cell] | 0, what = sceneFor(ctx, D.st, n);
  const X = { run, ctx, P, W, S: sprites(), look: LOOKS.of(ctx) };
  clearHung(X);
  chooseCards(X);
  const stableCard = dress(X, what);
  // goinghome and Saturday's stroll go along the parade's card; where one card has both, the corner's
  let card = PARADE.includes(what) || (what === "stroll" && !P.sunday) ? byEl(run, W.parade) : stableCard;
  if (!card && what === "goinghome") card = stableCard;
  if (!(await run.settle(200))) return;
  X.room = card ? card.room : 200;
  let ok;
  if (!card) ok = await alone(X);
  else if (what === "stroll") { const b = firstBox(W.wheel); ok = await strollPass(X, card, b ? b.x : card.r); }
  else ok = await PLAY[what](X, card);
  if (ok !== false) D.n[P.cell] = n + 1;
  return ok;
}

defineSeason({
  id: "festzug-muenchen-de",
  name: "Münchner Festzug",
  since: "0.3.3",
  version: 2,
  cultures: ["germany"],
  date: DATE.weekdayOnOrAfter(9, 16, 6, 2),
  region: ["Bavaria"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: festzug,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the Münchner Kindl on her horse", select: '[data-sf-actor="kindl"]' },
    decor: { name: "the stable door", id: "fz-stable", min: 1 },
  },
  internals: { ART, FZ_PAL, FR, TABLE, sceneFor, plan, stageState, cardsFor, paceOf, sprites, HORSE, KINDL, WHO, PEOPLE, FLAG, BARRELS, SEG_N },
});
} // end of the show's own code
}
