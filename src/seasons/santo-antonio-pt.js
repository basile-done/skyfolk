// santo-antonio-pt: Santo António (Lisbon, 12–13 Jun; 10 Jun: a child dresses a stepped doorstep altar of boxes, a small clay Saint Anthony on its top step, and puts out a coin saucer; 11 Jun: paper garlands, a table, the sardine grill lit; 12 Jun: brides and grooms in a row by day, a basil pot with a paper carnation and a folded verse at dusk, the troupe two by two under lantern arches at night; 13 Jun: sardines on bread, the saucer carried home; embers only, a jug nobody lifts; rain empties the table)

// ---- art
// E, F, A, H, LIT: the embers family's.
const SA_PAL = {
  ...PAL, ...EMBER,
  T: "#b8623a", t: "#8a4526", // clay: pot, jug
  f: "#f0e4c8", // paper: flag, wax, crumb
  B: "#6fbf3a", m: "#3f6a2c", // basil, its dapple
  K: "#f08fb0", O: "#f08c3c", // paper pink, orange paper
  S: "#b9c4cf", D: "#5f7186", // sardine; its back, iron
  G: "#c9973a", c: "#7fae4a", // grilled, crust; caldo verde
};
// Figures: N hair, P shirt, Q apron or bodice, J trousers or skirt, W hem, L legs, Z shoes, X chest, Y collar.
const person = (o) => ({ ...SA_PAL, Q: o.P, Y: o.P, W: o.J, L: o.J, Z: PAL.k, ...o, X: o.X || o.Q || o.P });
const PALS = {
  grelhador: person({ N: PAL.k, P: PAL.n, Q: PAL.w, J: PAL.k }),
  vizB: person({ N: PAL.b, P: PAL.v, J: PAL.b, Z: PAL.a }),
  noivo: person({ N: PAL.a, P: PAL.k, J: PAL.k, X: SA_PAL.K, Y: PAL.n }),
  marM: person({ N: PAL.k, P: PAL.n, Q: PAL.u, J: PAL.k, X: PAL.y }),
  vizA: person({ N: PAL.k, P: "#3f8f8a", J: SA_PAL.f, L: PAL.s, Z: PAL.a }),
  marF: person({ N: PAL.y, P: PAL.n, Q: PAL.u, J: PAL.u, W: PAL.y, L: PAL.s }),
  noiva: person({ N: PAL.b, P: PAL.n, J: PAL.n, L: PAL.n, Z: PAL.g }),
  miuA: person({ N: PAL.b, P: PAL.y, J: PAL.u, L: PAL.s }),
  miuB: person({ N: PAL.k, P: PAL.n, Q: PAL.u, J: PAL.b, L: PAL.s }),
};

function line(g, x0, y0, x1, y1, ch) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) px(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
}
const QA = { w: 14, h: 22, hx: 4, fx: 5, fw: 5, fy: 2, ey: 3, bx: 4, bw: 5, by: 7, ly: 15, ll: 5, sx: 10 };
const QK = { w: 12, h: 17, hx: 3, fx: 4, fw: 5, fy: 2, ey: 3, bx: 3, bw: 5, by: 6, ly: 12, ll: 3, sx: 9, kid: 1 };
function figure(Q, o = {}) {
  const { bx, ly, fx, hx } = Q;
  const g = grid(Q.w, Q.h), P = (a, b, c) => px(g, a, b, c), H = (a, b, y, c) => hl(g, a, b, y, c);
  const x = o.lean || 0, b1 = Math.min(x, 1), lo = o.low || 0, F = Q.h - 1, top = Q.by + lo, bot = o.sit ? F - 3 : ly - 1, s0 = Q.sx + b1, B = bx + b1;
  for (let y = top; y <= bot; y++) { H(B, B + Q.bw, y, "P"); if (y > top) H(B + 2, B + 3, y, "Q"); }
  P(B + 2, top, "Y"); P(B + 3, top, "Y"); P(B + 4, top + 1, "X");
  const hy = lo, X = (v) => v + x;
  H(X(fx), X(fx + Q.fw - 1), hy, "N"); H(X(hx), X(fx + Q.fw), 1 + hy, "N"); P(X(hx), 2 + hy, "N"); P(X(hx), 3 + hy, "N");
  if (o.bun) { P(X(hx - 1), 1 + hy, "N"); P(X(hx - 1), 2 + hy, "N"); P(X(hx - 2), 2 + hy, "N"); }
  for (let y = Q.fy; y < Q.by; y++) H(X(fx), X(fx + Q.fw), y + hy, "s");
  const ey = Q.ey + hy - (o.up ? 1 : 0);
  P(X(fx + 2), ey, "k"); P(X(fx + 4), ey, "k");
  if (o.sit) {
    const y0 = F - 2;
    H(bx, bx + 4, y0, "J"); H(bx, bx + 4, y0 + 1, "J"); line(g, bx + 5, y0, Q.w - 3, y0 - 3, "J");
    for (let y = y0 - 2; y < F; y++) P(Q.w - 2, y, "L");
    H(Q.w - 2, Q.w - 1, F, "Z"); H(bx, bx + 4, F, "J");
  } else {
    if (o.legs === "tuck") {
      H(bx + 1, bx + 5, ly, "J"); H(bx + 1, bx + 2, ly + 1, "L"); H(bx + 4, bx + 5, ly + 1, "L");
      H(bx + 1, bx + 3, ly + 2, "Z"); H(bx + 4, bx + 6, ly + 2, "Z");
    } else {
      const [a, b] = o.legs || [0, 0];
      H(B, B + Q.bw, ly, "J");
      for (let y = ly + 1; y < F; y++) {
        const t = (y - ly) / Q.ll, c = y === ly + 1 ? "J" : "L";
        H(bx + 1 + Math.round(a * t), bx + 2 + Math.round(a * t), y, c); H(bx + 4 + Math.round(b * t), bx + 5 + Math.round(b * t), y, c);
      }
      H(bx + 1 + a, bx + 3 + a, F, "Z"); H(bx + 4 + b, bx + 6 + b, F, "Z");
    }
    if (o.skirt) { H(B, B + Q.bw, ly, "J"); for (let y = ly + 1; y <= ly + 3; y++) H(B - 1, B + Q.bw + 1, y, y === ly + 3 ? "W" : "J"); }
  }
  const sy = top, kid = !!Q.kid;
  let hand;
  switch (o.arm) {
    case "up": P(s0, sy, "P"); for (let y = sy - 1; y >= 0; y--) P(s0 + 1, y, "s"); hand = [s0 + 1, 0]; break;
    case "fwd": P(s0, sy + 1, "P"); hl(g, s0 + 1, s0 + (kid ? 2 : 3), sy + 2, "s"); hand = [s0 + (kid ? 2 : 3), sy + 2]; break;
    case "carry": P(s0, sy + 1, "P"); H(s0 + 1, Q.w - 1, sy + 2, "s"); hand = [Q.w - 2, sy + 2]; break;
    case "both": P(s0, sy, "P"); P(B - 1, sy, "P"); for (let y = sy - 1; y >= 1; y--) { P(s0 + 1, y, "s"); P(B - 2, y, "s"); } hand = [s0 + 1, 1]; break;
    case "low": for (let y = sy + 1; y <= sy + (kid ? 6 : 8); y++) P(s0 + (y > sy + 3 ? 1 : 0), y, y === sy + 1 ? "P" : "s"); hand = [s0 + 1, sy + (kid ? 6 : 8)]; break;
    case "knees": P(s0, sy + 1, "P"); P(s0 + 1, sy + 2, "s"); P(s0 + 2, sy + 3, "s"); hand = [s0 + 2, sy + 3]; break;
    case "face": P(s0, sy, "P"); P(s0 + 1, sy - 1, "s"); P(s0 + 1, sy - 2, "s"); hand = [s0 + 1, sy - 2]; break;
    case "fan1": case "fan2": { const lo2 = o.arm === "fan2" ? 2 : 0; P(s0, sy + 1, "P"); P(s0, sy + 2, "s"); P(s0 + 1, sy + 3, "s"); P(s0 + 2, sy + 2 + lo2, "s"); hand = [s0 + 2, sy + 2 + lo2]; break; }
    case "out": H(s0, s0 + 1, sy + 1, "s"); P(s0 + 2, sy + 1, "s"); H(bx - 2, bx - 1, sy + 1, "s"); hand = [s0 + 2, sy + 1]; break;
    default: P(s0, sy + 1, "P"); for (let y = sy + 2; y <= sy + (kid ? 4 : 6); y++) P(s0, y, "s"); hand = [s0, sy + (kid ? 4 : 6)];
  }
  return { rows: out(g), hand };
}
// Frames: 0-3 walk, 4 jump, 5 slip, then F.
const POSES = [{ legs: [-1, 1] }, {}, { legs: [1, -1] }, {}, { legs: "tuck" }, { legs: [-2, 2], arm: "out" }, {}, { arm: "up" }, { arm: "fwd" }, { arm: "carry" },
  { lean: 2 }, { arm: "both", up: 1 }, { lean: 1, low: 2, arm: "low" }, { sit: 1, arm: "knees" }, { arm: "face" }, { arm: "fan1" }, { arm: "fan2" }];
