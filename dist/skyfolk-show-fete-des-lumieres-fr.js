// Skyfolk 0.3.6, show file "fete-des-lumieres-fr": built from src/seasons/fete-des-lumieres-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "fete-des-lumieres-fr";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blankFirst, bob, breath, byTop, castPass, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, imgHtml, keepChoice, lazyArt, line, nod, out, paint, pen, puff, px, safe, setFrame, shown, smallHours, sweat, windOf } = K;
{ // the show's own code
// fete-des-lumieres-fr: Le 8 décembre in Lyon (a dark row of tall house fronts on a card; a grandmother and a boy set small candles in glasses on the ledges, window after window is lit with long matches, and people stroll below looking up)
//
// The lumignons of 8 December: short fluted candles in thick glasses on the
// window ledges, lit since 1852, when the sky cleared after a day of bad
// weather. Only the household custom is shown, with steady lights: no statue,
// no church, no hill, no torches, no writing, no light show. The family, the
// day before, the colours of glasses and houses and the weather are the show's
// own. No umbrellas: hoods, caps and scarves. The window people are drawn by
// the show (a picture per window); the walkers are cards' actors.

// ---- art: the walkers (facing right; 18 × 24)
const FL_PAL = {
  ...PAL, s: "#f3c39c", k: "#2e2a2a", m: "#a8423c", H: "#5a3d2a", C: "#7a2733", L: "#3c4054", z: "#241c18", T: "#4a4a52",
  B: "#c9a26b", i: "#e8e2d0", G: "#3f7fd6", Y: "#ffd23a", O: "#ff8a2a", S: "#7a5a32", R: "#c9473d", n: "#ffffff",
  J: "#f2c84a", U: "#2f5fb0", W: "#f2efe6", V: "#3f8a58", P: "#7a4fa0", A: "#c08a2e", Q: "#6d7280", F: "#e9e4d8", E: "#f4b7a0",
};
const WW_ = 18, WH_ = 24;
// who: coat colour, hair, and what is its own
const FOLK = {
  old: { cap: "A", coat: "Q", hair: "F", hat: true, stick: true, mous: true },
  father: { cap: "Q", coat: "V", hair: "H", baby: true },
  mother: { cap: "V", coat: "P", hair: "a", long: true },
  bearded: { cap: "Q", coat: "V", hair: "a", beard: true, bag: true },
  gran: { cap: "Q", coat: "C", hair: "F", bun: true, glass: true },
  boy: { cap: "V", coat: "U", hair: "b", child: true, glass: true },
};
const rimmed = (g) => {
  const h = g.length, w = g[0].length, src = g.map((r) => [...r]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (src[y][x] !== ".") continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => src[y + b] && src[y + b][x + a] && src[y + b][x + a] !== "." && src[y + b][x + a] !== "o")) px(g, x, y, "o");
  }
  return g;
};
// Frames: 0–3 walking (head back), 4 standing and looking up, 5 front, 6 back, 7 and 8 the figure's own gesture.
function walker(who, v, f, lit) {
  const o = FOLK[who], g = grid(WW_, WH_), [P, H] = pen(g);
  const small = !!o.child, top = small ? 6 : 2, front = f === 5, back = f === 6, up = f <= 4;
  const coat = v.hot ? (who === "boy" ? "J" : who === "gran" ? "C" : "i") : o.coat, hy = top + (o.bun && !v.hood && !v.cold ? 1 : 0);
  // legs
  const step = f <= 3 ? [[-2, 2], [-1, 1], [2, -2], [1, -1]][f] : [0, 0];
  const legTop = small ? 19 : 18;
  [[7, step[0]], [10, step[1]]].forEach(([x, d]) => {
    for (let y = legTop; y <= 22; y++) { const s = Math.round((d * (y - legTop)) / 4); H(x + s, x + s + 1, y, "L"); }
    H(x + d, x + d + (back ? 1 : 2), 23, "z");
  });
  // trunk
  const sh = hy + 8, hem = small ? 18 : 18;
  for (let y = sh; y <= hem; y++) H(y === sh ? 6 : 5, y === sh ? 11 : 12, y, coat);
  // head
  const hh = 8, x0 = 5, x1 = 12;
  for (let y = hy; y < hy + hh; y++) H(y === hy ? x0 + 1 : x0, y === hy ? x1 - 1 : x1, y, back ? o.hair : "s");
  H(x0 + 1, x1 - 1, hy, o.hair); H(x0, x1, hy + 1, o.hair);
  for (let y = hy + 2; y <= hy + (o.long ? 8 : 4); y++) { P(x0, y, o.hair); if (front) P(x1, y, o.hair); else P(x0 + 1, y, o.hair); }
  if (o.bun) H(x0 + 2, x0 + 4, hy - 1, o.hair);
  if (!back) {
    const ey = hy + (up ? 2 : 4), a = front ? x0 + 2 : x0 + 4, b = front ? x1 - 2 : x1 - 1;
    P(a, ey, "k"); P(b, ey, "k");
    H(front ? x0 + 3 : x0 + 5, front ? x0 + 4 : x0 + 6, ey + (up ? 2 : 2), "m");
    if (up) { P(x1 + 1, ey - 1, "s"); P(x1 + 1, ey, "s"); P(x1 + 2, ey - 1, "s"); } // the nose raised
    if (o.mous) H(front ? x0 + 2 : x0 + 4, front ? x1 - 2 : x1, ey + 1, "F");
    if (o.beard) { for (let y = hy + 5; y <= hy + 8; y++) H(x0 + (y === hy + 8 ? 2 : 0), x1 - (y === hy + 8 ? 1 : 0), y, o.hair); H(front ? x0 + 3 : x0 + 4, front ? x0 + 4 : x0 + 5, hy + 6, "m"); }
  }
  const hatOn = o.hat && !v.cold && !v.hood, gesture = f === 7 || f === 8;
  if (hatOn && !gesture) { H(x0 + 1, x1 - 1, hy - 1, "T"); H(x0 + 1, x1 - 1, hy, "T"); H(x0 - 1, x1 + 2, hy + 1, "T"); if (v.snow) H(x0 + 1, x1 - 1, hy - 2, "n"); }
  if (v.cold && !v.hood) { H(x0 + 1, x1 - 1, hy - 1, o.cap); H(x0, x1, hy, o.cap); H(x0, x1, hy + 1, o.cap); if (v.snow) { H(x0 + 1, x0 + 4, hy - 1, "n"); P(x1 - 1, hy - 1, "n"); } }
  if (v.hood) {
    H(x0, x1, hy - 1, coat); H(x0 - 1, x1 + 1, hy, coat); H(x0 - 1, x1, hy + 1, coat);
    for (let y = hy + 2; y <= hy + 7; y++) { H(x0 - 1, x0, y, coat); if (front) H(x1, x1 + 1, y, coat); else if (back) H(x0, x1 + 1, y, coat); }
    if (back) for (let y = hy; y <= hy + 7; y++) H(x0, x1, y, coat);
  }
  if (v.cold || v.wind) {
    H(x0 + 1, x1 - 1, sh, "R"); H(x0 + 1, x1 - 1, sh + 1, "R");
    if (v.wind) { H(0, x0, sh, "R"); H(0, x0 - 2, sh + 1, "R"); P(0, sh - 1, "R"); }
  }
  if (o.hat && !hatOn && gesture) { // a hat he cannot take off (hood or cap): he nods instead
    const d = f === 8 ? 2 : 1;
    for (let y = sh - 1; y >= hy - 2; y--) for (let x = 0; x < WW_; x++) if (g[y] && g[y][x] !== ".") { g[y + d][x] = g[y][x]; g[y][x] = "."; }
  }
  // arms and what they hold
  if (up) {
    const rows = [];
    for (let y = hy - 2; y < sh; y++) rows.push(g[y] && g[y].slice());
    rows.forEach((row, i) => {
      const y = hy - 2 + i, d = y <= hy + 1 ? -2 : y <= hy + 3 ? -1 : y >= hy + 6 ? 1 : 0;
      if (row && d) for (let x = 0; x < WW_; x++) g[y][x] = row[x - d] || ".";
    });
  }
  const arm = (ax, ay, bx, by) => {
    line(g, ax, ay, bx, by, v.hot ? "s" : coat); line(g, ax, ay + 1, bx, by + 1, v.hot ? "s" : coat);
    if (v.hot) { line(g, ax, ay, Math.round((ax + bx) / 2), Math.round((ay + by) / 2), coat); line(g, ax, ay + 1, Math.round((ax + bx) / 2), Math.round((ay + by) / 2) + 1, coat); }
    H(bx, bx + 1, by, "s"); H(bx, bx + 1, by + 1, "s");
  };
  if (!v.hot && !back) { H(8, 8, sh + 3, "o"); H(8, 8, sh + 6, "o"); }
  if (o.glass) { // one lumignon held in both hands before the chest
    const gx = 11, gy = sh + 2;
    arm(6, sh + 2, gx - 1, gy + 3); arm(11, sh + 1, gx + 3, gy + 3);
    for (let y = gy - 1; y <= gy + 3; y++) { H(gx, gx + 3, y, "G"); if (y < gy + 3) H(gx + 1, gx + 2, y, "W"); }
    P(gx, gy - 1, "o"); P(gx + 3, gy - 1, "o");
    if (lit) { P(gx + 2, gy - 5, "Y"); H(gx + 1, gx + 2, gy - 4, "Y"); H(gx + 1, gx + 2, gy - 3, "Y"); H(gx + 1, gx + 2, gy - 2, "O"); }
  } else if (who === "old") {
    // the stick before him, his hand on its crook; the other hand lifts the hat he wears
    arm(11, sh + 1, 13, sh + 4);
    line(g, 14, sh + 5, 15, 23, "S"); line(g, 15, sh + 5, 16, 23, "S"); H(12, 15, sh + 4, "S");
    H(13, 14, sh + 5, "s"); H(13, 14, sh + 6, "s");
    if (hatOn && gesture) {
      const yy = f === 8 ? hy - 1 : hy + 2;
      arm(6, sh + 1, 2, yy + 3);
      H(1, 3, yy, "T"); H(1, 3, yy + 1, "T"); H(0, 4, yy + 2, "T"); H(2, 3, yy + 3, "s");
    } else arm(6, sh + 1, 5, sh + 7);
  } else if (o.baby && !back) { // from behind the baby is out of sight
    const up2 = f === 7 || f === 8;
    for (let y = sh + 3; y <= sh + 7; y++) H(10, 14, y, "R"); // the carrier
    for (let y = sh - 1; y <= sh + 3; y++) H(11, 15, y, "E");
    H(11, 14, sh - 1, "W"); H(11, 11, sh, "W"); P(13, sh + 1, "k"); P(15, sh + 1, "k"); P(14, sh + 2, "m");
    for (let y = sh + 4; y <= sh + 6; y++) H(11, 14, y, "W");
    if (up2) { // both arms up on the far side of his face, never across it
      const r = f === 8 ? 1 : 0;
      line(g, 14, sh - 1, 14 + r, sh - 4, "W"); H(14 + r, 15 + r, sh - 5, "E");
      line(g, 15, sh + 1, 16 + r, sh - 2, "W"); H(16, 17, sh - 3, "E");
    }
    else { P(16, sh + 4, "E"); P(10, sh + 4, "E"); }
    arm(6, sh + 1, 9, sh + 8);
  } else if (o.bag) {
    for (let y = sh + 5; y <= sh + 11; y++) H(12, 16, y, "B"); // the paper bag, a forearm high
    H(12, 16, sh + 4, "b"); P(13, sh + 3, "W"); P(15, sh + 3, "W");
    arm(11, sh + 1, 12, sh + 5);
    if (f === 7 || f === 8) { arm(6, sh + 1, 2, hy + 2); for (let y = hy - 3; y <= hy + 1; y++) H(2, 3, y, y % 2 ? "W" : "i"); P(2, hy - 4, "k"); }
    else arm(6, sh + 1, 6, sh + 7);
  } else {
    arm(6, sh + 1, 5, sh + 7);
    if (v.hot) { arm(11, sh + 1, 13, sh + 3); for (let y = sh - 2; y <= sh + 2; y++) H(13 + Math.abs(y - sh), 17, y, (y + 30) % 2 ? "F" : "J"); }
    else arm(11, sh + 1, 12, sh + 7);
  }
  if (o.baby && back) { for (let y = sh; y <= sh + 7; y++) { P(7, y, "B"); P(10, y, "B"); } H(8, 9, sh + 4, "B"); } // the carrier's straps, over the coat
  return out(rimmed(g));
}
const VARS = { "": {}, wind: { wind: true }, hood: { hood: true }, cold: { cold: true }, coldwind: { cold: true, wind: true }, snow: { cold: true, snow: true }, hoodcold: { hood: true, cold: true }, hot: { hot: true } };
// warm: the face and hands in the light of the windows above.
const WARM_PAL = { ...FL_PAL, s: "#ffbb6a", E: "#ffc683" };
const sheet = (who, v, lit, warm) => ({ frames: Array.from({ length: 9 }, (_, f) => walker(who, VARS[v], f, lit)), pal: warm ? WARM_PAL : FL_PAL, ring: false });
const STROLLING = ["old", "mother", "father"];
const ART = Object.fromEntries(Object.keys(FOLK).flatMap((who) => Object.keys(VARS).flatMap((v) => [
  [`${who}-${v}`, sheet(who, v, true)], ...(STROLLING.includes(who) ? [[`${who}-${v}-warm`, sheet(who, v, true, true)]] : []), ...(FOLK[who].glass ? [[`${who}-${v}-unlit`, sheet(who, v, false)]] : []),
])));

