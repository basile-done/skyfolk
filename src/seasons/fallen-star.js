// fallen-star: everyday show, on a clear or partly cloudy night with no holiday: a small fallen star dusts itself off, cannot jump back up, and a beetle gives it a leg up
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the star 15 × 13 from the front (its side points are arms, its lower points legs)
const STAR_PAL = { ...PAL, h: "#fff3a0", y: "#ffd83a", j: "#f0a020" };
const STAND = [
  "...............",
  ".......h.......",
  "......hhh......",
  "......yyy......",
  "hhhhhyyyyyhhhhh",
  ".jyyyykykyyyyj.",
  "...yyyyyyyyy...",
  "....yyykyyy....",
  "....yyyyyyy....",
  "...yyyyyyyyy...",
  "...yyyj.jyyy...",
  "..yyj.....jyy..",
  ".jjj.......jjj.",
];
const SIT = [ // down on the card, the legs out flat
  "...............",
  "...............",
  "...............",
  ".......h.......",
  "......hhh......",
  "......yyy......",
  "hhhhhyyyyyhhhhh",
  ".jyyyykykyyyyj.",
  "...yyyyyyyyy...",
  "....yyykyyy....",
  "....yyyyyyy....",
  "jjyyyyyyyyyyyjj",
  "jjyyyyj.jyyyyjj",
];
const HAPPY = fr(SIT, { 7: ".jyykkyyykkyyj.", 8: "...yyyyyyyyy...", 9: "....ykyyyky....", 10: "....yykkkyy...." });
const DUST = [ // both hands to its sides
  "...............",
  ".......h.......",
  "......hhh......",
  "......yyy......",
  "....yyyyyyy....",
  "..hhyykykyyhh..",
  ".yy.yyyyyyy.yy.",
  "yy..yyykyyy..yy",
  ".hh.yyyyyyy.hh.",
  "..hhyyyyyyyhh..",
  "...yyyj.jyyy...",
  "..yyj.....jyy..",
  ".jjj.......jjj.",
];
const PAT = fr(DUST, { 5: "....yykykyy....", 6: "...yyyyyyyyy...", 7: "..yyyyykyyyyy..", 8: ".yy.yyyyyyy.yy.", 9: "yy..yyyyyyy..yy", 10: "hh.yyyj.jyyy.hh" });
const UP = [ // the face turned up, the arms drooping
  ".......h.......",
  "......hhh......",
  "......yyy......",
  ".....ykyky.....",
  ".....yyyyy.....",
  "....yyykyyy....",
  ".yyyyyyyyyyyyy.",
  "yyyyyyyyyyyyyyy",
  "hh..yyyyyyy..hh",
  "....yyyyyyy....",
  "...yyyj.jyyy...",
  "..yyj.....jyy..",
  ".jjj.......jjj.",
];
const CROUCH = [ // knees bent, low and wide
  "...............",
  "...............",
  "...............",
  "...............",
  "...............",
  ".......h.......",
  "......hhh......",
  "hhhhhyyyyyhhhhh",
  ".jyyyykykyyyyj.",
  "...yyyykyyyy...",
  "..yyyyyyyyyyy..",
  "jyyyj.....jyyyj",
  ".jjj.......jjj.",
];
const LEAP = [ // arms flung up, the legs together
  ".......h.......",
  "hh....hhh....hh",
  ".yy...yyy...yy.",
  "..yy.yyyyy.yy..",
  "...yyykykyyy...",
  "....yyyyyyy....",
  "....yyykyyy....",
  "....yyyyyyy....",
  "....yyyyyyy....",
  ".....yyyyy.....",
  ".....yj.jy.....",
  ".....yj.jy.....",
  "....jj...jj....",
];
const LOOK = fr(STAND, { 1: "..........h....", 2: "........hhh....", 3: ".......yyy.....", 5: ".jyyyyyykykyyj.", 7: "....yyyykyy...." });
const STARS = [STAND, SIT, DUST, PAT, UP, CROUCH, LEAP, LOOK, HAPPY];
const F = { STAND: 0, SIT: 1, DUST: 2, PAT: 3, UP: 4, CROUCH: 5, LEAP: 6, LOOK: 7, HAPPY: 8 };

