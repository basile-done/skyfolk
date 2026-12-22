// carnaval-de-dunkerque-fr: Carnaval de Dunkerque (Western Easter −49 to −47, a lead day of dressing up; rows arm in arm behind a drum major, herrings from the town hall, the rigodon, the ball)
//
// Dunkirk's walking carnival, the three days before Ash Wednesday.
//   lead   (the show's own) an open trunk of old clothes: a hat gets a
//          feather, a flower and a soft toy, then the umbrella goes up.
//          Before dawn: the loaded hat waits on its stand.
//   days   morning: revellers gather and link arms (every other time two of
//          them call like gulls). Afternoon: the band (drum major, drum,
//          fife, horn, then ranks arm in arm that push and brace) and, in
//          turn, wrapped smoked herrings from a town-hall balcony. Dusk: the
//          rigodon round a bandstand, then hand in hand, kneeling, arms up.
//          Evening: the ball, hats going in at the door. Small hours and
//          dawn (own): a door with an umbrella propped against it, a gull.
// Weather: rain puts more umbrellas up; wind: hats held, feathers fly; snow
// settles on hats; cold: steam over the rigodon. Plain faces, no drink, no
// weapon, no real people.

// ---- art
const KD_PAL = {
  ...PAL,
  p: "#e8559a", t: "#27b3a4", O: "#f28a24", m: "#8a4fc0", L: "#8cc63f", G: "#e3b23c",
  h: "#c9c2b4", q: "#8d8678", F: "#ffd98a", c: "#27365e", R: "#b5533c",
};
// a copy of rows with a one-pixel dark outline round them (2 wider and taller)
const kdRing = (rows) => {
  const H = rows.length, W = rows[0].length, at = (x, y) => (rows[y] && rows[y][x]) || ".";
  return Array.from({ length: H + 2 }, (_, j) => Array.from({ length: W + 2 }, (_, i) => {
    const x = i - 1, y = j - 1, ch = at(x, y);
    return ch !== "." ? ch : [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some((c) => c !== "." && c !== "o") ? "o" : ".";
  }).join(""));
};
const kdPut = (g, x, y, rows) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));

// Who is in the crowd: hat (H brim and crown), feathers (1, 2), flowers
// (3, 4), soft toy (T), coat (C), its trim (A); wig and skirt: a man dressed
// as a woman; fur: a fur coat.
const KD_WHO = [
  { H: "r", f: ["e", "t"], fl: ["y", "p"], toy: "l", C: "y", A: "r" },
  { H: "u", f: ["p", "O"], fl: ["n", "r"], C: "p", A: "n", wig: "y", skirt: "m" },
  { H: "k", f: ["t", "u"], fl: ["r", "y"], toy: "y", C: "t", A: "O" },
  { H: "p", f: ["L", "e"], fl: ["y", "n"], C: "l", A: "a", fur: true, cheek: "p" },
  { H: "e", f: ["y", "O"], fl: ["p", "r"], toy: "n", C: "m", A: "y" },
  { H: "O", f: ["m", "u"], fl: ["n", "t"], C: "r", A: "n", wig: "O", skirt: "t" },
  { H: "m", f: ["r", "y"], fl: ["L", "n"], C: "u", A: "y", cheek: "r" },
  { H: "y", f: ["u", "t"], fl: ["r", "p"], toy: "b", C: "e", A: "p" },
];
// The loaded hat on rows 0–6 of a 13-wide figure, centre x 6. load: 0 the
// bare hat, 1 feathers, 2 flowers too, 3 the soft toy too.
function kdHat(g, w, load = 3) {
  hl(g, 2, 10, 6, w.H);
  hl(g, 3, 9, 5, w.H); hl(g, 4, 8, 4, w.H);
  hl(g, 3, 9, 5, w.A);
  if (load >= 1) {
    [[4, 4], [3, 3], [3, 2], [2, 1], [2, 0], [4, 3], [4, 2], [3, 1]].forEach(([x, y]) => px(g, x, y, w.f[0]));
    [[8, 4], [9, 3], [9, 2], [10, 1], [10, 0], [8, 3], [8, 2], [9, 1]].forEach(([x, y]) => px(g, x, y, w.f[1]));
  }
  if (load >= 2) {
    [[3, 5, w.fl[0]], [9, 5, w.fl[1]]].forEach(([x, y, c]) => { [[0, -1], [-1, 0], [1, 0], [0, 1]].forEach(([a, b]) => px(g, x + a, y + b, c)); px(g, x, y, "n" === c ? "y" : "n"); });
  }
  if (load >= 3 && w.toy) {
    const t = w.toy; // a small soft toy sitting on the crown
    px(g, 4, 0, t); px(g, 8, 0, t); hl(g, 4, 8, 1, t); hl(g, 4, 8, 2, t); hl(g, 5, 7, 3, t);
    px(g, 5, 1, "k"); px(g, 7, 1, "k"); px(g, 6, 2, "n");
  }
}
// One figure from the front, 13 × 18: hat 0–6, face 7–9, coat 10–14, legs
// 15–17. arms: down, swing, up, hat (a hand on the hat), front, one (one arm
// high), none; legs: stand, a, b, brace, tuck, splay, none.
const KD_ARMS = {
  down: [[3, 11], [3, 12], [3, 13], [9, 11], [9, 12], [9, 13]],
  swing: [[3, 11], [2, 12], [2, 13], [9, 11], [9, 12], [9, 13]],
  swing2: [[3, 11], [3, 12], [3, 13], [9, 11], [10, 12], [10, 13]],
  up: [[3, 10], [2, 9], [1, 8], [1, 7], [9, 10], [10, 9], [11, 8], [11, 7]],
  hat: [[3, 11], [3, 12], [3, 13], [9, 10], [10, 9], [10, 8], [10, 7], [10, 6]],
  front: [[3, 11], [3, 12], [4, 12], [9, 11], [9, 12], [8, 12]],
  one: [[3, 11], [3, 12], [3, 13], [9, 10], [10, 9], [10, 8], [10, 7], [10, 6], [10, 5]],
  none: [],
};
function kdFig(w, o = {}) {
  const { arms = "down", legs = "stand", load = 3, mouth = false } = o, g = grid(13, 18);
  kdHat(g, w, load);
  for (let y = 7; y <= 9; y++) hl(g, 4, 8, y, "s");
  px(g, 5, 8, "k"); px(g, 7, 8, "k");
  if (w.cheek) px(g, 4, 9, w.cheek);
  if (mouth) { px(g, 6, 9, "d"); px(g, 5, 9, "d"); }
  if (w.wig) { for (let y = 7; y <= 11; y++) { px(g, 3, y, w.wig); px(g, 9, y, w.wig); } px(g, 2, 10, w.wig); px(g, 10, 10, w.wig); }
  for (let y = 10; y <= 14; y++) hl(g, 4, 8, y, w.fur && (y % 2) ? "b" : w.C);
  hl(g, 4, 8, 10, w.A); px(g, 6, 12, w.A); px(g, 6, 14, w.A);
  if (w.skirt) { hl(g, 4, 8, 13, w.skirt); hl(g, 3, 9, 14, w.skirt); hl(g, 3, 9, 15, w.skirt); }
  const leg = (x, c, from = 15, to = 17, foot = 0) => { for (let y = from; y <= to; y++) px(g, x, y, y === to ? "k" : w.skirt ? ((x + y) % 2 ? "s" : "k") : c); if (foot) px(g, x + foot, to, "k"); };
  const sk = w.skirt ? 16 : 15, trousers = w.fur ? "a" : "c";
  if (legs === "stand") { leg(4, trousers, sk, 17, -1); leg(5, trousers, sk); leg(7, trousers, sk); leg(8, trousers, sk, 17, 1); }
  else if (legs === "a") { leg(4, trousers, sk, 17, -1); leg(5, trousers, sk); leg(7, trousers, sk, 16); leg(8, trousers, sk, 16, 1); }
  else if (legs === "b") { leg(4, trousers, sk, 16, -1); leg(5, trousers, sk, 16); leg(7, trousers, sk); leg(8, trousers, sk, 17, 1); }
  else if (legs === "brace" || legs === "splay") { leg(3, trousers, sk, 16); leg(2, trousers, 17, 17, -1); leg(9, trousers, sk, 16); leg(10, trousers, 17, 17, 1); }
  else if (legs === "tuck") { leg(4, trousers, sk, 16, -1); leg(8, trousers, sk, 16, 1); }
  for (const [x, y] of KD_ARMS[arms]) px(g, x, y, w.fur ? "b" : w.C);
  const hands = { down: [[3, 14], [9, 14]], swing: [[2, 14], [9, 14]], swing2: [[3, 14], [10, 14]], up: [[1, 6], [11, 6]], hat: [[3, 14], [9, 5]], front: [[5, 12], [7, 12]], one: [[3, 14], [10, 4]], none: [] }[arms];
  for (const [x, y] of hands) px(g, x, y, "s");
  return out(g);
}
// The walker's sheet: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 a hand on the
// hat, 8 the head back calling, 9 arms up. windy: a hand on the hat walking.
function kdWalker(w, windy) {
  const F = (arms, legs, more) => kdFig(w, { arms, legs, ...more });
  const W = windy ? ["hat", "hat", "hat", "hat"] : ["swing", "down", "swing2", "down"];
  return [F(W[0], "a"), F(W[1], "stand"), F(W[2], "b"), F(W[3], "stand"), F("up", "tuck"), F("up", "splay"),
    F(windy ? "hat" : "down", "stand"), F("hat", "stand"), F("down", "stand", { mouth: true }), F("up", "stand")];
}
// The drum major, 13 × 22: a tall hat with a plume, an old-army coat, white
// trousers and boots; no weapon: a bare hand beats time.
function kdMajor(arms, legs) {
  const g = grid(13, 22);
  hl(g, 6, 7, 0, "r"); hl(g, 5, 7, 1, "r");
  for (let y = 2; y <= 6; y++) hl(g, 4, 8, y, "k");
  hl(g, 4, 8, 5, "G"); hl(g, 3, 9, 7, "k");
  for (let y = 8; y <= 10; y++) hl(g, 4, 8, y, "s");
  px(g, 5, 9, "k"); px(g, 7, 9, "k");
  hl(g, 5, 7, 11, "r");
  for (let y = 12; y <= 16; y++) hl(g, 4, 8, y, "u");
  hl(g, 2, 4, 11, "G"); hl(g, 8, 10, 11, "G");
  [12, 14, 16].forEach((y) => { px(g, 5, y, "G"); px(g, 7, y, "G"); });
  hl(g, 4, 8, 17, "n");
  const A = { down: [[3, 12], [3, 13], [3, 14], [9, 12], [9, 13], [9, 14]], beat: [[3, 12], [3, 13], [3, 14], [10, 11], [11, 10], [11, 9], [11, 8]], high: [[2, 11], [1, 10], [1, 9], [1, 8], [10, 11], [11, 10], [11, 9], [11, 8]] }[arms];
  A.forEach(([x, y]) => px(g, x, y, "u"));
  ({ down: [[3, 15], [9, 15]], beat: [[3, 15], [11, 7]], high: [[1, 7], [11, 7]] })[arms].forEach(([x, y]) => px(g, x, y, "s"));
  const L = { stand: [[5, 0], [7, 0]], a: [[4, 0], [8, 1]], b: [[5, 1], [7, 0]] }[legs] || [[3, 0], [9, 0]];
  L.forEach(([x, up]) => { for (let y = 18; y <= 21 - up; y++) px(g, x, y, y >= 20 - up ? "k" : "n"); });
  return out(g);
}
const KD_MAJOR = [["beat", "a"], ["down", "stand"], ["high", "b"], ["down", "stand"], ["high", "x"], ["high", "x"], ["beat", "stand"], ["high", "stand"]].map(([a, l]) => kdMajor(a, l));
// The musicians: a reveller with a drum, a fife at the mouth, a brass horn.
const KD_INSTR = {
  drum: (g) => { hl(g, 3, 9, 11, "n"); for (let y = 12; y <= 14; y++) { hl(g, 3, 9, y, "r"); px(g, 4 + (y % 2) * 2, y, "n"); px(g, 8 - (y % 2) * 2, y, "n"); } hl(g, 3, 9, 15, "n"); px(g, 2, 10, "l"); px(g, 3, 10, "l"); px(g, 10, 10, "l"); px(g, 9, 10, "l"); px(g, 1, 10, "s"); px(g, 11, 10, "s"); },
  fife: (g) => { hl(g, 6, 12, 9, "a"); px(g, 12, 9, "G"); px(g, 6, 9, "G"); px(g, 8, 10, "s"); px(g, 10, 10, "s"); },
  horn: (g) => { hl(g, 6, 10, 9, "G"); for (let y = 7; y <= 11; y++) px(g, 11, y, "G"); for (let y = 6; y <= 12; y++) px(g, 12, y, "G"); hl(g, 7, 9, 11, "G"); px(g, 7, 10, "G"); px(g, 9, 10, "G"); px(g, 8, 10, "s"); },
};
function kdPlayer(w, kind) {
  return ["a", "stand", "b", "stand", "tuck", "splay", "stand"].map((legs) => {
    const g = kdFig(w, { arms: kind === "drum" ? "none" : "front", legs }).map((r) => [...r]);
    KD_INSTR[kind](g);
    return out(g);
  });
}

