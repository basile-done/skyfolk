// vatertag-de: Vatertag, the handcart outing on Ascension Day in Germany
// One day, forwards: check, load, pull, picnic, push home, unload.

const VT_PAL = {
  ...PAL,
  ...DOOR_PAL.portaVerde,
  X: "#9a5a3c", x: "#7c452a", h: "#f2ead8", H: "#cbbfa5", t: "#8d969e",
  c: "#c98a4b", C: "#64b04e", m: "#6b4a2a", P: "#b9c4b2", p: "#8fa08a",
};
const blanks = (w, n) => Array(n).fill(".".repeat(w));

// The adults (14 × 20). Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 look.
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
  back: ["...JJJJJJ.....", ".s.JJJJJJ.....", ".ssJJJJJJ.....", ".ssJJJJJJ..s..", "..sJJJJJ......", "...JJJJJJ....."],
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
  // Held poses keep a hand back (jump and slip included); the duck
  const duck = [...blanks(14, 5), ...head.slice(3).map((r) => `.${r.slice(0, 13)}`),
    ...(o.back ? TORSO.back : TORSO.hang).slice(1), ...legs("stand").slice(1)];
  const frames = [
    [...head, ...walkA, ...legs("stand")], [...head, ...walkB, ...legs("stride")],
    [...head, ...walkA, ...legs("stand")], [...head, ...walkB, ...legs("pass")],
    [...head, ...(o.back ? TORSO.back : TORSO.up), ...legs("tuck")],
    [...head, ...(o.back ? TORSO.back : TORSO.out), ...legs("splay")],
    [...head, ...stnd, ...legs("stand")],
    [...lookHead, ...TORSO.up, ...legs("stand")],
    [...sitHead, ...SIT_TORSO, ...SIT_LEGS],
    [...sitHead, ...fr(SIT_TORSO, { 2: "..JJJJJJJcc...", 3: "..JJJJJJJJ...." }), ...SIT_LEGS],
    [...sitHead, ...fr(SIT_TORSO, { 2: "..JJJJJJJsss.." }), ...SIT_LEGS],
    [...head, ...TORSO.hold, ...legs("stand")],
    duck,
    [...head, ...TORSO.out, ...legs("stand")],
  ];
  if (o.back) frames.push([...head, ...TORSO.out, ...legs("pass")], [...head, ...TORSO.out, ...legs("tuck")]);
  return tint(frames, o.tint);
}
// The four adults, no two sharing a face and coat.
const PEOPLE = {
  puller: { head: "short", skirt: false, back: true, tint: { H: "a", J: "r", T: "a" } },
  sticker: { head: "bun", skirt: true, back: false, tint: { H: "b", J: "u", T: "r" } },
  walkerB: { head: "long", skirt: true, back: false, tint: { H: "k", J: "e", T: "a" } },
  walkerC: { head: "cap", skirt: false, back: false, tint: { H: "u", J: "v", T: "k" } },
};
const PULLER = adultFrames(PEOPLE.puller);
const STICKER = adultFrames(PEOPLE.sticker);
const WALKER_B = adultFrames(PEOPLE.walkerB);
const WALKER_C = adultFrames(PEOPLE.walkerC);
// The child (12 × 16). Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 sit.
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

// The Bollerwagen (36 × 14, facing right): drawbar tip (35, 4) held,
function wheelOn(g, cx, cy, r, rot, tyre, spoke, hub, mark = "w") {
  for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
    if (Math.abs(Math.hypot(dx, dy) - r) < 0.62) px(g, cx + dx, cy + dy, tyre);
  }
  for (let k = 0; k < 4; k++) {
    const a = rot * Math.PI / 4 + k * Math.PI / 2;
    for (let t = 1; t < r; t++) px(g, cx + Math.round(Math.cos(a) * t), cy + Math.round(Math.sin(a) * t), k === 0 ? mark : spoke);
  }
  const ma = rot * Math.PI / 4 + Math.PI / 2;
  px(g, cx + Math.round(Math.cos(ma) * r), cy + Math.round(Math.sin(ma) * r), mark);
  px(g, cx, cy, hub);
}
function cartFrame(rot, o = {}) {
  const g = grid(36, 14), [P, H] = pen(g);
  wheelOn(g, 9, 8, 3, rot, "a", "k", "a");
  wheelOn(g, 23, 8, 3, rot, "a", "k", "a");
  wheelOn(g, 7, 9, 4, rot, "k", "l", "w");
  wheelOn(g, 22, 9, 4, rot, "k", "l", "w");
  if (!o.tarp && !o.empty) {
    P(6, 2, "l"); H(7, 9, 1, "l"); P(10, 2, "l"); // basket handle arch
    H(5, 12, 2, "w"); H(5, 12, 3, "l"); P(7, 3, "b"); P(10, 3, "b"); H(5, 12, 4, "b");
    H(14, 17, 1, "c"); H(13, 18, 2, "c"); P(15, 2, "w"); P(17, 2, "w"); H(13, 18, 3, "d");
    P(25, 0, "w"); P(26, 0, "w"); H(25, 26, 1, "u"); H(24, 27, 2, "u"); H(24, 27, 3, "u"); H(24, 27, 4, "u");
  }
  H(3, 26, 5, "B"); H(3, 26, 9, "B");
  for (let y = 6; y <= 8; y++) for (let x = 4; x <= 25; x++) P(x, y, o.empty ? "a" : x % 3 === 0 ? "D" : x % 3 === 1 ? "b" : "B");
  for (let y = 5; y <= 9; y++) { P(3, y, "a"); P(26, y, "a"); }
  if (!o.tarp && !o.empty) {
    for (let y = 3; y <= 6; y++) for (let x = 19; x <= 23; x++) if (y < 5 || x >= 20) P(x, y, (x + y) % 2 ? "r" : "w");
  } else if (o.tarp) {
    H(9, 20, 1, "P"); H(6, 23, 2, "P"); H(4, 25, 3, "P"); H(4, 25, 4, "p");
    P(8, 2, "p"); P(14, 3, "p"); P(20, 2, "p"); P(22, 3, "p");
    H(3, 26, 5, "p"); P(3, 5, "k"); P(26, 5, "k");
    if (o.tarp === 2) { H(0, 3, 4, "P"); H(0, 2, 5, "p"); P(25, 6, "p"); P(26, 6, "p"); P(26, 7, "p"); }
    else { P(3, 6, "p"); P(4, 6, "p"); P(3, 7, "p"); P(25, 6, "p"); P(26, 6, "p"); P(26, 7, "p"); }
  }
  if (o.down) { line(g, 26, 7, 34, 11, "b"); P(35, 12, "k"); P(34, 12, "b"); }
  else { line(g, 26, 7, 35, 4, "b"); P(35, 4, "k"); P(34, 5, "b"); }
  if (o.mud) [[4, 12], [8, 12], [20, 12], [25, 12], [3, 13], [17, 13], [6, 13], [24, 13]].forEach(([x, y]) => P(x, y, "m"));
  return out(g);
}
const cartSet = (o) => [0, 1, 2, 3, 0].map((r) => cartFrame(r, o));
const CART = cartSet({});
const CART_TARP = cartSet({ tarp: 1 });
const CART_WIND = cartSet({ tarp: 2 });
const CART_RAIN = cartSet({ tarp: 1, mud: true });
const CART_DOWN = cartSet({ down: true });
const CART_TARP_DOWN = cartSet({ tarp: 1, down: true });
const CART_EMPTY_DOWN = cartSet({ empty: true, down: true });
// Cart centre distance behind the puller, and its full extent.
const CART_D = 45, CART_EXT = 75;

