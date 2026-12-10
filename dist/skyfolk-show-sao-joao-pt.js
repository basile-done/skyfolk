// Skyfolk 0.3.0, show file "sao-joao-pt": built from src/seasons/sao-joao-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "sao-joao-pt";
export const helpers = ["embers","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, EMBER_LEAN, KEEP, LIT, LOOKS, NAMES, PAL, STOP, WILD, actorNamed, basilPot, blank, blankFirst, byTop, cardSpots, cast, castPass, cell, defineSeason, dots, emberFire, emberSet, emberSteps, eyesOf, fadeIn, fadeOut, firstBox, flyby, frameEl, frameHtml, glowHtml, grid, hl, lazyArt, legDir, legOnCard, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, quietFrac, rise, route, routeVia, setFrame, shadesAt, shadesOn, snowTop, spotFrame, stretchLeg, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// sao-joao-pt: São João (Porto and the north, 23–24 Jun; 22 Jun: the table-top hill village finished, its water set running, a small clay Saint John with his lamb on top; 23 Jun: basil pots with a paper flag, a herb fire laid and lit at dusk, taps on the head with a toy hammer or a leek in flower, a jump over the embers, paper balloons as small steady lights on the real wind; 24 Jun: the walk at first light, a cheek washed in the dew, the sunrise watched sitting down, the basil carried home; no fireworks)
//
// Porto's midsummer night. A cascata (a moss hill village on a clay board,
// the saint a still clay figure on its top) is finished on the 22nd; on the
// 23rd the neighbours tap heads with squeaking hammers and leeks in flower
// round a small herb fire, and paper balloons go up as steady lights on the
// real wind; at first light on the 24th the walkers wash a cheek in whatever
// water the sky gives and sit down to watch the sun come up.

// ---- art
// The ember colours (E, F, A, H) and LIT are the embers helper family's.
const SJ_PAL = {
  ...PAL, ...EMBER,
  T: "#b8623a", t: "#8a4526", // clay: pots, the board, the lamp
  O: "#f08c3c", // balloon paper, roof tiles
  f: "#f0e4c8", // the folded paper flag
  B: "#6fbf3a", m: "#3f6a2c", M: "#5f8f3a", // basil, its dapple (dark moss, rosemary shade), moss
  G: "#8fa58a", // rosemary
  L: "#b79ad6", p: "#dfe8b8", q: "#9cc46a", // the leek: flower, stalk, leaves
};
// Figures: N hair, P shirt, J skirt or trousers (shorts), K legs, Z shoes.
const fig = (N, P, J, K, Z) => ({ ...SJ_PAL, N, P, J, K, Z });
const PALS = {
  revA: fig(PAL.a, PAL.u, PAL.w, PAL.s, PAL.k), revB: fig(PAL.k, PAL.n, PAL.k, PAL.k, PAL.b),
  kidA: fig(PAL.b, PAL.y, PAL.u, PAL.s, PAL.k), kidB: fig(PAL.k, PAL.v, PAL.b, PAL.s, PAL.a),
};

// One figure, facing right. Q: its measures (grid, head, face, body, legs,
// shoulder). o: legs ([a, b] | "tuck"), arm, lean, low (crouch), sink (the
// head), up (head back), smile, sit, bun.
const QA = { w: 14, h: 22, hx: 4, fx: 5, fw: 5, fy: 2, fh: 4, ey: 3, bx: 4, bw: 5, by: 7, bh: 7, ly: 15, ll: 5, sx: 10 };
const QK = { w: 12, h: 17, hx: 3, fx: 4, fw: 5, fy: 2, fh: 3, ey: 3, bx: 3, bw: 5, by: 6, bh: 5, ly: 12, ll: 3, sx: 9 };
function figure(Q, o = {}) {
  const g = grid(Q.w, Q.h), [P, H] = pen(g), x = o.lean || 0, b1 = Math.min(x, 1), lo = o.low || 0, F = Q.h - 1;
  const top = Q.by + lo, bot = o.sit ? F - 3 : Q.ly - 1, s0 = Q.sx + b1;
  for (let y = top; y <= bot; y++) H(Q.bx + b1, Q.bx + Q.bw + b1, y, "P");
  // head (after the body: a sunk head sits on the shoulders)
  const hy = lo + (o.sink || 0), X = (v) => v + x;
  H(X(Q.fx), X(Q.fx + Q.fw - 1), hy, "N"); H(X(Q.hx), X(Q.fx + Q.fw), 1 + hy, "N"); P(X(Q.hx), 2 + hy, "N"); P(X(Q.hx), 3 + hy, "N");
  if (o.bun) { P(X(Q.hx - 1), 1 + hy, "N"); P(X(Q.hx - 1), 2 + hy, "N"); P(X(Q.hx - 2), 2 + hy, "N"); }
  for (let y = Q.fy; y < Q.by; y++) H(X(Q.fx), X(Q.fx + Q.fw), y + hy, "s");
  const ey = Q.ey + hy - (o.up ? 1 : 0);
  P(X(Q.fx + 2), ey, "k"); P(X(Q.fx + 4), ey, "k");
  if (o.smile) P(X(Q.fx + 4), ey + 2, "d");
  // legs
  if (o.sit) {
    const y0 = F - 2;
    H(Q.bx, Q.bx + 4, y0, "J"); H(Q.bx, Q.bx + 4, y0 + 1, "J"); line(g, Q.bx + 5, y0, Q.w - 3, y0 - 3, "J");
    for (let y = y0 - 2; y < F; y++) P(Q.w - 2, y, "K");
    H(Q.w - 2, Q.w - 1, F, "Z"); H(Q.bx, Q.bx + 4, F, "J");
  } else if (o.legs === "tuck") {
    H(Q.bx + 1, Q.bx + 5, Q.ly, "J"); H(Q.bx + 1, Q.bx + 2, Q.ly + 1, "K"); H(Q.bx + 4, Q.bx + 5, Q.ly + 1, "K");
    H(Q.bx + 1, Q.bx + 3, Q.ly + 2, "Z"); H(Q.bx + 4, Q.bx + 6, Q.ly + 2, "Z");
  } else {
    const [a, b] = o.legs || [0, 0];
    H(Q.bx + b1, Q.bx + Q.bw + b1, Q.ly, "J");
    for (let y = Q.ly + 1; y < F; y++) {
      const t = (y - Q.ly) / Q.ll, c = y === Q.ly + 1 ? "J" : "K";
      H(Q.bx + 1 + Math.round(a * t), Q.bx + 2 + Math.round(a * t), y, c); H(Q.bx + 4 + Math.round(b * t), Q.bx + 5 + Math.round(b * t), y, c);
    }
    H(Q.bx + 1 + a, Q.bx + 3 + a, F, "Z"); H(Q.bx + 4 + b, Q.bx + 6 + b, F, "Z");
  }
  // the near arm (the hand ends on HAND[frame])
  const sy = top, kid = Q === QK;
  switch (o.arm) {
    case "up": P(s0, sy, "P"); for (let y = sy - 1; y >= 0; y--) P(s0 + 1, y, "s"); break;
    case "fwd": P(s0, sy, "P"); P(s0 + 1, sy - 1, "s"); P(s0 + 2, sy - 2, "s"); if (!kid) P(s0 + 3, sy - 2, "s"); break;
    case "carry": P(s0, sy + 1, "P"); H(s0 + 1, Q.w - 1, sy + 2, "s"); break;
    case "both": P(s0, sy, "P"); P(Q.bx - 1, sy, "P"); for (let y = sy - 1; y >= 1; y--) { P(s0 + 1, y, "s"); P(Q.bx - 2, y, "s"); } break;
    case "low": for (let y = sy + 1; y <= sy + (kid ? 6 : 8); y++) P(s0 + (y > sy + 3 ? 1 : 0), y, y === sy + 1 ? "P" : "s"); break;
    case "cheek": P(s0, sy, "P"); P(s0 + 1, sy - 1, "s"); P(s0 + 1, sy - 2, "s"); break;
    case "knees": P(s0, sy + 1, "P"); P(s0 + 1, sy + 2, "s"); P(s0 + 2, sy + 3, "s"); break;
    case "out": H(s0, s0 + 1, sy + 1, "s"); P(s0 + 2, sy + 1, "s"); H(Q.bx - 2, Q.bx - 1, sy + 1, "s"); break;
    default: P(s0, sy + 1, "P"); for (let y = sy + 2; y <= sy + (kid ? 4 : 6); y++) P(s0, y, "s");
  }
  return out(g);
}
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 arm up, 8 arm forward at
// head height, 9 tapped (head sunk, a smile), 10 leaning in, 11 carrying,
// 12 both arms up, 13 sitting, 14 bent, a hand low, 15 a hand on the cheek.
const POSES = [{ legs: [-1, 1] }, {}, { legs: [1, -1] }, {}, { legs: "tuck" }, { legs: [-2, 2], arm: "out" }, {}, { arm: "up" }, { arm: "fwd" },
  { sink: 1, smile: 1 }, { lean: 2 }, { arm: "carry" }, { arm: "both", up: 1 }, { sit: 1, low: 0, arm: "knees" }, { lean: 1, low: 2, arm: "low" }, { arm: "cheek" }];
const F = { stand: 6, up: 7, fwd: 8, tapped: 9, lean: 10, carry: 11, arms: 12, sit: 13, bend: 14, cheek: 15 };
const sitLow = (Q) => (Q === QA ? 7 : 5);
const framesOf = (Q, more = {}) => POSES.map((o, i) => figure(Q, { ...o, ...more, ...(i === F.sit ? { low: sitLow(Q) } : {}) }));
const ADULT_A = framesOf(QA, { bun: 1 }), ADULT_B = framesOf(QA), KID = framesOf(QK);
// The near hand per frame (art px of the figure's grid).
const HAND_A = [[10, 13], [10, 13], [10, 13], [10, 13], [10, 13], [12, 8], [10, 13], [11, 0], [13, 5], [10, 13], [11, 13], [13, 9], [11, 1], [12, 17], [12, 17], [11, 5]];
const HAND_K = [[9, 10], [9, 10], [9, 10], [9, 10], [9, 10], [11, 7], [9, 10], [10, 0], [11, 4], [9, 10], [10, 10], [11, 8], [10, 1], [11, 14], [11, 14], [10, 4]];

const NO_SHADES = [F.tapped, F.arms, F.sit, F.bend];

// Props. The hammer, 7 × 8: 0 upright, 1 striking (squashed), 2 lying, 3 and 4 a blue one.
const HEAD = "yrdrdry", HANDLE = Array(5).fill("...y...");
const HAMMER = [[HEAD, HEAD, HEAD, ...HANDLE], [".......", HEAD, HEAD, ...HANDLE], ["....yyy", "....rrr", "....ddd", "yyyyrrr", "....ddd", "....rrr", "....yyy", "......."]];
HAMMER.push(...HAMMER.slice(0, 2).map((f) => f.map((r) => r.replace(/r/g, "u").replace(/d/g, "g"))));
// The leek in flower, 5 × 14: 0 upright, 1 tipped forward.
const LEEK = [
  [".LLL.", "LnLLL", "LLLnL", ".LLL.", "..m..", ...Array(5).fill("..p.."), ".qp..", "..pq.", "..p..", "..p.."],
  (() => { const g = grid(5, 14); line(g, 0, 13, 2, 7, "p"); px(g, 0, 10, "q"); px(g, 2, 9, "q"); px(g, 2, 6, "m"); for (const [x, y] of [[2, 2], [3, 2], [1, 3], [2, 3], [3, 3], [4, 3], [1, 4], [2, 4], [3, 4], [4, 4], [2, 5], [3, 5]]) px(g, x, y, "L"); px(g, 3, 3, "n"); px(g, 2, 4, "n"); return out(g); })(),
];
const SQUEAK = [".kkk.", "k.n.k", ".kkk.", "k.n.k"];
// The paper balloon, 9 × 12: 0 folded, 1 half filled, 2-4 full and lit
// (orange, yellow, blue gores with white).
const BW = [5, 7, 9, 9, 9, 9, 7, 7, 5, 5];
const fullBalloon = (c) => [...BW.map((w) => { const a = (9 - w) / 2; return ".".repeat(a) + Array.from({ length: w }, (_, i) => ((a + i) % 2 ? "n" : c)).join("") + ".".repeat(a); }), "...kFk...", "....E...."];
const BALLOON = [
  [...Array(9).fill("........."), "OOOOOOOOO", "nnnnnnnnn", "OOOOOOOOO"],
  [...Array(4).fill("........."), "..OnO....", ".OnOnOO..", ".OnOnOnO.", "OnOnOnOn.", ".OnOnOnO.", "..OnOnO..", "...kkk...", "........."],
  fullBalloon("O"), fullBalloon("y"), fullBalloon("u"),
];
const LIGHT = ["O", "y"].map((c) => [c.repeat(3), c.repeat(3), c.repeat(3), ".F."]);
// The basil pot (basilPot), 9 × 14: 0 no flag, 1 the folded paper flag, 2 the dome stroked.
const POT = basilPot();
const BUNDLE = [".G.m.G..", "GmGGmGpG", "mGmGGmpm", ".G.mG..."];
const CLAY = [[".OO.", "OOOO", "nnnn", "nknn"], ["....", "nnnk", "nnnn", "n.n."]];

// The cascata, 40 × 26: a clay board, three moss terraces and, on the top
// one, the clay saint (3 × 6 at x 19-21, rows 1-6: hair, face, a red cloak
// on a brown tunic, brown feet; a plain staff at x 22) with his lamb at
// x 15-17. One frame: the figure never changes. No halo, nothing above him.
const TERRACES = [[18, 23, 2, 37], [12, 17, 7, 32], [7, 11, 14, 26]];
const HILL = (() => {
  const g = grid(40, 26);
  hl(g, 0, 39, 24, "T"); hl(g, 0, 39, 25, "t");
  for (const [y0, y1, x0, x1] of TERRACES) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px(g, x, y, y === y0 ? "q" : (x * 3 + y * 5) % 7 === 0 ? "m" : "M");
  const saint = [".a.", ".s.", "rbr", "rbr", "rrr", "b.b"];
  saint.forEach((r, i) => [...r].forEach((c, k) => { if (c !== ".") px(g, 19 + k, 1 + i, c); }));
  for (let y = 1; y <= 6; y++) px(g, 22, y, "a");
  hl(g, 15, 16, 5, "n"); px(g, 17, 5, "k"); px(g, 15, 6, "n"); px(g, 16, 6, "n");
  return out(g);
})();
const overlay = (pts) => dots(blank(40, 26), pts);
const house = (x, y) => [[x + 1, y, "O"], [x + 2, y, "O"], ...[0, 1, 2, 3].flatMap((i) => [[x + i, y + 1, "O"], [x + i, y + 2, "n"], [x + i, y + 3, i === 1 ? "k" : "n"]])];
const HOUSES = overlay([...house(3, 18), ...house(32, 18), ...house(26, 12),
  ...[0, 1, 2, 3].flatMap((i) => [[9 + i, 13, "O"], [9 + i, 14, "n"], [9 + i, 15, "n"], [9 + i, 16, i === 2 ? "k" : "n"]]), [8, 14, "a"], [8, 15, "a"], [8, 16, "a"]]);
const clayMan = (x, y, c) => [[x, y, "s"], [x, y + 1, c], [x + 1, y + 1, c], [x, y + 2, c], [x + 1, y + 2, c], [x, y + 3, "k"], [x + 1, y + 3, "k"]];
const sheep = (x, y) => [[x, y, "n"], [x + 1, y, "k"], [x, y + 1, "n"], [x + 1, y + 1, "n"]];
const FOLK = overlay([...clayMan(9, 19, "u"), ...clayMan(29, 13, "b"), [31, 13, "a"], [31, 14, "a"], [31, 15, "a"], ...sheep(13, 15), ...sheep(15, 15), ...sheep(17, 15),
  [26, 20, "A"], [27, 20, "A"], [28, 20, "A"], [28, 19, "A"], [26, 21, "A"], [28, 21, "A"]]);
const STREAM = [[22, 12], [22, 13], [21, 14], [21, 15], [20, 16], [20, 17], [19, 18], [19, 19], [18, 20], [18, 21]];
const WATER = [0, 1, 2].map((k) => overlay([...STREAM.map(([x, y], i) => [x, y, (i + k) % 3 ? "v" : "g"]),
  ...[12, 13, 14, 15, 16, 17].flatMap((x) => [[x, 22, x === 12 + k * 2 ? "n" : "v"], [x, 23, "v"]])]));
const LAMP = [".F.", ".E.", "TTT", "TTt", ".t."];

// The small herb fire, 16 × 10: 0 the laid heap, 1-3 low flames, 4 embers,
// 5 dying, 6 ash. Rows 0-3 stay empty in every frame.
const FIRE_STATES = { laid: 0, flames: [1, 3], embers: 4, dying: 5, ash: 6 };
const isFlame = (f) => f != null && !!emberSteps(FIRE_STATES, f);
const HEAP = (() => {
  const g = grid(16, 10);
  line(g, 2, 9, 13, 8, "a"); line(g, 3, 8, 12, 9, "a"); line(g, 4, 9, 11, 9, "a");
  for (const [y, x0, x1] of [[5, 6, 9], [6, 4, 11], [7, 3, 12], [8, 3, 12]]) for (let x = x0; x <= x1; x++) if ((x + y) % 3) px(g, x, y, (x * 2 + y) % 5 ? "G" : "m");
  return out(g);
})();
function flames(lean) {
  const g = HEAP.map((r) => [...r]);
  for (const cx of [6, 10]) [1, 1, 2, 2, 3].forEach((w, i) => {
    const y = 4 + i, x0 = cx - Math.floor(w / 2) + Math.round((lean * (4 - i)) / 3);
    for (let k = 0; k < w; k++) g[y][x0 + k] = i < 2 || (k > 0 && k < w - 1) ? "F" : "E";
  });
  return g.map((r) => r.join(""));
}
function bed(n) {
  const g = grid(16, 10);
  [[7, 5, 10], [8, 3, 12], [9, 2, 13]].forEach(([y, x0, x1]) => { for (let x = x0; x <= x1; x++) px(g, x, y, x === x0 || x === x1 ? "A" : n < 0 ? ((x * 7 + y * 3) % 5 ? "E" : "F") : (x + y) % 3 ? "A" : "H"); });
  if (n < 0) { px(g, 1, 9, "G"); px(g, 14, 9, "G"); }
  [[5, 8], [8, 9], [10, 8], [7, 7]].slice(0, Math.max(0, n)).forEach(([x, y]) => px(g, x, y, "E"));
  return out(g);
}
const FIRE = [HEAP, flames(-1), flames(0), flames(1), bed(-1), bed(4), bed(0)];

const art = (frames, o) => ({ frames, pal: SJ_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  revA: art(ADULT_A, { pal: PALS.revA }), revB: art(ADULT_B, { pal: PALS.revB }), kidA: art(KID, { pal: PALS.kidA }), kidB: art(KID, { pal: PALS.kidB }),
  revSnow: over(snowTop(ADULT_A, { rel: true })), kidSnow: over(snowTop(KID, { rel: true })),
  revShades: over(shadesOn(ADULT_A, shadesAt(NO_SHADES))), kidShades: over(shadesOn(KID, shadesAt(NO_SHADES))),
  hammer: art(HAMMER), leek: art(LEEK), squeak: over([SQUEAK]), balloon: art(BALLOON), light: art(LIGHT), pot: art(POT), bundle: art([BUNDLE]), clay: art(CLAY),
  hill: art([HILL]), houses: over([HOUSES]), folk: over([FOLK]), water: over(WATER), lamp: art([LAMP]), fire: art(FIRE),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const WET = (f) => f === "rain" || f === "storm" || f === "exceptional"; // nothing is lit
// The cell of the part × phase table: 0 the small hours, 1-5 dawn to night (cell).
const dayOf = (ctx) => (ctx.part === "lead" ? -1 : ctx.part === "day" && ctx.dayIndex !== 1 ? 0 : 1);
const TABLE = {
  "-1": ["lamp", "moss", "casas", "figuras", "agua", "vespera"],
  0: ["lamp", "ervas", "feira", "toques", "manjerico", "noite"],
  1: ["madrugada", "nascer", "manha", "visita", "casa", "depois"],
};
const sceneOf = (ctx) => TABLE[dayOf(ctx)][cell(ctx)];
// The hill's stage (0 bare, 1 houses, 2 figures, 3 water) at the end of the
// scene; stage0At: at its start (the lead-up adds one in the morning,
// afternoon and dusk).
const stageAt = (ctx) => (dayOf(ctx) >= 0 ? 3 : [0, 0, 1, 2, 3, 3][cell(ctx)]);
const stage0At = (ctx) => (dayOf(ctx) >= 0 ? 3 : [0, 0, 0, 1, 2, 3][cell(ctx)]);
// The basil pots at the start: { n, f } (f 0 without the flag, 1 with it).
function potsAt(ctx) {
  const c = cell(ctx), d = dayOf(ctx);
  if (d < 0) return c === 4 ? { n: 2, f: 0 } : c === 5 ? { n: 2, f: 1 } : { n: 0, f: 0 };
  if (d === 0) return { n: c === 2 ? 2 : 3, f: 1 };
  return { n: c === 5 ? 2 : 3, f: 1 };
}
// The fire's frame at the start of a sequence (null: no fire).
function fireAt(ctx) {
  const c = cell(ctx), d = dayOf(ctx), wet = WET(ctx.family);
  if (d < 0) return null;
  if (d === 0) return c === 0 ? null : c === 5 && !wet ? FIRE_STATES.embers : FIRE_STATES.laid;
  if (c <= 1) return wet ? FIRE_STATES.laid : FIRE_STATES.dying;
  return c === 2 ? (wet ? FIRE_STATES.laid : FIRE_STATES.ash) : null;
}
// The sky lights: { far, launch } (only by real wind in a dry sky, on the night).
function balloonsOf(ctx, narrow) {
  const w = windOf(ctx), c = cell(ctx), d = dayOf(ctx);
  if (ctx.part !== "day" || !["clear", "partly", "cloudy", "fog"].includes(ctx.family) || (w !== 1 && w !== 2)) return { far: 0, launch: false };
  let far = d === 0 && c === 4 ? 2 : d === 0 && c === 5 ? (narrow === true ? 3 : 4) : d === 1 && c === 0 ? 2 : 0;
  if (w === 2) far = Math.ceil(far / 2);
  if (ctx.family === "fog") far = Math.min(far, 3);
  return { far, launch: far > 0 && w === 1 && ctx.band !== "hot" };
}
// The water of the night at dawn on the 24th.
const dawnWater = (ctx) => (["clear", "partly", "cloudy", "fog"].includes(ctx.family) ? "dew" : ctx.family === "rain" || ctx.family === "storm" ? "rain" : ctx.family === "snow" ? "snow" : null);
const tapAt = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? "umbrella" : "head");
function plan(ctx, seq = 0, narrow = false) {
  const f = ctx.family, hot = ctx.band === "hot", fireF = fireAt(ctx), b = balloonsOf(ctx, narrow), dark = ctx.phase === "dusk" || ctx.phase === "night";
  const glow = fireF == null ? 0 : Math.round((hot ? 40 : fireF === FIRE_STATES.dying || !dark ? 30 : 44) * (f === "snow" ? 0.8 : f === "fog" ? 1.3 : 1));
  return {
    scene: sceneOf(ctx), stage: stageAt(ctx), stage0: stage0At(ctx), pots: potsAt(ctx), fireF, scale: hot ? 0.7 : 1, glow,
    back: hot ? 14 : ctx.band === "warm" ? 8 : 0, room: tapAt(ctx) === "umbrella" ? 82 : 72, far: b.far, launch: b.launch, wind: windOf(ctx),
    light: !WET(f), feed: !WET(f), jump: !WILD(f) && !isFlame(fireF), wild: WILD(f), tapAt: tapAt(ctx), water: dawnWater(ctx),
    sunrise: dayOf(ctx) === 1 && ctx.phase === "dawn" && (f === "clear" || f === "partly"),
    lamp: ctx.phase === "night" || (ctx.phase === "dusk" && dayOf(ctx) >= 0) || f === "fog", warm: ctx.band === "freezing" || ctx.band === "cold", snow: f === "snow",
  };
}
// A sky light's path: u (0 off the left … 1 off the right), yv (vh) easing up to top.
const WINDS = { 1: { drift: [0.18, 0.3], ms: [14000, 18000], top: [22, 32] }, 2: { drift: [0.9, 0.9], ms: [9000, 11000], top: [34, 46] } };
const lightPath = (u0, y0, wind, dir, top, drift) => (t) => ({
  u: u0 + dir * drift * t + (wind === 1 ? 0.012 * Math.sin(4 * Math.PI * t) : 0),
  yv: y0 - (y0 - top) * (1 - (1 - t) ** 2),
});

// ---- small pieces
const between = ([a, b]) => a + Math.random() * (b - a);

// ---- the cascata (one per window; it never moves)
const LX = 74, LY = 36;
function layHill(run, S, st, card, P) {
  const sp = S.hill;
  st.hillEl = card.el;
  st.hill = run.decorate({
    id: "cascata", zone: "centre-top", at: card.width >= 300 ? 0.3 : 0.5, w: sp.w, h: sp.h, inset: 6, sink: 2,
    data: { stage: P.stage0, lamp: P.lamp }, pick: onCardEl(card.el), grow: (b) => fadeIn(b, 1500), leave: fadeOut,
    draw: (box) => {
      const d = box.data;
      let h = `<div class="sj-glow" style="position:absolute;inset:0;opacity:${d.lamp ? 1 : 0}">${glowHtml(34, LX + 5, LY + 3)}</div>${frameHtml(sp, 0, 0, 0, { attrs: "data-hill" })}`;
      ["houses", "folk", "water"].forEach((n, i) => { if (d.stage > i) h += frameHtml(S[n], 0, 2, 2, { attrs: `data-ov="${n}"` }); });
      box.el.innerHTML = h + frameHtml(S.lamp, 0, LX, LY, { cls: "sj-lamp", style: `opacity:${d.lamp ? 1 : 0}` });
      if (d.stage >= 3) run.loop(box.el.querySelector('[data-ov="water"] img'), S.water.w, 1350, 3);
    },
  });
}
// The next overlay fades in over 1.5 s; the lamp and its glow over 2 s.
function setStage(run, st, n) {
  const d = st.hill;
  if (!d || d.dead || d.data.stage >= n) return;
  d.data.stage = n;
  DECOR.redraw(d);
  const b = firstBox(d), el = b && b.el.querySelector(`[data-ov="${["houses", "folk", "water"][n - 1]}"]`);
  if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1500, easing: "ease-out" });
}
function setLamp(run, st, on) {
  const d = st.hill;
  if (!d || d.dead || d.data.lamp === on) return;
  d.data.lamp = on;
  const b = firstBox(d);
  if (b) for (const el of b.el.querySelectorAll(".sj-glow, .sj-lamp")) run.fx(el, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: 2000, fill: "forwards" });
}
const hillX = (st) => { const b = firstBox(st.hill); return b ? b.x + b.w / 2 : null; };
// A card whose top runs across the hill's height (a short card just above
// it): nobody stands or walks there, so nothing comes near the saint.
function overHill(st, c) {
  const b = firstBox(st.hill);
  return !!b && c.el !== st.hillEl && c.l < b.x + b.w + 16 && c.r > b.x - 16 && c.top > b.y - 2 && c.top < b.y + 72;
}

