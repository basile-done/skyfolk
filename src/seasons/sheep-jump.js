// sheep-jump: everyday show, on a calm night (clear, a few clouds, cloudy or fog) with no holiday: sheep hop a low fence one after another, as if someone were counting; the fourth looks at it and goes to sleep on the spot
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the sheep 16 × 11, facing right, feet on the bottom row
const SHEEP_PAL = { ...PAL, w: "#f6f2e9", s: "#c9c0b2", f: "#5b4a55", e: "#ffffff" }; // wool, its underside, face and legs, the eye
const BODY = [
  "................",
  "....ww.ww.......",
  "..wwwwwwwww.f...",
  ".wwwwwwwwwwwfff.",
  "wwwwwwwwwwwwfeff",
  "wwwwwwwwwwwwffff",
  ".wwwwwwwwwww.ff.",
  "..swwwwwwwss....",
];
const sheep = (...legs) => [...BODY, ...legs];
const STAND = sheep("...f.f...f.f....", "...f.f...f.f....", "...f.f...f.f....");
const STEP_A = sheep("...f.f...f.f....", "..f...f.f...f...", ".f....f.f....f..");
const STEP_B = sheep("...f.f...f.f....", "....ff....ff....", "....ff....ff....");
const HOP = sheep("..ff......ff....", ".ff........ff...", "f............f..");
const LOOK_UP = [
  ".............f..",
  "....ww.ww..fffff",
  "..wwwwwwwwwffeff",
  ".wwwwwwwwwwwfff.",
  "wwwwwwwwwwwwff..",
  "wwwwwwwwwwww....",
  ".wwwwwwwwwww....",
  "..swwwwwwwss....",
  ...STAND.slice(8),
];
const LOOK_DOWN = [
  "................",
  "....ww.ww.......",
  "..wwwwwwwww.....",
  ".wwwwwwwwwww....",
  "wwwwwwwwwwww....",
  "wwwwwwwwwwwwf...",
  ".wwwwwwwwwwwfff.",
  "..swwwwwwwssfeff",
  "...f.f...f.fffff",
  "...f.f...f.f.ff.",
  "...f.f...f.f....",
];
const FOLD = [...blank(16, 3), ...BODY.slice(1), "..ff.ff..ff.ff.."];
const LIE = [
  ...blank(16, 4),
  "....ww.ww.......",
  "..wwwwwwwww.....",
  ".wwwwwwwwww.f...",
  "wwwwwwwwwwwwfff.",
  "wwwwwwwwwwwffssf",
  "wwwwwwwwwwwfffff",
  ".sssssssssffffff",
];
const SHEEP = [STAND, STEP_A, STAND, STEP_B, LOOK_UP, LOOK_DOWN, FOLD, LIE, HOP];
const F = { STAND: 0, UP: 4, DOWN: 5, FOLD: 6, LIE: 7, HOP: 8 };

// two rails on two posts
const FENCE_PAL = { ...PAL, p: "#c08a4e", q: "#8a5a2e" };
const FENCE = [[
  "pq........pq",
  "pq........pq",
  "pppppppppppp",
  "pqqqqqqqqqpq",
  "pq........pq",
  "pppppppppppp",
  "pqqqqqqqqqpq",
  "pq........pq",
  "pq........pq",
]];

