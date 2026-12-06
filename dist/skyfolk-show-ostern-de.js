// Skyfolk 0.2.8, show file "ostern-de": built from src/seasons/ostern-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "ostern-de";
export const helpers = ["eggs"];
export default function (K) {
"use strict";
const { $, BASKET_FULL, DATE, DECOR, LOOKS, PAL, basketArt, basketOn, blank, breath, cast, castPass, defineSeason, dots, eggArt, eggHunt, eggSet, eggSpotsKept, eggsOn, evening, firstBox, follow, fr, frameHtml, glowHtml, grid, harePass, lazyArt, line, mirror, out, puff, px, rise, smallHours, snowTop, stamp, sweat, upperCards, westernEaster } = K;
{ // the show's own code
// ostern-de: Ostern, Easter in Germany, Good Friday to Easter Monday (Good Friday: calm, only the twigs in a vase hung with blown, painted eggs; Holy Saturday: neighbours carry brushwood to a pile by day and light the Easter fire at dusk, then stand round it with bread on sticks; Easter Sunday: the brown hare with its pannier hides dyed eggs half behind the cards before it is light, a child with a basket hunts them from the morning, the lamb cake on a card; Easter Monday: the full basket and the cut cake, a child walks past with the basket, the hare hops by)
//
// A household and village story; every card is a room or a yard. Only what
// the sources record (their ids in the show's research notes): Good Friday
// a silent public holiday, nothing at play on it (s35, s37); budding twigs
// in a vase hung with blown, painted eggs (s37); the Easter fire on
// Saturday evening, a pile of brushwood and pruned branches lit at dusk,
// its lighting waiting on the weather (s37, s38, s35), people round it
// with bread on sticks (s38, s37); the hare hiding the eggs at dawn, with
// a pannier (s35, s36, s37); children searching for dyed eggs, red and
// many colours, and putting them in a basket (s35, s37); a lamb-shaped
// sponge cake dusted with sugar on the table (s37); Monday the second
// feast day (s1, s37). The show's own, not the sources': the neighbour and
// the child who carry the bundles; the hare coming in the small hours too,
// before it is light (the sources have it at dawn; so a polar night keeps
// its hare); the hare passing again on Sunday evening and on Monday (the
// sources have it at dawn only); the red ribbon on the basket; the cake
// cut on Monday. Nothing religious is drawn (none is in the plan's row);
// no chocolate hare, no brand, no text, no greeting. Good Friday stays
// empty (the research: "should stay empty"); no grilled sausage at the
// fire (s38 records it; the stick bread carries the food, a grill would
// be a second flame).
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   Good Friday: calm in every phase: the twigs, nobody.
//   Holy Saturday: calm in the small hours; by day a neighbour and the
//     child each carry a bundle of brushwood to the pile (it grows from a
//     few sticks to full in two bundles; a bundle more is laid on top); at
//     dusk and in the evening a neighbour lights the full pile (the flames
//     grow in over two seconds and stay), then the neighbour and the child
//     stand at the fire with bread on sticks, a few sparks drifting up; in
//     a storm or exceptional weather the pile is not lit: a neighbour
//     walks to it, looks, and goes (a fire lit before stays lit).
//   Easter Sunday: in the small hours and at dawn the hare hops over the
//     cards with its pannier and hides dyed eggs half behind them, three a
//     pass, one fewer in the pannier for each; all hidden, it hops past,
//     sniffs and rests. From the morning to dusk a child with a basket
//     hunts them (by sight by day, by the glint at dusk, coming upon them
//     in fog), the two children a pass each; all found, a child walks past
//     with the full basket. In the evening the hare hops past and the eggs
//     not found glint. The lamb cake stands on a card from the morning.
//   Easter Monday: the cut cake and the full basket on the cards; by day a
//     child walks past with the basket, then the hare hops by and sniffs at
//     the basket; at night the hare hops past and rests.
// The date keeps what it has seen (the bundles, the fire lit, each egg
// hidden or found), marked the moment it happens: nothing goes back.
// Weather: LOOKS on the people (umbrellas in rain and storm, snow on heads,
// lantern glow at night and in fog, a hurry in storms, breath in a frost,
// sweat in the heat; one slip on ice on the walks over the cards, the hunt
// and the walk past with the basket, none at the pile); the hare and the
// eggs as the eggs family has them (snow on its back, ears in the wind,
// one slip on ice, more of an egg over the edge in snow); the fire
// upright, leaning in the wind, low with grey smoke in the rain, never lit
// in a storm; snow on the pile until it is lit. The twigs and the cake are
// indoors and do not change.

// ---- art
const OS_PAL = {
  ...PAL,
  c: "#d9a55b", q: "#f0d58e", i: "#cfd6dc", h: "#3f6f8f", j: "#86b6d0", m: "#9ccc5a", p: "#e8799f", x: "#f08a2c", z: "#f9d25a", f: "#d8452a", t: "#5b6b4c",
}; // c sponge, q crumb and dough, i plate, h glaze and cap, j its highlight, m buds, p pink, x flame, z its core, f its edge, t work jacket
// Template capitals → palette letters ({ J: "r", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 13, facing right: H hair, W collar, J jumper. Frames:
// walk 0–3, jump 4, slip 5, stand 6, stoop 7 (reaching down to an egg),
// reach 8 (an arm held out: to the pile, a stick over the fire).
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hssssk..", "...ssss...", "..WWWWWW..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...kkkk..."];
const K_STAND = ["..kk..kk..", "..kk..kk..", ".ddd..ddd."];
const K_LEGS = [
  ["..kk..kk..", ".kk....kk.", ".dd....ddd"], ["...kkk....", "...kk.....", "...ddd...."], ["..kk..kk..", "..kk...kk.", "..dd...ddd"], ["....kkk...", "....kk....", "....ddd..."],
  [".kk...kk..", ".dd....dd.", ".........."], ["kk......kk", "kk......kk", "dd......dd"], K_STAND, K_STAND, K_STAND,
];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.WWWWWW.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 6: "..JJJJJJJ.", 7: "..JJJJJJ.s", 8: "...JJJJ..s" }, { 6: "..JJJJJJss", 7: "..JJJJJJ.." }];
const KID = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...K_LEGS[i]]);
// The neighbour, 12 × 17: C cap (its peak forward), H hair, J work jacket.
// Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7 (the front arm out).
const A_TOP = ["...CCCCC....", "...CCCCCCC..", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...kkkkkk..."];
const A_STAND = ["...kk..kk...", "...kk..kk...", "...kk..kk...", "..ddd..ddd.."];
const A_LEGS = [
  ["...kk..kk...", "..kk....kk..", "..kk....kk..", ".dd......ddd"], ["....kkkk....", "....kkk.....", "....kk......", "....ddd....."],
  ["...kk..kk...", "...kk...kk..", "..kk.....kk.", "..dd.....ddd"], ["....kkkk....", ".....kk.....", ".....kk.....", ".....ddd...."],
  ["..kk...kk...", ".kk.....kk..", ".dd......dd.", "............"], [".kk......kk.", "kk........kk", "dd........dd", "............"], A_STAND, A_STAND,
];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 6: "..JJJJJJJJss", 7: "..JJJJJJJ..." }];
const ADULT = A_ARMS.map((a, i) => [...fr(A_TOP, a), ...A_LEGS[i]]);
const PEOPLE = { kidRed: [KID, { H: "a", W: "w", J: "r" }], kidGreen: [KID, { H: "y", W: "w", J: "e" }], neighbour: [ADULT, { C: "h", H: "a", J: "t" }] };
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const JUMP = 4, SLIP = 5, STAND = 6, STOOP = 7, K_REACH = 8, A_REACH = 7;
// Carried: a bundle of brushwood, 12 × 4; a long stick with a twist of dough at its end, 13 × 3.
const BUNDLE = ["a.b..a.b.a..", "bbaabbaabbab", "abbaabbaabba", ".a.b..b.a.b."];
const STICK = [".........qq..", "lllllllllqqqq", ".........qq.."];

