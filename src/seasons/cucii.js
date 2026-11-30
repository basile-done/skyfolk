// cucii: Cucii (the Monday that opens Lent, Orthodox Easter −48; Muntenia, Brănești) with the masked bell-runners (lead-up Sat–Sun: a tall paper-flower mask is made flower by flower on a card and the bell belts are tried on; on the eve a rehearsal, and at dusk and night a small fire with two neighbours warming their hands; the day: the cuc in his tall flowered mask, cucoaice in headscarves and skirts and a sweeper with a willow broom run along the card tops with swinging bell belts, scatter the last grey wisps of winter and wish a neighbour health with a soft tap on the shoulder or a handshake; the mask goes on at dawn, a dance to a drum in the afternoon, a visit at dusk, the mask put away at night; no afterglow)
//
// A small story over three days (the folk custom only: no clergy, no
// church, nothing of Lent itself):
//   lead 0 (Sat)   a bare cardboard dome stands on a card on a peg; a young
//                  villager walks the cards with a paper flower in his hand,
//                  stops at the mask, reaches up and the flower is on; the next
//                  pass brings the next one (stage 0 → 3, streamers last).
//                  Bell belts hang from two card corners and ring as he
//                  passes them.
//   lead 1 (Sun)   the finished mask on its peg; the young man and a cucoaică
//                  rehearse at it (a belt shake, a practice jump). At dusk and
//                  at night a small wood fire burns on a card, two neighbours
//                  warming their hands by it.
//   day    (Mon)   the troupe: the cuc leads (a tall dome of paper flowers,
//                  a small cream face, a white fur beard, a belt of bells), two
//                  or three cucoaice follow (headscarf, cream mask, blouse,
//                  bell-shaped skirt, a short stick with a woolly tuft), the
//                  baba sweeps last. Ring marks rise from the belts; grey wisps
//                  on the cards scatter as the bells arrive; at a neighbour's
//                  card they stop: a tap on the shoulder with the tuft (or a
//                  handshake), a green sprig rises, the neighbour hops for joy.
//                  Dawn: the young man puts the mask on first; afternoon: a
//                  drummer plays and they leap in turn; dusk: a slow visit with
//                  warm glows; night: a short lantern-lit run, then the mask
//                  rests on its peg, the belt on the corner, its maker sitting
//                  beside it.
// Weather: snow is the punchline (the wisps are snow drifts that burst into
// snow, the baba sweeps a notch into the last cap, the sprig rises out of the
// snow); rain dulls the paper flowers and the streamers hang straight (no
// umbrella for the dome), the others carry umbrellas, the fire is small and
// steams; a storm hurries a smaller troupe, no dance, the fire unlit; wind
// streams the streamers back and swings the belts; fog: everyone glows and
// more, bigger wisps; heat: shades, a walk instead of a run, embers only;
// frost: breath, a slip on ice, the neighbour stamps his feet.

// ---- art
const CU_PAL = {
  ...PAL,
  p: "#e86aa6", // pink paper
  m: "#8e4bb8", // plum
  t: "#2fb7a8", // turquoise
  O: "#f08a2c", // orange
  G: "#b8862b", // bell shadow
  f: "#f0e4c8", // cream: mask card, wool
  c: "#b9b4ad", C: "#8f8a84", // dust grey and its shadow
  F: "#ffd98a", // firelight
  W: "#7d6fa8", // wet paper, a dull violet-grey
};
// the cucoaică's skirt colour (X) per palette
const SKIRTS = { u: { ...CU_PAL, X: PAL.u }, e: { ...CU_PAL, X: PAL.e }, m: { ...CU_PAL, X: "#8e4bb8" } };

// Building frames on a grid of characters (local to this show).
const grid = (w, h) => Array.from({ length: h }, () => Array(w).fill("."));
const out = (g) => g.map((r) => r.join(""));
const px = (g, x, y, ch) => { if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch; };
const hl = (g, x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) px(g, x, y, ch); };
const vl = (g, x, y0, y1, ch) => { for (let y = y0; y <= y1; y++) px(g, x, y, ch); };

// The chip: a dome of paper flowers 10 px wide on a cream ground, a tuft of
// three streamers at the crown, two static mirror pixels, a streamer hanging
// on each side. At (ox, oy) of g. flowers: how many flowers are on (the
// mask being made: 0, 2, 5, all); style: hang | stream | wet; sway: the
// streamers' ends swing back a pixel (the run).
const FLOWERS = ["r", "p", "y", "t", "O"];
const DOME = { 2: [5, 10], 3: [4, 11] }; // rows 4–10: columns 3–12
function dome(g, ox, oy, o = {}) {
  const style = o.style || "hang", n = o.flowers != null ? o.flowers : Infinity, wet = style === "wet";
  for (let y = 2; y <= 10; y++) {
    const [a, b] = DOME[y] || [3, 12];
    for (let x = a; x <= b; x++) {
      if (y === 2 || x === a || x === b) { px(g, ox + x, oy + y, "f"); continue; }
      // 2 × 2 flowers staggered like bricks, each with a 1 px centre
      const pr = Math.floor((y - 3) / 2), off = pr % 2, bx = Math.floor((x - 4 + off) / 2), col = FLOWERS[(bx + pr * 2 + 50) % 5];
      const centre = (x - 4 + off) % 2 === 1 && (y - 3) % 2 === 1, id = pr * 10 + bx;
      const on = FLOWER_ORDER.indexOf(id) < n || n === Infinity;
      px(g, ox + x, oy + y, !on ? "f" : wet ? (centre ? "f" : "W") : centre ? (col === "y" ? "n" : "y") : col);
    }
  }
  if (n === Infinity || n >= FLOWER_ORDER.length) { px(g, ox + 6, oy + 7, "g"); px(g, ox + 9, oy + 7, "g"); } // mirrors: static, no glint
  if (o.streamers === false) return;
  if (style === "stream") {
    [["r", 6, 1], ["t", 5, 1], ["p", 4, 1]].forEach(([c, x, y]) => px(g, ox + x, oy + y, c));
    hl(g, ox + 7, ox + 7, oy + 1, "r");
    [[5, "ryry"], [7, "tptp"], [9, "ry"]].forEach(([y, s]) => [...s].forEach((c, i) => px(g, ox + 2 - i, oy + y, c)));
    return;
  }
  [["r", 7], ["t", 8], ["p", 9]].forEach(([c, x]) => { px(g, ox + x, oy + 0, wet ? "W" : c); px(g, ox + x, oy + 1, wet ? "W" : c); });
  for (let y = 5; y <= 12; y++) {
    const end = y >= 11 && o.sway && !wet;
    px(g, ox + (end ? 1 : 2), oy + y, y % 2 ? "r" : "y");
    px(g, ox + 13, oy + y, y % 2 ? "t" : "p");
  }
}
// the order the flowers go on while the mask is made (block ids: row pair × 10 + column)
const FLOWER_ORDER = [12, 13, 22, 11, 14, 21, 23, 31, 32, 33, 1, 2, 3, 4, 10, 15, 20, 24, 30, 34, 0, 5, 25, 35, -1, 41, 42, 43, 40, 44];

