// djurdjevdan-rs: Đurđevdan, St George's Day, the great spring feast (Serbia, 6 May; lead-up 5 May, the eve: a young woman picks herbs and flowers on a card, feeds a handful to the cow and at dusk sits weaving a wreath; the day: before sunrise the wreaths go on the gate and round the cow's neck, at dawn a young man catches the drops of a turning mill wheel in a jug and splashes his face while she washes hers in herb water, by day the two take turns on a rope swing under a tree, in the evening a child takes the wreath down from the gate; under a storm or hail the swing is left and a bundle of straw is burned against the hail)
//
// The folk day only, from the heritage register and the press (the show's
// research notes): on the eve herbs and flowers are gathered, some fed to
// the cattle, the rest woven into wreaths for the cattle and the house;
// on the day the wreaths go up at dawn, faces are washed in herb water,
// the young bathe by a mill wheel and take its drops home, a willow twig
// is tied round the waist, the young swing from trees, and in the evening
// children take the wreaths down. The saint and the dragon are not drawn
// (no rider, no icon, no church); the three people are ordinary people of
// today, with nothing that marks a group by its dress; the cow is fed and
// wreathed, nothing else; no lamb, no roast. The wreaths are green with
// white and violet flowers (never Sânziene's yellow), and the mill wheel
// and the swing are what this day has and no other show.
//
// plan(ctx) picks the scene from the part and the time of day alone (and a
// storm or hail by day), and everything the weather changes; nothing is
// kept between sequences: each starts its things in their first state.
//   eve   small hours, dusk, evening: weave; dawn, morning, afternoon: gather
//   day   small hours: hang; dawn: mill; morning, afternoon: swing (straw
//         in a storm or hail); dusk, evening: down
// The weather lore of the day comments on the real sky: snow is winter and
// spring meeting, a storm or hail brings out the straw. The shared looks on
// every figure (umbrella, snow, a lantern at night and in fog, shades or
// sweat, breath, a hurry); the wind sways the herbs, the wreath on the gate
// and the swing; on the day everyone wears the willow twig at the waist.

// ---- palette (PAL plus the show's own; K is the waist: the clothes on the eve, the willow twig on the day)
const DJ_PAL = {
  ...PAL,
  P: "#6f4e7c", // her skirt (plum)
  T: "#d39a3a", // his shirt (ochre)
  D: "#5b6270", // his trousers, the child's shorts (grey)
  c: "#3f9a8c", // the child's shirt (teal)
  G: "#7fbf4a", // willow, light leaves
  j: "#2f6e35", // dark leaves
  V: "#9a6ad0", // violet flowers
  C: "#b9824f", // the cow (tan)
  L: "#efdcb8", // its face and patches (cream)
  M: "#d9a3a0", // its muzzle
  q: "#e0c06a", // straw
  Q: "#b28d3c", // straw, shade
  W: "#d8ecfa", // spray
  K: "#6f4e7c",
};
const DAY_PAL = { ...DJ_PAL, K: "#7fbf4a" };
const LAD_PAL = { ...DJ_PAL, K: "#5b6270" }, LAD_DAY = { ...LAD_PAL, K: "#7fbf4a" };
const KID_PAL = { ...DJ_PAL, K: "#3f9a8c" }, KID_DAY = { ...KID_PAL, K: "#7fbf4a" };
const blankRows = (w, n) => Array(n).fill(".".repeat(w));

