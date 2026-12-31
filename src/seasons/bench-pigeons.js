// bench-pigeons: everyday show, on a dry morning or afternoon that is cold to warm, with no holiday: an old neighbour feeds the pigeons from a bench, and the pigeons make themselves at home
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, feet on the bottom row
const MAN_PAL = { ...PAL, c: "#5f7350", t: "#a4593a", p: "#47506b", m: "#e6c58e", z: "#b08a55" }; // cap, coat, trousers, paper bag
const HEAD = ["..cccc...", ".cccccccc", "..nssks..", "..nsssss.", "...snnn.."];
const BARE = [".........", "..ssss...", "..nssks..", "..nsssss.", "...snnn.."];
const BODY = ["..ttttt.", ".ttttttt", ".ttttttt", ".tttttt.", ".tttttt."];
const LEGS = [
  ["....pppp......", "...pp..pp.....", "..pp....pp....", "..aaa...aaa..."],
  ["....pppp......", "....pppp......", "...pp.pp......", "...aaa.aaa...."],
  ["....pppp......", ".....pp.......", ".....pp.......", ".....aaa......"],
  ["....pppp......", "....pppp......", "....pp.pp.....", "....aa..aaa..."],
];
const STICK = ["ll", ".l", ".l", ".l", ".l", ".l", ".l"];
const BAG = ["m.m", "mmm", "mzm", "mmm"];
const FLAT = ["mz", "mz", "mz"];
const man = (...parts) => parts.reduce((g, [rows, x, y]) => stamp(g, rows, x, y), blank(14, 14));
const walking = (head, load) => LEGS.map((l, i) => man([BODY, 3, 5 + (i % 2)], [head, 3, i % 2], [l, 0, 10], ...(load === "bag" ? [[BAG, 0, 8], [["s"], 3, 8]] : load === "flat" ? [[FLAT, 1, 7], [["s"], 3, 8]] : []), [["ttts"], 8, 7], [STICK, 11, 7]));
const sitting = (...more) => man([STICK, 0, 7], [BODY.slice(0, 4), 3, 5], [HEAD, 3, 0], [["pppppppp", ".......pp", ".......pp", ".......pp", ".......aaaa"], 3, 9], ...more);
const standing = (head, dx, dy, ...more) => man([STICK, 0, 7], [["tt"], 2, 7], [BODY, 3, 5], [head, 3 + dx, dy], [LEGS[0], 0, 10], ...more);
const MAN = [
  ...walking(HEAD, "bag"), // 0
  ...walking(HEAD), // 4
  ...walking(BARE), // 8
  ...walking(HEAD, "flat"), // 12
  sitting([BAG, 9, 6], [["ts"], 7, 8]), // 16
  sitting([["..s", "tt.", "t.."], 9, 4], [BAG, 9, 7]), // 17 throws
  sitting([["ts"], 8, 8]), // 18 without the bag
  standing(HEAD, 0, 0, [["ts"], 9, 7]), // 19
  standing(HEAD, 2, 1, [["ts"], 9, 8]), // 20 looks down
  man([STICK, 0, 7], [["ttttt..", "tttttttt", ".ttttttt", "....t..t"], 3, 7], [HEAD, 6, 4], [["t", "t", "s"], 12, 10], [["yl"], 12, 13], [LEGS[0], 0, 10]), // 21 stoops
  standing(HEAD, 0, 0, [["yy", "sy", "t.", "t."], 11, 3], [["tt"], 9, 7]), // 22 to the mouth
  standing(HEAD, 0, 0, [["s", "t", "t"], 11, 4], [["tt"], 9, 7]), // 23 chews
  standing(BARE, 1, 1, [["..cccc", "cccccc", "...s..", "..t...", ".t....", "t....."], 8, 0]), // 24 lifts the cap
  standing(HEAD, 0, 0, [FLAT, 10, 7], [["ts"], 8, 8]), // 25 folds the bag
  standing(BARE, 0, 0, [["ts"], 9, 7]), // 26 bareheaded
];
const M = { BAGW: 0, WALK: 4, BARE: 8, FLAT: 12, SIT: 16, THROW: 17, SITE: 18, STAND: 19, LOOK: 20, STOOP: 21, EAT: 22, CHEW: 23, LIFT: 24, FOLD: 25, BALD: 26 };

