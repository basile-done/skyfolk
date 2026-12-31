// ants-moving: everyday show, on a mild to hot, sunny to cloudy day with no holiday: ants move house in one line, two crumbs, a biscuit, a lamp, and a red sofa with one more ant asleep on it
//
// Stateless; one act (helpers/skit.js, skit) per sequence. The line walks in short stretches, so it can speed up
// and go as soon as the weather turns.

// ---- art: facing right, feet on the bottom row. Built from one ant and its load, so every ant is the same ant.
const ANT_PAL = { ...PAL, h: "#96482a", m: "#d08a55", a: "#b0703f", p: "#f4796a" }; // ant, its shine, its legs, the sofa's shine
const BODY = [ // a big abdomen, a thin waist, a round thorax, a neck, the head held high with its eye
  "..mm.......mmm..",
  ".mhh...mm..mhhh.",
  "mhhhh.mhhm.hhkh.",
  "hhhhhahhhhahhhh.",
  ".hhh...hh...hh..",
];
const LEGS = [ // the four legs it walks on: apart, straight, gathered, straight
  ["..a..a....a..a..", ".a..a......a..a."],
  ["..a..a....a..a..", "..a..a....a..a.."],
  ["..a..a....a..a..", "...aa......aa..."],
  ["..a..a....a..a..", "..a..a....a..a.."],
];
// n rows above the body: the two raised front legs, a V from the thorax, and the bent feelers
const UP = [
  "....a......a....",
  ".....a....a...aa",
  "......a..a...a..",
];
const ant = (i, n) => [...UP.slice(3 - n), ...BODY, ...LEGS[i]];
const CRUMB = [
  "...llll...",
  ".llyylll..",
  "llyllllbll",
  ".llbllbll.",
];
const BISCUIT = [ // two baked halves and the cream between
  ".llllllllllllllllllllllll.",
  "llblllblllblllblllblllblll.",
  "wwwwwwwwwwwwwwwwwwwwwwwwwww",
  ".blblblblblblblblblblblblb.",
].map((r) => r.slice(0, 26));
const LAMP = [ // the shade, the thin stem, the foot
  "..ywyyy..",
  "..ywyyy..",
  ".yywyyyy.",
  ".yywyyyy.",
  "....w....",
  "....w....",
  "....w....",
  "..wwwww..",
];
const SOFA_W = 68, SIDE = 8; // the sofa's width; the room at each end of its sheet, for the legs that reach down
const mid = (end, fill) => end + fill.repeat(SOFA_W - 2 * end.length) + [...end].reverse().join("");
const seat = (c, gap) => [c.repeat(17), c.repeat(16), c.repeat(17)].join(gap); // three cushions, 52 wide
const SOFA = [ // a high back, two fat round arms, three cushions
  mid(".......", "p"),
  ".......d" + seat("r", "d") + "d.......",
  ".......d" + seat("r", "d") + "d.......",
  "..pppp.d" + seat("r", "d") + "d.pppp..",
  ".prrrrrd" + seat("d", "d") + "drrrrrp.",
  "prrrrrrd" + seat("p", "d") + "drrrrrrp",
  "rrrrrrrd" + seat("r", "d") + "drrrrrrr",
  mid(".ddddddd", "d"),
];
const carrier = (i, load, x) => stamp(stamp(blank(16, load.length + 10), ant(i, 3), 0, load.length), load, x, 0);
const CRUMBS = [0, 1, 2, 3].map((i) => carrier(i, CRUMB, 3));
const LAMPS = [0, 1, 2, 3].map((i) => stamp(stamp(blank(16, 16), ant(i, 2), 0, 7), LAMP, 3, 0)); // its foot between the raised legs
const PAIR = [0, 1, 2, 3].map((i) => stamp(stamp(stamp(blank(34, 14), ant(i, 3), 0, 4), ant((i + 2) % 4, 3), 18, 4), BISCUIT, 4, 0));
// The sofa on four ants. Frames 0…3 walk; 4 the last ant reaches down behind, 5 it swings its legs up.
const slim = (rows) => rows.map((r) => r.slice(0, 3) + r.slice(4, 7) + r.slice(8)); // two columns less, so that four are seen as four
const under = (i, first) => {
  let r = blank(SOFA_W + 2 * SIDE, 17);
  for (let k = 0; k < 4; k++) r = stamp(r, slim(ant((i + k) % 4, k || first ? 2 : 0)), SIDE + k * 17 + 1, k || first ? 8 : 10);
  return stamp(r, SOFA, SIDE, 0);
};
const REACH = [[14, 10], [12, 9], [10, 9], [8, 9], [6, 10], [4, 11], [3, 12], [2, 13]];
const HEAVE = [[14, 10], [12, 9], [10, 9], [8, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2]];
const arm = (list) => list.reduce((r, [x, y]) => stamp(r, ["aa"], x, y + 1), under(1, false));
const SOFAS = [...[0, 1, 2, 3].map((i) => under(i, true)), arm(REACH), arm(HEAVE)];
const lying = [ // asleep, its head on a pillow: the eye shut, both feelers drooping
  "............mmmm........",
  "..mmm......mhhhhaa......",
  ".mhhhh.....hhhhhh.a.....",
  "mhhhhhh.mmahshhsh..a.ww.",
  "hhhhhhhhhhahhsshhwwawwww",
  "hhhhhh.hhhhwwwwwwwwwwwww",
  ".hhhh..hh..vwwwwwwwwwwv.",
];
const SLEEPER = [
  stamp(blank(24, 10), [...lying, ".....aa", "....a", "....a"]), // on the sofa, one leg hanging down
  stamp(stamp(blank(24, 10), lying, 0, 3), ["a....aa..a"], 0, 9), // on the card, still fast asleep
];
const ART = {
  crumb: { frames: CRUMBS, pal: ANT_PAL },
  biscuit: { frames: PAIR, pal: ANT_PAL },
  lamp: { frames: LAMPS, pal: ANT_PAL },
  sofa: { frames: SOFAS, pal: ANT_PAL },
  late: { frames: [0, 1, 2, 3].map((i) => ant(i, 3)), pal: ANT_PAL }, // no load
  sleeper: { frames: SLEEPER, pal: { ...ANT_PAL, h: "#ab5a33", m: "#e2a56c", a: "#d08a55" } },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy"], band: ["mild", "warm", "hot"], phase: ["morning", "afternoon", "dusk"] };
const SPEED = 60, GAP = 12, STRIDE = 800; // px a second; between two loads; ms a stretch of the walk
const LIE = 24, SEAT = 18; // where the sleeper lies: ahead of the sofa's middle, its sheet this high over the card

// the whole line walks px on (e: 1 the way it goes, -1 back)
const march = (S, px, e, speed) => Promise.all([...S.line, ...(S.riding ? [S.sleeper] : [])].map((a) => S.walk(a, S.leg, a.x + S.d * e * px, speed))).then((ok) => ok.every(Boolean));
const snore = (S, moving) => S.falling || S.mark(S.sleeper, "zed", { at: 12, dx: moving ? S.d * 60 : 4 });
async function walkOn(S, px, e = 1, speed = SPEED) {
  for (let left = px, i = 0; left > 0.5; i++) {
    const step = Math.min(left, (speed * STRIDE) / 1000);
    if (i % 2 === 0) snore(S, S.riding);
    await S.go(march(S, step, e, speed));
    left -= step;
  }
}
const far = (S, a) => S.X(1) + S.d * (a.w / 2 + 4); // just out at the far end
const still = (S, e) => { for (const a of S.line) S.pose(a, 0, S.d * e); };

// Behind the line comes a late ant: it finds the sleeper, hops over it and runs on to tell them.
async function tell(S, ms) {
  await S.go(S.wait(ms));
  const a = S.add(sprites().late, "late", { cycle: 200 }), { x, w } = S.sleeper, d = S.d, side = d * (w + a.w) / 2;
  try {
    await S.go(S.walk(a, S.leg, x - side, 90));
    S.mark(a, "bang");
    await S.go(S.wait(1000));
    await S.go(S.jump(a, x + side, S.y, 26, 1, 500));
    S.land(a);
    await S.go(S.off(a, d, 150));
  } catch (e) { // the weather went: it runs off too
    await $(S.off(a, d, 200));
    throw e;
  }
}

async function scurry(S) {
  if (!S.line) return;
  if (!S.riding) S.fade(S.sleeper, 1, 0, 500);
  const px = Math.max(0, ...S.line.map((a) => S.d * (far(S, a) - a.x)));
  if (px) await $(march(S, px, 1, Math.max(200, px / 2.2)));
}

function play(run) {
  return skit(run, { w: 150, h: 34, speed: SPEED, cycle: 400, leave: scurry }, async (S) => {
    const sp = sprites(), ao = { cycle: 400 };
    const line = [sp.crumb, sp.crumb, sp.biscuit, sp.lamp, sp.sofa].map((s, i) => S.add(s, ["crumb1", "crumb2", "biscuit", "lamp", "sofa"][i], ao));
    const sofa = line[4], sleeper = S.add(sp.sleeper, "sleeper", ao), pad = SIDE * 2 * sofa.w / (SOFA_W + 2 * SIDE + 2);
    let back = S.X(0) - S.d * GAP;
    for (const a of line) { // the first one just at the end, the others behind it, the same gap between
      const wide = a === sofa ? a.w - pad : a.w;
      S.place(a, back - (S.d * wide) / 2, S.y, S.d);
      back -= S.d * (wide + GAP);
    }
    S.place(sleeper, sofa.x + S.d * LIE, S.y - SEAT, S.d);
    sleeper.still = 0; // its sheet is not a walk
    Object.assign(S, { line, sleeper, riding: true });
    const all = Math.max(...line.map((a) => S.d * (far(S, a) - a.x)));
    if (!S.rare) return void (await walkOn(S, all));

    // this once the sleeper slides off the back of the sofa, and nobody notices
    const lost = S.X(0) + S.d * Math.min(84, S.wide * 0.24), off = S.d * (lost - sofa.x) + sofa.w / 2 - pad / 2 + sleeper.w / 2;
    await walkOn(S, off);
    S.riding = false;
    S.falling = true;
    S.pose(sleeper, (sleeper.still = 1), S.d);
    const fall = S.lob(sleeper, lost, S.y, 8, { at: sofa.x - (S.d * (sofa.w - pad)) / 2, up: 450, down: 350 }).then((ok) => { S.falling = false; return ok; });
    await S.go(Promise.all([walkOn(S, all - off), tell(S, Math.max(1500, ((all - off) / SPEED) * 1000 - 3300))]));
    await S.go(fall);
    snore(S);
    await S.go(S.wait(1100));
    // they all hurry back: the sofa stops with its end beside the sleeper
    const stop = lost + S.d * (sleeper.w / 2 + (sofa.w - pad) / 2 + 2);
    const home = S.d * (sofa.x - stop);
    let ahead = 0; // whoever would stand half in the far end waits outside it, and so do those before it
    for (const a of [...line].reverse()) {
      const x = a.x + S.d * (ahead - home);
      if (S.d * (S.X(1) - x) < a.w / 2 + SKIT.SOFT) ahead += Math.max(0, S.d * (far(S, a) - x));
      S.place(a, a.x + S.d * ahead, S.y);
    }
    await walkOn(S, home, -1, 140);
    still(S, -1);
    await S.go(S.wait(300));
    for (const a of [line[3], line[4]]) S.mark(a, "ask", { at: a === sofa ? 24 : 0 });
    snore(S);
    await S.go(S.wait(1100));
    still(S, 1);
    await S.go(S.wait(400));
    S.pose(sofa, 4); // the last ant reaches down, gets its legs under it, and heaves
    await S.go(S.wait(600));
    const tip = sofa.x - S.d * (sofa.w - pad / 2) / 2;
    await S.go(S.slide(sleeper, tip + S.d * 4, 250));
    S.pose(sofa, 5);
    S.pose(sleeper, (sleeper.still = 0), S.d);
    S.riding = true;
    await S.go(S.lob(sleeper, sofa.x + S.d * LIE, S.y - SEAT, 28, { at: tip + S.d * 40, up: 350, down: 350 }));
    S.pose(sofa, 0);
    await S.go(S.wait(600));
    await walkOn(S, Math.max(...line.map((a) => S.d * (far(S, a) - a.x))));
  });
}

defineSeason({
  id: "ants-moving",
  name: "Ants moving house",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "warm" },
    actor: { name: "the ants with the sofa", select: '[data-sf-actor="sofa"]' },
  },
  internals: { WHEN, CRUMBS, PAIR, LAMPS, SOFAS, SLEEPER, ANT_PAL, ART, sprites },
});
