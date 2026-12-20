// Skyfolk 0.3.2, show file "vogelhochzeit-de": built from src/seasons/vogelhochzeit-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "vogelhochzeit-de";
export const helpers = ["props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, blank, blankFirst, bob, castPass, cell, defineSeason, edgeLeg, evening, firstBox, follow, fr, frameHtml, grid, groupPass, hl, lazyArt, legDir, onCardEl, out, padTo, platforms, propDrop, propLeg, propLive, puff, px, route, routeStepIn, routeVia, setDecor, settleIn, smallHours, snowTop, stamp, sweat, trailSpot, upperCards, windOf } = K;
{ // the show's own code
// vogelhochzeit-de: Vogelhochzeit, 25 Jan (lead-up 24: birds feed at the window by day and a child sets an empty plate on the sill in the evening; the day: the filled plate is found in the morning, the magpie bride and raven groom lead the birds' wedding in the afternoon, the plate is taken in at dusk)
//
// The Birds' Wedding of the Sorbs of Lusatia: children feed the birds
// through the winter, set an empty plate on the windowsill on the evening
// before, and find pastries shaped like birds and nests on it in the
// morning, the birds' thanks in the story told to children. The bride is a
// magpie and the groom a raven; the other birds follow as guests.
//
// The sill is seen from inside the room: the window and its bars stand on
// one card for the whole show, the plate on the sill in front of them, the
// birds outside on the ledge behind the glass and bars, and the child
// indoors in front, coming onto that card only. The wedding party crosses
// the other cards in the afternoon, past the sill with its filled plate.
// Weather: the child at the sill indoors keeps the indoor look in all of
// it (out of doors only on the bottom-edge stroll where no card will
// carry the visit); the birds fluff up in rain, snow and frost, sit
// fluffed instead of pecking in wet weather, and hurry in a
// storm (all the show's own).
// ---- art
const VH_PAL = {
  ...PAL,
  C: "#d9a441", // pastry gold
  B: "#8a5a30", // nest pastry crust
  P: "#bfd9ea", // window pane by day
  N: "#26334a", // window pane by night
  G: "#a3adb2", // window pane in fog
  Z: "#5d6d82", // raven wing slate
};
// One filled ellipse on a grid (rows are clipped by hl).
function ell(g, cx, cy, rx, ry, ch) {
  for (let y = cy - ry; y <= cy + ry; y++) {
    const t = 1 - Math.abs(y - cy) / (ry + 0.5);
    if (t <= 0) continue;
    const dx = Math.floor(rx * Math.sqrt(t));
    hl(g, cx - dx, cx + dx, y, ch);
  }
}
// The child, 12 × 16, in everyday winter clothes (plain solid colours: a
// blue knitted hat, a red scarf, a brown coat). Frames: walk 0–3, jump,
// slip, stand with a hand out to the sill (6).
const CH_TOP = [
  ".....w......", "....uuuu....", "...uuuuuu...", "...uuuuuu...", "..assssssaa.", "..assskssa..",
  "...sssss....", "...rrrrrr...", "..bbbbbb....", "..bbbbbb.s..", "..bbbbbb....", "..bbbbbb....", "...kkkkkk...",
];
const CH_LEGS = [
  ["...kk.kk....", "..kk...kk...", ".aa.....aa.."], ["....kkkk....", "....kkkk....", "...aaaaaa..."],
  ["...kk.kk....", "...kk..kk...", "..aa....aa.."], ["....kk......", "....kkkk....", "....aaaa...."],
  [".kk......kk.", "kk........kk", "aa........aa"], ["..kk....kk..", ".kk......kk.", "aa........aa"],
  ["...kkkkk....", "...kkkkk....", "..aaa.aaa..."],
];
function childFrame(f) {
  let top = CH_TOP;
  if (f === 4) top = fr(top, { 8: "s.bbbbbb.s..", 9: "..bbbbbb...." }); // jump: arms up
  if (f === 5) top = fr(top, { 8: "ssbbbbbbss..", 9: "..bbbbbb...." }); // slip: arms out
  if (f === 6) top = fr(top, { 8: "..bbbbbb....", 9: "..bbbbbb..ss", 10: "..bbbbbb..s." }); // stand: reaching to the sill
  return padTo([...top, ...CH_LEGS[f]], 12);
}
const CHILD = [0, 1, 2, 3, 4, 5, 6].map(childFrame);
// Snow on the hat, for the child out of doors (the bottom-edge stroll).
const CHILD_SNOW = snowTop(CHILD, { rel: true });
// Where the carried plate is worn (px on the child's outlined grid) and the
// sill plate's centre in the sill box (px).
const CARRY_AT = [2, 22], PLATE_CX = 58;

// Birds drawn by ranges on a grid: a tapered tail behind, back, belly and
// wing ellipses, a round head with a beak, then legs by pose. Poses:
// walk (legs apart/together), flap (wing up, legs tucked), slip (legs
// wide, tail up), stand, peck/asleep (head down/tucked), fluff (body out).
function birdFrame(sp, pose, legsKind) {
  const g = grid(sp.w, sp.h), puff = pose === "fluff" ? 1 : 0;
  const tailDy = pose === "slip" || pose === "flap" ? -1 : 0;
  for (let i = 0; i < sp.tailLen; i++) {
    const x = sp.tailX - i, y = sp.tailY + tailDy + Math.round((i * sp.tailDrop) / sp.tailLen);
    px(g, x, y, sp.tail); px(g, x, y + 1, sp.tail);
    if (i < 2 && sp.tailThick3) px(g, x, y + 2, sp.tail);
    if (sp.tailTip && i === sp.tailLen - 1) px(g, x, y, "n");
  }
  ell(g, sp.bodyCx, sp.bodyCy, sp.rx + puff, sp.ry + puff, sp.back);
  if (sp.belly !== sp.back) ell(g, sp.bellyCx, sp.bellyCy, sp.bellyRx, sp.bellyRy, sp.belly);
  ell(g, sp.wingCx, sp.wingCy, sp.wingRx, sp.wingRy, sp.wing);
  if (sp.patch) ell(g, sp.patch[0], sp.patch[1], sp.patch[2], sp.patch[3], "n");
  let hx = sp.headX, hy = sp.headY;
  if (pose === "asleep") { hx -= 2; hy += 2; }
  if (pose === "peck") { hy = sp.h - 3 - sp.legH; }
  ell(g, hx, hy, sp.headR, sp.headR, sp.head);
  if (sp.throat) ell(g, hx + 1, hy + 2, 2, 1, "n"); // the magpie's white bib
  if (pose === "asleep") { hl(g, hx, hx + 1, hy, "k"); px(g, hx + 2, hy + 2, sp.beak); px(g, hx + 2, hy + 3, sp.beak); }
  else if (pose === "peck") { px(g, hx + 1, hy + 1, "k"); px(g, hx + 2, hy + 2, sp.beak); px(g, hx + 2, hy + 3, sp.beak); }
  else {
    px(g, hx + 1, hy - 1, sp.eye);
    px(g, hx + sp.headR, hy, sp.beak); px(g, hx + sp.headR, hy + 1, sp.beak);
    if (sp.beakLen2) px(g, hx + sp.headR + 1, hy, sp.beak);
    if (sp.beakThick) px(g, hx + sp.headR, hy + 2, sp.beak);
  }
  if (pose === "flap") for (let i = 0; i < 4; i++) { px(g, sp.bodyCx - 1 - i, sp.bodyCy - sp.ry - i, sp.wing); px(g, sp.bodyCx - i, sp.bodyCy - sp.ry - i, sp.wing); }
  const legTop = sp.h - sp.legH, cx = sp.bodyCx;
  const pairs = {
    apart: [[cx - 2, -1], [cx + 2, 1]], together: [[cx - 1, 0], [cx + 2, -1]],
    apart2: [[cx - 3, 1], [cx + 1, -1]], together2: [[cx - 2, 0], [cx + 1, 1]],
    tuck: [[cx - 1, 0], [cx + 1, 0]], stand: [[cx - 1, -1], [cx + 1, 1]], wide: [[cx - 4, -1], [cx + 4, 1]],
  }[legsKind] || [];
  if (pose === "asleep") { hl(g, cx - 2, cx + 2, sp.h - 1, "k"); }
  else for (const [x, fd] of pairs) {
    const top = pose === "flap" ? sp.h - 2 : legTop;
    for (let y = top; y < sp.h - 1; y++) px(g, x, y, "k");
    hl(g, x + fd - 1, x + fd + 1, sp.h - 1, "k");
  }
  return out(g);
}
function birdFrames(sp, list) { return list.map(([pose, legs]) => birdFrame(sp, pose, legs)); }
const WALK = [["walk", "apart"], ["walk", "together"], ["walk", "apart2"], ["walk", "together2"]];
// A small garden bird, 10 × 8. Frames: walk 0–3, flap, slip, stand (6),
// peck (7), asleep (8), fluffed (9).
const GARDEN_A = { w: 10, h: 8, legH: 2, bodyCx: 4, bodyCy: 3, rx: 4, ry: 3, bellyCx: 5, bellyCy: 4, bellyRx: 3, bellyRy: 2, belly: "w", back: "b", wingCx: 3, wingCy: 3, wingRx: 3, wingRy: 2, wing: "a", headX: 7, headY: 2, headR: 2, head: "w", eye: "k", beak: "y", tailX: 2, tailY: 3, tailLen: 3, tailDrop: -1, tail: "a" };
const GARDEN_B = { ...GARDEN_A, back: "Z", belly: "w", wing: "k", head: "l", tail: "Z" };
const GARDEN_FRAMES = [...WALK, ["flap", "tuck"], ["slip", "wide"], ["stand", "stand"], ["peck", "stand"], ["asleep", "fold"], ["fluff", "stand"]];
const GARDEN = birdFrames(GARDEN_A, GARDEN_FRAMES), GARDEN2 = birdFrames(GARDEN_B, GARDEN_FRAMES);
const GARDEN_SNOW = snowTop(GARDEN, { rel: true, maxRow: 12 });
// The magpie, 21 × 12: black with a white belly and wing patch, a white
// bib, and a long tail streaming down behind. Frames as the garden bird
// up to stand (6) — no peck, fluff or asleep pose of its own.
const MAGPIE = { w: 21, h: 12, legH: 3, bodyCx: 11, bodyCy: 5, rx: 6, ry: 4, bellyCx: 12, bellyCy: 6, bellyRx: 5, bellyRy: 3, belly: "n", back: "k", wingCx: 10, wingCy: 5, wingRx: 4, wingRy: 3, wing: "k", patch: [8, 6, 2, 1], headX: 16, headY: 3, headR: 3, head: "k", throat: true, eye: "n", beak: "k", beakLen2: true, tailX: 6, tailY: 4, tailLen: 6, tailDrop: 4, tail: "k", tailTip: true };
const MAGPIE_FRAMES = [...WALK, ["flap", "tuck"], ["slip", "wide"], ["stand", "stand"]];
const MAGPIE_BIRD = birdFrames(MAGPIE, MAGPIE_FRAMES);
// The bride's wedding look: the same magpie with one small flower at her
// chest (the show's own token), stamped on every frame.
const FLOWER = [".y.", "ryr", ".y."];
const MAGPIE_WEDDING = MAGPIE_BIRD.map((f) => stamp(f, FLOWER, 14, 6));
const MAGPIE_SNOW = snowTop(MAGPIE_BIRD, { rel: true, maxRow: 12 });
// The raven, 23 × 13: all black and clearly bigger than the magpie (a
// wider, taller body), a wedge tail, a heavy beak, a slate wing panel and
// hackles and one white eye pixel, so it reads against a dark card as
// well as a pale one. Frames as the magpie's.
const RAVEN = { w: 23, h: 13, legH: 3, bodyCx: 11, bodyCy: 6, rx: 7, ry: 5, bellyCx: 12, bellyCy: 7, bellyRx: 6, bellyRy: 4, belly: "k", back: "k", wingCx: 10, wingCy: 6, wingRx: 4, wingRy: 3, wing: "Z", headX: 17, headY: 4, headR: 3, head: "k", eye: "n", beak: "k", beakThick: true, tailX: 5, tailY: 7, tailLen: 5, tailDrop: 3, tail: "k", tailThick3: true };
const RAVEN_BIRD = birdFrames(RAVEN, MAGPIE_FRAMES);
// Slate hackles at the raven's throat on every frame.
const RAVEN_FRAMES = RAVEN_BIRD.map((f) => { const g = f.map((r) => [...r]); for (const [x, y] of [[14, 7], [15, 8], [14, 8]]) if (g[y]) g[y][x] = "Z"; return g.map((r) => r.join("")); });
const RAVEN_SNOW = snowTop(RAVEN_FRAMES, { rel: true, maxRow: 12 });

// The window seen from inside, 40 × 24: the pane is the larger part
// (glass rows 2–15, an outer ledge across its foot at rows 16–18), with
// the wood below kept low: the bottom rail (19) and the sill plank the
// plate stands on (rows 20–23). Three panes: by day, by night, grey for
// fog. The bars are a separate overlay sprite on the same grid, drawn
// over the ledge birds so they stand behind the window.
function paneRows(glass) {
  const side = "aaa", g = glass.repeat(34);
  return [
    "a".repeat(40), "aa" + "l".repeat(36) + "aa", ...Array(14).fill(side + g + side),
    side + "l".repeat(34) + side, side + "b".repeat(34) + side, side + "a".repeat(34) + side,
    "a".repeat(40), "l".repeat(40), "b".repeat(40), "a".repeat(40), "a".repeat(40),
  ];
}
const PANE = [paneRows("P"), paneRows("N"), paneRows("G")];
const BARS = (() => {
  const g = grid(40, 24);
  for (let y = 0; y <= 18; y++) { px(g, 12, y, "l"); px(g, 13, y, "a"); px(g, 25, y, "l"); px(g, 26, y, "a"); }
  hl(g, 3, 36, 4, "l"); hl(g, 3, 36, 5, "a"); hl(g, 3, 36, 18, "a");
  return [out(g)];
})();
// The window's frame alone (the a/b cells of a pane, glass left out):
// drawn after the ledge birds, their snow and the crumbs, so everything
// outside stays behind the whole frame, not only behind the bars.
const FRAME = [PANE[0].map((r) => [...r].map((ch) => (ch === "a" || ch === "b" ? ch : ".")).join(""))];
const SILL_SNOW = [["n".repeat(40), "w".repeat(40)]];
const CRUMBS = [[".y..l..y....", "..b..y..l..."]];
// The plate on the sill, wholly inside it: a flat pale oval with a rim,
// empty, and filled with plain golden pastries — a pastry bird in the
// middle (head, eye, beak and a raised tail), two cup-shaped
// nest pastries at the sides and a few sweets in front. No icing or
// decoration on any of it.
const EMPTY_PLATE = padTo(["..llllllll..", ".lwwwwwwwwl.", "lwwwwwwwwwwl", ".llllllllll."], 12);
const PASTRY_BIRD = [
  "......CC.", ".....CBCB", "C....CCC.", "CCCCCCCC.", ".CCBBCCC.", "..CCCCC..",
];
const NEST_PASTRY = ["C...C", "CCCCC", ".CCC."];
const FILLED_PLATE = (() => {
  let rows = stamp(blank(20, 9), ["..llllllllllllllll..", "lwwwwwwwwwwwwwwwwwwl", ".llllllllllllllllll."], 0, 6);
  rows = stamp(rows, NEST_PASTRY, 0, 3);
  rows = stamp(rows, NEST_PASTRY, 15, 3);
  rows = stamp(rows, PASTRY_BIRD, 5, 0);
  rows = stamp(rows, ["r..y..v..r..y"], 4, 7);
  return rows;
})();

const ART = {
  child: { frames: CHILD, pal: VH_PAL }, childSnow: { frames: CHILD_SNOW, ring: false, pal: VH_PAL },
  magpieWedding: { frames: MAGPIE_WEDDING, pal: VH_PAL },
  magpieSnow: { frames: MAGPIE_SNOW, ring: false, pal: VH_PAL },
  raven: { frames: RAVEN_FRAMES, pal: VH_PAL }, ravenSnow: { frames: RAVEN_SNOW, ring: false, pal: VH_PAL },
  gardenA: { frames: GARDEN, pal: VH_PAL }, gardenB: { frames: GARDEN2, pal: VH_PAL },
  gardenSnow: { frames: GARDEN_SNOW, ring: false, pal: VH_PAL },
  pane: { frames: PANE, pal: VH_PAL }, bars: { frames: BARS, ring: false, pal: VH_PAL }, frame: { frames: FRAME, ring: false, pal: VH_PAL },
  sillSnow: { frames: SILL_SNOW, ring: false, pal: VH_PAL }, crumbs: { frames: CRUMBS, ring: false, pal: VH_PAL },
  plateEmpty: { frames: [EMPTY_PLATE], pal: VH_PAL }, plateFilled: { frames: [FILLED_PLATE], pal: VH_PAL },
};
const sprites = lazyArt(ART);
// Pose frames: garden stand 6, peck 7, asleep 8, fluff 9; the big birds
// stand 6.
const G_PECK = 7, G_ASLEEP = 8, G_FLUFF = 9, B_STAND = 6;

// ---- the story, as pure choices (the unit tests check them)
// Weather decides only the birds' side of the scene (the child is indoors):
// fluffed in wet, snow or frost, sitting
// fluffed instead of pecking in wet weather, shaded under the sill's end
// in heat, crumbs scattered in wind.
function weatherOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm" || ctx.family === "exceptional";
  const wind = windOf(ctx);
  return {
    fluff: wet || ctx.family === "snow" || ctx.band === "freezing",
    sit: wet,
    shade: ctx.band === "hot",
    windDx: wind >= 3 ? 14 : wind === 2 ? 8 : 0,
    gap: wet || ctx.band === "freezing" ? 34 : 46,
  };
}
function paneOf(ctx) { return ctx.family === "fog" ? 2 : ctx.phase === "night" ? 1 : 0; }
// The scene for this sequence, picked once at its start from the part, the
// phase and whether the sun is rising. Plate: absent until the evening of
// the lead-up, empty through that night and the day's small hours, filled
// from the day's morning, empty again at dusk until it is taken in.
function plan(ctx) {
  const w = weatherOf(ctx), pane = paneOf(ctx), small = smallHours(ctx), eve = evening(ctx);
  // The key carries the weather too, so a change of weather alone refreshes
  // the sill from the next sequence, as dev/SEASONS.md asks.
  const base = { pane, w, key: `${ctx.part}:${ctx.phase}:${ctx.rising}:${ctx.family}:${ctx.band}:${ctx.condition}:${pane}` };
  if (ctx.part === "lead") {
    if (small || ctx.phase === "dawn") return { ...base, scene: "roost", plate: "absent", pose: "asleep" };
    if (ctx.phase === "morning" || ctx.phase === "afternoon") return { ...base, scene: "feed", plate: "absent", pose: w.sit ? "sit" : w.fluff ? "fluff" : "peck" };
    if (eve) return { ...base, scene: "plate", plate: "empty", pose: "sit" };
    return { ...base, scene: "roost", plate: "absent", pose: "asleep" };
  }
  if (ctx.phase === "morning") return { ...base, scene: "found", plate: "filled", pose: "sit" };
  if (ctx.phase === "afternoon") return { ...base, scene: "parade", plate: "filled", pose: "sit" };
  if (ctx.phase === "dusk") return { ...base, scene: "takein", plate: "empty", pose: "sit" };
  if (small || ctx.phase === "dawn") return { ...base, scene: "roost", plate: "empty", pose: "asleep" };
  return { ...base, scene: "roost", plate: "absent", pose: "asleep" };
}

// ---- the sill: one window decoration for the whole show
const BIRD_Y = 14; // garden birds stand on the outer ledge (feet at its top, row 16)
// The sill decoration's data for a plan, written once: at creation it gains
// the card element, on a refresh the same fields are assigned over it. The
// plate on the sill follows the child's flags while its scene lasts: the
// plate scene starts with no plate (the child carries it in) and keeps it
// once set, the take-in keeps it until taken and none after — so a change
// of weather alone (a new key, the same scene) never undoes the child's
// work, on the eve or on the day.
const plateFor = (p, st) => (p.scene === "plate" ? (st && st.setDone ? "empty" : "absent") : p.scene === "takein" ? (st && st.takeDone ? "absent" : "empty") : p.plate);
const sillData = (p, st) => ({ plate: plateFor(p, st), pane: p.pane, scene: p.scene, pose: p.pose, fluff: p.w.fluff, shade: p.w.shade, windDx: p.w.windDx, key: p.key });
function drawSill(run, box) {
  const S = sprites(), D = box.data, snow = !!(box.ctx && box.ctx.family === "snow");
  // One bird to a pane, in every weather: the bars (cells 12–13 and 25–26)
  // fall between the panes, whose centres are at 17, 41 and 66 px in the
  // box, so a bird centred on a pane (a 24 px box) keeps its own outline —
  // head, eye and beak clear of its neighbours.
  let spots = [], crumbs = [];
  if (D.scene === "roost") spots = D.shade ? [[5, false]] : [[5, false], [54, false]];
  else if (D.scene === "feed") {
    spots = D.shade ? [[5, false], [29, false]] : [[5, false], [29, false], [54, false]];
    crumbs = D.shade ? [16] : [16, 40];
  } else if (D.scene === "plate" || D.scene === "takein") spots = [[5, false], [56, true]];
  else if (D.scene === "found") spots = [[5, false]]; // the filled plate stands before the other panes
  const f = D.pose === "asleep" ? G_ASLEEP : D.pose === "peck" ? G_PECK : D.fluff ? G_FLUFF : 6;
  let html = frameHtml(S.pane, D.pane, 0, 0, { cls: "pane" });
  if (snow) html += frameHtml(S.sillSnow, 0, 2, 30, { cls: "sillsnow" });
  spots.forEach(([x, flip], i) => {
    const sp = i % 2 ? S.gardenB : S.gardenA;
    html += frameHtml(sp, f, x, BIRD_Y, { cls: D.pose === "peck" ? "bird peck" : "bird", flip });
    // Both grids pad by one cell (snowTop's pad, the bird's ring), so the
    // snow box stands exactly on the bird's box, mirrored with it.
    if (snow) html += frameHtml(S.gardenSnow, f, x, BIRD_Y, { cls: "birdsnow", flip });
  });
  for (const x of crumbs) html += frameHtml(S.crumbs, 0, x + (D.windDx || 0), 30, { cls: "crumbs" });
  html += frameHtml(S.frame, 0, 2, 2, { cls: "frame" });
  html += frameHtml(S.bars, 0, 2, 2, { cls: "bars" });
  // The plates stand on the sill plank (its top is at 42 px in the box),
  // wholly inside the frame: the empty plate is 28 px wide, the filled
  // one's ink narrower than its sprite, both centred on PLATE_CX.
  if (D.plate === "empty") html += frameHtml(S.plateEmpty, 0, PLATE_CX - 14, 30, { cls: "plate" });
  if (D.plate === "filled") html += frameHtml(S.plateFilled, 0, PLATE_CX - 28, 20, { cls: "plate" });
  box.el.innerHTML = html;
  // frameHtml's <img> carries no class of its own, so the loop takes it plain.
  if (D.pose === "peck") for (const el of box.el.querySelectorAll(".bird.peck img")) run.loop(el, S.gardenA.w, 720, 2, 6);
}
function sillFor(run, ctx, p) {
  const st = run.vog;
  // A change of scene alone restarts the child's set-down / take-in; a
  // change of weather within the scene must not make it carry again (and
  // plateFor keeps the plate the flags have settled). Tracked here, so a
  // sill remade mid-scene keeps the same plate too.
  if (st.sillScene !== p.scene) { st.setDone = false; st.takeDone = false; st.sillScene = p.scene; }
  if (st.sill && !st.sill.dead) {
    const d = st.sill;
    if (d.data.key !== p.key) {
      Object.assign(d.data, sillData(p, st));
      DECOR.redraw(d);
    }
    return d;
  }
  const S = sprites();
  if (!st.sillEl) {
    // A lower card first (the window is tall: on the top row it would
    // cover what is above), then the cards with a blank spot of the
    // window's size above them first, as the models' tall scenes pick.
    // The forDecor fallbacks keep the sill in layouts with no platforms
    // (one row of cards under the strip), where it stands on a stand-in.
    const U = upperCards(DECOR.forPass(run.owner), 150);
    const low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.62);
    const pool = [...low, ...U.filter((c) => !low.includes(c))];
    const c = blankFirst(pool, { w: S.pane.w, up: S.pane.h })[0]
      || upperCards(DECOR.forDecor(run.owner), 150)[0] || DECOR.forDecor(run.owner)[0];
    if (!c) return null;
    st.sillEl = c.el;
  }
  const data = { el: st.sillEl, ...sillData(p, st) };
  st.sill = run.decorate({
    id: "sill", zone: "centre-top", at: 0.35, w: S.pane.w, h: S.pane.h, inset: 8, sink: 3, data,
    pick: onCardEl(st.sillEl),
    draw: (box) => drawSill(run, box),
    grow: (box) => settleIn(run, box, { ms: 650 }),
  });
  return st.sill;
}

