// Skyfolk 0.3.1, helper file "sleigh": built from src/helpers/sleigh.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.1";
export const family = "sleigh";
export default function (K) {
"use strict";
const { $, DECOR, LOOKS, PAL, SEASONS, blank, byTop, cardPass, cast, castPass, dropOnCards, firstBox, flyby, frameHtml, headroom, line, out, paint, puff, px, route, stamp } = K;
{ // the helpers' own code
// sleigh: a walk with stops (a gift-bringer's or anyone's), and the sleigh's fly-past (bringerPass, bringerStops, sleighArt, sleighPass, sleighAway)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Gift-bringers and the sleigh".
//
// No country's figure: the bringer is the show's sprite, the sleigh's rider
// the show's pixels, the gifts the show's sprites (the tree family's gift
// boxes, or its own). A bringer needs no sleigh. The product rules are
// kept here: the walk is card-tied (a scroll, resize or dialog hops it out;
// the things it fills are a decoration, faded while scrolling), the sleigh
// is fixed to the screen (data-sf-fixed, lowered under the weather strip,
// it ignores scrolling) and what it drops is card-tied; everything moves by
// transform and opacity through the run.

// ---- the sleigh, 16 × 13 art, and its team of reindeer (16 × 13 each), facing right
// Template letters: D the sleigh's dark wood, B its body, T the trim and the
// harness, K the runners. Rows 0–6 are the seat, where the rider sits
// (hidden from the waist down by the body).
const SLEIGH_PAL = { ...PAL, h: "#ffffff" };
const SLEIGH_BODY = [
  "................", "................", "................", "................", "................",
  "DD..............", "DD...........TTT", "DDBBBBBBBBBBBBB.", "DTTTTTTTTTTTTTD.", ".DDDDDDDDDDDDD..", "..DDDDDDDDDDD...",
  "...K...K...K...K", ".KKKKKKKKKKKKKK.",
];
const SLEIGH_SACK = ["....b..", "..lllll", ".lllllll", "lllllll."]; // the load when the show gives no rider
const SLEIGH_DEER_LEGS = [["...bb....bb.....", "..bb......bb....", ".kk........kk..."], ["....bb..bb......", "....bb..bb......", ".....kk..kk....."]];
// One reindeer (lead: the front one, its harness ends at the chest).
const sleighDeer = (legs, lead) => [
  "..........a.a.a.", "...........aaa..", "............bb..", "...........bbbbk", "...........bbb..", "..........bbb...",
  lead ? "TTTbbbbbbbbbb..." : "TTTbbbbbbbbbbTTT", "..bbbbbbbbbbb...", "...bllllllbb....", ...legs, "................",
];
const SLEIGH_CACHE_MAX = 16;
const SLEIGH_PAINTED = new Map(); // options → painted sprites (a few, kept for the page)

// Pure: the sleigh's two gallop frames → { frames, pal }. o: rider (the
// show's rows, up to 7 × 10, sitting in the seat; default a sack), deer
// (0, 1 or 2 reindeer; 2), body, trim, wood (colours: palette letters, or
// "#rrggbb"; red, gold, dark red), pal (the show's letters for the rider and
// the colours). The show's letters never recolour the family's: a letter
// its pal gives another colour than the family's palette gets a digit of
// its own (0–9, shared by equal colours; at most ten).
function sleighFrames(o = {}) {
  const own = o.pal || {}, pal = {}, ink = {};
  const digit = (v) => {
    const have = Object.keys(pal).find((k) => pal[k].toLowerCase() === String(v).toLowerCase());
    if (have) return have;
    const free = "0123456789".split("").find((x) => !(x in pal));
    if (!free) throw new Error("sleigh: at most 10 colours of the show's own");
    pal[free] = v;
    return free;
  };
  const letter = (ch) => (ch === "." ? ch : ch in own ? (own[ch] === SLEIGH_PAL[ch] ? ch : digit(own[ch])) : /[0-9]/.test(ch) ? "." : ch);
  for (const [k, c, def] of [["B", o.body, "r"], ["T", o.trim, "y"], ["D", o.wood, "d"]]) {
    const v = c || def;
    ink[k] = /^#[0-9a-f]{6}$/i.test(v) ? digit(v) : letter(v.charAt(0));
  }
  ink.K = "k";
  const rider = (o.rider ? o.rider.map((r) => r.replace(/./g, letter)) : SLEIGH_SACK).slice(-7).map((r) => r.slice(0, 10));
  const seat = stamp(blank(16, 13), rider, 2, 9 - rider.length);
  const sleigh = stamp(seat, SLEIGH_BODY).map((row) => row.replace(/[BTDK]/g, (ch) => ink[ch]));
  const n = Math.max(0, Math.min(2, o.deer != null ? o.deer : 2));
  const frames = [0, 1].map((f) => sleigh.map((row, i) => {
    const team = [sleighDeer(SLEIGH_DEER_LEGS[f], n === 1), sleighDeer(SLEIGH_DEER_LEGS[1 - f], true)].slice(2 - n);
    return row + team.map((d) => d[i].replace(/T/g, ink.T)).join("");
  }));
  return { frames, pal: { ...SLEIGH_PAL, ...pal } };
}
// The sleigh painted → { sleigh (scale 2: about 100 px wide with two
// reindeer), far (scale 1, for the far-away pass) }. o: as sleighFrames.
function sleighArt(o = {}) {
  const k = { rider: o.rider, deer: o.deer, body: o.body, trim: o.trim, wood: o.wood, pal: o.pal }, key = JSON.stringify(k);
  if (SLEIGH_PAINTED.has(key)) return SLEIGH_PAINTED.get(key);
  if (SLEIGH_PAINTED.size >= SLEIGH_CACHE_MAX) SLEIGH_PAINTED.clear();
  const f = sleighFrames(k), v = { sleigh: paint(f.frames, 2, true, f.pal), far: paint(f.frames, 1, true, f.pal) };
  SLEIGH_PAINTED.set(key, v);
  return v;
}

// The sleigh crosses the upper screen once on the core's gentle arc (a
// flyby: fixed to the screen, lowered under the weather strip), dropping 1–3
// of o.gifts onto the cards under its path (dropOnCards: card-tied, they sit
// 8 s and fade; nothing is dropped while a scroll or a dialog is on). In
// snow or at night a short trail (snow dust, golden sparkles); at night and
// in fog a glow round the rider. o: look (LOOKS.of(ctx)), dir (1 left to
// right), gifts (painted sprites; none: nothing falls), sprite (default
// sleighArt(o).sleigh), name ("sleigh"), ms, glow (false: none), and the
// art options of sleighArt. → true if it flew the whole way.
function sleighPass(run, o = {}) {
  const look = o.look || {}, sp = o.sprite || sleighArt(o).sleigh, gifts = (o.gifts || []).filter(Boolean);
  return flyby(run, {
    sprite: sp, name: o.name || "sleigh", dir: o.dir || 1, frames: 2, frameMs: 300, ms: o.ms,
    glow: look.glow && o.glow !== false ? { size: 84, x: 18 } : null,
    trail: look.trail ? { colour: look.acc === "snow" ? "#ffffff" : "#ffe6a0" } : null,
    drop: gifts.length ? { sprites: gifts, name: o.dropName || "gift" } : null,
  });
}
// The sleigh far away and small, climbing off (the day after): a slow
// flyby high under the strip, a trail of sparkles at night. o: dir (random),
// sprite (default sleighArt(o).far), name ("sleigh-far"), and the art
// options. → true if it flew the whole way.
function sleighAway(run, ctx, o = {}) {
  const sp = o.sprite || sleighArt(o).far, d = o.dir || (Math.random() < 0.5 ? 1 : -1);
  return flyby(run, {
    sprite: sp, name: o.name || "sleigh-far", dir: d, ms: o.ms || 9000, frames: 2, frameMs: 420,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 11 - 5 * t }),
    trail: ctx && ctx.phase === "night" ? { colour: "#ffe6a0", rear: 3 } : null,
  });
}


