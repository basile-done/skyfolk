// Skyfolk 0.3.0, show file "farolitos-us": built from src/seasons/farolitos-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "farolitos-us";
export const helpers = ["embers","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, WILD, WIND_SWAY, breath, cardLeg, castPass, cell, defineSeason, emberFire, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, lazyArt, line, nod, onActor, onLeg, out, ownCard, pen, pickCard, puff, px, safe, setFrame, snowTop, steadyGlowHtml, sway, upperCards, windOf } = K;
{ // the show's own code
// farolitos-us: Farolitos, or luminarias (New Mexico, 24 Dec; one day: by day neighbours set paper bags in rows along the card tops and pour sand into each, children stand a candle in each; at dusk someone walks the row with a long taper and each bag glows warm gold; at night the rows glow, a small stacked wood fire burns by the road and walkers with bowls stroll past the lights)
//
// Every card top is a wall or a path. Each sequence is one row of bags on
// one card, worked by one person, with up to two finished rows on other
// cards. The rows and the fire stand for the whole window, so what one
// sequence set out or lit stays there for the next. The bags glow steadily
// and only breathe slowly; lighting one is a slow fade. The fire is an
// ember fire (embers and a steady glow). The weather is the lanterns'
// enemy, so each weather has its answer: the sand holds the bags in the
// wind, electric lanterns stand in for paper ones in rain and wild weather,
// the bags are relit when the rain stops, and in snow they stand in it and
// light it.

// ---- art
const FA_PAL = {
  ...PAL, ...EMBER,
  R: "#b5452e", X: "#86301f", J: "#3d5a80", C: "#5a3a6e", G: "#4a3a2a", Y: "#d8c39a", B: "#7f8a96", W: "#e3cfa0", K: "#7a4f2c", S: "#d8b23a",
  P: "#c9a066", Q: "#9c7646", Z: "#86693f", L: "#ffd98a", I: "#fff2c4", O: "#e8a24a", M: "#efe7d6", N: "#b9b09e", U: "#ffe4a6", V: "#ffc56b",
}; // R jacket, X its shade, J jeans, C knit cap, G felt hat, Y taper, B bucket, W sand, K bowl, S scarf; P Q Z the paper bag, its cuff, the sand in it; L I O lit; M N the electric shell, U V lit
const pal = (o) => ({ ...FA_PAL, ...o });
const PAL_A = FA_PAL;
const PAL_B = pal({ R: "#2f6f6a", X: "#22504c", C: "#8a3b52", J: "#5a5048", S: "#c8463a" });
const PAL_KID = pal({ R: "#d9822b", X: "#a86020", C: "#3d6aa8", J: "#46506a" });
const PAL_WARM = pal({ R: "#8a7a2e", X: "#665a20", C: "#3d6a5a", J: "#4a4048" });
const PAL_OLD = pal({ R: "#6a4a7a", X: "#4c3458", J: "#4a4a52" });

// One person facing right, drawn on a grid. Adult 20 × 19 (the body from
// x 3, room behind for a bucket and ahead for a taper), child 13 × 15.
// o: kid, legs [a, b] | "tuck", arm (ARMS), dy (bent over), hat, scarf,
// mouth (open: singing), bucket, taper ("up" | "dip"), bowl, hold ("bag" |
// "lamp" | "candle": in the front hand), both (both hands out).
const ARMS = {
  side: [[0, 1], [0, 2], [0, 3], [0, 4]], low: [[1, 1], [2, 2], [3, 3], [3, 4]], out: [[1, 1], [2, 1], [3, 1], [4, 1]],
  fore: [[1, 1], [2, 1], [3, 0], [4, 0]], bowl: [[1, 1], [2, 2], [3, 2]], pour: [[1, 0], [2, 0], [3, 0], [4, 1]], hold: [[1, 1], [2, 1], [3, 1]],
};
function person(o = {}) {
  const kid = !!o.kid, g = grid(kid ? 13 : 20, kid ? 15 : 19), [P, H, V] = pen(g), ox = kid ? 2 : 4, X = (x) => x + ox, dy = o.dy || 0;
  const head = kid ? 1 : 2, top = head + (kid ? 4 : 4), foot = kid ? 14 : 18;
  // the cap or the hat
  if (o.hat) { H(X(2), X(7), head - 1 + dy, "G"); H(X(0), X(9), head + dy, "G"); }
  else { H(X(2), X(6), head - 1 + dy, "C"); H(X(1), X(7), head + dy, "C"); if (kid) P(X(4), head - 2 + dy, "C"); }
  for (let y = head + 1; y <= head + (kid ? 3 : 4); y++) H(X(1), X(7), y + dy, "s");
  P(X(1), head + 1 + dy, "a"); P(X(1), head + 2 + dy, "a");
  const eye = head + 2 + dy;
  P(X(6), eye, "k");
  if (o.mouth) P(X(7), eye + (kid ? 1 : 2), "k");
  // the coat, the scarf over it
  const bot = foot - (kid ? 5 : 6);
  for (let y = top + dy; y <= bot; y++) { H(X(1), X(7), y, "R"); P(X(1), y, "X"); }
  if (o.scarf) { H(X(1), X(7), top + dy, "S"); P(X(1), top + 1 + dy, "S"); P(X(0), top + 2 + dy, "S"); }
  // the legs
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(X(2), X(6), bot + 1, "J"); H(X(2), X(3), bot + 2, "J"); H(X(5), X(6), bot + 2, "J"); H(X(1), X(3), bot + 3, "k"); H(X(5), X(7), bot + 3, "k"); }
  else {
    const [a, b] = lg, n = foot - bot - 1;
    for (let y = bot + 1; y < foot; y++) { const t = (y - bot - 1) / Math.max(1, n - 1), A = Math.round(a * t), B = Math.round(b * t); H(X(2 + A), X(3 + A), y, "J"); H(X(5 + B), X(6 + B), y, "J"); }
    H(X(1 + a), X(3 + a), foot, "k"); H(X(5 + b), X(7 + b), foot, "k");
  }
  // the bucket of sand in the back hand
  if (o.bucket) { V(X(0), top + 1 + dy, top + 4 + dy, "X"); P(X(0), top + 5 + dy, "s"); H(X(-4), X(0), top + 6 + dy, "W"); for (let y = top + 7 + dy; y <= top + 9 + dy; y++) H(X(-4), X(0), y, "B"); H(X(-3), X(-1), top + 10 + dy, "B"); }
  // the front arm, and what it holds
  const sh = [X(6), top + 1 + dy], path = ARMS[o.arm || "side"];
  path.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay, i === path.length - 1 ? "s" : "R"));
  const [hx, hy] = path.length ? [sh[0] + path[path.length - 1][0], sh[1] + path[path.length - 1][1]] : sh;
  if (o.both) P(hx - 1, hy + 1, "s");
  if (o.bowl) { H(hx, hx + 3, hy - 1, "W"); H(hx, hx + 3, hy, "K"); H(hx + 1, hx + 2, hy + 1, "K"); }
  if (o.hold === "bag") { H(hx + 1, hx + 3, hy, "Q"); for (let y = hy + 1; y <= hy + 4; y++) H(hx + 1, hx + 3, y, "P"); }
  if (o.hold === "lamp") { H(hx + 1, hx + 3, hy, "N"); for (let y = hy + 1; y <= hy + 4; y++) H(hx + 1, hx + 3, y, "M"); }
  if (o.hold === "candle") { P(hx + 1, hy - 1, "k"); P(hx + 1, hy, "n"); P(hx + 1, hy + 1, "n"); }
  if (o.hold === "scoop") { H(hx + 1, hx + 2, hy - 1, "B"); P(hx + 3, hy, "B"); P(hx + 3, hy + 1, "W"); }
  // the long taper, from the hand forward: up (walking) or dipped (into a bag's mouth)
  if (o.taper) { const tip = o.taper === "dip" ? [19, hy + 3] : [19, hy - 3]; line(g, hx + 1, hy, tip[0] - 1, tip[1], "Y"); P(tip[0], tip[1], "F"); }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// a sheet: walk 0-3, jump 4, slip 5, stand 6, then the extra frames
