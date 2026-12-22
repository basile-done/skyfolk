// pinksterbruidjes-nl: the Whit brides of Borne (Friday to Whit Sunday; Overijssel): girls in white dance hand in hand in a ring, behind a girl called Rosa under a flowered arch, and at last under the Whitsun crown (lead-up: the arches bound with conifer, the rehearsal in a hall)
//
// Children leading a dance: no veil, groom or bouquet, no rite, no band or
// person named. Scenes (their names are the about file's):
//   Friday    bare (iron arches and the hoop waiting, a cat) · dusk and
//             evening: bind (indoors, two grown-ups wind conifer round them)
//   Saturday  morning: practice (in a hall, everyday clothes, one girl tries
//             a white dress) · else ready (green arches, the dresses hanging)
//   Sunday    small hours: ready · dawn: flowers (flowers and blown eggs go
//             on) · morning: street (the ring, the Rosa under the arch, a
//             bell, sweets) · afternoon: row (the long row walks on) then
//             square (the great ring under the crown, the public joins) ·
//             dusk, night: crown (over the empty square)
// Weather: ponchos and a roof in rain (the girls wait out a shower), warm
// capes in cold and snow, both sourced; the show's own: the ring waits in a
// storm, the arch held with both hands and the eggs swinging in wind, the
// row resting under a tree in heat.

// ---- art
const PB_PAL = {
  ...PAL,
  G: "#2f6b39", // conifer
  L: "#6fae5c", // conifer tips
  m: "#e25c9c", // pink flower
  h: "#dba54a", // fair hair
  z: "#7d848d", // iron
  Z: "#b9bfc4", // stone, lace shade
  q: "#a4553c", // brick, roof
  c: "#b5413a", // warm cape
  p: "#7fc4ee", // poncho
  i: "#e6d6b4", // hall wall
  j: "#cfbd98", // hall floor shade
  t: "#2a7f7a", // teal
};
const HAIR = ["a", "h", "b", "l"];
const BLOOMS = ["r", "y", "m", "n", "v"];
// Everyday tops and skirts, for the Saturday practice.
const PLAIN = [["r", "u"], ["y", "t"], ["v", "b"], ["e", "d"]];

// A girl 9 x 15 with her top left at (cx - 4, top). o: view "front", "back"
// or "side" (dir 1 right, -1 left), hair, long (the Rosa's dress), plain (the
// everyday colours' index), wrap ("poncho" | "cape"), snow, step (0..3),
// arms: [left, right], each [x, y] of a hand (the arm drawn to it) or null
// (hanging).
function girl(g, cx, top, o = {}) {
  const hair = HAIR[(o.hair || 0) % HAIR.length];
  const view = o.view || "front", dir = o.dir || 1;
  const [bodice, skirt] = o.plain == null ? ["n", "n"] : PLAIN[o.plain % PLAIN.length];
  const P = (x, y, c) => px(g, x, top + y, c), H = (a, b, y, c) => hl(g, a, b, top + y, c);
  // arms first: the body lies over their upper ends
  [-1, 1].forEach((s, k) => {
    const hand = o.arms && o.arms[k];
    if (hand) {
      line(g, cx + s * 2, top + 6, hand[0], hand[1], "s");
      P(cx + s * 2, 6, bodice);
    } else { P(cx + s * 2, 6, bodice); P(cx + s * 2, 7, "s"); P(cx + s * 2, 8, "s"); }
  });
  // head: a band of flowers over the hair
  H(cx - 2, cx + 2, 1, hair);
  for (let y = 2; y <= 4; y++) H(cx - 2, cx + 2, y, hair);
  if (view === "front") {
    for (let y = 2; y <= 4; y++) H(cx - 1, cx + 1, y, "s");
    P(cx - 1, 3, "k"); P(cx + 1, 3, "k");
  } else if (view === "side") {
    for (let y = 2; y <= 4; y++) H(cx - (dir < 0 ? 2 : 0), cx + (dir < 0 ? 0 : 2), y, "s");
    P(cx + dir, 3, "k");
    P(cx - 2 * dir, 5, hair);
  } else {
    H(cx - 2, cx + 2, 5, hair);
  }
  // separate blooms, so they read as flowers and never as a hat
  const bloom = (o.hair || 0) % 2 ? ["m", "n", "r"] : ["r", "y", "m"];
  P(cx - 2, 0, bloom[0]); P(cx, 0, bloom[1]); P(cx + 2, 0, bloom[2]); P(cx - 1, 1, "L"); P(cx + 2, 1, bloom[1]);
  if (o.snow) { P(cx - 1, 0, "n"); P(cx, 0, "n"); P(cx + 1, 1, "n"); }
  if (view !== "back") P(cx, 5, "s");
  for (let y = 6; y <= 8; y++) H(cx - 1, cx + 1, y, bodice);
  H(cx - 1, cx + 1, 9, o.plain == null ? "g" : skirt);
  if (o.long) {
    H(cx - 2, cx + 2, 10, "n"); H(cx - 2, cx + 2, 11, "n"); H(cx - 3, cx + 3, 12, "n");
    H(cx - 3, cx + 3, 13, "n"); H(cx - 4, cx + 4, 14, "n");
    for (const x of [-4, -2, 0, 2, 4]) P(cx + x, 14, "g");
    H(cx - 2, cx + 2, 12, "g"); P(cx - 1, 12, "n"); P(cx + 1, 12, "n");
  } else {
    H(cx - 1, cx + 1, 10, skirt); H(cx - 2, cx + 2, 11, skirt); H(cx - 3, cx + 3, 12, skirt);
    const s = o.step || 0, a = s === 1 ? -1 : 0, b = s === 3 ? 1 : 0;
    P(cx - 1 + a, 13, "s"); P(cx + 1 + b, 13, "s");
    P(cx - 1 + a, 14, "k"); P(cx + 1 + b, 14, "k");
  }
  if (o.wrap === "poncho") {
    H(cx - 2, cx + 2, 6, "p"); H(cx - 2, cx + 2, 7, "p"); H(cx - 3, cx + 3, 8, "p"); H(cx - 3, cx + 3, 9, "p");
    H(cx - 3, cx + 3, 10, "p"); P(cx, 6, "v"); P(cx - 2, 9, "g"); P(cx + 2, 8, "g");
  } else if (o.wrap === "cape") {
    H(cx - 2, cx + 2, 6, "c"); H(cx - 3, cx + 3, 7, "c"); H(cx - 3, cx + 3, 8, "c"); H(cx - 3, cx - 1, 9, "c"); H(cx + 1, cx + 3, 9, "c");
    P(cx, 6, "y");
  }
}

