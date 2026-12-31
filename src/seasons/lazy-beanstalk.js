// lazy-beanstalk: everyday show, on a mild or warm morning or afternoon with no holiday: a magic bean shoots up, tires and grows along the card instead, and a beetle climbs it on a rope like a cliff
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art, facing right: the plant (its root at column R), the beetle, the foot
const BEAN_PAL = { ...PAL, h: "#8ccf4d", j: "#3f7d22", c: "#ead7b4", q: "#a8453a" };
const W = 66, R = 6;
const BEAN = ["..cccc..", ".cqccqcc", "cccqccqc", ".ccccqc."];
const HALVES = ["..cc....cc..", ".cqc....cqc.", "ccqc....cccc", ".ccc....qcc."];
const LEAF = ["hh...", "hhhh.", ".ehhh", "...ee"];
const SMALL = ["hh.", "ehh", ".ee"];
const plant = (draw) => { const g = grid(W, 14); draw(g); return out(g); };
const put = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));
// The stem through pts, two pixels thick: light above, dark below.
const stem = (g, pts) => pts.slice(1).forEach(([x1, y1], i) => {
  const [x0, y0] = pts[i], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let k = 0; k <= n; k++) {
    const x = Math.round(x0 + ((x1 - x0) * k) / n), y = Math.round(y0 + ((y1 - y0) * k) / n);
    px(g, x, y, "h"); px(g, x + 1, y, "h"); px(g, x, y + 1, "j"); px(g, x + 1, y + 1, "e");
  }
});
const leaves = (g, x, y, leaf = LEAF) => { put(g, leaf, x - leaf[0].length + 1, y - leaf.length + 1); put(g, mirror(leaf), x + 1, y - leaf.length + 1); };
const foot = (g) => put(g, HALVES, R - 5, 10);
// Upright to row top, the head leaning over.
const upright = (top, lean = 0, leaf = LEAF) => plant((g) => {
  const mid = Math.round((12 + top) / 2);
  stem(g, [[R, 12], [R + Math.round(lean / 3), mid], [R + lean, top]]);
  if (13 - top > 7) put(g, SMALL, R + 2 + Math.round(lean / 3), mid - 2);
  if (13 - top > 9) put(g, mirror(SMALL), R - 3 + Math.round(lean / 3), mid);
  leaves(g, R + lean, top, leaf);
  foot(g);
});
const droop = plant((g) => {
  stem(g, [[R, 12], [R, 7], [R + 3, 4], [R + 7, 4], [R + 10, 7], [R + 10, 9]]);
  put(g, mirror(SMALL), R - 3, 7);
  put(g, ["hhhh", ".hhe", "..ee"], R + 9, 11);
  put(g, ["ee..", "hhe.", ".hhh"], R + 3, 6);
  foot(g);
});
// Lying: len pixels along the edge, a leaf every ten.
const lying = (len, end = "leaf") => plant((g) => {
  stem(g, [[R, 12], [R + len, 12]]);
  for (let x = 12; x < len - 1; x += 10) put(g, x % 20 === 2 ? SMALL : LEAF, R + x - 3, x % 20 === 2 ? 9 : 8);
  if (end === "curl") { stem(g, [[R + len, 12], [R + len + 3, 11], [R + len + 5, 8], [R + len + 3, 6], [R + len + 1, 8]]); put(g, mirror(SMALL), R + len + 6, 6); }
  else if (end === "flat") { stem(g, [[R + len, 12], [R + len + 5, 12]]); put(g, ["hhh...hhh", ".eeeeeee."], R + len - 1, 12); }
  else leaves(g, R + len, 12, SMALL);
  foot(g);
});
const PLANT = [
  plant((g) => put(g, BEAN, R - 3, 10)),
  plant((g) => { put(g, HALVES, R - 5, 10); stem(g, [[R, 12], [R, 10]]); }),
  upright(8, 0, SMALL),
  upright(6),
  upright(2),
  upright(3, -4),
  upright(3, 4),
  droop,
  plant((g) => { stem(g, [[R, 12], [R + 3, 7], [R + 9, 4]]); leaves(g, R + 9, 4); foot(g); }),
  lying(16),
  lying(24),
  lying(32),
  lying(42),
  lying(51, "curl"),
  lying(51, "flat"),
  plant((g) => { stem(g, [[R, 12], [R + 16, 12], [R + 21, 9], [R + 18, 5], [R + 13, 6], [R + 13, 9], [R + 17, 9]]); put(g, LEAF, R + 5, 8); foot(g); }),
  plant((g) => { stem(g, [[R, 12], [R + 5, 11], [R + 6, 8], [R + 3, 6], [R, 7], [R, 9], [R + 3, 9]]); foot(g); }),
];
const P = { BEAN: 0, CRACK: 1, SPROUT: 2, HALF: 3, TALL: 4, SWAYL: 5, SWAYR: 6, DROOP: 7, BEND: 8, FLAT: 9, FULL: 13, PRESSED: 14, COIL: 15, COIL2: 16 };

