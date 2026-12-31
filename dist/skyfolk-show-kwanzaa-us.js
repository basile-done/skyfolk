// Skyfolk 0.3.6, show file "kwanzaa-us": built from src/seasons/kwanzaa-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "kwanzaa-us";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, SF, blankFirst, boxesOf, cast, defineSeason, diaryMark, diaryOf, evening, fadeIn, follow, hl, lazyArt, line, out, puff, px, rise, smallHours, upperCards } = K;
{ // the show's own code
// kwanzaa-us: Kwanzaa, 26 December to 1 January (a family at a table: one more candle each evening, a scene for each day's word, the feast on the 31st, two parcels on the 1st)
//
// An indoor scene on one card: a wall with a window that shows the weather, a
// table with the mat and the holder, the family behind it and at its ends. The
// room is one small canvas painted from a state; every scene is a list of steps
// [ms, patch] (the unit tests walk them), tweened in between, so everything that
// moves is moved by a hand. With a card of 200 to 260 px only the table, the
// grandfather and the girl; with none, the two children walk along the bottom.

// ---- art (art px, painted at 2)
const KW_PAL = {
  ...PAL,
  // wall, window, wood, straw
  A: "#e2caa3", B: "#c9ab82", F: "#7a4a2a", G: "#a86c3c", I: "#c99155", J: "#5a3218", M: "#d9b65c", N: "#b38a36",
  // candles, flames
  R: "#c8262b", K: "#17120f", Q: "#22823f", y: "#ffd43c", x: "#f58a1f",
  // corn, fruit, plants, clay
  h: "#cdb06a", z: "#f2c218", Z: "#c7920c", e: "#3f8f46", E: "#2c6a34", O: "#f0861c", T: "#b5623a", t: "#8a4426", q: "#9ec25a",
  // cloth
  m: "#c9952a", i: "#9a6f14", p: "#7d479f", P: "#5a2f78", b: "#3d6fc4", c: "#2b5095", j: "#3f8a4d", V: "#2b6236", Y: "#f5cb31", X: "#d2a414",
  1: "#eaa552", 2: "#b06a22", U: "#b4562f", S: "#8a3c1d", C: "#1f8c8a", D: "#146261", L: "#3b3f55", H: "#efe7d4", W: "#f7f3ea", d: "#8e2230", f: "#d9577e",
};
const KW_CORN = [["HH.........", ".hhzZzZzZ..", "..hzzzzzzzz", ".hhZzZzZz..", "HH........."]];
const KW_CUP = [["FIIIF", "GIIIG", ".GGG.", "..G..", "..G..", ".FGF."]];
const KW_PLANT = [[".......e.", "......eEe", ".......E.", "JJJJJJJEJ", "TTTTTTTTT", ".TTTTTTT.", "..ttttt.."]];
const KW_FRUIT = [[".....Ee....", "....121....", "...12121...", ".rr12121OO.", "rr1212121OO", "IIIIIIIIIII", ".GGGGGGGGG.", "..GGGGGGG.."]];
const KW_NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."]];
const KW_ART = {
  corn: { frames: KW_CORN, pal: KW_PAL }, cup: { frames: KW_CUP, pal: KW_PAL }, plant: { frames: KW_PLANT, pal: KW_PAL },
  fruit: { frames: KW_FRUIT, pal: KW_PAL }, note: { frames: KW_NOTE, pal: KW_PAL, scale: 2, ring: false },
};
const kwSprites = lazyArt(KW_ART);

// ---- the cast: height, head, arm length; skin, hair, clothes (C, its shade D, legs P)
const KW_CAST = {
  gf: { h: 28, skin: "#6e4028", hair: "#f4f1ea", c: "m", d: "i", legs: "L", style: "bald", arm: 15 },
  mo: { h: 28, skin: "#96603f", hair: "#241610", c: "p", d: "P", legs: "L", style: "puff", arm: 15 },
  fa: { h: 28, skin: "#633a24", hair: "#171010", c: "b", d: "c", legs: "L", style: "short", glasses: true, arm: 15 },
  bo: { h: 23, skin: "#80503300", hair: "#1c1210", c: "j", d: "V", legs: "L", style: "twists", arm: 12, kid: true },
  gi: { h: 20, skin: "#8d5836", hair: "#1c1210", c: "Y", d: "X", legs: "H", style: "braids", arm: 11, kid: true, dress: true },
  au: { h: 27, skin: "#825035", hair: "#a9a6a4", c: "U", d: "S", legs: "L", style: "curls", arm: 15 },
  ym: { h: 29, skin: "#6b432b", hair: "#150f0d", c: "C", d: "D", legs: "L", style: "top", arm: 15 },
};
KW_CAST.bo.skin = "#805033";
const KW_NAMES = Object.keys(KW_CAST);

// ---- the calendar, the candles (pure)
// the holder's places 0…6 from the viewer's left: red 0 1 2, black 3, green 4 5 6; lit from the middle outwards
const KW_ORDER = [3, 2, 4, 1, 5, 0, 6];
const kwColour = (i) => (i < 3 ? "R" : i === 3 ? "K" : "Q");
const kwBurning = (n) => KW_ORDER.slice(0, n);
const KW_DAY_SCENES = ["table", "own", "chair", "coins", "lesson", "drum", "gifts"];
const kwDay = (ctx) => Math.max(0, Math.min(6, ctx.dayIndex || 0));
function kwScene(ctx) {
  const day = kwDay(ctx);
  if (smallHours(ctx) || ctx.phase === "dawn") return "quiet";
  if (ctx.phase === "morning" || ctx.phase === "afternoon") return KW_DAY_SCENES[day];
  return ctx.phase === "night" && day === 5 ? "feast" : "candle";
}
const sceneOf = (ctx) => [kwScene(ctx)];
function kwWeather(ctx) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, hot = ctx.band === "hot" || ctx.temperature >= 25;
  return {
    rain, storm, snow: f === "snow", fog: f === "fog", wind: ctx.condition === "windy" || ctx.condition === "windy-variant",
    freezing: ctx.band === "freezing", hot, phase: ctx.phase,
  };
}
// → { scene, day, n, lit: candles burning at the start, light: whether the day's own is still to be lit, set: corn, cup and fruit laid }
function planOf(ctx, st = {}) {
  const scene = kwScene(ctx), day = kwDay(ctx), n = day + 1, evening = ctx.phase === "dusk" || (ctx.phase === "night" && !ctx.rising);
  const light = scene === "candle" && !st.lit;
  const lit = scene === "candle" ? (light ? n - 1 : n) : scene === "feast" ? n : 0;
  const set = day > 0 || evening || !!st.laid;
  // the parcels lie under the table up to the morning of the 1st; from its dusk the gifts are on the table
  const parcels = day < 6 || !evening;
  const bare = day === 0 && (scene === "quiet" || (scene === "table" && !st.laid));
  return { scene, day, n, lit, light, set, parcels, bare, again: !!st.laid, child: day % 2 ? "bo" : "gi", wx: kwWeather(ctx) };
}

// ---- the state of the room
const who = (o) => ({ x: 0, y: 45, a: 0, z: 0, face: 0, back: 0, grip: "", pose: "stand", hx: 0, hy: 0, eyes: "open", talk: 0, l: null, r: null, lift: 0, braid: 0, strand: 0, ...o });
const thing = (o) => ({ x: 0, y: 0, a: 0, ...o });
function kwFresh(p) {
  const laid = (o) => thing({ ...o, a: p.set ? 1 : 0 });
  const S = {
    scene: p.scene, beat: 0, lit: p.lit, dark: p.scene === "quiet" ? 1 : 0, pour: 0, note: 0,
    mat: thing({ x: 33, y: 32, a: p.bare ? 0 : 1, w: 65 }), holder: thing({ x: 59, y: 25, a: p.bare ? 0 : 1 }),
    corn1: laid({ x: 38, y: 29 }), corn2: laid({ x: 48, y: 29 }), cup: laid({ x: 93, y: 27, tip: 0 }),
    fruit: laid({ x: 27, y: 26 }), plant: laid({ x: 82, y: 27 }),
    jug: thing({ x: p.scene === "chair" || p.scene === "coins" || p.scene === "lesson" || (p.scene === "quiet" && p.bare) ? 88 : 22, y: 30, a: p.wx.hot ? 1 : 0 }), dishes: thing({ a: p.scene === "feast" ? 1 : 0 }),
    red: thing({ x: 72, y: 39, a: p.parcels ? 1 : 0 }), green: thing({ x: 82, y: 39, a: p.parcels ? 1 : 0 }),
    book: thing({ x: p.parcels ? 29 : 27, y: p.parcels ? 30 : 31, a: p.parcels ? 0 : 1, open: 0, turn: 0 }), toy: thing({ x: p.parcels ? 43 : 48, y: p.parcels ? 29 : 32, a: p.parcels ? 0 : 1 }),
    paper: thing({ a: 0 }), drum: thing({ x: 112, y: 33, a: 0 }), chair: thing({ x: 34, y: 25, a: 0, loose: 1, tied: 0 }),
    glue: thing({ a: 0 }), string: thing({ a: 0 }), jar: thing({ x: 24, y: 27, a: 0, tip: 0 }), coins: thing({ a: 0, at: KW_COINS_JAR.slice() }),
    tie: thing({ a: 0, len: 8 }), ribbon: thing({ x: 49, y: 35, a: 0, bow: 0 }), sheet: thing({ a: 0 }), match: thing({ a: 0, x: 90, y: 26, tx: 74, ty: 22, flame: 0 }),
    tea: thing({ a: 0 }), comb: thing({ a: 0 }), roll: thing({ a: 0 }), dishA: thing({ a: 0 }), dishB: thing({ a: 0 }), apple: thing({ a: 0 }), cloth: thing({ a: 0 }),
  };
  for (const k of KW_NAMES) S[k] = who({});
  return S;
}
// where the ten coins are: [x, y] each
const KW_COINS_JAR = Array.from({ length: 10 }, () => [27, 29]);
const KW_COINS_ROWS = Array.from({ length: 10 }, (_, i) => [33 + (i % 5) * 5, i < 5 ? 33 : 36]);
const kwHeap = (x, i) => [x + [0, 3, 6, 1, 4][i % 5], [37, 37, 37, 35, 35][i % 5]];

// ---- hands: null (at rest), [X, Y] (a place in the room) or { d: [dx, dy] } (from the shoulder)
function kwShoulder(k, a, side) {
  const c = KW_CAST[k], top = a.y - c.h + (a.pose === "kneel" ? 5 : a.pose === "floor" ? 7 : 0) + (a.pose === "sit" || (a.pose === "knee" && !c.kid) ? 4 : 0);
  return [a.x + (side === "l" ? -4 : 3), top + (c.kid ? 9 : 11)];
}
function kwHandAt(k, a, side, spec = a[side]) {
  const s = kwShoulder(k, a, side);
  let p = spec == null ? [a.x + (side === "l" ? -6 : 5), s[1] + (KW_CAST[k].kid ? 6 : 8)] : Array.isArray(spec) ? spec : [a.x + spec.d[0], s[1] + spec.d[1]];
  const dx = p[0] - s[0], dy = p[1] - s[1], len = Math.hypot(dx, dy), max = KW_CAST[k].arm;
  if (len > max) p = [s[0] + (dx * max) / len, s[1] + (dy * max) / len];
  return p;
}

