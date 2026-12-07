// Skyfolk 0.2.8, show file "vinte-e-cinco-de-abril-pt": built from src/seasons/vinte-e-cinco-de-abril-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "vinte-e-cinco-de-abril-pt";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, bob, cast, castPass, defineSeason, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, glowHtml, grid, groupPass, hl, keepChoice, lazyArt, legDir, legOnCard, line, onActor, out, pinOn, puff, px, routeVia, setDecor, setFrame, shadesOn, shown, snowTop, stretchLeg, sway, wearFrame, windOf } = K;
{ // the show's own code
// vinte-e-cinco-de-abril-pt: 25 de Abril, red carnations and nothing else (Portugal, 25 April only: no lead-up, no afterglow; a grandfather, a child and a neighbour fill a jar on a windowsill at dawn, the child gives a carnation for the grandfather's buttonhole in the morning, the three walk the card tops with a carnation in hand in the afternoon, and at dusk the child's flower joins the jar as the window lights)
//
// One day, one flower. Everything on screen is a carnation in a jar on a
// windowsill, a carnation in a buttonhole, or a carnation in the hand of
// someone walking. The only red is on the petals; nobody wears red or green.
//   night, small hours  the window lit, the jar empty; the grandfather (or
//                       the neighbour) brings a paper-wrapped bunch and sets
//                       the first carnation in the jar.
//   dawn                the child takes flowers from his bunch, one by one,
//                       and sets them in the jar on tiptoe (one to three).
//   morning             the child gives him a carnation and it goes into his
//                       buttonhole.
//   afternoon           the three walk the card tops, a carnation in every
//                       hand, and stop once to hold them at chest height.
//   dusk                the child adds hers to the jar (four) and the window
//                       lights.
//   night, evening      the lit window with its jar; a late walker touches
//                       the buttonhole.
// Weather changes only the care: umbrellas and flowers held close in rain,
// snow brushed off the flowers, the jar taken in behind the glass in a
// storm, exceptional weather or a frost, the jar topped up in the heat,
// leaning stems and cupped hands in wind. The flower is never dropped,
// broken or wilted.

// ---- art
const AB_PAL = {
  ...PAL,
  R: "#d8232a", // carnation red (petals only)
  D: "#9c1620", // petal shade
  P: "#f0626a", // the frill's light edge
  E: "#5fa356", // stem, calyx and leaves
  J: "#6f7f99", j: "#55627a", // the grandfather's slate jacket, its shade and lapel line
  C: "#e8dcc0", c: "#cfc2a2", // the neighbour's cream cardigan, the wall's plaster; their shade
  x: "#b8b8b8", // grey hair, the stone sill and lintel
  q: "#eef6fa", // glass
  W: "#ffd98a", // lit panes
  M: "#b08a5a", // brown wrapping paper
};
const B12 = ".".repeat(12), B14 = ".".repeat(14);

// The carnation: a ragged frilled top, a full head shaded below, a long
// narrow green cup under it (the cup tells it from a rose), a thin stem
// with one pair of narrow leaves.
const HEAD = ["P.P.P", "RRRRR", "RRDRR", ".DRD."];
const CUP = [".EEE.", "..E.."];
// In the hand (5 × 10). Frames: 0 upright, 1 leaning in the wind, 2 a drop
// of rain on it, 3 snow on its points.
const CRAVO0 = [...HEAD, ...CUP, "E.E.E", ".EEE.", "..E..", "..E.."];
const CRAVO = [CRAVO0, fr(CRAVO0, { 4: "EEE..", 5: ".E..." }), fr(CRAVO0, { 0: "PgP.P" }), fr(CRAVO0, { 0: "n.n.n" })];
// Standing in the jar, on a long stem (5 × 14). Frames: 0 upright, 1 leaning
// left, 2 leaning right, 3 a drop, 4 snow on the points.
const FLOR0 = [...HEAD, ...CUP, "..E..", "E.E.E", ".EEE.", "..E..", "..E..", "..E..", "..E..", "..E.."];
const lean = (rows, n, dx) => rows.map((r, i) => (i >= n ? r : dx < 0 ? `${r.slice(1)}.` : `.${r.slice(0, -1)}`));
const FLOR = [FLOR0, lean(FLOR0, 6, -1), lean(FLOR0, 6, 1), fr(FLOR0, { 0: "PgP.P" }), fr(FLOR0, { 0: "n.n.n" })];
// A small bunch in a cone of brown paper (7 × 11). Frames: 0 three heads,
// 1 two, 2 one, 3 the empty paper.
const CONE = ["MMMMMMM", ".MMlMM.", ".MMMlM.", "..MMlM.", "..MMM..", "...Ml..", "...M..."];
const RAMO = [
  ["PP.P.PP", "RRRRRRR", "RDRDRDR", ".E.E.E.", ...CONE],
  [".PP.PP.", ".RRRRR.", ".RDRDR.", "..E.E..", ...CONE],
  ["..P.P..", "..RRR..", "..RDR..", "...E...", ...CONE],
  [".......", ".......", ".......", ".......", "MM...MM", ...CONE.slice(1)],
];
// A small plain cup of water (4 × 4), for topping up the jar in the heat.
const COPO = ["q..q", "qggq", "qggq", ".qq."];
// The glass jam jar (7 × 8). Frames: 0 water at half, 1 near the rim, 2 a
// frost glint.
const JAR0 = ["vvvvvvv", "vqqqqqv", "vqqqqqv", "vqqqqqv", "vgggggv", "vgggggv", "vgggggv", ".vvvvv."];
const JARRA = [JAR0, fr(JAR0, { 2: "vgggggv", 3: "vgggggv" }), fr(JAR0, { 1: "vnqqqnv", 2: "vqqqqnv" })];
// A slice of a house wall standing on the card (24 × 28), a ground-floor
// window: a stone lintel, a wide opening in a white frame with one upright
// and one cross bar (the lit panes show either side of the jar), plain
// shutters folded open, a stone sill standing proud. Frames: 0 by
// day, 1 lit, 2 by day with snow on the lintel and sill, 3 lit with snow.
function janela(lit, snow) {
  const g = grid(24, 28);
  for (let y = 0; y < 28; y++) { hl(g, 0, 22, y, "C"); px(g, 23, y, "c"); }
  hl(g, 2, 21, 1, "x"); hl(g, 2, 21, 2, "x");
  for (let y = 3; y <= 18; y++) { hl(g, 0, 2, y, y % 2 ? "a" : "b"); hl(g, 21, 23, y, y % 2 ? "a" : "b"); hl(g, 3, 20, y, "n"); }
  for (const [x0, x1] of [[4, 10], [13, 19]]) for (const [y0, y1] of [[4, 9], [11, 17]]) for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, lit ? "W" : "k");
  if (!lit) for (const [x, y] of [[5, 5], [6, 6], [14, 5], [15, 6], [5, 12], [14, 12]]) px(g, x, y, "v");
  hl(g, 1, 22, 19, "x"); hl(g, 1, 22, 20, "x"); hl(g, 2, 21, 21, "c");
  if (snow) { hl(g, 2, 21, 0, "n"); hl(g, 1, 22, 19, "n"); }
  return out(g);
}
const JANELA = [janela(false, false), janela(true, false), janela(false, true), janela(true, true)];
// The lower panes' glaze, drawn over the jar when it stands inside (18 × 8).
const VIDRO = Array.from({ length: 8 }, (_, y) => (y === 7 ? "n".repeat(18) : "ngggggggnngggggggn"));

