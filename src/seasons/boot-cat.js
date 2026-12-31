// boot-cat: everyday show, on a rainy day with no holiday: a plain grey cat strides out in boots up to its chin, one boot stays behind, and it hops back for it
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 22 × 14, facing right, feet on the bottom row
const CAT_PAL = { ...PAL, c: "#9ba2ad", h: "#59606c", m: "#dfe3e8", p: "#f09aa8", t: "#d9a066", z: "#a0622d", q: "#70431f" };
// the near boot and the far one, toes to the right
const NEAR = ["tttttt.", "yyyyyy.", ".zzzz..", ".zzzz..", ".zzzz..", ".zzzz..", ".zzzzzz", ".aaaaaa"];
const FAR = ["zzzzzz.", "yyyyyy.", ".qqqq..", ".qqqq..", ".qqqq..", ".qqqq..", ".qqqqqq", ".aaaaaa"];
const GOING = ["c......c", "cp....pc", "cccccccc", "ccckcckc", "ccccmmpm", ".cccmmm."];
const FRONT = ["c......c", "cp....pc", "cccccccc", "ckcccckc", "ccmppmcc", ".cmmmmc."];
const PROUD = ["c......c", "cp....pc", "cccccccc", "chhcchhc", "ccmppmcc", ".cmmmmc.", "..cccc..", "..cccc.."];
const BACK_HEAD = [ // in profile, the nose to the boot behind it
  "...c...c.", "...pc..pc", "..ccccccc", ".cckccccc", "pmckccccc", "mmmcccccc", ".mmccccc.",
];
const PAW = ["mm", "mm"];
const TAIL = [".cc.", "c...", "cc..", ".c..", ".cc.", "..cc"];
const TORSO = [".cccc.", "cccccc", "cmmmcc", ".cccc."];
const HELD_UP = ["..cc", "..cc", ".cc.", "mmm."]; // the bare leg, off the ground
const LEG_DOWN = ["cc.", "cc.", "cc.", "mmm"];
const swung = (b) => b.map((r, i) => (i < 5 ? r + ".." : i < 7 ? "." + r + "." : ".." + r)); // a stiff leg kicked forward

function figure(parts) {
  let g = blank(22, 14);
  for (const [s, x, y] of parts) g = stamp(g, s, x, y);
  return g;
}
// both boots, the cat in them or not: r, f = [dx, lift] of the far and the near boot
const boots = (r, f) => [[r[1] ? swung(FAR) : FAR, 3 + r[0], 6 - r[1]], [f[1] ? swung(NEAR) : NEAR, 10 + f[0], 6 - f[1]]];
const booted = (r, f, head = GOING, bob = 0, hx = 0) => figure([[TAIL, 0, 3], ...boots(r, f), [head, 6 + hx, 1 - bob], [PAW, 3, 6], [PAW, 15, 6]]);
const STEPS = [[[-1, 0], [2, 0]], [[-1, 0], [0, 3]], [[0, 0], [1, 0]], [[0, 3], [1, 0]]];
// on the near boot only
const oneBoot = (leg, head = GOING, o = {}) => figure([
  [TAIL, ...(o.tail || [1, 4])], [TORSO, 6, 7], [leg, o.lx != null ? o.lx : 5, leg === HELD_UP ? 9 : 10], [o.boot || NEAR, 10, o.by != null ? o.by : 6],
  [head, 8 + (o.hx || 0), o.hy != null ? o.hy : 1], [PAW, 6, 7], [PAW, 15, 6],
]);
// the far boot stays, the rest of the cat pulls two pixels on
const STUCK = figure([
  [TAIL, 3, 4], [TORSO, 8, 7], [["ccccc", "ccccc"], 6, 9], [FAR, 3, 6], [NEAR, 12, 6], [GOING, 10, 1], [PAW, 8, 7], [PAW, 17, 6],
]);
// out of the boots, on its own thin legs
const bare = (head, extra = []) => figure([[TAIL, 2, 5], [TORSO, 7, 7], [LEG_DOWN, 7, 10], [LEG_DOWN, 11, 10], [head, 7, 1], ...extra]);
const TIPPED = NEAR.slice().reverse(); // upside down, the mouth at the bottom
const tip = (drops) => bare(GOING, [[TIPPED, 14, 3], [["mmm", "mmm"], 12, 8], [drops, 15, 10]]);
const carry = (a, b) => figure([
  [TAIL, 2, 0], [TORSO, 8, 7], [a, 6, 10], [b, 12, 10], [FAR, 1, 4], [NEAR, 14, 4], [GOING, 7, 1], [PAW, 6, 7], [PAW, 13, 7],
]);

