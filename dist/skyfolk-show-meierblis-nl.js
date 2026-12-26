// Skyfolk 0.3.4, show file "meierblis-nl": built from src/seasons/meierblis-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "meierblis-nl";
export const helpers = ["diary","embers","props","route","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, KEEP, LOOKS, PAL, WILD, blankCost, blankFirst, boxesOf, cardLeg, castPass, defineSeason, diaryMark, diaryOf, emberFire, emberSet, emberSmoke, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, hl, homeFrom, lampsLit, lazyArt, line, nod, onActor, onCardEl, onLeg, out, ownCard, propDrop, propLive, propSet, px, safe, shadesAt, shadesOn, shown, smallHours, snowTop, spotNeed, steadyGlowHtml, sweat, tilesHtml, tint, upperCards, windOf } = K;
{ // the show's own code
// meierblis-nl: Meierblis, the May bonfires of Texel, 30 April (the 29th when the 30th is a Sunday), two lead-up days (islanders carry wood to the stack, a trailer tips a last load on the second; on the day children build a hut, the tall stack is lit at dusk, people sit and stand round it, children roast potatoes at a small fire of their own, and late in the evening it sinks to a red heap)
//
// One tall stack of wood stands on one card, at the edge of a village by the
// sea (the houses and the sea stand on a second card where there is one). The
// stack is one ember fire (helper family embers): its states change by slow
// cross-fades, its glow is held still. The children's small fire, the hut and
// the field grass are drawn in the stack's own box, at a fixed distance from
// it. Nothing but wood burns. People keep a gap from both fires: each comes
// to a place from its own side and never walks past a fire, and the one who
// lights the stack is back in place before it catches.
//
// What the date has seen is kept (the diary): how high the stack stands, the
// trailer's load, whether the stack was lit, since when it has burned in the
// dark and whether it has burned down: what has burned does not come back.
// A storm, strong wind or wild weather keeps an unlit stack unlit; a burning
// one burns on in plain wind, and a storm or wild weather lets it sink to
// embers for good.
//
// The story plays only where its stack can be seen. When a scroll takes the
// stack's card away, the stack moves to a card in view before anybody comes;
// where nobody can walk on the cards (one row of them) its steps come all
// the same while the people stroll past below.

// ---- art
const MB_PAL = {
  ...PAL, ...EMBER,
  c: "#4a3826", t: "#735636", q: "#9a7a4c", p: "#3f6a34", m: "#6a9440", h: "#8a4a68", i: "#2f4466",
  x: "#5f6e3c", z: "#3d6e8c", j: "#c2c6cc", V: "#a4492f", Z: "#6f9cbc", N: "#2b4666", M: "#d9b98a",
}; // c t q wood (dark to light), p m prunings, h plum, i navy, x olive, z petrol, j grey, V roof, Z N sea day and night, M evening gleam

// People, facing right: H hair, J coat, L trousers, B boots. Adults 12 × 16,
// children 10 × 13. Frames: walk 0-3, jump 4, slip 5, stand 6, reach 7,
// look up 8, carry 9 and 10 (a laden walk), sit 11, kneel 12.
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...JJJJJJ..."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const A_REACH = { 7: "..JJJJJJJJss", 9: "..JJJJJJJ..." };
const A_UP = { 2: ".s.Hsssss.s.", 3: ".J.Hsssks.J.", 4: "..J.ssss.J..", 5: "..JJJJJJJJ..", 9: "...JJJJJJ..." };
const A_CARRY = { 7: "..JJJJJJJss.", 8: "..JJJJJJJJ..", 9: "..JJJJJJJ..." };
const BLANK12 = "............";
const adultFrames = () => [
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => [...A_TOP, ...A_LEGS[i]]),
  [...fr(A_TOP, A_REACH), ...A_LEGS[6]], [...fr(A_TOP, A_UP), ...A_LEGS[6]],
  [...fr(A_TOP, A_CARRY), ...A_LEGS[0]], [...fr(A_TOP, A_CARRY), ...A_LEGS[2]],
  [BLANK12, BLANK12, ...A_TOP.slice(0, 10), "...JJJJJJJ..", "...LLLLLLLL.", "........LL..", "........BBB."],
  [BLANK12, BLANK12, BLANK12, ...A_TOP.slice(0, 10), "...LLLLLJs..", "...LL..LLL..", ".BBB....BB.."],
];
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hsssks..", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJ..", "..sJJJJs..", "...JJJJ..."];
const K_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"],
  ["....LLL...", "....LL....", "....BBB..."], [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"],
  ["..LL..LL..", "..LL..LL..", ".BBB..BBB."],
];
const K_REACH = { 7: "..JJJJJJss" };
const K_UP = { 2: ".sHsssss..", 3: ".JHsssksJ.", 4: ".J.ssss.J.", 5: "..JJJJJJ.." };
const K_CARRY = { 7: "..JJJJJJJs" };
const BLANK10 = "..........";
const childFrames = () => [
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => [...K_TOP, ...K_LEGS[i]]),
  [...fr(K_TOP, K_REACH), ...K_LEGS[6]], [...fr(K_TOP, K_UP), ...K_LEGS[6]],
  [...fr(K_TOP, K_CARRY), ...K_LEGS[0]], [...fr(K_TOP, K_CARRY), ...K_LEGS[2]],
  [BLANK10, BLANK10, BLANK10, ...K_TOP.slice(0, 8), "..JJJJLL..", "...LLLLBB."],
  [BLANK10, BLANK10, ...K_TOP.slice(0, 8), "..LLLLJs..", "..LL..LL..", ".BBB..BB.."],
];
const JUMP = 4, SLIP = 5, STAND = 6, REACH = 7, UP = 8, CARRY = 9, SIT = 11, KNEEL = 12;
// Who wears what: [child, hair, coat, trousers, long hair].
const PEOPLE = {
  mem: [false, "b", "i", "k"], vrouw: [false, "a", "h", "i", true], oude: [false, "j", "x", "k"],
  kind: [true, "y", "r", "u"], meisje: [true, "a", "z", "k", true],
};
function peopleFrames(who) {
  const [kid, H, J, L, long] = PEOPLE[who];
  let f = kid ? childFrames() : adultFrames();
  // long hair: two rows of hair down the back of the head, found under the face
  if (long) f = f.map((rows) => { const top = rows.findIndex((r) => r.includes("H")); return rows.map((r, y) => (y === top + 4 || y === top + 5 ? r.slice(0, 2) + "HH" + r.slice(4) : r)); });
  return tint(f, { H, J, L, B: "k" });
}