const BIRD_PAL = { ...PAL, h: "#a7b2c4", j: "#657086", e: "#35a37c", q: "#8b5fb5", f: "#e8707c", z: "#b08a55", m: "#e6c58e", c: "#5f7350", i: "#e8892b" };
const HD = [".hhh..", "hhkhh.", "hhhhni", "eee..."];
const TRUNK = [".....qqqe.", "...hhhhhhhhhh", ".hhjjjjjjhhhh", "jjjkjjkjhhhhh", "jj..kjjkhhhh", "......hhhhh"];
const FEET = [[".......f..f", "......ff.ff"], ["......f....f", ".....ff....ff"], [".......f..f", "......ff.ff"], ["........ff", ".......fff"]];
const bird = (...parts) => parts.reduce((g, [rows, x, y]) => stamp(g, rows, x, y), blank(16, 14));
const sits = (...more) => bird([TRUNK, 0, 6], [HD, 8, 2], [FEET[0], 0, 12], ...more);
const flies = (...more) => [
  bird([TRUNK, 0, 5], [HD, 8, 1], [["jj....", "jjj...", "hjjj..", "hhjjj.", ".hjjjj"], 2, 1], ...more),
  bird([TRUNK, 0, 5], [HD, 8, 1], [["jjjjjj", "hjjjj.", "hhjj..", "jj...."], 2, 8], ...more),
];
const PBAG = [[BAG, 12, 10]], CAP = [["..cccc", "cccccc"], 8, 1];
const BIRD = [
  ...[0, 1, 2, 3].map((i) => bird([TRUNK, 0, 6], [HD, 8 + [0, 2, 0, -1][i], 2], [["qe"], 8 + [0, 1, 0, 0][i], 6], [FEET[i], 0, 12])), // 0 walks, nodding
  bird([TRUNK, 0, 6], [["qqe.", ".eee"], 9, 8], [HD, 10, 9], [FEET[0], 0, 12]), // 4 pecks
  sits(), // 5
  bird([TRUNK, 0, 6], [HD, 7, 1], [["yy"], 13, 2], [["qe"], 8, 5], [FEET[0], 0, 12]), // 6 throws its head back
  sits(...PBAG), // 7
  bird([TRUNK, 0, 6], [HD, 7, 1], [["yl"], 13, 2], [["qe"], 8, 5], [FEET[0], 0, 12], ...PBAG), // 8
  ...flies(), // 9
  ...flies([["f.f"], 7, 11], [BAG, 7, 10]), // 11 off with the bag
  sits(CAP), // 13
  sits(CAP, [["zz", ".z", ".z", ".z", ".z", ".z", ".z", ".z"], 12, 6]), // 14 and a stick of its own
];
const P = { WALK: 0, PECK: 4, SIT: 5, TOSS: 6, BAG: 7, BAGTOSS: 8, FLY: 9, FLYBAG: 11, CAP: 13, STICK: 14 };

const BENCH = (() => {
  const g = grid(58, 12), [, H, V] = pen(g);
  for (const x of [3, 28, 53]) { V(x, 0, 11, "i"); V(x + 1, 0, 11, "i"); }
  H(1, 56, 1, "h"); H(1, 56, 2, "j"); H(1, 56, 4, "h"); H(1, 56, 5, "j");
  H(0, 57, 7, "h"); H(0, 57, 8, "j");
  return out(g);
})();
const ART = {
  man: { frames: MAN, pal: MAN_PAL },
  bird: { frames: BIRD, pal: BIRD_PAL },
  bench: { frames: [BENCH], pal: { h: "#6fae6a", j: "#3f7650", i: "#3a4048" } },
  bag: { frames: [BAG], pal: MAN_PAL },
  cap: { frames: [["..cccc..", "cccccccc"]], pal: MAN_PAL },
  crumb: { frames: [["yl", "ll"]], pal: PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "partlycloudy", "sunny", "windy-variant", "fog"], band: ["cold", "cool", "mild", "warm"], phase: ["morning", "afternoon"] };
