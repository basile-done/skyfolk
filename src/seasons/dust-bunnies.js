// dust-bunnies: everyday show, on a grey or wet day with no holiday: three balls of fluff with rabbit ears hop in and play, something hums, and they are plain dust until the coast is clear
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 16 × 14, facing right, the floor on the bottom row
const DUST_PAL = { ...PAL, m: "#b9b4ae", h: "#dcd8d3", j: "#88827c", p: "#e8919f", z: "#6e5c4e", q: "#596174", Q: "#aeb8c9" }; // fluff, its top and shade, the ears inside, a stray hair
const SIT = [
  "................",
  "................",
  "....hm..hm......",
  "....mpm.mpm.....",
  ".....mpm.mpm....",
  ".....mpm.mpm....",
  "....hhmhhmhh....",
  "..h.hhhmmmmhh...",
  "...hmmmmmmmkmh..",
  ".nnmmmjmmmmmmpm.",
  "nnnmmmmmmjmmmm.m",
  ".nnjmmmmmmmmmj..",
  "..jmmjmmmmmjm...",
  "...jjj....jjjj..",
];
const ALERT = [ // the ears straight up, as high as they go
  "...hh.....hh....",
  "...mpm...mpm....",
  "...mpm...mpm....",
  "....mpm..mpm....",
  "....mpm..mpm....",
  "....mpm..mpm....",
  "....hmmhhmmh....",
  "..h.hhhmmmmhh...",
  "...hmmmmmmkkmh..",
  ".nnmmmjmmmkkmpm.",
  "nnnmmmmmmjmmmm.m",
  ".nnjmmmmmmmmmj..",
  "..jmmjmmmmmjm...",
  "...jjj....jjjj..",
];
const HOP = [ // stretched in the air, the ears back, the hind feet out behind
  "................",
  "................",
  "................",
  "................",
  ".hmm............",
  ".mppmm..........",
  "..mmppmm.hhh....",
  "....mmmmhhhhhh..",
  ".nnhmmmmmmmmkmh.",
  "nnnmmmjmmmmmmmpm",
  ".nmmmmmmmjmmmm..",
  ".jmmjmmmmmmmjjj.",
  "jj.mm......j..jj",
  "jjj.............",
];
const HALF = [ // pulling in: stubs of ears, no feet left
  "................",
  "................",
  "................",
  "................",
  "................",
  "....mm...mm.....",
  "....mpm.mpm.....",
  "..h.hhhmmmmhh...",
  "...hmmmmmmmkmh..",
  ".nhmmmjmmmmmmmh.",
  "nnmmmmmmmjmmmm.m",
  ".mmjmmmmmmmmmj..",
  ".mmmmmjmmmmjmmm.",
  "..j.mmmm.mmm.j..",
];
const FLUFF = [ // plain dust: no ears, no eye, no feet, loose specks beside it
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
  "......h...h.....",
  "....h.hhh.hh....",
  "...hhhmjmmmhh...",
  "..hhmmmmmmjmmm..",
  "...mjmzzmmmmmm..",
  "...mmmmmzmjjmm..",
  "j..jmm.mmmmmj..j",
];
const EAR = fr(FLUFF, { 2: "........hm......", 3: "........mpm.....", 4: ".........mpm....", 5: ".........mpm....", 6: ".........mpm....", 7: "......h.hmmm...." });
const TURN = fr(FLUFF, { 2: "......mh........", 3: ".....mpm........", 4: "....mpm.........", 5: "....mpm.........", 6: ".....mpm........", 7: ".....hmmm.h....." });
const PEEK = fr(FLUFF, { 9: "...hhhmjmmkkhh..", 10: "..hhmmmmmmkkmm.." });
const ROLL = [ // a round ball of it, 12 × 12, to roll away
  "................",
  "................",
  "......hh.hh.....",
  "....hhhhhhhh....",
  "...hhmmmjmmhh...",
  "...hmzzmmmmmh...",
  "..hmmmmzmmmjmm..",
  "...mjmmmzmmmmm..",
  "..mmmmmmmzzmm...",
  "..mmmjmmmmmmmj..",
  "...mmmmmmjmmm...",
  "...jmmjmmmmmj...",
  "....jjmmmmjj....",
  ".....jj.jjj.....",
];
// The outline is drawn here (18 × 16 with it): dark round a rabbit; from row `soft` down only a few grey wisps
const edged = (f, soft) => blank(18, 16).map((row, j) => [...row].map((_, i) => {
  const x = i - 1, y = j - 1, at = (u, v) => (f[v] && f[v][u]) || ".";
  if (at(x, y) !== "." || at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1) === "....") return at(x, y);
  return y < soft ? "o" : (x * 5 + y * 3) % 7 < 3 ? "j" : ".";
}).join(""));
const BUNNY = [...[SIT, ALERT, HOP, HALF].map((f) => edged(f, 99)), edged(FLUFF, 0), edged(EAR, 7), edged(TURN, 7), edged(PEEK, 0), edged(ROLL, 99)];
const F = { SIT: 0, ALERT: 1, HOP: 2, HALF: 3, FLUFF: 4, EAR: 5, TURN: 6, PEEK: 7, ROLL: 8 };

