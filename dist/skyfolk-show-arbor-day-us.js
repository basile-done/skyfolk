// Skyfolk 0.3.2, show file "arbor-day-us": built from src/seasons/arbor-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "arbor-day-us";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, cardLeg, castPass, cell, defineSeason, evening, fadeIn, fadeOut, firstBox, flyby, frameEl, frameHtml, grid, lampsLit, lazyArt, line, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, safe, setFrame, snowTop, steadyGlowHtml, wearFrame, windOf } = K;
{ // the show's own code
// arbor-day-us: Arbor Day, the last Friday in April (the day only: in the morning a teacher and schoolchildren bring a sapling, dig with a spade in turns and set it in; in the afternoon a reader, a tree for public ground and a seedling handed to a child; at dusk the seedling goes in by a doorstep; at night and dawn the new tree alone with a bird)
//
// The young tree is the character: a sapling as tall as a child with a small
// face in its leaves, a little unsure while it is planted and steadier by
// evening. The planting stands as one decoration on a card (the hole, the
// heap, the sapling, the spade), the people come onto the same card and go.
//
// The tree goes in whatever the weather: in rain the planters wear hooded
// raincoats and nobody waters; in wind the sapling is held and tied to a
// stake; in a frost or snow the earth is hard (more strokes of the spade) and a flat blanket of
// dead leaves goes round the stem; in the heat the watering can comes twice.

// ---- the colours
const AB_PAL = {
  ...PAL, E: "#2f7d32", G: "#6cc24a", T: "#8a5a2b", c: "#d9c28f", M: "#7a4a24", m: "#a06a38", D: "#2e1c10",
  i: "#b9c4cc", I: "#7d8a93", Q: "#e0701f", P: "#d88a3a", Y: "#ffd98a", F: "#fff2c4",
  B: "#6fb0e8", L: "#8a6a40", K: "#7a7e4a", Z: "#a89468", U: "#2f4f66", V: "#e4d6b4", W: "#9c9488", O: "#3f6f8a", N: "#2c1c12",
};

// ---- the people: one figure facing right on a 24 × 24 grid, its feet on the
// bottom row. ht: its height in rows (22 grown-up, 18 and 17 children, 15 the
// smallest, shorter than the spade's 18). o: pose, legs [a, b].
const HEAD_ROWS = 6;
const WALK4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// the spade: a T-grip, a shaft and a grey blade, its foot on row y1
function spadeArt(g, x, y0, y1) {
  const [P, H, V] = pen(g);
  H(x - 1, x + 1, y0, "T"); V(x, y0 + 1, y1 - 4, "T");
  H(x - 1, x + 1, y1 - 3, "I"); H(x - 1, x + 1, y1 - 2, "i"); H(x - 1, x + 1, y1 - 1, "i"); P(x, y1, "I");
}
const POSES = ["walk0", "walk1", "walk2", "walk3", "jump", "stand", "dig1", "dig2", "dig3", "pat", "hold", "haul0", "haul1", "lower", "pour", "read", "read2", "pot", "carry0", "carry1", "cheer"];
const F = Object.fromEntries(POSES.map((p, i) => [p, i]));
const BENT = { dig2: 1, pat: 3, lower: 2 }; // how many rows the head comes down
function geometry(ht, pose) {
  const top = 24 - ht + (BENT[pose] || 0), legH = ht >= 20 ? 7 : ht >= 17 ? 5 : 4;
  return { top, hipY: 24 - legH, sy: top + HEAD_ROWS + 1 }; // hipY: the first row of the legs
}
function figure(ht, pose, hooded) {
  const g = grid(24, 24), [P, H] = pen(g), { top, hipY, sy } = geometry(ht, pose), hx = BENT[pose] ? 1 : 0;
  // head: hair, face, the eye
  H(10 + hx, 13 + hx, top, "H"); H(9 + hx, 14 + hx, top + 1, "H");
  for (let y = top + 2; y <= top + 4; y++) { H(10 + hx, 14 + hx, y, "s"); P(9 + hx, y, "H"); }
  P(13 + hx, top + 3, "k"); H(10 + hx, 13 + hx, top + 5, "s");
  if (pose === "read" || pose === "read2") P(14 + hx, top + 4, "d");
  H(11 + hx, 12 + hx, top + HEAD_ROWS, "s");
  // the raincoat's hood: its colour, a darker rim round the face, a point at
  // the back, tucked into the collar
  if (hooded) {
    H(10 + hx, 12 + hx, top - 1, "J"); H(8 + hx, 13 + hx, top, "J"); H(7 + hx, 13 + hx, top + 1, "J"); P(14 + hx, top + 1, "h");
    for (let y = top + 2; y <= top + 4; y++) { H(8 + hx, 9 + hx, y, "J"); P(10 + hx, y, "h"); }
    H(9 + hx, 10 + hx, top + 5, "J"); P(11 + hx, top + 5, "h"); H(9 + hx, 12 + hx, top + HEAD_ROWS, "J"); P(13 + hx, top + HEAD_ROWS, "h");
  }
  // torso; a grown-up's raincoat is short, a jacket over the trousers
  for (let y = top + HEAD_ROWS + 1; y < hipY; y++) H(9 + hx, 14 + hx, y, hooded && ht >= 20 && y > hipY - 3 ? "p" : "J");
  // legs
  const walk = pose.startsWith("walk") ? +pose[4] : /^(carry|haul)/.test(pose) ? 2 * +pose.slice(-1) : null;
  const [a, b] = walk != null ? WALK4[walk] : [0, 0];
  if (pose === "jump") { H(9, 14, hipY, "p"); H(8, 10, hipY + 1, "p"); H(13, 15, hipY + 1, "p"); H(8, 10, hipY + 2, "N"); H(13, 15, hipY + 2, "N"); }
  else {
    for (let y = hipY; y < 23; y++) {
      const t = (y - hipY) / Math.max(1, 22 - hipY), A = Math.round(a * t), Bx = Math.round(b * t);
      H(9 + A, 10 + A, y, "p"); H(13 + Bx, 14 + Bx, y, "p");
    }
    H(9 + a, 11 + a, 23, "N"); H(13 + b, 15 + b, 23, "N");
  }
  // arms: from the shoulder (13 + hx, sy)
  const sx = 13 + hx;
  const arm = (path, sleeve = 1) => path.forEach(([x, y], i) => P(sx + x, sy + y, i < sleeve ? "J" : "s"));
  if (pose.startsWith("walk") || pose === "stand") arm([[0, 0], [0, 1], [0, 2], [0, 3]]);
  else if (pose === "jump") arm([[0, 0], [1, -1], [2, -2], [2, -3]]);
  // hands up, well over the hair
  else if (pose === "cheer") for (const [x0, d] of [[0, 1], [-3, -1]]) arm([[0, 0], [1, -1], [2, -2], [3, -3], [3, -4], [4, -5], [4, -6], [4, -7], [4, -8], [5, -8]].map(([x, y]) => [x0 + d * x, y]), 5);
  else if (pose === "dig1") { spadeArt(g, 18, 5, 22); arm([[0, 0], [1, 0], [2, 1], [3, 1], [4, 0]]); }
  else if (pose === "dig2") { spadeArt(g, 18, 8, 23); arm([[0, 0], [1, 1], [2, 1], [3, 1]]); P(17, Math.min(20, sy + 7), "N"); }
  else if (pose === "dig3") {
    // the spade tipped up with a clod of earth on its blade
    line(g, sx + 2, sy + 4, 20, sy, "T"); H(18, 21, sy - 1, "i"); H(19, 22, sy, "I"); H(19, 21, sy - 2, "M"); H(19, 20, sy - 3, "m");
    arm([[0, 0], [1, 2], [2, 3]]);
  } else if (pose === "pat") arm([[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5]]);
  // both hands on the young tree's stem: held, carried, let down
  else if (pose === "hold" || pose.startsWith("haul")) arm([[0, 0], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1]], 3);
  else if (pose === "lower") arm([[0, 0], [1, 1], [2, 2], [3, 3], [4, 3], [5, 3]], 3);
  else if (pose === "pour") {
    // a watering can held out, its spout down and forward
    arm([[0, 0], [1, 1], [2, 1], [3, 0]]);
    H(17, 20, sy + 1, "O"); H(16, 20, sy + 2, "O"); H(16, 20, sy + 3, "O"); H(17, 20, sy + 4, "O");
    P(17, sy, "O"); P(18, sy - 1, "O"); P(19, sy, "O"); P(21, sy + 3, "O"); P(22, sy + 4, "O"); P(23, sy + 5, "I");
  } else if (pose === "read" || pose === "read2") {
    // a plain sheet of paper, no writing on it
    const y0 = sy - (pose === "read2" ? 2 : 1);
    for (let y = y0; y < y0 + 6; y++) H(17, 21, y, "n");
    P(21, y0, "g"); P(17, y0 + 5, "g");
    arm([[0, 0], [1, 1], [2, 2], [3, 2]]);
  } else if (pose === "pot" || pose === "carry0" || pose === "carry1") {
    // a seedling in a small pot
    arm([[0, 0], [1, 1], [2, 2], [3, 2]]);
    const y = sy + 1;
    H(17, 21, y, "Q"); H(18, 20, y + 1, "P"); H(18, 20, y + 2, "P");
    P(19, y - 1, "E"); P(19, y - 2, "E"); P(19, y - 3, "E"); P(18, y - 3, "G"); P(17, y - 4, "G"); P(20, y - 3, "G"); P(21, y - 4, "G"); P(19, y - 4, "G"); P(19, y - 5, "G");
  }
  return out(g);
}
const sheet = (ht, hooded) => POSES.map((p) => figure(ht, p, hooded));
const HT = { adult: 22, tall: 18, mid: 17, small: 15 };
const sheets = (hooded) => Object.fromEntries(Object.entries(HT).map(([k, ht]) => [k, sheet(ht, hooded)]));
const SHEETS = sheets(false), HOODED = sheets(true);
// name → [height, hair, skin, jacket, trousers, raincoat, its hood's rim]: ordinary clothes, nothing of an office
const PEOPLE = {
  teacher: ["adult", "#6b3b1c", "#c68a5e", "#c0562f", "#3a4a66", "#4f9a78", "#33694f"],
  kid0: ["small", "#1a120c", "#8a5a3a", "#d63a33", "#2d5ea8", "#e8bc3a", "#a87f1c"],
  kid1: ["mid", "#d9a441", "#f2c9a0", "#2f7f8a", "#4a4a58", "#6aaee0", "#3f7199"],
  kid2: ["tall", "#22170f", "#c68a5e", "#7a4aa0", "#5b6b3a", "#d8606a", "#93363f"],
  reader: ["adult", "#9a9a9a", "#f0c39a", "#4a6b4a", "#3a3a48", "#ecc548", "#a87f1c"],
  neighbour: ["adult", "#22170f", "#8a5a3a", "#2d5ea8", "#6a5a44", "#4c7fb0", "#2f5479"],
  grownup: ["adult", "#7a3a20", "#f2c9a0", "#8e2320", "#3a4a66", "#8a6aa8", "#5c4376"],
};
const palOf = ([, H, s, J, p]) => ({ ...AB_PAL, H, s, J, p });
const rainOf = ([, H, s, , p, J, h]) => ({ ...AB_PAL, H, s, J, p, h });

