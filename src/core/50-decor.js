// ---------------------------------------------------------------- decorations on cards
// DECOR owns everything that sits ON the cards and stays put: one fixed
// overlay (between the cards and the show), the card measurement shared with
// the shows, and the scrolling rule for card-tied things:
//   - the first scroll event of a card ancestor or the window fades the
//     overlay out (150 ms, no layout reads while scrolling); 280 ms after the
//     last one the cards are measured once and every decoration is redrawn at
//     the new positions, fading back in;
//   - the same on a resize, a card changing size (ResizeObserver), a card
//     moving without resizing (a 4 s check), the tab coming back and a dialog
//     closing; while an HA dialog is open the overlay stays hidden;
//   - all listeners exist only while some decoration does.
// Clients register decorations with DECOR.add(spec) (seasons do it through
// run.decorate(spec), which ties them to the show window). The snow caps
// (CAPS, below) are the first client. Several decorations can coexist; each
// draws into its own boxes, one box per card it wants.
//
// spec: {
//   id: "snow-caps",            // data-sf-decor on its group
//   zone: "top",                // top | bottom (strips along that edge), or a
//                               //   point on the top edge: top-left | centre-top | top-right
//   w, h,                       // box size in px (strips: h only; width = card width − 2 × inset)
//   inset: 3,                   // px in from the card's sides
//   sink: 3,                    // px the box's bottom sits below the edge (into the card)
//   at: 0.5,                    // centre-top only: where along the top (0 = left, 1 = right)
//   pick(cards, spec) → cards   // optional: which measured cards get a box (default all);
//                               //   called on every redraw, so keep it a choice by card.el
//   draw(box)                   // fill box.el; box = { el, card, x, y, w, h, i, first, ctx, data }
//   grow(box)                   // optional build-up animation, only on the first draw
//   leave(group) → Promise      // optional exit (melt…) before it is removed; default a fade
//   keep() → bool               // optional: removed (with leave) once this is false
//   gone()                      // optional: called once when it is removed
//   data: {}                    // free per-decoration state (e.g. build stage)
//   all: false                  // true: every measured card, no keep-clear line
//                               //   (weather decorations: the snow caps); default:
//                               //   the platforms, else (one row) every card
// }
// The keep-clear zone (core/40-cards.js): a season's box that would reach
// above its line is not drawn (zoneBox → null), and pick() is offered the
// platforms (cards with room under the strip), not the first row.
const DECOR_ID = NAMES.decor;
const DECOR_CSS = `#${DECOR_ID}{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:hidden;contain:strict}
#${DECOR_ID} .dg,#${DECOR_ID} .db{position:absolute}
#${DECOR_ID} .dg{inset:0}
#${DECOR_ID} svg{position:absolute;overflow:visible;transform-origin:50% 100%;filter:drop-shadow(0 1px 1px rgba(90,110,140,.35))}
#${DECOR_ID} .db>img{position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated;transform-origin:50% 100%}
#${DECOR_ID} .pt{position:absolute;left:0;top:0;width:3px;height:3px;background:#fff}
#${DECOR_ID} .glow{position:absolute;border-radius:50%;animation:${NAMES.glow} 2.6s ease-in-out infinite;
  background:radial-gradient(circle,rgba(255,210,130,.55) 0%,rgba(255,185,95,.22) 40%,rgba(255,170,80,0) 70%)}
@keyframes ${NAMES.glow}{0%,100%{opacity:.75;transform:scale(.92)}50%{opacity:1;transform:scale(1.06)}}`;

