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
//                   show's gifts under it; the walker again; the sleigh
//                   crosses and drops gifts on the cards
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
  day: { stage: 3, lightColours: ["y", "r", "v", "e"], baubles: ["d", "#3a7bd5", "y"], topper: "star" },
  after: { stage: 3, lightColours: ["y", "r", "v", "e"], baubles: ["d", "#3a7bd5", "y"], topper: "star" },
};

async function ttsWalk(run, ctx) {
  const S = ttsSprites(), look = LOOKS.of(ctx);
  run.ttsSide = -(run.ttsSide || -1);
  return bringerPass(run, {
    sprite: S.walker, name: "bringer", look, side: run.ttsSide, frames: TTS_FRAMES,
    wear: { umbrella: [8, -12], glow: 90, mouth: [6, 8] },
    stops: { sprite: S.basket, n: 2, id: "tts-baskets" },
  });
}

async function treeSleigh(run, ctx) {
  if (!(await run.settle(1500))) return;
  const part = ctx.part, tree = treeOn(run, { ...TTS_TREE[part], stage: part === "lead" ? 1 : 3 });
  if (part === "lead") {
    if (await run.sleep(1200)) treeDress(run, tree, 2);
    await ttsWalk(run, ctx);
  } else if (part === "day") {
    giftsUnder(run, tree, [giftArt("r", "y"), giftArt("#3a7bd5", "n"), giftArt("e", "r")]);
    const d = await ttsWalk(run, ctx);
    if (await run.sleep(1500)) await sleighPass(run, { look: LOOKS.of(ctx), dir: d, rider: TTS_RIDER, gifts: [giftArt("r", "y"), giftArt("u", "n")] });
  } else {
    wrapsOn(run, { tree, cards: 2 });
    if (await run.sleep(1200)) await sleighAway(run, ctx, { rider: TTS_RIDER });
  }
  await run.sleep(1000);
}

defineSeason({
  id: "test-tree-sleigh",
  name: "Test tree and sleigh",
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