// ---- the young tree: a crown of leaves with a face and one bare twig on
// top, a thin trunk, a ball of earth round its roots. Frames: 0 calm, 1
// unsure (the lower leaves droop), 2 glad (leaves up), 3 asleep. 16 × 24 art
// px: as tall as a child.
const TWIG = 2; // the twig's rows above the crown
function sapling(face) {
  const g = grid(16, 24), up = pen(g), t = TWIG;
  const P = (x, y, ch) => up[0](x, y + t, ch), H = (x0, x1, y, ch) => up[1](x0, x1, y + t, ch), V = (x, y0, y1, ch) => up[2](x, y0 + t, y1 + t, ch);
  const leaf = (x, y, w) => { H(x + 1, x + w - 2, y, "G"); H(x, x + w - 1, y + 1, "G"); H(x + 1, x + w - 1, y + 2, "E"); };
  V(8, -2, -1, "T"); P(9, -2, "T");
  H(6, 9, 0, "G"); H(5, 10, 1, "G"); H(4, 11, 2, "G"); H(3, 12, 3, "G"); H(3, 12, 4, "G"); H(3, 12, 5, "G"); H(3, 12, 6, "G"); H(4, 11, 7, "G"); H(5, 10, 8, "E"); H(4, 4, 7, "E"); H(11, 11, 7, "E");
  P(2, 3, "G"); P(13, 4, "G"); P(2, 5, "E"); P(13, 6, "E"); H(8, 10, 2, "E");
  V(7, 8, 18, "T"); V(8, 8, 18, "a");
  // the leaves on the trunk: droopy when unsure, lifted when glad
  const d = face === 1 ? 2 : face === 2 ? -1 : 0;
  leaf(2, 10 + d, 4); P(6, 11 + d, "T"); leaf(10, 12 + d, 4); P(9, 13 + d, "T");
  // the face
  if (face === 3 || face === 2) { H(5, 6, 4, "D"); H(9, 10, 4, "D"); }
  else { P(5, 4, "D"); P(6, 4, "D"); P(9, 4, "D"); P(10, 4, "D"); P(5, 3, "n"); P(9, 3, "n"); }
  if (face === 1) { P(7, 6, "D"); P(8, 6, "D"); }
  else if (face === 2) { P(6, 5, "D"); H(7, 8, 6, "D"); P(9, 5, "D"); }
  else { H(7, 8, 6, "D"); }
  P(4, 5, "s"); P(11, 5, "s");
  // the ball of earth round the roots
  H(5, 10, 19, "c"); H(4, 11, 20, "M"); H(5, 10, 21, "M"); P(7, 19, "T"); P(8, 19, "T"); P(5, 20, "c"); P(10, 20, "c");
  return out(g);
}
const SAPLING = [0, 1, 2, 3].map(sapling);
const CALM = 0, UNSURE = 1, GLAD = 2, ASLEEP = 3;
// the blanket of dead leaves, flat on the mound (dull browns and olive, the
// earth showing between them), the stake and its tie, drops on the leaves
const BLANKET = [["......LK..ZLK.......", "...KZLLKZ.KLZZLK.....", ".ZLK.LZKLLZK.LKLZKL.."]].map((f) => f.map((r) => r.padEnd(21, ".")));
const STAKE = [["..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..a", "..a", "..a"]];
const TIE = [["cccccccc", "c......c"]];
const DROPS = [[
  "................", "................", "..B.........B...", "................", "................", "................",
  "...B........B...", "................", "................", "................", "..B.........B...", "................",
]];
// the hole in the ground and the heap of dug earth (3 sizes each: they grow
// as the spade works), the mound of fresh earth round a planted tree
const HOLE = [
  ["....MMMMMMM....", ".....DDDDD.....", "...............", "..............."],
  ["..MMMMMMMMMMM..", "...MDDDDDDDM...", ".....DDDDD.....", "..............."],
  ["..MMMMMMMMMMM..", "MMDDDDDDDDDDDMM", "..DDDDDDDDDDD..", "....DDDDDDD...."],
];
const HEAP_ROWS = ["......mM......", ".....mMMm.....", "...mMMmMMm....", "..mMMMMMMmMm..", ".MMmMMMMMMMMM.", "MMMMMmMMMMMMMM"];
const HEAP = [2, 4, 6].map((n) => HEAP_ROWS.map((r, i) => (i < 6 - n ? ".".repeat(14) : r)));
const MOUND = [["........mMMMm........", "....mMMMMMMMMMMMm....", ".mMMMmMMMMMMMmMMMMm..", "MMMMMMMMMmMMMMMMMMMMM"]];
const MOUND_SNOW = [["........nnnnn........", "....nnMMMMMMMMMnn....", ".nnMMmMMMMMMMmMMMnn..", "nnMMMMMMMmMMMMMMMMMnn"]];
// the spade stuck in the earth (the tip of its blade hidden), a watering can
// set down, a small pot with its seedling and empty
const SPADE = [(() => { const g = grid(5, 20); spadeArt(g, 2, 0, 21); return out(g); })()];
const POT = [["GG...GG", ".GG.GG.", "...E...", "..GE...", "...EGG.", ".QQQQQ.", "..PPP..", "..PPP.."]];
POT.push(POT[0].map((r, i) => (i < 5 ? "......." : r)));
const CAN = [[".....OOOO....", "....O....O...", "..OOOOOOO...I", "O.OOOOOOO..OI", "O.OOOOOOO.O..", "O.OOOOOOOO...", "..OOOOOOO...."]];
// a small plain front door with its wall lamp and a step, snow on its eave in the second
function doorArt(snow) {
  const g = grid(18, 27), [P, H, V] = pen(g);
  if (snow) H(0, 17, 0, "n");
  H(0, 17, 1, "d"); H(0, 17, 2, "a");
  for (let y = 3; y <= 24; y++) H(1, 16, y, "V");
  V(1, 3, 24, "W"); V(16, 3, 24, "W");
  for (let y = 6; y <= 24; y++) H(4, 11, y, "O");
  H(4, 11, 5, "a"); V(3, 5, 24, "a"); V(12, 5, 24, "a");
  H(5, 10, 8, "U"); H(5, 10, 15, "U"); V(5, 8, 15, "U"); V(10, 8, 15, "U"); H(6, 9, 11, "g"); P(10, 18, "y");
  H(13, 15, 8, "k"); for (let y = 9; y <= 11; y++) { H(13, 15, y, "Y"); P(14, y, "F"); } H(13, 15, 12, "k");
  H(0, 17, 25, "W"); H(0, 17, 26, "I");
  return out(g);
}
const DOOR = [doorArt(false), doorArt(true)];
// the seedling planted by the door: a thin shoot with a few leaves
const SEEDLING = [["...GG...", "..GGEG..", "...E....", "GG.E.GG.", ".GGEGG..", "...E....", "...E....", "...E....", "...T....", "...T...."]];
// a small bird: perched, perched with its head down, wings up, wings down
const BIRD = [
  [".........", "....rr...", "...rrrk..", "...rrrrry", ".ddrrrr..", "..ddrrr..", "....k.k.."],
  [".........", ".........", "....rr...", "...rrrk..", "ddrrrrrry", ".ddrrrr..", "....k.k.."],
  ["..dd.....", "..ddd....", "...drrr..", "...rrrrk.", ".ddrrrrry", "..drrr...", "........."],
  [".........", "....rr...", "...rrrk..", "..drrrrry", ".dddrrr..", "..dd.....", "..d......"],
];

