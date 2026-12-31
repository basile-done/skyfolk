// snow-bump: everyday show, on a snowy day with no holiday: a bump travels under the snow, two ears and a hare come up, look about, find it is the wrong place, and go down again
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the hare 14 × 14 (head and ears only), the bump 20 × 6, facing right
const HARE_PAL = { ...PAL, h: "#a57c52", w: "#f3e6d0", p: "#e9848f" }; // fur, muzzle, the inside of the ears
const FRONT = [
  "..kk......kk..",
  ".hkkh....hkkh.",
  ".hpph....hpph.",
  ".hpph....hpph.",
  "..hpph..hpph..",
  "..hpph..hpph..",
  "...hhh..hhh...",
  "..hhhhhhhhhh..",
  ".hhkkhhhhkkhh.",
  ".hhkkhhhhkkhh.",
  ".hhhwwppwwhhh.",
  "..hhwwkkwwhh..",
  "...hhwwwwhh...",
  "...hhwwwwhh...",
];
const SIDE = [ // the ears laid back, the nose out in front
  "kk.....kk.....",
  "kkk....kkk....",
  ".hph....hph...",
  ".hpph...hpph..",
  "..hpph..hpph..",
  "...hpph.hpph..",
  "....hhhhhhhh..",
  "....hhhhhhhh..",
  "...hhhhhhkkhh.",
  "...hhhhhhkkhhh",
  "...hhhhhhhwwpp",
  "...hhhhhwwwww.",
  "...hhhhhwww...",
  "...hhhhhww....",
];
const DROOP = [ // the ears folded over, the tips hanging
  "..............",
  "..hhh....hhh..",
  ".hpph....hpph.",
  "hpphh....hhpph",
  "hh.hh....hh.hh",
  "kk.hh....hh.kk",
  "...hhh..hhh...",
  ...FRONT.slice(7),
];
// the snow: white with a pale blue-grey edge of its own (no dark outline)
const SNOW_PAL = { ...PAL, q: "#819cbd", g: "#d5e4f2" };
const HEAP_A = [
  "........qqqqq.......",
  "......qqnnnnnqq.....",
  ".....qnnnnnnnnnq....",
  "...qqnnnnnnnnnnnq...",
  ".qqnnnnnnnnnnnnnnq..",
  "qggggggggggggggggggq",
];
const HEAP_B = [ // the crest pushed on, a crumb thrown up behind
  "..........qqqqq.....",
  ".q......qqnnnnnqq...",
  "......qqnnnnnnnnnq..",
  "....qqnnnnnnnnnnnq..",
  "..qqnnnnnnnnnnnnnnq.",
  "qggggggggggggggggggq",
];
const OPEN = [ // broken open round a head
  "....................",
  "....................",
  "....................",
  "..qqq..........qqq..",
  ".qnnnqqqqqqqqqqnnnq.",
  "qggggggggggggggggggq",
];
const FLAT = [
  "....................",
  "....................",
  "....................",
  "....................",
  ".....qqqqqqqqqq.....",
  "..qqgggggggggggggq..",
];
const HARE = [FRONT, SIDE, DROOP], HEAP = [HEAP_A, HEAP_B, OPEN, FLAT];
const F = { FRONT: 0, SIDE: 1, DROOP: 2 }, H = { A: 0, B: 1, OPEN: 2, FLAT: 3 };
const ART = { hare: { frames: HARE, pal: HARE_PAL }, bump: { frames: HEAP, pal: SNOW_PAL, ring: false } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["snowy"], phase: ["dawn", "morning", "afternoon", "dusk"] };
const EARS = 22, LONG = 26, SPEED = 40; // px of the hare that show only its ears, and all of them; the bump's px a second
const BUMP = { name: "bump" };

