// barbaratag-de: Barbaratag, 4 December (one day): bare cherry twigs are cut in the cold garden and stood in a vase of water by a window; they get a name tag each, the vase is topped up at dusk, and at night one bud swells a little; no blossom (that is Christmas Eve, twenty days on)
//
// One day, no lead-up and no afterglow. plan(ctx) picks the scene by the time
// of day:
//   ready  (small hours)     the bare tree in the dark garden; somebody fills
//                            the empty vase with water.
//   cut    (dawn, morning)   three twigs are cut from the tree, carried to the
//                            window and stood in the vase, one by one (what is
//                            in the vase is kept for the date; later sequences
//                            only look and straighten them).
//   tag    (afternoon)       a small tag, with nothing written on it, is hung
//                            on each twig.
//   water  (dusk)            the vase is topped up from a jug (the show's own).
//   sill   (night)           somebody stands by the dark window; one bud
//                            swells a little.
// The window shows the real weather outside the glass (sky by time and
// family, falling rain or snow, snow on the outer ledge) and a steady warm
// glow inside when lamps are lit. The one at the tree wears the weather's
// look; at the window it is indoors. No cards: the same person walks along
// the bottom edge with the vase or the twigs in hand. The saint and the
// legend are not drawn.

// ---- art
const BT_PAL = {
  ...PAL,
  // wood and room
  F: "#8a5a32", G: "#b9824a", S: "#dca96b", W: "#d9b48c", V: "#c59a72", R: "#b4453a", Q: "#8c2f29",
  // bark and buds: by day dark on the pale glass, at night lit from the room
  H: "#5d3620", h: "#7a4a2c", B: "#a4532f", I: "#c48a5c", i: "#d9a675", J: "#d0784a",
  // the tree (no outline): bark that shows on a light card and a dark one
  O: "#7a4a2c", X: "#4e2f1c", D: "#b05a36", Y: "#8f8a4e", y: "#6d5a3a",
  // glass, water, tag
  E: "#3f6f8c", A: "#d4edf8", T: "#5ba6d6", t: "#86c4e8", P: "#d8a85f", p: "#9c6f35",
  // the one at work
  C: "#3f7a5a", c: "#2e5c43", L: "#4a4f66", K: "#3b2a1e", N: "#6b4a2f", M: "#c2573f", Z: "#c3ccd6", z: "#6d7884", U: "#6f8fae",
};
const rowsOf = (g) => g.map((r) => r.join(""));
const drawAll = (g, pts, ch) => { for (let i = 1; i < pts.length; i++) line(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], ch); };

// The window with its bit of wall, 30 x 30: a wooden frame, one upright and one top bar (both clear of the twigs), two tied curtains, a broad sill. The panes are clear: the sky lies behind them.
const WIN_W = 30, WIN_H = 30, PANE = { x: 2, y: 2, w: 26, h: 18 };
function windowArt() {
  const g = grid(WIN_W, WIN_H), [P, H, V] = pen(g);
  H(0, 29, 0, "G"); H(0, 29, 1, "F");
  for (const x of [0, 29]) V(x, 0, 19, "F");
  for (const x of [1, 28]) V(x, 1, 19, "G");
  V(21, 2, 19, "G");
  // curtains: straight at the top, drawn in by a band, falling again
  for (let y = 2; y <= 19; y++) {
    const w = y < 6 ? 3 : y < 11 ? 2 : y < 15 ? 1 : 2;
    for (let k = 0; k < w; k++) { P(2 + k, y, k === 1 ? "Q" : "R"); P(27 - k, y, k === 1 ? "Q" : "R"); }
  }
  P(2, 14, "y"); P(27, 14, "y");
  H(0, 29, 20, "S"); H(0, 29, 21, "S"); H(1, 28, 22, "F");
  for (let y = 23; y < WIN_H; y++) H(1, 28, y, y % 3 === 0 ? "V" : "W");
  return rowsOf(g);
}

