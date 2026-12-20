// vatertag-de: Vatertag, the handcart outing on Ascension Day in Germany
//
// One day, always a Thursday, and a day trip that runs forwards: in the
// small hours the loaded cart stands packed under its cover by the door
// and one adult checks it by lantern light; at dawn the cart is loaded
// at the door and the group sets out; in the morning they walk the paths
// pulling the Bollerwagen, the picnic heaped above its rim, one walker
// with a walking stick; in the afternoon the cart halts beside the
// checked cloth, everybody sits or stands beside it and bread is handed
// round, then they pack up and walk on; at dusk they walk home with a
// lantern; in the evening the cart is pushed to the door and unloaded,
// the boots set beside it. A horse-drawn carriage passes in the morning
// or afternoon as its own small scene. Rain puts the tarpaulin over the
// load and umbrellas up; a storm shelters the group heads-down and
// hurries on; heat turns the picnic into a rest in a tree's shade; fog
// closes the group up; snow lies on heads while the cart is pulled
// through it. The hour beats and the picnic's contents are the show's
// own; the outing itself is the custom.

// ---- art
const VT_PAL = {
  ...PAL,
  ...DOOR_PAL.portaVerde,
  X: "#9a5a3c", x: "#7c452a", h: "#f2ead8", H: "#cbbfa5", t: "#8d969e",
  c: "#c98a4b", C: "#64b04e", m: "#6b4a2a", P: "#b9c4b2", p: "#8fa08a",
};
const blanks = (w, n) => Array(n).fill(".".repeat(w));

// The adults (14 × 20, facing right): H hair or cap, J jacket, T the lower
// half (trousers, or a skirt for the two women). Frames: 0–3 walk, 4 jump,
// 5 slip, 6 stand, 7 look up (a hand raised to the brow), 8 sit, 9 sit
// holding bread, 10 sit reaching, 11 stand holding bread, 12 duck
// (heads-down shelter), 13 reach out.
const HEADS = {
  short: [".....HHHH.....", "....HHHHHH....", "....HHssss....", "....Hssssss...", "....ssssks....", "....sssssss...", ".....ssss....."],
  bun: ["...HHH........", "...HHHHHHH....", "...HHssssss...", "...HHsssskss..", "...HHsssssss..", "...HHssssss...", "....ssssss...."],
  long: [".....HHHH.....", "....HHHHHH....", "...HHssssss...", "...HHssssks...", "...HHssssss...", "...HHssss.....", "....ssss......"],
  cap: [".....HHHH.....", "....HHHHHH....", "....HHHHHHHH..", "....sssssss...", "....ssssks....", "....sssssss...", ".....ssss....."],
};
const TORSO = {
  hang: ["...JJJJJJ.....", "..JJJJJJJJ....", "..JJJJJJJJ.s..", "..JJJJJJJJ.s..", "..JJJJJJJ..s..", "...JJJJJJ....."],
  swingA: ["...JJJJJJ.....", "..JJJJJJJJ....", "..JJJJJJJJ..s.", "..JJJJJJJJ....", "..JJJJJJJJ....", "...JJJJJJ....."],
  swingB: ["...JJJJJJ.....", "..JJJJJJJJ....", "..JJJJJJJJ....", "..JJJJJJJ.s...", "..JJJJJJJ..s..", "...JJJJJJ....."],
  back: ["...JJJJJJ.....", ".s.JJJJJJ.....", ".ssJJJJJJ.....", ".ssJJJJJJ.....", "..sJJJJJ......", "...JJJJJJ....."],
  out: ["...JJJJJJ.....", "..JJJJJJJJ....", "..JJJJJJJsss..", "..JJJJJJJJ....", "..JJJJJJJJ....", "...JJJJJJ....."],
  up: ["...JJJJJJ..s..", "..JJJJJJJJ.s..", "..JJJJJJJJ....", "..JJJJJJJJ....", "..JJJJJJJJ....", "...JJJJJJ....."],
  hold: ["...JJJJJJ.....", "..JJJJJJJJ....", "..JJJJJJJcc...", "..JJJJJJJc.s..", "..JJJJJJJJ....", "...JJJJJJ....."],
};
const SIT_TORSO = ["...JJJJJJ.....", "..JJJJJJJJ....", "..JJJJJJJJ.s..", "..JJJJJJJJ.s..", "...JJJJJJ....."];
const LEGS = {
  stand: ["....TTTTTT....", "....TT..TT....", "....TT..TT....", "....TT..TT....", "....TT..TT....", "...kkk..kkk...", "...kkk.kkk...."],
  pass: ["....TTTTTT....", "....TT..TT....", "....TT..TT....", "...TT....TT...", "...TT....TT...", "...kkk...kkk..", "...kkk...kkk.."],
  stride: ["....TTTTTT....", "...TT....TT...", "..TT......TT..", "..TT......TT..", ".TT........TT.", ".kk.........kk", "kk..........kk"],
  tuck: ["....TTTTTT....", "...TT....TT...", "...kk....kk...", "..............", "..............", "..............", ".............."],
  splay: ["....TTTTTT....", "...TT....TT...", "..TT......TT..", ".TT........TT.", "TT..........TT", "kk..........kk", "k............k"],
};
const SKIRT = ["...TTTTTTT....", "..TTTTTTTTT...", "..TTTTTTTTT..."];
const skirtOf = (rows) => (rows === LEGS.tuck
  ? [...SKIRT, "...ss....ss...", "..............", "..............", ".............."]
  : [...SKIRT, ...rows.slice(3).map((r) => r.replace(/T/g, "s"))]);
