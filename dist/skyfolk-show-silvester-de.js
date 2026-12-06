// Skyfolk 0.2.8, show file "silvester-de": built from src/seasons/silvester-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "silvester-de";
export const helpers = ["fireworks","midnight","sleigh","trail"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorNamed, blank, breath, bringerPass, bringerStops, cardPass, castPass, confettiOn, confettiSweep, defineSeason, dots, evening, firstBox, follow, followTrail, fr, frameHtml, fwRects, fwVolley, glowHtml, kit, lazyArt, midnightBeat, out, puff, px, rise, rule, smallHours, snowTop, stamp, sweat, upperCards } = K;
{ // the show's own code
// silvester-de: Silvester, New Year in Germany, 31 Dec–1 Jan (31 Dec: a child sets out the lucky charms in the morning, the host carries in the plate of doughnuts in the afternoon; in the evening tin is melted in a spoon over a candle and poured into water, glasses are raised and fireworks go up above the cards, and a guest bites the doughnut filled with mustard; 1 Jan: the firework paper lies on the cards, the guest walks home in the small hours, the host sweeps by day, a quiet stroll in the evening)
//
// A household story; every card is a room of the house. Only what the
// sources record (their ids in the show's research notes): the metal
// pouring with a spoon, a candle and a bowl of water (s9, s10), the pig,
// the four-leaf clover, the ladybird and the horseshoe (s9), the plate of
// doughnuts with one filled with mustard (s10), glasses raised at midnight
// (s9; plain glasses, the child's hands empty), private fireworks at
// midnight (s9, s10; one-off bursts within the fireworks family's limits,
// docs/DECISIONS.md, "Fireworks only where midnight fireworks are what
// people do"), the quiet first of January with the firework paper in the
// streets (s9, s10). The show's own, not the sources': the charms are
// handed round in the sources, here a child sets them out; the sources
// record the littered streets, the sweeping is the show's. No clock (none
// is recorded), no television, no brand, no pope, no text.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   31 Dec: in the small hours the host walks quietly past; at dawn and in
//     the morning the child walks to the charms' corner and sets them out
//     one by one; in the afternoon the host carries the plate of doughnuts
//     over the cards, the child follows, the plate appears; in the evening
//     (the midnight family's "before": dusk, or a night whose sun is not
//     rising) three scenes: the pouring, the midnight (three on a card,
//     glasses up, a volley and a gold finale never over them nor over the
//     show's things) and the late scene (the guest takes the mustard
//     doughnut and hops; a late rocket or two), each once a round, the
//     round kept on the card across the evening's windows: a window opens
//     with the first scene the round has not had (the pouring first at
//     dusk, the midnight first at night), and the midnight, while the round
//     has not had it, comes first or second in every window. What has
//     happened stays for the date (the charms out, the plate in, the tin
//     poured, the doughnut bitten): a scene seen again is a quiet look (the
//     child at the charms, the host at the tin's shape, the guest passing
//     the plate).
//   1 Jan: the paper along the card tops; in the small hours ("after") the
//     guest walks home; by day the host sweeps it where the broom passes;
//     at dusk and in the evening a little is left, the host and the child
//     stroll.
// Weather (LOOKS on every walker; the fireworks family's rule for the sky):
// umbrellas in rain and storm, snow on heads, lantern glow at night and in
// fog, a hurry in storms, one slip on ice, breath in a frost, sweat in the
// heat; no rockets in a storm or exceptional weather (the glasses are still
// raised), glows in the fog, every third rocket fizzles in the rain; the
// paper lies on the snow. The candle's flame is steady.

// ---- art
const SV_PAL = {
  ...PAL,
  x: "#f08a2c", f: "#ffd98a", i: "#b9bcc2", h: "#7d828a", c: "#d9a55b", t: "#d8b21c", p: "#f4a7b9", q: "#f3e3a0", j: "#2b6b37",
}; // x flame, f warm light, i tin, h iron grey, c crust, t mustard, p pig pink, q glass, j dark green
// Template capitals → palette letters ({ C: "r", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 14, facing right: B bobble, C cap, W scarf, P coat, L
// trousers. Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7, cheer 8 (both arms up, empty hands).
const K_TOP = ["....BB....", "...CCCC...", "..CCCCCC..", "..ssssss..", "..ssssks..", "...ssss...", "..WWWWWW..", "..PPPPPPs.", "..PPPPPP..", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".kkk..kkk."];
const K_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".kk....kkk"], ["...LLL....", "...LL.....", "...kkk...."], ["..LL..LL..", "..LL...LL.", "..kk...kkk"], ["....LLL...", "....LL....", "....kkk..."],
  [".LL...LL..", ".kk....kk.", ".........."], ["LL......LL", "LL......LL", "kk......kk"], K_STAND, K_STAND, K_STAND,
];
const K_ARMS = [{}, { 7: "..PPPPPPP.", 8: ".sPPPPP..." }, {}, { 7: "..PPPPPPP.", 8: ".sPPPPP..." }, { 6: "s.WWWWWW.s", 7: ".PPPPPPPP." }, { 7: "sPPPPPPPPs", 8: "...PPPP..." }, {}, { 5: "...ssss..s", 6: "..WWWWWWP.", 7: "..PPPPPP.." }, { 3: "s.ssssss.s", 4: "P.ssssksP.", 5: "P..ssss.P.", 6: ".PWWWWWWP.", 7: "..PPPPPP.." }];
const KID = K_LEGS.map((legs, i) => [".".repeat(10), ...fr(K_TOP, K_ARMS[i]), ...legs]);
// A grown-up, 12 × 17: H hair, J jumper, L trousers. Front hand (9, 8).
// Toast (8): the front arm up, a plain glass in the hand (q), above the head.
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...LLLLLL..."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".kk......kkk"], ["....LLLL....", "....LLL.....", "....LL......", "....kkk....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..kk.....kkk"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....kkk...."],
  ["..LL...LL...", ".LL.....LL..", ".kk......kk.", "............"], [".LL......LL.", "LL........LL", "kk........kk", "............"],
];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..kkk..kkk.."];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 4: "....ssss..s.", 5: "...JJJJJJ.J.", 6: "..JJJJJJJJ..", 7: "..JJJJJJJ..." }];
const A_TOAST = ["..........q.", ...fr(A_TOP, { 0: "....HHHH.qqq", 1: "...HHHHHH.q.", 2: "...Hsssss.s.", 3: "...Hsssks.J.", 4: "....ssss.J..", 5: "...JJJJJJJ..", 7: "..JJJJJJJ..." }), ...A_STAND];
const ADULT = [...[...A_LEGS, A_STAND, A_STAND].map((legs, i) => [".".repeat(12), ...fr(A_TOP, A_ARMS[i]), ...legs]), A_TOAST];
const PEOPLE = {
  kid: [KID, { B: "y", C: "u", W: "r", P: "v", L: "a" }],
  host: [ADULT, { H: "a", J: "d", L: "k" }],
  guest: [ADULT, { H: "o", J: "e", L: "u" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const JUMP = 4, STAND = 6, REACH = 7, TOAST = 8, CHEER = 8;

// The pouring kit, 22 × 9: a white candle, a spoon with a small piece of
// tin, a blue bowl of cold water. 0 at rest (candle out, the spoon on the
// table with the tin in it), 1 the candle lit and the spoon held over it,
// 2 the tin molten, 3 poured (its shape in the water, the spoon back).
const POUR_REST = 0, POUR_LIT = 1, POUR_MOLTEN = 2, POUR_DONE = 3;
const BOWL_AT = 13;
const POUR = [0, 1, 2, 3].map((f) => {
  const bowl = ["uuuuuuuuu", "ugggggggu", ".ugggggu.", "..uuuuu..", "...uuu..."];
  const at = [[1, 4, "k"]];
  for (let y = 5; y <= 8; y++) at.push([1, y, "n"], [2, y, "w"]);
  if (f >= POUR_LIT) at.push([1, 3, "x"], [1, 2, "y"]);
  if (f === POUR_LIT || f === POUR_MOLTEN) {
    const tin = f === POUR_MOLTEN ? "x" : "h";
    at.push([0, 1, "i"], [1, 1, tin], [2, 1, tin], [3, 1, "i"], [4, 0, "i"], [5, 0, "i"], [6, 0, "i"]);
  } else {
    at.push([5, 7, "i"], [6, 7, f === POUR_DONE ? "i" : "h"], [7, 7, "i"]);
    for (let x = 5; x <= 10; x++) at.push([x, 8, "i"]);
  }
  if (f === POUR_DONE) at.push([15, 5, "h"], [16, 5, "i"], [16, 6, "h"], [17, 6, "h"], [18, 5, "h"]);
  return dots(stamp(blank(22, 9), bowl, BOWL_AT, 4), at);
});
// The lucky charms, 24 × 5, in the order they are set out: the pig (pink),
// the four-leaf clover, the ladybird, the horseshoe; frame n: n are out.
const CHARM = [
  [0, ["..p.p.", ".pppp.", "dkpppp", ".ppppp", ".p..p."]],
  [7, ["ee.ee", "eeeee", ".eje.", "eeeee", "ee.ee"]],
  [13, ["..k..", ".rkr.", "rkrkr", "rrkrr", ".rrr."]],
  [19, ["h...h", "h...h", "h...h", "hh.hh", ".hhh."]],
];
const CHARMS = [0, 1, 2, 3, 4].map((n) => CHARM.slice(0, n).reduce((g, [x0, art]) => stamp(g, art, x0), blank(24, 5)));
// The plate of doughnuts, 18 × 5: four alike (the mustard one is a secret); 1: one taken.
const NUT = [".nc.", "cncc", "cccc"];
const PLATE = [[1, 5, 9, 13], [1, 5, 13]].map((xs) => [...xs.reduce((g, x0) => stamp(g, NUT, x0), blank(18, 3)), "wwwwwwwwwwwwwwwwww", ".iiiiiiiiiiiiiiii."]);
// Carried: the plate of doughnuts, the broom (held low ahead). Steam: the hiss.
const DISH = [".nc.nc.nc.", "cccccccccc", "wwwwwwwwww"];
const BROOM = ["b.......", ".b......", "..b.....", "...b....", "....b...", "....lll.", "...lllll"];
const STEAM = [".i.", "i..", ".i.", "..i", ".i."];

const SV = (frames, o = {}) => ({ frames, pal: SV_PAL, ...o });
const snowOf = (frames) => SV(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, SV(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  pour: SV(POUR), charms: SV(CHARMS), plate: SV(PLATE), dish: SV([DISH]), broom: SV([BROOM]), steam: SV([STEAM], { ring: false }),
};
const sprites = lazyArt(ART);
// The fireworks' colours (the family keeps the limits): pairs, and the gold willow at the end.
const SV_SKY = [["#e8423f", "#ffc94a"], ["#7bc8f6", "#ffc94a"], ["#6fd38a", "#f49ac1"]];
const SV_FINALE = { n: 2, shape: "willow" };
// The firework paper: firecracker red, dark red, grey, kraft brown; no streamers.
const SV_PAPER = ["#c8323c", "#8e2320", "#9aa0a6", "#b98a55"];
// What stands in the free top corners on the 31st, in this order.
const WANT = ["charms", "plate", "pour"];

// ---- the plan (pure; the unit tests pin it down)
// The evening's three scenes, by preference: at dusk the pouring first, at night the midnight.
const EVE = { dusk: ["pouring", "midnight", "late"], night: ["midnight", "pouring", "late"] };
// st: what this date has seen, kept on the card (charmed, served, poured,
// bitten; round: the evening scenes of this round), and the evening
// sequences this window has played (k).
// → { day, scene, again, charms, plate, pour, paper }: again: the scene's
// work is done already (a quiet look); a prop's frame (null: not drawn),
// paper's density (0: none).
function plan(ctx, st = {}) {
  const day = Math.min(1, Math.max(0, ctx.dayIndex || 0)), beat = midnightBeat(ctx, 0), small = smallHours(ctx);
  const none = { day, again: false, charms: null, plate: null, pour: null, paper: 0 };
  if (day === 1) {
    if (beat === "after" || small) return { ...none, scene: "home", paper: 1 };
    return evening(ctx) ? { ...none, scene: "stroll", paper: 0.35 } : { ...none, scene: "sweep", paper: 1 };
  }
  if (beat === "before") {
    const left = EVE[ctx.phase === "dusk" ? "dusk" : "night"].filter((x) => !(st.round || []).includes(x));
    const scene = (st.k || 0) >= 1 && left.includes("midnight") ? "midnight" : left[0];
    return { ...none, scene, again: scene === "pouring" ? !!st.poured : scene === "late" ? !!st.bitten : false, charms: 4, plate: st.bitten ? 1 : 0, pour: st.poured ? POUR_DONE : POUR_REST };
  }
  if (small) return { ...none, scene: "quiet" };
  if (ctx.phase === "dawn" || ctx.phase === "morning") return { ...none, scene: "charms", again: !!st.charmed, charms: st.charmed ? 4 : 0 };
  return { ...none, scene: "doughnuts", again: !!st.served, charms: 4, plate: st.served ? 0 : null };
}
// What a scene that played out leaves for the rest of the date (pure): its
// mark, and an evening scene in the round (a new round once all three
// have played). → the new st
const DONE = { charms: "charmed", doughnuts: "served", pouring: "poured", late: "bitten" };
function marked(st, scene) {
  const out = DONE[scene] ? { ...st, [DONE[scene]]: true } : { ...st };
  if (EVE.night.includes(scene)) { const r = [...(st.round || []), scene]; out.round = r.length >= 3 ? [] : r; }
  return out;
}

// ---- the scenery
// The corners for the 31st's things (pure): the free top corners of the
// upper cards (two on a card 200 px wide or more) in WANT's order; null for
// a thing without a corner (the story goes on without it).
function corners(cards) {
  const slots = cards.flatMap((c) => (c.width >= 200 ? [{ el: c.el, zone: "top-left" }, { el: c.el, zone: "top-right" }] : [{ el: c.el, zone: "top-left" }]));
  return Object.fromEntries(WANT.map((id, i) => [id, slots[i] || null]));
}
const layout = (run) => corners(upperCards(DECOR.forDecor(run.owner), 100, 0.8));
// One of the show's things in its corner (made once per window).
function prop(run, id) {
  const W = run.sv, sp = sprites()[id], at = W.at && W.at[id];
  if (W[id]) return W[id].dead ? null : W[id];
  if (!at) return null;
  return (W[id] = run.decorate({
    id, zone: at.zone, at: 0.42, w: sp.w, h: sp.h, inset: 14, sink: 2, data: { el: at.el, f: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const f = box.data.f, lit = id === "pour" && f >= POUR_LIT; // the candle's steady glow
      box.el.innerHTML = (lit ? glowHtml(22, 4, 6) : "") + frameHtml(sp, f, 0, 0, { foot: true, style: "z-index:1", attrs: `data-sv="${id}" data-frame="${f}"` });
    },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-8px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// Change a thing's frame and redraw it, with a soft dip when it was on view.
function setProp(run, d, f) {
  if (!d || d.dead || d.data.f === f) return;
  d.data.f = f;
  DECOR.redraw(d);
  if (d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.3, offset: 0 }], { duration: 300, easing: "ease-out" });
}
function scenery(run, ctx, p) {
  const W = run.sv;
  if (p.day === 0 && !W.at) W.at = layout(run);
  for (const id of WANT) if (p[id] != null) setProp(run, prop(run, id), p[id]);
  W.paper = p.paper ? confettiOn(run, p.paper, SV_PAPER, { id: "paper", streamers: false }) : null;
}
const sparkle = (run, d, k = 0.5, colour = "#fff3b0") => { const box = d && !d.dead && firstBox(d); if (box) puff(run, box.x + box.w * k, box.y + 6, { parent: d.g, n: 5, spread: 16, colour }); };

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 } };
const HOLD = { dish: [14, 14], broom: [16, 14] };
const wearOf = (who) => { const S = sprites(), fit = who === "kid" ? FIT.kid : FIT.adult; return { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth }; };
function dress(run, el, look, who, carry) {
  LOOKS.dress(run, el, look, wearOf(who));
  if (carry) run.wear(el, sprites()[carry], HOLD[carry][0], HOLD[carry][1], carry);
}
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
// The host over the cards (carrying o.carry), the child on its trail behind.
async function together(run, ctx, o = {}) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), cycle = o.cycle || 480;
  const p = cardPass(run, { sprite: S.host, name: "host", side: run.svSide, look, speed: o.speed, cycle, dress: (el) => dress(run, el, look, "host", o.carry) });
  const el = run.actor(S.kid, "kid");
  dress(run, el, look, "kid");
  const [, ok] = await Promise.all([p, followTrail(run, actorNamed(run, "host"), [{ el, lag: 950, cycle: cycle / (look.hurry ? LOOKS.HURRY : 1), frame: null, loops: null }], { pose: (s, m) => trailPose(run, s, m) })]);
  return ok;
}
// A walk to one of the show's things and a beat there (the sleigh family's walk with a stop placed at it).
async function visit(run, ctx, who, d, id, beat) {
  if (!(await run.settle(1500))) return { done: false };
  const S = sprites(), look = LOOKS.of(ctx), stops = d && !d.dead ? { id, ms: 500 } : null;
  if (stops) bringerStops(run, stops, { at: [{ decor: d }], frame: 0 });
  return bringerPass(run, {
    sprite: S[who], name: who, look, side: run.svSide, speed: who === "kid" ? 62 : 54, frames: { walk: 4, jump: JUMP, slip: 5, stand: STAND, give: REACH },
    wear: wearOf(who), stops, onStop: (spot, a, C) => beat(a, C),
  });
}
// A volley that keeps off the people (a little wider and taller: a raised
// glass) and off the show's own things in their corners.
const volley = (run, ctx, list, o) => fwVolley(run, ctx, { colours: SV_SKY, shape: ["ring", "double", "ring", "willow"], avoid: () => fwRects([...list, ...WANT.map((id) => run.sv[id])], { pad: 12, up: 30 }), ...o });

// ---- the scenes
// The small hours of the 31st: the host walks quietly past.
async function quiet(run, ctx) {
  await visit(run, ctx, "host", null, "quiet", () => true);
  await run.sleep(1600);
}
// The child sets out the four charms one by one; when they are out already, looks at them.
async function charms(run, ctx, p) {
  const d = run.sv.charms;
  if (p.again) {
    await visit(run, ctx, "kid", d, "charms", async (a, C) => { if (!(await C.hold([[a, STAND]], 1200))) return false; sparkle(run, d, 0.5); return C.hold([[a, STAND]], 700); });
    await run.sleep(1400);
    return;
  }
  setProp(run, d, 0);
  await visit(run, ctx, "kid", d, "charms", async (a, C) => {
    for (let n = 1; n <= 4; n++) {
      if (!(await C.hold([[a, REACH]], 650))) return false;
      setProp(run, d, n);
      sparkle(run, d, (CHARM[n - 1][0] + 3) / 24);
    }
    return C.hold([[a, STAND]], 600);
  });
  if (!run.dead) setProp(run, run.sv.charms, 4);
  await run.sleep(1400);
}
// The host carries the plate in, the child follows; the plate appears on its card once they have passed.
async function doughnuts(run, ctx, p) {
  const ok = await together(run, ctx, p.again ? { speed: 50 } : { carry: "dish", speed: 56 });
  if (ok !== false && !run.dead) setProp(run, prop(run, "plate"), 0);
  await run.sleep(1500);
}
// The tin melted over the candle and poured into the water; the shape is
// read. Poured already: the host looks at the shape again.
async function pouring(run, ctx, p) {
  const d = run.sv.pour;
  if (p.again) {
    await visit(run, ctx, "host", d, "pouring", async (a, C) => { if (!(await C.hold([[a, STAND]], 1200))) return false; sparkle(run, d, 0.75); return C.hold([[a, STAND]], 700); });
    await run.sleep(1200);
    return;
  }
  setProp(run, d, POUR_REST);
  await visit(run, ctx, "host", d, "pouring", async (a, C) => {
    for (const [f, ms] of [[POUR_LIT, 700], [POUR_MOLTEN, 1400], [POUR_DONE, 1100]]) {
      if (!(await C.hold([[a, REACH]], ms))) return false;
      setProp(run, d, f);
    }
    const box = d && !d.dead && firstBox(d);
    if (box) for (let k = 0; k < 3; k++) rise(run, box.el, sprites().steam, (BOWL_AT + 3 + k) * 2, 6, { up: 12, ms: 1300, delay: k * 250, dx: 3 });
    if (!(await C.hold([[a, STAND]], 900))) return false;
    sparkle(run, d, 0.75);
    return C.hold([[a, STAND]], 700);
  });
  if (!run.dead) setProp(run, d, POUR_DONE);
  await run.sleep(1200);
}
// Midnight: three stand on a card, glasses up, the child cheers; fireworks above, never over them.
async function midnight(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), list = [];
  const c = DECOR.forPass(run.owner).filter((k) => k.room >= S.host.h && k.r - k.l >= 200).sort((m, n) => n.r - n.l - (m.r - m.l))[0];
  const legs = c ? [{ c, x0: c.l + 26, x1: c.r - 26, y: c.top - (c.cap ? 2 : 0) }] : null;
  let over = false;
  await castPass(run, { side: run.svSide, legs, speed: 54, stand: STAND }, async (C, L) => {
    const [h, g, k] = ["host", "guest", "kid"].map((who) => C.actor(S[who], who, { dress: (el) => LOOKS.dress(run, el, look, wearOf(who)) }));
    list.push(h, g, k);
    if (!L) {
      const v = volley(run, ctx, list, { n: 3, finale: SV_FINALE });
      await Promise.all([C.stroll(h, run.svSide, 8000), C.wait(700).then((ok) => ok && C.stroll(g, run.svSide, 8000)), C.wait(1400).then((ok) => ok && C.stroll(k, run.svSide, 8000))]);
      return v;
    }
    const lg = L[0], d = Math.sign(lg.x1 - lg.x0) || 1, mid = (lg.x0 + lg.x1) / 2;
    if (!(await C.drop(h, lg, lg.x0, d))) return;
    await Promise.all([
      C.walk(h, lg, mid + d * 30),
      C.wait(600).then((ok) => ok && C.drop(g, lg, lg.x0, d)).then((ok) => ok && C.walk(g, lg, mid)),
      C.wait(1200).then((ok) => ok && C.drop(k, lg, lg.x0, d)).then((ok) => ok && C.walk(k, lg, mid - d * 28)),
    ]);
    if (run.dead) return;
    // the glasses stay up for four rounds at least, also when no rocket goes up (a storm, no room)
    const v = volley(run, ctx, list, { n: 5, finale: SV_FINALE }).then((r) => { over = true; return r; });
    for (let i = 0; i < 4 || !over; i++) if (!(await C.hold([[h, TOAST], [g, TOAST], [k, [CHEER, JUMP]]], 900, 450))) break;
    await v;
    if (!(await C.hold([[h, STAND], [g, STAND], [k, STAND]], 600))) return;
    await Promise.all([h, g, k].map((a, i) => C.wait(i * 400).then((ok) => ok && C.walk(a, lg, lg.x1)).then((ok) => ok && C.exit(a, d))));
  });
  await run.sleep(1200);
}
// Later: the guest takes a doughnut; it is the mustard one (a puff of
// yellow, a hop: luck). Bitten already: the guest passes the plate of three
// round. A late rocket or two.
async function late(run, ctx, p) {
  const d = run.sv.plate, list = [];
  if (p.again) {
    await visit(run, ctx, "guest", d, "doughnut", async (a, C) => { list.push(a); if (!(await C.hold([[a, REACH]], 900))) return false; return C.hold([[a, STAND]], 900); });
    if (!run.dead) await volley(run, ctx, list, { n: 1, wait: 600 });
    await run.sleep(1200);
    return;
  }
  setProp(run, d, 0);
  await visit(run, ctx, "guest", d, "doughnut", async (a, C) => {
    list.push(a);
    if (!(await C.hold([[a, REACH]], 700))) return false;
    setProp(run, d, 1);
    const box = d && !d.dead && firstBox(d);
    if (box) puff(run, box.x + box.w * 0.6, box.y + 4, { parent: d.g, n: 6, spread: 12, colour: "#d8b21c" });
    if (!(await C.hold([[a, [JUMP, STAND]]], 1600, 400))) return false;
    sparkle(run, d, 0.6);
    return C.hold([[a, STAND]], 500);
  });
  if (!run.dead) await volley(run, ctx, list, { n: 1 + (Math.random() < 0.5 ? 1 : 0), wait: 600 });
  await run.sleep(1200);
}
// 1 Jan, small hours: the guest walks home over the paper.
async function home(run, ctx) {
  await visit(run, ctx, "guest", null, "home", () => true);
  await run.sleep(1600);
}
// 1 Jan by day: the host sweeps the card tops; the paper goes where the broom passes (in steps of 30 px).
async function sweep(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), paper = run.sv.paper, side = run.svSide;
  await castPass(run, { side, speed: 50, stand: STAND }, async (C, legs) => {
    const a = C.actor(S.host, "host", { dress: (el) => dress(run, el, look, "host", "broom") });
    if (!legs) return C.stroll(a, side, 8000);
    if (!(await C.drop(a, legs[0], legs[0].x0, side))) return;
    for (let i = 0; i < legs.length; i++) {
      const g = legs[i], d = Math.sign(g.x1 - g.x0) || 1;
      if (i && !((await C.jump(a, g.x0, g.y, 30 + Math.abs(g.x0 - a.x) * 0.15)) && (C.land(a, g), true))) return;
      for (let x = g.x0; d * (g.x1 - x) > 0;) {
        const nx = d > 0 ? Math.min(g.x1, x + 30) : Math.max(g.x1, x - 30);
        if (!(await C.walk(a, g, nx))) return;
        if (paper) confettiSweep(paper, g.c.el, x + d * 8, nx + d * 22);
        x = nx;
      }
    }
    await C.exit(a, side);
  });
  await run.sleep(1400);
}
// 1 Jan, dusk and evening: quiet; the host and the child stroll.
async function stroll(run, ctx) {
  await together(run, ctx, { speed: 42, cycle: 640 });
  await run.sleep(1600);
}
const SCENES = { quiet, charms, doughnuts, pouring, midnight, late, home, sweep, stroll };

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh).
function dateState(run) {
  const o = run.owner, had = o.svDate;
  return had && had.day === run.day ? had : (o.svDate = { day: run.day, st: {} });
}
async function silvesterDe(run, ctx) {
  const W = run.sv || (run.sv = { k: 0 });
  run.svSide = -(run.svSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, { ...D.st, k: W.k });
  if (midnightBeat(ctx, 0) === "before") W.k++;
  scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p);
  if (!run.dead) D.st = marked(D.st, p.scene);
}

defineSeason({
  id: "silvester-de",
  name: "Silvester",
  since: "0.2.8",
  about: "Germans call New Year's Eve Silvester. Friends share small charms for luck such as pigs and clover, read fortunes in melted metal, and greet the new year at midnight.",
  cultures: ["germany"],
  date: DATE.fixed(12, 31, 1, 1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: silvesterDe,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the host", select: '[data-sf-actor="host"]' },
    decor: { name: "the charms", id: "charms", min: 1 },
  },
  internals: {
    ART, SV_PAL, PEOPLE, KID, ADULT, POUR, CHARMS, CHARM, PLATE, DISH, BROOM, SV_SKY, SV_FINALE, SV_PAPER, WANT,
    POUR_REST, POUR_LIT, POUR_MOLTEN, POUR_DONE, BOWL_AT, JUMP, STAND, REACH, TOAST, CHEER, EVE, plan, marked, corners, people, sprites,
  },
});
} // end of the show's own code
}