// The sky behind the panes, 22 x 16. Frames: by look (SKY) without and with snow lying on the outer ledge.
const SKY = ["dawn", "day", "dusk", "night", "grey", "greyDark", "fog", "fogDark", "partly", "stars"];
const SKY_PAL = {
  ...PAL,
  a: "#f2cdb6", b: "#bfe0f4", c: "#e7a878", d: "#27355a", e: "#aebccb", f: "#3a475c", g: "#dde3e8", h: "#525d6c", j: "#f6fbff", m: "#eef2c8",
};
function skyArt() {
  const base = { dawn: "a", day: "b", dusk: "c", night: "d", grey: "e", greyDark: "f", fog: "g", fogDark: "h", partly: "b", stars: "d" };
  const out = [];
  for (const snow of [0, 1]) for (const k of SKY) {
    const g = grid(PANE.w, PANE.h), [P, H] = pen(g);
    for (let y = 0; y < PANE.h; y++) H(0, PANE.w - 1, y, base[k]);
    if (k === "partly") { H(12, 17, 2, "j"); H(10, 19, 3, "j"); H(3, 6, 8, "j"); H(2, 8, 9, "j"); }
    if (k === "stars") { for (const [x, y] of [[4, 2], [13, 4], [18, 1], [9, 9], [20, 11]]) P(x, y, "m"); }
    if (snow) { H(0, PANE.w - 1, PANE.h - 1, "j"); H(1, 7, PANE.h - 2, "j"); H(13, 19, PANE.h - 2, "j"); }
    out.push(rowsOf(g));
  }
  return out;
}
const skyFrame = (look, snow) => SKY.indexOf(look) + (snow ? SKY.length : 0);
// Rain streaks or flakes, 22 x 32: two halves alike, so sliding it down by one half loops without a jump.
function fallArt(kind) {
  const g = grid(PANE.w, PANE.h * 2), [P] = pen(g);
  const at = kind === "snow" ? [[2, 1], [8, 5], [15, 2], [20, 7], [5, 11], [12, 13], [18, 12]] : [[2, 1], [7, 6], [12, 2], [17, 9], [21, 3], [4, 11], [14, 12]];
  for (const half of [0, PANE.h]) for (const [x, y] of at) {
    if (kind === "snow") P(x, y + half, "j");
    else { P(x, y + half, "r"); P(x, y + half + 1, "r"); if (kind === "slant") P(x - 1, y + half + 2, "r"); else P(x, y + half + 2, "r"); }
  }
  return rowsOf(g);
}
const FALL_PAL = { ...PAL, j: "#ffffff", r: "#4f7fb0" };

// The glass vase on the sill (drawn on the window's own grid). Frames: empty, water a finger low, full.
const VASE_AT = { x: 11 }; // the neck's middle column
function vaseArt(water) {
  const g = grid(WIN_W, WIN_H), [P, H] = pen(g);
  H(9, 13, 12, "E"); P(10, 13, "E"); P(12, 13, "E"); P(9, 14, "E"); P(13, 14, "E");
  for (let y = 15; y <= 18; y++) { P(8, y, "E"); P(14, y, "E"); }
  H(9, 13, 19, "E");
  P(11, 13, "A"); H(10, 12, 14, "A");
  for (let y = 15; y <= 18; y++) H(9, 13, y, "A");
  if (water) {
    const top = water === 2 ? 15 : 17;
    for (let y = top; y <= 18; y++) H(9, 13, y, "T");
    H(9, 13, top, "t");
  }
  return rowsOf(g);
}

// The twigs: three slim shoots fan out of the vase neck, each with a few brown buds close along the wood and one at its end. Cherry, not antlers: nearly upright, uneven, one line each.
const TWIGS = [
  { stem: [[12, 18], [11, 14], [10, 12], [7, 9], [6, 6], [6, 4]], buds: [[5, 8], [8, 9], [7, 5], [6, 3]], tag: [3, 12], thread: [[6, 9], [5, 10], [5, 11]] },
  { stem: [[10, 18], [11, 13], [11, 9], [12, 6], [12, 3]], buds: [[10, 7], [13, 5], [11, 3], [12, 2]], tag: [7, 7], thread: [[11, 6], [10, 6]] },
  { stem: [[11, 17], [12, 12], [14, 10], [17, 8], [18, 5]], buds: [[14, 9], [16, 7], [19, 6], [18, 4]], tag: [15, 12], thread: [[16, 9], [17, 10], [17, 11]] },
];
const BUD_AT = [13, 11]; // the one bud that swells at night (on the third twig)
function twigArt(n, bud, lit) {
  const g = grid(WIN_W, WIN_H), [P] = pen(g), bark = lit ? "I" : "H", brown = lit ? "J" : "B";
  for (const t of TWIGS.slice(0, n)) {
    drawAll(g, t.stem, bark);
    for (const [x, y] of t.buds) P(x, y, brown);
    // the slanted cut at the foot of the stem, seen in the water
    const [x, y] = t.stem[0];
    P(x + 1, y - 1, lit ? "i" : "h");
  }
  if (n === 3) {
    const [x, y] = BUD_AT;
    P(x, y, brown);
    if (bud) { P(x + 1, y, brown); P(x, y - 1, lit ? "i" : "h"); P(x + 1, y - 1, brown); }
  }
  return rowsOf(g);
}
const TWIG_FRAMES = [];
for (const lit of [0, 1]) for (const bud of [0, 1]) for (let n = 0; n <= 3; n++) TWIG_FRAMES.push(twigArt(n, bud, lit));
const twigFrame = (n, bud, lit) => n + 4 * bud + 8 * (lit ? 1 : 0);
// The name tags, one per twig: a flat strip of brown paper on a red thread, with its hole; nothing is written on them.
function tagArt(n) {
  const g = grid(WIN_W, WIN_H), [P, H] = pen(g);
  for (const t of TWIGS.slice(0, n)) {
    const [x, y] = t.tag;
    for (const [a, b] of t.thread) P(a, b, "M");
    H(x + 1, x + 3, y, "P"); H(x, x + 3, y + 1, "P"); P(x + 1, y + 1, "p"); H(x + 1, x + 3, y + 2, "p");
  }
  return rowsOf(g);
}

