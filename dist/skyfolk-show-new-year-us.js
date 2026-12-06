// Skyfolk 0.2.6, show file "new-year-us": built from src/seasons/new-year-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "new-year-us";
export const helpers = ["fireworks","midnight","trail"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorNamed, boxesOf, breath, byTop, cardPass, castPass, confettiFall, confettiOn, defineSeason, evening, firstBox, follow, followTrail, fr, frameHtml, fwRects, fwVolley, glowHtml, grid, lazyArt, midnightBeat, out, perches, px, rule, smallHours, snowTop, sweat } = K;
{ // the show's own code
// new-year-us: New Year in the United States, 31 Dec–1 Jan (31 Dec: a plain ball at the top of its pole on a card; a passer-by looks up at it in the morning and a crowd in winter coats gathers by it in the afternoon; in the evening the ball is lit and the crowd puts on paper hats, then the lit ball slides down the pole, confetti falls, horns and rattles sound and fireworks go up above the cards; 1 Jan: confetti lies on the cards, two of the crowd walk home in their hats in the small hours, a quiet walk by day and in the evening)
//
// A street story; every card is a stretch of street. Only what the sources
// record (their ids in the show's research notes): a ball on a pole, lit
// in the early evening (s99, s100), sliding down the pole in the last
// minute while the crowd watches, the year begun when it reaches the
// bottom (s36, s99, s100, s101, s102), a crowd in winter coats (s36, s99,
// s100, s101), paper hats (s100, s101), horns and rattles (s36, s99, s100,
// s101), confetti falling at midnight (s36, s100, s101, s102) and lying
// afterwards (s101), fireworks at midnight (s36; one volley within the
// fireworks family's limits, docs/DECISIONS.md, "Fireworks only where
// midnight fireworks are what people do"), the quiet public holiday on
// 1 January (s1, s2). The show's own, not the sources': the pole stands on
// a card (a town's own, nowhere in particular), the passer-by, the walk
// home and the quiet walk on the 1st. No building, no sign, no maker's
// mark, no brand, no kiss or glass (one source only), no black-eyed peas
// (the South only), no numbers or text: the countdown is the ball's slow
// slide.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   31 Dec: in the small hours, at dawn and in the morning a passer-by
//     stops at the pole and looks up at the dark ball; in the afternoon the
//     crowd (two grown-ups, a child, a third grown-up) gathers by the pole
//     and waits in the cold; in the evening (the midnight family's
//     "before": dusk, or a night whose sun is not rising), by what the date
//     has seen: at dusk, while the ball is dark, it is lit and the crowd
//     puts on paper hats; once lit, the drop (the ball slides down one art
//     pixel at a time, then confetti falls, horns and rattles, the child
//     cheers, a volley and a gold finale never over the crowd or the pole;
//     the confetti then lies on the cards); once dropped, the crowd still
//     under the ball at the foot of the pole with horns and rattles, a late
//     rocket or two. The date keeps what was seen (the ball lit, how far it
//     has come down, the drop done): nothing goes back, a drop cut short
//     goes on from where the ball is.
//   1 Jan: confetti along the card tops; in the small hours ("after") the
//     ball still lit at the foot of its pole and two of the crowd walk home
//     in their hats; by day and in the evening the pole is gone and a
//     parent and the child walk slowly over the cards, a little confetti
//     left in the evening.
// Weather (LOOKS on every walker; the fireworks family's rule for the sky):
// umbrellas in rain and storm, snow on heads, lantern glow at night and in
// fog, a hurry in storms, one slip on ice, breath in a frost, sweat in the
// heat; no rockets in a storm or exceptional weather (the horns and
// rattles still sound), glows in the fog, every third rocket fizzles in
// the rain; the ball's glow is steady; the confetti lies on the snow.

// ---- art
const NY_PAL = {
  ...PAL,
  c: "#b8323a", m: "#2c3e66", f: "#2f6b4f", j: "#a8714a", h: "#7d838c", i: "#c3c8d0", q: "#f2c443", t: "#fff1c4", p: "#f49ac1", z: "#8e5bc4",
}; // c red coat, m navy coat, f green coat, j a darker skin, h i steel dark and light, q gold, t warm white, p pink, z purple paper
// Template capitals (and s, the skin) → palette letters; unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Zs]/g, (ch) => map[ch] || (ch === "s" ? "s" : "."))));

// A grown-up, 12 × 18, facing right, two clear rows on top for the paper
// hat: H hair, W scarf, C a long winter coat, L trousers, B boots. Frames:
// walk 0–3, jump 4, slip 5, stand 6, horn 7 (a paper horn at the mouth),
// rattle 8 and 9 (the front arm up, a small wooden rattle, two tilts), cheer 10.
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...WWWWWW...", "..CCCCCCCC..", "..CCCCCCCs..", "..sCCCCCC...", "...CCCCCC...", "...CCCCCC...", "...CCCCCC..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  A_STAND, A_STAND, A_STAND, A_STAND, A_STAND,
];
const A_RATTLE = (x) => ({ [-2]: `....${".".repeat(x - 4)}bb`.padEnd(12, "."), [-1]: `${".".repeat(x)}bb`.padEnd(12, "."), 0: "....HHHH.s..", 1: "...HHHHHH.C.", 2: "...Hsssss.C.", 3: "...Hsssks.C.", 4: "....ssss.C..", 5: "...WWWWWWC..", 7: "..CCCCCCC..." });
const A_ARMS = [
  {}, { 7: "..CCCCCCCC..", 8: ".sCCCCCC...." }, {}, { 7: "..CCCCCCCC..", 8: ".sCCCCCC...." },
  { 5: "s..WWWWWW..s", 6: ".CCCCCCCCCC.", 8: "...CCCCCC..." }, { 7: "sCCCCCCCCCCs", 8: "...CCCCCC..." }, {},
  { 3: "...Hsssks..r", 4: "....ssssqqqr", 5: "...WWWWWWs.r", 6: "..CCCCCCCs..", 7: "..CCCCCCC..." },
  A_RATTLE(9), A_RATTLE(10),
  { 2: ".s.Hsssss.s.", 3: ".C.Hsssks.C.", 4: "..C.ssss.C..", 6: "..CCCCCCCC..", 7: "..CCCCCCCC..", 8: "...CCCCCC..." },
];
// Rows above the head (keys -2, -1: the two clear rows) go into the clear rows.
const build = (top, arms, legs, w) => arms.map((a, i) => [a[-2] || ".".repeat(w), a[-1] || ".".repeat(w), ...fr(top, Object.fromEntries(Object.entries(a).filter(([k]) => +k >= 0))), ...legs[i]]);
const ADULT = build(A_TOP, A_ARMS, A_LEGS, 12);
// The child, 10 × 15, the same eleven frames.
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hsssks..", "...ssss...", "..WWWWWW..", "..CCCCCC..", "..CCCCCCs.", "..sCCCC...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const K_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["....LLL...", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], K_STAND, K_STAND, K_STAND, K_STAND, K_STAND,
];
const K_RATTLE = (x) => ({ [-2]: `${".".repeat(x)}bb`.padEnd(10, "."), [-1]: `${".".repeat(x)}bb`.padEnd(10, "."), 0: "...HHHH.s.", 1: "..HHHHHH.C", 2: "..Hsssss.C", 3: "..Hsssks.C", 4: "...ssss.C.", 5: "..WWWWWWC.", 7: "..CCCCCC.." });
const K_ARMS = [
  {}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCC...." },
  { 5: "s.WWWWWW.s", 6: ".CCCCCCCC." }, { 7: "sCCCCCCCCs", 8: "...CCCC..." }, {},
  { 3: "..Hsssks.r", 4: "...ssssqqr", 5: "..WWWWWWsr", 6: "..CCCCCCC.", 7: "..CCCCCC.." },
  K_RATTLE(7), K_RATTLE(8),
  { 2: "s.Hsssss.s", 3: "C.Hsssks.C", 4: ".C.ssss.C.", 6: "..CCCCCC..", 7: "..CCCCCC..", 8: "...CCCC..." },
];
const KID = build(K_TOP, K_ARMS, K_LEGS, 10);
const JUMP = 4, SLIP = 5, STAND = 6, HORN = 7, RATTLE = 8, RATTLE2 = 9, CHEER = 10;
// The crowd: who (the actor's name), the figure and its colours.
const PEOPLE = {
  neighbour: { name: "neighbour", frames: ADULT, tint: { H: "a", W: "y", C: "c", L: "k", B: "k" } },
  parent: { name: "parent", frames: ADULT, tint: { H: "l", W: "r", C: "m", L: "k", B: "a", s: "j" } },
  kid: { name: "kid", frames: KID, tint: { H: "b", W: "y", C: "u", L: "k", B: "d", s: "j" } },
  friend: { name: "friend", frames: ADULT, tint: { H: "k", W: "v", C: "f", L: "a", B: "k" } },
};
const CROWD = Object.keys(PEOPLE);
const people = (who) => tint(PEOPLE[who].frames, PEOPLE[who].tint);

