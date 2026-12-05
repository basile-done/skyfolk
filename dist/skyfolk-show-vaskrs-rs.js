// Skyfolk 0.2.6, show file "vaskrs-rs": built from src/seasons/vaskrs-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "vaskrs-rs";
export const helpers = ["eggs"];
export default function (K) {
"use strict";
const { BASKET_FULL, DATE, DECOR, LOOKS, PAL, basketFill, basketOn, breath, cardPass, castPass, defineSeason, eggArt, eggFrame, eggHunt, eggSpotsKept, eggVisit, eggsOn, evening, firstBox, follow, fr, frameHtml, grid, lazyArt, orthodoxEaster, out, puff, px, rise, setFrame, smallHours, snowTop, sweat, upperCards, wearFrame } = K;
{ // the show's own code
// vaskrs-rs: Vaskrs, Easter in Serbia, Good Friday to Easter Tuesday (Good Friday: the woman of the house lifts the first egg, red, out of the dye pot and sets it on its shelf as the guardian of the house, quietly, and nothing else moves; Holy Saturday: the rest of the eggs dyed in the pot and carried to the basket one by one, a child helping, then the covered dish of the Easter food set on the table; Easter Sunday: the red egg and green sprigs laid in a bowl of water at dawn and the child washes in it, then egg tapping at the basket until one egg cracks, in the evening the child walks past with the egg that held; Easter Monday: the round Easter bread with red eggs set in it, a guest given a dyed egg, children hunting dyed eggs hidden half behind the cards; Easter Tuesday: a guest and the woman of the house meet and greet; the guardian egg stays on its shelf to the end)
//
// A household story; every card is a room or the yard. Only what the
// sources record (their ids in the show's research notes): Good Friday the
// most sorrowful day, days off from Good Friday to Easter Monday (s1, s2,
// s28); the first egg out of the dye is red and is kept on a shelf for a
// year as the guardian of the house (s28, s96, s97, s98); the eggs boiled
// in natural dye, onion skins, madder, walnut leaves, nettle, the woman of
// the house with children helping (s96, s103); the Easter food prepared on
// Saturday (s28, s96, s97, s98); the family washing on Sunday at dawn in
// water holding the red egg and spring plants (s28, s100, s99, s101: drawn
// as green sprigs, no named plant); egg tapping end to end, the unbroken
// egg wins, an egg basket (s28, s29, s97, s99, s101); Monday visits, every
// guest given a dyed egg (s28, s1, s102); the round Easter bread with red
// eggs set in it (s100, s99, s28; not the braid); children hunting hidden
// eggs (s28, s101); Tuesday's greeting (s28). The show's own, not the
// sources': the woman, the child and the guest as drawn, who carries what
// to where, the covered dish standing for the food, who wins a tapping, the
// child walking past with its egg in the evening, the guest walking home at
// night. No hare (not part of the custom), no church, icon or cross, no
// braided bread, no sweets in the hunt, no text, no greeting written.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   Good Friday: until the guardian egg is set, the woman goes from the pot
//     to the shelf with the red egg and sets it there; then nobody.
//   Holy Saturday: calm in the small hours; else the woman (two eggs a
//     pass) and the child (one) carry dyed eggs from the pot to the basket,
//     which fills; once full the woman sets the covered dish on the table;
//     then calm.
//   Easter Sunday: in the small hours, at dawn and in the morning, until
//     the child has washed, the woman lays the red egg in the bowl of water
//     with sprigs and the child washes in it; then by day the woman and the
//     child tap eggs at the basket, one cracks; from dusk, and in the
//     evening, the child walks past with a whole egg.
//   Easter Monday: by day a guest is given a dyed egg at the bread; then
//     the children hunt the hidden eggs (by sight, by the glint at dawn and
//     dusk, come upon in fog), a pass each; all found, another visit; at
//     night the guest walks home with the egg.
//   Easter Tuesday: by day the guest and the woman meet and bow their
//     heads; at night the guest walks home.
// The date keeps what it has seen (the egg on the shelf, the eggs in the
// basket, the dish, the egg in the water, the washing, a guest given an
// egg, each hidden egg found), marked the moment it happens: nothing goes
// back. Weather: LOOKS on every figure (umbrellas in rain and storm, snow
// on heads, a lantern glow at night and in fog, a hurry in storms, breath
// in a frost, sweat in the heat, one slip on ice on a long walk); the
// hidden eggs as the eggs family has them. The shelf, the pot, the bowl,
// the bread and the dish are indoors and do not change.

// ---- art
const VK_PAL = {
  ...PAL,
  m: "#7a2e3a", q: "#4f6b8f", t: "#7a5a3c", i: "#3c3f44", j: "#6b6f76", x: "#7a2a1e", z: "#e0a85a", h: "#b9773a", c: "#e6e1d6", p: "#7fb0d8", f: "#3f7a3a", w: "#f1ece2",
}; // m headscarf, q dress, t the guest's coat, i iron, j its sheen, x the dye, z crumb and onion skin, h crust, c enamel and plate, p water, f sprig
// The natural dyes: madder red, onion-skin red-brown, walnut brown, nettle green, red.
const DYE = ["#b3261e", "#8c3a1c", "#6b4423", "#5d7a2e", "#c4302b"];
// Template capitals → palette letters ({ J: "q", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// A grown-up, 12 × 16, facing right: C headscarf or cap, H its sides or
// hair, J dress or coat, W apron. Frames: walk 0–3, jump 4, slip 5, stand
// 6, reach 7 (the front arm out, at chest height).
const A_TOP = ["...CCCCC....", "..CCCCCCC...", "..HHsssss...", "..HHsssks...", "...H.ssss...", "...JJJJJJ...", "..JJWWWWJJ..", "..JJWWWWJs..", "..sJWWWWJ...", "...JWWWWJ...", "..JJWWWWJJ..", "..JJJJJJJJ.."];
const A_STAND = ["...kk..kk...", "...kk..kk...", "...kk..kk...", "..ddd..ddd.."];
const A_LEGS = [
  ["...kk..kk...", "..kk....kk..", "..kk....kk..", ".dd......ddd"], ["....kkkk....", "....kkk.....", "....kk......", "....ddd....."],
  ["...kk..kk...", "...kk...kk..", "..kk.....kk.", "..dd.....ddd"], ["....kkkk....", ".....kk.....", ".....kk.....", ".....ddd...."],
  ["..kk...kk...", ".kk.....kk..", ".dd......dd.", "............"], [".kk......kk.", "kk........kk", "dd........dd", "............"], A_STAND, A_STAND,
];
const A_ARMS = [{}, { 7: "..JJWWWWJJ..", 8: ".sJWWWWJ...." }, {}, { 7: "..JJWWWWJJ..", 8: ".sJWWWWJ...." }, { 5: ".s.JJJJJJ.s.", 6: "..JJWWWWJJ.." }, { 7: "sJJWWWWJJJJs", 8: "...JWWWWJ..." }, {}, { 6: "..JJWWWWJJss", 7: "..JJWWWWJ..." }];
const ADULT = A_ARMS.map((a, i) => [...fr(A_TOP, a), ...A_LEGS[i]]);
// The child, 10 × 13: H hair, W collar, J jumper. Frames: walk 0–3, jump
// 4, slip 5, stand 6, stoop 7 (bent to the bowl or an egg), reach 8.
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hssssk..", "...ssss...", "..WWWWWW..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...kkkk..."];
const K_STAND = ["..kk..kk..", "..kk..kk..", ".ddd..ddd."];
const K_LEGS = [
  ["..kk..kk..", ".kk....kk.", ".dd....ddd"], ["...kkk....", "...kk.....", "...ddd...."], ["..kk..kk..", "..kk...kk.", "..dd...ddd"], ["....kkk...", "....kk....", "....ddd..."],
  [".kk...kk..", ".dd....dd.", ".........."], ["kk......kk", "kk......kk", "dd......dd"], K_STAND, K_STAND, K_STAND,
];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.WWWWWW.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 2: "...HHHHH..", 3: "..HHsssss.", 4: "..Hssssk..", 6: "..JJJJJJJ.", 7: "..JJJJJJ.s", 8: "...JJJJ..s" }, { 6: "..JJJJJJss", 7: "..JJJJJJ.." }];
const KID = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...K_LEGS[i]]);
const PEOPLE = {
  mother: [ADULT, { C: "m", H: "m", J: "q", W: "w" }], guest: [ADULT, { C: "k", H: "a", J: "t", W: "t" }],
  kidRed: [KID, { H: "a", W: "w", J: "r" }], kidBlue: [KID, { H: "y", W: "w", J: "u" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const JUMP = 4, SLIP = 5, STAND = 6, STOOP = 7, A_REACH = 7, K_REACH = 8;
const isKid = (who) => who.startsWith("kid");
const reachOf = (who) => (isKid(who) ? K_REACH : A_REACH);

// The things, each its own decoration. The shelf, 14 × 5: a plank on two
// brackets (the guardian egg is drawn on it). The dye pot, 14 × 10: iron,
// the dye red-brown with onion skins at the rim. The bowl of wash-water,
// 18 × 8: enamel, 0 water, 1 with green sprigs (the red egg drawn in it).
// The round Easter bread, 16 × 8: crust, a scored top, red eggs set in, on
// a plate. The dish, 12 × 7: the food under a white cloth with a red hem.
const SHELF = ["aaaaaaaaaaaaaa", "llllllllllllll", ".aa........aa.", "..a........a..", "..a........a.."];
const POT = ["...zz....z....", ".jxxzxxxxzxxj.", "ijjjjjjjjjjjji", "kiiiiiiiiiiiik", "ijiiiiiiiiiiii", "ijiiiiiiiiiiii", "iiiiiiiiiiiiii", ".iiiiiiiiiiii.", "..iiiiiiiiii..", "...i......i..."];
const BASIN_BODY = ["cccccccccccccccccc", ".cgcccccccccccccc.", ".cccccccccccccccc.", "..cccccccccccccc..", "....cccccccccc...."];
const BASIN = [
  ["..................", "..................", "cppppppppppppppppc", ...BASIN_BODY],
  ["......e.....e.....", "....eefe...efe....", "cpppppfppppfpppppc", ...BASIN_BODY],
];
const BREAD = [".....hhhhhh.....", "...hhzzzzzzhh...", "..hzzrdzzrdzzh..", ".hzzzrrzzrrzzzh.", ".hzzzzzhhzzzzzh.", "hhzzzzzzzzzzzzhh", ".hhhhhhhhhhhhhh.", "cccccccccccccccc"];
const DISH = ["....wwww....", "..wwwwwwww..", ".wwwwwwwwww.", "rwwwwwwwwwwr", "rrrrrrrrrrrr", "cccccccccccc", ".cccccccccc."];
const STEAM = [".ww.", "wwww", ".ww."];

const VK = (frames, o = {}) => ({ frames, pal: VK_PAL, ...o });
const snowOf = (frames) => VK(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, VK(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  shelf: VK([SHELF]), pot: VK([POT]), basin: VK(BASIN), bread: VK([BREAD]), dish: VK([DISH]), steam: VK([STEAM], { ring: false }),
};
const sprites = lazyArt(ART);
// The family's art in the show's colours (painted on first use, inside play).
const redEgg = () => eggArt({ style: "red", size: "small" });
const dyedEgg = () => eggArt({ colours: DYE, size: "small" });
const VK_BASKET = { ribbon: null, eggs: DYE };
const KID_FRAMES = { walk: 4, jump: JUMP, slip: SLIP, stand: STAND, stoop: STOOP };
const A_FRAMES = { walk: 4, jump: JUMP, slip: SLIP, stand: STAND };
const EGGS_N = 5;
// Where a thing sits in a hand (px on the painted grid): carried, held out.
const HAND = { adult: [[15, 9], [19, 3]], kid: [[11, 8], [14, 3]] };
// The room over each thing in its box (px): the egg on the shelf, the egg in the water, the steam.
const PAD = { shelf: 10, basin: 4, pot: 14, bread: 0, dish: 0 };

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen, kept on the card: guard (the red egg on its
// shelf), dyed (eggs put in the basket), food (the dish set down), laid
// (the red egg in the water), washed, visit (a guest given an egg), found
// (every hidden egg found). → { day ("fri" … "tue"), scene, guard (the egg
// on the shelf), pot, basket (its fill, or null: none), dish, basin (null:
// none; true: the egg in it), bread, eggs (hidden eggs on the cards) }
function plan(ctx, st = {}) {
  const ph = ctx.phase, small = smallHours(ctx);
  const day = ctx.part === "lead" ? ((ctx.daysToDay || 1) >= 2 ? "fri" : "sat") : ["sun", "mon", "tue"][Math.min(2, ctx.dayIndex || 0)];
  const P = { day, guard: day !== "fri" || !!st.guard, pot: false, basket: null, dish: false, basin: null, bread: false, eggs: false };
  if (day === "fri") return { ...P, pot: true, scene: st.guard ? "quiet" : "first" };
  if (day === "sat") {
    const dyed = Math.min(BASKET_FULL, st.dyed || 0);
    return { ...P, pot: true, basket: dyed, dish: !!st.food, scene: small ? "calm" : dyed < BASKET_FULL ? "dye" : st.food ? "calm" : "food" };
  }
  const F = { ...P, basket: BASKET_FULL };
  if (day === "sun") {
    const scene = (small || ph === "dawn" || ph === "morning") && !st.washed ? "wash" : evening(ctx) ? "evening" : "tap";
    return { ...F, basin: scene !== "wash" || !!st.laid, scene };
  }
  if (ph === "night") return { ...F, bread: true, eggs: day === "mon", scene: "home" };
  if (day === "mon") return { ...F, bread: true, eggs: true, scene: st.visit && !st.found ? "hunt" : "visit" };
  return { ...F, bread: true, scene: "greet" };
}
// Where the things stand (pure): the table on the widest card 180 px or
// more (else the first), the bowl, pot or bread on it at `main`, the
// basket at `basket`, the dish at `side`; the shelf in the top-right corner
// of the first other card (top-left of the table's when it is the only one).
function layout(cards) {
  if (!cards.length) return {};
  const table = cards.filter((c) => c.width >= 180).sort((a, b) => b.width - a.width)[0] || cards[0], other = cards.find((c) => c.el !== table.el);
  return other
    ? { shelf: { el: other.el, zone: "top-right" }, table: { el: table.el, main: 0.25, basket: 0.55, side: 0.85 } }
    : { shelf: { el: table.el, zone: "top-left" }, table: { el: table.el, main: 0.45, basket: 0.68, side: 0.92 } };
}

// ---- the things on the cards
const live = (d) => (d && !d.dead ? d : null);
// A thing's picture in its box (f: the shelf with its egg, the bowl with sprigs and the egg).
function propHtml(id, f) {
  const S = sprites(), sp = S[id], pad = PAD[id], R = redEgg(), egg = (y) => frameHtml(R, eggFrame(R, 0), (sp.w - R.w) / 2, y, { attrs: "data-guard" });
  const pic = frameHtml(sp, id === "basin" ? f : 0, 0, pad, { attrs: `data-vk="${id}" data-frame="${f}"` });
  if (id === "shelf") return pic + (f ? egg(0) : "");
  if (id === "basin") return (f ? egg(pad + 6 + 4 - R.h) : "") + pic;
  return pic;
}
// One of the show's things in its place (made once per window): shelf, pot, basin, bread, dish.
function prop(run, id, f) {
  const W = run.vk, T = W.at.table;
  if (W[id]) return live(W[id]);
  const at = id === "shelf" ? W.at.shelf : T && { el: T.el, zone: "centre-top", at: id === "dish" ? T.side : T.main };
  if (!at) return null;
  const sp = sprites()[id];
  return (W[id] = run.decorate({
    id, zone: at.zone, at: at.at, w: sp.w, h: sp.h + PAD[id], inset: 12, sink: 2, data: { el: at.el, f },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = propHtml(id, box.data.f); },
    // it grows in from its foot, never above its box
    grow: (box) => run.fx(box.el, [{ transform: "scale(.85)", transformOrigin: "50% 100%", opacity: 0 }, { transform: "scale(1)", transformOrigin: "50% 100%", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// A thing's frame changed: redrawn, the new egg popping in when on view.
function setProp(run, d, f) {
  if (!live(d) || d.data.f === f) return;
  d.data.f = f;
  DECOR.redraw(d);
  const e = firstBox(d) && firstBox(d).el.querySelector("[data-guard]");
  if (e) run.fx(e, [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1.1)", opacity: 1, offset: 0.7 }, { transform: "scale(1)", opacity: 1 }], { duration: 600, easing: "ease-out", transformOrigin: "50% 100%" });
}
// Slow steam over the dye pot, inside its box, for as long as it stands.
function steam(run) {
  const d = live(run.vk.pot), box = d && firstBox(d);
  if (!d) return;
  if (box) rise(run, box.el, sprites().steam, box.w * (0.35 + 0.3 * Math.random()), PAD.pot + 4, { up: PAD.pot - 4, ms: 2600 });
  run.later(1500, () => steam(run));
}
// The window's hidden eggs (Monday), on the spots the date keeps, none on the table or by the shelf.
function eggsFor(run, D) {
  const W = run.vk, at = W.at;
  if (W.eggs) return live(W.eggs);
  const sh = at.shelf && { el: at.shelf.el, ...(at.shelf.zone === "top-left" ? { from: 0, to: 0.4 } : { from: 0.6, to: 1 }) };
  D.spots = eggSpotsKept(D.spots, upperCards(DECOR.forDecor(run.owner), 80), EGGS_N, { there: true, avoid: [at.table && at.table.el, sh].filter(Boolean), egg: (i) => i % DYE.length });
  return (W.eggs = eggsOn(run, D.spots, { sprite: eggArt({ colours: DYE }), hidden: true }));
}
function scenery(run, p, D) {
  const W = run.vk, T = (W.at = W.at || layout(upperCards(DECOR.forDecor(run.owner), 100, 0.8))).table;
  if (!W.at.shelf) return;
  setProp(run, prop(run, "shelf", p.guard ? 1 : 0), p.guard ? 1 : 0);
  if (p.pot && prop(run, "pot", 0) && !W.steam) { W.steam = true; steam(run); }
  if (p.basket != null) W.basket = basketOn(run, { ...VK_BASKET, fill: p.basket, card: T.el, at: T.basket });
  if (p.dish) prop(run, "dish", 0);
  if (p.basin != null) setProp(run, prop(run, "basin", p.basin ? 1 : 0), p.basin ? 1 : 0);
  if (p.bread) prop(run, "bread", 0);
  if (p.eggs) eggsFor(run, D);
}
// A thing's place for a walker: its card and the middle of its box (viewport px), or null.
const spot = (d) => { const b = live(d) && firstBox(d); return b ? { el: b.card.el, x: b.x + b.w / 2 } : null; };
// A place along the table's card not drawn yet (the dish's).
function slot(run, frac) {
  const T = run.vk.at.table, c = T && DECOR.forDecor(run.owner).find((k) => k.el === T.el);
  return c ? { el: c.el, x: c.left + 12 + (c.width - 24) * frac } : null;
}
const eggState = (D) => { const s = D.spots || []; return { found: s.length > 0 && s.every((x) => x.found) }; };

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 } };
const NAME = { mother: "mother", guest: "guest", kidRed: "child", kidBlue: "child" };
const dress = (run, el, look, who) => { const f = FIT[isKid(who) ? "kid" : "adult"]; LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: sprites()[`${who}Snow`] }, glow: f.glow, mouth: f.mouth }); };
// A thing in the hand (an egg, the dish): carried, or held out (reach).
function carry(el, who, sp, f, reach) { const [x, y] = HAND[isKid(who) ? "kid" : "adult"][reach ? 1 : 0]; return wearFrame(el, sp, x - (sp.w - 12) / 2, y, "egg", f); }
const holdOut = (box, who, reach) => { const [x, y] = HAND[isKid(who) ? "kid" : "adult"][reach ? 1 : 0]; box.style.left = `${x}px`; box.style.top = `${y}px`; };
const kidOf = (run) => (run.vkSide > 0 ? "kidRed" : "kidBlue");
const see = (D, mark, v = true) => { D.st = { ...D.st, [mark]: v }; };
// One walker to things on the cards (the family's eggVisit). → its result, or null (no target it can walk).
async function visit(run, ctx, who, targets, at, extra) {
  if (!(await run.settle(1500))) return { done: false };
  const S = sprites(), look = LOOKS.of(ctx), T = targets.filter(Boolean);
  if (!T.length) return null;
  return eggVisit(run, { sprite: S[who], name: NAME[who], side: run.vkSide, speed: 56, frames: isKid(who) ? KID_FRAMES : A_FRAMES, look, dress: (el) => { dress(run, el, look, who); if (extra) extra(el); } }, T, at);
}
// Two at the table, facing each other either side of x (the basket, the
// bread): they drop onto its card from either end, walk up, play beat(C,
// [{ a, who, d }]), and walk off the way they came. Without the card:
// beat(C, null) and a stroll along the bottom.
async function pair(run, ctx, who, x, beat) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), T = run.vk.at.table, c = T && DECOR.forPass(run.owner).find((k) => k.el === T.el && k.room >= S.mother.h + 4);
  const leg = c ? { c, x0: c.l + 16, x1: c.r - 16, y: c.top - (c.cap ? 2 : 0) } : null, mid = Number.isFinite(x) ? x : c && (c.l + c.r) / 2;
  return castPass(run, { side: run.vkSide, legs: leg ? [leg] : null, speed: 54, stand: STAND }, async (C, L) => {
    const A = who.map((w) => C.actor(S[w], NAME[w], { dress: (el) => dress(run, el, look, w) }));
    if (!L) {
      if (!(await beat(C, null))) return;
      await Promise.all(A.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, i ? -run.vkSide : run.vkSide, 7000))));
      return;
    }
    const at = A.map((a, i) => ({ a, who: who[i], d: i ? -1 : 1, from: i ? leg.x1 : leg.x0, x: Math.max(c.l + 12, Math.min(c.r - 12, mid + (i ? 15 : -17))) }));
    const go = await Promise.all(at.map((q, i) => C.wait(i * 700).then((ok) => ok && C.drop(q.a, leg, q.from, q.d)).then((ok) => ok && C.walk(q.a, leg, q.x)).then((ok) => ok && (C.pose(q.a, STAND, q.d), true))));
    if (!go.every(Boolean) || !(await beat(C, at))) return;
    await Promise.all(at.map((q, i) => C.wait(i * 400).then((ok) => ok && C.walk(q.a, leg, q.from)).then((ok) => ok && C.exit(q.a, -q.d))));
  });
}
// One figure walks past over the cards, an egg in the hand.
async function past(run, ctx, who, sp, f) {
  if (!(await run.settle(1500))) return;
  const look = LOOKS.of(ctx);
  await cardPass(run, { sprite: sprites()[who], name: NAME[who], side: run.vkSide, look, speed: 52, dress: (el) => { dress(run, el, look, who); if (sp) carry(el, who, sp, f); } });
}

// ---- the scenes
// Good Friday once the egg is set, Saturday's small hours and when all is ready: nothing moves.
async function calm(run) {
  await run.sleep(9000);
}
// Good Friday: the first egg, red, from the pot to its shelf.
async function first(run, ctx, p, D) {
  const W = run.vk, pot = spot(W.pot), shelf = spot(W.shelf), set = () => { if (!D.st.guard) { see(D, "guard"); setProp(run, W.shelf, 1); } };
  let egg = null;
  const r = await visit(run, ctx, "mother", [pot, shelf], async (t, a, C) => {
    C.pose(a, A_REACH);
    if (!(await C.wait(900))) return false;
    if (t === pot) { egg = carry(a.el, "mother", redEgg(), 0, true); if (!(await C.wait(600))) return false; holdOut(egg, "mother", false); }
    else { if (egg) egg.remove(); egg = null; set(); if (!(await C.wait(400))) return false; C.pose(a, STAND); if (!(await C.wait(1800))) return false; }
    C.pose(a, STAND);
    return true;
  });
  if (!r || r.done) set(); // a step this dashboard cannot show does not hold the story back
  await run.sleep(1400);
}
// Holy Saturday: dyed eggs from the pot to the basket, the woman two a pass, then the child one.
async function dye(run, ctx, p, D) {
  const W = run.vk, put = () => { see(D, "dyed", Math.min(BASKET_FULL, (D.st.dyed || 0) + 1)); basketFill(run, W.basket, D.st.dyed); };
  for (const who of ["mother", kidOf(run)]) {
    const n = Math.min(who === "mother" ? 2 : 1, BASKET_FULL - (D.st.dyed || 0)), want = (D.st.dyed || 0) + n, pot = spot(W.pot), bk = spot(W.basket);
    if (n <= 0) break;
    let egg = null;
    const r = await visit(run, ctx, who, pot && bk ? Array.from({ length: n }, () => [pot, bk]).flat() : [], async (t, a, C) => {
      C.pose(a, reachOf(who));
      if (!(await C.wait(700))) return false;
      if (t === pot) egg = carry(a.el, who, dyedEgg(), D.st.dyed || 0, true);
      else { if (egg) egg.remove(); egg = null; put(); }
      if (!(await C.wait(400))) return false;
      if (egg) holdOut(egg, who, false);
      C.pose(a, STAND);
      return true;
    });
    if (r && !r.done) return;
    while ((D.st.dyed || 0) < want) put();
  }
  await run.sleep(1400);
}
// Holy Saturday, the basket full: the covered dish of the Easter food set on the table.
async function food(run, ctx, p, D) {
  const set = () => { if (!D.st.food) { see(D, "food"); prop(run, "dish", 0); } };
  let dish = null;
  const r = await visit(run, ctx, "mother", [slot(run, run.vk.at.table && run.vk.at.table.side)], async (t, a, C) => {
    C.pose(a, A_REACH);
    if (!(await C.wait(900))) return false;
    if (dish) dish.remove();
    set();
    C.pose(a, STAND);
    return C.wait(1000);
  }, (el) => { dish = wearFrame(el, sprites().dish, 8, 12, "dish"); });
  if (!r || r.done) set();
  await run.sleep(1400);
}
// Easter Sunday at dawn: the red egg laid in the water with sprigs, then the child washes.
async function wash(run, ctx, p, D) {
  const W = run.vk, bowl = spot(W.basin), lay = () => { if (!D.st.laid) { see(D, "laid"); setProp(run, W.basin, 1); } };
  if (!D.st.laid) {
    let egg = null;
    const r = await visit(run, ctx, "mother", [bowl], async (t, a, C) => {
      C.pose(a, A_REACH);
      holdOut(egg, "mother", true);
      if (!(await C.wait(900))) return false;
      egg.remove();
      lay();
      return C.wait(900);
    }, (el) => { egg = carry(el, "mother", redEgg(), 0); });
    if (r && !r.done) return;
    lay();
  }
  const who = kidOf(run), r = await visit(run, ctx, who, [bowl], async (t, a, C) => {
    C.pose(a, STOOP);
    for (let k = 0; k < 3; k++) {
      if (!(await C.wait(500))) return false;
      puff(run, t.x, a.y - 8, { n: 4, spread: 12, colour: "#bfe0f2", dy: -6 });
    }
    see(D, "washed");
    C.pose(a, STAND);
    return C.wait(900);
  });
  if (!r || r.done) see(D, "washed");
  await run.sleep(1400);
}
// Easter Sunday: the woman and the child tap eggs end to end at the basket; one cracks.
async function tap(run, ctx, p, D) {
  const k = kidOf(run), SM = dyedEgg(), lose = run.vkSide > 0 ? 0 : 1;
  await pair(run, ctx, ["mother", k], spot(run.vk.basket) && spot(run.vk.basket).x, async (C, at) => {
    if (!at) return C.wait(1500);
    const eggs = at.map((q, i) => { C.pose(q.a, reachOf(q.who), q.d); return carry(q.a.el, q.who, SM, i + (run.vkSide > 0 ? 0 : 2), true); });
    for (let n = 0; n < 3; n++) {
      if (!(await C.wait(450))) return false;
      eggs.forEach((e) => run.fx(e, [{ transform: "translateX(0)" }, { transform: "translateX(3px)", offset: 0.5 }, { transform: "translateX(0)" }], { duration: 300 }));
    }
    if (!(await C.wait(500))) return false;
    setFrame(eggs[lose], SM, eggFrame(SM, lose + (run.vkSide > 0 ? 0 : 2), "cracked"));
    run.fx(eggs[lose], [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.85)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 360 });
    run.fx(at[1 - lose].a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-5px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420 });
    if (!(await C.wait(1600))) return false;
    at.forEach((q, i) => { C.pose(q.a, STAND, q.d); holdOut(eggs[i], q.who, false); });
    return C.wait(500);
  });
  await run.sleep(1400);
}
// Easter Monday: a guest at the bread is given a dyed egg and walks on with it.
async function guest(run, ctx, p, D) {
  const give = () => see(D, "visit");
  await pair(run, ctx, ["guest", "mother"], spot(run.vk.bread) && spot(run.vk.bread).x, async (C, at) => {
    if (!at) { give(); return C.wait(1500); }
    const [g, m] = at, egg = carry(m.a.el, "mother", dyedEgg(), 2, true);
    C.pose(m.a, A_REACH, m.d);
    if (!(await C.wait(900))) return false;
    C.pose(g.a, A_REACH, g.d);
    if (!(await C.wait(500))) return false;
    egg.remove();
    carry(g.a.el, "guest", dyedEgg(), 2, false);
    give();
    C.pose(m.a, STAND, m.d);
    C.pose(g.a, STAND, g.d);
    return C.wait(1200);
  });
  await run.sleep(1400);
}
// Easter Tuesday: the guest and the woman meet and bow their heads (the greeting; nothing written).
async function greet(run, ctx) {
  await pair(run, ctx, ["guest", "mother"], spot(run.vk.bread) && spot(run.vk.bread).x, async (C, at) => {
    if (!at) return C.wait(1500);
    for (let n = 0; n < 2; n++) {
      at.forEach((q, i) => run.fx(q.a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,.9)", offset: 0.5 }, { transform: "scale(1,1)" }], { duration: 700, delay: i * 250 }));
      if (!(await C.wait(1100))) return false;
    }
    return C.wait(900);
  });
  await run.sleep(1400);
}
// Easter Monday after a visit: a child hunts the hidden eggs (a pass each); all found, another visit.
async function hunt(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), who = kidOf(run), f = FIT.kid;
  await eggHunt(run, ctx, { eggs: run.vk.eggs, sprite: S[who], name: "child", side: run.vkSide, frames: KID_FRAMES, wear: { umbrella: f.umbrella, glow: f.glow, mouth: f.mouth, strips: { snow: S[`${who}Snow`] } } });
  await run.sleep(1400);
}
// The evening of Sunday: the child walks past with a whole egg; Monday and Tuesday night: the guest walks home with one.
async function eveningWalk(run, ctx) {
  await past(run, ctx, kidOf(run), dyedEgg(), run.vkSide > 0 ? 0 : 2);
  await run.sleep(1400);
}
async function home(run, ctx) {
  await past(run, ctx, "guest", dyedEgg(), 2);
  await run.sleep(1400);
}
const SCENES = { calm, quiet: calm, first, dye, food, wash, tap, evening: eveningWalk, visit: guest, hunt, greet, home };

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh); each mark is set the moment it happens.
function dateState(run) {
  const o = run.owner, had = o.vkDate;
  return had && had.day === run.day ? had : (o.vkDate = { day: run.day, st: {}, spots: null });
}
async function vaskrs(run, ctx) {
  run.vk = run.vk || {};
  run.vkSide = -(run.vkSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, { ...D.st, ...eggState(D) });
  scenery(run, p, D);
  await SCENES[p.scene](run, ctx, p, D);
}

defineSeason({
  id: "vaskrs-rs",
  name: "Vaskrs",
  cultures: ["serbia"],
  date: DATE.orthodoxEaster(0, 3),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play: vaskrs,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the shelf", id: "shelf", min: 1 },
  },
  internals: {
    ART, VK_PAL, DYE, PEOPLE, ADULT, KID, SHELF, POT, BASIN, BREAD, DISH, VK_BASKET, KID_FRAMES, A_FRAMES, EGGS_N, HAND, PAD,
    JUMP, SLIP, STAND, STOOP, A_REACH, K_REACH, plan, layout, people, sprites, eggsFor, eggState, dateState, propHtml,
  },
});
} // end of the show's own code
}
