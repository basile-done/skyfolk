// Skyfolk 0.3.4, show file "maias-pt": built from src/seasons/maias-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "maias-pt";
export const helpers = ["doors","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, NAMES, PAL, WILD, breath, byTop, cast, castPass, defineSeason, evening, eyesOf, firstBox, follow, frameHtml, glowHtml, grid, groupPass, keepChoice, lazyArt, legDir, legOnCard, onActor, onLeg, out, ownCard, pen, platforms, puff, px, rise, route, routeVia, safe, setFrame, shadesAt, shadesOn, shown, snowTop, stretchLeg, sway, throughDoor, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// maias-pt: As Maias, yellow broom on every door (Portugal, 1 May; eve 30 April: a girl and a boy cut flowering broom, carry it home and tie a sprig to door after door, she hangs a crown of paper flowers over her door and he hops for it; the day: every door in bloom, a donkey with a cowbell at the late sleeper's door at dawn, the boy in a cone of broom walking the doors with the girl singing behind, chestnuts on the step, the flowers left where they hang)
//
// Doors stand on the cards (the card is the house). On the eve the broom is
// cut, carried home and tied to one latch after another; on the day every
// door is in bloom from first light, and nothing is taken down.

// ---- art
const MA_PAL = {
  ...PAL, Y: "#f2c40f", J: "#ffe566", G: "#3f7a3a", q: "#6f8f4a", P: "#e86aa0", p: "#f7b6cf", T: "#2b8a8a", t: "#1f6666",
  x: "#b9b3a6", X: "#8d877b", m: "#9c9589", M: "#6e675d", z: "#e9e2d2", B: "#d9a441", c: "#6b3d24", C: "#9a5a34", K: "#c98b4a",
};
// The children: N hair, A its shade, W top, V its shade, L skirt or trousers, F boots.
const GIRL_PAL = { ...MA_PAL, N: PAL.k, A: PAL.a, W: PAL.n, V: PAL.w, L: PAL.u, F: PAL.b };
const BOY_PAL = { ...MA_PAL, N: PAL.b, A: PAL.a, W: PAL.r, V: PAL.d, L: MA_PAL.X, F: PAL.k };
const hash = (x, y) => (x * 7 + y * 13 + ((x * y) % 5)) % 6;
// White on the top pixel of every column (snow on a sprig, a crown, a bush).
const snowed = (rows) => {
  const g = rows.map((r) => [...r]);
  for (let x = 0; x < g[0].length; x++) { const y = g.findIndex((r) => r[x] !== "." && r[x] !== "l"); if (y >= 0) g[y][x] = "n"; }
  return g.map((r) => r.join(""));
};

// A child of about twelve, 12 × 18, facing right. o: girl, legs, arm, dy, lean, tip, yawn.
function kid(o = {}) {
  const g = grid(12, 18), [P, H] = pen(g), dy = o.dy || 0, lx = o.lean || 0, girl = o.girl;
  H(4 + lx, 8 + lx, dy, "N"); H(3 + lx, 9 + lx, 1 + dy, "N"); P(3 + lx, 2 + dy, "N");
  for (let y = 2; y <= 5; y++) H(4 + lx, 9 + lx, y + dy, "s");
  P(6 + lx, 3 + dy, "k"); P(8 + lx, 3 + dy, "k");
  if (o.yawn) P(8 + lx, 5 + dy, "k");
  if (girl) for (let y = 2; y <= 7; y++) P(2 + lx, y + dy, y % 2 ? "A" : "N");
  H(5 + lx, 7 + lx, 6 + dy, "s");
  for (let y = 7; y <= 11; y++) { H(3, 8, y + dy, "W"); P(3, y + dy, "V"); }
  const leg = girl ? "s" : "L", top = girl ? 14 : 12;
  if (girl) { H(3, 8, 12 + dy, "L"); H(2, 9, 13 + dy, "L"); }
  if (o.legs === "sit") { H(3, 9, 15, "L"); H(3, 9, 16, "L"); P(10, 14, "L"); P(10, 15, leg); P(10, 16, leg); H(10, 11, 17, "F"); }
  else if (o.legs === "tuck") { H(4, 8, top, leg); H(4, 5, top + 1, leg); H(7, 8, top + 1, leg); H(4, 6, top + 2, "F"); H(7, 9, top + 2, "F"); }
  else {
    const [a, b] = o.legs || [0, 0], y0 = top + dy;
    for (let y = y0; y <= 16; y++) { const t = (y - y0) / Math.max(1, 16 - y0); H(4 + Math.round(a * t), 5 + Math.round(a * t), y, leg); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, leg); }
    if (o.tip) { P(5 + a, 17, "F"); P(8 + b, 17, "F"); } else { H(4 + a, 6 + a, 17, "F"); H(7 + b, 9 + b, 17, "F"); }
  }
  const d = dy;
  switch (o.arm) {
    case "up": P(9, 7 + d, "W"); for (let y = (o.tip ? 1 : 3); y <= 6; y++) P(10, y + d, y < (o.tip ? 3 : 5) ? "s" : "W"); break;
    case "both": for (let y = 3; y <= 7; y++) { const c = y < 5 ? "s" : "W"; P(10, y + d, c); P(1, y + d, c); } break;
    case "hips": P(9, 8 + d, "W"); P(10, 9 + d, "W"); P(9, 10 + d, "s"); P(2, 8 + d, "W"); P(1, 9 + d, "W"); P(2, 10 + d, "s"); break;
    case "carry": H(9, 10, 9 + d, "W"); P(11, 9 + d, "s"); break;
    case "out": H(9, 10, 7, "W"); P(11, 7, "s"); H(1, 2, 7, "W"); P(0, 7, "s"); break;
    case "front": H(9, 10, 8 + d, "W"); P(11, 8 + d, "s"); break;
    case "knees": H(9, 9, 11 + d, "W"); P(9, 12 + d, "s"); break;
    case "low": for (let y = 8; y <= 12; y++) P(9 + (y > 10 ? 1 : 0), y + d, "W"); P(10, 13 + d, "s"); break;
    default: for (let y = 7; y <= 9; y++) P(9, y + d, "W"); P(9, 10 + d, "s");
  }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const GIRL = [...W4.map((legs) => kid({ girl: 1, legs })), kid({ girl: 1, legs: "tuck" }), kid({ girl: 1, legs: [-2, 2], arm: "out" }),
  kid({ girl: 1, arm: "up" }), kid({ girl: 1, arm: "hips" }), kid({ girl: 1, legs: [-1, 1], arm: "carry" }), kid({ girl: 1, legs: [1, -1], arm: "carry" }),
  kid({ girl: 1, dy: 3, legs: "sit", arm: "knees" }), kid({ girl: 1, dy: 2, lean: 1, arm: "low" }), kid({ girl: 1, arm: "front" })];
const BOY = [...W4.map((legs) => kid({ legs })), kid({ legs: "tuck" }), kid({ legs: [-2, 2], arm: "out" }),
  kid({ arm: "up", tip: 1 }), kid({ arm: "both", yawn: 1 }), kid({ legs: [-1, 1], arm: "carry" }), kid({ legs: [1, -1], arm: "carry" }),
  kid({ dy: 3, legs: "sit", arm: "knees" }), kid({ dy: 2, lean: 1, arm: "low" }), kid({ dy: 2, legs: [-1, 1] }), kid({ dy: 2, legs: [1, -1] })];
const GF = { stand: 1, reach: 6, hips: 7, carry: 8, sit: 10, stoop: 11, point: 12 };
const BF = { stand: 1, reach: 6, yawn: 7, carry: 8, sit: 10, stoop: 11, tip: 12 };

// Broom on a cone: stems and flowers by a fixed pattern (about half flowers).
const bloomPx = (x, y, c) => {
  const u = ((x + 0.5 - c) / (y + 3)) * 5, h = hash(x, y);
  return Math.abs(u - Math.round(u)) < 0.18 || h === 0 ? "G" : h < 4 ? "Y" : "J";
};
function cone(w, h, o = {}) {
  const g = grid(w, h + (o.legs ? 4 : 0)), [P, H] = pen(g), c = w / 2;
  const off = (y) => (o.bow && y < h / 3 ? 2 : 0) + Math.round(((o.lean || 0) * (h - 1 - y)) / (h - 1));
  for (let y = 0; y < h; y++) {
    const hw = 1 + Math.round((y * (c - 1)) / (h - 1));
    for (let x = Math.ceil(c - hw); x < c + hw; x++) P(x + off(y), y, bloomPx(x, y, c));
  }
  if (!o.legs) return out(g);
  for (let y = 4; y <= 6; y++) H(5 + off(y), 8 + off(y), y, "s");
  P(6 + off(5), 5, "k"); P(8 + off(5), 5, "k");
  if (o.legs === "tuck") { H(4, 9, h, "X"); H(4, 5, h + 1, "k"); H(8, 9, h + 1, "k"); return out(g); }
  const [a, b] = o.legs;
  for (let y = h; y < h + 3; y++) { const t = (y - h) / 2; P(5 + Math.round(a * t), y, "X"); P(8 + Math.round(b * t), y, "X"); }
  H(4 + a, 5 + a, h + 3, "k"); H(8 + b, 9 + b, h + 3, "k");
  return out(g);
}
const MAIO = [cone(14, 16, { legs: [-1, 1], lean: -1 }), cone(14, 16, { legs: [0, 0] }), cone(14, 16, { legs: [1, -1], lean: 1 }), cone(14, 16, { legs: [0, 0] }),
  cone(14, 16, { legs: "tuck" }), cone(14, 16, { legs: [-2, 2] }), cone(14, 16, { legs: [0, 0] }), cone(14, 16, { legs: [0, 0], bow: 1 })];
const SUIT = cone(10, 16, { lean: 2 });

// The donkey, 20 × 15, facing right: grey, pale muzzle and belly, a cowbell.
function donkey(o = {}) {
  const g = grid(20, 15), [P, H] = pen(g), hd = o.head || 0, [a, b] = o.legs || [0, 0];
  for (let y = 5; y <= 10; y++) H(y === 5 || y === 10 ? 4 : 3, y === 5 || y === 10 ? 13 : 14, y, y === 10 ? "M" : "m");
  H(5, 11, 9, "z");
  P(2, 5, "m"); P(1, 6, "m"); P(1, 7, "m"); P(1, 8, "M"); H(0, 1, 9, "M");
  const legY = o.legs === "tuck" ? [11, 12] : [11, 14];
  for (const [x, c, k] of [[4, "m", a], [6, "M", b], [11, "M", a], [13, "m", b]]) for (let y = legY[0]; y <= legY[1]; y++) {
    const t = (y - 11) / 3, dx = o.legs === "tuck" ? (y - 11) * -1 : Math.round(k * t);
    P(x + dx, y, y === 14 ? "a" : c);
  }
  // neck and head (hd: -1 up, 0, 2 down)
  for (let y = 4 + Math.max(0, hd); y <= 8; y++) H(12, 14, y, "m");
  const y0 = 3 + hd;
  H(13, 14, y0 + 1, "M"); P(14, y0, "M");
  H(15, 17, y0, "m"); H(15, 17, y0 + 1, "m"); P(16, y0 + 1, "k"); P(17, y0 + 1, "z");
  H(15, 19, y0 + 2, "m"); H(17, 19, y0 + 2, "z"); H(15, 19, y0 + 3, "m"); H(17, 19, y0 + 3, "z"); P(19, y0 + 2, "M");
  H(16, 19, y0 + 4, "z");
  if (o.mouth) { P(19, y0 + 4, "."); P(18, y0 + 4, "k"); }
  if (o.back) { P(14, y0 - 1, "m"); P(13, y0 - 2, "m"); P(12, y0 - 3, "M"); P(15, y0 - 1, "M"); }
  else for (let y = y0 - 3; y < y0; y++) { P(15, y, "m"); P(16, y, "M"); }
  // strap and bell (3 × 4)
  const bx = o.swing ? 16 : 15, by = o.swing ? 8 : 9;
  P(13, 8, "a"); P(14, 8, "a");
  for (let y = by; y < by + 4; y++) H(bx, bx + 2, y, "B");
  return out(g);
}
const DONKEY_F = [donkey({ legs: [-1, 1] }), donkey({}), donkey({ legs: [1, -1] }), donkey({}), donkey({ legs: "tuck" }), donkey({ legs: [-2, 2] }),
  donkey({}), donkey({ head: -1, mouth: 1, back: 1 }), donkey({ head: 2 }), donkey({ swing: 1 })];
const DF = { stand: 6, bray: 7, graze: 8, ring: 9 };

// Props.
const ARMFUL = [
  [".Y.J..Y.J.", "YJYYJ.YJYY", "GGGGGGGGGG", "GGGGGGGGGG", "YJ.YJYY.JY", ".Y..J...Y.", ".........."],
  ["..........", "..YJ..JY..", "GGGGGGGGG.", ".GGGGGGGGG", "..JY.YJ...", "..........", ".........."],
  ["..........", "...Y...J..", "GGGGGGGGG.", "....JY.Y..", "..........", "..........", ".........."],
];
const B_BASE = ["KKKKKKKK", "aKaKaKaK", ".KaKaKa."];
const BASKET = [["........", "........", "........", ...B_BASE], ["........", "........", "..cC.c..", ...B_BASE], ["........", "..cCc...", ".cCcCcC.", ...B_BASE]];
const GIFT = [[".c.", "cCc", "cc."], [".B.", "BwB", ".B."]];
const NOTE = [["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kk..."], [".kkkk", ".k..k", ".k..k", ".k..k", "kk.kk", "kk.kk"]];
const TING = ["B.B.B", "B.B.B", ".BBB.", ".....", "....."];
const ZED = ["nnn", ".n.", "nnn"];

// A village door, 14 × 20: granite frame, a plank leaf, the latch at mid-height.
const DOOR_C = [["T", "t"], ["d", "r"], ["u", "v"]];
function door(col, s) {
  const [b, l] = DOOR_C[col], g = grid(14, 20);
  for (let y = 0; y < 20; y++) for (let x = 0; x < 14; x++) {
    px(g, x, y, y < 2 ? "x" : y === 2 ? "X" : x < 2 ? "x" : x > 11 ? "X" : s === 2 ? (y === 19 ? "w" : "k") : s === 1 && x >= 10 ? "k" : x === 5 || x === 8 ? l : b);
  }
  if (!s) { px(g, 10, 10, "k"); px(g, 11, 10, "k"); }
  return out(g);
}
const DOOR = [0, 1, 2].flatMap((c) => [0, 1, 2].map((s) => door(c, s)));
// The sprig hangs from its knot on the latch: three thin sprays drooping
// down the door's face, yellow clusters on them.
const SPRIG0 = [".....l.", "....GGG", "...G.GG", ".YG..GY", "JYG.G.J", "YG.JGY.", "JY.YGJ.", "...YJY.", "....Y..", "......."];
const SPRIG = [SPRIG0,
  [".....l.", ".....q.", "....Yq.", ".....qY", "....Yq.", ".....qY", "....Yq.", ".....q.", ".....Y.", ".....v."],
  snowed(SPRIG0),
  [".....l.", "....GGJ", "...JGGY", "...YGJG", "....YGJ", "....JYG", ".....YJ", "......Y", ".......", "......."]];
// The paper crown, 9 × 9: a ring of flowers one pixel thick, so its middle
// stays clear inside the outline, and two ribbons.
const RING = [[2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 1], [7, 2], [7, 3], [7, 4], [6, 5], [5, 5], [4, 5], [3, 5], [2, 5], [1, 4], [1, 3], [1, 2], [1, 1]];
function crown(f) {
  const g = grid(9, 9), cols = ["P", "n", "p"];
  RING.forEach(([x, y], i) => { if (f !== 4 || x <= 4) px(g, x, f === 2 && y >= 4 ? y + 1 : y, f === 2 ? "p" : cols[i % 3]); });
  if (f !== 2 && f !== 4) { px(g, 4, 0, "Y"); px(g, 1, 3, "Y"); }
  if (f !== 4) for (let i = 0; i < 3; i++) { const k = f === 1 ? i + 1 : 0; px(g, 3 + k, 6 + i, f === 2 ? "p" : "P"); px(g, 5 + k, 6 + i, f === 2 ? "p" : "n"); }
  return f === 3 ? snowed(out(g)) : out(g);
}
const CROWN = [0, 1, 2, 3, 4].map(crown);
const BOWL_B = ["aKKKKKKa", ".KKKKKK.", "..KKKK.."];
const BOWL = [["..cCc...", ".cCcCcC.", ...BOWL_B], ["........", "..cC.c..", ...BOWL_B], ["........", "........", ...BOWL_B]];
// Cut broom lying on the card: stems one way, the flowering heads at the other end.
function bundle(h) {
  const g = grid(14, 8);
  for (let y = 8 - h; y < 8; y++) {
    const top = y === 8 - h, s = 1 + ((y * 5) % 3) + (top ? 2 : 0), e = 8 + (y % 2);
    for (let x = s; x <= e; x++) px(g, x, y, "G");
    for (let x = e + 1; x <= e + 3 + (top ? 0 : 1) && x < 14; x++) px(g, x, y, hash(x, y) % 3 ? "Y" : "J");
  }
  return out(g);
}
const BUNDLE = [bundle(8), bundle(6), bundle(4), ["..............", "..............", "..............", "..............", "..........YJ..", "..GGGGGGGGJYJ.", "..........JY..", ".............."]];
// A broom shrub, 18 × 16: a rounded mass, widest low, on a short foot; the
// flowers on the upper part, green switches showing through.
function bush(f) {
  const g = grid(18, 16), wet = f === 2;
  for (let y = 1; y <= 13; y++) for (let x = 0; x < 18; x++) {
    const u = (x - 8.5) / 8.5, v = (Math.min(y, 10) - 10) / 9.5;
    if (u * u + v * v > 1 || (y > 10 && Math.abs(x - 8.5) > 8.5 - (y - 10) * 1.5)) continue;
    if (f === 1 && x >= 12 && y < 9) continue;
    const h = hash(x, y), stem = y > 10 || x % 4 === 1 || h === 0;
    px(g, x, wet && y < 13 ? y + 1 : y, wet ? (!stem && h < 3 ? "Y" : "q") : stem ? "G" : h < 4 ? "Y" : "J");
  }
  for (let y = 14; y < 16; y++) { px(g, 8, y, wet ? "q" : "G"); px(g, 9, y, wet ? "q" : "G"); }
  return out(g);
}
const BUSH0 = bush(0), BUSH = [BUSH0, bush(1), bush(2), snowed(BUSH0)];

const art = (frames, o) => ({ frames, pal: MA_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  girl: art(GIRL, { pal: GIRL_PAL }), boy: art(BOY, { pal: BOY_PAL }), maio: art(MAIO), donkey: art(DONKEY_F),
  girlSnow: over(snowTop(GIRL, { rel: true })), boySnow: over(snowTop(BOY, { rel: true })), maioSnow: over(snowTop(MAIO, { rel: true })), donkeySnow: over(snowTop(DONKEY_F, { rel: true })),
  girlShades: over(shadesOn(GIRL, shadesAt([11]))), boyShades: over(shadesOn(BOY, shadesAt([11]))),
  armful: art(ARMFUL), basket: art(BASKET), gift: art(GIFT), note: art(NOTE), ting: over([TING]), zed: art([ZED]),
  door: art(DOOR), sprig: art(SPRIG), crown: art(CROWN), bowl: art(BOWL), cone: art([SUIT]), bundle: art(BUNDLE), bush: art(BUSH),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const DONKEY = { on: true }; // on: false: the wake-up plays without the donkey
const FORCE = { r: null }; // tests: the sequence's chance
const SMALL = (c) => c.phase === "night" && c.rising === true;
const WET = (f) => f === "rain" || f === "storm";
// [open, cap]: doors in bloom when a window opens, and the most its scenes reach.
function bloomAt(part, phase, rising, n) {
  const sm = phase === "night" && rising === true, h = Math.ceil(n / 2);
  let [o, c] = part !== "lead" ? (sm ? [n - 1, n] : [n, n])
    : sm || phase === "dawn" || phase === "morning" ? [0, 0] : phase === "afternoon" ? [0, h] : phase === "dusk" ? [h - 1, n - 1] : [n - 2, n - 1];
  o = Math.max(0, Math.min(n, o));
  c = Math.max(o, Math.min(n, c));
  if (part === "lead" && n === 1 && !(sm || phase === "dawn" || phase === "morning")) [o, c] = [0, 1];
  return [o, c];
}
function crownAt(part, phase, rising) {
  if (part !== "lead") return "up";
  if (phase === "night" && rising === true) return "none";
  return { dawn: "none", morning: "none", afternoon: "making", dusk: "hang" }[phase] || "up";
}
// The scene of a sequence: s = { step, bloom, n, r, crown }.
function sceneOf(ctx, s) {
  s = s && typeof s === "object" ? s : {};
  const step = s.step | 0, bloom = s.bloom | 0, n = s.n == null ? 3 : s.n, f = ctx.family, ph = ctx.phase, ok = !WILD(f);
  const cap = bloomAt(ctx.part, ph, ctx.rising, n)[1], full = bloom >= cap;
  if (f === "exceptional") return "pass";
  if (bloom > 0 && (f === "storm" || (windOf(ctx) === 2 && (step >> 1) % 2 === 1))) return "retie";
  if (ctx.part === "lead") {
    if (SMALL(ctx) || ph === "dawn") return "cut";
    if (ph === "morning") return "carry";
    if (ph === "afternoon") return full ? "weave" : "tie";
    if (ph === "dusk") return s.crown === "hang" || !full ? "tie" : "check";
    return step % 2 === 0 && ok ? "steal" : full ? "check" : "tie";
  }
  if (SMALL(ctx)) return !full ? "last" : step % 2 && ok ? "steal" : "check";
  if (ph === "dawn") return step === 0 ? "wake" : "first";
  if (ph === "morning") return step === 0 && s.r < 1 / 3 ? "wake" : "round";
  if (ph === "afternoon") return ctx.band === "hot" || step % 2 ? "share" : "round";
  return ph === "dusk" ? "stroll" : "left";
}
const sprigF = (ctx) => (WET(ctx.family) ? 1 : ctx.family === "snow" ? 2 : windOf(ctx) >= 2 ? 3 : 0);
const crownF = (ctx) => (WET(ctx.family) ? 2 : ctx.family === "snow" ? 3 : windOf(ctx) >= 2 ? 1 : 0);
const bushF = (ctx, f = 0) => (WET(ctx.family) ? 2 : ctx.family === "snow" ? 3 : f);
const lamps = (ctx) => ctx.phase === "night" || ctx.phase === "dusk" || ctx.family === "fog";
function plan(ctx, s) {
  s = s && typeof s === "object" ? s : {};
  const f = ctx.family, wild = WILD(f);
  return {
    scene: sceneOf(ctx, s), sing: !wild,
    stops: wild ? 0 : WET(f) || f === "snow" || ctx.band === "hot" || ctx.phase === "afternoon" ? 1 : 2,
    sit: !(WET(f) || f === "snow" || f === "exceptional" || ctx.band === "freezing"),
  };
}

// ---- where things are (px)
const BW = 82, BH = 62, DX = 24, DY = 18; // the doors' box; the door's top-left in it
const SX = DX + 10, SY = DY + 20, CX = DX + 5, BX = DX + 36, BY = BH - 14, KX = DX - 22, KY = BH - 36;
const LATCH = [DX + 24, DY + 22];
const UMB = { girl: [3, -17], boy: [3, -17], maio: [5, -14] }, MOUTH = { girl: [6, 10], boy: [6, 10], maio: [5, 12], donkey: [18, 14] };
const STAND = { girl: GF.stand, boy: BF.stand, maio: 6, donkey: DF.stand };
const ARM_AT = [6, 12], BASKET_AT = [12, 16], HAND = [22, 22], LAP = [12, 22], RAISED = [12, -14], BELL = [34, 22];

// ---- the decorations: a door on each chosen card (door 0 the girl's, the
// last the boy's), the bundle of cut broom by door 0, the bush.
const doorBox = (st, k) => (st.doors && st.doors[k] ? firstBox(st.doors[k]) : null);
const doorX = (b) => b.x + DX + 16;
const redrawDoor = (st, k) => { const d = st.doors && st.doors[k]; if (d && !d.dead) DECOR.redraw(d); };
const setDoor = (st, k, s) => { const d = st.doors && st.doors[k]; if (d && !d.dead && d.data.s !== s) { d.data.s = s; DECOR.redraw(d); } };
const doorCards = (run, st, cards) => byTop(keepChoice(cards, st.chosen, st.nMax, (c) => c.width >= 110 && c.top < innerHeight * 0.85 && c.el !== ownCard(run)));
function doorDecor(run, S, st, k) {
  return run.decorate({
    id: "maias-doors", zone: "centre-top", at: k % 2 ? 0.68 : 0.28, w: BW, h: BH, inset: 6, sink: 2, data: { k, s: 0 },
    pick: (cards) => { const L = doorCards(run, st, cards); return L[k] ? [L[k]] : []; },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" }),
    draw: (box) => {
      const ctx = box.ctx || run.ctx(), w = windOf(ctx), own = k === 0, loose = st.loose === k || st.loose2 === k;
      let h = lamps(ctx) ? glowHtml(44, DX + 16, DY + 4) : "";
      if (own && st.cone) h += frameHtml(S.cone, 0, KX, KY);
      h += frameHtml(S.door, (k % 3) * 3 + box.data.s, DX, DY);
      if (k < st.bloom) h += frameHtml(S.sprig, sprigF(ctx), SX, SY, { cls: "ma-s", style: loose ? `transform:${LOOSE}` : "" });
      if (own && st.crown === "up") h += frameHtml(S.crown, crownF(ctx), CX, 0, { cls: "ma-c", style: "transform-origin:50% 0" });
      if (own && st.bowl != null) h += frameHtml(S.bowl, st.bowl, BX, BY, { cls: "ma-b" });
      box.el.innerHTML = h;
      const s = box.el.querySelector(".ma-s"), c = box.el.querySelector(".ma-c");
      if (s && loose && st.slide === k) s.animate([{ transform: "none" }, { transform: LOOSE }], { duration: 800, easing: "ease-in" });
      if (s && !loose) {
        if (st.grow === k) { s.style.transformOrigin = "50% 0"; s.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 500, easing: "steps(5)" }); }
        sway(s.firstChild, w, { origin: "50% 0%", k: w >= 2 ? 1.4 : 1 });
      }
      if (c) {
        sway(c.firstChild, w, { origin: "50% 0%", k: 0.6 });
        if (st.swing) c.animate([{ opacity: 0, transform: "rotate(0)" }, { opacity: 1, transform: "rotate(8deg)", offset: 0.25 }, { transform: "rotate(-8deg)" }, { transform: "rotate(8deg)" }, { transform: "rotate(-8deg)" }, { transform: "rotate(0)" }], { duration: 1600, easing: "ease-in-out" });
      }
    },
  });
}
const LOOSE = "translate(-30px,3px) rotate(90deg)";
function addSprig(st, k) {
  if (!st.doors) return;
  st.bloom = Math.max(st.bloom, k + 1);
  st.grow = k;
  redrawDoor(st, k);
  st.grow = null;
}
const swingCrown = (st) => { const b = doorBox(st, 0), c = b && b.el.querySelector(".ma-c"); if (c) c.animate([0, 9, -7, 5, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 900, easing: "ease-in-out" }); };
// The sprig at door k nudged: a swing from its top (the origin set on it
// for the swing, as animating it would keep the swing off the graphics
// chip). A nudge while one runs takes over from it: the origin to restore
// is the one from before the first, so it cannot stick at the top.
const nudge = (st, k) => {
  const b = doorBox(st, k), s = b && b.el.querySelector(".ma-s");
  if (!s) return;
  const all = st.nudges || (st.nudges = new Map()), was = all.get(s), n = { o: was ? was.o : s.style.transformOrigin };
  if (was) was.a.cancel();
  all.set(s, n);
  s.style.transformOrigin = "50% 0";
  n.a = s.animate([0, 12, -8, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 700 });
  const back = () => { if (all.get(s) !== n) return; all.delete(s); s.style.transformOrigin = n.o; };
  n.a.finished.then(back, back);
};
function crownSet(st, v) { st.crown = v; st.swing = v === "up"; redrawDoor(st, 0); st.swing = false; }
function bundleTo(run, S, st, f) {
  st.bundleF = f;
  if (st.bundle && !st.bundle.dead) return DECOR.redraw(st.bundle);
  st.bundle = run.decorate({
    id: "maias-bundle", zone: "centre-top", at: 0.5, w: S.bundle.w, h: S.bundle.h, inset: 6, sink: 2,
    pick: (cards, d) => {
      const b = doorBox(st, 0), c = b && cards.find((q) => q.el === b.card.el);
      if (!c) return [];
      d.at = ((b.x + BW + 30 <= c.left + c.width - 6 ? b.x + BX + 14 : b.x + 6) - c.left) / c.width;
      return [c];
    },
    draw: (box) => { box.el.innerHTML = frameHtml(S.bundle, st.bundleF, 0, 0); },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600 }),
  });
}
function setup(run, S, ctx, st) {
  const lead = ctx.part === "lead", early = SMALL(ctx) || ctx.phase === "dawn";
  st.nMax = innerWidth < 600 ? 3 : 5;
  const n = doorCards(run, { chosen: new Set(), nMax: st.nMax }, DECOR.forDecor(run.owner)).length;
  st.bloom = bloomAt(ctx.part, ctx.phase, ctx.rising, n)[0];
  st.crown = crownAt(ctx.part, ctx.phase, ctx.rising);
  st.bowl = !lead && !SMALL(ctx) ? 0 : null;
  st.doors = Array.from({ length: st.nMax }, (_, k) => doorDecor(run, S, st, k));
  if (lead && (early || ctx.phase === "morning")) {
    st.bushF = ctx.phase === "morning" ? 1 : 0;
    st.bush = run.decorate({
      id: "maias-bush", zone: "centre-top", at: 0.5, w: S.bush.w, h: S.bush.h, inset: 8, sink: 2, data: { cards: new Set() },
      pick: (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => !st.chosen.has(c.el) && c.width >= 80 && c.el !== ownCard(run)),
      keep: () => { const c = run.ctx(); return SMALL(c) || c.phase === "dawn" || c.phase === "morning"; },
      draw: (box) => {
        const c = box.ctx || run.ctx();
        box.el.innerHTML = frameHtml(S.bush, bushF(c, st.bushF), 0, 0, { foot: true });
        sway(box.el.firstChild.firstChild, windOf(c), { origin: "50% 100%", k: c.family === "storm" ? 1.2 : 0.5 });
      },
      grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700 }),
    });
  }
  if (lead && !early && ctx.phase !== "morning") bundleTo(run, S, st, ctx.phase === "afternoon" ? 0 : ctx.phase === "dusk" ? 1 : 2);
  // yellow specks off the sprigs in the wind, three at a time at most
  const shed = () => {
    if (run.dead) return;
    if (windOf(run.ctx()) >= 2 && DECOR.state === "shown") {
      const ks = st.doors.map((d, k) => k).filter((k) => k < st.bloom && doorBox(st, k) && st.loose !== k), k = ks[Math.floor(Math.random() * ks.length)];
      const b = k != null && doorBox(st, k);
      if (b) puff(run, b.x + SX + 9, b.y + SY + 12, { n: 3, spread: 4, colour: MA_PAL.Y, dx: 22, dy: 5, ms: 2000, parent: st.doors[k].g });
    }
    run.later(2500, shed);
  };
  run.later(1200, shed);
}

