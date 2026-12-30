// Skyfolk 0.3.4, show file "schieweschlawe-fr": built from src/seasons/schieweschlawe-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "schieweschlawe-fr";
export const helpers = ["church","diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, breath, breather, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, fadeFrame, fadeIn, fadeOut, follow, fr, frameEl, frameHtml, grid, imgHtml, keepClear, kit, lazyArt, line, mirror, onActor, onCardEl, out, ownCard, pen, pickCard, plainCross, propLive, puff, px, rise, roofSnow, shown, snowTop, steadyGlowHtml, sweat, tint, upperCards, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// schieweschlawe-fr: Le Schieweschlawe (Alsace, the first Sunday of Lent: in a clearing above the village a bonfire burns, small beech discs are heated in its embers, whirled on thin rods and struck off a sloping plank so that they glide glowing over the valley; before dawn an old man threads the discs beside the unlit stack)
//
// One clearing on one wide card: the fire at one end, the plank towards the
// wider side of the screen, the village on a lower card. Without a card wide
// enough the same clearing stands at the bottom of the screen. Only one disc
// is ever in the air; nothing flashes, the light changes slowly.

// ---- art
const SW_PAL = {
  ...PAL, E: "#f28a2a", F: "#ffd36a", R: "#d4492a", p: "#d9b17a", q: "#9a6b3c", m: "#3f6b45", M: "#6b4a2e", z: "#3b4a66",
  x: "#8a8f96", G: "#5d4330", f: "#6f86ad", j: "#c9ced6", U: "#8d7f76", V: "#8e3f33", h: "#2e2a2a", c: "#7a2f4a", t: "#b9894f", i: "#c7c2bb",
};

// A person facing right, 12 x 17. H cap or scarf or hood, I hair, K beard,
// J coat, A sleeve, Q patch, C neck cloth, G glove, L legs, B boots.
const HEADS = {
  cap: ["...HHHHH....", "..HHHHHHH...", "..HHHHHHHHH.", "..IIssss....", "..IIsssks...", "...Issss....", "...CCCCC...."],
  beard: ["...HHHHH....", "..HHHHHHH...", "..HHHHHHHHH.", "..IIssss....", "..IIsssks...", "...IKKKKK...", "...CCKKKC..."],
  scarf: ["....HHHH....", "..HHHHHHH...", "..HHHHHHHH..", "..HHHIssss..", "..HHHssskss.", "..HH.ssss...", "...CCCCC...."],
  bobble: [".....HH.....", "...HHHHH....", "..HHHHHHH...", "..wwwwwww...", "..IIsssks...", "..IIssss....", "...CCCCC...."],
  hood: ["....HHHHH...", "..HHHHHHHH..", "..HHHHHHHHH.", "..HHHssssH..", "..HHHsssksH.", "..HHHssssH..", "...HHHHHH..."],
};
const BODY = ["..JJJCCC....", "..JJJJJJJ...", "..JQQJJJJ...", "..JQQJJJJ...", "..JJJJJJJ...", "..JJJJJJJ..."];
const LEGS = {
  stand: ["...LL.LL....", "...LL.LL....", "...LL.LL....", "..BBB.BBB..."],
  a: ["...LL.LL....", "..LL...LL...", "..LL...LL...", ".BBB...BBB.."],
  b: ["....LLL.....", "....LL......", "....LL......", "...BBB......"],
  c: ["...LL.LL....", "...LL..LL...", "..LL....LL..", "..BB....BBB."],
  d: ["....LLL.....", ".....LL.....", ".....LL.....", "....BBB....."],
};
// arms, as pixels [x, y, ch]; the front hand of a thrower holds the rod
const limb = (pts, hand) => [...pts.map(([x, y]) => [x, y, "A"]), ...hand.flatMap(([x, y]) => [[x, y, "G"], [x + 1, y, "G"], [x, y + 1, "G"], [x + 1, y + 1, "G"]])];
const BACKARM = [[3, 8, "A"], [3, 9, "A"], [2, 10, "A"], [2, 11, "A"], [2, 12, "G"], [3, 12, "G"]];
const BACKLOW = [[3, 8, "A"], [3, 9, "A"], [2, 10, "A"], [2, 11, "A"], [2, 12, "A"], [1, 13, "A"], [1, 14, "G"], [2, 14, "G"]];
const ARMS = {
  down: [[5, 8, "A"], [5, 9, "A"], [5, 10, "A"], [6, 11, "A"], [6, 12, "G"], [7, 12, "G"]],
  hold: limb([[5, 8], [6, 8], [6, 9], [7, 9], [7, 10], [8, 10]], [[9, 10]]),
  low: limb([[5, 8], [6, 9], [7, 10], [8, 11]], [[9, 11]]),
  none: [],
  face: limb([[5, 8], [6, 8], [7, 8], [8, 8]], [[9, 7]]),
  high: limb([[5, 8], [6, 7], [7, 6], [8, 6]], [[9, 4]]),
  out: limb([[5, 8], [6, 8], [7, 8], [8, 8], [9, 8]], [[10, 7]]),
  hands: [...limb([[5, 8], [6, 8], [7, 8], [8, 8]], [[9, 8]]), [8, 10, "G"], [9, 10, "G"]],
  rubA: limb([[5, 8], [5, 9], [6, 10], [7, 10]], [[8, 9]]),
  rubB: limb([[5, 8], [5, 9], [6, 10], [7, 10]], [[8, 8]]),
  clapA: [...limb([[5, 8], [6, 9], [7, 9]], [[8, 7]]), [8, 11, "G"], [9, 11, "G"]],
  clapB: limb([[5, 8], [6, 9], [7, 9]], [[8, 9]]),
  lap: [[5, 8, "A"], [5, 9, "A"], [6, 10, "A"], [7, 10, "A"], [8, 11, "G"], [9, 11, "G"], [8, 12, "G"]],
};
const FRAMES = ["a", "b", "c", "d", "stand", "low", "away", "load", "blow", "face", "high", "out", "hands", "rubA", "rubB", "clapA", "clapB", "up", "bend", "lean", "sit", "siteye", "sitnod", "sitwork"];
const F = Object.fromEntries(FRAMES.map((n, i) => [n, i]));
function figure(who, look, name) {
  const headName = look === "rain" ? "hood" : who.head;
  let head = HEADS[headName];
  const walking = name.length === 1;
  const own = { low: "low", away: "low", load: "none", blow: "down", face: "face", high: "high", out: "out", hands: "hands", rubA: "rubA", rubB: "rubB", clapA: "clapA", clapB: "clapB", bend: "low", lean: "down", sit: "lap", siteye: "face", sitnod: "lap", sitwork: "none", up: who.thrower ? "hold" : "down" };
  const arm = own[name] || (who.thrower ? "hold" : "down");
  if (name === "away") head = mirror(head);
  if (name === "up") head = fr(head, { 3: head[4], 4: head[3].replace("k", "s") });
  const g = grid(12, 17), put = (rows, y, dx = 0) => rows.forEach((r, j) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + j, ch); }));
  const sit = name.startsWith("sit"), bend = name === "bend", lean = name === "lean";
  const down = bend ? 3 : lean ? 2 : 0, fore = bend ? 1 : lean ? 1 : 0;
  if (sit) {
    put(["...LLLLLLL..", "...LLLLLLL..", "........LL..", "........BBB."], 13);
    put(BODY.slice(0, 5), 9);
    put(head, name === "sitnod" ? 3 : 2, name === "sitnod" ? 1 : 0);
    for (const [x, y, c] of ARMS[arm]) px(g, x, y + 1, c);
  } else {
    put(LEGS[walking ? name : bend ? "c" : "stand"], 13);
    put(BODY.slice(0, 6 - down - (bend ? -1 : 0)), 7 + down, fore);
    if (look === "rain") put(["..JJJJJJJ...", "..JJJJJJJ..."], 13);
    put(head, down, bend ? 3 : lean ? 3 : 0);
    if (who.thrower) for (const [x, y, c] of name === "load" || name === "blow" ? BACKLOW : BACKARM) px(g, x, y, c);
    for (const [x, y, c] of ARMS[arm]) px(g, x + fore, y + down, c);
  }
  let rows = g.map((r) => r.join(""));
  // in the heat: the jacket off, the shirt sleeves rolled, the gloves stay
  if (look === "hot") rows = rows.map((r, y) => [...r].map((c, x) => (c === "A" && x >= 6 && y >= 8 ? "s" : c)).join(""));
  return rows;
}
const CAST = {
  beard: { head: "beard", thrower: true, c: { H: "G", I: "a", K: "a", C: "d", J: "M", A: "a", Q: "t", G: "h", L: "h", B: "k" } },
  woman: { head: "scarf", thrower: true, c: { H: "r", I: "y", C: "w", J: "m", A: "e", Q: "t", G: "h", L: "c", B: "k" } },
  old: { head: "cap", thrower: true, c: { H: "x", I: "i", C: "y", J: "z", A: "u", Q: "x", G: "h", L: "h", B: "k" } },
  mother: { head: "bobble", c: { H: "u", I: "a", C: "y", J: "c", A: "d", Q: "c", G: "h", L: "h", B: "k" } },
  child: { head: "bobble", c: { H: "y", I: "l", C: "r", J: "u", A: "v", Q: "u", G: "r", L: "h", B: "a" }, small: true },
};
const LOOK_C = { rain: { H: "y", J: "y", A: "t", Q: "y" }, hot: { J: "w", A: "j", Q: "j" } };
const smallOf = (rows) => [0, 1, 3, 4, 5, 6, 7, 9, 10, 12, 13, 15, 16].map((y) => rows[y].slice(1, 11));
const rowsOf = (id, look) => {
  const who = CAST[id];
  return FRAMES.map((n) => {
    const r = figure(who, look, n);
    return who.small ? smallOf(r) : r;
  });
};
const coloured = (id, look) => tint(rowsOf(id, look), { ...CAST[id].c, ...(LOOK_C[look] || {}), ...(look === "rain" && id === "mother" ? { H: "v", J: "v", A: "g", Q: "v" } : {}) });
const LOOK_NAMES = ["", "rain", "hot"];

