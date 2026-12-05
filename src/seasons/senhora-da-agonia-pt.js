// senhora-da-agonia-pt: Romaria da Senhora d'Agonia, Viana do Castelo (20 Aug, Portugal, regional; lead-up 18 Aug: giants and big-heads dance to bass drums; 19 Aug, the eve: sacks of coloured salt carried in, the carpet laid along the card tops from the afternoon through the night, wind blowing it and rain running it; the day: the carpet finished before dawn, watched and mended all morning, the flower litter carried across it once in the afternoon and the carpet left scuffed, the decorated boats out to sea one after another, home by lamplight at dusk)
//
// The litter is one switch: with LITTER false the afternoon of the 20th
// opens on the boats and the carpet stays whole (SW: the same at run time, for tests).
const LITTER = true, SW = { litter: LITTER };

// ---- art
const SA_PAL = {
  ...PAL,
  Q: "#1f3a6e", q: "#3d78ad", z: "#8cc4ea", // navy, the sea
  p: "#f08bb0", m: "#c8437a", // paper flowers
  G: "#e8b923", h: "#ffe27a", // gold filigree, a lamp's pane
  c: "#f3e3c3", j: "#e98a7a", // papier-mache faces, painted cheeks
  E: "#c4e6bd", // the green salt scuffed pale
  x: "#8e949c", // grey: sieve, hoops, posts, the boom
  H: "#2f6fc0", I: "#ffffff", // a hull and its stripe
};
const WET_PAL = { ...SA_PAL, r: "#e58a8a", u: "#8fa9e0", y: "#f1e39a", e: "#9bd19b", n: "#e6ecf2" };
const GHOST_PAL = { ...SA_PAL, r: "#efc4c4", u: "#c9d4ee", y: "#f4eecb", e: "#cde6cd", n: "#eef1f4", g: "#e2e8ee" };
const SEA_NIGHT = { ...SA_PAL, q: "#1d3557", z: "#3c5f86", Q: "#142640", n: "#9fb4cc" };
const SEA_FOG = { ...SA_PAL, q: "#8fa6b8", z: "#c3d0da", Q: "#7b93a6", n: "#e4eaef" };
const HULLS = { boat: SA_PAL, boatRed: { ...SA_PAL, H: "#c0392b" }, boatGreen: { ...SA_PAL, H: "#2e7d4f" } };
// People: N hat or kerchief, M hair, P top, J skirt or trousers, W apron or waistcoat, L legs, Z shoes, K neckerchief.
const who = (o) => ({ ...SA_PAL, M: PAL.a, L: PAL.s, Z: PAL.k, K: o.P, W: o.P, ...o });
const PEOPLE_PAL = {
  maker: who({ N: PAL.u, P: PAL.n, J: SA_PAL.Q, W: PAL.w }),
  fisher: who({ N: PAL.k, M: PAL.b, P: SA_PAL.Q, J: PAL.a, L: PAL.a }),
  mordoma: who({ N: PAL.r, P: PAL.n, J: PAL.r, W: PAL.k, L: PAL.n }),
  drummer: who({ N: PAL.k, P: PAL.n, J: PAL.k, W: PAL.k, K: PAL.r }),
};

const shiftRows = (rows, by) => rows.map((r, y) => { const k = by(y); return k > 0 ? ".".repeat(k) + r.slice(0, r.length - k) : k < 0 ? r.slice(-k) + ".".repeat(-k) : r; });
const pick = (frames, list) => list.map((i) => frames[i]);

// A person, 13 × 19 (16 wide with a drum), facing right. Frames: 0-3 walk, 4 jump, 5 slip,
// 6 kneel with the sieve or sack, 7 the same shaken, 8 kneel lifting the stencil,
// 9 stand bowed, hands clasped, 10 wave, 11 a board held up, 12-13 walk bowed.
const POSE = [{ legs: [-1, 1] }, {}, { legs: [1, -1] }, {}, { legs: "tuck", arm: "up" }, { legs: [-3, 3], arm: "out" },
  { kneel: 1, arm: "low" }, { kneel: 1, arm: "low", sx: -1 }, { kneel: 1, arm: "lift" }, { bow: 1, arm: "clasp" }, { arm: "wave" }, { arm: "hold" },
  { bow: 1, arm: "clasp", legs: [-1, 1] }, { bow: 1, arm: "clasp", legs: [1, -1] }];
const F = { kneel: 6, shake: 7, lift: 8, bow: 9, wave: 10, hold: 11 };
function figure(o, p, w = 13) {
  const g = grid(w, 19), [P, H] = pen(g), k = p.kneel ? 5 : 0, hy = k + (p.bow ? 1 : 0), hx = p.bow ? 1 : 0;
  const bare = o.bare && (p.arm === "clasp" || p.arm === "wave"), t0 = 6 + k, t1 = p.kneel ? 15 : 12, s = t0 + 1;
  for (let y = t0; y <= t1; y++) H(4, 8, y, "P");
  if (o.vest) { for (let y = s; y <= t1; y++) { P(4, y, "W"); P(8, y, "W"); } H(5, 7, t0, "K"); }
  if (o.gold) { H(5, 7, s, "G"); P(6, s, "h"); H(5, 7, s + 1, "G"); P(5, s + 2, "G"); P(7, s + 2, "G"); H(5, 7, s + 3, "G"); P(6, s + 4, "G"); }
  const X = (v) => v + hx;
  if (bare) { H(X(4), X(8), hy, "M"); H(X(4), X(8), hy + 1, "M"); } else if (o.scarf) { H(X(4), X(8), hy, "N"); H(X(3), X(8), hy + 1, "N"); } else { H(X(4), X(8), hy, "N"); H(X(4), X(10), hy + 1, "N"); }
  for (let y = hy + 2; y <= hy + 4; y++) { H(X(5), X(8), y, "s"); P(X(4), y, o.scarf ? "N" : "M"); }
  P(X(7), hy + 3, "k");
  H(X(6), X(7), hy + 5, o.scarf ? "N" : "s");
  if (p.kneel) {
    if (o.skirt) { for (let y = 16; y <= 18; y++) H(3, 10, y, "J"); H(7, 10, 16, "W"); }
    else { H(5, 10, 16, "J"); H(8, 10, 17, "J"); H(3, 10, 18, "J"); }
    H(1, 2, 18, "Z");
  } else if (p.legs === "tuck") {
    if (o.skirt) { for (let y = 13; y <= 15; y++) H(3, 9, y, "J"); H(3, 4, 16, "Z"); H(8, 9, 16, "Z"); }
    else { H(4, 8, 13, "J"); H(3, 4, 14, "J"); H(8, 9, 14, "J"); H(2, 4, 15, "Z"); H(8, 10, 15, "Z"); }
  } else {
    const [a, b] = p.legs || [0, 0];
    if (o.skirt) {
      H(4, 8, 13, "J"); for (let y = 14; y <= 16; y++) H(3, 9, y, y === 14 && o.band ? "k" : "J");
      for (let y = 13; y <= 16; y++) H(6, 8, y, "W");
      if (o.dots) { P(7, 14, "y"); P(6, 15, "u"); P(8, 16, "e"); }
      P(5 + Math.sign(a), 17, "L"); P(7 + Math.sign(b), 17, "L"); H(4 + Math.sign(a), 5 + Math.sign(a), 18, "Z"); H(7 + Math.sign(b), 8 + Math.sign(b), 18, "Z");
    } else {
      H(4, 8, 13, "J");
      for (let y = 14; y <= 17; y++) { const t = (y - 13) / 4; H(4 + Math.round(a * t), 5 + Math.round(a * t), y, "J"); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, "J"); }
      H(3 + a, 5 + a, 18, "Z"); H(7 + b, 9 + b, 18, "Z");
    }
  }
  const sx = p.sx || 0;
  switch (p.arm) {
    case "wave": P(9, s, "P"); for (let y = s - 1; y >= s - 4; y--) P(10, y, "s"); P(10, s - 5, o.bare ? "N" : "n"); P(11, s - 5, o.bare ? "N" : "n"); break;
    case "up": P(9, s, "P"); P(10, s - 1, "s"); P(10, s - 2, "s"); P(3, s, "P"); P(2, s - 1, "s"); P(2, s - 2, "s"); break;
    case "out": H(9, 11, s + 1, "s"); H(1, 3, s + 1, "s"); break;
    case "clasp": P(9, s, "P"); P(9, s + 1, "P"); H(9, 10, s + 2, "s"); if (o.bare) H(9, 10, s + 1, "N"); break;
    case "low":
      P(9, s, "P"); P(10 + sx, s + 1, "s");
      if (o.tool === "sack") { for (let y = s + 2; y <= s + 4; y++) H(10 + sx, 12 + sx, y, y === s + 2 ? "b" : "l"); P(12 + sx, s + 5, "w"); }
      else { P(10 + sx, s + 2, "x"); P(12 + sx, s + 2, "x"); H(10 + sx, 12 + sx, s + 3, "x"); P(11 + sx, s + 2, "n"); }
      break;
    case "lift": case "hold": {
      const top = p.arm === "lift" ? hy - 1 : 0;
      for (let y = s - 1; y > top; y--) { P(10, y, "s"); P(2, y, "s"); }
      P(9, s, "P"); P(3, s, "P"); H(0, 12, top, "l"); if (p.arm === "lift") { P(4, top, "b"); P(8, top, "b"); }
      break;
    }
    case "none": break;
    default: for (let y = s; y <= s + 2; y++) P(9, y, "P"); P(9, s + 3, "s");
  }
  if (o.drum) o.drum(P, H, p);
  return out(g);
}
const eyeRow = (i) => (i >= 6 && i <= 8 ? null : POSE[i].bow ? 4 : 3);
const shadesAt = (f, i) => { const y = eyeRow(i); return y == null ? null : POSE[i].bow ? [y, 7, 9] : [y, 6, 8]; };
const MAKER = POSE.map((p) => figure({ scarf: 1, skirt: 1 }, p));
const FISHER = POSE.map((p) => figure({ bare: 1, tool: "sack" }, p));
const MORDOMA = POSE.map((p) => figure({ scarf: 1, skirt: 1, band: 1, dots: 1, gold: 1 }, p));
// The drummer: walk 0-3 (the mallet strikes on 1 and 3), 4 jump, 5 slip, 6 strike, 7 mallet up, 8-9 walk with the mallet down.
const DRUM_POSE = [[0, "up"], [1, "hit"], [2, "up"], [3, "hit"], [4, "up"], [5, "up"], [9, "hit", {}], [9, "up", {}], [0, "down"], [2, "down"]];
function drumOn(m) {
  return (P, H) => {
    H(9, 14, 7, "x"); H(9, 14, 16, "x");
    for (let y = 8; y <= 15; y++) { P(9, y, "r"); P(14, y, "r"); H(10, 13, y, "w"); }
    [10, 11, 12, 13, 12, 11, 10].forEach((x, i) => P(x, 9 + i, "b"));
    if (m === "up") { P(9, 7, "P"); P(10, 6, "s"); P(11, 5, "s"); P(12, 4, "b"); P(13, 3, "b"); H(14, 15, 2, "n"); }
    else if (m === "hit") { P(9, 7, "P"); H(10, 11, 6, "s"); P(12, 6, "b"); P(13, 7, "b"); P(14, 8, "b"); P(15, 8, "n"); P(15, 9, "n"); }
    else { P(15, 11, "b"); P(15, 12, "b"); P(15, 13, "n"); }
  };
}
const DRUMMER = DRUM_POSE.map(([i, m, o]) => figure({ vest: 1, drum: drumOn(m) }, { ...POSE[i], ...(o || {}), arm: "none", bow: 0 }, 16));
const drumEye = () => [3, 6, 8];

