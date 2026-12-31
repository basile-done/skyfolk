// last-duckling: everyday show, on a cool to warm day, dawn to afternoon, rain or shine, with no holiday: a duck leads four ducklings across, the last one goes the wrong way, notices, and runs back to the end of the row
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, feet on the bottom row; mother 16 × 14, ducklings 10 × 8 (half as tall)
const DUCK_PAL = { ...PAL, i: "#c9d2de", q: "#f28c28", z: "#b05f14", f: "#ffdc3c", h: "#dfa418" }; // wing, bill and near foot, far foot, down and its shade
const HEN_TOP = [
  "..........www...",
  ".........wwwww..",
  ".........wwkww..",
  ".........wwwwqqq",
  ".........wwwzzz.",
  ".........www....",
  "w........www....",
  "ww......wwwww...",
  "wwwwwwwwwwwwww..",
  "wwwiiiiiiwwwww..",
  ".wwwiiiiiiwwww..",
  "...wwwwwwwwww...",
];
const HEN_BACK = [ // the head turned, looking over her back
  ".......www......",
  "......wwwww.....",
  "......wwkww.....",
  "...qqqwwwww.....",
  "....zzzwwww.....",
  ".........www....",
  ...HEN_TOP.slice(6),
];
const hen = (a, b, top = HEN_TOP) => [...top, a, b];
const HEN = [
  hen("....q.....z.....", "...qqq....zz...."),
  hen("......qz........", "......qqq......."),
  hen("....z.....q.....", "...zz.....qqq..."),
  hen("......zq........", "......qqq......."),
  hen(".....q...z......", ".....qq..zz....."),
  hen(".....q...z......", ".....qq..zz.....", HEN_BACK),
];
const CHICK = [ // the top row stays free for the stretched neck
  "..........",
  ".....fff..",
  "....ffkff.",
  "....ffffqq",
  "f....fff..",
  "fffffffff.",
  ".ffhhhff..",
];
const chick = (feet, top = CHICK) => [...top, feet];
const DUCKLING = [
  chick("..z....qq."),
  chick("....qz...."),
  chick("..q....zz."),
  chick("....zq...."),
  chick("...q..z..."),
  chick("...q..z...", [ // looking back over its tail
    "..........", "..fff.....", ".ffkff....", "qqffff....", "f..fff....", "fffffffff.", ".ffhhhff..",
  ]),
  chick("....qz....", [ // startled: the neck up, the wing out
    ".....fff..", "....ffkff.", "....ffffqq", ".....ff...", "fh...ff...", "fffhhffff.", ".fffffff..",
  ]),
  chick("qqz.qzqq.z", [ // running: leaning, the feet a blur
    "..........", "..........", "......fff.", ".....ffkff", "f....ffffq", "fffffffff.", ".ffhhhff..",
  ]),
  chick("z.qqz.zqq.", [
    "..........", "..........", "......fff.", ".....ffkff", "ff...ffffq", ".ffffffff.", "..fhhhff..",
  ]),
];
const F = { STAND: 4, BACK: 5, ALERT: 6, RUN: 7 };
const ART = { duck: { frames: HEN, pal: DUCK_PAL }, duckling: { frames: DUCKLING, pal: DUCK_PAL } };
const sprites = lazyArt(ART);
const MUM = { name: "duck" };

const WHEN = { condition: ["rainy", "pouring", "sunny", "partlycloudy", "cloudy"], band: ["cool", "mild", "warm"], phase: ["dawn", "morning", "afternoon"] };

const PACE = 34, SLOW = 12; // px/s: the walk, and the row while one is missing
const GAP = [30, 54, 78, 102]; // how far behind mother each duckling walks

// Walks every one of list px on, the way d, in ms, side by side.
const march = (S, list, d, px, ms) => Promise.all(list.map((a) => S.walk(a, S.leg.c ? S.leg : null, a.x + d * px, (px / ms) * 1000))).then((r) => r.every(Boolean));
// The same for a long way, a second at a time, so the act can end in between.
async function trek(S, list, d, px) {
  for (let left = px; left > 1; left -= PACE * 0.96) {
    const step = Math.min(left, PACE * 0.96);
    await S.go(march(S, list, d, step, (step / PACE) * 1000));
  }
}