const SIT_LEGS = ["....TTTTTTTTkk", "....TTTTTTTTkk"];
function adultFrames(o) {
  const head = HEADS[o.head], legs = (p) => (o.skirt ? skirtOf(LEGS[p]) : LEGS[p]);
  const walkA = o.back ? TORSO.back : TORSO.swingA, walkB = o.back ? TORSO.back : TORSO.swingB;
  const stnd = o.back ? TORSO.back : TORSO.hang;
  const lookHead = fr(head, { 3: head[4], 4: head[3] });
  const sitHead = [...blanks(14, 6), ...head];
  const frames = [
    [...head, ...walkA, ...legs("stand")], [...head, ...walkB, ...legs("stride")],
    [...head, ...walkA, ...legs("stand")], [...head, ...walkB, ...legs("pass")],
    [...head, ...TORSO.up, ...legs("tuck")],
    [...head, ...TORSO.out, ...legs("splay")],
    [...head, ...stnd, ...legs("stand")],
    [...lookHead, ...TORSO.up, ...legs("stand")],
    [...sitHead, ...SIT_TORSO, ...SIT_LEGS],
    [...sitHead, ...fr(SIT_TORSO, { 2: "..JJJJJJJcc...", 3: "..JJJJJJJJ...." }), ...SIT_LEGS],
    [...sitHead, ...fr(SIT_TORSO, { 2: "..JJJJJJJsss.." }), ...SIT_LEGS],
    [...head, ...TORSO.hold, ...legs("stand")],
    [...blanks(14, 2), ...head.slice(2), ...fr(TORSO.hang, { 0: "...JJJJJJ..s.." }), ...legs("stand")],
    [...head, ...TORSO.out, ...legs("stand")],
  ];
  return tint(frames, o.tint);
}
// The four adults: the puller (short dark hair, rust jacket, arms back to
// the drawbar), the sticker (a bun, blue jacket, red skirt), walker B
// (long black hair, green jacket, dark skirt), walker C (a blue cap,
// yellow jacket, blue trousers). No two share face and coat.
const PEOPLE = {
  puller: { head: "short", skirt: false, back: true, tint: { H: "a", J: "r", T: "a" } },
  sticker: { head: "bun", skirt: true, back: false, tint: { H: "b", J: "u", T: "r" } },
  walkerB: { head: "long", skirt: true, back: false, tint: { H: "k", J: "e", T: "a" } },
  walkerC: { head: "cap", skirt: false, back: false, tint: { H: "u", J: "y", T: "u" } },
};
const PULLER = adultFrames(PEOPLE.puller);
const STICKER = adultFrames(PEOPLE.sticker);
const WALKER_B = adultFrames(PEOPLE.walkerB);
const WALKER_C = adultFrames(PEOPLE.walkerC);
// The child (12 × 16): a red bobble hat, a yellow jacket, blue trousers.
// Frames: 0–3 walk (skipping), 4 jump, 5 slip, 6 stand, 7 sit, 8 sit
// reaching, 9 sit holding bread, 10 stand holding bread.
const K_HEAD = [".....n......", "....rrrr....", "...rrrrrr...", "...ssssss...", "...ssssks...", "...sssssss..", "....ssss...."];
const K_TORSO = ["...yyyyyy...", "..lyyyyyyy..", "..lyyyyyly..", "..lyyyyyys.."];
const K_LEGS = {
  stand: ["...uuuuuu...", "...uu..uu...", "...uu..uu...", "...kk..kkk..", "...kkk.kkk.."],
  skipA: ["...uuuuuu...", "...uu...uu..", "...uu...kk..", "...kk.......", "...kkk......"],
  skipB: ["..uuuuuuu...", "..uu...uu...", "..kk...uu...", ".......kkk..", ".......kkk.."],
  tuck: ["...uuuuuu...", "..uu....uu..", "..kk....kk..", "............", "............"],
  splay: ["...uuuuuu...", "..uu....uu..", ".uu......uu.", "kk........kk", "k..........k"],
};
const K_SIT_TORSO = ["...yyyyyy...", "..lyyyyyys..", "...yyyyyy..."];
const K_SIT_LEGS = ["...uuuuuukk.", "...uuuuuukk."];
const CHILD = [
  [...K_HEAD, ...K_TORSO, ...K_LEGS.stand], [...K_HEAD, ...K_TORSO, ...K_LEGS.skipA],
  [...K_HEAD, ...K_TORSO, ...K_LEGS.stand], [...K_HEAD, ...K_TORSO, ...K_LEGS.skipB],
  [...K_HEAD, ...K_TORSO, ...K_LEGS.tuck],
  [...K_HEAD, ...fr(K_TORSO, { 1: "slyyyyyyys.." }), ...K_LEGS.splay],
  [...K_HEAD, ...K_TORSO, ...K_LEGS.stand],
  [...blanks(12, 4), ...K_HEAD, ...K_SIT_TORSO, ...K_SIT_LEGS],
  [...blanks(12, 4), ...K_HEAD, ...fr(K_SIT_TORSO, { 1: "..lyyyyyssss" }), ...K_SIT_LEGS],
  [...blanks(12, 4), ...K_HEAD, ...fr(K_SIT_TORSO, { 1: "..lyyyyycc.." }), ...K_SIT_LEGS],
  [...K_HEAD, ...fr(K_TORSO, { 2: "..lyyyyycc.." }), ...K_LEGS.stand],
];

// The Bollerwagen (36 × 14, facing right, the drawbar to the right): a low
// slatted box, two big spoked near wheels and two smaller far wheels
// showing beneath it, the drawbar running up-forward to its tip at
// (35, 4). Frames 0–3 turn the wheels (45° a frame), frame 4 stands.
// Variants: the picnic heaped over the rim (basket, loaf, checked cloth,
// capped thermos), the tarpaulin over the load (a corner flap hanging, or
// streaming in wind), and the tarpaulin with mud flecks at the wheels.
function wheelOn(g, cx, cy, r, rot, tyre, spoke, hub) {
  for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
    if (Math.abs(Math.hypot(dx, dy) - r) < 0.62) px(g, cx + dx, cy + dy, tyre);
  }
  for (let k = 0; k < 4; k++) {
    const a = rot * Math.PI / 4 + k * Math.PI / 2;
    for (let t = 1; t < r; t++) px(g, cx + Math.round(Math.cos(a) * t), cy + Math.round(Math.sin(a) * t), spoke);
  }
  px(g, cx, cy, hub);
}
function cartFrame(rot, o = {}) {
  const g = grid(36, 14), [P, H] = pen(g);
  wheelOn(g, 9, 8, 3, rot, "a", "k", "a");
  wheelOn(g, 23, 8, 3, rot, "a", "k", "a");
  wheelOn(g, 7, 9, 4, rot, "k", "l", "w");
  wheelOn(g, 22, 9, 4, rot, "k", "l", "w");
  if (!o.tarp) {
    // the picnic load, heaped above the rim (rim row 5)
    P(6, 2, "l"); H(7, 9, 1, "l"); P(10, 2, "l"); // basket handle arch
    H(5, 12, 2, "w"); H(5, 12, 3, "l"); P(7, 3, "b"); P(10, 3, "b"); H(5, 12, 4, "b");
    H(14, 17, 1, "c"); H(13, 18, 2, "c"); P(15, 2, "w"); P(17, 2, "w"); H(13, 18, 3, "d");
    P(25, 0, "k"); P(25, 1, "k"); H(24, 26, 2, "g"); P(24, 3, "g"); P(25, 3, "w"); P(26, 3, "g"); H(24, 26, 4, "g");
  }
  // the slatted box: oak rim and foot, pale gaps between the slats
  H(3, 26, 5, "B"); H(3, 26, 9, "B");
  for (let y = 6; y <= 8; y++) for (let x = 4; x <= 25; x++) P(x, y, x % 3 === 0 ? "D" : x % 3 === 1 ? "b" : "B");
  for (let y = 5; y <= 9; y++) { P(3, y, "a"); P(26, y, "a"); }
  if (!o.tarp) {
    // the checked cloth corner draped over the front of the rim
    for (let y = 3; y <= 6; y++) for (let x = 19; x <= 23; x++) if (y < 5 || x >= 20) P(x, y, (x + y) % 2 ? "r" : "w");
  } else {
    // the tarpaulin: a pale dome tied at the rim corners
    H(9, 20, 1, "P"); H(6, 23, 2, "P"); H(4, 25, 3, "P"); H(4, 25, 4, "p");
    P(8, 2, "p"); P(14, 3, "p"); P(20, 2, "p"); P(22, 3, "p");
    H(3, 26, 5, "p"); P(3, 5, "k"); P(26, 5, "k");
    if (o.tarp === 2) { H(0, 3, 4, "P"); H(0, 2, 5, "p"); P(25, 6, "p"); P(26, 6, "p"); P(26, 7, "p"); }
    else { P(3, 6, "p"); P(4, 6, "p"); P(3, 7, "p"); P(25, 6, "p"); P(26, 6, "p"); P(26, 7, "p"); }
  }
  line(g, 26, 7, 35, 4, "b");
  P(35, 4, "k"); P(34, 5, "b");
  if (o.mud) [[4, 12], [8, 12], [20, 12], [25, 12], [3, 13], [17, 13], [6, 13], [24, 13]].forEach(([x, y]) => P(x, y, "m"));
  return out(g);
}
const cartSet = (o) => [0, 1, 2, 3, 0].map((r) => cartFrame(r, o));
const CART = cartSet({});
const CART_TARP = cartSet({ tarp: 1 });
const CART_WIND = cartSet({ tarp: 2 });
const CART_RAIN = cartSet({ tarp: 1, mud: true });
// Where the puller's back hands meet the drawbar tip, in px from each
// actor's centre (the cart 45 px behind the puller, at his feet height).
const CART_D = 45, CART_EXT = 75;

