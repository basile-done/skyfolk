// late-cockerel: everyday show, at dawn in fair weather with no holiday: a cockerel sleeps through the sunrise on one leg, a chick pecks it awake, and it crows with great dignity, far too late
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the cockerel 22 × 14, facing right, feet on the bottom row
const COCK_PAL = { ...PAL, h: "#f2a12e", b: "#b4461f", a: "#7a2a16", t: "#1d5560", T: "#2f9482", y: "#f7c21c", Y: "#c08a12" }; // neck, body, wing, tail, beak and legs
const BODY = [
  "......................",
  "......................",
  "....ttt...............",
  "..ttTTTt..............",
  ".tTTt.TTt.............",
  "tTt.tt.TTt............",
  "tT.tTTt.TTt...........",
  "tT.tT.TtTTTbbbhhhh....",
  "tT.T..T.TTbbbbbhhhb...",
  "T..T....Tbbaaaabbbb...",
  "..........bbaaabbbb...",
  "......................",
  "......................",
  "......................",
];
const ONE_LEG = { 11: "............Y...y.....", 12: "................y.....", 13: "................yyy..." };
const TWO_LEGS = { 11: ".............Y..y.....", 12: ".............Y..y.....", 13: ".............YY.yy...." };
const HEAD = [
  ".r.r.r..",
  ".rrrrr..",
  ".hhhhh..",
  ".hhhkhyy",
  ".hhhhhy.",
  ".hhhhrr.",
  ".hhh.rr.",
  "hhhhh...",
  "hhhhh...",
];
const WIDE_EYE = fr(HEAD, { 2: ".hhnnh..", 3: ".hhnkhyy" });
const AWAY_HEAD = mirror(fr(HEAD, { 3: ".hhkkhyy" }));
const SUNK = [ // the head down on the chest, the eye shut
  "..r.r....",
  ".rrrrr...",
  ".hhhhhr..",
  "hhhhhhh..",
  "hhhkkhhh.",
  "hhhhhhhy.",
  "hhhhhrryy",
  ".hhhhrry.",
];
const CROW_HEAD = [ // neck up, beak wide open
  ".......yy",
  ".r.r..yy.",
  ".rrrryy..",
  ".hhhhh...",
  ".hhkkh...",
  ".hhhhyy..",
  ".hhhh.yy.",
  "hhhhrr.yy",
  "hhhhrr...",
];
const body = (legs) => fr(BODY, legs);
const CHEST = { 8: "tT.T..T.TTbbbbbhhhbb..", 9: "T..T....Tbbaaaabbbbbb.", 10: "..........bbaaabbbbb.." };
const COCK = [
  stamp(body(ONE_LEG), SUNK, 13, 2),
  stamp(body(TWO_LEGS), WIDE_EYE, 13, 1),
  stamp(body(TWO_LEGS), mirror(HEAD), 11, 1),
  stamp(body({ ...TWO_LEGS, ...CHEST }), HEAD, 14, 0),
  stamp(body({ ...TWO_LEGS, ...CHEST }), CROW_HEAD, 13, 0),
  stamp(body({ ...TWO_LEGS, ...CHEST }), AWAY_HEAD, 12, 0),
];
const R = { SLEEP: 0, START: 1, BACK: 2, PROUD: 3, CROW: 4, AWAY: 5 };