// The stack, 32 × 56: 0-3 four heights of branches, pallets and stumps
// (unlit), 4 catching at the foot, 5-7 burning (three shapes in turn that
// differ a little), 8 burning low in the rain, 9 burned down to a red heap.
const SW = 32, SH = 56, TOPS = [40, 30, 19, 8];
const hsh = (x, y, k = 0) => {
  let n = Math.imul(x + 11, 73856093) ^ Math.imul(y + 7, 19349663) ^ Math.imul(k + 3, 83492791);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return (n ^ (n >>> 16)) >>> 0;
};
const halfW = (y, top) => 3.5 + 12 * Math.pow((y - top) / Math.max(1, SH - 1 - top), 0.6);
const inStack = (x, y, top) => y >= top && y < SH && Math.abs(x - 15.5) < halfW(y, top);
function heapArt(top) {
  const g = grid(SW, SH);
  for (let y = top; y < SH; y++) for (let x = 0; x < SW; x++) if (inStack(x, y, top)) px(g, x, y, "ccct"[hsh(x, y, 2) % 4]);
  // branches lying every way
  for (let i = 0; i < Math.round((SH - top) * 1.1); i++) {
    const y = top + 2 + (hsh(i, 0, 3) % Math.max(1, SH - top - 3)), half = Math.floor(halfW(y, top)) - 1;
    const x = 16 - half + (hsh(i, 1, 3) % Math.max(1, half * 2)), dx = (hsh(i, 2, 3) % 11) - 5, dy = (hsh(i, 3, 3) % 7) - 3;
    line(g, x, y, Math.max(1, Math.min(SW - 2, x + dx)), Math.max(top, Math.min(SH - 1, y + dy)), "tqtc"[i % 4]);
  }
  // green prunings
  for (const [x, y] of [[9, 50], [21, 44], [12, 36], [19, 27], [14, 17], [24, 52]]) if (y > top + 3) {
    for (let k = 0; k < 14; k++) { const xx = x + (hsh(k, x, 5) % 6) - 3, yy = y + (hsh(k, y, 6) % 4) - 2; if (inStack(xx, yy, top)) px(g, xx, yy, k % 3 ? "p" : "m"); }
  }
  // pallets: two boards and their blocks, and a sawn stump
  for (const [x, y] of [[6, 45], [17, 37], [9, 27]]) if (y > top + 4) {
    hl(g, x, x + 9, y, "l"); hl(g, x, x + 9, y + 3, "l");
    for (const k of [0, 4, 9]) { px(g, x + k, y + 1, "b"); px(g, x + k, y + 2, "b"); }
    px(g, x + 2, y + 1, "a"); px(g, x + 6, y + 2, "a");
  }
  for (const [x, y] of [[20, 50], [8, 34]]) if (y > top + 4) {
    for (let yy = 0; yy < 4; yy++) hl(g, x, x + 4, y + yy, yy === 0 || yy === 3 ? "a" : "b");
    px(g, x + 2, y + 1, "M"); px(g, x + 1, y + 2, "M"); px(g, x + 3, y + 2, "l");
  }
  // twigs sticking out
  for (let i = 0; i < 9; i++) {
    const y = top + 1 + Math.round(((SH - top - 8) * i) / 9), s = i % 2 ? 1 : -1, x = Math.round(15.5 + s * (halfW(y, top) - 1));
    line(g, x, y, x + s * 2, y - 2 - (i % 3 === 0), "t");
  }
  return out(g);
}
// the flames' tongues, narrow and apart so the dark wood shows between them:
// [x, top row, base row, half width]
const TONGUES = [[15, 0, 17, 2], [10, 11, 27, 1], [20, 7, 24, 1], [7, 25, 39, 1], [25, 22, 37, 2], [15, 23, 39, 2], [11, 36, 47, 1], [21, 33, 46, 1], [3, 40, 53, 1], [29, 42, 54, 1],
  [8, 41, 55, 3], [23, 40, 55, 3], [16, 43, 55, 4]];
// In rain: few flames and lower ones, most of them low down or licking out
// past the flanks, so the stack still stands and still reads as a fire.
const DAMP = [[13, 5, 19, 2], [4, 27, 43, 2], [27, 21, 39, 2], [2, 41, 54, 1], [9, 37, 55, 3], [23, 39, 55, 3], [16, 34, 55, 4]];
function burning(k, tongues = TONGUES) {
  const g = grid(SW, SH), top = TOPS[3];
  // the stack, charred, dark against the flames
  for (let y = top; y < SH; y++) for (let x = 0; x < SW; x++) if (inStack(x, y, top)) px(g, x, y, "ccka"[hsh(x, y, 2) % 4]);
  tongues.forEach(([x, t0, base, w], i) => {
    const t = t0 + [0, 2, -1][(i + k) % 3];
    for (let y = Math.max(0, t); y <= base; y++) {
      const u = (y - t) / Math.max(1, base - t), half = Math.round(w * Math.sin(Math.PI * Math.min(0.85, u * 0.85 + 0.03)));
      const mid = x + Math.round(Math.sin(u * 4 + i + k) * 1.4);
      for (let xx = mid - half; xx <= mid + half; xx++) px(g, xx, y, "E");
      if (u > 0.4 && u < 0.92) for (let xx = mid - half + 1; xx <= mid + half - 1; xx++) px(g, xx, y, "F");
    }
  });
  // embers in the wood, then charred branches and a pallet across the fire, so the stack still reads
  for (let y = top + 8; y < SH; y++) for (let x = 0; x < SW; x++) if (inStack(x, y, top) && hsh(x, y, 14) % 23 === 0) px(g, x, y, "E");
  for (const [x, y, xx, yy] of [[2, 53, 17, 42], [12, 55, 29, 47], [4, 45, 24, 53], [8, 29, 23, 40], [12, 40, 22, 26], [1, 55, 30, 55], [9, 19, 20, 31]]) {
    line(g, x, y, xx, yy, "k"); line(g, x, y - 1, xx, yy - 1, "c");
  }
  hl(g, 9, 19, 48, "a"); hl(g, 9, 19, 51, "a"); for (const x of [9, 14, 19]) { px(g, x, 49, "k"); px(g, x, 50, "k"); }
  return out(g);
}
function catching() {
  const g = grid(SW, SH), rows = heapArt(TOPS[3]);
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x, y, ch); }));
  for (const [x, h] of [[9, 7], [15, 11], [22, 6]]) for (let j = 0; j < h; j++) {
    const half = Math.floor((h - j) / 4);
    for (let xx = x - half; xx <= x + half; xx++) px(g, xx, SH - 1 - j, j < h / 2 ? "F" : "E");
  }
  return out(g);
}
function redHeap() {
  const g = grid(SW, SH), top = SH - 11;
  for (let y = top; y < SH; y++) for (let x = 0; x < SW; x++) {
    if (Math.abs(x - 15.5) >= 5 + (y - top) * 1.1) continue;
    const n = hsh(x, y, 8) % 12;
    px(g, x, y, n === 0 ? "F" : n < 4 ? "E" : n < 6 ? "d" : n < 9 ? "k" : "A");
  }
  line(g, 7, 53, 16, 46, "k"); line(g, 15, 47, 25, 54, "k");
  return out(g);
}
const stackFrames = () => [...TOPS.map(heapArt), catching(), burning(0), burning(1), burning(2), burning(0, DAMP), redHeap()];
const STATES = { s0: 0, s1: 1, s2: 2, full: 3, catch: 4, flames: [5, 3], low: 8, heap: 9 };

