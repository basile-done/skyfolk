// ---------------------------------------------------------------- season toolkit
// Reusable pieces for seasons; dev/SEASONS.md ("The toolkit") documents each
// contract and its options.

// A burst of particles at x, y (viewport px), held where its rise (up to
// PUFF_RISE px) stays out of the keep-clear zone. o.fixed: from something
// fixed to the screen (the bottom-edge stroll): the particles are too
// (data-sf-fixed), not held above a lower strip's floor.
const PUFF_RISE = 16;
// A particle on the stage: data-sf-fixed when its source is fixed to the screen.
function particle(fixed) {
  const p = document.createElement("div");
  p.className = "pt";
  if (fixed) p.dataset.sfFixed = "";
  return p;
}
function puff(run, x, y, o = {}) {
  const parent = o.parent || run.stage, n = o.n || 7, spread = o.spread || 32, ms = o.ms || 420;
  y = Math.max(y, KEEP.y + PUFF_RISE);
  if (!o.fixed) y = Math.min(y, KEEP.floor);
  for (let i = 0; i < n; i++) {
    const p = particle(o.fixed);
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
// the way it faces) and from its top; several mouths take turns. o.fx: what
// comes out instead of a breath (sweat). Only while the actor is shown; an
// actor fixed to the screen puts out fixed particles (o.fixed of puff).
function breather(run, mouths, o = {}) {
  const list = typeof mouths[0] === "number" ? [mouths] : mouths, fx = o.fx || breath;
  let next = 0, i = 0;
  return (pos, el) => {
    const now = performance.now();
    if (now < next || (el && +getComputedStyle(el).opacity < 0.5)) return;
    next = now + (o.every || 1100) + Math.random() * 600;
    const m = list[i++ % list.length];
    fx(run, pos.x + pos.d * m[0], pos.top + m[1], el && "sfFixed" in el.dataset ? { ...o.puff, fixed: true } : o.puff);
  };
}
// A drop of sweat in the heat: two small drops from the brow at x, y
// (viewport px) that fall a little and fade. o: n, parent, fixed (as puff's).
function sweat(run, x, y, o = {}) {
  const parent = o.parent || run.stage, n = o.n || 2;
  y = Math.max(y, KEEP.y + 2);
  if (!o.fixed) y = Math.min(y, KEEP.floor);
  for (let i = 0; i < n; i++) {
    const p = particle(o.fixed);
    p.style.background = "#9ad0ff";
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * 8, base = `translate(${Math.round(x - 1)}px,${Math.round(y)}px)`;
    run.fx(p, [{ transform: `${base} translate(0,0)`, opacity: 0.95 }, { transform: `${base} translate(${dx}px,${8 + Math.random() * 6}px)`, opacity: 0 }],
      { duration: 620 + Math.random() * 200, delay: i * 140, easing: "ease-in", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// Weather looks, the same for every character, in every weather (every
// family, band and time of day: docs/DECISIONS.md, "A deliberate look in
// every weather"). acc: umbrella (rain, storm) > snow on the head > shades (hot);
// hurry: storm and exceptional weather; glow: night and fog; slip: ice
// (freezing without snow); trail: snow and night; sweat: the hot band when
// it is dry (no shades on: a drop from the brow now and then); breath: the
// freezing band (a puff from the mouth, for a character that says where).
const LOOKS = {
  of(ctx) {
    const f = ctx.family, wet = f === "rain" || f === "storm";
    return {
      acc: wet ? "umbrella" : f === "snow" ? "snow" : ctx.band === "hot" ? "shades" : null,
      hurry: f === "storm" || f === "exceptional",
      glow: ctx.phase === "night" || f === "fog",
      slip: ctx.band === "freezing" && f !== "snow",
      trail: f === "snow" || ctx.phase === "night",
      sweat: ctx.band === "hot" && !wet && f !== "snow",
      breath: ctx.band === "freezing",
    };
  },
  HURRY: 1.5,
  // Put the look on an actor (at most one accessory, only what it has). o:
  // umbrella [x, y] (its top-left; the shaft ends in the hand), strips {
  // snow, shades } (overlays on the body's frame grid), glow (size), brow
  // [dx, dy] (where sweat starts: px from the centre towards the way it
  // faces, from the top; default a little ahead of the centre, a fifth
  // down), sweat: false (the show has its own look for the heat), mouth
  // [dx, dy] (the same way: breath in the freezing band; none without it).
  dress(run, el, look, o = {}) {
    let acc = null;
    if (look.acc === "umbrella") { if (o.umbrella) { run.wear(el, sharedArt().umbrella, o.umbrella[0], o.umbrella[1], "umbrella"); acc = "umbrella"; } }
    else if (look.acc && o.strips && o.strips[look.acc]) { run.wear(el, o.strips[look.acc], null, null, look.acc); acc = look.acc; }
    const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
    if (look.glow && o.glow) run.glow(el, o.glow, w / 2, h / 2);
    if (look.sweat && acc !== "shades" && o.sweat !== false) follow(run, el, breather(run, o.brow || [Math.round(w / 6), Math.round(h / 5)], { every: 1400, fx: sweat }), 150);
    if (look.breath && o.mouth) follow(run, el, breather(run, o.mouth, { every: 1300 }), 150);
  },
};

// ---- picking cards (as DECOR.forPass gives them)
// Top rows first (tops within 8 px are one row), then left to right.
const byTop = (cards, ok = () => true) => cards.filter(ok).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
// At least minW wide, top in the upper `below` of the screen.
const upperCards = (cards, minW = 90, below = 0.85) => byTop(cards, (c) => c.width >= minW && c.top < innerHeight * below);
// The chosen cards (a Set of elements) still measured, topped up to max.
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
// A card for a scene need px wide; o: avoid, own, room (px free above it,
// under the keep-clear line: card.room as measured), tall, rnd.
function pickCard(cards, need, o = {}) {
  const avoid = o.avoid || [], own = o.own || null, rnd = o.rnd || Math.random;
  let ob = own && o.tall && cards.find((c) => c.el === own);
  if (own && o.tall && !ob && own.getBoundingClientRect) { const b = own.getBoundingClientRect(); ob = { top: b.top, height: b.height, l: b.left, r: b.right }; }
  const under = (c) => ob && c.top >= ob.top && c.top - (ob.top + (ob.height || 0)) < o.tall && c.l < ob.r && c.r > ob.l;
  const fit = byTop(cards, (c) => c.width >= need && !avoid.includes(c.el) && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75);
  const roomOf = (c) => (c.room != null ? c.room : c.top - KEEP.y);
  const best = fit.filter((c) => !under(c) && (!o.room || roomOf(c) >= o.room));
  const list = best.length ? best : fit;
  return list.length ? list[Math.floor(rnd() * Math.min(4, list.length))] : null;
}
// A decoration's boxes (none once gone), its first box.
const boxesOf = (d) => (d && !d.dead ? [...d.boxes.values()] : []);
const firstBox = (d) => boxesOf(d)[0] || null;

// Each footstep of a walk on card c (x0 → x1 in ms, one every step ms,
// facing d) until halted(): a dent in its snow cap (dent: false, none) and a
// tiny splash where it lands in a puddle.
function footsteps(run, c, x0, x1, ms, step, d, halted, dent = true) {
  if (!c || !((c.cap && dent) || c.puddles)) return;
  for (let t = step / 2; t < ms; t += step) run.later(t, () => {
    if (halted()) return;
    const x = x0 + ((x1 - x0) * t) / ms - d * 3;
    if (dent) CAPS.dent(c, x);
    PUDDLES.splash(run, c, x);
  });
}

// ---- pictures: whole pixels, pixelated (never soft)
const PIXEL_IMG = "position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated";
// Frame f as a box at (x, y) holding its window; o: cls, attrs, flip, foot, style.
function frameHtml(sp, f = 0, x = 0, y = 0, o = {}) {
  return `<div${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;${o.foot ? "transform-origin:50% 100%;" : ""}${o.style || ""}">`
    + `<div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%${o.flip ? ";transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};transform:translateX(${-f * sp.w}px)"></div></div>`;
}
function frameEl(sp, f, x, y, o) {
  const t = document.createElement("template");
  t.innerHTML = frameHtml(sp, f, x, y, o);
  return t.content.firstChild;
}
// Show frame f in a frameHtml box.
function setFrame(el, sp, f) {
  const img = el && el.querySelector("img");
  if (img) img.style.transform = `translateX(${-f * sp.w}px)`;
}
// The whole sheet as an <img> at (x, y); o: cls, attrs, style.
const imgHtml = (sp, x = 0, y = 0, o = {}) => `<img alt=""${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};left:${Math.round(x)}px;top:${Math.round(y)}px;${o.style || ""}">`;
// A frame window pinned on an actor (data-look=look). → the box.
function wearFrame(el, sp, x, y, look = "", f = 0) {
  el.fl.insertAdjacentHTML("beforeend", frameHtml(sp, f, x, y, { attrs: `data-look="${look}"` }));
  return el.fl.lastElementChild;
}
// A glow centred at (x, y) (bg: another gradient).
const glowHtml = (size, x, y, bg) => `<div class="glow" style="width:${size}px;height:${size}px;left:${Math.round(x - size / 2)}px;top:${Math.round(y - size / 2)}px${bg ? `;background:${bg}` : ""}"></div>`;
// A picture floating up from (x, y) and fading; o: dx, up, ms, delay, cls.
function rise(run, parent, sp, x, y, o = {}) {
  const el = frameEl(sp, 0, x - sp.w / 2, y - sp.h, { cls: o.cls });
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}

// Little pictures standing on cards: list [{ el, frac, frame }]; o: h,
// sprite(box), sink, drawn. Each draw notes cx, top, x0, y0 on its spot.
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
// Frame f for one spot (kept for redraws). → its box or null.
function spotFrame(d, s, f) {
  s.frame = f;
  const box = d && !d.dead && d.boxes.get(s.el), el = box && box.el.firstChild;
  if (!el) return null;
  setFrame(el, { w: parseFloat(el.style.width) }, f);
  return el;
}

// ---- following an actor
// Where an actor is now (its running transform): { x, y (feet), left, top,
// w, h, d }, or null off the stage (-999 before it is placed).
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
// window lives; it stops when el's pass is halted (hopping out; an actor
// fixed to the screen goes on). Resolves when it stops.
async function follow(run, el, tick, every = 100) {
  while (el && el.isConnected && !run.dead) {
    if (run.halted && !("sfFixed" in el.dataset)) return;
    const pos = actorAt(el);
    if (pos) tick(pos, el);
    if (!(await run.sleep(every))) return;
  }
}

// Followers [{ el, lag }] replaying a leader's trail lag ms later: place,
// facing and opacity (never more opaque than the leader was there). Card-tied
// like it, until the last is done. o: pose(f, m), tick(f, pos). → true if
// they walked it all.
const TRAIL_TICK = 60; // ms between a follower's points (each move lasts no longer)
async function followTrail(run, lead, list, o = {}) {
  if (!lead) { list.forEach((f) => f.el.remove()); return false; }
  const tied = "sfTied" in lead.dataset, t0 = performance.now(), trail = [];
  for (const f of list) {
    for (const k of ["sfTied", "sfFixed"]) if (k in lead.dataset) f.el.dataset[k] = "";
    Object.assign(f, { w: parseFloat(f.el.style.width), h: parseFloat(f.el.style.height), at: null, op: 0, a: null, q: null, last: -1e9 });
  }
  const place = (f, p) => {
    const to = `translate(${Math.round(p.x - f.w / 2)}px,${Math.round(p.y - f.h + 2)}px)`;
    if (f.a) f.a.cancel();
    f.a = run.fx(f.el, [{ transform: f.at || to, opacity: f.op }, { transform: to, opacity: p.op }], { duration: f.at ? TRAIL_TICK : 1, fill: "forwards" });
    f.at = to;
    f.op = p.op;
  };
  // card-tied until the last one is done (the leader's pass lets go when it leaves)
  if (tied) run.holds = (run.holds || 0) + 1;
  let ok = false;
  try {
    while (!run.dead && !run.halted) {
      const now = performance.now() - t0, on = lead.isConnected, q = on && actorAt(lead);
      if (q && q.x > -500) trail.push({ t: now, x: q.x, y: q.y, d: q.d, op: +getComputedStyle(lead).opacity });
      const end = trail.length ? trail[trail.length - 1].t + 150 : 0;
      let walking = false;
      for (const f of list) {
        const tt = now - f.lag;
        if (on || tt < end) walking = true;
        let i = trail.length - 1;
        while (i > 0 && trail[i].t > tt) i--;
        const p = trail[i];
        if (!p || p.t > tt || p === f.q) continue;
        const prev = f.q || p;
        f.el.fl.style.transform = p.d < 0 ? "scaleX(-1)" : "";
        if (o.pose) o.pose(f, { x: p.x, y: p.y, d: p.d, op: p.op, dx: p.x - prev.x, dy: p.y - prev.y, first: !f.q });
        place(f, p);
        f.q = p;
        if (o.tick && now - f.last > 95) { f.last = now; o.tick(f, { x: p.x, y: p.y, left: p.x - f.w / 2, top: p.y - f.h + 2, w: f.w, h: f.h, d: p.d }); }
      }
      if (!walking) { ok = true; break; }
      if (!(await run.sleep(TRAIL_TICK))) break;
    }
    return ok;
  } finally {
    if (tied) run.holds--;
    for (const f of list) {
      if (f.a) f.a.cancel();
      if (run.dead || !f.op) { f.el.remove(); continue; }
      run.fx(f.el, [{ transform: f.at, opacity: f.op }, { transform: f.at, opacity: 0 }], { duration: 200, fill: "forwards" }).finished.then(() => f.el.remove(), () => f.el.remove());
    }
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
  run.halted = false; // before dress: a follow() it starts sees this pass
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
    footsteps(run, g.c, x0, x1, ms, step, d, () => run.halted, o.footprints !== false);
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
  // Only platforms (DECOR.forPass: never stand-ins) with room for all of it
  // (a tall rig needs more) under the line.
  const need = h - 2 + headroom(el), cards = DECOR.forPass(run.owner).filter((c) => c.room >= need);
  const legs = cards.length >= 2 ? route(cards, Math.ceil(w / 2) + 6, vw, vh, side, Math.random, o.start) : null;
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
// on cardPass's rules (a halt hops them all out at once); its calls resolve
// false once halted. o: speed, cycle, jump, stand, jumpMax, halt. See castPass.
function cast(run, tied, o = {}) {
  const live = new Set(), JUMP = o.jump != null ? o.jump : 4, STAND = o.stand;
  const C = { halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight, tied };
  // a = { el, sp, w, h, x, y (feet), d, … }; ao: speed, cycle, n, jumpK, who, dress.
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
      const end = an.effect.getKeyframes().pop(); // as the run kept them clear of the zone
      for (const k of ["transform", "opacity"]) if (end[k] != null) el.style[k] = end[k];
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
  // frame: -1 walk cycle, a frame, or { from, n, ms }; dir: the facing.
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
    if (g) footsteps(run, g.c, x0, x1, ms, step, d, () => C.halted);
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
    if (C.halted || run.dead) return false;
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
  // A halt: every move stops where it is (the scene's own, and whatever
  // else animates an actor itself: a path of the show's own), o.halt(C) (a
  // pose for the hop-out, things in the air removed), then every actor hops out.
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    const stop = (an) => { try { an.commitStyles(); } catch (e) { /* not rendered */ } an.cancel(); };
    for (const an of live) stop(an);
    live.clear();
    for (const a of C.actors) if (a.el.isConnected) a.el.getAnimations().forEach(stop);
    if (o.halt) safely(() => o.halt(C));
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
// A scene of several actors: script(C, legs, cards) on a route from o.side
// (o.cards, o.pad) or o.legs; legs null without cards. → true if it ended.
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
// with o.w) passes FLY_GAP px under the strip, the visible part of its glow
// too (o.glow: { size, y }, as flyby takes it); high: the path as given. When
// the shows play above a lower strip, the path also keeps FLY_GAP +
// FLY_TRAIL px (room for a trail) above the strip, raised if needed; where
// both cannot hold, the strip wins.
const FLY_GAP = 4, FLY_TRAIL = 20;
function clearPath(run, path, h, high = false, o = {}) {
  if (high || path.cleared != null) return path;
  const z = keepClear(run.owner), vh = innerHeight || 1, vw = innerWidth || 1, e = 0.01;
  const under = z.under != null && z.under < Infinity ? z.under : null;
  if (o.glow) h = Math.max(h, 2 * (Math.abs((o.glow.y != null ? o.glow.y : h / 2) - h / 2) + o.glow.size * GLOW_R * GLOW_PULSE));
  const tilt = (t) => {
    if (!o.w) return 0;
    if (o.slope) return Math.atan(o.slope(t));
    const a = path(Math.max(0, t - e)), b = path(Math.min(1, t + e));
    return Math.atan(((b.yv - a.yv) * vh) / (((b.u - a.u) * vw) || 1e-6));
  };
  let s = -Infinity, up = Infinity;
  for (let i = 0; i <= 48; i++) {
    const t = i / 48, r = tilt(t), half = (h * Math.cos(r) + (o.w || 0) * Math.abs(Math.sin(r))) / 2, yv = path(t).yv;
    s = Math.max(s, ((z.y + FLY_GAP + half) / vh) * 100 - yv);
    if (under != null) up = Math.min(up, ((under - FLY_GAP - FLY_TRAIL - half) / vh) * 100 - yv);
  }
  if (up < s) s = up; // no room for both: keep the strip clear
  else if (!(s > 0)) s = up < 0 ? up : 0;
  if (!s) return Object.assign((t) => path(t), { cleared: 0 });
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
  const path = clearPath(run, path0, h, o.high, { w, slope, glow: o.glow }); // under the weather strip (the shape, so the slope, kept)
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

// ---- fireflies: one picture for every show's fireflies (FIREFLY,
// core/20-art.js): a small bug with a quiet outline, a lamp of a few pixels
// and a soft halo with a faint darker shade, so it reads on a white card and
// on the night sky alike. Its lamp comes up and dies away over FIREFLY_RAMP
// ms or more each way, never quite out; it never blinks. While the lamp is
// down the bug itself is dimmer (FIREFLY_DIM), so it does not sit on a
// card's text as a dark speck.
const FIREFLY_RAMP = 2000, FIREFLY_LOW = 0.1, FIREFLY_DIM = 0.5, FIREFLY_HALO = 26, FIREFLY_MAX = 10, FIREFLY_MAX_PHONE = 6;
const FIREFLY_GLOW = "radial-gradient(circle,rgba(226,255,110,.85) 0%,rgba(200,240,80,.38) 30%,rgba(70,90,20,.22) 55%,rgba(70,90,20,0) 72%)";
const FIREFLY_AT = [4, 5]; // the abdomen's centre in the 14 × 8 px picture (facing right): the halo's
// The slow cycle of one lamp: up over 2.0–2.8 s, held 0.6–1.4 s, down over
// 2.4–3.4 s, dark for 1.5–4 s. → { keyframes (opacity), duration (ms) }
function lampCycle(rnd = Math.random) {
  const ms = (lo, hi) => lo + Math.round((hi - lo) * rnd());
  const up = ms(FIREFLY_RAMP, 2800), hold = ms(600, 1400), down = ms(2400, 3400), dark = ms(1500, 4000), all = up + hold + down + dark;
  const e = "ease-in-out";
  return { duration: all, keyframes: [
    { opacity: FIREFLY_LOW, offset: 0, easing: e }, { opacity: 1, offset: up / all }, { opacity: 1, offset: (up + hold) / all, easing: e },
    { opacity: FIREFLY_LOW, offset: (up + hold + down) / all }, { opacity: FIREFLY_LOW, offset: 1 },
  ] };
}
// The bug's own opacity for a lamp's keyframes: FIREFLY_DIM while it is dark, 1 while it is lit.
const bodyOf = (kf) => kf.map((k) => ({ ...k, opacity: +(FIREFLY_DIM + ((1 - FIREFLY_DIM) * (k.opacity - FIREFLY_LOW)) / (1 - FIREFLY_LOW)).toFixed(4) }));
// Start (or start again) a firefly's lamp cycle at `at` (0…1 of it; random).
function lampStart(run, el, at = Math.random()) {
  const c = lampCycle(), o = { duration: c.duration, iterations: Infinity, delay: -at * c.duration };
  el.cycle = [...el.lamp.map((l) => run.fx(l, c.keyframes, o)), run.fx(el.body, bodyOf(c.keyframes), o)];
}
// Hold the lamp where it is now (no jump) and stop its cycle (for a firefly
// that is gone too: its animations end).
function lampHold(el) {
  for (const a of el.cycle || []) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
  el.cycle = [];
}
// One firefly (14 × 8 px; its halo reaches 13 px from the abdomen). o: parent
// (the stage), name ("firefly": data-sf-actor; null: none, data-firefly
// instead, for one inside a decoration), fixed (data-sf-fixed), flip (faces
// left), cycle: false (the caller drives the lamp: lampGlow). → the element;
// el.lamp: its two lamp layers (halo, lamp), el.body: the bug, el.cycle:
// their animations. The run's fireflies no longer on the page (a decoration
// redrawn) have their lamps stopped here, so their animations end.
function firefly(run, o = {}) {
  const S = sharedArt(), sp = S.firefly, parent = o.parent || run.stage, name = o.name === undefined ? "firefly" : o.name;
  const all = run.flies || (run.flies = new Set());
  for (const f of all) if (!f.isConnected) { lampHold(f); all.delete(f); }
  const el = document.createElement("div"), hx = FIREFLY_AT[0] - FIREFLY_HALO / 2, hy = FIREFLY_AT[1] - FIREFLY_HALO / 2;
  if (parent === run.stage) el.className = "a";
  if (name) el.dataset.sfActor = name;
  else el.dataset.firefly = "";
  if (o.fixed) el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<div style="position:absolute;inset:0${o.flip ? ";transform:scaleX(-1)" : ""}">`
    + `<div style="position:absolute;left:${hx}px;top:${hy}px;width:${FIREFLY_HALO}px;height:${FIREFLY_HALO}px;border-radius:50%;opacity:${FIREFLY_LOW};background:${FIREFLY_GLOW}"></div>`
    + `${imgHtml(sp, 0, 0, { style: `opacity:${FIREFLY_DIM}` })}${imgHtml(S.fireflyLamp, 0, 0, { style: `opacity:${FIREFLY_LOW}` })}</div>`;
  const w = el.firstChild;
  el.lamp = [w.children[0], w.children[2]];
  el.body = w.children[1];
  el.cycle = [];
  parent.appendChild(el);
  all.add(el);
  if (o.cycle !== false) lampStart(run, el);
  return el;
}
// One slow glow of a firefly's lamp: up from where it is (o.up 2000 ms), held
// (o.hold 1000), down to dark (o.down 2400); ramps shorter than FIREFLY_RAMP
// are raised to it. Its own cycle, if it runs, is held for the glow and
// starts again from dark after it. → Promise (true when it glowed).
function lampGlow(run, el, o = {}) {
  const up = Math.max(FIREFLY_RAMP, o.up != null ? o.up : 2000), hold = Math.max(0, o.hold != null ? o.hold : 1000), down = Math.max(FIREFLY_RAMP, o.down != null ? o.down : 2400);
  const all = up + hold + down, cycled = el.cycle && el.cycle.length > 0, e = "ease-in-out";
  lampHold(el);
  const from = Math.max(FIREFLY_LOW, Math.min(1, +el.lamp[0].style.opacity || FIREFLY_LOW));
  const kf = [{ opacity: from, offset: 0, easing: e }, { opacity: 1, offset: up / all }, { opacity: 1, offset: (up + hold) / all, easing: e }, { opacity: FIREFLY_LOW, offset: 1 }];
  const an = [...el.lamp.map((l) => run.fx(l, kf, { duration: all, fill: "forwards" })), run.fx(el.body, bodyOf(kf), { duration: all, fill: "forwards" })];
  return an[0].finished.then(() => {
    el.lamp.forEach((l) => { l.style.opacity = String(FIREFLY_LOW); });
    el.body.style.opacity = String(FIREFLY_DIM);
    an.forEach((a) => a.cancel());
    if (cycled && el.isConnected && !run.dead) lampStart(run, el, 0);
    return !run.dead;
  }, () => false);
}
// The band a swarm drifts in, in vh: [lo, hi] for the top of a firefly, clear
// of the weather strip by its halo's reach and a gap (z: keepClear()), or
// null when less than 8 vh is left. band: [26, 94] (vh) where the strip is at
// the top; when the shows play above a lower strip, from the top bar's line
// down to the strip.
function swarmBand(z, vh, band = [26, 94]) {
  const low = z.under != null && z.under < Infinity, px = (y) => (y / (vh || 1)) * 100;
  const lo = low ? px(z.bottom + 20) : Math.max(band[0], px(z.bottom + 20)), hi = low ? Math.min(band[1], px(z.under - 24)) : band[1];
  return hi - lo >= 8 ? [lo, hi] : null;
}
// A closed wandering loop of 12 points around a home (at most ±9 vw, ±7 vh),
// inside the band and 4–96 vw, flown at an even pace (linear timing): an
// ellipse or a figure of eight, no two points in a row the same. → [[u, v], …]
function swarmPath(band, rnd = Math.random) {
  const ax = 5 + rnd() * 4, ay = Math.min(4 + rnd() * 3, ((band[1] - band[0]) / 2) * 0.9), k = rnd() < 0.5 ? 1 : 2, ph = rnd() * 2 * Math.PI, dir = rnd() < 0.5 ? 1 : -1;
  const home = [4 + ax + rnd() * (92 - 2 * ax), band[0] + ay + rnd() * (band[1] - band[0] - 2 * ay)];
  return Array.from({ length: 12 }, (_, i) => {
    const t = (dir * 2 * Math.PI * i) / 12;
    return [home[0] + ax * Math.cos(t + ph), home[1] + ay * Math.sin(k * t + ph)];
  });
}
// Is a swarm of the run on screen, or still fading out?
const fireflyLit = (run) => (run.swarm || []).some((el) => el.isConnected) || !!(run.swarmOut && run.swarmOut.size);
// The window's swarm, fixed to the screen, brought to n fireflies (at most
// FIREFLY_MAX, FIREFLY_MAX_PHONE on a screen narrower than 600 px): new ones
// fade in one after another (700 ms apart, 2 s each); surplus ones, and those
// whose band no longer fits the strip where it is now, fade out (2 s) and are
// removed. While the swarm is up it looks again every 1.5 s when nothing
// scrolls (a resize, a strip that moved) and refills it. o: band (vh, see
// swarmBand), name ("firefly"). Kept on the run (run.swarm), so every
// sequence can call it; the window's end fades it out (ShowRun.finish).
// → the elements.
function fireflySwarm(run, n, o = {}) {
  const band = swarmBand(keepClear(run.owner), innerHeight, o.band), moved = (b) => !band || Math.abs(b[0] - band[0]) > 3 || Math.abs(b[1] - band[1]) > 3;
  n = run.dead || !band ? 0 : Math.max(0, Math.min(n, innerWidth < 600 ? FIREFLY_MAX_PHONE : FIREFLY_MAX));
  run.swarmN = n;
  run.swarmO = o;
  const live = [];
  for (const el of run.swarm || []) {
    if (!el.isConnected || el.leaving) continue;
    if (moved(el.band) || live.length >= n) fireflyOut(run, el, 2000);
    else live.push(el);
  }
  for (let k = 0; live.length < n; k++) {
    const el = firefly(run, { name: o.name === undefined ? "firefly" : o.name, fixed: true, flip: Math.random() < 0.5 }), pts = swarmPath(band);
    el.band = band;
    el.style.opacity = "0";
    run.fx(el, [...pts, pts[0]].map(([u, v]) => ({ transform: `translate(${u.toFixed(2)}vw,${v.toFixed(2)}vh)` })), { duration: 20000 + Math.random() * 12000, iterations: Infinity, delay: -Math.random() * 20000 });
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 2000, delay: k * 700, easing: "ease-in-out", fill: "both" });
    live.push(el);
  }
  run.swarm = live;
  if (n && !run.swarmKeep) {
    run.swarmKeep = true;
    (async () => {
      while (await run.sleep(1500)) {
        if (!run.swarmN) break;
        if (run.calm()) fireflySwarm(run, run.swarmN, run.swarmO);
      }
      run.swarmKeep = false;
    })();
  }
  return live;
}
// Fade one firefly out over ms (from where it is now) and remove it.
function fireflyOut(run, el, ms = 2000) {
  if (el.leaving) return el.leaving;
  const from = +getComputedStyle(el).opacity, out = run.swarmOut || (run.swarmOut = new Set());
  for (const a of el.getAnimations()) if (a.effect && a.effect.target === el && a.effect.getKeyframes().every((k) => k.transform == null)) a.cancel();
  el.style.opacity = String(from);
  const p = (el.leaving = run.fx(el, [{ opacity: from }, { opacity: 0 }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished
    .then(() => true, () => false).then((ok) => { lampHold(el); el.remove(); out.delete(p); return ok; }));
  out.add(p);
  return p;
}
// Fade the whole swarm out (ms) and remove it; waits for fireflies already
// fading too. → Promise (at once when there is none).
function fireflySwarmOut(run, ms = 2000) {
  const all = (run.swarm || []).filter((el) => el.isConnected);
  run.swarm = [];
  run.swarmN = 0;
  return Promise.all([...all.map((el) => fireflyOut(run, el, ms)), ...(run.swarmOut || [])]).then(() => !run.dead);
}
const TOOLKIT = { byTop, upperCards, keepChoice, ownCard, pickCard, boxesOf, firstBox, frameHtml, frameEl, setFrame, imgHtml, wearFrame, glowHtml, rise, cardSpots, spotFrame, puff, breath, breather, LOOKS, actorAt, actorNamed, follow, followTrail, cardPass, hopOut, cast, castPass, flyby, ARC, clearPath, dropOnCards, paint, lazyArt, fr, blank, stamp, dots, mirror, padTo, snowTop, PAL, UMBRELLA, sharedArt, FIREFLY, FIREFLY_LAMP, FIREFLY_PAL, FIREFLY_RAMP, FIREFLY_AT, FIREFLY_DIM, FIREFLY_MAX, lampCycle, firefly, lampGlow, lampHold, bodyOf, swarmBand, swarmPath, fireflySwarm, fireflyOut, fireflySwarmOut };