// ---- the child at the sill: indoors, on the sill's card only. The visit
// steps the child in at the plate (someone at home), faces it for the
// beat, walks it back and hops it away there: it comes onto no
// other card and leaves from none, in any of its scenes. When the sill's
// card is no platform (one row of cards under the strip, or none at all),
// no visit there is possible: the plate is set directly and the child
// still appears, strolling along the bottom edge, as pasen-nl and
// vaskrs-rs do with no leg. propLeg's leg alone is not enough — its
// fallback is the widest other card, and the child belongs on the sill's
// card — so the visit needs its box too.
const CHILD_ACTOR = { name: "child" };
const setSillPlate = (sill, plate) => setDecor(sill, "plate", plate);
async function childVisit(run, ctx, sill, kind) {
  const st = run.vog, S = sprites();
  const look = LOOKS.of(ctx, { indoor: true }), carry = kind === "set" && !st.setDone, take = kind === "take" && !st.takeDone;
  const on = sill && propLive(sill) ? propLeg(run, sill, 56) : null;
  const leg = on && on.box ? on.leg : null, x = on && on.box ? on.box.x + PLATE_CX : null;
  // The plate beat itself, done directly when the visit cannot be played.
  const plateDone = () => {
    if (kind === "set" && !st.setDone) { st.setDone = true; setSillPlate(sill, "empty"); }
    else if (kind === "take" && !st.takeDone) { st.takeDone = true; setSillPlate(sill, "absent"); }
  };
  // The stroll along the bottom edge is out of doors (docs/DECISIONS.md,
  // "Indoors"), so there the child wears the weather's look — umbrella in
  // rain, snow on the hat in snow — as pasen-nl does; on the sill's card
  // it stays indoors.
  const lk = leg ? look : LOOKS.of(ctx);
  const dress = (withPlate) => (el) => { LOOKS.dress(run, el, lk, { glow: 56, umbrella: [2, -14], strips: { snow: S.childSnow } }); if (withPlate) run.wear(el, S.plateEmpty, CARRY_AT[0], CARRY_AT[1], "plate"); };
  if (!leg) {
    const r = await castPass(run, { side: 1, legs: null, speed: 64 }, async (C) => {
      const a = C.actor(S.child, CHILD_ACTOR.name, { speed: 64, cycle: 520, dress: dress(carry) });
      // Carry the plate into view first: the stroll starts at once and
      // the plate is set down (or taken from the sill) a little way
      // across the screen, where the carrying has been seen.
      const walking = C.stroll(a, 1, 6000);
      if (!(await C.wait(1800))) return false;
      plateDone();
      if (kind === "set") propDrop(a, "plate");
      else if (take) run.wear(a.el, S.plateEmpty, CARRY_AT[0], CARRY_AT[1], "plate");
      return walking;
    });
    plateDone();
    return r ? true : run.sleep(1200);
  }
  // Setting the plate down or lifting it, the child stands right at it;
  // watching the birds or finding the plate filled, beside the window, so
  // the birds and the pastries stay in view.
  const at = (v) => Math.min(Math.max(v, leg.x0 + 16), leg.x1 - 16);
  const standX = at(x - (kind === "watch" || kind === "joy" ? 62 : 17)), dropX = at(standX - 48);
  const r = await castPass(run, { legs: [leg], side: 1 }, async (C) => {
    const a = C.actor(S.child, CHILD_ACTOR.name, { speed: 64, cycle: 520, dress: dress(carry) });
    // Step in at the window, already standing there: a drop-in from above
    // spreads its fade over the whole fall (the safety net squashes the
    // fall to its last few px), so the child spent its first second a
    // ghost instead of watching at full opacity.
    if (!(await routeStepIn({ C, L: leg }, a, standX, 1, 350))) return false;
    if (kind === "set" && !st.setDone) { st.setDone = true; propDrop(a, "plate"); setSillPlate(sill, "empty"); }
    else if (kind === "take" && !st.takeDone) {
      st.takeDone = true; setSillPlate(sill, "absent"); run.wear(a.el, S.plateEmpty, CARRY_AT[0], CARRY_AT[1], "plate");
    } else if (kind === "joy") {
      bob(run, a, [0, -14, 0], { duration: 480, easing: "ease-out" });
    }
    if (!(await C.wait(kind === "watch" ? 3900 : kind === "joy" ? 1800 : 1500))) return false;
    if (!(await C.walk(a, leg, dropX))) return false;
    bob(run, a, [0, -10, 0], { duration: 420, easing: "ease-out" });
    run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease-out", fill: "forwards" });
    const ok = await C.wait(460);
    if (a.el.isConnected) a.el.remove();
    return ok;
  });
  if (!r) plateDone();
  return r ? true : run.sleep(1200);
}

