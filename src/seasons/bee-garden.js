// bee-garden: everyday show, on a mild or warm, sunny or partly cloudy morning or afternoon with no holiday: a bee tries one flower after another, and the last one is such a good fit that it falls asleep in it
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: every bee frame 16 × 14, facing right, feet on the bottom row; x is the eye
const BEE_PAL = { ...PAL, h: "#ffe47a", x: "#2e2a2a", q: "#ff8a8a" };
const DUST_PAL = { ...BEE_PAL, k: "#c89526", y: "#ffd83a", h: "#fff09a", g: "#ffec8c", n: "#fff8c4", q: "#ffc23a" };
const tall = (f) => [...blank(16, 14 - f.length), ...f];
const fold = (f) => mirror(f).map((r, i) => f[i] + r); // the left half and its mirror image
const FLY_UP = tall([
  "...nnn..........",
  "..nnggn.........",
  "..nggggn..k...k.",
  "...nggggn..k.k..",
  "....ngggn..kk...",
  "....yyyngyyhhhh.",
  "..ykkyykkyhhhhhh",
  ".yykkyykkyhhhxhh",
  "kyykkyykkyhhhhhh",
  "..ykkyykkyhhhhq.",
  "...kkyykk.hhhh..",
  "....k..k...k.k..",
]);
const FLY_DOWN = tall([
  "..........k...k.",
  "...........k.k..",
  "nnnn.......kk...",
  "nggggnyngyyhhhh.",
  "ngggggnkkyhhhhhh",
  ".nngggnkkyhhhxhh",
  ...FLY_UP.slice(11),
]);
const STAND = tall([
  "..........k...k.",
  "...nnn.....k.k..",
  "..nggggn...kk...",
  "...ngggggyyhhhh.",
  "..ykknggnyhhhhhh",
  ...FLY_UP.slice(9),
  FLY_UP[13],
]);
const BOW = tall([
  "...nnn..........",
  "..nggggn........",
  "...ngggggyy..k.k",
  "..ykknggnyy..kk.",
  ".yykkyykkyhhhhk.",
  "kyykkyykkyhhhhh.",
  "..ykkyykkhhhxhhh",
  "...kkyykkhhhhhhh",
  "....k..k..hhhhq.",
]);
const IN_A = [ // head first: the sting up, the legs out to both sides
  ".......k........",
  "..nn..yyy..nn...",
  ".nggnkkkkknggn..",
  "..nnkyyyyyknn...",
  "kk..yyyyyyy..kk.",
  "..kkkkkkkkkkk...",
  "....yyyyyyy.....",
  "..kkkkkkkkkkk...",
  "kk..hhhhhhh..kk.",
  "...hhhhhhhhh....",
  "...hxhhhhhxh....",
  "...hhhhhhhhh....",
  "....hhhhhhh.....",
  ".....hhhhh......",
];
const IN_B = fr(IN_A, { 3: "..nnkyyyyyknn...", 4: "....yyyyyyy.....", 2: "knggnkkkkknggnk.", 5: ".kkkkkkkkkkkkk..", 7: "..kkkkkkkkkkk...", 8: "..kkhhhhhhhkk...", 9: ".kkhhhhhhhhhkk.." });
const FRONT = tall(fold([ // turned to us, halfway round
  "....k...",
  ".....k..",
  "......k.",
  ".nnn.hhh",
  "nggghhhh",
  "nggghxhh",
  ".nnnhhhh",
  "...yhqhh",
  "...kkkkk",
  "....yyyy",
  ".....kkk",
  "....k...",
]));
const SLEEP = tall([ // curled low, the eye shut, the feelers drooping
  "....nnn.........",
  "..nnggnyyyyhhhk.",
  "..ykkyykkyhhhhhk",
  ".yykkyykkyhhhhhk",
  "kyykkyykkyhxxhhk",
  "..ykkyykkyhhhhq.",
  "...kkyykk.hhhh..",
]);
const BEE = [FLY_UP, FLY_DOWN, STAND, BOW, IN_A, IN_B, FRONT, SLEEP];
const B = { FLY: 0, STAND: 2, BOW: 3, IN: 4, IN2: 5, FRONT: 6, SLEEP: 7 };