// ---- the herb fire (the embers family) and the pots (the spots family)
const FW = 76, FH = 46;
function layFire(run, S, st, card, P) {
  st.fireEl = card.el;
  st.fire = emberFire(run, card, {
    id: "fogueira", sprite: S.fire, frames: FIRE_STATES, lit: FIRE, state: P.fireF, scale: P.scale, glow: P.glow,
    at: 0.55, w: FW, h: FH, inset: 6, sink: 2, grow: (b) => fadeIn(b, 1500), leave: fadeOut, lean: (c) => st.dir * EMBER_LEAN[windOf(c)],
    data: { pot: false, flip: Math.random() < 0.5 },
    more: (box) => (box.data.pot ? frameHtml(S.pot, 1, box.data.flip ? 0 : FW - S.pot.w, FH - S.pot.h) : ""),
  });
}
const fireX = (st) => { const b = firstBox(st.fire); return b ? b.x + FW / 2 : null; };
const rank = (f) => (isFlame(f) ? 1 : f);
// A pot at one end of a card, or the nearest place that covers least of the
// card above (quietFrac, #81).
function layPots(run, S, st, n, f) {
  const own = ownCard(run), up = S.pot.h - 2, spot = { w: S.pot.w, up };
  const cards = blankFirst(byTop(DECOR.forDecor(run.owner), (c) => c.el !== st.hillEl && c.el !== st.fireEl && c.el !== own && c.width >= 110), spot).slice(0, n);
  if (cards.length) st.pots = cardSpots(run, "sills", cards.map((c) => ({ el: c.el, frac: quietFrac(c, Math.random() < 0.5 ? 0.12 : 0.88, S.pot.w, up), frame: f })), { h: S.pot.h, sprite: () => S.pot });
}
const spotsOf = (st) => (st.pots && !st.pots.dead ? st.pots.data.spots : []);
function setup(run, S, ctx, P, st) {
  const own = ownCard(run);
  if (!st.hill || st.hill.dead) {
    // wide enough for the cast to stand beside it (at 0.3), if there is one
    // and a blank spot above it for the cascata (#80, #81)
    const all = DECOR.forDecor(run.owner), opt = { room: P.room, own, spot: { zone: "centre-top", w: S.hill.w, h: S.hill.h, inset: 6, sink: 2 } };
    const card = pickCard(all.filter((c) => c.room >= P.room), 260, opt) || pickCard(all, 170, opt);
    if (card) layHill(run, S, st, card, P);
  } else {
    setStage(run, st, P.stage0);
    if (P.lamp || /^(dawn|morning|afternoon)$/.test(ctx.phase)) setLamp(run, st, P.lamp);
  }
  if (P.fireF == null) {
    if (st.fire && !st.fire.dead) DECOR.retire(st.fire);
    st.fire = null;
  } else if (!st.fire || st.fire.dead) {
    const all = DECOR.forPass(run.owner), opt = { room: P.room, own, avoid: [st.hillEl], spot: { zone: "centre-top", w: FW, h: FH, inset: 6, sink: 2 } };
    const card = pickCard(all.filter((c) => !overHill(st, c)), 170, opt) || pickCard(all, 170, opt);
    if (card) layFire(run, S, st, card, P);
  } else {
    const d = st.fire;
    if (d.data.scale !== P.scale || d.data.glow !== P.glow) { d.data.scale = P.scale; d.data.glow = P.glow; DECOR.redraw(d); }
    if (rank(P.fireF) > rank(d.data.f)) emberSet(run, d, P.fireF);
  }
  // carried home on the 24th: they do not come back
  if (P.pots.n && !st.potsGone && (!st.pots || st.pots.dead)) layPots(run, S, st, P.pots.n, P.pots.f);
  else for (const s of spotsOf(st)) if (s.frame < P.pots.f) spotFrame(st.pots, s, P.pots.f);
}

