// sveti-trifun-rs: Sveti Trifun, the winegrowers' day (Serbia, 14 February; in the morning the host carries the round patron-day bread between the rows of a bare vineyard and sets it down on a cloth, a grower bends over a leafless vine and prunes it and wine is poured over that vine; in the afternoon growers stand among the vines, glass in hand, and walk on to the cellar wall; the rest of the day the vineyard stands empty, the pruned vine showing its fresh cuts)
//
// What the sources record (they are named in the about file): growers go out to the bare vineyard, prune at least one vine and pour
// wine over it; the year's host carries the round patron-day bread there; a
// glass of wine is served among the vines and the growers go on to a cellar;
// one source has players at the cellars of Rajac. Snow or rain on the day is
// said to mean a fruitful year, clear weather a dry one.
// The show's own: the shears, the plain clay jug, the winter working clothes,
// the stakes, the loaf's braided rim, the stone wall and the fiddle, and the
// empty vineyard outside the morning and the afternoon.
// Left out: the saint (no image of him in the vineyard), the clergy, the
// blessing and the cutting of the bread (a rite, not acted). Nobody drinks:
// a glass stays at the waist and the wine goes onto the plant.
//
// plan(ctx) decides: the morning → "pruning", the afternoon → "cellar",
// every other time → "resting". The omen is read from the real sky: snow or
// rain, the growers nod; clear, they look up and shake their heads; any
// other sky, no sign.

// ---- art
// Each letter of PAL, and: p shears' blade, q their handle; W wine, V its
// light; B bark, h bark lit, x the fresh cut, t stake; m loaf crust, M its
// side, z glaze; E earth, F earth furrow; G stone, g is PAL's pale blue, I
// stone shade, L mortar light.
const ST_PAL = {
  ...PAL, p: "#dfe4ea", q: "#c0392b", W: "#a3163a", V: "#d8405f", B: "#6e4a30", h: "#a57a50", x: "#f6e2a8", t: "#b59468",
  m: "#c87f37", M: "#8f5524", z: "#f0c57c", E: "#8a6440", F: "#6d4c30", G: "#a7a29a", I: "#77726c", L: "#c9c4bb",
};
// The cast's plain winter working clothes: H cap or scarf on the head, J
// jacket, j its shade, S neck scarf, T trousers, K hair.
const PEOPLE = {
  host: { H: "#5a3a22", J: "#66753a", j: "#4a5628", S: "#c9962e", T: "#44403c", K: "#4a3424" },
  pruner: { H: "#8e2320", J: "#3d6aa6", j: "#2b4c7c", S: "#d9d4c7", T: "#4a3b30", K: "#2e2a2a" },
  pourer: { H: "#3f7a57", J: "#8a5a36", j: "#66401f", S: "#3f7a57", T: "#3b3e48", K: "#8a5a2e" },
  fiddler: { H: "#2e2a2a", J: "#6b3a55", j: "#4f2940", S: "#e8e2d2", T: "#383430", K: "#77706a" },
};
const palOf = (who) => ({ ...ST_PAL, ...PEOPLE[who] });