// The carriage (62 × 24, facing right): horse in front, shafts, then
function carriageFrame(f) {
  const g = grid(62, 24), [P, H] = pen(g);
  // the horse in front: far legs first (darker), then body and head
  const legTo = (x0, x1, y1, ch) => { line(g, x0, 13, x1, y1, ch); P(x1, y1, "k"); };
  if (f % 2) { legTo(52, 50, 21, "a"); legTo(43, 45, 22, "a"); } else { legTo(52, 54, 22, "a"); legTo(43, 41, 21, "a"); }
  H(41, 53, 9, "b"); H(40, 54, 10, "b"); H(40, 54, 11, "b"); H(40, 54, 12, "b"); H(41, 53, 13, "l");
  line(g, 53, 10, 57, 4, "b"); line(g, 52, 11, 56, 5, "b");
  line(g, 52, 9, 56, 3, "k"); P(56, 3, "k"); P(57, 2, "k");
  H(57, 60, 3, "b"); P(60, 4, "b"); P(58, 4, "k"); H(59, 60, 5, "l"); P(57, 6, "b");
  line(g, 41, 9, 39, 14, "k"); line(g, 42, 10, 39, 15, "k");
  if (f % 2) { legTo(53, 55, 22, "b"); legTo(42, 40, 21, "b"); } else { legTo(53, 51, 21, "b"); legTo(42, 44, 22, "b"); }
  line(g, 35, 12, 43, 13, "k"); line(g, 35, 14, 43, 15, "k");
  H(10, 19, 9, "a"); H(22, 34, 10, "a");
  wheelOn(g, 14, 18, 5, f, "k", "l", "w");
  wheelOn(g, 29, 18, 5, f, "k", "l", "w");
  H(9, 35, 11, "B");
  for (let y = 12; y <= 16; y++) for (let x = 10; x <= 34; x++) P(x, y, x % 3 === 0 ? "D" : x % 3 === 1 ? "b" : "B");
  H(9, 35, 17, "B");
  P(8, 9, "k"); P(8, 10, "y"); P(8, 11, "y"); // the rear lamp
  H(13, 16, 5, "b"); P(13, 6, "b"); H(13, 15, 6, "s"); P(15, 6, "k"); H(13, 15, 7, "s");
  H(13, 16, 8, "r"); H(13, 16, 9, "r"); H(13, 16, 10, "r");
  H(19, 22, 5, "k"); H(19, 21, 6, "s"); P(21, 6, "k"); H(19, 21, 7, "s");
  H(19, 22, 8, "u"); H(19, 22, 9, "u"); H(19, 22, 10, "u");
  H(28, 32, 3, "k"); H(28, 33, 4, "k"); H(28, 32, 5, "s"); P(31, 5, "k"); H(28, 32, 6, "s");
  H(27, 32, 7, "u"); H(27, 32, 8, "u"); H(27, 32, 9, "u"); H(27, 32, 10, "u");
  line(g, 31, 8, 36, 10, "a");
  line(g, 32, 7, 58, 5, "k");
  return out(g);
}
const CARRIAGE = [0, 1, 2, 3].map(carriageFrame);

