// test-tree-sleigh: TEST-ONLY season (never shipped), 10 Sep with a 1-day lead-up and afterglow: proves the tree and sleigh helper families before any show depends on them
//
// It lives in tests/fixtures/seasons/ and goes only into the fixtures build
// (tests/.build/fixtures/skyfolk.js). It uses the two families the way a
// Christmas show would, with plain stand-in figures (no country's bringer):
//   lead  (9 Sep):  a fir with warm candles on one card, dressed a step
//                   further; a walker with a sack walks the card tops and
//                   fills the baskets it stops at (bringerPass without any
//                   sleigh)
//   day   (10 Sep): the finished tree with coloured lights, a star and the
//                   show's gifts under it; the walker goes to a stop the
//                   show placed at the tree's foot (no picture of the
//                   family's), where the show's own beat is awaited: a
//                   second figure comes up to take a present from it in
//                   person, and one more gift stands under the tree; then
//                   the sleigh crosses and drops gifts on the cards
//   after (11 Sep): the tree, the wrappings on the cards, the sleigh far
//                   away heading off

const TTS_PAL = { ...PAL };
// The walker, 12 × 14 art, facing right: cap, face, coat, a sack on the back.
// Frames: walk 0–3, jump 4, slip 5, give 6 (bent to the basket).
const TTS_UP = [
  "....uuuu....", "...uuuuuu...", "....ssssk...", "....sssss...", ".ll.vvvvv...", "llllvvvvvv..",
  "llllvvvvvvs.", "lllbvvvvvv..", ".llbvvvvvv..", "...bkkkkkk..", "....vvvvv...",
];
const TTS_LEGS = [
  ["....aa.aa...", "...aa...aa..", "...kk...kk.."], [".....aaa....", ".....aa.....", ".....kkk...."],
  ["....aa..aa..", "....aa..aa..", "...kk...kk.."], [".....aaa....", "......aa....", "......kkk..."],
];
const TTS_WALKER = [
  ...TTS_LEGS.map((legs) => [...TTS_UP, ...legs]),
  [...fr(TTS_UP, { 5: "llllvvvvvvs.", 6: "llllvvvvvv.." }), "....aaaa....", "...kk..kk...", "............"],
  [...fr(TTS_UP, { 6: "slllvvvvvvvs" }), "...aa..aa...", "..aa....aa..", ".kk......kk."],
  [...fr(TTS_UP, { 6: "llllvvvvvv..", 8: ".llbvvvvvvvs" }), "....aa.aa...", "....aa.aa...", "...kk..kk..."],
];
// A basket on a card: waiting (0) and filled (1), 8 × 7.
const TTS_BASKET = [
  ["........", "........", "........", "l......l", "llllllll", "lbllbllb", ".llllll."],
  ["...y.y..", "....y...", "..rryrr.", "l.rryrrl", "llllllll", "lbllbllb", ".llllll."],
];
// The sleigh's rider, a plain figure in the seat (rows of the sleigh's art).
const TTS_RIDER = ["..uuuu..", ".uuuuuu.", "..sssk..", "..ssss..", ".vvvvvv.", "vvvvvvvv", "vvvvvvvv"];
const TTS_ART = { walker: { frames: TTS_WALKER, pal: TTS_PAL }, basket: { frames: TTS_BASKET } };
const ttsSprites = lazyArt(TTS_ART);
const TTS_FRAMES = { walk: 4, jump: 4, slip: 5, give: 6 };

// The tree's options by part (the lead-up's candles, the day's coloured lights).
const TTS_TREE = {
  lead: { stage: 1, lights: "candles", baubles: ["#c0392b", "u"], topper: "star" },
  day: { stage: 3, lightColours: ["y", "r", "v", "i"], baubles: ["d", "#3a7bd5", "y"], topper: "star" },
  after: { stage: 3, lightColours: ["y", "r", "v", "i"], baubles: ["d", "#3a7bd5", "y"], topper: "star" },
};

const TTS_GIFTS = () => [giftArt("r", "y"), giftArt("#3a7bd5", "n"), giftArt("e", "r")];
// stops: the baskets (the lead-up), or a stop of the show's own at the
// tree's foot, filled in person (the day).
async function ttsWalk(run, ctx, stops, onStop) {
  const S = ttsSprites(), look = LOOKS.of(ctx);
  run.ttsSide = -(run.ttsSide || -1);
  return bringerPass(run, {
    sprite: S.walker, name: "bringer", look, side: run.ttsSide, frames: TTS_FRAMES,
    wear: { umbrella: [8, -12], glow: 90, mouth: [6, 8] },
    stops: stops || { sprite: S.basket, n: 2, id: "tts-baskets" }, onStop,
  });
}
// The hand-over: a second figure walks up to the bringer (a and the cast C
// from the family), takes a present from it, and walks off; one more gift
// stands under the tree. → false once halted.
async function ttsHandOver(run, tree, a, C) {
  const S = ttsSprites(), look = LOOKS.of(run.ctx()), d = a.d, from = a.x + d * 70;
  const k = C.actor(S.walker, "receiver", { dress: (el) => LOOKS.dress(run, el, look, { umbrella: [8, -12], glow: 90, mouth: [6, 8] }) });
  C.place(k, from, a.y, -d);
  if (!(await C.walk(k, null, a.x + d * (a.w + 2), 50)) || !(await C.hold([[a, TTS_FRAMES.give, a.d], [k, TTS_FRAMES.give, -d]], 700))) return false;
  giftsUnder(run, tree, [...TTS_GIFTS(), giftArt("y", "r")]);
  return (await C.walk(k, null, from, 60)) && C.move(k.el, [{ opacity: 1 }, { opacity: 0 }], 300);
}

async function treeSleigh(run, ctx) {
  if (!(await run.settle(1500))) return;
  const part = ctx.part, tree = treeOn(run, { ...TTS_TREE[part], stage: part === "lead" ? 1 : 3 });
  if (part === "lead") {
    if (await run.sleep(1200)) treeDress(run, tree, 2);
    await ttsWalk(run, ctx);
  } else if (part === "day") {
    const under = giftsUnder(run, tree, TTS_GIFTS());
    const foot = { id: "tts-foot", ms: 300 };
    bringerStops(run, foot, { at: under ? [{ decor: under }] : [] });
    const r = await ttsWalk(run, ctx, foot, (spot, a, C) => ttsHandOver(run, tree, a, C));
    if (r.done && (await run.sleep(1500))) await sleighPass(run, { look: LOOKS.of(ctx), dir: r.dir, rider: TTS_RIDER, gifts: [giftArt("r", "y"), giftArt("u", "n")] });
  } else {
    wrapsOn(run, { tree, cards: 2 });
    if (await run.sleep(1200)) await sleighAway(run, ctx, { rider: TTS_RIDER });
  }
  await run.sleep(1000);
}

defineSeason({
  id: "test-tree-sleigh",
  name: "Test tree and sleigh",
  since: "0.2.7",
  about: "A test-only show for the tree and sleigh helper families.",
  date: DATE.fixed(9, 10),
  region: "nationwide",
  parts: { lead: 1, after: 1 },
  play: treeSleigh,
  art: TTS_ART,
  selftest: {
    part: "day",
    actor: { name: "bringer", select: '[data-sf-actor="bringer"]' },
    flyby: { name: "sleigh", select: '[data-sf-actor="sleigh"]' },
    decor: { name: "tree", id: "tree", min: 1 },
  },
  internals: { TTS_ART, TTS_TREE, TTS_RIDER, TTS_FRAMES },
});