// ---- the timeline: a step [ms, patch] tweens numbers and hands to the patch
const kwClone = (S) => JSON.parse(JSON.stringify(S));
function kwMerge(S, patch) {
  const out = kwClone(S);
  for (const [k, v] of Object.entries(patch)) {
    if (k === "mark") continue;
    if (v && typeof v === "object" && !Array.isArray(v)) Object.assign(out[k], v);
    else out[k] = v;
  }
  return out;
}
const lerp = (a, b, t) => a + (b - a) * t;
function kwBetween(from, to, t) {
  if (t >= 1) return to;
  const out = kwClone(to);
  for (const k of Object.keys(to)) {
    const A = from[k], B = to[k];
    if (!B || typeof B !== "object") continue;
    const person = !!KW_CAST[k];
    // what was not there appears in its place: it never slides there unseen
    if (A.a === 0 && k !== "coins") { if (typeof B.a === "number") out[k].a = lerp(0, B.a, t); if (person) for (const s of ["l", "r"]) out[k][s] = B[s]; continue; }
    for (const f of ["x", "y", "a", "w", "len", "tip", "tx", "ty", "braid", "strand", "loose", "bow", "pour", "turn"]) if (typeof A[f] === "number" && typeof B[f] === "number") out[k][f] = lerp(A[f], B[f], t);
    if (k === "coins") out[k].at = B.at.map((p, i) => [lerp(A.at[i][0], p[0], t), lerp(A.at[i][1], p[1], t)]);
    if (person) for (const s of ["l", "r"]) {
      if (A[s] == null && B[s] == null) continue;
      const p = kwHandAt(k, out[k], s, A[s]), q = kwHandAt(k, out[k], s, B[s]);
      out[k][s] = [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
    }
    if (person) out[k].walk = Math.abs(B.x - A.x) > 1;
  }
  return out;
}

// ---- the scenes
const D_ = (dx, dy) => ({ d: [dx, dy] });
// someone in the room from the start of a scene
const at = (x, o = {}) => ({ x, y: 45, a: 1, face: 0, pose: "stand", ...o });
const kwChat = (names, ms, n, extra = {}) => Array.from({ length: n }, (_, i) => {
  const k = names[i % names.length], patch = { ...extra };
  for (const m of names) patch[m] = { talk: m === k ? 1 : 0, r: m === k ? D_(9, 1 + (i % 2) * 2) : null, hy: m !== k && i % 3 === 2 ? 1 : 0 };
  return [ms, patch];
});
// pos: where the hand holds a thing [thing, x offset, y offset] is set by the steps themselves

function quietSteps(p) {
  // the tea is carried in front
  const tea = D_(9, 2);
  const steps = [
    [10, { lit: 0, dark: 1, mo: at(8, { a: 0, face: 1, l: tea }), tea: { a: 0 }, gf: { a: 0 } }],
    [800, { mo: { a: 1 }, tea: { a: 1 } }],
    [2400, { mo: { x: 50 } }],
  ];
  if (p.bare) {
    // the eve of the first morning: the table is still bare. She comes with the tea and a cloth,
    // sets the tea down at the table's end, lets go, and wipes the top
    const held = { l: tea, r: D_(8, 3), grip: "lr" };
    return [
      [10, { lit: 0, dark: 1, mo: at(8, { a: 0, face: 1, ...held }), tea: { a: 0 }, cloth: { a: 0 }, gf: { a: 0 } }],
      [800, { mo: { a: 1 }, tea: { a: 1 }, cloth: { a: 1 } }],
      [1500, { mo: { x: 32 } }],
      [800, { mo: { l: [27, 34], over: "l", hy: 1 }, tea: { x: 27, y: 34 } }],
      [900, { tea: { down: 1 } }],
      [500, { mo: { l: [30, 29], grip: "r", hy: 0 } }],
      [300, { mo: { l: null, over: "" } }],
      [1100, { mo: { x: 48 } }],
      [600, { mo: { r: [55, 34], over: "r", hy: 1 } }],
      ...[0, 1, 2].flatMap(() => [[550, { mo: { r: [63, 34] } }], [550, { mo: { r: [55, 34] } }]]),
      [700, { mo: { r: D_(6, 2), over: "" } }],
      [2000, { mo: { hy: 1, face: 1 } }],
      [600, { mo: { hy: 0 } }],
      [1600, {}],
    ];
  }
  steps.push([700, { mo: { r: [44, 33], face: -1, hy: 1 } }], [600, { mo: { r: [46, 33] }, mat: { x: 34 } }], [600, { mo: { r: null, face: 1, hy: 0 } }]);
  let was = 50;
  kwBurning(p.n).slice().sort((a, b) => a - b).forEach((i) => {
    const x = Math.min(66, Math.max(50, 50 + i * 3 - 2)), cx = 60 + i * 3;
    steps.push([Math.max(350, Math.abs(x - was) * 80), { mo: { x, r: [cx + 1, 23], finger: 1 } }]);
    steps.push([500, { mo: { hy: 1 } }], [250, { mo: { hy: 0 } }]);
    was = x;
  });
  steps.push([900, { mo: { r: null, face: 0, finger: 0 } }], [2600, {}]);
  return steps;
}

function tableSteps(p) {
  if (p.again) {
    // the table is laid: the girl polishes the apples
    const steps = [
      [10, { gi: at(46, { y: 37, face: -1 }), fa: at(14, { face: 1 }), mo: at(68), gf: at(106, { pose: "sit", face: -1 }), cloth: { a: 1 }, apple: { a: 0, x: 34, y: 27 } }],
      [900, {}],
    ];
    for (let k = 0; k < 2; k++) {
      steps.push([700, { gi: { l: [36, 29] } }], [200, { apple: { a: 1 } }], [800, { gi: { l: [41, 29], r: [45, 29], hy: 1 }, apple: { x: 39, y: 27 } }]);
      for (let i = 0; i < 6; i++) steps.push([260, { gi: { r: [44 + (i % 2) * 3, 28 + (i % 2)] } }]);
      steps.push([800, { gi: { l: [36, 29], r: null, hy: 0 }, apple: { x: 34, y: 27 } }], [200, { apple: { a: 0 } }]);
      steps.push(...kwChat(["mo", "fa"], 700, 3));
    }
    return steps;
  }
  // the mother holds the holder under its two ends; the father walks along with the roll in his hand
  const carried = (x, y) => ({ mo: { x, y, l: [x - 10, y - 10], r: [x + 9, y - 10] }, holder: { x: x - 11, y: y - 18 } });
  const unroll = (x) => ({ fa: { x, r: [x + 8, 30] }, roll: { x: x + 7, y: 29 }, mat: { w: Math.max(2, x - 26) } });
  const held = carried(12, 45);
  return [
    [10, {
      mat: { a: 0, w: 2, x: 33 }, holder: { a: 0, ...held.holder }, cup: { a: 0, x: 92, y: 28 }, fruit: { a: 0, x: 6, y: 28 }, corn1: { a: 0, x: 6, y: 33 }, corn2: { a: 0, x: 19, y: 33 }, plant: { a: 1 },
      fa: at(27, { a: 0, face: 1, r: [35, 30], grip: "r" }), mo: at(12, { a: 0, face: 1, ...held.mo, grip: "lr" }), gf: at(99, { a: 0, face: -1, l: [95, 31], grip: "l" }),
      bo: at(11, { a: 0, face: 1, l: [7, 34], r: [15, 34], grip: "lr" }), gi: at(18, { a: 0, face: 1, l: [12, 37], r: [24, 37], grip: "lr" }), roll: { a: 0, x: 34, y: 29 },
    }],
    [900, { fa: { a: 1 }, mo: { a: 1 }, holder: { a: 1 }, gf: { a: 1 }, cup: { a: 1 }, roll: { a: 1 } }],
    [300, { mat: { a: 1 } }],
    [700, unroll(35)],
    [2400, unroll(91)],
    [300, { roll: { a: 0 } }],
    [500, { fa: { x: 86, r: null, face: -1, grip: "" } }],
    // she carries the holder over the table and sets it on the mat
    [2000, carried(70, 39)],
    [900, carried(70, 43)],
    [500, carried(70, 43)],
    [600, { mo: { y: 45, l: [60, 33], r: [79, 33] }, holder: { x: 59, y: 25 } }],
    [500, { mo: { l: null, r: null, face: 0, grip: "" } }],
    [800, { cup: { x: 93, y: 27 }, gf: { l: [96, 30] } }],
    [500, { gf: { l: null, grip: "" } }],
    [500, { bo: { a: 1 }, fruit: { a: 1 } }],
    [1500, { bo: { x: 27, y: 37, l: [28, 32], r: [36, 32] }, fruit: { x: 27, y: 25 } }],
    [500, { fruit: { y: 26 }, bo: { l: [28, 33], r: [36, 33] } }],
    [700, { bo: { x: 6, y: 45, l: null, r: null, grip: "" } }],
    // the girl with an ear in each arm
    [500, { gi: { a: 1 }, corn1: { a: 1 }, corn2: { a: 1 } }],
    [900, { gi: { x: 30, y: 37, l: [24, 29], r: [36, 29] }, corn1: { x: 18, y: 25 }, corn2: { x: 31, y: 25 } }],
    [1600, { gi: { x: 48, face: 0, l: [42, 29], r: [54, 29] }, corn1: { x: 36, y: 25 }, corn2: { x: 49, y: 25 }, mo: { x: 74 } }],
    [1100, { gi: { l: [43, 32] }, corn1: { x: 38, y: 29 } }],
    [700, {}],
    [1100, { gi: { r: [55, 30] }, corn2: { x: 52, y: 26 } }],
    [700, { gi: { r: null, hy: 1, face: 1 } }],
    [700, { gi: { r: [55, 29] } }],
    [800, { gi: { r: [51, 32] }, corn2: { x: 48, y: 29 } }],
    [500, { gi: { r: [52, 33] }, mark: "laid" }],
    [800, { gi: { l: null, r: null, hy: 0, face: 0, grip: "" } }],
    ...kwChat(["gf", "mo", "gi"], 800, 4),
  ];
}

function ownSteps() {
  const pat = (dy) => ({ l: [65, 17 + dy], r: [75, 17 - dy] });
  const steps = [[10, { gi: at(70, { y: 34, braid: 0, back: 1, face: -1 }), mo: at(46, { face: 1, r: [53, 27], grip: "r" }), comb: { a: 1 }, fa: at(8, { pose: "sit", face: 1 }), gf: at(106, { pose: "sit", face: -1 }) }], [800, {}]];
  for (let i = 0; i < 8; i++) steps.push([360, { gi: pat(i % 2 ? 2 : -1) }]);
  steps.push([700, { gi: { l: null, r: null, braid: 1 } }], [1000, {}]);
  steps.push([900, { mo: { r: [61, 21], hy: 0 } }], [700, {}]);
  for (let i = 0; i < 4; i++) steps.push([300, { gi: { hx: i % 2 ? 2 : -2 } }]);
  steps.push([400, { gi: { hx: 0 }, mo: { r: [53, 27] } }]);
  steps.push([800, { gi: { r: [72, 12] } }], [600, { gi: { r: [76, 19], braid: 0 } }], [800, {}]);
  steps.push([200, { gi: { r: null, braid: 1.3 } }], [200, { gi: { braid: 0.8 } }], [200, { gi: { braid: 1 } }]);
  steps.push([1100, { gi: { eyes: "up" } }], [200, { gi: { eyes: "open" } }]);
  for (let i = 0; i < 2; i++) steps.push([350, { gi: { hy: 3, eyes: "shut" } }], [350, { gi: { hy: 0, eyes: "open" } }]);
  steps.push([300, { comb: { a: 0 } }], [700, { mo: { r: null, grip: "" } }]);
  steps.push([800, { mo: { r: [49, 17] } }], [800, { mo: { strand: 1, r: [50, 12] } }], [500, { mo: { r: null, face: 1 } }]);
  steps.push([900, { gi: { back: 0, face: -1 }, mo: { hy: 2 } }], [400, { mo: { hy: 0 } }], [3200, {}]);
  return steps;
}

function chairSteps(p) {
  const k = (x, o = {}) => at(x, { pose: "kneel", z: 3, ...o });
  // the loose leg is the front one, on the left, clear of the holder
  const steps = [
    [10, { chair: { a: 1, x: 22, y: 25, loose: 1, tied: 0 }, string: { a: 0 }, fa: at(27, { l: [22, 29], r: [33, 39], z: 1 }), bo: at(52, { face: -1, z: 3, grip: "l", l: [46, 35] }), gi: at(100, { face: -1, z: 3 }), gf: at(7, { face: 1, z: 3 }), glue: { a: 1 }, mo: at(p.wx.hot ? 73 : 86) }],
    [1400, {}],
    [1200, { bo: k(41, { face: -1, l: [32, 43] }) }],
  ];
  for (let i = 0; i < 4; i++) steps.push([350, { bo: { l: [32, 42 + (i % 2) * 2] } }]);
  // back up, the bottle still in his hand, held low before him
  steps.push([900, { bo: { x: 54, pose: "stand", l: [54, 38] } }]);
  steps.push([1600, { gi: { x: 41 } }], [600, { gi: { pose: "kneel", l: [31, 41], r: [31, 43] } }]);
  steps.push([500, { chair: { loose: 0 }, gi: { hy: 1 } }]);
  // the grandfather, a white string between his hands, takes it round the leg
  steps.push([1400, { gf: k(21, { face: 1, l: [22, 37], r: [35, 36] }), string: { a: 1 } }]);
  steps.push([700, {}]);
  for (let i = 0; i < 8; i++) steps.push([350, { gf: { r: i % 2 ? [36, 39] : [33, 34], l: i % 2 ? [22, 36] : [24, 39] } }]);
  steps.push([300, { chair: { tied: 1 }, gf: { l: [23, 38], r: [34, 37] } }]);
  steps.push([2200, {}]); // all wait
  steps.push([700, { gf: { pose: "stand", l: null, r: null }, string: { a: 0 }, gi: { pose: "stand", x: 41, l: null, r: null, hy: 0 }, fa: { l: null, r: null } }]);
  steps.push([1400, { fa: { x: 5, face: 1 }, gf: { x: 30 }, gi: { x: 15, face: 1 } }]);
  steps.push([1100, { gf: { pose: "sit", face: 1, l: [26, 37], r: [36, 39], hy: 1 } }], [1200, {}], [500, { gf: { hy: 0 } }]);
  steps.push([500, { gf: { lift: 1, r: [37, 34] } }], [1500, {}], [500, { gf: { lift: 0 } }], [600, {}], [500, { gf: { lift: 2 } }], [1500, {}], [500, { gf: { lift: 0, r: [36, 39] } }]);
  steps.push([900, { gf: { talk: 1 }, gi: { face: 1 }, bo: { face: -1 } }], [900, { gf: { talk: 0 } }]);
  return steps;
}
function coinsSteps(p) {
  const c = (at_) => ({ coins: { a: 1, at: at_ } });
  const rows = KW_COINS_ROWS, heaps = rows.map((_, i) => (i < 5 ? kwHeap(34, i) : kwHeap(53, i)));
  const lent = heaps.map((q, i) => (i < 3 ? kwHeap(53, i + 2) : q));
  const back = lent.map((q, i) => (i >= 5 && i < 7 ? kwHeap(34, i) : q));
  const mid = rows.map((_, i) => kwHeap(43, i));
  return [
    [10, { bo: at(27, { y: 39, face: 1, l: [25, 29], r: [31, 29] }), gi: at(55, { y: 36, face: -1 }), fruit: { a: 0 }, jar: { a: 1, x: 24, y: 25, tip: 0 }, mo: at(p.wx.hot ? 73 : 86), gf: at(108, { pose: "sit", face: -1 }) }],
    [1200, {}],
    [800, { jar: { tip: 1, x: 27, y: 25 }, bo: { l: [28, 27], r: [34, 29] }, coins: { a: 1, at: KW_COINS_JAR.map(() => [34, 30]) } }],
    [900, c(rows.map((q) => [36 + (q[0] % 4), 34]))],
    [800, { jar: { tip: 0, x: 23, y: 27 }, bo: { l: [25, 31], r: null }, gi: { r: [55, 33] } }],
    [700, { bo: { l: null, r: [33, 33] } }],
    [900, { ...c(rows.map((q, i) => (i % 2 ? q : [36 + (q[0] % 4), 34]))), bo: { r: [35, 34] }, gi: { l: [53, 33] } }],
    [900, { ...c(rows), bo: { r: [36, 33] }, gi: { l: [50, 35] } }],
    [1400, { bo: { r: null, hy: 1 }, gi: { l: null, hy: 1 } }],
    [1100, { ...c(heaps), bo: { r: [37, 36], l: [29, 34] }, gi: { l: [51, 35], r: [60, 35] } }],
    [500, { bo: { r: null, l: null, hy: 0 }, gi: { l: null, r: null, hy: 0 } }],
    [900, { bo: { face: 0, hy: 1 } }],
    [900, { bo: { face: 1, hy: 0 } }],
    [400, { bo: { r: [36, 35] } }],
    [1200, { ...c(lent), bo: { r: [41, 35] } }],
    [700, { bo: { r: null }, gi: { l: [55, 35], eyes: "up" } }],
    [1200, { ...c(back), gi: { l: [44, 35], eyes: "open" } }],
    [700, { gi: { l: null, talk: 0 }, bo: { hy: 1 }, mo: { face: -1 } }],
    [600, { bo: { hy: 0, l: [31, 35], r: [37, 35] }, gi: { l: [50, 35], r: [57, 35] } }],
    [1100, { ...c(mid), bo: { l: [38, 35], r: [43, 35] }, gi: { l: [48, 35], r: [52, 35] } }],
    [1100, { jar: { x: 40, y: 26 }, bo: { l: [40, 29], r: [45, 28] } }],
    [1100, { ...c(mid.map(() => [43, 29])), gi: { l: [46, 31], r: [48, 33] } }],
    [300, { coins: { a: 0 } }],
    [1000, { jar: { x: 34, y: 26 }, bo: { l: [34, 30], r: [39, 29], talk: 1 }, gi: { l: null, r: null } }],
    [900, { bo: { talk: 0 }, gi: { talk: 1 } }],
    [900, { gi: { talk: 0 } }],
  ];
}

function lessonSteps(p) {
  const tie = (len) => ({ tie: { a: 1, len } }), hands = { r: [42, 31], l: [42, 34] };
  return [
    [10, { gf: at(49, { face: -1, l: [41, 31], z: 3 }), bo: at(37, { face: 1, z: 3 }), tie: { a: 1, len: 3 }, mo: at(p.wx.hot ? 73 : 88), fa: at(108, { pose: "sit", face: -1 }) }],
    [900, {}],
    // far too long
    [700, { gf: { r: [43, 30], l: [40, 32], talk: 1 }, bo: { r: [39, 34] } }],
    [800, { ...tie(19), gf: { l: [41, 36] }, bo: { r: [39, 38] } }],
    [1500, { gf: { l: null, r: null, talk: 0 }, bo: { hy: 2, eyes: "open" } }],
    // far too short
    [700, { gf: { r: [43, 30], l: [40, 32] }, bo: { hy: 0 } }],
    [800, { ...tie(1), gf: { l: [40, 30] } }],
    [1500, { gf: { l: null, r: null, hx: 1 }, bo: { hy: 2, r: null, eyes: "shut" } }],
    // right
    [700, { gf: { ...hands, hx: 0 }, bo: { hy: 0, eyes: "open", r: [40, 33], l: [35, 33] } }],
    [900, { ...tie(5), gf: { l: [41, 33] } }],
    [900, { gf: { l: null, r: null, talk: 1 }, bo: { l: null, r: null } }],
    [700, { bo: { hy: 2 }, gf: { talk: 0, hy: 2 } }], [400, { bo: { hy: 0 }, gf: { hy: 0 } }],
    // the ribbon
    [10, { gi: at(5, { a: 0, face: 1, z: 3, r: [11, 35], grip: "r" }), ribbon: { a: 0, x: 9, y: 34 } }],
    [700, { gi: { a: 1 }, ribbon: { a: 1 } }],
    [2000, { gi: { x: 22, r: [28, 35] }, ribbon: { x: 29, y: 34 }, bo: { face: -1 } }],
    [700, { bo: { pose: "kneel", x: 37, hy: 1 } }],
    [700, { bo: { l: [29, 36], r: [34, 35], grip: "lr" } }],
    [600, { bo: { l: [30, 33], r: [32, 37] }, gi: { r: [29, 36] } }],
    [600, { bo: { l: [29, 37], r: [34, 34] }, ribbon: { bow: 0.5 } }],
    [600, { bo: { l: [30, 35], r: [33, 35] }, gi: { r: [28, 34] } }],
    [500, { ribbon: { bow: 1 }, bo: { l: [28, 36] } }],
    [900, { bo: { l: null, r: null, grip: "" }, gi: { r: null, hy: 1, grip: "" } }],
    [1600, { gi: { talk: 1, hy: 0 }, bo: { hy: 0 } }],
    [900, { gi: { talk: 0 } }],
  ];
}

function drumSteps(p) {
  const tap = (k, x, y) => [[220, { [k]: { l: [x, y - 3] } }], [180, { [k]: { l: [x, y] } }], [250, { [k]: { l: [x, y - 3] } }]];
  // both carry their dish at the chest, walking behind the table (the boy stands where the table lifts him), and set it left of the holder
  const grips = () => ({ l: D_(-3, 0), r: D_(3, 0), carry: 1 });
  const dish = (k, d, x) => ({ [k]: { x, ...grips() }, [d]: { x: x - 6, y: k === "bo" ? 22 : 26 } });
  return [
    [10, { ym: at(124, { a: 0, face: -1, l: D_(-9, 3), r: D_(-5, 8), z: 3 }), gi: at(94, { a: 1, face: 1, z: 3 }), drum: { a: 0, x: 111, y: 30 }, mo: at(p.wx.hot ? 12 : 20), fa: { a: 0 }, bo: { a: 0 }, dishes: { a: 0 } }],
    [700, { ym: { a: 1 }, drum: { a: 1 } }],
    [1700, { ym: { x: 122, l: [116, 34], r: [121, 36] }, drum: { x: 108, y: 33 } }],
    [500, { ym: { l: null, r: null } }],
    [1200, { gi: { x: 101, hx: 7, hy: -2, eyes: "shut", r: [108, 38] } }],
    [900, { ym: { l: [115, 29] } }],
    ...tap("ym", 115, 31), [200, { gi: { eyes: "wide" } }], [900, {}], ...tap("ym", 115, 31), [500, {}],
    // she sits down beside the drum and taps back with her palm on the skin
    [800, { gi: { x: 101, pose: "sit", hx: 0, hy: 0, eyes: "open", r: [108, 34] }, ym: { l: [116, 29] } }],
    ...[0, 1, 2].flatMap(() => [[350, { gi: { r: [109, 26] } }], [200, { gi: { r: [110, 31] } }], [450, {}]]),
    // the dishes, past them to the table, in the beat
    [10, { fa: at(123, { a: 0, face: -1, ...grips() }), dishA: { a: 0, x: 117, y: 26 } }],
    [500, { fa: { a: 1 }, dishA: { a: 1 }, ym: { l: [113, 32] }, note: 1 }],
    ...[108, 94, 80, 66, 52].flatMap((x, i) => [[560, { ...dish("fa", "dishA", x), ym: { l: [113, i % 2 ? 33 : 28] }, gi: { r: [110, i % 2 ? 27 : 31], hy: i % 2 } }]]),
    [10, { bo: at(123, { a: 0, y: 37, face: -1, ...grips() }), dishB: { a: 0, x: 117, y: 22 } }],
    [400, { bo: { a: 1 }, dishB: { a: 1 } }],
    [800, { fa: { x: 40, l: [36, 34], r: [44, 34], carry: 0, over: "lr" }, dishA: { x: 35, y: 33 }, ym: { l: [113, 28] } }],
    [500, { fa: { l: [36, 30], r: [44, 30] }, ...dish("bo", "dishB", 110), ym: { l: [113, 33] } }],
    [10, { fa: { l: null, r: null, over: "" } }],
    ...[96, 82, 68].flatMap((x, i) => [[600, { ...dish("bo", "dishB", x), ym: { l: [113, i % 2 ? 33 : 28] }, gi: { r: [110, i % 2 ? 27 : 31], hy: i % 2 } }]]),
    [800, { bo: { x: 53, l: [49, 34], r: [57, 34], carry: 0, over: "lr" }, dishB: { x: 47, y: 33 } }],
    [500, { bo: { l: [49, 28], r: [57, 28] } }],
    [700, { bo: { l: null, r: null, face: 1, over: "" }, ym: { l: null }, gi: { r: null, hy: 0, talk: 1 } }],
    [800, { gi: { talk: 0 } }],
  ];
}

// the evening: the cup, then (the first time) the day's candle from the grandfather's knee, then the talk
function candleSteps(p) {
  const kid = p.child, other = kid === "gi" ? "bo" : "gi", c = KW_CAST[kid];
  const n = p.n, own = KW_ORDER[n - 1], tip = [61 + own * 3, 23];
  const knee = { x: 97, y: 41 - (kid === "bo" ? 1 : 0), pose: "knee", face: -1, z: 4 };
  const otherAt = other === "bo" ? at(10, { face: 1 }) : at(46, { y: 37, face: 1 });
  const steps = [
    [10, {
      beat: 1, pour: 0, fa: at(p.wx.hot ? 36 : 30, { face: 1 }), mo: at(other === "gi" ? 10 : 47, { face: 1 }), [other]: otherAt, gf: at(99, { face: -1, z: 0 }),
      [kid]: at(p.mid ? 112 : 116, { face: -1, z: 4 }), match: { a: 0 }, au: { a: 0 }, ym: { a: 0 },
    }],
    [3200, {}],
    // the cup, in both hands, over the bowl of earth (never near his mouth)
    [700, { beat: 2, gf: { l: [93, 31], r: [98, 31], hy: 1 } }],
    [900, { cup: { x: 91, y: 26 }, gf: { l: [91, 30], r: [96, 29] } }],
    [800, { cup: { x: 88, y: 25, tip: 1 }, gf: { l: [89, 28], r: [93, 27] } }],
    [2400, { pour: 1 }],
    [700, { pour: 0, cup: { x: 91, y: 26, tip: 0 }, gf: { l: [91, 30], r: [96, 29] } }],
    [800, { cup: { x: 93, y: 27 }, gf: { l: [93, 31], r: [98, 31], hy: 0 } }],
    [500, { gf: { l: null, r: null } }],
    // to the chair at the table's end, the child to his knee
    [900, { gf: { x: 108, z: 2, face: -1 }, [kid]: { x: p.mid ? 113 : 118 } }],
    [500, { gf: { pose: "sit" } }],
    [900, { [kid]: { ...knee }, gf: { l: [99, 37] } }],
  ];
  if (p.light) {
    const hand = [tip[0] + Math.min(14, 90 - tip[0]), 27];
    steps.push(
      [10, { beat: 3, match: { a: 0, x: 92, y: 31, tx: 80, ty: 24, flame: 0 }, [kid]: { l: [92, 31] } }],
      [500, { match: { a: 1, flame: 1 } }],
      [900, {}],
      [1400, { match: { x: hand[0], y: hand[1], tx: tip[0], ty: tip[1] }, [kid]: { l: hand, hy: 1 }, gf: { r: [hand[0] + 4, hand[1] + 2] } }],
      [800, {}],
      [200, { lit: n, mark: "lit" }],
      [800, {}],
      [800, { match: { x: 92, y: 31, tx: 82, ty: 27 }, [kid]: { l: [92, 31], hy: 0 }, gf: { r: null } }],
      [300, { match: { flame: 2 } }], [250, { match: { tx: 83, ty: 23 } }], [250, { match: { tx: 81, ty: 29 } }], [300, { match: { flame: 0, tx: 83, ty: 26 } }],
      // the grandfather takes the match into his cardigan pocket
      [700, { match: { x: 100, y: 35, tx: 92, ty: 33 }, [kid]: { l: [97, 34] }, gf: { r: [100, 35] } }],
      [500, { match: { x: 108, y: 37, tx: 105, ty: 35 }, gf: { r: [108, 37] } }],
      [300, { match: { a: 0 } }],
      [300, { gf: { r: null }, [kid]: { l: null } }],
    );
  }
  const talk = (k, ms, o = {}) => {
    const q = { fa: { talk: 0, r: null, hy: 0 }, mo: { talk: 0, r: null, hy: 0 }, [kid]: { talk: 0, hy: 0 }, gf: { hy: 0 }, [other]: { talk: 0 } };
    q[k] = { ...q[k], talk: 1, ...o };
    return [ms, { beat: 4, ...q }];
  };
  const speak = (k, ms, hx, hy) => [talk(k, ms / 2, { r: D_(hx, hy) }), talk(k, ms / 2, { r: D_(hx + 2, hy - 4) })];
  steps.push(...speak("fa", 1800, 8, 1), ...speak("mo", 1800, 8, 2), talk(kid, 1500, { r: [88, 26], hy: -1 }), talk("gf", 1400, { hy: 1 }), ...speak("mo", 1400, 8, 1));
  steps.push([1500, { mo: { talk: 0, r: null }, gf: { talk: 0 }, [kid]: { talk: 0 } }]);
  if (!p.light) steps.push(...speak("fa", 1800, 8, 1), ...speak("mo", 1800, 8, 2), [1200, { fa: { talk: 0, r: null }, mo: { talk: 0, r: null } }]);
  return steps;
}

function feastSteps(p) {
  const mx = p.wx.hot ? 35 : 27, bx = p.wx.hot ? 44 : 41;
  // from the left: the grandfather on the mended chair, the mother, the boy, the girl; past the holder the father and the aunt; the young man at the drum
  const dance = (k, x, i) => ({ [k]: { x: x + (i % 2 ? 2 : -2), l: D_(-9, i % 2 ? -10 : 5), r: D_(9, i % 2 ? 5 : -10), lift: 1 + (i % 2), hy: i % 2 } });
  const drum = (i) => ({ ym: { l: [110, i % 2 ? 33 : 28], r: [116, i % 2 ? 28 : 33] } });
  const steps = [[10, {
    beat: 1, note: 1, drum: { a: 1, x: 108, y: 33 }, ym: at(121, { face: -1, z: 3 }), mo: at(mx), bo: at(bx), gi: at(53, { y: 37 }),
    fa: at(87), au: at(105), gf: at(12, { pose: "sit", face: 1, z: 3 }), chair: { a: 1, x: 6, y: 25, loose: 0, tied: 0 }, sheet: { a: 0 },
  }]];
  for (let i = 0; i < 22; i++) steps.push([500, { ...dance("mo", mx, i), ...dance("au", 105, i + 1), ...drum(i), fa: { hy: i % 2 }, bo: { hy: (i + 1) % 2 } }]);
  // the poem: the boy stands up
  const still = { l: null, r: null, lift: 0, hy: 0 };
  steps.push([1200, { beat: 2, note: 0, ym: { l: null, r: null }, mo: { x: mx, face: 1, ...still }, au: { x: 105, face: -1, ...still }, fa: { face: -1, hy: 0 }, gi: { face: -1 }, bo: { hy: 0 } }]);
  steps.push([900, {}], [900, { bo: { y: 37, face: 0 } }]);
  steps.push([700, { bo: { l: [bx - 5, 31], r: [bx + 3, 31] }, sheet: { a: 1 } }]);
  for (let i = 0; i < 9; i++) steps.push([450, { bo: { talk: i % 2, hy: i % 3 ? 1 : 0 } }]);
  steps.push([1500, { beat: 2.5, bo: { talk: 0, eyes: "up", hy: -1, r: [bx + 4, 25], l: [bx - 4, 31] } }], [700, { bo: { hx: 2 } }], [700, { bo: { hx: -2 } }]);
  for (let i = 0; i < 8; i++) steps.push([350, { gf: { talk: i % 2, hx: 3, hy: i % 2 }, bo: { hx: -2, eyes: "open", face: -1, r: [bx + 3, 32], hy: 0 } }]);
  steps.push([300, { gf: { talk: 0, hx: 0, hy: 0 }, bo: { hx: 0, face: 0 } }]);
  for (let i = 0; i < 9; i++) steps.push([450, { bo: { talk: i % 2, hy: i % 3 ? 1 : 0 } }]);
  steps.push([600, { bo: { talk: 0, hy: 2 } }]);
  // all clap, hands meeting and parting
  const clap = (k, open) => {
    const dy = k === "gi" || k === "bo" ? 4 : 1;
    return { [k]: { l: D_(open ? -4 : 3, dy), r: D_(open ? 4 : -3, dy), grip: "lr" } };
  };
  const all = (open) => ({ ...clap("mo", open), ...clap("au", open), ...clap("fa", open), ...clap("gi", open), ...clap("gf", open), ...clap("bo", open), ...clap("ym", open) });
  steps.push([700, { beat: 3, sheet: { a: 0 }, bo: { hy: 0 }, ...all(true) }]);
  for (let i = 0; i < 6; i++) steps.push([250, all(false)], [200, {}], [250, all(true)], [200, {}]);
  // the drum again; the grandfather gets up, the girl comes round the end of the table to him
  steps.push([900, { note: 1, ...drum(0), gf: { pose: "stand", x: 9, l: null, r: null, grip: "" }, gi: { x: 21, y: 45, face: -1, l: null, r: null, grip: "" }, bo: { l: null, r: null }, fa: { l: null, r: null }, mo: { x: 53, face: -1, l: null, r: null }, au: { l: null, r: null }, ym: { grip: "" } }]);
  steps.push([400, { gi: { x: 28, z: 3 } }]);
  for (let i = 0; i < 16; i++) {
    const t = i % 2 ? 2 : -2;
    steps.push([450, {
      ...drum(i), gf: { x: 10 + t / 2, face: 1, l: D_(-7, i % 2 ? -4 : 1), r: [20 + t, 35], lift: 1 + (i % 2), hy: i % 2 }, gi: { x: 28 + t, l: [20 + t, 35], r: D_(8, i % 2 ? -5 : 0), lift: 2 - (i % 2), hy: (i + 1) % 2 },
      ...clap("mo", i % 2), ...clap("au", !(i % 2)), ...clap("fa", i % 2), ...clap("bo", !(i % 2)),
    }]);
  }
  return steps;
}

function giftSteps() {
  const sitting = (x, o) => at(x, { pose: "kneel", z: 3, ...o });
  const steps = [
    [10, { mo: at(92, { face: -1, z: 3, grip: "l" }), bo: sitting(33, { face: 1, grip: "lr" }), gi: sitting(54, { face: 1, grip: "lr" }), red: { a: 1, x: 70, y: 39 }, green: { a: 1, x: 80, y: 39 }, book: { a: 0, open: 0 }, toy: { a: 0 }, paper: { a: 0 }, gf: at(112, { pose: "sit", face: -1 }), fa: at(14, { face: 1 }) }],
    [1000, {}],
    [900, { mo: { pose: "kneel", l: [88, 42], hy: 1 } }],
    // the green one first: to the girl, who passes it on to her brother
    [700, { mo: { l: [86, 41] } }],
    [900, { green: { x: 66, y: 38 }, mo: { l: [73, 40] } }],
    [500, { gi: { r: [66, 40] } }],
    [400, { mo: { l: [86, 41] } }],
    [900, { green: { x: 44, y: 38 }, gi: { r: [51, 40], face: -1 } }],
    [500, { bo: { r: [44, 40] } }],
    [300, { gi: { r: null, face: 1 } }],
    [900, { green: { x: 35, y: 39 }, bo: { l: [35, 41], r: [42, 41] } }],
    // then hers
    [700, { mo: { l: [76, 41] } }],
    [800, { red: { x: 66, y: 38 }, mo: { l: [73, 40] } }],
    [400, { gi: { r: [66, 40] } }],
    [500, { mo: { l: null, hy: 0 } }],
    [900, { red: { x: 53, y: 38 }, gi: { r: [60, 40] } }],
    [400, { gi: { l: [54, 41] } }],
    // the girl shakes hers and listens
    [600, { red: { x: 62, y: 37 }, gi: { l: [62, 41], r: [68, 40], hx: 2, eyes: "shut" } }],
  ];
  for (let i = 0; i < 8; i++) steps.push([200, { red: { x: 62 + (i % 2) * 3, y: 37 + (i % 2) }, gi: { l: [62 + (i % 2) * 3, 41], r: [68 + (i % 2) * 3, 40] } }]);
  steps.push([600, { red: { x: 53, y: 38 }, gi: { l: [54, 42], r: [60, 41], hx: 0, eyes: "open" } }]);
  // opened: the paper comes away, the book; then her brother's drum
  steps.push([700, { gi: { r: [61, 38] }, red: { a: 0.5 } }], [700, { red: { a: 0 }, paper: { a: 1 }, book: { a: 1, x: 53, y: 39 }, gi: { r: [60, 42], eyes: "wide" } }], [900, { gi: { eyes: "open" } }]);
  steps.push([900, { bo: { hy: 1 }, green: { a: 0.5 } }], [700, { green: { a: 0 }, paper: { a: 2 }, toy: { a: 1, x: 36, y: 38 }, bo: { eyes: "wide", hy: 0 } }], [800, { bo: { eyes: "open" } }]);
  // she reads and turns the pages, he drums with two fingers
  steps.push([900, { toy: { x: 41, y: 38 }, bo: { l: [41, 42], r: [46, 37], grip: "" }, book: { x: 50, y: 41, open: 1 }, gi: { l: [51, 44], r: [62, 44], face: -1, hy: 1 } }]);
  let beat = 0;
  const step = (ms, book, hand, gi = {}) => {
    beat += 1;
    steps.push([ms, { book, gi: { r: hand, talk: beat % 2, ...gi }, bo: { r: [45 + (beat % 2) * 3, beat % 2 ? 37 : 40], hy: beat % 4 < 2 ? 0 : 1 } }]);
  };
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < 3; k++) step(330, { turn: 0 }, [62, 44], { face: i > 2 ? -1 : 0 });
    step(300, { turn: 0.02 }, [62, 42]);
    step(450, { turn: 0.5 }, [57, 36]);
    step(150, { turn: 0.5 }, [57, 36]);
    step(450, { turn: 0.98 }, [50, 42]);
    step(150, { turn: 0 }, [51, 43]);
  }
  steps.push([600, { gi: { talk: 0 } }]);
  return steps;
}

