// ---------------------------------------------------------------- decorations on cards
// DECOR: what sits ON the cards and stays put (one fixed overlay), the card
// measurement shared with the shows, and the scrolling rule: fade out on the
// first scroll (150 ms, no layout reads), re-measure and redraw 280 ms after
// the last; same on resize, ResizeObserver, a 4 s move check, tab return and
// dialog close (dev/DEVELOPER.md, "The scrolling rule"). Listeners exist only
// while a decoration does. DECOR.add(spec) / run.decorate(spec); the spec's
// fields: dev/SEASONS.md, "Decorations on the cards". A season's box above
// the keep-clear zone is not drawn; spec.all (snow caps): every card, no line.
// The weather's two clients, no show needed: snow caps (below) and puddles
// (core/55-puddles.js; spec.under: the lowest group, drawn last, leaving out
// spots other boxes cover). spec.weather: data-sf-weather, the weather's.
const DECOR_ID = NAMES.decor;
const DECOR_CSS = `#${DECOR_ID}{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:hidden;contain:strict}
#${DECOR_ID} .dg,#${DECOR_ID} .db{position:absolute}
#${DECOR_ID} .dg{inset:0}
#${DECOR_ID} svg{position:absolute;overflow:visible;transform-origin:50% 100%;filter:drop-shadow(0 1px 1px rgba(90,110,140,.35))}
#${DECOR_ID} .db>img{position:absolute;left:0;top:0;display:block;transform-origin:50% 100%}
#${DECOR_ID} img{max-width:none;image-rendering:crisp-edges;image-rendering:pixelated}
#${DECOR_ID} .pt{position:absolute;left:0;top:0;width:3px;height:3px;background:#fff}
#${DECOR_ID} .glow{position:absolute;border-radius:50%;animation:${NAMES.glow} 2.6s ease-in-out infinite;
  background:radial-gradient(circle,rgba(255,210,130,.55) 0%,rgba(255,185,95,.22) 40%,rgba(255,170,80,0) 70%)}
@keyframes ${NAMES.glow}{0%,100%{opacity:.75;transform:scale(.92)}50%{opacity:1;transform:scale(1.06)}}`;