// A carnival umbrella on a long handle: the canopy 13 × 5 in bright gores.
const KD_GORES = [["r", "y", "u"], ["p", "t", "y"], ["m", "O", "L"], ["y", "r", "t"], ["u", "n", "r"]];
const kdCanopy = (k) => {
  const c = KD_GORES[k % KD_GORES.length];
  return ["....XXXXX....", "..XXXXXXXXX..", ".XXXXXXXXXXX.", "XXXXXXXXXXXXX", "X..X..X..X..X"]
    .map((r, y) => [...r].map((ch, x) => (ch === "X" ? c[Math.floor((x + (y > 2 ? 0 : 1)) / 2) % 3] : ".")).join(""));
};
const kdBrolly = (k) => { const g = grid(13, 24); for (let y = 2; y < 24; y++) px(g, 6, y, "a"); kdPut(g, 0, 0, kdCanopy(k)); return out(g); };

// The ranks. Each rank stands 4 px of art higher than the one before it and
// half a step aside, so hats and faces fill the gaps; in every rank the
// elbows hook from one to the next (chains of sleeves and hands).
const KD_STEP = 12, KD_HIGH = 38;
const KD_RANKS = { 6: [[6, 7, 0], [5, 11, 5], [6, 18, 0]], 4: [[4, 7, 0], [3, 11, 5], [4, 18, 0]], 3: [[3, 12, 0], [3, 18, 6]] };
// the last song is sung by two ranks, so the bandstand shows behind them
const KD_LOW = { 6: [[5, 15, 5], [6, 18, 0]], 4: [[3, 15, 5], [4, 18, 0]] };
function kdBlock(n, pose, o = {}) {
  const ranks = (o.two ? KD_LOW : KD_RANKS)[n], W = (n - 1) * KD_STEP + 13 + (n === 3 ? 7 : 2), g = grid(W, KD_HIGH);
  const low = pose === "kneel" || pose === "kneelUp", push = pose === "push" || pose === "push2";
  const um = o.brollies || 0;
  for (let i = 0; i < um; i++) {
    const x = Math.round(((i + 0.5) / um) * (W - 13)), y = (i % 2) + (o.bob ? (i % 2 ? -1 : 1) : 0) * (i % 2 || 0);
    for (let yy = y + 3; yy < 30; yy++) px(g, x + 6, yy, "a");
    kdPut(g, x, Math.max(0, y), kdCanopy(i + 1));
  }
  ranks.forEach(([count, top, off], r) => {
    const front = r === ranks.length - 1, k = ranks.length - 1 - r; // k: ranks ahead of this one
    let y = top + (low ? 5 : 0);
    if (push && !front) y += pose === "push" ? Math.min(2, k + 0) : (k === 2 ? -1 : 0);
    if (push && front && pose === "push") y += 1;
    if (o.walk != null && !low) y += (r + o.walk) % 2 ? -1 : 0;
    const who = Array.from({ length: count }, (_, i) => KD_WHO[(i * 3 + r * 5 + (o.seed || 0)) % KD_WHO.length]);
    const cx = (i) => 6 + off + i * KD_STEP + (push && front && pose === "push" ? (i < count / 2 ? 1 : -1) : 0);
    who.forEach((w, i) => {
      const legs = low || !front ? "none" : push ? "brace" : o.walk != null ? ((i + o.walk) % 2 ? "a" : "b") : "stand";
      let fig = kdFig(w, { arms: pose === "reach" ? ((i + o.alt) % 2 ? "up" : "one") : "none", legs, load: front ? 3 : r === 0 && ranks.length > 2 ? 0 : 1 });
      if (!front) fig = fig.map((row, yy) => (yy > 14 ? ".".repeat(row.length) : row));
      if (low && front) fig = fig.map((row, yy) => (yy === 15 ? "..kk.ccc.kk.." : row));
      kdPut(g, cx(i) - 7, y - 1, kdRing(fig));
    });
    // the chains: who holds whom
    if (pose === "reach") return;
    const sleeve = (w) => (w.fur ? "b" : w.C);
    // each arm: the sleeve two pixels thick, a dark edge only where nothing is
    const arm = (x0, pts, dir, c) => {
      pts.forEach(([dx, dy]) => { px(g, x0 + dir * dx, y + dy, c); px(g, x0 + dir * dx, y + dy + 1, c); });
      pts.forEach(([dx, dy]) => [-1, 2].forEach((k) => { if (g[y + dy + k] && g[y + dy + k][x0 + dir * dx] === ".") px(g, x0 + dir * dx, y + dy + k, "o"); }));
    };
    const kind = pose === "hands" || pose === "kneel" ? "hands" : pose === "up" || pose === "kneelUp" ? "up" : "link";
    const SHAPE = {
      link: [[3, 11], [4, 12], [5, 12], [6, 12]],
      hands: [[3, 11], [4, 12], [4, 13], [5, 13], [6, 14]],
      up: [[3, 10], [4, 9], [4, 8], [5, 7], [6, 6]],
    }[kind];
    for (let i = 0; i < count; i++) {
      for (const dir of [1, -1]) {
        const j = i + dir, end = j < 0 || j >= count;
        if (end && kind !== "up") {
          // the outer arm of a rank's end: by the side, or holding the hat in a wind
          const pts = o.wind && front ? [[3, 10], [4, 9], [5, 8], [5, 7], [5, 6]] : [[3, 11], [4, 12], [4, 13]];
          arm(cx(i), pts, dir, sleeve(who[i]));
          const [dx, dy] = pts[pts.length - 1];
          px(g, cx(i) + dir * dx, y + dy + (o.wind && front ? -1 : 2), "s");
          continue;
        }
        arm(cx(i), SHAPE, dir, sleeve(who[i]));
      }
    }
    // where two meet: a hand on the other's arm
    for (let i = 0; i + 1 < count; i++) {
      const x = cx(i) + KD_STEP / 2, dy = SHAPE[SHAPE.length - 1][1];
      px(g, x, y + dy, "s"); px(g, x, y + dy + 1, "s");
      if (kind !== "link") { px(g, x - 1, y + dy, "s"); }
    }
    if (o.wind && !front) for (let i = r % 2; i < count; i += 2) { [[4, 10], [5, 9], [5, 8], [5, 7]].forEach(([dx, dy]) => px(g, cx(i) + dx, y + dy, sleeve(who[i]))); px(g, cx(i) + 4, y + 6, "s"); }
  });
  return out(g);
}
// The band's sheet: 0–1 walking, 2–3 pushing, 4 jump, 5 slip, 6 standing.
const kdMarch = (n, o) => [{ walk: 0 }, { walk: 1, bob: true }].map((w) => kdBlock(n, "link", { ...o, ...w })).concat(
  [kdBlock(n, "push", o), kdBlock(n, "push2", { ...o, bob: true })], [0, 1, 2].map(() => kdBlock(n, "link", o)));