// on a narrow card the other day's scenes are the grandfather and the girl talking at the table
function sitSteps() {
  return [[10, { gf: at(100, { pose: "sit", face: -1 }), gi: at(48, { y: 37, face: 1 }) }], ...kwChat(["gf", "gi"], 900, 14)];
}

const KW_SCRIPTS = { quiet: quietSteps, table: tableSteps, own: ownSteps, chair: chairSteps, coins: coinsSteps, lesson: lessonSteps, drum: drumSteps, candle: candleSteps, feast: feastSteps, gifts: giftSteps };
const KW_MID = ["gf", "gi"];
function stepsFor(p, mode = "wide") {
  if (mode !== "mid") return KW_SCRIPTS[p.scene](p);
  if (p.scene === "candle") return candleSteps({ ...p, child: "gi", mid: true });
  return sitSteps();
}

// ---- painting
const KW_W = 130, KW_H = 46;
const MODES = { wide: { W: KW_W, ox: 0, min: 260 }, mid: { W: 100, ox: -20, min: 200 } };
const kwRgb = {};
const rgbOf = (hex, shade) => {
  const key = hex + shade;
  if (!kwRgb[key]) kwRgb[key] = `rgb(${SF.hex2rgb(hex).map((v, i) => Math.round(v * (1 - shade) + [20, 22, 48][i] * shade)).join()})`;
  return kwRgb[key];
};
// a layer: pixels [x, y, colour] kept by place; put() paints it with the outline round it
function layer() {
  const m = new Map();
  const P = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (c) m.set(x + y * 1000, [x, y, c.length === 1 ? KW_PAL[c] : c]); };
  const R = (x, y, w, h, c) => { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(x + i, y + j, c); };
  const L = (x0, y0, x1, y1, c, t = 1) => {
    const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= n; i++) R(lerp(x0, x1, i / n), lerp(y0, y1, i / n), t, t, c);
  };
  const rows = (art, x, y) => art.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== ".") P(Math.round(x) + i, Math.round(y) + j, row[i]); });
  return { m, P, R, L, rows };
}
function put(g, l, o = {}) {
  const shade = o.shade || 0, alpha = o.a == null ? 1 : Math.max(0, Math.min(1, o.a)), ox = o.ox || 0;
  if (!alpha) return;
  g.globalAlpha = alpha;
  if (o.ring !== false) {
    g.fillStyle = rgbOf(o.line || "#2b1d18", shade);
    const done = new Set();
    for (const [x, y] of l.m.values()) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const k = x + dx + (y + dy) * 1000;
      if (!l.m.has(k) && !done.has(k)) { done.add(k); g.fillRect(x + dx + ox, y + dy, 1, 1); }
    }
  }
  for (const [x, y, c] of l.m.values()) { g.fillStyle = rgbOf(c, shade); g.fillRect(x + ox, y, 1, 1); }
  g.globalAlpha = 1;
}
const darker = (hex, f = 0.55) => `#${SF.hex2rgb(hex).map((v) => Math.round(v * f).toString(16).padStart(2, "0")).join("")}`;