// The walkers, facing right. Frames: 0–3 walk, 4 jump, 5 slip, 6 one hand
// forward at chest height, 7 hand at the lapel, 8 (the child) on tiptoe
// with one arm straight up to the sill (the grown-ups: a copy of 6), 9 a
// hand cupped at the chest round the flower, 10 standing, head tipped up.
const FR = { stand: 0, jump: 4, slip: 5, hold: 6, pin: 7, reach: 8, cup: 9, look: 10 };
function grown(head, up, coat, poses, legs) {
  const f = (h, c, l) => [...h, ...c, ...l];
  return [
    f(head, coat, legs.stand), f(head, coat, legs.stride), f(head, coat, legs.stand), f(head, coat, legs.stride),
    f(head, fr(coat, poses.out), legs.tuck), f(head, fr(coat, poses.out), legs.splay),
    f(head, fr(coat, poses.hold), legs.stand), f(head, fr(coat, poses.pin), legs.stand), f(head, fr(coat, poses.hold), legs.stand),
    f(head, fr(coat, poses.cup), legs.stand), f(fr(head, up), coat, legs.stand),
  ];
}
// Arms on the coat's rows (3: chest, 4: waist, 5: the hands at the sides).
const arms = (k, e) => ({
  out: { 3: `.s${k}${k}${k}${k}${e}${e}${k}${k}${k}${k}s.`, 5: `..${k}${k}${k}${k}${e}${k}${k}${k}${k}${k}..` },
  hold: { 3: `..${k}${k}${k}${k}${e}${e}${k}${k}${k}${k}${k}s`, 5: `..s${k}${k}${k}${e}${k}${k}${k}${k}...` },
  pin: { 3: `..${k}${k}${k}${k}${e}${e}${k}${k}s${k}..`, 5: `..s${k}${k}${k}${e}${k}${k}${k}${k}...` },
  cup: { 3: `..${k}${k}${k}${k}${e}${e}${k}${k}${k}s..`, 4: `..${k}${k}${k}${k}${e}${k}${k}${k}${k}s..`, 5: `..s${k}${k}${k}${e}${k}${k}${k}${k}...` },
});
// The grandfather (14 × 22): short grey hair, bare head, a slate jacket with
// its lapel line over a white shirt, brown trousers, dark shoes.
const AVO = grown(
  ["....xxxxxx....", "...xxxxxxxx...", "...xssssssx...", "...xskssks....", "....ssssss....", ".....ssss....."],
  { 2: "...xskssksx...", 3: "....ssssss...." },
  ["...JJjnnjJJ...", "..JJJjnnjJJJ..", "..JJJJnnJJJJ..", "..JJJJjjJJJJ..", "..JJJJjJJJJJ..", "..sJJJjJJJJs..", "...JJJjJJJJ..."],
  arms("J", "j"),
  {
    stand: ["...aaaaaaaa...", "....aaaaaa....", "....aa..aa....", "....aa..aa....", "....aa..aa....", "....aa..aa....", "....aa..aa....", "....aa..aa....", "...kkk..kkk..."],
    stride: ["...aaaaaaaa...", "....aaaaaa....", "....aa..aa....", "...aa....aa...", "...aa....aa...", "..aa......aa..", "..aa......aa..", "..aa......aa..", ".kkk......kkk."],
    tuck: ["...aaaaaaaa...", "...aa....aa...", "..aa......aa..", "..kk......kk..", B14, B14, B14, B14, B14],
    splay: ["...aaaaaaaa...", "...aa....aa...", "..aa......aa..", "..aa......aa..", ".aa........aa.", ".aa........aa.", "aa..........aa", "aa..........aa", "kk..........kk"],
  },
);
// The neighbour (14 × 21): dark hair in a low bun, a cream cardigan with
// its front edge, a denim skirt, dark shoes.
const SKIRT = ["...uuuuuuuu...", "...uuuuuuuu...", "..uuuuuuuuuu..", "..uuuuuuuuuu.."];
const VIZINHA = grown(
  ["....kkkkkk....", "...kkkkkkkk...", "..kkssssssk...", ".kkkskssks....", "..kkssssss....", ".....ssss....."],
  { 2: "..kkskssksk...", 3: ".kkkssssss...." },
  ["...CCcnncCC...", "..CCCcnncCCC..", "..CCCCnncCCC..", "..CCCCccCCCC..", "..CCCCcCCCCC..", "..sCCCcCCCCs.."],
  arms("C", "c"),
  {
    stand: [...SKIRT, ".....s..s.....", ".....s..s.....", ".....s..s.....", ".....s..s.....", "....kk..kk...."],
    stride: [...SKIRT, "....s....s....", "....s....s....", "...s......s...", "...s......s...", "..kk......kk.."],
    tuck: [...SKIRT, "....s....s....", "...kk....kk...", B14, B14, B14],
    splay: [...SKIRT, "...s......s...", "..s........s..", "..s........s..", ".s..........s.", "kk..........kk"],
  },
);
// The child (12 × 16): a brown bob, a white shirt under denim dungarees with
// a light bib, brown shoes; two clear rows over the head for the arm of
// frame 8.
const K_HEAD = [B12, B12, "...bbbbbb...", "..bbbbbbbb..", "..bskssksb..", "..bssssssb..", "....ssss...."];
const K_BODY = ["..nnnnnnnn..", "..nvvvvvvn..", "..nvvvvvvn..", "..suuuuuus..", "...uuuuuu..."];
const K_LEGS = {
  stand: ["...uu..uu...", "...uu..uu...", "...uu..uu...", "...aa..aa..."],
  stride: ["...uu..uu...", "..uu....uu..", "..uu....uu..", ".aa......aa."],
  tuck: ["..uu....uu..", "..aa....aa..", B12, B12],
  splay: ["..uu....uu..", ".uu......uu.", "uu........uu", "aa........aa"],
};
const kid = (body, legs, head = K_HEAD) => [...head, ...fr(K_BODY, body), ...legs];
const CRIANCA = [
  kid({}, K_LEGS.stand), kid({}, K_LEGS.stride), kid({}, K_LEGS.stand), kid({}, K_LEGS.stride),
  kid({ 2: ".snvvvvvvns.", 3: "...uuuuuu..." }, K_LEGS.tuck), kid({ 2: ".snvvvvvvns.", 3: "...uuuuuu..." }, K_LEGS.splay),
  kid({ 2: "..nvvvvvvnss", 3: "..suuuuuu..." }, K_LEGS.stand),
  kid({ 2: "..nvvvvsvn..", 3: "..suuuuuu..." }, K_LEGS.stand),
  ["..........s.", "...bbbbbb.s.", "..bbbbbbbbs.", "..bskssksbn.", "..bssssssbn.", "....ssss..n.", "..nnnnnnnn..", "..nvvvvvvn..", "..nvvvvvvn..", "..suuuuuu...", "...uuuuuu...", "...uu..uu...", "...uu..uu...", "...uu..uu...", "...aa..aa...", "....a...a..."],
  kid({ 2: "..nvvvvvsn..", 3: "..suuuuus..." }, K_LEGS.stand),
  kid({}, K_LEGS.stand, fr(K_HEAD, { 3: "..bskssksb..", 4: "..bssssssb.." })),
];
// Where the free hand is on each frame (art px of the body): the flower
// stands in it.
const G_HANDS = [[11, 11], [11, 11], [11, 11], [11, 11], [12, 9], [12, 9], [13, 9], [10, 9], [13, 9], [11, 9], [11, 11]];
const HANDS = { avo: G_HANDS, vizinha: G_HANDS, crianca: [[10, 10], [10, 10], [10, 10], [10, 10], [10, 9], [10, 9], [11, 9], [7, 10], [10, 0], [8, 10], [10, 10]] };
// What a hand holds, and the pixel of it in the hand. The child holds her
// carnation higher up the stem and out in front, so its head stays under her
// face; a second one stands further out, not nearer.
const GRIP = { cravo: [2, 6], ramo: [3, 8], copo: [1, 3] };
const KID_GRIP = { cravo: [2, 4] };