// Small pictures: cloth, loaf, stick, lantern, boots, house, tree.
const ckRow = (ph) => Array.from({ length: 26 }, (_, x) => ((x + ph) % 2 ? "r" : "w")).join("");
const CLOTH = [
  ["l....k....................", ".l..ggg...................",
   ".w..ggg..ccc..uwwu........", ".lblbb....ccccc.uuuu......",
   "..bbbb......ccc.uuuu......", ".bbbb.......ccc.uuuu......", ckRow(0), ckRow(1), ckRow(0)],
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

const CART_PAL = { ...VT_PAL, D: "#dcbc8a", B: "#8a5a34" };
const snowOf = (frames) => snowTop(frames, { rel: true });
// Shades skip look-up and duck for adults; the child keeps them.
const shadesOf = (frames, skip = [7, 12]) => shadesOn(frames, shadesAt(skip, true));
const over = (frames) => ({ frames, ring: false, pal: VT_PAL });
const ART = {
  puller: { frames: PULLER, pal: VT_PAL }, sticker: { frames: STICKER, pal: VT_PAL },
  walkerB: { frames: WALKER_B, pal: VT_PAL }, walkerC: { frames: WALKER_C, pal: VT_PAL },
  child: { frames: CHILD, pal: VT_PAL },
  pullerSnow: over(snowOf(PULLER)), stickerSnow: over(snowOf(STICKER)),
  walkerBSnow: over(snowOf(WALKER_B)), walkerCSnow: over(snowOf(WALKER_C)), childSnow: over(snowOf(CHILD)),
  pullerShades: over(shadesOf(PULLER)), stickerShades: over(shadesOf(STICKER)),
  walkerBShades: over(shadesOf(WALKER_B)), walkerCShades: over(shadesOf(WALKER_C)), childShades: over(shadesOf(CHILD, [])),
  cart: { frames: CART, pal: CART_PAL },
  cartTarp: { frames: CART_TARP, pal: CART_PAL },
  cartWind: { frames: CART_WIND, pal: CART_PAL },
  cartRain: { frames: CART_RAIN, pal: CART_PAL },
  cartDown: { frames: CART_DOWN, pal: CART_PAL },
  cartTarpDown: { frames: CART_TARP_DOWN, pal: CART_PAL },
  cartEmptyDown: { frames: CART_EMPTY_DOWN, pal: CART_PAL },
  carriage: { frames: CARRIAGE, pal: CART_PAL },
  house: { frames: HOUSE, pal: VT_PAL },
  tree: { frames: TREE, pal: VT_PAL },
  cloth: { frames: CLOTH, pal: VT_PAL },
  loaf: { frames: [LOAF], pal: VT_PAL },
  stick: { frames: [STICK], pal: VT_PAL },
  lantern: { frames: [LANTERN], pal: VT_PAL },
  boots: { frames: BOOTS, pal: VT_PAL },
};
const sprites = lazyArt(ART);
// Frame numbers (the child's poses without a sheet frame stand instead).
const FR = { jump: 4, slip: 5, stand: 6, look: 7, sit: 8, sitHold: 9, sitReach: 10, standHold: 11, duck: 12, reach: 13 };
const FR_K = { jump: 4, slip: 5, stand: 6, look: 6, sit: 7, sitReach: 8, sitHold: 9, standHold: 10, duck: 6, reach: 8 };
// The puller's pushing poses (his sheet only).
const PUSH = { a: 13, b: 14, jump: 15 };
const frameFor = (kind, pose) => (kind === "child" ? FR_K[pose] : FR[pose]);

const SCENES = ["check", "load", "pull", "picnic", "carriage", "home", "doorstep"];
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
  else scene = s.homeDone ? "doorstep" : "home";
  const shade = scene === "picnic" && band === "hot" && DRY.includes(fam);
  const cloth = scene === "picnic" && !shade && !["rain", "snow", "storm"].includes(fam) && !exc;
  const cast = scene === "carriage" || scene === "doorstep" ? []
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
    gap: fam === "fog" ? 20 : fam === "storm" ? 24 : 26,
    speedK: (fam === "rain" || fam === "snow" ? 0.8 : 1) * (band === "hot" ? 0.85 : 1) * (exc ? 0.55 : 1),
    lantern: c === 0 || c === 4 || c === 5 || fam === "fog" || lampsLit(ctx),
    slip: band === "freezing" && fam !== "snow",
  };
}
// A cell's scenes across its sequences, derived from planFor.
function sceneOf(ctx) {
  const out = [];
  for (const homeDone of [false, true]) for (let step = 0; step < 3; step++) {
    const s = planFor(ctx || {}, { step, homeDone }).scene;
    if (!out.includes(s)) out.push(s);
  }
  return out;
}
// Narrow: puller, cart, sticker stay.
function castOf(P, narrow) {
  if (!narrow) return P.cast.slice();
  return P.scene === "check" ? ["puller"] : P.cast.slice(0, 2);
}
// Trail distances behind the puller (cart fills 104 px).
function backoffOf(kind, gap = 26) {
  const i = ["puller", "sticker", "walkerB", "walkerC", "child"].indexOf(kind);
  return i <= 0 ? 0 : i === 1 ? 104 : 104 + (gap + 8) * (i - 1);
}
// Places beside a box, nearest first, off the box and `avoid` boxes.
function spotsAround(box, card, d, n, avoid = []) {
  const lo = card.l + 26, hi = card.r - 26, cx = box.x + box.w / 2;
  const bad = (x) => avoid.some((b) => x + 14 > b.x - 6 && x - 14 < b.x + b.w + 6);
  const slots = (side) => {
    const out = [];
    if (side < 0) { for (let x = box.x - 14; x >= lo; x -= 26) if (!bad(x)) out.push(x); }
    else { for (let x = box.x + box.w + 14; x <= hi; x += 26) if (!bad(x)) out.push(x); }
    return out;
  };
  const cartFit = (x, side) => (side < 0 ? x - CART_EXT >= card.l : x + CART_EXT <= card.r);
  const back = d > 0 ? -1 : 1;
  // Slots by distance from the box, nearest first (back side on a tie).
  const all = [-1, 1].flatMap((side) => slots(side).map((x, i) => ({ x, side, i, dist: side < 0 ? box.x - x : x - box.x - box.w })))
    .sort((a, b) => a.dist - b.dist || (a.side === back ? 0 : 1) - (b.side === back ? 0 : 1) || a.i - b.i);
  // Puller place: cart room beyond it; others nearest, never past him.
  // past him on his side. Most people, then back side, then balanced.
  let res = null;
  for (const side of [back, -back]) {
    const mine = all.filter((s) => s.side === side).sort((a, b) => a.i - b.i);
    for (const p of mine) {
      if (!cartFit(p.x, side)) continue;
      const rest = [], want = Math.max(0, n - 1);
      for (const s of all) {
        if (rest.length >= want) break;
        if (s === p || (s.side === side && s.i > p.i)) continue;
        rest.push(s.x);
      }
      const cand = { pullerX: p.x, side, rest, score: [1 + rest.length, side === back ? 1 : 0, -Math.abs(p.i - (Math.ceil(n / 2) - 1))] };
      const better = !res || cand.score[0] > res.score[0] || (cand.score[0] === res.score[0] && (cand.score[1] > res.score[1] || (cand.score[1] === res.score[1] && cand.score[2] > res.score[2])));
      if (better) res = cand;
    }
  }
  if (!res) return { spots: [], pullerSide: 0 };
  return { spots: [res.pullerX, ...res.rest].map((x) => ({ x, dir: x < cx ? 1 : -1, side: x < box.x ? -1 : 1 })), pullerSide: res.side };
}
// A stop with `need` px of trail behind it, else the next such place.
function stopAtTrail(legs, j, need, f = 0.5) {
  const len = (L) => Math.abs(L.x1 - L.x0);
  let before = legs.slice(0, j).reduce((t, L) => t + len(L), 0);
  for (let g = j; g < legs.length; g++) {
    const L = legs[g], d = legDir(L), want = Math.max(len(L) * (g === j ? f : 0.5), need - before);
    if (want <= len(L) - 20) return { leg: g, x: L.x0 + d * want };
    before += len(L);
  }
  return null;
}
const roomOf = (look) => (look.acc === "umbrella" ? 58 : 46);

