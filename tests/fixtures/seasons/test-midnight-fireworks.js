// test-midnight-fireworks: TEST-ONLY season (never shipped), 20–21 Sep with a 1-day lead-up and afterglow: proves the midnight and fireworks helper families before any show depends on them
//
// It lives in tests/fixtures/seasons/ and goes only into the fixtures build
// (tests/.build/fixtures/skyfolk.js). It uses the two families the way a New
// Year show would, with plain stand-in figures (no country's party), and it
// fires in every phase (a show fires only in the evening of its eve), so
// that the family's limits are seen by day, on white cards, and at night:
//   lead  (19 Sep): the clock a little before twelve on a card; paper
//                   poppers go off on two card tops
//   day 0 (20 Sep, the eve): two watchers stand on a card (a decoration of
//                   the show's own); in the evening ("before") the clock
//                   strikes; then, in every phase, a volley in the
//                   weather's rule, never over the watchers: the show's
//                   rocket picture, a ring, a double ring and a willow in
//                   turn, a pair whose first colour is near white, and a
//                   gold finale
//   day 1 (21 Sep): confetti on the cards; in the small hours ("after") the
//                   clock a little past twelve; confetti falls over the
//                   cards; a sweeper walks the cards and sweeps away the
//                   confetti it passes
//   after (22 Sep): less confetti, swept again

// The watchers, 16 × 12 art: two figures side by side, faces up.
const TMF_WATCHERS = [[
  "...uu.....aa....", "..ussu...asss...", "..ssss...ssss...", "...ss.....ss....", "..vvvv...rrrr...", ".vvvvvv.rrrrrr..",
  ".vvvvvv.rrrrrr..", "..vvvv...rrrr...", "..kk.k...kk.k...", "..k..k...k..k...", "..k..k...k..k...", ".kk.kk..kk.kk...",
]];
// The sweeper, 10 × 14, facing right, with a broom held low ahead: walk 0–3.
const TMF_TOP = ["...uuuu...", "..uuuuuu..", "...sssk...", "...ssss...", "..vvvvvv..", ".vvvvvvvb.", ".vvvvvv.b.", "..vvvv..b.", "..aaaa..b.", "........yy"];
const TMF_SWEEPER = [
  ["..a..a....", ".a....a...", ".k....k...", ".........."], ["...aa.....", "...aa.....", "...kk.....", ".........."],
  ["...a..a...", "..a....a..", "..k....k..", ".........."], ["....aa....", "....aa....", "....kk....", ".........."],
].map((legs) => [...TMF_TOP, ...legs]);
// The show's own rocket picture, 3 × 6.
const TMF_ROCKET = [[".r.", "rrr", "rwr", "rrr", ".b.", ".b."]];
const TMF_ART = { watchers: { frames: TMF_WATCHERS }, sweeper: { frames: TMF_SWEEPER }, rocket: { frames: TMF_ROCKET, scale: 1 } };
const tmfSprites = lazyArt(TMF_ART);
// Colours: the bursts' pairs (the last pair's first colour is near white:
// the family swaps it), the finale, the confetti, the clock's bells.
const TMF_PAIRS = [["#ff7aa8", "#ffc94a"], ["#6fdc9a", "#b48cff"], ["#fff1c9", "#8fc8ff"]];
const TMF_FINALE = { n: 2, colours: ["#ffc94a", "#f39a3a"], shape: "willow" };
const TMF_CONFETTI = ["#d63a33", "#2d5ea8", "#f2c443", "#3f9a4a"];
const TMF_BELLS = "#b8863b";

// Pure: the scene of a sequence. → { scene, beat, clock, confetti }
function tmfPlan(ctx) {
  if (ctx.part === "lead") return { scene: "poppers", beat: midnightBeat(ctx, 0), clock: "almost", confetti: 0 };
  if (ctx.part === "after") return { scene: "sweep", beat: null, clock: null, confetti: 0.5 };
  const beat = midnightBeat(ctx, 0);
  if (ctx.dayIndex === 0) return { scene: "eve", beat, clock: "almost", confetti: 0 };
  return { scene: "sweep", beat, clock: beat === "after" ? "past" : null, confetti: 1 };
}

