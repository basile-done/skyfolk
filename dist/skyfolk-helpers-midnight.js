// Skyfolk 0.3.0, helper file "midnight": built from src/helpers/midnight.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.0";
export const family = "midnight";
export default function (K) {
"use strict";
const { $, DECOR, KEEP, PAL, SEASONS, evening, firstBox, fr, frameHtml, line, out, paint, puff, px, shown, smallHours, upperCards } = K;
{ // the helpers' own code
// midnight: the clock near twelve and its strike, confetti or paper lying on the cards, the part swept away and pieces blown off in the wind, confetti falling, the paper popper, the beat around midnight (clockOn, clockHands, clockStrike, confettiOn, confettiSweep, confettiBlow, confettiFall, popperBurst, midnightBeat)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Midnight".
//
// How midnight works on this card: no show reads the clock's hour, and the
// day rolls over at solar midnight. So the evening of the eve (dusk, or a
// night whose sun is not rising: the core's evening) is "before": the clock
// nears twelve and each window plays the strike and what follows it; the
// small hours after solar midnight are already the next date (smallHours):
// "after", the party is over. A show never waits for midnight, and where no
// night comes (polar day) these beats do not play and the rest of the show
// does. midnightBeat says which beat a sequence is in.
//
// No country's things: the clock's colours, the confetti's or the paper's
// colours and how much lies are the show's. The clock and the confetti are
// decorations (card-tied: drawn under the keep-clear line, faded while
// scrolling, gone with the window); the popper's paper is a burst of
// card-tied particles held under the line by the run; falling confetti is
// particles too, card-tied or fixed to the screen, slow, in a band under the
// line. Nothing flashes: the strike is the clock's wobble and a few sparks,
// the popper a puff of paper. A colour is "#rrggbb"; any other value throws
// when the call is made, before anything is drawn.

// ---- the clock, 11 × 12 art (24 × 26 px painted): k rim, m bells and
// feet, w face, r the hour marks; three frames: ALMOST (the hands a little
// before twelve), MIDNIGHT (both up), PAST (a little after)
const MIDNIGHT_PAL = { ...PAL, m: "#d9a521" };
const MIDNIGHT_FACE = [
  "..k.....k..", ".kmk...kmk.", "..kkkkkkk..", ".kwwwrwwwk.", "kwwwwwwwwwk", "kwwwwwwwwwk",
  "krwwwkwwwrk", "kwwwwwwwwwk", "kwwwwwwwwwk", ".kwwwrwwwk.", "..kkkkkkk..", ".kk.....kk.",
];
const MIDNIGHT_ALMOST = 0, MIDNIGHT_TWELVE = 1, MIDNIGHT_PAST = 2;
const MIDNIGHT_CLOCK = [
  fr(MIDNIGHT_FACE, { 4: "kwwkwwwwwwk", 5: "kwwwkkwwwwk" }),
  fr(MIDNIGHT_FACE, { 3: ".kwwwkwwwk.", 4: "kwwwwkwwwwk", 5: "kwwwwkwwwwk" }),
  fr(MIDNIGHT_FACE, { 4: "kwwwwwwkwwk", 5: "kwwwwkkwwwk" }),
];
// The confetti's colours when the show gives none.
const MIDNIGHT_COLOURS = ["#d63a33", "#f2c443", "#2d5ea8", "#3f9a4a", "#f49ac1", "#a46bd6", "#ee8a2c"];
const MIDNIGHT_CACHE_MAX = 8;
const MIDNIGHT_FALL_MAX = 48; // px a second: falling confetti at its fastest
const MIDNIGHT_FALL_N = 60; // falling pieces in one shower at most
const MIDNIGHT_RAMP = 400; // ms: the shortest fade of a falling piece
const MIDNIGHT_PAINTED = new Map(); // options → the painted clock: a few, kept for the page
const midnightLive = (d) => (d && !d.dead ? d : null);
// A show's colour (def when none is given); not "#rrggbb": it throws.
function midnightColour(c, def) {
  if (c == null) return def;
  if (!/^#[0-9a-f]{6}$/i.test(String(c))) throw new Error(`midnight: a colour is "#rrggbb", not ${JSON.stringify(c)}`);
  return String(c);
}
const midnightColours = (cs) => (cs && cs.length ? cs : MIDNIGHT_COLOURS).map((c) => midnightColour(c, MIDNIGHT_COLOURS[0]));

// The clock painted in the show's colours → a sprite of 3 frames. o: bells
// (the bells and feet, "#rrggbb"; brass), face ("#rrggbb"; off-white).
function clockArt(o = {}) {
  const pal = { ...MIDNIGHT_PAL, m: midnightColour(o.bells, MIDNIGHT_PAL.m), w: midnightColour(o.face, PAL.w) }, key = `${pal.m}:${pal.w}`;
  if (MIDNIGHT_PAINTED.has(key)) return MIDNIGHT_PAINTED.get(key);
  if (MIDNIGHT_PAINTED.size >= MIDNIGHT_CACHE_MAX) MIDNIGHT_PAINTED.clear();
  const sp = paint(MIDNIGHT_CLOCK, 2, true, pal);
  MIDNIGHT_PAINTED.set(key, sp);
  return sp;
}
// "almost", "midnight", "past" or a frame number → the frame.
const clockFrame = (f) => (f === "midnight" ? MIDNIGHT_TWELVE : f === "past" ? MIDNIGHT_PAST : f === "almost" || f == null ? MIDNIGHT_ALMOST : Math.max(0, Math.min(2, Math.round(+f) || 0)));
// The window's clock (made once per window and o.id, "clock") in a card's
// top corner. o: frame ("almost" (default), "midnight", "past"), card (a
// card element, any measured card at least 100 px wide; default the first
// of the upper cards not in o.avoid), avoid (card elements to keep it off:
// where the show has its own things), zone ("top-right", default, or
// "top-left"), bells, face (its colours), sprite (the show's own clock
// instead: a painted sprite whose frames are almost, twelve and past; fewer
// frames: the last stands for the rest), keep (as a decoration's). → the
// decoration (data: { el, frame }), or null without a card (asked again, it
// tries again).
// Coming in, the clock settles in place from its foot, never above its box:
// a box lowered onto a stand-in card has its top on the keep-clear line.
const MIDNIGHT_SETTLE = [{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1.08,.92)", opacity: 1, offset: 0.7 }, { transform: "scale(1,1)", opacity: 1 }];
function clockOn(run, o = {}) {
  const key = `sfClock:${o.id || "clock"}`;
  if (run[key]) return midnightLive(run[key]);
  const sp = o.sprite || clockArt(o), all = DECOR.forDecor(run.owner), avoid = o.avoid || [];
  const c = o.card ? all.find((k) => k.el === o.card && k.width >= 100) : upperCards(all, 100, 0.8).find((k) => !avoid.includes(k.el));
  if (!c) return null;
  return midnightLive(run[key] = run.decorate({
    id: o.id || "clock", keep: o.keep, zone: o.zone === "top-left" ? "top-left" : "top-right", w: sp.w, h: sp.h, inset: 10, sink: 2,
    data: { el: c.el, frame: clockFrame(o.frame) },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { box.el.innerHTML = frameHtml(sp, Math.min(box.data.frame, (sp.n || 3) - 1), 0, 0, { foot: true, attrs: `data-clock="${box.data.frame}"` }); },
    // from its foot; the origin is put back after, as the strike's wobble turns the clock round its middle
    grow: (box) => {
      box.el.style.transformOrigin = "50% 100%";
      const a = run.fx(box.el, MIDNIGHT_SETTLE, { duration: 500, easing: "ease-out" }), back = () => { box.el.style.transformOrigin = ""; };
      a.finished.then(back, back);
      return a;
    },
  }));
}
// Set the clock's hands (a frame as clockOn's o.frame), with a soft dip
// when it is on view; nothing when they are there already.
function clockHands(run, d, frame) {
  const f = clockFrame(frame);
  if (!midnightLive(d) || d.data.frame === f) return;
  d.data.frame = f;
  DECOR.redraw(d);
  if (d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.3, offset: 0 }], { duration: 300, easing: "ease-out" });
}
// Midnight strikes: the hands go up and the clock rings three times (a
// wobble and a few sparks at its bells each time). o.rings (3), o.ms (650
// between rings), o.sparks (their colour, "#rrggbb", warm yellow; false:
// none, a strike with nothing like fire). → false once the window has ended.
async function clockStrike(run, d, o = {}) {
  const sparks = o.sparks === false ? null : midnightColour(o.sparks, "#ffe27a");
  clockHands(run, d, MIDNIGHT_TWELVE);
  for (let i = 0; i < (o.rings || 3); i++) {
    const box = midnightLive(d) && firstBox(d);
    if (box) {
      run.fx(box.el, [0, -12, 10, -8, 6, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 520, easing: "ease-out" });
      if (sparks) puff(run, box.x + box.w / 2, box.y + 4, { parent: d.g, n: 4, spread: 24, colour: sparks, ms: 520 });
    }
    if (!(await run.sleep(o.ms || 650))) return false;
  }
  return true;
}

// ---- confetti, streamers or paper lying along the card tops
// Pure: the pieces along a card top W px wide, from a seed (the same pieces
// on every redraw): [{ x, y, w, h, c }], y ≤ 0 up from the surface. density
// (0–1.5): 1 is a piece every 7 px and a streamer every 140; colours (the
// show's, "#rrggbb"); o.streamers: false for none (paper scraps only).
function confettiBits(W, density, seed, colours = MIDNIGHT_COLOURS, o = {}) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, cs = colours.length ? colours : MIDNIGHT_COLOURS;
  const k = Math.max(0, Math.min(1.5, +density || 0)), out = [], n = Math.round((W / 7) * k), streamers = o.streamers === false ? 0 : Math.round((W / 140) * k);
  const pick = () => cs[Math.floor(rnd() * cs.length)];
  for (let i = 0; i < n; i++) out.push({ x: Math.round(rnd() * Math.max(0, W - 4)), y: -2 * Math.floor(rnd() * 2) - 2, w: rnd() < 0.3 ? 4 : 2, h: 2, c: pick() });
  for (let j = 0; j < streamers; j++) {
    const x0 = Math.round(rnd() * Math.max(0, W - 24)), c = pick();
    for (let i = 0; i < 10; i++) out.push({ x: x0 + i * 2, y: -2 - 2 * [0, 1, 2, 1][i % 4], w: 2, h: 2, c });
  }
  return out;
}
// Hide the pieces in the swept parts of this box (box-local px ranges).
function confettiHide(box) {
  const r = box.data.swept && box.data.swept.get(box.card.el);
  let n = 0;
  if (r) for (const el of box.el.querySelectorAll("rect")) {
    const x = +el.getAttribute("x"), w = +el.getAttribute("width");
    if (x + w > r[0] && x < r[1] && el.style.display !== "none") { el.style.display = "none"; n++; }
  }
  return n;
}
// Confetti and streamers (or the show's paper) lying along the top of
// every card (made once per window and o.id, "confetti"), the same pieces
// on every redraw, raised onto the snow while it snows. density: 0–1.5 (1:
// the morning after); asked again with another density (a window that
// crosses into the evening), it is redrawn with that density, the swept
// part still swept. colours: the show's ("#rrggbb"; default bright paper).
// o: id, max (the most cards, all), avoid (card elements without any),
// streamers (false: scraps only), keep. → the decoration (data: { density,
// colours, swept }), or null without an owner.
function confettiOn(run, density, colours, o = {}) {
  const key = `sfConfetti:${o.id || "confetti"}`, had = midnightLive(run[key]);
  if (had && had.data.density !== density) { had.data.density = density; DECOR.redraw(had); }
  if (run[key]) return had;
  const cs = midnightColours(colours), avoid = o.avoid || [];
  return midnightLive(run[key] = run.decorate({
    id: o.id || "confetti", keep: o.keep, zone: "top", h: 12, inset: 4, sink: 2, data: { density, colours: cs, swept: new Map() },
    pick: (cards) => cards.filter((k) => !avoid.includes(k.el)).slice(0, o.max || cards.length),
    draw(box) {
      const snow = box.ctx && box.ctx.family === "snow", base = box.h - 2 - (snow ? 4 : 0);
      const bits = confettiBits(box.w, box.data.density, Math.round(box.card.left) * 7919 + Math.round(box.card.width) * 104729, box.data.colours, o);
      box.el.innerHTML = `<svg width="${box.w}" height="${box.h}" shape-rendering="crispEdges" style="filter:none" data-confetti>${bits.map((b) => `<rect x="${b.x}" y="${base + b.y}" width="${b.w}" height="${b.h}" fill="${b.c}"/>`).join("")}</svg>`;
      confettiHide(box);
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: box.i * 60, fill: "backwards" }),
  }));
}
// In the wind: now and then a few pieces of confetti decoration d
// (confettiOn's, in its colours) blow off a card sideways towards dir (±1),
// lifting no higher than the keep-clear line, for as long as on.go (the
// show's switch: set it false when the gusts are to stop) and d stands.
async function confettiBlow(run, d, dir, on) {
  while (on.go && !run.dead && d && !d.dead) {
    const boxes = [...d.boxes.values()], box = boxes[Math.floor(Math.random() * boxes.length)], cs = d.data.colours;
    if (box && DECOR.state === "shown") for (let i = 0; i < 3; i++) {
      const p = document.createElement("div"), x = box.x + Math.random() * box.w, y = box.y + box.h - 4;
      p.className = "pt";
      p.style.cssText = `width:${Math.random() < 0.4 ? 4 : 2}px;height:2px;background:${cs[Math.floor(Math.random() * cs.length)]}`;
      d.g.appendChild(p);
      const dx = dir * (50 + Math.random() * 60), lift = Math.max(0, Math.min(6 + Math.random() * 14, y - KEEP.y - 2)), a = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
      run.fx(p, [{ transform: `${a} translate(0,0) rotate(0)`, opacity: 1 }, { transform: `${a} translate(${dx * 0.5}px,${-lift}px) rotate(${dir * 180}deg)`, opacity: 1, offset: 0.5 }, { transform: `${a} translate(${dx}px,${lift * 0.4}px) rotate(${dir * 360}deg)`, opacity: 0 }],
        { duration: 1300 + Math.random() * 500, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(650 + Math.random() * 400))) return;
  }
}
// Sweep the part of card el's confetti between x0 and x1 (viewport px; a
// broom's reach as a sweeper passes): those pieces go and stay gone through
// redraws. → how many pieces went now.
function confettiSweep(d, el, x0, x1) {
  const box = midnightLive(d) && d.boxes.get(el);
  if (!box) return 0;
  const lo = Math.min(x0, x1) - box.x, hi = Math.max(x0, x1) - box.x, r = d.data.swept.get(el);
  d.data.swept.set(el, r ? [Math.min(r[0], lo), Math.max(r[1], hi)] : [lo, hi]);
  return confettiHide(box);
}

// ---- confetti in the air
// Pure: a shower of n pieces over the band { l, r, top, bottom } (viewport
// px) for about ms: each falls from the top of the band to its bottom at
// 22–MIDNIGHT_FALL_MAX px a second, swinging and turning, fading in and out
// over MIDNIGHT_RAMP ms at least; the starts spread over the first half of
// ms. → [{ x, y0, y1, swing, turn, delay, dur, w, h, c, kf }]
function confettiFallPlan(band, colours, o = {}, rnd = Math.random) {
  const cs = midnightColours(colours), n = Math.max(4, Math.min(MIDNIGHT_FALL_N, Math.round(+o.n || 24))), ms = Math.max(2000, Math.min(20000, +o.ms || 6000));
  const l = Math.min(band.l, band.r), r = Math.max(band.l, band.r), out = [];
  for (let i = 0; i < n; i++) {
    const x = Math.round(l + rnd() * Math.max(0, r - l)), y0 = band.top, y1 = band.bottom, speed = 22 + rnd() * (MIDNIGHT_FALL_MAX - 22);
    const dur = Math.ceil(Math.max(2 * MIDNIGHT_RAMP + 200, ((y1 - y0) / speed) * 1000)), k = MIDNIGHT_RAMP / dur, swing = (rnd() < 0.5 ? -1 : 1) * (4 + rnd() * 8), turn = (rnd() < 0.5 ? -1 : 1) * (180 + rnd() * 360);
    const w = i % 3 ? 2 : 4, h = i % 5 === 4 ? 4 : 2, c = cs[i % cs.length], at = (s, dx, a) => `translate(${Math.round(x + dx - w / 2)}px,${Math.round(y0 + (y1 - y0) * s)}px) rotate(${Math.round(a)}deg)`;
    out.push({
      x, y0, y1, swing, turn, delay: Math.round((i / n) * ms * 0.5 + rnd() * 300), dur, w, h, c,
      kf: [
        { transform: at(0, 0, 0), opacity: 0 }, { transform: at(k, swing * 0.3, turn * k), opacity: 0.95, offset: k },
        { transform: at(0.5, -swing, turn * 0.5), opacity: 0.95, offset: 0.5 }, { transform: at(1 - k, swing, turn * (1 - k)), opacity: 0.95, offset: 1 - k },
        { transform: at(1, swing * 0.6, turn), opacity: 0 },
      ],
    });
  }
  return out;
}
// Confetti falling slowly over a crowd or a card for about o.ms (6000, at
// most 20000): o.n pieces (24, at most MIDNIGHT_FALL_N) in the show's
// colours, falling through o.band ({ l, r, top, bottom }, viewport px;
// default the whole width, from just under the keep-clear line to the
// bottom), held under the line and above a lower strip. o.fixed: the
// pieces are fixed to the screen (a scroll does not move them), else
// card-tied particles (they fade with a scroll); decided once per shower.
// → Promise, when the last piece is down.
function confettiFall(run, colours, o = {}) {
  const b = o.band || {}, floor = KEEP.floor < Infinity ? KEEP.floor - 4 : innerHeight;
  const top = Math.max(b.top != null ? +b.top : 0, KEEP.y + 4), bottom = Math.min(b.bottom != null ? +b.bottom : innerHeight, floor);
  if (bottom - top < 20) return Promise.resolve();
  const plan = confettiFallPlan({ l: b.l != null ? +b.l : 0, r: b.r != null ? +b.r : innerWidth, top, bottom }, colours, o), all = [];
  for (const s of plan) {
    const p = document.createElement("div");
    p.className = "pt";
    p.dataset.confettiFall = "";
    if (o.fixed) p.dataset.sfFixed = "";
    p.style.cssText = `width:${s.w}px;height:${s.h}px;background:${s.c}`;
    run.stage.appendChild(p);
    all.push(run.fx(p, s.kf, { duration: s.dur, delay: s.delay, easing: "linear", fill: "both" }).finished.then(() => p.remove(), () => p.remove()));
  }
  return Promise.all(all);
}

// ---- the paper popper
// A popper goes off at (x, y) (viewport px, where its mouth is): paper
// pieces and a curl or two in the show's colours fly up to o.up px (34),
// tumble and fall, fading (card-tied particles, held under the keep-clear
// line by the run). For daylight, and for shows without fireworks. o: n (14),
// dir (-1, 0, 1: the way it points; 0 straight up), up, parent (a
// decoration's group instead of the stage). → Promise, when the paper is down.
function popperBurst(run, x, y, colours, o = {}) {
  const cs = midnightColours(colours);
  const up = Math.max(10, Math.min(60, o.up || 34)), parent = o.parent || run.stage, dir = o.dir || 0, all = [];
  y = Math.max(y, KEEP.y + up + 6);
  if (KEEP.floor < Infinity) y = Math.min(y, KEEP.floor - 4);
  for (let i = 0; i < Math.max(4, Math.min(24, o.n || 14)); i++) {
    const p = document.createElement("div"), c = cs[i % cs.length], curl = i % 6 === 5;
    p.className = "pt";
    p.dataset.popper = "";
    p.style.cssText = `width:${curl ? 2 : i % 3 ? 2 : 4}px;height:${curl ? 6 : 2}px;background:${c}`;
    parent.appendChild(p);
    const dx = dir * 14 + (Math.random() - 0.5) * 34, h = up * (0.6 + Math.random() * 0.4), turn = (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360), base = `translate(${Math.round(x - 1)}px,${Math.round(y - 1)}px)`;
    all.push(run.fx(p, [
      { transform: `${base} translate(0px,0px) rotate(0deg)`, opacity: 0.95, easing: "ease-out" },
      { transform: `${base} translate(${Math.round(dx * 0.6)}px,${Math.round(-h)}px) rotate(${Math.round(turn / 2)}deg)`, opacity: 1, offset: 0.35, easing: "ease-in" },
      { transform: `${base} translate(${Math.round(dx)}px,${Math.round(-h * 0.2)}px) rotate(${Math.round(turn)}deg)`, opacity: 0 },
    ], { duration: 1100 + Math.random() * 500, fill: "forwards" }).finished.then(() => p.remove(), () => p.remove()));
  }
  return Promise.all(all);
}

// ---- the beat around midnight
// Where this sequence falls around the eve's midnight: "before" (the
// evening of the eve: dusk, or a night whose sun is not rising), "after"
// (the small hours of the next date: a night whose sun is rising), or null
// (any other time, and wherever no night comes). eveIndex: the eve's
// dayIndex among the show's main days (0: the first; -1: the last lead-up
// day, -2 the one before). The next date must be in the window too (a main
// day, or the first main day after a lead-up eve).
function midnightBeat(ctx, eveIndex = 0) {
  if (!ctx) return null;
  const at = ctx.part === "day" ? ctx.dayIndex || 0 : ctx.part === "lead" ? -(ctx.daysToDay || 1) : null;
  if (at == null) return null;
  if (at === eveIndex && evening(ctx)) return "before";
  if (at === eveIndex + 1 && smallHours(ctx)) return "after";
  return null;
}
return { MIDNIGHT_ALMOST, MIDNIGHT_CACHE_MAX, MIDNIGHT_CLOCK, MIDNIGHT_COLOURS, MIDNIGHT_FACE, MIDNIGHT_FALL_MAX, MIDNIGHT_FALL_N, MIDNIGHT_PAINTED, MIDNIGHT_PAL, MIDNIGHT_PAST, MIDNIGHT_RAMP, MIDNIGHT_SETTLE, MIDNIGHT_TWELVE, clockArt, clockFrame, clockHands, clockOn, clockStrike, confettiBits, confettiBlow, confettiFall, confettiFallPlan, confettiHide, confettiOn, confettiSweep, midnightBeat, midnightColour, midnightColours, midnightLive, popperBurst };
} // end of the helpers' own code
}