// The last song: 0 hand in hand, 1 kneeling, 2 kneeling arms up, 3 standing arms up.
const kdSong = (n) => ["hands", "kneel", "kneelUp", "up"].map((p) => kdBlock(n, p, { seed: 2, two: true }));
// The crowd under the balcony, hands up (two frames).
const kdReach = (n, um) => [0, 1].map((alt) => kdBlock(n, "reach", { alt, seed: 1, brollies: um }));

// A gull, 12 × 10: 0 stand, 1 step, 2 calling (head back), 3 pecking.
const KD_GULL = [
  ["............", ".....nnn....", ".....nkn yy.", ".....nnnn...", "..hhhnnnn...", "qhhhhhnnn...", ".qqhhnnnn...", "...nnnnn....", ".....O.O....", "....OO.OO..."],
  ["............", ".....nnn....", ".....nknyy..", ".....nnnn...", "..hhhnnnn...", "qhhhhhnnn...", ".qqhhnnnn...", "...nnnnn....", "....O...O...", "...OO...OO.."],
  [".......yy...", "......yy....", ".....nny....", ".....nkn....", "..hhhnnnn...", "qhhhhhnnn...", ".qqhhnnnn...", "...nnnnn....", ".....O.O....", "....OO.OO..."],
  ["............", "............", "............", "..hhhnnnn...", ".hhhhhnnnn..", "qhhhhhnnnnn.", ".qqhhnnnnkn.", "...nnnnn.nnn", ".....O.O..y.", "....OO.OO.y."],
].map((f) => f.map((r) => r.replace(/ /g, ".")));
// A whole smoked herring in its clear wrapping, and a torn feather, a call.
const KD_HERRING = ["a.....aaaa...", "Ga..GGaaaaaa.", ".GGGGGGGGGkG.", ".GyyyyyyyyyyG", "Ga..yyyyyyy..", "a.....nn....."];
const KD_CALL = ["k...", ".k..", "..k.", "..k.", "..k.", ".k..", "k..."];
const KD_NOTE = ["...k.", "...kk", "...k.", "...k.", ".GGk.", "GGGk.", ".GG.."];
const KD_STEAM = ["...nnn...", ".nnnnnnn.", "nnnnnnnnn", ".nnnnnnn.", "..nnn...."];
// Things for the hat: a feather, a flower, a soft toy.
const KD_BITS = [["....t", "...tt", "..tu.", ".tu..", "a...."], [".p...", "pnp..", ".p...", "..e..", "..e.."], ["l...l", "lllll", "lklkl", "llnll", ".lll."]];
// The trunk of old clothes: 0 open, clothes spilling; 1 shut.
function kdTrunk(open) {
  const g = grid(26, 16);
  if (open) {
    for (let y = 0; y <= 4; y++) hl(g, 3, 21, y, y === 0 || y === 4 ? "a" : "b");
    hl(g, 3, 8, 5, "l"); hl(g, 4, 9, 6, "b"); hl(g, 9, 15, 5, "p"); hl(g, 10, 14, 6, "p"); px(g, 8, 5, "p");
    hl(g, 15, 21, 6, "u"); hl(g, 17, 20, 5, "u"); hl(g, 2, 7, 7, "l");
    for (let y = 7; y <= 14; y++) px(g, 23, y, "u");
    px(g, 22, 7, "u"); px(g, 24, 13, "u"); px(g, 24, 14, "u");
  }
  for (let y = 8; y <= 14; y++) hl(g, 2, 21, y, "b");
  hl(g, 2, 21, 8, "a"); hl(g, 2, 21, 14, "a");
  [6, 17].forEach((x) => { for (let y = 8; y <= 14; y++) px(g, x, y, "a"); });
  hl(g, 11, 12, 10, "G");
  hl(g, 3, 4, 15, "k"); hl(g, 19, 20, 15, "k");
  if (!open) { hl(g, 3, 20, 6, "b"); hl(g, 2, 21, 7, "b"); hl(g, 3, 20, 5, "a"); }
  return out(g);
}
// A hat stand holding the loaded hat.
const KD_STAND = (() => {
  const g = grid(13, 20);
  kdHat(g, KD_WHO[0], 3);
  for (let y = 7; y <= 18; y++) px(g, 6, y, "a");
  hl(g, 3, 9, 19, "a"); px(g, 4, 18, "a"); px(g, 8, 18, "a");
  return [out(g)];
})();
// A town hall, 34 × 33: a stepped gable, a doorway with its curtains and a
// balcony; the people behind the balustrade are only sleeves and hands.
function kdHall() {
  const g = grid(34, 33);
  [[14, 19, 0], [11, 22, 2], [8, 25, 4]].forEach(([a, b, y]) => { for (let k = y; k < y + 2; k++) hl(g, a, b, k, "R"); });
  for (let y = 6; y <= 32; y++) hl(g, 3, 30, y, "h");
  hl(g, 2, 31, 6, "q"); hl(g, 3, 30, 32, "q");
  for (let y = 7; y <= 31; y += 3) for (let x = 3 + ((y >> 1) % 4); x < 31; x += 6) px(g, x, y, "q");
  for (let y = 9; y <= 19; y++) hl(g, 9, 24, y, "k");
  for (let y = 9; y <= 19; y++) { hl(g, 9, 11, y, "d"); hl(g, 22, 24, y, "d"); }
  hl(g, 8, 25, 8, "q");
  hl(g, 5, 28, 16, "a");
  for (let x = 6; x <= 27; x += 3) for (let y = 17; y <= 20; y++) px(g, x, y, "a");
  hl(g, 4, 29, 21, "q"); hl(g, 5, 28, 22, "q");
  [5, 28].forEach((x) => { for (let y = 24; y <= 29; y++) hl(g, x - 1, x + 1, y, "u"); });
  for (let y = 25; y <= 32; y++) hl(g, 13, 20, y, "a");
  hl(g, 14, 19, 24, "a"); px(g, 18, 29, "G");
  ["r", "y", "u", "e", "p", "t"].forEach((c, i) => { const x = 4 + i * 5; hl(g, x, x + 2, 7, c); px(g, x + 1, 8, c); });
  return out(g);
}
// The arms over the balustrade (on the hall's grid), each holding a whole
// herring: 0 and 1 the fish swung up and down in turn.
function kdHands(f) {
  const g = grid(34, 33);
  // two arms reaching out to the sides over the rail, a smoked herring in each
  const arm = (x, dir, c, up) => {
    const top = up ? 10 : 13;
    for (let y = 16, k = 0; y >= top; y--, k++) { const xx = x + dir * (k >> 1); px(g, xx, y, c); px(g, xx + dir, y, c); }
    const hx = x + dir * ((16 - top) >> 1);
    px(g, hx, top - 1, "s"); px(g, hx + dir, top - 1, "s");
    // the fish above the hand: head out, forked tail in
    const at = (i) => hx + dir * (i - 3);
    for (let i = 1; i <= 7; i++) { px(g, at(i), top - 4, "a"); px(g, at(i), top - 3, "G"); px(g, at(i), top - 2, "l"); }
    px(g, at(7), top - 4, "."); px(g, at(7), top - 3, "k"); px(g, at(8), top - 3, "l");
    px(g, at(0), top - 3, "a"); px(g, at(-1), top - 4, "a"); px(g, at(-1), top - 2, "a");
  };
  arm(13, -1, "y", f === 1); arm(20, 1, "t", f === 0);
  return out(g);
}
const KD_HALL = [kdHall()], KD_HANDS = [kdHands(0), kdHands(1)];
// The bandstand, 42 × 34, its floor 17 px of art above the ground, with
// three musicians on it (two frames).
function kdKiosk(f) {
  const g = grid(42, 34);
  px(g, 20, 0, "G"); px(g, 21, 0, "G");
  hl(g, 17, 24, 1, "e"); hl(g, 12, 29, 2, "e"); hl(g, 8, 33, 3, "e"); hl(g, 4, 37, 4, "e"); hl(g, 1, 40, 5, "e");
  for (let x = 1; x <= 40; x += 3) px(g, x, 6, "G");
  [3, 14, 27, 38].forEach((x) => { for (let y = 6; y <= 17; y++) px(g, x, y, "n"); });
  [[9, "r", "drum"], [20, "y", "horn"], [32, "p", "fife"]].forEach(([x, c, kind], i) => {
    const dy = (f + i) % 2;
    hl(g, x - 2, x + 2, 7 + dy, c); hl(g, x - 1, x + 1, 6 + dy, c); px(g, x + 2, 5 + dy, "t");
    for (let y = 8; y <= 10; y++) hl(g, x - 1, x + 1, y + dy, "s");
    px(g, x - 1, 9 + dy, "k"); px(g, x + 1, 9 + dy, "k");
    for (let y = 11; y <= 16; y++) hl(g, x - 2, x + 2, y, i === 1 ? "u" : i ? "m" : "t");
    if (kind === "drum") { hl(g, x - 3, x + 3, 13, "n"); hl(g, x - 3, x + 3, 14, "r"); hl(g, x - 3, x + 3, 15, "n"); }
    if (kind === "horn") { hl(g, x, x + 3, 11 + dy, "G"); for (let y = 9; y <= 13; y++) px(g, x + 4, y + dy, "G"); }
    if (kind === "fife") hl(g, x, x + 5, 10 + dy, "n");
  });
  hl(g, 1, 40, 17, "q"); hl(g, 2, 39, 18, "h");
  for (let y = 19; y <= 31; y++) hl(g, 4, 37, y, "h");
  for (let x = 6; x <= 36; x += 5) for (let y = 20; y <= 30; y++) px(g, x, y, "q");
  hl(g, 2, 39, 32, "q"); hl(g, 1, 40, 33, "q");
  return out(g);
}
const KD_KIOSK = [kdKiosk(0), kdKiosk(1)];
// The ball hall, 40 × 33: three tall warm windows with hats bobbing inside
// and an open door (two frames).
function kdBall(f) {
  const g = grid(40, 33);
  hl(g, 16, 23, 0, "R"); hl(g, 10, 29, 1, "R"); hl(g, 5, 34, 2, "R"); hl(g, 1, 38, 3, "R"); hl(g, 1, 38, 4, "R");
  for (let y = 5; y <= 32; y++) hl(g, 2, 37, y, "h");
  hl(g, 2, 37, 32, "q");
  [4, 16, 28].forEach((x0, i) => {
    hl(g, x0 + 1, x0 + 6, 7, "F");
    for (let y = 8; y <= (i === 1 ? 15 : 24); y++) hl(g, x0, x0 + 7, y, "F");
    const base = i === 1 ? 15 : 24, d = (f + i) % 2;
    const c = [["r", "t", "u"], ["u", "p", "e"], ["m", "e", "r"]][i];
    const y = base - d;
    // a wide brim, a crown, a flower, two thick plumes and a third between
    hl(g, x0, x0 + 7, y, c[0]); for (let k = 1; k <= 3; k++) hl(g, x0 + 1, x0 + 6, y - k, c[0]); hl(g, x0 + 1, x0 + 6, y - 1, "k");
    [[1, 4], [2, 4], [0, 5], [1, 5], [0, 6], [1, 6], [1, 7], [2, 7]].forEach(([a, b]) => px(g, x0 + a, y - b, c[1]));
    [[5, 4], [6, 4], [6, 5], [7, 5], [6, 6], [7, 6], [5, 7], [6, 7]].forEach(([a, b]) => px(g, x0 + a, y - b, c[2]));
    [[3, 4], [4, 4], [3, 5], [4, 5]].forEach(([a, b]) => px(g, x0 + a, y - b, "p"));
    [[2, 2], [1, 3], [3, 3], [2, 4]].forEach(([a, b]) => px(g, x0 + a, y - b, "n")); px(g, x0 + 2, y - 3, "y");
    hl(g, x0, x0 + 7, base + 1, "q");
  });
  for (let y = 19; y <= 32; y++) hl(g, 15, 24, y, "F");
  hl(g, 14, 25, 18, "a"); for (let y = 19; y <= 32; y++) { px(g, 14, y, "a"); px(g, 25, y, "a"); }
  return out(g);
}
const KD_BALL = [kdBall(0), kdBall(1)];
// A house door with an umbrella propped against it, 30 × 32.
const KD_DOOR = (() => {
  const g = grid(30, 32);
  for (let y = 2; y <= 30; y++) hl(g, 2, 21, y, "R");
  for (let y = 4; y <= 30; y += 3) for (let x = 3 + ((y % 2) * 2); x < 22; x += 5) px(g, x, y, "d");
  hl(g, 1, 22, 1, "q"); hl(g, 1, 22, 2, "q");
  for (let y = 6; y <= 30; y++) hl(g, 6, 17, y, "u");
  hl(g, 6, 17, 5, "n"); for (let y = 6; y <= 30; y++) { px(g, 5, y, "n"); px(g, 18, y, "n"); }
  [8, 19].forEach((y) => { hl(g, 8, 15, y, "c"); hl(g, 8, 15, y + 8, "c"); });
  px(g, 15, 18, "G");
  hl(g, 3, 20, 31, "h");
  // the umbrella, open, propped against the door: its handle leans to the
  // step and ends in a crook
  for (let k = 0; k <= 17; k++) { const x = 20 + Math.round(k * 0.3); px(g, x, 13 + k, "a"); px(g, x + 1, 13 + k, "a"); }
  px(g, 27, 30, "a"); px(g, 27, 29, "a");
  kdPut(g, 14, 8, kdRing(kdCanopy(0)).slice(1));
  px(g, 20, 7, "k"); px(g, 20, 8, "k");
  return [out(g)];
})();

