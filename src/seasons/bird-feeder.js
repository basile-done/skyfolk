// bird-feeder: everyday show, on a freezing to cool day with no holiday: a squirrel struggles up to a bird feeder until the tit lets down a rope ladder
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art, facing right, feet on the bottom row
const SQ_PAL = { ...PAL, c: "#cc5a22", h: "#f09045", q: "#8a3512" };
const sq = (rows) => [...blank(18, 14 - rows.length), ...rows];
const RUN_A = sq([
  "..hhh.............",
  ".hhhhh.......q....",
  "hhhchhh......q..q.",
  "hhcccch.....cc.cc.",
  "hhcc.......ccccc..",
  "hhcc.......ccckcc.",
  ".hhcc.cccccccccwwk",
  ".hhcccccccccccwww.",
  "..hhcccccccccwww..",
  "...cccccwwwwwwc...",
  "..qcc.q......qcc..",
  ".qq...qq....qq..cc",
]);
const LEGS = { 12: "...qccq......ccq..", 13: "....qqcc....qqcc.." };
const RUN_B = fr(RUN_A, LEGS);
const STAND = sq([
  "...hhhh......q....",
  "..hhhhhh.....q..q.",
  ".hhhccchh...cc.cc.",
  "hhhcc.ch...ccccc..",
  "hhcc.......ccckcc.",
  "hhcc.......ccccwwk",
  "hhcc......cccwww..",
  ".hhcc....ccccwwcc.",
  ".hhcc...cccccwwcc.",
  "..hhcc.ccccqwww...",
  "..hhccccccqqqww...",
  "...hhcccccqqccw...",
  ".....cccccqqq.....",
  "..........cccccc..",
]);
const LOOKUP = fr(STAND, { 0: "...hhhh.....q..q..", 1: "..hhhhhh....cc.cck", 2: ".hhhccchh...ccccww", 3: "hhhcc.ch...cccckww", 4: "hhcc.......cccccw.", 5: "hhcc.......cccccw.", 6: "hhcc......ccccww.." });
const RUB = fr(STAND, { 6: "hhcc......cccwwwss", 7: ".hhcc....ccccccsss", 8: ".hhcc...cccccww...", 9: "..hhcc.ccccqwww..." });
const CLIMB = sq([ // hugging what it climbs, which is at columns 13 and 14
  "...........q..q...",
  "...........cc.cc..",
  "..........cccccc..",
  "..........ccckcc..",
  "..........ccccwwk.",
  "..hhh....ccccww...",
  ".hhhhh..cccccccccs",
  "hhhchh.ccccwwccccs",
  "hhcc...ccccww.....",
  "hhc...cccccww.....",
  "hhcc..ccccccww....",
  ".hhccccccqqcccccqq",
  "..hhhcccqqqccccccq",
  "....hhhh..........",
]);
const CLIMB_B = fr(CLIMB, { 6: ".hhhhh..ccccccc...", 7: "hhhchh.ccccww.....", 8: "hhcc...ccccwwccccs", 9: "hhc...cccccwwccccs", 11: ".hhccccccqqcc.....", 12: "..hhhcccqqqccccccq", 13: "....hhhh.....cccqq" });
const LEAP = sq([
  "..............q..q",
  ".............cc.cc",
  "............ccccc.",
  "............ccckcc",
  "..........cccccwwk",
  "hhh.....ccccccwwss",
  "hhhhh.cccccccwwcss",
  ".hhhhccccccwww....",
  "..hhhcccqwwww.....",
  "....qccqq.........",
  "..qqcc............",
  ".qq...............",
]);
const HANG = [
  "............ss.ss.",
  "............cc.cc.",
  "........q..qcc.cc.",
  "........cc.ccc.cc.",
  "........cccccccc..",
  "........ccckcccc..",
  "........cccccwwk..",
  ".........ccccww...",
  ".........cccwwc...",
  "....hh...cccwwc...",
  "..hhhhh..cccwwc...",
  ".hhhhhhhcccccc....",
  "hhhcc.hhhqq.qcc...",
  "hhh.....qq...qqc..",
];
const SWING = fr(HANG, { 9: "...hh...cccwwc....", 10: ".hhhhh.cccwwc.....", 11: "hhhhhhhcccccc.....", 12: "hhh..hhqqq.cc.....", 13: "......qq..cc......" });
const REACH = fr(HANG, { // one paw on the string, the other to the seeds
  0: "............ss....", 1: "............cc....", 2: "........q..qcc....", 3: "........cc.ccc....",
  7: ".........cccccccss", 8: ".........ccccccccs",
});
const FALLEN = sq([
  ".......q..q.......",
  ".......cc.cc......",
  "......cccccc......",
  "......cckcckc.....",
  "......cccccwwk..cc",
  ".......cccwww..ccq",
  "....ss.cccwwwcccq.",
  ".....sccccwwccq...",
  "......ccccwwcccccc",
  ".hhhhhcccccqqqqqqc",
  "hhhhhhhhhhhhhhhh..",
  "hhhcccccccccchhhh.",
]);
const SIT = sq([
  "..........q..q....",
  "..hhh.....cc.cc...",
  ".hhhhh...cccccc...",
  "hhhchhh..ccckccc..",
  "hhcc.....ccssscck.",
  "hhcc....ccsssssc..",
  "hhcc...cccssssswc.",
  ".hhcc.cccccssswss.",
  ".hhcccccccwwwccss.",
  "..hhccccqqqwwqq...",
  "...hhcccqqqqqccc..",
]);
const FULL_A = fr(RUN_A, { 7: ".hhcc.......ccsssk", 8: "..hhcccccccccsssss", 9: "..hhccccccccccsss.", 10: "...cccccwwwwwwww.." });
const FULL_B = fr(FULL_A, LEGS);
const SQUIRREL = [RUN_A, RUN_B, STAND, LOOKUP, RUB, CLIMB, CLIMB_B, LEAP, HANG, SWING, REACH, FALLEN, SIT, FULL_A, FULL_B];
const F = { STAND: 2, LOOKUP: 3, RUB: 4, CLIMB: 5, CLIMB_B: 6, LEAP: 7, HANG: 8, SWING: 9, REACH: 10, FALLEN: 11, SIT: 12, FULL: 13 };

