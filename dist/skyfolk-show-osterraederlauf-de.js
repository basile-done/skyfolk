// Skyfolk 0.3.3, show file "osterraederlauf-de": built from src/seasons/osterraederlauf-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "osterraederlauf-de";
export const helpers = ["diary","embers","props","route"];
export default function (K) {
"use strict";
const { $, CSS, DATE, DECOR, EMBER, EMBER_LEAN, LOOKS, PAL, STOP, WILD, actorAt, blank, blankFirst, breath, castPass, cell, defineSeason, diaryMark, diaryOf, dots, fadeIn, fadeOut, fr, frameHtml, grid, hl, lampsLit, lazyArt, line, nod, onCardEl, onLeg, out, ownCard, propDrop, propLeg, propLive, propSet, puff, px, shadesAt, shadesOn, skyLook, snowTop, steadyGlowHtml, sweat, tint, westernEaster, windOf } = K;
{ // the show's own code
// osterraederlauf-de: Osterräderlauf, the burning Easter wheels of Lügde (Holy Saturday: soaked oak wheels
// hauled out of the Emmer to dry; Easter Sunday: cart ride, then at dusk the straw-packed wheel lit and
// rolled down the Osterberg into the catch nets). One scene on one kept card: river bank, then hill.
// The date keeps what it has seen. Hours/weather are the show's own: LOOKS, wind-leaned smoke, slower
// rain catch, fog-pale slope, worn snow track, frost breath/slip, heat shades.

const OR_PAL = {
  ...PAL, ...EMBER, c: "#33241a", t: "#6e5636", q: "#8a7048", p: "#274d2e", m: "#4f7f4a", G: "#5a6b7a", i: "#27344f", x: "#5b6b3a", j: "#c7ccd4", z: "#7a6a55", M: "#c9a227", e: "#cf6a22", R: "#b83a1c",
}; // c wet oak, t/q hazel, p/m greens, e deep orange, R red tip; rest plain clothes/hair

// ---- people: adult 12x16, child 10x13. Frames: walk 0-3, jump 4, slip 5, stand 6, reach 7, up 8, laden 9-10.
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...LLLLLL..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."]; const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
]; const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." },
  { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 6: "..JJJJJJJJss", 7: "..JJJJJJJ..." },
  { 1: ".s.HHHHHH.s.", 2: ".J.Hsssss.J.", 3: ".J.Hsssks.J.", 4: "..J.ssss.J..", 6: "...JJJJJJ...", 7: "...JJJJJJ...", 8: "...JJJJJJ..." }, { 7: "...JJJJJJJ..", 8: "..sJJJJJJJJs" }];
A_ARMS.push(A_ARMS[9]); const ADULT = A_ARMS.map((a, i) => [...fr(A_TOP, a), ...(i === 10 ? A_LEGS[0] : A_LEGS[i] || A_STAND)]);
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hsssks..", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const K_LEGS = [["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["....LLL...", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"]];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.JJJJJJ.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 6: "..JJJJJJss", 7: "..JJJJJJ.." },
  { 1: ".sHHHHHHs.", 2: ".JHsssssJ.", 3: ".JHsssksJ.", 4: "..Jssss.J.", 7: "..JJJJJJ..", 8: "...JJJJ..." }, { 7: "..JJJJJJJ.", 8: "..sJJJJJJs" }];
K_ARMS.push(K_ARMS[9]); const KIND = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...(K_LEGS[i] || K_STAND)]); const SLIPF = 5, STAND = 6, REACH = 7, UP = 8, CARRY = 9;
// Who wears what: [grid, hair, coat, trousers].
const PEOPLE = {
  helpA: ["adult", "b", "G", "a"], helpB: ["adult", "k", "i", "z"], watch: ["adult", "j", "x", "k"], kind: ["kind", "a", "M", "u"],
}; const GRIDS = { adult: ADULT, kind: KIND }; const people = (who) => { const [g, H, J, L] = PEOPLE[who]; return tint(GRIDS[g], { H, J, L, B: "k" }); };

// ---- carried things (held at HOLD px)
const ROPE = ["...............", "qqqqqqqqqqqqq..", ".qqqqqqqqqq.q..", "...........q..."]; const STRAW = ["y..l..y.l.", "ylylyyllyl", "lyylylylyy", "ylyylyylyl"];
const RODS = ["q..q..q.", "q..q..q.", ".t..t..t", ".t..t..t", "..ttt..."]; const LANTERN = ["aaaa..", "...k..", "..kkk.", "..kFk.", "..kFk.", "..kkk."];
const HOLD = { rope: [18, 14], straw: [14, 16], rods: [18, 10], lantern: [20, 14] }; const LANTERN_GLOW = [26, 23];

// ---- wheels 19x19, rim radius 8 (man-high); wet/bare have a 45-degree second frame, so a moved wheel turns.
const hsh = (x, y, k = 0) => (((x + 7) * 73856093) ^ ((y + 3) * 19349663) ^ ((k + 1) * 83492791)) >>> 0; function wheelDisc(g, cx, cy, r, fillAt) {
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
    const d = Math.hypot(x - cx, y - cy); if (d > r + 0.4) continue; const ch = fillAt(x, y, d); if (ch) px(g, x, y, ch);
  }
}
function wheelCross(g, cx, cy, r, rot, rim, spoke) {
  for (let k = 0; k < 4; k++) {
    const a = rot + (k * Math.PI) / 2; line(g, cx, cy, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), spoke);
  }
  for (let deg = 0; deg < 360; deg += 4) {
    const a = (deg * Math.PI) / 180, x = Math.round(cx + r * Math.cos(a)), y = Math.round(cy + r * Math.sin(a)); px(g, x, y, rim);
    px(g, Math.round(cx + (r - 1) * Math.cos(a)), Math.round(cy + (r - 1) * Math.sin(a)), "l");
  }
  for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) px(g, x, y, rim);
}
function wheelFrame(kind, rot = 0) {
  const g = grid(19, 19), cx = 9, cy = 9, r = 8; if (kind === "burnt") wheelDisc(g, cx, cy, r, (x, y) => (hsh(x, y, 2) % 9 === 0 ? "E" : "A"));
  const dark = kind === "wet" || kind === "burnt", rim = dark ? "c" : "b"; wheelCross(g, cx, cy, r, rot, rim, rim);
  if (kind === "wet") for (const x of [6, 9, 12]) px(g, x, 18, "v"); return out(g);
}
const WHEEL_WET = [wheelFrame("wet"), wheelFrame("wet", Math.PI / 4)]; const WHEEL_BARE = [wheelFrame("bare"), wheelFrame("bare", Math.PI / 4)];
const WHEEL_BURNT = [wheelFrame("burnt")];
// Lit sheet 34x25, rim about (20,13) r8: 0-1 bare, 2-3 packed, 4-7 burning.
function litFrame(kind, step = 0) {
  const g = grid(34, 25), cx = 20, cy = 13, r = 8, rot = (step * Math.PI) / 4; if (kind === "packed") {
    wheelDisc(g, cx, cy, r, (x, y) => "ylyl"[hsh(x, y, 1) % 4]);
  } else if (kind === "burn") {
    wheelDisc(g, cx, cy, r, (x, y, d) => ((d > 5 && d < 7) ? "e" : d < 4 && hsh(x, y, 5 + step) % 2 ? "F" : hsh(x, y, 9 + step) % 9 === 0 ? "F" : "E"));
    for (let i = 0; i < 28; i++) { // tongues all round, red at the tip, longer over the top
      const a = (i / 28) * Math.PI * 2, len = (Math.sin(a) < -0.4 ? 3 : 2) + (hsh(i, step, 3) % 3); for (let j = 1; j <= len; j++) {
        const x = Math.round(cx + (r + j) * Math.cos(a)), y = Math.round(cy + (r + j) * Math.sin(a));
        if (x < 0 || y < 0 || x >= 34 || y >= 25 || (hsh(i, j, 4 + step) % 5 === 0 && j > 1)) continue;
        px(g, x, y, j === len ? "R" : j === 1 ? "F" : "E");
      }
    }
    for (let y = cy - 5; y <= cy + 5; y++) { // trail behind, longest at the hub
      const len = Math.max(2, 11 - Math.abs(y - cy)) + (hsh(y, step, 6) % 2); for (let i = 0; i < len; i++) { const x = cx - r - i;
      if (x >= 0) px(g, x, y, i === len - 1 ? "R" : i < 2 ? "F" : "E"); }
    }
  }
  const rim = kind === "bare" ? "b" : "c"; wheelCross(g, cx, cy, r, rot, rim, rim); if (kind === "packed") {
    // hazel rods over the straw: rim arcs and bundles between spokes
    for (const a of [0.3, 1.2, 2.1, 3.0, 3.9, 4.8, 5.7]) px(g, Math.round(cx + 8 * Math.cos(a)), Math.round(cy + 8 * Math.sin(a)), "q");
    for (const [x, y] of [[15, 8], [16, 6], [24, 7], [25, 9], [24, 18], [16, 19], [15, 17], [23, 12]]) px(g, x, y, "q");
    for (const a of [0.8, 2.4, 4.0, 5.6]) px(g, Math.round(cx + 5 * Math.cos(a)), Math.round(cy + 5 * Math.sin(a)), "q");
  }
  return out(g);
}
const WHEEL_LIT = [litFrame("bare"), litFrame("bare", 1), litFrame("packed"), litFrame("packed", 1), litFrame("burn", 0), litFrame("burn", 1), litFrame("burn", 2), litFrame("burn", 3)];
const LIT_C = [20, 13]; // the lit sheet's rim centre, art px
// CSS px from a ringed sprite's foot to its rim bottom.
const SMALL_BELOW = 4, LIT_BELOW = 10;