// The big-head, 12 × 16: 0-3 skip, 4 jump, 5 slip, 6 arms up, 7 leaning to peer, 8-9 the bearer with the head under his arm.
const CAB_POSE = [{ legs: [-1, 1], oy: 1 }, { oy: 0 }, { legs: [1, -1], oy: 1 }, { oy: 0 }, { legs: "tuck", arms: "up", oy: 1 }, { legs: [-2, 2], arms: "out", oy: 1 },
  { arms: "up", oy: 1 }, { lean: 1, oy: 1 }, { bearer: 1, legs: [-1, 1], oy: 1 }, { bearer: 1, legs: [1, -1], oy: 1 }];
function cabecudo(p) {
  const g = grid(12, 16), [P, H] = pen(g), o = p.oy, l = p.lean || 0;
  for (let y = 8; y <= 10; y++) for (let x = 4; x <= 7; x++) P(x, y + o, (x + y) % 2 ? "r" : "n");
  H(4, 7, 11 + o, "k");
  if (p.legs === "tuck") { H(3, 4, 12 + o, "s"); H(7, 8, 12 + o, "s"); H(2, 4, 13 + o, "k"); H(7, 9, 13 + o, "k"); }
  else { const [a, b] = p.legs || [0, 0]; P(4 + a, 12 + o, "s"); P(4 + a, 13 + o, "s"); P(7 + b, 12 + o, "s"); P(7 + b, 13 + o, "s"); H(3 + a, 4 + a, 14 + o, "k"); H(7 + b, 8 + b, 14 + o, "k"); }
  if (p.arms === "up") { for (let y = 4; y <= 8; y++) { P(0, y + o, "s"); P(11, y + o, "s"); } P(3, 8 + o, "r"); P(8, 8 + o, "r"); }
  else if (p.arms === "out") { H(1, 3, 9 + o, "s"); H(8, 10, 9 + o, "s"); }
  else { P(3, 9 + o, "s"); P(8, 9 + o, "s"); }
  if (p.bearer) {
    H(4, 7, 4 + o, "k"); for (let y = 5; y <= 7; y++) H(4, 7, y + o, "s"); P(4, 5 + o, "k"); P(6, 6 + o, "k");
    H(8, 10, 8 + o, "u"); for (let y = 9; y <= 11; y++) H(7, 11, y + o, "c"); P(8, 10 + o, "k"); P(10, 10 + o, "k"); P(9, 9 + o, "c"); H(8, 10, 12 + o, "c");
    return out(g);
  }
  const Y = o + l, X = l;
  H(3 + X, 8 + X, Y, "u"); H(2 + X, 11 + X, 1 + Y, "u");
  for (let y = 2; y <= 7; y++) H((y === 7 ? 2 : 1) + X, (y === 7 ? 9 : 10) + X, y + Y, "c");
  P(6 + X, 4 + Y, "k"); P(9 + X, 4 + Y, "k"); P(5 + X, 5 + Y, "j"); P(10 + X, 5 + Y, "j"); H(7 + X, 9 + X, 6 + Y, "k");
  return out(g);
}
const CAB = CAB_POSE.map(cabecudo);

// The giants, 15 × 28: 0-3 walk, 4 jump, 5 slip, 6 bow, 7 three-quarter turn, 8 back, 9 at rest (nobody inside).
function giant(i, she) {
  const g = grid(15, 28), [P, H] = pen(g), R = she ? "u" : "e", rest = i === 9, swing = [-1, 0, 1, 0][i] || 0;
  for (let y = 11; y <= (rest ? 27 : 25); y++) { const w = Math.min(6, 3 + Math.floor((y - 11) / 4)), d = y === 25 && !rest ? swing : 0; H(7 - w + d - (i === 4 && y === 25 ? 1 : 0), 7 + w + d + (i === 4 && y === 25 ? 1 : 0), y, R); }
  if (she) { for (let y = 11; y <= 13; y++) H(4, 10, y, "n"); } else { H(5, 9, 11, "n"); H(4, 10, 16, "y"); }
  H(6, 7, 14, "k"); P(2, 18, "c"); P(12, 18, "c");
  if (i === 4) { H(4, 5, 26, "k"); H(9, 10, 26, "k"); }
  else if (!rest) { const [a, b] = [[-1, 1], [0, 0], [1, -1], [0, 0]][i] || [0, 0]; H(5 + a, 6 + a, 26, "k"); H(8 + b, 9 + b, 26, "k"); H(4 + a, 6 + a, 27, "k"); H(8 + b, 10 + b, 27, "k"); }
  const hx = i === 6 ? 2 : 0, hy = i === 6 ? 2 : 0, X = (v) => v + hx, Y = (v) => v + hy, C = she ? "y" : "b";
  for (let y = 3; y <= 9; y++) H(X(y === 9 ? 4 : 3), X(y === 9 ? 10 : 11), Y(y), i === 8 ? (she ? "y" : "a") : "c");
  if (she) { H(X(5), X(9), Y(0), C); H(X(4), X(10), Y(1), C); H(X(3), X(11), Y(2), C); for (let y = 3; y <= 8; y++) { P(X(2), Y(y), C); P(X(12), Y(y), C); } P(X(7), Y(10), C); }
  else { H(X(5), X(9), Y(0), C); H(X(4), X(10), Y(1), C); H(X(2), X(12), Y(2), "a"); }
  if (i !== 8) {
    const t = i === 7 ? -1 : 0, E = [5 + t, 9 + t * 2];
    if (!she) E.forEach((x) => P(X(x), Y(4), "k"));
    E.forEach((x) => P(X(x), Y(5), "k")); P(X(4 + t), Y(7), "j"); P(X(10 + t * 2), Y(7), "j");
    H(X(6 + t), X(8 + t), Y(8), "k");
  }
  const rows = out(g);
  return i === 5 || rest ? shiftRows(rows, (y) => (y < 10 ? 2 : y < 19 ? 1 : 0)) : rows;
}
const GIANT = [...Array(10).keys()].map((i) => giant(i, 0)), GIANT_SHE = [...Array(10).keys()].map((i) => giant(i, 1));
const REST = [3, 1, 2].map((k) => { let r = blank(30, 28); if (k & 1) r = stamp(r, GIANT[9], 0, 0); if (k & 2) r = stamp(r, mirror(GIANT_SHE[9]), 14, 0); return r; });

