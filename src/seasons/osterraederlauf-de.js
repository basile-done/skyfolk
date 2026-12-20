// osterraederlauf-de: Osterräderlauf, the burning Easter wheels of Lügde (Holy Saturday: the soaked oak wheels are hauled out of the Emmer and stand to dry; Easter Sunday: a quiet journey to the meadow, the cart ride through the old town, and at dusk the straw-packed wheel is lit and rolls down the dark Osterberg slope into the catch nets)
//
// One wheel scene on one kept card: river bank, then hill. The date keeps
// what it has seen (hauled, out, dried, rolled); the stage only moves forward.
// Figures stand by the stage wheel's box (propLeg), clear of it and each other.
// Every dusk/evening sequence rolls a whole wheel; `rolled` (counted at a
// roll's end) only counts burnt wheels by the nets, two at most. Hours and
// weather changes are the show's own: LOOKS; windOf leans the smoke; rain is
// slow to catch with a smaller glow; fog pales slope and nets; snow leaves
// the dark track; freezing breath and one slip; heat shades.

const OR_PAL = {
  ...PAL, ...EMBER,
  c: "#33241a", t: "#6e5636", q: "#8a7048", p: "#274d2e", m: "#4f7f4a",
  G: "#5a6b7a", i: "#27344f", x: "#5b6b3a", j: "#c7ccd4", z: "#7a6a55", M: "#c9a227",
  e: "#cf6a22", R: "#b83a1c",
}; // c wet oak, t/q hazel, p/m greens, e deep orange, R red tip; rest plain clothes/hair

// ---- people: adult 12x16, child 10x13, facing right. Frames: walk 0-3, jump 4, slip 5, stand 6, reach 7, up 8, laden 9-10.
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...LLLLLL..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." },
  { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 6: "..JJJJJJJJss", 7: "..JJJJJJJ..." },
  { 1: ".s.HHHHHH.s.", 2: ".J.Hsssss.J.", 3: ".J.Hsssks.J.", 4: "..J.ssss.J..", 6: "...JJJJJJ...", 7: "...JJJJJJ...", 8: "...JJJJJJ..." },
  { 7: "...JJJJJJJ..", 8: "..sJJJJJJJJs" }];
A_ARMS.push(A_ARMS[9]);
const ADULT = A_ARMS.map((a, i) => [...fr(A_TOP, a), ...(i === 10 ? A_LEGS[0] : A_LEGS[i] || A_STAND)]);
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hsssks..", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const K_LEGS = [["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["....LLL...", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"]];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.JJJJJJ.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 6: "..JJJJJJss", 7: "..JJJJJJ.." },
  { 1: ".sHHHHHHs.", 2: ".JHsssssJ.", 3: ".JHsssksJ.", 4: "..Jssss.J.", 7: "..JJJJJJ..", 8: "...JJJJ..." }, { 7: "..JJJJJJJ.", 8: "..sJJJJJJs" }];
K_ARMS.push(K_ARMS[9]);
const KIND = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...(K_LEGS[i] || K_STAND)]);
const SLIPF = 5, STAND = 6, REACH = 7, UP = 8, CARRY = 9;
// Who wears what: [grid, hair, coat, trousers], plain work clothes.
const PEOPLE = {
  helpA: ["adult", "b", "G", "a"], helpB: ["adult", "k", "i", "z"], watch: ["adult", "j", "x", "k"], kind: ["kind", "a", "M", "u"],
};
const GRIDS = { adult: ADULT, kind: KIND };
const people = (who) => { const [g, H, J, L] = PEOPLE[who]; return tint(GRIDS[g], { H, J, L, B: "k" }); };

// ---- carried things: rope, straw bundle, hazel rods, lantern (held at HOLD px).
const ROPE = ["...............", "qqqqqqqqqqqqq..", ".qqqqqqqqqq.q..", "...........q..."];
const STRAW = ["y..l..y.l.", "ylylyyllyl", "lyylylylyy", "ylyylyylyl"];
const RODS = ["q..q..q.", "q..q..q.", ".t..t..t", ".t..t..t", "..ttt..."];
const LANTERN = ["aaaa..", "...k..", "..kkk.", "..kFk.", "..kFk.", "..kkk."];
const HOLD = { rope: [18, 14], straw: [14, 16], rods: [18, 10], lantern: [20, 14] };
const LANTERN_GLOW = [26, 23];

// ---- wheels 19x19, rim radius 8 (as tall as the 16-row adult); wet/bare have a 45-degree second frame so a moved wheel turns.
const hsh = (x, y, k = 0) => (((x + 7) * 73856093) ^ ((y + 3) * 19349663) ^ ((k + 1) * 83492791)) >>> 0;
function wheelDisc(g, cx, cy, r, fillAt) {
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
    const d = Math.hypot(x - cx, y - cy);
    if (d > r + 0.4) continue;
    const ch = fillAt(x, y, d);
    if (ch) px(g, x, y, ch);
  }
}
function wheelCross(g, cx, cy, r, rot, rim, spoke) {
  for (let k = 0; k < 4; k++) {
    const a = rot + (k * Math.PI) / 2;
    line(g, cx, cy, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), spoke);
  }
  for (let deg = 0; deg < 360; deg += 4) {
    const a = (deg * Math.PI) / 180, x = Math.round(cx + r * Math.cos(a)), y = Math.round(cy + r * Math.sin(a));
    px(g, x, y, rim);
    px(g, Math.round(cx + (r - 1) * Math.cos(a)), Math.round(cy + (r - 1) * Math.sin(a)), "l");
  }
  for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) px(g, x, y, rim);
}
function wheelFrame(kind, rot = 0) {
  const g = grid(19, 19), cx = 9, cy = 9, r = 8;
  if (kind === "burnt") wheelDisc(g, cx, cy, r, (x, y) => (hsh(x, y, 2) % 9 === 0 ? "E" : "A"));
  const dark = kind === "wet" || kind === "burnt", rim = dark ? "c" : "b";
  wheelCross(g, cx, cy, r, rot, rim, rim);
  if (kind === "wet") for (const x of [6, 9, 12]) px(g, x, 18, "v");
  return out(g);
}
const WHEEL_WET = [wheelFrame("wet"), wheelFrame("wet", Math.PI / 4)];
const WHEEL_BARE = [wheelFrame("bare"), wheelFrame("bare", Math.PI / 4)];
const WHEEL_BURNT = [wheelFrame("burnt")];
// Lit sheet 34x25, rim about (20,13) r8, one actor in every state: 0-1 bare, 2-3 straw-packed (straw between spokes, hazel over), 4-7 burning (opaque flames, red tips, trail behind).
function litFrame(kind, step = 0) {
  const g = grid(34, 25), cx = 20, cy = 13, r = 8, rot = (step * Math.PI) / 4;
  if (kind === "packed") {
    wheelDisc(g, cx, cy, r, (x, y) => "ylyl"[hsh(x, y, 1) % 4]);
  } else if (kind === "burn") {
    wheelDisc(g, cx, cy, r, (x, y, d) => ((d > 5 && d < 7) ? "e" : d < 4 && hsh(x, y, 5 + step) % 2 ? "F" : hsh(x, y, 9 + step) % 9 === 0 ? "F" : "E"));
    // tongues all round, red at the tip; longer over the top
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2, top = Math.sin(a) < -0.4;
      const len = (top ? 3 : 2) + (hsh(i, step, 3) % 3);
      for (let j = 1; j <= len; j++) {
        const x = Math.round(cx + (r + j) * Math.cos(a)), y = Math.round(cy + (r + j) * Math.sin(a));
        if (x < 0 || y < 0 || x >= 34 || y >= 25) continue;
        if (hsh(i, j, 4 + step) % 5 === 0 && j > 1) continue;
        px(g, x, y, j === len ? "R" : j === 1 ? "F" : "E");
      }
    }
    // trail behind: longest at the hub, red far tip
    for (let y = cy - 5; y <= cy + 5; y++) {
      const len = Math.max(2, 11 - Math.abs(y - cy)) + (hsh(y, step, 6) % 2);
      for (let i = 0; i < len; i++) {
        const x = cx - r - i;
        if (x >= 0) px(g, x, y, i === len - 1 ? "R" : i < 2 ? "F" : "E");
      }
    }
  }
  const rim = kind === "bare" ? "b" : "c";
  wheelCross(g, cx, cy, r, rot, rim, rim);
  if (kind === "packed") {
    // hazel rods over the straw: rim arcs and bundles between spokes
    for (const a of [0.3, 1.2, 2.1, 3.0, 3.9, 4.8, 5.7]) px(g, Math.round(cx + 8 * Math.cos(a)), Math.round(cy + 8 * Math.sin(a)), "q");
    for (const [x, y] of [[15, 8], [16, 6], [24, 7], [25, 9], [24, 18], [16, 19], [15, 17], [23, 12]]) px(g, x, y, "q");
    for (const a of [0.8, 2.4, 4.0, 5.6]) px(g, Math.round(cx + 5 * Math.cos(a)), Math.round(cy + 5 * Math.sin(a)), "q");
  }
  return out(g);
}
const WHEEL_LIT = [litFrame("bare"), litFrame("bare", 1), litFrame("packed"), litFrame("packed", 1),
  litFrame("burn", 0), litFrame("burn", 1), litFrame("burn", 2), litFrame("burn", 3)];