const BEETLE_PAL = { ...PAL, r: "#e0432f", m: "#8f87bf" }; // the limbs are lighter than the head
const UP = [
  "...........m...m",
  "............m.m.",
  "...........kkk..",
  "....rrr...kkwwk.",
  "..rrkkrr..kkwkk.",
  ".rrrkkrrr.kkkkk.",
  ".rrrrrrrrr.kkk..",
  ".rrrrrrkkr..mmmm",
  ".rrrrrrkkr.....m",
  ".rrrrrrrr.......",
  "....m...m.......",
  "...mm...mm......",
];
const BEETLE = [
  UP,
  fr(UP, { 10: ".....m.m........", 11: ".....mmmm......." }),
  fr(UP, { 10: "...m.....m......", 11: "..mm.....mm....." }),
  fr(UP, { 6: ".rrrrrrrrr.kkkmm", 7: ".rrrrrrkkr.mmmmm", 8: ".rrrrrrkkrmmmm.." }), // it rubs its hands, up and down
  fr(UP, { 6: ".rrrrrrrrr.kkk..", 7: ".rrrrrrkkrmmmm..", 8: ".rrrrrrkkr.mmmmm", 9: ".rrrrrrrr....mmm" }),
  [ // climbing: the near arm far ahead on the stalk
    "................",
    "................",
    "................",
    ".........m...m..",
    "..........m.m...",
    "....rrr...kkk...",
    "..rrkkrr.kkwwk..",
    ".rrrkkrrrkkwkk..",
    ".rrrrrrrrrkkkm..",
    ".rrrrrkkr....mm.",
    ".rrrmrrrr.....mm",
    "mmm...........mm",
  ],
  [ // hauled up to it, the arm bent, the legs drawn in
    ".........m...m..",
    "..........m.m...",
    "..........kkk...",
    "....rrr..kkwwk..",
    "..rrkkrr.kkwkk..",
    ".rrrkkrrrkkkkk..",
    ".rrrrrrrr..kkk..",
    ".rrrrrkkr..mm...",
    ".rrrrrkkr....m..",
    ".rrrrrrr..mmmm..",
    ".....mm.mm......",
    "....mm..........",
  ],
  [ // a hand shades its eyes
    ".....m..m.......",
    "......m.m.......",
    "........mmmmmmm.",
    "....rrrkkwwk.mm.",
    "..rrkkrkkwkk..mm",
    ".rrrkkrkkkkk...m",
    ".rrrrrrrkkk...mm",
    ".rrrrrrkkr.mmm..",
    ".rrrrrrkkrmm....",
    ".rrrrrrrr.......",
    "....m...m.......",
    "...mm...mm......",
  ],
  UP, // empty-handed, once the rope is out
];
const B = { STAND: 0, WALK: 1, RUB: 3, HOLD: 4, REACH: 5, HAUL: 6, SHADE: 7, BARE: 8 };

