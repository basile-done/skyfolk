// lilanje-rs: Lilanje, the bark torches of St Peter's Eve in Western Serbia (9 and 10 July: lilas in bundles at a stall, a grandparent buys one for a child, who carries it home unlit; 11 July, dusk and night only: children light their lilas and run in a line past a cattle pen, then a fire burns at a crossroads with singing and dancing while the last torches burn down; 12 July: burnt sticks by a door, and at dusk the youngest light one or two kept-back lilas)
//
// A lila is long strips of cherry or birch bark bent into rings, like a small
// windmill, on a hazel stick. The flame stays at the end of a stick held
// high and forward, clear of faces, hair and clothes; a grown-up walks close
// behind the smallest child. Nobody trips, nothing is thrown, and nobody is
// on or close to the crossroads fire. Fires glow steadily; the smoke is pale.
//   lead (9, 10 July)  Dawn: the stall is set up. By day and at dusk a
//                  grandparent buys a child a lila, carried off unlit like a
//                  windmill. Evening: the two walk home and the child spins
//                  it. Small hours: the covered stall, a late walker. The
//                  stall has four bundles on the 9th, two on the 10th.
//   day  (11 July, dusk and night only)  Dusk: the lilas are lit and the
//                  line runs, whirling them, past a pen where cows wear
//                  flower wreaths. Evening: the crossroads fire, grown-ups
//                  dancing, the torches burning low and out. Small hours
//                  (before the eve): unlit lilas wait by the door.
//   after (12 July)  Dusk: the youngest light one or two kept-back lilas at
//                  the door. Otherwise burnt sticks lean there.
// Weather (the show's own): in rain and snow the line is short, the torches
// hiss with steam and are lit at a porch; in wind the flames lean away and
// the sticks are held higher; on a hot still evening the smoke stands
// straight up.

// ---- art
const LL_PAL = {
  ...PAL, ...EMBER,
  R: "#93402a", // cherry bark
  q: "#c8754a", // its lighter side
  Z: "#a0814e", // hazel
  O: "#ef6a2c", // the flame's edge
  z: "#8d939b", // grey hair
  c: "#cfc6b4", // cloth, cover
  G: "#3f7d45", // leaves
};

// An outline round the outside of a drawing only, so the holes inside the
// bark rings stay open (paint it with ring: false; leave a clear margin).
function rim(rows) {
  const H = rows.length, W = rows[0].length, out1 = new Set(), todo = [];
  const clear = (x, y) => x >= 0 && y >= 0 && x < W && y < H && rows[y][x] === ".";
  const see = (x, y) => { if (clear(x, y) && !out1.has(y * W + x)) { out1.add(y * W + x); todo.push([x, y]); } };
  for (let x = 0; x < W; x++) { see(x, 0); see(x, H - 1); }
  for (let y = 0; y < H; y++) { see(0, y); see(W - 1, y); }
  while (todo.length) { const [x, y] = todo.pop(); see(x - 1, y); see(x + 1, y); see(x, y - 1); see(x, y + 1); }
  const full = (x, y) => y >= 0 && y < H && x >= 0 && x < W && rows[y][x] !== ".";
  return rows.map((r, y) => [...r].map((c, x) => (c === "." && out1.has(y * W + x) && (full(x - 1, y) || full(x + 1, y) || full(x, y - 1) || full(x, y + 1)) ? "o" : c)).join(""));
}
// The lila, 21 × 30: its head (15 × 15, four long bark rings turned like the
// sails of a windmill) on a slanting hazel stick; the grip is at GRIP, the
// hub at HUB. Frames: 0 unlit, 1–2 burning, 3–4 burning in wind (the flames
// lean away from whoever holds it), 5–6 burning low, 7 burnt out.
// One ring of bark, from the hub upwards; the other three are it turned by a
// quarter each.
const SAIL = [[0, -1], [0, -2], [-1, -3], [-1, -4], [-1, -5], [0, -6], [1, -7], [2, -7], [3, -6], [3, -5], [3, -4], [2, -3], [1, -2], [1, -1]];
const HEAD = (() => {
  const g = grid(15, 15);
  let ring = SAIL;
  for (let turn = 0; turn < 4; turn++) {
    ring.forEach(([x, y], i) => px(g, 7 + x, 7 + y, i > 7 ? "R" : "q"));
    ring = ring.map(([x, y]) => [-y, x]);
  }
  px(g, 7, 7, "Z");
  return out(g);
})();
const LW = 21, LH = 30, GRIP = [1, 28], HUB = [11, 15];
// Flame tongues as [x, top, bottom, half width]; `lean` moves the tips forward.
const TONGUES = [[11, 2, 10, 2], [8, 6, 10, 0], [14, 5, 10, 0]];
function lilaFrame(kind, flip = false, lean = 0) {
  const g = grid(LW, LH);
  line(g, GRIP[0], GRIP[1], HUB[0], HUB[1], "Z");
  const burnt = kind === "burnt", low = kind === "low";
  HEAD.forEach((r, y) => [...r].forEach((c, x) => {
    if (c === ".") return;
    const ch = burnt ? (y < 8 ? "k" : "a") : kind === "full" && y < 3 ? "E" : low && y < 3 ? "E" : c;
    px(g, x + HUB[0] - 7, y + HUB[1] - 7, ch);
  }));
  if (kind === "full" || low) {
    for (const [cx, top, base, w] of TONGUES) {
      const t0 = low ? Math.round((top + base) / 2) : top, h = base - t0;
      for (let y = t0; y <= base; y++) {
        const t = (y - t0) / Math.max(1, h), half = Math.round(w * Math.sin(Math.PI * (0.1 + 0.68 * t)));
        const x = cx + Math.round(Math.sin(t * Math.PI * 1.5) * (flip ? -1 : 1) * (1 - t) * 1.3) + Math.round(lean * (1 - t));
        for (let i = -half; i <= half; i++) px(g, x + i, y, Math.abs(i) === half && half > 0 ? "O" : t > 0.5 && Math.abs(i) < half ? "F" : "E");
      }
    }
  }
  if (burnt) { px(g, HUB[0], HUB[1] - 3, "A"); px(g, HUB[0] + 3, HUB[1], "A"); px(g, HUB[0], HUB[1], "A"); }
  return rim(out(g));
}
const LILA = [lilaFrame("off"), lilaFrame("full"), lilaFrame("full", true), lilaFrame("full", false, 3), lilaFrame("full", true, 3),
  lilaFrame("low"), lilaFrame("low", true), lilaFrame("burnt")];