// The children's fire, knee-high, 14 × 9: two flames in turn, embers with
// three potatoes, embers.
const SMALL = [
  ["..............", "......F.......", ".....FEF..E...", "....EFFE.EE...", "...EEFFFEFE...", "...EFFFFFFEE..", ".c.EEFFFFEE.c.", "..cctEEEEtcc..", ".cctt....ttcc."],
  ["..............", ".......F......", "....E..FE.....", "....EE.FFE....", "....EFEFFEE...", "...EEFFFFFFE..", ".c.EEFFFFEE.c.", "..cctEEEEtcc..", ".cctt....ttcc."],
  ["..............", "..............", "..............", "..............", "....ll....ll..", "...lbbl.llbl..", ".c.lbblEbbb.c.", "..cEdEEbbEdc..", ".cctkEdEkEkcc."],
  ["..............", "..............", "..............", "..............", "..............", "......E.......", ".c..EdEdEE..c.", "..cEdEkEdEdc..", ".cctkEdEkEkcc."],
];
// The children's hut of branches, 24 × 16: begun, then finished with a tower.
function hutArt(done) {
  const g = grid(24, 16);
  line(g, 1, 15, 7, 3, "t"); line(g, 13, 15, 7, 3, "t"); line(g, 2, 15, 8, 4, "c");
  if (!done) { line(g, 4, 15, 9, 6, "q"); hl(g, 3, 11, 11, "c"); return out(g); }
  for (let y = 5; y < 16; y++) {
    const half = Math.floor((y - 3) / 2);
    for (let x = 7 - half; x <= 7 + half; x++) px(g, x, y, "ctqc"[hsh(x, y, 2) % 4]);
  }
  for (let y = 10; y < 16; y++) hl(g, 6, 8, y, "k");
  px(g, 3, 9, "p"); px(g, 11, 11, "p"); px(g, 10, 7, "m");
  for (const y of [13, 9, 5]) { hl(g, 16, 22, y, "l"); hl(g, 16, 22, y + 1, "b"); }
  for (let y = 3; y < 16; y++) { px(g, 17, y, "a"); px(g, 21, y, "a"); }
  return out(g);
}
// A bundle of prunings, a pallet carried flat, a potato, a poking stick.
const BUNDLE = ["..m..p..m...", "tpmtpmmtpqt.", "qtpqtpqtmtpq", "tmtpmqtpqtmt", ".t..q..t..q."];
const PALLET = ["llllllllllll", "b...b..b...b", "llllllllllll"];
const POTATO = [".ll.", "lMll", ".bb."];
const STICK = ["ttttttttttt", "ccccccccccc"];
// A car trailer of prunings, 24 × 14, drawbar to the right: loaded, tipped, empty.
function trailerArt(state) {
  const g = grid(24, 14);
  const tip = state === 1;
  const bed = (x) => (tip ? Math.round((x - 1) * 0.28) + 4 : 8);
  for (let x = 1; x < 17; x++) { px(g, x, bed(x), "A"); px(g, x, bed(x) + 1, "i"); px(g, x, bed(x) + 2, "i"); }
  if (state !== 2) for (let x = 2; x < 16; x++) {
    const h = 3 + (hsh(x, 0, 6) % 3) - (tip ? 1 : 0);
    for (let j = 1; j <= h; j++) px(g, x, bed(x) - j, "pmpt"[hsh(x, j, 7) % 4]);
  }
  hl(g, 17, 23, 10, "A");
  for (const [x, y] of [[7, 11], [8, 11], [9, 11], [7, 12], [9, 12], [7, 13], [8, 13], [9, 13]]) px(g, x, y, "k");
  px(g, 8, 12, "A");
  return out(g);
}
// The village at the edge of the field, the sea behind it, 56 × 22: by day,
// at dusk (a gleam on the water), by night (lamps lit), in fog.
function villageArt(k) {
  const g = grid(56, 22), sea = ["Z", "Z", "N", "H"][k], glint = ["g", "M", "i", "j"][k];
  for (let y = 13; y < 20; y++) for (let x = 2; x < 56; x++) px(g, x, y, (x * 3 + y * 7) % 17 < 3 && y % 2 ? glint : sea);
  if (k === 1) for (let y = 13; y < 20; y += 2) hl(g, 44 - (y - 13), 50 + (y - 13) / 2, y, "M");
  for (let x = 0; x < 56; x++) { px(g, x, 20, k === 2 ? "p" : "m"); px(g, x, 21, "p"); }
  const house = (x0, w, top, wall, lit) => {
    const half = Math.floor(w / 2);
    for (let j = 0; j <= half; j++) hl(g, x0 + half - j, x0 + half + j, top + j, k === 2 ? "a" : "V");
    for (let y = top + half + 1; y < 20; y++) hl(g, x0 + 1, x0 + w - 2, y, k === 2 ? "i" : wall);
    const win = lit && (k === 1 || k === 2) ? "y" : "k";
    for (const x of [x0 + 3, x0 + w - 5]) { px(g, x, 17, win); px(g, x + 1, 17, win); px(g, x, 16, win); px(g, x + 1, 16, win); }
  };
  house(3, 13, 7, "w", true);
  house(19, 11, 10, "M", false);
  return out(g);
}
const GRASS = [["..m.....p...m...", ".pm.p..mp..pm.p.", "pmppmppmpmppmpmp", "pppppppppppppppp"]];

