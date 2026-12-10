// Skyfolk 0.3.0, show file "pasen-nl": built from src/seasons/pasen-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "pasen-nl";
export const helpers = ["eggs"];
export default function (K) {
"use strict";
const { $, BASKET_FULL, DATE, DECOR, LOOKS, PAL, basketArt, basketOn, blank, breath, cast, castPass, defineSeason, dots, eggArt, eggFrame, eggHunt, eggSet, eggSpotsKept, eggsOn, evening, firstBox, follow, fr, frameHtml, grid, harePass, lazyArt, line, out, paint, px, smallHours, snowTop, stamp, sweat, upperCards, westernEaster } = K;
{ // the show's own code
// pasen-nl: Pasen, Easter in the Netherlands, Good Friday to Easter Monday (Good Friday: calm, only a branch in a jug hung with painted eggs; Holy Saturday: a parent and a child sit at the kitchen table and paint the eggs in their egg cups, one at a time; Easter Sunday: a plain hare leaves painted and chocolate eggs half behind the cards before it is light, the Easter loaf is sliced for breakfast, a child with a basket hunts the eggs; Easter Monday: the sliced loaf and the full basket, a child walks past with it, the hare hops by)
//
// A household story; every card is a room or a garden. Only what the
// sources record (their ids in the show's research notes): Easter Sunday
// and Monday the two official days, Monday an extra day off (s1, s59); a
// branch in a vase hung with eggs (s33); eggs painted at the kitchen table
// with a brush, in egg cups, on Saturday (s33); a hare leaving eggs behind
// at dawn and slipping away (s33, s59); children searching for hidden
// painted and chocolate eggs with a basket (s33, s59); a spiced Easter
// loaf sliced for breakfast with a bread knife (s60). The show's own, not
// the sources': who sits at the table, and the painting going on into the
// evening; the hare coming in the small hours too, before it is light (so
// a polar night keeps its hare), and passing again on Sunday evening and
// on Monday. No pannier on the hare and no ribbon on the basket: neither
// is recorded here. Nothing religious is drawn (none is in the plan's
// row); no Easter fire (a regional show of its own), no Palm Sunday stick
// (its own entry), no brand, no text, no greeting. Good Friday stays calm.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   Good Friday: calm in every phase: the branch, nobody.
//   Holy Saturday: calm in the small hours; from dawn to the evening the
//     parent and the child sit at the two ends of the table and paint the
//     white eggs in their cups in turn, one at a time, two a sequence (the
//     painting spread over the day); all four painted,
//     the two come and stand at the table to look at them.
//   Easter Sunday: in the small hours and at dawn the hare hops over the
//     cards and leaves eggs half behind them (the four painted, two in
//     foil), three a pass; all hidden, it hops past, sniffs and rests. In
//     the morning the parent slices the loaf on the table (once), then a
//     child with a basket hunts the eggs, from the morning to dusk (by
//     sight by day, by the glint at dusk, coming upon them in fog), the two
//     children a pass each; all found, a child walks past with the full
//     basket. In the evening the hare hops past and the eggs not found glint.
//   Easter Monday: the sliced loaf and the full basket on the cards; by day
//     a child walks past with the basket, then the hare hops by and sniffs
//     at the basket; at night the hare hops past and rests.
// The date keeps what it has seen (each egg painted, the loaf cut, each egg
// hidden or found), marked the moment it happens: nothing goes back.
// Weather: LOOKS on the people (umbrellas in rain and storm, snow on heads,
// lantern glow at night and in fog, a hurry in storms, breath in a frost,
// sweat in the heat; one slip on ice on the hunt's walks over the cards);
// the hare and the eggs as the eggs family has them (snow on its back,
// ears in the wind, one slip on ice, more of an egg over the edge in snow).
// The branch, the table and the loaf are indoors and do not change; the
// two at the table are indoors too (no umbrella, no snow on the head, no
// hurry or breath; their glow at night only).

// ---- art
const PS_PAL = {
  ...PAL,
  h: "#c98a5a", j: "#3f6f9f", m: "#8cc152", t: "#dcbf8e", c: "#b8742f", q: "#f1d9a2", i: "#c9ced4", x: "#3c8c8c", f: "#e3c27a", z: "#4a4f63",
}; // h jug glaze, j its band, m buds, t table top, c crust, q crumb, i blade, x teal jumper, f fair hair, z trousers
// Template capitals → palette letters ({ J: "y", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 13, facing right: H hair, J jumper, L trousers, B shoes.
// Frames: walk 0–3, jump 4, slip 5, stand 6, stoop 7 (a hand down to an
// egg), sit 8 (on a stool, an arm out to the table).
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hssssk..", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const K_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["....LLL...", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], K_STAND, K_STAND,
];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.JJJJJJ.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 6: "..JJJJJJJ.", 7: "..JJJJJJ.s", 8: "...JJJJ..s" }];
const K_SIT = [".".repeat(10), ...K_TOP.slice(0, 5), "..JJJJJJ..", "..JJJJJJss", "..JJJJJJ..", "..LLLLLL..", "..LLLLLLL.", ".......LL.", ".......BB."];
const KID = [...K_ARMS.map((a, i) => [...fr(K_TOP, a), ...K_LEGS[i]]), K_SIT];
// The parent, 12 × 16: H hair, J jumper, L trousers, B shoes. Frames: walk
// 0–3, jump 4, slip 5, stand 6, reach 7 (the front arm out), sit 8.
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...LLLLLL..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"], A_STAND, A_STAND,
];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 6: "..JJJJJJJJss", 7: "..JJJJJJJ..." }];
const A_SIT = [...blank(12, 3), ...A_TOP.slice(0, 5), "...JJJJJJ...", "..JJJJJJJJss", "..JJJJJJJJ..", "...JJJJJJ...", "...LLLLLL...", "...LLLLLLLL.", ".........LL.", ".........BB."];
const ADULT = [...A_ARMS.map((a, i) => [...fr(A_TOP, a), ...A_LEGS[i]]), A_SIT];
const PEOPLE = { kidYellow: [KID, { H: "f", J: "y", L: "u", B: "k" }], kidBlue: [KID, { H: "o", J: "v", L: "z", B: "k" }], parent: [ADULT, { H: "a", J: "x", L: "z", B: "k" }] };
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const JUMP = 4, SLIP = 5, STAND = 6, STOOP = 7, K_SIT_F = 8, A_REACH = 7, A_SIT_F = 8;
// Held: a paint brush, 6 × 2 (its tip wet with red); the bread knife, 9 × 2.
const BRUSH = ["....rr", "bbbbrr"];
const KNIFE = ["...iiiiii", "aaaiiiiii"];