// ---- horse cart 56x28 facing right: horse first, driver aboard, one big bare wheel on the bed.
function cartWheel(g, cx, cy, r, rot, rim = "a") {
  for (let deg = 0; deg < 360; deg += 6) { const a = (deg * Math.PI) / 180; px(g, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), rim); }
  for (let k = 0; k < 4; k++) { const a = rot + (k * Math.PI) / 2; line(g, cx, cy, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), rim); }
  px(g, cx, cy, "k");
}
function cartFrame(step) {
  const g = grid(56, 28);
  // bed at the left, its wheels on the ground
  for (let y = 15; y <= 18; y++) for (let x = 2; x <= 27; x++) px(g, x, y, y === 15 ? "q" : "t"); for (let x = 2; x <= 27; x += 4) px(g, x, 15, "c");
  hl(g, 2, 27, 14, "a");
  px(g, 2, 13, "a"); px(g, 2, 14, "a"); px(g, 27, 13, "a"); px(g, 27, 14, "a"); cartWheel(g, 9, 22, 5, step ? Math.PI / 4 : 0);
  cartWheel(g, 23, 22, 5, step ? Math.PI / 4 : 0);
  // one big bare oak wheel standing on the bed: the stage wheel's own drawing
  wheelCross(g, 11, 8, 8, 0, "b", "b");
  // driver aboard at the bed's front, facing the horse
  for (const [x0, x1, y, ch] of [[21, 24, 2, "k"], [21, 25, 3, "s"], [21, 24, 5, "G"], [21, 25, 6, "G"], [21, 24, 7, "G"], [21, 24, 8, "a"], [22, 25, 9, "a"], [23, 24, 12, "a"], [23, 23, 13, "a"]]) hl(g, x0, x1, y, ch);
  px(g, 23, 4, "s"); px(g, 25, 7, "s"); px(g, 26, 8, "s"); px(g, 25, 13, "k"); px(g, 26, 13, "k"); line(g, 26, 8, 44, 6, "a"); // reins to the horse's head
  // shafts from bed front to horse
  line(g, 27, 15, 33, 13, "a"); line(g, 27, 17, 34, 16, "a");
  // horse in front: body, neck, head up at the right, mane dark
  for (let y = 11; y <= 16; y++) for (let x = 32; x <= 49; x++) px(g, x, y, y === 11 ? "t" : "b");
  for (const [x, y] of [[42, 10], [43, 9], [44, 7], [45, 5], [46, 4], [47, 3], [48, 3], [49, 3], [50, 4], [51, 5], [52, 6], [52, 7], [51, 8], [50, 9], [48, 10], [46, 10], [44, 11]]) px(g, x, y, "b");
  for (const [x, y] of [[42, 10], [43, 8], [44, 6], [45, 4]]) px(g, x - 1, y, "k"); px(g, 46, 2, "b"); px(g, 50, 5, "k"); px(g, 52, 8, "t"); // ear, eye, muzzle
  for (let y = 11; y <= 16; y++) px(g, 37, y, "a"); // harness strap
  const legs = step ? [[33, 28], [36, 26], [45, 26], [48, 28]] : [[33, 26], [36, 28], [45, 28], [48, 26]];
  for (const [x, foot] of legs) { line(g, x, 16, x + (foot > 24 ? 1 : 0), foot - 1, "b"); px(g, x + (foot > 24 ? 1 : 0), foot - 1, "k"); }
  px(g, 31, 12, "k"); px(g, 30, 14, "k"); px(g, 30, 16, "k"); // tail
  return out(g);
}
const CART = [cartFrame(0), cartFrame(1)];

// ---- catch net (18x14) and trestle (20x10).
const NET = (() => {
  const g = grid(18, 14); for (let y = 0; y < 14; y++) { px(g, 0, y, "b"); px(g, 17, y, "b"); }
  hl(g, 0, 17, 0, "b"); hl(g, 0, 17, 13, "b"); for (let y = 2; y < 13; y += 2) for (let x = 2; x < 17; x += 3) px(g, x, y, "n"); for (let y = 3; y < 13;
  y += 2) for (let x = 3; x < 17; x += 3) px(g, x, y, "g");
  return [out(g)];
})(); const TRESTLE = (() => {
  const g = grid(20, 10); hl(g, 1, 18, 1, "t"); line(g, 3, 2, 0, 9, "a"); line(g, 6, 2, 8, 9, "a"); line(g, 16, 2, 19, 9, "a"); line(g, 13, 2, 11, 9, "a");
  hl(g, 2, 17, 5, "a"); return [out(g)];
})();

const PV = (frames, o = {}) => ({ frames, pal: OR_PAL, ...o }); const over = (frames) => PV(frames, { ring: false }); const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, PV(people(who))])),
  ...Object.fromEntries(Object.entries(GRIDS).flatMap(([g, f]) => [[`${g}Snow`, over(snowTop(f, { rel: true }))], [`${g}Shades`, over(shadesOn(f, shadesAt([], true)))]])),
  wheelWet: PV(WHEEL_WET), wheelBare: PV(WHEEL_BARE), wheelBurnt: PV(WHEEL_BURNT), wheelLit: PV(WHEEL_LIT), cart: PV(CART), cartSnow: over(snowTop(CART, { rel: true })), net: PV(NET), trestle: PV(TRESTLE),
  rope: PV([ROPE]), straw: PV([STRAW]), rods: PV([RODS]), lantern: PV([LANTERN]),
}; const sprites = lazyArt(ART);

