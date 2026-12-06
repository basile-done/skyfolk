// Skyfolk 0.2.8, show file "fireflies": built from src/seasons/fireflies.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "fireflies";
export const helpers = ["fireflies"];
export default function (K) {
"use strict";
const { $, DECOR, PAL, ShowRun, boxesOf, defineSeason, firefly, fireflySwarm, fireflySwarmOut, flyby, follow, fr, frameHtml, lampGlow, lazyArt, out, ownCard, pickCard, px, rise, setFrame } = K;
{ // the show's own code
// fireflies: weather moment, on a clear or partly cloudy night that feels warmer than 16 °C and has no holiday: fireflies drift over the dashboard, their lamps coming up and dying away slowly, and a ginger cat on a card top watches them, swipes at one and misses, and gets it on its nose
//
// Stateless: nothing is remembered between windows. The swarm is the shared
// firefly (helpers/fireflies.js, fireflySwarm), fixed to the screen: it drifts
// over cards and sky alike and ignores scrolling. The cat is one card
// decoration (DECOR via run.decorate) for the whole window, the firefly that
// visits it inside the same box: both fade while the page scrolls and come
// back on the same card, re-measured, as they were (the cat's frame, the
// visitor at its hover spot). Without a card it can sit on (fewer than two
// cards, or none wide enough high enough on the screen) the cat sits on the
// bottom edge of the screen instead, as scenery fixed to it, with no visitor.
// The window's end fades the swarm out (the core: ShowRun.finish), so no
// firefly is removed lit.
// Nothing blinks: every lamp comes up and dies away over at least 2 s.

// ---- art: the cat, 16 × 14 (36 × 32 px with its outline). Head 11 wide (columns 1–11), eyes in row 4.
const FF_PAL = { ...PAL, c: "#e58a34", t: "#b3601d", p: "#f4a6a0", f: "#d9ff6a" }; // coat, stripes, nose, eye-shine
const ROW = ".".repeat(16);
const SIT = [ // looking right
  "..c.......c.....",
  ".ccc.....ccc....",
  ".ccccccccccc....",
  ".ccctccctccc....",
  ".ccfkcccfkcc....",
  ".ccccwpwcccc....",
  "..cccwwwccc.....",
  "...ccccccc......",
  "..ccwwwwwcc.....",
  ".cccwwwwwccc....",
  ".ctcwwwwwctc..c.",
  ".cccwwwwwccc..c.",
  ".cccwwcwwccc.cc.",
  ".ccwwwcwwwccccc.",
];
const LEFT = fr(SIT, { 4: ".cckfccckfcc...." }); // looking left
const CROSS = fr(SIT, { 4: ".ccfkccckfcc...." }); // cross-eyed: the firefly is on its nose
const BLINK = fr(SIT, { 4: ".ccttcccttcc...." }); // eyes shut
const TAIL = fr(SIT, { 10: ".ctcwwwwwctc....", 11: ".cccwwwwwccc..cc" }); // the tail tip flicked down
const REACH = fr(SIT, { // a paw up, at the right
  5: ".ccccwpwcccc.ww.", 6: "..cccwwwccc.cc..", 7: "...ccccccccc....",
  12: ".cccwwcccccc.cc.", 13: ".ccwwwccccccccc.",
});
const LOAF = [ // lying down, looking right
  ROW, ROW, ROW, ROW, ROW, ROW,
  "..c.......c.....",
  ".ccc.....ccc....",
  ".ccccccccccc....",
  ".ccctccctccccc..",
  ".ccfkcccfkcctcc.",
  ".ccccwpwccccccc.",
  "..cccwwwccctccc.",
  ".ccwwccwwcccccc.",
];
const LOAF_L = fr(LOAF, { 10: ".cckfccckfcctcc." });
const SLEEP = fr(LOAF, { 10: ".ccttcccttcctcc." });
const SPRAWL = [ // the heat: flat out, paws stretched both ways
  ROW, ROW, ROW, ROW, ROW, ROW, ROW, ROW,
  "..c.......c.....",
  ".ccc.....ccc....",
  ".ccccccccccc....",
  ".ccfkcccfkccccc.",
  ".ccccwpwcccctcc.",
  "wwcccwwwccccccww",
];
const SPRAWL_L = fr(SPRAWL, { 11: ".cckfccckfccccc." });
const SPRAWL_X = fr(SPRAWL, { 11: ".ccfkccckfccccc." });
const SPRAWL_B = fr(SPRAWL, { 11: ".ccttcccttccccc." });
const CAT = [SIT, LEFT, CROSS, BLINK, TAIL, REACH, LOAF, LOAF_L, SLEEP, SPRAWL, SPRAWL_L, SPRAWL_X, SPRAWL_B];
const F = { SIT: 0, LEFT: 1, CROSS: 2, BLINK: 3, TAIL: 4, REACH: 5, LOAF: 6, LOAF_L: 7, SLEEP: 8, SPRAWL: 9, SPRAWL_L: 10, SPRAWL_X: 11, SPRAWL_B: 12 };
// A "z" for the sleeping cat, 4 × 4, pale blue (PAL g).
const ZED = ["gggg", "..g.", ".g..", "gggg"];
const ART = { cat: { frames: CAT, pal: FF_PAL }, zed: { frames: [ZED] } };
const sprites = lazyArt(ART);

// ---- when: the calendar facts (data), and the same test for a context
// (phaseBy "sun": night as the sun says; without a sun entity the card only
// guesses the phase from the weather state, and there are no fireflies.)
const WHEN = { condition: ["clear-night", "sunny", "partlycloudy"], band: ["mild", "warm", "hot"], phase: "night", phaseBy: "sun" };
const fits = (ctx) => !!ctx && Object.entries(WHEN).every(([k, v]) => [].concat(v).includes(k === "phaseBy" && ctx[k] == null ? "sun" : ctx[k]));
// How many fireflies (3…10, 0 outside the condition): more on a clear sky and
// in the warm and hot bands, half as many in the small hours, 0.6 of that on
// a screen narrower than 600 px.
function count(ctx, width = innerWidth) {
  if (!fits(ctx)) return 0;
  const warm = ctx.band !== "mild";
  let n = ctx.condition === "partlycloudy" ? (warm ? 8 : 6) : warm ? 10 : 8;
  if (ctx.rising === true) n /= 2;
  if (width < 600) n *= 0.6;
  return Math.min(10, Math.max(3, Math.ceil(n - 1e-9)));
}
// The beat of sequence `step` of a window. → { n, pose: sit | sprawl | sleep, beat }
const BEATS = { sit: ["watch", "swipe", "nose", "rest", "rest"], sprawl: ["watch", "nose", "rest"], sleep: ["sleep"] };
function plan(ctx, step = 0) {
  if (!fits(ctx)) return { n: 0, pose: null, beat: null };
  const pose = ctx.rising === true ? "sleep" : ctx.band === "hot" ? "sprawl" : "sit", list = BEATS[pose];
  const s = Math.max(0, Math.floor(+step || 0));
  return { n: count(ctx), pose, beat: s === 0 ? "arrive" : list[(s - 1) % list.length] };
}

// ---- the cat: one decoration, a box of 96 × 60 px on a card top; the cat at its bottom centre
const BOX_W = 96, BOX_H = 60, CAT_X = 30, CAT_Y = 28;
const MUZZLE = { sit: [40, 40], sprawl: [40, 54] }, BACK = [52, 42], ZED_AT = [38, 40], TOP = 4;
const catHtml = (sp, f) => `<div data-cat style="position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden"><div data-climb style="position:absolute;inset:0">${frameHtml(sp, f)}</div></div>`;
const at = (q) => `translate(${Math.round(q[0])}px,${Math.round(q[1])}px)`;
// The visitor in one box, at its hover spot q (fading in over 2 s: fade).
function visitorEl(run, box, q, fade) {
  const v = firefly(run, { parent: box.el, name: null });
  v.style.transform = at(q);
  if (fade) run.fx(v, [{ opacity: 0 }, { opacity: 1 }], { duration: 2000, easing: "ease-in-out", fill: "backwards" });
  return v;
}
function catOn(run, c) {
  const sp = sprites().cat;
  return run.decorate({
    id: "fireflies-cat", zone: "centre-top", w: BOX_W, h: BOX_H, sink: 2, inset: 8,
    data: { frame: F.SIT, visitor: null, card: c.el }, // visitor: its hover spot [x, y] in the box, or null
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      box.el.innerHTML = catHtml(sp, box.data.frame);
      Object.assign(box.el.firstChild.style, { left: `${CAT_X}px`, top: `${CAT_Y}px` });
      if (box.data.visitor) visitorEl(run, box, box.data.visitor, false);
    },
    // It climbs up from behind the card's top edge (its own window clips it).
    grow: (box) => run.fx(box.el.querySelector("[data-climb]"), [{ transform: `translateY(${sp.h}px)` }, { transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" }),
    // The visitor fades (2 s) and the cat climbs down behind the card.
    leave: (g) => Promise.all([...g.querySelectorAll(".db")].map((b) => {
      const v = b.querySelector("[data-firefly]");
      if (v) run.fx(v, [{ opacity: +getComputedStyle(v).opacity }, { opacity: 0 }], { duration: 2000, easing: "ease-in-out", fill: "forwards" });
      return run.fx(b.querySelector("[data-climb]"), [{ transform: "translateY(0)" }, { transform: `translateY(${sp.h}px)` }], { duration: 600, delay: v ? 1400 : 0, easing: "ease-in", fill: "both" }).finished.catch(() => {});
    })),
    keep: () => fits(run.ctx()) && run.due(),
  });
}
// Without a card to sit on: on the bottom edge of the screen (the stage's
// own, no viewport units), fixed to it (scenery: no data-sf-actor); it climbs
// down whenever the window ends normally (run.atEnd).
function catFixed(run) {
  const sp = sprites().cat, el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.dataset.ffCat = "";
  el.style.cssText = `position:absolute;left:50%;bottom:0;margin-left:-${sp.w / 2}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = catHtml(sp, F.SIT);
  run.stage.appendChild(el);
  run.fx(el.querySelector("[data-climb]"), [{ transform: `translateY(${sp.h}px)` }, { transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" });
  run.atEnd(() => climbDown(run, el));
  return el;
}
// The cat comes (on first use): on a card top, else on the bottom edge.
function catUp(run) {
  const cards = DECOR.forDecor(run.owner);
  const c = cards.length >= 2 ? pickCard(cards, 140, { own: ownCard(run), tall: BOX_H, room: BOX_H }) : null;
  const d = c ? catOn(run, c) : null;
  run.ff.cat = d ? (d.dead ? null : { d }) : { el: catFixed(run), fixed: true };
  setPose(run, F.SIT);
  return true;
}
const catHere = (cat) => !!cat && (cat.fixed ? cat.el.isConnected && !cat.el.leaving : !cat.d.dead && !cat.d.leaving);
// The cat goes: the decoration leaves; the one on the bottom edge climbs down.
function catDown(run) {
  const cat = run.ff.cat;
  if (!catHere(cat)) return Promise.resolve();
  return cat.fixed ? climbDown(run, cat.el) : DECOR.retire(cat.d);
}
// The cat on the bottom edge climbs down out of sight (once) and is removed.
function climbDown(run, el) {
  if (el.leaving) return el.leaving;
  if (!el.isConnected) return Promise.resolve();
  return (el.leaving = run.fx(el.querySelector("[data-climb]"), [{ transform: "translateY(0)" }, { transform: `translateY(${sprites().cat.h}px)` }], { duration: 600, easing: "ease-in", fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()));
}
function setPose(run, f) {
  const cat = run.ff.cat, sp = sprites().cat;
  run.ff.frame = f;
  if (!cat) return true;
  if (cat.fixed) setFrame(cat.el, sp, f);
  else {
    cat.d.data.frame = f;
    for (const b of boxesOf(cat.d)) setFrame(b.el.querySelector("[data-cat]"), sp, f);
  }
  return true;
}

// ---- the visitor (only with the cat on a card)
const visitors = (d) => boxesOf(d).map((b) => b.el.querySelector("[data-firefly]")).filter(Boolean);
function visitorIn(run, d, q) {
  if (!d || d.dead || d.data.visitor) return;
  d.data.visitor = q;
  for (const b of boxesOf(d)) visitorEl(run, b, q, true);
}
// Drift to q over ms (facing the way it goes). → after ms, true while the show goes on.
function visitTo(run, d, q, ms, easing = "ease-in-out") {
  if (d && !d.dead && d.data.visitor) d.data.visitor = q; // where a redraw puts it
  for (const v of d ? visitors(d) : []) {
    if (v.move) { try { v.move.commitStyles(); } catch (e) { /* not rendered */ } v.move.cancel(); }
    const x0 = new DOMMatrixReadOnly(v.style.transform || "none").m41;
    if (Math.abs(q[0] - x0) > 1) v.firstChild.style.transform = q[0] < x0 ? "scaleX(-1)" : "";
    v.move = run.fx(v, [{ transform: v.style.transform || at(q) }, { transform: at(q) }], { duration: ms, easing, fill: "forwards" });
  }
  return wait(run, ms);
}
// The visitor fades out (2 s) and is gone.
function visitorOut(run, d, ms = 2000) {
  if (!d || d.dead || !d.data.visitor) return;
  d.data.visitor = null;
  for (const v of visitors(d)) run.fx(v, [{ opacity: +getComputedStyle(v).opacity }, { opacity: 0 }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished.then(() => v.remove(), () => v.remove());
}
// Where the visitor is now (its running transform; no layout read), or null.
function visitorX(d) {
  const v = d && visitors(d)[0], t = v && getComputedStyle(v).transform;
  return t && t !== "none" ? new DOMMatrixReadOnly(t).m41 : null;
}

// ---- small steps; each looks its elements up again (a redraw may have replaced them)
const going = (run) => !run.dead && !(run.ff && run.ff.gone);
const wait = async (run, ms) => (await run.sleep(ms)) && going(run);
async function seq(run, ...steps) {
  for (const s of steps) {
    if (!going(run)) return false;
    const ok = typeof s === "number" ? await wait(run, s) : await s();
    if (ok === false) return false;
  }
  return going(run);
}
const pose = (run, f) => () => setPose(run, f);
const flick = (run, back = F.SIT) => async () => setPose(run, F.TAIL) && (await wait(run, 400)) && setPose(run, back);
function zed(run, d) {
  for (const b of boxesOf(d)) rise(run, b.el, sprites().zed, ZED_AT[0], ZED_AT[1], { up: 22, ms: 2400, cls: "zed" });
}

// ---- the story of a window (plan): arrive, watch, swipe, nose, rest, rest, …
const SCENES = {
  // The fireflies fade in; after 2 s the cat climbs up, looks about (sits, flops in the heat, lies down to sleep in the small hours).
  arrive: (run, d, p) => seq(run, 2000, () => (catHere(run.ff.cat) ? true : catUp(run)), 900,
    ...(p.pose === "sprawl" ? [1000, pose(run, F.SPRAWL), 2500, pose(run, F.SPRAWL_L), 2000, pose(run, F.SPRAWL), 2500]
      : p.pose === "sleep" ? [pose(run, F.LEFT), 900, pose(run, F.SIT), 900, pose(run, F.LOAF), 1500, pose(run, F.LOAF_L), 1500, pose(run, F.SLEEP), 3000]
        : [flick(run), 1500, pose(run, F.LEFT), 1500, pose(run, F.SIT), 1500, flick(run), 2000])),
  // A firefly drifts across above the cat and back; its eyes follow it.
  async watch(run, d, p) {
    const [look, left] = p.pose === "sprawl" ? [F.SPRAWL, F.SPRAWL_L] : [F.SIT, F.LEFT];
    visitorIn(run, d, [6, TOP]);
    let done = false;
    const eyes = (async () => {
      while (!done && going(run)) {
        const x = visitorX(d);
        if (x != null) setPose(run, x + 7 < BOX_W / 2 ? left : look);
        if (!(await run.sleep(250))) return;
      }
    })();
    const ok = await seq(run, () => visitTo(run, d, [76, TOP + 4], 4500), () => visitTo(run, d, [34, TOP + 2], 4500));
    done = true;
    await eyes;
    setPose(run, look);
    return ok && seq(run, ...(p.pose === "sit" ? [flick(run), 800] : [1200]));
  },
  // It comes down to just above the right ear; a paw goes up, too late: it floats out of reach.
  swipe: (run, d) => seq(run, () => (visitorIn(run, d, [34, TOP + 2]), true), 1000, () => visitTo(run, d, [50, 16], 2500), 600,
    () => { visitTo(run, d, [50, TOP], 900, "ease-out"); return wait(run, 200); },
    pose(run, F.REACH), 500, pose(run, F.SIT), 700, pose(run, F.BLINK), 250, pose(run, F.SIT), 800, flick(run),
    () => visitTo(run, d, [30, TOP + 2], 3000)),
  // It sinks onto the muzzle: cross-eyed, the cat holds still for one slow glow; then it lifts off and goes.
  nose(run, d, p) {
    const hot = p.pose === "sprawl", m = MUZZLE[hot ? "sprawl" : "sit"], look = hot ? F.SPRAWL : F.SIT;
    return seq(run, () => (visitorIn(run, d, [34, TOP + 2]), true), () => visitTo(run, d, [m[0], m[1] - 18], 2000), () => visitTo(run, d, m, 2500, "ease-out"),
      pose(run, hot ? F.SPRAWL_X : F.CROSS),
      async () => { const v = visitors(d)[0]; return v ? (await lampGlow(run, v, { up: 2000, hold: 1000, down: 2400 })) && going(run) : wait(run, 5400); },
      () => { setPose(run, look); visitorOut(run, d); return visitTo(run, d, [m[0] - 4, TOP], 2500); },
      400, pose(run, hot ? F.SPRAWL_B : F.BLINK), 250, pose(run, look), 500);
  },
  // It lies down and watches the swarm.
  rest(run, d, p) {
    visitorOut(run, d);
    if (p.pose === "sprawl") return seq(run, pose(run, F.SPRAWL_B), 5000, pose(run, F.SPRAWL_L), 1500, pose(run, F.SPRAWL_B), 4500);
    return seq(run, pose(run, F.LOAF), 3000, pose(run, F.LOAF_L), 2500, pose(run, F.LOAF), 3000, pose(run, F.LOAF_L), 2500);
  },
  // The small hours: it sleeps, a "z" now and then; a firefly settles on its back; once it opens its eyes, looks, sleeps again.
  async sleep(run, d) {
    setPose(run, F.SLEEP);
    let done = false;
    const zs = (async () => { while (!done && going(run)) { zed(run, d); if (!(await run.sleep(3000 + Math.random() * 1000))) return; } })();
    visitorIn(run, d, [BACK[0], TOP]);
    const ok = await seq(run, () => visitTo(run, d, BACK, 3000), 2500, pose(run, F.LOAF_L), 1500, pose(run, F.SLEEP), 4500);
    done = true;
    await zs;
    return ok;
  },
};
// Without cards: the cat on the bottom edge looks left, looks right, blinks, flicks its tail.
function fixedLoop(run, p) {
  const [a, b, c] = p.pose === "sprawl" ? [F.SPRAWL, F.SPRAWL_L, F.SPRAWL_B] : p.pose === "sleep" ? [F.SLEEP, F.LOAF_L, F.SLEEP] : [F.SIT, F.LEFT, F.BLINK];
  return seq(run, pose(run, b), 2500, pose(run, a), 2500, pose(run, c), 300, pose(run, a), 2000, ...(p.pose === "sit" ? [flick(run), 2500] : [2900]));
}

// The weather, the phase or the date no longer fit: the lights fade out and
// the cat goes within about 2 s; the sequence returns (and the window ends).
async function tend(run) {
  while (await run.sleep(1000)) {
    if (fits(run.ctx()) && run.due()) continue;
    run.ff.gone = true;
    run.ff.tending = false;
    fireflySwarmOut(run);
    catDown(run);
    return;
  }
}

// One sequence: the swarm brought to this beat's count, the cat on first
// use, the beat. The end of the window fades the lights out (ShowRun.finish).
async function fireflies(run, ctx) {
  const ff = run.ff || (run.ff = { step: 0, beat: null, frame: null, cat: null, gone: false, tending: false });
  if (!fits(ctx)) return;
  if (ff.gone) Object.assign(ff, { gone: false, cat: null }); // a forced window, its weather back
  if (!(await run.settle(1500))) return;
  const p = plan(ctx, ff.step);
  ff.beat = p.beat;
  fireflySwarm(run, p.n, { name: "firefly" });
  if (!ff.tending) { ff.tending = true; tend(run); }
  if (p.beat !== "arrive" && !catHere(ff.cat)) catUp(run);
  await (ff.cat && ff.cat.fixed ? fixedLoop(run, p) : SCENES[p.beat](run, ff.cat && ff.cat.d, p));
  if (ff.gone) await fireflySwarmOut(run); // the weather went (tend): the lights are out before the window may end
  else if (!run.dead) ff.step++;
}

defineSeason({
  id: "fireflies",
  name: "Fireflies",
  since: "0.2.1",
  about: "An everyday show: on a clear, mild night without a holiday, fireflies drift over the dashboard while a cat tries to catch one.",
  weather: WHEN, // a clear or partly cloudy night in the mild, warm or hot band (and no holiday on the date)
  play: fireflies,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "night", band: "mild" },
    flyby: { name: "a firefly", select: '[data-sf-actor="firefly"]' },
    decor: { name: "the cat", id: "fireflies-cat", min: 1 },
  },
  internals: { WHEN, fits, count, plan, SCENES, CAT, F, ZED, FF_PAL, ART, sprites, BEATS },
});
} // end of the show's own code
}
