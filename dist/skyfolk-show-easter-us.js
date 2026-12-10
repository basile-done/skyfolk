// Skyfolk 0.3.0, show file "easter-us": built from src/seasons/easter-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "easter-us";
export const helpers = ["eggs"];
export default function (K) {
"use strict";
const { $, BASKET_FULL, DATE, DECOR, LOOKS, PAL, basketArt, basketOn, breath, cardPass, castPass, defineSeason, eggArt, eggFrame, eggHunt, eggSet, eggSpotsKept, eggVisit, eggsOn, evening, firstBox, follow, fr, frameHtml, grid, harePass, lazyArt, line, mirror, out, px, smallHours, snowTop, sweat, upperCards, wearFrame, westernEaster } = K;
{ // the show's own code
// easter-us: Easter in the United States, Holy Saturday to Easter Monday (Saturday: a child turns a straw hat and a bonnet into nests of grass for the hare; Easter Sunday: before it is light the brown hare hides pastel eggs half behind the cards, leaves small eggs in each nest and sets its basket down full, then a child with a basket hunts the eggs; Easter Monday: two children race eggs along a strip of lawn, each pushing one with a long-handled spoon to the finish stake)
//
// A household story; every card is a room, a porch or a yard. Only what
// the sources record (their ids in the show's research notes): on Easter
// Eve children make nests for the hare in hats and bonnets (s33, s32); at
// dawn a plain hare leaves coloured eggs in pastel colours in the nests,
// and a basket (s33, s32); children search the grass for hidden eggs with
// baskets (s33, s32, s103); on Easter Monday children push an egg through
// the grass to a finish line with a long-handled spoon, in a race (s34,
// s104, s105, s106). The show's own, not the sources': the two children;
// the hare coming in the small hours too, before it is light (the sources
// have it at dawn; so a polar night keeps its hare); the hare hiding the
// eggs for the hunt; the hare passing again on Sunday evening and Monday
// night; the ribbons on the baskets; the grass strip and the stake with
// its ribbon as the finish. No building (the egg roll is on any lawn), no
// real people, no person in a rabbit suit (the hare is the eggs family's
// plain hare), no church, no sweets or brands, no text, no greeting.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   Holy Saturday: in the small hours only the two hats on the cards; from
//     dawn to the evening a child walks to each hat not yet a nest, stoops,
//     and it turns over full of grass (the two children a pass each); both
//     made, a child comes to look at the nests and goes.
//   Easter Sunday: in the small hours and at dawn the hare hops over the
//     cards with its basket on its back, hides pastel eggs half behind them
//     (three a pass), fills each nest with two small eggs and, once the last
//     eggs are hidden, sets its basket down full on a card; all left, it
//     hops past and rests by the basket. From the morning to dusk a child
//     with a basket of its own hunts the eggs (by sight by day, by the
//     glint at dusk, coming upon them in fog); all found, a child walks past
//     with the full basket. In the evening the hare hops past.
//   Easter Monday: the lawn with its finish stake on a wide card; by day
//     two children push rolling eggs along it with long-handled spoons, and
//     the first at the stake hops; at night the hare hops past.
// The date keeps what it has seen (each nest made and filled, the basket
// set down, each egg hidden or found), marked the moment it happens.
// Weather: LOOKS on the children (umbrellas in rain and storm, snow on
// heads, lantern glow at night and in fog, a hurry in storms, breath in a
// frost, sweat in the heat; one slip on ice in the hunt, none in the slow
// race or at the hats); the hare, the eggs and the baskets
// as the eggs family has them; the lawn white-topped in snow. The hats are
// indoors or at the door and do not change, and the child at them is
// indoors (no umbrella, no snow on the head; the glow at night only).

// ---- art
const EU_PAL = {
  ...PAL,
  h: "#e6c77a", j: "#b8924a", p: "#f2a5c0", c: "#9cc8e8", q: "#6f9cc0", m: "#8fcf5a", i: "#c9d0d6", x: "#8a939b", t: "#e88aa8", z: "#7fb3df", f: "#d0849f",
}; // h straw, j its shade, p pink ribbon, c bonnet blue, q its shade, m young grass, i steel, x its shade, t pink jumper, z blue jumper, f pink egg's shade
// Template capitals → palette letters ({ J: "t", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 13, facing right: H hair, W collar, J jumper. Frames:
// walk 0–3, jump 4, slip 5, stand 6, stoop 7 (reaching down to an egg, a hat).
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hssssk..", "...ssss...", "..WWWWWW..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...kkkk..."];
const K_STAND = ["..kk..kk..", "..kk..kk..", ".ddd..ddd."];
const K_LEGS = [
  ["..kk..kk..", ".kk....kk.", ".dd....ddd"], ["...kkk....", "...kk.....", "...ddd...."], ["..kk..kk..", "..kk...kk.", "..dd...ddd"], ["....kkk...", "....kk....", "....ddd..."],
  [".kk...kk..", ".dd....dd.", ".........."], ["kk......kk", "kk......kk", "dd......dd"], K_STAND, K_STAND,
];
const K_STOOP = { 6: "..JJJJJJJ.", 7: "..JJJJJJ.s", 8: "...JJJJ..s" };
const K_ARMS = [{}, {}, {}, {}, { 5: "s.WWWWWW.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, K_STOOP];
const KID = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...K_LEGS[i]]);
// The same child bent over a spoon for the egg roll: push-walk 0–3, jump 4, slip 5, push-stand 6.
const K_BENT = fr(K_TOP, { 0: "..........", 1: "....HHHH..", 2: "...HHHHHH.", 3: "...Hsssss.", 4: "...Hssssk.", 5: "...WWWWWW." });
const PUSH = [0, 1, 2, 3].map((i) => [...fr(K_BENT, K_STOOP), ...K_LEGS[i]]).concat([KID[4], KID[5], [...fr(K_BENT, K_STOOP), ...K_STAND]]);
const PEOPLE = { kidPink: { H: "a", W: "w", J: "t" }, kidBlue: { H: "y", W: "w", J: "z" } };
const JUMP = 4, SLIP = 5, STAND = 6, STOOP = 7, PUSH_STAND = 6;

// The hats, 13 × 8: 0 as it sits, 1 turned over and filled with grass. C
// the hat, D its shade, R its band. Two kinds: a straw hat, a bonnet.
const HAT = [
  [".............", ".............", "....CCCCC....", "...CCCCCCC...", "...CCCCCCD...", "...RRRRRRR...", "CCCCCCCCCCCCC", ".DDDDDDDDDDD."],
  [".e..m.e..m.e.", "emmeemmeemmee", "CCCCCCCCCCCCC", ".DCCCCCCCCCD.", "...RRRRRRR...", "...CCCCCCC...", "...CCCCCCD...", "....DDDDD...."],
];
const HATS = [...tint(HAT, { C: "h", D: "j", R: "p" }), ...tint(HAT, { C: "c", D: "q", R: "n" })];
const NEST_IDS = ["nest-hat", "nest-bonnet"];
// The long-handled spoon, 12 × 5, held low: its bowl on the grass.
const SPOON = ["ii..........", ".xii........", "...xii......", ".....xii.ii.", ".......iiiii"];
// An egg rolling over, 6 × 6 (B base, A band, S shade): upright, lying,
// upside down, lying the other way; a pink one, then a blue one.
const ROLL = [
  ["..BB..", ".BBBB.", ".AAAA.", ".BBBB.", ".BBBS.", "..SS.."], ["......", "......", ".BABB.", "BBABBB", "BBABBS", ".SASS."],
  ["..BB..", ".BBBB.", ".BBBB.", ".AAAA.", ".BBBS.", "..SS.."], mirror(["......", "......", ".BABB.", "BBABBB", "BBABBS", ".SASS."]),
];
const ROLLS = [...tint(ROLL, { B: "p", A: "n", S: "f" }), ...tint(ROLL, { B: "c", A: "n", S: "q" })];
// The lawn, a tuft 8 × 3 (0 green, 1 white-topped in snow), and the finish stake with a ribbon, 5 × 12.
const TUFT = [["m..e..m.", "em.me.em", "eeeeeeee"], ["n..n..n.", "en.ne.en", "eeeeeeee"]];
const STAKE = [".pp..", "pnpp.", ".np.p", ...Array(9).fill("..n..")];

const EU = (frames, o = {}) => ({ frames, pal: EU_PAL, ...o });
const kidArt = (who) => tint(KID, PEOPLE[who]);
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, EU(kidArt(who))], [`${who}Snow`, EU(snowTop(kidArt(who), { rel: true }), { ring: false })], [`${who}Push`, EU(tint(PUSH, PEOPLE[who]))]])),
  hats: EU(HATS), spoon: EU([SPOON]), roll: EU(ROLLS), tuft: EU(TUFT, { ring: false }), stake: EU([STAKE]),
};
const sprites = lazyArt(ART);
// The family's art in this show's colours: pastel eggs (s33, s32), the hare's basket with a pink ribbon, the child's with a blue one.
const EU_PASTEL = ["#f6b6c8", "#b6d8f2", "#c4e8a8", "#f6e08e", "#d6c0f0"];
const EU_EGGS = { style: "pastel" };
const EU_NEST_EGGS = { style: "pastel", size: "small" };
const EU_BASKET = { ribbon: "#f2a5c0", eggs: EU_PASTEL };
const EU_KID_BASKET = { ribbon: "#7fb3df", eggs: EU_PASTEL };
const EU_BASKET_AT = [12, 10]; // the basket at the child's front hand (px on its painted grid)
const KID_FRAMES = { walk: 4, jump: JUMP, slip: SLIP, stand: STAND, stoop: STOOP };
const EGGS_N = 5;
const NEST_TOP = 8; // px of room over a hat for the eggs in the nest
const FINISH_IN = 18; // px from the lawn's right end to the stake
const SPOON_AT = [18, 16], EGG_AT = [40, 14], REACH = 26; // on the pusher's painted grid; the egg's front this far ahead of the centre

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen: made (both hats are nests), filled (both
// nests have their eggs), basket (the hare's basket set down), hidden
// (every egg hidden), found (every egg found). → { day ("sat", "sun",
// "mon"), scene, hats (the hats or nests on the cards), made, there
// (everything the hare leaves is there already), eggs, basket, lawn }
function plan(ctx, st = {}) {
  const small = smallHours(ctx), ph = ctx.phase;
  const day = ctx.part === "lead" ? "sat" : (ctx.dayIndex || 0) >= 1 ? "mon" : "sun";
  const none = { day, hats: false, made: false, there: false, eggs: false, basket: false, lawn: false };
  if (day === "sat") return { ...none, hats: true, scene: small ? "calm" : st.made ? "look" : "nests" };
  if (day === "sun") {
    const sun = { ...none, hats: true, made: true, eggs: true };
    if (small || ph === "dawn") return { ...sun, basket: !!st.basket, scene: st.hidden && st.filled && st.basket ? "watch" : "leave" };
    return { ...sun, there: true, basket: true, scene: ph === "night" ? "evening" : st.found ? "basket" : "hunt" };
  }
  return { ...none, basket: true, lawn: true, scene: ph === "night" ? "night" : "roll" };
}
// Where the show's things stand (pure): the nests in the top-right corners
// of the first two upper cards (else both corners of a wide one), the
// hare's basket on a card 160 px wide or more (another than the first
// nest's if it can), the lawn on the widest card 220 px or more (another
// than the basket's if it can).
function layout(cards) {
  const slots = [...cards.map((c) => ({ el: c.el, zone: "top-right" })), ...cards.filter((c) => c.width >= 200).map((c) => ({ el: c.el, zone: "top-left" }))];
  const nests = [slots[0] || null, slots[1] || null], mid = cards.filter((c) => c.width >= 160);
  const b = mid.find((c) => !nests[0] || c.el !== nests[0].el) || mid[0];
  const wide = cards.filter((c) => c.width >= 220).sort((x, y) => y.width - x.width), lawn = wide.find((c) => !b || c.el !== b.el) || wide[0];
  return { nests, basket: b ? { el: b.el, at: 0.42 } : null, lawn: lawn ? { el: lawn.el } : null };
}

// ---- the scenery
const live = (d) => (d && !d.dead ? d : null);
const squash = (run, el) => el && run.fx(el, [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.85)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 380, easing: "ease-out" });
// A hat (i: 0 the straw hat, 1 the bonnet) in its corner, as the date has
// it: as it sits, a nest of grass, the nest with two small pastel eggs.
function nestOn(run, i, D) {
  const W = run.eu, key = `nest${i}`, at = W.at.nests[i], S = sprites(), sp = S.hats;
  if (W[key]) return live(W[key]);
  if (!at) return null;
  return (W[key] = run.decorate({
    id: NEST_IDS[i], zone: at.zone, w: sp.w, h: sp.h + NEST_TOP, inset: 14, sink: 2, data: { el: at.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const made = !!D.st.made[i], filled = made && !!D.st.filled[i], E = eggArt(EU_NEST_EGGS);
      box.el.innerHTML = (filled ? [3, 15].map((x, k) => frameHtml(E, eggFrame(E, 2 * i + k), x, 0, { attrs: "data-nest-egg" })).join("") : "")
        + frameHtml(sp, 2 * i + (made ? 1 : 0), 0, NEST_TOP, { foot: true, attrs: `data-eu="nest" data-made="${+made}" data-filled="${+filled}"` });
    },
    grow: (box) => { box.el.style.transformOrigin = "50% 100%"; run.fx(box.el, [{ transform: "scale(.85)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 500, easing: "ease-out" }); },
  }));
}
// A nest changed (made, or filled): marked first, then drawn with a squash on view.
function nestMark(run, D, i, what) {
  if (D.st[what][i]) return;
  D.st = { ...D.st, [what]: D.st[what].map((v, k) => v || k === i) };
  const d = live(run.eu[`nest${i}`]);
  if (!d) return;
  DECOR.redraw(d);
  const box = firstBox(d);
  if (box) { squash(run, box.el.querySelector('[data-eu="nest"]')); box.el.querySelectorAll("[data-nest-egg]").forEach((el) => run.fx(el, [{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 500, easing: "ease-out" })); }
}
// The hare's basket, standing full on its card.
const basketHere = (run) => run.eu.at.basket && (run.eu.basket = basketOn(run, { ...EU_BASKET, fill: BASKET_FULL, card: run.eu.at.basket.el, at: run.eu.at.basket.at }));
// The lawn along the top of its card: tufts of grass and the finish stake at its right end.
function lawnOn(run) {
  const W = run.eu, at = W.at.lawn, S = sprites();
  if (W.lawn) return live(W.lawn);
  if (!at) return null;
  return (W.lawn = run.decorate({
    id: "lawn", zone: "top", inset: 10, sink: 2, h: S.stake.h, data: { el: at.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const T = S.tuft, f = box.ctx && box.ctx.family === "snow" ? 1 : 0;
      let h = "";
      for (let x = 0; x + T.w <= box.w; x += T.w) h += frameHtml(T, f, x, box.h - T.h);
      box.el.innerHTML = h + frameHtml(S.stake, 0, box.w - FINISH_IN - S.stake.w / 2, 0, { attrs: 'data-eu="finish"' });
    },
  }));
}
// The window's eggs on the spots this date keeps (eggSpotsKept), none
// beside the nests or the basket. there: every egg hidden already (a
// window that opened after dawn, or passed from dawn into the morning).
function eggsFor(run, D, there) {
  const W = run.eu;
  if (W.eggs) {
    const d = live(W.eggs);
    if (d && there) d.data.spots.forEach((s) => { if (s.frame < 0 && !s.found) eggSet(run, d, s, s.egg); });
    return d;
  }
  const cards = upperCards(DECOR.forDecor(run.owner), 80), b = W.at.basket;
  const avoid = W.at.nests.filter(Boolean).map((s) => (s.zone === "top-left" ? { el: s.el, from: 0, to: 0.42 } : { el: s.el, from: 0.58, to: 1 }));
  if (b) avoid.push({ el: b.el, from: b.at - 0.16, to: b.at + 0.16 });
  D.spots = eggSpotsKept(D.spots, cards, EGGS_N, { there, avoid, egg: (i) => i % EGGS_N });
  return (W.eggs = eggsOn(run, D.spots, { sprite: eggArt(EU_EGGS), hidden: true }));
}
function scenery(run, p, D) {
  const W = run.eu;
  W.at = W.at || layout(upperCards(DECOR.forDecor(run.owner), 100, 0.8));
  if (p.made) D.st = { ...D.st, made: [true, true] };
  // every egg left already: the nests filled; redrawn where this window drew them empty (from dawn into the morning)
  if (p.there) { [0, 1].forEach((i) => nestMark(run, D, i, "filled")); D.st = { ...D.st, basket: true }; }
  if (p.hats) [0, 1].forEach((i) => nestOn(run, i, D));
  if (p.basket && (D.st.basket || p.lawn) && !(p.lawn && W.at.lawn && W.at.basket && W.at.lawn.el === W.at.basket.el)) basketHere(run);
  if (p.eggs) eggsFor(run, D, p.there);
  if (p.lawn) lawnOn(run);
}
// What the date has seen, for plan().
function stateOf(D) {
  const s = D.spots || [];
  return { made: D.st.made.every(Boolean), filled: D.st.filled.every(Boolean), basket: !!D.st.basket, hidden: s.length > 0 && s.every((x) => x.frame >= 0), found: s.length > 0 && s.every((x) => x.found) };
}

// ---- the children
const FIT = { umbrella: [2, -18], mouth: [4, 10], glow: 70 };
const dress = (run, el, look, who) => LOOKS.dress(run, el, look, { ...FIT, strips: { snow: sprites()[`${who}Snow`] } });
const kidOf = (side) => (side > 0 ? "kidPink" : "kidBlue");
// Where a nest is, for a walker's stop: its card and the middle of its box.
function nestStop(run, i) {
  const d = live(run.eu[`nest${i}`]), box = d && firstBox(d);
  return box ? { el: box.card.el, x: box.x + box.w / 2, nest: i } : null;
}

// ---- the scenes
// The small hours before Easter Eve: the hats, nobody.
async function calm(run) {
  await run.sleep(9000);
}
// Easter Eve: a child turns each hat still a hat into a nest of grass; both
// made: a child looks at them and goes. The hats are indoors or at the
// door: the child going from hat to hat is indoors (LOOKS.of's indoor);
// the walk by, where no hat can be reached, is out of doors.
async function nests(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), who = kidOf(run.euSide), look = LOOKS.of(ctx), inside = LOOKS.of(ctx, { indoor: true }), make = p.scene === "nests";
  const targets = [0, 1].filter((i) => !make || !D.st.made[i]).map((i) => nestStop(run, i)).filter(Boolean);
  const r = targets.length ? await eggVisit(run, { sprite: S[who], name: "child", side: run.euSide, look: inside, frames: KID_FRAMES, dress: (el) => dress(run, el, inside, who), reach: 18 }, targets, async (t, a, C) => {
    if (!make) return C.wait(1500);
    C.pose(a, STOOP);
    if (!(await C.wait(700))) return false;
    nestMark(run, D, t.nest, "made");
    if (!(await C.wait(500))) return false;
    C.pose(a, STAND);
    return C.wait(300);
  }) : null;
  if (!r) {
    // no hat on a card a child can walk: the nests are made all the same (nothing holds the story back), and a child walks by
    if (make) [0, 1].forEach((i) => nestMark(run, D, i, "made"));
    await cardPass(run, { sprite: S[who], name: "child", side: run.euSide, look, dress: (el) => dress(run, el, look, who) });
  }
  await run.sleep(1400);
}
// Easter Sunday before it is light: the hare hides eggs, fills the nests and sets its basket down.
async function leave(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const W = run.eu, left = (D.spots || []).filter((s) => s.frame < 0).length;
  const stops = [0, 1].filter((i) => !D.st.filled[i]).map((i) => nestStop(run, i)).filter(Boolean);
  const b = W.at.basket, bc = b && !D.st.basket && left <= 3 && DECOR.forDecor(run.owner).find((k) => k.el === b.el);
  if (bc) stops.push({ el: b.el, x: bc.left + bc.width * b.at, basket: true });
  await harePass(run, ctx, {
    side: run.euSide, hide: W.eggs, n: 3, stops,
    // the basket it brings stays heaped (it brings more than it hides): a fill above full, which the family keeps at full
    pannier: D.st.basket ? null : basketArt(EU_BASKET).basket, fill: BASKET_FULL + EGGS_N,
    onStop: async (st, a, C) => {
      if (st.nest != null) { nestMark(run, D, st.nest, "filled"); return C.wait(800); }
      D.st = { ...D.st, basket: true };
      const pan = a.el.querySelector('[data-look="pannier"]');
      if (pan) pan.remove();
      basketHere(run);
      return C.wait(900);
    },
  });
  await run.sleep(1400);
}
// The hare hops past and rests by the basket (all left; the evening; Monday night).
async function hare(run, ctx) {
  if (!(await run.settle(1500))) return;
  const b = live(run.eu.basket), box = b && firstBox(b);
  await harePass(run, ctx, { side: run.euSide, stops: box ? [{ el: b.data.el, x: box.x + box.w / 2 }] : null, onStop: (st, a, C) => C.wait(1200) });
  await run.sleep(1400);
}
// A child with a basket hunts the hidden eggs; all found, a child walks past with the full basket.
async function hunt(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), who = kidOf(run.euSide), found = (D.spots || []).filter((s) => s.found).length;
  await eggHunt(run, ctx, {
    eggs: p.scene === "hunt" ? run.eu.eggs : null, sprite: S[who], name: "child", side: run.euSide, frames: KID_FRAMES,
    wear: { ...FIT, strips: { snow: S[`${who}Snow`] } },
    basket: basketArt(EU_KID_BASKET).basket, basketAt: EU_BASKET_AT, fill: p.scene === "hunt" ? Math.min(BASKET_FULL, found) : BASKET_FULL,
  });
  await run.sleep(1400);
}
// Easter Monday: two children push rolling eggs along the lawn with long-handled spoons; the first at the stake hops.
async function roll(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), d = live(run.eu.lawn), box = d && firstBox(d), k = look.hurry ? LOOKS.HURRY : 1;
  const room = S.kidPinkPush.h + (look.acc === "umbrella" ? 18 : 4), c = box && DECOR.forPass(run.owner).find((q) => q.el === box.card.el && q.room >= room);
  const leg = c ? { c, x0: c.l + 20, x1: c.r - 20, y: c.top - (c.cap ? 2 : 0) } : null;
  const fast = Math.random() < 0.5 ? 0 : 1, loops = new Map();
  await castPass(run, { side: 1, legs: leg ? [leg] : null, speed: 30 * k, stand: PUSH_STAND }, async (C, L) => {
    const kids = ["kidPink", "kidBlue"].map((who, i) => C.actor(S[`${who}Push`], "child", {
      speed: (i === fast ? 36 : 29) * k, cycle: 640,
      dress: (el) => {
        dress(run, el, look, who);
        wearFrame(el, S.spoon, SPOON_AT[0], SPOON_AT[1], "spoon");
        const egg = wearFrame(el, S.roll, EGG_AT[0], EGG_AT[1], "egg", 4 * i);
        loops.set(el, run.loop(egg.querySelector("img"), S.roll.w, 900, 4, 4 * i));
      },
    }));
    if (!L) { await Promise.all(kids.map((a, i) => C.wait(i * 1400).then((ok) => ok && C.stroll(a, 1, 9000)))); return; }
    const fin = Math.max(leg.x0 + 40, Math.min(c.r - 12, box.x + box.w - FINISH_IN) - REACH);
    let first = null;
    await Promise.all(kids.map((a, i) => C.wait(i * 300)
      .then((ok) => ok && C.drop(a, leg, leg.x0 + (i ? 0 : 16), 1))
      .then((ok) => ok && C.walk(a, leg, fin - (i ? 4 : 0)))
      .then(async (ok) => {
        if (!ok) return false;
        loops.get(a.el).cancel();
        if (!first) { first = a; if (!(await C.jump(a, a.x, a.y, 14, JUMP, 520))) return false; C.pose(a, PUSH_STAND); }
        return C.wait(i ? 900 : 1300);
      })
      .then((ok) => ok && C.exit(a, 1))));
  });
  await run.sleep(1400);
}
const SCENES = { calm, nests, look: nests, leave, watch: hare, evening: hare, night: hare, hunt, basket: hunt, roll };

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh); each mark is set the moment it happens.
function dateState(run) {
  const o = run.owner, had = o.euDate;
  return had && had.day === run.day ? had : (o.euDate = { day: run.day, st: { made: [false, false], filled: [false, false], basket: false }, spots: null });
}
async function easter(run, ctx) {
  run.eu = run.eu || {};
  run.euSide = -(run.euSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, stateOf(D));
  scenery(run, p, D);
  await SCENES[p.scene](run, ctx, p, D);
}

defineSeason({
  id: "easter-us",
  name: "Easter",
  since: "0.2.8",
  cultures: ["usa"],
  date: DATE.westernEaster(0, 2),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: easter,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the nests", id: "nest-hat", min: 1 },
  },
  internals: {
    ART, EU_PAL, PEOPLE, KID, PUSH, HATS, SPOON, ROLLS, TUFT, STAKE, EU_PASTEL, EU_EGGS, EU_NEST_EGGS, EU_BASKET, EU_KID_BASKET, KID_FRAMES, EGGS_N, NEST_IDS,
    JUMP, SLIP, STAND, STOOP, PUSH_STAND, plan, layout, sprites, eggsFor, stateOf, dateState,
  },
});
} // end of the show's own code
}
