// Skyfolk 0.3.0, show file "bloemencorso-zundert-nl": built from src/seasons/bloemencorso-zundert-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "bloemencorso-zundert-nl";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, KF, LOOKS, PAL, WILD, actorAt, blankFirst, bob, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, firstBox, follow, frameEl, frameHtml, grid, groupPass, hl, lampsLit, lazyArt, legDir, line, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propDrop, propLive, propSet, px, route, routeStepIn, routeStepOut, routeToCard, safe, shadesAt, shadesOn, snowTop, steadyGlowHtml, stretchLeg, sway, sweat, tint, walkRoute, windOf } = K;
{ // the show's own code
// bloemencorso-zundert-nl: Bloemencorso Zundert (Noord-Brabant, the first Sunday of September; Friday and Saturday: under a building tent a hamlet's giant owl, bare papier-mache, fills with dahlias zone by zone as volunteers on a scaffold press them on, by day and by the work lamp at night, while a grower carries in crates from the trailer; Sunday: in the small hours the head and ear tufts go on, at dawn the finished float rolls out of the tent, then it rolls through the street with its team, a jury member raises a hand to it and now and then it stops and the team cheers: it has won; in the evening it stands at rest; Monday: the float on show with a builder standing by it, people come to look up at it)
//
// One hamlet, one float, followed for four days. The float is the show's own
// figure, a giant owl on a low skirt, covered in dahlias only, in their warm
// colours: red, deep red, orange, apricot, yellow and white. At night the light
// is the tent's one work lamp, glowing steadily, and the shared glow the
// walkers carry. It rolls with the builders walking beside it, a hand on it.
//
// The story, by time of day (plan() decides; the unit tests pin it down):
//   lead (Friday, Saturday): "pin": the tent on one card, the owl at the
//     day's level, the scaffold and the lamp; a builder on the deck presses
//     dahlias on (the child tosses them up by day; at night the builder
//     fetches them from the crate), a second builder presses low; in some
//     parts of the day the next zone fills (a cross-fade). At dawn and in
//     the morning every other pass is "crates": a grower walks in with a
//     crate from the trailer and sets it down under the tent.
//   day (Sunday): small hours "last": the head and the ear tufts go on, a
//     cheer; dawn: "out" (the scaffold gone, the finished float rolls out
//     of the tent), then "parade"; morning to dusk "parade": the float rolls
//     along a card with its team, the jury member raises a hand as it
//     passes, and in about one window in three it stops and the team cheers;
//     evening: one parade, then "stand": the float at rest, the builders
//     beside it wave to a passer-by.
//   after (Monday): "show": the float on show, a builder standing by it
//     with a hand on it; onlookers come to look up at it (one at a time
//     from dusk to the small hours).
// The level of colour comes from the day and the time of day only (FROM),
// one higher in a GAIN cell once the date has seen that fill (the diary),
// so it never falls, whatever phases a day has.

// ---- art
const BZ_PAL = {
  ...PAL, h: "#f08a24", j: "#c2641a", p: "#f6a85a", c: "#9e1f2e", z: "#e0582a", x: "#7a1a22", m: "#cdbfa6", q: "#a8977b", t: "#7d8791", i: "#e9e4d6", f: "#cfc8b4", "*": "#8b8271", "^": "#77705f",
  // the people's clothes and hair (tinted from the capitals of one figure)
  1: "#3f6fae", 2: "#2f5585", 3: "#4f8a3c", 4: "#3b6b2c", 5: "#4a4a52", 6: "#b5b5b0", 7: "#6b4a2e", 8: "#2e2522",
  9: "#7b8088", 0: "#5e636b", "+": "#8a5a34", "=": "#6e4628", "&": "#5b4a3a", "#": "#3f8f8a", "@": "#2f6e6a", "%": "#b8a24a", $: "#93813a", "!": "#d9534f", "?": "#b03e3b",
};

// A figure facing right (12 × 16; K: a child, 10 × 13). Capitals for what
// a tint changes: C the top of the head (hair or cap), H the hair behind,
// J the top, S its sleeve, L the trousers. o: legs [a, b] | "tuck"; arm:
// a path from the shoulder, the last pixel the hand; far: the far arm's
// path from the back shoulder; flower: a dahlia beside the hand; look: the
// eye a row up (looking up).
const ARM = {
  down: [[1, 0], [1, 1], [1, 2], [1, 3]], up: [[1, -1], [1, -2], [2, -3], [2, -4], [2, -5], [2, -6], [2, -7]], kup: [[1, -1], [1, -2], [2, -3], [2, -4], [2, -5]],
  low: [[1, 1], [2, 2], [3, 3]], fwd: [[1, 0], [2, 0], [3, 0]], hips: [[1, 1], [2, 2], [1, 3]], wave: [[1, -1], [2, -2], [2, -3], [3, -4]],
  carry: [[1, 1], [2, 1], [3, 1]], brow: [[1, -1], [1, -2], [0, -3]], clap: [[1, 1], [2, 1], [2, 0]],
};
const FAR = { up: [[-1, -1], [-1, -2], [-2, -3], [-2, -4], [-2, -5]], clap: [[1, 1], [2, 2], [3, 2], [4, 2], [5, 1]] };
function fig(o = {}, K = false) {
  const g = grid(K ? 10 : 12, K ? 13 : 16), [P, H, V] = pen(g), x = K ? 2 : 3, T = K ? [5, 8] : [6, 11], y0 = T[1] + 1, y1 = y0 + 3, sh = [x + 5, T[0] + 1];
  H(x + 1, x + 4, 0, "C"); H(x, x + 5, 1, "C");
  for (let y = 2; y <= 4; y++) H(x + 1, x + 5, y, "s");
  if (!K) H(x + 2, x + 4, 5, "s");
  V(x, 2, 3, "H");
  P(x + 4, o.look ? 2 : 3, "k");
  for (let y = T[0]; y <= T[1]; y++) H(x, x + 5, y, "J");
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(x, x + 5, y0, "L"); H(x, x + 1, y0 + 1, "L"); H(x + 3, x + 4, y0 + 1, "L"); H(x - 1, x + 1, y0 + 2, "k"); H(x + 3, x + 5, y0 + 2, "k"); }
  else {
    const [a, b] = lg;
    for (let y = y0; y < y1; y++) { const t = (y - y0) / (y1 - 1 - y0), A = Math.round(a * t), B = Math.round(b * t); H(x + A, x + 1 + A, y, "L"); H(x + 3 + B, x + 4 + B, y, "L"); }
    H(x + a, x + 2 + a, y1, "k"); H(x + 3 + b, x + 5 + b, y1, "k");
  }
  const arm = (path, sx) => path.forEach(([dx, dy], i) => P(sx + dx, sh[1] + dy, i === path.length - 1 ? "s" : "S"));
  if (o.far) arm(o.far, x);
  const path = ARM[o.arm || "down"];
  arm(path, sh[0]);
  if (o.flower) { const [dx, dy] = path[path.length - 1]; P(sh[0] + dx + o.flower[0], sh[1] + dy + o.flower[1], "r"); }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// 0-3 walk, 4 jump, 5 slip, 6 stand, then the figure's own
const sheet = (K, more) => [...W4.map((legs) => fig({ legs }, K)), fig({ legs: "tuck", arm: "wave" }, K), fig({ legs: [-2, 2], arm: "fwd" }, K), fig({}, K), ...more.map((o) => fig(o, K))];
// the builder: 7 a flower pressed high, 8 pressed low, 9 a step back, hands on hips, looking up, 10 cheer, 11-12 walking with a hand on the float, 13 wave
const BOUWER = sheet(false, [{ arm: "up", flower: [1, 0] }, { arm: "low", flower: [0, 1] }, { arm: "hips", look: 1 }, { arm: "up", far: FAR.up, look: 1 }, { legs: [-1, 1], arm: "fwd" }, { legs: [1, -1], arm: "fwd" }, { arm: "wave" }]);
const BF = { stand: 6, up: 7, low: 8, look: 9, cheer: 10, hand: 11, wave: 13 };
// the grower: 7-8 walking with a crate, 9 standing with it, 10 bending to set it down, 11 wave
const TELER = sheet(false, [{ legs: [-1, 1], arm: "carry" }, { legs: [1, -1], arm: "carry" }, { arm: "carry" }, { legs: "tuck", arm: "low" }, { arm: "wave" }]);
const TF = { carry: 7, hold: 9, bend: 10, wave: 11 };
// the jury member and the onlookers: 7 looking up, 8 a hand raised, 9 clapping, 10 wave
const PERSON = sheet(false, [{ arm: "brow", look: 1 }, { arm: "up" }, { arm: "clap", far: FAR.clap }, { arm: "wave" }]);
const PF = { stand: 6, look: 7, hand: 8, clap: 9, wave: 10 };
// the child: 7 a flower held up, 8 cheer, 9 pointing up
const KIND = sheet(true, [{ arm: "kup", flower: [0, -1] }, { arm: "kup", far: FAR.up.slice(0, 4) }, { arm: "kup", look: 1 }]);
const KF = { stand: 6, flower: 7, cheer: 8, point: 9 };
const CLOTHES = {
  bouwerA: { C: "7", H: "7", J: "1", S: "2", L: "1" }, bouwerB: { C: "8", H: "8", J: "3", S: "4", L: "5" },
  teler: { C: "&", H: "6", J: "+", S: "=", L: "5" }, jury: { C: "6", H: "6", J: "9", S: "0", L: "5" },
  kijkerA: { C: "8", H: "8", J: "#", S: "@", L: "5" }, kijkerB: { C: "7", H: "7", J: "%", S: "$", L: "1" }, kind: { C: "8", H: "8", J: "!", S: "?", L: "5" },
};
const SHAPE = { bouwerA: BOUWER, bouwerB: BOUWER, teler: TELER, jury: PERSON, kijkerA: PERSON, kijkerB: PERSON, kind: KIND };
// data-sf-actor names, and the snow and shades strips of each figure's shape
const BUILDER = { name: "bouwer", strip: "bouwer" }, ONLOOKER = { name: "kijker", strip: "person" };
const CAST = { bouwerA: BUILDER, bouwerB: BUILDER, teler: { name: "teler", strip: "teler" }, jury: { name: "jury", strip: "person" }, kijkerA: ONLOOKER, kijkerB: ONLOOKER, kind: { name: "kind", strip: "kind" } };

// The float: a giant owl perched on a branch over a low skirt, two small
// wheels showing, 52 × 34. One picture in full colour and a map of its
// zones (1-2 the skirt, 3 the branch and talons, 4 the belly, 5-6 the
// wings, 7 the breast, 8 the head, face and ear tufts; 0 always as drawn:
// the pupils and the wheels), and the bare look (papier-mache m, its shade q).
const FW = 52, FH = 34, ZONES = 8;
function owl() {
  const F = grid(FW, FH), Z = grid(FW, FH), B = grid(FW, FH);
  const put = (x, y, ch, z, shade) => { if (x < 0 || y < 0 || x >= FW || y >= FH) return; F[y][x] = ch; Z[y][x] = String(z); B[y][x] = z ? (shade ? "q" : "m") : ch; };
  const dot = (x, y) => (x + 2 * y) % 4 === 0;
  const fill = (x, y, main, sh, z) => put(x, y, dot(x, y) ? sh : main, z, dot(x, y));
  const cx = 25.5;
  for (let y = 25; y <= 31; y++) for (let x = y === 25 || y === 31 ? 3 : 2; x <= (y === 25 || y === 31 ? 48 : 49); x++) y >= 28 ? fill(x, y, "c", "p", 1) : fill(x, y, "w", "p", 2);
  for (let y = 2; y <= 24; y++) for (let x = 0; x < FW; x++) {
    const dx = x - cx, dy = (y - 13) / 11.5, e = (dx / 12.5) ** 2 + dy * dy;
    if (e > 1) continue;
    const a = Math.abs(dx);
    if (y <= 9) fill(x, y, "h", "j", 8);
    else if (a >= 9.5) fill(x, y, "r", "d", 5);
    else if (a > 7) fill(x, y, "z", "x", 6);
    else if (y <= 17) put(x, y, y % 3 === 1 && (x + y) % 2 ? "c" : "p", 7, y % 3 === 1 && (x + y) % 2);
    else fill(x, y, "y", "h", 4);
  }
  for (let y = 10; y <= 21; y++) { const ext = Math.round(4 - (y - 10) / 3); for (let k = 1; k <= ext; k++) { fill(Math.floor(cx - 12.5) - k + 1, y, "r", "d", 5); fill(Math.ceil(cx + 12.5) + k - 1, y, "r", "d", 5); } }
  for (let y = 22; y <= 24; y++) for (let x = 7; x <= 44; x++) fill(x, y, "x", "z", 3);
  for (const tx of [20, 29]) for (let y = 21; y <= 23; y++) for (let x = tx; x <= tx + 2; x += 2) put(x + (y === 21 ? 1 : 0), y, "h", 3, false);
  [[15, 16], [15, 17], [15, 18], [16, 19]].forEach(([a, b], y) => { for (let x = a; x <= b; x++) { fill(x, y, "z", "x", 8); fill(FW - 1 - x, y, "z", "x", 8); } });
  for (let y = 3; y <= 11; y++) for (let x = 0; x < FW; x++) if (((x - cx) / 9.5) ** 2 + ((y - 7) / 4.5) ** 2 <= 1) put(x, y, "w", 8, false);
  for (const ex of [21, 30]) for (let y = 4; y <= 10; y++) for (let x = ex - 3; x <= ex + 3; x++) {
    const r = Math.hypot(x - ex, y - 7);
    if (r <= 1.1) put(x, y, "k", 0); else if (r <= 3.1) put(x, y, "y", 8, r > 2.5);
  }
  for (const [x, y] of [[25, 9], [26, 9], [25, 10], [26, 10], [25, 11]]) put(x, y, "d", 8, true);
  return { full: F, zones: Z, bare: B };
}
// wheels: v 0 or 1, the spokes turned (rolling)
function wheels(g, v) {
  for (const wx of [10, 41]) { hl(g, wx - 1, wx + 1, 31, "k"); hl(g, wx - 1, wx + 1, 33, "k"); px(g, wx - 1, 32, v ? "t" : "k"); px(g, wx, 32, v ? "k" : "t"); px(g, wx + 1, 32, v ? "t" : "k"); }
  return g;
}
// The frames by fill level, 0 (bare) to n (all colour), from one picture
// and its zone map (a zone shows its colours from its level on).
const fillFrames = (o, n) => Array.from({ length: n + 1 }, (_, L) => out(wheels(o.full.map((r, y) => r.map((ch, x) => { const z = +o.zones[y][x]; return ch === "." || !z || z <= L ? ch : o.bare[y][x]; })), 0)));
const OWL = owl();
const WAGEN = fillFrames(OWL, ZONES);
const RIJDT = [0, 1, 0].map((v) => out(wheels(OWL.full.map((r) => r.slice()), v))); // 0-1 rolling, 2 stopped
const WAGEN_SNOW = snowTop([WAGEN[ZONES]], { rel: true });

// The building tent (62 × 40), open towards us: a canvas roof with seams, the
// far wall, two steel poles; 1 with snow on the roof.
function tent(snow) {
  const g = grid(62, 40), [P, H, V] = pen(g);
  for (let y = 7; y <= 39; y++) for (let x = 2; x <= 59; x++) P(x, y, x % 10 === 5 ? "^" : "*");
  for (let y = 0; y <= 7; y++) for (let x = 8 - y; x <= 53 + y; x++) P(x, y, y === 7 ? "f" : (x - y) % 7 === 0 ? "f" : "i");
  for (let x = 0; x <= 61; x += 3) P(x, 8, "i");
  V(1, 7, 39, "t"); V(60, 7, 39, "t");
  if (snow) for (let x = 1; x <= 60; x++) { const y = Math.max(0, 8 - Math.min(x, 61 - x)); px(g, x, y, "n"); }
  return out(g);
}
const TENT = [tent(false), tent(true)];
const FLAP = [["iii", "iii", "iif", "iif", "iff", "if.", "ff.", "f.."]];
// the scaffold, 18 × 30: two steel uprights, a deck of planks at row 16, rails and braces
function steiger() {
  const g = grid(18, 30), [P, H, V] = pen(g);
  V(1, 0, 29, "t"); V(16, 0, 29, "t"); H(1, 16, 0, "t"); H(1, 16, 8, "t");
  H(0, 17, 16, "l"); H(0, 17, 17, "b");
  line(g, 2, 18, 15, 28, "t"); line(g, 15, 18, 2, 28, "t");
  return out(g);
}
const STEIGER = [steiger()];
const DECK = 28; // px from the card top up to the deck
const LAMP = [["..t..", ".kkk.", "kqqqk", "kqqqk", ".kkk."], ["..t..", ".kkk.", "kyyyk", "kyyyk", ".kkk."]];
// a crate of dahlia heads: 0 full, 1 half, 2 empty
const KRAT = [[".rr.yy.pp.", "rhrryyppzp"], [".....w.pp.", ".....wwppp"], ["..........", ".........."]].map((top) => [...top, "llllllllll", "lbbbbbbbbl", "llllllllll", "lbbbbbbbbl", "llllllllll"]);
// the flat trailer on its drawbar stand, with 3, 2, 1 or no crates on it
function kar(n) {
  const g = grid(26, 12), [P, H, V] = pen(g);
  for (let i = 0; i < n; i++) for (let y = 1; y <= 5; y++) H(1 + i * 7, 6 + i * 7, y, y === 1 ? (i ? "h" : "r") : y % 2 ? "b" : "l");
  H(0, 21, 6, "a"); H(0, 21, 7, "b"); H(22, 25, 7, "t"); V(24, 8, 11, "t");
  for (let y = 8; y <= 11; y++) H(8, 11, y, y === 8 || y === 11 ? "k" : "t");
  P(7, 9, "k"); P(7, 10, "k"); P(12, 9, "k"); P(12, 10, "k");
  return out(g);
}
const KAR = [3, 2, 1, 0].map(kar);
// one dahlia head in each colour (0-5), and a loose petal (6-8), big enough to
// read at card size as it blows off
const DAHLIA = [..."rhypzw".split("").map((c) => [`.${c}.`, `${c}j${c}`, `.${c}.`]), ...["r", "h", "y"].map((c) => [`.${c}${c}`, `${c}${c}${c}`, "..."])];
const COLS = 6;

const art = (frames, o) => ({ frames, pal: BZ_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(CLOTHES).map((k) => [k, art(tint(SHAPE[k], CLOTHES[k]))])),
  bouwerSnow: over(snowTop(BOUWER, { rel: true })), telerSnow: over(snowTop(TELER, { rel: true })), personSnow: over(snowTop(PERSON, { rel: true })), kindSnow: over(snowTop(KIND, { rel: true })),
  bouwerShades: over(shadesOn(BOUWER, shadesAt([], true))), telerShades: over(shadesOn(TELER, shadesAt([], true))), personShades: over(shadesOn(PERSON, shadesAt([], true))), kindShades: over(shadesOn(KIND, shadesAt([], true))),
  wagen: art(WAGEN), wagenSnow: over(WAGEN_SNOW), wagenRijdt: art(RIJDT), rijdtSnow: over(snowTop(RIJDT, { rel: true })),
  tent: art(TENT), flap: art(FLAP), steiger: art(STEIGER), lamp: art(LAMP), krat: art(KRAT), kratHeld: art([KRAT[0]]), kar: art(KAR), dahlia: art(DAHLIA, { scale: 2 }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The float's level when a time of day starts (Friday, Saturday, Sunday by
// cell: the small hours, dawn, morning, afternoon, dusk, the evening), and
// the cells in which one more zone fills; the flowers go on from the
// Thursday, so Friday starts at 2.
const FROM = [[2, 2, 2, 3, 4, 4], [5, 5, 5, 6, 7, 7], [7, 8, 8, 8, 8, 8]];
const GAIN = [[2, 3, 5], [2, 3], [0]];
const dayOf = (ctx) => (ctx.part === "lead" ? (ctx.daysToDay >= 2 ? 0 : 1) : ctx.part === "day" ? 2 : 3);
function levelOf(ctx, st = {}) {
  const i = dayOf(ctx), c = cell(ctx);
  if (i > 2) return { level: ZONES, gain: false, mark: null };
  const g = GAIN[i].includes(c), mark = g ? `z${c}` : null, seen = g && !!st[mark];
  return { level: FROM[i][c] + (seen ? 1 : 0), gain: g && !seen, mark };
}
const DAY_SCENE = ["last", "parade", "parade", "parade", "parade", "stand"];
// st: what the date has seen; o: { seq (the sequence of this window), prize
// (this window's draw: the float wins), first (no parade yet this window) }
function plan(ctx, st = {}, o = {}) {
  const c = cell(ctx), seq = o.seq || 0, wild = WILD(ctx.family), part = ctx.part;
  let opener = null, scene = "show";
  if (part === "lead") { scene = "pin"; if (c === 1 || c === 2) opener = "crates"; }
  else if (part === "day") { scene = DAY_SCENE[c]; opener = c === 1 ? "out" : c === 5 ? "parade" : null; }
  const play = opener && (opener === "crates" ? seq % 2 === 0 : seq === 0) ? opener : scene;
  const judging = play === "parade" && !wild, outdoors = ["out", "parade", "stand", "show"].includes(play);
  return {
    scene, opener, play, cell: c, ...levelOf(ctx, st),
    builders: play === "pin" ? (c === 3 || c === 4 ? 2 : 1) : ["last", "out", "parade", "stand"].includes(play) ? 2 : play === "show" ? 1 : 0,
    child: (play === "pin" && c >= 1 && c <= 4) || play === "out" || play === "parade",
    lamp: (part === "lead" || play === "last") && lampsLit(ctx),
    judging, prize: judging && !!o.prize && o.first !== false,
    roll: !wild, outdoors,
    petals: outdoors && windOf(ctx) >= 2,
    snow: ctx.family === "snow",
    crowd: play === "show" ? (c === 0 || c >= 4 ? 1 : 2) : 0,
    slip: !!LOOKS.of(ctx).slip,
  };
}

// ---- the decorations
// The work: the tent (or none), the float at its level, crates, the
// scaffold, the lamp and its steady glow, the swaying flap. All in one box;
// without the tent the box is the float's.
const TW = 128, TH = 84, FX = 10, SX = 82, LX = 4, LY = 16;
const werkSize = (tentOn) => (tentOn ? [TW, TH] : [116, 72]);
function werkOn(run, S, st, card, data) {
  const key = `${data.tent ? 1 : 0}`, old = propLive(st.werk);
  if (old && old.bzKey === key && old.bzEl === card.el) { Object.assign(old.data, data); DECOR.redraw(old); return old; }
  if (old) DECOR.retire(old);
  const [w, h] = werkSize(data.tent), fx = data.tent ? FX : 4;
  const d = run.decorate({
    id: "werk", zone: "centre-top", at: 0.4, w, h, inset: 4, sink: 2, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { level: 0, crates: 1, krat: 0, scaf: 0, lamp: 0, snow: 0, wind: 1, ...data },
    draw: (box) => {
      const D = box.data, W = S.wagen, fy = h - W.h;
      let s = D.tent ? frameHtml(S.tent, D.snow ? 1 : 0, 0, 0) : "";
      if (D.level >= 0) s += frameHtml(W, D.level, fx, fy) + (D.snow && !D.tent ? frameHtml(S.wagenSnow, 0, fx, fy) : "");
      if (D.tent) for (let i = 0; i < D.crates; i++) s += frameHtml(S.krat, i === D.crates - 1 ? D.krat : 0, SX - 24 * (i + 1), h - S.krat.h);
      if (D.scaf) s += frameHtml(S.steiger, 0, SX, h - S.steiger.h);
      if (D.tent) s += (D.lamp ? steadyGlowHtml(34, LX + 7, LY + 9, { opacity: 0.55 }) : "") + frameHtml(S.lamp, D.lamp ? 1 : 0, LX, LY) + frameHtml(S.flap, 0, 116, 13, { attrs: "data-flap" });
      box.el.innerHTML = s;
      const fl = box.el.querySelector("[data-flap]");
      if (fl) sway(fl, D.wind, { k: 0.5, origin: "50% 0%" });
    },
  });
  d.bzKey = key; d.bzEl = card.el;
  return (st.werk = d);
}
// the trailer beside the tent, on cards 360 px wide or more, not on a phone (made in the same step as the tent)
function karOn(run, S, st, card, f) {
  const old = propLive(st.kar);
  if (old && old.bzEl === card.el) { propSet(run, old, f, false); return old; }
  if (old) DECOR.retire(old);
  const d = run.decorate({
    id: "kar", zone: "centre-top", at: 0.85, w: S.kar.w, h: S.kar.h, inset: 4, sink: 2, follow: st.werk, grow: fadeIn, leave: fadeOut,
    pick: (cards) => cards.filter((c) => c.el === card.el && c.width >= 360 && innerWidth >= 600), data: { f },
    draw: (box) => { box.el.innerHTML = frameHtml(S.kar, box.data.f, 0, 0); },
  });
  d.bzEl = card.el;
  return (st.kar = d);
}
const roomOf = (c) => (c.room != null ? c.room : c.top - KEEP.y);
// the tent's card: the one it stood on this window, else a new choice
// (avoid: cards to leave free while another fits)
function tentCard(run, st, avoid) {
  const cards = DECOR.forDecor(run.owner), kept = st.card && cards.find((c) => c.el === st.card && !(avoid && avoid.includes(c.el)));
  const pick = (a) => pickCard(cards, TW + 8, { room: 90, tall: 90, own: ownCard(run), avoid: a });
  const c = kept || pick(avoid) || (avoid && !st.card ? pick() : null);
  if (c) st.card = c.el;
  return c;
}
// The parade's card: wide enough and in view, the widest first among those
// with a float's height free above them (no card's name under the owl),
// else the widest.
function paradeCard(run) {
  const vh = innerHeight, fit = DECOR.forPass(run.owner).filter((c) => roomOf(c) >= 76 && c.width >= 240 && c.top >= 0 && c.top < vh * 0.8).sort((a, b) => b.width - a.width);
  const clear = fit.filter((c) => (c.free != null ? c.free : roomOf(c)) >= RIJDT[0].length * 2 + 4);
  return blankFirst(clear.length ? clear : fit, { w: 220, up: 76 })[0] || null;
}
// On Sunday the tent stands away from the parade's card.
const notParade = (run) => { const p = DECOR.forPass(run.owner), c = p.length > 1 && paradeCard(run); return c ? [c.el] : undefined; };

// ---- the people
const SPEED = 46, CYC = 520;
function who(C, X, kind, o = {}) {
  const { run, S } = X, look = o.look || X.look, k = look.hurry ? LOOKS.HURRY : 1, sh = CAST[kind].strip;
  return C.actor(S[kind], CAST[kind].name, { speed: (o.speed || SPEED) * k, cycle: CYC / k, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: [2, -18], strips: { snow: S[`${sh}Snow`], shades: S[`${sh}Shades`] }, glow: 60, mouth: [5, 8] });
    if (o.crate) run.wear(el, S.kratHeld, 14, 12, "prop");
  } });
}
const hold = (C, a, f, ms, d) => $(C.hold([[a, f, d]], ms, 300));
const fadeTo = (C, a, op, ms = 600) => $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: op ? 0 : 1 }, { ...C.at(a, a.x, a.y), opacity: op }], ms));
const stepOff = (X, a, dir) => safe(routeStepOut(X, a, dir)); // never throws: for the last steps
// the leg on the scene's card, stretched to the card's ends (10 px in)
const wide = (L) => { const d = legDir(L); stretchLeg(L, L.x0 - d * 2000, L.x1 + d * 2000, 10); return L; };
// the box of a decoration once it is drawn (null: not on view)
async function boxOf(C, d) {
  for (let i = 0; i < 10; i++) { const b = propLive(d) && firstBox(d); if (b) return b; if (!(await C.wait(60))) return null; }
  return null;
}
// a dahlia that stays where it was pressed on (removed with the scene, at once on a halt)
const press = (C, X, a, at, col) => { const p = onActor(a, at); return C.toss(X.S.dahlia, col, p, { x: p.x - a.d * 4, y: p.y + 2 }, 2, 220, { keep: true, mid: true, attrs: "data-bz-kept" }); };
// petals blowing off the float in the wind, while on.go (particles under the line)
function petals(run, S, at, on) {
  const tr = (u, v) => ({ transform: `translate(${Math.round(u)}px,${Math.round(v)}px)` });
  const tick = () => {
    if (!on.go || run.dead) return;
    const p = at();
    if (p && run.calm()) for (let i = 0, n = 5 + Math.floor(Math.random() * 3); i < n; i++) {
      const el = frameEl(S.dahlia, COLS + (i % 3), 0, 0), x = p.x + (Math.random() - 0.5) * 70, y = p.y + Math.random() * 30, dx = 60 + Math.random() * 50;
      run.stage.appendChild(el);
      run.fx(el, [{ ...tr(x, y), opacity: 0 }, { ...tr(x + 10, y + 3), opacity: 1, offset: 0.12 }, { ...tr(x + dx * 0.7, y + 10), opacity: 1, offset: 0.7 }, { ...tr(x + dx, y + 16 + Math.random() * 14), opacity: 0 }], { duration: 2200, delay: i * 180, easing: "ease-out", fill: "both" });
      run.later(2700 + i * 180, () => el.remove());
    }
    run.later(1600 + Math.random() * 1000, tick);
  };
  run.later(800, tick);
}

