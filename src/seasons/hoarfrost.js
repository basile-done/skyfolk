// hoarfrost: everyday show, on a freezing dawn or morning with no holiday: frost ferns grow on a card's edge, a robin puffs itself into a ball against the cold, rolls, and rests against a fern
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the robin 16 × 14, facing right, feet on the bottom row
const ROB_PAL = { ...PAL, h: "#8a6844", j: "#56402b", r: "#e8602c", q: "#f1e9dc", y: "#f4bc36", f: "#c9761f" };
const tall = (f) => [...blank(16, 14 - f.length), ...f];
const SLIM = tall([
  ".........hhhh...",
  "........hhhhkh..",
  "........hhrrrryy",
  "..j....hhhrrrr..",
  "...jj.hhhhrrrr..",
  "....jjhjjhrrr...",
  ".....hhhjjrrq...",
  "......hhhqqq....",
  "........f..f....",
  ".......ff.ff....",
]);
const HOP = fr(SLIM, { 12: ".......ff.ff....", 13: "................" });
const PUFF = tall([
  "......hhhhh.....",
  ".....hhhhhhhh...",
  "....hhhhhrrkrr..",
  "..jjhhhhrrrrrryy",
  "...jjhjjhrrrrr..",
  "....hhhjjrrrrr..",
  "....hhhhrrrrqq..",
  ".....hhhqqqqq...",
  "......hqqqqq....",
  ".......f...f....",
]);
const PLUMP = tall([
  ".....hhhhhh.....",
  "...hhhhhhhhhh...",
  "..hhhhhhhrrrrr..",
  "..hhhhhhrrrkrrh.",
  ".jhhhhhrrrrrrryy",
  "jjhjjhhrrrrrrr..",
  "..hhjjhrrrrrrr..",
  "..hhhhhrrrrrqq..",
  "...hhhhqqqqqq...",
  ".....qqqqqqq....",
  ".......f..f.....",
]);
// the ball, 12 × 12: its face, and its back
const FACE = [
  "...hhhhhh...",
  ".hhhhhhhhhh.",
  "hhhrrhhrrhhh",
  "hrrkrrrrkrrh",
  "hrrkryyrkrrh",
  "hrrrryyrrrrh",
  "hrrrrrrrrrrh",
  "hrrrrrrrrrrh",
  "hqrrrrrrrrqh",
  ".qqqqqqqqqq.",
  "..qqqqqqqq..",
  "...qqqqqq...",
];
const REAR = [
  "...hhhhhh...",
  ".rhhhhhhhhr.",
  "rrhhhhhhhhrr",
  "hjhhhhhhhhjh",
  "hjjhhhhhhjjh",
  "hhjjhhhhjjhh",
  "hhhjhhhhjhhh",
  "hhhhjjjjhhhh",
  "hhhhjjjjhhhh",
  ".hhhjjjjhhh.",
  "..hhjjjjhh..",
  "...qqjjqq...",
];
const turn = (f) => f.map((r, y) => [...r].map((_, x) => f[f.length - 1 - x][y]).join("")); // a quarter turn to the right
// a core at column 2 on the bottom row, feet (rows of the whole frame) laid over it
const ball = (core, feet) => [...blank(16, 2), ...core.map((r) => `..${r}..`)].map((r, y) => [...r].map((c, x) => (feet[y] && feet[y][x] !== "." ? feet[y][x] : c)).join(""));
const BALL = ball(FACE, { 9: "f..............f", 10: "fff..........fff" });
const SIDE = ball(turn(FACE), { 4: "ff..............", 5: ".ff.............", 10: ".ff.............", 11: "ff.............." });
const BACK = ball(REAR.slice().reverse(), { 0: "....f......f....", 1: "....ff....ff....", 2: ".....f....f....." });
const SIDE2 = ball(turn(turn(turn(FACE))), { 4: "..............ff", 5: ".............ff.", 10: ".............ff.", 11: "..............ff" });
const SLEEP = fr(BALL, { 5: "..hrrrrrrrrrrh..", 6: "..hkkkryyrkkkh.." });
const LOOK = ball([
  "...hhhhhh...",
  ".hhhhhhhhhh.",
  "hhhhhhrrrrhh",
  "hhhhhrrrkrrr",
  "hhhhrrrrkrrr",
  "jhhhrrrrrrrr",
  "jjjhrrrrrrrr",
  "hhjjrrrrrrrr",
  "hhhhrrrrrrrq",
  ".hhhqqqqqqq.",
  "..qqqqqqqq..",
  "...qqqqqq...",
], { 6: "..............yy", 7: "..............yy", 11: "....f...........", 12: "...ff..........." });
const ROBIN = [SLIM, HOP, PUFF, PLUMP, BALL, SIDE, BACK, SIDE2, SLEEP, LOOK];
const F = { SLIM: 0, HOP: 1, PUFF: 2, PLUMP: 3, BALL: 4, SIDE: 5, BACK: 6, SIDE2: 7, SLEEP: 8, LOOK: 9 };