const LIT_C = [20, 13]; // the lit sheet's rim centre, art px
// CSS px from a ringed sprite's foot to its rim bottom (2 px per art px, plus the ring).
const SMALL_BELOW = 4, LIT_BELOW = 10;

// ---- horse cart 56x28 facing right: horse in front, shafts between, driver aboard, one big bare oak wheel on the bed.
function cartWheel(g, cx, cy, r, rot, rim = "a") {
  for (let deg = 0; deg < 360; deg += 6) { const a = (deg * Math.PI) / 180; px(g, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), rim); }
  for (let k = 0; k < 4; k++) { const a = rot + (k * Math.PI) / 2; line(g, cx, cy, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), rim); }
  px(g, cx, cy, "k");
}
function cartFrame(step) {
  const g = grid(56, 28);
  // bed at the left, its wheels on the ground
  for (let y = 15; y <= 18; y++) for (let x = 2; x <= 27; x++) px(g, x, y, y === 15 ? "q" : "t");
  for (let x = 2; x <= 27; x += 4) px(g, x, 15, "c");
  hl(g, 2, 27, 14, "a");
  px(g, 2, 13, "a"); px(g, 2, 14, "a"); px(g, 27, 13, "a"); px(g, 27, 14, "a");
  cartWheel(g, 9, 22, 5, step ? Math.PI / 4 : 0); cartWheel(g, 23, 22, 5, step ? Math.PI / 4 : 0);
  // one big bare oak wheel standing on the bed, cross showing
  cartWheel(g, 11, 8, 6, 0, "c");
  // driver aboard at the bed's front, facing the horse
  for (const [x0, x1, y, ch] of [[21, 24, 2, "k"], [21, 25, 3, "s"], [21, 24, 5, "G"], [21, 25, 6, "G"], [21, 24, 7, "G"], [21, 24, 8, "a"], [22, 25, 9, "a"], [23, 24, 12, "a"], [23, 23, 13, "a"]]) hl(g, x0, x1, y, ch);
  px(g, 23, 4, "s"); px(g, 25, 7, "s"); px(g, 26, 8, "s"); px(g, 25, 13, "k"); px(g, 26, 13, "k");
  line(g, 26, 8, 44, 6, "a"); // reins to the horse's head
  // shafts from bed front to horse
  line(g, 27, 15, 33, 13, "a"); line(g, 27, 17, 34, 16, "a");
  // horse in front: body, neck, head up at the right, mane dark
  for (let y = 11; y <= 16; y++) for (let x = 32; x <= 49; x++) px(g, x, y, y === 11 ? "t" : "b");
  for (const [x, y] of [[42, 10], [43, 9], [44, 7], [45, 5], [46, 4], [47, 3], [48, 3], [49, 3], [50, 4], [51, 5], [52, 6], [52, 7], [51, 8], [50, 9], [48, 10], [46, 10], [44, 11]]) px(g, x, y, "b");
  for (const [x, y] of [[42, 10], [43, 8], [44, 6], [45, 4]]) px(g, x - 1, y, "k");
  px(g, 46, 2, "b"); px(g, 50, 5, "k"); px(g, 52, 8, "t"); // ear, eye, muzzle
  for (let y = 11; y <= 16; y++) px(g, 37, y, "a"); // harness strap
  const legs = step ? [[33, 26], [36, 24], [45, 24], [48, 26]] : [[33, 24], [36, 26], [45, 26], [48, 24]];
  for (const [x, foot] of legs) { line(g, x, 16, x + (foot > 24 ? 1 : 0), foot - 1, "b"); px(g, x + (foot > 24 ? 1 : 0), foot - 1, "k"); }
  px(g, 31, 12, "k"); px(g, 30, 14, "k"); px(g, 30, 16, "k"); // tail
  return out(g);
}
const CART = [cartFrame(0), cartFrame(1)];

// ---- catch net (18x14) and drying trestle (20x10).
const NET = (() => {
  const g = grid(18, 14);
  for (let y = 0; y < 14; y++) { px(g, 0, y, "b"); px(g, 17, y, "b"); }
  hl(g, 0, 17, 0, "b"); hl(g, 0, 17, 13, "b");
  for (let y = 2; y < 13; y += 2) for (let x = 2; x < 17; x += 3) px(g, x, y, "n");
  for (let y = 3; y < 13; y += 2) for (let x = 3; x < 17; x += 3) px(g, x, y, "g");
  return [out(g)];
})();
const TRESTLE = (() => {
  const g = grid(20, 10);
  hl(g, 1, 18, 1, "t"); line(g, 3, 2, 0, 9, "a"); line(g, 6, 2, 8, 9, "a"); line(g, 16, 2, 19, 9, "a"); line(g, 13, 2, 11, 9, "a");
  hl(g, 2, 17, 5, "a");
  return [out(g)];
})();

const PV = (frames, o = {}) => ({ frames, pal: OR_PAL, ...o });
const over = (frames) => PV(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, PV(people(who))])),
  ...Object.fromEntries(Object.entries(GRIDS).flatMap(([g, f]) => [[`${g}Snow`, over(snowTop(f, { rel: true }))], [`${g}Shades`, over(shadesOn(f, shadesAt([], true)))]])),
  wheelWet: PV(WHEEL_WET), wheelBare: PV(WHEEL_BARE), wheelBurnt: PV(WHEEL_BURNT), wheelLit: PV(WHEEL_LIT),
  cart: PV(CART), cartSnow: over(snowTop(CART, { rel: true })),
  net: PV(NET), trestle: PV(TRESTLE),
  rope: PV([ROPE]), straw: PV([STRAW]), rods: PV([RODS]), lantern: PV([LANTERN]),
};
const sprites = lazyArt(ART);