// ---- the young woman, 14 × 20, facing right (dark hair to her back, a
// white blouse, a plum skirt). 0–3 walk, 4 jump, 5 slip, 6 crouch (picking,
// lighting), 7–8 sit weaving, 9 arms up (hanging), 10 hands to the face
// (washing), 11 a hand held out (to the cow).
const HEAD = ["....aaaa......", "...aaaaaa.....", "..aaaassss....", "..aaasssks....", "..aa.sssss....", "..a...sss....."];
const G_BODY = ["....wwwww.....", "...wwwwwww....", "...wwwwwww....", "...swwwwws....", "....KKKKK.....", "....PPPPP.....", "...PPPPPPP....", "...PPPPPPP....", "..PPPPPPPPP...", "..PPPPPPPPP..."];
const G_LEGS = [".....s.s......", ".....s.s......", ".....s.s......", "....aa.aa....."];
const G_STRIDE = ["....s...s.....", "....s...s.....", "...s.....s....", "..aa.....aa..."];
const G_STAND = [...HEAD, ...G_BODY, ...G_LEGS], G_WALK = [...HEAD, ...G_BODY, ...G_STRIDE];
const G_SIT = [...blankRows(14, 7), ...HEAD, "....wwwww.....", "...wwwwwww....", "...wwwwwwss...", "....KKKKK.....", "...PPPPPPPPP..", "..PPPPPPPPPPP.", "..PPPPPPPPPPss"];
const GIRL = [
  G_STAND, G_WALK, G_STAND, G_WALK,
  fr(G_STAND, { 6: "..s.wwwww.s...", 7: "..swwwwwwws...", 9: "...wwwwwww....", 16: "....ss.ss.....", 17: "...ss...ss....", 18: "..............", 19: ".............." }),
  fr(G_WALK, { 8: ".s.wwwwwww.s..", 9: "s..wwwwwww..s.", 16: "...s...s......", 17: "..s.....s.....", 18: ".s.......s....", 19: "aa........aa.." }),
  [...blankRows(14, 5), ...HEAD, "....wwwww.....", "...wwwwwwws...", "...wwwwww..s..", "....KKKKK.....", "..PPPPPPPPP...", ".PPPPPPPPPPP..", ".PPPPPPPPPPP..", "...s....s.....", "..aa....aa...."],
  G_SIT,
  fr(G_SIT, { 14: "...wwwwwwws...", 15: "...wwwwwww...." }),
  fr(G_STAND, { 2: "..aaaassss.s..", 3: "..aaasssks.s..", 4: "..aa.sssss.s..", 5: "..a...sss..s..", 6: "....wwwwwws...", 9: "...swwwww....." }),
  fr(G_STAND, { 5: "..a...sssss...", 6: "....wwwwws....", 9: "...swwwww....." }),
  fr(G_STAND, { 8: "...wwwwwwwsss.", 9: "...swwwww....." }),
];
// ---- the young man, 14 × 20: short dark hair, an ochre shirt, grey
// trousers rolled to the shins. 0–3 walk, 4 jump, 5 slip, 6 the jug held
// out, 7 hands to the face (the splash), 8 push.
const L_HEAD = ["....kkkk......", "...kkkkkk.....", "...kkssss.....", "...ksssks.....", "....sssss.....", ".....sss......"];
const L_BODY = ["....TTTTT.....", "...TTTTTTT....", "...TTTTTTT....", "...sTTTTTs....", "....KKKKK.....", "....DDDDD.....", "....DDDDD....."];
const L_STAND = [...L_HEAD, ...L_BODY, "....DD.DD.....", "....DD.DD.....", "....DD.DD.....", "....ss.ss.....", "....ss.ss.....", "....ss.ss.....", "...aaa.aaa...."];
const L_WALK = [...L_HEAD, ...L_BODY, "...DD...DD....", "...DD...DD....", "..DD.....DD...", "..ss.....ss...", ".ss.......ss..", ".ss.......ss..", "aaa.......aaa."];
const LAD = [
  L_STAND, L_WALK, L_STAND, L_WALK,
  fr(L_STAND, { 6: "..s.TTTTT.s...", 7: "..sTTTTTTTs...", 9: "...TTTTTTT....", 16: "...ss...ss....", 17: "..ss.....ss...", 18: "..............", 19: ".............." }),
  fr(L_WALK, { 8: ".s.TTTTTTT.s..", 9: "s..TTTTTTT..s.", 18: "ss.........ss.", 19: "aa.........aa." }),
  fr(L_STAND, { 7: "...TTTTTTTsss.", 9: "...sTTTTT....." }),
  fr(L_STAND, { 4: "....sssssss...", 6: "....TTTTTs....", 9: "...sTTTTT....." }),
  fr(L_STAND, { 7: "...TTTTTTTsss.", 8: "...TTTTTTTs...", 9: "...sTTTTT....." }),
];
// ---- the child, 10 × 14: a teal shirt, grey shorts. 0–3 walk, 4 jump,
// 5 slip, 6 reaching up, 7 carrying (arms forward).
const K_TOP = ["...aaaa...", "..aaaaaa..", "..asssss..", "..asssks..", "...ssss...", "...cccc...", "..cccccc..", "..scccccs.", "...KKKK...", "...DDDD..."];
const K_STAND = [...K_TOP, "...D..D...", "...s..s...", "...s..s...", "..aa.aa..."];
const K_WALK = [...K_TOP, "..D....D..", "..s....s..", ".s......s.", "aa......aa"];
const KID = [
  K_STAND, K_WALK, K_STAND, K_WALK,
  fr(K_STAND, { 5: ".s.cccc.s.", 6: ".sccccccs.", 7: "...ccccc..", 11: "..s....s..", 12: "..........", 13: ".........." }),
  fr(K_WALK, { 7: "s.cccccc.s", 11: ".s......s.", 12: "s........s", 13: "a........a" }),
  fr(K_STAND, { 0: "...aaaa..s", 1: "..aaaaaa.s", 2: "..asssss.c", 3: "..asssksc.", 4: "...sssscc.", 7: "..scccccc." }),
  fr(K_STAND, { 6: "..ccccccss", 7: "..scccc..." }),
];
const F = { JUMP: 4, SLIP: 5, CROUCH: 6, SIT: 7, SIT2: 8, UP: 9, WASH: 10, OFFER: 11, JUG: 6, SPLASH: 7, PUSH: 8, REACH: 6, CARRY: 7 };
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const shadesOf = (frames) => shadesOn(frames, shadesAt([], true));

// ---- the cow, 22 × 14, facing right: 0 standing, 1 grazing, 2 lying;
// 3–5 the same with the wreath round its neck (green, white and violet).
const COW_STAND = [
  ".................w..w.", "................CCCCC.", "...............CCCkCC.", "..CCCCCCCCCCCCCCLLLLL.", ".CCCCCCCCCCCCCCCLLLMM.",
  "aCCLLCCCCCCCCCCCLLLMM.", "aCCCCCCCCLLCCCCC......", "kCCCCCCCCLLCCCCC......", "..CCCCCCCCCCCCC.......", "..CCCCCCCCCCCCC.......",
  "..CC.CC....CC.CC......", "..CC.CC....CC.CC......", "..CC.CC....CC.CC......", "..kk.kk....kk.kk......",
];
const COW_GRAZE = fr(COW_STAND, {
  0: "......................", 1: "......................", 2: "......................", 3: "..CCCCCCCCCCCCCC......", 4: ".CCCCCCCCCCCCCCCC.....",
  5: "aCCLLCCCCCCCCCCCCw..w.", 6: "aCCCCCCCCLLCCCCCCCCCC.", 7: "kCCCCCCCCLLCCCCCCCkCC.", 8: "..CCCCCCCCCCCCC.LLLLL.", 9: "..CCCCCCCCCCCCC..LLMM.",
  10: "..CC.CC....CC.CC..LMM.",
});
const COW_LIE = [
  ...blankRows(22, 5), ".................w..w.", "................CCCCC.", "...............CCCkCC.", "...CCCCCCCCCCCCCLLLLL.", "..CCCCCCCCCCCCCCLLLMM.",
  ".CCLLCCCCCCCCCCCLLLMM.", "aCCCCCCCCLLCCCCC......", "kCCCCCCCCCCCCCCC......", ".kk.CCCCCCCCC.kk......",
];
const NECK = "GnjVGnjV";
const wreathed = (f, x, y0, y1) => dots(f, Array.from({ length: y1 - y0 + 1 }, (_, i) => [[x, y0 + i, NECK[i % 8]], [x + 1, y0 + i, NECK[(i + 3) % 8]]]).flat());
const COW = [COW_STAND, COW_GRAZE, COW_LIE, wreathed(COW_STAND, 14, 3, 7), wreathed(COW_GRAZE, 15, 5, 9), wreathed(COW_LIE, 14, 8, 12)];
const CW = { STAND: 0, GRAZE: 1, LIE: 2, WREATH: 3 };