const art = (frames, pal = AB_PAL, o) => ({ frames, pal, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, p]) => [
    [k, art(SHEETS[p[0]], palOf(p))],
    [`${k}Rain`, art(HOODED[p[0]], rainOf(p))],
  ])),
  ...Object.fromEntries(Object.entries(SHEETS).map(([k, f]) => [`${k}Snow`, art(snowTop(f, { on: "H" }), AB_PAL, { ring: false })])),
  sapling: art(SAPLING), saplingSnow: art(snowTop(SAPLING, { rel: true, maxRow: 5 }), AB_PAL, { ring: false }),
  blanket: art(BLANKET, AB_PAL, { ring: false }), stake: art(STAKE), tie: art(TIE, AB_PAL, { ring: false }), drops: art(DROPS, AB_PAL, { ring: false }),
  hole: art(HOLE), heap: art(HEAP), mound: art([MOUND[0], MOUND_SNOW[0]]), spade: art(SPADE), can: art(CAN), pot: art(POT), door: art(DOOR),
  seedling: art(SEEDLING), bird: art(BIRD),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
// by time of day (cell: the small hours, dawn, morning, afternoon, dusk, the evening)
const SCENE_OF = ["alone", "alone", "school", "town", "doorstep", "alone"];
const sceneOf = (ctx) => SCENE_OF[cell(ctx)];
function plan(ctx) {
  const f = ctx.family, scene = sceneOf(ctx);
  const rain = f === "rain" || f === "storm", snow = f === "snow", wind = windOf(ctx) >= 2;
  const frost = snow || ctx.band === "freezing";
  const hot = ctx.band === "hot" && !rain && !frost;
  return {
    scene, rain, snow, wind, frost, hot,
    hoods: rain,
    // nobody waters in the rain or on hard ground; in the heat the can comes twice
    water: rain || frost ? 0 : hot ? 2 : 1,
    strokes: frost ? 3 : 2, // the first digger's, who breaks the ground; the others one each
    leaves: frost, tie: wind,
    // the sapling's swing in degrees: unsure while it is planted, most of all
    // in wind until it is tied, steadier by evening
    wobble: wind ? 8 : scene === "school" ? 6 : scene === "town" ? 4 : scene === "doorstep" ? 2 : 1.5,
    lamp: lampsLit(ctx),
  };
}

