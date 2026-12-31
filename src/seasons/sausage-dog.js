// sausage-dog: everyday show, on a dry day with no holiday: the front half of a sausage dog trots past, the middle keeps coming, the back half arrives much later
//
// Stateless; one act (helpers/skit.js, skit) per sequence. The dog is two
// actors and a middle of short slices worn by the front one.

// ---- art: facing right, feet on the bottom row; L B D are the body (a jumper covers them)
const DOG_PAL = { ...PAL, L: "#cf8140", B: "#a85a2a", D: "#83431d", h: "#b96a30", q: "#5e2a12", a: "#6e3717" };
const FRONT = [ // 18 × 12, the rear edge is where the middle joins
  ".........hhhh.....",
  "........hhhhhh....",
  "........qqhhkh....",
  "........qqqhhhhhkk",
  "........qqqhhhhhhh",
  "LLLLLLLLqqqhhhh...",
  "BBBBBBBBqqqBB.....",
  "BBBBBBBBBqqBB.....",
  "BBBBBBBBBBBBB.....",
  "DDDDDDDDDDDDD.....",
  ".......aa..hh.....",
  ".......aaa.hhh....",
];
const BEHIND = { 0: "..........hhhh....", 1: ".........hhhhhh...", 2: ".....khhhhkhqqh...", 3: ".....hhhhhhhqqq...", 4: "..........hhqqq...", 5: "LLLLLLLLLLhhqq....", 6: "BBBBBBBBBBBBB.....", 7: "BBBBBBBBBBBBB....." };
const FRONT_F = [
  FRONT,
  fr(FRONT, { 10: "......aa....hh....", 11: ".....aaa....hhh..." }),
  fr(FRONT, { 10: "........aahh......", 11: "........hhh......." }),
  fr(FRONT, { 10: "......hh....aa....", 11: ".....hhh....aaa..." }),
  fr(FRONT, BEHIND), // it looks back over its shoulder
];
const BACK = [ // 16 × 12, the front edge is where the middle joins
  "................",
  "h...............",
  "hh..............",
  ".h..............",
  ".hh.............",
  "..hLLLLLLLLLLLLL",
  "..BBBBBBBBBBBBBB",
  "..BBBBBBBBBBBBBB",
  "..BBBBBBBBBBBBBB",
  "...DDDDDDDDDDDDD",
  "...aa..hh.......",
  "...aaa.hhh......",
];
const WAGGED = { 1: "................", 2: "................", 3: "hhh.............", 4: "..hh............" };
const OVER = { 1: ".....h..........", 2: "....hh..........", 3: "...hh...........", 4: "..hh............" }; // the tail swung the other way
const SIT = [ // the rump down on the card, a round haunch, a hind paw forward, the tail up
  "................",
  "h...............",
  "hh..............",
  ".hh.............",
  ".hh.............",
  "..hh..LLLLLLLLLL",
  "..hhLLLBBBBBBBBB",
  "..hLLBBDDBBBBBBB",
  "..BBBBBBBDBBBBBB",
  ".BBBBBBBBDDDDDDD",
  ".BBBBBBBBD......",
  "..BBBBhhhhhh....",
];
const BACK_F = [
  BACK,
  fr(BACK, { ...WAGGED, 10: "..aa....hh......", 11: ".aaa....hhh....." }),
  fr(BACK, { 10: "....aahh........", 11: "....hhh........." }),
  fr(BACK, { ...WAGGED, 10: "..hh....aa......", 11: ".hhh....aaa....." }),
  SIT,
  fr(SIT, OVER),
  fr(BACK, OVER), // standing, a wag
];
// A slice of the middle, on the grid of a painted half (14 rows), with its own
// outline; its last column lies over the slice before it.
const SLICE = [["", "", "", "", "", "o", "L", "B", "B", "B", "D", "o", "", ""].map((c) => (c || ".").repeat(5))];
// The striped jumper, all along the body (x0: the outline column a painted half has before it).
const jumper = (x0) => (f) => f.map((r) => r.replace(/[LBD]/g, (c, x) => ((x + x0) % 4 < 2 ? (c === "D" ? "d" : "r") : c === "D" ? "w" : "n")));
const F = { STAND: 0, LOOK: 4, SIT: 4, SITWAG: 5, WAG: 6 };
const ART = {
  front: { frames: FRONT_F, pal: DOG_PAL }, back: { frames: BACK_F, pal: DOG_PAL }, slice: { frames: SLICE, pal: DOG_PAL, ring: false },
  frontJ: { frames: FRONT_F.map(jumper(1)), pal: DOG_PAL }, backJ: { frames: BACK_F.map(jumper(1)), pal: DOG_PAL }, sliceJ: { frames: SLICE.map(jumper(0)), pal: DOG_PAL, ring: false },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy", "fog", "windy", "windy-variant"], phase: ["dawn", "morning", "afternoon", "dusk"] };
const PACE = 55, STEP = 53, CATCH = 56; // px/s; px between two looks at the weather; px the back catches up

// Both or one of the halves, facing dog.f, dx px on towards the far end; mid(u, ms)
// moves the middle along, piece by piece with them (u: how far, 0 … 1).
async function trot(S, who, dx, mid) {
  const n = Math.ceil(Math.abs(dx) / STEP);
  for (const a of who) S.pose(a, -1, S.dog.f);
  for (let i = 0; i < n; i++) {
    const ms = ((Math.abs(dx) / n) / PACE) * 1000, moves = who.map((a) => S.slide(a, a.x + (S.d * dx) / n, ms));
    if (mid) moves.push(mid((i + 1) / n, ms));
    await S.go(Promise.all(moves).then((ok) => ok.every(Boolean)));
  }
  for (const a of who) S.pose(a, F.STAND, S.dog.f);
}
// The middle, len px long, with humps [[px behind the front half, width, height]], in ms.
function shape(S, len, humps, ms) {
  const all = S.dog.slices;
  return Promise.all(all.map((el, i) => {
    const s = (i * (len - 8)) / (all.length - 1);
    const up = humps.reduce((y, [c, w, h]) => (Math.abs(s - c) < w / 2 ? y + (h * (1 + Math.cos((2 * Math.PI * (s - c)) / w))) / 2 : y), 0);
    const to = `translate(${(-s).toFixed(1)}px,${-Math.round(up)}px)`;
    if (!ms) { el.style.transform = to; return true; }
    return S.move(el, [{ transform: el.style.transform }, { transform: to }], ms);
  })).then((ok) => ok.every(Boolean));
}

// The weather goes: it backs out the way it came.
async function backOut(S) {
  if (!S.dog) return;
  const { front, back, f } = S.dog, both = [front, back];
  const far = Math.max(...both.map((a) => (a.x - S.X(0)) * S.d)) + 40, ms = Math.min(2300, (far / 140) * 1000);
  for (const a of both) S.pose(a, -1, f);
  await $(Promise.all(both.map((a) => S.slide(a, a.x - S.d * far, ms))).then((ok) => ok.every(Boolean)));
}

function play(run) {
  return skit(run, { w: 200, h: 28, max: 360, leave: backOut }, async (S) => {
    const cold = S.ctx.band === "freezing" || S.ctx.band === "cold", sp = sprites(), J = cold ? "J" : "";
    const back = S.add(sp["back" + J], "sausage-tail", { cycle: 320 }), front = S.add(sp["front" + J], "sausage-dog", { cycle: 480 });
    const f = S.rare ? -S.d : S.d; // rare: tail first
    const K = (front.w + back.w) / 2 - 20; // the halves' centres are the middle's length plus this apart
    const len = 8 * Math.round((0.82 * S.wide + 2) / 8), gap = len + K; // whole stripes of the jumper, one a slice
    const slices = Array.from({ length: len / 8 }, () => {
      const el = frameEl(sp["slice" + J], 0, 0, 0, { attrs: "data-sf-slice" });
      front.el.fl.appendChild(el);
      return el;
    });
    S.dog = { front, back, f, slices };
    shape(S, len, [], 0);
    const lead = S.rare ? back : front, last = S.rare ? front : back;
    S.place(lead, S.X(0) - S.d * 22, S.y, f);
    S.place(last, lead.x - S.d * gap, S.y, f);
    for (const a of [front, back]) S.pose(a, F.STAND, f);

    if (S.rare) { // the tail end comes first, sits down and waits for the rest
      await trot(S, [back, front], 0.8 * S.wide + 22);
      await S.go(S.wait(400));
      S.pose(back, F.SIT);
      await S.go(S.wait(800));
      const to = S.X(0.22), near = (back.x - to) * S.d - K;
      const loops = (u) => [0.2, 0.5, 0.8].map((v) => [v * near, 64, 10 * u]);
      await S.go(S.hold([[back, [F.SIT, F.SITWAG]]], 1400, 350));
      await trot(S, [front], (to - front.x) * S.d, (u, ms) => shape(S, len + (near - len) * u, loops(u), ms));
      await S.go(S.wait(500));
      S.pose(front, F.LOOK);
      await S.go(S.hold([[back, [F.SIT, F.SITWAG]]], 1100, 300));
      S.pose(front, F.STAND);
      S.pose(back, F.STAND);
      await S.go(S.wait(400));
      await trot(S, [back], len - near, (u, ms) => shape(S, near + (len - near) * u, loops(1 - u), ms)); // the tail end sets off first
    } else {
      await trot(S, [front, back], 0.82 * S.wide + 22); // the head is nearly over, the back not yet seen
      await S.go(S.wait(300));
      S.pose(front, F.LOOK);
      await S.go(S.wait(900));
      const short = len - CATCH, hump = (u) => [[short * 0.45, 112, 12 * u]];
      await trot(S, [back], CATCH, (u, ms) => shape(S, len - CATCH * u, hump(u), ms));
      await S.go(S.hold([[back, [F.WAG, F.STAND]]], 1600, 200)); // both ends are here: the tail wags, the head sees it
      S.pose(back, F.STAND);
      S.pose(front, F.STAND);
      await S.go(S.wait(400));
      await trot(S, [front], CATCH, (u, ms) => shape(S, short + CATCH * u, hump(1 - u), ms));
    }
    await trot(S, [front, back], (S.X(1) - last.x) * S.d + last.w / 2 + 4); // off the card, the trailing half last
  });
}

defineSeason({
  id: "sausage-dog",
  name: "The long sausage dog",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "mild" },
    actor: { name: "the sausage dog", select: '[data-sf-actor="sausage-dog"]' },
  },
  internals: { WHEN, FRONT_F, BACK_F, SLICE, F, DOG_PAL, ART, sprites },
});