// ---- the birds' wedding: the magpie bride leads, the raven groom follows
// close, then the garden birds as guests, across the cards — never onto
// the sill's card, which keeps its filled plate for the whole afternoon,
// and never over its window either: a hop between cards on either side of
// the sill, or the exit jump off the last leg, can pass over the window
// box, so the route keeps to the cards on the far side of it from the way
// the party comes (side > 0: the cards right of the window, walking away
// from it; side < 0 mirrored). With no box yet, the sill's card alone is
// left out, as before.
// Cards wholly on the far side of the window in the walking direction,
// plus every card in a row above or below the sill's card: a walk along
// such a card's top cannot cross the window (it stands on another row),
// so where every card spans the window's width — one column, on a phone
// or a narrow panel — the rows above and below still carry the parade.
// Only a card in the sill's own row that overlaps the window sideways
// (it could carry a hop across it) is left out.
const routeCards = (cards, box, side) => {
  if (!box) return cards;
  const sillTop = box.card && box.card.top != null ? box.card.top : box.y != null && box.h != null ? box.y + box.h : null;
  return cards.filter((c) => (side > 0 ? c.l >= box.x + box.w : c.r <= box.x) || (sillTop != null && c.top != null && Math.abs(c.top - sillTop) > 16));
};
// A hop between two legs, or the exit jump off the last one, that passes
// the window's box (with room for a raven, 26 px either side and 30 high).
const overWindow = (box, xa, ya, xb, yb, lift) => Math.max(xa, xb) + 26 > box.x && Math.min(xa, xb) - 26 < box.x + box.w
  && Math.max(ya, yb) > box.y && Math.min(ya, yb) - lift - 30 < box.y + box.h;
