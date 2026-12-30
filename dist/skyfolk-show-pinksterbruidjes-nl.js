// Skyfolk 0.3.5, show file "pinksterbruidjes-nl": built from src/seasons/pinksterbruidjes-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "pinksterbruidjes-nl";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, blankFirst, bob, breath, cardLeg, castPass, defineSeason, diaryMark, diaryOf, evening, grid, keepChoice, lazyArt, line, out, pen, puff, px, rise, smallHours, upperCards, westernEaster, windOf } = K;
{ // the show's own code
// pinksterbruidjes-nl: Pinksterbruidjes, the Whit brides of Borne (girls in white dance hand in hand through the town behind the Rosa under an arch of green, and on the square under the Whitsun crown)
//
// The custom of Borne in Twente on Whit Sunday. The two days before are a plain
// hall: bare iron arches, the winding of the green, the rehearsal, the white
// dresses. Sunday brings the flowers at dawn, the round through the streets,
// the long row and the dance on the square. The girls are children leading a
// dance: no veil, no bouquet, no groom. No umbrellas: hands hold hands, rain
// brings clear ponchos and a canvas roof. The cat, the blackbird, the hall,
// the canvas and most of the weather are the show's own.
//
// Each scene is one picture painted anew every tick on one canvas, standing on
// a card (or along the bottom of the screen): a function of the seconds since
// it began. Every pair of neighbours who hold hands share one hand point, so
// no ring can have a gap.

// ---- art
const PB_PAL = {
  ...PAL,
  w: "#f4f2ee", n: "#ffffff", g: "#c8d4e4", s: "#f1c29b", k: "#2d2a33", d: "#b5524a",
  A: "#e8c15a", B: "#7a4a2a", C: "#2b2430", D: "#c05a30", E: "#b98a58", F: "#4a3020", H: "#b8b8bc",
  G: "#2e6b3c", L: "#5a9a52", i: "#7d8794", f: "#e8719c", V: "#8b6fd0", y: "#ffd23a", r: "#d8443c",
  c: "#ecd9b0", q: "#a8845a", m: "#e6dac2", M: "#c9b897", t: "#8a5a34", T: "#5e3b22", z: "#3f6f5c", Z: "#2c5142",
  U: "#4a6a94", J: "#6f7f52", K: "#44424c", R: "#94473c", S: "#d9cba4", W: "#9a6b9a", e: "#4d8a44", b: "#8a5a34", v: "#a9d4f0", P: "#bfe2f2",
  o: "#3a3040", x: "#8fa3c0", N: "#27345a", O: "#8b7bb0", h: "#6f8298",
};
const FW = 14; // a figure's grid; the body's middle between columns 6 and 7
// The six girls: hair colour and style, height near (the youngest is small).
const GIRLS = [
  { hair: "A", style: "long", h: 17 }, { hair: "B", style: "bob", h: 16 }, { hair: "C", style: "short", h: 15 },
  { hair: "D", style: "tail", h: 17 }, { hair: "E", style: "plaits", h: 14 }, { hair: "F", style: "curls", h: 16 },
];
const EVERYDAY = [["U", "K"], ["R", "U"], ["J", "K"], ["W", "U"], ["y", "K"], ["z", "U"]];
const ROSA = { hair: "B", style: "long", h: 18, long: true };
const ADULTS = {
  woman: { hair: "E", style: "bob", top: "R", low: "K", skirt: true, h: 24 },
  folk: { hair: "D", style: "bob", top: "J", low: "U", skirt: true, h: 24 },
  folkman: { hair: "B", style: "short", top: "U", low: "K", h: 25 },
  old: { hair: "H", style: "short", top: "t", low: "K", h: 23 },
  player: { hair: "F", style: "short", top: "w", low: "K", h: 25 },
};

// One girl (or the Rosa): view front, back or side (facing right).
// o: sing, step, wind, snow, cape, plain ([top, low] everyday clothes).
function girlRows(who, view, o = {}) {
  const H = o.h || who.h, g = grid(FW, H), [P, L] = pen(g), hr = who.hair, w = o.wind ? 1 : 0;
  const top = o.plain ? o.plain[0] : "w", low = o.plain ? o.plain[1] : "w";
  L(5, 8, 0, hr); L(4, 9, 1, hr); L(4, 9, 2, hr);
  if (view === "back") { for (let y = 3; y <= 5; y++) L(4, 9, y, hr); L(5, 8, 6, hr); }
  else if (view === "side") {
    for (let y = 3; y <= 5; y++) { L(4, 6, y, hr); L(7, 9, y, "s"); }
    P(8, 3, "k"); P(9, 5, o.sing ? "k" : "d"); if (o.sing) P(8, 5, "k");
  } else {
    for (let y = 3; y <= 5; y++) L(4, 9, y, "s");
    P(5, 3, "k"); P(8, 3, "k"); L(6, 7, 5, o.sing ? "k" : "d"); if (o.sing) L(6, 7, 4, "k");
  }
  L(6, 7, 6, view === "back" ? hr : "s");
  // the body
  for (let y = 7; y < H; y++) {
    if (y < H - 7) L(5, 8, y, top);
    else if (who.long) { const d = y > H - 4 ? 3 : y > H - 6 ? 2 : 1; L(5 - d + (w && y > H - 6 ? 1 : 0), 8 + d + (w ? (y > H - 4 ? 2 : y > H - 6 ? 2 : 0) : 0), y, "w"); }
    else if (y < H - 3) { const d = y > H - 6 ? 2 : 1, far = y > H - 5 ? 4 : y > H - 6 ? 3 : 1; L(5 - d + (w && y > H - 6 ? 2 : 0), 8 + d + (w ? Math.min(far, 5 - d) : 0), y, low); }
  }
  if (who.long) for (let x = 2; x <= 11; x += 1) P(x + w, H - 1, x % 2 ? "g" : "n"); // the lace edge
  else {
    const feet = o.step ? [4, 9] : [5, 8];
    for (const x of feet) { P(x, H - 3, o.plain ? low : "s"); P(x, H - 2, "s"); P(x, H - 1, "k"); }
  }
  // the hair by its style
  const st = who.style;
  if (st === "long") { for (let y = 2; y <= 9; y++) { if (view !== "side") { P(3, y, hr); P(10, y, hr); } else { P(3, y, hr); P(4, y, hr); } } if (view === "back") for (let y = 6; y <= 9; y++) L(5, 8, y, hr); }
  if (st === "bob") for (let y = 2; y <= 6; y++) { P(3, y, hr); if (view !== "side") P(10, y, hr); }
  if (st === "tail") { if (view === "front") { P(10, 1, hr); for (let y = 2; y <= 8; y++) P(11, y, hr); } else if (view === "side") { for (let y = 2; y <= 8; y++) P(3 - (y > 4 ? 1 : 0), y, hr); } else for (let y = 5; y <= 11; y++) L(6, 7, y, hr); }
  if (st === "plaits") for (let y = 4; y <= 10; y++) { P(3, y, y === 9 ? "r" : hr); if (view !== "side") P(10, y, y === 9 ? "r" : hr); }
  if (st === "curls") for (const [x, y] of [[3, 1], [3, 3], [3, 5], [10, 1], [10, 3], [10, 5], [5, 0], [8, 0]]) if (view !== "side" || x < 8) P(x, y, hr);
  if (w) for (const [x, y] of [[10, 2], [11, 2], [12, 2], [10, 3], [11, 3], [12, 3], [13, 3], [11, 4], [12, 4], [13, 4], [13, 5]]) P(x, y, hr);
  // small flowers in the hair
  P(5, 0, "r"); P(7, 0, "y"); P(9, 1, "f"); if (who.long) { P(4, 1, "y"); P(6, 0, "f"); P(8, 0, "n"); }
  if (o.cape) { // tan in the cold, white with a blue-grey edge in snow
    const c = o.snow ? "n" : "c", hem = o.snow ? "x" : "q";
    for (let y = 7; y <= 11; y++) L(y < 9 ? 4 : 3, y < 9 ? 9 : 10, y, c);
    L(3, 10, 11, hem);
    if (o.snow) { L(5, 8, 7, hem); for (let y = 9; y <= 10; y++) { P(3, y, hem); P(10, y, hem); } }
    if (view === "front") for (let y = 7; y <= 11; y++) P(6, y, hem);
  }
  if (o.snow) { L(5, 8, 0, "n"); P(4, 1, "n"); P(9, 1, "n"); }
  return out(g);
}
// The clear poncho over a girl (drawn see-through), its hood lying on her back.
function ponchoRows(H) {
  const g = grid(FW, H), [P, L] = pen(g);
  for (let y = 7; y < H - 4; y++) { const d = Math.min(4, Math.floor((y - 6) / 2) + 1); L(6 - d, 7 + d, y, "P"); }
  L(4, 9, 7, "v"); P(3, 7, "v"); P(10, 7, "v"); L(2, 11, H - 5, "v");
  return out(g);
}
function adultRows(o, view, step, sing, snow) {
  const H = o.h, g = grid(FW, H), [P, L] = pen(g);
  L(5, 8, 0, o.hair); L(4, 9, 1, o.hair); L(4, 9, 2, o.hair);
  if (view === "back") for (let y = 3; y <= 5; y++) L(4, 9, y, o.hair);
  else if (view === "side") { for (let y = 3; y <= 5; y++) { L(4, 6, y, o.hair); L(7, 9, y, "s"); } P(8, 3, "k"); P(9, 5, sing ? "k" : "d"); }
  else { for (let y = 3; y <= 5; y++) L(4, 9, y, "s"); P(5, 3, "k"); P(8, 3, "k"); L(6, 7, 5, "d"); }
  if (o.style === "bob") for (let y = 1; y <= 6; y++) { P(3, y, o.hair); if (view !== "side") P(10, y, o.hair); }
  L(6, 7, 6, "s");
  for (let y = 7; y < 15; y++) L(4, 9, y, o.top);
  if (o.skirt) {
    for (let y = 15; y < H - 3; y++) L(y > 18 ? 3 : 4, y > 18 ? 10 : 9, y, o.low);
    for (const x of step ? [4, 9] : [5, 8]) { P(x, H - 3, "s"); P(x, H - 2, "s"); P(x, H - 1, "k"); }
  } else {
    L(4, 9, 15, o.low);
    for (let y = 16; y < H - 1; y++) { const s = step ? Math.floor((y - 16) / 3) : 0; L(4 - s, 5 - s, y, o.low); L(8 + s, 9 + s, y, o.low); }
    const s = step ? Math.floor((H - 18) / 3) : 0; L(3 - s, 5 - s, H - 1, "k"); L(8 + s, 10 + s, H - 1, "k");
  }
  if (snow) L(5, 8, 0, "n");
  return out(g);
}
const CAT = [
  ["..........k...", "..........kk.k", ".k........kkkk", ".k.......kkyky", ".kkkkkkkkkkkkk", "..kkkkkkkkkk..", "..kk.....kk...", "..k.k....k.k.."],
  ["..........k...", "..........kk.k", "k.........kkkk", ".k.......kkyky", ".kkkkkkkkkkkkk", "..kkkkkkkkkk..", "...kk....kk...", "...kk....kk..."],
  ["..............", "k.............", ".k............", ".kkkkkkkk.....", ".kkkkkkkkkk.k.", "..kkkkkkkkkkkk", "..k.k....kkyky", "..k.k....kkkk."],
  [".........k..k.", ".........kkkk.", ".........kyky.", ".........kkkk.", "......kkkkkk..", ".....kkkkkkk..", "....kkkkkk.k..", "kkkkkkkkkk.k.."],
];
const BIRD = [
  [".....kkk..", "....kkyky.", "k...kkkyyy", "kkkkkkkk..", ".kkkkkkk..", "...kkkk...", "....y.y..."],
  [".....kkk..", "....kkyky.", "k...kkkyy.", "kkkkkkkkyy", ".kkkkkkk..", "...kkkk...", "....y.y..."],
];
const NOTE = ["..kkk", "..k.k", "..k..", "kkk..", "kkk.."];
const BIGNOTE = ["...kkkk", "...k..k", "...k..k", "...k...", ".kkk...", "kkkk...", ".kk...."];
const art = (frames, o) => ({ frames, pal: PB_PAL, ...o });
const views = (who) => ["front", "back", "side"].flatMap((v) => [girlRows(who, v), girlRows(who, v, { step: true, sing: true })]);
const ART = {
  ...Object.fromEntries(GIRLS.map((g, i) => [`girl${i}`, art(views(g))])),
  rosa: art(views(ROSA)),
  ...Object.fromEntries(Object.entries(ADULTS).map(([k, a]) => [k, art(["front", "back", "side"].map((v) => adultRows(a, v)))])),
  cat: art(CAT), bird: art(BIRD), note: art([NOTE], { ring: false }), bigNote: art([BIGNOTE], { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
//   scene: what plays; opener: what plays before it (by the date's record, or by turns).
function plan(ctx) {
  const f = ctx.family, small = smallHours(ctx), late = !small && (ctx.phase === "dusk" || ctx.phase === "night");
  let scene, opener, turns = false;
  if (ctx.part === "lead") {
    if (!ctx.dayIndex) scene = evening(ctx) ? "bind" : "waiting";
    else scene = ctx.phase === "morning" ? "practice" : "ready";
  } else if (small) scene = "ready";
  else if (late) scene = "crown";
  else if (ctx.phase === "dawn") scene = "flowers";
  else if (ctx.noon !== true && ctx.phase === "morning") scene = "street";
  else {
    // the long row, then the square: once in the hour after noon, by turns in the rest of the afternoon
    turns = ctx.noon !== true;
    opener = "row";
    scene = "square";
  }
  const rain = f === "rain" || f === "storm", cold = ctx.band === "cold" || ctx.band === "freezing";
  return {
    scene, opener, turns,
    pane: f === "fog" ? "g" : ctx.phase === "night" ? "N" : ctx.phase === "dusk" ? "O" : "v",
    rain, storm: f === "storm", wind: windOf(ctx) >= 2, snow: f === "snow",
    cape: !rain && (cold || f === "snow"), breath: ctx.band === "freezing", fog: f === "fog",
    hot: !rain && (ctx.band === "hot" || (Number.isFinite(ctx.temperature) && ctx.temperature >= 25)),
    // the arches: bare until Friday dusk, green from then, flowers on Sunday
    arches: ctx.part === "lead" ? (!ctx.dayIndex && !evening(ctx) ? "bare" : "green") : "flowers",
  };
}
// Where things stand on a stage W art px wide (pure): the ring's size and middle, whether there is a door.
function layout(W) {
  if (W < 100) return { kind: "none" };
  if (W < 130) return { kind: "four", n: 4, rx: 30, cx: Math.round(W / 2), door: null };
  const cx = Math.min(Math.round(W / 2), W - 96);
  return { kind: "six", n: 6, rx: 36, cx: Math.max(42, cx), door: W - 12 };
}
const HIGH = { waiting: 40, bind: 40, ready: 40, practice: 40, flowers: 40, street: 56, row: 50, square: 70, crown: 68 };
const SECONDS = { waiting: 10, bind: 18, ready: 10, practice: 20, flowers: 16, street: 30, row: 16, square: 28, crown: 10 };

// ---- the painter
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const BMP = new Map();
// Rows as a little canvas with the dark outline round them.
function bmp(key, make) {
  let c = BMP.get(key);
  if (c) return c;
  const rows = make(), W = rows[0].length + 2, H = rows.length + 2;
  c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d"), at = (x, y) => (rows[y] && rows[y][x]) || ".";
  for (let y = -1; y < H - 1; y++) for (let x = -1; x < W - 1; x++) {
    let ch = at(x, y);
    if (ch === "." && (at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1)) !== "....") ch = "o";
    if (ch === ".") continue;
    g.fillStyle = PB_PAL[ch];
    g.fillRect(x + 1, y + 1, 1, 1);
  }
  BMP.set(key, c);
  return c;
}
// A canvas W × H art px. Things are queued with a depth z and painted back to front.
function painter(cv) {
  const g = cv.getContext("2d"), q = [];
  const rect = (x, y, w, h, c) => { g.fillStyle = PB_PAL[c] || c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  return {
    g, rect,
    add: (z, fn, alpha = 1) => { if (alpha > 0.02) q.push({ z, fn, alpha, i: q.length }); },
    img(c, x, y, flip) { // x: its middle, y: its foot
      const left = Math.round(x - c.width / 2), top = Math.round(y - c.height + 2);
      if (!flip) return g.drawImage(c, left, top);
      g.save(); g.translate(left + c.width, top); g.scale(-1, 1); g.drawImage(c, 0, 0); g.restore();
    },
    flush() {
      g.clearRect(0, 0, cv.width, cv.height);
      q.sort((a, b) => a.z - b.z || a.i - b.i);
      for (const k of q) { g.globalAlpha = k.alpha; k.fn(); }
      g.globalAlpha = 1;
      q.length = 0;
    },
  };
}
const dotsOn = (x0, y0, x1, y1) => {
  const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
  return Array.from({ length: n + 1 }, (_, i) => [Math.round(lerp(x0, x1, i / n)), Math.round(lerp(y0, y1, i / n))]);
};
const stroke = (p, x0, y0, x1, y1, c) => dotsOn(x0, y0, x1, y1).forEach(([x, y]) => p.rect(x, y, 1, 1, c));
// One arm from a shoulder to a hand: the sleeve, the bare forearm, the hand.
function arm(p, x0, y0, x1, y1, sleeve) {
  const d = dotsOn(x0, y0, x1, y1);
  d.forEach(([x, y]) => { p.rect(x - 1, y, 3, 1, "o"); p.rect(x, y - 1, 1, 3, "o"); });
  d.forEach(([x, y], i) => p.rect(x, y, 1, 1, i < d.length * 0.45 ? sleeve : "s"));
  p.rect(x1 - 1, y1, 2, 2, "s");
}
const FLOWERC = ["r", "y", "f", "n", "V", "r", "f", "y", "n", "V", "r"];
// A small half hoop on its two ends (foot y): green wound from one end as far as `green`, `flowers` of 9 in it.
function arch(p, cx, y, o = {}) {
  const rx = o.rx || 12, ry = o.ry || 13, green = o.green == null ? 1 : o.green;
  const at = (u) => [cx - rx * Math.cos(Math.PI * u) + (o.lean || 0) * ry * Math.sin(Math.PI * u), y - ry * Math.sin(Math.PI * u)];
  const N = 44;
  for (let i = 0; i <= N; i++) {
    const [x, yy] = at(i / N);
    if (i / N <= green && green > 0) { p.rect(x - 1.5, yy - 1.5, 3, 3, "G"); if (i % 3 === 0) p.rect(x - 1 + (i % 2) * 2, yy - 2 + (i % 4), 1, 1, "L"); }
    else p.rect(x, yy, 1, 1, "i");
  }
  for (let k = 0; k < (o.flowers || 0); k++) { const [x, yy] = at((k + 0.7) / 9.4); p.rect(x - 1, yy - 1, 2, 2, FLOWERC[k]); }
  if (o.snow) for (let i = 8; i <= N - 8; i += 2) { const [x, yy] = at(i / N); p.rect(x - 0.5, yy - 2.5, 2, 1, "n"); }
}
// Snow on the hoop: one unbroken white cap along its top, blue-grey only round its outer upper edge (so
// that it reads on a white card), its lower edge uneven on the green.
function snowCap(p, cx, cy, rx, ry) {
  const white = new Set(), x0 = Math.round(cx) - rx + 2, x1 = Math.round(cx) + rx - 2;
  for (let x = x0; x <= x1; x++) {
    const d = (x - cx) / rx, top = Math.round(cy - ry * Math.sqrt(1 - d * d)) - 1;
    for (let y = top - (Math.abs(d) < 0.7 ? 1 : 0); y <= top + (x % 4 === 1 ? 1 : 0); y++) white.add(`${x},${y}`);
  }
  const at = [...white].map((k) => k.split(",").map(Number));
  for (const [x, y] of at) for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0]]) {
    // beside a column only where no white of the next column is at or above it
    if (!white.has(`${x + dx},${y + dy}`) && !(dx && white.has(`${x + dx},${y - 1}`))) p.rect(x + dx, y + dy, 1, 1, "h");
  }
  for (const [x, y] of at) p.rect(x, y, 1, 1, "n");
}
// The crown's hoop (middle cx, cy): wound, flowers all round, `eggs` of 7 white eggs hanging from it.
function hoop(p, cx, cy, o = {}) {
  const rx = o.rx || 15, ry = o.ry || 4, N = 56;
  const at = (u) => [cx + rx * Math.cos(2 * Math.PI * u), cy + ry * Math.sin(2 * Math.PI * u)];
  if (o.cords != null) for (const u of [0, 0.25, 0.5]) { const [x, y] = at(u); stroke(p, cx, o.cords, x, y, "T"); }
  for (let i = 0; i < N; i++) {
    const [x, y] = at(i / N);
    if (o.bare) p.rect(x, y, 1, 1, "i");
    else { p.rect(x - 1, y - 1, 3, 3, "G"); if (i % 4 === 0) p.rect(x, y - 2 + (i % 3), 1, 1, "L"); }
  }
  for (let k = 0; k < (o.flowers || 0); k++) { const [x, y] = at((k + 0.3) / 9); p.rect(x - 1, y - 1, 2, 2, FLOWERC[k]); }
  for (let k = 0; k < (o.eggs || 0); k++) {
    const [x, y] = at((k + 0.5) / 14), sw = Math.round(o.swing || 0), drop = 3 + (k % 2) * 2;
    stroke(p, x, y + 1, x + sw, y + drop, "T");
    p.rect(x + sw - 2, y + drop, 4, 3, "o"); p.rect(x + sw - 1, y + drop - 1, 2, 5, "o"); p.rect(x + sw - 1, y + drop, 2, 3, "n");
  }
  if (o.snow) snowCap(p, cx, cy, rx, ry);
}
// ---- one girl or grown-up in the picture, with what her arms are drawn from
function kid(p, F, id, x, y, o = {}) {
  const P = F.P, who = id === "rosa" ? ROSA : GIRLS[id], h = who.h - (o.small || 0), view = o.view || "front";
  const wet = P.rain && !o.indoor, cape = P.cape && !o.indoor && !o.plain;
  const k = { h, view, sing: !!o.sing, step: !!o.step, wind: P.wind && !o.indoor, snow: P.snow && !o.indoor, cape, plain: o.plain };
  const key = `g${id}|${view}|${h}|${+k.sing}${+k.step}${+k.wind}${+k.snow}${+cape}|${o.plain || ""}`;
  const z = o.z != null ? o.z : y, a = o.alpha == null ? 1 : o.alpha;
  p.add(z, () => p.img(bmp(key, () => girlRows(who, view, k)), x, y, o.flip), a);
  if (wet) p.add(z + 0.05, () => p.img(bmp(`pon${h}`, () => ponchoRows(h)), x, y), a * 0.6);
  const f = { id, x, y, top: y - h + 1, sy: y - h + 9, z, alpha: a, sleeve: o.plain ? o.plain[0] : cape ? (k.snow ? "n" : "c") : wet ? "P" : "w", sing: k.sing, view, flip: !!o.flip };
  F.figs.push(f);
  return f;
}
function grown(p, F, name, x, y, o = {}) {
  const A = ADULTS[name], view = o.view || "front", snow = F.P.snow && !o.indoor;
  const key = `a${name}|${view}|${+!!o.step}${+!!o.sing}${+snow}`;
  const z = o.z != null ? o.z : y, a = o.alpha == null ? 1 : o.alpha;
  p.add(z, () => p.img(bmp(key, () => adultRows(A, view, o.step, o.sing, snow)), x, y, o.flip), a);
  const f = { id: name, x, y, top: y - A.h + 1, sy: y - A.h + 10, z, alpha: a, sleeve: A.top, sing: !!o.sing, view, flip: !!o.flip, adult: true };
  F.figs.push(f);
  return f;
}
// An arm of f reaching to (hx, hy); side -1 its left shoulder, 1 its right.
const reach = (p, F, f, side, hx, hy, z = f.z + 0.3) => p.add(z, () => arm(p, f.x + side * 3, f.sy, hx, hy, f.sleeve), f.alpha);
const hang = (p, F, f, side) => reach(p, F, f, side, f.x + side * 6, f.sy + 5);
// Two neighbours hand in hand: one hand point for both. up: raised.
function join(p, F, a, b, o = {}) {
  const s = Math.sign(b.x - a.x) || 1;
  // a pair nearly one behind the other (o.mid: the ring's middle) holds hands out at the ring's side, in sight
  const out = o.mid == null ? s : Math.sign((a.x + b.x) / 2 - o.mid) || 1, k = o.mid == null ? 0 : clamp((14 - Math.abs(b.x - a.x)) / 8);
  const ax = a.x + 3 * lerp(s, out, k), bx = b.x + 3 * lerp(-s, out, k);
  const hx = Math.round((ax + bx) / 2 + out * 9 * k), hy = Math.round((a.sy + b.sy) / 2 + (o.up ? -9 : 3));
  const z = (a.z + b.z) / 2 + 0.2, al = Math.min(a.alpha, b.alpha);
  p.add(z, () => { arm(p, ax, a.sy, hx, hy, a.sleeve); arm(p, bx, b.sy, hx, hy, b.sleeve); }, al);
  F.links.push({ a: a.id, b: b.id, x: hx, y: hy, up: !!o.up });
}
// A canvas roof on two poles over x0 … x1, its eave at y.
function roof(p, F, x0, x1, y, foot, alpha = 1) {
  p.add(0, () => { p.rect(x0 + 1, y, 2, foot - y, "T"); p.rect(x1 - 3, y, 2, foot - y, "T"); }, alpha);
  p.add(1, () => {
    p.rect(x0, y - 1, x1 - x0, 1, "o"); p.rect(x0, y, x1 - x0, 3, "S");
    for (let x = x0; x < x1 - 2; x += 6) p.rect(x + 1, y + 3, 4, 1, "S");
    p.rect(x0, y + 2, x1 - x0, 1, "M");
  }, alpha);
  F.roof = true;
}
// The plain hall: a wall with one window, on the floor y.
function hall(p, F, x0, x1, y) {
  const top = y - 34, wx = x0 + Math.round((x1 - x0) * 0.56);
  p.add(0, () => {
    p.rect(x0, top, x1 - x0, y - top + 1, "m"); p.rect(x0, top, x1 - x0, 1, "M"); p.rect(x0, y - 2, x1 - x0, 3, "M");
    p.rect(wx - 1, top + 4, 18, 14, "T"); p.rect(wx, top + 5, 16, 12, F.P.pane);
    p.rect(wx + 7, top + 5, 2, 12, "n"); p.rect(wx, top + 10, 16, 1, "n");
  });
  F.hall = true;
  F.pane = F.P.pane;
}
// The house wall at the right end with its door: the step, the bell push; open: a warm room behind it.
function house(p, F, x, y, open, alpha) {
  p.add(0, () => {
    p.rect(x - 14, y - 36, 26, 37, "R");
    for (let r = y - 33; r < y; r += 4) for (let c = x - 13 + (r % 8 ? 3 : 0); c < x + 10; c += 7) p.rect(c, r, 1, 3, "m");
    p.rect(x - 8, y - 31, 17, 31, "n");
    p.rect(x - 7, y - 30, 15, 29, open > 0 ? "y" : "z");
    // the door's leaf, swinging in on its right side
    const leaf = Math.round(15 - 10 * open);
    p.rect(x + 8 - leaf, y - 30, leaf, 29, open < 0.3 ? "z" : "Z");
    if (leaf > 12) { p.rect(x + 3 - (leaf - 7), y - 27, leaf - 4, 8, F.P.fog ? "g" : "v"); p.rect(x + 4, y - 15, 2, 2, "y"); }
    p.rect(x - 9, y - 1, 19, 3, "H");
    p.rect(x - 12, y - 18, 3, 4, "w"); p.rect(x - 11, y - 17, 1, 2, F.ring ? "r" : "k");
  }, alpha);
  F.door = open > 0.5 ? "open" : "shut";
}
function bowl(p, F, x, y, z, alpha) {
  const hot = F.P.hot;
  p.add(z, () => {
    p.rect(x - 4, y - 1, 9, 2, "o"); p.rect(x - 3, y + 1, 7, 2, "U"); p.rect(x - 2, y + 3, 5, 1, "U");
    if (hot) for (const dx of [-3, 1]) { p.rect(x + dx, y - 3, 4, 2, "r"); p.rect(x + dx, y - 1, 4, 1, "e"); }
    else { p.rect(x - 3, y - 2, 2, 2, "y"); p.rect(x - 1, y - 3, 3, 3, "r"); p.rect(x + 2, y - 2, 2, 2, "f"); }
  }, alpha);
  F.melon = hot;
}
const sweet = (p, x, y) => { p.rect(x - 2, y - 1, 5, 3, "o"); p.rect(x - 1, y - 1, 3, 2, "f"); p.rect(x - 2, y, 1, 1, "y"); p.rect(x + 2, y, 1, 1, "y"); };
const apple = (p, x, y) => { p.rect(x - 2, y - 2, 5, 5, "o"); p.rect(x - 1, y - 1, 3, 3, "r"); p.rect(x, y - 3, 1, 2, "e"); };
function dressOn(p, x, y, z, alpha, hanger) {
  p.add(z, () => {
    if (hanger) { stroke(p, x - 4, y, x, y - 3, "T"); stroke(p, x, y - 3, x + 4, y, "T"); }
    p.rect(x - 4, y, 9, 1, "o"); p.rect(x - 3, y + 1, 7, 4, "w"); p.rect(x - 4, y + 5, 9, 3, "w"); p.rect(x - 5, y + 8, 11, 3, "w");
    p.rect(x - 5, y + 11, 11, 1, "g"); p.rect(x - 4, y + 5, 9, 1, "g");
  }, alpha);
}

// ---- the ring
// Its places: n figures from angle a0, turned by rot (radians). Near ones are seen from behind, far ones from the front.
const spot = (cx, cy, rx, ry, a) => ({ x: Math.round(cx + rx * Math.cos(a)), y: Math.round(cy + ry * Math.sin(a)), s: Math.sin(a), c: Math.cos(a) });
const facing = (s) => (s.s > 0.45 ? { view: "back" } : s.s < -0.45 ? { view: "front", small: 2 } : { view: "side", flip: s.c > 0, small: 1 });
const paleFar = (F, s) => (F.P.fog && s.s < -0.45 ? 0.55 : 1);
const TAU = Math.PI * 2;
// Where the places of a ring of n start: turned so that none stands straight behind another at rest
// (a full turn brings them back to it).
const ringStart = (n) => (n === 4 ? TAU / 16 : TAU / 24);
// The Rosa in the middle, turning the other way on the spot.
function rosaTurn(p, F, x, y, turn, sing) {
  const q = ((Math.floor(turn) % 4) + 4) % 4;
  return kid(p, F, "rosa", x, y, { view: ["front", "side", "back", "side"][q], flip: q === 1, sing });
}
// The dance's notes come from a few singers' mouths.
function singNotes(F, t, figs, big) {
  const s = figs.filter((f) => f.sing !== undefined && f.alpha > 0.8);
  if (!s.length || Math.floor(t / 0.7) === Math.floor((t - F.dt) / 0.7)) return;
  const f = s[Math.floor(t / 0.7) % s.length];
  F.note(f.x, f.top - 2, big);
}
// Freezing: a puff with a blue-grey edge at every singing mouth, each in its own time.
function breath(p, F) {
  let n = 0;
  F.figs.forEach((f, i) => {
    if (f.adult && !f.sing) return;
    n++;
    const u = (F.t / 1.2 + i * 0.29) % 1;
    if (u > 0.8) return;
    const d = f.view === "side" ? (f.flip ? -1 : 1) : f.x % 2 ? 1 : -1;
    const x = f.x + d * (f.view === "side" ? 5 : 6) + d * Math.round(u * 3), y = f.top + 5;
    p.add(500, () => { p.rect(x - 3, y - 1, 6, 2, "h"); p.rect(x - 2, y - 2, 4, 4, "h"); p.rect(x - 2, y - 1, 4, 2, "n"); }, f.alpha * (1 - ramp(u, 0.6, 0.8)));
  });
  F.breaths = n;
}
// The tree of a hot day, left of the ring, and its shade over what stands in it.
function shade(p, F, cx, y, rx) {
  const tx = Math.max(10, cx - rx - 8);
  p.add(0.5, () => {
    p.rect(tx - 2, y - 22, 4, 23, "T");
    for (const [c, grow] of [["G", 1], ["e", 0]]) for (const [dx, dy, r] of [[-5, -23, 6], [5, -24, 6], [0, -28, 8]]) {
      for (let j = -r - grow; j <= r + grow; j++) { const h = Math.round(Math.sqrt((r + grow) ** 2 - j * j)); p.rect(tx + dx - h, y + dy + j, 2 * h + 1, 1, c); }
    }
  });
  const oval = (fill, dy, ax, ay) => { p.g.fillStyle = fill; p.g.beginPath(); p.g.ellipse(cx, y + dy, ax, ay, 0, 0, TAU); p.g.fill(); };
  p.add(0.6, () => oval("rgba(30,60,30,0.22)", -4, rx + 12, 6)); // on the ground
  p.add(999, () => { // and, lighter, over all that stands in it
    p.g.globalCompositeOperation = "source-atop";
    oval("rgba(30,60,30,0.14)", -12, rx * 1.5, 30);
    p.g.globalCompositeOperation = "source-over";
  });
  F.shade = true;
}

// ---- the scenes: each a picture of the second t
// H art px high, W wide; the floor at Y.
const SCENE = {
  waiting(p, F, t) {
    const { W, Y } = F, m = Math.round(W / 2), x0 = Math.max(0, m - 62), x1 = Math.min(W, m + 62);
    hall(p, F, x0, x1, Y);
    p.add(2, () => { arch(p, x0 + 18, Y - 2, { green: 0 }); arch(p, x0 + 40, Y - 2, { green: 0, rx: 10, ry: 14 }); hoop(p, x1 - 18, Y - 14, { bare: true, rx: 11, ry: 12 }); });
    p.add(Y - 1, () => {
      for (let i = 0; i < 46; i++) { const dx = ((i * 7) % 23) - 11, h = 9 - Math.abs(dx) * 0.7, x = m + 2 + dx, y = Y - ((i * 5) % Math.max(1, Math.round(h))); stroke(p, x - 3, y - (i % 3), x + 3, y - 1 + (i % 2) * 2, i % 3 ? "G" : "L"); }
    });
    // the cat: in from the left, a sniff, and down it sits
    const walk = ramp(t, 1, 4.5), x = Math.round(lerp(x0 - 4, m - 18, walk)), f = t < 4.5 ? Math.floor(t * 4) % 2 : t < 6.8 ? 2 : 3;
    p.add(Y, () => p.img(bmp(`cat${f}`, () => CAT[f]), x, Y), ramp(t, 1, 1.6));
    Object.assign(F, { arches: "bare", heap: true, cat: f === 3 ? "sits" : f === 2 ? "sniffs" : "walks" });
  },
  bind(p, F, t) {
    const { W, Y } = F, m = Math.round(W / 2), x0 = Math.max(0, m - 62), x1 = Math.min(W, m + 62), ax = m - 12;
    hall(p, F, x0, x1, Y);
    const green = lerp(0.06, 0.5, ramp(t, 1, 15)), u = Math.PI * green, gx = ax - 17 * Math.cos(u), gy = Y - 14 - 13 * Math.sin(u);
    p.add(2, () => arch(p, x1 - 18, Y - 2, { rx: 12, ry: 15 }));
    p.add(Y - 3, () => { p.rect(ax - 23, Y - 13, 47, 3, "t"); p.rect(ax - 21, Y - 10, 3, 11, "T"); p.rect(ax + 19, Y - 10, 3, 11, "T"); });
    // they stand behind the table and move along with the end of the green
    const w = grown(p, F, "folk", Math.round(gx) - 9, Y - 2, { view: "side", indoor: true, z: Y - 5 }), man = grown(p, F, "folkman", Math.round(gx) + 12, Y - 2, { view: "side", flip: true, indoor: true, z: Y - 4 });
    p.add(Y + 1, () => arch(p, ax, Y - 14, { rx: 17, ry: 13, green }));
    // she holds a branch against it where the green ends, he winds it fast round
    const a = t * 9, bx = Math.round(gx + 2), by = Math.round(gy);
    p.add(Y + 2, () => { stroke(p, bx - 4, by + 4, bx + 4, by - 1, "G"); stroke(p, bx - 3, by + 2, bx + 2, by + 2, "L"); });
    reach(p, F, w, 1, bx - 4, by + 3, Y + 3); hang(p, F, w, -1);
    const mx = Math.round(bx + 2 + 3 * Math.cos(a)), my = Math.round(by + 3 * Math.sin(a));
    reach(p, F, man, -1, mx + 3, my, Y + 3); hang(p, F, man, 1);
    p.add(Y + 4, () => stroke(p, mx + 3, my, bx, by, "T"));
    F.green = green;
  },
  ready(p, F, t) {
    const { W, Y } = F, m = Math.round(W / 2), x0 = Math.max(0, m - 62), x1 = Math.min(W, m + 62);
    hall(p, F, x0, x1, Y);
    p.add(2, () => { arch(p, x0 + 18, Y - 2, { rx: 13, ry: 16 }); hoop(p, x0 + 46, Y - 13, { rx: 11, ry: 12 }); p.rect(m - 2, Y - 29, 46, 1, "T"); });
    const xs = [m + 5, m + 20, m + 35];
    xs.forEach((x) => dressOn(p, x, Y - 25, 3, 1, true));
    // the woman smooths a dress and goes
    const inn = ramp(t, 0.5, 2.5), away = ramp(t, 6.5, 9.5), x = Math.round(t < 6.5 ? lerp(x1 - 4, m + 30, inn) : lerp(m + 30, x1 - 4, away));
    const moving = (inn > 0 && inn < 1) || (away > 0 && away < 1);
    const w = grown(p, F, "woman", x, Y, { view: "side", flip: away <= 0, step: moving && Math.floor(t * 4) % 2 > 0, indoor: true, alpha: ramp(t, 0.5, 1) * (1 - ramp(t, 9, 9.5)) });
    if (t > 2.5 && t < 6.5) { const k = ((t - 2.5) * 0.8) % 1; reach(p, F, w, -1, xs[1] + 2, Math.round(Y - 24 + 11 * k), Y + 1); }
    else hang(p, F, w, -1);
    hang(p, F, w, 1);
    Object.assign(F, { dresses: 3, arches: "green" });
  },
  practice(p, F, t) {
    const { W, Y } = F, m = Math.round(W / 2), x0 = Math.max(0, m - 62), x1 = Math.min(W, m + 62), cx = m - 16;
    hall(p, F, x0, x1, Y);
    const stop = 12, rot = TAU * ramp(t, 1, stop), step = t > 1 && t < stop && Math.floor(t * 3) % 2 > 0, loose = ramp(t, stop, stop + 0.8);
    const g = [0, 1, 2, 3].map((i) => {
      const s = spot(cx, Y - 8, 28, 7, ringStart(4) + i * TAU / 4 + rot);
      // when they have let go they stand side by side, none behind another
      const apart = ramp(t, stop + 0.6, stop + 1.8), to = cx + [24, -12, -30, 6][i];
      const o = apart <= 0 ? facing(s) : apart < 1 ? { view: "side", flip: to < s.x } : { view: "front" };
      return kid(p, F, i, Math.round(lerp(s.x, to, apart)), Math.round(lerp(s.y, Y - 3, apart)), { ...o, step: step || (apart > 0 && apart < 1 && Math.floor(t * 4) % 2 > 0), sing: t < stop, plain: EVERYDAY[i], indoor: true });
    });
    const demo = kid(p, F, 4, m + 26, Y, { view: "front", step, plain: EVERYDAY[4], indoor: true });
    // the dress from its hanger: she walks there, takes it, holds it in front of herself
    const hx = m + 46, take = ramp(t, 13, 14.5), show = ramp(t, 15, 16.5);
    const five = kid(p, F, 5, Math.round(lerp(m + 42, m + 42, take)), Y - 1, { view: "front", plain: EVERYDAY[5], indoor: true, z: Y - 1 });
    const dx = Math.round(lerp(hx, five.x, show)), dy = Math.round(lerp(Y - 26, five.sy - 2, show));
    p.add(2, () => p.rect(hx - 6, Y - 29, 13, 1, "T"));
    dressOn(p, dx, dy, show > 0 ? Y + 1 : 3, 1, show < 1);
    if (take > 0) { reach(p, F, five, -1, Math.round(lerp(five.x - 6, dx - 4, take)), Math.round(lerp(five.sy + 5, dy + 1, take)), Y + 2); reach(p, F, five, 1, Math.round(lerp(five.x + 6, dx + 4, take)), Math.round(lerp(five.sy + 5, dy + 1, take)), Y + 2); }
    else { hang(p, F, five, -1); hang(p, F, five, 1); }
    // a clap: the hands far out to both sides, then together
    const open = Math.floor(t * 2.4) % 2 > 0;
    const clap = (a) => { for (const side of [-1, 1]) reach(p, F, a, side, a.x + side * (open ? 8 : 1), a.sy + (open ? -3 : 1)); };
    if (loose <= 0) g.forEach((a, i) => join(p, F, a, g[(i + 1) % 4], { mid: cx }));
    else if (t < 15) g.forEach((a) => { hang(p, F, a, -1); hang(p, F, a, 1); });
    else { // the others clap
      g.forEach(clap);
      F.clap = true;
    }
    if (t < stop) { // she shows the step: arms out, a foot forward
      reach(p, F, demo, -1, demo.x - 8, demo.sy + 1); reach(p, F, demo, 1, demo.x + 8, demo.sy + 1);
    } else if (t < 15) { hang(p, F, demo, -1); hang(p, F, demo, 1); }
    else clap(demo);
    if (t < stop) singNotes(F, t, g);
    F.dressHeld = show >= 1;
  },
  flowers(p, F, t) {
    const { W, Y } = F, m = Math.round(W / 2), x0 = Math.max(0, m - 62), x1 = Math.min(W, m + 62), ax = m - 30, hx = m + 26;
    hall(p, F, x0, x1, Y);
    // three flowers there at the start, one more each 2.2 s; eggs one each 1.9 s
    const nf = Math.min(9, 3 + Math.floor(Math.max(0, t - 0.4) / 2.2)), ne = Math.min(7, Math.floor(Math.max(0, t - 0.4) / 1.9));
    p.add(2, () => { arch(p, ax, Y - 2, { rx: 16, ry: 22, flowers: nf }); hoop(p, hx, Y - 24, { rx: 16, ry: 7, flowers: 9, eggs: ne }); p.rect(hx - 1, Y - 36, 2, 6, "T"); });
    // each walks along to where the next flower or egg goes
    const kf = (Math.max(0, t - 0.4) / 2.2) % 1, ke = (Math.max(0, t - 0.4) / 1.9) % 1;
    const uf = Math.PI * (nf + 0.7) / 9.4, fx = ax - 16 * Math.cos(uf), ue = 2 * Math.PI * (ne + 0.5) / 14, ex = hx + 16 * Math.cos(ue);
    const goF = nf < 9 ? ramp(kf, 0.15, 0.9) : 0, goE = ne < 7 ? ramp(ke, 0.15, 0.9) : 0;
    const wx = Math.round(lerp(ax - 22, Math.max(ax - 22, fx - 10), goF)), mx = Math.round(lerp(hx - 22, Math.max(hx - 22, ex - 10), goE));
    const w = grown(p, F, "folk", wx, Y, { view: "side", indoor: true, step: goF > 0 && goF < 1 && Math.floor(t * 4) % 2 > 0 }), man = grown(p, F, "folkman", mx, Y, { view: "side", indoor: true, step: goE > 0 && goE < 1 && Math.floor(t * 4) % 2 > 0 });
    // her bucket of flowers, his basket of eggs
    p.add(Y + 1, () => { p.rect(ax - 14, Y - 6, 8, 7, "o"); p.rect(ax - 13, Y - 5, 6, 5, "i"); p.rect(ax - 13, Y - 8, 2, 2, "r"); p.rect(ax - 10, Y - 9, 2, 2, "y"); p.rect(ax - 8, Y - 8, 2, 2, "f"); });
    p.add(Y + 1, () => { p.rect(hx - 14, Y - 4, 10, 5, "o"); p.rect(hx - 13, Y - 3, 8, 3, "t"); p.rect(hx - 12, Y - 5, 2, 2, "n"); p.rect(hx - 8, Y - 5, 2, 2, "n"); });
    if (nf < 9) {
      const k = kf, to = [fx, Y - 2 - 22 * Math.sin(uf)];
      const e = goF, x = Math.round(lerp(ax - 10, to[0], e)), y = Math.round(lerp(Y - 9, to[1], e));
      reach(p, F, w, 1, x, y, Y + 2);
      p.add(Y + 3, () => p.rect(x - 1, y - 1, 2, 2, FLOWERC[nf]), ramp(k, 0, 0.15));
    } else hang(p, F, w, 1);
    hang(p, F, w, -1);
    if (ne < 7) {
      const k = ke, to = [ex, Y - 24 + 7 * Math.sin(ue) + 3 + (ne % 2) * 2];
      const e = goE, x = Math.round(lerp(hx - 10, to[0], e)), y = Math.round(lerp(Y - 7, to[1], e));
      reach(p, F, man, -1, x - 2, y + 1, Y + 2); reach(p, F, man, 1, x + 1, y + 1, Y + 2);
      p.add(Y + 3, () => { p.rect(x - 2, y - 1, 4, 3, "o"); p.rect(x - 1, y - 1, 2, 3, "n"); }, ramp(k, 0, 0.15));
    } else { hang(p, F, man, -1); hang(p, F, man, 1); }
    Object.assign(F, { flowers: nf, eggs: ne });
  },
};

// A carrier's two arms (s: her end of the arch, -1 the left): one hand on the end, one higher up the hoop.
function carry(p, F, k, s, x, hy) {
  p.add(k.z + 0.3, () => {
    arm(p, k.x - s * 2, k.sy - 1, x + s * 9, hy - 7, k.sleeve);
    arm(p, k.x - s * 2, k.sy + 3, x + s * 11, hy, k.sleeve);
  }, k.alpha);
}
const HELD = 19; // a carrier's place from the arch's middle
// The Rosa under her arch, a carrier at each end with both hands on it.
function archGroup(p, F, x, y, o) {
  const step = o.walking && Math.floor(F.t * 4) % 2 > 0, dir = o.dir || 1, view = { view: "side", flip: dir < 0, sing: o.sing };
  const rosa = kid(p, F, "rosa", x, y, { ...view, step, alpha: o.alpha(x), z: y - 0.4 });
  // the carriers face the arch between them
  const ends = [-1, 1].map((s, i) => kid(p, F, i, x + s * HELD, y, { ...view, flip: s > 0, step, alpha: o.alpha(x + s * HELD) }));
  const hy = y - 13, al = Math.max(ends[0].alpha, ends[1].alpha);
  p.add(y - 0.2, () => arch(p, x, hy, { rx: 11, ry: 14, flowers: 9, snow: F.P.snow }), al);
  ends.forEach((k, i) => carry(p, F, k, i ? 1 : -1, x, hy));
  Object.assign(F, { archAt: { x, y: hy, carried: true, hands: 4, alpha: al } });
  return [rosa, ...ends];
}
// The four behind the arch, front to back: the order of their places in the ring, so their ways there never cross.
const ORDER = [5, 2, 4, 3];
// The long row: the Rosa under her arch first, four behind her hand in hand. head: the Rosa's x.
function rowOf(p, F, head, y, o, behind = ORDER) {
  const front = archGroup(p, F, head, y, o);
  const rest = behind.map((id, i) => {
    const x = head - (o.dir || 1) * (35 + i * 14);
    return kid(p, F, id, x, y, { view: "side", flip: (o.dir || 1) < 0, sing: o.sing, step: o.walking && Math.floor(F.t * 4 + i) % 2 > 0, alpha: o.alpha(x), z: y + 0.01 * i });
  });
  for (let i = 0; i < rest.length - 1; i++) join(p, F, rest[i], rest[i + 1]);
  return [...front, ...rest];
}
const edges = (W, t, dur) => (x) => clamp((x - 2) / 10) * clamp((W - 2 - x) / 10) * ramp(t, 0, 0.4) * (1 - ramp(t, dur - 0.4, dur));

SCENE.row = function (p, F, t) {
  const { W, Y } = F, dur = SECONDS.row, head = Math.round(lerp(-6, W - 50, ramp(t, 0, 11))), walking = t < 11;
  // the old man at the side claps
  const old = grown(p, F, "old", W - 14, Y - 6, { view: "side", flip: true, z: Y - 6 }), apart = Math.floor(t * 4) % 2 ? 3 : 0;
  reach(p, F, old, -1, old.x - 6 - apart, old.sy + 1); reach(p, F, old, 1, old.x - 6 + apart, old.sy + 3);
  const figs = rowOf(p, F, head, Y, { walking, sing: true, alpha: edges(W, t, dur) });
  singNotes(F, t, figs, true);
  F.singing = true;
  F.beat = 1;
};

// The street: they come under the arch, ring, dance round the Rosa, get sweets, walk on.
SCENE.street = function (p, F, t) {
  const { W, Y, L, P } = F, dur = SECONDS.street, door = L.door, ring4 = L.n === 4;
  const beat = t < 7 ? 1 : t < 12 ? 2 : t < 20 ? 3 : t < 25 ? 4 : 5;
  // (a ring of four stands a little to the left: the arch needs room for both carriers beside it)
  const cx = ring4 ? Math.max(38, L.cx - 10) : L.cx, rx = L.rx, ry = P.rain ? 9 : 11, cy = Y - ry - 1;
  // with a door the arch rests against the house wall, its top tipped to it
  const lean = door != null ? door - 24 : W - HELD - 12;
  const meet = door != null ? Math.min(door - 16, cx + rx + 15) : W - 8;
  const wx = door != null ? door : W + 12;
  if (door != null) house(p, F, door, Y, ramp(t, 10.3, 11) * (1 - ramp(t, 26, 26.7)), ramp(t, 0, 0.5) * (1 - ramp(t, dur - 0.5, dur)));
  if (P.rain) roof(p, F, Math.max(1, cx - rx - 12), Math.min(W, cx + rx + 12), Y - 35, Y, ramp(t, 0, 0.5) * (1 - ramp(t, dur - 0.5, dur)));
  if (P.hot) shade(p, F, cx, Y, rx);
  const stage = edges(W, t, dur);
  // where each stands: walking in (1), walking on (5)
  const inX = Math.min(cx + 22, W - 30), aside = (ring4 ? 6 : 14) * ramp(t, 7, 8) * (1 - ramp(t, 24.5, 25.5)), head = Math.round(beat === 1 ? lerp(-4, inX, ramp(t, 0, 6.5)) : inX);
  const ids = ring4 ? [0, 1, 2, 3] : [0, 1, 2, 3, 4, 5];
  const line = ORDER.filter((id) => id < ids.length); // those behind the arch
  const start = (id) => (id < 2 ? { x: head + (id ? HELD : -HELD), y: Y } : { x: head - 35 - line.indexOf(id) * 14, y: Y });
  // the ring's places; the storm's is tight and still
  const still = P.storm, rot = still ? 0 : TAU * ramp(t, 13.5, 19.5);
  const place = (k) => spot(cx, cy, still ? rx - 3 : rx, ry, ringStart(ids.length) + k * TAU / ids.length + rot);
  if (beat === 1) {
    const figs = archGroup(p, F, head, Y, { walking: t < 6.5, sing: true, alpha: stage });
    const rest = line.map((id, i) => { const s = start(id); return kid(p, F, id, s.x, Y, { view: "side", sing: true, step: t < 6.5 && Math.floor(t * 4 + i) % 2 > 0, alpha: stage(s.x), z: Y + 0.01 * i }); });
    for (let i = 0; i < rest.length - 1; i++) join(p, F, rest[i], rest[i + 1]);
    singNotes(F, t, [...figs, ...rest]);
    F.singing = true;
    F.beat = 1;
    return;
  }
  // the arch: the two carry it to the wall and set it down; later they take it up again
  const down = ramp(t, 8.3, 9.1) * (1 - ramp(t, 25.2, 26));
  const ax = Math.round(lerp(head, lean, ramp(t, 8.1, 9.1) * (1 - ramp(t, 25.2, 26)))), ay = Math.round(lerp(Y - 13, Y - 2, down));
  const held = t < 9.2 || t >= 25.2;
  const walkOn = t >= 26, on = ramp(t, 26, dur), shift = Math.round(on * (W + 80 - inX));
  if (walkOn) {
    const figs = rowOf(p, F, inX + shift, Y, { walking: true, sing: true, alpha: stage }, line);
    singNotes(F, t, figs);
    F.singing = true;
    F.beat = 5;
    return;
  }
  p.add(down > 0.9 ? Y - 30 : Y - 0.2, () => arch(p, ax, ay, { rx: 11, ry: 14, flowers: 9, snow: P.snow, lean: door != null ? 0.35 * down : 0 }));
  F.archAt = { x: ax, y: ay, carried: held, leaning: !held, hands: held ? 4 : 0, right: ax + Math.round(Math.hypot(11, 0.35 * down * 14)) };
  if (door != null) F.wallAt = door - 14;
  // the one in front rings the bell
  const ringer = 1, toRing = ramp(t, 12, 13.4), back = ramp(t, 24.3, 25.2);
  const gift = [1, 0]; // the two on the door's side of the ring
  const figs = ids.map((id, k) => {
    const s = place(k), from = start(id);
    let x = from.x, y = from.y, o = { view: "side", step: false, sing: false };
    const stepping = Math.floor(t * 5) % 2 > 0, side = id ? HELD : -HELD;
    if (id >= 2) { x -= aside; o.step = t > 7 && t < 8 && stepping; }
    else if (held) { x = ax + side; o = { view: "side", flip: id === 1, step: t > 8.1 && t < 9.1 && stepping }; }
    else {
      x = lean + side;
      if (id === ringer && door != null) { x = lerp(x, door - 16, ramp(t, 9.3, 9.9)); o.step = t < 9.9 && stepping; }
    }
    const before = { x, y };
    if (t >= 12) {
      x = lerp(before.x, s.x, toRing); y = lerp(before.y, s.y, toRing);
      o = toRing < 1 ? { view: "side", flip: s.x < before.x, step: stepping } : { ...facing(s), step: !still && t > 13.5 && t < 19.5 && Math.floor(t * 4 + k) % 2 > 0, sing: t < 20 && Math.floor(t * 2 + k) % 3 > 0 };
    }
    const g = gift.indexOf(id);
    if (g >= 0 && t >= 20) { // two step over to the woman
      const e = g ? ramp(t, 22.3, 22.9) : ramp(t, 20.2, 21) * (1 - ramp(t, 22.4, 23));
      x = lerp(s.x, meet - 14, e); y = lerp(s.y, Y - 1 - 3 * g, e); o = { view: "side", step: e > 0 && e < 1 && stepping };
    }
    if (back > 0) {
      const to = id < 2 ? { x: lean + side, y: Y } : start(id);
      if (held && id < 2) { x = ax + side; y = Y; o = { view: "side", flip: id === 1, step: stepping }; }
      else { x = lerp(x, to.x - (id >= 2 ? aside : 0), back); y = lerp(y, to.y, back); o = { view: "side", flip: to.x < x, step: stepping }; }
    }
    return kid(p, F, id, Math.round(x), Math.round(y), { ...o, alpha: stage(x) * lerp(1, paleFar(F, s), toRing * (1 - back)) });
  });
  // the Rosa goes to the middle and turns the other way
  const mid = ramp(t, 7, 8) * (1 - ramp(t, 24.3, 25.2));
  const rosaX = Math.round(lerp(head, cx, mid)), rosaY = Math.round(lerp(Y, cy, mid));
  const rosa = mid >= 1 && !still && t > 13.5 && t < 19.5 ? rosaTurn(p, F, rosaX, rosaY, -(t - 13.5) / 1.5 * 4, true) : kid(p, F, "rosa", rosaX, rosaY, { view: mid >= 1 ? "front" : "side", flip: (t < 8 || t > 24) && mid > 0 && mid < 1 && t < 12, sing: t > 13 && t < 20 });
  const [c0, c1] = figs;
  if (held) [c0, c1].forEach((k, i) => carry(p, F, k, i ? 1 : -1, ax, ay));
  // each of the two has a gift in one hand from the moment the woman holds it out until it is eaten
  const given = [20.9, 22.5], eaten = [23.3, 23.8], busy = {};
  gift.forEach((id, g) => { if (t >= given[g] && t < eaten[g] + 1.1) busy[id] = figs[id].flip ? -1 : 1; });
  const joined = t >= 13.2 && t < 20;
  if (joined) figs.forEach((a, i) => join(p, F, a, figs[(i + 1) % figs.length], { mid: cx }));
  else figs.forEach((a, i) => {
    if (held && i < 2) return;
    if (beat === 2 && i >= 2) return;
    if (a.id === ringer && door != null && t > 9.9 && t < 10.6) { hang(p, F, a, -1); reach(p, F, a, 1, door - 11, Y - 16, Y + 1); return; }
    for (const side of [-1, 1]) if (busy[a.id] !== side) hang(p, F, a, side);
  });
  if (!joined && beat === 2) for (let i = 0; i < line.length - 1; i++) join(p, F, figs[line[i]], figs[line[i + 1]]);
  hang(p, F, rosa, -1); hang(p, F, rosa, 1);
  F.ring = t > 9.9 && t < 10.6;
  // the woman comes out with the bowl in one hand; she gives with the other
  if (t > 10.7) {
    const out_ = ramp(t, 10.7, 11.8), come = ramp(t, 19.8, 20.8), gone = ramp(t, 24.4, 25.8);
    const x = Math.round(lerp(lerp(wx, meet, come), wx, gone));
    const w = grown(p, F, "woman", x, Y - 1, { view: "side", flip: true, step: (come > 0 && come < 1) || (gone > 0 && gone < 1) ? Math.floor(t * 4) % 2 > 0 : false, alpha: out_ * (1 - ramp(t, 25.4, 26)), z: Y - 1 });
    const bx = x + 2, by = w.sy + 3;
    reach(p, F, w, 1, bx, by + 4, Y + 2);
    bowl(p, F, bx, by, Y + 3, w.alpha);
    F.bowl = { x: bx, y: by };
    let give = null;
    for (let g = 0; g < 2; g++) {
      const k = figs.find((f) => f.id === gift[g]), t0 = given[g], d = busy[k.id];
      if (t >= t0 && d) {
        const e = ramp(t, t0 + 0.3, t0 + 1.1), eat = ramp(t, eaten[g], eaten[g] + 0.5);
        const held = [k.x + d * 7, k.sy + 3], mouth = [k.x + d * 3, k.sy - 2];
        const at = e < 1 ? [Math.round(lerp(bx - 2, held[0], e)), Math.round(lerp(by - 2, held[1], e))] : [Math.round(lerp(held[0], mouth[0], eat)), Math.round(lerp(held[1], mouth[1], eat))];
        p.add(Y + 5, () => (g ? apple : sweet)(p, at[0], at[1]), ramp(t, t0, t0 + 0.3) * (1 - ramp(t, eaten[g] + 0.5, eaten[g] + 0.9)) * k.alpha);
        if (t < t0 + 1.5) give = at;
        reach(p, F, k, d, at[0] - d, at[1], Y + 4);
        if (e >= 1) F.gave = g + 1;
      } else if (t >= t0) F.gave = g + 1;
    }
    if (give) reach(p, F, w, -1, give[0] + 2, give[1], Y + 4); else hang(p, F, w, -1);
  }
  if (joined) { singNotes(F, t, figs); F.singing = true; }
  F.beat = beat;
  F.dancing = joined && !still;
};

// The square: the ring round the Rosa under the crown, the accordion, the woman and the old man joining in.
SCENE.square = function (p, F, t) {
  const { W, Y, L, P } = F, dur = SECONDS.square, still = P.storm;
  // in rain the ring moves right, so the roof's post stays clear of what the card above says
  const cx = P.rain ? Math.max(42, W - 66) : Math.min(Math.max(Math.round(W / 2), 42), W - 62);
  const rx = L.rx, ry = 8, cy = Y - ry - 1, stage = ramp(t, 0, 0.5) * (1 - ramp(t, dur - 0.5, dur));
  const beat = t < 3 ? 1 : t < 13 ? 2 : t < 17 ? 3 : 4;
  // the ring widens when the grown-ups join, so that none stands behind another
  const wide = L.n === 4 ? rx : P.rain ? 42 : Math.max(rx, Math.min(54, W - cx - 32));
  crownOver(p, F, cx, t, stage);
  if (P.rain) roof(p, F, Math.max(1, cx - wide - 8), Math.min(W, cx + wide + 26), 2, Y, stage);
  if (P.hot) shade(p, F, cx, Y, wide);
  // he plays at the side
  const playing = t > 2.5 && t < 23, px_ = Math.min(W - 9, cx + wide + 28); // clear of the hands the ring holds out
  const man = grown(p, F, "player", px_, Y - 3, { view: "front", sing: false, alpha: stage, z: Y - 3 });
  const bw = playing && !still ? 4 + Math.round(2 * Math.sin(t * 6)) : 4;
  p.add(Y, () => { const y = man.sy + 2; p.rect(px_ - bw - 3, y - 1, 2 * bw + 6, 9, "o"); p.rect(px_ - bw - 2, y, 3, 7, "r"); p.rect(px_ + bw - 1, y, 3, 7, "r"); for (let x = px_ - bw + 1; x < px_ + bw - 1; x++) p.rect(x, y + (x % 2), 1, 7 - 2 * (x % 2), x % 2 ? "o" : "T"); p.rect(px_ - bw - 1, y + 1, 1, 5, "n"); p.rect(px_ + bw, y + 2, 1, 1, "y"); p.rect(px_ + bw, y + 4, 1, 1, "y"); }, stage);
  reach(p, F, man, -1, px_ - bw - 2, man.sy + 6, Y + 0.5); reach(p, F, man, 1, px_ + bw + 1, man.sy + 6, Y + 0.5);
  F.accordion = true;
  if (playing && Math.floor(t / 0.9) !== Math.floor((t - F.dt) / 0.9)) F.note(px_ + 6, man.sy);
  // the ring
  const n = L.n, open = ramp(t, 13, 14), join8 = still ? 1 : ramp(t, 14, 16);
  const rot = still ? 0 : t < 13 ? TAU * (ramp(t, 3, 8) - ramp(t, 8, 13)) : TAU * ramp(t, 17, 22.5);
  const moving = !still && ((t > 3 && t < 13) || (t > 17 && t < 22.5));
  const six = Array.from({ length: n }, (_, k) => ringStart(n) + k * TAU / n);
  // with the grown-ups: the woman at the left end, the old man at the right, the girls spread so all are seen
  const eight = (n === 6 ? [45, 75, 105, 135, 240, 300] : [40, 110, 230, 300]).map((d) => d * TAU / 360);
  const oldAt = TAU, wAt = TAU / 2;
  const R = still ? Math.min(40, lerp(rx, wide, join8)) : lerp(rx, wide, join8);
  const at = (a) => spot(cx, cy, R, ry, a + rot);
  const figs = six.map((a, k) => {
    const s = at(lerp(a, eight[k], join8));
    return kid(p, F, n === 4 ? k : k, s.x, s.y, { ...facing(s), step: moving && Math.floor(t * 4 + k) % 2 > 0, sing: playing && Math.floor(t * 2 + k) % 3 > 0, alpha: stage * paleFar(F, s) });
  });
  const rosa = moving ? rosaTurn(p, F, cx, cy, -t * 2, true) : kid(p, F, "rosa", cx, cy, { view: "front", sing: playing, alpha: stage });
  hang(p, F, rosa, -1); hang(p, F, rosa, 1);
  // the two grown-ups walk up to the hands held out
  let ring = figs;
  if (still || t >= 13) {
    const come = still ? 1 : ramp(t, 13.5, 16), a = (name, ang, from) => {
      const s = at(ang), x = Math.round(lerp(from, s.x, come)), y = Math.round(lerp(Y - 2, s.y, come));
      return grown(p, F, name, x, y, { view: come < 1 ? "side" : s.s < -0.3 ? "front" : s.s > 0.45 ? "back" : "side", flip: come < 1 ? s.x < from : s.c > 0, step: come > 0 && come < 1 ? Math.floor(t * 4) % 2 > 0 : moving && Math.floor(t * 3) % 2 > 0, sing: come >= 1 && playing, alpha: stage * (still ? 1 : ramp(t, 13.5, 14)), z: y });
    };
    const woman = a("woman", wAt, Math.max(6, cx - R - 16)), old = a("old", oldAt, Math.min(W - 8, cx + R + 8));
    const cut = n === 6 ? 4 : 2;
    ring = [...figs.slice(0, cut), woman, ...figs.slice(cut), old];
    F.adults = come >= 1 ? 2 : 0;
  }
  const up = t >= 23, closed = still || t < 13 || t >= 16;
  if (closed) ring.forEach((a, i) => join(p, F, a, ring[(i + 1) % ring.length], { up, mid: cx }));
  else { // open: the hands held out, then taken
    const cut = n === 6 ? 4 : 2, gaps = [[figs[cut - 1], figs[cut]], [figs[n - 1], figs[0]]];
    for (let i = 0; i < n; i++) if (i !== cut - 1 && i !== n - 1) join(p, F, figs[i], figs[i + 1], { mid: cx });
    const adults = [ring[cut], ring[ring.length - 1]];
    gaps.forEach((pair, g) => pair.forEach((k) => {
      const ad = adults[g], side = Math.sign(ad.x - k.x) || 1, take = ramp(t, 15, 16);
      const hx = Math.round(lerp(k.x + side * 8, (k.x + ad.x) / 2, take * open)), hy = Math.round(lerp(k.sy + 2, (k.sy + ad.sy) / 2 + 3, take));
      reach(p, F, k, side, hx, hy);
      if (take > 0 && ad.alpha > 0.5) reach(p, F, ad, -side, Math.round(lerp(ad.x - side * 6, hx, take)), Math.round(lerp(ad.sy + 5, hy, take)));
    }));
  }
  if (playing) { singNotes(F, t, ring); F.singing = true; }
  Object.assign(F, { beat, closed, dancing: moving, handsUp: up });
};

// The crown over the square, its cords from above; in wind it swings, and its eggs with it.
function crownOver(p, F, cx, t, alpha, egg = 0, up = 54) {
  const sw = F.P.wind ? Math.sin(t * 2.6) : 0, x = cx + Math.round(3 * sw), y = F.Y - up;
  p.add(2, () => hoop(p, x, y, { rx: 15, ry: 4, flowers: 9, eggs: 7, cords: F.P.rain ? 4 : Math.max(0, y - 14), snow: F.P.snow, swing: F.P.wind ? 2 * sw : egg }), alpha);
  F.crown = { x, y, eggs: 7, flowers: 9 };
}
SCENE.crown = function (p, F, t) {
  const dur = SECONDS.crown, cx = Math.round(F.W / 2), a = ramp(t, 0, 0.5) * (1 - ramp(t, dur - 0.5, dur));
  const swing = F.P.wind ? 1 : Math.sin(t * 1.8);
  crownOver(p, F, cx, t, a, swing, 52); // lower over the empty square: the bird and the cords stay whole
  F.crown.swing = swing;
  const sing = t % 1.6 < 0.7, f = sing ? 1 : 0, x = F.crown.x + 11, y = F.crown.y - 2;
  p.add(4, () => p.img(bmp(`bird${f}`, () => BIRD[f]), x, y), a);
  if (t > 0.8 && Math.floor(t / 1.6) !== Math.floor((t - F.dt) / 1.6)) F.note(x + 7, y - 7);
  F.bird = sing ? "sings" : "sits";
};

// ---- playing a scene
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const STAGE = { name: "whit" };
// The scenes with a ring: with no card wide enough they are the row along the bottom instead.
const RINGS = ["street", "square"];
// The card the scenes stand on, kept from one sequence to the next.
function stageCard(run) {
  const st = run.owner.pbStage || (run.owner.pbStage = { els: new Set() });
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 2 * HIGH.square + 4);
  const spot_ = { w: 200, up: 2 * HIGH.square };
  const wide = blankFirst(upperCards(cards, 260, 0.95), spot_), pool = wide.length ? wide : blankFirst(upperCards(cards, 200, 0.95), spot_);
  return keepChoice(pool, st.els, 1, (c) => pool.some((k) => k.el === c.el), spot_).filter((c) => pool.some((k) => k.el === c.el))[0] || (st.els.clear(), pool[0]) || null;
}

