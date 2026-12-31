// worm-and-blackbird: everyday show, on a cold to warm, rainy, foggy or cloudy dawn, morning or afternoon with no holiday: a blackbird pulls a worm out of the card, and the worm is much longer than expected
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, feet (the worm: its lowest ring) on the bottom row
const WORM_PAL = { ...PAL, p: "#f28cae", q: "#ffc2d6", m: "#c4557f" };
const STEM = ["...mmm....", "...ppp....", "..qpp.....", "..mmm.....", "..qpp.....", "..qpp....."];
const WORM = [
  ["...qpp....", "..qnpnp...", "..qkpkpp..", "..qppppp..", "..qpmmp...", ...STEM], // up, content
  ["..........", ".....qpp..", "....qnpnp.", "....qkpkpp", "...qppmmpp", "...qppp...", ...STEM.slice(1)], // leaning over to look
  ["...qpp....", "..qpppp...", "..qmpmpp..", "..qpppmp..", "..qppmm...", ...STEM], // eyes shut, smiling
  [".qpp......", ".qnpnp....", "..qkpkp...", "..qpmmpp..", "...qpppp..", ...STEM], // waving, to the back
  ["......qpp.", ".....qnpnp", "....qpkpkp", "...qppmmpp", "...qpppp..", ...STEM], // waving, to the front
  [...blank(10, 5), "...qqqqqqq", "..pppppppp", "..pppppppp", "..mmm.....", "..qpp.....", "..qpp....."], // bent over: the root of the long line
  [...blank(10, 2), "..nn.nn...", "..nk.nk...", ".ppppppppp", "qqqqqqqqpp", "ppppppmmpp", "ppppppppp.", ...blank(10, 3)], // the held end, wide-eyed
  ["..........", "....q.....", "....qp....", "...qpp....", "...mmm....", "...qpp....", "...qpp....", "...mmm....", "...qpp....", "...qpp....", "...qpp...."], // the other end
  [...blank(10, 4), "..........", "....qqqq..", "...qppppqq", "...qpp..pp", "...mmm....", "...qpp....", "...qpp...."], // the other end, tapping
];
const W = { UP: 0, LOOK: 1, HAPPY: 2, WAVE: 3, WAVE2: 4, NECK: 5, HEAD: 6, TAIL: 7, TAP: 8 };
const BIRD_PAL = { ...PAL, c: "#35313f", j: "#6a6480", y: "#ffc414", f: "#d98a2b" };
const STAND = [
  "...........cccc...",
  "..........cccccc..",
  "..........ccycccyy",
  "..........ccccccy.",
  "......ccccccccc...",
  "....cccjjjjjcccc..",
  "...cccjjjjjjjccc..",
  "..cccccjjjjjcccc..",
  "cccc..ccccccccc...",
  "cc......cccccc....",
  ".........f...f....",
  "........ff..ff....",
];
const PULL = [ // head low, tail up, heels dug in
  "..................",
  "..................",
  "cc................",
  "cccc..............",
  "..cccccccc........",
  "...ccjjjjcccccc...",
  "...cjjjjjjccccycc.",
  "...ccjjjjcccccccyy",
  "....ccccccccccccy.",
  ".....cccccc.......",
  "......f....f......",
  ".....ff.....ff....",
];
const PEER = fr(PULL, { // still holding, head up, looking along it
  3: "cccc........cccc..", 4: "..cccccc...cccccc.", 5: "...ccjjjjccccnyccc", 6: "...cjjjjjjccccccc.",
});
const BIRD = [
  STAND,
  fr(STAND, { 8: "cccc.ccccccccc....", 9: "cc....cccccccc....", 10: "........ff..ff....", 11: ".................." }), // a hop, feet tucked
  [ // head on one side
    "..................", "..................", "..........cccc....", ".........cccccc...", "......ccccccyccc..", "....cccjjjjccccccy", "...cccjjjjjjccc.yy", ...STAND.slice(7),
  ],
  PULL,
  fr(PULL, { 10: ".......f..f.......", 11: ".......ff..ff....." }),
  PEER,
  fr(PEER, { 2: "cc..........cccc..", 3: "cccc.......cccccc.", 4: "..cccccc...ccnyccc", 5: "...ccjjjjccccccccc" }),
  [ // sat down with a bump, feet out in front
    "..................", "..................", "..................", "..........cccc....", ".........cccccc...", ".........cccyccyy.", ".........ccccccy..", "......cccccccc....", "....ccjjjjjccc....", "...ccjjjjjjcccc...", "cccccccccccccccfff", "cc.......cccc....f",
  ],
  [ // shaking: everything on end
    "........c..c..c...", "...........cccc...", ".......c..cccccc..", "....c.....ccycccyy", "......c.ccccccccy.", "..c.ccjjjcccccc...", "...ccjjjjjjjccccc.", ".cccccjjjjjccccc..", "cccc.cccccccccc.c.", "cc...c..cccccc....", ".........f...f....", "........ff..ff....",
  ],
  [
    "..................", "............cccc..", "..........ccccccc.", ".........cccycccyy", "...c.c.cccccccccy.", "..cccccccccccccc..", ".cccjjjjjjjjcccc..", "c.cjjjjjjjcccccc.c", "ccccjjjjcccccccc..", "cc.c..ccccccccc...", ".......f.....f....", "......ff....ff....",
  ],
  [ // flying, wings up
    "....jj............", "....jjj....cccc...", ".....jjj..cccccc..", "......jjj.ccycccyy", ".......jjcccccccy.", "....cccccjjcccc...", "cccccccccccccc....", "cc..cccccccccc....", "......ccccccc.....", "..................", "..................", "..................",
  ],
  [ // flying, wings down
    "..................", "...........cccc...", "..........cccccc..", "..........ccycccyy", "......ccccccccccy.", "....cccccccccccc..", "cccccccjjjjcccc...", "cc..ccjjjccccc....", ".....jjjccccc.....", "....jjj...........", "...jj.............", "..................",
  ],
];
const F = { STAND: 0, HOP: 1, TILT: 2, PULL: 3, PEER: 5, SIT: 7, SHAKE: 8, FLY: 10 };
const MOUND = [["..b....b..", ".aabaabaa.", "aaaaaaaaaa"]];
const ART = { worm: { frames: WORM, pal: WORM_PAL }, bird: { frames: BIRD, pal: BIRD_PAL }, mound: { frames: MOUND, pal: PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["rainy", "fog", "cloudy"], band: ["cold", "cool", "mild", "warm"], phase: ["dawn", "morning", "afternoon"] };
const GRIP = 46; // hole to bird when it takes the tip

// The long line from the root in dir d: a strip max px long, drawn out of a window,
// over the outlines of the worm's bent root and held end, so that it is all one body.
function longWorm(S, hole, d, max) {
  const win = document.createElement("div"), strip = document.createElement("div"), x = hole + d * 10;
  max = Math.round(max);
  win.dataset.wormLine = "";
  win.style.cssText = `position:absolute;left:${Math.round(d > 0 ? x : x - max)}px;top:${Math.round(S.y - 14)}px;width:${max}px;height:10px;overflow:hidden;visibility:hidden;pointer-events:none`;
  strip.style.cssText = `box-sizing:border-box;width:100%;height:10px;border:solid #2b1d14;border-width:2px 0;background:repeating-linear-gradient(90deg,#c4557f 0 2px,transparent 2px 10px),linear-gradient(#ffc2d6 2px,#f28cae 2px);transform:translateX(${-d * max}px)`;
  win.appendChild(strip);
  S.floor.appendChild(win);
  let len = 0;
  return (to, ms, easing) => {
    const at = (l) => ({ transform: `translateX(${Math.round(-d * (max - l))}px)` }), from = len;
    len = Math.max(0, to);
    win.style.visibility = "visible";
    return S.move(strip, [at(from), at(len)], ms, easing);
  };
}

// the weather went
async function goHome(S, st) {
  const { worm, head, bird, mound, tail, d } = st;
  if (st.out) { // the long line runs home into the hole
    await $(Promise.all([S.slide(head, st.hole + d * (GRIP - 24), 450, "ease-in"), st.line(0, 450, "ease-in")]));
    await $(S.fade(head, 1, 0, 120));
  }
  const gone = [];
  if (worm.y < S.y + worm.h) gone.push(S.down(worm, 350));
  if (tail.y < S.y + tail.h) gone.push(S.down(tail, 250));
  if (mound.el.style.opacity !== "0") gone.push(S.fade(mound, 1, 0, 500));
  if (st.here) {
    S.pose(bird, { from: F.FLY, n: 2, ms: 220 }, d);
    const x = bird.x + d * 90, y = bird.y - 48;
    gone.push(S.move(bird.el, [S.at(bird, bird.x, bird.y), S.at(bird, x, y)], 1100, "ease-in"), S.fade(bird, 1, 0, 1100));
  }
  await $(Promise.all(gone));
}

function play(run) {
  let st = null;
  return skit(run, { w: 200, h: 30, leave: (S) => st && goHome(S, st) }, async (S) => {
    // d: from the hole to the end the bird comes from
    const d = S.d, hole = S.X(0.13), far = Math.abs(S.X(0.85) - hole);
    const sp = sprites(), worm = S.add(sp.worm, "worm"), head = S.add(sp.worm, "worm-end"), tail = S.add(sp.worm, "worm-tail");
    const mound = S.add(sp.mound, "mound"), bird = S.add(sp.bird, "blackbird"), line = longWorm(S, hole, d, far - 42);
    st = { worm, head, bird, mound, tail, line, hole, d, out: false, here: false };
    const wait = (ms) => S.go(S.wait(ms));
    const pose = async (a, f, ms, dir) => { S.pose(a, f, dir); await wait(ms); };
    const hide = (a) => (a.el.style.opacity = "0");
    hide(head);
    hide(mound);
    S.place(worm, hole + d * 3, S.y + worm.h, d);
    S.place(tail, hole, S.y + tail.h, d);
    S.place(mound, hole, S.y, d);
    S.place(head, hole + d * (GRIP - 24), S.y, d);
    S.place(bird, S.X(1) + d * 26, S.y, -d);
    const up = async (ms) => { S.pose(worm, W.UP, d); await S.go(S.up(worm, null, ms)); };
    // it looks towards e, its foot staying in the hole
    const look = (f, ms, e) => { S.place(worm, hole + e * 3, S.y, e); return pose(worm, f, ms, e); };
    // short hops to x
    const hop = async (x) => {
      const n = Math.max(1, Math.ceil(Math.abs(x - bird.x) / 56)), step = (x - bird.x) / n;
      for (let i = 0; i < n; i++) {
        await S.go(S.jump(bird, bird.x + step, S.y, 6, F.HOP, 230));
        await pose(bird, F.STAND, 90);
      }
    };
    // bird, held end and line move together
    const drag = (dist, ms, easing) => S.go(Promise.all([
      S.slide(bird, hole + d * dist, ms, easing), S.slide(head, hole + d * (dist - 24), ms, easing), line(dist - 42, ms, easing),
    ]));

    await S.go(S.fade(mound, 0, 1, 300));
    await up(700);
    await wait(300);
    await pose(worm, W.LOOK, 600);
    await look(W.LOOK, 600, -d);
    await look(W.HAPPY, 500, d);
    S.pose(worm, W.UP);
    st.here = true;
    await hop(hole + d * GRIP);
    await wait(300);
    await pose(bird, F.TILT, 900);
    await pose(worm, W.LOOK, 400);
    // got it
    S.pose(bird, F.PULL, -d);
    S.pose(worm, W.NECK);
    S.pose(head, W.HEAD);
    head.el.style.opacity = "1";
    st.out = true;
    line(GRIP - 42, 1);
    await wait(600);
    for (const [u, ms] of [[0.2, 700], [0.55, 1100], [1, 1500]]) { // three heaves
      S.pose(bird, { from: F.PULL, n: 2, ms: 260 }, -d);
      await drag(GRIP + (far - GRIP) * u, ms, "ease-in-out");
      await pose(bird, F.PULL, 300);
    }
    // how much more is there?
    S.pose(bird, F.PEER);
    S.mark(bird, "ask", { at: -4 });
    await wait(600);
    await pose(bird, F.PEER + 1, 600);
    await pose(bird, F.PEER, 500);
    // snap
    S.mark(bird, "bang", { at: -4, ms: 600 });
    S.pose(bird, F.PULL);
    await wait(300);
    await drag(GRIP, 650, "cubic-bezier(.5,0,.9,.6)");
    st.out = false;
    line(0, 1);
    hide(head);
    S.pose(worm, W.NECK);
    S.pose(bird, F.SIT);
    S.land(bird);
    S.pose(bird, F.SIT);
    puff(S.run, bird.x, S.y);
    await S.go(S.down(worm, 220));
    await wait(900);
    if (S.rare) { // the other end wants a word
      S.place(tail, bird.x + d * 20, S.y + tail.h, d);
      S.pose(tail, W.TAIL, -d);
      await S.go(S.up(tail, null, 600));
      await wait(400);
      for (let i = 0; i < 2; i++) {
        await pose(tail, W.TAP, 300);
        await pose(tail, W.TAIL, 220);
      }
      S.mark(bird, "bang", { ms: 700 });
      await wait(250);
      await S.go(S.down(tail, 180));
      await pose(bird, F.STAND, 300, d); // it turns round: nothing there
      S.mark(bird, "ask");
      await wait(1000);
      await pose(bird, F.SIT, 500, -d);
    }
    await up(600);
    await wait(400);
    for (let i = 0; i < 2; i++) {
      await pose(worm, W.WAVE, 260);
      await pose(worm, W.WAVE2, 260);
    }
    await pose(worm, W.HAPPY, 400);
    await S.go(S.down(worm, 400));
    await S.go(S.fade(mound, 1, 0, 300));
    await pose(bird, F.STAND, 300);
    for (let i = 0; i < 4; i++) {
      await pose(bird, F.SHAKE, 110);
      await pose(bird, F.SHAKE + 1, 110);
    }
    await pose(bird, F.STAND, 300);
    await hop(S.X(1) + d * 26);
  });
}

defineSeason({
  id: "worm-and-blackbird",
  name: "The worm that got away",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "mild" },
    actor: { name: "the worm", select: '[data-sf-actor="worm"]' },
  },
  internals: { WHEN, WORM, BIRD, W, F, ART, sprites },
});
