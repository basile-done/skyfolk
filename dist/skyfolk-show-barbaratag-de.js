// Skyfolk 0.3.3, show file "barbaratag-de": built from src/seasons/barbaratag-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "barbaratag-de";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, boxesOf, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, fadeFrame, firstBox, frameHtml, grid, imgHtml, inkCost, lazyArt, line, nod, out, pen, pickCard, propLive, propSet, px, quietX, settleIn, shadesAt, shadesOn, skyLook, snowTop, stamp, sway, turnReach, wearFrame, windOf } = K;
{ // the show's own code
// barbaratag-de: Barbaratag, 4 December (one day): bare cherry twigs are cut in the cold garden and stood in a vase of water by a window; two of them get a name tag, the vase is topped up at dusk, and at night one bud swells a little; no blossom (that is Christmas Eve, twenty days on)
//
// One day, no lead-up and no afterglow. plan(ctx) picks the scene by the time
// of day; each sequence brings the story one step on (what the date has seen,
// so a scroll undoes nothing) and ends on a quiet beat:
//   ready  (small hours)     the bare tree in the dark garden; somebody fills
//                            the empty vase, in two trips with a small jug.
//   cut    (dawn, morning)   three twigs, one a sequence: cut from the tree,
//                            carried to the window, stood in the vase.
//   tag    (afternoon)       a tag, with nothing written on it, is hung on
//                            two of the twigs, one a sequence.
//   water  (dusk)            the vase is topped up from the jug (the show's own).
//   sill   (night)           somebody stands by the dark window; the bud at the
//                            tip of one twig swells a little, in two steps.
// Once a scene's steps are done, its later sequences are quiet ones, in turn:
// the twigs are set straight, a look out at the weather, a stroll past.
// The window is one pane in a white frame and a wooden one, over a sill with
// a clear glass vase. It shows the real weather outside the glass (sky by time and family,
// falling rain or snow, snow on the outer ledge). One window and one tree at
// any time: both move together to another card when theirs has left the screen.
// The one at the tree wears the weather's look; at the window it is indoors.
// One thing is in the hands at a time. No cards: the same person walks along
// the bottom edge with the vase or the twigs in hand.
// The saint and the legend are not drawn.

// ---- art
const BT_PAL = {
  ...PAL,
  // the window: its wooden edge, the frame's shade, the sill
  G: "#8a6d49", q: "#c9d0d6", S: "#d9a566", F: "#8a5a32",
  // bark, by day dark on the pale pane, at night a duller brown on the dark one; the slanted cut; the one bud that swells
  H: "#4e2f1c", I: "#8f6d4a", i: "#d9b88e", J: "#8f8a4a", j: "#746c38",
  // the tree and the bunch in the hands (no outline): bark that shows on a light card and a dark one
  O: "#7a4a2c", X: "#4e2f1c", D: "#8f6038", Y: "#8f8a4e", y: "#6d5a3a", f: "#eef4f8",
  // glass and water by day, then at night
  E: "#5d8ba6", A: "#e9f6fc", T: "#8fc6e6", e: "#b9d3e2", t: "#5f93bd", Q: "#d6ecf8",
  // the tags: brown kraft paper, its shade, the hole, the string
  P: "#d29a52", p: "#8f5f2c", h: "#4a2f1a", m: "#7b8794",
  // the one at work, the shears, the jug
  C: "#3f7a5a", c: "#2e5c43", L: "#4a4f66", K: "#3b2a1e", N: "#6b4a2f", M: "#c2573f", Z: "#c3ccd6", z: "#6d7884", U: "#6f8fae", u: "#9db7cf",
};
const rowsOf = (g) => g.map((r) => r.join(""));
const drawAll = (g, pts, ch) => { for (let i = 1; i < pts.length; i++) line(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], ch); };

// The window, 32 x 24: a thin wooden edge, a white frame round one clear pane (no glazing bars: they would cross the twigs), a wooden sill standing out under it. The sky lies behind the pane.
const WIN_W = 32, WIN_H = 24, PANE = { x: 2, y: 2, w: 28, h: 19 };
function windowArt() {
  const g = grid(WIN_W, WIN_H), [, H, V] = pen(g), x1 = PANE.x + PANE.w - 1, y1 = PANE.y + PANE.h - 1;
  H(1, WIN_W - 2, 0, "G"); V(0, 1, y1, "G"); V(WIN_W - 1, 1, y1, "G");
  H(1, x1 + 1, 1, "n"); V(1, 1, y1, "n"); V(x1 + 1, 1, y1, "q");
  H(0, WIN_W - 1, 21, "S"); H(0, WIN_W - 1, 22, "S"); H(1, WIN_W - 2, 23, "F"); // the sill
  return rowsOf(g);
}