const LILA_FR = { off: 0, lit: 1, wind: 3, low: 5, burnt: 7 };
// One short sheet for each state: the windmill turns on its stick with its
// whole sheet, so a sheet is no longer than the two pictures it swaps.
const LILA_SHEETS = { lilaOff: [0], lilaLit: [1, 2], lilaWind: [3, 4], lilaLow: [5, 6], lilaBurnt: [7] };
// frame f as [sheet, its place in the sheet]
const lilaAt = (f) => { for (const [key, list] of Object.entries(LILA_SHEETS)) if (list.includes(f)) return [key, list.indexOf(f)]; };

// Figures facing right. Children, 12 × 16 (the youngest 12 × 13), in
// everyday summer clothes: H hair, J shirt, L shorts or skirt, B shoes.
// Frames: 0–3 run, 4 jump, 5 slip, 6 stand. The near arm is drawn per sheet:
// "carry" (the hand before the chest), "high" (up and forward) or "top"
// (higher still, for a windy evening).
const KID_TOP = [
  "...HHHH.....", "..HHHHHH....", "..HHssss....", "..Hsskss....", "..Hsssss....", "....ss......",
  "...JJJJ.....", "..JJJJJJ....", "..JJJJJJ....", "..JJJJJJ....", "..sJJJJ.....",
];
const KID_HIPS = ["...LLLL.....", "...LLLL....."];
const KID_LEGS = {
  stand: ["...s..s.....", "...s..s.....", "..BB..BB...."],
  stride: ["...s...s....", "..s.....s...", ".BB.....BB.."],
  tuck: ["..ss..ss....", "..BB..BB....", "............"],
  splay: ["..s....s....", ".s......s...", "BB......BB.."],
};
const ARM = {
  carry: [[8, 8, "J"], [9, 9, "J"], [10, 9, "s"]],
  high: [[8, 7, "J"], [9, 7, "J"], [10, 6, "s"]],
  top: [[8, 7, "J"], [9, 6, "J"], [10, 5, "s"], [10, 4, "s"]],
};
const HAND = { carry: [10, 9], high: [10, 6], top: [10, 4] };
function kidFrames(arm, small) {
  return ["stride", "stand", "stride", "stand", "tuck", "splay", "stand"].map((legs) => {
    // the youngest: a shorter body and legs, the same head
    const body = small ? [...KID_TOP.slice(0, 9), KID_TOP[10], KID_HIPS[0], ...KID_LEGS[legs].slice(1)] : [...KID_TOP, ...KID_HIPS, ...KID_LEGS[legs]];
    const pts = small && arm === "carry" ? ARM.carry.map(([x, y, c]) => [x, y - 1, c]) : ARM[arm];
    return dots(body, pts);
  });
}
const handOf = (arm, small) => (small && arm === "carry" ? [10, 8] : HAND[arm]);
const KIDS = {
  kidA: { H: "a", J: "r", L: "u", B: "k" }, kidB: { H: "b", J: "e", L: "a", B: "k" },
  kidC: { H: "y", J: "u", L: "l", B: "a" }, kidD: { H: "k", J: "y", L: "d", B: "a" },
};
const SMALL = { young: { H: "b", J: "v", L: "r", B: "a" }, young2: { H: "a", J: "w", L: "e", B: "k" } };

// Grown-ups, 13 × 20. Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 an arm
// up, 8 both arms out (the dance).
const MAN_TOP = [
  "....HHHH.....", "...HHHHHH....", "...Hssss.....", "...Hsskss....", "....ssss.....", ".....ss......",
  "...JJJJJ.....", "..JJJJJJJ....", "..JJJJJJJ....", "..JJJJJJJ....", "..JJJJJJJ....", "..sJJJJJs....",
];
const MAN_LEGS = { stand: ["...LL.LL.....", "...LL.LL.....", "...LL.LL....."], stride: ["..LL...LL....", "..LL....LL...", ".LL.....LL..."] };
const WOMAN_LEGS = { stand: ["..LLLLLLL....", "....s.s......", "....s.s......"], stride: ["..LLLLLLL....", "...s...s.....", "..s.....s...."] };
function adultFrames(woman) {
  const L = woman ? WOMAN_LEGS : MAN_LEGS;
  const hips = woman ? ["..LLLLL......", "..LLLLLL.....", "..LLLLLLL...."] : ["...LLLLL.....", "...LL.LL.....", "...LL.LL....."];
  const top = woman ? fr(MAN_TOP, { 1: "..HHHHHHH....", 2: "..HHssss.....", 3: ".HHHsskss....", 4: ".HH.ssss....." }) : MAN_TOP;
  const make = (legs, extra = [], cut = []) => {
    const rows = dots([...top, ...hips, ...L[legs], legs === "stride" ? ".BB.....BB..." : "...BB.BBB...."], cut);
    return dots(rows, extra);
  };
  const up = [[9, 8, "J"], [10, 7, "J"], [11, 6, "J"], [11, 5, "s"]];
  return [make("stride"), make("stand"), make("stride"), make("stand"), make("stride"), make("stride"), make("stand"),
    make("stand", up), make("stand", [...up, [1, 8, "J"], [0, 7, "J"], [0, 6, "J"], [0, 5, "s"]])];
}
const ADULTS = {
  granny: [true, { H: "z", J: "e", L: "a", B: "k" }], grandpa: [false, { H: "z", J: "l", L: "a", B: "k" }],
  seller: [false, { H: "a", J: "w", L: "u", B: "k" }], woman: [true, { H: "a", J: "r", L: "u", B: "k" }],
  man: [false, { H: "b", J: "g", L: "a", B: "k" }],
};
const ELDERS = ["granny", "grandpa"];

