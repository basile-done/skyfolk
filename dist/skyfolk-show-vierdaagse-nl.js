// Skyfolk 0.3.0, show file "vierdaagse-nl": built from src/seasons/vierdaagse-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "vierdaagse-nl";
export const helpers = ["props","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, WIND_SWAY, actorAt, cardLeg, cardSpots, castPass, cell, defineSeason, dots, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, groupPass, lazyArt, legDir, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, pinOn, propDrop, propLive, px, route, routeStepIn, routeStepOut, routeToCard, routeVia, shadesAt, shadesOn, skyFlash, skyLook, snowTop, spotFrame, stretchLeg, sway, tint, turnReach, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// vierdaagse-nl: De Vierdaagse, the four days' walk round Nijmegen (the third Tuesday of July to the Friday, Gelderland; four main days, every phase: a column of walkers of every age crosses the cards from the dawn start to the last walkers of the evening, rests in a tree's shade when the heat shortens the route, and on Friday the public hands each walker a gladiolus from zinc buckets and a finisher pins on a small cross-shaped medal)
//
// Four main days, no lead-up or afterglow; every day plays in every phase.
//   small hours  klaar (three get ready on one card: a shoe, a look at the
//                sky, a stretch); in the heat the start moves earlier: mars
//   dawn         start (the column fades in as a line, holds, the lead
//                raises an arm and they set off over the cards)
//   morning      mars (the column walks the route; one beat at a stop)
//   afternoon    mars, or schaduw (the column rests in a tree's shade, and
//                in the heat sits, fans with its hats and leaves the route)
//   dusk, night  laat (the last walkers of the day, one waved on)
// Friday: zinc buckets of gladioli stand on one card all day; in the
// morning an onlooker carries one in (opzet), in the afternoon and at dusk
// each walker is handed a flower and the lead pins on the medal (intocht),
// in the evening the late one is handed the last flower (thuis).
// The sky decides each day: umbrellas and a slower plod in rain, a duck at
// the sky's own flash in a storm, a hat blown off in the wind, the shade in
// the heat. Thursday is slower; one keeps falling behind.

// ---- art
const VD_PAL = {
  ...PAL,
  f: "#e8d48a", // straw
  h: "#b89b4e", // straw shade
  p: "#f08bb4", // pink
  q: "#d6558f", // deep pink
  j: "#f28c28", // orange
  i: "#3f8f4a", // leaf
  m: "#b8793a", // bronze
  c: "#e3aa62", // bronze light
  z: "#aeb7bf", // zinc
  x: "#8d969e", // zinc shade, grey hair
  t: "#7a5634", // trunk
  C: "#5aa646", // crown
  D: "#3c7d38", // crown shade
};
const blanks = (w, n) => Array(n).fill(".".repeat(w));
const skin = (rows, pts) => dots(rows, pts.map(([x, y]) => [x, y, "s"]));

// The walker (14 × 20, faces right): H sun hat, A hair, J shirt, T shorts;
// short sleeves, bare lower legs, white socks, dark shoes. Frames: 0–3 walk,
// 4 jump, 5 slip, 6 stand, 7 stoop (a hand to the shoe), 8 arm up, 9 reach
// (hand out, palm up), 10 hand at the chest (looking down), 11 duck (head
// low, a hand on the hat), 12 sit, 13–14 sit and fan with the hat.
const W_HEAD = [".....HHHH.....", "..HHHHHHHHHH..", "....AAssss....", "....Asssks....", "....Assssss...", ".....ssss.....", "......ss......"];
const W_DOWN = fr(W_HEAD, { 3: "....Assssss...", 4: "....Asssks...." });
const W_UP = skin(W_HEAD, [[12, 1], [12, 2], [12, 3], [12, 4], [11, 5], [10, 6]]);
const W_TOP = ["....JJJJJ.....", "...JJJJJJJ....", "...JJJJJJJJ..."];
const W_ARM = {
  hang: ["...JJJJJJ.s...", "...JJJJJJ.s...", "...JJJJJJ.s..."],
  fwd: ["...JJJJJJ..s..", "...JJJJJJ...s.", "...JJJJJJ....."],
  none: ["...JJJJJJ.....", "...JJJJJJ.....", "...JJJJJJ....."],
};
const W_LEGS = {
  stand: ["....TTTTT.....", "....TT.TT.....", "....ss.ss.....", "....ss.ss.....", "....ss.ss.....", "....nn.nn.....", "....kkkkkk...."],
  pass: ["....TTTTT.....", "....TT.TT.....", "....ss..ss....", "....ss..ss....", "...ss...ss....", "...nn...nn....", "...kkk..kkk..."],
  stride: ["....TTTTT.....", "...TT...TT....", "...ss....ss...", "..ss......ss..", "..ss......ss..", ".nn........nn.", ".kk........kkk"],
  tuck: ["....TTTTT.....", "...TT..TT.....", "...ss..ss.....", "...nn..nn.....", "..kkk.kkk.....", "..............", ".............."],
  splay: ["....TTTTT.....", "...TT...TT....", "..ss.....ss...", ".ss.......ss..", "nn.........nn.", "kk.........kkk", ".............."],
};
const wBody = (head, arm, legs, top = W_TOP) => [...head, ...top, ...W_ARM[arm], ...W_LEGS[legs]];
const W_SIT = [...blanks(14, 6), ...W_HEAD.slice(0, 6), "....JJJJJ.....", "...JJJJJJJ....", "...JJJJJJJJ...", "...JJJJJJ.s...", "...JJJJJJ.s...", "...TTTTTTTs...", "...TTTTTssssnk", "...TTTTTssssnk"];
const W_FAN = (y) => {
  const f = fr(W_SIT, { 6: "..............", 7: ".....AAAA.....", 15: "...JJJJJJ.....", 16: "...JJJJJJ....." });
  return dots(skin(f, [[12, y + 2], [11, y + 3], [11, y + 4], [10, 12]]), [[11, y, "H"], [12, y, "H"], [13, y, "H"], [11, y + 1, "H"], [12, y + 1, "H"], [13, y + 1, "H"]]);
};
const WALKER = [
  wBody(W_HEAD, "hang", "stand"), wBody(W_HEAD, "fwd", "stride"), wBody(W_HEAD, "hang", "pass"), wBody(W_HEAD, "none", "stride"),
  wBody(W_UP, "none", "tuck"),
  wBody(skin(W_HEAD, [[3, 2], [3, 3], [3, 4], [4, 5]]), "none", "splay", fr(W_TOP, { 1: "...JJJJJJJsss." })),
  wBody(W_HEAD, "hang", "stand"),
  [...blanks(14, 7), "........HHHH..", "......HHHHHHHH", "...JJJJJAssks.", "..JJJJJJJAsss.", "..JJJJJJJ.ss..", "...JJJJJ..s...", "...TTTTT..s...",
    "...TTTTTT.s...", "....TT.TT.s...", "....ss.ss.s...", "....ss.ss..s..", "....nn.nn..s..", "....kkkkkks..."],
  wBody(W_UP, "none", "stand", fr(W_TOP, { 0: "....JJJJJJ...." })),
  fr(wBody(W_HEAD, "none", "stand"), { 9: "...JJJJJJJJ.s.", 10: "...JJJJJJJsss." }),
  wBody(W_DOWN, "none", "stand", fr(W_TOP, { 2: "...JJJJJsJJ..." })),
  [...blanks(14, 4), ".....HHHH.....", "..HHHHHHHHHHs.", "....AAssss..s.", "....Asssks..s.", "....Assssss.s.", ".....ssss..J..", "...JJJJJJJJJ..", "...JJJJJJJJ...", "...JJJJJJJ....",
    "...TTTTTTT....", "...TTT..TTT...", "...ss....ss...", "..ss....ss....", "..ss....ss....", "..nn....nn....", "..kkk...kkk..."],
  W_SIT, W_FAN(7), W_FAN(9),
];
// Bare-headed (the hat blown off): the crown turns to hair, the brim goes.
const bare = (f) => {
  const y = f.findIndex((r) => r.includes("H"));
  if (y < 0) return f;
  const crown = new Set([...f[y]].map((ch, x) => (ch === "H" ? x : -1)));
  return f.map((r, k) => (k === y ? r.replace(/H/g, "A") : k === y + 1 ? [...r].map((ch, x) => (ch !== "H" ? ch : crown.has(x) ? "A" : ".")).join("") : r));
};
// Four walkers in their own summer clothes: a the oldest, white hair, blue
// shirt; b orange shirt; c green shirt, a white hat; d grey hair, yellow shirt.
const TINTS = {
  a: { H: "f", A: "w", J: "u", T: "a" },
  b: { H: "f", A: "b", J: "j", T: "k" },
  c: { H: "w", A: "k", J: "e", T: "u" },
  d: { H: "f", A: "x", J: "y", T: "d" },
};
const STRAW = new Set(["a", "b", "d"]);

// The youth (12 × 17): a light-blue cap, red shirt, blue shorts. Frames 0–3
// walk, 4 jump, 5 slip, 6 stand, 7 stoop, 8 arm up, 9 reach, 10 hand at the
// chest, 11 duck, 12 sit.
const Y_HEAD = ["....vvvv....", "...vvvvvvv..", "...bssss....", "...bssks....", "...bsssss...", "....sss....."];
const Y_UP = skin(Y_HEAD, [[10, 0], [10, 1], [10, 2], [10, 3], [10, 4], [9, 5]]);
const Y_ARM = { hang: ["...rrrr.....", "..rrrrrr....", "..rrrrr.s...", "..rrrrr.s...", "..rrrrr.s..."], fwd: ["...rrrr.....", "..rrrrrr....", "..rrrrr..s..", "..rrrrr...s.", "..rrrrr....."], none: ["...rrrrr....", "..rrrrrr....", "..rrrrr.....", "..rrrrr.....", "..rrrrr....."] };
const Y_LEGS = {
  stand: ["...uuuu.....", "...uu.uu....", "...ss.ss....", "...ss.ss....", "...nn.nn....", "...kkkkkk..."],
  pass: ["...uuuu.....", "...uu.uu....", "...ss..ss...", "..ss...ss...", "..nn...nn...", "..kkk..kkk.."],
  stride: ["...uuuu.....", "..uu..uu....", "..ss...ss...", ".ss....ss...", ".nn.....nn..", ".kk.....kkk."],
  tuck: ["...uuuu.....", "..uu..uu....", "..ss..ss....", "..kk..kk....", "............", "............"],
  splay: ["...uuuu.....", "..uu...uu...", ".ss.....ss..", "ss.......ss.", "kk.......kk.", "............"],
};
const yBody = (head, arm, legs, rows = {}) => fr([...head, ...Y_ARM[arm], ...Y_LEGS[legs]], rows);
const YOUTH = [
  yBody(Y_HEAD, "hang", "stand"), yBody(Y_HEAD, "fwd", "stride"), yBody(Y_HEAD, "hang", "pass"), yBody(Y_HEAD, "none", "stride"),
  yBody(Y_UP, "none", "tuck"), yBody(Y_HEAD, "none", "splay", { 7: "..rrrrrrsss." }), yBody(Y_HEAD, "hang", "stand"),
  [...blanks(12, 4), ".......vvvv.", "......vvvvvv", "..rrrrrbsss.", "..rrrrrbsks.", "..rrrrrr.ss.", "..rrrr..s...", "..uuuu..s...", "..uuuuu.s...", "...uu.uus...", "...ss.ss.s..", "...ss..ss...", "...nn..nn...", "...kkk.kkk.."],
  yBody(Y_UP, "none", "stand"), yBody(Y_HEAD, "none", "stand", { 8: "..rrrrrrsss." }),
  yBody(fr(Y_HEAD, { 3: "...bsssss...", 4: "...bssks...." }), "none", "stand", { 8: "..rrrsrr...." }),
  [...blanks(12, 3), "....vvvv....", "...vvvvvvvs.", "...bssss..s.", "...bssks..s.", "...bsssssr..", "..rrrrrrr...", "..rrrrrr....", "..rrrrrr....", "..uuuuuu....", "..uu..uu....", "..ss...ss...", ".ss...ss....", ".nn...nn....", ".kkk..kkk..."],
  [...blanks(12, 6), ...Y_HEAD.slice(0, 5), "...rrrr.....", "..rrrrrr....", "..rrrrr.s...", "..rrrrr.s...", "..uuuuusssnk", "..uuuuusssnk"],
];

// The onlookers (14 × 20, no hat): A hair, B long hair, J top, T lower
// half, L legs, N ankles. m a red summer dress; n a white shirt and blue
// trousers. Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 a gladiolus held
// out, 8 the arm out and empty, 9–10 wave, 11–12 walk carrying a bucket.
const P_HEAD = [".....AAAA.....", "....AAAAAA....", "....AAssss....", "...BAsssks....", "...BAssssss...", "...B.ssss.....", "......ss......"];
const P_LEGS = (k) => W_LEGS[k].map((r, y) => (y < 2 ? r : r.replace(/s/g, y < 5 ? "L" : "N").replace(/n/g, "N")));
const pBody = (head, arm, legs, top = W_TOP) => [...head, ...top, ...W_ARM[arm], ...P_LEGS(legs)].map((r, y) => (y >= 10 && y <= 12 ? r.replace(/J/g, "T") : r));
const P_WAVE = (x) => skin(P_HEAD, [[x, 0], [x, 1], [x + 1, 0], [x, 2], [x, 3], [x - 1, 4], [x - 2, 5], [x - 3, 6]].filter(([a, b]) => P_HEAD[b][a] === "."));
const P_OUT = (row) => fr(W_TOP, { [row]: "...JJJJJJJsss." });
const PUBLIEK = [
  pBody(P_HEAD, "hang", "stand"), pBody(P_HEAD, "fwd", "stride"), pBody(P_HEAD, "hang", "pass"), pBody(P_HEAD, "none", "stride"),
  pBody(P_WAVE(12), "none", "tuck"), pBody(P_HEAD, "none", "splay", P_OUT(1)), pBody(P_HEAD, "hang", "stand"),
  dots(pBody(P_HEAD, "none", "stand", P_OUT(2)), [[12, 8, "s"]]), pBody(P_HEAD, "none", "stand", P_OUT(2)),
  pBody(P_WAVE(12), "none", "stand"), pBody(P_WAVE(11), "none", "pass"),
  pBody(P_HEAD, "hang", "stand"), pBody(P_HEAD, "hang", "stride"),
];
const ONLOOKERS = { m: { A: "a", B: "a", J: "r", T: "r", L: "s", N: "s" }, n: { A: "k", J: "n", T: "u", L: "u", N: "u" } };
// The child onlooker (12 × 16, a striped shirt): 0–3 walk, 4 jump, 5 slip,
// 6 stand, 7 a flower held up, 8 the arm out and empty, 9–10 wave on tiptoe.
const K_HEAD = ["....yyyy....", "...yyyyyy...", "...yssss....", "...ysssks...", "....ssss...."];
const K_TOP = ["...rrrr.....", "..nnnnnn...."];
const K_ARM = { hang: ["..rrrrr.s...", "..nnnnn.s..."], fwd: ["..rrrrr..s..", "..nnnnn...s."], none: ["..rrrrr.....", "..nnnnn....."], out: ["..rrrrrsss..", "..nnnnn....."] };
const K_LEGS = {
  stand: ["..uuuuu.....", "...uu.uu....", "...ss.ss....", "...ss.ss....", "...ss.ss....", "...nn.nn....", "...kkkkkk..."],
  stride: ["..uuuuu.....", "..uu...uu...", "..ss...ss...", ".ss.....ss..", ".ss.....ss..", ".nn......nn.", ".kk......kkk"],
  toe: ["..uuuuu.....", "...uu.uu....", "...ss.ss....", "...ss.ss....", "...nn.nn....", "...kk.kk....", "............"],
  splay: ["..uuuuu.....", "..uu...uu...", ".ss.....ss..", "ss.......ss.", "kk.......kk.", "............", "............"],
};
const kBody = (head, arm, legs) => [...head, ...K_TOP, ...K_ARM[arm], ...K_LEGS[legs]];
const K_UP = (x) => skin(K_HEAD, [[x, 0], [x, 1], [x, 2], [x - 1, 3], [x - 2, 4]].filter(([a, b]) => K_HEAD[b][a] === "."));
const KIND = [
  kBody(K_HEAD, "hang", "stand"), kBody(K_HEAD, "fwd", "stride"), kBody(K_HEAD, "hang", "stand"), kBody(K_HEAD, "none", "stride"),
  kBody(K_UP(10), "none", "toe"), kBody(K_HEAD, "out", "splay"), kBody(K_HEAD, "hang", "stand"),
  kBody(K_UP(10), "none", "stand"), kBody(K_HEAD, "out", "stand"),
  kBody(K_UP(10), "none", "toe"), kBody(K_UP(9), "none", "toe"),
];

// Pictures: a gladiolus 5 × 12 (frames: red, pink, orange), the medal 7 × 7
// with arms widened at their ends under a plain green ribbon (7 × 10), walker
// b's straw hat 8 × 4.
const GLAD_ROWS = ["..X..", ".XY..", "..XX.", ".YX..", "..XY.", ".XX..", "..Y..", "..i..", "..ii.", ".ii..", "..i..", "..i.."];
const GLAD_COL = [["r", "d"], ["p", "q"], ["j", "y"]];
const GLAD = GLAD_COL.map(([X, Y]) => GLAD_ROWS.map((r) => r.replace(/X/g, X).replace(/Y/g, Y)));
const MEDAL = ["..mcm..", "..mmm..", "mmmcmmm", "cmcccmc", "mmmcmmm", "..mmm..", "..mcm.."];
const KRUIS = ["..iii..", "..iii..", "..iii..", ...MEDAL];
const HOED = ["..ffff..", "..hhhh..", "ffffffff", ".hhhhhh."];
// The medal pinned on the shirt: a plus of bronze under one ribbon pixel.
const PIN = [".i.", ".m.", "mcm", ".m."];

// The zinc bucket of gladioli (12 × 18): 0 full (five spikes), 1 three, 2
// one, 3 empty.
const SPIKES = [[5, 0, 0], [2, 2, 2], [8, 1, 1], [0, 4, 1], [10, 3, 0]]; // x, top, colour
function bucket(k) {
  const g = grid(12, 18), [P, H] = pen(g);
  SPIKES.slice(0, [5, 3, 1, 0][k]).forEach(([x, top, c]) => {
    const [X, Y] = GLAD_COL[c];
    for (let y = top; y < top + 6; y++) P(x + (y % 2), y, y % 3 ? X : Y);
    for (let y = top + 6; y < 11; y++) P(x + 1, y, "i");
    P(x + 2 - 2 * (x > 6), top + 7, "i");
  });
  H(0, 11, 11, "z"); P(0, 11, "x"); P(11, 11, "x");
  for (let y = 12; y <= 16; y++) { const a = y < 15 ? 1 : 2; H(a, 11 - a - 1, y, "z"); P(11 - a, y, "x"); }
  H(1, 10, 14, "x"); H(2, 9, 17, "x");
  return out(g);
}
const GLADS = [0, 1, 2, 3].map(bucket);
// The roadside tree (30 × 44): a round crown on a trunk four wide, the
// crown above a walker's head; 1: snow on the crown.
function tree(snow) {
  const g = grid(30, 44), [P, H, V] = pen(g);
  for (let y = 0; y <= 21; y++) for (let x = 0; x < 30; x++) {
    const dx = (x - 14.5) / 14.5, dy = (y - 10.5) / 11;
    if (dx * dx + dy * dy <= 1) P(x, y, dx + dy > 0.55 || (x * x + y * 5) % 17 === 0 ? "D" : "C");
  }
  for (let x = 13; x <= 16; x++) V(x, 20, 43, x === 16 ? "a" : "t");
  H(11, 18, 43, "t"); P(12, 42, "t"); P(17, 42, "a");
  if (snow) for (let x = 0; x < 30; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < 12) { P(x, y, "n"); if (y < 6) P(x, y + 1, "n"); } }
  return out(g);
}
const BOOM = [tree(false), tree(true)];