// The cherry tree, 26 x 30, bare: a stout trunk, three thick boughs and short shoots with buds, on a patch of garden ground. Frames: 0-3 twigs cut (of the three on its right side), then the same with snow lying. No outline ring: the shoots stay thin.
const TREE_W = 26, TREE_H = 30;
const BOUGHS = [[[11, 18], [7, 14], [4, 9]], [[11, 17], [11, 10], [10, 5]], [[12, 18], [15, 13], [17, 8]]];
const SHOOTS = [[[4, 9], [2, 4]], [[4, 9], [6, 4]], [[7, 14], [3, 14], [1, 12]], [[10, 5], [9, 1]], [[10, 5], [13, 2]], [[11, 10], [7, 7], [7, 5]], [[17, 8], [16, 3]], [[17, 8], [21, 5], [22, 3]]];
const CUTS = [[[14, 15], [18, 13], [20, 9]], [[13, 20], [18, 19], [23, 16]], [[15, 13], [20, 12], [24, 11]]];
function treeArt(cut, snow) {
  const g = grid(TREE_W, TREE_H), [P, H, V] = pen(g);
  for (const b of BOUGHS) { drawAll(g, b, "O"); drawAll(g, b.map(([x, y]) => [x + 1, y]), "X"); }
  for (const b of SHOOTS) drawAll(g, b, "O");
  for (let y = 18; y <= 27; y++) { H(10, 12, y, "O"); P(13, y, "X"); }
  V(10, 20, 26, "D");
  H(9, 14, 27, "X"); H(5, 19, 28, "Y"); H(3, 21, 29, "y");
  for (const x of [6, 8, 16, 18]) P(x, 27, "Y");
  for (const [x, y] of [[2, 3], [6, 3], [1, 11], [9, 0], [13, 1], [7, 4], [16, 2], [22, 2], [5, 6], [15, 5], [9, 8], [3, 7]]) P(x, y, "D");
  CUTS.forEach((t, i) => {
    if (i < cut) { P(t[0][0], t[0][1], "i"); return; } // the pale stub where it was cut
    drawAll(g, t, "O");
    const [x, y] = t[t.length - 1];
    P(x + 1, y - 1, "D"); P(t[1][0], t[1][1] - 1, "D");
  });
  if (snow) { for (let x = 0; x < TREE_W; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y > 0 && y < 27) { P(x, y - 1, "g"); if (y > 7 && x % 2) P(x, y - 2, "g"); } } H(4, 9, 28, "g"); H(14, 20, 28, "g"); H(5, 8, 27, "g"); H(15, 18, 27, "g"); }
  return rowsOf(g);
}
const TREE_FRAMES = [];
for (const snow of [0, 1]) for (let cut = 0; cut <= 3; cut++) TREE_FRAMES.push(treeArt(cut, snow));
const treeFrame = (cut, snow) => cut + (snow ? 4 : 0);

