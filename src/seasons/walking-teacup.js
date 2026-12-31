// walking-teacup: everyday show, in storms, hail and pouring rain with no holiday: two upside-down teacups on small mouse feet bump into each other, apologise, both hop at once and bump again, and pass at last
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 20 × 16, facing right, feet on the bottom row
// B body, S shade, P pattern, L light: tinted per cup; i j the pink feet; m the mouse
const CUP_PAL = { ...PAL, i: "#f49ab0", j: "#c9607c", m: "#8d8794" };
// the cup alone, 10 rows: foot ring, bowl, a zigzag band all round it, the rim; the handle behind
const CUP = [
  "........PPPPPP......",
  "......BBBBBBBBB.....",
  "......BLLBBBBBBS....",
  "..BBBBLBBBBBBBBS....",
  ".BB..PBBBPBBBPBS....",
  ".B...BPBPBPBPBPS....",
  ".BB..BBPBBBPBBBP....",
  "..BBBBBBBBBBBBBS....",
  ".....PPPPPPPPPPPP...",
  ".....SBBBBBBBBBBS...",
];
const FEET = [ // a step: both apart, the back one up, both under, the front one up
  [".......ii....ii.....", ".......iij...iij...."],
  ["........iij..ii.....", ".............iij...."],
  [".........ii.ii......", ".........iijiij....."],
  [".......ii.....iij...", ".......iij.........."],
  [".......ii....ii.....", ".......iij...iij...."],
];
const MOUSE = [ // looking out from under the lifted rim
  ".mm......",
  "miim.....",
  "miimmm...",
  ".mmmmkm..",
  ".mmmmmmmi",
  "..mmmmm..",
];
const TOP = 4; // the cup's first row in a frame
const stand = (f) => stamp(stamp(blank(20, 16), FEET[f], 0, 14), CUP, 0, TOP);
const BOW = [ // tipped forward: the front of the rim down to the edge
  "....................",
  "....................",
  "....................",
  "....................",
  "..........PP........",
  "........BBBPPPP.....",
  ".......BLLBBBPPP....",
  "....BBPLBBBBBBBP....",
  "...BB.BPBBBBBBBBB...",
  "...B..BBPPPBBBBBBS..",
  "...BB.BBBBBPBBBBBS..",
  "....BBPPBBBBPPPBBS..",
  "......SBPPBBBBBPBS..",
  ".......ii.PPBBBBBBS.",
  ".......ii...SPPBBBS.",
  ".......iij.....PPPS.",
];
const RAISED = [ // tipped back: the front of the rim lifted
  "....................",
  "....................",
  "......PPP...........",
  "....PPPBBBB.........",
  "....PBLLBBBBPP......",
  "...BBLBBBPPPBBB.....",
  "...BBBBBPBBBBBBB....",
  "..BBBPPPBBBBBBBBPP..",
  ".BB.PBBBBBBBPPPPSS..",
  "BB..BBBBBBPPPP......",
  "BB..BBBPPPP.........",
  ".BBBPPPSS...........",
  "....PSS.............",
  "....................",
  "....................",
  "....................",
];
const PEEK = stamp(stamp(stamp(blank(20, 16), FEET[0], -2, 14), RAISED), MOUSE, 9, 9);
// the cup lifted like a hat after a bow: a nose under the rim
const HAT = stamp(stamp(stamp(blank(20, 16), FEET[4], 0, 14), CUP, 0, 2), ["..mmmmkmmmii", ".mmmmmmmmm.."], 8, 12);
const FRAMES = [stand(0), stand(1), stand(2), stand(3), stand(4), BOW, PEEK, HAT];
const F = { STAND: 4, BOW: 5, PEEK: 6, HAT: 7 };
const WHITE = tint(FRAMES, { B: "n", S: "g", P: "u", L: "n" });
const RED = tint(FRAMES, { B: "r", S: "d", P: "y", L: "w" });
const ART = { white: { frames: WHITE, pal: CUP_PAL }, red: { frames: RED, pal: CUP_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["lightning", "lightning-rainy", "hail", "pouring"] };

const SPEED = 40, TOUCH = 17, ON_TOP = 23, OVER = 56; // px: half the gap at the bump, how high a cup is, half the leap over one
// All of them walk to their places together, a second or so at a time (the weather may turn).
const march = async (S, list, speed = SPEED) => {
  const from = list.map(([a]) => a.x), dist = Math.max(...list.map(([a, x]) => Math.abs(x - a.x)));
  const n = Math.max(1, Math.ceil(dist / speed / 1.4));
  for (let i = 1; i <= n; i++) {
    await S.go(Promise.all(list.map(([a, x], j) =>
      S.walk(a, a.y === S.y ? S.leg : null, from[j] + ((x - from[j]) * i) / n, (Math.abs(x - from[j]) / dist) * speed))).then((all) => all.every(Boolean)));
  }
};
// Backwards or forwards without turning round.
const shuffle = async (S, list, ms) => {
  for (const [a] of list) S.pose(a, -1);
  await S.go(Promise.all(list.map(([a, x]) => S.slide(a, x, ms))));
  for (const [a] of list) S.pose(a, F.STAND);
};
const jolt = (S, a) => S.run.fx(a.el.sq, [0, -9, 5, -2, 0].map((t) => ({ transform: `rotate(${t * a.d}deg)` })), { duration: 320 });
// The same in the air: squashed, not turned (a turned sheet would measure higher than the cup is).
const clunk = (S, a) => S.run.fx(a.el.sq, ["1,1", "0.76,1.08", "1.06,0.96", "1,1"].map((k) => ({ transform: `scale(${k})` })), { duration: 280 });
// So sorry: a bow, and the cup lifted like a hat.
const sorry = async (S, list, ms) => {
  for (const [f, t] of [[F.BOW, ms], [F.HAT, 450], [F.STAND, 400]]) {
    for (const a of list) S.pose(a, f);
    await S.go(S.wait(t));
  }
};

const FIRST = { name: "walking-teacup" }; // the figure the live self-test looks for

function play(run) {
  return skit(run, { w: 150, h: 52, max: 300, speed: SPEED, stand: F.STAND, leave: hurryOff }, async (S) => {
    const a = S.add(sprites().white, FIRST.name, { n: 4, cycle: 480 });
    const b = S.add(sprites().red, "second-teacup", { n: 4, cycle: 480 });
    S.place(b, S.X(1) + S.d * (b.w / 2 + 4), S.y, -S.d);
    const mid = S.X(0.5), d = S.d;
    await march(S, [[a, mid - d * TOUCH], [b, mid + d * TOUCH]]); // and neither looks where it goes
    jolt(S, a);
    jolt(S, b);
    S.pose(a, F.STAND);
    S.pose(b, F.STAND);
    await S.go(S.wait(800));
    if (S.rare) { // one of them goes over instead, and stays there
      await S.go(S.jump(b, a.x, S.y - ON_TOP, 26, F.STAND, 520));
      S.pose(b, F.STAND, a.d);
      S.land(a);
      await S.go(S.wait(800));
      S.run.fx(b.el.sq, [{ transform: "skewX(-12deg)" }, { transform: "skewX(12deg)" }], { duration: 420, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
      await S.go(S.wait(900));
      const end = S.X(1) + d * (a.w / 2 + 4);
      await march(S, [[a, end], [b, end]]);
      return;
    }
    await shuffle(S, [[a, a.x - d * 25], [b, b.x + d * 25]], 900);
    await S.go(S.wait(300));
    await sorry(S, [a, b], 1000);
    // both hop at once, to get over, and meet again up there
    await march(S, [[a, mid - d * 30], [b, mid + d * 30]]);
    await S.go(S.wait(250));
    const hop = (c, side) => S.lob(c, mid + side * 30, S.y, 24, { at: mid + side * TOUCH, up: 330, top: () => (clunk(S, c), true) }).then((ok) => ok && (S.land(c), true));
    await S.go(Promise.all([hop(a, -d), hop(b, d)]).then((all) => all.every(Boolean)));
    await S.go(S.wait(800));
    await shuffle(S, [[a, mid - d * 42], [b, mid + d * 42]], 400);
    await sorry(S, [a, b], 900);
    // after you: one comes on and stands, the other leaps over it
    await march(S, [[a, b.x - d * OVER]]);
    await S.go(S.wait(400));
    await S.go(S.jump(b, a.x - d * OVER, S.y, 46, F.STAND, 900));
    S.land(b);
    await S.go(S.wait(300));
    await march(S, [[a, S.X(1) + d * (a.w / 2 + 4)], [b, S.X(0) - d * (b.w / 2 + 4)]]);
  });
}

// The weather goes: each cup on the edge lifts its rim, a mouse looks out, and it hurries off.
async function hurryOff(S) {
  const lo = Math.min(S.leg.x0, S.leg.x1), hi = Math.max(S.leg.x0, S.leg.x1), seen = S.actors.filter((a) => a.x > lo && a.x < hi);
  const [p, q] = seen, near = q && p.y === q.y && Math.sign(q.x - p.x) === p.d && p.d !== q.d ? Math.max(0, 48 - Math.abs(q.x - p.x)) / 2 : 0; // nose to nose: room for two mice
  for (const a of seen) a.el.sq.getAnimations().forEach((x) => x.cancel());
  await $(Promise.all(seen.map((a) => S.slide(a, a.x - a.d * near, 250))));
  for (const a of seen) S.pose(a, F.PEEK);
  await $(S.wait(1000));
  for (const a of seen) S.pose(a, F.STAND);
  await $(S.wait(200));
  await $(Promise.all(seen.map((a) => S.walk(a, null, (a.d * S.d > 0 ? S.leg.x1 : S.leg.x0) + a.d * (a.w / 2 + 4), 130))));
}

defineSeason({
  id: "walking-teacup",
  name: "The walking teacup",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "pouring", phase: "afternoon", band: "mild" },
    actor: { name: "the walking teacup", select: '[data-sf-actor="walking-teacup"]' },
  },
  internals: { WHEN, FRAMES, F, CUP_PAL, ART, sprites },
});
