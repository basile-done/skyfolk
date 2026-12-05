// madeiro-pt: Madeiro de Natal (Beira Interior, 24–25 Dec; 22–23 Dec: a trunk, then a great root, hauled in on a cart while the bell rings; 24 Dec: the pile stacked in the churchyard, lit in the evening; 25 Dec: the village round the embers all night and all day, a story, a child in a blanket, the jug on the step; 26 Dec: embers and a charred piece carried home, ash on the field; embers and a steady glow only)

// ---- art
const MD_PAL = { ...PAL, ...EMBER, X: "#c8432b", C: "#3a2216", G: "#a9a49c", M: "#77736d", Z: "#b08a3a", T: "#b8623a", t: "#8a4526", f: "#f0e4c8" };
const pal = (o) => ({ ...MD_PAL, ...o });
const MOCO_A = pal({ N: PAL.b, P: PAL.e, p: "#2f7038", J: PAL.e });
const MOCO_B = pal({ N: PAL.k, P: PAL.u, p: "#1f4580", J: PAL.y });
const VELHO_P = pal({ N: PAL.k, P: PAL.a, p: "#45301b", J: EMBER.A });
const MULHER_P = pal({ N: "#f0e4c8", P: PAL.u, p: "#1f4580", J: PAL.u });
const KID_P = pal({ N: PAL.y, P: "#2f7038", p: "#245a2c", J: "#2f7038" });

const pen = (g) => [(a, b, c) => px(g, a, b, c), (a, b, y, c) => hl(g, a, b, y, c)];
function line(g, x0, y0, x1, y1, ch) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) px(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
}
function adult(o = {}) {
  const g = grid(14, 22), [P, H] = pen(g), k = o.kind || "moco", dy = o.sit ? 4 : o.low || 0;
  H(6, 9, 1 + dy, "N"); H(5, 10, 2 + dy, "N");
  if (k !== "mulher") P(11, 2 + dy, "N");
  for (let y = 3; y <= 6; y++) H(5, 10, y + dy, "s");
  if (k === "mulher") { for (let y = 3; y <= 6; y++) P(5, y + dy, "N"); H(6, 9, 7 + dy, "N"); }
  const ey = (o.up ? 3 : 4) + dy;
  P(7, ey, "k"); P(9, ey, "k");
  if (k === "velho") { P(8, ey + 2, "n"); P(9, ey + 2, "n"); }
  const top = 7 + dy + (k === "mulher" ? 1 : 0), bot = o.sit ? 18 : Math.min((k === "velho" ? 17 : k === "mulher" ? 18 : 14) + dy, 19);
  for (let y = top; y <= bot; y++) { H(4, 9, y, "P"); P(4, y, "p"); }
  if (k === "mulher") {
    for (let y = top; y <= top + 3; y++) for (let x = 3; x <= 10; x++) P(x, y, (x + y) % 2 ? "y" : "b");
    if (!dy) for (let y = 15; y <= bot; y++) H(4, 9, y, "k");
  } else { H(5, 9, top, "J"); P(6, top + 1, "J"); P(6, top + 2, "J"); }
  if (k === "velho") { P(8, top + 1, "b"); P(8, top + 2, "b"); }
  if (o.sit) {
    H(6, 11, 17, "P"); H(6, 11, 18, "P"); H(10, 11, 19, "k"); H(10, 11, 20, "k"); H(10, 12, 21, "a");
    H(2, 7, 19, "a"); P(2, 20, "a"); P(2, 21, "a"); P(7, 20, "a"); P(7, 21, "a"); P(5, 20, "a"); P(5, 21, "a");
  } else if (dy) { H(4, 10, 20, "k"); H(3, 5, 21, "a"); H(9, 11, 21, "a"); }
  else if (o.legs === "tuck") { const t = Math.min(bot + 1, 19); H(5, 10, t, "k"); H(5, 6, t + 1, "k"); H(9, 10, t + 1, "k"); H(5, 7, t + 2, "a"); H(9, 11, t + 2, "a"); }
  else {
    const [a, b] = o.legs || [0, 0], ls = bot + 1;
    for (let y = ls; y <= 20; y++) { const t = (y - ls) / Math.max(1, 20 - ls), A = Math.round(a * t), B = Math.round(b * t); H(5 + A, 6 + A, y, "k"); H(8 + B, 9 + B, y, "k"); }
    H(5 + a, 7 + a, 21, "a"); H(8 + b, 10 + b, 21, "a");
  }
  const ay = dy;
  switch (o.arm) {
    case "out": H(10, 12, 8, "P"); P(13, 8, "s"); H(1, 3, 8, "P"); P(0, 8, "s"); break;
    case "carry": H(10, 12, 10 + ay, "P"); P(13, 10 + ay, "s"); break;
    case "up": P(10, 7, "P"); P(3, 7, "P"); for (let y = 3; y <= 6; y++) { P(11, y, "P"); P(2, y, "P"); } P(11, 2, "s"); P(2, 2, "s"); break;
    case "palm": H(10, 11, 9 + ay, "P"); P(12, 8 + ay, "s"); P(13, 8 + ay, "s"); break;
    case "sky": P(10, 8 + ay, "P"); P(11, 7 + ay, "P"); P(12, 6 + ay, "s"); P(13, 5 + ay, "s"); break;
    case "low": for (let y = 8; y <= 12; y++) P(10 + (y > 10 ? 1 : 0), y + ay, "P"); P(11, 13 + ay, "s"); break;
    case "brow": for (let y = 4; y <= 8; y++) P(11, y, "P"); H(7, 11, 3, "P"); P(10, 8, "P"); break;
    case "swing": P(3, 8, "P"); P(2, 9, "P"); P(1, 10, "P"); P(0, 11, "s"); for (let y = 8; y <= 12; y++) P(10, y, "P"); P(10, 13, "s"); break;
    case "rope": line(g, 9, 8, 0, 11, "l"); P(10, 8, "P"); P(11, 8, "s"); P(11, 9, "s"); break;
    case "knees": P(10, 12, "P"); P(11, 13, "P"); P(12, 14, "P"); P(13, 15, "s"); break;
    case "tell": P(10, 12, "P"); P(11, 11, "P"); P(12, 10, "s"); P(12, 9, "s"); break;
    case "wide": H(10, 12, 13, "P"); P(13, 12, "s"); H(1, 3, 13, "P"); P(0, 12, "s"); break;
    default: for (let y = 8; y <= 12; y++) P(10, y + ay, "P"); P(10, 13 + ay, "s");
  }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const body = (o, list) => [...W4.map((legs) => adult({ ...o, legs, arm: o.walkArm })), adult({ ...o, legs: "tuck", arm: o.walkArm }), adult({ ...o, legs: [-2, 2], arm: "out" }), ...list.map((x) => adult({ ...o, ...x }))];
const MOCO = body({}, [{}, { low: 5, arm: "low" }, { arm: "carry" }, { arm: "up" }, { arm: "palm" }, { up: 1, arm: "sky" }, { arm: "brow" }]);
const PUXA = [...body({ walkArm: "rope" }, [{ legs: [-2, 1], arm: "rope" }]), ...MOCO.slice(7)];
const VELHO = body({ kind: "velho" }, [{}, { arm: "palm" }, { sit: 1, arm: "knees" }, { sit: 1, arm: "tell" }, { sit: 1, arm: "wide" }, { up: 1, arm: "sky" }]).map((f) => f.slice(1));
const MULHER = body({ kind: "mulher" }, [{}, { arm: "palm" }, { arm: "carry" }, { low: 5, arm: "low" }, { arm: "swing" }, { up: 1, arm: "sky" }]).map((f) => f.slice(1));

function child(o = {}) {
  const g = grid(12, 17), [P, H] = pen(g);
  if (o.wrap) {
    const dy = o.wrap === "wide" ? 3 : 4;
    H(4, 8, dy, "N"); H(3, 9, 1 + dy, "N");
    for (let y = 2; y <= 4; y++) H(4, 8, y + dy, "s");
    if (o.wrap === "wide") { H(4, 5, 2 + dy, "k"); H(7, 8, 2 + dy, "k"); H(4, 5, 3 + dy, "k"); H(7, 8, 3 + dy, "k"); P(6, 3 + dy, "s"); }
    else if (o.wrap === "shut") { H(4, 5, 3 + dy, "k"); H(7, 8, 3 + dy, "k"); }
    else { P(5, 3 + dy, "k"); P(7, 3 + dy, "k"); }
    for (let y = 8; y <= 16; y++) H(y === 8 || y === 16 ? 2 : 1, y === 8 || y === 16 ? 9 : 10, y, y % 2 === 0 && y > 9 && y < 15 ? "f" : "l");
    return out(g);
  }
  H(4, 8, 0, "N"); H(3, 9, 1, "N"); P(3, 2, "N");
  for (let y = 2; y <= 4; y++) H(4, 9, y, "s");
  H(4, 8, 5, "s");
  const ey = o.up ? 2 : 3;
  P(6, ey, "k"); P(8, ey, "k");
  for (let y = 6; y <= 11; y++) { H(3, 8, y, "P"); P(3, y, "p"); }
  if (o.legs === "tuck") { H(4, 8, 12, "k"); H(4, 5, 13, "k"); H(7, 8, 13, "k"); H(4, 6, 14, "b"); H(7, 9, 14, "b"); }
  else {
    const [a, b] = o.legs || [0, 0];
    for (let y = 12; y <= 15; y++) { const t = (y - 12) / 3; H(4 + Math.round(a * t), 5 + Math.round(a * t), y, "k"); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, "k"); }
    H(4 + a, 6 + a, 16, "b"); H(7 + b, 9 + b, 16, "b");
  }
  switch (o.arm) {
    case "out": H(9, 10, 7, "P"); P(11, 7, "s"); H(1, 2, 7, "P"); P(0, 7, "s"); break;
    case "palm": H(9, 10, 8, "P"); P(11, 7, "s"); break;
    case "point": P(9, 6, "P"); P(10, 5, "P"); P(10, 4, "P"); P(11, 3, "s"); break;
    default: for (let y = 7; y <= 9; y++) P(9, y, "P"); P(9, 10, "s");
  }
  return out(g);
}
const KID = [...W4.map((legs) => child({ legs })), child({ legs: "tuck" }), child({ legs: [-2, 2], arm: "out" }), child({}), child({ arm: "palm" }),
  child({ wrap: "eyes" }), child({ wrap: "wide" }), child({ wrap: "shut" }), child({ up: 1, arm: "point" })];

