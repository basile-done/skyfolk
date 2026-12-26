// Skyfolk 0.3.4, show file "funkenfeuer-de": built from src/seasons/funkenfeuer-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "funkenfeuer-de";
export const helpers = ["diary","embers","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, EMBER_LEAN, LOOKS, NAMES, PAL, WILD, cast, castPass, cell, defineSeason, diaryMark, diaryOf, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, fr, grid, groupPass, hl, lampsLit, lazyArt, legDir, line, nod, out, ownCard, pickCard, propDrop, propLeg, propLive, px, rise, routeStepIn, routeStepOut, routeToCard, shadesAt, shadesOn, skyLook, snowTop, steadyGlowHtml, tint, upperCards, walkRoute, westernEaster, windOf } = K;
{ // the show's own code
// funkenfeuer-de: Funkenfeuer (Baden-Württemberg and Bavaria, the first Sunday of Lent; Saturday: wood waits by the green-tipped fir, two builders raise the crossed-beam tower and a guard sits by it from dusk; Sunday: the guard leaves at dawn, a sweet bread ring in the morning, a small children's fire in the afternoon, a torch walk at dusk, then the tower burns in the evening)
//
// The calendar decides what stands when a window opens. Saturday dawn starts
// with loose materials, morning with the first stage and afternoon with the
// second; work already seen in the sitting can only advance those floors.
// From Saturday dusk the tower is finished, whether or not building was seen.
// Sunday before evening has the same finished, unlit tower. The children's
// fire goes dark at dusk before its slow leave. Fire states cross-fade slowly,
// with a steady bounded glow.

// ---- art
const FF_PAL = {
  ...PAL, ...EMBER,
  C: "#30261f", c: "#5b412b", q: "#a07b4b", p: "#69543b", m: "#91724b", j: "#b84735", z: "#365a78", x: "#727b46", i: "#403f68",
  R: "#d94b32", V: "#365b3b", v: "#6f8148",
};
const A_TOP = [
  "....CCCC....", "...CCCCCC...", "..CCCCCCCC..", "...sssss....", "...sssks....", "....ssss....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...LLLLLL...",
];
const A_STAND = ["...LL..LL...", "...LL..LL...", "..LL....LL..", "..BB....BB..", ".BBB....BBB.", "............"];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BB.", ".BBB....BBB.", "............"],
  ["....LLLL....", "....LLL.....", "....LL......", "....BB......", "...BBB......", "............"],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BB.", "..BBB...BBB.", "............"],
  ["....LLLL....", ".....LL.....", ".....LL.....", ".....BB.....", "....BBB.....", "............"],
  ["..LL...LL...", ".LL.....LL..", ".BB.....BB..", "BBB......BBB", "............", "............"],
  [".LL......LL.", "LL........LL", "BB........BB", "............", "............", "............"],
];
const A_REACH = { 7: "..JJJJJJJJss", 8: "..JJJJJJJ...", 9: "...JJJJJJ..." };
const A_CARRY = { 7: "..JJJJJJJJJ.", 8: "..sJJJJJJJJs", 9: "...JJJJJJ..." };
const A_WARM = { 7: "...JJJJJJ...", 8: "...JJJJJJss.", 9: "..sJJJJJJ..." };
const A_JUMP = { 6: ".s.JJJJJJ.s.", 7: "..JJJJJJJJ..", 8: "...JJJJJJ..." };
const A_SLIP = { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ...", 9: "...JJJJJJ..." };
const A_LOOK = { 3: "....ssss....", 4: "....ssks...." };
const frame = (top, legs, arms) => [...fr(top, arms || {}), ...legs];
const A_SIT = ["............", "............", "............", ...A_TOP.slice(0, 9), "..JJJJJJJJ..", "...LLLLLL...", "..LLL..LLL..", ".LLL....LLL.", ".BB......BB.", "BBB......BBB"];
const ADULT = [
  ...[0, 1, 2, 3].map((i) => frame(A_TOP, A_LEGS[i])), frame(A_TOP, A_LEGS[4], A_JUMP), frame(A_TOP, A_LEGS[5], A_SLIP),
  frame(A_TOP, A_STAND), frame(A_TOP, A_STAND, A_REACH), frame(A_TOP, A_LEGS[0], A_CARRY), frame(A_TOP, A_LEGS[2], A_CARRY),
  frame(A_TOP, A_STAND, A_WARM), A_SIT, frame(A_TOP, A_STAND, A_LOOK),
];
const K_TOP = ["...CCCC...", "..CCCCCC..", "..sssss...", "..sssks...", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BB....BB.", ".BBB..BBB.", ".........."];
const K_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BB.", "BBB....BBB", ".........."], ["...LLL....", "...LL.....", "...BB.....", "..BBB.....", ".........."],
  ["..LL..LL..", "..LL...LL.", "..BB..BB..", ".BBB..BBB.", ".........."], ["...LLL....", "....LL....", "....BB....", "...BBB....", ".........."],
  [".LL...LL..", ".BB...BB..", "BBB....BBB", "..........", ".........."], ["LL......LL", "BB......BB", "..........", "..........", ".........."],
];
const K_REACH = { 7: "..JJJJJJss", 8: "..JJJJJ..." };
const K_CARRY = { 7: "..JJJJJJJ.", 8: "..sJJJJJJs" };
const K_WARM = { 7: "..JJJJJ...", 8: "..JJJJJJss" };
const K_JUMP = { 6: "s.JJJJJJ.s", 7: "..JJJJJJ.." };
const K_SLIP = { 7: "sJJJJJJJJs", 8: "..JJJJJJ.." };
const K_LOOK = { 2: "...ssss...", 3: "....sks..." };
const K_SIT = ["..........", "..........", ...K_TOP.slice(0, 7), "..JJJJJJJ.", "...LLLLL..", "..LLL.LLL.", ".LLL...LLL", ".BB.....BB", "BBB.....BB"];
const CHILD = [
  ...[0, 1, 2, 3].map((i) => frame(K_TOP, K_LEGS[i])), frame(K_TOP, K_LEGS[4], K_JUMP), frame(K_TOP, K_LEGS[5], K_SLIP),
  frame(K_TOP, K_STAND), frame(K_TOP, K_STAND, K_REACH), frame(K_TOP, K_LEGS[0], K_CARRY), frame(K_TOP, K_LEGS[2], K_CARRY),
  frame(K_TOP, K_STAND, K_WARM), K_SIT, frame(K_TOP, K_STAND, K_LOOK),
];
const STAND = 6, REACH = 7, CARRY = 8, WARM = 10, SIT = 11, LOOK = 12;
const PEOPLE = {
  builderA: ["adult", "a", "z", "z"], builderB: ["adult", "b", "x", "x"], guard: ["adult", "k", "i", "k"],
  villager: ["adult", "b", "j", "k"], parent: ["adult", "a", "u", "k"], torch: ["adult", "k", "e", "k"], child: ["child", "a", "y", "u"],
};
const GRIDS = { adult: ADULT, child: CHILD };
const personArt = (who) => { const [kind, H, J, L] = PEOPLE[who]; return tint(GRIDS[kind], { H, J, L, B: "k", C: H }); };
const WOOD = ["llllllllll", "laaaaaaaal", "llllllllll"];
const DRY_TREE = ["....V....", "...VvV...", "..VvVVv..", "...vV....", "..VvvVV..", ".VvVVvVv.", "...ccc...", "...ccc..."];
const BREAD = ["...llllll...", ".llyyyyyyll.", ".lyy....yyl.", "lyy......yyl", "lyy......yyl", ".lyy....yyl.", ".llyyyyyyll.", "...llllll..."];
const HAND_TORCH = ["...F...", "..FEF..", ".FEFEF.", ".EEEEE.", "..ERE..", "...a...", "...a...", "...a...", "...a...", "...a...", "...a...", "...l..."];
const HOLD = { wood: [10, 20], tree: [12, 8], bread: [14, 16], handTorch: [13, -6] };
const SPARK = [["EE", "FE"]];

// Open X-braced bays, projecting beam ends and three green-brown trees keep
// the tower legible. The tapering fir has staggered stubs and a small green tip.
const TW = 36, TH = 44, FIR_X = 17, BODY_TOP = 10;
const SPR_W = (TW + 2) * 2, SPR_H = (TH + 2) * 2;
const edges = (y, top) => { const t = Math.max(0, Math.min(1, (y - top) / (TH - 1 - top))), h = 7 + 6 * t; return [Math.round(17.5 - h), Math.round(17.5 + h)]; };
function fir(g, dark = false) {
  const ch = dark ? "C" : "a";
  for (let y = 5; y < TH; y++) {
    px(g, FIR_X, y, ch);
    if (y >= 12) px(g, FIR_X + 1, y, ch);
    if (y >= 29) px(g, FIR_X - 1, y, ch);
  }
  for (const [y, side, len] of [[9, -1, 2], [14, 1, 2], [20, -1, 3], [26, 1, 3], [33, -1, 4], [38, 1, 4]]) line(g, FIR_X, y, FIR_X + side * len, y - 2, ch);
  for (const [x, y, ch2] of [[17, 0, "V"], [16, 1, "V"], [17, 1, "v"], [18, 1, "V"], [15, 2, "V"], [16, 2, "v"], [17, 2, "V"], [18, 2, "v"], [19, 2, "V"], [16, 3, "V"], [17, 3, "v"], [18, 3, "V"], [17, 4, "V"]]) px(g, x, y, ch2);
}
function dryTree(g, cx, y, dark = false) {
  for (const [dy, half] of [[0, 1], [1, 2], [2, 1], [3, 3], [4, 2]]) for (let x = cx - half; x <= cx + half; x++) {
    const ch = dark ? (x + dy) % 2 ? "C" : "c" : (x + dy) % 3 ? "V" : "v";
    px(g, x, y + dy, ch);
  }
  px(g, cx, y + 5, dark ? "C" : "c");
}
function lattice(g, top, dark = false) {
  for (let y = top; y < TH; y += 6) {
    const y2 = Math.min(TH - 1, y + 6), [l0, r0] = edges(y, top), [l1, r1] = edges(y2, top);
    hl(g, l0 - 1, r0 + 1, y, dark ? "C" : "b");
    line(g, l0, y + 1, r1, y2, dark ? "c" : "l");
    line(g, r0, y + 1, l1, y2, dark ? "C" : "q");
  }
  const [l, r] = edges(TH - 1, top);
  hl(g, l - 1, r + 1, TH - 1, dark ? "C" : "b");
  for (const [x, y] of [[10, 35], [24, 26], [11, 17]]) if (y >= top + 2) dryTree(g, x, y, dark);
}
function lyingTree(g, x, y, dir) {
  line(g, x, y, x + dir * 12, y, "c");
  for (const [i, len] of [[2, 4], [4, 4], [6, 3], [8, 2]]) {
    line(g, x + dir * i, y, x + dir * (i - 1), y - len, i % 4 ? "V" : "v");
    line(g, x + dir * i, y, x + dir * (i - 1), y + len, i % 4 ? "v" : "V");
  }
}
function pallet(g, x, y) {
  for (const dy of [0, 3, 6]) hl(g, x, x + 12, y + dy, dy === 3 ? "q" : "l");
  for (const dx of [2, 10]) line(g, x + dx, y, x + dx, y + 6, "c");
}
function materials() {
  const g = grid(TW, TH); fir(g);
  pallet(g, 2, 35);
  lyingTree(g, 3, 29, 1); lyingTree(g, 32, 32, -1);
  line(g, 20, 38, 33, 34, "q"); line(g, 21, 41, 34, 38, "l"); line(g, 3, 33, 13, 36, "b");
  return out(g);
}
function built(top) { const g = grid(TW, TH); lattice(g, top); fir(g); return out(g); }
function tongue(g, cx, base, height, width, lean = 0) {
  for (let j = 0; j < height; j++) {
    const t = height === 1 ? 0 : j / (height - 1), half = Math.max(0, Math.round((width / 2) * (1 - t * 0.82)));
    const mid = Math.round(cx + lean * t), y = base - j;
    if (y < 0 || y >= g.length) continue;
    for (let dx = -half; dx <= half; dx++) {
      const x = mid + dx;
      if (x < 0 || x >= g[y].length) continue;
      const ad = Math.abs(dx);
      let ch = ad >= half ? "R" : ad >= half - 1 ? "E" : t < 0.62 ? "F" : "E";
      if (j >= height - 2) ch = ad >= half ? "R" : "E";
      const old = g[y][x];
      if (ch === "R" && old !== ".") continue;
      if (ch === "E" && old === "F") continue;
      g[y][x] = ch;
    }
  }
}
const FLAME_TONGUES = [[17, 43, 36, 15, -2], [9, 42, 28, 11, -3], [26, 42, 30, 12, 3], [4, 42, 18, 8, -4], [32, 42, 20, 8, 4], [13, 30, 20, 7, -3], [23, 32, 16, 7, 3]];
function varyFlames(rows, masked) {
  // Each flame run shifts sideways by at most one pixel, in place: never
  // onto timber, never into another run, and a lone pixel stays put.
  return rows.map((row, y) => {
    const g = row.split(""), mask = masked[y], width = mask.length, out = g.slice(), runs = [];
    for (let x = 0; x < width;) {
      if (!/[EFR]/.test(g[x])) { x++; continue; }
      const s = x;
      while (x < width && /[EFR]/.test(g[x])) x++;
      runs.push([s, x - 1]);
    }
    const shifts = runs.map(([s, e], i) => {
      if (e - s < 1) return 0;
      const want = (y + i) % 2 ? -1 : 1;
      for (const d of [want, -want]) {
        if (s + d < 0 || e + d >= width) continue;
        let ok = true;
        for (let x = s + d; x <= e + d; x++) if (mask[x] !== ".") { ok = false; break; }
        if (ok) return d;
      }
      return 0;
    });
    for (let i = 0; i < runs.length; i++) for (let j = i + 1; j < runs.length; j++) {
      if (!shifts[i] || !shifts[j]) continue;
      const [s1, e1] = runs[i], [s2, e2] = runs[j];
      if (s1 + shifts[i] <= e2 + shifts[j] && s2 + shifts[j] <= e1 + shifts[i]) { shifts[i] = 0; shifts[j] = 0; }
    }
    runs.forEach(([s, e], i) => {
      const d = shifts[i];
      if (!d) return;
      for (let x = s; x <= e; x++) out[x] = ".";
      for (let x = s; x <= e; x++) out[x + d] = g[x];
    });
    return out.join("");
  });
}
function flames(variant = 0) {
  const fire = grid(TW, TH);
  for (const args of FLAME_TONGUES) tongue(fire, ...args);
  fir(fire, true); lattice(fire, BODY_TOP, true);
  const rows = out(fire);
  if (!variant) return rows;
  const mask = grid(TW, TH); fir(mask, true); lattice(mask, BODY_TOP, true);
  return varyFlames(rows, mask);
}
function catching() {
  const g = built(BODY_TOP).map((r) => r.split(""));
  for (const [x, y, ch] of [[13, 42, "E"], [14, 41, "E"], [15, 42, "F"], [16, 41, "E"], [18, 42, "E"], [19, 41, "F"], [20, 42, "E"]]) px(g, x, y, ch);
  return g.map((r) => r.join(""));
}
function smouldering() {
  const g = grid(TW, TH);
  for (const args of [[8, 42, 6, 5, -1], [16, 43, 5, 5, 0], [25, 42, 7, 5, 1]]) tongue(g, ...args);
  fir(g, true); lattice(g, BODY_TOP, true);
  return out(g);
}
const BASE_TOWER = [materials(), built(28), built(19), built(BODY_TOP), catching(), flames(0), flames(1), smouldering()];
function snowCap(rows) {
  const g = rows.map((r) => r.split(""));
  for (let y = 6; y < TH; y++) for (let x = 0; x < TW; x++) if (["b", "l", "q", "c"].indexOf(g[y][x]) >= 0 && g[y - 1][x] === ".") g[y][x] = "n";
  return g.map((r) => r.join(""));
}
const TOWER = [...BASE_TOWER, ...BASE_TOWER.slice(0, 4).map(snowCap)];
const STATES = { materials: 0, build1: 1, build2: 2, unlit: 3, catch: 4, flames: [5, 2], smoulder: 7, materialsSnow: 8, build1Snow: 9, build2Snow: 10, unlitSnow: 11 };
const SNOW_STATE = { materials: "materialsSnow", build1: "build1Snow", build2: "build2Snow", unlit: "unlitSnow" };
const withSnow = (state, family) => family === "snow" && SNOW_STATE[state] ? SNOW_STATE[state] : state;
function childLogs(g) {
  line(g, 3, 10, 20, 7, "c"); line(g, 3, 7, 20, 10, "c"); hl(g, 2, 21, 11, "c");
  for (const x of [5, 11, 17]) px(g, x, 9, "q");
}
const CHILD_FIRE = (() => {
  const unlit = grid(TW - 12, 12); childLogs(unlit);
  const burn = grid(TW - 12, 12);
  for (const args of [[5, 10, 7, 5, -1], [11, 10, 10, 7, 1], [18, 10, 7, 5, 1]]) tongue(burn, ...args);
  childLogs(burn);
  const mask = grid(TW - 12, 12); childLogs(mask);
  const low = unlit.map((r) => r.slice());
  for (const [x, y] of [[5, 10], [6, 9], [10, 10], [12, 9], [16, 10], [18, 9]]) px(low, x, y, "E");
  return [out(unlit), out(burn), varyFlames(out(burn), mask), out(low)];
})();
const CHILD_STATES = { unlit: 0, flames: [1, 2], smoulder: 3 };
const FF = (frames, o = {}) => ({ frames, pal: FF_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, FF(personArt(who))])),
  ...Object.fromEntries(Object.entries(GRIDS).flatMap(([kind, rows]) => [[`${kind}Snow`, FF(snowTop(rows, { rel: true }), { ring: false })], [`${kind}Shades`, FF(shadesOn(rows, shadesAt([], true)), { ring: false })]])),
  tower: FF(TOWER), childFire: FF(CHILD_FIRE), wood: FF([WOOD]), tree: FF([DRY_TREE]), bread: FF([BREAD]), handTorch: FF([HAND_TORCH]), spark: FF(SPARK, { scale: 1 }),
};
const sprites = lazyArt(ART);