// how far it swings now: tied to its stake or held in both hands, hardly
const swingOf = (P, steady) => (steady ? Math.min(P.wobble, 2) : P.wobble);

// ---- the planting: one decoration on a card
const BOX_W = 112, BOX_H = 66, HX = 40; // HX: the hole's centre in the box
const widthOf = (scene) => (scene === "doorstep" ? BOX_W + 10 : BOX_W);
// how far the box keeps from the card's ends: room there for the people
const insetOf = (scene) => (scene === "doorstep" ? 13 : 18);
const PLANT_Y = 6; // how far the ball of earth sinks into the hole
const SPADE_AT = 0, HEAP_AT = HX + 24; // where the spade stands stuck in the earth, left of the hole; where the heap begins
const REACH = 22, RAISE = 6; // from a bearer's centre to the stem held; how high it is carried
const TREE_AT = HX + 56, POT_AT = 100; // where the sapling is set down before it is planted, and the potted seedling
const WAY = 90; // how far either side of the planting people come and go
const DOOR_SEED = 62; // the seedling's centre in the door's box
// what stands there as each scene opens
const START = {
  school: { spade: 1 }, town: { spade: 1, hole: 3, heap: 3, pot: POT_AT }, doorstep: { door: 1, spade: 1 }, alone: {},
};
function drawPlanting(box) {
  const S = sprites(), D = box.data, P = D.P, h = box.h, at = D.door ? DOOR_SEED : HX;
  const floor = (sp, x, o = {}, dy = 0) => frameHtml(sp, o.f || 0, x, h - sp.h + dy, o);
  let html = "";
  if (D.door) {
    if (P.lamp) html += steadyGlowHtml(40, 2 + 28, h - S.door.h + 20, { opacity: 0.75 });
    html += floor(S.door, 2, { f: P.snow ? 1 : 0, attrs: 'data-k="door"' });
  }
  if (D.hole) html += floor(S.hole, at - S.hole.w / 2, { f: D.hole - 1, attrs: 'data-k="hole"' }, 2);
  if (D.heap) html += floor(S.heap, HEAP_AT, { f: D.heap - 1, attrs: 'data-k="heap"' });
  if (D.spade) html += floor(S.spade, D.door ? box.w - S.spade.w : SPADE_AT, { attrs: 'data-k="spade"' });
  if (D.can) html += floor(S.can, HX + 28, { attrs: 'data-k="can"' });
  if (D.pot) html += floor(S.pot, D.pot - S.pot.w / 2, { f: D.potEmpty ? 1 : 0, attrs: 'data-k="pot"' });
  if (D.seed) html += floor(S.seedling, at - S.seedling.w / 2, { foot: true, attrs: 'data-k="seed"' }, -2);
  if (D.tree) {
    const T = S.sapling, x = (D.tree === "in" ? HX : D.treeX) - T.w / 2, y = D.tree === "in" ? PLANT_Y : 0;
    if (D.tie) html += floor(S.stake, HX + 8, { attrs: 'data-k="stake"' });
    // the clip hides what sinks into the ground
    html += `<div data-k="clip" style="position:absolute;left:0;top:0;width:${box.w}px;height:${h}px;overflow:hidden">`
      + `<div data-k="tree" style="position:absolute;left:${Math.round(x)}px;top:${h - T.h + y}px;width:${T.w}px;height:${T.h}px;transform-origin:50% ${T.h - y}px">`
      + `<div data-k="drop" style="position:absolute;left:0;top:0">`
      + frameHtml(T, D.face, 0, 0, { attrs: 'data-k="face"' })
      + (P.snow ? frameHtml(S.saplingSnow, D.face, 0, 0, { attrs: 'data-look="snow"' }) : "")
      + (P.rain ? frameHtml(S.drops, 0, 0, 4 + 2 * TWIG, { attrs: 'data-look="drops"' }) : "")
      + "</div></div></div>";
    if (D.tie) html += frameHtml(S.tie, 0, HX - 2, h - 24, { attrs: 'data-k="tie"' });
  }
  if (D.mound) html += floor(S.mound, at - S.mound.w / 2, { f: P.frost ? 1 : 0, attrs: 'data-k="mound"' }, 1);
  if (D.mound && D.leaves) html += floor(S.blanket, at - S.blanket.w / 2, { attrs: 'data-k="leaves"' }, -1);
  box.el.innerHTML = html;
  // the swing, from upright and back, kept in step over a redraw
  const el = D.swing && box.el.querySelector(`[data-k="${D.door ? "seed" : "tree"}"]`);
  if (el) {
    const a = swingOf(P, D.tie || D.held), turn = (d) => ({ transform: `rotate(${d}deg)`, easing: "ease-in-out" });
    const an = D.run.fx(el, [turn(0), turn(a), turn(0), turn(-a), turn(0)], { duration: P.wind ? 1500 : 2400, iterations: Infinity });
    if (an) an.currentTime = performance.now() - D.swing;
  }
}
function planting(run, card, P, data) {
  // the middle of what shows of the card
  const mid = ((card.l + card.r) / 2 - card.left) / card.width;
  return run.decorate({
    id: "planting", zone: "centre-top", at: mid, w: widthOf(P.scene), h: BOX_H, sink: 2, inset: insetOf(P.scene),
    data: { run, P, tree: null, treeX: TREE_AT, swing: 0, held: 0, face: CALM, hole: 0, heap: 0, spade: 0, mound: 0, leaves: 0, tie: 0, can: 0, pot: 0, potEmpty: 0, door: 0, seed: 0, ...data },
    pick: onCardEl(card.el), grow: (box) => fadeIn(box, 800), leave: fadeOut,
    draw: drawPlanting,
  });
}
const set = (dd, o) => { if (!dd || dd.dead) return; Object.assign(dd.data, o); DECOR.redraw(dd); };
const inDeco = (dd, k) => { const b = firstBox(dd); return b ? b.el.querySelector(`[data-k="${k}"]`) : null; };
// another face for the tree where it stands (no redraw: its swing goes on)
function setFace(X, f) {
  X.dd.data.face = f;
  const el = inDeco(X.dd, "drop");
  if (el) { setFrame(el.querySelector('[data-k="face"]'), X.S.sapling, f); setFrame(el.querySelector('[data-look="snow"]'), X.S.saplingSnow, f); }
}
// a bit of earth thrown (colour by the ground's state)
const EARTH = "#8a5a32", WATER = "#6fb0e8";
function spray(X, x, y, frost) {
  puff(X.run, x, y, { n: frost ? 6 : 5, spread: 16, colour: frost ? "#c9d2dc" : EARTH, dy: 6, ms: 700 });
}
// dead leaves strewn round the stem: brown and olive, falling
function strew(X, at) {
  for (const colour of ["#7a5f3c", "#5d6040"]) puff(X.run, X.box.x + at, X.L.y - 20, { n: 5, spread: 30, colour, dy: 24, ms: 800 });
  set(X.dd, { leaves: 1 });
}

