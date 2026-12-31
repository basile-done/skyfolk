// gap-troll: everyday show, on a cold to warm morning or afternoon that is not wet, windy or hot, with no holiday: a troll looks up, very fierce, through the gap of a little bridge, and a small goat steps over on its head and thanks it

// ---- art: facing right, feet on the bottom row
const GOAT_PAL = { ...PAL, n: "#fbfaf6", h: "#c9c6bd", t: "#b98a4e", p: "#e89aa0", m: "#aaa293" }; // m: the beard
const GOAT = [ // 21 × 12 once padded
  "...........tt......",
  "............tt.....",
  ".............nnn...",
  "...........pnnknn..",
  "..n.........nnnnnn.",
  "..nn........nnnmm..",
  "...nnnnnnnnnnn.mm..",
  "...nnnnnnnnnnn..m..",
  "...hnnnnnnnnnh.....",
  "....n.h.....n.h....",
  "....n.h.....n.h....",
  "....k.k.....k.k....",
];
const TROT = [ // the legs: apart, passing, apart the other way
  fr(GOAT, { 9: "...n...h...n...h...", 10: "..n.....h.n.....h..", 11: "..k.....k.k.....k.." }),
  fr(GOAT, { 9: ".....nh......nh....", 10: ".....nh......nh....", 11: ".....kk......kk...." }),
  fr(GOAT, { 9: "...h...n...h...n...", 10: "..h.....n.h.....n..", 11: "..k.....k.k.....k.." }),
];
const PEER = [ // the head stretched down and forward, looking
  "...................",
  "...................",
  "..............t....",
  "..............ttn..",
  "..n..........pnnn..",
  "..nn.........nnknn.",
  "...nnnnnnnnnnnnnnnn",
  "...nnnnnnnnnnn.nnhh",
  "...hnnnnnnnnnh..hh.",
  "....n.h.....n.h..h.",
  "....n.h.....n.h....",
  "....k.k.....k.k....",
];
const LEGS = { 9: "....n.h.....h......", 10: "....n.h.....h......", 11: "....k.k.....k......" };
const PAW = fr(GOAT, { // one foreleg lifted high and forward
  3: "...........pnnknn..kk", 4: "..n.........nnnnnn.nn", 5: "..nn........nnnmm.nn.", 6: "...nnnnnnnnnnn.m.nn..", 7: "...nnnnnnnnnnnnnnn...", 8: "...hnnnnnnnnnnn......", ...LEGS,
});
const TAP = fr(GOAT, { // the same foreleg, set down on what it tries
  5: "..nn........nnnmm..kk", 6: "...nnnnnnnnnnn.mm.nn.", 7: "...nnnnnnnnnnnnnnnn..", 8: "...hnnnnnnnnnnnn.....", ...LEGS,
});
const BOW = [ // front knees bent, the nose to the planks
  "...................",
  "..n................",
  "..nn...............",
  "...nnnnnn..........",
  "...nnnnnnnnn.......",
  "...nnnnnnnnnnnt....",
  "...hnnnnnnnnnnttn..",
  "....n.h..nnnnpnnn..",
  "....n.h...nnnnnknn.",
  "....n.h....nn.nnnnn",
  "....n.h....nnn.hhh.",
  "....k.k...kk.k..h..",
];
const GOATS = [GOAT, ...TROT, PEER, PAW, TAP, BOW].map((f) => padTo(f, 21));
const G = { STAND: 0, PEER: 4, PAW: 5, TAP: 6, BOW: 7 };

