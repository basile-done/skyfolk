// night-slippers: everyday show, any night with no holiday: a pair of slippers tiptoes by with nobody in them, and comes back carrying a biscuit
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: a slipper 16 × 12 facing right, the sole on the bottom row
const SL_PAL = { ...PAL, p: "#e0607a", d: "#8a3247" }; // the slipper, its sole
const SL_FLAT = [
  "................",
  "................",
  "..........nnn...",
  ".........nnnnn..",
  ".........nnnng..",
  "..........ngg...",
  "........pppppp..",
  ".......wpppppppp",
  "......wppppppppp",
  "wwwwwwpppppppppp",
  "pppppppppppppppp",
  "ddddddddddddddd.",
];
// The left one of the pair: the same, with the arch of the other foot in its sole.
const SL_LEFT = fr(SL_FLAT, { 11: "ddddd....dddddd." });

// The heel raised `lift` rows (the toe, with toe), column by column.
const slTilt = (f, lift, toe = false) => {
  const out = f.map(() => Array(16).fill("."));
  for (let x = 0; x < 16; x++) {
    const s = Math.round(lift * (toe ? x / 15 : 1 - x / 15));
    for (let y = s; y < f.length; y++) if (f[y][x] !== ".") out[y - s][x] = f[y][x];
  }
  return out.map((r) => r.join(""));
};
const slFrames = (f) => [f, slTilt(f, 3), slTilt(f, 5), slTilt(f, 7), slTilt(f, 3, true)];
const F = { FLAT: 0, TIP: 1, UP: 2, HIGH: 3, TAP: 4 };
const RIGHT = slFrames(SL_FLAT), LEFT = slFrames(SL_LEFT);

const BISCUIT = [ // a bite out of the top
  "..llll...",
  ".llll....",
  "llalll...",
  "lllllll.l",
  "lllllalll",
  ".lalllll.",
  "..bbbbb..",
];
const HALF = [
  "..ll.",
  ".lll.",
  "llall",
  "llll.",
  "lllll",
  ".lal.",
  "..bb.",
];
const ART = {
  right: { frames: RIGHT, pal: SL_PAL },
  left: { frames: LEFT, pal: SL_PAL },
  biscuit: { frames: [BISCUIT], pal: PAL },
  half: { frames: [HALF], pal: PAL },
  crumb: { frames: [["l.", "ll"], ["..", "ll"]], pal: PAL },
};
const sprites = lazyArt(ART);

const WHEN = { phase: ["night"] };
const TOP = 21; // px over the edge where a load rests: a pompom, or a raised heel

// Small hops, all at once: [[actor, how far]], each in its own frame (a.f).
const hop = (S, list, ms, lift = 3) => Promise.all(list.map(([a, dx]) => S.jump(a, a.x + dx, a.y, lift, a.f || 0, ms)));
const stand = (S, a, f, dir = a.d) => { a.f = f; S.pose(a, f, dir); };
// One tiptoe each, the first one first: heel high in the air, down on the toe.
async function steps(S, pair, dx) {
  for (const a of pair) {
    a.f = F.UP;
    await S.go(hop(S, [[a, dx]], 230, 5));
    stand(S, a, F.TIP);
    await S.go(S.wait(80));
  }
}
// The toe taps n times.
async function tap(S, a, n) {
  for (let i = 0; i < n; i++) {
    stand(S, a, F.TAP);
    await S.go(S.wait(200));
    stand(S, a, F.TIP);
    await S.go(S.wait(180));
  }
}

