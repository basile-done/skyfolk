// Skyfolk 0.2.8, show file "karneval-de": built from src/seasons/karneval-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "karneval-de";
export const helpers = ["route","spots","tiles","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, actorAt, arcFrames, breath, cardLeg, cardSpots, cast, castPass, defineSeason, dots, edgeLeg, edgeStrip, evening, firstBox, frameHtml, glowHtml, grid, groupPass, hl, imgHtml, keepChoice, lazyArt, legDir, legOnCard, nod, onLeg, out, pickCard, puff, px, rise, route, routeVia, setFrame, shadesOn, sharedArt, shown, snowTop, spotFrame, stamp, stretchLeg, sway, sweat, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// karneval-de: Karneval (Western Easter −52 to −47, ties cut Thursday, parades at the weekend, the great parade on Rosenmontag, the straw doll taken away Tuesday night; Ash Wednesday purses washed)
//
// The Rhenish street carnival, six main days and a quiet afterglow (no
// lead-up). Paper streamers lie on every card all week, more each day, a
// few scraps on Ash Wednesday; a plain straw doll hangs from one card's
// corner from Thursday to Tuesday.
//   Thu   women in ladybird and cat costumes, the leader holding a big key
//         up, meet a man on a card: a small pair of scissors snips the
//         lower half of his tie, he laughs and gets a doughnut; the cut
//         ends hang on a string along another card. At dusk the two walk
//         home with the key.
//   Fri   costumed strollers (clown, pirate, ladybird, cat) with doughnuts;
//         one is handed to a spectator, who hops.
//   Sat   a small parade: a drummer, two revellers throwing sweets to a
//   Sun   child in a bee costume and a neighbour; on Sunday a small float
//         with a paper-flower skirt and a bouquet rolls along a card.
//   Mon   the great parade: drummer and trumpeter, revellers, then the
//         float with the carnival prince (an office: robe, crown, sceptre)
//         throwing sweets, chocolate and little flower bunches.
//   Tue   a last parade; at dusk two neighbours with candles take the doll
//         down; at night (the evening) they carry it away by candlelight to
//         a plain straw heap that glows softly once the doll is laid down
//         out of sight (the doll is never drawn in flames); in the small
//         hours a cat walks home alone.
//   Wed   an empty purse washed at a fountain; fish for supper at dusk.
// Weather: snow swallows the thrown sweets (the child digs one out); rain
// makes them bounce off umbrellas and the streamers limp; wind lifts the
// streamers and swings the doll; fog brings the band's notes before the
// band; storm hurries, fewer throws, no flowers, the heap unlit; heat:
// shades, no chocolate, a slower drum; frost: breath, a slip, stamping
// feet, a frozen fountain. Nothing is drunk; no clergy; no real people.

// ---- art
const KV_PAL = {
  ...PAL,
  p: "#e86aa6", t: "#2fb7a8", O: "#f08a2c", m: "#8e4bb8", G: "#e0b43a", // paper, gold
  x: "#d9c27a", X: "#a88a45", // straw
  c: "#33415f", F: "#ffd98a", q: "#8b9098", h: "#c9ccd1", j: "#5aa9d6", // coat, candle, stone, water
};
const KV_B = { ...KV_PAL, r: KV_PAL.p, l: KV_PAL.m }; // the tie-cutters' costumes
const SPEC_B = { ...KV_PAL, c: PAL.e, u: KV_PAL.p }; // green coat, pink hat
const CANDLE_B = { ...KV_PAL, c: PAL.a, u: PAL.r }; // brown coat, red hat
const TIE_B = { ...KV_PAL, r: PAL.u, d: PAL.v }; // the second man's blue tie
const SWEET_T = { ...KV_PAL, r: KV_PAL.t }, SWEET_P = { ...KV_PAL, r: KV_PAL.p };

const vl = (g, x, y0, y1, ch) => { for (let y = y0; y <= y1; y++) px(g, x, y, ch); };
// "x,yC x,yC …" → [[x, y, C]]: S sleeve, H hand, L leg, F foot, else a colour
const spec = (s) => s.split(" ").map((t) => { const [x, y] = t.slice(0, -1).split(","); return [+x, +y, t.slice(-1)]; });
const put = (g, list, map, dx = 0, dy = 0) => list.forEach(([x, y, c]) => px(g, x + dx, y + dy, map[c] || c));

// The 14-wide figures: head rows 0–6, body 7 down, legs the last five rows.
const ARM = Object.fromEntries(Object.entries({
  down: "3,8S 3,9S 3,10S 3,11H 10,8S 10,9S 10,10S 10,11H",
  swing: "3,8S 3,9S 2,10S 2,11H 10,8S 10,9S 11,10S 11,11H",
  up: "3,7S 2,6S 2,5H 10,7S 11,6S 11,5H",
  out: "3,8S 2,8S 1,8H 10,8S 11,8S 12,8H",
  throw: "3,8S 3,9S 3,10S 3,11H 10,8S 11,7S 12,6H",
  give: "3,8S 3,9S 3,10S 3,11H 10,9S 11,9S 12,9H",
  laugh: "3,8S 2,7S 2,6H 10,8S 11,7S 11,6H",
}).map(([k, v]) => [k, spec(v)]));
const LEG = Object.fromEntries(Object.entries({
  a: "5,0L 6,0L 7,0L 8,0L 4,1L 5,1L 8,1L 9,1L 4,2L 9,2L 3,3L 10,3L 2,4F 3,4F 10,4F 11,4F",
  b: "5,0L 6,0L 7,0L 8,0L 5,1L 6,1L 7,1L 8,1L 5,2L 6,2L 7,2L 8,2L 5,3L 6,3L 7,3L 8,3L 4,4F 5,4F 6,4F 7,4F 8,4F 9,4F",
  tuck: "5,0L 6,0L 7,0L 8,0L 4,1L 5,1L 8,1L 9,1L 4,2F 5,2F 8,2F 9,2F",
  splay: "5,0L 6,0L 7,0L 8,0L 4,1L 5,1L 8,1L 9,1L 3,2L 10,2L 2,3L 11,3L 1,4F 2,4F 11,4F 12,4F",
}).map(([k, v]) => [k, spec(v)]));
// frames: 0–3 walk, 4 jump, 5 slip, 6 throw (near arm up), 7 hand over (both hands at chest)
const POSES = [["swing", "a"], ["down", "b"], ["swing", "a"], ["down", "b"], ["up", "tuck"], ["out", "splay"], ["throw", "b"], ["give", "b"]];
const EYES = (g) => { for (let y = 3; y <= 5; y++) hl(g, 4, 9, y, "s"); hl(g, 5, 8, 6, "s"); px(g, 6, 4, "k"); px(g, 8, 4, "k"); };
// The costumes: head(g), torso(x, y), sleeves [far, near], hand, legs(x), shoes, extra(g, frame).
const COSTUME = {
  clown: {
    head(g) { [5, 8].forEach((x) => px(g, x, 0, "O")); hl(g, 3, 10, 1, "O"); hl(g, 3, 10, 2, "O"); EYES(g); [3, 4].forEach((y) => { px(g, 3, y, "O"); px(g, 10, y, "O"); }); px(g, 9, 5, "r"); px(g, 10, 5, "r"); px(g, 7, 6, "r"); },
    torso: (x, y) => (y === 7 ? "n" : (x === 5 && y === 9) || (x === 8 && y === 11) || (x === 5 && y === 13) ? "r" : x < 7 ? "u" : "y"),
    sleeves: ["u", "y"], hand: "n", legs: (x) => (x < 7 ? "u" : "y"), shoes: "k", big: true,
  },
  pirate: {
    head(g) { hl(g, 5, 8, 0, "k"); hl(g, 3, 10, 1, "k"); hl(g, 2, 11, 2, "y"); EYES(g); px(g, 4, 3, "a"); },
    torso: (x, y) => (y === 13 ? "r" : y === 14 ? "a" : y % 2 ? "n" : "u"),
    sleeves: ["n", "n"], hand: "s", legs: () => "a", shoes: "b", extra: (g) => { px(g, 10, 13, "r"); px(g, 10, 14, "r"); },
  },
  ladybird: {
    head(g) { px(g, 3, 0, "r"); px(g, 10, 0, "r"); px(g, 4, 1, "k"); px(g, 9, 1, "k"); hl(g, 5, 8, 1, "k"); hl(g, 4, 9, 2, "k"); EYES(g); },
    torso: (x, y) => ((y === 7 || y === 14) && (x === 4 || x === 9) ? null : x === 7 || [[5, 9], [5, 12], [9, 10], [9, 13]].some(([a, b]) => a === x && b === y) ? "k" : "r"),
    sleeves: ["k", "k"], hand: "s", legs: () => "k", shoes: "k",
  },
  cat: {
    head(g) { px(g, 4, 0, "l"); px(g, 9, 0, "l"); hl(g, 4, 9, 1, "l"); px(g, 5, 1, "p"); px(g, 8, 1, "p"); hl(g, 3, 10, 2, "l"); EYES(g); [3, 4, 5].forEach((y) => { px(g, 3, y, "l"); px(g, 10, y, "l"); }); px(g, 4, 5, "k"); px(g, 9, 5, "k"); px(g, 7, 5, "p"); },
    torso: (x, y) => (y === 9 || y === 11 || y === 13 ? "a" : "l"),
    sleeves: ["l", "l"], hand: "s", legs: () => "l", shoes: "a",
    // the tail curls up behind and swings a pixel through the walk
    extra: (g, f) => { const s = f % 2; [[2, 13], [1, 12], [1 - s, 11], [1 - s, 10]].forEach(([x, y]) => px(g, x, y, "l")); px(g, 2 - s, 9, "a"); },
  },
};
// One 14-wide figure: a costume (or the tie man) in a pose; H rows tall.
function fig14(c, arms, legs, f, H = 20, o = {}) {
  const g = grid(14, H), T = H - 6;
  if (c.head) c.head(g);
  for (let y = 7; y <= T; y++) for (let x = 4; x <= 9; x++) { const ch = c.torso(x, y); if (ch) px(g, x, y, ch); }
  if (c.extra) c.extra(g, f);
  for (const [x, y, k] of ARM[arms] || arms) px(g, x, y, k === "S" ? c.sleeves[x < 7 ? 0 : 1] : k === "H" ? c.hand : k);
  for (const [x, y, k] of LEG[legs]) px(g, x, T + 1 + y, k === "L" ? c.legs(x) : c.shoes);
  if (c.big) for (const [x, y, k] of LEG[legs]) if (k === "F") { px(g, x - 1, T + 1 + y, c.shoes); px(g, x + 1, T + 1 + y, c.shoes); }
  if (o.after) o.after(g, f);
  return out(g);
}
const REVELLER = Object.fromEntries(Object.keys(COSTUME).map((k) => [k, POSES.map(([a, l], f) => fig14(COSTUME[k], a, l, f))]));
// The drummer: the clown with a round drum on the chest; the near stick up and down.
const DRUM = (g) => { hl(g, 8, 12, 10, "r"); for (let y = 11; y <= 13; y++) { px(g, 8, y, "r"); hl(g, 9, 11, y, "l"); px(g, 12, y, "r"); } hl(g, 8, 12, 14, "r"); px(g, 10, 12, "y"); px(g, 11, 13, "y"); };
const DRUMMER = [0, 1, 2, 3, 4, 5].map((f) => fig14(COSTUME.clown, f === 4 ? "up" : f === 5 ? "out" : spec(`3,8S 3,9S 3,10S 3,11H 10,8S 11,9H ${f % 2 ? "12,9a 13,10a" : "12,8a 13,7a"}`), POSES[f][1], f, 20, { after: DRUM }));
// The trumpeter: the pirate without his hat, a gold trumpet at the mouth (6: the bell up).
const TRUMPET = ["10,5G 11,5G 12,5G 13,4G 13,5G 13,6G", "10,5G 11,4G 12,4G 13,2G 13,3G 13,4G"].map(spec);
const HAIR = { ...COSTUME.pirate, head(g) { hl(g, 4, 9, 1, "a"); hl(g, 4, 9, 2, "a"); EYES(g); px(g, 4, 3, "a"); } };
const TRUMPETER = [0, 1, 2, 3, 4, 5, 6].map((f) => fig14(HAIR, spec(`${f === 4 ? "3,7S 2,6S 2,5H" : f === 5 ? "3,8S 2,8S 1,8H" : "3,8S 3,9S 3,10S 3,11H"} 10,8S 11,7S 11,6H`), POSES[Math.min(f, 6)][1], f, 20, { after: (g) => put(g, TRUMPET[f === 6 ? 1 : 0], {}) }));
// The man whose tie is cut, 14 × 22: bare-headed, navy jacket, a long tie
// (cut: it ends at row 11). 0–3 walk, 4 jump, 5 slip, 6 stand, 7 laugh.
const tieCostume = (cut) => ({
  head(g) { hl(g, 5, 8, 0, "a"); hl(g, 4, 9, 1, "a"); px(g, 4, 2, "a"); hl(g, 5, 9, 2, "s"); EYES(g); },
  torso: (x, y) => (x === 7 && y >= 8 && y <= (cut ? 11 : 16) ? (y === 8 ? "d" : "r") : x === 6 || x === 7 ? "n" : "c"),
  sleeves: ["c", "c"], hand: "s", legs: () => "k", shoes: "k",
});
const TIE_POSES = [...POSES.slice(0, 6), ["down", "b"], ["laugh", "b"]];
const tieMan = (cut) => TIE_POSES.map(([a, l], f) => fig14(tieCostume(cut), a, l, f, 22, { after: (g) => { if (f === 7) { px(g, 6, 6, "d"); px(g, 7, 6, "d"); } } }));
const TIEMAN = tieMan(false), TIEMAN_CUT = tieMan(true);

// The 12-wide figures (neighbours with candles, the washer): hat rows 0–2,
// face 3–6, coat 7–14, legs 15–17.
const ARM12 = Object.fromEntries(Object.entries({
  down: "2,8S 2,9S 2,10S 2,11H 9,8S 9,9S 9,10S 9,11H", swing: "2,8S 2,9S 1,10S 1,11H 9,8S 9,9S 10,10S 10,11H",
  up: "2,7S 1,6S 1,5H 9,7S 10,6S 10,5H", out: "2,8S 1,8S 0,8H 9,8S 10,8S 11,8H",
  fdown: "2,8S 2,9S 2,10S 2,11H", fswing: "2,8S 2,9S 1,10S 1,11H", fup: "2,7S 1,6S 1,5H", fout: "2,8S 1,8S 0,8H",
  candle: "9,8S 9,9S 10,10H 10,7F 11,7F 10,8h 11,8h 10,9h 11,9h", reach: "2,7S 2,6S 2,5S 2,4H", hold: "9,7S 10,6S 10,5S 10,4S 10,3H",
}).map(([k, v]) => [k, spec(v)]));
const LEG12 = Object.fromEntries(Object.entries({
  a: "4,0k 5,0k 6,0k 7,0k 3,1k 4,1k 7,1k 8,1k 2,2k 3,2k 8,2k 9,2k", b: "4,0k 5,0k 6,0k 7,0k 4,1k 5,1k 6,1k 7,1k 3,2k 4,2k 5,2k 6,2k 7,2k 8,2k",
  tuck: "4,0k 5,0k 6,0k 7,0k 3,1k 4,1k 7,1k 8,1k", splay: "4,0k 5,0k 6,0k 7,0k 2,1k 3,1k 8,1k 9,1k 1,2k 2,2k 9,2k 10,2k",
}).map(([k, v]) => [k, spec(v)]));
function fig12(o, arms, legs, dy = 0) {
  const g = grid(12, 18), P = (x, y, ch) => px(g, x, y + dy, ch);
  hl(g, 4, 7, dy, "u"); hl(g, 3, 8, 1 + dy, "u"); hl(g, 3, 8, 2 + dy, "u");
  for (let y = 3; y <= 5; y++) hl(g, 4, 7, y + dy, "s");
  hl(g, 5, 6, 6 + dy, "s"); P(5, 4, "k"); P(7, 4, "k");
  for (let y = 7; y <= 14; y++) if (y + dy <= 15) hl(g, 3, 8, y + dy, y === 7 && o.ruff ? "n" : "c");
  for (const a of arms) put(g, ARM12[a], { S: "c", H: "s" }, 0, dy);
  if (legs) put(g, LEG12[legs], {}, 0, 15);
  return out(g);
}
// The neighbours who take the doll away: 0–3 walk, 4 jump, 5 slip, 6 stand,
// 7 reach up; a small glass candle in the near hand at chest height.
const CANDLER = [["fswing", "a"], ["fdown", "b"], ["fswing", "a"], ["fdown", "b"], ["fup", "tuck"], ["fout", "splay"], ["fdown", "b"], ["reach", "b"]].map(([a, l]) => fig12({}, [a, "candle"], l));
// The Ash Wednesday washer: a last bit of ruff at the neck. 6 kneel, 7 the purse held up.
const KNEEL = (g) => { hl(g, 4, 9, 16, "k"); px(g, 9, 17, "k"); hl(g, 2, 4, 17, "k"); put(g, spec("9,11S 10,12S 10,13S 11,14H 2,11S 2,12S 2,13S 2,14H"), { S: "c", H: "s" }); };
const WASHER = [["swing", "a"], ["down", "b"], ["swing", "a"], ["down", "b"], ["up", "tuck"], ["out", "splay"], null, ["hold", "b"]].map((p) => {
  if (p) return fig12({ ruff: true }, p[0] === "hold" ? ["hold", "fdown"] : [p[0]], p[1]);
  const g = fig12({ ruff: true }, [], null, 3).map((r) => [...r]);
  KNEEL(g);
  return out(g);
});

// Spectators, 12 × 16, in winter coats with a scarf: 0 stand, 1 arms up
// (catch), 2 holding, 3 a happy hop.
function spectator(pose) {
  const g = grid(12, 16), dy = pose === 3 ? -1 : 0, H = (a, b, y, c) => hl(g, a, b, y + dy, c), P = (x, y, c) => px(g, x, y + dy, c);
  H(4, 7, 0, "u"); H(3, 8, 1, "u");
  for (let y = 2; y <= 4; y++) H(4, 7, y, "s");
  P(5, 3, "k"); P(7, 3, "k"); H(5, 6, 5, "s"); H(3, 8, 6, "r");
  for (let y = 7; y <= 12; y++) H(3, 8, y, "c");
  H(4, 5, 13, "k"); H(7, 8, 13, "k"); H(4, 5, 14, "k"); H(7, 8, 14, "k"); H(3, 5, 15, "k"); H(7, 9, 15, "k");
  const arms = pose === 1 || pose === 3 ? "2,7c 2,6c 2,5c 2,4s 9,7c 9,6c 9,5c 9,4s" : pose === 2 ? "2,7c 2,8c 3,9s 9,7c 9,8c 8,9s" : "2,7c 2,8c 2,9c 2,10s 9,7c 9,8c 9,9c 9,10s";
  put(g, spec(arms), {}, 0, dy);
  return out(g);
}
const SPECTATOR = [0, 1, 2, 3].map(spectator);
// A small child in a bee costume, 10 × 13: 0–3 as the spectators, 4 dig (bent, arms down).
function kid(pose) {
  const g = grid(10, 13), dy = pose === 3 ? -1 : 0, dg = pose === 4 ? 2 : 0, H = (a, b, y, c) => hl(g, a, b, y + dy, c), P = (x, y, c) => px(g, x, y + dy, c);
  for (let y = 5; y <= 9; y++) H(2, 7, y, y % 2 ? "y" : "k");
  P(3 + dg / 2, dg, "k"); P(6 + dg / 2, dg, "k"); H(3 + dg / 2, 6 + dg / 2, 1 + dg, "k");
  for (let y = 2; y <= 4; y++) H(3 + dg / 2, 6 + dg / 2, y + dg, "s");
  P(4 + dg / 2, 3 + dg, "k"); P(6 + dg / 2, 3 + dg, "k");
  H(3, 3, 10, "k"); H(3, 3, 11, "k"); H(6, 6, 10, "k"); H(6, 6, 11, "k"); H(2, 3, 12, "k"); H(6, 7, 12, "k");
  const arms = { 0: "1,6y 1,7y 1,8s 8,6y 8,7y 8,8s", 1: "1,5y 1,4y 1,3s 8,5y 8,4y 8,3s", 2: "1,6y 2,7s 8,6y 7,7s", 3: "1,5y 1,4y 1,3s 8,5y 8,4y 8,3s", 4: "8,8y 8,9y 9,10s 1,7y 1,8y 1,9s" }[pose];
  put(g, spec(arms), {}, 0, dy);
  return out(g);
}
const KID = [0, 1, 2, 3, 4].map(kid);

// The float, 46 × 26: four wheels (the spokes turn), a skirt of 2 × 2
// paper flowers in brick order, a gold rail; the thrower (the clown's top
// rows) on the front half, the carnival prince on the back half (robe with a
// white trim, a small crown, a short sceptre; he waves in frames 1 and 3).
// 0–1 rolling, 2–3 rolling with the thrower's arm up.
const WHEEL = [[".kkk.", "kkhkk", "k.h.k", ".kkk."], [".kkk.", "k.h.k", "kkhkk", ".kkk."]];
const PAPER = "rpytO";
function floatFrame(f, prince) {
  const g = grid(46, 26);
  for (const cx of [6, 15, 30, 39]) WHEEL[f % 2].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, cx - 2 + x, 22 + y, ch)));
  hl(g, 2, 43, 21, "a");
  for (let y = 14; y <= 20; y++) for (let x = 1; x <= 44; x++) { const by = (y - 14) >> 1, bx = (x + (by % 2)) >> 1; px(g, x, y, PAPER[(bx + by * 2) % 5]); }
  hl(g, 1, 44, 13, "G");
  const cl = REVELLER.clown[f >= 2 ? 6 : 1];
  for (let y = 0; y <= 8; y++) for (let x = 0; x < 14; x++) if (cl[y][x] !== ".") px(g, 29 + x, 4 + y, cl[y][x]);
  if (prince) {
    [5, 7, 9].forEach((x) => px(g, x, 1, "G")); hl(g, 5, 9, 2, "G");
    for (let y = 3; y <= 5; y++) hl(g, 5, 9, y, "s");
    px(g, 8, 4, "k"); hl(g, 4, 10, 6, "n");
    for (let y = 7; y <= 12; y++) { hl(g, 4, 10, y, "r"); px(g, 4, y, "n"); }
    vl(g, 12, 3, 10, "G"); px(g, 12, 2, "y"); px(g, 11, 8, "s");
    put(g, spec(f % 2 ? "3,6r 3,5r 3,4s" : "3,8r 3,9s"), {});
  }
  return out(g);
}
const FLOAT = [0, 1, 2, 3].map((f) => floatFrame(f, true)), FLOAT_SMALL = [0, 1, 2, 3].map((f) => floatFrame(f, false));
// dark glasses for the prince and the thrower (the small float: the thrower's only), on the float's outlined grid
const floatShades = (prince) => FLOAT.map(() => { const g = grid(48, 28); if (prince) hl(g, 7, 10, 5, "k"); hl(g, 35, 38, 9, "k"); return out(g); });
const FLOAT_SHADES = floatShades(true), FLOAT_SMALL_SHADES = floatShades(false);
// On top of the float (no outline, worn on its grid at x 15): 0 a giant bouquet, 1 a giant wrapped sweet.
function floatTop(k) {
  const g = grid(16, 14);
  if (k === 0) {
    [[7, 9], [8, 9], [7, 10], [8, 10], [7, 11], [8, 11], [7, 12], [8, 12], [7, 13], [8, 13], [6, 8], [9, 8], [5, 7], [10, 7]].forEach(([x, y]) => px(g, x, y, "e"));
    [[4, 2, "r"], [8, 1, "y"], [12, 2, "p"], [3, 6, "y"], [7, 5, "p"], [11, 5, "r"], [5, 9, "t"], [10, 9, "y"]].forEach(([x, y, c]) => {
      [[0, -1], [-1, 0], [1, 0], [0, 1]].forEach(([dx, dy]) => px(g, x + dx, y + dy, c)); px(g, x, y, c === "y" ? "n" : "y");
    });
  } else {
    for (let y = 4; y <= 10; y++) hl(g, y === 4 || y === 10 ? 5 : 4, y === 4 || y === 10 ? 10 : 11, y, "O");
    hl(g, 5, 9, 5, "n");
    for (let y = 3; y <= 11; y++) { const w = Math.abs(y - 7); hl(g, 3 - Math.min(3, w), 3, y, "y"); hl(g, 12, 12 + Math.min(3, w), y, "y"); }
  }
  return out(g);
}
const FLOAT_TOP = [floatTop(0), floatTop(1)];

