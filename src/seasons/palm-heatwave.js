// palm-heatwave: everyday show, on a hot sunny or partly cloudy morning or afternoon with no holiday: someone drags a deckchair after the only patch of shade, moves the palm instead, and then the palm moves too
//
// Stateless; one act per sequence.

// ---- art: facing right, feet on the bottom row
const PALM_PAL = { ...PAL, G: "#2f7d32", L: "#63c74d" };
// the potted palm, 16 × 14
const CROWN = [
  ".....LL...LL....", "...LLGGL.LGGLL..", "..LGG..LGL..GGL.", ".LG..LLGGGLL..GL",
  "LG..LGG.b.GGL..G", "G..LG...b...GL..",
];
const POT = ["...dddddddddd...", "....rrrrrrrd....", "....rrrrrrrd....", ".....rrrrrd....."];
const TRUNK = [".......lb.......", ".......bb.......", ".......lb.......", ".......bb......."];
const PALM = [
  [...CROWN, ...TRUNK, ...POT],
  [...CROWN, ...TRUNK.slice(1), ...POT, "....aa....aa...."],
  [...CROWN, ...TRUNK.slice(2), ...POT, ".....s....s.....", "....aaa...aaa..."],
  [...CROWN, ...TRUNK.slice(2), ...POT, "...ss......s....", "..aaa......aaa.."],
];
const P = { STAND: 0, TOES: 1, FEET: 2, STEP: 3 };

// the one in the sun hat and shorts, 12 × 14
const STAND = [
  "....yyyy....", "...yyyyyy...", ".yyyyyyyyyy.", "....sssk....",
  "....ssss....", "...eeeeee...", "..seeeeees..", "..s.eeee.s..",
  "....uuuu....", "...uuuuuu...", "...uu..uu...", "...ss..ss...",
  "...ss..ss...", "...aa..aaa..",
];
const STRIDE = fr(STAND, { 10: "..uu....uu..", 11: "..ss....ss..", 12: ".ss......ss.", 13: ".aa......aaa" });
const back = { 5: "...eeeeee...", 6: "sseeeeees...", 7: "s...eeees..." };
const arms = { 5: "...eeeeee...", 6: "...eeesssss.", 7: "...eeeesssss" };
const SIT = [
  ...Array(3).fill("............"),
  "....yyyy....", "...yyyyyy...", ".yyyyyyyyyy.", "....sssk....",
  "....ssss....", "...eeeeee...", "..seeeeees..", "...uuuuuuu..",
  "...uuuuuuss.", "........ss..", "........aaa.",
];
const MAN = [STAND, STRIDE, fr(STAND, back), fr(STRIDE, back), fr(STAND, arms), fr(STRIDE, arms), SIT];
const M = { STAND: 0, DRAG: 2, CARRY: 4, SIT: 6 };