// ---- pure story choices
const BACK = { freezing: 0, cold: 4, mild: 10, warm: 18, hot: 26 };
const GLOW_MAX = 100;
const dryWet = (ctx) => (ctx.wet || 0) > 0 && !["rain", "storm", "snow", "exceptional"].includes(ctx.family);
const glowOf = (ctx) => ctx.family === "fog" ? GLOW_MAX : ctx.family === "rain" || WILD(ctx.family) ? 46 : ctx.band === "hot" ? 70 : lampsLit(ctx) ? 88 : 64;
function plan(ctx, st = {}) {
  st = st || {};
  const c = cell(ctx), f = ctx.family, wild = WILD(f), end = f === "rain" || wild ? "smoulder" : "flames";
  const lit = ctx.part === "day" && !!st.lit, cold = ["freezing", "cold"].includes(ctx.band);
  const p = {
    scene: "waiting", opener: null, tower: "materials", grow: null, end, child: null,
    glow: glowOf(ctx), scale: ctx.band === "hot" ? 0.8 : ctx.band === "warm" ? 0.9 : 1,
    back: (BACK[ctx.band] == null ? 10 : BACK[ctx.band]) + (windOf(ctx) >= 2 ? 14 : 0),
    upwind: windOf(ctx) >= 2 ? -1 : 0, wild, catchMs: f === "rain" || dryWet(ctx) ? 4500 : 2200,
    look: skyLook(ctx, { warm: cold && lit }), loads: wild ? 1 : 2,
  };
  if (lit) return { ...p, scene: "burning", tower: end };
  if (ctx.part === "lead") {
    const built = Math.min(3, st.built || 0);
    if (c === 0) return built ? { ...p, tower: ["materials", "build1", "build2", "unlit"][built] } : p;
    if (c >= 4) return { ...p, scene: "guard", tower: "unlit" };
    const floor = c === 1 ? 0 : c === 2 ? 1 : 2, limit = floor + 1;
    const stage = Math.max(floor, built);
    return { ...p, scene: "stack", tower: ["materials", "build1", "build2", "unlit"][stage], grow: stage < limit ? stage + 1 : null };
  }
  if (c === 0) return { ...p, scene: "guard", tower: "unlit" };
  if (c === 1) return { ...p, scene: "dawn", tower: "unlit" };
  if (c === 2) return { ...p, scene: "bread", tower: "unlit" };
  if (c === 3) return { ...p, scene: "children", tower: "unlit", child: st.childLit ? end : "unlit", look: skyLook(ctx, { warm: cold && !!st.childLit }) };
  if (c === 4) return { ...p, scene: "torches", tower: "unlit" };
  return { ...p, scene: "burning", opener: "lighting", tower: "unlit" };
}
function ringN(width, ctx, phone = false) {
  if (phone || WILD(ctx.family)) return 2;
  return Math.min(5, (width < 260 ? 2 : width < 360 ? 3 : 4) + (ctx.band === "freezing" ? 1 : 0));
}
const BODY_W = 28, FIRE_GAP = 8, BODY_GAP = 4;
const clearOf = (x, half, blocks) => blocks.every((b) => x + half + FIRE_GAP <= b.l || x - half - FIRE_GAP >= b.r);
const pathClear = (from, to, half, blocks) => {
  const l = Math.min(from, to) - half, r = Math.max(from, to) + half;
  return blocks.every((b) => r + FIRE_GAP <= b.l || l - FIRE_GAP >= b.r);
};
// Prefer the upwind left when smoke leans right. Tighter retreats and then
// the other side are fallbacks; every returned place fits a whole body and
// clears every fire box, not just the fire being watched. A place never
// lies behind another fire box from the fire being watched: with the
// tower between a watcher and the children's fire, that watcher is left
// out rather than put across the tower.
function watchSpots(cx, lo, hi, n, back = 0, first = 1, upwind = 0, given = []) {
  const blocks = given, target = blocks.find((b) => cx >= b.l && cx <= b.r) || { l: cx - 30, r: cx + 30 };
  const half = BODY_W / 2, out = [], seen = new Set();
  const passes = upwind ? [[upwind], [-upwind]] : [[first, -first]];
  for (const sides of passes) {
    for (const retreat of [...new Set([Math.max(0, back), Math.round(Math.max(0, back) / 2), 0])]) {
      for (const extra of [0, 12, 26, 42, 60, 82, 106, 132, 160, 190, 224, 260, 300]) for (const side of sides) {
        const edge = side < 0 ? cx - target.l : target.r - cx;
        const x = Math.round(cx + side * (edge + half + FIRE_GAP + retreat + extra));
        if (seen.has(x) || x - half < lo || x + half > hi || !clearOf(x, half, blocks)) continue;
        if (blocks.some((b) => b !== target && b.l < Math.max(cx, x) && b.r > Math.min(cx, x))) continue;
        if (out.some((v) => Math.abs(v - x) < BODY_W + BODY_GAP)) continue;
        seen.add(x); out.push(x);
        if (out.length >= n) return out;
      }
    }
    if (out.length) return out.slice(0, n);
  }
  return out;
}

