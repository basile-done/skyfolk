// walnut-captain: everyday show, on a rainy or stormy day with no holiday: a beetle in half a walnut shell is thrown overboard on the high seas, splashes for its life, stands up, finds the sea ankle-deep and walks on with the shell over its head
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the beetle, 19 × 14, facing right, feet on the bottom row; c the head and its feelers, m and h the wing cases, j their seam, t the belly, a the six legs
const BEETLE_PAL = { ...PAL, m: "#5b52bd", h: "#a79ff2", j: "#2c2760", c: "#8a7fe8", t: "#e3cdf2", a: "#cbc5fb" };
const B = (rows) => rows.map((r) => `..${r}..`);
const BODY = [
  "............c..",
  "....mm.....c..c",
  "..mmmmmj..c..c.",
  ".mmhhmjmm.c.c..",
  ".mhhmjmmmcccc..",
  "mmhmjmhhmcnnc..",
  "mmmjmhhmmcnkc..",
  "mmmjmhmmmcccc..",
  "mmjmmmmmmttaaa.",
  ".mjmmmmmmtt....",
  ".mjmmmmmmttaaa.",
  "..mmmmmmmt.....",
  "...aa...aa.....",
  "...aaa..aaa....",
];
const pose = (rows) => B(fr(BODY, rows));
const STAND = B(BODY);
const LOOK = pose({ 4: ".mhhmjmmmccaaaa", 5: "mmhmjmhhmcnnc.a", 6: "mmmjmhhmmcnkc.a", 7: "mmmjmhmmmcccc.a" }); // one leg over its eyes
// the upper body two pixels over: as if the sea were high
const lean = (f, n) => f.map((r, y) => (y > 9 ? r : y > 7 ? (n > 0 ? "." + r.slice(0, -1) : r.slice(1) + ".") : n > 0 ? ".." + r.slice(0, -2) : r.slice(2) + ".."));
const DOWN = B([ // up to the ankles in it, the head bent down to look
  "....mm.........",
  "..mmmmmj.......",
  ".mmhhmjmm...c.c",
  ".mhhmjmmm..c.c.",
  "mmhmjmhhm.c.c..",
  "mmmjmhhmmcccc..",
  "mmmjmhmmmccccc.",
  "mmjmmmmmmcnnc..",
  ".mjmmmmmmcnkc..",
  ".mjmmmmmmcccc..",
  "..mmmmmmmt.....",
  "...aa...aa.....",
  "...aa...aa.....",
  "...aaa..aaa....",
]);
const LIFT = fr(DOWN, B(["...aa...aaaaaa.", "...aa.......aa.", "...aaa........."]).reduce((o, r, i) => ({ ...o, [11 + i]: r }), {})); // one foot out of the water
const FRONT = B([ // and now it looks at you
  "..c.........c..",
  "....c.....c....",
  ".....ccccc.....",
  "....cnncnnc....",
  "....cnkcknc....",
  ".....ccccc.....",
  "aaammmmjmmmmaaa",
  "..mhhmmjmhhmm..",
  "aamhmmmjmhmmmaa",
  "..mmmmmjmmmmm..",
  "aa.mmmmjmmmm.aa",
  "....aa...aa....",
  "....aa...aa....",
  "...aaa...aaa...",
]);
const JUMP = pose({ 5: "mmhmjmhhmcnnc.a", 6: "mmmjmhhmmcnkc.a", 7: "mmmjmhmmmcccca.", 11: "..mmmmmmmaaa...", 12: "..aa.....aa....", 13: "..............." });
const ARMS = { 0: ".a............a", 1: ".a..mm........a", 2: ".ammmmmj..c.c.a", 3: ".mmhhmjmm.c.c.a", 4: ".mhhmjmmmcccc.a", 5: "mmhmjmhhmcnnc.a", 6: "mmmjmhhmmcnkca.", 7: "mmmjmhmmmcccca.", 8: "mmjmmmmmmttaa..", 10: ".mjmmmmmmtt...." }; // both arms up under the shell
const CARRY = pose(ARMS), CARRY2 = pose({ ...ARMS, 12: ".....aa.aa.....", 13: ".....aaa.aaa..." });
const HELP = pose({ 1: "a...mm......c.a", 2: "aammmmmj..c.caa", 3: ".mmhhmjmm.c.aa.", 4: ".mhhmjmmmccca..", 6: "mmmjmhhmmcnkc..", 7: "mmmjmhmmmcccc.." }); // and thrown out to the sides
const BEETLE = [STAND, LOOK, lean(LOOK, -1), lean(LOOK, 1), LIFT, DOWN, FRONT, JUMP, CARRY, CARRY2, HELP];
const F = { STAND: 0, LOOK: 1, BACK: 2, FORE: 3, LIFT: 4, DOWN: 5, FRONT: 6, JUMP: 7, CARRY: 8, CARRY2: 9, HELP: 10 };

