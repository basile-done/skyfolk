// lizard-sunbath: everyday show, on a warm or hot sunny day with no holiday: a lizard lies down in the sun, finds the card hot, sunbathes on two feet at a time, then on its back in sunglasses
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 32 × 12, facing right, feet on the bottom row (empty top rows and the right end left out)
const LIZ_PAL = { ...PAL, G: "#5cb83a", D: "#2f6e2b", L: "#a6e264", Y: "#e8e78a", q: "#ff7088", h: "#ff4a2e" }; // h: a hot sole
const PAL2 = { ...LIZ_PAL, G: "#38b5a0", D: "#1f6a62", L: "#8fe6d0" }; // the neighbour with the towel
const liz = (rows) => [...blank(32, 12 - rows.length), ...rows.map((r) => r.padEnd(32, "."))];

const BODY = [
  "....................LLL",
  "...................LnkLL",
  ".G........LLLLLLL.GGGGGGGGG",
  "G.......LLGGGGGGGGGGGGGGGGGG",
  "GG....GGGGGGGGGGGGGGGGYYYY",
  ".GGGGGGGGGYYYYYYYYGG",
];
const STAND = [...BODY, "........GG..DD....GG..DD", ".......GGGG.DDD..GGGG.DDD"];
const RUN = [...BODY, ".........DD.GG.....DD.GG", "........DDD..GGG..DDD..GGG"];
const TIP = [...BODY, "........G....D.....G....D", "........G....D.....G....D", "........GG...DD....GG...DD"];
const TIP2 = [...BODY, ".........D..G.......D..G", "........D....G.....D....G", "........DD...GG....DD...GG"];
const LOOK = [
  "......................GG",
  ".....................GGGGG",
  "....................LnkGG",
  "...................GGGGYY",
  "..........LLLLLLLGGGGGYY",
  ".G......LLGGGGGGGGGGGG",
  "G.....GGGGGGGGGGGGGGGG",
  "GGGGGGGGGGYYYYYYYYGG",
  "........GG..DD....GG..DD",
  ".......GGGG.DDD..GGGG.DDD",
];
const flat = (head) => [...head,
  ...BODY.slice(2, 4),
  "GG...GGGGGGGGGGGGGGGGGYYYY",
  ".GGGGGGGGGGYYYYYYGGGGGG",
  "....GGG...DDD....GGG...DDD",
];
const FLAT = flat(["....................LLL", "...................LkkkL"]); // eyes shut
const PEEK = flat([".....................nnn", "....................LnkkL", "...................GnnnGG"]); // one eye open, wide
const PANT = [ // up off the hot card, mouth open, tongue out
  "....................LLL",
  "...................LnkLLGGG",
  ".G........LLLLLLL.GGGGGGGGGGG",
  "G.......LLGGGGGGGGGGGGkkkk",
  "GG....GGGGGGGGGGGGGGGGkqqqqq",
  ".GGGGGGGGGYYYYYYYYGG.YYYYqqq",
  "........G....D.....G....Dqqq",
  "........G....D.....G....D.q",
  "........GG...DD....GG...DD",
];
const OUCH = [ // in the air, legs out, all four soles red
  "....................nnnn",
  "G..................LnnkkL",
  "GG.................LnnkkLGG",
  ".GG.......LLLLLLL.GGGGGGGGGG",
  "..GG....LLGGGGGGGGGGGGkkk",
  "...GGGGGGGGGGGGGGGGGGGkkkk",
  ".....GGGGGYYYYYYYYGGGGYYYY",
  "...hGGG....DD....GG....DDDh",
  "..hhh......hhhh.hhhh...hhh",
];
const HOT_A = [ // the front pair up
  "....................LLL",
  "...................LnkLLL",
  "..................GGGGGGGGG",
  "................LLGGGGGGGGGG.h.h",
  "..............LLGGGGGGYYYY..hhhh",
  "............LLGGGGGGGY.......GG",
  "..........LLGGGGGGGGGGGGGGGGGG",
  "........LLGGGGGGGGYYY.GGGG",
  ".G....GGGGGGGGGYYYYDDDD...h.h",
  "G...GGGGGGGGGYYY...DDDDDDhhhh",
  "GG.GGGGGG.DD...........DDhh",
  ".GGGG.GGGG.DDDD",
];
const HOT_B = [ // the hind pair up, nearly a handstand
  "......h.h",
  ".G....hhhh.h.h",
  "G......GG..hhhh",
  "GG.....GGG..DD",
  "GGG.....GGG.DDLL",
  ".GGGGGGGGGGGGGGGLL",
  "..GGGGGGGGGGGGGGGGLLLLL",
  "....YYGGGGGGGGGGGGGLnkLL",
  ".......YYYYGGGGGGGGGGGGGGG",
  "..........YYYYGGGGGGGGGGGGG",
  "..............GG...DDYYYY",
  "..............GGGG.DDDD",
];
const legs = [ // all four in the air
  "...h.h.h.h............h.h.h.h",
  "...hhh.hhh............hhh.hhh",
  ".....GG..DD..........DD..GG",
  ".......GG.DD........DD.GG",
  "........GG.DD......DD.GG",
];
const back = (head) => [...legs, // on its back, belly up, the head (from column 21 on) propped
  ...head.map((r, i) => (i ? "........YYYYYYYYYYYYY" : ".".repeat(21)) + r),
  ".......YYYYYYYYYYYYYYGGGGGGGGGG",
  ".GG.GGGGGGGGGGGGGGGGGGGGGGGGG",
  "GGGGGGGGGGGGGGGGGGGGGGGGGG",
];
const BACK = back(["....LLL", "..LnkLLL", ".GGGGGGGG", "GGGGGGGGG"]);
const REACH = back(["....LLLkk", "..LnkLLkkkk", ".GGGGGGGGkk", "GGGGGGGGDD"]);
const GLASS = [".kkkkkkkkk", "GkkkGGkkk"];
const SHADES = back(["", ".nkkk.nkkk", ...GLASS]);
const OVER = back(["..nnn.nnn", "..nkn.nkn", ...GLASS]); // the glasses down the nose
const LIZ = [STAND, RUN, TIP, TIP2, LOOK, FLAT, PEEK, PANT, HOT_A, HOT_B, BACK, REACH, SHADES, OVER, OUCH].map(liz);
const F = { STAND: 0, RUN: 1, TIP: 2, TIP2: 3, LOOK: 4, FLAT: 5, PEEK: 6, PANT: 7, HOT_A: 8, HOT_B: 9, BACK: 10, REACH: 11, SHADES: 12, OVER: 13, OUCH: 14 };
const FLY = [[".nn...", "..nn..", "kkkkrr", ".kkkr."], ["......", "nnnn..", "kkkkrr", ".kkkr."]];
const HEAT = [["o..", "oo.", ".oo", "..o", ".oo", "oo.", "o..", "oo.", ".oo", "..o"]]; // hot air
const ROLL = [["rrrrr", "rwwwr", "rwrwr", "rwwwr", "rrrrr"]];
const stripe = "rrrwww".repeat(7).slice(0, 37);
const TOWEL = [[stripe, stripe, stripe, "w.".repeat(18) + "w"]];
const ART = { lizard: { frames: LIZ, pal: LIZ_PAL }, friend: { frames: LIZ, pal: PAL2 }, fly: { frames: FLY, pal: PAL }, heat: { frames: HEAT, pal: { o: "#f4552c" } }, roll: { frames: ROLL, pal: PAL }, towel: { frames: TOWEL, pal: PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["warm", "hot"], phase: ["morning", "afternoon"] };

const both = (...l) => Promise.all(l).then((r) => r.every(Boolean));
// Over onto its back, or back again: it rolls in a little hop.
const roll = (S, a, frame) => both(
  S.move(a.el.sq, [{ transform: "none" }, { transform: "translateY(-14px) scaleY(.15)" }, { transform: "none" }], 500),
  S.wait(250).then((ok) => { if (ok) S.pose(a, frame); return ok; }),
);
// Hot air wavers up out of the edge behind the lizard, until a.hot is off.
const heat = async (S, a) => {
  const air = document.createElement("div");
  air.style.cssText = "position:absolute;left:0;top:0";
  S.floor.prepend(air);
  a.hot = true;
  for (let i = 0; a.hot; i++) {
    rise(S.run, air, sprites().heat, a.spot + [-42, 14, 44, -14][i % 4], S.y + 4, { up: 34, ms: 1900, dx: i % 2 ? 5 : -5 });
    if (!(await S.wait(330))) return;
  }
};
const pose = async (S, a, f, ms) => { S.pose(a, f); await S.go(S.wait(ms)); };

function play(run) {
  let a, fly, friend, towel;
  const goHome = async (S) => { // it goes still, then slips away
    if (a) a.hot = false;
    const here = a && Math.abs(a.x - S.X(0.5)) < S.wide / 2;
    const gone = [friend, towel].filter(Boolean).map((b) => S.fade(b, 1, 0, 900));
    if (fly) gone.push(S.move(fly.el, [{ ...S.at(fly, fly.x, fly.y), opacity: 1 }, { ...S.at(fly, fly.x - S.d * 30, fly.y - 30), opacity: 0 }], 700));
    if (here) {
      if (a.back) await $(roll(S, a, F.STAND)); else S.pose(a, F.STAND);
      await $(S.wait(500));
      a.carry = F.TIP;
      S.pose(a, -1);
      gone.push(S.slide(a, a.x + S.d * 70, 1100), S.fade(a, 1, 0, 1100));
    }
    await Promise.all(gone);
  };
  return skit(run, { w: 150, h: 30, speed: 90, cycle: 220, leave: goHome }, async (S) => {
    const rest = (ms) => S.go(S.wait(ms));
    a = S.add(sprites().lizard, "lizard", { n: 2 });
    await S.go(S.come(a, 0.64));
    await pose(S, a, F.STAND, 300);
    await pose(S, a, F.LOOK, 1000); // the sun
    await pose(S, a, F.FLAT, 900);
    a.spot = a.x;
    heat(S, a);
    await rest(1300);
    await pose(S, a, F.PEEK, 1000); // hot
    S.mark(a, "bang", { at: 14 });
    for (const up of [20, 9]) await S.go(S.jump(a, a.x, S.y, up, F.OUCH, 200 + up * 11));
    await pose(S, a, F.HOT_A, 1300); // with dignity
    await pose(S, a, F.HOT_B, 1200);
    if (S.rare) { // this once a neighbour comes with a towel
      towel = S.add(sprites().towel, "towel");
      friend = S.add(sprites().friend, "friend", { n: 2 });
      const carried = run.wear(friend.el, sprites().roll, 52, 12, "roll"), x = a.x - S.d * 72;
      await S.go(both(S.hold([[a, [F.HOT_A, F.HOT_B]]], Math.abs(x - friend.x) / 0.11, 700), S.walk(friend, S.leg, x, 110)));
      await rest(300);
      carried.remove();
      S.place(towel, x, S.y);
      await S.go(S.move(towel.el.sq, [{ transform: "scaleX(.15)" }, { transform: "scaleX(1)" }], 500));
      await S.go(S.jump(friend, x, S.y - 6, 8, F.STAND, 350)); // up onto it
      await pose(S, friend, F.FLAT, 500); // no trouble at all
      S.mark(a, "ask", { at: 14, ms: 3000 });
      await rest(1700);
    }
    for (const ms of [700, 450, 280]) for (const f of [F.HOT_A, F.HOT_B]) await pose(S, a, f, ms);
    await S.go(S.hold([[a, [F.HOT_A, F.HOT_B]]], 1300, 160)); // nearly a dance
    await S.go(S.hold([[a, [F.PANT, F.PANT, F.TIP]]], 2100, 230));
    S.pose(a, F.TIP);
    S.mark(a, "ask", { at: 14, ms: 3000 });
    await rest(1700);
    a.back = true;
    await S.go(roll(S, a, F.BACK));
    await rest(500);
    await pose(S, a, F.REACH, 700);
    await pose(S, a, F.SHADES, 900); // better
    fly = S.add(sprites().fly, "fly");
    S.pose(fly, 0, -S.d); // it flies towards the lizard
    S.run.loop(fly.el.querySelector("img.st"), fly.w, 130, 2);
    const toe = { x: a.x + S.d * 22, y: S.y - 21 }, from = { x: S.X(1) + S.d * 8, y: S.y - 50 };
    S.place(fly, from.x, from.y, -S.d);
    fly.x = toe.x; fly.y = toe.y;
    await S.go(S.move(fly.el, [from, { x: (from.x + toe.x) / 2, y: S.y - 58 }, { x: toe.x + S.d * 26, y: S.y - 26 }, { x: toe.x + S.d * 8, y: S.y - 40 }, toe].map((p) => S.at(fly, p.x, p.y)), 1700));
    await rest(500);
    await pose(S, a, F.OVER, 1700); // over the glasses; the fly stays
    await pose(S, a, F.SHADES, 700);
    a.back = false;
    fly.x -= S.d * 30; fly.y -= 26;
    await S.go(both(roll(S, a, F.STAND), S.move(fly.el, [S.at(fly, toe.x, toe.y), S.at(fly, fly.x, fly.y)], 700)));
    await rest(300);
    a.carry = F.TIP; // off on tiptoe
    a.cycle = 320;
    await S.go(S.off(a, S.d, 60 + S.wide / 12));
    const land = [S.at(fly, fly.x, fly.y), S.at(fly, a.spot, S.y)];
    fly.x = a.spot; fly.y = S.y;
    await S.go(S.move(fly.el, land, 900)); // the fly takes the free place
    await rest(700);
    S.mark(fly, "bang", { up: 3, ms: 900 });
    const away = S.move(fly.el, [{ ...S.at(fly, fly.x, S.y), opacity: 1 }, { ...S.at(fly, fly.x, S.y - 66), opacity: 0 }], 500, "ease-in");
    fly = null;
    await S.go(away); // hot
    a.hot = false;
    await rest(900);
    if (friend) await S.go(both(S.fade(friend, 1, 0, 800), S.fade(towel, 1, 0, 800)));
  });
}

defineSeason({
  id: "lizard-sunbath",
  name: "The sunbathing lizard",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "warm" },
    actor: { name: "the lizard", select: '[data-sf-actor="lizard"]' },
  },
  internals: { WHEN, LIZ, F, ART, sprites },
});