function play(run) {
  return skit(run, { w: 150, h: 40, max: 280, leave: async (S) => { // they hurry off, both the way they were going (S.way), each load (a.on: whose) with its slipper
    const to = (a) => (a.on ? to(a.on) + S.way * 7 : a.x + S.way * 55);
    for (let i = 0; i < 7; i++) await $(hop(S, S.actors.map((a) => [a, to(a) - a.x]), 190, 4));
  } }, async (S) => {
    const sp = sprites(), d = S.d, back = -d, x0 = S.X(0), x1 = S.X(1);
    const one = S.add(sp.right, "slipper-right"), two = S.add(sp.left, "slipper-left");
    S.place(two, one.x - d * 36, S.y);
    S.way = d;
    for (const a of [one, two]) stand(S, a, F.TIP, d);

    while ((S.X(0.58) - one.x) * d > 0) await steps(S, [one, two], d * 28);
    await S.go(S.wait(350));
    await tap(S, one, 3);
    for (const a of [one, two]) stand(S, a, F.HIGH); // up on their toes, listening
    await S.go(S.wait(1200));
    for (const a of [one, two]) stand(S, a, F.TIP);
    await S.go(S.wait(300));
    while ((two.x - x1) * d < 20) await steps(S, [one, two], d * 32);
    await S.go(S.wait(900));

    // back the other way
    const cake = S.add(sp.biscuit, "biscuit");
    S.way = back;
    const [lead, last] = [two, one];
    S.place(lead, x1 + d * 20, S.y, back);
    const onPompom = (a) => a.x + a.d * 7;

    if (!S.rare) { // close together, the biscuit on the first one's heel and the second one's pompom
      S.place(last, lead.x + d * 28, S.y, back);
      stand(S, lead, F.HIGH, back);
      stand(S, last, F.TIP, back);
      S.place(cake, lead.x + d * 16, S.y - TOP, back);
      stand(S, cake, 0, back);
      const all = [lead, cake, last], crumbs = [];
      while ((last.x - x0) * d > -20) {
        await S.go(hop(S, all.map((a) => [a, back * 24]), 280));
        if (crumbs.length < 3 && (S.X([0.72, 0.5, 0.27][crumbs.length]) - cake.x) * d > 0) { // a crumb falls behind
          const c = { el: frameEl(sp.crumb, crumbs.length % 2, 0, 0), w: sp.crumb.w, h: sp.crumb.h }, x = cake.x + d * 12;
          c.el.dataset.crumb = "";
          c.el.dataset[S.leg.c ? "sfTied" : "sfFixed"] = "";
          c.el.style.pointerEvents = "none";
          S.floor.appendChild(c.el);
          crumbs.push(c.el);
          S.move(c.el, [S.at(c, x, S.y - TOP - 2), S.at(c, x + d * 12, S.y)], 320, "ease-in");
        }
        await S.go(S.wait(70));
      }
      await S.go(S.wait(1300)); // the evidence
      await Promise.all(crumbs.map((c) => S.go(S.move(c, [{ opacity: 1 }, { opacity: 0 }], 700))));
      return;
    }

    S.place(last, lead.x + d * 40, S.y, back);
    stand(S, lead, F.TIP, back);
    stand(S, last, F.TIP, back);
    cake.on = lead;
    S.place(cake, onPompom(lead), S.y - TOP, back);
    stand(S, cake, 0, back);
    const stride = (list) => S.go(hop(S, list.map((a) => [a, a.d * 24]), 250));
    while ((last.x - S.X(0.62)) * d > 0) await stride([lead, cake, last]);
    while ((lead.x - S.X(0.2)) * d > 0) await stride([lead, cake]); // the other has stopped
    await S.go(S.wait(300));
    await tap(S, last, 4);
    await S.go(S.wait(700));
    // the first one turns and comes back
    stand(S, lead, F.TIP, d);
    await S.go(S.jump(cake, onPompom(lead), cake.y, 8, 0, 300));
    await S.go(S.wait(300));
    const meet = last.x - d * 38;
    while ((meet - lead.x) * d > 0.5) {
      const dx = d * Math.min(24, Math.abs(meet - lead.x));
      await S.go(hop(S, [[lead, dx], [cake, dx]], 250));
    }
    await S.go(S.wait(600));
    // and shares
    const mine = S.add(sp.half, "half"), yours = S.add(sp.half, "half");
    mine.on = lead;
    yours.on = last;
    S.place(mine, cake.x - d * 4, cake.y, d);
    S.place(yours, cake.x + d * 4, cake.y, back);
    stand(S, mine, 0, d);
    stand(S, yours, 0, back);
    cake.el.remove();
    S.actors.splice(S.actors.indexOf(cake), 1);
    await S.go(S.jump(yours, onPompom(last), yours.y, 12, 0, 450));
    await S.go(S.jump(mine, onPompom(lead), mine.y, 4, 0, 200));
    S.mark(last, "heart");
    await S.go(S.wait(1100));
    stand(S, lead, F.TIP, back);
    await S.go(S.jump(mine, onPompom(lead), mine.y, 8, 0, 300));
    for (const a of [mine, yours]) stand(S, a, 0, back); // each goes with its slipper
    while ((last.x - x0) * d > -20) await stride([lead, mine, yours, last]);
  });
}

defineSeason({
  id: "night-slippers",
  name: "Slippers at 3 a.m.",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "night", band: "mild" },
    actor: { name: "the slipper", select: '[data-sf-actor="slipper-right"]' },
  },
  internals: { WHEN, RIGHT, LEFT, BISCUIT, HALF, F, ART, sprites },
});