// The cuc's body below the mask (rows 15–23 of his 16 × 24 frame), at (ox, oy):
// white shirt (shaded on the back edge), arms, a wide belt with three bells
// hanging below it, white trousers, opinci. arms: swing | swing2 | down | out
// | hand (the near arm out level: a handshake) | hips; legs: stride | close |
// tuck | splay; bells: -1 back, 1 forward; hip: the hips shifted (the shake).
function lower(g, ox, oy, o) {
  const hip = o.hip || 0, P = (x, y, ch) => px(g, ox + x, oy + y, ch);
  for (let y = 15; y <= 17; y++) { hl(g, ox + 4, ox + 11, oy + y, "w"); P(4, y, "g"); }
  const arms = {
    swing: [[12, 16, "w"], [13, 17, "s"], [3, 16, "w"], [2, 17, "s"]],
    swing2: [[12, 16, "w"], [12, 17, "s"], [3, 16, "w"], [3, 17, "s"]],
    down: [[12, 16, "w"], [12, 17, "s"], [3, 16, "w"], [3, 17, "s"]],
    out: [[12, 16, "w"], [13, 16, "w"], [14, 16, "s"], [3, 16, "w"], [2, 16, "w"], [1, 16, "s"]],
    hand: [[12, 16, "w"], [13, 16, "w"], [14, 16, "w"], [15, 16, "s"], [3, 16, "w"], [3, 17, "s"]],
    hips: [[12, 17, "s"], [3, 17, "s"], [12, 16, "w"], [3, 16, "w"]],
    up: [[12, 15, "w"], [13, 14, "w"], [13, 13, "w"], [13, 12, "s"], [3, 16, "w"], [3, 17, "s"]],
  }[o.arms || "down"];
  arms.forEach(([x, y, ch]) => P(x, y, ch));
  const L = (pts, ch) => pts.forEach(([x, y]) => P(x + hip, y, ch));
  ({
    stride: () => { L([[5, 21], [6, 21], [9, 21], [10, 21], [4, 22], [5, 22], [10, 22], [11, 22]], "w"); L([[3, 23], [4, 23], [11, 23], [12, 23]], "b"); },
    close: () => { L([[6, 21], [7, 21], [8, 21], [9, 21], [6, 22], [9, 22]], "w"); L([[5, 23], [6, 23], [9, 23], [10, 23]], "b"); },
    tuck: () => { L([[5, 21], [6, 21], [9, 21], [10, 21]], "w"); L([[5, 22], [6, 22], [10, 22], [11, 22]], "b"); },
    splay: () => { L([[5, 21], [10, 21], [4, 22], [11, 22]], "w"); L([[2, 23], [3, 23], [12, 23], [13, 23]], "b"); },
  })[o.legs || "close"]();
  for (let y = 19; y <= 20; y++) hl(g, ox + 6 + hip, ox + 9 + hip, oy + y, "w");
  hl(g, ox + 3 + hip, ox + 12 + hip, oy + 18, "a");
  for (const bx of [4, 7, 10]) {
    const x = bx + hip + (o.bells > 0 ? 1 : -1);
    P(x, 19, "y"); P(x + 1, 19, "y"); P(x, 20, "y"); P(x + 1, 20, "y"); P(x, 21, "G"); P(x + 1, 21, "G");
  }
}
// The cuc's mask face (rows 11–14): cream, two dot eyes, a short orange nose
// pointing forward, a white fur beard.
function face(g, ox, oy) {
  hl(g, ox + 5, ox + 10, oy + 11, "f");
  hl(g, ox + 5, ox + 10, oy + 12, "f"); px(g, ox + 7, oy + 12, "k"); px(g, ox + 9, oy + 12, "k");
  hl(g, ox + 5, ox + 9, oy + 13, "f"); px(g, ox + 10, oy + 13, "O"); px(g, ox + 11, oy + 13, "O");
  hl(g, ox + 5, ox + 10, oy + 14, "n");
}
// The cuc, 16 × 24: 0–3 the run (the bells swing back and forward), 4 jump,
// 5 slip, 6 handshake (the near arm out level), 7 the belt shake (hips to
// one side).
const CUC_POSES = [
  { arms: "swing", legs: "stride", bells: -1 }, { arms: "down", legs: "close", bells: 1, sway: true },
  { arms: "swing2", legs: "stride", bells: -1 }, { arms: "down", legs: "close", bells: 1, sway: true },
  { arms: "out", legs: "tuck", bells: 1 }, { arms: "out", legs: "splay", bells: -1 },
  { arms: "hand", legs: "close", bells: -1 }, { arms: "hips", legs: "close", bells: 1, hip: 2 },
];
const cucFrames = (style) => CUC_POSES.map((p) => { const g = grid(16, 24); dome(g, 0, 0, { style, sway: p.sway }); face(g, 0, 0); lower(g, 0, 0, p); return out(g); });
const CUC = { hang: cucFrames("hang"), stream: cucFrames("stream"), wet: cucFrames("wet") };

// The cucoaică, 14 × 20: a red headscarf with two yellow dots around a flat
// cream mask (dot eyes, a small smile), two red pixels at the neck (the
// pepper necklace), a white blouse with a red stitch on each sleeve, a belt
// with two bells, a bell-shaped skirt (X) with two yellow hem stripes and a
// narrow white apron, opinci. A short stick with a woolly tuft in the far
// hand, upright by the shoulder. Frames: 0–3 run, 4 jump, 5 slip, 6 the tap
// (the tuft forward at arm's length, level with the shoulder), 7 wave.
const SKIRT_W = [[4, 9], [3, 10], [3, 10], [2, 11], [2, 11], [1, 12], [1, 12], [1, 12]];
const TAP_ROWS = [6, 9]; // the shoulder rows: the tap stays within them
function cucoaica(o) {
  const g = grid(14, 20), P = (x, y, ch) => px(g, x, y, ch);
  hl(g, 5, 8, 0, "r"); hl(g, 4, 9, 1, "r"); P(5, 1, "y"); P(8, 1, "y");
  for (let y = 2; y <= 4; y++) { P(4, y, "r"); hl(g, 5, 8, y, "f"); P(9, y, "r"); }
  P(6, 3, "k"); P(8, 3, "k"); P(7, 4, "k"); P(8, 4, "k");
  hl(g, 5, 8, 5, "r"); P(6, 5, "f"); P(7, 5, "f");
  P(5, 6, "w"); P(6, 6, "r"); P(7, 6, "r"); P(8, 6, "w");
  for (let y = 7; y <= 9; y++) hl(g, 4, 9, y, "w");
  hl(g, 4, 9, 10, "a");
  const hem = o.hem || 0;
  SKIRT_W.forEach(([a, b], i) => {
    const y = 11 + i, s = y >= 16 ? hem : 0;
    hl(g, a + s, b + s, y, y === 16 || y === 18 ? "y" : "X");
    if (y <= 15) { P(7, y, "n"); P(8, y, "n"); }
  });
  for (const bx of [4, 9]) { const x = bx + (o.bells > 0 ? 1 : 0); P(x, 11, "y"); P(x, 12, "G"); }
  // the far arm (with the stick and tuft) and the near arm
  const tuft = (x, y) => { hl(g, x, x + 2, y, "f"); hl(g, x, x + 2, y + 1, "f"); hl(g, x, x + 2, y + 2, "f"); P(x + 1, y, "n"); };
  if (o.pose === "tap") {
    P(3, 7, "w"); P(3, 8, "r"); P(3, 9, "s");
    P(10, 7, "w"); P(10, 8, "r"); P(11, 7, "s"); tuft(11, 6);
  } else {
    const up = o.pose === "out" ? 0 : 1;
    if (o.pose === "out") { P(3, 7, "w"); P(2, 7, "r"); P(1, 7, "s"); P(10, 7, "w"); P(11, 7, "r"); P(12, 7, "s"); }
    else {
      P(3, 7, "w"); P(3, 8, "r"); P(2, 9, "s");
      if (o.pose === "wave") { P(10, 6, "w"); P(10, 5, "r"); P(11, 4, "s"); }
      else { P(10, 7, "w"); P(10, 8, "r"); P(10 + (o.swing || 0), 9, "s"); }
    }
    if (up) { vl(g, 2, 4, 8, "b"); tuft(1, 1); }
  }
  ({
    a: () => { P(3, 19, "b"); P(4, 19, "b"); P(9, 19, "b"); P(10, 19, "b"); },
    b: () => { P(5, 19, "b"); P(6, 19, "b"); P(8, 19, "b"); P(9, 19, "b"); },
    tuck: () => {},
    splay: () => { P(1, 19, "b"); P(2, 19, "b"); P(11, 19, "b"); P(12, 19, "b"); },
  })[o.feet || "b"]();
  return out(g);
}
const COA = [
  cucoaica({ feet: "a", bells: -1 }), cucoaica({ feet: "b", bells: 1, hem: 1, swing: 1 }), cucoaica({ feet: "a", bells: -1 }), cucoaica({ feet: "b", bells: 1, hem: 1 }),
  cucoaica({ feet: "tuck", bells: 1 }), cucoaica({ feet: "splay", pose: "out" }), cucoaica({ pose: "tap" }), cucoaica({ pose: "wave" }),
];

// The baba, 14 × 18: stooped, a dark headscarf, a cream mask with dot eyes, a
// grey-brown shawl, a long brown skirt, a willow broom held low in front.
// Frames: 0–3 walk, 4 jump, 5 slip, 6–7 the sweep (the broom forward, back).
function baba(o) {
  const g = grid(14, 18), P = (x, y, ch) => px(g, x, y, ch);
  hl(g, 6, 9, 0, "k"); hl(g, 5, 10, 1, "k"); P(10, 1, "a");
  for (let y = 2; y <= 3; y++) { P(5, y, "k"); hl(g, 6, 9, y, "f"); P(10, y, "a"); }
  P(7, 2, "k"); P(9, 2, "k");
  hl(g, 4, 10, 4, "l"); hl(g, 3, 10, 5, "l"); hl(g, 2, 10, 6, "l"); hl(g, 2, 9, 7, "l");
  [[2, 9], [2, 9], [1, 9], [1, 9], [1, 10], [1, 10], [1, 10], [1, 10]].forEach(([a, b], i) => hl(g, a, b, 8 + i, "b"));
  hl(g, 1, 10, 16, "a");
  if (o.arms === "out") { P(1, 6, "l"); P(0, 6, "s"); P(11, 6, "l"); P(12, 6, "s"); }
  // the broom: arm, hand, handle, twigs (sx: pushed forward 0 or back -2)
  const sx = o.sweep || 0;
  P(10, 7, "l"); P(11, 8, "s");
  [[11, 9], [11, 10], [12, 11], [12, 12], [12, 13]].forEach(([x, y]) => P(x + Math.min(0, sx), y, "b"));
  [[14, "yyly"], [15, "lyly"], [16, "y.yl"], [17, "y..y"]].forEach(([y, s]) => [...s].forEach((c, i) => c !== "." && P(10 + i + sx, y, c)));
  ({
    a: () => { P(3, 17, "k"); P(4, 17, "k"); P(7, 17, "k"); P(8, 17, "k"); },
    b: () => { P(5, 17, "k"); P(6, 17, "k"); },
    tuck: () => {},
    splay: () => { P(1, 17, "k"); P(2, 17, "k"); P(8, 17, "k"); P(9, 17, "k"); },
  })[o.feet || "b"]();
  return out(g);
}
const BABA = [baba({ feet: "a" }), baba({ feet: "b" }), baba({ feet: "a", sweep: -1 }), baba({ feet: "b" }), baba({ feet: "tuck" }), baba({ feet: "splay", arms: "out" }), baba({ sweep: 0 }), baba({ sweep: -2 })];