// ---- plan (pure); rolled only counts burnt wheels by the nets (max two).
const GLOW_MAX = 96; const glowOf = (ctx) => {
  const f = ctx.family, base = f === "fog" ? GLOW_MAX : f === "rain" || WILD(f) ? 48 : lampsLit(ctx) ? 84 : 64; return Math.round(ctx.band === "hot" ? base * 0.8 : base);
}; function plan(ctx, st = {}) {
  const f = ctx.family, c = cell(ctx), part = ctx.part; const w = {
    part, cell: c, glow: glowOf(ctx), snow: f === "snow", look: skyLook(ctx, { warm: part === "day" && c >= 4 }), landed: Math.min(2, st.rolled || 0), top: "none",
  }; if (part === "lead") {
    if (c === 0) return { ...w, scene: "watchSunk", stage: "riverSunk" }; if (c === 1) return { ...w, scene: "haul", stage: "riverHaul" };
    if (c === 2) return { ...w, scene: "haulOut", stage: "riverHaul" };
    if (c === 3) return { ...w, scene: "bank", stage: "bank" }; if (c === 4) return { ...w, scene: "liftTrestle", stage: "bank" };
    return { ...w, scene: "trestleWatch", stage: "trestle" };
  }
  if (c === 0) return { ...w, scene: "trestleWatch", stage: "trestle" }; if (c === 1) return { ...w, scene: "pathRoll", stage: "path" };
  if (c === 2) return { ...w, scene: "meadowRods", stage: "meadow" };
  if (c === 3) return { ...w, scene: "cartRide", stage: "street" }; return { ...w, scene: "packRun", stage: "hill", top: "bare" };
}
// A sequence begins from its phase's picture, moved forward only by what the date has seen.
const STAGE_RANK = { riverSunk: 0, riverHaul: 1, bank: 2, trestle: 3 }; const RANK_STAGE = ["riverSunk", "riverHaul", "bank", "trestle"]; function stageFor(p, st = {}) {
  if (p.part !== "lead") return p.stage; const prog = st.dried ? 3 : st.out ? 2 : st.hauled ? 1 : 0; return RANK_STAGE[Math.max(STAGE_RANK[p.stage] ?? 0, prog)];
}
const offFor = (stage, st = {}) => (stage === "riverHaul" ? (st.hauled ? 12 : 0) : stage === "bank" ? (st.out ? 16 : st.hauled ? 12 : 0) : 0);
// A clear spot beside a box on a leg: preferred side first, then the side with room; never clamped.
function spotFor(box, L, pref, dist, taken = []) {
  const half = 15, cx = box.x + box.w / 2; for (const s of [pref, -pref]) {
    const x = s > 0 ? box.x + box.w + dist : box.x - dist; if (x < Math.min(L.x0, L.x1) + half || x > Math.max(L.x0, L.x1) - half) continue;
    if (taken.some((t) => Math.abs(t - x) < 36)) continue;
    return { x, face: x < cx ? 1 : -1 };
  }
  return null;
}


