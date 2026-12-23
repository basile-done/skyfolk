// barbaratag-de: Barbaratag, 4 December (one day): bare cherry twigs are cut in the cold garden and stood in a vase of water by a window; they get a name tag each, the vase is topped up at dusk, and at night one bud swells a little; no blossom (that is Christmas Eve, twenty days on)
//
// One day, no lead-up and no afterglow. plan(ctx) picks the scene by the time
// of day:
//   ready  (small hours)     the bare tree in the dark garden; somebody fills
//                            the empty vase with water.
//   cut    (dawn, morning)   three twigs are cut from the tree, carried to the
//                            window and stood in the vase, one by one (what is
//                            cut and what stands in the vase is kept for the
//                            date, so a scroll undoes neither; later sequences
//                            only look and straighten them).
//   tag    (afternoon)       a small tag, with nothing written on it, is hung
//                            on each twig.
//   water  (dusk)            the vase is topped up from a jug (the show's own),
//                            which is then set down under the window.
//   sill   (night)           somebody stands by the dark window; the bud at the
//                            tip of one twig swells a little.
// The window is a piece of the room: a plain wall, a white frame, a sill with
// a clear glass vase. It shows the real weather outside the glass (sky by time
// and family, falling rain or snow, snow on the outer ledge). The one at the
// tree wears the weather's look; at the window it is indoors. One thing is in
// the hands at a time, and it is put down where the scene says. No cards: the
// same person walks along the bottom edge with the vase or the twigs in hand.
// The saint and the legend are not drawn.

// ---- art
const BT_PAL = {
  ...PAL,
  // the room: wall, its shade and edge, the frame's shade, the sill
  W: "#ead7b5", V: "#cdb285", G: "#9d8058", q: "#c9d0d6", S: "#d9a566", F: "#8a5a32",
  // bark, by day dark on the pale pane, at night a middle brown on the dark one; the slanted cut; the one bud that swells
  H: "#4e2f1c", I: "#b08860", i: "#e0bd90", J: "#8f8a4a", j: "#746c38",
  // the tree and the bunch in the hands (no outline): bark that shows on a light card and a dark one
  O: "#7a4a2c", X: "#4e2f1c", D: "#8f6038", Y: "#8f8a4e", y: "#6d5a3a", f: "#eef4f8",
  // glass and water by day, then at night
  E: "#5d8ba6", A: "#e9f6fc", T: "#8fc6e6", e: "#b9d3e2", t: "#5f93bd", Q: "#d6ecf8",
  // paper tag, its shade, hole and string
  P: "#f3e6c8", p: "#c4a274", h: "#6b4a2f", m: "#c9bfa8",
  // the one at work, the shears, the jug
  C: "#3f7a5a", c: "#2e5c43", L: "#4a4f66", K: "#3b2a1e", N: "#6b4a2f", M: "#c2573f", Z: "#c3ccd6", z: "#6d7884", U: "#6f8fae", u: "#9db7cf",
};
const rowsOf = (g) => g.map((r) => r.join(""));
const drawAll = (g, pts, ch) => { for (let i = 1; i < pts.length; i++) line(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], ch); };

// The window in its piece of wall, 32 x 31: a white frame with a cross of glazing bars, a wooden sill standing out under it, the wall and a white skirting board. No outline ring. The panes are clear: the sky lies behind them.
const WIN_W = 32, WIN_H = 31, PANE = { x: 4, y: 3, w: 24, h: 19 }, BAR = { x: 23, y: 6 };
function windowArt() {
  const g = grid(WIN_W, WIN_H), [, H, V] = pen(g), x1 = PANE.x + PANE.w - 1, y1 = PANE.y + PANE.h - 1;
  for (let y = 0; y < WIN_H; y++) H(0, WIN_W - 1, y, "W");
  for (let y = PANE.y - 1; y <= y1 + 1; y++) { H(PANE.x - 1, x1 + 1, y, "n"); }
  V(x1 + 2, PANE.y, y1, "V");
  for (let y = PANE.y; y <= y1; y++) H(PANE.x, x1, y, ".");
  V(BAR.x, PANE.y, y1, "n"); H(PANE.x, x1, BAR.y, "n");
  H(1, 30, 22, "S"); H(1, 30, 23, "S"); H(2, 29, 24, "F"); H(3, 28, 25, "V"); // the sill and its shadow
  H(1, 30, 28, "q"); H(1, 30, 29, "n"); // the skirting board
  H(0, WIN_W - 1, 0, "G"); H(0, WIN_W - 1, WIN_H - 1, "G"); V(0, 0, WIN_H - 1, "G"); V(WIN_W - 1, 0, WIN_H - 1, "G");
  return rowsOf(g);
}