// A grower, 24 × 22, facing right. Poses: walk 0–3, jump 4, slip 5, stand
// 6, bend with the shears open 7, closed 8, looking up 9, head shaking 10
// and 11, arms forward (the loaf) 12, arm raised forward (the jug) 13, hand
// held out at the waist (a glass) 14.
function grower(o = {}) {
  const g = grid(24, 22), [P, H, V] = pen(g);
  if (o.bend != null) {
    // legs braced, the back bent over, head low, both arms reaching down to the cane
    for (let y = 15; y <= 19; y++) { H(7, 8, y, "T"); H(11, 12, y, "T"); }
    H(6, 8, 20, "k"); H(6, 9, 21, "k"); H(11, 13, 20, "k"); H(11, 14, 21, "k");
    H(7, 11, 14, "T"); H(6, 10, 13, "T");
    H(6, 11, 12, "J"); H(7, 13, 11, "J"); H(8, 15, 10, "J"); H(9, 15, 9, "J"); H(11, 14, 8, "J");
    P(6, 12, "j"); P(7, 11, "j"); P(8, 10, "j"); P(9, 9, "j"); H(11, 12, 8, "j");
    H(15, 18, 6, "H"); H(14, 19, 7, "H"); H(14, 20, 8, "H");
    for (let y = 9; y <= 11; y++) H(16, 19, y, "s");
    V(15, 9, 11, "K"); P(16, 9, "K"); P(18, 10, "k"); H(15, 17, 12, "S");
    for (const [x, y] of [[13, 11], [14, 11], [14, 12], [15, 12], [15, 13], [16, 13], [17, 14]]) P(x, y, "j");
    H(17, 19, 14, "s"); P(18, 13, "s");
    P(20, 13, "q"); P(20, 15, "q"); P(19, 15, "q");
    if (o.bend) { H(21, 23, 14, "p"); }
    else { P(21, 14, "p"); P(22, 13, "p"); P(23, 12, "p"); P(22, 15, "p"); P(23, 16, "p"); }
    return out(g);
  }
  // the head: facing on (right), up, or to the front (a shake)
  const front = o.front != null, up = o.up ? 1 : 0;
  H(10, 13, 0, "H"); H(9, 14, 1, "H");
  if (front) { H(8, 15, 2, "H"); for (let y = 3; y <= 6; y++) H(9, 14, y, "s"); V(9, 3, 4, "K"); V(14, 3, 4, "K"); P(10 + o.front, 4, "k"); P(12 + o.front, 4, "k"); }
  else {
    H(9, up ? 14 : 15, 2, "H");
    for (let y = 3; y <= 6; y++) H(10, 13, y, "s");
    V(9, 3, 5, "K"); P(10, 3, "K");
    if (up) { P(12, 3, "k"); P(14, 4, "s"); } else { P(12, 4, "k"); P(14, 5, "s"); }
  }
  H(10, 13, 7, "S"); P(9, 8, "S");
  for (let y = 8; y <= 14; y++) { H(9, 14, y, "J"); P(9, y, "j"); }
  H(10, 13, 8, "S");
  if (o.legs === "tuck") { H(9, 14, 15, "T"); H(9, 10, 16, "T"); H(13, 14, 16, "T"); H(8, 10, 17, "k"); H(13, 15, 17, "k"); }
  else {
    const [a, b] = o.legs || [0, 0];
    H(10, 13, 15, "T");
    for (let y = 15; y <= 19; y++) { const s = (y - 15) / 4; H(9 + Math.round(a * s), 10 + Math.round(a * s), y, "T"); H(13 + Math.round(b * s), 14 + Math.round(b * s), y, "T"); }
    H(9 + a, 11 + a, 20, "k"); H(9 + a, 11 + a, 21, "k"); H(13 + b, 15 + b, 20, "k"); H(13 + b, 15 + b, 21, "k");
  }
  switch (o.arm) {
    case "carry": for (const [x, y] of [[11, 9], [11, 10], [12, 11], [13, 12], [14, 13], [15, 13]]) P(x, y, "j"); H(16, 17, 13, "s"); break;
    case "pour": for (const [x, y] of [[12, 10], [13, 10], [14, 9], [15, 9], [16, 8]]) P(x, y, "j"); H(17, 18, 8, "s"); P(17, 7, "s"); break;
    case "hold": for (const [x, y] of [[11, 9], [11, 10], [11, 11], [12, 12], [12, 13], [13, 14], [14, 14]]) P(x, y, "j"); H(15, 16, 14, "s"); break;
    case "out": H(14, 18, 10, "J"); P(19, 10, "s"); H(5, 9, 10, "J"); P(4, 10, "s"); break;
    default: V(11, 9, 13, "j"); H(11, 12, 14, "s");
  }
  return out(g);
}
const GROWER = [
  grower({ legs: [-2, 2] }), grower(), grower({ legs: [2, -2] }), grower(),
  grower({ legs: "tuck" }), grower({ legs: [-3, 3], arm: "out" }), grower(),
  grower({ bend: 0 }), grower({ bend: 1 }), grower({ up: true }), grower({ front: 0 }), grower({ front: 1 }),
  grower({ arm: "carry" }), grower({ arm: "pour" }), grower({ arm: "hold" }),
];
const F = { STAND: 6, OPEN: 7, SNIP: 8, UP: 9, SHAKE: 10, CARRY: 12, POUR: 13, HOLD: 14 };
const SNOW = snowTop(GROWER, { rel: true });