// The disc: pale wood with a hole, small enough for a palm; 1 its rim begins
// to glow, 2 it glows brightly. TRAIL: the fading trail behind it in the air.
const DISC = [
  [".qqq.", "qpppq", "qp.pq", "qpppq", ".qqq."],
  [".EEE.", "EpppE", "Ep.pE", "EpppE", ".EEE."],
  [".FFF.", "FEEEF", "FE.EF", "FEEEF", ".FFF."],
];
const TRAIL = ["EE", "EE"];
// Five discs on a cord: the cord a drooping curve [from, pull, to] in the
// figure's box, the discs where t says along it. At the hip, and on the lap.
const BEADS = [0.1, 0.3, 0.5, 0.7, 0.9];
const HIP = [[2, 23], [13, 36], [25, 22]], LAP = [[4, 29], [17, 39], [33, 25]];
const along = ([a, b, c], t) => [0, 1].map((k) => (1 - t) * (1 - t) * a[k] + 2 * t * (1 - t) * b[k] + t * t * c[k]);
const beadSvg = ([x, y], i) => `<g data-bead="${i}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.7" fill="#d9b17a" stroke="#3a2414" stroke-width="1"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".9" fill="#3a2414"/></g>`;
const cordHtml = (curve, n, kind) => {
  const [a, b, c] = curve;
  return `<svg data-sw-cord="${kind}" width="1" height="1" style="position:absolute;left:0;top:0;overflow:visible"><path d="M${a} Q${b} ${c}" fill="none" stroke="#1d130c" stroke-width="1.3"/>${BEADS.slice(0, n).map((t, i) => beadSvg(along(curve, t), i)).join("")}</svg>`;
};
// The rod: a thin stick with a slight bend, as long as a person, from the fist
// that holds its end (0, 0) to the tip (ROD_LEN, 0).
const ROD_LEN = 36, CHOKE = 12;
const rodSvg = () => {
  const d = `M0 0 Q${ROD_LEN / 2} -6 ${ROD_LEN} 0`;
  return `<svg width="1" height="1" style="position:absolute;left:0;top:0;overflow:visible"><path d="${d}" fill="none" stroke="#2a1b14" stroke-width="3.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c99a5b" stroke-width="1.6" stroke-linecap="round"/></svg>`;
};
const gloveCss = (r) => `position:absolute;left:${-r}px;top:${-r}px;width:${2 * r}px;height:${2 * r}px;border-radius:3px;background:#2e2a2a;box-shadow:0 0 0 1px #14100e`;
const STICK = ["......FE", ".....FFE", "....qEE.", "...qq...", "..qq....", ".qq.....", "qq......"];
const SCARF = [["rrr.....", "..rrrr..", ".....rrr"], ["rrrr....", "...rrrr.", "......rr"]];
const STEAM = ["..jj...", ".jjjjj.", "jjjjjjj", ".jj.jj."];
const SMOKE = [".xx..", "xxxx.", ".xxxx", "..xx."];
// a puff at a mouth, 10 x 6 px with a blue-grey edge
const MIST = [".fff.", "fnnnf", ".fff."];
const LANTERN = ["..k..", ".kkk.", "kyFyk", "kyFyk", "kyyyk", "kkkkk"];
const LOG = [".aaaaaaaaaaaaaa.", "aqqaaqqqaaqqqatt", "aaaaaaaaaaaaaatp", ".aaaaaaaaaaaaat."];

