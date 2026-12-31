// grasshopper: everyday show, on a mild to hot, sunny or partly cloudy day with no holiday: a grasshopper stretches, eyes the distance, winds right up, lands two pixels further on and takes a bow
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 26 × 14 (the low poses are drawn 10 tall), facing right, feet on the bottom row
const HOP_PAL = { ...PAL, h: "#8ccf4d", j: "#3f7d22", m: "#5fa335" }; // body, the big hind leg, the feeler and the rings of the belly
const STAND = [
  "...........jj.........mmm.",
  "..........jjjj.......m...m",
  ".........jj..jj.....m.....",
  "........jj...hjjhhhhh.....",
  ".......jj.hhhhhjjhhkhh....",
  ".....hhhhhhhhhhhhhhhhh....",
  "....hhmhhmhhmhhhhhhhh.....",
  "......jj.....h...h.h......",
  "......j.....h....h..h.....",
  ".....jj.....hh...hh.hh....",
];
const WALK = fr(STAND, { 7: "......jj......h...hh......", 8: "......j.......h..h..h.....", 9: ".....jj.......hh.hh.hh...." });
const CROUCH = [ // wound up: flat on the card, the knee high
  "..........................",
  "..........jj..............",
  ".........jjjj.............",
  "........jj..jj........mmm.",
  ".......jj....jj......m...m",
  "......jj......jj....m.....",
  ".....jj..hhhhhhjjhhhh.....",
  ".....jhhhhhhhhhhhhhkhh....",
  "....hhhhmhhmhhmhhhhhhh....",
  "....jjj.....hhhh..hhhh....",
];
const STRETCH = [ // one hind leg straight out behind, the foot in the air
  "j.....................mmm.",
  "jjjj.................m...m",
  "j..jjj..............m.....",
  ".....jjjj....hhhhhhhh.....",
  ".......jjjjhhhhhhhhkhh....",
  ".........jjjhhhhhhhhhh....",
  "....hhmhhmhhmhhhhhhhh.....",
  "....hhhmhh...h...h.h......",
  "............h....h..h.....",
  "............hh...hh.hh....",
];
const LEAP = [ // in the air, the hind legs trailing behind
  "......................mmm.",
  ".....................m...m",
  "................hhhhm.....",
  "...........hhhhhhhkhh.....",
  ".......hhhhhhhhhhhhhh.....",
  ".....hhhhmjjhhhhhhh.......",
  ".....hhmjjjj..h..h.h......",
  "...jjjjjj......h..h.h.....",
  "jjjjj.....................",
  "..........................",
];
const AIM = fr(STAND, { // leaning out, the feeler pointing where it will land
  0: "...........jj.............", 1: "..........jjjj............", 2: ".........jj..jj....hhhh...", 3: "........jj...hjjhhhhhkhmmm", 4: ".......jj.hhhhhjjhhhhhh...", 5: ".....hhhhhhhhhhhhhhhhh....",
});
const tall = (f) => [...blank(26, 14 - f.length), ...f];
const BACK = fr(tall(STAND), { // the head up and round, at the spot it jumped from
  1: "............mmm...........", 2: "...........m...m..........", 3: "................m.........", 4: "...........jj...hhhhh.....", 5: "..........jjjj..hkhhh.....", 6: ".........jj..jj.hhhhhh....", 7: "........jj...hjjhhhhh.....", 8: ".......jj.hhhhhjjhhhh.....",
});
const TALL = [ // up on its hind legs
  ".................mmm......",
  "................m...m.....",
  "............hhhhh.........",
  "............hhhkh.........",
  "............hhhhhh........",
  "............hhhh..........",
  "......jj...hhhhhhhh.......",
  ".....jjjj..mhhhh..hh......",
  "....jj..jj.hhhhh..........",
  "...jj....jjmhhhhhh........",
  "...j.....hhhhhh...........",
  "..jj....hmhhhh............",
  "..j....hhhhh.jj...........",
  ".jj.....hh...jjj..........",
];
const BOW = [ // bent over from there, one arm across the belly
  "......jj..................",
  ".....jjjj..hhhhhhh........",
  "....jj..jjmhhhhhhhhhh.....",
  "...jj....hhhmhh.hhhkhh....",
  "...j....hhhhhhh..hhhhh....",
  "..jj....hmhhh.hhh.hhhmm...",
  "..j....hhhhhj........m.m..",
  ".jj....hhhh..jj.......m...",
  "........hh...jjj..........",
];
const HOPPER = [STAND, WALK, CROUCH, STRETCH, LEAP, BOW, AIM, BACK, TALL].map(tall);
const F = { STAND: 0, WALK: 1, CROUCH: 2, STRETCH: 3, LEAP: 4, BOW: 5, AIM: 6, BACK: 7, TALL: 8 };
const ART = { hopper: { frames: HOPPER, pal: HOP_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["mild", "warm", "hot"], phase: ["morning", "afternoon", "dusk"] };

function play(run) {
  return skit(run, { w: 130, h: 30, max: 360, speed: 38 }, async (S) => {
    const a = S.add(sprites().hopper, "grasshopper", { n: 2, cycle: 360 });
    await S.go(S.come(a, 0.42));
    await S.go(S.wait(500));
    await S.go(S.hold([[a, [F.STRETCH, F.STAND]]], 1500, 500)); // it stretches
    await S.go(S.hold([[a, [F.AIM, F.STAND]]], 2100, 700)); // it eyes the distance
    S.pose(a, F.STAND);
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
    for (const [f, ms] of [[F.STAND, 600], [F.BACK, 1000], [F.TALL, 700], [F.BOW, 550], [F.TALL, 350], [F.BOW, 550], [F.TALL, 500], [F.STAND, 300]]) { // so far! and two bows
      S.pose(a, f);
      await S.go(S.wait(ms));
    }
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
