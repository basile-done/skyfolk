// puddle-boots: everyday show, on a rainy day with no holiday: a child in yellow boots jumps from puddle to puddle, and the smallest one turns out to be very deep
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the child 22 × 14, facing right, boots on the bottom rows
const KID_PAL = { ...PAL, h: "#d48806", y: "#ffd21f", u: "#35507a" }; // the raincoat and boots, their shade, the trousers
const body = (rows) => rows.map((r) => `.....${r}.....`);
const HEAD = [
  "....yyyy....",
  "..yyyyyyyy..",
  ".yyyyhhhhy..",
  ".yyyhsssshy.",
  ".yyyhskssk..",
  ".yyyhsssss..",
  "..yyyhssrs..",
];
const COAT = [
  "..yyyyyyyy..",
  ".hyyyyhyyyh.",
  ".syyyyhyyys.",
  "..yyyyhyyy..",
];
const LEGS = ["...uu..uu...", "...yy..yy...", "...yyy.yyy.."];
const STAND = body([...HEAD, ...COAT, ...LEGS]);
const STEP = body([...HEAD, ...COAT, "..uu....uu..", ".yy......yy.", ".yyy.....yyy"]);
const PASS = body([...HEAD, ...COAT, "....uuuu....", "..yy.yy.....", ".....yyy...."]);
const CROUCH = body(["............", "............", ...HEAD, "syyyyyyyyy..", "..yyyyhyyy..", ".uuuyyyyuuu.", "..yy....yy..", "..yyy...yyy."]);
const JUMP = body([...HEAD.slice(0, 6), "s.yyyhssrs.s", "yyyyyyyyyyyy", "..yyyyhyyy..", "..yyyyhyyy..", "..yyyyhyyy..", "....uuuu....", "....yyyy....", "....yyyyy..."]);
const LAUGH = body([...HEAD.slice(0, 4), ".yyyhshshs..", ".yyyhskkks..", "s.yyyhkrks.s", "yyyyyyyyyyyy", "..yyyyhyyy..", "..yyyyhyyy..", "..yyyyhyyy..", ...LEGS]);
const SAD = body(["............", "....yyyy....", "..yyyyyyyy..", ".yyyyhhhhy..", ".yyyyhsssshy", ".yyyyhsssss.", ".yyyyhskssk.", "..yyyyhssss.", "..yyyyyyyy..", "..yyyyhyys..", "..yyyyhyys..", ...LEGS]);
// looking out of the water, both eyes this way
const front = (eyes) => body(["....yyyy....", "..yyyyyyyy..", ".yyhhhhhhyy.", ".yhsssssshy.", eyes, ".yhsksssksy.", "..yhsrrshy..", ...COAT, ...LEGS]);
const PEEK = front(".yhsksssksy."), SHUT = front(".yhsssssssy.");
const BOW = body(["............", "............", "............", "......yyyy..", "....yyyyyyy.", "...yyyyyhhhy", "..yyyyyhssss", ".yyyyyyhsksk", ".yyyyyyyhsss", ".syyyyyyyys.", "...yyyy.....", ...LEGS]);
const WAVE = body([...HEAD.slice(0, 2), ".yyyyhhhhyss", ".yyyhsssshys", ".yyyhskssk.y", ".yyyhsssssyy", "..yyyhsrrsy.", "..yyyyyyyy..", ".hyyyyhyyy..", ".syyyyhyyy..", "..yyyyhyyy..", ...LEGS]);
const WAVE2 = body([...HEAD.slice(0, 2), ".yyyyhhhhy..ss", ".yyyhsssshy.ys", ".yyyhskssk.yy.", ".yyyhsssssyy", "..yyyhsrrsy.", "..yyyyyyyy..", ".hyyyyhyyy..", ".syyyyhyyy..", "..yyyyhyyy..", ...LEGS].map((r) => r.padEnd(14, "."))).map((r) => r.slice(0, 22));
const TOE = body([...HEAD.slice(0, 6), "s.yyyhssss.s", "yyyyyyyyyyyy", "..yyyyhyyy..", "..yyyyhyyy..", "..uu....uu..", "..uu....uu..", "..y......y..", "..yy.....yy."]);
const TOE2 = body([...HEAD.slice(0, 6), "s.yyyhssss.s", "yyyyyyyyyyyy", "..yyyyhyyy..", "..yyyyhyyy..", "....uuuu....", "....uu.uu...", "....y...yy..", "....yy......"]);
// one boot off, held upside down out in front, the other foot in the air in its sock
const EMPTY = [
  ".........yyyy.........",
  ".......yyyyyyyy.......",
  "......yyyyhhhhy.......",
  "......yyyhsssshy......",
  "......yyyhskssk.......",
  "......yyyhsssss.......",
  ".......yyyhsrrs...aaaa",
  ".......yyyyyyyy...yyyy",
  "......hyyyyhyyyyysyy..",
  "......syyyyhyy....hh..",
  ".......yyyyhyyy.......",
  "........uu..uuuu......",
  "........yy.....nnn....",
  "........yyy...........",
];
const KID = [STEP, STAND, PASS, STAND, CROUCH, JUMP, LAUGH, SAD, PEEK, BOW, WAVE, WAVE2, TOE, TOE2, EMPTY, SHUT];
const F = { STAND: 1, CROUCH: 4, JUMP: 5, LAUGH: 6, SAD: 7, PEEK: 8, BOW: 9, WAVE: 10, WAVE2: 11, TOE: 12, TOE2: 13, EMPTY: 14, SHUT: 15 };