// ---- hero box on one card: nearly the whole widest card. The hill begins at its left edge: a flat top
// (0..160, wheel plus two people; rim centre 129, actor 122), then the slope to the stop (W-81) at the nets.
// hillOK (only grows with width) decides hill-or-bottom-edge for drawing and roll alike.
const BOX_H = 104, MIN_BOX = 272; const START_C = 129, START_A = 122, FLAT_END = 160; const hillOK = (W) => W >= MIN_BOX; const hillGeom = (W) => {
  const endA = W - 88, end = endA + 7, nets = end + 36; return { start: START_C, startA: START_A, flat: FLAT_END, endA, end, nets, burnt: [end, end] };
}; function slopeYCore(W, H, x) {
  const g = hillGeom(W), fy = 0.3 * H, foot = 0.94 * H; if (x <= g.flat) return fy;
  if (x <= g.end) return fy + ((foot - fy) * (x - g.flat)) / Math.max(1, g.end - g.flat);
  return foot + ((0.97 * H - foot) * (x - g.end)) / Math.max(1, W - g.end);
}
const slopeY = (box, x) => box.y + slopeYCore(box.w, box.h, x - box.x); function wheelCxRel(b, W) {
  const off = b.off || 0; if (b.stage === "riverSunk" || b.stage === "riverHaul") return Math.round(W * 0.3) + off;
  if (b.stage === "trestle") return Math.round(W * 0.42);
  if (b.stage === "bank") return Math.round(W * 0.42) + off; if (b.stage === "hill") return hillGeom(W).start; return Math.round(W * 0.4) + off; // path, meadow
}
function heroHtml(box) {
  const S = sprites(), b = box.data, W = box.w, H = box.h, snow = b.snow, fog = b.fog;
  const div = (s, i = "") => `<div style="position:absolute;${s}">${i}</div>`;
  const cx = wheelCxRel(b, W), wf = b.wf || 0;
  const sw = (sp, f, c, rb, st = "") => frameHtml(sp, f, Math.round(c - sp.w / 2), Math.round(rb - (sp.h - SMALL_BELOW)), { style: st });
  const J = (i, k) => (hsh(i, 7, k) % 5) - 2; const dots = (n, w, hgt, seed, cw, ch, cols) => {
    let t = ""; for (let i = 0; i < n; i++) t += div(`left:${Math.round(((i + 0.5) * w) / n) + ((hsh(i, seed, 1) % 13) - 6)}px;top:${2 + (hsh(i, seed, 2) % Math.max(2, hgt - 4))}px;width:${cw}px;height:${ch}px;background:${cols[i % cols.length]}`);
    return t;
  }; const grass = (x0, w, hgt, seed) => {
    let pts = `0 ${Math.round(hgt * 0.55 + J(0, seed))}px`;
    for (let x = 16; x < w; x += 16) pts += `, ${x}px ${Math.round(hgt * 0.55 + J(x >> 4, seed))}px`;
    pts += `, ${w}px ${Math.round(hgt * 0.55 + J(99, seed))}px, ${w}px 100%, 0 100%`;
    return div(`left:${x0}px;bottom:0;width:${w}px;height:${hgt}px;background:${snow ? "linear-gradient(#fff,#dfe8f0)" : "linear-gradient(#5d8f52,#40683c)"};clip-path:polygon(${pts})`, dots(Math.max(1, Math.floor(w / 22)), w, hgt, seed, 3, 5, [snow ? "#aebfd0" : "#2e6638"]));
  }; const river = (x0, w) => {
    let reeds = "";
    for (let i = 0; i < 5; i++) { const rh = 9 + (hsh(i, 9, i) % 6);
    reeds += div(`left:${i * 3}px;top:${18 - rh}px;width:2px;height:${rh}px;background:${snow ? "#6d7f8c" : "#2e5d33"};border-top:2px solid ${snow ? "#8fa3b3" : "#7a5c38"}`); }
    const water = snow ? "repeating-linear-gradient(to bottom,#7d9cbd 0 3px,#6d8cae 3px 5px,#5f7fa3 5px 9px)" : "repeating-linear-gradient(to bottom,#54799f 0 3px,#45688f 3px 5px,#3d5a80 5px 9px)";
    return div(`left:${x0}px;bottom:0;width:${w}px;height:20px;background:${water}`, div(`left:0;top:0;width:${w}px;height:2px;background:${snow ? "#e8f2fa" : "#a8c8ec"}`) + dots(4, w, 20, 3, 12, 2, [snow ? "#eef6fd" : "#a8c8ec"]))
      + div(`left:${x0 + w - 6}px;bottom:10px;width:14px;height:18px`, reeds);
  }; let h = ""; const st = b.stage; if (st === "riverSunk" || st === "riverHaul" || st === "bank" || st === "trestle") {
    const rw = Math.round(W * (st === "bank" || st === "trestle" ? 0.18 : 0.42)); h += river(0, rw) + grass(rw, W - rw, 12, 3);
    if (st === "riverSunk") h += sw(S.wheelWet, wf, cx, H - 6) + div(`left:${cx - 26}px;top:${H - 22}px;width:16px;height:2px;background:#a8c8ec;opacity:.9`) + div(`left:${cx + 12}px;top:${H - 20}px;width:12px;height:2px;background:#a8c8ec;opacity:.9`);
    else if (st === "riverHaul") {
      h += sw(S.wheelWet, wf, cx, H - 14, "transform:rotate(-10deg)"); if (b.ropeX != null && b.ropeY != null) {
        const ax = cx + 13, ay = H - 32, dx = b.ropeX - ax, dy = b.ropeY - ay;
        h += div(`left:${ax}px;top:${ay - 1}px;width:${Math.max(4, Math.round(Math.hypot(dx, dy)))}px;height:3px;background:#7a5c38;transform:rotate(${Math.round((Math.atan2(dy, dx) * 180) / Math.PI)}deg);transform-origin:0 50%`);
      }
    } else if (st === "bank") h += sw(S.wheelWet, wf, cx, H - 8);
    else { const tr = S.trestle; h += frameHtml(tr, 0, Math.round(cx - tr.w / 2), H - 6 - tr.h) + sw(S.wheelBare, wf, cx, H - 20); }
  } else if (st === "path") {
    h += grass(0, W, 12, 6) + div(`left:0;bottom:0;width:${W}px;height:8px;background:#b09a6a;border-top:2px solid #8a7350`, dots(4, W, 8, 4, 5, 2, ["#8a7350"])) + sw(S.wheelBare, wf, cx, H - 8);
  } else if (st === "meadow") {
    const rd = S.rods;
    h += grass(0, W, 16, 7) + div(`left:0;bottom:0;width:${W}px;height:16px`, dots(5, W, 16, 6, 3, 3, ["#f2c443", "#ffffff"])) + sw(S.wheelBare, wf, cx, H - 10);
    if (b.rodsOn === true) h += frameHtml(rd, 0, Math.round(cx + 14), H - 6 - rd.h, { style: "transform:rotate(-18deg)" });
  } else if (st === "street") {
    h += div(`left:0;bottom:0;width:${W}px;height:12px;background:repeating-linear-gradient(to right,rgba(0,0,0,.18) 0 2px,transparent 2px 14px),${snow ? "#d3dbe2" : "#8a7a5f"}`);
    h += div(`left:0;bottom:12px;width:${W}px;height:2px;background:${snow ? "#a7b4c0" : "#6e5f49"}`);
  } else if (st === "hill") {
    if (!hillOK(W)) h += grass(0, W, 12, 3); // too narrow for the hill: the roll runs along the bottom edge instead
    else {
      const hg = hillGeom(W), fy = Math.round(0.3 * H), foot = Math.round(0.94 * H), run = Math.round(0.97 * H);
      const pts = `0 ${fy}px, ${hg.flat}px ${fy}px, ${hg.end}px ${foot}px, ${W}px ${run}px, ${W}px ${H}px, 0 ${H}px`;
      const band = `0 ${fy}px, ${hg.flat}px ${fy}px, ${hg.end}px ${foot}px, ${W}px ${run}px, ${W}px ${run + 6}px, ${hg.end}px ${foot + 6}px, ${hg.flat}px ${fy + 6}px, 0 ${fy + 6}px`;
      const fogOp = fog ? "opacity:.55;" : "";
      h += div(`left:0;top:0;width:${W}px;height:${H}px;background:${snow ? "linear-gradient(#ffffff,#e2ecf5)" : "linear-gradient(#34603a,#1f3d26)"};clip-path:polygon(${pts});${fogOp}`);
      h += div(`left:0;top:0;width:${W}px;height:${H}px;background:${snow ? "#b7cbdd" : "#5d8f52"};clip-path:polygon(${band});${fogOp}`);
      h += div(`left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(to bottom,transparent 52%,rgba(0,0,0,.30));clip-path:polygon(${pts})`);
      if (snow) { // the track worn into the snow along the run
        const ya = slopeYCore(W, H, hg.flat), yb = slopeYCore(W, H, hg.end), len = Math.hypot(hg.end - hg.flat, yb - ya);
        const ang = (Math.atan2(yb - ya, hg.end - hg.flat) * 180) / Math.PI;
        h += div(`left:${hg.flat}px;top:${Math.round(ya - 3)}px;width:${Math.round(len)}px;height:6px;background:#8aa6bd;transform:rotate(${ang.toFixed(1)}deg);transform-origin:0 50%`);
        h += div(`left:${hg.flat}px;top:${Math.round(ya - 1)}px;width:${Math.round(len)}px;height:2px;background:#6e8aa5;transform:rotate(${ang.toFixed(1)}deg);transform-origin:0 50%`);
      }
      for (const [fr, big] of [[0.42, 1], [0.68, 1], [0.3, 0], [0.55, 0]]) {
        const bx = Math.round(hg.flat + (hg.end - hg.flat) * fr), by = Math.round(slopeYCore(W, H, bx) + (big ? 15 : 24));
        h += div(`left:${bx}px;top:${by}px;width:${big ? 13 : 6}px;height:${big ? 8 : 4}px;background:${snow ? (big ? "#7d8fa0" : "#9fb2c4") : (big ? "#1e4023" : "#6e6a63")}`) + (big ? div(`left:${bx + 3}px;top:${by - 3}px;width:7px;height:4px;background:${snow ? "#93a7b8" : "#2e6638"}`) : "");
      }
      const nt = S.net; h += frameHtml(nt, 0, Math.round(hg.nets - nt.w / 2), Math.round(slopeYCore(W, H, hg.nets) + 5 - nt.h), { style: fog ? "opacity:.55" : "" });
      const landed = Math.min(2, b.landed || 0);
      for (let i = 0; i < landed; i++) { const bcx = hg.burnt[i];
      h += sw(S.wheelBurnt, 0, bcx, slopeYCore(W, H, bcx) + 3, `transform:rotate(${i ? -8 : 6}deg);` + (fog ? "opacity:.55;" : "")); }
      const surf = slopeYCore(W, H, hg.start); if (b.top === "bare") h += sw(S.wheelBare, wf, hg.start, surf + 2);
      else if (b.top === "packed") h += frameHtml(S.wheelLit, 2, Math.round(S.wheelLit.w / 2 * -1 + hg.startA), Math.round(surf + 2 - (S.wheelLit.h - LIT_BELOW)));
    }
  }
  box.el.innerHTML = h;
}
const heroData = (X) => {
  const st = stageFor(X.p, X.D.st);
  return { stage: st, off: X.D.st.off != null ? X.D.st.off : offFor(st, X.D.st), wf: 0, landed: X.p.landed, top: X.p.top, rodsOn: X.D.st.rods ? true : "held", ropeX: null, ropeY: null, snow: X.p.snow, fog: X.ctx.family === "fog" };
};
// The widest card that fits, a blank spot first, kept across windows while it fits.
function heroCard(run, D, needW) {
  const pass = DECOR.forPass(run.owner), all = pass.length ? pass : DECOR.forDecor(run.owner); const own = ownCard(run);
  const fits = (c) => c.width >= needW && c.el !== own && c.room >= BOX_H + 4 && c.top >= 0 && c.top < innerHeight * 0.75;
  const kept = D.el && all.find((c) => c.el === D.el);
  if (kept && fits(kept)) return kept; const c = blankFirst(all.filter(fits).sort((a, b2) => b2.width - a.width || a.top - b2.top), { w: needW - 16, up: BOX_H })[0]; if (c) D.el = c.el; return c || null;
}
function layHero(X) {
  const { run, D, W } = X; const live = propLive(W.hero), want = heroData(X); if (live) {
    const changed = {}; for (const k of Object.keys(want)) if (live.data[k] !== want[k]) changed[k] = want[k];
    if (Object.keys(changed).length) propSet(run, live, changed, false); return;
  }
  const hill = X.p.stage === "hill"; const card = heroCard(run, D, hill ? MIN_BOX + 16 : 216); if (!card) return; const bw = Math.max(120, card.width - 16);
  W.hero = run.decorate({
    id: "wheel", zone: "centre-top", at: 0.5, w: bw, h: BOX_H, inset: 8, sink: 2, pick: onCardEl(card.el), draw: heroHtml, grow: fadeIn, leave: fadeOut, data: want,
  });
}
const heroOf = (W) => propLive(W.hero);
// The stage wheel's real box, for placing figures beside it.
const wheelRectOf = (box, data) => ({ x: box.x + wheelCxRel(data, box.w) - 19, y: box.y, w: 38, h: 38 }); const setHero = (Y, fields) => {
  if (fields.off != null) diaryMark(Y.D, "off", fields.off); if (fields.rodsOn === true) diaryMark(Y.D, "rods", true); const d = heroOf(Y.W);
  if (d) propSet(Y.run, d, fields, false);
}; const nudgeWheel = (Y, dx) => {
  const d = heroOf(Y.W); if (!d) return; const off = (d.data.off || 0) + dx; diaryMark(Y.D, "off", off);
  propSet(Y.run, d, { off, wf: ((d.data.wf || 0) + 1) % 2 }, false);
  if (Y.box) { Y.wheelRect = wheelRectOf(Y.box, d.data); Y.avoid = [[Y.wheelRect.x - 20, Y.wheelRect.x + Y.wheelRect.w + 20]]; }
};