// the troll from the front, 20 × 14, arms down; the right of the frame is the goat's side
const TROLL_PAL = { ...PAL, g: "#72b04a", e: "#46772f", q: "#a9cf5c", h: "#c9621f", m: "#3a1f1f", c: "#d39a4c", i: "#8b5a2e" };
const DOWN = [
  "....................",
  ".....h...hh..h......",
  "....hhh.hhhhhhh.....",
  "...hhhhhhhhhhhhh....",
  "....hggggggggggh....",
  "..ggegnkggggnkgegg..",
  "..ggegggqqqqgggegg..",
  "...g.gggqqqqggg.g...",
  ".....ggqqqqqqgg.....",
  "....gggeqqqqeggg....",
  "...gggggggggggggg...",
  "...gg.eggggggge.gg..",
  "...gg.eggggggge.gg..",
  "......eeeeeeeee.....",
];
const FROWN = { 4: "....hgeeggggeeggh...", 7: "...g.gggqqqqggg.g...", 9: "....gmmnqqqqnmmg....", 10: "...gggmmmmmmmmggg..." };
const arms = (f, up) => { // both arms up (2), or half way (1)
  const one = up === 2 ? ["g.g", "ggg", ".gg", ".gg", ".gg", ".gg", ".gg", ".ggg", "..ggg", "...gg"] : ["", "", "", "", "g.g", "ggg", ".gg", ".ggg", "..ggg", "...gg"];
  const left = padTo(one, 10), a = mirror(left).map((r, i) => left[i] + r);
  const bare = f.map((r, y) => (y >= 5 && y <= 7 ? "....." + r.slice(5, 15) + "....." : y >= 11 ? "......" + r.slice(6, 15) + "....." : r));
  return stamp(bare, a, 0, 0);
};
const FIERCE = arms(fr(DOWN, FROWN), 2);
const SHAKE = arms(fr(DOWN, { ...FROWN, 9: "....gmnmqqqqmnmg....", 10: "...gggmmmmmmmmggg...", 11: "...gg.emmmmmmme.gg.." }), 2);
const LOOKUP = fr(DOWN, { 4: "....hgnkggggnkgh....", 5: "..ggegnnggggnngegg..", 9: "....gggemmmmeggg...." });
const WONDER = arms(LOOKUP, 2), SINKING = arms(LOOKUP, 1);
const SMILE = fr(DOWN, { 9: "....gmgqqqqqqgmg....", 10: "...gggmmmmmmmmggg..." });
const hand = (rows, x) => stamp(fr(SMILE, { 5: "..ggegnkggggnkgg....", 6: "..ggegggqqqqggg.....", 7: "...g.gggqqqqggg....." }), rows, x, 0);
const WAVE = [hand(["..g.g", "..ggg", "..gg.", ".gg..", ".gg..", "gg...", "gg..."], 15), hand(["g.g..", "ggg..", ".gg..", ".gg..", ".gg..", "gg...", "gg..."], 15)];
const BISCUIT = [".ccc.", "ccicc", "ccccc", "cicic", ".ccc."];
const BOARD = ["nnnnnnnnn", "nnnkkknnn", "nnkcccknn", "nkccicckn", "nkccccckn", "nkcicickn", "nnkcccknn", "nnnkkknnn", "nnnnnnnnn"]; // a sign with that biscuit painted on it
const wide = (f) => f.map((r) => `...${r}...`); // room for the sign beside the head
const sign = (f) => stamp(stamp(wide(f.map((r, y) => (y > 4 && y < 8 ? r.slice(0, 15) + "....." : r))), BOARD, 17, 0), ["gg.", "ggg", "ggg", ".gg"], 16, 7);
const SIGN = sign(fr(DOWN, { 4: "....hgeeggggeeggh..." })), MUNCH = [
  sign(fr(SMILE, { 8: ".....ggqccicqgg.....", 9: "....gmmmccccmmmg....", 10: "...ggggmmmmmmgggg..." })),
  sign(fr(SMILE, { 9: "....gmmqqqqqqmmg....", 10: "...ggggmmccmmgggg..." })),
];
const TROLLS = [...[DOWN, arms(fr(DOWN, FROWN), 1), FIERCE, SHAKE, WONDER, SINKING, LOOKUP, SMILE, ...WAVE].map(wide), SIGN, ...MUNCH];
const T_ = { DOWN: 0, HALF: 1, FIERCE: 2, SHAKE: 3, WONDER: 4, SINKING: 5, LOOKUP: 6, SMILE: 7, WAVE: 8, WAVE2: 9, SIGN: 10, MUNCH: 11, MUNCH2: 12 };