// ---- the cast
const ADULT_UMB = [4, -12], KID_UMB = [3, -17];
// What a hand holds: the sprite, and the point of the picture in the hand
// (a carried thing rests on the forearms, frame 11's hand).
const GRIP = { hammer: [9, 16], leek: [7, 27] };
// How far a held thing reaches above the frame raised in the hand (px; 10
// more on an umbrella's top): declared on the actor, and P.room is its card's.
const REACH = { hammer: 16, leek: 24, balloon: 18 };
// data-sf-actor names, written out for the self-test's conformance check
const NAMES = { reveller: { name: "reveller" }, kid: { name: "kid" } };
function member(X, spec) {
  const { C, S, run, look } = X, kid = spec.k.startsWith("kid"), k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[spec.k], (kid ? NAMES.kid : NAMES.reveller).name, { speed: 62 * k, cycle: 480 / k, dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: kid ? KID_UMB : ADULT_UMB, strips: { snow: kid ? S.kidSnow : S.revSnow, shades: kid ? S.kidShades : S.revShades }, glow: 80, mouth: kid ? [6, 10] : [8, 12] }) });
  a.kid = kid;
  const m = { ...spec, a, f: F.stand, X };
  if (spec.h) give(m, ...spec.h);
  return m;
}
function give(m, what, f = 0) {
  const sp = m.X.S[what];
  drop(m);
  m.a.el.fl.insertAdjacentHTML("beforeend", frameHtml(sp, f, 0, 0, { attrs: `data-look="${what}"` }));
  m.held = { el: m.a.el.fl.lastElementChild, sp, what, f, dy: 0 };
  const r = (REACH[what] || 0) + (m.X.P.tapAt === "umbrella" ? 10 : 0), ds = m.a.el.dataset;
  if (r > (+ds.sfReach || 0)) ds.sfReach = String(r);
  place(m);
  return m.held;
}
const drop = (m) => { if (m.held) { m.held.el.remove(); m.held = null; } };
function setHeld(m, f, dy = 0) {
  if (!m.held) return;
  m.held.f = f;
  m.held.dy = dy;
  setFrame(m.held.el, m.held.sp, f);
  place(m);
}
function place(m) {
  const h = m.held;
  if (!h) return;
  const carried = !GRIP[h.what] || (h.what === "hammer" && h.f === 2), up = carried && m.f === F.arms, f = up ? F.arms : carried ? F.carry : m.f < 0 ? 0 : m.f;
  const [hx, hy] = (m.a.kid ? HAND_K : HAND_A)[f], X = (hx + 1) * 2 + 1, Y = (hy + 1) * 2 + 1;
  const [gx, gy] = up ? [h.sp.w / 2, h.sp.h - 2] : carried ? [h.sp.w - 8, h.sp.h - 6] : GRIP[h.what];
  h.el.style.left = `${X - gx}px`;
  h.el.style.top = `${Y - gy + h.dy}px`;
}
// A pose (frame, facing) with what the hand holds put back in it (no one: nothing).
function po(X, m, f, d) {
  if (!m) return;
  X.C.pose(m.a, f, d != null ? d : m.a.d);
  m.f = f;
  place(m);
}
const hold = async (X, list, ms) => { list.forEach(([m, f, d]) => po(X, m, f, d)); return $(X.C.wait(ms)); };
// Walk on the scene's leg to x (standing after).
async function walk(X, m, x, k = 1) {
  const L = X.L, to = L ? onLeg(L, x) : x;
  await $(X.C.walk(m.a, L, to, m.a.speed * k));
  m.f = F.stand;
  place(m);
  return true;
}
// a steps up to b (gap px), on a's side of b, or behind b (the same facing).
async function near(X, a, b, gap, behind) {
  const s = behind ? -b.a.d : Math.sign(a.a.x - b.a.x) || -b.a.d;
  if (Math.abs(a.a.x - (b.a.x + s * gap)) > 3) await walk(X, a, b.a.x + s * gap);
  po(X, a, F.stand, -s);
  return true;
}
const topOf = (m) => m.a.y - m.a.h + 2;
// A point of the held picture (fx, fy: its fractions) on the screen, from its inline place (no layout read).
const heldAt = (m, fx, fy) => { const h = m.held; return onActor(m.a, [parseFloat(h.el.style.left) + h.sp.w * fx, parseFloat(h.el.style.top) + h.sp.h * fy]); };
function squeak(X, x, y) {
  rise(X.run, X.run.stage, X.S.squeak, x, Math.max(y, KEEP.y + 24), { up: 12, ms: 900, dx: 0 });
}
// The tap (1.6 s): wind-up, a soft tap on the top of the head (or on the
// umbrella in rain), a squeak from the hammer, the tapped one ducks and smiles.
async function tap(X, a, b, slow) {
  const { C, P } = X, d = Math.sign(b.a.x - a.a.x) || a.a.d, h = a.held, ham = h && h.what === "hammer";
  const up = a.a.kid && !b.a.kid, low = !a.a.kid && b.a.kid, f0 = h ? h.f : 0;
  await hold(X, [[a, F.up, d]], slow ? 500 : 300);
  const umb = P.tapAt === "umbrella" ? -10 : 0;
  if (h) setHeld(a, ham ? f0 + 1 : 1, umb);
  po(X, a, up ? F.up : low ? F.bend : F.fwd, d);
  po(X, b, F.tapped);
  if (h) {
    const r = heldAt(a, 0.5, 0);
    if (ham) squeak(X, r.x, Math.min(r.y, topOf(b) + umb) - 2);
    if (P.snow) puff(X.run, b.a.x, topOf(b) + 2, { n: 3, spread: 10 });
  }
  await $(C.wait(500));
  if (h) setHeld(a, f0);
  po(X, a, F.stand);
  po(X, b, F.stand);
  return $(C.wait(300));
}
// The leek held out to be smelled, a sniff, a start, then the tap.
async function sniff(X, a, b) {
  const d = Math.sign(b.a.x - a.a.x) || a.a.d;
  if (a.held) setHeld(a, 1);
  po(X, a, F.fwd, d);
  await hold(X, [[b, F.lean, -d]], 700);
  await hold(X, [[b, F.tapped, -d]], 400);
  if (a.held) setHeld(a, 0);
  return tap(X, a, b);
}
// The squeak tried on one's own palm.
async function tryIt(X, m) {
  setHeld(m, m.held.f + 1);
  po(X, m, F.fwd);
  const r = heldAt(m, 0.5, 0);
  squeak(X, r.x, r.y - 2);
  await $(X.C.wait(500));
  setHeld(m, m.held.f - 1);
  po(X, m, F.stand);
  return true;
}

