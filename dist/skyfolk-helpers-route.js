// Skyfolk 0.3.0, helper file "route": built from src/helpers/route.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.0";
export const family = "route";
export default function (K) {
"use strict";
const { $, DECOR, LOOKS, SEASONS, STOP, follow, line, out, platforms, px, route } = K;
{ // the helpers' own code
// route: a group on a route with its stops and cues (groupPass), the legs it walks (legDir, onLeg, trailSpot, stretchLeg, cardLeg, edgeLeg, legOnCard), one member walking it (walkRoute, walkOff, legHop), routes through given cards (routeVia, routeStops) and a visit to a card (routeToCard, routeStepIn, routeStepOut)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "A group on a route".

const legDir = (L) => Math.sign(L.x1 - L.x0) || 1;
const onLeg = (L, x) => Math.min(Math.max(L.x0, L.x1), Math.max(Math.min(L.x0, L.x1), x));
// back px behind x on leg k, onto the legs before (never before the start) → { leg, x }
function trailSpot(legs, k, x, back) {
  let g = k, L = legs[g], pos = onLeg(L, x), room = Math.abs(pos - L.x0);
  while (back > room && g > 0) { back -= room; g--; L = legs[g]; pos = L.x1; room = Math.abs(L.x1 - L.x0); }
  return { leg: g, x: pos - legDir(L) * Math.min(back, room) };
}
// L made to reach from back to ahead (only longer), pad px inside its card
function stretchLeg(L, back, ahead, pad = 26) {
  if (!L.c) return L;
  const d = legDir(L), cl = (v) => Math.min(L.c.r - pad, Math.max(L.c.l + pad, v)), b = cl(back), a = cl(ahead);
  if ((L.x0 - b) * d > 0) L.x0 = b;
  if ((a - L.x1) * d > 0) L.x1 = a;
  return L;
}
const cardLeg = (c, side = 1, pad = 26) => ({ c, x0: side > 0 ? c.l + pad : c.r - pad, x1: side > 0 ? c.r - pad : c.l + pad, y: c.top - (c.cap ? 2 : 0) });
const edgeLeg = (side = 1, pad = 24) => ({ c: null, x0: side > 0 ? -pad : innerWidth + pad, x1: side > 0 ? innerWidth + pad : -pad, y: innerHeight - 2 });
// The index of the leg on card element el (-1: none; legs null too).
const legOnCard = (legs, el) => (legs ? legs.findIndex((L) => L.c && L.c.el === el) : -1);
// A route through given cards: route() over the platforms with o.room px
// above them (or o.cards), from o.side, o.pad px in (26), at most o.max legs
// (2 or more). o.start: the first card's element, or a test (c) → bool.
// With o.want (a Set of card elements: the most legs on them) or
// o.score(legs), the best of o.tries routes (8; o.start, or else o.want,
// for the first o.startTries, 5), stopping at o.enough (o.want's size).
// → legs, or null without two cards.
function routeVia(run, o = {}) {
  const want = o.want, s = o.start;
  let cards = o.cards || DECOR.forPass(run.owner), best = null, top = -1;
  if (o.room) cards = cards.filter((c) => c.room >= o.room);
  if (cards.length < 2) return null;
  const start = typeof s === "function" ? s : s ? (c) => c.el === s : want && want.size ? (c) => want.has(c.el) : null;
  const score = o.score || (want && ((legs) => legs.filter((g) => want.has(g.c.el)).length));
  const tries = o.tries || (score ? 8 : 1), enough = o.enough != null ? o.enough : want ? want.size : 0;
  for (let k = 0; k < tries && top < enough; k++) {
    let legs = route(cards, o.pad || 26, innerWidth, innerHeight, o.side || 1, Math.random, k < (o.startTries || 5) ? start : null);
    if (!legs) continue;
    if (o.max) legs = legs.slice(0, Math.max(2, o.max));
    const n = score ? score(legs) : 0;
    if (n > top) { best = legs; top = n; }
  }
  return best;
}
// A route to the card of element el for a visit to something on it: from
// side, up to 3 legs (o.whole: 4, and the legs after it kept too), over
// cards with o.room px above them (56), from o.cards (the platforms). The
// legs end on el's card; when no route reaches it, one leg along that card
// (12 px in). → { legs, k (the leg on el's card), card } or null (el is no
// card of o.cards).
function routeToCard(run, el, side, o = {}) {
  const cards = o.cards || DECOR.forPass(run.owner), card = cards.find((c) => c.el === el);
  if (!card) return null;
  const legs = routeVia(run, { cards, side, want: new Set([el]), max: o.whole ? 4 : 3, room: o.room || 56 }), k = legOnCard(legs, el);
  if (k < 0) return { legs: [cardLeg(card, side, 12)], k: 0, card };
  return { legs: o.whole ? legs : legs.slice(0, k + 1), k, card };
}
// A visit's figure a fades in where it stands, at x on leg X.L facing d,
// over ms (800), at y (the leg's), in frame f (6: standing): someone at
// home, or out of the fog. X: { C, L }. → true (once halted it throws
// STOP, as $ does).
async function routeStepIn(X, a, x, d, ms = 800, y = X.L.y, f = 6) {
  const { C } = X;
  C.place(a, x, y, d); C.pose(a, f, d);
  return $(C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], ms));
}
// A visit's figure a leaves: step px (26) back along leg X.L towards dir,
// then a hop down, faded out. → false once halted.
async function routeStepOut(X, a, dir, step = 26) {
  const { C, L } = X, x = onLeg(L, a.x + dir * step);
  if (Math.abs(x - a.x) > 4 && !(await C.walk(a, L, x))) return false;
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + dir * 22, a.y + 30), opacity: 0 }], 520, "ease-in");
}
// the stops in route order, none on a leg after the one that ends it
function routeStops(legs, stops) {
  const at = (s) => (s.x - legs[s.leg].x0) * legDir(legs[s.leg]), ended = new Set();
  return stops.filter((s) => legs[s.leg]).sort((p, q) => p.leg - q.leg || at(p) - at(q)).filter((s) => !ended.has(s.leg) && (!s.ends || ended.add(s.leg)));
}
// a jumps to the start of leg L (lift 30 + 0.15 × the gap; frame: the jump
// frame) and lands there. → false once halted.
async function legHop(C, a, L, frame) {
  if (!(await C.jump(a, L.x0, L.y, 30 + Math.abs(L.x0 - a.x) * 0.15, frame))) return false;
  C.land(a, L);
  return true;
}
// m ({ a, g }) walks on along legs to x on leg k: from leg m.g (none: dropped
// in at the first leg's start) to the end of each leg and a hop (legHop) to the
// next (past leg k already: to x on its own leg); m.g follows, m.moving is true while it walks a leg. o: speed, walk(m,
// L, x) (a step of your own), leg(m, L, g, end) before each leg's walk (false
// stops), slip(m, g) asked before a walk of more than 90 px (true: the slip:
// 40 px, frame 5, a 30 px slide, a rest), frame (the jump's, or (m) → it).
// → true, false once halted.
async function walkRoute(C, legs, m, k, x, o = {}) {
  const a = m.a, walk = (L, to) => (o.walk ? o.walk(m, L, to) : C.walk(a, L, to, o.speed));
  if (m.g == null) {
    m.g = 0;
    if (!(await C.drop(a, legs[0], legs[0].x0, legDir(legs[0])))) return false;
  }
  for (;;) {
    const L = legs[m.g], end = m.g >= k ? onLeg(L, x) : L.x1;
    if (o.leg && !(await o.leg(m, L, m.g, end))) return false;
    m.moving = true;
    if (o.slip && Math.abs(end - a.x) > 90 && o.slip(m, m.g)) {
      const d = Math.sign(end - a.x);
      if (!(await walk(L, a.x + d * 40))) return false;
      C.pose(a, 5, d);
      const x0 = a.x;
      a.x += d * 30;
      if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "ease-out")) || !(await C.wait(200))) return false;
    }
    if (!(await walk(L, end))) return false;
    m.moving = false;
    if (m.g >= k) return true;
    if (!(await legHop(C, a, legs[++m.g], typeof o.frame === "function" ? o.frame(m) : o.frame))) return false;
  }
}
// m on to the end of the route (walkRoute, o as there) and off the screen the
// way the last leg goes. → false once halted.
async function walkOff(C, legs, m, o) {
  const L = legs[legs.length - 1];
  return (await walkRoute(C, legs, m, legs.length - 1, L.x1, o)) && C.exit(m.a, legDir(L));
}
// list[0] leads, the others ({ a }) follow on the route, stopping at its stops → true if all walked it.
// A stop with indoor: true is at a thing indoors (docs/DECISIONS.md, "Indoors"): each steps in as it
// arrives (LOOKS.inside) and out again once the stop's beat is over, unless the walk was halted.
async function groupPass(C, legs, list, o = {}) {
  const run = C.run, fixed = !C.tied, line = o.formation === "line", beat = o.beat || (line ? "lead" : "all");
  if (!legs) legs = [edgeLeg(o.side, o.edge)];
  const gap = o.gap || 26, lead = list[0], stops = routeStops(legs, o.stops || []), SL = o.slip, slipped = new Set();
  const val = (v, m) => (typeof v === "function" ? v(m) : v), ok = () => !C.halted && !run.dead;
  const stand = (m, d) => { const f = val(o.stand, m); if (f != null) C.pose(m.a, f, d); };
  const act = async (s, m) => {
    const r = (await (o.act ? o.act(s, m) : s.action(m, s))) !== false && ok();
    if (s.indoor && r) {
      if (s.beat === "each") LOOKS.inside(m.a.el, false);
      else { s.over = true; list.forEach((q) => LOOKS.inside(q.a.el, false)); }
    }
    return r;
  };
  const spotOf = (s, m, i) => {
    if (s.spots) return s.spots[i];
    if (o.spot) return o.spot(s, m, i);
    if (!line) return trailSpot(legs, s.leg, s.x, i * gap);
    const L = legs[s.leg], d = legDir(L), x = s.x - d * gap * i;
    return { leg: s.leg, x: (x - L.x0) * d < 0 ? L.x0 : x };
  };
  // where the leader leaves each leg
  const ends = legs.map((L, g) => stops.reduce((e, s) => (s.leg === g && !s.cue && (s.ends || (s.x - e) * legDir(L) > 0) ? s.x : e), L.x1));
  const maxMs = o.maxMs || 16000, hold = o.wait || 12000;
  let gone = false; // the leader's walk is over (followers stop waiting for it)
  const walk = (m, L, x) => (Math.abs(x - m.a.x) > 1 ? C.walk(m.a, L, x, L.c ? m.a.speed : Math.max(m.a.speed, (Math.abs(L.x1 - L.x0) * 1000) / maxMs)) : Promise.resolve(ok()));
  const stepTo = async (m, L, g, x) => {
    const a = m.a;
    if (SL && !slipped.has(m) && (SL.leg == null || SL.leg === g) && Math.abs(x - a.x) >= (SL.min || 1) && (!SL.who || SL.who(m, g))) {
      slipped.add(m);
      const d = Math.sign(x - a.x), rest = SL.rest != null ? SL.rest : 200;
      if (!(await walk(m, L, a.x + (x - a.x) * (SL.at || 0.35)))) return false;
      C.pose(a, val(SL.frame, m), d);
      if (SL.wobble !== false) run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
      if (SL.fx) SL.fx(m, d);
      const x0 = a.x;
      a.x += d * Math.min(SL.by || 34, Math.abs(x - x0));
      if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], SL.ms || 650, "cubic-bezier(.2,.7,.3,1)")) || (rest && !(await C.wait(rest)))) return false;
    }
    return walk(m, L, x);
  };
  const walker = async (m, i) => {
    const a = m.a, wait = typeof o.lag === "function" ? o.lag(i, m) : i * (o.lag != null ? o.lag : (gap / lead.a.speed) * 1000);
    if (wait > 0 && !(await C.wait(wait))) return false;
    for (let g = 0; g < legs.length; g++) {
      const L = legs[g], d = legDir(L);
      if (g) { if (!(await C.jump(a, L.x0, L.y, (o.lift != null ? o.lift : 30) + Math.abs(L.x0 - a.x) * 0.15))) return false; C.land(a, L); } else if (fixed) { C.place(a, L.x0, L.y, d); a.el.style.opacity = ""; } else if (!(await C.drop(a, L, L.x0, d))) return false;
      if (o.land && (g || !fixed)) o.land(m, L);
      m.moving = true;
      if (o.legStart) o.legStart(m, g, L);
      for (const s of stops) {
        if (s.cue) { // the leader walks through; the action starts as it walks on
          if (m !== lead || s.leg !== g) continue;
          if (!(await stepTo(m, L, g, s.x))) return false;
          Promise.resolve().then(() => act(s, m)).catch(() => {});
          continue;
        }
        if ((s.beat !== "each" && s.done) || (s.who && !s.who(m, i))) continue;
        const sp = spotOf(s, m, i);
        if (sp.leg !== g) continue;
        for (const w of sp.path || [sp]) { if (o.via) o.via(m, w); if (!(await stepTo(m, L, g, w.x))) return false; }
        m.moving = false;
        if (s.indoor && !s.over) LOOKS.inside(a.el);
        if (o.arrive) o.arrive(m, s, legs[sp.leg]); else stand(m, d);
        if (s.beat === "each") { if (!(await act(s, m))) return false; } else {
          s.n++;
          const until = performance.now() + hold;
          if (m === lead) {
            while (s.beat === "all" && s.n < s.need && performance.now() < until) if (!(await C.wait(60))) return false;
            if (s.beat === "all") { if (o.ready) o.ready(s); else list.forEach((q) => stand(q, q.a.d)); }
            s.ok = await act(s, m);
            s.done = true;
          } else while (!s.done && !gone && performance.now() < until) if (!(await C.wait(60))) return false;
          if (s.done && !s.ok) return false;
        }
        if (s.end) return o.end ? o.end(s, m) : s.end === true || s.end(m, s);
        m.moving = true;
        if (s.ends) break;
      }
      if (!(await stepTo(m, L, g, ends[g])) || (o.legEnd && !(await o.legEnd(m, g, L)))) return false;
    }
    m.moving = false;
    return fixed || C.exit(a, legDir(legs[legs.length - 1]));
  };
  // a stop the leader sits out is played by each member; the leader waits only for the members a stop admits
  stops.forEach((s) => { s.n = 0; s.done = false; s.ok = true; s.over = false; s.beat = s.who && !s.who(lead, 0) ? "each" : beat; s.need = list.filter((q, i) => !s.who || s.who(q, i)).length; });
  return (await Promise.all(list.map((m, i) => walker(m, i).then((r) => { if (m === lead) gone = true; return r; })))).every(Boolean);
}
return { cardLeg, edgeLeg, groupPass, legDir, legHop, legOnCard, onLeg, routeStepIn, routeStepOut, routeStops, routeToCard, routeVia, stretchLeg, trailSpot, walkOff, walkRoute };
} // end of the helpers' own code
}