// f with all but its last n rows one pixel over: it sways
const sway1 = (f, n = 3) => f.map((r, i) => (i < f.length - n ? "." + r.slice(0, -1) : r));
// the blue bell; its bloom (the first 7 rows) opens up on the stalk and down as a hat
const BELL1 = [
  ".uu.vvv.uu.",
  ".uvvvvvvvu.",
  "..uvvvvvu..",
  "..uvvvvvu..",
  "..uvvgvvu..",
  "...uvvvu...",
  "....eee....",
  ".....e.....",
  ".....e..ee.",
  ".ee..e.ee..",
  "..eeeee....",
  ".....e.....",
];
const CUP_UP = BELL1.slice(0, 7);
const BLOOM = [CUP_UP, CUP_UP.slice().reverse()];
const BELL = [BELL1, sway1(BELL1, 5), [...blank(11, 7), ...BELL1.slice(7)]];

// the daisy, 22 × 14: upright, swaying, half bent, bent to the ground
const HEAD = [
  "...www...",
  ".ww.w.ww.",
  ".wwwwwww.",
  "..wyyyw..",
  "wwwyyywww",
  "..wyyyw..",
  ".wwwwwww.",
  ".ww.w.ww.",
  "...www...",
];
const STALK = fr(blank(22, 14), { 8: "...............e......", 9: "...............e......", 10: "...............e..ee..", 11: "............ee.e.ee...", 12: ".............eeee.....", 13: "...............e......" });
const DAISY = [
  stamp(STALK, HEAD, 11, 0),
  stamp(STALK, HEAD, 10, 0),
  stamp(fr(STALK, { 4: "............ee........", 5: "...........e..e.......", 6: "..........e....e......", 7: "...............e......" }), HEAD, 5, 3),
  stamp(fr(STALK, { 7: "...........eee........", 8: ".........ee...e.......", 9: "........e......e......", 10: ".......e.......e..ee.." }), ["..w.www.w..", "wwwwyyywwww", ".wwyyyyyww.", "ww.wwwww.ww"], 0, 10),
];
// where the middle of its head is (art px from the middle) and its top row
const NOD = { 0: [4.5, 0], 2: [-1.5, 3], 3: [-5.5, 10] };

// the poppy-red cup, 24 × 14: open, swaying, closing, shut (with a seam); the left halves
const poppy = (top) => fold([...top, ".....ddddrrr", "........dddd", "...........e", "...........e", "......eeeeee"]);
const OPEN = poppy([
  "..rrr.......",
  ".rqqrr......",
  "rrrrrrr.....",
  "rrrrrrrr....",
  "rrrrrrrrrqqq",
  "rrrrrrdrrrrr",
  ".rrrrrdrrrrr",
  "..rrrrrdrrrr",
  "...rrrrrdrrr",
]);
const HALF = poppy([
  "......rr....",
  "....rqqrr...",
  "...rrrrrrr..",
  "..rrrrrrrrr.",
  "..rrrrrrrrrq",
  "..rrrrrrdrrr",
  "..rrrrrrdrrr",
  "..rrrrrrrdrr",
  "...rrrrrrdrr",
]);
const SHUT = stamp(poppy([
  "...........r",
  ".........rrr",
  ".......rqrrr",
  ".....rrqrrrr",
  "....rrqrrrrr",
  "...rrrrrrrrr",
  "..rrrrrrrrrr",
  "..rrrrrrrrrr",
  "...rrrrrrrrr",
]), [...Array(7).fill("..d"), ".d", "d"], 10);
const POPPY = [OPEN, sway1(OPEN), HALF, SHUT];
const ART = {
  bee: { frames: BEE, pal: BEE_PAL }, dusty: { frames: BEE, pal: DUST_PAL }, bloom: { frames: BLOOM, pal: PAL },
  bell: { frames: BELL, pal: PAL }, daisy: { frames: DAISY, pal: PAL }, poppy: { frames: POPPY, pal: { ...PAL, q: "#ff7a55" } },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["mild", "warm"], phase: ["morning", "afternoon"] };