// The sky behind the pane, 28 x 19. Frames: by look (SKY) without and with snow lying on the outer ledge.
const SKY = ["dawn", "day", "dusk", "grey", "greyDark", "fog", "fogDark", "partly", "stars"];
const SKY_PAL = {
  ...PAL,
  a: "#f2cdb6", b: "#bfe0f4", c: "#33406a", k: "#a8715f", d: "#1f2b49", e: "#aebccb", f: "#2f3b4e", g: "#dde3e8", h: "#36404d", j: "#f6fbff", m: "#8fa3cc",
};
function skyArt() {
  const base = { dawn: "a", day: "b", dusk: "c", grey: "e", greyDark: "f", fog: "g", fogDark: "h", partly: "b", stars: "d" };
  const out = [];
  for (const snow of [0, 1]) for (const k of SKY) {
    const g = grid(PANE.w, PANE.h), [P, H] = pen(g);
    for (let y = 0; y < PANE.h; y++) H(0, PANE.w - 1, y, base[k]);
    if (k === "partly") { H(25, 27, 4, "j"); H(24, 27, 5, "j"); H(0, 2, 17, "j"); H(0, 4, 18, "j"); } // clear of the twigs and the tags: white on the wood would look like blossom
    if (k === "dusk") { H(0, PANE.w - 1, 16, "k"); H(0, PANE.w - 1, 17, "k"); H(0, PANE.w - 1, 18, "k"); } // the last light, below the tags
    if (k === "stars") { for (const [x, y] of [[1, 5], [26, 7], [21, 0], [1, 17], [26, 17]]) P(x, y, "m"); } // each a clear pixel from the wood, the tags and their strings: one beside a twig would look like a bud
    if (snow) { H(0, PANE.w - 1, PANE.h - 1, "j"); H(0, 4, PANE.h - 2, "j"); H(15, 25, PANE.h - 2, "j"); }
    out.push(rowsOf(g));
  }
  return out;
}
const skyFrame = (look, snow) => SKY.indexOf(look) + (snow ? SKY.length : 0);
// Rain streaks or flakes, 28 x 38: two halves alike, so sliding it down by one half loops without a jump.
function fallArt(kind) {
  const g = grid(PANE.w, PANE.h * 2), [P] = pen(g);
  const at = kind === "snow" ? [[2, 1], [9, 5], [17, 2], [23, 7], [6, 11], [14, 13], [21, 12], [26, 3]] : [[2, 1], [8, 6], [14, 2], [19, 9], [24, 3], [5, 11], [16, 12], [26, 13]];
  for (const half of [0, PANE.h]) for (const [x, y] of at) {
    if (kind === "snow") P(x, y + half, "j");
    else { P(x, y + half, "r"); P(x, y + half + 1, "r"); if (kind === "slant") P(x - 1, y + half + 2, "r"); else P(x, y + half + 2, "r"); }
  }
  return rowsOf(g);
}
const FALL_PAL = { ...PAL, j: "#ffffff", r: "#4f7fb0" };

// The glass vase on the sill, in the middle of the window, tall and narrow (drawn on the window's own grid): the stems are seen in the water. Frames: empty, half full, a finger down, full; then the same at night.
const LEVEL = [0, 17, 16, 14], FULL = 3; // the waterline's row
const VASE = { x0: 11, x1: 19, mid: 15 }; // its two walls, and the column of its middle
function vaseArt(water, lit) {
  const g = grid(WIN_W, WIN_H), [P, H, V] = pen(g), glass = lit ? "e" : "E", { x0, x1 } = VASE;
  if (!lit) for (let y = 13; y <= 20; y++) H(x0 + 1, x1 - 1, y, "A");
  if (water) {
    for (let y = LEVEL[water]; y <= 20; y++) H(x0 + 1, x1 - 1, y, lit ? "t" : "T");
    H(x0 + 1, x1 - 1, LEVEL[water], lit ? "Q" : "E");
  }
  V(x0, 13, 21, glass); V(x1, 13, 21, glass); H(x0 + 1, x1 - 1, 21, glass); P(x0 - 1, 12, glass); P(x1 + 1, 12, glass);
  return rowsOf(g);
}
const VASE_FRAMES = [0, 1].flatMap((lit) => LEVEL.map((_, w) => vaseArt(w, lit)));
const vaseFrame = (water, lit) => water + (lit ? LEVEL.length : 0);