// The maker, 12 × 18: the cuc without his mask, a bare-headed young man
// (dark hair, a face with dot eyes); his body is the cuc's rows 15–23, so
// the mask going on reads at once. Frames: 0–3 walk, 4 jump, 5 slip, 6 reach
// up (placing a flower), 7 sitting (on a card's edge), 8 the belt shake.
function makerHead(g, oy) {
  const P = (x, y, ch) => px(g, x, y + oy, ch);
  hl(g, 4, 7, 1 + oy, "a"); hl(g, 3, 8, 2 + oy, "a");
  for (let y = 3; y <= 6; y++) { P(3, y, "a"); hl(g, 4, 8, y + oy, "s"); }
  P(4, 3, "a"); P(6, 4, "k"); P(8, 4, "k"); P(9, 5, "s"); P(7, 6, "d");
  hl(g, 5, 7, 7 + oy, "s"); hl(g, 5, 6, 8 + oy, "s");
}
function maker(p) {
  const g = grid(12, 18);
  if (p.sit) {
    makerHead(g, 3);
    for (let y = 12; y <= 13; y++) hl(g, 2, 9, y, "w");
    px(g, 2, 12, "g"); px(g, 1, 13, "s"); px(g, 10, 13, "s");
    hl(g, 1, 10, 14, "a"); px(g, 3, 15, "y"); px(g, 6, 15, "y"); px(g, 9, 15, "y");
    hl(g, 4, 10, 16, "w"); hl(g, 4, 9, 17, "w"); px(g, 11, 16, "b"); px(g, 11, 17, "b");
    return out(g);
  }
  makerHead(g, 0);
  lower(g, -2, -6, p);
  return out(g);
}
const MAKER = [...CUC_POSES.slice(0, 6), { arms: "up", legs: "close", bells: -1 }, { sit: true }, CUC_POSES[7]].map(maker);

// A neighbour, 12 × 18, unmasked (the visible face tells neighbours from
// maskers): A a man in a lambskin cap and a sleeveless coat, B a woman in a
// blue headscarf and a green skirt. Frames: 0 stand, 1 a happy hop (both
// arms up, feet a pixel off the ground), 2 a hand held out, 3 warming hands.
// shades: dark glasses across the eyes (the heat).
const EYE_ROW = { A: 4, B: 3 };
function neighbour(kind, pose, shades) {
  const g = grid(12, 18), dy = pose === 1 ? -1 : 0, P = (x, y, ch) => px(g, x, y + dy, ch), H = (a, b, y, ch) => hl(g, a, b, y + dy, ch);
  if (kind === "A") {
    H(4, 7, 0, "k"); H(3, 8, 1, "k"); H(3, 8, 2, "k");
    H(4, 8, 3, "s"); H(4, 8, 4, "s"); P(6, 4, "k"); P(8, 4, "k"); H(4, 8, 5, "s"); P(9, 5, "s"); H(5, 7, 6, "s");
    for (let y = 7; y <= 12; y++) { H(3, 9, y, "l"); P(6, y, "w"); }
    H(4, 5, 13, "a"); H(7, 8, 13, "a"); H(4, 5, 14, "a"); H(7, 8, 14, "a"); H(4, 5, 15, "a"); H(7, 8, 15, "a"); H(4, 5, 16, "a"); H(7, 8, 16, "a");
    H(3, 5, 17, "k"); H(7, 9, 17, "k");
  } else {
    H(4, 7, 0, "u"); H(3, 8, 1, "u");
    for (let y = 2; y <= 4; y++) { P(3, y, "u"); H(4, 7, y, "s"); P(8, y, "u"); }
    P(5, 3, "k"); P(7, 3, "k"); H(4, 7, 5, "u"); H(5, 6, 6, "s");
    for (let y = 7; y <= 9; y++) H(3, 8, y, "w");
    [[3, 8], [3, 8], [2, 9], [2, 9], [2, 9], [1, 10], [1, 10]].forEach(([a, b], i) => H(a, b, 10 + i, i === 6 ? "y" : "e"));
    H(4, 5, 17, "k"); H(7, 8, 17, "k");
  }
  const sleeve = kind === "A" ? "l" : "w", lx = kind === "A" ? 2 : 2, rx = kind === "A" ? 10 : 9;
  if (pose === 1) { [3, 4, 5, 6].forEach((y) => { P(lx, y, sleeve); P(rx, y, sleeve); }); P(lx, 2, "s"); P(rx, 2, "s"); }
  else if (pose === 2) { [8, 9, 10, 11].forEach((y) => P(lx, y, sleeve)); P(lx, 12, "s"); P(rx, 9, sleeve); P(rx + 1, 9, "s"); }
  else if (pose === 3) { [8, 9, 10, 11].forEach((y) => P(lx, y, sleeve)); P(lx, 12, "s"); P(rx, 10, sleeve); P(rx + 1, 10, "s"); P(rx + 1, 9, "s"); }
  else { [8, 9, 10, 11].forEach((y) => { P(lx, y, sleeve); P(rx, y, sleeve); }); P(lx, 12, "s"); P(rx, 12, "s"); }
  if (shades) hl(g, kind === "A" ? 5 : 4, 8, EYE_ROW[kind] + dy, "k");
  return out(g);
}
const NEIGH = Object.fromEntries(["A", "B"].flatMap((k) => [[k, [0, 1, 2, 3].map((p) => neighbour(k, p))], [`${k}shades`, [0, 1, 2, 3].map((p) => neighbour(k, p, true))]]));

// The drummer, 14 × 16: seated, unmasked, a dark cap, a big round drum on his
// knee (a light skin, a red rim), one stick: 0 up, 1 down.
function drummer(down) {
  const g = grid(14, 16), P = (x, y, ch) => px(g, x, y, ch);
  hl(g, 2, 5, 0, "k"); hl(g, 1, 6, 1, "k");
  for (let y = 2; y <= 4; y++) hl(g, 2, 5, y, "s");
  P(4, 3, "k"); P(6, 3, "s");
  for (let y = 5; y <= 10; y++) hl(g, 1, 6, y, "w");
  hl(g, 1, 8, 11, "a"); hl(g, 1, 8, 12, "a"); vl(g, 8, 13, 14, "a"); hl(g, 7, 9, 15, "k");
  hl(g, 9, 12, 6, "r"); P(8, 7, "r"); hl(g, 9, 12, 7, "l"); P(13, 7, "r");
  for (let y = 8; y <= 11; y++) { P(7, y, "r"); hl(g, 8, 12, y, "l"); P(13, y, "r"); }
  P(8, 12, "r"); hl(g, 9, 12, 12, "l"); P(13, 12, "r"); hl(g, 9, 12, 13, "r");
  P(7, 6, "s");
  if (down) { P(8, 7, "b"); P(9, 8, "b"); } else { P(8, 5, "b"); P(9, 4, "b"); P(10, 3, "b"); }
  return out(g);
}
const DRUMMER = [drummer(false), drummer(true)];

// The chip on its stand, 12 × 16: the cuc's dome and face on a peg, in four
// stages of finish: 0 bare cardboard, 1 two flowers, 2 five flowers, 3 all of
// them with the streamers.
function chip(stage) {
  const g = grid(12, 16), n = [0, 2, 5, Infinity][stage];
  dome(g, -2, 0, { flowers: n, streamers: stage === 3 });
  hl(g, 3, 8, 11, "f"); px(g, 5, 11, "k"); px(g, 7, 11, "k"); px(g, 9, 11, "O");
  hl(g, 3, 8, 12, "n");
  vl(g, 5, 13, 14, "b"); vl(g, 6, 13, 14, "b"); hl(g, 3, 8, 15, "b");
  return out(g);
}
const CHIP = [0, 1, 2, 3].map(chip);

// A bell belt hanging from a card's corner, 12 × 8: the strap over the
// corner, the belt across the card's face, three bells (1: swung).
function belt(swung) {
  const g = grid(12, 8);
  hl(g, 8, 11, 0, "a"); px(g, 10, 1, "a"); px(g, 9, 2, "a"); hl(g, 1, 9, 3, "a");
  for (const bx of [2, 5, 8]) { const x = bx + (swung ? 1 : 0); hl(g, x, x + 1, 4, "y"); hl(g, x, x + 1, 5, "y"); hl(g, x, x + 1, 6, "G"); }
  return out(g);
}
const BELT = [belt(false), belt(true)];

// A small wood fire, 12 × 12: two crossed logs and a flame of three shapes
// of the same height and area (the brightness never changes), and the logs
// alone (unlit, in a storm).
const FLAME = [".....F......", ".....FO.....", "....OFO.....", "....OyO.....", "...OOyOO....", "...OyyyO....", "..OOyyyOO...", "..OyyyyyO...", "...OyyyO...."];
const LOGS = ["..b......b..", "...bbaabb...", ".bb......bb."];
const shiftRow = (r, s) => (s > 0 ? `.${r.slice(0, -1)}` : s < 0 ? `${r.slice(1)}.` : r);
const FIRE = [0, -1, 1].map((s) => [...FLAME.map((r, y) => (y <= 4 ? shiftRow(r, s) : r)), ...LOGS]);
const UNLIT = [[...Array(9).fill("............"), ...LOGS]];