// Fly (or hop) to (x, y) over an arc, in one frame or with beating wings (-1).
function flit(S, a, x, y, ms, { frame = -1, dir = a.d, lift = 0, ease = "ease-in-out" } = {}) {
  S.pose(a, frame, dir);
  const from = { x: a.x, y: a.y };
  a.x = x;
  a.y = y;
  if (frame === -1) S.run.fx(a.el.sq, [0, -2, 0, 2, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 280, iterations: Math.max(1, Math.round(ms / 280)) });
  return S.move(a.el, arcFrames(from, { x, y }, lift, (u, v) => S.at(a, u, v)), ms, ease);
}

const sink = (S, o) => o.others().map((a) => S.move(a.el, [S.at(a, a.x, a.y), S.at(a, a.x, S.y + 32)], 800, "ease-in"));

// The bee goes and the flowers sink; whatever it carries goes with it.
async function goHome(S, o) {
  const { bee, bloom, cup, daisy } = o;
  if (!o.hat) o.back();
  S.pose(daisy, 0);
  const all = [];
  if (o.in) {
    if (o.shut) { S.pose(cup, 2); await $(S.wait(200)); S.pose(cup, 0); }
    bee.el.style.opacity = 1;
    const x = S.X(1) + S.d * 40, y = S.y - 40, dx = x - bee.x, dy = y - bee.y;
    const frame = o.headFirst ? B.IN : -1;
    if (o.hat) all.push($(flit(S, bloom, bloom.x + dx, bloom.y + dy, 1500, { frame: o.headFirst ? 0 : 1 })));
    all.push($(flit(S, bee, x, y, 1500, { frame, dir: S.d })));
  }
  await $(S.wait(600));
  all.push(...sink(S, o).map($));
  await $(Promise.all(all));
}