async function pinksterbruidjes(run, ctx) {
  const D = diaryOf(run, "pbDate", {}), P = plan(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites(), card = stageCard(run);
  const first = P.opener && (P.turns ? !((D.st.turn || 0) % 2) : !D.st.rowed), now = first ? P.opener : P.scene;
  const scene = !card && RINGS.includes(now) ? "row" : now;
  const W = Math.floor((card ? card.width : innerWidth) / 2), H = HIGH[scene];
  const x = card ? card.l + W : W, y = card ? card.top - 1 : innerHeight - 3;
  const sp = { url: BLANK, w: 2 * W, h: 2 * H, n: 1 };
  if (now === "row" && !P.turns) diaryMark(D, "rowed");
  if (P.turns) diaryMark(D, "turn", (D.st.turn || 0) + 1);
  return castPass(run, { legs: card ? [cardLeg(card, -1, 14)] : null }, async (C) => {
    const a = C.actor(sp, STAGE.name);
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    cv.style.cssText = `position:absolute;left:0;top:0;width:${2 * W}px;height:${2 * H}px;image-rendering:pixelated`;
    a.el.fl.appendChild(cv);
    C.place(a, x, y, 1);
    a.el.dataset.scene = scene;
    const p = painter(cv), left = x - W, top = y - 2 * H + 2, dur = SECONDS[scene], L = layout(W);
    const t0 = performance.now();
    let last = 0;
    for (;;) {
      const t = Math.min(dur, (performance.now() - t0) / 1000);
      const F = {
        W, H, Y: H - 2, t, dt: t - last, P, L, scene, figs: [], links: [],
        note: (ax, ay, big) => rise(run, run.stage, big ? S.bigNote : S.note, left + 2 * ax, top + 2 * ay, { clear: true, up: 22 }),
      };
      last = t;
      SCENE[scene](p, F, t);
      if (P.breath && F.singing) breath(p, F);
      p.flush();
      a.el.sfState = F;
      a.el.style.opacity = String(Math.min(ramp(t, 0, 0.4), 1 - ramp(t, dur - 0.4, dur)));
      if (t >= dur) return true;
      if (!(await C.wait(50))) return false;
    }
  });
}

defineSeason({
  id: "pinksterbruidjes-nl",
  name: "Pinksterbruidjes",
  since: "0.3.4",
  version: 2,
  cultures: ["netherlands"],
  date: DATE.westernEaster(49),
  region: ["Overijssel"],
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: pinksterbruidjes,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the girls of Borne", select: '[data-sf-actor="whit"]' },
  },
  internals: { ART, PB_PAL, GIRLS, ROSA, ADULTS, HIGH, SECONDS, plan, layout, ringStart, girlRows, ponchoRows, adultRows },
});
} // end of the show's own code
}