// ---- half a walnut, a stick and a leaf, 22 × 14
const BOAT_PAL = { ...PAL, f: "#b8e07a", h: "#f0d3a0", l: "#d3a263", q: "#96642f" };
const BOAT = [[
  "....a..eee............",
  "....a.eefe............",
  "....eeefee............",
  "..eeefeee.............",
  "..efeeee..............",
  "....a.................",
  "hhhhhhhhhhhhhhhhhhhhhq",
  "llqlllqqlllqlllqqllqq.",
  "lllqlllqllqqllqqllqlq.",
  ".llqqllqqllqlllqlqqq..",
  ".lllqlllqllqqllqqllq..",
  "..lllqqllqllqlqqlqq...",
  "....llqqlqqlqlqqq.....",
  "......qqqqqqqq........",
]];
// ---- the sea, two pixels deep and the crests of its waves, 64 × 3, two frames
const sea = (k) => ["w...", "gvvv", "uuvu"].map((r, y) => Array.from({ length: 64 }, (_, x) => (!y && (x < 3 || x > 60) ? "." : r[((x + k) % 8) >> 1])).join(""));
const SEA = [sea(0), sea(4)];
// ---- the snail of the rare ending, 14 × 9, facing right, two frames
const SNAIL_PAL = { ...PAL, t: "#e0913c", q: "#f7c878", z: "#c9cf8a" };
const SNAIL = [
  "...........k.k",
  "...tttt....z.z",
  "..tqqqqt...z.z",
  ".tqttttqt..z.z",
  ".tqtqqtqt..zzz",
  ".tqtqtqqt..zzz",
  ".tqqttqqt.zzz.",
  "..ttttttzzzzz.",
  "zzzzzzzzzzzz..",
];
const SNAILS = [SNAIL, fr(SNAIL, { 7: "..ttttttzzzzzz", 8: ".zzzzzzzzzzzzz" })];