// The twigs: three slim ones, apart from each other from the foot in the water to the tip, each clearly branched: the two outer ones fork outwards half-way up, the middle one near its top. A few buds of the bark's own brown; each is cut at a slant (a pale foot).
// The outer two carry a name tag each (tag: its top-left corner), hung from the outer fork on a string straight down (tie), out in the open pane beside the vase, one a row lower than the other.
const TWIGS = [
  { stem: [[13, 19], [13, 14], [10, 11], [10, 2]], fork: [[10, 11], [6, 7], [4, 4]], buds: [[11, 6]], tag: [4, 11], tie: [[6, 8], [6, 10]] },
  { stem: [[15, 19], [15, 2]], fork: [[15, 7], [17, 5], [17, 3]], buds: [[14, 10]] },
  { stem: [[17, 19], [17, 14], [20, 11], [20, 3]], fork: [[20, 10], [24, 6], [26, 3]], buds: [[21, 4]], tag: [22, 10], tie: [[24, 7], [24, 9]] },
];
const TAGS = TWIGS.filter((t) => t.tag).length; // tags hung, at most
// The bud at the tip of the left twig, at night: swelling, then swollen.
const SWOLLEN = [[[10, 2, "J"], [10, 3, "j"]], [[10, 2, "J"], [9, 2, "j"], [10, 3, "J"], [9, 3, "J"], [10, 4, "j"]]];
function twigArt(n, bud, lit) {
  const g = grid(WIN_W, WIN_H), [P] = pen(g), bark = lit ? "I" : "H";
  for (const t of TWIGS.slice(0, n)) {
    drawAll(g, t.fork, bark);
    drawAll(g, t.stem, bark);
    for (const [x, y] of t.buds) P(x, y, bark);
    const [x, y] = t.stem[0];
    P(x, y, "i"); P(x - 1, y + 1, "i");
  }
  if (bud && n) for (const [x, y, ch] of SWOLLEN[bud - 1]) P(x, y, ch);
  return rowsOf(g);
}
const TWIG_FRAMES = [];
for (const lit of [0, 1]) for (const bud of [0, 1, 2]) for (let n = 0; n <= 3; n++) TWIG_FRAMES.push(twigArt(n, bud, lit));
const twigFrame = (n, bud, lit) => n + 4 * bud + 12 * (lit ? 1 : 0);
// The name tags: a luggage label of brown kraft paper, 5 x 7, its top corners clipped, with a hole, hanging clear of the wood on its string, each at its own height; nothing is written on them.
const TAG = [".PPP.", "PPhPp", "PPPPp", "PPPPp", "PPPPp", "PPPPp", "ppppp"];
function tagArt(n) {
  const g = grid(WIN_W, WIN_H);
  for (const { tag: [x, y], tie } of TWIGS.filter((t) => t.tag).slice(0, n)) {
    drawAll(g, tie, "m");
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
  H(9, 14, 27, "X"); H(2, 23, 28, "Y"); H(0, 25, 29, "y"); // a strip of garden
  for (const x of [3, 6, 8, 16, 18, 22]) P(x, 27, "Y");
  for (const [x, y] of [[2, 3], [6, 3], [1, 11], [9, 0], [13, 1], [7, 4], [16, 2], [22, 2], [5, 6], [15, 5], [9, 8], [3, 7]]) P(x, y, "D");
  CUTS.forEach((t, i) => {
    if (i < cut) { P(t[0][0], t[0][1], "i"); return; } // the pale stub where it was cut
    drawAll(g, t, "O");
    const [x, y] = t[t.length - 1];
    P(x + 1, y - 1, "D"); P(t[1][0], t[1][1] - 1, "D");
  });
  if (snow) {
    for (const [x0, x1, y] of SNOW_ON) H(x0, x1, y, "f");
    H(4, 9, 27, "f"); H(15, 19, 27, "f"); H(1, 9, 28, "f"); H(14, 24, 28, "f");
  }
  return rowsOf(g);
}
const TREE_FRAMES = [];
for (const snow of [0, 1]) for (let cut = 0; cut <= 3; cut++) TREE_FRAMES.push(treeArt(cut, snow));
const treeFrame = (cut, snow) => cut + (snow ? 4 : 0);

// The one who cuts and carries, 16 x 22, facing right: brown hair, a green jumper, a red scarf, boots.
// Frames: walk 0-3, jump 4, stand 5, reach 6 (shears open), snip 7 (shears shut), up 8 (the hand held out before it, over the vase's mouth or at a twig), low 9 (the hand down before it), carry 10-13 (walking with a hand before it).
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
    if (arm === "up") drawAll(g, [[6, 8], [9, 8], [12, 6]], "c"), P(13, 5, "s");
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
// The vase carried (no cards), cut out of the window's: with water only, or with its three bare twigs (no tags), both fork tips in.
const HELD = [0, 3].map((n) => stamp(stamp(blank(WIN_W, WIN_H), VASE_FRAMES[vaseFrame(FULL, 0)]), TWIG_FRAMES[twigFrame(n, 0, 1)]).slice(2, 22).map((r) => r.slice(4, 27)));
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
  tags: { frames: Array.from({ length: TAGS + 1 }, (_, n) => tagArt(n)), pal: BT_PAL, ring: false },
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
  const f = ctx.family, ph = ctx.phase, dark = ph === "dusk" || ph === "night";
  if (f === "fog") return dark ? "fogDark" : "fog";
  if (f === "rain" || f === "storm" || f === "snow" || f === "cloudy" || f === "exceptional") return dark || f === "storm" ? "greyDark" : "grey";
  if (ph === "night") return "stars";
  if (ph === "dawn" || dark) return ph;
  return f === "partly" ? "partly" : "day";
}
const DARK_SKY = ["dusk", "stars", "greyDark", "fogDark"]; // the wood in the lighter brown before them
const fallOf = (ctx) => (ctx.family === "snow" ? "flakes" : ctx.family === "rain" || ctx.family === "storm" ? (windOf(ctx) >= 2 ? "slant" : "rain") : null);
// The steps of a scene the date has seen (a number each), and how many there are.
const STEPS = { ready: ["filled", 2], cut: ["placed", 3], tag: ["hung", TAGS], water: ["watered", 1], sill: ["swelled", 2] };
// seen: those marks, and cut: twigs off the tree (placed: of those, stood in the vase)
// → what stands there as the sequence opens; hand: a cut twig still to be placed; done: only quiet sequences are left.
function plan(ctx, seen = {}) {
  const scene = BY_CELL[cell(ctx)], placed = seen.placed || 0, off = Math.max(seen.cut || 0, placed), sky = skyOf(ctx), [mark, steps] = STEPS[scene];
  const v = {
    ready: { twigs: 0, tags: 0, water: [0, 1, FULL][seen.filled || 0] },
    cut: { twigs: placed, tags: 0, water: FULL },
    tag: { twigs: 3, tags: seen.hung || 0, water: FULL },
    water: { twigs: 3, tags: TAGS, water: seen.watered ? FULL : 2 },
    sill: { twigs: 3, tags: TAGS, water: FULL },
  }[scene];
  return {
    scene, ...v, bud: scene === "sill" ? seen.swelled || 0 : 0, done: (seen[mark] || 0) >= steps,
    tree: scene === "ready" || scene === "cut", cutDone: scene === "cut" ? off : 0, hand: scene === "cut" ? off - placed : 0,
    sky, lit: DARK_SKY.includes(sky), snow: ctx.family === "snow", fall: fallOf(ctx), wind: windOf(ctx) >= 2,
    indoors: !(scene === "cut" && placed < 3),
  };
}