// The watchers on a card: a decoration of the show's own; the volley keeps off them.
function tmfWatchers(run, avoid) {
  if (run.tmfW) return run.tmfW.dead ? null : run.tmfW;
  const S = tmfSprites(), c = upperCards(DECOR.forDecor(run.owner), 120, 0.8).find((k) => !avoid.includes(k.el));
  if (!c) return null;
  return (run.tmfW = run.decorate({
    id: "tmf-watchers", zone: "top-left", w: S.watchers.w, h: S.watchers.h, inset: 20, sink: 2, data: { el: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(S.watchers, 0, 0, 0, { foot: true }); },
  }));
}

// Paper poppers on the two top cards (at the bottom edge without cards).
async function tmfPoppers(run) {
  const cards = upperCards(DECOR.forPass(run.owner), 100, 0.8).slice(0, 2);
  const at = cards.length ? cards.map((c, i) => [c.left + c.width * (0.3 + 0.4 * i), c.top - 2, i ? -1 : 1]) : [[innerWidth / 2, innerHeight - 8, 0]];
  for (const [x, y, dir] of at) {
    if (!(await run.sleep(900))) return;
    popperBurst(run, x, y, TMF_CONFETTI, { dir });
  }
  await run.sleep(2200);
}
// A sweeper walks the card tops and sweeps the confetti it passes (in steps of 30 px).
async function tmfSweep(run, ctx, conf) {
  const S = tmfSprites(), look = LOOKS.of(ctx);
  run.tmfSide = -(run.tmfSide || -1);
  await castPass(run, { side: run.tmfSide, speed: 54 }, async (C, legs) => {
    const a = C.actor(S.sweeper, "sweeper", { dress: (el) => LOOKS.dress(run, el, look, { umbrella: [4, -14], glow: 70, mouth: [4, 8] }) });
    if (!legs) return C.stroll(a, run.tmfSide, 8000);
    if (!(await C.drop(a, legs[0], legs[0].x0, run.tmfSide))) return;
    for (let i = 0; i < legs.length; i++) {
      const g = legs[i], d = Math.sign(g.x1 - g.x0) || 1;
      if (i && !((await C.jump(a, g.x0, g.y, 30 + Math.abs(g.x0 - a.x) * 0.15)) && (C.land(a, g), true))) return;
      for (let x = g.x0; d * (g.x1 - x) > 0;) {
        const nx = d > 0 ? Math.min(g.x1, x + 30) : Math.max(g.x1, x - 30);
        if (!(await C.walk(a, g, nx))) return;
        confettiSweep(conf, g.c.el, x + d * 8, nx + d * 14);
        x = nx;
      }
    }
    await C.exit(a, run.tmfSide);
  });
}

async function tmfPlay(run, ctx) {
  if (!(await run.settle(1500))) return;
  const p = tmfPlan(ctx);
  const clock = p.clock ? clockOn(run, { frame: p.clock, bells: TMF_BELLS }) : null;
  const conf = p.confetti ? confettiOn(run, p.confetti, TMF_CONFETTI) : null;
  if (p.scene === "poppers") await tmfPoppers(run);
  else if (p.scene === "sweep") {
    if (p.beat === "after") confettiFall(run, TMF_CONFETTI, { n: 30, ms: 5000 });
    await tmfSweep(run, ctx, conf);
  }
  else {
    const w = tmfWatchers(run, clock ? [clock.data.el] : []);
    if (p.beat === "before" && clock && !((await run.sleep(1500)) && (await clockStrike(run, clock)))) return;
    await fwVolley(run, ctx, { n: 3, colours: TMF_PAIRS, shape: ["ring", "double", "willow"], finale: TMF_FINALE, sprite: tmfSprites().rocket, avoid: () => fwRects([w]) });
  }
  await run.sleep(1000);
}

defineSeason({
  id: "test-midnight-fireworks",
  name: "Test midnight and fireworks",
  since: "0.2.7",
  about: "A test-only show for the midnight and fireworks helper families.",
  date: DATE.fixed(9, 20, 9, 21),
  region: "nationwide",
  parts: { lead: 1, after: 1 },
  play: tmfPlay,
  art: TMF_ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the clock", id: "clock", min: 1 },
  },
  internals: { TMF_ART, TMF_PAIRS, TMF_FINALE, TMF_CONFETTI, TMF_BELLS, tmfPlan },
});