const MB = (frames, o = {}) => ({ frames, pal: MB_PAL, ...o });
const over = (frames) => MB(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => {
    const f = peopleFrames(who);
    return [[who, MB(f)], [`${who}Snow`, over(snowTop(f, { rel: true }))], [`${who}Shades`, over(shadesOn(f, shadesAt([], true)))]];
  })),
  stack: MB(stackFrames()), stackSnow: over(snowTop(stackFrames().slice(0, 4), { rel: true, maxRow: SH })),
  small: MB(SMALL), hut: MB([hutArt(false), hutArt(true)]), bundle: MB([BUNDLE]), pallet: MB([PALLET]), potato: MB([POTATO]), stick: MB([STICK]),
  trailer: MB([0, 1, 2].map(trailerArt)), village: MB([0, 1, 2, 3].map(villageArt)), grass: over(GRASS),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen: stage (the stack's height, 0-3), tipped (the
// trailer's load), hut, lit, night (when it was first seen burning in the
// dark, ms), old (play's: that is SINK_AFTER ago), down (burned down to the
// red heap), potato (one lies in the children's fire, not yet fed again).
const FOG_GLOW = 170; // px, the glow in fog: as wide as the stack's box has height for
const stackName = (stage) => ["s0", "s1", "s2", "full"][stage];
const SINK_AFTER = 2 * 36e5; // it burns through dusk and two hours of the dark, then sinks at the end of a turn
// a fine evening is one with a clear or partly clear sky, short of a frost:
// at the end of April it is seldom warm by the North Sea
const FINE = (ctx) => (ctx.family === "clear" || ctx.family === "partly") && ctx.band !== "freezing";
function plan(ctx, st = {}) {
  st = st || {};
  const f = ctx.family, small = smallHours(ctx), eve = evening(ctx), ph = ctx.phase;
  const rough = WILD(f) || windOf(ctx) >= 2, rain = f === "rain" || f === "storm";
  const burn = rain ? "low" : "flames";
  const p = {
    stage: 3, stack: "full", kid: "none", grow: false, hurry: WILD(f), slow: rain || (ctx.wet || 0) > 0 && f !== "snow",
    more: FINE(ctx) && !rough, back: ctx.band === "hot" ? 16 : 0, wet: rain, warm: ctx.band === "freezing" || ctx.band === "cold",
    snow: f === "snow", glow: f === "fog" ? FOG_GLOW : rain ? 100 : 126, haze: f === "fog", burn,
    view: f === "fog" ? 3 : small || ph === "night" ? 2 : ph === "dusk" || ph === "dawn" ? 1 : 0,
  };
  if (ctx.part === "lead") {
    // on the second day the stack waits, not quite full, for the trailer (or
    // the evening, should the trailer not have come)
    const last = (ctx.daysToDay || 2) < 2, base = last ? 2 : 0, late = !small && (ph === "dusk" || ph === "night"), full = last ? 3 : 2;
    const stage = Math.min(full, Math.max(st.stage == null ? base : st.stage, late ? full : base));
    const out = { ...p, stage, stack: stackName(stage) };
    if (small) return { ...out, scene: "quiet" };
    if (WILD(f)) return { ...out, scene: "held" };
    if (late) return { ...out, scene: "look" };
    return { ...out, scene: "carry", grow: stage < 2, ...(last && ph === "afternoon" && !st.tipped ? { opener: "trailer" } : {}) };
  }
  // the day: the small hours and the morning come before the lighting
  if (!eve) {
    const after = !!st.lit && !small, wood = ph === "afternoon" && !after;
    if (small) return { ...p, scene: "quiet" };
    if (WILD(f)) return { ...p, stack: after ? "heap" : "full", scene: "held", kid: wood && st.hut ? "hut2" : "none" };
    return { ...p, stack: after ? "heap" : "full", scene: wood ? "huts" : "look", kid: wood ? (st.hut ? "hut2" : "hut1") : "none" };
  }
  if (!st.lit) return rough ? { ...p, scene: "held" } : { ...p, scene: "round", opener: "lighting" };
  // a breeze reported as "windy" does not put out what burns: a storm does
  const down = WILD(f) || !!st.down;
  // every other turn a potato goes into the children's fire; the next turn it is fed again
  return {
    ...p, scene: WILD(f) ? "held" : "round", stack: down ? "heap" : burn, kid: down ? "embers" : "fire", down,
    roast: !down && !st.potato, sink: !down && ph === "night" && !!st.old,
  };
}
const sequenceOf = (p) => p.opener || p.scene;

// ---- the stage: the stack's card, its box (the small fire, the hut and the
// grass in it) and the village on a second card
const BOX_W = 196, BOX_MIN = 84, FIRE_AT = 80, ROOM = 126;
const phoneOf = () => innerWidth < 600;
const stackCards = (run) => DECOR.forPass(run.owner);
// The stack's card: the one the date chose while the stack can stand on it
// where it is now, else one with height enough under the keep-clear line,
// wide ones and those with an empty spot above them first; failing that, the
// lowest such card. A stack whose card a scroll took away goes with the
// choice (and the village with it), so nobody plays round an empty place.
const tallAbove = (c) => c.top - KEEP.y >= ROOM;
function pickStage(run, D) {
  const B = run.mb || (run.mb = {}), decor = DECOR.forDecor(run.owner);
  // one row of cards: the stack is lowered into its card (DECOR), any will do
  const ok = decor.filter((c) => c.width >= BOX_MIN && (decor.standIn || tallAbove(c)));
  let card = ok.find((c) => c.el === B.el) || ok.find((c) => c.el === D.el);
  if (!card) {
    const own = ownCard(run), spot = { w: BOX_W, up: ROOM };
    const at = (minW) => blankFirst(upperCards(ok, minW).filter((c) => c.el !== own), spot)[0];
    card = at(300) || at(200) || at(130) || blankFirst(ok.slice().sort((a, b) => b.top - a.top), spot)[0];
  }
  const el = card ? card.el : null;
  if (B.el && B.el !== el) for (const k of ["d", "village"]) { if (propLive(B[k])) DECOR.retire(B[k]); B[k] = null; }
  B.el = el;
  if (el) D.el = el;
  return B;
}
// The side of the stack with more of its card: the children's.
const sideOf = (cx, card) => (card.r - cx >= cx - card.l ? 1 : -1);
// What stands beside the stack, in its box: the hut, or the small fire with
// its still glow; the field's grass in front.
function extras(box) {
  const S = sprites(), b = box.data;
  const s = sideOf(box.x + box.w / 2, box.card);
  const at = Math.round(box.w / 2 + s * Math.min(FIRE_AT, box.w / 2 - S.small.w / 2)), floor = box.h - 3;
  let h = "";
  if (b.kid === "hut1" || b.kid === "hut2") h = frameHtml(S.hut, b.kid === "hut2" ? 1 : 0, at - S.hut.w / 2, floor - S.hut.h, { cls: "mb-hut" });
  else if (b.kid !== "none") {
    const f = b.kid === "potato" ? 2 : b.kid === "embers" ? 3 : 0;
    h = `<div class="mb-fire">${steadyGlowHtml(b.haze ? 62 : 44, at, floor - 8, { opacity: f === 3 ? 0.45 : 0.75 })}${frameHtml(S.small, f, at - S.small.w / 2, floor - S.small.h, { cls: "mb-small" })}</div>`;
  }
  const snow = b.snow && b.f <= 3
    ? `<div class="mb-snow" style="position:absolute;left:${Math.round((box.w - S.stack.w) / 2)}px;top:${box.h - S.stack.h}px;width:${S.stack.w}px;height:${S.stack.h}px;transform-origin:50% 100%;transform:scale(${b.scale})">${frameHtml(S.stackSnow, b.f, 0, 0)}</div>` : "";
  return `${snow}<div class="mb-kid" data-kid="${b.kid}">${h}</div>${tilesHtml(S.grass, 0, box.w - 8, 4, box.h - S.grass.h, { cls: "mb-grass" })}`;
}
function drawnStack(run, box) {
  const g = box.el.querySelector(".ember-g .glow");
  if (g) {
    g.style.animation = "none";
    g.style.opacity = "0.85";
    // in fog the light is spread evenly, a disc with a soft rim
    if (box.data.haze) g.style.background = "radial-gradient(circle,rgba(255,200,120,.5) 0%,rgba(255,190,105,.42) 45%,rgba(255,180,90,0) 70%)";
  }
  const img = box.el.querySelector(".mb-small img"), S = sprites();
  if (img && box.data.kid === "fire") run.loop(img, S.small.w, 1800, 2, 0);
}
const stackOf = (run) => propLive(run.mb && run.mb.d);
// its box on its card, or null while it is not drawn in view
const stackBox = (run) => { const d = stackOf(run); return (d && firstBox(d)) || null; };
function dressStage(run, S, P, D) {
  const B = run.mb;
  if (!B.el) return;
  const card = DECOR.forDecor(run.owner).find((c) => c.el === B.el);
  if (!propLive(B.d) && card) {
    const scale = card.width < 260 ? 0.8 : 1;
    B.d = emberFire(run, card, {
      id: "meierblis", sprite: S.stack, frames: STATES, lit: ART.stack.frames, state: P.stack, at: 0.5, w: Math.max(S.stack.w + 8, Math.min(BOX_W, Math.floor(card.width) - 12)),
      step: 700, scale, glow: P.glow, glowMax: FOG_GLOW, glowAt: [S.stack.w / 2, S.stack.h - 34], smokeAt: [S.stack.w / 2, 14],
      data: { kid: P.kid, snow: P.snow, haze: P.haze }, more: extras, drawn: (box) => drawnStack(run, box),
      grow: (box) => fadeIn(box, 1200), leave: fadeOut,
    });
  }
  const d = propLive(B.d);
  if (d) {
    propSet(run, d, { glow: P.glow, snow: P.snow, haze: P.haze }, false);
    setKid(run, P.kid);
    emberSet(run, d, P.stack, 2500);
    if (P.down && firstBox(d)) diaryMark(D, "down");
  }
  village(run, S, P);
}
// The houses and the sea behind them, on another card: only where nothing is
// drawn above it, and not close under the fire.
function village(run, S, P) {
  const B = run.mb;
  if (propLive(B.village)) return propSet(run, B.village, P.view, false);
  if (phoneOf()) return;
  const all = DECOR.forDecor(run.owner), fire = all.find((c) => c.el === B.el), need = spotNeed({ w: S.village.w, up: S.village.h });
  const under = (c) => fire && c.l < fire.r && c.r > fire.l && c.top > fire.top - 8 && c.top - fire.top < 170;
  const card = upperCards(all, 140).find((c) => c.el !== B.el && c.el !== ownCard(run) && !under(c) && !blankCost(c, need));
  if (!card) return;
  B.village = run.decorate({
    id: "village", zone: "top-left", w: S.village.w, h: S.village.h, inset: 8, sink: 2, data: { f: P.view }, pick: onCardEl(card.el),
    draw: (box) => { box.el.innerHTML = frameHtml(S.village, box.data.f, 0, 0); }, grow: (box) => fadeIn(box, 1200), leave: fadeOut,
  });
}
// The hut or the small fire changes: drawn anew, the new picture fading in.
function setKid(run, kid) {
  const d = stackOf(run);
  if (!d || d.data.kid === kid) return;
  propSet(run, d, { kid }, false);
  for (const b of boxesOf(d)) {
    const el = b.el.querySelector(".mb-kid");
    if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1500, easing: "ease-in", fill: "backwards" });
  }
}