// The twigs, 15 × 24: a glazed vase, budding twigs, five blown eggs on
// threads in painted colours.
const VASE = [".hhhhhhh.", "..hhhhh..", ".hhhhhhh.", "hhhhhhhhh", "hjhhhhhhh", "hjhhhhhhh", "hhhhhhhhh", ".hhhhhhh.", "..hhhhh.."];
const twigLine = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); return Array.from({ length: n + 1 }, (_, k) => [Math.round(x0 + ((x1 - x0) * k) / n), Math.round(y0 + ((y1 - y0) * k) / n), "b"]); };
const TWIG_TIPS = [[1, 2], [4, 0], [8, 0], [11, 1], [14, 4], [2, 7], [13, 8]];
const BUDS = [[1, 2], [4, 0], [8, 0], [11, 1], [14, 4], [2, 7], [13, 8], [3, 4], [10, 3], [6, 2]];
const BLOWN = [[2, 9, "r"], [5, 4, "u"], [9, 5, "y"], [11, 9, "p"], [6, 10, "v"]]; // each hangs 1 px under its thread
const TWIGS = dots(stamp(blank(15, 24), VASE, 3, 15), [
  ...TWIG_TIPS.flatMap(([x, y]) => twigLine(7, 15, x, y)), ...BUDS.map(([x, y]) => [x, y, "m"]),
  ...BLOWN.flatMap(([x, y, c]) => [[x + 1, y - 1, "w"], [x + 1, y, c], [x, y + 1, c], [x + 1, y + 1, c], [x + 2, y + 1, c], [x, y + 2, c], [x + 1, y + 2, "w"], [x + 2, y + 2, c], [x + 1, y + 3, c]]),
]);
// The pile of brushwood and pruned branches, 26 × 16: 0 a few sticks, 1 half, 2 full.
const PILE_H = [4, 9, 15];
const PILE = PILE_H.map((h) => Array.from({ length: 16 }, (_, y) => Array.from({ length: 26 }, (_, x) => {
  const r = ((y - (16 - h) + 1) / h) * 12.5 + 0.5, dx = Math.abs(x + 0.5 - 13);
  if (y === 16 - h - 1 && (x === 10 || x === 15)) return "a"; // branch ends over the top and the sides
  if (y >= 16 - h && dx > r && dx <= r + 2 && (x + y) % 4 === 0) return "a";
  if (y < 16 - h || dx > r) return ".";
  return (x + y) % 4 === 0 ? "a" : (x - y + 32) % 5 === 0 ? "l" : "b";
}).join("")));
const PILE_FULL = 2;
// The flames over the full pile, 26 × 16 (rows 12–15 clear: the pile's
// foot shows): 0–1 upright, 2–3 leaning in the wind, 4–5 low in the rain.
// Each pair is two shapes of one steady fire, never brighter in one.
function flameRows(heights, lean) {
  const g = blank(26, 16).map((r) => [...r]), rank = { ".": 0, f: 1, x: 2, z: 3 };
  const put = (x, y, ch) => { if (x >= 0 && x < 26 && y >= 0 && rank[ch] > rank[g[y][x]]) g[y][x] = ch; };
  for (let x = 4; x <= 21; x++) for (let y = 9; y <= 11; y++) put(x, y, y === 11 || x === 4 || x === 21 ? "f" : y === 10 && x > 6 && x < 19 ? "z" : "x");
  heights.forEach((h, i) => {
    const top = 11 - h;
    for (let y = top; y <= 10; y++) {
      const t = (y - top) / h, half = Math.round(0.3 + t * 2.4), cx = 5 + i * 4 + Math.round(lean * (1 - t) * 3);
      for (let x = cx - half; x <= cx + half; x++) put(x, y, Math.abs(x - cx) === half && half > 0 ? "f" : t > 0.5 && Math.abs(x - cx) < half ? "z" : "x");
    }
  });
  return g.map((r) => r.join(""));
}
const FLAME_UP = flameRows([5, 8, 10, 7, 4], 0), FLAME_LOW = flameRows([2, 4, 5, 3, 2], 0);
const FLAMES = [FLAME_UP, mirror(FLAME_UP), flameRows([4, 7, 9, 8, 5], 1), flameRows([5, 8, 9, 7, 4], 1), FLAME_LOW, mirror(FLAME_LOW)];
const FLAME_PAIR = { up: 0, wind: 2, low: 4 };
// The lamb cake, 16 × 9: a lying lamb of sponge dusted with sugar, on a plate; 0 whole, 1 cut (its back taken).
const LAMB = ["..........cc....", "..wwwwww.cwcc...", ".wwwwwwwwccckc..", ".cwwwwwwwccccc..", ".cccccccccccc...", ".ccccccccccc....", "..cccccccccc....", "iiiiiiiiiiiiiiii", ".iiiiiiiiiiiiii."];
const LAMBS = [LAMB, dots(LAMB, [1, 2, 3].flatMap((x) => [0, 1, 2, 3, 4, 5, 6].map((y) => [x, y, "."])).concat([1, 2, 3, 4, 5, 6].map((y) => [4, y, "q"])))];
const WHOLE = 0, CUT = 1;
const SPARK = ["z.", ".x"], SMOKE = [".ii.", "iiii", ".ii."];

