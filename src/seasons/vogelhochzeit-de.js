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
// Weather: the child indoors keeps the indoor look in all of it; the birds
// fluff up and huddle in rain, snow and frost, shelter under the sill's
// edge in rain and storm, and hurry in a storm (all the show's own).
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
// Where the carried plate is worn (px on the child's outlined grid) and the
// sill plate's centre in the sill box (px).
const CARRY_AT = [2, 22], PLATE_CX = 66;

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
const GARDEN_B = { ...GARDEN_A, back: "Z", belly: "w" };
const GARDEN_FRAMES = [...WALK, ["flap", "tuck"], ["slip", "wide"], ["stand", "stand"], ["peck", "stand"], ["asleep", "fold"], ["fluff", "stand"]];
const GARDEN = birdFrames(GARDEN_A, GARDEN_FRAMES), GARDEN2 = birdFrames(GARDEN_B, GARDEN_FRAMES);
const GARDEN_SNOW = snowTop(GARDEN, { rel: true, maxRow: 12 });
// The magpie, 21 × 12: black with a white belly and wing patch, a white
// bib, and a long tail streaming down behind. Frames as the garden bird
// but stand (6) then asleep (7) — no peck or fluff pose of its own.
const MAGPIE = { w: 21, h: 12, legH: 3, bodyCx: 11, bodyCy: 5, rx: 6, ry: 4, bellyCx: 12, bellyCy: 6, bellyRx: 5, bellyRy: 3, belly: "n", back: "k", wingCx: 10, wingCy: 5, wingRx: 4, wingRy: 3, wing: "k", patch: [8, 6, 2, 1], headX: 16, headY: 3, headR: 3, head: "k", throat: true, eye: "n", beak: "k", beakLen2: true, tailX: 6, tailY: 4, tailLen: 6, tailDrop: 4, tail: "k", tailTip: true };
const MAGPIE_FRAMES = [...WALK, ["flap", "tuck"], ["slip", "wide"], ["stand", "stand"], ["asleep", "fold"]];
const MAGPIE_BIRD = birdFrames(MAGPIE, MAGPIE_FRAMES);
// The bride's wedding look: the same magpie with one small flower at her
// chest (the show's own token), stamped on every frame.
const FLOWER = [".y.", "ryr", ".y."];
const MAGPIE_WEDDING = MAGPIE_BIRD.map((f) => stamp(f, FLOWER, 14, 6));
const MAGPIE_SNOW = snowTop(MAGPIE_BIRD, { rel: true, maxRow: 12 });
// The raven, 19 × 12: all black and bulkier, a wedge tail, a heavy beak,
// a slate wing panel and hackles and one white eye pixel, so it reads
// against a dark card as well as a pale one. Frames as the magpie's.
const RAVEN = { w: 19, h: 12, legH: 3, bodyCx: 9, bodyCy: 5, rx: 6, ry: 5, bellyCx: 9, bellyCy: 6, bellyRx: 5, bellyRy: 4, belly: "k", back: "k", wingCx: 8, wingCy: 5, wingRx: 3, wingRy: 2, wing: "Z", headX: 14, headY: 3, headR: 3, head: "k", eye: "n", beak: "k", beakThick: true, tailX: 4, tailY: 6, tailLen: 4, tailDrop: 3, tail: "k", tailThick3: true };
const RAVEN_BIRD = birdFrames(RAVEN, MAGPIE_FRAMES);
// Slate hackles at the raven's throat on every frame.
const RAVEN_FRAMES = RAVEN_BIRD.map((f) => { const g = f.map((r) => [...r]); for (const [x, y] of [[11, 6], [12, 7], [11, 7]]) if (g[y]) g[y][x] = "Z"; return g.map((r) => r.join("")); });
const RAVEN_SNOW = snowTop(RAVEN_FRAMES, { rel: true, maxRow: 12 });

