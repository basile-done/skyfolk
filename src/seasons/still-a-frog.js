// still-a-frog: everyday show, on a mild to hot, cloudy, rainy or clear dusk or night with no holiday: a frog in a crown waits for a kiss, a snail obliges, and the snail ends up with the crown
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 18 × 14, facing right, feet on the bottom row
const FROG_PAL = { ...PAL, h: "#63bd3c", j: "#35771f", m: "#d9ef8c", q: "#e8637a" }; // skin, its shade, the belly, the lips
const SIT = [
  "..................",
  "..................",
  "..................",
  "...........hhh....",
  "..........hwwkh...",
  "......hhhhhwwkhhh.",
  ".....hhhhhhhhhhhh.",
  "....hhhhhhhjjjjjj.",
  "...hhhhhhhhmmmmm..",
  "..hhjjjjhhhmmmm...",
  ".hhjhhhhjhhmmh....",
  ".hjhhhhhhj.hh.....",
  ".hhhjjjjj..hh.....",
  "..hhhhhhh..hhhh...",
];
const SHUT = fr(SIT, { // eyes closed, face up, the mouth pursed
  2: "...............qq.", 3: "...........hhhhqq.", 4: "..........hhhhhh..", 5: "......hhhhhjjjhh..",
  6: ".....hhhhhhhhhjm..", 7: "....hhhhhhhhhmmm..", 8: "...hhhhhhhhmmmm...",
});
const PEEK = fr(SHUT, { 4: "..........hwwkhh..", 5: "......hhhhhwwkhh.." });
const LEAP = [ // stretched, hind legs out behind
  "..................",
  "..................",
  "..................",
  "............hhh...",
  "...........hwwkh..",
  "........hhhhwwkhh.",
  "......hhhhhhhhhhh.",
  ".....hhhhhhhjjjjj.",
  "....hhhhhhmmmmm...",
  "...hhhhmmmm..hh...",
  "..hhjj........hh..",
  ".hhj...........hh.",
  "hhh...............",
  "hh................",
];
const HANDS = [ // sitting up, a hand raised before its eyes, fingers spread
  "..................",
  "..................",
  "..................",
  "..........hhh.....",
  ".........hwwwh....",
  "......hhhhwwkh....",
  ".....hhhhhhhhhh...",
  "....hhhhhhhjjj.h.h",
  "...hhhhhhhhmmm.h.h",
  "..hhjjjjhhhmmm.hhh",
  ".hhjhhhhjhhmmhhhh.",
  ".hjhhhhhhj.hhhh...",
  ".hhhjjjjj..hh.....",
  "..hhhhhhh..hhhh...",
];
const HANDS2 = fr(HANDS, { // and the other one, turned over
  5: "......hhhhwwwh.h.h", 6: ".....hhhhhhhkh.h.h", 7: "....hhhhhhhjjj.hhh", 8: "...hhhhhhhhmmm.hh.", 9: "..hhjjjjhhhmmmhh..",
});
const FROG = [SIT, SHUT, PEEK, LEAP, HANDS, HANDS2];
const F = { SIT: 0, SHUT: 1, PEEK: 2, LEAP: 3, HANDS: 4, HANDS2: 5 };