// ---- the cast (data-sf-actor names)
const NAMES = { girl: { name: "girl" }, boy: { name: "boy" }, maio: { name: "maio" }, donkey: { name: "donkey" } };
function member(X, C, spec) {
  const { run, S, look } = X, kd = spec.kind, hk = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[kd], NAMES[kd].name, { speed: (spec.speed || 60) * hk, cycle: 480 / hk, dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: UMB[kd], strips: { snow: S[kd + "Snow"], shades: S[kd + "Shades"] }, glow: kd === "donkey" ? 0 : 90, mouth: MOUTH[kd] }) });
  const m = { ...spec, a };
  if (kd === "maio" && X.st.cone) { X.st.cone = false; redrawDoor(X.st, 0); } // he wears it again
  if (spec.arm != null) { a.carry = 8; m.arm = wearFrame(a.el, S.armful, ARM_AT[0], ARM_AT[1], "armful", spec.arm); }
  if (spec.basket != null) { a.carry = 8; m.basket = wearFrame(a.el, S.basket, BASKET_AT[0], BASKET_AT[1], "basket", (m.bf = spec.basket)); }
  if (spec.sprig) wearFrame(a.el, S.sprig, 14, 16, "sprig", 0);
  if (spec.tip) a.carry = 12;
  return m;
}
// The laden walk (C.pose's a.carry): frames 8-9 a carrier, 12-13 the boy on tiptoe.
const unload = (m) => { if (m.arm) { m.arm.remove(); m.arm = null; } m.a.carry = 0; };
const standOf = (m) => (m.a.carry === 12 ? BF.tip : m.a.carry ? 8 : STAND[m.kind]);
// Out of a door (it opens; the figure fades in in the doorway), into one.
async function outOf(X, k, kind, f, d, y) {
  const { C, st } = X, b = doorBox(st, k);
  if (!b) return null;
  setDoor(st, k, 1);
  await $(C.wait(250));
  setDoor(st, k, 2);
  const m = member(X, C, { kind });
  m.a.el.style.opacity = "0";
  C.place(m.a, doorX(b), y, d);
  C.pose(m.a, f, d);
  await $(throughDoor(C, m.a, m.a.x, true, { step: 0, d }));
  return m;
}
// L: the leg it stands on, to walk up to the door first.
async function into(X, m, k, L) {
  const { C, st } = X, b = doorBox(st, k);
  if (L && b) await $(C.walk(m.a, stretchLeg(L, doorX(b), doorX(b)), onLeg(L, doorX(b))));
  setDoor(st, k, 1);
  await $(throughDoor(C, m.a, m.a.x, false, { step: 0, ms: 400 }));
  setDoor(st, k, 0);
  return true;
}
// After a halt (a scroll): every door shut, the crown on its nail.
function tidy(st) {
  (st.doors || []).forEach((d, k) => setDoor(st, k, 0));
  if (st.crown === "off") crownSet(st, "up");
}
// A tie at door k: hand up to the latch, the sprig grows from its knot, a step back.
async function tie(X, m, k) {
  const { C, st, ctx, run } = X, b = doorBox(st, k);
  if (b && ctx.family === "snow") puff(run, b.x + LATCH[0], b.y + LATCH[1], { n: 3, spread: 5, parent: st.doors[k].g });
  await $(C.hold([[m.a, GF.reach]], 900));
  addSprig(st, k);
  if (m.arm) setFrame(m.arm, X.S.armful, (m.af = Math.min(2, (m.af || 0) + 1)));
  const cold = ctx.band === "cold";
  if (cold) { const p = onActor(m.a, [16, 12]); breath(run, p.x, p.y); }
  return $(C.hold([[m.a, GF.hips]], cold ? 900 : 500));
}