// the head: 10 × 9 (a child's 10 × 8), its features drawn by where it looks
function head(l, k, a, x0, y0) {
  const c = KW_CAST[k], s = c.skin, H = c.hair, kid = c.kid, f = a.face;
  const shape = kid ? [[2, 6], [1, 8], [0, 10], [0, 10], [0, 10], [1, 8], [1, 8], [3, 4]] : [[3, 4], [1, 8], [1, 8], [0, 10], [0, 10], [1, 8], [1, 8], [2, 6], [3, 4]];
  shape.forEach(([i, w], j) => l.R(x0 + i, y0 + j, w, 1, s));
  const down = a.hy >= 2 ? 1 : 0, up = a.eyes === "up" ? -1 : 0, ey = y0 + (kid ? 3 : 4) + down + up, my = y0 + (kid ? 6 : 6) + down;
  const e1 = x0 + 3 + f * 2 - (f > 0 ? 0 : 0), e2 = x0 + 6 + f * 2 - (f > 0 ? 1 : 0) + (f < 0 ? 1 : 0);
  // hair
  if (c.style === "bald") {
    l.P(x0 + 4, y0 + 1, "#a8704e"); l.P(x0 + 3, y0 + 2, "#a8704e");
    l.R(x0, y0 + 3, 1, 3, H); l.R(x0 + 9, y0 + 3, 1, 3, H);
  } else if (c.style === "puff") {
    [[2, 6], [1, 8], [0, 10], [0, 10], [1, 8]].forEach(([i, w], j) => l.R(x0 + i, y0 - 5 + j, w, 1, H));
    l.R(x0 + 2, y0, 6, 1, "#d9577e"); l.R(x0 + 1, y0 + 1, 8, 1, H); l.R(x0 + 1, y0 + 2, 1, 2, H); l.R(x0 + 8, y0 + 2, 1, 2, H);
  } else if (c.style === "short") {
    l.R(x0 + 2, y0 - 1, 6, 1, H); l.R(x0 + 1, y0, 8, 2, H); l.R(x0 + 1, y0 + 2, 1, 2, H); l.R(x0 + 8, y0 + 2, 1, 2, H);
  } else if (c.style === "top") {
    l.R(x0 + 2, y0 - 3, 6, 1, H); l.R(x0 + 1, y0 - 2, 8, 3, H); l.R(x0 + 1, y0 + 1, 1, 2, H); l.R(x0 + 8, y0 + 1, 1, 2, H);
  } else if (c.style === "twists") {
    for (let i = 1; i <= 8; i += 2) l.R(x0 + i, y0 - 2, 1, 2, H);
    l.R(x0 + 1, y0, 8, 2, H); l.P(x0, y0 + 1, H); l.P(x0 + 9, y0 + 1, H); l.P(x0 + 3, y0 + 2, H); l.P(x0 + 6, y0 + 2, H);
  } else if (c.style === "curls") {
    for (let i = 1; i <= 8; i++) l.P(x0 + i, y0 - (i % 2 ? 2 : 1), H);
    l.R(x0 + 1, y0 - 1, 8, 3, H); l.R(x0, y0 + 1, 2, 4, H); l.R(x0 + 8, y0 + 1, 2, 4, H); l.P(x0 + 1, y0 + 1, "#7f7c7a"); l.P(x0 + 4, y0, "#7f7c7a"); l.P(x0 + 7, y0 - 1, "#7f7c7a"); l.P(x0 + 9, y0 + 3, "#7f7c7a");
  } else if (c.style === "braids") {
    l.R(x0 + 2, y0 - 1, 6, 1, H); l.R(x0 + 1, y0, 8, 2, H); l.P(x0 + 4, y0, s);
    ["r", "u", "w"].forEach((b, i) => {
      const bx = [x0 - 1, x0, x0 + 9][i], bx2 = i === 2 ? x0 + 10 : bx;
      const len = [7, 8, 7][i] - (i === 1 ? 0 : 0);
      for (let j = 1; j < len; j += 1) { if (i === 1 && j < 5) l.P(x0, y0 + j, H); else if (i !== 1) l.P(j % 2 ? bx : bx2, y0 + j, H); }
      l.P(i === 1 ? x0 : bx, y0 + len, b === "w" ? "y" : b);
    });
  }
  if (a.back) {
    // three-quarters from behind: the hair, the parting, a little cheek on the side she is turned to
    shape.forEach(([i, w], j) => l.R(x0 + i, y0 + j, w, 1, H));
    for (let j = 1; j < 5; j++) l.P(x0 + 5, y0 + j, s);
    l.R(f < 0 ? x0 : x0 + 8, y0 + 4, 2, 2, s); l.R(f < 0 ? x0 + 1 : x0 + 7, y0 + 6, 2, 1, s); l.R(x0 + 4, y0 + 7, 2, 1, s);
    return;
  }
  // eyes and mouth on every face
  const dark = "#0d0705", white = "#f3e9df";
  for (const [x, side] of [[e1, -1], [e2, 1]]) {
    if (a.eyes === "shut") { l.P(x, ey, dark); l.P(x + side, ey, dark); continue; }
    l.P(x, ey, dark); if (f === 0 || side === f) l.P(x + side, ey, white);
    if (a.eyes === "wide") { l.P(x, ey - 1, white); l.P(x + side, ey - 1, white); }
  }
  if (c.glasses) {
    for (const x of [e1 - 1, e2]) { l.R(x, ey - 1, 2, 1, "#20262e"); l.R(x, ey + 1, 2, 1, "#20262e"); }
    l.P(e1 - 2, ey, "#20262e"); l.P(e2 + 2, ey, "#20262e"); l.P(x0 + 4 + f * 2, ey, "#20262e"); l.P(x0 + 5 + f * 2, ey, "#20262e");
  }
  const mx = x0 + 4 + f * 2;
  if (c.style === "bald") {
    // the short white beard round the chin, the small mouth its own
    l.R(x0 + 1, y0 + 6, 8, 2, H); l.R(x0 + 2, y0 + 8, 6, 1, H); l.P(x0 + 1, y0 + 5, H); l.P(x0 + 8, y0 + 5, H);
  }
  const lip = "#c2706a";
  l.R(mx, my, 2, 1, lip);
  if (a.talk) l.R(mx, my + 1, 2, 1, "#3a1512");
}
// one arm: a sleeve from the shoulder, a hand of 2 × 2
function arm(g, k, a, side, wx, o) {
  const c = KW_CAST[k], l = layer(), s = kwShoulder(k, a, side), h = kwHandAt(k, a, side);
  const rest = a[side] == null, sleeve = KW_PAL[c.c], short = wx.hot;
  const sx = side === "l" ? s[0] : s[0], mx = lerp(sx, h[0], 0.45), my = lerp(s[1], h[1], 0.45);
  if (short) { l.L(sx, s[1], mx, my, sleeve, 2); l.L(mx, my, h[0], h[1], c.skin, 2); } else l.L(sx, s[1], h[0], h[1], sleeve, 2);
  l.R(h[0] - (rest ? 0 : 0.5), h[1], 2, 2, c.skin);
  if (a.finger && side === "r") l.R(h[0] + 1, h[1] - 2, 1, 2, c.skin);
  put(g, l, { ...o, line: "#3a2418" });
}
function person(g, k, a, S, wx, o) {
  const c = KW_CAST[k], x = Math.round(a.x), y = Math.round(a.y), shade = o.shade, al = a.a;
  if (al <= 0) return;
  const O = { ox: o.ox, shade, a: al };
  const low = a.pose === "kneel" ? 5 : a.pose === "floor" ? 7 : 0;
  const seat = a.pose === "sit" || (a.pose === "knee" && !c.kid) ? 4 : 0;
  const top = y - c.h + low + seat, hh = c.kid ? 8 : 9, ty = top + hh, th = c.kid ? (c.dress ? 7 : 8) : 10, hip = ty + th;
  const l = layer(), f = a.face || 1;
  if ((a.pose === "sit" && !(k === "gf" && S.chair && S.chair.a)) || a.pose === "knee" && !c.kid) { const st = layer(); st.R(x - 5, 41, 11, 2, "F"); st.R(x - 4, 43, 2, 2, "J"); st.R(x + 3, 43, 2, 2, "J"); put(g, st, O); }
  // legs
  const pants = KW_PAL[c.legs], shoe = "#2a1c16", sock = wx.freezing ? "#f4efe2" : null;
  const leg = c.dress ? c.skin : pants, lift = a.lift || 0;
  if (a.pose === "stand") {
    for (const [i, lx] of [[1, x - 3], [2, x + 1]]) {
      const up = lift === i || (a.walk && ((Math.floor(a.x / 3) % 2) + 1) === i) ? 1 : 0;
      l.R(lx, hip, 3, y - hip - 1 - up, leg);
      if (c.dress || sock) l.R(lx - (sock ? 0 : 0), y - (sock ? 4 : 3) - up, 3, sock ? 3 : 2, sock || "#f4efe2");
      l.R(lx + (f > 0 ? 0 : -1), y - 1 - up, 4, 1, shoe);
    }
  } else if (a.pose === "sit") {
    const kx = x + f * 7;
    for (const [i, dy] of [[1, 0], [2, 1]]) {
      const up = lift === i, knee = kx + (i === 2 ? -f * 2 : 0);
      l.R(Math.min(x - 2, kx), hip - 1 + dy - (up ? 1 : 0), Math.abs(kx - x) + 3, 2, leg);
      if (up) { l.L(knee, hip + dy - 1, knee + f * 9, hip - 5, leg, 2); l.R(knee + f * 9 - (f < 0 ? 1 : 0), hip - 7, 3, 4, shoe); }
      else { l.L(knee, hip + dy, knee, y - 2, leg, 2); l.R(knee - (f < 0 ? 1 : 0), y - 1, 3, 1, shoe); }
    }
  } else if (a.pose === "knee") {
    l.R(x + (f > 0 ? 0 : -5), hip - 1, 6, 2, leg); l.R(x + f * 5, hip, 2, 4, leg); l.R(x + f * 5 - (f < 0 ? 1 : 0), hip + 4, 3, 1, shoe);
  } else if (a.pose === "kneel") {
    l.R(x - 3, hip, 7, Math.max(1, y - hip - 2), leg); l.R(x - (f > 0 ? 6 : -1), y - 2, 6, 2, leg); l.R(x + (f > 0 ? -7 : 6), y - 2, 2, 2, shoe);
  } else l.R(x - 6, y - 3, 13, 3, leg), l.R(x - 7, y - 2, 2, 2, shoe), l.R(x + 6, y - 2, 2, 2, shoe);
  // body
  const cc = KW_PAL[c.c], cd = KW_PAL[c.d], hipY = Math.min(hip, y - 2);
  if (c.dress) { l.R(x - 3, ty, 7, 2, cc); l.R(x - 4, ty + 2, 9, 3, cc); l.R(x - 5, ty + 5, 11, Math.max(1, hipY - ty - 5), cc); l.R(x - 2, ty + 4, 5, 1, cd); }
  else { const w = c.kid ? 8 : 10, bx = x - w / 2; l.R(bx + 1, ty, w - 2, 1, cc); l.R(bx, ty + 1, w, hipY - ty - 1, cc); l.R(bx, hipY - 1, w, 1, cd); }
  if (k === "gf") { l.R(x - 1, ty, 2, 4, "W"); l.R(x, ty + 4, 1, th - 5, cd); l.P(x + 1, ty + 5, "J"); l.P(x + 1, ty + 7, "J"); }
  if (k === "fa") { l.P(x - 2, ty, "W"); l.P(x + 1, ty, "W"); l.R(x - 1, ty + 1, 1, th - 2, cd); }
  put(g, l, O);
  if (wx.freezing) {
    const sh = layer(), col = "#2fd6dc";
    // two bands from the shoulders that cross into a knot, open over the chest, fringe at the ends
    for (const [dy, l0, r0] of [[0, -6, 2], [1, -6, 2], [2, -5, 1], [3, -4, 0]]) { sh.R(x + l0, ty + dy, 4, 1, col); sh.R(x + r0, ty + dy, 4, 1, col); }
    sh.R(x - 2, ty + 4, 4, 1, col);
    for (const i of [-3, -1, 0, 2]) sh.R(x + i, ty + 5, 1, i === -3 || i === 2 ? 1 : 2, col);
    put(g, sh, { ...O, line: "#0f5a66" });
  }
  // head
  const hl = layer(), hx = x - 5 + Math.round(a.hx || 0), hy = top + Math.round(a.hy || 0);
  head(hl, k, a, hx, hy);
  put(g, hl, O);
  if (a.braid > 0 || (k === "gi" && S.scene === "own")) {
    const b = layer(), t = a.braid;
    if (t > 0.05) { const bx = hx + 4 + Math.round((1 - Math.min(1, t)) * 5), by = hy - 2 - Math.round(t * 5); b.L(hx + 4, hy - 2, bx, by, c.hair, 2); b.R(bx, by - 2, 2, 2, "r"); }
    else b.P(hx + 7, hy, "r");
    put(g, b, O);
  }
  if (a.strand > 0) { const b = layer(); b.L(hx + 6, hy - 5, hx + 7, hy - 5 - a.strand * 4, c.hair, 2); b.R(hx + 7, hy - 7 - Math.round(a.strand * 4), 2, 2, "r"); put(g, b, O); }
  if (S.tie.a && k === "bo" && S.scene === "lesson") {
    const t = layer(), len = Math.round(S.tie.len);
    t.R(x - 2, ty, 4, 2, "#e8432f");
    t.L(x - 1, ty + 2, x - 1, Math.min(44, ty + 2 + len), "#e8432f", 2);
    put(g, t, { ...O, a: al * S.tie.a });
  }
  arm(g, k, a, "l", wx, O);
  arm(g, k, a, "r", wx, O);
}
// a thing: drawn by fn(layer, x, y) when it is there
const item = (g, t, O, fn, o = {}) => { if (t.a <= 0) return; const l = layer(); fn(l, Math.round(t.x), Math.round(t.y)); put(g, l, { ...O, a: Math.min(1, t.a), ...o }); };