// ---- the sky lights (fixed to the screen; the real wind's strength)
function skyLight(X, o) {
  const { run, S, P, st } = X, cfg = WINDS[P.wind];
  if (!cfg) return Promise.resolve(true);
  const sp = o.sp || S.light, dir = st.dir, ms = Math.round(between(cfg.ms)), drift = between(cfg.drift);
  const top = Math.max((100 * (KEEP.y + 30)) / innerHeight, between(cfg.top));
  const u0 = o.u0 != null ? o.u0 : P.wind === 2 ? (dir > 0 ? between([0.02, 0.3]) : between([0.7, 0.98])) : between([0.12, 0.88]);
  const y0 = o.y0 != null ? o.y0 : between([62, 86]), size = Math.round((o.sp ? 40 : 22) * (X.ctx.family === "fog" ? 1.3 : 1));
  const p = flyby(run, { sprite: sp, name: "balloon", dir: 1, ms, slope: () => 0, path: lightPath(u0, Math.max(y0, top + 4), P.wind, dir, top, drift), glow: { size, x: sp.w / 2, y: sp.h * 0.75 } });
  const el = actorNamed(run, "balloon");
  if (el) {
    el.querySelector("img.st").style.transform = `translateX(${-(o.f || 0) * sp.w}px)`;
    const k = [{ opacity: o.fadeIn === false ? 1 : 0 }, { opacity: 1, offset: o.fadeIn === false ? 0.01 : Math.min(0.3, 2000 / ms) }];
    if (P.wind === 1) k.push({ opacity: 1, offset: 1 - 3000 / ms });
    k.push({ opacity: P.wind === 1 ? 0 : 1 });
    run.fx(el, k, { duration: ms, fill: "forwards" });
  }
  return p;
}
function farLights(X, n) {
  for (let i = 0; i < n; i++) X.lights.push(X.run.sleep(Math.random() * 6000).then((ok) => ok && skyLight(X, { f: Math.floor(Math.random() * 2) })));
}
// The launch (about 7 s): a grown-up fills and lights a balloon, raises it,
// and it rises from exactly where it was; the child watches and points.
async function launch(X, a, kid) {
  const { run, C, S } = X;
  if (kid) po(X, kid, F.stand, Math.sign(a.a.x - kid.a.x) || kid.a.d);
  const h = give(a, "balloon", 0), colour = 2 + Math.floor(Math.random() * 3);
  po(X, a, F.carry);
  await $(C.wait(600));
  for (const f of [1, colour]) {
    const nu = frameEl(S.balloon, f, 0, 0, { style: "opacity:0" });
    h.el.appendChild(nu);
    if (f > 1) nu.insertAdjacentHTML("afterbegin", glowHtml(40, S.balloon.w / 2, S.balloon.h * 0.75));
    await $(C.move(nu, [{ opacity: 0 }, { opacity: 1 }], 1200, "ease-in-out"));
    setFrame(h.el, S.balloon, f);
    if (f === 1) nu.remove();
  }
  po(X, a, F.arms);
  if (kid) po(X, kid, F.up);
  await $(C.wait(700));
  if (run.calm()) {
    const r = heldAt(a, 0.5, 0.5), w = S.balloon.w;
    drop(a);
    X.lights.push(skyLight(X, { sp: S.balloon, f: colour, fadeIn: false, u0: (r.x + w / 2) / (innerWidth + w), y0: (100 * r.y) / innerHeight }));
  } else {
    await C.move(h.el, [{ opacity: 1 }, { opacity: 0 }], 600);
    drop(a);
  }
  return hold(X, [[a, F.arms]], 1500);
}