// The carriage (62 × 24, facing right): one horse with gaiting legs ahead
// of a plain open wagon on two large spoked wheels, a seated driver with
// reins and two passengers on the benches; frames 0–3 turn the wheels
// and step the horse.
function carriageFrame(f) {
  const g = grid(62, 24), [P, H] = pen(g);
  // the horse: far legs first (darker), then the body, neck and head
  const legTo = (x0, x1, y1, ch) => { line(g, x0, 13, x1, y1, ch); P(x1, y1, "k"); };
  if (f % 2) { legTo(15, 13, 21, "a"); legTo(6, 8, 22, "a"); } else { legTo(15, 17, 22, "a"); legTo(6, 4, 21, "a"); }
  H(4, 16, 9, "b"); H(3, 17, 10, "b"); H(3, 17, 11, "b"); H(3, 17, 12, "b"); H(4, 16, 13, "l");
  line(g, 16, 10, 20, 4, "b"); line(g, 17, 11, 21, 5, "b");
  line(g, 15, 9, 19, 3, "k"); P(19, 3, "k"); P(20, 2, "k");
  H(21, 24, 3, "b"); P(24, 4, "b"); P(22, 4, "k"); H(23, 24, 5, "l"); P(20, 6, "b");
  line(g, 3, 9, 1, 14, "k"); line(g, 2, 10, 1, 15, "k");
  if (f % 2) { legTo(16, 18, 22, "b"); legTo(5, 3, 21, "b"); } else { legTo(16, 14, 21, "b"); legTo(5, 7, 22, "b"); }
  // shafts and reins
  line(g, 17, 12, 27, 13, "k"); line(g, 17, 14, 27, 15, "k");
  // the wagon: benches over a slatted panel, two large wheels
  H(43, 52, 9, "a"); H(28, 40, 10, "a");
  wheelOn(g, 33, 18, 5, f, "k", "l", "w");
  wheelOn(g, 48, 18, 5, f, "k", "l", "w");
  H(27, 53, 11, "B");
  for (let y = 12; y <= 16; y++) for (let x = 28; x <= 52; x++) P(x, y, x % 3 === 0 ? "D" : x % 3 === 1 ? "b" : "B");
  H(27, 53, 17, "B");
  P(26, 9, "k"); P(26, 10, "y"); P(26, 11, "y"); // the rear lamp
  // two passengers seated on the front bench, the driver ahead of them
  H(31, 34, 5, "b"); P(31, 6, "b"); H(32, 34, 6, "s"); P(34, 6, "k"); H(32, 34, 7, "s");
  H(31, 34, 8, "r"); H(31, 34, 9, "r"); H(31, 34, 10, "r");
  H(37, 40, 5, "k"); H(37, 40, 6, "s"); P(39, 6, "k"); H(37, 40, 7, "s");
  H(37, 40, 8, "u"); H(37, 40, 9, "u"); H(37, 40, 10, "u");
  H(45, 49, 3, "k"); H(45, 50, 4, "k"); H(45, 49, 5, "s"); P(48, 5, "k"); H(45, 49, 6, "s");
  H(44, 49, 7, "u"); H(44, 49, 8, "u"); H(44, 49, 9, "u"); H(44, 49, 10, "u");
  line(g, 47, 11, 52, 13, "a");
  line(g, 48, 8, 23, 6, "k");
  return out(g);
}
const CARRIAGE = [0, 1, 2, 3].map(carriageFrame);

// Small pictures: the checked picnic cloth (26 × 9: 0 spread with a basket,
// a loaf and a capped thermos on it, 1 folded on its basket), a loaf to
// hand on (7 × 3), a walking stick (3 × 14), a lantern (7 × 10), boots by
// the door (9 × 6: 0 bare place, 1 the pair), the house front (the doors
// helper's frames), the roadside tree (30 × 44: crown over a trunk,
// frame 1 snow-laden).
const ckRow = (ph) => Array.from({ length: 26 }, (_, x) => ((x + ph) % 2 ? "r" : "w")).join("");
const CLOTH = [
  ["l....k....................", ".l..ggg...................",
   ".w..ggg..ccc...kk.........", ".lblbb....ccccc.gg........",
   "..bbbb......ccc..gg.......", ".bbbb.......ccc..gg.......", ckRow(0), ckRow(1), ckRow(0)],
  ["..rnrn....................", "..nrnr....................",
   ".llllll.wnwnwn............", ".lblblb.nwnwnw............",
   ".llllll.wnwnwn............", ".lblblb.wnwnwn............",
   ".llllll...................", ".lblblb...................", ".llllll..................."],
];
const LOAF = ["..cwc..", ".ccccc.", "ccccccc"];
const STICK = ["bbb", "bbb", ".bb", ".bb", ".b.", ".b.", ".b.", ".b.", ".b.", ".b.", ".b.", ".b.", ".ll", ".ll"];
const LANTERN = ["..kk...", ".k..k..", "k....k.", ".k..k..", "..kk...", ".kyyk..", ".kyyk..", ".kbbk..", "..kk...", ".kkkk.."];
const BOOTS = [Array(6).fill("........."), ["kk..kkk..", "kk..kkk..", "kk..kkk..", "kkk.kkkk.", "kkkkkkkkk", "kkkkkkkkk"]];
const HOUSE = [0, 1, 2, 3, 4].map((f) => houseFront(f));
function treeFrame(snow) {
  const g = grid(30, 44), [P, H, V] = pen(g);
  for (let y = 0; y <= 21; y++) for (let x = 0; x < 30; x++) {
    const dx = (x - 14.5) / 14.5, dy = (y - 10.5) / 11;
    if (dx * dx + dy * dy <= 1) P(x, y, dx + dy > 0.55 || (x * x + y * 5) % 17 === 0 ? "D" : "C");
  }
  for (let x = 13; x <= 16; x++) V(x, 20, 43, x === 16 ? "a" : "t");
  H(11, 18, 43, "t"); P(12, 42, "t"); P(17, 42, "a");
  if (snow) for (let x = 0; x < 30; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < 12) { P(x, y, "n"); if (y < 6) P(x, y + 1, "n"); } }
  return out(g);
}
const TREE = [treeFrame(false), treeFrame(true)];