// ---- the people
const GROWN = { name: "islander" }, CHILD = { name: "child" };
const WHO = { mem: GROWN, vrouw: GROWN, oude: GROWN, kind: CHILD, meisje: CHILD };
// A person (o.carry: "bundle" or "pallet" on the walk). In the heat
// sunglasses by daylight only: round the fire they sweat instead.
function person(X, who, o = {}) {
  const { C, S, run, look } = X, kid = PEOPLE[who][0];
  const lk = o.carry && look.acc === "umbrella" ? { ...look, acc: null } : look;
  const a = C.actor(S[who], WHO[who].name, {
    speed: (o.speed || 62) * (X.P.hurry ? LOOKS.HURRY : 1), cycle: 480 / (X.P.hurry ? LOOKS.HURRY : 1),
    dress: (el) => LOOKS.dress(run, el, lk, { umbrella: kid ? [2, -18] : [4, -16], strips: { snow: S[`${who}Snow`], ...(lampsLit(X.ctx) ? {} : { shades: S[`${who}Shades`] }) }, glow: 70, mouth: kid ? [4, 9] : [6, 10] }),
  });
  if (o.carry) {
    run.wear(a.el, S[o.carry], o.carry === "pallet" ? 4 : 6, o.carry === "pallet" ? 14 : 12, o.carry);
    a.carry = CARRY;
  }
  return a;
}
const hold = (X, a, f, ms, d = a.d) => $(X.C.hold([[a, f, d]], ms, 420));
// Where the fire is and which side the children are on; x(side, px) is a
// place px from the stack's middle (1: the children's side, -1: the adults').
function ground(X) {
  const d = stackOf(X.run), b = d && firstBox(d);
  const cx = b ? b.x + b.w / 2 : (X.L.x0 + X.L.x1) / 2, s = b ? sideOf(cx, b.card) : 1;
  const lo = Math.min(X.L.x0, X.L.x1), hi = Math.max(X.L.x0, X.L.x1);
  return {
    cx, s, box: b, lo, hi,
    x: (side, n) => cx + side * s * n,
    fits: (x) => x >= lo - 4 && x <= hi + 4,
    end: (side) => (side * s > 0 ? hi : lo),
    // the stack's crown (viewport px)
    crown: () => (d && b ? { x: cx, y: b.y + b.h - (SH - TOPS[Math.min(3, d.data.f)]) * 2 * d.data.scale + 8 } : { x: cx, y: X.L.y - 70 }),
  };
}
// The places at the fires, [side, px from the stack's middle], in the order
// they are taken: an adult's place on the other side from the children, or,
// where the card ends too near, beyond the children's fire. A figure with no
// place clear of the fires does not come: nobody is ever pushed towards one.
const ADULT_AT = [[-1, 76], [-1, 106], [1, FIRE_AT + 102], [-1, 138], [1, FIRE_AT + 132]];
const CHILD_AT = [[1, FIRE_AT + 40], [1, FIRE_AT + 70]];
// Under umbrellas (40 px wide) they stand further apart, one child by its fire.
const ADULT_WET = [[-1, 76], [-1, 118], [1, FIRE_AT + 102], [-1, 160], [1, FIRE_AT + 144]];
const CHILD_WET = [[1, FIRE_AT + 40]];
const NARROW_AT = 56; // the one place on a card too narrow for the others
// back: in the heat the grown-ups on each side stand that much further out,
// or as far as the card lets the outermost of them.
function places(X, G, who, back = 0) {
  const list = who === "adult" ? (X.P.wet ? ADULT_WET : ADULT_AT) : X.P.wet ? CHILD_WET : CHILD_AT;
  const out = list.filter(([side, n]) => G.fits(G.x(side, n)));
  if (!out.length && who === "adult" && G.fits(G.x(-1, NARROW_AT))) out.push([-1, NARROW_AT]);
  if (!back) return out;
  const move = (side) => Math.max(0, Math.min(back, Math.abs(G.end(side) - G.cx) - Math.max(...out.filter(([s]) => s === side).map(([, n]) => n))));
  return out.map(([side, n]) => [side, n + move(side)]);
}
// On a fine evening one more comes, where there is a place left.
const third = (X, at) => (X.P.more && !phoneOf() ? at[2] : null);
// An islander and a child at the stack that does not burn: the child's place
// is beside the grown-up, further out, or, where the card ends, nearer (never
// so by embers), else the next place. → [the grown-up's, the child's]
const NEAR_AT = 50;
function pairPlaces(X, G) {
  const at = places(X, G, "adult"), pa = at[0], gap = X.P.wet ? 42 : 26;
  if (!pa) return [];
  const [side, n] = pa;
  if (G.fits(G.x(side, n + gap))) return [pa, [side, n + gap]];
  return n - gap >= NEAR_AT && X.P.stack !== "heap" ? [pa, [side, n - gap]] : [pa, at[1]];
}
// They come and go one behind the other: who stands nearer the stack comes
// first and leaves last (homeFrom), so neither walks through the other.
async function pairComes(X, G, a, k, pa, pk, ms) {
  const first = k && pk[1] < pa[1], later = (go, who, where) => safe(async () => { if (go) await $(X.C.wait(ms)); return arrive(X, G, who, ...where, true); });
  await Promise.all([later(first, a, pa), k && later(!first, k, pk)]);
}
// Down onto its place, or (walk) in from its own end of the card. Each
// figure faces the stack.
async function arrive(X, G, a, side, n, walk) {
  const x = onLeg(X.L, G.x(side, n)), face = Math.sign(G.cx - x) || 1;
  if (walk) {
    await $(X.C.drop(a, X.L, G.end(side), face));
    await $(X.C.walk(a, X.L, x));
  } else await $(X.C.drop(a, X.L, x, face));
  X.C.pose(a, STAND, face);
  return a;
}
// Home: back to its own end and off the screen, never past a fire.
async function goHome(X, G, a, side) {
  await $(X.C.walk(a, X.L, G.end(side)));
  return $(X.C.exit(a, side * G.s));
}
const allHome = (X, G, list) => Promise.all(list.filter(Boolean).map(([a, side], i) => safe(async () => { await $(X.C.wait(i * 350)); return goHome(X, G, a, side); })));
// Home from their places ([figure, place], none left out): the outermost first.
const homeFrom = (X, G, list) => allHome(X, G, list.filter(([p]) => p).sort((p, q) => q[1][1] - p[1][1]).map(([p, [side]]) => [p, side]));

