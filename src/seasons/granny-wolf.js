// granny-wolf: everyday show, on a grey, foggy, wet or clear evening or night with no holiday: a wolf in a nightcap and nightgown shuffles past, sure that nobody has noticed, while its tail shows
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the wolf 28 × 14, the old lady 16 × 11, both facing right, feet on the bottom row
const WOLF_PAL = { ...PAL, G: "#8b919d", D: "#5b606c", L: "#d3d6dd", f: "#434854", c: "#c3cbe0", P: "#f4c6d6", Q: "#d78fab", R: "#d8436e", m: "#9a62b4", t: "#5f4a86" };
const HEAD = [ // the ears push up a puffy mob cap, wider than the head: a dome, a ribbon, a frill
  "..G..nnnn..G.......",
  ".GGDnnnnnnGGD......",
  ".nnnnnnnnnnnc......",
  "..RRRRRRRRRR.......",
  "nncnncnncnncnn.....",
  "..cGGGGLkGGG.......",
  "...GGGGGGGGGGGGGkk.",
  "...GGGGGLLLLLLLLk..",
];
const PROUD = fr(HEAD, { // nose in the air, eyes shut
  4: "nncnncnncnncnn.kk..",
  5: "..cGGGkkkGGGGGGGk..",
  6: "...GGGGGGGGGGGLL...",
  7: "...GGGGGGLLLL......",
});
const BACK_HEAD = mirror(HEAD);
const GOWN = ["...PPPPPP...", "..PPPPPPPP..", ".PPPPPPPPPP.", ".PPPPPPPPPP.", "nQnQnQnQnQnQ"];
const LUMP = ["...PPPPPP...", ".PPPPPPPPP..", "PPPPPPPPPPP.", "PQQPPPPPPPP.", "nQnQnQnQnQnQ"]; // the tail under it
const BENT = ["..PPPPPP....", ".PPPPPPPP...", "PPPPPPPPPP..", "PPPPPPPPPPP.", "PPPPPPPPPPP.", "PPPPPPPPPPPP", "nQnQnQnQnQnQ"];
const HEM_UP = ["....PPPPPP....", "ffPPPPPPPPPPff", "ffnQnQnQnQnQff"]; // a corner in each paw
const TAIL = [ // the rows from 6 down
  "..GG......",
  ".LLGG.....",
  "LLLGGG....",
  ".LGGGGG...",
  "..GGGGGGG.",
  "...DDGGGGG",
  ".....DDD..",
];
const TAIL_UP = [".LL.......", "LLLG......", "LLGGG.....", ".GGGG.....", "..GGGG....", "..DGGGG...", "...DGGGGG.", "....DGGGGG"]; // from 3
const TAIL_LOW = ["....GGGGGG", ".GGGGGGGGG", "LLGGGGDD..", "LLLGD....."]; // from 10
const TAIL_END = ["LLGG", ".LGG"]; // what still looks out while it is stuffed away
const TAILS = { out: [TAIL, 0, 6], up: [TAIL_UP, 0, 3], low: [TAIL_LOW, 0, 10], end: [TAIL_END, 5, 12] };
const FEET = [ // tiny steps
  [".....ff..ff..."],
  [".....ff....ff."],
  ["......ff.ff..."],
  ["...ff....ff..."],
];
const RUNNING = [
  ["....GG....GG...", "..GGG......GG..", ".ff.........fff"],
  ["......GG.GG....", "......GGGG.....", ".....fff.fff..."],
];
const BASKET = [ // knitting needles, a ball of red wool
  "w...w..",
  ".wrrw..",
  "llrrlll",
  "blblblb",
  ".lllll.",
];
const sheet = (w, h, parts) => parts.reduce((f, [p, x, y]) => stamp(f, p, x, y), blank(w, h));
const ARM = [["QQQff"], 16, 9];
// The wolf put together: tail, feet or running legs, gown, head, arm, basket.
const wolfFrame = ({ tail = "out", feet = 0, gown = GOWN, head = HEAD, hx = 8, hy = 0, arm = ARM, run, basket }) => sheet(28, 14, [
  ...(tail ? [TAILS[tail]] : []),
  ...(run == null ? [[FEET[feet], 7, 13], [gown, 8, 13 - gown.length]] : [[RUNNING[run], 7, 11], [HEM_UP, 7, 8]]),
  [head, hx, hy],
  ...(run == null ? [arm] : []),
  ...(basket ? [[BASKET, 21, 8], [["ff"], 20, 10]] : []),
]);
const PAT = [["..fff", ".ffff", ".QQQ.", ".QQQ.", "QQQQ.", "QQQQ.", "QQQ.."], 17, 3]; // a paw up at the cap's brim
const ASKEW = HEAD.map((r, y) => (y < 5 ? (r + "..").slice(2, 21) : r)); // the cap slid back
const LOW = { tail: "low" }, BACK = { head: BACK_HEAD, hx: 3 }, CARRY = { basket: true, arm: [["QQQff"], 16, 10] };
const LIST = {
  STAND: {}, STEP1: { feet: 1 }, STEP2: { feet: 2 }, STEP3: { feet: 3 },
  LOOK: { ...LOW, ...BACK },
  PAT0: { ...LOW, head: ASKEW, arm: PAT }, PAT1: { ...LOW, arm: [PAT[0], 18, 3] },
  PROUD: { head: PROUD },
  WAGUP: { tail: "up", head: PROUD }, WAGLOW: { ...LOW, head: PROUD },
  SPOT: { ...LOW, ...BACK, hx: 2 },
  GRAB: { ...LOW, ...BACK, arm: [["....QQQQQ", ".fffQQQQ.", ".fff....."], 4, 9] },
  STUFF: { ...BACK, tail: "end", arm: [["....QQQ", "...QQQ.", ".fffQ..", ".fff..."], 6, 9] },
  HID0: { tail: null, gown: LUMP }, HID1: { tail: null, gown: LUMP, feet: 1 },
  BOW: { head: PROUD, hx: 9, hy: 4, gown: BENT, arm: [["QQQff"], 17, 12] },
  CARRY0: CARRY, CARRY1: { ...CARRY, feet: 1 },
  RUN0: { tail: "up", run: 0 }, RUN1: { run: 1 },
  RUNB0: { tail: "up", run: 0, basket: true }, RUNB1: { run: 1, basket: true },
};
const W = Object.fromEntries(Object.keys(LIST).map((k, i) => [k, i]));
const WOLF = Object.values(LIST).map(wolfFrame);

