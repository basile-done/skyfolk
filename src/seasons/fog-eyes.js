// fog-eyes: everyday show, in fog with no holiday: pairs of eyes on stalks come slowly out of the fog, very sinister, and it is two snails on a walk
//
// Stateless; one act (helpers/skit.js, skit) per sequence. Each snail is an
// actor that shows only its stalks and eyes; the whole snail, drawn on the
// same frames, is worn over it and fades in, so the eyes stay where they were.

// ---- art: facing right, the foot on the bottom row
const SHELL = [
  "...ccccc...",
  ".ccqqqqqcc.",
  ".cqcccccqc.",
  "ccqcqqqcqcc",
  "ccqcqcqcqcc",
  "ccqcqcccqcc",
  "ccqccqqqccc",
  ".ccqcccccc.",
  "..cccccccc.",
];
const LITTLE_SHELL = [".cccc.", "ccqqcc", "cqccqc", "cqcqqc", ".cccc."];
// a stalk from the head up to an eye centred at (x, y); shut: the lid alone
function stalk(g, x0, y0, x, y, shut) {
  line(g, x0, y0, x, y + 1, "h");
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) px(g, x + i, y + j, shut ? (j ? "." : "m") : i || j ? "n" : "k");
  if (shut) px(g, x, y + 1, "h");
}
// one frame of a big snail, 21 × 13; eyes: the two eyes' centres
function big(eyes, { shut, body, tail = 0 } = {}) {
  const g = grid(21, 13), [, H] = pen(g);
  if (body) {
    SHELL.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, x, y + 3, c)));
    for (const [y, a] of [[7, 13], [8, 12], [9, 12], [10, 11]]) H(a, 17, y, "h");
    H(tail, 17, 11, "h");
    H(tail + 1, 16, 12, "m");
    px(g, 17, 9, "m"); // the mouth
  }
  stalk(g, 13, 7, eyes[0][0], eyes[0][1], shut);
  stalk(g, 16, 7, eyes[1][0], eyes[1][1], shut);
  return out(g);
}
// the third one, 13 × 9
function small(eyes, { shut, body, tail = 0 } = {}) {
  const g = grid(13, 9), [, H] = pen(g);
  if (body) {
    LITTLE_SHELL.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, x, y + 3, c)));
    H(6, 10, 6, "h");
    H(6, 10, 7, "h");
    H(tail, 10, 8, "h");
  }
  stalk(g, 7, 5, eyes[0][0], eyes[0][1], shut);
  stalk(g, 9, 5, eyes[1][0], eyes[1][1], shut);
  return out(g);
}
const UP = [[11, 1], [17, 1]], SWAY = [[12, 1], [18, 1]];
const POSES = [
  [UP], [SWAY, { tail: 1 }], [UP, { shut: true }],
  [[[13, 2], [19, 2]]], // it looks ahead at the other one
  [[[5, 1], [11, 1]]], // it looks back over its shell
  [[[13, 6], [19, 5]]], // the nod
];
const SNAIL = POSES.map(([e, o]) => big(e, { ...o, body: true }));
const EYES = POSES.map(([e, o]) => big(e, o));
const LITTLE_POSES = [[[[5, 1], [11, 1]]], [[[5, 2], [11, 1]], { tail: 1 }], [[[5, 1], [11, 1]], { shut: true }]];
const LITTLE = LITTLE_POSES.map(([e, o]) => small(e, { ...o, body: true }));
const LITTLE_EYES = LITTLE_POSES.map(([e, o]) => small(e, o));
const F = { STAND: 0, GLIDE: 1, BLINK: 2, LOOK: 3, BACK: 4, NOD: 5 };
const SNAIL_PAL = { ...PAL, h: "#b7c25a", m: "#7c8a35", c: "#d9823f", q: "#7a3b1c" };
const OTHER_PAL = { ...SNAIL_PAL, c: "#a97fd0", q: "#533577" };
const ART = {
  eyes: { frames: EYES, pal: SNAIL_PAL },
  snail: { frames: SNAIL, pal: SNAIL_PAL },
  other: { frames: SNAIL, pal: OTHER_PAL },
  littleEyes: { frames: LITTLE_EYES, pal: SNAIL_PAL },
  little: { frames: LITTLE, pal: { ...SNAIL_PAL, c: "#e0b84a", q: "#8a6516" } },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["fog"], band: ["cold", "cool", "mild", "warm", "hot"] };

function play(run) {
  return skit(run, { w: 190, h: 30, max: 360, speed: 7, cycle: 1600 }, async (S) => {
    const art = sprites(), mid = S.X(0.45), all = (list) => Promise.all(list).then((r) => r.every(Boolean));
    const snail = (a, whole, dx) => {
      S.place(a, mid + S.d * dx, S.y, S.d);
      a.el.style.opacity = "0";
      a.whole = whole;
      return a;
    };
    const front = snail(S.add(art.eyes, "snail2", { n: 2 }), art.other, 26), rear = snail(S.add(art.eyes, "snail", { n: 2 }), art.snail, -26);
    const cast = [front, rear];
    if (S.rare) cast.push(snail(S.add(art.littleEyes, "little", { n: 2 }), art.little, -72)); // a third pair, very small
    const fade = (a, from, to, ms, delay) => S.move(a.el, [{ opacity: from }, { opacity: to }], ms, "linear", delay);
    const creep = (px) => cast.map((a) => S.walk(a, S.leg, a.x + S.d * px));
    await S.go(all(cast.map((a) => fade(a, 0, 0.55, 2400)))); // only eyes, faint
    await S.go(S.wait(600));
    await S.go(all([...creep(22), ...cast.map((a) => fade(a, 0.55, 0.8, 3000))])); // clearer
    await S.go(S.wait(300));
    for (const f of [F.BACK, F.LOOK, F.STAND]) { // both pairs look one way, then the other
      for (const a of [front, rear]) S.pose(a, f);
      await S.go(S.wait(f === F.STAND ? 500 : 900));
    }
    for (const a of cast) { // they blink, one pair after the other
      S.pose(a, F.BLINK);
      await S.go(S.wait(320));
      S.pose(a, F.STAND);
      await S.go(S.wait(500));
    }
    await S.go(S.wait(500));
    for (const a of cast) { // and the rest of them comes out of the fog
      S.run.fx(S.wear(a, a.whole, "body"), [{ opacity: 0 }, { opacity: 1 }], { duration: 2600, fill: "both" });
    }
    await S.go(all(cast.map((a) => fade(a, 0.8, 1, 2600))));
    await S.go(S.wait(600));
    S.pose(front, F.BACK);
    S.pose(rear, F.LOOK);
    await S.go(S.wait(1200));
    S.pose(rear, F.NOD); // a small nod
    await S.go(S.wait(600));
    S.pose(rear, F.LOOK);
    await S.go(S.wait(700));
    for (const a of cast) S.pose(a, F.STAND);
    await S.go(S.wait(400));
    await S.go(all([...creep(28), ...cast.map((a) => fade(a, 1, 0, 2000, 2000))])); // and into the fog again
  });
}

defineSeason({
  id: "fog-eyes",
  name: "Eyes in the fog",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "fog", phase: "afternoon", band: "mild" },
    actor: { name: "a snail", select: '[data-sf-actor="snail"]' },
  },
  internals: { WHEN, SNAIL, EYES, LITTLE, LITTLE_EYES, F, ART, sprites },
});
