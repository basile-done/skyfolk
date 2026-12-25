// Skyfolk 0.3.3, show file "martensmann-de": built from src/seasons/martensmann-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "martensmann-de";
export const helpers = ["diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blank, blankFirst, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, firstBox, frameHtml, grid, hl, lampsLit, lazyArt, line, out, propLeg, propSet, px, shadesOn, snowTop, steadyGlowHtml } = K;
{ // the show's own code
// martensmann-de: Martensmann (9 to 11 November, Lübeck to Schwerin): a barrel of wine is loaded onto a coach, rolls down the road past children and townspeople with the Martensmann and his lantern beside the driver, and is handed over
//
// One road, three main days, no lead-up and no afterglow. The barrel goes from
// the ground to the coach to the townspeople and never back within a day.
//   9 Nov   the coach and the barrel wait; the pair is hitched at dawn; two
//           townspeople roll the barrel up a plank and the coach sets out;
//           on the road by day, a halt for the night in the evening.
//   10 Nov  the night's halt; on the road with two children trotting after,
//           caps held out; from dusk townspeople gather by the halted coach.
//   11 Nov  the coach waits, arrives in the morning; in the afternoon the
//           barrel is handed over; then the coach stands empty.
// The barrel stays closed; nothing is thrown or given. The coach standing on
// its card is one decoration and the coach that rolls is an actor drawn by
// the same function, swapped in place. The look of the livery, how the barrel
// is loaded and handed over, the nights and every weather are the show's own.

// ---- art
const MM_PAL = {
  ...PAL, C: "#35425f", c: "#5a6a92", h: "#262833", p: "#c49456", O: "#a4662f", P: "#d29a5c", H: "#2c2826",
  B: "#8d4a2a", M: "#33211a", G: "#bfc3ca", m: "#6f737c", Y: "#c9a24a", T: "#55724f", t: "#7d9a70", q: "#8592a3", R: "#7a2f2a",
};
const box = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };

// The coach's grid: 64 x 28 art px, facing right. Cart and barrel at the rear,
// the box seat, the pole, the pair, and room for the horses' bucket in front.
const GW = 64, GH = 28;
function wheel(g, cx, cy, spin) {
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) {
    const r = Math.hypot(x, y);
    if (r <= 5.3 && r > 3.9) px(g, cx + x, cy + y, "k");
  }
  const s = spin ? [[1, 1], [-1, 1], [1, -1], [-1, -1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const [dx, dy] of s) for (let i = 1; i <= (spin ? 2 : 3); i++) px(g, cx + dx * i, cy + dy * i, "l");
  px(g, cx, cy, "y");
}
function cartArt(spin) {
  const g = grid(GW, GH);
  box(g, 2, 18, 35, 19, "a"); hl(g, 2, 35, 17, "b");
  hl(g, 20, 35, 16, "R"); box(g, 34, 13, 35, 17, "R");
  line(g, 35, 20, 44, 19, "a");
  wheel(g, 9, 22, spin);
  wheel(g, 29, 22, spin);
  return out(g);
}
// A barrel lying on its side, 17 x 10, its top left at (x, y): bulging staves
// and two dark hoops, a plain bung.
function barrelAt(g, x, y) {
  const inset = [3, 1, 0, 0, 0, 0, 0, 0, 1, 3];
  inset.forEach((n, i) => hl(g, x + n, x + 16 - n, y + i, i === 2 ? "P" : i > 6 ? "a" : "O"));
  for (const hx of [4, 12]) for (let i = 0; i < 10; i++) px(g, x + hx, y + i, "H");
  for (const ex of [0, 16]) for (let i = 2; i < 8; i++) px(g, x + ex, y + i, "b");
  hl(g, x + 7, x + 9, y + 4, "a");
}
function loadArt(kind) {
  const g = grid(GW, GH);
  if (!kind) return out(g);
  barrelAt(g, 3, 7);
  if (kind === 2 || kind === 4) { // a cloth over the top half: the ends and hoops stay in sight
    hl(g, 6, 16, 6, "t"); box(g, 5, 7, 17, 9, "T"); hl(g, 4, 18, 10, "T");
    for (const x of [4, 9, 14, 18]) px(g, x, 11, "T");
  }
  if (kind >= 3) { hl(g, 7, 15, 5, "n"); hl(g, 5, 17, 6, "n"); }
  return out(g);
}
// The two men on the box seat. mode: 1 the driver, 2 both, 3 both, the driver
// dozing, 4 both, the lantern raised, 5 the Martensmann alone, 6 the driver
// alone, dozing; lamp lit or not.
function crewArt(mode, lit) {
  const g = grid(GW, GH);
  if (!mode) return out(g);
  const dz = mode === 3 || mode === 6 ? 2 : 0;
  if (mode !== 5) {
  box(g, 31, 10, 35, 15, "b"); hl(g, 31, 35, 16, "a"); // driver: brown jacket, flat cap
  box(g, 32, 6 + dz, 35, 9 + dz, "s"); px(g, 35, 7 + dz, dz ? "a" : "k");
  hl(g, 32, 36, 5 + dz, "m"); hl(g, 32, 35, 4 + dz, "m");
  line(g, 35, 12, 38, 14, "b"); px(g, 39, 14, "s");
  }
  if (mode === 1 || mode === 6) return out(g);
  box(g, 21, 9, 26, 16, "C"); hl(g, 21, 26, 16, "c"); hl(g, 22, 25, 9, "n"); // the Martensmann
  hl(g, 22, 25, 13, "c"); box(g, 24, 13, 25, 14, "p");
  box(g, 22, 5, 25, 8, "s"); px(g, 25, 6, "k");
  hl(g, 22, 25, 2, "h"); hl(g, 22, 25, 3, "h"); hl(g, 20, 27, 4, "h"); hl(g, 21, 26, 4, "h");
  const up = mode === 4 ? 4 : 0, lx = 27, ly = 6 - up;
  line(g, 25, 12, lx, ly, "c"); px(g, lx, ly, "s");
  hl(g, lx, lx + 2, ly + 1, "H"); box(g, lx, ly + 2, lx + 2, ly + 4, lit ? "y" : "Y");
  px(g, lx, ly + 2, "H"); px(g, lx + 2, ly + 2, "H"); hl(g, lx, lx + 2, ly + 5, "H");
  return out(g);
}
// One horse, its hindquarters at x, facing right. legs: 0 standing, 1 and 2 a
// step; down: the head lowered.
function horse(g, x, body, mane, legs, down, blaze) {
  box(g, x + 1, 15, x + 13, 20, body); hl(g, x + 2, x + 12, 14, body);
  line(g, x, 15, x - 1, 22, mane);
  // the near horse: each pair of legs two wide, parting in a step; of the far
  // one only a leg of each pair shows
  const off = [0, -2, 2][legs];
  for (const [lx, i] of blaze ? [[2, 0], [11, 1]] : [[5, 0], [14, 1]]) {
    const o = i ? -off : off;
    for (const [dx, way] of blaze ? [[0, 1], [1, -1]] : [[0, 1]]) { line(g, x + lx + dx, 21, x + lx + dx + o * way, 26, body); px(g, x + lx + dx + o * way, 27, "k"); }
  }
  const hy = down ? 15 : 9;
  for (let i = 0; i < 4; i++) line(g, x + 11 + i, 17 - (down ? 0 : i), x + 15 + i, hy + 2, body);
  box(g, x + 15, hy, x + 18, hy + 3, body); box(g, x + 17, hy + 3, x + 20, hy + 5, body);
  px(g, x + 17, hy + 1, "k"); px(g, x + 15, hy - 1, body); px(g, x + 16, hy - 2, body);
  line(g, x + 11, 14, x + 15, hy, mane);
  if (blaze) line(g, x + 18, hy, x + 19, hy + 3, "n");
}
// kind: 0 none, 1 standing, 2 and 3 walking, 4 heads down, 5 blankets on.
function teamArt(kind) {
  const g = grid(GW, GH);
  if (!kind) return out(g);
  const step = kind === 2 ? 1 : kind === 3 ? 2 : 0, down = kind === 4;
  horse(g, 40, "G", "m", step ? 3 - step : 0, down, false);
  horse(g, 37, "B", "M", step, down, true);
  line(g, 40, 14, 40, 20, "H"); line(g, 47, 14, 49, 19, "H");
  if (kind === 5) { box(g, 39, 13, 46, 18, "R"); hl(g, 39, 46, 18, "y"); }
  return out(g);
}
// The water bucket beside the horses' feet.
function bucketArt(on) {
  const g = grid(GW, GH);
  if (on) { hl(g, 59, 63, 22, "H"); hl(g, 60, 62, 23, "v"); box(g, 60, 24, 62, 27, "q"); box(g, 59, 23, 59, 25, "q"); box(g, 63, 23, 63, 25, "q"); }
  return out(g);
}
// Behind the coach (22 art px, the bed's end at its right): the plank down
// from the bed, and the barrel waiting on the ground.
function tailArt(kind) {
  const g = grid(22, GH);
  if (kind) { line(g, 21, 17, 12, 27, "l"); line(g, 21, 18, 13, 27, "a"); }
  if (kind === 2) barrelAt(g, 0, 18);
  return out(g);
}

// ---- people. Frames: 0-3 walk, 4 jump, 5 slip, 6 standing, 7 reaching
// forward, 8 an arm raised, 9 a bow.
const POSES = [
  { legs: 1 }, { legs: 0 }, { legs: 2 }, { legs: 0 }, { legs: 1, arm: "up" }, { legs: 2, arm: "wide" },
  { legs: 0 }, { legs: 0, arm: "fwd" }, { legs: 0, arm: "up" }, { legs: 0, bow: 1 },
];
function person(o, q) {
  const g = grid(12, 20), b = q.bow ? 2 : 0, f = q.bow ? 2 : 0;
  const legs = [[[4, 4], [7, 7]], [[4, 2], [7, 9]], [[4, 5], [7, 6]]][q.legs];
  legs.forEach(([x0, x1]) => { line(g, x0, 14, x1, 18, o.trousers); hl(g, x1, x1 + 1, 19, "k"); });
  box(g, 3, 7 + b, 8, 13, o.coat);
  if (o.skirt) { box(g, 3, 13, 8, 15, o.coat); hl(g, 2, 9, 16, o.coat); }
  hl(g, 4, 7, 7 + b, o.collar);
  box(g, 4 + f, 3 + b, 7 + f, 6 + b, "s"); px(g, 7 + f, 4 + b, "k");
  hl(g, 4 + f, 7 + f, 2 + b, o.hat); hl(g, 4 + f, 8 + f, 1 + b, o.hat); if (o.long) box(g, 3 + f, 3 + b, 3 + f, 8 + b, o.hair);
  if (q.arm === "fwd") { hl(g, 8, 10, 9, o.coat); px(g, 11, 9, "s"); }
  else if (q.arm === "up") { line(g, 8, 8 + b, 10, 4, o.coat); px(g, 10, 3, "s"); }
  else if (q.arm === "wide") { line(g, 3, 9, 1, 7, o.coat); line(g, 8, 9, 10, 7, o.coat); px(g, 0, 6, "s"); px(g, 11, 6, "s"); }
  else { line(g, 6, 8 + b, 6, 12, o.arm); px(g, 6, 13, "s"); }
  return out(g);
}
const folk = (o) => POSES.map((q) => person(o, q));
const DRIVER = folk({ coat: "b", arm: "a", collar: "a", trousers: "a", hat: "m" });
const MAN = folk({ coat: "e", arm: "T", collar: "w", trousers: "a", hat: "a" });
const WOMAN = folk({ coat: "R", arm: "d", collar: "w", trousers: "a", hat: "y", long: true, hair: "a", skirt: true });
// The Martensmann on foot, 17 x 22: a knee-long dark coat, a broad dark hat,
// a pale collar, a tan belt pouch, the lantern held well out in front.
function lanternMan(q, lit) {
  const g = grid(17, 22), b = q.bow ? 2 : 0, f = q.bow ? 2 : 0;
  const legs = [[[4, 3], [7, 8]], [[4, 2], [7, 10]], [[4, 5], [7, 6]]][q.legs];
  legs.forEach(([x0, x1]) => { line(g, x0, 16, x1, 20, "h"); hl(g, x1, x1 + 1, 21, "k"); });
  box(g, 3, 8 + b, 8, 15, "C"); hl(g, 2, 9, 16, "C"); hl(g, 2, 9, 17, "c");
  hl(g, 4, 7, 8 + b, "n"); px(g, 5, 9 + b, "n");
  hl(g, 3, 8, 12, "c"); box(g, 6, 12, 7, 14, "p");
  box(g, 4 + f, 4 + b, 7 + f, 7 + b, "s"); px(g, 7 + f, 5 + b, "k");
  box(g, 4 + f, 1 + b, 7 + f, 2 + b, "h"); hl(g, 2 + f, 9 + f, 3 + b, "h");
  const up = q.arm === "up" ? 6 : 0, lx = 13, ly = 10 - up + b;
  line(g, 7, 10 + b, 12, ly, "c"); px(g, 13, ly, "s");
  hl(g, lx, lx + 2, ly + 1, "H"); box(g, lx, ly + 2, lx + 2, ly + 5, lit ? "y" : "Y");
  px(g, lx, ly + 2, "H"); px(g, lx + 2, ly + 2, "H"); hl(g, lx, lx + 2, ly + 6, "H");
  return out(g);
}
const MMAN = POSES.map((q) => lanternMan(q, false)), MMAN_LIT = POSES.map((q) => lanternMan(q, true));
// A child, 11 x 15, its cap held out upside down and empty.
function child(o, q) {
  const g = grid(11, 15);
  const legs = [[[3, 3], [5, 5]], [[3, 1], [5, 7]], [[3, 4], [5, 4]]][q.legs];
  legs.forEach(([x0, x1]) => { line(g, x0, 11, x1, 13, "a"); hl(g, x1, x1 + 1, 14, "k"); });
  box(g, 2, 6, 6, 10, o.coat); hl(g, 3, 5, 6, o.scarf);
  box(g, 2, 2, 5, 5, "s"); px(g, 5, 3, "k"); hl(g, 2, 5, 1, "a"); px(g, 2, 2, "a");
  const y = q.arm === "up" ? 5 : 8;
  line(g, 4, 7, 7, y, o.scarf); px(g, 7, y, "s");
  hl(g, 7, 10, y - 1, o.cap); px(g, 7, y - 2, o.cap); px(g, 10, y - 2, o.cap);
  return out(g);
}
const KID1 = POSES.map((q) => child({ coat: "u", scarf: "y", cap: "R" }, q)), KID2 = POSES.map((q) => child({ coat: "e", scarf: "w", cap: "b" }, q));
// The barrel alone, as it is rolled: two frames, the bung moving round.
const BARREL = [0, 1].map((k) => { const g = grid(17, 10); barrelAt(g, 0, 0); if (k) { hl(g, 7, 9, 4, "O"); hl(g, 7, 9, 7, "P"); } return out(g); });
// A town house with a lit window and a lamp post, 26 x 28.
function townArt(lit, snow) {
  const g = grid(26, 28);
  box(g, 1, 12, 16, 27, "w"); for (let i = 0; i <= 8; i++) hl(g, 8 - i, 9 + i, 4 + i, "R");
  box(g, 6, 19, 10, 27, "a"); px(g, 9, 23, "y");
  for (const x of [3, 12]) { box(g, x, 15, x + 2, 17, lit ? "y" : "v"); px(g, x + 1, 16, "a"); }
  line(g, 22, 11, 22, 27, "H"); hl(g, 20, 24, 27, "H"); hl(g, 20, 24, 6, "H"); box(g, 21, 7, 23, 10, lit ? "y" : "g"); hl(g, 21, 23, 11, "H");
  if (snow) { for (let i = 0; i <= 8; i++) { px(g, 8 - i, 3 + i, "n"); px(g, 9 + i, 3 + i, "n"); } hl(g, 20, 24, 5, "n"); }
  return out(g);
}
const snowy = (frames) => snowTop(frames, { rel: true });
const shades = (frames) => shadesOn(frames, (f, i) => { if (i === 9) return null; for (let y = 0; y < f.length; y++) { const x = f[y].indexOf("sssk"); if (x >= 0) return [y, x + 1, x + 4]; } return null; });
const kidShades = (frames) => shadesOn(frames, (f) => { for (let y = 0; y < f.length; y++) { const x = f[y].indexOf("sssk"); if (x >= 0) return [y, x + 1, x + 4]; } return null; });
const ART = {
  cart: { frames: [cartArt(false), cartArt(true)], pal: MM_PAL },
  load: { frames: [0, 1, 2, 3, 4].map(loadArt), pal: MM_PAL },
  crew: { frames: [...[0, 1, 2, 3, 4, 5, 6].map((m) => crewArt(m)), ...[2, 3, 4, 5].map((m) => crewArt(m, true))], pal: MM_PAL },
  team: { frames: [0, 1, 2, 3, 4, 5].map(teamArt), pal: MM_PAL },
  bucket: { frames: [bucketArt(false), bucketArt(true)], pal: MM_PAL },
  tail: { frames: [0, 1, 2].map(tailArt), pal: MM_PAL },
  blank: { frames: [out(grid(GW, GH))], pal: MM_PAL },
  barrel: { frames: BARREL, pal: MM_PAL },
  mm: { frames: MMAN, pal: MM_PAL },
  mmLit: { frames: MMAN_LIT, pal: MM_PAL },
  driver: { frames: DRIVER, pal: MM_PAL },
  man: { frames: MAN, pal: MM_PAL },
  woman: { frames: WOMAN, pal: MM_PAL },
  kid: { frames: KID1, pal: MM_PAL },
  kid2: { frames: KID2, pal: MM_PAL },
  mmSnow: { frames: snowy(MMAN), ring: false },
  driverSnow: { frames: snowy(DRIVER), ring: false },
  manSnow: { frames: snowy(MAN), ring: false },
  womanSnow: { frames: snowy(WOMAN), ring: false },
  kidSnow: { frames: snowy(KID1), ring: false },
  kid2Snow: { frames: snowy(KID2), ring: false },
  manShades: { frames: shades(MAN), ring: false },
  womanShades: { frames: shades(WOMAN), ring: false },
  kidShades: { frames: kidShades(KID1), ring: false },
  kid2Shades: { frames: kidShades(KID2), ring: false },
  town: { frames: [townArt(false), townArt(true), townArt(false, true), townArt(true, true)], pal: MM_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Per main day the six times (small hours, dawn … evening): one scene, or the
// one that opens and the one that follows it.
const TABLE = [
  ["wait", ["hitch", "wait"], ["load", "road"], "road", "road", "night"],
  ["night", ["setout", "road"], "children", ["children", "road"], "square", "square-night"],
  ["wait", ["hitch", "wait"], "arrive", ["handover", "done"], "done", "empty"],
];
// The mark that says a scene has been seen (its follower plays from then on);
// "children" and "road" take turns instead.
const SEEN = { hitch: "hitched", load: "loaded", setout: "gone", handover: "handed" };
// st: what the date has seen ({ hitched, loaded, gone, handed, unhitched });
// seq: the sequences begun. → { opener, scene (what follows it), now (this
// sequence), and what stands as it begins }.
function plan(ctx, st, seq) {
  st = st || {};
  seq = Number.isInteger(seq) && seq >= 0 ? seq : 0;
  const day = Math.max(0, Math.min(2, ctx.dayIndex | 0)), c = cell(ctx), v = TABLE[day][c], f = ctx.family;
  const opener = Array.isArray(v) ? v[0] : null, scene = Array.isArray(v) ? v[1] : v;
  const turns = opener === "children";
  const now = !opener ? scene : turns ? (seq % 2 ? scene : opener) : st[SEEN[opener]] ? scene : opener;
  const wet = f === "rain" || f === "storm", snow = f === "snow", wild = WILD(f);
  let barrel = "aboard";
  if (day === 0 && !st.loaded && (c <= 2)) barrel = "ground";
  if (day === 2 && (st.handed || c >= 4)) barrel = "gone";
  const early = c <= 1 && !st.hitched;
  const horses = day === 1 ? true : day === 0 ? !early : c === 5 ? false : c === 4 ? !st.unhitched : !early;
  const afoot = ["hitch", "wait", "setout", "empty"].includes(now) || (now === "done" && !horses);
  const crew = afoot ? "none" : now === "night" && day === 1 ? "doze" : "both";
  return {
    opener, scene, now, day, cell: c, barrel, horses, crew,
    tail: day !== 1,
    tarp: wet, snow,
    lamp: lampsLit(ctx) || ctx.phase === "dawn",
    town: ["night", "square", "square-night", "arrive", "handover"].includes(now) || (now === "done" && c === 3) || (now === "road" && day === 0 && c === 4),
    kids: now === "children" ? (wild ? 1 : 2) : 0,
    adults: now === "square" ? 3 : ["square-night", "arrive", "load", "handover"].includes(now) || (now === "road" && day === 0 && c === 4) ? 2 : 0,
    fog: f === "fog",
    bucket: ctx.band === "hot" || now === "night",
    blankets: ctx.band === "freezing",
    slow: snow ? 0.6 : 1,
  };
}
const sceneOf = (ctx, st, seq) => plan(ctx, st, seq).now;

// ---- where things are (px)
const TAIL = 44, RW = (GW + 2) * 2, RH = (GH + 2) * 2, SINK = 3, SEAT_LAMP = [58, 18];
const rigWidth = (tail) => RW + (tail ? TAIL : 0);
// Places beside a coach box on a card, outward from it, none past the card's
// ends: side "rear" (behind the coach, which faces d) or "front". widths: of
// the figures, nearest first; gap: px before the first. → the centres that fit.
function places(c, bx, d, side, widths, gap = 4) {
  const way = side === "rear" ? -d : d, edge = way > 0 ? bx.x + bx.w : bx.x;
  const at = [];
  let used = gap;
  for (const w of widths) {
    const x = edge + way * (used + w / 2);
    if (x - w / 2 < c.l + 2 || x + w / 2 > c.r - 2) break;
    at.push(x);
    used += w + 4;
  }
  return at;
}
// The room behind a coach box that faces d.
const rearRoom = (c, bx, d) => (d > 0 ? bx.x - c.l : c.r - bx.x - bx.w);
// The way the coach faces: the side asked for, else the other one when that
// leaves the room `need` behind it and this one does not.
const faceOf = (c, bx, side, need) => (rearRoom(c, bx, side) < need && rearRoom(c, bx, -side) > rearRoom(c, bx, side) ? -side : side);

// ---- the coach: one drawing for the decoration and the actor
function rigParts(v, S) {
  const x0 = v.tail ? TAIL : 0, mm = v.crew >= 2 && v.crew <= 5, glow = v.lamp && mm;
  const part = (name, f, x = x0) => frameHtml(S[name], f, x, 0, { attrs: `data-l="${name}"` });
  return `<div data-rig style="position:absolute;left:0;top:0;width:${rigWidth(v.tail)}px;height:${RH}px;${v.d < 0 ? "transform:scaleX(-1);" : ""}">`
    + (v.tail ? frameHtml(S.tail, v.ground, 2, 0, { attrs: `data-l="tail"` }) : "")
    + part("team", v.team) + part("cart", 0) + part("load", v.load) + part("crew", glow ? v.crew + 5 : v.crew) + part("bucket", v.bucket)
    + (glow ? steadyGlowHtml(30, x0 + SEAT_LAMP[0], v.crew === 4 ? SEAT_LAMP[1] - 8 : SEAT_LAMP[1], { opacity: 0.8 }) : "")
    + "</div>";
}
// What stands as a sequence begins.
function standing(P, d) {
  return {
    d, tail: P.tail,
    ground: !P.tail ? 0 : P.barrel === "ground" ? 2 : 0,
    load: P.barrel !== "aboard" ? 0 : P.tarp ? (P.snow ? 4 : 2) : P.snow ? 3 : 1,
    crew: P.crew === "none" ? 0 : P.crew === "doze" ? 3 : 2,
    team: !P.horses ? 0 : P.blankets ? 5 : 1,
    bucket: P.bucket && P.horses ? 1 : 0,
    lamp: P.lamp,
  };
}
const loadOf = (P) => (P.tarp ? (P.snow ? 4 : 2) : P.snow ? 3 : 1);

// ---- the decorations of the window
// Where on a card cw px wide a coach w px wide facing d asks to stand: room
// behind it for three people (REAR px) first, then in front of it room for
// the driver at the horses' heads and a stretch to roll before it leaves
// (36 px, and half of what is left, at most 72 px). → `at` (its centre).
const REAR = 110, FRONT = 36;
function atFor(cw, w, d) {
  if (!(cw > 0)) return d > 0 ? 0.75 : 0.25;
  const free = cw - w - 6, F = Math.round(free >= REAR + FRONT ? Math.min(72, FRONT + (free - REAR - FRONT) / 2) : Math.max(0, free - REAR));
  const x = d > 0 ? cw - 3 - F - w / 2 : 3 + F + w / 2;
  return x / cw;
}
function rigDecor(run, S, W, v, cw) {
  return run.decorate({
    id: "mm-rig", zone: "centre-top", at: SPOT.at != null ? SPOT.at : atFor(cw, rigWidth(v.tail), v.d), w: rigWidth(v.tail), h: RH, inset: 3, sink: SINK, data: { v, hidden: true },
    pick: (cards) => cards.filter((c) => c.el === W.cardEl),
    draw: (b) => { b.el.innerHTML = b.data.hidden ? "" : rigParts(b.data.v, S); },
    grow: (b) => fadeIn(b, 600),
  });
}
// Where on its card the coach asks to stand (null: atFor) and the way it
// asks to face when it comes on view (0: the other one each time).
const SPOT = { at: null, side: 0 };
const TW = 56, TH = 60;
function townDecor(run, S, W, f) {
  return run.decorate({
    id: "mm-town", zone: "centre-top", at: 0.3, w: TW, h: TH, inset: 3, sink: SINK, data: { f },
    pick: (cards) => cards.filter((c) => c.el === W.townEl),
    draw: (b) => { b.el.innerHTML = frameHtml(S.town, b.data.f, 0, 0); },
    grow: (b) => fadeIn(b, 600),
  });
}
// The road card (the widest with room over it, kept for the window) and the
// town's (another one); the decorations as the sequence begins.
function setup(run, S, W, P, side) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room == null || c.room >= RH);
  const widest = (list, w) => blankFirst(list.slice().sort((a, b) => b.width - a.width), { w, up: RH })[0] || null;
  if (!cards.some((c) => c.el === W.cardEl)) {
    const c = widest(cards.filter((k) => k.width >= rigWidth(P.tail) + 80 && k.top < innerHeight * 0.9), rigWidth(P.tail));
    W.cardEl = c ? c.el : null;
  }
  if (W.rig && (W.rig.dead || W.rig.w !== rigWidth(P.tail) || !W.cardEl)) { if (!W.rig.dead) DECOR.retire(W.rig); W.rig = null; }
  // a coach that stands on view keeps the way it faces; only one that comes
  // anew (made hidden: the actor fades or rolls it in) picks its way
  const fresh = !!W.cardEl && !W.rig;
  let v = standing(P, fresh || !W.d ? side : W.d);
  W.fresh = fresh;
  if (W.cardEl) {
    const c = cards.find((k) => k.el === W.cardEl);
    if (fresh) W.rig = rigDecor(run, S, W, v, c && c.width);
    const b = firstBox(W.rig);
    if (fresh && b && c) v = standing(P, faceOf(c, b, side, P.adults || P.kids ? 104 : 34));
    W.rig.data.v = v;
    W.rig.data.hidden = fresh;
    DECOR.redraw(W.rig);
  }
  W.d = v.d;
  const townF = (P.lamp ? 1 : 0) + (P.snow ? 2 : 0);
  const other = P.town && W.cardEl && innerWidth >= 600 ? cards.filter((c) => c.el !== W.cardEl && c.width >= 160) : [];
  if (!other.some((c) => c.el === W.townEl)) { const c = widest(other, TW); W.townEl = c ? c.el : null; }
  if (W.town && (W.town.dead || !W.townEl)) { if (!W.town.dead) DECOR.retire(W.town); W.town = null; }
  if (W.townEl) {
    if (!W.town) W.town = townDecor(run, S, W, townF);
    else propSet(run, W.town, townF, false);
  }
  return v;
}

// ---- the actors
const FIG = {
  coach: { name: "coach" },
  mm: { name: "martensmann", w: 38, strips: "mm", speed: 52 },
  driver: { name: "driver", w: 28, strips: "driver", speed: 60 },
  man: { name: "townsman", w: 28, strips: "man", speed: 60 },
  woman: { name: "townswoman", w: 28, strips: "woman", speed: 60 },
  kid: { name: "child", w: 26, strips: "kid", speed: 70 },
  kid2: { name: "child", w: 26, strips: "kid2", speed: 70 },
};
function figure(X, key, o = {}) {
  const { run, C, S, P, look } = X, k = FIG[key];
  const sp = key === "mm" && P.lamp ? S.mmLit : S[key];
  const child = key === "kid" || key === "kid2", ours = key === "mm" || key === "driver";
  const a = C.actor(sp, k.name, {
    speed: k.speed * (look.hurry ? LOOKS.HURRY : 1), cycle: 520,
    dress: (el) => {
      LOOKS.dress(run, el, look, {
        ...(o.busy ? {} : { umbrella: child ? [2, -18] : [0, -20] }),
        strips: { snow: S[k.strips + "Snow"], shades: ours ? null : S[k.strips + "Shades"] },
        mouth: child ? [6, 12] : [6, 16],
      });
      if (key === "mm" && P.lamp) el.querySelector(".fl").insertAdjacentHTML("afterbegin", steadyGlowHtml(32, sp.w - 6, 30, { opacity: 0.8 }));
    },
  });
  a.el.style.opacity = "0"; // not seen until it comes in
  return a;
}
// Into the scene at x, facing d: dropped onto the card at its own end (from),
// then walked over; along the bottom edge it only fades in where it stands.
async function arrive(X, a, x, from, face) {
  const { C, L, edge } = X;
  a.el.style.opacity = "";
  if (edge) {
    C.place(a, x, L.y, face);
    C.pose(a, 6, face);
    return $(C.move(a.el, [{ ...C.at(a, x, L.y), opacity: 0 }, { ...C.at(a, x, L.y), opacity: 1 }], 500));
  }
  const end = from < 0 ? L.c.l + a.w / 2 + 2 : L.c.r - a.w / 2 - 2;
  await $(C.drop(a, L, end, -from));
  if (Math.abs(end - x) > 1) await $(C.walk(a, L, x));
  C.pose(a, 6, face);
  return true;
}
// Off the scene, the way `to` points.
async function goOff(X, a, to) {
  const { C, edge } = X;
  if (edge) return $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 500));
  return $(C.exit(a, to));
}
const fadeAway = (X, a) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], 350);