// ---- plan (pure): st holds hauled/out/dried/rolled; rolled never stops the run, it only counts burnt wheels (max two).
const GLOW_MAX = 96;
const glowOf = (ctx) => {
  const f = ctx.family, base = f === "fog" ? GLOW_MAX : f === "rain" || WILD(f) ? 48 : lampsLit(ctx) ? 84 : 64;
  return Math.round(ctx.band === "hot" ? base * 0.8 : base);
};
function plan(ctx, st = {}) {
  const f = ctx.family, c = cell(ctx), part = ctx.part;
  const w = {
    part, cell: c, glow: glowOf(ctx), snow: f === "snow",
    look: skyLook(ctx, { warm: part === "day" && c >= 4 }), landed: Math.min(2, st.rolled || 0), top: "none",
  };
  if (part === "lead") {
    if (c === 0) return { ...w, scene: "watchSunk", stage: "riverSunk" };
    if (c === 1) return { ...w, scene: "haul", stage: "riverHaul" };
    if (c === 2) return { ...w, scene: "haulOut", stage: "riverHaul" };
    if (c === 3) return { ...w, scene: "bank", stage: "bank" };
    if (c === 4) return { ...w, scene: "liftTrestle", stage: "bank" };
    return { ...w, scene: "trestleWatch", stage: "trestle" };
  }
  if (c === 0) return { ...w, scene: "trestleWatch", stage: "trestle" };
  if (c === 1) return { ...w, scene: "pathRoll", stage: "path" };
  if (c === 2) return { ...w, scene: "meadowRods", stage: "meadow" };
  if (c === 3) return { ...w, scene: "cartRide", stage: "street" };
  return { ...w, scene: "packRun", stage: "hill", top: "bare" };
}
// A sequence begins from its phase's picture, moved forward only by what the date has seen.
const STAGE_RANK = { riverSunk: 0, riverHaul: 1, bank: 2, trestle: 3 };
const RANK_STAGE = ["riverSunk", "riverHaul", "bank", "trestle"];
function stageFor(p, st = {}) {
  if (p.part !== "lead") return p.stage;
  const prog = st.dried ? 3 : st.out ? 2 : st.hauled ? 1 : 0;
  return RANK_STAGE[Math.max(STAGE_RANK[p.stage] ?? 0, prog)];
}
const offFor = (stage, st = {}) => (stage === "riverHaul" ? (st.hauled ? 12 : 0) : stage === "bank" ? (st.out ? 16 : st.hauled ? 12 : 0) : 0);
// A figure's clear spot beside a box on a leg: preferred side first, then the side with room; never clamped onto box or figure.
function spotFor(box, L, pref, dist, taken = []) {
  const half = 15, cx = box.x + box.w / 2;
  for (const s of [pref, -pref]) {
    const x = s > 0 ? box.x + box.w + dist : box.x - dist;
    if (x < Math.min(L.x0, L.x1) + half || x > Math.max(L.x0, L.x1) - half) continue;
    if (taken.some((t) => Math.abs(t - x) < 36)) continue;
    return { x, face: x < cx ? 1 : -1, side: s };
  }
  return null;
}


