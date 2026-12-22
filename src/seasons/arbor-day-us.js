// arbor-day-us: Arbor Day, the last Friday in April (the day only: in the morning schoolchildren and their teacher carry a sapling in, dig with a spade in turns and set it in; in the afternoon a reader, a tree for public ground and a seedling handed to a child; at dusk the seedling goes in by a doorstep; at night and dawn the new tree alone with a bird)
//
// The young tree is the character: a sapling as tall as a child with a small
// face in its leaves, a little unsure while it is planted and steadier by
// evening. The planting stands as one decoration on a card (the hole, the
// heap, the sapling, the spade), the people come onto the same card and go.
//
// The tree goes in whatever the weather: in rain the planters wear hoods and
// nobody waters; in wind the sapling is held and tied to a stake; in a frost
// or snow the earth is hard (more strokes of the spade) and a blanket of
// leaves goes round the stem; in the heat the watering can comes twice.

// ---- the colours
const AB_PAL = {
  ...PAL, E: "#2f7d32", G: "#6cc24a", T: "#8a5a2b", c: "#d9c28f", M: "#7a4a24", m: "#a06a38", D: "#2e1c10",
  i: "#b9c4cc", I: "#7d8a93", q: "#f2c443", Q: "#e0701f", P: "#d88a3a", Y: "#ffd98a", F: "#fff2c4",
  B: "#6fb0e8", U: "#2f4f66", V: "#e4d6b4", W: "#9c9488", O: "#3f6f8a", N: "#2c1c12",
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
const POSES = ["walk0", "walk1", "walk2", "walk3", "jump", "slip", "stand", "dig1", "dig2", "dig3", "pat", "hold", "pour", "read", "read2", "pot", "carry0", "carry1", "cheer"];
const F = Object.fromEntries(POSES.map((p, i) => [p, i]));
function geometry(ht, pose) {
  const top = 24 - ht + (pose === "dig2" || pose === "pat" ? (pose === "pat" ? 3 : 1) : 0);
  const legH = ht >= 20 ? 7 : ht >= 17 ? 5 : 4;
  const hipY = 24 - legH; // first row of the legs
  return { top, legH, hipY, sy: top + HEAD_ROWS + 1 };
}
function figure(ht, pose) {
  const g = grid(24, 24), [P, H] = pen(g), { top, hipY, sy } = geometry(ht, pose);
  const bent = pose === "pat" || pose === "dig2", hx = bent ? 1 : 0;
  // head: hair, face, the eye
  H(10 + hx, 13 + hx, top, "H"); H(9 + hx, 14 + hx, top + 1, "H");
  for (let y = top + 2; y <= top + 4; y++) { H(10 + hx, 14 + hx, y, "s"); P(9 + hx, y, "H"); }
  P(13 + hx, top + 3, "k"); H(10 + hx, 13 + hx, top + 5, "s");
  if (pose === "read" || pose === "read2") P(14 + hx, top + 4, "d");
  H(11 + hx, 12 + hx, top + HEAD_ROWS, "s");
  // torso
  for (let y = top + HEAD_ROWS + 1; y < hipY; y++) H(9 + hx, 14 + hx, y, "J");
  // legs
  const walk = pose.startsWith("walk") ? +pose[4] : pose === "carry0" ? 0 : pose === "carry1" ? 2 : null;
  const [a, b] = pose === "slip" ? [-2, 2] : pose === "jump" ? [0, 0] : walk != null ? WALK4[walk] : [0, 0];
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
  const arm = (path) => path.forEach(([x, y], i) => P(sx + x, sy + y, i ? "s" : "J"));
  if (pose.startsWith("walk") || pose === "stand") arm([[0, 0], [0, 1], [0, 2], [0, 3]]);
  else if (pose === "jump") arm([[0, 0], [1, -1], [2, -2], [2, -3]]);
  else if (pose === "slip") { arm([[0, 0], [1, -1], [2, -1]]); arm([[-4, 0], [-5, -1], [-6, -1]]); }
  else if (pose === "cheer") { arm([[0, 0], [1, -1], [2, -2], [2, -3], [2, -4]]); arm([[-4, 0], [-5, -1], [-6, -2], [-6, -3], [-6, -4]]); }
  else if (pose === "dig1") { spadeArt(g, 18, 5, 22); arm([[0, 0], [1, 0], [2, 1], [3, 1], [4, 0]]); }
  else if (pose === "dig2") { spadeArt(g, 18, 8, 23); arm([[0, 0], [1, 1], [2, 1], [3, 1]]); P(17, Math.min(20, sy + 7), "N"); }
  else if (pose === "dig3") {
    // the spade tipped up with a clod of earth on its blade
    line(g, sx + 2, sy + 4, 20, sy, "T"); H(18, 21, sy - 1, "i"); H(19, 22, sy, "I"); H(19, 21, sy - 2, "M"); H(19, 20, sy - 3, "m");
    arm([[0, 0], [1, 2], [2, 3]]);
  } else if (pose === "pat") arm([[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5]]);
  else if (pose === "hold") arm([[0, 0], [1, 1], [2, 1], [3, 1]]);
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
const sheet = (ht) => POSES.map((p) => figure(ht, p));
const HT = { adult: 22, tall: 18, mid: 17, small: 15 };
const SHEETS = Object.fromEntries(Object.entries(HT).map(([k, ht]) => [k, sheet(ht)]));
// name → [height, hair, skin, jacket, trousers, hood]: ordinary clothes, nothing of an office
const PEOPLE = {
  teacher: ["adult", "#6b3b1c", "#c68a5e", "#c0562f", "#3a4a66", "#e8b02c"],
  kid0: ["small", "#1a120c", "#8a5a3a", "#d63a33", "#2d5ea8", "#f2c443"],
  kid1: ["mid", "#d9a441", "#f2c9a0", "#2f7f8a", "#4a4a58", "#7ac0f0"],
  kid2: ["tall", "#22170f", "#c68a5e", "#7a4aa0", "#5b6b3a", "#e0606a"],
  reader: ["adult", "#9a9a9a", "#f0c39a", "#4a6b4a", "#3a3a48", "#d8d2c4"],
  neighbour: ["adult", "#22170f", "#8a5a3a", "#2d5ea8", "#6a5a44", "#f58a2a"],
  grownup: ["adult", "#7a3a20", "#f2c9a0", "#8e2320", "#3a4a66", "#6cc24a"],
};
const palOf = ([, H, s, J, p, q]) => ({ ...AB_PAL, H, s, J, p, q });
// the hood over the head, in each pose (drawn on the outlined grid: one pixel more each side)
function hood(ht, pose) {
  const g = grid(26, 26), [P, H] = pen(g), { top } = geometry(ht, pose), hx = pose === "pat" || pose === "dig2" ? 1 : 0;
  const y = top + 1, x = hx + 1;
  H(10 + x, 13 + x, y - 1, "q"); H(9 + x, 14 + x, y, "q"); H(8 + x, 14 + x, y + 1, "q");
  for (let k = 2; k <= 5; k++) H(8 + x, 9 + x, y + k, "q");
  P(14 + x, y + 2, "q");
  H(8 + x, 12 + x, y + 6, "q");
  return out(g);
}
const HOODS = Object.fromEntries(Object.entries(HT).map(([k, ht]) => [k, POSES.map((p) => hood(ht, p))]));

// ---- the young tree: a crown of leaves with a face, a thin trunk, a ball of
// earth round its roots. Frames: 0 calm, 1 unsure (the lower leaves droop),
// 2 glad (leaves up), 3 asleep. 16 × 22 art px: as tall as a child.
function sapling(face) {
  const g = grid(16, 22), [P, H, V] = pen(g);
  const leaf = (x, y, w) => { H(x + 1, x + w - 2, y, "G"); H(x, x + w - 1, y + 1, "G"); H(x + 1, x + w - 1, y + 2, "E"); };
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
// the leaf blanket round the stem, the stake and its tie, drops on the leaves
const BLANKET = [["....Q.P.q....Q...", "..qPQmPqQPmQqPm..", ".PmQqPmQqPmqQPmq.", "QqPmQqPmQqPmQqPQm"]];
const STAKE = [["..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..T", "..a", "..a", "..a"]];
const TIE = [["cccccccc", "c......c"]];
const DROPS = [[
  "................", "................", "..B.........B...", "................", "................", "................",
  "...B........B...", "................", "................", "................", "..B.........B...", "................",
]];
// the hole in the ground, the heap of dug earth (3 sizes), the mound of fresh earth round a planted tree
const HOLE = [["..MMMMMMMMMMM..", "MMDDDDDDDDDDDMM", "..DDDDDDDDDDD..", "....DDDDDDD...."]];
const heapRows = (n) => ["....................", ...["........mm..........", "......mMMMm.........", "....mMMmMMMm..m.....", "...MMMMMMMMMMMm.....", "..MmMMMMmMMMMMMm....", ".MMMMMMMMMMMMMMMM..."].slice(6 - n)];
const HEAP = [heapRows(2), heapRows(4), heapRows(6)].map((r) => [...Array(7 - r.length).fill("...................."), ...r]);
const MOUND = [["........mMMMm........", "....mMMMMMMMMMMMm....", ".mMMMmMMMMMMMmMMMMm..", "MMMMMMMMMmMMMMMMMMMMM"]];
const MOUND_SNOW = [["........nnnnn........", "....nnMMMMMMMMMnn....", ".nnMMmMMMMMMMmMMMnn..", "nnMMMMMMMmMMMMMMMMMnn"]];
// the spade stuck in the earth, and a watering can set down
const SPADE = [(() => { const g = grid(5, 22); spadeArt(g, 2, 0, 19); return g.map((r, i) => (i > 19 ? "....." : r.join(""))); })()];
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
    [`${k}Hood`, art(HOODS[p[0]], palOf(p), { ring: false })],
  ])),
  ...Object.fromEntries(Object.entries(SHEETS).map(([k, f]) => [`${k}Snow`, art(snowTop(f, { on: "H" }), AB_PAL, { ring: false })])),
  sapling: art(SAPLING), saplingSnow: art(snowTop(SAPLING, { rel: true, maxRow: 3 }), AB_PAL, { ring: false }),
  blanket: art(BLANKET), stake: art(STAKE), tie: art(TIE, AB_PAL, { ring: false }), drops: art(DROPS, AB_PAL, { ring: false }),
  hole: art(HOLE), heap: art(HEAP), mound: art([MOUND[0], MOUND_SNOW[0]]), spade: art(SPADE), can: art(CAN), door: art(DOOR),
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
    strokes: frost ? 3 : 2,
    leaves: frost, tie: wind,
    // the sapling's swing in degrees: unsure while it is planted, steadier by evening
    wobble: wind ? 3 : scene === "school" ? 6 : scene === "town" ? 4 : 1.5,
    lamp: lampsLit(ctx),
  };
}

