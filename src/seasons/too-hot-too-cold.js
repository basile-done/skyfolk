// too-hot-too-cold: everyday show, at dawn on a cool to freezing day with no holiday: a small bear tastes its porridge, finds it too hot, blows it too cold, warms it with its paws and finds it too hot again
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 24 × 14, facing right, feet and bowl on the bottom row; the bear and its bowl are one picture, so nothing slips
const BEAR_PAL = { ...PAL, p: "#f0dca0", m: "#b8c4d2", f: "#e0503c", c: "#5f8fd0", h: "#d9482f", i: "#f08a6a", t: "#93a2ba" }; // porridge, spoon, mouth and tongue, cold face, hot face
const HEAD = [ // side on: round ears, a pale muzzle with a black nose
  ".bb....bb...",
  "bllb..bllb..",
  ".bbbbbbbb...",
  "bbbbbbbbbb..",
  "bbbbbbbkbb..",
  "bbbbbbbblllk",
  ".bbbbbblllll",
  "..bbbbbblll.",
];
const SHUT = fr(HEAD, { 4: "bbbbbbkkkb.." }); // eyes shut
// the face in another colour, the ears and the back of the head stay brown
const ROUND = { 3: [4, 9], 4: [3, 10], 5: [3, 12], 6: [3, 12], 7: [4, 11], 8: [5, 10] };
const face = (head, ch, pale, at = ROUND) => head.map((r, y) => {
  const [a, b] = at[y] || [1, 0];
  return [...r].map((c, x) => (x < a || x > b ? c : c === "b" ? ch : c === "l" ? pale : c)).join("");
});
const GAPE = [ // mouth wide open, the tongue out
  ".bb....bb...",
  "bllb..bllb..",
  ".bbbbbbbbb..",
  "bbbbbbbnkbb.",
  "bbbbbbbbbllk",
  "bbbbbbllllll",
  ".bbbbbkkkkk.",
  "..bbbbkkff..",
  "...bbbkffff.",
  "....bbllll..",
];
const PUFF = [ // cheeks round, lips pursed
  ".bb....bb....",
  "bllb..bllb...",
  ".bbbbbbbb....",
  "bbbbbbbbbb...",
  "bbbbbbbkkbb..",
  "bbbbbaaaabbk.",
  ".bbbasssallll",
  "..basssssalk.",
  "...asssssal..",
  "....aaaaall..",
];
const FRONT = [ // turned to the viewer
  ".bb.....bb..",
  "bllb...bllb.",
  ".bbbbbbbbb..",
  "bbbbbbbbbbb.",
  "bbnkbbbnkbb.",
  "bbblllllbbb.",
  "bblkkkkklbb.",
  ".bblfffllbb.",
];
const BODY = [ // sitting, one hind leg out in front
  "..bbbbbb.......",
  ".bbbbbbbb......",
  "abbbbblllb.....",
  "abbbbllllb.....",
  "abbbbllllbbbb..",
  "abbbbbbbbbbbll.",
  ".aaaa...aaaaaa.",
];
const UP = [ // standing
  "..bbbbbb",
  ".bbbbbbbb",
  "abbbbblllb",
  "abbbbllllb",
  "abbbbllllb",
  ".bbbbbbbb",
];
const LEGS = [["..aa....bb", ".aaa....bbb"], ["...aabb...", "...aabbb.."], ["..bb....aa", ".bbb....aaa"], ["...bbaa...", "...bbaaa.."]];
const BOWL = [
  ".........",
  "..ppppp..",
  ".ppppppp.",
  "vvvvvvvvv",
  "uuuuuuuuu",
  ".uwwwwwu.",
  "..uuuuu..",
];
const IN_BOWL = stamp(BOWL, ["..mm", ".mm.", "mm.."], 5, 0);
const bear = (...parts) => parts.reduce((g, [src, x, y]) => stamp(g, src, x, y), blank(24, 14));
const carry = (i) => bear([UP, 1, 7], [LEGS[i], 0, 12], [HEAD, 1, i % 2], [IN_BOWL, 14, 6], [["bbbbbb....", ".bbbbbbbbll"], 7, 9]);
const sit = (head, x, y, bowl = BOWL, ...more) => bear([BODY, 0, 7], [bowl, 15, 7], [head, x, y], ...more);
const LAP = [["bbbbll", "aaaa.."], 7, 10]; // paws in the lap
const HELD = [["......mm", "bbbbbmm.", "aaaabb.."], 7, 7]; // the paw, the spoon at the mouth
const OUT = [[".........pp", ".........pp", "........m..", ".......m...", "...bbbm....", "bbbbbb.....", "aaaa......."], 8, 4]; // the spoon held out, clear of the mouth and the bowl
const HIGH = [[".....pp", "....mpp", "....m..", "...bm..", "..bba..", ".bba...", "bba...."], 11, 2]; // the spoon stopped in the air
const ICE = [[".g.n.g.", "..gng..", "nnnnnnn", "..gng..", ".g.n.g."], 16, 2]; // on the spoon
const WIND = [["g.gg..", "..g.gg"], 16, 4];
const HUG = (y) => bear([["aaaa............", "bbbbbaaaaaaaa...", "..bbbbbbbbbbbbll", "....aaaaaaaaaall"], 7, y], [["ll", "bb", ".b", "bb"], 22, y - 1]); // one paw before the bowl, one behind it
const TIPPED = [["v....", "vuu..", "vuuu.", "vuwuu", "vuwuu", "vuwuu", "vuuu.", "vuu..", "v...."], 11, 0]; // the bowl at its mouth, bottom up
const hatted = (head) => stamp([...blank(12, 3), ...head.slice(3)], ["..uuuuu..", ".uwwwwwu.", "uuuuuuuuu", "vvvvvvvvv"], 1, 0); // the empty bowl upside down on its head
const SPOON = [["....mm", "bbbmm.", "aab..."], 8, 8];
const HOT = face(GAPE, "h", "i"), COLD = face(SHUT, "c", "g");
const FRAMES = [
  carry(0), carry(1), carry(2), carry(3),
  bear([BODY, 0, 7], [IN_BOWL, 15, 7], [HEAD, 3, 2], [["bbbbbbbb....", "..bbbbbbbbll"], 7, 9]), // setting the bowl down
  sit(HEAD, 1, 0, IN_BOWL, [["bbbbll"], 7, 10]), // sitting
  sit(HEAD, 1, 0, BOWL, HELD), // the taste
  sit(HOT, 0, 0, BOWL, OUT), // too hot
  sit(HOT, 1, 0, BOWL, OUT),
  sit(HEAD, 0, 0, IN_BOWL, LAP), // a big breath
  sit(PUFF, 2, 1, IN_BOWL, LAP, WIND), // the blow
  sit(COLD, 1, 1, BOWL, OUT, ICE), // too cold
  sit(COLD, 0, 1, BOWL, OUT, ICE),
  stamp(sit(SHUT, 3, 1, IN_BOWL), HUG(10)), // both paws round the bowl
  stamp(sit(SHUT, 3, 2, IN_BOWL), HUG(11)),
  sit(face(FRONT, "h", "i", { 3: [3, 7], 4: [2, 8], 5: [1, 9], 6: [2, 8], 7: [3, 7] }), 1, 0, BOWL, OUT), // it looks at you
  sit(fr(HEAD, { 3: "bbbbbbnnbb..", 4: "bbbbbbnkbb..", 6: ".bbbbbblkkll", 7: "..bbbbbbkkl." }), 1, 0, BOWL, HIGH), // just right
  bear([BODY, 0, 7], [HEAD, 1, 0], [["bbbbbll", "aaaabb."], 7, 7], TIPPED), // the last drop
  bear([BODY, 0, 7], [hatted(fr(FRONT, { 4: "bbkkbbbkkbb." })), 1, 0], SPOON), // full, and the bowl is a hat
  ...LEGS.map((legs, i) => bear([UP, 1, 7], [legs, 0, 12], [hatted(HEAD), 1, i % 2], SPOON)), // home in it
];
const F = { CARRY: 0, SET: 4, SIT: 5, TASTE: 6, HOT: 7, HOT2: 8, INHALE: 9, BLOW: 10, COLD: 11, COLD2: 12, WARM: 13, WARM2: 14, LOOK: 15, WOW: 16, DRINK: 17, HAT: 18, HOME: 19 };
const STEAM = [[".tt", "tt.", ".tt", "..t", ".tt", "tt."], ["tt.", ".tt", "tt.", "t..", "tt.", ".tt"]];
const ART = { bear: { frames: FRAMES, pal: BEAR_PAL }, steam: { frames: STEAM, pal: BEAR_PAL, ring: false } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "partlycloudy", "sunny", "fog", "snowy"], band: ["freezing", "cold", "cool"], phase: ["dawn"] };