// ---- art: the house fronts (a sprite per width, height and colour), the cat
const FRONT_PAL = { A: "#d8a455", a: "#b98538", D: "#dc9c92", d: "#bb7b73", F: "#ecd994", f: "#cbb774", R: "#8a4a38", r: "#6c3628", t: "#d9d2c4", u: "#a89f90", N: "#1d2236", M: "#2b3350", v: "#566a5c", w: "#425447", K: "#4e342a", k: "#2e1f19", y: "#c9a24a" };
const COLOURS = [["A", "a"], ["D", "d"], ["F", "f"]];
const FWS = [60, 50, 43], WOH = 18; // front widths in art px; a window's height
const HS = { 2: 68, 1: 45 }, SILL = [23, 46]; // a front's height by floors; the sills above the street
function frontRows(fw, floors, col, ww, wwUp) {
  const H = HS[floors], g = grid(fw, H), [P, HL, V] = pen(g), [c, s] = COLOURS[col];
  for (let y = 0; y < H; y++) HL(0, fw - 1, y, c);
  V(0, 0, H - 1, s); V(fw - 1, 0, H - 1, s);
  HL(0, fw - 1, 0, "r"); HL(0, fw - 1, 1, "R"); HL(0, fw - 1, 2, "u");
  for (let fl = 0; fl < floors; fl++) {
    const w = fl ? wwUp : ww, x = Math.floor((fw - w) / 2), y = H - SILL[fl] - WOH;
    HL(x - 1, x + w, y - 1, "t");
    for (let k = y; k < y + WOH; k++) { HL(x, x + w - 1, k, "N"); P(x - 1, k, "t"); P(x + w, k, "t"); if (x >= 4) { HL(x - 4, x - 2, k, k % 3 ? "v" : "w"); HL(x + w + 1, x + w + 3, k, k % 3 ? "v" : "w"); } }
    HL(0, fw - 1, H - SILL[fl], "t"); HL(0, fw - 1, H - SILL[fl] + 1, "u"); // the stone ledge, the whole front
  }
  const dx = Math.floor(fw / 2) - 5, dy = H - 18;
  HL(dx - 1, dx + 10, dy - 1, "t");
  for (let y = dy; y < H; y++) { HL(dx, dx + 9, y, "K"); P(dx - 1, y, "t"); P(dx + 10, y, "t"); P(dx + 4, y, "k"); P(dx + 5, y, "k"); }
  P(dx + 7, dy + 10, "y");
  HL(0, dx - 2, H - 1, s); HL(dx + 11, fw - 1, H - 1, s);
  return out(g);
}
// One sprite per width, floors, colour and window widths the layouts use.
const FRONTS = {};
for (const fw of FWS) for (const floors of [1, 2]) for (let col = 0; col < 3; col++) for (const up of floors === 2 ? [32, 22] : [32]) {
  FRONTS[`f${fw}-${floors}-${col}-${up}`] = { frames: [frontRows(fw, floors, col, 32, up)], pal: FRONT_PAL, ring: false };
}
const CAT_PAL = { c: "#8b8f9b", d: "#5f636f", k: "#1f1c1c", p: "#e7a0a0", o: "#26232a", w: "#eef0f4" };
// 18 wide: 0 and 1 walk; 2–4 the step over a glass: a forepaw lifted high,
// set down beyond it, then a hind paw tucked up. The body stays level.
const catRows = (tail, body) => [...tail, ...body].map((r) => r.padEnd(18, "."));
const CAT_HEAD = ["..........c.c.", ".c........ccc.", ".c........ckck", "..c.......ccpc"];
const catStep = (legs, paw) => {
  const g = catRows(CAT_HEAD, ["..ccccccccccc.", "...cccccccccc.", "...ccccccccc..", legs[0], legs[1]]).map((r) => [...r]);
  for (const [x, y, ch] of paw) g[y][x] = ch;
  return g.map((r) => r.join(""));
};
const PAW_OVER = [[12, 5, "c"], [13, 4, "c"], [14, 3, "c"], [15, 2, "c"], [16, 2, "w"], [17, 2, "w"], [16, 3, "w"], [17, 3, "w"]];
const PAW_DOWN = [[12, 5, "c"], [13, 6, "c"], [14, 6, "c"], [15, 7, "c"], [16, 8, "w"], [17, 8, "w"]];
// (kicked up behind, clear of the body)
const HIND_UP = [[2, 6, "c"], [1, 6, "c"], [1, 5, "c"], [0, 5, "w"], [0, 4, "w"]];
const CAT = [
  catRows(CAT_HEAD, ["..ccccccccccc.", "...cccccccccc.", "...ccccccccc..", "...c.c...c.c..", "...w.w...w.w.."]),
  catRows(CAT_HEAD, ["..ccccccccccc.", "...cccccccccc.", "...ccccccccc..", "....c.c.c.c...", "....w.w.w.w..."]),
  catStep(["...c.c...c....", "...w.w...w...."], PAW_OVER),
  catStep(["...c.c...c....", "...w.w...w...."], PAW_DOWN),
  catStep([".....c...c.c..", ".....w...w.w.."], HIND_UP),
];
ART.cat = { frames: CAT, pal: CAT_PAL };
Object.assign(ART, FRONTS);
const sprites = lazyArt(ART);

// ---- the story's choices (pure)
const SCENES = ["dark", "glasses", "lineup", "first", "street", "stroll"];
// What plays: scene, and an opener that plays first. st: what the date has seen.
function plan(ctx, st) {
  const small = smallHours(ctx), eve = evening(ctx);
  if (ctx.part === "lead") return { scene: small || ctx.phase === "dawn" ? "dark" : eve ? "lineup" : "glasses" };
  if (ctx.part !== "day") return { scene: null };
  if (small) return { scene: "dark" };
  if (ctx.phase === "dusk") return { scene: "street", opener: st && st.first ? undefined : "first" };
  if (ctx.phase === "night") return ctx.family === "storm" ? { scene: "street" } : { scene: "stroll", opener: "street" };
  return { scene: null };
}
// How the weather and the heat change the picture.
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", cold = ctx.band === "freezing";
  return {
    wet, storm: f === "storm", wind: windOf(ctx) >= 2, snow: f === "snow", cold: cold || f === "snow", freezing: cold,
    fog: f === "fog", hot: !wet && (Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot"),
    cleared: !wet && f !== "snow" && ctx.wet > 0,
  };
}
const variantOf = (w) => (w.wet ? (w.cold ? "hoodcold" : "hood") : w.snow ? "snow" : w.cold ? (w.wind ? "coldwind" : "cold") : w.hot ? "hot" : w.wind ? "wind" : "");
// The ledges: bare until dusk of the 7th, then unlit glasses, lit from dusk of the 8th.
const ledges = (ctx) => (ctx.part === "lead" ? (evening(ctx) ? "unlit" : "bare") : smallHours(ctx) ? "unlit" : "lit");
// The street on a card w px wide with `room` px above it (pure): three fronts (two below 260 px), two floors (one
// below 140 px of room) and its windows; null when the card is too narrow or too low.
function stageOn(w, room) {
  if (w < 200 || room < 94) return null;
  const n = w >= 260 ? 3 : 2, floors = room >= 140 ? 2 : 1, fw = FWS.find((k) => 2 * k * n <= w) || 43;
  const win = (id, front, floor, ww = 32) => ({ id, front, floor, ww });
  const list = floors === 1 ? (n === 3 ? [win("gran", 0, 0), win("student", 1, 0), win("bearded", 2, 0)] : [win("gran", 0, 0), win("bearded", 1, 0)])
    : n === 3 ? [win("gran", 0, 0), win("student", 1, 0), win("bearded", 2, 0), win("woman", 1, 1), win("left", 0, 1, 22), win("right", 2, 1, 22)]
      : [win("gran", 0, 0), win("bearded", 1, 0), win("student", 0, 1), win("woman", 1, 1)];
  return { n, floors, fw, H: HS[floors], w: 2 * fw * n, windows: list };
}
const SMALL = (id) => id === "left" || id === "right"; // the small upper windows, half shuttered
const slotsOf = (ww) => (ww >= 32 ? [2, 8, 14, 20, 26] : [2, 9, 16]);
const GLASS = ["#dfeef4", "#3f7fd6", "#d23a34", "#3f9a4a"];
const glassOf = (wi, k) => GLASS[(wi * 2 + k) % 4];
// The same colours as cells of a window's grid: whole (1–4), seen through (5–8).
const cellOf = (col) => String(1 + GLASS.indexOf(col.slice(0, 7)) + (col.length > 7 ? 4 : 0));

