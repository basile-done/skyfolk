// carrot-thief: everyday show, on a snowy day with no holiday: a mouse tiptoes along with a carrot longer than itself and stops whenever it thinks it is being watched
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 30 × 14, facing right, feet on the bottom row
const MOUSE_PAL = { ...PAL, m: "#9c97a6", M: "#6e6978", i: "#f29cab", q: "#f58c1f", Q: "#c25a14", h: "#8fd05f" };
const HEAD = [
  "..mmmm......",
  ".miiiim.....",
  ".miiiim.....",
  ".miiiim.....",
  "..mmmmmmm...",
  "..mmmmmkmm..",
  "..mmmmmmmmii",
  "...mmwwwwwi.",
];
const BACK = [ // the head up and round over its shoulder, wide-eyed
  "......mmmm..",
  ".....miiiim.",
  ".....miiiim.",
  "...mmmiiiim.",
  ".mmkkmmmmm..",
  "immkkmmmmm..",
  ".wwwwmmmm...",
];
const BODY = ["..mmmm..", ".mmmmmm.", ".mmmmmm.", ".mmmmmm.", ".mmmmmm.", ".mmmwwm.", ".mmmmm.."]; // its back shows over the carrot
const TUFT = [ // the green end, trailing
  "ee....",
  ".he...",
  "ee.he.",
  ".heeee",
  "..heee",
  "ee.ee.",
  ".h....",
];
const CARROT = [ // thick at the tuft, thin at the tip
  ".qqqqqQqqqqqqqq..........",
  "qqqqqqQqqqqqQqqqqqq......",
  "qqqqqqqqqqqqQqqqqQqqqqqqq",
  ".QQQQQQQQQQQQQQQ.........",
];
const NEAR_PAW = ["MM.....", ".MM....", "..MMii.", "....ii."]; // round the carrot from below
const FAR_PAW = ["MMMii", "...ii"]; // and over its top, further along
const LEGS = {
  stand: ["..M..m...", "..M..m...", "..ii.ii.."],
  near: ["..M..m...", ".M....m..", ".ii...ii."],
  nearUp: ["...M.mm..", "...M..ii.", "...ii...."],
  far: ["..m..M...", ".m....M..", ".ii...ii."],
  farUp: ["...m.MM..", "...m..ii.", "...ii...."],
  cocked: ["..m..MMMii", "..m.......", ".ii......."], // one foot in the air
};
// The carrot and its tuft, `dy` rows down.
const laden = (g, dy) => stamp(stamp(g, CARROT, 5, 7 + dy), TUFT, 0, 5 + dy);
function mouse(legs, dy = 0, head = HEAD, hx = 12) {
  let g = stamp(blank(30, 14), ["....iiiiii", "ii.i......", ".ii......."], 2, 11); // the tail
  g = stamp(g, LEGS[legs], 10, 11);
  g = stamp(g, BODY, 8, 5 + dy);
  g = stamp(laden(g, dy), head, hx, Math.max(0, dy));
  return stamp(stamp(g, NEAR_PAW, 12, 7 + dy), FAR_PAW, 21, 8 + dy);
}
const FACE = [ // from the front
  ".mmmm.........mmmm.",
  "miiiim.......miiiim",
  "miiiimmmmmmmmmiiiim",
  ".miimmmmmmmmmmmiim.",
  "..mmmmmmmmmmmmmmm..",
  "...mmmmmmmmmmmmm...",
  "...mmmmmmmmmmmmm...",
  "....mmmmmiimmmm....",
  ".....mmwwwwwmm.....",
];
const EYES = fr(FACE, { 4: "..mmwwwmmmmmwwwmm..", 5: "...mwkwmmmmmwkwm...", 6: "...mwwwmmmmmwwwm..." }); // wide-eyed
const UPRIGHT = [ // the carrot on its tip, both paws round it
  ".ee.h.ee.", "..ehehe..", "...ehe...", "..qqqqq..", ".qqqqqqq.", ".qqqqQqq.", ".qqqqqqq.", ".qQQqqqq.",
  "..qqqqq..", "iiqqqqqii", "miiqQqiim", "...qqq...", "...qqq...", "....q....",
];
// The mouse facing us: its head at column hx, the carrot at column cx.
const front = (hx, cx, face = FACE) => stamp(stamp(stamp(blank(30, 14), ["..mmmmmmm..", ".mmmwwwmmm.", "iiii...iiii"], 9, 11), face, hx, 2), UPRIGHT, cx, 0);
const SLINK = [ // empty-pawed, the head down, the ears drooping
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............mmm.............",
  ".........mmm.miiim............",
  ".......mmmmmmmiiim............",
  "......mmmmmmmmmimmm...........",
  "......mmmmmmmmmmmmmmm.........",
  "......mmmmmmmmmmmmmkmm........",
  ".....imMmmwwwwmmmmmmmmmi......",
  "....ii.MM...mm..mwwww.........",
  "iiiii..ii....ii..ii...........",
];
const MOUSE = [
  mouse("near", 1), mouse("nearUp"), mouse("far", 1), mouse("farUp"),
  mouse("stand"), mouse("cocked", -1, BACK, 7), front(5, 11), front(3, 20, EYES), front(1, 11, EYES),
  SLINK, fr(SLINK, { 12: ".....iMM....mm..mwwww.........", 13: "iiiii.ii......iiii............" }),
];
const F = { STAND: 4, LOOK: 5, HIDE: 6, SEEN: 7, PEEK: 8, SLINK: 9 };
const LOOSE = [laden(blank(30, 14), 0)]; // the carrot on its own, where the mouse had it
const ARM = [ // a snowman's stick arm, its twig hand open and shut, then a finger wagging; row 4 is at the carrot's tip
  [
    ".aa.....................................",
    "...a....................................",
    "....a........................a..........",
    ".....a........................a.........",
    "aaaaaaabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    ".....a..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "....a...................................",
    "...a....................................",
    ".aa.....................................",
  ],
  [
    "........................................",
    "........................................",
    "aaaa.........................a..........",
    "....a.........................a.........",
    ".....aabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    "....a...aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "aaaa....................................",
    "........................................",
    "........................................",
  ],
];
for (const x of [[7, 8, 9, 10], [11, 11, 11, 11]]) ARM.push(x.reduce((g, c, i) => stamp(g, ["bb"], c, i), ARM[1]));
const ART = { mouse: { frames: MOUSE, pal: MOUSE_PAL }, carrot: { frames: LOOSE, pal: MOUSE_PAL }, arm: { frames: ARM, pal: MOUSE_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["snowy"] };
const TIPTOE = 26, HURRY = 58, FLEE = 130; // px/s

function play(run) {
  return skit(run, { w: 150, h: 30, max: 320, stand: F.STAND, speed: TIPTOE, leave: async (S) => {
    const a = S.mouse;
    if (!a || S.robbed) return;
    a.cycle = 260; // it runs, carrot and all
    const d = S.arm ? -S.d : S.d; // not into the stick arm: back the way it came
    const far = Math.abs((S.arm ? S.leg.x0 : S.leg.x1) - a.x) + a.w;
    await $(Promise.all([S.off(a, d, Math.max(FLEE, far / 2.5)), S.arm && S.slide(S.arm, S.arm.x + S.d * 130, 900, "ease-in")]));
  } }, async (S) => {
    const a = S.mouse = S.add(sprites().mouse, "mouse", { n: 4, cycle: 560 });
    await S.go(S.come(a, 0.3));
    await S.go(S.wait(250));
    S.pose(a, F.LOOK); // who's there?
    await S.go(S.wait(1700));
    S.pose(a, F.STAND);
    await S.go(S.wait(450));
    await S.go(S.come(a, 0.5));
    S.pose(a, F.SEEN); // it has been seen
    S.mark(a, "bang", { ms: 900 });
    await S.go(S.wait(1000));
    for (const [f, ms] of [[F.HIDE, 1000], [F.PEEK, 800], [F.HIDE, 700]]) { // nobody here
      S.pose(a, f);
      await S.go(S.wait(ms));
    }
    S.pose(a, F.STAND);
    await S.go(S.wait(700));
    a.cycle = 320;
    if (!S.rare) {
      await S.go(S.off(a, S.d, HURRY));
      return;
    }
    const at = S.X(1) - S.d * 68; // the tip 40 px short of the far end
    await S.go(S.walk(a, S.leg, at, HURRY));
    await S.go(S.wait(350));
    const loose = S.add(sprites().carrot, "carrot"), arm = S.arm = S.add(sprites().arm, "snowarm");
    S.pose(loose, 0);
    S.pose(arm, 0);
    S.place(arm, at + S.d * 180, S.y);
    await S.go(S.slide(arm, at + S.d * 62, 900, "ease-out"));
    await S.go(S.wait(300));
    S.pose(arm, 1); // got it
    await S.go(S.wait(600));
    await S.go(S.hold([[arm, [2, 3]]], 1500, 250)); // tut, tut
    S.pose(arm, 1);
    await S.go(S.wait(500));
    for (const [dx, ms] of [[7, 180], [-8, 260], [7, 180], [-8, 260], [9, 200]]) { // a tug
      await S.go(Promise.all([S.slide(a, a.x + S.d * dx, ms, "ease-in-out"), S.slide(arm, arm.x + S.d * dx, ms, "ease-in-out")]));
    }
    S.robbed = true; // it lets go
    S.place(loose, a.x, S.y);
    S.pose(a, F.SLINK);
    await S.go(Promise.all([S.slide(arm, arm.x + S.d * 130, 1100, "ease-in"), S.slide(loose, loose.x + S.d * 130, 1100, "ease-in")]));
    await S.go(S.wait(900));
    const home = S.leg.x0 - S.d * (a.w / 2 + 2);
    S.cycle(a, F.SLINK, 2, 640, -S.d);
    await S.go(S.slide(a, home, (Math.abs(home - a.x) / 34) * 1000));
  });
}

defineSeason({
  id: "carrot-thief",
  name: "The carrot thief",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "snowy", phase: "afternoon", band: "freezing" },
    actor: { name: "the mouse", select: '[data-sf-actor="mouse"]' },
  },
  internals: { WHEN, MOUSE, F, LOOSE, ARM, ART, sprites },
});