// ---- the people
// each one's name on screen
const WHO = { teacher: { name: "teacher" }, reader: { name: "reader" }, neighbour: { name: "neighbour" }, grownup: { name: "grown-up" }, kid: { name: "child" } };
function actor(X, key, o = {}) {
  const { C, S, run, look, P } = X, p = PEOPLE[key], k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[P.hoods ? `${key}Rain` : key], (WHO[key] || WHO.kid).name, {
    speed: (o.speed || 84) * k, cycle: (o.cycle || 480) / k,
    dress: (el) => {
      LOOKS.dress(run, el, look, { strips: { snow: S[`${p[0]}Snow`] }, glow: 56, mouth: [4, 24 - HT[p[0]] + 10], brow: [6, 24 - HT[p[0]] + 4] });
      if (P.hoods) el.dataset.sfHood = "";
    },
  });
  a.rest = F.stand; // how it stands when it stops
  return a;
}
// x on the leg for the box's own x
const bx = (X, x) => onLeg(X.L, X.box.x + x);
const pose = (X, a, f, d) => X.C.pose(a, F[f], d);
const hold = (X, a, f, ms, d = a.d) => $(X.C.hold([[a, F[f], d]], ms, 300));
// f() ms from now (nothing once the scene is over).
const after = async (X, ms, f) => { await $(X.C.wait(ms)); return f(); };
// Walk to x, then stand facing d, still holding what it carries.
const go = async (X, a, x, d) => { await $(X.C.walk(a, X.L, x)); X.C.pose(a, a.rest, d); };
// In from the end of the stretch on side d (1 the right), on to x; what it
// carries stays in its hands on the way down too.
const enter = async (X, a, d, x, at = d > 0 ? X.L.x1 : X.L.x0) => {
  await dropIn(X, a, at, -d);
  await go(X, a, x, -d);
};
async function dropIn(X, a, x, d) {
  const { C, L } = X;
  if (!a.carry) return $(C.drop(a, L, x, d));
  C.place(a, x, L.y, d);
  C.pose(a, a.rest, d);
  await $(C.move(a.el, [C.at(a, x, -8), C.at(a, x, L.y)], Math.min(1000, 450 + L.y * 0.6), "cubic-bezier(.5,0,1,1)"));
  C.land(a, L);
  C.pose(a, a.rest, d);
}
const goOff = async (X, a, d) => {
  const { C, L } = X;
  await $(C.walk(a, L, d > 0 ? L.x1 : L.x0));
  return $(a.carry ? C.jump(a, d > 0 ? C.vw + a.w : -a.w, a.y + 100, 90, a.carry) : C.exit(a, d));
};