// The buttonhole (3 × 3) on each frame of a figure's outlined grid (pinOn):
// two rows under the first row of the coat colour, inside its front edge.
const MARK = ["RPR", "DRD", ".E."];
const lapelOf = (frames, coat, down) => pinOn(frames, coat, MARK, { down });
const snowOf = (frames) => snowTop(frames, { rel: true });
const shadesOf = (frames) => shadesOn(frames, (f, i) => {
  if (i === FR.look) return null;
  const y = f.findIndex((r) => r.includes("skssks"));
  return y < 0 ? null : [y, f[y].indexOf("skssks") + 1, f[y].indexOf("skssks") + 4];
});

const ART = {
  avo: { frames: AVO, pal: AB_PAL },
  vizinha: { frames: VIZINHA, pal: AB_PAL },
  crianca: { frames: CRIANCA, pal: AB_PAL },
  avoSnow: { frames: snowOf(AVO), ring: false, pal: AB_PAL },
  vizinhaSnow: { frames: snowOf(VIZINHA), ring: false, pal: AB_PAL },
  criancaSnow: { frames: snowOf(CRIANCA), ring: false, pal: AB_PAL },
  avoShades: { frames: shadesOf(AVO), ring: false, pal: AB_PAL },
  vizinhaShades: { frames: shadesOf(VIZINHA), ring: false, pal: AB_PAL },
  criancaShades: { frames: shadesOf(CRIANCA), ring: false, pal: AB_PAL },
  avoLapela: { frames: lapelOf(AVO, "J"), ring: false, pal: AB_PAL },
  vizinhaLapela: { frames: lapelOf(VIZINHA, "C"), ring: false, pal: AB_PAL },
  criancaLapela: { frames: lapelOf(CRIANCA, "v", 0), ring: false, pal: AB_PAL },
  cravo: { frames: CRAVO, pal: AB_PAL },
  ramo: { frames: RAMO, pal: AB_PAL },
  copo: { frames: [COPO], pal: AB_PAL },
  janela: { frames: JANELA, pal: AB_PAL },
  jarra: { frames: JARRA, pal: AB_PAL },
  flor: { frames: FLOR, pal: AB_PAL },
  vidro: { frames: [VIDRO], ring: false, pal: AB_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const PHASE_SCENE = { dawn: "fill", morning: "pin", afternoon: "avenue", dusk: "home" };
// How many carnations stand in the jar as a scene starts, and as it ends.
const JAR = { first: [0, 1], fill: [1, 3], pin: [3, 3], avenue: [3, 3], home: [3, 4], sill: [4, 4] };
// One sequence → { scene, jar: { from, to }, where (sill | inside), lit, flor
// (the jar's flowers: 0, 1 leaning and swaying, 3 a drop, 4 snow), hand (the
// hand flower's frame), hold (open | close), stop, water, brush }.
function plan(ctx) {
  const f = ctx.family, wind = windOf(ctx) >= 2;
  const scene = ctx.phase === "night" ? (ctx.rising === true ? "first" : "sill") : PHASE_SCENE[ctx.phase] || "avenue";
  const where = f === "storm" || f === "exceptional" || ctx.band === "freezing" ? "inside" : "sill", sill = where === "sill";
  return {
    scene, jar: { from: JAR[scene][0], to: JAR[scene][1] }, where,
    lit: ctx.phase === "dusk" || ctx.phase === "night" || f === "fog",
    flor: !sill ? 0 : f === "snow" ? 4 : f === "rain" ? 3 : wind ? 1 : 0,
    hand: f === "snow" ? 3 : f === "rain" || f === "storm" ? 2 : wind ? 1 : 0,
    hold: f === "rain" || f === "storm" || f === "snow" || wind ? "close" : "open",
    stop: f !== "storm" && f !== "exceptional",
    water: ctx.band === "hot" && sill && f !== "rain" && f !== "snow",
    brush: f === "snow" && sill,
  };
}
// The jar's frame: frost glint inside in a frost, water near the rim in rain
// or once topped up.
const jarFrame = (ctx, P = plan(ctx), watered = false) => (P.where === "inside" && ctx.band === "freezing" ? 2 : ctx.family === "rain" || watered ? 1 : 0);
// The flower in slot i of the jar: leaning alternately in the wind, the one
// to be tended leaning.
const florFrame = (dt, i) => (i === dt.tend ? 1 : dt.flor === 1 ? 1 + (i % 2) : dt.flor);
// Who walks in a sequence (k counts the window's sequences): [kind, hand
// flowers, lapel on, carries the bunch] each, the first leading, and who
// receives at the morning hand-over.
function castOf(P, k, storm) {
  const L = (on) => on || storm;
  switch (P.scene) {
    case "first": return { list: [[k % 3 === 2 ? "vizinha" : "avo", 0, L(false), 1]] };
    case "fill": return { list: [["crianca", 0, false, 0], ["avo", 0, L(false), 1]] };
    case "pin": {
      const other = k % 3 === 2; // the grandfather wears his already: the neighbour gets hers
      const list = other ? [["crianca", 2, false, 0], ["vizinha", 0, L(false), 0], ["avo", 1, true, 0]] : [["crianca", 2, false, 0], ["avo", 0, L(false), 0], ["vizinha", 1, true, 0]];
      return { list, own: k % 4 === 3 };
    }
    case "avenue": {
      const order = [["crianca", 1, false, 0], ["avo", 1, true, 0], ["vizinha", 1, true, 0]];
      const r = k % 3, list = [...order.slice(r), ...order.slice(0, r)];
      return { list, ahead: r === 0 }; // when the child leads (one in three), she runs ahead
    }
    case "home": return { list: k % 2 ? [["crianca", 1, false, 0], ["vizinha", 1, true, 0], ["avo", 1, true, 0]] : [["crianca", 1, false, 0], ["avo", 1, true, 0], ["vizinha", 1, true, 0]] };
    default: return { list: k % 2 ? [["avo", 0, true, 0], ["crianca", 1, false, 0]] : [["vizinha", 1, true, 0]] };
  }
}
// A test switch: k forces the sequence counter.
const FORCE = { k: null };

// ---- the windows
const FLOR_AT = [[-4, 0], [-1, -2], [2, -1], [5, -3]];
// The light of the lit window: warm and strong enough to read on a white card.
const LAMP = "radial-gradient(circle, rgba(255,196,84,.95) 0, rgba(255,200,96,.6) 30%, rgba(255,210,120,0) 70%)";
// The wall with its window, the jar on the sill (or inside, behind the
// glass) and its flowers, the light when lit.
function drawWindow(box, S) {
  const dt = box.data, sp = S.janela, snow = dt.snow ? 2 : 0, cx = sp.w / 2, inside = dt.where === "inside", jb = inside ? 40 : 42;
  let h = frameHtml(sp, snow, 0, 0, { attrs: 'data-k="wall"' }) + frameHtml(sp, snow + 1, 0, 0, { attrs: 'data-k="lit"', style: `opacity:${dt.lit ? 1 : 0}` })
    + `<div data-k="glow" style="position:absolute;inset:0;opacity:${dt.lit ? 1 : 0}">${glowHtml(48, cx, 24, LAMP)}</div>`;
  for (let i = 0; i < Math.min(4, dt.jar); i++) {
    const [ox, oy] = FLOR_AT[i];
    h += frameHtml(S.flor, florFrame(dt, i), cx + ox * 2 - S.flor.w / 2, jb - 4 - S.flor.h + oy * 2, { attrs: `data-k="flor" data-i="${i}"`, foot: true });
  }
  h += frameHtml(S.jarra, dt.jarF, cx - S.jarra.w / 2, jb - S.jarra.h, { attrs: 'data-k="jarra"' });
  if (inside) h += frameHtml(S.vidro, 0, 8, 24, { attrs: 'data-k="vidro"', style: "opacity:.45" });
  box.el.innerHTML = h;
  if (dt.flor === 1 && !inside) box.el.querySelectorAll('[data-k="flor"]').forEach((el) => sway(el, 2, { origin: "50% 100%", k: 0.6 }));
}
function windowDecor(run, S, id, at, data, ok) {
  return run.decorate({
    id, zone: "centre-top", at, w: S.janela.w, h: S.janela.h, inset: 14, sink: 0, data,
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= 140 && c.top < innerHeight * 0.85 && ok(c)),
    draw: (box) => drawWindow(box, S),
    grow: (box) => fadeIn(box, 700),
    leave: (g) => fadeOut(g, 900),
  });
}
const homeEl = (st) => { const b = firstBox(st.home); return b ? b.card.el : null; };
// The look of a window for this sequence.
const winLook = (ctx, P, st, jar, lit) => ({ jar, lit, where: P.where, snow: ctx.family === "snow", jarF: jarFrame(ctx, P, st.watered), flor: P.flor, tend: -1 });
function setWin(d, look) { if (d && !d.dead) { Object.assign(d.data, look); DECOR.redraw(d); } }
// A new flower in the jar: it grows up from its foot in three steps.
function popIn(run, st) {
  const d = st.home;
  if (!d || d.dead) return;
  d.data.jar = Math.min(4, d.data.jar + 1);
  DECOR.redraw(d);
  const b = firstBox(d), el = b && b.el.querySelector(`[data-k="flor"][data-i="${d.data.jar - 1}"]`);
  if (el) run.fx(el, [{ transform: "scale(.3)" }, { transform: "scale(1)" }], { duration: 300, easing: "steps(3)" });
}
// The light comes up slowly: the lit panes over 1.2 s, the glow over 2 s.
function lightUp(run, st) {
  const d = st.home;
  if (!d || d.dead || d.data.lit) return;
  d.data.lit = true;
  const b = firstBox(d);
  if (!b) return;
  for (const [k, ms] of [["lit", 1200], ["glow", 2000]]) {
    const el = b.el.querySelector(`[data-k="${k}"]`);
    if (el) { el.style.opacity = "1"; run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-in-out" }); }
  }
}
// The jar in viewport px (its middle), or null.
const jarAt = (st) => { const b = firstBox(st.home); return b ? { x: b.x + b.w / 2, y: b.y + 30, g: st.home.g } : null; };

// ---- the walkers
// data-sf-actor names, written as name: "…" (the shared self-test check reads them so)
const WHO = { avo: { name: "avo" }, vizinha: { name: "vizinha" }, crianca: { name: "crianca" } };
const KINDS = {
  avo: { umbrella: [6, -14], mouth: [6, 10] },
  vizinha: { umbrella: [6, -14], mouth: [6, 10] },
  crianca: { umbrella: [4, -14], mouth: [5, 12] },
};
// The shared looks, the lapel strip (hidden until pinned), the carnations
// in the hand, the bunch.
function dressAs(run, S, m, look, P) {
  return (el, a) => {
    a.kind = m.kind;
    a.lapela = run.wear(el, S[`${m.kind}Lapela`], null, null, "lapela");
    a.lapela.style.opacity = m.lapel ? "1" : "0";
    a.pins = [];
    for (let i = 0; i < 2; i++) {
      const c = wearFrame(el, S.cravo, 0, 0, "cravo", P.hand);
      c.style.opacity = i < m.hand ? "1" : "0";
      c.dx = i ? (m.kind === "crianca" ? 4 : -4) : 0;
      a.pins.push([c, "cravo"]);
    }
    a.cravo = a.pins.map((p) => p[0]);
    if (m.ramo) { a.ramo = wearFrame(el, S.ramo, 0, 0, "ramo", m.ramo - 1); a.pins.push([a.ramo, "ramo"]); }
    LOOKS.dress(run, el, look, { umbrella: KINDS[m.kind].umbrella, strips: { snow: S[`${m.kind}Snow`], shades: S[`${m.kind}Shades`] }, glow: 80, mouth: KINDS[m.kind].mouth });
  };
}
// The things in the hand follow the hand of the frame shown.
function placePins(a, f) {
  const i = f === -1 ? 0 : typeof f === "object" ? f.from : f, h = HANDS[a.kind] && HANDS[a.kind][i];
  if (!h || !a.pins) return;
  for (const [el, what] of a.pins) {
    if (!el.isConnected) continue;
    const g = (a.kind === "crianca" && KID_GRIP[what]) || GRIP[what];
    el.style.left = `${(h[0] - g[0]) * 2 + (el.dx || 0)}px`;
    el.style.top = `${(h[1] - g[1]) * 2}px`;
  }
}
const show = (run, el, on, ms = 250) => {
  if (!el) return;
  run.fx(el, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: ms, fill: "forwards" });
  el.style.opacity = on ? "1" : "0";
};
// The hand's middle in viewport px for frame f.
const handAt = (a, f) => { const h = HANDS[a.kind][f]; return onActor(a, [(h[0] + 1) * 2 + 1, (h[1] + 1) * 2 + 1]); };

// ---- one pass
const GAP = 28;
async function pass(run, st, S, ctx, P, side, k) {
  const look = LOOKS.of(ctx), hk = look.hurry ? LOOKS.HURRY : 1, storm = ctx.family === "storm";
  const speed = (P.scene === "home" ? 50 : 58) * hk, cycle = 520 / hk;
  const el = homeEl(st), cast = castOf(P, k, storm);
  const legs0 = routeVia(run, { side, room: 56, max: 4, ...(el ? { want: new Set([el]) } : {}) });
  const holdF = P.hold === "close" ? FR.cup : FR.hold;
  return castPass(run, { side, legs: legs0, pad: 26, speed, cycle, stand: 0, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, legs) => {
    const pose0 = C.pose;
    C.pose = (a, f, d) => { pose0(a, f, d); placePins(a, f); };
    const stroll = !legs && P.scene !== "pin"; // no cards: the three stroll, flowers in hand
    const list = stroll ? [["crianca", 1, false, 0], ["avo", 1, true, 0], ["vizinha", 1, true, 0]] : cast.list;
    const once = !st.played.has(P.scene); // the jar's change plays once per window
    const done = () => st.played.add(P.scene);
    const M = list.map(([kind, hand, lapel, ramo], i) => {
      const m = { kind, hand, lapel: lapel || (stroll && kind !== "crianca"), ramo: !ramo ? 0 : P.scene === "first" ? (once ? 1 : 2) : once ? 2 : 0, i }; // after the jar is filled at dawn, no bunch
      m.a = C.actor(S[kind], WHO[kind].name, { dress: dressAs(run, S, m, look, P) });
      return m;
    });
    const lead = M[0], by = (kind) => M.find((m) => m.kind === kind);
    // the stop at the window: beside the wall on the side the group comes from
    // (the leg stretched to reach it: a phone's or a wide card's leg is short), else the far side
    const kh = legs && el ? legOnCard(legs, el) : -1, hb = kh >= 0 ? firstBox(st.home) : null;
    let win = null;
    if (hb) {
      const G = legs[kh], d = legDir(G), near = d > 0 ? hb.x - 14 : hb.x + hb.w + 14, far = d > 0 ? hb.x + hb.w + 14 : hb.x - 14;
      stretchLeg(G, near - d * GAP * (M.length - 1), near + d * 20);
      const lo = Math.min(G.x0, G.x1), hi = Math.max(G.x0, G.x1);
      if (near >= lo && near <= hi) win = { leg: kh, x: near, face: d };
      else if (far >= lo && far <= hi) win = { leg: kh, x: far, face: -d };
    }
    const longest = legs ? legs.reduce((b, G, i) => (Math.abs(G.x1 - G.x0) > Math.abs(legs[b].x1 - legs[b].x0) ? i : b), 0) : 0;
    const mid = legs ? { leg: longest, x: (legs[longest].x0 + legs[longest].x1) / 2 } : { leg: 0, x: innerWidth / 2 };
    const hold = (pairs, ms) => C.hold(pairs, ms);
    const showC = (m, i, on) => show(run, m.a.cravo[i], on);
    const all = (f, d) => M.map((m) => [m.a, typeof f === "function" ? f(m) : f, d]);
    // before the beat: snow brushed off the flowers, the jar topped up in the heat (once a window)
    const care = async (m, d) => {
      const kidReach = m.kind === "crianca" ? FR.reach : holdF, j = jarAt(st);
      if (P.brush && j) {
        if (!(await hold([[m.a, kidReach, d]], 500))) return false;
        puff(run, j.x, j.y - 6, { n: 6, spread: 16, colour: "#ffffff", parent: j.g });
        setDecor(st.home, "flor", 0);
        if (!(await hold([[m.a, FR.stand, d]], 300))) return false;
      }
      if (P.water && !st.watered && j) {
        const kc = by("crianca"), w = kc || m, f = kc ? FR.reach : FR.hold;
        const cup = wearFrame(w.a.el, S.copo, 0, 0, "copo");
        w.a.pins.push([cup, "copo"]);
        if (!(await hold([[w.a, f, d]], 700))) return false;
        st.watered = true;
        setDecor(st.home, "jarF", 1);
        puff(run, j.x, j.y, { n: 2, spread: 6, colour: AB_PAL.v, dy: 4, parent: j.g });
        if (!(await hold([[w.a, f, d]], 400))) return false;
        cup.remove();
        C.pose(w.a, FR.stand, d);
      }
      return true;
    };
    // a flower straightened: one leans, a hand sets it upright
    const tend = async (m, d) => {
      if (st.home && !st.home.dead && st.home.data.jar > 0) setDecor(st.home, "tend", 0);
      if (!(await hold([[m.a, m.kind === "crianca" ? FR.reach : FR.hold, d]], 800))) return false;
      setDecor(st.home, "tend", -1);
      return hold([[m.a, FR.look, d]], 800);
    };
    // the child sets carnation i in the jar on tiptoe
    const setIn = async (m, i, d) => {
      if (!(await hold([[m.a, m.kind === "crianca" ? FR.reach : FR.hold, d]], 500))) return false;
      showC(m, i, false);
      m.hand = Math.max(0, m.hand - 1);
      popIn(run, st);
      return hold([[m.a, FR.look, d]], 600);
    };
    // the jar changes by itself when the group does not reach the window
    const byItself = async () => {
      const n = (st.home && !st.home.dead ? P.jar.to - st.home.data.jar : 0);
      for (let i = 0; i < n; i++) { popIn(run, st); if (!(await C.wait(350))) return false; }
      // the bunch: two flowers left in the small hours, only the paper (put away) at dawn
      const r = M.find((m) => m.a.ramo);
      if (r && P.scene === "first") setFrame(r.a.ramo, S.ramo, 1);
      else if (r) r.a.ramo.remove();
      if (P.scene === "fill" || P.scene === "home") { const kc = by("crianca"); if (kc && kc.hand) { showC(kc, 0, false); kc.hand--; } }
      if (P.scene === "home") lightUp(run, st);
      done();
      // they turn to the window to look
      const hb = firstBox(st.home), toWin = (m) => (hb ? Math.sign(hb.x + hb.w / 2 - m.a.x) || 1 : m.a.d);
      return hold(M.map((m) => [m.a, FR.look, toWin(m)]), 1200);
    };
    // the hand-over: the child holds a carnation out, it crosses to the
    // grown-up's hand, and it goes into the buttonhole
    const handOver = async () => {
      const kc = by("crianca"), r = M.find((m) => m.kind !== "crianca" && !m.lapel) || M[1];
      if (!kc || !r) return true;
      const d = Math.sign(r.a.x - kc.a.x) || 1, f = FR.hold;
      if (!(await hold([[kc.a, f, d], [r.a, FR.stand, -d]], 500))) return false;
      const p = handAt(kc.a, f), q = handAt(r.a, f), c = kc.a.cravo[0];
      C.pose(r.a, f, -d);
      if (!(await C.move(c, [{ transform: "translate(0,0)" }, { transform: `translate(${Math.round((q.x - p.x) * kc.a.d)}px,${Math.round(q.y - p.y)}px)` }], 400, "ease-in-out"))) return false;
      c.style.opacity = "0";
      c.style.transform = "";
      kc.hand--;
      kc.a.cravo = [kc.a.cravo[1], c];
      showC(r, 0, true);
      if (!(await hold([[r.a, f, -d], [kc.a, FR.stand, d]], 600))) return false;
      C.pose(r.a, FR.pin, -d);
      if (!(await C.wait(700))) return false;
      showC(r, 0, false);
      show(run, r.a.lapela, true, 200);
      r.lapel = true;
      if (!(await C.wait(400))) return false;
      if (!(await C.hold([[r.a, [FR.pin, FR.look], -d]], 800, 400))) return false;
      C.pose(r.a, FR.stand, -d);
      if (cast.own) {
        if (!(await hold([[kc.a, FR.pin, d]], 700))) return false;
        showC(kc, 0, false);
        kc.hand = 0;
        show(run, kc.a.lapela, true, 200);
      }
      if (!(await C.jump(kc.a, kc.a.x, kc.a.y, 8, FR.jump, 420))) return false;
      C.pose(kc.a, FR.stand, d);
      return C.wait(300);
    };
    // what happens at the window, per scene
    const atWindow = async (d) => {
      if (!(await care(lead, d))) return false;
      if (P.scene === "first") {
        if (!once) return tend(lead, d);
        if (!(await hold([[lead.a, FR.hold, d]], 700))) return false;
        if (lead.a.ramo) setFrame(lead.a.ramo, S.ramo, 1);
        popIn(run, st);
        done();
        return hold([[lead.a, FR.look, d]], 1200);
      }
      if (P.scene === "fill") {
        const g = by("avo");
        if (!once || !g) return tend(lead, d);
        for (let n = 0; n < 2; n++) {
          if (!(await hold([[g.a, FR.hold, d], [lead.a, FR.hold, -d]], 600))) return false;
          if (n) g.a.ramo.remove(); // the last flower out: the paper put away
          else setFrame(g.a.ramo, S.ramo, 2);
          showC(lead, 0, true);
          lead.hand = 1;
          if (!(await hold([[lead.a, FR.stand, d], [g.a, FR.stand, d]], 300))) return false;
          if (!(await setIn(lead, 0, d))) return false;
        }
        done();
        return hold(all(FR.look, d), 1200);
      }
      if (P.scene === "pin") return handOver();
      if (P.scene === "home") {
        if (!once) return tend(lead, d);
        if (!(await setIn(lead, 0, d))) return false;
        lightUp(run, st);
        done();
        return hold(all(FR.look, d), 1600);
      }
      // the evening: a look at the window, a hand to the buttonhole
      if (!(await hold([[lead.a, FR.look, d]], 1300))) return false;
      return hold([[lead.a, lead.lapel ? FR.pin : FR.cup, d]], 900);
    };
    const stops = [];
    if (win && P.stop && P.scene !== "avenue") stops.push({ ...win, action: () => atWindow(win.face) });
    else if (P.stop && (P.scene === "pin" || (!win && once && P.jar.to > P.jar.from && st.home && !st.home.dead))) {
      stops.push({ ...mid, action: () => (P.scene === "pin" ? handOver() : byItself()) });
    }
    if (P.stop && P.scene === "avenue" && legs) {
      // the afternoon: flowers held forward at chest height for a moment
      stops.push({ ...mid, action: async () => { const d = lead.a.d; if (!(await hold(all(holdF, d), 2400))) return false; return true; } });
    }
    // passing the window: the leader glances up at it without stopping the others
    if (win && (P.scene === "avenue" || ctx.family === "exceptional")) {
      stops.push({ leg: win.leg, x: win.x, cue: true, action: async () => {
        C.pose(lead.a, FR.look);
        if (!(await C.wait(250))) return false;
        if (lead.moving) C.pose(lead.a, -1);
        return true;
      } });
    }
    if (!P.stop) { st.played.add(P.scene); }
    const slipper = look.slip && M.find((m) => m.kind !== "crianca" && !m.hand && !m.ramo);
    const lag = cast.ahead ? (i) => (i ? 900 + i * (GAP / speed) * 1000 : 0) : undefined;
    return groupPass(C, legs, M, {
      side, gap: GAP, stops, stand: FR.stand, lag, edge: 24, maxMs: 16000, wait: 9000,
      slip: slipper ? { who: (m) => m === slipper, frame: FR.slip, min: 90 } : null,
    });
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), P = plan(ctx);
  const st = run.ab || (run.ab = { step: 0, played: new Set(), watered: false, home: null, nb: null });
  const k = FORCE.k != null ? FORCE.k : st.step;
  st.step++;
  const side = k % 2 ? -1 : 1;
  // the jar as the scene finds it: its change plays once per window
  const jar = st.played.has(P.scene) || !P.stop ? P.jar.to : P.jar.from;
  const lit = P.lit && !(P.scene === "home" && P.stop && !st.played.has("home"));
  const look = winLook(ctx, P, st, jar, lit);
  if (!st.home || st.home.dead) st.home = windowDecor(run, S, "abril-janela", 0.5, { cards: new Set(), ...look }, () => true);
  else setWin(st.home, look);
  const nbLook = { ...winLook(ctx, P, st, 2, P.lit), jarF: jarFrame(ctx, P, false) };
  if (!st.nb || st.nb.dead) {
    st.nb = windowDecor(run, S, "abril-vizinha", 0.25, { cards: new Set(), ...nbLook }, (c) => {
      const h = homeEl(st), hc = h && DECOR.forDecor(run.owner).find((q) => q.el === h);
      return !!hc && c.el !== h && Math.abs(c.top - hc.top) > 8;
    });
  } else setWin(st.nb, nbLook);
  if (!(await run.settle(1500))) return;
  await pass(run, st, S, ctx, P, side, k);
  await run.sleep(1200);
}

defineSeason({
  id: "vinte-e-cinco-de-abril-pt",
  name: "25 de Abril",
  since: "0.2.8",
  about: "On 25 April an almost bloodless coup ended Portugal's dictatorship, and soldiers put red carnations in their rifles. Each year crowds walk through Lisbon with a carnation on the lapel.",
  aka: ["Dia da Liberdade"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["portugal"],
  region: "nationwide",
  date: DATE.fixed(4, 25),
  // One day: nothing is prepared before it and nothing follows it.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child with the carnations", select: '[data-sf-actor="crianca"]' },
    decor: { name: "the window with the jar of carnations", id: "abril-janela", min: 1 },
  },
  internals: {
    ART, sprites, AB_PAL, AVO, VIZINHA, CRIANCA, CRAVO, FLOR, RAMO, JARRA, JANELA, VIDRO, COPO, MARK, HANDS, GRIP, FR, JAR, FLOR_AT,
    lapelOf, plan, jarFrame, florFrame, castOf, FORCE,
  },
});
} // end of the show's own code
}
