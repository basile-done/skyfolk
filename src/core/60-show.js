// ---------------------------------------------------------------- show runs
const SHOW_CSS = `
#${SHOW_ID}{position:fixed;inset:0;z-index:6;pointer-events:none;overflow:hidden;contain:strict}
#${SHOW_ID} .a{position:absolute;left:0;top:0;will-change:transform}
#${SHOW_ID} .sq,#${SHOW_ID} .fl,#${SHOW_ID} .fr{position:absolute;inset:0;transform-origin:50% 100%}
#${SHOW_ID} .fr{overflow:hidden}
#${SHOW_ID} img{position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated}
#${SHOW_ID} .glow{position:absolute;border-radius:50%;animation:${NAMES.glow} 2.6s ease-in-out infinite;
  background:radial-gradient(circle,rgba(255,210,130,.55) 0%,rgba(255,185,95,.22) 40%,rgba(255,170,80,0) 70%)}
#${SHOW_ID} .pt{position:absolute;left:0;top:0;width:3px;height:3px;background:#fff}
@keyframes ${NAMES.glow}{0%,100%{opacity:.75;transform:scale(.92)}50%{opacity:1;transform:scale(1.06)}}
`;

// One active window of a season: its overlay, timers, animations, listeners
// and decorations. kill() ends it at once; halt() only ends a character's
// card pass (positions went stale). pick: the beat being played (calendar).
class ShowRun {
  constructor(owner, pick) {
    this.owner = owner;
    this.pick = pick || null;
    this.endsAt = Infinity;
    this.dead = this.halted = false;
    this.cur = null;
    this._a = new Set();
    this._w = new Set();
    this.stage = document.createElement("div");
    this.stage.id = SHOW_ID;
    this.stage.innerHTML = `<style>${SHOW_CSS}</style>`;
    document.body.appendChild(this.stage);
    keepClear(owner); // the keep-clear zone for this window's moves (core/40-cards.js)
  }
  // A sprite element: .a moves, .sq squashes/wobbles, .fl mirrors, .fr shows
  // one frame of each strip (img.st) inside it.
  // name: data-sf-actor (what the self-test and conformance tests look for).
  actor(sp, name) {
    const el = document.createElement("div");
    el.className = "a";
    if (name) el.dataset.sfActor = name;
    el.style.cssText = `width:${sp.w}px;height:${sp.h}px;transform:translate(-999px,-999px)`;
    el.innerHTML = `<div class="sq"><div class="fl"><div class="fr"><img class="st" alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}"></div></div></div>`;
    el.sq = el.firstChild;
    el.fl = el.sq.firstChild;
    el.fr = el.fl.firstChild;
    this.stage.appendChild(el);
    return el;
  }
  // Pin a sprite to an actor: a strip that steps with the body (same frame
  // grid), or a fixed picture at x, y that only moves and flips with it.
  wear(el, sp, x, y, look) {
    const img = document.createElement("img");
    img.alt = "";
    img.dataset.look = look || "";
    img.src = sp.url;
    img.width = sp.w * sp.n;
    img.height = sp.h;
    if (x == null) { img.className = "st"; el.fr.appendChild(img); }
    else { img.style.cssText = `left:${x}px;top:${y}px`; el.fl.appendChild(img); }
    return img;
  }
  // A warm, gently pulsing lantern glow centred at x, y in parent, behind the sprite.
  glow(parent, size, x, y) {
    const g = document.createElement("div");
    g.className = "glow";
    g.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
    parent.insertBefore(g, parent.firstChild);
    return g;
  }
  // The keep-clear rule for an actor that is not fixed to the screen: its
  // keyframes stay under the zone's line (keepBelow, core/40-cards.js), with
  // room for the pictures pinned above its frame. Other elements: as given.
  clear(el, kf) {
    if (!el || !el.classList || !el.classList.contains("a") || "sfFixed" in el.dataset) return kf;
    return keepBelow(kf, KEEP.y + headroom(el), parseFloat(el.style.height) || 0);
  }
  // Animate transform/opacity; resolves true when finished, false if cancelled.
  move(el, kf, ms, easing = "linear") {
    return new Promise((res) => {
      if (this.dead) return res(false);
      kf = this.clear(el, kf);
      const a = el.animate(kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
      this._a.add(a);
      this.cur = a;
      a.oncancel = () => { this._a.delete(a); if (this.cur === a) this.cur = null; res(false); };
      a.onfinish = () => { Object.assign(el.style, kf[kf.length - 1]); res(true); a.cancel(); };
    });
  }
  // A one-off effect nobody waits for (squash, wobble, particles).
  fx(el, kf, opts) {
    const a = el.animate(this.clear(el, kf), opts);
    this._a.add(a);
    a.onfinish = () => this._a.delete(a);
    return a;
  }
  // n-frame cycle: the strip moves by n frames in steps(n).
  loop(img, w, ms, n = 2) {
    const a = img.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-n * w}px)` }], { duration: ms, easing: `steps(${n})`, iterations: Infinity });
    this._a.add(a);
    return a;
  }
  sleep(ms) {
    return new Promise((res) => {
      if (this.dead) return res(false);
      const t = setTimeout(() => { this._w.delete(done); res(!this.dead); }, ms);
      const done = () => { clearTimeout(t); res(false); };
      this._w.add(done);
    });
  }
  later(ms, fn) {
    const t = setTimeout(() => { this._w.delete(done); if (!this.dead) fn(); }, ms);
    const done = () => clearTimeout(t);
    this._w.add(done);
  }
  // For the whole active window: scrolling of the card's ancestors or the
  // window, a resize, or an HA dialog opening ends a character's card pass
  // (while .tied) and fades things that landed on cards (run.gifts) for good.
  // calm() = quiet for 280 ms and no dialog open: only then may a card pass
  // start.
  watch() {
    this.quietAt = performance.now() + 280; // scrolling may already be going on

    this.gifts = new Set();
    this.giftGen = 0;
    const moved = () => {
      this.quietAt = performance.now() + 280;
      if (this.tied) this.halt();
      this.dropGifts();
    };
    const add = (t, type, fn) => {
      t.addEventListener(type, fn, { passive: true });
      this._w.add(() => t.removeEventListener(type, fn, { passive: true }));
    };
    ancestors(this.owner).forEach((n) => add(n, "scroll", moved));
    add(window, "scroll", moved);
    add(window, "resize", moved);
    const dialog = () => { if (DIALOG.open) moved(); }; // DIALOG's own listener runs first
    for (const type of ["hass-more-info", "show-dialog", "popstate"]) add(window, type, type === "popstate" ? moved : dialog);
  }
  calm() {
    return performance.now() >= this.quietAt && !DIALOG.open;
  }
  // Wait up to max ms for calm(); false if it did not come (or the run ended).
  async settle(max) {
    const until = performance.now() + max;
    while (!this.dead && !this.calm()) {
      if (performance.now() > until || !(await this.sleep(100))) return false;
    }
    return !this.dead;
  }
  // Things on cards are tied to card positions: fade them all now; pending drops are cancelled.
  dropGifts() {
    this.giftGen++;
    for (const g of this.gifts) this.vanish(g, 150);
  }
  vanish(g, ms) {
    if (!this.gifts.delete(g)) return;
    this.fx(g.el, [{ opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => g.el.remove(), () => g.el.remove());
  }
  // End the card pass now (only while one is running: never a flyby).
  halt() {
    if (!this.tied || this.halted || this.dead) return;
    this.halted = true;
    const a = this.cur;
    if (a) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
  }
  // The season context now (weather and time of day as they are at this
  // moment, plus the beat: part, dayIndex, …). play() gets one per sequence.
  ctx() {
    return beatCtx(this.owner, this.pick);
  }
  // ms left in the window (never negative).
  left() {
    return Math.max(0, this.endsAt - Date.now());
  }
  // A decoration on the cards for this window (DECOR spec, see there): it is
  // redrawn after every scroll, hidden with dialogs, retired (leave()) when
  // the window ends and removed at once by kill().
  decorate(spec) {
    const o = DECOR.wantedOwner();
    return DECOR.add({ ...spec, run: this }, true, !this.dead && o === this.owner ? o : null);
  }
  // Steps one after the other: a number sleeps that many ms, a function is
  // awaited; stops (false) when a step returns false or the run ends.
  async beats(...steps) {
    for (const s of steps) {
      if (this.dead) return false;
      const ok = typeof s === "number" ? await this.sleep(s) : await s();
      if (ok === false || this.dead) return false;
    }
    return true;
  }
  // The window ends normally: let this run's decorations leave (melt, fade).
  async finish() {
    const list = DECOR.ofRun(this);
    if (list.length) await Promise.all(list.map((d) => DECOR.retire(d)));
  }
  kill() {
    if (this.dead) return;
    this.dead = true;
    this._w.forEach((f) => f());
    this._a.forEach((a) => a.cancel());
    this.stage.remove();
    for (const d of DECOR.ofRun(this)) DECOR.remove(d, false);
  }
}
