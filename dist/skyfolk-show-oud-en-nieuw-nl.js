// Skyfolk 0.2.8, show file "oud-en-nieuw-nl": built from src/seasons/oud-en-nieuw-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "oud-en-nieuw-nl";
export const helpers = ["midnight","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, blank, breath, cast, castPass, clockHands, clockOn, clockStrike, defineSeason, dots, evening, firstBox, follow, fr, frameHtml, groupPass, lampsLit, lazyArt, legDir, legOnCard, midnightBeat, mirror, onLeg, out, puff, px, rise, route, routeVia, smallHours, snowTop, stamp, stretchLeg, sweat, upperCards } = K;
{ // the show's own code
// oud-en-nieuw-nl: Oud en Nieuw, New Year in the Netherlands, 31 Dec–1 Jan with an afterglow on 2 Jan (31 Dec: the queue at the oliebollen stall in the morning and the paper bag, the plate on the table in the afternoon, in the evening an oliebol taken and the clock striking twelve with glasses raised; 1 Jan: the guest walks home in the small hours, the New Year's dive by day, a walk home in the evening; 2 Jan: the bare Christmas tree dragged on a rope to the collecting place)
//
// A household story; every card is a room or a bit of street. Only what
// the sources record (their ids in the show's research notes): the queue
// at the oliebollen stall on the morning of the 31st, the paper bag and
// the icing-sugar shaker (s41, s43), the plate of oliebollen on the table
// through the evening (s41, s42), sparkling wine at midnight (s42; plain
// glasses, the child's hands empty), the New Year's dive on the 1st, a run
// into the sea and straight back out, the towel (s1, s42, s43), and the
// discarded Christmas trees dragged on a rope to a place set aside (s42).
// The midnight is the midnight family's clock reaching twelve and ringing,
// with no sparks. No fireworks, no popper, no confetti, no fire: the Dutch
// set allows steady flames only (docs/DECISIONS.md, "Fireworks only where
// midnight fireworks are what people do"). No orange hats or soup at the
// dive (not in the sources read), no television, no stall's name, no real
// beach, no text.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   31 Dec: in the small hours the parent walks past; at dawn and in the
//     morning the parent and the child queue at the stall and come away
//     with the bag; in the afternoon the bag is tipped onto the plate; in
//     the evening (the midnight family's "before": dusk, or a night whose
//     sun is not rising) two scenes, each once a round, the round kept on
//     the card across windows: the oliebol taken (first at dusk) and the
//     midnight (first at night), so the midnight is never more than one
//     scene away; after the toast the hands move past twelve. What has
//     happened stays for the date (the plate filled, an oliebol gone, the
//     clock past twelve), marked the moment it is seen: a scroll or the
//     window's end just after it undoes nothing. A scene seen again is a
//     quiet look (more sugar, a quiet toast).
//   1 Jan: in the small hours ("after") the guest walks home past the
//     clock; by day the dive (the child waits with the towels, two
//     swimmers run into the sea in a card's corner and straight back out);
//     at dusk and in the evening the parent and the child walk home.
//   2 Jan: the child drags the bare tree on its rope to the heap (one more
//     each time, up to three; then a look); in the small hours a walk past.
// Weather: the shared looks on everyone (umbrellas in rain and storm, snow
// on heads, a glow at night and in fog, a hurry in storms, one slip on ice,
// breath in a frost, sweat in the heat); the swimmers carry no umbrella
// (they are going into the water); the sea is rough in wind and storm and
// splashes more; the stall's lamp glows, steady, in fog.

// ---- art
const ON_PAL = {
  ...PAL, j: "#2f3e5c", m: "#d7a637", f: "#3f7d4e", t: "#3a3a44", h: "#e0c27a", c: "#b5793a", q: "#f3e3a0", p: "#c9a46b", x: "#9a7447", i: "#b9bcc2", z: "#ffdc94",
  7: "#2b6b37",
}; // j navy coat, m mustard knit, f green coat, t trousers, h fair hair, c oliebol, q glass, p x kraft paper, i grey, z lamp; 7 fir shade
// Template capitals → palette letters; unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 14, facing right: P bobble, H cap, C coat, L trousers, B
// boots. Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7, cheer 8 (both arms up, empty hands).
const KID_TOP = ["....PP....", "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "...ssss...", "..CCCCCC..", "..CCCCCCs.", "..sCCCC...", "...LLLL..."];
const KID_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], KID_STAND, KID_STAND, KID_STAND,
];
const KID_ARMS = [{}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, { 6: "s.CCCCCC.s", 7: ".CCCCCCCC." }, { 7: "sCCCCCCCCs", 8: "...CCCC..." }, {},
  { 7: "..CCCCCCCs" }, { 2: "s.HHHHHH.s", 3: "C.HHssss.C", 4: "C.HssskssC", 5: ".C.ssss.C.", 7: "..CCCCCC..", 8: "...CCCC..." }];
const KID = KID_LEGS.map((legs, i) => [".".repeat(10), ...fr(KID_TOP, KID_ARMS[i]), ...legs]);
// A grown-up, 12 × 17: H hair, R scarf, C coat, L trousers, B shoes. Front
// hand (9, 9). Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7, toast 8
// (the front arm up, a plain glass above the head).
const AD_TOP = ["....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHsssss..", "....ssss....", "...RRRRRR...", "..CCRRCCCC..", "..CCRCCCCs..", "..sCCCCCC...", "...CCCCCC...", "...LLLLLL..."];
const AD_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"], AD_STAND, AD_STAND,
];
const AD_ARMS = [{}, { 8: "..CCRCCCCC..", 9: ".sCCCCCC...." }, {}, { 8: "..CCRCCCCC..", 9: ".sCCCCCC...." }, { 6: ".s.RRRRRR.s.", 7: "..CCRRCCCC.." }, { 8: "sCCCRCCCCCCs", 9: "...CCCCCC..." }, {},
  { 7: "..CCRRCCCCCs", 8: "..CCRCCCC..." }];
