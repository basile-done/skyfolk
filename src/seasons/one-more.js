// one-more: everyday show, on a rainy or pouring day that is not cold, with no holiday: a frog keeps dry under a big leaf, a snail and a beetle squeeze in, a toad far too large takes the middle, and the frog sits in the rain until they go
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: all facing right, feet on the bottom row (the leaf: the edge)
const ONE_PAL = { ...PAL,
  h: "#6cc24a", j: "#367a2a", c: "#e6ee9c", // the frog
  s: "#d9b98c", q: "#a9855a", m: "#c8743a", i: "#f0b463", // the snail: body, shell
  t: "#9b7a3c", f: "#6d5226", p: "#d8c08a", z: "#f2a81d", // the toad
  L: "#3f9a4a", M: "#2c7338", H: "#77c95a", // the leaf
};
// frog, 12 × 12
const SIT = [
  "............",
  "......hh.hh.",
  ".....hwwhwwh",
  ".....hwkhwkh",
  "....hhhhhhhh",
  "...hhhhhjjjj",
  "..hhhhhhcccc",
  ".hjjjhhhccc.",
  "hjhhhjhhhc..",
  "hjhhhjhh.h..",
  ".jjjjjh..h..",
  "hhhhhhh.hhh.",
];
const HOP = fr(SIT, { 7: ".hhhhhhhccch", 8: "..jjhhhhhchh", 9: ".jj..hhh....", 10: "jj.....h....", 11: "hh.....hh..." });
const UP = [ // head thrown back, looking up behind it
  ".hh.hh......",
  "hkwhkwh.....",
  "hwwhwwhh....",
  "hhhhhhhh....",
  "jjjjhhhhh...",
  ".cccchhhhh..",
  "..ccchhhhhh.",
  "..cchhhjjjh.",
  "...chhjhhhjh",
  "...h.hjhhhjh",
  "...h.hjjjjj.",
  "..hhh.hhhhhh",
];
const FRONT = [ // looking out at whoever looks
  "............",
  ".hhh....hhh.",
  "hwwwh..hwwwh",
  "hwkwh..hwkwh",
  "hwwwhhhhwwwh",
  "hhhhhhhhhhhh",
  "hjhhhhhhhhjh",
  "hhjjjjjjjjhh",
  ".hhcccccchh.",
  "hh.cccccc.hh",
  "hhh.cccc.hhh",
  "hhhh....hhhh",
];
const SPLAT = [ // the drop has landed: eyes shut, pressed flat
  "............",
  "............",
  "............",
  ".hhh....hhh.",
  "hhhhh..hhhhh",
  "hkkkh..hkkkh",
  "hhhhhhhhhhhh",
  "hhhhhhhhhhhh",
  "hjjjjjjjjjjh",
  "hhcccccccchh",
  "hhh.cccc.hhh",
  "hhhh....hhhh",
];
// snail, 15 × 12
const SNAIL = [
  "............k.k",
  "............s.s",
  "....mmmm....s.s",
  "..mmiiiimm..s.s",
  ".miimmmmiim.sss",
  ".mimmiiimmimsss",
  "mimmimmmimimsks",
  "mimmimiimmimsss",
  "mimmimmmmimmss.",
  ".miimiiiimmsss.",
  "sqmmmmmmmmsss..",
  "sssssssssssss..",
];
const SNAIL2 = fr(SNAIL, { 0: ".............k.", 1: "............ks.", 11: ".ssssssssssssss" });
// ladybird, 12 × 9
const BUG = [
  "........k..k",
  ".........kk.",
  "...rrrr..k..",
  ".rrkkrrrkk..",
  "rrrkkrrrkkk.",
  "rrrrrrkrkwk.",
  "rkkrrrrrkkk.",
  "kkkkkkkkkk..",
  ".k..k..k....",
];
const BUG2 = fr(BUG, { 8: "..k..k..k..." });
// toad, 20 × 14
const TOAD = [
  "............ff..ff..",
  "...........fzzffzzf.",
  "......ttttttzkttzktt",
  "....tttfttttttttttt.",
  "...tttttttftttttttt.",
  "..tfttttttttffffffff",
  ".ttttttftttttppppppp",
  ".tttttttttttpppppppp",
  "ttftfffftttttpppppp.",
  "tttftttttfttttpppp..",
  "ttftttttttfttt.tt...",
  "tfttttttttft...tt...",
  ".fffffffffff...tt...",
  "ttttttttttttt.tttt..",
];
const TOAD2 = fr(TOAD, { 11: "tfttttttttft....tt..", 12: ".fffffffffff.....tt.", 13: "ttttttttttt.....tttt" });
const TOAD_LOW = [".".repeat(20), ".".repeat(20), ...TOAD.slice(0, 10), TOAD[12], TOAD[13]]; // gathering for the hop
// the big leaf on its stalk, 54 × 27: a dome over everybody, the stalk in the middle
const BIGLEAF = Array.from({ length: 27 }, (_, y) => Array.from({ length: 54 }, (_, x) => {
  const u = (x - 26.5) / 26.5, top = Math.round(11 * u * u), bot = Math.round(9 + 5 * u * u);
  if (y >= top && y <= bot) {
    if (y === top + 2 && Math.abs(u) < 0.85) return "M"; // the midrib
    if (y > top + 2 && (x + (u < 0 ? y : -y) + 70) % 9 === 0 && y < bot) return "M"; // side veins
    return y <= top + 1 ? "H" : "L";
  }
  return y > bot && x >= 25 && x <= 27 ? (x === 27 ? "M" : "L") : ".";
}).join(""));
// the snail's own little leaf, 20 × 20: its stalk starts at the bottom left
const SPRIG = [
  "........HHHHHH......",
  "......HHHHHHHHHHH...",
  "....HHLLLLLLLLLLLHH.",
  "...HLMMMMMMMMMMMMLLH",
  "...LLLLMLLLMLLLMLLLL",
  "....LL...MM....LL...",
  ".........M..........",
  "........M...........",
  ".......M............",
  "......M.............",
  ".....M..............",
  "....M...............",
  "...M................",
  "..M.................",
  "..M.................",
  ".MM.................",
  "....................",
  "....................",
  "....................",
  "....................",
];
const DRIP = [".v.", ".v.", "vvv", "vgv", ".v."];
const F = { SIT: 0, HOP: 1, UP: 2, FRONT: 3, SPLAT: 4, LOW: 2 };
const ART = {
  leaf: { frames: [BIGLEAF], pal: ONE_PAL },
  frog: { frames: [SIT, HOP, UP, FRONT, SPLAT], pal: ONE_PAL },
  snail: { frames: [SNAIL, SNAIL2], pal: ONE_PAL },
  beetle: { frames: [BUG, BUG2], pal: ONE_PAL },
  toad: { frames: [TOAD, TOAD2, TOAD_LOW], pal: ONE_PAL },
  sprig: { frames: [SPRIG], pal: ONE_PAL },
  drip: { frames: [DRIP], pal: ONE_PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["rainy", "pouring"], band: ["cool", "mild", "warm", "hot"] };

// the snail walks to x, and the leaf it holds (if it holds one) goes with it, the same way at the same pace
function ferry(S, t, x, speed) {
  const d = x - t.snail.x, steps = [S.walk(t.snail, S.leg, x, speed)];
  if (t.sprig.here) steps.push(S.walk(t.sprig, S.leg, t.sprig.x + d, speed));
  return Promise.all(steps).then((v) => v.every(Boolean));
}

// its weather goes: everybody who came walks out the same way, the front one first, and the leaf sinks
async function walkHome(S) {
  const t = S.one;
  if (!t) return;
  for (const el of t.rain) el.remove();
  const out = t.cast.filter((a) => a.here && a !== t.sprig).sort((p, q) => (q.x - p.x) * S.d);
  await $(Promise.all([
    ...out.map(async (a, i) => {
      await $(S.wait(i * 220));
      // the snail's leaf goes where the snail goes, at its pace
      await $(a === t.snail ? ferry(S, t, S.X(1) + S.d * 60, 150) : S.off(a, S.d, 150));
      return true;
    }),
    (async () => { await $(S.wait(out.length * 220 + 700)); await $(S.down(t.leaf, 600)); return true; })(),
  ]));
}

function play(run) {
  return skit(run, { w: 220, h: 56, max: 300, speed: 46, leave: walkHome }, async (S) => {
    const art = sprites(), mid = S.X(0.5), P = (k) => mid + S.d * 2 * k; // k: art px from the leaf's middle
    const leaf = S.add(art.leaf, "leaf", { n: 1 });
    const frog = S.add(art.frog, "frog", { n: 2, cycle: 300 });
    const snail = S.add(art.snail, "snail", { n: 2, cycle: 700 });
    const bug = S.add(art.beetle, "beetle", { n: 2, cycle: 240 });
    const toad = S.add(art.toad, "toad", { n: 2, cycle: 520 });
    const sprig = S.add(art.sprig, "sprig", { n: 1 });
    const t = (S.one = { leaf, frog, snail, sprig, rain: [], cast: [frog, snail, bug, toad] });
    const to = (a, k, speed) => S.walk(a, S.leg, P(k), speed);
    const hop = (a, k, lift = 4, ms = 320) => S.jump(a, P(k), S.y, lift, F.HOP, ms).then((ok) => { if (ok) S.pose(a, F.SIT, S.d); return ok; });
    const all = (...steps) => S.go(Promise.all(steps).then((v) => v.every(Boolean)));
    const drip = (x, from, delay) => { // runs off a rim and falls to the edge
      const el = frameEl(art.drip, 0, 0, 0), at = (y) => `translate(${Math.round(x - 3)}px,${Math.round(y)}px)`;
      el.style.opacity = "0";
      S.floor.appendChild(el);
      t.rain.push(el);
      S.run.fx(el, [{ transform: at(from), opacity: 0 }, { transform: at(from), opacity: 1, offset: 0.25 }, { transform: at(S.y - 9), opacity: 1, offset: 0.7 }, { transform: at(S.y - 9), opacity: 0 }], { duration: 1100, delay, iterations: Infinity, easing: "ease-in" });
    };

    // the leaf grows out of the card, the frog under it
    frog.here = true;
    await all(S.up(leaf, 0.5, 900), S.up(frog, 0.5 + 14 / Math.abs(S.X(1) - S.X(0)), 900));
    for (const [k, delay] of [[-29, 0], [29, 275], [-29, 550], [29, 825]]) drip(P(k), S.y - 30, delay); // off the very tips, clear of everybody under it
    await S.go(S.wait(700));

    snail.here = true;
    await S.go(to(snail, -16, 70));
    await S.go(S.wait(500));
    await all(to(snail, -6, 26), hop(frog, 13)); // the frog moves over
    await S.go(S.wait(600));

    bug.here = true;
    await S.go(to(bug, -19, 100));
    await S.go(S.wait(400));
    await all(to(bug, -10, 30), to(snail, 5, 34), hop(frog, 20)); // and again, to the rim
    await S.go(S.wait(600));

    toad.here = true;
    await S.go(to(toad, -42, 80));
    await S.go(S.wait(700));
    S.pose(toad, F.LOW, S.d);
    await S.go(S.wait(600));
    await all(
      S.jump(toad, P(0), S.y, 17, 1, 650).then((ok) => { if (ok) { S.land(toad); S.pose(toad, 0, S.d); } return ok; }),
      S.wait(150).then(() => S.slide(bug, P(-17), 350, "ease-out")),
      S.wait(380).then(() => to(snail, 18, 60)),
      S.wait(330).then(() => hop(frog, 38, 7, 420)), // out it goes
    );
    await S.go(S.wait(900));

    S.pose(frog, F.UP, S.d); // it looks at the leaf
    await S.go(S.wait(1000));
    S.pose(frog, F.FRONT, S.d); // and at whoever is looking
    await S.go(S.wait(1200));
    const bead = frameEl(art.drip, 0, 0, 0), over = (y) => [{ transform: `translate(${Math.round(frog.x - 3)}px,${Math.round(y)}px)` }];
    Object.assign(bead.style, over(S.y - 74)[0]);
    bead.dataset.oneDrop = "";
    S.floor.appendChild(bead);
    t.rain.push(bead);
    await S.go(S.move(bead, [...over(S.y - 74), ...over(S.y - 30)], 520, "ease-in"));
    bead.remove();
    S.land(frog);
    S.pose(frog, F.SPLAT, S.d);
    await S.go(S.wait(1100));
    S.pose(frog, F.FRONT, S.d);
    await S.go(S.wait(500));

    if (S.rare) { // the snail has a leaf of its own, and holds it over the frog
      sprig.here = true;
      t.rain[1].remove(); // it catches the drops on that side
      t.rain[3].remove();
      S.place(sprig, P(34), S.y + 14, S.d);
      await S.go(S.move(sprig.el, [{ ...S.at(sprig, P(34), S.y + 14), opacity: 0 }, { ...S.at(sprig, P(34), S.y), opacity: 1 }], 800, "ease-out"));
      sprig.y = S.y;
      await S.go(S.wait(500));
      S.pose(frog, F.SIT, S.d);
      S.mark(frog, "heart");
      await S.go(S.wait(1700));
    }

    // off they go, the front one first: all together, or the guests
    // back where they came from, and the frog has the leaf to itself again
    const e = S.rare ? S.d : -S.d, gone = mid + e * (Math.abs(S.X(1) - mid) + 60);
    S.pose(frog, F.SIT, e);
    const go = async (a, wait) => { await $(S.wait(wait)); await $(a === snail ? ferry(S, t, gone, 60) : S.walk(a, S.leg, gone, a === frog ? 100 : 85)); a.here = false; return true; };
    if (S.rare) await all(go(frog, 0), go(snail, 450), go(toad, 1000), go(bug, 1550));
    else {
      await all(go(bug, 0), go(toad, 500), go(snail, 1100), S.wait(3300).then(() => hop(frog, 22)).then((ok) => ok && hop(frog, 7)));
      await S.go(S.wait(600));
      S.pose(frog, F.FRONT, S.d);
      await S.go(S.wait(1300));
    }
    for (const el of t.rain) el.remove();
    await all(S.down(leaf, 800), !frog.here || S.down(frog, 800));
  });
}

defineSeason({
  id: "one-more",
  name: "Room for one more",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "mild" },
    actor: { name: "the frog", select: '[data-sf-actor="frog"]' },
  },
  internals: { WHEN, F, ONE_PAL, ART, sprites },
});