// The sky behind the panes, 24 x 19. Frames: by look (SKY) without and with snow lying on the outer ledge.
const SKY = ["dawn", "day", "dusk", "grey", "greyDark", "fog", "fogDark", "partly", "stars"];
const SKY_PAL = {
  ...PAL,
  a: "#f2cdb6", b: "#bfe0f4", c: "#e7a878", d: "#1f2b49", e: "#aebccb", f: "#3a475c", g: "#dde3e8", h: "#434e5c", j: "#f6fbff", m: "#8fa3cc",
};
function skyArt() {
  const base = { dawn: "a", day: "b", dusk: "c", grey: "e", greyDark: "f", fog: "g", fogDark: "h", partly: "b", stars: "d" };
  const out = [];
  for (const snow of [0, 1]) for (const k of SKY) {
    const g = grid(PANE.w, PANE.h), [P, H] = pen(g);
    for (let y = 0; y < PANE.h; y++) H(0, PANE.w - 1, y, base[k]);
    if (k === "partly") { H(18, 22, 7, "j"); H(16, 23, 8, "j"); H(0, 3, 14, "j"); H(0, 5, 15, "j"); }
    if (k === "stars") { for (const [x, y] of [[21, 5], [22, 11], [20, 15], [21, 1], [1, 16]]) P(x, y, "m"); }
    if (snow) { H(0, PANE.w - 1, PANE.h - 1, "j"); H(0, 3, PANE.h - 2, "j"); H(13, 21, PANE.h - 2, "j"); }
    out.push(rowsOf(g));
  }
  return out;
}
const skyFrame = (look, snow) => SKY.indexOf(look) + (snow ? SKY.length : 0);
// Rain streaks or flakes, 24 x 38: two halves alike, so sliding it down by one half loops without a jump.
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

// The glass vase on the sill, tall and narrow (drawn on the window's own grid): the stems are seen in the water. Frames: empty, water low, full; then the same at night.
function vaseArt(water, lit) {
  const g = grid(WIN_W, WIN_H), [P, H, V] = pen(g), glass = lit ? "e" : "E";
  if (!lit) for (let y = 14; y <= 21; y++) H(10, 16, y, "A");
  if (water) {
    const top = water === 2 ? 16 : 19;
    for (let y = top; y <= 21; y++) H(10, 16, y, lit ? "t" : "T");
    H(10, 16, top, lit ? "Q" : "E"); // the waterline
  }
  V(9, 14, 22, glass); V(17, 14, 22, glass); H(10, 16, 22, glass); P(8, 13, glass); P(18, 13, glass);
  return rowsOf(g);
}
const VASE_FRAMES = [0, 1].flatMap((lit) => [0, 1, 2].map((w) => vaseArt(w, lit)));
const vaseFrame = (water, lit) => water + (lit ? 3 : 0);