// ---- the scenes (each inside one castPass on the stack's card)
// the stack stands a step higher (marked as it shows)
async function raise(X, stage) {
  diaryMark(X.D, "stage", stage);
  const d = stackOf(X.run);
  if (d) await emberSet(X.run, d, stackName(stage), 1500);
}
// the fire's time in the dark counts from when it is first seen burning at night
const burnsAtNight = (X) => { if (X.ctx.phase === "night" && !X.D.st.night) diaryMark(X.D, "night", Date.now()); };
// the trailer's load is on
const tipped = (X) => { diaryMark(X.D, "tipped"); return raise(X, 3); };
// the children's hut is built
const built = (X) => { diaryMark(X.D, "hut"); setKid(X.run, "hut2"); };
// the wood smokes and does not catch at once
const smoulder = (X) => { const d = stackOf(X.run); if (d) emberSmoke(X.run, d, { n: 4, spread: 14, up: 10 }); };
// the stack catches, slowly, and goes on to burn
async function ignite(X) {
  const { run, P, D } = X, d = stackOf(run), ms = P.slow ? 4500 : 2500;
  diaryMark(D, "lit");
  burnsAtNight(X);
  if (!d) return;
  // the snow on it melts away as it catches
  for (const b of boxesOf(d)) { const el = b.el.querySelector(".mb-snow"); if (el) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }); }
  await emberSet(run, d, "catch", ms);
  emberSet(run, d, P.burn, 4000);
}
// late in the evening the stack sinks to a red heap
async function sink(X) {
  const d = stackOf(X.run);
  diaryMark(X.D, "down");
  if (d) await emberSet(X.run, d, "heap", 4000);
  setKid(X.run, "embers");
}
const SCENES = {
  // the small hours: one islander comes to look at the dark stack
  async quiet(X) {
    const G = ground(X), at = places(X, G, "adult")[0];
    if (!at) return $(X.C.wait(3000));
    const [side, n] = at, a = person(X, "oude", { speed: 46 });
    await arrive(X, G, a, side, n, true);
    await hold(X, a, UP, 1800);
    await hold(X, a, STAND, 900);
    return goHome(X, G, a, side);
  },
  // the lead-up by day: wood and a pallet carried up and thrown onto the stack
  async carry(X) {
    const G = ground(X), { C, S, P } = X;
    const a = person(X, "mem", { carry: "bundle", speed: 66 }), b = person(X, "vrouw", { carry: "pallet", speed: 66 });
    const load = async (p, side, sp, look, wait) => {
      await $(C.wait(wait));
      await arrive(X, G, p, side, 48, true);
      propDrop(p, look);
      p.carry = null;
      await hold(X, p, UP, 300);
      await $(C.toss(sp, 0, onActor(p, [14, 6]), G.crown(), 26, 800, { mid: true }));
      return hold(X, p, STAND, 400);
    };
    await Promise.all([safe(load(a, -1, S.bundle, "bundle", 0)), safe(async () => {
      await load(b, 1, S.pallet, "pallet", 900);
      return true;
    })]);
    if (P.grow) await raise(X, P.stage + 1);
    await hold(X, a, REACH, 900);
    nod(X.run, b);
    await $(C.wait(1200));
    return allHome(X, G, [[a, -1], [b, 1]]);
  },
  // the second lead-up afternoon: a car trailer is pulled up and tipped
  async trailer(X) {
    const G = ground(X), { C, S, L } = X, dir = G.s;
    const a = person(X, "mem", { speed: 54 });
    const t = C.actor(S.trailer, "trailer", { speed: a.speed, n: 1 });
    t.still = 0;
    const from = G.end(-1), stop = onLeg(L, G.x(-1, 76)), lead = 36;
    await Promise.all([$(C.drop(t, L, from, dir)), $(C.drop(a, L, onLeg(L, from + dir * lead), dir))]);
    await Promise.all([$(C.walk(t, L, stop)), $(C.walk(a, L, onLeg(L, stop + dir * lead)))]);
    t.still = 1;
    C.pose(t, 1, dir);
    C.pose(a, REACH, -dir);
    await $(C.wait(700));
    for (let i = 0; i < 2; i++) await $(C.toss(S.bundle, 0, { x: stop, y: L.y - 12 }, G.crown(), 34, 700, { mid: true }));
    t.still = 2;
    C.pose(t, 2, dir);
    await tipped(X);
    await $(C.wait(900));
    // on along the card, past the unlit stack, and off
    const to = G.end(1);
    await Promise.all([$(C.walk(a, L, to)), $(C.walk(t, L, onLeg(L, to - dir * lead)))]);
    return Promise.all([$(C.exit(a, dir)), $(C.wait(300).then(() => C.exit(t, dir)))]);
  },
  // the stack stands; an islander and a child stop to look up at it
  async look(X) {
    const G = ground(X);
    const [pa, pk] = pairPlaces(X, G);
    if (!pa) return $(X.C.wait(3000));
    const a = person(X, "vrouw", { speed: 56 }), k = pk && person(X, "kind", { speed: 70 });
    await pairComes(X, G, a, k, pa, pk, 700);
    await hold(X, a, UP, 1400);
    if (k) await hold(X, k, REACH, 1200);
    await hold(X, a, REACH, 900);
    nod(X.run, a);
    await $(X.C.wait(1500));
    return homeFrom(X, G, [[a, pa], [k, pk]]);
  },
  // the afternoon: children carry wood and build a hut, then a tower
  async huts(X) {
    const G = ground(X), { C, S } = X;
    const hutAt = () => ({ x: G.x(1, FIRE_AT), y: X.L.y - 14 });
    const a = person(X, "kind", { carry: "bundle", speed: 72 }), b = person(X, "meisje", { speed: 66 });
    await arrive(X, G, a, 1, FIRE_AT + 34, true);
    propDrop(a, "bundle");
    a.carry = null;
    await $(C.toss(S.bundle, 0, onActor(a, [12, 14]), hutAt(), 18, 650, { mid: true }));
    await arrive(X, G, b, 1, FIRE_AT + 62, false);
    await hold(X, b, REACH, 700);
    built(X);
    await $(C.wait(1500));
    await hold(X, a, UP, 1200);
    await hold(X, b, SIT, 1800);
    await hold(X, a, REACH, 1200);
    return allHome(X, G, [[b, 1], [a, 1]]);
  },
  // towards nightfall: an islander kneels at the foot of the stack, walks
  // back, and only then does the stack catch
  async lighting(X) {
    const G = ground(X), { C, P, run } = X;
    const at = places(X, G, "adult", P.back), pa = at[0], pb = at[1], pc = third(X, at), pk = places(X, G, "child")[0];
    const a = pa && person(X, "mem", { speed: 58 }), b = pb && person(X, "oude", { speed: 58 }), c = pc && person(X, "vrouw"), k = pk && person(X, "kind", { speed: 64 });
    await Promise.all([
      b && safe(arrive(X, G, b, ...pb)),
      c && safe(arrive(X, G, c, ...pc)),
      k && safe(arrive(X, G, k, ...pk)),
      a && safe(arrive(X, G, a, -1, 40, true)),
    ]);
    for (let i = 0; a && i < (P.slow ? 2 : 1); i++) {
      await hold(X, a, KNEEL, 1300);
      if (P.slow) smoulder(X);
      await hold(X, a, STAND, 500);
    }
    if (a) {
      await $(C.walk(a, X.L, onLeg(X.L, G.x(...pa))));
      C.pose(a, STAND, Math.sign(G.cx - a.x) || 1);
    }
    await $(C.wait(200));
    await ignite(X);
    if (k) await hold(X, k, UP, 1600);
    setKid(run, "fire");
    if (b) await hold(X, b, REACH, 1000);
    if (a) {
      await hold(X, a, UP, 2200);
      nod(run, a);
    }
    await $(C.wait(1500));
    return homeFrom(X, G, [[k, pk], [a, pa], [c, pc], [b, pb]]);
  },
  // the evening round the fire: islanders stand and sit, talking; children
  // roast potatoes at their own fire; late in the evening the stack sinks to
  // a red heap
  async round(X) {
    const G = ground(X), { C, P, D, S, run } = X, phone = phoneOf();
    burnsAtNight(X);
    if (!P.roast) diaryMark(D, "potato", false); // fed again: burning as they come
    const at = places(X, G, "adult", P.back), kids = places(X, G, "child");
    const pa = at[0], pb = at[1], pc = third(X, at);
    if (!pa) return $(C.wait(3000));
    const pk = kids[0], pk2 = !phone && !P.down ? kids[1] : null;
    const a = person(X, "vrouw"), b = pb && person(X, "oude"), c = pc && person(X, "mem");
    const k = pk && person(X, "kind"), k2 = pk2 && person(X, "meisje");
    const all = [[a, pa], [b, pb], [c, pc], [k, pk], [k2, pk2]].filter(([p]) => p);
    await Promise.all(all.map(([p, where]) => safe(arrive(X, G, p, ...where))));
    if (b) X.C.pose(b, SIT, Math.sign(G.cx - b.x) || 1);
    if (k2) X.C.pose(k2, SIT, Math.sign(G.cx - k2.x) || 1);
    // a turns to the one sitting, talking (under umbrellas both face the
    // fire: turned to each other the umbrellas would meet)
    const back = b && !P.wet ? Math.sign(b.x - a.x) || -1 : Math.sign(G.cx - a.x) || 1;
    await $(C.hold([[a, [REACH, STAND], back]], 1800, 500));
    if (b) nod(run, b);
    if (P.roast && k) {
      await hold(X, k, REACH, 500);
      await $(C.toss(S.potato, 0, onActor(k, [18, 14]), { x: G.x(1, FIRE_AT), y: X.L.y - 4 }, 16, 700));
      diaryMark(D, "potato");
      setKid(run, "potato");
      run.wear(k.el, S.stick, 18, 16, "stick");
      await hold(X, k, REACH, 1200);
      propDrop(k, "stick");
    } else if (k) await hold(X, k, REACH, 1500);
    const face = Math.sign(G.cx - a.x) || 1;
    if (P.warm) await hold(X, a, REACH, 1500, face);
    else await hold(X, a, UP, 1200, face);
    await $(C.hold([[a, [STAND, REACH], back], ...(k ? [[k, SIT, k.d]] : [])], 2400, 600));
    if (P.sink) await sink(X);
    nod(run, a);
    await $(C.wait(1800));
    return homeFrom(X, G, all);
  },
  // storm or strong wind at an unlit stack (by day a storm or wild weather
  // only): it stays unlit; a storm once it burned: it has sunk to embers. Two
  // stand by it and go home
  async held(X) {
    const G = ground(X);
    const [pa, pk] = pairPlaces(X, G);
    if (!pa) return $(X.C.wait(3000));
    const a = person(X, "mem", { speed: 62 }), k = pk && person(X, "kind", { speed: 72 });
    await pairComes(X, G, a, k, pa, pk, 500);
    await hold(X, a, REACH, 1500);
    await hold(X, a, X.P.down ? STAND : UP, 1400);
    if (k) await hold(X, k, X.P.down ? REACH : UP, 900);
    nod(X.run, a);
    await $(X.C.wait(1200));
    a.speed *= 1.3;
    if (k) k.speed *= 1.3;
    return homeFrom(X, G, [[a, pa], [k, pk]]);
  },
};