const F = { stand: 6, wave: 7, fwd: 8, carry: 9, lean: 10, arms: 11, bend: 12, sit: 13, face: 14, fan: 15 };
function sheet(Q, more = {}) {
  const r = POSES.map((o, i) => figure(Q, { ...o, ...more, ...(i === F.sit ? { low: Q.kid ? 5 : 7 } : {}), ...(more.arms && i <= F.stand ? { arm: "both" } : {}) }));
  return { frames: r.map((f) => f.rows), hand: r.map((f) => f.hand) };
}
const HOMEM = sheet(QA), MULHER = sheet(QA, { skirt: 1, bun: 1 }), ARCO_W = sheet(QA, { skirt: 1, bun: 1, arms: 1 }), MIUDO = sheet(QK);
const HAND = { A: HOMEM.hand, K: MIUDO.hand };
const VEU = POSES.map((o, i) => {
  const g = grid(QA.w + 2, QA.h + 2), P = (x, y, c) => px(g, x + 1, y + 1, c), lo = i === F.sit ? 7 : o.low || 0, x = o.lean || 0, B = QA.bx + Math.min(x, 1), FR = QA.h - 1;
  for (let y = 1; y <= 7; y++) P(QA.hx - 1 + x, y + lo, "n");
  for (let y = 3; y <= 8; y++) { P(QA.hx - 2 + x, y + lo, y === 6 ? "g" : "n"); P(QA.hx - 3 + x, y + lo, "o"); }
  if (!o.sit) for (let y = QA.ly + 1; y <= FR; y++) {
    for (let k = B - 1; k <= B + QA.bw + 1; k++) P(k, y, k === B + QA.bw + 1 ? "g" : "n");
    P(B - 2, y, "o"); P(B + QA.bw + 2, y, "o");
  }
  return out(g);
});
const eyesOf = (f) => { for (let y = f.length - 1; y >= 0; y--) { const i = f[y].indexOf("sksk"); if (i >= 0 && f[y][i + 4] === "s") return [y, i + 1]; } return null; };
const shadesAt = (f, i) => { if (i === F.bend || i === F.sit) return null; const e = eyesOf(f); return e && [e[0], e[1] - 1, e[1] + 3]; };

// The basil pot (rows 3-13 as São João's): 0 bare, 1 verse and carnation, 2 stroked.
const DOME = [5, 7, 9, 9, 9, 7, 5];
function pot(flag, pressed) {
  const g = grid(9, 14);
  DOME.forEach((w, i) => { const a = (9 - w) / 2; for (let x = a; x < a + w; x++) if (!(pressed && x < 4 && i === 0)) px(g, x, 3 + i, (x + i) % 3 ? "B" : "m"); });
  hl(g, 1, 7, 10, "T"); for (let y = 11; y <= 13; y++) { hl(g, 2, 5, y, "T"); px(g, 6, y, "t"); }
  if (flag) { px(g, 6, 2, "a"); hl(g, 6, 8, 0, "f"); hl(g, 6, 8, 1, "f"); px(g, 7, 1, "H"); px(g, 2, 2, "a"); hl(g, 1, 2, 0, "K"); px(g, 1, 1, "K"); px(g, 2, 1, "n"); }
  return out(g);
}
const POT = [pot(0), pot(1), pot(1, 1)];
const PIRES = ["", "...yF....", ".yF.yF.yy"].map((c) => [c || ".........", "nnnnnnnnn", ".ggggggg."]);
const MOEDA = ["yF", "yy"];
const FISH = [".DDDDD..D", "DkSSSSSS.", ".SSSSS..S"];
const GRILLED = FISH.map((r) => r.replace(/[SD]/g, "G").replace(/^(...)G(.)G/, "$1b$2b"));
const SARDINHA = [["........", ...FISH].map((r) => r.padEnd(9, ".")), ["........", ...GRILLED].map((r) => r.padEnd(9, ".")), [GRILLED[0], GRILLED[1], "fffffffff", "GGGGGGGGG"]];
const ABANO = [".lll.", "lblbl", "blblb", ".lll.", "..b..", "..b.."];
const RAMO = ["nKnK", "KnKn", ".ee.", ".ee."];
const FLOR = [".K.", "KyK", ".K."];
const PAPEL = ["uuuuuuur", "uvuuuuur", "uuuuuuur"];
const JARRO = ["TTTT..", ".TTt..", "TTTTTT", "TfTTtT", "TfTTtT", "TTTTT.", ".TTt..", ".ttt.."];
const CESTO = ["ff.ff.ff", "fflfflff", "lblblblb", "blblblbl", ".llllll."];
// The arch: a paper hoop, three lanterns in it (frame 1 lit).
const LANTS = [[5, 3], [8, 4], [11, 3]];
function arch(lit) {
  const g = grid(18, 14), C = ["K", "K", "y", "y", "n", "n", "O", "O"], seen = new Set();
  let k = 0;
  for (let i = 0; i <= 60; i++) {
    const t = (Math.PI * i) / 60, x = Math.round(8.5 - 8.5 * Math.cos(t)), y = Math.round(8 - 7.5 * Math.sin(t));
    if (!seen.has(`${x},${y}`)) { seen.add(`${x},${y}`); px(g, x, y, C[k++ % 8]); }
  }
  for (const x of [2, 14]) { hl(g, x, x + 1, 2, "K"); hl(g, x, x + 1, 3, "K"); }
  for (const [x, t] of LANTS) { for (let y = 1; y < t; y++) px(g, x, y, "a"); px(g, x, t, "k"); hl(g, x, x + 1, t + 1, "K"); hl(g, x, x + 1, t + 2, lit ? "F" : "y"); if (lit) px(g, x + 1, t + 2, "y"); hl(g, x, x + 1, t + 3, "K"); }
  line(g, 1, 9, 4, 13, "a"); line(g, 16, 9, 13, 13, "a");
  return out(g);
}
const LANTERNA = ["yOyOy", "yOFOy"].map((r) => [".yOy.", r, r, ".yOy.", ...Array(8).fill("..a..")]);

// The altar: three steps of boxes, the clay saint on the top one (x 9-11, rows 1-6); one frame, no halo.
const STEPS = [[17, 21, 0, 19], [12, 16, 3, 16], [7, 11, 6, 13]];
const TRONO = (() => {
  const g = grid(20, 22);
  for (const [y0, y1, x0, x1] of STEPS) {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px(g, x, y, y === y0 || x === x0 || x === x1 ? "b" : "l");
    for (let y = y0 + 1; y <= y1; y++) px(g, Math.round((x0 + x1) / 2), y, "a");
  }
  ["aaa", "sss", "fbb", "bbb", "bwb", "bbb"].forEach((r, i) => [...r].forEach((c, k) => px(g, 9 + k, 1 + i, c)));
  return out(g);
})();
const over20 = (fn) => { const g = grid(20, 22); fn(g); return out(g); };
const PAPEIS = over20((g) => STEPS.forEach(([y0, y1, x0, x1], i) => {
  for (let y = y0 + 1; y <= y1; y++) hl(g, x0, x1, y, ["u", "r", "y"][i]);
  for (let x = x0; x <= x1; x += 2) if (!(y0 === 7 && x >= 8 && x <= 12)) px(g, x, y0, "n");
}));
const CANDLES = [[15, 10], [1, 15]];
const ENFEITES = over20((g) => {
  for (const [x, y] of [[3, 10], [17, 15]]) { hl(g, x, x + 1, y, "K"); hl(g, x, x + 1, y + 1, "K"); px(g, x + 1, y, "y"); }
  for (const [x, y] of CANDLES) { px(g, x, y, "f"); px(g, x, y + 1, "f"); }
});
const CHAMAS = over20((g) => CANDLES.forEach(([x, y]) => px(g, x, y - 1, "F")));