// The twigs: three long slim ones, apart from each other from the foot in the water to the tip. Each has one short fork and a few buds of the bark's own brown, and is cut at a slant (a pale foot).
const TWIGS = [
  { stem: [[11, 20], [11, 14], [8, 10], [6, 6], [5, 3]], fork: [[7, 8], [8, 6]], buds: [[8, 11], [4, 5]], tag: [4, 10], tie: [6, 7] },
  { stem: [[13, 20], [13, 10], [12, 7], [12, 3]], fork: [[13, 14], [14, 13]], buds: [[11, 9], [13, 5]], tag: [15, 7], tie: [13, 7] },
  { stem: [[15, 20], [15, 14], [18, 11], [20, 8], [21, 3]], fork: [[20, 7], [22, 5]], buds: [[19, 11], [20, 4]], tag: [20, 11], tie: [20, 9] },
];
const SWOLLEN = [[12, 3, "J"], [13, 3, "j"], [12, 4, "J"], [13, 4, "J"], [12, 5, "j"]]; // the bud at the tip of the middle twig, at night
function twigArt(n, bud, lit) {
  const g = grid(WIN_W, WIN_H), [P] = pen(g), bark = lit ? "I" : "H";
  for (const t of TWIGS.slice(0, n)) {
    drawAll(g, t.fork, bark);
    drawAll(g, t.stem, bark);
    for (const [x, y] of t.buds) P(x, y, bark);
    const [x, y] = t.stem[0];
    P(x, y, "i"); P(x - 1, y + 1, "i");
  }
  if (bud && n > 1) for (const [x, y, ch] of SWOLLEN) P(x, y, ch);
  return rowsOf(g);
}
const TWIG_FRAMES = [];
for (const lit of [0, 1]) for (const bud of [0, 1]) for (let n = 0; n <= 3; n++) TWIG_FRAMES.push(twigArt(n, bud, lit));
const twigFrame = (n, bud, lit) => n + 4 * bud + 8 * (lit ? 1 : 0);
// The name tags, one per twig: an upright luggage label of pale paper with its hole, on a plain string; nothing is written on them.
const TAG = [".P.", "PhP", "PPP", "PPP", "ppp"];
function tagArt(n) {
  const g = grid(WIN_W, WIN_H);
  for (const { tag: [x, y], tie } of TWIGS.slice(0, n)) {
    line(g, tie[0], tie[1], x + 1, y, "m");
    TAG.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));
  }
  return rowsOf(g);
}

// The cherry tree, 26 x 30, bare: a stout trunk, three thick boughs and short shoots with buds, on a patch of garden ground. Frames: 0-3 twigs cut (of the three on its right side), then the same with snow lying along the thick boughs and on the ground (none on a shoot: it would look like blossom). No outline ring: the shoots stay thin.
const TREE_W = 26, TREE_H = 30;
const BOUGHS = [[[11, 18], [7, 14], [4, 9]], [[11, 17], [11, 10], [10, 5]], [[12, 18], [15, 13], [17, 8]]];
const SHOOTS = [[[4, 9], [2, 4]], [[4, 9], [6, 4]], [[7, 14], [3, 14], [1, 12]], [[10, 5], [9, 1]], [[10, 5], [13, 2]], [[11, 10], [7, 7], [7, 5]], [[17, 8], [16, 3]], [[17, 8], [21, 5], [22, 3]]];
const CUTS = [[[14, 15], [18, 13], [20, 9]], [[13, 20], [18, 19], [23, 16]], [[15, 13], [20, 12], [24, 11]]];
const SNOW_ON = [[6, 7, 13], [8, 9, 14], [14, 15, 12], [15, 16, 11], [12, 13, 15]]; // short runs on the boughs' upper side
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
  if (snow) {
    for (const [x0, x1, y] of SNOW_ON) H(x0, x1, y, "f");
    H(4, 9, 27, "f"); H(15, 19, 27, "f"); H(3, 9, 28, "f"); H(14, 21, 28, "f");
  }
  return rowsOf(g);
}
const TREE_FRAMES = [];
for (const snow of [0, 1]) for (let cut = 0; cut <= 3; cut++) TREE_FRAMES.push(treeArt(cut, snow));
const treeFrame = (cut, snow) => cut + (snow ? 4 : 0);