const SEAT = 10; // px: the bench's seat over the edge

// Walks the neighbour to x, in the four frames from `from`.
const stroll = (S, a, from, x, speed = 45) => {
  const d = Math.sign(x - a.x) || a.d;
  S.pose(a, { from, n: 4, ms: 520 }, d);
  return S.slide(a, x, (Math.abs(x - a.x) / speed) * 1000);
};
const flyOff = (S, p, bag) => {
  p.here = false;
  const up = S.jump(p, p.x + S.d * 70, S.y - 44, 8, { from: bag ? P.FLYBAG : P.FLY, n: 2, ms: 220 }, 900);
  return Promise.all([up, S.wait(500).then((ok) => ok && S.fade(p, 1, 0, 400))]).then(([a, b]) => a && b);
};

// The weather went: the pigeons fly up, the neighbour folds the bag and goes, the bench sinks.
async function goHome(S) {
  const b = S.bits;
  if (!b) return;
  if (b.crumb) b.crumb.remove();
  const n = b.man;
  if (b.holder && n.here && !b.bare) { // the bag comes back to him first, from the pigeon that has it
    const h = b.holder;
    S.pose(h, P.SIT);
    S.pose(n, M.STAND, S.d);
    await $(S.toss(sprites().bag, 0, { x: h.x - S.d * 12, y: S.y - SEAT }, { x: n.x + S.d * 10, y: S.y - 10 }, 18, 450));
    b.holder = null;
    b.bag = true;
  }
  // the pigeon with the cap keeps it, and goes down with the bench
  const birds = Promise.all(b.birds.filter((p) => p.here && p !== b.capped).map((p) => $(flyOff(S, p, p === b.holder))));
  const neighbour = (async () => {
    if (!n.here) return;
    if (b.bag && !b.bare) {
      S.pose(n, M.FOLD, S.d);
      await $(S.wait(450));
    }
    await $(stroll(S, n, b.bare ? M.BARE : b.bag ? M.FLAT : M.WALK, S.X(0) - S.d * 20, 120));
  })();
  await Promise.all([birds, neighbour]);
  await Promise.all([b.bench, b.capped].filter(Boolean).map((a) => $(S.down(a, 350))));
}