function eyesOf(f) {
  for (let y = f.length - 1; y >= 0; y--) { const i = f[y].indexOf("sksk"); if (i >= 0 && f[y][i + 4] === "s") return [y, i + 1]; }
  return null;
}

function wheel(g, x0, y0, f) {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const r = Math.hypot(x - 3.5, y - 3.5); if (r > 2.5 && r <= 4) px(g, x0 + x, y0 + y, r > 3.3 ? "A" : "a"); }
  for (let k = 0; k < 4; k++) {
    const t = ((f * 22.5 + k * 90) * Math.PI) / 180;
    for (const s of [1, 2]) px(g, Math.round(x0 + 3.5 + Math.cos(t) * s - 0.5), Math.round(y0 + 3.5 + Math.sin(t) * s - 0.5), "l");
  }
}
function cart(load, f, nose = 0) {
  const g = grid(34, 14), [P, H] = pen(g);
  H(6, 25, 6, "l"); H(6, 25, 7, "b");
  line(g, 26, 7, 32, 3 + nose, "a"); line(g, 27, 6, 33, 2 + nose, "l");
  if (load === "tronco") {
    for (let y = 1; y <= 5; y++) for (let x = 1; x <= 30; x++) P(x, y, y === 1 || y === 5 || (x + 2 * y) % 6 === 0 ? (y === 1 ? "a" : "C") : "a");
    H(29, 30, 2, "f"); P(29, 3, "f"); P(30, 3, "l"); H(29, 30, 4, "f"); P(12, 0, "a"); P(13, 0, "C");
  } else if (load === "raiz") {
    for (let y = 0; y <= 5; y++) H(13, 25, y, (y + 1) % 3 ? "a" : "C");
    for (let y = 1; y <= 4; y++) P(25, y, "f"); P(24, 2, "f"); P(24, 3, "f"); P(25, 2, "l");
    line(g, 13, 0, 7, 0, "a"); line(g, 13, 2, 5, 3, "C"); line(g, 13, 3, 8, 5, "a"); line(g, 13, 4, 4, 1, "a"); line(g, 13, 1, 9, 2, "C");
  }
  wheel(g, 12, 6, f);
  return out(g);
}
const cartSheet = (load) => [0, 1, 2, 3].map((f) => cart(load, f)).concat([cart(load, 0), cart(load, 0, 1), cart(null, 0), cart(null, 0), cart(null, 2)]);
const CARRO = cartSheet("tronco"), CARRO_RAIZ = cartSheet("raiz");

const PS = { build0: 0, build1: 1, build2: 2, laid: 3, flames: [4, 3], embers: 7, bed: 8, dying: 9, ash: 10 };
function logH(g, x0, x1, y0, th, end) {
  for (let y = y0; y < y0 + th; y++) for (let x = x0; x <= x1; x++) px(g, x, y, y === y0 + th - 1 || (x + 2 * y) % 6 === 0 ? "C" : "a");
  for (let y = y0 + 1; y < y0 + th - 1; y++) px(g, end, y, "f");
  px(g, end, y0 + Math.floor(th / 2), "l");
}
function disc(g, x0, y0) { for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { const r = Math.hypot(x - 2, y - 2); if (r <= 2.3) px(g, x0 + x, y0 + y, r > 1.6 ? "a" : r < 0.5 ? "l" : "f"); } }
function rootOn(g, x0, y0) {
  for (let y = 0; y < 5; y++) hl(g, x0, x0 + 8, y0 + y, (y + x0) % 3 ? "a" : "C");
  for (let y = 1; y < 4; y++) px(g, x0 + 8, y0 + y, "f");
  line(g, x0, y0, x0 - 4, y0 - 3, "a"); line(g, x0 + 2, y0, x0, y0 - 4, "C"); line(g, x0, y0 + 2, x0 - 5, y0 + 1, "a"); line(g, x0 + 4, y0, x0 + 5, y0 - 3, "a");
}
const hw = (y, y0, w0, w1) => w0 + ((y - y0) * (w1 - w0)) / (23 - y0);
function cone() {
  const g = grid(34, 24);
  for (let y = 0; y < 24; y++) { const h = hw(y, 0, 1.5, 17); for (let x = Math.round(17 - h); x < Math.round(17 + h); x++) px(g, x, y, "C"); }
  for (const bx of [1, 6, 11, 16, 21, 26, 31]) { const tx = 17 + Math.round((bx - 17) * 0.12); line(g, bx, 23, tx, 1, "a"); line(g, bx + 1, 23, tx + 1, 2, bx % 2 ? "b" : "a"); }
  for (const bx of [3, 13, 23, 30]) { px(g, bx, 22, "f"); px(g, bx + 1, 22, "f"); px(g, bx, 21, "l"); }
  line(g, 15, 2, 10, 0, "a"); line(g, 15, 3, 9, 3, "C"); line(g, 16, 1, 13, 0, "a");
  return g;
}
function flamesIn(lean) {
  const g = cone();
  for (const [cx, cy, h] of [[9, 20, 4], [17, 16, 5], [25, 20, 3]]) for (let i = 0; i < h; i++) {
    const y = cy - i, x = cx + Math.round((lean * i) / h), w = i < 2 ? 2 : 1;
    for (let k = 0; k < w; k++) px(g, x + k, y, i >= h - 1 || (i > 1 && k) ? "F" : "E");
  }
  return out(g);
}
function mound(y0, w0, lit) {
  const g = grid(34, 24);
  for (let y = y0; y < 24; y++) {
    const h = hw(y, y0, w0, 16.5), x0 = Math.round(17 - h), x1 = Math.round(17 + h) - 1;
    for (let x = x0; x <= x1; x++) {
      const rim = x === x0 || x === x1 || y === y0 || y === 23, n = (x * 7 + y * 3) % 5;
      px(g, x, y, lit === 2 ? (rim ? "A" : n === 0 ? "F" : n < 3 ? "E" : "X") : lit === 1 ? (rim || n > 1 ? (n % 2 ? "A" : "H") : n ? "A" : "E") : (x + y) % 3 ? "A" : "H");
    }
  }
  return g;
}
const PILHA = (() => {
  const f0 = grid(34, 24); logH(f0, 2, 31, 18, 6, 31); px(f0, 12, 17, "a"); px(f0, 13, 17, "C");
  const f1 = out(f0).map((r) => r.split("")); rootOn(f1, 18, 14);
  const f2 = grid(34, 24); logH(f2, 1, 32, 19, 5, 32); for (const x of [4, 14, 24]) disc(f2, x, 14); logH(f2, 6, 27, 10, 4, 27); rootOn(f2, 13, 7);
  const slump = (() => {
    const g = grid(34, 24);
    for (let y = 10; y < 24; y++) { const h = hw(y, 10, 4, 17); for (let x = Math.round(17 - h); x < Math.round(17 + h); x++) px(g, x, y, y > 12 && (x * 5 + y * 3) % 4 === 0 ? ["E", "X", "F", "E"][(x + y) % 4] : (x + y) % 5 ? "C" : "a"); }
    for (const bx of [4, 12, 22, 29]) line(g, bx, 23, 17 + Math.round((bx - 17) * 0.3), 12, "a");
    for (let y = 8; y <= 11; y++) { px(g, 13, y, "C"); px(g, 21, y + 1, "C"); }
    return out(g);
  })();
  const bed = mound(15, 6, 2), dying = mound(15, 6, 1), ash = mound(19, 8, 0);
  for (const [x, y] of [[6, 18], [23, 19]]) for (let k = 0; k < 15; k++) { px(bed, x + (k % 5), y + Math.floor(k / 5), "C"); px(dying, x + (k % 5), y + Math.floor(k / 5), "C"); }
  for (let y = 15; y < 20; y++) hl(ash, 14, 19, y, y === 15 ? "a" : "C");
  return [out(f0), out(f1), out(f2), out(cone()), flamesIn(-1), flamesIn(0), flamesIn(1), slump, out(bed), out(dying), out(ash)];
})();