// ---- hero box on one card (data: stage/off/wf/landed/top/rodsOn/rope/snow/fog): nearly the whole widest card, packers' bay at its left; slope falls 50px+ from wheel start to stop.
const BOX_H = 104;
const END_INSET = 103; // the stopping wheel's centre from the box's right edge
const startInsetOf = (W) => (W >= 270 ? 52 : 44);
const hillGeom = (W) => {
  const start = startInsetOf(W), end = W - END_INSET, nets = end + 33;
  return { start, end, nets, burnt: [nets + 33, nets + 51] };
};
function slopeYCore(W, H, x) {
  const s = startInsetOf(W), e = W - END_INSET, y1 = 0.42 * H, y2 = 0.94 * H;
  if (x <= s) return H * (0.38 + (0.04 * Math.max(0, x)) / Math.max(1, s));
  if (x >= W) return 0.96 * H;
  if (x <= e) return y1 + ((y2 - y1) * (x - s)) / Math.max(1, e - s);
  return y2 + ((0.96 * H - y2) * (x - e)) / Math.max(1, W - e);
}
const slopeY = (box, x) => box.y + slopeYCore(box.w, box.h, x - box.x);
function wheelCxRel(b, W) {
  const off = b.off || 0;
  if (b.stage === "riverSunk" || b.stage === "riverHaul") return Math.round(W * 0.3) + off;
  if (b.stage === "trestle") return Math.round(W * 0.42);
  if (b.stage === "bank") return Math.round(W * 0.42) + off;
  if (b.stage === "hill") return hillGeom(W).start;
  return Math.round(W * 0.4) + off; // path, meadow
}
function heroHtml(box) {
  const S = sprites(), b = box.data, W = box.w, H = box.h, snow = b.snow, fog = b.fog;
  const div = (s, i = "") => `<div style="position:absolute;${s}">${i}</div>`;
  const cx = wheelCxRel(b, W), wf = b.wf || 0;
  const sw = (sp, f, c, rb, st = "") => frameHtml(sp, f, Math.round(c - sp.w / 2), Math.round(rb - (sp.h - SMALL_BELOW)), { style: st });
  const J = (i, k) => (hsh(i, 7, k) % 5) - 2;
  const dots = (n, w, hgt, seed, cw, ch, cols) => {
    let t = "";
    for (let i = 0; i < n; i++) t += div(`left:${Math.round(((i + 0.5) * w) / n) + ((hsh(i, seed, 1) % 13) - 6)}px;top:${2 + (hsh(i, seed, 2) % Math.max(2, hgt - 4))}px;width:${cw}px;height:${ch}px;background:${cols[i % cols.length]}`);
    return t;
  };
  const grass = (x0, w, hgt, seed) => {
    let pts = `0 ${Math.round(hgt * 0.55 + J(0, seed))}px`;
    for (let x = 16; x < w; x += 16) pts += `, ${x}px ${Math.round(hgt * 0.55 + J(x >> 4, seed))}px`;
    pts += `, ${w}px ${Math.round(hgt * 0.55 + J(99, seed))}px, ${w}px 100%, 0 100%`;
    return div(`left:${x0}px;bottom:0;width:${w}px;height:${hgt}px;background:${snow ? "linear-gradient(#fff,#dfe8f0)" : "linear-gradient(#5d8f52,#40683c)"};clip-path:polygon(${pts})`, dots(Math.max(1, Math.floor(w / 22)), w, hgt, seed, 3, 5, [snow ? "#aebfd0" : "#2e6638"]));
  };
  const river = (x0, w) => {
    let reeds = "";
    for (let i = 0; i < 5; i++) { const rh = 9 + (hsh(i, 9, i) % 6); reeds += div(`left:${i * 3}px;top:${18 - rh}px;width:2px;height:${rh}px;background:${snow ? "#6d7f8c" : "#2e5d33"};border-top:2px solid ${snow ? "#8fa3b3" : "#7a5c38"}`); }
    const water = snow ? "repeating-linear-gradient(to bottom,#7d9cbd 0 3px,#6d8cae 3px 5px,#5f7fa3 5px 9px)" : "repeating-linear-gradient(to bottom,#54799f 0 3px,#45688f 3px 5px,#3d5a80 5px 9px)";
    return div(`left:${x0}px;bottom:0;width:${w}px;height:20px;background:${water}`, div(`left:0;top:0;width:${w}px;height:2px;background:${snow ? "#e8f2fa" : "#a8c8ec"}`) + dots(4, w, 20, 3, 12, 2, [snow ? "#eef6fd" : "#a8c8ec"]))
      + div(`left:${x0 + w - 6}px;bottom:10px;width:14px;height:18px`, reeds);
  };
  let h = "";
  const st = b.stage;
  if (st === "riverSunk" || st === "riverHaul" || st === "bank" || st === "trestle") {
    const rw = Math.round(W * (st === "bank" || st === "trestle" ? 0.18 : 0.42));
    h += river(0, rw) + grass(rw, W - rw, 12, 3);
    if (st === "riverSunk") h += sw(S.wheelWet, wf, cx, H - 6) + div(`left:${cx - 26}px;top:${H - 22}px;width:16px;height:2px;background:#a8c8ec;opacity:.9`) + div(`left:${cx + 12}px;top:${H - 20}px;width:12px;height:2px;background:#a8c8ec;opacity:.9`);
    else if (st === "riverHaul") {
      h += sw(S.wheelWet, wf, cx, H - 14, "transform:rotate(-10deg)");
      if (b.ropeX != null && b.ropeY != null) {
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
    h += b.rodsOn ? frameHtml(rd, 0, Math.round(cx + 14), H - 6 - rd.h, { style: "transform:rotate(-18deg)" }) : frameHtml(rd, 0, Math.round(cx + 24), H - 4 - rd.h, { style: "transform:rotate(24deg)" });
  } else if (st === "street") {
    h += div(`left:0;bottom:0;width:${W}px;height:12px;background:repeating-linear-gradient(to right,rgba(0,0,0,.18) 0 2px,transparent 2px 14px),${snow ? "#d3dbe2" : "#8a7a5f"}`);
    h += div(`left:0;bottom:12px;width:${W}px;height:2px;background:${snow ? "#a7b4c0" : "#6e5f49"}`);
  } else if (st === "hill") {
    const hg = hillGeom(W), y1 = Math.round(0.42 * H), y2 = Math.round(0.94 * H);
    const pts = `0 ${Math.round(0.38 * H)}px, ${hg.start}px ${y1}px, ${hg.end}px ${y2}px, ${W}px ${Math.round(0.96 * H)}px, ${W}px ${H}px, 0 ${H}px`;
    const band = `0 ${Math.round(0.38 * H)}px, ${hg.start}px ${y1}px, ${hg.end}px ${y2}px, ${W}px ${Math.round(0.96 * H)}px, ${W}px ${Math.round(0.96 * H) + 6}px, ${hg.end}px ${y2 + 6}px, ${hg.start}px ${y1 + 6}px, 0 ${Math.round(0.38 * H) + 6}px`;
    const fogOp = fog ? "opacity:.55;" : "";
    h += div(`left:0;top:0;width:${W}px;height:${H}px;background:${snow ? "linear-gradient(#f2f7fc,#b7cbdf)" : "linear-gradient(#34603a,#1f3d26)"};clip-path:polygon(${pts});${fogOp}`);
    h += div(`left:0;top:0;width:${W}px;height:${H}px;background:${snow ? "#ffffff" : "#5d8f52"};clip-path:polygon(${band});${fogOp}`);
    h += div(`left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(to bottom,transparent 52%,rgba(0,0,0,.30));clip-path:polygon(${pts})`);
    if (snow) {
      const ya = slopeYCore(W, H, hg.start), yb = slopeYCore(W, H, hg.end), len = Math.hypot(hg.end - hg.start, yb - ya);
      h += div(`left:${hg.start}px;top:${Math.round(ya - 5)}px;width:${Math.round(len)}px;height:10px;background:#4a3828;opacity:.9;transform:rotate(${((Math.atan2(yb - ya, hg.end - hg.start) * 180) / Math.PI).toFixed(1)}deg);transform-origin:0 50%`);
    }
    for (const [fr, wd, ht, dy, col, col2] of [
      [0.42, 13, 8, 15, snow ? "#7d8fa0" : "#1e4023", snow ? "#93a7b8" : "#2e6638"], [0.68, 13, 8, 15, snow ? "#7d8fa0" : "#1e4023", snow ? "#93a7b8" : "#2e6638"],
      [0.86, 13, 8, 15, snow ? "#7d8fa0" : "#1e4023", snow ? "#93a7b8" : "#2e6638"], [0.3, 6, 4, 24, snow ? "#9fb2c4" : "#6e6a63", ""], [0.55, 6, 4, 24, snow ? "#9fb2c4" : "#6e6a63", ""]]) {
      const bx = Math.round(hg.start + (hg.end - hg.start) * fr), by = Math.round(slopeYCore(W, H, bx) + dy);
      h += div(`left:${bx}px;top:${by}px;width:${wd}px;height:${ht}px;background:${col}`) + (col2 ? div(`left:${bx + 3}px;top:${by - 3}px;width:7px;height:4px;background:${col2}`) : "");
    }
    const nt = S.net;
    h += frameHtml(nt, 0, Math.round(hg.nets - nt.w / 2), Math.round(slopeYCore(W, H, hg.nets) + 5 - nt.h), { style: fog ? "opacity:.55" : "" });
    const landed = Math.min(2, b.landed || 0);
    for (const bcx of landed === 2 ? [hg.burnt[1], hg.burnt[0]] : landed === 1 ? [hg.burnt[0]] : [])
      h += sw(S.wheelBurnt, 0, bcx, slopeYCore(W, H, bcx) + 3, (landed === 2 && bcx === hg.burnt[0] ? "transform:rotate(-8deg);" : "transform:rotate(6deg);") + (fog ? "opacity:.55;" : ""));
    const surf = slopeYCore(W, H, hg.start);
    if (b.top === "bare") h += sw(S.wheelBare, wf, hg.start, surf + 2);
    else if (b.top === "packed") h += frameHtml(S.wheelLit, 2, Math.round(hg.start - S.wheelLit.w / 2), Math.round(surf + 2 - (S.wheelLit.h - LIT_BELOW)));
  }
  box.el.innerHTML = h;
}
const bayOf = (cardW) => (cardW >= 340 ? 110 : cardW >= 260 ? 84 : 56);
const heroData = (X) => ({
  stage: stageFor(X.p, X.D.st), off: offFor(stageFor(X.p, X.D.st), X.D.st), wf: 0,
  landed: X.p.landed, top: X.p.top, rodsOn: false, ropeX: null, ropeY: null,
  snow: X.p.snow, fog: X.ctx.family === "fog",
});
function heroCard(run, D) {
  const pass = DECOR.forPass(run.owner), all = [...pass, ...DECOR.forDecor(run.owner)];
  const kept = D.el && all.find((c) => c.el === D.el);
  if (kept) return kept;
  const own = ownCard(run);
  const c = pickCard(pass, 330, { room: BOX_H + 10, tall: BOX_H, own })
    || pickCard(pass, 240, { room: BOX_H + 10, tall: BOX_H, own })
    || pickCard(all, 200, { room: BOX_H + 4, tall: BOX_H, own });
  if (c) D.el = c.el;
  return c;
}
function layHero(X) {
  const { run, D, W } = X;
  const live = propLive(W.hero), want = heroData(X);
  if (live) {
    const changed = {};
    for (const k of Object.keys(want)) if (live.data[k] !== want[k]) changed[k] = want[k];
    if (Object.keys(changed).length) propSet(run, live, changed, false);
    return;
  }
  const card = heroCard(run, D);
  if (!card) return;
  const bw = Math.min(Math.max(120, card.width - bayOf(card.width) - 6), card.width - 12);
  W.hero = run.decorate({
    id: "wheel", zone: "centre-top", at: (bayOf(card.width) + bw / 2) / card.width, w: bw, h: BOX_H, inset: 8, sink: 2,
    pick: onCardEl(card.el), draw: heroHtml, grow: fadeIn, leave: fadeOut, data: want,
  });
}
const heroOf = (W) => propLive(W.hero);
const heroBox = (W) => { const d = heroOf(W); return d && firstBox(d); };
// The stage wheel's real box on its card, for placing figures beside it.
const wheelRectOf = (box, data) => ({ x: box.x + wheelCxRel(data, box.w) - 19, y: box.y, w: 38, h: 38 });
const setHero = (Y, fields) => { const d = heroOf(Y.W); if (d) propSet(Y.run, d, fields, false); };
const nudgeWheel = (Y, dx) => { const d = heroOf(Y.W); if (d) propSet(Y.run, d, { off: (d.data.off || 0) + dx, wf: ((d.data.wf || 0) + 1) % 2 }, false); };

const paceOf = (X) => { const k = X.look.hurry ? LOOKS.HURRY : 1; return { speed: 70 * k, cycle: 480 / k }; };
function member(X, C, s) {
  const { run, look, S } = X, grid = PEOPLE[s.who][0], kid = grid === "kind";
  const lk = ((s.carry && s.carry.length) || s.lantern) ? { ...look, acc: look.acc === "umbrella" ? null : look.acc } : look;
  const a = C.actor(S[s.who], s.name, {
    speed: s.speed,
    dress: (el) => LOOKS.dress(run, el, lk, {
      umbrella: kid ? [2, -18] : [4, -16], strips: { snow: S[`${grid}Snow`], shades: S[`${grid}Shades`] },
      glow: s.lantern ? 0 : 80, mouth: kid ? [4, 9] : [6, 10],
    }),
  });
  for (const k of s.carry || []) run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k);
  if (s.lantern) {
    run.wear(a.el, S.lantern, HOLD.lantern[0], HOLD.lantern[1], "lantern");
    a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(26, LANTERN_GLOW[0], LANTERN_GLOW[1], { opacity: 0.5, attrs: 'data-look="lantern-glow"' }));
  }
  if (s.laden) a.carry = CARRY;
  return { ...s, a, x: null, face: s.face || 1 };
}
const hold = (C, m, f, ms, d) => $(C.hold([[m.a, f, d != null ? d : m.a.d]], ms));
const holdAll = (C, M, f, ms) => $(C.hold(M.map((m) => [m.a, f, m.face]), ms));
const leaveAll = (Y, M) => Promise.all(M.filter((m) => m.x != null).map((m, i) => Y.C.wait(i * 300).then((ok) => ok && Y.C.exit(m.a, m.a.x < Y.box.x + Y.box.w / 2 ? -1 : 1))));
// Where m may walk: on the leg and wholly on its card, clear of the stage wheel and everyone present; no clear step, no step.
function clampTarget(Y, m, toX) {
  const L = Y.L, lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  const bound = (x) => (L.c ? Math.max(Math.max(L.c.l + 13, lo - 14), Math.min(Math.min(L.c.r - 13, hi + 14), x)) : onLeg(L, x));
  let x = bound(toX);
  for (const [a, b2] of Y.avoid || []) if (x > a && x < b2) x = m.a.x < (a + b2) / 2 ? a : b2;
  for (const o of Y.M || []) if (o !== m && o.x != null && o.a.x > -900 && Math.abs(x - o.a.x) < 32) x = o.a.x + (m.a.x <= o.a.x ? -32 : 32);
  x = bound(x);
  if ((Y.M || []).some((o) => o !== m && o.x != null && o.a.x > -900 && Math.abs(x - o.a.x) < 32)) x = m.a.x;
  return x;
}
// A real walk to a clear place; throws STOP on a halt so nothing after it runs.
async function walkSafe(Y, m, toX) {
  const x = clampTarget(Y, m, toX);
  if (Math.abs(x - m.a.x) < 3) { Y.C.pose(m.a, STAND, m.a.d); m.x = m.a.x; return true; }
  await $(Y.C.walk(m.a, Y.L, x));
  m.x = m.a.x = x;
  return true;
}
async function slipOnce(Y, m) {
  if (!m || !Y.look.slip || Y.slipped) return true;
  Y.slipped = true;
  const to = clampTarget(Y, m, m.a.x + m.a.d * 26);
  Y.C.pose(m.a, SLIPF, m.a.d);
  await $(Y.C.move(m.a.el, [Y.C.at(m.a, m.a.x, m.a.y), Y.C.at(m.a, to, m.a.y)], 300));
  Y.C.place(m.a, to, m.a.y, m.a.d);
  m.x = to;
  Y.C.pose(m.a, STAND, m.face);
  return true;
}
async function paceAway(Y, m, px) {
  const side = m.a.x < Y.wheelRect.x + Y.wheelRect.w / 2 ? -1 : 1;
  await walkSafe(Y, m, m.a.x + side * px);
  await slipOnce(Y, m);
}
// The river rope: from the wheel to the far hauler's hands (both hold the same rope).
function ropeTo(Y, mFar) {
  const d = heroOf(Y.W);
  if (!d || !mFar) return;
  propSet(Y.run, d, { ropeX: Math.round(mFar.a.x + (mFar.face || mFar.a.d) * 16 - Y.box.x), ropeY: Math.round(Y.L.y - 22 - Y.box.y) }, false);
}
// Sky answers: nod, or a hand out (palm/warm) from skyLook; rain goes through LOOKS.
async function skyBeat(Y, list, ms = 1200) {
  if (!list.length) return true;
  if (Y.p.look === "nod") { list.forEach((m) => nod(Y.run, m.a)); return $(Y.C.wait(600)); }
  const pose = (m) => [m.a, REACH, Y.p.look === "warm" ? m.face : m.a.d];
  return $(Y.C.hold(list.map(pose), ms));
}
// A scene on the stage card: specs get places from the decoration's box and whole card (propLeg), clear of wheel and each other; no room, left out. No leg: the bottom-edge version plays.
async function atHero(X, specs, act, strollArg) {
  const st = propLeg(X.run, heroOf(X.W), BOX_H);
  const planned = [];
  let L = null, box = null, wheelRect = null;
  if (st && st.box) {
    L = st.leg; box = st.box;
    wheelRect = wheelRectOf(box, heroOf(X.W).data);
    const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1), taken = [];
    for (const s of specs) {
      if (!s) continue;
      let spot = null;
      if (s.at) {
        const got = s.at(L, box, wheelRect);
        if (got && got.x >= lo + 10 && got.x <= hi - 10 && !taken.some((t) => Math.abs(t - got.x) < 30)) spot = { x: got.x, face: got.face || 1, side: 0 };
      } else spot = spotFor(wheelRect, L, s.pref || 1, s.dist || 30, taken);
      if (!spot) continue;
      taken.push(spot.x);
      planned.push({ s, spot });
    }
  }
  if (!L || !planned.length) {
    if (typeof strollArg === "function") return strollArg(X);
    return strollCast(X, strollArg || specs);
  }
  const Y = { ...X, L, box, wheelRect, avoid: [[wheelRect.x - 20, wheelRect.x + wheelRect.w + 20]], M: [] };
  return castPass(X.run, { side: X.side, legs: [L], stand: STAND, ...paceOf(X) }, async (C) => {
    Y.C = C;
    const M = planned.map(({ s, spot }) => ({ ...member(Y, C, { ...s, face: spot.face }), spot }));
    Y.M = M;
    const go = async (m, i) => {
      if (!(await C.wait(m.lag != null ? m.lag : i * 800))) return false;
      if (!(await C.drop(m.a, L, m.spot.x, m.spot.face))) return false;
      m.x = m.a.x;
      C.pose(m.a, STAND, m.face);
      return true;
    };
    if (!(await Promise.all(M.map(go))).every(Boolean)) return;
    if ((await act(Y, M)) === false) return;
    await leaveAll(Y, M);
  });
}
// Bottom-edge version: one speed for the group, starts spaced by picture width, so nobody overtakes or overlaps at any width.
function strollCast(X, list) {
  const items = list.filter(Boolean).slice(0, 4);
  const ms = items[0] && items[0].ms ? items[0].ms : 11000;
  const eff = [];
  let t = 0, prevW = 0;
  items.forEach((s, i) => {
    const wNext = s.sp ? X.S[s.sp].w : PEOPLE[s.who] && PEOPLE[s.who][0] === "kind" ? 22 : 26;
    if (i) t += Math.round((((prevW + wNext) / 2 + 12) * ms) / Math.max(200, innerWidth));
    t = Math.max(t, s.lag || 0);
    eff.push(t);
    prevW = wNext;
  });
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const Y = { ...X, C };
    const go = async (s, i) => {
      if (!(await C.wait(eff[i]))) return;
      let a;
      if (s.sp) a = C.actor(X.S[s.sp], s.name, { n: X.S[s.sp].n, cycle: 420 });
      else a = member(Y, C, s).a;
      await C.stroll(a, X.side, ms);
    };
    await Promise.all(items.map(go));
  });
}

