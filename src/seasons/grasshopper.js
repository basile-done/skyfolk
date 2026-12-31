// grasshopper: everyday show, on a mild to hot, sunny or partly cloudy day with no holiday: a grasshopper stretches, measures the jump, winds right up, lands two pixels further on and takes a bow
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 20 × 10, facing right, feet on the bottom row
const HOP_PAL = { ...PAL, h: "#8ccf4d", j: "#3f7d22", m: "#5fa335" }; // body, the big hind leg, the rings of the belly
const STAND = [
  ".......jj.........k.",
  "......jjjj.......k..",
  ".....jj..jj.....k...",
  "....jj...hjjhhhhh...",
  "...jj.hhhhhjjhhkhh..",
  ".hhhhhhhhhhhhhhhhh..",
  "hhmhhmhhmhhhhhhhh...",
  "..jj.....h...h.h....",
  "..j.....h....h..h...",
  ".jj.....hh...hh.hh..",
];
const WALK = fr(STAND, { 7: "..jj......h...hh....", 8: "..j.......h..h..h...", 9: ".jj.......hh.hh.hh.." });
const CROUCH = [ // wound up: flat on the card, the knee high
  "....................",
  "......jj............",
  ".....jjjj...........",
  "....jj..jj........k.",
  "...jj....jj......k..",
  "..jj......jj....k...",
  ".jj..hhhhhhjjhhhh...",
  ".jhhhhhhhhhhhhhkhh..",
  "hhhhmhhmhhmhhhhhhh..",
  "jjj.....hhhh..hhhh..",
];
const STRETCH = [ // one hind leg straight out behind
  "..................k.",
  ".................k..",
  "................k...",
  ".........hhhhhhhh...",
  "....hhhhhhhhhhhkhh..",
  ".hhhhhhhhjjhhhhhhh..",
  "hhmhhmjjjjhhhhhhh...",
  "..jjjjj..h...h.h....",
  "jjj.....h....h..h...",
  "j.......hh...hh.hh..",
];
const LEAP = [ // in the air, the hind legs out behind
  "...................k",
  "..................k.",
  "............hhhhk...",
  ".......hhhhhhhkhh...",
  "...hhhhhhhhhhhhhh...",
  ".hhhhmjjjjhhhhhh....",
  "hhmjjjjj..h..h.h....",
  "jjjj.......h..h.h...",
  "j...................",
  "....................",
];
const BOW = [ // the head down to the ground
  "....jjj.............",
  "...jj.jj............",
  "..jj..hjj...........",
  "..jhhhhhjj..........",
  ".hhhhhhhhjjhh.......",
  "hhmhhmhhhhhhhhh.....",
  ".j...mhhmhhhhhhh....",
  ".j......h.h.hhkhh...",
  ".j......h.h..hhhhkk.",
  "jj......hhhh....k..k",
];
const HOPPER = [STAND, WALK, CROUCH, STRETCH, LEAP, BOW];
const F = { STAND: 0, WALK: 1, CROUCH: 2, STRETCH: 3, LEAP: 4, BOW: 5 };
const ART = { hopper: { frames: HOPPER, pal: HOP_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["mild", "warm", "hot"], phase: ["morning", "afternoon", "dusk"] };

function play(run) {
  return skit(run, { w: 130, h: 22, max: 360, speed: 38 }, async (S) => {
    const a = S.add(sprites().hopper, "grasshopper", { n: 2, cycle: 360 });
    await S.go(S.come(a, 0.42));
    await S.go(S.wait(500));
    await S.go(S.hold([[a, [F.STRETCH, F.STAND]]], 1500, 500)); // it stretches
    await S.go(S.walk(a, S.leg, a.x + S.d * 14, 30)); // it measures the jump: a few steps up, and back
    await S.go(S.wait(300));
    await S.go(S.walk(a, S.leg, a.x - S.d * 14, 30));
    S.pose(a, F.STAND, S.d);
    await S.go(S.wait(400));
    S.pose(a, F.CROUCH);
    await S.go(S.wait(700));
    S.run.fx(a.el.sq, [0, 1, -1, 1, -1, 1, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 700 }); // it shakes with effort
    await S.go(S.wait(800));
    if (S.rare) { // this once it really goes, and is not seen again
      await S.go(S.jump(a, S.X(1) + S.d * 40, S.y, 46, F.LEAP, 620));
      await S.go(S.wait(1800));
      return;
    }
    await S.go(S.jump(a, a.x + S.d * 4, S.y, 5, F.LEAP, 260));
    S.land(a);
    await S.go(S.wait(700));
    S.pose(a, F.BOW);
    await S.go(S.wait(1100));
    S.pose(a, F.STAND);
    await S.go(S.wait(400));
    await S.go(S.off(a, S.d));
  });
}

defineSeason({
  id: "grasshopper",
  name: "The grasshopper's big moment",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "warm" },
    actor: { name: "the grasshopper", select: '[data-sf-actor="grasshopper"]' },
  },
  internals: { WHEN, HOPPER, F, HOP_PAL, ART, sprites },
});