// ---- the frost: a fern curling over to the right, grown from the edge up in six steps
const FROST_PAL = { b: "#5f9ccf", g: "#8cc3ee", n: "#ffffff" };
const FERN = [
  "..........ggg....",
  ".........bg.gg...",
  ".....g...b..ng...",
  "......gn.b.gg....",
  ".......gnbng.....",
  "....gg..gbg..gg..",
  ".....gn..b..ng...",
  "......gn.b.ng....",
  "g......gnbng...gg",
  ".gn..gg.gbg...ng.",
  "..gn..gn.b...ng..",
  "g..gn..gnbg.ngng.",
  ".gn.gn..gbbnng...",
  "..ggbg...gbbg....",
];
const FROST = [13, 11, 9, 6, 3, 0].map((cut) => FERN.map((r, y) => (y < cut ? ".".repeat(r.length) : r)));
const BREATH = [".bbb...", "bnnnbb.", "bnnnnnb", ".bbbbb."];
const ART = { robin: { frames: ROBIN, pal: ROB_PAL }, fern: { frames: FROST, pal: FROST_PAL, ring: false }, breath: { frames: [BREATH], pal: FROST_PAL, ring: false }, flake: { frames: [["gn", "bg"]], pal: FROST_PAL, ring: false } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy", "cloudy", "fog"], band: ["freezing"], phase: ["dawn", "morning"] };

// Little hops to x (step px each), slim; `go` is S.go, or $ while leaving.
async function hopTo(S, go, a, x, step = 24) {
  const d = Math.sign(x - a.x) || a.d, n = Math.max(1, Math.ceil(Math.abs(x - a.x) / step)), x0 = a.x;
  for (let i = 1; i <= n; i++) {
    await go(S.jump(a, x0 + ((x - x0) * i) / n, S.y, 6, F.HOP, 210));
    S.pose(a, F.SLIM, d);
    await go(S.wait(60));
  }
}
// The ball rolls to x, a quarter turn a step, from its side on, and ends face up.
async function rollTo(S, a, x, d, v = 0.042) {
  const x0 = a.x, q = 4 * Math.max(2, Math.round(Math.abs(x - x0) / 76)) - 1;
  for (let i = 1; i <= q; i++) {
    S.pose(a, F.BALL + (i % 4), d);
    await S.go(S.slide(a, x0 + ((x - x0) * i) / q, Math.max(160, Math.abs(x - x0) / q / v)));
  }
  S.pose(a, F.BALL, d);
}

// The ball bumps into fern f: it shakes, and a few flakes fall on the ball a.
function knock(S, f, a) {
  f.el.sq.style.transformOrigin = "50% 100%";
  S.run.fx(f.el.sq, [0, 13, -8, 6, -3, 0].map((r) => ({ transform: `rotate(${r * S.d}deg)` })), { duration: 1000 });
  [[-3, 38, 24], [5, 36, 20], [12, 32, 12], [18, 26, 3]].forEach(([dx, from, to], i) => {
    const el = frameEl(sprites().flake, 0, a.x + S.d * dx - 2, S.y - from), gone = () => el.remove();
    S.floor.appendChild(el);
    S.run.fx(el, [{ opacity: 0, transform: "translateY(0px)" }, { opacity: 1, offset: 0.2 }, { opacity: 1, transform: `translateY(${from - to}px)`, offset: 0.6 }, { opacity: 0, transform: `translateY(${from - to}px)` }], { duration: 1300, delay: 120 + i * 110, fill: "both" }).finished.then(gone, gone);
  });
}

function play(run) {
  let robin = null, other = null, ferns = [], grown = 0;
  const past = (S, u) => S.X(u) + (u ? 1 : -1) * S.d * 24;
  const melt = async (S, go) => {
    for (let i = grown - 1; i >= 0; i--) {
      ferns.forEach((f) => S.pose(f, i));
      await go(S.wait(200));
    }
    await go(Promise.all(ferns.map((f) => S.fade(f, 1, 0, 200))));
  };
  // the weather turns: whoever is on the card hops off, the first onwards, the second back; the frost melts
  const goHome = async (S) => {
    const on = (a) => a && (a.x - S.X(0)) * S.d > 0 && (S.X(1) - a.x) * S.d > 0;
    const out = [[robin, 1], [other, 0]].filter(([a]) => on(a)).map(([a, u]) => {
      a.el.sq.getAnimations().forEach((n) => n.cancel());
      S.pose(a, F.SLIM, u ? S.d : -S.d);
      return hopTo(S, $, a, past(S, u), 36);
    });
    await $(Promise.all([...out, melt(S, $)]));
  };
  return skit(run, { w: 150, h: 34, max: 300, leave: goHome }, async (S) => {
    const d = S.d, sp = sprites(), jig = (a) => S.run.fx(a.el.sq, [0, 1, -1, 1, -1, 1, -1, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 600 });
    const breath = (a, up = 16) => rise(S.run, S.floor, sp.breath, a.x + a.d * 20, S.y - up + 4, { up: 6, ms: 1300, dx: a.d * 7 });
    ferns = [0.09, 0.91].map((u, i) => {
      const f = S.add(sp.fern, "fern");
      S.place(f, S.X(u), S.y, i ? -d : d);
      S.pose(f, 0, i ? -d : d);
      return f;
    });
    for (let i = 1; i < FROST.length; i++) {
      grown = i;
      ferns.forEach((f) => S.pose(f, i));
      await S.go(S.wait(420));
    }
    const a = (robin = S.add(sp.robin, "robin"));
    a.el.sq.style.transformOrigin = "50% 100%";
    await S.go(hopTo(S, S.go, a, S.X(0.4)));
    await S.go(S.wait(300));
    jig(a);
    breath(a);
    await S.go(S.wait(1100));
    for (const [f, ms] of [[F.PUFF, 500], [F.PLUMP, 500]]) { // rounder, and rounder still
      S.land(a);
      S.pose(a, f);
      await S.go(S.wait(ms));
      jig(a);
      breath(a);
      await S.go(S.wait(800));
    }
    S.land(a);
    S.pose(a, F.BALL); // a perfect ball
    await S.go(S.wait(1100));
    const sway = S.run.fx(a.el.sq, [0, -9, 9, -14, 14, 24].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 1150, fill: "forwards" }); // it sways, and tips over
    await S.go(S.wait(1150));
    sway.cancel();
    await S.go(rollTo(S, a, ferns[1].x - d * 26, d));
    knock(S, ferns[1], a);
    await S.go(S.wait(1300));
    S.pose(a, F.SLEEP); // quite comfortable
    S.mark(a, "zed");
    await S.go(S.wait(1500));
    if (S.rare) { // another one, from the other side
      const b = (other = S.add(sp.robin, "robin2"));
      await S.go(rollTo(S, b, a.x - d * 34, d, 0.085));
      S.land(b);
      S.pose(b, F.BALL, d);
      await S.go(S.slide(a, a.x + d * 2, 120));
      await S.go(S.slide(a, a.x - d * 2, 160));
      S.pose(b, F.LOOK, d);
      S.pose(a, F.LOOK, -d);
      await S.go(S.wait(600));
      S.mark(a, "ask", { at: -4 });
      await S.go(S.wait(900));
    }
    S.pose(a, F.PUFF, d); // the air goes out, all in one go
    breath(a, 14);
    await S.go(S.wait(220));
    S.pose(a, F.SLIM, d);
    S.land(a);
    await S.go(S.wait(600));
    if (other) {
      S.pose(other, F.SLIM, -d);
      breath(other, 14);
      await S.go(S.wait(400));
    }
    await S.go(Promise.all([hopTo(S, S.go, a, past(S, 1), 30), other ? hopTo(S, S.go, other, past(S, 0), 36) : true]));
    await S.go(melt(S, S.go));
  });
}

defineSeason({
  id: "hoarfrost",
  name: "The frost morning",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "dawn", band: "freezing" },
    actor: { name: "the robin", select: '[data-sf-actor="robin"]' },
  },
  internals: { WHEN, ROBIN, FROST, F, ART, sprites },
});