// ---- decorations
const BOX_W = 112;
const phoneOf = () => innerWidth < 600;
function steady(box) { const g = box.el.querySelector(".ember-g .glow"); if (g) { g.style.animation = "none"; g.style.opacity = "0.84"; } }
function towerCard(run, D) {
  const all = DECOR.forDecor(run.owner), kept = D.el && all.find((c) => c.el === D.el);
  if (kept) return kept;
  const cards = upperCards(all, 150), own = ownCard(run);
  const card = pickCard(cards.filter((c) => c.width >= 220), 220, { room: 96, tall: 84, own }) || pickCard(cards, 150, { room: 96, tall: 84, own });
  if (card) D.el = card.el;
  return card;
}
function layStage(X) {
  const { run, ctx, p, W, S, D } = X;
  if (!W.el) { const card = towerCard(run, D); if (!card) return; W.el = card.el; W.small = card.width < 260; }
  const card = DECOR.forDecor(run.owner).find((c) => c.el === W.el);
  if (!card) return;
  const scale = p.scale * (W.small ? 0.8 : 1), state = withSnow(p.tower, ctx.family);
  if (!propLive(W.tower)) {
    W.tower = emberFire(run, card, {
      id: "funken", sprite: S.tower, frames: STATES, lit: TOWER, state, at: p.upwind ? 0.78 : 0.6, w: BOX_W, scale, step: 1100,
      glow: p.glow, glowMax: GLOW_MAX, glowAt: [SPR_W / 2, SPR_H - GLOW_MAX / 2], smokeAt: [SPR_W / 2, p.end === "smoulder" ? SPR_H - 12 : BODY_TOP * 2 + 10], grow: (b) => fadeIn(b, 1200), leave: fadeOut, drawn: steady,
    });
  } else {
    const d = W.tower;
    d.ember.smokeAt = [SPR_W / 2, p.end === "smoulder" ? SPR_H - 12 : BODY_TOP * 2 + 10];
    if (d.data.scale !== scale || d.data.glow !== p.glow) { d.data.scale = scale; d.data.glow = p.glow; DECOR.redraw(d); }
    emberSet(run, d, state, 1800);
  }
  layChild(X, card);
}
function layChild(X, card) {
  const { run, W, S, p } = X;
  if (p.child == null) {
    const d = propLive(W.child); W.child = null;
    if (d) emberSet(run, d, "unlit", 700).then(() => { if (!d.dead) DECOR.retire(d); });
    return;
  }
  const state = p.child, scale = p.scale, glow = Math.min(24, Math.round(p.glow * 0.3));
  if (!propLive(W.child)) {
    const tb = firstBox(W.tower), at = tb && tb.x + tb.w / 2 < card.left + card.width / 2 ? 0.85 : 0.15;
    W.child = emberFire(run, card, {
      id: "kinder", sprite: S.childFire, frames: CHILD_STATES, lit: CHILD_FIRE, state, at, w: 72, scale, step: 1100,
      glow, glowMax: 24, glowAt: [26, 16], smokeAt: [26, state === "smoulder" ? 22 : 10], smoke: true, grow: fadeIn, leave: (g) => fadeOut(g, 2000), drawn: steady,
    });
  } else {
    const d = W.child;
    d.ember.smokeAt = [26, state === "smoulder" ? 22 : 10];
    if (d.data.scale !== scale || d.data.glow !== glow) { d.data.scale = scale; d.data.glow = glow; DECOR.redraw(d); }
    emberSet(run, d, state, 1600);
  }
}
const towerOf = (W) => propLive(W.tower);
const childOf = (W) => propLive(W.child);
function growTower(X) {
  if (X.p.grow == null) return true;
  diaryMark(X.D, "built", X.p.grow);
  const d = towerOf(X.W);
  return d ? emberSet(X.run, d, withSnow(["materials", "build1", "build2", "unlit"][X.p.grow], X.ctx.family), 1600) : true;
}
async function lightTower(X) {
  const { run, p, D, W } = X, d = towerOf(W);
  diaryMark(D, "lit");
  if (!d) return true;
  await emberSet(run, d, "catch", p.catchMs);
  return emberSet(run, d, p.end, 3400);
}
function lightChild(X) {
  diaryMark(X.D, "childLit");
  const d = childOf(X.W);
  return d ? emberSet(X.run, d, X.p.end, X.p.catchMs / 2) : true;
}
function driftEmbers(X, child = false) {
  const d = child ? childOf(X.W) : towerOf(X.W), b = d && firstBox(d);
  if (!b || windOf(X.ctx) < 2) return;
  const lean = EMBER_LEAN[windOf(X.ctx)];
  rise(X.run, d.g, X.S.spark, b.x + b.w / 2, b.y + b.h - 18, { up: 9, dx: lean + 5, ms: 2400, op: 0.65, clear: true });
}