const LADY = [ // a grey bun, a shawl, a long skirt
  "..cc......",
  ".cccc.....",
  "...ccccc..",
  "..ccssss..",
  "..ccssks..",
  "...cssss..",
  ".mmmmss...",
  "mmmmmtttss",
  ".ttttt....",
  "ttttttt...",
  ".kk..kk...",
];
const STEP_FEET = { 10: "..kkkk...." }, EMPTY = fr(LADY, { 7: "mmmmmmm...", 8: ".tttttss.." }); // her hands free
const lady = (body, basket) => sheet(16, 11, [[body, 0, 0], ...(basket ? [[BASKET, 9, 4]] : [])]);
const LADIES = [lady(LADY, true), lady(fr(LADY, STEP_FEET), true), lady(EMPTY), lady(fr(EMPTY, STEP_FEET))];
const ART = { wolf: { frames: WOLF, pal: WOLF_PAL }, lady: { frames: LADIES, pal: WOLF_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "clear-night", "partlycloudy", "fog", "rainy", "pouring"], phase: ["dusk", "night"] };
const PACE = 38, APART = 46; // px a second; between the wolf and the old lady

// Along the edge to x in short stretches (so a change of weather is seen soon), two or four frames of steps.
async function shuffle(S, a, x, [from, n, ms], speed = PACE) {
  const x0 = a.x, dist = Math.abs(x - x0), k = Math.max(1, Math.ceil(dist / 18));
  S.cycle(a, from, n, ms, Math.sign(x - x0) || a.d);
  for (let i = 1; i <= k; i++) await S.go(S.slide(a, x0 + ((x - x0) * i) / k, (dist / k / speed) * 1000));
}

