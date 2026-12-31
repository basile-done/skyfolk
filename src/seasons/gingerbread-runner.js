// gingerbread-runner: everyday show, on a freezing to cool day with no holiday: a gingerbread man sprints across looking back in triumph, finds that nobody is chasing him, and runs on a little hurt
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 17 × 14 (23 with the room for an elbow), running to the right, feet on the bottom row
const GB_PAL = { ...PAL, h: "#b96a2b", j: "#84461a", i: "#e59c50" }; // the dough, the far leg, the hand held up
const HEAD = ["..hhhhh..", ".hhhhhhh.", "hhhhhhhhh", "hhhhhhhhh", "hhhhhhhhh", ".hhhhhhh.", "..hhhhh.."];
const FACES = {
  smile: { 2: "..k...k..", 4: "..n...n..", 5: "...nnn..." },
  glum: { 2: "..k...k..", 4: "...nnn...", 5: "..n...n.." },
  hurt: { 1: "...k.k...", 2: "..k...k..", 3: "..k...k..", 5: "...nnn...", 6: "..n...n.." },
};
const face = (name, dx = 0) => fr(HEAD, Object.fromEntries(Object.entries(FACES[name]).map(([y, row]) => [y, HEAD[y].replace(/./g, (c, x) => (row[x - dx] && row[x - dx] !== "." ? row[x - dx] : c))])));
// the head from the side, facing right: a round nose, one eye, half a mouth
const SIDE = ["..hhhhh...", ".hhhhhhh..", "hhhhhhkhh.", "hhhhhhhhhh", "hhhhhhhhhh", ".hhhhhhh..", "..hhhhh..."];
const side = (rows) => fr(SIDE, rows);
const GRIN = side({ 4: "hhhhnhhhhh", 5: ".hhhhnnn.." }), MUM = side({ 5: ".hhhhhnn.." }), HOPE = side({ 1: ".hhhhhkh..", 5: ".hhhhhnn.." });
const body = (rows, top) => [...blank(17, top), ...rows]; // rows from `top` down to the feet
const RUN = [
  body([ // one arm up, one down, the legs wide apart
    ".hh..............",
    ".nn..............",
    "..hh..hhhhh......",
    "...hhhhhhhhhhh...",
    "....hhhhrhhh.hh..",
    "......hhhhh...nn.",
    "......hhrhh...hh.",
    ".....jjj.hhh.....",
    "..nnjj....hhh....",
    "..jj.......nnhh..",
  ], 4),
  body([ // passing: the arms level, one knee up
    "..hhhhhhhhhhhhh..",
    ".nn.hhhhrhhh.nn..",
    ".hh...hhhhh...hh.",
    "......hhrhh......",
    "......jj.hh......",
    "....nnjj.nnn.....",
    ".........hhh.....",
  ], 7),
  body([ // the other arm up, the other leg ahead
    "..............hh.",
    "..............nn.",
    "......hhhhh..hh..",
    "...hhhhhhhhhhh...",
    "..hh.hhhrhhh.....",
    ".nn...hhhhh......",
    ".hh...hhrhh......",
    ".....hhh.jjj.....",
    "..nnhh....jjj....",
    "..hh.......nnjj..",
  ], 4),
  body([
    "..hhhhhhhhhhhhh..",
    ".nn.hhhhrhhh.nn..",
    ".hh...hhhhh...hh.",
    "......hhrhh......",
    "......hh.jj......",
    "....nnhh.nnn.....",
    ".........jjj.....",
  ], 7),
];
const runs = (name) => RUN.map((b) => stamp(b, face(name, 1), 5, 0));
const back = (head) => RUN.map((b) => stamp(b, mirror(head), 2, 0)); // running on, the head turned right round
const STAND_BODY = body([
  ".nhhhhhhhhhhhhhn.",
  ".nhh.hhhrhhh.hhn.",
  "......hhhhh......",
  "......hhrhh......",
  ".....hhh.hhh.....",
  "....nnn...nnn....",
  "....hhh...hhh....",
], 7);
const stood = (name, shift = 0) => stamp(STAND_BODY, face(name, shift), 5 + shift, 0);
const seen = (head, dx = 0, dy = 0) => stamp(STAND_BODY, head, 4 + dx, dy); // standing, from the side
const wide = (f) => stamp(blank(23, 14), f, 3, 0); // room for an elbow
const SHADE = [ // an arm held up, the hand flat over the brow, clear of the face
  "iiiin......",
  ".....hh....",
  "......hh...",
  ".......hh..",
  ".......hh..",
  "......hh...",
  "...hhhh....",
];
const visor = (dx) => stamp(stamp(wide(body([ // the other arm hangs
  "......hhhhh......",
  ".nhhhhhhhhhhh....",
  ".nhh.hhhrhhh.....",
  "......hhhhh......",
  "......hhrhh......",
  ".....hhh.hhh.....",
  "....nnn...nnn....",
  "....hhh...hhh....",
], 6)), MUM, 5 + dx, dx), SHADE, 12 + dx, 1 + dx);
const SINK = stamp(body([
  "......hhhhh......",
  "....hhhhhhhhh....",
  "..hhh.hhrhh.hhh..",
  ".nn...hhhhh...nn.",
  ".hh...hhrhh...hh.",
  ".....nnn.nnn.....",
  ".....hhh.hhh.....",
], 7), face("hurt"), 5, 1);
const SLUMP = stamp(body([
  ".....hhhhhhh.....",
  "...hhhhhhhhhhh...",
  "..hh.hhhrhhh.hh..",
  "..hh.hhhhhhh.hh..",
  "..nn.hhhrhhh.nn..",
  "..hh.nnn.nnn.hh..",
  ".....hhh.hhh.....",
], 7), face("hurt"), 4, 2);
const GINGER = [...back(GRIN), ...runs("smile"), ...back(HOPE), stood("smile"), visor(0), visor(1), SINK, SLUMP, ...runs("glum"), seen(GRIN), seen(MUM), stood("glum")].map((f) => (f[0].length < 23 ? wide(f) : f));
const F = { BACK: 0, FWD: 4, HOPE: 8, STAND: 12, LOOK: 13, PEER: 14, SINK: 15, SLUMP: 16, GLUM: 17, TURN: 21, FLAT: 22, SAD: 23 };
// The pancake on its edge: browned nearly to its thin pale rim, a pat of butter in syrup that drips down; a quarter turn a frame.
const CAKE = [
  "...ppppp....",
  ".ppqqqqqpp..",
  ".pqqqqrqqqp.",
  "pqqqssssqqpp",
  "pqrsyyyssqqp",
  "pqqsyywsssqp",
  "pqqqyyyssqqp",
  "ppqqqssssqp.",
  ".pqrqqssqsp.",
  ".pqqqqqsqspp",
  "..ppqqqsqpp.",
  "....ppppp...",
];
const turned = (g) => [...g[0]].map((_, x) => g.map((row) => row[x]).reverse().join(""));
const PANCAKE = [CAKE, turned(CAKE), turned(turned(CAKE)), turned(turned(turned(CAKE)))];
const ART = { ginger: { frames: GINGER, pal: GB_PAL }, pancake: { frames: PANCAKE, pal: { ...PAL, p: "#f4dba6", q: "#d39347", r: "#b5742f", s: "#8a4515", y: "#ffee8a", w: "#fffbe0" } } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy", "snowy"], band: ["freezing", "cold", "cool"], phase: ["dawn", "morning", "afternoon"] };

// Runs to x, the legs going through the four frames from `from`.
function sprint(S, a, x, speed, from, ms = 360) {
  const done = S.walk(a, S.leg, x, speed);
  S.cycle(a, from, 4, ms, Math.sign(x - a.x) || S.d);
  return done;
}

function play(run) {
  const leave = async (S) => { // he runs on
    const a = S.man, end = S.X(1);
    await $(sprint(S, a, end + S.d * 40, Math.max(90, Math.abs(end - a.x) / 2.2), S.legs));
  };
  return skit(run, { w: 150, h: 32, max: 380, speed: 80, stand: F.STAND, leave }, async (S) => {
    const cake = S.rare ? S.add(sprites().pancake, "pancake", { n: 4, cycle: 440 }) : null; // behind him
    const a = S.add(sprites().ginger, "gingerbread", { n: 4, cycle: 360 });
    S.man = a;
    S.legs = F.FWD; // how he runs on when the weather goes
    await S.go(sprint(S, a, S.X(0.25), 80, F.BACK));
    await S.go(sprint(S, a, S.X(0.38), 80, F.FWD));
    await S.go(sprint(S, a, S.X(0.58), 75, F.BACK)); // nobody can catch him
    await S.go(sprint(S, a, S.X(0.65), 40, F.FWD, 640)); // he slows down
    S.pose(a, F.STAND, S.d);
    await S.go(S.wait(600));
    S.pose(a, F.TURN, -S.d); // and turns round
    await S.go(S.wait(600));
    S.pose(a, F.LOOK, -S.d);
    await S.go(S.wait(1000));
    S.pose(a, F.PEER, -S.d); // leans out and looks again: nobody at all
    await S.go(S.slide(a, a.x - S.d * 8, 250));
    S.mark(a, "ask");
    await S.go(S.wait(1300));
    S.pose(a, F.FLAT, -S.d); // it dawns on him
    await S.go(S.wait(900));
    S.legs = F.GLUM;
    S.pose(a, F.SINK, -S.d);
    await S.go(S.wait(350));
    S.pose(a, F.SLUMP);
    await S.go(S.wait(1700));
    if (cake) { // a pancake has somewhere to be
      const roll = 130, pass = ((Math.abs(a.x - cake.x) + 30) / roll) * 1000;
      const turn = async () => { if (await S.wait(pass)) S.pose(a, F.STAND, S.d); };
      await S.go(Promise.all([S.off(cake, S.d, roll), turn()]).then((r) => r[0]));
      await S.go(S.wait(700));
      await S.go(sprint(S, a, S.X(1) + S.d * 40, 105, F.FWD, 300));
      return;
    }
    S.pose(a, F.SAD, S.d);
    await S.go(S.wait(400));
    await S.go(sprint(S, a, S.X(0.74), 55, F.GLUM, 500));
    await S.go(sprint(S, a, S.X(1) + S.d * 40, 50, F.HOPE, 520)); // is somebody there now?
  });
}

defineSeason({
  id: "gingerbread-runner",
  name: "The gingerbread runner",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "freezing" },
    actor: { name: "the gingerbread man", select: '[data-sf-actor="gingerbread"]' },
  },
  internals: { WHEN, GINGER, PANCAKE, F, GB_PAL, ART, sprites },
});
