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

// One active window of a season (dev/SEASONS.md, "The run"). kill() ends it
// at once; halt() only ends a card pass.
class ShowRun {
  constructor(owner, pick) {
    this.owner = owner;
    this.pick = pick || null;
    this.day = DAY.of(owner._date()); // the effective date the beat is for (see due)
    this.endsAt = Infinity;
    this.dead = this.halted = false;
    this.cur = null;
    this._a = new Set();
    this._w = new Set();
    this.onHalt = new Set(); // what a halt stops at once (castPass's scenes)
    this.stage = document.createElement("div");
    this.stage.id = SHOW_ID;
    this.stage.innerHTML = `<style>${SHOW_CSS}</style>`;
    document.body.appendChild(this.stage);
    keepClear(owner);
  }
  // A sprite: .a moves, .sq squashes, .fl mirrors, .fr shows one frame.
  // name: data-sf-actor (the self-test and conformance tests look for it).
  actor(sp, name) {
    const el = document.createElement("div");
    el.className = "a";
    if (name) el.dataset.sfActor = name;
    el.sfRun = this;
    el.sfBody = sp;
    el.style.cssText = `width:${sp.w}px;height:${sp.h}px;transform:translate(-999px,-999px)`;
    el.innerHTML = `<div class="sq"><div class="fl"><div class="fr"><img class="st" alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}"></div></div></div>`;
    el.sq = el.firstChild;
    el.fl = el.sq.firstChild;
    el.fr = el.fl.firstChild;
    this.stage.appendChild(el);
    return el;
  }
  // Pin a sprite: a strip on the body's frame grid, or a picture at x, y. The
  // umbrella gets the holder's hand on its shaft (heldUmbrella). On a figure
  // that is seen it fades in, and out when it is removed (inHand).
  wear(el, sp, x, y, look) {
    const whole = sp; // as given, without a hand
    if (look === "umbrella" && x != null) sp = heldUmbrella(el.sfBody, sp, x, y);
    const img = document.createElement("img");
    img.alt = "";
    img.dataset.look = look || "";
    img.sfWorn = { run: this, sp, x, y, whole }; // LOOKS.inside puts it away and takes it out where that can be seen
    img.src = sp.url;
    img.width = sp.w * sp.n;
    img.height = sp.h;
    if (x == null) { img.className = "st"; el.fr.appendChild(img); }
    else { img.style.cssText = `left:${x}px;top:${y}px`; el.fl.appendChild(img); }
    if (sp !== whole) queueMicrotask(() => gripClear(el, img)); // once the figure is dressed
    return inHand(this, img, el);
  }
  // A lantern glow centred at x, y, behind the sprite.
  glow(parent, size, x, y) {
    const g = document.createElement("div");
    g.className = "glow";
    g.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
    parent.insertBefore(g, parent.firstChild);
    return g;
  }
  // A non-fixed actor's keyframes stay out of the keep-clear zone (keepBelow,
  // and keepAbove when the shows play above a lower strip); so do the show's
  // own things on its overlay (particles, notes, bubbles) moved by
  // translate(px, px), a scale() over 1 included (scaleGrow: a flash that
  // grows about its centre stays clear as a whole). Something under an actor that turns (rotate()
  // keyframes): its angles are recorded and the actor's reach
  // (data-sf-reach) raised to what the rig can reach (rigReach), so routes
  // and the safety net allow for it. Another element animated in vw/vh is
  // fixed to the screen (data-sf-fixed) for the checks.
  clear(el, kf) {
    if (!el || !el.classList || !Array.isArray(kf)) return kf;
    if (!el.classList.contains("a")) {
      const a = el.closest && el.closest(".a");
      if (a) {
        if (a.parentNode === this.stage && kf.some((k) => k && /rotate\(/.test(k.transform || ""))) {
          // a wobble (a slip, a shiver) that reaches no more than KEEP_TOL px
          // higher is no rig: its reach is not raised, so jumps keep their shape
          const before = headroom(a), old = el.sfTurn;
          el.sfTurn = turnsOf(kf);
          let reach = rigReach(a);
          if (reach <= before + KEEP_TOL) { if (old) el.sfTurn = old; else delete el.sfTurn; reach = before; }
          a.dataset.sfReach = String(Math.max(+a.dataset.sfReach || 0, reach));
        }
        return kf;
      }
      if ("sfFixed" in el.dataset) return kf;
      if (kf.some((k) => k && /v[wh]\b/.test(k.transform || ""))) { if (!("sfTied" in el.dataset)) el.dataset.sfFixed = ""; return kf; }
      const p = el.parentNode;
      if (p !== this.stage) {
        // A particle the show put in a decoration, in its group (the fountains' sparks, a
        // popper's paper; puff(…, { parent: d.g })) or in a box or anything
        // nested in one (rise's notes, steam, embers), moves in the
        // screen's px as the show's own do, and is held out of the zone the
        // same way, from where its own top puts it: its inline top and
        // those up to the group (decorTop; #123: the sparks rose 60 px over
        // the strip on one row of cards). Not the weather's groups (caps,
        // puddles), nor what is not in a decoration.
        // A box, or a decoration's whole group (its leave), is held the
        // same way: a box from its own top, a group from the top of its
        // boxes (Sf. Ilie's honey scene rose 26 px out of its lowered box as
        // it left, 22 px over the strip). A move along one axis (a hop, a
        // tap: translateY(n)) is read as the translate(x, y) it is.
        let y0, h;
        if ("sfDecor" in el.dataset) {
          if ("sfWeather" in el.dataset) return kf;
          const boxes = [...el.querySelectorAll(".db")];
          if (!boxes.length) return kf;
          y0 = Math.min(...boxes.map((b) => parseFloat(b.style.top) || 0));
          h = Math.max(...boxes.map((b) => (parseFloat(b.style.top) || 0) + (parseFloat(b.style.height) || 0))) - y0;
        } else {
          const top0 = decorTop(p);
          if (top0 == null) return kf;
          h = parseFloat(el.style.height) || 0;
          y0 = top0 + (parseFloat(el.style.top) || 0);
        }
        const f = axisMoves(foldTranslates(kf)), g = scaleGrow(f, h, el.style.transformOrigin);
        const out = keepAbove(keepBelow(f, KEEP.y + g - y0, h), KEEP.floor - h - g - y0);
        return out === f ? kf : out;
      }
      // the show's own on its stage (puff, popperBurst), a move written as
      // two translations read as one, as in a decoration; held from its own
      // inline top, which is where rise() puts its mark (0 for what is placed
      // by its transform alone)
      const f = foldTranslates(kf), h = parseFloat(el.style.height) || +el.height || 0, g = scaleGrow(f, h, el.style.transformOrigin), y0 = parseFloat(el.style.top) || 0;
      const out = keepAbove(keepBelow(f, KEEP.y + g - y0, h), KEEP.floor - h - g - y0);
      return out === f ? kf : out;
    }
    if ("sfFixed" in el.dataset) return kf;
    const h = parseFloat(el.style.height) || 0;
    return keepAbove(keepBelow(kf, KEEP.y + headroom(el), h), KEEP.floor - h + 2); // feet sink 2 px into a card top
  }
  // Animate transform/opacity; resolves true when finished, false if cancelled.
  // The latest move of a thing not fixed to the screen is run.cur, which a
  // halt cancels; a flyby's flight (data-sf-fixed) never is, so a scroll
  // leaves it flying (the scrolling rule: screen-fixed ignores scrolling).
  move(el, kf, ms, easing = "linear") {
    return new Promise((res) => {
      if (this.dead) return res(false);
      kf = this.clear(el, kf);
      const a = el.animate(kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
      this._a.add(a);
      if (!(el.dataset && "sfFixed" in el.dataset)) this.cur = a;
      a.oncancel = () => { this._a.delete(a); if (this.cur === a) this.cur = null; res(false); };
      a.onfinish = () => { Object.assign(el.style, kf[kf.length - 1]); res(true); a.cancel(); };
    });
  }
  // A one-off effect nobody waits for. A thing not placed by itself (no
  // inline transform: a particle) holds its first keyframe until it starts
  // (a delay, or a start time the browser sets a moment ahead on a busy
  // page), instead of showing at the top-left corner of the screen.
  fx(el, kf, opts) {
    if (opts && typeof opts === "object" && opts.fill === "forwards" && el.classList && !el.classList.contains("a") && !el.style.transform) opts = { ...opts, fill: "both" };
    const a = el.animate(this.clear(el, kf), opts), last = Array.isArray(kf) && kf[kf.length - 1];
    if (last && last.opacity != null) el.sfOut = +last.opacity === 0 ? a : null; // faded out by its show: nothing left to fade as it is removed
    this._a.add(a);
    a.onfinish = a.oncancel = () => this._a.delete(a);
    return a;
  }
  loop(img, w, ms, n = 2, from = 0) {
    const a = img.animate([{ transform: `translateX(${-from * w}px)` }, { transform: `translateX(${-(from + n) * w}px)` }], { duration: ms, easing: `steps(${n})`, iterations: Infinity });
    this._a.add(a);
    a.oncancel = () => this._a.delete(a);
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
  // A scroll, resize or dialog ends a card pass (.tied) and fades run.gifts;
  // calm(): quiet for 280 ms and no dialog, needed to start a card pass.
  watch() {
    this.quietAt = performance.now() + 280; // scrolling may already be going on

    this.gifts = new Set();
    this.giftGen = 0;
    const moved = () => {
      this.quietAt = performance.now() + 280;
      this.halt();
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
    for (const type of ["hass-more-info", "show-dialog", "popstate", DIALOG.EVENT]) add(window, type, type === "popstate" ? moved : dialog);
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
  // Fade things on cards now; cancel pending drops.
  dropGifts() {
    this.giftGen++;
    for (const g of this.gifts) this.vanish(g, 150);
  }
  vanish(g, ms) {
    if (!this.gifts.delete(g)) return;
    this.fx(g.el, [{ opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => g.el.remove(), () => g.el.remove());
  }
  // End the card pass now (only while one is running, or followers hold the
  // run card-tied (.holds, followTrail): never a flyby). In the scroll,
  // resize or dialog event itself: the pass's move is cancelled and the
  // scenes of several actors (run.onHalt: castPass) hop out at once, never
  // on a timer, which a busy page runs late.
  halt() {
    if (!(this.tied || this.holds > 0) || this.halted || this.dead) return;
    this.halted = true;
    const a = this.cur;
    if (a) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
    for (const f of [...this.onHalt]) safely(f);
  }
  // Is this window's show still due on the effective date (one of the shows
  // due, whoever's turn it is)? Only a move of
  // the date (solar midnight, a new preview date) to one where the show is
  // not due makes it false; a change of weather or of the seasons: switches
  // does not (the sequence in progress finishes, then the window ends:
  // SHOW.still). A forced window always is. Its decorations leave as soon as
  // it is not (DECOR.sync), and run.decorate() adds none. Cheap: the calendar
  // is asked once per new date.
  due() {
    if (this.forced || !this.pick) return true;
    const n = DAY.of(this.owner._date());
    if (n === this.day) return true;
    if (this._dueOn !== n) {
      this._dueOn = n;
      this._dueOk = !!dueOwn(this.owner, this.pick.id);
    }
    return this._dueOk;
  }
  // The season context now (weather, time of day, the beat).
  ctx() {
    return beatCtx(this.owner, this.pick);
  }
  left() {
    return Math.max(0, this.endsAt - Date.now());
  }
  // A DECOR decoration for this window (retired when it ends). None (a dead
  // one) once the show is no longer due on the date (due()).
  decorate(spec) {
    const o = DECOR.wantedOwner();
    return DECOR.add({ ...spec, run: this }, true, !this.dead && o === this.owner && this.due() ? o : null);
  }
  // Steps in turn: a number sleeps, a function is awaited; false stops.
  async beats(...steps) {
    for (const s of steps) {
      if (this.dead) return false;
      const ok = typeof s === "number" ? await this.sleep(s) : await s();
      if (ok === false || this.dead) return false;
    }
    return true;
  }
  // Something to do when the window ends normally, before kill(): fn()
  // may return a Promise, which finish() waits for (a figure fixed to the
  // screen climbing down).
  atEnd(fn) {
    (this._end || (this._end = [])).push(fn);
  }
  // The window ends normally: decorations leave (those already leaving
  // finish their leave: DECOR.retire waits for it) and the atEnd() steps run
  // (a firefly swarm fades out: helpers/fireflies.js), all at once, before kill().
  async finish() {
    const wait = DECOR.ofRun(this).map((d) => DECOR.retire(d));
    for (const fn of this._end || []) wait.push(Promise.resolve(safely(fn)));
    this._end = [];
    if (wait.length) await Promise.all(wait.map((p) => Promise.resolve(p).catch(() => {})));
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