// ---- the window people (drawn in the window's own grid, art px)
const WIN_PAL = {
  o: "#2a1c1c", s: "#f3c39c", t: "#d99c74", k: "#2e2a2a", m: "#a8423c", F: "#e9e4d8", f: "#bdb6a8", C: "#8a2434", J: "#f2c84a", j: "#c99f2c",
  V: "#3f8a58", U: "#2f6fc0", P: "#8a55b0", a: "#4a2f1e", b: "#8b5a2e", H: "#2f2326", q: "#4a4a58", Q: "#9aa0b0", R: "#c9473d", n: "#ffffff",
  w: "#f7f1e0", e: "#d8cfb8", Y: "#ffd23a", O: "#ff8a2a", S: "#c9a26b", W: "#7a5230", x: "#e6c79a", c: "#8fc4e8", g: "#8b8f9b", p: "#e7a0a0", h: "#6d7280", d: "#2b3f73", A: "#c08a2e",
  I: "#d8d2c2", N: "#a57c60", 1: "#dfeef4", 2: "#3f7fd6", 3: "#d23a34", 4: "#3f9a4a", 5: "#dfeef4b0", 6: "#3f7fd6b0", 7: "#d23a34b0", 8: "#3f9a4ab0", v: "#566a5c", i: "#7d9283", M: "#5b3b32", G: "#8fb4cc",
};
const WHO = {
  gran: { cap: "h", coat: "C", hair: "F", bun: true }, boy: { cap: "V", coat: "J", hair: "b", child: true },
  bearded: { cap: "d", coat: "V", hair: "a", beard: true }, student: { cap: "A", coat: "U", hair: "H", phones: true }, woman: { cap: "h", coat: "P", hair: "a", bob: true },
  left: { cap: "d", coat: "Q", hair: "f" }, right: { cap: "V", coat: "O", hair: "H", bun: true },
};
// A bust in the window: look "front", "left", "right", "up", "down"; its head rows hy…hy+8.
function bust(g, cx, who, look, v) {
  const o = WHO[who], [P, H] = pen(g), child = !!o.child;
  const down = look === "down", up = look === "up", dx = look === "left" ? -2 : look === "right" ? 2 : 0;
  const lean = down ? (child ? -1 : 2) : 0; // a nod: the head tipped over to one side, down a little
  cx += down ? 1 : 0;
  const hy = (child ? 3 : 1) + (down ? 1 : 0), r = child ? 3 : 4;
  const sh = child ? 12 : 10, coat = o.coat;
  for (let y = sh; y < WOH; y++) H(cx - (y === sh ? r : r + 2), cx + (y === sh ? r - 1 : r + 1), y, coat);
  H(cx - 2, cx + 1, sh - 1, "s");
  cx += lean;
  for (let y = hy; y <= hy + (child ? 7 : 8); y++) H(cx - r + (y === hy || y >= hy + 7 ? 1 : 0), cx + r - 1 - (y === hy || y >= hy + 7 ? 1 : 0), y, "s");
  const hairTo = hy + (down ? 2 : up ? 0 : 1);
  for (let y = hy; y <= hairTo; y++) H(cx - r + (y === hy ? 1 : 0), cx + r - 1 - (y === hy ? 1 : 0), y, o.hair);
  for (let y = hy; y <= hy + (o.bob ? 8 : 4); y++) { P(cx - r, y, o.hair); P(cx + r - 1, y, o.hair); if (o.bob) { P(cx - r - 1, y, o.hair); P(cx + r, y, o.hair); } }
  if (dx) for (let y = hy + 1; y <= hy + 6; y++) H(dx > 0 ? cx - r : cx + r - 3, dx > 0 ? cx - r + 2 : cx + r - 1, y, o.hair);
  if (o.bun) { H(cx - 2 - dx / 2, cx + 1 - dx / 2, hy - 1, o.hair); H(cx - 1, cx, hy - 2, o.hair); }
  const ey = hy + (down ? 4 : up ? 2 : 4), ex = cx + dx;
  P(ex - 2, ey, "k"); P(ex + 1, ey, "k");
  if (dx) { P(dx > 0 ? cx + r : cx - r - 1, ey + 1, "s"); P(dx > 0 ? cx + r : cx - r - 1, ey + 2, "s"); }
  if (o.beard) {
    for (let y = ey + 1; y <= Math.min(sh + 1, ey + 5); y++) H(ex - r + (y > ey + 3 ? 2 : 0), ex + r - 1 - (y > ey + 3 ? 2 : 0), y, o.hair);
    H(ex - 1, ex, ey + 2, "m");
  } else H(ex - 1, ex, ey + (up ? 3 : 2), "m");
  if (down) H(cx - r + 1, cx + r - 2, hy + 1, o.hair);
  if (up) { H(cx - 1, cx, ey + 1, "t"); H(cx - 3, cx + 2, hy + (child ? 6 : 7), "t"); H(cx - 2, cx + 1, hy + (child ? 7 : 8), "s"); H(cx - 2, cx + 1, hy + (child ? 8 : 9), "s"); } // the head tipped back: nose and a long chin lifted
  cx -= lean;
  if (o.phones) { H(cx - 3, cx + 2, sh, "q"); for (let y = sh; y <= sh + 3; y++) { H(cx - 5, cx - 3, y, "q"); H(cx + 2, cx + 4, y, "q"); } H(cx - 4, cx - 4, sh + 1, "Q"); H(cx + 3, cx + 3, sh + 1, "Q"); }
  if (v.cold) {
    for (let y = hy - 1; y <= hairTo; y++) H(cx - r + (y < hy ? 1 : 0), cx + r - 1 - (y < hy ? 1 : 0), y, o.cap);
    H(cx - r, cx + r - 1, hairTo + 1, o.cap);
    if (v.snow) { H(cx - r + 1, cx + r - 4, hy - 1, "n"); P(cx + r - 2, hy - 1, "n"); } // a thin broken line of snow on it
  }
  if (v.cold || v.wind) {
    const ny = sh - 1, far = who === "gran" ? 3 : 7; // hers is short: it ends before the boy
    H(cx - 3, cx + 2, ny, "R"); H(cx - 3, cx + 2, ny + 1, "R"); H(cx - 3, cx + 2, ny + 2, "R");
    if (v.wind) for (const [a, b, y] of [[2, r + 1, ny], [2, r + 3, ny + 1], [r, r + 4, ny - 1], [r + 3, r + 6, ny - 2], [r + 5, r + 7, ny - 3]]) if (a <= r + far - 3) H(cx + a, cx + Math.min(b, r + far), y, "R"); // streaming from the neck, in one piece
  }
}
// An arm from the shoulder to the hand, the hand, and what it holds.
function limb(g, a, short) {
  const [P, H] = pen(g), col = a.c, [sx, sy] = a.from, [hx, hy] = a.to;
  const mx = Math.round((sx + hx) / 2), my = Math.round((sy + hy) / 2);
  if (a.item === "wrap") { // her hand lying round his: the palm beside it and the fingers under it, a darker tone and a dark line between
    for (const d of [0, 1]) line(g, sx, sy + d, hx - 4, hy + 1 + d, short ? "s" : col);
    for (let y = hy; y <= hy + 3; y++) P(hx - 3, y, "t");
    for (let y = hy; y <= hy + 2; y++) P(hx - 2, y, "o");
    H(hx - 1, hx + 1, hy + 2, "o"); H(hx - 2, hx + 1, hy + 3, "t");
    return;
  }
  for (const d of [0, 1]) {
    line(g, sx, sy + d, hx, hy + d, short ? "s" : col);
    if (short) line(g, sx, sy + d, mx, my + d, col);
  }
  if (a.tip) { // a long match from the hand to its flame
    line(g, hx + 1, hy, a.tip[0], a.tip[1], "x");
    P(a.tip[0], a.tip[1], "R");
    if (!a.out) { P(a.tip[0], a.tip[1] - 1, "Y"); P(a.tip[0], a.tip[1] - 2, "Y"); P(a.tip[0], a.tip[1], "O"); }
  }
  if (a.item === "palm") { H(hx - 2, hx + 2, hy, "s"); H(hx - 2, hx + 2, hy + 1, "s"); for (const x of [hx - 2, hx, hx + 2]) P(x, hy - 1, "s"); return; }
  if (a.item === "cup") { // the hand curved round the flame, on its windward side
    for (let y = hy - 3; y <= hy + 1; y++) H(hx - 1, hx, y, "s");
    H(hx, hx + 3, hy + 1, "s"); P(hx, hy - 4, "s");
    return;
  }
  H(hx - 1, hx + 1, hy, "s"); H(hx - 1, hx + 1, hy + 1, "s");
  if (a.item === "glass" && a.fog) { for (let y = hy - 3; y <= hy + 2; y++) H(hx - 2, hx + 2, y, "n"); for (let y = hy - 2; y <= hy + 1; y++) for (let x = hx - 2; x <= hx + 2; x++) if ((x + y) % 2) P(x, y, "I"); H(hx - 1, hx + 1, hy + 2, "s"); return; } // clouded by his breath
  if (a.item === "glass") { const c = cellOf(a.glass); for (let y = hy - 3; y <= hy + 2; y++) H(hx - 2, hx + 2, y, c); if (c < "5") for (let y = hy - 3; y <= hy + 1; y++) H(hx - 1, hx + 1, y, y === hy - 3 ? "w" : "e"); P(hx - 2, hy - 3, c); P(hx + 2, hy - 3, c); H(hx - 1, hx + 1, hy + 2, "s"); }
  if (a.item === "cloth") { for (let y = hy - 2; y <= hy + 1; y++) H(hx - 2, hx + 1, y, (y + 30) % 3 ? "I" : "c"); H(hx, hx + 1, hy + 1, "s"); }
  if (a.item === "fan") { // a half round of striped paper on a short stick
    const fx = hx + (a.flap ? 2 : 0);
    [[5, -1, 1], [4, -3, 3], [3, -4, 4], [2, -3, 3]].forEach(([up, x0, x1]) => { for (let x = x0; x <= x1; x++) P(fx + x, hy - up, (x + 20) % 2 ? "R" : "w"); });
    P(fx, hy - 1, "W");
  }
  if (a.item === "candle") { for (let y = hy - 4; y <= hy - 1; y++) H(hx - 1, hx + 1, y, y % 2 ? "w" : "e"); P(hx, hy - 5, "k"); }
}
// What an arm needs to hold a lit match over slot k.
const PAD = 6;
function svgOf(g, pal) {
  let s = "";
  g.forEach((row, y) => {
    const r = typeof row === "string" ? row : row.join("");
    for (let x = 0; x < r.length;) {
      let e = x + 1;
      while (e < r.length && r[e] === r[x]) e++;
      if (r[x] !== ".") s += `<rect x="${x}" y="${y}" width="${e - x}" height="1" fill="${pal[r[x]] || r[x]}"/>`;
      x = e;
    }
  });
  return `<svg width="${g[0].length * 2}" height="${g.length * 2}" viewBox="0 0 ${g[0].length} ${g.length}" shape-rendering="crispEdges" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>`;
}
const rowsOf = (g) => out(rimmed(g));
// Behind a closed pane (or coming in from the room) nothing shows past the frame.
function clipTo(g, win) {
  g.forEach((row) => row.forEach((c, x) => { if (x <= PAD || x >= PAD + win.ww - 1) row[x] = "."; }));
  return g;
}
const inside = (m) => m.clip || m.open === "closed";
// The people and the warm room behind the glasses (under them).
function peopleHtml(win, m, wx) {
  const W = win.ww + 2 * PAD, g = grid(W, WOH + 4), [P, H] = pen(g), fig = grid(W, WOH + 4);
  const light = win.id === "bearded"; // a lighter room, so that his hair and beard stand clear
  if (m.people.length) for (let y = 0; y < WOH; y++) H(PAD, PAD + win.ww - 1, y, light ? "N" : "M");
  if (SMALL(win.id)) for (let y = 0; y < WOH; y++) { H(PAD + 13, PAD + win.ww - 1, y, y % 3 ? "v" : "i"); P(PAD + 13, y, "o"); } // the shutter, behind the glasses
  if (m.shelf) { // the filled glasses on a shelf in the room
    H(PAD + 22, PAD + 31, 13, "W");
    for (let k = 0; k < m.shelf; k++) { const x = PAD + 23 + k * 3; P(x + 1, 8, "k"); H(x, x + 1, 9, "w"); for (let y = 10; y <= 12; y++) { H(x, x + 1, y, cellOf(GLASS[(k + 1) % 4])); P(x + 1, y, "w"); } }
  }
  for (const p of m.people) {
    const fg = grid(W, WOH + 4);
    bust(fg, PAD + p.cx, p.who, p.look, inside(m) ? { ...wx, wind: false } : wx); // no wind indoors
    // both hands at rest on the sill, apart
    const o = WHO[p.who], [, h2] = pen(fg);
    for (const s of [-1, 1]) if (!m.arms.some((a) => a.who === p.who && a.side === s)) { const x = PAD + p.cx + s * 6; line(fg, PAD + p.cx + s * 4, 13, x, 16, wx.hot ? "s" : o.coat); h2(x - 1, x, 16, "s"); h2(x - 1, x, 17, "s"); }
    rimmed(fg).forEach((row, y) => row.forEach((c, x) => { if (c !== ".") px(fig, x, y, c); }));
  }
  if (inside(m)) clipTo(fig, win);
  fig.forEach((row, y) => row.forEach((c, x) => { if (c !== ".") px(g, x, y, c); }));
  const lit = m.glass.filter((k) => k.lit).length / m.glass.length;
  const glow = `<div data-glow style="position:absolute;left:${PAD * 2}px;top:0;width:${win.ww * 2}px;height:${WOH * 2}px;background:radial-gradient(ellipse at 50% 100%,rgba(255,190,80,${light ? 0.3 : 0.6}),rgba(255,190,80,0) 75%);opacity:${lit.toFixed(2)}"></div>`;
  return svgOf(g, WIN_PAL) + glow;
}
const barOf = (w) => (w.id === "gran" ? 16 : w.id === "woman" ? 17 : w.ww - 8);
// The arms, the box, the casements and the snow (over the glasses).
function frontHtml(win, m, wx) {
  const W = win.ww + 2 * PAD, g = grid(W, WOH + 4), [P, H, V] = pen(g);
  if (m.open === "wide" || m.open === "half") { // the casements swung out to both sides
    const w = m.open === "wide" ? 6 : 3;
    for (const x0 of [PAD - w, PAD + win.ww]) for (let y = 0; y < WOH; y++) { H(x0, x0 + w - 1, y, y % 8 === 0 || y === WOH - 1 ? "I" : "G"); P(x0, y, "I"); P(x0 + w - 1, y, "I"); }
  }
  if (m.box) { // the wooden box, two hands wide: straw, glasses standing in it, the lid leaning open behind
    const box = grid(W, WOH + 4), [BP, BH] = pen(box), bx = PAD + m.box.x, by = 11 - m.box.lift, open = m.box.open;
    if (open) {
      for (let y = by; y <= by + 5; y++) { BP(bx + 14, y, "o"); BH(bx + 15, bx + 16, y, "x"); } // the lid, hanging open beside it
      for (let k = 0; k < m.box.n; k++) { const x = bx + 1 + k * 3; BH(x, x + 1, by - 3, "w"); BH(x, x + 1, by - 2, cellOf(GLASS[(k + 1) % 4])); BH(x, x + 1, by - 1, cellOf(GLASS[(k + 1) % 4])); }
      for (let x = bx; x < bx + 14; x++) { BP(x, by, "Y"); if (x % 2) BP(x, by - 1, "x"); if (x % 3 === 0) BP(x, by - 2, "Y"); }
    } else BH(bx, bx + 13, by, "x");
    for (let y = by + 1; y <= by + 6; y++) BH(bx, bx + 13, y, y === by + 1 || y === by + 4 ? "x" : "W");
    if (inside(m)) clipTo(box, win);
    box.forEach((row, y) => row.forEach((c, x) => { if (c !== ".") px(g, x, y, c); }));
  }
  if (m.bag != null) { // his paper bag, a candle end for each still in it; empty, it slumps
    const bx = PAD + 4, top = m.bag ? 10 : 13;
    for (let y = top; y < WOH; y++) H(bx, bx + 7, y, y === top ? "b" : "S");
    if (!m.bag) H(bx + 1, bx + 4, top - 1, "S");
    for (let k = 0; k < m.bag; k++) { const x = bx + k * 3; H(x, x + 1, 7, "w"); H(x, x + 1, 8, "w"); H(x, x + 1, 9, "e"); }
  }
  const shift = (a) => ({ ...a, from: [a.from[0] + PAD, a.from[1]], to: [a.to[0] + PAD, a.to[1]], tip: a.tip && [a.tip[0] + PAD, a.tip[1]] });
  const arms = grid(W, WOH + 4);
  for (const a of [...m.arms].sort((a, b) => (a.item === "wrap") - (b.item === "wrap"))) limb(arms, shift(a), wx.hot);
  if (inside(m)) clipTo(arms, win);
  rimmed(arms).forEach((row, y) => row.forEach((c, x) => { if (c !== ".") px(g, x, y, c); }));
  if (m.cat) { // the woman holds her cat back with one arm
    const cx = PAD + 24;
    for (let y = 6; y <= 12; y++) H(cx - 2 - (y > 8 ? 1 : 0), cx + 3, y, "g");
    P(cx - 2, 5, "g"); P(cx + 3, 5, "g"); P(cx - 1, 8, "k"); P(cx + 2, 8, "k"); P(cx, 10, "p");
    for (let y = 11; y <= 12; y++) H(PAD + 17, cx + 2, y, wx.hot ? "s" : "P");
    H(cx + 3, cx + 4, 11, "s"); H(cx + 3, cx + 4, 12, "s");
  }
  if (m.open === "closed") { // the panes: a frame, the bar between the casements (clear of the face), a glint on each
    const bar = barOf(win);
    H(PAD, PAD + win.ww - 1, 0, "I");
    for (const x of [PAD, PAD + bar, PAD + win.ww - 1]) V(x, 0, WOH - 1, "I");
    for (let k = 0; k < 3; k++) { P(PAD + 2 + k, 4 - k, "c"); P(PAD + bar + 2 + k, 4 - k, "c"); }
  }
  if (wx.snow) { const sl = slotsOf(win.ww); for (let x = 0; x < win.ww; x++) { const inGap = !sl.some((s) => x >= s && x <= s + 4); if (inGap) { P(PAD + x, WOH - 1, "n"); P(PAD + x, WOH - 2, "n"); } else if (x >= m.swept) P(PAD + x, WOH - 1, "n");
    if (x >= m.swept) { P(PAD + x, WOH - 2, "n"); if (x % 5 < 2) P(PAD + x, WOH - 3, "n"); } } }
  return svgOf(g.map((r) => r), WIN_PAL);
}
// One glass on a ledge: the glass, and its flame with halo (and in fog its disc), fading together.
const FLAME = ["..Y..", ".YY..", ".YOY.", "..O.."], LYING = [".......", ".......", "..OYYYY", "..OOY.."];
function slotHtml(slot, wx, down) {
  const c = slot.col, rows = [".w.w.", [c, "w", "w", "w", c], [c, "w", "e", "w", c], [c, "w", "e", "w", c], [c, "w", "e", "w", c], [".", c, c, c, "."]];
  let s = "";
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") s += `<rect x="${x}" y="${y + 4}" width="1" height="1" fill="${ch === "w" ? "#f7f1e0" : ch === "e" ? "#d8cfb8" : ch}" />`; }));
  if (!slot.lit) s += `<rect x="2" y="3" width="1" height="1" fill="#2e2a2a"/>`;
  const svg = (body) => `<svg width="10" height="20" viewBox="0 0 5 10" shape-rendering="crispEdges" style="position:absolute;left:0;top:0;overflow:visible">${body}</svg>`;
  let fl = "";
  (slot.lying ? LYING : FLAME).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") fl += `<rect x="${x}" y="${y}" width="1" height="1" fill="${ch === "Y" ? "#ffd23a" : "#ff8a2a"}"/>`; }));
  const halo = (size, a) => `<div style="position:absolute;left:${5 - size / 2}px;top:${8 - size / 2}px;width:${size}px;height:${size}px;border-radius:50%;background:radial-gradient(circle,rgba(255,200,90,${a}),rgba(255,200,90,0) 70%)"></div>`;
  const disc = `<div data-disc style="position:absolute;left:-2px;top:-2px;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,180,.95) 0 30%,rgba(255,206,100,.75) 52%,rgba(255,206,100,0) 71%)"></div>`;
  return `${slot.on ? svg(s) : ""}<div data-flame style="position:absolute;left:0;top:0;opacity:${slot.lit ? 1 : 0}">${wx.fog ? disc : halo(22, 0.55)}${svg(fl)}` +
    `${wx.wet ? `<div data-shine style="position:absolute;left:3px;top:${down + 6}px;width:4px;height:9px;background:linear-gradient(rgba(255,214,110,.95),rgba(255,214,110,0))"></div>` : ""}</div>`;
}

