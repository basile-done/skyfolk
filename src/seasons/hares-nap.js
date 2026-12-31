// hares-nap: everyday show, on a cool to hot, sunny or partly cloudy morning or afternoon with no holiday: a hare dashes past, looks back and naps; a tortoise covers it with a blanket and wins
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- the hare: 18 × 14, facing right, feet on the bottom row
const HARE_PAL = { ...PAL, h: "#b8895a", j: "#7d5836", p: "#e59a96" };
const tall = (rows) => [...blank(18, 14 - rows.length), ...rows];
const SIT = [
  "..........jj.hh...",
  "..........jh.hph..",
  "..........jh.hph..",
  "..........jh.hph..",
  "...........jhhhh..",
  "...........hhhhhh.",
  "..........hhhhkhhh",
  "..........hhhhhhhk",
  "......hhhhhhhhwww.",
  "....hhhhhhhhhww...",
  "..wwhhjjjjhhhhw...",
  ".wwwhjhhhhjhhh....",
  "..whjhhhhhj.hh....",
  "....jjjjjj..hhh...",
];
const RUN1 = tall([ // all stretched out, the ears flat
  "..jjjjjhhhhh......",
  "....hpppppphhhh...",
  "..........hhhhhhh.",
  "...hhhhhhhhhhhkhhh",
  "wwhhhhhhhhhhhhhhhk",
  "wwhhhhhhhhhhhwww..",
  "..jjhhh....hhh....",
  ".jj...........hhh.",
  "jj..............hh",
]);
const RUN2 = tall([ // gathered under itself
  "..jjjjjhhhhh......",
  "....hpppppphhhh...",
  "......hhhhhhhhhhh.",
  "...hhhhhhhhhhhkhhh",
  ".whhhhhhhhhhhhhhhk",
  "wwhhjjhhhhhhwww...",
  "ww.jjjh...hh......",
  ".....jj..hh.......",
  "......jjjhh.......",
]);
const LOOK = [ // the head turned right round: nobody there
  ".......hh.jj......",
  "......hph.hj......",
  "......hph.hj......",
  "......hph.hj......",
  ".......hhhhj......",
  ".....hhhhhhh......",
  "....hhhkhhhh......",
  "....khhhhhhh......",
  ".....wwwwhhhhhhh..",
  "....hhhhwwhhhhhh..",
  "..wwhhjjjjhhhhh...",
  ".wwwhjhhhhjhhh....",
  "..whjhhhhhj.hh....",
  "....jjjjjj..hhh...",
];
const STRETCH = tall([ // rump up, front paws far out, a great yawn
  "..hhh.............",
  ".whhhhh...........",
  "wwhhhhhhh..jj.....",
  "wwhhhhhhhh..jhh...",
  "..hjjjhhhhh..jph..",
  "..jjhjhhhhhhhhhh..",
  "..j..jhhhhhhhkkhh.",
  "..j..h..hhhhhhhhhh",
  ".jj..h....hhhwkkk.",
  ".j..hh.....hhwww..",
  ".jj.hhh..hhhhhhhhh",
]);
const LIE = tall([ // asleep, chin on its paws, eyes shut
  "......jj..........",
  "......jhj.hh......",
  ".......jhjhph.....",
  "........jhhphh....",
  "..........hhhhhh..",
  "....hhhhh.hhhhhhh.",
  "..hhhhhhhhhhhkkhhh",
  "wwhhhhjjjhhhhhhhhk",
  "wwhhhjhhhjhhhwww..",
  "..jjjjjjjjjhhhh...",
]);
const HARE = [SIT, RUN1, RUN2, LOOK, STRETCH, LIE];
const H = { SIT: 0, RUN: 1, LOOK: 3, STRETCH: 4, LIE: 5 };