// Cows with a wreath of flowers round the neck, behind a plank fence.
// 26 × 19; `up`: the head lifted.
function cow(up, hide, patch) {
  const g = grid(26, 19), [P, H] = pen(g);
  for (let y = 6; y <= 12; y++) H(y === 6 || y === 12 ? 3 : 2, 16, y, hide);
  for (const [x, y] of [[4, 7], [5, 7], [6, 7], [4, 8], [5, 8], [6, 8], [7, 8], [5, 9], [11, 9], [12, 9], [10, 10], [11, 10], [12, 10], [13, 7]]) P(x, y, patch);
  P(1, 7, "a"); P(1, 8, "a"); P(1, 9, "a"); P(1, 10, "a"); P(1, 11, "k"); P(0, 11, "k");
  for (const x of [3, 6, 12, 15]) for (let y = 13; y <= 18; y++) { P(x, y, y === 18 ? "k" : hide); P(x + 1, y, y === 18 ? "k" : hide); }
  P(8, 13, "s"); P(9, 13, "s");
  const dy = up ? -2 : 0;
  for (let y = 6; y <= 9; y++) H(15, 18, y + dy, hide);
  for (let y = 3; y <= 9; y++) H(18, 23, y + dy, hide);
  H(21, 25, 8 + dy, "s"); H(21, 25, 9 + dy, "s"); H(21, 24, 10 + dy, "s"); P(24, 8 + dy, "k");
  P(21, 5 + dy, "k"); P(18, 2 + dy, "c"); P(18, 1 + dy, "c"); P(22, 2 + dy, "c"); P(22, 1 + dy, "c"); P(16, 3 + dy, patch); P(17, 3 + dy, patch); P(17, 4 + dy, patch);
  // the wreath: leaves with red, yellow and white blooms round the neck
  [[15, 4, "G"], [16, 5, "r"], [16, 6, "G"], [17, 7, "y"], [17, 8, "G"], [18, 9, "n"], [19, 10, "r"], [20, 11, "G"], [21, 11, "y"], [16, 4, "n"], [17, 6, "r"], [18, 10, "G"]].forEach(([x, y, c]) => P(x, y + dy, c));
  return out(g);
}
function penFrame(up) {
  let g = stamp(blank(60, 21), cow(false, "b", "w"), 2, 1);
  g = stamp(g, mirror(cow(up, "w", "k")), 32, 1);
  const G = g.map((r) => [...r]), [, H, V] = pen(G);
  H(0, 59, 15, "l"); H(0, 59, 16, "a"); H(0, 59, 19, "l");
  for (const x of [0, 29, 58]) { V(x, 12, 20, "l"); V(x + 1, 12, 20, "a"); }
  return out(G);
}
const PEN = [penFrame(false), penFrame(true)];

// The stall, 100 × 37: a plank counter with a tied bundle of lilas standing at
// each end. Frames: 0 bare, 1 two lilas in a bundle (the 10th), 2 three (the
// 9th), 3 covered with a cloth.
const headAt = (g, hx, hy, ink = (c) => c) => HEAD.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, hx + x, hy + y, ink(c, y))));
function bundle(g, x, n) {
  const [P] = pen(g);
  const heads = n === 3 ? [[0, 12], [19, 12], [10, 0]] : [[2, 9], [17, 5]];
  for (const [hx, hy] of heads) line(g, x + 16, 35, x + hx + 7, hy + 7, "Z");
  for (const [hx, hy] of heads) headAt(g, x + hx, hy);
  for (let i = 14; i <= 18; i++) P(x + i, 31, "y");
}
function stallFrame(n) {
  const g = grid(100, 37), [, H, V] = pen(g);
  if (n === 3) {
    for (let y = 20; y <= 33; y++) H(35 + (y < 22 ? 3 : 0), 64 - (y < 22 ? 3 : 0), y, y % 5 === 4 ? "g" : "c");
    H(42, 57, 19, "c");
  } else { H(37, 62, 25, "l"); H(37, 62, 26, "a"); for (let y = 27; y <= 32; y++) H(40, 59, y, y % 3 === 0 ? "a" : "b"); }
  for (const x of [39, 59]) { V(x, 27, 36, "a"); V(x + 1, 27, 36, "a"); }
  if (n === 1 || n === 2) { bundle(g, 1, n + 1); bundle(g, 65, n + 1); }
  return rim(out(g));
}
const STALL = [stallFrame(0), stallFrame(1), stallFrame(2), stallFrame(3)];

// A porch, 60 × 48: a tiled roof on two tall posts, open below, well above
// any raised flame.
function porchArt() {
  const g = grid(60, 48), [P, H, V] = pen(g);
  for (let y = 0; y < 6; y++) for (let x = 7 - y; x <= 52 + y; x++) P(x, y, y === 5 ? "d" : (x + (y >> 1) * 2) % 5 === 0 ? "d" : "R");
  H(2, 57, 6, "a");
  for (const x of [3, 54]) { V(x, 7, 47, "l"); V(x + 1, 7, 47, "b"); V(x + 2, 7, 47, "a"); }
  H(6, 9, 9, "a"); H(50, 53, 9, "a");
  return out(g);
}
const PORCH = porchArt();

// A front door under a small eave, 58 × 35, with room beside it for sticks.
// Frames: 0 two unlit lilas lean there; 1 two burnt sticks; 2 one.
function doorFrame(n) {
  const g = grid(58, 35), [P, H, V] = pen(g);
  for (let y = 1; y < 5; y++) H(5 - y, 20 + y, y, y === 4 ? "d" : "R");
  for (let y = 5; y < 34; y++) H(3, 21, y, "w");
  for (let y = 10; y < 33; y++) H(7, 18, y, y % 7 === 3 ? "a" : "b");
  H(7, 18, 9, "a"); V(6, 9, 32, "a"); V(19, 9, 32, "a"); P(16, 22, "y"); H(2, 22, 33, "c");
  const stick = (x, top, burnt) => {
    line(g, x - 2, 34, x + 9, top + 7, "Z");
    headAt(g, x + 2, top, burnt ? (c, y) => (y < 8 ? "k" : "a") : undefined);
  };
  if (n === 0) { stick(24, 9, false); stick(39, 14, false); }
  if (n === 1 || n === 2) stick(24, 12, true);
  if (n === 1) stick(39, 16, true);
  return rim(out(g));
}
const DOOR = [doorFrame(0), doorFrame(1), doorFrame(2)];
const DOOR_X = 26; // the middle of the door in its box (px)