const PIN_OF = (frames, coat) => pinOn(frames, coat, PIN, { down: 2 });
const SNOW = (frames) => snowTop(frames, { rel: true });
const SHADES = (frames) => shadesOn(frames, shadesAt([7, 11], true));
const walkerOf = (k) => tint(WALKER, TINTS[k]);
const ART = {
  walkerA: { frames: walkerOf("a"), pal: VD_PAL },
  walkerB: { frames: walkerOf("b"), pal: VD_PAL },
  walkerC: { frames: walkerOf("c"), pal: VD_PAL },
  walkerD: { frames: walkerOf("d"), pal: VD_PAL },
  walkerBBare: { frames: tint(WALKER.map(bare), TINTS.b), pal: VD_PAL },
  youth: { frames: YOUTH, pal: VD_PAL },
  publiekM: { frames: tint(PUBLIEK, ONLOOKERS.m), pal: VD_PAL },
  publiekN: { frames: tint(PUBLIEK, ONLOOKERS.n), pal: VD_PAL },
  kind: { frames: KIND, pal: VD_PAL },
  walkerSnow: { frames: SNOW(WALKER), ring: false, pal: VD_PAL },
  youthSnow: { frames: SNOW(YOUTH), ring: false, pal: VD_PAL },
  publiekSnow: { frames: SNOW(PUBLIEK), ring: false, pal: VD_PAL },
  kindSnow: { frames: SNOW(KIND), ring: false, pal: VD_PAL },
  walkerShades: { frames: SHADES(WALKER), ring: false, pal: VD_PAL },
  youthShades: { frames: SHADES(YOUTH), ring: false, pal: VD_PAL },
  publiekShades: { frames: SHADES(PUBLIEK), ring: false, pal: VD_PAL },
  kindShades: { frames: SHADES(KIND), ring: false, pal: VD_PAL },
  pinA: { frames: PIN_OF(walkerOf("a"), "u"), ring: false, pal: VD_PAL },
  pinC: { frames: PIN_OF(walkerOf("c"), "e"), ring: false, pal: VD_PAL },
  glad: { frames: GLAD, pal: VD_PAL },
  kruis: { frames: [KRUIS], pal: VD_PAL },
  hoed: { frames: [HOED], pal: VD_PAL },
  emmer: { frames: [GLADS[0]], pal: VD_PAL },
  glads: { frames: GLADS, pal: VD_PAL },
  boom: { frames: BOOM, pal: VD_PAL },
};
const sprites = lazyArt(ART);
// Frame numbers.
const FR = { stand: 6, jump: 4, slip: 5, stoop: 7, up: 8, reach: 9, chest: 10, duck: 11, sit: 12, fan: 13, hold: 7, empty: 8, wave: 9, carry: 11 };
// Where a hand is (px in the actor's unmirrored box): hanging, held out,
// raised; where a gladiolus is held, where the medal hangs from a raised hand.
const HAND = { walker: { out: [27, 23], hang: [16, 6], up: [18, 2] }, youth: { out: [23, 19], hang: [12, 2], up: [14, 0] }, publiek: { out: [27, 21] }, kind: { out: [23, 3] } };