const snowOf = (frames) => snowTop(frames, { rel: true });
const shadesOf = (frames) => shadesOn(frames, shadesAt([7, 12], true));
const over = (frames) => ({ frames, ring: false, pal: VT_PAL });
const ART = {
  puller: { frames: PULLER, pal: VT_PAL }, sticker: { frames: STICKER, pal: VT_PAL },
  walkerB: { frames: WALKER_B, pal: VT_PAL }, walkerC: { frames: WALKER_C, pal: VT_PAL },
  child: { frames: CHILD, pal: VT_PAL },
  pullerSnow: over(snowOf(PULLER)), stickerSnow: over(snowOf(STICKER)),
  walkerBSnow: over(snowOf(WALKER_B)), walkerCSnow: over(snowOf(WALKER_C)), childSnow: over(snowOf(CHILD)),
  pullerShades: over(shadesOf(PULLER)), stickerShades: over(shadesOf(STICKER)),
  walkerBShades: over(shadesOf(WALKER_B)), walkerCShades: over(shadesOf(WALKER_C)), childShades: over(shadesOf(CHILD)),
  cart: { frames: CART, pal: { ...VT_PAL, D: "#dcbc8a", B: "#8a5a34" } },
  cartTarp: { frames: CART_TARP, pal: { ...VT_PAL, D: "#dcbc8a", B: "#8a5a34" } },
  cartWind: { frames: CART_WIND, pal: { ...VT_PAL, D: "#dcbc8a", B: "#8a5a34" } },
  cartRain: { frames: CART_RAIN, pal: { ...VT_PAL, D: "#dcbc8a", B: "#8a5a34" } },
  carriage: { frames: CARRIAGE, pal: { ...VT_PAL, D: "#dcbc8a", B: "#8a5a34" } },
  house: { frames: HOUSE, pal: VT_PAL },
  tree: { frames: TREE, pal: VT_PAL },
  cloth: { frames: CLOTH, pal: VT_PAL },
  loaf: { frames: [LOAF], pal: VT_PAL },
  stick: { frames: [STICK], pal: VT_PAL },
  lantern: { frames: [LANTERN], pal: VT_PAL },
  boots: { frames: BOOTS, pal: VT_PAL },
};
const sprites = lazyArt(ART);
// Frame numbers of the people (the child shares walk, jump, slip, stand).
const FR = { jump: 4, slip: 5, stand: 6, look: 7, sit: 8, sitHold: 9, sitReach: 10, standHold: 11, duck: 12, reach: 13 };
const FR_K = { jump: 4, slip: 5, stand: 6, sit: 7, sitReach: 8, sitHold: 9, standHold: 10 };

// ---- the story's choices (pure; unit-tested)
// Cells 0–5: the small hours, dawn, morning, afternoon, dusk, the evening.
// Sequences rotate by step within a cell: step 0 is always the cell's
// heart beat (check the packed cart, load and set out, pull, picnic,
// pull home, unload), step 1 a walking variant (a stick beat, or walking
// on after the picnic), step 2 the carriage in the morning or afternoon
// and a walking variant elsewhere. The carriage never opens a window,
// never shares a sequence with the cart, and stays away in a storm and
// in exceptional weather, when at least two people are out with the cart.
const SCENES = ["check", "load", "pull", "picnic", "carriage", "home"];
const ADULTS = ["puller", "sticker", "walkerB", "walkerC"];
const DRY = ["clear", "partly", "cloudy", "fog"];
function planFor(ctx, s = {}) {
  ctx = ctx || {};
  if (typeof s === "number") s = { step: s };
  if (!s || typeof s !== "object") s = {};
  const step = Math.max(0, Math.floor(+s.step || 0)), c = cell(ctx);
  const fam = ctx.family || "clear", band = ctx.band || "mild", exc = fam === "exceptional";
  const carriageOk = (c === 2 || c === 3) && fam !== "storm" && !exc;
  let scene;
  if (c === 0) scene = "check";
  else if (c === 1) scene = step % 3 === 0 ? "load" : "pull";
  else if (c === 2) scene = step % 3 === 2 && carriageOk ? "carriage" : "pull";
  else if (c === 3) scene = step % 3 === 2 && carriageOk ? "carriage" : step % 3 === 0 && !exc ? "picnic" : "pull";
  else if (c === 4) scene = "pull";
  else scene = "home";
  const shade = scene === "picnic" && band === "hot" && DRY.includes(fam);
  const cloth = scene === "picnic" && !shade && !["rain", "snow", "storm"].includes(fam) && !exc;
  const cast = scene === "carriage" ? []
    : scene === "check" ? ["puller"]
    : exc ? ["puller", "sticker"]
    : scene === "home" ? ["puller", "sticker"]
    : scene === "load" ? ["puller", "sticker", "walkerB"]
    : [...ADULTS, "child"];
  return {
    scene, step, cell: c, fam, band, cast,
    tarp: scene === "check" || fam === "rain" || fam === "storm",
    cloth, shade,
    shelter: fam === "storm" && (scene === "pull" || scene === "picnic"),
    stick: scene === "pull" && step % 3 === 1 && fam !== "storm" && !exc,
    sky: skyLook(ctx, { grey: true }),
    gap: fam === "fog" ? 20 : fam === "storm" ? 24 : 26,
    speedK: (fam === "rain" || fam === "snow" ? 0.8 : 1) * (band === "hot" ? 0.85 : 1) * (exc ? 0.55 : 1),
    lantern: c === 0 || c === 4 || c === 5 || fam === "fog" || lampsLit(ctx),
    slip: band === "freezing" && fam !== "snow",
  };
}
// The scenes a cell plays across its sequences (the about file's lists).
function sceneOf(ctx) {
  const c = cell(ctx || {});
  return [["check"], ["load", "pull"], ["pull", "carriage"], ["picnic", "carriage"], ["pull"], ["home"]][c];
}
// On a narrow card (one column, one row, no cards) the followers are left
// out first: the puller, the cart and the sticker stay.
function castOf(P, narrow) {
  if (!narrow) return P.cast.slice();
  return P.scene === "check" ? ["puller"] : P.cast.slice(0, 2);
}
// How far behind the puller each member walks: the cart fills the first
// 104 px (its box plus the drop-in timing), then the followers at the
// scene's gap.
function backoffOf(kind, gap = 26) {
  const i = ["puller", "sticker", "walkerB", "walkerC", "child"].indexOf(kind);
  return i <= 0 ? 0 : i === 1 ? 104 : 104 + (gap + 8) * (i - 1);
}
// Where n people sit or stand beside a decoration box on a card: nobody
// on the box (14 px clear of its edges, centres 26 px apart) and nobody
// off the card. The puller takes the outermost place on a side where
// the halted cart behind him (away from the box) still fits on the
// card, the back side in the walking direction first; the rest fill in
// towards the box and out from the other side. Facing is towards the
// box, so two people across it face each other. → { spots, pullerSide }
// (spots in cast order; empty when even the puller has no cart room).
function spotsAround(box, card, d, n) {
  const lo = card.l + 26, hi = card.r - 26;
  const slots = (side) => {
    const out = [];
    if (side < 0) for (let x = box.x - 14; x >= lo; x -= 26) out.push(x);
    else for (let x = box.x + box.w + 14; x <= hi; x += 26) out.push(x);
    return out;
  };
  const cartFit = (x, side) => (side < 0 ? x - CART_EXT >= card.l : x + CART_EXT <= card.r);
  const back = d > 0 ? -1 : 1;
  let side = 0;
  for (const s of [back, -back]) if (slots(s).some((x) => cartFit(x, s))) { side = s; break; }
  if (!side || n <= 0) return { spots: [], pullerSide: 0 };
  const mine = slots(side).filter((x) => cartFit(x, side));
  const other = slots(-side);
  const pullerX = mine[mine.length - 1];
  const rest = [], queues = [mine.slice(0, -1).reverse(), other.slice()];
  for (let turn = 0; rest.length + 1 < n && (queues[0].length || queues[1].length); turn++) {
    const q = queues[turn % 2];
    if (q.length) rest.push(q.shift());
  }
  const cx = box.x + box.w / 2;
  return { spots: [pullerX, ...rest].map((x) => ({ x, dir: x < cx ? 1 : -1, side: x < box.x ? -1 : 1 })), pullerSide: side };
}
// A stop on leg j with room behind it on the route for `need` px of
// trail; else the earliest later place that has it. → { leg, x }
function stopAtTrail(legs, j, need, f = 0.5) {
  const len = (L) => Math.abs(L.x1 - L.x0);
  let before = legs.slice(0, j).reduce((t, L) => t + len(L), 0);
  for (let g = j; g < legs.length; g++) {
    const L = legs[g], d = legDir(L), want = Math.max(len(L) * (g === j ? f : 0.5), need - before);
    if (want <= len(L) - 20) return { leg: g, x: L.x0 + d * want };
    before += len(L);
  }
  const L = legs[j];
  return { leg: j, x: L.x0 + (L.x1 - L.x0) * f };
}
const roomOf = (look) => (look.acc === "umbrella" ? 58 : 46);