// ---- the young tree in somebody's hands
// Taken up: the picture goes from the card to the bearer, REACH px ahead.
function carryTree(X, a, lift) {
  const T = X.S.sapling;
  a.carry = F.haul0; a.rest = F.hold;
  a.tree = wearFrame(a.el, T, a.w / 2 + REACH - T.w / 2, a.h - T.h - RAISE, "tree", UNSURE);
  if (X.P.snow) a.tree.insertAdjacentHTML("beforeend", frameHtml(X.S.saplingSnow, UNSURE));
  if (lift) { set(X.dd, { tree: null }); X.run.fx(a.tree, [{ transform: `translateY(${RAISE}px)` }, { transform: "translateY(0)" }], { duration: 250, easing: "ease-out" }); }
}
// Out of its hands onto the card, from the height it was carried at: set
// down beside the hole ("beside") or let down into it ("in").
function putTree(X, a, tree, ms) {
  const { dd, run, S, box, L } = X;
  a.carry = null; a.rest = F.stand;
  a.tree.remove();
  set(dd, { tree, treeX: a.x + a.d * REACH - box.x, face: UNSURE });
  const el = inDeco(dd, "drop"), from = L.y + 2 - RAISE - (box.y + BOX_H + (tree === "in" ? PLANT_Y : 0));
  if (el) run.fx(el, [{ transform: `translateY(${from}px)` }, { transform: "translateY(0)" }], { duration: ms, easing: "ease-in-out" });
}
// Set into the hole: brought over it by a, let down in both hands and held
// (second: a second pair of hands on the other side).
async function setIn(X, a, second) {
  const { C, P, dd } = X, both = (f, ms) => $(C.hold([[a, F[f], -1], ...(second ? [[second, F[f], 1]] : [])], ms, 300));
  await both("hold", 250);
  putTree(X, a, "in", 1000);
  await both("hold", 300);
  await both("lower", 900);
  // in wind it pulls at the hands before they let go of it
  if (P.wind) { set(dd, { held: 1, swing: performance.now() }); await both("hold", 900); }
  set(dd, { held: 0, swing: performance.now() });
}
// Tied to its stake: the hands bring it upright first.
async function tieUp(X, a) {
  const el = inDeco(X.dd, "tree");
  if (el) {
    const now = getComputedStyle(el).transform;
    el.getAnimations().forEach((an) => an.cancel());
    X.run.fx(el, [{ transform: now === "none" ? "rotate(0deg)" : now }, { transform: "rotate(0deg)" }], { duration: 300, fill: "forwards", easing: "ease-in-out" });
  }
  await hold(X, a, "hold", 400, -1);
  set(X.dd, { tie: 1, swing: performance.now() });
}
// The heap pushed back round the roots by all the hands there.
async function fillIn(X, hands) {
  const { C, dd, P, L, box } = X;
  for (const heap of [1, 0]) {
    await $(C.hold(hands.map(([a, d]) => [a, F.pat, d]), 500, 500));
    spray(X, box.x + HX, L.y - 6, P.frost);
    set(dd, heap ? { heap, hole: 2 } : { heap: 0, hole: 0, mound: 1 });
    await $(C.hold(hands.map(([a, d]) => [a, F.stand, d]), 250, 250));
  }
}
// One stroke of the spade: raised, driven in, lifted with the earth and
// thrown towards side out. The hole and the heap are as big as step says.
async function stroke(X, a, d, at, out, step) {
  const { P, L } = X, x = X.box.x + at;
  await hold(X, a, "dig1", 250, d);
  await hold(X, a, "dig2", P.frost ? 420 : 300, d);
  if (P.frost) spray(X, x, L.y - 3, true);
  set(X.dd, step);
  await hold(X, a, "dig3", 320, out);
  spray(X, a.x + out * 18, L.y - 14, false);
}
async function pour(X, a, d, at) {
  await hold(X, a, "pour", 400, d);
  puff(X.run, X.box.x + at - d * 2, X.L.y - 14, { n: 9, spread: 14, colour: WATER, dy: 14, ms: 700 });
  await hold(X, a, "pour", 800, d);
  X.C.pose(a, a.rest, d);
}