// The one who cuts and carries, 16 x 22, facing right: brown hair, a green jumper, a red scarf, boots.
// Frames: walk 0-3, jump 4, stand 5, reach 6 (shears open), snip 7 (shears shut), place 8 (the hand held out low), up 9 (the hand up at a twig), carry 10-13 (walking with the hands before it).
function folkArt() {
  const LEGS = [[[4, 7], [3, 8], [3, 4, 8, 9]], [[5, 6], [5, 6], [5, 6, 7]], [[4, 7], [4, 8], [4, 5, 8, 9]], [[5, 6], [5, 6], [4, 5, 6]], [[4, 7], [3, 8], []], [[4, 7], [4, 7], [3, 4, 7, 8]]];
  const mk = (leg, arm) => {
    const g = grid(16, 22), [P, H, V] = pen(g);
    H(4, 7, 0, "N"); H(3, 8, 1, "N"); H(3, 4, 2, "N"); H(5, 8, 2, "s"); H(3, 4, 3, "N"); H(5, 8, 3, "s"); P(7, 3, "k"); P(3, 4, "N"); H(4, 8, 4, "s"); H(5, 7, 5, "s");
    H(3, 8, 6, "M"); P(3, 7, "M"); P(3, 8, "M");
    for (let y = 7; y <= 14; y++) H(3, 8, y, "C");
    V(3, 9, 14, "c"); H(3, 8, 14, "c");
    for (let y = 15; y <= 16; y++) H(3, 8, y, "L");
    for (let i = 0; i < 2; i++) for (const x of LEGS[leg][i]) { P(x, 17 + 2 * i, "L"); P(x, 18 + 2 * i, "L"); }
    for (const x of LEGS[leg][2]) P(x, 21, "K");
    if (arm === "down") { V(6, 8, 12, "c"); P(6, 13, "s"); }
    if (arm === "reach" || arm === "snip") {
      H(7, 10, 8, "c"); P(11, 8, "s");
      if (arm === "reach") { P(12, 7, "Z"); P(13, 6, "Z"); P(12, 9, "Z"); P(13, 10, "Z"); P(12, 8, "z"); }
      else { H(12, 14, 8, "Z"); P(12, 7, "z"); P(12, 9, "z"); }
    }
    if (arm === "place") { P(6, 8, "c"); P(7, 9, "c"); H(8, 12, 10, "c"); P(13, 10, "s"); }
    if (arm === "up") { P(6, 8, "c"); P(7, 8, "c"); P(8, 7, "c"); P(9, 6, "c"); P(10, 5, "c"); P(11, 4, "s"); }
    if (arm === "carry") { V(6, 8, 10, "c"); H(7, 8, 11, "c"); P(9, 11, "s"); }
    return rowsOf(g);
  };
  return [...[0, 1, 2, 3].map((i) => mk(i, "down")), mk(4, "down"), mk(5, "down"), mk(5, "reach"), mk(5, "snip"), mk(5, "place"), mk(5, "up"), ...[0, 1, 2, 3].map((i) => mk(i, "carry"))];
}
const F = { jump: 4, stand: 5, reach: 6, snip: 7, place: 8, up: 9, carry: 10 };

// Things in the hands. The bunch of cut twigs, 9 x 12, with 1-3 twigs.
const BUNCH = [1, 2, 3].map((n) => {
  const g = grid(9, 12);
  const T = [[[4, 11], [4, 5], [3, 3], [3, 0]], [[4, 9], [8, 4], [8, 2]], [[4, 9], [0, 5], [0, 3]]];
  T.slice(0, n).forEach((t) => drawAll(g, t, "H"));
  [[[2, 2], [5, 6]], [[7, 4]], [[1, 4]]].slice(0, n).forEach((l) => l.forEach(([x, y]) => px(g, x, y, "B")));
  return rowsOf(g);
});
// The vase carried (no cards): empty, or with its three bare twigs.
const HELD = [false, true].map((twigs) => {
  const g = grid(11, 16), [P, H] = pen(g);
  H(3, 7, 9, "E"); H(2, 8, 10, "E"); for (let y = 11; y <= 14; y++) { P(1, y, "E"); P(9, y, "E"); H(2, 8, y, y > 11 ? "T" : "A"); } H(2, 8, 15, "E");
  if (twigs) {
    drawAll(g, [[5, 14], [5, 9], [3, 5], [2, 1]], "H"); drawAll(g, [[4, 14], [5, 9], [5, 4], [6, 0]], "H"); drawAll(g, [[6, 14], [6, 9], [8, 6], [9, 3]], "H");
    for (const [x, y] of [[1, 2], [4, 5], [2, 0], [4, 3], [6, 5], [7, 0], [7, 6], [10, 3], [9, 2]]) P(x, y, "B");
  }
  return rowsOf(g);
});
// A water jug, 9 x 8: upright, and tipped to pour.
const JUG = [
  ["..UUUUU..", "..U...UU.", "..UUUUU.U", ".UUUUUUUU", ".UUUUUUU.", ".UUUUUU..", "..UUUUU..", "........."],
  [".........", "...UU....", "..UUUUUU.", ".UUUUUUU.", "UUUUUUUUv", ".UUUUUUvv", "...UUU..v", "........v"],
];

