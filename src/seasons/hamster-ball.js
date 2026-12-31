// hamster-ball: everyday show, on a dry morning or afternoon with no holiday: a hamster rolls along in its ball with its head high, hits the end, is rolled back upside down and upright, shakes its head and rolls off
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the ball is 14 × 14, facing right; the hamster is drawn inside it
const HAM_PAL = { ...PAL, h: "#e8982f", j: "#a9601c", w: "#fff5e2", p: "#f07f93", q: "#3f8fc4", z: "#e2463c", x: "#3fae55", l: "#74c2f0" };
const HEAD_HIGH = [ // the nose up, the eye shut: nothing can go wrong
  ".....pp...",
  "....pphhp.",
  "....hhhhww",
  "..hhhkkhww",
  ".hhhhhhwww",
  "jhhhhhwwww",
  ".hhhwwwww.",
];
const HEAD_LEVEL = fr(HEAD_HIGH, { 1: "....pphhh.", 2: "....hhhkhp", 3: "..hhhhhhww" }); // the eye open
const PAWS = [".pp....pp.", "...pp.pp.."];
const SITTING = [ // facing us, 8 wide
  "pp....pp",
  "phhhhhhp",
  "hhhhhhhh",
  "hkhhhhkh",
  "hwwppwwh",
  "hwwwwwwh",
  "hhpwwphh",
  ".hwwwwh.",
  ".pp..pp.",
];
const LOOPY = fr(SITTING, { 2: "hkhhhhhh", 3: "hhhhhhkh", 5: "hwwppwwh" }); // one eye up, one down, the tongue out
const lean = (rows, d) => rows.map((r, i) => (i > 5 ? "." + r + "." : d < 0 ? r + ".." : ".." + r)); // the head to one side