// The legs of a route up to the first hop over the window; none when the
// party could not leave the last of them without passing it.
const clearOfWindow = (via, box, dir, vw) => {
  if (!via || !via.length || !box) return via;
  let n = 1;
  while (n < via.length && !overWindow(box, via[n - 1].x1, via[n - 1].y, via[n].x0, via[n].y, 30 + Math.abs(via[n].x0 - via[n - 1].x1) * 0.15)) n++;
  const L = via[n - 1];
  return overWindow(box, L.x1, L.y, dir > 0 ? vw + 50 : -50, L.y + 100, 90) ? null : via.slice(0, n);
};
// Where the pair bow: on the last leg, its middle or as far along it as the
// trail needs to spread back over the leg before. On a single leg — a card leg cut short at a turn,
// or the bottom-edge stroll — the leg's own middle, pushed far enough
// along it that the whole trail fits behind the leader (and kept a
// little way from its end, so the leader still walks off after bowing):
// never the middle of the screen, which can lie behind the leg's start
// and pile the whole party on the entry point.
function bowStop(route, trailNeed) {
  if (!route || !route.length) return null;
  const L = route[route.length - 1], d = Math.sign(L.x1 - L.x0) || 1, len = Math.abs(L.x1 - L.x0);
  if (route.length > 1) {
    const A = route[route.length - 2], behind = Math.abs(A.x1 - A.x0);
    return { leg: route.length - 1, x: Math.round(L.x0 + d * Math.min(Math.max(len / 2, trailNeed - behind), Math.max(len / 2, len - 24))) };
  }
  const ahead = Math.min(48, len / 2);
  const along = Math.min(Math.max(len / 2, trailNeed), Math.max(len / 2, len - ahead));
  return { leg: 0, x: Math.round(L.x0 + d * along) };
}
// Trail spacing behind the leader: the groom keeps a clear 48 px so his
// beak never reaches the bride's streaming tail, the small birds behind
// him keep the weather's close gap.
const paradeOffsets = (gap) => { const pair = 48; return [0, pair, pair + gap, pair + 2 * gap, pair + 3 * gap, pair + 4 * gap]; };
// At the bow the pair face each other: the bride turns back towards the
// groom behind her, the groom towards her, whichever way the leg runs.
const bowFacing = (dir) => [-dir, dir];
function birdDress(run, look, snowSp) {
  // LOOKS.dress with no umbrella, strips, glow or mouth: the sweat of the
  // hot band only — a bird carries no lamp in fog or at night.
  return (el) => { if (look.acc === "snow") run.wear(el, snowSp, null, null, "snow"); LOOKS.dress(run, el, look, {}); };
}
async function parade(run, ctx, p, sill, side) {
  const S = sprites(), look = LOOKS.of(ctx);
  const speed = (ctx.band === "hot" ? 44 : 58) * (look.hurry ? LOOKS.HURRY : 1);
  const all = DECOR.forPass(run.owner).filter((c) => !sill || c.el !== sill.data.el), sbox = sill && firstBox(sill);
  // Keep only the straight run from the entry side: past a turn the party
  // would walk back at itself (the pair meeting head-on), and an exit
  // jump off a turned last leg would cross the window it walked away from.
  // No cards on the entry side of the window (it stands in the first
  // column, say): walk away from it on the other side instead.
  const cutTurn = (via, d) => { const t = via && via.findIndex((L) => legDir(L) !== d); return t > 0 ? via.slice(0, t) : via; };
  // A single card leg is too short for six birds: the other side then, or
  // the bottom edge.
  const pick = (d) => { const via = clearOfWindow(cutTurn(routeVia(run, { cards: routeCards(all, sbox, d), side: d, pad: 26 }), d), sbox, d, innerWidth); return via && via.length > 1 ? via : null; };
  let dir = side, legs = pick(side);
  if (!legs && (legs = pick(-side))) dir = -side;
  const offsets = paradeOffsets(innerWidth < 600 ? Math.min(p.w.gap, 34) : p.w.gap);
  return castPass(run, { side: dir, legs, pad: 26, speed, cycle: 430 }, async (C, legs) => {
    const mk = (sp, name, snowSp) => ({ a: C.actor(sp, name, { speed, cycle: 430, dress: birdDress(run, look, snowSp) }), kind: name });
    const M = [
      mk(S.magpieWedding, "magpie", S.magpieSnow),
      mk(S.raven, "raven", S.ravenSnow),
      mk(S.gardenA, "garden-bird", S.gardenSnow), mk(S.gardenB, "garden-bird", S.gardenSnow),
      mk(S.gardenA, "garden-bird", S.gardenSnow), mk(S.gardenB, "garden-bird", S.gardenSnow),
    ];
    const route = legs && legs.length ? legs : [edgeLeg(dir)];
    const stop = bowStop(route, offsets[offsets.length - 1]);
    stop.action = async () => {
      const [fb, fg] = bowFacing(legDir(route[stop.leg]));
      C.pose(M[0].a, B_STAND, fb); C.pose(M[1].a, B_STAND, fg);
      for (const m of [M[0], M[1]]) run.fx(m.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 430, iterations: 2, easing: "ease-out" });
      return C.wait(950);
    };
    return groupPass(C, legs, M, {
      side: dir, gap: p.w.gap, stand: B_STAND, stops: [stop],
      // Followers drop in half a second late: at the plain trail lag the
      // groom is still falling at the entry point while the bride has
      // only just walked her spacing away, and the two overlap.
      lag: (i) => (offsets[i] / speed) * 1000 + (i ? 500 : 0),
      spot: (s, m, i) => trailSpot(route, s.leg, s.x, offsets[i]),
      ...(look.slip ? { slip: { leg: 0, frame: 5, who: (m) => M.indexOf(m) === 0 } } : {}),
    });
  });
}