const sheet = (base, extra) => [...W4.map((legs) => ({ ...base, legs })), { ...base, legs: "tuck" }, { ...base, legs: [-2, 2] }, base, ...extra.map((e) => ({ ...base, ...e }))].map(person);
// the neighbour: 7 a bag set down (bent), 8 the scoop poured
const NEIGHBOUR = sheet({ bucket: 1 }, [{ arm: "low", dy: 2, hold: "bag" }, { arm: "pour", hold: "scoop" }]);
const NEIGHBOUR_WET = sheet({}, [{ arm: "low", dy: 2, hold: "lamp" }, { arm: "low", dy: 2 }]);
// by the fire: 7 and 8 the hands held out to it, one and then the other
const WARMER = sheet({}, [{ arm: "out", both: 1 }, { arm: "fore", both: 1 }]);
// the child: 7 a candle lowered into a bag (or a hand on an electric one)
const CHILD = sheet({ kid: 1, arm: "hold", hold: "candle" }, [{ kid: 1, arm: "low", dy: 1, hold: "candle" }]);
// the lighter, the taper ahead: 7 the tip dipped into a bag; bare: 7 a hand on the lamp
const LIGHTER = sheet({ hat: 1, arm: "hold", taper: "up" }, [{ hat: 1, arm: "hold", taper: "dip", dy: 1 }]);
const LIGHTER_BARE = sheet({ hat: 1 }, [{ hat: 1, arm: "low", dy: 2 }]);
// the walkers with their bowls: 7 the mouth open (singing)
const WALKER = sheet({ arm: "bowl", bowl: 1 }, [{ arm: "bowl", bowl: 1, mouth: 1 }]);
const WALKER_SCARF = sheet({ arm: "bowl", bowl: 1, scarf: 1 }, [{ arm: "bowl", bowl: 1, scarf: 1, mouth: 1 }]);
const F = { stand: 6, act: 7, act2: 8, slip: 5 };