// A grown-up 11 x 19, facing right. o: coat, legs, hair, arm ("down", "wave",
// "reach", "give"), snow, shades, squeeze (an accordion, 0 or 1).
function grownUp(g, x0, top, o) {
  const P = (x, y, c) => px(g, x0 + x, top + y, c), H = (a, b, y, c) => hl(g, x0 + a, x0 + b, top + y, c);
  H(3, 7, 0, o.hair); H(2, 7, 1, o.hair);
  for (let y = 2; y <= 4; y++) { H(2, 3, y, o.hair); H(4, 7, y, "s"); }
  P(6, 2, "k"); P(8, 3, "s"); H(4, 6, 5, "s");
  for (let y = 6; y <= 11; y++) H(3, 7, y, o.coat);
  if (o.arm === "wave") { P(8, 6, o.coat); P(9, 5, o.coat); P(9, 4, "s"); P(9, 3, "s"); }
  else if (o.arm === "reach") { P(8, 7, o.coat); P(9, 6, o.coat); P(10, 5, "s"); }
  else if (o.arm === "give") { P(8, 8, o.coat); P(9, 8, o.coat); P(10, 8, "s"); }
  else { P(8, 7, o.coat); P(8, 8, o.coat); P(8, 9, o.coat); P(8, 10, "s"); }
  P(2, 7, o.coat); P(2, 8, o.coat); P(2, 9, o.coat); P(2, 10, "s");
  H(3, 7, 12, o.legs);
  for (let y = 13; y <= 17; y++) { H(3, 4, y, o.legs); H(6, 7, y, o.legs); }
  H(3, 5, 18, "k"); H(6, 8, 18, "k");
  if (o.squeeze != null) {
    // two red end boxes with their keys, the dark pleats between
    const w = o.squeeze ? 8 : 7, x = 3;
    for (let y = 8; y <= 11; y++) {
      for (let k = 0; k < w; k++) P(x + k, y, k < 2 || k >= w - 2 ? "r" : k % 2 ? "k" : "Z");
    }
    P(x, 9, "n"); P(x, 10, "n"); P(x + w - 1, 9, "y"); P(x + w - 1, 10, "y");
    P(x - 1, 9, "s"); P(x + w, 9, "s");
  }
  if (o.snow) { H(3, 7, 0, "n"); H(2, 4, 1, "n"); P(3, 6, "n"); }
  if (o.shades) H(5, 8, 2, "k");
}
const ADULT_ARMS = ["down", "wave", "reach", "give"];
const FOLK = {
  neighbour: { coat: "e", legs: "a", hair: "b" },
  folkA: { coat: "u", legs: "k", hair: "a" },
  folkB: { coat: "r", legs: "b", hair: "h" },
  leader: { coat: "t", legs: "k", hair: "l" },
  player: { coat: "t", legs: "k", hair: "z" },
};
// Frames: arm (0..3) by weather (plain, snow, shades).
function adultFrames(who) {
  return [0, 1, 2].flatMap((w) => ADULT_ARMS.map((arm, i) => {
    const g = grid(12, 19);
    grownUp(g, 0, 0, { ...FOLK[who], arm, snow: w === 1, shades: w === 2, squeeze: who === "player" ? i % 2 : null });
    return out(g);
  }));
}

// The ring: n places on an ellipse, hands joined between neighbours, drawn
// back to front. every: each nth place is a grown-up (the public joining).
// kind: { n, rx, ry, every, period (places after which it looks the same) }
const RINGS = {
  small: { n: 6, rx: 23, ry: 8, period: 2 },
  great: { n: 10, rx: 38, ry: 10, period: 2 },
  joined: { n: 12, rx: 46, ry: 11, period: 4, every: 4 },
  practice: { n: 5, rx: 19, ry: 7, period: 5, plain: true },
};
const RING_STEPS = 3; // frames per place of turn
const ringSize = (k) => { const r = RINGS[k]; return { w: 2 * r.rx + 13, h: 2 * r.ry + (r.every ? 21 : 18) }; };
function ringFrames(kind, wrap, snow) {
  const r = RINGS[kind], { w, h } = ringSize(kind), count = r.period * RING_STEPS;
  const cx = (w - 1) / 2, base = h - 1 - r.ry - 14;
  return Array.from({ length: count }, (_, f) => {
    const g = grid(w, h);
    const who = Array.from({ length: r.n }, (_, i) => {
      // half a place off, so no girl stands exactly behind another
      const a = (2 * Math.PI * (i + 0.5 * (r.n % 4 === 2 ? 0 : 1) + f / RING_STEPS)) / r.n;
      const x = Math.round(cx + r.rx * Math.cos(a)), y = Math.round(base + r.ry * Math.sin(a));
      const grown = !!(r.every && i % r.every === r.every - 1);
      return { i, x, y, s: Math.sin(a), c: Math.cos(a), grown, hop: (i + f) % 2 };
    });
    const hands = who.map((p, k) => {
      const q = who[(k + 1) % r.n];
      return [Math.round((p.x + q.x) / 2), Math.round((p.y + q.y) / 2) + 9];
    });
    const sides = who.map((p, k) => {
      const two = [hands[k], hands[(k + r.n - 1) % r.n]];
      return two[0][0] < two[1][0] ? two : [two[1], two[0]];
    });
    for (const p of who.slice().sort((a, b) => a.y - b.y)) {
      const top = p.y - p.hop, k = p.i;
      const view = p.s > 0.6 ? "back" : p.s < -0.35 ? "front" : "side";
      if (p.grown) {
        const P = (x, y, c) => px(g, x, top - 3 + y, c), H = (a, b, y, c) => hl(g, a, b, top - 3 + y, c);
        [-1, 1].forEach((s, j) => line(g, p.x + s * 2, top + 5, sides[k][j][0], sides[k][j][1], "s"));
        const coat = ["u", "e", "d"][Math.floor(k / r.every) % 3];
        for (let y = 0; y <= 4; y++) H(p.x - 2, p.x + 2, y, "a");
        if (view !== "back") { for (let y = 2; y <= 4; y++) H(p.x - 1, p.x + 1, y, "s"); P(p.x - 1, 3, "k"); P(p.x + 1, 3, "k"); }
        for (let y = 5; y <= 11; y++) H(p.x - 2, p.x + 2, y, coat);
        for (let y = 12; y <= 16; y++) { P(p.x - 1, y, "k"); P(p.x + 1, y, "k"); }
        P(p.x - 2, 17, "k"); P(p.x - 1, 17, "k"); P(p.x + 1, 17, "k"); P(p.x + 2, 17, "k");
      } else {
        girl(g, p.x, top, { view, dir: p.c > 0 ? -1 : 1, hair: k, wrap, snow, plain: r.plain ? k : null, arms: sides[k] });
      }
    }
    return out(g);
  });
}