// a very large bare foot from the front, under a rolled-up trouser leg, its big toe first
const TOE_PAL = { ...PAL, m: "#c98560", f: "#f08c94" };
const TOE = [[
  ".....uuuuuuu....",
  ".....uuuuuuu....",
  "....vvvvvvvvv...",
  ".....ssssssm....",
  ".....ssssssm....",
  "....ssssssssm...",
  "...ssssssssssm..",
  "..ssssssssssssm.",
  ".ssssssssssssssm",
  "ssssssssssssssmm",
  "sffffs.sfs.sfsm.",
  "sffffs.sfs.ssm..",
  "ssssss.ssm......",
  ".sssm...........",
]];

// its coil of rope, in its hand (frames 0 to 2) or on the ground (3 and 4)
const HELD = [".lll.", "l...l", "l...l", ".lll."], DOWN = [".lll.", "lbbbl"];
const roped = (f, i) => {
  if (i > 4) return f;
  const g = f.map((r) => [...r]);
  if (i < 3) put(g, HELD, 11, 7);
  else put(g, DOWN, 11, 10);
  return out(g);
};
const ART = { plant: { frames: PLANT, pal: BEAN_PAL }, beetle: { frames: BEETLE.map(roped), pal: BEETLE_PAL }, toe: { frames: TOE, pal: TOE_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy", "rainy"], band: ["mild", "warm"], phase: ["morning", "afternoon"] };

function play(run) {
  let stalk, bug, col, slack, rope, foot, grown = false;
  // the weather turns: the stalk curls up or fades, the beetle hurries off, the foot goes back up
  const leave = async (S) => {
    if (bug && bug.gone) return;
    const jobs = [];
    if (rope && rope.style.opacity !== "0") jobs.push(slack());
    if (foot) jobs.push(S.fade(foot, 1, 0, 500), S.move(foot.el, [S.at(foot, foot.x, foot.y), S.at(foot, foot.x, foot.y - 30)], 500, "ease-in"));
    if (bug) {
      if (bug.on) await $(S.jump(bug, bug.x + S.d * 4, S.y, 3, B.HAUL, 200));
      jobs.push(S.off(bug, bug.on ? S.d : -S.d, 130));
    }
    const curl = grown && !bug;
    if (curl) S.pose(stalk, P.COIL);
    jobs.push(curl ? S.wait(350).then(() => { S.pose(stalk, P.COIL2); return S.fade(stalk, 1, 0, 900); }) : S.fade(stalk, 1, 0, 700));
    await $(Promise.all(jobs));
  };
  return skit(run, { w: 200, h: 30, max: 380, speed: 45, leave }, async (S) => {
    const pause = (ms) => S.go(S.wait(ms)), all = (...jobs) => S.go(Promise.all(jobs).then((v) => v.every(Boolean)));
    const show = async (list) => { for (const [f, ms] of list) { S.pose(stalk, f); await pause(ms); } };
    const root = S.X(0) + S.d * Math.max(60, Math.min(S.wide * 0.3, S.wide - 150));
    col = (c) => root + S.d * 2 * (c - R);
    stalk = S.add(sprites().plant, "beanstalk");
    S.place(stalk, col(W / 2), S.y, S.d);
    S.pose(stalk, P.BEAN);
    await S.go(S.fade(stalk, 0, 1, 500));
    await pause(500);
    await show([[P.CRACK, 600]]);
    grown = true;
    await show([[P.SPROUT, 500], [P.HALF, 150], [P.TALL, 800]]); // to the sky!
    await show([[P.SWAYL, 300], [P.SWAYR, 300], [P.SWAYL, 300], [P.TALL, 200], [P.DROOP, 200]]);
    S.mark(stalk, "drop", { at: (R + 12 - W / 2) * 2, up: -8 }); // phew
    await pause(1500);
    await show([[P.BEND, 400], [P.FLAT, 350], [P.FLAT + 1, 300], [P.FLAT + 2, 300], [P.FLAT + 3, 300], [P.FULL, 150]]);

    bug = S.add(sprites().beetle, "beetle", { n: 3, cycle: 300 });
    await S.go(S.walk(bug, S.leg, col(R - 14), 65));
    S.pose(bug, B.STAND);
    await pause(350);
    for (let i = 0; i < 8; i++) { S.pose(bug, i % 2 ? B.HOLD : B.RUB); await pause(170); }
    bug.on = true;
    await S.go(S.jump(bug, col(R + 5), S.y - 4, 7, B.HAUL, 340));
    // it throws the rope over the tip of the stalk, and hauls itself along it
    const from = col(R + 12), tip = col(R + 55), long = Math.abs(tip - from), line = (rope = document.createElement("div"));
    slack = () => S.move(line, [{ opacity: 1 }, { opacity: 0 }], 200);
    const reel = (u0, u1, ms) => S.move(line, [{ transform: `scaleX(${u0})` }, { transform: `scaleX(${u1})` }], ms, "ease-out");
    const left = (i) => 1 - i / 7; // of the rope
    line.dataset.rope = "";
    line.style.cssText = `position:absolute;left:${Math.round(Math.min(from, tip))}px;top:${Math.round(S.y - 13)}px;width:${Math.round(long)}px;height:2px;background:#c99a5e;box-shadow:0 1px 0 #5a3b22;pointer-events:none;transform:scaleX(0);transform-origin:${S.d > 0 ? "left" : "right"}`;
    S.floor.insertBefore(line, bug.el);
    S.pose(bug, B.HOLD);
    await S.go(reel(0, 1, 300));
    line.style.transformOrigin = S.d > 0 ? "right" : "left";
    await pause(300);
    for (let i = 1; i <= 7; i++) {
      S.pose(bug, B.REACH);
      await pause(220);
      S.pose(bug, B.HAUL);
      await all(S.slide(bug, col(R + 5 + i * 6), 220, "ease-out"), reel(left(i - 1), left(i), 220));
      await pause(i === 4 ? 500 : 60);
      if (i === 4 && S.rare) {
        // the very large bare toe tries the end of the stalk, and thinks better of it
        const t = (foot = S.add(sprites().toe, "toe")), x = col(R + 56) + S.d * 8, high = S.y - 52;
        const go = (y, ms) => { const y0 = t.y; t.y = y; return S.move(t.el, [S.at(t, x, y0), S.at(t, x, y)], ms, "ease-in-out"); };
        t.el.style.opacity = "0";
        t.el.style.maskImage = "linear-gradient(transparent, #000 10px)"; // the leg goes on out of sight
        S.place(t, x, high, S.d);
        await all(S.fade(t, 0, 1, 500), go(S.y - 34, 900));
        S.mark(bug, "bang");
        await pause(500);
        await S.go(go(S.y - 15, 450));
        await pause(300);
        await all(go(S.y - 3, 350), S.wait(200).then((v) => (S.pose(stalk, P.PRESSED), v)));
        await pause(800);
        S.pose(stalk, P.FULL);
        foot = null;
        await all(go(high, 900), S.fade(t, 1, 0, 900));
      }
    }
    for (const [f, ms] of [[B.BARE, 350], [B.SHADE, 2000]]) { S.pose(bug, f); await pause(ms); }

    bug.gone = true;
    S.pose(stalk, P.COIL); // it has had enough
    await S.go(S.jump(bug, bug.x + S.d * 4, S.y, 4, B.HAUL, 260));
    await all(
      S.off(bug, S.d, 65),
      S.wait(450).then(() => { S.pose(stalk, P.COIL2); return S.wait(500); }).then(() => S.fade(stalk, 1, 0, 900)),
    );
  });
}

defineSeason({
  id: "lazy-beanstalk",
  name: "The lazy beanstalk",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "mild" },
    actor: { name: "the bean", select: '[data-sf-actor="beanstalk"]' },
  },
  internals: { WHEN, PLANT, P, BEETLE, B, TOE, ART, sprites },
});