// ---- the window and the tree (two decorations on one card, for the window of play)
const sizeOf = (sp) => ({ w: sp.w, h: sp.h });
// Frame f of a layer drawn on the window's own grid.
const layer = (sp, f, flip, attrs) => frameHtml(sp, f, 0, 0, { flip, attrs });
// The window's picture for the data d in its box.
function windowHtml(d) {
  const S = sprites(), flip = !!d.flip, w = S.window.w, X = (x, wide) => (flip ? w - x - wide : x);
  const pane = { x: X(PANE.x * 2, PANE.w * 2), y: PANE.y * 2 };
  const fall = d.fall ? `<div data-pane="${d.fall}" style="position:absolute;left:${pane.x}px;top:${pane.y}px;width:${PANE.w * 2}px;height:${PANE.h * 2}px;overflow:hidden">${imgHtml(S[d.fall], 0, -PANE.h * 2, { attrs: `data-fall="${d.fall}"` })}</div>` : "";
  return frameHtml(S.sky, skyFrame(d.sky, d.snow), pane.x, pane.y, { flip, attrs: `data-sky="${d.sky}"` }) + fall +
    layer(S.window, 0, flip, "data-window") +
    layer(S.vase, vaseFrame(d.water, d.lit), flip, `data-vase="${d.water}"`) +
    layer(S.twigs, twigFrame(d.twigs, d.bud, d.lit), flip, `data-twigs="${d.twigs}" data-bud="${d.bud}"`) +
    layer(S.tags, d.tags, flip, `data-tags="${d.tags}"`);
}
const winData = (p) => ({ sky: p.sky, snow: p.snow, fall: p.fall, lit: p.lit, water: p.water, twigs: p.twigs, tags: p.tags, bud: p.bud });
const setWin = (run, st, data) => propSet(run, st.win, data, false);