const OS = (frames, o = {}) => ({ frames, pal: OS_PAL, ...o });
const snowOf = (frames) => OS(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, OS(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  bundle: OS([BUNDLE]), stick: OS([STICK]), twigs: OS([TWIGS]), pile: OS(PILE), pileSnow: OS(snowTop(PILE, { maxRow: 16 }), { ring: false }),
  flames: OS(FLAMES, { ring: false }), cake: OS(LAMBS), spark: OS([SPARK], { ring: false }), smoke: OS([SMOKE], { ring: false }),
};
const sprites = lazyArt(ART);
// The family's art, in this show's colours: dyed eggs (red and many colours), a wicker basket with a red ribbon.
const OS_EGGS = { style: "dyed" };
const OS_BASKET = { ribbon: "#d63a33" };
const OS_BASKET_AT = [12, 10]; // the basket at the child's front hand (px on its painted grid)
const KID_FRAMES = { walk: 4, jump: JUMP, slip: SLIP, stand: STAND, stoop: STOOP };
const EGGS_N = 6;

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen, kept on the card: pile (bundles put down),
// lit (the fire lit), hidden (every egg hidden), found (every egg found).
// → { day ("fri", "sat", "sun", "mon"), scene, pile (its frame, or null:
// none), lit, cake (its frame, or null), basket (the full basket on a
// card), eggs (the eggs on the cards), there (every egg hidden already) }
function plan(ctx, st = {}) {
  const lead = ctx.part === "lead", small = smallHours(ctx), ph = ctx.phase;
  const day = lead ? ((ctx.daysToDay || 1) >= 2 ? "fri" : "sat") : (ctx.dayIndex || 0) >= 1 ? "mon" : "sun";
  const none = { day, pile: null, lit: false, cake: null, basket: false, eggs: false, there: false };
  if (day === "fri") return { ...none, scene: "calm" };
  if (day === "sat") {
    if (small) return { ...none, scene: "calm" };
    if (!evening(ctx)) return { ...none, scene: "pile", pile: Math.min(PILE_FULL, st.pile || 0), lit: !!st.lit };
    const storm = ctx.family === "storm" || ctx.family === "exceptional";
    return { ...none, scene: storm ? "wait" : st.lit ? "bread" : "light", pile: PILE_FULL, lit: !!st.lit };
  }
  if (day === "sun") {
    if (small || ph === "dawn") return { ...none, scene: st.hidden ? "watch" : "hide", eggs: true };
    if (ph === "night") return { ...none, scene: "evening", eggs: true, there: true, cake: WHOLE };
    return { ...none, scene: st.found ? "basket" : "hunt", eggs: true, there: true, cake: WHOLE };
  }
  return { ...none, scene: ph === "night" ? "night" : "monday", cake: CUT, basket: true };
}
// Where the show's things stand (pure): the twigs in the top-right corner
// of the first upper card, the cake in the next free corner (top-right of
// the next card, else top-left of a wide one), the pile on the top of the
// widest card 180 px wide or more (another than the twigs' if it can).
function layout(cards) {
  const slots = [...cards.map((c) => ({ el: c.el, zone: "top-right" })), ...cards.filter((c) => c.width >= 200).map((c) => ({ el: c.el, zone: "top-left" }))];
  const wide = cards.filter((c) => c.width >= 180).sort((a, b) => b.width - a.width), pile = wide.find((c) => c.el !== cards[0].el) || wide[0];
  return { twigs: slots[0] || null, cake: slots[1] || null, pile: pile ? { el: pile.el, zone: "centre-top" } : null };
}

// ---- the scenery
const live = (d) => (d && !d.dead ? d : null);
// The flames' pair for the weather (wind, rain or neither).
const flamePair = (ctx) => (ctx && (ctx.family === "rain" || ctx.family === "storm") ? FLAME_PAIR.low : ctx && /windy/.test(ctx.condition || "") ? FLAME_PAIR.wind : FLAME_PAIR.up);
// One of the show's things in its place (made once per window): twigs, cake, pile.
// lit: a fire lit before (in an earlier window) burns from the start. The
// pile's box has GLOW_PAD px of room over it, so the visible part of the
// fire's glow stays inside the box (and under the keep-clear line, where
// the box is lowered onto a stand-in card).
const GLOW = 70, GLOW_PAD = 12;
function prop(run, id, f, lit = false) {
  const W = run.os, S = sprites(), sp = S[id], at = W.at && W.at[id], loops = new Map(), pad = id === "pile" ? GLOW_PAD : 0;
  if (W[id]) return live(W[id]);
  if (!at) return null;
  return (W[id] = run.decorate({
    id, zone: at.zone, at: 0.45, w: sp.w, h: sp.h + pad, inset: 14, sink: 2, data: { el: at.el, f, lit, pad },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, fire = id === "pile" && D.lit, F = S.flames, snow = id === "pile" && !D.lit && box.ctx && box.ctx.family === "snow";
      if (loops.has(box.card.el)) loops.get(box.card.el).cancel();
      box.el.innerHTML = (fire ? glowHtml(GLOW, sp.w / 2, pad + sp.h * 0.45) : "") + frameHtml(sp, D.f, 0, pad, { foot: true, style: "z-index:1", attrs: `data-os="${id}" data-frame="${D.f}"` })
        + (snow ? frameHtml(S.pileSnow, D.f, 0, pad, { style: "z-index:2" }) : "")
        + (fire ? frameHtml(F, flamePair(box.ctx), 2, pad + 2, { foot: true, style: "z-index:2", attrs: "data-flames" }) : "");
      if (fire) loops.set(box.card.el, run.loop(box.el.querySelector("[data-flames] img"), F.w, 1100, 2, flamePair(box.ctx)));
    },
    // it grows in from its foot, never above its box (a box lowered onto a stand-in card has its top on the keep-clear line)
    grow: (box) => run.fx(box.el, [{ transform: "scale(.85)", transformOrigin: "50% 100%", opacity: 0 }, { transform: "scale(1)", transformOrigin: "50% 100%", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// A thing's frame changed and redrawn, with a soft dip when it was on view.
function setProp(run, d, f) {
  if (!live(d) || d.data.f === f) return;
  d.data.f = f;
  DECOR.redraw(d);
  if (d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.3, offset: 0 }], { duration: 300, easing: "ease-out" });
}
// The fire lit: the flames and their glow grow in over two seconds and stay.
function lightUp(run, d) {
  if (!live(d) || d.data.lit) return;
  d.data.lit = true;
  DECOR.redraw(d);
  const box = firstBox(d);
  if (box) box.el.querySelectorAll("[data-flames], .glow").forEach((el) => run.fx(el, [{ opacity: 0, transform: "scaleY(.3)" }, { opacity: 1, transform: "scaleY(1)" }], { duration: 2000, easing: "ease-out", fill: "backwards" }));
}
// The window's eggs, on the spots this date keeps (eggSpotsKept: made again
// from the cards of this window, each keeping what happened to it), none
// beside the corner things (the twigs, the cake). there: every egg hidden
// already, also in a window that opened before they all were (from dawn
// into the morning: those still in the pannier are there now).
function eggsFor(run, D, there) {
  const W = run.os;
  if (W.eggs) {
    const d = live(W.eggs);
    if (d && there) d.data.spots.forEach((s) => { if (s.frame < 0 && !s.found) eggSet(run, d, s, s.egg); });
    return d;
  }
  const cards = upperCards(DECOR.forDecor(run.owner), 80);
  const avoid = [W.at.twigs, W.at.cake].filter(Boolean).map((s) => (s.zone === "top-left" ? { el: s.el, from: 0, to: 0.42 } : { el: s.el, from: 0.58, to: 1 }));
  D.spots = eggSpotsKept(D.spots, cards, EGGS_N, { there, avoid, egg: (i) => i % EGGS_N });
  return (W.eggs = eggsOn(run, D.spots, { sprite: eggArt(OS_EGGS), hidden: true }));
}
function scenery(run, ctx, p, D) {
  const W = run.os;
  W.at = W.at || layout(upperCards(DECOR.forDecor(run.owner), 100, 0.8));
  prop(run, "twigs", 0);
  if (p.pile != null) {
    const d = prop(run, "pile", p.pile, p.lit);
    if (live(d) && d.data.f < p.pile) setProp(run, d, p.pile);
    if (p.lit) lightUp(run, d);
  }
  if (p.cake != null) setProp(run, prop(run, "cake", p.cake), p.cake);
  if (p.eggs) eggsFor(run, D, p.there);
  if (p.basket) W.basket = basketOn(run, { ...OS_BASKET, fill: BASKET_FULL, avoid: [W.at.twigs, W.at.cake].filter(Boolean).map((s) => s.el) }) || basketOn(run, { ...OS_BASKET, fill: BASKET_FULL, at: 0.25, card: W.at.cake && W.at.cake.el });
}
// What the date's eggs have seen (st.hidden: every egg there or found, a
// found one keeping its frame; st.found).
const eggState = (D) => { const s = D.spots || []; return { hidden: s.length > 0 && s.every((x) => x.frame >= 0), found: s.length > 0 && s.every((x) => x.found) }; };

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, neighbour: { umbrella: [4, -16], mouth: [6, 10], glow: 80 } };
const fitOf = (who) => (who === "neighbour" ? FIT.neighbour : FIT.kid);
const dress = (run, el, look, who) => { const f = fitOf(who); LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: sprites()[`${who}Snow`] }, glow: f.glow, mouth: f.mouth }); };
// What they carry: the bundle in front, the stick from the front hand.
const HOLD = { neighbour: { bundle: [14, 14], stick: [22, 9] }, kid: { bundle: [10, 12], stick: [18, 9] } };
const carry = (run, a, who, what) => run.wear(a.el, sprites()[what], ...HOLD[who === "neighbour" ? "neighbour" : "kid"][what], what);
const kidOf = (side) => (side > 0 ? "kidRed" : "kidGreen");
const see = (D, mark, v = true) => { D.st = { ...D.st, [mark]: v }; };
// A scene at the pile: the cast drops onto its card from either end, walks
// to its place beside the pile (the neighbour on the left, the child on the
// right, facing it), plays beat(C, [actors], at), and walks off the way it
// came. Without the pile's card: beat(C, null) and a stroll along the bottom.
async function atPile(run, ctx, who, beat) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), box = live(run.os.pile) && firstBox(run.os.pile);
  const c = box && DECOR.forPass(run.owner).find((k) => k.el === box.card.el && k.room >= S.neighbour.h);
  const leg = c ? { c, x0: c.l + 20, x1: c.r - 20, y: c.top - (c.cap ? 2 : 0) } : null;
  return castPass(run, { side: run.osSide, legs: leg ? [leg] : null, speed: 54, stand: STAND }, async (C, L) => {
    const cast = who.map((w) => C.actor(S[w], w === "neighbour" ? "neighbour" : "child", { dress: (el) => dress(run, el, look, w) }));
    if (!L) {
      if (!(await beat(C, null))) return;
      await Promise.all(cast.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, run.osSide, 7000))));
      return;
    }
    // the neighbour (first) on the pile's left, the child on its right
    const at = cast.map((a, i) => {
      const left = i === 0, d = left ? 1 : -1, x = left ? box.x - 26 : box.x + box.w + 24;
      return { a, d, from: left ? leg.x0 : leg.x1, x: Math.max(c.l + 12, Math.min(c.r - 12, x)) };
    });
    const go = await Promise.all(at.map((p, i) => C.wait(i * 700).then((ok) => ok && C.drop(p.a, leg, p.from, p.d)).then((ok) => ok && C.walk(p.a, leg, p.x)).then((ok) => ok && (C.pose(p.a, STAND, p.d), true))));
    if (!go.every(Boolean) || !(await beat(C, at))) return;
    await Promise.all(at.map((p, i) => C.wait(i * 400).then((ok) => ok && C.walk(p.a, leg, p.from)).then((ok) => ok && C.exit(p.a, -p.d))));
  });
}
// Sparks drifting up from the fire, slowly; grey smoke in the rain.
function embers(run, d, ctx, n) {
  const box = live(d) && firstBox(d), S = sprites(), wet = ctx.family === "rain" || ctx.family === "storm";
  if (!box) return;
  for (let k = 0; k < n; k++) rise(run, box.el, wet ? S.smoke : S.spark, box.w * (0.3 + 0.4 * Math.random()), box.data.pad + (box.h - box.data.pad) * 0.3, { up: wet ? 26 : 34, ms: 2400, delay: k * 700 });
}