// The paper bag (5 × 8; row 0 is for snow on its cuff): 0 empty, 1 with its
// sand, 2 lit (warm gold, brightest low where the candle stands); 3-5 the
// same with snow on the cuff. The electric lantern: 0 off, 1 on.
const BAG_ROWS = (body, band, cuff) => [".....", cuff, body, body, body, body, band, band];
const BAG0 = [BAG_ROWS("PPPPQ", "PPPPQ", "QQQQQ"), BAG_ROWS("PPPPQ", "ZZZZQ", "QQQQQ"), [".....", "OOOOO", "LLLLO", "LLLLO", "LIILO", "LIILO", "LIILO", "OOOOO"]];
const BAG = [...BAG0, ...BAG0.map((f) => fr(f, { 0: ".nnn." }))];
const LAMP = [[".....", ".NMN.", "MMMMN", "MNMMN", "MMMMN", "MMNMN", "MMMMN", "NNNNN"], [".....", ".VUV.", "UUUUV", "UIUUV", "UUUUV", "UUIUV", "UUUUV", "VVVVV"]];
const CANDLE = [[".k", "nn", "nn"]];
const GRAIN = [["W.", ".W"]];
// The square-stacked fire (14 × 10): logs laid crosswise in a square, the
// embers glowing in its heart. 0 laid, not lit; 1 the embers.
const FIRE_LIT = [
  "...E..E.E.....", "..lbbbbbbbbl..", "..lbbbbbbbbl..", "..al.EFFE.la..", "..aa.EFFE.aa..",
  ".lbbbbbbbbbbl.", ".lbbbbbbbbbbl.", ".al.EFFFFE.la.", ".aa..EEEE..aa.", "AAAAAAAAAAAAAA",
];
const FIRE = [FIRE_LIT.map((r) => r.replace(/[EF]/g, ".")), FIRE_LIT];
const FIRE_STATES = { laid: 0, embers: 1 };

const art = (frames, p = FA_PAL, o) => ({ frames, pal: p, ...o });
const snow = (frames) => ({ frames: snowTop(frames, { rel: true }), pal: FA_PAL, ring: false });
const PEOPLE = {
  neighbour: [NEIGHBOUR, PAL_A], neighbourWet: [NEIGHBOUR_WET, PAL_A], warmer: [WARMER, PAL_WARM], child: [CHILD, PAL_KID],
  lighter: [LIGHTER, PAL_OLD], lighterBare: [LIGHTER_BARE, PAL_OLD],
  walker: [WALKER, PAL_A], walkerScarf: [WALKER_SCARF, PAL_A], walker2: [WALKER, PAL_B], walker2Scarf: [WALKER_SCARF, PAL_B],
};
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, [f, p]]) => [k, art(f, p)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, [f]]) => [k + "Snow", snow(f)])),
  bag: art(BAG), lamp: art(LAMP), candle: art(CANDLE, FA_PAL, { scale: 2 }), grain: art(GRAIN, FA_PAL, { ring: false }), fire: art(FIRE),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene per time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening).