// A child of box.el drawn anew that is the same as before (data.kept) keeps the old element, so its endless movement neither starts again nor piles up; else fx starts it.
function keepMoving(box, sel, k, fx) {
  const now = box.el.querySelector(sel), had = box.data.kept;
  if (had && now && had.k === k) return now.replaceWith(had.el);
  if (had) had.fx.cancel();
  box.data.kept = now ? { k, el: now, fx: fx(now) } : null;
}
// Moves a standing decoration to its new place, or makes it: never a second one.
function standOn(run, d, card, at, data, spec) {
  if (!propLive(d) || d.leaving) return run.decorate({ ...spec, at, data: { card: card.el, ...data }, grow: (b) => settleIn(run, b) });
  const moves = d.data.card !== card.el;
  if (moves) d.at = at;
  Object.assign(d.data, data, { card: card.el });
  DECOR.redraw(d);
  if (moves && firstBox(d)) settleIn(run, firstBox(d));
  return d;
}
const WINDOW_AT = { inset: 6, sink: 2 };
function windowOn(run, st, card, p) {
  const S = sprites(), data = winData(p), d = propLive(st.win);
  if (d && !d.leaving && d.data.card === card.el) {
    // another part of the day, weather or water level: it changes softly, never at a cut
    const was = Object.keys(data).map((k) => d.data[k]).join(), now = Object.values(data).join();
    if (was === now) return;
    d.data.look = was;
    Object.assign(d.data, data);
    fadeFrame(run, d, now, 1800, "look");
    return;
  }
  st.win = standOn(run, d, card, st.at, { flip: st.at < st.treeAt, ...data }, {
    id: "barbara-window", zone: "centre-top", ...sizeOf(S.window), ...WINDOW_AT,
    pick: (cards, d) => cards.filter((c) => c.el === d.data.card),
    draw(box) {
      box.el.innerHTML = windowHtml(box.data);
      keepMoving(box, "[data-pane]", `${box.data.fall}${box.data.flip}`, (e) => run.fx(e.firstElementChild, [{ transform: "translateY(0px)" }, { transform: `translateY(${PANE.h * 2}px)` }], { duration: box.data.fall === "flakes" ? 3200 : 700, iterations: Infinity, easing: "linear" }));
    },
  });
}
// The tree's place on card c beside the window's box w (px from its left): GAP px of garden between them, on the side where it covers least of what is drawn above, then the nearest; a narrower gap (GAP_MIN) before covering anything. → { x, cost, gap } or null: no room for a tree.
const GAP = 92, GAP_MIN = 60, TREE_IN = 6;
const treeReach = () => turnReach(sprites().tree.w, sprites().tree.h, [-3, 3]);
function treePlace(c, wx, ww) {
  const t = sprites().tree, R = treeReach(), up = t.h - 2 + R.t;
  if (c.room != null && c.room < up) return null;
  const lo = c.left + TREE_IN, hi = c.left + c.width - TREE_IN - t.w, out = [];
  for (const gap of [GAP, GAP_MIN]) for (const [a, b, x0] of [[lo, wx - gap - t.w, wx - gap - t.w], [wx + ww + gap, hi, wx + ww + gap]]) {
    if (b < a) continue;
    const q = quietX(c, x0 - R.l, t.w + R.l + R.r, up, a - R.l, b - R.l);
    out.push({ x: q.x + R.l, cost: q.cost, gap });
  }
  return out.sort((m, n) => (m.cost > 0.5) - (n.cost > 0.5) || n.gap - m.gap || m.cost - n.cost)[0] || null;
}
const treeWants = (d, c) => { const b = firstBox(d.data.win); return b && b.card.el === c.el ? treePlace(c, b.x, b.w) : null; };
// The tree stands where the window really ended up leaves it room (asked again at every draw, the window drawn before it); the twigs to be cut are on the window's side.
function treeOn(run, st, card, p) {
  const S = sprites();
  st.tree = standOn(run, st.tree, card, 0.5, { win: st.win, cut: p.cutDone, snow: p.snow, wind: p.wind }, {
    id: "barbara-tree", zone: "centre-top", ...sizeOf(S.tree), inset: TREE_IN, sink: 2, reach: treeReach(), slide: false,
    pick(cards, d) {
      const c = cards.find((k) => k.el === d.data.card), q = c && treeWants(d, c);
      if (!q) return [];
      d.at = (q.x + S.tree.w / 2 - c.left) / c.width;
      return [c];
    },
    draw(box) {
      const d = box.data, win = firstBox(d.win), flip = !!win && win.x < box.x;
      box.el.innerHTML = `<div data-sway style="position:absolute;inset:0;transform-origin:50% 100%"></div>`;
      keepMoving(box, "[data-sway]", !!d.wind, (e) => (d.wind ? run.fx(e, [{ transform: "rotate(-2deg)" }, { transform: "rotate(2deg)" }], { duration: 1400, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }) : { cancel() {} }));
      box.el.firstElementChild.innerHTML = frameHtml(S.tree, treeFrame(d.cut, d.snow), 0, 0, { flip, attrs: `data-tree="${d.cut}"`, foot: true });
    },
  });
}
function retire(st, k) {
  const d = propLive(st[k]);
  st[k] = null;
  if (d) DECOR.retire(d);
}
// Where the window goes on card c so that, with the tree, both have room and cover least: { at, treeAt, cost } (fractions of the card), nearest to the side st.side.
function layout(c, st, withTree) {
  const w = sprites().window, lo = c.left + WINDOW_AT.inset, hi = c.left + c.width - WINDOW_AT.inset - w.w, want = Math.min(hi, Math.max(lo, c.left + c.width * st.side - w.w / 2));
  const frac = (x, wide) => (x + wide / 2 - c.left) / c.width;
  let best = null;
  if (withTree) for (let x = lo; x <= hi; x += 4) {
    const t = treePlace(c, x, w.w);
    if (!t) continue;
    const cost = inkCost(c, x, w.w, w.h - 2) + t.cost, k = cost * 10 + (GAP - t.gap) * 4 + Math.abs(x - want);
    if (!best || k < best.k) best = { k, cost, at: frac(x, w.w), treeAt: frac(t.x, sprites().tree.w) };
  }
  // no room for a tree, or none wanted: the window alone, with more of the card on one side
  return best || { cost: withTree ? 1e6 : 0, at: frac(want, w.w), treeAt: st.side > 0.5 ? 0 : 1 };
}
// The card the window stands on: kept while it is measured, else the best of a few that fit; the window's place on it goes to st.at.
function homeCard(run, st, withTree) {
  const w = sprites().window, cards = DECOR.forPass(run.owner).filter((c) => c.room == null || c.room >= w.h), kept = st.card && cards.find((k) => k.el === st.card);
  if (kept) return kept;
  const spot = { w: w.w, up: w.h - 2 }, avoid = [];
  let best = null;
  for (let i = 0; i < 5; i++) {
    const c = pickCard(cards, 240, { room: 60, spot, avoid }) || pickCard(cards, 130, { room: 56, spot, avoid });
    if (!c) break;
    avoid.push(c.el);
    const l = layout(c, st, withTree);
    if (!best || l.cost < best.l.cost) best = { c, l };
    if (l.cost <= 0.5) break;
  }
  st.card = best ? best.c.el : null;
  if (best) Object.assign(st, { at: best.l.at, treeAt: best.l.treeAt });
  return best ? best.c : null;
}

