// alarm-clock-hunt: everyday show, at dawn with no holiday: a sleepy person goes after a ringing alarm clock with a hammer far too big, misses three times and falls asleep on it
//
// Stateless; one act (helpers/skit.js, skit) per sequence. The hammer is one
// picture of the act's own, turned about the hands that hold it.

// ---- the person: 16 × 14, facing right; the nightcap's pompom behind
const MAN_PAL = { ...PAL, u: "#5b7fd6", v: "#dbe6ff" }; // the stripes
const CAP = [
  "......rrrr......",
  "....rrrrrrr.....",
  "...rr.rrrrrr....",
  "..rr..ssssss....",
  "..r...skkskk....",
  ".nn...sssssss...",
  ".nn....sssss....",
];
const SHIRT = [
  "......uuuuu.....",
  ".....vvvvvvv....",
  ".....uuuuuuu....",
  ".....vvvvvvv....",
];
const FEET = [".....uu...uu....", ".....vv...vv....", "....bbb...bbb..."];
const STEP = [".......uuuu.....", ".......vvvv.....", "......bbbbb....."];
const body = (head, legs, arms) => stamp([...head, ...SHIRT, ...legs], arms);
// arms and hands, by where the hands are
const BACK = [...blank(16, 7), "..ssuuu", "..ssvvv"];
const UP = [...blank(16, 1), ".............ss", ".............ss", "............uu", "...........uu", "..........uu", "..........vv", ".........uu"];
const MID = [...blank(16, 4), ".............ss", ".............ss", "............uu", "..........vvv", ".........uu"];
const LOW = [...blank(16, 7), ".........uuvvss", "............uss"];
const YAWNING = [...blank(16, 4), ".............s", ".........kkssuu", ".........kk.vv", "...........uu"];
const TURNED = CAP.map((r) => "." + [...r].reverse().join("").slice(0, 15)); // a look over the shoulder
const ASLEEP = [
  ...blank(16, 5),
  "........rrrr....",
  "......rrrrrrr...",
  ".....rr..rssss..",
  "....nrsssssssss.",
  "....nnsssskkskk.",
  "....uuuussssssss",
  "....vvvvvvvssss.",
  "..uuuuuuuuuvvv..",
  "bbbvvvvvvvvvss..",
];
// knees bent under the weight, the feet wide apart
const BENT = stamp([...blank(16, 1), ...CAP, ...SHIRT, "....uu.....uu...", "....bbb....bbb.."], UP, 0, 1);
const SLEEPER = [
  body(CAP, FEET, BACK), body(CAP, STEP, BACK), stamp(body(CAP, FEET, BACK), YAWNING),
  BENT, body(CAP, FEET, MID), body(CAP, FEET, LOW), body(TURNED, FEET, LOW), ASLEEP,
];
const F = { DRAG: 0, YAWN: 2, RAISE: 3, SWING: 4, STRIKE: 5, LOOK: 6, SLEEP: 7 };
// where the hands are, px: ahead of the middle, above the edge
const GRIP = { [F.DRAG]: [-11, 13], [F.YAWN]: [-11, 13], [F.RAISE]: [11, 21], [F.SWING]: [13, 17], [F.STRIKE]: [13, 13], [F.LOOK]: [13, 13] };

// ---- the clock: 18 × 14, the last two columns blank; two bells, a knocker, two little legs
const BELLS = [
  "..yy.......yy...",
  ".yyyy..k..yyyy..",
  ".yyy..kkk..yyy..",
];
const DIAL = [
  "..y..rrrrr..y...",
  "....rrwwwrr.....",
  "...rwwwkwwwr....",
  "...rwwwkwwwr....",
  "...rwwwkkkwr....",
  "...rwwwwwwwr....",
  "....rrwwwrr.....",
  ".....rrrrr......",
];
const LEGS = [".....k...k......", ".....k...k......", "....bb...bb....."];
const CLOCK = [...BELLS, ...DIAL, ...LEGS];
const HOP = fr(CLOCK, { 11: ".....k....k.....", 12: "....k......bb...", 13: "...bb..........." });
const RING_L = fr(CLOCK, { 0: ".yy.......yy....", 1: "yyyy.k...yyyy...", 2: "yyy..kk....yyy.." });
const RING_R = fr(CLOCK, { 0: "...yy.......yy..", 1: "..yyyy...k.yyyy.", 2: "..yyy....kk..yyy" });
const GRIN = fr(CLOCK, { 5: "...rwkwwwkwr....", 6: "...rwkwwwkwr....", 7: "...rwwwwwwwr....", 8: "...rwkwwwkwr....", 9: "....rrkkkrr....." });
// tipped over against somebody ahead, the eyes shut
const LEAN = fr(CLOCK, { 5: "...rwwwwwwwr....", 6: "...rkkwwwkkr....", 7: "...rwwwwwwwr....", 8: "...rwwkkkwwr...." })
  .map((r, y) => { const n = y < 4 ? 2 : y < 10 ? 1 : 0; return ".".repeat(n) + r.slice(0, 16 - n); });