// The one who cuts and carries, 16 x 22, facing right: brown hair, a green jumper, a red scarf, boots.
// Frames: walk 0-3, jump 4, stand 5, reach 6 (shears open), snip 7 (shears shut), up 8 (the hand held out high, over the vase's mouth or at a twig), low 9 (the hand down before it), carry 10-13 (walking with a hand before it). In 6-8 the other hand is free behind for the bunch.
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
    if (arm === "up") drawAll(g, [[6, 8], [8, 7], [12, 3]], "c"), P(13, 2, "s");
    if (arm === "reach" || arm === "snip" || arm === "up") { P(2, 10, "c"); P(2, 11, "c"); P(2, 12, "s"); }
    if (arm === "low") { drawAll(g, [[6, 8], [7, 11], [9, 13]], "c"); P(10, 14, "s"); }
    if (arm === "carry") { V(6, 8, 10, "c"); H(7, 10, 11, "c"); P(11, 12, "s"); P(11, 11, "s"); }
    return rowsOf(g);
  };
  return [...[0, 1, 2, 3].map((i) => mk(i, "down")), mk(4, "down"), mk(5, "down"), mk(5, "reach"), mk(5, "snip"), mk(5, "up"), mk(5, "low"), ...[0, 1, 2, 3].map((i) => mk(i, "carry"))];
}
const F = { jump: 4, stand: 5, reach: 6, snip: 7, up: 8, low: 9, carry: 10 };

// Things in the hands. The bunch of cut twigs, 9 x 13, with 1-3 twigs; its foot is on the left.
const BUNCH = [1, 2, 3].map((n) => {
  const g = grid(9, 13);
  const T = [[[1, 12], [2, 7], [2, 0]], [[1, 11], [4, 6], [5, 1]], [[1, 11], [6, 7], [8, 3]]];
  T.slice(0, n).forEach((t) => drawAll(g, t, "D"));
  [[[3, 3], [1, 5]], [[6, 3]], [[7, 7]]].slice(0, n).forEach((l) => l.forEach(([x, y]) => px(g, x, y, "D")));
  return rowsOf(g);
});
// The vase carried (no cards), cut out of the window's: with water only, or with its three bare twigs.
const HELD = [0, 3].map((n) => stamp(stamp(blank(WIN_W, WIN_H), VASE_FRAMES[vaseFrame(2, 0)]), TWIG_FRAMES[twigFrame(n, 0, 1)]).slice(3, 23).map((r) => r.slice(4, 23)));
// A water jug, 9 x 8, its handle on the left: upright, and tipped to pour.
const JUG = [
  ["...uUUUUU", ".UUuUUUU.", "U...uUUU.", "U...uUUU.", ".UUuUUUU.", "...uUUUU.", "...uUUUU.", "...UUUUU."],
  [".UUU.....", "U..UUU...", "U.uUUUUU.", ".UUuUUUUv", "..UUuUUUv", "...UUUU.v", "....UU..v", "........v"],
];

