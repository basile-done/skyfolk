// Init script for every test page (runs before the page's own scripts).
// 1. Listener bookkeeping: active listeners, tagged by who added them
//    ("run" = ShowRun.watch, "caps" = CAPS.start, "other").
// 2. Layout-read counter: getBoundingClientRect calls by the page (__R).
//    Test helpers read rects through __rect(), which is not counted.
// 3. Storage access counter (__S): localStorage, sessionStorage, indexedDB,
//    document.cookie and CacheStorage; the card must never touch them.
// 4. In-page helpers (window.T) used by the suites.
(() => {
  window.__S = [];
  const note = (what) => { if (new Error().stack.includes("skyfolk")) __S.push(what); };
  for (const k of ["getItem", "setItem", "removeItem", "clear", "key"]) {
    const f = Storage.prototype[k];
    Storage.prototype[k] = function (...a) { note(`Storage.${k}`); return f.apply(this, a); };
  }
  for (const name of ["localStorage", "sessionStorage", "indexedDB", "caches"]) {
    const d = Object.getOwnPropertyDescriptor(window, name) || Object.getOwnPropertyDescriptor(Window.prototype, name);
    if (d && d.get) Object.defineProperty(window, name, { configurable: true, get() { note(name); return d.get.call(this); } });
  }
  const ck = Object.getOwnPropertyDescriptor(Document.prototype, "cookie");
  if (ck) Object.defineProperty(document, "cookie", { configurable: true, get() { note("cookie"); return ck.get.call(this); }, set(v) { note("cookie"); ck.set.call(this, v); } });
  window.__L = new Set();
  window.__R = 0;
  window.__count = true;
  const add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener;
  const cap = (o) => !!(o === true || (o && o.capture));
  EventTarget.prototype.addEventListener = function (type, fn, o) {
    const st = new Error().stack || "";
    const tag = st.includes("ShowRun.watch") ? "run" : st.includes("Object.start") && st.includes("skyfolk") ? "caps" : "other";
    let dup = false;
    for (const e of __L) if (e.t === this && e.type === type && e.fn === fn && e.c === cap(o)) dup = true;
    if (!dup) __L.add({ t: this, type, fn, c: cap(o), tag });
    return add.call(this, type, fn, o);
  };
  EventTarget.prototype.removeEventListener = function (type, fn, o) {
    for (const e of __L) if (e.t === this && e.type === type && e.fn === fn && e.c === cap(o)) __L.delete(e);
    return rem.call(this, type, fn, o);
  };
  window.__count_by = (tag) => [...__L].filter((e) => e.tag === tag).length;
  const gb = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = function () { if (__count) __R++; return gb.call(this); };
  window.__rect = (el) => { __count = false; try { return gb.call(el); } finally { __count = true; } };

  const deepAll = (pred) => {
    const out = [], st = [document];
    while (st.length) {
      const n = st.pop();
      if (n.nodeType === 1 && pred(n)) out.push(n);
      if (n.shadowRoot) st.push(n.shadowRoot);
      for (const c of n.children || []) st.push(c);
    }
    return out;
  };
  window.T = {
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    // Poll fn until truthy (returns its value) or time out (returns null).
    async until(fn, ms = 5000, step = 20) {
      const t0 = performance.now();
      for (;;) { const v = fn(); if (v) return v; if (performance.now() - t0 > ms) return null; await T.sleep(step); }
    },
    deepAll,
    stage: () => document.getElementById("skyfolk-show"),
    // The decorations overlay (snow caps and season decorations share it).
    capsEl: () => document.getElementById("skyfolk-decor"),
    decor: (id) => { const c = T.capsEl(); return c ? [...c.querySelectorAll(`[data-sf-decor="${id}"] .db`)] : []; },
    layer: () => document.getElementById("skyfolk-layer"),
    acts: () => { const s = T.stage(); return s ? [...s.querySelectorAll(":scope > .a")] : []; },
    santa: () => T.acts().find((a) => a.offsetWidth === 32),
    sleigh: () => T.acts().find((a) => a.offsetWidth >= 90),
    gifts: () => T.acts().filter((a) => a.offsetWidth === 18),
    capOpacity: () => { const c = T.capsEl(); return c ? +getComputedStyle(c).opacity : null; },
    // Wait for n more painted frames.
    frames: (n = 2) => new Promise((r) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); }),
    // The decorations overlay is what the weather asks for, and still: snow
    // caps there (fully shown) when the season wants them and the overlay
    // gone when it does not, nothing in it fading or growing. Use it, not a
    // fixed sleep, after changing the weather.
    // (Snow caps or puddles; the puddles' ripples run for as long as it
    // rains and are left out.)
    decorSettled: () => {
      const o = sfTest.DECOR.wantedOwner(), want = !!o && (sfTest.CAPS.wanted(o) || sfTest.PUDDLES.wanted(o)), el = T.capsEl();
      if (!el) return !want;
      return want && T.capOpacity() > 0.99 && el.getAnimations({ subtree: true }).every((a) => a.playState === "finished" || a.playState === "idle" || (a.effect && a.effect.target && a.effect.target.closest(".rp")));
    },
    // The puddles drawn now: { l, r, t, b, stage, ice, card (index in T.cards()) }.
    puddles: () => {
      const c = T.capsEl(), cs = T.cards();
      return c ? [...c.querySelectorAll('[data-sf-decor="rain-puddles"] img.pd')].map((i) => {
        const r = __rect(i), x = (r.left + r.right) / 2;
        return { l: r.left, r: r.right, t: r.top, b: r.bottom, stage: +i.dataset.stage, ice: i.hasAttribute("data-ice"), card: cs.findIndex((k) => x >= k.l && x <= k.r && Math.abs(r.top - k.t) < 1.5) };
      }) : [];
    },
    ripples: () => { const c = T.capsEl(); return c ? [...c.querySelectorAll('[data-sf-decor="rain-puddles"] .rp')] : []; },
    caps: () => { const c = T.capsEl(); return c ? [...c.querySelectorAll('[data-sf-decor="snow-caps"] svg')].map((s) => { const r = __rect(s); return { l: r.left, b: r.bottom, w: r.width, d: s.querySelector("path").getAttribute("d"), dents: [...s.querySelectorAll("ellipse")].map((e) => r.left + +e.getAttribute("cx")) }; }) : []; },
    // Independent oracle: the ha-cards that should be capped (size, header
    // rule, in view, innermost only), measured now.
    cards: () => {
      const vh = innerHeight, vw = innerWidth;
      // (a Skyfolk card's own strip and a heading card's ha-card are never cards, #117)
      let r = deepAll((n) => (n.localName === "ha-card" || n.hasAttribute("data-sf-perch")) && !/^(skyfolk-card(-dev)?|weather-background|hui-heading-card)$/.test((n.getRootNode().host || {}).localName || "")).map((e) => __rect(e))
        .filter((b) => b.width >= 80 && b.height >= 28 && b.top >= 96 && b.top <= vh - 24 && b.left < vw - 60 && b.right > 60);
      r = r.filter((a) => !r.some((b) => b !== a && b.left >= a.left - 1 && b.right <= a.right + 1 && b.top >= a.top - 1 && b.bottom <= a.bottom + 1));
      return r.map((b) => ({ l: b.left, t: b.top, w: b.width, r: b.right }));
    },
    // Every expected card has a cap at its top edge (left + 3, bottom = top + 3), and no extra caps.
    match: () => {
      const cs = T.cards(), ps = T.caps();
      const miss = cs.filter((c) => !ps.some((p) => Math.abs(p.l - (c.l + 3)) < 1.5 && Math.abs(p.b - (c.t + 3)) < 1.5));
      return { cards: cs.length, caps: ps.length, miss: miss.length, ok: cs.length >= 2 && miss.length === 0 && ps.length === cs.length };
    },
    rect: (el) => { const q = __rect(el); return { x: q.left + q.width / 2, l: q.left, b: q.bottom, t: q.top, w: q.width }; },
    // Record fn() every animation frame into T.log (layout reads not counted).
    rec(fn) { T.log = []; const t0 = performance.now(); (function f() { __count = false; try { T.log.push({ t: performance.now() - t0, ...fn() }); } finally { __count = true; } T.raf = requestAnimationFrame(f); })(); },
    stopRec() { cancelAnimationFrame(T.raf); },
    // Scroll the view's scroller by dy; resolves with the time of the scroll
    // event (dispatch waits for a frame, so time reactions from the event).
    scrollBy(dy) {
      const sc = scroller(), tg = sc === document.scrollingElement ? window : sc;
      return new Promise((res) => {
        const on = () => { tg.removeEventListener("scroll", on); res(performance.now()); };
        tg.addEventListener("scroll", on);
        sc.scrollTop += dy;
        setTimeout(on, 1000);
      });
    },
    hide(v) { Object.defineProperty(document, "hidden", { configurable: true, get: () => v }); document.dispatchEvent(new Event("visibilitychange")); },
    nodes: () => [...document.body.querySelectorAll("*")].filter((e) => !e.closest("#skyfolk-decor")).length,
    layerSnap: () => {
      const L = T.layer(), c = wb.shadowRoot;
      // the pictures of the rain and snow left out of the html: long, and their bytes are the browser's own
      return { key: L && L.dataset.key, cls: L && L.className, bg: L && L.style.background, html: L && L.innerHTML.replace(/data:image\/png;base64,[^"&)]*/g, "data:"),
        t: c.querySelector(".t").textContent, s: c.querySelector(".s").textContent, icon: c.querySelector("ha-icon").getAttribute("icon"),
        tag: !c.querySelector(".p").hidden, rootStyle: document.documentElement.getAttribute("style") };
    },
  };
})();