// ---- the tortoise: 22 × 11, facing right; shell, legs and head put together
const TOR_PAL = { ...PAL, m: "#8f7a2c", q: "#54461a", c: "#a6c265", i: "#718c3e" };
const SHELL = [
  "....mmmmm....",
  "..mmqmmmqmm..",
  ".mmqmmmmmqmm.",
  "mmqqqqqqqqqmm",
  "mmmqmmmmmqmmm",
  "lllllllllllll",
];
const LEGS = [
  [".cc.ii..ii.cc", ".cc.ii..ii.cc"],
  [".cc.ii..ii.cc", "cc....ii.ii..cc"],
  ["..ccii...iicc", "..ccii...iicc"],
  [".ii.cc..cc.ii", "ii....cc.cc..ii"],
];
const FOLDED = ["rrrrrrr", "wwwwwww", "rrrrrrr"]; // the blanket, on the back
const HEAD = [".cccc", ".cckc", "ccccc", "ccc..", "cc...", "c...."];
const tor = (legs, parts, load) => {
  let f = stamp(stamp(blank(22, 11), SHELL, 0, 3), LEGS[legs], 0, 9);
  if (load) f = stamp(f, FOLDED, 3, 0);
  for (const [rows, x, y] of parts) f = stamp(f, rows, x, y);
  return f;
};
const UP = [HEAD, 12, 2];
const TORTOISE = [
  ...[0, 1, 2, 3].map((i) => tor(i, [UP], true)), // walking, loaded
  ...[0, 1, 2, 3].map((i) => tor(i, [UP], false)), // walking, bare
  tor(0, [[["cccc.", "kcccc", "ccccc", "...cc", "..cc."], 10, 0]], true), // the head turned back to take the blanket
  tor(0, [UP, [["rrrrr", "rrrrr", "wwwww", ".rrr."], 17, 3]], false), // it brings the blanket round
  tor(0, [[["..cccc", "cccckc", "cccccc"], 12, 5], [["rrrrr", "wwwww", "rrrrr"], 17, 7]], false), // and lays it down
  tor(0, [UP, [["......iii", ".....iiii", "...iiii..", ".iiii....", "iii......"], 12, 4]], false), // a paw raised, clear of the face
  tor(0, [UP, [["iii.....", "..iiii..", "....iiii", "......ii"], 12, 6]], false), // pat
  tor(0, [[["..ccccc", "..cckc.", "..cc...", "..ccccc", ".ccc...", "cc....."], 12, 1]], false), // a yawn
  tor(0, [[[".cck.", ".cccc", ".ccc.", ".cc..", "ccc..", "cc...", "cc...", "c...."], 12, 0]], false), // the head up high
  stamp(stamp(blank(22, 11), SHELL, 0, 5), [".cccc..", "cckkcc.", "ccccccc"], 12, 8), // asleep
];
const TOR = { LOADED: 0, BARE: 4, BACK: 8, FRONT: 9, LAY: 10, PAW: 11, PAT: 12, YAWN: 13, UP: 14, SLEEP: 15 };

// ---- the blanket on the hare (and slid off it), the flag, the snail, the dust
const COVER = [
  [
    ".....rrrr.....",
    "...rrrrrrrr...",
    ".rrwwwwwwwwrr.",
    ".rrrrrrrrrrrr.",
    "rwwwwwwwwwwwwr",
    "rrrrrrrrrrrrrr",
    "w.w.w.w.w.w.w.",
  ],
  [...blank(14, 4), "..rrrrrrrr....", "rrwwwwwwwwrrrr", "w.w.w.w.w.w.w."],
];
const FLAG = [["bkknnkknn", "bkknnkknn", "bnnkknnkk", "bnnkknnkk", ...Array(7).fill("b........"), "bbb......"]];
const SNAIL_A = [
  "..lll.......",
  ".laaal..k.k.",
  ".lalal..c.c.",
  ".lalll..ccc.",
  ".laaaaaccc..",
  "cccccccccc..",
];
const SNAIL = [SNAIL_A, fr(SNAIL_A, { 1: ".laaal...k.k", 2: ".lalal...c.c", 3: ".lalll...ccc", 4: ".laaaaacccc.", 5: "ccccccccccc." })];
const DUST = [[".zz..", "zzzzz", ".zzz."]];
const ART = {
  hare: { frames: HARE, pal: HARE_PAL },
  tortoise: { frames: TORTOISE, pal: TOR_PAL },
  blanket: { frames: COVER, pal: PAL },
  flag: { frames: FLAG, pal: PAL },
  snail: { frames: SNAIL, pal: { ...PAL, c: "#d9c27a" } },
  dust: { frames: DUST, pal: { ...PAL, z: "#cdb58c" }, ring: false },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["cool", "mild", "warm", "hot"], phase: ["morning", "afternoon"] };

// A thing standing on the edge, its middle at x.
function put(S, sp, x) {
  const el = frameEl(sp, 0, x - sp.w / 2, S.y - sp.h + 2);
  S.floor.appendChild(el);
  return el;
}
// Slides a to x at speed, in short stretches so that a turn in the weather is seen; its legs are set before.
async function creep(S, a, x, speed) {
  while (Math.abs(x - a.x) > 0.5) {
    const step = Math.min(Math.abs(x - a.x), speed * 0.7);
    await S.go(S.slide(a, a.x + Math.sign(x - a.x) * step, (step / speed) * 1000));
  }
}
const beyond = (S, a) => S.leg.x1 + S.d * (a.w / 2 + 6);