// The crossroads fire, 24 × 20: logs, two shapes of the same steady blaze,
// embers; and the signpost beside it, its blank arms pointing three ways.
function fireFrame(kind, flip) {
  const g = grid(24, 20), [P, H] = pen(g);
  if (kind === "flame") {
    for (const [cx, top, w] of [[11, 0, 6], [6, 6, 3], [17, 5, 3]]) for (let y = top; y <= 16; y++) {
      const t = (y - top) / (16 - top), half = Math.round(w * Math.pow(t, 0.7)), dx = Math.round(Math.sin(t * Math.PI * 1.6) * 1.6 * (1 - t));
      for (let i = -half; i <= half; i++) P(cx + dx + i, y, Math.abs(i) >= half - 0 && half > 1 ? "O" : t > 0.5 && Math.abs(i) < half - 2 ? "F" : "E");
    }
  }
  line(g, 2, 18, 17, 14, "a"); line(g, 2, 19, 17, 15, "b"); line(g, 6, 14, 21, 18, "a"); line(g, 6, 15, 21, 19, "b");
  H(3, 20, 19, "a");
  if (kind === "embers") for (const [x, y, c] of [[9, 16, "E"], [10, 17, "F"], [12, 16, "E"], [13, 18, "E"], [7, 18, "E"], [15, 17, "F"], [11, 15, "A"], [14, 15, "A"]]) P(x, y, c);
  const rows = out(g);
  return flip ? mirror(rows) : rows;
}
const FIRE = [fireFrame("flame"), fireFrame("flame", true), fireFrame("embers")];
const FIRE_FRAMES = { flames: [0, 2], embers: 2 };
const SIGN = (() => {
  const g = grid(14, 30), [P, H, V] = pen(g);
  V(6, 2, 29, "l"); V(7, 2, 29, "a");
  const board = (x0, x1, y, dir) => { for (let i = 0; i < 4; i++) H(x0, x1, y + i, i === 3 ? "b" : "l"); const tip = dir > 0 ? x1 + 1 : x0 - 1; P(tip, y + 1, "l"); P(tip, y + 2, "l"); };
  board(7, 12, 3, 1); board(1, 6, 9, -1); board(4, 9, 15, 1);
  H(4, 9, 29, "a");
  return out(g);
})();
const NOTE = ["...kk", "...kn", "...k.", "...k.", ".kkk.", "kkkk.", ".kk.."];
const COIN = [["yy", "yy"]];

const sheet = (frames) => ({ frames, pal: LL_PAL });
const over = (frames) => ({ frames, pal: LL_PAL, ring: false });
const figures = () => {
  const art = {};
  for (const [who, map] of Object.entries(KIDS)) for (const arm of Object.keys(ARM)) art[`${who}_${arm}`] = sheet(tint(kidFrames(arm, false), map));
  for (const [who, map] of Object.entries(SMALL)) for (const arm of Object.keys(ARM)) art[`${who}_${arm}`] = sheet(tint(kidFrames(arm, true), map));
  for (const [who, [woman, map]] of Object.entries(ADULTS)) art[who] = sheet(tint(adultFrames(woman), map));
  return art;
};
const LOOK_FRAMES = { kid: kidFrames("carry", false), young: kidFrames("carry", true), man: adultFrames(false), woman: adultFrames(true) };
const ART = {
  ...figures(),
  ...Object.fromEntries(Object.entries(LOOK_FRAMES).flatMap(([k, f]) => [
    [`${k}Snow`, over(snowTop(f, { rel: true, maxRow: 2 }))], [`${k}Shades`, over(shadesOn(f, shadesAt([], true)))],
  ])),
  ...Object.fromEntries(Object.entries(LILA_SHEETS).map(([key, list]) => [key, over(list.map((i) => LILA[i]))])),
  pen: sheet(PEN), stall: over(STALL), porch: sheet([PORCH]), door: over(DOOR),
  fire: sheet(FIRE), sign: sheet([SIGN]), note: over([NOTE]), coin: sheet(COIN),
};
const sprites = lazyArt(ART);
const lookKey = (who) => (who in SMALL ? "young" : who in KIDS ? "kid" : ADULTS[who][0] ? "woman" : "man");

// ---- the story's choices (pure; unit-tested)
function sceneOf(ctx) {
  const ph = ctx.phase, small = smallHours(ctx);
  if (ctx.part === "lead") return small ? "rest" : ph === "dawn" ? "setup" : ph === "night" ? "home" : "buy";
  if (ctx.part === "after") return ph === "dusk" ? "again" : "sticks";
  if (small) return "ready";
  return ph === "night" ? "fire" : ph === "dusk" ? "run" : "ready";
}
function plan(ctx, width = 1280) {
  const scene = sceneOf(ctx), f = ctx.family, wet = f === "rain" || f === "storm" || f === "snow", short = wet || f === "exceptional";
  const wind = windOf(ctx), windy = wind >= 2;
  const kids = scene === "run" ? (short ? 2 : width >= 1000 ? 5 : width >= 700 ? 4 : 3)
    : scene === "fire" ? (short || width < 700 ? 1 : 2)
    : scene === "again" ? (short || width < 700 ? 1 : 2) : 0;
  return {
    scene, kids, wet, short, windy,
    arm: windy ? "top" : "high",
    flame: windy ? "wind" : "lit",
    hiss: wet,
    smoke: ctx.band === "hot" && !windy && !wet,
    porch: scene === "run" && wet,
    pen: scene === "run" && !short,
    bundles: ctx.daysToDay >= 2 ? 2 : 1, // bundles on each side of the stall
    glow: f === "fog" ? 62 : 44,
    fireScale: ctx.band === "hot" ? 0.85 : f === "rain" ? 0.85 : 1,
    back: ctx.band === "hot" ? 14 : 0,
  };
}

// ---- figures and their lilas
// Room a child with a raised lila needs over a card (px).
const ROOM = 96;
const px2 = (v) => 2 * v;
const CHILD = { name: "child" }; // the actor the self-test looks for

