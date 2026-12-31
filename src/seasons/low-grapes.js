// low-grapes: everyday show, on a mild to hot, sunny or partly cloudy morning or afternoon with no holiday: grapes hang just above a fox's nose, it takes a long run-up, sails right over them and walks off as if it never wanted any
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the fox 22 × 14, facing right, feet on the bottom row, put together from parts
const FOX_PAL = { ...PAL, f: "#e8702a", F: "#b4481a", a: "#4a2618", q: "#ff6f8d" };
const foxFrame = (...parts) => {
  const g = blank(22, 14).map((r) => r.split(""));
  for (const [p, x, y] of parts) p.forEach((r, j) => [...r].forEach((c, i) => { if (c !== "." && x + i < 22) g[y + j][x + i] = c; }));
  return g.map((r) => r.join(""));
};
const TAIL = [".ww....", "wwwf...", "wwffF..", ".ffffF.", "..fffff", "....fff"];
const FLAT_TAIL = ["ww.....", "wwwffff", ".wfffff"];
const BODY = [".ffffffff..", "ffffffffffw", "fffffffffww", ".FfffffFww."];
const HEAD = [".f...f....", ".fa..fa...", ".fffffff..", "ffffffkff.", "fffffwwwwk", ".ffwwwww..", "..www....."];
const HEAD_UP = [".......kk.", "......ffw.", ".f...fffw.", ".faffffw..", ".fffkfww..", "ffffffw...", ".fffww....", "..www....."];
const LICK = [".......qqq", ...fr(HEAD_UP, { 0: ".......kqq" })]; // the tongue curls over the nose
const HEAD_DOWN = ["ffff.f..f.", "fffffaf.af", ".ffffffff.", ".wfffkff..", ".wwffff...", "..wwfff...", "..wwff....", "...kk....."]; // in mid-air, at the grapes below
const PROUD = fr(HEAD_UP, { 4: ".ffaafww.." });
const REACH_UP = [ // on its toes, the fore paws up in the air
  "................kk....", "...............fffw...", "..........f...ffffw...", "..........faffffww....", "..........fffkfww..aa.",
  "..........ffffffw.faa.", "..........fffffwffff..", ".ww.......ffffwwfff...", ".wwff.....ffffww......", ".wwfffff.ffffww.......",
  "...ffffffffffw........", ".....ffffF.fff........", "........aa..aa........", ".........aa..aa.......",
];
const LEGS = {
  stand: [".ff.....ff.", ".aa.....aa.", ".a.a....a.a"],
  apart: ["f..f...f..f", "a...a..a..a", "a....aa....a"],
  pass: ["..ff....ff.", "..aa....aa.", "..a......a."],
  other: [".f.f...f.f.", "..aa....aa.", "...aa....aa"],
  reach: [".ff.....ffff..", ".aa.......aaaa", ".a.a........."],
  rake: [".ff....ff..", ".aa...aa...", ".a.a.aa...."],
};
const DUST = ["l..l.", "..l..", "ll.l."];
const fox = (head, legs, hy = 2, o = {}) => foxFrame([TAIL, 0, o.tail || 4], [BODY, 5, 7], [head, 11, hy], [LEGS[legs], 5, 11], ...(o.dust ? [[DUST, 0, 11]] : []));
const FOX = [
  fox(HEAD, "apart"), fox(HEAD, "pass"), fox(HEAD, "other"), fox(HEAD, "pass"),
  fox(HEAD, "stand"),
  fox(HEAD_UP, "stand", 3),
  fox(LICK, "stand", 2),
  foxFrame([REACH_UP, 0, 0]),
  fox(HEAD, "reach", 4),
  fox(HEAD, "rake", 4, { dust: true, tail: 2 }),
  foxFrame([FLAT_TAIL, 0, 6], [BODY, 5, 6], [HEAD, 12, 3], [["..aff........ff..", ".aa............aa", "aa..............a"], 2, 10]),
  fox(PROUD, "apart", 1, { tail: 2 }), fox(PROUD, "pass", 1, { tail: 2 }),
  foxFrame([FLAT_TAIL, 0, 4], [BODY, 5, 4], [["..aff...ff", ".aa......aa", "aa........"], 2, 8], [HEAD_DOWN, 12, 5]),
];
const F = { WALK: 0, STAND: 4, UP: 5, LICK: 6, TOES: 7, REACH: 8, RAKE: 9, LEAP: 10, PROUD: 11, PEEK: 13 };