// The sheets: one reveller per person, calm and windy, with their snow.
const KD_REV = KD_WHO.map((w) => kdWalker(w, false)), KD_REVW = KD_WHO.map((w) => kdWalker(w, true));
// The one dressing: 0–5 as a walker with the bare hat, then 6–9 standing
// with the hat bare, with feathers, flowers, the soft toy; 10 arms up.
const KD_DRESSER = (() => {
  const w = { ...KD_WHO[3], toy: "y" }, F = (arms, legs, load) => kdFig(w, { arms, legs, load });
  return [F("swing", "a", 0), F("down", "stand", 0), F("swing2", "b", 0), F("down", "stand", 0), F("up", "tuck", 0), F("up", "splay", 0),
    ...[0, 1, 2, 3].map((l) => F("down", "stand", l)), F("one", "stand", 3)];
})();
const KD_SNOW = { rev: (f) => snowTop(f, { maxRow: 2, rel: true }), crowd: (f) => snowTop(f, { maxRow: 30 }) };
const ART = (() => {
  const a = {}, add = (name, frames, o = {}) => { a[name] = { frames, pal: KD_PAL, ...o }; };
  const snowy = (name, frames, kind = "rev") => { add(name, frames); add(`${name}Snow`, KD_SNOW[kind](frames), { ring: false }); };
  KD_REV.forEach((f, i) => snowy(`rev${i}`, f));
  KD_REVW.forEach((f, i) => snowy(`rev${i}w`, f));
  snowy("major", KD_MAJOR);
  [["drum", 2], ["fife", 4], ["horn", 6]].forEach(([k, i]) => snowy(k, kdPlayer(KD_WHO[i], k)));
  for (const n of [6, 4]) {
    snowy(`march${n}`, kdMarch(n, { brollies: n === 6 ? 3 : 2 }), "crowd");
    snowy(`march${n}rain`, kdMarch(n, { brollies: n === 6 ? 5 : 3 }), "crowd");
    snowy(`march${n}wind`, kdMarch(n, { brollies: n === 6 ? 3 : 2, wind: true }), "crowd");
    snowy(`song${n}`, kdSong(n), "crowd");
    snowy(`reach${n}`, kdReach(n, n === 6 ? 2 : 1), "crowd");
  }
  snowy("link3", [kdBlock(3, "link", { seed: 4 })], "crowd");
  snowy("dresser", KD_DRESSER);
  add("gull", KD_GULL);
  add("herring", [KD_HERRING]);
  add("call", [KD_CALL], { ring: false });
  add("note", [KD_NOTE]);
  add("steam", [KD_STEAM], { ring: false, scale: 3 });
  add("bits", KD_BITS);
  KD_GORES.forEach((_, i) => add(`brolly${i}`, [kdBrolly(i)]));
  add("trunk", [kdTrunk(true), kdTrunk(false)]);
  add("stand", KD_STAND);
  add("hall", KD_HALL);
  add("hands", KD_HANDS);
  add("kiosk", KD_KIOSK);
  add("ball", KD_BALL);
  add("door", KD_DOOR);
  return a;
})();
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["waiting", "dressing", "quiet", "gather", "march", "herrings", "rigodon", "ball"];
// by the time of day: small hours, dawn, morning, afternoon, dusk, evening
const LEAD_SCENE = ["waiting", "waiting", "dressing", "dressing", "dressing", "dressing"];
const DAY_SCENE = ["quiet", "quiet", "gather", "herrings", "rigodon", "ball"];
// One sequence's plan, n the sequence's number in the window. → { scene,
// opener ("march" in the afternoon, else undefined), play (what plays now:
// the march and the herrings take turns), wind (0–3), wet, snow, steam
// (cold air over the crowd), breath, hurry, lamps, call (the gull calls),
// herrings (how many fly) }
function plan(ctx, n = 0) {
  const c = cell(ctx), lead = ctx.part === "lead", scene = (lead ? LEAD_SCENE : DAY_SCENE)[c];
  const opener = !lead && c === 3 ? "march" : undefined;
  const storm = ctx.family === "storm", wind = windOf(ctx);
  return {
    scene, opener, play: opener && n % 2 === 0 ? opener : scene,
    wind, wet: ctx.family === "rain" || storm, snow: ctx.family === "snow",
    steam: ctx.band === "freezing" || ctx.band === "cold", breath: ctx.band === "freezing",
    hurry: storm || ctx.family === "exceptional", lamps: lampsLit(ctx),
    call: scene === "gather" && n % 2 === 0, herrings: storm ? 3 : 6,
  };
}