// a blue tit
const TIT_PAL = { ...PAL, U: "#2457b8", u: "#4b92e8", y: "#ffd629" };
const SITS = [
  "..............",
  "......uuuu....",
  ".....uuuuuu...",
  ".....nnnnnn...",
  ".....UUUnkn...",
  ".....nnnnnnaa.",
  "...UUknnnkk...",
  "uuUUUUUyyyy...",
  ".uuUUUUyyyyy..",
  "....UUyyyyy...",
  "......yyyy....",
  "......a..a....",
];
const PECK = fr(SITS, { 1: "..............", 2: "..............", 3: "..............", 4: ".......uuu....", 5: "u....UUuuuuu..", 6: "uuUUUUUnnnnn..", 7: ".uuUUUUkkkkkk.", 8: "...UUUyynnnnaa", 9: "....yyyyyyk.aa" });
const WING = fr(SITS, { 0: "..U...........", 1: "..UU..uuuu....", 2: "..uUUuuuuuu...", 3: "..uUUUnnnnn...", 4: "...uUUkkkkkk..", 5: "....UUnnnnnaa.", 6: "...yyUnnnkk...", 7: "uuyyyyyyyyy...", 8: ".uuyyyyyyyyy.." });
const TIT = [SITS, WING, PECK];
const T_ = { SIT: 0, PECK: 2 }; // SITS and WING in turn: it flaps