// The arch wound with green and flowers, from (x0, y0) to x1, `rise` high.
// stage 0 bare iron, 1 half wound, 2 green, 3 with flowers.
function archLine(g, cx, base, rx, ry, stage, legs) {
  const pts = [];
  for (let y = base + legs; y > base; y--) pts.push([cx - rx, y]);
  const steps = rx * 5;
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI - (i / steps) * Math.PI;
    pts.push([Math.round(cx + rx * Math.cos(a)), Math.round(base - ry * Math.sin(a))]);
  }
  for (let y = base + 1; y <= base + legs; y++) pts.push([cx + rx, y]);
  pts.forEach(([x, y], i) => {
    const wound = stage >= 2 || (stage === 1 && i < pts.length / 2);
    if (!wound) { px(g, x, y, "z"); return; }
    px(g, x, y, "G"); px(g, x + 1, y, "G"); px(g, x, y + 1, "G"); px(g, x - 1, y, (i % 5) < 2 ? "L" : "G");
  });
  if (stage === 3) {
    let k = 0;
    for (let i = 3; i < pts.length - 2; i += 6) {
      const [x, y] = pts[i], c = BLOOMS[k++ % BLOOMS.length];
      px(g, x, y, c); px(g, x + 1, y, c); px(g, x, y + 1, c); px(g, x + 1, y + 1, "y");
    }
  }
}
const ARCH_W = 30, ARCH_H = 30;
const archFrames = () => [0, 1, 2, 3].map((stage) => {
  const g = grid(ARCH_W, ARCH_H);
  archLine(g, 14, 13, 11, 11, stage, 16);
  return out(g);
});

// The arch group, 38 x 32: two girls hold the arch, the Rosa walks under it.
// Frames: walk 0..3, jump 4, slip 5. grip: both hands on the pole (wind).
const GROUP_W = 38, GROUP_H = 32;
function groupFrames(wrap, snow, grip) {
  return [0, 1, 2, 3, 1, 3].map((step, f) => {
    const g = grid(GROUP_W, GROUP_H), top = GROUP_H - 15;
    archLine(g, 19, 11, 13, 10, 3, 13);
    girl(g, 6, top, { view: "side", dir: 1, hair: 1, wrap, snow, step, arms: [grip ? [5, top + 6] : null, [6, top + 7]] });
    girl(g, 32, top, { view: "side", dir: -1, hair: 2, wrap, snow, step: (step + 2) % 4, arms: [[32, top + 7], grip ? [33, top + 6] : null] });
    girl(g, 19, top - (f === 4 ? 1 : 0), { view: "front", hair: 0, long: true, wrap, snow });
    return out(g);
  });
}
// Three girls in the row, hand in hand, walking to the right.
const TRIO_W = 33, TRIO_H = 17;
function trioFrames(wrap, snow) {
  return [0, 1, 2, 3, 1, 3].map((step, f) => {
    const g = grid(TRIO_W, TRIO_H), top = TRIO_H - 15;
    const hy = top + 8;
    [5, 16, 27].forEach((x, k) => {
      girl(g, x, top - ((step + k) % 2 ? 1 : 0), {
        view: "side", dir: 1, hair: k + 1, wrap, snow, step: (step + k) % 4,
        arms: [k ? [x - 5, hy] : null, k < 2 ? [x + 6, hy] : [x + 4, hy - (f === 4 ? 4 : 0)]],
      });
    });
    return out(g);
  });
}

// The girl trying on her white dress at the rack, 13 x 17, arms held out.
function fittingRows() {
  const g = grid(13, 17);
  girl(g, 6, 2, { view: "front", hair: 1, arms: [[1, 9], [11, 9]] });
  return out(g);
}