// The pruned vine, 24 × 22 (52 × 48 px): a crooked stock with two short arms
// beside a thin stake. 0 uncut (four long canes), 1 the near cane cut, 2
// pruned (short spurs, each with its pale fresh cut, the canes on the
// ground), 3 pruned and given wine.
const CANES = [
  [[7, 13], [5, 9], [4, 6], [1, 3]],
  [[9, 12], [10, 7], [8, 4], [8, 0]],
  [[14, 12], [13, 8], [15, 4], [15, 0]],
  [[17, 13], [19, 10], [20, 6], [23, 3]],
];
const SPURS = [[[7, 13], [6, 11], [6, 10]], [[9, 12], [9, 10], [9, 9]], [[14, 12], [14, 10], [14, 9]], [[17, 13], [19, 12], [19, 11]]];
const path = (grd, pts, ch) => { for (let i = 1; i < pts.length; i++) line(grd, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], ch); };
function vine(f) {
  const g = grid(24, 22), [P, H, V] = pen(g);
  V(17, 6, 21, "t"); // the stake
  path(g, [[12, 21], [11, 18], [13, 16], [11, 14], [12, 13]], "B");
  path(g, [[13, 21], [12, 18], [14, 16], [12, 14], [13, 13]], "B");
  path(g, [[11, 21], [11, 20]], "B");
  path(g, [[13, 20], [13, 19]], "h"); path(g, [[14, 16], [13, 15]], "h");
  path(g, [[7, 13], [9, 12], [11, 13], [14, 12], [17, 13]], "B");
  H(8, 15, 13, "B"); H(12, 13, 12, "h");
  CANES.forEach((c, i) => {
    if (f === 0 || (f === 1 && i > 0)) { path(g, c, "h"); P(c[2][0] - 1, c[2][1], "h"); }
    else { path(g, SPURS[i], "B"); P(SPURS[i][2][0], SPURS[i][2][1], "x"); }
  });
  if (f >= 1) { line(g, 1, 21, 7, 20, "h"); line(g, 3, 20, 5, 19, "h"); }
  if (f >= 2) { line(g, 16, 21, 23, 20, "h"); line(g, 18, 20, 20, 19, "h"); line(g, 3, 21, 9, 21, "h"); }
  if (f === 3) { // the wine on the head of the stock, down the trunk, a little on the ground
    for (const [x, y] of [[10, 12], [11, 12], [12, 12], [13, 12], [11, 13], [12, 13], [13, 13], [14, 13], [15, 13], [12, 14], [12, 15], [13, 16], [12, 17], [12, 18], [12, 19], [9, 14], [15, 14]]) P(x, y, "W");
    P(12, 12, "V"); P(14, 12, "W");
    H(9, 16, 21, "W"); H(11, 14, 20, "W"); H(11, 12, 21, "V");
  }
  return out(g);
}
const VINE = [0, 1, 2, 3].map(vine);
const VINE_SNOW = snowTop(VINE, { maxRow: 13 });
// The other vines, unpruned, small (12 × 12): three shapes.
function small(k) {
  const g = grid(12, 12), [, , V] = pen(g);
  V(8, 3, 11, "t");
  path(g, [[5, 11], [6, 9], [5, 7], [6, 6]], "B");
  path(g, [[2, 7], [4, 6], [8, 6], [10, 7]], "B");
  const tips = [[[0, 2], [3, 0], [7, 0], [11, 3]], [[1, 1], [4, 2], [6, 0], [11, 1]], [[0, 4], [2, 0], [9, 1], [11, 4]]][k];
  [[2, 7], [4, 6], [7, 6], [10, 7]].forEach((a, i) => path(g, [a, tips[i]], "h"));
  return out(g);
}
const SMALL = [0, 1, 2].map(small);
const SMALL_SNOW = snowTop(SMALL, { maxRow: 6 });
// The round loaf, 16 × 9, seen a little from above: a braided rim of two
// shades round the top, a plain swirl in the middle.
const LOAF = [
  "....mmmmmmmm....",
  "..mzMzzMMzzMzm..",
  ".mzzmmmmmmmmzzm.",
  "mMmmmmmzzmmmmmMm",
  "mzzmmmzzzzmmmzzm",
  ".mMzmmmmmmmmzMm.",
  "MMmzzMzMMzMzzmMM",
  ".MMMMMMMMMMMMMM.",
  "...MMMMMMMMMM...",
];
// The cloth it is set on, 28 × 4: 0 lying, 1 in a wind, a stone on each
// corner (clear of the loaf).
const CLOTH = [
  ["............................", "............................", "..nnnnnnnnnnnnnnnnnnnnnnnn..", ".nqnnnnnnnnnnnnnnnnnnnnnnqn."],
  [".GGG....................GGG.", "GIIIG..................GIIIG", "..nnnnnnnnnnnnnnnnnnnnnnnn..", ".nqnnnnnnnnnnnnnnnnnnnnnnqn."],
];
// The plain clay jug (the core's), upright and tipped to pour (rotated, its
// mouth forward); the wine falling from it, two frames.
const JUG_PAL = { ...ST_PAL, T: "#b0643a", t: "#86492a", f: "#e9c38f" };
const TIPPED = Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, c) => CLAY_JUG[7 - c][r]).join(""));
const STREAM = [
  ["VW......", ".WWW....", "...WW...", "....WV..", "....WW..", ".....W..", ".....VW.", ".....WW.", "....W..W"],
  ["WV......", ".WWV....", "...WW...", "....WW..", "....VW..", ".....W..", ".....WW.", ".....VW.", "...W..W."],
];
// A small glass of wine, 5 × 7, only ever held at the waist.
const GLASS = ["n...n", "nWWWn", "nWWWn", ".nnn.", "..n..", "..n..", ".nnn."];
// The fiddle under the chin with its bow, 10 × 8, two bow strokes.
const FIDDLE = [
  ["..p.......", "...p......", "lll.p.....", "llllpaaaaa", ".lll.p....", "......p...", "..........", ".........."],
  ["....p.....", "...p......", "llp.......", "llplaaaaaa", ".pll......", "p.........", "..........", ".........."],
];
// The shears carried closed, 6 × 5, and a cut piece of cane, 6 × 4.
const SHEARS = ["....pp", "q..pp.", ".qpp..", "..qq..", ".q..q."];
const CANE = ["....hh", "..hh.h", "hh....", ".h...."];
const NOTE = ["..kk", "..k.", "..k.", "kkk.", "kk.."];
// A plain stone wall, 40 × 18.
function wall() {
  const g = grid(40, 18), [, H, V] = pen(g);
  for (let y = 2; y <= 17; y++) H(0, 39, y, "G");
  for (let x = 0; x < 40; x++) if (x % 7 < 5) H(x, x, 1, "G");
  H(0, 39, 2, "L");
  for (const y of [6, 10, 14]) H(0, 39, y, "I");
  [[2, [8, 19, 27, 35]], [7, [4, 13, 23, 31]], [11, [9, 17, 28, 36]], [15, [5, 14, 22, 33]]].forEach(([y, xs]) => xs.forEach((x) => { V(x, y, Math.min(17, y + 2), "I"); V(x + 1, y, Math.min(17, y + 2), "L"); }));
  return out(g);
}
const WALL = [wall()];
const WALL_SNOW = snowTop(WALL, { maxRow: 3, thick: 2 });