// A paper hat, 5 × 3: a striped cone with a bobble, pinned on the head
// (HAT_AT: px from the figure's frame) in its wearer's colours.
const HAT = ["..T..", ".PSP.", "PSPSP"];
const HATS = { neighbour: { T: "y", P: "r", S: "q" }, parent: { T: "q", P: "u", S: "t" }, kid: { T: "y", P: "p", S: "z" }, friend: { T: "r", P: "e", S: "q" } };
const HAT_AT = [6, 0];

// The pole, 11 × 34, on a small base; the ball, 11 × 11, as wide as the
// pole's base, faceted (square facets between seams, so by day it reads as
// the ball and not a street lamp): dark steel (0), lit warm white facets
// on gold seams (1). BALL_END: the ball's lowest place (art px down the
// pole from the top); each step of its slide is one art pixel.
const POLE = [".....h.....", ...Array(30).fill(".....i....."), "....hhh....", "...hhhhh...", "..hhhhhhh.."];
const BALL_DARK = ["...hhhhh...", "..hiihiih..", ".hhhhhhhhh.", "hihiihiihih", "hihiihiihih", "hhhhhhhhhhh", "hihiihiihih", "hihiihiihih", ".hhhhhhhhh.", "..hiihiih..", "...hhhhh..."];
const BALL = [BALL_DARK, BALL_DARK.map((r) => r.replace(/h/g, "q").replace(/i/g, "t"))];
const BALL_END = 19, STEP = 300;