function paintRoom(g, S, wx, tick, O) {
  const { ox, shade } = O, night = wx.phase === "night";
  const fill = (x, y, w, h, c) => { g.fillStyle = rgbOf(c, shade); g.fillRect(Math.round(x) + ox, Math.round(y), w, h); };
  // the wall
  fill(21, 1, 86, 31, "#e2caa3"); fill(20, 2, 1, 30, "#c9ab82"); fill(107, 2, 1, 30, "#c9ab82"); fill(21, 0, 86, 1, "#c9ab82");
  // the window
  const sky = wx.fog ? (night ? "#9aa0ac" : "#eef0f2") : wx.storm ? "#3c4256" : night ? "#1c2744" : wx.rain ? "#7d8a9c" : wx.snow ? "#8d9cb8" : { dawn: "#e9ab8c", morning: "#a5d4f6", afternoon: "#bfe0f6", dusk: "#8a6c9e" }[wx.phase] || "#bfe0f6";
  fill(55, 2, 30, 19, "#5a3218"); fill(56, 3, 28, 17, sky);
  if (!wx.fog) {
    // a bare branch outside
    const sw = wx.storm ? [0, 3, -1, 2][tick % 4] : wx.wind ? [0, 1, 2, 1][Math.floor(tick / 2) % 4] : 0;
    const br = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) fill(lerp(x0, x1, i / n), lerp(y0, y1, i / n), 1, 1, "#2e2018"); };
    br(83, 15, 76, 10); br(76, 10, 71, 9 + sw); br(71, 9 + sw, 67, 11 + sw); br(76, 10, 74, 5 + sw); br(71, 9 + sw, 68, 5 + sw);
    if (night && !wx.rain && !wx.snow) for (const [sx, sy] of [[59, 5], [64, 9], [79, 5]]) fill(sx, sy, 1, 1, "#e8ecff");
    if (wx.rain) for (let i = 0; i < 13; i++) { const px = 57 + ((i * 11) % 26), py = 3 + ((i * 7 + tick * 2) % 14); fill(px, py, 1, 3, "#dcefff"); }
    if (wx.snow) { for (let i = 0; i < 16; i++) fill(56 + ((i * 13 + (tick >> 2)) % 27), 3 + ((i * 5 + (tick >> 1)) % 13), 1, 1, "#ffffff"); }
  }
  if (wx.freezing) for (let i = 0; i < 5; i++) for (let j = 0; j < 5 - i; j++) for (const [px, py] of [[56 + j, 3 + i], [83 - j, 3 + i], [56 + j, 19 - i], [83 - j, 19 - i]]) fill(px, py, 1, 1, (i + j) % 2 ? "#cfe6f4" : "#f6fcff");
  if (wx.hot) { // the leaves stand open: warm air in the gap, the panes turned in
    fill(56, 3, 4, 17, "#f4ecdc"); fill(57, 4, 2, 15, "#8fb8d8"); fill(80, 3, 4, 17, "#f4ecdc"); fill(81, 4, 2, 15, "#8fb8d8");
    fill(60, 3, 1, 17, "#5a3218"); fill(79, 3, 1, 17, "#5a3218");
  } else { fill(69, 3, 2, 17, "#f4ecdc"); fill(56, 11, 28, 1, "#f4ecdc"); }
  fill(53, 20, 34, 2, "#c99155"); fill(53, 22, 34, 1, "#7a4a2a");
  if (wx.snow) { fill(56, 18, 28, 2, "#ffffff"); fill(58, 17, 6, 1, "#ffffff"); fill(74, 17, 7, 1, "#ffffff"); fill(56, 19, 28, 1, "#c3d0e6"); }
  // the curtain, drawn to the side; it stirs in the wind
  const st = wx.wind || wx.storm ? [0, 1, 2, 1][Math.floor(tick / 2) % 4] : 0;
  fill(51, 1, 38, 1, "#5a3218");
  for (let y = 2; y < 24; y++) fill(51, y, 4 + (y > 10 ? Math.round((st * (y - 10)) / 8) : 0), 1, y % 5 ? "#b4562f" : "#8a3c1d");
  // the hook with the guests' coats and hats
  if (S.scene === "drum" || S.scene === "feast") {
    fill(91, 6, 14, 1, "#5a3218");
    const l = layer();
    for (const [cx, col] of [[92, "U"], [99, "C"]]) {
      l.R(cx + 1, 8, 3, 2, col); l.R(cx, 10, 5, 6, col); l.P(cx + 2, 7, "J");
      if (wx.snow) { l.R(cx, 3, 5, 3, col); l.R(cx - 1, 6, 7, 1, col); l.R(cx, 2, 5, 2, "#ffffff"); l.R(cx - 1, 5, 2, 1, "#ffffff"); l.R(cx + 4, 5, 2, 1, "#ffffff"); }
    }
    put(g, l, O);
    if (wx.rain) for (const cx of [93, 96, 99]) fill(cx, 16 + ((tick + cx) % 5), 1, 2, "#2f7fe0");
  }
}
const kwDrum = (g, S, O) => item(g, S.drum, O, (d, x, y) => {
    d.R(x, y - 2, 10, 2, "H"); d.R(x, y, 10, 1, "J");
    [10, 10, 10, 10, 8, 8, 6, 4, 4, 4, 6, 8, 8].forEach((w, j) => d.R(x + 5 - w / 2, y + 1 + j, w, 1, j % 12 === 11 ? "F" : "G"));
    for (let i = 0; i < 4; i++) d.L(x + 1 + i * 2, y + 1, x + 2 + i * 2, y + 5, "h");
    d.R(x + 1, y + 6, 8, 1, "J");
  });
