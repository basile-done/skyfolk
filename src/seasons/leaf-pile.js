// leaf-pile: everyday show, on a cold or cool, windy or cloudy day with no holiday: a child rakes a perfect pile of leaves, lays the last one on top, and the pile sneezes out a hedgehog
//
// Stateless; one act (helpers/skit.js, skit) per sequence. Distances in the
// act are px from the end the child comes from (s), the way it goes.

// ---- art: the child 26 × 14 with its rake, facing right, the body around column 7
const KID_PAL = { ...PAL, c: "#d9382f", z: "#ffcf2e", j: "#3b6fd1", i: "#2a4f9c", h: "#6a3d1c", t: "#d99a4e", m: "#c3ccd6", f: "#f08a1c" };
const HEAD = [
  ".....nn...",
  "....cccc..",
  "...cccccc.",
  "...cccccccc",
  "...hhssks.",
  "...hhsssss",
  "..zzzzzz..",
];
const BODY = padTo([...HEAD, "zz.jjjjj..", "z..jjjjj..", "...jjjjj..", "...jjjjj..", "....aaaa..", "....a..a..", "...kk..kk."], 26);
const at = (base, ...parts) => parts.reduce((b, [rows, x, y]) => stamp(b, rows, x, y), base);
const stride = (b) => [...b.slice(0, 11), ...padTo(["...aaaaaa.", "..aa....aa", ".kk.....kk"], 26)];
const RAKE = [ // the handle runs from the hands to the head on the ground
  "ss.........",
  "jsll.......",
  "....ll.....",
  "......ll...",
  "......mmmmm",
  "......m.m.m",
];
const up = (b) => at(b, [["m.m.m", "mmmmm", ...Array(12).fill("..l..")], 0, 0], [["jj"], 2, 7]); // the rake stood up behind
const ARM = [["jjj..", "..jjs"], 8, 7];
const KID = [
  at(BODY, [["jj"], 7, 7], [["jjj"], 9, 8], [RAKE, 12, 8]),
  at(stride(BODY), [["jj"], 7, 7], [["jj"], 9, 8], [RAKE, 11, 8]),
  up(at(BODY, ARM)),
  up(at(stride(BODY), ARM)),
  up(at(blank(26, 14), [HEAD, 3, 3], [["..zzz.....", ".jjjjjj...", "jjjjjjjj..", "jjjjj.....", ".aaaa.....", ".a..a.....", "kk..kk...."], 2, 9], [["jj....", "..jj..", "....ss", "....s."], 11, 9])),
  up(at(BODY, [[".........ss", "......jjj..", "...jjj.....", ".jjj.......", "jj........."], 8, 3])),
  up(at(BODY, [["....s", "...jj", "..jj.", "jjj.."], 8, 4], [["kk"], 8, 5])),
  up(at(blank(26, 14), [HEAD.slice(0, 6), 4, 3], [["..zzzz....", ".jjjjjj...", ".jjjjjj...", ".jjjjjjs..", ".jjjjj.s..", "..aaaa....", "..a..a....", ".kk..kk..."], 2, 7])),
];
const F = { RAKE: 0, PROUD: 2, BEND: 4, LAY: 5, GASP: 6, SIGH: 7 }; // RAKE and PROUD: two frames, a step