// the post with its vine arm (the bunch hangs under column 3), and the bunch
const POST = [
  "..ee....ee.......",
  "bbbbbbbbbbbbbbll.",
  "......ee...e.ebbl",
  "...........ee.bb.",
  "............e.lb.",
  ...Array(18).fill("..............lb."),
  "..............bb.",
  ".............ebbe",
  "............eebbe",
];
const BUNCH = [ // round berries, the dark between them
  "....a...", ".eeea...", "Pp.Pp.Pp", "pp.pp.pp", ".Pp.Pp..", ".pp.pp..", "...Pp...", "...pp...",
];
const GRAPE_PAL = { ...PAL, p: "#7b2d9e", P: "#c489e6" };
const ART = { fox: { frames: FOX, pal: FOX_PAL }, post: { frames: [POST], pal: PAL }, grapes: { frames: [BUNCH], pal: GRAPE_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["mild", "warm", "hot"], phase: ["morning", "afternoon"] };
const HANG = 34, HIGHEST = 58; // px over the edge: the bottom of the bunch, the top of the jump

const sinkAway = async (S) => { // the post goes back into the card, the bunch with it (a fallen one fades)
  const { post, bunch } = S.set;
  if (!post) return;
  const down = S.fallen ? S.fade(bunch, 1, 0, 600) : S.slideDown(bunch, post.h, 700);
  await Promise.all([S.down(post, 700), down]);
  S.fade(post, 0, 0, 1);
  S.fade(bunch, 0, 0, 1);
};

function play(run) {
  return skit(run, {
    w: 300, h: 70, max: 360, speed: 48, stand: F.STAND,
    async leave(S) { // the post sinks; a fox that is here strolls away, on if it has jumped, else back
      const { a } = S.set;
      await Promise.all([sinkAway(S), a ? $(S.off(a, S.over ? S.d : -S.d, 95)) : null]);
    },
  }, async (S) => {
    S.set = {};
    const d = S.d, at = (px) => S.X(0) + d * px, gx = Math.round(S.wide * 0.57), G = at(gx);
    const post = S.add(sprites().post, "post"), bunch = S.add(sprites().grapes, "grapes");
    const a = S.add(sprites().fox, "fox", { n: 4, cycle: 480 });
    S.slideDown = (b, px, ms) => { const y0 = b.y; b.y = y0 + px; return S.move(b.el, [S.at(b, b.x, y0), S.at(b, b.x, b.y)], ms, "ease-in"); };
    // long walks go in short pieces, so a turn of the weather is seen soon
    const stroll = async (x, speed = 48) => {
      while (Math.abs(x - a.x) > 0.5) await S.go(S.walk(a, S.leg, a.x + Math.sign(x - a.x) * Math.min(Math.abs(x - a.x), speed * 0.96), speed));
    };
    const show = async (f, ms) => { S.pose(a, f); await S.go(S.wait(ms)); };

    // the post grows out of the edge, the bunch with it
    const px = G + d * 10;
    S.place(post, px, S.y + post.h, d);
    S.place(bunch, G, S.y - HANG + post.h, d);
    S.pose(post, 0, d); // they have one frame each, not the fox's standing one
    S.pose(bunch, 0, d);
    S.set.post = post;
    S.set.bunch = bunch;
    await S.go(Promise.all([S.up(post, (px - S.X(0)) / (d * S.wide), 700), S.slideDown(bunch, -post.h, 700)]));

    S.set.a = a;
    await stroll(G - d * 16);
    await show(F.STAND, 500);
    await show(F.UP, 900); // grapes!
    await S.go(S.hold([[a, [F.LICK, F.UP]]], 1400, 280));
    await S.go(S.hold([[a, [F.TOES, F.UP]]], 1500, 500)); // up on its toes, not enough
    await show(F.TOES, 600);
    await show(F.UP, 700);
    await stroll(G - d * 140, 62); // a long way back
    await show(F.STAND, 0);
    S.pose(a, F.STAND, d);
    await S.go(S.wait(400));
    await S.go(S.hold([[a, [F.REACH, F.RAKE]]], 1400, 230)); // it scrapes
    a.cycle = 240;
    await S.go(S.walk(a, S.leg, G - d * 84, 170)); // the run-up
    S.over = true;
    const glance = async () => { await S.wait(380); S.pose(a, F.PEEK); await S.wait(420); S.pose(a, F.LEAP); }; // there they are, down there
    await S.go(Promise.all([S.jump(a, G + d * 100, S.y, HIGHEST, F.LEAP, 1150), glance()]));
    S.land(a);
    await S.go(S.wait(800)); // not a look back
    a.cycle = 560;
    a.carry = F.PROUD;
    a.still = null;
    await show(F.PROUD, 700);
    const gone = (async () => S.off(a, d, 40))();
    if (S.rare) { // and now the bunch drops by itself
      await S.go(S.wait(500));
      S.fallen = true;
      const top = bunch.y, k = (y, offset, easing) => ({ ...S.at(bunch, G, y), offset, easing });
      bunch.y = S.y;
      await S.go(S.move(bunch.el, [k(top, 0, "ease-in"), k(S.y, 0.55, "ease-out"), k(S.y - 9, 0.77, "ease-in"), k(S.y, 1)], 800));
    }
    await S.go(gone);
    await S.go(sinkAway(S).then(() => true));
  });
}

defineSeason({
  id: "low-grapes",
  name: "The fox and the low grapes",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "warm" },
    actor: { name: "the fox", select: '[data-sf-actor="fox"]' },
  },
  internals: { WHEN, FOX, POST, BUNCH, F, ART, sprites, HANG },
});
