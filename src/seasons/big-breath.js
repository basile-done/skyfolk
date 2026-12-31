// big-breath: everyday show, on a windy or thundery day with no holiday: three pigs in three small houses; the wind takes the straw one, pig and all, and the brick one does not move
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: a house is 20 × 14 (roof 6 rows, walls 8), the wind from the left, a window with a pig left of the door
const HOUSE_PAL = { ...PAL, p: "#f7a8b8", q: "#d4607c", S: "#ea829a", i: "#3a2a2a", z: "#c4901f", Y: "#f8dc78", m: "#ecd0bc", t: "#5b6470" };
const ROOFS = {
  straw: [
    "........yz..........",
    ".....zyyYyzyy.......",
    "...yyYzyyyzYyyy.....",
    ".zyYyyzYyyyzyYyz....",
    "yYzyyYyzyYzyyzyYy...",
    "z.y.z.y.z.y.z.y.z...",
  ],
  sticks: [
    "......a.....b.......",
    ".......a...b........",
    "........aba.........",
    ".....bbbaaabbb......",
    "..bbaaabbbbbaaabb...",
    "baabbbaaaaaaabbbaab.",
  ],
  brick: [
    "............rr......",
    "......tttt..rr......",
    "....tttttttttt......",
    "..tttttttttttttt....",
    "tttttttttttttttttt..",
    "dddddddddddddddddd..",
  ],
};
const wall = (f) => Array.from({ length: 8 }, (_, y) => "." + Array.from({ length: 16 }, (_, x) => f(x, y)).join("") + "...");
const WALLS = {
  straw: wall((x, y) => ((x + (y >> 1)) % 3 ? (x % 5 ? "y" : "Y") : "z")),
  sticks: wall((x) => (x % 3 === 2 ? "a" : x % 3 ? "l" : "b")),
  brick: wall((x, y) => (y % 3 === 2 || (x + (y % 6 < 3 ? 0 : 3)) % 6 === 5 ? "m" : "r")),
};
// the window, 9 × 7, and who looks out of it
const EMPTY = Array(7).fill("iiiiiiiii");
const FACE = ["iqiiiiiqi", "iqqpppqqi", "ipkpppkpi", "ippSSSppi", "ipSkSkSpi", "iipSSSpii", "iiipppiii"];
const LOOK = fr(FACE, { 2: "ippkpppki", 3: "ipppSSSpi", 4: "ippSkSkSi", 5: "iippSSSpi" });
const UP = ["iqkpppkqi", "iqpSSSpqi", "ipSkSkSpi", "ippSSSppi", "ippppppppi".slice(1), "iipppppii", "iiipppiii"];
const PEEK = LOOK.map((r) => r.replace(/i/g, ".")); // the head out of the window, to see where it went
const SHUT = fr(FACE, { 2: "ikkpppkki" });
const house = (kind, face) => stamp(stamp([...ROOFS[kind], ...WALLS[kind]], face, 2, 6), ["aaaa", "abba", "abba", "abya", "abba", "abba"], 12, 8);
// arms and the cup go over the walls, [x, y, rows]
const HOOF_UP = [[0, 1, ["qq...", "pp...", "pp...", ".pp..", ".pp..", "..pp.", "..ppp"]]];
const HOOF_OUT = [[0, 7, ["qpp..", "qpppp", "...pp"]]];
const ARM = ["kkk", "qqq", "ppi", "ppi", "ppi", "ppi", "ppp"];
const GRIP = [[0, 3, ARM], [10, 3, mirror(ARM)]];
const CUP = [[8, 9, ["nnnn..", "uuuuuu", "uuuu.u", "uuuuu.", "puup.."]]];
const SIP = [[4, 8, ["nnnnn..", "uuuuuuu", "uuuuu.u", ".uuuuu.", "..pp..."]]];
const lean = (f, k) => f.map((r, y) => { const s = y < 6 ? k : y < 10 && k > 1 ? 1 : 0; return ".".repeat(s) + r.slice(0, r.length - s); });
const F = { IDLE: 0, LOOK: 1, UP: 2, WAVE: 3, HOLD: 5, CUP: 6, SIP: 7, EMPTY: 8, LEAN: 9, HOLDLEAN: 11 };
const framesOf = (kind) => {
  const set = (face, add = []) => add.reduce((f, [x, y, rows]) => stamp(f, rows, x, y), house(kind, face));
  const hold = set(UP, GRIP);
  return [set(FACE), stamp(set(EMPTY), PEEK, 4, 6), set(UP), set(FACE, HOOF_UP), set(FACE, HOOF_OUT), hold, set(FACE, CUP), set(SHUT, SIP), stamp(set(EMPTY), Array(5).fill("iiii"), 12, 9), lean(set(FACE), 1), lean(set(FACE), 2), lean(hold, 1)];
};