// The Whitsun crown, 36 x 22: ribbons to a hoop of green, flowers and blown
// eggs. stage 0 the bare hoop, 1 half wound, 2 green, 3 flowers and eggs.
// swing: the eggs one pixel left or right. hung: with its ribbons.
const CROWN_W = 44, CROWN_H = 25;
function crownRows(stage, swing = 0, hung = true) {
  const g = grid(CROWN_W, CROWN_H), cx = 21.5, cy = 13, rx = 19, ry = 5;
  if (hung) for (const [x, y] of [[4, 12], [39, 12], [22, 8]]) line(g, 22, 0, x, y, stage < 2 ? "z" : "G");
  const steps = 140;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * 2 * Math.PI, x = Math.round(cx + rx * Math.cos(a)), y = Math.round(cy + ry * Math.sin(a));
    const wound = stage >= 2 || (stage === 1 && i < steps / 2);
    if (!wound) { px(g, x, y, "z"); continue; }
    px(g, x, y - 1, i % 7 < 3 ? "L" : "G"); px(g, x, y, "G"); px(g, x, y + 1, "G");
  }
  if (stage === 3) {
    [3, 15, 28, 41, 54, 67, 80, 93, 106, 118, 130].forEach((i, k) => {
      const a = (i / steps) * 2 * Math.PI, x = Math.round(cx + rx * Math.cos(a)), y = Math.round(cy + ry * Math.sin(a)), c = BLOOMS[k % BLOOMS.length];
      px(g, x, y - 1, c); px(g, x - 1, y, c); px(g, x + 1, y, c); px(g, x, y + 1, c); px(g, x, y, "y");
    });
    for (const [x, y] of [[5, 16], [13, 18], [22, 19], [31, 18], [39, 16]]) {
      px(g, x, y, "k"); px(g, x + swing, y + 1, "k");
      const ex = x + swing;
      px(g, ex, y + 2, "n"); hl(g, ex - 1, ex + 1, y + 3, "n"); hl(g, ex - 1, ex + 1, y + 4, "n"); px(g, ex, y + 5, "Z");
    }
  }
  return out(g);
}
// The crown's frames: stages 0..3, then dressed with the eggs left, right.
const crownFrames = () => [0, 1, 2, 3].map((s) => crownRows(s)).concat([crownRows(3, -1), crownRows(3, 1)]);
const hoopFrames = () => [0, 1, 2, 3].map((s) => crownRows(s, 0, false));

// The dark outline drawn into the rows themselves (for halves that must meet
// without one between them).
const ringed = (rows) => rows.map((row, y) => [...row].map((ch, x) => (ch === "." && [rows[y - 1] && rows[y - 1][x], rows[y + 1] && rows[y + 1][x], row[x - 1], row[x + 1]].some((n) => n && n !== ".") ? "o" : ch)).join(""));

// The square's two posts with a cord across, W art px wide, drawn as a left
// and a right half (a sprite is at most 120 px wide).
const SQUARE_W = 126, SQUARE_H = 66;
function posts() {
  const g = grid(SQUARE_W, SQUARE_H);
  for (const x of [3, SQUARE_W - 4]) {
    for (let y = 2; y < SQUARE_H; y++) { px(g, x, y, "b"); px(g, x + 1, y, "a"); }
    hl(g, x - 1, x + 2, 1, "a");
  }
  line(g, 4, 2, 62, 4, "k"); line(g, 62, 4, SQUARE_W - 4, 2, "k");
  const rows = ringed(out(g)), half = SQUARE_W / 2;
  return [rows.map((row) => row.slice(0, half)), rows.map((row) => row.slice(half))];
}
// A house front with a door, 22 x 34: 0 shut, 1 open.
function doorRows(open) {
  const g = grid(22, 34);
  for (let y = 0; y < 8; y++) hl(g, 10 - y - 2 < 0 ? 0 : 10 - y - 2, 11 + y + 2 > 21 ? 21 : 11 + y + 2, y + 1, "q");
  for (let y = 9; y < 34; y++) hl(g, 1, 20, y, y % 4 === 0 ? "d" : "q");
  for (let y = 14; y < 34; y++) hl(g, 5, 16, y, open ? "k" : "u");
  hl(g, 4, 17, 13, "n");
  for (let y = 14; y < 34; y++) { px(g, 4, y, "n"); px(g, 17, y, "n"); }
  if (open) { for (let y = 14; y < 34; y++) { px(g, 5, y, "u"); px(g, 6, y, "u"); } }
  else { px(g, 14, 24, "y"); for (let y = 16; y <= 20; y++) hl(g, 8, 13, y, "g"); }
  px(g, 19, 23, "y"); px(g, 19, 24, "a");
  return out(g);
}
// A porch roof on two posts, over the ring in the rain.
function roofRows() {
  const g = grid(66, 46);
  for (let y = 0; y < 5; y++) hl(g, 5 - y, 60 + y, y, y === 4 ? "d" : "q");
  for (let x = 4; x < 64; x += 6) { px(g, x, 5, "d"); px(g, x + 1, 5, "d"); px(g, x, 2, "d"); }
  for (let y = 5; y < 46; y++) { px(g, 1, y, "a"); px(g, 64, y, "a"); }
  return out(g);
}
// A rack of white dresses, 22 x 24.
function rackRows() {
  const g = grid(22, 24);
  hl(g, 0, 21, 1, "a");
  for (let y = 1; y < 24; y++) { px(g, 0, y, "a"); px(g, 21, y, "a"); }
  for (const x of [5, 11, 17]) {
    px(g, x, 2, "z"); px(g, x, 3, "z");
    for (let y = 4; y <= 7; y++) hl(g, x - 1, x + 1, y, "n");
    px(g, x - 2, 4, "n"); px(g, x + 2, 4, "n");
    hl(g, x - 1, x + 1, 8, "g");
    for (let y = 9; y <= 17; y++) { const w = y < 11 ? 1 : 2; hl(g, x - w, x + w, y, "n"); }
    px(g, x - 1, 17, "Z"); px(g, x + 1, 17, "Z");
  }
  return out(g);
}
// The hall: a wall with windows, a lamp and a floor, W art px wide.
const HALL_W = 108, HALL_H = 44;
function hallRows() {
  const g = grid(HALL_W, HALL_H);
  for (let y = 0; y < HALL_H - 4; y++) hl(g, 0, HALL_W - 1, y, "i");
  for (let y = HALL_H - 4; y < HALL_H; y++) hl(g, 0, HALL_W - 1, y, y === HALL_H - 4 ? "a" : "l");
  for (const x of [12, 80]) {
    for (let y = 5; y <= 18; y++) hl(g, x, x + 15, y, y === 5 || y === 18 ? "a" : "g");
    for (let y = 5; y <= 18; y++) { px(g, x, y, "a"); px(g, x + 8, y, "a"); px(g, x + 15, y, "a"); }
  }
  for (let y = 0; y <= 3; y++) px(g, 53, y, "k");
  hl(g, 50, 56, 4, "k"); hl(g, 51, 55, 5, "y");
  return out(g);
}
// A trestle table, 36 x 10.
function trestleRows() {
  const g = grid(36, 10);
  hl(g, 0, 35, 0, "l"); hl(g, 0, 35, 1, "b");
  for (const x of [4, 28]) { line(g, x + 2, 2, x, 9, "a"); line(g, x + 2, 2, x + 4, 9, "a"); }
  return out(g);
}
// A heap of conifer branches, 14 x 7.
function branchRows() {
  const g = grid(14, 7);
  for (let i = 0; i < 6; i++) { line(g, i * 2, 6, i * 2 + 4, 1 + (i % 3), "G"); px(g, i * 2 + 4, 1 + (i % 3), "L"); px(g, i * 2 + 1, 4, "L"); }
  hl(g, 1, 12, 6, "G");
  return out(g);
}
// A broad tree for shade, 40 x 44.
function treeRows() {
  const g = grid(40, 44);
  for (let y = 0; y < 24; y++) {
    const w = Math.round(19 * Math.sqrt(Math.max(0, 1 - ((y - 12) / 12.5) ** 2)));
    hl(g, 20 - w, 19 + w, y, "e");
    for (let x = 20 - w; x < 19 + w; x++) if ((x * 7 + y * 5) % 11 === 0) px(g, x, y, "G");
  }
  for (let y = 23; y < 44; y++) hl(g, 17, 21, y, "b");
  line(g, 19, 30, 12, 23, "b"); line(g, 20, 30, 27, 23, "b");
  return out(g);
}
// A cat, 12 x 10, sitting, facing right: tail low, tail up.
function catRows(tail) {
  const g = grid(12, 10);
  px(g, 7, 0, "z"); px(g, 10, 0, "z");
  for (let y = 1; y <= 3; y++) hl(g, 7, 10, y, "z");
  px(g, 8, 2, "k"); px(g, 10, 2, "k");
  for (let y = 4; y <= 8; y++) hl(g, y < 6 ? 4 : 3, 9, y, "z");
  hl(g, 3, 9, 9, "z"); px(g, 8, 6, "n"); px(g, 8, 7, "n"); px(g, 7, 9, "n"); px(g, 9, 9, "n");
  if (tail) { px(g, 2, 8, "z"); px(g, 1, 7, "z"); px(g, 1, 6, "z"); px(g, 1, 5, "z"); px(g, 2, 4, "z"); }
  else { px(g, 2, 9, "z"); px(g, 1, 9, "z"); px(g, 0, 8, "z"); px(g, 0, 7, "z"); }
  return out(g);
}
const NOTE = ["..yy.", "..y.y", "..y..", "..y..", "yyy..", "yy..."];
const BELL = ["y...y", ".y.y.", ".....", ".y.y.", "y...y"];
const TREAT = [["rr.", "rrr", ".rr"], [".ee", "yyy", "yy."], [".y.", "yly", ".y."]]; // a sweet, a fruit, a coin