// ---- cast and routes
const NAMES = { builderA: "builder", builderB: "builder", guard: "guard", villager: "villager", parent: "parent", torch: "torch", child: "child" };
function member(X, spec) {
  const { C, S, run, look } = X, kind = PEOPLE[spec.who][0], kid = kind === "child", carried = spec.carry || [], seated = !!spec.seated, down = seated ? 6 : 0;
  const lk = carried.length && look.acc === "umbrella" ? { ...look, acc: null } : look;
  const mouth = kid ? [4, 8 + down] : [6, 10 + down], brow = kid ? [4, 7 + down] : [6, 8 + down];
  const a = C.actor(S[spec.who], NAMES[spec.who], {
    dress: (el) => LOOKS.dress(run, el, lk, {
      umbrella: kid ? [3, -16 + down] : [4, -17 + down], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: spec.who === "torch" ? 35 : 80,
      mouth, brow,
    }),
  });
  const m = { ...spec, a, props: {}, mouth, brow, seated };
  for (const k of carried) m.props[k] = run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k);
  if (carried.includes("handTorch")) a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(26, 18, 3, { opacity: 0.48, attrs: 'data-look="torch-glow"' }));
  if (carried.length) a.carry = CARRY;
  return m;
}
function setSeated(m, seated) {
  if (m.seated === seated) return;
  const dy = seated ? 6 : -6;
  m.seated = seated; m.mouth[1] += dy; m.brow[1] += dy;
  const umbrella = m.a.el.querySelector('img[data-look="umbrella"]');
  if (umbrella) umbrella.style.top = `${parseFloat(umbrella.style.top) + dy}px`;
}
const hold = (C, m, f, ms, d = m.a.d) => $(C.hold([[m.a, f, d]], ms));
const toward = (X, m) => Math.sign(X.cx - m.a.x) || 1;
function exitDirection(X, m) {
  const blocks = fireBlocks(X, X.L.c), preferred = Math.sign(m.a.x - X.cx) || -X.dir;
  return [preferred, -preferred].find((d) => pathClear(m.a.x, d > 0 ? X.L.c.r + 90 : X.L.c.l - 90, BODY_W / 2, blocks)) || 0;
}
const leaveAll = (X, M) => Promise.all(M.map((m) => ({ m, d: exitDirection(X, m) }))
  .sort((a, b) => a.d === b.d ? a.d * (b.m.a.x - a.m.a.x) : a.d - b.d)
  .map(({ m, d }, i) => X.C.wait(i * 250).then((ok) => {
    if (!ok) return false;
    if (d) return X.C.exit(m.a, d);
    return X.C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 500);
  })));
