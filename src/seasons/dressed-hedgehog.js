// dressed-hedgehog: everyday show, on a cool or mild dry dusk or night with no holiday: a hedgehog walks through leaves and comes out wearing them, then a cherry, then a sock, and has no idea
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the hedgehog 22 × 14, facing right, feet on the bottom row (the two clear rows on top are for what it picks up)
const HOG_PAL = { ...PAL, h: "#6a4a2a", i: "#4a3220", t: "#c9a477", f: "#e8c39a" }; // spines, their shade, their tips, the face
const SIDE = [ // nose down, busy
  "......................",
  "......................",
  "......t..t..t.........",
  "...t..th.th.th.t......",
  "....hhhhthhhthhh.t....",
  ".t.hhthhhhthhhhhh.....",
  "..hhhhhthhhhthhhhff...",
  ".thhthhhhthhhhhffff...",
  "..hhhhthhhhthhffffkf..",
  ".hihhhhhhhhhhfffffff..",
  "..iiiiiiiiiffffffffff.",
  "....ffffffffffff..ffkk",
  ".....bb.....bb.....kk.",
  "....bb.....bb.........",
];
const step = (a, b) => fr(SIDE, { 12: a, 13: b });
const RAISED = { // the head up, sniffing
  6: "..hhhhhthhhhthhhh.....",
  7: ".thhthhhhthhhhhffffkk.",
  8: "..hhhhthhhhthhfffffkk.",
  9: ".hihhhhhhhhhhffkffff..",
  10: "..iiiiiiiiifffffff....",
  11: "....ffffffffffff......",
  12: ".....bb.....bb........",
};
const HOG = [
  SIDE,
  step(".....bb.....bb.....kk.", ".....bb.....bb........"),
  step("......bb...bb......kk.", ".......bb....bb......."),
  step(".....bb.....bb.....kk.", "......bb.....bb......."),
  fr(SIDE, RAISED), // sniff
  fr(SIDE, { ...RAISED, 6: "..hhhhhthhhhthhhh.fkk.", 7: ".thhthhhhthhhhhffffkk.", 8: "..hhhhthhhhthhffffff..", 9: ".hihhhhhhhhhhffkfff..." }), // higher
  fr(SIDE, { // it looks at you: the face turned to the front, two eyes and the nose
    5: ".t.hhthhhhthhhbhhhhb..",
    6: "..hhhhhthhhhtbfbffbfb.",
    7: ".thhthhhhthhhffffffff.",
    8: "..hhhhthhhhthfkffffkf.",
    9: ".hihhhhhhhhhhfffkkfff.",
    10: "..iiiiiiiiifffffkkff..",
    11: "....ffffffffffffff....",
    12: ".....bb.....bb........",
  }),
];
const F = { WALK: 0, SNIFF: 4, UP: 5, LOOK: 6 };
// ---- what it picks up
const LEAF = [ // one shape, three colours
  "...qq",
  ".qqqq",
  "qqqq.",
  "a.q..",
];
const LEAVES = { ...PAL, q: "#e8872a" };
const CHERRY = [
  "...e.",
  "..e..",
  ".rr..",
  "rnrr.",
  "rrrr.",
  ".rr..",
];
const FRIEND = [ // the other sock, 16 × 12, on its way like a caterpillar: flat, the heel drawn up half way, all the way, craning up
  [
    "................",
    "................",
    ".uvuvuvu........",
    ".uvuvuvu........",
    "..rrrrr.........",
    "..rrnkr.........",
    "..rrnkr.........",
    "..wwwww.........",
    ".uuwrrww........",
    "uuuurrwwrrwwuuu.",
    "uuuurrwwrrwwuuuu",
    ".uuurrwwrrwwuuu.",
  ],
  [
    "................",
    "................",
    "....uvuvuvu.....",
    "....uvuvuvu.....",
    ".....rrrrr......",
    ".....rrnkr......",
    ".....rrnkr......",
    ".....wwwwwrr....",
    "....uuwrrwwrr...",
    "...uuuurrwwruuu.",
    "...uuuurr..wuuuu",
    "....uuur....uuu.",
  ],
  [
    "................",
    ".......uvuvuvu..",
    ".......uvuvuvu..",
    "........rrrrr...",
    "........rrnkr...",
    "........rrnkrr..",
    "........wwwwwwr.",
    ".......uwrrwwrrw",
    ".......uurr.wwrr",
    "......uuuu..uuuu",
    "......uuuu..uuuu",
    "......uuu...uuu.",
  ],
  [
    "uvuvuvu.........",
    "uvuvuvu.........",
    ".rrrrr..........",
    ".rrrnkr.........",
    ".rrrnnr.........",
    "..wwwww.........",
    "..rrrrr......uu.",
    "..rrrrr.....uuuu",
    ".uuwwwww...wuuuu",
    "uuuurrwwrrwwuuu.",
    "uuuurrwwrrww....",
    ".uuurrwwrr......",
  ],
];
const CRANE = 3;
const SOCK = FRIEND[0].slice(2).map((r) => r.replace("nk", "rr")); // the one lying there: the same, only nobody in it
const DRAPE = [ // slung over its back: the cuff behind, the leg along the spines, the heel at the bend, the foot down its side
  "uu.........",
  "vvrrwwrruu.",
  "uurrwwrruuu",
  "vvrrwwwwuu.",
  "uu...rrrr..",
  ".....wwww..",
  ".....uuuuu.",
  "......uuu..",
];
const HEAP = [
  "........yy..........",
  ".....qq.qyy..rr.....",
  "....qqqbbq..rrr.....",
  "..yy.qbbqqqyyrbqq...",
  ".yyybbqrrqyybbqqqy..",
  "qqybrrrbqqbbrryyqyy.",
  "qbbrrqqbyyyqrrbbqqbb",
];
const ART = {
  hog: { frames: HOG, pal: HOG_PAL },
  orange: { frames: [LEAF], pal: LEAVES },
  yellow: { frames: [LEAF], pal: { ...LEAVES, q: "#f2c443" } },
  green: { frames: [LEAF], pal: { ...LEAVES, q: "#8fb33a" } },
  cherry: { frames: [CHERRY], pal: PAL },
  sock: { frames: [SOCK], pal: PAL },
  drape: { frames: [DRAPE], pal: PAL },
  heap: { frames: [HEAP], pal: LEAVES },
  friend: { frames: FRIEND, pal: PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy", "cloudy", "windy", "windy-variant"], band: ["cool", "mild"], phase: ["dusk", "night"] };

// Where things lie, from 0 (the end it comes from) to 1; where it stops to look.
const AT = { heap: 0.24, cherry: 0.45, sock: 0.62, stop: 0.78 };
// Where each thing sticks: its top left corner on the hedgehog's picture, art px.
const STUCK = { orange: [-2, 2], yellow: [2, -1], green: [9, -2], cherry: [14, 0], sock: [2, -1], drape: [1, 3] };

// Something lying on the edge at u, mirrored when the act goes the other way.
function lay(S, name, u) {
  const sp = sprites()[name], x = S.X(u);
  S.floor.insertAdjacentHTML("beforeend", imgHtml(sp, x - sp.w / 2, S.y - sp.h + 2, { attrs: `data-thing="${name}"`, style: S.d < 0 ? "transform:scaleX(-1)" : "" }));
  const thing = { el: S.floor.lastElementChild, sp, x, name };
  S.fade(thing, 0, 1, 500);
  return thing;
}
// name sticks to the hedgehog at its place, and goes where it goes.
function stick(a, name) {
  const sp = sprites()[name], [x, y] = STUCK[name];
  a.el.fl.insertAdjacentHTML("beforeend", imgHtml(sp, x * 2, y * 2, { attrs: `data-stuck="${name}"` }));
  return a.el.fl.lastElementChild;
}
// It hops to its place from dx, dy beside it.
const hop = (S, img, dx, dy, delay = 0) => S.run.fx(img, [{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx / 2}px,${dy / 2 - 10}px)`, offset: 0.5 }, { transform: "translate(0px,0px)" }], { duration: 420, delay, fill: "backwards" }).finished;
// The thing lying there is caught on the spines: it goes up from where it lies to where it sticks.
function catchUp(S, a, thing, as = thing.name) {
  const img = stick(a, thing.name), [x, y] = STUCK[thing.name];
  const dx = S.d * (thing.x - a.x) + a.w / 2 - thing.sp.w / 2 - x * 2, dy = a.h - thing.sp.h - y * 2;
  thing.el.remove();
  hop(S, img, dx, dy).then(() => {
      if (as === thing.name) return;
      // the sock flops over its back
      const on = stick(a, as);
      S.run.fx(on, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
      S.run.fx(img, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" }).finished.then(() => img.remove(), () => {});
    }, () => {});
}
// The other sock inches from where it is to x1: the heel draws up to the toe, then the toe goes on. out: on its way out, whatever the weather.
async function inch(S, b, x1, out = false) {
  const d = Math.sign(x1 - b.x);
  while ((out || skitFits(S.run)) && (x1 - b.x) * d > 1) {
    const step = Math.min(12, (x1 - b.x) * d) * d / 2;
    for (const [f, dx] of [[1, 0], [2, 0], [1, step], [0, step]]) {
      S.pose(b, f, S.d);
      S.place(b, b.x + dx, b.y);
      if (!(await S.wait(75))) return false;
    }
  }
  return true;
}

function play(run) {
  return skit(run, { w: 200, h: 30, max: 360, speed: 30, leave: shuffleOff }, async (S) => {
    const a = S.add(sprites().hog, "hedgehog", { n: 4, cycle: 440 });
    const friend = S.rare ? S.add(sprites().friend, "sock", { n: 3, cycle: 400 }) : null;
    const heap = lay(S, "heap", AT.heap), cherry = lay(S, "cherry", AT.cherry), sock = lay(S, "sock", AT.sock);
    S.hog = a;
    S.friend = friend;
    S.things = [heap, cherry, sock];
    const to = (x) => S.go(S.walk(a, S.leg, x));
    await S.go(S.wait(500));
    await to(heap.x - S.d * 34);
    await to(heap.x - S.d * 8); // into the leaves
    S.run.fx(heap.el, [["1 1", 0], ["1.1 1.3", 0.35], ["1.1 1.25", 0.7], ["1 1", 1]].map(([scale, offset]) => ({ scale, transformOrigin: "50% 100%", offset })), { duration: 1100 });
    await to(heap.x + S.d * 4);
    ["orange", "yellow", "green"].forEach((n, i) => hop(S, stick(a, n), 16 - STUCK[n][0] * 2, 18 - STUCK[n][1] * 2, i * 90)); // up out of the leaves
    await to(heap.x + S.d * 36);
    await to(cherry.x + S.d * 2);
    catchUp(S, a, cherry);
    await to(sock.x - S.d * 20);
    catchUp(S, a, sock, "drape");
    const follow = friend && inch(S, friend, S.X(AT.stop) - S.d * (a.w / 2 + friend.w / 2 + 12));
    await to(S.X(AT.stop));
    await S.go(S.wait(700));
    S.pose(a, F.LOOK); // it looks at you, and knows nothing
    await S.go(S.wait(1400));
    await S.go(S.hold([[a, [F.SNIFF, F.UP]]], 1100, 220));
    S.pose(a, F.SNIFF);
    await S.go(S.wait(300));
    S.pose(a, F.WALK);
    if (friend) {
      await S.go(follow);
      await S.go(S.wait(300));
      S.pose(friend, CRANE, S.d); // it looks up at the sock on its back
      await S.go(S.wait(1400));
      await S.go(Promise.all([S.off(a, S.d), S.wait(900).then(() => inch(S, friend, past(S, friend), true))]));
    } else await S.go(S.off(a, S.d));
    await S.go(S.fade(heap, 1, 0, 500));
  });
}
// Just beyond the end it is going to.
const past = (S, a) => S.leg.x1 + S.d * (a.w / 2 + 4);
// The weather turns: it still catches what it has just reached, the rest fades, and it shuffles off, still dressed.
async function shuffleOff(S) {
  for (const t of S.things || []) {
    if (!t.el.isConnected) continue;
    if (t.name !== "heap" && Math.abs(t.x - S.hog.x) < 24) catchUp(S, S.hog, t, t.name === "sock" ? "drape" : t.name);
    else $(S.fade(t, 1, 0, 500));
  }
  const all = [S.hog, S.friend].filter((a) => a && (a.x - S.leg.x0) * S.d > -a.w / 2);
  const speed = Math.max(50, ...all.map((a) => Math.abs(past(S, a) - a.x) / 2.4)); // one pace, so nobody runs into the other
  await $(Promise.all(all.map((a) => S.walk(a, S.leg, past(S, a), speed))));
}

defineSeason({
  id: "dressed-hedgehog",
  name: "The overdressed hedgehog",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "dusk", band: "mild" },
    actor: { name: "the hedgehog", select: '[data-sf-actor="hedgehog"]' },
  },
  internals: { WHEN, HOG, FRIEND, SOCK, F, AT, STUCK, ART, sprites },
});
