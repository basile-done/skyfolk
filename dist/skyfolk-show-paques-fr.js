// Skyfolk 0.2.8, show file "paques-fr": built from src/seasons/paques-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "paques-fr";
export const helpers = ["eggs","route"];
export default function (K) {
"use strict";
const { $, BASKET_FULL, DATE, DECOR, LOOKS, PAL, basketArt, basketOn, blank, breath, cardPass, castPass, defineSeason, dots, eggArt, eggHunt, eggSet, eggSpotsKept, eggVisit, eggsFall, eggsOn, evening, firstBox, flyby, follow, fr, frameHtml, grid, groupPass, lazyArt, line, out, px, smallHours, snowTop, stamp, sweat, upperCards, westernEaster } = K;
{ // the show's own code
// paques-fr: Pâques, Easter in France, Good Friday to Easter Monday (Good Friday: the belfry with its two bronze bells, calm; at dusk the bells grow small wings and fly away, the belfry empty; Holy Saturday: the silent, empty belfry, a child walks to it and looks; Easter Sunday: the bells fly back over the cards dropping chocolate eggs that land half behind them, then swing home in the belfry; children with baskets hunt the eggs, a pass each; Easter Monday, the day off: the full basket on a card, a parent and a child walk over the cards together)
//
// A village and household story; the cards are the gardens round the
// belfry. Only what the sources record (their ids in the show's research
// notes): the church bells fall silent before Easter and children are told
// they have flown away (s56, s55); bells with small wings, plain bronze,
// fly away over the rooftops at dusk on Good Friday (s56, s55); they fly
// back on Easter morning, ringing again, and drop eggs over the gardens
// (s56, s55); children search the grass and bushes with baskets for
// chocolate eggs (s55, s56); Easter Monday is a legal holiday (s1, s2,
// s56). The show's own, not the sources': the belfry itself (a small stone
// belfry with a slate roof, no cross, no clock, no real church); the
// ringing drawn as the bells swinging, since the card has no sound; the
// child who looks at the empty belfry on Saturday; the bells coming back in
// the small hours too, before it is light (the sources have the morning;
// so a polar night keeps its return); the parent and child walking
// together on Monday, the day off. No hare and no lamb cake (Alsace-
// Moselle only: s56, s57); no cross on the bells (none is sourced; the
// research: "no cross on it"); "Rome" stays off screen; no chocolate
// figures in a shop window (s55, one source, a shop); no giant omelette
// (unverified); no foil and no ribbon (not sourced); no text, no greeting.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   Good Friday: calm, the bells in the belfry; at dusk and in the evening
//     they grow small wings, the belfry empties and they fly away across
//     the sky (once; then calm with the belfry empty).
//   Holy Saturday: the belfry empty in every phase; by day a child walks
//     over the cards to it, stands looking at it, and goes; at night calm.
//   Easter Sunday: in the small hours, at dawn and in the morning, until
//     they are back, the bells fly across and back over the cards; a
//     chocolate egg drops from under them onto each card they pass well
//     over and lands half behind it; then they are home, swinging for a
//     moment. Once back (and from the afternoon in any case, every egg
//     there) a child with a basket hunts the eggs, by sight by day, by the
//     glint at dawn and dusk, coming upon them in fog, the two children a
//     pass each; all found, a child walks past with the full basket. The
//     small hours once back and the evening: still, the eggs glinting.
//   Easter Monday: the full basket stands on a card; by day a parent and a
//     child walk over the cards together; at night still.
// The date keeps what it has seen (the bells gone, the bells back, each
// egg landed or found), marked the moment it happens: nothing goes back.
// Weather: LOOKS on the people (umbrellas in rain and storm, snow on heads,
// lantern glow at night and in fog, a hurry in storms, breath in a frost,
// sweat in the heat; one slip on ice on the walks); the eggs as the eggs
// family has them (more of an egg over the edge in snow, a glint at dawn,
// dusk and night); the bells fly in every weather, hurrying in a storm and
// quicker in the wind; snow on the belfry's roof and sills while it snows.

// ---- art
const PQ_PAL = {
  ...PAL,
  c: "#cdbfa6", q: "#9a8b72", j: "#3b3330", t: "#56606c", h: "#7d8996", x: "#b07a36", z: "#74501f", f: "#e6bd72", i: "#c9cfd8", m: "#2b3a67", p: "#b89a6a",
}; // c stone, q its shade, j an opening's dark, t slate, h its light, x bronze, z its shade, f its light, i the wings' shade, m navy, p a light jacket
// Template capitals → palette letters ({ J: "r", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 13, facing right: H hair, W collar, J jumper. Frames:
// walk 0–3, jump 4, slip 5, stand 6, stoop 7 (reaching down to an egg).
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hssssk..", "...ssss...", "..WWWWWW..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...kkkk..."];
const K_STAND = ["..kk..kk..", "..kk..kk..", ".ddd..ddd."];
const K_LEGS = [
  ["..kk..kk..", ".kk....kk.", ".dd....ddd"], ["...kkk....", "...kk.....", "...ddd...."], ["..kk..kk..", "..kk...kk.", "..dd...ddd"], ["....kkk...", "....kk....", "....ddd..."],
  [".kk...kk..", ".dd....dd.", ".........."], ["kk......kk", "kk......kk", "dd......dd"], K_STAND, K_STAND,
];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.WWWWWW.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 6: "..JJJJJJJ.", 7: "..JJJJJJ.s", 8: "...JJJJ..s" }];
const KID = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...K_LEGS[i]]);
// The parent, 12 × 16: H hair, J a light jacket, L trousers. Frames: walk 0–3, jump 4, slip 5, stand 6.
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...LLLLLL...", "...LLLLLL..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..ddd..ddd.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".dd......ddd"], ["....LLLL....", "....LLL.....", "....LL......", "....ddd....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..dd.....ddd"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....ddd...."],
  ["..LL...LL...", ".LL.....LL..", ".dd......dd.", "............"], [".LL......LL.", "LL........LL", "dd........dd", "............"], A_STAND,
];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}];
const ADULT = A_ARMS.map((a, i) => [...fr(A_TOP, a), ...A_LEGS[i]]);
const PEOPLE = { kidBlue: [KID, { H: "a", W: "w", J: "m" }], kidRed: [KID, { H: "y", W: "w", J: "r" }], parent: [ADULT, { H: "o", J: "p", L: "m" }] };
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const JUMP = 4, SLIP = 5, STAND = 6, STOOP = 7;