// a pig on the edge, 12 × 10, lower than the eaves, facing right: standing, a step, looking up, nodding
const STAND = [
  "............",
  "............",
  "......q..q..",
  "......qqqqq.",
  "q..pppppppp.",
  ".qppppppkpSS",
  "q.pppppppSSk",
  ".ppppppppSSS",
  "..pp...pp...",
  "..qq...qq...",
];
const PIG = [
  STAND,
  fr(STAND, { 8: "...pp.pp....", 9: "...qq.qq...." }),
  fr(STAND, { 0: ".........SkS", 1: "......q.pSSS", 2: "......qqpkpp", 3: "......qqpppp", 5: ".qppppppppp.", 6: "q.pppppppp..", 7: ".pppppppp..." }),
  fr(STAND, { 2: "............", 3: ".......q..q.", 4: "q..ppppqqqqq", 5: ".qpppppppppp", 6: "q.ppppppkpSS", 7: ".ppppppppSSk", 8: "..pp...ppSSS" }),
];
const P = { STAND: 0, WALK: 1, UP: 2, NOD: 3 };

const GUST = ["..hhhhhhhh...", "............h", "hhhhhhhhhhhh."];
const ART = {
  straw: { frames: framesOf("straw"), pal: HOUSE_PAL },
  sticks: { frames: framesOf("sticks"), pal: HOUSE_PAL },
  brick: { frames: framesOf("brick"), pal: HOUSE_PAL },
  pig: { frames: PIG, pal: HOUSE_PAL },
  gust: { frames: [GUST], pal: { h: "#86a9c6" }, ring: false },
  twig: { frames: [["...bb", ".aa..", "b...."]], pal: PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["windy", "windy-variant", "lightning", "lightning-rainy"], phase: ["dawn", "morning", "afternoon", "dusk"] };
const GAP = 64; // between the middles of two houses: a pig fits between their walls

// n things blow along the card, the way the act goes: the i-th from x(i), up(i) over the edge
function waft(S, sp, n, x, up) {
  for (let i = 0; i < n; i++) {
    const el = frameEl(sp, 0, 0, 0), y = Math.round(S.y - up(i));
    el.dataset[S.leg.c ? "sfTied" : "sfFixed"] = "";
    el.style.pointerEvents = "none";
    S.floor.appendChild(el);
    const at = (dx, opacity) => ({ transform: `translate(${Math.round(x(i) + S.d * dx)}px,${y}px) scaleX(${S.d})`, opacity });
    S.run.fx(el, [at(0, 0), { ...at(40, 0.9), offset: 0.2 }, { ...at(160, 0.9), offset: 0.8 }, at(200, 0)], { duration: 1500, delay: i * 260, fill: "both" })
      .finished.then(() => el.remove(), () => el.remove());
  }
}
// a few slow streaks of air
const gust = (S, n = 3) => waft(S, sprites().gust, n, (i) => S.X(0.5) - S.d * (150 - i * 22), (i) => 10 + ((i * 13 + 5) % 34));
const shake = (S, a, px, ms) => S.run.fx(a.el.sq, [0, 1, -1, 1, -1, 1, -1, 1, -1, 0].map((k) => ({ transform: `translateX(${k * px}px)` })), { duration: ms });
// one flight through the points [x, y, offset], in one step so nothing stops it in the air
function sail(S, a, pts, ms) {
  const [x, y] = pts[pts.length - 1];
  a.x = x;
  a.y = y;
  return S.move(a.el, pts.map(([px0, py0, offset]) => ({ ...S.at(a, px0, py0), offset })), ms);
}

// the pigs come out of the doors to beside their houses, look up and nod; the houses sink
async function goHome(S) {
  const here = (S.houses || []).filter((h) => !h.gone);
  const pigs = here.map((h) => {
    const p = S.add(sprites().pig, `pig-${h.kind}`, { n: 2, cycle: 240 });
    p.el.style.opacity = 0;
    S.place(p, h.a.x + S.d * 8, S.y, S.d); // at the door
    S.pose(h.a, F.EMPTY);
    return p;
  });
  await $(Promise.all(pigs.map((p, i) => {
    S.pose(p, -1, S.d);
    S.fade(p, 0, 1, 200);
    return S.slide(p, here[i].a.x + S.d * 30, 600);
  })));
  for (const [f, ms] of [[P.UP, 800], [P.NOD, 250], [P.STAND, 200], [P.NOD, 250], [P.STAND, 200]]) {
    for (const p of pigs) S.pose(p, f);
    await $(S.wait(ms));
  }
  await $(Promise.all(here.map((h) => S.down(h.a, 1100))));
  return pigs;
}

function play(run) {
  return skit(run, { w: 216, h: 46, leave: (S) => goHome(S) }, async (S) => {
    const mid = S.X(0.5) - S.d * 14; // room for a pig before the first house
    const sp = sprites(), made = [S.add(sp.brick, "brick"), S.add(sp.sticks, "sticks"), S.add(sp.straw, "straw")]; // the straw one last: it flies over the others
    const houses = made.map((a, i) => ({ kind: ["brick", "sticks", "straw"][i], a }));
    const [brick, sticks, straw] = houses.map((h) => h.a);
    S.houses = houses;
    await S.go(Promise.all(houses.map((h, i) => {
      S.place(h.a, mid + S.d * GAP * (1 - i), S.y + h.a.h);
      return S.slide(h.a, h.a.x, 1).then(() => S.up(h.a, null, 700));
    })));
    await S.go(S.wait(900));
    // the wind
    gust(S);
    await S.go(S.wait(700));
    shake(S, straw, 1, 1700);
    S.pose(straw, F.LEAN);
    await S.go(S.wait(500));
    gust(S);
    S.pose(sticks, F.LEAN);
    await S.go(S.wait(350));
    S.pose(sticks, F.IDLE);
    S.pose(straw, F.LEAN + 1);
    await S.go(S.wait(350));
    S.pose(sticks, F.LEAN);
    await S.go(S.wait(350));
    S.pose(sticks, F.IDLE);
    // off it goes, the pig waving
    const home = straw.x, far = S.X(1) + S.d * 40, high = S.y - 38;
    S.cycle(straw, F.WAVE, 2, 560);
    S.pose(sticks, F.LOOK);
    S.pose(brick, F.LOOK);
    gust(S, 4);
    houses[2].gone = true;
    await S.go(sail(S, straw, [[home, S.y, 0], [home + S.d * 6, high, 0.3], [far, high - 4, 1]], 3400));
    await S.go(S.wait(900));
    // the stick pig looks up at its own roof, and holds on
    S.pose(brick, F.IDLE);
    S.pose(sticks, F.UP);
    await S.go(S.wait(900));
    S.pose(sticks, F.HOLD);
    await S.go(S.wait(700));
    gust(S);
    waft(S, sp.twig, 4, () => sticks.x, (i) => 32 + ((i * 7) % 15)); // its roof loses a few twigs
    for (const f of [F.HOLDLEAN, F.HOLD, F.HOLDLEAN, F.HOLD, F.HOLDLEAN, F.HOLD]) {
      S.pose(sticks, f);
      await S.go(S.wait(300));
    }
    // the brick pig has a drink
    for (const [f, ms] of [[F.CUP, 800], [F.SIP, 900], [F.CUP, 450], [F.SIP, 700], [F.CUP, 700]]) {
      S.pose(brick, f);
      await S.go(S.wait(ms));
    }
    if (S.rare) { // back it comes to its old place, the pig still waving
      houses[2].gone = false;
      S.cycle(straw, F.WAVE, 2, 560);
      S.pose(sticks, F.LOOK);
      S.pose(brick, F.LOOK);
      await S.go(sail(S, straw, [[far, high - 4, 0], [home + S.d * 6, high, 0.75], [home, S.y, 1]], 3400));
      shake(S, straw, 1, 250);
      await S.go(S.wait(1400));
    }
    S.pose(brick, F.IDLE);
    const pigs = await goHome(S);
    await S.go(S.wait(300));
    await S.go(Promise.all(pigs.map((p) => S.off(p, S.d, 80))));
  });
}

defineSeason({
  id: "big-breath",
  name: "The big bad breath",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "windy", phase: "afternoon", band: "mild" },
    actor: { name: "the brick house", select: '[data-sf-actor="brick"]' },
  },
  internals: { WHEN, F, P, ART, PIG, sprites },
});