function church(sw) {
  const g = grid(30, 30), [P, H] = pen(g);
  for (let y = 1; y <= 4; y++) H(14, 15, y, "M"); H(12, 17, 2, "M");
  for (let y = 5; y <= 25; y++) {
    const half = y < 12 ? 4 : y < 18 ? 4 + Math.round(((y - 11) * 7) / 6) : 11;
    for (let x = 15 - half; x < 15 + half; x++) {
      const joint = (y % 4 === 3 && y > 12) || (y > 12 && (x + (Math.floor(y / 4) % 2) * 2) % 4 === 0);
      P(x, y, x === 14 + half ? "M" : joint ? "M" : "G");
    }
  }
  for (let y = 7; y <= 11; y++) H(13, 16, y, "k"); H(14, 15, 6, "k");
  const b = 13 + sw;
  P(14, 7, "a"); P(15, 7, "a"); H(b + 1, b + 2, 8, "Z"); H(b, b + 3, 9, "Z"); H(b, b + 3, 10, "Z"); P(b + 1 + (sw > 0 ? 1 : 0), 11, "a");
  H(13, 15, 13, "M"); P(13, 14, "M"); P(15, 14, "M"); H(13, 15, 15, "M");
  for (let y = 17; y <= 25; y++) H(y === 17 ? 13 : 12, y === 17 ? 16 : 17, y, y === 17 ? "a" : (y + 1) % 3 ? "b" : "a");
  for (let y = 18; y <= 25; y++) P(14, y, "a"); P(13, 21, "k"); P(16, 21, "k");
  H(2, 27, 26, "G"); H(2, 27, 27, "M"); H(0, 29, 28, "G"); H(0, 29, 29, "M");
  return out(g);
}
const IGREJA = [church(0), church(-1), church(1)];

const TORO = [[".aaaaaaaa.", "faaCaaaCaa", "faaaaaaaaa", ".aaaaCaaa."], ["..........", "bbbbbbbb..", "..........", ".........."]];
const JARRO = ["TTTT..", ".TTt..", "TTTTTT", "TfTTtT", "TfTTtT", "TTTTT.", ".TTt..", ".ttt.."];
const PAN = (fill) => [".........", ".........", ".......a.", fill ? "AEFE..a.." : "......a..", "ACCCCAa..", "AAAAAA...", ".AAAA....", "........."];
const BUCKET = (full) => ["..kkkkk..", ".k.....k.", full ? ".kHHHHHk." : ".k.....k.", full ? "AAHHHHHAA" : "AAAAAAAAA", ".AAAAAAA.", ".AAAAAAA.", "..AAAAA..", "........."];
const VASILHA = [PAN(0), PAN(1), BUCKET(1), BUCKET(0)];
const TICAO = [[".CCCCCC.", "CaaCaaCE", "CaCaaaCE", ".CCCCCC."], [".CCCCCC.", "CaaCaaCA", "CaCaaaCA", ".CCCCCC."]];
const MANTA = ["llllllll", "ffffffff", "llllllll", "ffffffff", "llllllll"];
const DLIM = ["Z..Z.", ".Z..Z", ".Z..Z", ".Z..Z", "Z..Z."];