// the frog of the rare ending, arms folded, no wider than its puddle: asleep, awake and cross, looking after the child, nodding
const FROG_PAL = { ...PAL, f: "#6fcf45", m: "#2f7a22", c: "#d8ee9a" };
const ASLEEP = [
  ".fff....fff.",
  "fffff..fffff",
  "fkkkf..fkkkf",
  "ffffffffffff",
  "ffkkkkkkkkff",
  "fkffffffffkf",
  ".ffffffffff.",
  "mffffffffffm",
  "mmmmmmmmmccm",
  "mkkkkkkkkccm",
  "mccmmmmmmmmm",
  "mcckkkkkkkkm",
  "ffffffffffff",
];
const CROSS = fr(ASLEEP, { 1: "fffmm..mmfff", 2: "fkknf..fkknf" });
const AFTER = fr(ASLEEP, { 1: "fffmm..mmfff", 2: "fnkkf..fnkkf" });
const NOD = [...blank(12, 2), ...ASLEEP.slice(0, 7), ...ASLEEP.slice(9)]; // a slow nod, eyes shut
const FROG = [ASLEEP, CROSS, AFTER, NOD];

// the puddles lie flat: two wide, one tiny
const WATER_PAL = { ...PAL, m: "#62b0ea", q: "#2d6da8", c: "#d9f1ff" };
const WIDE = [[
  "...qqmmcccmmmmmmmmqq....",
  "qqmmmmmmmmmmmmccmmmmmmqq",
  "..qqqqqqqqqqqqqqqqqqqq..",
]];
const TINY = [[
  "..qmmccmmmmq..",
  "qmmmmmmmmccmmq",
  ".qqqqqqqqqqqq.",
]];
// a crown of drops, open in the middle: small and big
const CROWN = [
  [
    "........................",
    "........................",
    "........................",
    ".....c............c.....",
    ".....m............m.....",
    "..c....c........c....c..",
    "..mm..mm........mm..mm..",
    "...mmmmm........mmmmm...",
  ],
  [
    ".c....................c.",
    ".m...c............c...m.",
    ".....m............m.....",
    "c..m................m..c",
    "mm...c............c...mm",
    ".mm..mm..........mm..mm.",
    "..mm.mmm........mmm.mm..",
    "...mmmmmm......mmmmmm...",
  ],
];
const POUR = [
  ["cm.", "mm.", "mc.", "mmm"],
  ["mm.", "cm.", "mm.", "cmm"],
];
const ART = {
  kid: { frames: KID, pal: KID_PAL },
  frog: { frames: FROG, pal: FROG_PAL },
  wide: { frames: WIDE, pal: WATER_PAL, ring: false },
  tiny: { frames: TINY, pal: WATER_PAL, ring: false },
  crown: { frames: CROWN, pal: WATER_PAL },
  pour: { frames: POUR, pal: WATER_PAL, ring: false },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["rainy", "pouring", "snowy-rainy"], phase: ["dawn", "morning", "afternoon", "dusk"] };
