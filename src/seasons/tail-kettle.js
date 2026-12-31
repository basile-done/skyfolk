// tail-kettle: everyday show, on a freezing to cool, cloudy, foggy or snowy day with no holiday: an iron kettle puts out a tail, paws and a tanuki's face and tiptoes along the edge; spotted, it is a kettle again
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 42 × 14, facing right (the spout first), feet or the kettle's bottom on the last row
const KET_PAL = { ...PAL, i: "#667181", j: "#454b57", h: "#a3afc0", f: "#b98246", a: "#5a3a26", m: "#33241d", c: "#f0dcb4", p: "#9c6a3e", t: "#3fa79d" }; // iron; fur, dark fur, the mask, the muzzle, the paws; the paper
const POT = [ // the handle, the lid, the round belly
  "....jjjjj....",
  "...j.....j...",
  "..j..hhh..j..",
  "..j.jjjjj.j..",
  ".hhhhhhhhhii.",
  "hhiiiiiiiiiii",
  "hhiiiiiiiiiii",
  "iiiiiiiiiiiii",
  "iiiiiiiiiiiij",
  ".iiiiiiiiiij.",
  "..jjjjjjjjj..",
];
const SPOUT = ["...iii", "..iii.", ".ii...", "ii....", "ii...."];
const TAIL = [ // bushy, ringed, up at the back
  "..aaa......",
  ".aaaaa.....",
  ".fffff.....",
  "aaaaaaa....",
  "fffffff....",
  ".aaaaaa....",
  "..fffffff..",
  "....aaaffff",
  "......ffff.",
];
const WAG = [ // flung out low
  "...........",
  "...........",
  "...........",
  "aaf........",
  "aaffaaf....",
  "aaffaaffa..",
  "aaffaaffaaf",
  ".affaaffaaf",
  "....aaffaaf",
];
const FACE = [
  "aa.....aa",
  "aafffffaa",
  ".fmmfmmf.",
  "fmnmfmnmf",
  "mmkmcmkmm",
  ".ccckccc.",
  "..ccccc..",
];
const SHADE = [ // the paper parasol: a tip, ribs, a scalloped rim
  ".....l.....",
  "...ttctt...",
  ".tcttcttct.",
  "tc.ttctt.ct",
];
const FURLED = [".l..", ".t..", "tc..", "tt.."];
const ARM = [ // a foreleg from under the chin, the paw closed round the stick
  ".......l..",
  ".......l..",
  "......ppp.",
  "......ppp.",
  "...ppppp..",
  "pppppp.l..",
];
// the paws under the kettle (from column 8): all four, and the tiptoe on three, the feet all on one line
const PAWS = {
  four: ["pp..pp..pp..pp..", "pp..pp..pp..pp..", "ppp.ppp.ppp.ppp."],
  stand: ["pp..pp....pp....", "pp..pp....pp....", "ppp.ppp...ppp..."],
  step: ["pp..pp....pp....", "pp..pp.....pp...", "ppp.ppp.....ppp."],
  cross: [".pp.pp.....pp...", "..pppp.....pp...", "..ppp......ppp.."],
  back: [".pp.pp...pp.....", "ppp..pp..pp.....", "....ppp..ppp...."],
};
const EMPTY = blank(42, 14);
const put = (list) => list.reduce((g, [rows, x, y]) => stamp(g, rows, x, y), EMPTY);
const pot = (dx, y) => [[POT, 9 + dx, y], [SPOUT, 21 + dx, y + 2]];
const tail = (y, t = TAIL, dx = 0) => [t, dx, y];
// on its paws: o.face, o.shade (open or "furled"), leaning dx
const up = (paws, o = {}) => put([
  tail(1, TAIL, o.dx || 0), [paws, 8, 11], ...pot(o.dx || 0, 0),
  ...(o.face ? [[FACE, 22 + (o.dx || 0), 6]] : []),
  ...(o.shade ? [[ARM, 27 + (o.dx || 0), 7]] : []),
  ...(o.shade === "open" ? [[["l", "l", "l"], 34 + (o.dx || 0), 4], [SHADE, 29 + (o.dx || 0), 0]] : []),
  ...(o.shade === "furled" ? [[FURLED, 33, 3]] : []),
]);
const held = { face: true, shade: "open" };
const KETTLE = put(pot(0, 3));
const FRAMES = [
  up(PAWS.step, { ...held, dx: -1 }), up(PAWS.cross, held), up(PAWS.back, { ...held, dx: 1 }), up(PAWS.cross, held), // the tiptoe
  up(PAWS.stand, held), // STAND
  KETTLE,
  put([tail(4), ...pot(0, 3)]), // TAIL
  put([tail(4, WAG), ...pot(0, 3)]), // WAG
  up(PAWS.four), // FEET
  up(PAWS.four, { face: true }), // FACE
  up(PAWS.stand, { face: true, shade: "furled" }), // FURL
  put([[TAIL.slice(5), 4, 10], [["..pp.........pp."], 8, 13], ...pot(0, 2), [FACE.slice(3).map((r) => r.slice(0, 5)), 23, 8]]), // HALF: all on its way in
  put([...pot(0, 3), [["ppp..", ".pppp", "..cpc"], 20, 11]]), // ONE: a paw
  put([tail(4), ...pot(0, 3), [["cc.......", "ppp......", ".ppp.....", "..ppppppp"], 5, 10]]), // GRAB: a paw takes hold of the tail
  put([[TAIL.slice(4), 4, 8], ...pot(0, 3), [["cc...", "ppppp"], 8, 11]]), // TUG: and pulls it in
];
const F = { STEP: 0, STAND: 4, KETTLE: 5, TAIL: 6, WAG: 7, FEET: 8, FACE: 9, FURL: 10, HALF: 11, ONE: 12, GRAB: 13, TUG: 14 };
const STEAM = ["..ww", ".ww.", "ww..", "ww..", ".ww.", "..ww", "..ww", ".ww."]; // a wisp
const ART = { kettle: { frames: FRAMES, pal: KET_PAL }, steam: { frames: [STEAM], pal: { w: "#8e9fb4" }, ring: false } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "fog", "snowy-rainy", "hail", "snowy"], band: ["freezing", "cold", "cool"], phase: ["dawn", "morning", "afternoon", "dusk"] };
const SPEED = 32, CYCLE = 720;