// ---- Holy Saturday at the river (haul-out; hours the show's own)
const haulAct = (toBank) => async (Y, M) => {
  const st = Y.D.st;
  if (toBank && st.out) { // already out today: a quiet beat by the wheel on the bank
    await holdAll(Y.C, M, REACH, 1300);
    M.forEach((m) => nod(Y.run, m.a));
    return $(Y.C.wait(700));
  }
  if (!toBank && st.hauled && !st.out) { // already hauled up: look it over where it lies
    await holdAll(Y.C, M, REACH, 1500);
    M.forEach((m) => nod(Y.run, m.a));
    return holdAll(Y.C, M, STAND, 900);
  }
  diaryMark(Y.D, "hauled");
  const far = M[M.length - 1];
  ropeTo(Y, far);
  await holdAll(Y.C, M, REACH, 1000);
  const wc = Y.wheelRect.x + Y.wheelRect.w / 2;
  for (let i = 0; i < (toBank ? 3 : 2); i++) {
    const ordered = [...M].sort((a, b2) => Math.abs(b2.a.x - wc) - Math.abs(a.a.x - wc));
    for (const m of ordered) await walkSafe(Y, m, m.a.x + (m.a.x > wc ? 14 : -14));
    nudgeWheel(Y, 10);
    ropeTo(Y, far);
  }
  if (!toBank) await slipOnce(Y, M[1] || M[0]);
  if (toBank) {
    diaryMark(Y.D, "out");
    setHero(Y, { stage: "bank", off: 16, wf: 1, ropeX: null, ropeY: null });
  } else setHero(Y, { ropeX: null, ropeY: null });
  return holdAll(Y.C, M, STAND, 2200);
};
// Bottom edge: haulers first, facing back to the wheel they pull (rope strips reach back to it), wet wheel turning behind.
async function haulStroll(X, toBank) {
  const { run, S } = X, dir = X.side;
  return castPass(run, { side: dir, legs: null }, async (C) => {
    const Y = { ...X, C }, B = innerHeight - 2, vw = innerWidth;
    const h1 = member(Y, C, { who: "helpA", name: "hauler", carry: ["rope"], face: -dir });
    const h2 = member(Y, C, { who: "helpB", name: "hauler", carry: ["rope"], face: -dir });
    const w = C.actor(S.wheelWet, "wheel", { n: 2, cycle: 380 });
    diaryMark(X.D, "hauled");
    const x1s = dir > 0 ? -70 : vw + 70, span = vw + 140;
    C.place(h1.a, x1s, B, -dir); C.place(h2.a, x1s - dir * 44, B, -dir); C.place(w, x1s - dir * 92, B, dir);
    C.pose(h1.a, -1, -dir); C.pose(h2.a, -1, -dir); C.cycle(w, 0, 2, 380, dir);
    const dur = Math.round(Math.max(6000, (vw + 170) / 0.105));
    const move = (m, from, to) => $(C.move(m.a.el, [C.at(m.a, from, B), C.at(m.a, to, B)], dur));
    await Promise.all([
      move(h1, x1s, x1s + dir * span),
      C.wait(500).then((ok) => ok && move(h2, x1s - dir * 44, x1s - dir * 44 + dir * span)),
      C.wait(1050).then((ok) => ok && move(w, x1s - dir * 92, x1s - dir * 92 + dir * span)),
    ]);
    if (toBank) diaryMark(X.D, "out");
  });
}
const FLANK = [
  { who: "helpA", name: "helper", pref: 1, dist: 30 }, { who: "helpB", name: "helper", pref: -1, dist: 30, lag: 700 },
];
const HAULERS = [
  { who: "helpA", name: "hauler", carry: ["rope"], pref: 1, dist: 30 },
  { who: "helpB", name: "hauler", carry: ["rope"], pref: 1, dist: 66, lag: 700 },
];
const SCENES = {
  watchSunk: (X) => atHero(X, [{ who: "watch", name: "watchman", lantern: true, pref: 1, dist: 30 }], async (Y, [m]) => {
    if (!m) return true;
    await hold(Y.C, m, STAND, 2400, m.face);
    nod(Y.run, m.a);
    await hold(Y.C, m, REACH, 2200, m.face);
    await paceAway(Y, m, 30);
    return hold(Y.C, m, STAND, 1900, m.face);
  }, [{ who: "watch", name: "watchman", lantern: true }]),
  haul: (X) => atHero(X, HAULERS, haulAct(false), (X) => haulStroll(X, false)),
  haulOut: (X) => atHero(X, HAULERS, haulAct(true), (X) => haulStroll(X, true)),
  bank: (X) => atHero(X, FLANK, async (Y, M) => {
    diaryMark(Y.D, "out");
    await holdAll(Y.C, M, REACH, 2000);
    const wc = Y.wheelRect.x + Y.wheelRect.w / 2;
    const right = M.find((m) => m.a.x > wc) || M[0];
    if (right) {
      nudgeWheel(Y, 12); await walkSafe(Y, right, right.a.x + 12);
      nudgeWheel(Y, 12); await walkSafe(Y, right, right.a.x + 12);
    }
    M.forEach((m) => nod(Y.run, m.a));
    await $(Y.C.wait(700));
    return holdAll(Y.C, M, STAND, 2100);
  }, [{ sp: "wheelWet", name: "wheel" }, { who: "helpA", name: "helper" }, { who: "helpB", name: "helper" }]),
  liftTrestle: (X) => atHero(X, FLANK, async (Y, M) => {
    if (Y.D.st.dried) { // already on the trestle: turn it a little and look it over
      await holdAll(Y.C, M, REACH, 2100);
      const d = heroOf(Y.W);
      if (d) propSet(Y.run, d, { wf: ((d.data.wf || 0) + 1) % 2 }, false);
      return holdAll(Y.C, M, STAND, 1900);
    }
    await holdAll(Y.C, M, UP, 2300);
    setHero(Y, { stage: "trestle", off: 0, wf: 0, ropeX: null, ropeY: null });
    diaryMark(Y.D, "dried");
    await holdAll(Y.C, M, UP, 1400);
    return holdAll(Y.C, M, STAND, 2000);
  }, [{ sp: "wheelWet", name: "wheel" }, { who: "helpA", name: "helper" }]),
  trestleWatch: (X) => {
    const who = X.p.cell === 0 ? "watch" : "helpB", nm = X.p.cell === 0 ? "watchman" : "checker";
    return atHero(X, [{ who, name: nm, lantern: true, pref: 1, dist: 17 }], async (Y, [m]) => {
      if (!m) return true;
      await hold(Y.C, m, REACH, 2700, m.face);
      nod(Y.run, m.a);
      await paceAway(Y, m, 26);
      return hold(Y.C, m, STAND, 2000, m.face);
    }, [{ who, name: nm, lantern: true }]);
  },
  pathRoll: (X) => atHero(X, [{ who: "helpA", name: "helper", pref: -1, dist: 30 }], async (Y, [m]) => {
    if (!m) return true;
    await hold(Y.C, m, REACH, 1900, m.face);
    nudgeWheel(Y, 14); await walkSafe(Y, m, m.a.x + 14);
    nudgeWheel(Y, 14); await walkSafe(Y, m, m.a.x + 14);
    await hold(Y.C, m, STAND, 2100, 1);
    return slipOnce(Y, m);
  }, [{ sp: "wheelBare", name: "wheel" }, { who: "helpA", name: "helper" }]),
  meadowRods: (X) => atHero(X, [
    { who: "helpA", name: "helper", carry: ["rods"], laden: true, pref: 1, dist: 26 },
    { who: "kind", name: "child", pref: 1, dist: 62, lag: 700 },
  ], async (Y, M) => {
    const [a, kid] = M;
    if (a) {
      await hold(Y.C, a, REACH, 2100, a.face);
      propDrop(a.a, "rods");
      a.a.carry = null;
      setHero(Y, { rodsOn: true });
      await hold(Y.C, a, STAND, 1900, a.face);
    }
    if (kid) { nod(Y.run, kid.a); await hold(Y.C, kid, STAND, 1900, kid.face); }
    return $(Y.C.wait(500));
  }, [{ sp: "wheelBare", name: "wheel" }, { who: "helpA", name: "helper", carry: ["rods"], laden: true }, { who: "kind", name: "child" }]),
};