// a 14 × 14 picture with rows put in at (x, y)
const inBall = (rows, x, y) => Array.from({ length: 14 }, (_, j) => Array.from({ length: 14 }, (_, i) => (rows[j - y] && rows[j - y][i - x]) || ".").join(""));
const quarter = (g) => g.map((r, y) => [...r].map((_, x) => g[x][13 - y]).join("")); // turned a quarter, anticlockwise
const within = (x, y) => Math.hypot(x - 6.5, y - 6.5) <= 7.1;
// The figure's outline, drawn here: the painter's own would fill the clear
// ball with dark edges, so this sheet goes without it.
const lined = (fig) => fig.map((r, y) => [...r].map((c, x) => (c === "." && (r[x - 1] > "." || r[x + 1] > "." || (fig[y - 1] || "")[x] > "." || (fig[y + 1] || "")[x] > ".") ? "o" : c)).join(""));
// The ball round a figure (a 14 × 14 picture, or null): the shell with nothing
// but the card behind it, a shine of pale blue and white, and a red and a green patch, k eighths of a
// turn round.
function hamBall(fig, k) {
  const body = fig && lined(fig);
  const g = Array.from({ length: 14 }, (_, y) => Array.from({ length: 14 }, (_, x) => {
    if (!within(x, y)) return ".";
    if (!within(x - 1, y) || !within(x + 1, y) || !within(x, y - 1) || !within(x, y + 1)) return "q";
    return body ? body[y][x] : ".";
  }));
  for (const [c, at] of [["l", [[2, 5], [2, 4], [3, 3], [4, 2], [5, 2], [3, 5], [5, 3]]], ["n", [[3, 4], [4, 3], [4, 4]]]]) for (const [x, y] of at) if (g[y][x] === ".") g[y][x] = c;
  for (const [c, turn] of [["z", 0], ["x", 4]]) {
    const a = ((k + turn) * Math.PI) / 4 - Math.PI / 2, x = Math.round(6.5 + 5.4 * Math.cos(a) - 0.5), y = Math.round(6.5 + 5.4 * Math.sin(a) - 0.5);
    for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) g[y + j][x + i] = c;
  }
  return g.map((r) => r.join(""));
}
const EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];
const running = (k) => inBall([...HEAD_HIGH, PAWS[k % 2]], 2, 4);
const UPRIGHT = inBall([...HEAD_LEVEL, PAWS[0]], 2, 4);
const sat = (rows, x = 3) => hamBall(inBall(rows, x, 3), 0);
const onFoot = (k) => lined(inBall([...HEAD_LEVEL, PAWS[k]], 2, 5));
const HAMSTER = [
  ...EIGHT.map((k) => hamBall(running(k), k)),
  // carried round: a quarter turn every second eighth, the other way
  ...EIGHT.map((k) => { let g = UPRIGHT; for (let i = 0; i < Math.floor(k / 2); i++) g = quarter(g); return hamBall(g, (8 - k) % 8); }),
  hamBall(inBall([...HEAD_LEVEL, PAWS[0]], 3, 4), 0), // bumped: its nose against the shell
  sat(SITTING), sat(lean(LOOPY, -1), 2), sat(lean(LOOPY, 1), 2), sat(lean(SITTING, -1), 2), sat(lean(SITTING, 1), 2),
  ...EIGHT.map((k) => hamBall(null, k)),
  onFoot(0), onFoot(1),
];
const F = { RUN: 0, TUMBLE: 8, BUMP: 16, SIT: 17, DIZZY: 18, SHAKE: 20, EMPTY: 22, FOOT: 30 };
const STARS = [
  [".y............", "yyy.......y...", ".y.......yyy..", "......y...y...", ".............."],
  ["..........y...", ".....y...yyy..", "....yyy...y...", ".y...y........", ".............."],
];
const BUMPS = [["m..", ".m.", "...", "mmm", "...", ".m.", "m.."]];
const ART = {
  hamster: { frames: HAMSTER, pal: HAM_PAL, ring: false },
  stars: { frames: STARS, pal: PAL },
  bumps: { frames: BUMPS, pal: { m: "#8d939c" }, ring: false },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy", "windy", "windy-variant"], phase: ["morning", "afternoon"] };
const TURN = 88; // px the ball goes in one turn

// Rolls a px (with its sign) in whole turns of the eight frames from `from`,
// so that the patches go round as fast as it travels.
async function rollBy(S, a, dist, from, speed, face) {
  const turns = Math.max(1, Math.round(Math.abs(dist) / TURN)), step = dist / turns, ms = (Math.abs(step) / speed) * 1000;
  for (let i = 0; i < turns; i++) {
    S.pose(a, { from, n: 8, ms }, face);
    await S.go(S.slide(a, a.x + step, ms));
  }
}

async function hop(S, a, x, lift, ms) {
  const x0 = a.x;
  a.x = x;
  await S.go(S.move(a.el, [S.at(a, x0, a.y), S.at(a, (x0 + x) / 2, a.y - lift), S.at(a, x, a.y)], ms, "ease-in-out"));
}

const HAMMY = { name: "hamster" };

function play(run) {
  return skit(run, { w: 200, h: 34, max: Infinity, stand: F.SIT, leave: rollOut }, async (S) => {
    const k = Math.max(1, S.wide / SKIT.MAX); // the whole edge, so that it ends where the ball bounces: faster on a wide one
    const a = S.add(sprites().hamster, HAMMY.name);
    if (S.rare) { // the ball comes past empty, and its owner after it
      const ball = a, own = S.add(sprites().hamster, HAMMY.name);
      ball.el.dataset.sfActor = "ball";
      S.place(own, own.x - S.d * 110, S.y, S.d);
      const step = 72 * k;
      S.pose(ball, { from: F.EMPTY, n: 8, ms: (TURN / step) * 1000 }, S.d);
      S.pose(own, { from: F.FOOT, n: 2, ms: 200 }, S.d);
      const steps = Math.ceil((S.wide + 190) / step);
      for (let i = 0; i < steps; i++) await S.go(Promise.all([S.slide(ball, ball.x + S.d * step, 1000), S.slide(own, own.x + S.d * step, 1000)]));
      return;
    }
    const hit = S.X(1) - S.d * 28;
    await rollBy(S, a, hit - a.x, F.RUN, 46 * k, S.d);
    const bumps = S.add(sprites().bumps, "bumps");
    S.place(bumps, hit + S.d * 19, S.y - 7, S.d);
    S.pose(bumps, 0);
    S.run.fx(bumps.el, [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: 650, fill: "forwards" });
    S.pose(a, F.BUMP);
    await hop(S, a, hit - S.d * 12, 9, 320);
    await hop(S, a, hit - S.d * 16, 3, 200);
    bumps.el.remove();
    await S.go(S.wait(800)); // it did not expect that
    const back = Math.max(1, Math.floor((Math.abs(a.x - S.X(0)) - 46) / TURN));
    await rollBy(S, a, -S.d * back * TURN, F.TUMBLE, 66 * k, S.d);
    S.pose(a, F.SIT);
    await hop(S, a, a.x + S.d * 4, 0, 350); // it rocks to rest
    await hop(S, a, a.x - S.d * 4, 0, 350);
    const stars = S.add(sprites().stars, "stars");
    S.place(stars, a.x, S.y - 30, 1);
    S.pose(stars, { from: 0, n: 2, ms: 600 });
    await S.go(S.hold([[a, [F.DIZZY, F.DIZZY + 1]]], 2400, 400));
    stars.el.remove();
    await S.go(S.wait(300));
    await S.go(S.hold([[a, [F.SHAKE, F.SHAKE + 1]]], 840, 140));
    S.pose(a, F.SIT);
    await S.go(S.wait(700));
    S.pose(a, F.RUN, -S.d);
    await S.go(S.wait(500)); // head up again
    await rollBy(S, a, S.X(0) - S.d * 40 - a.x, F.RUN, 96 * k, -S.d);
  });
}

// its weather goes: it rolls out by the nearer end; in the rare act both go
// on the way they face, the hamster still after its ball
async function rollOut(S) {
  const out = S.actors.filter((a) => a.sp === sprites().hamster);
  for (const a of S.actors) if (!out.includes(a)) a.el.remove();
  const own = out[out.length - 1], d = S.rare || Math.abs(S.X(1) - own.x) < Math.abs(S.X(0) - own.x) ? S.d : -S.d;
  const by = S.X(d === S.d ? 1 : 0) + d * 24 - own.x, speed = Math.max(110, Math.abs(by) / 2.5);
  await $(Promise.all(out.map((a) => {
    const foot = S.rare && a === own;
    S.pose(a, foot ? { from: F.FOOT, n: 2, ms: 180 } : { from: S.rare ? F.EMPTY : F.RUN, n: 8, ms: (TURN / speed) * 1000 }, d);
    return S.slide(a, a.x + by, (Math.abs(by) / speed) * 1000);
  })));
}

defineSeason({
  id: "hamster-ball",
  name: "The hamster ball",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "mild" },
    actor: { name: "the hamster", select: '[data-sf-actor="hamster"]' },
  },
  internals: { WHEN, HAMSTER, F, HAM_PAL, ART, sprites },
});