const nk = (frames) => ({ frames, pal: BT_PAL });
const FOLK = folkArt();
const ART = {
  window: nk([windowArt()]),
  sky: { frames: skyArt(), pal: SKY_PAL, ring: false },
  rain: { frames: [fallArt("rain")], pal: FALL_PAL, ring: false },
  slant: { frames: [fallArt("slant")], pal: FALL_PAL, ring: false },
  flakes: { frames: [fallArt("snow")], pal: FALL_PAL, ring: false },
  vase: { frames: [0, 1, 2].map(vaseArt), pal: BT_PAL, ring: false },
  twigs: { frames: TWIG_FRAMES, pal: BT_PAL, ring: false },
  tags: { frames: [0, 1, 2, 3].map(tagArt), pal: BT_PAL, ring: false },
  tree: { frames: TREE_FRAMES, pal: BT_PAL, ring: false },
  folk: nk(FOLK),
  folkSnow: { frames: snowTop(FOLK, { rel: true }), pal: BT_PAL, ring: false },
  folkShades: { frames: shadesOn(FOLK, shadesAt([], true)), pal: BT_PAL, ring: false },
  bunch: { frames: BUNCH, pal: BT_PAL, ring: false },
  held: { frames: HELD, pal: BT_PAL, ring: false },
  jug: nk(JUG),
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
const SCENES = ["ready", "cut", "tag", "water", "sill"];
const BY_CELL = ["ready", "cut", "cut", "tag", "water", "sill"];
// The sky behind the glass: the weather now, then the time of day.
function skyOf(ctx) {
  const f = ctx.family, ph = ctx.phase, dark = ph === "night";
  if (f === "fog") return dark ? "fogDark" : "fog";
  if (f === "rain" || f === "storm" || f === "snow" || f === "cloudy" || f === "exceptional") return dark || f === "storm" ? "greyDark" : "grey";
  if (dark) return "stars";
  if (ph === "dawn" || ph === "dusk") return ph;
  return f === "partly" ? "partly" : "day";
}
const DARK_SKY = ["night", "stars", "greyDark", "fogDark"];
const fallOf = (ctx) => (ctx.family === "snow" ? "flakes" : ctx.family === "rain" || ctx.family === "storm" ? (windOf(ctx) >= 2 ? "slant" : "rain") : null);
// seen: what the date has seen (placed: twigs stood in the vase; hung: tags on them; watered; swelled)
function plan(ctx, seen = {}) {
  const scene = BY_CELL[cell(ctx)], placed = seen.placed || 0, sky = skyOf(ctx);
  const v = {
    ready: { twigs: 0, tags: 0, water: seen.filled ? 2 : 0 },
    cut: { twigs: placed, tags: 0, water: 2 },
    tag: { twigs: 3, tags: seen.hung || 0, water: 2 },
    water: { twigs: 3, tags: 3, water: seen.watered ? 2 : 1 },
    sill: { twigs: 3, tags: 3, water: 2 },
  }[scene];
  return {
    scene, ...v, bud: scene === "sill" && seen.swelled ? 1 : 0,
    tree: scene === "ready" || scene === "cut", cutDone: scene === "cut" ? placed : 0,
    sky, lit: DARK_SKY.includes(sky), snow: ctx.family === "snow", fall: fallOf(ctx), lamp: lampsLit(ctx), wind: windOf(ctx) >= 2,
    indoors: !(scene === "cut" && placed < 3),
  };
}

// ---- the window and the tree (two decorations on one card, for the window of play)
const sizeOf = (sp) => ({ w: sp.w, h: sp.h });
// Frame f of a layer drawn on the window's own grid (the frame sprite has a 1 px ring, the layers none).
const layer = (sp, f, flip, attrs) => frameHtml(sp, f, 2, 2, { flip, attrs });
// The window's picture for the data d in a box as wide as the frame sprite.
function windowHtml(d) {
  const S = sprites(), flip = !!d.flip, w = S.window.w;
  const pane = { x: flip ? w - (PANE.x + 1 + PANE.w) * 2 : (PANE.x + 1) * 2, y: (PANE.y + 1) * 2 };
  const fall = d.fall ? `<div data-pane style="position:absolute;left:${pane.x}px;top:${pane.y}px;width:${PANE.w * 2}px;height:${PANE.h * 2}px;overflow:hidden">${imgHtml(S[d.fall], 0, -PANE.h * 2, { attrs: `data-fall="${d.fall}"` })}</div>` : "";
  const vx = (VASE_AT.x + 1) * 2, glowX = flip ? w - vx : vx;
  return frameHtml(S.sky, skyFrame(d.sky, d.snow), pane.x, pane.y, { flip, attrs: `data-sky="${d.sky}"` }) + fall +
    (d.lamp ? steadyGlowHtml(52, glowX, 34, { opacity: 0.7, attrs: "data-glow" }) : "") +
    frameHtml(S.window, 0, 0, 0, { flip, attrs: "data-window" }) +
    layer(S.vase, d.water, flip, `data-vase="${d.water}"`) +
    layer(S.twigs, twigFrame(d.twigs, d.bud, d.lit), flip, `data-twigs="${d.twigs}" data-bud="${d.bud}"`) +
    layer(S.tags, d.tags, flip, `data-tags="${d.tags}"`);
}
const winData = (p) => ({ sky: p.sky, snow: p.snow, fall: p.fall, lamp: p.lamp, lit: p.lit, water: p.water, twigs: p.twigs, tags: p.tags, bud: p.bud });
// Change fields of the window's data, drawing anew only when one differs.
function setWin(st, data) {
  const d = st.win;
  if (!d || d.dead) return;
  if (Object.keys(data).every((k) => d.data[k] === data[k])) return;
  Object.assign(d.data, data);
  DECOR.redraw(d);
}
const setTree = (st, data) => { const d = st.tree; if (d && !d.dead && !Object.keys(data).every((k) => d.data[k] === data[k])) { Object.assign(d.data, data); DECOR.redraw(d); } };

function windowOn(run, st, card, p) {
  const S = sprites();
  if (st.win && !st.win.dead && st.win.data.card === card.el) return setWin(st, winData(p));
  st.win = run.decorate({
    id: "barbara-window", zone: "centre-top", at: st.at, ...sizeOf(S.window), inset: 34, sink: 2,
    data: { card: card.el, flip: false, ...winData(p) },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    grow: (b) => settleIn(run, b),
    draw(box) {
      box.el.innerHTML = windowHtml(box.data);
      const fall = box.el.querySelector("[data-fall]");
      if (fall) run.fx(fall, [{ transform: "translateY(0px)" }, { transform: `translateY(${PANE.h * 2}px)` }], { duration: box.data.fall === "flakes" ? 3200 : 700, iterations: Infinity, easing: "linear" });
    },
  });
}
function treeOn(run, st, card, p) {
  const S = sprites();
  if (st.tree && !st.tree.dead && st.tree.data.card === card.el) return setTree(st, { cut: p.cutDone, snow: p.snow, wind: p.wind });
  st.tree = run.decorate({
    id: "barbara-tree", zone: "centre-top", at: st.at > 0.5 ? st.at - 0.42 : st.at + 0.42, ...sizeOf(S.tree), inset: 6, sink: 2,
    follow: st.win, reach: turnReach(S.tree.w, S.tree.h, [-3, 3]),
    data: { card: card.el, cut: p.cutDone, snow: p.snow, wind: p.wind },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    grow: (b) => settleIn(run, b),
    draw(box) {
      const d = box.data;
      box.el.innerHTML = frameHtml(S.tree, treeFrame(d.cut, d.snow), 0, 0, { attrs: `data-tree="${d.cut}"`, foot: true });
      if (d.wind) run.fx(box.el.firstElementChild, [{ transform: "rotate(-2deg)" }, { transform: "rotate(2deg)" }], { duration: 1400, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
    },
  });
}
function retireTree(st) {
  const d = st.tree;
  st.tree = null;
  if (d && !d.dead) DECOR.retire(d);
}
// The card the window stands on: kept while it is measured, else the widest fit for the whole scene.
function homeCard(run, st) {
  const cards = DECOR.forPass(run.owner);
  let c = st.card && cards.find((k) => k.el === st.card);
  if (!c) c = pickCard(cards, 240, { room: 64, tall: 56 }) || pickCard(cards, 170, { room: 64, tall: 56 }) || pickCard(cards, 130, { room: 56 });
  st.card = c ? c.el : null;
  return c || null;
}

// ---- the stage beside the window
// From the drawn boxes: dir (the way the person faces at the window: 1 from its left), where it stands there, at the tree, and where it comes from.
function stageOf(run, st, p, card) {
  const S = sprites(), win = firstBox(st.win);
  if (!win) return null;
  const tree = p.tree ? firstBox(st.tree) : null;
  const mid = win.x + win.w / 2;
  const dir = tree ? (tree.x + tree.w / 2 < mid ? 1 : -1) : mid - card.l > card.r - mid ? 1 : -1;
  const clamp = (x) => Math.min(card.r - 14, Math.max(card.l + 14, x));
  const edge = dir > 0 ? win.x : win.x + win.w;
  const atWin = clamp(edge - dir * 2);
  const atTree = tree ? clamp((dir > 0 ? tree.x + tree.w : tree.x) + dir * 6) : null;
  const back = clamp(atWin - dir * 34);
  const from = clamp((tree ? atTree : atWin) - dir * 70);
  return { dir, atWin, atTree, back, from, far: dir > 0 ? card.l + 14 : card.r - 14, person: S.folk.w };
}

// ---- the person
const PIN = { bunch: [22, 8], held: [20, 10], jug: [20, 14] }; // where each thing hangs on the body (px in its box)
const hold = (a, name, f) => wearFrame(a.el, sprites()[name], PIN[name][0], PIN[name][1], name, f);
const dress = (run, look) => (el) => LOOKS.dress(run, el, look, { umbrella: [-10, -16], strips: { snow: sprites().folkSnow, shades: sprites().folkShades }, glow: 56, mouth: [6, 9] });
const actor = (run, C, look) => C.actor(sprites().folk, "gardener", { name: "gardener", dress: dress(run, look) });
// In view over the first px of the way, out of view over the last.
const FADE = 26;
async function walkOn(C, L, a, x1, speed) {
  const x0 = a.x, d = Math.sign(x1 - x0) || a.d, f = Math.min(FADE, Math.abs(x1 - x0)), xm = x0 + d * f;
  a.x = xm;
  C.pose(a, -1, d);
  if (!(await C.move(a.el, [{ ...C.at(a, x0, a.y), opacity: 0 }, { ...C.at(a, xm, a.y), opacity: 1 }], Math.max(350, (f / speed) * 1000)))) return false;
  return Math.abs(x1 - xm) > 1 ? C.walk(a, L, x1, speed) : true;
}
async function walkOff(C, L, a, x1, speed) {
  const d = Math.sign(x1 - a.x) || a.d, f = Math.min(FADE, Math.abs(x1 - a.x)), xm = x1 - d * f;
  if (Math.abs(xm - a.x) > 1 && !(await C.walk(a, L, xm, speed))) return false;
  C.pose(a, -1, d);
  a.x = x1;
  return C.move(a.el, [{ ...C.at(a, xm, a.y), opacity: 1 }, { ...C.at(a, x1, a.y), opacity: 0 }], Math.max(300, (f / speed) * 1000));
}

// What each scene does once the person has come; each step marks what the date has seen.
const SCENE = {
  async ready(C, a, st, G, D, L, speed) {
    await $(walkOn(C, L, a, G.atWin, speed));
    C.pose(a, F.stand, -G.dir); // a look out at the tree
    await $(C.wait(1800));
    C.pose(a, F.place, G.dir);
    if (!D.st.filled) {
      hold(a, "jug", 1);
      await $(C.wait(700)); setWin(st, { water: 1 });
      await $(C.wait(700)); setWin(st, { water: 2 }); diaryMark(D, "filled");
      await $(C.wait(500)); propDrop(a, "jug");
    } else await $(C.wait(1200));
    C.pose(a, F.stand, G.dir);
    await $(C.wait(2200));
  },
  async cut(C, a, st, G, D, L, speed) {
    let placed = D.st.placed || 0;
    if (placed < 3) {
      await $(walkOn(C, L, a, G.atTree, speed));
      const n = 3 - placed;
      for (let i = 0; i < n; i++) {
        C.pose(a, F.reach, -G.dir); await $(C.wait(600));
        C.pose(a, F.snip, -G.dir); await $(C.wait(300));
        setTree(st, { cut: placed + i + 1 });
        propDrop(a, "bunch"); hold(a, "bunch", i);
        C.pose(a, F.stand, -G.dir); await $(C.wait(450));
      }
      await $(C.walk(a, L, G.atWin, speed));
      LOOKS.inside(a.el); // at the window: indoors
      for (let i = 0; i < n; i++) {
        C.pose(a, F.place, G.dir); await $(C.wait(600));
        setWin(st, { twigs: ++placed }); diaryMark(D, "placed", placed);
        propDrop(a, "bunch"); if (n - i - 1) hold(a, "bunch", n - i - 2);
        C.pose(a, F.stand, G.dir); await $(C.wait(350));
      }
    } else {
      await $(walkOn(C, L, a, G.atWin, speed));
      C.pose(a, F.up, G.dir); await $(C.wait(900));
    }
    await $(C.walk(a, L, G.back, speed)); // a step back to look
    C.pose(a, F.stand, G.dir);
    await $(C.wait(2400));
    LOOKS.inside(a.el, false);
  },
  async tag(C, a, st, G, D, L, speed) {
    await $(walkOn(C, L, a, G.atWin, speed));
    let hung = D.st.hung || 0;
    while (hung < 3) {
      C.pose(a, F.up, G.dir); await $(C.wait(1100));
      setWin(st, { tags: ++hung }); diaryMark(D, "hung", hung);
      C.pose(a, F.stand, G.dir); await $(C.wait(600));
    }
    await $(C.walk(a, L, G.back, speed));
    C.pose(a, F.stand, G.dir);
    await $(C.wait(3000));
  },
  async water(C, a, st, G, D, L, speed) {
    await $(walkOn(C, L, a, G.atWin, speed));
    if (!D.st.watered) {
      C.pose(a, F.place, G.dir);
      hold(a, "jug", 0); await $(C.wait(700));
      propDrop(a, "jug"); hold(a, "jug", 1); await $(C.wait(1100));
      setWin(st, { water: 2 }); diaryMark(D, "watered");
      await $(C.wait(500)); propDrop(a, "jug");
    }
    await $(C.walk(a, L, G.back, speed));
    C.pose(a, F.stand, -G.dir); await $(C.wait(1200));
    C.pose(a, F.stand, G.dir); await $(C.wait(2200));
  },
  async sill(C, a, st, G, D, L, speed) {
    await $(walkOn(C, L, a, G.atWin, speed * 0.8));
    C.pose(a, F.stand, G.dir);
    await $(C.wait(3200));
    if (!D.st.swelled) { setWin(st, { bud: 1 }); diaryMark(D, "swelled"); }
    await $(C.wait(1400));
    await $(C.move(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(2px)" }, { transform: "translateY(0px)" }], 600));
    await $(C.wait(3200));
  },
};

// No cards: along the bottom edge with what the scene is about in its hands; it stops halfway.
function noCards(run, ctx, p, side, look) {
  return castPass(run, { side, legs: null, speed: 55, cycle: 520 }, async (C) => {
    const a = actor(run, C, look), E = edgeLeg(side, Math.ceil(a.w / 2)), mid = innerWidth / 2;
    const speed = Math.max(55, Math.abs(mid - E.x0) / 5);
    const name = p.scene === "cut" ? "bunch" : "held";
    a.carry = F.carry;
    hold(a, name, p.scene === "cut" ? 2 : p.scene === "ready" ? 0 : 1);
    C.place(a, E.x0, E.y, side);
    if (!(await C.walk(a, E, mid, speed))) return;
    C.pose(a, F.carry, side);
    if (!(await C.wait(3500))) return;
    await C.walk(a, E, E.x1, speed);
  });
}

// ---- the story: one sequence per call
async function play(run, ctx) {
  const st = run.bt || (run.bt = { at: Math.random() < 0.5 ? 0.72 : 0.28, card: null, win: null, tree: null });
  const D = diaryOf(run, "barbaraDate"), p = plan(ctx, D.st);
  if (!(await run.settle(1500))) return;
  const card = homeCard(run, st), side = Math.random() < 0.5 ? 1 : -1;
  const look = LOOKS.of(ctx, { indoor: p.indoors });
  if (!card) return noCards(run, ctx, p, side, LOOKS.of(ctx));
  windowOn(run, st, card, p);
  if (p.tree) treeOn(run, st, card, p); else retireTree(st);
  for (let t = 0; t < 1500 && !(firstBox(st.win) && (!p.tree || firstBox(st.tree))); t += 100) if (!(await run.sleep(100))) return;
  const G = stageOf(run, st, p, card);
  if (!G) return noCards(run, ctx, p, side, LOOKS.of(ctx));
  setWin(st, { flip: G.dir < 0 });
  const k = look.hurry ? LOOKS.HURRY : 1, speed = 55 * k;
  const L = cardLeg(card, G.dir);
  await castPass(run, { side: G.dir, legs: [L], speed, cycle: 520 / k, stand: F.stand }, async (C) => {
    const a = actor(run, C, look);
    a.el.style.opacity = "0";
    C.place(a, G.from, L.y, G.dir);
    await SCENE[p.scene](C, a, st, G, D, L, speed);
    await $(walkOff(C, L, a, G.far, speed));
  });
}

defineSeason({
  id: "barbaratag-de",
  name: "Barbaratag",
  aka: ["Barbarazweige"],
  since: "0.3.4",
  cultures: ["germany"],
  date: DATE.fixed(12, 4),
  region: "nationwide",
  // One day: the twigs are cut and stood in water; the flowering belongs to Christmas.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the one with the twigs", select: '[data-sf-actor="gardener"]' },
    decor: { name: "the window", id: "barbara-window", min: 1 },
  },
  internals: { BT_PAL, SKY, SCENES, TWIGS, BUD_AT, TWIG_FRAMES, TREE_FRAMES, BUNCH, HELD, FOLK, F, ART, sprites, plan, skyOf, fallOf, twigFrame, treeFrame },
});
