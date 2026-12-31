// runaway-hat: everyday show, on a windy day with no holiday: a gust takes a walker's hat, which hops a step further every time the walker bends for it
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the walker 20 × 14 facing right, feet on the bottom row
const RH_PAL = { ...PAL, c: "#3f78c2", q: "#2b5590", p: "#ff7fbf" }; // the coat, its far sleeve, the flowers
const HAT = [ // the round hat lying on its brim
  "...rrrr...",
  "..rrrrrr..",
  "..rrrrrr..",
  "..dddddd..",
  "rrrrrrrrrr",
];
const ON_RIM = [ // standing on the edge of its brim
  "..r.......",
  "..rdrrr...",
  "..rdrrrr..",
  "..rdrrrr..",
  "..rdrrr...",
  "..r.......",
];
const FLOWERS = [ // the other hat: straw, full of flowers
  "..pp.nn.pp..",
  ".pyypnnpyyp.",
  "..yyyyyyyy..",
  "..eeeeeeee..",
  "yyyyyyyyyyyy",
];
const HEAD = ["bbbbb.", "bbsks.", "bsssss", ".ssss."];
const UP_HEAD = ["bbssk.", "bbssss", "bsss..", ".ss..."]; // the nose in the air
// the coat, its tails flying out behind (columns 1 … 12)
const COAT = [
  [".......cccc.", "......ccccc.", "..ccccccccc.", "cc..ccccccc."],
  [".......cccc.", "......ccccc.", "cccccccccc..", "...cccccccc."],
];
const LEGS = [["....a....a..", "...aa....aa."], [".....a..a...", ".....aa.aa.."], ["......aa....", "......aaa..."], [".....a..a...", "....aa..aa.."]];
const put = (...parts) => parts.reduce((g, [src, x, y]) => stamp(g, src, x, y), blank(20, 14));
const walking = (i, ...arms) => put([COAT[i % 2], 1, 8], [LEGS[i], 1, 12], [HEAD, 7, 4], ...arms);
const HOLD_HAT = [["c..", ".c.", "..c", "..c"], 12, 6]; // the near arm up to the brim
const FRONT_HAND = [["ss"], 14, 5];
const BOTH = [[["..c", ".c.", "c..", "c.."], 3, 6], [["ss"], 4, 5], HOLD_HAT, FRONT_HAND];
const REACH = [["qqqq..", "....ss"], 11, 9];
const hatted = (f, hat = HAT, x = 5, brim = 4) => stamp(f, hat, x - (hat[0].length - 10) / 2, brim - hat.length + 1);
const EACH = [0, 1, 2, 3];
const WITH = EACH.map((i) => hatted(walking(i, HOLD_HAT, FRONT_HAND)));
const BARE = EACH.map((i) => walking(i, REACH));
const HOLD = EACH.map((i) => stamp(hatted(walking(i)), put(...BOTH), 0, 0));
const FLOW = EACH.map((i) => stamp(hatted(walking(i), FLOWERS), put(...BOTH), 0, 0));
const BEND = put([["....cccccc...", "..ccccccccc..", "ccccccc......", "c..ccc......."], 2, 7], [LEGS[1], 1, 11], [LEGS[1], 1, 12], [HEAD, 12, 8], [["q.....", ".q....", "..qqs.", "....ss"], 13, 10]);
const THINK = put([COAT[0], 1, 8], [LEGS[2], 1, 12], [HEAD, 7, 4], [["..s", "..c", ".c.", "c.."], 11, 7]);
const WHISTLE = put([COAT[0], 1, 8], [LEGS[2], 1, 12], [UP_HEAD, 7, 4], [["..c", ".c.", "ss."], 4, 8], [["s"], 13, 6]);
const TIP = [ // on tiptoe, the hands held out in front
  put([COAT[0], 1, 7], [["......a..aa.", "......a.....", ".....a......"], 1, 11], [HEAD, 8, 3], [["....ss", "ccccs."], 12, 7]),
  put([COAT[1], 1, 7], [[".....aa..a..", ".........a..", "........a..."], 1, 11], [HEAD, 8, 3], [["ccccss", "....s."], 12, 8]),
];
const DIVE = put([["aa..........", ".aacccccc...", "..ccccccccc.", "....cccccccc"], 0, 6], [HEAD, 12, 5], [["cccss"], 15, 9]);
const LIE = put([["....ccccccc", "aaccccccccc", "aa..ccccccc"], 0, 11], [HEAD, 9, 9], [["cccccss"], 13, 13]); // the hands far out in front
const SIT = put([["..ccccc", ".cccccc", "ccccccc"], 3, 9], [["cccc....aa", "ccaaaaaaaa"], 3, 12], [HEAD, 5, 5]);
const SEEK = [ // sitting up, the hat on: both hands are empty, it pats the ground, the hand down and up
  hatted(put([SIT, 0, 0], [["ss..", ".cc."], 0, 8], [["..ss", ".cc.", "c..."], 9, 8]), HAT, 3, 5),
  ...[[["q...", ".q..", "..ss"], 14, 11], [["..ss", "qq.."], 14, 10]].map((arm) => hatted(put([["...ccc", "..cccc", ".ccccc", "cccccc"], 3, 8], [["cccc....aa", "ccaaaaaaaa"], 3, 12], [HEAD, 8, 8], arm), HAT, 6, 8)),
];
const FEEL = stamp(hatted(put([SIT, 0, 0], [["qq..", "..qs"], 9, 10]), HAT, 3, 5), put([["....sss", "...csss", "..c....", ".c.....", ".c.....", ".c.....", ".c.....", ".cc....", "..cc..."], 1, 0]), 0, 0); // a hand on the crown
const UPS = put([COAT[0], 1, 8], [LEGS[2], 1, 12], [HEAD, 7, 4], [["ss.......ss", "c.........c", ".c.......c.", "..c.....c.."], 4, 4]);
const LIE_HAT = hatted(LIE, HAT, 7, 9);
const WALKER = [...WITH, ...BARE, ...HOLD, ...FLOW, BEND, THINK, WHISTLE, ...TIP, DIVE, LIE, SIT, ...SEEK, FEEL, UPS, LIE_HAT];
const F = { WITH: 0, BARE: 4, HOLD: 8, FLOW: 12, BEND: 16, THINK: 17, WHISTLE: 18, TIP: 19, DIVE: 21, LIE: 22, SIT: 23, SEEK: 24, PAT: 25, FEEL: 27, UPS: 28, LIE_HAT: 29 };
// the dog, 16 × 11, facing right: it trots and sits
const DOG_TOP = [
  "..........bbb...",
  ".........bbbbb..",
  "a.......aabbkbbk",
  "a.......aabbbbbb",
  ".a......aabbbbll",
  "..bbbbbbbbbb....",
  "..bbbbbbbbll....",
  "..bbbbbbblll....",
];
const DOG = [
  [...DOG_TOP, "..a.b....a.b....", ".a...b..a...b...", ".a...b..a...b..."],
  [...DOG_TOP, "...ab.....ab....", "...ab.....ab....", "...ab.....ab...."],
  [ // sitting, proud
    "..........bbb...",
    ".........bbbbbk.",
    "........aabbkbbk",
    "........aabbbbbb",
    "........aabbbll.",
    ".......bbbbll...",
    ".....bbbbbbll...",
    "....bbbbbbbl....",
    "a..bbbbbbb.b....",
    "aa.bbbbbbb.b....",
    ".aaabbbbbb.bb...",
  ],
];
DOG[3] = fr(DOG[2], { 8: "...bbbbbbb.b....", 9: "a..bbbbbbb.b....", 10: "aaaabbbbbb.bb..." }); // the tail wags
const GUST = [["..ggggg.....", "............", "gggggggg..g.", "............", "....gggggg.."]];
const ART = { walker: { frames: WALKER, pal: RH_PAL }, hat: { frames: [HAT], pal: RH_PAL }, rim: { frames: [ON_RIM], pal: RH_PAL }, flowers: { frames: [FLOWERS], pal: RH_PAL }, dog: { frames: DOG, pal: RH_PAL }, gust: { frames: GUST, pal: RH_PAL, ring: false } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["windy", "windy-variant"], phase: ["dawn", "morning", "afternoon", "dusk"] };

