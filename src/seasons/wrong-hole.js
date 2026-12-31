// wrong-hole: everyday show, on a cold to mild, cloudy or foggy day with no holiday: a mole pops up, studies its map, looks about, sighs and goes down; then the same again on another stretch of the edge
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the mole, 20 × 14 with 10 free columns on both sides for the map held out, from the front; its lowest rows stay in the heap
const MOLE_PAL = { ...PAL,
  m: "#58495a", h: "#776579", j: "#2e2430", p: "#f58aa8", // fur, its light top, closed eyes, the nose
  c: "#efbda3", t: "#b97a5c", // the big digging paws and their claws
  q: "#fdf8df", x: "#d5bf85", // paper and its folds
};
const HEAD = ["..hhhhhh..", ".hhhhhhhh.", "mkwmmmmwkm", "mmmppppmmm", "mmmppppmmm", "mmmmppmmmm"];
const HEAD_SIGH = fr(HEAD, { 2: "mjjmmmmjjm" });
const SIDE = ["......hhhhhh..", "....hhhhhhhhh.", "ppmmmkwmmmmmmm", "ppmmmmmmmmmmmm", "...mmmmmmmmmm.", "......mmmmmmm."]; // turned: the long snout out, clear of the paw
const NOSE = ["pppp", "pppp", ".pp."];
const BODY = ["..mmmmmmmmmm..", ".mmmmmmmmmmmm.", "mmmmmmmmmmmmmm", "mmmmmmmmmmmmmm", "mmmmmmmmmmmmmm", "mmmmmmmmmmmmmm", "mmmmmmmmmmmmmm", "mmmmmmmmmmmmmm"];
const PAW = [".ccc.", "ccccc", "ccccc", "tctct"];
const SHEET = [ // blank paper, its folds, one winding way and a cross, clear of the heap
  "qvvqxqqqxqqq",
  "qqvqxqqqxqqq",
  "qqvvxqqrxrqq",
  "qqqvvqqqrqqq",
  "qqqqvvvrxrqq",
  "qqqqxqqqxqqq",
  "qqqqxqqqxqqq",
];
const FOLDED = ["xqqx", "qqqx", "xvqx", "qvqx", "xqqx", "qqqx"];
const HALF = SHEET.map((r) => r.slice(2, 10));
const TURNED = SHEET.map((r) => [...r].reverse().join("")).reverse(); // upside down
const layer = (src, x, y) => stamp(blank(20, 14), src, x, y);
// head: the head layer; paws: x of the left and right paw, and their row;
// map: its rows, drawn at row my; nose: the row of the nose on the paper
function frame({ head, drop = 0, paws = [0, 15], py = 6, map, my = 5, nose }) {
  let f = stamp(blank(20, 14), BODY, 3, 5 + drop);
  f = stamp(f, head, 0, 0);
  if (map) f = stamp(f, map, 10 - map[0].length / 2, my);
  if (nose != null) f = stamp(f, NOSE, 8, nose);
  for (const x of paws) f = stamp(f, PAW, x, py);
  return f;
}
const wide = (f) => stamp(blank(40, 14), f, 10, 0);
// the map held out beside it, clear of the body, a paw on its near edge and one on the heap
const held = (map) => stamp(stamp(wide(frame({ head: mirror(layer(SIDE, 2, 0)), paws: [0] })), map, 28, 0), PAW, 25, 4);
const MOLE = [
  frame({ head: layer(HEAD, 5, 0) }), // up: the paws on the rim of the heap
  frame({ head: layer(HEAD, 5, 0), paws: [4, 11], map: FOLDED }),
  frame({ head: layer(HEAD, 5, 0), paws: [2, 13], map: HALF }),
  frame({ head: layer(HEAD, 5, 0), map: SHEET }),
  frame({ head: layer(HEAD, 5, 2), drop: 1, map: SHEET, nose: 5 }), // nose on the paper
  frame({ head: layer(SIDE, 0, 0), map: SHEET, py: 7 }),
  frame({ head: mirror(layer(SIDE, 0, 0)), map: SHEET, py: 7 }),
  frame({ head: layer(HEAD_SIGH, 5, 2), drop: 2, map: SHEET, my: 8, py: 8 }), // shoulders down
  frame({ head: layer(HEAD_SIGH, 5, 2), drop: 2, map: TURNED, my: 8, py: 8 }),
].map(wide).concat([held(SHEET), held(TURNED)]);
const F = { UP: 0, FOLDED: 1, HALF: 2, OPEN: 3, STUDY: 4, LEFT: 5, RIGHT: 6, SIGH: 7, SIGH2: 8, HELD: 9, TURNED: 10 };
const HEAP = [[
  "......ll.......l......",
  "....llbbbbllbbbbbl....",
  ".lbbabbbbbbbbbbbabbbl.",
  "bbbbbbbbbbbabbbbbbbbbb",
]];
const BREATH = [["..nnn..", ".nnnngg", "nnnnnng", ".gg.gg."]];
const ART = {
  mole: { frames: MOLE, pal: MOLE_PAL },
  other: { frames: MOLE, pal: { ...MOLE_PAL, q: "#bfe0ff", x: "#86b4e0" } }, // the second mole of the rare act: a blue map
  map: { frames: [SHEET], pal: MOLE_PAL },
  blue: { frames: [SHEET], pal: { ...MOLE_PAL, q: "#bfe0ff", x: "#86b4e0" } },
  heap: { frames: HEAP, pal: PAL },
  breath: { frames: BREATH, pal: PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "partlycloudy", "fog"], band: ["cold", "cool", "mild"], phase: ["dawn", "morning", "afternoon", "dusk"] };

