// tumbleweed: everyday show, on a windy day with no holiday: a beetle thumbs a lift, two tumbleweeds roll past, the third stops, takes it in and rolls on
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the beetle 16 × 13 facing right, feet on the bottom row; the sheet is 3 wider on both sides, for the arm
const BUG_PAL = { ...PAL, h: "#2f8f8a", i: "#9be8da", j: "#1d5a5c", t: "#f0c27a", q: "#c4884a", m: "#7a6290" }; // shell, shine, seam, belly, stripes, limbs
const STAND = [
  ".....m.....m....",
  "......m...m.....",
  ".......hhh......",
  "......hhhwwh....",
  "......hhhwkh....",
  "....jjhhhhh.....",
  "..jhhjttttm.....",
  ".jhihjtqqtm.....",
  ".jiihjttttm.....",
  ".jhhhjtqqww.....",
  "..jhhjttt.......",
  "......m.m.......",
  ".....mm.mm......",
];
const WALK = [
  STAND,
  fr(STAND, { 11: ".....m...m......", 12: "....mm...mm....." }),
  fr(STAND, { 11: ".......mm.......", 12: ".......mmm......" }),
  fr(STAND, { 11: ".....m...m......", 12: ".....mm.mm......" }),
];
const wide = (f) => f.map((r) => `...${r}...`);
const FIST = ["w..", "w..", "w..", "www", "www", "www"]; // a white glove, the thumb up
const OUT = stamp(wide(fr(STAND, { // one foreleg out, well clear of the face
  7: ".jhihjtqqtmmmmm.",
  9: ".jhhhjtqqt......",
})), FIST, 19, 3);
const BACK = fr(OUT, { // the head turned after what went by, the feelers swept round
  0: "......................",
  1: "....mm..m.............",
  2: "......mm.mhh..........",
  3: "........hwwhhh.....w..",
  4: "........hkwhhh.....w..",
});
const SAG = stamp(wide(fr(STAND, { // the arm sunk a little, the head with it
  0: "................",
  1: "................",
  2: ".........mm.....",
  3: ".......hhh.m....",
  4: "......hhhhh.....",
  5: "....jjhhhwk.....",
  7: ".jhihjtqqtmm....",
  8: ".jiihjttttmmm...",
  9: ".jhhhjtqqt..mm..",
  10: "..jhhjttt....mm.",
})), FIST, 18, 6);
const CLIMB = fr(STAND, {
  4: "......hhhwkh..w.",
  5: "....jjhhhhh..mw.",
  6: "..jhhjttttmmm...",
  7: ".jhihjtqqtmmmw..",
  8: ".jiihjtttt....w.",
  11: ".....mm.mm......",
  12: "................",
});
const INSIDE = [ // drawn up small, in the middle of its grid, to turn about it
  "................",
  "................",
  ".....m....m.....",
  "......m..m......",
  "......hhhhh.....",
  "....jhhhhwwh....",
  "...jhihhhwkh....",
  "...jiihjtttt....",
  "...jhhhjtqqtm...",
  "....jhhjttt.....",
  ".....mm..mm.....",
  "................",
  "................",
];
// a quarter turn of the curled beetle, cut out of its grid and set back in the middle
const quarter = (rows) => [...rows[0]].map((_, x) => rows.map((r) => r[x]).reverse().join(""));
const BALL = INSIDE.slice(2, 11).map((r) => r.slice(3, 13));
const TUMBLE = [INSIDE];
for (let q = BALL, n = 1; n < 4; n++) {
  q = quarter(q);
  TUMBLE.push(stamp(blank(16, 13), q, Math.floor((16 - q[0].length) / 2), Math.floor((13 - q.length) / 2)));
}
const BUG = [...WALK.map(wide), OUT, BACK, SAG, ...[CLIMB, ...TUMBLE].map(wide)];
const F = { STAND: 0, OUT: 4, BACK: 5, SAG: 6, CLIMB: 7, INSIDE: 8 };
// the tumbleweed: no outline, so one sees through between the twigs
const WEED_PAL = { ...PAL, m: "#b3843f", j: "#74501f", i: "#dcb56a" };
const WEED = [
  ".....j..i.....",
  "..j.jjjjjj.j..",
  "...jmmmiimjj..",
  ".jjmi...mm.mj.",
  ".jm..m..j...jj",
  "jjm...ij....mj",
  "j.i...jmm...mj",
  "jmmmmj....ijmj",
  "jjm...i...m.mj",
  "jm...m.....mj.",
  ".jm.i......mj.",
  "..jmm..m..jj.j",
  "..j.jjjjjjjj..",
  ".....j..j.....",
];
// little feet, for the one that gets up
const FEET = [
  ["....jj..jj....", "...jj....jj...", "...j......j...", "..jj......jj..", "..jjj.....jjj."],
  ["....jj..jj....", "....jj...jj...", "....j.....jj..", "....j......jj.", "....jjj......."],
  ["....jj..jj....", ".....jj.jj....", "......jjj.....", "......jj......", "......jjj....."],
  ["....jj..jj....", "...jj...jj....", "..jj.....j....", ".jj......j....", ".........jjj.."],
];
const ART = { beetle: { frames: BUG, pal: BUG_PAL }, weed: { frames: [WEED], pal: WEED_PAL, ring: false }, feet: { frames: FEET, pal: WEED_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["windy", "windy-variant"], band: ["cold", "cool", "mild", "warm", "hot"], phase: ["dawn", "morning", "afternoon", "dusk"] };
const SPEED = 140, ROUND = 4.1; // px a second; degrees it turns for each px
const angle = (el) => { const m = new DOMMatrixReadOnly(getComputedStyle(el).transform); return Math.atan2(m.b, m.a) * 180 / Math.PI; };
// Turn a tumbleweed (about its middle) from where it is by deg.
function spin(S, a, from, deg, ms, easing = "linear") {
  const sq = a.el.sq;
  sq.style.transformOrigin = "50% 50%";
  sq.style.transform = `rotate(${from + deg}deg)`;
  S.run.fx(sq, [{ transform: `rotate(${from}deg)` }, { transform: `rotate(${from + deg}deg)` }], { duration: ms, easing });
  a.turned = from + deg;
}
// The step p of the actors in list, in short looks, so that a change of
// weather is noticed on the way; each(ms gone by) at every look.
async function under(S, list, p, each = () => {}) {
  let done = false;
  const all = p.then((v) => { done = true; return v.every(Boolean); }), t0 = performance.now();
  S.rolling = list;
  while (!done) {
    each(performance.now() - t0);
    await S.go(S.wait(80));
  }
  await S.go(all);
  S.rolling = [];
}
// Roll the actors to x.
const roll = (S, list, x, ms, easing = "linear", each) => under(S, list, Promise.all(list.map((a) => {
  if (a.sp.n === 1) spin(S, a, a.turned || 0, (x - a.x) * ROUND, ms, easing);
  return S.slide(a, x, ms, easing);
})), each);

function play(run) {
  const leave = async (S) => { // what is rolling comes to rest; the one on feet stands still
    await Promise.all((S.rolling || []).map((a) => {
      const x = new DOMMatrixReadOnly(getComputedStyle(a.el).transform).m41 + a.w / 2, round = a.sp.n === 1, was = round ? angle(a.el.sq) : 0;
      for (const e of [a.el, a.el.sq]) e.getAnimations().forEach((n) => n.cancel());
      S.place(a, x, a.y);
      if (S.afoot) { S.pose(a, a.rest || 0); return $(S.wait(700)); }
      if (round) spin(S, a, was, S.d * 18 * ROUND, 900, "ease-out");
      else S.pose(a, a.rest, 1);
      return $(S.slide(a, x + S.d * 18, 900, "ease-out"));
    }));
  };
  return skit(run, { w: 150, h: 34, max: 420, speed: 60, leave }, async (S) => {
    const art = sprites(), d = S.d;
    const b = Object.assign(S.add(art.beetle, "beetle"), { rest: F.INSIDE }), feet = S.add(art.feet, "feet", { n: 4, cycle: 520 });
    const weeds = [1, 2, 3].map((n) => S.add(art.weed, "weed" + n));
    for (const w of weeds) { S.pose(w, 0, 1); S.place(w, S.X(0) - d * (w.w / 2 + 2), S.y - 2); } // no outline under it
    S.pose(feet, 0, d);
    S.place(feet, S.X(0) - d * (feet.w / 2 + 4), S.y);
    const end = S.X(1) + d * 24, time = (x0, x1) => Math.abs(x1 - x0) / SPEED * 1000;
    // it walks to the edge of the way from further on, to meet what comes
    S.place(b, S.X(1) + d * (b.w / 2 + 2), S.y, -d);
    await S.go(S.walk(b, S.leg, S.X(0.66)));
    await S.go(S.wait(400));
    S.pose(b, F.OUT, -d);
    await S.go(S.wait(700));
    for (const [n, w] of weeds.slice(0, 2).entries()) {
      const x0 = w.x;
      let k = 0, by = false;
      await roll(S, [w], end, time(x0, end), "linear", (t) => {
        const x = x0 + d * SPEED * t / 1000;
        if (!by && (x - b.x) * d > 0) { by = true; S.pose(b, F.BACK, -d); }
        if (k++ % 2 && (end - x) * d > 20) puff(run, x - d * 14, S.y - 1, { parent: S.floor, fixed: !S.leg.c, n: 2, spread: 12, ms: 450, dx: -d * 5, colour: "#c9a26a" }); // dust
      });
      await S.go(S.wait(500));
      if (n) { // the second one gone too: the arm sinks
        S.pose(b, F.SAG, -d);
        await S.go(S.wait(1200));
      }
      S.pose(b, F.OUT, -d);
      await S.go(S.wait(600));
    }
    // the third slows down and stops in front of the thumb
    const w = weeds[2], stop = b.x - d * 43, near = stop - d * 70;
    await roll(S, [w], near, time(w.x, near));
    await roll(S, [w], stop, 1100, "cubic-bezier(.25,.55,.45,1)");
    const rest = w.turned;
    S.run.fx(w.el.sq, [0, 14, -10, 6, -3, 0].map((r) => ({ transform: `rotate(${rest + r * d}deg)` })), { duration: 900 }); // it rocks
    await S.go(S.wait(1200));
    await S.go(S.jump(b, w.x, S.y - 3, 16, F.CLIMB, 650));
    S.pose(b, F.INSIDE, 1);
    await S.go(S.wait(900));
    if (S.rare) { // this one has feet
      const up = 10, lift = (a, ms) => { const y0 = a.y; a.y = y0 - up; return S.move(a.el, [S.at(a, a.x, y0), S.at(a, a.x, a.y)], ms, "ease-out"); };
      S.place(feet, w.x, S.y + feet.h, d);
      feet.y = S.y;
      await S.go(Promise.all([S.move(feet.el, [S.at(feet, w.x, S.y + feet.h), S.at(feet, w.x, S.y)], 600, "ease-out"), lift(w, 600), lift(b, 600)]).then((v) => v.every(Boolean)));
      await S.go(S.wait(800));
      const to = S.X(1) + d * 30, ms = Math.abs(to - w.x) / 55 * 1000;
      S.afoot = true;
      await under(S, [feet, w, b], Promise.all([S.walk(feet, S.leg, to, 55), S.slide(w, to, ms), S.slide(b, to, ms)]));
      return;
    }
    S.cycle(b, F.INSIDE, 4, 640, 1); // round and round with it
    await roll(S, [w, b], end, time(w.x, end) + 500, "cubic-bezier(.45,0,.8,.8)");
  });
}

defineSeason({
  id: "tumbleweed",
  name: "Hitching a tumbleweed",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "windy", phase: "afternoon", band: "mild" },
    actor: { name: "beetle", select: '[data-sf-actor="beetle"]' },
  },
  internals: { WHEN, BUG, F, BUG_PAL, WEED, FEET, ART, sprites },
});