const art = (frames, o) => ({ frames, pal: MD_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const snow = (f) => over(snowTop(f, { rel: true })), shades = (f, skip) => over(shadesOn(f, (g, i) => { const e = i !== skip && eyesOf(g); return e ? [e[0], e[1] - 1, e[1] + 3] : null; }));
const ART = {
  mocoA: art(MOCO, { pal: MOCO_A }), mocoB: art(MOCO, { pal: MOCO_B }), puxaA: art(PUXA, { pal: MOCO_A }), puxaB: art(PUXA, { pal: MOCO_B }),
  velho: art(VELHO, { pal: VELHO_P }), mulher: art(MULHER, { pal: MULHER_P }), crianca: art(KID, { pal: KID_P }),
  mocoSnow: snow(MOCO), velhoSnow: snow(VELHO), mulherSnow: snow(MULHER), criancaSnow: snow(KID),
  mocoShades: shades(MOCO, 7), velhoShades: shades(VELHO), mulherShades: shades(MULHER, 9), criancaShades: shades(KID, 10),
  carro: art(CARRO), carroRaiz: art(CARRO_RAIZ), pilha: art(PILHA), igreja: art(IGREJA),
  toro: art(TORO), jarro: art([JARRO]), vasilha: art(VASILHA), ticao: art(TICAO), manta: art([MANTA]), dlim: art([DLIM]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const WILD = (f) => f === "storm" || f === "exceptional";
const PH = ["dawn", "morning", "afternoon", "dusk", "night"];
const cell = (ctx) => (ctx.phase === "night" && ctx.rising === true ? 0 : PH.indexOf(ctx.phase) + 1 || 3);
const dayKey = (ctx) => (ctx.part === "lead" ? (ctx.daysToDay === 1 || (ctx.daysToDay == null && ctx.dayIndex >= 1) ? "lead1" : "lead0") : ctx.part === "after" ? "after" : ctx.dayIndex >= 1 ? "day1" : "day0");
const LEAD = ["cedo", "sair", "puxar", "puxar", "puxar", "serao"];
const TABLE = {
  lead0: LEAD, lead1: LEAD,
  day0: ["guardar", "empilhar", "empilhar", "empilhar", "esperar", "acender"],
  day1: ["vigilia", "aurora", "visita", "alimentar", "roda", "roda"],
  after: ["ultimos", "brasas", "brasas", "cinzas", "cinza", "cinza"],
};
const sceneOf = (ctx) => TABLE[dayKey(ctx)][cell(ctx)];
const PILE = { lead0: [null, null, null, 0, 0, 0], lead1: [0, 0, 0, 1, 1, 1], day0: [1, 1, 2, 2, 3, 3], day1: [7, 7, 7, 7, 7, 8], after: [8, 8, 9, 9, 10, 10] };
const PMAX = { lead0: [null, null, 0, 0, 0, 0], lead1: [0, 0, 1, 1, 1, 1], day0: [1, 2, 2, 3, 3, 3], day1: [7, 7, 7, 7, 7, 8], after: [8, 8, 9, 10, 10, 10] };
const pileAt = (ctx) => PILE[dayKey(ctx)][cell(ctx)];
const pileMax = (ctx) => PMAX[dayKey(ctx)][cell(ctx)];
const rank = (f) => (f >= 4 && f <= 6 ? 4 : f);
const jugAt = (ctx) => dayKey(ctx) === "day1" || (dayKey(ctx) === "day0" && cell(ctx) >= 4);
const glowOf = (ctx) => {
  if (ctx.band === "hot") return 80;
  const g = ctx.phase === "dusk" || ctx.phase === "night" ? 120 : 80;
  return Math.round(Math.min(130, g * (ctx.family === "rain" ? 0.8 : ctx.family === "fog" ? 1.2 : 1)));
};
const skyLook = (ctx) => (["rain", "storm", "snow", "exceptional"].includes(ctx.family) ? "palm" : ctx.band === "freezing" || ctx.band === "cold" ? "warm" : "nod");
const ringFor = (width, band) => Math.min(6, (width < 260 ? 2 : width < 340 ? 3 : width < 460 ? 4 : 5) + (band === "freezing" ? 1 : 0));
function ringAt(cx, lo, hi, n, back = 0, first = 1, windy = false) {
  const outp = [], sides = windy ? [-1] : [first, -first];
  for (const dist of [46, 64, 82, 100, 118, 136]) for (const s of sides) { const x = cx + s * (dist + back); if (x >= lo && x <= hi) outp.push(x); }
  return outp.slice(0, n);
}
const brandOk = (ctx) => ctx.family === "storm" && (dayKey(ctx) === "day1" || ctx.part === "after");
const brandDue = (ctx, st = {}) => brandOk(ctx) && (st.sinceBrand == null || st.sinceBrand >= 3) && (st.nBrands || 0) < 2;
const BACK = { freezing: 0, cold: 0, cool: 4, mild: 8, warm: 14, hot: 20 };
function plan(ctx, seq = 0) {
  seq = Number.isInteger(seq) && seq >= 0 ? seq : 0;
  const f = ctx.family, b = ctx.band, wild = WILD(f), sit = !(f === "rain" || wild), hot = b === "warm" || b === "hot";
  return {
    scene: sceneOf(ctx), pileF: pileAt(ctx), pileMax: pileMax(ctx), jug: jugAt(ctx), glow: glowOf(ctx),
    ring: b === "freezing" ? 1 : 0, back: f === "snow" ? 0 : BACK[b] != null ? BACK[b] : 8,
    scale: b === "warm" ? 0.85 : b === "hot" ? 0.7 : 1,
    flames: !wild, tries: f === "rain" || f === "snow" ? 2 : 1, sit, wrap: sit && !hot,
    stopN: wild ? 0 : hot ? 2 : 1, cheer: !wild, scatter: !wild, short: wild, brand: brandOk(ctx),
    warm: b === "freezing" || b === "cold", palms: !hot, look: skyLook(ctx),
    windy: windOf(ctx) === 2, song: seq % 2 === 1, haulNow: seq % 2 === 0, slow: f === "rain" ? 0.85 : 1,
    slip: !!LOOKS.of(ctx).slip,
  };
}

// ---- positions (px in an actor's box)
const JUG_AT = [18, 14], PAN_AT = [16, 12], TICAO_AT = [16, 17];
const LOG = ["toro", 0, [14, 15]], STICK = ["toro", 1, [10, 12]], WRAP = ["manta", 0, [2, 11]];
const POSE = { moco: { bend: 7, palm: 10, sky: 11 }, velho: { bend: 7, palm: 7, sky: 11 }, mulher: { bend: 9, palm: 7, sky: 11 }, crianca: { bend: 7, palm: 7, sky: 11 } };
const pz = (m, k) => (m.kind === "crianca" && m.st >= 8 ? (m.st === 10 ? 10 : 9) : (POSE[m.kind] || {})[k] || m.st);
const STOP = {}, $ = async (p) => { if (!(await p)) throw STOP; return true; };
const guard = (f) => f().catch((e) => { if (e !== STOP) throw e; });
const hold = (C, m, ms, f, d) => $(C.hold([[m.a, f, d]], ms));
const toward = (X, m) => Math.sign(X.cx - m.a.x) || 1, away = (X, m) => Math.sign(m.x - X.cx) || 1;
const fadeIn = (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" });
const fadeOut = (g) => g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 2000, fill: "forwards" }).finished;
const setDecor = (d, k, v) => { if (d && !d.dead && d.data[k] !== v) { d.data[k] = v; DECOR.redraw(d); } };

// ---- the pile and the church
const FW = 104, FH = 66;
function layFire(run, S, st, card, P, f) {
  const k = st.small ? 0.75 : 1, w = Math.round(FW * k), h = Math.round(FH * k), sp = S.pilha;
  st.fire = emberFire(run, card, {
    id: "madeiro", sprite: sp, frames: PS, lit: PILHA, state: f, scale: P.scale * k, glow: P.glow,
    at: st.flip ? 0.58 : 0.42, w, h, glowAt: [sp.w / 2, sp.h * 0.72],
    lean: (c) => EMBER_LEAN[windOf(c)], grow: fadeIn, leave: fadeOut, data: { jug: false },
    more: (box) => (box.data.jug ? frameHtml(S.jarro, 0, st.flip ? 0 : w - S.jarro.w, h - S.jarro.h) : ""),
  });
}
const BELL = [31, 24];
function layChurch(run, S, st, card, all) {
  const sp = S.igreja, ok = (c) => c.room == null || c.room >= 64;
  let c = card, at = st.flip ? 0.15 : 0.85;
  if (!(card.width >= 340 && ok(card))) {
    c = byTop(all, (q) => q.el !== card.el && q.el !== ownCard(run) && q.width >= 110 && ok(q)).sort((a, b) => Math.abs(a.top - card.top) - Math.abs(b.top - card.top))[0];
    at = 0.5;
  }
  if (!c) return;
  st.churchEl = c.el;
  st.churchOn = c.el === card.el;
  st.adro = run.decorate({
    id: "adro", zone: "centre-top", at, w: sp.w, h: sp.h, inset: 6, sink: 2, data: { f: 0, jug: false }, pick: (cs) => cs.filter((q) => q.el === c.el), grow: fadeIn, leave: fadeOut,
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { cls: "md-bell" }) + (box.data.jug ? frameHtml(S.jarro, 0, 40, 54 - S.jarro.h, { cls: "md-jug" }) : ""); },
  });
}
function setup(run, S, ctx, P, st) {
  const all = DECOR.forDecor(run.owner);
  if (!st.fireEl) {
    const card = pickCard(all, 220, { room: 64, own: ownCard(run) });
    if (!card) return;
    st.fireEl = card.el;
    st.flip = Math.random() < 0.5;
    st.small = card.room != null && card.room < 66;
    layChurch(run, S, st, card, all);
  }
  const card = all.find((c) => c.el === st.fireEl);
  let f = P.pileF;
  if (f == null) return;
  if (f === 3 && st.lit) f = PS.embers;
  if (!st.fire || st.fire.dead) { if (card && !st.fire) layFire(run, S, st, card, P, f); }
  else {
    const d = st.fire, k = st.small ? 0.75 : 1;
    if (d.data.scale !== P.scale * k || d.data.glow !== P.glow) { d.data.scale = P.scale * k; d.data.glow = P.glow; if (!d.leaving) DECOR.redraw(d); }
    if (rank(f) > rank(d.data.f)) emberSet(run, d, f);
  }
  const jug = P.jug && (P.scene !== "esperar" || st.jugDone);
  if (jug) { st.jugDone = true; putJug(st); }
}
const putJug = (st) => setDecor(st.churchOn ? st.adro : st.fire, "jug", true);
const pileF = (st) => (st.fire && !st.fire.dead ? st.fire.data.f : null);
async function growPile(X, max) {
  const { run, st, S, P } = X, f = pileF(st);
  if (f == null && max != null && !st.fire) {
    const card = DECOR.forDecor(run.owner).find((c) => c.el === st.fireEl);
    if (card) layFire(run, S, st, card, P, max);
    return true;
  }
  if (f != null && max != null && f < max && f < PS.laid) return emberSet(X.run, X.st.fire, f + 1);
  return true;
}
async function ringBell(X, ms) {
  const { run, st, S } = X, d = st.adro;
  for (let t = 0, i = 0; t < ms; t += 450, i++) {
    const box = d && !d.dead && firstBox(d), el = box && box.el.querySelector(".md-bell");
    if (!el) return true;
    d.data.f = [1, 0, 2, 0][i % 4];
    setFrame(el, S.igreja, d.data.f);
    if (i % 2 === 0) rise(run, box.el, S.dlim, BELL[0] + (i % 4 ? 14 : -14), BELL[1], { up: 6, ms: 1400, dx: 0 });
    if (!(await run.sleep(450))) return false;
  }
  return true;
}
function fireX(run, st) {
  const b = firstBox(st.fire);
  if (b) return b.x + b.w / 2;
  const c = fireCard(run, st);
  return c ? c.l + c.width * (st.flip ? 0.58 : 0.42) : null;
}
const smokeAt = (X, n = 2) => {
  const b = firstBox(X.st.fire);
  if (b) puff(X.run, b.x + b.w / 2, b.y + b.h - 30, { n, spread: 10, colour: EMBER.H, dy: -8, dx: EMBER_LEAN[windOf(X.ctx)], ms: 1800, parent: X.st.fire.g });
};

// ---- the people
const NAMES = { moco: { name: "moco" }, velho: { name: "velho" }, mulher: { name: "mulher" }, crianca: { name: "crianca" }, carro: { name: "carro" } };
function member(X, spec) {
  const { C, S, run, look } = X, kind = spec.kind, kid = kind === "crianca", k = (look.hurry ? LOOKS.HURRY : 1) * (spec.k || 1);
  const sp = S[spec.sheet || (kind === "moco" ? spec.pal || "mocoA" : kind)], base = kind === "moco" ? "moco" : kind;
  const a = C.actor(sp, NAMES[kind].name, { speed: (spec.speed || 62) * k, cycle: (spec.cycle || 480) / k, dress: kind === "carro" ? null : (el) => LOOKS.dress(run, el, look, {
    umbrella: kid ? [3, -17] : [4, -12], strips: { snow: S[base + "Snow"], shades: S[base + "Shades"] }, glow: 90, mouth: kid ? [6, 10] : [8, 11],
  }) });
  const m = { ...spec, a, X, st: spec.st != null ? spec.st : kind === "carro" ? 4 : 6 };
  if (spec.carry) m.prop = wearFrame(a.el, S[spec.carry[0]], spec.carry[2][0], spec.carry[2][1], spec.carry[0], spec.carry[1]);
  return m;
}
function step(m, L, x) {
  const { C } = m.X, p = C.walk(m.a, L, x, m.a.speed);
  if (Array.isArray(m.walkF)) C.cycle(m.a, m.walkF[0], m.walkF[1], m.a.cycle);
  else if (m.walkF != null) C.pose(m.a, m.walkF);
  return p;
}
async function walkTo(X, m, from, upto, x) {
  const { C, legs } = X;
  for (let i = from; i <= upto; i++) {
    const L = legs[i], end = i === upto ? onLeg(L, x) : L.x1, d = legDir(L);
    if (i > from) { await $(C.jump(m.a, L.x0, L.y, 30 + Math.abs(L.x0 - m.a.x) * 0.15, m.jf != null ? m.jf : 4)); C.land(m.a, L); }
    for (const s of m.stops || []) if (s.leg === i && (s.x - m.a.x) * d > 0 && (end - s.x) * d >= 0) { await $(step(m, L, s.x)); await $(s.act(m)); }
    if (m.slip && i === 0 && Math.abs(end - m.a.x) > 90) {
      m.slip = false;
      await $(step(m, L, m.a.x + d * 40));
      C.pose(m.a, 5, d);
      await $(C.move(m.a.el, [C.at(m.a, m.a.x, m.a.y), C.at(m.a, m.a.x + d * 30, m.a.y)], 650, "ease-out"));
      m.a.x += d * 30;
      await $(C.wait(200));
    }
    await $(step(m, L, end));
  }
  return true;
}
function fireRoute(run, st, side, max = 3) {
  if (!st.fireEl) return null;
  let legs = routeVia(run, { side, want: new Set([st.fireEl]), max, room: 48 }), k = legOnCard(legs, st.fireEl);
  if (k < 0) { legs = routeVia(run, { side, max, room: 48, start: st.fireEl }); k = legOnCard(legs, st.fireEl); }
  if (k < 0) { const c = fireCard(run, st); if (!c) return null; legs = [cardLeg(c, side)]; k = 0; }
  return { legs: legs.slice(0, k + 1), k };
}
const leave = (C, m, d) => { m.gone = true; return C.jump(m.a, d > 0 ? C.vw + m.a.w : -m.a.w, m.a.y + 100, 90, m.kind === "carro" ? 6 : 4); };
const goAll = (C, list, gap, dir, t0 = 0) => Promise.all(list.map((m, i) => m.gone || C.wait(t0 + i * gap).then((ok) => ok && leave(C, m, dir(m)))));
const bob = (run, m, v, o, ax = "Y") => run.fx(m.a.el.sq, v.map((y) => ({ transform: `translate${ax}(${y}px)` })), o);
const nod = (run, m) => bob(run, m, [0, 2, 0], { duration: 450 });
const hopUp = (run, m, h = 6) => bob(run, m, [0, -h, 0], { duration: 600, easing: "ease-out" });
const fireCard = (run, st) => DECOR.forPass(run.owner).find((q) => q.el === st.fireEl);
const ofKind = (M, ...k) => M.filter((m) => k.includes(m.kind) && !m.gone);
const one = (M, k) => ofKind(M, k)[0];
const grown = (M) => M.filter((m) => m.kind !== "crianca" && m.kind !== "carro" && !m.gone);
const toPlace = (X, m) => m.X.C.walk(m.a, X.L, m.x).then((ok) => ok && (m.X.C.pose(m.a, m.st, m.face), true));
const toEdge = (X, m) => X.C.walk(m.a, X.L, onLeg(X.L, X.cx + Math.sign(m.x - X.cx || 1) * 40));
async function bendAt(X, m, ms) {
  await $(toEdge(X, m));
  await $(X.C.hold([[m.a, pz(m, "bend"), toward(X, m)]], ms));
  if (m.prop) { m.prop.remove(); m.prop = null; }
  return true;
}
async function skyBeat(X, list) {
  const { C, P, run } = X;
  list = list.filter((m) => !m.gone);
  if (!list.length) return true;
  await $(C.hold(list.map((m) => [m.a, pz(m, "sky")]), P.look === "palm" ? 1200 : 800));
  if (P.look === "nod") list.forEach((m) => nod(run, m));
  else if (P.look === "warm") await $(C.hold(list.map((m) => [m.a, pz(m, "palm"), m.face]), 700));
  return C.hold(list.map((m) => [m.a, m.st, m.face]), 300);
}
const palms = (X, list, ms) => (X.P.palms ? X.C.hold(list.filter((m) => !m.gone).map((m) => [m.a, pz(m, "palm"), m.face]), ms) : X.C.wait(ms));
const settle = (X, M) => M.forEach((m) => !m.gone && X.C.pose(m.a, m.st, m.face));

async function atFire(X0, specs, act) {
  const { run, ctx, P, st, side } = X0, r = fireRoute(run, st, side), look = LOOKS.of(ctx), k0 = look.hurry ? LOOKS.HURRY : 1, cx = fireX(run, st);
  if (!r || cx == null) return stroll(X0, look);
  return castPass(run, { side, legs: r.legs, stand: 6, speed: 62 * k0, cycle: 480 / k0 }, async (C, legs) => {
    const L = legs[r.k], d = legDir(L);
    stretchLeg(L, cx - d * 200, cx + d * 160);
    const X = { ...X0, C, legs, k: r.k, look, L, d, cx };
    const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1), story = st.flip ? 1 : -1;
    const ring = specs.filter((s) => s.at == null), places = ringAt(cx, lo, hi, ring.length, P.back, story, P.windy);
    const mine = places.filter((x) => Math.sign(x - cx) === (P.windy ? -1 : story)), used = new Set();
    for (const s of ring) if (s.story && mine.length) { s.x = mine.shift(); used.add(s.x); }
    const rest = places.filter((x) => !used.has(x));
    for (const s of ring) if (s.x == null) s.x = rest.shift();
    const M = (X.M = specs.filter((s) => s.x != null || s.at != null).map((s) => {
      const m = member(X, s);
      m.x = s.at != null ? onLeg(L, cx + d * s.at) : s.x;
      m.face = Math.sign(cx - m.x) || 1;
      m.far = s.drop || (m.x - cx) * d > 0;
      return m;
    }));
    const go = async (m, i) => {
      if (!(await C.wait(m.lag != null ? m.lag : i * 1100))) return false;
      if (m.far) { if (!(await C.drop(m.a, L, m.x, m.face))) return false; }
      else { if (!(await C.drop(m.a, legs[0], legs[0].x0, legDir(legs[0])))) return false; await $(walkTo(X, m, 0, r.k, m.x)); }
      if (m.prop && m.seat) { m.prop.remove(); m.prop = null; }
      C.pose(m.a, m.st, m.face);
      return true;
    };
    return guard(async () => {
      if (!(await Promise.all(M.map(go))).every(Boolean)) return;
      if ((await act(X, M)) === false) return;
      if (P.brandNow) await brandBeat(X, one(M, "moco"), 0);
      await goAll(C, M, 250, (m) => Math.sign(m.x - cx) || -d);
    });
  });
}
function stroll(X0, look) {
  const { run, ctx, side } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C, look }, key = dayKey(ctx);
    const M = (key[0] === "l" ? [R("puxaA"), { kind: "carro" }, R("mocoB")] : key === "day0" ? [R("mocoA", { carry: LOG }), K_({ carry: STICK })]
      : key === "day1" ? [V_(), K_({ carry: WRAP })] : [W_({ carry: ["vasilha", 1, PAN_AT] })]).map((s) => member(X, s));
    await Promise.all(M.map((m, i) => C.wait(i * 800).then((ok) => ok && C.stroll(m.a, side, 10000))));
  });
}