// The fire, 30 x 16, the ground on the last row. Frames: the unlit stack, two
// of each of catching, growing, full, low, and full and low in the wet.
const FW = 30, FH = 16, FC = 15, FG = FH - 1;
const FLAMES = { catch: [[0, 3, 6]], grow: [[0, 5, 11], [-5, 3, 6], [6, 3, 6]], full: [[0, 7, 15], [-6, 5, 8], [6, 5, 8]], low: [[0, 3, 9], [-6, 2, 5], [6, 2, 5]], wet: [[0, 5, 10], [-6, 3, 6], [6, 3, 6]], wetlow: [[0, 2, 8], [6, 2, 4]] };
function tongue(g, cx, height, width, lean) {
  for (let j = 0; j < height; j++) {
    const t = j / Math.max(1, height - 1), half = Math.round((width / 2) * Math.pow(1 - t, 0.75));
    const mid = Math.round(cx + lean * t), y = FG - 2 - j;
    for (let dx = -half; dx <= half; dx++) {
      const rim = half - Math.abs(dx), ch = rim === 0 || j >= height - 2 ? "R" : rim <= 2 || t > 0.45 ? "E" : "F";
      const old = g[y] && g[y][mid + dx];
      if (old === "F" || (old === "E" && ch === "R")) continue;
      px(g, mid + dx, y, ch);
    }
  }
}
function stackRows(g, unlit) {
  // a wide bed, crossed logs; unlit they stand higher
  if (unlit) {
    for (const k of [0, 1]) { line(g, 6 + k, FG - 1, 13 + k, FG - 9, "a"); line(g, 23 - k, FG - 1, 16 - k, FG - 9, "a"); line(g, 14 + k, FG - 1, 15 + k, FG - 9, "q"); }
    for (const y of [FG - 3, FG - 5]) line(g, 8, y, 22, y + 1, "q");
  }
  for (let x = 2; x <= 27; x++) { px(g, x, FG, x % 5 === 0 ? "p" : "a"); px(g, x, FG - 1, x % 7 < 4 ? "q" : "a"); }
  if (!unlit) { line(g, 7, FG - 1, 13, FG - 3, "a"); line(g, 23, FG - 1, 17, FG - 3, "a"); }
}
function fireRows(kind, i, lean) {
  const g = grid(FW, FH);
  stackRows(g, !kind || kind === "catch");
  if (kind) {
    // in a wind every tongue leans over, a pixel a row, well apart from the next
    FLAMES[kind].forEach(([dx, h, w], k) => {
      const H = h - (h > 4 ? (i + k) % 2 : 0);
      if (lean) tongue(g, FC + Math.round(dx * 1.3) - lean * 2, H + (kind === "low" ? 0 : 1), Math.min(w, 8) - (h > 4 ? 2 : 3), lean * (H + (kind === "low" ? 2 : 0) + (i && !k ? 1 : 0)));
      else tongue(g, FC + dx, H, w, (i ? 1 : 0) - (i && !k ? 1 : 0));
    });
    for (let x = 3; x <= 26; x++) if ((x * 3 + i * 2) % 4 < 2) px(g, x, FG - ((x + i) % 3 === 0 ? 1 : 0), (x + i) % 5 === 0 ? "F" : "E");
  }
  return out(g);
}
const STATES = ["unlit", "catch", "grow", "full", "low", "wet", "wetlow"];
const firstFrame = (s) => (s === "unlit" ? 0 : 1 + 2 * (STATES.indexOf(s) - 1));
const fireSheet = (lean) => [fireRows(null, 0, 0), ...STATES.slice(1).flatMap((s) => [fireRows(s, 0, lean), fireRows(s, 1, lean)])];

// The plank: a thin board on two legs with open air under it, rising towards
// the right, its upper end a little above a grown figure's knee.
function plankRows(snow) {
  const g = grid(18, 6), top = (x) => Math.round(3 - (x * 3) / 17);
  for (let x = 0; x < 18; x++) {
    const y = top(x);
    px(g, x, y, snow ? "n" : "p"); px(g, x, y + 1, snow ? "p" : "q");
  }
  for (const x of [3, 14]) for (const k of [x, x + 1]) for (let y = top(x) + 2; y < 6; y++) px(g, k, y, "a");
  return out(g);
}
// The village far below: six small roofs and a church tower with its cross.
function villageRows(snow) {
  const g = grid(46, 17), [P, H] = pen(g);
  const house = (x, base, w, lit) => {
    const half = w >> 1;
    for (let k = 0; k <= half; k++) H(x + half - k, x + half + k + (w % 2 ? 0 : 1), base - 5 + k - (half - 3), "V");
    for (let y = base - 1; y <= base + 1; y++) H(x + 1, x + w - 1, y, "U");
    if (lit) { P(x + 2, base, "y"); P(x + 3, base, "y"); } else P(x + 2, base, "h");
  };
  house(0, 14, 7, true); house(7, 15, 7, false); house(14, 14, 6, true); house(27, 14, 7, false); house(33, 15, 7, true); house(39, 14, 6, false);
  for (let y = 7; y < 17; y++) H(21, 25, y, "U");
  [0, 1, 2, 3].forEach((hw, i) => H(23 - hw, 23 + hw, 3 + i, "V"));
  plainCross(g, 23, 0, "k");
  P(23, 9, "y"); P(23, 10, "y"); P(23, 13, "h"); P(23, 14, "h");
  const rows = g.map((r) => r.join(""));
  return snow ? roofSnow(rows, "V", 3) : rows;
}

const A = (frames, o = {}) => ({ frames, pal: SW_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(CAST).flatMap((id) => LOOK_NAMES.map((l) => [id + l, A(coloured(id, l))]))),
  ...Object.fromEntries(Object.keys(CAST).map((id) => [`${id}Snow`, A(snowTop(rowsOf(id, ""), { rel: true }), { ring: false })])),
  fire: A(fireSheet(0)), fireR: A(fireSheet(1)), fireL: A(fireSheet(-1)),
  disc: A(DISC, { ring: false }), trail: A([TRAIL], { ring: false }), stick: A([STICK]), scarf: A(SCARF, { ring: false }), steam: A([STEAM], { ring: false }), smoke: A([SMOKE], { ring: false }),
  lantern: A([LANTERN]), log: A([LOG]), mist: A([MIST], { ring: false }),
  plank: A([plankRows(false), plankRows(true)]), village: A([villageRows(false), villageRows(true)]),
};
const sprites = lazyArt(ART);

// ---- pure story choices
function weatherOf(ctx) {
  const storm = ctx.family === "storm" || ctx.family === "exceptional";
  const rain = ctx.family === "rain" || ctx.family === "storm";
  return { storm, rain, snow: ctx.family === "snow", fog: ctx.family === "fog", windy: windOf(ctx) >= 2, freezing: ctx.band === "freezing", hot: ctx.band === "hot" || ctx.temperature >= 25, look: rain ? "rain" : ctx.band === "hot" || ctx.temperature >= 25 ? "hot" : "" };
}
// what plays now, from the part of the day and the date's record
function sceneOf(ctx, st) {
  const c = cell(ctx), storm = weatherOf(ctx).storm, hit = storm ? "heat" : "strike";
  if (c === 0) return "ready";
  if (c === 5) return hit;
  if (c !== 4) return "quiet";
  if (!st) return ["light", "heat", hit];
  return !st.lit ? "light" : (st.turn || 0) % 2 ? hit : "heat";
}
// the fire by the part of the day alone (at dusk unlit until it is lit)
function fireState(ctx, st) {
  const c = cell(ctx), wet = weatherOf(ctx).rain;
  if (c === 4) return st && st.lit ? (wet ? "wet" : "full") : "unlit";
  if (c === 5) return wet ? "wetlow" : "low";
  return "unlit";
}
// The places on a clearing w px wide, as distances from the fire's middle
// towards the plank. narrow (under 260 px): one thrower, no onlookers.
// WHIRL: the room the whirling rod needs behind the thrower, to the middle of
// the nearest onlooker, so that the disc's circle passes through nobody.
const FIRE_IN = 34, WHIRL = 48;
function layoutOf(w, storm) {
  const narrow = w < 260;
  const plank = Math.round(narrow ? Math.max(96, Math.min(150, w - FIRE_IN - 56)) : Math.min(330, w - FIRE_IN - 28, Math.max(208, w - FIRE_IN - 150)));
  // the plank stays well inside the card, so that the flight has the sky
  const thrower = plank - 30, last = thrower - WHIRL;
  const most = plank >= 230 ? (storm ? 26 : 30) : storm ? 22 : 26;
  // the row closes up where the whirl leaves it less room
  const gap = narrow ? most : Math.min(most, Math.floor((last - 36 - 44) / 2));
  const queue = [44, 44 + gap, 44 + 2 * gap];
  const first = Math.min(queue[2] + 20, last - 18), onlookers = narrow ? [] : [first, first + 18];
  return { narrow, plank, thrower, queue, onlookers };
}
// who throws in turn; at night the old man begins, whose disc flies farthest
const orderOf = (night, n) => {
  const who = night ? ["old", "beard", "woman"] : ["beard", "woman", "old"];
  return who.map((_, i) => who[(n + i) % 3]);
};
// how far each thrower's disc flies (px), the old man's farthest
const FAR = { beard: 170, woman: 200, old: 240 };
const flightOf = (who, room, w) => ({
  dx: Math.max(60, Math.min(FAR[who] * (w.windy ? 1.25 : 1), room * Math.min(1.04, (who === "old" ? 0.86 : who === "woman" ? 0.8 : 0.74) * (w.windy ? 1.25 : 1)))),
  gone: w.fog ? 0.5 : 1,
});