// ---- the street: state and drawing
// Where a person's mouth is (window art px), as bust() draws it.
const mouthOf = (p) => {
  const child = p.who === "boy", down = p.look === "down";
  return [p.cx + (down ? (child ? 0 : 3) : p.look === "left" ? -2 : p.look === "right" ? 2 : 0), (child ? 9 : 7) + (down ? 1 : p.look === "up" ? -1 : 0)];
};
function modelFor(at, wx) {
  return at.windows.map((w, i) => ({ people: [], arms: [], glass: slotsOf(w.ww).map((x, k) => ({ x, on: false, lit: false, col: glassOf(i, k) })), open: "closed", box: null, bag: null, shelf: 0, clip: false, cat: false, swept: 99 }));
}
const winTop = (at, w) => at.H - SILL[w.floor] - WOH;
const winLeft = (at, w) => w.front * at.fw + Math.floor((at.fw - w.ww) / 2);
function drawStreet(box) {
  const d = box.data, at = d.at, S = sprites(), x0 = Math.round((box.w - at.w) / 2), y0 = box.h - at.H * 2;
  let html = `<div data-street data-floors="${at.floors}" data-fronts="${at.n}" data-scene="${d.scene}" style="position:absolute;left:${x0}px;top:${y0}px;width:${at.w}px;height:${at.H * 2}px">`;
  for (let i = 0; i < at.n; i++) {
    const up = at.windows.find((w) => w.front === i && w.floor === 1);
    html += imgHtml(S[`f${at.fw}-${at.floors}-${i % 3}-${up ? up.ww : 32}`], i * at.fw * 2, 0, { attrs: `data-front="${i}"` });
  }
  at.windows.forEach((w, i) => {
    const left = winLeft(at, w) * 2, top = winTop(at, w) * 2;
    html += `<div data-w="${w.id}" style="position:absolute;left:${left}px;top:${top}px;width:${w.ww * 2}px;height:${WOH * 2}px">` +
      `<div data-people style="position:absolute;left:${-PAD * 2}px;top:0"></div>` +
      slotsOf(w.ww).map((x, k) => `<div data-slot="${k}" style="position:absolute;left:${x * 2}px;top:16px;width:10px;height:20px"></div>`).join("") +
      `<div data-fore style="position:absolute;left:${-PAD * 2}px;top:0"></div></div>`;
  });
  if (d.wx.fog) html += `<div data-fog style="position:absolute;left:0;top:0;width:${at.w}px;height:${(at.floors === 2 ? 25 : 8) * 2}px;background:linear-gradient(rgba(205,212,224,.75),rgba(205,212,224,.4))"></div>`;
  html += `<div data-cat style="position:absolute;left:0;top:0;width:36px;height:18px;display:none">${frameHtml(S.cat, 0, 0, 0, {})}</div>`;
  box.el.innerHTML = `${html}</div>`;
  at.windows.forEach((w, i) => { paint(box.el, d, i); slotsOf(w.ww).forEach((x, k) => paintSlot(box.el, d, i, k)); });
  catPlace(box.el, d);
}
const winEl = (root, d, i) => root && root.querySelector(`[data-w="${d.at.windows[i].id}"]`);
function paint(root, d, i) {
  const el = winEl(root, d, i), w = d.at.windows[i], m = d.m[i];
  if (!el) return;
  el.dataset.open = m.open;
  el.dataset.there = m.people.map((p) => p.who).join(" ");
  el.dataset.looks = m.people.map((p) => p.look).join(" ");
  el.dataset.bag = m.bag == null ? "" : m.bag;
  el.dataset.items = [...m.arms.map((a) => (a.tip ? "match" : a.item || "hand")), ...(m.box ? ["box"] : []), ...(m.bag != null ? ["bag"] : []), ...(m.shelf ? [`shelf${m.shelf}`] : []), ...(m.cat ? ["cat"] : [])].join(" ");
  el.querySelector("[data-people]").innerHTML = peopleHtml(w, m, d.wx);
  el.querySelector("[data-fore]").innerHTML = frontHtml(w, m, d.wx);
}
function paintSlot(root, d, i, k) {
  const el = winEl(root, d, i), e = el && el.querySelector(`[data-slot="${k}"]`), s = d.m[i].glass[k], w = d.at.windows[i];
  if (!e) return;
  Object.assign(e.dataset, { on: s.on ? 1 : 0, lit: s.lit ? 1 : 0, col: s.col, lying: s.lying ? 1 : 0 });
  e.style.transform = s.dx ? `translateX(${s.dx * 2}px)` : "";
  e.innerHTML = slotHtml(s, d.wx, (d.at.H - winTop(d.at, w) - 8) * 2 - 6);
}
function catPlace(root, d) {
  const e = root && root.querySelector("[data-cat]"), c = d.cat;
  if (!e) return;
  e.style.display = c ? "" : "none";
  if (!c) return;
  e.style.transform = `translate(${Math.round(c.x)}px,${Math.round(c.y)}px)`;
  setFrame(e.firstElementChild, sprites().cat, c.f);
}