const kwDishes = (g, S, O, when) => {
  for (const [t, col] of [[S.dishA, "O"], [S.dishB, "e"]]) if (when(t)) item(g, t, O, (d, x, y) => { d.R(x + 2, y, 6, 1, "h"); d.R(x + 1, y + 1, 8, 1, col); d.R(x, y + 2, 11, 1, "W"); d.R(x + 2, y + 3, 7, 1, "H"); });
};
const kwCup = (g, S, tick, O) => {
  item(g, S.cup, O, (c, x, y) => {
    if (S.cup.tip > 0.5) c.rows(["IIF..", "IIGGF", "IGGGF", "IIG.."], x, y);
    else c.rows(KW_CUP[0], x, y);
  });
  if (S.pour) { g.fillStyle = "#4aa3e8"; for (let j = 0; j < 7; j++) if ((j + tick) % 4) g.fillRect(Math.round(S.cup.x) - 1 + O.ox, Math.round(S.cup.y) + 2 + j, j % 3 ? 1 : 2, 1); }
};
const kwParcels = (g, S, O, when) => {
  for (const [t, col, col2] of [[S.red, "r", "d"], [S.green, "j", "V"]]) if (when(t)) item(g, t, O, (p, x, y) => { p.R(x, y, 8, 6, col); p.R(x + 3, y, 2, 6, col2); p.R(x, y, 8, 1, col2); p.P(x + 2, y - 1, col2); p.P(x + 5, y - 1, col2); });
};
function paintTable(g, S, wx, tick, O) {
  const l = layer();
  l.R(22, 32, 77, 6, "I"); l.R(22, 38, 77, 2, "G"); l.R(23, 40, 3, 5, "F"); l.R(95, 40, 3, 5, "F");
  put(g, l, O);
  kwParcels(g, S, O, (t) => t.y >= 38.5);
  item(g, S.mat, O, (m, x, y) => { const w = Math.round(S.mat.w); for (let i = 0; i < w; i++) for (let j = 0; j < 4; j++) m.P(x + i, y + j, (Math.floor(i / 2) + j) % 2 ? "M" : "N"); }, { line: "#8a6a28" });
  item(g, S.roll, O, (m, x, y) => { m.R(x, y, 4, 5, "M"); m.R(x + 1, y + 1, 2, 3, "N"); });
  // the holder: a low wooden bar, seven candles of one height in a row
  item(g, S.holder, { ...O, ring: false }, (h, x, y) => {
    h.R(x, y + 6, 23, 3, "G"); h.R(x, y + 6, 23, 1, "I"); h.R(x, y + 8, 23, 1, "F"); h.R(x + 1, y + 9, 3, 1, "J"); h.R(x + 19, y + 9, 3, 1, "J");
    // wall colour between the candles: whoever stands behind never looks like one candle more
    for (let i = 0; i < 6; i++) h.R(x + 3 + i * 3, y, 1, 6, "#e2caa3");
    for (let i = 0; i < 7; i++) h.R(x + 1 + i * 3, y, 2, 6, kwColour(i));
  }, { ring: false });
  item(g, S.fruit, O, (b, x, y) => b.rows(KW_FRUIT[0], x, y));
  // a clear glass jug: a pointed spout, a narrow neck, a round handle apart from it, water half way up with ice, a flat bottom
  item(g, S.jug, O, (j, x, y) => {
    const tone = { g: "#eef9fd", w: "#4fa8e8", i: "#ffffff" };
    ["gg......", ".ggggg..", "..gggggg", "..ggg..g", ".wwwwg.g", ".wiwwggg", ".wwwwg..", ".wiwwg..", "..www..."]
      .forEach((row, k) => [...row].forEach((c, i) => { if (c !== ".") j.P(x + i, y + k, tone[c]); }));
  }, { line: "#2f6486" });
  item(g, S.plant, O, (b, x, y) => b.rows(KW_PLANT[0], x, y));
  item(g, S.corn1, O, (b, x, y) => b.rows(KW_CORN[0], x, y));
  item(g, S.corn2, O, (b, x, y) => b.rows(KW_CORN[0], x, y));
  if (S.dishes.a) for (const [dx, col] of [[31, "T"], [45, "e"], [60, "O"], [78, "T"]]) {
    const d = layer(); d.R(dx + 1, 34, 8, 1, col); d.R(dx + 2, 33, 6, 1, col === "e" ? "q" : "h"); d.R(dx, 35, 11, 1, "W"); d.R(dx + 2, 36, 7, 1, "H"); put(g, d, O);
  }
  // the flames: still, each with a still glow
  for (const i of kwBurning(S.lit)) {
    const cx = Math.round(S.holder.x) + 1 + i * 3, y = Math.round(S.holder.y);
    g.fillStyle = `rgba(255,190,70,${wx.phase === "night" ? 0.2 : 0.14})`;
    g.fillRect(cx - 1 + O.ox, y - 6, 3, 6);
    const f = layer(); f.P(cx, y - 5, "#d94c08"); f.P(cx, y - 4, "#f58a1f"); f.P(cx, y - 3, "#ffd43c"); f.P(cx, y - 2, "#f58a1f"); f.P(cx, y - 1, "#3a2a20"); put(g, f, { ox: O.ox, ring: false });
  }
}
function paintThings(g, S, wx, tick, O) {
  item(g, S.book, O, (b, x, y) => {
    if (S.book.open) { b.R(x, y, 6, 4, "W"); b.R(x + 7, y, 6, 4, "W"); b.R(x + 6, y, 1, 5, "d"); b.R(x, y + 4, 13, 1, "f"); for (const j of [1, 3]) { b.R(x + 1, y + j, 4, 1, "L"); b.R(x + 8, y + j, 4, 1, "L"); } }
    else { b.R(x, y, 8, 5, "f"); b.R(x + 1, y + 1, 1, 3, "d"); b.R(x + 2, y + 4, 6, 1, "W"); }
  });
  item(g, S.toy, O, (d, x, y) => { d.R(x, y, 9, 2, "h"); d.R(x, y + 2, 9, 4, "T"); d.R(x + 1, y + 6, 7, 1, "t"); for (let i = 0; i < 8; i++) d.P(x + i, y + 2 + (i % 4 < 2 ? i % 2 : 1 - (i % 2)) * 2, "H"); });
  if (S.book.a > 0 && S.book.turn > 0 && S.book.turn < 1) {
    // the page being turned: it stands up in the middle and falls to the other side
    const pg = layer(), x = Math.round(S.book.x) + 6, y = Math.round(S.book.y), th = S.book.turn * Math.PI, dx = Math.round(Math.cos(th) * 6), dy = Math.round(Math.sin(th) * 6);
    for (let j = 0; j < 4; j++) pg.L(x, y + j, x + dx, y + j - dy, "#fff6df", Math.abs(dx) < 3 ? 2 : 1);
    put(g, pg, { ...O, a: S.book.a, line: "#3a2418" });
  }
  kwParcels(g, S, O, (t) => t.y < 38.5);
  if (S.paper.a > 0) for (const [dx, col] of [[68, "r"], [26, "j"]].slice(0, Math.round(S.paper.a))) { const p = layer(); p.rows([`..${col}..${col}...`, `.${col}${col}${col}.${col}${col}..`, `${col}${col}H${col}${col}${col}H${col}${col}`], dx - 8, 42); put(g, p, O); }
  if (S.scene !== "drum") kwDrum(g, S, O);
  kwDishes(g, S, O, (t) => t.y >= 29);
  item(g, S.jar, O, (j, x, y) => {
    const full = S.coins.a < 0.5;
    if (S.jar.tip > 0.5) { j.R(x, y + 1, 8, 6, "#cfeaf2"); j.R(x + 8, y + 2, 2, 4, "#cfeaf2"); j.R(x + 10, y + 1, 1, 6, "#8fb8c8"); j.R(x + 6, y + 3, 3, 3, "#dfe4ec"); }
    else { j.R(x + 1, y + 1, 5, 1, "#8fb8c8"); j.R(x, y + 2, 7, 7, "#cfeaf2"); j.R(x + 1, y + 3, 1, 3, "#ffffff"); if (full) for (const [dx, dy, c] of [[1, 7, "#8a93a2"], [3, 7, "#d9824a"], [5, 7, "#8a93a2"], [2, 5, "#d9824a"], [4, 5, "#8a93a2"]]) j.R(x + dx, y + dy, 2, 2, c); }
  });
  if (S.coins.a > 0) S.coins.at.forEach(([x, y], i) => { const c = layer(), n = i % 3; c.R(x, y, 3, 2, n ? "#f6c945" : "#e4e8ee"); c.P(x + 1, y, "#ffffff"); c.P(x + 2, y + 1, n ? "#b98a10" : "#8a93a2"); put(g, c, { ...O, a: S.coins.a, line: "#4a3510" }); });
  item(g, S.ribbon, O, (r, x, y) => {
    if (S.ribbon.bow >= 1) { r.rows(["ff...ff", "f.f.f.f", "ff.f.ff", "..f.f..", ".f...f."], x - 1, y); }
    else if (S.ribbon.bow > 0) { r.L(x - 1, y + 3, x + 6, y + 3, "f"); r.rows(["ff.", "f.f", "ff."], x + 1, y); }
    else r.L(x - 3, y + 2, x + 6, y + 1, "f", 2);
  });
  // things that follow a hand
  const hand = (k, side) => kwHandAt(k, S[k], side).map(Math.round);
  if (S.match.a > 0) {
    const m = layer(), t = S.match;
    m.L(t.x, t.y, t.tx, t.ty, "#e3b878");
    m.P(t.tx, t.ty, t.flame ? "#d9421c" : "#1a1210");
    if (t.flame === 1) { m.R(t.tx, t.ty - 1, 1, 1, "x"); m.P(t.tx, t.ty - 2, "y"); m.P(t.tx - 1, t.ty - 1, "y"); }
    if (t.flame === 2) { m.P(t.tx, t.ty - 2, "#b9b9c4"); m.P(t.tx + 1, t.ty - 4, "#b9b9c4"); }
    put(g, m, { ...O, a: t.a, line: "#3a2418" });
  }
  if (S.tea.a > 0 && S.mo.a > 0) { const [x, y] = S.tea.down ? [S.tea.x, S.tea.y] : hand("mo", "l"), c = layer(); c.R(x - 3, y - 2, 4, 4, "W"); c.R(x - 5, y - 1, 2, 2, "W"); c.R(x - 3, y - 2, 4, 1, "#b06a2a"); c.P(x - 2, y - 4, "g"); c.P(x - 1, y - 6, "g"); put(g, c, { ...O, a: S.tea.a * S.mo.a }); }
  if (S.comb.a > 0) { const [x, y] = hand("mo", "r"), c = layer(); c.R(x + 1, y - 1, 6, 2, "l"); for (let i = 0; i < 6; i += 2) c.R(x + 1 + i, y + 1, 1, 2, "l"); put(g, c, { ...O, a: S.comb.a }); }
  if (S.glue.a > 0 && S.bo.a > 0) { const [x, y] = hand("bo", "l"), c = layer(); c.R(x - 3, y - 1, 4, 4, "W"); c.R(x - 5, y, 2, 2, "O"); put(g, c, { ...O, a: S.glue.a }); }
  if (S.string.a > 0) {
    // white string from one hand, round the loose leg, to the other
    const c = layer(), x = Math.round(S.chair.x) + 7, y = Math.round(S.chair.y) + 17;
    for (const side of ["l", "r"]) { const [hx, hy] = hand("gf", side); c.L(hx, hy, x, y, "#ffffff"); }
    c.R(x - 2, y, 5, 1, "#ffffff");
    put(g, c, { ...O, a: S.string.a, line: "#4a2418" });
  }
  if (S.sheet.a > 0) { const c = layer(), [x, y] = hand("bo", "l"); c.R(x + 1, y - 4, 8, 9, "W"); for (const j of [-2, 0, 2]) c.R(x + 2, y + j, 6, 1, "B"); put(g, c, { ...O, a: S.sheet.a }); const h = layer(); h.R(x, y, 2, 2, KW_CAST.bo.skin); const [rx, ry] = hand("bo", "r"); if (rx >= x + 6) h.R(rx - 0.5, ry, 2, 2, KW_CAST.bo.skin); put(g, h, { ...O, ring: false }); }
  if (S.apple.a > 0) item(g, S.apple, O, (p, x, y) => { p.R(x, y, 4, 4, "r"); p.P(x + 1, y + 1, "w"); p.P(x + 2, y - 1, "a"); });
  if (S.scene === "quiet" && S.cloth.a > 0 && S.mo.a > 0) { const [x, y] = hand("mo", "r"), c = layer(); c.R(x - 3, y + 1, 8, 3, "#ffd95a"); c.R(x - 3, y + 3, 8, 1, "#e0ac2c"); put(g, c, { ...O, a: S.cloth.a * S.mo.a }); }
  if (S.scene !== "quiet" && S.cloth.a > 0 && S.gi.a > 0) { const [x, y] = hand("gi", "r"); const c = layer(); c.R(x - 2, y, 4, 3, "W"); put(g, c, { ...O, a: S.cloth.a }); }
}
function paintChair(g, S, O) {
  item(g, S.chair, O, (c, x, y) => {
    const loose = Math.round(S.chair.loose * 3), wood = "#a5432e", dk = "#6e2a1c";
    c.R(x - 1, y + 2, 3, 18, wood); c.R(x - 1, y + 2, 3, 2, dk); c.R(x - 1, y + 7, 4, 2, dk);
    c.R(x - 1, y + 14, 14, 2, "#e0a85a"); c.R(x - 1, y + 16, 14, 1, dk); c.R(x + 11, y + 17, 2, 3, wood);
    c.L(x + 6, y + 17, x + 6 + loose, y + 19, wood, 2);
    if (S.chair.tied) { c.R(x + 5, y + 17, 4, 1, "W"); c.P(x + 9, y + 19, "W"); c.P(x + 4, y + 19, "W"); }
  });
}
function paintKw(cv, S, mode, wx, tick) {
  const g = cv.getContext("2d"), M = MODES[mode], O = { ox: M.ox, shade: S.dark ? 0.55 : 0 };
  g.clearRect(0, 0, cv.width, cv.height);
  paintRoom(g, S, wx, tick, O);
  const here = KW_NAMES.filter((k) => S[k].a > 0 && (mode !== "mid" || KW_MID.includes(k) || (S.scene === "candle" && k === "gf")));
  if (S.scene === "own" && S.gi.a > 0 && S.gi.back) {
    // her face in the glass
    const m = layer(), a = S.gi, x0 = 57 + Math.round(a.hx), y0 = 9 + Math.round(a.hy), t = a.braid;
    head(m, "gi", { ...a, back: 0, face: 0 }, x0, y0);
    m.R(x0 + 1, y0 + 8, 8, 2, "Y");
    if (t > 0.05) { const bx = x0 + 4 + Math.round((1 - Math.min(1, t)) * 5), by = y0 - 2 - Math.round(t * 4); m.L(x0 + 4, y0 - 2, bx, by, KW_CAST.gi.hair, 2); m.R(bx, by - 1, 2, 2, "r"); }
    put(g, m, { ...O, a: 0.85 * a.a, line: "#dff2ff" });
  }
  // hands on top of what they hold or strike
  const palm = (k, side) => {
    const l = layer(), [x, y] = kwHandAt(k, S[k], side);
    l.R(x - 0.5, y, 2, 2, KW_CAST[k].skin);
    put(g, l, { ...O, a: S[k].a, line: "#3a2418" });
  };
  const by = (lo, hi) => here.filter((k) => S[k].z >= lo && S[k].z <= hi).sort((p, q) => S[p].z - S[q].z).forEach((k) => person(g, k, S[k], S, wx, O));
  by(0, 0);
  kwDishes(g, S, O, (t) => t.y < 29);
  for (const k of here) if (S[k].carry) { palm(k, "l"); palm(k, "r"); }
  paintTable(g, S, wx, tick, O);
  by(1, 1);
  paintChair(g, S, O);
  kwCup(g, S, tick, O);
  by(2, 9);
  paintThings(g, S, wx, tick, O);
  // an arm that reaches over the drum lies on top of it
  const strike = (k, side) => arm(g, k, S[k], side, wx, { ...O, a: S[k].a });
  if (S.scene === "drum") {
    kwDrum(g, S, O);
    const a = S.gi;
    if (a.a > 0 && a.hx >= 3) { const l = layer(); head(l, "gi", a, Math.round(a.x) - 5 + Math.round(a.hx), Math.round(a.y) - KW_CAST.gi.h + Math.round(a.hy)); put(g, l, { ...O, a: a.a }); }
    if (a.a > 0 && a.pose === "sit" && a.r) strike("gi", "r");
  }
  if ((S.scene === "drum" || S.scene === "feast") && S.ym.a > 0 && S.drum.a > 0) for (const side of ["l", "r"]) if (S.ym[side] && S.ym[side][0] < 119) strike("ym", side);
  for (const k of here) for (const side of ["l", "r"]) if ((S[k].over || "").includes(side)) strike(k, side);
  for (const k of here) for (const side of ["l", "r"]) if ((S[k].grip || "").includes(side) && S[k][side]) palm(k, side);
}