// ---- the scenery
const abs = (x, y, more = "") => `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;${more}`;
const BOX = { fire: { w: 96, h: 52 }, plank: { w: 40, h: 20 }, seat: { w: 66, h: 30 }, village: { w: 96, h: 38 } };
// the dark bare ring in snow, the fog's soft disc, the glow and the fire
function fireHtml(S, data, w) {
  const sp = data.lean > 0 ? S.fireR : data.lean < 0 ? S.fireL : S.fire, lit = data.s !== "unlit", B = BOX.fire;
  const low = data.s === "low" || data.s === "wetlow" || data.s === "catch";
  return (w.snow ? `<div data-k="ring" style="${abs(8, B.h - 6, "width:80px;height:6px;border-radius:50%;background:#46311f")}"></div>` : "")
    + (w.fog && lit ? `<div data-k="soft" style="${abs(8, B.h - (low ? 36 : 50), `width:80px;height:${low ? 36 : 50}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,190,100,.9),rgba(255,160,70,.55) 60%,rgba(255,150,60,0))`)}"></div>` : "")
    + (lit && !w.fog ? steadyGlowHtml(low ? 40 : 52, B.w / 2, B.h - (low ? 16 : 24), { opacity: low ? 0.35 : 0.5 }) : "")
    + frameHtml(sp, firstFrame(data.s), (B.w - sp.w) / 2, B.h - sp.h, { cls: "sw-fire", attrs: `data-state="${data.s}"`, style: w.fog && lit ? "filter:blur(1.5px)" : "" });
}
function flicker(run, el, data) {
  const img = el.querySelector(".sw-fire img"), sp = sprites().fire;
  if (img && data.s !== "unlit") run.loop(img, sp.w, 1300, 2, firstFrame(data.s));
}
const plankHtml = (S, data, w) => frameHtml(S.plank, w.snow ? 1 : 0, (BOX.plank.w - S.plank.w) / 2, BOX.plank.h - S.plank.h, { cls: "sw-plank", flip: data.d < 0 });
// in the small hours: the log to sit on and one lantern on the ground
const seatHtml = (S, data) => steadyGlowHtml(28, data.d > 0 ? 54 : 12, BOX.seat.h - 8, { opacity: 0.6 })
  + imgHtml(S.log, data.d > 0 ? 2 : 28, BOX.seat.h - S.log.h, { attrs: 'data-k="log"' })
  + imgHtml(S.lantern, data.d > 0 ? 47 : 5, BOX.seat.h - S.lantern.h, { attrs: 'data-k="lantern"' });
const SEAT_AT = (d) => (d > 0 ? 17 : 49); // the log's middle in the seat box

// a decoration centred at screen x on the card
function stand(run, kind, card, x, data, draw, more = {}) {
  const B = BOX[kind];
  return run.decorate({
    id: kind, zone: "centre-top", at: (x - card.left) / card.width, w: B.w, h: B.h, sink: 2, inset: 0, slide: false, data,
    pick: onCardEl(card.el), grow: (b) => fadeIn(b, 900), leave: (g) => fadeOut(g, 1200),
    draw: (box) => { box.el.innerHTML = draw(box.data); if (kind === "fire") flicker(run, box.el, box.data); },
    ...more,
  });
}
function pickClearing(run, D) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= 200);
  const kept = all.find((c) => c.el === D.el);
  if (kept) return kept;
  const own = ownCard(run), wide = upperCards(all, 260);
  const card = pickCard(wide, 260, { room: 76, own }) || pickCard(upperCards(all, 200), 200, { room: 76, own }) || wide[0] || all[0] || null;
  if (card) D.el = card.el;
  return card;
}
const villageCard = (run, card) => blankFirst(byTop(DECOR.forDecor(run.owner), (c) => c.el !== card.el && c.width >= 110 && c.top > card.top + 40 && c.top < innerHeight - 20 && c.room >= 36), { w: 96, up: 36 })[0];