const wide = (f) => f.map((r) => r + "..");
const CLOCKS = [...[CLOCK, HOP, RING_L, RING_R, GRIN, LEAN].map(wide)];
const C = { STAND: 0, HOP: 1, RING_L: 2, RING_R: 3, GRIN: 4, LEAN: 5 };
// a hammer of its own, held high over its bells: 18 × 21, standing and running
const TINY = [
  "...........gqqqqqg",
  ...Array(3).fill("...........gpppppg"),
  "...........gzzzzzg",
  ...Array(4).fill("..............l..."),
  ...Array(2).fill("..............kk.."),
  "..............k...",
  ".............kk...",
  "............kk....",
];
const ARMED = [CLOCK, HOP].map((f) => stamp([...blank(18, 7), ...wide(f)], TINY));

// ---- the hammer: 12 × 18, head up, the hands at the foot of the handle
const HAMMER_PAL = { ...PAL, p: "#9b6ad6", q: "#c6a2f0", z: "#6f43a8", g: "#f1e9ff" };
const HAMMER = [
  ".gqqqqqqqqg.",
  "ggqqqqqqqqgg",
  ...Array(5).fill("ggppppppppgg"),
  "ggzzzzzzzzgg",
  ".gzzzzzzzzg.",
  ...Array(9).fill(".....lb....."),
];
const PIVOT = [14, 34]; // the hands, in the painted picture
const ART = { sleeper: { frames: SLEEPER, pal: MAN_PAL }, clock: { frames: CLOCKS, pal: PAL }, armed: { frames: ARMED, pal: HAMMER_PAL }, hammer: { frames: [HAMMER], pal: HAMMER_PAL } };
const sprites = lazyArt(ART);

const WHEN = { phase: ["dawn"] };