const paceOf = (X) => { const k = X.look.hurry ? LOOKS.HURRY : 1; return { speed: 70 * k, cycle: 480 / k }; }; function member(X, C, s) {
  const { run, look, S } = X, grid = PEOPLE[s.who][0], kid = grid === "kind";
  const lk = ((s.carry && s.carry.length) || s.lantern) ? { ...look, acc: look.acc === "umbrella" ? null : look.acc } : look;
  const a = C.actor(S[s.who], s.name, { speed: s.speed, dress: (el) => LOOKS.dress(run, el, lk, { umbrella: kid ? [2, -18] : [4, -16], strips: { snow: S[`${grid}Snow`], shades: S[`${grid}Shades`] }, glow: s.lantern ? 0 : 80, mouth: kid ? [4, 9] : [6, 10] }) });
  for (const k of s.carry || []) run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k); if (s.lantern) {
    run.wear(a.el, S.lantern, HOLD.lantern[0], HOLD.lantern[1], "lantern");
    a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(26, LANTERN_GLOW[0], LANTERN_GLOW[1], { opacity: 0.5, attrs: 'data-look="lantern-glow"' }));
  }
  if (s.laden) a.carry = CARRY; return { ...s, a, x: null, face: s.face || 1 };
}
const hold = (C, m, f, ms, d) => $(C.hold([[m.a, f, d != null ? d : m.a.d]], ms)); const holdAll = (C, M, f, ms) => $(C.hold(M.map((m) => [m.a, f, m.face]), ms));
const leaveAll = (Y, M) => Promise.all(M.filter((m) => m.x != null).map((m, i) => Y.C.wait(i * 300).then((ok) => ok && Y.C.exit(m.a, m.a.x < Y.box.x + Y.box.w / 2 ? -1 : 1))));
// Where m may walk: wholly on its card, clear of the stage wheel and everyone present.
function clampTarget(Y, m, toX) {
  const L = Y.L, lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  const bound = (x) => (L.c ? Math.max(Math.max(L.c.l + 13, lo - 14), Math.min(Math.min(L.c.r - 13, hi + 14), x)) : onLeg(L, x));
  let x = bound(toX); for (const [a, b2] of Y.avoid || []) if (x > a && x < b2) x = m.a.x < (a + b2) / 2 ? a : b2;
  for (const o of Y.M || []) if (o !== m && o.x != null && o.a.x > -900 && Math.abs(x - o.a.x) < 32) x = o.a.x + (m.a.x <= o.a.x ? -32 : 32); x = bound(x);
  if ((Y.M || []).some((o) => o !== m && o.x != null && o.a.x > -900 && Math.abs(x - o.a.x) < 32)) x = m.a.x; return x;
}
// A real walk to a clear place; STOP on a halt.
async function walkSafe(Y, m, toX) {
  const x = clampTarget(Y, m, toX); if (Math.abs(x - m.a.x) < 3) { Y.C.pose(m.a, STAND, m.a.d); m.x = m.a.x; return true; }
  await $(Y.C.walk(m.a, Y.L, x)); m.x = m.a.x = x; return true;
}
// Haulers walk backwards away from the wheel, faces to it, at their walking speed.
async function backStep(Y, m, px) {
  const wc = Y.wheelRect.x + Y.wheelRect.w / 2, away = m.a.x >= wc ? 1 : -1, face = -away; const to = clampTarget(Y, m, m.a.x + away * px), real = to - m.a.x;
  if (Math.abs(real) < 3) { Y.C.pose(m.a, STAND, face); m.x = m.a.x; return true; }
  Y.C.pose(m.a, -1, face); await $(Y.C.move(m.a.el, [Y.C.at(m.a, m.a.x, m.a.y), Y.C.at(m.a, to, m.a.y)], Math.round((Math.abs(real) / (m.a.speed || 70)) * 1000)));
  Y.C.place(m.a, to, m.a.y, face); m.x = to;
  Y.C.pose(m.a, REACH, face); return true;
}
async function slipOnce(Y, m) {
  if (!m || !Y.look.slip || Y.slipped) return true; Y.slipped = true; const to = clampTarget(Y, m, m.a.x + m.a.d * 26); Y.C.pose(m.a, SLIPF, m.a.d);
  await $(Y.C.move(m.a.el, [Y.C.at(m.a, m.a.x, m.a.y), Y.C.at(m.a, to, m.a.y)], 300)); Y.C.place(m.a, to, m.a.y, m.a.d); m.x = to; Y.C.pose(m.a, STAND, m.face);
  return true;
}
async function paceAway(Y, m, px) {
  const side = m.a.x < Y.wheelRect.x + Y.wheelRect.w / 2 ? -1 : 1; await walkSafe(Y, m, m.a.x + side * px); await slipOnce(Y, m);
}
// The river rope: wheel to the far hauler's hands.
function ropeTo(Y, mFar) {
  const d = heroOf(Y.W); if (!d || !mFar) return;
  propSet(Y.run, d, { ropeX: Math.round(mFar.a.x + (mFar.face || mFar.a.d) * 16 - Y.box.x), ropeY: Math.round(Y.L.y - 22 - Y.box.y) }, false);
}
// Sky answers: nod, or a hand out (palm/warm); rain goes through LOOKS.
async function skyBeat(Y, list, ms = 1200) {
  if (!list.length) return true; if (Y.p.look === "nod") { list.forEach((m) => nod(Y.run, m.a)); return $(Y.C.wait(600)); }
  const pose = (m) => [m.a, REACH, Y.p.look === "warm" ? m.face : m.a.d]; return $(Y.C.hold(list.map(pose), ms));
}
// A scene on the stage card: places from the decoration's box and whole card (propLeg); no room, left out.
async function atHero(X, specs, act, strollArg) {
  const st = propLeg(X.run, heroOf(X.W), BOX_H); const planned = []; let L = null, box = null, wheelRect = null; if (st && st.box) {
    L = st.leg; box = st.box; wheelRect = wheelRectOf(box, heroOf(X.W).data); const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1), taken = [];
    for (const s of specs) {
      if (!s) continue; let spot = null; if (s.at) {
        const got = s.at(L, box, wheelRect);
        if (got && got.x >= lo + 10 && got.x <= hi - 10 && !taken.some((t) => Math.abs(t - got.x) < 30)) spot = { x: got.x, face: got.face || 1 };
      } else spot = spotFor(wheelRect, L, s.pref || 1, s.dist || 30, taken); if (!spot) continue; taken.push(spot.x); planned.push({ s, spot });
    }
  }
  if (!L || !planned.length) {
    if (typeof strollArg === "function") return strollArg(X); return strollCast(X, strollArg || specs);
  }
  const Y = { ...X, L, box, wheelRect, avoid: [[wheelRect.x - 20, wheelRect.x + wheelRect.w + 20]], M: [] }; return castPass(X.run, {
    side: X.side, legs: [L], stand: STAND, ...paceOf(X), halt: () => { const d = heroOf(X.W);
    if (d && d.data.ropeX != null) propSet(X.run, d, { ropeX: null, ropeY: null }, false); },
  }, async (C) => {
    Y.C = C; const M = planned.map(({ s, spot }) => ({ ...member(Y, C, { ...s, face: spot.face }), spot })); Y.M = M; const go = async (m, i) => {
      if (!(await C.wait(m.lag != null ? m.lag : i * 800))) return false; if (!(await C.drop(m.a, L, m.spot.x, m.spot.face))) return false; m.x = m.a.x;
      C.pose(m.a, STAND, m.face); return true;
    }; if (!(await Promise.all(M.map(go))).every(Boolean)) return; if ((await act(Y, M)) === false) return; await leaveAll(Y, M);
  });
}
// Bottom-edge version: one speed, starts spaced by picture width, so nobody overtakes or overlaps.
function strollCast(X, list) {
  const items = list.filter(Boolean).slice(0, 4); const ms = items[0] && items[0].ms ? items[0].ms : 12500; const eff = []; let t = 0, prevW = 0;
  items.forEach((s, i) => {
    const wNext = s.sp ? X.S[s.sp].w : PEOPLE[s.who] && PEOPLE[s.who][0] === "kind" ? 22 : 26;
    if (i) t += Math.round((((prevW + wNext) / 2 + 12) * ms) / Math.max(200, innerWidth));
    t = Math.max(t, s.lag || 0); eff.push(t); prevW = wNext;
  }); return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const Y = { ...X, C }; const go = async (s, i) => {
      if (!(await C.wait(eff[i]))) return; const a = s.sp ? C.actor(X.S[s.sp], s.name, { n: X.S[s.sp].n, cycle: 420 }) : member(Y, C, s).a; await C.stroll(a, X.side, ms);
    }; await Promise.all(items.map(go));
  });
}