// Small things.
const SWEET = ["r...r", ".rnr.", ".rrr.", "r...r"];
const BAR = ["aannaa", "aannaa", "aannaa"];
const BUNCH = ["r.p.y", ".rpy.", "..e..", ".eee.", "..e..", "..e..", "..e.."];
const DOUGHNUT = [".lll.", "lnlnl", "ll.ll", "lnlnl", ".lll."];
const TIE_BIT = ["rrr", "rdr", "rrr", "rrr", "rrr", ".r."];
const KEY = [".GG......", "G..GGGGGG", "G..G..G.G", ".GG......"];
const SCISSORS = [["hh.hh", "..r..", ".r.r."], [".hhh.", "..r..", ".r.r."]];
// A string along a card top with cut tie ends (0 bare, 1–4 in four colours).
// The string is two-tone (light over dark) so it reads on a light card and on a dark one.
const TIES = [null, "r", "u", "e", "m"].map((c) => ["hhhhhh", "kkkkkk", ...(c ? ["..k...", `..${c}${c}..`, `..${c}${c}..`, `..${c}${c}..`, `..${c}${c}..`, `...${c}..`] : Array(6).fill("......"))]);
// The straw doll: hat, old jacket, a round face of two dots (no mouth), straw
// limbs with ragged ends, hanging (its cord, 4 px, is drawn thin by the
// decoration: outlined it would read as a pointed hat).
function doll() {
  const g = grid(10, 18);
  hl(g, 3, 6, 4, "k"); hl(g, 1, 8, 5, "k");
  for (let y = 6; y <= 8; y++) hl(g, 3, 6, y, "x");
  px(g, 4, 7, "k"); px(g, 6, 7, "k");
  for (let y = 9; y <= 13; y++) hl(g, 2, 7, y, "a");
  put(g, spec("1,10x 0,11X 0,12x 9,11X 9,12x 8,10x"), {});
  for (let y = 14; y <= 16; y++) { px(g, 3, y, "x"); px(g, 4, y, "X"); px(g, 5, y, "x"); px(g, 6, y, "X"); }
  put(g, spec("2,17x 4,17X 5,17x 7,17X"), {});
  return out(g);
}
const NUBBEL = [doll()];
// The doll as it is carried, 8 × 12 at the same scale: the same hat, face,
// jacket and straw, drawn smaller so it stays well under its carrier's size.
const DOLL_CARRIED = (() => {
  const g = grid(8, 12);
  hl(g, 2, 5, 0, "k"); hl(g, 0, 7, 1, "k");
  for (let y = 2; y <= 4; y++) hl(g, 2, 5, y, "x");
  px(g, 3, 3, "k"); px(g, 5, 3, "k");
  for (let y = 5; y <= 7; y++) hl(g, 1, 6, y, "a");
  put(g, spec("0,5x 0,6X 0,7x 0,8X 7,5x 7,6X 7,7x 7,8X"), {});
  for (let y = 8; y <= 10; y++) { px(g, 2, y, "x"); px(g, 3, y, "X"); px(g, 4, y, "x"); px(g, 5, y, "X"); }
  put(g, spec("1,11x 3,11X 4,11x 6,11X"), {});
  return [out(g)];
})();
const HEAP = [0, 1].map((f) => {
  const rows = ["......x.......", "...x.xXx.x....", "..xXxXxXxXx...", ".xXxXxXxXxXx..", "xXxXxXxXxXxXx.", "XxXxXxXxXxXxXx", "XXXXXXXXXXXXXX"];
  return f ? rows.map((r, y) => (y < 3 ? r.replace(/x/g, "O") : r)) : rows;
});
const PURSE = [[".GGG.", "aaaaa", "aaaaa", "aaaaa", ".aaa."], ["a...a", "ahhha", ".hhh.", ".hhh.", "..G.."]];
// A round stone basin on a short pillar: 0–2 the jet stepping, 3 frozen (icicles).
const FOUNTAIN = [0, 1, 2, 3].map((f) => {
  const g = grid(18, 14);
  if (f < 3) { vl(g, 8, 1 + f, 5, "j"); px(g, 6 + f, 1 + f, "j"); px(g, 11 - f, 2, "j"); } else { vl(g, 8, 3, 5, "g"); px(g, 7, 4, "g"); px(g, 9, 4, "g"); }
  hl(g, 1, 16, 5, "h"); hl(g, 2, 15, 6, f < 3 ? "j" : "g"); hl(g, 2, 15, 7, "q"); hl(g, 3, 14, 8, "q"); hl(g, 4, 13, 9, "q");
  for (let y = 10; y <= 12; y++) { hl(g, 7, 10, y, "q"); px(g, 7, y, "h"); }
  hl(g, 4, 13, 13, "q");
  if (f === 3) [3, 6, 11, 14].forEach((x) => px(g, x, 8, "g"));
  return out(g);
});
const FISH = ["..hhhh..h", ".hkhhhhhh", "nnnnnnnnn", ".nnnnnnn."];
const NOTE = ["...k.", "...kk", "...k.", "...k.", ".yyk.", "yyyk.", ".yy.."];