// ---- the haul: o { load, haulers, pusher, wait (villagers), bell, last, stop }
const GAP = [0, 24, 70, 118];
async function haul(X0, o) {
  const { run, ctx, P, st, S } = X0, side = st.churchOn ? (st.flip ? -1 : 1) : X0.side, look = LOOKS.of(ctx), k0 = (look.hurry ? LOOKS.HURRY : 1) * P.slow, cx = fireX(run, st);
  let r = fireRoute(run, st, side);
  if (!r || cx == null) return stroll(X0, look);
  if (o.last) r = { legs: r.legs.slice(Math.max(0, r.k - o.last + 1)), k: Math.min(r.k, o.last - 1) };
  return castPass(run, { side, legs: r.legs, stand: 6, speed: 44 * k0, cycle: 620 / k0 }, async (C, legs) => {
    const L = legs[r.k], d = legDir(L), sp = 44 * k0;
    stretchLeg(L, cx - d * 220, cx + d * 160);
    const X = { ...X0, C, legs, k: r.k, look, L, d, cx };
    const head = onLeg(L, cx - d * 48), crew = [];
    for (let i = 0; i < o.haulers; i++) crew.push({ kind: "moco", sheet: i % 2 ? "puxaB" : "puxaA", st: 6, role: "hauler" });
    crew.push({ kind: "carro", sheet: o.load || "carro", role: "cart", st: o.load ? 4 : 6, walkF: o.load ? null : [7, 2], jf: o.load ? 4 : 6 });
    if (o.pusher) crew.push({ kind: "moco", pal: "mocoB", st: 6, role: "pusher", walkF: 8 });
    const big = crew.length > 4 ? 22 : 0, offs = crew.map((c, i) => (c.role === "cart" ? GAP[2] + big : c.role === "pusher" ? GAP[3] + big : i * GAP[1]));
    const L0 = legs[0], len0 = Math.abs(L0.x1 - L0.x0), stopsAt = o.stop && r.k > 0 && len0 >= 200 ? Array.from({ length: P.stopN }, (_, i) => L0.x0 + legDir(L0) * len0 * ((i + 1) / (P.stopN + 1))) : [];
    const M = (X.M = crew.map((c, i) => {
      const m = member(X, { ...c, speed: 44 * P.slow, cycle: 620 / P.slow }), t = trailSpot(legs, r.k, head, offs[i]);
      m.leg = t.leg; m.x = t.x; m.face = d; m.lag = (offs[i] / sp) * 1000;
      m.stops = stopsAt.map((x) => ({ leg: 0, x: x - legDir(L0) * offs[i], act: (q) => C.hold([[q.a, q.role === "pusher" ? 12 : q.role === "cart" ? (q.st === 4 ? 4 : 6) : 6]], 1200) }));
      m.slip = c.role === "pusher" && P.slip && r.k > 0;
      return m;
    }));
    const wait = (o.wait || []).map((s) => ({ ...s }));
    return guard(async () => {
      const far = ringAt(cx, Math.min(L.x0, L.x1), Math.max(L.x0, L.x1), 6, P.back, d).filter((x) => (x - cx) * d > 0);
      const V = wait.map((s, i) => { const m = member(X, s); m.x = far[i] != null ? far[i] : onLeg(L, cx + d * (60 + 18 * i)); m.face = -d; return m; });
      X.V = V;
      await Promise.all(V.map((m, i) => C.wait(i * 500).then((ok) => ok && C.drop(m.a, L, m.x, -d)).then((ok) => ok && (C.pose(m.a, m.st, -d), true))));
      const bell = o.bell && st.adro ? ringBell(X, 5000) : null;
      const kid = one(V, "crianca");
      if (kid && o.bell) C.hold([[kid.a, 11, st.adro ? Math.sign(adroX(st) - kid.a.x) || -d : -d]], 1800).then((ok) => ok && C.pose(kid.a, kid.st, -d));
      if (bell && ctx.family === "fog") await $(C.wait(1500));
      const go = async (m) => {
        if (!(await C.wait(m.lag))) return false;
        const dr = C.drop(m.a, legs[0], legs[0].x0, legDir(legs[0]));
        if (m.role === "cart") C.pose(m.a, m.st);
        if (!(await dr)) return false;
        if (m.walkF != null || m.role === "cart") C.pose(m.a, m.role === "pusher" ? 8 : m.st);
        await $(walkTo(X, m, 0, m.leg, m.x));
        C.pose(m.a, m.st, d);
        return true;
      };
      if (!(await Promise.all(M.map(go))).every(Boolean)) return;
      await bell;
      if (o.empty) return o.empty(X, M, V);
      return unload(X, M, V, o);
    });
  });
}
const adroX = (st) => { const b = firstBox(st.adro); return b ? b.x + b.w / 2 : 0; };
async function unload(X, M, V, o) {
  const { C, S, run, P, st, d } = X, cartM = M.find((m) => m.role === "cart"), lads = ofKind(M, "moco");
  lads.forEach((m) => { if (m.role === "hauler") C.swap(m.a, m.sheet === "puxaB" ? S.mocoB : S.mocoA); });
  const hs = lads.filter((m) => m.role === "hauler");
  await Promise.all(hs.map((m, i) => C.walk(m.a, X.L, onLeg(X.L, cartM.a.x + d * (40 + 16 * i))).then((ok) => ok && (C.pose(m.a, 6, -d), true))));
  const help = o.help ? ofKind(V, "mulher", "velho") : [];
  await $(C.hold([...lads.map((m) => [m.a, 7]), ...help.map((m) => [m.a, m.kind === "mulher" ? 9 : 7, m.face])], 700));
  await $(C.hold([...lads.map((m) => [m.a, 9]), ...help.map((m) => [m.a, 6, m.face])], 500));
  C.pose(cartM.a, 6);
  cartM.st = 6;
  if (o.feed) await o.feed(X);
  else growPile(X, P.pileMax);
  lads.forEach((m) => C.pose(m.a, 6));
  if (P.cheer && !o.feed) {
    lads.forEach((m) => C.pose(m.a, 9));
    ofKind(V, "crianca").forEach((m) => hopUp(run, m));
    await $(C.wait(600));
    lads.forEach((m) => C.pose(m.a, 6));
  }
  const elder = one(V, "velho");
  if (elder && o.measure) { await hold(C, elder, 1200, 11, st.adro ? Math.sign(adroX(st) - elder.a.x) || -d : -d); C.pose(elder.a, 6, elder.face); }
  await $(skyBeat(X, [elder || V.find((m) => m.kind === "mulher") || hs[0]].filter(Boolean)));
  if (P.brandNow) await brandBeat(X, hs[0], 0);
  cartM.walkF = [7, 2];
  const back = [cartM, ...lads.filter((m) => !m.gone)];
  back.forEach((m) => { if (m !== cartM) m.walkF = 8; });
  await Promise.all(back.map((m) => step(m, X.L, onLeg(X.L, m.a.x - d * 50))));
  await Promise.all([goAll(C, back, 200, () => -d), goAll(C, V, 250, () => d, 300)]);
  return true;
}
const villagers = (X) => (dayKey(X.ctx) === "lead1" ? [{ kind: "crianca" }, { kind: "mulher" }, { kind: "velho" }] : [{ kind: "crianca" }]);
const puxar = (X, night) => {
  const lead1 = dayKey(X.ctx) === "lead1", dusk = X.ctx.phase === "dusk";
  return haul(X, { load: lead1 ? "carroRaiz" : "carro", haulers: lead1 ? 3 : 2, pusher: true, bell: true, stop: !dusk && !night, wait: villagers(X), help: lead1, measure: lead1 && dusk });
};