// ---- the stage beside the window
// The hand of a figure stands this far (px) before its middle: held out (F.up), and with the jug's spout in it; the shears' tip (F.reach).
const REACH = { up: 12, spout: 28, shears: 13 };
// From the drawn boxes: dir (the way the person faces at the window: 1 from its left), where it stands there and at the tree, and where it comes from.
// at(col, reach): where it stands with its hand at column col of the window's picture (from its own side; side -1: from the other side).
function stageOf(st, p, card) {
  const win = firstBox(st.win);
  if (!win) return null;
  const tree = firstBox(st.tree), mid = win.x + win.w / 2;
  const dir = tree ? (tree.x + tree.w / 2 < mid ? 1 : -1) : mid - card.l > card.r - mid ? 1 : -1;
  const clamp = (x) => Math.min(card.r - 14, Math.max(card.l + 14, x));
  const col = (c) => (dir > 0 ? win.x + c * 2 + 1 : win.x + win.w - c * 2 - 1);
  const at = (c, reach, side = 1) => clamp(col(c) - dir * side * reach);
  const beside = clamp(col(0) - dir * 4), atTree = tree ? clamp((dir > 0 ? tree.x + 40 : tree.x + tree.w - 40) + dir * REACH.shears) : null; // null: no tree on this card
  return { dir, at, beside, atTree, back: clamp(col(0) - dir * 34), behind: clamp(col(WIN_W - 1) + dir * 34), from: clamp((tree ? atTree : beside) - dir * 70), far: dir > 0 ? card.l + 14 : card.r - 14 };
}