// The litter, 30 × 26, facing right: two bearers under the poles, a mound of flowers, the small pale figure in it.
// Rows 0-13 are the same in all four frames: only the legs move.
function litterFrames() {
  const top = (() => {
    const g = grid(30, 26), [P, H] = pen(g), FL = "pmnypemnpye";
    [".n.", "ngn", "ngn", "nvn"].forEach((r, y) => [...r].forEach((ch, k) => ch !== "." && P(14 + k, 2 + y, ch)));
    [[13, 16], [12, 17], [11, 18], [10, 19], [9, 20]].forEach(([a, b], k) => { for (let x = a; x <= b; x++) if (!(k === 0 && x >= 14 && x <= 16)) P(x, 5 + k, FL[(x * 7 + k * 3) % FL.length]); });
    H(14, 16, 6, "v"); P(13, 6, "m"); P(17, 6, "n");
    H(9, 20, 10, "l"); H(9, 20, 11, "l");
    for (const b of [1, 22]) { H(b + 1, b + 4, 7, "b"); for (let y = 8; y <= 10; y++) { H(b + 1, b + 5, y, "s"); P(b + 1, y, "b"); } P(b + 4, 9, "k"); H(b + 2, b + 3, 11, "s"); for (let y = 12; y <= 18; y++) H(b, b + 5, y, "Q"); }
    H(0, 29, 12, "b"); H(9, 20, 12, "n"); for (let x = 9; x <= 20; x += 2) P(x, 13, "n");
    return out(g);
  })();
  return [[-1, 1], [0, 0], [1, -1], [0, 0]].map(([a, b]) => {
    const g = grid(30, 26), [P, H] = pen(g);
    for (const x0 of [1, 22]) for (let y = 19; y <= 24; y++) { const t = (y - 18) / 6; H(x0 + 1 + Math.round(a * t) - 1, x0 + 1 + Math.round(a * t) - 1, y, "a"); H(x0 + 1 + Math.round(a * t), x0 + 2 + Math.round(a * t), y, "k"); H(x0 + 3 + Math.round(b * t), x0 + 4 + Math.round(b * t), y, "k"); }
    for (const x0 of [1, 22]) { H(x0 + a, x0 + 2 + a, 25, "k"); H(x0 + 3 + b, x0 + 5 + b, 25, "k"); }
    return stamp(out(g), top, 0, 0);
  });
}

const SALT = ["u", "r", "y", "e", "n"];
const SACK = SALT.map((C) => [`.${C}${C}${C}${C}.`, `l${C}${C}${C}${C}l`, ".lbbl.", "llllbl", "llllbl", "llllbl", ".llll."]);
const STACK = [0, 1, 2, 3, 4, 5].map((n) => { let r = blank(18, 14); [[0, 7], [6, 7], [12, 7], [3, 0], [9, 0]].slice(0, n).forEach(([x, y], k) => { r = stamp(r, SACK[k], x, y); }); return r; });
const BOOM = ["..x..", "...x.", "k..x.", ".k..x", ".k..x", ".k..x", "k..x.", "...x.", "..x.."];
const HANDLAMP = [".k..", "kkk.", "khk.", "khk.", "kkk."];
const LAMP = ["x", "h"].map((pane) => [".kkk.", "kxxxk", `kx${pane}xk`, `kx${pane}xk`, ".kkk.", "..x..", "..x..", "..x..", "..x..", "..x..", "..x..", "..x..", ".xxx.", "xxxxx"]);

// The salt carpet, a 16 × 9 tile: 0 the stencil's outline, 1 the white base, 2 anchor, 3 boat, 4 flower,
// 5-7 the motifs scuffed by boots (two pale smears, grains on the border), 8-10 the motifs blown (the right third scattered).
const MOTIF = [2, 4, 3, 4];
const smear = (x0, y0) => [0, 1, 2, 3, 4, 5].flatMap((k) => [[x0 + (k >> 1), y0 + k], [x0 + 1 + (k >> 1), y0 + k]]);
const SCUFF = [...smear(3, 1), ...smear(10, 2), [1, 0], [8, 8], [14, 0]], PALE = { u: "g", y: "h", e: "E" };
function tile(k) {
  const g = grid(16, 9), [P, H] = pen(g);
  if (k === 0) { H(0, 15, 0, "l"); H(0, 15, 8, "l"); for (let y = 1; y < 8; y++) { P(0, y, "l"); P(15, y, "l"); } return out(g); }
  H(0, 15, 0, "Q"); H(0, 15, 8, "Q");
  for (let x = 0; x < 16; x++) { P(x, 1, x % 2 ? "n" : "r"); P(x, 7, x % 2 ? "n" : "r"); }
  for (let y = 2; y <= 6; y++) H(0, 15, y, [0, "n", "u", "y", "e"][k]);
  if (k === 1) { P(3, 3, "g"); P(9, 5, "g"); P(13, 2, "g"); }
  if (k === 2) ["..nnn..", "..n.n..", "...n...", "n..n..n", ".nnnnn."].forEach((r, y) => [...r].forEach((ch, x) => ch === "n" && P(4 + x, 2 + y, "n")));
  if (k === 3) { P(8, 2, "n"); H(7, 8, 3, "n"); P(8, 4, "a"); H(4, 11, 4, "r"); H(5, 10, 5, "r"); H(1, 14, 6, "u"); H(5, 10, 6, "r"); }
  if (k === 4) { P(7, 3, "r"); P(6, 4, "r"); P(8, 4, "r"); P(7, 5, "r"); P(7, 4, "y"); P(7, 6, "Q"); for (const [x, y] of [[2, 2], [13, 2], [2, 6], [13, 6]]) P(x, y, "n"); }
  return out(g);
}
const CARPET = (() => {
  const base = [0, 1, 2, 3, 4].map(tile);
  const scuff = [2, 3, 4].map((k) => base[k].map((r, y) => [...r].map((ch, x) => (SCUFF.some(([a, b]) => a === x && b === y) ? PALE[base[k][4][0]] : ch)).join("")));
  const blown = [2, 3, 4].map((k) => base[k].map((r, y) => [...r].map((ch, x) => (x >= 11 && (x * 3 + y * 5) % 4 ? "." : ch)).join("")));
  return [...base, ...scuff, ...blown];
})();
const CARPET_SNOW = CARPET.map((f, k) => (k ? f.map((r, y) => [...r].map((ch, x) => (ch !== "." && y >= 2 && y <= 6 && (x * 7 + y * 13 + x * y) % 11 === 0 ? "n" : ch)).join("")) : f));
const WAVES = ["..z.......zz....", ".zqz.....zqqz...", "zqqqz...zqqqqz.z", "qqqqqzzzqqqqqqzq", "qqzqqqqqqqqzqqqq", "qqqqqqqzqqqqqqqq", "QqqqqQqqqqQqqqqQ", "QQQQQQQQQQQQQQQQ"];

// A boat, 22 × 17, bow to the right: 0-1 pennants in a breeze, bobbing; 2-3 the same with an arch of paper flowers; 4 limp; 5 limp with the arch.
const PENNANTS = "yunryuney";
function boat(k) {
  const g = grid(22, 17), [P, H] = pen(g), limp = k >= 4, arch = k === 2 || k === 3 || k === 5, dy = k === 1 || k === 3 ? 1 : 0;
  for (let y = 2; y <= 10; y++) P(11, y + dy, "a");
  const sag = (i, n) => (limp ? Math.round(2 * Math.sin((Math.PI * i) / n)) : 0);
  for (const [x1, y1] of [[21, 9], [0, 9]]) { const n = Math.max(Math.abs(x1 - 11), Math.abs(y1 - 2)); for (let i = 0; i <= n; i++) P(Math.round(11 + ((x1 - 11) * i) / n), Math.round(2 + ((y1 - 2) * i) / n) + dy + sag(i, n), PENNANTS[i % PENNANTS.length]); }
  if (arch) for (let i = 0; i <= 20; i++) { const t = (Math.PI * i) / 20; P(Math.round(11 - 5 * Math.cos(t)), Math.round(9 - 6 * Math.sin(t)) + dy, i % 2 ? "p" : "n"); }
  H(1, 3, 7 + dy, "k"); H(1, 3, 8 + dy, "s"); P(3, 8 + dy, "k"); H(0, 4, 9 + dy, "Q");
  H(19, 21, 10 + dy, "H"); P(21, 9 + dy, "H");
  H(0, 21, 11 + dy, "H"); H(1, 20, 12 + dy, "I"); H(2, 19, 13 + dy, "H"); H(3, 18, 14 + dy, "H"); H(5, 16, 15 + dy, "H");
  for (let x = 5; x <= 17; x += 3) P(x, 10 + dy, x % 2 ? "p" : "n");
  return out(g);
}
const BOATS = [0, 1, 2, 3, 4, 5].map(boat);