// A decoration's box on a card → { x, y, w, h }, or null (no room, above
// the line y, or reaching under the edge `under` by more than KEEP_GAP when
// the shows play above a lower strip). lower: a box reaching above the
// line is lowered to it (into the card) instead (stand-ins, platforms()).
// What turns past the box (spec.reach, decorReach) counts for the line.
// o: held, lead (zoneBox0).
function zoneBox(spec, c, y, under, lower = false, o = {}) {
  let z = zoneBox0(spec, c, o);
  const up = decorReach(spec).t;
  if (z && lower && y != null && z.y - up < y) z = Object.defineProperties({ ...z, y: y + up }, { slid: { value: z.slid }, held: { value: z.held } });
  return z && ((y != null && z.y - up < y) || (under != null && z.y + z.h > under + KEEP_GAP)) ? null : z;
}
// The place a show asks for (zone, at) is a wish: a decoration with a width
// slides along the card's top edge from there to the nearest place that
// covers least of what is drawn above the card, text, icons and controls
// most, pictures and graphs less, and of what the decorations drawn before
// it hold on the card (o.held, DECOR.held), more than anything (quietX);
// covering nothing, it stays; with no blank spot it takes the least bad
// place, and it is always drawn (#81). spec.slide false keeps it where it
// was asked for. A follower (spec.follow: the decoration it belongs to,
// whose box on this card is o.lead) does not slide on its own: it keeps the
// place the two asked for to each other beside its leader's box, or takes
// the leader's other side if that fits better (or only that fits). The
// leader slides for both (o.followers: its followers on this card), so the
// group stands where the card above is empty when such a place exists;
// without one, the leader slides alone, as if it had none.
// The box notes how it was placed (z.slid: { x, w, up, lo, hi, cost }, for
// DECOR.check) and what it holds on its card (z.held).
function zoneBox0(spec, c, o = {}) {
  const inset = spec.inset != null ? spec.inset : 3, sink = spec.sink != null ? spec.sink : 3, h = spec.h;
  const top = Math.round(c.top) + sink - h;
  switch (spec.zone || "top") {
    case "top": return { x: Math.round(c.left + inset), y: top, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
    case "bottom": return { x: Math.round(c.left + inset), y: Math.round(c.top + (c.height || 0)) - sink, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
  }
  const w = spec.w;
  if (c.width < w + 2 * inset) return null;
  const lo = c.left + inset, hi = c.left + c.width - inset - w;
  let x = spec.zone === "top-left" ? lo : spec.zone === "top-right" ? hi
    : Math.min(hi, Math.max(lo, c.left + c.width * (spec.at != null ? spec.at : 0.5) - w / 2));
  const R = decorReach(spec), up = h - sink + R.t, held = o.held || [];
  const cost = (v) => inkCost(c, v - R.l, w + R.l + R.r, up, held);
  let slid = null;
  const L = o.lead, L0 = L && spec.follow ? zoneBox0(spec.follow, c, { asked: true }) : null;
  if (L && L0) {
    // beside the leader as asked, else on its other side
    const gap = x < L0.x ? L0.x - (x + w) : x - (L0.x + L0.w);
    const near = x < L0.x ? L.x - gap - w : L.x + L.w + gap, far = x < L0.x ? L.x + L.w + gap : L.x - gap - w;
    const fits = (v) => v >= lo - 0.5 && v <= hi + 0.5;
    x = fits(near) && (!fits(far) || cost(near) <= cost(far) + 0.5) ? near : fits(far) ? far : Math.min(hi, Math.max(lo, near));
  } else if (o.stay != null && o.stay >= lo - 0.5 && o.stay <= hi + 0.5) {
    // a leader redrawn in place (DECOR.redraw): it stays where it stood
    x = o.stay;
    slid = { x: x - R.l, w: w + R.l + R.r, up, lo: lo - R.l, hi: hi - R.l, cost: inkCost(c, x - R.l, w + R.l + R.r, up), held };
  } else if (spec.slide !== false && !o.asked) {
    // its followers on this card (o.followers) slide with it, beside it as
    // asked, so the group looks for a blank spot together; one that would
    // leave the card that way is left out (it takes the leader's other side).
    let a = lo, b = hi;
    const parts = [{ dx: 0, w: w + R.l + R.r, up }];
    for (const f of o.followers || []) {
      const F = zoneBox0(f, c, { asked: true }), Rf = decorReach(f), fi = f.inset != null ? f.inset : 3, fw = f.w;
      if (!F) continue;
      const off = F.x - x, fa = Math.max(a, c.left + fi - off), fb = Math.min(b, c.left + c.width - fi - fw - off);
      if (fb < fa) continue;
      a = fa; b = fb;
      parts.push({ dx: off - Rf.l + R.l, w: fw + Rf.l + Rf.r, up: f.h - (f.sink != null ? f.sink : 3) + Rf.t });
    }
    // with no blank place for them all, the leader slides alone (its own
    // place is never made worse for a follower's)
    const g = parts.length > 1 ? quietGroup(c, Math.min(b, Math.max(a, x)) - R.l, parts, a - R.l, b - R.l, held) : null;
    const q = g && g.cost <= 0.5 ? g : quietX(c, x - R.l, w + R.l + R.r, up, lo - R.l, hi - R.l, held);
    x = q.x + R.l;
    slid = { x: q.x, w: w + R.l + R.r, up, lo: lo - R.l, hi: hi - R.l, cost: inkCost(c, q.x, w + R.l + R.r, up), held };
  }
  // to whole px: a slid box takes the side that covers less (#114: slid
  // flush against text, rounding toward it covered its edge)
  const xl = Math.floor(x), xr = Math.ceil(x), kl = slid && xl !== xr ? cost(xl) : 0, kr = slid && xl !== xr ? cost(xr) : 0;
  x = kl !== kr ? (kl < kr ? xl : xr) : Math.round(x);
  const z = { x, y: top, w, h };
  if (o.asked) return z;
  return Object.defineProperties(z, { // not enumerable: the box is { x, y, w, h }
    slid: { value: slid },
    held: { value: up > 0 ? [{ l: x - R.l, r: x + w + R.r, t: c.top - up, b: c.top, k: HELD_K }] : [] },
  });
}
// What a decoration's box holds on its card weighs, against what is drawn
// (INK_HEAVY): more than anything, so decorations keep off each other.
const HELD_K = 8;
// Where el's own top (its inline top 0) is on the screen, px, for an
// element in a decoration's group: the group (at the overlay's origin), a
// box in it (at its card, by its inline top) or anything nested in a box
// (by theirs): the inline tops from el up to the group, summed. null for
// an element outside the decorations, or in the weather's (caps, puddles).
// rise() and run.clear() hold what moves in a decoration under the
// keep-clear line from it (#123).
function decorTop(el) {
  let y = 0;
  for (let e = el; e && e.dataset; e = e.parentNode) {
    if ("sfDecor" in e.dataset) return "sfWeather" in e.dataset ? null : y;
    y += parseFloat(e.style && e.style.top) || 0;
  }
  return null;
}
// How far what turns in a decoration reaches past its box, px: spec.reach,
// a number (above it) or { t, l, r } (above, left, right; turnReach() works
// it out from the angles). Turning rigs declare their reach; so do turning
// decorations (#81: Armindeni's pole lying and swaying).
function decorReach(spec) {
  const r = spec && spec.reach;
  if (!r) return { t: 0, l: 0, r: 0 };
  if (typeof r === "number") return { t: Math.max(0, r), l: 0, r: 0 };
  return { t: Math.max(0, r.t || 0), l: Math.max(0, r.l || 0), r: Math.max(0, r.r || 0) };
}
// The blank spot a decoration (or { w, up }) needs above its card for the
// card choice (pickCard, keepChoice: cards with one come first): its width,
// how far it reaches above the card's top, and how far what turns in it
// reaches past its sides (l, r: the slide lets that overhang the card, so
// the choice does too); null for strips along a whole edge (zone top or
// bottom) and for things that do not reach above the card.
function spotNeed(s) {
  if (!s) return null;
  if (s.up != null) return s.up > 0 && s.w > 0 ? { w: s.w, up: s.up, l: 0, r: 0 } : null;
  const z = s.zone || "top";
  if (z === "top" || z === "bottom" || !(s.w > 0)) return null;
  const R = decorReach(s), up = s.h - (s.sink != null ? s.sink : 3) + R.t;
  return up > 0 ? { w: s.w, up, l: R.l, r: R.r, inset: s.inset != null ? s.inset : 3 } : null;
}
// Is there a blank spot for need on card c (spotNeed's), and how bad is the least bad one: 0 = blank.
const blankCost = (c, need) => (need ? spotCost(c, need.w, need.up, need.inset != null ? need.inset : 4, need.l || 0, need.r || 0) : 0);

const DECOR = {
  on: false,
  owner: null,
  el: null,
  cards: [], // platforms() (or their stand-ins: .standIn)
  all: [], // every card (at least two, else none)
  clear: null,
  key: "",
  state: "off", // shown | faded (scrolling, a dialog, re-measuring)
  dialog: false,
  list: [], // registered decorations, drawing order
  picking: null, // the decoration whose pick() runs now
  _off: [],
  // The card instance decorations belong to now, or null.
  wantedOwner() {
    const o = SHOW.owner();
    return !o || !o._sc || document.hidden || SHOW.reduced() ? null : o;
  },
  // Called on every state update and every 4 s; cheap unless something
  // changes (run.due() asks the calendar once per new date).
  sync(grow = true) {
    const o = this.wantedOwner();
    if (this.on && o !== this.owner) this.stop(!o);
    if (!o) return;
    for (const d of this.list.slice()) if (d.run && (d.run.dead || d.run.owner !== o)) this.remove(d, false);
    else if (!d.leaving && ((d.run && !d.run.due()) || (d.keep && !safely(d.keep)))) this.retire(d);
    // The weather's own decorations follow the device's reduced motion,
    // not the editor preview's force (that is for the preview's show alone).
    const still = SHOW.deviceReduced(), caps = !still && CAPS.wanted(o);
    if (caps && !CAPS.deco) CAPS.deco = this.add(CAPS.spec(), grow, o);
    else if (!caps && CAPS.deco) this.remove(CAPS.deco, true);
    PUDDLES.ask(o);
    const st = PUDDLES.state(o), pud = !still && PUDDLES.wanted(o, st), P = PUDDLES.deco;
    if (pud && !P) PUDDLES.deco = this.add(PUDDLES.spec(), grow, o);
    else if (!pud && P) this.remove(P, true);
    else if (pud && P.key !== st.key && this.on && this.state === "shown") {
      this.redraw(P); // a step down, ice, another palette, rain starting or stopping: a soft dip
      P.g.animate([{ opacity: 0.4, offset: 0 }], { duration: 600, easing: "ease-out" });
    }
  },
  // Register (and draw if shown) → spec + { boxes: Map(card el → box), dead }.
  add(spec, grow = true, owner = this.wantedOwner()) {
    const d = Object.assign(spec, { boxes: new Map(), drawn: false, dead: false, data: spec.data || {} });
    if (!owner || (this.on && owner !== this.owner)) { d.dead = true; return d; }
    d.g = document.createElement("div");
    d.g.className = "dg";
    d.g.dataset.sfDecor = spec.id || "";
    if (spec.weather) d.g.dataset.sfWeather = "";
    if (spec.under) this.list.unshift(d);
    else this.list.push(d);
    if (!this.on) this.start(owner, grow);
    else {
      this.el.insertBefore(d.g, spec.under ? this.el.querySelector(".dg") : null);
      // a follower of a decoration drawn in this same step: the leader slides
      // again for both before either is seen (it stays where it is once seen)
      const lead = spec.follow && !spec.follow.dead && spec.follow.unpainted ? spec.follow : null;
      if (lead && this.state === "shown") {
        const at = () => [...lead.boxes.values()].map((b) => b.x).join(";"), was = at();
        this.draw(lead, grow);
        // it moved: the ones drawn after it in this step slide again off its new place
        if (at() !== was) for (const e of this.list.slice(this.list.indexOf(lead) + 1)) if (e !== d && e.unpainted && !e.under && !e.dead) this.draw(e, grow);
      }
      if (this.state === "shown") this.draw(d, grow);
      if (!spec.under) this.reflow(); // the spots under it are taken
    }
    return d;
  },
  // Take a decoration away now (fade: a 400 ms fade of its group).
  remove(d, fade) {
    const i = this.list.indexOf(d);
    if (i < 0) return;
    this.list.splice(i, 1);
    d.dead = true;
    if (CAPS.deco === d) CAPS.deco = null;
    if (PUDDLES.deco === d) PUDDLES.deco = null;
    if (d.gone) safely(() => d.gone(d));
    if (!this.list.length) return this.stop(fade);
    if (fade) d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => d.g.remove(), () => d.g.remove());
    else d.g.remove();
    this.reflow(); // the spots it covered are free
  },
  // Play its leave() (default: a fade), then remove it. Resolves when done;
  // a decoration already leaving: when that leave is done (d.leaving).
  retire(d) {
    if (d.leaving) return d.leaving;
    if (d.dead) return Promise.resolve();
    return (d.leaving = (async () => {
      try {
        const p = d.leave && this.state === "shown" ? d.leave(d.g) : d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished;
        await Promise.race([Promise.resolve(p).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
      } finally {
        this.remove(d, false);
      }
    })());
  },
  // Every decoration of a show run (run.kill: at once; run.finish: retire).
  ofRun(run) { return this.list.filter((d) => d.run === run); },
  start(o, grow) {
    this.on = true;
    this.owner = o;
    this.dialog = DIALOG.open;
    const el = (this.el = document.createElement("div"));
    el.id = DECOR_ID;
    el.innerHTML = `<style>${DECOR_CSS}</style>`;
    for (const d of this.list) el.appendChild(d.g);
    document.body.appendChild(el);
    const moved = () => this.moved();
    const add = (t, type) => {
      t.addEventListener(type, moved, { passive: true });
      this._off.push(() => t.removeEventListener(type, moved, { passive: true }));
    };
    ancestors(o).forEach((n) => add(n, "scroll"));
    add(window, "scroll");
    add(window, "resize");
    this._ro = new ResizeObserver(() => {
      if (this._roSkip) this._roSkip = false; // the first call just reports the observed sizes
      else { clearTimeout(this._c); this._c = setTimeout(() => this.check(true), 200); }
    });
    // cards that move without resizing (only weather decor: every 12 s, 32 s while it draws nothing); a date that changes
    let tick = 0;
    const iv = setInterval(() => {
      this.sync(false);
      const w = this.list.every((d) => d.weather);
      if (!w || ++tick % (this.list.some((d) => d.boxes.size) ? 3 : 8) === 0) this.check();
    }, 4000);
    this._off.push(() => { clearInterval(iv); this._ro.disconnect(); clearTimeout(this._q); clearTimeout(this._c); });
    if (this.dialog) { this.state = "faded"; el.style.opacity = "0"; }
    else this.build(grow);
  },
  stop(fade) {
    if (!this.on) return;
    this._off.forEach((f) => f());
    this._off = [];
    const el = this.el, list = this.list;
    Object.assign(this, { on: false, owner: null, el: null, cards: [], all: [], clear: null, key: "", state: "off", list: [], _out: null });
    CAPS.deco = null;
    PUDDLES.deco = null;
    for (const d of list) { d.dead = true; if (d.gone) safely(() => d.gone(d)); }
    if (fade) el.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    else el.remove();
  },
  fade(to, ms) {
    const a = this.el.animate([{ opacity: to }], { duration: ms, fill: "forwards" });
    if (!to) for (const i of this.el.querySelectorAll(".rp img")) i.getAnimations().forEach((a) => a.pause()); // the next build redraws them
    return a;
  },
  // Fade out (scroll, resize, a dialog), kept so settle() can wait for its end.
  fadeOut() {
    this._out = this.fade(0, 150);
    this._outAt = performance.now();
    this.state = "faded";
  },
  // Scroll or resize: fade out at once, re-measure when quiet. No layout reads here.
  moved() {
    if (this.state === "shown") this.fadeOut();
    clearTimeout(this._q);
    this._q = setTimeout(() => this.settle(), 280);
  },
  // Re-measure and fade back in, once the fade out has ended: drawing with
  // a GPU, a fade's start can wait on the compositor for 100 ms or more, and
  // fading back on the 280 ms clock alone would cut it short, the old boxes
  // still faintly there (#77). Waits at most 1 s past the fade's start.
  settle() {
    if (!this.on || this.dialog) return;
    const out = this._out;
    if (out && !["finished", "idle"].includes(out.playState) && performance.now() - this._outAt < 1000) {
      clearTimeout(this._q);
      this._q = setTimeout(() => this.settle(), 30);
      return;
    }
    this._out = null;
    this.build(false);
    this.fade(1, 200);
  },
  // Card geometry may have changed without a scroll: fade out/in if it did.
  // Or what is drawn on the cards did (content that renders after the first
  // draw): for INK_CHECKS checks after a draw, and on every resize of a card
  // (the ResizeObserver's check: ink true), what is drawn is measured again
  // in the same walk, and a decoration that slid to a blank place now covered,
  // with a better place along its card, redraws them all (once, faded). On
  // the timer and the observer that are already there: never on a scroll frame.
  check(ink = false) {
    if (!this.on || this.state !== "shown") return;
    const slid = [];
    for (const d of this.list) for (const b of d.boxes.values()) for (const s of b.slides || []) slid.push([b.card.el, s]);
    const look = slid.length > 0 && (ink || this._inkChecks > 0);
    if (look) this._inkChecks--;
    const cards = perches(this.owner, look);
    if (cardsKey(cards) !== this.key) return this.moved();
    if (!look) return;
    const by = new Map(cards.map((c) => [c.el, c]));
    if (slid.some(([el, s]) => coveredNow(by.get(el), s))) this.moved();
  },
  onDialog(open) {
    this.dialog = open;
    if (!this.on) return;
    clearTimeout(this._q);
    if (open) { if (this.state === "shown") this.fadeOut(); this.state = "faded"; }
    else this._q = setTimeout(() => this.settle(), 200);
  },
  // A show pass shares the measurement (rebuilt if something moved, so
  // decorations and routes agree) → the platforms, for characters: never
  // the stand-ins of one row right under the strip (none then).
  forPass(owner) {
    const p = this.forDecor(owner);
    return p.standIn ? Object.assign([], { clear: p.clear, root: p.root, standIn: false }) : p;
  },
  // The same for a show's decorations: the platforms, else their stand-ins
  // (.standIn; DECOR lowers a box onto the card where it would reach above
  // the line), as DECOR.cards and a decoration's pick have them.
  // What is drawn on the cards is measured (perches(owner, true)) only when
  // a decoration's slide or a card choice reads it (lazyInk), and only when
  // nothing scrolls: never while the decorations are faded out.
  forDecor(owner) {
    if (!this.on || owner !== this.owner) return platforms(lazyInk(perches(owner), owner));
    if (this.state !== "shown") return platforms(perches(owner));
    const cards = perches(owner);
    if (cardsKey(cards) !== this.key) {
      this.build(false);
      this.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: "forwards" });
    }
    return this.cards;
  },
  // Redraw all from a fresh measurement, what is drawn on the cards included
  // when a decoration needs it (lazyInk; grow: first-draw build-up).
  build(grow, cards = lazyInk(perches(this.owner), this.owner)) {
    this.key = cardsKey(cards);
    this._inkChecks = INK_CHECKS;
    this.all = cards.length >= 2 ? cards : [];
    this.cards = platforms(cards);
    this.clear = cards.clear || null;
    this.state = "shown";
    this._roSkip = true;
    this._ro.disconnect();
    if (cards.root) this._ro.observe(cards.root);
    cards.forEach((c) => this._ro.observe(c.el));
    // the lowest (spec.under) last: it needs the other boxes of this measurement
    for (const d of this.list) if (!d.under) this.draw(d, grow);
    for (const d of this.list) if (d.under) this.draw(d, grow);
  },
  // Draw one decoration on the current measurement (its old boxes go).
  // o.stay: Map card element → x, a leader's places to keep (redraw).
  draw(d, grow, o = {}) {
    d.g.replaceChildren();
    d.boxes = new Map();
    const first = !d.drawn || !!d.unpainted;
    d.drawn = true;
    // just drawn, in the step that is running (no await since): a follower
    // added in it may still move it, first build-up and all (add); a
    // microtask, not a timer: it ends with the step, before any paint
    if (first && !d.unpainted) { d.unpainted = true; queueMicrotask(() => { d.unpainted = false; }); }
    // A season's: the platforms, else their stand-ins (boxes lowered under
    // the line), else every card (only what fits in the room the zone leaves).
    const pool = d.all || !this.cards.length ? this.all : this.cards;
    this.picking = d; // keepChoice's spot (the cards with a blank spot for it first)
    const cards = d.pick ? safely(() => d.pick(pool, d)) || [] : pool;
    this.picking = null;
    const ctx = d.run && !d.run.dead ? d.run.ctx() : null, z0 = this.clear && !d.all ? this.clear : null;
    const y = z0 ? z0.y : null, under = z0 && z0.under < Infinity ? z0.under : null, lower = !d.all && !!this.cards.standIn;
    const lead = d.follow && !d.follow.dead ? d.follow : null, fol = this.list.filter((f) => f.follow === d && !f.dead);
    cards.forEach((c, i) => {
      const followers = fol.filter((f) => { this.picking = f; const on = (safely(() => (f.pick ? f.pick([c], f) : [c])) || []).includes(c); this.picking = null; return on; });
      const held = this.held(d, c), z = zoneBox(d, c, y, under, lower, { held, lead: lead && lead.boxes.get(c.el), followers, stay: o.stay && o.stay.get(c.el) });
      if (!z) return;
      const el = document.createElement("div");
      el.className = "db";
      el.style.cssText = `left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px`;
      d.g.appendChild(el);
      const { slid, held: own, ...at } = z;
      const box = { el, card: c, ...at, i, first, ctx, data: d.data, others: held, held: own || [], slides: slid ? [slid] : [] };
      d.draw(box);
      d.boxes.set(c.el, box);
      if (grow && first && d.grow) d.grow(box);
    });
  },
  // What the decorations drawn before d (in drawing order; not the weather's,
  // not the lowest) hold on card c: [{ l, t, r, b, k }] for the slide
  // (zoneBox0) and the props (cardSpots). A box's own (box.held) is its
  // sweep above the card; a strip along the edge holds what it draws there.
  held(d, c) {
    const out = [];
    for (const e of this.list) {
      if (e === d) break;
      if (e.under || e.all || e.weather || e.dead) continue;
      const b = e.boxes.get(c.el);
      if (b && b.held) out.push(...b.held);
    }
    return out;
  },
  // Redraw one decoration in place (e.g. after its data changed); the
  // decorations that follow it (spec.follow) come along.
  redraw(d) {
    if (d.dead || !this.on || this.state !== "shown") return;
    const at = (x) => [...x.boxes.values()].map((b) => [b.x, b.y, b.w, b.h]).join(";"), was = at(d);
    // a leader with followers keeps its places (a new dress for the tree
    // must not carry it off along the card); a build may move it, faded
    const leads = this.list.some((f) => f.follow === d && !f.dead);
    this.draw(d, false, leads ? { stay: new Map([...d.boxes].map(([el, b]) => [el, b.x])) } : {});
    const moved = was !== at(d);
    if (moved) for (const f of this.list) if (f.follow === d && !f.dead) this.draw(f, false);
    if (!d.under && moved) this.reflow(); // its boxes moved: the puddles under them too
  },
  // Redraw the puddles under a change of what covers them: out and back in softly, no pop.
  reflow() {
    const P = PUDDLES.deco;
    if (!P || P.dead || P.soft) return;
    P.soft = true;
    const done = () => {
      P.soft = false;
      if (P.dead) return;
      this.redraw(P);
      P.g.getAnimations().forEach((a) => a.cancel());
      P.g.animate([{ opacity: 0, offset: 0 }], { duration: 500, easing: "ease-out" });
    };
    P.g.animate([{ opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(done, done);
  },
};
// After a draw, how many of the timer's checks measure what is drawn again.
const INK_CHECKS = 4;
// Is a place a decoration slid to (zoneBox0's z.slid) covered now on card c,
// with a better place along the card? (DECOR.check; c gone: no.)
function coveredNow(c, s) {
  if (!c || !Array.isArray(c.ink)) return false;
  const now = inkCost(c, s.x, s.w, s.up);
  return now > s.cost + 0.5 && quietX(c, s.x, s.w, s.up, s.lo, s.hi, s.held).cost < inkCost(c, s.x, s.w, s.up, s.held) - 0.5;
}
function safely(fn) {
  try { return fn(); } catch (e) { return undefined; }
}

// ---------------------------------------------------------------- snow caps
// Snow on every card's top edge while it snows and the season wants it.
const CAP_H = 13;
let capSeq = 0;

// Deterministic snow outline for a cap of width W: thickness (px) at x.
function capShape(W, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const bumps = [];
  for (let x = rnd() * 16; x < W; x += 12 + rnd() * 22) bumps.push([x, 1 + rnd() * 3.6, 5 + rnd() * 9]);
  return (x) => {
    let t = 4.6;
    for (const [c, a, r] of bumps) {
      const q = Math.abs(x - c) / r;
      if (q < 1) t += (a * (1 + Math.cos(Math.PI * q))) / 2;
    }
    return Math.min(CAP_H - 1, t) * (0.3 + 0.7 * Math.min(1, Math.min(x, W - x) / 12));
  };
}

const CAPS = {
  deco: null,
  wanted(o) {
    const b = seasonFor(o);
    return !!(b && b.season.caps(seasonCtx(o)));
  },
  spec() {
    return {
      id: "snow-caps", zone: "top", inset: 3, sink: 3, h: CAP_H, all: true, weather: true,
      draw(box) {
        const c = box.card, W = box.w;
        const shape = capShape(W, Math.round(c.left) * 7919 + Math.round(c.width) * 104729);
        let d = `M0 ${CAP_H}`;
        for (let px = 0; px < W; px += 3) d += `L${px} ${(CAP_H - shape(px)).toFixed(1)}`;
        d += `L${W} ${(CAP_H - shape(W)).toFixed(1)}L${W} ${CAP_H}Z`;
        const id = `${NAMES.capMask}${++capSeq}`;
        box.el.innerHTML = `<svg width="${W}" height="${CAP_H}">`
          + `<mask id="${id}" maskUnits="userSpaceOnUse"><rect x="-2" y="-2" width="${W + 4}" height="${CAP_H + 4}" fill="#fff"/><g></g></mask>`
          + `<path d="${d}" fill="#fff" stroke="rgba(120,145,180,.7)" stroke-width=".9" mask="url(#${id})"/></svg>`;
        const svg = box.el.firstChild;
        c.cap = { svg, dents: svg.querySelector("g"), shape, x: box.x, W };
      },
      grow(box) {
        box.el.firstChild.animate([{ transform: "scaleY(0)", opacity: 0 }, { transform: "scaleY(1)", opacity: 1 }], { duration: 2600, delay: box.i * 90, easing: "ease-out", fill: "backwards" });
      },
      gone() { for (const c of DECOR.all) delete c.cap; },
    };
  },
  // A footprint seen from the side: a notch in the top of the snow at x (viewport px).
  dent(c, x) {
    const k = c.cap;
    if (!k || !k.svg.isConnected || DECOR.state !== "shown") return;
    const lx = x - k.x;
    if (lx < 3 || lx > k.W - 3) return;
    k.dents.insertAdjacentHTML("beforeend", `<ellipse cx="${lx.toFixed(1)}" cy="${(CAP_H - k.shape(lx)).toFixed(1)}" rx="2.8" ry="2.6" fill="#000"/>`);
  },
};

// HA dialogs, kept as a stack of the open ones' tags (`tags`, each once,
// the top last): show-dialog opens one (its dialogTag, "?" without one),
// hass-more-info with an entity opens the more-info dialog, without one it
// closes it. dialog-closed closes the dialog it names (detail.dialog, else
// the element that fired it); one that names none we know of closes the top
// one. popstate (HA closes its top dialog on Back; HA 2026.11 closes
// more-info through history.back()) closes every one but the card dialog.
// The card's own dialog (the "what's on today" card's explanation) counts
// too, while it is open (ownDialog): `ha` is Home Assistant's, `own` ours.
// `edit`: Home Assistant's card dialog (hui-dialog-edit-card) is open, from
// its show-dialog until its own dialog-closed: a dialog it opens on top,
// such as "unsaved changes", closing does not end it, and `open` stays true
// under it. After a popstate it is looked at once HA has handled the Back
// (EDIT_WAIT): disconnected or closed without its dialog-closed, it ends
// there (editDialogOpen). The editor's pick waits for it (DIALOG.open
// stays true under it).
const DIALOG = {
  open: false, ha: false, own: false, edit: false, tags: [], _wait: 0,
  EDIT_TAG: "hui-dialog-edit-card", MORE_TAG: "ha-more-info-dialog", EDIT_WAIT: 700, EVENT: `${NAMES.keyframes}dialog`,
};
const dialogSet = () => {
  DIALOG.ha = DIALOG.tags.length > 0;
  DIALOG.edit = DIALOG.tags.includes(DIALOG.EDIT_TAG);
  DIALOG.open = DIALOG.ha || DIALOG.own;
  DECOR.onDialog(DIALOG.open);
};
// Is Home Assistant's card dialog still open? Its element (in Home
// Assistant's shadow root, or in the page) disconnected, or saying it is
// closed (`_open` false): no. Not found where it is looked for (Home
// Assistant may place it elsewhere): taken as still open, so a Back that
// only dismissed a dialog on top never ends it; its own dialog-closed does.
function editDialogOpen() {
  const ha = document.querySelector("home-assistant"), T = DIALOG.EDIT_TAG;
  const el = (ha && ha.shadowRoot && ha.shadowRoot.querySelector(T)) || document.querySelector(T);
  if (!el) return true;
  return el.isConnected && el._open !== false;
}
// origin: the tag of the element that fired the event, if any.
function dialogEvent(type, detail, origin) {
  const d = detail || {}, T = DIALOG.tags, E = DIALOG.EDIT_TAG;
  const drop = (tag) => { const i = T.indexOf(tag); if (i >= 0) T.splice(i, 1); return i >= 0; };
  const open = (tag) => { drop(tag); T.push(tag); };
  const top = () => { for (let i = T.length - 1; i >= 0; i--) if (T[i] !== E) return T.splice(i, 1); };
  if (type === "show-dialog") open(d.dialogTag || "?");
  else if (type === "hass-more-info") { if (d.entityId) open(DIALOG.MORE_TAG); else if (!drop(DIALOG.MORE_TAG)) top(); }
  else if (type === "dialog-closed") { const tag = d.dialog || origin; if (!drop(tag) && tag !== E) top(); }
  else if (type === "popstate") {
    T.splice(0, T.length, ...T.filter((t) => t === E));
    clearTimeout(DIALOG._wait);
    if (T.length) DIALOG._wait = setTimeout(() => { if (DIALOG.edit && !editDialogOpen()) { drop(E); dialogSet(); } }, DIALOG.EDIT_WAIT);
  }
  dialogSet();
}
// Back to no dialog (the self-test and the tests).
function dialogReset() {
  clearTimeout(DIALOG._wait);
  DIALOG.tags.length = 0;
  dialogSet();
}
for (const type of ["hass-more-info", "show-dialog", "dialog-closed", "popstate"]) {
  window.addEventListener(type, (e) => {
    const from = type === "dialog-closed" && e.composedPath ? e.composedPath()[0] : null;
    dialogEvent(type, e.detail, from && from.localName ? from.localName : undefined);
  });
}
// The card's own dialog opened (true) or closed (false); a running show
// halts as for Home Assistant's (ShowRun listens for DIALOG.EVENT).
function ownDialog(open) {
  DIALOG.own = !!open;
  dialogSet();
  window.dispatchEvent(new Event(DIALOG.EVENT));
}
