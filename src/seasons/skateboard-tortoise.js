// skateboard-tortoise: everyday show, on a warm or hot, sunny or partly cloudy day with no holiday: a tortoise plods up to a skateboard, thinks about it for a very long time, climbs on and is suddenly quite fast
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the tortoise 26 × 14, facing right, feet on the bottom row
const TORT_PAL = { ...PAL, H: "#8b5a2b", D: "#573416", L: "#c28f4e", G: "#9cc75f", F: "#5d8a38" }; // shell, its seams, its light top, skin, wrinkles and far legs
const SHELL = [
  "......LLLLL.......",
  "....LLHHDHHLL.....",
  "...LHHHDHHHDHL....",
  "..LHDDDHHHHHDDH...",
  "..HHHHDHHHHHDHHH..",
  ".HHHHHHDDDDDHHHHH.",
  ".HHHHHDHHHHHDHHHH.",
  "LLLLLLLLLLLLLLLLLL",
  "G.DDDDDDDDDDDDDD..",
];
// eye: 0 open, 1 half shut, 2 shut
const HEAD = (eye) => [
  "..GGGG.",
  ".GG" + ["nk", "FF", "GG"][eye] + "G.",
  ".GG" + ["nk", "nk", "FF"][eye] + "GG",
  ".GGGGGG",
  ".GGGFF.",
];
const NECK = ["GFGF", "GFGF", "GFGF"];
const LEGS = [ // two rows of legs, the far pair darker
  ["....GGG.FF....FF.GGG......", "....GGGGFFF...FFFGGGG....."],
  [".....FGGG......GGGFF......", "....FFFGGGG....GGGGFFF...."],
  ["....FF..GGG..GGG..FF......", "....FFF.GGGG.GGGG.FFF....."],
  ["......GGGFF...FFGGG.......", "......GGGGFFF.FFFGGGG....."],
];
// The whole tortoise: legs, then the head on its neck at (hx, hy), in a 26 × 14 grid.
function tortoise(o = {}) {
  const g = blank(26, 14);
  let r = stamp(g, SHELL, 1, 4);
  r = stamp(r, LEGS[o.legs || 0], 0, 12);
  const hx = o.hx != null ? o.hx : 17, hy = o.hy != null ? o.hy : 5;
  r = stamp(r, NECK, 16, hy + 4 > 10 ? 9 : hy + 4);
  if (hy < 5) r = stamp(r, NECK, 16, 8);
  return stamp(r, HEAD(o.eye || 0), hx, hy);
}
// Front feet up: the body tipped up at the front, the hind feet where they were.
function tipped(rows) {
  const g = rows.map((r) => [...r].map(() => "."));
  rows.forEach((r, y) => [...r].forEach((c, x) => {
    const to = y - Math.max(0, Math.min(3, Math.round((x - 7) / 3)));
    if (c !== "." && to >= 0) g[to][x] = c;
  }));
  return g.map((r) => r.join(""));
}
// One front leg up and forward, its foot flat on whatever stands three rows high.
const ONE_UP = (() => {
  const r = tortoise({ hy: 2 }).map((row, y) => (y >= 12 ? row.slice(0, 14) + "............" : row));
  return stamp(r, ["..........GGG", "......GGGGGGG", "...GGGGGG....", "GGGGG........", "GGG.........."], 13, 9 - 1);
})();
// Stretched out for speed: the head low and far forward.
const FAST = (() => {
  let r = stamp(blank(26, 14), SHELL, 1, 4);
  r = stamp(r, ["..GGG.......", "..FGGGFF....", ".....FFGGG.."], 1, 11);
  r = stamp(r, ["..GGG....", ".GGGFF...", ".....GGGF"], 12, 11);
  r = stamp(r, ["GFGFGFG", "FGFGFGF", "GFGFGFG"], 17, 7);
  return stamp(r, ["..GGG.", ".GGnkG", "GGGGGG", ".GGGG."], 20, 6);
})();
// Braking: on the board (three rows up), one hind foot down on the edge behind it.
const BRAKE = (() => {
  const up = tortoise().slice(3).concat(blank(26, 3));
  const r = up.map((row, y) => (y === 9 || y === 10 ? "........" + row.slice(8) : row));
  return stamp(r, ["....GGG", "...GGG.", "..GGG..", ".GGG...", "GGGG..."], 0, 9);
})();
const TORT = [
  tortoise({ legs: 0 }), tortoise({ legs: 1 }), tortoise({ legs: 2 }), tortoise({ legs: 3 }),
  tortoise(), tortoise({ eye: 1 }), tortoise({ eye: 2 }), ONE_UP, stamp(tipped(tortoise({ hy: 4 })), [".GGGG.", "GGGGGG"], 17, 9), FAST, BRAKE,
];
const F = { STAND: 4, HALF: 5, SHUT: 6, ONE: 7, TWO: 8, FAST: 9, BRAKE: 10 };
// ---- the board, 18 × 4: a plain deck with turned up ends, two wheels that turn
const WHEELS = [["nkk", "kkk"], ["kkn", "kkk"], ["kkk", "kkn"], ["kkk", "nkk"]];
const BOARD = WHEELS.map((w) => stamp(stamp(["r................r", "rrrrrrrrrrrrrrrrrr", "..................", ".................."], w, 2, 2), w, 13, 2));
const DUST = [
  ["..........", "..........", "......yy..", "....y.yyy.", "....yyyyyy", ".....ww.w."],
  ["...yyy....", ".y.yyyy.y.", "yyyyywyyyy", "yywyyyywyy", ".wyywwyyw.", "..ww..ww.."],
  [".yy....y..", "yyyy..yyy.", ".ww....w..", "...yy...y.", "y.yyyy.yyy", "...ww...w."],
];
const ART = { tortoise: { frames: TORT, pal: TORT_PAL }, board: { frames: BOARD, pal: PAL }, dust: { frames: DUST, pal: { w: "#94703f", y: "#c39c62" }, ring: false } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["warm", "hot"], phase: ["morning", "afternoon", "dusk"] };
const DECK = 6; // px from the edge to the top of the deck
const AHEAD = 2; // px the board's middle is ahead of the tortoise on it

