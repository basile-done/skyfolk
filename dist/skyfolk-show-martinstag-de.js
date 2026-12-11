// Skyfolk 0.3.1, show file "martinstag-de": built from src/seasons/martinstag-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "martinstag-de";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, GLOW_PULSE, GLOW_R, KEEP, LOOKS, NAMES, PAL, PLATFORM_ROOM, SEASONS, WIND_SWAY, arcFrames, blank, bob, breath, cardLeg, cardPass, cast, castPass, defineSeason, dots, edgeLeg, evening, fadeIn, firstBox, follow, fr, frameEl, frameHtml, glowHtml, grid, groupPass, hl, lazyArt, legDir, legOnCard, line, nod, onActor, onLeg, out, pickCard, puff, px, rise, route, routeVia, rule, setDecor, shadesOn, shown, smallHours, snowTop, stamp, stretchLeg, sway, sweat, trailSpot, wearFrame, windOf } = K;
{ // the show's own code
// martinstag-de: Martinstag, St Martin's Day (11 Nov; eve 10 Nov: lanterns made by day, a goose-led lantern walk to a front door to sing at dusk and night; the day: the bread men baked in the small hours and one escapes the goose, the white horse groomed at dawn, then St Martin in his red cloak rides at the head of the lantern walk to a bonfire and shares his cloak with a man sitting by it, bread men for every child, singing at doors)
//
// A small story over two days, the children's custom as towns keep it. St
// Martin is the costumed rider at the head of the walk: a Roman helmet, a
// long red cloak, the white horse. At the bonfire he cuts his cloak in two
// with his sword and, from close by, lays one half round a poor traveller
// sitting there, the scene children act out every year. The sword only cuts
// the cloak, slowly, held low and pointing back; it is never raised at
// anyone. The man is drawn plainly and with dignity, never as a joke. What
// stays out: any church, clergy or service; a named person; the rider in
// sunglasses or under an umbrella (he rides on as the costumed rider does).
// The goose is alive and the comic lead, never food; the songs are plain
// music notes.
//   lead (10 Nov)  By day the children make paper lanterns on a work card,
//                  stage by stage; the goose pecks the glue pot and gets a
//                  scrap of paper on its beak; in the afternoon the finished
//                  lantern is carried off. At dusk and in the evening the
//                  goose insists on leading two or three children with lit
//                  lanterns to a front door, where they sing and get an apple
//                  or a sweet each (the goose a leaf). In the small hours the
//                  finished lantern stands ready and the goose sleeps by it.
//   day  (11 Nov)  Small hours: the bread men come out of the oven and one
//                  tiptoes off past the sleeping goose. Dawn: the tray steams,
//                  the white horse (led by the bridle by a neighbour on foot,
//                  not yet saddled for the walk) is brushed; the goose honks
//                  at it. Morning: a bread man runs off along the cards with
//                  the goose after him. From the afternoon (a small
//                  kindergarten walk with faint lanterns), at dusk and in the
//                  evening: St Martin rides at the head of the lantern line,
//                  the goose waddling ahead of him as if it led, to a bonfire
//                  where the man sits; the fire is lit, the children sing, he
//                  rides up beside the man and shares his cloak (left out
//                  when the cards leave him on another card than the man's),
//                  and each child gets a bread man (one in
//                  four a sugared pretzel) from the basket; later sequences go
//                  singing at doors while the fire and the man stay.
// Weather: rain is the punchline: the lanterns hang from the umbrellas' front
// ribs, a line of glowing umbrellas, and only the goose (no umbrella) is
// delighted and splashes in the first puddle; St Martin's cloak darkens with
// the wet; the bonfire is small and steams. A storm (and exceptional weather)
// ends the walk at a front door instead of the bonfire, with no cloak
// shared. Wind swings the lanterns; snow puts caps on them and on the
// helmet; fog lights every lantern, and the goose's honk is heard before it
// is seen. After dark the lanterns behind him light the cloak's trailing
// edge. Frost: breath and the goose's belly slide; heat: shades on the
// children, sweat on the rider, a smaller fire, the line stands further
// back. Lanterns breathe and never flicker.

// ---- art
const MT_PAL = {
  ...PAL,
  F: "#ffd98a", // lantern light
  O: "#f08a2c", // beak and feet, lantern stripes, flame
  G: "#c9c4bc", // white-horse shade
  H: "#6e6258", // hooves
  c: "#d9a55b", // baked crust
  C: "#a8692e", // crust shadow
  f: "#f0e4c8", // dough, paper cream
  m: "#7e2f5e", // beet skin
  x: "#9a4a32", // oven brick
  I: "#8d939b", // helmet iron
  Y: "#c9a23a", // breastplate brass
  R: "#ff8a5c", // the cloak's edge in lantern light
};
// The children's hats and coats (P hat, Q coat): red and blue, yellow and
// green, blue and yellow.
const KID_PALS = [["r", "u"], ["y", "e"], ["u", "y"]].map(([p, q]) => ({ ...MT_PAL, P: PAL[p], Q: PAL[q] }));

// The led horse, 34 × 21: the horse in columns 0–23 (white, grey shading on
// the belly, the neck's underside and the far legs; bare-backed: no saddle,
// no blanket, nobody on it; a plain brown bridle, a yellow ribbon in the
// forelock), the neighbour leading it in 24–33 (brown cap, green coat,
// yellow scarf end, dark trousers and boots), on foot half a step ahead,
// the rein in his near hand. Frames: 0–3 walk, 4 jump, 5 slip, 6 stand,
// 7 nod, 8 pat, 9 brush.
const BACK = { row: 8, from: 4, to: 12 }; // nothing above the back between croup and withers
function line(g, x0, y0, x1, y1, ch) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) px(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
}
// One leg from row 14 (x) to the hoof (x + dx) on row 20; tuck: bent up.
function leg(g, x, dx, ch, tuck) {
  if (tuck) { hl(g, x, x + 1, 14, ch); hl(g, x + 1, x + 2, 15, ch); hl(g, x + 2, x + 3, 16, ch); hl(g, x + 2, x + 3, 17, "H"); return; }
  for (let y = 14; y <= 19; y++) { const o = Math.round((dx * (y - 14)) / 5); hl(g, x + o, x + o + 1, y, ch); }
  hl(g, x + dx, x + dx + 1, 20, "H");
}
function neighbour(g, o) {
  const P = (x, y, c) => px(g, x, y, c);
  hl(g, 27, 30, 2, "a"); hl(g, 27, 32, 3, "a"); // cap, the peak forward
  hl(g, 27, 30, 4, "s"); hl(g, 27, 30, 5, "s"); P(29, 5, "k"); hl(g, 28, 30, 6, "s");
  hl(g, 27, 30, 7, "y"); // scarf
  for (let y = 8; y <= 15; y++) hl(g, 26, 30, y, "e"); // coat to the knee
  P(31, 8, "y"); P(31, 9, "y"); // scarf end
  if (o.arms === "out") { P(25, 9, "e"); P(24, 9, "s"); P(31, 10, "e"); P(32, 10, "s"); } else { P(25, 8, "e"); P(25, 9, "e"); P(25, 10, "s"); }
  const L = o.legs || "stand";
  if (L === "tuck") { hl(g, 26, 31, 16, "k"); hl(g, 28, 32, 17, "k"); hl(g, 26, 27, 17, "k"); hl(g, 26, 27, 18, "k"); return; }
  const [a, b] = L === "a" ? [[26, 26, 25, 25], [29, 29, 30, 30]] : L === "c" ? [[26, 26, 27, 27], [29, 29, 28, 28]] : L === "b" ? [[27, 27, 27, 27], [28, 28, 28, 28]] : [[26, 26, 26, 26], [29, 29, 29, 29]];
  for (let i = 0; i < 4; i++) { hl(g, a[i], a[i] + 1, 16 + i, "k"); hl(g, b[i], b[i] + 1, 16 + i, "k"); }
  hl(g, a[3], a[3] + 2, 20, "k"); hl(g, b[3], b[3] + 2, 20, "k");
}
const H_HEAD = [
  "..................n.n...", ".................Gnnnn..", "................Gnnyynn.", "...............Gnnnkbnnn",
  "..............Gnnnnnnnbn", "..............nnnnGGnnnn", ".............GnnnG...nn.",
];
const H_BODY = [
  ".............nnnnG......", "..G.nnnnnnnnnnnnnG......", "..Gnnnnnnnnnnnnnnn......", ".G.nnnnnnnnnnnnnnn......",
  ".n.nnnnnnnnnnnnnnG......", ".G.nnGGGGGGGGGGGnG......", "GG...GGGGGGGGGGG........",
];
function horse(o = {}) {
  const far = grid(34, 21), L = o.legs || [0, 0, 0, 0], dy = o.head || 0;
  leg(far, 7, L[0], "G"); // the far legs, shaded, behind the body
  leg(far, 11, L[2], "G", o.tuck);
  // the body (its back, row 8, bare: no saddle, no blanket), then the head
  // and neck, dy lower when nodding
  const g = stamp(stamp(out(far), H_BODY, 0, 7), H_HEAD, 0, dy).map((r) => [...r]), P = (x, y, c) => px(g, x, y, c);
  leg(g, 4, L[1], "n");
  leg(g, 14, L[3], "n", o.tuck);
  // the man: walking ahead, or turned back to the horse's nose (pat, brush)
  if (o.turned) {
    const m = grid(34, 21);
    neighbour(m, { legs: "stand" });
    const rows = out(m).map((r) => r.slice(0, 24) + [...r.slice(24)].reverse().join(""));
    rows.forEach((r, y) => [...r].forEach((c, x) => { if (x >= 24 && c !== ".") P(x, y, c); }));
    P(24, 6, "e"); P(23, 5 + dy, "s"); // far hand on the nose
    if (o.brush) { P(18, 7, "b"); P(19, 7, "b"); P(20, 7, "s"); hl(g, 21, 23, 8, "e"); }
  } else if (o.man !== false) {
    neighbour(g, { legs: o.man, arms: o.arms });
    if (o.arms !== "out") line(g, 23, 5 + dy, 24, 9, "b"); // the rein from the bit to his hand
  }
  return out(g);
}
const HORSE = [
  horse({ legs: [1, 0, -1, 0], man: "a" }), horse({ legs: [0, 1, 0, -1], head: 1, man: "b" }),
  horse({ legs: [-1, 0, 1, 0], man: "c" }), horse({ legs: [0, -1, 0, 1], head: 1, man: "b" }),
  horse({ tuck: true, legs: [-2, -2, 0, 0], man: "tuck" }), horse({ legs: [0, 0, 3, 3], arms: "out" }),
  horse({}), horse({ head: 2 }), horse({ turned: true }), horse({ turned: true, brush: true }),
];