const SCENE_OF = ["setout", "setout", "setout", "candles", "lighting", "night"];
const sceneOf = (ctx) => SCENE_OF[cell(ctx)];
// The states of a place in a row: 0 nothing, 1 a bag set, 2 its sand in,
// 3 its candle in, 4 lit. Per scene: the worked row from → to, the other rows.
const ROW = { setout: [0, 2, 2], candles: [2, 3, 3], lighting: [3, 4, 4], night: [4, 4, 4] };
const COLD = ["freezing", "cold", "cool"];
function plan(ctx) {
  const f = ctx.family, scene = sceneOf(ctx), wild = WILD(f), electric = f === "rain" || wild;
  const relight = scene === "night" && !electric && (ctx.wet || 0) > 0;
  const [from, to, others] = ROW[scene];
  return {
    scene, electric, wild, relight,
    from: relight ? 3 : from, to, others,
    gust: !electric && windOf(ctx) >= 2, snow: f === "snow",
    fire: wild ? "laid" : "embers", warm: !wild && COLD.includes(ctx.band), scarf: COLD.includes(ctx.band),
    walkers: wild ? 1 : 2, slip: !!LOOKS.of(ctx).slip,
  };
}
// A place's picture: [sprite, frame] for state s (0: none).
const bagFrame = (P, s) => (P.electric ? ["lamp", 0] : ["bag", (s >= 2 ? 1 : 0) + (P.snow ? 3 : 0)]);
const litFrame = (P) => (P.electric ? ["lamp", 1] : ["bag", 2 + (P.snow ? 3 : 0)]);
// The places along a row w px wide: their centres, ROW_PITCH apart at least, ROW_MAX at most.
const ROW_PITCH = 30, ROW_MAX = 8, ROW_INSET = 14;
function slotXs(w) {
  const n = Math.max(2, Math.min(ROW_MAX, Math.floor(w / ROW_PITCH))), step = w / n;
  return Array.from({ length: n }, (_, i) => Math.round(step * (i + 0.5)));
}