// ---- Holy Saturday at the river
const haulAct = (toBank) => async (Y, M) => {
  const st = Y.D.st; if ((toBank && st.out) || (!toBank && st.hauled && !st.out)) { // already hauled up/out: look it over
    await holdAll(Y.C, M, REACH, 4200); M.forEach((m) => nod(Y.run, m.a)); await holdAll(Y.C, M, STAND, 3400); return skyBeat(Y, M, 1500);
  }
  const far = M[M.length - 1]; ropeTo(Y, far); await holdAll(Y.C, M, REACH, 1600); for (let i = 0; i < 2; i++) {
    const wc = Y.wheelRect.x + Y.wheelRect.w / 2; const ordered = [...M].sort((a, b2) => Math.abs(b2.a.x - wc) - Math.abs(a.a.x - wc));
    for (const m of ordered) await backStep(Y, m, 14); nudgeWheel(Y, 14);
    ropeTo(Y, far); await holdAll(Y.C, M, REACH, 1100);
  }
  diaryMark(Y.D, "hauled"); if (!toBank) await slipOnce(Y, M[1] || M[0]); if (toBank) {
    diaryMark(Y.D, "out"); const d = heroOf(Y.W), cur = (d && d.data.off) || 0;
    setHero(Y, { stage: "bank", off: Math.round(cur - 0.12 * Y.box.w), wf: 1, ropeX: null, ropeY: null });
  } else setHero(Y, { ropeX: null, ropeY: null }); await holdAll(Y.C, M, REACH, 2200); M.forEach((m) => nod(Y.run, m.a)); await holdAll(Y.C, M, STAND, 2200); return skyBeat(Y, M, 1500);
};
// Bottom edge: haulers first, faces to the wheel they pull, one speed and fixed gaps, all leave wholly.
async function haulStroll(X, toBank) {
  const { run, S } = X, dir = X.side; return castPass(run, { side: dir, legs: null }, async (C) => {
    const Y = { ...X, C }, B = innerHeight - 2, vw = innerWidth; const h1 = member(Y, C, { who: "helpA", name: "hauler", carry: ["rope"], face: -dir });
    const h2 = member(Y, C, { who: "helpB", name: "hauler", carry: ["rope"], face: -dir }); const w = C.actor(S.wheelWet, "wheel", { n: 2, cycle: 380 });
    const lead0 = dir > 0 ? -70 : vw + 70, wheelEnd = dir > 0 ? vw + 70 : -70; const starts = [lead0, lead0 - dir * 44, lead0 - dir * 92];
    const span = Math.abs(wheelEnd - starts[2]);
    const dur = Math.round((span / 100) * 1000); C.place(h1.a, starts[0], B, -dir); C.place(h2.a, starts[1], B, -dir); C.place(w, starts[2], B, dir);
    C.pose(h1.a, -1, -dir); C.pose(h2.a, -1, -dir); C.cycle(w, 0, 2, 380, dir);
    const move = (a, from) => $(C.move(a.el, [C.at(a, from, B), C.at(a, from + dir * span, B)], dur));
    await Promise.all([move(h1.a, starts[0]), move(h2.a, starts[1]), move(w, starts[2])]); diaryMark(X.D, "hauled"); if (toBank) diaryMark(X.D, "out");
  });
}
const FLANK = [
  { who: "helpA", name: "helper", pref: 1, dist: 30 }, { who: "helpB", name: "helper", pref: -1, dist: 30, lag: 700 },
]; const HAULERS = [
  { who: "helpA", name: "hauler", carry: ["rope"], pref: 1, dist: 30 }, { who: "helpB", name: "hauler", carry: ["rope"], pref: 1, dist: 66, lag: 700 },
]; const SCENES = {
  watchSunk: (X) => atHero(X, [{ who: "watch", name: "watchman", lantern: true, pref: 1, dist: 30 }], async (Y, [m]) => {
    if (!m) return true; await hold(Y.C, m, STAND, 3600, m.face); nod(Y.run, m.a); await hold(Y.C, m, REACH, 3400, m.face); await paceAway(Y, m, 30);
    await hold(Y.C, m, STAND, 3000, m.face);
    return skyBeat(Y, [m], 1500);
  }, [{ who: "watch", name: "watchman", lantern: true }]), haul: (X) => atHero(X, HAULERS, haulAct(false), (X) => haulStroll(X, false)),
  haulOut: (X) => atHero(X, HAULERS, haulAct(true), (X) => haulStroll(X, true)), bank: (X) => atHero(X, FLANK, async (Y, M) => {
    diaryMark(Y.D, "out"); await holdAll(Y.C, M, REACH, 3200); const wc = Y.wheelRect.x + Y.wheelRect.w / 2; const right = M.find((m) => m.a.x > wc) || M[0];
    if (right) for (let i = 0; i < 4; i++) { nudgeWheel(Y, 6); await walkSafe(Y, right, right.a.x + 6); }
    M.forEach((m) => nod(Y.run, m.a)); await $(Y.C.wait(700)); await holdAll(Y.C, M, STAND, 3000); return skyBeat(Y, M, 1500);
  }, [{ sp: "wheelWet", name: "wheel" }, { who: "helpA", name: "helper" }, { who: "helpB", name: "helper" }]), liftTrestle: (X) => atHero(X, FLANK, async (Y, M) => {
    if (Y.D.st.dried) { // already on the trestle: turn it a little and look it over
      await holdAll(Y.C, M, REACH, 3400); const d = heroOf(Y.W); if (d) propSet(Y.run, d, { wf: ((d.data.wf || 0) + 1) % 2 }, false); await holdAll(Y.C, M, STAND, 2600);
      return skyBeat(Y, M, 1500);
    }
    await holdAll(Y.C, M, UP, 3400); setHero(Y, { stage: "trestle", off: 0, wf: 0, ropeX: null, ropeY: null }); diaryMark(Y.D, "dried"); await holdAll(Y.C, M, UP, 2000);
    await holdAll(Y.C, M, STAND, 2600);
    return skyBeat(Y, M, 1700);
  }, [{ sp: "wheelWet", name: "wheel" }, { who: "helpA", name: "helper" }]), trestleWatch: (X) => {
    const who = X.p.cell === 0 ? "watch" : "helpB", nm = X.p.cell === 0 ? "watchman" : "checker";
    return atHero(X, [{ who, name: nm, lantern: true, pref: 1, dist: 17 }], async (Y, [m]) => {
      if (!m) return true; await hold(Y.C, m, STAND, 2200, m.face); await hold(Y.C, m, REACH, 3400, m.face); nod(Y.run, m.a); await paceAway(Y, m, 26);
      await hold(Y.C, m, STAND, 2800, m.face);
      return skyBeat(Y, [m], 1500);
    }, [{ who, name: nm, lantern: true }]);
  }, pathRoll: (X) => atHero(X, [{ who: "helpA", name: "helper", pref: -1, dist: 30 }], async (Y, [m]) => {
    if (!m) return true; await hold(Y.C, m, REACH, 4800, m.face); for (let i = 0; i < 4; i++) { nudgeWheel(Y, 12); await walkSafe(Y, m, m.a.x + 12); }
    await hold(Y.C, m, STAND, 4600, m.face); await slipOnce(Y, m); return skyBeat(Y, [m], 2400);
  }, [{ sp: "wheelBare", name: "wheel" }, { who: "helpA", name: "helper" }]), meadowRods: (X) => {
    const carried = !X.D.st.rods; return atHero(X, [
      { who: "helpA", name: "helper", ...(carried ? { carry: ["rods"], laden: true } : {}), pref: 1, dist: 34 }, { who: "kind", name: "child", pref: 1, dist: 70, lag: 700 },
    ], async (Y, M) => {
      const [a, kid] = M, beats = []; if (a) beats.push((async () => {
        if (carried) {
          await hold(Y.C, a, REACH, 4200, a.face); propDrop(a.a, "rods"); a.a.carry = null; setHero(Y, { rodsOn: true });
        } else await hold(Y.C, a, REACH, 2800, a.face); await hold(Y.C, a, STAND, 3600, a.face);
      })()); if (kid) beats.push((async () => {
        await $(Y.C.wait(600)); nod(Y.run, kid.a); await hold(Y.C, kid, STAND, 3800, kid.face);
      })()); await Promise.all(beats); return skyBeat(Y, M.filter(Boolean), 1500);
    }, [{ sp: "wheelBare", name: "wheel" }, { who: "helpA", name: "helper", ...(carried ? { carry: ["rods"], laden: true } : {}) }, { who: "kind", name: "child" }]);
  },
};