// The branch, 14 × 24: an earthenware jug with a handle, bare branches with
// a few green buds, four small painted eggs hanging on threads.
const JUG = ["..hhhhh...", "...hhh....", "..hhhhhhh.", ".hhhhhhh.h", ".hjjjjjh.h", ".hhhhhhhhh", ".hhhhhhh..", "..hhhhh..."];
const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); return Array.from({ length: n + 1 }, (_, k) => [Math.round(x0 + ((x1 - x0) * k) / n), Math.round(y0 + ((y1 - y0) * k) / n), "b"]); };
const TIPS = [[1, 3], [3, 0], [7, 1], [10, 0], [13, 4], [2, 9], [12, 9]];
const BUDS = [...TIPS, [4, 4], [9, 3], [6, 6]];
const HUNG = [[2, 10, "r"], [5, 5, "u"], [9, 5, "y"], [11, 10, "e"]]; // each under its thread
const BRANCH = dots(stamp(blank(14, 24), JUG, 2, 16), [
  ...TIPS.flatMap(([x, y]) => line(6, 16, x, y)), ...BUDS.map(([x, y]) => [x, y, "m"]),
  ...HUNG.flatMap(([x, y, c]) => [[x, y - 1, "w"], [x, y, c], [x + 1, y, c], [x, y + 1, "w"], [x + 1, y + 1, c], [x, y + 2, c], [x + 1, y + 2, c]]),
]);
// The kitchen table, 36 × 16, a stool at each end (seat row 13): 0 four egg
// cups on its top (the eggs are the family's, drawn in them), 1 the Easter
// loaf on a board, 2 the loaf sliced, three slices and the knife beside it.
const CUPS_X = [10, 15, 20, 25];
const CUP = ["yyyy", ".yy.", "yyyy"];
const STOOL = ["aaaaa", "a...a", "a...a"];
const TABLE_BASE = dots(stamp(stamp(stamp(blank(36, 16), ["t".repeat(24), "b".repeat(24)], 6, 9), STOOL, 0, 13), STOOL, 31, 13), [7, 28].flatMap((x) => [11, 12, 13, 14, 15].map((y) => [x, y, "b"])));
const LOAF = ["..cccccccccc..", ".ccqcccqcccqc.", "cccccccccccccc", "cccccccccccccc"];
const LOAF_CUT = ["..cccccc.......", ".ccqcccqq......", "ccccccbqq.cqc..", "cccccccqqccqqcc"];
const BOARD = "l".repeat(16);
const TABLE = [
  CUPS_X.reduce((g, x) => stamp(g, CUP, x, 6), TABLE_BASE),
  stamp(stamp(TABLE_BASE, LOAF, 11, 4), [BOARD], 10, 8),
  dots(stamp(stamp(TABLE_BASE, LOAF_CUT, 11, 4), [BOARD], 10, 8), [22, 23, 24, 25, 26, 27, 28, 29, 30].map((x) => [x, 8, x < 28 ? "i" : "a"])),
];
const CUPS = 0, LOAF_WHOLE = 1, LOAF_SLICED = 2;
const EGG_CUPS = CUPS_X.length;