// St Martin on the white horse, 24 × 27: the same horse (its columns 0–23,
// MT rows lower), nobody leading it, and the rider: a costumed rider, as at
// the head of every town's walk. A Roman helmet (iron, a red crest), a brass
// breastplate, bare arms, a leather kilt, dark boots, and the long red cloak
// from his shoulders over the croup; the rein runs from the bit to his near
// hand. Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 nod (the horse), then
// the cloak shared: 8 the sword drawn and laid low along the cloak, 9 the
// cut half way across, 10 cut through, 11 he leans and holds the cut half
// forward. The blade only ever lies along the cloak, below his shoulders and
// pointing back, away from everyone; it is put away after the cut.
// MARTIN_HALF: the same frames with the half cloak he keeps (to the waist);
// its 8–10 are the stand, its 11 the empty hand forward as the half goes.
const MT = 6, CUT_ROW = 6;
const CLOAK = [[-1, 7, 8], [0, 6, 8], [1, 6, 8], [2, 5, 8], [3, 5, 8], [4, 4, 8], [5, 4, 8], [6, 3, 8], [7, 3, 8], [8, 3, 8], [9, 2, 8], [10, 2, 8], [11, 3, 7]];
function rider(g, o) {
  const y0 = MT + (o.bob || 0), P = (x, y, c) => px(g, x, y + y0, c), H = (a, b, y, c) => hl(g, a, b, y + y0, c), dy = o.head || 0;
  // the cloak: whole, or the half he keeps (to the waist, its hem shaded)
  const end = o.half || o.give ? CUT_ROW - 1 : 11;
  for (const [y, a, b] of CLOAK) {
    if (y > end) continue;
    H(a, b, y, y === end ? "d" : "r");
    P(a, y, "d");
  }
  if (o.sword === 1) H(6, 8, CUT_ROW, "."); // the cut, from the front edge back
  if (o.sword === 2) H(3, 8, CUT_ROW, ".");
  // helmet, face, breastplate, belt, kilt, the leg and its boot
  H(7, 11, -6, "r"); H(8, 12, -5, "I");
  P(8, -4, "I"); P(9, -4, "I"); P(10, -4, "s"); P(11, -4, "k"); P(12, -4, "s");
  P(8, -3, "I"); P(9, -3, "I"); H(10, 12, -3, "s"); H(10, 11, -2, "s");
  H(9, 12, -1, "Y"); for (let y = 0; y <= 3; y++) H(9, 11, y, "Y");
  H(9, 11, 4, "a"); H(9, 11, 5, "l"); H(9, 11, 6, "l");
  H(10, 12, 7, "l"); H(12, 13, 8, "l"); P(13, 9, "k"); P(13, 10, "k"); H(13, 14, 11, "k");
  // the near arm: on the rein; down at the hilt; or forward, holding the half out
  if (o.sword != null) {
    P(12, 0, "Y"); P(11, 1, "s"); P(10, 2, "s"); P(10, 3, "s"); // the hand on the hilt, low at his side
    P(9, 4, "Y"); P(8, 5, "Y"); H(4, 7, 5, "g"); // the blade laid back along the cloak
  } else if (o.give || o.empty) {
    P(12, 0, "Y"); P(12, 1, "s"); P(13, 2, "s"); P(14, 3, "s"); P(15, 4, "s");
    if (o.give) { for (let y = 5; y <= 9; y++) H(14, 17, y, y === 9 ? "d" : "r"); for (let y = 5; y <= 9; y++) P(14, y, "d"); }
  } else {
    P(12, 0, "Y"); P(12, 1, "s"); P(13, 2, "s"); P(14, 3, "s");
  }
  line(g, 15, 3 + y0, 20, 4 + dy + MT, "b"); // the rein to the bit
}
const RIDE = [
  { legs: [1, 0, -1, 0] }, { legs: [0, 1, 0, -1], head: 1, bob: 1 }, { legs: [-1, 0, 1, 0] }, { legs: [0, -1, 0, 1], head: 1, bob: 1 },
  { tuck: true, legs: [-2, -2, 0, 0] }, { legs: [0, 0, 3, 3] }, {}, { head: 2 },
  { sword: 0 }, { sword: 1 }, { sword: 2 }, { give: true },
];
function ridden(o) {
  const g = [...blank(24, MT), ...horse({ ...o, man: false }).map((r) => r.slice(0, 24))].map((r) => [...r]);
  rider(g, o);
  return out(g);
}
const MARTIN = RIDE.map((o) => ridden(o));
const MARTIN_HALF = RIDE.map((o, i) => ridden(i < 8 ? { ...o, half: true } : i < 11 ? { half: true } : { half: true, empty: true }));
const MARTIN_FR = { stand: 6, nod: 7, draw: 8, cut: 9, through: 10, give: 11 };
// Overlays for him on the outlined grid (ring: false): the trailing edge of
// the cloak lit by the lanterns behind him; the cloak dark with rain.
const onGrid = (frames, pick) => frames.map((f) => {
  const W = f[0].length, row = ".".repeat(W + 2);
  return [row, ...f.map((r, y) => `.${[...r].map((c, x) => pick(c, x, y, f) || ".").join("")}.`), row];
});
const cloakPx = (c, x, y) => (c === "r" || c === "d") && y >= MT - 1 && x <= 8;
const litEdge = (frames) => onGrid(frames, (c, x, y, f) => (cloakPx(c, x, y) && (x === 0 || !cloakPx(f[y][x - 1], x - 1, y)) ? "R" : null));
const wetCloak = (frames) => onGrid(frames, (c, x, y) => (cloakPx(c, x, y) && c === "r" ? "d" : null));

// The man by the fire, 14 × 13: a plain poor traveller sitting on the
// ground, upright, his arms round his knees, a worn grey-brown coat, a short
// beard, wrapped feet, his staff and bundle beside him. Frames: 0 sitting,
// 1 looking up with his hands open, 2 the half cloak round his shoulders,
// held closed with one hand.
const TRAVELLER0 = [
  ".b............", ".b....kkk.....", ".b...kkkss....", ".b...kksks....", ".b...ksssss...", ".b....kaaa....",
  ".b..HHHHH.....", ".b.HHHHHHH....", ".b.HHHHHHaa...", ".b.HHHHHsaaa..", "lll.HHHHs.aa..", "lllHHHHHH.aa..", "llaaaaaaaa.kkk",
];
const TRAVELLER = [
  TRAVELLER0,
  dots(TRAVELLER0, [[8, 9, "a"], [8, 10, "H"], [10, 7, "s"], [11, 6, "s"], [11, 7, "s"], [12, 6, "s"]]),
  dots(TRAVELLER0, [[4, 6, "r"], [5, 6, "r"], [6, 6, "r"], [7, 6, "r"], [8, 6, "r"], [3, 7, "d"], [4, 7, "r"], [5, 7, "r"], [6, 7, "r"], [7, 7, "r"], [8, 7, "s"],
    [3, 8, "d"], [4, 8, "r"], [5, 8, "r"], [6, 8, "r"], [7, 8, "r"], [3, 9, "d"], [4, 9, "r"], [5, 9, "r"], [6, 9, "r"], [7, 9, "r"], [4, 10, "d"], [5, 10, "r"], [6, 10, "r"], [7, 10, "r"],
    [3, 11, "d"], [4, 11, "d"], [5, 11, "d"], [6, 11, "d"], [7, 11, "d"]]),
];
// The cut half on its way to him, 7 × 5 (no outline drawn in: painted with one).
const CLOAK_HALF = [".rrrrr.", "rrrrrrd", "rrdrrrd", "rrrrrdd", ".dddd.."];

// A child, 12 × 17 (three palettes): bobble hat, coat, a cloth bag at the
// belt, the near hand forward at chest height (the lantern's stick is a
// pinned picture). Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 sing,
// 8 hold up (the far hand above the shoulder), 9 reach.
const K_HEAD = [".....P......", "....PPPP....", "...PPPPPP...", "...ssssss...", "...ssksks...", "...ssssss...", "....ssss...."];
const K_BODY = ["...QQQQQQ...", "..QQQQQQQQs.", "..QQQQQQQ...", ".wQQQQQQQ...", ".wwQQQQQQ...", ".ww.QQQQ...."];
const K_LEGS = {
  stand: ["....kkkk....", "....kk.kk...", "....kk.kk...", "....aa.aa..."],
  stride: ["....kkkk....", "...kk..kk...", "..kk....kk..", "..aa....aa.."],
  tuck: ["...kkkkkk...", "...kk..kk...", "...aa..aa...", "............"],
  splay: ["...kkkkkk...", "..kk....kk..", ".kk......kk.", ".aa......aa."],
};
const K_STAND = [...K_HEAD, ...K_BODY, ...K_LEGS.stand];
const KID = [
  K_STAND, [...K_HEAD, ...K_BODY, ...K_LEGS.stride], K_STAND, [...K_HEAD, ...K_BODY, ...K_LEGS.stride],
  [...fr(K_HEAD, { 5: "...ssssss.s.", 6: "....ssss..Q." }), "...QQQQQQQQ.", "..QQQQQQQQ..", ...K_BODY.slice(2), ...K_LEGS.tuck],
  [...K_HEAD, "...QQQQQQ...", "sQQQQQQQQQs.", ...K_BODY.slice(2), ...K_LEGS.splay],
  K_STAND,
  ["....PPPP....", "...PPPPPP...", "...ssssss...", "...ssksks...", "...ssssss...", "....sssk....", "....ssss....", ...K_BODY, ...K_LEGS.stand],
  dots(fr(K_STAND, { 7: "..QQQQQQQ..." }), [[2, 4, "s"], [2, 5, "Q"], [2, 6, "Q"]]),
  fr(K_STAND, { 8: "..QQQQQQQQQs" }),
];
const KID_FR = { stand: 6, sing: 7, up: 8, reach: 9 };

// The goose, 15 × 14: white, grey wing line and belly, orange beak and feet.
// Frames: 0–3 waddle, 4 flap (jump), 5 belly slide (slip), 6 honk, 7 wings
// up, 8 asleep (head under the wing), 9 splash (sitting low, wings half out).
const G_TOP = ["..........nnn..", "..........nkOO.", "..........nnOO.", "...........nn..", "...........nn..", "..........nn..."];
const G_BODY = ["..n......nnn...", ".nnnnnnnnnnn...", "nnGGGGGnnnnn...", ".nnnGGGGnnnn...", "..nnnnnnnnnG...", "...GGGGGGGG...."];
const G_FEET = [[".....O..O......", "....OO.OO......"], ["....O....O.....", "...OO...OO....."]];
const B15 = ".".repeat(15);
const GOOSE = [
  [...G_TOP, ...G_BODY, ...G_FEET[0]], [...fr(G_TOP, {}), ...G_BODY, ...G_FEET[1]],
  [...G_TOP, ...G_BODY, ...G_FEET[0]], [...G_TOP, ...G_BODY, ...G_FEET[1]],
  [...fr(G_TOP, { 3: ".GG........nn..", 4: "..GGG......nn..", 5: "...GGG....nn..." }), "..nGGG...nnn...", ".nnnnnnnnnnn...", "nnnnnnnnnnnn...", ".nnnnnnnnnnn...", "..nnnnnnnnnG...", "...GGGGGGGG....", ".....OOO.......", B15],
  [...Array(7).fill(B15), "O..........nn..", "OO........nnkOO", ".nnnnnnnnnnnnOO", "GnnGGGGGGnnnn..", ".GGGGGGGGGGG...", B15, B15],
  ["..........nn.OO", "..........nk...", "..........nn.OO", "...........nn..", "...........nn..", "..........nn...", ...G_BODY, ...G_FEET[0]],
  [...fr(G_TOP, { 2: ".G........nnOO.", 3: ".GG........nn..", 4: "..GG.......nn..", 5: "..GGG.....nn..." }), "...GG....nnn...", ...G_BODY.slice(1), ...G_FEET[0]],
  [...Array(6).fill(B15), "......nnnn.....", "....nnnnnnnn...", "...nnGGGGnnnn..", "..nnnnGGGGnnn..", "..nnnnnnnnnnnn.", "...GGGGGGGGGG..", ".....OO........", B15],
  [...Array(4).fill(B15), "...........nnn.", "...........nkOO", "G..........nnOO", "GG........nnn..", ".GGnnnnnnnnnn..", "..GGGGnnnnnn...", ".nnnnnnnnnnnG..", "..GGGGGGGGGG...", B15, B15],
];
const GOOSE_FR = { walk: 0, honk: 6, up: 7, sleep: 8, splash: 9 };

// The bread man, 12 × 16: a flat baked figure, raisin eyes and buttons, arms
// out, the white clay pipe baked in across his chest (never lit). Frames:
// 0–3 run, 4 jump, 5 slip, 6 stand, 7 wave, 8 sit.
const W_TOP = ["....CCCC....", "...CccccC...", "...CkcckC...", "...CccccC...", "....CccC....", ".CCccccccCC.", "CcccccccnccC", ".CCcnnnnnCC.", "...cckccc...", "...cccccc...", "...cckccc...", "...cccccc...", "...CccccC..."];
const W_LEGS = { stand: ["...cc..cc...", "...cc..cc...", "...CC..CC..."], a: ["..cc....cc..", ".cc......cc.", ".CC......CC."], b: ["....cccc....", "....cc.cc...", "....CC.CC..."], tuck: ["...cccccc...", "...CC..CC...", "............"], sit: ["...cccccccc.", "...CCCCCCCC.", "............"] };
const W_STAND = [...W_TOP, ...W_LEGS.stand];
const WECKMANN = [
  [...W_TOP, ...W_LEGS.a], [...W_TOP, ...W_LEGS.b], [...W_TOP, ...W_LEGS.a], [...W_TOP, ...W_LEGS.b],
  [...fr(W_TOP, { 3: ".C.CccccC.C.", 4: ".C..CccC..C.", 5: ".CCccccccCC.", 6: "..cccccnccc." }), ...W_LEGS.tuck],
  [...fr(W_TOP, { 5: "CCCccccccCCC", 6: ".cccccccncc." }), ...W_LEGS.a],
  W_STAND,
  dots(fr(W_STAND, { 5: ".CCcccccc...", 6: "Cccccccncc.." }), [[10, 3, "C"], [10, 4, "c"], [9, 5, "C"], [11, 2, "C"]]),
  ["............", ...W_TOP.slice(0, 12), ...W_LEGS.sit],
];
const WM_FR = { stand: 6, wave: 7, sit: 8 };

// The lantern on its stick, 10 × 13: the stick from the bottom-left corner up,
// the lantern hanging on a wire from its top arm. Designs: red with two
// orange bands, yellow with orange dots, blue with a white moon, a carved
// beet with three slits (no face). Frames 0–3 lit, 4–7 the same unlit (only
// the light changes).
const DRUMS = [
  [".rrrr.", "rOOOOr", "rrFFrr", "rrFFrr", "rOOOOr", ".rrrr."],
  [".yyyy.", "yOyyOy", "yyFFyy", "yyFFyy", "yOyyOy", ".yyyy."],
  [".uuuu.", "unuuuu", "nuFFuu", "nuFFuu", "unuuuu", ".uuuu."],
  [".mmmm.", "mmmmmm", "mFmFmF", "mFmFmF", "mmmmmm", ".mmmm."],
];
const STICK = ["..bbbbbb..", "..b....b..", "..b....b..", "..b.......", ".b........", ".b........", ".b........", ".b........", ".b........", "b.........", "b.........", "b.........", "b........."];
const LANTERN_LIT = DRUMS.map((d, i) => { let f = stamp(STICK, d, 4, 3); if (i === 3) f = dots(f, [[6, 2, "e"], [7, 2, "e"]]); return f; });
const LANTERN = [...LANTERN_LIT, ...LANTERN_LIT.map((f, i) => f.map((r) => r.replace(/F/g, i === 3 ? "a" : "f")))];
// The same lantern without its stick (6 × 8), on a wire hook: in rain it
// hangs from the umbrella's front rib.
const HANG_LIT = DRUMS.map((d, i) => [i === 3 ? "..be.." : "...b..", "..bb..", ...d]);
const LANTERN_HANG = [...HANG_LIT, ...HANG_LIT.map((f, i) => f.map((r) => r.replace(/F/g, i === 3 ? "a" : "f")))];