function play(run) {
  let A = null; // what leave needs: the two, and how things stand
  const leave = async (S) => {
    const { a, board, st } = A, d = S.d;
    if (Math.abs(a.x - S.X(0.5)) > (S.wide + a.w) / 2) return; // it is out already, and stays out
    if (st.on) {
      S.pose(board, 0, d);
      S.pose(a, F.BRAKE, d); // the foot comes down, the body stays where it is
      S.place(a, a.x, S.y);
      const x = st.rolling * 14;
      await $(Promise.all([S.slide(a, a.x + x, 700, "ease-out"), S.slide(board, board.x + x, 700, "ease-out")]));
      await $(S.wait(200));
      S.pose(a, F.STAND, d);
      S.place(a, a.x, S.y - DECK);
      const x0 = a.x, x1 = a.x - d * 36; // down off the back of the board
      a.x = x1;
      a.y = S.y;
      await $(S.move(a.el, [S.at(a, x0, S.y - DECK), S.at(a, x0 - d * 22, S.y - DECK - 3), S.at(a, x1, S.y)], 600));
    }
    S.pose(a, { from: 0, n: 4, ms: 800 }, -d);
    S.slide(a, a.x - d * 60, 1800);
    await $(S.wait(900));
  };
  return skit(run, { w: 180, h: 36, stand: F.STAND, leave }, async (S) => {
    const d = S.d, bx = S.X(0) + d * Math.min(170, S.wide * 0.5);
    const board = S.add(sprites().board, "skateboard");
    const a = S.add(sprites().tortoise, "tortoise");
    const st = { on: false, rolling: 0 };
    A = { a, board, st };
    S.place(board, bx, S.y, d);
    S.pose(board, 0, d);
    const puffAt = (x) => { // a puff of dust that fades within a second
      const p = S.add(sprites().dust, "dust");
      S.place(p, x, S.y, d);
      S.pose(p, { from: 0, n: 3, ms: 1000 }, d);
      return S.move(p.el, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], 990);
    };
    // Both, a long way at an even pace, in short steps so that the act can leave in between.
    const go = async (list, x1, ms) => {
      const n = Math.ceil(ms / 600), from = list.map(([b]) => b.x);
      for (let i = 1; i <= n; i++) await S.go(Promise.all(list.map(([b, off], k) => S.slide(b, from[k] + ((x1 + off - from[k]) * i) / n, ms / n))));
    };
    await S.go(S.fade(board, 0, 1, 500));
    const stop = bx - d * 50; // its nose just short of the board
    S.pose(a, { from: 0, n: 4, ms: 1200 }, d);
    await go([[a, 0]], stop, (Math.abs(stop - a.x) / 24) * 1000);
    S.pose(a, F.STAND, d);
    await S.go(S.wait(1200)); // it looks at it
    S.pose(a, F.HALF);
    await S.go(S.wait(250));
    S.pose(a, F.SHUT); // one slow blink
    await S.go(S.wait(700));
    S.pose(a, F.HALF);
    await S.go(S.wait(250));
    S.pose(a, F.STAND);
    await S.go(S.wait(1200));
    S.pose(a, { from: 0, n: 4, ms: 1200 }, d); // one small step
    await S.go(S.slide(a, bx - d * 34, 700));
    S.pose(a, F.ONE); // one foreleg on it
    await S.go(S.wait(900));
    S.pose(a, F.TWO); // then the other
    await S.go(S.slide(a, bx - d * 24, 350));
    await S.go(S.wait(600));
    const x0 = a.x, x1 = bx - d * AHEAD;
    st.on = true;
    a.x = x1;
    a.y = S.y - DECK;
    S.pose(a, F.STAND);
    await S.go(S.move(a.el, [S.at(a, x0, S.y), S.at(a, x0 + d * 6, S.y - DECK - 4), S.at(a, x1, S.y - DECK)], 800)); // and is on it
    await S.go(S.wait(1100));
    // suddenly quite fast
    S.pose(a, F.FAST);
    S.pose(board, { from: 0, n: 4, ms: 160 }, d);
    puffAt(bx - d * 26);
    const out = S.X(1) + d * (a.w / 2 + 8), ms = Math.max(800, Math.abs(out - bx) * 3);
    // and three more along the way, each where it has just been: [part of the time, part of the way]
    const trail = Promise.all([[0.45, 0.18], [0.66, 0.43], [0.85, 0.7]].map(([t, u]) => S.wait(ms * t).then((ok) => ok && puffAt(bx + (out - bx) * u - d * 20))));
    await S.go(Promise.all([S.slide(a, out, ms, "cubic-bezier(.45,0,.9,.8)"), S.slide(board, out + d * AHEAD, ms, "cubic-bezier(.45,0,.9,.8)")]));
    await S.go(trail.then(() => true)); // the eye may follow it
    if (!S.rare) return;
    S.pose(a, F.HALF, d); // and back it comes, backwards, quite calm
    S.pose(board, 0, d);
    await S.go(S.wait(700));
    const back = S.X(0) - d * (a.w / 2 + 8);
    st.rolling = -d;
    S.pose(board, { from: 0, n: 4, ms: 420 }, d);
    await go([[a, 0], [board, d * AHEAD]], back, (Math.abs(back - a.x) / 110) * 1000);
  });
}

defineSeason({
  id: "skateboard-tortoise",
  name: "The tortoise gets a skateboard",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "warm" },
    actor: { name: "the tortoise", select: '[data-sf-actor="tortoise"]' },
  },
  internals: { WHEN, TORT, BOARD, DUST, F, TORT_PAL, ART, sprites },
});