// ---- the street in a window: the decoration and the scene's tools
function streetFor(run, wx) {
  const st = run.fdl || (run.fdl = { els: new Set() });
  if (st.d && !st.d.dead) return st.d;
  const fits = (c) => stageOn(c.width, c.room);
  const all = DECOR.forPass(run.owner).filter(fits);
  if (!all.length) return null;
  const best = all.filter((c) => c.width >= 260 && c.room >= 140);
  const pool = blankFirst(byTop(best.length ? best : all).filter((c) => c.top < innerHeight * 0.95), { w: 260, up: 136 });
  const list = keepChoice(pool, st.els, 1, (c) => pool.some((k) => k.el === c.el));
  if (!list.length) return null;
  const at = stageOn(list[0].width, list[0].room), el = list[0].el;
  st.d = run.decorate({
    id: "fdl-street", zone: "top", h: at.H * 2, inset: Math.max(0, Math.floor((list[0].width - at.w) / 2)), sink: 2, slide: false,
    data: { at, wx, m: modelFor(at, wx), cat: null, scene: "", el },
    pick: (cs) => cs.filter((c) => c.el === el),
    draw: drawStreet,
    grow: (box) => fadeIn(box, 700), leave: fadeOut,
  });
  return st.d && !st.d.dead ? st.d : null;
}
// The scene's hands: everything a scene does to the street.
function stageHands(run, d) {
  const data = d.data;
  const root = () => { const b = firstBox(d); return b && b.el; };
  const T = {
    data, wx: data.wx,
    has: (id) => data.at.windows.findIndex((w) => w.id === id),
    win: (i) => data.m[i],
    paint: (i) => paint(root(), data, i),
    slot: (i, k) => paintSlot(root(), data, i, k),
    async wait(ms) { if (!(await run.sleep(ms)) || d.dead) throw STOP; },
    // f(p) from p 0 to 1 over ms
    async over(ms, f) {
      const t0 = performance.now();
      for (;;) {
        const p = Math.min(1, (performance.now() - t0) / ms);
        f(p);
        if (p >= 1) return;
        await T.wait(70);
      }
    },
    // a flame comes up or goes down over two seconds
    light(i, k, on = true) {
      const s = data.m[i].glass[k];
      if (s.lit === on) return;
      s.on = true;
      s.lit = on;
      T.slot(i, k);
      T.paint(i);
      const r = root(), w = winEl(r, data, i), fl = w && w.querySelector(`[data-slot="${k}"] [data-flame]`);
      if (fl) run.fx(fl, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: 2000 });
    },
    set(i, k, o) { Object.assign(data.m[i].glass[k], o); T.slot(i, k); },
    person(i, who, o) { const p = data.m[i].people.find((x) => x.who === who); if (p) Object.assign(p, o); T.paint(i); },
    // one arm of a person (side -1 left, 1 right): placed, or taken back (to null)
    arm(i, who, side, to, o = {}) {
      const m = data.m[i], p = m.people.find((x) => x.who === who), had = m.arms.findIndex((a) => a.who === who && a.side === side);
      if (had >= 0) m.arms.splice(had, 1);
      if (to) {
        const cx = p ? p.cx : 16, child = who === "boy";
        m.arms.push({ who, side, from: p ? [cx + side * (child ? 3 : 4), child ? 13 : 11] : [18, 9], to, c: WHO[who] ? WHO[who].coat : "U", ...o });
      }
      T.paint(i);
    },
    // a hand with a long match goes along the ledge of window i, lighting the glasses ks
    async lights(i, who, ks, each = 330, o = {}) {
      const m = data.m[i], w = data.at.windows[i], sl = slotsOf(w.ww), p = m.people.find((x) => x.who === who);
      const side = SMALL(w.id) ? 1 : p.cx > sl[ks[0]] + 2 ? -1 : 1;
      let was = sl[ks[0]] + 2;
      for (const k of ks) {
        const tx = sl[k] + 2;
        await T.over(each, (q) => {
          const x = Math.round(was + (tx - was) * q);
          T.arm(i, who, side, [x + (p.cx + side * 4 >= x ? 5 : -5), 12], { tip: [x, 11] });
        });
        was = tx;
        T.light(i, k);
        await T.wait(o.rest || 120);
      }
      T.arm(i, who, side, null);
    },
    // the people come to a window (opened unless it rains) with a warm room behind them
    come(i, open) {
      const m = data.m[i], w = data.at.windows[i];
      m.open = open || (data.wx.wet ? "closed" : data.wx.hot ? "wide" : "open");
      m.swept = 99;
      const two = [{ who: "gran", cx: 9, look: "front" }, { who: "boy", cx: 23, look: "front" }];
      m.people = w.id === "gran" ? two : [{ who: w.id, cx: SMALL(w.id) ? 8 : w.id === "woman" ? 11 : 16, look: "front" }];
      m.cat = w.id === "woman";
      T.paint(i);
      if (data.wx.hot && w.id === "gran") T.fan(i);
    },
    fan(i, flap) { T.arm(i, "gran", -1, [1, 13], { item: "fan", flap }); },
  };
  return T;
}
const openFor = (T, i) => (T.wx.wet ? "closed" : T.wx.hot ? "wide" : "open");
const all = (T) => T.data.at.windows.map((w, i) => i);
// A window's row set at once; the glow in its room follows.
const rowSet = (T, i, on, lit, ks) => {
  T.win(i).glass.forEach((s, k) => { if (!ks || ks.includes(k)) { s.on = on; s.lit = lit; s.lying = false; s.dx = 0; } T.slot(i, k); });
  T.paint(i);
};
// Everything as a scene finds it: nobody, the panes shut, the ledges as the day and the part of the day have them.
function clearStreet(T, state) {
  all(T).forEach((i) => {
    const m = T.win(i);
    Object.assign(m, { people: [], arms: [], box: null, bag: null, shelf: 0, clip: false, cat: false, open: "closed", swept: 99 });
    rowSet(T, i, state !== "bare", state === "lit");
    T.paint(i);
  });
  T.data.cat = null;
}
// Snow: a hand sweeps the ledge free.
async function sweep(T, i, who) {
  if (!T.wx.snow) return;
  const w = T.data.at.windows[i];
  await T.over(1500, (q) => { const x = Math.round(q * (w.ww - 1)); T.win(i).swept = x + 2; T.arm(i, who, 1, [x, 14], { item: "palm" }); });
  T.arm(i, who, 1, null);
  T.win(i).swept = 99;
  T.paint(i);
}
// Wind: one flame lies down; the grandmother's hand goes round it until it stands again.
async function shelter(T, i) {
  if (!T.wx.wind || i < 0 || T.wx.wet) return;
  T.set(i, 2, { lying: true });
  await T.wait(1400);
  T.arm(i, "gran", -1, [slotsOf(32)[2] - 1, 11], { item: "cup" });
  await T.wait(1800);
  T.set(i, 2, { lying: false });
  await T.wait(1600);
  T.arm(i, "gran", -1, null);
}
const catRow = (T) => (T.data.at.H - SILL[T.data.at.floors - 1]) * 2 - 17; // its paws on the upper ledge

