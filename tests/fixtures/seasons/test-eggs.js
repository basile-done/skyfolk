// test-eggs: TEST-ONLY season (never shipped), 25 Sep with a 1-day lead-up and afterglow: proves the eggs helper family before any show depends on it
//
// It lives in tests/fixtures/seasons/ and goes only into the fixtures build
// (tests/.build/fixtures/skyfolk.js). It uses the family the way an Easter
// show would, with a plain stand-in child (no country's Easter), in every
// phase, so that the family's limits are seen by day, on white cards, and
// at night:
//   lead  (24 Sep): the hare with a full pannier hops over the cards and
//                   hides pastel eggs half behind them, three a pass, one
//                   fewer in the pannier for each; once all six are
//                   hidden it sniffs and rests
//   day   (25 Sep): the eggs are hidden (already, when the window opens
//                   on the day); a child with a basket hunts them, by sight
//                   by day, by the glint at dawn, dusk and night, coming
//                   upon them in fog; once all are found, a flyer (a
//                   plain stand-in for a bell) passes and painted eggs
//                   fall onto the cards under it (eggsFall beside the
//                   core's flyby), and the hunt goes on
//   after (26 Sep): cracked eggs and shells on the card tops, the full
//                   basket on a card, the hare hops past, sniffs at the
//                   basket (a stop by x) and rests; then the flyer passes
//                   and painted eggs fall onto the cards, standing

// The child, 10 × 15 art, facing right: walk 0–3, jump 4, slip 5, stand 6, stoop 7 (reaching down).
const TE_TOP = ["...aaaa...", "..aaaaaa..", "..asssss..", "..assssk..", "...ssss...", "..yyyyyy..", "..uuuuuu..", "..uuuuuus.", "..suuuu...", "...kkkk..."];
const TE_STAND = ["..kk..kk..", "..kk..kk..", ".ddd..ddd."];
const TE_LEGS = [
  ["..kk..kk..", ".kk....kk.", ".dd....ddd"], ["...kkk....", "...kk.....", "...ddd...."], ["..kk..kk..", "..kk...kk.", "..dd...ddd"], ["....kkk...", "....kk....", "....ddd..."],
  [".kk...kk..", ".dd....dd.", ".........."], ["kk......kk", "kk......kk", "dd......dd"], TE_STAND, TE_STAND,
];
const TE_ARMS = [{}, {}, {}, {}, { 5: "s.yyyyyy.s", 6: ".uuuuuuuu." }, { 7: "suuuuuuuus" }, {}, { 6: "..uuuuuuu.", 7: "..uuuuuu.s", 8: "...uuuu..s" }];
const TE_CHILD = TE_ARMS.map((a, i) => [...fr(TE_TOP, a), ...TE_LEGS[i]]);
const TE_ART = { child: { frames: TE_CHILD }, childSnow: { frames: snowTop(TE_CHILD, { rel: true }), ring: false } };
const teSprites = lazyArt(TE_ART);
const TE_FRAMES = { walk: 4, jump: 4, slip: 5, stand: 6, stoop: 7 };
// The family's options: the hidden eggs, the fallen ones, the basket's.
const TE_EGGS = { style: "pastel" };
const TE_FALLEN = { style: "painted" };
const TE_BASKET = { ribbon: "#2d5ea8", eggs: ["#f6b6c8", "#b6d8f2", "#c4e8a8", "#f6e08e"] };
const TE_BASKET_AT = [12, 12];

// Pure: the scene of a sequence from the part and what the window has seen
// (st: hidden, how many eggs the hare has hidden; found, all found).
function tePlan(ctx, st = {}) {
  if (ctx.part === "lead") return { scene: (st.hidden || 0) >= 6 ? "sniff" : "hide", sense: null };
  if (ctx.part === "after") return { scene: "shells", sense: null };
  return { scene: st.found ? "fall" : "hunt", sense: eggSense(ctx) };
}

// The window's six spots (made once): hidden by the hare in the lead-up,
// already there on the day.
function teEggs(run, ctx, there) {
  const W = run.te;
  if (W.eggs) return W.eggs;
  const cards = upperCards(DECOR.forDecor(run.owner), 80);
  W.spots = eggSpots(cards, 6).map((s) => ({ ...s, frame: there ? s.i % 5 : -1, egg: s.i % 5 }));
  return (W.eggs = eggsOn(run, W.spots, { sprite: eggArt(TE_EGGS), hidden: true }));
}