// ---- the people and the cart
const ACTOR = { puller: "puller", sticker: "sticker", walkerB: "walkerB", walkerC: "walkerC", child: "child" };
const UMB = { puller: [8, -12], sticker: [8, -12], walkerB: [8, -12], walkerC: [8, -12], child: [6, -10] };
function mk(X, kind) {
  const { C, S, look } = X;
  const a = C.actor(S[kind], ACTOR[kind], {
    dress: (el) => LOOKS.dress(X.run, el, look, {
      umbrella: UMB[kind],
      strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] },
      glow: 85, mouth: [4, 12],
    }),
  });
  a.kind = kind;
  return a;
}
function cartVariant(X) {
  const { P, ctx } = X;
  if (ctx.family === "rain") return "cartRain";
  if (!P.tarp) return "cart";
  return windOf(ctx) >= 2 ? "cartWind" : "cartTarp";
}
// The cart follows the puller: its centre CART_D px behind him at his
// feet, the drawbar tip at his back hands whatever way he faces, wheels
// turning with the distance rolled and still when he stops.
function cartFollow(X, puller, cart) {
  let dist = 0, lastX = null, frame = 4, movedAt = 0;
  follow(X.run, puller.el, (pos) => {
    if (!pos) return;
    const d = pos.d || 1;
    X.C.place(cart, pos.x - d * CART_D, pos.y, d);
    const op = +getComputedStyle(puller.el).opacity;
    cart.el.style.opacity = String(Math.min(1, Math.max(0, op)));
    if (lastX != null && Math.abs(pos.x - lastX) > 0.5) { dist += Math.abs(pos.x - lastX); movedAt = performance.now(); }
    lastX = pos.x;
    const f = performance.now() - movedAt > 220 ? 4 : Math.floor(dist / 7) % 4;
    if (f !== frame && op > 0.5) { frame = f; X.C.pose(cart, f, d); }
  }, 80);
}
function withCart(X, kinds, fn) {
  const { C, run } = X;
  const M = kinds.map((kind) => ({ a: mk(X, kind), kind }));
  const puller = M.find((m) => m.kind === "puller");
  const cart = C.actor(X.S[cartVariant(X)], "cart");
  cart.kind = "cart";
  const Y = { ...X, C, M, puller: puller.a, cart };
  Object.assign(X, { M, puller: puller.a, cart });
  cartFollow({ ...X, C }, puller.a, cart);
  if (X.P.lantern && puller) wearFrame(puller.a.el, X.S.lantern, 0, 20, "lantern");
  return fn(Y);
}
const castScene = (X, legs, fn) => castPass(X.run, {
  side: X.side, legs, speed: X.speed, cycle: X.cycle, stand: FR.stand,
  halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)),
}, (C) => fn({ ...X, C }));

