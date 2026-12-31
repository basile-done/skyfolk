// big-ball: everyday show, on a warm or hot day or night with a clear or partly cloudy sky and no holiday: a beetle pushes a ball of earth backwards, climbs on top, dances, and the ball rolls away under it
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the beetle 16 × 12, facing right, feet on the bottom row; the ball 14 × 14
const BEETLE_PAL = { ...PAL, m: "#41539c", h: "#b4c8ff", t: "#2b3463", j: "#5a68ad" }; // shell, its shine, the head, the legs
const GREEN_PAL = { ...PAL, m: "#2f9457", h: "#c4f7b0", t: "#1d5c3c", j: "#4f9a6e" };
const STAND = [
  ...blank(16, 5),
  "....mmmmm.......",
  "..mmhhmmmm..j.j.",
  ".mhhmmmmmmtttj..",
  ".mmmmmmmmmttnkt.",
  "..mmmmmmmmtttt..",
  "...j.j...j..j...",
  ".jj..jj.jj..jj..",
];
const step = (a, b) => fr(STAND, { 10: a, 11: b });
const PUSH = [ // head down, the hind legs up against the ball behind it
  ...blank(16, 4),
  "...mmm..........",
  ".jmhhmmm........",
  "j.mhmmmmmm......",
  "j.jmmmmmmmtt....",
  ".j..mmmmmmttt...",
  "j.....mmmmttnk..",
  ".......j..ttttt.",
  "......jj...jj.tt",
];
const PUSH2 = fr(PUSH, {
  5: "..mhhmmm........",
  6: "jjmhmmmmmm......",
  7: "j.jjmmmmmmtt....",
  8: "jj..mmmmmmttt...",
  9: "......mmmmttnk..",
  10: ".........jttttt.",
  11: "........jj..jjtt",
});
const UP = [ // reared up on the hind legs, the front ones in the air
  "..........j...jj",
  "..........j..j..",
  ".......ttt.j.j..",
  "......tttnkj.j..",
  ".....mttttttj...",
  "....mhmttttt....",
  "...mhhmmmm......",
  "...mhmmmmm......",
  "...mmmmmmm......",
  "....mmmmm.......",
  "....j...j.......",
  "...jj...jj......",
];
const UP2 = fr(UP, {
  0: "........jj......",
  1: ".........j....jj",
  2: ".......tttj..j..",
  3: "......tttnk.j...",
  4: ".....mttttttj...",
});
const FRONT = [
  ".jj..........jj.",
  "..j..j....j..j..",
  "...j..j..j..j...",
  "....jtnttntj....",
  ".....tkttkt.....",
  "....mmttttmm....",
  "...mhhmmmmmmm...",
  "...mhmmmmmmmm...",
  "...mmmmmmmmmm...",
  "....mmmmmmmm....",
  "....j......j....",
  "...jj......jj...",
];
const BACK = fr(FRONT, {
  1: "..j..........j..",
  2: "...j........j...",
  3: "....j.tttt.j....",
  4: ".....tttttt.....",
  6: "...mhhmttmmmm...",
  7: "...mhmmttmmmm...",
  8: "...mmmmttmmmm...",
  9: "....mmmttmmm....",
});
const FALL = [ // head over heels, all legs in the air
  "................",
  "................",
  "..j...j...j..j..",
  "..jj..j..j..jj..",
  "...j..j..j..j...",
  "...jj.j.j..jj...",
  "..mmmmmmmmtttt..",
  ".mmmmmmmmmmttnk.",
  ".mhmmmmmmmmtttt.",
  "..mhhmmmmmttt.tt",
  "...mmhhmmm......",
  ".....mmmm.......",
];
const SIT = [ // on its behind, the head up
  "................",
  "................",
  "..........j.j...",
  ".........j.j....",
  ".......tttt.....",
  "......ttttnk....",
  "....mmtttttttt..",
  "...mhhmmtt......",
  "..mhhmmmmmjj....",
  "..mhmmmmmm..j...",
  "..mmmmmmmmjjj...",
  "...mmmmm..jjjj..",
];
const BEETLE = [
  STAND,
  step("...j..j..j..j...", "..jj..jj.jj..jj."),
  step("....j.j....j.j..", "..jj..jj..jj.jj."),
  step("...jj...j..j.j..", ".jj.jj.jj..jj.jj"),
  PUSH, PUSH2, UP, UP2, FRONT, BACK, FALL, SIT,
];
const F = { STAND: 0, PUSH: 4, UP: 6, FRONT: 8, BACK: 9, FALL: 10, SIT: 11 };
// a ball of earth: the light stays, the clods go round in eight frames
const BALL = Array.from({ length: 8 }, (_, k) => Array.from({ length: 14 }, (_, y) => Array.from({ length: 14 }, (_, x) => {
  const dx = x - 6.5, dy = y - 6.5;
  if (dx * dx + dy * dy > 47) return ".";
  for (const [r, deg, ch] of [[4.3, 0, "a"], [3, 120, "l"], [4.6, 215, "a"], [1.2, 300, "a"]]) {
    const t = ((deg + k * 45) * Math.PI) / 180;
    if (Math.hypot(dx - r * Math.cos(t), dy - r * Math.sin(t)) < 1.3) return ch;
  }
  return dx + dy > 5 ? "a" : dx + dy < -5 ? "l" : "b";
}).join("")));
const BALL_PAL = { ...PAL, b: "#9c6b3d", l: "#c99a62", a: "#6d4527" };
const ART = { beetle: { frames: BEETLE, pal: BEETLE_PAL }, green: { frames: BEETLE, pal: GREEN_PAL }, ball: { frames: BALL, pal: BALL_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy"], band: ["warm", "hot"], phase: ["morning", "afternoon", "dusk", "night"] };

const TOUCH = 28; // px from the ball's middle to the beetle's, pushing
const TOP = 29; // px above the edge: the beetle's feet on the ball
const TURN = 88; // px the ball rolls in one turn

const spin = (S, ball, speed, dir) => { ball.cycle = (TURN / speed) * 1000; S.pose(ball, -1, dir); };
const halt = (S, ball, gone) => S.pose(ball, Math.round(gone / (TURN / 8)) % 8);
// Slides [actor, to x] together, in short steps, so a change of weather does not have to wait long.
async function together(S, list, ms) {
  const from = list.map(([a]) => a.x), n = Math.ceil(ms / 500);
  for (let i = 1; i <= n; i++) await S.go(Promise.all(list.map(([a, x], k) => S.slide(a, from[k] + ((x - from[k]) * i) / n, ms / n))));
}
const glide = (S, list, speed) => together(S, list, (Math.abs(list[0][1] - list[0][0].x) / speed) * 1000);

// It climbs the side of the ball: rears up against it, walks up and over the top, its feet on the ball all the way.
function climb(S, a, ball, side) {
  const kf = [[32, 0, 0], [24, 10, 45, 0.3], [11, 25, 45, 0.62], [6, 28, 22, 0.82], [0, TOP, 0]].map(([x, up, deg, offset]) => {
    const { transform } = S.at(a, ball.x + side * x, S.y - up);
    return { transform: `${transform} rotate(${side * deg}deg)`, ...(offset && { offset }) };
  });
  a.el.style.transformOrigin = "50% calc(100% - 2px)"; // the feet
  S.cycle(a, 0, 4, 360, -side);
  S.place(a, ball.x, S.y - TOP, -side);
  return S.move(a.el, kf, 1700);
}
// once round itself, the front legs in the air
async function dance(S, a, d) {
  for (const [f, dir] of [[F.UP, -d], [F.UP + 1, -d], [F.FRONT, 1], [F.UP, d], [F.UP + 1, d], [F.BACK, 1], [F.UP, -d], [F.UP + 1, -d]]) {
    S.pose(a, f, dir);
    await S.go(S.wait(330));
  }
  S.pose(a, F.FRONT);
  await S.go(S.wait(800));
}

async function act(S) {
  const d = S.d, sp = sprites();
  const b = S.add(sp.beetle, "beetle", { n: 4, cycle: 480 }); // first, so it goes round behind the ball
  const ball = S.add(sp.ball, "ball", { n: 8 });
  S.cast = { b, ball, g: null };
  const stop = S.X(0) + d * Math.max(80, S.wide * 0.3), from = S.X(0) - d * 20;
  S.place(ball, from, S.y, d);
  S.place(b, from - d * TOUCH, S.y, -d);

  // pushed in backwards
  S.cycle(b, F.PUSH, 2, 360, -d);
  spin(S, ball, 32, d);
  await glide(S, [[ball, stop], [b, stop - d * TOUCH]], 32);
  halt(S, ball, Math.abs(stop - from));
  S.pose(b, F.STAND, -d);
  await S.go(S.wait(700));
  // round to the other side, and up
  S.pose(b, -1, d);
  await glide(S, [[b, ball.x + d * 32]], 46);
  S.pose(b, F.STAND, -d);
  await S.go(S.wait(350));
  S.pose(b, F.SIT, -d); // it looks up at it
  await S.go(S.wait(600));
  await S.go(climb(S, b, ball, d));
  S.pose(b, F.STAND, -d);
  await S.go(S.wait(400));
  await dance(S, b, d);
  S.pose(b, F.STAND, -d);
  await S.go(S.wait(600));

  // the ball has ideas of its own
  const run = Math.min(130, S.wide * 0.34);
  for (const [part, speed, legs] of [[0.14, 18, 520], [0.33, 40, 320], [0.53, 66, 200]]) {
    S.cycle(b, 0, 4, legs, -d);
    spin(S, ball, speed, d);
    const x = ball.x + d * run * part;
    await glide(S, [[ball, x], [b, x]], speed);
  }
  S.pose(b, F.FALL, -d);
  spin(S, ball, 48, d);
  const behind = b.x - d * 16, away = S.X(1) + d * 30;
  await S.go(Promise.all([S.jump(b, behind, S.y, 12, F.FALL, 450), S.slide(ball, ball.x + d * 22, 450)]));
  S.land(b);
  S.pose(b, F.SIT, d);
  if (!S.rare) S.mark(b, "bang");
  const roll = async (ms) => together(S, [[ball, d * (away - ball.x) > 48 * ms / 1000 ? ball.x + d * 48 * ms / 1000 : away]], ms);
  await roll(1300);

  if (S.rare) { // this once it comes back, with somebody else on top
    await glide(S, [[ball, away]], 60);
    await S.go(S.wait(400));
    const g = S.add(sp.green, "green-beetle", { n: 4, cycle: 260 });
    S.cast.g = g;
    S.place(g, away, S.y - TOP, d);
    S.cycle(g, F.UP, 2, 440, d);
    spin(S, ball, 52, -d);
    const back = b.x + d * 58;
    await glide(S, [[ball, back], [g, back]], 52);
    halt(S, ball, Math.abs(away - back));
    S.mark(b, "bang");
    await dance(S, g, -d);
    S.mark(b, "heart");
    await S.go(S.wait(900));
    S.cycle(g, 0, 4, 260, -d);
    spin(S, ball, 72, d);
    await S.go(S.wait(300));
    S.pose(b, -1, d);
    await glide(S, [[ball, away + d * 30], [g, away + d * 30], [b, away - d * 12]], 76);
    await S.go(S.off(b, d, 76));
    return;
  }
  // after it!
  b.cycle = 240;
  S.pose(b, -1, d);
  const end = S.X(1) + d * (b.w / 2 + 6), ms = (Math.abs(end - b.x) / 70) * 1000;
  await together(S, [[b, end], [ball, d * (away - ball.x) > 48 * ms / 1000 ? ball.x + d * 48 * ms / 1000 : away]], ms);
}

// The weather goes: it gets behind the ball and rolls it off.
async function rollOff(S) {
  const { b, ball, g } = S.cast, inside = (a) => (a.x - S.X(0)) * S.d > 0 && (S.X(1) - a.x) * S.d > 0;
  if (!inside(ball)) { // the ball is gone: it goes after it
    if (!inside(b)) return;
    S.pose(b, -1, S.d);
    b.y = S.y;
    await $(S.off(b, S.d, Math.max(90, Math.abs(S.X(1) - b.x) / 1.8)));
    return;
  }
  const down = b.y > S.y - 4, e = g || !down || (b.x - ball.x) * S.d < 4 ? S.d : -S.d;
  const x = ball.x - e * TOUCH;
  if (Math.abs(b.x - x) > 3 || !down) await $(S.jump(b, x, S.y, down ? 8 : 14, down ? F.STAND : F.FALL, 420)); // a hop; from the top a tumble
  S.cycle(b, F.PUSH, 2, 200, -e);
  const end = e === S.d ? S.X(1) : S.X(0), to = end + e * (TOUCH + 26), ms = Math.min(2100, (Math.abs(to - ball.x) / 80) * 1000);
  spin(S, ball, (Math.abs(to - ball.x) / ms) * 1000, e);
  await $(Promise.all([S.slide(ball, to, ms), S.slide(b, to - e * TOUCH, ms), g && S.slide(g, to, ms)]));
}

function play(run) {
  return skit(run, { w: 210, h: 54, max: 420, leave: rollOff }, act);
}

defineSeason({
  id: "big-ball",
  name: "The beetle's big ball",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "warm" },
    actor: { name: "the beetle", select: '[data-sf-actor="beetle"]' },
  },
  internals: { WHEN, BEETLE, BALL, F, ART, sprites },
});