// A hare under its bump: one of the two, waiting below the edge.
const pair = (S, hare, bump) => ({ hare, bump, d: bump.d });
const under = (S, p) => { S.place(p.hare, p.bump.x, S.y + p.hare.h, p.d); p.hare.under = true; p.hare.el.style.visibility = "hidden"; };
// One step of all of them together, so that the weather stops them together.
const all = (S, list, f) => S.go(Promise.all(list.map(f)).then((r) => r.every(Boolean)));
// Bumps travel, each [pair, x], in the time the first needs; in short
// stretches, so that the weather can stop them on the way.
async function dig(S, ...ways) {
  const ms = (Math.abs(ways[0][1] - ways[0][0].bump.x) / SPEED) * 1000, n = Math.ceil(ms / 500);
  const legs = ways.map(([{ bump, d }, x]) => ({ bump, d, dx: (x - bump.x) / n }));
  for (const { bump, d } of legs) S.pose(bump, { from: H.A, n: 2, ms: 360 }, d);
  for (let i = 0; i < n; i++) await all(S, legs, ({ bump, dx }) => S.slide(bump, bump.x + dx, ms / n));
  for (const { bump, d } of legs) S.pose(bump, H.A, d);
}
// Only the ears.
async function ears(S, pairs, frame, px = EARS) {
  for (const p of pairs) {
    under(S, p);
    S.pose(p.hare, frame, p.d);
    p.hare.under = false;
    p.hare.el.style.visibility = "";
  }
  await all(S, pairs, (p) => S.up(p.hare, null, 450, px));
  await S.go(S.wait(800));
}
// The ears first, then the snow breaks and the whole head is out.
async function peep(S, pairs, frame = F.FRONT) {
  await ears(S, pairs, frame);
  for (const p of pairs) S.pose(p.bump, H.OPEN);
  await all(S, pairs, (p) => S.up(p.hare, null, 350));
}
// Down again, the ears last.
async function duck(S, pairs) {
  await all(S, pairs, (p) => S.slide(p.hare, p.hare.x, 1));
  await all(S, pairs, (p) => S.up(p.hare, null, 350, EARS));
  for (const p of pairs) S.pose(p.bump, H.A);
  await S.go(S.wait(500));
  await sink(S, pairs);
}
async function sink(S, pairs) {
  await all(S, pairs, (p) => S.down(p.hare, 350));
  for (const { hare } of pairs) { hare.under = true; hare.el.style.visibility = "hidden"; }
}
async function look(S, p, ms) {
  S.pose(p.hare, F.SIDE, -p.d);
  await S.go(S.wait(ms));
  S.pose(p.hare, F.SIDE, p.d);
  await S.go(S.wait(ms));
  S.pose(p.hare, F.FRONT, p.d);
}
// Out past the end it is heading for.
const out = (p, end) => [p, end + p.d * (p.bump.w / 2 + 2)];

// The weather goes: it digs itself in, the bump sinks flat.
async function digIn(S) {
  const of = (n) => S.actors.filter((a) => a.el.dataset.sfActor === n);
  const heaps = of("bump"), hares = of("hare").filter((a) => !a.under);
  if (hares.length) await $(Promise.all(hares.map((a) => S.down(a, 450))));
  for (const a of heaps) S.pose(a, H.FLAT);
  await $(S.wait(500));
  await $(Promise.all(heaps.map((a) => S.down(a, 700))));
}
// Scrolled away or resized: a hare that is under the snow does not hop into sight.
const halt = (C) => { for (const a of C.actors) if (a.under) a.el.style.visibility = "hidden"; };

function play(run) {
  return skit(run, { w: 170, h: 34, max: 300, leave: digIn, halt }, async (S) => {
    const sp = sprites(), make = () => { const hare = S.add(sp.hare, "hare"), bump = S.add(sp.bump, BUMP.name); return pair(S, hare, bump); };
    const other = S.rare ? make() : null; // made first: it goes round behind
    const p = make();
    if (other) { // waiting at the other end, heading back
      other.d = -S.d;
      S.place(other.bump, S.leg.x1 + S.d * (other.bump.w / 2 + 2), S.y, other.d);
      S.pose(other.bump, H.A, other.d);
      under(S, other);
    }
    under(S, p);
    await dig(S, [p, S.X(0.3)]);
    await S.go(S.wait(700));
    await peep(S, [p]);
    await S.go(S.wait(600));
    await look(S, p, 800);
    S.mark(p.hare, "ask");
    await S.go(S.wait(1300)); // the wrong place
    await duck(S, [p]);
    await S.go(S.wait(300));
    if (other) {
      const mid = S.X(0.55), gap = S.d * 15; // nose to nose
      await dig(S, [p, mid - gap], [other, mid + gap]);
      await S.go(S.wait(500));
      await peep(S, [p, other], F.SIDE);
      S.mark(p.hare, "bang");
      S.mark(other.hare, "bang");
      await S.go(S.wait(1800));
      await duck(S, [p, other]);
      await S.go(S.wait(400));
      await dig(S, out(p, S.leg.x1), out(other, S.leg.x0)); // past each other, one behind the other
      return;
    }
    await dig(S, [p, S.X(0.65)]);
    await S.go(S.wait(700));
    await ears(S, [p], F.FRONT, LONG); // no head this time: the ears turn like a periscope, and droop
    await look(S, p, 650);
    await S.go(S.wait(400));
    S.pose(p.hare, F.DROOP, p.d);
    await S.go(S.wait(1300));
    await sink(S, [p]);
    await S.go(S.wait(300));
    await dig(S, out(p, S.leg.x1));
  });
}

defineSeason({
  id: "snow-bump",
  name: "The bump in the snow",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "snowy", phase: "afternoon", band: "freezing" },
    actor: { name: "the bump in the snow", select: '[data-sf-actor="bump"]' },
  },
  internals: { WHEN, HARE, HEAP, F, H, HARE_PAL, SNOW_PAL, ART, sprites },
});