// ---- the scenes
// Good Friday, and the small hours before the fire: nothing moves.
async function calm(run) {
  await run.sleep(9000);
}
// Holy Saturday by day: the neighbour and the child each bring a bundle; the pile grows with each.
async function pile(run, ctx, p, D) {
  const d = run.os.pile, put = () => {
    see(D, "pile", (D.st.pile || 0) + 1);
    setProp(run, d, Math.min(PILE_FULL, D.st.pile));
    const box = live(d) && firstBox(d);
    if (box) puff(run, box.x + box.w / 2, box.y + box.data.pad + (box.h - box.data.pad) / 2, { parent: d.g, n: 5, spread: 18, colour: "#c99a63" });
  };
  await atPile(run, ctx, ["neighbour", kidOf(run.osSide)], async (C, at) => {
    if (!at) { put(); put(); return true; }
    at.forEach((q, i) => carry(run, q.a, i ? "kid" : "neighbour", "bundle"));
    for (const [i, q] of at.entries()) {
      if (!(await C.hold([[q.a, i ? K_REACH : A_REACH, q.d]], 700))) return false;
      q.a.el.querySelector('[data-look="bundle"]').remove();
      put();
      if (!(await C.hold([[q.a, STAND, q.d]], 500))) return false;
    }
    return C.hold(at.map((q) => [q.a, STAND, q.d]), 900);
  });
  await run.sleep(1400);
}
// Dusk: the neighbour lights the full pile, steps back and watches it burn.
async function light(run, ctx, p, D) {
  const d = run.os.pile, lit = () => { see(D, "lit"); lightUp(run, d); };
  await atPile(run, ctx, ["neighbour"], async (C, at) => {
    if (!at) { lit(); return true; }
    const [q] = at;
    if (!(await C.hold([[q.a, A_REACH, q.d]], 1200))) return false;
    lit();
    if (!(await C.hold([[q.a, A_REACH, q.d]], 800)) || !(await C.walk(q.a, null, q.a.x - q.d * 14))) return false;
    embers(run, d, ctx, 3);
    return C.hold([[q.a, STAND, q.d]], 3000);
  });
  await run.sleep(1400);
}
// The fire burns: the neighbour and the child hold bread on sticks over it.
async function bread(run, ctx) {
  const d = run.os.pile;
  await atPile(run, ctx, ["neighbour", kidOf(run.osSide)], async (C, at) => {
    if (!at) return C.wait(1200);
    at.forEach((q, i) => carry(run, q.a, i ? "kid" : "neighbour", "stick"));
    embers(run, d, ctx, 5);
    if (!(await C.hold(at.map((q, i) => [q.a, i ? K_REACH : A_REACH, q.d]), 4200))) return false;
    at.forEach((q) => q.a.el.querySelector('[data-look="stick"]').remove());
    return C.hold(at.map((q) => [q.a, STAND, q.d]), 700);
  });
  await run.sleep(1400);
}
// A storm: the neighbour walks to the pile under an umbrella, looks, and goes (it is not lit tonight).
async function wait(run, ctx) {
  await atPile(run, ctx, ["neighbour"], async (C, at) => (at ? C.hold([[at[0].a, STAND, at[0].d]], 2200) : C.wait(1200)));
  await run.sleep(1400);
}
// Easter Sunday before it is light: the hare hides eggs from its pannier.
async function hide(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const left = (D.spots || []).filter((s) => s.frame < 0).length;
  await harePass(run, ctx, { side: run.osSide, hide: run.os.eggs, n: 3, pannier: basketArt(OS_BASKET).basket, fill: Math.min(BASKET_FULL, left) });
  await run.sleep(1400);
}
// The hare hops past, sniffs and rests (all hidden; the evening; Monday night); with a basket: it sniffs at it.
async function hare(run, ctx) {
  if (!(await run.settle(1500))) return;
  const b = live(run.os.basket), box = b && firstBox(b);
  await harePass(run, ctx, { side: run.osSide, stops: box ? [{ el: b.data.el, x: box.x + box.w / 2 }] : null, onStop: (st, a, C) => C.wait(1200) });
  await run.sleep(1400);
}
// A child with a basket hunts the hidden eggs; all found, a child walks past with the full basket.
async function hunt(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), who = kidOf(run.osSide), f = fitOf(who), found = (D.spots || []).filter((s) => s.found).length;
  await eggHunt(run, ctx, {
    eggs: p.scene === "hunt" ? run.os.eggs : null, sprite: S[who], name: "child", side: run.osSide, frames: KID_FRAMES,
    wear: { umbrella: f.umbrella, glow: f.glow, mouth: f.mouth, strips: { snow: S[`${who}Snow`] } },
    basket: basketArt(OS_BASKET).basket, basketAt: OS_BASKET_AT, fill: p.scene === "hunt" ? Math.min(BASKET_FULL, found) : BASKET_FULL,
  });
  await run.sleep(1400);
}
// Easter Monday by day: a child walks past with the full basket, then the hare hops by.
async function monday(run, ctx, p, D) {
  await hunt(run, ctx, { scene: "basket" }, D);
  await hare(run, ctx);
}
const SCENES = { calm, pile, light, bread, wait, hide, watch: hare, evening: hare, night: hare, hunt, basket: hunt, monday };

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh); each mark is set the moment it happens.
function dateState(run) {
  const o = run.owner, had = o.osDate;
  return had && had.day === run.day ? had : (o.osDate = { day: run.day, st: {}, spots: null });
}
async function ostern(run, ctx) {
  run.os = run.os || {};
  run.osSide = -(run.osSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, { ...D.st, ...eggState(D) });
  scenery(run, ctx, p, D);
  await SCENES[p.scene](run, ctx, p, D);
}

defineSeason({
  id: "ostern-de",
  name: "Ostern",
  since: "0.2.8",
  about: "At German Easter a hare is said to hide painted eggs in the garden for the children to hunt. Fires of pruned branches are lit on the evening before.",
  cultures: ["germany"],
  date: DATE.westernEaster(0, 2),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play: ostern,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the twigs", id: "twigs", min: 1 },
  },
  internals: {
    ART, OS_PAL, PEOPLE, KID, ADULT, BUNDLE, STICK, TWIGS, PILE, PILE_FULL, FLAMES, FLAME_PAIR, LAMBS, WHOLE, CUT, OS_EGGS, OS_BASKET, OS_BASKET_AT, KID_FRAMES, EGGS_N,
    JUMP, SLIP, STAND, STOOP, K_REACH, A_REACH, plan, layout, flamePair, people, sprites, eggsFor, eggState, dateState,
  },
});
} // end of the show's own code
}