function member(X, who, o = {}) {
  const { C, run, S, look } = X, kid = who in KIDS || who in SMALL, key = lookKey(who), arm = o.arm || "carry";
  const sp = kid ? S[`${who}_${arm}`] : S[who];
  // hands full of lila: a child carries no umbrella
  const l = look.acc === "umbrella" && kid ? { ...look, acc: null } : look;
  const name = o.name || (kid ? CHILD.name : ELDERS.includes(who) ? "grandparent" : who === "seller" ? "seller" : "villager");
  const a = C.actor(sp, name, {
    speed: o.speed, cycle: o.cycle,
    dress: (el) => LOOKS.dress(run, el, l, { umbrella: [0, -22], strips: { snow: S[`${key}Snow`], shades: S[`${key}Shades`] }, mouth: kid ? [5, 9] : [5, 10] }),
  });
  return { a, who, kid, small: who in SMALL, arm };
}
// Where the lila's box sits on a child: the grip in the hand.
function rigAt(m, arm) {
  const [hx, hy] = handOf(arm, m.small);
  return [px2(hx + 1 - GRIP[0]), px2(hy + 1 - GRIP[1])];
}
const HUB_PX = [2 * HUB[0], 2 * HUB[1]];
function giveLila(X, m, f = LILA_FR.off) {
  const { run, S } = X, sp = S.lilaOff, [x, y] = rigAt(m, m.arm);
  m.a.el.fl.insertAdjacentHTML("beforeend", `<div data-look="lila" style="position:absolute;left:${x}px;top:${y}px;width:${sp.w}px;height:${sp.h}px;transform-origin:${2 * GRIP[0]}px ${2 * GRIP[1]}px"></div>`);
  m.rig = m.a.el.fl.lastElementChild;
  drawLila(X, m, f);
  run.fx(m.rig, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: "backwards" });
  return m.rig;
}
const isLit = (f) => f >= LILA_FR.lit && f < LILA_FR.burnt;
function lilaHtml(X, f) {
  const [key, i] = lilaAt(f), sp = X.S[key];
  return `<div class="ll-t" style="position:absolute;inset:0">${isLit(f) ? steadyGlowHtml(f >= LILA_FR.low ? X.P.glow - 12 : X.P.glow, HUB_PX[0], HUB_PX[1] - 6, { opacity: 0.85 }) : ""}${frameHtml(sp, i, 0, 0)}</div>`;
}
function animateLila(X, el, f) {
  if (isLit(f)) X.run.loop(el.querySelector("img"), X.S[lilaAt(f)[0]].w, 1500, 2, 0);
}
function drawLila(X, m, f) {
  m.f = f;
  m.rig.innerHTML = lilaHtml(X, f);
  animateLila(X, m.rig, f);
}
// The lila to another frame by a slow cross-fade: a flame comes up, sinks or
// goes out without any jump in brightness.
async function lilaTo(X, m, f, ms = 900) {
  if (!m.rig || m.f === f) return true;
  const old = m.rig.querySelector(".ll-t");
  m.f = f;
  m.rig.insertAdjacentHTML("beforeend", lilaHtml(X, f));
  const nu = m.rig.lastElementChild;
  animateLila(X, nu, f);
  X.run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, fill: "backwards" });
  X.run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => old.remove(), () => {});
  return X.C.wait(ms);
}
// Raise the arm (the other sheet of the same child), the lila with it.
function raise(X, m, arm) {
  m.arm = arm;
  X.C.swap(m.a, X.S[`${m.who}_${arm}`]);
  if (m.rig) { const [x, y] = rigAt(m, arm); m.rig.style.left = `${x}px`; m.rig.style.top = `${y}px`; }
}
// The stick waved gently (wide: whirled), always forward of the face.
function wave(X, m, wide = false) {
  if (!m.rig) return;
  if (m.anim) m.anim.cancel();
  const kf = wide
    ? [{ transform: "translate(0px,0px) rotate(-6deg)" }, { transform: "translate(4px,-3px) rotate(4deg)" }, { transform: "translate(6px,1px) rotate(14deg)" }, { transform: "translate(2px,3px) rotate(6deg)" }, { transform: "translate(0px,0px) rotate(-6deg)" }]
    : [{ transform: "rotate(-4deg)" }, { transform: "rotate(7deg)" }, { transform: "rotate(-4deg)" }];
  m.anim = X.run.fx(m.rig, kf, { duration: wide ? 900 : 1300, iterations: Infinity, easing: wide ? "linear" : "ease-in-out" });
}
// Steam from a hissing torch, or a thin straight thread of pale smoke.
function fumes(X, m) {
  const { run, P } = X;
  if (!P.hiss && !P.smoke) return;
  let n = 0;
  follow(run, m.a.el, (at) => {
    if (!at || !m.rig || !isLit(m.f) || !shown(m.a.el) || n++ % 2) return;
    const p = onActor(at, [parseFloat(m.rig.style.left) + HUB_PX[0], parseFloat(m.rig.style.top) + 8]);
    puff(run, p.x, p.y, P.hiss ? { n: 3, spread: 8, colour: "#cdd5df", dy: -9, ms: 900 } : { n: 2, spread: 1, colour: "#c9c4bc", dx: 0, dy: -18, ms: 1400 });
  }, P.hiss ? 350 : 500);
}
async function light(X, m) {
  if (!m.rig) return true;
  const ok = await lilaTo(X, m, LILA_FR[X.P.flame]);
  wave(X, m);
  fumes(X, m);
  return ok;
}

// ---- things that stay on the cards, one of each for the window
function roomy(run, need, room = ROOM) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= need && c.room >= room);
  return pickCard(cards, need, { room, own: ownCard(run) });
}
function stand(X, key, sp, o = {}) {
  const { run, st } = X;
  if (propLive(st[key])) return st[key];
  const c = roomy(run, o.need || sp.w + 60, o.room || Math.max(ROOM, sp.h));
  if (!c) return null;
  st[key] = run.decorate({
    id: `lile-${key}`, zone: "centre-top", at: o.at, w: sp.w, h: sp.h, inset: 8, sink: 2, pick: onCardEl(c.el),
    data: { f: o.f || 0, ...o.data }, grow: fadeIn, leave: fadeOut,
    draw: o.draw ? (box) => o.draw(box) : (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { cls: `ll-${key}` }); },
  });
  return st[key];
}
const KEEPS = { buy: ["stall"], setup: ["stall"], home: [], rest: ["stall"], run: ["pen", "porch"], fire: ["fire"], ready: ["door"], sticks: ["door"], again: ["door"] };
function tidy(st, scene) {
  for (const k of ["stall", "pen", "porch", "fire", "door"]) if (!KEEPS[scene].includes(k) && st[k]) { if (!st[k].dead) DECOR.retire(st[k]); st[k] = null; }
}
// A thing just put on a card may not have its box yet: wait a moment for it,
// so that the route and the places are taken from where it really stands.
async function boxed(X, d) {
  for (let i = 0; i < 12 && d && !d.dead && !firstBox(d); i++) if (!(await X.run.sleep(150))) return false;
  return !X.run.dead;
}
// The route through the card a thing stands on (or any route with room).
function routeFor(X, d, o = {}) {
  const b = firstBox(d);
  const r = b && routeToCard(X.run, b.card.el, X.side, { room: ROOM, whole: o.whole });
  if (r) return { legs: r.legs, k: r.k, box: b };
  const legs = routeVia(X.run, { side: X.side, room: ROOM, max: 3 });
  return { legs, k: 0, box: null };
}
const scene = (X, legs, speed, script) => castPass(X.run, { side: X.side, legs, stand: 6, speed, cycle: speed > 75 ? 340 : 480 },
  (C, walked) => script({ ...X, C }, walked));