// ---- where a scene stands: a route ending on its card, the cast at its places
// target: "hill" | "fire" | "pot" | "free" (a card with no pot) | "sit".
// room: px above the card for the cast and what they raise (P.room).
function targetOf(run, st, where, room) {
  const own = ownCard(run), pass = DECOR.forPass(run.owner).filter((c) => c.el !== own && c.room >= room && !overHill(st, c));
  const byW = (ok) => blankFirst(pass.filter(ok).sort((a, b) => b.width - a.width), { w: 140, up: room })[0] || null; // the widest, one with a blank spot above it for the cast first
  const notHill = (c) => c.el !== st.hillEl, potEls = new Set(spotsOf(st).map((s) => s.el));
  if (where === "hill") return pass.find((c) => c.el === st.hillEl) && hillX(st) != null ? { el: st.hillEl, cx: hillX(st) } : null;
  if (where === "fire" && st.fire && fireX(st) != null && pass.find((c) => c.el === st.fireEl)) return { el: st.fireEl, cx: fireX(st), fire: true };
  if (where === "pot") for (const s of spotsOf(st)) if (s.cx != null && pass.find((c) => c.el === s.el)) return { el: s.el, cx: s.cx, spot: s };
  const c = where === "free" ? byW((q) => notHill(q) && !potEls.has(q.el) && q.el !== st.fireEl) || byW(notHill)
    : where === "sit" ? byW((q) => notHill(q) && q.el !== st.fireEl) || byW(notHill) : byW(notHill);
  return c ? { el: c.el, cx: c.left + c.width / 2 } : null;
}
// A scene: the cast walks to its places on the target card (spec.at px
// before or after its centre, along the way they came), act(X, M) plays,
// they leave (back the way they came, or on: spec.out 1). No cards: a stroll.
// At the hill they come from its roomier side and stand there; who has no
// room on that side stays away (M[i] null).
async function scene(X0, where, specs, act) {
  const { run, st, look, P } = X0, T = targetOf(run, st, where, P.room);
  if (!T) return stroll(X0);
  const cards = DECOR.forPass(run.owner).filter((c) => c.el === T.el || (c.el !== st.hillEl && !overHill(st, c)));
  const tc = cards.find((c) => c.el === T.el), hill = T.el === st.hillEl, r = hill ? (tc.r - T.cx > T.cx - tc.l ? 1 : -1) : 0;
  const side = hill ? -r : X0.side, o = { side, cards, max: 3, room: P.room }, ok = (k) => k >= 0 && (!hill || legDir(legs[k]) === side);
  let legs = routeVia(run, { ...o, want: new Set([T.el]) }), k = legOnCard(legs, T.el);
  if (!ok(k)) { legs = routeVia(run, { ...o, start: T.el }); k = legOnCard(legs, T.el); }
  if (!ok(k)) return stroll(X0);
  const k0 = look.hurry ? LOOKS.HURRY : 1, space = hill ? (r > 0 ? tc.r : tc.l) * r - T.cx * r - 26 : Infinity;
  return castPass(run, { side, legs: legs.slice(0, k + 1), stand: F.stand, speed: 62 * k0, cycle: 480 / k0 }, async (C, legs) => {
    const L = legs[k], d = legDir(L), X = { ...X0, C, legs, L, T, d, side }, b = T.fire ? X.P.back : 0;
    if (T.fire) stretchLeg(L, T.cx - d * (100 + b), T.cx + d * (70 + b));
    if (hill) stretchLeg(L, T.cx - d * space, T.cx - d * 40);
    const M = X.M = specs.map((s, i) => {
      if (i && Math.abs(s.at) > space + 4) return null;
      const m = member(X, s);
      m.x = onLeg(L, T.cx + d * (s.at + (T.fire ? Math.sign(s.at) * b : 0)));
      m.face = s.face != null ? s.face * d : d;
      m.out = s.out ? d : -d;
      return m;
    });
    // the one slip on ice, on a leg before the scene's
    const slip = (m, g) => look.slip && g < k && !X.slipped && (X.slipped = true), on = M.filter(Boolean);
    const go = (m, i) => C.wait(i * 1100).then(async (ok) => {
      if (!ok || !(await walkRoute(C, legs, m, k, m.x, { slip }))) return false;
      po(X, m, m.f = F.stand, m.face);
      return true;
    });
    try {
      if (!(await Promise.all(on.map(go))).every(Boolean)) return;
      if ((await act(X, M)) === false) return;
      await Promise.all(on.map((m, i) => C.wait(i * 250).then((ok) => ok && C.exit(m.a, m.out))));
    } catch (e) { if (e !== STOP) throw e; }
  });
}
// No cards: a grown-up with the leek and a child with the hammer stroll in
// along the bottom, stop half-way, tap and sniff, and stroll off; on the 22nd
// the grown-up carries a clay house, the child looks at it.
function stroll(X0) {
  const { run, side } = X0, lead = dayOf(X0.ctx) < 0;
  return castPass(run, { side, legs: null, stand: F.stand }, async (C) => {
    const X = { ...X0, C, L: null }, y = innerHeight - 2, mid = innerWidth / 2;
    const a = member(X, { k: "revA", h: lead ? ["clay", 0] : ["leek"] }), kid = member(X, { k: "kidA", h: !lead && ["hammer"] });
    C.place(a.a, side > 0 ? -30 : innerWidth + 30, y, side);
    C.place(kid.a, side > 0 ? -70 : innerWidth + 70, y, side);
    try {
      await Promise.all([walk(X, a, mid), walk(X, kid, mid - side * 14)]);
      po(X, a, F.stand, side);
      if (lead) await hold(X, [[kid, F.lean, side]], 1200);
      else {
        await tap(X, kid, a);
        await near(X, a, kid, 22);
        await sniff(X, a, kid);
      }
      await Promise.all([a, kid].map((m) => walk(X, m, side > 0 ? innerWidth + 40 : -40)));
    } catch (e) { if (e !== STOP) throw e; }
  });
}

