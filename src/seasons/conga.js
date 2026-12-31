// conga: everyday show, on a mild or warm, sunny or partly cloudy day with no holiday: six caterpillars dance nose to tail, three steps and a hop; the leader looks over the end, climbs back over the others and joins the end of its own line
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 22 × 12, facing right, feet on the bottom row
const CONGA_PAL = { ...PAL, g: "#b9ea6e", e: "#6fc23c", d: "#3c8a2a", p: "#f29a8e", t: "#b8923e", h: "#e0c473", q: "#7a5c26", m: "#8e2320" };
const BEAD = [".ggg.", "dgeee", "deeee", "deeee", ".ddd.", ".d.d."];
const FACE = ["..ggg..", ".gggee.", "ggekeke", "deeeeee", "deepkkp", ".deeee.", "..dd.d."];
const FACE_DOWN = ["..ggg..", ".gggee.", "ggeeeee", "deekeke", "deeeeee", ".depkkp", "..dd.d."];
const FACE_DUCK = [".gggee.", "ggekeke", "deeeeee", "deepkkp", ".deeee.", "..dd.d."];
const BOW_TIE = ["rr.rr", "rrmrr", "rr.rr"];
const UP = ["y...y", ".d.d.", ".d.d."], BACK = ["yy....", "..dddd"], AHEAD = ["dd..", "..d.", "..yy"];
const sheet = (parts) => {
  const g = blank(22, 12).map((r) => [...r]);
  for (const [part, x, y] of parts) part.forEach((row, j) => [...row].forEach((c, i) => { if (c !== "." && g[y + j] && x + i < 22) g[y + j][x + i] = c; }));
  return g.map((r) => r.join(""));
};
// lift: how high each of the three beads is (tail first); hx, hy: the head; feel: "up", "back" (ducked) or "ahead"
const worm = (bow, { lift = [0, 0, 0], hx = 12, hy = 0, face = FACE, feel = "up" } = {}) => {
  const top = 12 - face.length - hy, f = feel === "up" ? [UP, hx + 2, top - 3] : feel === "back" ? [BACK, hx - 3, top - 1] : [AHEAD, hx + 5, top - 1];
  return sheet([...lift.map((l, i) => [BEAD, i * 4, 6 - l]), [face, hx, top], f, ...(bow ? [[BOW_TIE, hx - 3, top - (feel === "up" ? 2 : 1)]] : [])]);
};
const WAVE = [2, 1, 0, 1];
const BALL = sheet([[[
  "...ggdg...",
  ".ggeedeeg.",
  ".gdeedeedg",
  "geedddddee",
  "geeedggggd",
  "dddedgkeke",
  "deeedeeeee",
  ".deeddpkkp",
  "..dddddee.",
], 6, 3]]);
const caterpillar = (bow) => [
  ...[0, 1, 2, 3].map((f) => worm(bow, { lift: [0, 1, 2].map((i) => WAVE[(i - f + 4) % 4]), hy: (3 - f + 4) % 4 === 0 ? 1 : 0 })),
  worm(bow), // flat
  worm(bow, { face: FACE_DUCK, feel: "back" }),
  worm(bow, { lift: [0, 0, 1], hx: 13, hy: 2 }), // head up, stretched out
  worm(bow, { lift: [0, 3, 1], hx: 13, face: FACE_DOWN, feel: "ahead" }), // the back high, the nose over the end
  worm(bow, { lift: [0, 3, 3], hx: 10 }), // beginning to curl
  bow ? sheet([[BALL, 0, 0], [BOW_TIE, 4, 2]]) : BALL,
  worm(bow, { lift: [0, 1, 2], hy: 3 }), // the beat of the conga: up on its hind legs
];
const F = { FLAT: 4, DUCK: 5, PEER: 6, LOOK: 7, CURL: 8, BALL: 9, KICK: 10 };
// ---- the butterfly of the rare ending, 18 × 13, facing right: wings up, half way, down
const WINGS = [[
  "..mmm...mmm.......",
  ".mrryrm.mrrm......",
  ".mryyrrmmyrrm.....",
  ".mrryrrmrrrrm.k..k",
  "..mrrrrmrrrm..k.k.",
  "...mrrrmrrm..gg...",
  "....mrrmrm.geeke..",
  "....ggeegeegeeee..",
  "...gee..ee...ee...",
  "..................",
  "..................",
  "..................",
  "..................",
], [
  "..................",
  "..................",
  "..................",
  "..............k..k",
  "mmmm...mmm....k.k.",
  "mryrmmmrrrmm.gg...",
  "mrryyrrmryrrgeeke.",
  ".mmrrrrrmrrrgeeee.",
  "...ggeegeeee.ee...",
  "...gee..ee........",
  "..................",
  "..................",
  "..................",
], [
  "..................",
  "..................",
  "..................",
  "..............k..k",
  "..............k.k.",
  ".............gg...",
  "....ggeegeegeeke..",
  "...gmrrmrrmgeeee..",
  "...mrrrmrrrm.ee...",
  "..mryyrmryrrm.....",
  "..mrryrmmrrm......",
  "...mrrm..mm.......",
  "....mm............",
]];
const LEADER = caterpillar(true), WORM = caterpillar(false);
const ART = { leader: { frames: LEADER, pal: CONGA_PAL }, worm: { frames: WORM, pal: CONGA_PAL }, butterfly: { frames: WINGS, pal: { ...CONGA_PAL, r: "#ff9a3c", y: "#ffe27a", m: "#a3431c" } } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["mild", "warm"], phase: ["morning", "afternoon"] };
const GAP = 40, TOP = 13, STEP = 480; // px from nose to nose; how high the backs are; ms of one wave