const people = (who) => ({ frames: GROWER, pal: palOf(who) });
const A = (frames, o = {}) => ({ frames, pal: ST_PAL, ...o }), over = (frames) => A(frames, { ring: false });
const ART = {
  host: people("host"), pruner: people("pruner"), pourer: people("pourer"), fiddler: people("fiddler"),
  snow: over(SNOW), vine: A(VINE), vineSnow: over(VINE_SNOW), small: A(SMALL), smallSnow: over(SMALL_SNOW),
  loaf: A([LOAF]), cloth: A(CLOTH), jug: { frames: [CLAY_JUG], pal: JUG_PAL }, tipped: { frames: [TIPPED], pal: JUG_PAL }, stream: A(STREAM),
  glass: A([GLASS]), shears: A([SHEARS]), cane: A([CANE]), fiddle: A(FIDDLE), note: A([NOTE]), wall: A(WALL), wallSnow: over(WALL_SNOW),
};
const sprites = lazyArt(ART);

// ---- the plan (pure): the scene of the time of day and what the sky does
function omenOf(ctx) {
  if (ctx.family === "rain" || ctx.family === "snow" || ctx.condition === "lightning-rainy") return "glad";
  return ctx.family === "clear" ? "worry" : null;
}
function sceneOf(ctx) {
  if (ctx.phase === "morning") return "pruning";
  return ctx.phase === "afternoon" ? "cellar" : "resting";
}
function plan(ctx) {
  const scene = sceneOf(ctx);
  return {
    scene,
    omen: scene === "resting" ? null : omenOf(ctx),
    vine: scene === "pruning" ? 0 : scene === "cellar" ? 3 : 2, // the heart vine as the sequence starts
    cloth: scene === "pruning" ? (windOf(ctx) >= 2 ? 1 : 0) : null,
    snow: ctx.family === "snow",
    fog: ctx.family === "fog",
    wind: windOf(ctx),
  };
}