// A stop's places on its leg. The walked part of a card is short (110 px on a
// phone), so the leg is first made to reach them. back: no room behind for the
// others, so all stand past the door, one beyond the other, and turn to it.
const APART = 24;
function placesFor(L, s, n) {
  const d = legDir(L), door = doorX(s.b);
  if (s.spots) {
    const want = s.spots(s.b, d), lo = Math.min(...want), hi = Math.max(...want);
    stretchLeg(L, d > 0 ? lo : hi, d > 0 ? hi : lo);
    let at = want.map((v) => onLeg(L, v));
    // no room on the card: the whole group moves to the side that has it
    if (at.some((v, i) => at.some((w, k) => k < i && Math.abs(v - w) < APART))) {
      const min = Math.min(L.c.l + 26, L.c.r - 26), shift = lo < min ? min - lo : Math.min(0, L.c.r - 26 - hi);
      stretchLeg(L, d > 0 ? lo + shift : hi + shift, d > 0 ? hi + shift : lo + shift);
      at = want.map((v) => onLeg(L, v + shift));
    }
    return { x: onLeg(L, s.x ? s.x(s.b, d) : door - d * 20), spots: at };
  }
  const want = s.x ? s.x(s.b, d) : door - d * 20;
  // a stop for one of them (who): that one comes right to it, not a place behind
  if (s.who || s.aside) {
    stretchLeg(L, want, want);
    const x = onLeg(L, want);
    if (!s.aside) return { x, spots: Array(n).fill(x) };
    // room to step aside: onwards, or back the way it came at the card's edge
    stretchLeg(L, want + d * s.aside, want + d * s.aside);
    let aside = onLeg(L, want + d * s.aside);
    if ((aside - x) * d < s.aside - 4) {
      stretchLeg(L, want - d * s.aside, want - d * s.aside);
      aside = onLeg(L, want - d * s.aside);
    }
    return { x, aside };
  }
  stretchLeg(L, want - d * 30 * (n - 1), want);
  const x = onLeg(L, want);
  if (!s.x && (x - L.x0) * d < 30 * (n - 1)) {
    const far = Array.from({ length: n }, (_, i) => door + d * (20 + 30 * i));
    stretchLeg(L, far[0], far[n - 1]);
    return { x: onLeg(L, far[0]), spots: far.map((v) => onLeg(L, v)), back: true };
  }
  return { x };
}
// Along direction d: the last of xs, and the first; and where a placed stop takes them.
const lastOf = (d, xs) => d * Math.max(...xs.map((v) => v * d));
const firstOf = (d, xs) => d * Math.min(...xs.map((v) => v * d));
const reach = (q) => [q.x, q.aside == null ? q.x : q.aside, ...(q.spots || []).map((v) => v.x)];
// A leg whose stops lie well back from where the leg before it ends is walked
// the other way, from there: the hop goes on and they turn after it.
function turnLeg(legs, k, stops, gs, n) {
  const L = legs[k - 1], N = legs[k];
  if (!L || !stops.length || legDir(L) !== legDir(N)) return;
  const d = legDir(L), end = lastOf(d, [L.x0 + d * 40, ...gs.filter((q) => q.leg === k - 1).flatMap(reach)]);
  const starts = stops.flatMap((s) => s.spots ? s.spots(s.b, d) : [(s.x ? s.x(s.b, d) : doorX(s.b) - d * 20) - (s.who || s.aside ? 0 : d * 30 * (n - 1))]);
  if ((firstOf(d, starts) - end) * d >= -40) return;
  N.x0 = Math.min(N.c.r - 26, Math.max(N.c.l + 26, end));
  N.x1 = N.x0 - d * 40;
}
// No hop between cards goes backwards where it need not: a leg ends no further
// on than its stops ask, and the next starts as far on as its own stops allow.
function hopsOn(legs, gs, n) {
  legs.forEach((N, k) => {
    const L = legs[k - 1];
    if (!L) return;
    const d = legDir(L), behind = () => (N.x0 - L.x1) * d < 0;
    if (legDir(N) !== d || !behind()) return;
    const on = (g) => gs.filter((q) => q.leg === g);
    const end = lastOf(d, [N.x0, L.x0 + d * 40, ...on(k - 1).flatMap(reach)]);
    if ((L.x1 - end) * d > 0) L.x1 = end;
    if (!behind()) return;
    // (without spots the others trail 30 px each behind the leader)
    const x = onLeg(N, firstOf(d, [L.x1, ...on(k).flatMap((q) => (q.spots ? q.spots.map((v) => v.x) : [q.x - d * 30 * (n - 1)]))]));
    if ((x - N.x0) * d > 0 && (N.x1 - x) * d > 0) N.x0 = x;
  });
}
// One pass over the route with stops at doors. stops: [{ b (a box), x(b, d),
// act(g), end(m, s), who(m), spots(b, d), chosen() }]; o: max (stops kept, at
// random), side(…) more for the scene to do meanwhile. No route: a stroll.
async function walk(X, specs, stops, o = {}) {
  const { run, side, look } = X;
  const want = new Set(stops.filter((s) => s.b).map((s) => s.b.card.el));
  const legs = routeVia(run, { side, max: 4, want, start: o.start });
  if (!legs) return stroll(X);
  return castPass(run, { side, legs, halt: () => tidy(X.st) }, async (C) => {
    X.C = C;
    X.legs = legs;
    const M = (X.M = specs.map((s) => member(X, C, s)));
    // the stops to keep are chosen first: a leg is only made longer for one of them
    let keep = stops.filter((s) => {
      const on = !!s.b && legOnCard(legs, s.b.card.el) >= 0;
      if (!on && s.miss) s.miss();
      return on;
    });
    if (o.max != null && keep.length > o.max) keep = keep.sort(() => Math.random() - 0.5).slice(0, o.max);
    const gs = [], place = (s, g) => {
      const L = legs[g], d = legDir(L), geo = { L, d, g, b: s.b };
      const at = placesFor(L, s, specs.length);
      geo.back = at.back;
      geo.aside = at.aside;
      return { leg: g, x: at.x, aside: at.aside, who: s.who, s,
        spots: at.spots && at.spots.map((v) => ({ leg: g, x: v })),
        action: () => { if (geo.back) M.forEach((m) => C.pose(m.a, standOf(m), -d)); return safe(s.act(geo)); }, end: s.end && ((m) => s.end === true || safe(s.end(m, geo))) };
    };
    // leg by leg: where one ends decides which way the next is walked
    legs.forEach((L, g) => {
      const here = keep.filter((s) => legOnCard(legs, s.b.card.el) === g);
      turnLeg(legs, g, here, gs, specs.length);
      here.forEach((s) => gs.push(place(s, g)));
    });
    hopsOn(legs, gs, specs.length);
    gs.forEach((q) => q.s.chosen && q.s.chosen());
    const side2 = o.side ? safe(o.side(M)) : null;
    const ok = await groupPass(C, legs, M, { stops: gs, gap: 30, stand: standOf, side, slip: look.slip && { who: (m) => m === M[0], frame: 5 } });
    await Promise.all([side2, ...X.bg]);
    return ok;
  });
}
// No platforms for people: along the bottom edge with what the part carries.
function stroll(X) {
  const { run, ctx, side } = X, day = ctx.part !== "lead", ph = ctx.phase;
  return castPass(run, { side, legs: null }, async (C) => {
    X.C = C;
    const specs = !day ? [{ kind: "girl", arm: 0 }, { kind: "boy", arm: 0 }] : ph === "dawn" ? [{ kind: "girl" }, ...(DONKEY.on ? [{ kind: "donkey" }] : [])]
      : ph === "night" ? [{ kind: "girl", sprig: 1 }] : [{ kind: "maio" }, { kind: "girl", basket: 0 }];
    const M = specs.map((s) => member(X, C, s));
    if (M[0].kind === "maio" && X.P.sing) M.forEach((m) => sing(X, m));
    await Promise.all(M.map((m, i) => C.wait(i * 700).then((ok) => ok && C.stroll(m.a, side, 10000))));
  });
}
// Notes rise from a singer every 1.4 s while it walks.
function sing(X, m) {
  let next = 0;
  follow(X.run, m.a.el, (pos) => {
    if (m.moving === false || performance.now() < next || !shown(m.a.el)) return;
    if (pos.top < KEEP.y + 22) return; // not while dropping in under the strip
    next = performance.now() + 1400;
    rise(X.run, m.a.el, X.S.note, m.a.w / 2, 6, { up: 16, ms: 1600 });
    if (Math.random() < 0.5) setFrame(m.a.el.lastElementChild, X.S.note, 1);
  }, 150);
}
// The doors in bloom (or bare) as stops.
const doorsWhere = (st, ok) => (st.doors || []).map((d, k) => k).filter((k) => ok(k) && doorBox(st, k));
const seated = (X, m, f) => X.C.pose(m.a, X.P.sit ? (m.kind === "girl" ? GF.sit : BF.sit) : f == null ? STAND[m.kind] : f);
const sitMs = (X, ms) => (X.ctx.band === "cold" ? ms / 2 : ms);