const CAST = {
  puller: { name: "puller", umbrella: [6, -12] },
  sticker: { name: "sticker", umbrella: [8, -12] },
  walkerB: { name: "walkerB", umbrella: [8, -12] },
  walkerC: { name: "walkerC", umbrella: [8, -12] },
  child: { name: "child", umbrella: [6, -10] },
};
function mk(X, kind) {
  const { C, S, look } = X;
  const a = C.actor(S[kind], CAST[kind].name, {
    dress: (el) => LOOKS.dress(X.run, el, look, {
      umbrella: CAST[kind].umbrella,
      strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] },
      glow: 85, mouth: [4, 12],
    }),
  });
  a.kind = kind;
  return a;
}
// The cart's load: picnic, tarpaulin, or empty.
function cartLoadOf(X) {
  if (X.ctx.family === "rain") return "rain";
  if (!X.P.tarp) return "open";
  return windOf(X.ctx) >= 2 ? "wind" : "tarp";
}
const CART_SPRITE = {
  held: { open: "cart", tarp: "cartTarp", wind: "cartWind", rain: "cartRain", empty: "cart" },
  down: { open: "cartDown", tarp: "cartTarpDown", wind: "cartTarpDown", rain: "cartTarpDown", empty: "cartEmptyDown" },
};
// The cart follows the puller every frame, at his feet, mirrored.
function cartCtlOf(X, puller, cart) {
  const { C, S } = X;
  const ctl = {
    a: cart, mode: "held", load: cartLoadOf(X), dist: 0, lastX: null, frame: 4, dir: 1, movedAt: 0,
    sprite() { return S[CART_SPRITE[this.mode === "held" ? "held" : "down"][this.load]]; },
    swap() { C.swap(cart, this.sprite()); C.pose(cart, this.frame, this.dir); },
    setLoad(load) { this.load = load; this.swap(); },
    hold() { this.mode = "held"; this.swap(); },
    push() { this.mode = "push"; this.swap(); },
    park(x, y, d) { this.mode = "parked"; this.dir = d; this.frame = 4; this.swap(); C.place(cart, x, y, d); cart.el.style.opacity = "0"; },
    fadeIn(ms = 500) { cart.el.style.opacity = "0"; return C.move(cart.el, [{ ...C.at(cart, cart.x, cart.y), opacity: 0 }, { ...C.at(cart, cart.x, cart.y), opacity: 1 }], ms); },
    async parkBehind(face) {
      this.mode = "parked"; this.swap();
      const x = puller.x - face * CART_D, y = puller.y;
      if (Math.abs(x - cart.x) > 2 || Math.abs(y - cart.y) > 2) {
        if (!(await C.move(cart.el, arcFrames({ x: cart.x, y: cart.y }, { x, y }, 10, (px, py) => C.at(cart, px, py)), 420))) return false;
        cart.x = x; cart.y = y;
      }
      this.dir = face; this.frame = 4; C.pose(cart, 4, face); C.place(cart, x, y, face);
      return true;
    },
    tick(pos) {
      if (!pos || this.mode === "parked") return;
      const d = pos.d || 1;
      C.place(cart, pos.x + (this.mode === "push" ? d * 58 : -d * CART_D), pos.y, d);
      const op = +getComputedStyle(puller.el).opacity;
      cart.el.style.opacity = String(Math.min(1, Math.max(0, op)));
      if (this.lastX != null && Math.abs(pos.x - this.lastX) > 0.5) { this.dist += Math.abs(pos.x - this.lastX); this.movedAt = performance.now(); }
      this.lastX = pos.x;
      const f = performance.now() - this.movedAt > 220 ? 4 : Math.floor(this.dist / 7) % 4;
      if ((f !== this.frame || d !== this.dir) && op > 0.5) { this.frame = f; this.dir = d; C.pose(cart, f, d); } else this.dir = d;
    },
  };
  return ctl;
}
function withCart(X, kinds, fn) {
  const { C, run } = X;
  const M = kinds.map((kind) => ({ a: mk(X, kind), kind }));
  const puller = M.find((m) => m.kind === "puller");
  const cart = C.actor(X.S.cart, "cart");
  cart.kind = "cart";
  const ctl = cartCtlOf(X, puller.a, cart);
  ctl.swap();
  Object.assign(X, { M, puller: puller.a, cart, ctl });
  follow(run, puller.a.el, (pos) => ctl.tick(pos), 16);
  if (X.P.lantern) wearFrame(puller.a.el, X.S.lantern, 0, 20, "lantern");
  return fn(X);
}
const castScene = (X, legs, fn) => castPass(X.run, {
  side: X.side, legs, speed: X.speed, cycle: X.cycle, stand: FR.stand,
  halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)),
}, (C) => { Object.assign(X, { C }); return fn(X); });

