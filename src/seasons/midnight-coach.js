// midnight-coach: everyday show, on a dry night with no holiday: two mice pull a pumpkin coach in, halfway it is only a pumpkin again, and they push
//
// Stateless; one act (helpers/skit.js, skit) per sequence. The coach is two
// actors: the pumpkin, held two art pixels up, and over it the trim (crown,
// window, wheels), which fades when the hour strikes. The ropes are drawn
// behind the mice, so they travel with them. Walking is done in short steps, so
// that the act can leave quickly when the weather turns.

// ---- art. The mouse: 16 × 11, facing right, feet on the bottom row
const MC_PAL = { ...PAL, m: "#9b9ba8", i: "#c9c9d4", q: "#6b6b78", p: "#f29aa8", h: "#ffb257", z: "#e87f26", j: "#b6561a", t: "#5d8233", G: "#b98a24" };
const HEAD = [
  ".mm....",
  "mppm...",
  "mppm...",
  "mmmmm..",
  "mmmmkm.",
  "mmmmmmp",
  ".mmmm..",
];
const TRUNK = [
  "................",
  "................",
  ".p..............",
  "p...............",
  "p....iiiiii.....",
  "p..iimmmmmmmm...",
  ".p.mmmmmmmrr....",
  "..pmmmmmmmrrm...",
  "...mmmmmmmmm....",
];
const legs = (a, b) => [...TRUNK, a, b];
const body = legs("....mq....mq....", "...m..q..m..q...");
const MOUSE = [
  stamp(body, HEAD, 9, 0),
  stamp(legs(".....m.....m....", ".....mq....mq..."), HEAD, 9, 0),
  stamp(legs("....qm....qm....", "...q..m..q..m..."), HEAD, 9, 0),
  stamp(legs(".....q.....q....", ".....qm....qm..."), HEAD, 9, 0),
  ...[["..mm...qq..mm...", ".mm....qq...mm.."], ["....mmqq..mm....", "....mm.qq..mm..."]].map((l) => [ // rump up, head down, legs braced
    "................",
    "................",
    "................",
    "...iiii.........",
    "..iimmmmm.mm....",
    ".pmmmmmmmmppm...",
    "p.mmmmmmmmppmmm.",
    "p.mmmmmmrrmmkmm.",
    "p..mm.mmrrmmmmmp",
    ...l,
  ]),
];
const F = { STAND: 0, PUSH: 4 };
// The pumpkin: 17 × 11, eight frames of one turn (ribs and stem go round)
const PUMPKIN = Array.from({ length: 8 }, (_, n) => {
  const a = (n * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a), g = grid(17, 11);
  for (let y = 0; y < 11; y++) for (let x = 0; x < 17; x++) {
    const u = (x - 8) / 6.5, v = (y - 6) / 4.6;
    if (u * u + v * v > 1.02) continue;
    const ru = u * c + v * s, rv = v * c - u * s, rib = Math.sqrt(Math.max(0, 1 - rv * rv));
    px(g, x, y, Math.abs(Math.abs(ru) - 0.5 * rib) < 0.09 ? "j" : (u + 0.45) ** 2 + (v + 0.45) ** 2 < 0.12 ? "h" : "z");
  }
  for (const k of [1, 1.3]) for (const w of [0, 1]) px(g, Math.round(8 + 5.6 * k * s + w * c), Math.round(6 - 4.4 * k * c + w * s), "t");
  return out(g);
});
// The trim: 17 × 14, crown, window and two golden wheels (two frames of spokes)
const TRIM = [
  [".yyy.", "yGyGy", "yyyyy", "yGyGy", ".yyy."],
  [".yyy.", "yyGyy", "yGyGy", "yyGyy", ".yyy."],
].map((wheel) => {
  let g = blank(17, 14);
  g = stamp(g, ["y..y..y", "yy.y.yy", "yyyyyyy", "GryGyrG"], 5, 0);
  g = stamp(g, ["aaaa", "anga", "agga", "aaaa"], 6, 5);
  return stamp(stamp(g, wheel, 0, 9), wheel, 12, 9);
});
// The glass slipper of the rare ending: 11 × 7, the toe to the right
const SLIPPER = [[
  "vv.........",
  "vnv........",
  "vgnv.......",
  "vggnggv....",
  ".vvggggggv.",
  ".v..vvggnnv",
  ".v.....vvv.",
]];
const SPARK = [[".n.", "nyn", ".n."]]; // the last of the magic
const ART = { spark: { frames: SPARK, pal: PAL }, mouse: { frames: MOUSE, pal: MC_PAL }, pumpkin: { frames: PUMPKIN, pal: MC_PAL }, trim: { frames: TRIM, pal: MC_PAL }, slipper: { frames: SLIPPER, pal: MC_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy", "cloudy"], phase: ["night"] };

// px: a mouse ahead of the coach (rear, front), and behind the pumpkin pushing (first, second)
const PULL = [36, 74], SHOVE = [29, 59];
// A rope lies in its mouse's element but outside the flip: it stays where it is when the mouse turns round.
const ROPE = {
  taut: (dx, y) => `M22,${y}H${32 - dx}`,
  slack: ["M18,14Q5,13 1,20C-2,26 -15,25 -15,19C-15,13 -6,14 -8,20C-9,25 -17,20 -23,23", "M18,14Q4,13 0,20Q-3,25 -9,22T-21,22T-33,22T-45,22"], // rear, front
};
const rope = (a, path) => {
  a.el.sq.insertBefore(document.createRange().createContextualFragment(`<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1" data-rope style="position:absolute;left:0;top:0;overflow:visible"><path fill="none" stroke="#a9713a" stroke-width="2" transform="${a.d < 0 ? `matrix(-1 0 0 1 ${a.w} 0)` : ""}" d="${path}"/></svg>`), a.el.fl);
  return a.el.sq.querySelector("[data-rope]");
};
const stage = new WeakMap(); // S → what the act has on the card, for chase

function play(run) {
  return skit(run, { w: 200, h: 62, max: 380, speed: 44, cycle: 380, leave: chase }, async (S) => {
    const d = S.d, sp = sprites(), UP = 4;
    const front = S.add(sp.mouse, "mouse-front"), rear = S.add(sp.mouse, "mouse-rear");
    const pumpkin = S.add(sp.pumpkin, "pumpkin");
    const trim = S.add(sp.trim, "coach");
    const mice = [rear, front];
    const P0 = S.X(0) - d * 96, mid = S.X(0.5);
    S.place(pumpkin, P0, S.y - UP, d);
    S.place(trim, P0, S.y, d);
    mice.forEach((a, i) => S.place(a, P0 + d * PULL[i], S.y, d));
    const ropes = mice.map((a, i) => rope(a, ROPE.taut(PULL[i], i ? 14 : 17)));
    const st = { mice, pumpkin, trim, ropes, coach: true, slipper: null };
    stage.set(S, st);

    // every one of `who` moves by dx in ms, in one step
    const together = (who, dx, ms) => Promise.all(who.map((a) => S.slide(a, a.x + dx, ms))).then((r) => r.every(Boolean));
    const march = async (who, dx, speed) => {
      const n = Math.ceil((Math.abs(dx) / speed) * 1000 / 650) || 1;
      for (let i = 0; i < n; i++) await S.go(together(who, dx / n, (Math.abs(dx) / speed) * 1000 / n));
    };

    // the coach comes in
    mice.forEach((a) => S.pose(a, -1, d));
    S.pose(trim, { from: 0, n: 2, ms: 360 }, d);
    await march([pumpkin, trim, ...mice], mid - P0, 42);
    // the hour strikes: a pumpkin
    st.coach = false;
    pumpkin.y = S.y;
    for (let i = 0; i < 11; i++) rise(run, S.floor, sp.spark, mid + (i - 5) * 6, S.y - ((i * 13) % 27), { dx: (i - 5) * 3, up: 10 + (i % 3) * 6, ms: 1300 + (i % 4) * 300, delay: (i * 7 % 11) * 40 });
    await S.go(Promise.all([
      S.fade(trim, 1, 0, 450),
      S.move(pumpkin.el, [S.at(pumpkin, pumpkin.x, S.y - UP), S.at(pumpkin, pumpkin.x, S.y)], 420, "ease-in"),
    ]).then((r) => r.every(Boolean)));
    S.land(pumpkin);
    // two steps on, and no pull
    ropes.forEach((r, i) => r.firstChild.setAttribute("d", ROPE.slack[i])); // drawn out from behind the pumpkin
    await march(mice, d * 22, 44);
    mice.forEach((a) => S.pose(a, F.STAND, d));
    await S.go(S.wait(900));
    mice.forEach((a) => { S.pose(a, F.STAND, -d); S.mark(a, "ask"); }); // turned round to it
    await S.go(S.wait(1300));
    S.pose(rear, F.STAND, d); // and at each other
    await S.go(S.wait(1200));
    // round behind it
    await S.go(Promise.all(ropes.map((r) => S.move(r, [{ opacity: 1 }, { opacity: 0 }], 250))).then((r) => r.every(Boolean)));
    S.floor.append(rear.el, front.el); // both pass in front of the pumpkin
    mice.forEach((a) => S.pose(a, -1, -d));
    const to = [pumpkin.x - d * SHOVE[1], pumpkin.x - d * SHOVE[0]], from = mice.map((a) => a.x);
    for (let i = 1; i <= 3; i++) await S.go(Promise.all(mice.map((a, k) => S.slide(a, from[k] + ((to[k] - from[k]) * i) / 3, 650))).then((r) => r.every(Boolean)));
    mice.forEach((a) => S.pose(a, F.PUSH, d));
    await S.go(S.wait(500));
    S.run.fx(pumpkin.el.sq, [0, 1, -1, 1, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 700 });
    await S.go(S.wait(900));
    // it rolls
    mice.forEach((a) => S.pose(a, { from: F.PUSH, n: 2, ms: 460 }, d));
    S.pose(pumpkin, { from: 0, n: 8, ms: 2700 }, d);
    const dx = S.X(1) + d * 92 - pumpkin.x;
    const hop = S.rare ? slipper(S, st, sp.slipper) : null; // it sets off as they do
    await march([pumpkin, ...mice], dx, 34);
    if (hop) await S.go(hop);
  });
}

// The glass slipper: a hop, one leap over them all, and away
async function slipper(S, st, sp) {
  const d = S.d, a = st.slipper = S.add(sp, "slipper"), x = st.pumpkin.x;
  const hop = (x1, lift, ms) => S.jump(a, x1, S.y, lift, 0, ms);
  const back = x - d * 118;
  S.place(a, back - d * 140, S.y, d);
  for (let i = 1; i <= 4; i++) if (!(await hop(back - d * 140 + d * 35 * i, 12, 190))) return false;
  if (!(await hop(x + d * 100, 54, 700))) return false;
  const end = S.X(1) + d * 30, n = Math.max(1, Math.ceil(Math.abs(end - a.x) / 42));
  const x0 = a.x;
  for (let i = 1; i <= n; i++) if (!(await hop(x0 + ((end - x0) * i) / n, 14, 190))) return false;
  return true;
}

// The weather turns: (a coach is a pumpkin at once,) it rolls off and the
// mice run after it, away from where they stand so that nobody is run over.
async function chase(S) {
  const st = stage.get(S);
  if (!st) return;
  const { mice, pumpkin, trim, ropes, slipper: glass } = st, d = S.d;
  const fades = ropes.map((r) => S.move(r, [{ opacity: getComputedStyle(r).opacity }, { opacity: 0 }], 250));
  if (glass) fades.push(S.fade(glass, 1, 0, 250));
  if (st.coach) {
    pumpkin.y = S.y;
    fades.push(S.fade(trim, 1, 0, 300), S.move(pumpkin.el, [S.at(pumpkin, pumpkin.x, S.y - 4), S.at(pumpkin, pumpkin.x, S.y)], 250, "ease-in"));
  }
  await $(Promise.all(fades).then((r) => r.every(Boolean)));
  const way = mice.reduce((n, a) => n + Math.sign(a.x - pumpkin.x), 0) > 0 ? -1 : 1;
  const end = (way > 0 ? Math.max(S.leg.x0, S.leg.x1) : Math.min(S.leg.x0, S.leg.x1)) + way * 40;
  // all go the same way over the same ground at one speed, so nobody is caught up
  const far = Math.max(0, ...[pumpkin, ...mice].map((a) => (end - a.x) * way));
  const ms = Math.min(1900, Math.max(500, (far / 200) * 1000));
  const off = (a) => S.slide(a, a.x + way * far, ms);
  S.pose(pumpkin, { from: 0, n: 8, ms: 500 }, way);
  const go = [off(pumpkin)];
  for (const a of mice) {
    const run = () => { S.cycle(a, 0, 4, 220, way); return off(a); };
    if ((a.x - pumpkin.x) * way > 0) go.push(run());
    else { S.pose(a, F.STAND, way); go.push(S.wait(250).then((ok) => ok && run())); }
  }
  await $(Promise.all(go).then((r) => r.every(Boolean)));
}

defineSeason({
  id: "midnight-coach",
  name: "The coach at midnight",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "night", band: "mild" },
    actor: { name: "the pumpkin", select: '[data-sf-actor="pumpkin"]' },
  },
  internals: { WHEN, MOUSE, PUMPKIN, TRIM, SLIPPER, F, ART, sprites },
});