// The hedgehog, 18 × 12, facing right: on its feet (0, 1), and up on its hind legs with a paw out (2).
const HOG_PAL = { ...PAL, q: "#5a3a22", t: "#d9b483", h: "#f0d2a4" };
const HOG0 = [
  ...blank(18, 2),
  "..t..t..t.........",
  "..qt.qt.qt.t......",
  "t..qqtqqtqqq......",
  ".qtqqqtqqtqqhh....",
  "..qqtqqtqqqhhkh...",
  "tqtqqtqqqqhhhhhh..",
  ".qqtqqtqqhhhhhhhkk",
  "tqqqtqqqhhhhhhh...",
  ".qqqqqqhhhhhhh....",
  "...kk.....kk......",
];
const HOG1 = fr(HOG0, { 11: "..kk.....kk......." });
const HOG = [HOG0, HOG1, [
  "......t.t.t.......",
  "....t.qtqthh......",
  "...tqqqqqhhkhk....",
  "...qtqqthhhhh.....",
  "..tqqqqqhhh.....bb",
  "..qqtqqthhhh..bbb.",
  ".tqqqqqhhbbbbbb...",
  "..qtqqthhhhh......",
  ".tqqqqqhhhhhh.....",
  "..qqtqqhhhhhh.....",
  "...qqqqqhhhh......",
  "....kkk..kkk......",
]];
// The last one out wears a top hat, far too big for it.
const HAT = [HOG0, HOG1].map((f) => at(f, [[
  "..jjjjjjjj..",
  "..jjjjjjjj..",
  "..jjjjjjjj..",
  "..jjjjjjjj..",
  "..zzzzzzzz..",
  "jjjjjjjjjjjj",
], 6, 0]));

// A leaf, 7 × 5: red, orange, brown, each askew and flat. Frame 0 is the last leaf's alone.
const LEAF = [["....xx.", "..xxxxx", ".xxdxx.", "xxdxx..", "d......"], ["..x.x..", "x.xxx.x", "xxxxxxx", ".xxdxx.", "...d..."]];
const LEAVES = ["r", "f", "b"].flatMap((c) => LEAF.map((f) => f.map((row) => row.replace(/x/g, c).replace(/d/g, "a"))));
// The pile, 20 × 10; while it grows, its top rows.
const FULL = [
  "......f.yy.ff.y.....",
  "...f.yyfafyyyfayf...",
  "...ffaybbyffrrfyyb..",
  "..rrfybbabfrrarfbbf.",
  "..farrfbbyyfrrfbabf.",
  ".yffrarfyyayfafybbrr",
  ".bbyfrrfbbyyffrryrar",
  "bbabyffbbabfyrrarfrr",
  "fbbffyyafbbffrrfyyfb",
  "ffarrfyyffayffbbfayf",
];
const PILE = [3, 5, 7, 10].map((n) => [...blank(20, 10 - n), ...FULL.slice(0, n)]);
const HALF = [14, 16, 18, 20]; // half its width, px

const ART = {
  child: { frames: KID, pal: KID_PAL },
  hog: { frames: HOG, pal: HOG_PAL },
  hat: { frames: HAT, pal: { ...HOG_PAL, j: "#8a5cc4", z: "#ffcf2e" } },
  leaf: { frames: LEAVES, pal: KID_PAL },
  pile: { frames: PILE, pal: KID_PAL },
};
const sprites = lazyArt(ART);