// Small marks (no outline): a ring of sound ")" (one or two arcs), a note, a
// sprig with one or two buds, a grey wisp of winter (two frames), a snow drift,
// a paper flower (five colours).
const RING = [["..y..", "...y.", "...y.", "...y.", "..y.."], ["y.y..", ".y.y.", ".y.y.", ".y.y.", "y.y.."]];
const NOTE = ["..kk.", "..k.k", "..k..", "..k..", ".yk..", "yyk..", "yy..."];
const SPRIG = [["..p..", "..e..", ".e.e.", "..e..", "ee...", "..e..", "..e.."], ["p.p..", ".e.e.", "..e..", "..ee.", ".e...", "..e..", "..e.."]];
const WISP = [["..cc...", ".c..cc.", "c..C..c", ".cC.Cc.", "..ccC.."], ["...cc..", ".cc..c.", "c..C..c", ".cC.Cc.", "..Ccc.."]];
const DRIFT = [["..nn...", ".nnnnn.", "nnngnnn", "ggnnngg"]];
const FLOWER = FLOWERS.map((c) => [`.${c}.`, `${c}${c === "y" ? "n" : "y"}${c}`, `.${c}.`]);

// Overlays on an outlined frame grid (one pixel more each side; painted
// without an outline): dark glasses across the eyes.
const shadeStrip = (frames, row, x0, x1) => frames.map((f, i) => {
  const g = grid(f[0].length + 2, f.length + 2), r = typeof row === "function" ? row(i) : row;
  if (r != null) hl(g, x0 + 1, x1 + 1, r + 1, "k");
  return out(g);
});

const ART = {
  cuc: { frames: CUC.hang, pal: CU_PAL }, cucWind: { frames: CUC.stream, pal: CU_PAL }, cucWet: { frames: CUC.wet, pal: CU_PAL },
  cucSnow: { frames: snowTop(CUC.hang, { maxRow: 3, thick: 2, rel: true }), ring: false, pal: CU_PAL },
  cucShades: { frames: shadeStrip(CUC.hang, 12, 6, 10), ring: false, pal: CU_PAL },
  cucoaicaU: { frames: COA, pal: SKIRTS.u }, cucoaicaE: { frames: COA, pal: SKIRTS.e }, cucoaicaM: { frames: COA, pal: SKIRTS.m },
  cucoaicaSnow: { frames: snowTop(COA, { maxRow: 2, thick: 2, rel: true, skip: "b" }), ring: false, pal: CU_PAL },
  cucoaicaShades: { frames: shadeStrip(COA, 3, 5, 8), ring: false, pal: CU_PAL },
  baba: { frames: BABA, pal: CU_PAL },
  babaSnow: { frames: snowTop(BABA, { maxRow: 2, thick: 2, rel: true }), ring: false, pal: CU_PAL },
  maker: { frames: MAKER, pal: CU_PAL },
  makerSnow: { frames: snowTop(MAKER, { maxRow: 2, thick: 2, rel: true }), ring: false, pal: CU_PAL },
  makerShades: { frames: shadeStrip(MAKER, (i) => (i === 7 ? 7 : 4), 5, 8), ring: false, pal: CU_PAL },
  neighbourA: { frames: NEIGH.A, pal: CU_PAL }, neighbourB: { frames: NEIGH.B, pal: CU_PAL },
  neighbourAshades: { frames: NEIGH.Ashades, pal: CU_PAL }, neighbourBshades: { frames: NEIGH.Bshades, pal: CU_PAL },
  drummer: { frames: DRUMMER, pal: CU_PAL },
  chip: { frames: CHIP, pal: CU_PAL },
  belt: { frames: BELT, pal: CU_PAL },
  fire: { frames: FIRE, pal: CU_PAL }, logs: { frames: UNLIT, pal: CU_PAL },
  ring: { frames: [RING[0]], ring: false, pal: CU_PAL }, rings: { frames: [RING[1]], ring: false, pal: CU_PAL },
  note: { frames: [NOTE], ring: false, pal: CU_PAL },
  sprig: { frames: [SPRIG[0]], ring: false, pal: CU_PAL }, sprig2: { frames: [SPRIG[1]], ring: false, pal: CU_PAL },
  wisp: { frames: WISP, ring: false, pal: CU_PAL }, wispBig: { frames: WISP, ring: false, scale: 3, pal: CU_PAL },
  drift: { frames: DRIFT, ring: false, pal: CU_PAL },
  flower: { frames: FLOWER, ring: false, pal: CU_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One sequence's plan. rnd: chance (the greeting, the mask's start); wide:
// a screen at least 1000 px wide (a third cucoaică). → {
//   scene: making | rehearsal | run,
//   extra: the phase's beat — fire (the eve at dusk and night); on the day
//          gather (dawn), dance (afternoon), visit (dusk), rest (night), or null,
//   fire: { lit, scale, glow } on the eve,
//   troupe: how many run, members: who, in order (the cuc leads, the baba last),
//   greet: tap | handshake, streamers: hang | stream | wet,
//   wisps: { n, kind: wisp | drift, big, drift (px) }, pace (× the walk),
//   legs (the most), neighbours (on the run), chipStart (the mask's stage at
//   the start of the making), buds (on the sprig), breath: all | stops | null,
//   fan (the cucoaică fans herself first), leaps (in the dance), shake }
function plan(ctx, rnd = Math.random, wide = false) {
  if (typeof rnd !== "function") rnd = Math.random;
  const fam = ctx.family, storm = fam === "storm", exc = fam === "exceptional", hot = ctx.band === "hot", ph = ctx.phase;
  const scene = ctx.part === "lead" ? (ctx.dayIndex >= 1 ? "rehearsal" : "making") : "run";
  let extra = null;
  if (scene === "rehearsal" && (ph === "dusk" || ph === "night") && !exc) extra = "fire";
  if (scene === "run" && !exc) extra = { dawn: "gather", morning: null, afternoon: storm ? null : "dance", dusk: "visit", night: "rest" }[ph] || null;
  const n = storm ? 2 : wide ? 5 : 4;
  const members = n === 2 ? ["cuc", "cucoaica"] : ["cuc", ...Array(n - 2).fill("cucoaica"), "baba"];
  const windy = ctx.condition === "windy" || ctx.condition === "windy-variant";
  const streamers = fam === "rain" || storm ? "wet" : windy ? "stream" : "hang";
  const wisps = { n: exc ? 0 : fam === "fog" ? 5 : fam === "cloudy" ? 3 : 2, kind: fam === "snow" ? "drift" : "wisp", big: fam === "fog", drift: windy ? 6 : 3 };
  return {
    scene, extra, troupe: n, members, streamers, wisps,
    greet: rnd() < 0.7 ? "tap" : "handshake",
    fire: { lit: !storm, scale: hot ? 0.7 : fam === "rain" ? 0.8 : 1, glow: hot ? 50 : 90, warm: !hot && !storm },
    pace: hot ? 1 : 1.25,
    legs: scene === "run" && ph === "night" ? 3 : 4,
    neighbours: scene === "run" && ph === "morning" ? 2 : 1,
    chipStart: ph === "dawn" ? 0 : ph === "afternoon" ? 1 : rnd() < 0.5 ? 0 : 1,
    buds: ctx.band === "mild" ? 2 : 1,
    breath: ctx.band === "freezing" ? "all" : ctx.band === "cold" ? "stops" : null,
    fan: ctx.band === "warm",
    leaps: hot ? 2 : 4, shake: hot,
    stamp: ctx.band === "freezing",
  };
}
// The four special days of the phases rule, fed to plan: the scene and the
// beat of each part, in each of the day's phases (for the tests).
const beatOf = (ctx) => { const p = plan(ctx, () => 0.5); return { scene: p.scene, extra: p.extra, greet: p.greet }; };

// Where member i of a troupe stands at a stop: `back` px behind x on leg k,
// along the route (onto the legs before it if the leg is too short; never
// before the first leg's start). → { leg, x }
const dirOf = (L) => Math.sign(L.x1 - L.x0) || 1;
const onLeg = (L, x) => Math.min(Math.max(L.x0, L.x1), Math.max(Math.min(L.x0, L.x1), x));
function trailSpot(legs, k, x, back) {
  let g = k, L = legs[g], pos = onLeg(L, x), room = Math.abs(pos - L.x0);
  while (back > room && g > 0) { back -= room; g--; L = legs[g]; pos = L.x1; room = Math.abs(L.x1 - L.x0); }
  return { leg: g, x: pos - dirOf(L) * Math.min(back, room) };
}
// Every member's spot at a stop on leg k at x (a card's figure there): the
// greeter stands just before it; with a tap the cuc stands just past it and
// the first cucoaică before it; the others behind, gap px apart.
function stopSpots(legs, k, x, n, gap, greet) {
  const L = legs[k], d = dirOf(L);
  if (greet === "tap" && n > 1) return [{ leg: k, x: onLeg(L, x + d * 22) }, ...Array.from({ length: n - 1 }, (_, i) => trailSpot(legs, k, x - d * 16, i * gap))];
  return Array.from({ length: n }, (_, i) => trailSpot(legs, k, x - d * 16, i * gap));
}
// A leg on a figure's card made long enough to walk up to it and past it.
function spanLeg(L, x, pad = 26) {
  const d = dirOf(L), lo = L.c.l + pad, hi = L.c.r - pad, cl = (v) => Math.min(hi, Math.max(lo, v));
  if ((x - L.x0) * d < 40) L.x0 = cl(x - d * 40);
  if ((L.x1 - x) * d < 30) L.x1 = cl(x + d * 30);
  return L;
}
// The x of a figure on a card's leg: well along it, room on both sides.
const figureX = (L) => { const len = Math.abs(L.x1 - L.x0); return L.x0 + dirOf(L) * Math.max(16, Math.min(len - 22, len * 0.6)); };

// ---- the troupe's kinds
// frames, the belt (ring marks rise from it, px from the top), the mouth
// (breath), the umbrella's top-left (px; the shaft ends in the hand)
const KINDS = {
  cuc: { stand: 1, jump: 4, slip: 5, act: 6, shake: 7, belt: 38, mouth: [6, 28] },
  cucoaica: { stand: 1, jump: 4, slip: 5, act: 6, wave: 7, belt: 22, mouth: [3, 10], umbrella: [-12, -16] },
  baba: { stand: 1, jump: 4, slip: 5, sweep: 6, belt: null, mouth: [6, 8], umbrella: [6, -18] },
  maker: { stand: 1, jump: 4, slip: 5, act: 6, shake: 8, belt: 26, mouth: [4, 12], umbrella: [4, -12] },
};
// data-sf-actor of each kind (the self-test looks for the cuc)
const ACTORS = { cuc: { name: "cuc" }, cucoaica: { name: "cucoaica" }, baba: { name: "baba" }, maker: { name: "maker" } };
const GAP = 26; // px between members
const ROOM = 62; // px a card needs above it for the tallest member (an umbrella included)
const SKIRT_ORDER = ["cucoaicaU", "cucoaicaE", "cucoaicaM"];

function bodyOf(S, P, kind, i, st) {
  if (kind === "cuc") return S[P.streamers === "stream" ? "cucWind" : P.streamers === "wet" ? "cucWet" : "cuc"];
  if (kind === "cucoaica") return S[SKIRT_ORDER[(((st && st.skirt) || 0) + i) % 3]];
  return S[kind];
}

// The route for a pass (null without two platforms with room for the troupe):
// o.start a card element to start on, o.max the most legs.
function planLegs(run, side, o = {}) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= ROOM);
  if (cards.length < 2) return null;
  const legs = route(cards, 26, innerWidth, innerHeight, side, Math.random, o.start ? (c) => c.el === o.start : null);
  return legs && o.max ? legs.slice(0, Math.max(2, o.max)) : legs;
}
const legOn = (legs, el) => (legs ? legs.findIndex((L) => L.c.el === el) : -1);