// the sheepdog, sitting, its slate of strokes leaning by its paws
const DOG_PAL = { ...PAL, d: "#4d4854", w: "#f6f2e9", e: "#ffffff", n: "#1d1a20", t: "#b9854c", b: "#2f4a48", c: "#ffffff" };
const slate = (dog, strokes) => {
  const marks = "b" + [0, 1, 2].map((i) => (i < strokes ? "c" : "b")).join("b") + "b";
  const rows = ["ttttttt", "bbbbbbb", marks, marks, marks, "bbbbbbb"].map((r, i) => (i ? `t${r}t` : "ttttttttt"));
  rows.push("ttttttttt");
  return dog.map((r, i) => r + "." + (rows[i - 4] || "........."));
};
const SIT = [
  "......d.d....",
  ".....ddddd...",
  ".....ddeddd..",
  ".....ddwwwwwn",
  "......dwwww..",
  ".....ddww....",
  "...ddddwww...",
  "..dddddwww...",
  ".ddddddwww...",
  "wddddddd.ww..",
  "wwdddwww.www.",
];
const NOD = [
  ".............",
  ".............",
  "......d.d....",
  ".....ddddd...",
  ".....ddwnndd.",
  ".....dddwwww.",
  "...ddddwwwwwn",
  "..dddddwww...",
  ".ddddddwww...",
  "wddddddd.ww..",
  "wwdddwww.www.",
];
const DOZE = [
  ".............",
  ".............",
  ".............",
  ".............",
  ".............",
  "......d.d....",
  "...dddddddd..",
  "..ddddddwnndd",
  ".dddddddwwwwn",
  "wddddddd.ww..",
  "wwdddwww.www.",
];
const WAG = fr(DOZE, { 7: "w.ddddddwnndd", 8: "wdddddddwwwwn", 9: ".ddddddd.ww..", 10: "..dddwww.www." }); // the tail goes up in its sleep
const DOG = [slate(SIT, 0), slate(SIT, 1), slate(SIT, 2), slate(NOD, 3), slate(DOZE, 3), slate(WAG, 3)];
const D = { NOD: 3, DOZE: 4, WAG: 5 };
const ART = { sheep: { frames: SHEEP, pal: SHEEP_PAL }, fence: { frames: FENCE, pal: FENCE_PAL }, dog: { frames: DOG, pal: DOG_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy", "cloudy", "fog"], phase: ["night"] };

function play(run) {
  const flock = [];
  let fence = null, dog = null, over = false;
  // where an actor is right now, in the middle of a move too
  const now = (a) => new DOMMatrixReadOnly(getComputedStyle(a.el).transform);
  // the weather went: a sheep in the air ends its hop, the others stop, all settle, the fence sinks
  const goHome = async (S) => {
    over = true;
    const all = [...flock, dog].filter(Boolean);
    const at = [...all, fence].filter(Boolean).map((a) => [a, now(a)]);
    const hops = new Map(flock.filter((a) => S.y - a.h - now(a).m42 > 3).map((a) => [a, a.el.getAnimations()[0]]));
    for (const [a, m] of at) {
      if (hops.get(a)) continue;
      a.el.getAnimations().forEach((an) => an.cancel());
      a.el.style.transform = `translate(${m.m41}px,${a === fence ? m.m42 : Math.round(S.y - a.h + 2)}px)`;
    }
    await Promise.all(all.map(async (a) => {
      const an = hops.get(a);
      if (an) {
        an.playbackRate = 1.4;
        await an.finished;
      }
      if (a !== dog) S.pose(a, F.FOLD);
      await $(S.wait(350));
      S.pose(a, a === dog ? D.DOZE : F.LIE);
    }));
    await $(S.wait(500));
    const f = at.find(([a]) => a === fence);
    await Promise.all([
      ...all.map((a) => $(S.fade(a, getComputedStyle(a.el).opacity, 0, 1100))),
      f && $(S.move(fence.el, [{ transform: `translate(${f[1].m41}px,${f[1].m42}px)` }, { transform: `translate(${f[1].m41}px,${Math.round(S.y + 4)}px)` }], 1100, "ease-in")),
    ]);
  };
  return skit(run, { w: 200, h: 40, max: 380, speed: 80, leave: goHome }, async (S) => {
    let done = false;
    const go = async (p) => { const v = await S.go(p); if (over) throw STOP; return v; };
    const fx = S.X(0.5), at = (px) => fx + S.d * px; // px past the fence, the way the sheep go
    const add = () => { const a = S.add(sprites().sheep, "sheep-" + (flock.length + 1), { n: 4, cycle: 420 }); flock.push(a); return a; };
    const hop = async (a, to, lift, ms) => {
      await go(S.jump(a, at(to), S.y, lift, F.HOP, ms));
      S.land(a);
    };
    const story = async () => {
      fence = S.add(sprites().fence, "fence");
      const up = S.up(fence, 0.5, 600);
      if (S.rare) { // this once somebody really is counting
        dog = S.add(sprites().dog, "dog");
        S.place(dog, at(40), S.y, -S.d);
        S.pose(dog, 0);
        S.fade(dog, 0, 1, 600);
      }
      await go(up);
      let count = 0;
      const jumper = async () => {
        const a = add();
        await go(S.walk(a, S.leg, at(-28)));
        await hop(a, S.rare ? 84 : 30, S.rare ? 44 : 26, S.rare ? 900 : 640);
        const n = ++count;
        if (dog) {
          S.pose(dog, n < 3 ? n : D.NOD);
          if (n === 3) {
            await go(S.wait(800));
            S.pose(dog, D.DOZE);
            S.mark(dog, "zed", { at: -4 });
          }
        }
        await go(S.off(a, S.d));
      };
      const first = [];
      for (let i = 0; i < 3; i++) {
        const one = jumper();
        one.catch(() => {}); // awaited later: the weather may take it before
        first.push(one);
        await go(S.wait(1700));
      }
      const b = add(); // the fourth
      await go(S.walk(b, S.leg, at(-30), 46));
      await go(S.wait(600));
      S.pose(b, F.UP);
      await go(S.wait(1000));
      S.pose(b, F.DOWN);
      await go(S.wait(900));
      S.pose(b, F.STAND, -S.d); // round once
      await go(S.wait(550));
      S.pose(b, F.STAND, S.d);
      await go(S.wait(400));
      S.pose(b, F.FOLD);
      await go(S.wait(400));
      S.pose(b, F.LIE);
      await go(S.wait(400));
      S.mark(b, "zed", { at: 10 });
      await go(S.wait(500));
      await Promise.all(first);
      const c = add(); // the fifth
      await go(S.walk(c, S.leg, at(-68), 95));
      S.pose(c, F.DOWN);
      await go(S.wait(1000));
      const wag = async () => { // the sleeping dog's tail, as it flies past
        for (const [ms, f] of [[550, D.WAG], [200, D.DOZE], [160, D.WAG], [200, D.DOZE]]) {
          await go(S.wait(ms));
          S.pose(dog, f);
        }
      };
      await Promise.all([hop(c, S.rare ? 86 : 44, S.rare ? 46 : 40, S.rare ? 1000 : 920), dog && wag()]);
      S.mark(b, "zed", { at: 10 });
      await go(S.off(c, S.d));
      await go(S.wait(300));
      await go(Promise.all([S.down(fence, 700), S.fade(b, 1, 0, 800), dog ? S.fade(dog, 1, 0, 800) : true]));
    };
    const watch = async () => { while (!done) await go(S.wait(300)); };
    await Promise.all([story().then(() => { done = true; }), watch()]);
  });
}

defineSeason({
  id: "sheep-jump",
  name: "The sheep that won't jump",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "night", band: "mild" },
    actor: { name: "the fence the sheep hop over", select: '[data-sf-actor="fence"]' },
  },
  internals: { WHEN, SHEEP, F, FENCE, DOG, D, ART, sprites },
});
