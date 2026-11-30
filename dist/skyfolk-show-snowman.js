// Skyfolk 0.1.2-beta.1, show file "snowman": built from src/seasons/snowman.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "snowman";
export default function (K) {
"use strict";
const { DECOR, PAL, defineSeason, fr, lazyArt, puff } = K;
{ // the show's own code
// snowman: weather moment, while it snows and no holiday is on: a snowman is built up step by step on a card (a second on another card if the window is long), with snow caps; it melts when the snow stops or the window ends
//
// Stateless: nothing is remembered between windows; each window builds its
// snowmen afresh while the condition holds. The snowmen are card decorations
// (DECOR via run.decorate): they fade while the page scrolls and come back on
// the same card, re-measured, at the stage they had reached.

// ---- art: 17 × 22, built in 8 steps (base, middle, head, coal, carrot, arms, scarf, hat)
const SNOW_PAL = { ...PAL, i: "#d3deea", c: "#ee8a2c" }; // i: snow in shade, c: carrot
const ROW = ".".repeat(17);
const MAN = [
  "......kkkkk......", "......kkkkk......", "......krrrk......", "....kkkkkkkkk....", // hat
  "......nnnnn......", ".....nknnnkn.....", ".....nnnccccc....", ".....innnnni.....", // head: eyes, carrot
  ".....rrrrrrr.....", "....nnnnrrnnn....", "b..nnnnnrrnnnn..b", ".b.nnnnnknnnnn.b.", // scarf, arms, button
  "..bnnnnnnnnnnnb..", "...innnnknnnni...", "....iinnnnnii....", // middle ball
  "...nnnnnnnnnnn...", "..nnnnnnnnnnnnn..", "..nnnnnnnnnnnnn..", "..nnnnnnnnnnnnn..", // base ball
  "..innnnnnnnnnni..", "...iinnnnnnnii...", ".....iiiiiii.....",
];
// Each step, from the finished snowman backwards: take the newest piece away.
const NO_HAT = fr(MAN, { 0: ROW, 1: ROW, 2: ROW, 3: ROW });
const NO_SCARF = fr(NO_HAT, { 8: "......nnnnn......", 9: "....nnnnnnnnn....", 10: "b..nnnnnnnnnnn..b" });
const NO_ARMS = fr(NO_SCARF, { 10: "...nnnnnnnnnnn...", 11: "...nnnnnknnnnn...", 12: "...nnnnnnnnnnn..." });
const NO_NOSE = fr(NO_ARMS, { 6: ".....nnnnnnn....." });
const NO_COAL = fr(NO_NOSE, { 5: ".....nnnnnnn.....", 11: "...nnnnnnnnnnn...", 13: "...innnnnnnnni..." });
const NO_HEAD = fr(NO_COAL, { 4: ROW, 5: ROW, 6: ROW, 7: ROW, 8: ROW });
const BASE = fr(NO_HEAD, { 9: ROW, 10: ROW, 11: ROW, 12: ROW, 13: ROW, 14: ROW });
const STAGES = [BASE, NO_HEAD, NO_COAL, NO_NOSE, NO_ARMS, NO_SCARF, NO_HAT, MAN];
const ART = { snowman: { frames: STAGES, pal: SNOW_PAL } };
const sprites = lazyArt(ART);

const STEP_MS = 1600;
const snowing = (run) => run.ctx().family === "snow";

// One snowman: a decoration on card c (by its element, so it follows the card
// through re-measuring), at a fraction `at` along its top edge.
function snowmanOn(run, c, at) {
  const sp = sprites().snowman;
  return run.decorate({
    id: "snowman", zone: "centre-top", at, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { stage: 0, card: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      box.el.style.overflow = "hidden";
      box.el.style.transformOrigin = "50% 100%";
      box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-box.data.stage * sp.w}px)">`;
    },
    // Melting: it sinks and spreads into the snow, then is gone.
    leave: (g) => Promise.all([...g.querySelectorAll(".db")].map((el) => run.fx(el, [{ transform: "scale(1,1)", opacity: 1 }, { transform: "scale(1.25,.2)", opacity: 0 }], { duration: 1400, easing: "ease-in", fill: "forwards" }).finished)),
    keep: () => snowing(run),
  });
}

// Add the pieces one by one, with a little pop and a puff of snow each time.
async function build(run, d) {
  const sp = sprites().snowman;
  for (let s = 0; s < STAGES.length; s++) {
    if (d.dead || !snowing(run)) return false;
    d.data.stage = s;
    for (const box of d.boxes.values()) {
      box.el.firstChild.style.transform = `translateX(${-s * sp.w}px)`;
      run.fx(box.el, [{ transform: "scale(1.1,.9)" }, { transform: "scale(1,1)" }], { duration: 280, easing: "ease-out" });
      puff(run, box.x + box.w / 2, box.y + box.h - 4, { parent: d.g, n: 5, spread: 22 });
    }
    if (!(await run.sleep(STEP_MS))) return false;
  }
  return true;
}

// A card for the next snowman: wide enough, in the upper part of the screen,
// not one that already has a snowman; one of the top four at random.
function pickCard(cards, used) {
  const ok = cards.filter((c) => c.width >= 120 && !used.has(c.el) && c.top < innerHeight * 0.75).sort((a, b) => a.top - b.top || a.left - b.left);
  return ok.length ? ok[Math.floor(Math.random() * Math.min(4, ok.length))] : null;
}

// One sequence: build the next snowman (the first always; a second one if
// at least 25 s of the window are left), otherwise the snowmen give a little
// hop and the sequence rests.
async function snowman(run, ctx) {
  const st = run.snowmen || (run.snowmen = []);
  if (ctx.family !== "snow") return;
  const room = st.length === 0 || (st.length < 2 && run.left() > 25000);
  if (room) {
    if (!(await run.settle(1500))) return;
    const cards = DECOR.forPass(run.owner), c = cards.length >= 2 ? pickCard(cards, new Set(st.map((d) => d.data.card))) : null;
    if (!c) { await run.sleep(3000); return; }
    const d = snowmanOn(run, c, 0.3 + Math.random() * 0.4);
    if (d.dead) return;
    st.push(d);
    await build(run, d);
    return;
  }
  for (const d of st) for (const box of d.boxes.values()) run.fx(box.el, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
  await run.sleep(3000);
}

defineSeason({
  id: "snowman",
  name: "Snowman",
  weather: { family: "snow" }, // whenever it snows (and no holiday is on)
  snowCaps: true,
  play: snowman,
  art: ART,
  selftest: {
    weather: { condition: "snowy" },
    caps: true,
    decor: { name: "snowman", id: "snowman", min: 1 },
  },
  internals: { MAN, STAGES, SNOW_PAL, ART, sprites, pickCard, STEP_MS },
});
} // end of the show's own code
}