const ART = { beetle: { frames: BEETLE, pal: BEETLE_PAL }, boat: { frames: BOAT, pal: BOAT_PAL }, sea: { frames: SEA, pal: PAL, ring: false }, snail: { frames: SNAILS, pal: SNAIL_PAL }, drop: { frames: [[".g.", "gvg", "vvv"]], pal: PAL }, bang: { frames: [["yy", "yy", "yy", "yy", "..", "yy"]], pal: PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["pouring", "rainy", "lightning", "lightning-rainy"], band: ["cold", "cool", "mild", "warm", "hot"], phase: ["dawn", "morning", "afternoon", "dusk"] };

const SPEED = 36, OUT = 46, ABOARD = 12, LOW = 4, RAISED = 10, SEA_AT = 24, SUNK = 8, HEAVE = [F.FORE, F.LOOK, F.BACK, F.LOOK];
// a and what stands in it pitch as one, round the keel: deg one way and the other
const ride = (S, a, deg) => {
  a.el.sq.style.transformOrigin = `calc(50% - ${a === S.crew.beetle ? S.d * ABOARD : 0}px) ${a === S.crew.beetle ? a.h + RAISED : a.h}px`;
  return S.run.fx(a.el.sq, [0, 1, 0, -1, 0].map((k) => ({ transform: `translateY(${k ? -3 : 0}px) rotate(${k * deg * S.d}deg)` })), { duration: 2400, iterations: Infinity });
};
const splash = (S, x, up) => [-24, -13, 12, 25].forEach((dx, i) => rise(S.run, S.floor, sprites().drop, x + dx * 0.9, S.y - 3, { dx, up: i % 3 ? up : up * 0.6, ms: 800 }));

// The shell goes over its head and it walks out, e: which way. g: how a step is awaited (S.go, or $ once the weather went)
async function carry(S, g, e, speed) {
  const { boat, beetle } = S.crew;
  if (!S.crew.over) {
    S.pose(beetle, F.CARRY, e);
    await g(S.lob(boat, beetle.x, S.y - 22, 26, { up: 300, down: 260 }));
    S.crew.over = e;
  }
  S.cycle(beetle, F.CARRY, 2, 260);
  for (let left; (left = (S.X(e === S.d ? 1 : 0) + e * 50 - beetle.x) * e) > 1; ) {
    const dx = Math.min(left, speed * 0.6) * e, ms = (Math.abs(dx) / speed) * 1000;
    await g(Promise.all([beetle, boat].map((a) => S.slide(a, a.x + dx, ms))).then((r) => r.every(Boolean)));
  }
}

// the weather goes: the sea sinks away, the beetle gets out and carries its boat off over its head
async function carryOff(S) {
  const c = S.crew;
  if (!c) return;
  const { boat, beetle, water, snail } = c;
  c.bobs.forEach((a) => a.cancel());
  S.down(water, 600);
  S.fade(water, 1, 0, 600);
  if (snail) S.fade(snail, 1, 0, 600);
  const e = c.over || ((boat.x - S.X(0)) * S.d < 40 ? -S.d : S.d); // hardly on the card yet: back the way it came
  if (beetle.y !== S.y) await $(S.jump(beetle, beetle.y < S.y ? boat.x + e * OUT : beetle.x, S.y, 14, F.JUMP, 450));
  await carry(S, $, e, Math.max(80, Math.abs(S.X(e === S.d ? 1 : 0) + e * 50 - beetle.x) / 1.5));
}

function play(run) {
  return skit(run, { w: 150, h: 52, max: 360, stand: F.STAND, leave: carryOff }, async (S) => {
    const art = sprites(), d = S.d;
    const boat = S.add(art.boat, "walnut"), beetle = S.add(art.beetle, "beetle");
    const snail = S.rare ? S.add(art.snail, "snail", { n: 2, cycle: 420 }) : null;
    const water = S.add(art.sea, "water"), all = [boat, beetle, water];
    const c = (S.crew = { boat, beetle, water, snail, bobs: [], over: 0 });
    const x = S.X(0) - d * 92;
    S.place(boat, x, S.y + LOW); // it lies in the water, not on it
    S.place(beetle, x + d * ABOARD, S.y - RAISED);
    S.place(water, x + d * SEA_AT, S.y);
    S.cycle(water, 0, 2, 900);
    c.bobs = [ride(S, boat, 9), ride(S, beetle, 9)];

    // across the high seas, a short step at a time (the act can end between two)
    const stop = S.X(0.5) - d * 20;
    for (let k = 0, left; (left = (stop - boat.x) * d) > 0.5; k++) {
      const dx = Math.min(left, SPEED * 0.6) * d;
      S.pose(beetle, HEAVE[k % 4]);
      await S.go(Promise.all(all.map((a) => S.slide(a, a.x + dx, (Math.abs(dx) / SPEED) * 1000))).then((r) => r.every(Boolean)));
    }
    // one wave too many: beetle overboard
    c.bobs.forEach((a) => a.cancel());
    S.run.fx(boat.el.sq, [0, 17, -8, 4, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 1500 });
    await S.go(S.jump(beetle, boat.x + d * OUT, S.y + SUNK, 26, F.JUMP, 620));
    splash(S, beetle.x, 26);
    c.bobs = [ride(S, boat, 3)];
    if (snail) S.off(snail, d, 75); // on foot, eyes ahead
    for (let k = 0; k < 6 || (snail && (actorAt(snail.el).x - beetle.x) * d < 20 && k < 20); k++) {
      S.pose(beetle, k % 2 ? F.HELP : F.CARRY, d);
      if (k % 2) splash(S, beetle.x, 14);
      await S.go(S.wait(300));
    }
    S.pose(beetle, F.STAND);
    await S.go(S.wait(snail ? 1500 : 500)); // it looks after the snail
    await S.go(S.move(beetle.el, [S.at(beetle, beetle.x, beetle.y), S.at(beetle, beetle.x, (beetle.y = S.y))], 500, "ease-out")); // it stands up
    await S.go(S.wait(500));
    S.pose(beetle, F.DOWN);
    await S.go(S.wait(900));
    for (let k = 0; k < 2; k++) { // one foot out, and in again
      S.pose(beetle, F.LIFT);
      await S.go(S.wait(450));
      S.pose(beetle, F.DOWN);
      splash(S, beetle.x + d * 8, 8);
      await S.go(S.wait(450));
    }
    rise(run, S.floor, art.bang, beetle.x, S.y - beetle.h - 1, { up: 7, ms: 1500, dx: 0 });
    S.pose(beetle, F.FRONT);
    await S.go(S.wait(1700));
    c.bobs[0].cancel();
    await carry(S, S.go, d, 42); // on it goes, on foot
    await S.go(S.fade(water, 1, 0, 700));
  });
}

defineSeason({
  id: "walnut-captain",
  name: "The walnut captain",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "mild" },
    actor: { name: "the beetle", select: '[data-sf-actor="beetle"]' },
  },
  internals: { WHEN, BEETLE, F, BOAT, SEA, SNAILS, ART, sprites },
});