const adult = (i, top = AD_ARMS[i], legs = AD_LEGS[i]) => [".".repeat(12), ...fr(AD_TOP, top), ...legs];
const TOAST_AT = [[9, 0, "q"], [10, 0, "q"], [11, 0, "q"], [10, 1, "q"], [10, 2, "s"], ...[3, 4, 5, 6, 7, 8].map((y) => [10, y, "C"])];
const ADULT = [...AD_LEGS.map((_, i) => adult(i)), dots(adult(6, { 8: "..CCRCCCC..." }), TOAST_AT)];
// The swimmers, the same figure in a swimsuit (tinted), 12 × 17: walk 0–3,
// jump 4, slip 5, stand 6, wade 7 (waist-deep in the waves), splash 8 (arms
// up in the waves), towel 9 (wrapped in a striped towel).
const WAVES = ["vnvvvnvvvnvv", "vvgvvvvgvvvg", "gvvvgvvvgvvv", "uuuuuuuuuuuu"];
const SWIM = [...AD_LEGS.slice(0, 7).map((_, i) => adult(i)), [...adult(6).slice(0, 13), ...WAVES], [...adult(4, AD_ARMS[4]).slice(0, 13), ...WAVES],
  adult(6, { 6: "...TTTTTT...", 7: "..TTTTTTTT..", 8: "..UUUUUUUU..", 9: "..TTTTTTTT..", 10: "...UUUUUU..." })];
// Who's who: the actor's name (the swimmers are the parent and the guest), the figure and its colours.
const PEOPLE = {
  parent: { name: "parent", frames: ADULT, tint: { H: "h", R: "r", C: "j", L: "t", B: "k" } },
  guest: { name: "guest", frames: ADULT, tint: { H: "a", R: "m", C: "f", L: "t", B: "k" } },
  kid: { name: "kid", frames: KID, tint: { P: "r", H: "r", C: "m", L: "t", B: "k" } },
  parentSwim: { name: "parent", frames: SWIM, tint: { H: "h", R: "r", C: "r", L: "s", B: "s", T: "y", U: "n" } },
  guestSwim: { name: "guest", frames: SWIM, tint: { H: "a", R: "u", C: "u", L: "s", B: "s", T: "y", U: "n" } },
};
const people = (who) => tint(PEOPLE[who].frames, PEOPLE[who].tint);
const JUMP = 4, STAND = 6, REACH = 7, TOAST = 8, CHEER = 8, WADE = 7, SPLASH = 8, TOWEL = 9;