// The belfry, 20 × 26: a steep slate spire, a stone bell stage with two
// round-headed openings, a bronze bell hanging in each, and the wall below.
// No cross, no clock. Frames: 0 the bells, 1–2 the bells swinging
// (ringing), 3 empty, 4 the bells with small wings.
const OPEN = [2, 11]; // each opening's left column; 7 wide, rows 11–18 (row 11 its round head)
const BELL = ["...z...", "..xxx..", "..fxx..", "..fxx..", ".xxxxx.", ".zzzzz.", "...k..."]; // 7 × 7 (the opening's width), hung from row 12
const tilt = (g, k) => g.map((r, y) => (y < 4 ? r : k > 0 ? "." + r.slice(0, -1) : r.slice(1) + ".")); // the mouth swung one pixel
const WINGS = [[0, 1, "w"], [0, 2, "i"], [6, 1, "w"], [6, 2, "i"], [1, 1, "w"], [5, 1, "w"]]; // in the opening, beside the bell's shoulders
function belfry(bells) {
  const g = Array.from({ length: 26 }, (_, y) => Array.from({ length: 20 }, (_, x) => {
    if (y <= 8) { const half = 0.6 + y * 1.18, dx = x + 0.5 - 10; return Math.abs(dx) <= half ? (dx < 0 && dx > -half + 0.2 && (x + y) % 3 === 0 ? "h" : "t") : "."; } // the spire
    if (y === 9) return x >= 0 && x <= 19 ? "q" : "."; // the eaves' course
    if (x < 1 || x > 18) return ".";
    if (y === 19) return "q";
    return (x * 3 + y * 5) % 11 === 0 ? "q" : "c";
  }));
  for (const ox of OPEN) for (let y = 11; y <= 18; y++) for (let x = 0; x < 7; x++) if (y > 11 || (x > 0 && x < 6)) g[y][ox + x] = "j";
  const rows = g.map((r) => r.join(""));
  if (!bells) return rows;
  return OPEN.reduce((out, ox) => {
    const hung = stamp(out, bells.bell, ox, 12);
    return bells.wings ? dots(hung, WINGS.map(([x, y, c]) => [ox + x, 12 + y, c])) : hung;
  }, rows);
}
const BELFRY = [belfry({ bell: BELL }), belfry({ bell: tilt(BELL, -1) }), belfry({ bell: tilt(BELL, 1) }), belfry(null), belfry({ bell: BELL, wings: true })];
const BELLS = 0, SWING = 1, EMPTY = 3, WINGED = 4;
// The two bells flying, 32 × 12: each a plain bronze bell with small white
// wings (frames 0 wings up, 1 wings down), the second a little behind and lower.
const FLY_BELL = ["...zz...", "..xxxx..", ".fxxxxx.", ".fxxxxx.", ".fxxxxx.", "fxxxxxxx", "zzzzzzzz", "...kk..."];
const WING_UP = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [3, 2], [2, 3, "i"], [3, 3, "i"]];
const WING_DOWN = [[2, 2], [3, 2], [1, 3], [2, 3], [3, 3], [0, 4], [1, 4], [2, 4, "i"], [0, 5]];
const flyBell = (wing) => dots(stamp(blank(16, 8), FLY_BELL, 4, 0), wing.flatMap(([x, y, c = "w"]) => [[x, y, c], [15 - x, y, c]]));
const FLIGHT = [WING_UP, WING_DOWN].map((w) => stamp(stamp(blank(32, 12), flyBell(w), 0, 0), flyBell(w), 16, 4));