// ---- the planting: one decoration on a card
const BOX_W = 104, BOX_H = 60, HX = 40; // HX: the hole's centre in the box
const PLANT_Y = 6; // how far the ball of earth sinks into the hole
const SPADE_AT = 6; // where the spade stands stuck in the earth, left of the hole
function drawPlanting(box) {
  const S = sprites(), D = box.data, P = D.P, h = box.h;
  const floor = (sp, x, o = {}, dy = 0) => frameHtml(sp, o.f || 0, x, h - sp.h + dy, o);
  let html = "";
  if (D.door) {
    if (P.lamp) html += steadyGlowHtml(40, 2 + 28, h - S.door.h + 20, { opacity: 0.75 });
    html += floor(S.door, 2, { f: P.snow ? 1 : 0, attrs: 'data-k="door"' });
    if (D.seed) html += floor(S.seedling, DOOR_SEED - S.seedling.w / 2, { attrs: 'data-k="seed"' }, D.seed > 1 ? 0 : -2);
    if (D.seed > 1) html += floor(S.mound, DOOR_SEED - S.mound.w / 2, { f: P.frost ? 1 : 0, attrs: 'data-k="mound"' }, 2);
    if (D.seed > 1 && D.leaves) html += floor(S.blanket, DOOR_SEED - S.blanket.w / 2, { attrs: 'data-k="leaves"' });
    if (D.hole) html += floor(S.hole, DOOR_SEED - S.hole.w / 2, { attrs: 'data-k="hole"' }, 2);
    box.el.innerHTML = html;
    return;
  }
  if (D.hole) html += floor(S.hole, HX - S.hole.w / 2, { attrs: 'data-k="hole"' }, 2);
  if (D.heap) html += floor(S.heap, HX + 16, { f: D.heap - 1, attrs: 'data-k="heap"' });
  if (D.spade) html += floor(S.spade, SPADE_AT, { attrs: 'data-k="spade"' });
  if (D.can) html += floor(S.can, HX - 48, { attrs: 'data-k="can"' });
  if (D.tree) {
    const T = S.sapling, x = D.tree === "beside" ? BOX_W - T.w : HX - T.w / 2, y = D.tree === "in" ? PLANT_Y : 0;
    if (D.tie) html += floor(S.stake, HX + 8, { attrs: 'data-k="stake"' });
    // the clip hides what sinks into the ground
    html += `<div data-k="clip" style="position:absolute;left:0;top:0;width:${box.w}px;height:${h}px;overflow:hidden">`
      + `<div data-k="tree" style="position:absolute;left:${Math.round(x)}px;top:${h - T.h + y}px;width:${T.w}px;height:${T.h}px;transform-origin:50% ${T.h - y}px">`
      + `<div data-k="drop" style="position:absolute;left:0;top:0">`
      + frameHtml(T, D.face, 0, 0, { attrs: 'data-k="face"' })
      + (P.snow ? frameHtml(S.saplingSnow, D.face, 0, 0, { attrs: 'data-look="snow"' }) : "")
      + (P.rain ? frameHtml(S.drops, 0, 0, 4, { attrs: 'data-look="drops"' }) : "")
      + "</div></div></div>";
    if (D.tie) html += frameHtml(S.tie, 0, HX - 2, h - 24, { attrs: 'data-k="tie"' });
  }
  if (D.mound) html += floor(S.mound, HX - S.mound.w / 2, { f: P.frost ? 1 : 0, attrs: 'data-k="mound"' }, 1);
  if (D.leaves && D.tree) html += floor(S.blanket, HX - S.blanket.w / 2, { attrs: 'data-k="leaves"' });
  box.el.innerHTML = html;
  const tree = box.el.querySelector('[data-k="tree"]');
  if (tree && D.tree === "in") {
    const a = D.tie ? Math.min(P.wobble, 2) : P.wobble, ms = P.wind ? 700 : 1100;
    const an = run_of(box).fx(tree, [{ transform: `rotate(${-a}deg)` }, { transform: `rotate(${a}deg)` }], { duration: ms, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
    if (an) an.currentTime = performance.now() % (ms * 2);
  }
}
const DOOR_SEED = 62; // the seedling's centre in the door's box
const run_of = (box) => box.data.run;
function planting(run, card, P, data) {
  return run.decorate({
    id: "planting", zone: "centre-top", at: 0.5, w: BOX_W, h: BOX_H, sink: 2,
    reach: { t: 0, l: 6, r: 6 },
    data: { run, P, tree: null, face: CALM, hole: 0, heap: 0, spade: 0, mound: 0, leaves: 0, tie: 0, can: 0, door: 0, seed: 0, ...data },
    pick: onCardEl(card.el), grow: (box) => fadeIn(box, 800), leave: fadeOut,
    draw: drawPlanting,
  });
}
const set = (dd, o) => { if (!dd || dd.dead) return; Object.assign(dd.data, o); DECOR.redraw(dd); };
const inDeco = (dd, k) => { const b = firstBox(dd); return b ? b.el.querySelector(`[data-k="${k}"]`) : null; };
// the sapling lowered into its hole (from just above it)
function lowerTree(run, dd) {
  set(dd, { tree: "in", face: UNSURE });
  const el = inDeco(dd, "drop");
  if (el) run.fx(el, [{ transform: `translateY(-${PLANT_Y + 8}px)` }, { transform: "translateY(0)" }], { duration: 900, easing: "ease-in-out" });
}
// a bit of earth thrown (colour by the ground's state)
const EARTH = "#8a5a32";
function spray(X, x, y, frost) {
  puff(X.run, x, y, { n: frost ? 6 : 5, spread: 16, colour: frost ? "#c9d2dc" : EARTH, dy: 6, ms: 700 });
}

// ---- the people
// each one's name on screen
const WHO = { teacher: { name: "teacher" }, reader: { name: "reader" }, neighbour: { name: "neighbour" }, grownup: { name: "grown-up" }, kid: { name: "child" } };
function actor(X, key, o = {}) {
  const { C, S, run, look, P } = X, p = PEOPLE[key], k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[key], (WHO[key] || WHO.kid).name, {
    speed: (o.speed || 84) * k, cycle: (o.cycle || 480) / k,
    dress: (el) => {
      LOOKS.dress(run, el, look, { strips: { snow: S[`${p[0]}Snow`] }, glow: 56, mouth: [4, 24 - HT[p[0]] + 10], brow: [6, 24 - HT[p[0]] + 4] });
      if (P.hoods) run.wear(el, S[`${key}Hood`], null, null, "hood");
    },
  });
  a.key = key;
  return a;
}
// x on the leg for the box's own x
const bx = (X, x) => onLeg(X.L, X.box.x + x);
const pose = (X, a, f, d) => X.C.pose(a, F[f], d);
const hold = (X, a, f, ms, d = a.d) => $(X.C.hold([[a, F[f], d]], ms, 300));
const enter = async (X, a, from, x) => {
  await $(X.C.drop(a, X.L, from < 0 ? X.L.x0 : X.L.x1, -from));
  await $(X.C.walk(a, X.L, x));
  pose(X, a, "stand", -from);
};
const goOff = async (X, a, d) => { await $(X.C.walk(a, X.L, d > 0 ? X.L.x1 : X.L.x0)); return $(X.C.exit(a, d)); };

// one stroke of the spade: raised, driven in, lifted with the earth
async function stroke(X, a, x) {
  const { P, run } = X;
  await hold(X, a, "dig1", 250, 1);
  await hold(X, a, "dig2", P.frost ? 420 : 300, 1);
  if (P.frost) spray(X, x, X.L.y - 3, true);
  await hold(X, a, "dig3", 320, 1);
  spray(X, x + 6, X.L.y - 14, false);
}

// ---- the scenes
const SCENES = {
  // morning: in the schoolyard. The sapling carried in by two, the hole dug
  // in turns, set in, the earth filled back round its roots, all gather round.
  school: async (X) => {
    const { C, S, P, L, run } = X, dd = X.dd;
    const t = actor(X, "teacher", { speed: 80 }), small = actor(X, "kid0"), mid = actor(X, "kid1"), tall = actor(X, "kid2");
    // the sapling comes in, carried by two: one holds the ball of earth, one walks ahead
    tall.carry = F.hold;
    const worn = wearFrame(tall.el, S.sapling, tall.w / 2 - 2, tall.h - S.sapling.h - 6, "tree", UNSURE);
    const dropAt = bx(X, BOX_W - 24);
    await Promise.all([
      enter(X, tall, 1, dropAt + 28),
      C.wait(150).then((ok) => ok && enter(X, mid, 1, dropAt - 4)),
      C.wait(500).then((ok) => ok && enter(X, t, -1, bx(X, -30))),
      C.wait(900).then((ok) => ok && enter(X, small, -1, bx(X, -6))),
    ]);
    if (worn) worn.remove();
    tall.carry = null;
    set(dd, { tree: "beside", face: UNSURE });
    await $(C.walk(mid, L, bx(X, BOX_W + 14)));
    pose(X, mid, "stand", -1);
    await $(C.walk(tall, L, bx(X, BOX_W + 34)));
    pose(X, tall, "stand", -1);
    // the digging, each in turn; the hole deepens and the heap grows
    const digAt = bx(X, HX - 18);
    set(dd, { hole: 1, spade: 1 });
    const turns = [small, mid, tall];
    const waiting = [bx(X, HX - 52), bx(X, BOX_W + 14), bx(X, BOX_W + 34)];
    let n = 0;
    for (const [i, a] of turns.entries()) {
      if (i) await $(C.walk(a, L, digAt)); else await $(C.walk(small, L, digAt));
      set(dd, { spade: 0 }); // in the digger's hands
      for (let k = 0; k < (P.strokes - (i > 0 ? 1 : 0)); k++) {
        await stroke(X, a, X.box.x + HX);
        set(dd, { heap: Math.min(3, ++n) });
      }
      pose(X, a, "stand", 1);
      set(dd, { spade: 1 }); // stuck in the earth for the next one
      if (i < 2) await $(C.walk(a, L, i ? waiting[1] : waiting[0])), pose(X, a, "stand", i ? -1 : 1);
    }
    await $(C.walk(tall, L, waiting[2]));
    pose(X, tall, "stand", -1);
    set(dd, { heap: 3 });
    // the teacher sets the sapling in
    await $(C.walk(t, L, bx(X, HX - 20)));
    pose(X, t, "hold", 1);
    await $(C.wait(300));
    lowerTree(run, dd);
    await $(C.wait(1100));
    if (P.wind) await hold(X, t, "hold", 600, 1);
    // the earth filled back round its roots
    for (let k = 0; k < 2; k++) {
      await hold(X, t, "pat", 450, 1);
      spray(X, X.box.x + HX, L.y - 6, P.frost);
      set(dd, { heap: 2 - k });
      await hold(X, t, "stand", 250, 1);
    }
    set(dd, { hole: 0, heap: 0, mound: 1 });
    if (P.tie) set(dd, { tie: 1 });
    if (P.leaves) { await hold(X, t, "pat", 500, 1); puff(run, X.box.x + HX, L.y - 4, { n: 8, spread: 20, colour: "#e0701f", dy: -4, ms: 700 }); set(dd, { leaves: 1 }); }
    // water, if any: in the heat the can comes twice
    await $(C.walk(t, L, bx(X, -34)));
    for (let w = 0; w < P.water; w++) {
      const kid = w ? tall : small;
      await $(C.walk(kid, L, bx(X, HX - 24)));
      await hold(X, kid, "pour", 500, 1);
      puff(run, X.box.x + HX - 2, L.y - 12, { n: 9, spread: 14, colour: "#6fb0e8", dy: 14, ms: 700 });
      await hold(X, kid, "pour", 900, 1);
      pose(X, kid, "stand", 1);
      await $(C.walk(kid, L, w ? waiting[2] : waiting[0]));
    }
    // gathered round the new tree, which stands a little steadier
    set(dd, { face: GLAD });
    await Promise.all([
      C.walk(small, L, bx(X, HX - 22)).then((ok) => ok && C.pose(small, F.stand, 1)),
      C.walk(t, L, bx(X, HX - 44)).then((ok) => ok && C.pose(t, F.stand, 1)),
      C.walk(mid, L, bx(X, HX + 28)).then((ok) => ok && C.pose(mid, F.stand, -1)),
      C.walk(tall, L, bx(X, HX + 46)).then((ok) => ok && C.pose(tall, F.stand, -1)),
    ]);
    await $(C.hold([[small, F.cheer, 1], [mid, F.cheer, -1], [tall, F.cheer, -1]], 1100, 1100));
    await $(C.hold([[small, F.stand, 1], [mid, F.stand, -1], [tall, F.stand, -1]], 900, 900));
    await Promise.all([[t, -1], [small, -1], [mid, 1], [tall, 1]].map(([a, d], i) => C.wait(i * 200).then((ok) => ok && goOff(X, a, d))));
  },
  // afternoon: a small ceremony on public ground. A reader with a sheet of
  // paper, a neighbour plants the tree, a child takes a seedling home; every
  // other turn a child reads a poem to the tree.
  town: async (X) => {
    const { C, P, L, run } = X, dd = X.dd;
    set(dd, { hole: 1, heap: 3, spade: 1 });
    const r = actor(X, "reader", { speed: 70 }), nb = actor(X, "neighbour", { speed: 76 }), kid = actor(X, "kid1");
    await Promise.all([
      enter(X, r, -1, bx(X, -28)),
      C.wait(600).then((ok) => ok && enter(X, nb, 1, bx(X, BOX_W - 20))),
    ]);
    await $(C.hold([[r, F.read, 1]], 500, 500));
    set(dd, { tree: "beside", face: UNSURE });
    const reading = safe(async () => {
      for (let i = 0; i < 4; i++) { await hold(X, r, i % 2 ? "read" : "read2", 600, 1); }
    });
    await $(C.walk(nb, L, bx(X, HX + 22)));
    pose(X, nb, "hold", -1);
    await $(C.wait(500));
    set(dd, { spade: 0 });
    lowerTree(run, dd);
    await $(C.wait(1100));
    if (P.wind) await hold(X, nb, "hold", 500, -1);
    await hold(X, nb, "pat", 700, -1);
    spray(X, X.box.x + HX, L.y - 6, P.frost);
    set(dd, { heap: 1 });
    await hold(X, nb, "pat", 700, -1);
    set(dd, { hole: 0, heap: 0, mound: 1, leaves: P.leaves ? 1 : 0, tie: P.tie ? 1 : 0 });
    if (P.leaves) puff(run, X.box.x + HX, L.y - 4, { n: 8, spread: 20, colour: "#e0701f", dy: -4, ms: 700 });
    await reading;
    pose(X, r, "stand", 1);
    set(dd, { face: CALM });
    for (let w = 0; w < P.water; w++) {
      await $(C.walk(nb, L, bx(X, HX + 24)));
      await hold(X, nb, "pour", 500, -1);
      puff(run, X.box.x + HX + 2, L.y - 16, { n: 8, spread: 14, colour: "#6fb0e8", dy: 14, ms: 700 });
      await hold(X, nb, "pour", 700, -1);
      pose(X, nb, "stand", -1);
      if (w + 1 < P.water) await $(C.wait(600));
    }
    // a seedling in a small pot, handed to a child
    await enter(X, kid, 1, bx(X, HX + 44));
    pose(X, nb, "pot", 1);
    await $(C.walk(nb, L, bx(X, HX + 26)));
    pose(X, nb, "pot", 1);
    await $(C.wait(700));
    pose(X, nb, "stand", 1);
    pose(X, kid, "pot", -1);
    await $(C.wait(900));
    set(dd, { face: GLAD });
    if (X.seq % 2) {
      // one small beat: the child reads a poem to the tree
      kid.carry = null;
      pose(X, kid, "read", -1);
      await $(C.wait(500));
      for (let i = 0; i < 3; i++) await hold(X, kid, i % 2 ? "read" : "read2", 500, -1);
      pose(X, kid, "pot", -1);
      await $(C.wait(400));
    }
    kid.carry = F.carry0;
    await $(C.walk(kid, L, L.x1));
    await $(C.exit(kid, 1));
    await Promise.all([goOff(X, r, -1), C.wait(500).then((ok) => ok && goOff(X, nb, 1))]);
  },
  // dusk: the seedling planted by a doorstep, under the lamp
  doorstep: async (X) => {
    const { C, P, L, run } = X, dd = X.dd;
    const kid = actor(X, "kid1", { speed: 70 }), g = actor(X, "grownup", { speed: 68 });
    kid.carry = F.carry0;
    await $(C.drop(kid, L, L.x1, -1));
    const spot = bx(X, DOOR_SEED + 20);
    await Promise.all([$(C.walk(kid, L, spot)), C.wait(500).then(async (ok) => { if (!ok) return; await $(C.drop(g, L, L.x1, -1)); await $(C.walk(g, L, spot + 24)); pose(X, g, "stand", -1); })]);
    pose(X, kid, "pot", -1);
    await $(C.wait(700));
    // the grown-up digs a small hole, the child sets the seedling in
    kid.carry = null;
    await $(C.walk(kid, L, spot + 34));
    pose(X, kid, "pot", -1);
    const dig = bx(X, DOOR_SEED + 18);
    await $(C.walk(g, L, dig));
    for (let k = 0; k < P.strokes; k++) {
      await hold(X, g, "dig1", 250, -1);
      await hold(X, g, "dig2", 300, -1);
      if (P.frost) spray(X, X.box.x + DOOR_SEED, L.y - 3, true);
      await hold(X, g, "dig3", 320, -1);
      spray(X, X.box.x + DOOR_SEED, L.y - 10, false);
      set(dd, { hole: 1 });
    }
    await $(C.walk(g, L, spot + 40));
    pose(X, g, "stand", -1);
    await $(C.walk(kid, L, bx(X, DOOR_SEED + 14)));
    await hold(X, kid, "pat", 500, -1);
    set(dd, { seed: 1 });
    await hold(X, kid, "pat", 600, -1);
    set(dd, { seed: 2, hole: 0, leaves: P.leaves ? 1 : 0 });
    spray(X, X.box.x + DOOR_SEED, L.y - 4, P.frost);
    if (P.wind) await hold(X, kid, "hold", 800, -1);
    for (let w = 0; w < P.water; w++) {
      await hold(X, kid, "pour", 450, -1);
      puff(run, X.box.x + DOOR_SEED + 4, L.y - 8, { n: 8, spread: 12, colour: "#6fb0e8", dy: 10, ms: 700 });
      await hold(X, kid, "pour", 800, -1);
      if (w + 1 < P.water) await hold(X, kid, "stand", 500, -1);
    }
    await hold(X, kid, "stand", 300, -1);
    await $(C.hold([[kid, F.cheer, -1], [g, F.stand, -1]], 1000, 1000));
    await hold(X, g, "stand", 800, -1);
    await Promise.all([goOff(X, kid, 1), C.wait(500).then((ok) => ok && goOff(X, g, 1))]);
  },
};

// Night and dawn: the new tree alone with its mound; a bird tries the top twig,
// flies off and tries again.
async function alone(X) {
  const { run, P, ctx } = X, S = X.S, dd = X.dd;
  set(dd, { tree: "in", face: ctx.phase === "dawn" ? CALM : ASLEEP, mound: 1, leaves: P.leaves ? 1 : 0, tie: P.tie ? 1 : 0, can: P.hot ? 1 : 0 });
  if (!(await run.sleep(2500))) return;
  const top = BOX_H - S.sapling.h + PLANT_Y;
  const px = HX - S.bird.w / 2 - 2, py = top - S.bird.h + 8;
  const bird = () => { const b = firstBox(dd); return b && b.el.querySelector('[data-k="bird"]'); };
  const fly = async (from, to, ms, frames = [2, 3], keep) => {
    const b = firstBox(dd);
    if (!b) return false;
    let el = bird();
    if (!el) {
      el = frameEl(S.bird, 2, 0, 0, { attrs: 'data-k="bird" data-sf-bird="1"' });
      b.el.appendChild(el);
    }
    el.style.transform = `translate(${to[0]}px, ${to[1]}px)`;
    run.fx(el, [{ transform: `translate(${from[0]}px, ${from[1]}px)` }, { transform: `translate(${(from[0] + to[0]) / 2}px, ${Math.min(from[1], to[1]) - 10}px)` }, { transform: `translate(${to[0]}px, ${to[1]}px)` }], { duration: ms, easing: "ease-in-out" });
    for (let t = 0, i = 0; t < ms; t += 140, i++) {
      setFrame(bird(), S.bird, frames[i % frames.length]);
      if (!(await run.sleep(140))) return false;
    }
    if (!keep) el.remove();
    return true;
  };
  const twig = async (frames, ms) => {
    for (const f of frames) { const el = bird(); if (el) setFrame(el, S.bird, f); if (!(await run.sleep(ms))) return false; }
    return true;
  };
  // first try: the twig gives, the bird flutters up and off
  if (!(await fly([BOX_W - 6, 2], [px, py], 1500, [2, 3], true))) return;
  if (!(await twig([0, 0], 300))) return;
  const t = inDeco(dd, "drop");
  if (t) run.fx(t, [{ transform: "translateY(0)" }, { transform: "translateY(3px)" }, { transform: "translateY(0)" }], { duration: 500 });
  if (!(await twig([1], 250))) return;
  if (!(await fly([px, py], [px + 26, py - 4], 900, [2, 3], true))) return;
  if (!(await twig([0, 1, 0], 500))) return;
  // the second try holds
  if (!(await fly([px + 26, py - 4], [px, py], 900, [2, 3], true))) return;
  if (ctx.phase === "dawn") {
    set(dd, { face: GLAD });
    const b = firstBox(dd);
    if (b) {
      const el = frameEl(S.bird, 0, px, py, { attrs: 'data-k="bird" data-sf-bird="1"' });
      b.el.appendChild(el);
    }
  }
  if (!(await twig([0, 1, 0, 1, 0], 800))) return;
  if (!(await fly([px, py], [-6, 0], 1600, [2, 3]))) return;
  await run.sleep(1500);
}

// No card to stand on: the scene's people along the bottom of the screen.
const STROLL = { school: ["teacher", "kid0", "kid2"], town: ["reader", "kid1"], doorstep: ["grownup", "kid1"] };
function stroll(run, X0) {
  return castPass(run, { side: X0.d, legs: null }, async (C) => {
    const X = { ...X0, C };
    await Promise.all(STROLL[X.P.scene].map((k, i) => C.wait(i * 900).then((ok) => {
      if (!ok) return false;
      const a = actor(X, k, { speed: 52 });
      if (k === "kid1") a.carry = F.carry0;
      if (k === "kid2") { a.carry = F.hold; wearFrame(a.el, X.S.sapling, a.w / 2 - 2, a.h - X.S.sapling.h - 6, "tree", UNSURE); }
      return C.stroll(a, X0.d, 12000);
    })));
  });
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), st = run.ab || (run.ab = { seq: 0, last: null });
  const seq = st.seq++, P = plan(ctx), look = LOOKS.of(ctx), d = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const pass = DECOR.forPass(run.owner), own = ownCard(run);
  const pick = (w) => pickCard(pass, w, { own, room: 66, spot: { w: BOX_W, up: BOX_H } });
  // the same card again while it still fits
  const again = st.last ? pickCard(pass.filter((c) => c.el === st.last), 200, { own, room: 66 }) : null;
  const card = again || pick(300) || pick(230) || pick(150);
  const X0 = { run, S, ctx, P, look, d, seq };
  if (!card) {
    if (P.scene === "alone") {
      await flyby(run, { sprite: S.bird, name: "bird", dir: d, ms: 7000, frames: [2, 3] });
    } else await stroll(run, X0);
    return run.sleep(1200);
  }
  st.last = card.el;
  const dd = planting(run, card, P, P.scene === "doorstep" ? { door: 1 } : {});
  try {
    const box = await (async () => { for (let i = 0; i < 10 && !firstBox(dd); i++) if (!(await run.sleep(100))) return null; return firstBox(dd); })();
    if (!box) return;
    const X = { ...X0, dd, box };
    if (P.scene === "alone") await alone(X);
    else {
      const L = cardLeg(card, 1, 14);
      await castPass(run, { side: 1, legs: [L], stand: F.stand, jump: F.jump }, (C) => SCENES[P.scene]({ ...X, C, L }));
    }
    await run.sleep(1500);
  } finally {
    if (!dd.dead) DECOR.retire(dd);
  }
}

defineSeason({
  id: "arbor-day-us",
  name: "Arbor Day",
  since: "0.3.4",
  aka: ["National Arbor Day"],
  cultures: ["usa"],
  date: DATE.nthWeekday(4, 5, -1),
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
  internals: { ART, sprites, PEOPLE, HT, SHEETS, POSES, F, SAPLING, SCENE_OF, sceneOf, plan, BOX_W, BOX_H, HX },
});