// ---- scenery: house, tree, boots
function doorCx(X) {
  const b = firstBox(X.st.house);
  if (b) return b.x + b.w / 2;
  return X.st.doorSpot && X.st.doorSpot.cx != null ? X.st.doorSpot.cx : innerWidth / 2;
}
// Boots: a wide box on the door's measured centre, pair either side.
const bootsOff = (face) => 46 + face * 40;
async function setBoots(X, f, face) {
  const d = propLive(X.st.boots);
  if (!d) return true;
  if (face != null && d.data.off !== bootsOff(face)) {
    if (d.data.f !== 0 && !(await fadeFrame(X.run, d, 0, 450))) return false;
    d.data.off = bootsOff(face);
    DECOR.redraw(d);
  }
  return fadeFrame(X.run, d, f, 800);
}
function scenery(X) {
  const { run, st, S } = X;
  const cards = DECOR.forPass(run.owner), any = cards.length ? cards : DECOR.forDecor(run.owner);
  if (!propLive(st.house) && any.length) {
    const c = (st.doorEl && any.find((k) => k.el === st.doorEl)) || pickCard(any, 300, { room: 56, tall: 56, own: ownCard(run) }) || pickCard(any, 70, { room: 56, tall: 56, own: ownCard(run) });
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
    const hb = firstBox(st.house), c = any.find((k) => k.el === st.doorEl);
    const at = hb && c ? Math.min(0.9, Math.max(0.1, (hb.x + hb.w / 2 - c.l) / Math.max(1, c.width))) : 0.5;
    st.boots = run.decorate({
      id: "vt-boots", zone: "centre-top", at, w: 110, h: S.boots.h, inset: 4, sink: 2, slide: false,
      data: { f: X.P.cell === 0 || st.homeDone ? 1 : 0, off: bootsOff(X.side) }, pick: onCardEl(st.doorEl),
      draw: (box) => { box.el.innerHTML = frameHtml(S.boots, box.data.f, box.data.off, 0); },
      grow: fadeIn, leave: fadeOut,
    });
  }
  // Boots: small hours and once home.
  if (propLive(st.boots)) void setBoots(X, X.P.cell === 0 || st.homeDone ? 1 : 0, null);
  if (propLive(st.house)) doorFrame(X, 0);
}
function dropCloth(X) {
  if (X.st.cloth && !X.st.cloth.dead) DECOR.retire(X.st.cloth);
  X.st.cloth = null;
}
function doorFrame(X, f) {
  if (propLive(X.st.house) && X.st.doorSpot) spotFrame(X.st.house, X.st.doorSpot, f);
}
// doorStop with ajar (1) for every open frame, no host.
function doorAjar(X) {
  const gen = X.st.doorGen;
  return (f) => { if (X.st.doorGen === gen) doorFrame(X, f >= 1 ? 1 : 0); };
}

const longestLeg = (legs) => legs.reduce((b, L, i) => (Math.abs(L.x1 - L.x0) > Math.abs(legs[b].x1 - legs[b].x0) ? i : b), 0);
function trailStop(X, legs, kinds, f = 0.45) {
  const need = backoffOf(kinds[kinds.length - 1], X.P.gap);
  if (!legs) return { leg: 0, x: innerWidth / 2, spots: kinds.map((k) => ({ leg: 0, x: innerWidth / 2 - backoffOf(k, X.P.gap) * X.side })) };
  const s = stopAtTrail(legs, longestLeg(legs), need, f);
  return s ? { ...s, spots: kinds.map((k) => trailSpot(legs, s.leg, s.x, backoffOf(k, X.P.gap))) } : null;
}
// Shelter: tree box, else house-front box.
function decorBox(X, legs, which) {
  if (!legs) return null;
  if (which === "tree") {
    if (!propLive(X.st.tree)) return null;
    const b = firstBox(X.st.tree), k = b && legOnCard(legs, b.card.el);
    return b && k >= 0 ? { box: { x: b.x, w: b.w, card: b.card }, k, L: legs[k] } : null;
  }
  const fb = propLive(X.st.house) && firstBox(X.st.house), s = X.st.doorSpot;
  if (!fb || !s) return null;
  const k = legOnCard(legs, fb.card.el), x = s.x0 != null ? s.x0 : (s.cx != null ? s.cx - X.S.house.w / 2 : null);
  return k >= 0 && x != null ? { box: { x, w: X.S.house.w, card: fb.card }, k, L: legs[k] } : null;
}
// Legs start/stop far enough in for the whole cart.
function insetLegs(legs) {
  if (!legs) return legs;
  for (const L of legs) {
    if (!L.c) continue;
    const d = legDir(L), lo = L.c.l + 84, hi = L.c.r - 84;
    if (hi <= lo) continue;
    if (d > 0) { L.x0 = Math.max(L.x0, lo); L.x1 = Math.min(L.x1, hi); }
    else { L.x0 = Math.min(L.x0, hi); L.x1 = Math.max(L.x1, lo); }
    if (Math.abs(L.x1 - L.x0) < 20) { const m = (L.c.l + L.c.r) / 2; L.x0 = m - d * 10; L.x1 = m + d * 10; }
  }
  return legs;
}
async function stickBeat(Y, M) {
  const { C, P } = Y, st = M.find((m) => m.kind === "sticker")?.a, d = Y.side;
  if (P.fam === "rain") return C.hold(M.map((m) => [m.a, frameFor(m.kind, "look"), m.a.d]), 1300);
  if (!st) return C.hold([[Y.puller, FR.stand, d]], 600);
  C.pose(st, FR.stand, d);
  Y.run.wear(st.el, Y.S.stick, 18, 12, "stick");
  const ok = await C.hold([[st, FR.look, d]], 1300);
  propDrop(st, "stick");
  return ok;
}
async function shelterBeat(Y, M) {
  const { C } = Y;
  return C.hold(M.map((m) => [m.a, frameFor(m.kind, "duck"), m.a.d]), 2200);
}
async function eatBeat(Y, M) {
  const { C } = Y;
  return C.hold(M.map((m) => [m.a, frameFor(m.kind, "standHold"), m.a.d]), 2600);
}
// A halt: let go, cart lowered for the beat, then lift and walk on.
async function cartBeat(Y, beat, face) {
  if (!(await Y.ctl.parkBehind(face != null ? face : Y.puller.d))) return false;
  const ok = await beat();
  if (ok) Y.ctl.hold();
  return ok;
}
// The pull: walk the route towing the cart, with the scene's stop.
function pullScene(X, stopKind) {
  let legs = null;
  if (stopKind === "shelter") {
    const tgt = propLive(X.st.tree) && X.st.treeEl ? X.st.treeEl : propLive(X.st.house) ? X.st.doorEl : null;
    const r = tgt && routeToCard(X.run, tgt, X.side, { room: roomOf(X.look), whole: true });
    if (r) legs = r.legs;
  }
  if (!legs) { // the longest of a few routes: a short walk leaves long gaps
    for (let i = 0; i < 6; i++) { const r = routeVia(X.run, { side: X.side, room: roomOf(X.look), max: innerWidth < 600 ? 2 : 4 }); if (r && (!legs || r.reduce((s, L) => s + Math.abs(L.x1 - L.x0), 0) > legs.reduce((s, L) => s + Math.abs(L.x1 - L.x0), 0))) legs = r; }
  }
  return castScene(X, legs, (Y) => withCart(Y, castOf(X.P, !legs || innerWidth < 600), async ({ C, M }) => {
    const kinds = M.map((m) => m.kind), stops = [];
    const trail = (beat) => { const ts = trailStop(Y, legs, kinds); if (ts) stops.push({ ...ts, action: () => cartBeat(Y, () => beat(Y, M), null) }); };
    if (stopKind === "shelter" && legs) {
      const hit = decorBox(Y, legs, "tree") || decorBox(Y, legs, "house");
      if (hit) {
        const res = spotsAround(hit.box, hit.box.card, legDir(hit.L), kinds.length);
        if (res.spots.length >= 2) {
          const sp = res.spots;
          stretchLeg(hit.L, Math.min(...sp.map((s) => s.x)), Math.max(...sp.map((s) => s.x)));
          stops.push({ leg: hit.k, x: sp[0].x, spots: sp.map((s) => ({ leg: hit.k, x: s.x })), action: () => cartBeat(Y, () => shelterBeat(Y, M), sp[0].dir) });
        }
      }
      if (!stops.length) trail(shelterBeat);
    } else if (stopKind === "shelter") {
      trail(shelterBeat);
    } else if (stopKind === "eat") {
      trail(eatBeat);
    } else if (X.P.stick) {
      trail(stickBeat);
    }
    insetLegs(legs);
    return groupPass(C, legs, M, {
      side: X.side, gap: X.P.gap, stand: FR.stand, stops, wait: 10000, maxMs: 16000, edge: 20,
      lag: (i, m) => (backoffOf(m.kind, X.P.gap) / Math.max(20, M[0].a.speed)) * 1000,
      slip: X.P.slip && legs ? { frame: FR.slip, min: 120, who: (m) => m.kind === "sticker" || m.kind === "walkerB" } : undefined,
    });
  }));
}