// ---- the troupe on the cards
// A pass of several members on one route (castPass: a scroll, resize or
// dialog hops them all out). Each walks the route gap px behind the one
// before (they start lag ms apart at the same speed); at a stop each walks
// to its spot, the leader waits for the others, the stop's action plays, and
// they go on together. Without cards: a stroll along the bottom edge with
// one stop in the middle of the screen. o: kinds, side, legs, stops [{ leg,
// x, greet, action(C, M), end }], pace, glow (an extra glow at dusk), skirt,
// watch(M) (wisps), sweep (the baba sweeps the last card), stroll(C, M)
// (the action in the middle of the stroll). → true if it played to the end.
async function troupe(run, S, ctx, P, o) {
  const look = LOOKS.of(ctx), k = (o.pace || P.pace) * (look.hurry ? LOOKS.HURRY : 1);
  const speed = 70 * k, cycle = 480 / k, lag = (GAP / speed) * 1000, legs = o.legs, stops = o.stops || [];
  let done = false;
  const ok = await castPass(run, { side: o.side, legs, speed, cycle }, async (C) => {
    const M = o.kinds.map((kind, i) => {
      const K = KINDS[kind], sp = bodyOf(S, P, kind, i, { skirt: o.skirt || 0 });
      const a = C.actor(sp, ACTORS[kind].name, {
        dress: (el) => {
          const strips = { cuc: { snow: S.cucSnow, shades: S.cucShades }, cucoaica: { snow: S.cucoaicaSnow, shades: S.cucoaicaShades }, baba: { snow: S.babaSnow }, maker: { snow: S.makerSnow, shades: S.makerShades } }[kind];
          LOOKS.dress(run, el, look, { umbrella: K.umbrella, strips, glow: kind === "cuc" ? 76 : 64, mouth: P.breath === "all" ? K.mouth : undefined });
          if (o.glow) run.glow(el, o.glow, sp.w / 2, sp.h / 2);
          if (o.flower != null && kind === "maker") wearFrame(el, S.flower, 21, 20, "flower", o.flower);
        },
      });
      return { kind, K, a, i, moving: false };
    });
    if (o.watch) o.watch(M);
    // ring marks from the belts while they run, and on every landing
    (async () => {
      while (!done && !C.halted && !run.dead) {
        for (const m of M) if (m.moving && m.K.belt && m.a.el.isConnected && +getComputedStyle(m.a.el).opacity > 0.5) ring(run, S, m);
        if (!(await run.sleep(700))) return;
      }
    })();
    if (!legs) return strollAll(C, M);
    stops.forEach((s) => { s.spots = stopSpots(legs, s.leg, s.x, M.length, GAP, s.greet); s.n = 0; s.done = false; });
    const res = await Promise.all(M.map((m) => walkOne(C, M, m)));
    return res.every(Boolean);
  });
  done = true;
  return ok;

  function landFx(m, L) {
    if (m.K.belt) ring(run, S, m);
    const a = m.a, wet = ctx.family === "rain" || ctx.family === "storm";
    if (wet) puff(run, a.x, a.y, { n: 3, spread: 16, colour: "#a8d4ff" });
    if (wet && m.kind === "cuc") puff(run, a.x - a.d * 12, a.y - a.h + 22, { n: 1, spread: 4, colour: "#a8d4ff", ms: 600, dy: 8 }); // a drip from the dome's edge
  }
  async function walkOne(C, M, m) {
    const a = m.a, i = m.i;
    if (i && !(await C.wait(i * lag))) return false;
    for (let g = 0; g < legs.length; g++) {
      const L = legs[g], d = dirOf(L);
      if (g === 0) { if (!(await C.drop(a, L, L.x0, d))) return false; landFx(m, L); }
      m.moving = true;
      // a slip on ice, everyone at the same spot (a long leg without a stop)
      if (look.slip && g === slipLeg() && !stops.some((s) => s.spots[i].leg === g)) {
        if (!(await C.walk(a, L, L.x0 + d * Math.abs(L.x1 - L.x0) * 0.35))) return false;
        C.pose(a, m.K.slip, d);
        run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
        const x1 = onLeg(L, a.x + d * 34);
        if (!(await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x1, a.y)], 650, "cubic-bezier(.2,.7,.3,1)"))) return false;
        a.x = x1;
        if (!(await C.wait(200))) return false;
      }
      for (const s of stops) {
        const sp = s.spots[i];
        if (sp.leg !== g || s.done) continue;
        if (Math.abs(sp.x - a.x) > 1 && !(await C.walk(a, L, sp.x))) return false;
        m.moving = false;
        C.pose(a, -1, d); // marking time in place
        s.n++;
        if (i === 0) {
          const until = performance.now() + 12000;
          while (s.n < M.length && performance.now() < until) if (!(await C.wait(60))) return false;
          M.forEach((x) => C.pose(x.a, x.K.stand, x.a.d));
          if (P.breath === "stops") M.forEach((x) => breath(run, x.a.x + x.a.d * 6, x.a.y - x.a.h + 14));
          const ok = await s.action(C, M);
          s.done = true;
          if (!ok) return false;
          if (s.end) return true;
        } else {
          while (!s.done) if (!(await C.wait(60))) return false;
          if (s.end) return true;
        }
        m.moving = true;
      }
      if (g === legs.length - 1 && m.kind === "baba" && o.sweep) {
        if (!(await C.walk(a, L, L.x1))) return false;
        if (!(await sweep(C, m, L))) return false;
      }
      if (!(await C.walk(a, L, L.x1))) return false;
      if (g < legs.length - 1) {
        const n = legs[g + 1];
        if (!(await C.jump(a, n.x0, n.y, 30 + Math.abs(n.x0 - a.x) * 0.15))) return false;
        C.land(a, n);
        landFx(m, n);
      }
    }
    m.moving = false;
    return C.exit(a);
  }
  function slipLeg() { return legs.findIndex((L) => Math.abs(L.x1 - L.x0) >= 120); }
  // the baba sweeps the last card: the broom forward and back, a little dust
  // (in snow, a notch swept into the cap)
  async function sweep(C, m, L) {
    const a = m.a;
    C.cycle(a, 6, 2, 400);
    const ok = await C.wait(800);
    const ex = a.x + a.d * 16;
    puff(run, ex, a.y - 2, { n: 4, spread: 14, colour: ctx.family === "snow" ? undefined : "#b9b4ad", dx: a.d * 8 });
    if (L.c.cap) for (let k = 0; k <= 10; k += 2) CAPS.dent(L.c, ex + a.d * k);
    return ok;
  }
  // Without cards: along the bottom edge, one stop in the middle of the screen.
  async function strollAll(C, M) {
    const vw = innerWidth, side = o.side || 1;
    const at = (a, u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
    const leg = (a, u0, u1) => { C.pose(a, -1, side); return C.move(a.el, [at(a, u0), at(a, u1)], (Math.abs(u1 - u0) * (vw + a.w) / speed) * 1000); };
    const u0 = side > 0 ? 0 : 1, u2 = 1 - u0;
    let n = 0, released = false;
    const res = await Promise.all(M.map(async (m) => {
      const a = m.a, um = 0.5 - side * (m.i * GAP) / vw;
      if (m.i && !(await C.wait(m.i * lag))) return false;
      m.moving = true;
      if (!(await leg(a, u0, um))) return false;
      m.moving = false;
      C.pose(a, m.K.stand, side);
      n++;
      if (m.i === 0) {
        const until = performance.now() + 12000;
        while (n < M.length && performance.now() < until) if (!(await C.wait(60))) return false;
        const ok = o.stroll ? await o.stroll(C, M) : await strollWave(C, M);
        released = true;
        if (!ok) return false;
      } else while (!released) if (!(await C.wait(60))) return false;
      m.moving = true;
      return leg(a, um, u2);
    }));
    return res.every(Boolean);
  }
  // the wish without a neighbour: a cucoaică (or the first) turns to the
  // viewer and waves, a sprig rises from her hand
  async function strollWave(C, M) {
    const m = M.find((x) => x.kind === "cucoaica") || M[0];
    C.pose(m.a, m.K.wave != null ? m.K.wave : m.K.act);
    rise(run, m.a.el, S[P.buds > 1 ? "sprig2" : "sprig"], m.a.w / 2, 12, { dx: 0, up: 14, ms: 1000, cls: "cu-sprig" });
    const ok = await C.wait(1200);
    C.pose(m.a, m.K.stand);
    return ok;
  }
}
// One ring mark from a member's belt.
function ring(run, S, m) {
  const a = m.a;
  rise(run, a.el, Math.random() < 0.5 ? S.ring : S.rings, a.w / 2 - a.d * 6, m.K.belt, { dx: -a.d * 4, up: 12, ms: 500 });
}