// ---- the person
// Where each thing is pinned on the body (px in its box): before it, and over the vase or at a twig.
const PIN = { bunch: { front: [22, 6], up: [23, -2] }, held: { front: [10, -6] }, jug: { front: [22, 18], up: [26, 4] }, tag: { front: [20, 26], up: [25, 12] } };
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

// One trip with the jug: water into the vase, level by level; the person keeps the jug and takes it away.
async function pour(C, a, run, st, G, levels, mark) {
  C.pose(a, F.up, G.dir);
  hold(a, "jug", 1, "up");
  for (const water of levels) { await $(C.wait(900)); setWin(run, st, { water }); }
  mark();
  await $(C.wait(500));
  hold(a, "jug", 0);
  C.pose(a, F.carry, G.dir);
  await $(C.wait(900));
}
// The quiet beats, in turn: the twigs set straight, a look out at the weather, a stroll past to see them from the other side.
const QUIET = [
  async (X) => {
    const { C, a, G, L, speed, st } = X;
    await $(walkOn(C, L, a, G.at(10, REACH.up), speed));
    C.pose(a, F.up, G.dir);
    await $(C.wait(700));
    straighten(X.run, st);
    await $(C.wait(1500));
    await stepBack(X);
  },
  async (X) => {
    const { C, a, G, L, speed, ctx, run } = X;
    await $(walkOn(C, L, a, G.beside, speed));
    C.pose(a, F.stand, G.dir);
    await $(C.wait(900));
    if (skyLook(ctx) === "palm") { C.pose(a, F.up, G.dir); await $(C.wait(1900)); C.pose(a, F.stand, G.dir); } // a hand to the glass
    else { nod(run, a); await $(C.wait(1600)); }
    await $(C.wait(1400));
  },
  async (X) => {
    const { C, a, G, L, speed, run } = X;
    await $(walkOn(C, L, a, G.behind, speed * 0.8));
    C.pose(a, F.stand, -G.dir);
    await $(C.wait(1500));
    nod(run, a);
    await $(C.wait(2000));
  },
];
// The twigs (and their tags) sway a little in the vase and stand again.
const straighten = (run, st) => { for (const b of boxesOf(st.win)) for (const e of b.el.querySelectorAll("[data-twigs],[data-tags]")) run.fx(e, [0, -2, 2, -2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 1100, easing: "steps(4, end)" }); };
async function stepBack({ C, a, G, L, speed, run }) {
  await $(C.walk(a, L, G.back, speed));
  C.pose(a, a.carry || F.stand, G.dir);
  await $(C.wait(1200));
  nod(run, a);
  await $(C.wait(1400));
}
// One step of each scene, once the person has come; it marks what the date has seen as it is seen.
const SCENE = {
  async ready(X) {
    const { C, a, st, G, D, L, speed, run } = X, n = D.st.filled || 0;
    hold(a, "jug", 0);
    await $(walkOn(C, L, a, G.at(VASE.mid, REACH.spout), speed));
    await pour(C, a, run, st, G, n ? [2, FULL] : [1], () => diaryMark(D, "filled", n + 1));
    await stepBack(X);
  },
  async cut(X) {
    const { C, a, st, G, D, L, speed, run } = X, n = D.st.placed || 0;
    if ((D.st.cut || 0) > n || G.atTree === null) {
      // one was cut before a scroll, or this card has no room for the tree: it is brought in
      if (!((D.st.cut || 0) > n)) diaryMark(D, "cut", n + 1);
      hold(a, "bunch", 0);
      await $(walkOn(C, L, a, G.beside, speed));
    } else {
      await $(walkOn(C, L, a, G.atTree, speed));
      C.pose(a, F.reach, -G.dir); await $(C.wait(1000));
      C.pose(a, F.snip, -G.dir); await $(C.wait(400));
      propSet(run, st.tree, { cut: n + 1 }, false); diaryMark(D, "cut", n + 1);
      hold(a, "bunch", 0);
      C.pose(a, F.carry, -G.dir); await $(C.wait(900));
    }
    await $(C.walk(a, L, G.at(TWIGS[n].stem[0][0], REACH.up), speed));
    LOOKS.inside(a.el); // at the window: indoors
    C.pose(a, F.up, G.dir);
    hold(a, "bunch", 0, "up"); await $(C.wait(900));
    emptyHands(a);
    setWin(run, st, { twigs: n + 1 }); diaryMark(D, "placed", n + 1);
    await $(C.wait(700));
    await stepBack(X);
    LOOKS.inside(a.el, false);
  },
  async tag(X) {
    const { C, a, st, G, D, L, speed, run } = X, n = D.st.hung || 0, last = n === TAGS - 1;
    // the tag's middle column; the last one hangs over the far side: there the person goes round
    const col = TWIGS.filter((t) => t.tag)[n].tag[0] + 2, x = last ? G.at(col, REACH.up, -1) : G.at(col, REACH.up), d = last ? -G.dir : G.dir;
    hold(a, "tag", 0);
    await $(walkOn(C, L, a, x, speed));
    C.pose(a, F.up, d);
    hold(a, "tag", 0, "up"); await $(C.wait(1500));
    emptyHands(a);
    setWin(run, st, { tags: n + 1 }); diaryMark(D, "hung", n + 1);
    await $(C.wait(900));
    if (!last) return stepBack(X);
    await $(C.walk(a, L, G.behind, speed));
    C.pose(a, F.stand, d);
    await $(C.wait(2600));
  },
  async water(X) {
    const { C, a, st, G, D, L, speed, run } = X;
    hold(a, "jug", 0);
    await $(walkOn(C, L, a, G.at(VASE.mid, REACH.spout), speed));
    await pour(C, a, run, st, G, [FULL], () => diaryMark(D, "watered", 1));
    await stepBack(X);
  },
  async sill(X) {
    const { C, a, st, G, D, L, speed, run } = X, n = D.st.swelled || 0;
    await $(walkOn(C, L, a, G.beside, speed * 0.8));
    C.pose(a, F.stand, G.dir);
    await $(C.wait(3000));
    fadeFrame(run, st.win, n + 1, 1800, "bud"); diaryMark(D, "swelled", n + 1);
    await $(C.wait(2600));
    nod(run, a, 600);
    await $(C.wait(2400));
  },
};