function play(run) {
  return skit(run, { w: 200, h: 30, max: 320, leave: bolt }, async (S) => {
    const art = sprites(), d = S.d;
    const flag = put(S, art.flag, S.X(0.9));
    S.run.fx(flag, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    const hare = S.add(art.hare, "hare"), tort = S.add(art.tortoise, "tortoise"), nap = S.X(0.66);
    const act = (S.act = { hare, tort, cover: null, asleep: false, walking: false });

    // the dash, dust behind it
    const ms = (Math.abs(nap - hare.x) / 270) * 1000;
    for (let i = 1; i <= 7; i++) {
      const x = hare.x + ((nap - hare.x) * i) / 8;
      rise(S.run, S.floor, art.dust, x - d * 8, S.y + 1, { up: 7, ms: 900, dx: -d * 6, delay: (ms * i) / 8 });
    }
    S.cycle(hare, H.RUN, 2, 180);
    await S.go(S.slide(hare, nap, ms));
    S.pose(hare, H.SIT);
    S.land(hare);
    await S.go(S.wait(600));
    S.pose(hare, H.LOOK); // nobody
    await S.go(S.wait(1600));
    S.pose(hare, H.SIT);
    await S.go(S.wait(400));
    S.pose(hare, H.STRETCH);
    await S.go(S.wait(1000));
    S.pose(hare, H.LIE);
    act.asleep = true;
    await S.go(S.wait(500));
    S.mark(hare, "zed", { at: 12 });
    await S.go(S.wait(700));

    // the tortoise, in its own time
    const at = nap - d * 26, plod = 38;
    S.cycle(tort, TOR.LOADED, 4, 640);
    act.walking = true;
    const half = (tort.x + at) / 2;
    await creep(S, tort, half, plod);
    S.mark(hare, "zed", { at: 12 });
    await creep(S, tort, at, plod);
    act.walking = false;
    S.pose(tort, TOR.LOADED);
    await S.go(S.wait(700));
    S.pose(tort, TOR.BACK);
    await S.go(S.wait(700));
    S.pose(tort, TOR.FRONT);
    await S.go(S.wait(700));
    S.pose(tort, TOR.LAY);
    await S.go(S.wait(700));
    act.cover = put(S, art.blanket, nap - d * 6);
    S.floor.appendChild(tort.el); // its head and paw are over the blanket
    S.pose(tort, TOR.BARE);
    await S.go(S.wait(600));
    S.pose(tort, TOR.PAW);
    await S.go(S.wait(500));
    S.pose(tort, TOR.PAT);
    await S.go(S.wait(600));
    S.pose(tort, TOR.BARE);
    await S.go(S.wait(500));

    if (S.rare) { // a nap looks good to the tortoise too
      S.cycle(tort, TOR.BARE, 4, 640);
      await S.go(S.slide(tort, at - d * 12, 500));
      S.pose(tort, TOR.YAWN);
      await S.go(S.wait(1200));
      S.pose(tort, TOR.SLEEP);
      await S.go(S.wait(500));
      S.mark(tort, "zed", { at: 12 });
      const snail = S.add(art.snail, "snail");
      S.cycle(snail, 0, 2, 500);
      await creep(S, snail, S.X(0.9) - d * 14, 52);
      S.pose(snail, 0);
      S.mark(snail, "note");
      await S.go(S.wait(1400));
    } else {
      S.cycle(tort, TOR.BARE, 4, 640);
      act.walking = true;
      await creep(S, tort, S.X(0.9) - d * 30, plod);
      act.walking = false;
      S.pose(tort, TOR.UP); // it looks up at the flag
      await S.go(S.wait(900));
      S.cycle(tort, TOR.BARE, 4, 640);
      act.walking = true;
      await creep(S, tort, S.X(0.9), plod);
      S.mark(tort, "note"); // first past the flag
      await creep(S, tort, beyond(S, tort), plod);
      act.walking = false;
      await S.go(S.wait(500));
    }
    await S.move(S.floor, [{ opacity: 1 }, { opacity: 0 }], 900); // not S.go: once faded, nothing may come back
  });
}

// The weather went: the hare wakes and bolts, the way it was going; the blanket slides off it.
async function bolt(S) {
  const { hare, tort, cover, asleep, walking } = S.act;
  if (walking) $(S.slide(tort, tort.x + S.d * 60, 1600)).catch(() => {});
  if (asleep) {
    S.pose(hare, H.SIT);
    if (cover) setFrame(cover, sprites().blanket, 1);
    S.mark(hare, "bang", { ms: 900 });
    await $(S.wait(500));
  }
  S.cycle(hare, H.RUN, 2, 180);
  await $(S.slide(hare, beyond(S, hare), (Math.abs(beyond(S, hare) - hare.x) / 270) * 1000));
}

defineSeason({
  id: "hares-nap",
  name: "The hare's nap, once more",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "mild" },
    actor: { name: "the hare", select: '[data-sf-actor="hare"]' },
  },
  internals: { WHEN, HARE, TORTOISE, H, TOR, ART, sprites },
});