// ---- the heap: a picture in front of the mole that rises out of the edge and sinks
const under = (h) => `translate(0px,${h}px)`;
function heapAt(S, x) {
  const sp = sprites().heap, el = frameEl(sp, 0, x - sp.w / 2, S.y - sp.h + 2);
  el.dataset[S.leg.c ? "sfTied" : "sfFixed"] = "";
  el.dataset.heap = "";
  el.style.transform = under(sp.h);
  S.floor.appendChild(el);
  let low = sp.h; // how far under it is now
  const move = async (to) => {
    const ok = await S.move(el, [{ transform: under(low) }, { transform: under(to) }], 450, "ease-out");
    if (ok) el.style.transform = under(low = to);
    return ok; // S.go ends the act on a falsy step
  };
  return { el, rise: () => move(0), sink: () => move(sp.h) };
}
// A mole and its heap, side by side in S.holes (the way out reads them).
function hole(S, x, sp = sprites().mole) {
  const a = S.add(sp, "mole");
  S.place(a, x, S.y + a.h, 1);
  const h = { a, x, heap: heapAt(S, x) }; // the heap after the mole: in front of it
  S.holes.push(h);
  return h;
}
const comeUp = (S, a, ms = 600) => S.up(a, null, ms);
const face = (S, a, f) => S.pose(a, f, 1);
const sigh = async (S, a, f) => {
  face(S, a, f);
  await S.go(S.wait(250));
  rise(S.run, S.floor, sprites().breath, a.x + 17, S.y - 8, { up: 10, dx: 9, ms: 1100 });
  await S.go(S.wait(1000));
  return true;
};

// One visit at x: up, unfold, hold the map out, study it, look about (first) or turn it upside down (again), sigh, down.
async function visit(S, x, first) {
  const { a, heap } = hole(S, x);
  await S.go(heap.rise());
  await S.go(S.wait(500));
  await S.go(comeUp(S, a));
  await S.go(S.wait(500));
  for (const f of [F.FOLDED, F.HALF]) { face(S, a, f); await S.go(S.wait(350)); }
  face(S, a, F.HELD);
  await S.go(S.wait(1300));
  face(S, a, F.STUDY);
  await S.go(S.wait(first ? 1300 : 900));
  if (first) {
    face(S, a, F.LEFT);
    await S.go(S.wait(750));
    face(S, a, F.RIGHT);
    await S.go(S.wait(750));
    face(S, a, F.STUDY);
    await S.go(S.wait(900));
  } else {
    face(S, a, F.TURNED);
    await S.go(S.wait(1400));
  }
  await S.go(sigh(S, a, first ? F.SIGH : F.SIGH2));
  await S.go(S.down(a, 600));
  await S.go(S.wait(600));
  await S.go(heap.sink());
  S.holes.pop(); // done with: the way out leaves it alone
}

// A map flying from one pair of paws to the other.
async function fly(S, sp, x0, x1, lift) {
  const el = frameEl(sp, 0, 0, 0), y = S.y - 11;
  el.dataset[S.leg.c ? "sfTied" : "sfFixed"] = "";
  el.dataset.flying = "";
  S.floor.appendChild(el);
  const at = (x, y) => ({ transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h / 2)}px)` });
  const ok = await S.move(el, arcFrames({ x: x0, y }, { x: x1, y }, lift, at), 800);
  el.remove();
  return ok;
}

// The rare act: two moles at once, who trade maps.
async function meeting(S) {
  const mid = S.X(0.5), l = hole(S, mid - 34), r = hole(S, mid + 34, sprites().other);
  const both = (f) => Promise.all([l, r].map(f));
  await S.go(both((h) => h.heap.rise()));
  await S.go(S.wait(400));
  await S.go(both((h) => comeUp(S, h.a)));
  face(S, l.a, F.OPEN);
  face(S, r.a, F.OPEN);
  await S.go(S.wait(900));
  face(S, l.a, F.RIGHT); // they see each other
  face(S, r.a, F.LEFT);
  await S.go(S.wait(1300));
  face(S, l.a, F.UP); // the maps change paws
  face(S, r.a, F.UP);
  await S.go(Promise.all([fly(S, sprites().map, l.x, r.x, 34), fly(S, sprites().blue, r.x, l.x, 16)]));
  S.swap(l.a, sprites().other);
  S.swap(r.a, sprites().mole);
  face(S, l.a, F.OPEN);
  face(S, r.a, F.OPEN);
  await S.go(S.wait(1100));
  for (let i = 0; i < 2; i++) { // a nod
    face(S, l.a, F.STUDY);
    face(S, r.a, F.STUDY);
    await S.go(S.wait(350));
    face(S, l.a, F.OPEN);
    face(S, r.a, F.OPEN);
    await S.go(S.wait(350));
  }
  await S.go(S.wait(400));
  await S.go(both((h) => S.down(h.a, 600)));
  await S.go(S.wait(600));
  await S.go(both((h) => h.heap.sink()));
}

// The weather went: every mole goes down, and its heap after it.
async function retreat(S) {
  await $(Promise.all(S.holes.map((h) => S.down(h.a, 600))));
  await $(Promise.all(S.holes.map((h) => h.heap.sink())));
}

function play(run) {
  return skit(run, { w: 200, h: 34, max: 420, leave: retreat }, async (S) => {
    S.holes = [];
    if (S.rare) return meeting(S);
    await visit(S, S.X(0.22), true);
    await S.go(S.wait(700));
    await visit(S, S.X(0.76), false);
  });
}

defineSeason({
  id: "wrong-hole",
  name: "The wrong hole",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "afternoon", band: "mild" },
    actor: { name: "mole", select: '[data-sf-actor="mole"]' },
  },
  internals: { WHEN, MOLE, F, HEAP, ART, sprites },
});