const pace = (X) => { const k = X.look.hurry ? LOOKS.HURRY : 1; return { speed: 58 * k, cycle: 500 / k }; };
async function skyBeat(X, M, ms = 1300) {
  const { C, p, run } = X;
  if (!M.length) return true;
  if (p.look === "warm") return $(C.hold(M.map((m) => [m.a, WARM, toward(X, m)]), ms));
  if (p.look === "palm") return $(C.hold(M.map((m) => [m.a, REACH, toward(X, m)]), ms));
  M.forEach((m) => nod(run, m.a));
  return $(C.wait(ms));
}
function fireBlocks(X, card) {
  if (!card) return [];
  return [towerOf(X.W), childOf(X.W)].map((d) => d && firstBox(d)).filter((b) => b && b.card.el === card.el).map((b) => ({ l: b.x, r: b.x + b.w }));
}
function fireVisit(X, d, preferred = 0) {
  const P = propLeg(X.run, d, 0);
  if (!P || !P.box) return null;
  const r = routeToCard(X.run, P.box.card.el, X.side, { room: 50 });
  if (!r) return null;
  const dir = preferred || legDir(r.legs[r.k]), c = P.leg.c;
  const L = { ...P.leg, x0: dir > 0 ? c.l + 26 : c.r - 26, x1: dir > 0 ? c.r - 26 : c.l + 26 };
  r.legs[r.k] = L;
  // The hop onto this leg arcs from the leg before's end to L.x0. When
  // that end is on the other side of the box, the arc would cross the
  // box: drop in on this card instead, with no legs before it.
  const prev = r.k > 0 ? r.legs[r.k - 1] : null, bx = P.box.x, br = P.box.x + P.box.w;
  if (prev && (prev.x1 < bx && L.x0 > br || prev.x1 > br && L.x0 < bx)) return { legs: [L], k: 0, card: r.card, L, dir, box: P.box };
  return { ...r, L, dir, box: P.box };
}
async function atTower(X, specs, act, quick, child = false) {
  const { run, W, p } = X, d = child ? childOf(W) : towerOf(W), v = d && fireVisit(X, d);
  if (!v) { if (quick) await quick(X); return stroll(X, specs); }
  const { box: b, L, dir } = v, cx = b.x + b.w / 2, blocks = fireBlocks(X, L.c), list = specs.filter(Boolean);
  const burning = p.scene === "burning" || p.scene === "children";
  const spots = watchSpots(cx, L.c.l + 26, L.c.r - 26, list.length, burning ? p.back : 0, X.side > 0 ? -1 : 1, burning ? p.upwind : 0, blocks);
  if (!spots.length) { if (quick) await quick(X); return stroll(X, list); }
  return castPass(run, { side: X.side, legs: v.legs, stand: STAND, ...pace(X) }, async (C, legs) => {
    const Y = { ...X, C, legs, L, dir, cx };
    const M = list.slice(0, spots.length).map((s, i) => member(Y, { ...s, x: spots[i] }));
    const go = async (m, i) => {
      if (!(await C.wait(m.lag == null ? i * 750 : m.lag))) return false;
      const face = Math.sign(cx - m.x) || dir;
      if (!pathClear(L.x0, m.x, BODY_W / 2, blocks)) { if (!(await C.drop(m.a, L, m.x, face))) return false; }
      else if (!(await walkRoute(C, legs, m, v.k, m.x, { slip: () => X.look.slip && !m.carry && !Y.slipped && (Y.slipped = true) }))) return false;
      C.pose(m.a, STAND, toward(Y, m));
      return true;
    };
    if (!(await Promise.all(M.map(go))).every(Boolean)) return;
    if ((await act(Y, M)) === false) return;
    await leaveAll(Y, M);
  });
}
function stroll(X, specs) {
  const list = specs.filter(Boolean).slice(0, 3);
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const Y = { ...X, C }, M = (list.length ? list : [{ who: "villager" }]).map((s) => member(Y, s));
    await Promise.all(M.map((m, i) => C.wait(i * 800).then((ok) => ok && C.stroll(m.a, X.side, 10000))));
  });
}
function ringSpecs(X, child = false) {
  const { run, W, ctx } = X, d = child ? childOf(W) : towerOf(W), b = d && firstBox(d), card = b && DECOR.forPass(run.owner).find((c) => c.el === b.card.el);
  const n = ringN(card ? card.width : 0, ctx, phoneOf());
  const adults = ["villager", "parent", "builderA", "builderB"].slice(0, Math.max(1, n - 1)).map((who) => ({ who }));
  return (child ? [{ who: "child" }, ...adults] : [...adults, { who: "child" }]).slice(0, n);
}