// ---- the rows of bags: one decoration on the chosen cards, for the window
// data.rows: card element → { base, s: [state by place, in walk order], dir, seed }; data.P: the plan.
const GLOW = 30, POOL = 40;
// a light that comes or goes takes 2 s at least (docs/DECISIONS.md, "Nothing flashes")
const LIGHT_MS = 2000;
function bagHtml(S, P, s, x, y, j) {
  const [k, f] = bagFrame(P, s), sp = S[k];
  return `<div class="fa-b" data-k="${j}" style="position:absolute;left:${Math.round(x - sp.w / 2)}px;top:${y - sp.h}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%">`
    + `${frameHtml(sp, f, 0, 0, { cls: "fa-u" })}${s >= 4 ? litHtml(S, P, 1) : ""}</div>`;
}
// the lit layers of one bag: its glow behind (and a pool of light on snow), its lit picture over it
function litHtml(S, P, op) {
  const [k, f] = litFrame(P), sp = S[k];
  return `<div class="fa-l" style="position:absolute;inset:0;opacity:${op}">`
    + (P.snow ? steadyGlowHtml(POOL, sp.w / 2, sp.h - 2, { opacity: 0.55 }) : "")
    + `<div class="fa-g" style="position:absolute;inset:0">${steadyGlowHtml(GLOW, sp.w / 2, sp.h * 0.55)}</div>`
    + `${frameHtml(sp, f, 0, 0)}</div>`;
}
// An endless to-and-fro kept in step through redraws (a new row, a scroll):
// its phase read from the clock (seed: its own offset), so a bag drawn anew
// goes on where it was instead of starting again.
const inStep = (an, ms, seed) => { if (an) an.effect.updateTiming({ duration: ms, delay: -((document.timeline.currentTime + seed) % (2 * ms)) }); return an; };
const seedOf = (r, j) => (r.seed * ROW_MAX + j) * 1931;
// a slow breath of a lit bag's glow, out of step with the others (never a flicker)
const breathe = (el, seed) => el && inStep(el.animate([{ opacity: 0.8 }, { opacity: 1 }], { duration: 3600, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }), 3600 + (seed % 1600), seed);
// in the wind an empty bag rocks, one with its sand only stirs
const rock = (el, k, seed) => inStep(sway(el, 2, { k, origin: "50% 100%" }), Math.round(WIND_SWAY[2].ms * (0.85 + (seed % 300) / 1000)), seed);
const stateAt = (r, j) => Math.max(r.base, r.s[j] || 0);
const placeX = (xs, r, j) => (r.dir > 0 ? xs[j] : xs[xs.length - 1 - j]);
// a bag's own motion: its glow breathing, its rocking in the wind
function stir(el, P, r, j) {
  breathe(el.querySelector(".fa-g"), seedOf(r, j));
  if (P.gust) rock(el, stateAt(r, j) >= 2 ? 0.25 : 1.4, seedOf(r, j));
}
function layRows(run, S, P, rows) {
  return run.decorate({
    id: "farolitos", zone: "top", inset: ROW_INSET, sink: 2, h: 26, data: { rows, P },
    pick: (cards) => cards.filter((c) => rows.has(c.el)),
    grow: (box) => fadeIn(box, LIGHT_MS), leave: fadeOut,
    draw: (box) => {
      const D = box.data, r = D.rows.get(box.card.el), xs = slotXs(box.w);
      if (!r) return;
      let h = "";
      xs.forEach((_, j) => { const s = stateAt(r, j); if (s) h += bagHtml(S, D.P, s, placeX(xs, r, j), box.h, j); });
      box.el.innerHTML = h;
      for (const b of box.el.querySelectorAll(".fa-b")) stir(b, D.P, r, +b.dataset.k);
    },
  });
}
// One place of a row to state s: the bag set (it drops in beside the others,
// which go on as they were), its sand (the picture), its candle (nothing
// shows), lit (a slow fade of its glow and lit picture).
function setPlace(run, X, j, s) {
  const { r, S, P } = X, was = stateAt(r, j);
  r.s[j] = s;
  const b = firstBoxOn(X), el = b && b.el.querySelector(`.fa-b[data-k="${j}"]`);
  if (!b) return;
  if (!el) {
    const xs = slotXs(b.w);
    if (j >= xs.length) return;
    b.el.insertAdjacentHTML("beforeend", bagHtml(S, P, s, placeX(xs, r, j), b.h, j));
    const nu = b.el.lastElementChild;
    stir(nu, P, r, j);
    if (s >= 4) run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], { duration: LIGHT_MS, easing: "ease-in-out" });
    else run.fx(nu.firstChild, [{ transform: "translateY(-8px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 420, easing: "ease-in" });
    return;
  }
  if (s >= 4 && was < 4) {
    el.insertAdjacentHTML("beforeend", litHtml(S, P, 0));
    const l = el.lastElementChild;
    breathe(l.querySelector(".fa-g"), seedOf(r, j));
    run.fx(l, [{ opacity: 0 }, { opacity: 1 }], { duration: LIGHT_MS, easing: "ease-in-out", fill: "forwards" }).finished.then(() => { l.style.opacity = 1; }, () => {});
    return;
  }
  const [k, f] = bagFrame(P, s), u = el.querySelector(".fa-u");
  if (u) setFrame(u, S[k], f);
  if (P.gust && s >= 2 && was < 2) { el.getAnimations().forEach((a) => a.cancel()); rock(el, 0.25, seedOf(r, j)); }
}
// A row standing from an earlier sequence of the window brought up to state
// s, never down: its bags lit one by one come up slowly.
function raise(run, X, s) {
  const { r } = X, b = firstBoxOn(X), n = b ? slotXs(b.w).length : 0;
  for (let j = 0; j < n; j++) if (stateAt(X.r, j) < s) setPlace(run, X, j, s);
  r.base = Math.max(r.base, s);
}
// every place of a row at state s at least (a row's base rises once it is worked to its end)
const rowDone = (r, s) => r.base >= s;
const firstBoxOn = (X) => (X.d && !X.d.dead && X.d.boxes && X.d.boxes.get(X.card.el)) || null;
// The places of the worked row, viewport x, in walk order.
function placesX(X) {
  const b = firstBoxOn(X);
  if (!b) return null;
  const xs = slotXs(b.w).map((x) => b.x + x);
  return X.r.dir > 0 ? xs : xs.reverse();
}

// ---- the people
const FIT = { adult: { umbrella: [4, -16], mouth: [8, 10], glow: 80 }, kid: { umbrella: [2, -14], mouth: [6, 8], glow: 64 } };
// the actors' names (data-sf-actor)
const WHO = { neighbour: { name: "neighbour" }, child: { name: "child" }, lighter: { name: "lighter" }, walker: { name: "walker" }, warmer: { name: "warmer" } };
function actor(X, kind, who, o = {}) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1, fit = kind === "child" ? FIT.kid : FIT.adult;
  return C.actor(S[kind], WHO[who].name, {
    speed: (o.speed || 58) * k, cycle: (o.cycle || 480) / k,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: fit.umbrella, strips: { snow: S[kind + "Snow"] }, glow: fit.glow, mouth: fit.mouth });
      // the taper's flame: a small steady light at its tip
      if (kind === "lighter") run.glow(el.fl, 26, (19 + 1) * 2 + 1, 20);
    },
  });
}
// the front hand's reach ahead of the body's centre, px
const reach = (a, px) => (px + 1) * 2 + 1 - a.w / 2;
// A walk to x on the leg; on ice the one slip of the pass on the first long walk.
async function walkTo(X, a, x) {
  const { C, L, run } = X;
  if (X.slip && Math.abs(x - a.x) > 60) {
    X.slip = false;
    const s = Math.sign(x - a.x), mid = onLeg(L, a.x + s * 20);
    await $(C.walk(a, L, mid));
    C.pose(a, F.slip, s);
    const x0 = a.x;
    a.x = onLeg(L, x0 + s * 30);
    puff(run, x0, L.y - 1, { n: 6, spread: 12, colour: "#eef3fb", dx: -s * 8, ms: 600 });
    await $(C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)"));
    await $(C.wait(300));
  }
  return $(C.walk(a, L, x));
}
const hold = (X, a, f, ms, d = X.dir) => $(X.C.hold([[a, f, d]], ms, 300));
// One person works along the row: dropped in at its start, to each place in
// turn (standing back by `off` px), act(j, x) there, then off the far end.
async function workRow(X, a, off, act, end) {
  const { C, L, dir } = X;
  await $(C.drop(a, L, L.x0, dir));
  const xs = placesX(X);
  if (!xs) return;
  for (let j = 0; j < xs.length; j++) {
    if (stateAt(X.r, j) >= X.P.to) continue;
    await walkTo(X, a, onLeg(L, xs[j] - dir * off));
    C.pose(a, F.stand, dir);
    await act(j, xs[j]);
  }
  X.r.base = Math.max(X.r.base, X.P.to);
  await walkTo(X, a, L.x1);
  if (end) await end();
  return $(C.exit(a, dir));
}