// ---- small things: a clump of herbs and flowers (full, picked), the
// basket (fill 0–3), the wreath (growing: sprigs, half, whole, flowered),
// the bowl of herb water, the straw bundle carried.
const HERBS = [
  ["..n...V.", ".nnn.VVV", "..n.G.V.", ".G.eG.G.", "GeGeeGeG", ".GeeeeG.", "..eeee..", "...ee..."],
  [...blankRows(8, 5), "........", "..G..G..", "..eGGe.."],
];
const BASKET = [0, 1, 2, 3].map((n) => ["..bbbb..", [".b....b.", ".bG...b.", ".bGnG.b.", ".bGnGVb."][n], "llllllll", "lblblblb", "blblblbl", ".llllll."]);
const RING = ["..GnGVG..", ".V.....G.", "G.......n", "e.......G", "n.......V", ".G.....e.", "..eVGnG.."];
const ORDER = [[2, 6], [1, 5], [0, 4], [0, 3], [0, 2], [1, 1], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 1], [8, 2], [8, 3], [8, 4], [7, 5], [6, 6], [5, 6], [4, 6], [3, 6]];
const ringUpTo = (n, flowers) => { const g = blankRows(9, 7).map((r) => [...r]); ORDER.slice(0, n).forEach(([x, y]) => { const ch = RING[y][x]; g[y][x] = flowers || ch === "G" || ch === "e" ? ch : "G"; }); return g.map((r) => r.join("")); };
const WREATH = [ringUpTo(6, false), ringUpTo(12, false), ringUpTo(20, false), ringUpTo(20, true)];
const BOWL = ["G.e.G..", "wvvvvvw", ".wwwww.", "..www.."];
const BUNDLE = [".qqqqqqq.", "qQqQqQqQq", "qqqqqqqqq", ".Q.....Q."];

// ---- the gate: a wooden village gate with a small shingle roof (18 × 22).
const BOARDS = "lblblblblblb";
const GATE = [
  "....bbbbbbbbbb....", "..bbbbbbbbbbbbbb..", ".aaaaaaaaaaaaaaaa.", "..a............a..", "..a............a..",
  ...Array.from({ length: 17 }, (_, i) => `..a${i === 0 || i === 8 ? "aaaaaaaaaaaa" : BOARDS}a..`),
];

// ---- the mill (30 × 26): a wooden trough bringing water from the left onto
// an undershot wheel turning in its pool; 4 frames of the wheel, a step of
// 11.25° (eight paddles: four steps make 45°, so the turn is seamless).
const MILL_C = [19, 14], MILL_R = 8;
function millOf(k) {
  const g = grid(30, 26), [P, H, V] = pen(g), [cx, cy] = MILL_C;
  for (let y = 0; y < 26; y++) for (let x = 0; x < 30; x++) {
    const d = Math.hypot(x - cx, y - cy);
    if (d <= MILL_R + 0.5 && d >= MILL_R - 0.6) P(x, y, "a");
  }
  for (let i = 0; i < 8; i++) {
    const t = ((i * 45 + k * 11.25) * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t);
    line(g, cx, cy, Math.round(cx + c * (MILL_R - 1)), Math.round(cy + s * (MILL_R - 1)), "b");
    line(g, Math.round(cx + c * MILL_R), Math.round(cy + s * MILL_R), Math.round(cx + c * (MILL_R + 2)), Math.round(cy + s * (MILL_R + 2)), "l");
  }
  H(cx - 1, cx + 1, cy, "a"); V(cx, cy - 1, cy + 1, "a");
  H(0, 16, 3, "a"); H(0, 16, 4, "v"); H(0, 16, 5, "a"); V(2, 6, 25, "a"); V(3, 6, 25, "b");
  V(17, 4, 5, "g"); V(18, 5, 6, "g");
  for (let x = 0; x < 30; x++) { P(x, 22, (x + k) % 3 ? "v" : "g"); P(x, 23, "v"); P(x, 24, (x + k) % 4 ? "u" : "v"); P(x, 25, "u"); }
  return out(g);
}
const MILL = [0, 1, 2, 3].map(millOf);

// ---- the tree (32 × 28): a round crown, a trunk, a low branch reaching
// right; the swing hangs from the branch at (24, 10).
function treeOf() {
  const g = grid(32, 28), [P, H, V] = pen(g);
  for (let y = 0; y < 13; y++) for (let x = 0; x < 26; x++) if (((x - 12.5) / 12.5) ** 2 + ((y - 6) / 6.5) ** 2 <= 1) P(x, y, (x * 3 + y * 5) % 7 ? "e" : "j");
  line(g, 7, 11, 27, 9, "a"); line(g, 7, 12, 25, 10, "b");
  for (let y = 9; y < 28; y++) { V(4, y, y, "a"); H(5, 6, y, "b"); V(7, y, y, "a"); }
  H(2, 9, 27, "a");
  return out(g);
}
const TREE = [treeOf()];
const PIVOT = [24, 10]; // the rope's top on the tree (art px)
// The swing (12 × 17, seen from the side, the rope at column 8): empty, the
// young woman seated, the young man seated, both facing right.
const ROPE = "........l...";
const SEAT = { girl: ["...aaaa.l...", "..aaaaaal...", "..aaasskl...", "..a.ssssl...", "......s.l...", "....wwwsl...", "...wwwwwl...", "...wwwwwl...", "...KKKKKl...", "..PPPPPPPss.", "..PPPPPPl.s."],
  lad: ["...kkkk.l...", "..kkkkkkl...", "..ksssksl...", "...sssssl...", "......s.l...", "....TTTsl...", "...TTTTTl...", "...TTTTTl...", "...KKKKKl...", "..DDDDDDDss.", "..DDDDDDl.s."] };
const RIG = [
  [...Array(14).fill(ROPE), "..bbbbbbb...", "............", "............"],
  [ROPE, ROPE, ROPE, ...SEAT.girl, "..bbbbbbb.s.", "..........aa", "............"],
  [ROPE, ROPE, ROPE, ...SEAT.lad, "..bbbbbbb.s.", "..........aa", "............"],
];