const PQ = (frames, o = {}) => ({ frames, pal: PQ_PAL, ...o });
const snowOf = (frames) => PQ(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, PQ(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  belfry: PQ(BELFRY), belfrySnow: PQ(snowTop(BELFRY, { maxRow: 26 }), { ring: false }), flight: PQ(FLIGHT),
};
const sprites = lazyArt(ART);
// The family's art, in this show's colours: chocolate eggs (dark, milk, light, white), a plain wicker basket.
const PQ_CHOC = ["#4a2a17", "#74462a", "#a06a3c", "#efe2c6"];
const PQ_EGGS = { colours: PQ_CHOC, pattern: "plain" };
const PQ_BASKET = { ribbon: null, eggs: PQ_CHOC };
const PQ_BASKET_AT = [12, 10]; // the basket at the child's front hand (px on its painted grid)
const KID_FRAMES = { walk: 4, jump: JUMP, slip: SLIP, stand: STAND, stoop: STOOP };
const EGGS_N = 6;

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen, kept on the card: gone (the bells have
// left), back (the bells are home), found (every egg found).
// → { day ("fri", "sat", "sun", "mon"), scene, belfry (its frame), eggs
// (the eggs on the cards), there (every egg there), basket (the full
// basket standing on a card) }
function plan(ctx, st = {}) {
  const lead = ctx.part === "lead", small = smallHours(ctx), ph = ctx.phase, eve = evening(ctx);
  const day = lead ? ((ctx.daysToDay || 1) >= 2 ? "fri" : "sat") : (ctx.dayIndex || 0) >= 1 ? "mon" : "sun";
  const none = { day, belfry: BELLS, eggs: false, there: false, basket: false };
  if (day === "fri") return { ...none, scene: eve && !st.gone ? "leave" : "calm", belfry: st.gone ? EMPTY : BELLS };
  if (day === "sat") return { ...none, scene: ph === "night" ? "calm" : "look", belfry: EMPTY };
  if (day === "sun") {
    const early = small || ph === "dawn" || ph === "morning";
    if (early && !st.back) return { ...none, scene: "return", belfry: EMPTY, eggs: true };
    const out = { ...none, eggs: true, there: true };
    if (ph === "night") return { ...out, scene: "still" };
    return { ...out, scene: st.found ? "basket" : "hunt" };
  }
  return { ...none, scene: ph === "night" ? "still" : "monday", basket: true };
}
// The flight's length (ms): a hurry in a storm, quicker in the wind.
const flightMs = (ctx) => (ctx.family === "storm" || ctx.family === "exceptional" ? 3600 : /windy/.test(ctx.condition || "") ? 4400 : 5200);

// ---- the scenery
const live = (d) => (d && !d.dead ? d : null);
// The belfry in the top-right corner of the first upper card (made once
// per window), in the frame the plan gives; data.ring: the bells swinging.
function belfryOn(run, f) {
  const W = run.pq, S = sprites(), sp = S.belfry;
  if (W.belfry) return live(W.belfry);
  const card = upperCards(DECOR.forDecor(run.owner), 100, 0.8)[0];
  if (!card) return null;
  let loop = null;
  return (W.belfry = run.decorate({
    id: "belfry", zone: "top-right", w: sp.w, h: sp.h, inset: 14, sink: 2, data: { el: card.el, f, ring: false },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, snow = box.ctx && box.ctx.family === "snow";
      if (loop) loop.cancel();
      box.el.innerHTML = frameHtml(sp, D.f, 0, 0, { foot: true, attrs: `data-pq="belfry" data-frame="${D.f}"` }) + (snow ? frameHtml(S.belfrySnow, D.f, 0, 0, { style: "z-index:1" }) : "");
      loop = D.ring ? run.loop(box.el.querySelector("[data-pq] img"), sp.w, 760, 2, SWING) : null;
    },
    // it grows in from its foot, never above its box (a box lowered onto a stand-in card has its top on the keep-clear line)
    grow: (box) => run.fx(box.el, [{ transform: "scale(.85)", transformOrigin: "50% 100%", opacity: 0 }, { transform: "scale(1)", transformOrigin: "50% 100%", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// The belfry's frame changed (and the swing on or off), with a soft dip on view.
function setBelfry(run, f, ring = false) {
  const d = live(run.pq.belfry);
  if (!d || (d.data.f === f && d.data.ring === ring)) return;
  Object.assign(d.data, { f, ring });
  DECOR.redraw(d);
  if (d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.4, offset: 0 }], { duration: 400, easing: "ease-out" });
}
// The window's eggs, on the spots this date keeps (eggSpotsKept: made again
// from the cards of this window, each keeping what happened to it), none
// beside the belfry. there: every egg there (the bells are home: an egg no
// flight brought in this window fell where nobody was looking).
function eggsFor(run, D, there) {
  const W = run.pq;
  if (W.eggs) {
    const d = live(W.eggs);
    if (d && there) d.data.spots.forEach((s) => { if (s.frame < 0 && !s.found) eggSet(run, d, s, s.egg); });
    return d;
  }
  const cards = upperCards(DECOR.forDecor(run.owner), 80), b = live(W.belfry);
  const avoid = b ? [{ el: b.data.el, from: 0.58, to: 1 }] : [];
  D.spots = eggSpotsKept(D.spots, cards, EGGS_N, { there, avoid, egg: (i) => i % PQ_CHOC.length });
  return (W.eggs = eggsOn(run, D.spots, { sprite: eggArt(PQ_EGGS), hidden: true }));
}
function scenery(run, ctx, p, D) {
  const W = run.pq;
  if (belfryOn(run, p.belfry)) setBelfry(run, p.belfry);
  if (p.eggs) eggsFor(run, D, p.there);
  if (p.basket) {
    const b = live(W.belfry);
    W.basket = basketOn(run, { ...PQ_BASKET, fill: BASKET_FULL, avoid: b ? [b.data.el] : [] }) || basketOn(run, { ...PQ_BASKET, fill: BASKET_FULL, at: 0.25, card: b && b.data.el });
  }
}
// What the date's eggs have seen (st.found: every egg found).
const eggState = (D) => { const s = D.spots || []; return { found: s.length > 0 && s.every((x) => x.found) }; };

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, parent: { umbrella: [4, -16], mouth: [6, 10], glow: 80 } };
const fitOf = (who) => (who === "parent" ? FIT.parent : FIT.kid);
const wear = (who) => { const f = fitOf(who); return { umbrella: f.umbrella, strips: { snow: sprites()[`${who}Snow`] }, glow: f.glow, mouth: f.mouth }; };
const dress = (run, el, look, who) => LOOKS.dress(run, el, look, wear(who));
const kidOf = (side) => (side > 0 ? "kidBlue" : "kidRed");
const see = (D, mark, v = true) => { D.st = { ...D.st, [mark]: v }; };

// ---- the scenes
// Nothing moves: the belfry stands (Good Friday; the night).
async function calm(run) {
  await run.sleep(9000);
}
// Good Friday at dusk: the bells grow small wings, the belfry empties, and they fly away.
async function leave(run, ctx, p, D) {
  if (!(await run.sleep(2000))) return; // the bells seen hanging first
  setBelfry(run, WINGED);
  if (!(await run.sleep(1800))) return;
  see(D, "gone");
  setBelfry(run, EMPTY);
  await flyby(run, { sprite: sprites().flight, name: "bells", dir: run.pqSide, ms: flightMs(ctx), frames: 2, frameMs: 260 });
  await run.sleep(2400);
}
// Holy Saturday by day: a child walks to the empty belfry, stands looking at it, and goes.
async function look(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), who = kidOf(run.pqSide), lk = LOOKS.of(ctx), b = live(run.pq.belfry), box = b && firstBox(b);
  const o = { sprite: S[who], name: "child", side: run.pqSide, look: lk, frames: KID_FRAMES, dress: (el) => dress(run, el, lk, who) };
  const r = box ? await eggVisit(run, { ...o, reach: box.w / 2 + 12 }, [{ el: b.data.el, x: box.x + box.w / 2 }], (t, a, C) => C.wait(2600)) : null;
  if (!r) await cardPass(run, o);
  await run.sleep(1400);
}
// Easter Sunday before the afternoon: the bells fly across and back,
// letting an egg go over each card they pass well over; then they are
// home and swing a moment (the ringing). Home only once a flight was seen
// whole.
async function ret(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), ms = flightMs(ctx);
  let flew = false;
  for (const dir of [run.pqSide, -run.pqSide]) {
    const eggs = live(run.pq.eggs);
    if (eggs) eggsFall(run, eggs, { dir, ms, w: S.flight.w, h: S.flight.h, glint: true });
    if (!(await flyby(run, { sprite: S.flight, name: "bells", dir, ms, frames: 2, frameMs: 260 }))) break;
    flew = true;
    if (!(await run.sleep(700))) break;
  }
  if (!flew) return; // not one flight seen whole (the tab hidden, the window over): the return is left for the next window
  see(D, "back"); // the bells are home
  setBelfry(run, BELLS, true);
  if (await run.sleep(3200)) setBelfry(run, BELLS);
  await run.sleep(1400);
}
// A child with a basket hunts the eggs; all found, a child walks past with the full basket.
async function hunt(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), who = kidOf(run.pqSide), found = (D.spots || []).filter((s) => s.found).length;
  await eggHunt(run, ctx, {
    eggs: p.scene === "hunt" ? run.pq.eggs : null, sprite: S[who], name: "child", side: run.pqSide, frames: KID_FRAMES, wear: wear(who),
    basket: basketArt(PQ_BASKET).basket, basketAt: PQ_BASKET_AT, fill: p.scene === "hunt" ? Math.min(BASKET_FULL, found) : BASKET_FULL,
  });
  await run.sleep(1400);
}
// Easter Monday by day, the day off: a parent and a child walk over the cards together.
async function monday(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), side = run.pqSide, lk = LOOKS.of(ctx), kid = kidOf(side);
  await castPass(run, { side, speed: 50, stand: STAND }, async (C, legs) => {
    const M = ["parent", kid].map((who) => ({ who, a: C.actor(S[who], who === "parent" ? "parent" : "child", { dress: (el) => dress(run, el, lk, who) }) }));
    return groupPass(C, legs, M, { side, gap: 26, stand: STAND, slip: lk.slip && { leg: 0, frame: SLIP } });
  });
  await run.sleep(1400);
}
const SCENES = { calm, still: calm, leave, look, return: ret, hunt, basket: hunt, monday };

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh); each mark is set the moment it happens.
function dateState(run) {
  const o = run.owner, had = o.pqDate;
  return had && had.day === run.day ? had : (o.pqDate = { day: run.day, st: {}, spots: null });
}
async function paques(run, ctx) {
  run.pq = run.pq || {};
  run.pqSide = -(run.pqSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, { ...D.st, ...eggState(D) });
  scenery(run, ctx, p, D);
  await SCENES[p.scene](run, ctx, p, D);
}

defineSeason({
  id: "paques-fr",
  name: "Pâques",
  since: "0.2.8",
  about: "In France the church bells fall silent before Easter and are said to fly to Rome. On Easter morning they return and drop eggs in the gardens for the children to find.",
  cultures: ["france"],
  date: DATE.westernEaster(0, 2),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play: paques,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the belfry", id: "belfry", min: 1 },
  },
  internals: {
    ART, PQ_PAL, PEOPLE, KID, ADULT, BELFRY, BELL, FLIGHT, BELLS, SWING, EMPTY, WINGED, PQ_CHOC, PQ_EGGS, PQ_BASKET, PQ_BASKET_AT, KID_FRAMES, EGGS_N,
    JUMP, SLIP, STAND, STOOP, plan, flightMs, people, sprites, eggsFor, eggState, dateState,
  },
});
} // end of the show's own code
}