// ---- art: the snail, 18 × 14, facing right
const SNAIL_PAL = { ...PAL, q: "#e8637a", t: "#f0c98a", c: "#8a4f26", f: "#d9914a" }; // the soft body, the shell's coil, the shell
const CREEP = [
  "..................",
  "..................",
  "..................",
  "..................",
  "..................",
  "...............k.k",
  "...............t.t",
  ".....cccc......t.t",
  "...ccffffcc...tt.t",
  "..cffccccffc.tttt.",
  "..cfcffffcfc.tttt.",
  "..cfcfccfcfctttt..",
  "..cffcfffcfcttt...",
  "tttttttttttttttt..",
];
const CREEP2 = fr(CREEP, { 5: "..............k..k", 6: "..............t..t", 7: ".....cccc......t.t", 13: ".ttttttttttttttt.." });
const PEER = fr(CREEP, { 3: "..............k.k.", 4: "..............t.t.", 5: "..............t.t.", 6: "..............ttt.", 7: ".....cccc....tttt." }); // looks up
const STRETCH = [ // the neck drawn right up
  "..................",
  "............k.k...",
  "............t.t...",
  "............tttt..",
  "............ttttt.",
  "............tttt..",
  "............ttt...",
  ".....cccc...ttt...",
  "...ccffffcc.ttt...",
  "..cffccccffcttt...",
  "..cfcffffcfcttt...",
  "..cfcfccfcfcttt...",
  "..cffcfffcfcttt...",
  "tttttttttttttt....",
];
const KISS = fr(STRETCH, { 1: "..............k.k.", 2: ".............t.t..", 3: ".............tttt.", 4: "............ttttqq", 5: "............tttt.." });
const PROUD = fr(CREEP, { 2: "...............k.k", 3: "...............t.t", 4: "...............t.t", 5: "..........ttttttt.", 6: "...........tttttt.", 7: ".....cccc...tttt.." }); // head high, room for a crown behind the eyes
const SNAIL = [CREEP, CREEP2, PEER, STRETCH, KISS, PROUD];
const N = { CREEP: 0, CREEP2: 1, PEER: 2, STRETCH: 3, KISS: 4, PROUD: 5 };

// ---- art: the crown, and where it sits on each frame: [left column, top row]
const CROWN = ["y.y.y", "yyyyy", "yryry"];
const on = (at) => at.map(([x, y]) => stamp(blank(18, 14), CROWN, x, y));
const FROG_AT = [[6, 2], [6, 2], [6, 2], [7, 2], [5, 3], [5, 3]];
const SNAIL_AT = SNAIL.map(() => [9, 2]); // it wears it with its head high only

const ART = {
  frog: { frames: FROG, pal: FROG_PAL },
  snail: { frames: SNAIL, pal: SNAIL_PAL },
  frogCrown: { frames: on(FROG_AT), pal: PAL },
  snailCrown: { frames: on(SNAIL_AT), pal: PAL },
  crown: { frames: [CROWN], pal: PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "partlycloudy", "clear-night", "rainy", "pouring"], band: ["mild", "warm", "hot"], phase: ["dusk", "night"] };

// Where the crown is on actor a in frame f: its bottom centre on the stage.
const crownAt = (a, [x, y]) => ({ x: a.x + a.d * (2 * x + 5 - 18), y: a.y - 22 + 2 * y });

// n hops to x, each its own step (S.go, or $ on the way out).
async function hops(S, go, a, x, n, lift = 11, ms = 420) {
  const x0 = a.x;
  for (let i = 1; i <= n; i++) {
    await go(S.jump(a, x0 + ((x - x0) * i) / n, S.y, lift, F.LEAP, ms));
    S.pose(a, F.SIT);
    if (i < n) await go(S.wait(110));
  }
}
// The snail creeps to x, in short steps so the act can end between two.
async function creep(S, a, x) {
  while (Math.abs(x - a.x) > 0.5) await S.go(S.walk(a, S.leg, Math.abs(x - a.x) < 24 ? x : a.x + Math.sign(x - a.x) * 23, 40));
}