// ---- the scenes
// Lead: the work under the tent. Builder A on the deck (or at the float's
// foot without a scaffold) presses three dahlias on, the child tossing them
// up by day, fetched from the crate at night; then, in a GAIN cell, the next
// zone fills; builder B presses two low; they step back and look up.
async function pin(X) {
  const { run, S, P, D, st } = X, W = st.werk, A0 = X.r;
  const look = LOOKS.of(X.ctx, { indoor: true }), narrow = innerWidth < 600, two = P.builders > 1 && !narrow;
  return castPass(run, { side: X.side, legs: A0.legs, stand: 6 }, async (C, legs) => {
    const L = wide(legs[A0.k]), b = await boxOf(C, W);
    if (!b) return;
    const scaf = !!W.data.scaf, deck = L.y - DECK, sx = b.x + SX + 20, fx = b.x + b.w / 2, crate = b.x + SX - 12, work = !(P.play === "last" && !P.gain);
    const A = who(C, X, "bouwerA", { look }), B = two ? who(C, X, "bouwerB", { look }) : null, K = P.child ? who(C, X, "kind", { look }) : null;
    const Q = { C, L };
    await routeStepIn(Q, A, onLeg(L, scaf ? sx + 22 : fx + 40), -1);
    if (K) await routeStepIn(Q, K, onLeg(L, scaf ? sx - 30 : fx + 70), 1, 500);
    if (B) await routeStepIn(Q, B, onLeg(L, b.x + 30), 1, 500);
    if (scaf) { await $(C.jump(A, sx, deck, 14)); C.land(A); C.pose(A, BF.stand, -1); }
    const pressA = async (i) => {
      const col = Math.floor(Math.random() * COLS);
      if (K) {
        await hold(C, K, KF.flower, 500, 1);
        C.pose(K, KF.stand, 1);
        await $(C.toss(S.dahlia, col, onActor(K, [18, 2]), onActor(A, [22, 4]), 14, 500));
      } else if (scaf) {
        await $(C.jump(A, crate + 10, L.y, 10)); C.land(A);
        await hold(C, A, BF.low, 600, -1);
        await $(C.jump(A, sx, deck, 14)); C.land(A);
      } else await hold(C, A, BF.low, 500, -1);
      C.pose(A, scaf ? BF.up : BF.low, -1);
      await $(press(C, X, A, scaf ? [36, 8] : [27, 24], col));
      await hold(C, A, scaf ? BF.up : BF.low, 700, -1);
      C.pose(A, BF.stand, -1);
      return $(C.wait(i < 2 ? 500 : 200));
    };
    const pressB = async () => {
      for (let i = 0; i < 2; i++) {
        await $(C.wait(900));
        C.pose(B, BF.low, 1);
        await $(press(C, X, B, [27, 24], Math.floor(Math.random() * COLS)));
        await hold(C, B, BF.low, 900, 1);
        C.pose(B, BF.stand, 1);
      }
      return true;
    };
    if (work) await Promise.all([(async () => { for (let i = 0; i < 3; i++) await pressA(i); })(), B ? pressB() : null]);
    if (P.gain && P.mark) {
      diaryMark(D, P.mark);
      for (const el of run.stage.querySelectorAll("[data-bz-kept]")) el.remove();
      await fadeFrame(run, W, P.level + 1, 2000, "level");
    }
    const looks = [[A, P.play === "last" && P.gain ? BF.cheer : BF.look, -1]];
    if (B) looks.push([B, P.play === "last" && P.gain ? BF.cheer : BF.look, 1]);
    if (K) looks.push([K, [KF.cheer, KF.stand], 1]);
    await $(C.hold(looks, 1800, 400));
    if (scaf) { await $(C.jump(A, sx + 22, L.y, 10)); C.land(A); }
    await Promise.all([A, B, K].filter(Boolean).map((a, i) => C.wait(i * 250).then((go) => go && stepOff(Q, a, i === 0 ? 1 : -1))));
  });
}
// Lead, at dawn and in the morning: a grower carries a crate from the
// trailer into the tent and sets it down (indoors for the stop), waves and goes.
async function crates(X) {
  const { run, S, st, r, look } = X, W = st.werk;
  return castPass(run, { side: X.side, legs: r.legs, stand: 6 }, async (C, legs) => {
    const L = wide(legs[r.k]), b = await boxOf(C, W);
    if (!b) return;
    const G = who(C, X, "teler", { crate: true }), d = legDir(L), x = onLeg(L, b.x + SX - 24 * Math.min(W.data.crates + 1, 2) + 12 - d * 22), m = { a: G };
    G.carry = TF.carry;
    // meanwhile a builder at work on the deck (or at the float's foot)
    const scaf = !!W.data.scaf, A = who(C, X, "bouwerA", { look: LOOKS.of(X.ctx, { indoor: true }) }), Q = { C, L }, f = scaf ? BF.up : BF.low;
    await routeStepIn(Q, A, onLeg(L, b.x + SX + 20), -1, 600, scaf ? L.y - DECK : L.y);
    const work = safe(async () => { for (let i = 0; i < 2; i++) { await $(C.wait(1500)); C.pose(A, f, -1); await $(press(C, X, A, scaf ? [36, 8] : [27, 24], Math.floor(Math.random() * COLS))); await hold(C, A, f, 800, -1); C.pose(A, BF.stand, -1); } return true; });
    await $(walkRoute(C, legs, m, r.k, x, { slip: () => look.slip && !st.slipped && (st.slipped = true) }));
    await LOOKS.within([G.el], async () => {
      await hold(C, G, TF.hold, 500, d);
      await hold(C, G, TF.bend, 600, d);
      propDrop(G);
      propSet(run, W, { crates: Math.min(2, W.data.crates + 1), krat: 0 });
      if (st.kar) propSet(run, st.kar, Math.min(3, st.kar.data.f + 1));
      await hold(C, G, 6, 400, d);
      C.pose(A, BF.wave, -1);
      return hold(C, G, TF.wave, 1200, -d);
    });
    await work;
    C.pose(A, BF.look, -1);
    await stepOff(Q, G, -d);
    await $(C.wait(600));
    if (scaf) { await $(C.jump(A, A.x + 22, L.y, 10)); C.land(A); }
    await stepOff(Q, A, 1);
  });
}
// Day, dawn (first pass): the scaffold gone, the team looks at the finished
// float; it fades out of the tent as the rolling float fades in at the same
// place and rolls to the card's end with a builder's hand on it. In wild
// weather it stays in the tent and they look out.
async function rollOut(X) {
  const { run, S, st, r, P } = X, W = st.werk;
  return castPass(run, { side: X.side, legs: r.legs, stand: 6 }, async (C, legs) => {
    const L = wide(legs[r.k]), b = await boxOf(C, W);
    if (!b) return;
    const fx = b.x + b.w / 2, Q = { C, L }, narrow = innerWidth < 600, d = fx - L.c.l > L.c.r - fx ? -1 : 1;
    const A = who(C, X, "bouwerA"), B = narrow ? null : who(C, X, "bouwerB"), K = who(C, X, "kind");
    await routeStepIn(Q, A, onLeg(L, fx - d * 46), d, 500);
    await routeStepIn(Q, K, onLeg(L, fx - d * 70), d, 400);
    if (B) await routeStepIn(Q, B, onLeg(L, fx + d * 44), -d, 400);
    await $(C.hold([[A, BF.look, d], [K, KF.point, d], ...(B ? [[B, BF.look, -d]] : [])], 2200, 400));
    if (P.roll) {
      const F = floatActor(C, X), end = onLeg({ ...L, x0: L.c.l + 56, x1: L.c.r - 56 }, fx + d * 400);
      C.place(F, fx, L.y, d); F.el.style.opacity = 0;
      await Promise.all([fadeFrame(run, W, -1, 500, "level"), fadeTo(C, F, 1, 500)]);
      if (B) C.pose(B, BF.wave, d);
      await $(walkAll(C, L, [[F, 0], [A, d * 8, BF.hand]], end, d));
      await fadeTo(C, F, 0, 500);
    } else await $(C.hold([[A, BF.look, d], [K, KF.stand, d]], 2500, 400));
    await Promise.all([A, B, K].filter(Boolean).map((a, i) => C.wait(i * 250).then((go) => go && stepOff(Q, a, d))));
  });
}
// the rolling float's dress: weather and snow only, its colour its own
const FLOAT_DRESS = { glow: 0, sweat: false };
const floatActor = (C, X) => C.actor(X.S.wagenRijdt, "wagen", { n: 2, cycle: 500, speed: 30, dress: (el) => LOOKS.dress(X.run, el, X.look, { strips: { snow: X.S.rijdtSnow }, ...FLOAT_DRESS }) });
// several walk together to x (the first's place): [a, offset from it, the
// walk's frames from], each kept on leg G
function walkAll(C, G, list, x, d) {
  return Promise.all(list.map(([a, off, from]) => {
    const to = onLeg(G, x + off), ms = (Math.abs(to - a.x) / 30) * 1000;
    if (ms < 30) return true;
    if (from != null) { a.carry = from; C.pose(a, -1, d); }
    else C.pose(a, -1, d);
    const x0 = a.x;
    a.x = to;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, to, a.y)], ms).then((ok) => { if (from != null) a.carry = null; return ok; });
  })).then((r) => r.every(Boolean));
}
// Day: the parade along one card. The jury member and onlookers step in at
// the far third; the float fades in at the near end and rolls at 30 px/s,
// the child ahead, builder A beside it with a hand on it, B behind. The jury
// member raises a hand as it comes; with the prize it stops and the team
// cheers, the onlookers clap. A storm: it stands at the card's end, A
// holding on, nobody judges, onlookers hurry past.
async function parade(X) {
  const { run, S, P, st, side } = X, pass = DECOR.forPass(run.owner), narrow = innerWidth < 600;
  const fc = paradeCard(run);
  if (fc && propLive(st.werk) && st.werk.bzEl === fc.el) { DECOR.retire(st.werk); st.werk = null; }
  if (fc && pass.length > 1) { const tc = tentCard(run, st, [fc.el]); if (tc && tc.el !== fc.el && roomOf(tc) >= 90) werkOn(run, S, st, tc, { tent: 1, level: -1, scaf: 0, lamp: 0, snow: P.snow ? 1 : 0, wind: windOf(X.ctx) }); }
  if (!fc) return stroll(X, "wagen");
  const Lw = cardLeg(fc, side, 14);
  return castPass(run, { side, legs: [Lw] }, async (C) => {
    const L = cardLeg(fc, side, 60), d = legDir(L), len = Math.abs(L.x1 - L.x0), Q = { C, L: Lw };
    const on = { go: P.petals };
    try {
      if (!P.roll) {
        const F = floatActor(C, X), A = who(C, X, "bouwerA");
        C.place(F, L.x1, L.y, d); C.pose(F, 2, d); F.el.style.opacity = 0;
        await fadeTo(C, F, 1, 700);
        if (on.go) petals(run, S, () => { const p = actorAt(F.el); return p && { x: p.x, y: p.top + 10 }; }, on);
        await routeStepIn(Q, A, L.x1 - d * 20, d, 500, L.y, BF.hand);
        const O = who(C, X, "kijkerA");
        await routeStepIn(Q, O, Lw.x0, d, 400);
        await $(C.walk(O, Lw, onLeg(Lw, L.x1 - d * 70)));
        await hold(C, A, BF.hand, 1500, d);
        await stepOff(Q, O, d);
        await hold(C, A, BF.hand, 2000, d);
        await fadeTo(C, F, 0, 700);
        return stepOff(Q, A, -d);
      }
      const J = L.x0 + d * Math.max(len * 0.66, Math.min(len, 150)), stopX = L.x0 + d * Math.max(0, Math.abs(J - L.x0) - 94);
      // the float made first: the jury and the onlookers stand in front of it as it passes
      const F = floatActor(C, X);
      F.el.style.opacity = 0;
      const jury = P.judging ? who(C, X, "jury") : null, folk = ["kijkerA", "kijkerB"].slice(0, narrow ? 1 : 2).map((k) => who(C, X, k));
      if (jury) await routeStepIn(Q, jury, onLeg(Lw, J), -d, 500);
      for (let i = 0; i < folk.length; i++) await routeStepIn(Q, folk[i], onLeg(Lw, J + d * (30 + 26 * i)), -d, 400);
      const A = who(C, X, "bouwerA"), K = who(C, X, "kind"), B = narrow ? null : who(C, X, "bouwerB");
      const team = [[F, 0], [A, d * 14, BF.hand], [K, d * 66], ...(B ? [[B, -d * 66]] : [])];
      for (const [a, off] of team) { C.place(a, onLeg(Lw, L.x0 + off), L.y, d); C.pose(a, a === F ? 0 : 6, d); a.el.style.opacity = 0; }
      await Promise.all(team.map(([a]) => fadeTo(C, a, 1, 500)));
      if (on.go) petals(run, S, () => { const p = actorAt(F.el); return p && { x: p.x, y: p.top + 10 }; }, on);
      const wave = () => folk.forEach((o, i) => C.pose(o, i ? PF.wave : PF.look, -d));
      await $(walkAll(C, Lw, team, stopX, d));
      if (jury) C.pose(jury, PF.hand, -d);
      wave();
      if (P.prize) {
        team.forEach(([a]) => C.pose(a, a === F ? 2 : a === K ? KF.cheer : BF.cheer, d));
        bob(run, A, [0, -4, 0]); bob(run, K, [0, -5, 0]); if (B) bob(run, B, [0, -4, 0]);
        await $(C.hold([...folk.map((o) => [o, [PF.clap, PF.stand], -d]), [K, [KF.cheer, KF.stand], d]], 3000, 300));
        C.pose(jury, PF.stand, -d);
        await $(C.wait(400));
        await $(walkAll(C, Lw, team, L.x1, d));
      } else {
        const go = walkAll(C, Lw, team, L.x1, d);
        await $(C.wait(1600));
        if (jury) C.pose(jury, PF.stand, -d);
        await $(go);
      }
      C.pose(F, 2, d);
      await Promise.all([fadeTo(C, F, 0, 500), ...team.slice(1).map(([a], i) => C.wait(200 * i).then((g) => g && fadeTo(C, a, 0, 500)))]);
      await Promise.all([jury, ...folk].filter(Boolean).map((a, i) => C.wait(i * 200).then((g) => g && stepOff(Q, a, d))));
    } finally { on.go = false; }
  });
}
// Day, the evening after the parade: the float at rest on its card, the two
// builders beside it; a passer-by stops to look up and they wave.
async function stand(X) {
  const { run, S, P, st, r } = X, W = st.werk;
  return castPass(run, { side: X.side, legs: r.legs, stand: 6 }, async (C, legs) => {
    const L = wide(legs[r.k]), b = await boxOf(C, W);
    if (!b) return;
    const fx = b.x + b.w / 2, Q = { C, L }, d = legDir(L), on = { go: P.petals };
    if (on.go) petals(run, S, () => ({ x: fx, y: b.y + 14 }), on);
    try {
      const A = who(C, X, "bouwerA"), B = innerWidth < 600 ? null : who(C, X, "bouwerB"), V = who(C, X, run.bz.seq % 2 ? "kijkerB" : "kijkerA");
      await routeStepIn(Q, A, onLeg(L, b.x - 4), 1, 600);
      if (B) await routeStepIn(Q, B, onLeg(L, b.x + b.w + 4), -1, 600);
      const m = { a: V };
      await $(walkRoute(C, legs, m, r.k, onLeg(L, fx + d * 30), { slip: () => P.slip && !st.slipped && (st.slipped = true) }));
      await $(C.hold([[V, PF.look, -d], [A, BF.wave, 1], ...(B ? [[B, BF.wave, -1]] : [])], 1800, 400));
      await $(C.hold([[V, PF.wave, -d], [A, BF.stand, 1], ...(B ? [[B, BF.look, -1]] : [])], 1400, 400));
      await stepOff(Q, V, d);
      await $(C.wait(800));
      await Promise.all([A, B].filter(Boolean).map((a, i) => C.wait(i * 300).then((g) => g && stepOff(Q, a, i ? 1 : -1))));
    } finally { on.go = false; }
  });
}
// After: the float on show, a builder standing by it with a hand on it;
// onlookers walk the route, stop at it and look up, the builder looking up
// with them, and walk on.
async function show(X) {
  const { run, S, P, st, r, look } = X, W = st.werk, on = { go: P.petals }, b0 = firstBox(W);
  if (on.go && b0) petals(run, S, () => { const b = firstBox(W); return b && { x: b.x + b.w / 2, y: b.y + 14 }; }, on);
  try {
    return await castPass(run, { side: X.side, legs: r.legs, speed: SPEED * (look.hurry ? LOOKS.HURRY : 1), cycle: CYC }, async (C, legs) => {
      const L = wide(legs[r.k]), b = firstBox(W);
      if (!b) return;
      const d = legDir(L), Q = { C, L }, A = who(C, X, "bouwerA");
      await routeStepIn(Q, A, onLeg(L, b.x + b.w / 2 - d * (b.w / 2 + 4)), d, 600, L.y, BF.hand);
      const kinds = P.crowd > 1 ? ["kijkerA", "kijkerB"] : [run.bz.seq % 2 ? "kijkerB" : "kijkerA"];
      const M = kinds.map((k) => ({ k, a: who(C, X, k) }));
      const stops = [{ leg: r.k, x: onLeg(L, b.x + b.w / 2 + d * 30), action: async (m) => { const ok = await C.hold([[m.a, PF.look, d], [A, BF.look, d]], 3000, 400); C.pose(A, BF.hand, d); return ok; } }];
      if (!(await groupPass(C, legs, M, { side: X.side, gap: 26, stops, beat: "each", stand: 6, slip: P.slip && { leg: r.k, min: 90, frame: 5, who: (m) => m === M[0] } }))) return false;
      await $(C.wait(600));
      return stepOff(Q, A, -d);
    });
  } finally { on.go = false; }
}
// No cards to walk: along the bottom edge (the grower with a crate, the
// float with a builder, an onlooker).
function stroll(X, kind) {
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    if (kind === "wagen") {
      const F = floatActor(C, X), A = who(C, X, "bouwerA");
      A.carry = BF.hand;
      return Promise.all([C.stroll(F, X.side, 14000), C.wait(1300).then((g) => g && C.stroll(A, X.side, 14000))]);
    }
    const a = who(C, X, kind, { crate: kind === "teler" });
    if (kind === "teler") a.carry = TF.carry;
    return C.stroll(a, X.side, 11000);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.bz || (run.bz = { seq: 0, prize: Math.random() < 1 / 3, paraded: false });
  const D = diaryOf(run, "bzDate"), seq = st.seq++, side = seq % 2 ? -1 : 1;
  const P = plan(ctx, D.st, { seq, prize: st.prize, first: !st.paraded }), look = LOOKS.of(ctx), X = { run, ctx, S, P, D, st, side, look };
  if (!(await run.settle(1500))) return;
  if (P.play === "parade") { st.paraded = true; await parade(X); return run.sleep(1000); }
  const c = tentCard(run, st, ctx.part === "day" ? notParade(run) : undefined);
  const strollKind = ctx.part === "lead" ? "teler" : ctx.part === "day" ? "wagen" : "kijkerA";
  if (!c || (!DECOR.forDecor(run.owner).standIn && roomOf(c) < 72)) { await stroll(X, strollKind); return run.sleep(1000); }
  const tentOn = (P.play === "pin" || P.play === "crates" || P.play === "last" || P.play === "out") && roomOf(c) >= 90;
  const lead = ctx.part === "lead", level = P.play === "out" ? ZONES : P.level;
  werkOn(run, S, st, c, { tent: tentOn ? 1 : 0, level, scaf: tentOn && P.play !== "out" ? 1 : 0, lamp: P.lamp ? 1 : 0, snow: P.snow ? 1 : 0, wind: windOf(ctx), crates: tentOn ? (propLive(st.werk) && st.werk.data.tent ? st.werk.data.crates : 1) : 0 });
  if (lead && tentOn) karOn(run, S, st, c, st.kar ? st.kar.data.f : P.cell <= 2 ? 0 : 1);
  const r = DECOR.forPass(run.owner).find((k) => k.el === c.el) && routeToCard(run, c.el, side, { room: 64, whole: P.play === "show" });
  if (!r) { await stroll(X, strollKind); return run.sleep(1000); }
  X.r = r;
  const scene = { pin, last: pin, crates, out: rollOut, stand, show }[P.play];
  await scene(X);
  for (const el of run.stage.querySelectorAll("[data-bz-kept]")) el.remove();
  return run.sleep(1000);
}

defineSeason({
  id: "bloemencorso-zundert-nl",
  name: "Bloemencorso Zundert",
  since: "0.3.1",
  cultures: ["netherlands"],
  date: DATE.nthWeekday(9, 0, 1),
  region: "Noord-Brabant",
  parts: { lead: { days: 2 }, after: { days: 1 } },
  play,
  art: ART,
  selftest: {
    part: "lead",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a builder", select: '[data-sf-actor="bouwer"]' },
    decor: { name: "the float in its tent", id: "werk", min: 1 },
  },
  internals: {
    ART, sprites, BOUWER, TELER, PERSON, KIND, BF, TF, PF, KF, CLOTHES, OWL, WAGEN, RIJDT, TENT, STEIGER, LAMP, KRAT, KAR, DAHLIA, ZONES, FROM, GAIN, DAY_SCENE, levelOf, plan, fillFrames, BZ_PAL, DECK, FLOAT_DRESS,
  },
});
} // end of the show's own code
}