const RING_KEYS = Object.keys(RINGS);
const WRAPS = ["none", "poncho", "cape", "capeSnow"];
const wrapArgs = (w) => [w === "none" ? null : w === "poncho" ? "poncho" : "cape", w === "capeSnow"];
const ART = {
  ...Object.fromEntries(RING_KEYS.flatMap((k) => WRAPS.filter((w) => k !== "practice" || w === "none").map((w) => [`ring-${k}-${w}`, { frames: ringFrames(k, ...wrapArgs(w)), pal: PB_PAL }]))),
  ...Object.fromEntries(WRAPS.flatMap((w) => [
    [`group-${w}`, { frames: groupFrames(...wrapArgs(w), false), pal: PB_PAL }],
    [`grip-${w}`, { frames: groupFrames(...wrapArgs(w), true), pal: PB_PAL }],
    [`trio-${w}`, { frames: trioFrames(...wrapArgs(w)), pal: PB_PAL }],
  ])),
  ...Object.fromEntries(Object.keys(FOLK).map((who) => [who, { frames: adultFrames(who), pal: PB_PAL }])),
  arch: { frames: archFrames(), pal: PB_PAL },
  fitting: { frames: [fittingRows()], pal: PB_PAL },
  crown: { frames: crownFrames(), pal: PB_PAL },
  hoop: { frames: hoopFrames(), pal: PB_PAL },
  posts: { frames: posts(), pal: PB_PAL, ring: false },
  door: { frames: [doorRows(false), doorRows(true)], pal: PB_PAL },
  roof: { frames: [roofRows()], pal: PB_PAL },
  rack: { frames: [rackRows()], pal: PB_PAL },
  hall: { frames: [hallRows()], pal: PB_PAL },
  trestle: { frames: [trestleRows()], pal: PB_PAL },
  branches: { frames: [branchRows()], pal: PB_PAL },
  tree: { frames: [treeRows()], pal: PB_PAL },
  cat: { frames: [catRows(false), catRows(true)], pal: PB_PAL },
  note: { frames: [NOTE], pal: PB_PAL },
  bell: { frames: [BELL], pal: PB_PAL, ring: false },
  treat: { frames: TREAT, pal: PB_PAL },
  umbrella: { frames: [UMBRELLA], pal: PB_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["bare", "bind", "practice", "ready", "flowers", "street", "row", "square", "crown"];
const INDOORS = ["bind", "practice"];
// The scene of a part, day and phase. opener: what plays first.
function sceneFor(ctx) {
  const c = cell(ctx); // 0 the small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 evening
  if (ctx.part === "lead" && !ctx.dayIndex) return { scene: c >= 4 ? "bind" : "bare" };
  if (ctx.part === "lead") return { scene: c === 2 ? "practice" : "ready" };
  if (c === 0) return { scene: "ready" };
  if (c === 1) return { scene: "flowers" };
  if (c === 2) return { scene: "street" };
  if (c === 3) return { opener: "row", scene: "square" };
  return { scene: "crown" };
}
function plan(ctx) {
  const s = sceneFor(ctx), indoor = INDOORS.includes(s.scene);
  const fam = indoor ? "clear" : ctx.family, band = indoor ? "mild" : ctx.band;
  const storm = fam === "storm" || fam === "exceptional", rain = fam === "rain" || fam === "storm";
  const cold = band === "cold" || band === "freezing", wind = windOf(ctx) >= 2 && !indoor;
  return {
    ...s,
    indoor,
    wrap: rain ? "poncho" : fam === "snow" ? "capeSnow" : cold ? "cape" : "none",
    roof: rain || fam === "exceptional", // the ring dances under a roof
    wait: storm, // and in a storm only waits there; no row walks
    shower: fam === "rain", // first waits, then dances
    grip: wind, // the arch held with both hands
    swing: wind, // the eggs on the crown swing
    shade: band === "hot" && fam !== "rain" && !storm, // the row rests under a tree
    adultLook: indoor ? 0 : fam === "snow" ? 1 : band === "hot" && !rain ? 2 : 0,
    umbrella: rain,
    glow: fam === "fog" && !indoor,
  };
}

// ---- the stage: one decoration on a card, drawn from what the scene is at
// Each scene's box, art px.
const STAGE = {
  bare: [114, 34], bind: [HALL_W, HALL_H], practice: [HALL_W, HALL_H], ready: [116, 34],
  flowers: [100, 44], street: [134, 42], square: [SQUARE_W, SQUARE_H], crown: [SQUARE_W, SQUARE_H],
};
const stageSize = (scene) => ({ w: STAGE[scene][0] * 2 + 4, h: STAGE[scene][1] * 2 + 4 });
// Frame f of sprite sp with its art's top left at (x, y) art px of the box.
const at = (sp, f, x, y, o) => frameHtml(sp, f, x * 2, y * 2, o);
// Stands on the floor of a box H art px high; h: the sprite's art height.
const stand = (sp, f, x, H, o) => frameHtml(sp, f, x * 2, H * 2 + 4 - sp.h, o);
const tag = (name, more = "") => ({ attrs: `data-pb="${name}"${more}` });

function ringHtml(S, V, kind, x, H) {
  const name = `ring-${kind}-${kind === "practice" ? "none" : V.wrap}`;
  return stand(S[name], 0, x, H, tag("ring", ` data-ring="${kind}" data-art="${name}"`));
}
// A grown-up (arm: ADULT_ARMS), with the weather's looks and an umbrella.
function folkHtml(S, V, who, arm, x, H, flip) {
  const sp = S[who], y = H * 2 + 4 - sp.h;
  let html = V.glow ? steadyGlowHtml(56, x * 2 + 12, y + 20) : "";
  html += frameHtml(sp, V.adultLook * 4 + ADULT_ARMS.indexOf(arm), x * 2, y, { ...tag(who), flip });
  if (V.umbrella) html += frameHtml(S.umbrella, 0, x * 2 - (flip ? 8 : 2), y - 30, tag("umbrella"));
  return html;
}
const catHtml = (S, x, H) => stand(S.cat, 0, x, H, tag("cat"));

// The box's picture from what is on it: V = the plan's looks and the state.
function stageHtml(S, V) {
  const [W, H] = STAGE[V.scene];
  const crownF = (stage) => (stage === 3 && V.swing ? 4 : stage);
  if (V.scene === "bare") {
    return stand(S.arch, 0, 2, H, tag("arch")) + stand(S.arch, 0, 26, H, tag("arch"))
      + at(S.hoop, 0, 62, H - 19, tag("hoop")) + stand(S.branches, 0, 56, H, tag("branches")) + catHtml(S, 101, H);
  }
  if (V.scene === "ready") {
    return stand(S.arch, 2, 2, H, tag("arch")) + at(S.hoop, 2, 32, H - 19, tag("hoop"))
      + stand(S.rack, 0, 93, H, tag("rack")) + catHtml(S, 78, H);
  }
  if (V.scene === "bind") {
    return stand(S.hall, 0, 0, H, tag("hall")) + stand(S.arch, V.stage, 8, H, tag("arch"))
      + folkHtml(S, V, "folkA", V.arm, 34, H) + stand(S.trestle, 0, 56, H, tag("trestle"))
      + at(S.hoop, V.stage, 52, H - 30, tag("hoop")) + folkHtml(S, V, "folkB", V.arm, 93, H, true);
  }
  if (V.scene === "practice") {
    return stand(S.hall, 0, 0, H, tag("hall")) + ringHtml(S, V, "practice", 2, H)
      + stand(S.rack, 0, 57, H, tag("rack")) + folkHtml(S, V, "leader", V.arm, 95, H, true)
      + stand(S.fitting, 0, 78, H, tag("fitting"));
  }
  if (V.scene === "flowers") {
    return stand(S.arch, V.stage, 4, H, tag("arch")) + folkHtml(S, V, "folkA", V.arm, 33, H, true)
      + stand(S.trestle, 0, 49, H, tag("trestle")) + at(S.hoop, V.stage, 45, H - 30, tag("hoop"))
      + folkHtml(S, V, "folkB", V.arm, 86, H, true);
  }
  if (V.scene === "street") {
    const group = `${V.grip ? "grip" : "group"}-${V.wrap}`;
    let html = stand(S.door, V.open ? 1 : 0, 110, H, tag("door"));
    if (V.roof) html += stand(S.roof, 0, 36, H, tag("roof"));
    html += stand(S[group], 0, 0, H, tag("group"));
    html += ringHtml(S, V, "small", 38, H);
    if (V.open) html += folkHtml(S, V, "neighbour", V.arm, 101, H, true);
    return html;
  }
  if (V.scene === "square" || V.scene === "crown") {
    let html = stand(S.posts, 0, 0, H, tag("posts")) + stand(S.posts, 1, SQUARE_W / 2, H, tag("posts"));
    if (V.scene === "crown") return html + at(S.crown, crownF(3), 41, 2, tag("crown")) + catHtml(S, 56, H);
    if (V.show === "shade") {
      html += stand(S.tree, 0, 6, H, tag("tree"));
      html += stand(S[`trio-${V.wrap}`], 0, 20, H, tag("rest")) + stand(S[`trio-${V.wrap}`], 0, 52, H, tag("rest"));
    }
    html += at(S.crown, crownF(3), 41, 2, tag("crown"));
    if (V.show === "ring") html += ringHtml(S, V, "great", 18, H) + folkHtml(S, V, "player", V.arm, 108, H, true);
    if (V.show === "joined") html += ringHtml(S, V, "joined", 6, H) + folkHtml(S, V, "player", V.arm, 111, H, true);
    return html;
  }
  return "";
}
// Start the loops of a box just drawn: the ring turning, the girls' feet, the
// crown's eggs in wind, the cat's tail.
function animate(run, S, V, el) {
  for (const box of el.querySelectorAll("[data-pb]")) {
    const what = box.dataset.pb, img = box.querySelector("img");
    if (!img) continue;
    if (what === "ring") {
      const sp = S[box.dataset.art];
      if (V.dance) run.loop(img, sp.w, 260 * sp.n, sp.n);
    } else if (what === "crown" && V.swing) run.loop(img, S.crown.w, 900, 2, 4);
    else if (what === "cat") run.loop(img, S.cat.w, 2600, 2);
  }
}

// The stage for a scene: the decoration standing, or a new one (the old one
// leaving) when the scene changes. → the decoration, or null without a card.
function stageFor(run, V) {
  const st = run.pb || (run.pb = {});
  const live = propLive(st.d);
  if (live && st.scene === V.scene) return live;
  if (live) DECOR.retire(live);
  const cards = DECOR.forDecor(run.owner);
  if (!cards.length) return null;
  const { w, h } = stageSize(V.scene), spot = { w, up: h };
  const c = pickCard(cards, w + 8, { room: h, tall: h, own: ownCard(run), spot })
    || blankFirst(cards.slice().sort((a, b) => b.width - a.width), spot)[0]; // none wide enough: the widest
  st.scene = V.scene;
  st.d = run.decorate({
    id: "pb-stage", zone: "centre-top", at: 0.5, w, h, inset: 4, sink: 3,
    data: { el: c.el, V },
    pick: onCardEl(c.el),
    draw(box) {
      const S = sprites(), now = box.data.V;
      box.el.innerHTML = stageHtml(S, now);
      box.el.dataset.scene = now.scene;
      animate(run, S, now, box.el);
    },
    grow: (box) => fadeIn(box, 700),
  });
  return propLive(st.d) ? st.d : null;
}
// Change what is on the stage and redraw it.
function show(d, V, change) {
  Object.assign(V, change);
  if (!propLive(d)) return;
  d.data.V = V;
  DECOR.redraw(d);
}
const boxEl = (d) => { const b = propLive(d) && firstBox(d); return b ? b.el : null; };
function note(run, d, S, x, y) {
  const el = boxEl(d);
  if (el) rise(run, el, S.note, x * 2, y * 2, { up: 16, ms: 1500 });
}
// Notes rising over a stretch of the stage for ms; → false once the window ends.
async function notes(run, d, S, ms, x0, x1, y) {
  for (let t = 0, i = 0; t < ms; t += 700, i++) {
    note(run, d, S, x0 + ((i * 37) % Math.max(1, x1 - x0)), y);
    if (!(await run.sleep(700))) return false;
  }
  return true;
}
// A treat tossed from (x0, y0) to (x1, y1), art px, in a low arc.
function toss(run, d, S, kind, x0, y0, x1, y1) {
  const el = boxEl(d);
  if (!el) return;
  const thing = frameEl(S.treat, kind, 0, 0, tag("treat"));
  el.appendChild(thing);
  const kf = arcFrames({ x: x0 * 2, y: y0 * 2 }, { x: x1 * 2, y: y1 * 2 }, 16, (x, y) => ({ transform: `translate(${Math.round(x)}px,${Math.round(y)}px)` }));
  run.fx(thing, kf, { duration: 900, easing: "linear", fill: "forwards" }).finished.then(() => run.later(500, () => thing.remove()), () => thing.remove());
}
const piece = (d, name) => { const el = boxEl(d); return el ? el.querySelector(`[data-pb="${name}"]`) : null; };

// ---- the scenes on the stage
const PLAY = {
  async bare(run, ctx, S, V, d) {
    return run.sleep(9000);
  },
  async ready(run, ctx, S, V, d) {
    return run.sleep(9000);
  },
  async crown(run, ctx, S, V, d) {
    return run.sleep(10000);
  },
  // two grown-ups wind the green on, a stretch at a time
  async bind(run, ctx, S, V, d) {
    for (const stage of [0, 1, 2]) {
      show(d, V, { stage, arm: "give" });
      if (!(await run.sleep(1500))) return false;
      show(d, V, { arm: "reach" });
      if (!(await run.sleep(1500))) return false;
    }
    show(d, V, { arm: "down" });
    return run.sleep(3000);
  },
  // the flowers go on, and the eggs hang from the crown
  async flowers(run, ctx, S, V, d) {
    for (const [stage, arm] of [[2, "down"], [2, "reach"], [2, "give"], [3, "reach"]]) {
      show(d, V, { stage, arm });
      if (!(await run.sleep(2200))) return false;
    }
    show(d, V, { arm: "down" });
    return run.sleep(4000);
  },
  async practice(run, ctx, S, V, d) {
    show(d, V, { dance: false, arm: "wave" });
    if (!(await run.sleep(1500))) return false;
    show(d, V, { dance: true, arm: "down" });
    if (!(await notes(run, d, S, 7000, 8, 46, 16))) return false;
    show(d, V, { dance: false, arm: "reach" });
    return run.sleep(2500);
  },
  // the group comes up, rings, the door opens, they sing and dance, and the
  // neighbour hands out sweets, fruit and coins
  async street(run, ctx, S, V, d) {
    const st = run.pb;
    if (!st.came) {
      st.came = true;
      const g = piece(d, "group");
      if (g) run.fx(g, [{ transform: "translateX(-24px)", opacity: 0 }, { transform: "translateX(0px)", opacity: 1 }], { duration: 1600, easing: "ease-out" });
    }
    show(d, V, { open: false, dance: false });
    if (!(await run.sleep(1700))) return false;
    for (let i = 0; i < 2; i++) {
      const el = boxEl(d);
      if (el) rise(run, el, S.bell, 130 * 2, (STAGE.street[1] - 14) * 2, { up: 8, ms: 700, dx: 0 });
      if (!(await run.sleep(600))) return false;
    }
    show(d, V, { open: true, arm: "wave" });
    if (!(await run.sleep(1200))) return false;
    if (V.shower && !st.waited) { st.waited = true; if (!(await run.sleep(3000))) return false; }
    if (V.wait) return run.sleep(7000);
    show(d, V, { dance: true, arm: "down" });
    if (!(await notes(run, d, S, 8500, 44, 94, 14))) return false;
    show(d, V, { dance: false, arm: "give" });
    for (let i = 0; i < 3; i++) {
      toss(run, d, S, i, 98, STAGE.street[1] - 11, 84 - i * 16, STAGE.street[1] - 9);
      if (!(await run.sleep(700))) return false;
    }
    if (!(await run.sleep(900))) return false;
    show(d, V, { arm: "wave" });
    if (!(await run.sleep(1500))) return false;
    show(d, V, { open: false });
    return run.sleep(600);
  },
  // the great ring under the crown; at the last dance the public joins in
  async square(run, ctx, S, V, d) {
    const music = async (ms, x0, x1) => {
      for (let t = 0, i = 0; t < ms; t += 700, i++) {
        note(run, d, S, i % 3 === 2 ? 112 : x0 + ((i * 41) % (x1 - x0)), i % 3 === 2 ? 42 : 30);
        if (piece(d, "player")) setFrame(piece(d, "player"), S.player, V.adultLook * 4 + (i % 2 ? 3 : 0));
        if (!(await run.sleep(700))) return false;
      }
      return true;
    };
    show(d, V, { show: "ring", dance: !V.wait, arm: "down" });
    if (V.wait) return run.sleep(9000);
    if (!(await music(8000, 26, 96))) return false;
    show(d, V, { show: "joined", dance: true });
    return music(6000, 16, 106);
  },
};

// The long row walking on along the cards: the arch in front, the girls hand
// in hand behind it (the bottom of the screen without two cards).
async function rowPass(run, S, V, side) {
  const group = S[`${V.grip ? "grip" : "group"}-${V.wrap}`], trio = S[`trio-${V.wrap}`];
  return castPass(run, { side, speed: 55, cycle: 520 }, async (C, legs) => {
    const M = [group, trio, trio].map((sp, i) => ({ a: C.actor(sp, i ? "row" : "rosa") }));
    const chirp = () => {
      for (const m of M) if (shown(m.a.el)) { const p = actorAt(m.a.el); if (p) rise(run, run.stage, S.note, p.x, p.top + 4, { up: 16, ms: 1300, clear: true }); }
      run.later(1400, () => { if (!C.halted) chirp(); });
    };
    run.later(1200, chirp);
    return groupPass(C, legs, M, { side, gap: 72 });
  });
}
// Without a single card for the stage: the walkers along the bottom edge.
const stroll = (run, S, V, side) => cardPass(run, { sprite: V.scene === "crown" || V.scene === "bare" || V.scene === "ready" ? S.cat : S[`trio-${V.wrap}`], name: "stroll", side, frames: { walk: 1, jump: 0, slip: 0 } });

async function play(run, ctx) {
  const S = sprites(), P = plan(ctx), st = run.pb || (run.pb = {});
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  const V = { ...P, stage: P.scene === "flowers" ? 2 : 0, arm: "down", dance: false, open: false, show: "ring" };
  if (P.opener === "row") {
    if (P.shade || P.wait) {
      V.show = P.shade ? "shade" : "ring";
    } else V.show = "none";
    const d = stageFor(run, V);
    if (d) show(d, V, {});
    if (P.shade) { if (!(await run.sleep(6000))) return; }
    else if (!P.wait) await rowPass(run, S, V, side);
  }
  const d = stageFor(run, V);
  if (!d) { if (V.scene === "row") return; await stroll(run, S, V, side); return; }
  st.d = d;
  show(d, V, {});
  await PLAY[V.scene](run, ctx, S, V, d);
}

defineSeason({
  id: "pinksterbruidjes-nl",
  name: "Pinksterbruidjes",
  since: "0.3.4",
  aka: ["Pinksterbruid", "Pinksterkroon"],
  cultures: ["netherlands"],
  date: DATE.westernEaster(49),
  region: ["Overijssel"],
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    decor: { name: "the ring and the crown", id: "pb-stage", min: 1 },
  },
  internals: { ART, PB_PAL, SCENES, INDOORS, STAGE, RINGS, RING_STEPS, FOLK, ADULT_ARMS, WRAPS, ringFrames, ringSize, girl, groupFrames, crownRows, plan, sceneFor, stageSize, sprites },
});