// The grill: no ember above row 5, no flame frame.
const GRILL_STATES = { laid: 0, embers: 1, raw: 2, grilled: 3, dying: 4, ash: 5, covered: 6 };
function grelha(k) {
  const g = grid(14, 10), P = (x, y, c) => px(g, x, y, c);
  for (let x = 1; x <= 12; x += 2) P(x, 4, "D");
  P(0, 5, "D"); P(13, 5, "D"); P(1, 6, "D"); P(12, 6, "D"); hl(g, 2, 11, 7, "D");
  for (const [a, b] of [[3, 2], [5, 5], [8, 8], [10, 11]]) { P(a, 8, "D"); P(b, 9, "D"); }
  const DY = [[3, 5], [7, 6], [9, 5], [5, 6]];
  const bed = (fn) => { for (let x = 1; x <= 12; x++) P(x, 5, fn(x, 5)); for (let x = 2; x <= 11; x++) P(x, 6, fn(x, 6)); };
  if (k === 0 || k === 6) bed((x, y) => ((x + y) % 2 ? "k" : "A"));
  else if (k <= 3) bed((x, y) => (x === 1 || x === 12 ? "A" : (x * 3 + y) % 4 ? "E" : "F"));
  else bed((x, y) => (k === 4 && DY.some(([a, b]) => a === x && b === y) ? "E" : (x + y) % 2 ? "A" : "H"));
  if (k === 2 || k === 3) for (const x0 of [1, 5, 9]) { hl(g, x0, x0 + 2, 3, k === 2 ? "D" : "G"); hl(g, x0, x0 + 2, 4, k === 2 ? "S" : "G"); if (k === 3) P(x0 + 1, 3, "b"); }
  if (k === 6) { hl(g, 1, 12, 3, "H"); hl(g, 3, 10, 2, "H"); hl(g, 6, 7, 1, "D"); }
  return out(g);
}
const GRELHA = [0, 1, 2, 3, 4, 5, 6].map(grelha);
// The table: 0 bare (rain), 1 bread, 2 jug and soup.
function mesa(k) {
  const g = grid(26, 13);
  hl(g, 0, 25, 4, "n"); for (let x = 0; x < 26; x++) px(g, x, 5, x % 2 ? "v" : "n"); hl(g, 0, 25, 6, "n"); px(g, 0, 7, "n"); px(g, 25, 7, "n");
  for (const c of [5, 20]) { line(g, c - 2, 7, c + 2, 12, "a"); line(g, c + 2, 7, c - 2, 12, "a"); }
  if (k >= 1) { for (const x of [3, 5, 7]) px(g, x, 1, "f"); hl(g, 2, 8, 2, "l"); for (let x = 2; x <= 8; x += 2) px(g, x, 2, "b"); hl(g, 3, 7, 3, "l"); }
  if (k >= 2) {
    ["TTT.", ".TTt", "TfTt", "TTTt"].forEach((r, y) => [...r].forEach((c, i) => c !== "." && px(g, 12 + i, y, c)));
    for (const x of [17, 21]) { px(g, x, 2, "w"); hl(g, x + 1, x + 2, 2, "c"); px(g, x + 3, 2, "w"); hl(g, x + 1, x + 2, 3, "w"); }
  }
  return out(g);
}
// Paper garlands: 0 wet, 1-2 a breeze, 3-4 streaming.
const SWAG = ["K", "y", "u", "n", "O"];
function festao(k) {
  const g = grid(16, 7), lean = [0, -1, 1, 3, 3][k], len = k === 3 ? 3 : 4;
  for (let x = 0; x < 16; x++) {
    const y0 = x === 0 || x === 15 ? 0 : x < 4 || x > 11 ? 1 : 2, c = SWAG[Math.floor(x / 3) % 5];
    px(g, x, y0, "a");
    for (let i = 1; i <= len; i++) px(g, x + Math.round((lean * i) / len), y0 + i, c);
  }
  return out(g);
}