// what the canvas says it shows
function kwSay(cv, S, mode, wx, p) {
  Object.assign(cv.dataset, {
    kw: "room", play: p.play, mode, scene: p.scene, beat: S.beat, lit: S.lit, flames: kwBurning(S.lit).slice().sort().join(""), dark: S.dark, pour: S.pour,
    cup: S.cup.tip > 0.5 ? "tipped" : S.cup.a ? "stands" : "", cupY: Math.round(S.cup.y), corn: S.corn1.a && S.corn2.a ? `${Math.round(S.corn1.x)},${Math.round(S.corn1.y)} ${Math.round(S.corn2.x)},${Math.round(S.corn2.y)}` : "",
    mat: S.mat.a ? Math.round(S.mat.w) : 0, braid: Math.round(S.gi.braid * 10) / 10, strand: S.mo.strand > 0.5 ? 1 : 0, chair: S.chair.a ? (S.chair.tied ? "tied" : "loose") : "",
    gf: S.gf.a ? S.gf.pose : "", coins: S.coins.a ? S.coins.at.map(([x]) => Math.round(x)).join() : "", tie: S.tie.a ? Math.round(S.tie.len) : "", bow: S.ribbon.bow,
    ear: S.gi.hx >= 5 && S.gi.eyes === "shut" ? 1 : 0, sheet: S.sheet.a ? 1 : 0, note: S.note, drum: S.drum.a ? 1 : 0, book: S.book.a ? (S.book.open ? "open" : "shut") : "", toy: S.toy.a ? 1 : 0, parcels: (S.red.a ? 1 : 0) + (S.green.a ? 1 : 0),
    match: S.match.a ? S.match.flame : "", child: S.gi.pose === "knee" ? "gi" : S.bo.pose === "knee" ? "bo" : "", people: KW_NAMES.filter((k) => S[k].a > 0 && (mode !== "mid" || KW_MID.includes(k))).join(),
    wx: Object.keys(wx).filter((k) => wx[k] === true).join(" "),
  });
}