// ---- the scenes
const SCENES = {
  // morning: in the schoolyard. The sapling carried in by two, the hole dug
  // in turns, set in by two pairs of hands, the earth filled back round its
  // roots, all gather round.
  school: async (X) => {
    const { C, P, L, dd } = X, later = (ms, f) => after(X, ms, f);
    const digL = bx(X, HX - 18), digR = bx(X, HX + 22), handL = bx(X, HX - REACH), next = bx(X, HX - 48), last = bx(X, HX - 72);
    const treeEnd = bx(X, TREE_AT + REACH), start = L.x1;
    // short of room on the right the teacher brings the sapling alone and
    // keeps it in hand; short of room on the left one child less digs
    const pair = treeEnd - digR >= 48, few = next - last < 18 && pair;
    const t = actor(X, "teacher", { speed: 72 }), tall = pair ? actor(X, "kid2") : null, small = actor(X, "kid0"), mid = few ? null : actor(X, "kid1");
    // the sapling comes in between two: the teacher behind it, a child on the
    // other side, facing it and stepping backwards
    carryTree(X, t);
    const bearers = async () => {
      if (!pair) return enter(X, t, 1, treeEnd);
      tall.carry = F.haul0; tall.rest = F.hold;
      await Promise.all([dropIn(X, t, start, -1), dropIn(X, tall, start - 2 * REACH, 1)]);
      const ms = (Math.abs(start - treeEnd) / t.speed) * 1000, x0 = tall.x;
      tall.x = treeEnd - 2 * REACH;
      C.cycle(tall, F.haul0, 2, tall.cycle / 2, 1);
      await Promise.all([go(X, t, treeEnd, -1), $(C.move(tall.el, [C.at(tall, x0, tall.y), C.at(tall, tall.x, tall.y)], ms))]);
      pose(X, tall, "hold", 1);
      putTree(X, t, "beside", 250);
      tall.carry = null; tall.rest = F.stand;
      await $(C.wait(300));
      pose(X, t, "stand", -1);
      await go(X, tall, digR, -1);
    };
    // the first to dig, the smallest, comes from the other side
    const total = P.strokes + (mid ? 1 : 0) + (tall ? 1 : 0);
    let n = 0;
    const turn = async (a, d, strokes) => {
      set(dd, { spade: 0 }); // in the digger's hands
      for (let k = 0; k < strokes; k++) { const size = Math.max(1, Math.round((3 * ++n) / total)); await stroke(X, a, d, HX, 1, { hole: size, heap: size }); }
      pose(X, a, "stand", d);
    };
    const digging = async () => {
      await enter(X, small, -1, digL);
      await turn(small, 1, P.strokes);
      if (!mid) return;
      set(dd, { spade: 1 }); // stuck in the earth for the next one
      await Promise.all([go(X, small, pair ? last : next, 1), go(X, mid, digL, 1)]);
      await turn(mid, 1, 1);
    };
    await Promise.all([bearers(), later(200, digging), mid && later(900, () => enter(X, mid, -1, next))]);
    let near = mid || small; // the child at the hole
    if (pair) {
      // the spade handed over the hole to the tallest, who then hops across
      // to where the other hand on the sapling is needed
      const back = safe(go(X, near, next, 1));
      await turn(tall, -1, 1);
      await back;
      await $(C.jump(tall, handL, L.y, 24));
      C.land(tall, L);
      pose(X, tall, "stand", 1);
      near = tall;
    }
    set(dd, { spade: 1 });
    if (pair) { carryTree(X, t, true); pose(X, t, "hold", -1); await $(C.wait(300)); }
    await go(X, t, digR, -1);
    await setIn(X, t, near);
    await fillIn(X, [[t, -1], [near, 1]]);
    if (P.tie) await tieUp(X, t);
    if (P.leaves) { await hold(X, t, "pat", 400, -1); strew(X, HX); await hold(X, t, "pat", 500, -1); }
    // water, if any: in the heat the can comes twice, once from each side
    if (P.water) await pour(X, near, 1, HX);
    if (P.water > 1) { await $(C.wait(250)); await pour(X, t, -1, HX); }
    // gathered round the new tree
    setFace(X, GLAD);
    const kids = [small, mid, tall].filter(Boolean);
    await Promise.all([go(X, t, bx(X, HX + 32), -1), $(C.hold(kids.map((a) => [a, F.cheer, 1]), 1500, 1500))]);
    await $(C.hold(kids.map((a) => [a, F.stand, 1]), 900, 900));
    await Promise.all([[small, -1], [t, 1], [mid, -1], [tall, -1]].filter(([a]) => a).map(([a, d], i) => later(i * 200, () => goOff(X, a, d))));
  },
  // afternoon: a small ceremony on public ground. A reader with a sheet of
  // paper, a neighbour brings the tree and plants it, a child takes a
  // seedling home; every other turn the child reads a poem to the tree.
  town: async (X) => {
    const { P, dd } = X, later = (ms, f) => after(X, ms, f);
    const r = actor(X, "reader", { speed: 70 }), nb = actor(X, "neighbour", { speed: 74 }), kid = actor(X, "kid1", { speed: 76 });
    const near = bx(X, HX + 22), kidAt = bx(X, POT_AT + 20);
    const reading = safe(async () => {
      await enter(X, r, -1, bx(X, -28));
      for (let i = 0; i < 7; i++) await hold(X, r, i % 2 ? "read2" : "read", 600, 1);
      pose(X, r, "stand", 1);
    });
    carryTree(X, nb);
    await later(500, () => enter(X, nb, 1, near));
    await setIn(X, nb);
    await fillIn(X, [[nb, -1]]);
    if (P.tie) await tieUp(X, nb);
    if (P.leaves) { await hold(X, nb, "pat", 400, -1); strew(X, HX); await hold(X, nb, "pat", 500, -1); }
    const coming = safe(enter(X, kid, 1, kidAt));
    for (let w = 0; w < P.water; w++) { if (w) await hold(X, nb, "stand", 500, -1); await pour(X, nb, -1, HX); }
    setFace(X, CALM);
    // a seedling in a small pot, taken up and handed to the child
    await coming;
    await go(X, nb, kidAt - 32, 1);
    await hold(X, nb, "pat", 300, 1);
    set(dd, { pot: 0 });
    await hold(X, nb, "pot", 800, 1);
    pose(X, nb, "stand", 1);
    kid.carry = F.carry0; kid.rest = F.pot;
    await hold(X, kid, "pot", 900, -1);
    setFace(X, GLAD);
    await reading;
    if (X.seq % 2) {
      // one small beat: the neighbour steps back, the child goes up to the
      // tree, puts the pot down and reads it a poem
      const back = safe(go(X, nb, bx(X, BOX_W + 20), -1));
      await later(300, () => go(X, kid, bx(X, HX + 28), 1));
      await hold(X, kid, "pat", 250, 1);
      set(dd, { pot: HX + 50 });
      for (let i = 0; i < 4; i++) await hold(X, kid, i % 2 ? "read2" : "read", 500, -1);
      await hold(X, kid, "pat", 250, 1);
      set(dd, { pot: 0 });
      pose(X, kid, "pot", 1);
      await back;
    }
    await Promise.all([goOff(X, kid, 1), later(700, () => goOff(X, r, -1)), later(900, () => goOff(X, nb, 1))]);
  },
  // dusk: the seedling planted by a doorstep, under the lamp
  doorstep: async (X) => {
    const { C, P, L, dd } = X, later = (ms, f) => after(X, ms, f);
    // the child last, in front of the grown-up: the seedling is never hidden
    const g = actor(X, "grownup", { speed: 72 }), kid = actor(X, "kid1", { speed: 70 });
    const near = bx(X, DOOR_SEED + 22);
    kid.carry = F.carry0; kid.rest = F.pot;
    const kidIn = safe(later(900, () => enter(X, kid, 1, bx(X, DOOR_SEED + 56))));
    await enter(X, g, 1, near);
    // the grown-up digs a small hole
    set(dd, { spade: 0 });
    for (let k = 1; k <= P.strokes; k++) await stroke(X, g, -1, DOOR_SEED, -1, { hole: Math.min(2, k) });
    set(dd, { spade: 1 });
    await kidIn;
    await Promise.all([go(X, g, bx(X, DOOR_SEED + 70), -1), later(200, () => go(X, kid, near, -1))]);
    // the child sets the seedling in and pats the earth round it
    await hold(X, kid, "pot", 400, -1);
    kid.carry = null; kid.rest = F.stand;
    set(dd, { seed: 1, pot: DOOR_SEED + 37, potEmpty: 1 });
    const seed = inDeco(dd, "seed");
    if (seed) X.run.fx(seed, [{ transform: "translate(8px, -10px)" }, { transform: "translate(0px, 0px)" }], { duration: 800, easing: "ease-in-out" });
    await hold(X, kid, "lower", 900, -1);
    await hold(X, kid, "pat", 500, -1);
    set(dd, { hole: 0, mound: 1, held: P.wind ? 1 : 0, swing: performance.now() });
    spray(X, X.box.x + DOOR_SEED, L.y - 4, P.frost);
    if (P.leaves) { await hold(X, kid, "pat", 400, -1); strew(X, DOOR_SEED); await hold(X, kid, "pat", 500, -1); }
    if (P.wind) { await hold(X, kid, "lower", 1000, -1); set(dd, { held: 0, swing: performance.now() }); }
    for (let w = 0; w < P.water; w++) { if (w) await hold(X, kid, "stand", 500, -1); await pour(X, kid, -1, DOOR_SEED); }
    await hold(X, kid, "stand", 300, -1);
    await $(C.hold([[kid, F.cheer, -1], [g, F.stand, -1]], 1200, 1200));
    await hold(X, kid, "stand", 800, -1);
    await Promise.all([goOff(X, g, 1), later(300, () => goOff(X, kid, 1))]);
  },
};