// ---- the straw fire (16 × 10, the shared ember colours): 0 nothing, 1 the
// bundle laid, 2–3 low flames, 4 embers, 5 ash.
const LAID = ["...qqqqqqqqqq...", "..qQqQqQqQqQqq..", "..qqqqqqqqqqqq.."];
const STRAW = [
  blankRows(16, 10),
  [...blankRows(16, 7), ...LAID],
  [...blankRows(16, 2), ".......F........", "......FEF...F...", "...F..EFE..FEF..", "..FEF.EEE.FEEE..", "..EEEEEEEEEEEE..", ...LAID.map((r) => r.replace(/q/g, "E"))],
  [...blankRows(16, 2), "..........F.....", "...F.....FEF....", "..FEF..F.EEE.F..", "..EEE.FEF.EE.FE.", "..EEEEEEEEEEEE..", ...LAID.map((r) => r.replace(/Q/g, "E"))],
  [...blankRows(16, 7), "....E.A..E.A....", "..AEAEAEEAEAEA..", "..AAAEAAAAEAAA.."],
  [...blankRows(16, 8), "...H.HAH.AH.H...", "..HAHAAHAAHAAH.."],
];
const STRAW_PAL = { ...DJ_PAL, ...EMBER };

const ART = {
  girl: { frames: GIRL, pal: DJ_PAL }, girlDay: { frames: GIRL, pal: DAY_PAL },
  girlSnow: { frames: snowOf(GIRL), ring: false }, girlShades: { frames: shadesOf(GIRL), ring: false },
  lad: { frames: LAD, pal: LAD_PAL }, ladDay: { frames: LAD, pal: LAD_DAY },
  ladSnow: { frames: snowOf(LAD), ring: false }, ladShades: { frames: shadesOf(LAD), ring: false },
  kid: { frames: KID, pal: KID_PAL }, kidDay: { frames: KID, pal: KID_DAY },
  kidSnow: { frames: snowOf(KID), ring: false }, kidShades: { frames: shadesOf(KID), ring: false },
  cow: { frames: COW, pal: DJ_PAL }, cowSnow: { frames: snowTop(COW, { rel: true }), ring: false },
  herbs: { frames: HERBS, pal: DJ_PAL }, basket: { frames: BASKET, pal: DJ_PAL }, wreath: { frames: WREATH, pal: DJ_PAL },
  bowl: { frames: [BOWL], pal: DJ_PAL }, bundle: { frames: [BUNDLE], pal: DJ_PAL }, jug: { frames: [CLAY_JUG], pal: { ...PAL, T: "#b5643a", t: "#8a4426", f: "#e7a47a" } },
  gate: { frames: [GATE], pal: DJ_PAL }, mill: { frames: MILL, pal: DJ_PAL },
  tree: { frames: TREE, pal: DJ_PAL }, treeSnow: { frames: snowTop(TREE, { maxRow: 12 }), ring: false },
  rig: { frames: RIG, pal: DAY_PAL }, straw: { frames: STRAW, pal: STRAW_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan of one sequence (pure: from the context alone)
const SCENES = ["gather", "weave", "hang", "mill", "swing", "straw", "down"];
const EVE_BY_CELL = ["weave", "gather", "gather", "gather", "weave", "weave"];
const DAY_BY_CELL = ["hang", "mill", "swing", "swing", "down", "down"];
// The lore: Christmas straw burned against hail, so a storm or hail by day.
const hail = (ctx) => ctx.family === "storm" || ctx.condition === "hail";
function plan(ctx) {
  const c = ctx || {}, eve = c.part !== "day", k = cell(c), night = k === 0 || k === 5, wind = windOf(c);
  let scene = (eve ? EVE_BY_CELL : DAY_BY_CELL)[k] || "swing";
  if (scene === "swing" && hail(c)) scene = "straw";
  const short = c.family === "rain" || c.family === "exceptional";
  return {
    scene, eve,
    cow: night ? CW.LIE : scene === "gather" || scene === "swing" || scene === "straw" || scene === "mill" ? CW.GRAZE : CW.STAND,
    cowWreath: !eve && scene !== "hang", // the wreath goes on in the hanging
    cowAway: scene === "mill" || scene === "swing" || scene === "straw", // on another card: the stage holds the mill, the tree, the fire
    gate: scene === "hang" ? 0 : scene === "down" ? 1 : null,
    herbs: scene === "gather",
    amp: [12, 18, 26, 30][wind],
    rounds: short ? 1 : 2,
    swings: short ? 1 : 3,
    splashes: c.band === "hot" ? 3 : 2,
    drip: c.band === "freezing" ? "#eef6ff" : "#9ad0ff",
    snow: c.family === "snow",
    slip: eve && c.band === "freezing" && c.family !== "snow",
    wind,
  };
}

// ---- the stage: one card for the window, the figures coming in at one end
const ID = { cow: "djurdjevdan-cow", gate: "djurdjevdan-gate", herbs: "djurdjevdan-herbs", mill: "djurdjevdan-mill", swing: "djurdjevdan-swing", straw: "djurdjevdan-straw" };
const COW_W = 48, GATE_W = 40, MILL_W = 64, TREE_W = 84, TREE_H = 62;
function stageOf(run) {
  const W = run.dj || (run.dj = { d: {}, side: Math.random() < 0.5 ? 1 : -1 });
  const cards = DECOR.forPass(run.owner), own = ownCard(run);
  if (!W.el || !cards.some((k) => k.el === W.el)) {
    const c = pickCard(cards, 220, { own, room: 70 }) || pickCard(cards, 160, { own });
    W.el = c ? c.el : null;
  }
  const deco = DECOR.forDecor(run.owner);
  if (!W.other || !deco.some((k) => k.el === W.other)) {
    const o = byTop(deco, (k) => k.el !== W.el && k.el !== own && k.width >= COW_W + 30)[0];
    W.other = o ? o.el : null;
  }
  return W;
}
const live = (d) => (d && !d.dead ? d : null);
const far = (W) => (W.side > 0 ? "top-right" : "top-left");
const atF = (W, f) => (W.side > 0 ? f : 1 - f);
// A decoration of the show (made once per window): kept while its scene plays.
function deco(run, key, o) {
  const W = run.dj;
  if (live(W.d[key])) return W.d[key];
  if (!o.el) return null;
  return (W.d[key] = run.decorate({
    id: ID[key], zone: o.zone || "centre-top", at: o.at, w: o.w, h: o.h, inset: o.inset != null ? o.inset : 8, sink: 2,
    data: { el: o.el, ...o.data }, pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: o.draw, grow: (b) => fadeIn(b, 700), leave: fadeOut, keep: o.keep,
  }));
}
// New data for a decoration: redrawn behind a soft fade (never a pop).
function soften(run, d, want) {
  if (!live(d) || !Object.keys(want).some((k) => d.data[k] !== want[k])) return;
  Object.assign(d.data, want);
  const a = run.fx(d.g, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-in", fill: "forwards" });
  const back = () => { if (d.dead || run.dead) return; DECOR.redraw(d); a.cancel(); run.fx(d.g, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" }); };
  a.finished.then(back, back);
}
const spotX = (d, dx = 0) => { const b = live(d) && firstBox(d); return b ? b.x + dx : null; };
const scenesKeep = (run, ...names) => () => names.includes(plan(run.ctx()).scene);

// The cow, standing (or grazing, or lying) at the far end of the stage, or on another card.
function drawCow(box) {
  const S = sprites(), d = box.data, f = d.f + (d.wreath ? CW.WREATH : 0);
  box.el.innerHTML = frameHtml(S.cow, f, 0, 0, { attrs: "data-cow", flip: d.flip }) + (d.snow ? frameHtml(S.cowSnow, f, 0, 0, { flip: d.flip }) : "");
  if (d.f === CW.GRAZE) { // grazing: the head up and down, slowly
    const img = box.el.querySelector("[data-cow] img"), x = (k) => ({ transform: `translateX(${-(k + (d.wreath ? CW.WREATH : 0)) * S.cow.w}px)` });
    img.animate([x(0), x(0), x(1), x(1)].map((k, i) => ({ ...k, offset: [0, 0.5, 0.5, 1][i] })), { duration: 5000, iterations: Infinity, delay: -Math.random() * 5000 });
  }
}
function cowOn(run, P) {
  const W = run.dj, el = P.cowAway ? W.other : W.el, want = { el, f: P.cow, wreath: P.cowWreath, snow: P.snow, flip: P.cowAway ? false : W.side > 0 };
  if (!el) return null;
  const d = live(W.d.cow);
  if (d) { soften(run, d, want); return d; }
  return deco(run, "cow", { el, zone: P.cowAway ? "top-right" : far(W), w: COW_W, h: 34, inset: 10, data: want, draw: drawCow });
}
const cowFrame = (run, f, wreath) => { const d = live(run.dj.d.cow); if (d) { d.data.f = f; d.data.wreath = wreath; DECOR.redraw(d); } };

// The herbs: two or three clumps along the middle of the stage card, each swaying.
function herbsOn(run, P) {
  const W = run.dj, c = DECOR.forDecor(run.owner).find((k) => k.el === W.el);
  if (!c) return null;
  const n = c.width >= 220 ? 3 : 2, w = Math.round(Math.min(c.width - COW_W - 40, c.width * 0.62));
  const d = live(W.d.herbs);
  if (d) { soften(run, d, { picked: "" }); return d; }
  return deco(run, "herbs", {
    el: W.el, at: atF(W, 0.4), w, h: 22, data: { n, picked: "", wind: P.wind }, keep: scenesKeep(run, "gather"),
    draw: (box) => {
      const S = sprites(), dt = box.data;
      box.el.innerHTML = Array.from({ length: dt.n }, (_, i) => `<div data-herb="${i}" style="position:absolute;left:${Math.round(herbAt(dt.n, i, box.w) - 10)}px;top:2px;width:20px;height:20px;transform-origin:50% 100%">${frameHtml(S.herbs, dt.picked.includes(i) ? 1 : 0, 0, 0)}</div>`).join("");
      box.el.querySelectorAll("[data-herb]").forEach((e) => sway(e, dt.wind, { k: 0.6, origin: "50% 100%" }));
    },
  });
}
const herbAt = (n, i, w) => (w * (2 * i + 1)) / (2 * n);
// The gate with its wreath (data.on), the wreath swaying in the wind.
function gateOn(run, P) {
  const W = run.dj, want = { on: P.gate, snow: P.snow };
  const d = live(W.d.gate);
  if (d) { soften(run, d, want); return d; }
  return deco(run, "gate", {
    el: W.el, at: atF(W, 0.5), w: GATE_W, h: 48, data: { ...want, wind: P.wind }, keep: scenesKeep(run, "hang", "down"),
    draw: (box) => {
      const S = sprites(), dt = box.data;
      box.el.innerHTML = frameHtml(S.gate, 0, 0, 0, { attrs: "data-gate" })
        + (dt.on ? `<div data-wreath style="position:absolute;left:8px;top:12px;width:22px;height:18px;transform-origin:50% 0">${frameHtml(S.wreath, 3, 0, 0)}</div>` : "");
      const wr = box.el.querySelector("[data-wreath]");
      if (wr) sway(wr, dt.wind, { k: 0.4, origin: "50% 0" });
    },
  });
}
function gateSet(run, on) {
  const d = live(run.dj.d.gate);
  if (!d) return;
  d.data.on = on;
  DECOR.redraw(d);
  const wr = on && firstBox(d) && firstBox(d).el.querySelector("[data-wreath]");
  if (wr) run.fx(wr, [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], { duration: 450, easing: "ease-out" });
}
// The mill at the far end of the stage: its wheel turning, drops falling from it.
const MILL_DRIP = [24, 38]; // where the wheel lets its drops fall (px in the box, near side)
function millOn(run, P) {
  const W = run.dj, d0 = live(W.d.mill);
  if (d0) { d0.data.drip = P.drip; return d0; }
  const d = deco(run, "mill", {
    el: W.el, zone: far(W), w: MILL_W, h: 56, inset: 4, data: { drip: P.drip, flip: W.side < 0 }, keep: scenesKeep(run, "mill"),
    draw: (box) => {
      const S = sprites();
      box.el.innerHTML = frameHtml(S.mill, 0, 0, 0, { attrs: "data-mill", flip: box.data.flip });
      run.loop(box.el.querySelector("[data-mill] img"), S.mill.w, 1600, 4);
    },
  });
  if (d) drip(run, d);
  return d;
}
const dripX = (W, b) => b.x + (W.side > 0 ? MILL_DRIP[0] : b.w - MILL_DRIP[0]);
function drip(run, d) {
  if (!live(d) || run.dead) return;
  const b = firstBox(d);
  if (b && !d.leaving) puff(run, dripX(run.dj, b), b.y + MILL_DRIP[1], { parent: d.g, n: 2, spread: 6, colour: d.data.drip, dy: 10, ms: 700 });
  run.later(550, () => drip(run, d));
}
// The tree with the swing; the rig (data.rig: its frame) turns about the branch.
function swingOn(run, P) {
  const W = run.dj, d0 = live(W.d.swing);
  if (d0) { soften(run, d0, { rig: 0, snow: P.snow }); return d0; }
  return deco(run, "swing", {
    el: W.el, at: atF(W, 0.55), w: TREE_W, h: TREE_H, inset: 4, data: { rig: 0, snow: P.snow, wind: P.wind, flip: W.side < 0 }, keep: scenesKeep(run, "swing"),
    draw: (box) => {
      const S = sprites(), dt = box.data, [px, py] = PIVOT.map((v) => (v + 1) * 2), rx = 18;
      box.el.innerHTML = `<div style="position:absolute;inset:0${dt.flip ? ";transform:scaleX(-1)" : ""}">${frameHtml(S.tree, 0, 0, 0)}${dt.snow ? frameHtml(S.treeSnow, 0, 0, 0) : ""}`
        + `<div data-rig style="position:absolute;left:${px - rx}px;top:${py - 2}px;width:${S.rig.w}px;height:${S.rig.h}px;transform-origin:${rx}px 2px">`
        + `<div data-sway style="position:absolute;inset:0;transform-origin:${rx}px 2px">${frameHtml(S.rig, dt.rig, 0, 0)}</div></div></div>`;
      sway(box.el.querySelector("[data-sway]"), dt.wind, { k: dt.rig ? 0.3 : 1.2, origin: `${rx}px 2px` });
    },
  });
}
const rigEl = (d) => { const b = live(d) && firstBox(d); return b && b.el.querySelector("[data-rig]"); };
function rigSet(run, f) {
  const d = live(run.dj.d.swing);
  if (!d) return;
  d.data.rig = f;
  for (const b of boxesOf(d)) setFrame(b.el.querySelector("[data-sway]"), sprites().rig, f);
}
// The swing in motion: n swings of amp degrees (the push with each), then at rest.
async function rope(run, C, amp, n, ms) {
  const el = rigEl(run.dj.d.swing);
  if (!el) return C.wait(n * ms);
  const kf = [{ transform: "rotate(0deg)" }];
  for (let i = 0; i < n; i++) kf.push({ transform: `rotate(${-amp}deg)` }, { transform: `rotate(${amp * 0.85}deg)` });
  kf.push({ transform: "rotate(0deg)" });
  run.fx(el, kf, { duration: (n + 0.5) * ms, easing: "ease-in-out" });
  return C.wait((n + 0.5) * ms);
}
// The straw fire: the shared ember fire on the stage card.
function strawOn(run, P) {
  const W = run.dj, d0 = live(W.d.straw);
  if (d0) { emberSet(run, d0, "none", 600); return d0; }
  const c = DECOR.forDecor(run.owner).find((k) => k.el === W.el);
  if (!c) return null;
  return (W.d.straw = emberFire(run, c, {
    id: ID.straw, sprite: sprites().straw, frames: { none: 0, laid: 1, flames: [2, 2], embers: 4, ash: 5 }, lit: STRAW, state: "none",
    at: atF(W, 0.55), w: 44, h: 52, glow: 46, inset: 6, sink: 2, grow: (b) => fadeIn(b, 600), leave: fadeOut,
  }));
}

// ---- the people
const WHO = {
  girl: { name: "girl", umbrella: [4, -16], mouth: [6, 10], glow: 80, hand: [20, 16], up: [24, -4], lap: [22, 26] },
  lad: { name: "lad", umbrella: [4, -16], mouth: [6, 10], glow: 80, hand: [22, 14] },
  kid: { name: "child", umbrella: [0, -18], mouth: [4, 8], glow: 70, hand: [18, 14] },
};
function actor(run, C, P, look, who, extra) {
  const S = sprites(), w = WHO[who];
  return C.actor(S[P.eve ? who : `${who}Day`], w.name, {
    dress: (el, a) => {
      LOOKS.dress(run, el, look, { umbrella: w.umbrella, strips: { snow: S[`${who}Snow`], shades: S[`${who}Shades`] }, glow: w.glow, mouth: w.mouth });
      if (extra) extra(el, a);
    },
  });
}
// Something in the hand: a picture pinned on the actor at the hand (dx, dy: px).
const inHand = (a, key, f, [x, y], look = key) => { const sp = sprites()[key]; return wearFrame(a.el, sp, x - sp.w / 2, y, look, f); };
const moveTo = (el, [x, y], sp) => { el.style.left = `${Math.round(x - sp.w / 2)}px`; el.style.top = `${Math.round(y)}px`; };
const fade = (C, a, to, ms = 350) => { const tr = a.el.style.transform; return C.move(a.el, [{ transform: tr, opacity: a.el.style.opacity || 1 }, { transform: tr, opacity: to }], ms); };
// One slip on the ice (the eve only): a slide with a wobble, a short rest.
async function slip(run, C, a, L, d) {
  C.pose(a, F.SLIP, d);
  run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
  const x0 = a.x;
  a.x = Math.max(L.x0, Math.min(L.x1, x0 + d * 26));
  return (await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)")) && C.wait(250);
}

// A scene on the stage card: the figures `who` (made by castPass), the
// script `go(C, A, L, s)` with the leg L on the stage card and s the way in;
// without the card: a stroll along the bottom edge, props in hand.
async function scene(run, ctx, P, who, props, go, halt) {
  if (!(await run.settle(1500))) return false;
  const W = run.dj, look = LOOKS.of(ctx), c = W.el && DECOR.forPass(run.owner).find((k) => k.el === W.el);
  const L = c ? { c, x0: c.l + 14, x1: c.r - 14, y: c.top - (c.cap ? 2 : 0) } : null, s = W.side, k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side: s, legs: L ? [L] : null, speed: 58 * k, cycle: 480 / k, stand: 0, halt }, async (C, legs) => {
    const A = who.map((w, i) => actor(run, C, P, look, w, props[i]));
    if (!legs) {
      await Promise.all(A.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, s, Math.max(7000, innerWidth * 16)))));
      return;
    }
    A.forEach((a) => (a.el.style.opacity = "0"));
    await go(C, A, L, s, look);
  });
}
const nearX = (L, s) => (s > 0 ? L.x0 : L.x1);
const dropIn = async (C, a, L, s) => { a.el.style.opacity = ""; return C.drop(a, L, nearX(L, s), s); };
const offWay = async (C, a, L, s) => (await $(C.walk(a, L, nearX(L, s)))) && C.exit(a, -s);
const clampX = (L, x) => Math.max(L.x0, Math.min(L.x1, x));