// The oliebollen stall, 28 × 22: a striped awning, a seller in white behind
// the counter, a heap of oliebollen and a sugar shaker on it, a lamp under the awning.
const STALL = (() => {
  let g = blank(28, 22);
  for (let y = 0; y < 3; y++) g = stamp(g, ["rrnn".repeat(7)], 0, y);
  g = stamp(g, ["r.n.".repeat(7)], 0, 3);
  g = stamp(g, [".nnnn.", ".ssss.", ".sksk.", ".ssss.", "..ss..", "nnnnnn", "nnnnnn", "nnnnnn"], 7, 5);
  g = stamp(g, ["..ncnc..", ".cccccc.", "cccccccc"], 15, 10);
  g = stamp(g, ["ii", "nn", "nn"], 24, 10);
  g = stamp(g, ["l".repeat(26), "a".repeat(26)], 1, 13);
  for (let y = 15; y <= 20; y++) g = stamp(g, [(y === 17 ? "r" : "w").repeat(24)], 2, y);
  for (let y = 4; y <= 20; y++) g = dots(g, [[1, y, "b"], [26, y, "b"]]);
  return dots(stamp(g, ["a".repeat(26)], 1, 21), [[13, 4, "z"], [14, 4, "z"]]);
})();
const STALL_LAMP = [13.5, 4], STALL_SHAKER = 24.5, STALL_HEAP = 19;
// Carried: the paper bag (sugar on it), the towels, the bare tree on its rope.
const BAG = ["ppppp", "pnpnp", "ppppp", "ppxpp", "ppppp"];
const TOWELS = ["yyyyyy", "nnnnnn", "yyyyyy", "nnnnnn"];
// A bare fir lying down, 22 × 8 (trunk on the left, tip on the right).
const FIR = Array.from({ length: 8 }, (_, y) => Array.from({ length: 22 }, (_, x) => {
  if (x < 4) return y === 4 ? "b" : ".";
  const half = Math.round(((21 - x) / 17) * 3.6);
  return Math.abs(y - 4) <= half && (x + y) % 3 ? (y === 4 ? "7" : "e") : ".";
}).join(""));
// Dragged behind the child, 30 × 8: the tip trailing, the rope from the trunk up to the hand.
const DRAG = dots(stamp(blank(30, 8), mirror(FIR), 0, 0), [[22, 4, "b"], [23, 3, "b"], [24, 3, "b"], [25, 2, "b"], [26, 2, "b"], [27, 1, "b"], [28, 1, "b"], [29, 0, "b"]]);
// The plate, 16 × 7: empty (0), a heap of five dusted with sugar (1), four left (2).
const BALL = [".nn.", "cncc", "cccc"];
const DISH = ["wwwwwwwwwwwwwwww", ".iiiiiiiiiiiiii."];
const PLATE = [[], [[0, 2], [4, 2], [8, 2], [12, 2], [6, 0]], [[0, 2], [4, 2], [8, 2], [12, 2]]]
  .map((at) => stamp(at.reduce((g, [x, y]) => stamp(g, BALL, x, y), blank(16, 7)), DISH, 0, 5));
// The sea in a card's corner, 34 × 6: sand, then the waves; calm (0), rough (1).
const SEA = [0, 1].map((f) => Array.from({ length: 6 }, (_, y) => Array.from({ length: 34 }, (_, x) => {
  if (x < 6) return y === 5 || (y === 4 && x > 2) ? "l" : ".";
  const top = f ? 1 : 3;
  if (y < top) return ".";
  if (y === top) return (x + y) % 4 === 0 ? "n" : f && x % 3 === 0 ? "." : "v";
  if (f && y === top + 1 && (x + y) % 5 === 0) return "n";
  return y >= 5 ? "u" : y === top + 1 ? "v" : "g";
}).join("")));
const SEA_SAND = 7; // art px from the sand's outer edge to the water (with the outline)
// The collecting place, 28 × 12: two posts and a striped tape (0), then one, two, three trees.
const HEAP = [0, 1, 2, 3].map((n) => {
  const g = [[3, 4], [5, 2], [3, 0]].slice(0, n).reduce((h, [x, y]) => stamp(h, FIR, x, y), blank(28, 12));
  const posts = [];
  for (let y = 5; y < 12; y++) posts.push([0, y, "b"], [27, y, "b"]);
  for (let x = 1; x < 27; x++) posts.push([x, 6, (x >> 1) % 2 ? "n" : "r"]);
  return dots(g, posts);
});
const STEAM = [".i.", "i..", ".i.", "..i", ".i."];

const ON = (frames, o = {}) => ({ frames, pal: ON_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, ON(people(who))], [`${who}Snow`, ON(snowTop(people(who), { rel: true }), { ring: false })]])),
  stall: ON([STALL]), bag: ON([BAG]), towels: ON([TOWELS]), drag: ON([DRAG]), plate: ON(PLATE), sea: ON(SEA), seaLeft: ON(SEA.map(mirror)), heap: ON(HEAP), steam: ON([STEAM], { ring: false }),
};
const sprites = lazyArt(ART);
// What stands in the free top corners, by day, in this order (the clock on the 1st only in the small hours).
const WANT = { eve: ["stall", "plate", "clock"], newYear: ["sea", "clock"], after: ["heap"] };
const CLOCK = { bells: "#c9a227", face: "#f4ead2" };

