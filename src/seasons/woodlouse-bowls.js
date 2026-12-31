// woodlouse-bowls: everyday show, on a cool or mild cloudy or foggy dawn, dusk or night with no holiday: one woodlouse curls into a ball, the other aims it at three mushrooms, and misses
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: woodlice 21 × 11 facing right, mushrooms 11 × 10, feet on the bottom row
const LOUSE_PAL = { ...PAL, h: "#8b919e", j: "#565c69", m: "#bcc2cd", f: "#a3a9b5" }; // shell, the joints between its plates, the light on top, legs
const BODY = [ // no legs, no feelers
  ".....mmmjmmm.......",
  "...mmjmmjmmjmm.....",
  "..mhjhhjhhjhhjhh...",
  ".hhjhhjhhjhhjhhhh..",
  ".hhjhhjhhjhhjhhkh..",
  "hhhjhhjhhjhhjhhhh..",
  "hjjjjjjjjjjjjjjj...",
];
const LEGS = ["..f.f.f.f.f.f.f....", "...f.f.f.f.f.f.f..."];
const louse = (body, feelers, legs = 0) => dots(stamp(stamp(blank(21, 11), body, 0, 3), [LEGS[legs]], 0, 10), feelers.map(([x, y]) => [x, y, "m"]));
const AHEAD = [[17, 5], [18, 4], [19, 4], [20, 5]];
const RAISED = fr(BODY, { 0: ".....mmmjmmm.mmm...", 1: "...mmjmmjmmjmhhkh..", 2: "..mhjhhjhhjhhjhhh..", 3: ".hhjhhjhhjhhjhhh...", 4: ".hhjhhjhhjhhjhh...." }); // the head lifted
const LOW = fr(BODY, { 0: "...mmmm............", 1: "..mmjmmmjmmm.......", 2: ".mhjhhjhhjhhjmm....", 3: ".hhjhhjhhjhhjhhh...", 4: ".hhjhhjhhjhhjhhhh..", 5: "hhhjhhjhhjhhjhhkh.." }); // tail up, head down
const HUNCH = [ // half rolled up
  ".....................",
  ".....................",
  ".....................",
  ".....................",
  ".......mmmmmm........",
  ".....mmjmmjmmmm......",
  "....mhjhhjhhjhhh.....",
  "...hhhjhhjhhjhhhh....",
  "...hhjhhjhhjhhjhk....",
  "...hhjhh....hhjhh....",
  "....jj........jj.....",
];
// a curled one, 9 × 9: the plates turn as it rolls
const ball = (turn) => {
  const rows = blank(21, 11).map((r) => r.split("")), c = Math.cos(turn), s = Math.sin(turn);
  for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
    if (x * x + y * y > 21) continue;
    const u = x * c + y * s, v = y * c - x * s, plate = Math.abs(Math.round(u + (v * v) / 9)) === 2;
    rows[y + 6][x + 10] = plate ? "j" : x + y < -3 ? "m" : "h";
  }
  return rows.map((r) => r.join(""));
};
const LOUSE = [
  louse(BODY, AHEAD),
  louse(BODY, AHEAD, 1),
  louse(RAISED, [[17, 2], [18, 1], [19, 0], [20, 0]]), // looks far off
  louse(LOW, [[17, 7], [18, 7], [19, 8], [20, 9]]), // looks down at the ball
  louse(LOW, [[18, 7], [19, 7], [20, 7]], 1), // leans in and pushes
  louse(LOW, [[18, 9], [18, 10], [19, 10], [20, 10]]), // the feelers sink to the ground
  HUNCH,
  ball(0), ball(-Math.PI / 4), ball(-Math.PI / 2), ball((-3 * Math.PI) / 4),
];
const F = { WALK: 0, STEP: 1, LOOK: 2, PEER: 3, PUSH: 4, DROOP: 5, HUNCH: 6, BALL: 7 };
const CAP = [
  "...rrrrr...",
  ".rrnrrrrrr.",
  "rrrrrrnnrrr",
  "rnnrrrrrrnr",
  "rrrrrnrrrrr",
];
const SHROOM = [
  [...CAP, "....www....", "....www....", "....www....", "...wwwww...", "...wwwww..."],
  [...CAP, "....www....", "....www....", "....w.w....", "...ll.ll...", "..........."], // on its feet, one up
  [...CAP, "....www....", "....www....", "...w...w...", "...l...l...", "..ll...ll.."],
];
const ART = { louse: { frames: LOUSE, pal: LOUSE_PAL }, shroom: { frames: SHROOM, pal: PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "fog", "partlycloudy"], band: ["cool", "mild"], phase: ["dawn", "dusk", "night"] };