// ---- the scenes
// Where the cat steps (px along the street): the glasses of the upper windows.
const catZones = (at) => at.windows.filter((w) => w.floor === at.floors - 1).map((w) => {
  const sl = slotsOf(w.ww), x = winLeft(at, w);
  return [(x + sl[0]) * 2, (x + sl[sl.length - 1] + 5) * 2];
}).sort((a, b) => a[0] - b[0]);
// Is any of the cat (its left edge at x) at a row of glasses?
const catOver = (zones, x) => zones.some(([a, b]) => x + 34 >= a && x + 8 <= b);
async function dark(run, ctx, T) {
  clearStreet(T, ledges(ctx));
  const at = T.data.at, glasses = ledges(ctx) !== "bare", y = catRow(T), to = at.w - 36;
  const zones = glasses ? catZones(at) : [];
  const put = (x, f) => { T.data.cat = { x, y, f }; catPlace(firstBox(T.data.d) && firstBox(T.data.d).el, T.data); };
  await T.wait(900);
  // at a walk on the free ledge; among the glasses slower: forepaw over, down, hind paw
  for (let x = 2, k = 0; x < to; k++) {
    const step = catOver(zones, x);
    put(x, step ? 2 + (k % 3) : k % 2);
    await T.wait(step ? 200 : 110);
    x += step ? 4 : 5;
  }
  put(to, 0);
  await T.wait(800);
}
async function glassesScene(run, ctx, T, walkers) {
  clearStreet(T, "bare");
  const g = 0, m = T.win(g), mb = T.has("bearded");
  T.come(g);
  // she comes in from the room behind with the box in both hands, and sets it on the ledge
  const carry = (cx, lift) => {
    m.box.x = cx; m.box.lift = lift;
    m.people.find((p) => p.who === "gran").cx = cx;
    T.arm(g, "gran", -1, [cx + 1, 15 - lift], {}); T.arm(g, "gran", 1, [cx + 12, 15 - lift], {});
  };
  m.clip = true;
  m.box = { x: -12, lift: 1, open: false, n: 4 };
  carry(-12, 1);
  await T.wait(800);
  await T.over(2600, (q) => carry(Math.round(-12 + 21 * q), 1));
  await T.wait(300);
  await T.over(600, (q) => carry(9, Math.round(1 - q)));
  m.clip = false;
  await T.wait(500);
  m.box.open = true;
  T.arm(g, "gran", -1, [13, 7], {});
  await T.wait(700);
  T.arm(g, "gran", -1, null);
  T.arm(g, "gran", 1, null);
  const man = walkers(); // the neighbour with the bag comes along below
  for (const [n, col] of [[0, GLASS[1]], [1, GLASS[2]]]) {
    T.arm(g, "gran", 1, [15, 11], {});
    await T.wait(450);
    m.box.n = 3 - n;
    T.arm(g, "gran", 1, [15, 6], { item: "glass", glass: col });
    await T.wait(500);
    T.arm(g, "boy", -1, [17, 8], {}); // both hands on it for a moment
    T.arm(g, "gran", 1, [15, 8], { item: "glass", glass: col });
    await T.wait(600);
    T.arm(g, "gran", 1, null);
    T.arm(g, "boy", -1, [17, 11], { item: "glass", glass: col });
    T.person(g, "boy", { look: "down" }); // he breathes on it, and it clouds
    await T.wait(300);
    for (let k = 0; k < 2; k++) {
      breathAt(run, T, g, "boy");
      await T.wait(700);
      if (!k) T.arm(g, "boy", -1, [17, 11], { item: "glass", glass: col, fog: true });
    }
    await T.wait(700);
    for (let k = 0; k < 8; k++) { // then the cloth rubs it clear
      if (k === 4) T.arm(g, "boy", -1, [17, 11], { item: "glass", glass: col });
      T.arm(g, "boy", 1, [19 + (k % 2) * 3, 10 + ((k >> 1) % 2) * 3], { item: "cloth" });
      await T.wait(220);
    }
    T.arm(g, "boy", 1, null);
    await T.wait(300);
    // and looks through it: the blue one at the street, the red one at her
    T.person(g, "boy", { look: n ? "left" : "front" });
    T.arm(g, "boy", -1, [n ? 19 : 21, 8], { item: "glass", glass: `${col}b0` });
    if (n) T.person(g, "gran", { look: "right" });
    await T.wait(2300);
    T.person(g, "boy", { look: "front" });
    T.arm(g, "boy", -1, [16, 12], { item: "glass", glass: col }); // back into the straw
    await T.wait(450);
    T.arm(g, "boy", -1, null);
    m.box.n = 4 - n;
    T.paint(g);
  }
  T.person(g, "gran", { look: "down" });
  T.person(g, "boy", { look: "down" });
  await man;
  // at home he empties the bag by hand: a candle into each glass, the glass onto the shelf
  if (mb >= 0) {
    T.come(mb);
    const his = T.win(mb);
    his.bag = 3;
    T.paint(mb);
    await T.wait(600);
    for (let k = 0; k < 3; k++) {
      const col = GLASS[(k + 1) % 4];
      T.arm(mb, "bearded", 1, [22, 13], { item: "glass", glass: `${col}b0` });
      T.arm(mb, "bearded", -1, [7, 10], {});
      await T.wait(350);
      his.bag = 2 - k;
      T.arm(mb, "bearded", -1, [9, 8], { item: "candle" });
      await T.wait(450);
      T.arm(mb, "bearded", -1, [19, 8], { item: "candle" });
      await T.wait(450);
      T.arm(mb, "bearded", -1, null);
      T.arm(mb, "bearded", 1, [22, 13], { item: "glass", glass: col });
      await T.wait(400);
      T.arm(mb, "bearded", 1, [24 + 3 * k, 11], { item: "glass", glass: col });
      await T.wait(450);
      his.shelf = k + 1;
      T.arm(mb, "bearded", 1, null);
      await T.wait(300);
    }
  }
  await T.wait(1500);
}
// A glass carried by hand from inside to its place on the ledge.
async function place(T, i, who, k, dx = 0) {
  const sl = slotsOf(T.data.at.windows[i].ww), x = sl[k] + 2 + dx, col = T.win(i).glass[k].col;
  const p = T.win(i).people.find((q) => q.who === who), side = p && p.cx > x ? -1 : 1;
  await T.over(550, (q) => T.arm(i, who, side, [Math.round((p ? p.cx + side * 4 : x) * (1 - q) + x * q), Math.round(10 + 5 * q * q)], { item: "glass", glass: col }));
  T.set(i, k, { on: true, dx });
  T.arm(i, who, side, null);
}
async function lineup(run, ctx, T) {
  clearStreet(T, "bare");
  const g = 0, s = T.has("student"), n = s >= 0 ? s : T.has("bearded"), who = T.data.at.windows[n].id;
  T.come(g);
  T.come(n);
  if (T.wx.snow) { T.win(g).swept = 0; T.paint(g); } // swept at one window only; the other ledges are free
  await sweep(T, g, "gran");
  const mine = async () => {
    for (const [k, by, dx] of [[0, "gran", 1], [3, "boy", -1], [1, "gran", -1], [4, "boy", 0], [2, "gran", 1]]) { await place(T, g, by, k, dx); await T.wait(200); }
    T.person(g, "gran", { look: "down" }); T.person(g, "boy", { look: "down" });
    for (const [k, by] of [[0, "gran"], [3, "boy"], [1, "gran"], [2, "gran"]]) { // nudged until they stand evenly
      const x = slotsOf(32)[k] + 2;
      T.arm(g, by, x < (by === "gran" ? 9 : 23) ? -1 : 1, [x + T.win(g).glass[k].dx, 13], {});
      await T.wait(350);
      T.set(g, k, { dx: 0 });
      T.arm(g, by, x < (by === "gran" ? 9 : 23) ? -1 : 1, [x, 13], {});
      await T.wait(350);
      T.arm(g, by, -1, null); T.arm(g, by, 1, null);
    }
    T.person(g, "gran", { look: "front" }); T.person(g, "boy", { look: "front" });
  };
  const theirs = async () => {
    await T.wait(900);
    for (const k of [0, 1, 2, 3]) { await place(T, n, who, k); await T.wait(700); }
    // a look across, a count, and one more fetched
    T.person(n, who, { look: "left" });
    await T.wait(1200);
    for (let c = 0; c < 4; c++) { T.arm(n, who, 1, [23, c % 2 ? 6 : 8], {}); await T.wait(450); }
    T.arm(n, who, 1, null);
    T.person(n, who, { look: "down" });
    await T.wait(1000);
    await place(T, n, who, 4);
    T.person(n, who, { look: "front" });
  };
  await Promise.all([mine(), theirs()]);
  await T.wait(2500);
}
async function first(run, ctx, T) {
  const wx = T.wx, g = 0;
  clearStreet(T, "unlit");
  const m = T.win(g), mb = T.has("bearded"), st = T.has("student");
  if (wx.cleared) rowSet(T, g, false, false);
  T.come(g, wx.cleared ? "half" : undefined);
  if (wx.snow) { m.swept = 0; T.paint(g); }
  T.person(g, "gran", { look: "up" }); T.person(g, "boy", { look: "up" });
  if (wx.cleared) { // a palm out of the window each: dry
    await T.wait(700);
    T.arm(g, "gran", -1, [1, 7], { item: "palm" }); T.arm(g, "boy", 1, [31, 9], { item: "palm" });
    await T.wait(3200);
    T.arm(g, "gran", -1, null); T.arm(g, "boy", 1, null);
    m.open = "wide"; T.person(g, "gran", { look: "front" }); T.person(g, "boy", { look: "front" });
    for (const [k, by] of [[0, "gran"], [1, "gran"], [2, "gran"], [3, "boy"], [4, "boy"]]) await place(T, g, by, k);
  } else await T.wait(3500);
  if (wx.hot) T.arm(g, "gran", -1, null);
  await sweep(T, g, "gran");
  T.person(g, "gran", { look: "right" }); T.person(g, "boy", { look: "left" });
  const sl = slotsOf(32);
  // she strikes a long match and lights the first
  T.arm(g, "gran", -1, [4, 13], { tip: [0, 9], out: true });
  await T.wait(500);
  T.arm(g, "gran", -1, [7, 13], { tip: [2, 9] });
  await T.wait(800);
  await T.over(800, (q) => T.arm(g, "gran", -1, [7 + Math.round((sl[0] + 7 - 7) * q), 13 - Math.round(q)], { tip: [2 + Math.round(sl[0] * q), 9 + Math.round(2 * q)] }));
  T.light(g, 0);
  await T.wait(500);
  // the match away from the first flame, so that it stands alone
  await T.over(700, (q) => T.arm(g, "gran", -1, [sl[0] + 7 + Math.round((18 - sl[0] - 7) * q), 12], { tip: [sl[0] + 2 + Math.round((14 - sl[0] - 2) * q), 11 - Math.round(q)] }));
  await T.wait(1500);
  // the same match into the boy's hand, hers round it, and he lights the second
  const x = sl[1] + 2;
  T.arm(g, "gran", -1, null);
  const his = [25, 14];
  T.arm(g, "boy", -1, [20, 12], { tip: [14, 10], from: his });
  await T.wait(500);
  T.arm(g, "gran", 1, [20, 12], { item: "wrap" });
  await T.wait(900);
  await T.over(1400, (q) => {
    const h = 20 - Math.round(q);
    T.arm(g, "boy", -1, [h, 12], { tip: [14 + Math.round((x - 14) * q), 10 + Math.round(q)], from: his });
    T.arm(g, "gran", 1, [h, 12], { item: "wrap" });
  });
  T.light(g, 1);
  await T.wait(2500);
  T.arm(g, "gran", 1, null); T.arm(g, "boy", -1, null);
  await T.lights(g, "gran", [2, 3], 500);
  await T.wait(600);
  // the last of the row he lights alone, very slowly
  const lx = sl[4] + 2;
  T.arm(g, "boy", 1, [lx - 3, 13], { tip: [lx + 1, 7] });
  await T.wait(800);
  await T.over(3200, (q) => T.arm(g, "boy", 1, [lx - 3 - Math.round(2 * q), 13 - Math.round(q)], { tip: [lx + Math.round(1 - q), 7 + Math.round(4 * q)] }));
  T.light(g, 4);
  await T.wait(2000);
  T.arm(g, "boy", 1, null);
  if (wx.hot) T.fan(g);
  T.person(g, "gran", { look: "front" }); T.person(g, "boy", { look: "front" });
  await T.wait(800);
  // across, the neighbour with the beard sees it and lights his first; then the student
  if (mb >= 0) {
    T.come(mb);
    T.person(mb, "bearded", { look: "left" });
    await T.wait(1500);
    T.person(mb, "bearded", { look: "front" });
    await T.lights(mb, "bearded", [0], 800);
  }
  if (st >= 0) {
    await T.wait(700);
    T.come(st);
    T.person(st, "student", { look: "left" });
    await T.wait(900);
    await T.lights(st, "student", [0], 800);
  }
  await shelter(T, g);
  await T.wait(2500);
}
// The neighbours nod to each other: the head well down and up again, twice.
async function nods(T, list) {
  for (let k = 0; k < 2; k++) {
    for (const [i, who] of list) T.person(i, who, { look: "down" });
    await T.wait(550);
    for (const [i, who] of list) T.person(i, who, { look: who === "bearded" ? "left" : "front" });
    await T.wait(550);
  }
}
async function street(run, ctx, T, seen) {
  const wx = T.wx, g = 0, dusk = ctx.phase === "dusk", at = T.data.at;
  const order = ["student", "woman", "left", "bearded", "right"].map((id) => T.has(id)).filter((i) => i >= 0);
  const whole = dusk && !seen, later = dusk && seen;
  clearStreet(T, "lit");
  T.come(g);
  if (whole) order.forEach((i) => { rowSet(T, i, true, false); if (["bearded", "student"].includes(at.windows[i].id)) rowSet(T, i, true, true, [0]); });
  const last = order[order.length - 1];
  if (later) rowSet(T, last, true, false);
  if (!whole) order.forEach((i) => { if (!(later && i === last)) T.come(i); });
  const gale = shelter(T, g).catch((e) => { if (e !== STOP) throw e; });
  await T.wait(1800);
  if (whole) {
    for (const i of order) {
      const w = at.windows[i], who = w.id;
      T.come(i);
      if (w.id === "woman") T.person(i, "woman", { look: "right" });
      await T.wait(700);
      await T.lights(i, who, slotsOf(w.ww).map((x, k) => k).filter((k) => !T.win(i).glass[k].lit), 280);
      T.person(i, w.id, { look: "front" });
      await T.wait(600);
    }
  } else if (later) {
    const w = at.windows[last];
    T.come(last);
    await T.wait(1200);
    await T.lights(last, w.id, slotsOf(w.ww).map((x, k) => k), 420);
  }
  await gale;
  // at their windows: a glass changed for a fresh one, a nod across
  const b = T.has("bearded");
  if (!whole && b >= 0) {
    await T.wait(1000);
    T.light(b, 2, false);
    await T.wait(2200);
    T.set(b, 2, { on: false });
    T.arm(b, "bearded", -1, [16, 14], { item: "glass", glass: T.win(b).glass[2].col });
    await T.wait(600);
    T.arm(b, "bearded", -1, [11, 15], { item: "glass", glass: T.win(b).glass[2].col });
    await T.wait(600);
    T.arm(b, "bearded", -1, null);
    await T.wait(500);
    T.set(b, 2, { col: GLASS[0] });
    await place(T, b, "bearded", 2);
    await T.lights(b, "bearded", [2], 600);
  }
  const nodders = order.filter((i) => !SMALL(at.windows[i].id)).map((i) => [i, at.windows[i].id]);
  for (const [i, who] of nodders) T.person(i, who, { look: who === "bearded" ? "left" : who === "woman" ? "front" : "right" });
  await T.wait(700);
  await nods(T, nodders.filter(([, who]) => who !== "woman"));
  await T.wait(whole ? 2500 : 3500);
}