// the deckchair, 20 × 14 (32 with room for the fan), its high back on the left
const room = (rows) => rows.map((r) => `......${r.padEnd(26, ".")}`); // to one width, the fan's place on the left
const pad = (rows) => [...Array(14 - rows.length).fill("."), ...rows];
const EMPTY = pad([
  "bb", "brr", ".bb", ".brr",
  "..brr", "..bwww", "...bwww..........bb", "...b.rrrwwwrrrwwwbb",
  "....bbbbbbbbbbbbbb", ".....bb.....bb", "....b..bb.bb..b", "..bb.....b.....bbb",
]);
const DRAG_R = pad([
  "bb", "brr", ".bb", ".brr",
  "..brr...........bbb", "..bwww.........wwbb", "...bwww.....rrrwbb", "...b.rrrwwwrrbbbb",
  "....bbbbbbbbbbb", ".....bb....bb", "....b..bbbb", "..bb....bb",
]);
const DRAG_L = pad([
  "bb", "brrr", ".bwwr", "..bbwwr..........bb",
  "....bbrrwwwrrrwwwbb", "......bbbbbbbbbbbb", "........bb..bb", ".........bbb..b",
  ".........b.....bbb",
]);
const LIE = pad([
  "..yyy", ".yyyyy", "yyyyyyyy", ".brsssss",
  ".brrssee", "..brreeeee.....ss", "..bwwweeeeuuu.ss.aa", "...bwwweeuuuusssbaa",
  "...b.rrrwwwrrrwwwbb", "....bbbbbbbbbbbbbb", ".....bb.....bb", "....b..bb.bb..b",
  "..bb.....b.....bbb",
]);
const PEEK = fr(LIE, { 0: "..yyy", 1: ".yyyyy", 2: "yyyyyyy", 3: ".b.sssss", 4: ".brsnks", 5: ".brrsssee" });
const SIGH = fr(LIE, { 6: "..brreeeee.....ss", 4: ".brssseee", 5: "..brseeeeee....ss", 7: "..bwwwkeeeuuu.ss.aa" });
// turned to the camel, the fan held out behind the chair's back
const FAN = [".rwr.", "rwrwr", "wrwrw", ".wrw."];
const fan = (top, arm) => stamp(room(fr(PEEK, { 4: ".bsknss", 5: ".brsssseee" })), [...FAN, ...arm], 0, top);
const FOLDED = pad([".b.b.", ".brb.", ".brb.", ".bwb.", ".bwb.", ".brb.", ".brb.", ".bwb.", ".bwb.", ".brb.", ".brb.", ".b.b."].map((r) => `.......${r}`));
const CHAIR = [...[EMPTY, DRAG_R, DRAG_L, LIE, PEEK, SIGH].map(room), fan(0, ["..b..", "..b..", "..sssssssss"]), fan(3, ["..bsssssssss"]), room(FOLDED)];
const C = { EMPTY: 0, DRAG_R: 1, DRAG_L: 2, LIE: 3, PEEK: 4, SIGH: 5, FAN: 6, FOLD: 8 };

// the camel, 22 × 14
const CAMEL_A = [
  "................ll....", "...............llkll..", "...............llllll.", "......lll......ll.....",
  ".....lllll.....ll.....", "....lllllll....ll.....", "..lllllllllll.lll.....", ".lllllllllllllll......",
  "a.llllllllllllll......", "a..lllllllllll........", "...ll.a....ll.a.......", "...ll.a....ll.a.......",
  "...ll.a....ll.a.......", "...aa.aa...aa.aa......",
];
const CAMEL = [
  CAMEL_A,
  fr(CAMEL_A, { 10: "..ll...a..ll...a......", 11: ".ll.....all.....a.....", 12: ".ll.....all.....a.....", 13: ".aa.....aaa.....aa...." }),
  fr(CAMEL_A, { 0: "......................", 1: "......................", 2: "......................", 3: "......lll.........ll..", 4: ".....lllll.......llkll", 5: "....lllllll....lllllll", 6: "..lllllllllllllll....." }),
  fr(CAMEL_A, { 1: "...............llaall.", 2: "...............llllll.", 3: "......lll......ll.dd.." }),
];
const K = { STAND: 0, LOOK: 2, HAPPY: 3 };