// ---- Sunday afternoon cart ride: horse in front in the travel direction, helpers behind on the same leg.
async function cartRide(X) {
  const st = propLeg(X.run, heroOf(X.W), BOX_H);
  const cartStroll = () => strollCast(X, [
    { sp: "cart", name: "cart", ms: 12000 }, { who: "helpA", name: "helper" }, { who: "helpB", name: "helper" },
  ]);
  if (!st || !st.box) return cartStroll();
  const L = st.leg, lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1), dir = Math.sign(L.x1 - L.x0) || 1;
  const cartW = X.S.cart.w;
  if (hi - lo < cartW + 70) return cartStroll();
  const Y = { ...X, L, box: st.box, M: [] }, pace = paceOf(X);
  return castPass(X.run, { side: X.side, legs: [L], speed: pace.speed, cycle: pace.cycle }, async (C) => {
    Y.C = C;
    const cart = C.actor(X.S.cart, "cart", {
      n: 2, cycle: 560, speed: 46,
      dress: (el) => LOOKS.dress(X.run, el, X.look, { strips: { snow: X.S.cartSnow }, glow: 0, sweat: false }),
    });
    const feet = L.y;
    const x0 = dir > 0 ? lo + cartW / 2 : hi - cartW / 2, x1 = dir > 0 ? hi - cartW / 2 : lo + cartW / 2;
    const helpers = [{ who: "helpA", name: "helper", back: 92, speed: 46 }, { who: "helpB", name: "helper", back: 132, speed: 46 }].map((s) => ({ ...member(Y, C, { ...s, face: dir }), ...s }));
    Y.M = helpers;
    const walkHelper = async (m) => {
      for (;;) {
        const pos = actorAt(cart.el);
        if (!pos) return false;
        const sx = pos.x - dir * m.back;
        if (sx >= lo + 14 && sx <= hi - 14) break;
        if (!(await C.wait(300))) return false;
      }
      const pos = actorAt(cart.el);
      if (!pos) return false;
      C.place(m.a, pos.x - dir * m.back, feet, dir);
      m.x = m.a.x;
      if (!(await C.walk(m.a, L, x1 - dir * m.back))) return false;
      m.x = m.a.x;
      C.pose(m.a, STAND, dir);
      return true;
    };
    C.place(cart, x0, feet, dir);
    if (!(await C.move(cart.el, [{ ...C.at(cart, x0, feet), opacity: 0 }, { ...C.at(cart, x0, feet), opacity: 1 }], 400))) return;
    const hs = helpers.map(walkHelper);
    if (!(await C.walk(cart, L, x1))) return;
    C.pose(cart, 0, dir);
    if (!(await C.move(cart.el, [{ ...C.at(cart, x1, feet), opacity: 1 }, { ...C.at(cart, x1, feet), opacity: 0 }], 800))) return;
    if (!(await Promise.all(hs)).every(Boolean)) return;
    if (!(await C.wait(1300))) return;
    await leaveAll(Y, helpers);
  });
}
SCENES.cartRide = cartRide;