// ---- 9 and 10 July
const coinToss = (X, from, to) => X.C.toss(X.S.coin, 0, from, to, 18, 500);
async function buy(X) {
  const { run, S, P, side } = X, sp = S.stall, full = P.bundles;
  const d = stand(X, "stall", sp, {
    need: sp.w + 70, at: side > 0 ? 0.7 : 0.3, f: full, data: { seller: true },
    draw: (box) => {
      const b = box.data;
      box.el.innerHTML = (b.seller ? frameHtml(S.seller, 6, sp.w / 2 - S.seller.w / 2, sp.h - S.seller.h - 2, { cls: "ll-seller" }) : "")
        + frameHtml(sp, b.f, 0, 0, { cls: "ll-stall" });
    },
  });
  if (d) { d.data.seller = true; d.data.f = full; DECOR.redraw(d); }
  if (!(await boxed(X, d))) return;
  const { legs, k, box } = routeFor(X, d, { whole: true });
  return scene(X, legs, 60, async (Y, walked) => {
    const { C } = Y;
    const kid = member(Y, "kidA", { speed: 60 }), gran = member(Y, "granny", { speed: 60 });
    if (!walked || !box) { // no stall on a card: the two walk by with the lila
      giveLila(Y, kid);
      await Promise.all([C.stroll(kid.a, side, 11000), C.wait(900).then((ok) => ok && C.stroll(gran.a, side, 11000))]);
      return;
    }
    const L = walked[k], d0 = legDir(L), edge = d0 > 0 ? box.x : box.x + box.w;
    const kx = onLeg(L, edge + d0 * 18), gx = onLeg(L, edge - d0 * 12);
    const come = await Promise.all([walkRoute(C, walked, kid, k, kx), C.wait(700).then((ok) => ok && walkRoute(C, walked, gran, k, gx))]);
    if (!come.every(Boolean)) return;
    C.pose(kid.a, 6, d0); C.pose(gran.a, 6, d0);
    if (!(await C.wait(900))) return;
    C.pose(gran.a, 7, d0);
    if (!(await coinToss(Y, { x: gran.a.x + d0 * 12, y: L.y - 26 }, { x: box.x + box.w / 2, y: L.y - 26 }))) return;
    C.pose(gran.a, 6, d0);
    if (d) propSet(run, d, { f: full - 1 });
    C.pose(kid.a, 6, -d0);
    giveLila(Y, kid);
    bob(run, kid.a, [0, -3, 0, -3, 0], 700);
    if (!(await C.wait(1800))) return;
    wave(Y, kid);
    if (!(await C.wait(1400))) return;
    await Promise.all([walkOff(C, walked, kid), C.wait(800).then((ok) => ok && walkOff(C, walked, gran))]);
  });
}
async function setup(X) {
  const { run, S, P, side } = X, sp = S.stall;
  const d = stand(X, "stall", sp, { need: sp.w + 70, at: side > 0 ? 0.6 : 0.4 });
  if (d) { d.data.seller = false; propSet(run, d, 0, false); }
  if (!(await boxed(X, d))) return;
  const { legs, k, box } = routeFor(X, d, { whole: true });
  return scene(X, legs, 60, async (Y, walked) => {
    const { C } = Y, m = member(Y, "seller", { speed: 60 });
    if (!walked || !box) { await C.stroll(m.a, side, 11000); return; }
    const L = walked[k], d0 = legDir(L), edge = d0 > 0 ? box.x : box.x + box.w;
    if (!(await walkRoute(C, walked, m, k, onLeg(L, edge - d0 * 2)))) return;
    for (let n = 1; n <= P.bundles; n++) {
      C.pose(m.a, 7, d0);
      if (!(await C.wait(900))) return;
      if (d) propSet(run, d, n);
      C.pose(m.a, 6, d0);
      if (!(await C.wait(900))) return;
    }
    if (!(await C.wait(1800))) return;
    await walkOff(C, walked, m);
  });
}
async function home(X) {
  const { run, side } = X;
  const legs = routeVia(run, { side, room: ROOM, max: 3 });
  return scene(X, legs, 55, async (Y) => {
    const { C } = Y;
    const kid = member(Y, "kidA", { speed: 55 }), gran = member(Y, "granny", { speed: 55 });
    giveLila(Y, kid);
    const g = legs ? legs[0] : null, len = g ? Math.abs(g.x1 - g.x0) : innerWidth;
    const stops = [{ leg: 0, x: g ? g.x0 + legDir(g) * len * 0.6 : innerWidth / 2, action: async () => {
      wave(Y, kid, true); // the unlit head turning like a little windmill
      await C.wait(2600);
      wave(Y, kid);
    } }];
    await groupPass(C, legs, [kid, gran], { side, gap: 34, stops, stand: 6 });
  });
}
async function rest(X) {
  const { run, S, side } = X, sp = S.stall;
  const d = stand(X, "stall", sp, { need: sp.w + 70, at: side > 0 ? 0.6 : 0.4, f: 3 });
  if (d) { d.data.seller = false; propSet(run, d, 3, false); }
  if (!(await boxed(X, d))) return;
  const { legs } = routeFor(X, d, { whole: true });
  return scene(X, legs, 40, async (Y) => {
    const m = member(Y, "grandpa", { speed: 40 });
    await groupPass(Y.C, legs, [m], { side, stand: 6 });
  });
}