const nk = (frames) => ({ frames, pal: BT_PAL });
const FOLK = folkArt();
const ART = {
  window: { frames: [windowArt()], pal: BT_PAL, ring: false },
  sky: { frames: skyArt(), pal: SKY_PAL, ring: false },
  rain: { frames: [fallArt("rain")], pal: FALL_PAL, ring: false },
  slant: { frames: [fallArt("slant")], pal: FALL_PAL, ring: false },
  flakes: { frames: [fallArt("snow")], pal: FALL_PAL, ring: false },
  vase: { frames: VASE_FRAMES, pal: BT_PAL, ring: false },
  twigs: { frames: TWIG_FRAMES, pal: BT_PAL, ring: false },
  tags: { frames: [0, 1, 2, 3].map(tagArt), pal: BT_PAL, ring: false },
  tree: { frames: TREE_FRAMES, pal: BT_PAL, ring: false },
  folk: nk(FOLK),
  folkSnow: { frames: snowTop(FOLK, { rel: true }), pal: BT_PAL, ring: false },
  folkShades: { frames: shadesOn(FOLK, shadesAt([], true)), pal: BT_PAL, ring: false },
  bunch: { frames: BUNCH, pal: BT_PAL, ring: false },
  tag: { frames: [TAG], pal: BT_PAL, ring: false },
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
const DARK_SKY = ["stars", "greyDark", "fogDark"];
const fallOf = (ctx) => (ctx.family === "snow" ? "flakes" : ctx.family === "rain" || ctx.family === "storm" ? (windOf(ctx) >= 2 ? "slant" : "rain") : null);
// seen: what the date has seen (cut: twigs off the tree; placed: of those, stood in the vase; hung: tags on them; filled, watered: the vase; swelled)
// → what stands there as the sequence opens; hand: the cut twigs still to be placed.
function plan(ctx, seen = {}) {
  const scene = BY_CELL[cell(ctx)], placed = seen.placed || 0, off = Math.max(seen.cut || 0, placed), sky = skyOf(ctx);
  const v = {
    ready: { twigs: 0, tags: 0, water: seen.filled ? 2 : 0, jug: seen.filled ? 1 : 0 },
    cut: { twigs: placed, tags: 0, water: 2, jug: 0 },
    tag: { twigs: 3, tags: seen.hung || 0, water: 2, jug: 0 },
    water: { twigs: 3, tags: 3, water: seen.watered ? 2 : 1, jug: seen.watered ? 1 : 0 },
    sill: { twigs: 3, tags: 3, water: 2, jug: 0 },
  }[scene];
  return {
    scene, ...v, bud: scene === "sill" && seen.swelled ? 1 : 0,
    tree: scene === "ready" || scene === "cut", cutDone: scene === "cut" ? off : 0, hand: scene === "cut" ? off - placed : 0,
    sky, lit: DARK_SKY.includes(sky), snow: ctx.family === "snow", fall: fallOf(ctx), wind: windOf(ctx) >= 2,
    indoors: !(scene === "cut" && placed < 3),
  };
}

// ---- the window and the tree (two decorations on one card, for the window of play)
const sizeOf = (sp) => ({ w: sp.w, h: sp.h });
// Frame f of a layer drawn on the window's own grid.
const layer = (sp, f, flip, attrs) => frameHtml(sp, f, 0, 0, { flip, attrs });
const JUG_AT = { x: 2, y: 23 }; // where the jug is set down: on the floor, before the wall
// The window's picture for the data d in its box.
function windowHtml(d) {
  const S = sprites(), flip = !!d.flip, w = S.window.w, X = (x, wide) => (flip ? w - x - wide : x);
  const pane = { x: X(PANE.x * 2, PANE.w * 2), y: PANE.y * 2 };
  const fall = d.fall ? `<div data-pane style="position:absolute;left:${pane.x}px;top:${pane.y}px;width:${PANE.w * 2}px;height:${PANE.h * 2}px;overflow:hidden">${imgHtml(S[d.fall], 0, -PANE.h * 2, { attrs: `data-fall="${d.fall}"` })}</div>` : "";
  return frameHtml(S.sky, skyFrame(d.sky, d.snow), pane.x, pane.y, { flip, attrs: `data-sky="${d.sky}"` }) + fall +
    layer(S.window, 0, flip, "data-window") +
    layer(S.vase, vaseFrame(d.water, d.lit), flip, `data-vase="${d.water}"`) +
    layer(S.twigs, twigFrame(d.twigs, d.bud, d.lit), flip, `data-twigs="${d.twigs}" data-bud="${d.bud}"`) +
    layer(S.tags, d.tags, flip, `data-tags="${d.tags}"`) +
    (d.jug ? frameHtml(S.jug, 0, X(JUG_AT.x * 2, S.jug.w), S.window.h - S.jug.h, { flip, attrs: "data-jug" }) : "");
}
const winData = (p) => ({ sky: p.sky, snow: p.snow, fall: p.fall, lit: p.lit, water: p.water, twigs: p.twigs, tags: p.tags, bud: p.bud, jug: p.jug });
const setWin = (run, st, data) => propSet(run, st.win, data, false);

function windowOn(run, st, card, p) {
  const S = sprites();
  if (propLive(st.win) && st.win.data.card === card.el) {
    // the water of an hour ago sinks slowly, never at a cut
    const { water, ...rest } = winData(p), sinks = water < st.win.data.water && rest.twigs === st.win.data.twigs;
    setWin(run, st, sinks ? rest : { ...rest, water });
    if (sinks) fadeFrame(run, st.win, water, 2500, "water");
    return;
  }
  st.win = run.decorate({
    id: "barbara-window", zone: "centre-top", at: st.at, ...sizeOf(S.window), inset: 34, sink: 2,
    data: { card: card.el, flip: st.at < 0.5, ...winData(p) },
    pick: onCardEl(card.el),
    grow: (b) => settleIn(run, b),
    draw(box) {
      box.el.innerHTML = windowHtml(box.data);
      const fall = box.el.querySelector("[data-fall]");
      if (fall) run.fx(fall, [{ transform: "translateY(0px)" }, { transform: `translateY(${PANE.h * 2}px)` }], { duration: box.data.fall === "flakes" ? 3200 : 700, iterations: Infinity, easing: "linear" });
    },
  });
}
// The tree looks for its own blank place on the window's card, nearest to a good walk away from it; the twigs to be cut are on the side of the window.
function treeOn(run, st, card, p) {
  const S = sprites(), d = { cut: p.cutDone, snow: p.snow, wind: p.wind };
  if (propLive(st.tree) && st.tree.data.card === card.el) return propSet(run, st.tree, d, false);
  st.tree = run.decorate({
    id: "barbara-tree", zone: "centre-top", at: st.at > 0.5 ? st.at - 0.42 : st.at + 0.42, ...sizeOf(S.tree), inset: 6, sink: 2,
    reach: turnReach(S.tree.w, S.tree.h, [-3, 3]),
    data: { card: card.el, ...d },
    pick: onCardEl(card.el),
    grow: (b) => settleIn(run, b),
    draw(box) {
      const d = box.data, win = firstBox(st.win), flip = !!win && win.x < box.x;
      box.el.innerHTML = frameHtml(S.tree, treeFrame(d.cut, d.snow), 0, 0, { flip, attrs: `data-tree="${d.cut}"`, foot: true });
      if (d.wind) run.fx(box.el.firstElementChild, [{ transform: "rotate(-2deg)" }, { transform: "rotate(2deg)" }], { duration: 1400, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
    },
  });
}
function retireTree(st) {
  const d = propLive(st.tree);
  st.tree = null;
  if (d) DECOR.retire(d);
}
// The card the window stands on: kept while it is measured, else the widest fit for the whole scene.
function homeCard(run, st) {
  const cards = DECOR.forPass(run.owner);
  let c = st.card && cards.find((k) => k.el === st.card);
  const spot = { w: sprites().window.w, up: sprites().window.h - 2 };
  if (!c) c = pickCard(cards, 240, { room: 64, spot }) || pickCard(cards, 170, { room: 64, spot }) || pickCard(cards, 130, { room: 56, spot });
  st.card = c ? c.el : null;
  return c || null;
}

// ---- the stage beside the window
// The hand of a figure stands this far (px) before its middle: held up (F.up), and with the jug's spout in it; the shears' tip (F.reach).
const REACH = { up: 11, spout: 27, shears: 13 };
// From the drawn boxes: dir (the way the person faces at the window: 1 from its left), where it stands there and at the tree, and where it comes from.
// at(col, reach): where it stands with its hand at column col of the window's picture (from its own side; side -1: from the other side).
function stageOf(st, p, card) {
  const win = firstBox(st.win);
  if (!win) return null;
  const tree = p.tree ? firstBox(st.tree) : null, mid = win.x + win.w / 2;
  const dir = tree ? (tree.x + tree.w / 2 < mid ? 1 : -1) : mid - card.l > card.r - mid ? 1 : -1;
  const clamp = (x) => Math.min(card.r - 14, Math.max(card.l + 14, x));
  const col = (c) => (dir > 0 ? win.x + c * 2 + 1 : win.x + win.w - c * 2 - 1);
  const at = (c, reach, side = 1) => clamp(col(c) - dir * side * reach);
  const beside = clamp(col(0) - dir * 4), atTree = tree ? clamp((dir > 0 ? tree.x + 40 : tree.x + tree.w - 40) + dir * REACH.shears) : null;
  return { dir, at, beside, atTree, back: clamp(col(0) - dir * 34), behind: clamp(col(WIN_W - 1) + dir * 34), from: clamp((tree ? atTree : beside) - dir * 70), far: dir > 0 ? card.l + 14 : card.r - 14 };
}

// ---- the person
// Where each thing is pinned on the body (px in its box): before it, over the vase or at a twig, and in the hand behind (mirrored).
const PIN = { bunch: { front: [22, 6], behind: [-8, 6] }, held: { front: [12, -6] }, jug: { front: [22, 18], up: [26, -2] }, tag: { up: [26, 8] } };
// One thing in the hands at a time: hold puts away what was there; emptyHands leaves nothing.
function emptyHands(a) {
  if (a.thing) a.thing.remove();
  a.thing = null;
  a.carry = null;
}
function hold(a, name, f, where = "front") {
  emptyHands(a);
  a.thing = wearFrame(a.el, sprites()[name], ...PIN[name][where], name, f);
  a.thing.dataset.f = f;
  if (where === "behind") a.thing.style.transform = "scaleX(-1)";
  if (where === "front") a.carry = F.carry;
}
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
async function goOff(C, L, a, x1, speed) {
  const d = Math.sign(x1 - a.x) || a.d, f = Math.min(FADE, Math.abs(x1 - a.x)), xm = x1 - d * f;
  if (Math.abs(xm - a.x) > 1 && !(await C.walk(a, L, xm, speed))) return false;
  C.pose(a, -1, d);
  a.x = x1;
  return C.move(a.el, [{ ...C.at(a, xm, a.y), opacity: 1 }, { ...C.at(a, x1, a.y), opacity: 0 }], Math.max(300, (f / speed) * 1000));
}

// Water from the jug into the vase, from level by level to full, then the jug set down on the floor.
async function pour(C, a, run, st, G, levels, mark) {
  C.pose(a, F.up, G.dir);
  hold(a, "jug", 1, "up");
  for (const water of levels) { await $(C.wait(900)); setWin(run, st, { water }); }
  mark();
  await $(C.wait(500));
  hold(a, "jug", 0);
  C.pose(a, F.carry, G.dir); await $(C.wait(450));
  C.pose(a, F.low, G.dir);
  emptyHands(a);
  setWin(run, st, { jug: 1 });
  await $(C.wait(500));
}
// What each scene does once the person has come; each step marks what the date has seen as it is seen.
const SCENE = {
  async ready(C, a, st, G, D, L, speed, run) {
    if (!D.st.filled) {
      hold(a, "jug", 0);
      await $(walkOn(C, L, a, G.at(13, REACH.spout), speed));
      await pour(C, a, run, st, G, [1, 2], () => diaryMark(D, "filled"));
    } else await $(walkOn(C, L, a, G.beside, speed));
    C.pose(a, F.stand, -G.dir); // a look out at the tree
    await $(C.wait(1800));
    C.pose(a, F.stand, G.dir);
    await $(C.wait(2200));
  },
  async cut(C, a, st, G, D, L, speed, run) {
    let placed = D.st.placed || 0, cut = Math.max(D.st.cut || 0, placed);
    if (placed < 3) {
      if (cut > placed) hold(a, "bunch", cut - placed - 1);
      await $(walkOn(C, L, a, G.atTree, speed));
      if (cut < 3 && cut > placed) hold(a, "bunch", cut - placed - 1, "behind");
      while (cut < 3) {
        C.pose(a, F.reach, -G.dir); await $(C.wait(700));
        C.pose(a, F.snip, -G.dir); await $(C.wait(300));
        propSet(run, st.tree, { cut: ++cut }, false); diaryMark(D, "cut", cut);
        hold(a, "bunch", cut - placed - 1, "behind");
        await $(C.wait(300));
      }
      hold(a, "bunch", cut - placed - 1);
      await $(C.walk(a, L, G.at(11, REACH.up), speed));
      LOOKS.inside(a.el); // at the window: indoors
      hold(a, "bunch", cut - placed - 1, "behind");
      while (placed < 3) {
        C.pose(a, F.up, G.dir); await $(C.wait(700));
        setWin(run, st, { twigs: ++placed }); diaryMark(D, "placed", placed);
        if (placed < 3) hold(a, "bunch", 2 - placed, "behind"); else emptyHands(a);
        await $(C.wait(350));
      }
    } else {
      await $(walkOn(C, L, a, G.at(6, REACH.up), speed));
      C.pose(a, F.up, G.dir); await $(C.wait(900));
    }
    await $(C.walk(a, L, G.back, speed)); // a step back to look
    C.pose(a, F.stand, G.dir);
    await $(C.wait(2400));
    LOOKS.inside(a.el, false);
  },
  async tag(C, a, st, G, D, L, speed, run) {
    let hung = D.st.hung || 0, on = false;
    // the last twig hangs over the far side: there the person goes round
    const spot = (i) => (i < 2 ? G.at([6, 14][i], REACH.up) : G.at(21, REACH.up, -1)), facing = (i) => (i < 2 ? G.dir : -G.dir);
    while (hung < 3) {
      await $(on ? C.walk(a, L, spot(hung), speed) : walkOn(C, L, a, spot(hung), speed));
      on = true;
      C.pose(a, F.up, facing(hung));
      hold(a, "tag", 0, "up"); await $(C.wait(1100));
      emptyHands(a);
      setWin(run, st, { tags: ++hung }); diaryMark(D, "hung", hung);
      await $(C.wait(400));
    }
    if (on) { await $(C.walk(a, L, G.behind, speed)); C.pose(a, F.stand, -G.dir); }
    else { await $(walkOn(C, L, a, G.beside, speed)); C.pose(a, F.stand, G.dir); }
    await $(C.wait(3000));
  },
  async water(C, a, st, G, D, L, speed, run) {
    if (!D.st.watered) {
      hold(a, "jug", 0);
      await $(walkOn(C, L, a, G.at(13, REACH.spout), speed));
      await pour(C, a, run, st, G, [2], () => diaryMark(D, "watered"));
      await $(C.walk(a, L, G.back, speed));
    } else await $(walkOn(C, L, a, G.beside, speed));
    C.pose(a, F.stand, -G.dir); await $(C.wait(1200));
    C.pose(a, F.stand, G.dir); await $(C.wait(2200));
  },
  async sill(C, a, st, G, D, L, speed, run) {
    await $(walkOn(C, L, a, G.beside, speed * 0.8));
    C.pose(a, F.stand, G.dir);
    await $(C.wait(3200));
    if (!D.st.swelled) { setWin(run, st, { bud: 1 }); diaryMark(D, "swelled"); }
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
  const fresh = !propLive(st.win);
  windowOn(run, st, card, p);
  if (p.tree) treeOn(run, st, card, p); else retireTree(st);
  for (let t = 0; t < 1500 && !(firstBox(st.win) && (!p.tree || firstBox(st.tree))); t += 100) if (!(await run.sleep(100))) return;
  const G = stageOf(st, p, card);
  if (!G) return noCards(run, ctx, p, side, LOOKS.of(ctx));
  if (st.win.data.flip !== G.dir < 0) {
    setWin(run, st, { flip: G.dir < 0 });
    if (fresh) settleIn(run, firstBox(st.win)); // turned before it was seen: it still settles in
  }
  const k = look.hurry ? LOOKS.HURRY : 1, speed = 55 * k;
  const L = cardLeg(card, G.dir);
  await castPass(run, { side: G.dir, legs: [L], speed, cycle: 520 / k, stand: F.stand }, async (C) => {
    const a = actor(run, C, look);
    a.el.style.opacity = "0";
    C.place(a, G.from, L.y, G.dir);
    await SCENE[p.scene](C, a, st, G, D, L, speed, run);
    await $(goOff(C, L, a, G.far, speed));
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
  internals: { BT_PAL, SKY, SCENES, PANE, SKY_PAL, SHOOTS, TWIGS, SWOLLEN, SNOW_ON, VASE_FRAMES, TWIG_FRAMES, TREE_FRAMES, BUNCH, HELD, TAG, FOLK, F, ART, sprites, plan, skyOf, fallOf, vaseFrame, twigFrame, treeFrame },
});