// The coach's picture anew (the actor and the hidden decoration together).
function show(X, patch) {
  Object.assign(X.v, patch);
  X.rig.el.fl.innerHTML = rigParts(X.v, X.S);
  if (X.W.rig && !X.W.rig.dead) X.W.rig.data.v = X.v;
  if (X.respin) X.respin(); // rolling: the wheels and legs of the new picture turn on
}
// Its centre when it stands: its box's place.
const spotX = (X) => X.bx.x + X.rig.w / 2;
// The wheels and the pair walking at the pace the coach goes (px/s), until
// the returned stop: a wheel 69 px round turns an eighth a frame, the pair's
// legs step at a matching rate.
function rolling(X, speed) {
  const { run, S } = X, v = Math.max(15, speed);
  const start = () => {
    const el = X.rig.el.fl, wheels = el.querySelector('[data-l="cart"] img'), team = el.querySelector('[data-l="team"] img');
    const loops = [run.loop(wheels, S.cart.w, Math.max(120, (2 * 69 * 1000) / 8 / v), 2)];
    if (X.v.team) loops.push(run.loop(team, S.team.w, Math.max(200, (620 * 52) / v), 2, 2));
    return loops;
  };
  let loops = start();
  X.respin = () => { loops.forEach((l) => l.cancel()); loops = start(); };
  return () => { loops.forEach((l) => l.cancel()); X.respin = null; };
}
// To x1 at speed (px/s); fade "in" over its first quarter, "out" over its
// last part (from `from`, 0.75).
async function roll(X, x1, speed, fade, from = 0.75) {
  const { C, rig } = X, x0 = rig.x, ms = Math.min(7000, (Math.abs(x1 - x0) / speed) * 1000);
  const stop = rolling(X, Math.abs(x1 - x0) / (Math.max(700, ms) / 1000));
  const kf = [C.at(rig, x0, rig.y), C.at(rig, x1, rig.y)];
  if (fade === "out") { kf[0].opacity = 1; kf.splice(1, 0, { ...C.at(rig, x0 + (x1 - x0) * from, rig.y), opacity: 1, offset: from }); kf[2].opacity = 0; }
  if (fade === "in") { kf[0].opacity = 0; kf.splice(1, 0, { ...C.at(rig, x0 + (x1 - x0) * 0.25, rig.y), opacity: 1, offset: 0.25 }); kf[2].opacity = 1; }
  rig.x = x1;
  const ok = await C.move(rig.el, kf, Math.max(700, ms));
  stop();
  return $(ok);
}
// The ends of the coach's road: fully on its card, or past the screen's edges.
function ends(X) {
  const { L, edge, d } = X, w = X.rig.w;
  const lo = edge ? -w / 2 : L.c.l + 2 + w / 2, hi = edge ? innerWidth + w / 2 : L.c.r - 2 - w / 2;
  return d > 0 ? { rear: lo, front: hi } : { rear: hi, front: lo };
}
// Out past the front end of its road, between() (the figures that go), and in
// again from the rear end to where it stands. On a card it rolls on over its
// front end a little, fading only once it is past it. A coach not yet on
// view (X.fresh) only comes in. o: walkers after the coach; in fog the
// Martensmann walks ahead of the pair with his lantern.
async function drive(X, o = {}) {
  const { C, P, d, L } = X, speed = 52 * P.slow, E = ends(X), spot = spotX(X);
  if (!X.fresh) {
    const over = X.edge ? 0 : Math.min(40, Math.round(X.rig.w * 0.25)), stretch = Math.abs(E.front - spot);
    await roll(X, E.front + d * over, speed, "out", X.edge ? 0.75 : Math.max(0.5, stretch / (stretch + over)));
    if (o.between) await o.between();
  }
  X.fresh = false;
  C.place(X.rig, E.rear, X.rig.y);
  // his place ahead of the horses, and the farthest his centre may go on the road
  const ahead = (x) => x + d * (X.rig.w / 2 + 24), lim = d > 0 ? X.road.r - 21 : X.road.l + 21;
  const ms = Math.max(700, Math.min(7000, (Math.abs(spot - E.rear) / speed) * 1000)), real = Math.abs(spot - E.rear) / (ms / 1000);
  let lead = null;
  if (P.fog && X.v.crew >= 2 && (lim - ahead(E.rear)) * d > 30 && (spot - E.rear) * d > 30) {
    show(X, { crew: 1 });
    lead = figure(X, "mm", { busy: true });
    C.place(lead, ahead(E.rear), L.y, d);
    C.move(lead.el, [{ ...C.at(lead, lead.x, L.y), opacity: 0 }, { ...C.at(lead, lead.x, L.y), opacity: 1 }], 600);
  }
  // he leads the coach in; where the road ends before its halt he stops
  // there and climbs up as the horses come up to him
  const to = lead && ((lim - ahead(spot)) * d >= 0 ? ahead(spot) : lim);
  const way = [roll(X, spot, speed, "in")];
  if (lead) way.push((async () => {
    await $(C.walk(lead, X.edge ? null : L, to, real));
    if (to !== ahead(spot)) { await $(fadeAway(X, lead)); show(X, { crew: 2 }); lead = null; }
    return true;
  })());
  if (o.after) way.push(o.after(Math.max(20, real)));
  await Promise.all(way);
  if (lead) {
    await $(C.wait(900));
    await $(fadeAway(X, lead));
    show(X, { crew: 2 });
  }
  return true;
}
// Figures to their places on one side: the nearest goes first, the others
// after it, so nobody passes anybody who stands.
async function gather(X, side, keys, o = {}) {
  const way = side === "rear" ? -X.d : X.d;
  const at = places(X.road, X.bx, X.d, side, keys.map((k) => FIG[k].w), o.gap);
  const list = keys.slice(0, at.length).map((k) => figure(X, k, o));
  await Promise.all(list.map(async (a, i) => {
    await $(X.C.wait(i * 900));
    await arrive(X, a, at[i], way, -way);
  }));
  return list;
}
// Down from the box: each fades in at its place ([key, side, x], as spotFor
// and pair give them) beside the coach, facing it.
async function alight(X, spots) {
  const { C, L, d } = X;
  const list = spots.map(([k, side, x]) => {
    const a = figure(X, k), way = side === "rear" ? -d : d;
    C.place(a, x, L.y, -way);
    C.pose(a, 6, -way);
    return a;
  });
  await Promise.all(list.map((a) => $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 500))));
  return list;
}
// Everybody off, the farthest from the coach first.
async function disperse(X, list, way) {
  await Promise.all(list.map(async (a, i) => {
    await $(X.C.wait((list.length - 1 - i) * 600));
    await goOff(X, a, way);
  }));
}
// The first side of the coach with a place for one figure.
function sideFor(X, key, first) {
  const other = first === "rear" ? "front" : "rear";
  return places(X.road, X.bx, X.d, first, [FIG[key].w]).length ? first : other;
}
const slots = (X, side, keys) => places(X.road, X.bx, X.d, side, keys.map((k) => FIG[k].w));
// One figure's place: [key, side, x] on the side asked for, else the other; null: none.
function spotFor(X, key, first) {
  const side = sideFor(X, key, first), [x] = slots(X, side, [key]);
  return x == null ? null : [key, side, x];
}
// The places of the two men: the driver on the side asked for (else the
// other), the Martensmann on the driver's other side, or beyond him on his
// side, both from one call so they never share a place; null: no place.
function pair(X, first) {
  const dr = spotFor(X, "driver", first);
  if (!dr) return { dr: null, mm: spotFor(X, "mm", "rear") };
  const other = dr[1] === "rear" ? "front" : "rear", [alone] = slots(X, other, ["mm"]);
  if (alone != null) return { dr, mm: ["mm", other, alone] };
  const [x, beyond] = slots(X, dr[1], ["driver", "mm"]);
  return { dr: ["driver", dr[1], x], mm: beyond == null ? null : ["mm", dr[1], beyond] };
}
// Who stays on the box when these get down (crewArt's modes).
const crewOf = (drDown, mmDown, doze) => (drDown ? (mmDown ? 0 : 5) : mmDown ? (doze ? 6 : 1) : doze ? 3 : 2);
// The two walk in to their places, one side after the other; on one side
// the nearest first (gather).
async function gatherPair(X, at) {
  const got = { driver: null, mm: null };
  const sides = [at.dr, at.mm].filter(Boolean).map((q) => q[1]).filter((s, i, all) => all.indexOf(s) === i);
  for (const side of sides) {
    const keys = [at.dr, at.mm].filter((q) => q && q[1] === side).map((q) => q[0]);
    (await gather(X, side, keys)).forEach((a, i) => { got[keys[i]] = a; });
  }
  return [got.driver, got.mm];
}
// The Martensmann (and the driver) down from the box, or up onto it.
async function climbUp(X, list, mode = 2) {
  for (const a of list) await $(fadeAway(X, a));
  show(X, { crew: mode });
}
async function lift(X, ms = 1800) {
  if (X.v.crew < 2) return true;
  const was = X.v.crew;
  show(X, { crew: 4 });
  await $(X.C.wait(ms));
  show(X, { crew: was });
  return true;
}
// The barrel between the ground behind the coach and the bed.
function barrelSpots(X) {
  const { d, bx } = X, ground = d > 0 ? bx.x + 2 + 19 : bx.x + bx.w - 2 - 19, bed = d > 0 ? bx.x + TAIL + 24 : bx.x + bx.w - TAIL - 24;
  return { ground, bed, gy: bx.y + bx.h - 2, by: bx.y + 38 };
}