const DEEP = 13; // px the child sinks into the tiny puddle: the hood and the eyes stay out

// A picture of the act's own, its bottom middle at (x, y).
function lay(S, sp, f, x, y) {
  const el = frameEl(sp, f, 0, 0);
  el.dataset.sfTied = "";
  el.style.pointerEvents = "none";
  el.style.transformOrigin = "50% 100%";
  el.style.transform = `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h)}px)`;
  S.floor.appendChild(el);
  return el;
}
function crownAt(S, x, f, ms) {
  const el = lay(S, sprites().crown, f, x, S.y + 2), t = el.style.transform;
  S.run.fx(el, [{ transform: `${t} scale(.6,.3)`, opacity: 1 }, { transform: `${t} scale(1,1.15)`, opacity: 1, offset: 0.45 }, { transform: `${t} scale(1.2,.5)`, opacity: 0 }], { duration: ms, fill: "forwards" })
    .finished.then(() => el.remove(), () => {});
}
const sink = (S, a, y1, ms, easing = "ease-in") => { const y0 = a.y; a.y = y1; return S.move(a.el, [S.at(a, a.x, y0), S.at(a, a.x, y1)], ms, easing); };

// Its weather went: up out of the water, a wave, and it runs off.
async function goHome(S) {
  const { a, frog, pour } = S.cast;
  if (pour) pour.remove();
  if (frog && frog.y < S.y + frog.h) await $(sink(S, frog, S.y + frog.h, 300));
  if (a.x <= Math.min(S.X(0), S.X(1)) || a.x >= Math.max(S.X(0), S.X(1))) return; // not in yet, or gone
  S.pose(a, F.STAND, S.d);
  if (a.y !== S.y) await $(sink(S, a, S.y, 250, "ease-out"));
  await $(S.hold([[a, [F.WAVE, F.WAVE2]]], 700, 180));
  await $(S.off(a, S.d, Math.max(150, Math.abs(S.X(1) - a.x) / 1.1)));
}