// ---- the beetle, 19 × 12, facing right, feet on the bottom row
const BUG_PAL = { ...PAL, h: "#8ff0d4", c: "#2fb592", m: "#1c7a66", q: "#5a4a78" };
const WALK1 = [
  "...................",
  "...................",
  "..............q...q",
  "...............q.q.",
  ".....hhhhhh.....q..",
  "...hhccccccch..qqq.",
  "..hccccccccccmqqnkq",
  ".hccccccccccccmqqqq",
  ".cccccccccccccmqqq.",
  ".mmmmmmmmmmmmmm....",
  "...q....q....q.....",
  "..qq...qq...qq.....",
];
const WALK2 = fr(WALK1, { 10: "....q....q....q....", 11: "....qq...qq...qq..." });
const BACK = [ // the leg up: the back held flat and low, the head down
  "...................",
  "...................",
  "...................",
  "...................",
  "...................",
  "...................",
  ".hhhhhhhhhhhhh.....",
  "hccccccccccccch....",
  "cccccccccccccccqq..",
  "mmmmmmmmmmmmmmqqnk.",
  ".qq..........qqqqqq",
  "qqq.........qqq.q.q",
];
const GAZE = [ // reared a little, the head thrown back to look up
  "..........q...q....",
  "...........q.q.....",
  "............qq.....",
  "............qnk....",
  "......hhhh.qqqq....",
  "....hhccccmqqq.....",
  "..hhccccccccm......",
  ".hccccccccccm......",
  "cccccccccccm.......",
  "mmmmmmmmmm.........",
  "..q....q...........",
  ".qq...qq...........",
];
const WAVE1 = fr(GAZE, { 1: "...........q.q...qq", 2: "............qq...qq", 3: "............qnk...q", 4: "......hhhh.qqqq...q", 5: "....hhccccmqqq....q", 6: "..hhccccccccm....q.", 7: ".hccccccccccmqqqq.." });
const WAVE2 = fr(GAZE, { 6: "..hhccccccccm....qq", 7: ".hccccccccccmqqq.qq", 8: "cccccccccccm...qq.." });
const REST = [ // settled beside its friend, the legs tucked in
  "...................",
  "...................",
  "...................",
  "..............q...q",
  "...............q.q.",
  ".....hhhhhh.....q..",
  "...hhccccccch..qqq.",
  "..hccccccccccmqqkkq",
  ".hccccccccccccmqqqq",
  ".cccccccccccccmqqq.",
  ".cccccccccccccmm...",
  ".mmmmmmmmmmmmmmm...",
];
const BUGS = [WALK1, WALK2, BACK, GAZE, WAVE1, WAVE2, REST];
const B = { WALK: 0, BACK: 2, GAZE: 3, WAVE1: 4, WAVE2: 5, REST: 6 };
const DIRT = [["..ww....", ".wwwww..", "wwwwwwww", "wwwtwwwt", ".tt.ttt."]]; // a puff of dust
const FALL = [[ // the streak it comes down in
  "h...............",
  ".h..............",
  "..hh............",
  "...hh...........",
  "....hhh.........",
  ".....hyhh.......",
  "......hyyh......",
  ".......hyyyy....",
  "........yyyyyy..",
  ".........yyyyyy.",
  ".........yyyyyyy",
  "..........yyyyyy",
  "...........yyyy.",
]];
const ART = { star: { frames: STARS, pal: STAR_PAL }, beetle: { frames: BUGS, pal: BUG_PAL }, fall: { frames: FALL, pal: STAR_PAL }, dirt: { frames: DIRT, pal: { w: "#f3e6c8", t: "#cbb285" } } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy"], phase: ["night"] };
const STEP = 12, TOP = 56; // px above the edge: the beetle's back; where the star is gone (higher, its head would be cut off)

// The soft glow round the star: it travels with it, and swells and sinks slowly.
function shine(run, a) {
  a.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(56, a.w / 2, a.h / 2 + 2, { bg: "radial-gradient(circle,rgba(255,232,120,.6),rgba(255,220,90,.22) 45%,rgba(255,220,90,0) 70%)" }));
  run.fx(a.el.firstChild, [{ opacity: 0.45 }, { opacity: 0.95 }], { duration: 2600, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
}
// Up and away, fading out on the way.
function float(C, a, ms) {
  const { x, y } = a, up = C.y - TOP;
  a.y = up;
  return C.move(a.el, [{ ...C.at(a, x, y), opacity: 1 }, { ...C.at(a, x, y + (up - y) * 0.6), opacity: 1, offset: 0.6 }, { ...C.at(a, x, up), opacity: 0 }], ms, "ease-in");
}

function play(run) {
  let act = null, star = null;
  const leave = async () => {
    if (!star || star.el.style.opacity === "0") return;
    act.pose(star, F.LEAP);
    await $(float(act, star, 1800));
  };
  return skit(run, { w: 130, h: 40, max: 280, speed: 46, leave }, async (S) => {
    act = S;
    const f = S.add(sprites().fall, "streak"), x = S.X(0.55); // down it comes
    S.pose(f, 0);
    await S.go(S.move(f.el, [{ ...S.at(f, x - S.d * 64, S.y - 54), opacity: 0 }, { opacity: 1, offset: 0.2 }, { ...S.at(f, x - S.d * 6, S.y), opacity: 1 }], 650));
    f.el.remove();
    const a = S.add(sprites().star, "star");
    shine(S.run, a);
    S.place(a, x, S.y);
    S.pose(a, F.SIT);
    star = a;
    for (const e of [-1, 1]) rise(S.run, S.floor, sprites().dirt, x + e * 14, S.y - 2, { up: 8, dx: e * 16, ms: 900 });
    await S.go(S.fade(a, 0, 1, 120));
    S.run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.14,.84)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 380, easing: "ease-out" });
    await S.go(S.wait(1000));
    S.pose(a, F.STAND); // up, and dusting itself off
    await S.go(S.wait(400));
    for (const side of [-1, 1]) {
      S.pose(a, F.DUST);
      await S.go(S.wait(260));
      S.pose(a, F.PAT);
      rise(S.run, S.floor, sprites().dirt, a.x + side * 23, a.y - 4, { up: 8, dx: side * 8, ms: 900 });
      await S.go(S.wait(380));
    }
    S.pose(a, F.DUST);
    await S.go(S.wait(300));
    for (const lift of [8, 11]) { // two tries
      S.pose(a, F.UP);
      await S.go(S.wait(800));
      S.pose(a, F.CROUCH);
      await S.go(S.wait(500));
      await S.go(S.jump(a, a.x, S.y, lift, F.LEAP, 480));
      S.land(a);
      await S.go(S.wait(500));
    }
    const b = S.add(sprites().beetle, "beetle", { n: 2, cycle: 300 });
    await S.go(S.walk(b, S.leg, a.x - S.d * (a.w / 2 + b.w / 2 + 1)));
    S.pose(b, B.WALK);
    S.pose(a, F.LOOK, -S.d);
    await S.go(S.wait(700));
    S.pose(b, B.BACK);
    await S.go(S.wait(1100));
    if (S.rare) { // this once it would rather stay
      S.pose(a, F.STAND);
      await S.go(S.wait(350));
      S.pose(a, F.LOOK, S.d); // it looks round
      await S.go(S.wait(600));
      S.pose(a, F.LOOK, -S.d);
      await S.go(S.wait(600));
      S.pose(a, F.SIT);
      S.pose(b, B.REST);
      await S.go(S.wait(600));
      S.pose(a, F.HAPPY);
      S.mark(a, "heart", { ms: 1900 });
      await S.go(S.wait(3200));
      await S.go(S.move(S.floor, [{ opacity: 1 }, { opacity: 0 }], 900));
      return;
    }
    await S.go(S.jump(a, b.x - S.d * 5, S.y - STEP, 8, F.LEAP, 420)); // up on its back
    S.pose(a, F.STAND);
    await S.go(S.wait(500));
    S.pose(a, F.UP);
    await S.go(S.wait(500));
    S.pose(a, F.CROUCH);
    await S.go(S.wait(800));
    S.pose(b, B.WALK); // the heave
    S.pose(a, F.LEAP);
    await S.go(Promise.all([float(S, a, 2800), S.wait(800).then(() => S.pose(b, B.GAZE))])); // it looks after its friend
    await S.go(S.wait(900));
    await S.go(S.hold([[b, [B.WAVE1, B.WAVE2]]], 1300, 320));
    S.pose(b, B.GAZE);
    await S.go(S.wait(400));
    await S.go(S.off(b, S.d));
  });
}

defineSeason({
  id: "fallen-star",
  name: "The star that fell off",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "night", band: "mild" },
    actor: { name: "the star", select: '[data-sf-actor="star"]' },
  },
  internals: { WHEN, STARS, BUGS, F, B, STAR_PAL, BUG_PAL, ART, sprites },
});