// ---- scenery for the window: the house front with its door, the
// roadside tree, the boots by the door step (made once, kept all window)
function doorCx(X) {
  const s = X.st.doorSpot, b = firstBox(X.st.house);
  if (s && s.cx != null) return s.cx;
  if (b) return b.x + b.w / 2;
  const c = DECOR.forDecor(X.run.owner).find((k) => k.el === X.st.doorEl);
  return c ? c.l + c.width / 2 : innerWidth / 2;
}
function scenery(X) {
  const { run, st, S, ctx } = X;
  const cards = DECOR.forPass(run.owner), any = cards.length ? cards : DECOR.forDecor(run.owner);
  if (!propLive(st.house) && any.length) {
    const c = (st.doorEl && any.find((k) => k.el === st.doorEl)) || pickCard(any, 70, { room: 56, tall: 56, own: ownCard(run) });
    if (c) {
      st.doorEl = c.el;
      const spot = { el: c.el, frac: 0.5, frame: 0 };
      st.house = cardSpots(run, "vt-house", [spot], { h: S.house.h, sink: 2, sprite: () => S.house });
      st.doorSpot = spot;
    }
  }
  if (!propLive(st.tree) && any.length) {
    const c = (st.treeEl && any.find((k) => k.el === st.treeEl)) || pickCard(any, 70, { room: 96, tall: 96, own: ownCard(run), avoid: st.doorEl ? [st.doorEl] : [] });
    if (c) {
      st.treeEl = c.el;
      const sp = S.tree, w = windOf(run.ctx()), deg = WIND_SWAY[w].deg * 0.4;
      st.tree = run.decorate({
        id: "vt-boom", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2,
        reach: turnReach(sp.w, sp.h, [-deg, deg]), pick: onCardEl(c.el),
        draw: (box) => {
          const cx = box.ctx || run.ctx();
          box.el.innerHTML = frameHtml(sp, cx.family === "snow" ? 1 : 0, 0, 0, { foot: true, attrs: "data-crown" });
          sway(box.el.querySelector("[data-crown]"), windOf(cx), { k: 0.4, origin: "50% 100%" });
        },
        grow: fadeIn, leave: fadeOut,
      });
    }
  }
  if (!propLive(st.boots) && st.doorEl) {
    const c = any.find((k) => k.el === st.doorEl);
    const at = c ? Math.min(0.92, 0.5 + 76 / Math.max(1, c.width)) : 0.62;
    st.boots = run.decorate({
      id: "vt-boots", zone: "centre-top", at, w: S.boots.w, h: S.boots.h, inset: 4, sink: 2, slide: false,
      data: { f: 0 }, pick: onCardEl(st.doorEl),
      draw: (box) => { box.el.innerHTML = frameHtml(S.boots, box.data.f, 0, 0); },
      grow: fadeIn, leave: fadeOut,
    });
  }
  // the boots stand by the step in the small hours (packed for the
  // morning) and once the cart is unloaded in the evening; the evening
  // scene sets them out at the unloading itself
  if (propLive(st.boots)) propSet(run, st.boots, X.P.cell === 0 ? 1 : 0, false);
  void ctx;
}
// The picnic cloth goes with its scene: retired when it is packed up,
// when a halt ends the scene, and at the start of every sequence.
function dropCloth(X) {
  if (X.st.cloth && !X.st.cloth.dead) DECOR.retire(X.st.cloth);
  X.st.cloth = null;
}
function doorFrame(X, f) {
  if (propLive(X.st.house) && X.st.doorSpot) spotFrame(X.st.house, X.st.doorSpot, f);
}

// ---- walking with the cart
const longestLeg = (legs) => legs.reduce((b, L, i) => (Math.abs(L.x1 - L.x0) > Math.abs(legs[b].x1 - legs[b].x0) ? i : b), 0);
function trailStop(X, legs, kinds, f = 0.45) {
  const need = backoffOf(kinds[kinds.length - 1], X.P.gap);
  const s = legs ? stopAtTrail(legs, longestLeg(legs), need, f) : { leg: 0, x: innerWidth / 2 };
  return { ...s, spots: kinds.map((k) => (legs ? trailSpot(legs, s.leg, s.x, backoffOf(k, X.P.gap)) : { leg: 0, x: s.x - backoffOf(k, X.P.gap) * X.side })) };
}
// The box a shelter or rest stop gathers beside: the tree if it stands
// on this route, else the house front, else null (a mid-leg cluster).
function decorBox(X, legs, which) {
  const d = which === "tree" ? X.st.tree : X.st.house;
  if (!propLive(d) || !legs) return null;
  const b = firstBox(d), k = b && legOnCard(legs, b.card.el);
  return b && k >= 0 ? { box: b, k, L: legs[k] } : null;
}
async function stickBeat(Y, M) {
  const { C, P } = Y, st = M.find((m) => m.kind === "sticker")?.a, d = Y.side;
  if (P.fam === "rain") return C.hold(M.map((m) => [m.a, FR.look, m.a.d]), 1300);
  if (!st) return C.hold([[Y.puller, FR.stand, d]], 600);
  C.pose(st, FR.stand, d);
  wearFrame(st.el, Y.S.stick, 18, 12, "stick");
  const ok = await C.hold([[st, FR.look, d]], 1300);
  propDrop(st, "stick");
  return ok;
}
async function shelterBeat(Y, M) {
  const { C } = Y;
  return C.hold(M.map((m) => [m.a, m.kind === "child" ? FR_K.stand : FR.duck, m.a.d]), 2200);
}
async function eatBeat(Y, M) {
  const { C } = Y;
  return C.hold(M.map((m) => [m.a, m.kind === "child" ? FR_K.standHold : FR.standHold, m.a.d]), 2600);
}
// The heart pull (and its variants): the group walks the route, the
// puller towing the cart, with one stop where the scene asks for it —
// a stick beat, eating standing, or a shelter cluster in a storm.
function pullScene(X, stopKind) {
  const legs = routeVia(X.run, { side: X.side, room: roomOf(X.look), max: innerWidth < 600 ? 2 : 4 });
  return castScene(X, legs, (Y) => withCart(Y, castOf(X.P, !legs || innerWidth < 600), async ({ C, M }) => {
    const kinds = M.map((m) => m.kind), stops = [];
    if (stopKind === "shelter" && legs) {
      const hit = decorBox(Y, legs, "tree") || decorBox(Y, legs, "house");
      if (hit) {
        const card = hit.box.card, res = spotsAround(hit.box, card, legDir(hit.L), kinds.length);
        if (res.spots.length >= 2) {
          const sp = res.spots;
          stretchLeg(hit.L, Math.min(...sp.map((s) => s.x)), Math.max(...sp.map((s) => s.x)));
          stops.push({ leg: hit.k, x: sp[0].x, spots: sp.map((s) => ({ leg: hit.k, x: s.x })), action: () => shelterBeat(Y, M) });
        }
      }
      if (!stops.length) stops.push({ ...trailStop(Y, legs, kinds), action: () => shelterBeat(Y, M) });
    } else if (stopKind === "shelter") {
      stops.push({ ...trailStop(Y, null, kinds), action: () => shelterBeat(Y, M) });
    } else if (stopKind === "eat") {
      stops.push({ ...trailStop(Y, legs, kinds), action: () => eatBeat(Y, M) });
    } else if (X.P.stick) {
      stops.push({ ...trailStop(Y, legs, kinds), action: () => stickBeat(Y, M) });
    }
    return groupPass(C, legs, M, {
      side: X.side, gap: X.P.gap, stand: FR.stand, stops, wait: 10000, maxMs: 16000, edge: 20,
      lag: (i, m) => (backoffOf(m.kind, X.P.gap) / Math.max(20, M[0].a.speed)) * 1000,
      spot: (s, m) => trailSpot(legs || [edgeLeg(X.side, 20)], s.leg, s.x, backoffOf(m.kind, X.P.gap)),
      slip: X.P.slip && legs ? { frame: FR.slip, min: 120, who: (m) => m.kind === "sticker" || m.kind === "walkerB" } : undefined,
    });
  }));
}