const ART = { palm: { frames: PALM, pal: PALM_PAL }, man: { frames: MAN, pal: PAL }, chair: { frames: CHAIR, pal: PAL }, camel: { frames: CAMEL, pal: PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["hot"], phase: ["morning", "afternoon"] };
const REACH = 24, HELD = 18; // px: chair to whoever drags it, palm to whoever carries it

// The chair is folded and carried off, the palm sinks; step is S.go, or $ on leaving early.
async function goHome(S, st, step, speed) {
  const { man, chair, palm, camel, shade } = st, jobs = [];
  if (!st.faded) jobs.push(S.fade({ el: shade }, 1, 0, 900));
  st.faded = true;
  if (camel) jobs.push(S.off(camel, -S.d, speed));
  if (man) {
    if (st.carrying) { palm.y = S.y; await step(S.move(palm.el, [S.at(palm, palm.x, S.y - 6), S.at(palm, palm.x, S.y)], 200)); }
    if (st.lying) {
      st.lying = false;
      S.place(man, chair.x, S.y, S.d);
      S.pose(man, M.SIT, S.d);
      S.pose(chair, C.EMPTY, S.d);
      await step(S.fade(man, 0, 1, 150));
    }
    man.carry = null;
    await step(S.walk(man, S.leg, chair.x + ((man.x - chair.x) * S.d > 0 ? 1 : -1) * S.d * REACH, speed));
    const e = chair.x > man.x ? 1 : -1, x = man.x + e * 9, x0 = chair.x, out = S.leg.x0 - S.d * 60;
    S.pose(man, M.CARRY, e); // reaches for it while it folds
    S.pose(chair, C.FOLD, S.d);
    await step(S.wait(250));
    chair.x = x; chair.y = S.y - 6;
    await step(S.move(chair.el, [S.at(chair, x0, S.y), S.at(chair, x, chair.y)], 250));
    man.carry = e === S.d ? M.DRAG : M.CARRY;
    jobs.push(S.walk(man, S.leg, out, speed), S.slide(chair, out + e * 9, (Math.abs(x - e * 9 - out) / speed) * 1000));
  }
  S.pose(palm, P.STAND, S.d);
  jobs.push(S.down(palm, 600));
  await step(Promise.all(jobs));
}

function play(run) {
  const st = {};
  return skit(run, { w: 260, h: 30, max: 290, speed: 100, cycle: 360, leave: (S) => goHome(S, st, $, 150) }, async (S) => {
    const d = S.d, at = (u) => S.leg.x0 + d * u;
    const PX = at(205), spots = [PX - d * 44, PX - d * 84, PX - d * 124]; // the palm, and where the chair goes
    const shade = (st.shade = document.createElement("div")), sat = (x, k) => ({ transform: `translate(${Math.round(x - 38)}px,${Math.round(S.y - 5)}px) scaleX(${k})` });
    shade.dataset.sfTied = "";
    shade.dataset.palmShade = "";
    shade.style.cssText = "position:absolute;left:0;top:0;width:76px;height:7px;border-radius:50%;background:rgba(20,24,60,.5);pointer-events:none";
    let sx = spots[0];
    Object.assign(shade.style, sat(sx, 1));
    S.floor.appendChild(shade);
    const slide = (x, ms, k = 1) => { const x0 = sx; sx = x; return S.move(shade, [sat(x0, 1), sat(x, k)], ms, "ease-in-out"); };
    const palm = (st.palm = S.add(sprites().palm, "palm"));
    S.place(palm, PX, S.y + palm.h, d);
    S.fade({ el: shade }, 0, 1, 800);
    await S.go(S.up(palm, null, 800));
    await S.go(S.wait(300));

    const man = (st.man = S.add(sprites().man, "man", { n: 2 }));
    const chair = (st.chair = S.add(sprites().chair, "chair"));
    S.place(chair, man.x - d * REACH, S.y, d);
    S.pose(chair, C.DRAG_R, d);
    // whoever drags leads, the chair comes along at the same pace
    const drag = async (x, side) => {
      man.carry = M.DRAG;
      S.pose(chair, side > 0 ? C.DRAG_R : C.DRAG_L, d);
      const to = x + side * d * REACH, ms = (Math.abs(to - man.x) / man.speed) * 1000;
      await S.go(Promise.all([S.walk(man, S.leg, to), S.slide(chair, x, ms)]));
      man.carry = null;
      S.pose(man, M.STAND, side * d);
      S.pose(chair, C.EMPTY, d);
    };
    const lie = async () => {
      await S.go(S.walk(man, S.leg, chair.x));
      S.pose(man, M.SIT, d);
      await S.go(S.wait(250));
      st.lying = true;
      S.pose(chair, C.LIE, d);
      await S.go(S.fade(man, 1, 0, 150));
    };
    const rise = async () => {
      st.lying = false;
      S.place(man, chair.x, S.y, d);
      S.pose(man, M.SIT, d);
      S.pose(chair, C.EMPTY, d);
      await S.go(S.fade(man, 0, 1, 150));
      await S.go(S.wait(150));
    };
    const peek = async (ms) => { S.pose(chair, C.PEEK, d); await S.go(S.wait(ms)); };

    await drag(spots[0], 1);
    await S.go(S.wait(200));
    await lie();
    S.mark(chair, "heart", { at: -12 });
    await S.go(S.wait(500));
    for (const [i, ms] of [[1, 1200], [2, 1000]]) { // the shade goes on, the chair after it
      await S.go(slide(spots[i], ms));
      await S.go(S.wait(300));
      await peek(i === 1 ? 700 : 400);
      await rise();
      await S.go(S.walk(man, S.leg, chair.x - d * REACH));
      await drag(spots[i], -1);
      await lie();
      await S.go(S.wait(150));
    }

    await S.go(slide(spots[2] - d * 36, 1000)); // once more, and that is enough
    await peek(500);
    await rise();
    await S.go(S.walk(man, S.leg, chair.x + d * REACH));
    S.pose(man, M.STAND, d);
    S.mark(man, "drop");
    await S.go(S.wait(400));
    await S.go(S.walk(man, S.leg, PX - d * HELD));
    S.pose(man, M.CARRY, d);
    st.carrying = true;
    palm.y = S.y - 6;
    await S.go(S.move(palm.el, [S.at(palm, PX, S.y), S.at(palm, PX, palm.y)], 350));
    const to = spots[2] + d * (52 - HELD), ms = (Math.abs(man.x - to) / 70) * 1000; // backwards with it
    S.pose(man, { from: M.CARRY, n: 2, ms: 320 }, d);
    await S.go(Promise.all([S.slide(man, to, ms), S.slide(palm, to + d * HELD, ms), slide(spots[2], ms)]));
    S.pose(man, M.CARRY, d);
    st.carrying = false;
    palm.y = S.y;
    await S.go(S.move(palm.el, [S.at(palm, palm.x, S.y - 6), S.at(palm, palm.x, S.y)], 350));
    await lie();
    await S.go(S.wait(250));
    S.pose(chair, C.SIGH, d);
    S.mark(chair, "note", { at: -12 });
    await S.go(S.wait(750));
    S.pose(chair, C.LIE, d);

    await S.go(S.wait(700)); // the palm waits a moment
    S.pose(palm, P.TOES, d);
    await S.go(S.wait(300));
    S.pose(palm, P.FEET, d);
    await S.go(S.wait(450));
    const step = spots[2] + d * 36;
    S.pose(palm, { from: P.FEET, n: 2, ms: 360 }, d);
    await S.go(S.slide(palm, step, 1100));
    S.pose(palm, P.FEET, d);
    await S.go(S.wait(350));
    S.pose(palm, P.STAND, d);
    S.mark(palm, "heart"); // it likes the shade too
    await S.go(S.wait(1000));

    if (S.rare) { // a camel has seen the shade
      const camel = (st.camel = S.add(sprites().camel, "camel", { n: 2, speed: 45 }));
      await S.go(S.walk(camel, S.leg, at(4)));
      S.pose(camel, K.LOOK, d);
      S.mark(camel, "bang", { at: 14 });
      await S.go(S.wait(900));
      await S.go(Promise.all([S.walk(camel, S.leg, at(26)), slide(at(61), 900, 1.5)])); // the shade stretches to its hind legs
      S.pose(camel, K.HAPPY, d);
      await S.go(S.wait(500));
      for (let i = 0; i < 5; i++) await S.go(S.hold([[chair, [C.FAN, C.FAN + 1], d]], 520, 260));
      S.pose(chair, C.PEEK, d);
      await S.go(S.wait(300));
    }
    await goHome(S, st, S.go, S.rare ? 110 : 90);
  });
}

defineSeason({
  id: "palm-heatwave",
  name: "The palm in the heatwave",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "hot" },
    actor: { name: "the palm", select: '[data-sf-actor="palm"]' },
  },
  internals: { WHEN, PALM, MAN, CHAIR, CAMEL, P, M, C, K, ART, sprites },
});