// ---- the plan (pure; the unit tests pin it down)
// The evening's two scenes, by preference: at dusk the oliebol first, at night the midnight.
const EVE = { dusk: ["oliebollen", "midnight"], night: ["midnight", "oliebollen"] };
// st: what this date has seen, kept on the card (served, eaten, struck,
// heap: trees on it; round: the evening scenes of this round).
// → { scene, again, stall, plate, clock, sea, heap }: again: the scene's
// work is done already (a quiet look); a thing's frame (null: not drawn;
// the clock "almost" or "past").
function plan(ctx, st = {}) {
  const none = { again: false, stall: null, plate: null, clock: null, sea: null, heap: null }, small = smallHours(ctx);
  if (ctx.part === "after") {
    const heap = Math.min(3, st.heap || 0);
    return small ? { ...none, scene: "quiet", heap: heap || null } : { ...none, scene: "trees", heap, again: heap >= 3 };
  }
  const day = Math.min(1, Math.max(0, ctx.dayIndex || 0)), beat = midnightBeat(ctx, 0), plate = st.eaten ? 2 : 1;
  if (day === 1) {
    if (beat === "after" || small) return { ...none, scene: "home", clock: "past" };
    return evening(ctx) ? { ...none, scene: "stroll" } : { ...none, scene: "dive", sea: 0 };
  }
  if (beat === "before") {
    const scene = EVE[ctx.phase === "dusk" ? "dusk" : "night"].filter((x) => !(st.round || []).includes(x))[0];
    return { ...none, scene, again: scene === "midnight" ? !!st.struck : !!st.eaten, plate, clock: st.struck ? "past" : "almost" };
  }
  if (small) return { ...none, scene: "quiet" };
  if (ctx.phase === "dawn" || ctx.phase === "morning") return { ...none, scene: "stall", stall: 0, plate: st.served ? plate : null };
  return { ...none, scene: "plate", again: !!st.served, stall: 0, plate: st.served ? plate : 0 };
}
// What a scene's change leaves for the rest of the date (pure), set the
// moment the change is seen (the plate filled, an oliebol taken, the clock
// struck, one more tree on the heap). → the new st
function marks(st, scene) {
  if (scene === "plate") return { ...st, served: true };
  if (scene === "oliebollen") return { ...st, served: true, eaten: true };
  if (scene === "midnight") return { ...st, struck: true };
  if (scene === "trees") return { ...st, heap: Math.min(3, (st.heap || 0) + 1) };
  return { ...st };
}
// An evening scene that played to the end, in the round (a new round once
// both have played) (pure). → the new st
function marked(st, scene) {
  if (!EVE.night.includes(scene)) return { ...st };
  const r = [...(st.round || []), scene];
  return { ...st, round: r.length >= EVE.night.length ? [] : r };
}
const rough = (ctx) => !!ctx && (ctx.family === "storm" || /windy/.test(ctx.condition || ""));

