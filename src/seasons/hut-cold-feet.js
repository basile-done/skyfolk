// hut-cold-feet: everyday show, at dusk or night in cold fog, cloud or snow with no holiday: a little hut on chicken legs tiptoes in, hops and rubs its blue toes, turns round like a hen, sits down on them and lets its window go dark
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 20 × 14, facing right, feet on the bottom row. d, f: roof and its
// light edge; l, b: the logs; c: chimney; W in the frame a: the window glass; y, j: the near and far leg, u, v: their cold toes
const HUT_PAL = { ...PAL, W: "#fff6b8", c: "#a39a92", f: "#b8453c", j: "#c8891c", q: "#c9a86a", i: "#7d6a52", x: "#2a2630", h: "#f0c898", t: "#cf9560", u: "#6db6f2", v: "#4687c9" };
const ROOF = [ // the long side; the chimney leans
  "..ccc...............",
  "...cc.ffffffff......",
  "....ccdddddddddd....",
  "...dddddddddddddd...",
  "..ffffffffffffffff..",
];
const WALLS = [
  "....lllllaaaaaal....",
  "....lllllaWWWWal....",
  "....bbbbbaWWWWab....",
  "....lllllaWWWWal....",
  "....lllllaaaaaal....",
];
const LEGS = {
  stand: [
    "......jj....yy......",
    ".....jj....yy.......",
    "......jj....yy......",
    ".....vvvv...uuuu....",
  ],
  near: [ // the near foot drawn right up
    "......jj....yyyyy...",
    ".....jj......uuuu...",
    "......jj............",
    ".....vvvv...........",
  ],
  far: [
    "......jjjj..yy......",
    ".......vvvvyy.......",
    "............yy......",
    "............uuuu....",
  ],
  reach: [ // the near foot put out in front
    "......jj....yy......",
    ".....jj.......yy....",
    "......jj........yy..",
    ".....vvvv........uuu",
  ],
  rake: [ // and raked far back
    "......jj...yy.......",
    ".....jj..yy.........",
    "......jyy...........",
    "..uuuuvvv...........",
  ],
  half: [ // knees out, the hut two rows lower
    "....jjj......yyy....",
    "....vvvv....uuuu....",
  ],
  front: [ // too cold to stand on: the near foot held out in front, toes up
    "......jj....yyyy.uu.",
    ".....jj........yyuu.",
    "......jj.........uu.",
    ".....vvvv...........",
  ],
  back: [ // the far foot kicked up behind
    ".vv.jjjj....yy......",
    ".vvjj......yy.......",
    ".vv.........yy......",
    "............uuuu....",
  ],
  rub: [ // the near foot rubbed up and down the other shin
    "......jj.yyyyy......",
    ".....uuuuy..........",
    "......jj............",
    ".....vvvv...........",
  ],
  rub2: [
    "......jj....yy......",
    ".....jj..yyyy.......",
    ".....uuuuy..........",
    ".....vvvv...........",
  ],
};
const BODY = [...ROOF, ...WALLS];
const stood = (legs) => [...BODY, ...LEGS[legs]];
const END_LEGS = [
  ".....yy......yy.....",
  "......y......y......",
  ".....y........y.....",
  "....uuuu....uuuu....",
];
const gable = (walls, at) => stamp([ // the gable end
  blank(20, 1)[0],
  "........ffff........",
  "......ffddddff......",
  "....ffddddddddff....",
  "..ffddddddddddddff..",
  ...walls,
  ...END_LEGS,
], ["ccc", ".cc", ".cc"], at, 0);
const FRONT = gable([
  "....lllaaaaaalll....",
  "....lllaWWWWalll....",
  "....bbbaWWWWabbb....",
  "....lllaWWWWalll....",
  "....lllaaaaaalll....",
], 4);
const REAR = gable(["l", "l", "b", "l", "l"].map((c) => "...." + c.repeat(12) + "...."), 13);
const low = (n) => [...blank(20, n), ...BODY];
const HALF = [...low(2), ...LEGS.half];
const SAT = [...low(3), ".....jjjaaaayyyy...."], NUMB = [...low(3), ".....vvvaaaauuuu...."]; // its feet warm, and still cold
// the body leaning: the top rows go k px further than the foot of the walls
const lean = (rows, k, from, to) => rows.map((row, y) => {
  if (y > to) return row;
  const n = Math.round(k * Math.min(1, (to - y + 1) / (to - from + 1) + 0.25));
  return n > 0 ? ".".repeat(n) + row.slice(0, -n) : row.slice(-n) + ".".repeat(-n);
});
const lit = (rows, ch) => rows.map((r) => r.replace(/W/g, ch));
const HUT = [
  stood("near"), stood("stand"), stood("far"), stood("stand"), // 0–3: the tiptoe
  stood("reach"), stood("rake"), // 4, 5: the hen's scrape
  FRONT, REAR, // 6, 7: turning
  HALF, // 8
  SAT, lit(SAT, "q"), lit(SAT, "i"), lit(SAT, "x"), // 9–12: sat, the window lit … dark
  lean(NUMB, -2, 3, 12), lean(NUMB, 2, 3, 12), // 13, 14: settling
  lean(stood("stand"), 2, 0, 9), // 15: a look down
  stood("front"), stood("back"), // 16, 17: hopping from foot to foot
  lean(stood("rub"), 1, 0, 9), stood("rub2"), // 18, 19: rubbing and shivering
  NUMB, // 20
];
const EGG = [ // a tiny window and a door to the ground
  "...hhh...",
  "..hhhhh..",
  ".hhhhhht.",
  ".bbbhhht.",
  "hbyyhkkht",
  "hbyyhkktt",
  ".hhhhkkt.",
  "..hhhkk..",
];
const F = { STAND: 1, REACH: 4, RAKE: 5, FRONT: 6, REAR: 7, HALF: 8, SAT: 9, DARK: 12, LEFT: 13, RIGHT: 14, LOOK: 15, FRONT_UP: 16, BACK_UP: 17, RUB: 18, NUMB: 20 };
const ART = { hut: { frames: HUT, pal: HUT_PAL }, egg: { frames: [EGG], pal: HUT_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["fog", "snowy", "cloudy", "snowy-rainy"], band: ["freezing", "cold", "cool"], phase: ["dusk", "night"] };

// Its feet are cold: short runs of quick high steps (so it can stop between).
async function tiptoe(S, a, x) {
  const x0 = a.x, n = Math.max(1, Math.round(Math.abs(x - x0) / 30));
  for (let i = 1; i <= n; i++) await S.go(S.walk(a, S.leg, x0 + ((x - x0) * i) / n));
}
async function frames(S, a, list, d = S.d) {
  for (const [f, ms] of list) {
    S.pose(a, f, d);
    await S.go(S.wait(ms));
  }
}
const settleDown = async (S, a, d) => {
  await frames(S, a, [[F.HALF, 280]], d);
  S.down_ = true;
  await frames(S, a, [[F.NUMB, 400], [F.LEFT, 340], [F.RIGHT, 340], [F.LEFT, 340], [F.RIGHT, 340], [F.NUMB, 300], [F.SAT, 900]], d);
};
const asleep = async (S, a, d) => {
  await frames(S, a, [[F.SAT + 1, 550], [F.SAT + 2, 550], [F.DARK, 700]], d);
  S.mark(a, "zed", { at: 6 });
  await S.go(S.wait(900));
  S.mark(a, "zed", { at: 10 });
  await S.go(S.wait(1600));
};

// The weather went: it gets to its feet and stalks off by the nearer end.
async function stalkOff(S) {
  const a = S.hut, { x0, x1 } = S.leg;
  if (!a || (a.x - x0) * S.d < -a.w / 2) return; // not on the card yet: it does not come
  if (S.down_) {
    for (let f = a.f_ - 1; f >= F.SAT; f--) { S.pose(a, f); await $(S.wait(80)); } // the light comes back up
    S.pose(a, F.HALF);
    await $(S.wait(200));
  }
  S.pose(a, F.STAND);
  await $(S.wait(150));
  const back = Math.abs(a.x - x0), on = Math.abs(x1 - a.x);
  a.cycle = 260; // quicker steps for the quicker pace
  await $(S.off(a, back < on ? -S.d : S.d, Math.max(90, Math.min(back, on) / 2.2)));
}

function play(run) {
  return skit(run, { w: 150, h: 30, max: 340, speed: 34, cycle: 440, stand: F.STAND, leave: stalkOff }, async (S) => {
    const a = S.add(sprites().hut, "hut");
    S.hut = a;
    const pose = S.pose;
    S.pose = (b, f, d) => { if (b === a) a.f_ = f >= F.SAT && f <= F.DARK ? f : F.SAT; pose(b, f, d); };
    await tiptoe(S, a, S.X(0.45));
    await S.go(S.wait(500));
    for (let i = 0; i < 4; i++) { // the ground is cold: hop, one foot up, hop, the other
      const f = i % 2 ? F.BACK_UP : F.FRONT_UP;
      await S.go(S.jump(a, a.x, a.y, 5, f, 200));
      await frames(S, a, [[f, 380]]);
    }
    await frames(S, a, [[F.STAND, 300]]);
    for (let i = 0; i < 6; i++) await frames(S, a, [[F.RUB, 130], [F.RUB + 1, 130]]); // rubs them, shivering
    await frames(S, a, [[F.STAND, 500]]);
    for (let i = 0; i < 2; i++) { // it scrapes, like a hen
      await frames(S, a, [[F.REACH, 240]]);
      puff(S.run, a.x - S.d * 14, a.y);
      await frames(S, a, [[F.RAKE, 280]]);
    }
    await frames(S, a, [[F.STAND, 400]]);
    for (let i = 0; i < 3; i++) { // round and round and round
      await frames(S, a, [[F.FRONT, 200]]);
      await frames(S, a, [[F.STAND, 200]], -S.d);
      await frames(S, a, [[F.REAR, 200], [F.STAND, 220]]);
    }
    await S.go(S.wait(500));
    await settleDown(S, a, S.d);
    await asleep(S, a, S.d);
    if (S.rare) { // what has it been sitting on?
      const egg = S.add(sprites().egg, "egg");
      S.floor.insertBefore(egg.el, a.el);
      S.pose(egg, 0, 1); // its one frame (the stage stands a new actor on the hut's)
      S.place(egg, a.x, a.y, 1);
      await frames(S, a, [[F.SAT + 2, 250], [F.SAT + 1, 250], [F.SAT, 500], [F.HALF, 300], [F.STAND, 400]]);
      S.down_ = false;
      await tiptoe(S, a, a.x + S.d * 44);
      await S.go(S.wait(500));
      await frames(S, a, [[F.STAND, 600], [F.LOOK, 900], [F.STAND, 350], [F.LOOK, 1100], [F.STAND, 500]], -S.d);
      await tiptoe(S, a, egg.x);
      await S.go(S.wait(300));
      await settleDown(S, a, -S.d);
      await asleep(S, a, -S.d);
    }
    await S.go(S.move(S.floor, [{ opacity: 1 }, { opacity: 0 }], 1200));
  });
}

defineSeason({
  id: "hut-cold-feet",
  name: "The hut with cold feet",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "fog", phase: "dusk", band: "freezing" },
    actor: { name: "the hut", select: '[data-sf-actor="hut"]' },
  },
  internals: { WHEN, HUT, EGG, F, HUT_PAL, ART, sprites },
});