// The robot vacuum, 24 × 14, a fourth bunny on top: two frames, its side brush turning
const RIDE = [
  ".......hm...hm..........",
  ".......mpm..mpm.........",
  "........mpm..mpm........",
  "........mpm..mpm........",
  ".......hhmhhhmhh........",
  "......hmmmmmmmkmh.......",
  ".....nnmmjmmmmmmpm......",
  "....nnnmmmmmjmmmm.......",
  ".....njmmmmmmmmj........",
  "..QQQQQjjQQQQQQjjQQQQ...",
  ".qqqqqqqqqqqqqqqqqqqqq..",
  ".qqqqqqqqqqqqqqqqqnnqq..",
  ".kkkkkkkkkkkkkkkkkkkkk..",
  "...aaa..........aaa..y.y",
];
const RIDER = [RIDE, fr(RIDE, { 0: "......hm...hm...........", 1: ".......mpm..mpm.........", 13: "...aaa..........aaa.y.y." })];
const ART = { bunny: { frames: BUNNY, pal: DUST_PAL, ring: false }, vacuum: { frames: RIDER, pal: DUST_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "partlycloudy", "fog", "hail", "snowy-rainy", "rainy", "pouring"], phase: ["morning", "afternoon", "dusk"] };

// Hops from where it is to x, 34 px at a time; it stops early when the weather goes.
async function hopTo(S, a, x) {
  const n = Math.max(1, Math.ceil(Math.abs(x - a.x) / 34)), step = (x - a.x) / n;
  for (let i = 0; i < n && skitFits(S.run); i++) {
    await $(S.jump(a, a.x + step, S.y, 9, F.HOP, 300));
    S.land(a);
    await $(S.wait(90));
  }
  return true;
}
// A wait that notices the weather soon.
async function still(S, ms) {
  for (; ms > 0; ms -= 300) await S.go(S.wait(Math.min(300, ms)));
}
const sway = (S, a) => S.run.fx(a.el.sq, [0, 12, -8, 3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 800, easing: "ease-in-out" });

