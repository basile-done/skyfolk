// bats-dusk: everyday show, at dusk on a calm cool to warm day with no holiday: a bat hanging from a branch gets up and has its breakfast, upside down
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the bat 24 × 14 with room for its tea things, 44 × 16, drawn as the bat sees itself (ears on top, feet at the bottom)
// and turned over for hanging. j wing, h seam, m fur, p belly, q pink, c and g the cup, t tea, z and i the pot.
const BAT_PAL = { ...PAL, j: "#6b4a8c", h: "#3d2a55", m: "#9a76b4", p: "#c7a8d6", q: "#f29db2", c: "#f3e9c8", g: "#c9a25e", t: "#d98a1f", z: "#5cc0d4", i: "#2a7088" };
const put = (base, ...parts) => parts.reduce((g, [rows, x, y]) => stamp(g, rows, x + 10, y + 2), base);
const over = (rows) => rows.slice().reverse();
const HEAD = [ // 12 wide, two tall ears
  ".j........j.",
  ".jj......jj.",
  "jqqj....jqqj",
  "jqqqmmmmqqqj",
  ".mmmmmmmmmm.",
  ".mmmmmmmmmm.",
  ".mmmmmmmmmm.",
  ".mmmmqqmmmm.",
  "..mmmmmmmm..",
];
const SHUT = [[[".kk....kk."], 7, 6]];
const OPEN = [[[".wk....kw.", ".kk....kk."], 7, 5]];
const GLAD = [[[".k......k.", "k.k....k.k"], 7, 5]];
const face = (eyes, y = 0) => eyes.map(([r, x, v]) => [r, x, v + y]);
const WRAPPED = [
  "..jjjjjjjj..",
  ".jjjjjjjjhj.",
  "jjjjjjjjhjjj",
  "jjhjjjjhjjjj",
  ".jjhjjhjjjj.",
  "...jjhhjj...",
];
const FEET = ["kk..kk"];
const BODY = ["pppp", "pppp", "pppp", ".pp."];
const WING = [ // the left one, spread; the right one is its mirror
  "j.......",
  "jj......",
  "jjj.....",
  "jjjjj...",
  "jjjjjj..",
  "jjjjjjjj",
  "jjjjjjjj",
  "j..jj..j",
];
const ARM = ["jj...", "jjjj.", ".jjjj", "...jj"]; // a wing held close
const POT = [ // tipped, the spout at the right, the handle towards the bat
  "......ii....",
  "....iiiii...",
  "iiizzzzzz...",
  "i..zzzzzzzz.",
  "i..zzzzzzzzz",
  "iiizzzzzz.zz",
  "...zzzzz..zz",
];
const CUP = ["ccccc...", "cccccggg", "ccccc..g", "ccccc..g", "cccccggg", "ggggg..."];
const SCARF = ["yrryrryrryrr", ".rryrryrryr."];
const TAIL = ["r.", "yy", "rr", "rr", "yy", "rr", "rr"]; // the loose end: up towards the ears
const none = blank(44, 16);
const hang = (...more) => put(none, [HEAD, 6, 0], ...more);
const wrapped = (eyes, ...more) => hang(...face(eyes), [WRAPPED, 6, 8], [FEET, 9, 13], ...more);
const spread = (eyes, ...more) => put(none, [WING, 0, 3], [mirror(WING), 16, 3], [BODY, 10, 8], [["jj....jj"], 8, 8], [FEET, 9, 13], [["m..m"], 10, 12], [HEAD, 6, 0], ...face(eyes), ...more);
const tea = (...more) => put(none,
  [BODY, 9, 8], [["mm..mm", "m....m"], 7, 12], [FEET, 7, 13], [HEAD, 4, 0], ...face(GLAD).map(([r, x, y]) => [r, x - 2, y]),
  [CUP, 26, 8], [["jjjjjjjjjjjjj", "..jjjjjjjjjjj"], 13, 10], [POT, 18, -2], [[".j", ".j", "jj", "jj", "jj", "jj"], 16, 2], [["jjjjj", "jjjj."], 13, 8], ...more);