// ---- the story's choices (pure; unit-tested)
const SCENES = ["klaar", "start", "mars", "schaduw", "laat", "opzet", "intocht", "thuis"];
const SPEED = [78, 72, 58, 66], CYCLE = [440, 480, 600, 520];
const DRY = ["clear", "partly", "cloudy", "fog"];
const dayOf = (ctx) => Math.max(0, Math.min(3, Math.floor(+ctx.dayIndex || 0)));
// The afternoon rest in a tree's shade (Tuesday to Thursday): in the heat in
// any dry weather; warm and sunny; on Thursday mild and sunny too.
function shade(ctx) {
  const f = ctx.family, sunny = f === "clear" || f === "partly";
  return dayOf(ctx) < 3 && ctx.phase === "afternoon" && DRY.includes(f) && (ctx.band === "hot" || (sunny && (ctx.band === "warm" || (dayOf(ctx) === 2 && ctx.band === "mild"))));
}
// One sequence: seq is the sequence of the window (0 first). → { scene,
// opener (played first, in the first sequence only), day, n (walkers),
// speed, cycle, gap, beat (the stop of the march: duck, hat, palm, stoop,
// behind, wave or null), who (the stooper), sky (the answer at a hold),
// sit, youthSits, hold, rest (schaduw: rest | short), buckets, onlookers,
// child, pinHold, short, reach, slip, stoopLast, waveOn }
function plan(ctx, seq = 0) {
  seq = Math.max(0, Math.floor(+seq || 0));
  const day = dayOf(ctx), c = cell(ctx), f = ctx.family, band = ctx.band, fri = day === 3;
  const dry = DRY.includes(f), hot = band === "hot", wild = WILD(f), slowWx = f === "rain" || f === "snow";
  let scene;
  if (c === 0) scene = hot && dry ? "mars" : "klaar";
  else if (c === 1) scene = "start";
  else if (c === 2) scene = "mars";
  else if (c === 3) scene = fri ? "intocht" : shade(ctx) && (hot || seq % 2 === 0) ? "schaduw" : "mars";
  else if (c === 4) scene = fri ? "intocht" : "laat";
  else scene = fri ? "thuis" : "laat";
  const sit = dry && band !== "cold" && band !== "freezing";
  const k = (slowWx ? 0.8 : 1) * (hot ? 0.85 : 1) * (scene === "laat" ? 0.8 : 1);
  const N = { klaar: 3, start: 5, mars: fri ? 4 : 5, schaduw: 5, laat: c === 5 ? 2 : 3, intocht: 4, thuis: 3 };
  const beat = f === "storm" ? "duck" : f === "exceptional" ? null : windOf(ctx) === 2 && dry ? "hat" : slowWx ? "palm" : fri ? "wave" : ["stoop", "stoop", "behind"][day];
  return {
    scene, opener: fri && c === 2 && seq === 0 ? "opzet" : null, day,
    n: f === "exceptional" ? 2 : N[scene],
    speed: Math.round(SPEED[day] * k), cycle: Math.round(CYCLE[day] / k),
    gap: f === "storm" ? 14 : f === "fog" ? 18 : 26,
    beat, who: day === 1 ? "c" : "b",
    sky: skyLook(ctx, { warm: true, grey: true }),
    sit, youthSits: day === 2 && sit, hold: day === 0 ? 3500 : 2500,
    rest: scene === "schaduw" ? (hot ? "short" : "rest") : null,
    buckets: fri ? (wild ? 1 : 3) : 0, onlookers: fri ? (wild ? 1 : 3) : 0, child: fri && !wild,
    pinHold: !wild, short: fri && hot, reach: f === "fog" ? 20 : 34,
    slip: band === "freezing" && f !== "snow",
    stoopLast: day === 2 && !wild && f !== "rain", waveOn: !wild,
  };
}
// The walkers of a scene: the four in their order, the youth last when the
// column is five, or on Thursday (the one who falls behind).
function castOf(P, phone) {
  const cap = { klaar: 2, start: 3, mars: P.day === 3 ? 2 : 3, schaduw: 3, laat: 2, intocht: 2, thuis: 3 };
  const n = phone ? Math.min(P.n, cap[P.scene] || 3) : P.n, four = ["a", "b", "c", "d"];
  if (n >= 5 || (P.day === 2 && n >= 3)) return [...four.slice(0, Math.min(4, n - 1)), "y"];
  return four.slice(0, n);
}