// ---- one sequence
async function vogelhochzeit(run, ctx) {
  const st = run.vog || (run.vog = { seq: 0 });
  st.seq++;
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  const sill = sillFor(run, ctx, p);
  if (p.scene === "roost") {
    if (!(await run.sleep(2600))) return;
    if (sill && !sill.dead && st.seq % 2 === 1) {
      setDecor(sill, "pose", "sit");
      if (!(await run.sleep(900))) return;
      setDecor(sill, "pose", "asleep");
    }
    await run.sleep(1800);
  } else if (p.scene === "feed") {
    if (!(await run.sleep(400))) return;
    if (!(await childVisit(run, ctx, sill, "watch"))) return;
    await run.sleep(400);
  } else if (p.scene === "plate") {
    if (!(await run.sleep(500))) return;
    if (!(await childVisit(run, ctx, sill, "set"))) return;
    await run.sleep(1600);
  } else if (p.scene === "found") {
    if (!(await run.sleep(500))) return;
    if (!(await childVisit(run, ctx, sill, "joy"))) return;
    await run.sleep(1400);
  } else if (p.scene === "parade") {
    await parade(run, ctx, p, sill, st.seq % 2 ? 1 : -1);
    await run.sleep(1000);
  } else {
    if (!(await run.sleep(500))) return;
    if (!(await childVisit(run, ctx, sill, "take"))) return;
    await run.sleep(1400);
  }
}

defineSeason({
  id: "vogelhochzeit-de",
  name: "Vogelhochzeit",
  since: "0.3.3",
  aka: ["Ptači kwas", "Ptaškowa swajźba"],
  cultures: ["germany"],
  date: DATE.fixed(1, 25),
  region: ["Saxony", "Brandenburg"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true, // the window covers only part of one card top; caps sit beside it
  play: vogelhochzeit,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the sill", id: "sill", min: 1 },
  },
  internals: {
    ART, VH_PAL, CHILD, CHILD_SNOW, GARDEN, GARDEN2, MAGPIE_BIRD, MAGPIE_WEDDING, RAVEN_FRAMES, PANE, BARS, FRAME,
    EMPTY_PLATE, FILLED_PLATE, PASTRY_BIRD, NEST_PASTRY, FLOWER,
    G_PECK, G_ASLEEP, G_FLUFF, B_STAND, PLATE_CX,
    birdFrame, weatherOf, paneOf, plan, sprites, sillData, plateFor, bowFacing, paradeOffsets, routeCards, clearOfWindow, bowStop,
  },
});
} // end of the show's own code
}