function play(run) {
  const bunnies = [];
  let drive = null;
  // the weather went: whoever is here rolls away as fluff, all the same way
  const leave = async (S) => {
    const seen = bunnies.filter((a) => (a.x - S.X(0)) * S.d > 0 && (S.X(1) - a.x) * S.d > -10);
    for (const a of bunnies) if (!seen.includes(a)) a.el.style.opacity = 0;
    for (const a of seen) S.pose(a, F.ROLL, S.d);
    await $(S.wait(350));
    await $(Promise.all([drive || true, ...seen.map((a) => {
      const x = S.X(1) + S.d * 40, dist = Math.abs(x - a.x), ms = Math.min(2000, 400 + dist * 5);
      a.el.sq.style.transformOrigin = "50% 56%"; // the middle of the ball
      // (mirrored with the figure when it faces left, so the turn is always forward)
      S.run.fx(a.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${Math.round(dist * 4.5)}deg)` }], { duration: ms, easing: "ease-in", fill: "forwards" });
      return S.slide(a, x, ms, "ease-in");
    })]));
  };
  return skit(run, { w: 190, h: 40, max: 360, leave }, async (S) => {
    const sp = sprites().bunny, one = S.add(sp, "bunny1"), two = S.add(sp, "bunny2"), three = S.add(sp, "bunny3");
    bunnies.length = 0;
    bunnies.push(one, two, three);
    drive = null;
    const all = (f) => bunnies.forEach((a) => S.pose(a, f, S.d));
    const mid = S.X(0.5);
    // they hop in, one after the other
    all(F.SIT);
    await S.go(Promise.all([[one, 72, 0], [two, -10, 600], [three, -68, 1400]].map(async ([a, at, after]) => {
      await $(S.wait(after));
      return hopTo(S, a, mid + S.d * at);
    })));
    await still(S, 500);
    // play: a little one of joy, then the last one over its neighbour
    await S.go(S.jump(one, one.x, S.y, 8, F.HOP, 320));
    S.land(one);
    await still(S, 200);
    S.pose(two, F.HALF, S.d); // it ducks
    await still(S, 400);
    await S.go(S.jump(three, mid + S.d * 31, S.y, 34, F.HOP, 700));
    S.land(three);
    await still(S, 300);
    S.pose(two, F.SIT, S.d);
    await still(S, 600);
    // the hum: the first one hears it
    S.mark(one, "bang", { ms: 1100 });
    S.pose(one, F.ALERT, S.d);
    await still(S, 900);
    all(F.HALF);
    await S.go(S.wait(130));
    all(F.FLUFF);
    await still(S, 700);
    if (S.rare) { // what hummed: it drives through behind them, and they look after it
      const v = S.add(sprites().vacuum, "vacuum", { n: 2, cycle: 260 }), x0 = v.x, speed = 90;
      S.floor.prepend(v.el);
      const t0 = performance.now();
      drive = S.off(v, S.d, speed);
      let over = false;
      drive.then(() => { over = true; });
      const passed = (x) => ((performance.now() - t0) / 1000) * speed >= (x - x0) * S.d;
      const looking = new Set();
      bunnies.forEach((a) => S.pose(a, F.PEEK, -S.d));
      while (!over) {
        for (const a of bunnies) if (!looking.has(a) && passed(a.x)) { looking.add(a); S.pose(a, F.PEEK, S.d); }
        await S.go(S.wait(120));
      }
      await S.go(drive);
      await still(S, 900);
      all(F.FLUFF);
      await still(S, 500);
    } else {
      await still(S, 300);
      sway(S, two);
      await still(S, 1000);
    }
    // the coast seems clear
    S.pose(two, F.EAR, S.d);
    await still(S, 600);
    S.pose(two, F.TURN, S.d);
    await still(S, 600);
    S.pose(two, F.EAR, S.d);
    await still(S, 400);
    all(F.HALF);
    await S.go(S.wait(130));
    all(F.SIT);
    await still(S, 600);
    await S.go(Promise.all([one, three, two].map(async (a, i) => { // the front one first, so none runs into another
      await $(S.wait(i * 300));
      return hopTo(S, a, S.X(1) + S.d * 40);
    })));
  });
}

defineSeason({
  id: "dust-bunnies",
  name: "The dust bunnies",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "mild" },
    actor: { name: "a dust bunny", select: '[data-sf-actor="bunny1"]' },
  },
  internals: { WHEN, BUNNY, RIDER, F, DUST_PAL, ART, sprites },
});
