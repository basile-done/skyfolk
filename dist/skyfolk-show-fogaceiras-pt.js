// Skyfolk 0.2.6, show file "fogaceiras-pt": built from src/seasons/fogaceiras-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "fogaceiras-pt";
export const helpers = ["embers","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, KEEP, LOOKS, NAMES, PAL, STOP, cardLeg, cast, castPass, defineSeason, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, frameHtml, glowHtml, grid, groupPass, keepChoice, lazyArt, legDir, legOnCard, line, mirror, onActor, onLeg, out, ownCard, pen, puff, px, rise, route, routeVia, setDecor, setFrame, snowTop, stretchLeg, trailSpot, upperCards, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// fogaceiras-pt: Festa das Fogaceiras, 20 Jan (Santa Maria da Feira, Portugal; one day: a baker lifts the peaked sweet loaves from the oven and a girl in white takes the first onto the tray on her head; in the morning a file of girls in white carries the loaves over the cards to the church door; in the afternoon the file passes under the castle on its hill, two older girls carrying a model of it; at dusk they walk home; they walk in any weather and no loaf ever falls)
//
// The fogaça rises into four small peaks, like the towers of the castle on
// its hill, and every girl carries hers very upright on a round tray on her
// head. No loaf is ever dropped, thrown or eaten: it changes hands only by
// being placed, from the baker's hands to a tray.

// ---- art
// The oven's mouth is an ember fire (the embers helper family: E ember
// orange, F its core; a frame holding them is lit and shows the glow).
const FG_PAL = {
  ...PAL, ...EMBER,
  G: "#d5dae2", // shade on white cloth
  Q: "#c8873a", q: "#e8b866", // the loaf, golden brown; its highlight
  S: "#c3cbd6", R: "#8e98a8", // silver paper (the two little flags); its shade, read on a white card
  U: "#2f6fc0", P: "#e58fb0", // blue and pink sashes
  t: "#9a9488", T: "#6f6a60", // stone; stone shade, the tower cones, the cross
  J: "#3f7a3a", // hill shade
  M: "#9a4a32", // oven brick
};
const paste = (g, rows, dx, dy) => rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") px(g, dx + x, dy + y, c); }));

// The fogaça from the side, 8 × 5: four peaks (the middle two higher), a
// dome with its spiral line, the crust along the base.
const LOAF = ["...q.q..", ".q.Q.Q.q", "QQQQQQqQ", "QQQqqQQQ", "aqaaaaaa"];

// A girl of about ten, 12 × 24, facing right: the loaf (rows 0-4) on its
// tray (row 5), her head (6-9: hair tied back in a small bun, nothing in
// it), a long white dress with a sash (10-20), white stockings and shoes.
// o: hair, sash, loaf, legs ([far, near] or "tuck"), arm.
function girl(o = {}) {
  const g = grid(12, 24), [P, H, V] = pen(g), hair = o.hair || "k", sash = o.sash || "U";
  if (o.loaf) { paste(g, LOAF, 2, 0); P(1, 5, "b"); H(2, 9, 5, "l"); P(10, 5, "b"); }
  H(4, 7, 6, hair);
  H(2, 5, 7, hair); H(6, 8, 7, "s");
  H(2, 4, 8, hair); H(5, 6, 8, "s"); P(7, 8, "k"); P(8, 8, "s");
  H(5, 7, 9, "s");
  for (let y = 10; y <= 13; y++) H(4, 8, y, "n");
  H(4, 8, 14, sash);
  [[4, 8], [3, 8], [3, 9], [3, 9], [2, 9], [2, 9]].forEach(([a, b], i) => H(a, b, 15 + i, "n"));
  V(5, 15, 20, "G"); H(2, 3, 20, "G");
  V(8, 15, 17, sash); // the sash's end at the near hip
  const legs = o.legs || [0, 0];
  if (legs === "tuck") { H(4, 7, 21, "n"); H(3, 4, 22, "G"); H(7, 8, 22, "n"); }
  else {
    const [a, b] = legs;
    P(5 + a, 21, "G"); P(6 + b, 21, "n");
    H(4 + a, 5 + a, 22, "G"); H(6 + b, 7 + b, 22, "n"); H(4 + a, 5 + a, 23, "G"); H(6 + b, 7 + b, 23, "G");
  }
  const arm = o.arm || "side";
  if (arm === "tray" || arm === "trayOut") { V(9, 7, 10, "G"); P(9, 6, "s"); } // the far hand up on the tray's rim
  if (arm === "out" || arm === "trayOut") { H(1, 3, 11, "G"); P(0, 11, "s"); }
  if (arm === "out") { H(9, 10, 11, "G"); P(11, 11, "s"); }
  if (arm === "side" || arm === "tray") { V(6, 11, 14, "G"); P(6, 15, "s"); }
  if (arm === "clasp") { V(7, 11, 13, "G"); H(8, 9, 14, "s"); }
  if (arm === "front") { H(9, 10, 12, "G"); P(11, 12, "s"); }
  if (arm === "carry") { V(9, 11, 17, "l"); V(10, 11, 17, "b"); P(8, 12, "G"); P(8, 13, "s"); } // the empty tray under the arm
  if (arm === "hold") { P(6, 11, "b"); H(7, 10, 11, "l"); P(11, 11, "b"); H(7, 8, 12, "G"); P(9, 12, "s"); } // held out flat
  return out(g);
}
const WALK = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand (hands clasped; the empty
// tray held out), 7 a hand on the tray, 8 both arms out in front.
function girlSheet(o) {
  const f = (legs, arm) => girl({ ...o, legs, arm }), walk = o.empty ? "carry" : o.hold ? "tray" : "side";
  const rest = o.empty ? [f([0, 0], "hold"), f([0, 0], "hold"), f([0, 0], "hold")] : [f([0, 0], "clasp"), f([0, 0], "tray"), f([0, 0], "front")];
  return [...WALK.map((l) => f(l, walk)), f("tuck", o.empty ? "carry" : "tray"), f([-2, 2], o.empty ? "carry" : o.hold ? "trayOut" : "out"), ...rest];
}
const GIRL_A = { hair: "k", sash: "U" }, GIRL_B = { hair: "b", sash: "P" };
const FOG = {
  girlA: girlSheet({ ...GIRL_A, loaf: true }), girlB: girlSheet({ ...GIRL_B, loaf: true }),
  holdA: girlSheet({ ...GIRL_A, loaf: true, hold: true }), holdB: girlSheet({ ...GIRL_B, loaf: true, hold: true }),
  emptyA: girlSheet({ ...GIRL_A, empty: true }), emptyB: girlSheet({ ...GIRL_B, empty: true }),
};

// The model castle, 10 × 8: four thin cone-topped towers on a block.
const MODEL = [".T.T..T.T.", ".t.t..t.t.", ".t.t..t.t.", "tttttttttT", "tktttttktT", "ttttttttTT", "ttttkktttT", "ttttkktttT"];
// One of the two older girls (10 × 21, a head taller), drawn at x0, top.
function elder(g, x0, top, sash, hair, legs, down) {
  const [P, H, V] = pen(g), X = (x) => x0 + x, Y = (r) => top + r;
  H(X(3), X(6), Y(0), hair);
  H(X(1), X(3), Y(1), hair); H(X(4), X(6), Y(1), "s");
  H(X(1), X(3), Y(2), hair); P(X(4), Y(2), "s"); P(X(5), Y(2), "k"); P(X(6), Y(2), "s");
  H(X(4), X(5), Y(3), "s");
  for (let r = 4; r <= 8; r++) H(X(3), X(6), Y(r), "n");
  H(X(3), X(6), Y(9), sash);
  [[3, 6], [2, 6], [2, 7], [2, 7], [1, 7], [1, 8], [1, 8]].forEach(([a, b], i) => H(X(a), X(b), Y(10 + i), "n"));
  V(X(4), Y(10), Y(16), "G"); H(X(1), X(2), Y(16), "G");
  if (down) { H(X(2), X(3), Y(17), "G"); H(X(5), X(6), Y(17), "n"); H(X(2), X(6), Y(18), "G"); return; }
  if (legs === "tuck") { H(X(3), X(6), Y(17), "n"); H(X(2), X(3), Y(18), "G"); H(X(6), X(7), Y(18), "n"); return; }
  const [a, b] = legs;
  for (let r = 17; r <= 18; r++) { P(X(4 + a), Y(r), "G"); P(X(5 + b), Y(r), "n"); }
  H(X(3 + a), X(4 + a), Y(19), "G"); H(X(5 + b), X(6 + b), Y(19), "n"); H(X(3 + a), X(4 + a), Y(20), "G"); H(X(5 + b), X(6 + b), Y(20), "G");
}
// The two bearers and the litter, 30 × 26: the model on a small platform
// between two poles carried level on the near shoulder. o: rear, front
// (legs), down (set down: the platform at knee height, hands on the poles).
function andor(o = {}) {
  const g = grid(30, 26), [P, H, V] = pen(g), dn = o.down ? 8 : 0, top = o.down ? 7 : 5;
  elder(g, 0, top, "U", "k", o.rear || [0, 0], o.down);
  elder(g, 20, top, "P", "b", o.front || [0, 0], o.down);
  paste(g, MODEL, 10, dn);
  H(9, 20, 8 + dn, "l"); H(0, 29, 9 + dn, "b");
  for (const x of [7, 27]) {
    if (o.down) { V(x, 12, 16, "G"); P(x, 17, "s"); } else { P(x, 10, "G"); P(x, 9, "s"); }
  }
  return out(g);
}
// Frames: 0-3 walk, 4 jump, 5 slip (the front girl's knee gives; the
// litter stays level), 6 the litter set down, 7 stand.
const ANDOR = [
  ...WALK.map(([a, b]) => andor({ rear: [a, b], front: [a, b] })), andor({ rear: "tuck", front: "tuck" }),
  andor({ front: [-2, 2] }), andor({ down: true }), andor({}),
];

// A grown-up baker, 14 × 20: a flat white cap, sleeves rolled, a long white
// apron, clogs. o: legs, arm (peel, push, give, wave, out).
function bakerFig(o = {}) {
  const g = grid(14, 20), [P, H, V] = pen(g);
  H(5, 9, 0, "n"); H(4, 10, 1, "n"); P(4, 1, "G");
  for (let y = 2; y <= 5; y++) H(5, 9, y, "s");
  P(8, 3, "k"); P(5, 2, "a"); P(5, 3, "a");
  H(6, 8, 6, "s");
  for (let y = 7; y <= 12; y++) H(4, 9, y, "b");
  for (let y = 8; y <= 16; y++) H(7, 10, y, "w");
  V(8, 11, 16, "G");
  const legs = o.legs || [0, 0];
  if (legs === "tuck") { H(5, 9, 13, "k"); H(4, 9, 14, "k"); H(4, 5, 15, "a"); H(8, 9, 15, "a"); }
  else {
    const [a, b] = legs;
    for (let y = 13; y <= 18; y++) { const k = (y - 13) / 5; P(5 + Math.round(a * k), y, "k"); P(6 + Math.round(a * k), y, "k"); if (y > 16) { P(8 + Math.round(b * k), y, "k"); P(9 + Math.round(b * k), y, "k"); } }
    H(4 + a, 6 + a, 19, "a"); H(8 + b, 10 + b, 19, "a");
  }
  switch (o.arm) {
    case "peel": P(6, 8, "a"); P(7, 9, "s"); P(8, 10, "s"); P(9, 10, "s"); P(10, 11, "s"); P(11, 11, "s"); break;
    case "push": P(6, 8, "a"); H(7, 11, 9, "s"); P(12, 9, "s"); break;
    case "give": P(6, 8, "a"); H(7, 11, 10, "s"); H(10, 12, 9, "s"); break;
    case "wave": P(9, 7, "a"); V(10, 3, 6, "s"); P(11, 2, "s"); break;
    case "out": H(1, 3, 8, "s"); H(10, 12, 8, "s"); break;
    default: V(6, 8, 9, "a"); V(6, 10, 11, "s");
  }
  return out(g);
}
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand (the peel upright), 7 the peel
// pushed in, 8 drawn back, 9 both hands out (giving), 10 a wave.
const BAKER = [
  ...WALK.map((l) => bakerFig({ legs: l })), bakerFig({ legs: "tuck" }), bakerFig({ legs: [-2, 2], arm: "out" }),
  bakerFig({ arm: "peel" }), bakerFig({ arm: "push" }), bakerFig({ arm: "push" }), bakerFig({ arm: "give" }), bakerFig({ arm: "wave" }),
];
const BK = { stand: 6, push: 7, back: 8, give: 9, wave: 10 };
// The baker's peel, 16 × 12: 0 upright, 1 level (the blade at the end).
const PEEL = [
  (() => { const g = grid(16, 12), [, , V] = pen(g); V(0, 0, 11, "l"); V(1, 0, 3, "l"); return out(g); })(),
  (() => { const g = grid(16, 12), [, H] = pen(g); H(0, 11, 6, "l"); H(12, 15, 5, "l"); H(12, 15, 6, "l"); return out(g); })(),
];

// The two little silver-paper flags, 10 × 5 (sticks at columns 3 and 9,
// standing on the outer peaks), trailing behind the way she walks: 0 limp,
// 1 out, 2 out with the tip raised, 3 streaming. Painted without the
// outline ring, so the silver stands clear above the loaf's four peaks.
const FLAGS = [0, 1, 2, 3].map((f) => {
  const g = grid(10, 5), [P, H, V] = pen(g);
  for (const x of [3, 9]) {
    V(x, 1, 4, "T");
    if (f === 0) { P(x - 1, 1, "S"); P(x - 1, 2, "R"); }
    if (f === 1) { P(x - 2, 1, "R"); P(x - 1, 1, "S"); }
    if (f === 2) { P(x - 2, 0, "R"); P(x - 1, 1, "S"); }
    if (f === 3) { P(x - 3, 1, "R"); H(x - 2, x - 1, 1, "S"); }
  }
  return out(g);
});
const STEAM = [".n.", "g..", ".g.", "..g"];
const GLINT = [".n.", "nnn", ".n."];

// The castle on its hill, 30 × 24: 0 by day, 1 the windows lit.
function castle(lit) {
  const g = grid(30, 24), [P, H] = pen(g), win = lit ? "y" : "k";
  for (let y = 15; y <= 23; y++) {
    const hw = Math.round(6 + 9 * Math.sqrt((y - 14) / 9));
    for (let x = 15 - hw; x < 15 + hw; x++) P(x, y, x >= 15 + hw * 0.45 ? "J" : "e");
  }
  P(9, 19, "J"); P(10, 19, "J"); P(13, 21, "J");
  for (let y = 6; y <= 14; y++) for (let x = 7; x <= 22; x++) if (y > 6 || x % 2) P(x, y, x >= 18 ? "T" : "t");
  for (const x0 of [7, 11, 16, 20]) {
    for (let y = 3; y <= 5; y++) { H(x0, x0 + 1, y, "t"); P(x0 + 2, y, "T"); }
    P(x0 + 1, 0, "T"); H(x0, x0 + 2, 1, "T"); H(x0, x0 + 2, 2, "T");
  }
  for (const x of [10, 15, 19]) { P(x, 8, win); P(x, 9, win); }
  H(14, 15, 11, win);
  for (let y = 12; y <= 14; y++) H(13, 16, y, win);
  return out(g);
}
const CASTLE = [castle(false), castle(true)];

// The church front, 20 × 26: a bell gable with a small plain cross, the
// whitewashed front, an arched door. 0 shut, 1 open, 2-3 shut, the bell swung.
function church(f) {
  const g = grid(20, 26), [P, H, V] = pen(g);
  P(10, 0, "T"); H(9, 11, 1, "T"); P(10, 2, "T"); P(10, 3, "T");
  for (let y = 4; y <= 10; y++) H(7, 12, y, "t");
  H(9, 10, 5, "k"); for (let y = 6; y <= 8; y++) H(8, 11, y, "k");
  const bx = 9 + (f === 2 ? -1 : f === 3 ? 1 : 0);
  H(9, 10, 6, "a"); H(bx, bx + 1, 7, "y"); H(bx, bx + 1, 8, "y");
  H(6, 13, 10, "t"); H(3, 16, 11, "t"); H(0, 19, 12, "t");
  for (let y = 13; y <= 24; y++) { H(0, 19, y, "n"); P(18, y, "G"); P(y % 4 < 2 ? 0 : 1, y, "t"); P(19, y, y % 4 < 2 ? "t" : "G"); }
  H(0, 19, 25, "t");
  H(9, 10, 14, "v"); H(9, 10, 15, "v");
  const door = f === 1 ? "k" : "a";
  H(8, 11, 17, door);
  for (let y = 18; y <= 24; y++) H(7, 12, y, door);
  if (f === 1) H(7, 12, 24, "y"); else V(9, 18, 24, "k");
  return out(g);
}
const CHURCH = [0, 1, 2, 3].map(church);

// The bakery, 44 × 18: a brick bread oven (its mouth an ember glow when
// lit) and the table the loaves stand on. 0 lit, 1 dark.
function bakery(lit) {
  const g = grid(44, 18), [P, H, V] = pen(g);
  for (let y = 4; y <= 16; y++) {
    const hw = Math.round(Math.min(8, 3 + 5 * Math.sqrt((y - 3) / 5)));
    for (let x = 8 - hw; x < 8 + hw; x++) P(x, y, (x * 3 + y * 5) % 7 === 0 ? "a" : "M");
  }
  H(0, 15, 17, "T");
  H(6, 9, 11, "k");
  for (let y = 12; y <= 16; y++) H(5, 10, y, "k");
  if (lit) { H(6, 9, 11, "E"); for (let y = 12; y <= 16; y++) { H(5, 10, y, "E"); if (y >= 13) H(7, 8, y, "F"); } }
  H(24, 43, 12, "l"); H(24, 43, 13, "b"); V(25, 14, 17, "b"); V(42, 14, 17, "b"); H(26, 41, 16, "a");
  return out(g);
}
const BAKERY = [bakery(true), bakery(false)];
const BAKERY_L = BAKERY.map(mirror);
const OVEN = { lit: 0, dark: 1 };

const art = (frames, o) => ({ frames, pal: FG_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  girlA: art(FOG.girlA), girlB: art(FOG.girlB), holdA: art(FOG.holdA), holdB: art(FOG.holdB), emptyA: art(FOG.emptyA), emptyB: art(FOG.emptyB),
  girlSnow: over(snowTop(FOG.girlA, { rel: true })), emptySnow: over(snowTop(FOG.emptyA, { rel: true })),
  andor: art(ANDOR), andorSnow: over(snowTop(ANDOR, { rel: true, maxRow: 8 })),
  baker: art(BAKER), bakerSnow: over(snowTop(BAKER, { rel: true })), peel: art(PEEL),
  loaf: art([LOAF]), flags: over(FLAGS), steam: over([STEAM]), glint: over([GLINT]),
  castle: art(CASTLE), church: art(CHURCH), bakery: art(BAKERY), bakeryL: art(BAKERY_L),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SETS = { bake: ["castle", "bakery"], firstLoaf: ["castle", "bakery"], parade: ["castle", "church"], procession: ["castle"], home: ["castle", "bakery"], quiet: ["castle", "bakery"] };
const STOCK = { bake: 0, firstLoaf: 2, home: 1, quiet: 0 };
function sceneOf(ctx) {
  switch (ctx.phase) {
    case "dawn": return "firstLoaf";
    case "morning": return "parade";
    case "afternoon": return "procession";
    case "dusk": return "home";
    default: return ctx.rising === true ? "bake" : "quiet";
  }
}
// The flags' frame for the wind: a frame, or [from, n, ms] stepped.
const flagsOf = (wind) => [0, [1, 2, 1400], [2, 2, 520], 3][wind];
// plan(ctx, width, rnd): everything a sequence needs.
function plan(ctx, width = 1280, rnd = 0.5) {
  const f = ctx.family, scene = sceneOf(ctx), wind = windOf(ctx), wild = f === "storm" || f === "exceptional", wet = f === "rain" || f === "storm";
  const halt = f !== "rain" && !wild;
  const file = scene === "home" ? 3 : scene === "quiet" ? 2 : wild || width < 600 ? 3 : scene === "parade" && rnd < 0.5 ? 4 : 5;
  return {
    scene, set: SETS[scene], file,
    gap: scene === "home" ? 36 : f === "rain" ? 34 : 28,
    speed: 56, room: wet ? 76 : 56,
    halt, glint: halt && f === "clear" && ctx.phase === "afternoon",
    hold: wind >= 2, holdSheet: wind >= 2 || f === "rain",
    flags: flagsOf(wind),
    lit: ctx.phase === "night" || ctx.phase === "dusk" || f === "fog",
    steam: ctx.band === "freezing" || ctx.band === "cold",
    stock: STOCK[scene] || 0, oven: scene === "quiet" ? "dark" : "lit",
    glow: f === "fog" ? 44 : 36, back: ctx.band === "hot" ? 10 : 0,
    wave: f !== "exceptional", swings: f === "storm" ? 1 : 2,
    slip: !!LOOKS.of(ctx).slip,
  };
}

// ---- where things are (px in a painted box, outline included)
const BW = 92; // the bakery's box: the oven's mouth at 17, the baker at 42, the table from 50
const BAKER_AT = 42, GLOW_AT = [17, 30], SLOT = (i) => 52 + 10 * i, SLOT_Y = 14;
const GIRL_UMB = [2, -20], BAKER_UMB = [6, -14], FLAGS_AT = [2, -4], GLINT_AT = [2, -3], GIRL_TRAY = [19, 24];
const PEEL_UP = [22, 8], PEEL_IN = 26, PEEL_BACK = 18, PEEL_LOAF = [44, 8], HANDS = [28, 22], HANDS_PIN = [20, 10];
const live = (d) => !!d && !d.dead && !d.leaving;
const bx = (flip, x, w = 0) => (flip ? BW - x - w : x);
// Viewport points on the bakery's box: a shelf slot (bottom centre).
const slotPt = (b, i) => ({ x: b.x + bx(b.data.flip, SLOT(i) + 10), y: b.y + SLOT_Y + 12 });

// ---- the cards: the castle on one, the church or the bakery on the next
// (the castle at one end of its card, so the file can stop short of it).
// → a promise: the oven's change, if any.
const roomOf = (c) => (c.room != null ? c.room : c.top - KEEP.y);
function dressCards(run, S, P, st) {
  const D = st.d;
  for (const id of ["church", "bakery"]) if (live(D[id]) && !P.set.includes(id)) { DECOR.retire(D[id]); D[id] = null; }
  const own = ownCard(run), cards = upperCards(DECOR.forDecor(run.owner).filter((c) => c.el !== own), 140);
  if (!cards.length) return null;
  const cc = keepChoice(cards, st.castleEls, 1, (c) => roomOf(c) >= P.room)[0] || keepChoice(cards, st.castleEls, 1)[0], second = keepChoice(cards, st.otherEls, 1, (c) => !st.castleEls.has(c.el))[0] || null;
  if (!live(D.castle)) {
    D.castle = run.decorate({
      id: "castle", zone: "centre-top", at: second && Math.random() < 0.5 ? 0.1 : 0.9, w: S.castle.w, h: S.castle.h, inset: 6, sink: 2, data: { f: P.lit ? 1 : 0 },
      pick: (cs) => cs.filter((c) => c.el === cc.el), grow: fadeIn, leave: (g) => fadeOut(g, 1800),
      draw: (box) => { box.el.innerHTML = (box.data.f ? glowHtml(44, 32, 22) : "") + frameHtml(S.castle, box.data.f, 0, 0); },
    });
  } else setDecor(D.castle, "f", P.lit ? 1 : 0);
  const oc = second || (cc.width >= 240 ? cc : null), at = second ? 0.5 : 0.26;
  if (!oc) return null;
  if (P.set.includes("church") && !live(D.church)) {
    D.church = run.decorate({
      id: "church", zone: "centre-top", at, w: S.church.w, h: S.church.h, inset: 6, sink: 2, data: { f: 0 },
      pick: (cs) => cs.filter((c) => c.el === oc.el), grow: fadeIn, leave: (g) => fadeOut(g, 1800),
      draw: (box) => { box.el.innerHTML = frameHtml(S.church, box.data.f, 0, 0); },
    });
  }
  if (!P.set.includes("bakery")) return null;
  if (!live(D.bakery)) {
    const flip = Math.random() < 0.5;
    D.bakery = emberFire(run, oc, {
      id: "bakery", sprite: flip ? S.bakeryL : S.bakery, frames: OVEN, lit: flip ? BAKERY_L : BAKERY, state: P.oven, glow: P.glow,
      glowAt: [bx(flip, GLOW_AT[0]), GLOW_AT[1]], smoke: false, at, inset: 6, sink: 2, grow: fadeIn, leave: (g) => fadeOut(g, 1800),
      data: { stock: P.stock, flip },
      more: (box) => { let h = ""; for (let i = 0; i < box.data.stock; i++) h += frameHtml(S.loaf, 0, bx(flip, SLOT(i), S.loaf.w), SLOT_Y, { attrs: "data-loaf" }); return h; },
    });
  } else {
    if (D.bakery.data.glow !== P.glow) setDecor(D.bakery, "glow", P.glow);
    if (D.bakery.data.f !== OVEN[P.oven]) return emberSet(run, D.bakery, P.oven, 1200);
  }
  return null;
}

// ---- the cast
// data-sf-actor names, written out for the self-test's conformance check
const NAMES = { girl: { name: "fogaceira" }, bearers: { name: "castle-bearers" }, baker: { name: "baker" } };
const pass = (X, legs, side, script) => {
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  return castPass(X.run, { side, legs, speed: X.P.speed * k, cycle: 560 / k }, async (C, L) => {
    try { await script(C, L); } catch (e) { if (e !== STOP) throw e; }
  });
};
function pinFlags(X, el) {
  const { S, P, run } = X, f = P.flags, box = wearFrame(el, S.flags, FLAGS_AT[0], FLAGS_AT[1], "flags", Array.isArray(f) ? f[0] : f);
  if (Array.isArray(f)) run.loop(box.querySelector("img"), S.flags.w, f[2], f[1], f[0]);
  return box;
}
const sheetOf = (X, kind) => X.S[(X.P.holdSheet ? "hold" : "girl") + kind];
function girlM(X, C, kind, empty = false) {
  const { run, S, look } = X, m = { kind: "fogaceira", sash: kind, empty };
  m.a = C.actor(empty ? S[`empty${kind}`] : sheetOf(X, kind), NAMES.girl.name, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: GIRL_UMB, strips: { snow: empty ? S.emptySnow : S.girlSnow }, glow: 70, brow: [4, 16], mouth: [6, 19] });
    if (!empty) m.flags = pinFlags(X, el);
  } });
  return m;
}
// The loaf is on her head now: the loaded sheet, its snow, the flags.
function loadGirl(X, C, m) {
  C.swap(m.a, sheetOf(X, m.sash));
  m.a.strips.forEach((img) => { if (img.dataset.look === "snow") img.src = X.S.girlSnow.url; });
  m.flags = pinFlags(X, m.a.el);
  m.empty = false;
}
function andorM(X, C) {
  const { run, S, look } = X, m = { kind: "andor" };
  m.a = C.actor(S.andor, NAMES.bearers.name, { dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.andorSnow }, glow: 90, brow: [18, 14], mouth: [20, 16] }) });
  return m;
}
function bakerM(X, C, peel) {
  const { run, S, look } = X, m = { kind: "baker" };
  m.a = C.actor(S.baker, NAMES.baker.name, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: BAKER_UMB, strips: { snow: S.bakerSnow }, glow: 80, brow: [5, 8], mouth: [7, 11] });
    if (peel) m.peel = wearFrame(el, S.peel, PEEL_UP[0], PEEL_UP[1], "peel", 0);
  } });
  return m;
}
// The peel: f null hides it; x its left edge (px in the baker's box).
function setPeel(X, m, f, x) {
  if (!m.peel) return;
  m.peel.style.opacity = f == null ? "0" : "";
  if (f == null) return;
  setFrame(m.peel, X.S.peel, f);
  m.peel.style.left = `${x != null ? x : PEEL_UP[0]}px`;
  m.peel.style.top = `${PEEL_UP[1]}px`;
}
// A loaf carried level from one point to another (bottom centres), never
// lifted: placed, not thrown. Gone at once on a halt.
const place = (X, C, from, to) => C.toss(X.S.loaf, 0, { x: from.x, y: from.y + 2 }, { x: to.x, y: to.y + 2 }, 0, 500, { attrs: "data-air" });
const kindsFor = (n) => { const s = Math.random() < 0.5 ? 0 : 1; return Array.from({ length: n }, (_, i) => ((i + s) % 2 ? "B" : "A")); };
const cardOf = (d) => { const b = firstBox(d); return b ? b.card.el : null; };
function routeFor(X, ids, side = X.side) {
  const want = new Set(ids.map((id) => cardOf(X.st.d[id])).filter(Boolean));
  return clearCastle(X, routeVia(X.run, { side, want, pad: 26, room: X.P.room, max: 4 }));
}
// The castle stands on its card's top: a leg there stops CLEAR px short of
// it, on the side with more room (or the side holding px `keep`), so the
// file never walks through it. A leg with no room either side is left.
const CLEAR = 34, MIN_LEG = 40;
function clearCastle(X, legs, keep) {
  const b = live(X.st.d.castle) && firstBox(X.st.d.castle);
  if (!legs || !b) return legs;
  const l = b.x - CLEAR, r = b.x + b.w + CLEAR;
  for (const L of legs) {
    if (!L.c || L.c.el !== b.card.el) continue;
    const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1), d = legDir(L);
    if (hi <= l || lo >= r) continue;
    const left = keep != null ? keep < b.x + b.w / 2 : l - lo >= hi - r;
    if ((left ? l - lo : hi - r) < MIN_LEG) continue;
    if (left) L[d > 0 ? "x1" : "x0"] = l; // the end with the higher x
    else L[d > 0 ? "x0" : "x1"] = r;
  }
  return legs;
}
// Along the route: the distance of x on leg k from the start (the legs'
// lengths; the hops between not counted, as trailSpot counts), and back.
const lenOf = (L) => Math.abs(L.x1 - L.x0);
const distOf = (legs, k, x) => legs.slice(0, k).reduce((s, G) => s + lenOf(G), 0) + Math.abs(onLeg(legs[k], x) - legs[k].x0);
function spotAt(legs, s) {
  for (let g = 0; g < legs.length; g++) {
    const L = legs[g];
    if (s <= lenOf(L) || g === legs.length - 1) return { leg: g, x: L.x0 + legDir(L) * Math.min(s, lenOf(L)) };
    s -= lenOf(L);
  }
  return null;
}
// The halt: the litter (member iA) as near the castle (x on leg k) as the
// route allows, jit px in along the leg, every member behind it on the
// route; → the leader's { leg, x }, or null if the route is too short to
// hold the whole file standing.
function haltSpot(legs, k, x, backs, iA, jit = 0) {
  const p0 = distOf(legs, k, legs[k].x0), p = distOf(legs, k, x), at = p - p0 < lenOf(legs[k]) / 2 ? p + jit : p - jit;
  const total = legs.reduce((s, L) => s + lenOf(L), 0), want = Math.max(at + backs[iA], backs[backs.length - 1]);
  return want <= total - 8 ? spotAt(legs, want) : null;
}
// Back px of each member behind the leader: the litter keeps more room.
const backsOf = (M, gap) => M.reduce((acc, m, i) => { if (i) acc.push(acc[i - 1] + (m.kind === "andor" || M[i - 1].kind === "andor" ? 64 : gap)); return acc; }, [0]);
function fileOpts(X, C, legs, M) {
  const { P, side } = X, backs = backsOf(M, P.gap), speed = M[0].a.speed;
  return {
    side, gap: P.gap, stops: [], backs, lag: (i) => (backs[i] / speed) * 1000,
    spot: (s, m, i) => trailSpot(legs, s.leg, s.x, backs[i]),
    stand: (m) => (m.kind === "andor" ? 7 : m.kind === "baker" ? BK.stand : P.hold ? 7 : 6),
    slip: P.slip && { frame: 5, min: 60, by: 20, wobble: false, who: (m) => m.kind === "fogaceira" },
  };
}

