// vacuum-rodeo: everyday show, on a cloudy, windy or wet day with no holiday: a kitten rides a robot vacuum like a king, meets a slipper, spins on the spot and pushes it along
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, feet on the bottom row
const RODEO_PAL = { ...PAL,
  c: "#f0a045", t: "#b5651d", p: "#e8707f", // the kitten: ginger, stripes, nose
  q: "#c4609f", Q: "#f4bcda", // the slipper and its bobble
  h: "#b4bfcc", m: "#66707d", z: "#5fe08a", // the vacuum: top, side, its lamp
};
// the robot, 22 × 6: side (the bumper in front), facing us, facing away
const VAC_SIDE = [
  "..................zz..",
  "..hhhhhhhhhhhhhhhhhh..",
  "hhhhhhhhhhhhhhhhhhhhhh",
  "mmmmmmmmmmmmmmmmmkkkkk",
  "mmmmmmmmmmmmmmmmmkkkkk",
  "...kk............kk...",
];
const VAC_FRONT = [
  "..........zz..........",
  "..hhhhhhhhzzhhhhhhhh..",
  "hhhhhhhhhhhhhhhhhhhhhh",
  "kkkkkkkkkkkkkkkkkkkkkk",
  "kkkkkkkkkkkkkkkkkkkkkk",
  "...kk............kk...",
];
const VAC_BACK = [
  "......................",
  "..hhhhhhhhhhhhhhhhhh..",
  "hhhhhhhhhhhhhhhhhhhhhh",
  "mmmmmmmhhhhhhhhmmmmmmm",
  "mmmmmmmhhhhhhhhmmmmmmm",
  "...kk............kk...",
];
// the kitten sitting: chin up, eyes shut; only the tail differs within a view
const SIT_SIDE = [
  "........c...c.",
  "........cc.cc.",
  ".......cccccc.",
  ".......cckkccp",
  ".......cccwww.",
  "......cccww...",
  ".....tcccww...",
  "....ctcccww...",
  "....cccccccww.",
];
const SIT_FRONT = [
  "..c.....c..",
  "..cc...cc..",
  "..ccccccc..",
  "..ckkckkc..",
  "..cwwpwwc..",
  "...cwwwc...",
  "..ccwwwcc..",
  "..ccwcwcc..",
  "..cwwcwwc..",
];
const SIT_BACK = [
  "..c.....c..",
  "..cc...cc..",
  "..ccccccc..",
  "..ccctccc..",
  "..ccccccc..",
  "...ctttc...",
  "..ccccccc..",
  "..ctttttc..",
  "..ccccccc..",
];
// a tail as pixels [x, y] on the rider's grid
const tail = (rows, list) => dots(rows, list.map(([x, y], i) => [x, y, i % 3 === 2 ? "t" : "c"]));
const seat = (vac, kit, x, list) => tail(stamp(stamp(blank(22, 14), vac, 0, 8), kit, x, 0), list);
const RIDER = [
  seat(VAC_SIDE, SIT_SIDE, 5, [[8, 8], [7, 8], [6, 8], [5, 7], [4, 6], [4, 5], [4, 4], [5, 3], [6, 3]]),
  seat(VAC_SIDE, SIT_SIDE, 5, [[8, 8], [7, 8], [6, 8], [5, 8], [4, 8], [3, 8], [2, 7], [1, 6], [1, 5]]),
  seat(VAC_FRONT, SIT_FRONT, 5, [[14, 8], [15, 7], [16, 6], [16, 5], [16, 4], [15, 3]]),
  seat(VAC_FRONT, SIT_FRONT, 5, [[6, 8], [5, 7], [4, 6], [4, 5], [4, 4], [5, 3]]),
  seat(VAC_BACK, SIT_BACK, 5, [[11, 8], [12, 8], [13, 8], [14, 8], [15, 7], [16, 6], [16, 5]]),
  seat(VAC_BACK, SIT_BACK, 5, [[9, 8], [8, 8], [7, 8], [6, 8], [5, 7], [4, 6], [4, 5]]),
];
const VACUUM = [VAC_SIDE];
// the kitten on foot, 15 × 11: nose in the air, tail straight up
const STRUT = [
  ".cc............",
  ".cc.......c....",
  ".tt......cc..p.",
  ".cc.....ccccww.",
  ".tt.....cckkww.",
  ".cc......cccc..",
  "..cccccccccww..",
  "..ctctctcccww..",
  "..cccccccccc...",
];
const legs = (a, b) => [...STRUT, a, b];
const KITTEN = [
  legs("..cct....cct...", ".ww.tt..ww.tt.."),
  legs("...cc.....cc...", "...ww.....ww..."),
  legs("..tcc....tcc...", ".tt.ww..tt.ww.."),
  legs("..cc.....cc....", "..ww.....ww...."),
];
// a house slipper, toe to the right: the flat open footbed, its dark mouth, the toe with a bobble
const SLIPPER = [[
  "..........QQ...",
  ".........QQQQ..",
  ".......aqqqqq..",
  "......aqqqqqqq.",
  "llllllaqqqqqqqq",
  "bbbbbbbbbbbbbbb",
]];
const F = { SIDE: 0, FRONT: 2, BACK: 4 };
const ART = {
  rider: { frames: RIDER, pal: RODEO_PAL },
  vacuum: { frames: VACUUM, pal: RODEO_PAL },
  kitten: { frames: KITTEN, pal: RODEO_PAL },
  slipper: { frames: SLIPPER, pal: RODEO_PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["partlycloudy", "cloudy", "windy", "windy-variant", "rainy", "pouring", "snowy-rainy", "hail", "lightning", "lightning-rainy"], phase: ["dawn", "morning", "afternoon", "dusk"] };

const RIDE = { name: "rider" }; // the one the self-test looks for
const GAP = 38; // between the middles when the bumper touches the slipper
const NUDGE = 4; // px the slipper gives at a bump

// The weather went: whoever is out drives (or trots) off the way it faces; a
// slipper in the way goes along.
async function driveOff(S) {
  const { movers, slipper, cross } = S.rodeo;
  await Promise.all(movers.map(async (a) => {
    const lo = Math.min(S.X(0), S.X(1)), hi = Math.max(S.X(0), S.X(1));
    if (a.x < lo - 10 || a.x > hi + 10) return cross; // out, or (the vacuum alone) on its way out
    const e = a.d, end = (e > 0 ? hi : lo) + e * (a.w / 2 + GAP + 24);
    const drive = (x) => S.slide(a, x, (Math.abs(x - a.x) / 170) * 1000);
    S.pose(a, -1, e);
    const ahead = (slipper.x - a.x) * e;
    if (ahead > 0) {
      await $(drive(slipper.x - e * GAP));
      const by = end - a.x;
      await $(Promise.all([drive(end), S.slide(slipper, slipper.x + by, (Math.abs(by) / 170) * 1000)]).then((v) => v.every(Boolean)));
    } else await $(drive(end));
  }));
}

function play(run) {
  return skit(run, { w: 150, h: 30, max: 280, speed: 36, cycle: 700, leave: driveOff }, async (S) => {
    const d = S.d;
    const slipper = S.add(sprites().slipper, "slipper", { n: 1 });
    S.place(slipper, S.X(0.58), S.y, d); // its open heel to the one who comes
    const a = S.add(sprites().rider, RIDE.name, { n: 2 });
    S.rodeo = { movers: [a], slipper };
    S.run.fx(slipper.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    await S.go(S.wait(900));
    const touch = () => slipper.x - d * GAP;
    const bump = () => {
      S.run.fx(a.el.sq, [0, -2, 1, 0].map((x) => ({ transform: `translateX(${x * d}px)` })), { duration: 260 });
      S.slide(slipper, slipper.x + d * NUDGE, 160, "ease-out"); // the slipper jumps ahead and stays there
    };
    const still = (ms) => S.hold([[a, [F.SIDE, F.SIDE + 1], d]], ms, 450);
    await S.go(S.walk(a, S.leg, touch()));
    bump();
    await S.go(still(500));
    S.pose(a, -1, d);
    await S.go(S.slide(a, a.x - d * 16, 700, "ease-out"));
    await S.go(still(800));
    S.pose(a, -1, d);
    await S.go(S.slide(a, touch(), 420, "ease-in"));
    bump();
    await S.go(still(1100)); // it thinks about this
    for (let turn = 0; turn < 2; turn++) { // round on the spot: side, front, side, back
      for (const [f, dir] of [[F.FRONT, d], [F.SIDE, -d], [F.BACK, d], [F.SIDE, d]]) {
        S.pose(a, f + turn, dir);
        await S.go(S.wait(340));
      }
    }
    await S.go(still(900));
    // and straight on, with the slipper
    S.pose(a, -1, d);
    await S.go(S.slide(a, touch(), 120));
    const end = S.X(1) + d * (a.w / 2 + GAP + 24), by = end - a.x, half = (Math.abs(by) / 2 / 34) * 1000;
    for (let k = 0; k < 2; k++) {
      await S.go(Promise.all([S.slide(a, a.x + by / 2, half), S.slide(slipper, slipper.x + by / 2, half)]).then((v) => v.every(Boolean)));
    }
    if (!S.rare) return;
    // back comes the vacuum, alone; after it the kitten, on its own paws
    await S.go(S.wait(400));
    const v = S.add(sprites().vacuum, "vacuum", { n: 1 }), k = S.add(sprites().kitten, "kitten", { n: 4, cycle: 480 });
    S.place(v, S.X(1) + d * (v.w / 2 + 4), S.y, -d);
    S.place(k, S.X(1) + d * (k.w / 2 + 4), S.y, -d);
    S.rodeo.movers = [v, k];
    const gone = (x) => S.X(0) - d * (x.w / 2 + 4);
    const cross = S.rodeo.cross = S.walk(v, S.leg, gone(v), 100);
    await S.go(S.wait(1100));
    await S.go(Promise.all([cross, S.walk(k, S.leg, gone(k), 72)]).then((r) => r.every(Boolean)));
  });
}

defineSeason({
  id: "vacuum-rodeo",
  name: "The vacuum rodeo",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "mild" },
    actor: { name: "the kitten on its vacuum", select: '[data-sf-actor="rider"]' },
  },
  internals: { WHEN, RIDER, VACUUM, KITTEN, SLIPPER, F, GAP, RODEO_PAL, ART, sprites },
});