// ---- the scenes
const SC = {};
// The eve, small hours and dawn: broom cut at the bush, two sprigs into her arms.
SC.cut = (X) => {
  const { st, S } = X, bb = firstBox(st.bush), swap = X.step % 3 === 2;
  const cutter = { kind: swap ? "girl" : "boy" }, carrier = { kind: swap ? "boy" : "girl" };
  if (!bb) { carrier.arm = 1; return walk(X, [carrier, cutter], []); }
  return walk(X, [cutter, carrier], [{ b: bb, x: (b, d) => b.x + b.w / 2 - d * 18, act: async () => {
    const [c, k] = X.M;
    for (let i = 0; i < 2; i++) {
      await $(X.C.hold([[c.a, GF.stoop]], 800));
      await $(X.C.toss(S.sprig, 0, { x: bb.x + bb.w / 2, y: bb.y + 14 }, onActor(k.a, HAND), 12, 600));
      if (!k.arm) k.arm = wearFrame(k.a.el, S.armful, ARM_AT[0], ARM_AT[1], "armful", 2);
      else setFrame(k.arm, S.armful, 1);
      k.a.carry = 8;
      X.C.pose(k.a, 8);
      X.C.pose(c.a, STAND[c.kind]);
    }
    st.bushF = 1;
    if (!st.bush.dead) DECOR.redraw(st.bush);
    return $(X.C.wait(500));
  } }]);
};
// The eve, morning: armfuls laid by door 0; she sits and starts the crown.
SC.carry = (X) => {
  const { st, S, run } = X, b0 = doorBox(st, 0), later = X.step > 0;
  const specs = later ? [{ kind: "boy", arm: 0 }] : [{ kind: "girl", arm: 0 }, { kind: "boy", arm: 0 }];
  if (X.r < 0.5 && !later) specs.reverse();
  if (!b0) return walk(X, specs, []);
  const lay = async (m) => {
    X.C.pose(m.a, GF.stoop);
    await $(X.C.wait(500));
    unload(m);
    bundleTo(run, S, st, st.bundleF == null ? 2 : Math.max(0, st.bundleF - 1));
  };
  return walk(X, specs, [{ b: b0, act: async () => {
    for (const m of X.M) await lay(m);
    const g = X.M.find((m) => m.kind === "girl");
    if (g) { seated(X, g, GF.hips); g.crown = wearFrame(g.a.el, S.crown, LAP[0], LAP[1], "crown", 4); }
    return $(X.C.wait(400));
  }, end: (m, geo) => (m.kind === "girl" ? X.C.wait(sitMs(X, 3000)).then((ok) => ok && into(X, m, 0, geo.L)) : walkOff(X.C, X.legs, { a: m.a, g: geo.g })) }],
  { side: later && (async () => {
    const g = await outOf(X, 0, "girl", GF.hips, 1, b0.card.top);
    if (!g) return;
    seated(X, g, GF.hips);
    g.crown = wearFrame(g.a.el, S.crown, LAP[0], LAP[1], "crown", 4);
    setDoor(st, 0, 0);
    await $(X.C.wait(sitMs(X, 9000)));
    return into(X, g, 0);
  }) });
};
// The eve, afternoon to night: the next bare door tied (door 0 first); at
// dusk the crown hung first. The bundle by door 0 gives each armful.
SC.tie = (X) => {
  const { st, S, run, ctx, P } = X, t = st.bloom, b0 = doorBox(st, 0), bt = t < X.cap ? doorBox(st, t) : null, bun = firstBox(st.bundle);
  const stops = [];
  if (bun && ctx.phase === "afternoon") stops.push({ b: bun, x: (b, d) => b.x + b.w / 2 - d * 16, act: async () => {
    await $(X.C.hold([[X.M[0].a, GF.stoop]], 700));
    bundleTo(run, S, st, Math.min(3, st.bundleF + 1));
    return true;
  } });
  if (st.crown === "hang" && b0) stops.push({ b: b0, x: (b) => doorX(b), act: async () => {
    const g = X.M[0];
    await $(X.C.jump(g.a, g.a.x, g.a.y, 10, GF.reach, 500));
    crownSet(st, "up");
    if (WET(ctx.family)) await $(X.C.hold([[g.a, GF.point]], 600));
    return $(X.C.hold([[g.a, GF.hips]], 400));
  }, miss: () => crownSet(st, "up") });
  if (bt) stops.push({ b: bt, act: () => tie(X, X.M[0], t), miss: () => addSprig(st, t) });
  return walk(X, [{ kind: "girl", arm: 0 }, { kind: "boy", arm: 0 }], stops, { start: st.crown === "hang" && b0 ? b0.card.el : null });
};
// The eve, afternoon, all tied for now: she finishes the crown on the step.
SC.weave = (X) => {
  const { st, S, P } = X, b0 = doorBox(st, 0);
  if (!b0) return walk(X, [{ kind: "boy", arm: 0 }], []);
  let g = null;
  return walk(X, [{ kind: "boy", arm: 0 }], [{ b: b0, x: (b, d) => doorX(b) - d * 34, act: async () => {
    const boy = X.M[0];
    if (g) X.C.pose(boy.a, BF.stand, Math.sign(g.a.x - boy.a.x) || 1);
    await $(X.C.wait(800));
    if (g && g.crown) {
      const f0 = wearFrame(g.a.el, S.crown, LAP[0], LAP[1], "crown", 0);
      await $(X.C.move(f0, [{ opacity: 0 }, { opacity: 1 }], 800));
      g.crown.remove();
      g.crown = f0;
    }
    return $(X.C.wait(600));
  } }], { side: async () => {
    g = await outOf(X, 0, "girl", GF.hips, 1, b0.card.top);
    if (!g) return;
    if (P.sit) setDoor(st, 0, 0);
    seated(X, g, GF.hips);
    g.crown = wearFrame(g.a.el, S.crown, LAP[0], LAP[1], "crown", 4);
    await $(X.C.wait(sitMs(X, 9000)));
    return into(X, g, 0);
  } });
};
// One door looked at, its sprig straightened.
SC.check = (X) => {
  const { st } = X;
  return walk(X, [{ kind: "girl" }], doorsWhere(st, (k) => k < st.bloom).map((k) => ({ b: doorBox(st, k), act: async () => {
    await $(X.C.hold([[X.M[0].a, GF.reach]], 600));
    nudge(st, k);
    return $(X.C.hold([[X.M[0].a, GF.hips]], 500));
  } })), { max: 1 });
};
// He comes on tiptoe and hops for her crown; she comes out (or he gets it
// and she hangs her spare). Her door always ends with a crown.
SC.steal = (X) => {
  const { st, S } = X, b0 = doorBox(st, 0);
  if (!b0 || st.crown !== "up") return SC.check(X);
  return walk(X, [{ kind: "boy", tip: 1, speed: 40 }], [{ b: b0, x: (b) => doorX(b), aside: 32, act: async (geo) => {
    const { C } = X, boy = X.M[0], a = boy.a;
    for (let i = 0; i < 2; i++) { await $(C.jump(a, a.x, a.y, 12, BF.reach, 500)); C.pose(a, BF.stand); swingCrown(st); await $(C.wait(700)); }
    const run2 = () => { a.carry = 0; a.speed *= 1.6; };
    if (X.r < 2 / 3) {
      // he steps aside first, so she does not come out on top of him
      await $(C.walk(a, geo.L, geo.aside));
      const to = Math.sign(geo.aside - doorX(doorBox(st, 0) || b0)) || geo.d;
      C.pose(a, BF.stand, -to);
      const g = await outOf(X, 0, "girl", GF.hips, to, geo.L.y);
      await $(C.hold([[a, BF.stand, -to]], 500));
      run2();
      if (!g) return true;
      X.bg.push(safe((async () => { await $(C.wait(500)); await $(C.hold([[g.a, GF.reach]], 500)); await into(X, g, 0); })()));
      return true;
    }
    await $(C.jump(a, a.x, a.y, 12, BF.reach, 500));
    crownSet(st, "off");
    wearFrame(a.el, S.crown, RAISED[0], RAISED[1], "crown", 0);
    C.pose(a, BF.reach);
    run2();
    X.bg.push(safe((async () => {
      await $(C.wait(600));
      const g = await outOf(X, 0, "girl", GF.hips, -geo.d, geo.L.y);
      if (!g) return crownSet(st, "up");
      await $(C.wait(600));
      const spare = wearFrame(g.a.el, S.crown, RAISED[0], RAISED[1], "crown", 0);
      await $(C.jump(g.a, g.a.x, g.a.y, 10, GF.reach, 500));
      spare.remove();
      crownSet(st, "up");
      await $(C.hold([[g.a, GF.hips]], 500));
      return into(X, g, 0);
    })()));
    return true;
  }, miss: () => {} }]);
};
// The day, small hours: the last door tied, the boy's own; he yawns and goes in.
SC.last = (X) => {
  const { st } = X, t = Math.min(st.bloom, Math.max(0, (st.n || 1) - 1)), bt = doorBox(st, t);
  return walk(X, [{ kind: "girl", arm: 0 }, { kind: "boy", arm: 1 }], bt ? [{ b: bt, act: async (geo) => {
    const [g, boy] = X.M;
    await tie(X, g, t);
    unload(boy);
    await $(X.C.walk(boy.a, stretchLeg(geo.L, doorX(bt), doorX(bt)), onLeg(geo.L, doorX(bt))));
    await $(X.C.hold([[boy.a, BF.yawn]], 800));
    await into(X, boy, t);
    return true;
  }, end: (m, geo) => m === X.M[1] || walkOff(X.C, X.legs, { a: m.a, g: geo.g }), miss: () => addSprig(st, t) }] : []);
};
// The day, dawn: the donkey with its bell led to the sleeper's door.
SC.wake = (X) => {
  const { st, S, run, ctx } = X, t = Math.max(0, (st.n || 1) - 1), bt = doorBox(st, t);
  const specs = [{ kind: "girl" }, ...(DONKEY.on ? [{ kind: "donkey" }] : [])];
  if (bt) for (let i = 0; i < 2; i++) run.later(600 + i * 1600, () => { if (!run.dead && st.doors[t] && !st.doors[t].dead) rise(run, st.doors[t].g, S.zed, bt.x + DX + 22, bt.y + DY + 2, { up: 18, ms: 1600 }); });
  // with the donkey both stand past the door, so the doorway stays clear
  return walk(X, specs, bt ? [{ b: bt, spots: DONKEY.on && ((b, d) => [doorX(b) + d * 66, doorX(b) + d * 36]), act: async (geo) => {
    const { C } = X, [g, dk] = X.M;
    if (dk) {
      if (WET(ctx.family)) await $(C.hold([[dk.a, DF.graze]], 600));
      for (let i = 0; i < 3; i++) run.later(i * 500, () => { if (dk.a.el.isConnected) rise(run, dk.a.el, S.ting, dk.a.d > 0 ? BELL[0] : dk.a.w - BELL[0], BELL[1] - 4, { up: 16, ms: 1100 }); });
      await $(C.hold([[dk.a, [DF.bray, DF.ring]]], 1800));
      C.pose(dk.a, DF.stand);
    } else await $(C.hold([[g.a, [GF.point, GF.stand]]], 1600, 400));
    const boy = await outOf(X, t, "boy", BF.yawn, geo.d, geo.L.y);
    if (!boy) return true;
    await $(C.wait(900));
    await $(C.hold([[g.a, GF.point]], 700));
    C.pose(g.a, GF.stand);
    setDoor(st, t, 0);
    // behind the donkey, once it has gone on: he sets off 36 px from it
    X.bg.push(C.wait(dk ? 1000 : 0).then((ok) => ok && walkOff(C, X.legs, { a: boy.a, g: geo.g })));
    return $(C.wait(400));
  } }] : []);
};
// Chestnuts from the bowl by door 0, one to each in turn (o.n rounds).
const bowlPt = (b) => ({ x: b.x + BX + 10, y: b.y + BY + 2 });
async function chestnuts(X, list, n) {
  const { st, S } = X;
  for (let r = 0; r < n; r++) for (const m of list) {
    const b = doorBox(st, 0);
    if (!b || st.bowl >= 2) return true;
    await $(X.C.toss(S.gift, 0, bowlPt(b), onActor(m.a, X.P.sit ? LAP : HAND), 10, 500));
    await $(X.C.wait(300));
  }
  return true;
}
const bowlDown = (st) => { st.bowl = Math.min(2, st.bowl + 1); redrawDoor(st, 0); };
const bowlFull = (st) => { if (st.bowl) { st.bowl = 0; redrawDoor(st, 0); } };
// The day, dawn after the wake-up: on the step with the bowl between them.
SC.first = (X) => {
  const { st } = X, b0 = doorBox(st, 0), specs = [{ kind: "girl" }, { kind: "boy" }, ...(DONKEY.on ? [{ kind: "donkey" }] : [])];
  bowlFull(st);
  return walk(X, specs, b0 && st.bowl != null ? [{ b: b0, spots: (b, d) => { const c = bowlPt(b).x; const kids = [c - 16, c + 18]; return [...kids, (d > 0 ? kids[0] : kids[1]) - d * 50]; }, act: async () => {
    const { C } = X, [g, boy, dk] = X.M;
    C.pose(g.a, X.P.sit ? GF.sit : GF.stand, 1);
    C.pose(boy.a, X.P.sit ? BF.sit : BF.stand, -1);
    const stand = dk ? C.hold([[dk.a, [DF.stand, DF.graze]]], sitMs(X, 4000), X.ctx.band === "warm" ? 420 : 900) : C.wait(10);
    await chestnuts(X, [g, boy], 1);
    bowlDown(st);
    await $(stand);
    return true;
  } }] : []);
};
// The boy in broom leads the round, the girl with the basket sings behind;
// at a door a chestnut or a coin comes out of the gap.
SC.round = (X) => {
  const { st, S, P } = X;
  let n = 0;
  const first = Math.random() < 0.5 ? 0 : 1;
  return walk(X, [{ kind: "maio" }, { kind: "girl", basket: 0 }], doorsWhere(st, (k) => k < st.bloom).map((k) => ({ b: doorBox(st, k), act: async () => {
    const { C } = X, [mo, g] = X.M, b = doorBox(st, k);
    await $(C.hold([[mo.a, [7, 6, 7, 6]]], 1680));
    setDoor(st, k, 1);
    await $(C.wait(400));
    if (b) await $(X.C.toss(S.gift, (first + n++) % 2, { x: b.x + DX + 22, y: b.y + LATCH[1] }, onActor(g.a, [BASKET_AT[0] + 10, BASKET_AT[1] + 4]), 14));
    setFrame(g.basket, S.basket, (g.bf = Math.min(2, g.bf + 1)));
    setDoor(st, k, 0);
    return $(C.wait(300));
  } })), { max: P.stops, side: (M) => { if (P.sing) M.forEach((m) => sing(X, m)); } });
};
// The day, afternoon: the cone comes off by door 0; chestnuts on the step.
SC.share = (X) => {
  const { st, S, P } = X, b0 = doorBox(st, 0);
  if (!b0 || st.bowl == null) return SC.round(X);
  bowlFull(st);
  return walk(X, [{ kind: "maio" }, { kind: "girl" }], [{ b: b0, spots: (b) => { const c = bowlPt(b).x; return [c + 18, c - 16]; }, act: async (geo) => {
    const { C } = X, [mo, g] = X.M;
    const boy = member(X, C, { kind: "boy" });
    boy.a.el.style.opacity = "0";
    C.place(boy.a, mo.a.x, mo.a.y, -1);
    C.pose(boy.a, BF.stand, -1);
    await Promise.all([C.move(mo.a.el, [{ opacity: 1 }, { opacity: 0 }], 200), C.move(boy.a.el, [{ opacity: 0 }, { opacity: 1 }], 200)]);
    st.cone = true;
    if (!P.sit) setDoor(st, 0, 2);
    redrawDoor(st, 0);
    C.pose(g.a, P.sit ? GF.sit : GF.stand, 1);
    C.pose(boy.a, P.sit ? BF.sit : BF.stand, -1);
    for (let i = 0; i < 2; i++) { await chestnuts(X, [g, boy], 1); bowlDown(st); }
    await $(C.wait(sitMs(X, 1200)));
    setDoor(st, 0, 0);
    X.bg.push(walkOff(C, X.legs, { a: boy.a, g: geo.g }));
    return $(C.wait(300));
  }, end: (m, geo) => m.kind === "maio" || walkOff(X.C, X.legs, { a: m.a, g: geo.g }) }]);
};
// The day, dusk: the doors in the last light; each goes in at their own door.
SC.stroll = (X) => {
  const { st, r } = X, t = Math.max(0, (st.n || 1) - 1), b0 = doorBox(st, 0), bt = t > 0 ? doorBox(st, t) : null, stops = [];
  const k1 = doorsWhere(st, (k) => k > 0 && k < t)[0];
  if (k1 != null) stops.push({ b: doorBox(st, k1), act: async () => { await $(X.C.hold([[X.M[0].a, GF.reach]], 600)); nudge(st, k1); return true; } });
  // he walks on to his own door when it is further on, else home off the cards
  const home = async (m, geo) => {
    const gt = bt ? legOnCard(X.legs, bt.card.el) : -1, L = X.legs[gt];
    if (gt <= geo.g) return walkOff(X.C, X.legs, { a: m.a, g: geo.g });
    await $(walkRoute(X.C, X.legs, { a: m.a, g: geo.g }, gt, doorX(bt) - legDir(L) * 20));
    return into(X, m, t, L);
  };
  if (b0) stops.push({ b: b0, x: (b, d) => doorX(b) - d * 12, act: async (geo) => {
    const { C } = X, [g, boy] = X.M;
    await $(C.hold([[g.a, GF.reach]], 900));
    if (r < 1 / 3) { await $(C.jump(boy.a, boy.a.x, boy.a.y, 10, BF.reach, 500)); swingCrown(st); C.pose(boy.a, BF.stand); await $(C.hold([[g.a, GF.point, -g.a.d]], 700)); }
    await into(X, g, 0, geo.L);
    return true;
  }, end: (m, geo) => m.kind === "girl" || home(m, geo) });
  return walk(X, [{ kind: "girl" }, { kind: "boy" }], stops, { start: k1 != null ? doorBox(st, k1).card.el : null });
};
// The day, evening: one walk with her lantern; nothing is taken down.
SC.left = (X) => {
  const { st } = X, k1 = doorsWhere(st, (k) => k > 0)[Math.floor(Math.random() * 3)], stops = [];
  if (k1 != null) stops.push({ b: doorBox(st, k1), act: () => $(X.C.hold([[X.M[0].a, GF.hips]], 1000)) });
  if (doorBox(st, 0)) stops.push({ b: doorBox(st, 0), act: (geo) => into(X, X.M[0], 0, geo.L), end: true });
  return walk(X, [{ kind: "girl" }], stops, { start: k1 != null ? doorBox(st, k1).card.el : null });
};
// Wind and storm: a sprig comes off its latch and is tied back (on the day,
// in a storm, he does the same at another door).
SC.retie = (X) => {
  const { st, ctx } = X, two = ctx.part !== "lead" && ctx.family === "storm";
  const ks = doorsWhere(st, (k) => k < st.bloom).sort(() => Math.random() - 0.5).slice(0, two ? 2 : 1);
  const fix = (k, i) => ({ b: doorBox(st, k), who: (m) => m === X.M[i], x: (b, d) => doorX(b) - 21 - d * 14,
    chosen: () => { st[i ? "loose2" : "loose"] = k; st.slide = k; redrawDoor(st, k); st.slide = null; },
    act: async () => {
      const m = X.M[i];
      await $(X.C.hold([[m.a, GF.stoop]], 600));
      await $(X.C.hold([[m.a, GF.reach]], 900));
      st[i ? "loose2" : "loose"] = null;
      addSprig(st, k);
      return two ? $(X.C.hold([[m.a, GF.reach]], 1000)) : true;
    } });
  return walk(X, [{ kind: "girl" }, ...(two ? [{ kind: "boy" }] : [])], ks.map(fix)).then((r) => {
    for (const q of ["loose", "loose2"]) if (st[q] != null) { const k = st[q]; st[q] = null; addSprig(st, k); }
    return r;
  });
};
// Exceptional weather: one hurried pass, no stops.
SC.pass = (X) => walk(X, X.ctx.part === "lead" ? [{ kind: "girl", arm: 0 }, { kind: "boy", arm: 0 }] : [{ kind: "maio" }, { kind: "girl", basket: 0 }], []);

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.ma || (run.ma = { step: 0, bloom: null, crown: null, side: 1, chosen: new Set() });
  const step = st.step++, side = st.side, r = FORCE.r != null ? FORCE.r : Math.random();
  st.side = -side;
  if (!st.doors) setup(run, S, ctx, st);
  tidy(st);
  if (!(await run.settle(1500))) return;
  const n = (st.n = st.doors.filter((d) => firstBox(d)).length), cap = bloomAt(ctx.part, ctx.phase, ctx.rising, n)[1];
  const P = plan(ctx, { step, bloom: st.bloom, n, r, crown: st.crown });
  const X = { run, S, ctx, P, st, side, step, r, cap, look: LOOKS.of(ctx), bg: [] };
  if (P.scene !== "tie" && st.crown === "hang") crownSet(st, "up"); // a storm or a wild day at dusk
  if (DECOR.forPass(run.owner).length < 2) {
    // no platforms for people: the doors still fill, one sprig a sequence
    if (n && st.bloom < cap) addSprig(st, st.bloom);
    if (st.crown === "hang") crownSet(st, "up");
    await stroll(X);
  } else await SC[P.scene](X);
  await run.sleep(1200);
}

defineSeason({
  id: "maias-pt",
  name: "As Maias",
  since: "0.2.8",
  version: 2,
  cultures: ["portugal"],
  date: DATE.fixed(5, 1),
  region: "nationwide",
  // everything goes up in the night of 30 April; nothing is done afterwards
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the girl with the basket", select: '[data-sf-actor="girl"]' },
    decor: { name: "the doors in bloom", id: "maias-doors", min: 1 },
  },
  internals: { ART, sprites, MA_PAL, GIRL, BOY, MAIO, DONKEY_F, DOOR, SPRIG, CROWN, BUSH, GF, BF, DF, DONKEY, FORCE, bloomAt, crownAt, sceneOf, plan, sprigF, crownF, bushF, lamps, eyesOf, nudge },
});
} // end of the show's own code
}