// Overlays on the outlined grids.
const snow = (frames, o) => snowTop(frames, { maxRow: 2, thick: 2, rel: true, ...o });
const shades = (frames, row, x0, x1) => shadesOn(frames, (f, i) => [typeof row === "function" ? row(i) : row, x0, x1]);
const ART = {
  clown: { frames: REVELLER.clown, pal: KV_PAL }, pirate: { frames: REVELLER.pirate, pal: KV_PAL },
  ladybird: { frames: REVELLER.ladybird, pal: KV_PAL }, cat: { frames: REVELLER.cat, pal: KV_PAL },
  ladyB: { frames: REVELLER.ladybird, pal: KV_B }, catB: { frames: REVELLER.cat, pal: KV_B },
  drummer: { frames: DRUMMER, pal: KV_PAL }, trumpeter: { frames: TRUMPETER, pal: KV_PAL },
  tieMan: { frames: TIEMAN, pal: KV_PAL }, tieManCut: { frames: TIEMAN_CUT, pal: KV_PAL },
  tieMan2: { frames: TIEMAN, pal: TIE_B }, tieMan2Cut: { frames: TIEMAN_CUT, pal: TIE_B },
  candlerA: { frames: CANDLER, pal: KV_PAL }, candlerB: { frames: CANDLER, pal: CANDLE_B },
  washer: { frames: WASHER, pal: KV_PAL },
  specA: { frames: SPECTATOR, pal: KV_PAL }, specB: { frames: SPECTATOR, pal: SPEC_B },
  kid: { frames: KID, pal: KV_PAL },
  specSnow: { frames: snow(SPECTATOR), ring: false, pal: KV_PAL }, kidSnow: { frames: snow(KID), ring: false, pal: KV_PAL },
  specShades: { frames: shades(SPECTATOR, (i) => (i === 3 ? 2 : 3), 4, 7), ring: false, pal: KV_PAL },
  kidShades: { frames: shadesOn(KID, (f, i) => (i === 4 ? [5, 4, 7] : [i === 3 ? 2 : 3, 3, 6])), ring: false, pal: KV_PAL },
  float: { frames: FLOAT, pal: KV_PAL }, floatSmall: { frames: FLOAT_SMALL, pal: KV_PAL },
  floatTop: { frames: FLOAT_TOP, ring: false, pal: KV_PAL },
  sweetR: { frames: [SWEET], pal: KV_PAL }, sweetT: { frames: [SWEET], pal: SWEET_T }, sweetP: { frames: [SWEET], pal: SWEET_P },
  bar: { frames: [BAR], pal: KV_PAL }, bunch: { frames: [BUNCH], pal: KV_PAL }, doughnut: { frames: [DOUGHNUT], pal: KV_PAL },
  tieBit: { frames: [TIE_BIT], pal: KV_PAL }, key: { frames: [KEY], pal: KV_PAL }, scissors: { frames: SCISSORS, pal: KV_PAL },
  ties: { frames: TIES, ring: false, pal: KV_PAL },
  nubbel: { frames: NUBBEL, pal: KV_PAL }, dollCarried: { frames: DOLL_CARRIED, pal: KV_PAL },
  heap: { frames: HEAP, pal: KV_PAL }, purse: { frames: PURSE, pal: KV_PAL },
  fountain: { frames: FOUNTAIN, pal: KV_PAL }, fishPlate: { frames: [FISH], pal: KV_PAL }, note: { frames: [NOTE], ring: false, pal: KV_PAL },
  clownSnow: { frames: snow(REVELLER.clown), ring: false, pal: KV_PAL }, pirateSnow: { frames: snow(REVELLER.pirate), ring: false, pal: KV_PAL },
  ladySnow: { frames: snow(REVELLER.ladybird), ring: false, pal: KV_PAL }, catSnow: { frames: snow(REVELLER.cat), ring: false, pal: KV_PAL },
  trumpSnow: { frames: snow(TRUMPETER), ring: false, pal: KV_PAL }, tieSnow: { frames: snow(TIEMAN), ring: false, pal: KV_PAL },
  candlerSnow: { frames: snow(CANDLER), ring: false, pal: KV_PAL }, washerSnow: { frames: snow(WASHER), ring: false, pal: KV_PAL },
  floatSnow: { frames: snowTop(FLOAT, { maxRow: 13 }), ring: false, pal: KV_PAL }, floatSmallSnow: { frames: snowTop(FLOAT_SMALL, { maxRow: 13 }), ring: false, pal: KV_PAL },
  revShades: { frames: shades(REVELLER.clown, 4, 5, 9), ring: false, pal: KV_PAL }, tieShades: { frames: shades(TIEMAN, 4, 5, 9), ring: false, pal: KV_PAL },
  smallShades: { frames: shades(WASHER, (i) => (i === 6 ? 7 : 4), 4, 7), ring: false, pal: KV_PAL }, floatShades: { frames: FLOAT_SHADES, ring: false, pal: KV_PAL },
  floatSmallShades: { frames: FLOAT_SMALL_SHADES, ring: false, pal: KV_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const REV = ["clown", "pirate", "ladybird", "cat"];
const shuffle = (list, rnd) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// One sequence's plan. rnd: chance (the costumes, the float's top, the
// number of the float's throws). → { scene: ties | stroll | parade |
// last-parade | take-down | procession | late | purse, day (0–5), wind
// (0 limp … 3 storm), members, crowd, throws (by the band), give (handed,
// not thrown), float (small | great | null), floatTop, floatThrows,
// floatSpeed, items, streamers { density, style }, nubbel, grow, home,
// second, women, heap { lit, glow, steam }, candlers, frozen, fish, breath,
// stamp, skip, catchMs, speed, legs }
function plan(ctx, rnd = Math.random) {
  if (typeof rnd !== "function") rnd = Math.random;
  const fam = ctx.family, ph = ctx.phase, band = ctx.band, after = ctx.part !== "day";
  const i = after ? 0 : Math.max(0, Math.min(5, ctx.dayIndex | 0));
  const storm = fam === "storm", exc = fam === "exceptional", wet = fam === "rain" || storm, hot = band === "hot";
  const wind = windOf(ctx);
  const scene = after ? "purse" : i === 5 ? (ph === "dusk" ? "take-down" : ph === "night" ? (ctx.rising === true ? "late" : "procession") : "last-parade")
    : ["ties", "stroll", "parade", "parade", "parade"][i];
  const revs = shuffle(REV, rnd), great = !after && i === 4;
  const float = scene === "parade" && i >= 3 ? (great ? "great" : "small") : null;
  const members = scene === "stroll" ? revs.slice(0, ph === "afternoon" ? 4 : 3)
    : great ? ["drummer", "trumpeter", revs[0], revs[1]]
    : scene === "parade" || scene === "last-parade" ? ["drummer", revs[0], revs[1]] : scene === "late" ? ["cat"] : [];
  const crowd = scene === "stroll" ? ["a"] : great ? ["a", "b", "kid"] : scene === "parade" || scene === "last-parade" ? ["kid", rnd() < 0.5 ? "a" : "b"] : [];
  return {
    scene, day: i, wind, members, crowd, cast: great ? "great" : scene === "parade" || scene === "last-parade" ? "small" : null, extra: float === "small" ? revs[2] : null,
    throws: exc ? 0 : scene === "last-parade" ? 1 : scene === "parade" ? 2 : 0, give: exc,
    float, floatTop: !after && i === 3 ? 0 : rnd() < 0.5 ? 0 : 1,
    floatThrows: exc || !float ? 0 : i === 3 ? 2 : storm ? 4 : ph === "afternoon" ? 8 : 6 + Math.floor(rnd() * 3), floatSpeed: storm ? 50 : 35,
    items: ["sweet", ...(hot ? [] : ["bar"]), ...(storm ? [] : ["bunch"])],
    streamers: { density: after ? 0.25 : [0.4, 0.6, 0.7, 0.8, 1, 1][i], style: wind === 0 ? "limp" : wind >= 2 ? "stream" : "curl" },
    nubbel: !after && scene !== "procession", grow: !after && i === 0 && (ph === "dawn" || ph === "morning"),
    home: scene === "ties" && ph === "dusk", second: scene === "ties" && ph === "morning",
    women: rnd() < 0.5 ? ["ladyB", "catB"] : ["catB", "ladyB"],
    heap: { lit: !storm && !exc, glow: wet ? 50 : 70, steam: wet },
    candlers: storm ? 2 : 3, frozen: band === "freezing",
    fish: after && (ph === "dusk" || ph === "night"),
    breath: band === "freezing" ? "all" : band === "cold" ? "stops" : null, stamp: band === "freezing",
    skip: band === "warm" ? 0.5 : 0.25, catchMs: band === "warm" ? 1300 : 500,
    speed: hot ? 55 : 62, legs: exc ? 3 : 4,
  };
}
// The beat of a part in a phase, for the tests (the four special days).
const beatOf = (ctx) => { const p = plan(ctx, () => 0.5); return { scene: p.scene, fish: p.fish, nubbel: p.nubbel }; };
// A thrown thing of the plan's items: sweets 60 %, chocolate 25 %, flowers 15 %.
function pickItem(P, rnd = Math.random) {
  const r = rnd(), k = r < 0.6 ? "sweet" : r < 0.85 ? "bar" : "bunch";
  return P.items.includes(k) ? k : "sweet";
}

// ---- the figures who walk
const ROOM = 62; // px a card needs above it (an umbrella included)
const WALKER = {
  clown: { snow: "clownSnow" }, pirate: { snow: "pirateSnow" }, ladybird: { snow: "ladySnow" }, cat: { snow: "catSnow" },
  ladyB: { snow: "ladySnow", name: "woman" }, catB: { snow: "catSnow", name: "woman" },
  drummer: { snow: "clownSnow", note: 1, throw: null, give: null },
  trumpeter: { snow: "trumpSnow", note: 2, play: 6, throw: null, give: null },
  tieMan: { snow: "tieSnow", shades: "tieShades", name: "tie-man", stand: 6, laugh: 7, throw: null, give: null, cut: "tieManCut" },
  tieMan2: { snow: "tieSnow", shades: "tieShades", name: "tie-man", stand: 6, laugh: 7, throw: null, give: null, cut: "tieMan2Cut" },
  candlerA: { snow: "candlerSnow", shades: "smallShades", name: "candler", stand: 6, reach: 7, candle: true, throw: null, give: null, umbrella: [-14, -10] },
  candlerB: { snow: "candlerSnow", shades: "smallShades", name: "candler", stand: 6, reach: 7, candle: true, throw: null, give: null, umbrella: [-14, -10] },
  washer: { snow: "washerSnow", shades: "smallShades", kneel: 6, hold: 7, throw: null, give: null, umbrella: [-14, -10] },
};
const BASE = { shades: "revShades", stand: 1, throw: 6, give: 7, umbrella: [-8, -8], mouth: [6, 10] };
const HAND = [24, 18]; // the near hand on the 14-wide figures' painted frame (px): a doughnut, a key
const SNIP = [26, 16]; // where the scissors are held: between the shoulder and the waist
const DOLL = [-4, 12]; // the doll carried upright against the body on the far arm (the 12-wide figures), clear of the candle
const PURSE_AT = [16, -6]; // the purse held up over the washer's head
// One walker of a castPass: { kind, K, a, i, moving }. o: i, wear (doughnut), key, doll.
function walker(C, run, S, ctx, P, look, kind, o = {}) {
  const K = { ...BASE, ...WALKER[kind] }, sp = S[kind];
  const a = C.actor(sp, K.name || kind, {
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: K.umbrella, strips: { snow: S[K.snow], shades: S[K.shades] }, glow: K.candle ? 0 : 64, mouth: P.breath === "all" ? K.mouth : undefined });
      if (K.candle) {
        el.fl.insertAdjacentHTML("afterbegin", `<div class="kv-gw" style="position:absolute;left:0;top:0">${glowHtml(46, 22, 16)}</div>`);
        run.fx(el.fl.firstElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 2000, delay: (o.i || 0) * 900, fill: "both" });
      }
      if (o.wear) run.wear(el, S.doughnut, HAND[0] - 4, HAND[1], "doughnut");
      if (o.key) run.wear(el, S.key, 14, -8, "key");
      if (o.doll) wearFrame(el, S.dollCarried, DOLL[0], DOLL[1], "doll");
    },
  });
  return { kind, K, a, i: o.i || 0, moving: false };
}
// The common options of a groupPass: stand, breath at stops (cold), a skip
// on a landing now and then, one slip on ice on a long leg without a stop.
function walkOpts(run, C, P, look, legs, M, side, stops, o = {}) {
  const slip = look.slip && legs ? legs.findIndex((L, g) => Math.abs(L.x1 - L.x0) >= 70 && !stops.some((s) => s.leg === g)) : -1;
  return {
    side, gap: 28, stops, stand: (m) => m.K.stand, slip: slip >= 0 && { leg: slip, frame: 5 },
    ready: () => {
      M.forEach((m) => C.pose(m.a, m.K.stand, m.a.d));
      if (P.breath === "stops" && legs) M.forEach((m) => breath(run, m.a.x + m.a.d * 6, m.a.y - m.a.h + 20));
    },
    land: (m) => { if (m.K.give != null && Math.random() < P.skip) run.fx(m.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-7px)", offset: 0.5 }, { transform: "translateY(0)" }], { duration: 320, easing: "ease-out" }); },
    ...o,
  };
}
// Notes rising from the band while it walks (the drummer every beat, the trumpeter every second).
function notes(run, S, C, M) {
  let t = 0;
  (async () => {
    while (!C.done && !C.halted && !run.dead) {
      t++;
      for (const m of M) if (m.K.note && m.moving && t % m.K.note === 0 && shown(m.a.el)) rise(run, m.a.el, S.note, m.a.w / 2 + 8, 22, { up: 14, ms: 1300 });
      if (!(await run.sleep(900))) return;
    }
  })();
}
// A spot on a leg for a spectator, a man, a doll: well along it, the leg
// stretched to reach a group's stop before it.
function spotOn(L, at = 0.65) {
  const d = legDir(L), len = Math.abs(L.x1 - L.x0), x = L.x0 + d * Math.max(20, Math.min(len - 10, len * at));
  stretchLeg(L, x - d * 90, x + d * 30);
  return x;
}

// ---- things thrown and handed
// sp flies from `from` to `to` ({ x, y }: its bottom centre) on a low arc on
// the stage, card-tied (a scroll fades it for good) or fixed, turning by
// turn degrees on the way. → { el, g } on landing, or null (gone).
async function flight(run, sp, name, from, to, lift, ms, fixed, turn) {
  const el = run.actor(sp, name);
  el.dataset[fixed ? "sfFixed" : "sfTied"] = "";
  const g = { el, card: null, x: to.x, top: to.y }, gen = run.giftGen;
  if (!fixed) run.gifts.add(g);
  const at = (x, y) => ({ transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h)}px)` });
  const an = run.fx(el, arcFrames(from, to, lift, at, 10), { duration: ms, easing: "linear", fill: "forwards" });
  if (turn) run.fx(el.sq, [{ transform: "rotate(0)" }, { transform: `rotate(${turn}deg)` }], { duration: ms, fill: "forwards" });
  const ok = await an.finished.then(() => true, () => false);
  if (!ok || run.dead || gen !== run.giftGen || (!fixed && !run.gifts.has(g))) { run.gifts.delete(g); el.remove(); return null; }
  el.style.transform = an.effect.getKeyframes().pop().transform; // where it landed, as the run kept it clear
  an.cancel();
  return { el, g, at, sp, x: to.x, y: to.y };
}
const lie = (run, f, ms = 3000) => run.later(ms, () => run.vanish(f.g, 400));
const ITEM = { sweet: () => ["sweetR", "sweetT", "sweetP"][Math.floor(Math.random() * 3)], bar: () => "bar", bunch: () => "bunch", doughnut: () => "doughnut" };
const ITEM_COLOUR = { sweetR: "r", sweetT: "t", sweetP: "p", bar: "a", bunch: "e", doughnut: "l" };
// A spectator's frame (kept for redraws); busy spots do not stamp.
// spotFrame, with the overlays drawn over the body (snow, shades) on the same frame
const spotSet = (d, s, f) => { const el = spotFrame(d, s, f); if (el) el.querySelectorAll("img").forEach((i) => { i.style.transform = `translateX(${-f * parseFloat(el.style.width)}px)`; }); };
const spotPose = (d, s, f, ms) => { s.busy = true; spotSet(d, s, f); if (ms) d.run.later(ms, () => { s.busy = false; spotSet(d, s, 0); }); };
// kind thrown (or handed: o.hand) from `from` to spectator s of crowd d, or
// onto a card top at o.to (a miss), or up and off the screen (o.fixed). Snow
// swallows it at the feet (the child digs it out); rain bounces it off the
// umbrella to the feet; else it is caught.
async function pitch(run, S, ctx, P, kind, from, s, d, o = {}) {
  const name = ITEM[kind](), sp = S[name];
  if (o.fixed) { const f = await flight(run, sp, kind, from, { x: from.x + (o.dir || 1) * 140, y: innerHeight + 60 }, 90, 1300, true); if (f) f.el.remove(); return; }
  const snowy = ctx.family === "snow", wet = ctx.family === "rain" || ctx.family === "storm";
  const lift = o.lift != null ? o.lift : 30, ms = o.ms || 600;
  if (!s || s.cx == null) {
    if (!o.to) return;
    const f = await flight(run, sp, kind, from, o.to, lift, ms);
    if (!f) return;
    puff(run, o.to.x, o.to.y - 2, snowy ? { n: 4, spread: 12 } : { n: 3, spread: 10, colour: KV_PAL[ITEM_COLOUR[name]] });
    if (snowy) return sink(run, f);
    lie(run, f);
    return;
  }
  if (snowy && !o.hand) {
    const f = await flight(run, sp, kind, from, { x: s.cx + 8, y: s.top }, lift, ms);
    if (!f) return;
    puff(run, s.cx + 8, s.top - 2, { n: 5, spread: 14 });
    sink(run, f);
    if (s.kind === "kid") { spotPose(d, s, 4); run.later(800, () => spotPose(d, s, 2, 1000)); } else run.later(500, () => spotPose(d, s, 2, 800));
    return;
  }
  if (wet && !o.hand) {
    const f = await flight(run, sp, kind, from, { x: s.cx, y: s.y0 - 12 }, lift, ms);
    if (!f) return;
    const feet = { x: s.cx + 14, y: s.top };
    if (!(await run.fx(f.el, arcFrames({ x: s.cx, y: s.y0 - 12 }, feet, 12, f.at, 6), { duration: 360, easing: "linear", fill: "forwards" }).finished.then(() => true, () => false)) || !run.gifts.has(f.g)) return;
    lie(run, f);
    return;
  }
  if (!o.hand) run.later(ms * 0.6, () => spotPose(d, s, 1));
  // caught in the raised hand on the thrower's side (7 px out from the middle, at the hand's row), never on the head; handed at the chest
  const hs = Math.sign(from.x - s.cx) || 1, to = o.hand ? { x: s.cx, y: s.y0 + 22 } : { x: s.cx + hs * 7, y: s.y0 + (s.kind === "kid" ? 10 : 12) };
  const f = await flight(run, sp, kind, from, to, lift, ms);
  if (!f) return;
  run.gifts.delete(f.g);
  f.el.remove();
  const hold = s.kind === "kid" ? P.catchMs : 500;
  if (kind === "doughnut") { spotPose(d, s, 2); run.later(500, () => spotPose(d, s, 3)); run.later(1000, () => spotPose(d, s, 2, 1200)); } else run.later(o.hand ? 0 : hold, () => spotPose(d, s, 2, 1200));
}
// It sinks into the snow cap.
function sink(run, f) {
  run.gifts.delete(f.g);
  run.fx(f.el, [{ ...f.at(f.x, f.y), opacity: 1 }, { ...f.at(f.x, f.y + 4), opacity: 0 }], { duration: 450, fill: "forwards" }).finished.then(() => f.el.remove(), () => f.el.remove());
}

// ---- decorations
// Paper streamers and confetti lying along a card top, from a seed (the same
// on every redraw): streamers len art px long with a 1 px kink (curl), flat
// and longer (limp), or lifting at the free end (stream); bits 2 × 2.
const STREAMER_COLS = "rytpOu";
function paperBits(W, density, seed, style) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1103515245 + 12345) >>> 0) / 4294967296;
  const streamers = [], bits = [], n = Math.max(1, Math.round((W / 36) * density)), m = Math.round((W / 22) * density);
  for (let i = 0; i < n; i++) {
    const len = 4 + 2 * Math.floor(rnd() * 4) + (style === "limp" ? 2 : 0), kink = 1 + Math.floor(rnd() * (len - 2)), c = KV_PAL[STREAMER_COLS[Math.floor(rnd() * 6)]];
    const ys = Array.from({ length: len }, (_, j) => (style === "limp" ? 0 : style === "stream" ? Math.min(3, j >> 1) : j >= kink ? 1 : 0));
    streamers.push({ x: Math.round(rnd() * Math.max(0, W - len * 2)), len, ys, c });
  }
  for (let i = 0; i < m; i++) bits.push({ x: Math.round(rnd() * (W - 2)), y: rnd() < 0.3 ? 2 : 0, c: KV_PAL[STREAMER_COLS[Math.floor(rnd() * 6)]] });
  return { streamers, bits };
}
function streamersDecor(run, P) {
  const style = P.streamers.style, H = 10;
  return run.decorate({
    id: "streamers", zone: "top", h: H, inset: 4, sink: 2, data: { density: P.streamers.density },
    draw(box) {
      const { streamers, bits } = paperBits(box.w, box.data.density, Math.round(box.card.left) * 31 + Math.round(box.card.width) * 977 + Math.round(box.card.top) * 7, style);
      const dim = style === "limp" ? ";filter:brightness(.8)" : "";
      box.el.innerHTML = `<svg width="${box.w}" height="${H}" shape-rendering="crispEdges" style="position:absolute;left:0;top:0">${bits.map((b) => `<rect x="${b.x}" y="${H - 2 - b.y}" width="2" height="2" fill="${b.c}"/>`).join("")}</svg>`
        + streamers.map((t) => `<svg data-s width="${t.len * 2}" height="${H}" shape-rendering="crispEdges" style="position:absolute;left:${t.x}px;top:0${dim}">${t.ys.map((y, j) => `<rect x="${j * 2}" y="${H - 2 - y * 2}" width="2" height="2" fill="${t.c}"/>`).join("")}</svg>`).join("");
      if (P.wind >= 1) for (const el of box.el.querySelectorAll("svg[data-s]")) sway(el, P.wind, { origin: "0 100%", k: P.wind >= 2 ? 0.8 : 0.4 });
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: box.i * 60, fill: "backwards" }),
  });
}
// The straw doll hanging from one card's top-right corner (the same card all window).
function nubbelDecor(run, S, ctx, P, st) {
  const sp = S.nubbel, W = sp.w + 12, night = ctx.phase === "night";
  return run.decorate({
    id: "nubbel", zone: "top-right", w: W, h: sp.h, inset: 10, sink: sp.h - 8,
    pick: (cards) => keepChoice(cards, st.nubbelAt, 1, (c) => c.width >= 120),
    draw(box) {
      box.el.style.transformOrigin = "50% 0";
      box.el.innerHTML = (night ? glowHtml(40, W / 2, sp.h / 2) : "")
        + `<div class="kv-doll" style="position:absolute;left:6px;top:0;width:${sp.w}px;height:${sp.h}px"><div style="position:absolute;left:${sp.w / 2}px;top:0;width:2px;height:10px;background:${PAL.a}"></div>${frameHtml(sp, 0, 0, 0)}</div>`;
      sway(box.el.querySelector(".kv-doll"), P.wind, { origin: "50% 0%", k: 0.6 });
    },
    grow: P.grow ? (box) => box.el.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 900, easing: "ease-out" })
      : (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500 }),
  });
}
// Cut tie ends on a string along another card (the first data.n tiles).
function tiesDecor(run, S, st) {
  const sp = S.ties;
  return edgeStrip(run, "ties", {
    h: sp.h, inset: 10, sink: sp.h - 4, sprite: () => sp, data: { n: 1 + Math.floor(Math.random() * 2) },
    pick: (cards) => keepChoice(cards, st.tieAt, 1, (c) => c.width >= 120 && !st.nubbelAt.has(c.el)),
    drawn: (box, strip) => [...strip.children].forEach((t, i) => { if (i < box.data.n) setFrame(t, sp, 1 + (i % 4)); }),
  });
}
// Spectators on cards along the route (one per card, not on the first leg).
// The shared looks: an umbrella, snow on the hat or dark glasses (overlays on
// the body's frames), a glow at night and in fog.
// → the decoration (data.spots: { el, card, k, kind, x, frame, cx, top, y0 }) or null.
function crowdOn(run, S, ctx, P, legs, kinds) {
  const list = [], look = LOOKS.of(ctx), acc = look.acc === "snow" ? "Snow" : look.acc === "shades" ? "Shades" : null;
  const spName = (s) => (s.kind === "kid" ? "kid" : `spec${s.kind === "b" ? "B" : "A"}`);
  for (let k = 1; k < legs.length && list.length < kinds.length; k++) {
    const L = legs[k], c = L.c;
    if (!c || c.room < 58) continue;
    const kind = kinds[list.length], sp = S[spName({ kind })], x = spotOn(L);
    list.push({ el: c.el, card: c, k, kind, x, frame: 0, frac: Math.min(1, Math.max(0, (x - sp.w / 2 - (c.left + 6)) / Math.max(1, c.width - 12 - sp.w))) });
  }
  if (!list.length) return null;
  const d = cardSpots(run, "spectators", list, {
    h: S.specA.h + 18, sprite: (box) => S[spName(box.data.spots.find((s) => s.el === box.card.el) || { kind: "a" })],
    drawn: (box, s) => {
      const ov = acc && S[(s.kind === "kid" ? "kid" : "spec") + acc];
      if (ov) box.el.querySelector("[data-spot] > div").insertAdjacentHTML("beforeend", imgHtml(ov, 0, 0, { style: `transform:translateX(${-(s.frame || 0) * ov.w}px)` }));
      if (look.acc === "umbrella") box.el.insertAdjacentHTML("beforeend", imgHtml(sharedArt().umbrella, s.x0 - box.x - 3, s.y0 - box.y - 16));
      if (look.glow) box.el.insertAdjacentHTML("afterbegin", glowHtml(40, s.cx - box.x, s.y0 - box.y + 14));
    },
  });
  if (P.stamp) { // in a frost they stamp their feet while they wait
    const tick = () => {
      if (d.dead || run.dead) return;
      for (const s of d.data.spots) if (!s.busy) spotSet(d, s, s.frame === 3 ? 0 : 3);
      run.later(500, tick);
    };
    run.later(500, tick);
  }
  return d;
}

// ---- the float
// It fades in at its card's end, rolls along at P.floatSpeed, throws every
// 1.4 s (to a spectator, or onto its own card ahead; a bunch in the wind
// falls short), then fades out at the other end (a float does not jump).
async function floatRun(run, S, ctx, P, C, fc, side, crowd, look) {
  const great = P.float === "great", sp = great ? S.float : S.floatSmall;
  const f = C.actor(sp, "float", {
    n: 2, cycle: 600,
    dress: (el) => {
      LOOKS.dress(run, el, look, { strips: { snow: S[great ? "floatSnow" : "floatSmallSnow"], shades: S[great ? "floatShades" : "floatSmallShades"] }, glow: 0, sweat: false });
      wearFrame(el, S.floatTop, 32, 2, "top", P.floatTop);
      if (ctx.phase === "night") { run.glow(el, 36, 12, sp.h - 16); run.glow(el, 36, sp.w - 12, sp.h - 16); }
    },
  });
  if (!fc) { // no cards: along the bottom edge
    const go = C.stroll(f, side, 9000);
    for (let n = 0; n < P.floatThrows; n++) {
      if (!(await C.wait(1400))) return false;
      const pos = actorAt(f.el);
      if (pos) pitch(run, S, ctx, P, pickItem(P), { x: pos.x + side * 30, y: pos.top + 14 }, null, null, { fixed: true, dir: side });
    }
    return go;
  }
  const L = cardLeg(fc, side, sp.w / 2 + 6), d = legDir(L);
  C.place(f, L.x0, L.y, d);
  if (!(await C.move(f.el, [{ ...C.at(f, L.x0, L.y), opacity: 0 }, { ...C.at(f, L.x0, L.y), opacity: 1 }], 500))) return false;
  let rolling = true;
  const roll = C.walk(f, L, L.x1, P.floatSpeed).then((ok) => { rolling = false; return ok; });
  for (let n = 0; n < P.floatThrows && rolling; n++) { // it throws only while it rolls
    if (!(await C.wait(1400))) return false;
    const pos = actorAt(f.el);
    if (!pos || !rolling) break;
    C.cycle(f, 2, 2, 300);
    const kind = pickItem(P), spots = crowd ? crowd.data.spots.filter((s) => s.cx != null) : [];
    const short = kind === "bunch" && P.wind >= 2, s = !short && spots.length ? spots[Math.floor(Math.random() * spots.length)] : null;
    const ahead = { x: Math.max(fc.l + 8, Math.min(fc.r - 8, pos.x + d * (60 + Math.random() * 40))), y: fc.top - (fc.cap ? 2 : 0) };
    pitch(run, S, ctx, P, kind, { x: pos.x + d * 26, y: pos.top + 12 }, s, crowd, { lift: 40 + Math.random() * 30, ms: 700, to: ahead });
    if (!(await C.wait(600))) return false;
    C.cycle(f, 0, 2, 600);
  }
  if (!(await roll)) return false;
  C.pose(f, 0);
  return C.move(f.el, [{ ...C.at(f, f.x, f.y), opacity: 1 }, { ...C.at(f, f.x, f.y), opacity: 0 }], 500);
}

// ---- the parts
const speeds = (look, v) => { const k = look.hurry ? LOOKS.HURRY : 1; return { speed: v * k, cycle: 480 / k }; };
// A group on the cards (castPass + groupPass): strollers, a parade, a band;
// o: members, crowd (spectator kinds), act (throw | doughnut | stretch |
// null), throws, wear (a doughnut each), key (the leader holds it up),
// float (with P.floatThrows), extra (a member instead of a missing float).
async function bandPass(run, S, ctx, P, st, side, o) {
  const look = LOOKS.of(ctx), all = DECOR.forPass(run.owner);
  let fc = o.float ? all.filter((c) => c.room >= 64 && c.width >= 200 && c.top >= 0 && c.top < innerHeight * 0.75).sort((p, q) => q.width - p.width)[0] || null : null; // the widest with room
  let legs = routeVia(run, { side, room: ROOM, max: P.legs, ...(fc ? { cards: all.filter((c) => c.el !== fc.el) } : {}) });
  if (!legs && fc) { fc = null; legs = routeVia(run, { side, room: ROOM, max: P.legs }); }
  const members = o.float && legs && !fc && o.extra ? [...o.members, o.extra] : o.members;
  const crowd = legs && o.crowd && o.crowd.length ? crowdOn(run, S, ctx, P, legs, o.crowd) : null;
  const ok = await castPass(run, { side, legs, ...speeds(look, o.speed || P.speed) }, async (C) => {
    const M = members.map((kind, i) => walker(C, run, S, ctx, P, look, kind, { i, wear: o.wear, key: o.key && i === 0 }));
    const throwers = M.filter((m) => m.K.throw != null), stops = [];
    const act = (s, j) => atStop(run, S, ctx, P, C, M, throwers, crowd, s, j, o);
    if (legs && crowd) crowd.data.spots.forEach((s, j) => { if (o.act && (o.act !== "throw" || j < o.throws || P.give)) { const L = legs[s.k]; stops.push({ leg: s.k, x: onLeg(L, s.x - legDir(L) * 34), action: () => act(s, j) }); } });
    else if (legs && o.act === "stretch") { const k = Math.min(1, legs.length - 1); stops.push({ leg: k, x: spotOn(legs[k], 0.5), action: () => act(null, 0) }); }
    else if (!legs && o.act && o.act !== "doughnut") stops.push({ leg: 0, x: innerWidth / 2, action: () => act(null, 0) }); // no one to hand a doughnut to
    notes(run, S, C, M);
    if (ctx.family === "fog" && M.some((m) => m.K.note)) { // the band heard before it is seen
      const L = legs ? legs[0] : edgeLeg(side);
      for (let n = 0; n < 2; n++) rise(run, run.stage, S.note, L.x0 + side * n * 10, L.y - 22, { up: 14, ms: 1400, delay: n * 300 });
      if (!(await C.wait(600))) return;
    }
    const band = groupPass(C, legs, M, walkOpts(run, C, P, look, legs, M, side, stops));
    const fl = o.float ? (legs ? (fc ? C.wait(o.floatAt || 7000).then((go) => go && floatRun(run, S, ctx, P, C, fc, side, crowd, look)) : null) : band.then((go) => go && floatRun(run, S, ctx, P, C, null, side, null, look))) : null;
    await Promise.all([band, fl]);
    if (crowd && P.float === "great" && !C.halted) { // the spectators hop once each, out of step
      crowd.data.spots.forEach((s, i) => run.later(i * 260, () => spotPose(crowd, s, 3, 450)));
      await C.wait(1200);
    }
  });
  if (crowd) await DECOR.retire(crowd);
  return ok;
}
// At a spectator's stop: a throw, a sweet or doughnut handed over, a stretch.
async function atStop(run, S, ctx, P, C, M, throwers, crowd, s, j, o) {
  const play = M.find((m) => m.K.play != null);
  if (play) C.pose(play.a, play.K.play);
  if (o.act === "stretch") { if (!(await C.hold([[M[0].a, 6]], 800))) return false; }
  else if (o.act === "doughnut" || P.give) {
    const m = o.act === "doughnut" ? M[0] : throwers[j % throwers.length] || M[0], a = m.a, d = s ? Math.sign(s.cx - a.x) || a.d : a.d;
    C.pose(a, m.K.give != null ? m.K.give : m.K.stand, d);
    const dn = o.act === "doughnut" && a.el.querySelector('[data-look="doughnut"]');
    if (dn) dn.remove();
    if (s) pitch(run, S, ctx, P, o.act === "doughnut" ? "doughnut" : "sweet", { x: a.x + d * 12, y: a.y - a.h + 26 }, s, crowd, { hand: true, lift: 8, ms: 420 });
    if (!(await C.wait(1100))) return false;
  } else if (o.act === "throw") {
    const m = throwers[j % throwers.length];
    if (m) {
      const a = m.a, d = s ? Math.sign(s.cx - a.x) || a.d : a.d;
      C.pose(a, m.K.throw, d);
      pitch(run, S, ctx, P, pickItem(P), { x: a.x + d * 12, y: a.y - a.h + 14 }, s, crowd, s ? {} : { fixed: true, dir: d });
      if (!(await C.wait(900))) return false;
    }
  }
  M.forEach((m) => C.pose(m.a, m.K.stand, m.a.d));
  return true;
}

// Thursday: the tie-cutters. A man (two on a long morning route) stands on
// a card; the women come, the second snips the lower half of his tie (the
// scissors at chest height, well away from his face), he laughs, gets a
// doughnut from the leader and walks off the other way.
async function ties(run, S, ctx, P, st, side) {
  const look = LOOKS.of(ctx);
  const legs = routeVia(run, { side, room: ROOM, max: P.legs });
  if (legs && (!st.ties || st.ties.dead)) st.ties = tiesDecor(run, S, st);
  const ks = legs ? [Math.min(1, legs.length - 1), ...(P.second && legs.length >= 4 ? [3] : [])] : [0];
  return castPass(run, { side, legs, ...speeds(look, 66) }, async (C) => {
    const W = P.women.map((kind, i) => walker(C, run, S, ctx, P, look, kind, { i, key: i === 0, wear: i === 0 }));
    const men = ks.map((k, j) => {
      const L = legs ? legs[k] : edgeLeg(side), x = legs ? spotOn(L, 0.6) : innerWidth / 2, d = legDir(L);
      return { k, L, x, d, m: walker(C, run, S, ctx, P, look, j ? "tieMan2" : "tieMan", { i: j }) };
    });
    const landed = await Promise.all(men.map(async (n, j) => {
      const a = n.m.a;
      if (!(await C.wait(400 + j * 500))) return false;
      if (legs) return C.drop(a, n.L, n.x, -n.d).then((ok) => { C.pose(a, 6, -n.d); return ok; });
      C.place(a, n.x, n.L.y, -n.d); C.pose(a, 6, -n.d);
      return C.move(a.el, [{ ...C.at(a, n.x, n.L.y), opacity: 0 }, { ...C.at(a, n.x, n.L.y), opacity: 1 }], 400);
    }));
    if (!landed.every(Boolean)) return;
    const leaving = [];
    const stops = men.map((n) => ({
      leg: n.k, x: n.x, spots: [{ leg: n.k, x: onLeg(n.L, n.x - n.d * 44) }, { leg: n.k, x: onLeg(n.L, n.x - n.d * 18) }],
      action: () => snip(n),
    }));
    const snip = async (n) => {
      const w = W[1], lead = W[0], man = n.m, a = man.a, d = Math.sign(a.x - w.a.x) || 1;
      C.pose(w.a, w.K.give, d);
      const sc = wearFrame(w.a.el, S.scissors, SNIP[0], SNIP[1], "scissors", 0);
      for (let i = 0; i < 4; i++) { setFrame(sc, S.scissors, i % 2); if (!(await C.wait(300))) return false; }
      sc.remove();
      tieFalls(run, S, ctx, P, a, d, !legs);
      C.swap(a, S[man.K.cut]);
      C.pose(a, man.K.laugh, -d);
      const dn = lead.a.el.querySelector('[data-look="doughnut"]');
      if (dn) {
        dn.remove();
        flight(run, S.doughnut, "doughnut", { x: lead.a.x + d * 12, y: lead.a.y - lead.a.h + 26 }, { x: a.x - d * 10, y: a.y - a.h + 26 }, 8, 400, !legs)
          .then((f) => { if (!f) return; run.gifts.delete(f.g); f.el.remove(); if (a.el.isConnected) run.wear(a.el, S.doughnut, 6, 14, "doughnut"); });
      }
      if (st.ties && !st.ties.dead) { st.ties.data.n++; DECOR.redraw(st.ties); }
      if (!(await C.wait(900))) return false;
      C.pose(w.a, w.K.stand);
      leaving.push((async () => {
        C.pose(a, 1, -d);
        if (!(await C.wait(300))) return false;
        if (!legs) return C.walk(a, n.L, d > 0 ? -40 : innerWidth + 40);
        const L = n.L;
        return (await C.walk(a, L, L.x0)) && C.exit(a, -d);
      })());
      return true;
    };
    await groupPass(C, legs, W, walkOpts(run, C, P, look, legs, W, side, stops));
    await Promise.all(leaving);
  });
}
// The cut end of the tie drops to the card: it lies there a while (sinks
// into the snow; flutters away in the wind).
async function tieFalls(run, S, ctx, P, a, d, fixed) {
  const x = a.x + d * 2, f = await flight(run, S.tieBit, "tie-bit", { x, y: a.y - a.h + 34 }, { x: x + d * 3, y: a.y }, 0, 500, fixed, d * 40);
  if (!f) return;
  if (fixed) { run.later(2000, () => f.el.remove()); return; }
  if (ctx.family === "snow") { puff(run, x, a.y - 2, { n: 3, spread: 8 }); return sink(run, f); }
  if (P.wind >= 2) {
    run.gifts.delete(f.g);
    run.fx(f.el, [{ ...f.at(f.x, f.y), opacity: 1 }, { ...f.at(f.x + d * 60, f.y - 6), opacity: 0 }], { duration: 1000, fill: "forwards" }).finished.then(() => f.el.remove(), () => f.el.remove());
    return;
  }
  lie(run, f);
}

// Tuesday at dusk (take): two neighbours with candles walk to the doll's
// card; one reaches up and carries it off. At night: three (two in a storm)
// carry it to a plain straw heap; it is laid down out of sight behind them
// (its picture fades), and only then the heap glows softly (rain: smaller,
// steaming; storm or exceptional weather: not lit), embers rise; they stand,
// then walk off, and the glow fades down before the sequence ends.
async function candles(run, S, ctx, P, st, side, take) {
  const look = LOOKS.of(ctx), nb = take ? firstBox(st.nubbel) : null;
  // The doll's card is the route's first leg and the doll hangs at its right
  // end: coming from the right the leg would start under it, with no room for
  // the second neighbour behind the first. They come from the left.
  if (nb) side = 1;
  const legs = routeVia(run, { side, room: ROOM, max: P.legs, ...(nb ? { want: new Set([nb.card.el]) } : {}) });
  let k = -1, x = null, heap = null;
  if (legs && nb) { k = legOnCard(legs, nb.card.el); x = nb.x + nb.w / 2; }
  if (legs && !take) {
    k = legs.length - 1;
    const L = legs[k];
    heap = heapDecor(run, S, P, L.c, legDir(L) > 0 ? 0.65 : 0.35);
    const hb = firstBox(heap);
    if (hb) x = hb.x + hb.w / 2; else k = -1;
  }
  if (!legs) { k = 0; x = innerWidth / 2; }
  const kinds = take || P.candlers === 2 ? ["candlerA", "candlerB"] : ["candlerA", "candlerB", "candlerA"];
  await castPass(run, { side, legs, ...speeds(look, 45), cycle: 560 }, async (C) => {
    const M = kinds.map((kind, i) => walker(C, run, S, ctx, P, look, kind, { i, doll: !take && i === 1 }));
    const stops = [];
    if (k >= 0 && x != null) {
      const L = legs ? legs[k] : edgeLeg(side), d = legDir(L);
      if (legs) stretchLeg(L, x - d * 100, x + d * 20);
      stops.push({ leg: k, x: onLeg(L, x - d * (take ? 16 : 30)), action: () => (take ? reach(C, M, x) : lay(C, M, heap)) });
    }
    await groupPass(C, legs, M, walkOpts(run, C, P, look, legs, M, side, stops));
  });
  if (heap && !heap.dead) {
    if (heap.data.lit) {
      const b = firstBox(heap), g = b && b.el.querySelector(".kv-hg");
      if (g) await run.fx(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 3000, fill: "forwards" }).finished.catch(() => {});
      heap.data.lit = false;
    }
    await DECOR.retire(heap);
  }

  async function reach(C, M, x) {
    const m = M[0], a = m.a;
    C.pose(a, m.K.reach, Math.sign(x - a.x) || a.d);
    if (!(await C.wait(600))) return false;
    if (st.nubbel && !st.nubbel.dead) DECOR.retire(st.nubbel);
    run.fx(wearFrame(a.el, S.dollCarried, DOLL[0], DOLL[1], "doll"), [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    if (!(await C.wait(500))) return false;
    C.pose(a, m.K.stand);
    return true;
  }
  async function lay(C, M, heap) {
    const el = M.map((m) => m.a.el.querySelector('[data-look="doll"]')).find(Boolean);
    if (el && !(await C.move(el, [{ opacity: 1 }, { opacity: 0 }], 1000))) return false;
    if (el) el.remove();
    if (P.heap.lit && heap && !heap.dead) {
      heap.data.f = 1;
      heap.data.lit = true;
      const b = firstBox(heap);
      if (b) {
        setFrame(b.el.querySelector("[data-heap]"), S.heap, 1);
        run.fx(b.el.querySelector(".kv-hg"), [{ opacity: 0 }, { opacity: 1 }], { duration: 3000, fill: "forwards" });
        for (let i = 0; i < 3; i++) run.later(600 + i * 1200, () => {
          const bb = firstBox(heap);
          if (bb) puff(run, bb.x + bb.w / 2 + (Math.random() - 0.5) * 12, bb.y + bb.h - 14, { parent: heap.g, n: P.heap.steam ? 2 : 1, spread: 6, colour: P.heap.steam ? "#c8ccd2" : KV_PAL.O, ms: 1600, dy: -10 });
        });
      }
    }
    return C.wait(3000);
  }
}
// The plain straw heap (no figure) and its glow, behind it.
function heapDecor(run, S, P, card, at) {
  const sp = S.heap, W = 84, H = 46;
  return run.decorate({
    id: "heap", zone: "centre-top", at, w: W, h: H, inset: 8, sink: 2, data: { el: card.el, f: 0, lit: false },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw: (box) => {
      box.el.innerHTML = `<div class="kv-hg" style="position:absolute;inset:0;opacity:${box.data.lit ? 1 : 0}">${glowHtml(P.heap.glow, W / 2, H - 10)}</div>`
        + frameHtml(sp, box.data.f, W / 2 - sp.w / 2, H - sp.h, { attrs: "data-heap" });
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600 }),
  });
}

// Ash Wednesday: an empty purse washed at a fountain; fish for supper.
async function purse(run, S, ctx, P, st, side) {
  const look = LOOKS.of(ctx);
  if (!st.fountain || st.fountain.dead) {
    const c = pickCard(DECOR.forPass(run.owner).filter((c) => c.room >= ROOM), 140, { room: ROOM });
    if (c) st.fountain = fountainDecor(run, S, P, c);
  }
  const fb = firstBox(st.fountain);
  const legs = routeVia(run, { side, room: ROOM, max: P.legs, ...(fb ? { want: new Set([fb.card.el]) } : {}) });
  const k = !legs ? 0 : fb ? legOnCard(legs, fb.card.el) : -1, fx = legs ? (fb ? fb.x + fb.w / 2 : 0) : innerWidth / 2;
  const ok = await castPass(run, { side, legs, ...speeds(look, 58) }, async (C) => {
    const M = [walker(C, run, S, ctx, P, look, "washer")], stops = [];
    if (k >= 0) {
      const L = legs ? legs[k] : edgeLeg(side), d = legDir(L);
      if (legs) stretchLeg(L, fx - d * 60, fx + d * 40);
      stops.push({ leg: k, x: onLeg(L, fx - d * 30), action: () => wash(C, M[0]) });
    }
    await groupPass(C, legs, M, walkOpts(run, C, P, look, legs, M, side, stops));
  });
  if (ok && P.fish) {
    if (!st.fish || st.fish.dead) st.fish = fishDecor(run, S, ctx, fb ? fb.card.el : null);
    for (let n = 0; n < 6; n++) { // steam rises from the hot fish now and then
      const b = firstBox(st.fish);
      if (b) puff(run, b.x + b.w / 2 + (n % 2 ? 3 : -3), b.y + b.h - 10, { parent: st.fish.g, n: 1, spread: 3, colour: "#c8ccd2", ms: 1400, dy: -12 });
      if (!(await run.sleep(1500))) return;
    }
  }

  async function wash(C, m) {
    const a = m.a, d = Math.sign(fx - a.x) || a.d, bx = fx, by = fb && legs ? fb.y + fb.h - 20 : a.y - 12;
    C.pose(a, 1, d);
    if (P.frozen) { puff(run, bx, by, { n: 3, spread: 10, colour: KV_PAL.g }); if (!(await C.wait(500))) return false; }
    if (ctx.family === "snow") { puff(run, bx, by - 4, { n: 3, spread: 16 }); if (!(await C.wait(450))) return false; }
    C.pose(a, m.K.kneel, d);
    for (let i = 0; i < 2; i++) { puff(run, bx - d * 6, by, { n: 2, spread: 8, colour: P.frozen ? KV_PAL.g : KV_PAL.j }); if (!(await C.wait(600))) return false; }
    C.pose(a, m.K.hold, d);
    const p = wearFrame(a.el, S.purse, PURSE_AT[0], PURSE_AT[1], "purse", 1);
    run.later(300, () => { const at = actorAt(a.el); if (at) puff(run, at.x + at.d * 10, at.top + 4, { n: 1, spread: 2, colour: KV_PAL.j, dy: 10, ms: 600 }); });
    if (!(await C.wait(1100))) return false;
    if (!(await C.hold([[a, [6, 7]]], 500, 250))) return false; // a nod
    p.remove();
    C.pose(a, 1, a.d);
    return true;
  }
}
function fountainDecor(run, S, P, card) {
  const sp = S.fountain, W = sp.w + 8, H = sp.h + 2;
  return run.decorate({
    id: "fountain", zone: "centre-top", at: 0.5, w: W, h: H, inset: 8, sink: 2, data: { el: card.el },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, P.frozen ? 3 : 0, 4, H - sp.h, { attrs: "data-fountain" });
      const img = box.el.querySelector("img");
      if (!P.frozen && img) run.loop(img, sp.w, 1500, 3);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600 }),
  });
}
// The fish supper: a plate on a card, a neighbour eating on each side; a glow at night.
function fishDecor(run, S, ctx, avoid) {
  const c = pickCard(DECOR.forDecor(run.owner).filter((x) => x.el !== avoid), 120, { room: 50 });
  if (!c) return null;
  const A = S.specA, B = S.specB, pl = S.fishPlate, W = 100, H = A.h + 4, night = ctx.phase === "night";
  return run.decorate({
    id: "fish-plate", zone: "centre-top", at: 0.5, w: W, h: H, inset: 8, sink: 2, data: { el: c.el },
    keep: () => { const ph = run.ctx().phase; return ph === "dusk" || ph === "night"; },
    pick: (cards, d) => cards.filter((x) => x.el === d.data.el),
    draw: (box) => {
      box.el.innerHTML = (night ? glowHtml(60, W / 2, H - 8) : "") + frameHtml(A, 2, 4, H - A.h) + frameHtml(pl, 0, W / 2 - pl.w / 2, H - pl.h, { attrs: "data-plate" }) + frameHtml(B, 2, W - 4 - B.w, H - B.h, { flip: true });
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700 }),
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), P = plan(ctx), st = run.kv || (run.kv = { step: 0, nubbelAt: new Set(), tieAt: new Set() });
  const side = st.step++ % 2 ? -1 : 1;
  if (!st.streamers || st.streamers.dead) st.streamers = streamersDecor(run, P);
  if (P.nubbel && (!st.nubbel || st.nubbel.dead)) st.nubbel = nubbelDecor(run, S, ctx, P, st);
  else if (!P.nubbel && st.nubbel && !st.nubbel.dead) DECOR.retire(st.nubbel); // taken down: it hangs no longer
  if (!(await run.settle(1500))) return;
  const sc = P.scene;
  if (sc === "ties") {
    if ((await ties(run, S, ctx, P, st, side)) && P.home && (await run.settle(1500))) await bandPass(run, S, ctx, P, st, -side, { members: P.women, key: true, speed: 56 });
  } else if (sc === "stroll") await bandPass(run, S, ctx, P, st, side, { members: P.members, crowd: P.crowd, act: "doughnut", wear: true, speed: 62 });
  else if (sc === "parade" || sc === "last-parade") await bandPass(run, S, ctx, P, st, side, { members: P.members, crowd: P.crowd, act: "throw", throws: P.throws, float: P.float, extra: P.extra, floatAt: P.float === "small" ? 9000 : 7000 });
  else if (sc === "late") await bandPass(run, S, ctx, P, st, side, { members: P.members, act: "stretch", speed: 50 });
  else if (sc === "take-down" || sc === "procession") await candles(run, S, ctx, P, st, side, sc === "take-down");
  else await purse(run, S, ctx, P, st, side);
  await run.sleep(1200 + Math.random() * 800);
}

defineSeason({
  id: "karneval-de",
  name: "Karneval",
  since: "0.2.6",
  about: "Karneval is the last fling before Lent, biggest in the Rhineland. For six days people go out in costume, parades throw sweets to the crowd, and a straw doll takes the blame at the end.",
  aka: ["Fasching", "Fastnacht"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["germany"],
  date: DATE.westernEaster(-52, 6), // Weiberfastnacht (Thursday) to Shrove Tuesday
  region: "nationwide",
  // No lead-up (the season's start on 11 November is not a lead-up); Ash
  // Wednesday is a quiet afterglow day.
  parts: { lead: { days: 0 }, after: { days: 1 } },
  snowCaps: true, // the streamers sit in a thin strip; the caps go over them
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the tie-cutters", select: '[data-sf-actor="woman"]' },
    decor: { name: "the streamers", id: "streamers", min: 2 },
  },
  internals: {
    KV_PAL, REVELLER, DRUMMER, TRUMPETER, TIEMAN, TIEMAN_CUT, CANDLER, WASHER, SPECTATOR, KID, FLOAT, FLOAT_SMALL, FLOAT_TOP, NUBBEL, DOLL_CARRIED, HEAP, FOUNTAIN, TIES, SCISSORS,
    SNIP, ART, sprites, plan, beatOf, pickItem, paperBits,
  },
});
} // end of the show's own code
}