// Where the last leaf is, px before the middle of who has it and over the edge.
const HAND = [6, 10], TOP = [19, 20], NOSE = [22, 6], PAW = [22, 10];
const carry = (S, a, [dx, h]) => S.place(S.last, a.x + a.d * dx, S.y - h, S.d);
const xAt = (S, s) => S.leg.x0 + S.d * s;
const along = (S, a) => (a.x - S.leg.x0) * S.d;
function leaf(S, f, s, h = 0) {
  const a = S.add(sprites().leaf, "leaf");
  S.pose(a, f);
  S.place(a, xAt(S, s), S.y - h);
  S.leaves.push(a);
  return a;
}
// A leaf flies to s, h px over the edge, `lift` px up on the way; away: it fades.
function fly(S, a, s, h, lift, ms, away) {
  const x0 = a.x, y0 = a.y, x = xAt(S, s), y = S.y - h;
  a.x = x;
  a.y = y;
  return S.move(a.el, [{ ...S.at(a, x0, y0), opacity: 1 }, { ...S.at(a, x0 + (x - x0) * 0.5, Math.max(S.y - 64, Math.min(y0, y) - lift)), opacity: 1, offset: 0.4 }, { ...S.at(a, x, y), opacity: away ? 0 : 1 }], ms, "ease-in-out");
}
// The child goes to s in small steps, its face the way of the act; laden: the last leaf in its hand.
async function steps(S, s, ms, laden) {
  S.cycle(S.kid, F.PROUD, 2, 300, S.d);
  await S.go(Promise.all([S.slide(S.kid, xAt(S, s), ms), !laden || S.slide(S.last, xAt(S, s + HAND[0]), ms)]));
  S.pose(S.kid, F.PROUD);
}
// It rakes: the pile runs ahead of the rake, takes in each leaf and is then as big as `sizes` says.
async function rake(S, leaves, sizes) {
  S.cycle(S.kid, F.RAKE, 2, 340, S.d);
  let half = HALF[sizes[0]];
  for (const [i, a] of leaves.entries()) {
    const s = along(S, S.kid), to = Math.max(s, along(S, a) - 22 - 2 * half), ms = (to - s) * 16;
    await S.go(Promise.all([S.slide(S.kid, xAt(S, to), ms), S.slide(S.pile, xAt(S, to + 22 + half), ms)]));
    half = HALF[sizes[i]];
    S.fade(a, 1, 0, 160);
    a.raked = true;
    S.pose(S.pile, sizes[i]);
    S.place(S.pile, xAt(S, to + 22 + half), S.y);
    if (!S.pile.on) S.fade(S.pile, 0, 1, 160);
    S.pile.on = true;
  }
  S.pose(S.kid, F.RAKE);
}
// Home: the wind takes the leaves and the pile along the card, the child goes the same way (one not on the card yet stays away).
function goHome(S, speed) {
  const k = S.kid;
  if (S.pile.on) S.fade(S.pile, 1, 0, 350);
  if (along(S, k) > -20) S.cycle(k, F.PROUD, 2, 380, S.d);
  return Promise.all([
    along(S, k) <= -20 || S.slide(k, S.leg.x1 + S.d * 40, ((S.wide + 40 - along(S, k)) / speed) * 1000),
    ...S.hogs.filter((h) => !h.left).map((h) => S.off(h, S.d, speed)),
    ...S.leaves.map((a, i) => {
      if (a.raked) S.place(a, S.pile.x + (i - 3) * 5, S.y - (i % 3) * 5);
      return fly(S, a, along(S, a) + S.wide * 0.6 + (i % 5) * 34, 8 + (i % 4) * 9, 16 + (i % 4) * 8, 1500 + (i % 4) * 90, true);
    }),
  ]);
}