const CAT = [
  ...STEPS.map(([r, f], i) => booted(r, f, GOING, i % 2)),
  booted([0, 0], [0, 0]),
  STUCK,
  oneBoot(LEG_DOWN, GOING, { lx: 5 }),
  oneBoot(LEG_DOWN, GOING, { boot: swung(NEAR), by: 5, lx: 7 }),
  oneBoot(HELD_UP),
  oneBoot(HELD_UP, BACK_HEAD, { hx: -2, tail: [0, 6] }),
  oneBoot(HELD_UP, FRONT),
  oneBoot(HELD_UP, PROUD, { hy: 0 }),
  booted([0, 3], [0, 0]),
  bare(GOING, [[PAW, 6, 8], [PAW, 13, 8]]),
  tip(["vv", "vv", "..", ".."]),
  tip(["..", "..", "vv", "vv"]),
  carry(["cc.", "cc.", "mm.", "..."], [".cc", ".cc", ".cc", ".mm"]),
  carry([".cc", ".cc", ".cc", ".mm"], ["cc.", "cc.", "mm.", "..."]),
];
const F = { STAND: 4, STUCK: 5, ONE_A: 6, ONE_B: 7, ONE: 8, BACK: 9, VIEW: 10, CHIN: 11, STAMP: 12, BARE: 13, TIP: 14, CARRY: 16 };
// the boots with nobody in them: four steps, standing, the far one alone
const BOOTS = [...STEPS.map(([r, f]) => figure(boots(r, f))), figure(boots([0, 0], [0, 0])), figure([[FAR, 3, 6]])];
const B = { STAND: 4, FAR: 5 };
// on four feet
const RUN = [
  [
    "......................",
    "......................",
    "......................",
    "......................",
    "......................",
    ".c............c....c..",
    ".c............cc..cc..",
    ".cc...........cccccc..",
    "..cc..........cccckc..",
    "...cccccccccccccccmmp.",
    "....cccccccccccccmmm..",
    "....ccccccccccccc.....",
    "..ccc..cc....cc..ccc..",
    ".mm...mm......mm...mm.",
  ],
  [
    "......................",
    "......................",
    "......................",
    "..c...................",
    "..c...........c....c..",
    "..c...........cc..cc..",
    "..cc..........cccccc..",
    "...cc..cccccc.cccckc..",
    "....cccccccccccccccmmp",
    "....cccccccccccccmmm..",
    "....cccccccccccc......",
    "......cccc..ccc.......",
    ".......cc...cc........",
    "......mm...mm.........",
  ],
];
const GALLOP = [0, 1, 0, 1, 0].map((i) => RUN[i]); // a walk of four, and the frame it stops on
const ART = { cat: { frames: CAT, pal: CAT_PAL }, boots: { frames: BOOTS, pal: CAT_PAL }, run: { frames: GALLOP, pal: CAT_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["rainy", "pouring", "snowy-rainy", "hail"], phase: ["dawn", "morning", "afternoon", "dusk"] };
const SPEED = 40, CYCLE = 720, CHUNK = (SPEED * CYCLE) / 1000; // a walk goes a whole stride at a time, so that it can stop

function play(run) {
  let cat, boot, runner, out = false; // out: the boots walk alone
  const leave = async (S) => {
    const d = S.d, end = S.X(1), inside = (a) => (a.x - S.X(0)) * d > 0 && (end - a.x) * d > 0;
    const off = (a, extra, ms) => S.move(a.el, [S.at(a, a.x, a.y), S.at(a, (a.x = end + d * (a.w + extra)), a.y)], ms);
    if (out) { // both go on the same way, the cat still behind
      S.pose(boot, -1, d);
      const both = [off(boot, 50, 1500)];
      if (runner) { S.pose(runner, -1, d); both.push(off(runner, 0, 1500)); }
      await Promise.all(both.map((p) => $(p)));
      return;
    }
    if (!inside(cat)) return;
    if (boot) { // the one left behind first: back into it
      S.pose(cat, F.ONE, d);
      await $(S.lob(cat, boot.x, S.y, 20, { up: 210, down: 210 }));
    } else boot = S.add(sprites().boots, "boots");
    // out of them: they stay, it jumps up and lands in front
    S.place(boot, cat.x, S.y, d);
    S.pose(boot, B.STAND, d);
    boot.el.style.opacity = 1;
    S.pose(cat, F.BARE, d);
    await $(S.lob(cat, cat.x + d * 28, S.y, 24, { up: 180, down: 180 }));
    S.pose(boot, B.FAR, d); // the near one is up in its paws
    await $(S.hold([[cat, [F.TIP, F.TIP + 1], d]], 750, 180));
    await $(S.slide(cat, boot.x + d * 4, 250)); // back to the other one
    boot.el.style.opacity = 0; // now it is under its other arm
    S.pose(cat, F.CARRY, d);
    cat.carry = F.CARRY;
    cat.cycle = 320;
    S.pose(cat, -1, d);
    await $(off(cat, 0, 1100));
  };
  return skit(run, { w: 150, h: 28, max: 520, speed: SPEED, cycle: CYCLE, stand: F.STAND, leave }, async (S) => {
    const d = S.d;
    const stride = async (a, x) => {
      while (Math.abs(x - a.x) > 3) await S.go(S.walk(a, S.leg, a.x + Math.sign(x - a.x) * Math.min(CHUNK, Math.abs(x - a.x))));
    };
    const far = (a) => S.X(1) + d * (a.w / 2 + 4);
    if (S.rare) { // this once the boots come by themselves
      out = true;
      boot = S.add(sprites().boots, "boots");
      const ms = (Math.abs(far(boot) - boot.x) / SPEED) * 1000;
      const walked = stride(boot, far(boot));
      const chased = (async () => {
        for (let t = ms * 0.56 + 1200; t > 0; t -= 300) await S.go(S.wait(300));
        runner = S.add(sprites().run, "runner", { speed: 90, cycle: 260 });
        await stride(runner, far(runner));
      })();
      const over = (await Promise.allSettled([walked, chased])).find((p) => p.status === "rejected");
      if (over) throw over.reason; // only once both have stopped
      return;
    }
    cat = S.add(sprites().cat, "cat");
    await stride(cat, S.X(0.4)); // great stiff steps
    S.pose(cat, F.STUCK, d); // one boot sticks
    await S.go(S.wait(800));
    boot = S.add(sprites().boots, "boots");
    S.place(boot, cat.x, S.y, d);
    S.pose(boot, B.FAR, d);
    S.place(cat, cat.x + d * 4, S.y, d);
    S.cycle(cat, F.ONE_A, 2, 640, d); // and on it goes, two steps
    await S.go(S.slide(cat, cat.x + d * 28, 1280));
    S.pose(cat, F.ONE, d);
    await S.go(S.wait(900));
    S.pose(cat, F.BACK, d); // back at the boot
    await S.go(S.wait(1100));
    S.pose(cat, F.VIEW, d); // at us
    await S.go(S.wait(800));
    S.pose(cat, F.CHIN, d); // it was meant so
    await S.go(S.wait(1200));
    S.pose(cat, F.ONE, d);
    await S.go(S.wait(300));
    for (const [to, lift, ms] of [[24, 8, 190], [16, 8, 190], [0, 26, 300]]) { // back on one leg, and in from above
      await S.go(S.lob(cat, boot.x + d * to, S.y, lift, { up: ms, down: ms }));
      await S.go(S.wait(130));
    }
    S.pose(cat, F.STAND, d);
    boot.el.remove();
    boot = null;
    S.land(cat);
    await S.go(S.wait(500));
    for (let i = 0; i < 2; i++) { // two stamps
      S.pose(cat, F.STAMP, d);
      await S.go(S.wait(280));
      S.land(cat);
      await S.go(S.wait(320));
    }
    await S.go(S.wait(200));
    await stride(cat, far(cat));
  });
}

defineSeason({
  id: "boot-cat",
  name: "The cat in too much boot",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "mild" },
    actor: { name: "the cat", select: '[data-sf-actor="cat"]' },
  },
  internals: { WHEN, CAT, BOOTS, RUN, F, B, CAT_PAL, ART, sprites },
});