function play(run) {
  let frogs = [], snail = null;
  const leave = async (S) => { // the frog hops off the way it came, crown and all
    const [a, b] = frogs, gone = [];
    for (const o of [snail, b]) if (o) gone.push(S.fade(o, 1, 0, 700).then(() => { o.el.style.opacity = 0; }));
    if (a) {
      const x = S.X(0) - S.d * 40;
      gone.push(safe(() => hops(S, $, a, x, Math.max(1, Math.min(5, Math.round(Math.abs(x - a.x) / 45))), 12, 360)));
    }
    await Promise.all(gone);
  };
  return skit(run, { w: 180, h: 32, max: 340, speed: 40, cycle: 600, leave }, async (S) => {
    frogs = [];
    snail = null;
    const d = S.d;
    const frog = () => {
      const a = S.add(sprites().frog, "frog");
      a.crown = S.wear(a, sprites().frogCrown, "crown");
      frogs.push(a);
      return a;
    };
    const a = frog();
    await hops(S, S.go, a, S.X(0.52), 4);
    await S.go(S.wait(400));
    S.pose(a, F.SHUT); // it closes its eyes and waits
    await S.go(S.wait(1200));
    S.pose(a, F.PEEK);
    await S.go(S.wait(900));
    S.pose(a, F.SHUT);
    await S.go(S.wait(500));

    const s = S.add(sprites().snail, "snail", { n: 2 }), crown = S.wear(s, sprites().snailCrown, "crown");
    crown.style.visibility = "hidden";
    snail = s;
    S.place(s, S.X(1) + d * 26, S.y, -d);
    await creep(S, s, a.x + d * 34);
    S.pose(s, N.CREEP);
    await S.go(S.wait(500));
    S.pose(s, N.PEER);
    await S.go(S.wait(800));
    S.pose(s, N.STRETCH);
    await S.go(S.wait(650));
    S.pose(s, N.KISS);
    await S.go(S.slide(s, a.x + d * 29, 250)); // it leans in
    S.mark(s, "heart", { at: 12, up: 8 });
    await S.go(S.wait(1100));
    S.pose(s, N.CREEP);
    await S.go(S.slide(s, a.x + d * 44, 500)); // and draws back

    S.pose(a, F.SIT); // it opens its eyes, and looks at its hands: still a frog
    await S.go(S.wait(650));
    await S.go(S.hold([[a, [F.HANDS, F.HANDS2]]], 800, 400));
    await S.go(S.hold([[a, [F.HANDS, F.HANDS2]]], 800, 400));
    S.pose(a, F.SIT);
    await S.go(S.wait(700));

    // the crown hops over, onto a head held high
    S.pose(s, N.PROUD);
    await S.go(S.wait(500));
    const from = crownAt(a, FROG_AT[F.SIT]), to = crownAt(s, SNAIL_AT[N.PROUD]);
    a.crown.style.visibility = "hidden";
    await S.go(S.toss(sprites().crown, 0, from, to, 15, 650, { keep: true }).then((el) => {
      if (!el) return false;
      crown.style.visibility = "";
      el.remove();
      return true;
    }));
    await S.go(S.wait(1000));
    s.still = N.PROUD; // it glides, chin up
    S.pose(s, N.PROUD, d); // round, and on its way
    await creep(S, s, S.X(1) + d * 26);
    s.el.remove(); // it is past the end
    snail = null;
    await S.go(S.wait(500));

    if (S.rare) { // another one has been waiting at the other end
      S.pose(a, F.SHUT);
      await S.go(S.wait(500));
      const b = frog();
      S.place(b, S.X(0.84), S.y + b.h, -d);
      S.pose(b, F.SHUT, -d);
      await S.go(S.up(b, null, 600));
      await S.go(S.wait(1000));
      S.pose(a, F.SIT);
      S.pose(b, F.SIT);
      await S.go(S.wait(900));
      S.pose(a, F.SIT, -d);
      S.pose(b, F.SIT, d);
      await S.go(S.wait(1100));
      await Promise.all([hops(S, S.go, a, S.X(0) - d * 40, 4), hops(S, S.go, b, S.X(1) + d * 40, 2)]);
      return;
    }
    await hops(S, S.go, a, S.X(0) - d * 40, 4);
  });
}

defineSeason({
  id: "still-a-frog",
  name: "Still a frog",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "dusk", band: "mild" },
    actor: { name: "the frog", select: '[data-sf-actor="frog"]' },
  },
  internals: { WHEN, FROG, SNAIL, CROWN, F, N, ART, sprites },
});