// ---- scenes
async function guardScene(X, dawn) {
  const d = towerOf(X.W), v = d && fireVisit(X, d);
  if (!v) return stroll(X, [{ who: "guard" }]);
  const cx = v.box.x + v.box.w / 2, blocks = fireBlocks(X, v.L.c);
  const spots = watchSpots(cx, v.L.c.l + 26, v.L.c.r - 26, 1, 0, X.side > 0 ? -1 : 1, 0, blocks);
  if (!spots.length) return stroll(X, [{ who: "guard" }]);
  return castPass(X.run, { side: X.side, legs: v.legs, stand: STAND, ...pace(X) }, async (C, legs) => {
    const L = legs[v.k], Y = { ...X, C, legs, L, dir: v.dir, cx }, m = member(Y, { who: "guard", seated: true });
    const face = Math.sign(cx - spots[0]) || v.dir;
    if (!(await routeStepIn({ C, L }, m.a, spots[0], face, 800, L.y, SIT))) return;
    if (!dawn) {
      await hold(C, m, SIT, 6200, face);
      await C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 900);
      return;
    }
    await hold(C, m, SIT, 700, face);
    setSeated(m, false); C.pose(m.a, STAND, face);
    await hold(C, m, LOOK, 800, face);
    const out = exitDirection(Y, m);
    if (out) await routeStepOut({ C, L }, m.a, out);
    else await C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 500);
  });
}
const B_A = (o = {}) => ({ who: "builderA", ...o });
const B_B = (o = {}) => ({ who: "builderB", carry: ["wood"], ...o });
const SCENES = {
  waiting: (X) => atTower(X, [B_A()], async (Y, [m]) => {
    await hold(Y.C, m, LOOK, 1800, toward(Y, m));
    return skyBeat(Y, [m], 700);
  }),
  stack: (X) => atTower(X, [B_A({ carry: ["tree"] }), B_B({ lag: 750 })], async (Y, M) => {
    const { C, p } = Y;
    for (let i = 0; i < p.loads; i++) for (const m of M) {
      if (i > 0) {
        // Fetch the next load: a few steps away from the tower, pick it
        // up there, and carry it back to the same place.
        const k = m.who === "builderA" ? "tree" : "wood";
        const home = m.a.x, away = Math.sign(home - Y.cx) || Y.dir;
        const lo = Math.min(Y.L.x0, Y.L.x1), hi = Math.max(Y.L.x0, Y.L.x1);
        const far = Math.min(hi, Math.max(lo, home + away * 44));
        if (far !== home) {
          await C.walk(m.a, Y.L, far);
          await hold(C, m, REACH, 300, away);
        }
        m.props[k] = Y.run.wear(m.a.el, Y.S[k], HOLD[k][0], HOLD[k][1], k);
        m.a.carry = CARRY;
        if (far !== home) await C.walk(m.a, Y.L, home);
      }
      await hold(C, m, REACH, p.wild ? 350 : 650, toward(Y, m));
      if (m.props.wood) { propDrop(m.a, "wood"); m.props.wood = null; m.a.carry = null; }
      if (m.props.tree) { propDrop(m.a, "tree"); m.props.tree = null; m.a.carry = null; }
      C.pose(m.a, STAND, toward(Y, m));
      await $(C.wait(250));
    }
    await growTower(Y);
    return skyBeat(Y, M, 900);
  }, growTower),
  guard: (X) => guardScene(X, false),
  dawn: (X) => guardScene(X, true),
  bread: (X) => atTower(X, [{ who: "parent", carry: ["bread"] }, { who: "child", lag: 800 }], async (Y, M) => {
    await $(Y.C.hold(M.map((m) => [m.a, m.carry ? REACH : STAND, toward(Y, m)]), 2300));
    return skyBeat(Y, M, 900);
  }),
  children: (X) => {
    const specs = ringSpecs(X, true);
    return atTower(X, specs, async (Y, M) => {
      if (!Y.D.st.childLit) {
        await $(Y.C.wait(500));
        await lightChild(Y);
        Y.p = { ...Y.p, look: skyLook(Y.ctx, { warm: ["freezing", "cold"].includes(Y.ctx.band) }) };
      }
      driftEmbers(Y, true);
      await skyBeat(Y, M, 2200);
      return $(Y.C.wait(1600));
    }, lightChild, true);
  },
  torches: (X) => procession(X, false),
  lighting: (X) => procession(X, true),
  burning: (X) => atTower(X, ringSpecs(X), async (Y, M) => {
    driftEmbers(Y);
    await skyBeat(Y, M, 2300);
    await $(Y.C.hold(M.map((m) => [m.a, STAND, toward(Y, m)]), 1400));
    return skyBeat(Y, M.slice(0, 2), 1000);
  }),
};
function procession(X, lighting) {
  const { run, W, side, p } = X, d = towerOf(W), ph = phoneOf(), routeSide = lighting && p.upwind ? 1 : side;
  const specs = [{ who: "torch", carry: ["handTorch"] }, { who: "torch", carry: ["handTorch"] }, !ph && { who: "parent" }, { who: "child" }].filter(Boolean);
  const v = d && fireVisit({ ...X, side: routeSide }, d, lighting && p.upwind ? 1 : 0);
  if (!v) { if (lighting) return Promise.all([lightTower(X), stroll(X, specs)]).then(() => undefined); return stroll(X, specs); }
  const { box: b, L, dir } = v, cx = b.x + b.w / 2, blocks = fireBlocks(X, L.c), nearSide = lighting && p.upwind ? p.upwind : -dir;
  const lightingSide = p.upwind || -dir, lightX = lightingSide < 0 ? b.x - BODY_W / 2 - FIRE_GAP : b.x + b.w + BODY_W / 2 + FIRE_GAP;
  const rawSpots = watchSpots(cx, L.c.l + 26, L.c.r - 26, specs.length, lighting ? p.back : 0, nearSide, nearSide, blocks);
  let spots = rawSpots.filter((x) => pathClear(L.x0, x, BODY_W / 2, blocks)).slice(0, specs.length);
  let dropIn = false, lightSide = lightingSide;
  if (lighting && !spots.length && rawSpots.length) {
    // Narrow card with the walk coming from the crowded side: every
    // walking place is rejected, but the free side still has room.
    // Drop the lighter (and those with him) in there instead.
    const half = BODY_W / 2, lo = L.c.l + 26, hi = L.c.r - 26;
    for (const s of [lightingSide, -lightingSide]) {
      const lx = s < 0 ? b.x - half - FIRE_GAP : b.x + b.w + half + FIRE_GAP;
      if (lx - half < lo || lx + half > hi || !clearOf(lx, half, blocks)) continue;
      lightSide = s; dropIn = true;
      spots = [lx, ...rawSpots.filter((x) => Math.abs(x - lx) >= BODY_W + BODY_GAP)].slice(0, specs.length);
      break;
    }
  }
  if (!spots.length) { if (lighting) return Promise.all([lightTower(X), stroll(X, specs)]).then(() => undefined); return stroll(X, specs); }
  if (lighting && !dropIn) {
    const half = BODY_W / 2, lo = L.c.l + 26, hi = L.c.r - 26;
    const usable = lightX - half >= lo && lightX + half <= hi && clearOf(lightX, half, blocks) && pathClear(L.x0, lightX, half, blocks);
    if (usable) { spots.splice(0, spots.length, lightX, ...spots.filter((x) => Math.abs(x - lightX) >= BODY_W + BODY_GAP)); spots.length = Math.min(spots.length, specs.length); }
  }
  return castPass(run, { side: routeSide, legs: v.legs, stand: STAND, ...pace(X) }, async (C, legs) => {
    const Y = { ...X, C, legs, L, dir, cx }, M = specs.slice(0, spots.length).map((s, i) => member(Y, { ...s, x: spots[i] }));
    const stop = { leg: v.k, x: spots[0], spots: spots.map((x) => ({ leg: v.k, x })), end: true, action: () => true };
    const slip = X.look.slip && { leg: 0, min: 90, frame: 5, who: (m) => !m.carry };
    if (dropIn) {
      const dropped = await Promise.all(M.map(async (m, i) => {
        if (!(await C.wait(i * 400))) return false;
        const face = Math.sign(cx - m.x) || dir;
        if (!(await C.drop(m.a, L, m.x, face))) return false;
        C.pose(m.a, STAND, face);
        return true;
      }));
      if (!dropped.every(Boolean)) return;
    } else if (!(await groupPass(C, legs, M, { side: routeSide, gap: 32, formation: "line", beat: "all", stops: [stop], stand: STAND, slip }))) return;
    if (!lighting) {
      await $(C.hold(M.map((m) => [m.a, STAND, toward(Y, m)]), 2600));
      await skyBeat(Y, M.slice(0, 2), 900);
      await leaveAll(Y, M);
      return;
    }
    const light = M[0];
    await hold(C, light, REACH, 900, -lightSide);
    const lit = lightTower(Y);
    Y.p = { ...p, look: skyLook(Y.ctx, { warm: ["freezing", "cold"].includes(Y.ctx.band) }) };
    C.pose(light.a, STAND, -lightSide);
    await lit;
    driftEmbers(Y);
    await skyBeat(Y, M, 2400);
    await $(C.wait(900));
    await leaveAll(Y, M);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const W = run.ff || (run.ff = { side: -1 });
  W.side = -W.side;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "ffDate", { el: null }), p = plan(ctx, D.st);
  if (ctx.part === "lead" && cell(ctx) >= 4 && (D.st.built || 0) < 3) diaryMark(D, "built", 3);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) };
  layStage(X);
  await SCENES[p.opener || p.scene](X);
  await run.sleep(1200);
}

defineSeason({
  id: "funkenfeuer-de",
  name: "Funkenfeuer",
  aka: ["Funkensonntag", "Funken"],
  since: "0.3.3",
  cultures: ["germany"],
  region: ["Baden-Württemberg", "Bavaria"],
  date: DATE.westernEaster(-42),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the Funken tower", id: "funken", min: 1 },
  },
  internals: {
    ART, ADULT, CHILD, PEOPLE, TOWER, BASE_TOWER, STATES, CHILD_FIRE, CHILD_STATES, STAND, REACH, CARRY, WARM, SIT, LOOK,
    GLOW_MAX, plan, ringN, watchSpots, glowOf, withSnow, dryWet,
  },
});
} // end of the show's own code
}
