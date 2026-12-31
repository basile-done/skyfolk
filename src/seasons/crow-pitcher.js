// crow-pitcher: everyday show, on a warm or hot, sunny or partly cloudy morning or afternoon with no holiday: a crow raises the water in a pitcher pebble by pebble, and a sparrow drinks it
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the crow 24 × 14, facing right, feet on the bottom row, built from a body, a neck and a head
const CROW_PAL = { ...PAL, c: "#3d4056", h: "#636a8c", j: "#c28a3d", q: "#8d8d9c", p: "#efe6cc" }; // body, wing, legs, beak, pebble
const at = (dst, x, y, rows) => stamp(dst, rows, x, y);
const BODY = [ // from row 6: the fan tail, the folded wing, the legs
  "....ccccccc....",
  "..ccchhhhhccc..",
  ".cccchhhhhhccc.",
  "ccccccchhhhhcc.",
  "ccc..cccccccc..",
  ".......ccccc...",
  "........j..j...",
  ".......jj.jj...",
];
const HEAD = ["..cccc....", ".cccncc...", ".ccccccqqq", "..cccccqq."]; // in profile
const DOWN = ["..ccc...", ".ccccc..", ".cccncc.", "..ccccqq", "....ccqq", ".....qq."]; // beak to the ground, or into a mouth
const UP = [...DOWN].reverse();
const FRONT = ["..ccc..", ".ccccc.", "cnkcknc", "ccqqqcc", ".ccqcc."]; // looking at the viewer
const neck = (f, rows) => rows.reduce((g, [y, x0, x1]) => at(g, x0, y, ["c".repeat(x1 - x0 + 1)]), f);
const BASE = at(blank(24, 14), 0, 6, BODY);
const NECK = neck(BASE, [[6, 10, 13], [7, 10, 13]]), STAND = at(NECK, 9, 3, HEAD);
const legs = (a, b) => fr(STAND, { 12: a + "........", 13: b + "........" });
const PECK = at(neck(BASE, [[7, 11, 13], [8, 11, 13]]), 9, 7, DOWN);
const DIP = at(neck(BASE, [[7, 11, 14], [6, 12, 15], [5, 13, 16], [4, 14, 17], [3, 15, 18]]), 16, 0, DOWN);
const pebbleAt = (f, x, y) => at(f, x, y, ["pp", "pp"]);
const LOOKUP = at(neck(BASE, [[6, 11, 13], [7, 10, 13]]), 10, 1, UP);
const PROUD = at(at(neck(BASE, [[6, 10, 14], [7, 10, 15]]), 9, 1, FRONT), 14, 8, ["cc", "c."]);
const WING_UP = ["cc......", "cccc....", ".ccccc..", ".cchhhc.", "..chhhcc", "...hhhcc", "....hhcc"];
const WING_DOWN = ["....hhcc", "...hhhc.", "..chhc..", ".cccc...", "cccc....", "cc......"];
const FLYER = pebbleAt(at(at(blank(24, 14), 0, 6, BODY.slice(0, 6)), 11, 5, HEAD), 20, 7);
const CROW = [
  STAND, legs(".......j.....j..", "......jj.....jj."), STAND, legs(".........jj.....", ".........jj....."),
  at(NECK, 10, 2, HEAD), // 4 head shaken one way
  at(NECK, 6, 2, mirror(HEAD)), // 5 and the other
  PECK, pebbleAt(PECK, 15, 11), pebbleAt(STAND, 19, 5), DIP, PROUD, LOOKUP,
  at(FLYER, 3, 0, WING_UP), at(FLYER, 3, 8, WING_DOWN),
];
const F = { STAND: 0, SHAKE: 4, SHAKE2: 5, PECK: 6, PICK: 7, HOLD: 8, DIP: 9, PROUD: 10, LOOKUP: 11, FLY: 12 };

// the pitcher, 12 × 11: a lip towards the crow, a handle at the far side, a glass strip up the middle
const JUG_PAL = { ...PAL, T: "#d0784a", t: "#9c4f2c", f: "#eda673", x: "#4a2a1e", W: "#58b8ff", p: "#efe6cc", q: "#b4a993" };
const EMPTY_JUG = [
  ".tttttttt...",
  "..tTxxTt....",
  "...TxxTtttt.",
  "...TxxT...t.",
  "..TTxxTT..t.",
  ".fTTxxTTt.t.",
  "fTTTxxTTTtt.",
  "fTTTxxTTTt..",
  "TfTTxxTTtt..",
  ".TTTxxTTt...",
  "..tttttt....",
];
const RED = 5; // every fifth pixel of the straw
// frame n: 0 dry, 1 the water low, … 5 at the brim; 6 to 8: 0 to 2 with the straw in it
const FILL = [0, 1, 2, 3, 4, 5].map((n) => EMPTY_JUG.map((r, y) => (y && y >= 10 - 2 * n && y < 10 ? r.replace("xx", "WW") : n === 5 && y === 0 ? r.replace("tttttttt", "ttWWWWtt") : r)));
const JUG = [...FILL, ...FILL.slice(0, 3).map((f) => f.map((r, y) => r.replace(/[xW](?=[xW])/, (y + 5) % RED ? "n" : "r")))];
// the long straw, 6 × 16: its bent end goes to the beak; the red runs up it as the crow drinks
const STRAW = [0, 2].map((k) => ["....nn", "..nn.n", "nn...n", ...Array(13).fill(".....n")].map((r, y) => ((y + k) % RED ? r : r.replace(/n$/, "r"))));
const HEAP = ["..pp..", "..pq..", "qq..pp", "qp..pq"];
const PEBBLE = ["pp", "pq"];