// ---- Sunday afternoon cart ride: horse first, helpers behind. One gate before the pass (see cartRide).
async function cartRide(X) {
  const st = propLeg(X.run, heroOf(X.W), BOX_H); const cartStroll = () => strollCast(X, [
    { sp: "cart", name: "cart", ms: 12000 }, { who: "helpA", name: "helper" }, { who: "helpB", name: "helper" },
  ]); if (!st || !st.box) return cartStroll(); const L = st.leg, lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  const cartW = X.S.cart.w, x0 = lo + cartW / 2, x1 = hi - cartW / 2;
  const defs = [{ who: "helpA", name: "helper", back: 92, speed: 46 }, { who: "helpB", name: "helper", back: 132, speed: 46 }]
    .filter((s) => x1 >= lo + 16 + s.back);
  if (x1 <= x0 || !defs.length) return cartStroll(); const Y = { ...X, L, box: st.box, M: [] }, pace = paceOf(X);
  return castPass(X.run, { side: X.side, legs: [L], speed: pace.speed, cycle: pace.cycle }, async (C) => {
    Y.C = C; const cart = C.actor(X.S.cart, "cart", {
      n: 2, cycle: 560, speed: 46, dress: (el) => LOOKS.dress(X.run, el, X.look, { strips: { snow: X.S.cartSnow }, glow: 0, sweat: false }),
    }); const feet = L.y; const helpers = defs.map((s) => ({ ...member(Y, C, { ...s, face: 1 }), ...s })); Y.M = helpers; const walkHelper = async (m) => {
      try {
        const delay = Math.max(0, Math.round(((lo + 16 + m.back - x0) / 46) * 1000)); if (!(await C.wait(delay))) return false; const pos = actorAt(cart.el);
        if (!pos) return false;
        const px = Math.max(lo + 16, pos.x - m.back); C.place(m.a, px, feet, 1); m.x = m.a.x;
        if (!(await C.move(m.a.el, [{ ...C.at(m.a, px, feet), opacity: 0 }, { ...C.at(m.a, px, feet), opacity: 1 }], 300))) return false;
        if (!(await C.walk(m.a, L, x1 - m.back))) return false;
        m.x = m.a.x; C.pose(m.a, STAND, 1); return true;
      } catch (e) { if (e !== STOP) throw e; return false; }
    }; C.place(cart, x0, feet, 1); if (!(await C.move(cart.el, [{ ...C.at(cart, x0, feet), opacity: 0 }, { ...C.at(cart, x0, feet), opacity: 1 }], 400))) return;
    await $(C.wait(3600)); const hs = helpers.map(walkHelper);
    if (!(await C.walk(cart, L, x1))) return; C.pose(cart, 0, 1);
    if (!(await C.move(cart.el, [{ ...C.at(cart, x1, feet), opacity: 1 }, { ...C.at(cart, x1, feet), opacity: 0 }], 800))) return;
    if (!(await Promise.all(hs)).every(Boolean)) return; if (!(await C.wait(1300))) return; await leaveAll(Y, helpers);
  });
}
SCENES.cartRide = cartRide;

// Lighting: flames (kept moving) and glow grow together in three steps; rain smoulders longer.
async function lightWheel(Y, C, w, glowEl, o) {
  C.cycle(w, 4, 4, 1400, o.dir); const each = o.rainy ? 1150 : 800; let prev = 0; for (const v of [0.35, 0.7, 1]) {
    const at = actorAt(w.el); if (at && !C.halted && !Y.run.dead) puff(Y.run, at.x - o.dir * 24 - o.lean, at.y - 34, { n: o.rainy ? 3 : 2, spread: 9, colour: "#cfc9c0", dy: -11, dx: -o.lean, fixed: o.fixed });
    await $(C.move(glowEl, [{ opacity: prev }, { opacity: v * 0.7 }], each)); prev = v * 0.7;
  }
}
// A path for the rolling wheel: [x, feet] points in actor-centre coordinates, arc-length measured.
const wheelPath = (pts) => {
  const segs = []; let len = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d);
  len += d; }
  return { len, at(s) {
    let left = Math.max(0, Math.min(len, s)); for (let i = 0; i < segs.length; i++) {
      if (left <= segs[i] || i === segs.length - 1) { const t = segs[i] ? left / segs[i] : 0;
      return { x: pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y: pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t }; }
      left -= segs[i];
    }
    return { x: pts.at(-1)[0], y: pts.at(-1)[1] };
  } };
};
// The roll: it gathers speed to the stop (each eighth-turn segment shorter than the one before), 4-6 s at
// every width, frames turning with travel; smoke ends with the scene.
async function rollWheel(Y, C, w, path, o) {
  const N = Math.max(6, Math.round(path.len / ((Math.PI * 34) / 8))); const dur = Math.max(4000, Math.min(6000, Math.round(path.len * 22)));
  const weights = Array.from({ length: N }, (_, i) => 1 / (0.55 + 1.5 * ((i + 0.5) / N))); const sum = weights.reduce((a, b) => a + b, 0), stepLen = path.len / N;
  for (let i = 0; i < N; i++) {
    const p0 = path.at(i * stepLen), p1 = path.at((i + 1) * stepLen); C.pose(w, 4 + (i % 4), o.dir);
    puff(Y.run, p0.x - o.dir * 24 - o.lean, p0.y - 32, { n: 1, spread: 7, colour: "#cfc9c0", dy: -10, dx: -o.lean, fixed: o.fixed });
    await $(C.move(w.el, [C.at(w, p0.x, p0.y), C.at(w, p1.x, p1.y)], Math.max(30, Math.round((dur * weights[i]) / sum))));
  }
  C.pose(w, 4 + (N % 4), o.dir);
}