// ---- decorations
// Figures standing on chosen cards (cardSpots), placed at a viewport x on
// the card's top. list: [{ el, x, frame, ... }]; o: id, h, sprite(spot, box),
// drawn(box, spot).
function figures(run, S, id, list, o) {
  const spots = list.map((s) => {
    const sp = o.sprite(s), c = s.card;
    return { ...s, frac: Math.min(1, Math.max(0, (s.x - sp.w / 2 - (c.left + 6)) / Math.max(1, c.width - 12 - sp.w))) };
  });
  return cardSpots(run, id, spots, {
    h: o.h, sink: o.sink != null ? o.sink : 2,
    sprite: (box) => o.sprite(box.data.spots.find((k) => k.el === box.card.el)),
    drawn: (box, s) => { box.el.dataset.frame = s.frame || 0; if (o.drawn) o.drawn(box, s); },
  });
}
// a spot's frame, kept for redraws (and as data-frame on its box, for the tests)
function frameOf(d, s, f) {
  const el = spotFrame(d, s, f);
  if (el) el.parentNode.dataset.frame = f;
  return el;
}
const boxFor = (d, s) => (d && !d.dead ? d.boxes.get(s.el) || null : null);

// The neighbours on the troupe's route (one, two on the long morning run).
function neighbours(run, S, ctx, P, list) {
  const wet = ctx.family === "rain" || ctx.family === "storm", hot = ctx.band === "hot";
  list.forEach((s, i) => { s.kind = P.stamp ? "A" : i % 2 ? "B" : Math.random() < 0.5 ? "A" : "B"; s.frame = P.stamp ? 3 : 0; });
  const sprite = (s) => S[`neighbour${s ? s.kind : "A"}${hot ? "shades" : ""}`];
  const d = figures(run, S, "neighbour", list, {
    h: S.neighbourA.h + 16, sprite,
    drawn: (box, s) => {
      const L = s.x0 - box.x, T = s.y0 - box.y;
      if (wet) box.el.insertAdjacentHTML("beforeend", imgHtml(sharedArt().umbrella, L + 4, T - 10));
    },
  });
  // in a frost he stamps his feet while he waits
  if (P.stamp) {
    const tick = () => {
      if (d.dead || run.dead) return;
      for (const s of d.data.spots) if (!s.busy) frameOf(d, s, s.frame === 3 ? 0 : 3);
      run.later(600, tick);
    };
    run.later(600, tick);
  }
  return d;
}
// The wish at a neighbour: a tap on the shoulder with the tuft (or a
// handshake), a sprig rises, the neighbour hops for joy.
async function wish(run, S, P, C, M, d, s, greet) {
  const cuc = M.find((m) => m.kind === "cuc"), coa = M.find((m) => m.kind === "cucoaica") || cuc;
  s.busy = true;
  frameOf(d, s, 0);
  try {
    if (P.fan && coa !== cuc) { C.pose(coa.a, coa.K.wave, coa.a.d); if (!(await C.wait(600))) return false; C.pose(coa.a, coa.K.stand); }
    if (greet === "tap" && coa !== cuc) {
      C.pose(coa.a, coa.K.act, Math.sign(s.cx - coa.a.x) || coa.a.d);
      if (!(await C.wait(700))) return false;
      C.pose(coa.a, coa.K.stand);
    } else {
      C.pose(cuc.a, cuc.K.act, Math.sign(s.cx - cuc.a.x) || cuc.a.d);
      frameOf(d, s, 2);
      if (!(await C.wait(900))) return false;
      C.pose(cuc.a, cuc.K.stand);
      frameOf(d, s, 0);
    }
    const box = boxFor(d, s);
    if (box) rise(run, box.el, S[P.buds > 1 ? "sprig2" : "sprig"], s.cx - box.x, box.h - 14, { dx: 0, up: 14, ms: 1000, cls: "cu-sprig" });
    if (P.breath && box) breath(run, s.cx + 6, s.y0 + 12, { parent: d.g });
    frameOf(d, s, 1);
    const ok = await C.wait(800);
    frameOf(d, s, 0);
    return ok;
  } finally {
    s.busy = false;
  }
}