// planks with a ramp at each end, on posts; dark in the gap
const BRIDGE = (() => {
  const g = grid(66, 6), [P, H, V] = pen(g);
  for (let y = 1; y < 6; y++) H(26, 39, y, "k");
  for (const [x0, x1] of [[6, 25], [40, 59]]) {
    H(x0, x1, 0, "l"); H(x0, x1, 1, "b");
    for (let x = x0 + 4; x < x1; x += 5) { P(x, 0, "a"); P(x, 1, "a"); }
    for (const x of [x0, x0 + 9, x1 - 1]) { V(x, 2, 5, "a"); V(x + 1, 2, 5, "b"); }
  }
  for (let i = 0; i < 6; i++) for (const x of [i, 65 - i]) { P(x, 5 - i, "l"); if (i) P(x, 6 - i, "b"); }
  return out(g);
})();
const LEAF = [
  ".........a..........",
  "......eeeaeee.......",
  "....eeveeaeevee.....",
  "..eeeevveavveeeee...",
  ".eeveeevvavveeveee..",
  "eeeevveevaveevveeee.",
  "eeeeevvvvavvvveeeeee",
  ".eee.eeeeaeeee.eee..",
];
const ART = {
  goat: { frames: GOATS, pal: GOAT_PAL }, troll: { frames: TROLLS, pal: TROLL_PAL }, bridge: { frames: [BRIDGE], pal: PAL },
  leaf: { frames: [LEAF], pal: { ...PAL, e: "#5c9c3a", v: "#8cc257", a: "#46772f" } }, biscuit: { frames: [BISCUIT], pal: TROLL_PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy", "fog"], band: ["cold", "cool", "mild", "warm"], phase: ["morning", "afternoon"] };
const DECK = 12, HEAD = 27, SPEED = 42; // px above the edge: the planks, the troll's hair

function play(run) {
  let goat, troll, leaf, bit, mid, up = false, signed = false, onHead = false, over = false;
  // to (x, y) in one move; walking: legs going
  const to = (S, a, x, y, ms, walking) => {
    const from = S.at(a, a.x, a.y);
    if (walking) S.pose(a, -1, Math.sign(x - a.x) || a.d);
    a.x = x; a.y = y;
    return S.move(a.el, [from, S.at(a, x, y)], ms);
  };
  // on foot, in short steps so that a turn of the weather is not kept waiting
  const trot = async (S, x, y = goat.y) => {
    const x0 = goat.x, y0 = goat.y, n = Math.max(1, Math.ceil(Math.abs(x - x0) / 30));
    for (let i = 1; i <= n; i++) await S.go(to(S, goat, x0 + ((x - x0) * i) / n, y0 + ((y - y0) * i) / n, (Math.abs(x - x0) / n / SPEED) * 1000, true));
  };
  // the troll goes under and comes up again as frame f
  const duck = async (S, f) => {
    await S.go(to(S, troll, mid, S.y + troll.h, 400));
    S.pose(troll, f);
    await S.go(to(S, troll, mid, S.y - (f === T_.SIGN ? 4 : 0), 450)); // on tiptoe with the sign
  };
  const stand = async (S, a, f, ms, dir) => { S.pose(a, f, dir); await S.go(S.wait(ms)); };
  // the goat goes on once it is over, else back the way it came
  const goHome = async (S) => {
    const e = over || onHead ? S.d : -S.d;
    if (onHead) await $(S.jump(goat, mid + S.d * 36, S.y - DECK, 8, 2, 350));
    const lag = goat.y < S.y;
    if (lag && (goat.x - mid) * e < 54) await $(to(S, goat, mid + e * 54, S.y - DECK, (Math.abs(mid + e * 54 - goat.x) / 120) * 1000, true));
    if (lag) await $(to(S, goat, mid + e * 68, S.y, 180, true));
    await $(S.off(goat, e, 130));
  };
  const hide = async (S) => {
    if (!up) return;
    if (bit) { await $(S.jump(bit, mid, S.y - 7, 24, 0, 400)); bit.el.remove(); } // the biscuit is not left in the air
    if (!signed) S.pose(troll, T_.SINKING); // it looks up: wet?
    if (troll.y > S.y) await $(to(S, troll, mid, S.y, 300));
    leaf.d = troll.d;
    await $(to(S, leaf, mid, S.y - 15, 550));
    S.pose(troll, T_.WONDER); // a hand at each end of it
    await $(S.wait(250));
    await $(Promise.all([to(S, troll, mid, S.y + troll.h, 700), to(S, leaf, mid, S.y + troll.h - 15, 700)]));
  };
  return skit(run, { w: 170, h: 54, max: 330, speed: SPEED, cycle: 360, leave: (S) => Promise.all([goHome(S), hide(S)]) }, async (S) => {
    const sp = sprites(), e = S.d;
    mid = S.X(0.5);
    const bridge = S.add(sp.bridge, "bridge");
    troll = S.add(sp.troll, "troll");
    leaf = S.add(sp.leaf, "leaf");
    // under the planks the troll is seen in the gap only, however wide its arms or its sign
    const den = S.floor.appendChild(document.createElement("div")), poly = [[-99, -99], [99, -99], [99, -13], [14, -13], [14, 99], [-14, 99], [-14, -13], [-99, -13]];
    den.style.cssText = `position:absolute;left:0;top:0;clip-path:polygon(${poly.map(([x, y]) => `${mid + x}px ${S.y + y}px`)})`;
    den.append(troll.el, leaf.el);
    goat = S.add(sp.goat, "goat", { n: 4 });
    S.place(bridge, mid, S.y + bridge.h, 1);
    S.place(troll, mid, S.y + troll.h, -e);
    S.place(leaf, mid, S.y + leaf.h, -e);
    S.pose(troll, T_.DOWN);
    await S.go(to(S, bridge, mid, S.y, 800));
    await trot(S, mid - e * 68);
    await trot(S, mid - e * 54, S.y - DECK);
    await trot(S, mid - e * 39);
    await stand(S, goat, G.STAND, 700);
    up = true;
    await S.go(to(S, troll, mid, S.y, 550));
    await stand(S, troll, T_.DOWN, 300);
    await stand(S, troll, T_.HALF, 180);
    S.pose(troll, T_.FIERCE);
    S.mark(troll, "bang");
    await S.go(S.hold([[troll, [T_.FIERCE, T_.SHAKE]]], 1300, 260));
    S.pose(troll, T_.FIERCE);
    await stand(S, goat, G.PEER, 1100);
    await stand(S, goat, G.STAND, 400);
    if (S.rare) { // this once there is a price
      signed = true;
      await S.go(S.slide(goat, goat.x - e * 5, 150));
      await duck(S, T_.SIGN);
      await S.go(S.wait(1200));
      await stand(S, goat, G.BOW, 600);
      bit = S.add(sp.biscuit, "biscuit");
      const mouth = () => S.y - DECK - 9;
      S.place(bit, goat.x + e * 17, mouth() + 9, 1);
      S.fade(bit, 0, 1, 200);
      S.pose(goat, G.STAND);
      await S.go(to(S, bit, bit.x, mouth(), 250));
      await S.go(S.wait(500));
      await S.go(S.jump(bit, mid, S.y - 7, 24, 0, 600));
      bit.el.remove();
      bit = null;
      await S.go(S.hold([[troll, [T_.MUNCH, T_.MUNCH2]]], 1500, 250));
      await duck(S, T_.FIERCE);
      signed = false;
      await S.go(S.wait(400));
    }
    // a hoof on its head, to try it
    await S.go(to(S, goat, mid - e * 28, goat.y, 250, true));
    for (const [f, ms, dip] of [[G.PAW, 500, 0], [G.TAP, 350, 3], [G.PAW, 300, 0], [G.TAP, 450, 4]]) {
      S.pose(goat, f);
      S.run.fx(troll.el.sq, [{ transform: "translateY(0)" }, { transform: `translateY(${dip}px)` }, { transform: "translateY(0)" }], { duration: ms });
      await S.go(S.wait(ms));
    }
    onHead = true;
    await S.go(S.jump(goat, mid, S.y - HEAD, 12, 2, 380));
    S.pose(goat, G.STAND);
    await S.go(Promise.all([to(S, goat, mid, S.y - HEAD + 3, 200), to(S, troll, mid, S.y + 3, 200)]));
    await S.go(S.wait(800));
    over = true;
    await S.go(Promise.all([S.jump(goat, mid + e * 39, S.y - DECK, 10, 2, 420), to(S, troll, mid, S.y, 300)]));
    onHead = false;
    await stand(S, goat, G.STAND, 500);
    troll.d = e;
    await stand(S, goat, G.STAND, 350, -e); // turns round: thank you
    for (const [f, ms] of [[G.BOW, 800], [G.STAND, 300], [G.BOW, 600], [G.STAND, 300]]) await stand(S, goat, f, ms);
    await stand(S, troll, T_.WONDER, 1200); // was that my head?
    await stand(S, troll, T_.SINKING, 450);
    await stand(S, troll, T_.LOOKUP, 500);
    await S.go(S.hold([[troll, [T_.WAVE, T_.WAVE2]]], 1400, 300));
    await S.go(Promise.all([
      (async () => { await trot(S, mid + e * 54); await trot(S, mid + e * 68, S.y); await S.go(S.off(goat, e)); })(),
      S.hold([[troll, [T_.WAVE, T_.WAVE2]]], 1500, 300),
    ]));
    await stand(S, troll, T_.SMILE, 300);
    up = false;
    await S.go(to(S, troll, mid, S.y + troll.h, 500));
    await S.go(to(S, bridge, mid, S.y + bridge.h, 600));
  });
}

defineSeason({
  id: "gap-troll",
  name: "The troll under the gap",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "mild" },
    actor: { name: "the troll", select: '[data-sf-actor="troll"]' },
  },
  internals: { WHEN, GOATS, G, TROLLS, T_, BRIDGE, LEAF, ART, sprites },
});