// ---- the bringer's walk
// The stops of a window (per stops.id): [{ el (the card), frac (along its
// top), frame (st.from waiting, st.from + 1 filled), decor (a decoration of
// the show's it stands at, if any) }]. With the show's picture (stops.sprite)
// one decoration draws them; without one nothing of the family's is drawn
// (the show draws what is there, or nobody needs to see it) and the record
// is plain data. → the decoration or the record (dead: no owner).
function sleighStopsOf(run, st) {
  const key = `sfStops:${st.id || "bringer-stops"}`, from = st.from || 0, have = run[key];
  if (have && !have.dead) {
    if (have.data.from !== from) { have.data.from = from; sleighRedraw(have); }
    return have;
  }
  const sp = st.sprite;
  if (!sp) return (run[key] = { id: st.id || "bringer-stops", plain: true, dead: false, boxes: new Map(), data: { spots: [], from } });
  return (run[key] = run.decorate({
    id: st.id || "bringer-stops", keep: st.keep, zone: "top", h: sp.h, inset: 6, sink: st.sink != null ? st.sink : 2,
    data: { spots: [], from },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      box.el.innerHTML = box.data.spots.filter((s) => s.el === box.card.el).map((s) => {
        const left = Math.round(Math.max(0, Math.min(box.w - sp.w, sleighStopX(s, box.card) - box.x - sp.w / 2)));
        return frameHtml(sp, s.frame, left, box.h - sp.h, { foot: true, attrs: `data-stop="${s.frame > box.data.from ? "filled" : "waiting"}" data-frame="${s.frame}"` });
      }).join("");
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
const sleighRedraw = (d) => { if (!d.plain) DECOR.redraw(d); };
// Where a stop stands on its card c (viewport px, c as measured now): the
// middle of the show's decoration it was put at (its box on c), else frac
// along the card.
function sleighStopX(spot, c) {
  const dd = spot.decor, box = dd && !dd.dead && dd.boxes && dd.boxes.get(c.el);
  return box ? box.x + box.w / 2 : c.left + spot.frac * c.width;
}
// Pure: up to n new stops on the legs of this route (one per card, on the
// walked part of the leg, clear of the leg's ends) and the stops already
// there on its cards that wait (in frame from, 0); no new one on a card in
// avoid (card elements: where the show has something of its own).
// → [{ leg (index), x, spot }] in walking order.
function sleighStopsOn(d, legs, n, w, from = 0, avoid = []) {
  const out = [];
  legs.forEach((g, i) => {
    const span = Math.abs(g.x1 - g.x0), c = g.c, have = d.data.spots.find((s) => s.el === c.el);
    if (have) {
      const x = sleighStopX(have, c);
      if (have.frame === from && sleighAhead(g, x, w)) out.push({ leg: i, x, spot: have });
      return;
    }
    if (out.filter((s) => s.fresh).length >= n || span < w + 40 || avoid.includes(c.el)) return;
    const x = g.x0 + (g.x1 - g.x0) * (0.55 + 0.1 * (i % 2));
    out.push({ leg: i, x, spot: { el: c.el, frac: Math.max(0.05, Math.min(0.95, (x - c.left) / c.width)), frame: from }, fresh: true });
  });
  return out;
}
// A stop at x is on the walked part of leg g, clear of where a bringer w px
// wide lands on it.
const sleighAhead = (g, x, w) => (x - g.x0) * (g.x1 - g.x0) > 0 && Math.abs(x - g.x0) > w / 2 + 10 && Math.abs(x - g.x0) < Math.abs(g.x1 - g.x0);
// Pure: the core's route (cards, o.pad, o.side), made so that the stops
// waiting (in frame o.from) are on it: it starts on a card that has one, a
// leg on such a card is stretched to walk past it, and of a few routes the
// one that passes the most is kept. o: from, pad, side, w (the bringer's
// width), vw, vh, rnd. → legs, or null without two cards.
function sleighLegs(cards, spots, o = {}) {
  const side = o.side || 1, vw = o.vw || innerWidth, vh = o.vh || innerHeight, rnd = o.rnd || Math.random, w = o.w || 0;
  const waiting = spots.filter((s) => s.frame === (o.from || 0)), at = new Set(waiting.map((s) => s.el));
  if (!waiting.length) return route(cards, o.pad || 26, vw, vh, side, rnd);
  let best = null, most = -1;
  for (let k = 0; k < 6 && most < waiting.length; k++) {
    const legs = route(cards, o.pad || 26, vw, vh, side, rnd, (c) => at.has(c.el));
    if (!legs) return null;
    let n = 0;
    legs.forEach((g, i) => {
      const s = waiting.find((x) => x.el === g.c.el);
      if (s && sleighReach(g, sleighStopX(s, g.c), w, o.pad || 26, i === 0)) n++;
    });
    if (n > most) { most = n; best = legs; }
  }
  return best;
}
// Stretch leg g (in place) so that it walks past the stop at x: the first
// leg may start anywhere on its card (the bringer drops in there), a later
// one only walks on further. → true if the stop is on the walked part now.
function sleighReach(g, x, w, pad, first) {
  if (sleighAhead(g, x, w)) return true;
  const c = g.c, lo = c.l + pad, hi = c.r - pad, clamp = (v) => Math.max(lo, Math.min(hi, v));
  const d0 = Math.sign(g.x1 - g.x0);
  for (const d of first ? [d0 || 1, -(d0 || 1)] : [d0]) {
    if (!d) continue;
    const x0 = first ? clamp(x - d * (w / 2 + 30)) : g.x0, past = x + d * (w / 2 + (first ? 40 : 14));
    const keep = !first && d === d0 ? g.x1 : past, t = { c, x0, x1: clamp(d > 0 ? Math.max(past, keep) : Math.min(past, keep)), y: g.y };
    if (sleighAhead(t, x, w)) { Object.assign(g, t); return true; }
  }
  return false;
}
// The show's stops put up without a walk (made once per window and
// stops.id; the same stops a later bringerPass with that stops.id walks
// to): every stop already there shows frame o.frame (stops.from, 0); the
// show places its own with o.at ([{ el, frac } (a card and where along it,
// 0.5), or { decor } (one of the show's decorations: the stop stands at its
// middle, on its card, wherever it is drawn)]); and new ones go on up to o.n
// cards (2, or 0 when o.at is given) a bringer of o.h px (required for new
// ones: the tallest bringer that will walk to them; stops.sprite.h) can
// walk on, top rows first, none in stops.avoid. A change of frames on view
// comes with a soft dip of the stops, not a pop. → the decoration (or the
// record, without stops.sprite), or null without an owner.
function bringerStops(run, st, o = {}) {
  const d = sleighStopsOf(run, st);
  if (!d || d.dead) return null;
  const frame = o.frame != null ? o.frame : st.from || 0, spots = d.data.spots, was = spots.map((s) => [s, s.frame]);
  const put = (el, frac, decor) => {
    const s = spots.find((x) => x.el === el);
    if (s) Object.assign(s, { frac, decor });
    else spots.push({ el, frac, decor, frame });
  };
  for (const a of o.at || []) {
    const dd = a.decor && !a.decor.dead ? a.decor : null, box = dd && firstBox(dd);
    if (box) put(box.card.el, (box.x + box.w / 2 - box.card.left) / box.card.width, dd);
    else if (dd && dd.data && dd.data.el) put(dd.data.el, 0.5, dd);
    else if (a.el) put(a.el, a.frac != null ? a.frac : 0.5, null);
  }
  const n = o.n != null ? o.n : o.at ? 0 : 2;
  if (n > 0) {
    const sp = st.sprite, h = o.h || (sp ? sp.h : 0), avoid = st.avoid || [];
    const cards = byTop(DECOR.forPass(run.owner), (c) => c.room >= h && c.width >= (sp ? sp.w : 0) + 40 && !avoid.includes(c.el));
    for (const c of cards.filter((k) => !spots.some((s) => s.el === k.el)).slice(0, n)) put(c.el, 0.4 + 0.2 * (spots.length % 2), null);
  }
  for (const s of spots) s.frame = frame;
  sleighRedraw(d);
  if (was.some(([s, f]) => s.frame !== f) && d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.2, offset: 0 }], { duration: 300, easing: "ease-out" });
  return d;
}
// A gift-bringer (the show's sprite) walks the card tops on the core's
// route, made to pass the stops that wait for it, stopping at each and
// filling it (shoes, stockings, a hand-over), then jumps off; a scroll,
// resize or dialog hops it out. Without two usable cards it strolls along
// the bottom of the screen. o: sprite, name ("bringer"), look (LOOKS.of(ctx):
// a hurry in storms, a slip on ice when frames.slip is given), side (1:
// enters from the left), speed (62 px/s), cycle (480 ms), frames ({ walk: 4
// (frames 0–3), jump: 4, stand, give, slip }: give is held at a stop, a frame
// or a list stepped every 420 ms), dress(el) (default LOOKS.dress with
// o.wear), stops ({ sprite (the show's picture: frame from waiting, from + 1
// filled; none: nothing of the family's is drawn, the stops are only where
// it stops), from (0: the frame its stops wait in, so that one decoration
// can be filled twice, by two walkers), avoid (card elements that get no
// new stop), n (new stops a pass: 2 with a picture, 0 without one, see
// sleighFresh), id, keep, ms (held at each, 1400), indoor (the stops are
// at things indoors: the walker steps in there, LOOKS.inside) };
// none: it only walks), onStop(spot, a, C) (awaited at each stop once it is
// filled: the show's own beat, with the bringer a and the cast C (C.actor
// for a figure of its own that the halt hops out too, C.walk, C.hold,
// C.wait); return false when halted, which ends the walk), pickUp (false:
// gifts a flyby dropped on the cards (run.gifts) that lie on a leg it walks
// are picked up as it reaches them, as cardPass's pickUp does).
// → { dir (the direction it left in), done (false: a scroll, resize or
// dialog hopped it out, or the window ended), filled (the stops it filled) }.
async function bringerPass(run, o) {
  const sp = o.sprite, look = o.look || {}, k = look.hurry ? LOOKS.HURRY : 1, side = o.side || 1;
  const F = { walk: 4, jump: 4, stand: null, give: null, slip: null, ...o.frames };
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= sp.h), pad = Math.ceil(sp.w / 2) + 6;
  const st = o.stops || null, d0 = st ? sleighStopsOf(run, st) : null, d = d0 && !d0.dead ? d0 : null;
  const out = { dir: side, done: false, filled: [] };
  const legsOn = (cs) => sleighLegs(cs, d ? d.data.spots : [], { from: (st && st.from) || 0, pad, side, w: sp.w });
  out.done = await castPass(run, { cards, legs: legsOn(cards), pad, side, speed: (o.speed || 62) * k, cycle: (o.cycle || 480) / k, jump: F.jump, stand: F.stand != null ? F.stand : undefined },
    async (C, legs) => {
      const a = C.actor(sp, o.name || "bringer", { n: F.walk, dress: (el) => (o.dress ? o.dress(el) : LOOKS.dress(run, el, look, o.wear || {})) });
      // Dressed, it reaches higher than its sprite (a glow, an umbrella, a
      // prop): it walks only cards with room for all of it under the line,
      // as cardPass does; on a card with less, the safety net (run.clear)
      // would hold it down and sink its feet into the card's top.
      const need = a.h - 2 + headroom(a.el);
      if (legs && legs.some((g) => g.c.room < need)) {
        legs = legsOn(cards.filter((c) => c.room >= need));
        if (!legs) { delete a.el.dataset.sfTied; a.el.dataset.sfFixed = ""; run.tied = false; } // the stroll below: fixed to the screen
      }
      if (!legs) {
        await C.stroll(a, side, Math.min(16000, ((C.vw + 2 * a.w) / a.speed) * 1000));
        return;
      }
      const stops = d ? sleighStopsOn(d, legs, sleighFresh(st), a.w, st.from || 0, st.avoid || []) : [];
      if (stops.some((s) => s.fresh)) { d.data.spots.push(...stops.filter((s) => s.fresh).map((s) => s.spot)); sleighRedraw(d); }
      const long = legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 && !stops.some((s) => s.leg === i) ? i : -1)).filter((i) => i >= 0);
      const slipLeg = look.slip && F.slip != null && long.length ? long[Math.floor(Math.random() * long.length)] : -1;
      const walk = (a, g, x1) => { if (o.pickUp) sleighPickUp(run, C, g, a.x, x1, a.speed); return C.walk(a, g, x1); };
      if (!(await C.drop(a, legs[0], legs[0].x0, side))) return;
      for (let i = 0; i < legs.length; i++) {
        const g = legs[i];
        out.dir = Math.sign(g.x1 - g.x0) || out.dir;
        if (i && !((await C.jump(a, g.x0, g.y, 30 + Math.abs(g.x0 - a.x) * 0.15)) && (C.land(a, g), true))) return;
        for (const s of stops.filter((x) => x.leg === i)) {
          if (!(await walk(a, g, s.x - out.dir * (a.w / 2 + 2)))) return;
          const ok = await sleighFill(run, C, a, d, s, F, st, o);
          if (s.spot.frame > (st.from || 0)) out.filled.push(s.spot);
          if (!ok) return;
        }
        if (i === slipLeg) {
          if (!(await walk(a, g, a.x + (g.x1 - a.x) * 0.35)) || !(await sleighSlip(run, C, a, F.slip, out.dir, g, o.pickUp))) return;
        }
        if (!(await walk(a, g, g.x1))) return;
      }
      await C.exit(a, out.dir);
    });
  return out;
}
// The gifts a flyby dropped (run.gifts) lying on leg g between x0 and x1 are
// picked up as the walker (speed px/s) reaches each: a little lift and they
// vanish. As cardPass's pickUp; nothing once the pass is halted.
function sleighPickUp(run, C, g, x0, x1, speed) {
  const d = Math.sign(x1 - x0);
  if (!d || !run.gifts) return;
  for (const gf of run.gifts) {
    if (gf.card !== g.c.el || Math.abs(gf.top - g.c.top) > 2 || (gf.x - x0) * d < 0 || (x1 - gf.x) * d < 0) continue;
    run.later((Math.abs(gf.x - x0) / speed) * 1000, () => {
      if (C.halted || run.halted || run.dead || !run.gifts.has(gf)) return;
      run.fx(gf.el.sq, [{ transform: "scale(1)" }, { transform: "translateY(-10px) scale(1.4)" }], { duration: 200, fill: "forwards" });
      run.vanish(gf, 200);
    });
  }
}
// Pure: how many new stops a pass of these stops puts up on its own: st.n,
// else 2 when the family draws them (st.sprite), else 0 (stops without a
// picture are the show's places: a beat played elsewhere would be far from
// its thing).
const sleighFresh = (st) => (st.n != null ? st.n : st.sprite ? 2 : 0);
// At a stop: the give pose held, then the thing is filled (frame from + 1;
// with the show's picture a little hop and a sparkle), then the show's own
// beat (o.onStop, awaited); with st.indoor the walker steps in for all of it
// (LOOKS.inside; out again after, unless halted). → false once halted.
async function sleighFill(run, C, a, d, s, F, st, o) {
  if (!st.indoor) return sleighBeat(run, C, a, d, s, F, st, o);
  LOOKS.inside(a.el);
  const r = await sleighBeat(run, C, a, d, s, F, st, o);
  if (r !== false) LOOKS.inside(a.el, false);
  return r;
}
async function sleighBeat(run, C, a, d, s, F, st, o) {
  const give = F.give != null ? F.give : F.stand != null ? F.stand : 0;
  if (!(await C.hold([[a, give, a.d]], st.ms != null ? st.ms : 1400))) return false;
  s.spot.frame = (st.from || 0) + 1;
  if (st.sprite) {
    DECOR.redraw(d);
    const box = d.boxes.get(s.spot.el), el = box && box.el.querySelector('[data-stop="filled"]');
    if (el) {
      run.fx(el, [{ transform: "translateY(0) scale(1)" }, { transform: "translateY(-6px) scale(1.1,.9)", offset: 0.4 }, { transform: "translateY(0) scale(1)" }], { duration: 420, easing: "ease-out" });
      puff(run, box.x + parseFloat(el.style.left) + st.sprite.w / 2, box.y + 4, { parent: d.g, n: 5, spread: 18, colour: "#fff3b0" });
    }
  }
  if (o.onStop) {
    let r;
    try { r = await o.onStop(s.spot, a, C); } catch (e) { r = undefined; }
    if (r === false || C.halted || run.dead) return false;
  }
  return C.wait(250);
}
// A slip on ice: arms out, a slide with a wobble, back on its feet (g, pick:
// the gifts on the slide are picked up too).
async function sleighSlip(run, C, a, frame, d, g, pick) {
  C.pose(a, frame, d);
  if (pick) sleighPickUp(run, C, g, a.x, a.x + d * 38, (38 / 650) * 1000);
  run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
  const x0 = a.x;
  a.x += d * 38;
  return (await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)")) && C.wait(200);
}
return { SLEIGH_BODY, SLEIGH_CACHE_MAX, SLEIGH_DEER_LEGS, SLEIGH_PAINTED, SLEIGH_PAL, SLEIGH_SACK, bringerPass, bringerStops, sleighAhead, sleighArt, sleighAway, sleighBeat, sleighDeer, sleighFill, sleighFrames, sleighFresh, sleighLegs, sleighPass, sleighPickUp, sleighReach, sleighRedraw, sleighSlip, sleighStopX, sleighStopsOf, sleighStopsOn };
} // end of the helpers' own code
}