// No cards: along the bottom edge with what the scene is about in its hands; it stops halfway.
function noCards(run, ctx, p, side, look) {
  return castPass(run, { side, legs: null, speed: 55, cycle: 520 }, async (C) => {
    const a = actor(run, C, look), E = edgeLeg(side, Math.ceil(a.w / 2)), mid = innerWidth / 2;
    const speed = Math.max(55, Math.abs(mid - E.x0) / 5);
    const cuts = p.scene === "cut" && !p.done; // the twigs of the morning, then the vase they stand in
    hold(a, cuts ? "bunch" : "held", cuts ? 2 : p.twigs ? 1 : 0);
    C.place(a, E.x0, E.y, side);
    if (!(await C.walk(a, E, mid, speed))) return;
    C.pose(a, F.carry, side);
    if (!(await C.wait(3500))) return;
    await C.walk(a, E, E.x1, speed);
  });
}

// ---- the story: one sequence per call
async function play(run, ctx) {
  const st = run.bt || (run.bt = { side: Math.random() < 0.5 ? 0.72 : 0.28, at: 0.5, treeAt: 0, quiet: Math.floor(Math.random() * QUIET.length), card: null, win: null, tree: null });
  const D = diaryOf(run, "barbaraDate"), p = plan(ctx, D.st);
  if (!(await run.settle(1500))) return;
  const card = homeCard(run, st, p.tree), side = Math.random() < 0.5 ? 1 : -1;
  const look = LOOKS.of(ctx, { indoor: p.indoors });
  // the card has left the screen and no other fits: the window goes too
  const bare = () => { retire(st, "win"); retire(st, "tree"); return noCards(run, ctx, p, side, LOOKS.of(ctx)); };
  if (!card) return bare();
  const fresh = !propLive(st.win);
  windowOn(run, st, card, p);
  if (p.tree) treeOn(run, st, card, p); else retire(st, "tree");
  for (let t = 0; t < 1500 && !firstBox(st.win); t += 100) if (!(await run.sleep(100))) return;
  const G = stageOf(st, p, card);
  if (!G) return bare();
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
    await (p.done ? QUIET[st.quiet++ % QUIET.length] : SCENE[p.scene])({ C, a, st, G, D, L, speed, run, ctx });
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
  internals: { BT_PAL, SKY, SCENES, STEPS, FULL, PANE, TAGS, VASE, SKY_PAL, SHOOTS, TWIGS, SWOLLEN, SNOW_ON, VASE_FRAMES, TWIG_FRAMES, TREE_FRAMES, BUNCH, HELD, TAG, FOLK, F, ART, sprites, plan, skyOf, fallOf, vaseFrame, twigFrame, treeFrame },
});
} // end of the show's own code
}