function play(run) {
  let bruin = null, heat = 0, over = false;
  // the steam over the bowl, wherever the bear has it; heat: 0 (none) to 3
  const steam = async (S) => {
    for (let k = 0; !over && !run.dead; k++) {
      const a = bruin;
      if (heat) rise(run, S.floor, sprites().steam, a.x + a.d * (15 + [0, -4, 4][heat > 1 ? k % 3 : 0]), a.y - 7, { up: 8 + heat * 3, ms: 1300, dx: a.d * 2, frame: k % 2 });
      if (!(await run.sleep(heat ? 720 / heat : 120))) break;
    }
  };
  const home = (S) => { S.pose(bruin, { from: F.HOME, n: 4, ms: 640 }, -S.d); bruin.f = F.HOME; }; // off with the bowl on its head
  const pose = (S, f) => { bruin.f = f; S.pose(bruin, f); };
  return skit(run, {
    w: 150, h: 34, speed: 44, cycle: 640,
    async leave(S) {
      if (!bruin) return;
      const full = bruin.f >= F.DRINK;
      if (full && bruin.f !== F.HOME) { pose(S, F.HAT); await $(S.wait(400)); }
      if (bruin.f >= F.SIT && !full) { pose(S, F.SIT); await $(S.wait(250)); pose(S, F.SET); await $(S.wait(350)); }
      const x = bruin.x - S.d * 60;
      if (full) home(S); else bruin.f = F.CARRY;
      const walk = full ? S.slide(bruin, x, 1760) : S.walk(bruin, S.leg, x, 34);
      await $(S.wait(900));
      await $(S.fade(bruin, 1, 0, 800));
      await $(walk);
    },
  }, async (S) => {
    const act = async (f, ms) => { pose(S, f); await S.go(S.wait(ms)); };
    const beats = async (a, b, n, ms) => { for (let i = 0; i < n; i++) await act(i % 2 ? b : a, ms); };
    bruin = S.add(sprites().bear, "bear", { n: 4 });
    bruin.f = F.CARRY;
    const from = bruin.x;
    steam(S);
    try {
      await S.go(S.come(bruin, 0.32));
      heat = 1; // no steam on the way: it would stay behind
      await act(F.SET, 500);
      await act(F.SIT, 800); // the porridge steams
      await act(F.TASTE, 800);
      await beats(F.HOT, F.HOT2, 6, 240); // too hot!
      await act(F.SIT, 250);
      for (let i = 0; i < 3; i++) { // it blows, three times, and the steam goes
        await act(F.INHALE, 340);
        heat = [1, 0.6, 0][i];
        await act(F.BLOW, 580);
      }
      await act(F.SIT, 600);
      await act(F.TASTE, 700);
      await beats(F.COLD, F.COLD2, 10, 160); // too cold
      await act(F.SIT, 500);
      for (let i = 0; i < 8; i++) { // patiently
        heat = i < 2 ? 0 : i < 4 ? 1 : i < 6 ? 2 : 3;
        await act(i % 2 ? F.WARM2 : F.WARM, 400);
      }
      await act(F.SIT, 500);
      heat = S.rare ? 1 : 3;
      await act(F.TASTE, 800);
      if (S.rare) { // just right, for once: it eats it all up, and the bowl goes home as a hat
        pose(S, F.WOW);
        await S.go(S.wait(500));
        S.mark(bruin, "heart", { at: -12 });
        await S.go(S.wait(1100));
        heat = 0;
        await beats(F.TASTE, F.WOW, 8, 190);
        await act(F.DRINK, 1300);
        await act(F.HAT, 1500);
        home(S);
        await S.go(S.slide(bruin, from, Math.abs(bruin.x - from) * 22));
        return;
      }
      await beats(F.HOT, F.HOT2, 4, 240);
      await act(F.LOOK, 1500); // again.
      await act(F.SIT, 300);
      await act(F.SET, 450);
      heat = 0;
      bruin.f = F.CARRY;
      await S.go(S.walk(bruin, S.leg, from, 46)); // home the way it came, the bowl held level
    } finally {
      heat = 0;
      over = true;
    }
  });
}

defineSeason({
  id: "too-hot-too-cold",
  name: "Too hot, too cold",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "dawn", band: "cold" },
    actor: { name: "the bear", select: '[data-sf-actor="bear"]' },
  },
  internals: { WHEN, FRAMES, F, STEAM, ART, sprites },
});