// ---- 11 July
const LINE = ["kidA", "kidB", "kidC", "kidD"];
// The line, biggest first, the youngest last with a grandparent close behind.
const lineOf = (n) => [...LINE.slice(0, n - 1), "young"];
async function runLine(X) {
  const { run, S, P, side } = X;
  const pen = P.pen ? stand(X, "pen", S.pen, { need: S.pen.w + 80, at: 0.5 }) : null;
  const porch = P.porch ? stand(X, "porch", S.porch, { need: S.porch.w + 80, at: side > 0 ? 0.6 : 0.4 }) : null;
  const thing = porch || pen;
  if (!(await boxed(X, thing))) return;
  let route = routeFor(X, thing, { whole: true });
  // The lighting is at the porch, so the whole short line stays on its card;
  // without one, on the first card of the route.
  if (porch && route.box) route = { ...route, legs: [cardLeg(route.box.card, side, 14)], k: 0 };
  const legs = route.legs, speed = P.short ? 70 : 92;
  if (pen && !run.llPen) {
    run.llPen = true;
    run.later(5000, () => propLive(pen) && propSet(run, pen, 1, false));
  }
  return scene(X, legs, speed, async (Y) => {
    const { C } = Y, g = legs ? legs[0] : null, len = g ? Math.abs(g.x1 - g.x0) : innerWidth * 0.8;
    const n = Math.max(2, Math.min(P.kids, Math.floor((len - 60) / 46) + 1));
    const gap = Math.max(44, Math.min(54, (len - 50) / n));
    const M = lineOf(n).map((who) => member(Y, who, { speed, cycle: 340 }));
    M.forEach((m) => giveLila(Y, m));
    const gran = member(Y, "grandpa", { speed, cycle: 340 });
    const d0 = g ? legDir(g) : side;
    let lx = g ? g.x0 + d0 * Math.min(len - 8, (n - 1) * gap + 56) : innerWidth / 2 + d0 * 60;
    if (porch && route.box) lx = onLeg(g, route.box.x + route.box.w / 2 - d0 * 14);
    const whirlLeg = legs ? Math.min(legs.length - 1, 1) : 0, wl = legs && legs[whirlLeg];
    const stops = [{ leg: 0, x: lx, action: async () => {
      for (const m of M) {
        raise(Y, m, P.arm);
        light(Y, m);
        if (!(await C.wait(280))) return;
      }
      await C.wait(1300);
    } }];
    const wx = wl ? (whirlLeg ? wl.x0 + legDir(wl) * Math.min(Math.abs(wl.x1 - wl.x0) - 8, (n - 1) * gap + 60) : wl.x1 - legDir(wl) * 20) : innerWidth * (side > 0 ? 0.8 : 0.2);
    if (!P.short && (!wl || Math.abs(wx - (whirlLeg ? wl.x0 : lx)) > 40)) stops.push({ leg: whirlLeg, x: wx, action: async () => {
      M.forEach((m) => wave(Y, m, true));
      await C.wait(2600);
      M.forEach((m) => wave(Y, m));
    } });
    await groupPass(C, legs, [...M, gran], { side, gap, stops, stand: 6,
      // the grown-up stays right at the youngest's back
      lag: (i) => ((i === n ? 34 : gap) / speed) * 1000 });
  });
}
async function crossroads(X) {
  const { run, S, P, st, side } = X, fire = S.fire, sign = S.sign, w = fire.w + 2 * (sign.w + 2);
  if (!propLive(st.fire)) {
    const c = roomy(run, w + 150) || roomy(run, w + 80);
    if (c) st.fire = emberFire(run, c, {
      id: "lile-fire", sprite: fire, frames: FIRE_FRAMES, lit: FIRE, state: "flames", w, h: Math.max(sign.h, fire.h + 24), glow: 84, scale: P.fireScale,
      glowAt: [fire.w / 2, fire.h * 0.7], smokeAt: [fire.w / 2, 8], grow: fadeIn, leave: fadeOut, step: 900,
      more: (box) => frameHtml(sign, 0, 0, box.h - sign.h, { cls: "ll-sign" }),
    });
  }
  if (!(await boxed(X, st.fire))) return;
  const b = firstBox(st.fire);
  const c = b && b.card;
  const legs = c ? [cardLeg(c, 1, 14)] : null;
  return scene(X, legs, 55, async (Y) => {
    const { C } = Y, cx = b ? b.x + b.w / 2 : 0;
    // Places beside the fire and its signpost, never close to the flames:
    // the dancers inner, the grown-ups next, the children with their torches
    // outermost and turned away, so no flame is held towards anybody.
    const cast = [["woman", -1, 0], ["man", 1, 0], ["granny", -1, 40], ["young", -1, 76], ["kidB", 1, 46]].filter(([who]) => (P.kids > 1 || who !== "kidB"));
    const M = [];
    for (const [who, s, out1] of cast) {
      const x = legs ? cx + s * (w / 2 + 10 + P.back + out1) : innerWidth / 2 + s * (70 + out1);
      if (c && (x < c.l + 12 || x > c.r - 12)) continue;
      const m = member(Y, who, { speed: 55, arm: who in KIDS || who in SMALL ? P.arm : undefined });
      m.side = s;
      m.x = x;
      if (m.kid) { giveLila(Y, m, LILA_FR[P.flame]); wave(Y, m); fumes(Y, m); }
      M.push(m);
    }
    if (!M.length) return;
    const g = legs && legs[0];
    const ys = g ? g.y : innerHeight - 2;
    // The grown-ups walk up from the card's ends, the inner ones first; then
    // each child comes down at its own place, turned away from the fire.
    const enter = async (m, i) => {
      const face = m.kid ? m.side : -m.side;
      if (!(await C.wait(m.kid ? 2600 + i * 200 : i * 350))) return false;
      if (m.kid) {
        if (g) { if (!(await C.drop(m.a, g, m.x, face))) return false; } else C.place(m.a, m.x, ys, face);
      } else {
        const ex = g ? (m.side < 0 ? g.x0 : g.x1) : (m.side < 0 ? -20 : innerWidth + 20);
        if (g) { if (!(await C.drop(m.a, g, ex, face))) return false; } else C.place(m.a, ex, ys, face);
        if (!(await C.walk(m.a, g, m.x))) return false;
      }
      C.pose(m.a, 6, face);
      return true;
    };
    if (!(await Promise.all(M.map(enter))).every(Boolean)) return;
    const dancers = M.filter((m) => !m.kid && !ELDERS.includes(m.who)), kids = M.filter((m) => m.kid);
    for (let beat = 0; beat < 10; beat++) {
      for (const m of dancers) {
        C.pose(m.a, beat % 2 ? 8 : 7, -m.side);
        bob(run, m.a, [0, beat % 2 ? 5 : -5, 0], 800, "X");
        if (beat % 2 === 0) rise(run, run.stage, S.note, m.a.x, m.a.y - m.a.h - 2, { clear: true, up: 24, dx: -m.side * 10, ms: 1500 });
      }
      if (beat === 4) kids.forEach((m) => lilaTo(Y, m, LILA_FR.low, 1500));
      if (beat === 8) kids.forEach((m) => lilaTo(Y, m, LILA_FR.burnt, 1800));
      if (!(await C.wait(850))) return;
    }
    if (!(await C.wait(900))) return;
    await Promise.all(M.map(async (m, i) => {
      if (!(await C.wait(m.kid ? 0 : 900 + i * 150))) return false;
      return C.exit(m.a, m.side);
    }));
  });
}
// The door: the lilas waiting, or the burnt sticks.
function doorStand(X, f) {
  const d = stand(X, "door", X.S.door, { need: X.S.door.w + 120, at: X.side > 0 ? 0.3 : 0.7 });
  if (d) propSet(X.run, d, f, false);
  return d;
}
async function atDoor(X, frame, who, act) {
  const d = doorStand(X, frame), { side } = X;
  if (!(await boxed(X, d))) return;
  const { legs, k, box } = routeFor(X, d, { whole: true });
  return scene(X, legs, 45, async (Y, walked) => {
    const { C } = Y, m = member(Y, who, { speed: 45 });
    if (!walked || !box) { await C.stroll(m.a, side, 12000); return; }
    const L = walked[k], d0 = legDir(L), edge = d0 > 0 ? box.x : box.x + box.w;
    if (!(await walkRoute(C, walked, m, k, onLeg(L, edge - d0 * 6)))) return;
    C.pose(m.a, 6, d0);
    if (!(await C.wait(1800))) return;
    if ((await act(Y, m, d0, d)) === false) return;
    await walkOff(C, walked, m);
  });
}
const ready = (X) => atDoor(X, 0, "granny", async (Y, m, d0) => {
  nod(Y.run, m.a);
  return Y.C.wait(2400);
});
// The morning after: one burnt stick is carried off.
const sticks = (X) => {
  const tidyUp = X.ctx.phase === "dawn" || X.ctx.phase === "morning";
  return atDoor(X, 1, tidyUp ? "granny" : "grandpa", async (Y, m, d0, d) => {
    if (!tidyUp) { nod(Y.run, m.a); return Y.C.wait(2200); }
    Y.C.pose(m.a, 7, d0);
    if (!(await Y.C.wait(900))) return false;
    propSet(Y.run, d, 2);
    wearFrame(m.a.el, Y.S.lilaBurnt, px2(11 - GRIP[0]), px2(10 - GRIP[1]), "stick");
    Y.C.pose(m.a, 6, d0);
    return Y.C.wait(1200);
  });
};
// The evening after, at dusk: the youngest light what was kept back, out in
// front of the door, the grandmother between them and the house.
async function again(X) {
  const { P, side } = X, d = doorStand(X, 1);
  if (!(await boxed(X, d))) return;
  const { legs, k, box } = routeFor(X, d);
  const door = box && legs && legs[k].c.el === box.card.el;
  return scene(X, door ? [cardLeg(box.card, side, 14)] : legs, 50, async (Y, walked) => {
    const { C } = Y, who = ["young", "young2"].slice(0, P.kids);
    const M = who.map((w) => member(Y, w, { speed: 50 })), gran = member(Y, "granny", { speed: 50 });
    M.forEach((m) => giveLila(Y, m));
    if (!walked || !door) {
      for (const m of M) { raise(Y, m, P.arm); drawLila(Y, m, LILA_FR[P.flame]); wave(Y, m); fumes(Y, m); }
      await Promise.all([...M, gran].map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, side, 13000))));
      return;
    }
    // Out to the left of the door where the card has room, else to the right
    // of the burnt sticks.
    const L = walked[0], dx = box.x + DOOR_X, need = 60 + 58 * M.length;
    const out1 = dx - need > box.card.l + 14 ? -1 : 1, from = out1 < 0 ? dx : box.x + box.w - 12;
    const X0 = { C, L }, spot = (i) => onLeg(L, from + out1 * (34 + i * 58));
    const all = [...M, gran], spots = [...M.map((m, i) => spot(M.length - i)), spot(0)];
    const come = await Promise.all(all.map(async (m, i) => {
      await routeStepIn(X0, m.a, onLeg(L, from), out1, 700);
      if (!(await C.wait(i * 300))) return false;
      if (!(await C.walk(m.a, L, spots[i]))) return false;
      C.pose(m.a, 6, out1);
      return true;
    }));
    if (!come.every(Boolean) || !(await C.wait(900))) return;
    for (const m of M) {
      raise(Y, m, P.arm);
      if (!(await light(Y, m))) return;
    }
    if (!(await C.wait(1200))) return;
    M.forEach((m) => wave(Y, m, true));
    if (!(await C.wait(3000))) return;
    M.forEach((m) => wave(Y, m));
    if (!P.short) { // a few running steps on
      const go = async (step) => (await Promise.all(all.map((m) => C.walk(m.a, L, onLeg(L, m.a.x + out1 * step))))).every(Boolean);
      if (!(await go(60))) return;
      if (!(await C.wait(1500))) return;
    }
    await Promise.all(M.map((m) => lilaTo(Y, m, LILA_FR.burnt, 1800)));
    await Promise.all(all.map((m, i) => C.wait(i * 200).then((ok) => ok && C.exit(m.a, out1))));
  });
}