// ---- the vineyard on a card: a strip of earth, the far row behind it, the
// cloth (and the loaf, once set down) and the heart vine at the front. All
// positions are px in the box (W wide).
const H = 50, FAR = 10; // the earth strip's height: the far row stands on its far edge
const geo = (W) => {
  const vine = Math.max(124, W - 74);
  return { W, vine, cloth: 54, host: 18, pruner: vine - 28, pourer: vine + 26 };
};
const boxWidth = (cardW) => Math.max(180, Math.min(232, cardW - 12));
function farRow(W, vineX) {
  const xs = [];
  for (let x = 2; x <= W - 26; x += 34) if (Math.abs(x + 12 - vineX) > 34) xs.push(x);
  return xs;
}
function drawVineyard(box) {
  const S = sprites(), d = box.data, G = geo(d.W);
  const earth = d.snow ? ["#f2f5fa", "#cfd8e6"] : [ST_PAL.E, ST_PAL.F];
  let h = `<div data-earth style="position:absolute;left:0;top:${H - FAR}px;width:${d.W}px;height:${FAR}px;opacity:${d.fog ? 0.5 : 0.92};border-radius:6px 6px 0 0;`
    + `background:repeating-linear-gradient(180deg,${earth[0]} 0 3px,${earth[1]} 3px 5px)"></div>`;
  h += `<div data-far style="position:absolute;inset:0;opacity:${d.fog ? 0.28 : 0.72}">`;
  farRow(d.W, G.vine).forEach((x, i) => {
    h += `<div data-farvine style="position:absolute;left:${x}px;top:${H - FAR - S.small.h + 2}px;width:${S.small.w}px;height:${S.small.h}px">`
      + frameHtml(S.small, i % 3, 0, 0) + (d.snow ? frameHtml(S.smallSnow, i % 3, 0, 0) : "") + "</div>";
  });
  h += "</div>";
  if (d.cloth != null) {
    h += frameHtml(S.cloth, d.cloth, G.cloth - S.cloth.w / 2, H - S.cloth.h + 1, { attrs: `data-cloth="${d.cloth}"` });
    if (d.loaf) h += frameHtml(S.loaf, 0, G.cloth - S.loaf.w / 2, H - S.loaf.h - 3, { attrs: "data-loaf" });
  }
  h += frameHtml(S.vine, d.f, G.vine - S.vine.w / 2, H - S.vine.h + 1, { attrs: `data-vine="${d.f}"` });
  if (d.snow) h += frameHtml(S.vineSnow, d.f, G.vine - S.vine.w / 2, H - S.vine.h + 1, { attrs: "data-vine-snow" });
  box.el.innerHTML = h;
  for (const v of box.el.querySelectorAll("[data-farvine]")) sway(v, d.wind, { k: 0.5, origin: "50% 100%" });
}
const dataOf = (p, W) => ({ W, f: p.vine, cloth: p.cloth, loaf: false, snow: p.snow, fog: p.fog, wind: p.wind });
// The card where a thing w wide and up px tall hides the least of what is
// drawn above it: text and controls first (a picture or a graph weighs less,
// docs: the core's ink), then everything; 0 is a blank spot.
const hardOf = (c) => (Array.isArray(c.ink) ? { ...c, ink: c.ink.filter((q) => q.k >= 1) } : c);
function quietest(list, w, up, inset = 6) {
  const need = { w, up, inset };
  return blankFirst(byTop(list).sort((a, b) => blankCost(hardOf(a), need) - blankCost(hardOf(b), need) || blankCost(a, need) - blankCost(b, need)), need)[0] || null;
}
// The card of the vineyard: the one kept for the window, else a new pick.
function vineyardOn(run, p) {
  const W = run.trifun;
  if (propLive(W.vineyard, true)) {
    const d = W.vineyard, want = dataOf(p, d.data.W);
    if (Object.keys(want).some((k) => d.data[k] !== want[k])) { // the vine as this sequence starts, by a cross-fade
      Object.assign(d.data, want);
      DECOR.redraw(d);
      for (const b of boxesOf(d)) run.fx(b.el, [{ opacity: 0.25 }, { opacity: 1 }], { duration: 700, easing: "ease-out" });
    }
    return d;
  }
  const all = DECOR.forDecor(run.owner), own = ownCard(run);
  const wide = (min) => all.filter((c) => c.width >= min && c.el !== own && c.top < innerHeight * 0.85 && (c.room == null || c.room >= 64));
  const card = quietest(wide(192), boxWidth(232), H - 2) || quietest(wide(100), 180, H - 2);
  if (!card) return null;
  W.home = card.el;
  const w = boxWidth(card.width);
  return (W.vineyard = run.decorate({
    id: "vineyard", zone: "centre-top", at: 0.5, w, h: H, inset: 6, sink: 2, data: dataOf(p, w), pick: onCardEl(card.el),
    draw: drawVineyard, grow: (b) => fadeIn(b, 900), leave: fadeOut,
  }));
}
// The plain stone wall on another card (the cellar's side of the story), with
// room left of it for the player: BOX_W × BOX_H px.
const WALL_AT = 34, PLAYER_AT = 14, BOX_H = 46;
function wallOn(run) {
  const W = run.trifun;
  if (propLive(W.wall, true)) return W.wall;
  const sp = sprites().wall, w = WALL_AT + sp.w;
  const list = DECOR.forDecor(run.owner).filter((c) => c.el !== W.home && c.el !== ownCard(run) && c.width >= 130 && (c.room == null || c.room >= 72));
  const card = quietest(list, w, BOX_H - 2, 10);
  if (!card) return null;
  W.cellar = card.el;
  return (W.wall = run.decorate({
    id: "cellar", zone: "top-right", w, h: BOX_H, inset: 10, sink: 2, pick: onCardEl(card.el), grow: (b) => fadeIn(b, 900), leave: fadeOut,
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, 0, WALL_AT, BOX_H - sp.h) + ((box.ctx || {}).family === "snow" ? frameHtml(sprites().wallSnow, 0, WALL_AT, BOX_H - sp.h) : "");
    },
  }));
}
function setVine(run, f) {
  setDecor(run.trifun.vineyard, "f", f);
}