const PS = (frames, o = {}) => ({ frames, pal: PS_PAL, ...o });
const snowOf = (frames) => PS(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, PS(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  brush: PS([BRUSH]), knife: PS([KNIFE]), branch: PS([BRANCH]), table: PS(TABLE),
};
const sprites = lazyArt(ART);
// The family's art in this show's colours: the four eggs painted at the
// table (a base and a pattern colour) and two chocolate eggs in plain foil;
// white eggs before they are painted; a plain wicker basket, no ribbon.
const PS_COLOURS = [["#f6efe0", "#c4302b"], ["#2d5ea8", "#f6efe0"], ["#f2c443", "#3f9a4a"], ["#c4302b", "#f2c443"], "#e8b83a", "#c8322e"];
const PS_EGGS = { style: "painted", colours: PS_COLOURS, pattern: ["zigzag", "dots", "band", "zigzag", "foil", "foil"] };
const PS_SMALL = { ...PS_EGGS, size: "small" };
const PS_WHITE = { style: "painted", colours: ["#f4f1ea"], pattern: "plain", size: "small" };
const PS_BASKET = { ribbon: null, eggs: PS_COLOURS };
const PS_BASKET_AT = [12, 10]; // the basket at the child's front hand (px on its painted grid)
const KID_FRAMES = { walk: 4, jump: JUMP, slip: SLIP, stand: STAND, stoop: STOOP };
const EGGS_N = 6;

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen, kept on the card: painted (eggs painted at
// the table), sliced (the loaf cut), hidden (every egg hidden), found
// (every egg found). → { day ("fri", "sat", "sun", "mon"), scene, table
// (its frame, or null: none), painted, eggs (the eggs on the cards), there
// (every egg there already), basket (the full basket on a card) }
function plan(ctx, st = {}) {
  const lead = ctx.part === "lead", small = smallHours(ctx), ph = ctx.phase;
  const day = lead ? ((ctx.daysToDay || 1) >= 2 ? "fri" : "sat") : (ctx.dayIndex || 0) >= 1 ? "mon" : "sun";
  const none = { day, table: null, painted: 0, eggs: false, there: false, basket: false };
  if (day === "fri") return { ...none, scene: "calm" };
  if (day === "sat") {
    if (small) return { ...none, scene: "calm" };
    const painted = Math.min(EGG_CUPS, st.painted || 0);
    return { ...none, scene: painted >= EGG_CUPS ? "dry" : "paint", table: CUPS, painted };
  }
  if (day === "sun") {
    if (small || ph === "dawn") return { ...none, scene: st.hidden ? "watch" : "hide", eggs: true };
    const sun = { ...none, eggs: true, there: true, table: LOAF_SLICED };
    if (ph === "night") return { ...sun, scene: "evening" };
    if (ph === "morning" && !st.sliced) return { ...sun, scene: "breakfast", table: LOAF_WHOLE };
    return { ...sun, scene: st.found ? "basket" : "hunt" };
  }
  return { ...none, scene: ph === "night" ? "night" : "monday", table: LOAF_SLICED, basket: true };
}
// Where the show's things stand (pure): the branch in the top-right corner
// of the first upper card, the table in the middle of the widest card 180
// px wide or more (another than the branch's if it can).
function layout(cards) {
  const wide = cards.filter((c) => c.width >= 180).sort((a, b) => b.width - a.width), t = wide.find((c) => c.el !== cards[0].el) || wide[0];
  return { branch: cards[0] ? { el: cards[0].el, zone: "top-right" } : null, table: t ? { el: t.el, zone: "centre-top" } : null };
}

// ---- the scenery
const live = (d) => (d && !d.dead ? d : null);
// The eggs in the cups: x on the table's painted grid (px), and y.
const cupAt = (k) => [2 * CUPS_X[k], 2];
function tableHtml(D) {
  const S = sprites(), T = S.table;
  let h = frameHtml(T, D.f, 0, 0, { foot: true, attrs: `data-ps="table" data-frame="${D.f}" data-painted="${D.painted}"` });
  if (D.f === CUPS) {
    const P = eggArt(PS_SMALL), W = eggArt(PS_WHITE);
    CUPS_X.forEach((_, k) => { const [x, y] = cupAt(k), on = k < D.painted; h += frameHtml(on ? P : W, on ? eggFrame(P, k) : 0, x, y, { foot: true, attrs: `data-cup="${k}"` }); });
  }
  return h;
}
// One of the show's things in its place (made once per window): the branch, the table.
function prop(run, id, f, painted = 0) {
  const W = run.ps, S = sprites(), sp = S[id], at = W.at && W.at[id];
  if (W[id]) return live(W[id]);
  if (!at) return null;
  return (W[id] = run.decorate({
    id, zone: at.zone, at: 0.5, w: sp.w, h: sp.h, inset: 14, sink: 2, data: { el: at.el, f, painted },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { box.el.innerHTML = id === "table" ? tableHtml(box.data) : frameHtml(sp, 0, 0, 0, { foot: true, attrs: `data-ps="${id}"` }); },
    // it grows in from its foot, never above its box (a box lowered onto a stand-in card has its top on the keep-clear line)
    grow: (box) => { box.el.style.transformOrigin = "50% 100%"; run.fx(box.el, [{ transform: "scale(.85)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 500, easing: "ease-out" }); },
  }));
}
// The table to frame f with n eggs painted; a new egg painted gets a small squash, a new frame a soft dip.
function setTable(run, d, f, n) {
  if (!live(d) || (d.data.f === f && d.data.painted === n)) return;
  const newFrame = d.data.f !== f, was = d.data.painted;
  Object.assign(d.data, { f, painted: n });
  DECOR.redraw(d);
  const box = firstBox(d);
  if (!box) return;
  if (newFrame) run.fx(d.g, [{ opacity: 0.6, offset: 0 }], { duration: 400, easing: "ease-out" });
  else for (let k = was; k < n; k++) { const e = box.el.querySelector(`[data-cup="${k}"]`); if (e) run.fx(e, [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.85)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" }); }
}
// The window's eggs, on the spots this date keeps (eggSpotsKept), none
// beside the branch or the table. there: every egg there already, also in
// a window that opened before they all were hidden.
function eggsFor(run, D, there) {
  const W = run.ps;
  if (W.eggs) {
    const d = live(W.eggs);
    if (d && there) d.data.spots.forEach((s) => { if (s.frame < 0 && !s.found) eggSet(run, d, s, s.egg); });
    return d;
  }
  const cards = upperCards(DECOR.forDecor(run.owner), 80), at = W.at || {};
  const avoid = [at.branch && { el: at.branch.el, from: 0.58, to: 1 }, at.table && { el: at.table.el, from: 0.28, to: 0.72 }].filter(Boolean);
  D.spots = eggSpotsKept(D.spots, cards, EGGS_N, { there, avoid, egg: (i) => i % EGGS_N });
  return (W.eggs = eggsOn(run, D.spots, { sprite: eggArt(PS_EGGS), hidden: true }));
}
function scenery(run, ctx, p, D) {
  const W = run.ps;
  W.at = W.at || layout(upperCards(DECOR.forDecor(run.owner), 100, 0.8));
  prop(run, "branch", 0);
  if (p.table != null) setTable(run, prop(run, "table", p.table, p.painted), p.table, p.painted);
  if (p.eggs) eggsFor(run, D, p.there);
  if (p.basket) {
    const not = [W.at.branch, W.at.table].filter(Boolean).map((s) => s.el);
    W.basket = basketOn(run, { ...PS_BASKET, fill: BASKET_FULL, avoid: not }) || basketOn(run, { ...PS_BASKET, fill: BASKET_FULL, at: 0.12, card: W.at.table && W.at.table.el });
  }
}
// What the date's eggs have seen (hidden: every egg there or found; found).
const eggState = (D) => { const s = D.spots || []; return { hidden: s.length > 0 && s.every((x) => x.frame >= 0), found: s.length > 0 && s.every((x) => x.found) }; };

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, parent: { umbrella: [4, -16], mouth: [6, 10], glow: 80 } };
const fitOf = (who) => (who === "parent" ? FIT.parent : FIT.kid);
const dress = (run, el, look, who) => { const f = fitOf(who); LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: sprites()[`${who}Snow`] }, glow: f.glow, mouth: f.mouth }); };
// What they hold: the brush and the knife at the front hand.
const HOLD = { parent: { brush: [22, 14], knife: [22, 12] }, kid: { brush: [18, 14] } };
const hold = (run, a, who, what) => run.wear(a.el, sprites()[what], ...HOLD[who === "parent" ? "parent" : "kid"][what], what);
const drop = (a, what) => { const e = a.el.querySelector(`[data-look="${what}"]`); if (e) e.remove(); };
const kidOf = (side) => (side > 0 ? "kidYellow" : "kidBlue");
const see = (D, mark, v = true) => { D.st = { ...D.st, [mark]: v }; };
// A scene at the table: the cast drops onto its card from either end and
// walks to its end of the table (the first on the left, the second on the
// right, facing it: on its stool when sit, else just outside it), plays
// beat(C, [{ a, d, who }]), and walks off the way it came. Without the
// table's card, or room over it for them: beat(C, null) and a stroll along
// the bottom. The table's card is the room: they are indoors (no umbrella,
// no snow on the head; LOOKS.of's indoor).
const SEAT = 12, BESIDE = 16;
async function atTable(run, ctx, who, sit, beat) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx, { indoor: true }), box = live(run.ps.table) && firstBox(run.ps.table);
  const room = S.parent.h + 4, c = box && DECOR.forPass(run.owner).find((k) => k.el === box.card.el && k.room >= room);
  const leg = c ? { c, x0: c.l + 20, x1: c.r - 20, y: c.top - (c.cap ? 2 : 0) } : null;
  return castPass(run, { side: run.psSide, legs: leg ? [leg] : null, speed: 54, stand: STAND }, async (C, L) => {
    const lk = L ? look : LOOKS.of(ctx); // the stroll along the bottom is out of doors
    const cast = who.map((w) => C.actor(S[w], w === "parent" ? "parent" : "child", { dress: (el) => dress(run, el, lk, w) }));
    if (!L) {
      if (!(await beat(C, null))) return;
      await Promise.all(cast.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, run.psSide, 7000))));
      return;
    }
    const at = cast.map((a, i) => {
      const left = i === 0, d = left ? 1 : -1, x = left ? box.x + (sit ? SEAT : -BESIDE) : box.x + box.w - (sit ? SEAT : -BESIDE);
      return { a, d, who: who[i], from: left ? leg.x0 : leg.x1, x: Math.max(c.l + 10, Math.min(c.r - 10, x)) };
    });
    const go = await Promise.all(at.map((q, i) => C.wait(i * 700).then((ok) => ok && C.drop(q.a, leg, q.from, q.d)).then((ok) => ok && C.walk(q.a, leg, q.x)).then((ok) => ok && (C.pose(q.a, STAND, q.d), true))));
    if (!go.every(Boolean) || !(await beat(C, at))) return;
    await Promise.all(at.map((q, i) => C.wait(i * 400).then((ok) => ok && C.walk(q.a, leg, q.from)).then((ok) => ok && C.exit(q.a, -q.d))));
  });
}
const sitOf = (q) => (q.who === "parent" ? A_SIT_F : K_SIT_F);