function play(run) {
  const cast2 = {}; // who is out, for the way home
  const goHome = async (S) => { // the hem up in both paws, and off
    const { wolf, old } = cast2;
    if (!wolf) return;
    const r = cast2.basket ? W.RUNB0 : W.RUN0;
    S.pose(wolf, r, S.d);
    await $(S.wait(350));
    const far = S.X(1) + S.d * 80, dist = Math.max(0, (far - wolf.x) * S.d), ms = Math.min(2000, (dist / 150) * 1000);
    S.cycle(wolf, r, 2, 220, S.d);
    const all = [S.slide(wolf, far, ms)];
    if (old) { S.cycle(old, cast2.basket ? 2 : 0, 2, 220, S.d); all.push(S.slide(old, old.x + S.d * dist, ms)); }
    for (const p of all) await $(p);
  };
  return skit(run, { w: 150, h: 30, max: 320, speed: PACE, leave: goHome }, async (S) => {
    const a = (cast2.wolf = S.add(sprites().wolf, "wolf"));
    const pose = async (f, ms) => { S.pose(a, f, S.d); await S.go(S.wait(ms)); };
    const end = S.X(1) + S.d * 30; // out of sight past the far end
    await shuffle(S, a, S.X(0.4), [W.STAND, 4, 360]);
    await pose(W.STAND, 500);
    await pose(W.LOOK, 800); // left, right: nobody?
    await pose(W.STAND, 700);
    await pose(W.LOOK, 600);
    await pose(W.STAND, 500);
    for (let i = 0; i < 3; i++) { await pose(W.PAT0, 260); await pose(W.PAT1, 300); } // the cap, just so
    await pose(W.PROUD, 1100);
    await S.go(S.hold([[a, [W.WAGUP, W.WAGLOW], S.d]], 1500, 250)); // the tail has its own ideas
    await pose(W.SPOT, 300);
    S.mark(a, "bang");
    await S.go(S.wait(700));
    await pose(W.GRAB, 800);
    await pose(W.STUFF, 300);
    await pose(W.GRAB, 200);
    await pose(W.STUFF, 500);
    await pose(W.HID0, 800);
    await shuffle(S, a, a.x + S.d * 40, [W.HID0, 2, 280]);
    await pose(W.HID0, 250);
    for (const [f, ms] of [[W.HID0, 200], [W.STAND, 120], [W.WAGUP, 220], [W.STAND, 700]]) await pose(f, ms); // out it springs again
    if (!S.rare) return shuffle(S, a, end, [W.STAND, 4, 360]);
    const b = (cast2.old = S.add(sprites().lady, "lady"));
    await shuffle(S, b, a.x - S.d * APART, [0, 2, 320], 70);
    S.pose(b, 0, S.d);
    S.pose(a, W.STAND, -S.d); // it turns to her
    await S.go(S.wait(600));
    S.pose(a, W.BOW, -S.d);
    await S.go(S.wait(900));
    cast2.basket = true; // from her hand into its paw
    S.pose(a, W.CARRY0, -S.d);
    S.pose(b, 2, S.d);
    S.mark(b, "heart");
    await S.go(S.wait(1100));
    S.pose(a, W.CARRY0, S.d);
    await S.go(S.wait(500));
    const far = S.X(1) + S.d * (APART + 30), dist = (far - a.x) * S.d, k = Math.max(1, Math.ceil(dist / 18)), x0 = a.x, y0 = b.x;
    S.cycle(a, W.CARRY0, 2, 320, S.d);
    S.cycle(b, 2, 2, 320, S.d);
    for (let i = 1; i <= k; i++) { // side by side, step for step
      const ms = (dist / k / PACE) * 1000, p = S.slide(a, x0 + (S.d * dist * i) / k, ms), q = S.slide(b, y0 + (S.d * dist * i) / k, ms);
      await S.go(p);
      await S.go(q);
    }
  });
}

defineSeason({
  id: "granny-wolf",
  name: "Granny, what big ears",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "night" },
    actor: { name: "the wolf", select: '[data-sf-actor="wolf"]' },
  },
  internals: { WHEN, WOLF, W, LADIES, WOLF_PAL, ART, sprites },
});
