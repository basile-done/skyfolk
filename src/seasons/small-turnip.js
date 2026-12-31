// small-turnip: everyday show, on a cold to mild, cloudy or windy morning or afternoon with no holiday: a dog, a cat and a mouse pull together at a huge tuft of leaves, out comes a very small turnip, and all three fall over
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art, all facing right, feet on the bottom row
const TURNIP_PAL = { ...PAL, p: "#a8713f", c: "#e8912d", C: "#b4631a", m: "#aeb2bd", q: "#e78fa0", L: "#7cc653", D: "#2c6e34", P: "#9b47ad" };
const walk = (top, a, b, c) => [a, b, a, c].map((rows) => top.concat(rows)); // three walking frames, and standing
const DOG_BODY = [
  "..........ppp...",
  ".........appkp..",
  "p.......aapppwwk",
  "pp......aappwwww",
  ".p......aappww..",
  ".pppppppppppp...",
  "..ppppppppppp...",
  "..pppppppppww...",
];
const DOG = [
  ...walk(DOG_BODY, ["..pp.pp..pp.pp..", "..p..p...p..p...", "..pp.pp..pp.pp.."], ["..pp.pp..pp.pp..", ".pp...p..p...pp.", ".pp...pp.pp..pp."], ["...pppp...pppp..", "....pp.....pp...", "....ppp....ppp.."]),
  [ // 4: up on its hind legs, its paws on what it holds
    "......ppp.......", ".....appkp......", "....aapppwwk....", "....aappwwww....", "....aappp.......", "....ppppppppppww",
    "...ppppwpppppp..", "p..ppppww.......", "pppppppp........", "...ppppppp......", "...ppp..ppp.....",
  ],
  [ // 5: leaning back, heels dug in
    "................", "..ppp...........", ".appkp..........", "aapppwwk........", "aappwwww........", "aapppp..........",
    ".pppppppppppppww", "..pppwwppppppp..", "...pppwwpp......", "p..ppppppppp....", "ppppp....pppppp.",
  ],
  [ // 6: flat on its back, the paws in the air
    "................", "................", "................", "........ww...ww.", "........pp...pp.", "........pp...pp.",
    "..aa....pp...pp.", ".aappp.pwwwwwpp.", "wpkppaappwwwwppp", "kwwppaapppppppp.", ".wwpp...ppppp.pp",
  ],
  [ // 7: sitting, a paw on what it holds
    "......ppp.......", ".....appkp......", "....aapppwwk....", "....aappwwww....", "....aappp.......", ".....ppppppppww.",
    "....pppwwppp....", "...ppppwwpp.....", "..ppppppppp.....", "p.pppppp.pp.....", "pppppppp.ppp....",
  ],
];
const CAT_BODY = [
  "..........c..c",
  "cc........cccc",
  ".c........cckc",
  ".c........ccwk",
  ".c.........ww.",
  "..cCccCccCc...",
  "..cCccCcccc...",
  "..cccccccwc...",
];
const CAT = [
  ...walk(CAT_BODY, ["..c.c...c.c...", "..c.c...c.c..."], ["..c.c...c.c...", ".c...c.c...c.."], ["...cc....cc...", "...cc....cc..."]),
  [".....c..c.....", ".....cccc.....", "....ccckc.....", "c...cccwwk....", "c....cww......", "c...cccccccccw", "c...cCcccccc..", ".cccccCcw.....", "...ccccc......", "...cc..ccc...."],
  [".c..c.........", ".cccc.........", "ccckc.........", "cccwwk........", ".cww..........", "..ccc.........", "..cccccccccccw", "c..cCcccc.....", "c..ccccccc....", ".ccccc...cccc."],
  ["..............", "..............", "..............", "........ww..ww", "........cc..cc", "c..c....cc..cc", "cccc....cc..cc", "ckccccccwwwccc", "kwwcccCwwwwcCc", ".ccc.ccccccc.c"],
  [".....c..c.....", ".....cccc.....", "....ccckc.....", "....cccwwk....", ".....cww......", "....cccc......", "...cCcccw.....", "c..cccccw.....", "c..cCcccww....", ".cccccccccc..."],
];
const MOUSE_BODY = [
  "......mm....",
  ".....mqqm...",
  ".....mqqmm..",
  "...mmmmmmkm.",
  "..mmmmmmmmmq",
  "q.mmmmmmmm..",
];
const MOUSE = [
  ...walk(MOUSE_BODY, ["q..m.m.m....", ".qqm.m.m...."], ["q..m.m.m....", ".qm...m..m.."], ["q...mm.mm...", ".qq.mm.mm..."]),
  ["...mm.......", "..mqqm......", "..mqqmm.....", "...mmmkm....", "...mmmmmq...", "...mmmmmmmmq", "q.mmmmm.....", ".qqmm.mm...."],
  [".mm.........", "mqqm........", "mqqmm.......", ".mmmkm......", ".mmmmmq.....", "..mmmmmmmmmq", "q.mmmm......", ".qqqmmm.mm.."],
  ["............", "............", "............", "......qq.qq.", "mm....mm.mm.", "qqm...mm.mm.", "mqkmmmmmmmmq", "qmmmmmmmmm.q"],
  ["...mm.......", "..mqqm......", "..mqqmm.....", "...mmmkm....", "...mmmmmq...", "..mmmww.....", "q.mmmmmm....", ".qqmmmmmm..."],
  ["mmm....mmm..", "mqqm..mqqm..", "mqqmmmmqqm..", ".mmkmmkmm...", "..mmmqmm....", "...mwwm...q.", "..mmwwmm..q.", "..mm..mmqq.."], // 8: it looks out at us
];
// the tuft: 24 wide, its stalks in the middle
const LEAVES = [
  "..........LLL...........",
  ".....LL..LLLLL...eee....",
  "...LLLLL.LLLLL..eeeee...",
  "..LLLLLLL.LLDL.eeeeeee..",
  "..LLLLLDLLLLDLeeeeDeeee.",
  "...LLLLLDLLLDeeeeDeeee..",
  ".ee..LLLLDLLDeeeDeee....",
  ".eeee..LLLDDDeDDee..LLL.",
  "eeeeeee..LDDeDDee.LLLLLL",
  "eeeeDDeee.DDeDDeLLLDDLLL",
  ".eeeeeDDeeeDDDDLDDDLLLL.",
  "...eeeeeDDeeDDDDDLLLL...",
  ".........eeDDDDee.......",
  "..........eDDDDe........",
];
const shift = (r, n) => r.slice(n) + ".".repeat(n);
const TUFT = [
  LEAVES,
  LEAVES.map((r, i) => (i < 5 ? shift(r, 2) : i < 10 ? shift(r, 1) : r)), // 1: bent towards those who pull
  [0, 1, 2, 3, 5, 7, 9, 11, 13].map((i) => LEAVES[i]).concat([ // 2: out, with the very small turnip under it
    "..........PPPPPP........",
    ".........PPPPPPPP.......",
    "..........nnnnnn........",
    "...........nnnn.........",
    "............n...........",
  ]),
];
const F = { STAND: 0, GRIP: 4, LEAN: 5, FALL: 6, SIT: 7, LOOK: 8 };
const T_F = { PLANT: 0, BENT: 1, OUT: 2 };
const ART = { dog: { frames: DOG, pal: TURNIP_PAL }, cat: { frames: CAT, pal: TURNIP_PAL }, mouse: { frames: MOUSE, pal: TURNIP_PAL }, tuft: { frames: TUFT, pal: TURNIP_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "partlycloudy", "windy", "windy-variant"], band: ["cold", "cool", "mild"], phase: ["morning", "afternoon"] };
const HOLD = { x: 24, y: 7 }; // the tuft in the dog's mouth: ahead of it and above the edge, px