// The window seen from inside, 40 × 24: frame, glass, an outer ledge
// across the lower glass (rows 13–15), the bottom rail, and the sill
// plank the plate stands on (rows 20–23). Three panes: by day, by night,
// grey for fog. The bars are a separate overlay sprite on the same grid,
// drawn over the ledge birds so they stand behind the window.
function paneRows(glass) {
  const side = "aaa", g = glass.repeat(34);
  return [
    "a".repeat(40), "aa" + "l".repeat(36) + "aa", ...Array(11).fill(side + g + side),
    side + "l".repeat(34) + side, side + "b".repeat(34) + side, side + "a".repeat(34) + side, side + g + side,
    "a".repeat(40), "aa" + "l".repeat(36) + "aa", "a".repeat(40),
    "l".repeat(40), "b".repeat(40), "a".repeat(40), "a".repeat(40),
  ];
}
const PANE = [paneRows("P"), paneRows("N"), paneRows("G")];
const BARS = (() => {
  const g = grid(40, 24);
  for (let y = 0; y <= 16; y++) { px(g, 12, y, "l"); px(g, 13, y, "a"); px(g, 25, y, "l"); px(g, 26, y, "a"); }
  hl(g, 3, 36, 9, "l"); hl(g, 3, 36, 10, "a"); hl(g, 3, 36, 16, "a");
  return [out(g)];
})();
const SILL_SNOW = [["n".repeat(40), "w".repeat(40)]];
const CRUMBS = [[".y..l..y....", "..b..y..l..."]];
// The plate on the sill: empty, and filled with plain golden pastries — a
// pastry magpie in the middle, two nest pastries at the sides and a few
// sweets. No icing or decoration on any of it.
const EMPTY_PLATE = padTo(["...wwwwwwww...", "..w........w..", ".ww........ww.", "wwwwwwwwwwwwww", ".aaaaaaaaaaaa."], 14);
const PASTRY_BIRD = [".CCC.", "CBCBC", "CCCCC"];
const NEST_PASTRY = [".BBB.", "B.B.B", ".BBB."];
const FILLED_PLATE = (() => {
  let rows = stamp(blank(16, 7), EMPTY_PLATE, 1, 2);
  rows = stamp(rows, PASTRY_BIRD, 5, 0);
  rows = stamp(rows, NEST_PASTRY, 0, 2);
  rows = stamp(rows, NEST_PASTRY, 11, 2);
  rows = stamp(rows, [".r.y.v."], 4, 5);
  return rows;
})();

const ART = {
  child: { frames: CHILD, pal: VH_PAL },
  magpie: { frames: MAGPIE_BIRD, pal: VH_PAL }, magpieWedding: { frames: MAGPIE_WEDDING, pal: VH_PAL },
  magpieSnow: { frames: MAGPIE_SNOW, ring: false, pal: VH_PAL },
  raven: { frames: RAVEN_FRAMES, pal: VH_PAL }, ravenSnow: { frames: RAVEN_SNOW, ring: false, pal: VH_PAL },
  gardenA: { frames: GARDEN, pal: VH_PAL }, gardenB: { frames: GARDEN2, pal: VH_PAL },
  gardenSnow: { frames: GARDEN_SNOW, ring: false, pal: VH_PAL },
  pane: { frames: PANE, pal: VH_PAL }, bars: { frames: BARS, ring: false, pal: VH_PAL },
  sillSnow: { frames: SILL_SNOW, ring: false, pal: VH_PAL }, crumbs: { frames: CRUMBS, ring: false, pal: VH_PAL },
  plateEmpty: { frames: [EMPTY_PLATE], pal: VH_PAL }, plateFilled: { frames: [FILLED_PLATE], pal: VH_PAL },
};
const sprites = lazyArt(ART);
// Pose frames: garden stand 6, peck 7, asleep 8, fluff 9; the big birds
// stand 6, asleep 7.
const G_PECK = 7, G_ASLEEP = 8, G_FLUFF = 9, B_STAND = 6, B_ASLEEP = 7;