// ---- the chick, 12 × 12
const CHICK_PAL = { ...PAL, y: "#ffdc3d", Y: "#e0a312", O: "#f0701c" };
const STAND = [
  "............",
  ".....yyy....",
  "....yyyyy...",
  "....yyyky...",
  "....yyyyyOO.",
  "y...yyyyy...",
  "yy.yyyyyy...",
  "yyyYYYyyyy..",
  ".yyyYYyyyy..",
  "..yyyyyyy...",
  "....O..O....",
  "....OO.OO...",
];
const UP = fr(STAND, { 0: "..........O.", 1: ".....yyy.OO.", 2: "....yyyyyO..", 3: "....yykyy...", 4: "....yyyyy..." });
const SKY = fr(STAND, { 0: "........O...", 1: "...yyy..OO..", 2: "..yyyyyyOO..", 3: "..yyyykyO...", 4: "..yyyyyyy...", 5: "y..yyyyyy..." });
const PECK = [ // tipped forward: rump and tail high behind, the beak right down under the cockerel
  "............",
  "............",
  "............",
  "y...........",
  "yy.yyy......",
  "yyyyyyy.....",
  ".yyyyyyy....",
  ".yYYYyyy....",
  "..yYYyyyyy..",
  "...yyyyyyky.",
  "....O.O.yyOO",
  "...OO.OO..OO",
];
const PUFF = [
  "............",
  "....yyyy....",
  "...yyyyyy...",
  "..yyyyykyy..",
  ".yyyyyyyyyOO",
  "yyyyyyyyyy..",
  "yyYYYyyyyyy.",
  "yyyYYYyyyyy.",
  "yyyyyyyyyyy.",
  ".yyyyyyyyy..",
  "...O...O....",
  "...OO..OO...",
];
const PIPE = fr(PUFF, { 0: "..........O.", 1: "....yyyy.OO.", 2: "...yyyyyOO..", 3: "..yyyykyy...", 4: ".yyyyyyyyOO.", 5: "yyyyyyyyy.OO" });
const CHICK = [
  STAND,
  fr(STAND, { 10: "...O....O...", 11: "..OO....OO.." }),
  STAND,
  fr(STAND, { 10: "......O.....", 11: ".....OOO...." }),
  UP, SKY, PECK, PUFF, PIPE,
];
const C = { STAND: 0, UP: 4, SKY: 5, PECK: 6, PUFF: 7, CROW: 8 };
const NOTE = ["..rr.", "..r.r", "..r..", "rrr..", "rrr.."];
const ART = { cockerel: { frames: COCK, pal: COCK_PAL }, chick: { frames: CHICK, pal: CHICK_PAL }, note: { frames: [NOTE], pal: PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy", "windy", "windy-variant"], phase: ["dawn"] };
const BACK_OFF = 37, REACH = 24; // px from the cockerel's middle to the chick's: standing clear, and pecking its leg

// The weather turned: the head goes back under, the cockerel fades, the chick runs off.
async function backToSleep(S) {
  const { bird, chick } = S;
  if (!bird) return;
  S.pose(bird, R.SLEEP);
  await $(S.wait(300));
  await $(Promise.all([S.fade(bird, +getComputedStyle(bird.el).opacity, 0, 900), chick ? S.off(chick, -S.d, 130) : true]));
}

function play(run) {
  return skit(run, { w: 130, h: 32, max: 340, speed: 45, leave: backToSleep }, async (S) => {
    const face = -S.d; // the cockerel faces the end the chick comes from
    const bird = S.bird = S.add(sprites().cockerel, "cockerel");
    S.place(bird, S.X(0.5), S.y, face);
    S.pose(bird, R.SLEEP, face);
    bird.el.style.opacity = 0;
    const snore = () => { S.mark(bird, "zed", { at: 16 }); S.run.fx(bird.el.sq, [0, 1, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 900 }); };
    const crow = async (a, at) => { // two notes, one after the other, the second further out
      for (const k of [0, 1]) {
        rise(S.run, S.floor, sprites().note, a.x + a.d * (at + k * 14), a.y - a.h + 4 - k * 6, { up: 9, ms: 2200, dx: 0 });
        await S.go(S.wait(k ? 1200 : 500));
      }
    };
    await S.go(S.fade(bird, 0, 1, 800));
    snore();
    await S.go(S.wait(900));
    const chick = S.chick = S.add(sprites().chick, "chick", { cycle: 340 });
    const far = bird.x + face * BACK_OFF, near = bird.x + face * REACH;
    await S.go(S.walk(chick, S.leg, far));
    snore();
    await S.go(S.wait(400));
    S.pose(chick, C.UP);
    await S.go(S.wait(1200));
    const peck = async () => {
      S.pose(chick, C.PECK);
      await S.go(S.slide(chick, near, 160));
      await S.go(S.wait(240));
      await S.go(S.slide(chick, far, 160)); // drawn back before it straightens up
      S.pose(chick, C.STAND);
      await S.go(S.wait(120));
    };
    await peck();
    S.pose(chick, C.UP);
    snore(); // nothing
    await S.go(S.wait(1200));
    await peck();
    await S.go(S.wait(200));
    await peck();
    S.pose(chick, C.UP);
    await S.go(S.wait(900));

    if (S.rare) { // it gives up, and does the job itself
      snore();
      S.pose(chick, C.STAND);
      await S.go(S.wait(600));
      S.pose(chick, C.PUFF);
      await S.go(S.wait(900));
      S.pose(chick, C.CROW);
      await crow(chick, 16);
      await S.go(S.wait(800)); // the note fades first
      S.pose(chick, C.STAND);
      snore();
      await S.go(S.wait(900));
    } else {
      S.pose(bird, R.START); // it starts
      S.mark(bird, "bang", { at: 6 });
      await S.go(S.wait(700));
      S.pose(bird, R.BACK); // one way, the other, and back again
      await S.go(S.wait(600));
      S.pose(bird, R.START);
      await S.go(S.wait(600));
      S.pose(bird, R.PROUD); // chest out, neck up
      await S.go(S.wait(900));
      S.pose(bird, R.CROW);
      S.pose(chick, C.STAND);
      await crow(bird, 26);
      S.pose(bird, R.PROUD);
      await S.go(S.wait(600));
      S.pose(chick, C.SKY); // the sun has been up for some time
      await S.go(S.wait(1300));
      S.pose(chick, C.UP);
      await S.go(S.wait(900));
      S.pose(bird, R.AWAY);
      await S.go(S.wait(1400));
    }
    S.pose(bird, R.SLEEP); // and it nods off again
    await S.go(S.wait(700));
    await S.go(Promise.all([S.fade(bird, 1, 0, 1100), S.off(chick, -S.d, 120)]));
  });
}

defineSeason({
  id: "late-cockerel",
  name: "The cockerel who overslept",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "dawn", band: "mild" },
    actor: { name: "the cockerel", select: '[data-sf-actor="cockerel"]' },
  },
  internals: { WHEN, COCK, CHICK, R, C, ART, sprites },
});