// ---- the scenes
// The eve, by day: herbs picked into the basket, a handful for the cow.
async function gather(run, ctx, P) {
  const W = run.dj, herbs = herbsOn(run, P), cow = cowOn(run, P);
  let basket = null;
  await scene(run, ctx, P, ["girl"], [(el, a) => { basket = inHand(a, "basket", 0, WHO.girl.hand); }], async (C, [a], L, s) => {
    await $(dropIn(C, a, L, s));
    const hb = live(herbs) && firstBox(herbs), n = hb ? hb.data.n : 0;
    let slipped = !P.slip;
    for (let j = 0; j < n; j++) {
      const i = s > 0 ? j : n - 1 - j, x = clampX(L, hb.x + herbAt(n, i, hb.w) - s * 14);
      if (!slipped && Math.abs(x - a.x) > 60) { slipped = true; await $(C.walk(a, L, a.x + (x - a.x) * 0.4)); await $(slip(run, C, a, L, s)); }
      await $(C.walk(a, L, x));
      C.pose(a, F.CROUCH, s);
      moveTo(basket, [WHO.girl.hand[0], 28], sprites().basket);
      await $(C.wait(700));
      if (live(herbs)) { herbs.data.picked += i; DECOR.redraw(herbs); puff(run, x + s * 14, L.y - 6, { n: 3, spread: 8, colour: DJ_PAL.G, dy: -6 }); }
      setFrame(basket, sprites().basket, Math.min(3, j + 1));
      await $(C.wait(400));
      C.pose(a, 0, s);
      moveTo(basket, WHO.girl.hand, sprites().basket);
    }
    const cx = spotX(cow, COW_W / 2);
    if (cx != null && live(cow) && cow.data.el === W.el) {
      await $(C.walk(a, L, clampX(L, cx - s * (COW_W / 2 + 12))));
      C.pose(a, F.OFFER, s);
      cowFrame(run, CW.STAND, false);
      await $(C.wait(500));
      cowFrame(run, CW.GRAZE, false);
      await $(C.wait(1600));
      C.pose(a, 0, s);
      await $(C.wait(400));
    }
    await C.exit(a, s);
  });
}
// The eve at dusk and night: she sits and weaves; the wreath grows in her lap.
async function weave(run, ctx, P) {
  cowOn(run, P);
  let basket = null, wreath = null;
  await scene(run, ctx, P, ["girl"], [(el, a) => { basket = inHand(a, "basket", 3, WHO.girl.hand); }], async (C, [a], L, s) => {
    await $(dropIn(C, a, L, s));
    await $(C.walk(a, L, clampX(L, L.x0 + (L.x1 - L.x0) * atF(run.dj, 0.4))));
    C.pose(a, F.SIT, s);
    moveTo(basket, [4, 30], sprites().basket);
    wreath = inHand(a, "wreath", 0, WHO.girl.lap);
    for (let f = 0; f < 4; f++) {
      setFrame(wreath, sprites().wreath, f);
      await $(C.hold([[a, [F.SIT, F.SIT2], s]], 1600, 400));
    }
    C.pose(a, F.UP, s);
    moveTo(wreath, WHO.girl.up, sprites().wreath);
    moveTo(basket, WHO.girl.hand, sprites().basket);
    await $(C.wait(1300));
    C.pose(a, 0, s);
    moveTo(wreath, [WHO.girl.hand[0] + 2, 6], sprites().wreath);
    await offWay(C, a, L, s);
  });
}
// The day's small hours: a wreath on the gate, one round the cow's neck.
async function hang(run, ctx, P) {
  const gate = gateOn(run, P), cow = cowOn(run, P);
  let held = null;
  await scene(run, ctx, P, ["girl"], [(el, a) => { held = inHand(a, "wreath", 3, WHO.girl.hand); }], async (C, [a], L, s) => {
    await $(dropIn(C, a, L, s));
    const gx = spotX(gate, GATE_W / 2);
    if (gx != null) {
      await $(C.walk(a, L, clampX(L, gx - s * 16)));
      C.pose(a, F.UP, s);
      moveTo(held, WHO.girl.up, sprites().wreath);
      await $(C.wait(700));
      gateSet(run, 1);
      await $(C.wait(600));
      C.pose(a, 0, s);
      moveTo(held, WHO.girl.hand, sprites().wreath);
    }
    const cx = spotX(cow, COW_W / 2);
    if (cx != null) {
      await $(C.walk(a, L, clampX(L, cx - s * (COW_W / 2 + 10))));
      C.pose(a, F.OFFER, s);
      await $(C.wait(600));
      held.remove();
      cowFrame(run, P.cow, true);
      const b = firstBox(cow);
      if (b) bob(run, b.el, [0, 2, 0, 2, 0], 900);
      await $(C.wait(1100));
      C.pose(a, 0, s);
    }
    await offWay(C, a, L, s);
  });
}
// Dawn: the drops of the mill wheel caught in a jug and splashed on the face; herb water for her.
async function mill(run, ctx, P) {
  const d = millOn(run, P);
  cowOn(run, P);
  await scene(run, ctx, P, ["lad", "girl"], [(el, a) => { inHand(a, "jug", 0, WHO.lad.hand); }, (el, a) => { inHand(a, "bowl", 0, WHO.girl.hand); }], async (C, [m, g], L, s) => {
    const b = live(d) && firstBox(d), wx = clampX(L, b ? dripX(run.dj, b) - s * 18 : (L.x0 + L.x1) / 2);
    await $(dropIn(C, m, L, s));
    const her = C.wait(900).then((ok) => ok && dropIn(C, g, L, s)).then((ok) => ok && C.walk(g, L, clampX(L, wx - s * 28)));
    await $(C.walk(m, L, wx));
    C.pose(m, F.JUG, s);
    await $(C.wait(1500));
    await $(her);
    for (let i = 0; i < P.splashes; i++) {
      C.pose(m, F.SPLASH, s);
      C.pose(g, F.WASH, s);
      puff(run, m.x + s * 4, m.y - 34, { n: 4, spread: 12, colour: P.drip, dy: -4 });
      puff(run, g.x + s * 4, g.y - 34, { n: 3, spread: 10, colour: DJ_PAL.W, dy: -4 });
      await $(C.wait(550));
      C.pose(m, 0, s);
      C.pose(g, F.CROUCH, s);
      await $(C.wait(450));
    }
    C.pose(g, 0, s);
    await $(C.wait(500));
    await Promise.all([offWay(C, g, L, s), C.wait(500).then((ok) => ok && offWay(C, m, L, s))]);
  });
}
// By day: the swing, she first (he pushes), then he (higher, on his own).
async function swing(run, ctx, P) {
  const d = swingOn(run, P);
  cowOn(run, P);
  const halt = () => rigSet(run, 0);
  await scene(run, ctx, P, ["girl", "lad"], [], async (C, [g, m], L, s) => {
    const b = live(d) && firstBox(d), px = b ? b.x + (s > 0 ? (PIVOT[0] + 1) * 2 : b.w - (PIVOT[0] + 1) * 2) : (L.x0 + L.x1) / 2;
    const seat = clampX(L, px), period = 1400;
    await $(dropIn(C, g, L, s));
    const him = C.wait(700).then((ok) => ok && dropIn(C, m, L, s)).then((ok) => ok && C.walk(m, L, clampX(L, seat - s * 24)));
    await $(C.walk(g, L, seat));
    await $(fade(C, g, 0));
    rigSet(run, 1);
    await $(him);
    const pushes = C.hold([[m, [F.PUSH, 0], s]], (P.swings + 0.5) * period, period / 2);
    await $(rope(run, C, P.amp, P.swings, period));
    await $(pushes);
    rigSet(run, 0);
    C.place(g, clampX(L, seat + s * 18), L.y, -s);
    C.pose(g, 0, -s);
    await $(fade(C, g, 1));
    if (P.rounds > 1) {
      await $(C.walk(m, L, seat));
      await $(fade(C, m, 0));
      rigSet(run, 2);
      await $(rope(run, C, Math.min(34, P.amp * 1.2), P.swings, period * 1.1));
      rigSet(run, 0);
      C.place(m, seat, L.y, s);
      await $(fade(C, m, 1));
    }
    const end = s > 0 ? L.x1 : L.x0;
    await Promise.all([C.walk(g, L, end).then((ok) => ok && C.exit(g, s)), C.wait(600).then((ok) => ok && C.walk(m, L, end)).then((ok) => ok && C.exit(m, s))]);
  }, halt);
}
// A storm or hail by day: the straw kept since Christmas, burned against the hail.
async function straw(run, ctx, P) {
  const fire = strawOn(run, P);
  cowOn(run, P);
  let bundle = null;
  await scene(run, ctx, P, ["girl"], [(el, a) => { bundle = inHand(a, "bundle", 0, WHO.girl.hand); }], async (C, [a], L, s) => {
    const fx = spotX(fire, 22);
    await $(dropIn(C, a, L, s));
    await $(C.walk(a, L, clampX(L, fx != null ? fx - s * 16 : (L.x0 + L.x1) / 2)));
    C.pose(a, F.CROUCH, s);
    await $(C.wait(700));
    bundle.remove();
    if (live(fire)) emberSet(run, fire, "laid", 400);
    await $(C.wait(900));
    if (live(fire)) emberSet(run, fire, "flames", 1500);
    await $(C.wait(800));
    C.pose(a, 0, s);
    await $(C.wait(3200));
    if (live(fire)) emberSet(run, fire, "embers", 2500);
    await offWay(C, a, L, s);
  });
  await run.sleep(1500);
}
// The evening of the day: the child takes the wreath down from the gate.
async function down(run, ctx, P) {
  const gate = gateOn(run, P);
  cowOn(run, P);
  await scene(run, ctx, P, ["kid"], [], async (C, [a], L, s) => {
    await $(dropIn(C, a, L, s));
    const gx = spotX(gate, GATE_W / 2);
    if (gx != null) {
      await $(C.walk(a, L, clampX(L, gx - s * 10)));
      C.pose(a, F.REACH, s);
      await $(C.wait(800));
      gateSet(run, 0);
      inHand(a, "wreath", 3, WHO.kid.hand);
      C.pose(a, F.CARRY, s);
      await $(C.wait(800));
    }
    await offWay(C, a, L, s);
  });
}
const PLAY = { gather, weave, hang, mill, swing, straw, down };

async function play(run, ctx) {
  const P = plan(ctx);
  stageOf(run);
  await PLAY[P.scene](run, ctx, P);
  await run.sleep(1200);
}

defineSeason({
  id: "djurdjevdan-rs",
  name: "Đurđevdan",
  since: "0.2.9", // the release this show first ships in (dev/SEASONS.md, "since")
  aka: ["Ђурђевдан", "Djurdjevdan"], // the Cyrillic name, and the plain Latin spelling (Đ is not an accented D for the search)
  cultures: ["serbia"],
  date: DATE.fixed(5, 6),
  region: "nationwide",
  // The eve (herbs gathered, wreaths woven) is the one day before; nothing
  // is recorded after the day.
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the young woman", select: '[data-sf-actor="girl"]' },
    decor: { name: "the swing tree", id: "djurdjevdan-swing", min: 1 },
  },
  internals: { DJ_PAL, DAY_PAL, LAD_PAL, LAD_DAY, KID_PAL, KID_DAY, GIRL, LAD, KID, COW, HERBS, BASKET, WREATH, GATE, MILL, TREE, RIG, STRAW, ART, F, CW, ID, SCENES, plan, hail, sprites },
});