function play(run) {
  let a, hat, rim, dog, flowers, out, worn = "with"; // out: where they leave; worn: what is on the walker's head: with, none, flowers
  // walks a to x, stepping through four (or n) frames from `from`; in short pieces, so that leaving need not wait long
  const stroll = async (S, go, who, x, speed, from, n = 4, dir = Math.sign(x - who.x) || who.d) => {
    S.pose(who, { from, n, ms: n * 9000 / speed }, dir);
    const x0 = who.x, k = Math.max(1, Math.ceil(Math.abs(x - x0) / 45));
    for (let i = 1; i <= k; i++) await go(S.slide(who, x0 + (x - x0) * i / k, Math.abs(x - x0) / k / speed * 1000));
  };
  // where a hat sits on the walker: `at` px ahead of the middle, its brim on row `brim`
  const headOf = (S, at = 0, brim = 4) => [a.x + at * a.d, S.y - (13 - brim) * 2];
  const drop = (x) => { if (x) x.el.remove(); return null; };
  const goHome = async (S) => {
    const d = S.d, far = (who) => Math.max(120, Math.abs(out - who.x) / 1.5);
    if (rim) { // the hat was on its edge: it lies down
      hat = S.add(sprites().hat, "hat");
      S.place(hat, rim.x, S.y, d);
      rim = drop(rim);
    }
    const gone = dog && stroll(S, $, dog, out, far(dog), 0, 2).then(() => { dog = drop(dog); });
    const loose = hat || flowers;
    if (loose) { // it catches the hat, its own or the dog's
      S.pose(a, F.UPS, Math.sign(loose.x - a.x) || d);
      await $(S.jump(loose, ...headOf(S), 24, 0, 450));
      drop(loose);
      worn = hat ? "with" : "flowers";
    }
    await stroll(S, $, a, out, far(a), worn === "with" ? F.HOLD : worn === "flowers" ? F.FLOW : F.BARE);
    await $(gone);
  };
  return skit(run, { w: 226, h: 30, max: 340, speed: 38, leave: goHome }, async (S) => {
    const d = S.d, go = (p) => S.go(p), wait = (ms) => S.go(S.wait(ms));
    const walk = (x, speed, from, n, dir) => stroll(S, go, a, x, speed, from, n, dir);
    a = S.add(sprites().walker, "walker");
    hat = rim = dog = flowers = null;
    worn = "with";
    out = S.leg.x1 + d * 44;
    await walk(S.X(0.24), 62, F.WITH);
    S.pose(a, F.WITH, d);
    await wait(300);
    const gust = S.add(sprites().gust, "gust");
    S.place(gust, a.x - d * 60, S.y - 12, d);
    S.fade(gust, 0, 0.9, 200);
    S.run.fx(gust.el, [S.at(gust, gust.x, gust.y), S.at(gust, a.x + d * 90, gust.y - 8)], { duration: 900, fill: "forwards" }).finished.then(() => gust.el.remove(), () => {});
    await wait(350);
    hat = S.add(sprites().hat, "hat");
    S.place(hat, ...headOf(S), d);
    S.pose(a, F.BARE, d);
    worn = "none";
    await go(S.jump(hat, a.x + d * 54, S.y, 34, 0, 800));
    rim = S.add(sprites().rim, "hat-on-rim"); // it comes down on the edge of its brim, and rocks
    S.place(rim, hat.x, S.y, d);
    hat = drop(hat);
    S.mark(a, "bang");
    S.run.fx(rim.el.sq, [0, 14, -10, 6, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 900 });
    await wait(900);
    hat = S.add(sprites().hat, "hat");
    S.place(hat, rim.x, S.y, d);
    rim = drop(rim);
    await wait(300);
    for (let i = 0; i < 2; i++) { // it bends for it: one step further
      await walk(hat.x - d * 22, 50, F.BARE);
      S.pose(a, F.BARE, d);
      await wait(250);
      S.pose(a, F.BEND, d);
      await wait(450);
      await go(S.jump(hat, hat.x + d * 20, S.y, 10, 0, 320));
      await wait(550);
      S.pose(a, F.BARE, d);
      await wait(200);
    }
    S.pose(a, F.THINK, d);
    S.mark(a, "ask");
    await wait(1000);
    S.pose(a, F.WHISTLE, -d); // looks away, strolls off, whistles
    await wait(300);
    S.mark(a, "note", { at: 8 });
    await walk(a.x - d * 24, 32, F.BARE, 4, -d);
    S.pose(a, F.WHISTLE, -d);
    S.mark(a, "note", { at: 8 });
    await wait(700);
    S.pose(a, F.TIP, d);
    await walk(hat.x - d * 44, 28, F.TIP, 2, d);
    S.pose(a, F.TIP, d);
    await wait(600);
    await go(S.jump(a, hat.x - d * 16, S.y, 18, F.DIVE, 420));
    S.land(a);
    S.pose(a, F.LIE, d);
    if (S.rare) { // this once the wind has the hat for good, and a dog knows what to do
      await go(S.jump(hat, S.leg.x1 + d * 30, S.y - 40, 30, 0, 800));
      hat = drop(hat);
      await wait(600);
      S.pose(a, F.SIT, d);
      await wait(700);
      S.mark(a, "drop");
      dog = S.add(sprites().dog, "dog");
      flowers = S.add(sprites().flowers, "flowers");
      const from = S.leg.x1 + d * 30, to = a.x + d * 56, ms = Math.abs(to - from) / 100 * 1000, mouth = (x) => [x - d * 20, S.y - 6];
      S.place(dog, from, S.y, -d);
      S.place(flowers, ...mouth(from), d);
      S.pose(dog, { from: 0, n: 2, ms: 240 }, -d);
      await go(Promise.all([S.slide(dog, to, ms), S.slide(flowers, mouth(to)[0], ms)]));
      S.pose(dog, 0, -d);
      await go(S.jump(flowers, flowers.x - d * 4, S.y, 4, 0, 350)); // puts it down
      await stroll(S, go, dog, to + d * 8, 30, 0, 2, -d);
      S.pose(dog, { from: 2, n: 2, ms: 360 }, -d);
      S.mark(dog, "heart");
      S.pose(a, F.BARE, d);
      await wait(900);
      await walk(flowers.x - d * 22, 36, F.BARE);
      S.pose(a, F.BEND, d);
      await wait(500);
      S.pose(a, F.UPS, d);
      await go(S.jump(flowers, ...headOf(S), 14, 0, 600));
      flowers = drop(flowers);
      worn = "flowers";
      S.pose(a, F.FLOW, d);
      await wait(1100);
      await walk(a.x - d * 40, 70, F.FLOW, 4, -d); // back the way it came, the dog behind it
      out = S.leg.x0 - d * 44;
      await Promise.allSettled([stroll(S, go, a, out, 90, F.FLOW), stroll(S, go, dog, out, 90, 0, 2)]);
      await go(); // both steps have ended: did the weather go?
      return;
    }
    await go(S.jump(hat, hat.x + d * 22, S.y, 12, 0, 320)); // out from under the hands
    await wait(700);
    await go(S.jump(hat, ...headOf(S, 4, 9), 30, 0, 800)); // and it hops onto the head by itself
    S.pose(a, F.LIE_HAT, d);
    hat = drop(hat);
    worn = "with";
    await wait(600);
    S.place(a, a.x + d * 8, S.y, d); // sits up: the head, and the hat on it, stay about where they were
    S.pose(a, F.SEEK, d);
    S.mark(a, "ask");
    await wait(1000);
    for (const dir of [-d, d]) { // pats the ground behind, and ahead
      S.place(a, a.x + dir * 8, S.y, dir); // turns round on the spot
      await go(S.hold([[a, [F.PAT, F.PAT + 1], dir]], 1000, 250));
    }
    S.pose(a, F.SEEK, d);
    S.mark(a, "ask");
    await wait(900);
    S.pose(a, F.FEEL, d);
    await wait(500);
    S.mark(a, "bang");
    await wait(900);
    S.pose(a, F.HOLD, d);
    await wait(700);
    await walk(out, 85, F.HOLD);
  });
}

defineSeason({
  id: "runaway-hat",
  name: "The runaway hat",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "windy", phase: "afternoon", band: "mild" },
    actor: { name: "the walker", select: '[data-sf-actor="walker"]' },
  },
  internals: { WHEN, WALKER, DOG, HAT, FLOWERS, F, RH_PAL, ART, sprites },
});