// Hot: the paper fan goes to and fro while her hands are free.
async function fanning(run, T, live) {
  if (!T.wx.hot) return;
  for (let k = 0; live.on && !T.data.d.dead; k++) {
    if (T.win(0).arms.some((a) => a.item === "fan")) T.fan(0, k % 2 === 0);
    if (!(await run.sleep(450))) return;
  }
}

// ---- the walkers
const sheetFor = (who, wx, lit) => sprites()[`${who}-${variantOf(wx)}${lit === false ? "-unlit" : ""}`];
// One breath: a soft white puff with a blue-grey edge.
function puffEl(parent, x, y, run, dir = 1) {
  const el = document.createElement("div");
  el.dataset.breath = "";
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:10px;height:6px;box-sizing:border-box;border:1px solid #7f93ae;border-radius:50%;background:#eef4fc;pointer-events:none;opacity:0`;
  parent.appendChild(el);
  run.fx(el, [{ opacity: 0, transform: "translate(0px,0px)" }, { opacity: 1, transform: `translate(${3 * dir}px,-1px)`, offset: 0.3 }, { opacity: 0, transform: `translate(${9 * dir}px,-4px)` }], { duration: 1100 });
  run.later(1100, () => el.remove());
}
// Where a breath starts (px in the window) and which way it drifts: on the
// side the face is turned to; a front face puffs outward.
const puffAt = (p) => {
  const [x, y] = mouthOf(p), child = p.who === "boy";
  const turned = p.look === "left" ? -1 : p.look === "right" ? 1 : p.look === "down" ? (child ? -1 : 1) : 0;
  const dir = turned || (p.who === "gran" ? -1 : 1);
  return { x: x * 2 + (dir > 0 ? (turned ? 2 : -2) : turned ? -12 : -8), y: y * 2 - 2, dir };
};
// A puff at the mouth of who stands at window i; nobody there, no puff. The
// boy's breath for his glass is seen in any weather.
function breathAt(run, T, i, who) {
  const b = firstBox(T.data.d), w = winEl(b && b.el, T.data, i), p = T.win(i).people.find((q) => q.who === who);
  if (!w || !p) return;
  const q = puffAt(p);
  puffEl(w, q.x, q.y, run, q.dir);
}
// Freezing: every mouth at an open window puffs, as long as the sequence runs.
async function breathing(run, T, live) {
  if (!T.wx.freezing) return;
  // (after a first wait: the scene has set its windows by then)
  while ((await run.sleep(1500)) && live.on && !T.data.d.dead) {
    all(T).forEach((i) => T.win(i).people.forEach((p) => { if (T.win(i).open !== "closed") breathAt(run, T, i, p.who); }));
  }
}
const breathFollow = (run, a, look) => {
  if (!look.freezing) return;
  let was = 0;
  follow(run, a.el, (at) => {
    const now = performance.now();
    if (!at || now - was < 1400 || !shown(a.el) || !a.el.fl) return;
    was = now;
    if (!a.turning) puffEl(a.el.fl, 27, a.el.dataset.sfActor === "grandson" ? 17 : 9, run, 1);
  }, 150);
};
const actorOf = (run, C, ctx, wx, who, name, speed, lit, sheetArt) => {
  const a = C.actor(sheetArt || sheetFor(who, wx, lit), name, { speed, cycle: 640, dress: (el) => LOOKS.dress(run, el, LOOKS.of(ctx), { umbrella: null, sweat: false }) });
  a.el.style.opacity = "0";
  breathFollow(run, a, wx);
  return a;
};
const fadeTo = (C, a, to, ms = 700) => C.move(a.el, [{ opacity: +a.el.style.opacity || 0 }, { opacity: to }], ms);
// The street's leg on its card, or null.
const streetLeg = (run, d) => { const c = DECOR.forPass(run.owner).find((k) => k.el === d.data.el); return c ? { c, x0: c.l + 16, x1: c.r - 16, y: c.top - (c.cap ? 2 : 0) } : null; };
// The neighbour with the beard comes along below, holds up a candle, and carries the bag in at his door.
function bagWalk(run, ctx, T) {
  return async () => {
    const d = T.data.d, leg = streetLeg(run, d), at = T.data.at, b = T.has("bearded");
    if (!leg || b < 0) return;
    const box = firstBox(d), left = box ? box.x + Math.round((box.w - at.w) / 2) : leg.x0;
    const under = left + at.fw * 2 - 8, door = left + (at.windows[b].front * at.fw + at.fw / 2) * 2, speed = Math.max(34, Math.abs(leg.x1 - under) / 4.5);
    await castPass(run, { legs: [leg], speed }, async (C) => {
      const a = actorOf(run, C, ctx, T.wx, "bearded", "neighbour-bag", speed);
      await $(C.wait(1500));
      C.place(a, leg.x1, leg.y, -1);
      C.pose(a, 4, -1);
      await $(fadeTo(C, a, 1));
      await $(C.walk(a, leg, under));
      C.pose(a, 7, -1);
      T.person(0, "gran", { look: "down" });
      T.person(0, "boy", { look: "down" });
      await $(C.wait(2800));
      await $(C.walk(a, leg, door));
      C.pose(a, 6, 1);
      await $(C.wait(400));
      await $(fadeTo(C, a, 0, 700));
    });
  };
}
// The strollers: in at one end of the card one after the other, heads back, along the fronts and out at the other.
async function strollers(run, ctx, T, live) {
  const d = T.data.d, leg = streetLeg(run, d), at = T.data.at;
  if (!leg) return;
  const c = leg.c, two = at.n === 2, speed = Math.max(24, c.width / 14), gapMs = (40 / speed) * 1000;
  const box = firstBox(d), left = box ? box.x + Math.round((box.w - at.w) / 2) : leg.x0;
  const gx = Math.max(leg.x0 + 8, left + at.fw), x = (v) => Math.min(leg.x1, v);
  const kinds = two ? ["mother", "father"] : ["old", "mother", "father"];
  await castPass(run, { legs: [leg], speed }, async (C) => {
    const M = kinds.map((k) => actorOf(run, C, ctx, T.wx, k, `stroller-${k}`, speed, true, sprites()[`${k}-${variantOf(T.wx)}-warm`]));
    const go = async (a, i) => {
      await $(C.wait(i * gapMs));
      C.place(a, leg.x1, leg.y, -1);
      C.pose(a, 4, -1);
      await $(fadeTo(C, a, 1));
      const k = kinds[i];
      if (k === "old") {
        await $(C.walk(a, leg, gx));
        // he takes off his hat to the grandmother's window; the boy waves
        C.pose(a, 7, -1);
        T.person(0, "boy", { look: "down" });
        await $(C.wait(500));
        C.pose(a, 8, -1);
        for (let n = 0; n < 6; n++) { T.arm(0, "boy", 1, [n % 2 ? 29 : 27, n % 2 ? 7 : 5], {}); await $(C.wait(380)); }
        T.arm(0, "boy", 1, null);
        C.pose(a, 7, -1);
        await $(C.wait(400));
      } else {
        const stop = x(Math.max(gx + (two ? 0 : 40), leg.x0 + c.width * 0.42) + (k === "father" ? 42 : 0));
        await $(C.walk(a, leg, stop));
        if (k === "father") { // the baby stretches both hands to the lights
          for (let n = 0; n < 5; n++) { C.pose(a, n % 2 ? 8 : 7, -1); await $(C.wait(420)); }
        } else await $(C.wait(2100));
        // once round on the spot, to see it all
        a.turning = true; // no breath while he turns: it would hang behind the head
        a.el.querySelectorAll("[data-breath]").forEach((e) => e.remove());
        for (const [f, dir] of [[5, 1], [4, 1], [6, 1], [4, -1]]) { C.pose(a, f, dir); await $(C.wait(520)); }
        a.turning = false;
      }
      await $(C.walk(a, leg, leg.x0));
      await $(fadeTo(C, a, 0));
    };
    await Promise.all(M.map((a, i) => safe(() => go(a, i))));
  });
}
async function stroll(run, ctx, T) {
  clearStreet(T, "lit");
  all(T).forEach((i) => T.come(i));
  T.person(0, "gran", { look: "down" }); T.person(0, "boy", { look: "down" });
  const live = { on: true };
  await Promise.all([strollers(run, ctx, T, live), shelter(T, 0)]);
  await T.wait(1500);
}
// No card wide and high enough: the two of them walk along the bottom of the screen, each with one glass in both hands.
async function walkHome(run, ctx, wx) {
  const lit = ledges(ctx) === "lit", y = innerHeight - 2, speed = Math.max(28, innerWidth / 18);
  return castPass(run, { legs: null, speed }, async (C) => {
    const a = actorOf(run, C, ctx, wx, "gran", "grandmother", speed, lit), b = actorOf(run, C, ctx, wx, "boy", "grandson", speed, lit);
    const go = async (who, from, to) => {
      C.place(who, from, y, 1);
      C.pose(who, 4, 1);
      await $(fadeTo(C, who, 1));
      await $(C.walk(who, null, to));
      await $(fadeTo(C, who, 0));
    };
    await Promise.all([safe(() => go(a, 70, innerWidth - 24)), safe(() => go(b, 26, innerWidth - 68))]);
  });
}