const art = (frames, pal = SA_PAL, o = {}) => ({ frames, pal, ...o }), over = (frames) => ({ frames, pal: SA_PAL, ring: false });
const BODIES = { maker: MAKER, fisher: FISHER, mordoma: MORDOMA, drummer: DRUMMER, cabecudo: CAB, giant: GIANT, giantShe: GIANT_SHE,
  fisherBow: pick(FISHER, [12, 13, 12, 13, 9, 9]), drummerHome: pick(DRUMMER, [8, 9, 8, 9, 4, 5]), bearer: pick(CAB, [8, 9, 8, 9, 4, 5]) };
const SHADES = { maker: shadesAt, fisher: shadesAt, drummer: drumEye, drummerHome: drumEye };
function makeArt(litter) {
  const A = {};
  for (const [k, fr] of Object.entries(BODIES)) {
    A[k] = art(fr, PEOPLE_PAL[k.replace(/Bow|Home/, "")] || SA_PAL);
    A[`${k}Snow`] = over(snowTop(fr, { rel: true }));
    if (SHADES[k]) A[`${k}Shades`] = over(shadesOn(fr, k === "fisherBow" ? () => null : SHADES[k]));
  }
  Object.assign(A, {
    sack: art(SACK), stack: art(STACK), boom: art([BOOM], SA_PAL, { ring: false }), handLamp: art([HANDLAMP]), lamp: art(LAMP), rest: art(REST),
    carpet: art(CARPET, SA_PAL, { ring: false }), carpetWet: art(CARPET, WET_PAL, { ring: false }), carpetGhost: art(CARPET, GHOST_PAL, { ring: false }), carpetSnow: art(CARPET_SNOW, SA_PAL, { ring: false }),
    waves: art([WAVES], SA_PAL, { ring: false }), wavesNight: art([WAVES], SEA_NIGHT, { ring: false }), wavesFog: art([WAVES], SEA_FOG, { ring: false }),
    ...Object.fromEntries(Object.entries(HULLS).map(([k, pal]) => [k, art(BOATS, pal)])),
  });
  if (litter) A.litter = art(litterFrames());
  return A;
}
const ART = makeArt(LITTER);
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const PH = ["dawn", "morning", "afternoon", "dusk", "night"];
const cell = (ctx) => (ctx.phase === "night" && ctx.rising === true ? 0 : PH.indexOf(ctx.phase) + 1 || 3);
const dayOf = (ctx) => (ctx.part === "lead" ? (ctx.dayIndex >= 1 ? 1 : 0) : 2);
const TABLE = ["rest raise parade parade parade nightdrum", "rest sacks sacks stencil lay lay", "finish tidy watch cross home quiet"].map((r) => r.split(" "));
const EVE = [[0, 0], [0, 0], [0, 0], [0, 0.3], [0.3, 0.6], [0.6, 0.85]];
const WILD = (f) => f === "storm" || f === "exceptional";
const LOOK = { storm: "ghost", rain: "wet", snow: "snow" };
function plan(ctx, litter = SW.litter) {
  const d = dayOf(ctx), c = cell(ctx), f = ctx.family, wild = WILD(f);
  let scene = TABLE[d][c];
  const cross = !!litter && scene === "cross" && !wild;
  if (scene === "cross" && !cross) scene = "boats";
  const r = d === 1 ? EVE[c] : d === 2 ? (c === 0 ? [0.85, 1] : [1, 1]) : null, carpet = !!r && (d === 2 || c >= 3);
  const look = LOOK[f] || "dry", from = carpet ? r[0] : 0, to = carpet ? (wild ? r[0] : r[1]) : 0;
  return {
    scene, cross, carpet, look, from, to, wild,
    repair: carpet && windOf(ctx) === 2 && look === "dry",
    sail: d !== 2 ? null : c === 3 || c === 4 ? (wild ? "moored" : c === 3 ? "out" : "home") : c === 5 ? "moored" : null,
    lamps: c === 0 || c >= 4 || f === "fog",
    scuffed: !!litter && d === 2 && (c === 4 || c === 5),
    giants: d === 0 ? (c === 2 || c === 4 || c === 5 ? 1 : 2) : d === 2 && c === 4 ? 1 : 0,
    sacks: d === 1 ? (c === 1 ? 0 : c === 2 ? 2 : c >= 3 ? 5 : null) : d === 2 && c <= 1 ? 5 : null,
    rest: (d === 0 && c <= 1) || (d === 1 && c === 0),
  };
}
// The litter takes no looks.
const looksFor = (name, look) => (name === "litter" ? {} : look);