// ---- the growers
// Where things sit in a grower's 52 × 48 box (facing right).
const LOAF_AT = [24, 16], JUG_HELD = [30, 20], JUG_POUR = [34, 10], STREAM_AT = [48, 14], GLASS_AT = [30, 22], FIDDLE_AT = [26, 12], SHEARS_AT = [24, 26];
const UMB = [-2, -16];
const NAMES = { host: { name: "host" }, pruner: { name: "pruner" }, pourer: { name: "pourer" }, fiddler: { name: "fiddler" }, row: { name: "front-vine" } };
// umbrella: only for those with a hand free (the guests of the afternoon).
function member(C, run, look, who, o = {}) {
  const S = sprites();
  return C.actor(S[who], NAMES[who].name, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: o.umbrella ? UMB : null, strips: { snow: S.snow }, glow: 70, mouth: [6, 12] }) });
}
const hold = (a, sp, at, look, f = 0) => wearFrame(a.el, sp, at[0], at[1], look, f);
// Two near-row vines the walkers pass behind: figures of the scene, so that
// they stand in front of those who walk the row.
function frontRow(C, run, L, xs, p) {
  const made = [];
  const S = sprites(), lo = Math.min(L.x0, L.x1) - 20, hi = Math.max(L.x0, L.x1) + 20;
  xs.filter((x) => x >= lo && x <= hi).forEach((x, i) => {
    const a = C.actor(S.small, NAMES.row.name);
    C.pose(a, i % 3);
    C.place(a, x, L.y + 2, 1);
    if (p.snow) run.wear(a.el, S.smallSnow, 0, 0, "snow");
    run.fx(a.el, [{ ...C.at(a, x, L.y + 2), opacity: 0 }, { ...C.at(a, x, L.y + 2), opacity: p.fog ? 0.75 : 1 }], { duration: 600, fill: "backwards" });
    if (p.fog) a.el.style.opacity = "0.75";
    made.push(a);
  });
  return () => Promise.all(made.map((a) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: p.fog ? 0.75 : 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 600)));
}
// The sky's sign: snow or rain and they nod, pleased; a clear sky and they
// look up and shake their heads; else no sign.
async function sign(run, C, M, omen) {
  if (!omen) return C.wait(500);
  if (omen === "glad") {
    for (let k = 0; k < 2; k++) {
      M.forEach((a, i) => nod(run, a, 450 + i * 60));
      if (!(await C.wait(700))) return false;
    }
    return C.wait(300);
  }
  M.forEach((a) => C.pose(a, F.UP));
  if (!(await C.wait(1100))) return false;
  for (let k = 0; k < 6; k++) {
    M.forEach((a) => C.pose(a, F.SHAKE + (k % 2)));
    if (!(await C.wait(260))) return false;
  }
  M.forEach((a) => C.pose(a, F.STAND));
  return C.wait(300);
}
// A cut cane drops from the shears to the ground.
function falls(C, x, y, d) {
  const S = sprites();
  C.run.later(0, () => C.toss(S.cane, 0, { x, y }, { x: x + d * 8, y: y + 20 }, 6, 500, { spin: 80 * d }));
}
// Where the vineyard stands now: its box and the leg along its card that
// reaches both of its ends, or null.
function vineyardAt(run, need) {
  const d = run.trifun.vineyard, b = propLive(d, true) && firstBox(d);
  if (!b) return null;
  const c = DECOR.forPass(run.owner).find((k) => k.el === run.trifun.home && k.room >= need);
  return { b, G: geo(b.data.W), L: c ? cardLeg(c, 1, 14) : null, c };
}

