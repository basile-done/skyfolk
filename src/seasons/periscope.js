// periscope: everyday show, on a rainy, cloudy or foggy day with no holiday: a periscope rises from the card, looks left, right and at you, sinks at once, and an embarrassed rubber duck surfaces in its place
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the periscope, 13 × 14: looking right, turning, looking at you
const TUBE_PAL = { ...PAL, h: "#cdd5dd", m: "#939da8", j: "#5d6671" }; // light, the grey of the tube, its shade
const SHAFT = [".....hmj.....", ".....hmj.....", ".....hmj....."];
const COLLAR = "....hhmjj....";
const SIDE = [ // one tube, bent at the top
  "......hhhhhj.",
  ".....hhhhmjvv",
  ".....hmmmmjvn",
  ".....hmjjjjvv",
  ...SHAFT, ...SHAFT.slice(1), COLLAR, ...SHAFT, COLLAR,
];
const QUARTER = [
  "......hhhh...",
  ".....hhhjjj..",
  ".....hmjvvvj.",
  ".....hmjnvvj.",
  ".....hmjvvvj.",
  ".....hmjjjj..",
  ...SHAFT, COLLAR, ...SHAFT, COLLAR,
];
const FRONT = [ // the round glass, an eye in it
  "....hhhhh....",
  "..hhjjjjjhh..",
  ".hhjvvvvvjmj.",
  ".hjvnnnnnvjj.",
  ".hjvnkknnvjj.",
  ".hjvnkknnvjj.",
  ".hmjvnnnvjmj.",
  "..hmjjjjjmj..",
  ".....hmj.....", COLLAR, ...SHAFT, COLLAR,
];
const TUBE = [SIDE, QUARTER, FRONT];
const P = { SIDE: 0, QUARTER: 1, FRONT: 2 };

// ---- art: the rubber duck, 13 × 11, facing right
const DUCK_PAL = { ...PAL, z: "#ffd62e", h: "#fff2a8", c: "#e5a800", q: "#f57418", p: "#ff5f7e" };
const LOOK = [ // side view
  "......zzzz...",
  ".....zhhzzz..",
  ".....zzzzkz..",
  ".....zzzzzqqq",
  "......zzzqqq.",
  "z....zzzzz...",
  "zz..zzzzzzz..",
  "zzzzzcccczzz.",
  ".zzzzzccczzz.",
  "..zzzzzzzzz..",
  "...ccccccc...",
];
const BLUSH = fr(LOOK, { 3: ".....zppzzqqq", 4: "......pzzqqq." });
const BOB = [".............", ...BLUSH.slice(0, 4), "z....zzzzqqq.", ...BLUSH.slice(6)]; // head tucked, bobbing
const FACE = [ // looking at you
  "....zzzzz....",
  "...zhhzzzz...",
  "...zkzzzkz...",
  "...zzqqqzz...",
  "....zqqqz....",
  "..zzzzzzzzz..",
  ".czzzzzzzzzc.",
  ".cczzzzzzzcc.",
  ".cczzzzzzzcc.",
  "..zzzzzzzzz..",
  "...ccccccc...",
];
const DUCK = [BLUSH, BOB, FACE, LOOK];
const D = { BLUSH: 0, BOB: 1, FACE: 2, LOOK: 3 };
const ART = { tube: { frames: TUBE, pal: TUBE_PAL }, duck: { frames: DUCK, pal: DUCK_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["rainy", "pouring", "cloudy", "fog"], band: ["cold", "cool", "mild", "warm", "hot"], phase: ["dawn", "morning", "afternoon", "dusk"] };

function play(run) {
  const actors = [];
  const dive = (S) => Promise.all(actors.map((a) => S.down(a, 450)));
  return skit(run, { w: 130, h: 30, max: 360, speed: 50, cycle: 520, leave: async (S) => { await $(dive(S)); } }, async (S) => {
    const add = (sp, name, ao) => {
      const a = S.add(sp, name, ao);
      actors.push(a);
      S.place(a, S.X(0.45), S.y + a.h); // waiting under the edge
      return a;
    };
    // from the side to the other side, or to you, by way of the quarter view
    const turn = async (a, frame, dir) => {
      S.pose(a, P.QUARTER, a.d);
      await S.go(S.wait(170));
      if (dir !== a.d) {
        if (frame === P.SIDE) { S.pose(a, P.FRONT, dir); await S.go(S.wait(90)); }
        S.pose(a, P.QUARTER, dir);
        await S.go(S.wait(170));
      }
      S.pose(a, frame, dir);
    };
    const tube = add(sprites().tube, "periscope", { name: "periscope" });
    S.pose(tube, P.SIDE, 1); // comes up looking right, so the look to the left is a whole turn
    await S.go(S.wait(400));
    await S.go(S.up(tube, null, 1100));
    await S.go(S.wait(500));
    await turn(tube, P.SIDE, -1); // left
    await S.go(S.wait(1200));
    await turn(tube, P.SIDE, 1); // right
    await S.go(S.wait(1200));
    if (S.rare) { // another one is looking too
      const other = add(sprites().tube, "periscope2");
      S.place(other, tube.x + 36, S.y + other.h);
      S.pose(other, P.SIDE, 1);
      await S.go(S.up(other, null, 900));
      await S.go(S.wait(600));
      await turn(other, P.SIDE, -1);
      await S.go(S.wait(1700)); // eye to eye
      await S.go(dive(S));
      await S.go(S.wait(700));
      return;
    }
    await turn(tube, P.FRONT, 1); // you
    await S.go(S.wait(1100));
    await S.go(S.down(tube, 170));
    await S.go(S.wait(1100));
    const duck = add(sprites().duck, "duck", { n: 2 });
    S.pose(duck, D.FACE, S.d);
    const bob = () => S.run.fx(duck.el.sq, [0, -3, 0, -1, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 800 });
    await S.go(S.up(duck, null, 450));
    bob();
    await S.go(S.wait(1400));
    S.pose(duck, D.LOOK, S.d); // looks away
    await S.go(S.wait(600));
    S.pose(duck, D.BLUSH);
    S.mark({ ...duck, y: duck.y + 14 }, "drop", { at: -8, up: 2 }); // beside its head
    await S.go(S.wait(1400));
    await S.go(S.off(duck, S.d));
  });
}

defineSeason({
  id: "periscope",
  name: "The periscope",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "mild" },
    actor: { name: "the periscope", select: '[data-sf-actor="periscope"]' },
  },
  internals: { WHEN, TUBE, P, DUCK, D, ART, sprites },
});