// ---- the picnic and the shade rest
function clothDecor(X, el) {
  const sp = X.S.cloth;
  return X.run.decorate({
    id: "vt-picnic", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { f: 0, shown: 0 }, pick: onCardEl(el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); box.el.style.transformOrigin = "0 100%"; box.el.style.opacity = box.data.shown ? "" : "0"; },
    grow: (box) => (box.data.shown ? box.el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 600, easing: "ease-out" }) : box.el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "forwards" })),
    leave: fadeOut,
  });
}
function showCloth(X, cloth) {
  if (!cloth || cloth.dead) return;
  cloth.data.shown = 1;
  DECOR.redraw(cloth);
  for (const b of cloth.boxes.values()) b.el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 600, easing: "ease-out" });
}
async function picnicBeat(Y, M, spots, cloth) {
  const { C, S } = Y;
  const by = (k) => M.find((m) => m.kind === k)?.a;
  const face = (a, i) => spots[i].dir;
  if (!(await Y.ctl.parkBehind(spots[0].dir))) return false;
  M.forEach((m, i) => C.pose(m.a, frameFor(m.kind, "stand"), face(m.a, i)));
  showCloth(Y, cloth);
  if (!(await C.wait(700))) return false;
  Y.ctl.setLoad("empty"); // the picnic is on the cloth now, not on the cart
  M.forEach((m, i) => C.pose(m.a, frameFor(m.kind, "sit"), face(m.a, i)));
  if (!(await C.wait(550))) return false;
  const giver = by("sticker") || by("walkerB") || Y.puller;
  const taker = by("walkerC") || by("walkerB") || by("child");
  if (giver && taker) {
    C.pose(giver, frameFor(giver.kind, "sitHold"), giver.d);
    const kid = by("child");
    if (kid) C.pose(kid, frameFor("child", "sitReach"), kid.d);
    const from = onActor(giver, giver.kind === "child" ? [20, 24] : [22, 30]);
    const to = onActor(taker, taker.kind === "child" ? [20, 24] : [22, 30]);
    if (!(await C.toss(S.loaf, 0, from, to, 16, 650, { mid: true }))) return false;
    C.pose(taker, frameFor(taker.kind, "sitHold"), taker.d);
    if (!(await C.wait(500))) return false;
  }
  const eat = M.map((m) => [m.a, frameFor(m.kind, "sitHold"), m.a.d]);
  if (!(await C.hold(eat, 2200))) return false;
  M.forEach((m, i) => C.pose(m.a, frameFor(m.kind, "stand"), face(m.a, i)));
  if (cloth) propSet(Y.run, cloth, 1);
  if (!(await C.wait(650))) return false;
  if (cloth && !cloth.dead) DECOR.retire(cloth);
  Y.ctl.setLoad(cartLoadOf(Y)); // packed up again before they pull on
  Y.ctl.hold();
  return true;
}
function picnicScene(X) {
  if (X.P.shade) return shadeScene(X);
  if (!X.P.cloth) return pullScene(X, X.P.shelter ? "shelter" : "eat");
  const cards = DECOR.forPass(X.run.owner);
  const pool = cards.filter((q) => q.el !== X.st.doorEl && q.el !== X.st.treeEl);
  const from = pool.length ? pool : cards;
  const c = byTop(from, (q) => q.width >= 300)[0] || byTop(from, (q) => q.width >= 200)[0] || pickCard(from, 200);
  if (!c) return pullScene(X, "eat");
  const cloth = clothDecor(X, c.el);
  X.st.cloth = cloth;
  const r = routeToCard(X.run, c.el, X.side, { room: roomOf(X.look), whole: true });
  const legs = r && r.legs.length >= 2 ? r.legs : routeVia(X.run, { side: X.side, room: roomOf(X.look), max: 4, want: new Set([c.el]) });
  const k = legs ? legOnCard(legs, c.el) : -1;
  const box = firstBox(cloth) || (propLeg(X.run, cloth, roomOf(X.look)) || {}).box;
  if (!legs || k < 0 || !box || !legs[k].c) { if (!cloth.dead) DECOR.retire(cloth); return pullScene(X, "eat"); }
  const L = legs[k], narrow = innerWidth < 600;
  const avoid = [];
  const hb = propLive(X.st.house) && firstBox(X.st.house);
  if (hb && hb.card.el === c.el && X.st.doorSpot && X.st.doorSpot.x0 != null) avoid.push({ x: X.st.doorSpot.x0, w: X.S.house.w });
  const tb = propLive(X.st.tree) && firstBox(X.st.tree);
  if (tb && tb.card.el === c.el) avoid.push({ x: tb.x, w: tb.w });
  const res = spotsAround(box, L.c, legDir(L), castOf(X.P, narrow).length, avoid);
  if (res.spots.length < 2) { if (!cloth.dead) DECOR.retire(cloth); return pullScene(X, "eat"); }
  const kinds = castOf(X.P, narrow).slice(0, res.spots.length);
  stretchLeg(L, Math.min(...res.spots.map((s) => s.x)), Math.max(...res.spots.map((s) => s.x)));
  insetLegs(legs);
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
// Heat: rest in the tree's shade, cart parked behind the puller.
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
  insetLegs(legs);
  return castScene(X, legs, (Y) => withCart(Y, kinds.slice(0, res.spots.length), async ({ C, M }) => {
    const stop = {
      leg: k, x: res.spots[0].x,
      spots: res.spots.slice(0, M.length).map((s) => ({ leg: k, x: s.x })),
      action: async () => {
        if (!(await Y.ctl.parkBehind(res.spots[0].dir))) return false;
        M.forEach((m, i) => C.pose(m.a, frameFor(m.kind, "sit"), res.spots[i].dir));
        if (!(await C.wait(3400))) return false;
        M.forEach((m, i) => C.pose(m.a, frameFor(m.kind, "stand"), res.spots[i].dir));
        const ok = await C.wait(400);
        if (ok) Y.ctl.hold();
        return ok;
      },
    };
    return groupPass(C, legs, M, {
      side: X.side, gap: X.P.gap, stand: FR.stand, stops: [stop], wait: 12000, maxMs: 16000,
      lag: (i, m) => (backoffOf(m.kind, X.P.gap) / Math.max(20, M[0].a.speed)) * 1000,
    });
  }));
}