// ---- the story, as pure choices (the unit tests check them)
// Weather decides only the birds' side of the scene (the child is indoors):
// fluffed and huddled in wet, snow or frost, sheltered in rain and storm,
// shaded under the sill's end in heat, crumbs scattered in wind.
function weatherOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm" || ctx.family === "exceptional";
  const wind = windOf(ctx);
  return {
    fluff: wet || ctx.family === "snow" || ctx.band === "freezing",
    shelter: wet,
    huddle: wet || ctx.band === "freezing",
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
  const base = { pane, w, key: `${ctx.part}:${ctx.phase}:${ctx.rising}` };
  if (ctx.part === "lead") {
    if (small || ctx.phase === "dawn") return { ...base, scene: "roost", plate: "absent", pose: "asleep" };
    if (ctx.phase === "morning" || ctx.phase === "afternoon") return { ...base, scene: "feed", plate: "absent", pose: w.shelter ? "sit" : "peck" };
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
const BIRD_Y = 8; // garden birds stand on the outer ledge (feet at its top)
function drawSill(run, box) {
  const S = sprites(), D = box.data, snow = !!(box.ctx && box.ctx.family === "snow");
  let spots = [], crumbs = [];
  if (D.scene === "roost") spots = D.shade ? [[8, false]] : D.huddle ? [[28, false], [42, false]] : [[8, false], [56, false]];
  else if (D.scene === "feed") {
    spots = D.shade ? [[8, false], [32, false]] : D.huddle ? [[24, false], [38, false], [52, false]] : [[8, false], [32, false], [56, false]];
    crumbs = D.shade ? [18] : D.huddle ? [36] : [28, 54];
  } else if (D.scene === "plate" || D.scene === "found" || D.scene === "takein") spots = [[8, false], [56, true]];
  const f = D.pose === "asleep" ? G_ASLEEP : D.pose === "peck" ? G_PECK : D.fluff ? G_FLUFF : 6;
  let html = frameHtml(S.pane, D.pane, 0, 0, { cls: "pane" });
  if (snow) html += frameHtml(S.sillSnow, 0, 2, 24, { cls: "sillsnow" });
  spots.forEach(([x, flip], i) => {
    const sp = i % 2 ? S.gardenB : S.gardenA;
    html += frameHtml(sp, f, x, BIRD_Y, { cls: D.pose === "peck" ? "bird peck" : "bird", flip });
    if (snow) html += frameHtml(S.gardenSnow, f, x + 2, BIRD_Y + 2, { cls: "birdsnow" });
  });
  for (const x of crumbs) html += frameHtml(S.crumbs, 0, x + (D.windDx || 0), 24, { cls: "crumbs" });
  html += frameHtml(S.bars, 0, 2, 2, { cls: "bars" });
  if (D.plate === "empty") html += frameHtml(S.plateEmpty, 0, PLATE_CX - 16, 28, { cls: "plate" });
  if (D.plate === "filled") html += frameHtml(S.plateFilled, 0, PLATE_CX - 18, 24, { cls: "plate" });
  box.el.innerHTML = html;
  if (D.pose === "peck" && !snow) for (const el of box.el.querySelectorAll(".bird.peck img.st")) run.loop(el, S.gardenA.w, 720, 2, 6);
}
function sillFor(run, ctx, p) {
  const st = run.vog;
  if (st.sill && !st.sill.dead) {
    const d = st.sill;
    if (d.data.key !== p.key) {
      Object.assign(d.data, { plate: p.scene === "plate" ? "absent" : p.plate, pane: p.pane, scene: p.scene, pose: p.pose, fluff: p.w.fluff, huddle: p.w.huddle, shade: p.w.shade, windDx: p.w.windDx, key: p.key });
      st.setDone = false; st.takeDone = false;
      DECOR.redraw(d);
    }
    return d;
  }
  const S = sprites();
  if (!st.sillEl) {
    // A lower card first (the window is tall: on the top row it would
    // cover what is above), then the cards with a blank spot of the
    // window's size above them first, as the models' tall scenes pick.
    const U = upperCards(DECOR.forPass(run.owner), 150);
    const low = U.filter((c) => U.length && c.top >= U[0].top + 60 && c.top < innerHeight * 0.62);
    const pool = [...low, ...U.filter((c) => !low.includes(c))];
    const c = blankFirst(pool, { w: S.pane.w, up: S.pane.h })[0]
      || pickCard(DECOR.forPass(run.owner), 150, { room: 76, tall: S.pane.h })
      || upperCards(DECOR.forDecor(run.owner), 150)[0] || DECOR.forDecor(run.owner)[0];
    if (!c) return null;
    st.sillEl = c.el;
  }
  const data = { el: st.sillEl, plate: p.scene === "plate" ? "absent" : p.plate, pane: p.pane, scene: p.scene, pose: p.pose, fluff: p.w.fluff, huddle: p.w.huddle, shade: p.w.shade, windDx: p.w.windDx, key: p.key };
  st.sill = run.decorate({
    id: "sill", zone: "centre-top", at: 0.35, w: S.pane.w, h: S.pane.h, inset: 8, sink: 3, data,
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw: (box) => drawSill(run, box),
    grow: (box) => settleIn(run, box, { ms: 650 }),
  });
  return st.sill;
}
function sillTargetX(run, sill) {
  const box = firstBox(sill);
  if (box) return box.x + PLATE_CX;
  const S = sprites(), el = sill && sill.data.el;
  const c = DECOR.forPass(run.owner).find((k) => k.el === el) || DECOR.forDecor(run.owner).find((k) => k.el === el);
  const z = c && zoneBox({ zone: "centre-top", at: 0.35, w: S.pane.w, h: S.pane.h, inset: 8, sink: 3 }, c);
  return z ? z.x + PLATE_CX : null;
}

// ---- the child at the sill: indoors, on the sill's card only. The visit
// drops the child onto that card, walks it the short way to the plate,
// faces it for the beat, walks back and hops away there: it comes onto no
// other card and leaves from none, in any of its scenes.
const setSillPlate = (sill, plate) => { if (sill && !sill.dead) { sill.data.plate = plate; DECOR.redraw(sill); } };
async function childVisit(run, ctx, sill, kind) {
  const st = run.vog, S = sprites();
  const x = sill && sillTargetX(run, sill);
  const card = sill && DECOR.forPass(run.owner).find((c) => c.el === sill.data.el);
  if (!sill || x == null || !card || card.room < 56) return run.sleep(1800);
  const look = LOOKS.of(ctx, { indoor: true }), carry = kind === "set" && !st.setDone;
  const leg = cardLeg(card, 1, 20);
  const dropX = Math.min(Math.max(x - 70, leg.x0 + 16), leg.x1 - 16);
  const standX = Math.min(Math.max(x - 40, leg.x0 + 16), leg.x1 - 16);
  const r = await castPass(run, { legs: [leg], side: 1 }, async (C) => {
    const a = C.actor(S.child, "child", {
      speed: 64, cycle: 520,
      dress: (el) => { LOOKS.dress(run, el, look, { glow: 56 }); if (carry) run.wear(el, S.plateEmpty, CARRY_AT[0], CARRY_AT[1], "plate"); },
    });
    if (!(await C.drop(a, leg, dropX, 1))) return false;
    if (!(await C.walk(a, leg, standX))) return false;
    C.pose(a, 6, 1);
    if (kind === "set" && !st.setDone) { st.setDone = true; propDrop(a, "plate"); setSillPlate(sill, "empty"); }
    else if (kind === "take" && !st.takeDone) {
      st.takeDone = true; setSillPlate(sill, "absent"); run.wear(a.el, S.plateEmpty, CARRY_AT[0], CARRY_AT[1], "plate");
    } else if (kind === "joy") {
      run.fx(a.el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(-14px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 480, easing: "ease-out" });
    }
    if (!(await C.wait(kind === "watch" ? 2400 : kind === "joy" ? 1800 : 1500))) return false;
    if (!(await C.walk(a, leg, dropX))) return false;
    run.fx(a.el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(-10px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
    run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease-out", fill: "forwards" });
    const ok = await C.wait(460);
    if (a.el.isConnected) a.el.remove();
    return ok;
  });
  return r ? true : run.sleep(1200);
}

// ---- the birds' wedding: the magpie bride leads, the raven groom follows
// close, then the garden birds as guests, across the cards — never onto
// the sill's card, which keeps its filled plate for the whole afternoon.
function birdDress(run, look, snowSp) {
  return (el) => { if (look.acc === "snow") run.wear(el, snowSp, null, null, "snow"); };
}
async function parade(run, ctx, p, sill, side) {
  const S = sprites(), look = LOOKS.of(ctx);
  const speed = (ctx.band === "hot" ? 44 : 58) * (look.hurry ? LOOKS.HURRY : 1);
  const cards = DECOR.forPass(run.owner).filter((c) => !sill || c.el !== sill.data.el);
  return castPass(run, { side, cards, pad: 26, speed, cycle: 430 }, async (C, legs) => {
    const mk = (sp, name, snowSp) => ({ a: C.actor(sp, name, { speed, cycle: 430, dress: birdDress(run, look, snowSp) }), kind: name });
    const M = [
      mk(S.magpieWedding, "magpie", S.magpieSnow),
      mk(S.raven, "raven", S.ravenSnow),
      mk(S.gardenA, "garden-bird", S.gardenSnow), mk(S.gardenB, "garden-bird", S.gardenSnow),
      mk(S.gardenA, "garden-bird", S.gardenSnow), mk(S.gardenB, "garden-bird", S.gardenSnow),
    ];
    const stop = legs && legs.length > 1
      ? { leg: 1, x: Math.round((legs[1].x0 + legs[1].x1) / 2) }
      : { leg: 0, x: Math.round(innerWidth / 2) };
    stop.action = async () => {
      C.pose(M[0].a, B_STAND, 1); C.pose(M[1].a, B_STAND, -1);
      for (const m of [M[0], M[1]]) run.fx(m.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 430, iterations: 2, easing: "ease-out" });
      return C.wait(950);
    };
    return groupPass(C, legs, M, { side, gap: p.w.gap, stand: B_STAND, stops: [stop], ...(look.slip ? { slip: { leg: 0, frame: 5 } } : {}) });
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
      sill.data.pose = "sit"; DECOR.redraw(sill);
      if (!(await run.sleep(900))) return;
      sill.data.pose = "asleep"; DECOR.redraw(sill);
    }
    await run.sleep(1800);
  } else if (p.scene === "feed") {
    if (!(await run.sleep(600))) return;
    if (!(await childVisit(run, ctx, sill, "watch"))) return;
    await run.sleep(1400);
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
    ART, VH_PAL, CHILD, GARDEN, GARDEN2, MAGPIE_BIRD, MAGPIE_WEDDING, RAVEN_FRAMES, PANE, BARS,
    EMPTY_PLATE, FILLED_PLATE, PASTRY_BIRD, NEST_PASTRY, FLOWER,
    G_PECK, G_ASLEEP, G_FLUFF, B_STAND, B_ASLEEP, PLATE_CX,
    birdFrame, weatherOf, paneOf, plan, sprites,
  },
});