function play(run) {
  return skit(run, { w: 220, max: 420, h: 30, stand: 0, cycle: 320 }, async (S) => {
    const d = S.d, speed = Math.max(68, S.wide / 5.5), far = S.wide > 340 ? 104 : 68;
    const ham = frameEl(sprites().hammer, 0, 0, 0, { attrs: "data-hammer" });
    ham.style.transformOrigin = `${PIVOT[0]}px ${PIVOT[1]}px`;
    S.floor.appendChild(ham);
    const man = S.add(sprites().sleeper, "sleeper", { n: 2 }), clock = S.add(sprites().clock, "clock", { n: 2 });

    // the hammer in the hands of pose f, turned a degrees forward from upright
    const held = (f, a, dy = 0, x = man.x) => ({ transform: `translate(${Math.round(x + man.d * GRIP[f][0] - PIVOT[0])}px,${Math.round(S.y - GRIP[f][1] - PIVOT[1] - dy)}px) rotate(${a * man.d}deg)` });
    const take = (f, a, dir = man.d) => { S.pose(man, f, dir); Object.assign(ham.style, held(f, a)); };
    const turn = async (f, a0, a1, ms, ease = "linear") => {
      take(f, a0);
      await S.go(S.move(ham, [held(f, a0), held(f, a1)], ms, ease));
    };
    const drag = async (x, v) => { // walking, the head sliding behind
      const dir = Math.sign(x - man.x) || man.d, ms = (Math.abs(x - man.x) / v) * 1000;
      man.d = dir;
      await S.go(Promise.all([S.move(ham, [held(F.DRAG, -94), held(F.DRAG, -94, 0, x)], ms), S.walk(man, S.leg, x, v)]));
    };
    // a step beside another one: should the weather go, only the other one tells
    const meanwhile = (p) => { p.catch(() => {}); return p; };
    const ring = async (ms) => {
      S.pose(clock, { from: C.RING_L, n: 2, ms: 180 });
      S.run.fx(clock.el.sq, [0, -2, 2, -2, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 360, iterations: Math.max(1, Math.round(ms / 360)) });
      S.mark(clock, "note");
      await S.go(S.wait(ms));
      S.pose(clock, C.STAND);
    };
    // up it goes, heavily, from where it lies ahead
    const lift = async (ms = 260) => {
      await turn(F.STRIKE, 90, 62, ms, "ease-in");
      await turn(F.SWING, 62, 20, ms);
      await turn(F.RAISE, 20, -16, ms, "ease-out");
    };
    const wobble = () => S.go(S.move(ham, [-12, -30, -4, -26, -16].map((a) => held(F.RAISE, a)), 900));
    // and down: the clock hops to x (at y, high up) a moment before the head comes
    const blow = async (x, y, high, ms) => {
      const dir = clock.d;
      const hop = meanwhile(S.jump(clock, x, y, high, C.HOP, ms));
      await S.go(S.wait(140));
      await turn(F.RAISE, -16, 8, 120, "ease-in");
      await turn(F.SWING, 20, 55, 90);
      await turn(F.STRIKE, 65, 90, 80);
      puff(S.run, man.x + man.d * 36, S.y, { n: 16, spread: 76, ms: 600, colour: "#8f7860" });
      const up = S.move(ham, [held(F.STRIKE, 90), held(F.STRIKE, 86, 6), held(F.STRIKE, 90)], 260);
      await S.go(Promise.all([up, S.jump(man, man.x, S.y, 6, F.STRIKE, 260)]));
      await S.go(hop);
      S.pose(clock, C.STAND, dir);
    };

    const P = S.X(0.5);
    S.place(man, S.X(0) - d * 70, S.y, d);
    take(F.DRAG, -94, d);
    // the clock runs in and rings
    await S.go(S.walk(clock, S.leg, P + d * 36, speed * 1.3));
    S.pose(clock, C.STAND, -d);
    const ringing = meanwhile(ring(2520));
    await drag(P, speed);
    await S.go(ringing);
    take(F.YAWN, -94);
    await S.go(S.wait(1000));
    take(F.STRIKE, 90, -d); // round to where it lies
    await S.go(S.wait(300));
    await lift(400);
    take(F.RAISE, -16, d);
    const still = meanwhile(ring(1080));
    await wobble();
    await still;
    // the first blow: aside, just in time
    await blow(P + d * 68, S.y, 16, 280);
    await ring(720);
    await S.go(S.jump(clock, P - d * 36, S.y, 48, C.HOP, 700)); // right over their head
    S.pose(clock, C.STAND, d);
    const again = meanwhile(ring(1800));
    await lift();
    take(F.RAISE, -16, -d);
    await wobble();
    await again;
    // the second: over the head of the hammer
    await blow(P - d * far, S.y, 40, 420);
    S.pose(clock, C.GRIN);
    await S.go(S.wait(1100));

    if (S.rare) { // this once it comes back armed
      await S.go(S.walk(clock, S.leg, S.X(0) - d * 30, speed * 1.5));
      await S.go(S.wait(500));
      const armed = S.add(sprites().armed, "armed", { n: 2 });
      await S.go(S.walk(armed, S.leg, P - d * Math.max(78, far - 10), speed));
      S.pose(armed, 0, d);
      S.mark(man, "bang");
      await S.go(S.wait(1100));
      const after = S.wait(500).then((ok) => ok && S.walk(armed, S.leg, S.X(1) + d * 30, speed * 1.4));
      await drag(S.X(1) + d * 70, speed * 1.4);
      await S.go(after);
      return;
    }

    // the third: a few staggering steps, and it hops up onto the head
    await lift();
    const near = P - d * (far - 46), third = meanwhile(ring(1440));
    await S.go(Promise.all([
      S.move(ham, [held(F.RAISE, -16), held(F.RAISE, -30, 0, (man.x + near) / 2), held(F.RAISE, -16, 0, near)], 800),
      S.slide(man, near, 800),
    ]));
    await third;
    const top = near - d * 36;
    await blow(top, S.y - 25, 38, 640);
    await ring(1080);
    S.mark(man, "ask"); // gone?
    for (const [f, ms] of [[F.LOOK, 700], [F.STRIKE, 500], [F.LOOK, 600], [F.STRIKE, 300]]) {
      take(f, 90);
      await S.go(S.wait(ms));
    }
    S.mark(man, "bang");
    await S.go(S.wait(900));
    // enough
    const lie = near - d * 14;
    S.pose(man, F.SLEEP);
    await S.go(S.slide(man, lie, 450, "ease-in"));
    S.mark(man, "zed");
    await S.go(S.wait(900));
    await S.go(S.jump(clock, lie + d * 44, S.y, 34, C.HOP, 800)); // down, behind their back
    S.pose(clock, C.STAND, -d);
    await S.go(S.wait(300));
    await S.go(S.walk(clock, S.leg, lie + d * 20, 14)); // on tiptoe
    S.pose(clock, C.LEAN, -d);
    S.mark(man, "zed");
    await S.go(S.wait(2000));
    // one more ring, and a hop out of the way
    S.pose(clock, C.STAND);
    await ring(720);
    await S.go(S.jump(clock, near + d * 48, S.y, 14, C.HOP, 300));
    S.pose(clock, C.STAND, -d);
    S.mark(man, "bang");
    await S.go(Promise.all([ // up with a start, the hammer in their hands
      S.move(ham, [held(F.STRIKE, 90, 0, near), held(F.STRIKE, 86, 10, near), held(F.STRIKE, 90, 0, near)], 320),
      S.jump(man, near, S.y, 10, F.STRIKE, 320),
    ]));
    take(F.STRIKE, 90, -d);
    await S.go(S.wait(500));
    const off = meanwhile(S.go(S.walk(clock, S.leg, S.X(1) + d * 30, speed * 1.4)));
    await S.go(S.wait(250));
    await drag(S.X(1) + d * 70, speed * 1.4);
    await off;
  });
}

defineSeason({
  id: "alarm-clock-hunt",
  name: "Five more minutes",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "dawn", band: "mild" },
    actor: { name: "the alarm clock", select: '[data-sf-actor="clock"]' },
  },
  internals: { WHEN, SLEEPER, CLOCKS, ARMED, HAMMER, F, C, ART, sprites },
});