// ---- the scenes
// Good Friday, and Saturday's small hours: nothing moves.
async function calm(run) {
  await run.sleep(9000);
}
// Holy Saturday: the parent and the child sit at the table and paint the eggs in turn, one at a time, two a sequence.
const PAINT_N = 2;
async function painting(run, ctx, p, D) {
  const d = run.ps.table, one = () => {
    const n = Math.min(EGG_CUPS, (D.st.painted || 0) + 1);
    see(D, "painted", n);
    setTable(run, d, CUPS, n);
  };
  await atTable(run, ctx, ["parent", kidOf(run.psSide)], true, async (C, at) => {
    if (!at) { while ((D.st.painted || 0) < EGG_CUPS) one(); return true; }
    if (!(await C.hold(at.map((q) => [q.a, sitOf(q), q.d]), 500))) return false;
    at.forEach((q) => hold(run, q.a, q.who, "brush"));
    for (let k = 0; k < PAINT_N && (D.st.painted || 0) < EGG_CUPS; k++) {
      const q = at[k % at.length], b = q.a.el.querySelector('[data-look="brush"]');
      if (b) run.fx(b, [{ transform: "translate(0,0)" }, { transform: "translate(2px,-2px)" }, { transform: "translate(0,0)" }, { transform: "translate(2px,2px)" }, { transform: "translate(0,0)" }], { duration: 700, iterations: 2 });
      if (!(await C.hold(at.map((r) => [r.a, sitOf(r), r.d]), 1500))) return false;
      one();
      if (!(await C.wait(500))) return false;
    }
    if (!(await C.hold(at.map((q) => [q.a, sitOf(q), q.d]), 1200))) return false;
    at.forEach((q) => drop(q.a, "brush"));
    return C.hold(at.map((q) => [q.a, STAND, q.d]), 500);
  });
  await run.sleep(1400);
}
// All painted: the two stand at the table and look at the eggs drying.
async function dry(run, ctx) {
  await atTable(run, ctx, ["parent", kidOf(run.psSide)], false, async (C, at) => (at ? C.hold(at.map((q) => [q.a, STAND, q.d]), 2600) : C.wait(1200)));
  await run.sleep(1400);
}
// Easter Sunday before it is light: the hare leaves the eggs, three a pass.
async function hide(run, ctx) {
  if (!(await run.settle(1500))) return;
  await harePass(run, ctx, { side: run.psSide, hide: run.ps.eggs, n: 3 });
  await run.sleep(1400);
}
// The hare hops past, sniffs and rests (all hidden; the evening; Monday); with a basket: it sniffs at it.
async function hare(run, ctx) {
  if (!(await run.settle(1500))) return;
  const b = live(run.ps.basket), box = b && firstBox(b);
  await harePass(run, ctx, { side: run.psSide, stops: box ? [{ el: b.data.el, x: box.x + box.w / 2 }] : null, onStop: (st, a, C) => C.wait(1200) });
  await run.sleep(1400);
}
// A child with a basket hunts the hidden eggs (the scene "hunt", and after
// the breakfast); else ("basket": all found; Monday) a child walks past
// with the full basket.
async function hunt(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), who = kidOf(run.psSide), f = fitOf(who), found = (D.spots || []).filter((s) => s.found).length, on = p.scene === "hunt" || p.scene === "breakfast";
  await eggHunt(run, ctx, {
    eggs: on ? run.ps.eggs : null, sprite: S[who], name: "child", side: run.psSide, frames: KID_FRAMES,
    wear: { umbrella: f.umbrella, glow: f.glow, mouth: f.mouth, strips: { snow: S[`${who}Snow`] } },
    basket: basketArt(PS_BASKET).basket, basketAt: PS_BASKET_AT, fill: on ? Math.min(BASKET_FULL, found) : BASKET_FULL,
  });
  await run.sleep(1400);
}
// Easter Sunday morning: the parent slices the loaf (once), then the hunt.
async function breakfast(run, ctx, p, D) {
  const d = run.ps.table, cut = () => { see(D, "sliced"); setTable(run, d, LOAF_SLICED, 0); };
  await atTable(run, ctx, ["parent"], false, async (C, at) => {
    if (!at) { cut(); return true; }
    const [q] = at;
    hold(run, q.a, "parent", "knife");
    if (!(await C.hold([[q.a, A_REACH, q.d]], 1400))) return false;
    cut();
    drop(q.a, "knife");
    return C.hold([[q.a, STAND, q.d]], 1200);
  });
  await hunt(run, ctx, p, D);
}
// Easter Monday by day: a child walks past with the full basket, then the hare hops by.
async function monday(run, ctx, p, D) {
  await hunt(run, ctx, p, D);
  await hare(run, ctx);
}
const SCENES = { calm, paint: painting, dry, hide, watch: hare, evening: hare, night: hare, breakfast, hunt, basket: hunt, monday };

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh); each mark is set the moment it happens.
function dateState(run) {
  const o = run.owner, had = o.psDate;
  return had && had.day === run.day ? had : (o.psDate = { day: run.day, st: {}, spots: null });
}
async function pasen(run, ctx) {
  run.ps = run.ps || {};
  run.psSide = -(run.psSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, { ...D.st, ...eggState(D) });
  scenery(run, ctx, p, D);
  await SCENES[p.scene](run, ctx, p, D);
}

defineSeason({
  id: "pasen-nl",
  name: "Pasen",
  since: "0.2.8",
  cultures: ["netherlands"],
  date: DATE.westernEaster(0, 2),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play: pasen,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the branch", id: "branch", min: 1 },
  },
  internals: {
    ART, PS_PAL, PEOPLE, KID, ADULT, BRUSH, KNIFE, BRANCH, TABLE, CUPS_X, CUPS, LOAF_WHOLE, LOAF_SLICED, EGG_CUPS, PS_COLOURS, PS_EGGS, PS_SMALL, PS_WHITE, PS_BASKET, PS_BASKET_AT, KID_FRAMES, EGGS_N,
    JUMP, SLIP, STAND, STOOP, K_SIT_F, A_REACH, A_SIT_F, plan, layout, people, sprites, eggsFor, eggState, dateState,
  },
});
} // end of the show's own code
}