const yawn = [["mkkkkm", "kqqqqk", "kqqqqk", "mkkkkm"], 9, 7];
const SIP = put(wrapped([], [ARM, 4, 8]), [CUP, 9, 8], [["jjjj", "jjj.", "jj.."], 6, 10], ...face(GLAD));
const NOD = put(none, [HEAD, 6, 2], ...face(OPEN, 2), [WRAPPED.slice(1), 6, 9], [FEET, 9, 13]);
const fly = (wing, y, ...more) => put(none, [wing, 0, y], [mirror(wing), 24 - wing[0].length, y], [HEAD, 6, 1], ...face(OPEN, 1), [BODY, 10, 9], [["k..k"], 10, 13], ...more);
const UPW = ["j.......", "jj......", "jjj.....", "jjjj....", "jjjjj...", "jjjjjj..", "j.jjjjj.", "...j.jjj"];
const DOWNW = ["...jjjjj", ".jjjjjjj", "jjjjjjj.", "jjjjj...", "jjj.....", "jj......", "j......."];
const scarfed = (y) => [[SCARF, 6, y], [TAIL, 18, y - 6]];
const BAT = [
  wrapped(SHUT), wrapped(OPEN), spread(OPEN), spread(face(SHUT, -1), yawn),
  tea(), tea([["tt", "tt"], 28, 5]), tea([["tt", ".t", "tt", "tt"], 28, 5], [["t"], 27, 8]), tea([["tt", "tt", "t.", "tt"], 28, 5], [["t"], 27, 8]),
  SIP, NOD, wrapped(OPEN, ...scarfed(8)),
].map(over).concat([fly(UPW, 1), fly(DOWNW, 7), fly(UPW, 1, ...scarfed(9)), fly(DOWNW, 7, ...scarfed(9))]);
const F = { SLEEP: 0, AWAKE: 1, STRETCH: 2, YAWN: 3, HOLD: 4, POUR1: 5, POUR2: 6, POUR3: 7, SIP: 8, NOD: 9, SCARF: 10, FLY: 11, FLYS: 13 };

// the small ones, by size: asleep, and yawning two rows longer
const kid = (yawns, ...f) => ({ frames: [over(["", ""].map(() => ".".repeat(f[0].length)).concat(f)), over(yawns)], pal: BAT_PAL });
const KIDS = [
  kid(["j......j", "jqj..jqj", "jqmmmmqj", "mkkmmkkm", "mmmmmmmm", "mmkkkkmm", "mkqqqqkm", "mkqqqqkm", "jmkkkkmj", "jjmmmmjj", ".jjhhjj.", "..k..k.."],
    "j......j", "jqj..jqj", "jqmmmmqj", "mmmmmmmm", "mkkmmkkm", "mmmqqmmm", "jmmmmmmj", "jjjjhjjj", ".jjhhjj.", "..k..k.."),
  kid(["j....j", "jqmmqj", "mkmmkm", "mmmmmm", "mkkkkm", "kqqqqk", "kqqqqk", "jkkkkj", ".jhhj.", "..kk.."],
    "j....j", "jqmmqj", "mmmmmm", "mkmmkm", "mmqqmm", "jmmmmj", ".jhhj.", "..kk.."),
  kid(["j...j", "jmmmj", "mkmkm", "mmmmm", "mkkkm", "mqqqm", "jkkkj", ".jjj.", ".k.k."],
    "j...j", "jmmmj", "mkmkm", "mmqmm", "jmmmj", ".jjj.", ".k.k."),
];

// a moth from the front (the left half and the middle): flying (up, down), sitting, looking down
const MOTH_PAL = { ...PAL, c: "#f1e2b6", t: "#b98f52", f: "#9a6c40" };
const MOTH = [
  ["...f.f..", "cc..ff..", "cccc..ff", "ccttcckf", ".cttccff", "..ccccff", ".cccc.ff", ".ctc...f", "..cc...."],
  ["...f.f..", "....ff..", "......ff", "..cccckf", ".ccttcff", "ccttccff", "cctccc.f", "cc.cc..f", "c..c...."],
  ["...f.f..", "....ff..", "......ff", "....cckf", "...cccff", "..cctcct", ".ccttcct", "ccttccct", "ccccccct"],
  ["........", "........", "...f.f..", "....ff..", "...cccff", "..ccccff", ".ccttckf", "ccttccff", "ccccccct"],
].map((f) => f.map((r) => r + mirror([r])[0].slice(1)));