// Where everything stands now; lays or updates the scenery. card null: the
// clearing at the bottom of the screen, built of stage elements.
async function layScene(X) {
  const { run, ctx, D, S, w } = X, card = pickClearing(run, D);
  let d = 1, fx, y, width;
  if (card) {
    d = card.left > innerWidth - (card.left + card.width) + 4 ? -1 : 1;
    width = card.width; fx = d > 0 ? card.left + FIRE_IN : card.left + card.width - FIRE_IN; y = card.top - (card.cap ? 2 : 0);
  } else { width = innerWidth; fx = FIRE_IN; y = innerHeight - 6; }
  const L = layoutOf(width, w.storm), at = (u) => fx + d * u;
  const G = { card, d, fx, y, L, at, end: at(width - FIRE_IN - 12), leg: card ? { c: card, x0: at(width - FIRE_IN - 12), x1: fx, y } : null };
  const lean = w.windy ? d : 0, state = fireState(ctx, D.st);
  const fireData = { s: state, lean, d }, small = cell(ctx) === 0;
  if (!card) {
    const put = (kind, x, html) => {
      const B = BOX[kind], el = document.createElement("div");
      el.dataset.sfFixed = ""; el.dataset.swBottom = kind;
      el.style.cssText = `position:fixed;left:${Math.round(x - B.w / 2)}px;top:${Math.round(y + 2 - B.h)}px;width:${B.w}px;height:${B.h}px`;
      el.innerHTML = html;
      run.stage.appendChild(el);
      run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
      return el;
    };
    G.plank = put("plank", at(L.plank), plankHtml(S, { d }, w));
    G.fire = put("fire", fx, fireHtml(S, fireData, w));
    flicker(run, G.fire, fireData);
    if (small) G.seat = put("seat", at(64) + (32 - SEAT_AT(d)), seatHtml(S, { d }));
    G.fireData = fireData;
    return G;
  }
  let K = run.swKit;
  if (K && (K.el !== card.el || K.x !== Math.round(fx - card.left) || !propLive(K.fire))) {
    for (const k of ["fire", "plank", "seat", "village"]) if (propLive(K[k])) DECOR.retire(K[k]);
    K = null;
  }
  if (!K) {
    K = run.swKit = { el: card.el, x: Math.round(fx - card.left) };
    K.plank = stand(run, "plank", card, at(L.plank), { d }, (data) => plankHtml(sprites(), data, weatherOf(run.ctx())));
    K.fire = stand(run, "fire", card, fx, fireData, (data) => fireHtml(sprites(), data, weatherOf(run.ctx())), { reach: 24 });
  } else await fadeFrame(run, K.fire, state, 1500, "s");
  if (small && !propLive(K.seat)) K.seat = stand(run, "seat", card, at(64) + (BOX.seat.w / 2 - SEAT_AT(d)), { d }, (data) => seatHtml(sprites(), data));
  if (!small && propLive(K.seat)) DECOR.retire(K.seat);
  if (!propLive(K.village)) {
    const v = villageCard(run, card);
    if (v) K.village = run.decorate({
      id: "village", zone: "centre-top", at: 0.5, w: BOX.village.w, h: BOX.village.h, sink: 2, pick: onCardEl(v.el), grow: (b) => fadeIn(b, 900), leave: (g) => fadeOut(g, 1200),
      draw: (box) => { const sp = sprites().village; box.el.innerHTML = frameHtml(sp, weatherOf(run.ctx()).snow ? 1 : 0, (box.w - sp.w) / 2, box.h - sp.h, { cls: "sw-village" }); },
    });
  }
  G.kit = K;
  return G;
}
// the fire to another state, the new picture coming up over the old
async function setFire(X, state, ms) {
  const { run, S, w, G } = X;
  if (G.kit) return fadeFrame(run, G.kit.fire, state, ms, "s");
  if (G.fireData.s === state) return true;
  G.fireData = { ...G.fireData, s: state };
  const old = [...G.fire.children], holder = document.createElement("div");
  holder.innerHTML = fireHtml(S, G.fireData, w);
  G.fire.appendChild(holder);
  flicker(run, holder, G.fireData);
  run.fx(holder, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, fill: "both" });
  const gone = old.map((el) => run.fx(el, [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished);
  return Promise.all(gone).then(() => { old.forEach((el) => el.remove()); return !run.dead; }, () => false);
}
// pale smoke over the burning fire, white steam in the wet, for as long as on()
async function fumes(X, on) {
  const { run, S, w, G } = X;
  while (!run.dead && on()) {
    const lit = (G.kit ? G.kit.fire.data.s : G.fireData.s) !== "unlit";
    if (lit && (!G.kit || DECOR.state === "shown")) {
      const lean = w.windy ? G.d * 30 : G.d * 3, x = G.fx + (Math.random() - 0.5) * 24, y = G.y - 14 - Math.random() * 8;
      rise(run, G.kit ? G.kit.fire.g : run.stage, w.rain ? S.steam : S.smoke, x, y, { up: 24, dx: lean + (Math.random() - 0.5) * 8, ms: 2400, op: w.rain ? 0.8 : 0.45, clear: true });
    }
    if (!(await run.sleep(w.rain ? 700 : 1500))) return;
  }
}

// ---- people
// a puff out of a mouth, drifting dx px
const mist = (X, x, y, dx) => rise(X.run, X.run.stage, X.S.mist, x, y, { up: 7, dx, ms: 1100, clear: true });
const HAND = { stand: [10, 10], low: [10, 11], away: [10, 11], load: [2, 14], blow: [2, 14], face: [10, 7], high: [10, 4], out: [11, 7], bend: [3, 12] };
const handPx = ([x, y]) => [(x + 1) * 2 + 1, (y + 1) * 2 + 1];
// The rod in a fist: a turning thing at the hand, the disc (if any) on its
// tip. angle in degrees, down is positive.
function rodOn(X, a, angle = -76) {
  const el = document.createElement("div");
  const [hx, hy] = handPx(HAND.stand);
  el.dataset.swRod = "";
  el.style.cssText = `position:absolute;left:${hx}px;top:${hy}px;width:0;height:0;transform-origin:0 0;transform:rotate(${angle}deg);transition:left .25s,top .25s`;
  el.innerHTML = `<div class="stick" style="position:absolute;left:0;top:0">${rodSvg()}</div><div data-k="fist" style="${gloveCss(2.5)}"></div>`;
  a.el.fl.appendChild(el);
  const R = { el, angle, disc: null, x: hx, y: hy };
  a.rod = R;
  return R;
}
// the glove's way from a to b: eased, in ten steps
const armWay = (a, b) => Array.from({ length: 11 }, (_, i) => {
  const t = i / 10, e = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
  return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
});
// An arm drawn on its own, from the shoulder to a glove that moves about; it
// can carry a disc.
function armOn(X, a, from, shoulder = [15, 18]) {
  const who = CAST[a.id], el = document.createElement("div");
  const sleeve = X.w.look === "hot" ? SW_PAL.s : SW_PAL[(LOOK_C[X.w.look] || {}).A || who.c.A];
  const shape = ([x, y]) => {
    const dx = x - shoulder[0], dy = y - shoulder[1];
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { angle, line: { width: `${Math.hypot(dx, dy).toFixed(1)}px`, transform: `rotate(${angle.toFixed(1)}deg)` }, glove: { transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)` } };
  };
  // the angle nearest the one before, so that the sleeve never swings round
  const turned = (p, before) => {
    while (p.angle - before.angle > 180) p.angle -= 360;
    while (p.angle - before.angle < -180) p.angle += 360;
    return `rotate(${p.angle.toFixed(1)}deg)`;
  };
  let now = shape(from), at = from;
  el.dataset.swArm = "";
  el.style.cssText = `position:absolute;left:${shoulder[0]}px;top:${shoulder[1]}px;width:0;height:0`;
  el.innerHTML = `<div data-k="line" style="position:absolute;left:0;top:-2.5px;height:5px;border-radius:2px;background:${sleeve};box-shadow:0 0 0 1px #2a1b14;transform-origin:0 50%;width:${now.line.width};transform:${now.line.transform}"></div><div data-k="glove" style="position:absolute;left:0;top:0;width:0;height:0;transform:${now.glove.transform}"><div style="${gloveCss(3)}"></div></div>`;
  a.el.fl.appendChild(el);
  const [line, glove] = el.children;
  return {
    el,
    to(x, y, ms) {
      // the sleeve's length and angle are worked out along the glove's own
      // way, step by step, so that the two never come apart
      const way = armWay(at, [x, y]).map(shape);
      X.run.fx(line, way.map((p, i) => ({ ...p.line, transform: turned(p, way[i - 1] || now) })), { duration: ms, fill: "both" });
      X.run.fx(glove, way.map((p) => p.glove), { duration: ms, fill: "both" });
      now = way[way.length - 1];
      now.line.transform = turned(now, way[way.length - 2]);
      at = [x, y];
      return ms;
    },
    hold() {
      glove.insertAdjacentHTML("beforeend", frameHtml(X.S.disc, 0, -X.S.disc.w / 2, -X.S.disc.h - 1, { attrs: 'data-k="held"' }));
    },
    drop() { const d = glove.querySelector('[data-k="held"]'); if (d) d.remove(); },
  };
}
async function turn(X, C, R, angle, ms, easing = "ease-in-out") {
  const from = R.angle;
  R.angle = angle;
  X.run.fx(R.el, [{ transform: `rotate(${from}deg)` }, { transform: `rotate(${angle}deg)` }], { duration: ms, easing, fill: "both" });
  return $(C.wait(ms));
}
// the hand moves with the figure's frame
function pose(C, a, name, d = a.d) {
  C.pose(a, F[name], d);
  if (a.rod) {
    const [x, y] = handPx(HAND[name] || HAND.stand);
    a.rod.x = x; a.rod.y = y;
    a.rod.el.style.left = `${x}px`;
    a.rod.el.style.top = `${y}px`;
  }
}
// a disc on the rod's tip: three pictures over each other, so it glows slowly
function discOn(X, R) {
  const { S } = X, sp = S.disc, el = document.createElement("div");
  el.dataset.swDisc = "0";
  el.style.cssText = `position:absolute;left:${ROD_LEN}px;top:0;width:0;height:0`;
  el.innerHTML = [0, 1, 2].map((i) => frameHtml(sp, i, -sp.w / 2, -sp.h / 2, { attrs: `data-g="${i}"`, style: i ? "opacity:0" : "" })).join("");
  el.insertAdjacentHTML("afterbegin", `<div data-g="halo" style="position:absolute;opacity:0">${steadyGlowHtml(20, 0, 0, { opacity: 0.8 })}</div>`);
  R.el.querySelector(".stick").appendChild(el);
  R.disc = el;
  return el;
}
function heat(X, R, level, ms) {
  const from = +R.disc.dataset.swDisc;
  if (from === level) return;
  R.disc.dataset.swDisc = String(level);
  const up = (el, a, b) => X.run.fx(el, [{ opacity: a }, { opacity: b }], { duration: ms, fill: "both" });
  up(R.disc.querySelector(`[data-g="${level}"]`), 0, 1);
  if (level) up(R.disc.querySelector('[data-g="halo"]'), from ? 0.6 : 0, level === 2 ? 1 : 0.6);
}
const tipOf = (a) => {
  const R = a.rod, t = (R.angle * Math.PI) / 180;
  return onActor(a, [R.x + Math.cos(t) * ROD_LEN, R.y + Math.sin(t) * ROD_LEN]);
};

function person(X, C, id, x, d, o = {}) {
  const { run, ctx, S, w, look } = X;
  const a = C.actor(S[id + w.look], o.name || (CAST[id].thrower ? `thrower-${id}` : id), {
    // never more than a few seconds from the far end, however long the way
    speed: Math.max(o.speed || 80, Math.abs(X.G.end - X.G.fx) / 6), cycle: 420,
    dress: (el) => {
      // the coats and hoods are drawn; no figure has an umbrella
      LOOKS.dress(run, el, look, { umbrella: null, strips: { snow: S[`${id}Snow`] }, sweat: false });
      // breath in the freezing cold, at every mouth
      if (look.breath) follow(run, el, breather(run, CAST[id].small ? [12, 20] : [13, 23], { every: 1100, fx: (_, x, y) => mist(X, x, y, (Math.random() - 0.5) * 6) }), 150);
    },
  });
  a.id = id;
  a.el.style.opacity = "0";
  // a scarf end streams to the side the wind blows, whichever way they face
  if (w.windy) {
    const sp = S.scarf, ny = CAST[id].small ? 10 : 15;
    const tail = frameEl(sp, 0, X.G.d > 0 ? a.w / 2 + 2 : a.w / 2 - 2 - sp.w, ny, { flip: X.G.d < 0, attrs: 'data-look="scarf"' });
    a.el.sq.appendChild(tail);
    run.loop(tail.querySelector("img"), sp.w, 700, 2);
  }
  if (CAST[id].thrower) {
    a.el.fl.insertAdjacentHTML("beforeend", cordHtml(HIP, 5, "hip"));
    a.el.dataset.sfReach = "40";
    if (!o.noRod) rodOn(X, a);
  }
  C.place(a, x, X.G.y, d);
  pose(C, a, "stand", d);
  return a;
}
const fade = (C, a, from, to, ms = 600) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], ms);
// walk to u, facing the way it goes
async function go(X, C, a, u) {
  if (a.rod) { const [x, y] = handPx(HAND.stand); a.rod.el.style.left = `${x}px`; a.rod.el.style.top = `${y}px`; a.rod.x = x; a.rod.y = y; }
  const x = X.G.at(u);
  if (Math.abs(x - a.x) < 1) return true;
  await $(C.walk(a, { c: X.G.card, x0: a.x, x1: x, y: X.G.y }, x));
  a.x = x;
  return true;
}
// comes in at the far end of the card, feet on its edge, and walks to u
async function enter(X, C, id, u, o = {}) {
  const a = person(X, C, id, X.G.end, -X.G.d, o);
  C.place(a, X.G.end, X.G.y, -X.G.d);
  if (o.ready) o.ready(a);
  const come = begun(fade(C, a, 0, 1));
  await go(X, C, a, u);
  await come;
  pose(C, a, o.pose || "stand", -X.G.d);
  return a;
}
async function walkOut(X, C, a) {
  if (a.rod) await turn(X, C, a.rod, -76, 200);
  pose(C, a, "stand", X.G.d);
  await go(X, C, a, (X.G.end - X.G.fx) * X.G.d);
  await $(fade(C, a, 1, 0));
}
// a part that starts now and is waited for later: a stop must not be an error
const begun = (p) => { p.catch(() => {}); return p; };
const wait = (C, ms) => $(C.wait(ms));
// several start one after another, a body's width apart
async function inTurn(C, list, step = 450) {
  const all = begun(Promise.all(list.map(async (f, i) => { await wait(C, i * step); return f(); })));
  return all;
}
const scene = (X, script) => castPass(X.run, { side: -X.G.d, legs: X.G.leg ? [X.G.leg] : null }, async (C) => {
  let on = true;
  begun(fumes(X, () => on && !C.halted));
  try { await script(C, X.G, X.G.L); } finally { on = false; }
});
// the company: throwers by the fire, mother and child between it and the plank
async function company(X, C, order) {
  const { L } = X.G, T = L.narrow ? order.slice(0, 1) : order;
  const list = [
    ...T.map((id, i) => () => enter(X, C, id, L.queue[i])),
    ...L.onlookers.map((u, i) => () => enter(X, C, i ? "child" : "mother", u)),
  ];
  const all = await inTurn(C, list, 500);
  return { T: all.slice(0, T.length), O: all.slice(T.length) };
}
// all go, the one nearest the far end first
async function goodbye(X, C, people) {
  const far = [...people].sort((p, q) => (q.x - p.x) * X.G.d);
  await inTurn(C, far.map((a) => () => walkOut(X, C, a)), 500);
}
// the onlookers rub their hands in the freezing cold, for ms
async function idle(X, C, O, ms) {
  if (!X.w.freezing || !O.length) return wait(C, ms);
  for (let t = 0; t < ms; t += 350) {
    O.forEach((a) => pose(C, a, (t / 350) % 2 ? "rubA" : "rubB"));
    await wait(C, 350);
  }
  O.forEach((a) => pose(C, a, "stand"));
}

// a disc taken from the cord at the belt by one hand and pushed on the rod's
// tip, while the other holds the rod's end
async function loadDisc(X, C, a) {
  const R = a.rod, cord = a.el.fl.querySelector('[data-sw-cord="hip"]');
  const arm = armOn(X, a, handPx(HAND.stand));
  pose(C, a, "load");
  await turn(X, C, R, -42, 300);
  const tip = [R.x + Math.cos((R.angle * Math.PI) / 180) * ROD_LEN, R.y + Math.sin((R.angle * Math.PI) / 180) * ROD_LEN];
  const [bx, by] = along(HIP, BEADS[2]), bead = cord && cord.querySelector('[data-bead="2"]');
  await wait(C, arm.to(bx, by, 350));
  await wait(C, 150);
  if (bead) bead.style.display = "none";
  arm.hold();
  await wait(C, 300);
  await wait(C, arm.to(tip[0] + 6, tip[1] + 2, 600));
  await wait(C, 150);
  // pushed home onto the end of the rod
  await wait(C, arm.to(tip[0], tip[1] + 6, 250));
  arm.drop();
  discOn(X, R);
  await wait(C, 200);
  await wait(C, arm.to(...handPx(HAND.stand), 300));
  pose(C, a, "stand");
  await turn(X, C, R, -30, 200);
  arm.el.remove();
}

// ---- the scenes
// before dawn: the old man on the log threads discs, looks through one, nods
const ready = (X) => scene(X, async (C, G) => {
  const { run, S } = X, a = await enter(X, C, "old", 64, { noRod: true });
  const hip = a.el.fl.querySelector('[data-sw-cord="hip"]');
  pose(C, a, "sitwork", -G.d);
  hip.remove();
  a.el.fl.insertAdjacentHTML("beforeend", cordHtml(LAP, 3, "lap"));
  const cord = a.el.fl.querySelector('[data-sw-cord="lap"]'), heap = [[31, 34], [37, 35]];
  const loose = heap.map(([x, y]) => {
    a.el.fl.insertAdjacentHTML("beforeend", frameHtml(S.disc, 0, x - S.disc.w / 2, y - S.disc.h / 2, { attrs: 'data-k="loose"' }));
    return a.el.fl.lastElementChild;
  });
  const arm = armOn(X, a, [22, 30], [14, 21]);
  await wait(C, 900);
  for (let i = 0; i < 2; i++) {
    const [x, y] = heap[1 - i];
    await wait(C, arm.to(x, y + 4, 600));
    await wait(C, 300);
    loose[1 - i].remove();
    arm.hold();
    await wait(C, 400);
    // to the free end of the cord, and pushed along it
    await wait(C, arm.to(LAP[2][0] + 1, LAP[2][1] + 7, 800));
    await wait(C, 500);
    arm.drop();
    const n = 3 + i;
    cord.insertAdjacentHTML("beforeend", beadSvg(LAP[2], n));
    const bead = cord.lastElementChild, [bx, by] = along(LAP, BEADS[n]);
    bead.querySelectorAll("circle").forEach((c) => { c.setAttribute("cx", bx.toFixed(1)); c.setAttribute("cy", by.toFixed(1)); });
    run.fx(bead, [{ transform: `translate(${LAP[2][0] - bx}px,${LAP[2][1] - by}px)` }, { transform: "translate(0px,0px)" }], { duration: 700, fill: "both" });
    await wait(C, arm.to(bx + 1, by + 6, 700));
    await wait(C, 400);
  }
  arm.el.remove();
  pose(C, a, "siteye");
  // held before his eye, the hole over it
  const disc = wearFrame(a.el, S.disc, 21 - S.disc.w / 2, 14 - S.disc.h / 2, "eye", 0);
  disc.dataset.swEye = "";
  await wait(C, 3500);
  disc.remove();
  pose(C, a, "sit");
  await wait(C, 500);
  for (let i = 0; i < 2; i++) { pose(C, a, "sitnod"); await wait(C, 350); pose(C, a, "sit"); await wait(C, 350); }
  await wait(C, 1500);
  await walkOut(X, C, a);
});
// dusk, once: the bearded man sets a burning stick to the foot of the stack
const light = (X) => scene(X, async (C, G, L) => {
  const { run, S, D, w } = X;
  let stick = null;
  const list = [() => enter(X, C, "beard", 48, {
    noRod: true,
    ready: (a) => {
      // the rod in his back hand, the burning stick in the other
      const R = rodOn(X, a, -98);
      R.el.style.left = "8px"; R.el.style.top = "27px";
      stick = run.wear(a.el, S.stick, 18, 12, "stick");
      a.el.dataset.sfReach = "24";
      a.rod = null; a.back = R;
    },
  })];
  if (!L.narrow) list.push(...["woman", "old"].map((id, i) => () => enter(X, C, id, L.queue[i + 1])));
  list.push(...L.onlookers.map((u, i) => () => enter(X, C, i ? "child" : "mother", u)));
  const all = await inTurn(C, list, 500), a = all[0], O = all.slice(all.length - L.onlookers.length);
  await wait(C, 600);
  pose(C, a, "bend", -G.d);
  a.back.el.style.left = "8px"; a.back.el.style.top = "27px";
  stick.style.top = "25px"; stick.style.left = "22px";
  stick.style.transform = "rotate(35deg)";
  await wait(C, 2000);
  diaryMark(D, "lit");
  await $(setFire(X, "catch", 1800));
  await $(setFire(X, "grow", 2000));
  stick.remove();
  pose(C, a, "stand");
  a.back.el.style.left = "8px"; a.back.el.style.top = "27px";
  await $(setFire(X, w.rain ? "wet" : "full", 2200));
  for (const o of O) pose(C, o, "hands");
  await wait(C, 3500);
  if (w.freezing) await idle(X, C, O, 1500);
  for (const o of O) pose(C, o, "stand");
  const R = a.back;
  a.rod = R; a.back = null;
  await turn(X, C, R, -76, 300);
  await goodbye(X, C, all);
});
// a disc heated in the embers, drawn out and blown on
const heating = (X) => scene(X, async (C, G, L) => {
  const { T, O } = await company(X, C, ["woman", "beard", "old"]), a = T[0], child = O[1];
  const R = a.rod;
  await idle(X, C, O, 800);
  await loadDisc(X, C, a);
  pose(C, a, "low", -G.d);
  await turn(X, C, R, 6, 900);
  pose(C, a, "away");
  await wait(C, 500);
  heat(X, R, 1, 2200);
  await wait(C, 2200);
  pose(C, a, "blow");
  await turn(X, C, R, -34, 700);
  await wait(C, 400);
  if (child) pose(C, child, "lean");
  for (let i = 0; i < 3; i++) {
    // two puffs each time she blows, from her mouth to the disc
    heat(X, R, 2, 900);
    for (let k = 0; k < 2; k++) {
      const { x: bx, y: by } = onActor(a, [26, 17]);
      mist(X, bx, by, -G.d * 8);
      await wait(C, 250);
    }
    await wait(C, 700);
  }
  await wait(C, 600);
  if (child) pose(C, child, "stand");
  pose(C, a, "stand");
  await idle(X, C, O, 600);
  await goodbye(X, C, [...T, ...O]);
});
// the disc's way: a long flat arc up and out, smaller and dimmer, then gone
async function fly(X, C, from, who) {
  const { run, S, w, G } = X;
  const room = G.d > 0 ? innerWidth - from[0] - 8 : from[0] - 8;
  const f = flightOf(who, room, w);
  const up = Math.max(12, Math.min(f.dx * 0.26, 48, from[1] - keepClear(run.owner).y - 10));
  const path = (t) => [from[0] + G.d * f.dx * t, from[1] - up * Math.sin(t * Math.PI * 0.62)];
  const ms = (who === "old" ? 2600 : 2200) * f.gone;
  const one = async (k) => {
    const d = C.actor(k ? S.trail : S.disc, k ? "trail" : "disc");
    d.el.style.opacity = "0";
    C.pose(d, k ? 0 : 2, 1);
    if (!k) d.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(w.fog ? 30 : 22, d.w / 2, d.h / 2, { opacity: 0.75 }));
    if (w.fog) d.el.sq.style.filter = "blur(2px)";
    const top = [1, 0.8, 0.55, 0.3][k];
    const kf = Array.from({ length: 13 }, (_, i) => {
      const t = (i / 12) * f.gone, [x, y] = path(t);
      return { ...C.at(d, x, y + d.h / 2 - 2), opacity: top * (i > 7 ? (12 - i) / 5 : 1), offset: i / 12 };
    });
    run.fx(d.el.sq, [{ transform: "scale(1)" }, { transform: `scale(${1 - 0.45 * f.gone - k * 0.1})` }], { duration: ms, delay: k * 90, fill: "both" });
    await $(C.move(d.el, kf, ms, "linear", k * 90));
    d.el.remove();
  };
  await $(Promise.all([0, 1, 2, 3].map(one)).then(() => true));
}
// one throw: a glowing disc to the plank, three turns, the stroke, the flight
async function throwOne(X, C, a, O) {
  const { run, w, G } = X, { L } = G, R = a.rod;
  pose(C, a, "stand", -G.d);
  await loadDisc(X, C, a);
  pose(C, a, "low");
  await turn(X, C, R, 6, 600);
  heat(X, R, 1, 700);
  await wait(C, 700);
  heat(X, R, 2, 600);
  await wait(C, 500);
  pose(C, a, "stand");
  await turn(X, C, R, -76, 450);
  await go(X, C, a, L.thrower);
  // the arm out at shoulder height: the rod turns there, behind the thrower.
  // At the bottom of the screen there is no room below: the arm goes up and the
  // fist takes the rod further along, so that the circle stays on the screen
  const low = !G.card, stick = R.el.querySelector(".stick"), r = ROD_LEN - (low ? CHOKE : 0);
  pose(C, a, low ? "high" : "out", G.d);
  R.el.style.zIndex = "-1";
  if (low) {
    stick.style.transition = "transform .25s";
    stick.style.transform = `translateX(${-CHOKE}px)`;
    await wait(C, 250);
  }
  for (const o of O) pose(C, o, "stand", G.d);
  // the ring of orange the disc draws
  const ring = document.createElement("div");
  ring.dataset.swRing = "";
  ring.style.cssText = `position:absolute;left:${R.x - r - 3}px;top:${R.y - r - 3}px;width:${2 * r}px;height:${2 * r}px;border:3px solid rgba(255,138,36,.85);border-radius:50%;box-shadow:0 0 6px rgba(255,150,50,.8);opacity:0;z-index:-1`;
  a.el.fl.appendChild(ring);
  run.fx(ring, [{ opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { opacity: 0.9, offset: 0.85 }, { opacity: 0 }], { duration: 2900, fill: "both" });
  await turn(X, C, R, R.angle - 3 * 360, 2700, "linear");
  ring.remove();
  R.angle += 3 * 360;
  R.el.getAnimations().forEach((an) => an.cancel());
  R.el.style.transform = `rotate(${R.angle}deg)`;
  // down on the plank's upper end, and the disc is away
  stick.style.transform = "";
  R.el.style.zIndex = "";
  pose(C, a, "stand");
  await turn(X, C, R, -80, 250);
  // the angle that brings the tip to the upper end (G.y - 15)
  const hit = (Math.asin(Math.max(-0.9, Math.min(0.9, (G.y - 15 - onActor(a, [R.x, R.y]).y) / ROD_LEN))) * 180) / Math.PI;
  await turn(X, C, R, hit, 220, "ease-in");
  const from = tipOf(a);
  R.disc.remove();
  R.disc = null;
  const flight = begun(fly(X, C, [from.x, from.y], a.id));
  await wait(C, 250);
  pose(C, a, "out");
  await turn(X, C, R, -16, 260);
  for (const o of O) pose(C, o, "up");
  await flight;
  for (let i = 0; i < 6; i++) {
    O.forEach((o) => pose(C, o, i % 2 ? "clapA" : "clapB"));
    await wait(C, 220);
  }
  O.forEach((o) => pose(C, o, "stand"));
  await turn(X, C, R, -76, 250);
}
const strike = (X) => scene(X, async (C, G, L) => {
  const n = X.D.st.throws || 0, order = orderOf(cell(X.ctx) === 5, n);
  const { T, O } = await company(X, C, order), a = T[0];
  await idle(X, C, O, 700);
  await throwOne(X, C, a, O);
  diaryMark(X.D, "throws", n + 1);
  // back to the fire
  for (const o of O) pose(C, o, "stand", -G.d);
  await go(X, C, a, L.queue[0]);
  pose(C, a, "stand", -G.d);
  await idle(X, C, O, 900);
  await goodbye(X, C, [...T, ...O]);
});
const quiet = async (X) => X.run.sleep(6000);

const SCENES = { ready, light, heat: heating, strike, quiet };
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "swDate", { el: null }), w = weatherOf(ctx), name = sceneOf(ctx, D.st);
  const X = { run, ctx, D, w, S: sprites(), look: LOOKS.of(ctx) };
  X.G = await layScene(X);
  await SCENES[name](X);
  if (cell(ctx) === 4 && D.st.lit && name !== "light") diaryMark(D, "turn", (D.st.turn || 0) + 1);
  if (!X.G.card) {
    const all = [X.G.fire, X.G.plank, X.G.seat].filter(Boolean);
    await Promise.all(all.map((el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => el.remove(), () => {})));
  }
  await run.sleep(900);
}

defineSeason({
  id: "schieweschlawe-fr",
  name: "Le Schieweschlawe",
  aka: ["Schiewackefier", "Schieweschlauje", "Schiebeschlàga"],
  since: "0.3.4",
  version: 3,
  cultures: ["france"],
  region: "Alsace",
  date: DATE.westernEaster(-42),
  parts: { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the bonfire", id: "fire", min: 1 },
  },
  internals: { WHIRL, ART, CAST, F, FRAMES, DISC, FAR, BEADS, HIP, cordHtml, orderOf, ROD_LEN, rowsOf, weatherOf, sceneOf, fireState, layoutOf, flightOf, firstFrame },
});
} // end of the show's own code
}