// The grey wisps of winter (snow drifts in snow) on the route's cards; the
// cuc's bells scatter each one he reaches.
function wisps(run, S, P, list) {
  const sp = P.wisps.kind === "drift" ? S.drift : P.wisps.big ? S.wispBig : S.wisp;
  const id = P.wisps.kind === "drift" ? "drifts" : "wisps";
  const d = run.decorate({
    id, zone: "top", inset: 0, sink: P.wisps.kind === "drift" ? 4 : 1, h: sp.h + 6,
    data: { list },
    pick: (cards, dd) => cards.filter((c) => dd.data.list.some((w) => w.el === c.el && !w.gone)),
    draw: (box) => {
      box.el.innerHTML = "";
      box.data.list.forEach((w, i) => {
        if (w.el !== box.card.el || w.gone) return;
        const el = frameEl(sp, 0, w.rel - sp.w / 2, box.h - sp.h, { attrs: `data-w="${i}"` });
        box.el.appendChild(el);
        if (sp.n > 1) el.querySelector("img").animate([{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 1200, easing: "steps(2)", iterations: Infinity });
        el.animate([{ transform: `translateX(${-P.wisps.drift}px)` }, { transform: `translateX(${P.wisps.drift}px)` }], { duration: 1500 + i * 230, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
      });
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
  d.scatter = (pos) => {
    if (d.dead) return;
    d.data.list.forEach((w, i) => {
      if (w.gone || !w.card || Math.abs(pos.y - w.card.top) > 10 || Math.abs(pos.x - (w.card.left + w.rel)) > 16) return;
      w.gone = true;
      const box = d.boxes.get(w.el), el = box && box.el.querySelector(`[data-w="${i}"]`);
      if (el) el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
      if (box) puff(run, w.card.left + w.rel, box.y + box.h - 4, { parent: d.g, n: 5, spread: 22, colour: P.wisps.kind === "drift" ? undefined : "#b9b4ad" });
    });
  };
  return d;
}

// The mask on its peg on a card (stage = frame); soft glow behind it at dusk and night.
function chipDecor(run, S, ctx, card, x, stage, extra = {}) {
  const lamp = ctx.phase === "night" || ctx.phase === "dusk";
  return figures(run, S, "chip", [{ el: card.el, card, x, frame: stage }], {
    h: S.chip.h + 4, sprite: () => S.chip,
    drawn: (box, s) => { if (lamp) box.el.insertAdjacentHTML("afterbegin", glowHtml(60, s.x0 - box.x + S.chip.w / 2, box.h - S.chip.h / 2)); },
    ...extra,
  });
}
// Bell belts hanging from the top-right corner of chosen cards; they ring
// when someone passes (or now and then in the wind).
function beltsDecor(run, S, ctx, els) {
  const sp = S.belt;
  const d = run.decorate({
    id: "belts", zone: "top-right", w: sp.w, h: sp.h, inset: 6, sink: sp.h - 6,
    data: { els },
    pick: (cards, dd) => cards.filter((c) => dd.data.els.includes(c.el)),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0); },
    grow: (box) => box.el.animate([{ transform: "translateY(-10px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 500, delay: box.i * 200, easing: "ease-out" }),
  });
  d.swing = (box) => {
    if (!box || box.swung || d.dead) return;
    box.swung = true;
    const f = box.el.firstChild;
    setFrame(f, sp, 1);
    rise(run, box.el, S.ring, sp.w / 2, 14, { dx: 0, up: 10, ms: 500 });
    run.later(600, () => { setFrame(f, sp, 0); box.swung = false; });
  };
  if (windOf(ctx) >= 2) {
    const tick = () => { if (d.dead || run.dead) return; if (DECOR.state === "shown") for (const b of d.boxes.values()) if (Math.random() < 0.5) d.swing(b); run.later(1400, tick); };
    run.later(900, tick);
  }
  return d;
}
// Ring a belt as a figure passes it.
const beltWatch = (d) => (pos) => {
  if (!d || d.dead) return;
  for (const b of d.boxes.values()) if (Math.abs(pos.y - b.card.top) < 10 && pos.x > b.x - 12 && pos.x < b.x + b.w + 12) d.swing(b);
};

// The fire on the eve: logs and a slow flame on the widest card, two
// neighbours warming their hands beside it (one hops now and then); sparks
// rise slowly (steam in the rain); unlit in a storm (they stand under
// umbrellas), embers in the heat.
function fireDecor(run, S, ctx, P, card) {
  const f = P.fire, wet = ctx.family === "rain" || ctx.family === "storm", nb = (k) => S[`neighbour${k}${ctx.band === "hot" ? "shades" : ""}`];
  const W = 104, H = 62;
  const d = run.decorate({
    id: "fire", zone: "centre-top", at: 0.5, w: W, h: H, inset: 8, sink: 2,
    data: { card: card.el },
    keep: () => { const ph = run.ctx().phase; return ph === "dusk" || ph === "night"; },
    pick: (cards, dd) => cards.filter((c) => c.el === dd.data.card),
    draw: (box) => {
      const fs = f.lit ? S.fire : S.logs, fx = W / 2 - fs.w / 2, fy = H - fs.h;
      const nf = f.warm ? 3 : 0;
      let h = f.lit ? glowHtml(f.glow, W / 2, H - 12) : "";
      h += frameHtml(fs, 0, fx, fy, { cls: "cu-fire", foot: true, style: f.scale !== 1 ? `transform:scale(${f.scale})` : "" });
      h += frameHtml(nb("A"), nf, 4, H - nb("A").h, { attrs: 'data-cu="neighbour"' });
      h += frameHtml(nb("B"), nf, W - 4 - nb("B").w, H - nb("B").h, { attrs: 'data-cu="neighbour"', flip: true });
      if (wet) {
        const u = sharedArt().umbrella;
        h += imgHtml(u, 8, H - nb("A").h - 10) + imgHtml(u, W - 4 - nb("B").w + 5 - 19, H - nb("B").h - 10);
      }
      box.el.innerHTML = h;
      if (f.lit) box.el.querySelector(".cu-fire img").animate([{ transform: "translateX(0)" }, { transform: `translateX(${-3 * fs.w}px)` }], { duration: 1350, easing: "steps(3)", iterations: Infinity });
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" }),
  });
  let k = 0;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    if (DECOR.state === "shown") for (const box of d.boxes.values()) {
      if (f.lit) puff(run, box.x + W / 2, box.y + H - 22, { parent: d.g, n: 2, spread: 8, colour: wet ? "#c8ccd2" : "#ffd98a", ms: 900 });
      if (++k % 2 === 0) {
        const els = box.el.querySelectorAll('[data-cu="neighbour"]'), el = els[(k / 2) % 2], sp = nb((k / 2) % 2 ? "B" : "A");
        if (el) { setFrame(el, sp, 1); run.later(800, () => setFrame(el, sp, f.warm ? 3 : 0)); }
      }
    }
    run.later(2500, tick);
  };
  run.later(1200, tick);
  return d;
}

// The drummer on a card: a two-beat rhythm, a note rising every second beat.
function drummerDecor(run, S, card, x) {
  const sp = S.drummer;
  const d = figures(run, S, "drummer", [{ el: card.el, card, x, frame: 0 }], {
    h: sp.h + 16, sprite: () => sp,
    drawn: (box) => { const img = box.el.querySelector("img"); if (img) img.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 800, easing: "steps(2)", iterations: Infinity }); },
  });
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const s = d.data.spots[0], box = boxFor(d, s);
    if (box && DECOR.state === "shown") rise(run, box.el, S.note, s.x0 - box.x + sp.w - 6, box.h - sp.h + 8, { up: 14, ms: 1400 });
    run.later(1600, tick);
  };
  run.later(800, tick);
  return d;
}

// ---- the parts
// Saturday: the mask is made, a flower each pass.
async function making(run, S, ctx, P, st) {
  const passes = run.left() > 40000 ? 3 : 2;
  for (let p = 0; p < passes; p++) {
    if (!(await run.settle(1500))) return;
    const side = st.step % 2 ? -1 : 1;
    st.step++;
    const legs = planLegs(run, side, { start: st.chip && !st.chip.dead ? st.chipCard : null });
    if (legs && (!st.chip || st.chip.dead)) {
      const L = legs[Math.min(1, legs.length - 1)];
      st.chipCard = L.c.el;
      st.chip = chipDecor(run, S, ctx, L.c, figureX(L), P.chipStart);
      st.stage = P.chipStart;
      const other = legs.filter((g) => g !== L).map((g) => g.c.el).slice(0, 2);
      if (!st.belts || st.belts.dead) st.belts = beltsDecor(run, S, ctx, other);
    } else if (legs && p === 0) { st.stage = P.chipStart; frameOf(st.chip, st.chip.data.spots[0], st.stage); } // each sequence makes the mask again
    const k = st.chip && !st.chip.dead ? legOn(legs, st.chipCard) : -1, s = st.chip && st.chip.data.spots[0];
    const stops = [];
    if (k >= 0 && s && st.stage < 3) {
      const cx = s.cx != null ? s.cx : s.x;
      spanLeg(legs[k], cx);
      stops.push({ leg: k, x: cx, greet: "reach", action: async (C, M) => {
        const m = M[0];
        C.pose(m.a, m.K.act, Math.sign(cx - m.a.x) || m.a.d);
        if (!(await C.wait(700))) return false;
        const fl = m.a.el.querySelector('[data-look="flower"]');
        if (fl) fl.remove();
        st.stage = Math.min(3, st.stage + 1);
        frameOf(st.chip, s, st.stage);
        const box = boxFor(st.chip, s);
        if (box) puff(run, cx, s.y0 + 10, { parent: st.chip.g, n: 4, spread: 18, colour: CU_PAL[FLOWERS[st.flower % 5]] });
        const ok = await C.wait(500);
        C.pose(m.a, m.K.stand);
        return ok;
      } });
    }
    st.flower = (st.flower || 0) + 1;
    const pass = troupe(run, S, ctx, P, { kinds: ["maker"], side, legs, stops, pace: 1, flower: st.flower % 5 });
    const el = actorNamed(run, "maker");
    if (el && st.belts) follow(run, el, beltWatch(st.belts));
    if (!(await pass)) return;
    if (!(await run.sleep(900))) return;
  }
}

// Sunday: a rehearsal at the finished mask; the fire on the eve.
async function rehearsal(run, S, ctx, P, st) {
  const reps = P.extra === "fire" ? 1 : 2;
  for (let p = 0; p < reps; p++) {
    if (!(await run.settle(1500))) return;
    const side = st.step % 2 ? -1 : 1;
    st.step++;
    const legs = planLegs(run, side, { start: st.chip && !st.chip.dead ? st.chipCard : null });
    if (legs && (!st.chip || st.chip.dead)) {
      const L = legs[Math.min(1, legs.length - 1)];
      st.chipCard = L.c.el;
      st.chip = chipDecor(run, S, ctx, L.c, figureX(L), 3);
      const other = legs.find((g) => g !== L);
      if (other && (!st.belts || st.belts.dead)) st.belts = beltsDecor(run, S, ctx, [other.c.el]);
    }
    const k = st.chip && !st.chip.dead ? legOn(legs, st.chipCard) : -1, s = st.chip && st.chip.data.spots[0];
    const stops = [];
    if (k >= 0 && s) {
      const cx = s.cx != null ? s.cx : s.x;
      spanLeg(legs[k], cx);
      stops.push({ leg: k, x: cx, greet: "practice", action: (C, M) => practise(run, S, C, M) });
    }
    const pass = troupe(run, S, ctx, P, { kinds: ["maker", "cucoaica"], side, legs, stops, pace: 1, skirt: st.step });
    const el = actorNamed(run, "maker");
    if (el && st.belts) follow(run, el, beltWatch(st.belts));
    if (!(await pass)) return;
    if (!(await run.sleep(800))) return;
  }
  if (P.extra === "fire") {
    if (!st.fire || st.fire.dead) {
      const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 130 && c.room >= 64 && c.el !== st.chipCard);
      const c = cards.sort((a, b) => b.width - a.width)[0];
      if (c) st.fire = fireDecor(run, S, ctx, P, c);
    }
    await run.sleep(10000);
  }
}
// At the mask: the young man shakes his belt twice, the cucoaică practises a jump.
async function practise(run, S, C, M) {
  const mk = M[0], co = M[1];
  for (let i = 0; i < 4; i++) {
    C.pose(mk.a, i % 2 ? mk.K.stand : mk.K.shake);
    if (i % 2 === 0) ring(run, S, mk);
    if (!(await C.wait(300))) return false;
  }
  if (co) {
    if (!(await C.jump(co.a, co.a.x, co.a.y, 20, co.K.jump, 520))) return false;
    C.land(co.a);
    ring(run, S, co);
    C.pose(co.a, co.K.stand);
  }
  return C.wait(400);
}

// The day: the run (in every phase), with the phase's beat before or after it.
async function theDay(run, S, ctx, P, st) {
  if (!(await run.settle(1500))) return;
  const side = st.step % 2 ? -1 : 1;
  st.step++;
  let start = null;
  if (P.extra === "gather") start = await gather(run, S, ctx, P, side);
  if (start === false) return;
  if (!(await run.settle(1500))) return;
  const legs = planLegs(run, side, { start, max: P.legs });
  const stops = [];
  let nd = null, wd = null;
  if (legs) {
    // neighbours on the middle legs, wisps on the others
    const nk = [Math.min(1, legs.length - 1), ...(P.neighbours > 1 && legs.length > 2 ? [2] : [])].filter((k) => legs[k].c.room >= S.neighbourA.h + 18);
    const list = nk.map((k) => ({ el: legs[k].c.el, card: legs[k].c, x: figureX(legs[k]), k }));
    if (list.length) {
      nd = neighbours(run, S, ctx, P, list);
      for (const s of nd.data.spots) {
        const greet = s === nd.data.spots[0] ? P.greet : Math.random() < 0.7 ? "tap" : "handshake";
        stops.push({ leg: s.k, x: s.x, greet, action: (C, M) => wish(run, S, P, C, M, nd, s, greet) });
      }
    }
    const free = legs.filter((L, k) => !nk.includes(k));
    const wl = [];
    for (let i = 0; i < P.wisps.n && free.length; i++) {
      const L = free[i % free.length], len = Math.abs(L.x1 - L.x0), u = [0.5, 0.8, 0.25][Math.floor(i / free.length) % 3];
      wl.push({ el: L.c.el, card: L.c, rel: L.x0 + dirOf(L) * len * u - L.c.left });
    }
    if (wl.length) wd = wisps(run, S, P, wl);
  }
  const watch = (M) => { const cuc = M.find((m) => m.kind === "cuc"); if (cuc && wd) follow(run, cuc.a.el, (pos) => wd.scatter(pos)); };
  const ok = await troupe(run, S, ctx, P, { kinds: P.members, side, legs, stops, watch, sweep: true, stroll: P.extra === "dance" ? (C, M) => hopsInPlace(run, S, C, M, 2) : null });
  if (ok && P.extra === "dance") await dance(run, S, ctx, P, -side);
  else if (ok && P.extra === "visit" && nd && !nd.dead) await visit(run, S, ctx, P, -side, nd);
  else if (ok && P.extra === "rest") await rest(run, S, ctx, P, st);
  if (wd) DECOR.retire(wd);
  if (nd) await DECOR.retire(nd);
}
// Dawn: the young man walks to the mask and puts it on (he hops off behind
// it); the run starts from that card. → the card's element, null (no cards)
// or false (ended).
async function gather(run, S, ctx, P, side) {
  const legs = planLegs(run, side);
  if (!legs) return null;
  const L = legs[Math.min(1, legs.length - 1)], x = figureX(L);
  const chipD = chipDecor(run, S, ctx, L.c, x, 3);
  const k = legs.indexOf(L), stops = [{ leg: k, x, greet: "gather", end: true, action: async (C, M) => {
    const m = M[0];
    C.pose(m.a, m.K.act, Math.sign(x - m.a.x) || m.a.d);
    if (!(await C.wait(600))) return false;
    DECOR.retire(chipD);
    for (let i = 0; i < 2; i++) { C.pose(m.a, m.K.shake); ring(run, S, m); if (!(await C.wait(300))) return false; C.pose(m.a, m.K.stand); if (!(await C.wait(200))) return false; }
    const at = C.at(m.a, m.a.x, m.a.y).transform;
    return C.move(m.a.el, [{ transform: at, opacity: 1 }, { transform: `${at} translateY(-12px)`, opacity: 0 }], 400, "ease-out");
  } }];
  const ok = await troupe(run, S, ctx, P, { kinds: ["maker"], side, legs, stops, pace: 1 });
  if (!chipD.dead) DECOR.retire(chipD);
  return ok ? L.c.el : false;
}
// In the stroll: everyone hops twice in place.
async function hopsInPlace(run, S, C, M, n) {
  const hop = (m) => (C.tied ? C.jump(m.a, m.a.x, m.a.y, 14, m.K.jump, 460)
    : (C.pose(m.a, m.K.jump), C.move(m.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-14px)", offset: 0.5 }, { transform: "translateY(0)" }], 460, "ease-out")));
  for (let k = 0; k < n; k++) {
    const r = await Promise.all(M.map(hop));
    if (!r.every(Boolean)) return false;
    M.forEach((m) => { if (m.K.belt) ring(run, S, m); });
  }
  M.forEach((m) => C.pose(m.a, m.K.stand));
  return true;
}
// Afternoon: a drummer on a card; the cuc and two cucoaice come back and leap
// in turn to the drum (in the heat two leaps and a slow belt shake).
async function dance(run, S, ctx, P, side) {
  if (!(await run.settle(1500))) return;
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= ROOM && c.width >= 140);
  const c = pickCard(cards, 140, { room: S.drummer.h + 16 });
  const kinds = ["cuc", "cucoaica", "cucoaica"];
  if (!c) { await troupe(run, S, ctx, P, { kinds, side, legs: null, stroll: (C, M) => hopsInPlace(run, S, C, M, 2) }); return; }
  const dx = c.left + c.width * (side > 0 ? 0.72 : 0.28);
  const drum = drummerDecor(run, S, c, dx);
  if (!(await run.sleep(1200))) return;
  const legs = planLegs(run, side, { start: c.el });
  const k = legOn(legs, c.el), stops = [];
  if (k >= 0) {
    spanLeg(legs[k], dx);
    stops.push({ leg: k, x: dx - dirOf(legs[k]) * 20, greet: "dance", action: async (C, M) => {
      const order = [0, 1, 2, 0].slice(0, P.leaps);
      for (const i of order) {
        const m = M[i];
        if (!m) continue;
        if (!(await C.jump(m.a, m.a.x, m.a.y, 24, m.K.jump, 560))) return false;
        C.land(m.a);
        ring(run, S, m);
        C.pose(m.a, m.K.stand);
        if (!(await C.wait(150))) return false;
      }
      if (P.shake) { C.pose(M[0].a, M[0].K.shake); ring(run, S, M[0]); if (!(await C.wait(900))) return false; C.pose(M[0].a, M[0].K.stand); }
      return C.wait(300);
    } });
  }
  await troupe(run, S, ctx, P, { kinds, side, legs, stops, skirt: 1, stroll: (C, M) => hopsInPlace(run, S, C, M, 2) });
  await DECOR.retire(drum);
}
// Dusk: a slow visit of the cuc and a cucoaică to the neighbour, warm glows on
// both: a handshake, a sprig, a wave.
async function visit(run, S, ctx, P, side, nd) {
  if (!(await run.settle(1500))) return;
  const s = nd.data.spots[0];
  const legs = planLegs(run, side, { start: s.el });
  const k = legOn(legs, s.el), stops = [];
  if (k >= 0) {
    spanLeg(legs[k], s.x);
    stops.push({ leg: k, x: s.x, greet: "handshake", action: async (C, M) => {
      if (!(await wish(run, S, { ...P, fan: false }, C, M, nd, s, "handshake"))) return false;
      const co = M[1];
      if (!co) return true;
      C.pose(co.a, co.K.wave);
      const ok = await C.wait(800);
      C.pose(co.a, co.K.stand);
      return ok;
    } });
  }
  await troupe(run, S, ctx, P, { kinds: ["cuc", "cucoaica"], side, legs, stops, pace: 0.75, glow: 80, skirt: 2 });
}
// Night: the mask taken off rests on its peg, the belt on the card's corner,
// its maker sitting beside it; once, late, the belt swings and rings.
async function rest(run, S, ctx, P, st) {
  if (!st.rest || st.rest.chip.dead) {
    const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 150 && c.room >= S.chip.h + 8);
    const c = pickCard(cards, 150, { room: S.chip.h + 8 });
    if (!c) return;
    const keep = () => run.ctx().phase === "night";
    st.rest = {
      chip: chipDecor(run, S, ctx, c, c.left + c.width * 0.4, 3, {}),
      maker: figures(run, S, "maker", [{ el: c.el, card: c, x: c.left + c.width * 0.4 + S.chip.w + 4, frame: 7 }], { h: S.maker.h + 2, sink: 4, sprite: () => S.maker }),
      belts: beltsDecor(run, S, ctx, [c.el]),
    };
    for (const d of Object.values(st.rest)) d.keep = keep;
  }
  if (!(await run.sleep(3500))) return;
  const b = firstBox(st.rest.belts);
  if (b) st.rest.belts.swing(b);
  await run.sleep(1500);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.cu || (run.cu = { step: 0 });
  const P = plan(ctx, Math.random, innerWidth >= 1000);
  if (P.scene === "making") await making(run, S, ctx, P, st);
  else if (P.scene === "rehearsal") await rehearsal(run, S, ctx, P, st);
  else await theDay(run, S, ctx, P, st);
  await run.sleep(1200 + Math.random() * 800);
}

defineSeason({
  id: "cucii",
  name: "Cucii",
  date: DATE.orthodoxEaster(-48), // the Monday after Lăsata Secului, the first day of Lent
  region: "Muntenia",
  // Lead-up: the mask is made (Saturday), the rehearsal and the fire on the
  // eve (Sunday). No afterglow: the custom ends with the same evening's visits.
  // Maslenița's main day (Easter −49) is this lead-up's second day every year,
  // so with both on the lead-up yields to it (kept for anyone who switches
  // Maslenița off); the Monday is Cucii's.
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the cuc", select: '[data-sf-actor="cuc"]' },
    decor: { name: "the neighbour", id: "neighbour", min: 1 },
  },
  internals: {
    CU_PAL, SKIRTS, CUC, COA, BABA, MAKER, NEIGH, DRUMMER, CHIP, BELT, FIRE, UNLIT, RING, NOTE, SPRIG, WISP, DRIFT, FLOWER, FLOWER_ORDER, TAP_ROWS, EYE_ROW, KINDS, ART, sprites,
    plan, beatOf, trailSpot, stopSpots, spanLeg, figureX, dirOf, onLeg,
  },
});