// ---- the morning: the loaf carried in, the vine pruned and given wine
async function pruning(run, ctx, p) {
  vineyardOn(run, p);
  if (!(await run.settle(1500))) return;
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, at = vineyardAt(run, 56);
  const L = at && at.L, S = sprites();
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 68 * k, cycle: 480 / k, stand: F.STAND }, async (C) => {
    const host = member(C, run, look, "host"), pruner = member(C, run, look, "pruner"), pourer = member(C, run, look, "pourer");
    const loaf = hold(host, S.loaf, LOAF_AT, "loaf");
    const jug = hold(pourer, S.jug, JUG_HELD, "jug");
    hold(pruner, S.shears, SHEARS_AT, "shears");
    if (!L) { // no card to walk on: they pass along the bottom of the screen
      C.pose(host, F.CARRY, 1);
      await Promise.all([C.stroll(host, 1, 11000), C.wait(1800).then((ok) => ok && C.stroll(pruner, 1, 11000)), C.wait(3400).then((ok) => ok && C.stroll(pourer, 1, 11000))]);
      return;
    }
    const x = (v) => at.b.x + v, G = at.G, y = L.y;
    const clearRow = frontRow(C, run, L, [x(4), x(G.W - 10)], p);
    const carry = (to) => { // walking with the loaf in both arms
      const d = Math.sign(to - host.x) || 1, x0 = host.x, ms = (Math.abs(to - x0) / host.speed) * 1000;
      C.pose(host, F.CARRY, d);
      run.fx(host.el.sq, [0, -1, 0, -1, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 500, iterations: Math.max(1, Math.ceil(ms / 500)) });
      host.x = to;
      return C.move(host.el, [C.at(host, x0, y), C.at(host, to, y)], ms);
    };
    const hostIn = async () => {
      const far = Math.max(L.x0, x(G.host) - 150);
      await $(C.drop(host, L, far, 1));
      await $(carry(x(G.cloth - 24)));
      await $(C.wait(300));
      C.pose(host, F.CARRY, 1);
      // set down: the loaf goes from the arms onto the cloth
      await $(C.move(loaf, [{ transform: "translate(0,0)" }, { transform: `translate(2px,${H - 36}px)` }], 700, "ease-in"));
      loaf.style.visibility = "hidden";
      setDecor(run.trifun.vineyard, "loaf", true);
      C.pose(host, F.STAND, 1);
      await $(C.walk(host, L, x(G.host)));
      C.pose(host, F.STAND, 1);
      return true;
    };
    const prune = async () => {
      await $(C.wait(1500));
      const from = Math.max(L.x0, x(G.pruner) - 120);
      await $(C.drop(pruner, L, from, 1));
      await $(C.walk(pruner, L, x(G.pruner)));
      const shears = pruner.el.querySelector('[data-look="shears"]');
      if (shears) shears.style.visibility = "hidden"; // in the hands as he bends
      for (const cut of [1, 2]) {
        C.pose(pruner, F.OPEN, 1);
        await $(C.wait(800));
        C.pose(pruner, F.SNIP, 1);
        await $(C.wait(220));
        setVine(run, cut);
        falls(C, x(G.pruner) + 20, y - 20, cut === 1 ? -1 : 1);
        await $(C.wait(500));
        C.pose(pruner, F.OPEN, 1);
        await $(C.wait(350));
        C.pose(pruner, F.SNIP, 1);
        await $(C.wait(450));
      }
      C.pose(pruner, F.STAND, 1);
      if (shears) shears.style.visibility = "";
      return C.wait(300);
    };
    await $(Promise.all([hostIn(), prune()]).then((r) => r.every(Boolean)));
    // the wine, over the vine that was cut
    const end = Math.min(L.x1, x(G.pourer) + 120);
    await $(C.drop(pourer, L, end, -1));
    await $(C.walk(pourer, L, x(G.pourer)));
    C.pose(pourer, F.POUR, -1);
    jug.style.visibility = "hidden";
    const tipped = hold(pourer, S.tipped, JUG_POUR, "tipped");
    await $(C.wait(400));
    const stream = hold(pourer, S.stream, STREAM_AT, "wine");
    const flow = run.loop(stream.querySelector("img"), S.stream.w, 260, 2);
    const splash = () => puff(run, x(G.vine), y - 20, { n: 4, spread: 18, colour: ST_PAL.V, dy: 8 });
    splash();
    await $(C.wait(500));
    setVine(run, 3);
    for (let i = 0; i < 4; i++) { splash(); await $(C.wait(450)); }
    flow.cancel();
    stream.remove();
    tipped.remove();
    jug.style.visibility = "";
    C.pose(pourer, F.STAND, -1);
    await $(C.wait(700));
    await $(sign(run, C, [host, pruner, pourer], p.omen));
    await $(C.wait(900));
    // off the way they came; the loaf stays on its cloth
    const leave = async (a, to, d, wait) => { await $(C.wait(wait)); await $(C.walk(a, L, to)); return C.exit(a, d); };
    await $(Promise.all([leave(pourer, L.x1, 1, 0), leave(pruner, L.x0, -1, 0), leave(host, L.x0, -1, 700)]).then((r) => r.every(Boolean)));
    await clearRow();
  });
  await run.sleep(1500);
}