// the feeder and its pole
const WOOD = { ...PAL, R: "#a8432c", S: "#7a2c1d", W: "#b98249", V: "#865426" };
const HOUSE = [
  "..............RRRR..............",
  "..........RRRRRRRRRRRR..........",
  "......RRRRRRRRRRRRRRRRRRRR......",
  "..RRRRRRRRRRRRRRRRRRRRRRRRRRRR..",
  "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
  ...Array(10).fill("...VV......................VV..."),
  "...VV.........yly.ly.......VV...",
  "...WWWWWWWWWWWWWWWWWWWWWWWWWW...",
  "...VVVVVVVVVVVVVVVVVVVVVVVVVV...",
];
const pole = (bend, sag) => Array.from({ length: 20 }, (_, i) => {
  if (i < sag) return "..........";
  const x = 6 - Math.round(bend * ((19 - i) / (19 - sag)) ** 2);
  return ".".repeat(x) + "WV" + ".".repeat(8 - x);
});
const POLE = [pole(0, 0), pole(3, 2)];
const LADDER = [6, 14, 22].map((n) => Array.from({ length: 22 }, (_, i) => (i >= n ? "........" : i % 4 === 1 ? ".llllll." : ".l....l.")));
const BALLOON = [[
  "..rrrr..",
  ".rwrrrr.",
  "rwrrrrrr",
  "rrrrrrrr",
  "rrrrrrrd",
  ".rrrrdd.",
  "..rrdd..",
  "...dd...",
  "...k....",
  "....k...",
]];
const ART = {
  squirrel: { frames: SQUIRREL, pal: SQ_PAL }, tit: { frames: TIT, pal: TIT_PAL }, house: { frames: [HOUSE], pal: WOOD },
  pole: { frames: POLE, pal: WOOD }, ladder: { frames: LADDER, pal: PAL }, balloon: { frames: BALLOON, pal: PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy", "fog", "windy"], band: ["freezing", "cold", "cool"], phase: ["dawn", "morning", "afternoon"] };

// px above the edge: the underside of the house, its floor
const UNDER = 40, FLOOR = 44;

// From where it is to x, h px above the edge, without steps.
const glide = (S, a, x, h, ms, easing) => {
  const from = S.at(a, a.x, a.y);
  a.x = x;
  a.y = S.y - h;
  return S.move(a.el, [from, S.at(a, x, a.y)], ms, easing);
};
// Solid at first, gone at the end.
const vanish = (S, a, ms) => S.move(a.el, [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], ms);
// The pole gives under the two of them, or springs back.
const bend = (S, on) => {
  const o = S.o, k = on ? 1 : -1;
  if (o.bent === on) return true;
  o.bent = on;
  S.pose(o.pole, on ? 1 : 0);
  return Promise.all([o.house, o.tit, o.sq].map((a) => glide(S, a, a.x - k * S.d * 6, S.y - a.y - k * 4, 260, "ease-out")));
};

// The squirrel goes, the bird flies off, the feeder sinks. Also when the
// weather goes, then from wherever they are; what is done is not done again.
async function goHome(S, step) {
  const d = S.d, o = S.o, { sq: s, tit: t, balloon: b, ladder: l } = o;
  o.ladder = null;
  await step(Promise.all([bend(S, false), l && S.fade(l, 1, 0, 200)]));
  o.sq = o.tit = o.balloon = null;
  const go = async () => {
    if (b) return Promise.all([S.fade(s, 1, 0), S.fade(b, 1, 0)]);
    if (s.y < S.y - 1) {
      if (!(await S.jump(s, s.x - d * (o.full ? 34 : 6), S.y, o.full ? 8 : 2, F.LEAP, 450))) return false;
      S.land(s);
    }
    if (o.full) s.carry = F.FULL;
    return S.off(s, -d, 130);
  };
  const fly = async () => {
    await S.wait(300);
    S.cycle(t, T_.SIT, 2, 180, -d);
    return Promise.all([glide(S, t, t.x - d * 90, 58, 1000, "ease-in"), vanish(S, t, 1000)]);
  };
  await step(Promise.all([s && go(), t && fly()]));
  await step(Promise.all([o.house, o.pole].map((a) => glide(S, a, a.x, S.y - a.y - 80, 500, "ease-in"))));
}

const play = (run) => skit(run, { w: 170, h: 62, max: 320, speed: 55, stand: F.STAND, leave: (S) => goHome(S, $) }, async (S) => {
  const { d } = S, fx = S.X(0.56), at = (dx) => fx + d * dx, A = sprites();
  const wait = (ms) => S.go(S.wait(ms)), to = (...a) => S.go(glide(S, ...a));
  const put = (sp, name, x, h, face = d) => {
    const a = S.add(sp, name);
    S.place(a, x, S.y - h, face);
    S.pose(a, 0, face);
    return a;
  };
  const o = S.o = { bent: false };
  o.pole = put(A.pole, "pole", at(0), -80);
  o.house = put(A.house, "feeder", at(0), UNDER - 80);
  const t = o.tit = put(A.tit, "tit", at(14), FLOOR - 80, -d);
  await S.go(Promise.all([[o.pole, 0], [o.house, UNDER], [t, FLOOR]].map(([a, h]) => glide(S, a, a.x, h, 900, "ease-out"))));
  const peck = async () => { for (const f of [T_.PECK, T_.SIT, T_.PECK, T_.SIT]) { S.pose(t, f); await wait(240); } };
  await peck();
  const s = o.sq = S.add(A.squirrel, "squirrel", { n: 2, cycle: 260 });
  const pose = (f, ms) => { S.pose(s, f, d); return wait(ms); };
  const climb = async (x, n, ms) => {
    for (let i = 1; i <= n; i++) { S.pose(s, i % 2 ? F.CLIMB : F.CLIMB_B, d); await to(s, x, i * 6, ms, "ease-out"); }
  };

  if (S.rare) { // by balloon: almost there, down under the feeder, and away on the other side
    const b = o.balloon = put(A.balloon, "balloon", s.x + d * 8, 40);
    let hand = d * 8; // the string is in the paw on this side
    const float = (x, h, ms, e = "ease-in-out") => S.go(Promise.all([glide(S, s, x, h, ms, e), glide(S, b, x + hand, h + 26, ms, e)]));
    S.place(s, s.x, S.y - 14, d);
    S.cycle(s, F.HANG, 2, 350, d);
    await float(at(-64), 34, 3200, "ease-out");
    S.pose(s, F.REACH, d);
    await float(at(-52), 34, 1000);
    S.pose(t, T_.PECK); // the bird takes one itself
    await wait(900);
    S.pose(s, F.HANG, d);
    await float(at(-8), 6, 1600);
    hand = -hand;
    S.place(s, at(8), s.y, -d);
    S.pose(s, F.HANG, -d);
    S.pose(t, T_.SIT, d);
    await float(at(52), 34, 1600);
    S.pose(s, F.REACH, -d);
    await wait(700);
    S.cycle(t, T_.SIT, 2, 420, d); // it waves
    const out = S.leg.x1 + d * 24;
    await float(out, 28, Math.abs(out - s.x) * 24, "ease-in");
    o.sq = o.balloon = null;
    S.pose(t, T_.SIT, d);
    await wait(800);
    return goHome(S, S.go);
  }

  const foot = at(-10); // where its paws meet the pole
  await S.go(S.walk(s, S.leg, foot - d * 6, 90));
  await pose(F.LOOKUP, 700);
  for (let i = 0; i < 3; i++) { await pose(F.RUB, 160); await pose(F.STAND, 160); }
  await climb(foot, 3, 280);
  await wait(400);
  await to(s, foot, 0, 1500, "ease-in"); // and slowly down again
  await wait(400);

  await S.go(S.walk(s, S.leg, at(-100), 140)); // back for a run-up
  await pose(F.STAND, 350);
  await S.go(S.walk(s, S.leg, at(-70), 150));
  await S.go(S.jump(s, at(-38), S.y - 38, 14, F.LEAP, 420));
  for (let i = 0; i < 5; i++) await pose(i % 2 ? F.SWING : F.HANG, i ? 280 : 600);
  await to(s, at(-48), 0, 420, "ease-in");
  S.land(s);
  await pose(F.FALLEN, 500);

  S.pose(t, T_.PECK); // the bird looks down at it
  await to(t, at(-16), FLOOR, 500);
  await wait(800);
  const l = o.ladder = put(A.ladder, "ladder", at(-29), 0);
  S.floor.appendChild(s.el); // it climbs in front of the ladder
  for (const f of [0, 1, 2]) { S.pose(l, f); await wait(200); }
  S.pose(t, T_.SIT);
  await to(t, at(14), FLOOR, 500);
  await pose(F.STAND, 500); // the ladder
  S.mark(s, "ask");
  await pose(F.LOOKUP, 800); // the bird
  await S.go(S.walk(s, S.leg, at(-39), 45));
  await climb(at(-39), 6, 250);
  await S.go(S.jump(s, at(-10), S.y - FLOOR, 8, F.LEAP, 380));
  o.full = true;
  S.pose(s, F.SIT, d);
  for (const f of [1, 0]) { S.pose(l, f); await wait(110); }
  o.ladder = null;
  await S.go(S.fade(l, 1, 0, 150));
  await S.go(bend(S, true));
  S.mark(s, "heart", { up: 3 });
  await peck();
  await wait(700);
  await goHome(S, S.go);
});

defineSeason({
  id: "bird-feeder",
  name: "The bird feeder",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "freezing" },
    actor: { name: "the squirrel", select: '[data-sf-actor="squirrel"]' },
  },
  internals: { F, ART },
});
