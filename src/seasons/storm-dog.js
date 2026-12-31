// storm-dog: everyday show, in a thunderstorm: a tiny dog barks bravely at the thunder from under a tartan blanket, where a very big shaggy dog is far more frightened
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- the blanket: 40 × 14, facing right, its hem on the bottom row; a tartan painted over a shape
const RUG_PAL = { ...PAL, t: "#c8372d", q: "#8c241f", m: "#2f6b4f", i: "#f2c14e", g: "#94632c", l: "#f0c98f" };
const weave = (x, y) => {
  const v = x % 6 < 2, h = y % 5 < 2;
  return v && h ? "m" : v || h ? "q" : x % 6 === 4 || y % 5 === 3 ? "i" : "t";
};
// spans: per row the [from, to] pairs that are cloth; dy: the weave moves with a lifted blanket
const cloth = (spans, dy = 0) => Array.from({ length: 14 }, (_, y) => {
  const r = Array(40).fill(".");
  for (const [a, b] of spans[y] || []) for (let x = a; x <= b; x++) r[x] = weave(x, y + dy);
  return r.join("");
});
const DOME = [[[12, 27]], [[8, 31]], [[6, 32]], [[5, 33]], [[4, 34]], [[4, 34]], [[4, 34]], [[3, 35]], [[3, 35]], [[3, 35]], [[2, 36]], [[2, 36]], [[2, 36]]];
const HEAP = cloth([[], ...DOME]);
const FACE = ["..kkkkkkk..", ".kbbwwwbbk.", "kbbbwwwbbbk", "kbbwwwwwbbk", "kbbkwwwkbbk", "kbbwwkwwbbk", ".k.wwwww.k."]; // two eyes and a nose under the hem
const PEEK = stamp(HEAP, FACE, 25, 7);
const RISE = cloth([...DOME.slice(0, 6), [[4, 8], [11, 15], [18, 22], [25, 29], [32, 34]]], 1); // up off the ground, the hem in points
const DRAPE = cloth([[], [], [], [[9, 16]], [[6, 16]], [[4, 16]], [[3, 15]], [[2, 11]], [[2, 9]], [[1, 8]], [[1, 7]], [[0, 7]], [[0, 7]], [[0, 8]]]); // slid back onto its back
const PULL = cloth([[], [[12, 27]], [[8, 31]], [[6, 33]], [[5, 34]], [[4, 34]], [[4, 22], [31, 36]], [[3, 17], [33, 36]], [[3, 13]], [[3, 11]], [[2, 10]], [[2, 9]], [[2, 9]], [[2, 10]]]); // a corner drawn forward, down to a small mouth
const FEET = (dx) => [5, 10, 16, 22, 27, 32].reduce((g, x, i) => stamp(g, i % 2 ? ["ww.", "www"] : ["gg..", "llll"], x + (i % 2 ? dx : -dx), 11 + (dx && i % 2 ? 1 : 0)), blank(40, 14));
const GO = (dx) => stamp(FEET(dx), cloth(DOME.slice(1, 12)), 0, 0);
// a black gap under its front, and two wide eyes in there
const GAP = stamp(HEAP, [".kkkkkkkkkkkkkkk.", ...Array(7).fill("k".repeat(17))], 17, 6);
const EYE = [".nnn.", "nnnnn", "nkknn", "nkknn", ".nnn."];
const RUG = [PEEK, HEAP, RISE, DRAPE, PULL, GO(1), GO(-1), stamp(stamp(GAP, EYE, 19, 8), EYE, 26, 8), GAP];
const B = { PEEK: 0, HEAP: 1, RISE: 2, DRAPE: 3, PULL: 4, GO: 5, DARK: 7, BLINK: 8 };

