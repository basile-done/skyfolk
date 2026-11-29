// ---------------------------------------------------------------- season toolkit
// Reusable pieces for seasons (dev/SEASONS.md documents each contract):
//   LOOKS.of(ctx) / LOOKS.dress(...)  weather looks for any character
//   cardPass(run, o)                  walk/jump/land along card tops, hop off on scroll, bottom-edge fallback
//   hopOut(el)                        the keyframes of that hop-out, from the actor's opacity now
//   flyby(run, o)                     a viewport-fixed pass along a path in vw/vh
//   dropOnCards(run, o)               things falling from a flyby onto card tops
//   puff(run, x, y, o)                a little burst of particles
// plus run.actor / wear / glow / move / fx / loop / sleep / later / beats /
// settle / calm / decorate (ShowRun) and paint / lazyArt / fr (pixel art).

// A little burst of particles at x, y (viewport px). o: { n = 7, spread = 32,
// colour (default white), parent (default the show stage), ms = 420 }.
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

// Weather looks, the same for every character:
//   acc: "umbrella" (rain, storm) > "snow" (snow on the head) > "shades" (hot) > null
//   hurry (storm: 1.5× speed, quicker steps), glow (night or fog: a lantern
//   glow), slip (freezing without snow: one slip per pass), trail (snow or
//   night: a flyby leaves sparkles / snow dust).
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
  // Put the look on an actor: o.umbrella = [x, y] where the shared umbrella's
  // top-left goes (its shaft, column 8, should end in a hand); o.strips =
  // { snow, shades } sprites drawn on the actor's frame grid (they step with
  // it); o.glow = lantern glow size in px (centred on the actor). Only what
  // the character has is used; at most one accessory.
  dress(run, el, look, o = {}) {
    if (look.acc === "umbrella") { if (o.umbrella) run.wear(el, sharedArt().umbrella, o.umbrella[0], o.umbrella[1], "umbrella"); }
    else if (look.acc && o.strips && o.strips[look.acc]) run.wear(el, o.strips[look.acc], null, null, look.acc);
    if (look.glow && o.glow) run.glow(el, o.glow, parseFloat(el.style.width) / 2, parseFloat(el.style.height) / 2);
  },
};

// The hop-out that ends a card-tied pass on a scroll, resize or dialog: a
// short hop up while the actor fades out, from the opacity it has now (call
// it after the running animation is committed and cancelled), so nothing
// flashes: an actor not shown yet (a group member still to come, waiting
// faded out under the weather strip) stays hidden, and one still fading in
// on its drop-in fades out from where it is. op: the opacity to start from
// (default: the computed one now; NaN counts as 0, above 1 as 1) → the
// keyframes, for run.move or run.fx.
function hopOut(el, op = +getComputedStyle(el).opacity) {
  const tr = el.style.transform;
  return [{ transform: tr, opacity: Math.min(1, op > 0 ? op : 0) }, { transform: `${tr} translateY(-24px)`, opacity: 0 }];
}

// A character's pass along the card tops: drop onto a top card from above,
// walk 3–4 legs (route()), jumping between cards, then jump off the screen.
// Card-tied: a scroll, resize or dialog ends it at once with a hop-out
// (run.halt via run.watch), and the next pass waits for run.settle(). With
// fewer than two usable cards it strolls along the bottom edge instead (fixed
// to the screen, ignores scrolling). Resolves to the direction it left in.
// o: {
//   sprite, name,            // painted sprite (frames: walk cycle, jump, slip), data-sf-actor
//   side: 1 | -1,            // enter from the left (1) or right
//   look,                    // LOOKS.of(ctx): hurry speeds up, slip makes one slip on a long leg
//   dress(el),               // optional: add accessories (LOOKS.dress) before it starts
//   frames: { walk: 4, jump: 4, slip: 5 },   // walk-cycle length (frames 0…n-1), jump and slip frame
//   speed: 70, cycle: 480,   // px/s and ms per walk cycle (÷ 1.5 when hurrying)
//   footprints: true,        // dents in snow caps, one per step
//   puffs: true,             // snow puff when landing on a cap
//   pickUp: false,           // pick up things on cards (run.gifts) it walks over
//   start(card),             // optional: start on one of these cards when any is there (route())
// }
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
  // Walk to x1 on leg g, leaving a dent in its snow cap at every step and
  // picking up anything on that card as it reaches it.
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
  // Only cards with room for all of it under the keep-clear line (the
  // platforms have room for an ordinary character; a tall rig needs more).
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
      // Fallback: stroll along the bottom edge of the screen. Fixed to the
      // viewport (vw/vh units), so scrolling or resizing changes nothing.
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

// The keep-clear rule for a pass fixed to the screen (core/40-cards.js): the
// path, lowered as a whole (its shape kept) just enough that a sprite h px
// tall passes under the weather strip with FLY_GAP px to spare, measured now.
// With o.w (the sprite's width) the tilt along the path counts too (from
// o.slope(t) → dy/dx in px, else from the path itself). high: the season
// asks for a high pass: the path as given (it must then go clear of the
// strip on its own, e.g. above it). Use the result for anything else drawn
// along the same path (a smoke trail) → path(t) → { u, yv }.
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

// The default flyby path: a gentle arc across the upper screen. t 0…1 →
// { u: 0 = just off the left edge … 1 = just off the right, yv: height in vh }.
const ARC = (d) => (t) => ({ u: d > 0 ? t : 1 - t, yv: 16 + 5 * (1 - t) - 4 * Math.sin(t * Math.PI) });
const ARC_SLOPE = (aspect) => (t) => ((-5 - 4 * Math.PI * Math.cos(t * Math.PI)) * aspect) / 100;

// A pass fixed to the screen: the sprite crosses once along path (viewport
// units, so scrolling or resizing mid-flight changes nothing), tilted with
// the path. o: {
//   sprite, name, dir: 1 | -1,      // flies right (1) or left; the sprite faces right
//   ms,                             // flight time (default 2.5–3.5 s)
//   path(t) → { u, yv },            // default ARC(dir)
//   slope(t) → dy/dx in px,         // default: ARC's for ARC, else numeric
//   frames: 1, frameMs: 300,        // an n-frame cycle while flying (gallop, flap)
//   glow: { size, x, y },           // lantern glow in the sprite's (unmirrored) coordinates
//   trail: { colour, rear },        // particles from the rear (px from the back edge, default 6)
//   drop: { sprites, n },           // things to drop onto cards (dropOnCards), only when calm
//   high: false,                    // true: fly the path as given (a high pass that keeps
//                                   //   clear of the strip by itself); default: clearPath()
// }
// Resolves true if it flew the whole way.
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

// 1–3 things (o.n, else random) fall from a flyby onto card tops below its
// path (measured now, shared with the decorations), bounce, sit 8 s and fade.
// Without usable cards they fall out of the bottom of the screen. Card-tied:
// run.watch fades them on scroll for good and cancels drops still to come.
// o: { sprites: [sprite…], n, name = "drop", d, w, h, path, ms } (flyby fills d…ms)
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
const TOOLKIT = { puff, LOOKS, cardPass, hopOut, flyby, ARC, clearPath, dropOnCards, paint, lazyArt, fr, PAL, UMBRELLA, sharedArt };