const art = (frames, o) => ({ frames, pal: SA_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const BODY = { grelhador: HOMEM, vizB: HOMEM, noivo: HOMEM, marM: HOMEM, vizA: MULHER, noiva: MULHER, marF: MULHER, miuA: MIUDO, miuB: MIUDO };
const ART = {
  ...Object.fromEntries(Object.entries(BODY).map(([k, b]) => [k, art(b.frames, { pal: PALS[k] })])), mulherArco: art(ARCO_W.frames, { pal: PALS.marF }),
  ...Object.fromEntries(Object.entries({ homem: HOMEM, mulher: MULHER, arco: ARCO_W, miudo: MIUDO }).flatMap(([k, b]) => [[`${k}Snow`, over(snowTop(b.frames, { rel: true }))], [`${k}Shades`, over(shadesOn(b.frames, shadesAt))]])),
  veu: over(VEU), pot: art(POT), pires: art(PIRES), moeda: art([MOEDA]), sardinha: art(SARDINHA), abano: art([ABANO]), ramo: art([RAMO]), flor: art([FLOR]), papel: art([PAPEL]),
  arco: art([arch(0), arch(1)]), lanterna: art(LANTERNA), jarro: art([JARRO]), cesto: art([CESTO]),
  trono: art([TRONO]), papeis: over([PAPEIS]), enfeites: over([ENFEITES]), chamas: over([CHAMAS]), grelha: art(GRELHA), mesa: art([0, 1, 2].map(mesa)), festao: over([0, 1, 2, 3, 4].map(festao)),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const WET = (f) => f === "rain" || f === "storm" || f === "exceptional";
const WILD = (f) => f === "storm" || f === "exceptional";
const PH = ["dawn", "morning", "afternoon", "dusk", "night"];
const cell = (ctx) => (ctx.phase === "night" && ctx.rising === true ? 0 : PH.indexOf(ctx.phase) + 1 || 3);
const dayOf = (ctx) => (ctx.part === "lead" ? (ctx.dayIndex >= 1 ? 1 : 0) : ctx.part === "day" && ctx.dayIndex !== 1 ? 2 : 3);
const TABLE = ["olhar medir forrar flores pires primeira", "olhar chegada festoes mesa brasas arraial",
  "olhar pao caminho noivos manjerico marcha", "regresso contar feriado almoco cheirar fim"].map((r) => r.split(" "));
const sceneOf = (ctx, seq = 0) => { const s = TABLE[dayOf(ctx)][cell(ctx)]; return s === "manjerico" && seq % 2 ? "juntar" : s; };
const GROUP = ["caminho", "noivos", "juntar", "marcha", "regresso"], TROUPE = ["juntar", "marcha", "regresso"];
// The altar: 0 bare, 1 paper, 2 flowers and candles, 3 the saucer (at a scene's end; stage0At: its start).
const stageAt = (ctx) => (dayOf(ctx) ? 3 : [0, 0, 1, 2, 3, 3][cell(ctx)]);
const stage0At = (ctx) => (dayOf(ctx) ? 3 : [0, 0, 0, 1, 2, 3][cell(ctx)]);
const coinsAt = (ctx) => Math.min(2, dayOf(ctx));
// The grill's frame at the start of a sequence (null: no grill).
const GRILL = [null, [null, 0, 0, 0, 0, 2], [4, 0, 1, 2, 2, 3], [4, 5, 0, 2, 2, 4]];
function grillAt(ctx) { const g = GRILL[dayOf(ctx)], f = g && g[cell(ctx)]; return f == null ? null : WILD(ctx.family) ? GRILL_STATES.covered : f; }
const TAB = [null, [null, null, null, 2, 2, 2], [2, 2, 2, 2, 2, 2], [2, 1, 2, 2, 2, 2]];
function tableAt(ctx) { const t = TAB[dayOf(ctx)], f = t && t[cell(ctx)]; return f == null ? null : WET(ctx.family) ? 0 : f; }
const table0At = (ctx) => (dayOf(ctx) === 1 && cell(ctx) === 3 ? 0 : tableAt(ctx));
function garlandsAt(ctx, narrow) { const d = dayOf(ctx), n = d === 0 ? 0 : d === 1 ? [0, 0, 1, 2, 3, 3][cell(ctx)] : 3; return narrow ? Math.min(n, 2) : n; }
const garlands0At = (ctx, narrow) => garlandsAt(ctx, narrow) - (dayOf(ctx) === 1 && (cell(ctx) === 2 || cell(ctx) === 3) ? 1 : 0);
const potsAt = (ctx) => (dayOf(ctx) === 0 || (dayOf(ctx) === 1 && cell(ctx) < 4) ? 0 : 2);
const pots0At = (ctx) => (dayOf(ctx) === 1 && cell(ctx) === 4 ? 0 : potsAt(ctx));
const FIGURES = ["subir", "virar", "trocar"];
function plan(ctx, seq = 0, narrow = false) {
  const f = ctx.family, d = dayOf(ctx), c = cell(ctx), wild = WILD(f), s0 = sceneOf(ctx, seq), wind = windOf(ctx);
  const scene = wild && !GROUP.includes(s0) ? "olhar" : s0, stage = stageAt(ctx), grill = grillAt(ctx), dark = ctx.phase === "dusk" || ctx.phase === "night";
  const candles = stage >= 3 && (dark || f === "fog") && !WET(f) && wind !== 2, arches = !WET(f), hot = ctx.band === "hot";
  const lit = arches && (ctx.phase === "night" || (ctx.phase === "dusk" && f === "fog"));
  const glow = grill == null ? 0 : Math.round((hot ? 30 : dark && grill !== GRILL_STATES.dying ? 40 : 26) * (f === "snow" ? 0.8 : f === "fog" ? 1.3 : 1));
  const troupe = TROUPE.includes(scene), pots = potsAt(ctx);
  return {
    scene, stage, stage0: stage0At(ctx), coins: coinsAt(ctx), pots, pots0: pots0At(ctx), potAt: pots ? 1 : null, pot0At: pots0At(ctx) ? 1 : null,
    garlands: garlandsAt(ctx, narrow), garlands0: garlands0At(ctx, narrow), grill, glow, table: tableAt(ctx), table0: table0At(ctx),
    candles, candles0: candles && ctx.phase !== "dusk", couples: d === 2 && c === 2 ? (narrow ? 1 : 2) : d === 2 && c === 3 ? (narrow ? 2 : 3) : 0,
    pairs: troupe ? (narrow ? 1 : 2) : 0, arches, lit, light: arches && ctx.phase === "dusk" && !lit, sway: arches && wind === 2,
    figure: wild || scene === "regresso" ? null : wind === 2 ? "virar" : WET(f) ? "subir" : FIGURES[seq % 3],
    stop: !wild, kid: !wild && scene !== "regresso", saucer: !wild, room: troupe ? 76 : 48, wild, hot,
    back: hot ? 12 : ctx.band === "warm" ? 6 : 0, warm: ctx.band === "freezing" || ctx.band === "cold", wet: WET(f),
  };
}

const IN = { duration: 1500, easing: "ease-out" }, fadeIn = (box) => box.el.animate(fade(0, 1), IN);
const SLOW = { duration: 2000, fill: "forwards" }, fadeOut = (g) => g.animate(fade(1, 0), SLOW).finished;
const onCardEl = (el) => (cards) => cards.filter((c) => c.el === el);
const live = (d) => d && !d.dead;
const fade = (a, b) => [{ opacity: a }, { opacity: b }];
const cardOf = (run, el, all = DECOR.forPass(run.owner)) => all.find((c) => c.el === el);
// A card for the table or the sills.
const spare = (run, st) => (c) => c.el !== st.grillEl && c.width >= 110 && free(run, st, c);
const STOP = {}, $ = async (p) => { if (!(await p)) throw STOP; return true; };

// ---- the altar
const BW = 88, BH = 48, TX = 22, SX = 66;
const CANDLE_AT = CANDLES.map(([x, y]) => [TX + 2 + x * 2 + 1, 2 + (y - 1) * 2 + 1]);
function layAltar(run, S, st, card, P) {
  st.tronoEl = card.el;
  st.trono = run.decorate({
    id: "trono", zone: "centre-top", at: 0.3, w: BW, h: BH, inset: 6, sink: 2, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { stage: P.stage0, coins: P.coins, extra: 0, held: false, pot: P.pot0At, candles: P.candles0, saucer: P.saucer },
    draw: (box) => {
      const d = box.data;
      let h = d.pot != null ? frameHtml(S.pot, d.pot, 0, BH - S.pot.h, { attrs: "data-pot" }) : "";
      h += frameHtml(S.trono, 0, TX, 0, { attrs: "data-trono" });
      ["papeis", "enfeites"].forEach((n, i) => { if (d.stage > i) h += frameHtml(S[n], 0, TX + 2, 2, { attrs: `data-ov="${n}"` }); });
      if (d.stage > 1) h += `<div class="sa-candles" style="position:absolute;inset:0;opacity:${d.candles ? 1 : 0}">${CANDLE_AT.map(([x, y]) => glowHtml(14, x, y)).join("")}${frameHtml(S.chamas, 0, TX + 2, 2)}</div>`;
      if (d.stage >= 3 && d.saucer && !d.held) h += frameHtml(S.pires, Math.min(2, d.coins + d.extra), SX, BH - S.pires.h, { attrs: "data-pires" });
      box.el.innerHTML = h;
    },
  });
}
function setAltar(run, st, k, v) {
  const d = st.trono;
  if (!live(d) || d.data[k] === v) return;
  const was = d.data[k];
  d.data[k] = v;
  const b = firstBox(d), q = (sel) => b && b.el.querySelector(sel);
  if (k === "candles" && q(".sa-candles")) return run.fx(q(".sa-candles"), fade(+!!was, +!!v), SLOW);
  DECOR.redraw(d);
  const el = k === "stage" && q(`[data-ov="${["papeis", "enfeites"][v - 1]}"]`);
  if (el) run.fx(el, fade(0, 1), IN);
}
const coinsNow = (st) => (live(st.trono) ? Math.min(2, st.trono.data.coins + st.trono.data.extra) : 0);
// A card top across the altar's height: nobody stands there.
function overAltar(st, c) {
  const b = live(st.trono) && firstBox(st.trono);
  return !!b && c.el !== st.tronoEl && c.l < b.x + b.w + 16 && c.r > b.x - 16 && c.top > b.y - 2 && c.top < b.y + 80;
}
const free = (run, st, c) => c.el !== ownCard(run) && c.el !== st.tronoEl && !overAltar(st, c);
const passCards = (run, st, room = 48) => DECOR.forPass(run.owner).filter((c) => free(run, st, c) && c.room >= room);
// The altar's leg: from the saucer's end to 12 px from the box.
function altarLeg(run, st) {
  const b = live(st.trono) && firstBox(st.trono), c = b && cardOf(run, st.tronoEl);
  if (!c) return null;
  const r = b.x + b.w, x0 = Math.max(r + 30, c.r - 18);
  return { c, x0, x1: r + 14, y: c.top - (c.cap ? 2 : 0), r, kid: Math.min(x0, r + 26), giver: Math.min(x0, r + 62) };
}

// ---- the grill, the table, the garlands, the sills
const GW = 36, GH = 48;
const grillX = (c) => Math.min(c.left + c.width - 6 - GW / 2, Math.max(c.left + 6 + GW / 2, c.left + c.width * 0.55));
function layGrill(run, S, st, P, f) {
  const card = cardOf(run, st.grillEl, DECOR.forDecor(run.owner));
  if (!card) return;
  st.grill = emberFire(run, card, {
    id: "grelha", sprite: S.grelha, frames: GRILL_STATES, lit: GRELHA, state: f, glow: P.glow, at: 0.55, w: GW, h: GH, inset: 6, sink: 2,
    grow: fadeIn, leave: fadeOut, lean: (c) => EMBER_LEAN[windOf(c)],
  });
}
function grillSpot(run, st, P) {
  const b = live(st.grill) && firstBox(st.grill), c = b && cardOf(run, st.grillEl);
  if (!c) return null;
  const cx = b.x + GW / 2, L = { c, x0: c.l + 20, x1: c.r - 20, y: c.top - (c.cap ? 2 : 0) };
  return { L, cx, gx: onLeg(L, cx - 30 - P.back), nx: onLeg(L, cx - 64 - P.back) };
}
function layTable(run, S, st, P) {
  const all = DECOR.forDecor(run.owner), gc = all.find((c) => c.el === st.grillEl && c.width >= 300), card = gc || byTop(all, spare(run, st))[0];
  if (!card) return;
  st.mesaEl = card.el;
  st.mesa = run.decorate({ id: "mesa", zone: "centre-top", at: gc ? (Math.random() < 0.5 ? 0.14 : 0.86) : 0.5, w: S.mesa.w, h: S.mesa.h, inset: 6, sink: 2,
    data: { f: P.table0 }, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, draw: (box) => { box.el.innerHTML = frameHtml(S.mesa, box.data.f, 0, 0, { attrs: "data-mesa" }); } });
}
function setTable(st, f) { if (live(st.mesa) && st.mesa.data.f !== f) { st.mesa.data.f = f; DECOR.redraw(st.mesa); } }
const gFrames = (w) => (w === 0 ? 0 : w === 1 ? [1, 2] : [3, 2]);
function layGarlands(run, S, st, n, ctx) {
  const chosen = new Set(), own = ownCard(run), w = windOf(ctx);
  st.festoes = edgeStrip(run, "festoes", {
    edge: "bottom", h: 14, sprite: () => S.festao, frames: (box) => gFrames(windOf(box.ctx)), ms: w >= 2 ? 500 : 900, inset: 8, sink: 0, data: { n, live: false },
    pick: (cards, d) => keepChoice(cards, chosen, d.data.n, (c) => c.width >= 140 && c.el !== own),
    drawn: (box) => { if (box.first && box.data.live) run.fx(box.el, fade(0, 1), IN); },
  });
  st.festoes.data.live = true;
}
function setGarlands(st, n) { const d = st.festoes; if (live(d) && d.data.n < n) { d.data.n = n; DECOR.redraw(d); } }
const spotsOf = (st) => (live(st.vasos) ? st.vasos.data.spots : []);
function layPots(run, S, st, n) {
  const cards = byTop(DECOR.forDecor(run.owner), spare(run, st)).slice(0, n);
  if (cards.length) st.vasos = cardSpots(run, "vasos", cards.map((c) => ({ el: c.el, frac: Math.random() < 0.5 ? 0.12 : 0.88, frame: 1 })), { h: S.pot.h, sprite: () => S.pot });
}
function setup(run, S, ctx, P, st) {
  const own = ownCard(run);
  if (!live(st.trono)) {
    const card = pickCard(DECOR.forDecor(run.owner), 170, { room: 70, own });
    if (card) layAltar(run, S, st, card, P);
  } else {
    const d = st.trono.data;
    Object.assign(d, { coins: P.coins, extra: 0, held: false, saucer: P.saucer, pot: P.pot0At });
    if (d.stage < P.stage0) d.stage = P.stage0;
    DECOR.redraw(st.trono);
    setAltar(run, st, "candles", P.candles0);
  }
  if (P.candles && !P.candles0 && P.scene !== "pires") run.later(4000, () => setAltar(run, st, "candles", true));
  if ((P.grill != null || P.scene === "chegada") && !st.grillEl) {
    const all = DECOR.forPass(run.owner), opt = { room: 60, own, avoid: [st.tronoEl] };
    const card = pickCard(all.filter((c) => !overAltar(st, c)), 170, opt);
    if (card) st.grillEl = card.el;
  }
  if (P.grill == null) { if (live(st.grill)) DECOR.retire(st.grill); }
  else if (!live(st.grill)) { if (P.scene !== "chegada") layGrill(run, S, st, P, P.grill); }
  else {
    const d = st.grill;
    if (d.data.glow !== P.glow) { d.data.glow = P.glow; DECOR.redraw(d); }
    emberSet(run, d, P.grill);
  }
  if (P.table0 != null) { if (!live(st.mesa)) layTable(run, S, st, P); else setTable(st, P.table0); }
  if (P.garlands0 > 0) { if (!live(st.festoes)) layGarlands(run, S, st, P.garlands0, ctx); else setGarlands(st, P.garlands0); }
  if (P.pots0 && !live(st.vasos)) layPots(run, S, st, P.pots0);
}

// ---- the cast
const UMB = { A: [4, -12], K: [3, -17], G: [10, -12] }; // the griller's is over the coals
const ROLE = { grelhador: "griller", vizA: "neighbour", vizB: "neighbour", noivo: "groom", noiva: "bride", marM: "marcher", marF: "marcher", miuA: "kid", miuB: "kid" };
const NAMES = [{ name: "marcher" }]; // the self-test's actor
function member(X, key, o = {}) {
  const { C, S, run, look, P } = X, kid = key.startsWith("miu"), g = kid ? "miudo" : /vizA|noiva|marF/.test(key) ? "mulher" : "homem", k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[o.arco ? "mulherArco" : key], ROLE[key], { speed: (o.speed || 62) * k, cycle: 480 / k, dress: (el) => {
    if (key === "noiva") run.wear(el, S.veu, null, null, "veu");
    LOOKS.dress(run, el, look, { umbrella: !o.arco && UMB[kid ? "K" : key === "grelhador" ? "G" : "A"], strips: { snow: S[o.arco ? "arcoSnow" : `${g}Snow`], shades: S[`${g}Shades`] },
      glow: 80, mouth: kid ? [6, 10] : [8, 12], sweat: !(key === "grelhador" && P.hot) });
  } });
  const m = { key, a, kid, f: F.stand, S, altar: o.altar, out: o.out };
  X.M.push(m);
  if (o.h) give(m, ...o.h);
  return m;
}
const GRIP = { pires: 4, lanterna: 3 };
const CARRIED = ["pot", "cesto", "jarro", "grelha"];
const LIT_GLOWS = { arco: () => LANTS.map(([x, t]) => glowHtml(16, (x + 2) * 2, (t + 3) * 2)).join(""), lanterna: () => glowHtml(22, 7, 6) };
function give(m, what, f = 0, lit) {
  const sp = m.S[what], fl = m.a.el.fl;
  drop(m);
  fl.insertAdjacentHTML("beforeend", frameHtml(sp, f, 0, 0, { attrs: `data-look="${what}"` }));
  const el = fl.lastElementChild;
  if (lit != null) el.insertAdjacentHTML("beforeend", `<div class="sa-lit" style="position:absolute;inset:0;opacity:${lit ? 1 : 0}">${LIT_GLOWS[what]()}${frameHtml(sp, 1, 0, 0)}</div>`);
  m.held = { el, sp, what, lit: el.querySelector(".sa-lit") };
  place(m);
}
const drop = (m) => { if (m.held) { m.held.el.remove(); m.held = null; } };
const setHeld = (m, f) => m.held && setFrame(m.held.el, m.held.sp, f);
function place(m) {
  const h = m.held;
  if (!h) return;
  const s = h.el.style, c = CARRIED.includes(h.what), sp = h.sp;
  if (h.what === "arco") { s.left = "-4px"; s.top = "-24px"; return; }
  const [hx, hy] = HAND[m.kid ? "K" : "A"][c ? F.carry : m.f], [gx, gy] = c ? [sp.w - 8, h.what === "grelha" ? 2 : sp.h - 4] : [sp.w / 2, sp.h - (GRIP[h.what] || 2)];
  s.left = `${hx * 2 + 3 - gx}px`;
  s.top = `${hy * 2 + 3 - gy}px`;
}
function po(X, m, f, d) { X.C.pose(m.a, f, d != null ? d : m.a.d); m.f = f; place(m); }
const hold = async (X, list, ms) => { list.forEach(([m, f, d]) => po(X, m, f, d)); return $(X.C.wait(ms)); };
const one = (X, m, f, ms, d) => hold(X, [[m, f, d]], ms);
const bob = (run, el, ys, ms) => run.fx(el, ys.map((y) => ({ transform: `translateY(${y}px)` })), { duration: ms, easing: "ease-in-out" });
const nod = (X, m) => bob(X.run, m.a.el.sq, [0, 2, 0], 500);
const faceTo = (m, o) => Math.sign(o.a.x - m.a.x) || m.a.d;
async function fan(X, m, n) {
  if (!m.held || m.held.what !== "abano") give(m, "abano");
  for (let i = 0; i < n; i++) await one(X, m, F.fan + (i % 2), 300);
  if (X.P.hot) for (const f of [F.face, F.stand, F.face]) await one(X, m, f, 300);
  po(X, m, F.stand);
  return true;
}
async function walkIn(X, m, x) {
  const { C, R } = X, L = R.legs;
  await $(C.drop(m.a, L[0], L[0].x0, legDir(L[0])));
  for (let i = 0; i <= R.k; i++) {
    if (i) { await $(C.jump(m.a, L[i].x0, L[i].y, 30 + Math.abs(L[i].x0 - m.a.x) * 0.15)); C.land(m.a, L[i]); }
    await $(C.walk(m.a, L[i], i === R.k ? x : L[i].x1));
  }
  po(X, m, F.stand);
  return true;
}
async function walkAltar(X, m, x, on) {
  const L = X.AL;
  if (!on) await $(X.C.drop(m.a, L, L.x0, -1));
  x = Math.max(L.x1, Math.min(L.x0, x));
  if (Math.abs(x - m.a.x) > 2) await $(X.C.walk(m.a, L, x));
  po(X, m, F.stand, -1);
  return true;
}
async function dropAt(X, m, L, x, d) { await $(X.C.drop(m.a, L, x, d)); po(X, m, F.stand, d); return m; }
async function walkTo(X, m, x) { await $(X.C.walk(m.a, X.R && X.R.L, X.R ? onLeg(X.R.L, x) : x)); po(X, m, F.stand); return true; }
function leave(X, m, d) {
  if (m.gone) return true;
  m.gone = true;
  po(X, m, F.stand);
  return X.C.exit(m.a, d || m.out || (m.altar ? 1 : -X.R.d));
}
const at = (X, off) => onLeg(X.R.L, X.R.cx + X.R.d * off);
const kidKey = (X) => (X.seq % 2 ? "miuB" : "miuA");
async function kidOut(X, key = kidKey(X), dx = 0) {
  if (!X.AL || !X.P.kid) return null;
  const k = await dropAt(X, member(X, key, { altar: 1 }), X.AL, X.AL.kid + dx, 1);
  po(X, k, F.sit, 1);
  return k;
}
async function giverIn(X, key) { const g = member(X, key, { altar: 1 }); await walkAltar(X, g, X.AL.giver); return g; }
const kidCoin = async (X, k, key) => k && coin(X, k, await giverIn(X, key));
const waveBy = async (X, ms) => hold(X, [[await giverIn(X, "vizA"), F.wave, -1]], ms);
// The coin: hand to saucer, beside the altar, below its top step.
async function coin(X, kid, giver, own) {
  const { C, run, S, st } = X, w = S.moeda.w;
  if (!own) setAltar(run, st, "held", true);
  give(kid, "pires", own ? 0 : coinsNow(st));
  await hold(X, [[kid, F.fwd, faceTo(kid, giver)]], 400);
  give(giver, "moeda");
  await hold(X, [[giver, F.fwd, faceTo(giver, kid)]], 300);
  const r0 = giver.held.el.getBoundingClientRect(), r1 = kid.held.el.getBoundingClientRect(), el = frameEl(S.moeda, 0, 0, 0, { attrs: "data-moeda" });
  drop(giver);
  run.stage.appendChild(el);
  const ok = await C.move(el, arcFrames({ x: r0.left + r0.width / 2, y: r0.top + r0.height / 2 }, { x: r1.left + r1.width / 2, y: r1.top + 3 }, 10,
    (x, y) => ({ transform: `translate(${Math.round(x - w / 2)}px,${Math.round(y - w / 2)}px)` })), 400);
  el.remove();
  if (!ok) throw STOP;
  if (!own && live(st.trono)) st.trono.data.extra++;
  setHeld(kid, own ? 1 : coinsNow(st));
  if (X.seq % 2) { nod(X, kid); await one(X, giver, F.stand, 600); } else await hold(X, [[kid, F.arms], [giver, F.stand]], 500);
  if (!own) { await one(X, kid, F.bend, 400); drop(kid); setAltar(run, st, "held", false); }
  return one(X, kid, F.stand, 300);
}
async function grillerOut(X, h) {
  const G = grillSpot(X.run, X.st, X.P);
  if (!G || X.P.wild) return null;
  const g = await dropAt(X, member(X, "grelhador", { h, out: -1 }), G.L, G.gx, 1);
  g.G = G;
  return g;
}
async function charcoal(X, g, cx) {
  await one(X, g, F.bend, 800);
  const b = live(X.st.grill) && firstBox(X.st.grill);
  if (b) puff(X.run, cx, b.y + GH - 14, { n: 3, spread: 8, colour: PAL.k, dy: -4, parent: X.st.grill.g });
  return one(X, g, F.stand, 300);
}
async function slice(X, g, to) {
  give(g, "sardinha", 2);
  await hold(X, [[g, F.fwd, faceTo(g, to)], [to, F.fwd, faceTo(to, g)]], 600);
  drop(g);
  give(to, "sardinha", 2);
  return hold(X, [[to, F.carry], [g, F.stand]], 500);
}
const setGrill = (X, f) => (live(X.st.grill) ? emberSet(X.run, X.st.grill, f) : true);

// ---- the scenes: [where, what happens]
async function duo(X, kh, ah, kx = X.AL.r + 16, ax = X.AL.r + 52) {
  const k = member(X, kidKey(X), { h: kh, altar: 1 }), a = member(X, "vizA", { h: ah, altar: 1 });
  await Promise.all([walkAltar(X, k, kx), X.C.wait(900).then((ok) => ok && walkAltar(X, a, ax))]);
  return [k, a];
}
const grillWalk = (X, g, more) => Promise.all([walkIn(X, g, at(X, -(30 + X.P.back))).then(() => po(X, g, F.stand, X.R.d)),
  ...more.map(([m, off], i) => X.C.wait(1100 * (i + 1)).then((ok) => ok && walkIn(X, m, at(X, -(off + X.P.back)))))]);
const SCENES = {
  olhar: ["altar", async (X) => {
    const b = member(X, dayOf(X.ctx) === 0 || X.seq % 2 === 0 ? "vizB" : "vizA", { altar: 1 });
    await walkAltar(X, b, X.AL.r + 46);
    await one(X, b, F.lean, 1200);
    return one(X, b, F.stand, 400);
  }],
  medir: ["altar", async (X) => {
    const [k, a] = await duo(X, ["papel"]);
    await one(X, k, F.fwd, 800, -1);
    nod(X, k);
    return hold(X, [[k, F.stand], [a, F.wave]], 600);
  }],
  forrar: ["altar", async (X) => {
    const [k, a] = await duo(X, ["papel"]);
    for (const f of [F.bend, F.stand, F.bend]) await one(X, k, f, 450);
    drop(k);
    setAltar(X.run, X.st, "stage", 1);
    await hold(X, [[k, F.stand], [a, F.arms]], 500);
    return one(X, a, F.stand, 900);
  }],
  flores: ["altar", async (X) => {
    const [k, a] = await duo(X, ["flor"], ["flor"]);
    await one(X, k, F.bend, 600);
    drop(k);
    await walkAltar(X, k, X.AL.r + 80, 1);
    await walkAltar(X, a, X.AL.r + 16, 1);
    await one(X, a, F.bend, 600);
    drop(a);
    setAltar(X.run, X.st, "stage", 2);
    await hold(X, [[a, F.stand], [k, F.lean, -1]], 800);
    return one(X, k, F.stand, 400);
  }],
  pires: ["altar", async (X) => {
    const { run, st, AL } = X, [k, a] = await duo(X, ["pires"], null, AL.kid, AL.giver);
    await one(X, k, F.bend, 600);
    drop(k);
    setAltar(run, st, "stage", 3);
    po(X, k, F.stand);
    await walkAltar(X, a, AL.r + 46, 1);
    await one(X, a, F.bend, 900);
    if (X.P.candles) setAltar(run, st, "candles", true);
    await walkAltar(X, a, AL.giver, 1);
    await one(X, k, F.sit, 600, 1);
    await coin(X, k, a);
    await leave(X, a);
    return one(X, k, F.sit, 1200, 1);
  }],
  primeira: ["altar", async (X) => {
    const k = await kidOut(X), b = await giverIn(X, "vizB");
    if (k) { await coin(X, k, b); await leave(X, b); await one(X, k, F.arms, 900); }
    return waveBy(X, 600);
  }],
  chegada: ["grill", async (X) => {
    const { st, S, P, run } = X, laid = live(st.grill), g = member(X, "grelhador", { h: !laid && ["grelha"] });
    await grillWalk(X, g, []);
    if (!laid) { await one(X, g, F.bend, 800); drop(g); layGrill(run, S, st, P, 0); await one(X, g, F.stand, 1200); }
    await charcoal(X, g, X.R.cx);
    return one(X, g, F.fwd, 300).then(() => one(X, g, F.stand, 300)).then(() => one(X, g, F.fwd, 300));
  }],
  festoes: ["free", async (X) => {
    const kid = await kidOut(X), a = member(X, "vizA"), b = member(X, "vizB");
    await Promise.all([walkIn(X, a, at(X, 0)), X.C.wait(700).then((ok) => ok && walkIn(X, b, at(X, -30)))]);
    setGarlands(X.st, X.P.garlands);
    await hold(X, [[a, F.arms, X.R.d], [b, F.arms, X.R.d]], 1500);
    await Promise.all([leave(X, a), leave(X, b)]);
    return kidCoin(X, kid, "vizB");
  }],
  mesa: ["table", async (X) => {
    const { P, st, R } = X, a = member(X, "vizA", { h: ["cesto"] }), b = member(X, "vizB", { h: ["jarro"] });
    await Promise.all([walkIn(X, a, at(X, -32)), X.C.wait(1000).then((ok) => ok && walkIn(X, b, at(X, -76)))]);
    for (const [m, f] of [[a, 1], [b, 2]]) {
      if (m === b) { await walkTo(X, a, at(X, -110)); await walkTo(X, b, at(X, -32)); }
      await one(X, m, F.bend, 700, R.d);
      if (P.table) { drop(m); setTable(st, f); } // rain: carried home again
      setGarlands(st, P.garlands);
      po(X, m, F.stand);
    }
    return one(X, a, F.stand, 900, R.d);
  }],
  brasas: ["grill", async (X) => {
    const { P, R, st, run } = X, g = member(X, "grelhador"), a = member(X, "vizA", { h: ["pot", 1] });
    await grillWalk(X, g, [[a, 76]]);
    await one(X, g, F.bend, 1000);
    await setGrill(X, "embers");
    await fan(X, g, 6);
    await one(X, g, F.bend, 600);
    await setGrill(X, "raw");
    await hold(X, [[g, F.stand], [a, F.bend, R.d]], 600);
    drop(a);
    if (!live(st.vasos)) layPots(run, X.S, st, P.pots);
    setAltar(run, st, "pot", 1);
    await one(X, a, F.stand, 600);
    await leave(X, a);
    return fan(X, g, 4);
  }],
  arraial: ["grill", async (X) => {
    const kid = await kidOut(X), g = member(X, "grelhador"), b = member(X, "vizB");
    await grillWalk(X, g, [[b, 66]]);
    await fan(X, g, 4);
    await one(X, g, F.bend, 500);
    await setGrill(X, "grilled");
    await slice(X, g, b);
    await leave(X, b);
    return kid && coin(X, kid, await giverIn(X, "vizA"));
  }],
  pao: ["table", async (X) => {
    const kid = await kidOut(X), a = member(X, "vizA", { h: ["cesto"] }), g = await grillerOut(X);
    await walkIn(X, a, at(X, -32));
    await one(X, a, F.bend, 700, X.R.d);
    drop(a);
    if (g) await charcoal(X, g, g.G.cx);
    await one(X, a, F.stand, 600);
    return kid && one(X, kid, F.wave, 600);
  }],
  manjerico: ["table", async (X) => {
    const { R, C } = X, a = member(X, "vizA", { out: -R.d }), b = member(X, "vizB", { h: ["pot", 1], out: -R.d });
    await walkIn(X, a, at(X, -30));
    po(X, a, F.stand, -R.d);
    await walkIn(X, b, at(X, -58));
    await one(X, b, F.fwd, 600, R.d);
    drop(b);
    give(a, "pot", 1);
    await hold(X, [[a, F.carry], [b, F.stand]], 500);
    for (const f of [2, 1, 2, 1]) { setHeld(a, f); await $(C.wait(400)); }
    for (const [f, ms] of [[F.face, 800], [F.lean, 900], [F.fwd, 500]]) await hold(X, [[a, f, -R.d]], ms);
    return one(X, a, F.carry, 600, -R.d);
  }],
  contar: ["altar", async (X) => {
    const k = await kidOut(X);
    if (k) { await one(X, k, F.bend, 1000); await one(X, k, F.arms, 700); }
    return waveBy(X, 700);
  }],
  feriado: ["altar", async (X) => {
    const k = await kidOut(X, "miuA"), k2 = await kidOut(X, "miuB", 30), g = await grillerOut(X);
    await kidCoin(X, k, "vizB");
    if (k2) await one(X, k2, F.wave, 700, 1);
    return g && charcoal(X, g, g.G.cx);
  }],
  almoco: ["grill", async (X) => {
    const k = await kidOut(X, "miuA"), g = member(X, "grelhador"), a = member(X, "vizA"), b = member(X, "miuB");
    await grillWalk(X, g, [[a, 66], [b, 96]]);
    await fan(X, g, 4);
    await setGrill(X, "grilled");
    await slice(X, g, a);
    await leave(X, a);
    await walkTo(X, b, at(X, -(62 + X.P.back)));
    await slice(X, g, b);
    await leave(X, b);
    return k && hold(X, [[await dropAt(X, member(X, "miuB", { h: ["sardinha", 2], altar: 1 }), X.AL, X.AL.kid + 30, -1), F.sit, 1]], 1500);
  }],
  cheirar: ["pot", async (X) => {
    const { R, st } = X, kid = await kidOut(X), a = member(X, "vizA", { out: R.d }), s = R.T.spot;
    await walkIn(X, a, at(X, -16));
    await one(X, a, F.bend, 300, R.d);
    spotFrame(st.vasos, s, 2);
    await $(X.C.wait(800));
    spotFrame(st.vasos, s, 1);
    await one(X, a, F.face, 800);
    await leave(X, a);
    return kid && coin(X, kid, await giverIn(X, "vizA"));
  }],
  fim: ["grill", async (X) => {
    const { R, run, st } = X, g = member(X, "grelhador", { h: ["abano"] });
    await grillWalk(X, g, []);
    await one(X, g, F.bend, 700, R.d);
    drop(g);
    await one(X, g, F.arms, 900);
    po(X, g, F.stand);
    const k = await kidOut(X);
    if (!k) return true;
    await one(X, k, F.bend, 700, -1);
    setAltar(run, st, "saucer", false); // the coins go home
    give(k, "pires", coinsNow(st));
    await one(X, k, F.carry, 500, 1);
    await one(X, k, F.stand, 800, -1);
    po(X, k, F.carry, 1);
    return leave(X, k);
  }],
  moeda: ["altar", async (X) => {
    const k = await kidOut(X), b = await giverIn(X, X.seq % 2 ? "vizA" : "vizB");
    return k ? coin(X, k, b) : one(X, b, F.lean, 1000);
  }],
};

function targetOf(run, st, where) {
  const pass = passCards(run, st), has = (el) => el && pass.some((c) => c.el === el), box = (d) => live(d) && firstBox(d);
  if (where === "grill") { const c = has(st.grillEl) && pass.find((q) => q.el === st.grillEl), b = box(st.grill); return c && { el: c.el, cx: b ? b.x + GW / 2 : grillX(c) }; }
  if (where === "table") { const b = box(st.mesa); return b && has(st.mesaEl) && { el: st.mesaEl, cx: b.x + b.w / 2 }; }
  if (where === "pot") return spotsOf(st).filter((s) => s.cx != null && has(s.el)).map((s) => ({ el: s.el, cx: s.cx, spot: s }))[0];
  const c = pass.filter((q) => q.el !== st.grillEl && q.el !== st.mesaEl).sort((a, b) => b.width - a.width)[0] || pass[0];
  return c && { el: c.el, cx: c.left + c.width / 2 };
}
// A route over the cards (never the altar's) ending on the scene's card.
function routeFor(run, st, where, side, P) {
  const T = targetOf(run, st, where), cards = passCards(run, st);
  if (!T) return null;
  let legs = routeVia(run, { side, cards, want: new Set([T.el]), max: 3 }), k = legOnCard(legs, T.el);
  if (k < 0) { legs = routeVia(run, { side, cards, start: T.el, max: 3 }); k = legOnCard(legs, T.el); }
  if (k < 0) return null;
  legs = legs.slice(0, k + 1);
  const L = legs[k], d = legDir(L), b = where === "grill" ? P.back : 0;
  stretchLeg(L, T.cx - d * (120 + b), T.cx + d * (30 + b));
  return { legs, k, L, d, cx: T.cx, T };
}
async function stageScene(X0) {
  const { run, st, P, side, look } = X0, AL = altarLeg(run, st), k0 = look.hurry ? LOOKS.HURRY : 1;
  let [where, fn] = SCENES[P.scene], R = null;
  if (where !== "altar" && !(R = routeFor(run, st, where, side, P))) fn = SCENES.moeda[1];
  if (!R && !AL) return stroll(X0);
  return castPass(run, { side, legs: R ? R.legs : [AL], stand: F.stand, speed: 62 * k0, cycle: 480 / k0 }, async (C) => {
    const X = { ...X0, C, AL, R, M: [] };
    try {
      await fn(X);
      await Promise.all(X.M.filter((m) => !m.gone).map((m, i) => C.wait(i * 250).then((ok) => ok && leave(X, m))));
    } catch (e) { if (e !== STOP) throw e; }
  });
}
function stroll(X0) {
  const { run, side, P } = X0, W = innerWidth;
  return castPass(run, { side, legs: null, stand: F.stand }, async (C) => {
    const X = { ...X0, C, R: null, M: [] }, b = member(X, "vizB"), k = P.kid && member(X, kidKey(X));
    C.place(b.a, side > 0 ? -30 : W + 30, innerHeight - 2, side);
    if (k) C.place(k.a, side > 0 ? -80 : W + 80, innerHeight - 2, side);
    try {
      await Promise.all([walkTo(X, b, W / 2 + side * 20), k && walkTo(X, k, W / 2 - side * 16)]);
      await (k ? coin(X, k, b, true) : one(X, b, F.wave, 800));
      await Promise.all([b, k].filter(Boolean).map((m) => walkTo(X, m, side > 0 ? W + 40 : -40)));
    } catch (e) { if (e !== STOP) throw e; }
  });
}

// ---- the couples and the troupe, never on the altar's card
async function figureOf(X, M, L) {
  const { P, C, run } = X, sc = P.scene, d = legDir(L), ex = [X.kid, X.griller].filter(Boolean), wave = ex.map((m) => [m, F.wave, m === X.kid ? 1 : m.a.d]);
  if (sc === "caminho") await hold(X, [...M.map((m) => [m, m.key === "noiva" && !P.wet ? F.fwd : F.stand, d]), ...wave], 700);
  else if (sc === "noivos") {
    await hold(X, M.filter((m) => m.pair).map((m) => [m, F.stand, -d]), 600);
    await hold(X, [...M.map((m) => [m, m.groom ? (P.wet ? F.stand : F.arms) : F.wave, d]), ...wave], 800);
  } else if (sc === "juntar") {
    for (const m of M) if (m.held && m.held.lit) { run.fx(m.held.lit, fade(0, 1), SLOW); await $(C.wait(700)); }
    await $(C.wait(1500));
  } else if (sc === "regresso") await hold(X, [[M[M.length - 1], F.arms]], 900);
  else if (P.figure === "virar") await hold(X, M.map((m, i) => [m, F.stand, i % 2 ? d : -d]), 800);
  else if (P.figure === "trocar") {
    M.forEach((m) => { m.home = m.a.x; });
    for (const back of [0, 1]) if (!(await Promise.all(M.map((m, i) => !M[i ^ 1] || C.walk(m.a, L.c && L, back ? m.home : M[i ^ 1].home)))).every(Boolean)) throw STOP;
  } else {
    for (const m of M) { const el = m.held ? m.held.el : m.a.el.querySelector('[data-look="umbrella"]'); if (el) bob(run, el, [0, -3, 0, -3, 0], 2000); }
    await $(C.wait(2000));
  }
  M.forEach((m) => po(X, m, F.stand, d));
  ex.forEach((m) => po(X, m, m === X.kid ? F.sit : F.stand));
  return true;
}
// Before a jump the groom holds out a hand until his bride is near.
async function reach(X, m, L) {
  po(X, m, F.fwd, -legDir(L));
  for (let t = 0; t < 2500; t += 100) {
    const b = actorAt(m.pair.a.el);
    if (!b || Math.abs(b.x - m.a.x) < 20) break;
    if (!(await X.C.wait(100))) return false;
  }
  po(X, m, F.stand, legDir(L));
  return true;
}
async function procession(X0) {
  const { run, st, P, side, look } = X0, sc = P.scene, troupe = TROUPE.includes(sc), k0 = look.hurry ? LOOKS.HURRY : 1;
  const speed = sc === "regresso" ? 44 : troupe ? 54 : 58, cards = passCards(run, st, P.room + (look.acc === "umbrella" ? 18 : 0));
  const legs = cards.length > 1 ? routeVia(run, { side, cards, max: 3, start: troupe ? null : byTop(cards)[0].el }) : cards.length ? [cardLeg(cards[0], side)] : null;
  return castPass(run, { side, legs, stand: F.stand, speed: speed * k0, cycle: 480 / k0 }, async (C) => {
    const X = { ...X0, C, AL: legs && altarLeg(run, st), M: [] }, LL = legs || [edgeLeg(side, 24)], M = [], offs = [];
    const add = (key, off, o = {}) => { M.push(member(X, key, { speed, ...o })); offs.push(off); };
    for (let j = 0; j < (troupe ? P.pairs : P.couples); j++) {
      if (troupe) { add("marF", j * 46, { arco: P.arches, h: P.arches && ["arco", 0, P.lit] }); add("marM", j * 46 + 18, { h: P.arches && ["lanterna", 0, P.lit] }); }
      else { add("noivo", j * 44); add("noiva", j * 44 + 16, { h: ["ramo"] }); M[j * 2].pair = M[j * 2 + 1]; M[j * 2 + 1].groom = 1; }
    }
    if (sc === "caminho") add("vizA", P.couples * 44 + 6);
    if (P.sway) for (const m of M) if (m.held && m.held.what === "arco") { m.a.el.dataset.sfReach = "30"; sway(m.held.el, 2, { k: 0.4, origin: "50% 100%" }); }
    const k = LL.reduce((b, L, i) => (Math.abs(L.x1 - L.x0) > Math.abs(LL[b].x1 - LL[b].x0) ? i : b), 0), S0 = LL[k];
    const stops = P.stop ? [{ leg: k, x: onLeg(S0, (legs ? (S0.x0 + S0.x1) / 2 : innerWidth / 2) + legDir(S0) * (offs[offs.length - 1] / 2)), action: () => figureOf(X, M, S0) }] : [];
    try {
      const extras = (async () => {
        if (sc === "noivos" || sc === "marcha") X.griller = await grillerOut(X, ["abano"]);
        if (sc !== "regresso" && sc !== "juntar") X.kid = await kidOut(X);
        if (sc === "marcha" && X.griller) X.fans = (async () => { while (!X.done && (await fan(X, X.griller, 2))); })().catch(() => false);
      })().catch(() => false);
      await groupPass(C, LL, M, {
        side, edge: 24, stops, stand: F.stand, beat: "all", slip: look.slip && { who: (m) => m.key === "vizA" || m.key === "marM", frame: 5, min: 90 },
        spot: (s, m, i) => trailSpot(LL, s.leg, s.x, offs[i]), lag: (i) => (offs[i] / speed) * 1000,
        legEnd: (m, g, L) => (m.pair && g < LL.length - 1 ? reach(X, m, L) : true),
      });
      await extras;
      X.done = true;
      await X.fans;
      const { griller: g, kid } = X;
      if (sc === "marcha" && X.seq % 2 && g) await slice(X, g, await dropAt(X, member(X, "vizB", { out: -1 }), g.G.L, g.G.nx, 1));
      else if (sc === "marcha") await kidCoin(X, kid, "vizA");
      await Promise.all(X.M.filter((m) => !m.gone && m.a.el.isConnected && (m.altar || m.out)).map((m, i) => C.wait(i * 250).then((ok) => ok && leave(X, m))));
    } catch (e) { if (e !== STOP) throw e; }
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.sa || (run.sa = { seq: 0 });
  const seq = st.seq++, P = plan(ctx, seq, innerWidth < 600), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  setup(run, S, ctx, P, st);
  const X = { run, S, ctx, P, st, side: seq % 2 ? -1 : 1, seq, look };
  await (GROUP.includes(P.scene) ? procession(X) : stageScene(X));
  await run.sleep(1200);
}

defineSeason({
  id: "santo-antonio-pt",
  name: "Santo António",
  cultures: ["portugal"],
  date: DATE.fixed(6, 12, 6, 13),
  region: "Lisbon",
    parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "a marcher under a lantern arch", select: '[data-sf-actor="marcher"]' },
    decor: { name: "the doorstep altar", id: "trono", min: 1 },
  },
  internals: {
    LIT, ART, GRELHA, GRILL_STATES, TRONO, PAPEIS, ENFEITES, CHAMAS, HAND, F, NAMES,
    sceneOf, stageAt, stage0At, coinsAt, grillAt, tableAt, table0At, garlandsAt, garlands0At, potsAt, pots0At, plan,
  },
});
