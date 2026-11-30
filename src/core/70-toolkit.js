// ---------------------------------------------------------------- season toolkit
// Reusable pieces for seasons; dev/SEASONS.md ("The toolkit") documents each
// contract and its options.

// A burst of particles at x, y (viewport px).
function puff(run, x, y, o = {}) {
  const parent = o.parent || run.stage, n = o.n || 7, spread = o.spread || 32, ms = o.ms || 420;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    if (o.colour) p.style.background = o.colour;
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * spread, dy = -3 - Math.random() * 10, base = `translate(${Math.round(x - 1)}px,${Math.round(y - 2)}px)`;
    run.fx(p, [{ transform: `${base} translate(0,0) scale(1)`, opacity: 0.95 }, { transform: `${base} translate(${dx}px,${dy}px) scale(.5)`, opacity: 0 }],
      { duration: ms + Math.random() * 220, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// One breath in the cold: a small white puff at x, y (viewport px). o: the
// puff's options (n, spread, ms, parent: a decoration's group).
const breath = (run, x, y, o) => puff(run, x, y, { n: 3, spread: 7, colour: "#eef3fb", ms: 650, ...o });
// A follow() tick that breathes now and then (every o.every ms, 1100, plus
// up to 600) from an actor's mouth: [dx, dy] px from its centre (towards
// the way it faces) and from its top; several mouths take turns.
function breather(run, mouths, o = {}) {
  const list = typeof mouths[0] === "number" ? [mouths] : mouths;
  let next = 0, i = 0;
  return (pos) => {
    const now = performance.now();
    if (now < next) return;
    next = now + (o.every || 1100) + Math.random() * 600;
    const m = list[i++ % list.length];
    breath(run, pos.x + pos.d * m[0], pos.top + m[1], o.puff);
  };
}

// Weather looks, the same for every character.
const LOOKS = {
  of(ctx) {
    const f = ctx.family, wet = f === "rain" || f === "storm";
    return {
      acc: wet ? "umbrella" : f === "snow" ? "snow" : ctx.band === "hot" ? "shades" : null,
      hurry: f === "storm",
      glow: ctx.phase === "night" || f === "fog",
      slip: ctx.band === "freezing" && f !== "snow",
      trail: f === "snow" || ctx.phase === "night",
    };
  },
  HURRY: 1.5,
  // Put the look on an actor (at most one accessory, only what it has).
  dress(run, el, look, o = {}) {
    if (look.acc === "umbrella") { if (o.umbrella) run.wear(el, sharedArt().umbrella, o.umbrella[0], o.umbrella[1], "umbrella"); }
    else if (look.acc && o.strips && o.strips[look.acc]) run.wear(el, o.strips[look.acc], null, null, look.acc);
    if (look.glow && o.glow) run.glow(el, o.glow, parseFloat(el.style.width) / 2, parseFloat(el.style.height) / 2);
  },
};

// ---- picking cards (cards as DECOR.forPass gives them: { el, top, left,
// width, height, l, r, room })
// Top rows first (tops within 8 px are one row), then left to right; ok(c)
// filters.
const byTop = (cards, ok = () => true) => cards.filter(ok).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
// Cards at least minW wide whose top is in the upper `below` of the screen, byTop.
const upperCards = (cards, minW = 90, below = 0.85) => byTop(cards, (c) => c.width >= minW && c.top < innerHeight * below);
// Keep a choice of cards across redraws: the cards in chosen (a Set of card
// elements) that are still measured, topped up (byTop) with cards that pass
// ok, up to max; the new ones are added to chosen. ok () => false: never top up.
function keepChoice(cards, chosen, max, ok = () => true) {
  const vis = cards.filter((c) => chosen.has(c.el));
  for (const c of byTop(cards)) {
    if (vis.length >= max) break;
    if (!chosen.has(c.el) && ok(c)) { chosen.add(c.el); vis.push(c); }
  }
  return vis.slice(0, max);
}
// The show's own (weather) card element, or null.
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;
// A card for a scene `need` px wide: its top on the screen in the upper
// three quarters, never own (the weather card: its text stays readable) or a
// card in avoid (elements); one of the first four byTop, at random (o.rnd).
// Preferred when there are any: cards with o.room px free above them (under
// the strip, e.g. for a bubble) and, with o.tall, not right under own (the
// scene stands up to o.tall px over the card). → a card or null.
function pickCard(cards, need, o = {}) {
  const avoid = o.avoid || [], own = o.own || null, rnd = o.rnd || Math.random;
  let ob = own && o.tall && cards.find((c) => c.el === own);
  if (own && o.tall && !ob && own.getBoundingClientRect) { const b = own.getBoundingClientRect(); ob = { top: b.top, height: b.height, l: b.left, r: b.right }; }
  const under = (c) => ob && c.top >= ob.top && c.top - (ob.top + (ob.height || 0)) < o.tall && c.l < ob.r && c.r > ob.l;
  const fit = byTop(cards, (c) => c.width >= need && !avoid.includes(c.el) && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75);
  const best = fit.filter((c) => !under(c) && (!o.room || c.top >= 56 + o.room));
  const list = best.length ? best : fit;
  return list.length ? list[Math.floor(rnd() * Math.min(4, list.length))] : null;
}
// A decoration's boxes (none once it is gone), and its first box or null.
const boxesOf = (d) => (d && !d.dead ? [...d.boxes.values()] : []);
const firstBox = (d) => boxesOf(d)[0] || null;

// ---- pictures: sprite frames drawn in decorations and pinned on actors
// Always whole pixels and pixelated, so pixel art never renders soft.
const PIXEL_IMG = "position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated";
// One frame f of a sprite as HTML: a box at (x, y) (rounded) holding a
// sp.w × sp.h window (its first child; transform origin at its bottom
// centre) that shows the frame. o: cls, attrs (more attributes), flip (the
// window mirrored, so the box itself can move, hop or sway and stay
// mirrored), foot (the box turns and scales about its bottom centre, not its
// centre), style (more CSS on the box).
function frameHtml(sp, f = 0, x = 0, y = 0, o = {}) {
  return `<div${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;${o.foot ? "transform-origin:50% 100%;" : ""}${o.style || ""}">`
    + `<div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%${o.flip ? ";transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};transform:translateX(${-f * sp.w}px)"></div></div>`;
}
// The same as an element.
function frameEl(sp, f, x, y, o) {
  const t = document.createElement("template");
  t.innerHTML = frameHtml(sp, f, x, y, o);
  return t.content.firstChild;
}
// Show frame f in a box made by frameHtml (its first picture).
function setFrame(el, sp, f) {
  const img = el && el.querySelector("img");
  if (img) img.style.transform = `translateX(${-f * sp.w}px)`;
}
// A sprite's whole sheet as an <img> at (x, y) (rounded). o: cls, attrs, style.
const imgHtml = (sp, x = 0, y = 0, o = {}) => `<img alt=""${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};left:${Math.round(x)}px;top:${Math.round(y)}px;${o.style || ""}">`;
// A frame window pinned on an actor (it moves and mirrors with it), named
// data-look=look. → the box (setFrame changes its frame).
function wearFrame(el, sp, x, y, look = "", f = 0) {
  el.fl.insertAdjacentHTML("beforeend", frameHtml(sp, f, x, y, { attrs: `data-look="${look}"` }));
  return el.fl.lastElementChild;
}
// A warm glow centred at (x, y) as HTML (bg: another radial gradient).
const glowHtml = (size, x, y, bg) => `<div class="glow" style="width:${size}px;height:${size}px;left:${Math.round(x - size / 2)}px;top:${Math.round(y - size / 2)}px${bg ? `;background:${bg}` : ""}"></div>`;
// A small picture that floats up from (x, y) (its bottom centre) and fades
// (a heart, a note). o: dx (drift; random), up (px, 30), ms (1800), delay, cls.
function rise(run, parent, sp, x, y, o = {}) {
  const el = frameEl(sp, 0, x - sp.w / 2, y - sp.h, { cls: o.cls });
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}

// One decoration of little pictures standing on chosen cards, one per card:
// list = [{ el (the card), frac (0…1 along its top), frame }]. o: h (the
// strip's height), sprite(box) (the picture, e.g. with snow), sink (2),
// drawn(box, spot) (after each draw). They drop in, one card after another.
// Each draw notes on its spot where the
// picture is (cx, its centre; top, the card's top; x0, y0, its top-left), so
// a story finds it after every redraw.
function cardSpots(run, id, list, o) {
  return run.decorate({
    id, zone: "top", h: o.h, inset: 6, sink: o.sink != null ? o.sink : 2,
    data: { spots: list },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const s = box.data.spots.find((k) => k.el === box.card.el), sp = o.sprite(box);
      const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
      box.el.innerHTML = frameHtml(sp, s.frame || 0, left, box.h - sp.h, { foot: true });
      Object.assign(s, { cx: box.x + left + sp.w / 2, top: box.card.top, x0: box.x + left, y0: box.y + box.h - sp.h });
      if (o.drawn) o.drawn(box, s);
    },
    grow: (box) => run.fx(box.el.firstChild, [{ transform: "translateY(-14px) scale(.6)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }],
      { duration: 520, delay: box.i * 160, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" }),
  });
}
// Show frame f of one spot of a cardSpots decoration d (remembered for
// redraws). → the picture's box, or null when it is not drawn.
function spotFrame(d, s, f) {
  s.frame = f;
  const box = d && !d.dead && d.boxes.get(s.el), el = box && box.el.firstChild;
  if (!el) return null;
  setFrame(el, { w: parseFloat(el.style.width) }, f);
  return el;
}

// ---- following an actor
// Where an actor is now, read from its running transform (no layout):
// { x (its centre), y (its feet), left, top, w, h, d (1 facing right, -1
// mirrored) }; null when it is not on the stage. (An actor not placed yet
// reads about -999, -999.)
function actorAt(el) {
  const t = el && el.isConnected ? getComputedStyle(el).transform : "none";
  if (!t || t === "none") return null;
  const m = new DOMMatrixReadOnly(t), w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, left: m.m41, top: m.m42, w, h, d: el.fl && /scaleX\(-1\)/.test(el.fl.style.transform) ? -1 : 1 };
}
// The newest actor of that name on the run's stage (the one a cardPass just
// made: call it right after starting the pass), or null.
function actorNamed(run, name) {
  const all = run.stage.querySelectorAll(`[data-sf-actor="${name}"]`);
  return all[all.length - 1] || null;
}
// tick(actorAt(el), el) every `every` ms while el is on the stage and the
// window lives; skipped while a pass is halted (hopping out). Resolves when
// el is gone.
async function follow(run, el, tick, every = 100) {
  while (el && el.isConnected && !run.dead) {
    const pos = run.halted ? null : actorAt(el);
    if (pos) tick(pos, el);
    if (!(await run.sleep(every))) return;
  }
}

// The hop-out keyframes ending a card-tied pass: a hop up while fading out
// from the opacity it has now (call after committing and cancelling the
// running animation), so an actor not yet shown never flashes.
function hopOut(el, op = +getComputedStyle(el).opacity) {
  const tr = el.style.transform;
  return [{ transform: tr, opacity: Math.min(1, op > 0 ? op : 0) }, { transform: `${tr} translateY(-24px)`, opacity: 0 }];
}

// A character's pass along the card tops (drop in, 3–4 legs, jump off); a
// scroll, resize or dialog ends it with a hop-out. Without two usable cards:
// a stroll along the bottom edge. → the direction it left in.
async function cardPass(run, o) {
  const vw = innerWidth, vh = innerHeight, sp = o.sprite, { w, h } = sp, look = o.look || {};
  const k = look.hurry ? LOOKS.HURRY : 1, F = { walk: 4, jump: 4, slip: 5, ...o.frames };
  const SPEED = (o.speed || 70) * k, CYCLE = (o.cycle || 480) / k; // px/s; ms per step cycle
  const side = o.side || 1;
  const el = run.actor(sp, o.name);
  if (o.dress) o.dress(el);
  const strips = el.querySelectorAll("img.st");
  const at = (x, y) => ({ transform: `translate(${Math.round(x - w / 2)}px,${Math.round(y - h + 2)}px)` });
  const arc = (x0, y0, x1, y1, lift) => Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    return at(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t));
  });
  let walk = [], d = 1, x = 0, y = 0;
  // frame: -1 = walk cycle, else that frame
  const pose = (frame, dir) => {
    walk.forEach((a) => a.cancel());
    walk = [];
    el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    strips.forEach((img) => {
      if (frame < 0) walk.push(run.loop(img, w, CYCLE, F.walk));
      else img.style.transform = `translateX(${-frame * w}px)`;
    });
  };
  const squash = () => run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
  const land = (g) => { squash(); if (g.c.cap && o.puffs !== false) puff(run, x, y); };
  const jump = (x1, y1, lift) => {
    const dist = Math.hypot(x1 - x, y1 - y);
    pose(F.jump, Math.sign(x1 - x) || d);
    const p = run.move(el, arc(x, y, x1, y1, lift), Math.min(1400, 420 + dist * 0.7));
    x = x1; y = y1;
    return p;
  };
  // Walk to x1 on leg g: footprints in its cap, pick-ups on the way.
  const walkTo = (g, x1) => {
    pose(-1, d);
    const ms = (Math.abs(x1 - x) / SPEED) * 1000, x0 = x, step = CYCLE / 2;
    if (g.c.cap && o.footprints !== false) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!run.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    if (o.pickUp) for (const gf of run.gifts) {
      if (gf.card !== g.c.el || Math.abs(gf.top - g.c.top) > 2 || (gf.x - x0) * d < 0 || (x1 - gf.x) * d < 0) continue;
      run.later((Math.abs(gf.x - x0) / SPEED) * 1000, () => {
        if (run.halted || !run.gifts.has(gf)) return;
        run.fx(gf.el.sq, [{ transform: "scale(1)" }, { transform: "translateY(-10px) scale(1.4)" }], { duration: 200, fill: "forwards" });
        run.vanish(gf, 200);
      });
    }
    const p = run.move(el, [at(x, y), at(x1, y)], ms);
    x = x1;
    return p;
  };
  // Slip on ice: steps stop, arms out, slide on with a wobble, recover.
  const slip = async () => {
    pose(F.slip, d);
    run.fx(el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
    const ok = await run.move(el, [at(x, y), at(x + d * 38, y)], 650, "cubic-bezier(.2,.7,.3,1)");
    x += d * 38;
    return ok && run.sleep(200);
  };
  // Only cards with room for all of it (a tall rig needs more) under the line.
  const need = h - 2 + headroom(el), cards = DECOR.forPass(run.owner).filter((c) => c.room >= need);
  const legs = cards.length >= 2 ? route(cards, Math.ceil(w / 2) + 6, vw, vh, side, Math.random, o.start) : null;
  run.halted = false;
  run.tied = !!legs; // only the card pass ends on scroll; the bottom-edge walk ignores it
  el.dataset[legs ? "sfTied" : "sfFixed"] = "";
  const long = legs ? legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 ? i : -1)).filter((i) => i >= 0) : [];
  const slipLeg = look.slip && long.length ? long[Math.floor(Math.random() * long.length)] : -1; // once per pass
  try {
    let ok;
    if (legs) {
      ({ x0: x, y } = legs[0]);
      d = side;
      pose(F.jump, d);
      ok = await run.move(el, [at(x, -8), at(x, y)], Math.min(1000, 450 + y * 0.6), "cubic-bezier(.5,0,1,1)");
      if (ok) land(legs[0]);
      for (let i = 0; ok && !run.halted; ) {
        const g = legs[i];
        d = Math.sign(g.x1 - g.x0) || d;
        if (i === slipLeg) {
          ok = (await walkTo(g, x + (g.x1 - x) * 0.35)) && !run.halted && (await slip()) && !run.halted;
          if (ok) ok = await walkTo(g, g.x1);
        } else ok = await walkTo(g, g.x1);
        if (!ok || run.halted || ++i >= legs.length) break;
        ok = await jump(legs[i].x0, legs[i].y, 30 + Math.abs(legs[i].x0 - x) * 0.15);
        if (ok) land(legs[i]);
      }
      if (ok && !run.halted) ok = await jump(d > 0 ? vw + w : -w, y + 100, 90);
    } else {
      // Fallback: the bottom edge, in vw/vh (scrolling changes nothing).
      d = side;
      pose(-1, d);
      const bottom = (t) => { const u = d > 0 ? t : 1 - t; return { transform: `translate(calc(${u * 100}vw + ${(u - 1) * w}px),calc(100vh - ${h}px))` }; };
      ok = await run.move(el, [bottom(0), bottom(1)], Math.min(16000, ((vw + 2 * w) / SPEED) * 1000));
    }
    if (run.halted && !run.dead) {
      pose(F.jump, d);
      await run.move(el, hopOut(el), 350, "ease-out");
    }
  } finally {
    walk.forEach((a) => a.cancel());
    run.tied = false;
    el.remove();
  }
  return d;
}

// ---- several characters on the cards at once
// cast(run, tied, o) → C, the stage manager of a scene with several actors,
// with cardPass's rules: card-tied (data-sf-tied) or, without cards, fixed
// to the screen (data-sf-fixed); a scroll, resize or dialog (run.halt) ends
// it at once: every running move stops where it is and every actor hops
// out from the opacity it has (hopOut); footprints in snow caps, a puff on
// landing. Every call resolves false once halted or the window has ended.
// o: speed (px/s, 70), cycle (ms per walk cycle, 480), jump (the jump frame,
// 4), stand (a frame to stand in after a walk or a landing; none: the last
// pose stays), jumpMax (ms, 1400). Usually through castPass.
function cast(run, tied, o = {}) {
  const live = new Set(), JUMP = o.jump != null ? o.jump : 4, STAND = o.stand;
  const C = { halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight, tied };
  // An actor: a = { el, sp, w, h, x, y (its feet), d, … }; ao: speed, cycle,
  // n (walk frames, 4), jumpK (jump duration factor), who, dress(el, a).
  C.actor = (sp, name, ao = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], n: ao.n || 4, speed: ao.speed || o.speed || 70, cycle: ao.cycle || o.cycle || 480, jumpK: ao.jumpK || 1, who: ao.who, strips: [] };
    if (ao.dress) ao.dress(el, a);
    a.strips = el.querySelectorAll("img.st");
    C.actors.push(a);
    return a;
  };
  C.at = (a, x, y) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(y - a.h + 2)}px)` });
  // Animate (transform/opacity); true when finished, false if halted or the window ended.
  C.move = (el, kf, ms, easing = "linear", delay = 0) => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const an = run.fx(el, kf, { duration: Math.max(1, ms), delay, easing, fill: "both" });
    live.add(an);
    an.finished.then(() => {
      live.delete(an);
      if (C.halted || run.dead) return res(false);
      Object.assign(el.style, kf[kf.length - 1]);
      an.cancel();
      res(true);
    }, () => { live.delete(an); res(false); });
  });
  // A pause that a halt cuts short (the hopped-out actors go at once).
  C.wait = async (ms) => {
    const end = performance.now() + ms;
    for (;;) {
      if (C.halted || run.dead) return false;
      const left = end - performance.now();
      if (left <= 0) return true;
      if (!(await run.sleep(Math.min(left, 60)))) return false;
    }
  };
  // frame: -1 the walk cycle (frames 0…n-1), a number that frame, or
  // { from, n, ms } a cycle over frames from…from+n-1; dir: the facing.
  C.pose = (a, frame, dir = a.d) => {
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    const f = frame === -1 ? { from: 0, n: a.n, ms: a.cycle } : frame;
    a.strips.forEach((img) => {
      if (typeof f !== "object") { img.style.transform = `translateX(${-f * a.w}px)`; return; }
      const k = (i) => ({ transform: `translateX(${-i * a.w}px)` });
      img.style.transform = k(f.from).transform;
      a.walk.push(run.fx(img, [k(f.from), k(f.from + f.n)], { duration: f.ms, easing: `steps(${f.n})`, iterations: Infinity }));
    });
  };
  C.cycle = (a, from, n, ms, dir = a.d) => C.pose(a, n > 1 ? { from, n, ms } : from, dir);
  // Another sheet of the same size for the body (a hat comes off).
  C.swap = (a, sp) => { a.strips[0].src = sp.url; };
  C.place = (a, x, y, d = a.d) => { a.x = x; a.y = y; a.d = d; Object.assign(a.el.style, C.at(a, x, y)); };
  // Walk to x1 on leg g (footprints in its snow cap).
  C.walk = (a, g, x1, speed = a.speed) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / speed) * 1000, step = a.cycle / 2;
    if (ms < 30 && STAND != null) { C.pose(a, STAND, d); return Promise.resolve(!C.halted && !run.dead); }
    C.pose(a, -1, d);
    if (g && g.c && g.c.cap) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!C.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms).then((ok) => { if (ok && STAND != null) C.pose(a, STAND, d); return ok; });
  };
  C.jump = (a, x1, y1, lift, frame = JUMP, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, frame, Math.sign(x1 - x0) || a.d);
    const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return C.at(a, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t)); });
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(o.jumpMax || 1400, 420 + dist * 0.7) * a.jumpK);
  };
  C.land = (a, g) => {
    run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (g && g.c && g.c.cap) puff(run, a.x, a.y);
    if (STAND != null) C.pose(a, STAND);
  };
  // Drop in at x on leg g (from under the weather strip, fading in).
  C.drop = async (a, g, x, d) => {
    C.place(a, x, g.y, d);
    C.pose(a, JUMP, d);
    const ok = await C.move(a.el, [C.at(a, x, -8), C.at(a, x, g.y)], Math.min(1000, 450 + g.y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) C.land(a, g);
    return ok;
  };
  C.exit = (a, d = a.d) => C.jump(a, d > 0 ? C.vw + a.w : -a.w, a.y + 100, 90);
  // Without cards: walk along the bottom edge of the screen, in d, in ms.
  C.stroll = (a, d, ms) => {
    const at = (u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
    C.pose(a, -1, d);
    return C.move(a.el, [at(d > 0 ? 0 : 1), at(d > 0 ? 1 : 0)], ms);
  };
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    for (const an of live) { try { an.commitStyles(); } catch (e) { /* not rendered */ } an.cancel(); }
    live.clear();
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {})));
  };
  // run.halt() (scroll, resize, dialog) only flags run.halted: look every 40 ms.
  C.watch = async () => {
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
// A scene of several actors on the cards: the route from o.side (1 from the
// left) over the platforms (o.cards), o.pad px in from the card ends (26),
// or o.legs as given; script(C, legs, cards), legs null without two usable
// cards (the actors are then fixed to the screen). The actors are removed
// when it ends (after their hop-out). → true if it played to the end.
async function castPass(run, o, script) {
  const cards = o.cards || DECOR.forPass(run.owner);
  const legs = o.legs !== undefined ? o.legs : route(cards, o.pad || 26, innerWidth, innerHeight, o.side || 1);
  const C = cast(run, !!legs, o);
  run.halted = false;
  run.tied = !!legs;
  if (legs) C.watch();
  try {
    await script(C, legs, cards);
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}

// The path lowered as a whole just enough that a sprite h px tall (tilted,
// with o.w) passes FLY_GAP px under the strip; high: the path as given.
const FLY_GAP = 4;
function clearPath(run, path, h, high = false, o = {}) {
  if (high || path.cleared != null) return path;
  const z = keepClear(run.owner), vh = innerHeight || 1, vw = innerWidth || 1, e = 0.01;
  const tilt = (t) => {
    if (!o.w) return 0;
    if (o.slope) return Math.atan(o.slope(t));
    const a = path(Math.max(0, t - e)), b = path(Math.min(1, t + e));
    return Math.atan(((b.yv - a.yv) * vh) / (((b.u - a.u) * vw) || 1e-6));
  };
  let s = -Infinity;
  for (let i = 0; i <= 48; i++) {
    const t = i / 48, r = tilt(t), half = (h * Math.cos(r) + (o.w || 0) * Math.abs(Math.sin(r))) / 2;
    s = Math.max(s, ((z.y + FLY_GAP + half) / vh) * 100 - path(t).yv);
  }
  if (!(s > 0)) return Object.assign((t) => path(t), { cleared: 0 });
  return Object.assign((t) => { const q = path(t); return { ...q, yv: q.yv + s }; }, { cleared: s });
}

// The default flyby path, a gentle arc: t → { u (0 off left … 1 off right), yv }.
const ARC = (d) => (t) => ({ u: d > 0 ? t : 1 - t, yv: 16 + 5 * (1 - t) - 4 * Math.sin(t * Math.PI) });
const ARC_SLOPE = (aspect) => (t) => ((-5 - 4 * Math.PI * Math.cos(t * Math.PI)) * aspect) / 100;

// A pass fixed to the screen along path (vw/vh, so scrolling changes
// nothing), tilted with it. → true if it flew the whole way.
async function flyby(run, o) {
  const sp = o.sprite, { w, h } = sp, d = o.dir || 1, el = run.actor(sp, o.name);
  el.dataset.sfFixed = "";
  if (d < 0) el.fl.style.transform = "scaleX(-1)";
  if (o.glow) run.glow(el.fl, o.glow.size, o.glow.x, o.glow.y != null ? o.glow.y : h / 2);
  const cycle = (o.frames || 1) > 1 ? run.loop(el.querySelector("img.st"), w, o.frameMs || 300, o.frames) : null;
  const aspect = innerHeight / innerWidth; // only for the tilt
  const path0 = o.path || ARC(d);
  const slope = o.slope || (o.path ? (t) => { const e = 0.01, a = path0(Math.max(0, t - e)), b = path0(Math.min(1, t + e)); return ((b.yv - a.yv) * aspect) / ((b.u - a.u) * 100 || 1e-6) * d; } : ARC_SLOPE(aspect));
  const path = clearPath(run, path0, h, o.high, { w, slope }); // under the weather strip (the shape, so the slope, kept)
  const kf = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, { u, yv } = path(t);
    const deg = ((Math.atan(slope(t)) * 180) / Math.PI) * d;
    return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(${yv.toFixed(2)}vh - ${h / 2}px)) rotate(${deg.toFixed(1)}deg)` };
  });
  const ms = o.ms || 2500 + Math.random() * 1000, t0 = performance.now();
  if (o.drop && run.calm()) dropOnCards(run, { ...o.drop, d, w, h, path, ms });
  let flying = true;
  const flight = run.move(el, kf, ms).then((ok) => { flying = false; return ok; });
  const rear = d > 0 ? (o.trail && o.trail.rear) || 6 : w - ((o.trail && o.trail.rear) || 6);
  while (o.trail && flying) {
    const t = (performance.now() - t0) / ms;
    if (t > 0.97) break;
    const { u, yv } = path(t), p = document.createElement("div");
    p.className = "pt";
    p.style.background = o.trail.colour || "#ffffff";
    run.stage.appendChild(p);
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w + rear + (Math.random() - 0.5) * 6)}px),calc(${yv.toFixed(2)}vh + ${Math.round(h / 2 - 5 + (Math.random() - 0.5) * 6)}px))`;
    run.fx(p, [{ transform: `${base} translate(0,0) scale(1)`, opacity: 1 }, { transform: `${base} translate(${-d * (4 + Math.random() * 10)}px,${10 + Math.random() * 10}px) scale(.4)`, opacity: 0 }],
      { duration: 650 + Math.random() * 300, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    if (!(await run.sleep(55))) break;
  }
  const ok = await flight;
  if (cycle) cycle.cancel();
  el.remove(); // the window's overlay lives on: take the flyer out
  return ok;
}

// 1–3 things fall from a flyby onto card tops below its path, sit 8 s and
// fade (flyby fills o.d…ms); card-tied: a scroll fades them for good.
function dropOnCards(run, o) {
  const { d, w, h, path, ms } = o, vw = innerWidth, vh = innerHeight, gen = run.giftGen, n = o.n || 1 + Math.floor(Math.random() * 3);
  const cards = DECOR.forPass(run.owner), plan = [];
  const yAt = (t) => (path(t).yv * vh) / 100 + h / 2 - 6; // under the flyer, px
  const tAt = (X) => { const u = (X - w / 2 + w) / (vw + w); return d > 0 ? u : 1 - u; }; // flyer centre over X
  if (cards.length >= 2) {
    for (const c of cards.slice().sort(() => Math.random() - 0.5)) {
      if (plan.length >= n || c.r - c.l < 40) continue;
      const X = c.l + 14 + Math.random() * (c.r - c.l - 28), t = tAt(X);
      if (t > 0.06 && t < 0.94 && c.top > yAt(t) + 30 && !plan.some((p) => Math.abs(p.t - t) < 0.08)) plan.push({ t, X, c });
    }
  } else for (let i = 0; i < n; i++) { const t = 0.2 + Math.random() * 0.6, u = d > 0 ? t : 1 - t; plan.push({ t, X: u * vw + (u - 1) * w + w / 2, c: null }); }
  for (const { t, X, c } of plan) run.later(t * ms, () => {
    if (gen !== run.giftGen) return; // a scroll came first: positions are stale
    const sp = o.sprites[Math.floor(Math.random() * o.sprites.length)], el = run.actor(sp, o.name || "drop");
    el.dataset.sfTied = "";
    const y0 = yAt(t), land = c ? c.top - (c.cap ? 2 : 0) : vh + sp.h + 10;
    const at = (y) => ({ transform: `translate(${Math.round(X - sp.w / 2)}px,${Math.round(y - sp.h + 2)}px)` });
    const g = { el, card: c && c.el, x: X, top: c && c.top };
    run.gifts.add(g);
    run.fx(el, [at(y0), at(land)], { duration: 350 + Math.sqrt(Math.max(1, land - y0)) * 30, easing: "cubic-bezier(.55,0,1,.45)", fill: "forwards" }).finished.then(() => {
      if (!run.gifts.has(g)) return;
      if (!c) { run.gifts.delete(g); el.remove(); return; }
      run.fx(el.sq, [{ transform: "translateY(0) scale(1.2,.8)" }, { transform: "translateY(-7px) scale(.95,1.05)", offset: 0.4 }, { transform: "translateY(0) scale(1,1)" }], { duration: 380, easing: "ease-out" });
      if (c.cap) { puff(run, X, land); CAPS.dent(c, X); }
      run.later(8000, () => run.vanish(g, 400));
    }, () => {});
  });
}
const TOOLKIT = { byTop, upperCards, keepChoice, ownCard, pickCard, boxesOf, firstBox, frameHtml, frameEl, setFrame, imgHtml, wearFrame, glowHtml, rise, cardSpots, spotFrame, puff, breath, breather, LOOKS, actorAt, actorNamed, follow, cardPass, hopOut, cast, castPass, flyby, ARC, clearPath, dropOnCards, paint, lazyArt, fr, blank, stamp, dots, mirror, padTo, snowTop, PAL, UMBRELLA, sharedArt };