// Small things. A bread man (6 × 9, no outline): 0 dough, 1 baked with its
// pipe, 2 a sugared pretzel.
const BUN = [
  ["..ff..", ".ffff.", "..ff..", "ffffff", ".ffff.", ".ffff.", ".f..f.", ".f..f.", "......"],
  ["..cc..", ".kcck.", "..cc..", "cccccc", ".nnnc.", ".cccc.", ".c..c.", ".C..C.", "......"],
  ["......", "......", ".cccc.", "cncccc", "c.cc.c", "ccnncc", ".cccc.", "..cc..", "......"],
];
// The tray (22 × 10): three bread men lying side by side; 1: two and a gap.
const LYING = [".c...cc", "ccccckc", ".c...cc"];
const TRAY0 = stamp(stamp(stamp([...blank(22, 4), ...blank(22, 3), "g....................g", "gkkkkkkkkkkkkkkkkkkkkg", ".kkkkkkkkkkkkkkkkkkkk."], LYING, 0, 4), LYING, 7, 4), LYING, 14, 4);
const TRAY = [TRAY0, stamp(stamp([...blank(22, 7), ...TRAY0.slice(7)], LYING, 0, 4), LYING, 14, 4)];
// The bread oven (18 × 16): a brick dome; its arched mouth shut, or open and glowing.
const OVEN0 = ["......xxxxxx......", "....xxdxxxxdxx....", "...xxxxxxdxxxxx...", "..xxdxxxxxxxxdxx..", ".xxxxxxxdxxxxxxxx.", ".xxdxxxxxxxxxdxxx.", "xxxxxxkkkkkkxxxxxx", "xxdxxkkkkkkkkxxdxx", "xxxxxkkkkkkkkxxxxx", "xxxxkkkkkkkkkkxxxx", "xxdxkkkkkkkkkkxdxx", "xxxxkkkkkkkkkkxxxx", "xxxxkkkkkkkkkkxxxx", "dddddddddddddddddd", "xxdxxxxdxxxxdxxxxd", "xxxxxxxxxxxxxxxxxx"];
const OVEN = [OVEN0, OVEN0.map((r, y) => (y >= 7 && y <= 12 ? r.replace(/k(k+)k/, (m, s) => `k${"F".repeat(s.length)}k`) : r))];
// The bonfire (20 × 16): 0 laid logs, 1–3 the flame (three shapes of the
// same lit area, leaning left, upright, right), 4 embers.
const LOGS = [...blank(20, 9), ".........ab.........", "........abab........", ".......ab..ab.......", "......ab....ab......", ".....ab......ab.....", "..bbbbbbbbbbbbbbbb..", ".aaaaaaaaaaaaaaaaaa."];
const FLAME_W = [1, 1, 2, 3, 3, 4, 5, 5, 6, 7, 7, 8];
function flame(lean) {
  const g = LOGS.map((r) => [...r]);
  FLAME_W.forEach((w, i) => {
    const y = i + 1, off = Math.round((lean * (FLAME_W.length - i)) / 6), x0 = 10 - Math.ceil(w / 2) + off;
    for (let k = 0; k < w; k++) g[y][x0 + k] = i < 2 ? "F" : k > 0 && k < w - 1 ? (i < 6 ? "F" : "y") : "O";
  });
  return out(g);
}
const BONFIRE = [LOGS, flame(-1), flame(0), flame(1), dots(LOGS, [[8, 12, "O"], [11, 12, "O"], [9, 14, "O"], [13, 13, "O"]])];
const LIT = /[OyF]/g;
// The basket (9 × 7): wicker, two bread heads peeking out.
const BASKET = ["..cc..cc.", ".lkcl.kc.", "lblblblbl", "blblblblb", "lblblblbl", ".blblblb.", "..lllll.."];
// A front door (16 × 22): door, knob, frame, step, a lit window beside it.
// 1 open, a hand holding out a treat; 2 open, empty.
const WIN = ["wwwww", "wFkFw", "wFkFw", "wkkkw", "wFkFw", "wFkFw", "wwwww"];
const DOOR0 = stamp([
  "wwwwwwwwww......", ...Array(19).fill("waaaaaaaaw......"), "gggggggggggg....", "gggggggggggg....",
].map((r, y) => (y === 10 ? "waaaaaayaw......" : y === 4 || y === 14 ? "wabbbbbbaw......" : r)), WIN, 11, 5);
const DOORWAY = DOOR0.map((r, y) => (y >= 1 && y <= 19 ? `w${"F".repeat(8)}w${r.slice(10)}` : r));
const DOOR = [DOOR0, dots(DOORWAY, [[6, 13, "s"], [7, 13, "s"], [8, 13, "s"], [9, 13, "s"], [10, 13, "s"], [11, 12, "e"], [11, 13, "r"], [12, 13, "r"], [11, 14, "r"], [12, 14, "r"]]), DOORWAY];
// The work card (16 × 12): 0 a paper sheet and a wire ring, 1 the drum
// rolled, 2 shapes glued on, 3 finished on its stick in a pot; a glue pot.
const BOARD = ["llllllllllllllll", ".a............a."];
const POT = [".kk.", "wwww", "wwww"];
const MAKING = [
  ["................", "................", "................", "................", "................", "................", "......kkkk......", ".....k....k.....", "..ffffffff.k....", "..ffffffff......"],
  ["................", "................", "................", "......kkkkk.....", ".....ffffff.....", ".....ffffff.....", ".....ffffff.....", ".....ffffff.....", ".....ffffff.....", "......kkkkk....."],
  ["................", "................", "................", "......kkkkk.....", ".....ffrfff.....", ".....fyffuf.....", ".....ffffrf.....", ".....fuffff.....", ".....ffyfff.....", "......kkkkk....."],
  [".....bbbbbb.....", ".....b....b.....", ".....b....b.....", ".....b..rrrr....", ".....b.rOOOOr...", ".....b.rrffrr...", ".....b.rrffrr...", ".....b.rOOOOr...", "....aaa.rrrr....", "....aaa........."],
].map((top) => stamp([...top, ...BOARD], POT, 12, 7));
// Marks (no outline): a note (dark, and light for a dark theme), a honk, a
// Z, a wisp of steam; outlined: the treats (apple, sweet, leaf), a paper scrap.
const NOTE = ["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kkk..", ".k..."];
const HONK = [".O.O.", ".O.O.", ".O.O.", ".....", ".O.O."];
const ZZ = ["vvv..", ".v...", "vvvvv", "...v.", "..vvv"];
const TREAT = [[".e..", "rrrr", "rrrr", ".rr."], ["....", "yrry", "yrry", "...."], ["..ee", ".eee", "eee.", "e..."]];
const PAPER = ["ffffff", "fffffl", "ffffll", "fffllf", "ffllff", "fflfff"];
const STEAM = [".G.", "G..", ".G.", "..G", ".G."]; // pale grey: it reads on a white card