// ---- the scenes: [where, the cast, what they do]
const grown = (X) => (X.seq % 2 ? "revA" : "revB");
const look2 = (X, m, ms) => hold(X, [[m, F.lean]], ms).then(() => hold(X, [[m, F.stand]], 400));
// The lead-up's carrying beats: each bends at the hill's foot, the prop
// leaves the hands; on the second the overlay comes.
async function build(X, M, stage) {
  for (const m of M.filter(Boolean)) {
    await hold(X, [[m, F.bend]], 600);
    drop(m);
    po(X, m, F.stand);
  }
  setStage(X.run, X.st, stage);
  await $(X.C.wait(900));
  return true;
}
async function stroke(X, m, s) {
  await hold(X, [[m, F.bend]], 300);
  if (s) spotFrame(X.st.pots, s, 2);
  await $(X.C.wait(500));
  if (s) spotFrame(X.st.pots, s, 1);
  return hold(X, [[m, F.cheek]], 700).then(() => hold(X, [[m, F.stand]], 300));
}
async function salto(X, a, b, kid) {
  const { C, st, P, run, T, d } = X;
  if (P.feed && st.fire) {
    await hold(X, [[a, F.bend, d]], 700);
    await emberSet(run, st.fire, "flames");
    const fx = fireX(st), fb = firstBox(st.fire);
    if (fx != null && fb) for (let i = 0; i < 3; i++) run.later(i * 900, () => puff(run, fx, fb.y + FH - 18, { n: 3, spread: 10, colour: EMBER.H, dy: -10, parent: st.fire.g }));
    po(X, a, F.stand);
    await $(C.wait(4000));
    await emberSet(run, st.fire, "embers");
  }
  if (!P.jump || !st.fire || isFlame(st.fire.data.f)) return true;
  const b0 = P.back, from = T.cx - d * (24 + b0);
  await walk(X, kid, kid.a.x - d * 50);
  await walk(X, kid, from, 1.6);
  await $(C.jump(kid.a, onLeg(X.L, T.cx + d * (26 + b0)), X.L.y, 28, 4, 700));
  C.land(kid.a, X.L);
  kid.out = d;
  return hold(X, [[kid, F.arms, d], [a, F.up], [b, F.up]], 600);
}
const SCENES = {
  // Night: a look at the hill by its lamp.
  lamp: ["hill", (X) => [{ k: grown(X), at: -60 }], (X, [a]) => look2(X, a, 1200)],
  moss: ["hill", () => [{ k: "revA", at: -60 }, { k: "kidA", at: -88 }], async (X, [a, kid]) => {
    await hold(X, [[a, F.bend], [kid, F.lean]], 500);
    await hold(X, [[a, F.stand]], 300);
    await hold(X, [[a, F.bend]], 500);
    return hold(X, [[a, F.stand], [kid, F.stand]], 400);
  }],
  casas: ["hill", (X) => [{ k: "kidA", at: -60, h: ["clay", 0] }, { k: grown(X), at: -86, h: ["clay", 0] }], async (X, M) => {
    await build(X, M, 1);
    return hold(X, [[M[0], F.arms]], 600);
  }],
  figuras: ["hill", (X) => [{ k: "kidB", at: -60, h: ["clay", 1] }, { k: grown(X), at: -86, h: ["clay", 1] }], async (X, M) => {
    await build(X, M, 2);
    await hold(X, [[M[0], F.fwd]], 800);
    nod(X.run, M[1] && M[1].a, 500);
    return hold(X, [[M[0], F.stand]], 600);
  }],
  agua: ["hill", () => [{ k: "revB", at: -60 }, { k: "kidA", at: -86 }, { k: "revA", at: -112 }], async (X, [b, kid, a]) => {
    await hold(X, [[b, F.bend]], 900);
    setStage(X.run, X.st, 3);
    setLamp(X.run, X.st, true);
    await hold(X, [[b, F.stand], [kid, F.arms]], 500);
    await hold(X, [[kid, F.stand], [a, F.bend]], 600);
    for (const s of spotsOf(X.st)) if (s.frame < 1) spotFrame(X.st.pots, s, 1);
    return hold(X, [[a, F.stand]], 800);
  }],
  vespera: ["hill", (X) => [{ k: "kidB", at: -60, face: -1, h: ["hammer", 0] }, { k: grown(X), at: -88 }], async (X, [kid, a]) => {
    await hold(X, [[a, F.lean]], 800);
    po(X, a, F.stand);
    await tryIt(X, kid);
    nod(X.run, a && a.a, 500);
    return $(X.C.wait(700));
  }],
  ervas: ["fire", () => [{ k: "revA", at: -30, h: ["bundle"] }, { k: "kidA", at: -58, h: ["bundle"] }], async (X, [a, kid]) => {
    await hold(X, [[a, F.bend]], 700);
    drop(a);
    await hold(X, [[a, F.stand], [kid, F.lean]], 800);
    await walk(X, kid, X.T.cx - X.d * 34);
    await hold(X, [[kid, F.bend]], 600);
    drop(kid);
    return hold(X, [[kid, F.stand]], 500);
  }],
  // a third pot is brought (none once there are three)
  feira: ["free", (X) => [{ k: "revB", at: 0, h: spotsOf(X.st).length < 3 && ["pot", 1] }, { k: "kidB", at: -46, h: ["hammer", 3] }], async (X, [b, kid]) => {
    const { C, st, S, d, run, T } = X;
    await near(X, kid, b, 10, true);
    await tap(X, kid, b);
    await hold(X, [[b, F.tapped, -d]], 600);
    if (!b.held) return hold(X, [[b, F.stand]], 600);
    await hold(X, [[b, F.bend, d]], 600);
    const c = DECOR.forDecor(run.owner).find((q) => q.el === T.el);
    drop(b);
    let s = null;
    if (c && spotsOf(st).length < 3 && !spotsOf(st).some((q) => q.el === c.el)) {
      s = { el: c.el, frac: Math.max(0, Math.min(1, (b.a.x + d * 18 - c.left - 6 - S.pot.w / 2) / Math.max(1, c.width - 12 - S.pot.w))), frame: 1 };
      if (st.pots && !st.pots.dead) { st.pots.data.spots.push(s); DECOR.redraw(st.pots); } else st.pots = cardSpots(run, "sills", [s], { h: S.pot.h, sprite: () => S.pot });
    }
    await stroke(X, b, s);
    return C.wait(300);
  }],
  toques: ["fire", () => [{ k: "revA", at: -34, face: -1, h: ["leek"] }, { k: "revB", at: -64, h: ["hammer", 0] }, { k: "kidA", at: -94, h: ["hammer", 3] }], async (X, [a, b, kid]) => {
    await tap(X, b, a);
    await sniff(X, a, b);
    await near(X, kid, b, 10, true);
    await tap(X, kid, b);
    await walk(X, b, kid.a.x - X.d * 28);
    po(X, b, F.stand, X.d);
    await near(X, a, kid, 22);
    return tap(X, a, kid);
  }],
  manjerico: ["fire", () => [{ k: "revA", at: -32 }, { k: "revB", at: -62, h: ["pot", 1] }, { k: "kidA", at: -92 }], async (X, [a, b, kid]) => {
    const { C, st, P, run, d, T } = X;
    po(X, a, F.stand, -d);
    await near(X, b, a, 22);
    await hold(X, [[b, F.fwd]], 600);
    drop(b);
    give(a, "pot", 1);
    await hold(X, [[a, F.carry]], 600);
    for (const f of [2, 1, 2, 1]) { setHeld(a, f); await $(C.wait(400)); }
    await hold(X, [[a, F.cheek]], 800);
    await hold(X, [[a, F.bend, d]], 600);
    drop(a);
    if (st.fire && !st.fire.dead) { st.fire.data.pot = true; DECOR.redraw(st.fire); }
    po(X, a, F.stand);
    await walk(X, b, T.cx - d * 28);
    await hold(X, [[b, F.bend, d]], 1000);
    if (P.light && st.fire) {
      await emberSet(run, st.fire, "flames");
      await hold(X, [[a, F.fwd, d], [b, F.fwd, d]], 1000);
      po(X, a, F.stand); po(X, b, F.stand);
      await $(C.wait(3000));
      emberSet(run, st.fire, "embers");
    } else await hold(X, [[a, F.stand], [b, F.stand]], 800);
    await walk(X, b, T.cx - d * 70);
    if (P.launch) return launch(X, b, kid);
    if (P.wind === 2 && P.far) {
      give(b, "balloon", 0);
      await hold(X, [[b, F.arms]], 800);
      await hold(X, [[b, F.carry, -d]], 250); await hold(X, [[b, F.carry, d]], 250); await hold(X, [[b, F.carry, -d]], 250); await hold(X, [[b, F.carry, d]], 250);
      drop(b);
    }
    return hold(X, [[b, F.stand]], 400);
  }],
  noite: ["fire", () => [{ k: "revA", at: -30, face: -1, h: ["leek"] }, { k: "revB", at: -60, h: ["hammer", 0] }, { k: "kidA", at: -90, h: ["hammer", 3] }], async (X, [a, b, kid]) => {
    await tap(X, b, a);
    await sniff(X, a, b);
    await near(X, kid, b, 10, true);
    await tap(X, kid, b);
    po(X, a, F.stand, X.d);
    if (X.seq % 2 === 0 || !X.P.launch) return salto(X, a, b, kid);
    await walk(X, b, X.T.cx - X.d * 70);
    await launch(X, b, kid);
    return hold(X, [[a, F.arms], [kid, F.arms]], 1500);
  }],
  madrugada: ["fire", () => [{ k: "revB", at: -34, h: ["hammer", 0] }, { k: "revA", at: -64, h: ["leek"] }, { k: "kidB", at: -94 }], async (X, [b, a, kid]) => {
    await near(X, b, a, 20);
    await tap(X, b, a, true);
    if (X.seq % 2) await sniff(X, a, b);
    await hold(X, [[kid, F.arms]], 900);
    po(X, kid, F.stand);
    if (X.P.launch && X.seq % 3 === 0) { await walk(X, b, X.T.cx - X.d * 70); await launch(X, b, kid); }
    return true;
  }],
  // Dawn on the 24th: the water of the night on a cheek, and the sunrise.
  nascer: ["sit", () => [{ k: "revB", at: -32, h: ["hammer", 0] }, { k: "revA", at: 0, h: ["leek"] }, { k: "kidA", at: 30 }], async (X, M) => {
    const { C, st, P, run, T, S } = X, [b, a, kid] = M, dir = st.dir;
    M.forEach((m) => po(X, m, F.stand, dir));
    for (const m of [b, a]) { drop(m); m.lay = wearFrame(m.a.el, m === b ? S.hammer : S.leek, m.a.w - 6, m.a.h - 14, "laid", m === b ? 2 : 0); if (m === a) m.lay.style.transform = "rotate(90deg)"; }
    for (const m of [kid, a]) {
      if (P.water === "dew" || P.water === "snow") {
        await hold(X, [[m, F.bend]], 500);
        puff(run, m.a.x + m.a.d * 10, m.a.y - 4, P.water === "dew" ? { n: 2, spread: 6, colour: "#cfe6ff" } : { n: 3, spread: 8 });
      } else if (P.water === "rain") await hold(X, [[m, F.fwd]], 700);
      if (P.water) await hold(X, [[m, F.cheek]], 800);
      po(X, m, F.stand);
    }
    if (P.wild) return true;
    await hold(X, M.map((m) => [m, F.sit, dir]), 1200);
    if (P.sunrise) {
      const card = DECOR.forDecor(run.owner).find((c) => c.el === T.el), ky = card ? Math.max(0, KEEP.y + 23 - (card.top - 6)) : 0;
      st.sun = card && run.decorate({ id: "nascer", zone: "centre-top", at: dir > 0 ? 0.92 : 0.08, w: 64, h: 40, inset: 0, sink: 0, slide: false, pick: onCardEl(T.el), // the light they turn to: it stays at the card's end
        grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 3000, easing: "ease-in-out" }), leave: fadeOut,
        draw: (box) => { box.el.innerHTML = glowHtml(64, 32, 34 + ky, "radial-gradient(circle, rgba(255,214,150,.85), rgba(255,214,150,0) 70%)"); } });
      await $(C.wait(3000));
      await hold(X, [[kid, F.fwd, dir]], 1200);
      await hold(X, [[kid, F.sit, dir]], 1500);
    } else {
      await $(C.wait(2500));
      await hold(X, [[a, F.arms, dir]], 900);
      await hold(X, [[a, F.sit, dir]], 600);
    }
    M.forEach((m) => po(X, m, F.stand));
    for (const m of [b, a]) { m.lay.remove(); give(m, m === b ? "hammer" : "leek", 0); }
    retireSun(st);
    return $(C.wait(500));
  }],
  manha: ["pot", () => [{ k: "revA", at: -16 }, { k: "kidA", at: -46, h: ["hammer", 0] }], async (X, [a, kid]) => {
    await near(X, kid, a, 10, true);
    await tap(X, kid, a);
    await stroke(X, a, X.T.spot);
    await tryIt(X, kid);
    a.out = kid.out = 1 * X.d;
    return true;
  }],
  // the leek's tap away from the hill: the tapped child stands furthest out
  visita: ["hill", () => [{ k: "kidA", at: -60 }, { k: "revB", at: -86, h: ["leek"] }, { k: "kidB", at: -112 }], async (X, [k1, b, k2]) => {
    await hold(X, [[k1, F.lean], [k2, F.lean], [b, F.lean]], 1000);
    await hold(X, [[k1, F.fwd], [k2, F.stand], [b, F.stand]], 800);
    po(X, k1, F.stand);
    if (!b || !k2) return true;
    await near(X, b, k2, 22);
    return tap(X, b, k2);
  }],
  casa: ["pot", () => [{ k: "revA", at: -16 }, { k: "kidB", at: -46, h: ["hammer", 2] }], async (X, [a, kid]) => {
    const { st, T, d } = X;
    if (T.spot && st.pots && !st.pots.dead) {
      await hold(X, [[a, F.bend]], 600);
      st.pots.data.spots = st.pots.data.spots.filter((s) => s !== T.spot);
      if (st.pots.data.spots.length) DECOR.redraw(st.pots); else { DECOR.retire(st.pots); st.pots = null; st.potsGone = true; }
      give(a, "pot", 1);
      await hold(X, [[a, F.carry]], 600);
    }
    await hold(X, [[kid, F.stand, -d]], 700);
    po(X, kid, F.stand, d);
    a.out = kid.out = d;
    return true;
  }],
  depois: ["pot", (X) => [{ k: grown(X), at: -16 }], async (X, [a]) => {
    await stroke(X, a, X.T.spot);
    a.out = X.d;
    return true;
  }],
};
// Storm and exceptional weather: arrive, one tap (on the umbrella in a
// storm), leave; at the hill only a look; at dawn on the 24th an arm out and
// the cheek.
async function wildAct(X, M0) {
  if (X.P.scene === "nascer") return SCENES.nascer[2](X, M0);
  const M = M0.filter(Boolean);
  const t = M.find((m) => m.held && m.held.what === "hammer"), o = t && (M.find((m) => m !== t && !m.a.kid) || M.find((m) => m !== t));
  if (X.T.el === X.st.hillEl || !t || !o) return look2(X, M[0], 1000);
  await near(X, t, o, t.a.kid ? 10 : 20, t.a.kid);
  return tap(X, t, o);
}