// ---- the scenes
// Morning: the file walks to the church door and goes in; the bell.
async function parade(X) {
  const { P, st } = X, legs0 = routeFor(X, ["castle", "church"]);
  if (live(st.d.church)) setDecor(st.d.church, "f", 0); // shut, the bell still, whatever a halt left
  return pass(X, legs0, X.side, async (C, legs) => {
    const M = kindsFor(P.file).map((k) => girlM(X, C, k)), o = fileOpts(X, C, legs, M), ch = st.d.church, cb = live(ch) && firstBox(ch);
    const k = cb ? legOnCard(legs, cb.card.el) : -1;
    if (k >= 0) {
      legs = legs.slice(0, k + 1);
      const L = legs[k], d = legDir(L), door = cb.x + cb.w / 2;
      stretchLeg(L, door - d * 70, door);
      clearCastle(X, [L], door);
      L.x1 = onLeg(L, door);
      o.stops = [{ leg: k, x: L.x1 - d * 30, cue: true, action: () => { setDecor(ch, "f", 1); return true; } }];
      o.legEnd = async (m, g) => {
        if (g !== k) return true;
        await C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 350);
        return false; // she has gone in
      };
    }
    await groupPass(C, legs, M, o);
    if (!live(ch)) return;
    await $(C.wait(600));
    setDecor(ch, "f", 0);
    await $(C.wait(500));
    for (let i = 0; i < P.swings; i++) for (const f of [2, 3]) { setDecor(ch, "f", f); await $(C.wait(700)); }
    setDecor(ch, "f", 0);
  });
}
// Afternoon (and evening): the file with the model castle; the halt under
// the castle on its hill.
async function procession(X) {
  const { run, P, st, S } = X, quiet = P.scene === "quiet", c0 = live(st.d.castle) && firstBox(st.d.castle);
  // to a halt, the file walks towards the castle's end of its card
  const side = P.halt && !quiet && c0 ? (c0.x + c0.w / 2 > (c0.card.l + c0.card.r) / 2 ? 1 : -1) : X.side;
  return pass(X, routeFor(X, ["castle"], side), side, async (C, legs) => {
    const girls = kindsFor(P.file).map((k) => girlM(X, C, k)), A = andorM(X, C);
    const M = quiet ? [A, ...girls] : [...girls.slice(0, Math.ceil(girls.length / 2)), A, ...girls.slice(Math.ceil(girls.length / 2))];
    const o = { ...fileOpts(X, C, legs, M), side }, cb = live(st.d.castle) && firstBox(st.d.castle);
    // The halt: the litter set down beside the castle (the leg on its card
    // ends short of it, so the end nearest is the place), the girls ahead
    // and behind on the route, never piled on one spot.
    const spot = legs && cb && P.halt && !quiet && (() => {
      const cx = cb.x + cb.w / 2;
      let k = legOnCard(legs, cb.card.el);
      if (k >= 0) { const L = legs[k], mid = (L.x0 + L.x1) / 2; stretchLeg(L, cx, cx); clearCastle(X, [L], mid); } // on up to it
      if (k < 0) k = legs.reduce((b, L, i) => (Math.abs((L.x0 + L.x1) / 2 - cx) < Math.abs((legs[b].x0 + legs[b].x1) / 2 - cx) ? i : b), 0);
      return haltSpot(legs, k, cx, o.backs, M.indexOf(A), Math.random() * 16);
    })();
    if (spot) {
      o.stops = [{ ...spot, action: async () => {
        C.pose(A.a, 6);
        if (P.glint) girls.forEach((m, i) => {
          const el = wearFrame(m.a.el, S.glint, GLINT_AT[0], GLINT_AT[1], "glint");
          el.style.opacity = "0";
          run.fx(el, [{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0 }], { duration: 2400, delay: i * 300, easing: "ease-in-out" }).finished.then(() => el.remove(), () => el.remove());
        });
        await $(C.wait(3000));
        C.pose(A.a, 7);
        if (X.ctx.family === "snow") { const p = onActor(A.a, [32, 8]); puff(run, p.x, p.y, { n: 4, spread: 10 }); }
        return C.wait(600);
      } }];
    }
    await groupPass(C, legs, M, o);
  });
}
// No bakery to stand at: a girl with her loaf and the baker walk across.
function walkAcross(X) {
  return pass(X, routeFor(X, ["castle"]), X.side, async (C, legs) => {
    const M = [girlM(X, C, kindsFor(1)[0]), bakerM(X, C, true)];
    await groupPass(C, legs, M, fileOpts(X, C, legs, M));
  });
}
function bakeryLeg(X, side) {
  const { run, st, P } = X, el = cardOf(st.d.bakery);
  if (!el) return null;
  let legs = clearCastle(X, routeVia(run, { side, want: new Set([el]), pad: 26, room: P.room, max: 4 })), k = legOnCard(legs, el);
  if (k < 0) { legs = clearCastle(X, routeVia(run, { side, start: el, pad: 26, room: P.room, max: 3 })); k = legOnCard(legs, el); }
  if (k < 0) { const c = DECOR.forPass(run.owner).find((q) => q.el === el && q.room >= P.room); if (!c) return null; legs = clearCastle(X, [cardLeg(c, side)]); k = 0; }
  return { legs: legs.slice(0, k + 1), k };
}
// The baker lifts a loaf from the oven onto the shelf.
async function bakeOne(X, C, bk, B, ovenDir) {
  const { S, run, P } = X, a = B.a;
  C.pose(a, BK.push, ovenDir); setPeel(X, B, 1, PEEL_IN);
  await $(C.wait(700));
  C.pose(a, BK.back, ovenDir); setPeel(X, B, 1, PEEL_BACK);
  const lp = wearFrame(a.el, S.loaf, PEEL_LOAF[0], PEEL_LOAF[1], "loaf");
  await $(C.wait(700));
  C.pose(a, BK.back, -ovenDir);
  await $(C.wait(300));
  const b = firstBox(bk), n = bk.data.stock, from = onActor(a, [PEEL_LOAF[0] + 10, PEEL_LOAF[1] + 12]);
  lp.remove();
  if (b) await $(place(X, C, from, slotPt(b, n)));
  setDecor(bk, "stock", n + 1);
  const b2 = firstBox(bk);
  if (P.steam && b2) rise(run, b2.el, S.steam, bx(b2.data.flip, SLOT(n) + 10), SLOT_Y + 2, { up: 16, ms: 1800, dx: 0 });
  C.pose(a, BK.stand, ovenDir); setPeel(X, B, 0);
  return C.wait(400);
}
// The baker places a loaf on her tray; then it is on her head.
async function handOver(X, C, bk, B, m, ovenDir) {
  const { P } = X, toG = Math.sign(m.a.x - B.a.x) || 1;
  C.pose(m.a, 6, -toG);
  setPeel(X, B, null);
  C.pose(B.a, BK.give, toG);
  setDecor(bk, "stock", Math.max(0, bk.data.stock - 1));
  const to = onActor(m.a, GIRL_TRAY), from = { x: onActor(B.a, HANDS).x, y: to.y };
  await $(place(X, C, from, to));
  await $(C.wait(700));
  loadGirl(X, C, m);
  C.pose(m.a, 6, -toG);
  if (P.wave) await $(C.hold([[B.a, BK.wave, toG]], 800));
  C.pose(B.a, BK.stand, ovenDir); setPeel(X, B, 0);
  return true;
}
// Night (the small hours) and dawn: the loaves come out of the oven; one
// girl (two at dawn) takes hers.
async function bake(X) {
  const { P, st } = X, bk = st.d.bakery, b = live(bk) && firstBox(bk);
  if (!b) return walkAcross(X);
  const flip = bk.data.flip, ovenDir = flip ? 1 : -1, side = ovenDir, r = bakeryLeg(X, side); // in from the table's side
  if (!r) return walkAcross(X);
  X.st.dark = false;
  if (bk.data.f !== OVEN.lit && !(await emberSet(X.run, bk, "lit", 1200))) return;
  return pass(X, r.legs, side, async (C, legs) => {
    const L = legs[r.k], d = legDir(L), spot = b.x + bx(flip, BAKER_AT) - ovenDir * P.back;
    const stop = (flip ? b.x : b.x + BW) - ovenDir * 36; // on the table's side
    const lo = Math.min(stop - 70, spot - 40), hi = Math.max(stop + 70, spot + 40);
    stretchLeg(L, d > 0 ? lo : hi, d > 0 ? hi : lo);
    clearCastle(X, [L], spot);
    const B = bakerM(X, C, true), G = kindsFor(P.scene === "firstLoaf" ? 2 : 1).map((k) => girlM(X, C, k, true));
    const bakes = P.scene === "bake" ? 2 : 1;
    const bakerPart = async () => {
      await $(C.drop(B.a, L, onLeg(L, spot - ovenDir * 30), ovenDir));
      await $(C.walk(B.a, L, onLeg(L, spot)));
      C.pose(B.a, BK.stand, ovenDir);
      for (let i = 0; (i < bakes && bk.data.stock < 3) || bk.data.stock < G.length; i++) await $(bakeOne(X, C, bk, B, ovenDir));
      return true;
    };
    const girlPart = async (m, i) => {
      await $(C.wait(4000 + i * 2200));
      await $(walkRoute(C, legs, m, r.k, stop - ovenDir * 34 * i));
      C.pose(m.a, 6, d);
      return true;
    };
    await Promise.all([bakerPart(), ...G.map(girlPart)]);
    for (const [i, m] of G.entries()) {
      if (i) await $(C.walk(m.a, L, onLeg(L, stop)));
      await $(handOver(X, C, bk, B, m, ovenDir));
      await $(C.wait(500));
      const go = C.walk(m.a, L, L.x1).then((ok) => ok && C.exit(m.a, d));
      if (i === G.length - 1) await go; else await $(C.wait(1400));
    }
    C.pose(B.a, BK.stand, ovenDir);
    await $(C.wait(900));
    await C.exit(B.a, -ovenDir);
  });
}
// Dusk: three girls walk home past the bakery; the baker waves; the last
// loaf goes home with him and the oven goes dark. Once in a window: after
// that (st.dark) the girls pass a dark oven and the baker only waves.
async function home(X) {
  const { run, P, st, S } = X, bk = st.d.bakery, b = live(bk) && firstBox(bk), dark = !!st.dark;
  const flip = b ? bk.data.flip : false, ovenDir = flip ? 1 : -1, side = b ? -ovenDir : X.side;
  if (b) {
    setDecor(bk, "stock", dark ? 0 : Math.max(1, bk.data.stock));
    const f = dark ? "dark" : "lit";
    if (bk.data.f !== OVEN[f] && !(await emberSet(run, bk, f, 1200))) return;
  }
  return pass(X, routeFor(X, ["castle", "bakery"], side), side, async (C, legs) => {
    const M = kindsFor(P.file).map((k) => girlM(X, C, k)), o = fileOpts(X, C, legs, M), k = b ? legOnCard(legs, b.card.el) : -1;
    if (k < 0) return groupPass(C, legs, M, o);
    const L = legs[k], d = legDir(L), spot = b.x + bx(flip, BAKER_AT) - ovenDir * P.back, B = bakerM(X, C, false);
    stretchLeg(L, spot - d * 70, spot + d * 40);
    clearCastle(X, [L], spot);
    const last = M.length - 1, spots = [];
    spots[last] = { leg: k, x: onLeg(L, spot - d * 30) };
    o.stops = [{ leg: k, x: spot, who: (m, i) => i === last, spots, action: async (m) => {
      await $(C.hold([[B.a, BK.wave, -d], [m.a, 6, d]], 900));
      C.pose(B.a, BK.stand, -d);
      return true;
    } }];
    const bakerIn = async () => { await $(C.drop(B.a, L, onLeg(L, spot), -d)); C.pose(B.a, BK.stand, -d); return true; };
    await Promise.all([bakerIn(), C.wait(1000).then((ok) => ok && groupPass(C, legs, M, o))]);
    await $(C.wait(500));
    if (dark) return C.exit(B.a, -d);
    const n = bk.data.stock, b2 = firstBox(bk);
    C.pose(B.a, BK.give, -ovenDir);
    if (n > 0 && b2) {
      const from = slotPt(b2, n - 1);
      setDecor(bk, "stock", n - 1);
      if (n === 1) st.dark = true;
      await $(place(X, C, from, onActor(B.a, [HANDS[0], HANDS[1] + 4])));
    }
    wearFrame(B.a.el, S.loaf, HANDS_PIN[0], HANDS_PIN[1], "loaf");
    await emberSet(run, bk, "dark", 1200);
    await $(C.walk(B.a, L, L.x0));
    await C.exit(B.a, -d);
  });
}
const SCENES = { bake, firstLoaf: bake, parade, procession, home, quiet: procession };

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.fg || (run.fg = { castleEls: new Set(), otherEls: new Set(), d: {}, side: -1 });
  const P = plan(ctx, innerWidth, Math.random());
  st.side = -st.side;
  if (!(await run.settle(1500))) return;
  if (st.dark && P.scene === "home") Object.assign(P, { oven: "dark", stock: 0 }); // the last loaf has gone
  const fade = dressCards(run, S, P, st); // the oven's change done before the scene starts
  if (fade && !(await fade)) return;
  const X = { run, S, ctx, P, st, side: st.side, look: LOOKS.of(ctx) };
  await SCENES[P.scene](X);
  await run.sleep(1000);
}

defineSeason({
  id: "fogaceiras-pt",
  name: "Festa das Fogaceiras",
  since: "0.2.8",
  about: "Every 20 January Santa Maria da Feira keeps a vow made against the plague. Girls in white carry sweet loaves shaped like the castle's towers on trays on their heads.",
  cultures: ["portugal"],
  date: DATE.fixed(1, 20),
  region: ["Aveiro", "Santa Maria da Feira"],
  // the promise is kept on the one day: no eve, no day after
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the girls with the loaves", select: '[data-sf-actor="fogaceira"]' },
    decor: { name: "the castle on its hill", id: "castle", min: 1 },
  },
  internals: { ART, sprites, LOAF, FOG, ANDOR, BAKER, BK, PEEL, FLAGS, CASTLE, CHURCH, BAKERY, OVEN, MODEL, SETS, sceneOf, plan, flagsOf, backsOf, haltSpot, spotAt, distOf },
});
} // end of the show's own code
}