function play(run) {
  return skit(run, { w: 230, h: 30, max: 360, leave: goHome }, async (S) => {
    const off = 96 + Math.max(0, S.wide - 250) / 2, B = S.X(off / S.wide), at = (o) => B + S.d * o;
    const bench = S.add(sprites().bench, "bench"), n = S.add(sprites().man, "neighbour");
    const birds = [0, 1, 2].map((i) => S.add(sprites().bird, "pigeon" + (i + 1)));
    const b = (S.bits = { bench, man: n, birds, bag: true, holder: null, capped: null, bare: false, crumb: null });
    for (const p of birds) S.place(p, S.X(1) + S.d * 30, S.y, -S.d);
    const go = (p, o) => { p.here = true; S.pose(p, { from: P.WALK, n: 4, ms: 420 }, -S.d); return S.slide(p, at(o), (Math.abs(at(o) - p.x) / 100) * 1000); };
    const hop = async (p, o) => {
      await S.go(S.jump(p, at(o), S.y - SEAT, 34, { from: P.FLY, n: 2, ms: 200 }, 650));
      S.pose(p, P.SIT, -S.d);
    };
    const shift = async (o) => { // he moves over, with a little lift off the seat
      S.run.fx(n.el.sq, [0, -4, 0, -3, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 600 });
      await S.go(S.slide(n, at(o), 600, "ease-in-out"));
    };

    await S.go(S.up(bench, off / S.wide, 700));
    n.here = true;
    await S.go(stroll(S, n, M.BAGW, at(12), 75));
    S.pose(n, M.SIT, S.d);
    await S.go(S.wait(300));
    // a crumb, and the first pigeon
    S.pose(n, M.THROW);
    b.crumb = await S.go(S.toss(sprites().crumb, 0, { x: at(24), y: S.y - 18 }, { x: at(64), y: S.y }, 20, 550, { keep: true }));
    S.floor.appendChild(b.crumb);
    S.pose(n, M.SIT);
    const [one, two, three] = birds;
    await S.go(go(one, 78));
    S.pose(one, P.PECK);
    await S.go(S.wait(400));
    b.crumb.remove();
    b.crumb = null;
    await S.go(S.wait(250));
    S.pose(one, P.SIT);
    // two more; the bench fills up and the neighbour makes room
    await S.go(Promise.all([go(two, 102), go(three, 132)]).then((r) => r.every(Boolean)));
    await hop(one, 40);
    await S.go(S.wait(300));
    await shift(-18);
    await S.go(go(two, 76));
    await hop(two, 12);
    await S.go(S.wait(300));
    await shift(-46);
    await S.go(go(three, 74));
    await hop(three, -18);
    await S.go(S.wait(400));
    // the third leans over to his lap and pulls the bag away
    S.pose(three, P.PECK);
    await S.go(S.slide(three, at(-26), 200));
    await S.go(S.wait(300));
    S.pose(n, M.SITE);
    S.pose(three, P.BAG);
    b.bag = false;
    b.holder = three;
    await S.go(S.slide(three, at(-18), 300));
    await S.go(S.wait(700));
    await S.go(stroll(S, n, M.WALK, at(-74), 55));
    S.pose(n, M.STAND, S.d);
    await S.go(S.wait(300));
    // and now it is the pigeon who feeds him
    S.pose(three, P.BAGTOSS);
    await S.go(S.wait(400));
    S.pose(three, P.BAG);
    b.crumb = await S.go(S.toss(sprites().crumb, 0, { x: at(-30), y: S.y - 30 }, { x: at(-58), y: S.y }, 16, 550, { keep: true }));
    S.floor.appendChild(b.crumb);
    S.pose(n, M.LOOK);
    await S.go(S.wait(900));
    S.pose(n, M.STOOP);
    b.crumb.remove();
    b.crumb = null;
    await S.go(S.wait(600));
    await S.go(S.hold([[n, [M.EAT, M.CHEW, M.EAT, M.CHEW]]], 1300, 320));
    S.pose(n, M.STAND);
    await S.go(S.wait(400));
    S.pose(n, M.LIFT);
    await S.go(S.wait(900));
    if (S.rare) { // this once the cap stays with a pigeon
      b.bare = true;
      b.capped = two;
      S.pose(n, M.BALD);
      await S.go(S.toss(sprites().cap, 0, { x: n.x + S.d * 8, y: S.y - 24 }, { x: two.x - S.d * 6, y: S.y - SEAT - 20 }, 22, 750).then((ok) => { S.pose(two, P.CAP); return ok; }));
      await S.go(S.wait(500));
      S.pose(two, P.STICK);
      await S.go(S.wait(500));
    } else {
      S.pose(n, M.STAND);
      await S.go(S.wait(300));
    }
    n.here = false; // he is on his way out, whatever the weather does
    await S.go(stroll(S, n, b.bare ? M.BARE : M.WALK, S.X(0) - S.d * 20, 75));
    if (S.rare) await S.go(S.wait(1600));
    await S.go(Promise.all([one, two, three].filter((p) => !(S.rare && p === two)).map((p, i) => S.wait(i * 200).then((ok) => ok && flyOff(S, p, p === three)))).then((r) => r.every(Boolean)));
    if (S.rare) { two.here = false; await S.go(Promise.all([S.down(two, 600), S.down(bench, 600)]).then((r) => r.every(Boolean))); }
    else await S.go(S.down(bench, 500));
  });
}

defineSeason({
  id: "bench-pigeons",
  name: "The pigeon bench",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "afternoon", band: "mild" },
    actor: { name: "the neighbour", select: '[data-sf-actor="neighbour"]' },
  },
  internals: { WHEN, MAN, M, BIRD, P, ART, sprites },
});