// ---- the people
const SHEET = { a: "walkerA", b: "walkerB", c: "walkerC", d: "walkerD", y: "youth", m: "publiekM", n: "publiekN", k: "kind" };
const KINDOF = { y: "youth", m: "publiek", n: "publiek", k: "kind" };
const kindOf = (k) => KINDOF[k] || "walker";
// data-sf-actor: the walkers (the self-test looks for them) and the onlookers.
const ACTOR = { walker: { name: "walker" }, publiek: { name: "publiek" } };
const UMB = { walker: [8, -12], youth: [6, -12], publiek: [8, -12], kind: [6, -12] };
function mk(X, k) {
  const { C, S, look } = X, kind = kindOf(k), who = kind === "walker" || kind === "youth" ? ACTOR.walker : ACTOR.publiek;
  const a = C.actor(S[SHEET[k]], who.name, {
    dress: (el) => LOOKS.dress(X.run, el, look, { umbrella: UMB[kind], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: 90, mouth: [4, 12] }),
  });
  a.k = k;
  a.kind = kind;
  return a;
}
// A gladiolus in the walker's hand (frame col), kept on its body.
function flowerOn(X, a, col) {
  const h = HAND[a.kind] && HAND[a.kind].hang;
  if (!h || a.flower) return;
  a.flower = wearFrame(a.el, X.S.glad, h[0], h[1], "prop", col);
}
const pinOf = (X, a) => (a.k === "a" ? X.S.pinA : a.k === "c" ? X.S.pinC : null);
function pinIt(X, a) { const sp = pinOf(X, a); if (sp && !a.pinned) { X.C.wear(a, sp, "pin"); a.pinned = true; } }
// The medal: held up from the raised hand (when the sky allows the moment),
// a hand to the chest, pinned on, a nod.
async function medal(X, a) {
  const { C, S, P } = X;
  if (P.pinHold) {
    C.pose(a, FR.up);
    const h = HAND[a.kind].up, k = wearFrame(a.el, S.kruis, h[0], h[1], "kruis");
    const ok = await C.wait(1400);
    k.remove();
    if (!ok) return false;
  }
  if (!(await C.hold([[a, FR.chest]], 700))) return false;
  pinIt(X, a);
  C.pose(a, FR.stand);
  nod(X.run, a);
  return C.wait(500);
}
// A gladiolus handed from onlooker O to walker w: held out, reached for, the
// short arc between the hands, kept in the walker's hand; the bucket one
// flower lighter.
async function handOver(X, O, w, B) {
  const { C, S, st } = X, col = st.col++ % 3, dO = Math.sign(w.x - O.x) || 1;
  C.pose(O, FR.hold, dO);
  C.pose(w, FR.reach, -dO);
  const from = onActor(O, HAND[O.kind].out), to = onActor(w, HAND[w.kind].out);
  if (!(await C.toss(S.glad, col, from, to, 10, 350, { wait: 300, mid: true }))) return false;
  flowerOn(X, w, col);
  if (B) bucketDown(X, B);
  C.pose(O, FR.empty);
  C.pose(w, FR.stand);
  if (!(await C.wait(350))) return false;
  C.pose(O, FR.stand);
  return true;
}
// The duck at the sky's own flash in a storm (none within 2.5 s: a short
// wait, no duck), then on at the hurry.
async function duck(C, M) {
  const f = skyFlash();
  if (!f || f.in > 2500) return C.wait(900);
  if (!(await C.wait(f.in))) return false;
  return C.hold(M.map((m) => [m.a, FR.duck]), 700);
}
// The hat in the wind: walker b raises an arm, the hat lifts off and lands
// ahead on the card; b goes bare-headed to it, stoops, puts it on and trots
// back to its place in the column.
async function hatBeat(X, b, L) {
  const { C, S } = X;
  if (!b || b.k !== "b" || !L.c) return true;
  const d = legDir(L), home = b.x, x = onLeg(L, b.x + d * 50);
  C.pose(b, FR.up, d);
  const p = onActor(b, [16, 4]);
  C.swap(b, S.walkerBBare);
  const el = await C.toss(S.hoed, 0, p, { x, y: L.y }, 26, 900, { keep: true, spin: 200 * d });
  if (!el) return false;
  try {
    if (!(await C.walk(b, L, onLeg(L, x - d * 8))) || !(await C.hold([[b, FR.stoop, d]], 500))) return false;
  } finally { el.remove(); }
  C.swap(b, S.walkerB);
  if (!(await C.walk(b, L, home, b.speed * 1.6))) return false;
  C.pose(b, FR.stand, d);
  return C.wait(300);
}
// What a walker says to the sky at a hold: a palm out, a nod, hands warmed,
// a shrug.
async function answer(X, a, ms) {
  const { C, P, run } = X;
  if (P.sky === "palm") return C.hold([[a, FR.reach]], ms);
  if (P.sky === "warm") return C.hold([[a, [FR.stand, FR.chest]]], ms, 380);
  if (P.sky === "shrug") { if (!(await C.hold([[a, FR.reach]], 600))) return false; C.pose(a, FR.stand); return C.wait(Math.max(0, ms - 600)); }
  nod(run, a);
  return C.hold([[a, FR.stand]], ms);
}