// the post with its bare branch: short, or long enough for the whole family
const perch = (w) => {
  const g = grid(w, 22), [P, H, V] = pen(g);
  H(0, w - 1, 3, "l"); H(0, w - 3, 4, "a");
  for (const x of [6, w - 4]) { P(x, 2, "b"); P(x + 1, 1, "b"); P(x + 1, 0, "b"); }
  V(1, 2, 21, "b"); V(2, 3, 21, "b"); V(3, 5, 21, "a"); P(0, 21, "a"); P(4, 21, "a"); P(4, 6, "b"); P(5, 5, "b");
  return out(g);
};
const PERCH = [perch(34)], LONG = [perch(64)];
const ART = {
  perch: { frames: PERCH, pal: PAL }, long: { frames: LONG, pal: PAL },
  bat: { frames: BAT, pal: BAT_PAL }, moth: { frames: MOTH, pal: MOTH_PAL },
  big: KIDS[0], mid: KIDS[1], wee: KIDS[2],
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy", "cloudy"], band: ["cool", "mild", "warm"], phase: ["dusk"] };
const M = { UP: 0, SIT: 2, LOOK: 3 };

// The bat lets go and flutters out past the far end, at speed px a second:
// under the branch until it is past its end (60 px), then up.
async function flyOff(S, T, speed) {
  const { bat } = T, d = S.d, x0 = bat.x, y0 = bat.y, x1 = S.leg.x1 + d * (bat.w / 2 + 4);
  T.gone = true;
  S.pose(bat, T.scarf ? F.SCARF : F.STRETCH, d);
  bat.y = y0 + 6;
  await $(S.move(bat.el, [S.at(bat, x0, y0), S.at(bat, x0, y0 + 6)], 220, "ease-in"));
  S.cycle(bat, T.scarf ? F.FLYS : F.FLY, 2, 260, d);
  const w = x1 - x0, k = Math.min(0.8, 60 / Math.abs(w));
  const kf = [[0, 2], [k / 2, 0], [k, 2], [0.25, -20], [0.5, -12], [0.75, -28], [1, -22]].map(([u, dy], i) => {
    const offset = i < 3 ? u : k + (1 - k) * u;
    return { ...S.at(bat, x0 + w * offset, y0 + dy), offset };
  });
  bat.x = x1;
  await $(S.move(bat.el, kf, (Math.abs(x1 - x0) / speed) * 1000, "ease-in"));
}
async function mothOff(S, T, speed) {
  const a = T.moth, d = S.d, x0 = a.x, y0 = a.y, x1 = S.leg.x1 + d * (a.w / 2 + 4);
  T.moth = null;
  S.cycle(a, M.UP, 2, 220, d);
  const kf = [0, -10, -3, -12, -6].map((dy, i) => S.at(a, x0 + ((x1 - x0) * i) / 4, y0 + dy));
  await $(S.move(a.el, kf, (Math.abs(x1 - x0) / speed) * 1000));
}
// Branch, bat and small ones move together: up out of the card, or down into it.
const lift = (S, T, up, ms) => Promise.all(T.all.filter((a) => a !== T.bat || !T.gone).map((a) => {
  const low = a.y + 50;
  T.down = !up;
  return S.move(a.el, [S.at(a, a.x, up ? low : a.y), S.at(a, a.x, up ? a.y : low)], ms, up ? "ease-out" : "ease-in");
})).then((v) => v.every(Boolean));

async function goHome(S, T) {
  if (!T.gone) {
    if (T.busy) { S.pose(T.bat, F.SLEEP, S.d); await $(S.wait(250)); }
    await Promise.all([flyOff(S, T, 190), T.moth ? mothOff(S, T, 170) : null]);
  } else if (T.moth) await mothOff(S, T, 190);
  if (!T.down) await $(lift(S, T, false, 450));
}

function play(run) {
  const T = { all: [], moth: null, gone: false, busy: false, scarf: false };
  return skit(run, { w: 170, h: 44, max: 320, leave: (S) => goHome(S, T) }, async (S) => {
    const sp = sprites(), d = S.d, rare = S.rare, w = rare ? 64 : 34, at = rare ? 48 : 18; // at: the bat's place on the branch
    const bx = S.X(0.5) + d * (at - w / 2), px = bx - d * (at - w / 2) * 2, top = S.y - 34; // the branch's underside
    const add = (a, x, y) => {
      S.place(a, x, y, d);
      a.el.style.opacity = 0;
      T.all.push(a);
      return a;
    };
    add(S.add(rare ? sp.long : sp.perch, "perch", { n: 1 }), px, S.y);
    const bat = (T.bat = add(S.add(sp.bat, "bat", { n: 1 }), bx, top - 2 + sp.bat.h));
    const kids = rare ? [["big", 19], ["mid", 29], ["wee", 37]].map(([k, off]) => add(S.add(sp[k], k, { n: 1 }), bx - d * off * 2, top - 2 + sp[k].h)) : [];
    S.pose(bat, F.SLEEP, d);
    for (const a of T.all) a.el.style.opacity = 1;
    await S.go(lift(S, T, true, 900));
    const show = async (f, ms) => { S.pose(bat, f, d); await S.go(S.wait(ms)); };
    await show(F.SLEEP, 500);
    S.mark({ x: bx + d * 22, y: S.y - 5, h: 0, d }, "zed"); // beside its head, under the branch
    await S.go(S.wait(1100));
    await show(F.AWAKE, 900); // it opens its eyes
    await show(F.STRETCH, 900);
    await show(F.YAWN, 1200);
    await show(F.AWAKE, 400);
    for (const k of kids) { // the family yawns, one after another
      S.pose(k, 1, d);
      await S.go(S.wait(900));
      S.pose(k, 0, d);
      await S.go(S.wait(150));
    }
    // breakfast
    T.busy = true;
    await show(F.SLEEP, 350);
    await show(F.HOLD, 800);
    await show(F.POUR1, 300);
    await S.go(S.hold([[bat, [F.POUR2, F.POUR3]]], 1800, 200));
    await show(F.SIP, 1100);
    await show(F.AWAKE, 250);
    await show(F.SIP, 900);
    T.busy = false;
    await show(F.AWAKE, 300);
    // the moth
    const mx = bx + d * 14, my = S.y - 40, moth = S.add(sp.moth, "moth", { n: 2 });
    S.place(moth, S.leg.x1 + d * 20, my - 8, -d);
    S.cycle(moth, M.UP, 2, 220, -d);
    T.moth = moth;
    const way = [0, -10, 0, -8, 0].map((dy, i) => S.at(moth, moth.x + ((mx - moth.x) * i) / 4, i === 4 ? my : my - 8 + dy));
    moth.x = mx;
    moth.y = my;
    await S.go(S.move(moth.el, way, 1400, "ease-out"));
    S.pose(moth, M.SIT, -d);
    await S.go(S.wait(400));
    S.pose(moth, M.LOOK, -d);
    await S.go(S.wait(700));
    S.mark(moth, "ask", { up: 4 });
    S.mark({ x: bx + d * 23, y: S.y - 2, h: 0, d }, "ask");
    await S.go(S.wait(1100));
    for (let i = 0; i < 2; i++) { // they nod, politely
      S.pose(moth, M.SIT, -d);
      await S.go(S.wait(250));
      S.pose(moth, M.LOOK, -d);
      await S.go(S.wait(350));
      await show(F.NOD, 350);
      await show(F.AWAKE, 200);
    }
    // the scarf, and off it goes
    await show(F.SLEEP, 450);
    T.scarf = true;
    await show(F.SCARF, 1400);
    await S.go(flyOff(S, T, 95));
    S.pose(moth, M.SIT, d); // the moth looks after it
    await S.go(S.wait(800));
    await S.go(mothOff(S, T, 110));
    await S.go(lift(S, T, false, 700));
  });
}

defineSeason({
  id: "bats-dusk",
  name: "Bats at dusk",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "dusk", band: "mild" },
    actor: { name: "the bat", select: '[data-sf-actor="bat"]' },
  },
  internals: { WHEN, BAT, F, PERCH, LONG, MOTH, KIDS, BAT_PAL, ART, sprites },
});