// ---- small helpers
const live = (d) => d && !d.dead;
const fade = (a, b) => [{ opacity: a }, { opacity: b }];
const TW = 32; // a carpet tile, px
// self-test: { name: "maker" }
const NAME = { giantShe: "giant", fisherBow: "fisher", drummerHome: "drummer", bearer: "cabecudo" };
const UMB = { maker: [12, -10], fisher: [4, -14], mordoma: [4, -14], drummer: [2, -14], drummerHome: [2, -14], cabecudo: [0, -16], bearer: [0, -16] };
const MOUTH = { maker: [8, 9], fisher: [8, 9], mordoma: [8, 9], drummer: [6, 9], drummerHome: [6, 9], fisherBow: [8, 11] };
function dress(X, kind) {
  return (el) => {
    const look = looksFor(kind, X.look);
    if (!look.acc && !look.glow && !look.sweat && !look.breath) return;
    LOOKS.dress(X.run, el, look, { umbrella: UMB[kind], strips: { snow: X.S[`${kind}Snow`], shades: X.S[`${kind}Shades`] }, glow: kind.startsWith("giant") ? 0 : 80, mouth: MOUTH[kind] });
  };
}
function actor(X, C, kind, o = {}) {
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  return C.actor(X.S[kind], NAME[kind] || kind, { speed: (o.speed || 52) * k, cycle: (o.cycle || 520) / k, dress: dress(X, kind) });
}
// The drum's beat: two grey arcs that drift away from the skin and fade.
function boom(X, a) {
  const p = actorAt(a.el), sp = X.S.boom;
  if (!p || !shown(a.el)) return;
  const el = frameEl(sp, 0, 0, 0), at = (dx, opacity) => ({ transform: `translate(${Math.round(p.x + p.d * dx - sp.w / 2)}px,${Math.round(p.top + 14)}px)${p.d < 0 ? " scaleX(-1)" : ""}`, opacity });
  X.run.stage.appendChild(el);
  X.run.fx(el, [at(16, 0.9), at(30, 0)], { duration: 700, easing: "ease-out", fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}
const holdLamp = (X, a) => { wearFrame(a.el, X.S.handLamp, 24, 14, "lamp"); X.run.glow(a.el.fl, 70, 28, 20); };

// ---- the cards: the carpet's, and the others
const MAXC = () => (innerWidth < 600 ? 2 : 3);
function chooseCards(X) {
  const { run, st } = X, own = ownCard(run);
  keepChoice(DECOR.forDecor(run.owner), st.cset || (st.cset = new Set()), MAXC(), (c) => c.el !== own && c.width >= 160);
}
const others = (X) => DECOR.forPass(X.run.owner).filter((c) => !(live(X.st.carpet) && X.st.cset.has(c.el)) && c.el !== ownCard(X.run));
const carpetCards = (X) => byTop(DECOR.forPass(X.run.owner), (c) => X.st.cset.has(c.el));
const tilesOn = (c) => Math.max(1, Math.ceil((c.width - 16) / TW));
// Each carpet card's first tile (.n: all the tiles), as measured now.
function offsets(X) {
  const m = new Map();
  m.n = 0;
  for (const c of byTop(keepChoice(DECOR.forDecor(X.run.owner), X.st.cset, MAXC(), () => false))) { m.set(c.el, m.n); m.n += tilesOn(c); }
  return m;
}
// After a resize the same share of the new tiles is laid.
function rescale(T, n) {
  if (!n || n === T.total) return;
  const k = n / T.total;
  T.laid = Math.round(T.laid * k); T.outline = Math.round(T.outline * k); T.total = n;
}
function carpetOn(X) {
  const { run, S, st, P } = X;
  if (live(st.carpet)) return st.carpet;
  const total = offsets(X).n;
  if (!total) return null;
  st.carpet = edgeStrip(run, "carpet", {
    h: 18, sink: 18, inset: 8, sprite: (box) => S[{ dry: "carpet", wet: "carpetWet", ghost: "carpetGhost", snow: "carpetSnow" }[box.data.look]],
    pick: (cards) => keepChoice(cards, st.cset, MAXC(), () => false),
    data: { look: P.look, total, laid: Math.round(P.from * total * 2), outline: Math.ceil(P.to * total), over: new Map(), scuff: new Set(), all: P.scuffed, op: 1 },
    drawn: (box, strip) => {
      const o = offsets(X), T = box.data;
      rescale(T, o.n);
      box.el.style.opacity = T.op;
      [...strip.children].forEach((t, i) => paintTile(X, t, (o.get(box.card.el) || 0) + i, T));
    },
  });
  return st.carpet;
}
function frameOf(T, g) {
  if (T.over.has(g)) return T.over.get(g);
  const s = T.laid - g * 2;
  if (s >= 2) return MOTIF[g % 4] + (T.all || T.scuff.has(g) ? 3 : 0);
  return s === 1 ? 1 : g < T.outline ? 0 : -1;
}
// A new tile fades in; a change of frame is plain.
function paintTile(X, t, g, T = X.st.carpet.data, fresh) {
  const f = frameOf(T, g), img = t.firstChild, was = t.dataset.f;
  t.style.opacity = f < 0 ? 0 : 1;
  t.dataset.f = f;
  if (f >= 0) img.style.transform = `translateX(${-f * TW}px)`;
  if (fresh && f >= 0 && (was == null || was < 0)) X.run.fx(t, fade(0, 1), { duration: 300 });
}
// fn(tile, index, box, its centre x) for every tile shown.
function eachTile(X, fn) {
  const d = X.st.carpet;
  if (!live(d)) return;
  const o = offsets(X);
  rescale(d.data, o.n);
  for (const box of d.boxes.values()) { const off = o.get(box.card.el), strip = box.el.firstChild; if (strip && off != null) [...strip.children].forEach((t, i) => fn(t, off + i, box, box.x + (i + 0.5) * TW)); }
}
function setTile(X, g, fn) { fn(X.st.carpet.data); eachTile(X, (t, k) => { if (k === g) paintTile(X, t, k, undefined, true); }); }
function tileAt(X, g) {
  let at = null;
  eachTile(X, (t, k, box, x) => { if (k === g) at = { el: box.card.el, x }; });
  const c = at && DECOR.forPass(X.run.owner).find((q) => q.el === at.el);
  return c ? { c, x: at.x, y: c.top } : null;
}
const COL = { 0: PAL.l, 1: "#f4f6f8", 2: PAL.u, 3: PAL.y, 4: PAL.e };
const colourOf = (g) => COL[MOTIF[g % 4]];

// ---- decorations: lamps, the sacks, the giants at rest
function lampsOn(X) {
  const { run, S, st } = X, c = carpetCards(X)[0] || byTop(others(X))[0];
  if (live(st.lamps) || !c) return;
  st.lamps = run.decorate({
    id: "lamps", zone: "top", h: S.lamp.h + 6, inset: 2, sink: 2, pick: (cards) => cards.filter((k) => k.el === c.el),
    draw: (box) => { box.el.innerHTML = [0, box.w - S.lamp.w].map((x) => glowHtml(70, x + S.lamp.w / 2, 13) + frameHtml(S.lamp, 1, x, 6)).join(""); },
  });
}
function spotOn(X, key, id, frac, frame) {
  const { run, S, st } = X, c = byTop(others(X)).find((k) => k.width >= 140 && !st.cset.has(k.el)), sp = S[id === "sacks" ? "stack" : "rest"];
  if (live(st[key]) || !c) return;
  st[key] = cardSpots(run, id, [{ el: c.el, frac, frame }], { h: sp.h, sprite: () => sp });
}
const spotOf = (d) => (live(d) ? d.data.spots[0] : null);

// ---- scenes
// The troupe beside the carpet (to dance, the giants lead). The stop near the end of a long
// leg, all behind it; on a short route the gap closes, then some stay out.
const len = (g) => Math.abs(g.x1 - g.x0);
async function troupe(X, o) {
  const { run, look, side } = X, legs = routeVia(run, { side, room: 60, pad: 12, cards: others(X), max: 4, score: (ls) => Math.max(...ls.slice(1).map(len)) });
  if (!legs && o.sea) return true;
  const G = o.giants || [], B = o.cab ? [o.home ? "bearer" : "cabecudo"] : [], D = Array(o.drums || 0).fill(o.home ? "drummerHome" : "drummer");
  const kinds = [...(o.stop === "dance" ? [...G, ...B, ...D] : [...D, ...G, ...B]), ...(o.mordoma ? ["mordoma"] : [])];
  let L = legs ? 1 : 0, gap = 34;
  if (legs) legs.forEach((g, i) => { if (i && len(g) > len(legs[L])) L = i; });
  const leg = legs ? legs[L] : edgeLeg(side), at = Math.max(0, len(leg) - 6), room = (legs ? legs.slice(0, L).reduce((n, g) => n + len(g), 0) : 0) + at;
  if (o.stop) {
    for (const k of ["mordoma", "giantShe", "drummer"]) if (room / (kinds.length - 1) < 22 && kinds.includes(k) && kinds.filter((q) => q[0] === k[0]).length > (k < "h" ? 1 : 0)) kinds.splice(kinds.lastIndexOf(k), 1);
    gap = Math.min(34, room / Math.max(1, kinds.length - 1));
  }
  return castPass(run, { side, legs }, async (C, legs) => {
    const M = kinds.map((kind) => ({ kind, a: actor(X, C, kind, { speed: o.slow ? 38 : 52 }) }));
    if (o.lamp) M.forEach((m, i) => (i === 1 || (o.home && i === M.length - 1)) && holdLamp(X, m.a));
    if (!o.home) M.filter((m) => m.kind === "drummer").forEach((m) => follow(run, m.a.el, () => m.moving && boom(X, m.a), 480));
    const stop = o.stop && { leg: L, x: leg.x0 + legDir(leg) * at, end: o.stop === "down", action: () => (o.stop === "down" || (o.stop === "wave" ? C.hold(M.map((m) => [m.a, 6]), 1400) : dance(X, C, M, leg))) };
    const stand = (m) => ({ drummer: 7, giant: 0, giantShe: 0, cabecudo: 0, mordoma: F.bow }[m.kind]);
    const ok = await groupPass(C, legs, M, { side, gap, stops: stop ? [stop] : [], stand, slip: look.slip && { frame: 5, who: (m) => !m.kind.startsWith("giant") } });
    if (ok && o.stop === "down") await setDown(X, C, M, leg);
  });
}
const onL = (a, L) => Math.abs(a.y - L.y) < 3;
async function beat(X, C, ds, n) {
  for (let i = 0; i < n; i++) {
    ds.forEach((m) => { C.pose(m.a, i % 2 ? 6 : 7); if (i % 2) boom(X, m.a); });
    if (!(await C.wait(420))) return false;
  }
  return true;
}
async function dance(X, C, M, leg) {
  const of = (k) => M.filter((m) => m.kind.startsWith(k)), gi = of("giant"), cab = of("cabecudo")[0], twice = Math.random() < 0.5;
  of("mordoma").forEach((m) => C.pose(m.a, F.bow));
  const turn = async () => {
    for (const m of gi) m.home = m.a.d;
    for (const [f, back] of [[0], [7], [8], [7, 1], [0, 1]]) { gi.forEach((m) => C.pose(m.a, f, back ? -m.home : m.home)); if (!(await C.wait(350))) return false; }
    gi.forEach((m, i) => C.pose(m.a, 6, gi.length > 1 ? (i ? -1 : 1) * Math.sign(gi[1].a.x - gi[0].a.x || 1) : m.home));
    if (!(await C.wait(800))) return false;
    gi.forEach((m) => C.pose(m.a, 0));
    return true;
  };
  const skip = async () => {
    if (!cab || !onL(cab.a, leg)) return true;
    const a = cab.a, x0 = a.x, far = gi.length ? onLeg(leg, Math.max(...gi.map((m) => m.a.x * legDir(leg))) * legDir(leg) + legDir(leg) * 30) : onLeg(leg, x0 + legDir(leg) * 60);
    for (let k = 0; k < (twice ? 2 : 1); k++) {
      if (!(await C.jump(a, a.x, a.y, 12, 4, 400)) || !(await C.walk(a, null, far)) || !(await C.jump(a, a.x, a.y, 12, 4, 400)) || !(await C.walk(a, null, x0))) return false;
    }
    C.pose(a, 0, legDir(leg));
    return true;
  };
  const r = await Promise.all([beat(X, C, of("drummer"), 14), turn(), skip()]);
  return r.every(Boolean);
}
// A giant set down for the night: the bearer steps out and stretches; it stays at rest.
async function setDown(X, C, M, leg) {
  const g = M.find((m) => m.kind.startsWith("giant")), rest = M.filter((m) => m !== g);
  if (!g) return;
  C.pose(g.a, 9);
  const f = actor(X, C, "fisher");
  C.place(f, g.a.x - legDir(leg) * 16, g.a.y, legDir(leg));
  C.pose(f, 1);
  f.el.style.opacity = 0;
  await Promise.all([...rest.map(async (m) => (!onL(m.a, leg) || (await C.walk(m.a, leg, leg.x1))) && C.exit(m.a, legDir(leg))),
    (async () => (await C.move(f.el, fade(0, 1), 600)) && (await C.hold([[f, F.wave]], 1000)) && (await C.walk(f, leg, leg.x1)) && C.exit(f, legDir(leg)))()]);
  const s = spotOf(X.st.rest), fr = g.kind === "giant" ? 1 : 2;
  if (s) { if (s.frame !== fr) spotFrame(X.st.rest, s, 0); }
  else if (leg.c) {
    const c = DECOR.forDecor(X.run.owner).find((k) => k.el === leg.c.el);
    if (c) X.st.rest = cardSpots(X.run, "rest", [{ el: c.el, frac: Math.min(1, Math.max(0, (g.a.x - c.left - 30) / Math.max(1, c.width - 72))), frame: fr }], { h: X.S.rest.h, sprite: () => X.S.rest });
  }
  C.move(g.a.el, fade(1, 0), 600);
  await C.wait(600);
}
// Dawn on the 18th: a giant is got up and tries his steps; a drummer gives four slow beats.
async function raise(X) {
  const { run, st, side } = X, s = spotOf(st.rest), c = s && others(X).find((k) => k.el === s.el);
  if (!c) return troupe(X, { drums: 1, giants: ["giant"], stop: "dance" });
  const L = cardLeg(c, side, 26), dr = others(X).find((k) => k !== c);
  return castPass(run, { side, legs: [L] }, async (C) => {
    const f = actor(X, C, "fisher"), g = actor(X, C, "giant", { speed: 30 }), d = dr && actor(X, C, "drummer");
    const gx = s.x0 + 15;
    await $(C.drop(f, L, L.x0, legDir(L)));
    await $(C.walk(f, L, onLeg(L, gx - legDir(L) * 14)));
    await $(C.move(f.el, fade(1, 0), 500));
    spotFrame(st.rest, s, 2);
    C.place(g, gx, L.y, 1);
    C.pose(g, 9);
    await $(C.wait(500));
    C.pose(g, 0);
    const back = g.x, to = onLeg(L, g.x + legDir(L) * 60);
    await $(C.walk(g, L, to)); await $(C.walk(g, L, back));
    C.pose(g, 6, 1);
    const beats = d ? (async () => { const k = cardLeg(dr, -side, 40); await $(C.drop(d, k, k.x0, legDir(k))); for (let i = 0; i < 4; i++) { C.pose(d, 6); boom(X, d); await $(C.wait(500)); C.pose(d, 7); await $(C.wait(500)); } return C.exit(d); })() : true;
    await Promise.all([C.wait(1400).then((ok) => ok && C.pose(g, 0)), beats]);
    C.pose(g, 9);
    if (await C.wait(800)) { spotFrame(st.rest, s, 0); g.el.style.opacity = 0; }
    await C.wait(1000);
  });
}

// The salt-carpet scenes: the makers kneel at the working edge.
async function work(X) {
  const { run, st, P, ctx, side } = X, T = st.carpet && st.carpet.data;
  if (!T) return strollers(X, ["maker", "fisher"]);
  const steps = T.total * 2, goal = Math.round(P.to * steps), units = P.wild ? 0 : P.scene === "lay" ? 4 : 3;
  const target = Math.min(goal, T.laid + units + (st.worked ? Math.round(0.12 * steps) : 0)), pre = Math.max(T.laid, target - units);
  st.worked = true;
  if (pre > T.laid) { T.laid = pre; eachTile(X, (t, g) => paintTile(X, t, g, T, true)); }
  if (P.look === "wet") drips(X);
  const g0 = Math.min(T.total - 1, Math.floor(T.laid / 2)), at = tileAt(X, g0);
  if (!at) return strollers(X, ["maker", "fisher"]);
  const L = cardLeg(at.c, -1, 20);
  return castPass(run, { side, legs: [L] }, async (C) => {
    const mk = actor(X, C, "maker"), fi = actor(X, C, "fisher");
    await $(C.drop(mk, L, L.x0, -1));
    const fin = C.wait(700).then((ok) => ok && C.drop(fi, L, L.x0, -1));
    const go = async (a, x) => { const t = tileAt(X, x); if (!t) return false; if (t.c.el !== L.c.el) return false; umb(a); return C.walk(a, L, onLeg(L, t.x - 9)); };
    if (P.repair) await repair(X, C, mk, L);
    if (P.wild) {
      await $(fin);
      const t = tileAt(X, Math.max(0, Math.floor(T.laid / 2) - 1));
      await Promise.all([C.walk(mk, L, onLeg(L, (t ? t.x : at.x) - 9)), C.walk(fi, L, onLeg(L, (t ? t.x : at.x) + 6))]);
      C.pose(fi, F.hold, -1); ctx.family === "storm" ? knee(C, mk) : C.pose(mk, F.bow, 1);
      await $(C.wait(7000));
    } else {
      await $(fin);
      const wind = P.repair && P.scene === "lay";
      let n = 0;
      while (T.laid < target) {
        const g = Math.floor(T.laid / 2), who = (n++ % 2 && !wind) ? fi : mk, other = who === mk ? fi : mk;
        if (!(await go(who, g))) break;
        umb(other);
        if (wind) { await $(C.walk(fi, L, onLeg(L, who.x + 22))); C.pose(fi, F.hold, -1); }
        else { await $(C.walk(other, L, onLeg(L, who.x + 30))); knee(C, other, -1); }
        await kneel(X, C, who, g);
        if (n % 2 === 0 && ctx.family !== "clear") { knee(C, mk, 1, F.bow); await $(C.wait(600)); }
      }
      if (T.laid >= steps) {
        knee(C, mk, 1, F.bow); knee(C, fi, 1, F.bow);
        await $(C.wait(1600));
      } else if (T.laid >= goal) {
        const g = Math.max(0, Math.floor(T.laid / 2) - 2);
        if (await go(mk, g)) { knee(C, mk); await $(C.hold([[mk, [F.kneel, F.shake]]], 1500, 300)); }
      }
      if (ctx.family === "snow") { knee(C, mk, 1, F.bow); await $(C.wait(900)); }
      await $(C.wait(600));
    }
    // back the way they came, over the end not laid yet
    [mk, fi].forEach((a) => umb(a));
    await Promise.all([mk, fi].map(async (a) => (await C.walk(a, L, L.x0)) && C.exit(a, 1)));
  });
}
// Kneeling (or f): the umbrella over the tile ahead, not over her.
const umb = (a, on) => { const u = a.el.querySelector('[data-look="umbrella"]'); if (u) u.style.translate = on ? "10px 10px" : ""; };
const knee = (C, a, d = 1, f = F.kneel) => { C.pose(a, f, d); umb(a, f >= F.kneel && f <= F.lift); };
// One unit of kneeling work: sieve or sack, the salt falls, the tile steps on; a motif: the stencil lifted.
async function kneel(X, C, a, g) {
  const t = tileAt(X, g);
  knee(C, a);
  await $(C.hold([[a, [F.kneel, F.shake]]], 1800, 300));
  if (t) puff(X.run, t.x, t.y + 4, { n: 4, spread: 10, colour: X.st.carpet.data.laid % 2 ? colourOf(g) : COL[1], dy: 6 });
  setTile(X, g, (T) => { T.laid++; });
  if (X.st.carpet.data.laid % 2 === 0) await $(C.hold([[a, F.lift]], 500));
  knee(C, a);
}
// The wind lifts a finished tile; she hurries and sieves it again.
async function repair(X, C, a, L) {
  const T = X.st.carpet.data, done = Math.floor(T.laid / 2);
  if (!done) return;
  const g = Math.floor(Math.random() * done), t = tileAt(X, g);
  if (!t || t.c.el !== L.c.el) return;
  setTile(X, g, (D) => D.over.set(g, MOTIF[g % 4] + 6));
  puff(X.run, t.x + 8, t.y + 8, { n: 6, spread: 12, colour: colourOf(g), dx: 40 });
  try {
    umb(a);
    a.speed *= 1.6;
    await $(C.walk(a, L, onLeg(L, t.x - 9)));
    a.speed /= 1.6;
    knee(C, a);
    await $(C.hold([[a, [F.kneel, F.shake]]], 1500, 300));
  } finally { setTile(X, g, (D) => D.over.delete(g)); }
}
// Rain: pale drips creep down the card under the carpet.
function drips(X) {
  for (let k = 0; k < 3; k++) {
    const T = X.st.carpet.data, g = Math.floor(Math.random() * Math.max(1, T.laid / 2)), t = tileAt(X, g);
    if (!t) continue;
    const p = document.createElement("div"), x = Math.round(t.x - 6 + k * 5), y = Math.round(t.y + 18);
    p.className = "pt";
    p.style.cssText = `width:2px;height:4px;background:${colourOf(g)}`;
    X.st.carpet.g.appendChild(p);
    X.run.fx(p, [{ transform: `translate(${x}px,${y}px)`, opacity: 0.8 }, { transform: `translate(${x}px,${y + 6}px)`, opacity: 0 }], { duration: 2400, delay: k * 500, fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  }
}
// The sacks carried in (dir 1) or away (dir -1), on the cards beside the carpet.
async function sacks(X, dir) {
  const { run, st, P, side, S } = X, s = spotOf(st.sacks), c = s && others(X).find((k) => k.el === s.el);
  const legs = c && routeVia(run, { side, room: 48, cards: others(X), start: c.el, max: 3 });
  return castPass(run, { side, legs }, async (C, legs) => {
    const M = ["fisher", "maker"].map((kind) => ({ kind, a: actor(X, C, kind) }));
    const carry = (m, k) => { m.sack = wearFrame(m.a.el, S.sack, 6, -2, "sack", k); };
    if (dir > 0) M.forEach((m, i) => (!s || s.frame + i < 5) && carry(m, (P.sacks + i + Math.floor(Math.random() * 2)) % 5));
    const k0 = legs ? legOnCard(legs, s.el) : -1;
    const act = async (m) => {
      const n = s.frame + dir;
      if (n < 0 || (dir > 0 && !m.sack)) return true;
      spotFrame(st.sacks, s, n);
      if (dir > 0) { m.sack.remove(); m.sack = null; } else carry(m, n);
      return true;
    };
    const stops = k0 >= 0 ? [{ leg: k0, x: onLeg(legs[k0], s.cx - legDir(legs[k0]) * 24), action: () => Promise.all(M.map(act)).then(() => C.wait(700)) }] : [];
    await groupPass(C, legs, M, { side, gap: 30, stops, stand: 1 });
  });
}
// The street waits, the women at the carpet's ends, nobody on it; the big-head looks from the
// end of the next card and is waved back.
async function watch(X) {
  const { run, st, P, side } = X, c = carpetCards(X)[0], box = c && live(st.carpet) && st.carpet.boxes.get(c.el);
  if (!box) return strollers(X, ["mordoma", "maker"]);
  const L = cardLeg(c, 1, 2), mid = (k) => (k.l + k.r) / 2, nb = byTop(others(X)).find((k) => k.width >= 100);
  return castPass(run, { side, legs: [L] }, async (C) => {
    const mk = actor(X, C, "maker"), mo = actor(X, C, "mordoma"), ends = [box.x - 4, box.x + box.w + 4];
    await $(C.drop(mk, L, onLeg(L, ends[0]), 1));
    await $(C.drop(mo, L, onLeg(L, ends[1]), -1));
    C.pose(mo, F.bow, -1); C.pose(mk, F.bow, 1);
    if (P.repair) { await repair(X, C, mk, L); await $(C.walk(mk, L, onLeg(L, ends[0]))); C.pose(mk, F.bow, 1); }
    if (nb) {
      const d = mid(nb) < mid(c) ? 1 : -1, N = cardLeg(nb, d, 12), cab = actor(X, C, "cabecudo", { speed: 70 });
      await $(C.drop(cab, N, N.x0, d));
      await $(C.walk(cab, N, N.x1));
      C.pose(cab, 7, d); await $(C.wait(900));
      await $(C.hold([[mk, [F.wave, F.bow]]], 1400, 350));
      C.pose(cab, 6, d); await $(C.wait(600));
      await $(C.jump(cab, cab.x, cab.y, 12, 4, 400));
      await $(C.walk(cab, N, N.x0));
      C.exit(cab, -d);
    }
    await $(C.wait(1500));
    await Promise.all([C.exit(mk, -1), C.exit(mo, 1)]);
  });
}
// The afternoon of the 20th, once a window: the flower litter carried slowly across the carpet.
async function cross(X) {
  const { run, st, S, side } = X, c = carpetCards(X).sort((a, b) => b.width - a.width)[0];
  st.crossed = true;
  const nb = c && byTop(others(X)).find((k) => k.width >= 120);
  return castPass(run, { side, legs: c ? [cardLeg(c, side, 14)] : null }, async (C, legs) => {
    const lit = C.actor(S.litter, "litter", { speed: 24, cycle: 900 }), fi = actor(X, C, "fisherBow", { speed: 24, cycle: 900 });
    if (!legs) { const ms = ((innerWidth + S.litter.w) / 24) * 1000; await Promise.all([C.stroll(lit, side, ms), C.wait(1800).then((ok) => ok && C.stroll(fi, side, ms))]); return; }
    const L = legs[0], d = legDir(L), women = [];
    if (nb) {
      const W = cardLeg(nb, 1, 30), mx = (W.x0 + W.x1) / 2;
      for (const [k, kind] of [[-14, "maker"], [14, "mordoma"]]) { const a = actor(X, C, kind); C.place(a, mx + k, W.y, d); C.pose(a, F.bow, d); a.el.style.opacity = 0; women.push(a); C.move(a.el, fade(0, 1), 900); }
    }
    await $(C.wait(1500));
    C.place(lit, onLeg(L, L.x0 + d * 34), L.y, d); C.pose(lit, 1, d); lit.el.style.opacity = 0;
    await $(C.move(lit.el, fade(0, 1), 900));
    C.place(fi, L.x0, L.y, d); C.pose(fi, 0, d); fi.el.style.opacity = 0;
    const T = st.carpet && st.carpet.data, todo = [];
    if (T) eachTile(X, (t, g, box, x) => box.card.el === c.el && todo.push([g, x]));
    follow(run, lit.el, (p) => {
      const heel = p.x - p.d * (p.w / 2 - 10);
      for (const [g, tx] of todo) {
        if (!T.scuff.has(g) && (heel - tx) * p.d > 0 && frameOf(T, g) >= 2 && frameOf(T, g) <= 4) {
          setTile(X, g, (D) => D.scuff.add(g));
          puff(run, tx, L.y + 6, { n: 2, spread: 6, colour: colourOf(g), dy: 4 });
        }
      }
    }, 100);
    const end = onLeg(L, L.x1 - d * 20);
    await $(Promise.all([C.walk(lit, L, end), C.move(fi.el, fade(0, 1), 900).then((ok) => ok && C.walk(fi, L, end - d * 34))]).then((r) => r.every(Boolean)));
    await $(Promise.all([C.move(lit.el, fade(1, 0), 900), C.wait(500).then((ok) => ok && C.move(fi.el, fade(1, 0), 900))]).then((r) => r.every(Boolean)));
    women.forEach((a, i) => C.pose(a, i ? 1 : F.wave, d));
    await $(C.wait(1800));
    women.forEach((a) => C.move(a.el, fade(1, 0), 900));
    await C.wait(1000);
  });
}
const strollers = (X, kinds) => castPass(X.run, { side: X.side, legs: routeVia(X.run, { side: X.side, room: 48, cards: others(X), max: 3 }) }, async (C, legs) =>
  groupPass(C, legs, kinds.map((kind) => ({ kind, a: actor(X, C, kind) })), { side: X.side, gap: 30, stand: 1 }));

// ---- the sea and the boats
function seaOn(X) {
  const { run, S, ctx } = X, dark = ctx.phase === "dusk" || ctx.phase === "night", sp = dark ? S.wavesNight : ctx.family === "fog" ? S.wavesFog : S.waves, H = sp.h;
  const el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;bottom:0;width:100%;height:${H}px;z-index:2;overflow:hidden;opacity:0`;
  el.innerHTML = `<div style="position:absolute;left:0;top:0;width:calc(100% + ${sp.w}px);height:${H}px;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${H}px;image-rendering:pixelated"></div>`;
  run.stage.appendChild(el);
  run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${-sp.w}px)` }], { duration: 1500, iterations: Infinity });
  run.fx(el, fade(0, 1), { duration: 800, fill: "forwards" });
  return { el, H, async remove() { if (!run.dead) await run.fx(el, fade(1, 0), { duration: 800, fill: "forwards" }).finished.catch(() => {}); el.remove(); } };
}
// Riding the sea from off one side to off the other (o.still: in place).
function cruise(run, el, w, h, dir, ms, o = {}) {
  const at = (u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(100vh - ${Math.round(h + (o.lift || 0))}px))` });
  const kf = o.still != null ? [at(o.still), at(o.still)] : [at(dir > 0 ? 0 : 1), at(dir > 0 ? 1 : 0)];
  return run.fx(el, kf, { duration: ms, easing: "linear", fill: "forwards" }).finished.then(() => true, () => false);
}
async function sail(X, mode) {
  const { run, S, ctx } = X, sea = seaOn(X), wet = windOf(ctx) === 0, lamp = ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog";
  const n = mode === "out" ? (innerWidth < 600 ? 3 : 4 + Math.floor(Math.random() * 3)) : mode === "quiet" ? 1 : 3, dir = mode === "home" ? -1 : 1;
  const off = Math.floor(Math.random() * 3), ms = mode === "out" ? 13000 : mode === "home" ? 16000 : 12000, step = windOf(ctx) >= 2 ? 250 : 500;
  if (!(await run.sleep(600))) return void sea.el.remove();
  const rides = [], boats = [];
  for (let i = 0; i < n; i++) {
    const sp = S[Object.keys(HULLS)[(i + off) % 3]], el = run.actor(sp, "boat"), arch = mode === "out" && i === 0;
    el.dataset.sfFixed = "";
    el.style.zIndex = "1";
    if (dir < 0) el.fl.style.transform = "scaleX(-1)";
    if (ctx.family === "fog") el.sq.style.opacity = "0.6";
    if (lamp) run.glow(el.fl, 60, 23, 6);
    const img = el.querySelector("img.st");
    if (wet) img.style.transform = `translateX(${-(arch ? 5 : 4) * sp.w}px)`; else run.loop(img, sp.w, mode === "moored" ? 520 : step * 2, 2, arch ? 2 : 0);
    const still = mode === "quiet" ? 0.88 : mode === "moored" ? 0.2 + 0.3 * i : null;
    // in and out with the sea (a moored boat is in sight all along)
    run.fx(el, fade(0, 1), { duration: 800, fill: "both" }); boats.push(el);
    rides.push(cruise(run, el, sp.w, sp.h, dir, ms, { lift: sea.H - 10, still }));
    if (i < n - 1 && !(await run.sleep(mode === "out" ? 2400 : mode === "home" ? 3000 : 0))) break;
  }
  await Promise.all(rides);
  boats.forEach((el) => run.fx(el, fade(1, 0), { duration: 800, fill: "forwards" }));
  await sea.remove();
  boats.forEach((el) => el.remove());
}
// On the cards while the boats go: waving them out, beating them out.
async function wavers(X, mode) {
  const { run, side, ctx } = X, c = byTop(others(X)).find((k) => k.width >= 150);
  const kinds = mode === "moored" ? ["fisher"] : ["maker", "fisher", "drummer", "cabecudo", ...(ctx.band === "warm" || ctx.band === "hot" ? ["mordoma"] : [])];
  return castPass(run, { side, legs: c ? [cardLeg(c, side, 24)] : null }, async (C, legs) => {
    if (!legs) return;
    const L = legs[0], d = legDir(L), as = kinds.map((k) => ({ k, a: actor(X, C, k) })), gap = Math.min(34, Math.abs(L.x1 - L.x0) / kinds.length);
    await Promise.all(as.map(({ a }, i) => C.wait(i * 300).then((ok) => ok && C.drop(a, L, L.x0 + d * gap * (kinds.length - i), d))));
    const fr = { maker: [F.wave, F.bow], fisher: mode === "moored" ? [F.bow] : [F.wave, 1], drummer: [6, 7], cabecudo: [6, 4], mordoma: [F.wave, F.bow] };
    for (let t = 0; t < (mode === "moored" ? 18 : 26); t++) {
      as.forEach(({ k, a }) => { C.pose(a, fr[k][t % fr[k].length], d); if (k === "drummer" && t % 2 === 0) boom(X, a); });
      await $(C.wait(420));
    }
    await Promise.all(as.map(({ a }) => C.exit(a, d)));
  });
}

// ---- one sequence
const SCENES = {
  rest: (X) => troupe(X, { drums: 1, cab: true, home: true, lamp: true, slow: true }),
  raise,
  parade: (X) => troupe(X, { drums: 2, giants: X.P.giants === 2 ? ["giant", "giantShe"] : [X.st.seq % 2 ? "giantShe" : "giant"], cab: true, mordoma: X.ctx.phase === "afternoon", stop: "dance" }),
  nightdrum: (X) => (spotOf(X.st.rest) || {}).frame === 0 ? SCENES.rest(X) : troupe(X, { drums: 2, giants: [X.st.seq % 2 ? "giantShe" : "giant"], lamp: true, slow: true, stop: "down" }),
  sacks: async (X) => { await sacks(X, 1); if (X.ctx.phase === "morning" && !X.run.dead) await troupe(X, { cab: true, stop: "wave" }); },
  stencil: work, lay: work, finish: work,
  tidy: (X) => sacks(X, -1),
  watch,
  cross,
  boats: (X) => Promise.all([sail(X, X.P.sail || "out"), wavers(X, X.P.sail)]),
  home: (X) => Promise.all([sail(X, X.P.sail), X.P.sail === "moored" ? wavers(X, "moored") : troupe(X, { drums: 2, giants: ["giant"], cab: true, stop: "dance", sea: true })]),
  quiet: (X) => Promise.all([sail(X, "quiet"), troupe(X, { drums: 1, cab: true, home: true, slow: true, sea: true })]),
};
async function play(run, ctx) {
  const S = sprites(), st = run.sa || (run.sa = { side: -1, seq: 0 });
  st.side = -st.side;
  st.seq++;
  if (!(await run.settle(1500))) return;
  const P = plan(ctx);
  if (P.scene === "cross" && st.crossed) P.scene = "boats";
  const X = { run, S, ctx, P, st, side: st.side, look: LOOKS.of(ctx) };
  chooseCards(X);
  if (P.carpet && carpetOn(X)) {
    const T = st.carpet.data;
    rescale(T, offsets(X).n);
    setDecor(st.carpet, "look", P.look); setDecor(st.carpet, "all", P.scuffed);
    T.laid = Math.max(T.laid, Math.round(P.from * T.total * 2));
    T.outline = Math.max(T.outline, Math.ceil(P.to * T.total));
    if (P.scene === "quiet") setDecor(st.carpet, "op", 0.7);
  }
  if (P.lamps) lampsOn(X);
  else if (live(st.lamps)) { DECOR.retire(st.lamps); st.lamps = null; }
  if (P.sacks != null) spotOn(X, "sacks", "sacks", 0.85, P.sacks);
  if (P.rest) spotOn(X, "rest", "rest", 0.1, 0);
  await SCENES[P.scene](X);
  await run.sleep(1000);
}

defineSeason({
  id: "senhora-da-agonia-pt",
  name: "Romaria da Senhora d'Agonia",
  cultures: ["portugal"],
  date: DATE.fixed(8, 20),
  region: "Viana do Castelo",
  // two days of street festival and carpet laying before the day; nothing after
  parts: { lead: { days: 2 }, after: { days: 0 } },
  // the carpet lies in the card's face under its edge; caps on the edge do not hide it
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the carpet maker", select: '[data-sf-actor="maker"]' },
    decor: { name: "the salt carpet", id: "carpet", min: 1 },
  },
  internals: { LITTER, SW, ART, makeArt, plan, looksFor, sprites, CARPET, MOTIF, SCUFF, CAB, GIANT, GIANT_SHE, BOATS, frameOf, rescale },
});
