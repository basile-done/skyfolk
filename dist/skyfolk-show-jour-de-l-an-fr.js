// Skyfolk 0.3.0, show file "jour-de-l-an-fr": built from src/seasons/jour-de-l-an-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "jour-de-l-an-fr";
export const helpers = ["midnight","sleigh","trail"];
export default function (K) {
"use strict";
const { $, CALENDAR, DATE, DECOR, LOOKS, PAL, SEASONS, actorNamed, blank, breath, bringerPass, bringerStops, cardPass, cast, castPass, clockHands, clockOn, clockStrike, defineSeason, dots, evening, firstBox, follow, followTrail, fr, frameHtml, grid, lazyArt, midnightBeat, out, puff, px, smallHours, snowTop, stamp, sweat, upperCards } = K;
{ // the show's own code
// jour-de-l-an-fr: Jour de l'An, New Year in France, 31 Dec–1 Jan, afterglow 2 Jan (31 Dec: a sprig of mistletoe hung over the door in the morning, the table laid in the afternoon; in the evening the long supper at the table, then the clock strikes twelve and the two grown-ups kiss under the mistletoe while the child cheers; 1 Jan: the postal worker brings a calendar and is handed the envelope of étrennes at the door, then neighbours wish each other a good year, a quiet walk in the evening; 2 Jan: the good wishes go on, a greeting card handed over)
//
// A household story; every card is a room of the home, the family of the
// French Christmas show. Only what the sources record (their ids in the
// show's research notes): the réveillon, a long supper at a laid table that
// lasts until midnight (s58), the kiss under a sprig of mistletoe as
// midnight strikes, green and white (s58), the étrennes, an envelope handed
// at the door to the people who serve the household, who bring a calendar
// (s58, s53), neighbours stopping each other to wish a good year, the
// greeting card, and the wishes going on after the day (s58), 1 January a
// legal holiday (s1, s2). The show's own, not the sources': the sprig hung
// over the door, the table laid in the afternoon, the clock on a card for
// the strike, the postal worker as the caller (plain coat, no mark), the
// evening walk. No fireworks (none recorded; docs/DECISIONS.md, "Fireworks
// only where midnight fireworks are what people do"), no confetti, no food
// named, no bottle, no text.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   31 Dec: in the small hours a parent walks quietly past; at dawn and in
//     the morning the parent hangs the sprig over the door; in the
//     afternoon the parent lays the table; in the evening (the midnight
//     family's "before": dusk, or a night whose sun is not rising) two
//     scenes, each once a round, the round kept on the card across the
//     evening's windows (the supper first at dusk, the midnight first at
//     night): the supper (the three at the laid table, the clock near
//     twelve) and the midnight (the clock strikes, the grown-ups kiss in
//     the doorway under the sprig, the child cheers; the hands move past
//     twelve). What has happened stays for the date (the sprig hung, the
//     table laid, the clock struck): a scene seen again is a quiet look,
//     the kiss again without a second strike.
//   1 Jan: in the small hours ("after") the table left laid, the clock past
//     twelve, a parent walks past; else, until it has been seen, the
//     étrennes at the door (the caller's calendar for the household's
//     envelope), by day and at dusk (at night only when the date has had
//     no day: in the polar night; nobody calls at 23:00); then by day the
//     wishes (a neighbour hands a greeting card), in the evening a quiet walk.
//   2 Jan (afterglow): the wishes; a quiet walk past in the small hours.
// Weather: LOOKS on every walker (umbrellas in rain and storm, snow on
// heads, lantern glow at night and in fog, a hurry in storms, one slip on
// ice, breath in a frost, sweat in the heat); the door, the table and the
// clock are indoors, and so is the household at them: the supper and the
// midnight are indoor scenes (LOOKS.of's indoor: no umbrella, no snow on
// the head, no hurry, slip or breath, the glow at night only), and the
// parent who stops on a walk to hang the sprig or lay the table puts the
// umbrella away for it (LOOKS.within). The caller and the walks past are
// out of doors. Nothing is lit, nothing flashes: the strike is the
// clock's wobble without sparks.

// ---- art
const JL_PAL = {
  ...PAL,
  x: "#8e1f3a", m: "#2b3a67", c: "#f1e6c8", q: "#c9a227", j: "#3a3446", f: "#24345a", h: "#c9c9cf", t: "#7fa64a", p: "#3f6b4a", z: "#2a2433", i: "#cfe3ee",
}; // x wine, m navy, c cream, q gold, j dark coat, f the caller's blue, h grey hair, t mistletoe, p green coat, z the open doorway, i glass
// Template capitals → palette letters ({ H: "a", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 14, facing right: H cap, A hair, S scarf, C coat, L
// trousers, B boots. Frames: walk 0–3, jump 4, slip 5, stand 6, wave 7, cheer 8 (both arms up).
const KID_TOP = ["...HHHH...", "..HHHHHH..", "..AAssss..", "..Asssks..", "...ssss...", "..SSSSSS..", "..SCCCCC..", "..CCCCCCs.", "..CCCCCC..", "..CCCCCC..", "...LLLL..."];
const KID_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], KID_STAND, KID_STAND, KID_STAND,
];
const KID_ARMS = [
  {}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, { 7: "sCCCCCCCCs" }, { 7: "sCCCCCCCCs", 8: "..CCCCCC.." }, {},
  { 3: "..Asssks.s", 4: "...ssss.C.", 5: "..SSSSSSC.", 6: "..SCCCCCC.", 7: "..CCCCCC.." },
  { 2: "s.AAssss.s", 3: "C.Asssks.C", 4: "C..ssss..C", 5: ".CSSSSSSC.", 7: "..CCCCCC.." },
];
const KID = KID_LEGS.map((legs, i) => [...fr(KID_TOP, KID_ARMS[i]), ...legs]);
// A grown-up, 12 × 17: H hair, C coat, J jumper, L legs, B shoes; P a cap.
// Front hand (9, 8). Frames: walk 0–3, jump 4, slip 5, stand 6, give 7
// (the front arm out: to hand over, to wave), kiss 8 (leaning forward).
const AD_TOP = ["....HHHH....", "...HHHHHH...", "..HHHsssss..", "..HHsssks...", "...HHssss...", "....ssss....", "...CCCCCC...", "..CCJJJJCC..", "..CCJJJJCs..", "..sCJJJJC...", "...CJJJJC...", "...CCCCCC...", "...CCCCCC..."];
const AD_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  AD_STAND, AD_STAND, AD_STAND,
];
const GIVE_ARM = { 8: "..CCJJJJCCCs", 9: "...CJJJJC..." };
const AD_ARMS = [{}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, {}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, { 6: ".s.CCCCCC.s.", 7: "..CCJJJJCC.." }, { 8: "sCCCJJJJCCCs", 9: "...CJJJJC..." }, {}, GIVE_ARM, GIVE_ARM];
const lean = (rows) => rows.map((r, y) => (y <= 5 ? "." + r.slice(0, -1) : r));
const adult = (top) => AD_LEGS.map((legs, i) => [...(i === 8 ? lean : (g) => g)(fr(top, AD_ARMS[i])), ...legs]);
const ADULT = adult(AD_TOP);
const PEOPLE = {
  kid: [KID, { H: "r", A: "a", S: "r", C: "m", L: "k", B: "a" }],
  parent: [ADULT, { H: "k", C: "j", J: "c", L: "j", B: "a" }],
  partner: [adult(fr(AD_TOP, { 0: "...HHHHH....", 1: "..HHHHHHH...", 4: "..HHHssss...", 5: "..HHssss...." })), { H: "b", C: "x", J: "c", L: "k", B: "a" }],
  neighbour: [adult(fr(AD_TOP, { 0: "..HH.HHH....", 1: ".HHHHHHHH..." })), { H: "h", C: "p", J: "c", L: "p", B: "a" }],
  // the postal worker: a peaked cap, a plain coat, a satchel at the hip; no mark
  caller: [adult(fr(AD_TOP, { 0: "...PPPPP....", 1: "...PPPPPPP..", 10: "..aCJJJJC...", 11: "..aaCCCCC...", 12: "..aaCCCCC..." })), { P: "f", H: "a", C: "f", J: "f", L: "f", B: "k" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const JUMP = 4, STAND = 6, GIVE = 7, KISS = 8, WAVE = 7, CHEER = 8;

// Small things carried or handed over (no writing on any): the envelope,
// the caller's calendar (a picture above a grid), the greeting card with a sprig.
const ENVELOPE = ["nnnnnn", "nknnkn", "nnkknn", "nnnnnn"];
const CALENDAR = [".k..k.", "uuuuuu", "uuuuyu", "eeeeee", "nnnnnn", "ngngng", "nnnnnn"];
const GREETING = ["cccccc", "cctccc", "ctntcc", "cctncc", "cccccc"];
// The mistletoe: a string from the lintel, green leaves, white berries.
const SPRIG = [".k..", ".k..", "tkt.", "ttnt", ".tnt", "..t."];
const SPRIG_AT = [6, 2];

// The door, 16 × 26, in its frame: 0 closed, 1 open with the householder
// holding out the envelope, 2 open, the calendar taken; + DOOR_SPRIG: the
// sprig hangs from the lintel.
const CLOSED = 0, OPEN_ENVELOPE = 1, OPEN_CALENDAR = 2, DOOR_SPRIG = 3;
const LEAF = ["bbbbbbbbbbbb", "bbbbbbbbbbbb", "baaaabbaaaab", ..."babbabbabbab ".repeat(6).trim().split(" "), "baaaabbaaaab", "bbbbbbbbbbbb", "bbbbbbbbbbyb", "bbbbbbbbbbbb", "baaaabbaaaab", ..."babbabbabbab ".repeat(6).trim().split(" "), "baaaabbaaaab", "bbbbbbbbbbbb", "bbbbbbbbbbbb", "bbbbbbbbbbbb"];
const DOOR = [false, true].flatMap((sprig) => [CLOSED, OPEN_ENVELOPE, OPEN_CALENDAR].map((st) => {
  let g = ["a".repeat(16), "a".repeat(16), ...Array.from({ length: 24 }, () => "aa" + ".".repeat(12) + "aa")];
  if (st === CLOSED) g = stamp(g, LEAF, 2, 2);
  else {
    g = stamp(g, Array.from({ length: 24 }, () => "z".repeat(12)), 2, 2);
    g = stamp(g, people("parent")[GIVE], 2, 9);
    g = stamp(g, st === OPEN_ENVELOPE ? ["nnnn", "nkkn", "nnnn"] : ["uuu", "eee", "nnn", "ngn"], 12, 15);
  }
  return sprig ? stamp(g, SPRIG, ...SPRIG_AT) : g;
}));
const doorFrame = (state, sprig) => state + (sprig ? DOOR_SPRIG : 0);

// The table, 26 × 10: a cream cloth with a gold edge; 1 laid (plates and
// plain glasses; nothing named on them, no bottle, no candles).
const BARE = 0, LAID = 1;
const TABLE = [BARE, LAID].map((laid) => {
  let g = blank(26, 10);
  g = stamp(g, ["c".repeat(26), "c".repeat(26), "q".repeat(26)], 0, 3);
  for (let y = 6; y < 10; y++) g = dots(g, [[1, y, "a"], [24, y, "a"]]);
  if (laid) for (const x of [2, 10, 18]) g = dots(g, [[x, 2, "n"], [x + 1, 2, "n"], [x + 2, 2, "n"], [x + 3, 2, "n"], [x + 5, 0, "i"], [x + 5, 1, "i"], [x + 5, 2, "i"]]);
  return g;
});

const JL = (frames, o = {}) => ({ frames, pal: JL_PAL, ...o });
const snowOf = (frames) => JL(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, JL(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  door: JL(DOOR), table: JL(TABLE), envelope: JL([ENVELOPE]), calendar: JL([CALENDAR]), greeting: JL([GREETING]),
};
const sprites = lazyArt(ART);
// The clock's face (the midnight family's clock); what stands in the free
// top corners, in this order; the tall things (the door, and the clock, in
// the family's own corner) take a card's top-right corner where they can.
const JL_FACE = "#f1e6c8";
const WANT = ["door", "table", "clock"], TALL = ["door", "clock"];

// ---- the plan (pure; the unit tests pin it down)
// The evening's two scenes, by preference: at dusk the supper first, at night the midnight.
const EVE = { dusk: ["supper", "midnight"], night: ["midnight", "supper"] };
// st: what this date has seen, kept on the card (hung, laid, struck, given;
// round: the evening scenes of this round). → { day (0 the 31st, 1 the 1st,
// 2 the 2nd), scene, again (the scene's work is done already: a quiet look),
// sprig (over the door), table (its frame, or null: not drawn), clock
// ("almost", "past", or null) }
function plan(ctx, st = {}) {
  const small = smallHours(ctx), beat = midnightBeat(ctx, 0);
  if (ctx.part === "after") return { day: 2, scene: small ? "quiet" : "wishes", again: false, sprig: true, table: null, clock: null };
  const day = Math.min(1, Math.max(0, ctx.dayIndex || 0)), none = { day, again: false, sprig: true, table: null, clock: null };
  if (day === 1) {
    if (beat === "after" || small) return { ...none, scene: "quiet", table: LAID, clock: "past" };
    if (!st.given && (ctx.phase !== "night" || ctx.rising == null)) return { ...none, scene: "etrennes" };
    return { ...none, scene: evening(ctx) ? "stroll" : "wishes" };
  }
  if (beat === "before") {
    const scene = EVE[ctx.phase === "dusk" ? "dusk" : "night"].filter((x) => !(st.round || []).includes(x))[0];
    return { ...none, scene, again: scene === "midnight" && !!st.struck, table: LAID, clock: st.struck ? "past" : "almost" };
  }
  if (small) return { ...none, scene: "quiet", sprig: false };
  if (ctx.phase === "dawn" || ctx.phase === "morning") return { ...none, scene: "sprig", again: !!st.hung, sprig: !!st.hung };
  return { ...none, scene: "table", again: !!st.laid, table: st.laid ? LAID : BARE };
}
// What a scene that played out leaves for the rest of the date (pure): its
// mark, and an evening scene in the round (a new round once both have
// played). The scenes also set their mark the moment it is seen. → the new st
const DONE = { sprig: "hung", table: "laid", midnight: "struck", etrennes: "given" };
function marked(st, scene) {
  const out = DONE[scene] ? { ...st, [DONE[scene]]: true } : { ...st };
  if (EVE.night.includes(scene)) { const r = [...(st.round || []), scene]; out.round = r.length >= EVE.night.length ? [] : r; }
  return out;
}

// ---- the scenery
// The corners for the show's things (pure): the free top corners of the
// upper cards (two on a card 200 px wide or more, one on a narrower card)
// in WANT's order; a tall thing takes the top-right one where it can (it
// rises over the bottom of the card above, and a tile's right half is
// usually empty, its icon and name on the left), the others the top-left
// one; null for a thing without a corner (the story goes on without it).
function corners(cards) {
  const free = cards.map((c) => ({ el: c.el, zones: c.width >= 200 ? ["top-left", "top-right"] : ["one"] }));
  return Object.fromEntries(WANT.map((id) => {
    const s = free.find((f) => f.zones.length);
    if (!s) return [id, null];
    const like = TALL.includes(id) ? "top-right" : "top-left", zone = s.zones.includes(like) || s.zones[0] === "one" ? like : s.zones[0];
    s.zones = s.zones[0] === "one" ? [] : s.zones.filter((z) => z !== zone);
    return [id, { el: s.el, zone }];
  }));
}
const live = (d) => (d && !d.dead ? d : null);
// One of the show's things in its corner (made once per window).
function prop(run, id) {
  const W = run.jl, sp = sprites()[id], at = W.at[id];
  if (W[id]) return live(W[id]);
  if (!at) return null;
  return (W[id] = run.decorate({
    id, zone: at.zone, w: sp.w, h: sp.h, inset: 14, sink: 2, data: { el: at.el, f: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { foot: true, attrs: `data-jl="${id}" data-frame="${box.data.f}"` }); },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-8px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// Change a thing's frame and redraw it, with a soft dip when it was on view.
function setProp(run, d, f) {
  if (!live(d) || d.data.f === f) return;
  d.data.f = f;
  DECOR.redraw(d);
  if (d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.3, offset: 0 }], { duration: 300, easing: "ease-out" });
}
function scenery(run, p) {
  const W = run.jl;
  if (!W.at) W.at = corners(upperCards(DECOR.forDecor(run.owner), 100, 0.8));
  setProp(run, prop(run, "door"), doorFrame(CLOSED, p.sprig));
  if (p.table != null) setProp(run, prop(run, "table"), p.table);
  const at = W.at.clock;
  if (p.clock && at) {
    W.clock = clockOn(run, { card: at.el, zone: at.zone, frame: p.clock, face: JL_FACE });
    clockHands(run, W.clock, p.clock);
  }
}
const sparkle = (run, d, x, y, colour = "#fff3b0") => { const box = live(d) && firstBox(d); if (box) puff(run, box.x + x, box.y + y, { parent: d.g, n: 5, spread: 16, colour }); };
// The sprig's middle in the door's box (px).
const SPRIG_PX = [(SPRIG_AT[0] + 3) * 2, (SPRIG_AT[1] + 4) * 2];
const sprigSparkle = (run, d) => { sparkle(run, d, ...SPRIG_PX, "#f4f4ec"); sparkle(run, d, ...SPRIG_PX, "#9cc46a"); };
// The leg a scene plays on: the card of one of the show's things, or the
// widest card when it has none. → { leg, box } or null (no cards).
function spotOf(run, d, h) {
  const box = live(d) && firstBox(d), all = DECOR.forPass(run.owner).filter((k) => k.room >= h);
  const c = (box && all.find((k) => k.el === box.card.el)) || all.filter((k) => k.r - k.l >= 120).sort((m, n) => n.r - n.l - (m.r - m.l))[0];
  return c ? { leg: { c, x0: c.l + 26, x1: c.r - 26, y: c.top - (c.cap ? 2 : 0) }, box: box && box.card.el === c.el ? box : null } : null;
}

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 } };
const HOLD = { calendar: [16, 14], envelope: [18, 18], greeting: [18, 16] };
const wearOf = (who) => { const S = sprites(), fit = who === "kid" ? FIT.kid : FIT.adult; return { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth }; };
const carry = (run, el, what) => run.wear(el, sprites()[what], HOLD[what][0], HOLD[what][1], what);
const drop = (el, what) => { const img = el.querySelector(`img[data-look="${what}"]`); if (img) img.remove(); };
function dress(run, el, look, who, what) {
  LOOKS.dress(run, el, look, wearOf(who));
  if (what) carry(run, el, what);
}
const castOf = (C, run, look, list) => list.map(([who, what]) => C.actor(sprites()[who], who, { dress: (el) => dress(run, el, look, who, what) }));
// A walk to a stop and a beat there (the sleigh family's walk, the stop
// placed by the show, and no other: stops without a picture get none of
// the family's): at one of its things, or beside the door (on the side
// towards the card's middle, where the householder looks out). Each place
// has its own stops ("visit-door", "visit-table"), so a window that goes on from
// one scene to the next never stops at the other's place. The household
// steps in for its stop (the caller stays at the door, out of doors). → the pass's { done, … }
async function visit(run, ctx, who, at, beat, what, place) {
  if (!(await run.settle(1500))) return { done: false };
  const look = LOOKS.of(ctx), stops = at ? { id: `visit-${place}`, ms: 500 } : null, inside = who !== "caller";
  if (stops) bringerStops(run, stops, { at: [at], frame: 0 });
  return bringerPass(run, {
    sprite: sprites()[who], name: who, look, side: run.jlSide, speed: who === "caller" ? 58 : 54, frames: { walk: 4, jump: JUMP, slip: 5, stand: STAND, give: GIVE },
    dress: (el) => dress(run, el, look, who, what), stops, onStop: (spot, a, C) => (inside ? LOOKS.within([a.el], () => beat(a, C)) : beat(a, C)),
  });
}
// The stop beside the door, on its side towards the card's middle → { el,
// frac, face (the way to the door: -1 left) }, or null without the door.
function besideDoor(run) {
  const box = live(run.jl.door) && firstBox(run.jl.door), c = box && box.card;
  if (!c) return null;
  const face = box.x + box.w / 2 > c.left + c.width / 2 ? 1 : -1, x = face > 0 ? box.x - 16 : box.x + box.w + 16;
  return { el: c.el, frac: Math.max(0.05, Math.min(0.95, (x - c.left) / c.width)), face };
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

// ---- the scenes (each → true when it played to the end)
async function quiet(run, ctx) {
  const r = await visit(run, ctx, "parent", null, () => true);
  await run.sleep(1600);
  return r.done;
}
// The parent hangs the sprig over the door; hung already: looks up at it.
async function sprig(run, ctx, p, D) {
  const d = run.jl.door, at = besideDoor(run), f = at ? at.face : -1;
  const r = await visit(run, ctx, "parent", at, async (a, C) => {
    if (!p.again) {
      if (!(await C.hold([[a, GIVE, f]], 800))) return false;
      setProp(run, d, doorFrame(CLOSED, true));
      see(D, "hung");
    } else if (!(await C.hold([[a, STAND, f]], 1200))) return false;
    sprigSparkle(run, d);
    return C.hold([[a, STAND, f]], 800);
  }, null, "door");
  await run.sleep(1400);
  return r.done;
}
// The parent lays the table; laid already: straightens it in passing.
async function table(run, ctx, p, D) {
  const d = run.jl.table;
  const r = await visit(run, ctx, "parent", live(d) && { decor: d }, async (a, C) => {
    if (!(await C.hold([[a, GIVE]], p.again ? 700 : 1100))) return false;
    setProp(run, d, LAID);
    see(D, "laid");
    sparkle(run, d, 26, 6);
    return C.hold([[a, STAND]], 600);
  }, null, "table");
  await run.sleep(1400);
  return r.done;
}
// The long supper: the three stand at the laid table and pass things round, then go.
async function supper(run, ctx) {
  if (!(await run.settle(1500))) return false;
  const look = LOOKS.of(ctx, { indoor: true }), on = spotOf(run, run.jl.table, sprites().parent.h);
  return walkOn(run, on, async (C, lg) => {
    const [h, q, k] = castOf(C, run, look, [["parent"], ["partner"], ["kid"]]), box = on.box;
    // stand on the side of the table towards the card's middle, facing it
    const right = !box || box.x + box.w / 2 < (lg.c.l + lg.c.r) / 2, d = right ? -1 : 1;
    const edge = box ? (right ? box.x + box.w : box.x) : (lg.c.l + lg.c.r) / 2, from = right ? lg.c.r - 26 : lg.c.l + 26;
    const xs = [8, 30, 52].map((dx) => Math.max(lg.c.l + 8, Math.min(lg.c.r - 8, edge - d * dx)));
    if (!(await enter(C, lg, [[h, xs[0]], [q, xs[1]], [k, xs[2]]], from, d))) return false;
    if (!(await C.hold([[h, [GIVE, STAND, STAND, STAND]], [q, [STAND, STAND, GIVE, STAND]], [k, [STAND, WAVE, STAND, STAND]]], 5200, 650))) return false;
    return leave(C, lg, [h, q, k], -d);
  });
}
// Midnight: the clock strikes, the two grown-ups kiss in the doorway under
// the sprig, the child cheers; the hands past twelve. Struck already: the kiss again.
async function midnight(run, ctx, p, D) {
  if (!(await run.settle(1500))) return false;
  const look = LOOKS.of(ctx, { indoor: true }), clock = run.jl.clock, door = run.jl.door, on = spotOf(run, door, sprites().parent.h);
  const strike = async () => { if (!p.again && (await clockStrike(run, live(clock), { sparks: false })) !== false) see(D, "struck"); };
  if (!on) { await strike(); clockHands(run, live(clock), "past"); return walkOn(run, null, null); }
  return walkOn(run, on, async (C, lg) => {
    const [h, q, k] = castOf(C, run, look, [["parent"], ["partner"], ["kid"]]);
    // they come from the side of the card away from the door's corner (s: 1 from the right) and walk on that way
    const cx = on.box ? on.box.x + on.box.w / 2 : (lg.c.l + lg.c.r) / 2, s = cx > (lg.c.l + lg.c.r) / 2 ? -1 : 1, d = -s;
    const from = s > 0 ? Math.max(cx + 40, lg.c.r - 26) : Math.min(cx - 40, lg.c.l + 26), kx = s > 0 ? Math.min(from, cx + 38) : Math.max(from, cx - 38);
    if (!(await enter(C, lg, [[h, cx - s * 9], [q, cx + s * 9], [k, kx]], from, d))) return false;
    const pose = (fh, fk) => [[h, fh, s], [q, fh, -s], [k, fk, -s]];
    const [ok] = await Promise.all([C.hold(pose(STAND, STAND), p.again ? 600 : 2400), strike()]);
    if (!ok) return false;
    C.wait(700).then((go) => go && sprigSparkle(run, door));
    if (!(await C.hold(pose(KISS, [CHEER, JUMP]), 2600, 450))) return false;
    clockHands(run, live(clock), "past");
    if (!(await C.hold(pose(STAND, CHEER), 700))) return false;
    return leave(C, lg, [h, q, k], d);
  });
}
// The étrennes at the door: the caller brings a calendar; the door opens,
// the householder holds out the envelope; they change hands; the door
// closes and the caller goes on with the envelope.
async function etrennes(run, ctx, p, D) {
  const d = run.jl.door, at = besideDoor(run), f = at ? at.face : -1;
  const r = await visit(run, ctx, "caller", at, async (a, C) => {
    if (!(await C.hold([[a, STAND, f]], 500))) return false;
    setProp(run, d, doorFrame(OPEN_ENVELOPE, true));
    if (!(await C.hold([[a, GIVE, f]], 1100))) return false;
    drop(a.el, "calendar");
    carry(run, a.el, "envelope");
    setProp(run, d, doorFrame(OPEN_CALENDAR, true));
    see(D, "given");
    if (!(await C.hold([[a, STAND, f]], 1000))) return false;
    setProp(run, d, doorFrame(CLOSED, true));
    return C.hold([[a, STAND, f]], 400);
  }, "calendar", "door");
  setProp(run, d, doorFrame(CLOSED, true));
  await run.sleep(1400);
  return r.done && !!at;
}
// Good wishes: the parent and a neighbour meet on a card, stop, wave; the
// neighbour hands over a greeting card; they go on their ways.
async function wishes(run, ctx) {
  if (!(await run.settle(1500))) return false;
  const look = LOOKS.of(ctx), on = spotOf(run, null, sprites().parent.h), side = run.jlSide;
  return walkOn(run, on, async (C, lg) => {
    const [h, n] = castOf(C, run, look, [["parent"], ["neighbour", "greeting"]]), mid = (lg.c.l + lg.c.r) / 2, [a, b] = side > 0 ? [lg.c.l + 26, lg.c.r - 26] : [lg.c.r - 26, lg.c.l + 26];
    if (!(await C.drop(h, lg, a, side))) return false;
    const go = await Promise.all([C.walk(h, lg, mid - side * 11), C.wait(300).then((ok) => ok && C.drop(n, lg, b, -side)).then((ok) => ok && C.walk(n, lg, mid + side * 11))]);
    if (!go.every(Boolean) || !(await C.hold([[h, WAVE, side], [n, GIVE, -side]], 1000))) return false;
    drop(n.el, "greeting");
    carry(run, h.el, "greeting");
    puff(run, mid, lg.y - 34, { n: 5, spread: 14, colour: "#fff3b0" });
    if (!(await C.hold([[h, STAND, side], [n, WAVE, -side]], 1000))) return false;
    const off = await Promise.all([C.walk(h, lg, b).then((ok) => ok && C.exit(h, side)), C.wait(200).then((ok) => ok && C.walk(n, lg, a)).then((ok) => ok && C.exit(n, -side))]);
    return off.every(Boolean);
  });
}
// The evening of the 1st: the parent and the child take a slow walk.
async function stroll(run, ctx) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), cycle = 640;
  const p = cardPass(run, { sprite: S.parent, name: "parent", side: run.jlSide, look, speed: 42, cycle, dress: (el) => dress(run, el, look, "parent") });
  const el = run.actor(S.kid, "kid");
  dress(run, el, look, "kid");
  const [, ok] = await Promise.all([p, followTrail(run, actorNamed(run, "parent"), [{ el, lag: 950, cycle: cycle / (look.hurry ? LOOKS.HURRY : 1), frame: null, loops: null }], { pose: (s, m) => trailPose(run, s, m) })]);
  await run.sleep(1600);
  return ok;
}
// A cast scene on one leg (on: from spotOf(); null: along the bottom edge).
async function walkOn(run, on, script) {
  let done = false;
  await castPass(run, { side: run.jlSide, legs: on ? [on.leg] : null, speed: 54, stand: STAND }, async (C, L) => {
    if (!L || !on || !script) {
      const [h, q] = castOf(C, run, LOOKS.of(run.ctx()), [["parent"], ["partner"]]);
      done = (await Promise.all([C.stroll(h, run.jlSide, 8000), C.wait(700).then((ok) => ok && C.stroll(q, run.jlSide, 8000))])).every(Boolean);
      return;
    }
    done = !!(await script(C, L[0]));
  });
  await run.sleep(1200);
  return done && !run.dead;
}
// They drop in one after another at `from` and walk to their places (the first furthest).
async function enter(C, lg, list, from, d) {
  const go = await Promise.all(list.map(([a, x], i) => C.wait(i * 600).then((ok) => ok && C.drop(a, lg, from, d)).then((ok) => ok && C.walk(a, lg, x))));
  return go.every(Boolean);
}
// They walk off one after another towards d and jump off the card.
async function leave(C, lg, list, d) {
  const end = d > 0 ? lg.c.r - 20 : lg.c.l + 20;
  const go = await Promise.all(list.map((a, i) => C.wait(i * 400).then((ok) => ok && C.walk(a, lg, end)).then((ok) => ok && C.exit(a, d))));
  return go.every(Boolean);
}
const SCENES = { quiet, sprig, table, supper, midnight, etrennes, wishes, stroll };

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh); a mark is set the moment it is seen.
function dateState(run) {
  const o = run.owner, had = o.jlDate;
  return had && had.day === run.day ? had : (o.jlDate = { day: run.day, st: {} });
}
const see = (D, mark) => { D.st = { ...D.st, [mark]: true }; };
async function jourDeLAn(run, ctx) {
  if (!run.jl) run.jl = {};
  run.jlSide = -(run.jlSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, D.st);
  scenery(run, p);
  const ok = await SCENES[p.scene](run, ctx, p, D);
  if (ok && !run.dead) D.st = marked(D.st, p.scene);
}

defineSeason({
  id: "jour-de-l-an-fr",
  name: "Jour de l'An",
  since: "0.2.8",
  aka: ["Nouvel An"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["france"],
  date: DATE.fixed(12, 31, 1, 1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 1 } },
  snowCaps: true,
  play: jourDeLAn,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the parent", select: '[data-sf-actor="parent"]' },
    decor: { name: "the door", id: "door", min: 1 },
  },
  internals: {
    ART, JL_PAL, PEOPLE, KID, ADULT, DOOR, TABLE, SPRIG, ENVELOPE, CALENDAR, GREETING, WANT, TALL, EVE, DONE,
    CLOSED, OPEN_ENVELOPE, OPEN_CALENDAR, DOOR_SPRIG, BARE, LAID, JUMP, STAND, GIVE, KISS, WAVE, CHEER, plan, marked, corners, doorFrame, people, sprites,
  },
});
} // end of the show's own code
}