// Curled up (or uncurled) by way of the hunch.
const curl = async (S, a, dir = a.d) => { S.pose(a, F.HUNCH, dir); await $(S.wait(220)); S.pose(a, F.BALL, dir); a.curled = true; };
const uncurl = async (S, a, dir = a.d) => { S.pose(a, F.HUNCH, dir); await $(S.wait(260)); S.pose(a, F.WALK, dir); a.curled = false; };
// The ball rolls to x in ms, its plates turning (a turn every `turn` ms).
const roll = async (S, a, x, ms, turn, easing) => {
  S.cycle(a, F.BALL, 4, turn, Math.sign(x - a.x) || a.d);
  const ok = await S.slide(a, x, ms, easing);
  S.pose(a, F.BALL);
  return ok;
};
// Both curl up and roll away, out of the end they came from (one that got
// past the mushrooms goes on out of the far one), and the mushrooms go back
// into the card.
async function away(S) {
  const first = S.shrooms[0], seen = (a) => (a.x - S.X(0)) * S.d > -a.w / 2 && (S.X(1) - a.x) * S.d > -a.w / 2;
  const lice = S.lice.filter(seen), past = (a) => (a.x - first.x) * S.d > 0, out = (a) => (past(a) ? S.d : -S.d);
  const end = (a) => S.X(past(a) ? 1 : 0) + out(a) * a.w;
  const speed = Math.max(130, ...lice.map((a) => Math.abs(end(a) - a.x) / 1.7)); // px a second
  // all curled before any of them moves, so that none rolls through another
  await $(Promise.all(lice.filter((a) => !a.curled).map((a) => curl(S, a, out(a)))));
  await $(Promise.all(lice.map((a) => roll(S, a, end(a), (Math.abs(end(a) - a.x) / speed) * 1000, 420))));
  await $(Promise.all(S.shrooms.map(async (m) => {
    S.pose(m, 0);
    await $(S.down(m, 500));
  })));
}

function play(run) {
  return skit(run, { w: 260, h: 24, max: 320, speed: 44, leave: away }, async (S) => {
    const d = S.d, wait = (ms) => S.go(S.wait(ms)), shroom = sprites().shroom;
    // the pins: added first, so that a ball passes in front of them
    const pins = (S.shrooms = [70, 46, 22].map((px) => { const m = S.add(shroom, "mushroom"); S.place(m, S.X(1) - d * px, S.y + m.h); return m; }));
    const a = S.add(sprites().louse, "ball", { n: 2, cycle: 240 }), b = S.add(sprites().louse, "thrower", { n: 2, cycle: 240 });
    S.lice = [a, b];
    S.place(b, b.x - d * 44, S.y);
    for (const m of pins) { await S.go(S.up(m, null, 420)); }
    const home = a.x + d * (S.wide * 0.33 + 26);
    await S.go(Promise.all([S.walk(a, S.leg, home), S.walk(b, S.leg, home - d * 62)]));
    await wait(600);
    await S.go(curl(S, a));
    await wait(800);
    await S.go(S.walk(b, S.leg, a.x - d * 28, 30)); // takes its place behind it
    await wait(400);
    S.pose(b, F.LOOK);
    await wait(1000);
    S.pose(b, F.PEER);
    await wait(800);
    S.pose(b, F.LOOK);
    await wait(700);
    for (let i = 0; i < 2; i++) { // two small nudges that do not let go
      S.pose(b, F.PUSH);
      await S.go(Promise.all([S.slide(b, b.x + d * 4, 260), S.slide(a, a.x + d * 4, 260)]));
      await S.go(Promise.all([S.slide(b, b.x - d * 4, 320), S.slide(a, a.x - d * 4, 320)]));
      S.pose(b, F.PEER);
      await wait(420);
    }
    await wait(500);
    S.pose(b, F.PUSH);
    await S.go(Promise.all([S.slide(b, b.x + d * 9, 180), S.slide(a, a.x + d * 9, 180)])); // the push
    if (S.rare) { // straight at them, and each hops on small feet just as the ball rolls under it
      const ms = (x) => (Math.abs(x - a.x) / 120) * 1000, end = S.X(1) + d * a.w, HOP = 540;
      const hops = pins.map((m) => {
        const t = ms(m.x) - HOP / 2;
        return S.wait(t - 260).then(() => { S.pose(m, 2); return S.wait(260); }).then(() => S.jump(m, m.x, S.y, 30, 1, HOP)).then(() => S.pose(m, 2));
      });
      S.pose(b, F.LOOK);
      await S.go(Promise.all([roll(S, a, end, ms(end), 420), ...hops]));
      await wait(400);
      await S.go(S.hold(pins.map((m) => [m, [1, 2]]), 640, 160)); // they shuffle their feet
      for (const m of pins) S.pose(m, 0);
      await wait(500);
      S.mark(b, "bang");
      await wait(1500);
    } else {
      const stop = pins[0].x - d * 38, dist = stop - a.x;
      S.pose(b, F.LOOK);
      await S.go(roll(S, a, a.x + dist * 0.72, Math.abs(dist * 0.72) * 9, 400));
      await S.go(roll(S, a, stop, 1100, 1100, "cubic-bezier(.15,.6,.4,1)")); // it loses its way just short
      await S.go(S.slide(a, stop - d * 3, 350, "ease-in-out"));
      await wait(1100);
      await S.go(uncurl(S, a));
      await wait(500);
      S.pose(a, F.LOOK, d); // at the mushrooms
      await wait(800);
      S.pose(a, F.WALK, d);
      await S.go(S.slide(a, a.x + d * 12, 380)); // one hopeful poke with the feelers
      await wait(350);
      await S.go(S.slide(a, a.x - d * 5, 160));
      await S.go(S.slide(a, a.x + d * 5, 160));
      await wait(900); // nothing falls
      await S.go(S.slide(a, a.x - d * 12, 400));
      S.pose(a, F.LOOK, -d); // and back
      await wait(700);
      S.pose(b, F.DROOP);
      await wait(1500);
    }
    await S.go(away(S));
  });
}

defineSeason({
  id: "woodlouse-bowls",
  name: "Woodlouse bowls",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "dusk", band: "mild" },
    actor: { name: "the woodlouse that throws", select: '[data-sf-actor="thrower"]' },
  },
  internals: { WHEN, LOUSE, SHROOM, F, ART, sprites },
});