// The scenes' steps with nobody on the cards: what the stack itself does, and
// the date remembers, as each scene has it.
const STEPS = {
  carry: (X) => X.P.grow && raise(X, X.P.stage + 1),
  trailer: tipped,
  huts: built,
  async lighting(X) {
    if (X.P.slow) { smoulder(X); if (!(await X.run.sleep(1800))) return; }
    await ignite(X);
    setKid(X.run, "fire");
  },
  round: (X) => { burnsAtNight(X); return X.P.sink && sink(X); },
};
// No card to walk on: an islander and a child along the bottom of the screen.
// The stack, where one stands in view, goes on with the story behind them.
function stroll(run, X0, scene) {
  const step = async () => {
    if (!(await run.sleep(4000)) || !stackBox(run) || DECOR.state !== "shown") return;
    if (STEPS[scene]) await STEPS[scene](X0);
  };
  const pass = castPass(run, { side: 1, legs: null }, async (C) => {
    const X = { ...X0, C }, a = person(X, "mem", { speed: 46 }), k = person(X, "kind", { speed: 46 });
    await Promise.all([C.stroll(a, 1, 12000), C.wait(900).then((go) => go && C.stroll(k, 1, 11500))]);
  });
  return Promise.all([pass, step()]);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "mbDate");
  if (!(await run.settle(1500))) return;
  const B = pickStage(run, D);
  const P = plan(ctx, { ...D.st, old: !!D.st.night && Date.now() - D.st.night >= SINK_AFTER }), scene = sequenceOf(P), look = LOOKS.of(ctx);
  dressStage(run, S, P, D);
  const X0 = { run, S, ctx, P, D, look };
  const card = stackBox(run) && stackCards(run).find((c) => c.el === B.el);
  if (!card) { await stroll(run, X0, scene); return run.sleep(1200); }
  const L = cardLeg(card, 1, 16);
  await castPass(run, { side: 1, legs: [L], stand: STAND }, (C) => SCENES[scene]({ ...X0, C, L }));
  await run.sleep(1200);
}

defineSeason({
  id: "meierblis-nl",
  name: "Meierblis",
  aka: ["Meierblissen"],
  since: "0.3.4",
  cultures: ["netherlands"],
  region: "Noord-Holland",
  date: DATE.fixedMoved(4, 30, 0, -1), // 30 April; the 29th when the 30th is a Sunday
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a child", select: '[data-sf-actor="child"]' },
    decor: { name: "the wood stack", id: "meierblis", min: 1 },
  },
  internals: { ART, MB_PAL, PEOPLE, STATES, SCENES, STEPS, TOPS, SW, SH, BOX_W, FIRE_AT, SINK_AFTER, FOG_GLOW, plan, sequenceOf, stackName, sideOf },
});
} // end of the show's own code
}