function play(run) {
  return skit(run, { w: 210, h: 34, max: 340, speed: 75, stand: F.STAND, jump: F.JUMP, leave: goHome }, async (S) => {
    const A = sprites(), a = S.add(A.kid, "child", { n: 4, cycle: 420 }), d = S.d, y = S.y;
    const frog = S.rare ? S.add(A.frog, "frog") : null;
    if (frog) {
      S.place(frog, S.X(0.68), y + frog.h);
      S.pose(frog, 0); // asleep
    }
    S.cast = { a, frog, pour: null };
    const xs = [S.X(0.2), S.X(0.45), S.X(0.68)];
    const pools = xs.map((x, i) => lay(S, i < 2 ? A.wide : A.tiny, 0, x, y + 3));
    for (const p of pools) S.run.fx(p, [{ opacity: 0 }, { opacity: 1 }], { duration: 800 });
    await S.go(S.wait(600));
    await S.go(S.walk(a, S.leg, xs[0] - d * 34, 95));
    S.pose(a, F.CROUCH, d);
    await S.go(S.wait(350));
    await S.go(S.jump(a, xs[0], y, 24, F.JUMP, 520));
    crownAt(S, xs[0], 0, 650);
    S.land(a);
    await S.go(S.wait(500));
    await S.go(S.hold([[a, [F.LAUGH, F.STAND]]], 1100, 220)); // it laughs
    S.pose(a, F.CROUCH, d);
    await S.go(S.wait(400));
    await S.go(S.jump(a, xs[1], y, 36, F.JUMP, 650));
    crownAt(S, xs[1], 1, 850);
    S.land(a);
    await S.go(S.wait(500));
    await S.go(S.hold([[a, [F.LAUGH, F.STAND]]], 900, 220));
    await S.go(S.walk(a, S.leg, xs[2] - d * (frog ? 36 : 30), 55));
    S.pose(a, F.SAD, d);
    await S.go(S.wait(1200)); // such a small one

    if (frog) { // this once somebody lives there
      await S.go(sink(S, frog, y - 2, 700, "ease-out"));
      await S.go(S.wait(400));
      S.mark(frog, "zed");
      await S.go(S.wait(1000));
      S.pose(frog, 1); // and awake
      S.pose(a, F.STAND, d);
      S.mark(a, "bang");
      await S.go(S.wait(1300));
      S.pose(a, F.BOW, d);
      await S.go(S.wait(1100));
      S.pose(a, F.STAND, d);
      await S.go(S.wait(500));
      S.pose(frog, 3); // very well then
      await S.go(S.wait(700));
      S.pose(frog, 1);
      await S.go(S.wait(500));
      S.floor.appendChild(a.el); // it passes in front, on tiptoe
      S.pose(a, { from: F.TOE, n: 2, ms: 500 }, d);
      await S.go(S.slide(a, xs[2], 1100));
      S.pose(frog, 2);
      await S.go(S.slide(a, xs[2] + d * 36, 1100));
      S.pose(frog, 0); // and it sleeps on
      S.mark(frog, "zed");
    } else {
      S.pose(a, F.STAND, d);
      await S.go(S.jump(a, xs[2], y, 20, F.JUMP, 450));
      crownAt(S, xs[2], 0, 600);
      S.pose(a, F.PEEK, d);
      await S.go(sink(S, a, y + DEEP, 160)); // and it is gone
      await S.go(S.wait(900));
      S.pose(a, F.SHUT, d);
      await S.go(S.wait(180));
      S.pose(a, F.PEEK, d);
      await S.go(S.wait(800));
      S.pose(a, F.JUMP, d); // arms up, and it heaves itself out
      await S.go(sink(S, a, y + 8, 350, "ease-out"));
      await S.go(S.wait(300));
      await S.go(sink(S, a, y + 2, 300, "ease-out"));
      await S.go(S.jump(a, xs[2] + d * 26, y, 14, F.JUMP, 420));
      S.pose(a, F.STAND, -d);
      await S.go(S.wait(500));
      S.pose(a, F.EMPTY, -d);
      await S.go(S.wait(350));
      const pour = S.cast.pour = lay(S, A.pour, 0, a.x - d * 17, y);
      S.run.loop(pour.querySelector("img"), A.pour.w, 240, 2);
      S.run.fx(pools[2], ["1", "1.7"].map((k) => ({ transform: `${pools[2].style.transform} scale(${k},1)` })), { duration: 2200, fill: "forwards" }); // far too much for one boot
      await S.go(S.wait(2400));
      pour.remove();
      S.cast.pour = null;
      await S.go(S.wait(500));
      S.pose(a, F.CROUCH, -d); // the boot goes on again
      await S.go(S.wait(350));
    }
    await S.go(S.hold([[a, [F.WAVE, F.WAVE2], d]], 900, 200));
    const x0 = a.x; // splashing as it runs
    for (let i = 1; i <= 3 && !frog; i++) S.run.later(i * 260, () => { if (a.el.isConnected) crownAt(S, x0 + d * 130 * 0.26 * i, 0, 380); });
    await S.go(S.off(a, d, 130));
    if (frog) await S.go(sink(S, frog, y + frog.h, 500));
    await S.go(Promise.all(pools.map((p) => S.move(p, [{ opacity: 1 }, { opacity: 0 }], 900))));
  });
}

defineSeason({
  id: "puddle-boots",
  name: "The puddle jumper",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "mild" },
    actor: { name: "the child in yellow boots", select: '[data-sf-actor="child"]' },
  },
  internals: { WHEN, KID, FROG, F, ART, DEEP, sprites },
});