// ---- the scenes (each a castPass on the worked card's leg)
const SCENES = {
  // the small hours, dawn and morning: the bags set out, a scoop of sand in each
  setout: async (X) => {
    const { C, P, run, S } = X, a = actor(X, P.electric ? "neighbourWet" : "neighbour", "neighbour");
    await workRow(X, a, reach(a, 15), async (j, x) => {
      await hold(X, a, F.act, 380);
      setPlace(run, X, j, 1);
      await hold(X, a, F.act, 260);
      if (P.electric) { setPlace(run, X, j, 2); return hold(X, a, F.stand, 200); }
      if (P.gust) await hold(X, a, F.stand, 700); // the empty bag rocks in the wind
      await hold(X, a, F.act2, 200);
      const y = X.L.y - 18;
      for (let k = 0; k < 4; k++) C.wait(k * 90).then((ok) => ok && C.toss(S.grain, 0, { x: x - X.dir * 4, y: y - 4 }, { x: x + (k - 1.5), y: y + 4 }, 2, 380));
      await $(C.wait(420));
      setPlace(run, X, j, 2);
      return hold(X, a, F.act2, 260);
    });
  },
  // the afternoon: a child stands a candle in each bag (straightens each electric one)
  candles: async (X) => {
    const { C, P, run, S } = X, a = actor(X, "child", "child", { speed: 64, cycle: 420 });
    await workRow(X, a, reach(a, 12), async (j, x) => {
      await hold(X, a, F.act, 380);
      if (P.electric) {
        const b = firstBoxOn(X), el = b && b.el.querySelector(`.fa-b[data-k="${j}"]`);
        if (el) run.fx(el, [0, -6, 4, -2, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 700, easing: "ease-in-out" });
      } else await $(C.toss(S.candle, 0, onActor(a, [27, 22]), { x, y: X.L.y - 14 }, 4, 360));
      setPlace(run, X, j, 3);
      return hold(X, a, F.stand, 240);
    });
  },
  // dusk: the taper along the row, each bag lit in turn
  lighting: (X) => lightRow(X),
  // the evening: the rows glowing, the fire by the road, the walkers with their bowls
  night: async (X) => {
    const { C, P } = X;
    const by = { fire: true }, warm = X.fireLeg && P.fire === "embers" ? safe(warmers(X, by)) : null;
    let walk = null;
    const stroll = () => { walk = walk || safe(walkers(X)); };
    // just after rain the row is relit first, the walkers setting off behind the lighter once half of it is lit
    if (P.relight && !rowDone(X.r, P.to)) await lightRow(X, stroll);
    stroll();
    await walk;
    by.fire = false; // the walkers have gone by: the neighbour leaves the fire too
    await warm;
    return C.wait(600);
  },
};
// half(): called once half the row is lit
async function lightRow(X, half) {
  const { P, run } = X, a = actor(X, P.electric ? "lighterBare" : "lighter", "lighter", { speed: 52, cycle: 520 }), n = (placesX(X) || []).length;
  await workRow(X, a, P.electric ? reach(a, 15) : reach(a, 19), async (j) => {
    await hold(X, a, F.act, 320);
    setPlace(run, X, j, 4);
    if (half && j >= (n - 1) / 2) { half(); half = null; }
    return hold(X, a, F.act, 520);
  }, () => hold(X, a, F.stand, 1600, -X.dir)); // a look back along the lit row
}
// one or two walkers stroll past the lit row, stop a moment and sing
async function walkers(X) {
  const { C, L, P, dir } = X, k = P.scarf ? "Scarf" : "";
  const list = [actor(X, "walker" + k, "walker", { speed: 36, cycle: 620 })];
  if (P.walkers > 1) list.push(actor(X, "walker2" + k, "walker", { speed: 36, cycle: 620 }));
  const mid = onLeg(L, (L.x0 + L.x1) / 2);
  const go = async (a, i) => {
    if (i) await $(C.wait(1400));
    await $(C.drop(a, L, L.x0, dir));
    await walkTo(X, a, onLeg(L, mid - dir * i * 26));
    await $(C.hold([[a, [F.act, F.stand, F.act, F.stand], dir]], 2600, 650));
    await walkTo(X, a, L.x1);
    return $(C.exit(a, dir));
  };
  return Promise.all(list.map(go));
}
// one neighbour by the lit fire (none by an unlit one), hands held out to it when it is cold
async function warmers(X, by) {
  const { C, P } = X, L = X.fireLeg, fx = X.fireX();
  if (fx == null) return;
  const a = actor(X, "warmer", "warmer");
  const side = fx - L.x0 > 0 ? 1 : -1, at = onLeg(L, fx - side * 34);
  await $(C.drop(a, L, at, side));
  C.pose(a, F.stand, side);
  for (let t = 0; by.fire && t < 24000; t += 2800) {
    if (P.warm) await $(C.hold([[a, [F.act, F.act2], side]], 2800, 700));
    else { await $(C.wait(2400)); nod(X.run, a); await $(C.wait(400)); }
  }
  C.pose(a, F.stand, side);
  return $(C.exit(a, -side));
}