// to (x, y) without steps
const shove = (S, a, x, y, ms, easing = "ease-in-out") => {
  const from = S.at(a, a.x, a.y);
  a.x = x;
  a.y = y;
  return S.move(a.el, [from, S.at(a, x, y)], ms, easing);
};
// the dog walks out the way of the act, the tuft in its mouth all the way
const carryOff = (S, c, speed) => {
  const end = S.leg.x1 + S.d * (c.dog.w / 2 + 2), ms = (Math.abs(end - c.dog.x) / speed) * 1000;
  return Promise.all([S.off(c.dog, S.d, speed), shove(S, c.tuft, end + S.d * HOLD.x, S.y - HOLD.y, ms, "linear")]);
};
const pullers = (c) => [c.dog, c.cat, c.mouse].filter(Boolean);

// The weather turns: they let go and walk off, and the leaves sink; a turnip already out goes with the dog.
async function letGo(S) {
  const c = S.cast_;
  if (!c) return;
  const e = c.out ? S.d : -S.d, list = pullers(c);
  const far = Math.max(...list.map((a) => Math.abs((e === S.d ? S.leg.x1 : S.leg.x0) - a.x)));
  const speed = Math.max(110, far / 1.5);
  for (const a of list) S.pose(a, F.STAND, e);
  if (c.out) await $(shove(S, c.tuft, c.dog.x + S.d * HOLD.x, S.y - HOLD.y, 250));
  else await $(S.wait(250));
  await $(Promise.all([
    c.out ? carryOff(S, c, speed) : S.down(c.tuft, 900),
    ...list.filter((a) => !c.out || a !== c.dog).map((a) => (c.out ? S.wait(a === c.cat ? 200 : 450) : S.wait(a === c.dog ? 300 : a === c.cat ? 120 : 0)).then(() => S.off(a, e, speed))),
  ]));
}