async function lumignons(run, ctx) {
  const D = diaryOf(run, "fdlDate", { n: 0 }), p = plan(ctx, D.st);
  if (!p.scene) return run.sleep(2000);
  if (!(await run.settle(800))) return;
  const wx = weatherOf(ctx), d = streetFor(run, wx);
  if (!d) return walkHome(run, ctx, wx);
  if (!(await run.sleep(250)) || d.dead) return false;
  d.data.d = d;
  d.data.wx = wx;
  // which of the two plays: the opener first, then the two in turn
  let scene = p.scene;
  if (p.opener === "first") scene = "first";
  else if (p.opener) scene = D.n++ % 2 ? p.scene : p.opener;
  d.data.scene = scene;
  DECOR.redraw(d);
  const T = stageHands(run, d), live = { on: true };
  const air = breathing(run, T, live);
  air.catch(() => {});
  fanning(run, T, live).catch(() => {});
  try {
    if (scene === "dark") await dark(run, ctx, T);
    else if (scene === "glasses") await glassesScene(run, ctx, T, bagWalk(run, ctx, T));
    else if (scene === "lineup") await lineup(run, ctx, T);
    else if (scene === "first") { diaryMark(D, "first"); await first(run, ctx, T); }
    else if (scene === "street") { const seen = !!D.st.street; if (ctx.phase === "dusk") diaryMark(D, "street"); await street(run, ctx, T, seen); }
    else await stroll(run, ctx, T);
  } catch (e) {
    if (e !== STOP) throw e;
    return false;
  } finally {
    live.on = false;
  }
  return true;
}

defineSeason({
  id: "fete-des-lumieres-fr",
  name: "Le 8 décembre",
  since: "0.3.4",
  version: 2,
  aka: ["Fête des Lumières", "Les Illuminations", "lumignons"],
  cultures: ["france"],
  date: DATE.fixed(12, 8),
  region: ["Auvergne-Rhône-Alpes"],
  parts: { lead: { days: 1 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  play: lumignons,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    decor: { name: "the street of lit windows", id: "fdl-street", min: 1 },
  },
  internals: { ART, CAT, mouthOf, catZones, catOver, puffAt, SCENES, FOLK, VARS, FWS, plan, weatherOf, variantOf, ledges, stageOn, slotsOf, walker },
});
} // end of the show's own code
}