// the sparrow, 10 × 10, facing right; perched, its feet are on row 7
const SPAR_PAL = { ...PAL, c: "#8b5a2e", h: "#5a371c", m: "#e8d4b0", q: "#f2c443" };
const sp = (x, y, rows) => at(blank(10, 10), x, y, rows);
const TRUNK = ["cc........", ".cchhhmm..", "..chhmmm..", "...mmmm..."];
const SIT = at(sp(0, 3, TRUNK), 0, 1, ["......cc..", ".....cckc.", ".....cmmqq", "", "", "", "....q.q..."]);
const SPARROW = [
  SIT,
  at(sp(0, 3, TRUNK), 0, 4, ["......cc..", ".....cccc.", "......ckmm", "....q.q...", "........qq", ".........q"]),
  at(at(sp(0, 3, TRUNK), 1, 0, ["hh...", ".hhh.", "..hhh", "...hh"]), 6, 2, ["cc..", "ckc.", "mmqq"]),
  at(at(sp(0, 3, TRUNK), 1, 6, ["...hh", "..hhh", ".hh.."]), 6, 2, ["cc..", "ckc.", "mmqq"]),
];
const S_ = { SIT: 0, DRINK: 1, UP: 2, DOWN: 3 };
const ART = {
  crow: { frames: CROW, pal: CROW_PAL },
  jug: { frames: JUG, pal: JUG_PAL },
  heap: { frames: [HEAP], pal: JUG_PAL },
  pebble: { frames: [PEBBLE], pal: CROW_PAL, ring: false }, // it falls inside the glass
  straw: { frames: STRAW, pal: PAL },
  sparrow: { frames: SPARROW, pal: SPAR_PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["warm", "hot"], phase: ["morning", "afternoon"] };

// the crow off with its best pebble, the sparrow its own way, and then the jug and the heap sink
async function goHome(S, t) {
  const { crow, bird, straw } = t, d = S.d, back = t.x0 - d * 20;
  if (!t.come) return;
  const away = bird && !t.gone ? $(S.jump(bird, S.X(1) + d * 30, S.y - 50, 6, { from: S_.UP, n: 2, ms: 180 }, 800)) : null;
  crow.el.style.zIndex = "";
  if (straw && straw.x !== t.x0 + d * 14) { // still in its beak: back where it came from
    S.pose(crow, F.PECK, d);
    await $(S.down(straw, 300));
  }
  if (!t.laden) { // one pebble to take along
    if (crow.x !== t.x0) {
      S.pose(crow, -1, d);
      await $(S.slide(crow, t.x0, 300));
    }
    S.pose(crow, F.PECK, d);
    await $(S.wait(200));
    S.pose(crow, F.PICK, d);
    await $(S.wait(200));
  }
  S.pose(crow, F.HOLD, d);
  await $(S.slide(crow, back, 250)); // clear of the pitcher before it turns round
  S.pose(crow, F.HOLD, -d);
  await $(S.wait(150));
  const far = S.X(0) - d * 30;
  await $(S.jump(crow, far, S.y - 40, 6, { from: F.FLY, n: 2, ms: 260 }, Math.min(1100, 500 + Math.abs(far - back) * 3)));
  if (away) await away;
  await Promise.all([t.jug, t.heap, straw].filter(Boolean).map((a) => $(S.move(a.el, [S.at(a, a.x, a.y), S.at(a, a.x, a.y + 36)], 450, "ease-in"))));
}

async function act(S, t) {
  const d = S.d, x0 = t.x0 = Math.round(S.X(0.45)), jx = x0 + d * 22, mouth = jx - d * 2, rim = S.y - 20;
  const jug = t.jug = S.add(sprites().jug, "jug"), heap = t.heap = S.add(sprites().heap, "heap");
  S.place(jug, jx, S.y + jug.h, d);
  S.place(heap, x0 + d * 4, S.y + heap.h, d);
  const crow = t.crow = S.add(sprites().crow, "crow", { n: 4, cycle: 420 });
  const water = (n) => S.pose(jug, n, d), is = (f, ms, dir = d) => {
    S.pose(crow, f, dir);
    crow.el.style.zIndex = f === F.DIP ? -1 : ""; // its beak goes in behind the rim
    return S.go(S.wait(ms));
  };
  const step = (x, ms) => { S.pose(crow, -1, d); return S.go(S.slide(crow, x, ms)); };
  const tooLow = async () => { for (let i = 0; i < 2; i++) { await is(F.SHAKE, 260); await is(F.SHAKE2, 260); } };
  water(1);
  await S.go(Promise.all([S.up(jug, null, 600), S.up(heap, null, 600)]));
  t.come = true;
  await S.go(S.walk(crow, S.leg, x0, 70));
  await is(F.STAND, 400);
  await is(F.DIP, 900); // a look inside
  await tooLow();
  await is(F.STAND, 350);
  const pebble = async (n, quick) => {
    await is(F.PECK, quick ? 220 : 350);
    t.laden = true;
    await is(F.PICK, quick ? 180 : 300);
    await is(F.HOLD, quick ? 200 : 350);
    await is(F.DIP, quick ? 220 : 400);
    t.laden = false;
    await S.go(S.toss(sprites().pebble, 0, { x: mouth, y: rim + 4 }, { x: mouth, y: rim + 18 }, 0, 300));
    water(n);
    S.run.fx(jug.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.94)" }, { transform: "scale(1,1)" }], { duration: 200 });
    await is(F.DIP, quick ? 250 : 450); // it rose
  };
  await pebble(2);
  if (S.rare) { // this once it thinks of something better
    await is(F.STAND, 300);
    S.mark(crow, "ask");
    await is(F.LOOKUP, 1300);
    await step(x0 - d * 30, 500);
    const straw = t.straw = S.add(sprites().straw, "straw"), both = (ms) => Promise.all([S.jump(crow, x0, S.y, 34, F.LOOKUP, ms), S.jump(straw, x0 + d * 14, S.y, 34, 0, ms)]);
    straw.el.style.zIndex = -1; // it goes in behind the rim too
    S.place(straw, crow.x + d * 14, S.y + straw.h, d);
    S.pose(crow, F.PECK, d);
    await S.go(S.up(straw, null, 350, 8));
    S.pose(crow, F.LOOKUP, d);
    await S.go(S.up(straw, null, 250)); // out comes a long straw
    await is(F.LOOKUP, 1000);
    await S.go(both(750)); // a hop, and it is in
    water(8);
    await is(F.LOOKUP, 500);
    for (let i = 0; i < 9; i++) { S.pose(straw, i % 2, d); water(8 - Math.floor(i / 3)); await is(F.LOOKUP, 240); }
    S.mark(crow, "heart");
    await is(F.STAND, 1200);
    await goHome(S, t);
    return;
  }
  await pebble(3, true);
  await pebble(4, true);
  await pebble(5);
  await is(F.STAND, 250);
  await step(x0 - d * 20, 450); // it steps back
  await is(F.PROUD, 500, -d); // and is very pleased
  const bird = t.bird = S.add(sprites().sparrow, "sparrow"), perch = mouth + d * 7, far = S.X(1) + d * 30;
  const fly = Math.abs(far - perch) * 5;
  S.place(bird, far, S.y - 50, -d);
  await S.go(S.jump(bird, perch, rim + 4, 10, { from: S_.UP, n: 2, ms: 180 }, fly));
  await S.go(S.hold([[bird, S_.SIT, -d]], 350));
  S.pose(bird, S_.DRINK, -d);
  for (const n of [4, 3, 2, 1, 0]) { await S.go(S.wait(300)); water(n); } // one long draught
  await S.go(S.wait(350));
  S.pose(bird, S_.SIT, -d);
  await S.go(S.wait(350));
  await S.go(S.jump(bird, far, S.y - 52, 8, { from: S_.UP, n: 2, ms: 180 }, fly));
  t.gone = true;
  await is(F.PROUD, 300, -d);
  await is(F.STAND, 350); // it turns round
  await step(x0, 400);
  await is(F.DIP, 900); // empty
  S.mark(crow, "bang");
  await is(F.LOOKUP, 900); // after the sparrow
  await is(F.STAND, 300);
  await pebble(0); // here we go again
  await tooLow();
  await is(F.STAND, 400);
  await goHome(S, t);
}

function play(run) {
  const t = {};
  return skit(run, { w: 140, h: 32, max: 360, speed: 60, leave: (S) => goHome(S, t) }, (S) => {
    Object.assign(t, { come: false, laden: false, gone: false, bird: null, straw: null });
    return act(S, t);
  });
}

defineSeason({
  id: "crow-pitcher",
  name: "The crow and the pitcher",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "warm" },
    actor: { name: "the crow", select: '[data-sf-actor="crow"]' },
  },
  internals: { WHEN, CROW, JUG, SPARROW, F, ART, sprites },
});