function play(run) {
  const cast = {};
  return skit(run, { w: 240, h: 28, max: 400, speed: PACE, cycle: 480, stand: F.STAND, leave }, async (S) => {
    const d = S.d, mum = S.add(sprites().duck, MUM.name), kids = GAP.map((g, i) => S.add(sprites().duckling, `duckling${i + 1}`));
    Object.assign(cast, { mum, kids, away: false });
    S.place(mum, S.X(0) - d * 20, S.y);
    kids.forEach((a, i) => S.place(a, mum.x - d * GAP[i], S.y));
    const last = kids[3], row = [mum, ...kids.slice(0, 3)], all = [mum, ...kids];
    await trek(S, all, d, Math.abs(S.X(0) + d * Math.min(S.wide * 0.42, S.wide - 170) - last.x)); // 1, 2: in a row, to the middle of the card
    // the last one turns round; the row goes on
    const meanwhile = (ms, more) => Promise.all([march(S, row, d, (SLOW * ms) / 1000, ms), more]).then((r) => r.every(Boolean));
    S.pose(last, F.STAND, -d);
    await S.go(meanwhile(300, S.wait(300)));
    await S.go(meanwhile(1300, march(S, [last], -d, PACE * 1.3, 1300)));
    if (S.rare) { // this once mother thinks it knows better
      cast.away = true;
      const off = (ms) => march(S, [last], -d, (PACE * ms) / 1000, ms);
      await S.go(off(900));
      S.pose(mum, F.BACK);
      await S.go(off(1100));
      for (const a of [mum, kids[0], kids[1], kids[2]]) {
        S.pose(a, F.STAND, -d);
        await S.go(off(250));
      }
      await S.go(off(400));
      await trek(S, all, -d, Math.abs(mum.x - S.X(0)) + 24);
      return;
    }
    await S.go(meanwhile(700, S.wait(700))); // 3: it stops
    S.pose(last, F.BACK); // and looks round
    await S.go(meanwhile(600, S.wait(600)));
    S.pose(last, F.ALERT, d);
    S.mark(last, "bang", { ms: 2200, up: 8, at: 4 });
    await S.go(meanwhile(1300, S.wait(1300)));
    // 4: mother stops and looks back; it runs, twice as fast, to the end of the row
    for (const a of row) S.pose(a, a === mum ? F.BACK : F.STAND);
    const x = row[3].x - d * (GAP[3] - GAP[2]);
    last.carry = F.RUN;
    last.cycle = 260;
    await S.go(march(S, [last], d, Math.abs(x - last.x), (Math.abs(x - last.x) / (2 * PACE)) * 1000));
    last.carry = null;
    last.cycle = 480;
    S.land(last);
    await S.go(S.wait(700));
    await trek(S, all, d, Math.abs(S.X(1) - last.x) + 16); // 5: out at the far end
  });
  // 8: the last one closes up, then they hurry on in a row (rare ending: the way they are going)
  async function leave(S) {
    const { mum, kids, away } = cast;
    const hurry = (px, ms) => {
      const x = mum.x + S.d * px;
      return $(Promise.all([mum, ...kids].map((a, i) => {
        const to = away ? a.x + a.d * px : i ? x - S.d * GAP[i - 1] : x;
        if (i) a.carry = F.RUN;
        a.cycle = 260;
        return S.walk(a, null, to, (Math.abs(to - a.x) / ms) * 1000);
      })));
    };
    await hurry(44, 1200);
    await Promise.race([hurry(120, 1800), S.wait(1100)]); // still running while they fade
  }
}

defineSeason({
  id: "last-duckling",
  name: "The last duckling",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "morning", band: "mild" },
    actor: { name: "the duck", select: '[data-sf-actor="duck"]' },
  },
  internals: { WHEN, HEN, DUCKLING, F, GAP, DUCK_PAL, ART, sprites },
});