// ---- the afternoon: among the vines with a glass, then on to the cellar wall
async function cellar(run, ctx, p) {
  vineyardOn(run, p);
  const wl = wallOn(run);
  if (!(await run.settle(1500))) return;
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, S = sprites();
  const need = look.acc === "umbrella" ? 72 : 56, at = vineyardAt(run, need), L = at && at.L;
  const wc = propLive(wl, true) && DECOR.forPass(run.owner).find((c) => c.el === run.trifun.cellar && c.room >= need), wb0 = wc && firstBox(wl);
  const L2 = wc && wb0 ? cardLeg(wc, 1, 14) : null;
  const legs = L ? (L2 ? [L, L2] : [L]) : null;
  await castPass(run, { side: 1, legs, speed: 64 * k, cycle: 480 / k, stand: F.STAND }, async (C) => {
    const who = ["host", "pruner", "pourer"];
    const M = who.map((w) => member(C, run, look, w, { umbrella: true }));
    const G0 = M.map((a) => hold(a, S.glass, GLASS_AT, "glass"));
    M.forEach((a) => C.pose(a, F.HOLD, 1));
    const walk = (a, leg, to) => { // the glass held level as they walk: a gentle glide
      const d = Math.sign(to - a.x) || a.d, x0 = a.x, ms = (Math.abs(to - x0) / a.speed) * 1000;
      if (ms < 30) return Promise.resolve(true);
      C.pose(a, F.HOLD, d);
      run.fx(a.el.sq, [0, -2, 0, -2, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 800, iterations: Math.ceil(ms / 800) });
      a.x = to;
      return C.move(a.el, [C.at(a, x0, a.y), C.at(a, to, a.y)], ms);
    };
    if (!L) {
      G0.forEach((g) => g && (g.style.visibility = ""));
      await Promise.all(M.map((a, i) => C.wait(i * 1500).then((ok) => ok && C.stroll(a, 1, 11000))));
      return;
    }
    const x = (v) => at.b.x + v, G = at.G;
    const clearRow = frontRow(C, run, L, [x(4), x(G.W - 10)], p);
    let fiddler = null, playing = true;
    if (L2) { // one player by the wall, the music rising now and then
      fiddler = member(C, run, look, "fiddler");
      const bow = hold(fiddler, S.fiddle, FIDDLE_AT, "fiddle");
      run.loop(bow.querySelector("img"), S.fiddle.w, 900, 2);
      const fx = wb0.x + PLAYER_AT;
      C.place(fiddler, fx, L2.y, 1);
      C.pose(fiddler, F.HOLD, 1);
      C.move(fiddler.el, [{ ...C.at(fiddler, fx, L2.y), opacity: 0 }, { ...C.at(fiddler, fx, L2.y), opacity: 1 }], 900);
      (async () => { while (playing && (await C.wait(900))) { const b = firstBox(wl); if (b) rise(run, b.el, S.note, PLAYER_AT + 12, 16, { up: 14, ms: 1500, dx: 2 + Math.random() * 8 }); } })();
    }
    const spots = [G.vine + 34, G.vine - 34, G.vine - 80].map(x), faces = [-1, 1, 1];
    await $(Promise.all(M.map(async (a, i) => {
      await $(C.wait(i * 900));
      await $(C.drop(a, L, Math.max(L.x0, spots[i] - 110), 1));
      await $(walk(a, L, onLeg(L, spots[i])));
      C.pose(a, F.HOLD, faces[i]);
      return true;
    })).then((r) => r.every(Boolean)));
    for (let i = 0; i < 3; i++) { // talk: one after another, a nod; the glass stays at the waist
      await $(C.wait(600));
      nod(run, M[i], 600);
    }
    await $(C.wait(700));
    if (p.omen) {
      G0.forEach((g) => (g.style.visibility = "hidden"));
      await $(sign(run, C, M, p.omen));
      G0.forEach((g) => (g.style.visibility = ""));
      M.forEach((a, i) => C.pose(a, F.HOLD, faces[i]));
    }
    await $(C.wait(900));
    await $(Promise.all(M.map(async (a, i) => {
      await $(C.wait(i * 600));
      await $(walk(a, L, L.x1));
      if (L2) {
        await $(C.jump(a, L2.x0, L2.y, 30 + Math.abs(L2.x0 - a.x) * 0.15));
        C.land(a, L2);
        C.pose(a, F.HOLD, 1);
        await $(walk(a, L2, L2.x1));
      }
      return C.exit(a, 1);
    })).then((r) => r.every(Boolean)));
    playing = false;
    if (fiddler) await $(C.move(fiddler.el, [{ ...C.at(fiddler, fiddler.x, fiddler.y), opacity: 1 }, { ...C.at(fiddler, fiddler.x, fiddler.y), opacity: 0 }], 900));
    await clearRow();
  });
  await run.sleep(1500);
}

// ---- the rest of the day: the vineyard empty, the pruned vine
async function resting(run, ctx, p) {
  vineyardOn(run, p);
  await run.sleep(9000);
}
const PLAY = { pruning, cellar, resting };

async function trifun(run, ctx) {
  run.trifun = run.trifun || {};
  const p = plan(ctx), W = run.trifun;
  if (p.scene !== "cellar" && propLive(W.wall, true)) { DECOR.retire(W.wall); W.wall = null; }
  await PLAY[p.scene](run, ctx, p);
}

defineSeason({
  id: "sveti-trifun-rs",
  name: "Sveti Trifun",
  since: "0.3.4",
  aka: ["Свети Трифун", "Trifundan", "Трифундан"],
  cultures: ["serbia"],
  date: DATE.fixed(2, 14),
  region: "Wine-growing districts",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: trifun,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the grower with shears", select: '[data-sf-actor="pruner"]' },
    decor: { name: "the vineyard", id: "vineyard", min: 1 },
  },
  internals: { ART, ST_PAL, PEOPLE, GROWER, VINE, SMALL, LOAF, CLOTH, GLASS, TIPPED, STREAM, CLAY_JUG, F, plan, sceneOf, omenOf, geo, boxWidth, farRow, sprites },
});