// The sunrise glow goes with its scene, also when the scene is cut short.
const retireSun = (st) => { if (st.sun) { DECOR.retire(st.sun); st.sun = null; } };

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.sj || (run.sj = { seq: 0, dir: Math.random() < 0.5 ? 1 : -1 });
  const seq = st.seq++, P = plan(ctx, seq, innerWidth < 600), side = seq % 2 ? -1 : 1, look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  setup(run, S, ctx, P, st);
  const X = { run, S, ctx, P, st, side, seq, look, lights: [] }, [where, cast, act] = SCENES[P.scene];
  farLights(X, P.far);
  await scene(X, where, cast(X), P.wild ? wildAct : act);
  retireSun(st);
  await Promise.all(X.lights);
  await run.sleep(1200);
}

defineSeason({
  id: "sao-joao-pt",
  name: "São João",
  since: "0.2.8",
  cultures: ["portugal"],
  date: DATE.fixed(6, 23, 6, 24),
  region: ["Norte", "Porto"],
  // the hill village is finished the day before; nothing after the 24th
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "a reveller with a toy hammer", select: '[data-sf-actor="reveller"]' },
    flyby: { name: "a paper balloon", select: '[data-sf-actor="balloon"]' },
    decor: { name: "the table-top hill", id: "cascata", min: 1 },
  },
  internals: {
    LIT, ART, sprites, REACH, FIRE, FIRE_STATES, HILL, HOUSES, FOLK, WATER, HAND_A, HAND_K, F, isFlame, eyesOf,
    sceneOf, stageAt, stage0At, potsAt, fireAt, balloonsOf, dawnWater, tapAt, plan, lightPath,
  },
});
} // end of the show's own code
}