// Smoke while the glow rises: behind the wheel, leaning with windOf; a halt ends the wait at once.
async function rampGlow(Y, C, w, glowEl, o) {
  const rampP = C.move(glowEl, [{ opacity: 0 }, { opacity: 0.7 }], o.ms);
  const t0 = performance.now();
  for (;;) {
    const at = actorAt(w.el);
    if (at && !C.halted && !Y.run.dead) puff(Y.run, at.x + o.x, at.y + o.y, { n: o.n, spread: 9, colour: "#cfc9c0", dy: -11, dx: o.dx, fixed: o.fixed });
    if (performance.now() - t0 >= o.ms) break;
    await $(C.wait(620));
  }
  await $(rampP);
}
function smokeTick(Y, C, w, o) {
  let rolling = true;
  const tick = (async () => {
    while (rolling && !C.halted && !Y.run.dead) {
      const at = actorAt(w.el);
      if (at) puff(Y.run, at.x + o.x, at.y + o.y, { n: 1, spread: 7, colour: "#cfc9c0", dy: -10, dx: o.dx, fixed: o.fixed });
      if (!(await C.wait(690))) break;
    }
  })();
  return { tick, stop: () => { rolling = false; } };
}

// ---- the heart: pack the bare wheel at the hilltop (seen once, bundle leaves the hands), pat it, packers step well back uphill clear of flames, then flames+glow grow over the standing wheel and it rolls whole to the nets.
const packAct = async (Y, M) => {
  const { C, run } = Y, p = Y.p;
  await $(C.hold(M.map((m) => [m.a, REACH, 1]), 1600));
  const strawMan = M.find((m) => (m.carry || []).includes("straw")) || M[M.length - 1];
  if (strawMan) { propDrop(strawMan.a, "straw"); strawMan.a.carry = null; }
  setHero(Y, { top: "packed" });
  await $(C.hold(M.map((m) => [m.a, REACH, 1]), 1200));
  const ordered = [...M].sort((a, b2) => a.a.x - b2.a.x);
  for (const m of ordered) {
    await walkSafe(Y, m, m.a.x - 44);
    C.pose(m.a, STAND, 1);
  }
  const hg = hillGeom(Y.box.w), topCx = Y.box.x + hg.start;
  const w = C.actor(Y.S.wheelLit, "burnWheel", { n: 8, cycle: 420 });
  w.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(p.glow, (LIT_C[0] + 1) * 2, (LIT_C[1] + 1) * 2, { opacity: 0, attrs: 'data-look="wheel-glow"' }));
  const glowEl = w.el.querySelector('[data-look="wheel-glow"]');
  C.place(w, topCx, slopeY(Y.box, topCx) + LIT_BELOW, 1);
  C.pose(w, 2, 1);
  setHero(Y, { top: "none" });
  // light it: flames and glow grow over the standing wheel (rain smoulders longer); smoke leans with windOf.
  C.pose(w, 4, 1);
  const rainy = Y.ctx.family === "rain" || Y.ctx.family === "storm";
  const leanPx = EMBER_LEAN[windOf(Y.ctx)];
  await rampGlow(Y, C, w, glowEl, { ms: rainy ? 3400 : 2400, x: -20 - leanPx, y: -34, dx: -leanPx, n: rainy ? 3 : 2 });
  // roll: the cross turns exactly with travel (45 degrees per eighth-turn of travel, flame changes at most ~4/s).
  const endCx = Y.box.x + hg.end, endFeet = slopeY(Y.box, endCx) + LIT_BELOW;
  const midCx = (topCx + endCx) / 2, midFeet = slopeY(Y.box, midCx) + LIT_BELOW;
  const startFeet = slopeY(Y.box, topCx) + LIT_BELOW;
  const dist = Math.hypot(endCx - topCx, endFeet - startFeet);
  const steps = Math.max(6, Math.round(dist / ((Math.PI * 34) / 8)));
  const dur = Math.max(4200, Math.min(6800, steps * 300));
  const frameMs = Math.max(250, Math.round(dur / steps));
  C.cycle(w, 4, 4, frameMs, 1);
  const smk = smokeTick(Y, C, w, { x: -20 - leanPx, y: -30, dx: -leanPx });
  await $(C.move(w.el, [C.at(w, topCx, startFeet), C.at(w, midCx, midFeet), C.at(w, endCx, endFeet)], dur, "cubic-bezier(.4,0,.6,1)"));
  smk.stop();
  await smk.tick;
  C.pose(w, 4 + (steps % 4), 1);
  await $(C.wait(800));
  diaryMark(Y.D, "rolled", (Y.D.st.rolled || 0) + 1);
  setHero(Y, { landed: Math.min(2, Y.D.st.rolled) });
  await $(C.move(w.el, [{ ...C.at(w, endCx, endFeet), opacity: 1 }, { ...C.at(w, endCx, endFeet), opacity: 0 }], 1000));
  M.forEach((m) => nod(run, m.a));
  return skyBeat(Y, M, 1700);
};
async function packRun(X) {
  const st = propLeg(X.run, heroOf(X.W), BOX_H);
  if (!st || !st.box || st.box.w - startInsetOf(st.box.w) - END_INSET < 80) return packRunStroll(X);
  return atHero(X, [
    { who: "helpB", name: "packer", face: 1, at: (L, box) => ({ x: box.x - 56, face: 1 }) },
    { who: "helpA", name: "packer", carry: ["straw"], laden: true, face: 1, lag: 500, at: (L, box) => ({ x: box.x - 24, face: 1 }) },
  ], packAct, packRunStroll);
}
SCENES.packRun = packRun;
// Bottom edge: packers bring the bare wheel in, pack it, step well back and stay; the burning wheel rolls away alone and off the screen.
async function packRunStroll(X) {
  const { run, p, S } = X, dir = X.side;
  return castPass(run, { side: dir, legs: null }, async (C) => {
    const Y = { ...X, C }, B = innerHeight - 2, vw = innerWidth;
    const w = C.actor(S.wheelLit, "burnWheel", { n: 8, cycle: 420 });
    w.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(p.glow, (LIT_C[0] + 1) * 2, (LIT_C[1] + 1) * 2, { opacity: 0, attrs: 'data-look="wheel-glow"' }));
    const glowEl = w.el.querySelector('[data-look="wheel-glow"]');
    const pk1 = member(Y, C, { who: "helpA", name: "packer", carry: ["straw"], laden: true, face: dir });
    const pk2 = member(Y, C, { who: "helpB", name: "packer", face: dir });
    const stageX = dir > 0 ? Math.round(vw * 0.58) : Math.round(vw * 0.42);
    const wS = dir > 0 ? -56 : vw + 56;
    const p1In = stageX - dir * 56, p2In = stageX - dir * 104;
    C.place(w, wS, B, dir);
    C.place(pk1.a, wS - dir * 56, B, dir);
    C.place(pk2.a, wS - dir * 104, B, dir);
    setHero(Y, { top: "none" });
    C.cycle(w, 0, 2, 400, dir);
    C.pose(pk1.a, -1, dir); C.pose(pk2.a, -1, dir);
    const durIn = Math.round(Math.max(2000, Math.min(5200, Math.abs(stageX - wS) / 0.095)));
    const moveIn = (a, from, to) => $(C.move(a.el, [C.at(a, from, B), C.at(a, to, B)], durIn));
    await Promise.all([
      moveIn(w, wS, stageX),
      C.wait(450).then((ok) => ok && moveIn(pk1.a, wS - dir * 56, p1In)),
      C.wait(900).then((ok) => ok && moveIn(pk2.a, wS - dir * 104, p2In)),
    ]);
    C.place(w, stageX, B, dir); C.place(pk1.a, p1In, B, dir); C.place(pk2.a, p2In, B, dir);
    pk1.x = p1In; pk2.x = p2In;
    C.pose(w, 0, dir);
    await $(C.hold([[pk1.a, REACH, dir], [pk2.a, REACH, dir]], 1500));
    propDrop(pk1.a, "straw");
    pk1.a.carry = null;
    C.pose(w, 2, dir);
    await $(C.hold([[pk1.a, REACH, dir], [pk2.a, REACH, dir]], 1200));
    for (const [m, to] of [[pk2, p2In - dir * 46], [pk1, p1In - dir * 46]]) {
      C.pose(m.a, -1, -dir);
      await $(C.move(m.a.el, [C.at(m.a, m.a.x, B), C.at(m.a, to, B)], 750));
      C.place(m.a, to, B, -dir);
      C.pose(m.a, STAND, -dir);
      m.x = to;
    }
    C.pose(w, 4, dir);
    const leanPx = EMBER_LEAN[windOf(X.ctx)] * dir;
    const rainy = X.ctx.family === "rain" || X.ctx.family === "storm";
    await rampGlow(Y, C, w, glowEl, { ms: rainy ? 3400 : 2400, x: -dir * 24, y: -32, dx: -leanPx, n: rainy ? 3 : 2, fixed: true });
    const toX = dir > 0 ? vw + 70 : -70;
    const dist = Math.abs(toX - stageX);
    const steps = Math.max(6, Math.round(dist / ((Math.PI * 34) / 8)));
    const dur = Math.max(4200, steps * 270);
    const frameMs = Math.max(250, Math.round(dur / steps));
    C.cycle(w, 4, 4, frameMs, dir);
    const smk = smokeTick(Y, C, w, { x: -dir * 24, y: -30, dx: -leanPx, fixed: true });
    await $(C.move(w.el, [C.at(w, stageX, B), C.at(w, toX, B)], dur, "cubic-bezier(.4,0,.6,1)"));
    smk.stop();
    await smk.tick;
    C.pose(w, 4 + (steps % 4), dir);
    diaryMark(X.D, "rolled", (X.D.st.rolled || 0) + 1);
    const hero = heroOf(X.W);
    if (hero) propSet(run, hero, { landed: Math.min(2, X.D.st.rolled), top: "none" }, false);
    await $(C.wait(700));
    const back = dir > 0 ? -50 : vw + 50;
    await Promise.all([pk1, pk2].map((m) => {
      C.pose(m.a, -1, dir);
      return $(C.move(m.a.el, [C.at(m.a, m.x, B), C.at(m.a, back, B)], 1500));
    }));
  });
}

async function play(run, ctx) {
  const W = run.or || (run.or = { side: -1 });
  W.side = -W.side;
  if (!(await run.settle(1300))) return;
  const D = diaryOf(run, "orDate", { el: null }), p = plan(ctx, D.st);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) };
  layHero(X);
  await SCENES[p.scene](X);
  await run.sleep(200);
}

defineSeason({
  id: "osterraederlauf-de",
  name: "Osterräderlauf",
  aka: ["Osterrad"],
  since: "0.3.3",
  cultures: ["germany"],
  date: DATE.westernEaster(0),
  region: ["North Rhine-Westphalia"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the cart", select: '[data-sf-actor="cart"]' },
    decor: { name: "the wheel stage", id: "wheel", min: 1 },
  },
  internals: {
    ART, OR_PAL, sprites, ADULT, KIND, PEOPLE, people, WHEEL_WET, WHEEL_BARE, WHEEL_LIT, WHEEL_BURNT,
    CART, NET, TRESTLE, ROPE, STRAW, RODS, LANTERN, SLIPF, STAND, REACH, UP, CARRY, plan, stageFor, spotFor, glowOf, slopeY, hillGeom, GLOW_MAX, LIT_C,
  },
});