function play(run) {
  return skit(run, { w: 300, h: 36, speed: 85, cycle: STEP, leave: curlUp }, async (S) => {
    const d = S.d, line = S.line = Array.from({ length: 6 }, (_, i) => (i ? S.add(sprites().worm, `caterpillar-${i + 1}`) : S.add(sprites().leader, "caterpillar-1")));
    const end = S.X(1) - d * 36, start = S.X(0) - d * 24, far = Math.abs(end - start), pace = Math.max(85, far / 4);
    line.forEach((a, i) => S.place(a, start - d * GAP * i, S.y));
    const wait = async (ms) => { for (; ms > 0; ms -= 400) await S.go(S.wait(Math.min(400, ms))); };
    const pose = (a, f, dir = a.d) => S.pose(a, f, dir);
    const flat = (dir) => line.forEach((a) => pose(a, F.FLAT, dir));
    // one wave at a time, so the act can stop between two of them: three steps and a hop, all together
    const march = async (list, dx, speed, dance = true) => {
      const n = Math.max(1, Math.ceil((Math.abs(dx) * 1000) / (speed * STEP))), step = dx / n;
      for (let i = 0; i < n; i++) {
        const hop = dance && i % 4 === 3;
        if (hop) S.mark(list[0], "note");
        await S.go(Promise.all(list.map((a) => (hop ? S.jump(a, a.x + step, S.y, 7, F.KICK, STEP) : S.walk(a, S.leg, a.x + step, (Math.abs(step) * 1000) / STEP)))));
      }
    };
    const look = async (a) => {
      flat(d);
      await wait(200);
      pose(a, F.PEER);
      await wait(300);
      pose(a, F.LOOK);
      S.mark(a, "ask", { at: -14 });
      await wait(900);
      pose(a, F.FLAT);
      await wait(100);
    };
    await march(line, end - start, pace);
    for (let turn = 0; turn < 2; turn++) {
      const a = line[0], rest = line.slice(1), tail = end - d * GAP * 6;
      await look(a);
      pose(a, F.FLAT, -d); // nose to nose with the next one
      await wait(500);
      rest.forEach((b) => pose(b, F.DUCK));
      await wait(200);
      await S.go(S.jump(a, a.x - d * 18, S.y - TOP, 12, 0, 300));
      const to = tail + d * 18, n = Math.ceil(Math.abs(to - a.x) / 60), step = (to - a.x) / n;
      for (let i = 0; i < n; i++) {
        await S.go(S.walk(a, S.leg, a.x + step, (Math.abs(step) * 1000) / STEP));
        rest.forEach((b) => { if (d * (b.x - a.x) > 40) pose(b, F.FLAT); });
      }
      await S.go(S.jump(a, tail, S.y, 8, 0, 300));
      flat(d);
      await wait(300);
      line.push(line.shift()); // the next one is the leader
      await march(line, d * GAP, 85, false);
    }
    await look(line[0]);
    if (S.rare) await hatch(S, line, wait);
    await wait(300); // they give up
    for (const a of line) {
      pose(a, F.FLAT, -d);
      await wait(100);
    }
    await wait(200);
    await march(line, start - end - (6 - line.length) * d * GAP, pace);
  });
}

// once in a while the third in front knows the way: it curls up, comes out a butterfly and flies on over the end
async function hatch(S, line, wait) {
  const a = line[0], d = S.d;
  S.pose(a, F.CURL);
  await wait(250);
  S.pose(a, F.BALL);
  await wait(900);
  S.run.fx(a.el.sq, [0, 2, -2, 2, -2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 350, iterations: 2 });
  await wait(700);
  const b = (S.fly = S.add(sprites().butterfly, "butterfly", { n: 3, cycle: 330 }));
  S.place(b, a.x, S.y);
  S.cycle(b, 0, 3, 330);
  line.shift();
  S.fade(a, 1, 0, 300);
  await S.go(S.fade(b, 0, 1, 300));
  line.forEach((c) => S.pose(c, F.PEER));
  const x0 = a.x, x1 = S.X(1) + d * 30, up = [0, 16, 26, 20, 30, 24, 34];
  for (let i = 1; i < up.length; i++) {
    const x = x0 + ((x1 - x0) * Math.max(0, i - 2)) / (up.length - 3), from = S.at(b, b.x, b.y);
    b.x = x;
    b.y = S.y - up[i];
    await S.go(S.move(b.el, [from, S.at(b, b.x, b.y)], 520, "ease-in-out"));
  }
  S.mark(line[0], "ask");
  await wait(1200);
}

// the weather went: they curl up one after the other and fade; the one on the backs first, right on top of the nearest, then that one
async function curlUp(S) {
  const top = S.line.find((a) => a.y < S.y) || S.line[0], far = (a) => Math.abs(a.x - top.x);
  const order = top.y < S.y ? [top, ...S.line.filter((a) => a !== top).sort((p, q) => far(p) - far(q))] : S.line, all = [];
  const curl = async (a) => {
    S.pose(a, F.CURL);
    await $(a.y < S.y ? S.lob(a, order[1].x, S.y - 18, 8, { up: 120, down: 120 }) : S.wait(200));
    S.pose(a, F.BALL);
    await $(S.wait(400));
    await $(S.fade(a, 1, 0, 450));
  };
  if (S.fly) all.push(S.fade(S.fly, 1, 0, 500));
  for (const a of order) {
    all.push(curl(a));
    await $(S.wait(150));
  }
  await $(Promise.all(all));
}

defineSeason({
  id: "conga",
  name: "The caterpillar conga",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "mild" },
    actor: { name: "the leading caterpillar", select: '[data-sf-actor="caterpillar-1"]' },
  },
  internals: { WHEN, LEADER, WORM, WINGS, F, CONGA_PAL, ART, sprites },
});