// Overlays on the outlined grids (ring: false): snow, dark glasses.
const eyesAt = (f) => { for (let y = 1; y < 7; y++) { const m = /k.{1,2}k/.exec(f[y]); if (m) return [y, m.index, m.index + m[0].length - 1]; } return null; };
const manEyes = (f) => { for (let y = 3; y < 8; y++) for (let x = 24; x < 34; x++) if (f[y][x] === "k" && (f[y][x - 1] === "s" || f[y][x + 1] === "s")) return [y, x - 1, x + 1]; return null; };
const ART = {
  horse: { frames: HORSE, pal: MT_PAL },
  horseSnow: { frames: snowTop(HORSE, { maxRow: 8 }), ring: false, pal: MT_PAL },
  horseShades: { frames: shadesOn(HORSE, manEyes), ring: false, pal: MT_PAL },
  martin: { frames: MARTIN, pal: MT_PAL },
  martinHalf: { frames: MARTIN_HALF, pal: MT_PAL },
  martinSnow: { frames: snowTop(MARTIN, { maxRow: MT + 8 }), ring: false, pal: MT_PAL },
  martinHalfSnow: { frames: snowTop(MARTIN_HALF, { maxRow: MT + 8 }), ring: false, pal: MT_PAL },
  martinLit: { frames: litEdge(MARTIN), ring: false, pal: MT_PAL },
  martinHalfLit: { frames: litEdge(MARTIN_HALF), ring: false, pal: MT_PAL },
  martinWet: { frames: wetCloak(MARTIN), ring: false, pal: MT_PAL },
  martinHalfWet: { frames: wetCloak(MARTIN_HALF), ring: false, pal: MT_PAL },
  traveller: { frames: TRAVELLER, pal: MT_PAL },
  cloakHalf: { frames: [CLOAK_HALF], pal: MT_PAL },
  kid0: { frames: KID, pal: KID_PALS[0] },
  kid1: { frames: KID, pal: KID_PALS[1] },
  kid2: { frames: KID, pal: KID_PALS[2] },
  kidSnow: { frames: snowTop(KID, { rel: true, maxRow: 2 }), ring: false, pal: MT_PAL },
  kidShades: { frames: shadesOn(KID, (f) => eyesAt(f)), ring: false, pal: MT_PAL },
  goose: { frames: GOOSE, pal: MT_PAL },
  gooseSnow: { frames: snowTop(GOOSE, { maxRow: 8 }), ring: false, pal: MT_PAL },
  weckmann: { frames: WECKMANN, pal: MT_PAL },
  wmSnow: { frames: snowTop(WECKMANN, { rel: true, maxRow: 2 }), ring: false, pal: MT_PAL },
  wmShades: { frames: shadesOn(WECKMANN, (f) => eyesAt(f)), ring: false, pal: MT_PAL },
  lantern: { frames: LANTERN, pal: MT_PAL },
  lanternSnow: { frames: snowTop(LANTERN, { maxRow: 4 }), ring: false, pal: MT_PAL },
  lanternHang: { frames: LANTERN_HANG, pal: MT_PAL },
  bun: { frames: BUN, ring: false, pal: MT_PAL },
  tray: { frames: TRAY, pal: MT_PAL },
  oven: { frames: OVEN, pal: MT_PAL },
  bonfire: { frames: BONFIRE, pal: MT_PAL },
  basket: { frames: [BASKET], pal: MT_PAL },
  door: { frames: DOOR, pal: MT_PAL },
  making: { frames: MAKING, pal: MT_PAL },
  note: { frames: [NOTE], ring: false, pal: MT_PAL },
  noteLight: { frames: [NOTE.map((r) => r.replace(/k/g, "n"))], ring: false, pal: MT_PAL },
  honk: { frames: [HONK], ring: false, pal: MT_PAL },
  zz: { frames: [ZZ], ring: false, pal: MT_PAL },
  treat: { frames: TREAT, pal: MT_PAL },
  paper: { frames: [PAPER], pal: MT_PAL },
  steam: { frames: [STEAM], ring: false, pal: MT_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The small hours: night with the sun on its way up (null counts as the evening).
const smallHours = (ctx) => ctx.phase === "night" && ctx.rising === true;
// The scene of a sequence (seq: its number in the window, from 0).
function sceneOf(ctx, seq = 0) {
  const ph = ctx.phase;
  if (ctx.part === "lead") return smallHours(ctx) ? "quiet" : ph === "dusk" || ph === "night" ? "doors" : "making";
  if (smallHours(ctx)) return "oven";
  if (ph === "dawn") return "groom";
  if (ph === "morning") return "chase";
  if (ph === "afternoon") return "walk";
  return seq > 0 && seq % 2 === 0 ? "doors" : "walk";
}
// A carried lantern's glow: none by morning light, faint in the afternoon,
// full at dusk and at night; in fog every lantern is lit and 30 % larger.
const PHASE_GLOW = { afternoon: 34, dusk: 70, night: 80 };
const glowOf = (ctx) => { const g = PHASE_GLOW[ctx.phase] || 0; return ctx.family === "fog" ? Math.round(Math.max(g, 34) * 1.3) : g; };
// One sequence: { scene, kids, lanterns (stick | hang), glow, lit, fire, end
// (fire | door | null), fireScale, fireGlow, goose (walk | splash | close),
// slip (who slips on ice), steam (the tray), swing (the wind level for the
// lanterns), back (px further from the fire), stage (the eve's work card),
// third (the afternoon's finished lantern carried off), honkFirst (fog),
// gooseLeads (the eve's walk to the door) }.
function plan(ctx, seq = 0, width = 1280) {
  seq = Number.isInteger(seq) && seq >= 0 ? seq : 0;
  const f = ctx.family, wild = f === "storm" || f === "exceptional", scene = sceneOf(ctx, seq), glow = glowOf(ctx);
  const kids = scene === "walk" ? (f === "exceptional" || ctx.phase === "afternoon" ? 2 : width >= 1000 ? 4 : 3)
    : scene === "doors" ? (f === "exceptional" || width < 700 ? 2 : 3) : scene === "making" ? 2 : 0;
  const fire = scene === "walk" && !wild, hot = ctx.band === "hot";
  return {
    scene, kids, glow, lit: glow > 0,
    lanterns: f === "rain" || f === "storm" ? "hang" : "stick",
    fire, end: scene === "walk" ? (fire ? "fire" : "door") : null,
    burns: fire || (scene === "doors" && ctx.part === "day" && !wild), // the bonfire stays on its card
    fireScale: hot ? 0.7 : f === "rain" ? 0.8 : 1,
    fireGlow: hot ? 70 : Math.round((ctx.phase === "afternoon" || ctx.phase === "morning" || ctx.phase === "dawn" ? 70 : 90) * (f === "fog" ? 1.3 : 1) * (f === "rain" ? 0.8 : 1)),
    goose: f === "rain" ? "splash" : f === "storm" ? "close" : "walk",
    slip: LOOKS.of(ctx).slip ? "goose" : null,
    steam: ctx.band === "freezing" || ctx.band === "cold",
    swing: windOf(ctx),
    back: hot ? 16 : ctx.band === "warm" ? 10 : 0,
    stage: ctx.phase === "dawn" ? 0 : ctx.phase === "afternoon" ? 1 : seq % 2,
    third: scene === "making" && ctx.phase === "afternoon",
    honkFirst: f === "fog",
    gooseLeads: scene === "doors" && ctx.part === "lead",
    sneak: scene === "chase" && seq % 3 === 2,
  };
}

// ---- where things are (px in a sprite's box at scale 2, outline included)
const PAD = 26;
const KID_UMB = [4, -19]; // the umbrella's top-left on a child: the shaft in the near hand
const LAN_AT = [19, -7], LAN_FOOT = [3, 27], LAN_C = [16, 14]; // the stick lantern, its foot, its drum's centre
const HANG_AT = [26, -9], HANG_TOP = [8, 2], HANG_C = [8, 12]; // under the umbrella's front rib
// The room a child needs over a card (px under the keep-clear line), for the
// routes the children walk (routeVia's room): its frame (2 px into the card)
// and what it carries above it: the lantern's glow as drawn (its visible part
// reaches GLOW_R of its size from its centre, pulse included), the lantern,
// the umbrella. Never less than a platform's. P: the sequence (plan()).
const KID_H = (KID[0].length + 2) * 2; // scale 2, outlined
function kidRoom(P) {
  const hang = P.lanterns === "hang", gy = hang ? HANG_AT[1] + HANG_C[1] : LAN_AT[1] + LAN_C[1];
  const glow = P.lit && P.glow > 0 ? P.glow * GLOW_R * GLOW_PULSE - gy : 0, top = -(hang ? Math.min(KID_UMB[1], HANG_AT[1]) : LAN_AT[1]);
  return Math.max(PLATFORM_ROOM, Math.ceil(KID_H - 2 + Math.max(0, glow, top)));
}
const BUN_UP = [1, -6], BUN_BAG = [0, 10], BAG = [6, 24], HAND_UP = [7, 10];
const MAN_UMB = [41, -14], MAN_C = [59, 20];
const BEAK = [26, 2], PAPER_AT = [20, 12];

// ---- small effects
// A thing in a low arc on the stage between two points (viewport px, its
// bottom centre); a halt removes it. → true when it arrived.
function toss(X, sp, f, from, to, ms = 520) {
  const el = frameEl(sp, f, 0, 0, { attrs: 'data-mt="air"' });
  if (X.fixed) el.dataset.sfFixed = "";
  X.run.stage.appendChild(el);
  X.air.add(el);
  const kf = arcFrames(from, to, 16, (x, y) => ({ transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h)}px)` }));
  const an = X.run.fx(el, kf, { duration: ms, easing: "linear", fill: "forwards" });
  return an.finished.then(() => !X.C.halted && !X.run.dead, () => false).finally(() => { el.remove(); X.air.delete(el); });
}
// A thing moved straight from `from` to `to` (bottom centres) and removed
// there: a cloak half lowered from a hand onto shoulders close by.
function lower(X, sp, f, from, to, ms = 700) {
  const el = frameEl(sp, f, 0, 0, { attrs: 'data-mt="air"' });
  if (X.fixed) el.dataset.sfFixed = "";
  X.run.stage.appendChild(el);
  X.air.add(el);
  const at = (p) => ({ transform: `translate(${Math.round(p.x - sp.w / 2)}px,${Math.round(p.y - sp.h)}px)` });
  const an = X.run.fx(el, [at(from), at(to)], { duration: ms, easing: "ease-out", fill: "forwards" });
  return an.finished.then(() => !X.C.halted && !X.run.dead, () => false).finally(() => { el.remove(); X.air.delete(el); });
}
// A mark floating up from an actor (x from its left edge, the way it faces).
function mark(run, a, sp, dx, y, o = {}) {
  rise(run, a.el, sp, a.w / 2 + a.d * dx, y, { up: o.up || 14, ms: o.ms || 1300, dx: o.drift != null ? o.drift : a.d * 4 });
}
const noteOf = (X) => (X.ctx.dark ? X.S.noteLight : X.S.note);
const honk = (X, g, n = 1) => { for (let i = 0; i < n; i++) mark(X.run, g.a, X.S.honk, 12, 2, { up: 12, ms: 900, drift: g.a.d * (6 + i * 4) }); };
// A world point on an actor from a point in its unmirrored box.
const onActor = (a, p) => ({ x: a.d > 0 ? a.x - a.w / 2 + p[0] : a.x + a.w / 2 - p[0], y: a.y - a.h + 2 + p[1] });
// A glow out of step with the others (its own pulse phase).
function glowAt(run, parent, size, x, y) {
  const g = run.glow(parent, size, x, y);
  g.style.animationDelay = `-${(Math.random() * 2.6).toFixed(2)}s`;
  return g;
}
// A thing pinned on actor el (box b of sprite sp, at `at` px) swaying with
// the wind about `o` (px in the box). sway turns it outside the run, so its
// reach above the frame (the top corners at the widest angle) is declared.
function swayOn(el, b, sp, at, o, wind, k = 1) {
  sway(b, wind, { origin: `${o[0]}px ${o[1]}px`, k });
  const r = (WIND_SWAY[Math.max(0, Math.min(3, wind))].deg * k * Math.PI) / 180;
  let top = 0;
  for (const cx of [0, sp.w]) for (const t of [-r, r]) top = Math.min(top, at[1] + o[1] + (cx - o[0]) * Math.sin(t) - o[1] * Math.cos(t));
  el.dataset.sfReach = String(Math.max(+el.dataset.sfReach || 0, Math.ceil(-top)));
}

// ---- the cast
// data-sf-actor names (the self-test looks for the horse).
const NAMES = { horse: { name: "horse" }, martin: { name: "martin" }, kid: { name: "kid" }, goose: { name: "goose" }, weckmann: { name: "weckmann" } };
// A member of a group: { kind, a, st (its stand frame), ... }. o: pal, design
// (lantern: 0–3, or null), paper, bun (held: 1 or 2), holds (bread man in the bag).
function dressKid(X, m, o) {
  const { run, S, P, look, ctx } = X;
  return (el) => {
    const wet = look.acc === "umbrella";
    LOOKS.dress(run, el, look, { umbrella: KID_UMB, strips: { snow: S.kidSnow, shades: S.kidShades }, mouth: [6, 10] });
    if (o.design != null) {
      const lit = o.lit != null ? o.lit : P.lit, f = o.design + (lit ? 0 : 4), size = o.glow || P.glow;
      if (wet && P.lanterns === "hang") {
        const b = wearFrame(el, S.lanternHang, HANG_AT[0], HANG_AT[1], "lanternHang", f);
        swayOn(el, b, S.lanternHang, HANG_AT, HANG_TOP, P.swing);
        if (lit) glowAt(run, el.fl, size, HANG_AT[0] + HANG_C[0], HANG_AT[1] + HANG_C[1]);
      } else {
        const b = wearFrame(el, S.lantern, LAN_AT[0], LAN_AT[1], "lantern", f);
        if (ctx.family === "snow") b.insertAdjacentHTML("beforeend", frameHtml(S.lanternSnow, f, 0, 0));
        swayOn(el, b, S.lantern, LAN_AT, LAN_FOOT, P.swing);
        if (lit) glowAt(run, el.fl, size, LAN_AT[0] + LAN_C[0], LAN_AT[1] + LAN_C[1]);
      }
      m.lantern = true;
    }
    if (o.paper) {
      m.paper = wearFrame(el, S.paper, PAPER_AT[0], PAPER_AT[1], "paper");
      if (P.swing >= 2) swayOn(el, m.paper, S.paper, PAPER_AT, [2, 10], P.swing, 0.6);
    }
    if (o.holds) m.held = wearFrame(el, S.bun, BUN_BAG[0], BUN_BAG[1], "bun", o.holds);
  };
}
function member(X, kind, o = {}) {
  const { C, S, look, ctx, run } = X, k = look.hurry ? LOOKS.HURRY : 1, fog = ctx.family === "fog";
  const m = { kind, st: kind === "goose" ? 0 : 6, ...o };
  if (kind === "kid") m.a = C.actor(S[`kid${o.pal || 0}`], NAMES.kid.name, { speed: (o.speed || X.pace || 62) * k, dress: dressKid(X, m, o) });
  else if (kind === "horse") {
    m.a = C.actor(S.horse, NAMES.horse.name, { speed: (o.speed || X.pace || 55) * k, cycle: 600 / k, dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: MAN_UMB, strips: { snow: S.horseSnow, shades: S.horseShades }, sweat: false, mouth: [[27, 13], [12, 12]] });
      if (fog) glowAt(run, el.fl, 40, MAN_C[0], MAN_C[1]);
    } });
  } else if (kind === "martin") {
    // no umbrella and no dark glasses on the costumed rider: in rain his
    // cloak darkens with the wet, in the heat he sweats; the lanterns behind
    // him light the cloak's trailing edge after dark
    m.a = C.actor(S.martin, NAMES.martin.name, { speed: (o.speed || X.pace || 55) * k, cycle: 600 / k, dress: (el) => {
      const wet = look.acc === "umbrella";
      LOOKS.dress(run, el, { ...look, acc: wet ? null : look.acc }, { strips: { snow: S.martinSnow }, brow: [0, 8], mouth: [[2, 8], [23, 22]] });
      if (wet) run.wear(el, S.martinWet, null, null, "wet");
      if (P_LIT(X)) run.wear(el, S.martinLit, null, null, "lit");
      if (fog) glowAt(run, el.fl, 40, 22, 22);
    } });
  } else if (kind === "goose") {
    m.a = C.actor(S.goose, NAMES.goose.name, { speed: (o.speed || X.pace || 62) * k, cycle: 420 / k, dress: (el) => {
      LOOKS.dress(run, el, { ...look, acc: look.acc === "umbrella" ? null : look.acc }, { strips: { snow: S.gooseSnow }, sweat: false, mouth: [12, 5] });
      if (fog) glowAt(run, el.fl, 40, 17, 16);
    } });
  } else {
    m.a = C.actor(S.weckmann, NAMES.weckmann.name, { speed: (o.speed || 70) * k, cycle: 360 / k, dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: [-4, -18], strips: { snow: S.wmSnow, shades: S.wmShades } });
      if (fog) glowAt(run, el.fl, 40, 14, 18);
    } });
  }
  return m;
}
// The lanterns are bright enough to light his cloak: dusk, night, fog.
const P_LIT = (X) => X.P.glow >= 44;
// He keeps the half cloak: his sheet and its overlays change to the half's.
function halveCloak(X, m) {
  const { C, S } = X, to = { snow: S.martinHalfSnow, lit: S.martinHalfLit, wet: S.martinHalfWet };
  C.swap(m.a, S.martinHalf);
  m.a.el.fr.querySelectorAll("img[data-look]").forEach((i) => { const sp = to[i.dataset.look]; if (sp) i.src = sp.url; });
  m.half = true;
}
// Px between the centres of two neighbours in a line.
const spacing = (p, q) => (p.a.w + q.a.w) / 2 - 4;
// Lantern designs for n children: now and then one carved beet.
function designs(n) {
  const beet = Math.random() < 1 / 3 ? Math.floor(Math.random() * n) : -1;
  return Array.from({ length: n }, (_, i) => (i === beet ? 3 : Math.floor(Math.random() * 3)));
}

// A group on the route (or along the bottom edge without cards): o.members
// (specs: [kind, opts]), o.side, o.legs, o.stops(X, M) → stops; list[0]
// leads, the others follow at their spacing. The goose lags a little more
// each leg (it walks, stops, hurries), splashes in the first puddle in rain,
// is heard before it is seen in fog, and is the one who slips on ice.
async function group(run, S, ctx, P, o) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, air = new Set();
  return castPass(run, { side: o.side, legs: o.legs, speed: 62 * k, cycle: 480 / k, halt: () => { air.forEach((e) => e.remove()); air.clear(); } }, async (C, legs) => {
    const X = { run, S, ctx, P, C, air, legs, fixed: !legs, look, st: o.st, pace: o.pace || 62 };
    const M = o.members.map(([kind, mo]) => member(X, kind, mo));
    X.M = M;
    let back = 0;
    M.forEach((m, i) => { if (i) back += spacing(M[i - 1], m); m.back = back; });
    const lead = M[0], leadSpeed = lead.a.speed;
    const route = legs || [edgeLeg(o.side)];
    const stops = o.stops(X, M, route);
    const goose = M.find((m) => m.kind === "goose");
    if (goose && P.honkFirst && legs) {
      const lag = (goose.back / leadSpeed) * 1000 + (goose.extra || 0);
      C.wait(Math.max(0, lag - 600)).then((ok) => { if (ok) rise(run, run.stage, S.honk, legs[0].x0, legs[0].y - 26, { up: 14, ms: 1000, dx: 0 }); });
    }
    return groupPass(C, legs, M, {
      side: o.side, stops, beat: "all", wait: o.wait || 9000,
      lag: (i, m) => (m.back / leadSpeed) * 1000 + (m.extra || 0),
      spot: (s, m) => trailSpot(route, s.leg, s.x, m.back),
      stand: (m) => m.st,
      arrive: (m, s) => {
        let f = m.st;
        if (m.kind === "goose" && P.swing === 2) f = GOOSE_FR.up; // wings half out in the wind
        if (m.kind === "goose" && ctx.band === "hot") f = GOOSE_FR.honk; // beak open in the heat, no mark
        C.pose(m.a, f, m.a.d);
      },
      ready: () => {},
      slip: P.slip && legs && { frame: 5, by: 30, min: 70, who: (m) => m.kind === "goose", fx: (m) => { m.slid = true; } },
      legEnd: async (m, g) => {
        if (m.kind !== "goose" || !legs) return true;
        if (g === 0 && P.goose === "splash" && !m.splashed) {
          m.splashed = true;
          C.pose(m.a, GOOSE_FR.splash);
          puff(run, m.a.x, m.a.y - 4, { n: 3, spread: 18, colour: "#a8d4ff", dy: -4 });
          // ahead of St Martin it splashes only a moment, then hurries on in front
          const ahead = m === M[0] && M.some((q) => q.kind === "martin");
          if (!(await C.wait(ahead ? 450 : 1100))) return false;
          m.a.speed *= ahead ? 1.2 : 1.35; // and hurries after the line
          return true;
        }
        if (P.goose === "close" || m === M[0]) return true; // leading, it struts on
        C.pose(m.a, 0);
        return C.wait(300); // it stops, then hurries on
      },
    });
  });
}

// ---- small acts at a stop
// The children sing (notes from each in turn every 600 ms); the goose
// honks in the gaps.
async function sing(X, ms) {
  const { C, M } = X, kids = M.filter((m) => m.kind === "kid"), goose = M.find((m) => m.kind === "goose");
  kids.forEach((m) => C.pose(m.a, KID_FR.sing, m.a.d));
  for (let t = 0, i = 0; t < ms; t += 600, i++) {
    if (kids.length) mark(X.run, kids[i % kids.length].a, noteOf(X), 6, 4, { up: 16, ms: 1500 });
    if (goose && i % 2 === 1) { C.pose(goose.a, GOOSE_FR.honk, goose.a.d); honk(X, goose); }
    else if (goose) C.pose(goose.a, goose.st, goose.a.d);
    if (!(await C.wait(600))) return false;
  }
  kids.forEach((m) => C.pose(m.a, KID_FR.stand, m.a.d));
  if (goose) C.pose(goose.a, goose.st, goose.a.d);
  return true;
}
// Each child's bread man (one in four a sugared pretzel) arcs from `from`
// (a point, or null: it appears in the hand with a small hop) into the far
// hand, and is held up for a moment.
function giveBuns(X, from) {
  const { C, S, run } = X, kids = X.M.filter((m) => m.kind === "kid");
  return Promise.all(kids.map(async (m, j) => {
    if (!(await C.wait(j * 350))) return false;
    const f = Math.random() < 0.25 ? 2 : 1;
    if (from && !(await toss(X, S.bun, f, from, onActor(m.a, HAND_UP), 500))) return false;
    m.bun = wearFrame(m.a.el, S.bun, BUN_UP[0], BUN_UP[1], "bun", f);
    m.bun.dataset.mtBun = String(f);
    if (!from) run.fx(m.bun, [{ transform: "translateY(0)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }], { duration: 400, easing: "ease-out" });
    C.pose(m.a, KID_FR.up, m.a.d);
    if (!(await C.wait(1200))) return false;
    C.pose(m.a, KID_FR.stand, m.a.d);
    return true;
  })).then((r) => r.every(Boolean));
}
// Without its decoration (no cards, no room): the song, the bread men
// appearing in their hands on the day, the goose honks, the horse nods.
async function bareAct(X) {
  const { C, M, ctx } = X, horse = M.find((m) => m.kind === "horse" || m.kind === "martin"), goose = M.find((m) => m.kind === "goose"), wm = M.find((m) => m.kind === "weckmann");
  if (horse) C.pose(horse.a, 7, horse.a.d);
  if (wm) C.pose(wm.a, WM_FR.wave, wm.a.d);
  if (M.some((m) => m.kind === "kid")) {
    if (!(await sing(X, 1800))) return false;
    if (ctx.part === "day" && !M.some((m) => m.held) && !(await giveBuns(X, null))) return false;
  } else if (goose) {
    C.pose(goose.a, GOOSE_FR.honk, goose.a.d);
    honk(X, goose, 2);
    if (!(await C.wait(1400))) return false;
  }
  if (horse) C.pose(horse.a, 6, horse.a.d);
  if (goose) C.pose(goose.a, goose.st, goose.a.d);
  return C.wait(400);
}
const midStop = (route, action) => {
  const k = route.reduce((b, L, i) => (Math.abs(L.x1 - L.x0) > Math.abs(route[b].x1 - route[b].x0) ? i : b), 0), L = route[k];
  return { leg: k, x: L.c ? (L.x0 + L.x1) / 2 : innerWidth / 2, action };
};

// ---- decorations
const fadeIn = (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" });
// One picture-holding decoration on one chosen card (kept by its element).
function onCard(run, card, o) {
  return run.decorate({
    id: o.id, zone: "centre-top", at: o.at != null ? o.at : 0.5, w: o.w, h: o.h, inset: 6, sink: o.sink != null ? o.sink : 2,
    data: { cards: new Set([card.el]), ...o.data },
    pick: (cards, d) => cards.filter((c) => d.data.cards.has(c.el)).slice(0, 1),
    draw: o.draw, grow: o.grow || fadeIn, leave: o.leave,
  });
}
const cardOf = (run, el) => DECOR.forPass(run.owner).find((c) => c.el === el) || null;
const centre = (box) => (box ? box.x + box.w / 2 : null);
const flipOf = (box) => !!(box && box.data.flip);
// A card that can take the bonfire (its glow above it), the man by it and
// the goose and the rider before them.
const fireFits = (c) => !!c && c.width >= 140 && c.top > 0 && c.top < innerHeight * 0.85 && (c.room != null ? c.room : c.top - KEEP.y) >= 70;
// Where on card c (0 to 1) layFire puts the fire, the walk coming d: far
// enough along for the man, the goose, St Martin and LINE_MIN children
// before it on that card.
function fireAt(S, c, d) {
  const at = Math.min(1, Math.max(0.68, (PAD + S.martin.w + S.goose.w + LINE_MIN * S.kid0.w + S.traveller.w + MAN_GAP + 12 + S.bonfire.w / 2) / c.width));
  return d > 0 ? at : 1 - at;
}
// The centre of a decoration w px wide laid at `at` on card c, as DECOR
// places a centre-top one (inset 6 px, kept on the card).
const atX = (c, at, w) => Math.min(c.left + c.width - 6 - w / 2, Math.max(c.left + 6 + w / 2, c.left + c.width * at));
// The bonfire, the man sitting by it and the basket on card c, kept for the
// window: the fire far along the way the walk comes (d), with room before it
// for the man (on the walk's side of the fire, facing the walk), the goose,
// St Martin and the first children (fireAt; on a narrow card at its far
// end), the basket on the children's side of it.
// Lit: the logs cross-fade into the flame cycle over 2 s and its glow fades
// in; sparks rise slowly (opacity only).
function layFire(run, S, P, st, c, d) {
  const sp = S.bonfire, tv = S.traveller, extra = 30, h = sp.h + extra;
  const at = fireAt(S, c, d);
  st.fire = onCard(run, c, {
    id: "bonfire", at, w: sp.w, h, sink: 3,
    data: { lit: false, scale: P.fireScale, glow: P.fireGlow, d },
    draw: (box) => {
      const dt = box.data, gy = Math.round(sp.h * 0.5);
      box.el.innerHTML = `<div class="mt-fw" style="position:absolute;left:0;top:${extra}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%;transform:scale(${dt.scale})">`
        + `<div class="mt-gw" style="position:absolute;inset:0;opacity:${dt.lit ? 1 : 0}">${glowHtml(dt.glow, sp.w / 2, gy)}</div>`
        + `<div class="mt-logs" style="position:absolute;inset:0;opacity:${dt.lit ? 0 : 1}">${frameHtml(sp, 0, 0, 0)}</div>`
        + `<div class="mt-flame" style="position:absolute;inset:0;opacity:${dt.lit ? 1 : 0}">${frameHtml(sp, 1, 0, 0)}</div></div>`;
      run.loop(box.el.querySelector(".mt-flame img"), sp.w, 520 * 3, 3, 1);
    },
    leave: (g) => g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 2000, fill: "forwards" }).finished,
  });
  // the man: his centre MAN_GAP px from the fire's edge, towards the walk
  const fb = firstBox(st.fire), fx = fb ? centre(fb) : atX(c, at, sp.w);
  const tx = fx - d * (sp.w / 2 + MAN_GAP + tv.w / 2);
  st.traveller = onCard(run, c, {
    id: "traveller", at: (tx - c.left) / c.width, w: tv.w, h: tv.h,
    data: { f: 0, flip: d > 0 }, // he faces the walk as it comes
    draw: (box) => { box.el.innerHTML = frameHtml(tv, box.data.f, 0, 0, { flip: box.data.flip }); },
  });
  const bs = S.basket;
  st.basket = onCard(run, c, { id: "basket", at: d > 0 ? 0.35 : 0.65, w: bs.w, h: bs.h, draw: (box) => { box.el.innerHTML = frameHtml(bs, 0, 0, 0); } });
}
// A route's score for a fire on leg i (-1: none): i, and 10 more when the
// leg before it runs the same way and ends short of the fire's card's far
// end, so the line behind the horse stays on the children's side of the fire.
function straight(ls, i) {
  if (i < 1) return i;
  const L = ls[i], g = ls[i - 1], d = legDir(L), near = (v) => (L.x1 - v) * d > 0;
  return i + (legDir(g) === d && near(g.x0) && near(g.x1) ? 10 : 0);
}
const dropFire = (st) => { for (const q of ["fire", "basket", "traveller"]) { if (st[q] && !st[q].dead) DECOR.retire(st[q]); st[q] = null; } };
// The walk's route, with the bonfire on its last card: laid there the first
// time (the last card that can take it, at least the second), the same card
// walked the same way later in the window; only a route whose stretch
// before the fire holds the line with `need` children (fireStop), so a fire
// is never laid where the walk cannot reach it.
// → { legs, k (the fire's leg) } or null (no fire laid).
function fireRoute(run, S, P, st, side, need) {
  const holds = (ls, i) => i > 0 && fireStop(S, P, st, ls, i, true).n >= need;
  const score = (ls, i) => straight(ls, i) + (holds(ls, i) ? 100 : 0);
  const fe = st.fire && !st.fire.dead ? [...st.fire.data.cards][0] : null;
  if (fe) {
    const fd = st.fire.data.d, at = (ls) => { const i = legOnCard(ls, fe); return i > 0 && legDir(ls[i]) === fd ? i : -1; };
    const legs = routeVia(run, { side, room: kidRoom(P), max: 4, tries: 12, enough: 113, score: (ls) => score(ls, at(ls)) });
    if (legs) { const k = at(legs); return holds(legs, k) ? { legs: legs.slice(0, k + 1), k } : null; }
    dropFire(st);
  }
  const pick = (ls) => {
    let i = ls.length - 1;
    while (i > 0 && !fireFits(ls[i].c)) i--;
    if (i > 1 && fireFits(ls[i - 1].c) && ls[i - 1].c.width > ls[i].c.width && holds(ls, i - 1)) i--; // the wider of the last two
    return i > 0 ? i : -1;
  };
  const legs = routeVia(run, { side, room: kidRoom(P), max: 4, tries: 12, enough: 113, score: (ls) => score(ls, pick(ls)) });
  const k = legs ? pick(legs) : -1;
  if (!holds(legs, k)) return null;
  layFire(run, S, P, st, legs[k].c, legDir(legs[k]));
  return { legs: legs.slice(0, k + 1), k };
}
// The length of a line, centre to centre: the goose (it leads), St Martin
// and q children; w: their widths.
function lineLen(q, w) {
  const list = [w.goose, w.martin, ...Array(q).fill(w.kid)];
  return list.reduce((t, x, i) => (i ? t + (list[i - 1] + x) / 2 - 4 : 0), 0);
}
// How many children (at most n) fit in a line behind the goose and St
// Martin in `room` px of route from the goose's stop; none when not even one
// fits (a child never waits off the line, on another card: walk() then takes
// another route or another ending).
function kidsFor(room, n, w) {
  while (n > 0 && lineLen(n, w) > room) n--;
  return n;
}
// The fewest children a line that stops (at the fire or a door) has.
const LINE_MIN = 2;
function lightFire(run, st) {
  const d = st.fire;
  if (!d || d.dead || d.data.lit) return;
  d.data.lit = true;
  const b = firstBox(d);
  if (b) {
    const fade = (sel, a, z) => { const e = b.el.querySelector(sel); if (e) run.fx(e, [{ opacity: a }, { opacity: z }], { duration: 2000, easing: "ease-in-out", fill: "forwards" }); };
    fade(".mt-gw", 0, 1); fade(".mt-flame", 0, 1); fade(".mt-logs", 1, 0);
  }
  // slow sparks (and steam in the rain) while it burns
  let n = 0;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const bx = firstBox(d), ctx = run.ctx();
    if (bx && DECOR.state === "shown") {
      const x = bx.x + bx.w / 2, y = bx.y + bx.h - S_FIRE_H * d.data.scale * 0.8;
      puff(run, x, y, { n: 2, spread: 8, colour: MT_PAL.F, dx: windOf(ctx) >= 2 ? 10 : 0, dy: -6, ms: 1400, parent: d.g });
      if (ctx.family === "rain" && n++ % 2) puff(run, x, y - 4, { n: 3, spread: 10, colour: "#c9ccd2", dy: -8, ms: 1600, parent: d.g });
    }
    run.later(3000, tick);
  };
  run.later(2000, tick);
}
const S_FIRE_H = 36; // the bonfire's height in px
const MAN_GAP = 6; // px between the fire and the man by it
// A front door on a card for this sequence (data.f its frame; flip: the
// hand reaches the other way, towards the children).
function doorDecor(run, S, card, at, flip) {
  const sp = S.door;
  return onCard(run, card, { id: "door", at, w: sp.w, h: sp.h, data: { f: 0, flip }, draw: (box) => {
    const { f, flip: fl } = box.data;
    box.el.innerHTML = frameHtml(sp, 0, 0, 0, { flip: fl }) + (f ? `<div class="mt-open" style="position:absolute;inset:0">${frameHtml(sp, f, 0, 0, { flip: fl })}</div>` : "");
  } });
}
const setDecor = (d, k, v) => { if (d && !d.dead && d.data[k] !== v) { d.data[k] = v; DECOR.redraw(d); } };
// The door opens or shuts (frame f) with a short cross-fade.
function doorTo(run, d, f) {
  if (!d || d.dead || d.data.f === f) return;
  const was = d.data.f, open = () => { const b = firstBox(d); return b && b.el.querySelector(".mt-open"); };
  const fade = (el, a, z) => run.fx(el, [{ opacity: a }, { opacity: z }], { duration: 300, easing: "ease-in-out", fill: "forwards" }).finished;
  if (f) { setDecor(d, "f", f); const el = !was && open(); if (el) fade(el, 0, 1).catch(() => {}); return; }
  const el = open(), shut = () => setDecor(d, "f", 0);
  if (el) fade(el, 1, 0).then(shut, shut); else shut();
}
// The hand at the open door (viewport px).
const doorHand = (box) => ({ x: box.x + (box.data.flip ? box.w - 25 : 25), y: box.y + 28 });
// The work card (the eve): the lantern in its stage, now and then the goose
// asleep beside it (data.goose: sleep | honk | null).
function makingDecor(run, S, card, at, stage, goose = null) {
  const sp = S.making, gs = S.goose, w = sp.w + gs.w + 4;
  const d = onCard(run, card, { id: "making", at, w, h: Math.max(sp.h, gs.h), data: { stage, goose }, draw: (box) => {
    const dt = box.data;
    box.el.innerHTML = frameHtml(sp, dt.stage, 0, box.h - sp.h) + (dt.goose ? frameHtml(gs, dt.goose === "honk" ? GOOSE_FR.honk : GOOSE_FR.sleep, sp.w + 4, box.h - gs.h) : "");
  } });
  return d;
}
// Zs rising from the sleeping goose of a decoration (every 4 s while it sleeps).
function snore(run, S, d, gx) {
  const tick = () => {
    if (!d || d.dead || d.leaving || run.dead) return;
    const b = firstBox(d);
    if (b && d.data.goose === "sleep" && DECOR.state === "shown") rise(run, b.el, S.zz, gx(b), b.h - 22, { up: 12, ms: 1800, dx: 6 });
    run.later(4000, tick);
  };
  run.later(600, tick);
}

// ---- the scenes
// The eve by day: two children bring paper to the work card and each adds a
// stage; half the time the goose comes after them, pecks the glue pot and
// shakes a scrap of paper off its beak; in the afternoon a third child takes
// the finished lantern and carries it off, holding it up.
async function making(run, S, ctx, P, st, side) {
  const legs = routeVia(run, { side, room: kidRoom(P), max: 3 });
  let box = null, k = -1;
  if (legs) {
    k = legs.length > 2 ? 1 : legs.reduce((b, L, i) => (L.c.width > legs[b].c.width ? i : b), 0);
    const want = legs[k].c.el;
    if (st.making && !st.making.dead && (![...st.making.data.cards].includes(want) || P.third)) { DECOR.retire(st.making); st.making = null; }
    if (!st.making || st.making.dead) st.making = makingDecor(run, S, legs[k].c, 0.5, P.stage);
    else if (st.making.data.stage >= 3) setDecor(st.making, "stage", P.stage);
    setDecor(st.making, "goose", null); // the goose of the small hours is up and about
    box = firstBox(st.making);
  }
  const goose = Math.random() < 0.5, specs = [["kid", { pal: rndPal(), paper: true }], ["kid", { pal: rndPal(), paper: true }]];
  if (goose) specs.push(["goose", { extra: 4200 }]);
  if (P.third) specs.push(["kid", { pal: rndPal(), third: true, extra: goose ? 6500 : 5200 }]);
  return group(run, S, ctx, P, { side, legs, st, members: specs, stops: (X, M, route) => {
    if (!box) return [midStop(route, () => bareAct(X))];
    const d = legDir(route[k]), cx = centre(box) - (box.w - S.making.w) / 2, x = cx - d * (S.making.w / 2 + 8);
    stretchLeg(route[k], x - d * 80, x + d * 20);
    const kids = (m) => m.kind === "kid" && !m.third, at = onLeg(route[k], x);
    const list = [{ leg: k, x: at, who: kids, spots: M.map((m, i) => ({ leg: k, x: at - d * (i ? 26 : 0) })), action: () => workAct(X, M, st) }];
    if (goose) list.push({ leg: k, x: at, who: (m) => m.kind === "goose", spots: M.map(() => ({ leg: k, x: at })), action: (m) => peckAct(X, m) });
    if (P.third) list.push({ leg: k, x: at, who: (m) => !!m.third, spots: M.map(() => ({ leg: k, x: at })), action: (m) => takeAct(X, m, st) });
    return list;
  } });
}
const rndPal = () => Math.floor(Math.random() * 3);
async function workAct(X, M, st) {
  const { C, run } = X;
  for (const m of M.filter((q) => q.kind === "kid" && !q.third)) {
    C.pose(m.a, KID_FR.reach, m.a.d);
    if (!(await C.wait(700))) return false;
    if (m.paper) run.fx(m.paper, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    const d = st.making;
    if (d && !d.dead) setDecor(d, "stage", Math.min(3, d.data.stage + 1));
    if (!(await C.wait(500))) return false;
    C.pose(m.a, KID_FR.stand, m.a.d);
  }
  return C.wait(300);
}
async function peckAct(X, g) {
  const { C, run, S } = X;
  for (let i = 0; i < 2; i++) {
    run.fx(g.a.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${g.a.d * 14}deg)`, offset: 0.5 }, { transform: "rotate(0deg)" }], { duration: 360, easing: "ease-in-out" });
    if (!(await C.wait(400))) return false;
  }
  const scrap = wearFrame(g.a.el, S.paper, BEAK[0], BEAK[1] + 2, "scrap");
  if (!(await C.wait(500))) return false;
  for (let i = 0; i < 2; i++) {
    C.pose(g.a, i % 2 ? 0 : GOOSE_FR.honk, g.a.d);
    if (!(await C.wait(300))) return false;
  }
  scrap.remove();
  const p = onActor(g.a, [BEAK[0] + 6, BEAK[1] + 6]);
  puff(run, p.x, p.y, { n: 3, spread: 14, colour: MT_PAL.f, dy: -4, ...(X.fixed ? { fixed: true } : {}) });
  C.pose(g.a, 0, g.a.d);
  return C.wait(300);
}
async function takeAct(X, m, st) {
  const { C, run, S, P, ctx } = X;
  C.pose(m.a, KID_FR.reach, m.a.d);
  if (!(await C.wait(600))) return false;
  if (st.making && !st.making.dead) { DECOR.retire(st.making); st.making = null; }
  const lit = ctx.family === "fog", f = lit ? 0 : 4;
  const b = wearFrame(m.a.el, S.lantern, LAN_AT[0], LAN_AT[1], "lantern", f);
  swayOn(m.a.el, b, S.lantern, LAN_AT, LAN_FOOT, P.swing);
  if (lit) glowAt(run, m.a.el.fl, P.glow || 44, LAN_AT[0] + LAN_C[0], LAN_AT[1] + LAN_C[1]);
  return C.hold([[m.a, [KID_FR.up, KID_FR.stand, KID_FR.up, KID_FR.stand]]], 1600, 400);
}
// The small hours of the eve: the finished lantern on the work card, the
// goose asleep by it; once it wakes, honks and waddles one round.
async function quiet(run, S, ctx, P, st, side) {
  if (!st.making || st.making.dead) {
    const c = pickCard(DECOR.forDecor(run.owner).filter((q) => q.top > 0), S.making.w + S.goose.w + 30, { room: 40 });
    if (c) st.making = makingDecor(run, S, c, 0.5, 3, "sleep");
  }
  const d = st.making;
  if (d && !d.dead) {
    setDecor(d, "stage", 3);
    setDecor(d, "goose", "sleep");
    if (!d.data.snoring) { d.data.snoring = true; snore(run, S, d, () => S.making.w + 4 + S.goose.w * 0.7); }
  }
  if (!(await run.sleep(3500))) return;
  if (d && !d.dead) { setDecor(d, "goose", "honk"); if (!(await run.sleep(700))) return; setDecor(d, "goose", null); }
  const look = LOOKS.of(ctx);
  await cardPass(run, { sprite: S.goose, name: NAMES.goose.name, side, look, speed: 55, cycle: 420, dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.gooseSnow }, sweat: false, mouth: [12, 5], glow: ctx.family === "fog" ? 40 : 0 }) });
  if (d && !d.dead) setDecor(d, "goose", "sleep");
}
// At dusk and night: two or three children with lit lanterns sing at a
// front door (the goose leads them on the eve, walks behind on the day);
// an apple or a sweet into each bag, a leaf for the goose.
async function doors(run, S, ctx, P, st, side) {
  const fireEl = st.fire && !st.fire.dead ? [...st.fire.data.cards][0] : null;
  const legs = routeVia(run, { side, room: kidRoom(P), max: 3, enough: 1, score: (ls) => (ls.some((L) => L.c.el === fireEl) ? 0 : 1) });
  let box = null, k = -1;
  if (legs) {
    const ok = legs.map((L, i) => i).filter((i) => legs[i].c.el !== fireEl && legs[i].c.width >= 120);
    k = ok.includes(2) ? 2 : ok.length ? ok[ok.length - 1] : -1;
    if (k >= 0) {
      const d = legDir(legs[k]);
      st.door = doorDecor(run, S, legs[k].c, d > 0 ? 0.7 : 0.3, d > 0);
      box = firstBox(st.door);
    }
  }
  const ds = designs(P.kids), kids = ds.map((design) => ["kid", { pal: rndPal(), design, holds: ctx.part === "day" ? (Math.random() < 0.25 ? 2 : 1) : null }]);
  const members = P.gooseLeads ? [["goose", {}], ...kids] : [...kids, ["goose", {}]];
  try {
    await group(run, S, ctx, P, { side, legs, st, members, stops: (X, M, route) => {
      if (!box) return [midStop(route, () => bareAct(X))];
      const L = route[k], d = legDir(L), first = M[0], x = centre(box) - d * (box.w / 2 + first.a.w / 2 - 6);
      stretchLeg(L, x - d * 120, x + d * 10);
      return [{ leg: k, x: onLeg(L, x), action: () => doorAct(X, box) }];
    } });
  } finally {
    if (st.door) { DECOR.retire(st.door); st.door = null; }
  }
}
async function doorAct(X, box0) {
  const { C, M, S, st } = X, kids = M.filter((m) => m.kind === "kid"), goose = M.find((m) => m.kind === "goose");
  if (!(await sing(X, 2400))) return false;
  doorTo(X.run, st.door, 1);
  const box = firstBox(st.door) || box0;
  for (const m of kids) {
    if (!(await toss(X, S.treat, Math.random() < 0.5 ? 0 : 1, doorHand(box), onActor(m.a, BAG), 800))) return false;
    if (!(await C.wait(180))) return false;
  }
  if (goose) {
    if (!(await toss(X, S.treat, 2, doorHand(box), onActor(goose.a, [BEAK[0] + 6, BEAK[1] + 8]), 800))) return false;
    wearFrame(goose.a.el, S.treat, BEAK[0], BEAK[1], "leaf", 2);
    C.pose(goose.a, GOOSE_FR.up, goose.a.d);
  }
  doorTo(X.run, st.door, 2);
  if (!(await C.wait(600))) return false;
  doorTo(X.run, st.door, 0);
  if (goose) C.pose(goose.a, 0, goose.a.d);
  return C.wait(300);
}
// The goose's stop on leg k (near gx), St Martin behind it, and how many
// children the route before it holds in a line. The stop's leg is
// stretched back on its card to hold the whole line where the card allows
// (dry: on a copy, to weigh a route before choosing it). The line counts
// only the legs before the stop that run the same way at the same height
// (cards side by side, ROW px) and, with a fire or a door at fx, lie wholly
// on the children's side of it: a child on a card above, or past a turn,
// would look left behind, not in the line.
// → { x, n }
const ROW = 4;
function lineStop(S, P, legs, k, gx, fx, dry) {
  const w = { goose: S.goose.w, martin: S.martin.w, kid: S.kid0.w };
  const d = legDir(legs[k]), L = dry ? { ...legs[k] } : legs[k];
  stretchLeg(L, gx - d * Math.max(60, lineLen(P.kids, w) + 8), gx + d * 4);
  const x = onLeg(L, gx), near = (v) => fx == null || (fx - v) * d > 0, row = (g) => Math.abs(g.y - L.y) <= ROW;
  let room = Math.abs(x - L.x0);
  for (let i = k - 1; i >= 0 && legDir(legs[i]) === d && row(legs[i]) && near(legs[i].x0) && near(legs[i].x1); i--) room += Math.abs(legs[i].x1 - legs[i].x0);
  return { x, n: kidsFor(room, P.kids, w) };
}
// The line's stop short of the man by a fire on leg k: the fire laid, or
// where layFire would lay it on that leg's card. → { x, n }
function fireStop(S, P, st, legs, k, dry) {
  const L = legs[k], d = legDir(L), fb = firstBox(st.fire), tb = firstBox(st.traveller), tv = S.traveller;
  const fx = fb ? centre(fb) : atX(L.c, fireAt(S, L.c, d), S.bonfire.w);
  const tx = fb && tb ? centre(tb) : fx - d * (S.bonfire.w / 2 + MAN_GAP + tv.w / 2);
  return lineStop(S, P, legs, k, tx - d * (tv.w / 2 + 4 + S.goose.w / 2 + P.back), fx, dry);
}
// Where the walk's door goes on the last leg j: far along the card the way
// it walks. → 0 to 1
const doorAt = (L) => (legDir(L) > 0 ? 0.75 : 0.25);
// The line's stop short of a door (box, or where doorDecor would lay it) at
// the end of leg j. → { x, n }
function doorStop(S, P, legs, j, box, dry) {
  const L = legs[j], d = legDir(L), dx = box ? centre(box) : atX(L.c, doorAt(L), S.door.w);
  return lineStop(S, P, legs, j, dx - d * (S.door.w / 2 + 8 + S.goose.w / 2 + P.back), dx, dry);
}
// No fire, no door: the line stops along the way, at the end of the leg
// whose stretch holds the most children (the first such). → { leg, x, n }
function wayStop(S, P, legs) {
  let best = null;
  legs.forEach((L, i) => {
    const s = lineStop(S, P, legs, i, L.x1 - legDir(L) * (S.goose.w / 2 + 12), null, true);
    if (!best || s.n > best.n) best = { leg: i, ...s };
  });
  const L = legs[best.leg];
  return { leg: best.leg, ...lineStop(S, P, legs, best.leg, L.x1 - legDir(L) * (S.goose.w / 2 + 12), null, false) };
}
// The walk: St Martin on the white horse heads the lantern line to the
// bonfire (afternoon: the small kindergarten walk with faint lanterns), the
// goose still waddling ahead of him as if it led; the fire is lit, they
// sing, he shares his cloak with the man sitting by the fire, and a bread
// man (or a pretzel) arcs from the basket to each child. In a storm or
// exceptional weather it ends at a front door, the bread men handed out
// from the doorway (no fire, so no man by it and no cloak shared); so it
// does when no route to the fire holds the line (LINE_MIN children).
async function walk(run, S, ctx, P, st, side) {
  let legs = null, k = -1, box = null, door = false, x = 0, n = P.kids, way = null;
  const need = Math.min(LINE_MIN, P.kids);
  // to the fire: a route whose stretch before it holds St Martin, the goose
  // and at least LINE_MIN children
  const fr = P.fire && fireRoute(run, S, P, st, side, need), fb = fr && firstBox(st.fire);
  const fs = fb && fireStop(S, P, st, fr.legs, fr.k, false);
  if (fs && fs.n >= need) {
    ({ legs, k } = fr); box = fb; x = fs.x; n = fs.n;
    st.fire.data.scale = P.fireScale; st.fire.data.glow = P.fireGlow; DECOR.redraw(st.fire);
    setDecor(st.traveller, "f", 0); // a new walk: he sits waiting, his own coat only
  }
  // else to a front door (never on the fire's card), the same rule for the
  // line; else the line walks through and stops along the way, as many
  // children as the stretch there holds
  if (!box) {
    const fe = st.fire && !st.fire.dead ? [...st.fire.data.cards][0] : null, off = (ls) => !ls.some((L) => L.c && L.c.el === fe);
    const fits = (ls) => { const j = ls.length - 1, c = ls[j].c; return !!c && c.width >= 120 && off(ls) && doorStop(S, P, ls, j, null, true).n >= need; };
    legs = routeVia(run, { side, room: kidRoom(P), max: 3, tries: 8, enough: 2, score: (ls) => (fits(ls) ? 2 : off(ls) ? 1 : 0) });
    if (legs && fits(legs)) {
      const j = legs.length - 1;
      st.door = doorDecor(run, S, legs[j].c, doorAt(legs[j]), legDir(legs[j]) > 0);
      box = firstBox(st.door);
      const s = box && doorStop(S, P, legs, j, box, false);
      if (s && s.n >= need) { k = j; x = s.x; n = s.n; door = true; }
      else { DECOR.retire(st.door); st.door = null; box = null; }
    }
    if (!box && legs) { way = wayStop(S, P, legs); n = way.n; }
  }
  const ds = designs(n), kids = ds.map((design) => ["kid", { pal: rndPal(), design }]);
  const members = [["goose", {}], ["martin", {}], ...kids];
  try {
    // the line waits at the fire through the whole act: the lighting, the
    // song, the cloak shared and the bread men
    await group(run, S, ctx, P, { side, legs, st, members, pace: 55, wait: 24000, stops: (X, M, route) => {
      // for the tests, on St Martin: the line's size (as many children as
      // the route before the stop holds) and where it ends
      const rider = M.find((m) => m.kind === "martin");
      if (rider && rider.a.el) Object.assign(rider.a.el.dataset, { mtKids: String(n), mtEnd: !box || k < 0 ? "way" : door ? "door" : "fire" });
      if (way) return [{ leg: way.leg, x: way.x, action: () => bareAct(X) }];
      if (!box || k < 0) return [midStop(route, () => bareAct(X))]; // along the bottom edge, no cards
      if (door) return [{ leg: k, x, ends: true, action: () => doorBuns(X, box) }];
      // after the bread men everyone turns round and leaves the way they came, away from the fire
      return [{ leg: k, x, action: () => fireAct(X, box), end: (m) => turnBack(X.C, route, k, x, m) }];
    } });
  } finally {
    if (st.door) { DECOR.retire(st.door); st.door = null; }
  }
}
// A member of the line at the fire turns round, walks back a little and leaves.
async function turnBack(C, route, k, x, m) {
  const sp = trailSpot(route, k, x, m.back), L = route[sp.leg], d = legDir(L);
  if (!(await C.walk(m.a, L, onLeg(L, m.a.x - d * 90)))) return false;
  return C.exit(m.a, -d);
}
async function fireAct(X) {
  const { C, M, run, st } = X, rider = M.find((m) => m.kind === "martin"), goose = M.find((m) => m.kind === "goose"), d = rider.a.d;
  C.pose(rider.a, MARTIN_FR.stand, d);
  if (!(await C.wait(500))) return false;
  C.pose(rider.a, MARTIN_FR.nod, d);
  lightFire(run, st);
  if (!(await C.wait(1600))) return false;
  C.pose(rider.a, MARTIN_FR.stand, d);
  if (!(await sing(X, 3000))) return false;
  if (!(await shareCloak(X, rider))) return false;
  const bb = firstBox(st.basket), from = bb ? { x: bb.x + bb.w / 2, y: bb.y + 6 } : null;
  const gifts = giveBuns(X, from);
  if (goose) {
    C.pose(goose.a, GOOSE_FR.honk, goose.a.d);
    honk(X, goose);
    if (await C.wait(700)) { C.pose(goose.a, GOOSE_FR.up, goose.a.d); if (await C.wait(700)) C.pose(goose.a, goose.st, goose.a.d); }
  }
  const ok = await gifts;
  C.pose(rider.a, MARTIN_FR.nod, d);
  return ok && C.wait(400);
}
// St Martin shares his cloak, slowly, as the children act it out: he rides
// up beside the man by the fire (the goose stays at the horse's feet) and
// the man looks up; the sword is drawn and laid low along the cloak, which
// is cut across in two steps; the sword put away, he leans down and lays
// the cut half round the man's shoulders from his hand, a short straight
// move, never thrown. Without the man (no fire box), or when the cards leave
// St Martin on another card than the man's (he would have to cross a gap),
// nothing is cut, as at the storm's door.
const CLOAK_FROM = [33, 32]; // the bottom centre of the half in his hand (frame 11)
const CLOAK_SHORT = 6; // px: his hand stops this short of the man's middle
const CLOAK_REACH = 12; // px: the farthest his hand may be from there and still lay the half
// Where St Martin stands to lay the half round the man: an x on the man's
// leg L, or null when he is not on it or cannot come close enough there.
function cloakSpot(L, a, to) {
  if (!L || Math.abs(a.y - L.y) > 3 || onLeg(L, a.x) !== a.x) return null;
  const d = a.d, hand = (x) => x + d * (CLOAK_FROM[0] - a.w / 2);
  let x = to.x - d * CLOAK_SHORT - d * (CLOAK_FROM[0] - a.w / 2);
  if ((x - a.x) * d < 0) x = a.x; // already there: he never backs off
  x = onLeg(L, x);
  return Math.abs(hand(x) - (to.x - d * CLOAK_SHORT)) <= CLOAK_REACH ? x : null;
}
async function shareCloak(X, m) {
  const { C, S, st, M } = X, tv = st.traveller, tb = firstBox(tv), d = m.a.d;
  if (!tb || m.half) return true;
  const to = { x: tb.x + tb.w / 2, y: tb.y + 22 };
  const L = (X.legs || []).find((l) => l.c && l.c.el === tb.card.el && Math.abs(l.y - m.a.y) <= 3);
  const at = cloakSpot(L, m.a, to);
  if (at == null) return true; // on another card than the man's: the beat is left out
  const goose = M.find((q) => q.kind === "goose");
  if (goose) goose.a.el.style.zIndex = "1"; // at the horse's feet as it comes up
  if (Math.abs(at - m.a.x) > 1) {
    if (!(await C.walk(m.a, L, at))) return false;
    C.pose(m.a, MARTIN_FR.stand, d);
  }
  setDecor(tv, "f", 1);
  if (!(await C.hold([[m.a, MARTIN_FR.draw, d]], 900))) return false;
  if (!(await C.hold([[m.a, MARTIN_FR.cut, d]], 900))) return false;
  if (!(await C.hold([[m.a, MARTIN_FR.through, d]], 900))) return false;
  if (!(await C.hold([[m.a, MARTIN_FR.give, d]], 800))) return false;
  halveCloak(X, m);
  C.pose(m.a, MARTIN_FR.give, d); // he leans down, the half in his hand
  const box = firstBox(tv) || tb;
  if (!(await lower(X, S.cloakHalf, 0, onActor(m.a, CLOAK_FROM), { x: box.x + box.w / 2, y: box.y + 22 }, 700))) return false;
  setDecor(tv, "f", 2);
  C.pose(m.a, MARTIN_FR.stand, d);
  return C.wait(900);
}
// The storm's ending: at the door the bread men come from the doorway.
async function doorBuns(X, box0) {
  const { C, M, st } = X, horse = M.find((m) => m.kind === "martin");
  C.pose(horse.a, 6, horse.a.d);
  if (!(await sing(X, 1800))) return false;
  doorTo(X.run, st.door, 2);
  const box = firstBox(st.door) || box0;
  if (!(await giveBuns(X, doorHand(box)))) return false;
  doorTo(X.run, st.door, 0);
  C.pose(horse.a, 7, horse.a.d);
  return C.wait(600);
}
// A tray of bread men on a card (frame f), steaming when it is cold.
function trayDecor(run, S, P, st, card, at) {
  if (st.tray && !st.tray.dead) { if ([...st.tray.data.cards][0] === card.el) { setDecor(st.tray, "f", 0); return st.tray; } DECOR.retire(st.tray); }
  const sp = S.tray, h = sp.h + 10;
  st.tray = onCard(run, card, { id: "tray", at, w: sp.w, h, data: { f: 0 }, draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, h - sp.h); } });
  if (P.steam) {
    const d = st.tray, tick = () => {
      if (d.dead || d.leaving || run.dead) return;
      const b = firstBox(d);
      if (b && DECOR.state === "shown") rise(run, b.el, S.steam, b.w * (0.3 + Math.random() * 0.4), h - sp.h + 8, { up: 10, ms: 1600, dx: 3 });
      run.later(1300, tick);
    };
    run.later(300, tick);
  }
  return st.tray;
}
// Dawn: the tray steams on one card; the horse is led to another and
// brushed, nods, is patted; the goose behind it honks at it.
async function groom(run, S, ctx, P, st, side) {
  const legs = routeVia(run, { side, max: 3 });
  let k = -1;
  if (legs) {
    k = legs.length > 2 ? 1 : legs.length - 1;
    const other = legs.find((L, i) => i !== k && L.c.width >= 100);
    const c = other ? other.c : DECOR.forDecor(run.owner).find((q) => q.el !== legs[k].c.el && q.width >= 100 && q.top > 0);
    if (c) trayDecor(run, S, P, st, c, 0.5);
  }
  return group(run, S, ctx, P, { side, legs, st, pace: 50, members: [["horse", {}], ["goose", { extra: 600 }]], stops: (X, M, route) => {
    if (!legs) return [midStop(route, () => bareAct(X))];
    const L = route[k];
    return [{ leg: k, x: (L.x0 + L.x1) / 2 + legDir(L) * 20, action: () => groomAct(X) }];
  } });
}
async function groomAct(X) {
  const { C, M } = X, h = M[0].a, g = M[1] && M[1].a;
  if (!(await C.hold([[h, [9, 8, 9, 8]]], 1800, 450))) return false;
  if (!(await C.hold([[h, 7]], 700))) return false;
  if (g) { C.pose(g, GOOSE_FR.honk, g.d); honk(X, M[1], 2); }
  if (!(await C.hold([[h, [6, 7, 6]]], 1100, 360))) return false;
  if (g) C.pose(g, 0, g.d);
  return C.hold([[h, 8]], 900);
}
// The morning: a bread man hops off the tray and runs along the cards; the
// goose drops in after him, honks and waddles after (it never catches him).
// He jumps off the screen; the goose stops at the edge with its wings up,
// honks twice, and goes off the other way. Now and then he has sneaked back
// to the tray by then.
async function chase(run, S, ctx, P, st, side) {
  const legs = routeVia(run, { side, max: 4 });
  if (legs && legs[0].c.width >= 100) trayDecor(run, S, P, st, legs[0].c, legDir(legs[0]) > 0 ? 0.3 : 0.7);
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, air = new Set();
  if (!legs) return group(run, S, ctx, P, { side, legs: null, st, members: [["weckmann", { speed: 95 }], ["goose", { speed: 85, extra: 900 }]], stops: (X, M, route) => [midStop(route, () => bareAct(X))] });
  return castPass(run, { side, legs, cycle: 480 / k, halt: () => air.forEach((e) => e.remove()) }, async (C) => {
    const X = { run, S, ctx, P, C, air, legs, fixed: false, look, st };
    const wm = member(X, "weckmann", { speed: 95 }), g = member(X, "goose", { speed: 85 });
    const tb = firstBox(st.tray), L0 = legs[0], d0 = legDir(L0);
    // he appears on the tray and hops off it
    const x0 = tb && tb.card.el === L0.c.el ? onLeg(L0, centre(tb)) : L0.x0;
    C.place(wm.a, x0, L0.y - 8, d0);
    C.pose(wm.a, WM_FR.sit, d0);
    wm.a.el.style.opacity = "0";
    if (!(await C.move(wm.a.el, [{ ...C.at(wm.a, x0, L0.y - 8), opacity: 0 }, { ...C.at(wm.a, x0, L0.y - 8), opacity: 1 }], 500))) return;
    if (tb) setDecor(st.tray, "f", 1);
    if (!(await C.jump(wm.a, onLeg(L0, x0 + d0 * 16), L0.y, 14, 4, 420))) return;
    C.land(wm.a, L0);
    const runner = (async () => {
      for (let i = 0; i < legs.length; i++) {
        const L = legs[i];
        if (i) { if (!(await C.jump(wm.a, L.x0, L.y, 30 + Math.abs(L.x0 - wm.a.x) * 0.15))) return false; C.land(wm.a, L); }
        if (!(await C.walk(wm.a, L, L.x1))) return false;
      }
      return C.exit(wm.a, legDir(legs[legs.length - 1]));
    })();
    const chaser = (async () => {
      if (!(await C.wait(900))) return false;
      if (!(await C.drop(g.a, L0, L0.x0, d0))) return false;
      C.pose(g.a, GOOSE_FR.honk, d0);
      honk(X, g);
      if (!(await C.wait(500))) return false;
      for (let i = 0; i < legs.length; i++) {
        const L = legs[i], last = i === legs.length - 1, d = legDir(L);
        if (i) { if (!(await C.jump(g.a, L.x0, L.y, 30 + Math.abs(L.x0 - g.a.x) * 0.15))) return false; C.land(g.a, L); }
        if (!(await C.walk(g.a, L, last ? L.x1 - d * 4 : L.x1))) return false;
        if (last) {
          for (let j = 0; j < 2; j++) { C.pose(g.a, j ? GOOSE_FR.honk : GOOSE_FR.up, d); honk(X, g, 2); if (!(await C.wait(650))) return false; }
          if (P.sneak && st.tray && !st.tray.dead) setDecor(st.tray, "f", 0); // he is back on the tray
          if (!(await C.walk(g.a, L, L.x0))) return false; // it turns and goes off the other way
          return C.exit(g.a, -d);
        }
      }
      return true;
    })();
    await Promise.all([runner, chaser]);
  });
}
// The small hours of the day: the oven opens, its glow comes up, a bread man
// hops out, looks round, waves, and tiptoes off past the goose asleep beside
// the oven; the oven shuts.
async function oven(run, S, ctx, P, st, side) {
  const so = S.oven, gs = S.goose, w = so.w + gs.w + 6, h = so.h;
  if (!st.oven || st.oven.dead) {
    const c = pickCard(DECOR.forPass(run.owner).filter((q) => q.width >= w + 80), w + 80, { room: 50 });
    if (c) {
      st.ovenSide = side;
      st.oven = onCard(run, c, { id: "oven", at: side > 0 ? 0.3 : 0.7, w, h, data: { open: false, goose: "sleep", flip: side < 0 }, draw: (box) => {
        const dt = box.data, ox = dt.flip ? w - so.w : 0, gx = dt.flip ? 0 : so.w + 6;
        box.el.innerHTML = `<div class="mt-gw" style="position:absolute;inset:0;opacity:${dt.open ? 1 : 0}">${glowHtml(70, ox + so.w / 2, 22)}</div>`
          + frameHtml(so, dt.open ? 1 : 0, ox, 0) + frameHtml(gs, GOOSE_FR.sleep, gx, h - gs.h, { flip: dt.flip });
      } });
      snore(run, S, st.oven, (b) => (b.data.flip ? gs.w * 0.4 : so.w + 6 + gs.w * 0.6));
    }
  }
  const d = st.oven;
  side = st.ovenSide || side;
  const card = d && !d.dead ? cardOf(run, [...d.data.cards][0]) : null;
  let legs = null;
  if (card) {
    legs = routeVia(run, { side, max: 3, start: card.el });
    if (!legs || legs[0].c.el !== card.el) legs = [cardLeg(card, side, PAD)];
  }
  const ob = firstBox(d), look = LOOKS.of(ctx), air = new Set();
  if (!legs || !ob) return group(run, S, ctx, P, { side, legs: legs && routeVia(run, { side, max: 3 }), st, members: [["weckmann", { speed: 60 }]], stops: (X, M, route) => [midStop(route, () => bareAct(X))] });
  try {
    await castPass(run, { side, legs, halt: () => air.forEach((e) => e.remove()) }, async (C) => {
      const X = { run, S, ctx, P, C, air, legs, fixed: false, look, st };
      d.data.open = true;
      DECOR.redraw(d);
      const gw = firstBox(d) && firstBox(d).el.querySelector(".mt-gw");
      if (gw) run.fx(gw, [{ opacity: 0 }, { opacity: 1 }], { duration: 2000, easing: "ease-in-out", fill: "forwards" });
      if (!(await C.wait(1400))) return;
      const wm = member(X, "weckmann", { speed: 40 }), L0 = legs[0], dd = legDir(L0);
      const mx = onLeg(L0, ob.x + (d.data.flip ? w - so.w / 2 : so.w / 2));
      C.place(wm.a, mx, L0.y - 6, dd);
      C.pose(wm.a, 4, dd);
      wm.a.el.style.opacity = "0";
      if (!(await C.move(wm.a.el, [{ ...C.at(wm.a, mx, L0.y - 6), opacity: 0 }, { ...C.at(wm.a, mx, L0.y - 14), opacity: 1, offset: 0.5 }, { ...C.at(wm.a, mx + dd * 10, L0.y), opacity: 1 }], 600, "ease-out"))) return;
      wm.a.x = mx + dd * 10; wm.a.y = L0.y;
      C.land(wm.a, L0);
      if (!(await C.hold([[wm.a, WM_FR.stand, -dd]], 500)) || !(await C.hold([[wm.a, WM_FR.stand, dd]], 400))) return;
      if (!(await C.hold([[wm.a, [WM_FR.wave, WM_FR.stand, WM_FR.wave]]], 1000, 330))) return;
      for (let i = 0; i < legs.length; i++) {
        const L = legs[i];
        if (i) { if (!(await C.jump(wm.a, L.x0, L.y, 30 + Math.abs(L.x0 - wm.a.x) * 0.15))) return; C.land(wm.a, L); wm.a.speed = 70; }
        if (!(await C.walk(wm.a, L, L.x1))) return;
        if (!i) shutOven(run, d);
      }
      await C.exit(wm.a, legDir(legs[legs.length - 1]));
    });
  } finally {
    shutOven(run, d);
  }
}
// The oven's glow dies away over 2 s; then its mouth shuts.
function shutOven(run, d) {
  if (!d || d.dead || !d.data.open || d.data.shutting) return;
  d.data.shutting = true;
  const b = firstBox(d), gw = b && b.el.querySelector(".mt-gw");
  const shut = () => { d.data.shutting = false; if (!d.dead) setDecor(d, "open", false); };
  if (!gw) return shut();
  run.fx(gw, [{ opacity: getComputedStyle(gw).opacity }, { opacity: 0 }], { duration: 2000, easing: "ease-in-out", fill: "forwards" }).finished.then(shut, shut);
}