// ---- the big dog: 30 × 13, lying, its face this way with both paws over the eyes; then one paw down and a wide eye
const BIG_PAL = { ...PAL, g: "#b9803f", h: "#94632c", e: "#5a361d", c: "#fbf3e2", l: "#f0c98f" };
const HIDE = [
  "..................gg.ggg.g....", "................ggggggggggg...",
  "...g.g.g.g....eegggggggggggee.", ".g.gggggggg..eeegeeeegeeeegeee",
  ".ggggghggggggeeececececececeee", "gghgggggggghgeeeccccceccccceee",
  "gggggghgggggheeeccccceccccceee", "gghggggggggghgegeccekkkeccegeg",
  "gggggghggggggggegglkkkkklggeg.", "ggghgggghgggghgegglllklllggeg.",
  "gggggggggggggggegglkklkklggeh.", ".hgggghggggghghegglllllllggeh.",
  "..hhhh.hhhhhhhheggg.....gggh..",
];
const PEER = stamp(HIDE, [
  "eeegeeeegkkkkkgee", "eeecececeknnnkgee", "eeeccccceknkknkee", "eeeccccceknkknkee",
  "gegeccekkkknnnkeg", "ggegglkkkkkeeeee.", "hgegglllklececece", "ggegglkklkeccccce",
  "gheggllllleccccce", "hheggg....eeeeee.",
], 13, 3);
const BIG = [HIDE, PEER];
// ---- the small dog: 16 × 11, facing right
const PUP_PAL = { ...PAL, p: "#f28ca0" };
const PUP = [
  ".........bb.....", "........bbbww...", "........bbwkww..",
  "w.......bwwwwwkk", "ww.......wwwwww.", ".ww......rrww...",
  "..wwwwwwwwrr....", "..wbbbwwwwww....", "..wwbwwwwwww....",
  "..ww.w....w.w...", "..w..w....w..w..",
];
const PUP_W1 = fr(PUP, { 9: "..w..w....w..w..", 10: ".w....w..w....w." });
const PUP_W2 = fr(PUP, { 9: "...ww......ww...", 10: "...ww......ww..." });
const WAG = fr(PUP, { 0: "w........bb.....", 1: "w.......bbbww...", 2: "w.......bbwkww..", 3: "ww......bwwwwwkk", 4: ".w.......wwwwww." });
const BRACE = fr(WAG, { 9: ".ww.......w..ww.", 10: "ww........w...ww" });
const BARK = fr(BRACE, { 0: "w............kk.", 1: "w........b..wwk.", 2: "w.......bbwwww..", 3: "ww......bbwkwpp.", 4: ".w......bbwwww.k", 5: ".ww......rrwwwk." });
const LISTEN = fr(PUP, { 0: ".......bb...bb..", 1: ".......bbbwwbb..", 2: "........bwkww...", 3: "w.......wwwwww..", 4: "ww.......wwwwkk." });
const NOD = fr(PUP, { 0: "................", 1: "................", 2: "........bb......", 3: "w......bbbbww...", 4: "ww.....bbwwkww..", 5: ".ww.....rrwwwww.", 6: "..wwwwwwwwrwwwkk" });
const LICK = fr(PUP, { 3: "w.......bwwwwwk.", 4: "ww.......wwwwwpp", 5: ".ww......rrww.pp" });
const SIT = [
  ".........bb.....", "........bbbww...", "........bbwkww..",
  "........bwwwwwkk", ".........wwwwww.", ".........rrww...",
  "......wwwrrw....", "....wwwwwwww....", "...wbbbwww.w....",
  "..wwbbwwww.w....", "wwwwwwwww..ww...",
];
const DOG = [PUP, PUP_W1, PUP_W2, BRACE, BARK, LISTEN, NOD, LICK, SIT, WAG];
const D = { STAND: 0, W1: 1, BRACE: 3, BARK: 4, LISTEN: 5, NOD: 6, LICK: 7, SIT: 8, WAG: 9 };

// ---- the mouse in its nightcap: 20 × 11; walking, or bedded down in a corner of its own
const MOUSE_PAL = { ...RUG_PAL, e: "#a8948a", p: "#f28ca0", u: "#5b8fd6", n: "#ffffff" };
const MOUSE = [
  ".......nn...........", ".......nuuu.........", "..........uuu.......",
  ".........nnnnn......", "........peeeeee.....", "........ppeeeke.....",
  ".......eeeeeeeeep...", "......eeeeeeeee.....", ".....peeeeeeee......",
  "...pp..ee..ee.......", "......pp...pp.......",
];
const MOUSE2 = fr(MOUSE, { 9: "...pp...eeee........", 10: "........pppp........" });
const BED = Array.from({ length: 11 }, (_, y) => Array.from({ length: 20 }, (_, x) =>
  y >= [9, 9, 9, 9, 7, 5, 4, 3, 2, 2, 2, 2, 3, 3, 2, 2, 3, 4, 5, 6][x] && y < 11 ? weave(x, y) : ".").join(""));