function play(run) {
  const o = {};
  return skit(run, { w: 250, h: 34, max: 420, stand: B.STAND, leave: (S) => goHome(S, o) }, async (S) => {
    const sp = sprites(), d = S.d, y = S.y, m = S.X(0.5), go = (p) => S.go(p);
    const bell = S.add(sp.bell, "bell"), daisy = S.add(sp.daisy, "daisy"), bee2 = S.add(sp.bee, "bee2", { n: 2, cycle: 130 });
    const bee = S.add(sp.bee, "bee", { n: 2, cycle: 130 }), bloom = S.add(sp.bloom, "bloom"), cup = S.add(sp.poppy, "cup");
    const flowers = [bell, daisy, cup];
    Object.assign(o, { bee, bloom, cup, daisy, others: () => (bee2.on ? [...flowers, bee2] : flowers), back: () => { S.pose(bell, 0); S.place(bloom, S.leg.x0 - d * 40, y); } }); // back: the bloom on its stalk again
    const sway = () => { S.cycle(bell, 0, 2, 1300); S.cycle(daisy, 0, 2, 1700); if (!bee2.on) S.cycle(cup, 0, 2, 2300); };

    // three flowers grow
    for (const [a, x] of [[bell, m - d * 86], [daisy, m - d * 8], [cup, m + d * 68]]) S.place(a, x, y + 30);
    const up = [];
    for (const a of flowers) { up.push(flit(S, a, a.x, y, 900, { frame: 0, ease: "ease-out" })); await go(S.wait(280)); }
    await go(Promise.all(up));
    sway();
    await go(S.wait(500));

    // the blue bell: head first, stuck, and out with it on
    S.place(bee, bee.x, y - 34);
    o.in = true;
    await go(flit(S, bee, bell.x, y - 30, 1400, { lift: 6 }));
    await go(S.wait(350));
    S.pose(bell, 2); S.place(bloom, bell.x, y - 10, d); S.pose(bloom, 0);
    o.hat = o.headFirst = true;
    await go(flit(S, bee, bell.x + d, y - 14, 300, { frame: B.IN, ease: "ease-in" }));
    for (let i = 0; i < 7; i++) { S.pose(bee, i % 2 ? B.IN2 : B.IN); await go(S.wait(210)); }
    await go(S.wait(250));
    const bx = bell.x - d * 22;
    o.headFirst = false;
    S.place(bloom, bee.x + d * 9, bee.y - 15);
    await go(Promise.all([flit(S, bee, bx, y, 550, { frame: B.STAND, lift: 16 }), flit(S, bloom, bx + d * 9, y - 15, 550, { frame: 1, lift: 16 })]));
    S.land(bee);
    await go(S.wait(800));
    o.hat = false;
    await go(flit(S, bloom, bell.x, y - 10, 450, { frame: 0, lift: 10 })); // off with it, and back
    o.back();
    await go(S.wait(300));
    S.pose(bee, B.BOW);
    await go(S.wait(700));
    S.cycle(bell, 0, 2, 1300);

    // the daisy: down it goes
    const on = (f) => ({ x: daisy.x + d * NOD[f][0] * 2, y: y - 28 + NOD[f][1] * 2 + 3 });
    S.pose(daisy, 0);
    await go(flit(S, bee, on(0).x, on(0).y, 850, { lift: 14 }));
    S.pose(bee, B.STAND);
    await go(S.wait(400));
    for (const f of [2, 3]) {
      S.pose(daisy, f);
      await go(flit(S, bee, on(f).x, on(f).y, f === 3 ? 260 : 320, { frame: B.STAND, ease: "ease-in" }));
    }
    S.land(bee);
    await go(S.wait(500));
    await go(flit(S, bee, daisy.x - d * 36, y, 350, { frame: B.STAND, lift: 4 })); // off it, still holding on
    await go(S.wait(900));
    for (const [f, ms] of [[0, 90], [1, 130], [0, 130], [1, 130]]) { S.pose(daisy, f); await go(S.wait(ms)); } // boing
    S.cycle(daisy, 0, 2, 1700);
    await go(S.wait(300));

    // the red cup
    const nap = async (b) => { // lies down, and the petals close over it
      S.pose(b, B.SLEEP);
      await go(S.wait(800));
      o.shut = b === bee;
      S.pose(cup, 2);
      await go(flit(S, b, cup.x, y - 7, 450, { frame: B.SLEEP }));
      S.pose(cup, 3);
      b.el.style.opacity = 0;
    };
    const zed = async () => { S.mark(cup, "zed"); await go(S.wait(1050)); };
    S.pose(cup, 0);
    if (S.rare) { // taken
      await go(flit(S, bee, cup.x - d * 44, y - 26, 800, { lift: 12 }));
      bee2.on = true;
      S.place(bee2, cup.x, y - 7, -d);
      await go(flit(S, bee2, cup.x, y - 18, 500, { frame: B.SLEEP }));
      S.pose(bee2, B.STAND);
      await go(S.wait(1000));
      S.pose(bee, B.BOW);
      await go(S.wait(700));
      S.pose(bee, -1);
      await nap(bee2);
      await go(flit(S, bee, S.X(1) + d * 40, y - 40, 1500, { lift: 12 }));
      o.in = false;
      await zed();
    } else {
      await go(flit(S, bee, cup.x, y - 38, 900, { lift: 10 }));
      await go(flit(S, bee, cup.x, y - 18, 450, { frame: B.STAND, ease: "ease-in" }));
      await go(S.wait(400));
      for (const [f, dir, ms] of [[B.FRONT, d, 260], [B.STAND, -d, 380], [B.FRONT, -d, 260], [B.STAND, d, 500]]) { S.pose(bee, f, dir); await go(S.wait(ms)); } // once round
      await nap(bee);
      await zed();
      await zed();
      S.swap(bee, sp.dusty);
      S.place(bee, cup.x, y - 16);
      S.pose(bee, B.STAND);
      S.pose(cup, 2);
      bee.el.style.opacity = 1;
      await go(S.wait(300));
      o.shut = false;
      S.pose(cup, 0);
      await go(S.wait(800)); // all yellow
      await go(flit(S, bee, S.X(1) + d * 40, y - 42, 1400, { lift: 10 }));
      o.in = false;
    }
    sway();
    await go(S.wait(900));
    await go(Promise.all(sink(S, o)));
  });
}

defineSeason({
  id: "bee-garden",
  name: "The bee garden",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "mild" },
    actor: { name: "the bee", select: '[data-sf-actor="bee"]' },
  },
  internals: { WHEN, BEE, BELL, BLOOM, DAISY, POPPY, B, ART, sprites },
});