const NY = (frames, o = {}) => ({ frames, pal: NY_PAL, ...o });
const ART = {
  ...Object.fromEntries(CROWD.flatMap((who) => [[who, NY(people(who))], [`${who}Snow`, NY(snowTop(people(who), { rel: true }), { ring: false })], [`${who}Hat`, NY(tint([HAT], HATS[who]))]])),
  pole: NY([POLE]), ball: NY(BALL),
};
const sprites = lazyArt(ART);
// The fireworks' pairs (the family keeps the limits) and the gold willow at the end; the confetti's colours.
const NY_SKY = [["#ffc94a", "#f39a3a"], ["#e8423f", "#ffc94a"], ["#7bc8f6", "#f49ac1"], ["#6fd38a", "#ffc94a"]];
const NY_FINALE = { n: 2, shape: "willow" };
const NY_CONFETTI = ["#d63a33", "#f2c443", "#2d5ea8", "#3f9a4a", "#f49ac1", "#a46bd6"];

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen, kept on the card (lit: the ball was lit;
// pos: how far it has come down; dropped: it reached the bottom).
// → { day, scene, again, ball, lit, hats, paper }: ball, the ball's place
// on the pole (null: no pole); lit; hats: the crowd in paper hats; paper:
// the confetti's density on the cards (0: none).
function plan(ctx, st = {}) {
  const day = Math.min(1, Math.max(0, ctx.dayIndex || 0)), beat = midnightBeat(ctx, 0), small = smallHours(ctx);
  const none = { day, again: false, ball: null, lit: false, hats: false, paper: 0 };
  if (day === 1) {
    if (beat === "after" || small) return { ...none, scene: "home", ball: BALL_END, lit: true, hats: true, paper: 1.2 };
    return evening(ctx) ? { ...none, scene: "stroll", paper: 0.4 } : { ...none, scene: "newday", paper: 1 };
  }
  if (beat === "before") {
    if (st.dropped) return { ...none, scene: "late", again: true, ball: BALL_END, lit: true, hats: true, paper: 0.6 };
    if (!st.lit && ctx.phase === "dusk") return { ...none, scene: "lit", ball: 0 };
    return { ...none, scene: "drop", ball: Math.max(0, Math.min(BALL_END, st.pos || 0)), lit: true, hats: true };
  }
  if (small || ctx.phase === "dawn" || ctx.phase === "morning") return { ...none, scene: "quiet", ball: 0 };
  return { ...none, scene: "gather", ball: 0 };
}

// ---- the pole and the ball
// Whether no other card (all: every card measured) reaches into the strip
// above card c from x0 to x1, h px tall (pure): the pole and its crowd
// would cover nothing there.
const clearAbove = (all, c, x0, x1, h) => !all.some((k) => k.el !== c.el && k.left < x1 && k.left + k.width > x0 && k.top < c.top && k.top + (k.height || 0) > c.top - h);
// The pole's card (pure): the widest card in the upper part of the screen
// with room for it and the crowd, one with nothing above the pole and the
// crowd (CROWD_W px left of it) first; on a dense grid, where every card has
// one above, the widest as before (the pole is thin and stands in the
// top-right corner, where a tile above is usually empty). → the card or undefined
const CROWD_W = 130;
function poleCard(cards, all, h, w) {
  const ok = byTop(cards, (k) => k.room >= h + 6 && k.r - k.l >= 180), up = ok.filter((k) => k.top < innerHeight * 0.6);
  const by = (up.length ? up : ok).slice().sort((m, n) => n.r - n.l - (m.r - m.l) || m.top - n.top);
  return by.find((k) => clearAbove(all, k, k.left + k.width - 16 - w - CROWD_W, k.left + k.width - 16, h)) || by[0];
}
// The window's pole (made once per window) in the top-right corner of its
// card (poleCard); null without one (asked again, it tries again). o: the
// ball's first place and light ({ pos, lit }).
function pole(run, o = {}) {
  const W = run.ny, S = sprites();
  if (W.pole) return W.pole.dead ? null : W.pole;
  const c = poleCard(DECOR.forPass(run.owner), perches(run.owner), S.pole.h, S.pole.w);
  if (!c) return null;
  return (W.pole = run.decorate({
    id: "pole", zone: "top-right", w: S.pole.w, h: S.pole.h, inset: 16, sink: 2, data: { el: c.el, pos: o.pos || 0, lit: !!o.lit },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const { pos, lit } = box.data, bx = (S.pole.w - S.ball.w) / 2;
      box.el.innerHTML = frameHtml(S.pole, 0, 0, 0, { attrs: 'data-ny="pole"' })
        + `<div data-ny="ball" data-pos="${pos}" data-lit="${lit ? 1 : 0}" style="position:absolute;left:${bx}px;top:0;width:${S.ball.w}px;height:${S.ball.h}px;transform:translateY(${pos * 2}px)">`
        + (lit ? glowHtml(46, S.ball.w / 2, S.ball.h / 2) : "") + frameHtml(S.ball, lit ? 1 : 0, 0, 0, { style: "z-index:1" }) + "</div>";
    },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-8px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// The ball one place further down (no redraw: the ball's own box moves).
function ballTo(d, pos) {
  d.data.pos = pos;
  for (const b of boxesOf(d)) {
    const g = b.el.querySelector('[data-ny="ball"]');
    if (g) { g.style.transform = `translateY(${pos * 2}px)`; g.dataset.pos = String(pos); }
  }
}
// The ball as the plan has it: lit or dark with a soft dip when that changes on view, at its place.
function setBall(run, d, pos, lit) {
  if (!d || d.dead) return;
  if (d.data.lit === lit) return ballTo(d, pos);
  Object.assign(d.data, { pos, lit });
  DECOR.redraw(d);
  if (d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.3, offset: 0 }], { duration: 300, easing: "ease-out" });
}
// The ball lights up at the top of its pole: a lamp coming on, its glow
// fading in over 600 ms (no sparkle, nothing that pops).
function lightUp(run, d) {
  if (!d || d.dead || d.data.lit) return;
  d.data.lit = true;
  DECOR.redraw(d);
  for (const b of boxesOf(d)) for (const g of b.el.querySelectorAll('[data-ny="ball"] .glow')) run.fx(g, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-in-out" });
}
function scenery(run, ctx, p) {
  if (p.ball != null) { const had = run.ny.pole, d = pole(run, { pos: p.ball, lit: p.lit }); if (had) setBall(run, d, p.ball, p.lit); }
  if (p.paper) run.ny.paper = confettiOn(run, p.paper, NY_CONFETTI);
}

// ---- the people
const FIT = { kid: { umbrella: [2, -14], mouth: [4, 14], glow: 70 }, adult: { umbrella: [4, -14], mouth: [6, 14], glow: 80 } };
const wearOf = (who) => { const fit = who === "kid" ? FIT.kid : FIT.adult; return { umbrella: fit.umbrella, strips: { snow: sprites()[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth }; };
// The paper hat on (once).
const hatOn = (run, el, who) => { if (el && !el.querySelector('img[data-look="hat"]')) run.wear(el, sprites()[`${who}Hat`], HAT_AT[0], HAT_AT[1], "hat"); };
function dress(run, el, look, who, hat) {
  LOOKS.dress(run, el, look, wearOf(who));
  if (hat) hatOn(run, el, who);
}
const stand = (A) => A.map((a) => [a, STAND]);
// The noise at midnight, each in turn: a horn, a rattle, the child cheering and hopping, a horn and a cheer.
const NOISE = [[HORN, STAND], [RATTLE, RATTLE2], [CHEER, JUMP], [CHEER, HORN]];
const noise = (A) => A.map((a, i) => [a, a.who === "kid" ? NOISE[2] : NOISE[i % 4 === 2 ? 3 : i % 4]]);
// Hold poses on the card; strolling along the bottom (no cards), only wait.
const pose = (C, g, poses, ms) => (g ? C.hold(poses, ms, 300) : C.wait(ms));
// A follower's frame from its movement on the trail: walking, jumping or standing.
function trailPose(run, s, m) {
  const f = Math.abs(m.dy) > 1.5 ? JUMP : Math.abs(m.dx) > 0.3 ? -1 : STAND;
  if (s.frame === f) return;
  s.frame = f;
  if (s.loops) s.loops.forEach((a) => a.cancel());
  s.loops = null;
  const imgs = [...s.el.querySelectorAll("img.st")];
  if (f < 0) s.loops = imgs.map((img) => run.loop(img, s.w, s.cycle, 4));
  else imgs.forEach((img) => { img.style.transform = `translateX(${-f * s.w}px)`; });
}
// Two walk over the cards, one on the other's trail.
async function together(run, ctx, lead, follow, o = {}) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), cycle = o.cycle || 480;
  run.nySide = -(run.nySide || -1);
  const p = cardPass(run, { sprite: S[lead], name: lead, side: run.nySide, look, speed: o.speed, cycle, dress: (el) => dress(run, el, look, lead, o.hats) });
  const el = run.actor(S[follow], follow);
  dress(run, el, look, follow, o.hats);
  const [, ok] = await Promise.all([p, followTrail(run, actorNamed(run, lead), [{ el, lag: 950, cycle: cycle / (look.hurry ? LOOKS.HURRY : 1), frame: null, loops: null }], { pose: (s, m) => trailPose(run, s, m) })]);
  await run.sleep(1600);
  return ok;
}
// The crowd (who) walks onto the pole's card, stands in a row beside the
// pole facing it, plays beat(C, A, g) (g: their leg; null strolling along
// the bottom without cards), and walks off the way it came.
async function crowd(run, ctx, p, who, beat) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), W = run.ny, d = W.pole && !W.pole.dead ? W.pole : null, b = d && firstBox(d);
  const c = d ? DECOR.forPass(run.owner).find((k) => k.el === d.data.el && k.room >= S.neighbour.h) : null;
  const legs = c ? [{ c, x0: c.l + 22, x1: Math.max(c.l + 60, (b ? b.x : c.r - 42) - 14), y: c.top - (c.cap ? 2 : 0) }] : null;
  await castPass(run, { side: 1, legs, speed: 54, stand: STAND }, async (C, L) => {
    const A = who.map((k) => Object.assign(C.actor(S[k], k, { dress: (el) => dress(run, el, look, k, p.hats) }), { who: k }));
    W.crowd = A;
    if (!L) {
      const v = beat(C, A, null);
      await Promise.all(A.map((a, i) => C.wait(i * 700).then((ok) => ok && C.stroll(a, 1, 9000))));
      return v;
    }
    const g = L[0], gap = Math.min(26, (g.x1 - g.x0) / A.length);
    const here = await Promise.all(A.map((a, i) => C.wait(i * 600).then((ok) => ok && C.drop(a, g, g.x0, 1)).then((ok) => ok && C.walk(a, g, g.x1 - i * gap))));
    if (!here.every(Boolean) || !(await beat(C, A, g))) return;
    await Promise.all(A.map((a, i) => C.wait((A.length - 1 - i) * 350).then((ok) => ok && C.walk(a, g, g.x0)).then((ok) => ok && C.exit(a, -1))));
  });
  await run.sleep(1200);
}
// A volley that keeps off the crowd (a little wider and taller: a raised rattle) and off the pole.
const volley = (run, ctx, A, o) => fwVolley(run, ctx, { colours: NY_SKY, shape: ["ring", "double", "ring", "willow"], avoid: () => fwRects([...A, run.ny.pole], { pad: 12, up: 24 }), ...o });
// The noise for rounds rounds at least, and on until the volley v is over.
async function cheer(C, A, g, v, rounds) {
  let over = false;
  v.then(() => { over = true; });
  for (let i = 0; i < rounds || !over; i++) if (!(await pose(C, g, noise(A), 900))) break;
  await v;
}

// ---- the scenes
// 31 Dec, the small hours, dawn and morning: a passer-by looks up at the dark ball.
const quiet = (run, ctx, p) => crowd(run, ctx, p, ["neighbour"], (C, A, g) => pose(C, g, stand(A), 2000));
// 31 Dec, afternoon: the crowd gathers by the pole and waits in the cold.
const gather = (run, ctx, p) => crowd(run, ctx, p, CROWD, (C, A, g) => pose(C, g, stand(A), 3400));
// 31 Dec, dusk: the ball is lit; the crowd puts on paper hats, one by one; a horn and a rattle.
const lit = (run, ctx, p, st) => crowd(run, ctx, p, CROWD, async (C, A, g) => {
  if (!(await pose(C, g, stand(A), 900))) return false;
  lightUp(run, run.ny.pole);
  st.lit = true;
  if (!(await pose(C, g, stand(A), 800))) return false;
  for (const a of A) {
    if (!(await pose(C, g, [[a, CHEER]], 450))) return false;
    hatOn(run, a.el, a.who);
  }
  return pose(C, g, A.map((a, i) => [a, i % 2 ? [RATTLE, RATTLE2] : STAND]), 2000);
});
// The evening: the ball slides down from where it is, one art pixel a
// step; at the bottom confetti falls and lies, horns and rattles, the
// volley and its finale.
const drop = (run, ctx, p, st) => crowd(run, ctx, p, CROWD, async (C, A, g) => {
  const d = run.ny.pole;
  st.lit = true;
  if (!(await pose(C, g, stand(A), 700))) return false;
  if (d && !d.dead) for (let k = st.pos || 0; k < BALL_END;) {
    if (!(await C.wait(STEP))) return false;
    st.pos = ++k;
    ballTo(d, k);
  }
  st.pos = BALL_END;
  st.dropped = true;
  confettiFall(run, NY_CONFETTI, { n: 40, ms: 6000, band: g ? { l: g.c.l - 20, r: g.c.r + 20, top: g.y - 170, bottom: g.y - 2 } : undefined });
  run.ny.paper = confettiOn(run, 0.6, NY_CONFETTI);
  await cheer(C, A, g, volley(run, ctx, A, { n: 4, finale: NY_FINALE }), 4);
  return !run.dead && pose(C, g, stand(A), 600);
});
// Later: still under the ball at the foot of the pole, horns and rattles, a late rocket or two.
const late = (run, ctx, p) => crowd(run, ctx, p, CROWD, async (C, A, g) => {
  await cheer(C, A, g, volley(run, ctx, A, { n: 1 + (Math.random() < 0.5 ? 1 : 0), wait: 800 }), 3);
  return !run.dead && pose(C, g, stand(A), 600);
});
const SCENES = {
  quiet, gather, lit, drop, late,
  // 1 Jan, small hours: two of the crowd walk home in their hats.
  home: (run, ctx) => together(run, ctx, "neighbour", "friend", { hats: true, speed: 50 }),
  // 1 Jan by day, and in the evening slower: a parent and the child walk over the confetti.
  newday: (run, ctx) => together(run, ctx, "parent", "kid", { speed: 46 }),
  stroll: (run, ctx) => together(run, ctx, "parent", "kid", { speed: 40, cycle: 640 }),
};

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh).
function dateState(run) {
  const o = run.owner, had = o.nyDate;
  return had && had.day === run.day ? had : (o.nyDate = { day: run.day, st: {} });
}
async function newYearUs(run, ctx) {
  run.ny = run.ny || {};
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, D.st);
  scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p, D.st);
}

defineSeason({
  id: "new-year-us",
  name: "New Year",
  since: "0.2.8",
  about: "Americans count down the last minute of the year together. At midnight there are cheers, horns, confetti and paper hats, and in the South a plate of black-eyed peas for luck.",
  cultures: ["usa"],
  date: DATE.fixed(12, 31, 1, 1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: newYearUs,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the crowd", select: '[data-sf-actor="neighbour"]' },
    decor: { name: "the ball on its pole", id: "pole", min: 1 },
  },
  internals: {
    ART, NY_PAL, PEOPLE, CROWD, ADULT, KID, HAT, HATS, POLE, BALL, BALL_END, NY_SKY, NY_FINALE, NY_CONFETTI,
    JUMP, SLIP, STAND, HORN, RATTLE, RATTLE2, CHEER, NOISE, CROWD_W, plan, people, sprites, clearAbove, poleCard,
  },
});
} // end of the show's own code
}
