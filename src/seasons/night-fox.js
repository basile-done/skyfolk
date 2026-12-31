// night-fox: everyday show, on a dry night with no holiday: a fox tiptoes past a sleeping mouse, steps over it, brushes it with its tail and tucks its leaf back in
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the fox 26 × 14, the mouse 16 × 8 in 24, facing right, feet on the bottom row
const FOX_PAL = { ...PAL, r: "#e8722c", s: "#b04c18", w: "#fbf3e6", l: "#4a2a1c", p: "#ffd6a6", k: "#1d120c" };
// a fox is put together from its parts; a dot of a part leaves what is under it
const parts = (...list) => {
  const g = Array.from({ length: 14 }, () => Array(26).fill("."));
  for (const [x, y, rows] of list) rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") g[y + j][x + i] = ch; }));
  return g.map((row) => row.join(""));
};
const HEAD = [
  "..s....s...",
  "..rr..rr...",
  ".rrrrrrr...",
  ".rrrrrrrr..",
  ".rrrrrkrrr.",
  ".wrrrrrrrrk",
  ".wwwwrwwww.",
  "..wwwwww...",
];
const WIDE = fr(HEAD, { 3: ".rrrrwwrrr.", 4: ".rrrrwkrrr." }); // the eye wide open
const TAIL = ["ww......", "wwww....", "wwrrr...", ".rrrrr..", ".srrrrr.", "..srrrr.", "...ssrrr", ".....srr"];
const FLAT = ["wwrrrr..", "wwwrrrrr", ".wssrrrr"]; // the tail held straight out
const LOW = ["....srrr", "..srrrr.", ".rrrrr..", "wwrrr...", "wwww...."]; // the tail droops behind
const BODY = [".rrrrrrrrr..", "rrrrrrrrrrrr", "rrrrrrrrrwww", ".ssswwwwww.."];
const UPTAIL = ["..ww.", ".www.", ".wwr.", ".rrr.", ".rrrr", ".srrr", "..srr", "...sr"]; // straight up
const TIPPED = [ // the head thrown back, the nose in the air
  "........k...",
  ".......rrw..",
  "s.....rrrw..",
  "rrs..rrrrw..",
  ".rrrrrkrww..",
  "srrrrkrrww..",
  ".rrrrrrww...",
  "...rrrww....",
];
const CHEEK = ["ww", "ww"]; // a held breath
// legs, rows 10 to 13, on the very tips of the toes
const HIND = [".s...rr...", ".s....r...", ".l....l...", "..l....l.."];
const WALK = [
  [8, 10, ["rr....s...", "r......s..", "l......l..", ".l......l."]],
  [8, 10, [".rr..s....", "..r..s....", "..l..l....", "...l..l..."]],
  [8, 10, ["..s...rr..", ".s......r.", ".l......l.", "..l......l"]],
  [8, 10, ["...s.rr...", "...s.r....", "...l.l....", "....l.l..."]],
];
const FORE = [["r.", "r.", "l.", ".l"], ["rrrr.", "...r.", "..ll."], ["r.", "r.", "l.", ".l"], ["ssss.", "r..s.", "l.ll.", ".l..."]]; // a paw high at every other step
const fox = (o = {}) => parts(
  o.tail === "flat" ? [0, 5, FLAT] : o.tail === "low" ? [0, 6, LOW] : [0, 1, TAIL],
  [7, 6, BODY],
  o.back || [8, 10, HIND],
  o.front || [16, 10, FORE[0]],
  [15, o.dip || 0, o.head || HEAD],
  ...(o.more || []),
);
const STEPS = WALK.map((back, i) => fox({ back, front: [16, 10, FORE[i]] }));
const STILL = fox();
const PUFF = [20, 7, CHEEK];
const UPF = fox({ front: [17, 8, ["r.....", "rrrrr.", ".rrrrr", "....pp", "....pp"]], more: [PUFF] }); // a front paw right up
const UPF2 = fox({ front: [17, 8, ["r.....pp", "rr....pp", ".rrrrrr."]], more: [PUFF] });
const PLANTED = [10, 10, ["s....r.s.", "s....r.s.", "l....l.l.", ".l....l.l"]]; // the three that stand
const UPH = fox({ back: [1, 8, ["pp.....rr", "pp...rrr.", ".rrrrrr..", "..rrr...."]], front: PLANTED, more: [PUFF] }); // a hind paw right up
const UPH2 = fox({ back: [0, 7, ["pp........", "pp.....rrr", "rrrrrrrrr.", "...rrrr..."]], front: PLANTED, more: [PUFF] });
const DOWN = fox({ more: [PUFF, [18, 10, ["s.", "s.", "l.", ".l"]]] }); // all four down, the breath still held
const FROZEN = fox({ head: WIDE, tail: "flat", front: [17, 9, ["rrr..", "..rr.", "..pp.", "..pp."]] }); // on three legs
const BRUSH = fox({ tail: "low" });
const BOW = fox({ dip: 5, head: fr(HEAD, { 1: "rrr..rr....", 2: "rrrrrrrr...", 3: "rrrrrrrrr..", 4: "rrrrrrkrrr.", 5: "swrrrrrrrrk", 6: "swwwwrwwww." }), front: [16, 10, ["r.....", ".r....", "..rr..", "....ll"]] }); // nose down to the leaf
const BACK = parts([0, 1, TAIL], [7, 6, BODY], [8, 10, HIND], [16, 10, FORE[0]], [13, 0, TIPPED]); // ah, ah
const SNEEZE = parts([4, 0, UPTAIL], [7, 6, BODY], [5, 9, ["..rr.s", ".rr.ss", "ll.ll."]], [16, 9, ["r.rr..", "ss.rr.", ".ll.ll"]],
  [13, 3, fr(HEAD, { 4: ".rrrrkkrr..", 5: ".wrrrrrrrk.", 6: ".wwwwrwww.." })], [23, 6, ["..v", "...", "v..", "..v"]]); // off all four feet