// ---- the tree and the buckets
const SHADE_PATCH = { w: 44, h: 3, bg: "#1e2a38", op: 0.28 };
const shadeOn = (ctx) => (ctx.family === "clear" || ctx.family === "partly") && ctx.phase !== "night";
// The decorations of the day: the tree on Tuesday to Thursday, the buckets
// on Friday (onto the Via card, which is kept for the window).
function scenery(run, st, S, ctx, P) {
  const pass = DECOR.forPass(run.owner), cards = pass.length ? pass : DECOR.forDecor(run.owner), phone = innerWidth < 600;
  if (P.day < 3) {
    if (propLive(st.tree)) return;
    const c = (st.treeEl && cards.find((k) => k.el === st.treeEl)) || pickCard(cards, 70, { room: 92, tall: 92, own: ownCard(run) });
    if (!c || (phone && c.room != null && c.room < 92 && pass.length)) return;
    st.treeEl = c.el;
    const w = windOf(ctx), deg = WIND_SWAY[w].deg * 0.4, sp = S.boom;
    st.tree = run.decorate({
      id: "vd-boom", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2,
      reach: turnReach(sp.w, sp.h, [-deg, deg]), pick: onCardEl(c.el),
      draw: (box) => {
        const cx = box.ctx || run.ctx(), patch = shadeOn(cx) ? `<div data-shade style="position:absolute;left:${Math.round((sp.w - SHADE_PATCH.w) / 2)}px;top:${sp.h - SHADE_PATCH.h}px;width:${SHADE_PATCH.w}px;height:${SHADE_PATCH.h}px;background:${SHADE_PATCH.bg};opacity:${SHADE_PATCH.op}"></div>` : "";
        box.el.innerHTML = patch + frameHtml(sp, cx.family === "snow" ? 1 : 0, 0, 0, { foot: true, attrs: "data-crown" });
        sway(box.el.querySelector("[data-crown]"), windOf(cx), { k: 0.4, origin: "50% 100%" });
      },
      grow: fadeIn, leave: fadeOut,
    });
    return;
  }
  if (!st.via || !cards.some((k) => k.el === st.via)) {
    const c = pickCard(cards, phone ? 150 : 240, { room: 56, own: ownCard(run) }) || pickCard(cards, phone ? 120 : 160, {});
    st.via = c ? c.el : null;
    st.glads.forEach((d) => DECOR.retire(d));
    st.glads = [];
  }
}
// How many buckets the Via card takes: three from 420 px, two from 260.
function bucketCount(run, st, P) {
  const c = DECOR.forDecor(run.owner).find((k) => k.el === st.via);
  if (!c || innerWidth < 600) return 1;
  return Math.min(P.buckets, c.width >= 420 ? 3 : c.width >= 260 ? 2 : 1);
}
const FRACS = [0.5, 0.18, 0.82];
// The buckets on the Via card, n of them, each its own spot (they keep off
// each other as decorations on one card do), at frame f (refilled with a
// dip); frac: where a new one is wished.
function buckets(X, n, f, frac) {
  const { run, st, S } = X;
  if (!st.via) return [];
  st.glads = st.glads.filter((d) => propLive(d));
  while (st.glads.length > n) DECOR.retire(st.glads.pop());
  while (st.glads.length < n) {
    const spot = { el: st.via, frac: frac != null ? frac : FRACS[st.glads.length], frame: f };
    const d = cardSpots(run, "vd-glads", [spot], { h: S.glads.h, sprite: () => S.glads, drawn: (box) => { if (windOf(box.ctx || X.ctx) >= 2) sway(box.el.querySelector("[data-spot]").firstChild, windOf(X.ctx), { k: 0.3, origin: "50% 100%" }); } });
    d.spot = spot;
    st.glads.push(d);
  }
  for (const d of st.glads) if (d.spot.frame !== f) { spotFrame(d, d.spot, f); dip(run, d); }
  return st.glads;
}
const dip = (run, d) => { const b = firstBox(d); if (b) run.fx(b.el, [{ opacity: 0.3 }, { opacity: 1 }], { duration: 300, easing: "ease-out" }); };
function bucketDown(X, d) { if (propLive(d) && d.spot.frame < 3) { spotFrame(d, d.spot, d.spot.frame + 1); dip(X.run, d); } }
// Where a bucket stands now (its centre), else its wish.
function bucketX(d, card) {
  if (d.spot.cx != null) return d.spot.cx;
  return card ? card.l + d.spot.frac * (card.r - card.l) : innerWidth / 2;
}
// An onlooker steps in beside the first bucket on the Via card and waves
// now and then; → the actor, or null.
async function onlookerAt(X, legs, k = "m") {
  const { C, st, run } = X, d = st.glads[0], card = d && DECOR.forPass(run.owner).find((c) => c.el === st.via);
  if (!card || !C.tied) return null;
  const L = (legs && legs.find((g) => g.c && g.c.el === st.via)) || cardLeg(card, 1), bx = bucketX(d, card), s = bx < (card.l + card.r) / 2 ? 1 : -1;
  const O = mk(X, k);
  O.L = L;
  await routeStepIn({ C, L }, O, onLeg(L, bx + s * 16), -s, 700);
  return O;
}
const waveFor = (C, O, ms) => (O ? C.hold([[O, [FR.wave, FR.wave + 1]]], ms, 300) : C.wait(0));