// Where a decoration's box goes on a card → { x, y, w, h } or null (no room;
// or its top would be above the keep-clear line y, when given).
function zoneBox(spec, c, y) {
  const z = zoneBox0(spec, c);
  return z && y != null && z.y < y ? null : z;
}
function zoneBox0(spec, c) {
  const inset = spec.inset != null ? spec.inset : 3, sink = spec.sink != null ? spec.sink : 3, h = spec.h;
  const top = Math.round(c.top) + sink - h;
  switch (spec.zone || "top") {
    case "top": return { x: Math.round(c.left + inset), y: top, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
    case "bottom": return { x: Math.round(c.left + inset), y: Math.round(c.top + (c.height || 0)) - sink, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
  }
  const w = spec.w;
  if (c.width < w + 2 * inset) return null;
  const x = spec.zone === "top-left" ? c.left + inset : spec.zone === "top-right" ? c.left + c.width - inset - w
    : Math.min(c.left + c.width - inset - w, Math.max(c.left + inset, c.left + c.width * (spec.at != null ? spec.at : 0.5) - w / 2));
  return { x: Math.round(x), y: top, w, h };
}

const DECOR = {
  on: false,
  owner: null,
  el: null,
  cards: [], // the platforms of the shared measurement (see platforms(); at least two, else none)
  all: [], // every card of the shared measurement (at least two, else none)
  clear: null, // the keep-clear zone measured with them
  key: "",
  state: "off", // shown | faded (scrolling, a dialog, re-measuring)
  dialog: false,
  list: [], // registered decorations, drawing order
  _off: [],
  // The card instance decorations belong to now, or null.
  wantedOwner() {
    const o = SHOW.owner();
    return !o || !o._sc || document.hidden || SHOW.reduced() ? null : o;
  },
  // Called on every state update; cheap unless something changes.
  sync(grow = true) {
    const o = this.wantedOwner();
    if (this.on && o !== this.owner) this.stop(!o);
    if (!o) return;
    for (const d of this.list.slice()) if (d.run && (d.run.dead || d.run.owner !== o)) this.remove(d, false);
    else if (d.keep && !d.leaving && !safely(d.keep)) this.retire(d);
    const caps = CAPS.wanted(o);
    if (caps && !CAPS.deco) CAPS.deco = this.add(CAPS.spec(), grow, o);
    else if (!caps && CAPS.deco) this.remove(CAPS.deco, true);
  },
  // Register a decoration; draws it at once if the cards are shown. Returns
  // the decoration (spec + { boxes: Map(card element → box), dead }).
  add(spec, grow = true, owner = this.wantedOwner()) {
    const d = Object.assign(spec, { boxes: new Map(), drawn: false, dead: false, data: spec.data || {} });
    if (!owner || (this.on && owner !== this.owner)) { d.dead = true; return d; }
    d.g = document.createElement("div");
    d.g.className = "dg";
    d.g.dataset.sfDecor = spec.id || "";
    this.list.push(d);
    if (!this.on) this.start(owner, grow);
    else { this.el.appendChild(d.g); if (this.state === "shown") this.draw(d, grow); }
    return d;
  },
  // Take a decoration away now (fade: a 400 ms fade of its group).
  remove(d, fade) {
    const i = this.list.indexOf(d);
    if (i < 0) return;
    this.list.splice(i, 1);
    d.dead = true;
    if (CAPS.deco === d) CAPS.deco = null;
    if (d.gone) safely(() => d.gone(d));
    if (!this.list.length) return this.stop(fade);
    if (fade) d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => d.g.remove(), () => d.g.remove());
    else d.g.remove();
  },
  // Play its leave() (default: a fade), then remove it. Resolves when done.
  async retire(d) {
    if (d.dead || d.leaving) return;
    d.leaving = true;
    try {
      const p = d.leave && this.state === "shown" ? d.leave(d.g) : d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished;
      await Promise.race([Promise.resolve(p).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
    } finally {
      this.remove(d, false);
    }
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
      else { clearTimeout(this._c); this._c = setTimeout(() => this.check(), 200); }
    });
    const iv = setInterval(() => this.check(), 4000); // catches cards that move without resizing
    this._off.push(() => { clearInterval(iv); this._ro.disconnect(); clearTimeout(this._q); clearTimeout(this._c); });
    if (this.dialog) { this.state = "faded"; el.style.opacity = "0"; }
    else this.build(grow);
  },
  stop(fade) {
    if (!this.on) return;
    this._off.forEach((f) => f());
    this._off = [];
    const el = this.el, list = this.list;
    Object.assign(this, { on: false, owner: null, el: null, cards: [], all: [], clear: null, key: "", state: "off", list: [] });
    CAPS.deco = null;
    for (const d of list) { d.dead = true; if (d.gone) safely(() => d.gone(d)); }
    if (fade) el.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    else el.remove();
  },
  fade(to, ms) {
    this.el.animate([{ opacity: to }], { duration: ms, fill: "forwards" });
  },
  // Scroll or resize: fade out at once, re-measure when quiet. No layout reads here.
  moved() {
    if (this.state === "shown") { this.fade(0, 150); this.state = "faded"; }
    clearTimeout(this._q);
    this._q = setTimeout(() => this.settle(), 280);
  },
  settle() {
    if (!this.on || this.dialog) return;
    this.build(false);
    this.fade(1, 200);
  },
  // Card geometry may have changed without a scroll: fade out/in if it did.
  check() {
    if (!this.on || this.state !== "shown") return;
    if (cardsKey(perches(this.owner)) !== this.key) this.moved();
  },
  onDialog(open) {
    this.dialog = open;
    if (!this.on) return;
    clearTimeout(this._q);
    if (open) { if (this.state === "shown") this.fade(0, 150); this.state = "faded"; }
    else this._q = setTimeout(() => this.settle(), 200);
  },
  // A show pass shares the measurement: re-measure now, rebuild (fading back
  // in) only if something moved, so decorations and routes agree. Returns
  // the platforms (never the first row right under the strip).
  forPass(owner) {
    if (!this.on || this.state !== "shown" || owner !== this.owner) return platforms(perches(owner));
    const cards = perches(owner);
    if (cardsKey(cards) !== this.key) {
      this.build(false, cards);
      this.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: "forwards" });
    }
    return this.cards;
  },
  // (Re)draw every decoration from a fresh measurement. grow plays the
  // build-up of decorations drawn for the first time.
  build(grow, cards = perches(this.owner)) {
    this.key = cardsKey(cards);
    this.all = cards.length >= 2 ? cards : [];
    this.cards = platforms(this.all);
    this.clear = cards.clear || null;
    this.state = "shown";
    this._roSkip = true;
    this._ro.disconnect();
    if (cards.root) this._ro.observe(cards.root);
    cards.forEach((c) => this._ro.observe(c.el));
    for (const d of this.list) this.draw(d, grow);
  },
  // Draw one decoration on the current measurement (its old boxes go).
  draw(d, grow) {
    d.g.replaceChildren();
    d.boxes = new Map();
    const first = !d.drawn;
    d.drawn = true;
    // Weather decorations take every card; a season's take the platforms, or
    // every card when there are none (one row of cards: only what fits under
    // the strip is drawn).
    const pool = d.all || !this.cards.length ? this.all : this.cards;
    const cards = d.pick ? safely(() => d.pick(pool, d)) || [] : pool;
    // The keep-clear line (core/40-cards.js): no box reaches above it. The
    // weather's own decorations (the snow caps) hug the card edge and are
    // drawn on every card.
    const ctx = d.run && !d.run.dead ? d.run.ctx() : null, y = this.clear && !d.all ? this.clear.y : null;
    cards.forEach((c, i) => {
      const z = zoneBox(d, c, y);
      if (!z) return;
      const el = document.createElement("div");
      el.className = "db";
      el.style.cssText = `left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px`;
      d.g.appendChild(el);
      const box = { el, card: c, ...z, i, first, ctx, data: d.data };
      d.draw(box);
      d.boxes.set(c.el, box);
      if (grow && first && d.grow) d.grow(box);
    });
  },
  // Redraw one decoration in place (e.g. after its data changed).
  redraw(d) {
    if (!d.dead && this.on && this.state === "shown") this.draw(d, false);
  },
};
function safely(fn) {
  try { return fn(); } catch (e) { return undefined; }
}

// ---------------------------------------------------------------- snow caps
// While it snows and the playing season wants them (season.snowCaps), every
// card gets a strip of snow on its top edge. A DECOR client: same rules.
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
  // Caps on for this card instance? (the season resolved for it wants them and it snows)
  wanted(o) {
    const b = seasonFor(o);
    return !!(b && b.season.caps(seasonCtx(o)));
  },
  spec() {
    return {
      id: "snow-caps", zone: "top", inset: 3, sink: 3, h: CAP_H, all: true,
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

// Home Assistant dialogs: hass-more-info (with an entity) and show-dialog open
// one; dialog-closed, more-info without an entity, or going back close it.
// (HA 2026.11 closes the more-info dialog through history.back() and fires
// wa-hide, popstate, wa-after-hide, closed, dialog-closed on window.)
const DIALOG = { open: false };
for (const type of ["hass-more-info", "show-dialog", "dialog-closed", "popstate"]) {
  window.addEventListener(type, (e) => {
    DIALOG.open = type === "show-dialog" || (type === "hass-more-info" && !!(e.detail && e.detail.entityId));
    DECOR.onDialog(DIALOG.open);
  });
}