const FOXES = [...STEPS, STILL, UPF, UPF2, UPH, UPH2, FROZEN, BRUSH, BOW, BACK, DOWN, SNEEZE];
const F = { STILL: 4, UPF: 5, UPF2: 6, UPH: 7, UPH2: 8, FROZEN: 9, BRUSH: 10, BOW: 11, BACK: 12, DOWN: 13, SNEEZE: 14 };

const MOUSE_PAL = { ...PAL, m: "#b9bcc8", n: "#878b99", p: "#ff9db0", w: "#f4f1ea", g: "#6fae3e", d: "#3f7a2a", k: "#1d120c" };
const MICE = [
  [ // asleep, the leaf over it
    "................",
    "................",
    "..........mm....",
    ".....ggg.mppm...",
    "...ggggdggpmm...",
    "..gggddgggmmmm..",
    ".ggddggggdmkkmm.",
    "ddgggggggmmmmmmp",
  ],
  [ // rolling over, paws in the air
    "................",
    "....p......p....",
    "....m..p..mm....",
    "....mm.m..m.mm..",
    ".....wwwwww.mpm.",
    "....mwwwwwwmmmm.",
    ".ggnmmwwwwmmkkm.",
    "gdddgpnnnnnnnnp.",
  ],
  [ // asleep on the other side, the leaf slid off to its tail
    "................",
    "................",
    "..........mm....",
    ".........mppm...",
    ".....mmmmmpmm...",
    "..ggmmmmmmmmmm..",
    ".gdggmmmmmmkkmm.",
    "gggdggwwwmmmmmmp",
  ],
  [ // the leaf half way up
    "................",
    "................",
    "..........mm....",
    ".........mppm...",
    "....gggmmmpmm...",
    "..ggdgggmmmmmm..",
    ".gdggdggmmmkkmm.",
    "ggggggggwmmmmmmp",
  ],
  [ // an arm out from under its chin and the paw raised, still asleep
    "................mmm.",
    "...............mpppm",
    "..........mm...mpppm",
    ".....ggg.mppm...mmm.",
    "...ggggdggpmm....mm.",
    "..gggddgggmmmm...mm.",
    ".ggddggggdmkkmmp.mm.",
    "ddggggggmmnnnnnnnnn.",
  ],
].map((f) => f.map((r) => `....${r.padEnd(20, ".")}`)); // room for the arm, the mouse in the middle
const M = { ASLEEP: 0, ROLL: 1, BARE: 2, HALF: 3, BLESS: 4 };
const ART = { fox: { frames: FOXES, pal: FOX_PAL }, mouse: { frames: MICE, pal: MOUSE_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy", "cloudy", "fog"], phase: ["night"] };

function play(run) {
  return skit(run, { w: 170, h: 34, max: 330, speed: 40, cycle: 640, stand: F.STILL }, async (S) => {
    const a = S.add(sprites().fox, "fox");
    const m = S.add(sprites().mouse, "mouse");
    const d = S.d, mx = S.X(0.52), wait = (ms) => S.go(S.wait(ms));
    const zed = () => S.mark(m, "zed", { at: 8, up: 9, ms: 1700 });
    const mouse = (f, dir = m.d) => S.pose(m, f, dir);
    S.place(m, mx, S.y, d);
    mouse(M.ASLEEP);
    S.fade(m, 0, 1, 900);
    zed();
    await S.go(S.come(a, 0.52 - (d * 34) / (S.leg.x1 - S.leg.x0))); // stops short of the mouse
    zed();
    await wait(1100);
    for (const f of [F.UPF, F.UPF2, F.UPH, F.UPH2]) { // over it, one paw after another
      if (f === F.UPH) zed(); // the last one until it has settled again
      S.pose(a, f);
      await wait(450);
      await S.go(S.slide(a, a.x + d * 17, 600, "ease-in-out")); // the other feet stay on the card
      S.pose(a, F.DOWN);
      await wait(250);
    }
    await wait(300);
    S.pose(a, F.BRUSH); // the tail
    await wait(450);
    mouse(M.ROLL);
    await wait(150);
    S.pose(a, F.FROZEN);
    await wait(900);
    mouse(M.BARE, -d); // over on the other side
    await wait(1100);
    zed(); // it sleeps on
    await wait(700);
    S.pose(a, F.STILL, -d);
    await wait(600);
    S.pose(a, F.BOW); // takes the leaf
    await wait(700);
    for (const f of [M.HALF, M.ASLEEP]) { // and pulls it up
      mouse(f);
      await S.go(S.slide(a, a.x - d * 4, 420));
      await wait(250);
    }
    await wait(300);
    await S.go(S.walk(a, S.leg.c && S.leg, mx + d * Math.min(46, S.wide * 0.48 - 44))); // on tiptoe again, a few steps, its nose clear of the end
    zed();
    await wait(500);
    if (S.rare) { // a sneeze that must not be heard, and good manners in its sleep
      for (const ms of [300, 350, 900]) { // ah, ah, aah
        S.pose(a, F.DOWN);
        await wait(260);
        S.pose(a, F.BACK);
        await wait(ms);
      }
      await S.go(S.jump(a, a.x, S.y, 18, F.SNEEZE, 480));
      S.land(a);
      S.pose(a, F.FROZEN, -d); // did it hear?
      await wait(900);
      mouse(M.BLESS);
      await wait(1500);
      mouse(M.ASLEEP);
      S.pose(a, F.STILL, d);
      await wait(500);
    }
    await S.go(S.off(a, d));
    zed();
    await wait(900);
    await S.go(S.fade(m, 1, 0, 800));
  });
}

defineSeason({
  id: "night-fox",
  name: "The fox in the small hours",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "night", band: "mild" },
    actor: { name: "the fox", select: '[data-sf-actor="fox"]' },
  },
  internals: { WHEN, FOXES, F, MICE, M, FOX_PAL, MOUSE_PAL, ART, sprites },
});