// Door scenes share one staging; narrow cards play along the bottom.
function doorStage(X, kinds, mode) {
  const r = X.st.doorEl && routeToCard(X.run, X.st.doorEl, X.side, { room: roomOf(X.look), whole: true });
  if (r && propLive(X.st.house)) {
    const legs = r.legs, k = r.k, L = legs[k], card = L.c, cx = doorCx(X);
    if (card && card.width >= 300 && cx) {
      stretchLeg(L, card.l + 26, card.r - 26);
      const d0 = legDir(L);
      for (let m = kinds.length; m >= 1; m--) for (const f0 of [d0, -d0]) {
        const ks = kinds.slice(0, m);
        let lead = onLeg(L, cx - f0 * 84);
        const face = Math.sign(cx - lead) || f0;
        lead = onLeg(L, cx - face * 84);
        const spots = [{ leg: k, x: lead }];
        let ok = true;
        for (const kind of ks.slice(1)) {
          const x = lead - face * backoffOf(kind, X.P.gap);
          if (x < Math.min(L.x0, L.x1) + 2 || x > Math.max(L.x0, L.x1) - 2) { ok = false; break; }
          spots.push({ leg: k, x });
        }
        if (!ok) continue;
        const cartX = mode === "home" ? lead + face * 58 : mode === "load" ? lead - face * CART_D : lead + face * CART_D;
        if (cartX - 38 < card.l || cartX + 38 > card.r) continue;
        return { legs, k, L, cx, lead, face, spots, kinds: ks, card };
      }
    }
  }
  const L = edgeLeg(X.side, 20), face = X.side;
  const lead = Math.round(innerWidth / 2 - face * 60);
  const spots = [{ leg: 0, x: lead }], ks = [kinds[0]];
  for (const kind of kinds.slice(1)) {
    const x = lead - face * backoffOf(kind, X.P.gap);
    if (x < 30 || x > innerWidth - 30) break;
    spots.push({ leg: 0, x }); ks.push(kind);
  }
  return { legs: [L], k: 0, L, cx: lead + face * 144, lead, face, spots, kinds: ks, card: null };
}
// ---- dawn: load at the door, then set out
function loadScene(X) {
  const stg = doorStage(X, castOf(X.P, innerWidth < 600), "load");
  return castScene(X, stg.legs, (Y) => withCart(Y, stg.kinds, async ({ C, M }) => {
    const { legs, L, lead, face, spots } = stg;
    insetLegs(legs);
    Y.ctl.setLoad("empty");
    Y.ctl.park(lead - face * CART_D, L.y, face);
    if (!(await Y.ctl.fadeIn(450))) return false;
    return doorStop(C, doorAjar(Y), { hold: async () => {
      doorFrame(Y, 1);
      for (let i = 0; i < M.length; i++) {
        const m = M[i];
        m.g = spots[i].leg;
        if (!(await routeStepIn({ C, L: legs[spots[i].leg] }, m.a, spots[i].x, face, 700))) return false;
      }
      const st2 = M.find((m) => m.kind === "sticker")?.a;
      if (st2) C.pose(st2, FR.reach, face);
      if (!(await C.wait(1000))) return false;
      Y.ctl.setLoad(cartLoadOf(Y));
      if (!(await C.wait(500))) return false;
      C.pose(Y.puller, FR.stand, face); // he lifts the drawbar
      Y.ctl.hold();
      if (!(await C.wait(450))) return false;
      M.forEach((m) => C.pose(m.a, FR.stand, face));
      await $(Promise.all(M.map((m) => C.wait((backoffOf(m.kind, X.P.gap) / Math.max(20, m.a.speed)) * 1000)
        .then((ok) => ok && walkOff(C, legs, m, { speed: m.a.speed, frame: FR.jump })))));
      return true;
    } });
  }));
}
// ---- evening: pushed home and unloaded
function homeScene(X) {
  const stg = doorStage(X, castOf(X.P, innerWidth < 600), "home");
  return castScene(X, stg.legs, (Y) => withCart(Y, stg.kinds, async ({ C, M }) => {
    const { legs, k, L, cx, face, spots } = stg;
    insetLegs(legs);
    Y.ctl.push();
    const pullerM = M[0], stickerM = M.find((m) => m.kind === "sticker");
    const pushWalk = () => walkRoute(C, legs, pullerM, k, spots[0].x, {
      speed: Y.puller.speed, frame: PUSH.jump,
      walk: async (m, L2, to) => {
        const a = m.a, d = legDir(L2), x0 = a.x, ms = Math.max(60, (Math.abs(to - x0) / a.speed) * 1000);
        C.pose(a, { from: PUSH.a, n: 2, ms: 480 }, d);
        const ok = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, to, a.y)], ms);
        a.x = to;
        if (ok) C.pose(a, PUSH.a, d);
        return ok;
      },
    });
    const go = [$(pushWalk())];
    if (stickerM) go.push($(C.wait(600).then((ok) => ok && walkRoute(C, legs, stickerM, k, spots[M.indexOf(stickerM)].x, { speed: stickerM.a.speed, frame: FR.jump }))));
    await $(Promise.all(go));
    Y.ctl.park(Y.cart.x, Y.cart.y, face);
    Y.cart.el.style.opacity = "";
    C.pose(Y.puller, PUSH.a, face);
    const st2 = stickerM?.a;
    if (st2) C.pose(st2, FR.reach, face);
    if (!(await C.wait(800))) return false;
    Y.ctl.setLoad("empty");
    if (!(await setBoots(Y, 1, face))) return false;
    Y.st.homeDone = true;
    if (!(await C.wait(500))) return false;
    const ok = await doorStop(C, doorAjar(Y), { hold: async () => {
      doorFrame(Y, 1);
      if (!(await C.wait(500))) return false;
      return throughDoor(C, Y.puller, cx, false, { L, stand: FR.stand });
    } });
    if (!ok) return false;
    if (st2) await routeStepOut({ C, L }, st2, face);
    return true;
  }));
}
// ---- the small hours: the covered cart check
function checkScene(X) {
  const stg = doorStage(X, ["puller"], "check");
  return castScene(X, stg.legs, (Y) => withCart(Y, ["puller"], async ({ C }) => {
    const { L, lead, face } = stg;
    Y.ctl.park(lead + face * CART_D, L.y, face);
    if (!(await Y.ctl.fadeIn(450))) return false;
    await setBoots(Y, 1, face);
    return doorStop(C, doorAjar(Y), { hold: async () => {
      doorFrame(Y, 1);
      if (!(await routeStepIn({ C, L }, Y.puller, lead, face, 750))) return false;
      C.pose(Y.puller, [FR.reach, FR.look, FR.stand][X.P.step % 3], face);
      if (!(await C.wait(2400))) return false;
      C.pose(Y.puller, FR.stand, face);
      if (!(await C.wait(450))) return false;
      return routeStepOut({ C, L }, Y.puller, face);
    } });
  }));
}
// ---- once home: the quiet doorstep beat, nobody about
function doorstepScene(X) {
  const stg = doorStage(X, ["puller"], "doorstep");
  return castScene(X, stg.legs, (Y) => withCart(Y, ["puller"], async ({ C }) => {
    const { L, lead, face } = stg;
    Y.puller.el.style.opacity = "0";
    Y.ctl.setLoad("empty");
    Y.ctl.park(lead + face * CART_D, L.y, face);
    await setBoots(Y, 1, face);
    if (!(await Y.ctl.fadeIn(600))) return false;
    return C.wait(5200);
  }));
}
// ---- the carriage, its own sequence
async function carriageScene(X) {
  const { run, S, P, ctx, side } = X;
  const lit = P.lantern || lampsLit(ctx);
  const ms = Math.round(((innerWidth + 124) / 95) * 1000);
  return flyby(run, {
    sprite: S.carriage, name: "carriage", dir: side, ms, frames: 4, frameFrom: 0, frameMs: 167,
    path: (t) => ({ u: side > 0 ? t : 1 - t, yv: 88 - 2 * Math.sin(Math.PI * t) }),
    glow: lit ? { size: 36, x: 16, y: 20 } : undefined,
  });
}
const PLAY = {
  check: checkScene, load: loadScene, home: homeScene, picnic: picnicScene, carriage: carriageScene, doorstep: doorstepScene,
  pull: (X) => pullScene(X, X.P.shelter ? "shelter" : undefined),
};