// ---- one sequence
const SCENES = { making, quiet, doors, walk, groom, chase, oven };
// The decorations kept on run.mt that each scene may find there; the others
// leave when the phase or the weather brings another scene.
const KEEPS = { making: ["making"], quiet: ["making"], doors: ["fire", "basket", "traveller"], walk: ["fire", "basket", "traveller"], groom: ["tray"], chase: ["tray"], oven: ["oven"] };
function tidy(st, P) {
  for (const k of ["making", "fire", "basket", "traveller", "tray", "oven"]) {
    const keep = KEEPS[P.scene].includes(k) && (!["fire", "basket", "traveller"].includes(k) || P.burns);
    if (!keep && st[k]) { if (!st[k].dead) DECOR.retire(st[k]); st[k] = null; }
  }
}
async function play(run, ctx) {
  const S = sprites(), st = run.mt || (run.mt = { seq: 0 });
  const seq = st.seq++, P = plan(ctx, seq, innerWidth), side = Math.random() < 0.5 ? 1 : -1;
  tidy(st, P);
  if (!(await run.settle(1500))) return;
  await SCENES[P.scene](run, S, ctx, P, st, side);
  await run.sleep(1200);
}

defineSeason({
  id: "martinstag-de",
  name: "Martinstag",
  since: "0.2.6",
  aka: ["Sankt Martin", "Sint-Maarten"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["germany", "netherlands"], // one show for 11 November in both calendars
  date: DATE.fixed(11, 11),
  region: "nationwide",
  // The eve (10 November: lanterns made, singing at doors) is a custom of its
  // own; nothing is kept on the days after.
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    actor: { name: "St Martin on the white horse", select: '[data-sf-actor="martin"]' },
    decor: { name: "the bonfire", id: "bonfire", min: 1 },
  },
  internals: {
    MT_PAL, KID_PALS, HORSE, BACK, KID, GOOSE, WECKMANN, LANTERN, LANTERN_HANG, BUN, TRAY, OVEN, BONFIRE, LIT, BASKET, DOOR, MAKING, ART, sprites,
    MARTIN, MARTIN_HALF, MARTIN_FR, MT, CUT_ROW, TRAVELLER, CLOAK_HALF,
    KID_FR, GOOSE_FR, WM_FR, smallHours, sceneOf, glowOf, plan, kidRoom, KID_H, LAN_AT, LAN_C, kidsFor, lineLen, LINE_MIN, lineStop, doorStop, wayStop, KEEPS, CLOAK_FROM, CLOAK_SHORT, CLOAK_REACH, cloakSpot,
  },
});
} // end of the show's own code
}