// ---- the stage
const KD_UP = 80; // px a card needs above it: an umbrella held high
// The card a scene plays on, kept while it still fits: at least `need` px
// wide with room above. → the card, or null (the bottom edge of the screen).
function kdCard(run, st, need) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room == null || c.room >= KD_UP + 4);
  const held = cards.find((c) => c.el === st.el && c.width >= need);
  if (held) return held;
  const c = pickCard(cards, need, { room: KD_UP + 4 }) || pickCard(cards, Math.min(need, 180), { room: KD_UP + 4 });
  st.el = c ? c.el : null;
  return c;
}
const kdDrop = (st) => { const d = st.d; st.d = st.key = null; return d && !d.dead ? DECOR.retire(d) : Promise.resolve(); };
// The scene's standing things: one decoration on the card, kept from one
// sequence to the next. → its box { x, y, w, h } once it is drawn, or null.
async function kdStage(run, st, card, key, w, h, draw) {
  if (st.d && (st.d.dead || st.key !== key || st.on !== card.el)) await kdDrop(st);
  if (!st.d) {
    st.key = key; st.on = card.el;
    st.d = run.decorate({ id: "carnaval", zone: "centre-top", pick: onCardEl(card.el), w, h, inset: 4, sink: 2, data: {}, draw, grow: fadeIn, leave: fadeOut });
  }
  const box = firstBox(st.d);
  return box ? { x: box.x, y: box.y, w: box.w, h: box.h } : null;
}
// A reveller's looks: the weather's, and the umbrella held high in the rain
// (or always, for the one who has it).
function kdDress(run, S, el, look, P, name, o = {}) {
  LOOKS.dress(run, el, look, { strips: { snow: S[`${name}Snow`] }, glow: o.glow != null ? o.glow : 48, mouth: P.breath && o.mouth !== false ? [4, 18] : undefined });
  if (o.brolly != null) run.wear(el, S[`brolly${o.brolly}`], 10, -26, "brolly");
}
// the reveller walking on a card: the actor the self-test looks for
const KD_REVELLER = "kd-reveller";
function kdActors(run, S, C, look, P) {
  const all = [];
  const make = (name, label, o = {}) => {
    const a = C.actor(S[name], label, { speed: o.speed || 60, cycle: o.cycle || 480, n: o.n || 4, dress: (el) => kdDress(run, S, el, look, P, name, o) });
    a.el.style.opacity = "0";
    all.push(a);
    return a;
  };
  make.rev = (i, label, o = {}) => make(`rev${i}${P.wind >= 2 ? "w" : ""}`, label || KD_REVELLER, { brolly: P.wet || o.always ? i % 5 : null, ...o });
  make.all = all;
  return make;
}
const kdShow = (C, a, ms = 500) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
const kdHide = (C, a, ms = 500) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
// a note or a breath of steam rising from (x, y) on the stage and fading
function kdRise(run, sp, x, y, o = {}) {
  const el = frameEl(sp, 0, 0, 0, {}), at = (dx, dy) => `translate(${Math.round(x - sp.w / 2 + dx)}px,${Math.round(y - sp.h + dy)}px)`;
  const up = o.up || 30, dx = o.dx || 0;
  el.style.opacity = "0";
  run.stage.appendChild(el);
  run.fx(el, [{ transform: at(0, 0), opacity: 0 }, { transform: at(dx * 0.4, -up * 0.35), opacity: o.op || 1, offset: 0.3 }, { transform: at(dx, -up), opacity: 0 }],
    { duration: o.ms || 1600, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// feathers torn off a hat by a wind: they sail off and fade
function kdFeathers(run, S, P, a) {
  if (P.wind < 2 || a.x <= -900) return;
  [-20, 8, 30].forEach((dx, i) => kdRise(run, S.bits, a.x + dx, a.y - 42, { dx: 46 + i * 8, up: 8 + i * 5, ms: 1700, delay: i * 500 }));
}
// a scene on a card (or along the bottom edge): script(C, $, G), G the span
// { x0, x1, y, c (the leg, for footprints; null at the bottom) }
function kdScene(run, card, need, script) {
  const leg = card ? { c: card, x0: card.l + 4, x1: card.r - 4, y: card.top } : null;
  return castPass(run, { legs: leg ? [leg] : null, stand: 6 }, async (C) => {
    const $ = async (p) => { if (!(await p)) throw STOP; return true; };
    const w = leg ? leg.x1 - leg.x0 : Math.min(need, innerWidth - 8);
    const G = leg ? { x0: leg.x0, x1: leg.x1, y: leg.y, c: leg } : { x0: (innerWidth - w) / 2, x1: (innerWidth + w) / 2, y: innerHeight - 2, c: null };
    await script(C, $, G);
  });
}

// ---- the scenes
// The band comes along the street: drum major, drum, fife, horn, the ranks
// arm in arm; the horn sounds, the back ranks push and the front ones brace.
async function kdMarchScene(run, S, st, look, P, dir) {
  await kdDrop(st);
  const card = kdCard(run, st, 280);
  await kdScene(run, card, 320, async (C, $, G) => {
    const span = G.x1 - G.x0, n = span >= 260 ? 6 : 4, players = span >= 260 ? ["drum", "fife", "horn"] : ["drum"];
    const make = kdActors(run, S, C, look, P);
    const sheet = `march${n}${P.wet ? "rain" : P.wind >= 2 ? "wind" : ""}`;
    const block = make(sheet, "kd-band", { n: 2, cycle: P.hurry ? 360 : 520, glow: 120, mouth: false });
    const half = block.w / 2;
    const ranks = [{ a: block, back: 0 }];
    let back = half + 10;
    for (const k of players.slice().reverse()) { ranks.push({ a: make(k, `kd-${k}`), back }); back += 26; }
    const major = make("major", "kd-drum-major");
    ranks.push({ a: major, back: back + 4 });
    const len = back + 4 + 15 + half, travel = Math.max(0, span - len);
    // lead: how far the block's centre is from the end it starts at
    const x0 = dir > 0 ? G.x0 + half : G.x1 - half, at = (r, s) => x0 + dir * (s + r.back);
    for (const r of ranks) { C.place(r.a, at(r, 0), G.y, dir); C.pose(r.a, -1, dir); }
    await $(Promise.all(ranks.map((r) => kdShow(C, r.a, 600))));
    const walk = async (from, to, ms) => {
      for (const r of ranks) C.pose(r.a, -1, dir);
      await $(Promise.all(ranks.map((r) => {
        const x = at(r, to);
        r.a.x = x;
        return C.move(r.a.el, [C.at(r.a, at(r, from), G.y), C.at(r.a, x, G.y)], ms);
      })));
    };
    const quick = P.hurry ? 0.65 : 1;
    kdFeathers(run, S, P, major);
    await walk(0, travel / 2, 3400 * quick);
    // the brass: the push
    const horn = ranks.find((r) => r.a.el.dataset.sfActor === "kd-horn") || ranks[ranks.length - 2];
    C.pose(major, 7, dir);
    for (const r of ranks) if (r.a !== block && r.a !== major) C.pose(r.a, 6, dir);
    C.cycle(block, 2, 2, P.hurry ? 440 : 640);
    const y = G.y;
    for (let i = 0; i < 3; i++) {
      kdRise(run, S.note, horn.a.x + dir * 12, y - 40, { dx: dir * 8, up: 26, ms: 1400 });
      kdFeathers(run, S, P, block);
      await $(C.move(block.el, [C.at(block, block.x, y), C.at(block, block.x + dir * 7, y), C.at(block, block.x - dir * 2, y), C.at(block, block.x, y)], 1100 * quick, "ease-in-out"));
    }
    await walk(travel / 2, travel, 3400 * quick);
    for (const r of ranks) C.pose(r.a, 6, dir);
    C.pose(major, 7, dir);
    await $(C.wait(700));
    await $(Promise.all(ranks.map((r) => kdHide(C, r.a))));
  });
}
// The town hall: sleeves and hands on the balcony, wrapped herrings fly down
// to the hands raised below; one reveller catches one and holds it up.
async function kdHerringScene(run, S, st, look, P) {
  const card = kdCard(run, st, 260);
  const wide = !card || card.width >= 260, n = wide ? 6 : 4, w = wide ? 252 : 212;
  const box = card && (await kdStage(run, st, card, `hall${w}`, w, 68, (b) => {
    b.el.innerHTML = frameHtml(sprites().hall, 0, 0, b.h - sprites().hall.h + 2, {}) + frameHtml(sprites().hands, 0, 0, b.h - sprites().hands.h + 2, { cls: "kd-hands" });
    run.loop(b.el.querySelector(".kd-hands img"), sprites().hands.w, 900, 2);
  }));
  await kdScene(run, card, 260, async (C, $, G) => {
    const left = box ? box.x : G.x0, make = kdActors(run, S, C, look, P);
    const crowd = make(`reach${n}`, "kd-crowd", { n: 2, glow: 110, mouth: false });
    C.place(crowd, left + 72 + crowd.w / 2, G.y, 1);
    C.cycle(crowd, 0, 2, 620);
    await $(kdShow(C, crowd));
    const catcher = make.rev(1, "kd-catcher");
    const cx = Math.min(G.x1 - 14, box ? left + w - 16 : crowd.x + crowd.w / 2 + 20);
    C.place(catcher, Math.min(G.x1 - 14, cx + 30), G.y, -1);
    await $(Promise.all([kdShow(C, catcher), C.walk(catcher, G.c, cx)]));
    C.pose(catcher, 9, -1);
    const from = { x: left + 36, y: G.y - 34 };
    for (let i = 0; i < P.herrings; i++) {
      const tx = crowd.x + (((i * 37) % 100) / 100 - 0.5) * (crowd.w - 24);
      await $(C.toss(S.herring, 0, from, { x: tx, y: G.y - 38 }, 24, P.hurry ? 700 : 950, { spin: (i % 2 ? -1 : 1) * 35 }));
      await $(C.wait(P.hurry ? 150 : 350));
    }
    await $(C.toss(S.herring, 0, from, { x: catcher.x, y: G.y - 40 }, 26, 1100, { spin: -30 }));
    const fish = run.wear(catcher.el, S.herring, 2, -10, "herring");
    await $(C.move(catcher.el, [C.at(catcher, cx, G.y), C.at(catcher, cx, G.y - 8), C.at(catcher, cx, G.y)], 500));
    kdFeathers(run, S, P, catcher);
    await $(C.wait(1800));
    await $(Promise.all([kdHide(C, crowd), kdHide(C, catcher)]));
    fish.remove();
  });
}
// The rigodon: the crowd turns round the bandstand, behind it and in front
// of it; then hand in hand, kneeling, arms up, and on their feet again.
function kdRound(run, S, b, P) {
  const k = S.kiosk, mid = b.w / 2, floor = b.h + 2;
  const posts = frameHtml(k, 0, mid - k.w / 2, floor - k.h, { cls: "kd-kiosk" });
  const lamps = b.data.lamps ? steadyGlowHtml(30, mid - 26, floor - 52) + steadyGlowHtml(30, mid + 26, floor - 52) : "";
  if (b.data.stage === "song") {
    b.el.innerHTML = posts + lamps;
    return;
  }
  const W = KD_WHO.length;
  const ring = [[84, 9, 15, 0], [56, 5, 11, 0.5]].flatMap(([rx, ry, count, turn], r) =>
    Array.from({ length: count }, (_, i) => ({ rx, ry, t: (i + turn) / count, who: (i * 3 + r) % W, r })));
  const rx = (m) => Math.min(m.rx, mid - 16);
  const one = (m, side) => {
    const sp = S[`rev${m.who}`];
    return `<div class="kd-d" data-side="${side}" style="position:absolute;left:0;top:0;z-index:${side === "front" ? 3 + (1 - m.r) : m.r}">${frameHtml(sp, P.wind >= 2 ? 7 : 9 - (m.who % 2) * 3, 0, 0, {})}${P.wet && m.who % 3 === 0 ? imgHtml(S[`brolly${m.who % 5}`], 10, -26, {}) : ""}</div>`;
  };
  b.el.innerHTML = ring.map((m) => one(m, "back")).join("") + posts.replace('class="kd-kiosk"', 'class="kd-kiosk" data-k="1"') + lamps + ring.map((m) => one(m, "front")).join("");
  const kiosk = b.el.querySelector(".kd-kiosk");
  kiosk.style.zIndex = 2;
  run.loop(kiosk.querySelector("img"), k.w, 640, 2);
  const els = b.el.querySelectorAll(".kd-d");
  els.forEach((el, j) => {
    const m = ring[j % ring.length], front = el.dataset.side === "front", sp = S[`rev${m.who}`];
    const frames = Array.from({ length: 33 }, (_, i) => {
      const a = (m.t + i / 32) * Math.PI * 2, s = Math.sin(a);
      const x = mid + rx(m) * Math.cos(a) - sp.w / 2, y = floor - sp.h - m.ry + s * m.ry + (i % 2 ? -1 : 0);
      return { transform: `translate(${Math.round(x)}px,${Math.round(y)}px)`, opacity: (s >= 0) === front ? 1 : 0 };
    });
    run.fx(el, frames, { duration: P.hurry ? 8000 : 12000, iterations: Infinity });
  });
}
async function kdRigodonScene(run, S, st, look, P) {
  const card = kdCard(run, st, 210);
  const w = card ? Math.max(160, Math.min(210, card.width - 8)) : 210;
  const box = card && (await kdStage(run, st, card, `kiosk${w}${P.wet}${P.wind >= 2}${P.lamps}`, w, 68, (b) => kdRound(run, sprites(), b, P)));
  if (box) { st.d.data.lamps = P.lamps; setDecor(st.d, "stage", "turn"); DECOR.redraw(st.d); }
  await kdScene(run, card, 240, async (C, $, G) => {
    const mid = box ? box.x + w / 2 : (G.x0 + G.x1) / 2, make = kdActors(run, S, C, look, P);
    const late = make.rev(4);
    const side = G.x1 - mid > mid - G.x0 ? 1 : -1, end = side > 0 ? G.x1 - 14 : G.x0 + 14;
    const stop = side > 0 ? Math.min(end, mid + w / 2 - 6) : Math.max(end, mid - w / 2 + 6);
    C.place(late, end, G.y, -side);
    await $(Promise.all([kdShow(C, late), C.walk(late, G.c, stop, 30)]));
    C.pose(late, 9, -side);
    for (let i = 0; i < 8; i++) {
      if (P.steam) {
        for (const off of [-52, -8, 40]) kdRise(run, S.steam, mid + off + (i % 3) * 9, G.y - 30, { dx: (i % 2 ? 8 : -8), up: 40, ms: 2600, delay: (off + 52) * 5, op: 0.8 });
      }
      if (i % 3 === 0) kdRise(run, S.note, mid + (i - 3) * 6, G.y - 56, { up: 14, ms: 1300 });
      kdFeathers(run, S, P, late);
      await $(C.wait(1100));
    }
    // the last song
    const n = w >= 180 ? 6 : 4;
    const choir = make(`song${n}`, "kd-song", { n: 1, glow: 120, mouth: false });
    C.place(choir, mid, G.y, 1);
    C.pose(choir, 0, 1);
    if (box) setDecor(st.d, "stage", "song");
    await $(Promise.all([kdShow(C, choir, 600), kdHide(C, late)]));
    for (const [f, ms] of [[0, 1400], [1, 2200], [2, 2400], [3, 1800]]) {
      C.pose(choir, f, 1);
      await $(C.wait(ms));
    }
    await $(kdHide(C, choir));
    if (box) setDecor(st.d, "stage", "turn");
  });
}
// The ball: the windows lit, hats bobbing inside; revellers go in at the door.
async function kdBallScene(run, S, st, look, P) {
  const card = kdCard(run, st, 200);
  const box = card && (await kdStage(run, st, card, "ball", 84, 68, (b) => {
    const sp = sprites().ball;
    b.el.innerHTML = [14, 42, 70].map((x) => steadyGlowHtml(34, x, b.h - 26)).join("") + frameHtml(sp, 0, (b.w - sp.w) / 2, b.h - sp.h + 2, { cls: "kd-ball" });
    run.loop(b.el.querySelector(".kd-ball img"), sp.w, 1100, 2);
  }));
  await kdScene(run, card, 220, async (C, $, G) => {
    const door = box ? box.x + 42 : (G.x0 + G.x1) / 2, side = door - G.x0 > G.x1 - door ? 1 : -1;
    const start = side > 0 ? G.x0 + 14 : G.x1 - 14, make = kdActors(run, S, C, look, P);
    const guests = [0, 5, 2, 7].map((i) => make.rev(i, null, { speed: P.hurry ? 62 : 42 }));
    await $(Promise.all(guests.map(async (a, i) => {
      await $(C.wait(i * (P.hurry ? 900 : 1500)));
      C.place(a, start, G.y, side);
      kdShow(C, a);
      kdFeathers(run, S, P, a);
      await $(C.walk(a, G.c, door));
      C.pose(a, 6, side);
      return kdHide(C, a, 600);
    })));
    await $(C.wait(900));
  });
}
// The morning: they arrive from both sides and link arms; every other time
// two call like gulls first, and a gull answers.
async function kdGatherScene(run, S, st, look, P) {
  await kdDrop(st);
  const card = kdCard(run, st, 240);
  await kdScene(run, card, 260, async (C, $, G) => {
    const make = kdActors(run, S, C, look, P), mid = (G.x0 + G.x1) / 2;
    const who = [0, 1, 2].map((i) => make.rev([2, 1, 4][i], null, { speed: 55, always: i === 1 }));
    const from = [G.x0 + 14, G.x1 - 14, G.x0 + 14], to = [mid - 22, mid + 22, mid];
    await $(Promise.all([1, 0, 2].map(async (i, k) => {
      await $(C.wait(k * 700));
      C.place(who[i], i === 2 ? G.x0 + 14 : from[i], G.y, i === 1 ? -1 : 1);
      kdShow(C, who[i]);
      return C.walk(who[i], G.c, to[i]);
    })));
    if (P.call) {
      const gull = make("gull", "kd-gull", { n: 2, glow: 0, mouth: false });
      const gx = Math.min(G.x1 - 14, mid + 74);
      C.place(gull, gx, G.y, -1);
      await $(kdShow(C, gull));
      for (const [a, d] of [[who[0], -1], [who[1], 1]]) {
        C.pose(a, 8, d);
        const c = frameEl(S.call, 0, a.x + d * 16 - (d < 0 ? S.call.w : 0), a.y - 30, { flip: d < 0 });
        run.stage.appendChild(c);
        await $(C.wait(1100));
        c.remove();
        C.pose(a, 6, d);
      }
      C.pose(gull, 2, -1);
      const c = frameEl(S.call, 0, gx - 20, G.y - 24, { flip: true });
      run.stage.appendChild(c);
      await $(C.wait(1400));
      c.remove();
      C.pose(gull, 0, -1);
      await $(C.wait(500));
      await $(kdHide(C, gull));
    } else {
      for (const a of who) C.pose(a, 7, a.d);
      await $(C.wait(1400));
    }
    const row = make("link3", "kd-row", { n: 1, glow: 100, mouth: false });
    C.place(row, mid, G.y, 1);
    await $(Promise.all([...who.map((a) => kdHide(C, a)), kdShow(C, row)]));
    for (let i = 0; i < 4; i++) await $(C.move(row.el, [C.at(row, mid, G.y), C.at(row, mid + (i % 2 ? -5 : 5), G.y), C.at(row, mid, G.y)], 900));
    kdFeathers(run, S, P, row);
    await $(kdHide(C, row));
  });
}
// The lead day: old clothes out of the trunk, and the hat gets a feather, a
// flower and a soft toy; then the umbrella goes up.
async function kdDressScene(run, S, st, look, P) {
  const card = kdCard(run, st, 150);
  const box = card && (await kdStage(run, st, card, "trunk", 120, 40, (b) => {
    const sp = sprites().trunk;
    b.el.innerHTML = frameHtml(sp, 0, 4, b.h - sp.h + 2, {});
  }));
  await kdScene(run, card, 160, async (C, $, G) => {
    const tx = box ? box.x + 4 + S.trunk.w / 2 : G.x0 + 30, make = kdActors(run, S, C, look, P);
    const a = make("dresser", "kd-dresser", { n: 4, speed: 45 });
    const x = Math.min(G.x1 - 16, tx + 48);
    C.place(a, Math.min(G.x1 - 14, x + 34), G.y, -1);
    await $(Promise.all([kdShow(C, a), C.walk(a, G.c, x)]));
    for (let k = 0; k < 3; k++) {
      C.pose(a, 6 + k, -1);
      await $(C.wait(600));
      await $(C.toss(S.bits, k, { x: tx, y: G.y - 22 }, { x: a.x, y: a.y - 36 }, 18, 900, { spin: 300 }));
      C.pose(a, 7 + k, -1);
      await $(C.move(a.el, [C.at(a, x, G.y), C.at(a, x, G.y - 4), C.at(a, x, G.y)], 320));
      await $(C.wait(700));
    }
    C.pose(a, 10, -1);
    const um = run.wear(a.el, S.brolly1, 10, -26, "brolly");
    kdFeathers(run, S, P, a);
    await $(C.wait(2600));
    await $(kdHide(C, a));
    um.remove();
  });
}
// Before the day: the hat waits on its stand beside the shut trunk; a gull.
// The night after the band: a shut door, an umbrella propped, a gull.
async function kdQuietScene(run, S, st, look, P, waiting, dir) {
  const card = kdCard(run, st, 160);
  const w = waiting ? 96 : 64;
  const box = card && (await kdStage(run, st, card, waiting ? "stand" : "door", w, waiting ? 46 : 68, (b) => {
    const A = sprites();
    b.el.innerHTML = waiting ? frameHtml(A.trunk, 1, 4, b.h - A.trunk.h + 2, {}) + frameHtml(A.stand, 0, 62, b.h - A.stand.h + 2, {})
      : (b.data.lamps ? steadyGlowHtml(40, 22, 14) : "") + frameHtml(A.door, 0, (b.w - A.door.w) / 2, b.h - A.door.h + 2, {});
  }));
  if (box) setDecor(st.d, "lamps", P.lamps);
  await kdScene(run, card, 200, async (C, $, G) => {
    const make = kdActors(run, S, C, look, P);
    const gull = make("gull", "kd-gull", { n: 2, speed: P.hurry ? 40 : 24, cycle: 420, glow: 0, mouth: false });
    const clear = box ? [box.x, box.x + w] : [(G.x0 + G.x1) / 2, (G.x0 + G.x1) / 2];
    const side = clear[0] - G.x0 > G.x1 - clear[1] ? -1 : 1;
    const near = side > 0 ? Math.min(G.x1 - 14, clear[1] + 12) : Math.max(G.x0 + 14, clear[0] - 12);
    const far = side > 0 ? Math.min(G.x1 - 14, near + 90) : Math.max(G.x0 + 14, near - 90);
    C.place(gull, far, G.y, -side);
    await $(Promise.all([kdShow(C, gull), C.walk(gull, G.c, (far + near) / 2)]));
    C.pose(gull, 3, -side);
    await $(C.wait(1600));
    await $(C.walk(gull, G.c, near));
    C.pose(gull, dir > 0 ? 2 : 0, -side);
    await $(C.wait(2200));
    C.pose(gull, 0, side);
    await $(C.wait(900));
    await $(C.walk(gull, G.c, far));
    await $(kdHide(C, gull));
  });
}

async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), st = run.kd || (run.kd = { n: 0 });
  const P = plan(ctx, st.n++), dir = st.n % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  if (P.play === "march") return kdMarchScene(run, S, st, look, P, dir);
  if (P.play === "herrings") return kdHerringScene(run, S, st, look, P);
  if (P.play === "rigodon") return kdRigodonScene(run, S, st, look, P);
  if (P.play === "ball") return kdBallScene(run, S, st, look, P);
  if (P.play === "gather") return kdGatherScene(run, S, st, look, P);
  if (P.play === "dressing") return kdDressScene(run, S, st, look, P);
  return kdQuietScene(run, S, st, look, P, P.play === "waiting", dir);
}

defineSeason({
  id: "carnaval-de-dunkerque-fr",
  name: "Carnaval de Dunkerque",
  since: "0.3.4",
  aka: ["Les Trois Joyeuses", "Bande des Pêcheurs", "Visschersbende"],
  cultures: ["france"],
  region: ["Hauts-de-France"],
  date: DATE.westernEaster(-49, 3),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" }, // they gather on a card
    actor: { name: "kd-reveller", select: '[data-sf-actor="kd-reveller"]' },
  },
  internals: { ART, SCENES, plan, KD_WHO, kdBlock, sprites },
});