// ---- the afternoon picnic (its own scene) and the shade rest
function clothDecor(X, el) {
  const sp = X.S.cloth;
  return X.run.decorate({
    id: "vt-picnic", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { f: 0 }, pick: onCardEl(el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); box.el.style.transformOrigin = "0 100%"; },
    grow: (box) => box.el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 600, easing: "ease-out" }),
    leave: fadeOut,
  });
}
async function picnicBeat(Y, M, spots, cloth) {
  const { C, S } = Y;
  const by = (k) => M.find((m) => m.kind === k)?.a;
  const face = (a, i) => spots[i].dir;
  M.forEach((m, i) => C.pose(m.a, m.kind === "child" ? FR_K.stand : FR.stand, face(m.a, i)));
  if (!(await C.wait(650))) return false;
  M.forEach((m, i) => C.pose(m.a, m.kind === "child" ? FR_K.sit : FR.sit, face(m.a, i)));
  if (!(await C.wait(550))) return false;
  const giver = by("sticker") || by("walkerB") || Y.puller;
  const taker = by("walkerC") || by("walkerB") || by("child");
  if (giver && taker) {
    C.pose(giver, FR.sitHold, giver.d);
    const kid = by("child");
    if (kid) C.pose(kid, FR_K.sitReach, kid.d);
    const from = onActor(giver, giver.kind === "child" ? [20, 24] : [22, 30]);
    const to = onActor(taker, taker.kind === "child" ? [20, 24] : [22, 30]);
    if (!(await C.toss(S.loaf, 0, from, to, 16, 650, { mid: true }))) return false;
    C.pose(taker, taker.kind === "child" ? FR_K.sitHold : FR.sitHold, taker.d);
    if (!(await C.wait(500))) return false;
  }
  const eat = M.map((m) => [m.a, m.kind === "child" ? FR_K.sitHold : FR.sitHold, m.a.d]);
  if (!(await C.hold(eat, 2200))) return false;
  M.forEach((m, i) => C.pose(m.a, m.kind === "child" ? FR_K.stand : FR.stand, face(m.a, i)));
  if (cloth) propSet(Y.run, cloth, 1, false);
  if (!(await C.wait(650))) return false;
  if (cloth && !cloth.dead) DECOR.retire(cloth);
  return true;
}
function picnicScene(X) {
  if (X.P.shade) return shadeScene(X);
  if (!X.P.cloth) return pullScene(X, X.P.shelter ? "shelter" : "eat");
  const cards = DECOR.forPass(X.run.owner);
  const c = byTop(cards, (q) => q.width >= 200)[0] || pickCard(cards, 200);
  if (!c) return pullScene(X, "eat");
  const cloth = clothDecor(X, c.el);
  X.st.cloth = cloth;
  const r = routeToCard(X.run, c.el, X.side, { room: roomOf(X.look), whole: true });
  const legs = r && r.legs.length >= 2 ? r.legs : routeVia(X.run, { side: X.side, room: roomOf(X.look), max: 4, want: new Set([c.el]) });
  const k = legs ? legOnCard(legs, c.el) : -1;
  const box = firstBox(cloth) || (propLeg(X.run, cloth, roomOf(X.look)) || {}).box;
  if (!legs || k < 0 || !box || !legs[k].c) { if (!cloth.dead) DECOR.retire(cloth); return pullScene(X, "eat"); }
  const L = legs[k], narrow = innerWidth < 600;
  const res = spotsAround(box, L.c, legDir(L), castOf(X.P, narrow).length);
  if (res.spots.length < 2) { if (!cloth.dead) DECOR.retire(cloth); return pullScene(X, "eat"); }
  const kinds = castOf(X.P, narrow).slice(0, res.spots.length);
  stretchLeg(L, Math.min(...res.spots.map((s) => s.x)), Math.max(...res.spots.map((s) => s.x)));
  return castScene(X, legs, (Y) => withCart(Y, kinds, async ({ C, M }) => {
    const stop = {
      leg: k, x: res.spots[0].x,
      spots: res.spots.slice(0, M.length).map((s) => ({ leg: k, x: s.x })),
      action: () => picnicBeat(Y, M, res.spots, cloth),
    };
    return groupPass(C, legs, M, {
      side: X.side, gap: X.P.gap, stand: FR.stand, stops: [stop], wait: 12000, maxMs: 16000,
      lag: (i, m) => (backoffOf(m.kind, X.P.gap) / Math.max(20, M[0].a.speed)) * 1000,
      slip: X.P.slip ? { frame: FR.slip, min: 120, who: (m) => m.kind === "sticker" } : undefined,
    });
  }));
}
// In the heat the picnic becomes the shade rest: the group sits beside
// the tree trunk in its shade, the halted cart behind the puller, then
// gets up and walks on.
function shadeScene(X) {
  const hit = propLeg(X.run, X.st.tree, 96);
  const r = X.st.treeEl && routeToCard(X.run, X.st.treeEl, X.side, { room: roomOf(X.look), whole: true });
  const legs = r && r.legs.length >= 2 ? r.legs : null;
  const box = hit && hit.box;
  if (!legs || !box) return pullScene(X, "eat");
  const k = legOnCard(legs, box.card.el);
  if (k < 0 || !legs[k].c) return pullScene(X, "eat");
  const L = legs[k], kinds = castOf(X.P, innerWidth < 600);
  const res = spotsAround(box, L.c, legDir(L), kinds.length);
  if (res.spots.length < 2) return pullScene(X, "eat");
  stretchLeg(L, Math.min(...res.spots.map((s) => s.x)), Math.max(...res.spots.map((s) => s.x)));
  return castScene(X, legs, (Y) => withCart(Y, kinds.slice(0, res.spots.length), async ({ C, M }) => {
    const stop = {
      leg: k, x: res.spots[0].x,
      spots: res.spots.slice(0, M.length).map((s) => ({ leg: k, x: s.x })),
      action: async () => {
        M.forEach((m, i) => C.pose(m.a, m.kind === "child" ? FR_K.sit : FR.sit, res.spots[i].dir));
        if (!(await C.wait(3400))) return false;
        M.forEach((m, i) => C.pose(m.a, m.kind === "child" ? FR_K.stand : FR.stand, res.spots[i].dir));
        return C.wait(400);
      },
    };
    return groupPass(C, legs, M, {
      side: X.side, gap: X.P.gap, stand: FR.stand, stops: [stop], wait: 12000, maxMs: 16000,
      lag: (i, m) => (backoffOf(m.kind, X.P.gap) / Math.max(20, M[0].a.speed)) * 1000,
    });
  }));
}