// ---- the scenery
// The corners (pure): the free top corners of the upper cards (two on a
// card 200 px wide or more, one on a narrower card) in want's order; null
// for a thing without one. A tall thing (TALL) takes a card's top-right
// corner where it can: it rises over the bottom of the card above, and a
// tile's right half is usually empty, its icon and name on the left. The
// sea takes a corner of the widest card, so the swimmers have a run.
const TALL = ["stall", "clock"]; // the clock: the midnight family's own corner
function corners(cards, want, tall = TALL) {
  const free = cards.map((c) => ({ el: c.el, w: c.width, zones: c.width >= 200 ? ["top-left", "top-right"] : ["one"] }));
  const widest = Math.max(0, ...free.map((s) => s.w));
  return Object.fromEntries(want.map((id) => {
    const s = free.find((f) => f.zones.length && (id !== "sea" || f.w === widest)) || free.find((f) => f.zones.length);
    if (!s) return [id, null];
    const like = tall.includes(id) ? "top-right" : "top-left", z = s.zones.includes(like) || s.zones[0] === "one" ? like : s.zones[0];
    s.zones = s.zones[0] === "one" ? [] : s.zones.filter((k) => k !== z);
    return [id, { el: s.el, zone: z }];
  }));
}
const wantOf = (ctx) => (ctx.part === "after" ? WANT.after : ctx.dayIndex ? WANT.newYear : WANT.eve);
// A still glow (no breathing: the lamp is steady).
const stillGlow = (size, x, y) => `<div class="glow" style="width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px;animation:none"></div>`;
// The show's things in the corners (the sea flush with the card's edge).
const THINGS = { stall: { id: "stall", inset: 14 }, plate: { id: "plate", inset: 14 }, sea: { id: "sea", inset: 0 }, heap: { id: "heap", inset: 14 } };
// One of the show's things in its corner (made once per window).
function prop(run, id) {
  const W = run.oen, at = W.at && W.at[id];
  if (W[id]) return W[id].dead ? null : W[id];
  if (!at) return null;
  const S = sprites(), sp = id === "sea" && at.zone === "top-left" ? S.seaLeft : S[id];
  return (W[id] = run.decorate({
    ...THINGS[id], zone: at.zone, w: sp.w, h: sp.h, sink: 2, data: { el: at.el, f: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const f = id === "sea" ? (rough(box.ctx) ? 1 : 0) : box.data.f, lit = id === "stall" && lampsLit(box.ctx);
      box.el.innerHTML = (lit ? stillGlow(26, 2 + 2 * STALL_LAMP[0], 2 + 2 * STALL_LAMP[1]) : "") + frameHtml(sp, f, 0, 0, { foot: true, style: "z-index:1", attrs: `data-on="${id}" data-frame="${f}"` });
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
  const W = run.oen;
  if (!W.at) W.at = corners(upperCards(DECOR.forDecor(run.owner), 100, 0.8), wantOf(ctx));
  for (const id of ["stall", "plate", "sea", "heap"]) if (p[id] != null) setProp(run, prop(run, id), p[id]);
  const at = W.at.clock;
  if (p.clock && at) {
    W.clock = clockOn(run, { ...CLOCK, card: at.el, zone: at.zone, frame: p.clock });
    clockHands(run, W.clock, p.clock);
  }
}
// A puff over one of the show's things, k of the way along it (sugar, needles).
const dust = (run, d, k, colour = "#ffffff", n = 5) => { const box = d && !d.dead && firstBox(d); if (box) puff(run, box.x + box.w * k, box.y + 6, { parent: d.g, n, spread: 14, colour }); };
const steam = (run) => { const box = firstBox(run.oen.stall); if (box) for (let k = 0; k < 3; k++) rise(run, box.el, sprites().steam, (STALL_HEAP + k) * 2, 18, { up: 14, ms: 1500, delay: k * 300, dx: 3 }); };

// ---- the household's walk
const FIT = { adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 }, kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 } };
const HOLD = { bag: [16, 16], towels: [14, 14], drag: [-56, 12] };
function dress(run, el, look, who, carry) {
  const S = sprites(), f = who === "kid" ? FIT.kid : FIT.adult, swim = /Swim$/.test(who);
  LOOKS.dress(run, el, look, { umbrella: swim ? null : f.umbrella, strips: { snow: S[`${who}Snow`] }, glow: f.glow, mouth: f.mouth });
  if (carry) run.wear(el, S[carry], HOLD[carry][0], HOLD[carry][1], carry);
}
const putDown = (a, carry) => { const img = a.el.querySelector(`img[data-look="${carry}"]`); if (img) img.remove(); };
// The cast (names, the first leads) walks over a route that passes o.decor's
// card; at it, o.stop(L, j, box, C, M) → a groupPass stop. o.carry: what
// each carries. Without two cards they stroll along the bottom of the
// screen. → { ok (played to the end), met (the stop was on the route) }.
async function walk(run, ctx, cast, o = {}) {
  const r = { ok: false, met: false };
  if (!(await run.settle(1500))) return r;
  const S = sprites(), look = LOOKS.of(ctx), side = run.oenSide, k = look.hurry ? LOOKS.HURRY : 1;
  const room = Math.max(...cast.map((n) => S[n].h)) + (look.acc === "umbrella" ? 18 : 4), cards = DECOR.forPass(run.owner).filter((c) => c.room >= room);
  const box = firstBox(o.decor);
  const legs = box ? routeVia(run, { cards, side, max: 4, want: new Set([box.card.el]) }) : undefined;
  r.ok = await castPass(run, { side, cards, legs, speed: 60 * k, cycle: 480 / k, stand: STAND, halt: (C) => C.actors.forEach((a) => C.pose(a, STAND)) }, async (C, L) => {
    const M = cast.map((name, i) => ({ i, a: C.actor(S[name], PEOPLE[name].name, { dress: (el) => dress(run, el, look, name, o.carry && o.carry[i]) }) }));
    const j = L && box ? legOnCard(L, box.card.el) : -1, s = j >= 0 && o.stop ? o.stop(L, j, box, C, M) : null;
    r.met = !!s;
    return groupPass(C, L, M, { side, gap: 30, stops: s ? [s] : [], stand: STAND, edge: 20, slip: look.slip && { who: (m) => m.i === 0, frame: 5 } });
  });
  return r;
}
// The leader stops back px before the thing's middle (the leg first made long enough).
function stopAt(L, j, box, action, back = 0) {
  const g = L[j], d = legDir(g), x = box.x + box.w / 2 - d * back;
  stretchLeg(g, x - d * 60, x + d * 24);
  return { leg: j, x: onLeg(g, x), action };
}
// A walk to one of the show's things and a beat there; when no walk can
// reach it, the beat's change is made all the same (o.fallback). → true
// when the change was made.
async function visit(run, ctx, cast, d, beat, o = {}) {
  let did = false;
  const r = await walk(run, ctx, cast, { ...o, decor: d, stop: (L, j, box, C, M) => stopAt(L, j, box, async () => { const ok = await beat(C, M, box); did = did || ok !== false; return ok; }, o.back) });
  if (!r.met && !run.dead) { if (o.fallback) o.fallback(); did = true; }
  return did;
}

// ---- the scenes
// A walk past (the small hours, the evening home).
async function past(run, ctx, cast) {
  await walk(run, ctx, cast);
  return true;
}
// The queue at the stall: the parent reaches, the seller shakes sugar, the bag is in the parent's hand.
async function stall(run, ctx) {
  steam(run);
  return visit(run, ctx, ["parent", "kid"], run.oen.stall, async (C, M) => {
    const a = M[0].a;
    steam(run);
    if (!(await C.hold([[a, REACH]], 900))) return false;
    dust(run, run.oen.stall, STALL_SHAKER / 28, "#ffffff", 6);
    if (!(await C.wait(600))) return false;
    run.wear(a.el, sprites().bag, HOLD.bag[0], HOLD.bag[1], "bag");
    return C.hold([[a, STAND]], 800);
  }, { back: 6 });
}
// The afternoon: the bag tipped onto the plate, a shake of sugar. Served already: they stop and look.
async function plate(run, ctx, p, D) {
  const d = run.oen.plate, fill = () => { setProp(run, d, 1); see(D, "plate"); };
  if (p.again) return visit(run, ctx, ["parent", "kid"], d, (C, M) => C.hold(M.map((m) => [m.a, STAND]), 1600), { back: 30 });
  return visit(run, ctx, ["parent", "kid"], d, async (C, M) => {
    const a = M[0].a;
    if (!(await C.hold([[a, REACH]], 700))) return false;
    putDown(a, "bag");
    fill();
    dust(run, d, 0.5);
    return C.hold([[a, STAND]], 1300);
  }, { back: 30, carry: ["bag"], fallback: fill });
}
// The evening: the child takes an oliebol (four left). Taken already: the parent shakes more sugar over them.
async function oliebollen(run, ctx, p, D) {
  const d = run.oen.plate, take = () => { setProp(run, d, 2); see(D, "oliebollen"); };
  if (p.again) return visit(run, ctx, ["parent", "kid"], d, async (C, M) => { if (!(await C.hold([[M[0].a, REACH]], 900))) return false; dust(run, d, 0.5, "#ffffff", 7); return C.hold([[M[0].a, STAND]], 900); }, { back: 30 });
  return visit(run, ctx, ["kid", "parent"], d, async (C, M) => {
    const a = M[0].a;
    if (!(await C.hold([[a, REACH]], 700))) return false;
    take();
    dust(run, d, 0.4, "#ffffff", 4);
    return C.hold([[a, [JUMP, STAND]]], 1200, 400);
  }, { back: 24, fallback: take });
}
// Midnight: three stand on a card; the clock strikes twelve (no sparks),
// glasses up, the child cheers; the hands move past twelve. Struck
// already: a quiet toast. The strike is marked as soon as the clock has
// rung (at once without a clock: the toast is the midnight).
async function midnight(run, ctx, p, D) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), live = (k) => (k && !k.dead ? k : null), clock = live(run.oen.clock);
  const strike = async () => {
    if (p.again) return true;
    const rang = clock ? await clockStrike(run, clock, { sparks: false }) : true;
    if (rang !== false && !run.dead) see(D, "midnight");
    return rang !== false;
  };
  const c = DECOR.forPass(run.owner).filter((k) => k.room >= S.parent.h + 8 && k.r - k.l >= 200).sort((m, n) => n.r - n.l - (m.r - m.l))[0];
  const legs = c ? [{ c, x0: c.l + 26, x1: c.r - 26, y: c.top - (c.cap ? 2 : 0) }] : null;
  let did = false;
  await castPass(run, { side: run.oenSide, legs, speed: 54, stand: STAND }, async (C, L) => {
    const [h, g, k] = ["parent", "guest", "kid"].map((who) => C.actor(S[who], PEOPLE[who].name, { dress: (el) => dress(run, el, look, who) }));
    const toast = (ms) => C.hold([[h, TOAST], [g, TOAST], [k, [CHEER, JUMP]]], ms, 450);
    if (!L) {
      did = true;
      await Promise.all([strike().then(() => clockHands(run, live(clock), "past")), C.stroll(h, run.oenSide, 8000), C.wait(700).then((ok) => ok && C.stroll(g, run.oenSide, 8000)), C.wait(1400).then((ok) => ok && C.stroll(k, run.oenSide, 8000))]);
      return;
    }
    const lg = L[0], d = Math.sign(lg.x1 - lg.x0) || 1, mid = (lg.x0 + lg.x1) / 2;
    if (!(await C.drop(h, lg, lg.x0, d))) return;
    await Promise.all([
      C.walk(h, lg, mid + d * 30),
      C.wait(600).then((ok) => ok && C.drop(g, lg, lg.x0, d)).then((ok) => ok && C.walk(g, lg, mid)),
      C.wait(1200).then((ok) => ok && C.drop(k, lg, lg.x0, d)).then((ok) => ok && C.walk(k, lg, mid - d * 28)),
    ]);
    if (run.dead || C.halted) return;
    const [rang] = await Promise.all([strike(), p.again ? true : C.hold([[h, STAND], [g, STAND], [k, STAND]], 2000)]);
    if (!rang || C.halted) return;
    did = true;
    if (!(await toast(p.again ? 1800 : 3600))) return;
    clockHands(run, live(clock), "past");
    if (!(await C.hold([[h, STAND], [g, STAND], [k, STAND]], 600))) return;
    await Promise.all([h, g, k].map((a, i) => C.wait(i * 400).then((ok) => ok && C.walk(a, lg, lg.x1)).then((ok) => ok && C.exit(a, d))));
  });
  await run.sleep(1200);
  return did;
}
// 1 Jan by day: the child waits at the water's edge with the towels; two
// swimmers run into the sea in the card's corner, splash, run straight
// back out and are wrapped in the towels.
async function dive(run, ctx) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, box = firstBox(run.oen.sea), big = rough(ctx);
  const c = box && DECOR.forPass(run.owner).find((q) => q.el === box.card.el && q.room >= S.parentSwim.h + 4);
  let legs = null, edge = 0;
  if (c) {
    const right = box.x + box.w / 2 > c.left + c.width / 2, far = right ? c.l + 20 : c.r - 20;
    edge = right ? box.x + SEA_SAND * 2 : box.x + box.w - SEA_SAND * 2;
    if (Math.abs(edge - far) >= 110) legs = [{ c, x0: far, x1: edge, y: c.top - (c.cap ? 2 : 0) }];
  }
  const side = legs ? Math.sign(legs[0].x1 - legs[0].x0) : run.oenSide;
  await castPass(run, { side, legs, speed: 64 * k, cycle: 400 / k, stand: STAND, halt: (C) => C.actors.forEach((a) => C.pose(a, STAND)) }, async (C, L) => {
    const kid = C.actor(S.kid, PEOPLE.kid.name, { dress: (el) => dress(run, el, look, "kid", "towels") });
    const sw = ["parent", "guest"].map((who) => C.actor(S[`${who}Swim`], PEOPLE[`${who}Swim`].name, { dress: (el) => dress(run, el, look, `${who}Swim`) }));
    if (!L) {
      await Promise.all([kid, ...sw].map((a, i) => C.wait(i * 700).then((ok) => ok && C.stroll(a, side, 8000))));
      return;
    }
    const g = L[0], d = legDir(g), wait = g.x1 - d * 44;
    if (!(await C.drop(kid, g, g.x0, d))) return;
    const runIn = async (a, i) => {
      if (!(await C.wait(500 + i * 450)) || !(await C.drop(a, g, g.x0, d)) || !(await C.walk(a, g, g.x1 - d * i * 6))) return false;
      const xw = edge + d * (14 + i * 26);
      if (!(await C.jump(a, xw, g.y, 14))) return false;
      C.pose(a, WADE, d);
      puff(run, xw, g.y - 10, { n: big ? 9 : 5, spread: big ? 26 : 16, colour: "#e8f4ff", dy: -6 });
      if (!(await C.hold([[a, [SPLASH, WADE]]], big ? 2200 : 1600, 450))) return false;
      puff(run, xw, g.y - 10, { n: 4, spread: 14, colour: "#e8f4ff", dy: -4 });
      if (!(await C.jump(a, wait + d * (16 + i * 22), g.y, 14, JUMP))) return false;
      C.land(a, g);
      C.pose(a, TOWEL, -d);
      return true;
    };
    const [, ...back] = await Promise.all([C.walk(kid, g, wait), runIn(sw[0], 0), runIn(sw[1], 1)]);
    if (back.includes(false)) return;
    putDown(kid, "towels");
    if (!(await C.hold([[kid, STAND, d], [sw[0], TOWEL, -d], [sw[1], TOWEL, -d]], 1400))) return;
    await Promise.all([kid, ...sw].map((a, i) => C.wait(i * 300).then((ok) => ok && C.walk(a, g, g.x0)).then((ok) => ok && (C.pose(a, a === kid ? STAND : TOWEL, -d), C.exit(a, -d)))));
  });
  await run.sleep(1200);
  return true;
}
// 2 Jan: the child drags the bare tree to the heap; one more on it. Three already: a look.
async function trees(run, ctx, p, D) {
  const d = run.oen.heap, n = Math.min(3, (p.heap || 0) + 1), add = () => { setProp(run, d, n); see(D, "trees"); };
  if (p.again) return visit(run, ctx, ["kid"], d, (C, M) => C.hold([[M[0].a, STAND]], 1600), { back: 40 });
  return visit(run, ctx, ["kid"], d, async (C, M) => {
    const a = M[0].a;
    if (!(await C.hold([[a, STAND]], 500))) return false;
    putDown(a, "drag");
    add();
    dust(run, d, 0.45, "#2b6b37", 6);
    return C.hold([[a, STAND]], 1200);
  }, { back: 40, carry: ["drag"], fallback: add });
}
const SCENES = {
  quiet: (run, ctx) => past(run, ctx, ["parent"]), home: (run, ctx) => past(run, ctx, ["guest"]), stroll: (run, ctx) => past(run, ctx, ["parent", "kid"]),
  stall, plate, oliebollen, midnight, dive, trees,
};

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow (a new date starts afresh).
function dateState(run) {
  const o = run.owner, had = o.oenDate;
  return had && had.day === run.day ? had : (o.oenDate = { day: run.day, st: {} });
}
// A scene's change seen: its mark at once (see marks()).
const see = (D, scene) => { D.st = marks(D.st, scene); };
async function oudEnNieuw(run, ctx) {
  if (!run.oen) run.oen = {};
  run.oenSide = -(run.oenSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, D.st);
  scenery(run, ctx, p);
  const did = await SCENES[p.scene](run, ctx, p, D);
  if (did && !run.dead) D.st = marked(D.st, p.scene);
  await run.sleep(1200);
}

defineSeason({
  id: "oud-en-nieuw-nl",
  name: "Oud en Nieuw",
  since: "0.2.8",
  about: "The Dutch see the year out with oliebollen, round doughnuts fried in oil. On New Year's Day thousands run into the cold North Sea.",
  aka: ["Oudejaarsavond", "Nieuwjaar"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["netherlands"],
  date: DATE.fixed(12, 31, 1, 1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 1 } },
  snowCaps: true,
  play: oudEnNieuw,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the parent", select: '[data-sf-actor="parent"]' },
    decor: { name: "the oliebollen stall", id: "stall", min: 1 },
  },
  internals: {
    ART, ON_PAL, PEOPLE, KID, ADULT, SWIM, STALL, BAG, TOWELS, FIR, DRAG, PLATE, SEA, HEAP, WANT, EVE,
    JUMP, STAND, REACH, TOAST, CHEER, WADE, SPLASH, TOWEL, TALL, plan, marks, marked, corners, rough, people, sprites,
  },
});
} // end of the show's own code
}