// ---- the scenes
const SCENES = {
  // The Martensmann comes to look at the barrel, raises his lantern, goes.
  async wait(X) {
    const side = sideFor(X, "mm", "rear"), way = side === "rear" ? -X.d : X.d;
    const [m] = await gather(X, side, ["mm"]);
    if (!m) return;
    await $(X.C.hold([[m, 8]], 2200));
    await $(X.C.hold([[m, 6]], 1400));
    await $(X.C.hold([[m, 9]], 900));
    await $(X.C.hold([[m, 8]], 1800));
    await $(X.C.hold([[m, 6]], 2500));
    await goOff(X, m, way);
  },
  // The driver comes to the front and the pair is put to; the Martensmann watches.
  async hitch(X) {
    const at = pair(X, "front"), front = at.dr ? at.dr[1] : "front";
    const [dr, m] = await gatherPair(X, at);
    if (dr) await $(X.C.hold([[dr, 7]], 900));
    show(X, { team: X.P.blankets ? 5 : 1, bucket: X.P.bucket ? 1 : 0 });
    const el = X.rig.el.fl.querySelector('[data-l="team"]');
    await $(X.C.move(el, [{ opacity: 0, transform: `translateX(6px)` }, { opacity: 1, transform: "translateX(0px)" }], 1200));
    diaryMark(X.D, "hitched");
    if (m) await $(X.C.hold([[m, 8]], 1800));
    await $(X.C.wait(1500));
    const all = [];
    if (dr) all.push(goOff(X, dr, front === "front" ? X.d : -X.d));
    if (m) all.push(goOff(X, m, at.mm[1] === "front" ? X.d : -X.d));
    await Promise.all(all);
  },
  // Two townspeople roll the barrel up the plank; the coach sets out.
  async load(X) {
    const { C, L, S, run } = X, B = barrelSpots(X), d = X.d;
    const folks = await gather(X, "rear", ["man", "woman"], { busy: true });
    const barrel = C.actor(S.barrel, "barrel", { n: 2, cycle: 360 });
    C.place(barrel, B.ground, B.gy, d);
    show(X, { ground: 1 });
    await $(C.wait(600));
    const stop = run.loop(barrel.el.querySelector("img.st"), S.barrel.w, 360, 2);
    const up = C.move(barrel.el, [C.at(barrel, B.ground, B.gy), C.at(barrel, B.ground + (B.bed - B.ground) * 0.45, B.by), C.at(barrel, B.bed, B.by)], 2600);
    const m = folks[0];
    if (m) {
      const push = async () => { C.pose(m, 7, d); await $(C.move(m.el, [C.at(m, m.x, m.y), C.at(m, m.x + d * 30, m.y)], 2600)); m.x += d * 30; return true; };
      await Promise.all([$(up), push()]);
    } else await $(up);
    stop.cancel();
    barrel.el.remove();
    show(X, { load: loadOf(X.P) });
    diaryMark(X.D, "loaded");
    if (m) { await $(C.walk(m, L, m.x - d * 30)); C.pose(m, 6, d); }
    show(X, { ground: 0 });
    if (folks[1]) await $(C.hold([[folks[1], 8]], 900));
    await lift(X, 1500);
    await drive(X, { between: () => disperse(X, folks, -d) });
  },
  async road(X) {
    const { P, C } = X;
    if (!(P.day === 0 && P.cell === 4)) { await drive(X); return void (await lift(X, 1200)); }
    const wavers = await townFolk(X, ["man", "woman"]);
    await drive(X, { after: async () => { for (const a of wavers) await $(C.hold([[a, 8]], 700)); return true; } });
    for (const a of wavers) await $(fadeAway(X, a));
  },
  // Two children trot after the coach, caps held out; they stop when it does.
  async children(X) {
    const { C, L, P, d } = X, keys = ["kid", "kid2"].slice(0, innerWidth < 600 ? 1 : P.kids), way = -d;
    let kids = [];
    await drive(X, {
      after: async (speed) => {
        const at = places(X.road, X.bx, d, "rear", keys.map((k) => FIG[k].w), 14);
        kids = keys.slice(0, at.length).map((k) => figure(X, k));
        await Promise.all(kids.map(async (a, i) => {
          await $(C.wait((1000 * (a.w + 14)) / speed + i * 900));
          a.el.style.opacity = "";
          if (X.edge) {
            // from past the screen's edge, where the coach's rear came from,
            // after it at its pace: never in its way
            const E = ends(X);
            C.place(a, E.rear - (d * X.rig.w) / 2 + (d * a.w) / 2, L.y, d);
            await $(C.walk(a, null, at[i], speed));
            C.pose(a, 6, d);
            return true;
          }
          const end = way < 0 ? L.c.l + a.w / 2 + 2 : L.c.r - a.w / 2 - 2;
          await $(C.drop(a, L, end, d));
          if (Math.abs(end - at[i]) > 1) await $(C.walk(a, L, at[i], speed));
          C.pose(a, 6, d);
          return true;
        }));
        return true;
      },
    });
    if (!kids.length) return;
    await $(C.hold(kids.map((a) => [a, 7]), 1800));
    await lift(X, 1200);
    await $(C.hold(kids.map((a) => [a, 8]), 900));
    await disperse(X, kids, way);
  },
  // The two come and climb up (one with no place beside the coach sits on
  // the box from the start), and the coach sets out.
  async setout(X) {
    const { C } = X, at = pair(X, "front");
    show(X, { crew: crewOf(!!at.dr, !!at.mm) });
    const [dr, m] = await gatherPair(X, at);
    if (m) await $(C.hold([[m, 8]], 900));
    else await $(C.wait(900));
    await climbUp(X, [dr, m].filter(Boolean));
    diaryMark(X.D, "gone");
    await drive(X);
  },
  // A night's halt: the driver gets down to see to the horses' water and the
  // Martensmann keeps watch with the lantern.
  async night(X) {
    const { C, P } = X, doze = P.day === 1;
    // on the 10th the driver dozes on the box; one with no place stays up there
    const at = doze ? { dr: null, mm: spotFor(X, "mm", "rear") } : pair(X, "front");
    show(X, { crew: crewOf(!!at.dr, !!at.mm, doze) });
    const list = await alight(X, [at.dr, at.mm].filter(Boolean));
    const dr = at.dr ? list[0] : null, m = at.mm ? list[list.length - 1] : null;
    if (dr) await $(C.hold([[dr, 9]], 1600));
    if (m) {
      await $(C.hold([[m, 8]], 2000));
      await $(C.hold([[m, 6]], 2500));
      await $(C.hold([[m, 8]], 1600));
    }
    await $(C.wait(1500));
    await climbUp(X, [dr, m].filter(Boolean), doze ? 3 : 2);
  },
  async square(X) {
    const { C, d } = X;
    await drive(X);
    const folks = await gather(X, "rear", innerWidth < 600 ? ["man", "woman"] : ["man", "woman", "man"]);
    for (const a of folks) await $(C.hold([[a, 8]], 500));
    await lift(X, 2200);
    await $(C.hold(folks.map((a) => [a, [8, 6]]), 1800));
    await disperse(X, folks, -d);
  },
  async "square-night"(X) {
    const { C, d } = X;
    const folks = await gather(X, "rear", ["woman", "man"]);
    await $(C.wait(2500));
    await lift(X, 2000);
    if (folks.length) await $(C.hold(folks.map((a) => [a, 8]), 1000));
    await disperse(X, folks, -d);
  },
  async arrive(X) {
    const { C, d } = X;
    await drive(X);
    const folks = await gather(X, "rear", ["man", "woman"]);
    await lift(X, 1500);
    if (folks.length) await $(C.hold(folks.map((a) => [a, [8, 6]]), 2000));
    await disperse(X, folks, -d);
  },
  // The Martensmann gets down between two townspeople, bows, shakes hands with
  // each, gets up again; the barrel rolls down the plank into the townsman's
  // hands and he draws it away.
  async handover(X) {
    const { C, L, S, run, d } = X, way = -d, B = barrelSpots(X);
    const at = places(X.road, X.bx, d, "rear", [FIG.man.w, FIG.mm.w, FIG.woman.w]);
    const n = at.length;
    const man = n >= 1 ? figure(X, "man") : null, woman = n >= 3 ? figure(X, "woman") : null;
    let m = null;
    const spot = n >= 2 ? at[1] : null;
    // the man stands nearest the coach: he comes first, then the woman beyond
    // the Martensmann's place
    if (man) await arrive(X, man, at[0], way, way);
    if (woman) await arrive(X, woman, at[2], way, d);
    if (spot != null) {
      m = figure(X, "mm");
      C.place(m, spot, L.y, way);
      show(X, { crew: 1 });
      await $(C.move(m.el, [{ ...C.at(m, spot, L.y), opacity: 0 }, { ...C.at(m, spot, L.y), opacity: 1 }], 500));
      await $(C.hold([[m, 9, d], ...(man ? [[man, 9]] : [])], 1100));
      if (man) await $(C.hold([[m, 7, d], [man, 7, way]], 1500));
      if (woman) await $(C.hold([[m, 7, way], [woman, 7, d], [man, 6]], 1500));
      await $(C.hold([[m, 6]], 300));
      await climbUp(X, [m]);
    } else {
      // no place for him between them: he greets from the box with his lantern
      await Promise.all([lift(X, 1600), man ? $(C.hold([[man, 9]], 1100)) : true]);
    }
    show(X, { ground: 1 });
    await $(C.wait(500));
    const barrel = C.actor(S.barrel, "barrel", { n: 2, cycle: 360 });
    C.place(barrel, B.bed, B.by, d);
    show(X, { load: 0 });
    diaryMark(X.D, "handed");
    // it rolls down the plank and off its foot into the townsman's hands
    // (his reaching hand 29 px from the barrel's centre); he draws it away,
    // stepping back, after the townswoman
    const foot = man ? man.x + d * 29 : B.ground;
    if (man) C.pose(man, 7, d);
    const stop = run.loop(barrel.el.querySelector("img.st"), S.barrel.w, 360, 2);
    try {
      await $(C.move(barrel.el, [C.at(barrel, B.bed, B.by), { ...C.at(barrel, B.bed + (B.ground - B.bed) * 0.55, B.by), offset: 0.5 }, { ...C.at(barrel, B.ground, B.gy), offset: 0.9 }, C.at(barrel, foot, B.gy)], 2400));
      barrel.x = foot;
      barrel.y = B.gy;
      const speed = 55, going = [];
      if (woman) {
        const off = X.edge ? (way > 0 ? innerWidth + 40 : -40) : way > 0 ? L.c.r - 20 : L.c.l + 20;
        going.push((async () => { await $(C.walk(woman, X.edge ? null : L, off, speed)); return goOff(X, woman, way); })());
      }
      if (man) {
        // he ends at the card's end (past the screen's edge along the bottom), fading
        const end = X.edge ? (way > 0 ? innerWidth + 20 : -20) : way > 0 ? L.c.r - 16 : L.c.l + 16;
        const dist = Math.max(0, (end - man.x) * way), ms = Math.max(900, (dist / speed) * 1000);
        const kf = (a) => [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + way * dist * 0.85, a.y), opacity: 1, offset: 0.85 }, { ...C.at(a, a.x + way * dist, a.y), opacity: 0 }];
        going.push((async () => {
          await $(C.wait(500));
          C.pose(man, -1, d);
          await Promise.all([$(C.move(man.el, kf(man), ms)), $(C.move(barrel.el, kf(barrel), ms))]);
          return true;
        })());
      } else going.push($(C.move(barrel.el, [{ opacity: 1 }, { opacity: 0 }], 900))); // nobody to take it: it is gone from the ground
      await Promise.all(going);
    } finally { stop.cancel(); }
    barrel.el.remove();
    show(X, { ground: 0 });
    await $(C.wait(1200));
  },
  // The coach stands empty: the driver takes the horses out from dusk, the
  // Martensmann strolls beside it.
  async done(X) {
    const { C, P, D, d } = X;
    // the horses come out only when both men have a place to get down: the
    // coach is then left empty for the night
    const dAt = spotFor(X, "driver", "front");
    if (P.cell >= 4 && !D.st.unhitched && X.v.team && dAt && spotFor(X, "mm", "rear")) {
      const front = dAt[1];
      show(X, { crew: 5 });
      const [dr] = await alight(X, [dAt]);
      await $(C.hold([[dr, 7]], 900));
      const el = X.rig.el.fl.querySelector('[data-l="team"]');
      await $(C.move(el, [{ opacity: 1, transform: "translateX(0px)" }, { opacity: 0, transform: "translateX(16px)" }], 1200));
      show(X, { team: 0, bucket: 0 });
      diaryMark(D, "unhitched");
      await goOff(X, dr, front === "front" ? d : -d);
    }
    const side = sideFor(X, "mm", "rear"), way = side === "rear" ? -d : d, was = X.v.crew;
    const down = was >= 2, at = spotFor(X, "mm", "rear");
    if (!at) return;
    if (down) show(X, { crew: was === 5 ? 0 : 1 });
    const [m] = down ? await alight(X, [at]) : await gather(X, side, ["mm"]);
    await $(C.hold([[m, 6]], 1600));
    await $(C.hold([[m, 9]], 900));
    await $(C.hold([[m, 8]], 1800));
    await $(C.hold([[m, 6, way]], 1200));
    // with the horses in he climbs up again; once they are out he goes
    if (down && X.v.team) await climbUp(X, [m], 2);
    else await goOff(X, m, way);
  },
  async empty(X) {
    const { C } = X, side = sideFor(X, "mm", "rear"), way = side === "rear" ? -X.d : X.d;
    const [m] = await gather(X, side, ["mm"]);
    if (!m) return;
    await $(C.hold([[m, 6]], 2200));
    await $(C.hold([[m, 9]], 900));
    await $(C.hold([[m, 8]], 2000));
    await $(C.hold([[m, 6, way]], 1500));
    await $(C.hold([[m, 8, way]], 1200));
    await goOff(X, m, way);
  },
};
// Townspeople by the house on the town's card, on the side of it with room.
async function townFolk(X, keys) {
  const { C, W } = X, b = W.town && firstBox(W.town);
  const c = b && DECOR.forPass(X.run.owner).find((k) => k.el === b.card.el);
  if (!c) return [];
  const d = c.r - b.x - b.w >= b.x - c.l ? 1 : -1;
  const at = places(c, b, d, "front", keys.map((k) => FIG[k].w));
  const y = c.top - (c.cap ? 2 : 0);
  return keys.slice(0, at.length).map((k, i) => {
    const a = figure(X, k);
    C.place(a, at[i], y, -d);
    C.pose(a, 6, -d);
    C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 600);
    return a;
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), W = run.mm || (run.mm = { seq: 0, side: -1, cardEl: null, townEl: null, rig: null, town: null, d: 0 });
  const D = diaryOf(run, "mmDate");
  const P = plan(ctx, D.st, W.seq), side = SPOT.side || (W.side = -W.side);
  if (!(await run.settle(1500))) return;
  W.seq++;
  const v = setup(run, S, W, P, side), fresh = W.fresh;
  W.fresh = false;
  const spot = W.rig && propLeg(run, W.rig, RH);
  const onCard = !!(spot && spot.box);
  const look = LOOKS.of(ctx);
  await castPass(run, { side: v.d, legs: onCard ? [spot.leg] : null, stand: 6 }, async (C, legs) => {
    const w = rigWidth(P.tail), edge = !legs, d = v.d;
    const bx = edge ? { x: Math.round(innerWidth / 2 - w / 2 + d * Math.min(30, innerWidth * 0.05)), y: innerHeight - RH, w, h: RH } : { x: spot.box.x, y: spot.box.y, w, h: RH };
    const L = edge ? { c: null, x0: 0, x1: innerWidth, y: innerHeight - 2 } : legs[0];
    const road = edge ? { l: 0, r: innerWidth } : L.c;
    // a coach not on view yet comes in: along the bottom edge it rolls in, on
    // its card it fades in where it stands or, in a scene that starts by
    // driving, rolls in from the rear end of its road (drive)
    const drives = ["road", "children", "square", "arrive"].includes(P.now);
    const X = { run, C, S, P, D, W, look, L, edge, bx, d, road, v: { ...v }, fresh: edge || fresh };
    X.rig = C.actor(S.blank, FIG.coach.name, {});
    X.rig.el.style.width = `${w}px`;
    X.rig.w = w;
    X.rig.el.fl.style.cssText += `;width:${w}px;height:${RH}px`;
    show(X, {});
    C.place(X.rig, bx.x + w / 2, bx.y + RH - 2, 1);
    if (X.fresh) X.rig.el.style.opacity = "0";
    if (!edge && W.rig) {
      W.rig.data.hidden = true;
      DECOR.redraw(W.rig);
    }
    if (X.fresh && !drives) {
      if (edge) {
        C.place(X.rig, ends(X).rear, X.rig.y);
        await roll(X, spotX(X), 110, "in");
      } else await $(C.move(X.rig.el, [{ ...C.at(X.rig, X.rig.x, X.rig.y), opacity: 0 }, { ...C.at(X.rig, X.rig.x, X.rig.y), opacity: 1 }], 600));
      X.fresh = false;
    }
    await SCENES[P.now](X);
    if (edge) await roll(X, ends(X).front, 110, "out");
    else if (W.rig && !W.rig.dead) {
      W.rig.data.v = X.v;
      W.rig.data.hidden = false;
      DECOR.redraw(W.rig);
    }
  });
  if (W.rig && !W.rig.dead && W.rig.data.hidden) { W.rig.data.hidden = false; DECOR.redraw(W.rig); }
  await run.sleep(900);
}

defineSeason({
  id: "martensmann-de",
  name: "Martensmann",
  since: "0.3.3",
  cultures: ["germany"],
  date: DATE.fixed(11, 9, 11, 11),
  region: ["Schleswig-Holstein", "Mecklenburg-Vorpommern"],
  // the road from the loading to the handing over: nothing before or after
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the coach", select: '[data-sf-actor="coach"]' },
    decor: { name: "the coach standing", id: "mm-rig", min: 1 },
  },
  internals: { ART, SPOT, TABLE, plan, sceneOf, standing, places, rearRoom, faceOf, pair, crewOf, rigWidth, atFor, sprites },
});
} // end of the show's own code
}