const HEAD = [
  "......uu.", "....uuuun", "...uuuunn",
  "..nnnnn..", ".eeeeepp.", ".kkeeepp.",
  "peeeeeee.", "..eeeee..",
];
const SNUG = stamp(BED, HEAD, 0, 1);
const NIGHT = [MOUSE, MOUSE2, SNUG];
const M = { WALK: 0, SNUG: 2 };

const ART = { rug: { frames: RUG, pal: RUG_PAL }, big: { frames: BIG, pal: BIG_PAL }, dog: { frames: DOG, pal: PUP_PAL }, mouse: { frames: NIGHT, pal: MOUSE_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["lightning", "lightning-rainy"] };

const shiver = (S, a, ms) => S.run.fx(a.el.sq, [0, 2, -2, 2, -2, 2, -2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: ms });

// Everybody under the blanket, which gets up on its feet and walks off.
// go: how a step is waited for (S.go, or $ on the way out in a hurry).
async function goHome(S, go, ms) {
  const { rug, big, dog, mouse } = S.u || {};
  if (!rug) return;
  const d = S.d, snug = S.u.snug, out = (a) => a.el.style.opacity !== "0";
  if (out(big)) { // the cloth comes down over it first
    S.pose(rug, B.RISE);
    await go(S.wait(200));
    big.el.style.opacity = "0";
  }
  S.pose(rug, B.HEAP);
  const under = [];
  dog.el.style.zIndex = "";
  if (out(dog)) {
    S.pose(dog, { from: D.W1, n: 2, ms: 140 }, -d);
    under.push(S.slide(dog, rug.x + d * 12, 450));
  }
  if (mouse && !snug && out(mouse)) under.push(S.slide(mouse, rug.x - d * 12, 450), S.fade(mouse, 1, 0, 450));
  await go(Promise.all(under));
  dog.el.style.opacity = "0";
  await go(S.wait(200));
  const x = S.leg.x1 + d * (rug.w / 2 + 4) + (snug ? d * (Math.abs(rug.x - mouse.x) + mouse.w / 2) : 0), dx = x - rug.x;
  const t = ms || (Math.abs(dx) / 60) * 1000;
  S.pose(rug, { from: B.GO, n: 2, ms: 320 }, d);
  await go(Promise.all([S.slide(rug, x, t), ...(snug ? [S.slide(mouse, mouse.x + dx, t)] : [])]));
}

// Once in a while a mouse in a nightcap comes by and is let in as well.
async function letIn(S) {
  const { rug, dog, mouse } = S.u, d = S.d;
  mouse.el.style.opacity = "1";
  S.pose(mouse, { from: M.WALK, n: 2, ms: 220 }, d);
  await S.go(S.slide(mouse, rug.x - d * 48, Math.min(2200, (Math.abs(rug.x - d * 48 - mouse.x) / 80) * 1000)));
  S.pose(mouse, M.WALK, d);
  S.pose(dog, D.LISTEN, -d);
  await S.go(S.wait(700));
  S.pose(dog, D.NOD, -d);
  await S.go(S.wait(600));
  S.pose(dog, D.SIT, d);
  S.pose(mouse, { from: M.WALK, n: 2, ms: 220 }, d);
  await S.go(Promise.all([S.slide(mouse, rug.x - d * 16, 600), S.fade(mouse, 1, 0, 600)]));
  await S.go(S.wait(500));
  shiver(S, rug, 500);
  await S.go(S.wait(500));
  S.pose(mouse, M.SNUG, d);
  S.u.snug = true;
  S.fade(mouse, 0, 1, 300);
  await S.go(S.slide(mouse, rug.x - d * 50, 900, "ease-out")); // out comes a corner, and its new owner
  S.mark(mouse, "zed", { at: -12 });
  await S.go(S.wait(900));
}

function play(run) {
  return skit(run, { w: 170, h: 32, max: 420, speed: 55, leave: (S) => goHome(S, $, 1800) }, async (S) => {
    const d = S.d, art = sprites(), x = S.X(0.5);
    const big = S.add(art.big, "big-dog"), dog = S.add(art.dog, "little-dog", { cycle: 240 });
    const mouse = S.rare ? S.add(art.mouse, "mouse") : null;
    const rug = S.add(art.rug, "blanket");
    for (const a of [big, dog, rug]) { a.el.style.opacity = "0"; S.place(a, x, S.y, d); }
    if (mouse) mouse.el.style.opacity = "0";
    const shake = (a, ms) => { shiver(S, a, ms); return S.go(S.wait(ms)); };
    const dogAs = (f, ms, dir) => { S.pose(dog, f, dir); return S.go(S.wait(ms)); };
    S.u = { big, dog, mouse, rug, snug: false };
    S.pose(rug, B.PEEK, d);
    await S.go(S.fade(rug, 0, 1, 600));
    await S.go(S.wait(1000));
    await shake(rug, 1000);
    // out it comes, plants its feet and tells the sky
    S.pose(rug, B.HEAP, d);
    S.place(dog, x + d * 18, S.y, d);
    S.fade(dog, 0, 1, 250);
    S.pose(dog, { from: D.W1, n: 2, ms: 220 }, d);
    await S.go(S.slide(dog, x + d * 56, 600));
    await dogAs(D.BRACE, 500, d);
    for (let i = 0; i < 2; i++) {
      S.mark(dog, "bang", { at: 10, ms: 700, up: 8 });
      await dogAs(D.BARK, 450);
      await dogAs(D.BRACE, 450);
    }
    await dogAs(D.LISTEN, 1100);
    for (let i = 0; i < 2; i++) {
      await dogAs(D.NOD, 400);
      await dogAs(D.STAND, 300);
    }
    // and back under, all the same
    S.pose(dog, { from: D.W1, n: 2, ms: 140 }, -d);
    await S.go(S.slide(dog, x + d * 24, 350));
    for (let i = 0; i < 4; i++) { S.pose(dog, i % 2 ? D.STAND : D.WAG); await shake(rug, 320); }
    // it backs out, and the blanket rises
    S.pose(dog, { from: D.W1, n: 2, ms: 180 }, -d);
    await S.go(S.slide(dog, x + d * 54, 550));
    S.pose(dog, D.STAND, -d);
    // two wide eyes are in there
    for (const [f, ms] of [[B.DARK, 700], [B.BLINK, 160], [B.DARK, 300], [B.BLINK, 160], [B.DARK, 800]]) {
      S.pose(rug, f, d);
      await shake(rug, ms);
      S.pose(dog, D.LISTEN);
    }
    S.pose(dog, D.STAND, -d);
    big.el.style.opacity = "1";
    S.pose(rug, B.RISE, d);
    await shake(big, 800);
    S.pose(rug, B.DRAPE);
    await shake(big, 800);
    await shake(big, 900);
    // a lick on the paw, and an eye looks out
    S.pose(dog, { from: D.W1, n: 2, ms: 220 }, -d);
    await S.go(S.slide(dog, x + d * 42, 350));
    for (let i = 0; i < 2; i++) {
      await dogAs(D.LICK, 380);
      await dogAs(D.STAND, 260);
    }
    S.pose(big, 1);
    await S.go(S.slide(dog, x + d * 47, 500));
    S.mark(big, "heart", { at: 14, up: 6, ms: 900 });
    await S.go(S.wait(800));
    // the blanket goes back over
    S.pose(rug, B.PULL);
    dog.el.style.zIndex = "1"; // from here in front
    await dogAs(D.BRACE, 500);
    S.pose(dog, { from: D.W1, n: 2, ms: 260 }, -d);
    await S.go(S.slide(dog, x + d * 52, 400));
    S.pose(rug, B.HEAP);
    big.el.style.opacity = "0";
    S.pose(dog, D.STAND);
    await shake(rug, 400);
    await dogAs(D.SIT, 1300, d); // on guard
    if (S.rare) await letIn(S);
    await dogAs(D.STAND, 300, -d);
    await goHome(S, S.go);
  });
}

defineSeason({
  id: "storm-dog",
  name: "The brave little dog",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "lightning", phase: "afternoon", band: "mild" },
    actor: { name: "the blanket", select: '[data-sf-actor="blanket"]' },
  },
  internals: { WHEN, RUG, B, BIG, DOG, D, NIGHT, M, ART, sprites },
});