// ---- the room on a card
function pickRoom(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 2 * KW_H + 4);
  for (const mode of ["wide", "mid"]) {
    const list = blankFirst(upperCards(cards, MODES[mode].min, 0.9), { w: 2 * MODES[mode].W, up: 2 * KW_H });
    if (list.length) return { mode, el: list[0].el };
  }
  return { mode: "stroll", el: null };
}
function canvasIn(parent, mode) {
  let cv = parent.querySelector("canvas");
  const W = MODES[mode].W;
  if (!cv) {
    parent.innerHTML = `<canvas width="${W}" height="${KW_H}" style="display:block;width:${2 * W}px;height:${2 * KW_H}px;image-rendering:pixelated"></canvas>`;
    cv = parent.firstChild;
  }
  return cv;
}
function show(run) {
  const R = run.kw;
  if (!R || !R.S || !R.d) return;
  for (const b of boxesOf(R.d)) {
    const cv = canvasIn(b.el, R.mode);
    paintKw(cv, R.S, R.mode, R.p.wx, R.tick);
    kwSay(cv, R.S, R.mode, R.p.wx, R.p);
  }
}

// ---- no card for the room: the two children walk along the bottom of the screen
function paintWalker(cv, k, x, wx, tick) {
  const g = cv.getContext("2d"), c = KW_CAST[k], O = { ox: 0, shade: 0 };
  g.clearRect(0, 0, cv.width, cv.height);
  const bx = 18, a = who({ x: bx, y: 37, a: 1, face: 1, l: D_(1, 7), r: D_(7, 7) }), S = { scene: "walk", tie: { a: 0 } };
  a.lift = 1 + (Math.floor(x / 8) % 2);
  person(g, k, a, S, { ...wx, freezing: wx.freezing }, O);
  const top = 37 - c.h, ty = top + 8;
  if (wx.rain) { // a hooded rain coat over it, the arms' work left to see
    const l = layer(), col = k === "bo" ? "#2f6fa8" : "#c24a3a";
    l.R(bx - 6, top - 2, 12, 2, col); l.R(bx - 7, top, 3, 9, col); l.R(bx + 5, top, 1, 8, col); l.R(bx - 6, ty, 3, 11, col); l.R(bx + 4, ty, 2, 10, col);
    put(g, l, O);
  }
  if (wx.snow) { const l = layer(); l.R(bx - 3, top - 3, 7, 2, "#ffffff"); l.R(bx - 6, ty, 3, 1, "#ffffff"); put(g, l, { ...O, line: "#8fa6c8" }); }
  if (wx.wind || wx.storm || wx.freezing) {
    const l = layer(), stir = wx.wind || wx.storm ? tick % 2 : 0;
    l.R(bx - 4, ty, 9, 2, "#c8262b");
    if (wx.wind || wx.storm) l.L(bx - 5, ty, bx - 13, ty - 1 + stir * 2, "#c8262b", 2); else l.R(bx - 2, ty + 2, 2, 4, "#c8262b");
    put(g, l, O);
  }
  const h = kwHandAt(k, a, "r").map(Math.round), t = layer();
  if (k === "bo") { t.rows(KW_FRUIT[0], h[0] - 6, h[1] - 7); }
  else { const e = layer(); e.rows(["..h..", ".hzh.", ".zZz.", "hzzzh", "hZzZh", "hzzzh", ".zZz.", ".zzz.", "..z.."], h[0] - 4, h[1] - 7); put(g, e, O); }
  put(g, t, O);
  const hands = layer(); hands.R(h[0] - 1, h[1], 2, 2, c.skin); hands.R(h[0] - 6, h[1], 2, 2, c.skin); put(g, hands, { ...O, ring: false });
  if (wx.freezing && tick % 6 < 4) {
    const b = layer(), px = bx + 7 + (tick % 6 > 1 ? 1 : 0), py = top + 4;
    b.R(px + 1, py, 3, 1, "#cfdcee"); b.R(px, py + 1, 5, 1, "#cfdcee"); b.R(px + 1, py + 2, 3, 1, "#cfdcee");
    put(g, b, { ...O, line: "#5f7ba8" });
  }
}
async function kwStroll(run, p) {
  const W = 42, H = 39, els = [];
  for (const k of ["bo", "gi"]) {
    const el = document.createElement("div");
    el.dataset.sfActor = `kw-${k}`;
    el.dataset.sfFixed = "1";
    el.style.cssText = `position:fixed;left:0;bottom:0;width:${2 * W}px;height:${2 * H}px;pointer-events:none;transform:translate(-200px,0)`;
    el.innerHTML = `<canvas width="${W}" height="${H}" style="display:block;width:${2 * W}px;height:${2 * H}px;image-rendering:pixelated"></canvas>`;
    Object.assign(el.firstChild.dataset, { kw: "walk", play: p.play, who: k, carry: k === "bo" ? "fruit" : "corn", wx: Object.keys(p.wx).filter((n) => p.wx[n] === true).join(" ") });
    paintWalker(el.firstChild, k, 0, p.wx, 0);
    run.stage.appendChild(el);
    els.push(el);
  }
  // the girl behind her brother, a body apart; about 45 px a second, never more than 40 s across
  const gap = 90, far = innerWidth + 2 * gap, ms = Math.min(40000, Math.round((far / 45) * 1000));
  const walks = els.map((el, i) => run.move(el, [{ transform: `translate(${-2 * W - i * gap}px,0)` }, { transform: `translate(${far - 2 * W - i * gap}px,0)` }], ms, "linear"));
  for (let t = 0; t * 220 < ms; t++) {
    els.forEach((el, i) => paintWalker(el.firstChild, i ? "gi" : "bo", t * 10 + i * 4, p.wx, t));
    if (!(await run.sleep(220))) return;
  }
  await Promise.all(walks);
  els.forEach((el) => el.remove());
}

// ---- one sequence
// how many have started: the canvas says which one it shows
let kwPlays = 0;
async function kwanzaaUs(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "kwanzaaUs");
  const p = planOf(ctx, D.st);
  p.play = ++kwPlays;
  const R = run.kw || (run.kw = { ...pickRoom(run), S: null, d: null, tick: 0 });
  if (R.mode === "stroll") {
    await kwStroll(run, p);
    return;
  }
  R.p = p;
  R.S = kwFresh(p);
  if (!R.d || R.d.dead) {
    R.d = run.decorate({
      id: "kw-room", zone: "centre-top", at: 0.5, w: 2 * MODES[R.mode].W, h: 2 * KW_H, inset: 0, sink: 2, data: { el: R.el },
      pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
      draw(box) {
        const cv = canvasIn(box.el, run.kw.mode);
        if (run.kw.S) { paintKw(cv, run.kw.S, run.kw.mode, run.kw.p.wx, run.kw.tick); kwSay(cv, run.kw.S, run.kw.mode, run.kw.p.wx, run.kw.p); }
      },
      grow: (box) => fadeIn(box, 700),
    });
  }
  const notes = () => { for (const b of boxesOf(R.d)) rise(run, b.el, kwSprites().note, 2 * (112 + (R.tick % 3) * 4 + MODES[R.mode].ox), 62, { up: 34, dx: R.tick % 2 ? 6 : -6 }); };
  for (const [ms, patch] of stepsFor(p, R.mode)) {
    const from = R.S, to = kwMerge(from, patch);
    if (patch.mark) diaryMark(D, patch.mark);
    for (let gone = 0; gone < ms; ) {
      const step = Math.min(100, ms - gone);
      gone += step;
      R.S = kwBetween(from, to, gone / ms);
      R.tick += 1;
      show(run);
      if (R.S.note && R.mode === "wide" && R.tick % 8 === 0) notes();
      if (!(await run.sleep(step))) return;
    }
    R.S = to;
  }
  show(run);
}

defineSeason({
  id: "kwanzaa-us",
  name: "Kwanzaa",
  since: "0.3.4",
  version: 3,
  cultures: ["usa"],
  date: DATE.fixed(12, 26, 1, 1),
  region: "African American communities",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: kwanzaaUs,
  art: KW_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    decor: { name: "the table with the candle holder", id: "kw-room", min: 1 },
  },
  internals: {
    KW_ART, KW_PAL, KW_CAST, KW_ORDER, MODES, sceneOf, planOf, kwWeather, kwBurning, kwColour, kwFresh, kwMerge, kwBetween, kwHandAt, stepsFor,
  },
});
} // end of the show's own code
}