async function teHunt(run, ctx) {
  const S = teSprites(), W = run.te, look = LOOKS.of(ctx);
  W.side = -(W.side || -1);
  const r = await eggHunt(run, ctx, {
    eggs: W.eggs, sprite: S.child, name: "child", side: W.side, look, frames: TE_FRAMES,
    wear: { umbrella: [4, -14], glow: 70, mouth: [4, 8], strips: { snow: S.childSnow } },
    basket: basketArt(TE_BASKET).basket, basketAt: TE_BASKET_AT, fill: W.fill || 0,
    onFind: () => { W.fill = (W.fill || 0) + 1; },
  });
  if (W.spots.every((s) => s.found || s.frame < 0)) W.st.found = true;
  return r;
}
// A flyer passes and painted eggs fall onto the cards under it, where it
// is over each spot still to be filled (eggsFall beside flyby). hidden:
// the eggs land half behind the cards (to be hunted), else standing.
async function teFlyover(run, id, hidden) {
  const W = run.te, cards = upperCards(DECOR.forDecor(run.owner), 80), key = `fall:${id}`;
  if (!W[key]) {
    const spots = eggSpots(cards, 4).map((s) => ({ ...s, frac: Math.min(0.9, s.frac + 0.08), egg: s.i % 4, frame: -1 }));
    W[key] = { spots, d: eggsOn(run, spots, { id, sprite: eggArt(TE_FALLEN), hidden }) };
  }
  const F = W[key], flyer = basketArt(TE_BASKET).basket, dir = (W.flyDir = -(W.flyDir || -1)), ms = 4200;
  eggsFall(run, F.d, { dir, w: flyer.w, h: flyer.h, ms, glint: true });
  await flyby(run, { sprite: flyer, name: "flyer", dir, ms });
  return F;
}
// All found: the flyer brings painted eggs to hunt.
async function teFall(run) {
  const W = run.te, F = await teFlyover(run, "fallen-eggs", true);
  if (F.spots.some((s) => s.frame >= 0)) {
    W.eggs = F.d;
    W.spots = F.spots;
    W.st.found = false;
  }
  await run.sleep(800);
}

async function testEggs(run, ctx) {
  run.te = run.te || { st: {} };
  if (!(await run.settle(1500))) return;
  const W = run.te, p = tePlan(ctx, W.st);
  if (p.scene === "shells") {
    const cards = upperCards(DECOR.forDecor(run.owner), 80), art = eggArt(TE_EGGS);
    W.shells = W.shells || eggsOn(run, eggSpots(cards, 4).map((s) => ({ ...s, frame: eggFrame(art, s.i, s.i % 2 ? "shells" : "cracked") })), { id: "shells", sprite: art });
    const basket = basketOn(run, { ...TE_BASKET, fill: BASKET_FULL, avoid: [] }), box = basket && firstBox(basket);
    W.side = -(W.side || -1);
    await harePass(run, ctx, { side: W.side, stops: box ? [{ el: basket.data.el, x: box.x + box.w / 2 }] : [], onStop: (st, a, C) => C.wait(900) });
    if (!(await run.sleep(600))) return;
    await teFlyover(run, "standing-eggs", false);
  } else {
    teEggs(run, ctx, ctx.part === "day");
    if (p.scene === "hide" || p.scene === "sniff") {
      W.side = -(W.side || -1);
      W.pannier = W.pannier != null ? W.pannier : BASKET_FULL;
      await harePass(run, ctx, {
        side: W.side, hide: p.scene === "hide" ? W.eggs : null, n: 3, pannier: basketArt(TE_BASKET).basket, fill: W.pannier,
        onHide: () => { W.st.hidden = (W.st.hidden || 0) + 1; W.pannier = Math.max(0, W.pannier - 1); },
      });
    } else if (p.scene === "fall") await teFall(run);
    else await teHunt(run, ctx);
  }
  await run.sleep(1000);
}

defineSeason({
  id: "test-eggs",
  name: "Test eggs",
  since: "0.2.7",
  about: "A test-only show for the eggs helper family.",
  date: DATE.fixed(9, 25),
  region: "nationwide",
  parts: { lead: 1, after: 1 },
  play: testEggs,
  art: TE_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the hidden eggs", id: "eggs", min: 1 },
  },
  internals: { TE_ART, TE_FRAMES, TE_EGGS, TE_FALLEN, TE_BASKET, tePlan },
});