// ---- the heart: packers on the flat top beside the bare wheel reach in and pack it, step back, light it;
// hands), step back to the left end, light it, and it rolls whole to the nets.
const burnWheelOf = (X, C) => {
  const w = C.actor(X.S.wheelLit, "burnWheel", { n: 8, cycle: 420 });
  w.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(X.p.glow, (LIT_C[0] + 1) * 2, (LIT_C[1] + 1) * 2, { opacity: 0, attrs: 'data-look="wheel-glow"' }));
  return { w, glowEl: w.el.querySelector('[data-look="wheel-glow"]') };
}; const packAct = async (Y, M) => {
  const { C, run } = Y, hg = hillGeom(Y.box.w); await $(C.hold(M.map((m) => [m.a, REACH, 1]), 1500));
  const strawMan = M.find((m) => (m.carry || []).includes("straw")) || M[M.length - 1];
  if (strawMan) { propDrop(strawMan.a, "straw"); strawMan.a.carry = null; }
  setHero(Y, { top: "packed" }); await $(C.hold(M.map((m) => [m.a, REACH, 1]), 1200)); const ordered = [...M].sort((a, b2) => a.a.x - b2.a.x);
  for (const m of ordered) { await walkSafe(Y, m, Y.box.x + 20 + 36 * ordered.indexOf(m)); C.pose(m.a, STAND, 1); }
  const startA = Y.box.x + hg.startA, endA = Y.box.x + hg.endA; const feetAt = (rimX) => slopeY(Y.box, rimX) + LIT_BELOW; const { w, glowEl } = burnWheelOf(Y, C);
  C.place(w, startA, feetAt(Y.box.x + hg.start), 1); C.pose(w, 2, 1); setHero(Y, { top: "none" });
  const rainy = Y.ctx.family === "rain" || Y.ctx.family === "storm", lean = EMBER_LEAN[windOf(Y.ctx)];
  await lightWheel(Y, C, w, glowEl, { dir: 1, lean, rainy });
  const path = wheelPath([[startA, feetAt(Y.box.x + hg.start)], [Y.box.x + hg.flat - 7, feetAt(Y.box.x + hg.flat)], [endA, feetAt(Y.box.x + hg.end)]]);
  await rollWheel(Y, C, w, path, { dir: 1, lean });
  await $(C.wait(800)); diaryMark(Y.D, "rolled", (Y.D.st.rolled || 0) + 1); setHero(Y, { landed: Math.min(2, Y.D.st.rolled) });
  await $(C.move(w.el, [{ ...C.at(w, endA, feetAt(Y.box.x + hg.end)), opacity: 1 }, { ...C.at(w, endA, feetAt(Y.box.x + hg.end)), opacity: 0 }], 1000));
  M.forEach((m) => nod(run, m.a));
  return skyBeat(Y, M, 1700);
}; async function packRun(X) {
  const st = propLeg(X.run, heroOf(X.W), BOX_H); if (!st || !st.box || !hillOK(st.box.w)) return packRunStroll(X);
  const box = st.box, hg = hillGeom(box.w), flatY = slopeY(box, box.x + hg.start);
  const L = { ...st.leg, y: flatY }; const Y = { ...X, L, box, wheelRect: { x: box.x + hg.start - 19, y: box.y, w: 38, h: 38 }, avoid: [[box.x + hg.startA - 37, box.x + hg.startA + 37]], M: [] };
  return castPass(X.run, { side: X.side, legs: [L], stand: STAND, ...paceOf(X) }, async (C) => {
    Y.C = C; const specs = [{ who: "helpB", name: "packer", face: 1, x: box.x + 49 }, { who: "helpA", name: "packer", carry: ["straw"], laden: true, face: 1, lag: 500, x: box.x + 85 }];
    const M = specs.map((s) => ({ ...member(Y, C, s), x: null, face: 1 })); Y.M = M; const go = async (m, i) => {
      if (!(await C.wait(specs[i].lag || 0)) || !(await C.drop(m.a, L, specs[i].x, 1))) return false; m.x = m.a.x; C.pose(m.a, STAND, 1); return true;
    }; if (!(await Promise.all(M.map(go))).every(Boolean)) return; if ((await packAct(Y, M)) === false) return; await leaveAll(Y, M);
  });
}
SCENES.packRun = packRun;
// Bottom edge: packers bring the wheel in beside them (one speed, fixed gaps), pack it, step back and look
// at it; it rolls away alone and off screen; they walk off the way they face, at walking speed.
async function packRunStroll(X) {
  const { run, S } = X, dir = X.side; return castPass(run, { side: dir, legs: null }, async (C) => {
    const Y = { ...X, C }, B = innerHeight - 2, vw = innerWidth; const { w, glowEl } = burnWheelOf(X, C);
    const pk1 = member(Y, C, { who: "helpA", name: "packer", carry: ["straw"], laden: true, face: dir });
    const pk2 = member(Y, C, { who: "helpB", name: "packer", face: dir }); const stageX = dir > 0 ? Math.round(vw * 0.58) : Math.round(vw * 0.42);
    const wS = dir > 0 ? -56 : vw + 56;
    const p1In = stageX - dir * 54, p2In = stageX - dir * 108; C.place(w, wS, B, dir); C.place(pk1.a, wS - dir * 54, B, dir); C.place(pk2.a, wS - dir * 108, B, dir);
    setHero(Y, { top: "none" });
    C.cycle(w, 0, 2, 400, dir); C.pose(pk1.a, -1, dir); C.pose(pk2.a, -1, dir); const durIn = Math.round(Math.max(2000, Math.min(5200, Math.abs(stageX - wS) / 0.095)));
    const moveIn = (a, from, to) => $(C.move(a.el, [C.at(a, from, B), C.at(a, to, B)], durIn));
    await Promise.all([moveIn(w, wS, stageX), moveIn(pk1.a, wS - dir * 54, p1In), moveIn(pk2.a, wS - dir * 108, p2In)]); C.place(w, stageX, B, dir);
    C.place(pk1.a, p1In, B, dir); C.place(pk2.a, p2In, B, dir);
    pk1.x = p1In; pk2.x = p2In; C.pose(w, 0, dir); await $(C.hold([[pk1.a, REACH, dir], [pk2.a, REACH, dir]], 1500)); propDrop(pk1.a, "straw"); pk1.a.carry = null;
    C.pose(w, 2, dir);
    await $(C.hold([[pk1.a, REACH, dir], [pk2.a, REACH, dir]], 1200)); for (const [m, to] of [[pk2, p2In - dir * 46], [pk1, p1In - dir * 46]]) {
      C.pose(m.a, -1, dir); await $(C.move(m.a.el, [C.at(m.a, m.a.x, B), C.at(m.a, to, B)], Math.round((46 / (m.a.speed || 70)) * 1000))); C.place(m.a, to, B, dir);
      C.pose(m.a, STAND, dir); m.x = to;
    }
    const rainy = X.ctx.family === "rain" || X.ctx.family === "storm", lean = EMBER_LEAN[windOf(X.ctx)] * dir;
    await lightWheel(Y, C, w, glowEl, { dir, lean, rainy, fixed: true });
    const toX = dir > 0 ? vw + 70 : -70; await rollWheel(Y, C, w, wheelPath([[stageX, B], [toX, B]]), { dir, lean, fixed: true });
    diaryMark(X.D, "rolled", (X.D.st.rolled || 0) + 1); const hero = heroOf(X.W);
    if (hero) propSet(run, hero, { landed: Math.min(2, X.D.st.rolled), top: "none" }, false); await $(C.wait(700)); const exitX = dir > 0 ? vw + 60 : -60;
    await Promise.all([pk1, pk2].map((m) => {
      C.pose(m.a, -1, dir); return $(C.move(m.a.el, [C.at(m.a, m.x, B), C.at(m.a, exitX, B)], Math.round((Math.abs(exitX - m.x) / (m.a.speed || 70)) * 1000)));
    }));
  });
}

async function play(run, ctx) {
  const W = run.or || (run.or = { side: -1 }); W.side = -W.side; if (!(await run.settle(1300))) return;
  const D = diaryOf(run, "orDate", { el: null }), p = plan(ctx, D.st);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) }; layHero(X); await SCENES[p.scene](X); await run.sleep(200);
}

defineSeason({
  id: "osterraederlauf-de", name: "Osterräderlauf", aka: ["Osterrad"], since: "0.3.3", cultures: ["germany"], date: DATE.westernEaster(0), region: ["North Rhine-Westphalia"],
  parts: { lead: { days: 1 }, after: { days: 0 } }, play, art: ART, selftest: {
    part: "day", weather: { condition: "sunny", phase: "afternoon" }, actor: { name: "the cart", select: '[data-sf-actor="cart"]' }, decor: { name: "the wheel stage", id: "wheel", min: 1 },
  }, internals: {
    ART, OR_PAL, sprites, ADULT, KIND, PEOPLE, people, WHEEL_WET, WHEEL_BARE, WHEEL_LIT, WHEEL_BURNT,
    CART, NET, TRESTLE, ROPE, STRAW, RODS, LANTERN, SLIPF, STAND, REACH, UP, CARRY, plan, stageFor, spotFor, glowOf, slopeY, hillGeom, hillOK, GLOW_MAX, LIT_C,
  },
});
} // end of the show's own code
}