const SCENES = { buy, setup, home, rest, run: runLine, fire: crossroads, ready, sticks, again };
async function play(run, ctx) {
  const S = sprites(), st = run.lile || (run.lile = { seq: 0 });
  const P = plan(ctx, innerWidth);
  tidy(st, P.scene);
  if (!(await run.settle(1500))) return;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  await SCENES[P.scene]({ run, ctx, S, P, st, side, look: LOOKS.of(ctx) });
  await run.sleep(900);
}

defineSeason({
  id: "lilanje-rs",
  name: "Lilanje",
  since: "0.3.4",
  aka: ["Лилање", "Petrovdanske lile"],
  cultures: ["serbia"],
  region: ["Western Serbia"],
  date: DATE.fixed(7, 11),
  parts: { lead: { days: 2 }, day: { phases: ["dusk", "night"] }, after: { days: 1 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "dusk" },
    actor: { name: "a child with a lila", select: '[data-sf-actor="child"]' },
  },
  internals: { ART, LL_PAL, rim, LILA, LILA_FR, HEAD, GRIP, HUB, KIDS, SMALL, ADULTS, kidFrames, handOf, HAND, FIRE, FIRE_FRAMES, PEN, STALL, DOOR, PORCH, SIGN, ROOM, KEEPS, lineOf, sceneOf, plan },
});