function play(run) {
  return skit(run, { w: 240, h: 32, max: 310, leave: (S) => S.done || goHome(S, 130) }, async (S) => {
    const art = sprites(), Q = Math.round(S.wide * 0.76) - 16; // Q: where the pile ends up
    Object.assign(S, { leaves: [], hogs: [] });
    const lying = [3, 1, 4, 2, 5, 1, 2].map((f, i) => leaf(S, f, Math.round(S.wide * (0.14 + i * 0.62 / 6))));
    for (const a of lying) S.fade(a, 0, 1, 500);
    S.pile = S.add(art.pile, "pile");
    S.pile.el.style.opacity = 0;
    const k = (S.kid = S.add(art.child, "child"));
    await S.go(S.wait(500));

    // it rakes them together, and the pile is perfect
    await rake(S, lying, [0, 0, 1, 1, 2, 2, 3]);
    await S.go(S.wait(300));
    await steps(S, Q - 62, 600);
    S.mark(k, "note", { at: -12 });
    await S.go(S.wait(900));

    // one more leaf
    const last = (S.last = leaf(S, 0, Q - 24, 74));
    const first = fly(S, last, Q - 46, 46, 0, 550);
    S.fade(last, 0, 1, 300);
    await S.go(first);
    await S.go(fly(S, last, Q - 22, 24, 0, 550));
    await S.go(fly(S, last, Q - 34, 0, 0, 500));
    await S.go(S.wait(600));
    await steps(S, Q - 45, 400);
    S.pose(k, F.BEND);
    await S.go(S.wait(600));
    S.pose(k, F.PROUD);
    carry(S, k, HAND);
    await S.go(S.wait(400));
    await steps(S, Q - 19, 700, true);
    S.pose(k, F.LAY);
    carry(S, k, TOP);
    await S.go(S.wait(900)); // very carefully
    await steps(S, Q - 58, 700);
    await S.go(S.wait(900));

    // the pile sneezes
    for (const [sy, ms] of [[1.14, 450], [1.28, 550]]) {
      S.run.fx(S.pile.el.sq, [{ transform: "scale(1,1)" }, { transform: `scale(${(1 + sy) / 2},${sy})`, offset: 0.7 }, { transform: "scale(1,1)" }], { duration: ms });
      S.run.fx(last.el.sq, [{ transform: "none" }, { transform: `translateY(${Math.round(22 - 22 * sy)}px)`, offset: 0.7 }, { transform: "none" }], { duration: ms });
      await S.go(S.wait(ms));
    }
    const hog = S.add(art.hog, "hedgehog", { n: 2, cycle: 260 });
    S.hogs.push(hog);
    S.place(hog, xAt(S, Q), S.y, -S.d);
    S.pose(hog, 0);
    S.floor.append(last.el);
    carry(S, hog, NOSE);
    S.pose(S.pile, 1);
    S.pose(k, F.GASP);
    S.mark(k, "bang", { at: -12 });
    await S.go(Promise.all(lying.map((a, i) => {
      a.raked = false;
      S.place(a, xAt(S, Q + (i - 3) * 4), S.y - 8);
      return fly(S, a, Q + [-60, 28, -80, 60, -100, 44, -120][i], 0, 24 + (i % 4) * 12, 800 + (i % 3) * 140);
    })));

    // they look at each other, and it gets its leaf back
    await S.go(S.wait(400));
    S.pose(k, F.PROUD);
    S.mark(k, "ask", { at: -12 });
    await S.go(S.wait(900));
    S.pose(hog, 2);
    carry(S, hog, PAW);
    await S.go(S.wait(700));
    await steps(S, Q - PAW[0] - HAND[0], 500);
    await S.go(S.wait(400));
    S.pose(hog, 0);
    S.mark(k, "heart", { at: -12 });
    await S.go(S.wait(500));
    hog.left = true;
    await S.go(S.off(hog, S.d, 80));

    if (S.rare) { // there were more of them in there
      for (const [name, sp] of [["second hedgehog", art.hog], ["third hedgehog", art.hog], ["hat", art.hat]]) {
        const h = S.add(sp, name, { n: 2, cycle: 260 });
        S.hogs.push(h);
        S.floor.prepend(h.el); // behind what is left of the pile
        S.pose(h, 0);
        await S.go(S.up(h, Q / S.wide, 400));
        h.left = true;
        S.off(h, S.d, 75);
        if (sp === art.hat) S.mark(k, "ask", { at: -12 });
        await S.go(S.wait(600));
      }
      await S.go(S.wait(1200));
    }

    // it sighs, lets the leaf go and begins again
    S.pose(k, F.SIGH);
    await S.go(fly(S, last, Q - 21, 0, 0, 500));
    await S.go(S.wait(700));
    await steps(S, Q - 50, 400);
    S.cycle(k, F.RAKE, 2, 340);
    await S.go(Promise.all([S.slide(k, xAt(S, Q - 38), 400), S.slide(last, xAt(S, Q - 9), 400)]));
    await rake(S, [last, lying[1], lying[5]], [1, 1, 2]);
    await S.go(S.wait(300));

    // home: the wind has the rest
    S.done = true;
    await S.go(goHome(S, 100));
  });
}

defineSeason({
  id: "leaf-pile",
  name: "The leaf pile",
  since: "0.3.7",
  weather: { condition: ["windy", "windy-variant", "cloudy"], band: ["cold", "cool"], phase: ["morning", "afternoon", "dusk"] },
  play,
  art: ART,
  selftest: {
    weather: { condition: "windy", phase: "afternoon", band: "cold" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
  },
  internals: { KID, HOG, HAT, LEAVES, PILE, ART },
});