// No card to stand on: the scene's person along the bottom of the screen.
const STROLLER = { setout: "neighbour", candles: "child", lighting: "lighter", night: "walker" };
function stroll(run, X0) {
  return castPass(run, { side: X0.dir, legs: null }, async (C) => {
    const X = { ...X0, C }, kind = STROLLER[X.P.scene], k = kind === "neighbour" && X.P.electric ? "neighbourWet" : kind;
    await C.stroll(actor(X, k, kind, { speed: 44 }), X0.dir, 11000);
  });
}

// ---- one sequence: one row worked, the others finished
// The rows (st.d) and the fire (st.fire) stand for the window: each
// sequence adds what it needs (a row to work, finished rows up to three),
// brings the rows already standing up to the time of day, never down, and
// the window's end takes them away (a 2 s fade), so a lit bag stays lit.
const live = (x) => !!(x && !x.dead);
async function show(run, ctx) {
  const S = sprites(), st = run.fa || (run.fa = { seq: 0, last: null, d: null, fire: null, n: 0 });
  const P = plan(ctx), look = LOOKS.of(ctx);
  let dir = st.seq++ % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const pass = DECOR.forPass(run.owner), own = ownCard(run);
  const rows = live(st.d) ? st.d.data.rows : new Map(), fireEl = live(st.fire) ? st.fire.data.el : null;
  const pick = (cards, avoid) => pickCard(cards, 150, { own, avoid: avoid.filter(Boolean), room: 60 });
  // work to do: a row not done yet, else a new one; none (the evening): past a row already standing
  const done = P.from < P.to ? [...rows].filter(([, r]) => rowDone(r, P.to)).map(([el]) => el) : [];
  const standing = P.from < P.to ? null : pass.filter((c) => rows.has(c.el));
  const card = (standing && (pick(standing, [st.last, fireEl]) || pick(standing, [fireEl])))
    || pick(pass, [...done, st.last, fireEl]) || pick(pass, [...done, fireEl]) || pick(pass, [st.last, fireEl]) || pick(pass, [fireEl]);
  const fireCard = P.scene !== "night" || !card ? null
    : fireEl ? pass.find((c) => c.el === fireEl) || null
    : pickCard(pass, 120, { own, avoid: [card.el, ...rows.keys()], room: 60 });
  const old = new Set(rows.keys()), row = (base) => ({ base, s: [], dir, seed: st.n++ });
  if (card && !rows.has(card.el)) rows.set(card.el, row(P.from));
  for (const c of upperCards(DECOR.forDecor(run.owner), 120)) {
    if (rows.size >= 3) break;
    if (!rows.has(c.el) && (!fireCard || c.el !== fireCard.el) && c.el !== fireEl) rows.set(c.el, row(P.others));
  }
  let d = live(st.d) ? st.d : null;
  if (d) {
    d.data.P = P;
    const fresh = [...rows.keys()].filter((el) => !old.has(el));
    if (fresh.length) {
      DECOR.redraw(d);
      for (const el of fresh) { const b = d.boxes && d.boxes.get(el); if (b) run.fx(b.el, [{ opacity: 0 }, { opacity: 1 }], { duration: LIGHT_MS, easing: "ease-in-out" }); }
    }
  } else if (rows.size) d = st.d = layRows(run, S, P, rows);
  if (card) dir = rows.get(card.el).dir; // a row standing keeps its order
  const X0 = { run, S, ctx, P, look, dir, slip: P.slip, d };
  for (const el of old) raise(run, { ...X0, r: rows.get(el), card: { el } }, card && el === card.el ? P.from : P.others);
  if (fireCard && !fireEl) st.fire = emberFire(run, fireCard, { id: "fire", sprite: S.fire, frames: FIRE_STATES, lit: FIRE, state: P.fire, glow: 56, at: 0.5, data: { el: fireCard.el }, grow: (box) => fadeIn(box, LIGHT_MS), leave: fadeOut });
  if (!card) { await stroll(run, X0); return run.sleep(1200); }
  st.last = card.el;
  const L = cardLeg(card, dir, 16), fireLeg = fireCard ? cardLeg(fireCard, 1, 16) : null;
  const fireX = () => { const b = live(st.fire) && firstBox(st.fire); return b ? b.x + b.w / 2 : null; };
  const legs = fireLeg ? [L, fireLeg] : [L];
  await castPass(run, { side: dir, legs, stand: F.stand }, (C) => SCENES[P.scene]({ ...X0, C, L, card, r: rows.get(card.el), fireLeg, fireX }));
  await run.sleep(1200);
}

defineSeason({
  id: "farolitos-us",
  name: "Farolitos",
  aka: ["Luminarias"],
  since: "0.3.0",
  cultures: ["usa"],
  date: DATE.fixed(12, 24),
  region: "New Mexico",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    actor: { name: "the lighter", select: '[data-sf-actor="lighter"]' },
    decor: { name: "the rows of lanterns", id: "farolitos", min: 1 },
  },
  internals: {
    ART, sprites, NEIGHBOUR, NEIGHBOUR_WET, WARMER, CHILD, LIGHTER, LIGHTER_BARE, WALKER, WALKER_SCARF, BAG, LAMP, FIRE, FIRE_STATES, F,
    SCENE_OF, ROW, SCENES, sceneOf, plan, bagFrame, litFrame, slotXs, ROW_MAX, ROW_PITCH,
  },
});
} // end of the show's own code
}