function play(run) {
  let a = null, sway = null, shown = F.KETTLE;
  const still = () => { if (sway) sway.cancel(); sway = null; };
  return skit(run, {
    w: 150, h: 30, stand: F.STAND, speed: SPEED, cycle: CYCLE,
    async leave(S) { // just a kettle
      still();
      if (!a || shown === F.KETTLE) return;
      S.pose(a, F.HALF);
      await $(S.wait(110));
      S.pose(a, F.KETTLE);
      await $(S.wait(500));
    },
  }, async (S) => {
    const beat = async (f, ms) => { shown = f; S.pose(a, f); await S.go(S.wait(ms)); };
    // in short stretches, so the weather turning is seen between two steps; the last px is left, a walk that short does not move
    const tiptoe = async (x) => {
      shown = F.STAND;
      sway = S.run.fx(a.el.sq, [-4, 4, -4].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 2 * CYCLE, iterations: Infinity, easing: "ease-in-out" });
      const stride = (SPEED * CYCLE) / 1000;
      while ((x - a.x) * S.d > 1) await S.go(S.walk(a, S.leg, a.x + S.d * Math.min(stride, (x - a.x) * S.d)));
      still();
    };
    a = S.add(sprites().kettle, "kettle");
    a.el.style.opacity = "0";
    S.place(a, S.X(0.27), S.y);
    S.pose(a, F.KETTLE);
    await S.go(S.fade(a, 0, 1, 700));
    await beat(F.KETTLE, 1000);
    await beat(F.TAIL, 1200); // a tail; it waits
    await beat(F.FEET, 900);
    await beat(F.FACE, 800);
    await beat(F.FURL, 350);
    await beat(F.STAND, 500);
    await tiptoe(S.X(0.5));
    S.pose(a, F.STAND);
    S.mark(a, "bang", { at: 15 }); // somebody looks
    await S.go(S.wait(450));
    await beat(F.HALF, 110);
    if (S.rare) { // too quickly: the tail is still out
      await beat(F.TAIL, 900);
      await beat(F.WAG, 320);
      await beat(F.TAIL, 800);
      await beat(F.GRAB, 800);
      await beat(F.TUG, 350);
    }
    await beat(F.KETTLE, 900);
    for (let i = 0; i < 2; i++) { // quite innocent
      rise(S.run, S.floor, sprites().steam, a.x + S.d * 10, S.y - 18, { up: 16, ms: 1300, dx: S.d * 5 });
      await S.go(S.wait(700));
    }
    await beat(F.KETTLE, 700);
    await beat(F.ONE, 900);
    await beat(F.FEET, 400);
    await beat(F.FACE, 350);
    await beat(F.FURL, 250);
    await beat(F.STAND, 350);
    await tiptoe(S.X(1) + S.d * (a.w / 2 + 4));
  });
}

defineSeason({
  id: "tail-kettle",
  name: "The kettle with a tail",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "afternoon", band: "cold" },
    actor: { name: "the kettle", select: '[data-sf-actor="kettle"]' },
  },
  internals: { WHEN, FRAMES, F, KET_PAL, ART, sprites },
});