// ---- the scenes
const PHONE = () => innerWidth < 600;
const longest = (legs) => legs.reduce((b, L, i) => (Math.abs(L.x1 - L.x0) > Math.abs(legs[b].x1 - legs[b].x0) ? i : b), 0);
// A stop at fraction f of leg j with room behind it on the route for a
// column of n at gap px; else at the earliest place on j or a later leg
// that has it. → { j, L, x }
function stopAt(legs, j, n, gap, f = 0.5) {
  const need = (n - 1) * gap + 8, len = (L) => Math.abs(L.x1 - L.x0);
  let before = legs.slice(0, j).reduce((t, L) => t + len(L), 0);
  for (let g = j; g < legs.length; g++) {
    const L = legs[g], d = legDir(L), want = Math.max(len(L) * (g === j ? f : 0.5), need - before);
    if (want <= len(L) - 20) return { j: g, L, x: L.x0 + d * want };
    before += len(L);
  }
  const L = legs[j];
  return { j, L, x: L.x0 + (L.x1 - L.x0) * f };
}
const room = (X) => (X.look.acc === "umbrella" ? 60 : 48);
const path = (X, max, want) => routeVia(X.run, { side: X.side, room: room(X), max, ...(want ? { want: new Set([want]) } : {}) });
const scene = (X, legs, fn) => castPass(X.run, { side: X.side, legs, speed: X.speed, cycle: X.cycle, stand: FR.stand, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, (C) => fn({ ...X, C }));
const members = (X, kinds) => kinds.map((k, i) => ({ a: mk(X, k), k, i }));
// No two cards to walk: the column strolls along the bottom of the screen
// and stops mid-screen for the scene's beat; from Friday afternoon they
// carry gladioli, the lead wears the medal and holds it up at the stop.
function stroll(X) {
  return scene(X, null, (Y) => {
    const { C, P } = Y, M = members(Y, castOf(P, PHONE())), lead = M[0].a, friday = P.scene === "intocht" || P.scene === "thuis";
    if (friday) M.forEach((m, i) => { flowerOn(Y, m.a, i % 3); if (i === 0) pinIt(Y, m.a); });
    const action = async () => {
      if (friday && P.pinHold) {
        C.pose(lead, FR.up);
        const h = HAND.walker.up, k = wearFrame(lead.el, Y.S.kruis, h[0], h[1], "kruis"), ok = await C.wait(1400);
        k.remove();
        return ok;
      }
      if (P.beat === "duck") return duck(C, M);
      if (P.scene === "start") return C.hold([[lead, FR.up]], 900);
      return answer(Y, lead, 1200);
    };
    return groupPass(C, null, M, { side: Y.side, gap: P.gap, stops: [{ leg: 0, x: innerWidth / 2, action }], maxMs: 16000, edge: 20 });
  });
}
// klaar: three get ready on one card (Friday: the Via card, its bucket and
// an onlooker who waves them off), then walk off one after another.
async function klaar(X) {
  const { run, P, st } = X, cards = DECOR.forPass(run.owner);
  const card = (P.day === 3 && cards.find((c) => c.el === st.via)) || pickCard(cards, 150, { room: room(X), own: ownCard(run) });
  if (!card) return stroll(X);
  const L = cardLeg(card, X.side);
  return scene(X, [L], async (Y) => {
    const { C } = Y, d = legDir(L), kinds = castOf(P, PHONE()), M = kinds.map((k) => mk(Y, k));
    const O = P.day === 3 ? await onlookerAt(Y, [L], "n") : null;
    const mid = (L.x0 + L.x1) / 2 + (O ? -d * 30 : 0);
    for (let i = 0; i < M.length; i++) await routeStepIn({ C, L }, M[i], onLeg(L, mid - d * 30 * (i - 1)), d, 800);
    const [a, b, c] = M;
    if (c) C.pose(c, FR.stoop);
    if (b) C.pose(b, FR.up);
    await $(answer(Y, a, 4000));
    M.forEach((m) => C.pose(m, FR.stand));
    const go = M.map((m, i) => C.wait(i * 600).then((ok) => ok && C.walk(m, L, L.x1)).then((ok) => ok && C.exit(m, d)));
    await $(Promise.all([...go, C.wait(400).then((ok) => ok && waveFor(C, O, 2400))]).then((r) => r.every(Boolean)));
    if (O) await routeStepOut({ C, L: O.L }, O, d);
  });
}
// start: the column fades in as a line at the start of the route, holds
// (the first start the longest; on Thursday the youth sits and is last up),
// the lead raises an arm, and they set off over the cards.
async function start(X) {
  const { P, st } = X, legs = path(X, PHONE() ? 2 : 4, P.day === 3 ? st.via : null);
  if (!legs) return stroll(X);
  return scene(X, legs, async (Y) => {
    const { C } = Y, L = legs[0], d = legDir(L), M = members(Y, castOf(P, PHONE())), lead = M[0].a;
    const O = P.day === 3 ? await onlookerAt(Y, legs) : null;
    const len = Math.abs(L.x1 - L.x0), sp = M.length > 1 ? Math.min(26, (len * 0.8) / (M.length - 1)) : 0;
    await $(Promise.all(M.map((m, i) => C.wait(i * 150).then((ok) => ok && routeStepIn({ C, L }, m.a, onLeg(L, L.x0 + d * sp * (M.length - 1 - i)), d, 900)))));
    M.forEach((m) => { m.g = 0; });
    const y = M.find((m) => m.k === "y");
    if (y && P.youthSits) C.pose(y.a, FR.sit);
    if (P.beat === "duck") { await $(duck(C, M)); M.forEach((m) => C.pose(m.a, FR.stand)); } else await $(answer(Y, lead, P.hold));
    if (y && P.youthSits) { await $(C.wait(500)); C.pose(y.a, FR.stand); }
    await $(C.hold([[lead, FR.up]], 800));
    const off = M.map((m) => walkOff(C, legs, m, { speed: m.a.speed, frame: FR.jump }));
    await $(Promise.all([...off, waveFor(C, O, 3000)]).then((r) => r.every(Boolean)));
  });
}
// mars: the column walks the route; one beat at a stop in the middle of the
// longest leg (the weather's first, else the day's). Friday: past the bucket
// and the onlooker, who waves.
async function mars(X) {
  const { P, st } = X, legs = path(X, PHONE() ? 2 : 4, P.day === 3 ? st.via : null);
  if (!legs) return stroll(X);
  return scene(X, legs, async (Y) => {
    const { C } = Y, M = members(Y, castOf(P, PHONE())), lead = M[0].a, { j, L, x } = stopAt(legs, longest(legs), M.length, P.gap), d = legDir(L);
    const O = P.day === 3 ? await onlookerAt(Y, legs) : null;
    const stops = [], by = (k) => M.find((m) => m.k === k), o = {};
    if (P.beat === "duck") stops.push({ leg: j, x, action: () => duck(C, M) });
    else if (P.beat === "hat") stops.push({ leg: j, x, action: () => hatBeat(Y, (by("b") || {}).a, L) });
    else if (P.beat === "palm") stops.push({ leg: j, x, action: () => C.hold([[lead, FR.reach]], 900) });
    else if (P.beat === "stoop" && by(P.who)) {
      const m = by(P.who);
      stops.push({ leg: j, x, who: (q) => q === m, action: async () => {
        if (!(await C.hold([[m.a, FR.stoop]], 900))) return false;
        const [s0, c0] = [m.a.speed, m.a.cycle];
        Object.assign(m.a, { speed: s0 * 1.6, cycle: c0 * 0.7 });
        Y.run.later(1800, () => Object.assign(m.a, { speed: s0, cycle: c0 }));
        return true;
      } });
    } else if (P.beat === "behind" && by("y")) {
      const y = by("y");
      o.lag = (i, m) => i * (P.gap / lead.speed) * 1000 + (m === y ? (60 / lead.speed) * 1000 : 0);
      o.arrive = (m) => C.pose(m.a, m.i === 0 ? FR.up : FR.stand, m.i === 0 ? -d : d);
      stops.push({ leg: j, x, action: () => C.hold([[lead, FR.stand, d]], 300) });
    }
    const ride = groupPass(C, legs, M, { side: Y.side, gap: P.gap, stand: FR.stand, stops, wait: 9000, slip: P.slip && { frame: FR.slip, min: 90, who: (m) => m.i === 1 }, ...o });
    const near = () => { const p = actorAt(lead.el); return p && Math.abs(p.x - O.x) < 150 && Math.abs(p.y - O.y) < 30; };
    const wave = O ? until(C, near, 16000).then((ok) => ok && waveFor(C, O, 2600)) : null;
    await $(Promise.all([ride, wave]).then(([r]) => r));
    if (O) await routeStepOut({ C, L: O.L }, O, legDir(O.L));
  });
}
// Wait until test() holds (or 6 s); false once halted.
async function until(C, test, ms = 6000) {
  const t = performance.now() + ms;
  while (!test() && performance.now() < t) if (!(await C.wait(100))) return false;
  return true;
}
// The spacing of the resting group: sitters a body apart, in warm sun closer.
const SIT_STEP = 30, STAND_STEP = 22, EDGE = 16; // EDGE: the outer ones' middles this far inside the card
// schaduw: the route ends at the tree; in warm sun two sit in its shade and
// all walk on; in the heat all sit, the straw hats fan, and they get up one
// by one and leave the nearest way.
async function schaduw(X) {
  const { run, P, st } = X, box = firstBox(propLive(st.tree)), r = box && routeToCard(run, st.treeEl, X.side, { room: room(X) });
  const legs = r ? r.legs : path(X, PHONE() ? 2 : 3);
  if (!legs) return stroll(X);
  return scene(X, legs, async (Y) => {
    const { C } = Y, M = members(Y, castOf(P, PHONE())), k = r ? r.k : longest(legs), L = legs[k], d = legDir(L);
    const short = P.rest === "short", n = M.length;
    // apart enough that each figure reads (a sitter is a body wide), closer on a narrow card
    const room = L.c ? L.c.r - L.c.l - 2 * EDGE : Infinity;
    const step = n > 1 ? Math.max(14, Math.min(short ? SIT_STEP : STAND_STEP, room / (n - 1))) : 0, half = (step * (n - 1)) / 2;
    let cx = box && r ? box.x + box.w / 2 : (L.x0 + L.x1) / 2;
    if (L.c && room >= 2 * half) cx = Math.min(L.c.r - EDGE - half, Math.max(L.c.l + EDGE + half, cx));
    const off = (i) => step * ((n - 1) / 2 - i);
    stretchLeg(L, cx - d * half, cx + d * half, EDGE);
    const spots = M.map((m, i) => ({ leg: k, x: onLeg(L, cx + d * off(i)) }));
    const action = async () => {
      M.forEach((m) => C.pose(m.a, short || m.i === 1 || m.i === 2 ? FR.sit : FR.stand, d));
      if (!short) return C.hold(M.map((m) => [m.a, m.i === 1 || m.i === 2 ? FR.sit : FR.stand]), 3000);
      return C.hold(M.map((m) => [m.a, STRAW.has(m.k) ? [FR.fan, FR.fan + 1] : FR.sit]), 5000, 280);
    };
    const end = short && (async (m) => {
      if (!(await C.wait(m.i * 550))) return false;
      C.pose(m.a, FR.stand);
      const at = actorAt(m.a.el), dir = at && at.x < innerWidth / 2 ? -1 : 1;
      if (L.c && !(await C.walk(m.a, L, dir > 0 ? L.c.r - 16 : L.c.l + 16))) return false;
      return C.exit(m.a, dir);
    });
    const stop = { leg: k, x: spots[0].x, spots, action, ...(end ? { end } : {}) };
    return groupPass(C, legs, M, { side: Y.side, gap: P.gap, stand: FR.stand, stops: [stop], wait: 12000 });
  });
}
// laat: the last walkers of the day; at the last leg's end the first stop
// and look back and the lead waves the last one on; on Thursday the last one
// stoops halfway. A storm's duck or the wind's hat comes first.
async function laat(X) {
  const { P } = X, legs = path(X, PHONE() ? 2 : 3);
  if (!legs) return stroll(X);
  return scene(X, legs, async (Y) => {
    const { C } = Y, M = members(Y, castOf(P, PHONE())), lead = M[0].a, last = M[M.length - 1], n = M.length;
    const { j, L, x } = stopAt(legs, longest(legs), n, P.gap, P.stoopLast && !["duck", "hat"].includes(P.beat) ? 0.6 : 0.5), E = legs[legs.length - 1], d = legDir(E), stops = [];
    if (P.beat === "duck") stops.push({ leg: j, x, action: () => duck(C, M) });
    else if (P.beat === "hat" && M.some((m) => m.k === "b")) stops.push({ leg: j, x, action: () => hatBeat(Y, M.find((m) => m.k === "b").a, L) });
    else if (P.stoopLast) stops.push({ leg: j, x, who: (m) => m === last, action: () => C.hold([[last.a, FR.stoop]], 900) });
    if (P.waveOn && n > 1) {
      stops.push({ leg: legs.length - 1, x: E.x1 - d * 20, who: (m) => m !== last, action: async () => {
        C.pose(lead, FR.up, -d);
        M.slice(1, -1).forEach((m) => C.pose(m.a, FR.stand, -d));
        if (!(await until(C, () => { const p = actorAt(last.a.el); return p && Math.abs(p.x - (E.x1 - d * 20)) < 60; }, 7000))) return false;
        M.slice(0, -1).forEach((m) => C.pose(m.a, FR.stand, d));
        return true;
      } });
    }
    return groupPass(C, legs, M, { side: Y.side, gap: P.gap, stand: FR.stand, stops, wait: 9000, lag: (i) => i * (P.gap / lead.speed) * 1000 + (i === n - 1 && n > 1 ? 1800 : 0) });
  });
}
// opzet: Friday's first sequence in the morning: an onlooker carries a bucket
// of gladioli onto the Via card and sets it down (a second one on a wide
// card), waves and goes.
async function opzet(X) {
  const { run, st, S } = X, r = st.via && routeToCard(run, st.via, X.side, { room: room(X) });
  if (!r) { buckets(X, 1, 0); return mars(X); }
  const card = r.card, n = PHONE() || card.width < 420 ? 1 : 2, fracs = n > 1 ? [0.3, 0.72] : [0.5];
  return scene(X, r.legs, async (Y) => {
    const { C } = Y, L = r.legs[r.k];
    const carry = async (k, i) => {
      if (!(await C.wait(i * 1800))) return false;
      const a = mk(Y, k), lo = card.left + 6, w = card.width - 12 - S.glads.w, frac = fracs[i], x = onLeg(L, lo + frac * w + S.glads.w / 2);
      a.carry = FR.carry;
      run.wear(a.el, S.emmer, 9, 3, "prop");
      const m = { a };
      if (!(await walkRoute(C, r.legs, m, r.k, x - legDir(L) * 10, { speed: 50, frame: FR.jump }))) return false;
      propDrop(a);
      a.carry = null;
      buckets(Y, st.glads.length + 1, 0, frac);
      C.pose(a, FR.stand);
      if (!(await C.wait(900)) || !(await waveFor(C, a, 1500))) return false;
      return routeStepOut({ C, L }, a, -legDir(L));
    };
    await $(Promise.all(["m", "n"].slice(0, n).map(carry)).then((x) => x.every(Boolean)));
  });
}
// intocht: Friday afternoon and dusk, the Via Gladiola: an onlooker behind
// each bucket holds out a gladiolus, each walker stops at one and is handed
// it, and at the far end of the card the lead holds up the medal and pins it
// on while the onlookers wave.
async function intocht(X) {
  const { run, st, P } = X, r = st.via && routeToCard(run, st.via, X.side, { room: room(X), whole: !P.short });
  if (!r) return stroll(X);
  const nb = Math.min(bucketCount(run, st, P), P.onlookers);
  const B0 = buckets(X, nb, 0);
  return scene(X, r.legs, async (Y) => {
    const { C } = Y, legs = r.legs, k = r.k, L = legs[k], d = legDir(L), M = members(Y, castOf(P, PHONE()));
    await $(C.wait(150));
    const B = [...B0].sort((p, q) => (bucketX(p, r.card) - bucketX(q, r.card)) * d);
    stretchLeg(L, bucketX(B[0], r.card) - d * (P.reach + 30), bucketX(B[B.length - 1], r.card) + d * 60);
    const kinds = ["m", "n", "k"], O = [];
    for (let j = 0; j < B.length; j++) {
      const who = j === 2 && !P.child ? "n" : kinds[j];
      O.push(mk(Y, who));
      await routeStepIn({ C, L }, O[j], onLeg(L, bucketX(B[j], r.card) + d * 18), -d, 600);
    }
    const nbk = B.length, given = P.n === 2 && P.onlookers === 1 ? 1 : M.length;
    const at = (i) => nbk - 1 - (i % nbk);
    const stops = B.map((b, j) => {
      const x = onLeg(L, bucketX(b, r.card) - d * P.reach);
      return { leg: k, x, who: (m, i) => i < given && at(i) === j, spots: M.map(() => ({ leg: k, x })), action: (m) => handOver(Y, O[j], m.a, b) };
    });
    const far = onLeg(L, Math.max(...O.map((o) => o.x * d)) * d + d * 40);
    stops.push({ leg: k, x: far, who: (m, i) => i === 0, action: async (m) => {
      const w = Promise.all(O.map((o) => C.wait(P.pinHold ? 1400 : 200).then((ok) => ok && waveFor(C, o, 1200))));
      const ok = await medal(Y, m.a);
      return ok && (await w).every(Boolean);
    } });
    const lag = (i) => i * (P.gap / M[0].a.speed) * 1000 + (i >= nbk ? 2600 : 0);
    await $(groupPass(C, legs, M, { side: Y.side, gap: P.gap, stand: FR.stand, stops, lag, wait: 12000, beat: "each" }));
    await Promise.all(O.map((o, j) => C.wait(j * 300).then((ok) => ok && routeStepOut({ C, L }, o, d))));
  });
}
// thuis: Friday evening: the finishers with their flowers (the lead with the
// medal on; one less in exceptional weather) walk the route slowly; the late one is handed the last
// gladiolus at the bucket and pins on the medal; the onlooker waves.
async function thuis(X) {
  const { run, st, P } = X, r = st.via && routeToCard(run, st.via, X.side, { room: room(X), whole: true });
  if (!r) return stroll(X);
  const [b] = buckets(X, 1, 2);
  if (!b) return stroll(X);
  return scene({ ...X, speed: X.speed * 0.8 }, r.legs, async (Y) => {
    const { C } = Y, legs = r.legs, k = r.k, L = legs[k], d = legDir(L), M = members(Y, P.n >= 3 ? ["a", "b", "c"] : ["a", "c"]), n = M.length;
    flowerOn(Y, M[0].a, 0); pinIt(Y, M[0].a); if (n > 2) flowerOn(Y, M[1].a, 2);
    await $(C.wait(150));
    const bx = bucketX(b, r.card);
    stretchLeg(L, bx - d * (P.reach + 30), bx + d * 60);
    const O = mk(Y, "n");
    await routeStepIn({ C, L }, O, onLeg(L, bx + d * 16), -d, 600);
    const late = M[n - 1], x = onLeg(L, bx - d * P.reach), far = onLeg(L, bx + d * 56);
    const stops = [
      { leg: k, x, who: (m) => m === late, spots: M.map(() => ({ leg: k, x })), action: () => handOver(Y, O, late.a, b) },
      { leg: k, x: far, who: (m) => m === late, action: async () => (await Promise.all([medal(Y, late.a), C.wait(P.pinHold ? 1400 : 200).then((ok) => ok && waveFor(C, O, 1200))])).every(Boolean) },
    ];
    const lag = (i) => i * (P.gap / M[0].a.speed) * 1000 + (i === n - 1 ? 3200 : 0);
    await $(groupPass(C, legs, M, { side: Y.side, gap: P.gap, stand: FR.stand, stops, lag, wait: 12000, beat: "each" }));
    await routeStepOut({ C, L }, O, d);
  });
}
const PLAY = { klaar, start, mars, schaduw, laat, opzet, intocht, thuis };

// ---- one sequence
// Test switch (browser tests): the sequence number the plan is given.
const FORCE = { seq: null };
async function play(run, ctx) {
  const S = sprites(), st = run.vd || (run.vd = { seq: 0, tree: null, treeEl: null, via: null, glads: [], col: 0 });
  const seq = st.seq++, side = seq % 2 ? -1 : 1, P = plan(ctx, FORCE.seq != null ? FORCE.seq : seq), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  if (!(await run.settle(1500))) return;
  scenery(run, st, S, ctx, P);
  const X = { run, S, ctx, P, st, side, look, speed: P.speed * k, cycle: P.cycle / k };
  if (P.day === 3 && P.opener !== "opzet") buckets(X, Math.max(1, st.glads.filter((d) => propLive(d)).length), P.scene === "thuis" ? 2 : 0);
  await PLAY[P.opener || P.scene](X);
  await run.sleep(1200);
}

defineSeason({
  id: "vierdaagse-nl",
  name: "De Vierdaagse",
  since: "0.3.1",
  cultures: ["netherlands"],
  date: DATE.nthWeekday(7, 2, 3, 4),
  region: "Gelderland",
  // Four days of walking, Tuesday to Friday, every one a main day; nothing
  // before or after, and every phase of each day plays.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the walkers", select: '[data-sf-actor="walker"]' },
    decor: { name: "the roadside tree", id: "vd-boom", min: 1 },
  },
  internals: {
    VD_PAL, WALKER, YOUTH, PUBLIEK, KIND, GLAD, KRUIS, MEDAL, PIN, HOED, GLADS, BOOM, TINTS, ONLOOKERS, STRAW, ART, FR, HAND, SCENES, SPEED, CYCLE, FORCE,
    sprites, bare, shade, plan, castOf, stopAt, SIT_STEP, STAND_STEP,
  },
});
} // end of the show's own code
}