function play(run) {
  return skit(run, { w: 190, h: 30, max: 300, speed: 85, leave: letGo }, async (S) => {
    const tuft = S.add(sprites().tuft, "tuft");
    const c = (S.cast_ = { tuft, out: false });
    const tx = S.X(0.66), at = (px) => tx - S.d * px, y = S.y;
    await S.go(S.up(tuft, 0.66, 900));
    await S.go(S.wait(400));
    const dog = (c.dog = S.add(sprites().dog, "dog"));
    await S.go(S.walk(dog, S.leg, at(26)));
    await S.go(S.wait(300));
    S.pose(dog, F.GRIP, S.d);
    await S.go(S.wait(500));
    await S.go(S.hold([[dog, [F.LEAN, F.GRIP]]], 1200, 600)); // nothing moves
    const cat = (c.cat = S.add(sprites().cat, "cat"));
    await S.go(S.walk(cat, S.leg, at(58)));
    S.pose(cat, F.GRIP, S.d);
    await S.go(S.slide(cat, at(52), 200));
    await S.go(S.wait(300));
    await S.go(S.hold([[dog, [F.LEAN, F.GRIP]], [cat, [F.LEAN, F.GRIP]]], 1200, 600));
    const mouse = (c.mouse = S.add(sprites().mouse, "mouse"));
    await S.go(S.walk(mouse, S.leg, at(82)));
    S.pose(mouse, F.GRIP, S.d);
    await S.go(S.slide(mouse, at(76), 200));
    await S.go(S.wait(500));
    const all = [dog, cat, mouse], pose = (f) => all.forEach((a) => S.pose(a, f, S.d));
    for (let k = 0; k < 3; k++) { // three pulls together
      pose(F.LEAN);
      S.pose(tuft, T_F.BENT, S.d);
      await S.go(S.wait(k === 2 ? 700 : 450));
      if (k === 2) break;
      pose(F.GRIP);
      S.pose(tuft, T_F.PLANT, S.d);
      await S.go(S.wait(300));
    }
    if (S.rare) { // this once the turnip pulls back
      S.pose(tuft, T_F.PLANT, S.d);
      pose(F.GRIP);
      await S.go(S.wait(500));
      await S.go(Promise.all([shove(S, tuft, tx, y + 18, 240, "ease-in"), ...all.map((a) => S.slide(a, a.x + S.d * 18, 240, "ease-in"))])); // half of it is gone, and they are dragged along
      S.mark(mouse, "bang");
      await S.go(S.wait(1000));
      pose(F.STAND); // they let go
      await S.go(Promise.all([shove(S, tuft, tx, y, 250), ...all.map((a) => S.slide(a, a.x - S.d * 18, 250, "ease-out"))]));
      await S.go(S.wait(900));
      await S.go(Promise.all([S.off(mouse, -S.d), S.wait(150).then(() => S.off(cat, -S.d)), S.wait(400).then(() => S.off(dog, -S.d)), S.wait(900).then(() => S.down(tuft, 900))]));
      return;
    }
    // it gives: out it comes, and over they go
    c.out = true;
    pose(F.FALL);
    S.place(tuft, tx, y + 8, S.d);
    S.pose(tuft, T_F.OUT, S.d);
    const back = [dog.x - S.d * 6, cat.x - S.d * 12, mouse.x - S.d * 18];
    await S.go(Promise.all([
      ...all.map((a, i) => S.lob(a, back[i], y, 9 - i, { up: 220 + i * 60, down: 220 + i * 60 })),
      S.lob(tuft, back[0] + S.d * 10, y - 18, 14, { up: 260, down: 240 }),
    ]));
    all.forEach((a) => S.land(a));
    pose(F.FALL); // land stands them up
    await S.go(S.wait(1300));
    pose(F.SIT);
    await S.go(shove(S, tuft, dog.x + S.d * 24, y, 300));
    await S.go(S.wait(600));
    S.mark(dog, "ask");
    await S.go(S.wait(900));
    S.pose(mouse, F.LOOK, S.d);
    await S.go(S.wait(1300));
    pose(F.STAND);
    await S.go(shove(S, tuft, dog.x + S.d * HOLD.x, y - HOLD.y, 300));
    await S.go(S.wait(300));
    await S.go(Promise.all([carryOff(S, c, 60), S.wait(200).then(() => S.off(cat, S.d, 60)), S.wait(500).then(() => S.off(mouse, S.d, 60))]));
  });
}

defineSeason({
  id: "small-turnip",
  name: "The very small turnip",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "afternoon", band: "cool" },
    actor: { name: "the dog", select: '[data-sf-actor="dog"]' },
  },
  internals: { WHEN, DOG, CAT, MOUSE, TUFT, F, T_F, TURNIP_PAL, ART, sprites },
});