// ---- dawn: loading the cart at the door, then setting out
function loadScene(X) {
  const r = X.st.doorEl && routeToCard(X.run, X.st.doorEl, X.side, { room: roomOf(X.look), whole: true });
  if (!r || !propLive(X.st.house)) return pullScene(X);
  const legs = r.legs, k = r.k, d = legDir(legs[k]);
  return castScene(X, legs, (Y) => withCart(Y, castOf(X.P, innerWidth < 600), async ({ C, M }) => {
    doorFrame(Y, 1);
    const cx = doorCx(Y);
    const lead = lineAt(legs, k, cx, 72, 1, 26).spots[0];
    const placed = [[M[0], lead]];
    for (const m of M.slice(1)) placed.push([m, trailSpot(legs, k, lead.x, backoffOf(m.kind, X.P.gap))]);
    for (const [m, sp] of placed) {
      m.g = sp.leg;
      if (!(await routeStepIn({ C, L: legs[sp.leg] }, m.a, sp.x, d, 800))) return false;
    }
    const st2 = M.find((m) => m.kind === "sticker")?.a;
    if (st2) C.pose(st2, FR.reach, d);
    if (!(await C.wait(1500))) return false;
    M.forEach((m) => C.pose(m.a, FR.stand, d));
    doorFrame(Y, 0);
    await $(Promise.all(M.map((m) => C.wait((backoffOf(m.kind, X.P.gap) / Math.max(20, m.a.speed)) * 1000)
      .then((ok) => ok && walkOff(C, legs, m, { speed: m.a.speed, frame: FR.jump })))));
    return true;
  }));
}
// ---- evening: the cart pushed to the door and unloaded, the boots
// set beside it, the puller in through the open door
function homeScene(X) {
  const r = X.st.doorEl && routeToCard(X.run, X.st.doorEl, X.side, { room: roomOf(X.look), whole: true });
  if (!r || !propLive(X.st.house)) return pullScene(X);
  const legs = r.legs, k = r.k, d = legDir(legs[k]);
  return castScene(X, legs, (Y) => withCart(Y, castOf(X.P, innerWidth < 600), async ({ C, M }) => {
    const cx = doorCx(Y);
    const lead = lineAt(legs, k, cx, 72, 1, 26).spots[0];
    const spots = M.map((m) => trailSpot(legs, k, lead.x, backoffOf(m.kind, X.P.gap)));
    await $(Promise.all(M.map((m, i) => C.wait((backoffOf(m.kind, X.P.gap) / Math.max(20, m.a.speed)) * 1000)
      .then((ok) => ok && walkRoute(C, legs, m, spots[i].leg, spots[i].x, { speed: m.a.speed, frame: FR.jump })))));
    const face = Math.sign(cx - Y.puller.x) || d;
    C.pose(Y.puller, FR.stand, face);
    const st2 = M.find((m) => m.kind === "sticker")?.a;
    if (st2) C.pose(st2, FR.reach, face);
    if (!(await C.wait(1300))) return false;
    if (propLive(Y.st.boots)) propSet(Y.run, Y.st.boots, 1, false);
    doorFrame(Y, 2);
    if (!(await C.wait(900))) return false;
    if (!(await throughDoor(C, Y.puller, cx, false, { L: legs[k], stand: FR.stand }))) return false;
    doorFrame(Y, 0);
    if (st2) await routeStepOut({ C, L: legs[k] }, st2, face);
    return true;
  }));
}
// ---- the small hours: the cart already packed for the morning, under
// its cover by the door, checked by lantern light before the outing
function checkScene(X) {
  const r = X.st.doorEl && routeToCard(X.run, X.st.doorEl, X.side, { room: roomOf(X.look) });
  if (!r || !propLive(X.st.house)) {
    return castScene(X, null, (Y) => withCart(Y, ["puller"], async ({ C }) => {
      const L = edgeLeg(X.side, 20), x = innerWidth / 2 + X.side * 70;
      if (!(await routeStepIn({ C, L }, Y.puller, x, -X.side, 800))) return false;
      const poses = [FR.reach, FR.look, FR.stand];
      C.pose(Y.puller, poses[X.P.step % 3], -X.side);
      if (!(await C.wait(2600))) return false;
      return routeStepOut({ C, L }, Y.puller, -X.side);
    }));
  }
  const legs = r.legs, k = r.k;
  return castScene(X, legs, (Y) => withCart(Y, ["puller"], async ({ C }) => {
    doorFrame(Y, 1);
    const cx = doorCx(Y), lead = lineAt(legs, k, cx, 72, 1, 26).spots[0];
    const face = Math.sign(cx - lead.x) || legDir(legs[k]);
    if (!(await routeStepIn({ C, L: legs[k] }, Y.puller, lead.x, face, 800))) return false;
    C.pose(Y.puller, [FR.reach, FR.look, FR.stand][X.P.step % 3], face);
    if (!(await C.wait(2800))) return false;
    C.pose(Y.puller, FR.stand, face);
    if (!(await C.wait(500))) return false;
    const ok = await routeStepOut({ C, L: legs[k] }, Y.puller, face);
    doorFrame(Y, 0);
    return ok;
  }));
}
// ---- the carriage: one small scene, its own sequence, never with the
// handcart. At dusk and in fog its rear lamp glows.
async function carriageScene(X) {
  const { run, S, P, ctx, side } = X;
  const lit = P.lantern || lampsLit(ctx);
  return flyby(run, {
    sprite: S.carriage, name: "carriage", dir: side, ms: 9500, frames: 4, frameFrom: 0, frameMs: 230,
    path: (t) => ({ u: side > 0 ? t : 1 - t, yv: 88 - 2 * Math.sin(Math.PI * t) }),
    glow: lit ? { size: 36, x: 54, y: 20 } : undefined,
  });
}
const PLAY = {
  check: checkScene, load: loadScene, home: homeScene, picnic: picnicScene, carriage: carriageScene,
  pull: (X) => pullScene(X, X.P.shelter ? "shelter" : undefined),
};

// ---- one sequence
// Test switch (browser tests): the step the plan is given.
const FORCE = { step: null };
async function play(run, ctx) {
  const S = sprites(), st = run.vt || (run.vt = { step: 0, house: null, doorSpot: null, doorEl: null, tree: null, treeEl: null, boots: null, cloth: null });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const P = planFor(ctx, { step: FORCE.step != null ? FORCE.step : step });
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  if (!(await run.settle(1500))) return;
  const X = { run, S, ctx, P, st, side, look, speed: 64 * k * P.speedK, cycle: 480 / (k * P.speedK) };
  dropCloth(X);
  scenery(X);
  await PLAY[P.scene](X);
  dropCloth(X);
  await run.sleep(1200);
}

defineSeason({
  id: "vatertag-de",
  name: "Vatertag",
  since: "0.3.3",
  aka: ["Christi Himmelfahrt", "Herrentag", "Männertag"],
  cultures: ["germany"],
  date: DATE.westernEaster(39),
  region: "nationwide",
  // One main day, always a Thursday; no lead-up and no afterglow.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the puller", select: '[data-sf-actor="puller"]' },
  },
  internals: {
    VT_PAL, ART, FR, FR_K, SCENES, PEOPLE, HEADS, FORCE, sprites,
    PULLER, STICKER, WALKER_B, WALKER_C, CHILD, CART, CART_TARP, CART_WIND, CART_RAIN, CARRIAGE,
    CLOTH, LOAF, STICK, LANTERN, BOOTS, HOUSE, TREE, CART_D, CART_EXT,
    planFor, sceneOf, castOf, backoffOf, spotsAround, stopAtTrail,
  },
});