const FORCE = { step: null };
async function play(run, ctx) {
  const S = sprites(), st = run.vt || (run.vt = { step: 0, homeDone: false, doorGen: 0, house: null, doorSpot: null, doorEl: null, tree: null, treeEl: null, boots: null, cloth: null });
  const step = st.step++, side = step % 2 ? -1 : 1;
  st.doorGen++;
  const P = planFor(ctx, { step: FORCE.step != null ? FORCE.step : step, homeDone: st.homeDone });
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  if (!(await run.settle(600))) return;
  const X = { run, S, ctx, P, st, side, look, speed: 64 * k * P.speedK, cycle: 480 / (k * P.speedK) };
  dropCloth(X);
  scenery(X);
  await PLAY[P.scene](X);
  dropCloth(X);
  await run.sleep(120);
}

defineSeason({
  id: "vatertag-de",
  name: "Vatertag",
  since: "0.3.3",
  aka: ["Christi Himmelfahrt", "Herrentag", "Männertag"],
  cultures: ["germany"],
  date: DATE.westernEaster(39),
  region: "nationwide",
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
    VT_PAL, ART, FR, FR_K, PUSH, frameFor, CAST, SCENES, PEOPLE, HEADS, FORCE, sprites,
    PULLER, STICKER, WALKER_B, WALKER_C, CHILD, CART, CART_TARP, CART_WIND, CART_RAIN, CARRIAGE,
    CART_DOWN, CART_TARP_DOWN, CART_EMPTY_DOWN,
    CLOTH, LOAF, STICK, LANTERN, BOOTS, HOUSE, TREE, CART_D, CART_EXT,
    planFor, sceneOf, castOf, backoffOf, spotsAround, stopAtTrail, cartLoadOf,
  },
});