// Night and dawn: the new tree alone with its mound; a bird tries the top
// twig, flutters round once and tries again. The bird is drawn inside the
// tree, so it sways and dips with its twig.
async function alone(X) {
  const { run, P, ctx, S, dd } = X, T = S.sapling, B = S.bird;
  set(dd, { tree: "in", swing: performance.now(), face: ctx.phase === "dawn" ? CALM : ASLEEP, mound: 1, leaves: P.leaves ? 1 : 0, tie: P.tie ? 1 : 0, can: P.hot ? 1 : 0 });
  if (!(await run.sleep(2500))) return;
  // the bird's top left in the tree's own px: on the twig, its feet on the
  // twig's top pixel; the edges of the box either side
  const twig = [2 * (1 + 8) + 2 - B.w / 2, 2 - 16], left = T.w / 2 - HX, right = left + BOX_W - B.w, high = twig[1] - 4;
  const bird = (d) => {
    let el = inDeco(dd, "bird");
    const drop = !el && inDeco(dd, "drop");
    if (drop) { el = frameEl(B, 2, 0, 0, { attrs: 'data-k="bird" data-sf-bird="1"' }); drop.appendChild(el); }
    if (el && d) el.firstChild.style.transform = d < 0 ? "scaleX(-1)" : "";
    return el;
  };
  const at = ([x, y], o) => ({ transform: `translate(${x}px, ${y}px)`, ...(o != null ? { opacity: o } : {}) });
  // wings beating along the points, facing the way it goes; fade: "in", "out"
  const fly = async (pts, ms, easing, fade) => {
    const a = pts[0], z = pts[pts.length - 1], el = bird(z[0] - a[0]);
    if (!el) return run.sleep(ms);
    Object.assign(el.style, at(z));
    const kf = pts.map((p) => at(p, 1));
    if (fade === "in") kf[0].opacity = 0;
    if (fade === "out") kf[kf.length - 1].opacity = 0;
    run.fx(el, kf, { duration: ms, easing, fill: fade === "out" ? "forwards" : "none" });
    for (let t = 0, i = 0; t < ms; t += 120, i++) {
      setFrame(el, B, 2 + (i % 2));
      if (!(await run.sleep(Math.min(120, ms - t)))) return false;
    }
    setFrame(el, B, 0);
    if (fade === "out") el.remove();
    return true;
  };
  const perch = async (frames, ms) => {
    for (const f of frames) { setFrame(inDeco(dd, "bird"), B, f); if (!(await run.sleep(ms))) return false; }
    return true;
  };
  const dip = (px) => { const t = inDeco(dd, "drop"); if (t) run.fx(t, [0, px, 0, px / 2, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 700, easing: "ease-in-out" }); };
  // first try: in from the right; the twig gives, and it is up again
  if (!(await fly([[right, high + 4], [(right + twig[0]) / 2, high], twig], 1500, "ease-out", "in"))) return;
  dip(4);
  if (!(await perch([0, 1], 350))) return;
  // once round: out to the right, turned in the air, back
  const turn = [right - 6, high + 2];
  if (!(await fly([twig, [(twig[0] + turn[0]) / 2, high], turn], 900, "ease-in"))) return;
  if (!(await fly([turn, [(twig[0] + turn[0]) / 2, high], twig], 1000, "ease-out"))) return;
  // the second try holds
  dip(2);
  if (ctx.phase === "dawn") setFace(X, GLAD);
  if (!(await perch([0, 1, 0, 0, 1, 0], 800))) return;
  if (!(await fly([twig, [(twig[0] + left) / 2, high], [left, high + 4]], 1300, "ease-in", "out"))) return;
  await run.sleep(1500);
}

// No card to stand on: the scene's people along the bottom of the screen,
// the sapling again between two: the tallest child ahead, stepping backwards.
const STROLL = { school: ["kid2", "teacher", "kid0"], town: ["reader", "kid1"], doorstep: ["grownup", "kid1"] };
const STROLL_MS = 12000;
function stroll(run, X0) {
  return castPass(run, { side: X0.d, legs: null }, async (C) => {
    const X = { ...X0, C }, behind = ((2 * REACH) / (C.vw + 48)) * STROLL_MS; // ms for the way between the two
    await Promise.all(STROLL[X.P.scene].map((k, i) => C.wait(k === "teacher" ? behind : i * 900).then((ok) => {
      if (!ok) return false;
      const a = actor(X, k, { speed: 52 });
      if (k === "kid1") a.carry = F.carry0;
      if (k === "teacher") carryTree(X, a);
      const way = C.stroll(a, X0.d, STROLL_MS);
      if (k === "kid2") C.cycle(a, F.haul0, 2, a.cycle / 2, -X0.d);
      return way;
    })));
  });
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), st = run.ab || (run.ab = { seq: 0, last: null });
  const seq = st.seq++, P = plan(ctx), look = LOOKS.of(ctx), d = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const pass = DECOR.forPass(run.owner), own = ownCard(run);
  const pick = (w) => pickCard(pass, w, { own, room: 66, spot: { zone: "centre-top", w: widthOf(P.scene), h: BOX_H, sink: 2, inset: insetOf(P.scene) } });
  // the same card again while it still fits
  const again = st.last ? pickCard(pass.filter((c) => c.el === st.last), 200, { own, room: 66 }) : null;
  const card = again || pick(300) || pick(230) || pick(150);
  const X0 = { run, S, ctx, P, look, d, seq };
  if (!card) {
    if (P.scene === "alone") {
      await flyby(run, { sprite: S.bird, name: "bird", dir: d, ms: 9000, frames: 2, frameFrom: 2 });
    } else await stroll(run, X0);
    return run.sleep(1500);
  }
  st.last = card.el;
  // the last planting quite gone first: two on one card push each other aside
  if (st.gone) { await st.gone; if (run.dead) return; }
  const dd = planting(run, card, P, START[P.scene]);
  try {
    const box = await (async () => { for (let i = 0; i < 10 && !firstBox(dd); i++) if (!(await run.sleep(100))) return null; return firstBox(dd); })();
    if (!box) return;
    const X = { ...X0, dd, get box() { return firstBox(dd) || box; } }; // where it stands now
    if (P.scene === "alone") await alone(X);
    else {
      // its stretch of the card: a short way in and out on either side, so
      // that a wide card does not make a long wait
      const all = cardLeg(card, 1, 10), L = { ...all, x0: Math.max(all.x0, box.x - WAY), x1: Math.min(all.x1, box.x + box.w + WAY) };
      await castPass(run, { side: 1, legs: [L], stand: F.stand, jump: F.jump }, (C) => SCENES[P.scene](Object.assign(X, { C, L })));
    }
    await run.sleep(600);
  } finally {
    if (!dd.dead) st.gone = DECOR.retire(dd);
  }
}

defineSeason({
  id: "arbor-day-us",
  name: "Arbor Day",
  since: "0.3.4",
  aka: ["National Arbor Day"],
  cultures: ["usa"],
  date: DATE.nthWeekday(4, 5, -1, 1, [-2, -7]), // a week earlier when the last Friday of April is Orthodox Good Friday (2027, 2030): Greek Easter's lead-up keeps that day (docs/DECISIONS.md)
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the teacher", select: '[data-sf-actor="teacher"]' },
    decor: { name: "the planting", id: "planting", min: 1 },
  },
  internals: { ART, sprites, PEOPLE, HT, SHEETS, POSES, F, SAPLING, SCENE_OF, sceneOf, plan, swingOf, BOX_W, BOX_H, HX },
});
} // end of the show's own code
}