// ---- the scenes
const R = (pal = "mocoA", o = {}) => ({ kind: "moco", pal, ...o });
const V_ = (o = {}) => ({ kind: "velho", story: true, ...o });
const K_ = (o = {}) => ({ kind: "crianca", story: true, ...o });
const W_ = (o = {}) => ({ kind: "mulher", ...o });
function ringSpecs(X, less = 0, o = {}) {
  const { P, st, run } = X, c = fireCard(run, st);
  const n = Math.max(2, ringFor(c ? c.width : 0, X.ctx.band) - less), sit = P.sit && !P.short;
  const all = [R("mocoA", o.lad), V_({ st: sit ? 8 : 6 }), K_({ st: sit && P.wrap ? o.kidSt || 8 : 6, seat: sit && P.wrap, carry: sit && P.wrap ? WRAP : null }), W_(), R("mocoB"), R("mocoA")];
  return all.slice(0, n);
}
async function story(X, M, quiet) {
  const { C, run } = X, v = one(M, "velho"), kid = one(M, "crianca");
  if (!v) return true;
  const seated = v.st === 8, seq = seated ? (quiet ? [8, 9, 8, 9] : [8, 9, 8, 10]) : [6, 11, 7, 6];
  for (let i = 0; i < seq.length; i++) {
    C.pose(v.a, seq[i], v.face);
    if (kid && kid.st === 8) C.pose(kid.a, 9, kid.face);
    if (kid && !quiet && i === 3) bob(run, kid, [0, -2, 0], { duration: 400 });
    await $(C.wait(900));
  }
  settle(X, [v, kid].filter(Boolean));
  return true;
}
async function sway(X, M) {
  const two = grown(M).filter((m) => m.kind !== "velho" || m.st !== 8).slice(0, 2);
  two.forEach((m, i) => bob(X.run, m, [0, 2, 0, -2, 0], { duration: 1500, iterations: 2, delay: i * 500, easing: "ease-in-out" }, "X"));
  return $(X.C.wait(3500));
}
async function feedLog(X, flare) {
  const { C, run, st, P } = X;
  if (flare && P.flames && pileF(st) === PS.embers) {
    await emberSet(run, st.fire, "flames", 1500);
    await $(C.wait(4500));
    return emberSet(run, st.fire, "embers", 2000);
  }
  smokeAt(X); await $(C.wait(500)); smokeAt(X);
  return true;
}
async function shortAct(X, M) {
  await $(palms(X, M, 1200));
  return skyBeat(X, grown(M));
}
async function rodaAct(X, M, o = {}) {
  const { C, P } = X;
  if (P.short) return shortAct(X, M);
  if (P.warm) await $(palms(X, M, 1000));
  await story(X, M, o.quiet);
  const lad = ofKind(M, "moco").find((m) => m.prop);
  if (lad) { await $(bendAt(X, lad, 800)); C.pose(lad.a, 6); await feedLog(X); await $(toPlace(X, lad)); } else await sway(X, M);
  if (P.warm) await $(palms(X, M, 1200));
  settle(X, M);
  const g = grown(M).filter((m) => m.kind === "moco").slice(0, 2);
  if (M.length > 3) await goAll(C, g, 400, (m) => away(X, m));
  return $(C.wait(2000));
}
const SCENES = {
  cedo: (X) => haul(X, { load: null, haulers: 1, empty: async (Y, M) => {
    const { C } = Y, lad = M[0];
    C.swap(lad.a, Y.S.mocoA);
    await hold(C, lad, 800, 6, Y.d);
    await $(skyBeat(Y, [lad]));
    await goAll(C, M, 300, () => Y.d);
  } }),
  sair: (X) => atFire(X, [R("puxaA", { at: -168, drop: true }), { kind: "carro", sheet: "carro", st: 6, at: -120, drop: true, walkF: [7, 2] }, R("mocoB", { at: -70, drop: true, walkF: 8 })], async (Y, M) => {
    const { C, d } = Y, [lad, , p] = M;
    M.forEach((m) => C.pose(m.a, m.st, -d));
    await hold(C, p, 1000, 9, -d);
    lad.walkF = null;
    await Promise.all(M.map((m) => step(m, Y.L, onLeg(Y.L, m.a.x - d * 40))));
    await goAll(C, M, 250, () => -d);
    return false;
  }),
  puxar: (X) => puxar(X),
  serao: (X) => (X.P.haulNow ? puxar(X, true) : SCENES.guardar(X)),
  guardar: (X) => atFire(X, [R("mocoA"), K_({ lag: 2400 })], async (Y, [lad, kid]) => {
    const { C } = Y;
    if (!kid) return skyBeat(Y, [lad]);
    await $(bendAt(Y, lad, 900));
    await $(toPlace(Y, lad));
    await $(skyBeat(Y, [lad]));
    await hold(C, kid, 1400, 7, -kid.face);
    return C.hold([[kid.a, 6, kid.face]], 400);
  }),
  empilhar: (X) => atFire(X, [R("mocoA", { carry: LOG, lag: 0 }), R("mocoB", { carry: LOG, lag: 1400 }), R("mocoA", { carry: LOG, lag: 2800 }), K_({ carry: STICK, lag: 4200 })], async (Y, M) => {
    const { C, P, st, ctx } = Y, lads = ofKind(M, "moco"), kid = one(M, "crianca");
    for (const m of lads) {
      await $(bendAt(Y, m, 900));
      await hold(C, m, 500, 9);
      await $(toPlace(Y, m));
    }
    growPile(Y, P.pileMax);
    if (kid) {
      await $(toEdge(Y, kid));
      await hold(C, kid, 800, 7, toward(Y, kid));
      if (kid.prop) { kid.prop.remove(); kid.prop = null; }
      await $(C.hold([[lads[0].a, 7, lads[0].face]], 400));
      await $(toPlace(Y, kid));
    }
    if (ctx.phase === "afternoon" && (pileF(st) === PS.laid || P.pileMax === PS.laid)) {
      await C.wait(1200);
      const m = lads[1] || lads[0];
      await $(toEdge(Y, m));
      await hold(C, m, 1000, 9, toward(Y, m));
      if (P.cheer) await $(C.hold(lads.filter((q) => q !== m).map((q) => [q.a, 9, q.face]), 600));
      await $(toPlace(Y, m));
    }
    settle(Y, M);
    return skyBeat(Y, lads.slice(0, 1));
  }),
  esperar: (X) => atFire(X, [W_({ carry: X.st.jugDone ? null : ["jarro", 0, JUG_AT], lag: 0 }), V_({ st: X.P.sit ? 8 : 6, lag: 1200 }), K_({ st: X.P.wrap ? 8 : 6, seat: X.P.wrap, carry: X.P.wrap ? WRAP : null, lag: 2000 }), R("mocoA", { lag: 2800 })], async (Y, M) => {
    const { C, st } = Y, w = one(M, "mulher"), lad = one(M, "moco");
    if (w && w.prop) {
      const cb = st.churchOn && firstBox(st.adro);
      if (cb) {
        await $(C.walk(w.a, Y.L, onLeg(Y.L, cb.x + cb.w / 2 - Math.sign(cb.x + cb.w / 2 - w.a.x) * 26)));
        await hold(C, w, 700, 9);
      } else await hold(C, w, 700, 9, w.face);
      w.prop.remove(); w.prop = null;
      st.jugDone = true;
      putJug(st);
      await $(toPlace(Y, w));
    }
    if (lad) { await $(bendAt(Y, lad, 700)); await $(toPlace(Y, lad)); }
    await $(C.hold(M.map((m) => [m.a, pz(m, "sky"), m.face]), 1200));
    settle(Y, M);
    return $(C.wait(3500));
  }),
  acender: (X) => atFire(X, ringSpecs(X), async (Y, M) => {
    const { C, P, st, run } = Y, lad = one(M, "moco");
    if (lad) {
      await $(toEdge(Y, lad));
      for (let i = 0; i < P.tries; i++) {
        await hold(C, lad, 1200, 7, toward(Y, lad));
        if (i < P.tries - 1) { smokeAt(Y); await hold(C, lad, 700, 6); }
      }
    }
    const lit = emberSet(run, st.fire, P.flames ? "flames" : "embers", 4000);
    if (lad) { C.pose(lad.a, 6); await $(toPlace(Y, lad)); }
    st.lit = true;
    await $(palms(Y, M, 2000));
    await lit;
    if (P.flames) { await $(C.wait(2000)); await emberSet(run, st.fire, "embers", 2000); }
    settle(Y, M);
    await $(skyBeat(Y, grown(M).slice(0, 2)));
    return $(C.wait(1500));
  }),
  roda: (X) => atFire(X, ringSpecs(X, 0, { lad: X.P.song ? {} : { carry: LOG } }), rodaAct),
  vigilia: (X) => atFire(X, ringSpecs(X, 1, { lad: { carry: LOG }, kidSt: 10 }), (Y, M) => rodaAct(Y, M, { quiet: true })),
  aurora: (X) => atFire(X, [R("mocoA", { drop: true, lag: 0 }), V_({ drop: true, st: X.P.sit ? 8 : 6, lag: 200 }), K_({ drop: true, lag: 400, carry: WRAP }), W_({ lag: 3500 })], async (Y, M) => {
    const { C, P } = Y, [lad, v, kid, w] = ["moco", "velho", "crianca", "mulher"].map((k) => one(M, k));
    if (P.short) return shortAct(Y, M);
    if (lad) { await hold(C, lad, 1000, 9); C.pose(lad.a, 6); }
    if (v) {
      v.st = 6;
      await hold(C, v, 600, 6);
      const home = away(Y, v);
      leave(C, v, home);
      await $(C.wait(700));
      if (kid) leave(C, kid, home);
    }
    const rest = [w, lad].filter(Boolean);
    await $(palms(Y, rest, 1500));
    settle(Y, rest);
    return skyBeat(Y, rest.slice(0, 1));
  }),
  visita: (X) => {
    const pair = [[W_(), K_({ story: false })], [V_({ st: 6 }), K_({ story: false })], [R("mocoA"), R("mocoA")]][X.seq % 3];
    return atFire(X, [R("mocoB", { drop: true, lag: 0 }), ...pair.map((s, i) => ({ ...s, story: false, lag: 900 + i * 900 }))], async (Y, M) => {
      const { C, run, P } = Y, [minder, ...two] = M;
      if (P.short) return shortAct(Y, M);
      await $(palms(Y, two, 1500));
      nod(run, minder);
      two.forEach((m) => nod(run, m));
      await $(C.wait(500));
      settle(Y, M);
      await goAll(C, two, 300, (m) => away(Y, m));
      return skyBeat(Y, [minder]);
    });
  },
  alimentar: (X) => haul(X, { load: "carro", haulers: 2, pusher: false, last: 2, wait: [{ kind: "crianca", st: 7 }, { kind: "mulher" }], feed: (Y) => feedLog(Y, true) }),
  ultimos: (X) => atFire(X, [R("mocoA"), W_({ lag: 900 })], async (Y, M) => { await $(palms(Y, M, 2000)); settle(Y, M); return skyBeat(Y, M); }),
  brasas: (X) => atFire(X, [W_({ carry: ["vasilha", 0, PAN_AT], lag: 0 }), R("mocoB", { lag: 900 }), K_({ story: false, lag: 1800 })], async (Y, M) => {
    const { C, S, ctx } = Y, [w, lad, kid] = ["mulher", "moco", "crianca"].map((k) => one(M, k));
    if (!w) return true;
    await $(toEdge(Y, w));
    await hold(C, w, 900, 9, toward(Y, w));
    if (w.prop) setFrame(w.prop, S.vasilha, 1);
    w.st = 8;
    w.walkF = 8;
    const o = away(Y, w);
    await $(step(w, Y.L, onLeg(Y.L, w.a.x + o * 70)));
    leave(C, w, o);
    if (lad) await brandBeat(Y, lad, ctx.phase === "morning" ? 1 : 0);
    if (kid) await $(palms(Y, [kid], 1500));
    return true;
  }),
  cinzas: (X) => atFire(X, [W_({ carry: ["vasilha", 3, PAN_AT] }), K_({ story: false, lag: 1500 })], async (Y, M) => {
    const { C, S, run, st, P } = Y, w = one(M, "mulher"), kid = one(M, "crianca");
    if (!w) return true;
    await $(toEdge(Y, w));
    await hold(C, w, 900, 9, toward(Y, w));
    if (w.prop) setFrame(w.prop, S.vasilha, 2);
    emberSet(run, st.fire, "ash", 2500);
    C.pose(w.a, 8);
    const c = otherCard(Y);
    if (c) {
      const L2 = cardLeg(c, 1), x = onLeg(L2, c.l + c.width * 0.3);
      await $(C.jump(w.a, x, L2.y, 50));
      C.land(w.a, L2);
      if (P.scatter) for (let i = 0; i < 3; i++) {
        await hold(C, w, 700, 10, 1);
        puff(run, w.a.x - 14, w.a.y - 22, { n: 5, spread: 12, colour: EMBER.H, dy: 8, dx: EMBER_LEAN[windOf(Y.ctx)] + 4, ms: 1400 });
        C.pose(w.a, 8);
        if (i === 2 && w.prop) setFrame(w.prop, S.vasilha, 3);
        await $(C.wait(250));
      }
      else await $(step(w, L2, onLeg(L2, c.r - 30)));
      await $(skyBeat(Y, [w]));
      leave(C, w, 1);
    }
    return kid ? palms(Y, [kid], 1200) : true;
  }),
  cinza: (X) => atFire(X, [V_({ st: 6 }), K_({ lag: 800 })], async (Y, [v, kid]) => {
    if (!kid) return skyBeat(Y, [v]);
    const { C, st, run } = Y, spot = st.brands && !st.brands.dead && st.brands.data.spots.find((s) => s.cx != null);
    await hold(C, kid, 1200, 11, spot ? toward(spot, kid) : kid.face);
    await hold(C, v, 1200, 11, spot ? toward(spot, v) : v.face);
    nod(run, v);
    settle(Y, [v, kid]);
    return $(C.wait(800));
  }),
};
function otherCard(X) {
  const { run, st } = X, has = (q) => st.brands && !st.brands.dead && st.brands.data.spots.some((s) => s.el === q.el);
  return byTop(DECOR.forPass(run.owner), (q) => q.el !== st.fireEl && q.el !== st.churchEl && q.el !== ownCard(run) && q.width >= 90 && !has(q))[0] || null;
}
async function brandBeat(X, m, f) {
  const { C, S, st, run } = X, c = m && !m.gone && otherCard(X);
  if (!c) return true;
  await $(bendAt(X, m, 700));
  m.prop = wearFrame(m.a.el, S.ticao, TICAO_AT[0], TICAO_AT[1], "ticao", f);
  C.pose(m.a, 8);
  const frac = Math.abs(c.l - m.a.x) < Math.abs(c.r - m.a.x) ? 0.08 : 0.92, L2 = cardLeg(c, 1), x = onLeg(L2, c.l + c.width * frac);
  await $(C.jump(m.a, x, L2.y, 50));
  C.land(m.a, L2);
  await hold(C, m, 600, 7);
  m.prop.remove(); m.prop = null;
  const spot = { el: c.el, frac, frame: f };
  if (st.brands && !st.brands.dead) { st.brands.data.spots.push(spot); DECOR.redraw(st.brands); }
  else st.brands = cardSpots(run, "ticoes", [spot], { h: S.ticao.h, sprite: () => S.ticao });
  st.sinceBrand = 0;
  st.nBrands = (st.nBrands || 0) + 1;
  await hold(C, m, 600, 11);
  return leave(C, m, frac < 0.5 ? -1 : 1);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.md || (run.md = { seq: 0, sinceBrand: null, nBrands: 0, lit: false });
  const seq = st.seq++, P = plan(ctx, seq), side = seq % 2 ? -1 : 1;
  if (st.sinceBrand != null) st.sinceBrand++;
  P.brandNow = brandDue(ctx, st) && P.scene !== "brasas";
  if (P.scene === "acender" && st.lit) P.scene = "roda";
  if (!(await run.settle(1500))) return;
  setup(run, S, ctx, P, st);
  await SCENES[P.scene]({ run, S, ctx, P, st, side, seq });
  await run.sleep(1200);
}

defineSeason({
  id: "madeiro-pt",
  name: "Madeiro de Natal",
  cultures: ["portugal"],
  date: DATE.fixed(12, 24, 12, 25),
  region: "Beira Interior",
  parts: { lead: { days: 2 }, after: { days: 1 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "dusk" },
    actor: { name: "a lad at the pile", select: '[data-sf-actor="moco"]' },
    decor: { name: "the log pile", id: "madeiro", min: 1 },
  },
  internals: {
    LIT, ART, sprites, MOCO, KID, PILHA, IGREJA, CARRO, CARRO_RAIZ, POSE, PILE_STATES: PS,
    sceneOf, pileAt, pileMax, jugAt, glowOf, skyLook, ringFor, ringAt, brandDue, plan, rank, eyesOf,
  },
});
