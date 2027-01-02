// tigrada-mx: La Tigrada, 15 August in Chilapa, Guerrero (neighbours of every age in yellow spotted overalls and carved jaguar masks, each dragging a chain; a parade with a giant mask, children who tease and are chased but never caught, masks off in the shade, the walk home; in rain every mask looks up)
//
// People here call the jaguars tigers. The chase is play: nobody is caught or
// touched, and the chain is only ever dragged. The tigers carry no umbrella.

// ---- art
const TG_PAL = {
  ...PAL,
  y: "#f2bd16", Y: "#c98f0a", k: "#1f1710", j: "#f7dd92", q: "#eef8ff", a: "#6b4424", n: "#fbfbf4", c: "#767d86", C: "#c3c9cf",
  W: "#f4ead0", m: "#b5764a", M: "#8f5a36", h: "#7c3f30", H: "#2b1c14", G: "#b9b6ae", F: "#b7bec4", f: "#d9dee2",
  D: "#8a5a34", E: "#5e3b22", L: "#c08c5a", R: "#9c3f34", u: "#3f6fa8", U: "#2c4f7c", v: "#5d8a52", V: "#3f6338", p: "#8b5f8f",
  P: "#664369", t: "#d9d2c0", T: "#a8a08c", i: "#d57d45", I: "#a95a2a", g: "#9fb4c8", B: "#48566e", x: "#c9553b", z: "#8e8070",
  O: "#fff1c4", K: "#4a4440", S: "#6a625c", Q: "#d9e060",
};
const WET_PAL = { ...TG_PAL, y: "#b98a08", Y: "#8b6500", j: "#d2b868", O: "#dccb92" };
// in fog: every colour most of the way to a warm grey, the mirror eyes too, so that they never glow
const FOG_PAL = Object.fromEntries(Object.entries({ ...TG_PAL, o: "#5a4a40" }).map(([k, v]) => [k, `#${[1, 3, 5].map((i, n) => Math.round(parseInt(v.slice(i, i + 2), 16) * 0.3 + [178, 172, 156][n] * 0.7).toString(16).padStart(2, "0")).join("")}`]));

// ---- the jaguar dancers (start of the block paseo-del-pendon-mx copies: their sprites and poses, kept together)
// People in costume. A tiger on a grid 32 x 32, feet on the last row, body centred on column 15, facing right.
// TG_KINDS: who they are; TG_F: the frames by name; tiger(kind, opts) the sheet of one of them.
const TW = 32, TH = 32, TX = 15;
const TG_KINDS = {
  A: { leg: 9, torso: 7, mask: "round" }, // the grandfather
  B: { leg: 9, torso: 6, mask: "long" }, // the young woman
  C: { leg: 9, torso: 7, mask: "brow", stripes: true }, // the father
  D: { leg: 8, torso: 6, mask: "round", stripes: true }, // the teenager
  E: { leg: 6, torso: 5, mask: "small" },
  F: { leg: 4, torso: 4, mask: "small" }, // the very small one, its mask far too big
};
const TG_F = { stand: 0, walk: 1, turn: 5, up: 6, prance: 7, leap: 9, stamp: 10, shake: 11, bow: 13, carry: 14, carryStand: 16, sit: 17, upPrance: 18, carryB: 20, carryBStand: 22, leapLow: 23, stampUp: 24, pick: 25 };
// the carved masks, a third wider than a head, without their whiskers: front (F), turned (S, 3/4 to the right) and
// tipped up to the sky (U). s: a spot (none on a striped one); q: the mirror eyes; Y: the wood's edge in the shade
const TG_MASKS = {
  roundF: ["yyy.....yyy", "yaayyyyyaay", "yyyssyssyyy", "yssyyyyyssy", "yyyyysyyyyy", "yqqyyyyyqqy", "yqqyykyyqqy", "ssyjjkjjyss", "YyjjjkjjjyY", ".YjnkkknjY.", "..YYYYYYY.."],
  roundS: [".yyy....yyy", ".yaayyyyaay", "yyyyssyysyy", "yssyyyyyyyy", "ysyyyssyysy", "yyyqqyyyqqy", "ssyqqyykqqy", "ysyyyjjjkkj", "YyssjjjjkjY", "YyyyjnkkknY", ".YYYYYYYYY."],
  roundU: [".........jkk..", "..W.....jjkk.W", "...W...yjjjnW.", ".yy.W.yyjjkjW.", "yaayyyyyjkjj..", "yaayyqqyyjjj..", ".yyyyqqyyyyY..", ".yyssyyyssyY..", "yaayyyyyyyY...", "yaayyssyyyY...", ".yyyyyyyyY....", "...YYYYYY....."],
  longF: ["yyy.....yyy", "yaayyyyyaay", ".yyssyssyy.", ".ssyyyyyss.", ".yyyysyyyy.", ".qqyyyyyqq.", ".qqyykyyqq.", ".ysjjkjjsy.", ".YyjjkjjyY.", "..YjjkjjY..", "..YnkkknY..", "...YYYYY..."],
  browF: ["yyy.....yyy", "yaayyyyyaay", "yyssyyyssyy", "yyyyysyyyyy", "yaaayyyaaay", "yqqayyyaqqy", "yqqyykyyqqy", "ysyjjkjjysy", "YyjjjkjjjyY", ".YjnkkknjY.", "..YYYYYYY.."],
  smallF: ["yy.....yy", "aayyyyyaa", "yyssyssyy", "ssyyyyyss", "qqyyyyyqq", "qqyykyyqq", "ysjjkjjsy", "YjnkkknjY", ".YYYYYYY."],
  smallS: [".yy....yy", ".aayyyyaa", "yyssyyssy", "ssyyyyyyy", "yyqqyyqqy", "ssqqykqqy", "yyysjjkkj", "YysjnkknY", ".YYYYYYY."],
  smallU: [".......jkk.", ".W....yjkk.", "..W..yyjnW.", ".yy.yyyjkjW", "yaayqqyyjj.", "yaayqqyyyY.", ".yyyyyssyY.", "yaaysyyyY..", ".yyyyyyY..."],
};
TG_MASKS.longS = TG_MASKS.roundS; TG_MASKS.longU = TG_MASKS.browU = TG_MASKS.roundU;
TG_MASKS.browS = TG_MASKS.roundS.map((r, y) => (y === 4 ? "yyyaaayyaaa" : r));
// a mask painted with its top left corner at (x, y); stripes instead of spots; wind: where its whiskers bend to (-1, 1)
function tigerMask(P, K, view, x, y, stripes, wind = 0) {
  const rows = TG_MASKS[K.mask + view], w = rows[0].length, n = rows.length;
  rows.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ".") P(x + c, y + r, ch === "s" ? (stripes ? "y" : "k") : ch); }));
  if (stripes && view !== "U") { const m = x + (w >> 1) + (view === "S" ? 1 : 0); for (const c of [-3, 0, 3]) { P(m + c, y + 2, "k"); P(m + c, y + 3, "k"); } for (const r of [7, 8]) { P(x, y + r, "k"); P(x + w - 1, y + r, "k"); } }
  if (stripes && view === "U") for (const [c, r] of [[3, 4], [3, 7], [5, 8], [3, 9]]) { P(x + c, y + r, "k"); P(x + c + 1, y + r, "k"); }
  // stiff bristles, two a side, each rooted at the cheek
  if (view !== "U") for (const r of [n - 4, n - 2]) for (const s of [-1, 1]) {
    let e = s < 0 ? 0 : w - 1; while (rows[r][e] === ".") e -= s;
    const pts = !wind ? [[1, 0], [2, 0]] : s === wind ? [[1, 0], [2, 0], [3, -1]] : [[1, 0], [1, -1], [1, -2]];
    for (const [dx, dy] of pts) P(x + e + s * dx, y + r + dy, "W");
  }
}
// what each frame does: legs [back foot, front foot] ahead of the hip, lifted [back, front], k: how far the knees
// bend, rise: rows the whole figure is off the ground (the chain's end is not), crouch: rows it sinks, mask view and its
// shift, arm: the front one ("down", "claw" up beside the shoulder, "reach" ahead; the back hand holds the chain), pole:
// both hands on the giant mask's pole, before (1) or behind (-1) it; tail swing, sit, bow, pick: the back hand at the stones
const TG_POSE = [
  { v: "F" },
  { l: [-3, 3], k: 2, v: "S", arm: "claw" }, { l: [-1, 1], lift: [1, 0], k: 2, v: "F", mx: 1, tail: 1 }, { l: [3, -3], k: 2, v: "S" }, { l: [1, -1], lift: [0, 1], k: 2, v: "F", mx: -1, arm: "claw", tail: 1 },
  { v: "S" }, { v: "U" },
  { l: [-1, 3], lift: [0, 3], k: 1, v: "F", arm: "claw", tail: 1, rise: 3 }, { l: [-2, 2], k: 2, v: "S", arm: "claw" },
  { l: [-4, 4], lift: [3, 2], k: 1, v: "S", mx: 1, arm: "reach", tail: 1, rise: 4 }, { l: [-2, 4], k: 2, crouch: 1, v: "S" },
  { v: "F", mx: -2 }, { v: "F", mx: 2 }, { v: "S", bow: true },
  { l: [-2, 2], v: "S", pole: 1 }, { l: [2, -2], v: "S", pole: 1 }, { v: "S", pole: 1 },
  { v: "F", sit: true },
  { l: [-1, 3], lift: [0, 3], k: 1, v: "U", arm: "claw", tail: 1, rise: 3 }, { l: [-2, 2], k: 2, v: "U", arm: "claw" },
  { l: [-2, 2], v: "S", pole: -1 }, { l: [2, -2], v: "S", pole: -1 }, { v: "S", pole: -1 },
  { l: [-3, 4], lift: [1, 2], k: 2, v: "S", mx: 1, arm: "reach", tail: 1, rise: 2 },
  { l: [0, 3], lift: [0, 5], k: 3, v: "S", arm: "claw" }, { l: [-1, 1], k: 3, crouch: 4, v: "F", pick: true },
];
// the cloth tail: it hangs limp from the seat, short of the chain; swinging; streaming back in the wind; blown ahead past the legs
const TAILS = {
  0: [[-4, 0], [-4, 1], [-5, 2], [-5, 3], [-5, 4], [-5, 5], [-5, 6]],
  1: [[-4, 0], [-5, 0], [-6, 1], [-6, 2], [-6, 3], [-5, 4], [-5, 5]],
  wind: [[-4, 0], [-5, 1], [-6, 1], [-7, 1], [-8, 2], [-9, 2], [-10, 1], [-11, 1], [-12, 2]],
  fwd: [[4, 1], [5, 1], [6, 0], [7, 0], [8, 0], [9, -1], [10, -1]],
};
// The chain in a hand at (x, y): one line of links from the glove straight down to the stones, then flat on them away
// behind the figure to column x1. Links: two bright pixels, then a gap, which the outline fills.
function chainFrom(P, x, y, x1 = 0) {
  let n = 0;
  const link = (a, b) => { if (n % 3 < 2) P(a, b, n % 3 ? "c" : "C"); n++; };
  for (let r = y; r < TH; r++) link(x, r);
  chainFlat(P, x - 1, x1, TH - 1, n);
}
// the chain lying flat on row y from x0 back to x1
function chainFlat(P, x0, x1, y, n = 0) { for (let x = x0; x >= x1; x--, n++) if (n % 3 < 2) P(x, y, n % 3 ? "c" : "C"); }
// one leg of the overall from the hip to its shoe: thigh and shin with a knee `bend` px ahead between them
function tigerLeg(P, hx, hy, out, up, bend, K, ch) {
  const wide = K.leg > 6 ? 3 : 2, foot = TH - 1 - up, n = foot - hy, mid = n >> 1;
  for (let i = 0; i < n; i++) {
    const t = i / Math.max(1, n - 1), x = Math.round(hx + out * t + bend * (1 - Math.abs(2 * t - 1)));
    for (let c = 0; c < wide; c++) P(x + c, hy + i, ch);
    if (K.leg > 4 && i >= n - 2) for (let c = 0; c < wide; c++) P(x + c, hy + i, "D"); // a boot's shaft
    else if (K.stripes) { if (i % 3 === 1) for (let c = i % 2; c < wide; c++) P(x + c, hy + i, "k"); }
    else if (i === 1 || i === 2 || i === mid + 1) { const c = i < 3 ? wide - 2 : 0; P(x + c, hy + i, "k"); P(x + c + 1, hy + i, "k"); }
  }
  const heel = ch === "Y" ? 1 : 0; // (the back boot a little back, so that two feet are seen)
  for (let c = 0; c <= wide; c++) P(hx + out + c - heel, foot, "E");
}
// o: stout (a jacket under the overall), snow, wind (1 streaming back, 2 blown ahead), chain ("hand", "shoulder", none),
// face (a painter of the bare head, for a mask taken off), top (the overall's upper half let down over a white shirt),
// arms ("back": its front arm is drawn by who asks, "none": both are, "free": both hang, also in a carrier's step)
function tigerFrame(kind, f, o = {}) {
  const K = TG_KINDS[kind], p = TG_POSE[f], g = grid(TW, TH), [P, H] = pen(g);
  const bx = TX, half = (K.leg > 3 ? 3 : 2) + (o.stout ? 1 : 0), bent = p.k > 1 && K.leg > 3 ? 1 : 0;
  const drop = p.sit ? Math.max(0, K.leg - 5) : Math.min(K.leg - 3, bent + (p.crouch || 0)), hip = TH - K.leg + drop, ty = hip - K.torso + (p.bow ? 1 : 0), stripes = K.stripes;
  const chain = o.chain === undefined ? "hand" : o.chain, wide = K.leg > 6 ? 3 : 2, onPole = p.pole && !o.arms, dragged = chain === "hand" && !p.pole && !p.sit;
  const glove = (x, y) => { H(x, x + 1, y, "O"); P(x, y + 1, "k"); P(x + 1, y + 1, "O"); }; // a paw of a glove, one dark claw on it
  const sleeve = (pts) => { for (let i = 1; i < pts.length; i++) { line(g, ...pts[i - 1], ...pts[i], o.top ? "T" : "Y"); line(g, pts[i - 1][0] + 1, pts[i - 1][1], pts[i][0] + 1, pts[i][1], o.top ? "t" : "y"); } if (!o.top) { const [x, y] = pts[pts.length - 2]; P(x, y + 1, "k"); P(x + 1, y + 1, "k"); } };
  const lean = p.bow ? 5 : p.k > 1 && !p.pick ? 1 : 0, sh = ty + 1, low = ty + Math.max(3, K.torso - 1);
  // the tail
  if (!p.sit) {
    const t = TAILS[o.wind === 1 ? "wind" : o.wind === 2 ? "fwd" : p.tail || 0].map(([x, y]) => [bx + x, Math.min(hip + y, TH - 2)]), cut = K.leg < 5 ? t.slice(0, 5) : t;
    cut.forEach(([x, y], i) => { const end = i >= cut.length - 2 || i === 2; P(x, y, end ? "k" : "y"); P(x, y + 1, end ? "k" : "Y"); });
  }
  // legs, or thighs along a step and shins down
  const [lb, lf] = p.l || [0, 0], [ub, uf] = p.lift || [0, 0];
  if (p.sit) {
    for (const y of [hip - 1, hip]) H(bx - 2, bx + 5, y, y < hip ? "y" : "Y");
    for (const x of [bx, bx + 3]) P(x, hip - 1, "k");
    for (let y = hip + 1; y < TH - 1; y++) { H(bx, bx + 1, y, "Y"); H(bx + 4, bx + 5, y, "y"); if ((y - hip) % 2) { P(bx + 1, y, "k"); P(bx + 5, y, "k"); } }
    H(bx, bx + 2, TH - 1, "E"); H(bx + 4, bx + 7, TH - 1, "E");
  } else {
    tigerLeg(P, bx - wide, hip, lb, ub, p.k || 0, K, "Y");
    tigerLeg(P, bx + 1, hip, lf, uf, p.k || 0, K, "y");
  }
  // the back arm: the chain's, held out behind, clear of legs and tail
  const bs = bx - half - 1 + lean, hand = dragged ? [bx - half - 6, p.pick ? TH - 3 : low] : [bs - 1, low];
  if (!onPole && o.arms !== "none") { sleeve([[bs + 1, sh], dragged ? [hand[0] + 3, sh + 2] : [bs, sh + 2], [hand[0] + (dragged ? 1 : 0), hand[1]]]); glove(...hand); }
  // the body: shoulders, waist, seat; a leaning body goes ahead of its hips
  const rowsN = hip - ty;
  for (let y = ty; y <= hip; y++) {
    const u = (hip - y) / Math.max(1, rowsN), dx = Math.round(lean * u), r = y - ty, hw = half - (r > 1 && r >= rowsN - 2 && r < rowsN && K.leg > 3 && !o.stout ? 1 : 0);
    for (let x = bx - hw; x <= bx + hw; x++) {
      const c = x - bx + 3;
      const mark = stripes ? r % 2 === 1 && (r % 4 === 1 ? c < 3 : c > 3) : [[1, 1], [4, 2], [0, 4], [3, 5]].some(([a, b]) => (c === a || c === a + 1) && (r === b || r === b + 1));
      P(x + dx, y, o.top && r < rowsN - 1 ? (x === bx - hw ? "T" : "t") : mark ? "k" : x === bx - hw ? "Y" : "y");
    }
  }
  if (K.leg > 4 && !o.top && !p.sit) { H(bx - half + 1, bx + half - 1, hip - 1, "a"); P(bx + 1, hip - 1, "f"); } // a leather belt
  if (o.top) { H(bx - half - 1, bx + half + 1, hip - 1, "y"); P(bx - 1, hip - 1, "k"); P(bx + 2, hip - 1, "k"); P(bx + 1, hip, "Y"); P(bx + 1, hip + 1, "Y"); } // its sleeves tied round the waist
  // the front arm, free
  const fs = bx + half + lean;
  if (o.arms && o.arms !== "free") ;
  else if (onPole) { // both gloves on the pole, one above the other
    const x = bx + p.pole * 8 - (p.pole > 0 ? 0 : 1);
    sleeve([[bx - half, sh + 1], [bx + p.pole * 2, sh + 4], [x, sh + 5]]); sleeve([[bx + p.pole * half, sh], [x, sh]]);
    glove(x, sh - 1); glove(x, sh + 4);
  } else if (p.bow) { sleeve([[fs, sh + 1], [fs + 1, sh + 4], [fs, hip + 1]]); glove(fs, hip + 1); }
  else if (p.sit) { sleeve([[fs, sh], [fs + 2, sh + 2], [bx + 4, hip - 2]]); glove(bx + 4, hip - 2); } // on its knee
  else if (p.arm === "reach") { sleeve([[fs, sh], [fs + 3, sh + 1], [fs + 5, sh]]); glove(fs + 6, sh - 1); }
  else if (p.arm === "claw") { sleeve([[fs, sh], [fs + 3, sh + 2], [fs + 5, sh]]); glove(fs + 5, sh - 2); }
  else { sleeve([[fs, sh], [fs + 2, sh + 2], [fs + 2, low - 1]]); glove(fs + 2, low); }
  if (chain === "shoulder") for (let i = 0; i <= K.torso; i++) { const x = bx - half + Math.round((i * 2 * half) / K.torso); P(x, ty + i, i % 2 ? "c" : "C"); P(x + 1, ty + i, i % 2 ? "B" : "c"); } // wound across the chest
  if (o.snow) for (const [x0, x1] of [[bx - half - 1, bx - 2], [bx + 3, bx + half + 1]]) { H(x0 + lean, x1 + lean, ty, "n"); H(x0 + lean, x1 + lean, ty + 1, "g"); }
  // the neck's own skin, and the leather strap that comes down from both cheeks and is buckled under the chin
  const hx = bx + lean + (p.bow ? 2 : 0), mask = TG_MASKS[K.mask + p.v];
  H(hx - 1, hx + 1, ty - 1, "m"); H(hx - 1, hx + 1, ty, "m");
  if (!o.face) { for (const s of [-1, 1]) { P(hx + s * 3, ty - 1, "E"); P(hx + s * 2, ty - 1, "E"); P(hx + s * 2, ty, "E"); } H(hx - 1, hx + 1, ty + 1, "E"); P(hx, ty + 1, "C"); }
  const mx = hx - (mask[0].length >> 1) + (p.mx || 0) + (p.bow ? 1 : 0), my = ty - mask.length - 1 + (p.bow ? 3 : 0);
  if (o.face) o.face(P, H, hx + (p.mx || 0), ty - 8);
  else tigerMask(P, K, p.v, mx, my, stripes, o.wind === 1 ? -1 : o.wind === 2 ? 1 : 0);
  // off the ground: the whole figure, but not the end of its chain
  for (let i = 0; i < (p.rise || 0); i++) { g.shift(); g.push(Array(TW).fill(".")); }
  if (dragged) chainFrom(P, hand[0], hand[1] + 2 - (p.rise || 0));
  return out(g);
}
const tiger = (kind, o) => TG_POSE.map((_, f) => tigerFrame(kind, f, o));
// ---- the jaguar dancers (end of the block paseo-del-pendon-mx copies)

// the sheets by weather: each painted only when it is asked for
const TG_WEAR = {
  plain: {}, wet: { wet: true }, cold: { stout: true }, wetcold: { wet: true, stout: true }, snow: { stout: true, snow: true },
  wind: { wind: 1 }, windF: { wind: 2 }, fog: {},
};
const art = (frames, o) => ({ frames, pal: TG_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const wearDefs = (key, o) => {
  const pal = o.wet ? WET_PAL : key === "fog" ? FOG_PAL : TG_PAL, defs = {};
  for (const k of Object.keys(TG_KINDS)) defs[`t${k}_${key}`] = art(tiger(k, o), { pal });
  for (const k of ["A", "B", "C"]) defs[`g${k}_${key}`] = art(tiger(k, { ...o, chain: "shoulder" }), { pal }); // the two who carry the giant mask
  return defs;
};
const WEAR_DEFS = Object.fromEntries(Object.entries(TG_WEAR).map(([k, o]) => [k, wearDefs(k, o)]));
const WEAR_ART = Object.fromEntries(Object.entries(WEAR_DEFS).map(([k, d]) => [k, lazyArt(d)]));

// ---- plain people: a grid 22 x 31, feet on the last row, the middle at column 10, facing right
const FW = 22, FH = 31;
const FOLK = {
  maker: { leg: 7, torso: 7, shirt: "t", shade: "T", low: "B", hair: "G", cut: "short", tache: true },
  gran: { leg: 5, torso: 7, shirt: "p", shade: "P", low: "U", hair: "G", cut: "bun", shawl: "U" },
  mum: { leg: 7, torso: 7, shirt: "v", shade: "V", low: "p", hair: "H", cut: "long", baby: true },
  dad: { leg: 7, torso: 7, shirt: "u", shade: "U", low: "B", hair: "H", cut: "short" },
  girl: { leg: 4, torso: 5, shirt: "i", shade: "I", low: "t", hair: "H", cut: "braid", skirt: true },
  aunt: { leg: 6, torso: 7, shirt: "x", shade: "R", low: "U", hair: "H", cut: "bun", skirt: true },
  lad: { leg: 7, torso: 6, shirt: "g", shade: "F", low: "a", hair: "H", cut: "short" },
  kid1: { leg: 4, torso: 5, shirt: "v", shade: "V", low: "B", hair: "H", cut: "short" },
  kid2: { leg: 4, torso: 5, shirt: "x", shade: "I", low: "U", hair: "H", cut: "braid", skirt: true },
  kid3: { leg: 3, torso: 5, shirt: "u", shade: "U", low: "a", hair: "H", cut: "short" },
};
const PF = { stand: 0, w1: 1, w2: 2, act: 3, brolly: 4, cheer: 5, nod: 6, actB: 7, b1: 8, b2: 9, wave: 10 };
const KF = { stand: 0, w1: 1, w2: 2, cup: 3, run1: 4, run2: 5, pant: 6, laugh: 7 };
// o: hood (a rain coat's), coat (wool and a scarf), snow, arms: "none" (drawn by who asks). b1, b2: walking under an umbrella
function folkFrame(who, pose, o = {}) {
  const p = FOLK[who], g = grid(FW, FH), [P, H] = pen(g), cx = 10;
  const lean = pose === "run1" || pose === "run2" ? 2 : pose === "pant" ? 3 : pose === "cup" ? 1 : 0;
  const drop = pose === "pant" ? 2 : 0;
  const ty = FH - p.leg - p.torso + drop, hip = ty + p.torso, tall = pose === "nod" ? 2 : 0;
  const shirt = o.coat || o.hood ? (who === "girl" || who.startsWith("kid") ? "u" : "a") : p.shirt, shade = o.coat || o.hood ? (shirt === "u" ? "U" : "E") : p.shade;
  const step = { w1: [-2, 2], w2: [2, -2], b1: [-2, 2], b2: [2, -2], run1: [-4, 3], run2: [2, -2] }[pose] || [0, 0], lift = pose === "run2" ? 2 : 0;
  [[cx - 2, step[0], 0], [cx + 1, step[1], lift]].forEach(([x, dx, up]) => {
    const n = FH - hip - up;
    for (let i = 0; i < n; i++) { const q = Math.round(x + (dx * i) / Math.max(1, n - 1)); P(q, hip + i, p.low); P(q + 1, hip + i, p.low); }
    H(x + dx, x + dx + 2, FH - 1 - up, "k");
  });
  for (let y = ty; y <= hip; y++) { const bend = pose === "pant" || pose.startsWith("run") ? Math.round(((hip - y) * lean) / p.torso) : 0; H(cx - 3 + bend, cx + 3 + bend, y, shirt); P(cx - 3 + bend, y, shade); }
  if (p.skirt) for (let y = hip - 1; y <= hip + 2; y++) H(cx - 3 - (y - hip + 1 >> 1), cx + 3 + (y - hip + 1 >> 1), y, p.low);
  if (p.shawl) { for (let y = ty; y <= ty + 3; y++) H(cx - 4, cx + 2 - (y - ty), y, p.shawl); }
  // the head: 8 wide, a flat face edge on the right
  const hx = cx + lean, hy = ty - 7 + tall + (pose === "look" ? -1 : 0);
  if (o.hood) for (let y = hy - 2; y <= hy + 6; y++) H(hx - (y < hy ? 2 : 4), hx + (y < hy - 1 ? 2 : 3), y, y < hy + 1 ? shirt : shade);
  H(hx - 2, hx + 3, hy, "m"); for (let y = hy + 1; y <= hy + 5; y++) H(hx - 2, hx + 4, y, "m"); H(hx - 1, hx + 2, hy + 6, "M");
  H(hx - 2, hx + 3, hy, p.hair); H(hx - 3, hx + 4, hy + 1, p.hair); for (let y = hy + 2; y <= hy + (p.cut === "short" ? 3 : 5); y++) { P(hx - 3, y, p.hair); P(hx - 2, y, p.hair); }
  if (o.hood) { H(hx - 2, hx + 3, hy - 1, shirt); H(hx - 2, hx + 3, hy, p.hair); }
  else {
    if (p.cut === "bun") { for (let y = hy + 3; y <= hy + 5; y++) H(hx - 5, hx - 3, y, p.hair); }
    if (p.cut === "long") for (let y = hy + 5; y <= hy + 9; y++) H(hx - 4, hx - 2, y, p.hair);
    if (p.cut === "braid") { for (let y = hy + 5; y <= hy + 10; y++) P(hx - 4 + (y % 2), y, p.hair); P(hx - 4, hy + 11, "x"); }
  }
  const up = pose === "look" ? 1 : 0, shut = pose === "laugh";
  if (shut) { P(hx, hy + 3, "M"); P(hx + 3, hy + 3, "M"); } else { P(hx, hy + 3 - up, "k"); P(hx + 3, hy + 3 - up, "k"); }
  if (p.tache) H(hx + 1, hx + 3, hy + 4, "G");
  P(hx + 2, hy + 5 - up, "h"); if (pose === "cup" || pose === "laugh" || pose === "cheer") P(hx + 3, hy + 5 - up, "h");
  if (o.coat) { H(cx - 3 + lean, cx + 3 + lean, ty, "x"); P(cx + 3 + lean, ty + 1, "x"); P(cx + 3 + lean, ty + 2, "x"); }
  if (o.snow) for (const x of [cx - 4, cx - 3, cx + 2, cx + 3]) { P(x + lean, ty, "n"); P(x + lean, ty + 1, "g"); }
  // arms: sleeve and a hand of two pixels
  const arm = (pts) => { for (let i = 1; i < pts.length; i++) { line(g, ...pts[i - 1], ...pts[i], shade); } const [x, y] = pts[pts.length - 1]; P(x, y, "m"); P(x + 1, y, "m"); P(x, y + 1, "M"); P(x + 1, y + 1, "M"); };
  const s = [cx + 2 + lean, ty + 1], b = [cx - 2 + lean, ty + 1], low = ty + p.torso - 1;
  const brolly = () => { // a thin shaft before the shoulder, the cloth above the head
    for (let y = hy - 3; y <= ty + 2; y++) P(cx + 6, y, "a");
    H(cx, cx + 4, hy - 6, "R"); H(cx - 2, cx + 7, hy - 5, "R"); H(cx - 4, cx + 8, hy - 4, "x"); for (let x = cx - 4; x <= cx + 8; x += 4) P(x, hy - 3, "x");
    arm([s, [cx + 4, ty + 3], [cx + 5, ty + 2]]);
  };
  const held = ["brolly", "cheer", "b1", "b2"].includes(pose);
  if (o.arms === "none") ;
  else if (p.baby) {
    // the baby on the mother's arm: a small round face in one dark red cloth, a tuft of hair; or its face hidden in her shawl
    const flinch = pose === "act", B = (x0, x1, y, ch) => H(cx + x0, cx + x1, ty + y, ch);
    B(3, 6, -4, "R"); for (let y = -3; y <= 1; y++) B(2, 7, y, "R"); for (let y = 2; y <= 4; y++) B(2, 6, y, "x"); B(3, 5, 5, "R");
    if (flinch) { B(3, 5, -3, "x"); P(cx + 2, ty - 1, "m"); P(cx + 2, ty, "m"); }
    else { B(4, 5, -3, "H"); for (let y = -2; y <= 0; y++) B(3, 6, y, "m"); P(cx + 3, ty - 1, "k"); P(cx + 6, ty - 1, "k"); B(4, 5, 1, "m"); P(cx + 5, ty, "h"); }
    if (held) brolly(); else arm([s, [cx + 7, ty + 3], [cx + 5, ty + 5]]);
    arm([b, [cx, ty + 6], [cx + 3, ty + 6]]);
  } else if (pose === "cheer") { brolly(); arm([b, [cx - 7, ty + 1], [cx - 7, hy - 1]]); P(cx - 7, hy - 2, "m"); P(cx - 6, hy - 2, "m"); } // a fist in the air
  else if (pose === "wave") { arm([s, [cx + 4, low]]); arm([b, [cx - 6, ty + 1], [cx - 7, hy + 1]]); P(cx - 7, hy, "m"); P(cx - 5, hy, "m"); }
  else if (pose === "actB") { brolly(); arm([b, [cx - 5, ty + 4], [cx, ty + 2]]); }
  else if (held) { brolly(); arm([b, [cx - 4, low]]); }
  else if (pose === "cup") { arm([s, [cx + 6, ty + 3], [hx + 5, hy + 5]]); arm([b, [cx + 3, ty + 4], [hx + 5, hy + 7]]); }
  else if (pose === "run1") { arm([s, [cx + 7, ty + 2], [cx + 8, ty]]); arm([b, [cx - 4, ty + 3], [cx - 6, ty + 2]]); }
  else if (pose === "run2") { arm([s, [cx + 6, ty + 4]]); arm([b, [cx - 3, ty + 1], [cx - 5, ty - 1]]); }
  else if (pose === "pant") { arm([s, [cx + 4, hip - 1], [cx + 3, hip + 1]]); arm([b, [cx, hip - 1], [cx - 1, hip + 1]]); }
  else if (pose === "laugh") { arm([s, [cx + 4, low - 1], [cx + 1, low - 1]]); arm([b, [cx - 4, low]]); }
  else if (pose === "act" && who === "gran") { arm([b, [cx - 4, low]]); arm([s, [cx + 5, ty + 5], [cx, ty + 2]]); }
  else { arm([s, [cx + 4, low]]); arm([b, [cx - 4, low]]); }
  return out(g);
}
const folkSheet = (who, o) => (who.startsWith("kid")
  ? ["stand", "w1", "w2", "cup", "run1", "run2", "pant", "laugh"]
  : ["stand", "w1", "w2", who === "girl" ? "look" : "act", "brolly", "cheer", "nod", "actB", "b1", "b2", "wave"]).map((p) => folkFrame(who, p, o));
const FOLK_WEAR = { plain: {}, hood: { hood: true }, coat: { coat: true }, snow: { coat: true, snow: true } };
const FOLK_DEFS = Object.fromEntries(Object.entries(FOLK_WEAR).map(([k, o]) => [k, Object.fromEntries(Object.keys(FOLK).map((w) => [`${w}_${k}`, art(folkSheet(w, o))]))]));
const FOLK_ART = Object.fromEntries(Object.entries(FOLK_DEFS).map(([k, d]) => [k, lazyArt(d)]));

// ---- the dog figures: people in plain brown overalls, upright, in a cloth dog mask seen from the side: a long snout
// with a black nose, one big ear hanging to the jaw; their own hands (grid 24 x 22; frames: stand, two steps, bent to sniff)
const DOG_MASK = ["..LLLLL.......", ".EELLLLL......", "EEEELLkLL.....", "EEEELLLLLLLLkk", "EEEELLLLLLLLkk", "EEEELLLLjjjjj.", "EEEE.LLLLLLL..", ".EE..jj......."];
function dogFrame(pose) {
  const g = grid(24, 22), [P, H] = pen(g), sniff = pose === "sniff", cx = sniff ? 6 : 10, ty = sniff ? 12 : 11, hip = 16;
  const step = { w1: [-2, 2], w2: [2, -2] }[pose] || [0, 0];
  [[cx - 2, step[0], "E"], [cx + 1, step[1], "D"]].forEach(([x, dx, ch]) => { for (let i = 0; i < 5; i++) { const q = x + Math.round((dx * i) / 4); H(q, q + 1, hip + i, ch); } H(x + dx, x + dx + 2, 21, "k"); });
  if (sniff) { // bent at the hip: the back level, the head low ahead, both arms down to the knees
    H(cx - 2, cx + 5, 11, "E"); for (let y = 12; y <= hip; y++) H(cx - 3, cx + (y < 15 ? 6 : 2), y, "D"); P(cx - 3, 12, "E"); P(cx - 3, 13, "E");
    line(g, cx + 4, 15, cx + 5, 18, "E"); H(cx + 5, cx + 6, 19, "m"); line(g, cx + 1, 15, cx + 2, 17, "E"); H(cx + 2, cx + 3, 18, "m");
  } else {
    for (let y = ty; y <= hip; y++) { H(cx - 2, cx + 2, y, "D"); P(cx - 2, y, "E"); }
    for (const s of [-1, 1]) { line(g, cx + s * 3, ty + 1, cx + s * 4, hip - 1, s > 0 ? "D" : "E"); H(cx + s * 4, cx + s * 4 + 1, hip, "m"); }
  }
  const hx = sniff ? cx + 4 : cx - 5, my = sniff ? 9 : 2;
  if (!sniff) H(cx - 1, cx + 1, ty - 1, "m");
  DOG_MASK.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ".") P(hx + c, my + r, ch); }));
  return out(g);
}

// rows drawn onto a grid at (dx, dy)
const lay = (g, rows, dx, dy) => rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== "." && g[y + dy] && x + dx < g[0].length) g[y + dy][x + dx] = ch; }));

// ---- masks off: seated on the step, the mask beside (grid 38 x 33, the sitter's middle at column 22)
// frames: masked, the mask lifted in both hands, unmasked with a cup, drinking, the cup down, water on the head, pouring,
// unmasked with empty hands. The chain lies on the stones beside whoever sits; cup and jug stand there when no hand has them.
// The head bare, 7 wide, its top left at (x - 3, y); flush: red from the mask; wet: water running over it
const bareHead = (look, o = {}) => (P, H, x, y) => {
  for (let r = 1; r <= 6; r++) H(x - 3, x + 3, y + r, "m"); H(x - 2, x + 2, y + 7, "M");
  H(x - 2, x + 2, y, look.hair); H(x - 3, x + 3, y + 1, look.hair); for (let r = 2; r <= (look.cut === "short" ? 3 : 6); r++) { P(x - 3, y + r, look.hair); P(x - 4, y + r, look.hair); }
  if (look.cut === "bun") for (let r = 3; r <= 5; r++) H(x - 6, x - 4, y + r, look.hair);
  P(x - 1, y + 3, "k"); P(x + 2, y + 3, "k"); H(x, x + 1, y + 6, "h");
  if (o.flush) { P(x - 2, y + 5, "x"); P(x + 3, y + 5, "x"); }
  if (look.tache) H(x - 1, x + 2, y + 5, "G");
  if (o.wet) { P(x - 1, y + 2, "u"); P(x + 2, y + 1, "u"); P(x + 4, y + 6, "u"); P(x - 5, y + 7, "u"); P(x + 1, y - 1, "g"); P(x - 2, y - 1, "g"); }
};
const LOOKS_ = { A: { hair: "G", cut: "short", tache: true }, B: { hair: "H", cut: "bun" }, C: { hair: "H", cut: "short" }, D: { hair: "H", cut: "short" } };
const STEP_UP = 5; // rows: the step's height, a sitter's hips and a mask stood on it
const cupAt = (H, x, y) => { H(x, x + 2, y, "q"); H(x, x + 2, y + 1, "u"); H(x, x + 2, y + 2, "u"); };
const jugAt = (P, H, x, y) => { H(x + 1, x + 3, y, "i"); H(x + 1, x + 3, y + 1, "I"); for (let r = 2; r <= 5; r++) H(x, x + 4, y + r, "I"); P(x + 1, y + 3, "i"); H(x + 1, x + 3, y + 6, "I"); P(x - 1, y + 2, "I"); P(x - 1, y + 3, "I"); };
function sitFrame(kind, f, o = {}) {
  const K = TG_KINDS[kind], look = LOOKS_[kind], g = grid(38, TH + 1), [P, H] = pen(g), dx = 22 - TX;
  const bare = f >= 2, ty = TH + 1 - STEP_UP - K.torso, hx = 22, n = TG_MASKS[`${K.mask}F`].length, cup = f >= 2 && f <= 5;
  if (bare) tigerMask(P, K, "F", 2, TH + 1 - STEP_UP - n, K.stripes); // stood on the step beside its owner, whole
  lay(g, tigerFrame(kind, TG_F.sit, { ...o, chain: null, arms: f === 1 ? "none" : cup || f === 6 ? "back" : undefined, face: bare ? bareHead(look, { flush: true, wet: f === 5 }) : f === 1 ? () => {} : null }), dx, 1);
  chainFlat(P, 14, 2, TH);
  if (o.jug && f !== 6) jugAt(P, H, 15, TH - 6);
  if (!cup) cupAt(H, 32, TH - 2);
  if (f === 1) { // both gloves on the mask's rim, over the bare head
    bareHead(look, { flush: true })(P, H, hx, ty - 8);
    tigerMask(P, K, "F", hx - 5, Math.max(0, ty - 8 - n + 2), K.stripes);
    for (const d of [-1, 1]) { line(g, hx + d * 4, ty + 1, hx + d * 7, ty - 3, "Y"); line(g, hx + d * 7, ty - 3, hx + d * 6, ty - 9, "Y"); H(hx + d * 6, hx + d * 6 + 1, ty - 10, "O"); P(hx + d * 6, ty - 11, "O"); }
  }
  if (f === 6) { // the clay jug tipped over the neighbour's head, held by its handle
    line(g, hx + 3, ty + 1, hx + 6, ty - 9, "Y"); line(g, hx + 4, ty + 1, hx + 7, ty - 9, "y");
    for (const [x0, x1, y] of [[8, 11, ty - 14], [7, 12, ty - 13], [7, 13, ty - 12], [8, 13, ty - 11]]) H(hx + x0, hx + x1, y, "I");
    H(hx + 8, hx + 10, ty - 14, "i"); P(hx + 14, ty - 10, "u"); H(hx + 6, hx + 7, ty - 11, "O"); H(hx + 6, hx + 7, ty - 10, "O");
  } else if (cup) { // a cup of water in one glove
    const gx = f === 3 ? hx + 4 : hx + 6, gy = f === 3 ? ty - 3 : ty + 2;
    line(g, hx + 3, ty + 1, gx + 1, gy + 3, "Y"); line(g, hx + 3, ty + 2, gx + 1, gy + 4, "y");
    cupAt(H, gx, gy); H(gx, gx + 1, gy + 3, "O");
  }
  return out(g);
}
const sitSheet = (k, o) => [0, 1, 2, 3, 4, 5, 6, 7].map((f) => sitFrame(k, f, o));
// the very small one: masked, a cup in its lap, a straw up into the mask's mouth
function strawFrame(f, o = {}) {
  const g = grid(TW, TH), [P, H] = pen(g), K = TG_KINDS.F;
  lay(g, tigerFrame("F", TG_F.sit, { ...o, chain: null, arms: "back" }), 0, 0);
  chainFlat(P, 10, 0, TH - 1);
  const ty = TH - K.leg - K.torso, cx = TX + 6;
  if (f) { line(g, cx, ty + 1, TX + 2, ty - 2, "x"); line(g, cx + 1, ty + 1, TX + 3, ty - 2, "x"); }
  H(cx - 1, cx + 2, ty + 1, "q"); H(cx - 1, cx + 2, ty + 2, "u"); H(cx, cx + 1, ty + 3, "u");
  line(g, TX + 2, ty + 1, cx - 2, ty + 3, "Y"); H(cx - 2, cx - 1, ty + 3, "O"); P(cx, ty + 4, "O");
  return out(g);
}
// ---- walking home unmasked (grid 44 x 32, the middle at column 22): stand and walk x4 with the mask under an arm,
// held by its rim, its face to us; the mask held up to its nail; held out to another; then empty hands: stand, walk x4
const HW = 44, HD = 22 - TX;
function homeFrame(kind, f, o = {}) {
  const K = TG_KINDS[kind], g = grid(HW, TH), [P, H] = pen(g), bx = 22, top = kind === "C";
  const walk = f >= 1 && f <= 4 ? f : f >= 8 ? f - 7 : 0, ty = TH - K.leg - K.torso + (walk ? 1 : 0), n = TG_MASKS[`${K.mask}F`].length;
  lay(g, tigerFrame(kind, walk ? [0, 14, 16, 15, 16][walk] : 0, { ...o, chain: "shoulder", top, arms: f < 5 ? "back" : f < 7 ? "none" : "free", face: bareHead(LOOKS_[kind]) }), HD, 0);
  const [c, d] = top ? ["T", "t"] : ["Y", "y"], arm = (pts) => { for (let i = 1; i < pts.length; i++) { line(g, ...pts[i - 1], ...pts[i], c); line(g, pts[i - 1][0], pts[i - 1][1] + 1, pts[i][0], pts[i][1] + 1, d); } const [x, y] = pts[pts.length - 1]; H(x, x + 1, y, "O"); H(x, x + 1, y + 1, "O"); };
  if (f < 5) { tigerMask(P, K, "F", bx + 5, Math.min(ty + 3, TH - n - 3), K.stripes); arm([[bx + 3, ty + 1], [bx + 6, ty + 2], [bx + 11, ty + 3]]); }
  if (f === 5) { tigerMask(P, K, "F", bx + 5, Math.max(0, ty - n - 4), K.stripes); arm([[bx + 3, ty + 1], [bx + 7, ty - 2], [bx + 7, ty - 5]]); arm([[bx + 2, ty + 1], [bx + 10, ty - 1], [bx + 12, ty - 5]]); }
  if (f === 6) { tigerMask(P, K, "F", bx + 8, ty - 3, K.stripes); arm([[bx + 3, ty + 1], [bx + 5, ty + 4], [bx + 8, ty + 6]]); arm([[bx + 3, ty], [bx + 7, ty + 1]]); }
  return out(g);
}
const homeSheet = (k, o) => Array.from({ length: 12 }, (_, f) => homeFrame(k, f, o));
// the small one asleep against its father's shoulder, in its spotted overall: its head laid on him, eyes shut, an arm
// hanging down his shirt, its legs hanging, its own mask on its back by the strap (stand, walk x4)
const SIDE_MASK = [".yy..", "yaay.", "yyyyy.", "ssyyyy", "yyyqqy", "ysyyyj", "YsyyjkW", "YyyjjkW", ".YYYj."];
function asleepFrame(f, o = {}) {
  const g = grid(HW, TH), [P, H] = pen(g), K = TG_KINDS.C, bx = 22, ty = TH - K.leg - K.torso + (f ? 1 : 0);
  lay(g, tigerFrame("C", f ? [0, 14, 16, 15, 16][f] : 0, { ...o, chain: null, top: true, arms: "none", face: bareHead(LOOKS_.C) }), HD, 0);
  lay(g, SIDE_MASK, bx + 9, ty - 1);
  for (let y = ty; y <= ty + 6; y++) H(bx + 3, bx + 8, y, "y"); for (let y = ty; y <= ty + 6; y++) P(bx + 8, y, "Y");
  for (const [x, y] of [[5, 1], [6, 4], [3, 5]]) { H(bx + x, bx + x + 1, ty + y, "k"); H(bx + x, bx + x + 1, ty + y + 1, "k"); }
  for (const [x, ch] of [[3, "Y"], [6, "y"]]) { for (let y = ty + 7; y <= ty + 9; y++) H(bx + x, bx + x + 1, y, ch); P(bx + x, ty + 8, "k"); H(bx + x, bx + x + 2, ty + 10, "D"); }
  // the head on its side on his shoulder: hair behind, two shut eyes, a small mouth
  for (let y = ty - 6; y < ty; y++) H(bx + 4, bx + 9, y, "m"); H(bx + 5, bx + 9, ty - 7, "H"); H(bx + 4, bx + 10, ty - 6, "H"); for (let y = ty - 5; y <= ty - 2; y++) H(bx + 9, bx + 10, y, "H");
  H(bx + 4, bx + 5, ty - 3, "k"); H(bx + 7, bx + 8, ty - 3, "k"); P(bx + 6, ty - 1, "h"); H(bx + 5, bx + 8, ty, "M");
  P(bx + 8, ty + 1, "a"); P(bx + 9, ty + 2, "a");
  line(g, bx + 3, ty + 1, bx + 1, ty + 4, "Y"); line(g, bx + 2, ty + 1, bx, ty + 4, "y"); H(bx, bx + 1, ty + 5, "m"); // its arm hangs down
  line(g, bx - 3, ty + 1, bx - 3, ty + 5, "T"); line(g, bx - 3, ty + 6, bx + 7, ty + 6, "t"); line(g, bx - 3, ty + 7, bx + 7, ty + 7, "T"); H(bx + 8, bx + 9, ty + 6, "m"); H(bx + 8, bx + 9, ty + 7, "m"); // his one arm under it
  line(g, bx + 9, ty + 5, bx + 7, ty + 3, "t"); H(bx + 6, bx + 7, ty + 2, "m"); // the other hand on its back
  return out(g);
}
// ---- dressing: the father lowers the mask, the mother zips (grid 34 x 31, the grown-up's middle at column 10)
// father frames: the mask held at his chest in both hands (stand; 3 stand, 4 and 5 his two steps), held out high (1), set
// on the child's head (2); with empty hands: stand (6), two steps (7, 8)
function fatherFrame(f) {
  const g = grid(40, FH), [P, H] = pen(g), walk = { 4: "w1", 5: "w2", 7: "w1", 8: "w2" }[f] || "stand";
  lay(g, folkFrame("dad", walk, f < 6 ? { arms: "none" } : {}), 0, 0);
  const ty = FH - 14;
  if (f < 6) {
    const [mx, my] = [[13, ty - 2], [19, ty - 8], [19, ty - 3]][f < 3 ? f : 0];
    tigerMask(P, TG_KINDS.F, "F", mx, my, false);
    for (const [x0, hx, hy] of [[12, mx - 1, my + 5], [8, mx + 4, my + 9]]) { line(g, x0, ty + 1, hx, hy, "U"); line(g, x0, ty + 2, hx, hy + 1, "U"); H(hx, hx + 1, hy, "m"); H(hx, hx + 1, hy + 1, "M"); }
  }
  return out(g);
}
// the mother (frames 0 to 2: one hand up the zip, the other on its shoulder; 3 and 4: her two steps; 5: she stands)
function motherFrame(f) {
  const g = grid(30, FH), [, H] = pen(g), zip = f < 3;
  lay(g, folkFrame("gran", f === 3 ? "w1" : f === 4 ? "w2" : "stand", zip ? { arms: "none" } : {}), 0, 0);
  const ty = FH - 12;
  for (let r = ty - 7; r < ty; r++) for (let x = 3; x < 16; x++) if (g[r][x] === "G") g[r][x] = "H";
  if (zip) for (const [x0, hx, hy] of [[8, 16, ty + 2], [12, 17, [ty + 7, ty + 5, ty + 4][f]]]) { line(g, x0, ty + 2, hx - 1, hy, "P"); line(g, x0, ty + 3, hx - 1, hy + 1, "P"); H(hx, hx + 1, hy, "m"); H(hx, hx + 1, hy + 1, "M"); }
  return out(g);
}
// the small one not yet masked: a bare head over its overall
const kidFrames = (o) => [0, 1, 3].map((f) => tigerFrame("F", f, { ...o, chain: null, face: bareHead(LOOKS_.D) }));

// ---- things
// the finished masks on their nails: a spare one, the father's and the young woman's (the same as they wear)
const WALL_KINDS = [["round"], ["brow", true], ["long"]];
function wallMask(i, chip) {
  const [mask, stripes] = WALL_KINDS[i], g = grid(15, 13), [P, H] = pen(g);
  tigerMask(P, { mask }, "F", 2, 0, !!stripes);
  if (chip) { H(9, 14, 0, "."); H(10, 14, 1, "."); P(9, 1, "t"); H(10, 12, 2, "t"); } // an ear broken off in the day, the bare wood showing
  return out(g);
}
// the giant mask: one jaguar's face of painted cardboard, as tall as the girl, on a light wooden frame: two side poles
// down to the stones, a bar behind its top and one under its chin (grid 35 x 34, the poles at columns 2 and 32);
// wet: 0 dry, 1 to 3: the rain runs down it in pale lines, each frame two rows on
const POLE = 30; // px from the mask's middle to each pole
function giantFrame(wet) {
  const g = grid(35, 34), [P, H, V] = pen(g), X0 = 7;
  for (const y of [4, 5, 21, 22]) H(2, 32, y, y % 2 ? "D" : "L");
  for (const x of [2, 32]) { V(x - 1, 1, 33, "L"); V(x, 1, 33, "D"); }
  for (const x of [X0, X0 + 15]) { H(x + 1, x + 4, 2, "y"); for (let y = 3; y < 7; y++) H(x, x + 5, y, "y"); H(x + 2, x + 3, 4, "a"); H(x + 1, x + 4, 5, "a"); }
  for (let y = 5; y <= 20; y++) { const q = y < 7 ? 7 - y : y > 17 ? (y - 17) * 2 : 0; H(X0 + q, X0 + 20 - q, y, "y"); P(X0 + q, y, "Y"); P(X0 + 20 - q, y, "Y"); }
  // two mirror eyes, each under one dark line
  for (const [x, s] of [[X0 + 3, 1], [X0 + 14, -1]]) { for (let y = 10; y <= 12; y++) H(x, x + 3, y, "q"); H(x, x + 3, 9, "k"); P(s > 0 ? x - 1 : x + 4, 10, "k"); }
  for (const [x, y] of [[6, 6], [12, 6], [9, 8], [0, 12], [19, 12], [2, 15], [17, 15], [9, 11]]) { H(X0 + x, X0 + x + 1, y, "k"); H(X0 + x, X0 + x + 1, y + 1, "k"); }
  for (let y = 14; y <= 19; y++) H(X0 + 6 - (y > 14 && y < 18 ? 1 : 0), X0 + 14 + (y > 14 && y < 18 ? 1 : 0), y, "j");
  H(X0 + 9, X0 + 11, 14, "k"); P(X0 + 10, 15, "k"); P(X0 + 10, 16, "k"); H(X0 + 7, X0 + 13, 17, "k"); for (const x of [7, 13]) { P(X0 + x, 18, "n"); P(X0 + x, 19, "n"); }
  for (const y of [15, 17]) { H(X0 - 3, X0 + 1, y, "W"); H(X0 + 19, X0 + 23, y, "W"); }
  if (wet) for (const [x, y0, y1, at_] of [[1, 9, 18, 0], [4, 5, 8, 4], [10, 5, 13, 2], [16, 5, 8, 1], [19, 9, 18, 5]]) for (let y = y0; y <= y1; y++) if ((((y + at_ - wet * 2) % 6) + 6) % 6 < 4 && g[y][X0 + x] !== ".") P(X0 + x, y, "n");
  return out(g);
}
const DOOR = [grid(14, 18), grid(14, 18)].map((g, shut) => {
  const [, H, V] = pen(g);
  for (let y = 0; y < 18; y++) H(1, 12, y, shut ? (y % 8 === 0 ? "E" : "D") : "E");
  H(0, 13, 0, "a"); V(0, 0, 17, "a"); V(13, 0, 17, "a");
  if (shut) { V(7, 1, 17, "E"); H(9, 10, 10, "y"); }
  return out(g);
});
const BENCH = (() => { const g = grid(24, 7), [P, H, V] = pen(g); H(0, 23, 0, "L"); H(0, 23, 1, "a"); V(2, 2, 6, "a"); V(3, 2, 6, "a"); V(20, 2, 6, "a"); V(21, 2, 6, "a"); P(10, 2, "L"); return out(g); })();
// half carved: one side painted, the other still bare wood
const STOOL = (() => { const g = grid(13, 7), [, H, V] = pen(g); H(0, 12, 0, "L"); H(0, 12, 1, "a"); V(2, 2, 6, "a"); V(10, 2, 6, "a"); return out(g); })();
const HALF = TG_MASKS.roundF.map((r) => [...r].map((ch, c) => (ch === "." ? ch : c < 5 ? (ch === "s" ? "k" : ch) : /[ysaqjY]/.test(ch) ? "t" : "E")).join(""));
// a wooden chair with an empty overall laid over it as if it sat there: an open collar, two hanging sleeves, a belt, two
// limp legs down over the seat
const CHAIR = (() => { const g = grid(24, 26), [P, H, V] = pen(g);
  V(7, 0, 25, "a"); V(16, 0, 25, "a"); H(7, 16, 0, "L"); H(7, 16, 1, "a"); H(6, 17, 16, "L"); H(6, 17, 17, "a");
  H(7, 16, 3, "y"); for (let y = 4; y <= 14; y++) H(8, 15, y, "y"); for (let y = 4; y <= 12; y++) { const d = Math.min(4, y >> 1); H(7 - d, 8 - d, y, "y"); H(15 + d, 16 + d, y, "y"); }
  H(3, 4, 13, "O"); H(19, 20, 13, "O"); H(10, 13, 3, "E"); H(11, 12, 4, "E"); for (let y = 5; y <= 11; y++) P(11, y, y % 2 ? "Y" : "a"); H(8, 15, 12, "a");
  for (const [x, d] of [[8, 0], [13, 0]]) for (let y = 13; y <= 22; y++) H(x + d, x + d + 2, y, y > 21 ? "Y" : "y");
  for (const [x, y] of [[9, 6], [13, 7], [9, 9], [14, 10], [5, 7], [3, 10], [18, 8], [19, 11], [9, 14], [14, 15], [8, 18], [13, 19], [9, 21]]) { P(x, y, "k"); P(x + 1, y, "k"); P(x, y + 1, "k"); }
  return out(g); })();
// a dark cat sitting, seen from the side, its face to the half-carved one: two pointed ears, two eyes, its tail curled up behind it
const CAT = [["K...K.........", "KK.KK.........", "KKKKKK.....KK.", "KQKQKK....K..K", "KKKKKK.......K", ".SkSKK.......K", "..KKKKK.....KK", "..KKKKKK....K.", "..KKKKKKK..KK.", "..KKKKKKKKKK..", "..KK.KKKKKK...", ".SKS.SSKKKK..."]];
const STEP = (() => { const g = grid(26, 5), [P, H] = pen(g); H(0, 25, 0, "f"); for (let y = 1; y < 4; y++) H(0, 25, y, "G"); H(0, 25, 4, "z"); for (let y = 1; y < 4; y++) P(12, y, "F"); return out(g); })();
// one arch of the arcade with its left pillar (31 x 36), its tiled roof on top, and the last pillar
const ARCH = (() => { const g = grid(31, 36), [P, H, V] = pen(g); H(0, 30, 0, "x"); H(0, 30, 1, "x"); H(0, 30, 2, "R"); for (let x = 1; x < 31; x += 3) P(x, 1, "R"); for (let x = 0; x < 31; x++) { const u = (x - 16.5) / 13.5, y = Math.round(6 + u * u * 8); V(x, 3, y - 1, "t"); P(x, y, "T"); } V(0, 3, 35, "T"); V(1, 3, 35, "t"); V(2, 3, 35, "t"); V(3, 14, 35, "T"); H(0, 3, 35, "T"); H(0, 3, 14, "T"); return out(g); })();
const PILLAR = (() => { const g = grid(4, 36), [, H, V] = pen(g); H(0, 3, 0, "x"); H(0, 3, 1, "x"); H(0, 3, 2, "R"); V(0, 3, 35, "T"); V(1, 3, 35, "t"); V(2, 3, 35, "t"); V(3, 3, 35, "T"); H(0, 3, 35, "T"); return out(g); })();
const TILES = ["xxxxxx", "xRxxRx", "xxxxxx", "RRRRRR", "x.xx.x"];
const WINDOW = ["aaaaaaaa", "aBBaaBBa", "aBBaaBBa", "aaaaaaaa", "aBBaaBBa", "aBBaaBBa", "aaaaaaaa", "TTTTTTTT"];
// a side street's paving, narrowing away from us
const LANE = (() => { const g = grid(16, 9), [, H] = pen(g); for (let y = 0; y < 9; y++) { const q = Math.round((8 - y) * 0.5); H(q, 15 - q, y, y % 3 === 2 ? "z" : "G"); } return out(g); })();
const MAIZE = (() => { const g = grid(17, 30), [P, H, V] = pen(g);
  [[3, 4], [8, 0], [13, 3]].forEach(([x, top]) => { V(x, top + 3, 29, "V"); for (let y = top; y < top + 3; y++) P(x, y, "y"); for (let y = top + 7; y < 28; y += 6) { line(g, x, y, x - 3, y - 3, "v"); line(g, x - 3, y - 3, x - 4, y, "v"); line(g, x, y + 2, x + 3, y - 1, "v"); line(g, x + 3, y - 1, x + 4, y + 2, "v"); } P(x + 1, top + 11, "y"); P(x + 1, top + 12, "y"); }); return out(g); })();
const HILLS = (() => { const g = grid(60, 22), [, , V] = pen(g); for (let x = 0; x < 60; x++) { const y = Math.round(9 + 6 * Math.sin((x / 60) * Math.PI * 2) + 2 * Math.sin((x / 60) * Math.PI * 6)); V(x, y, 21, "v"); V(x, y, y, "V"); V(x, Math.max(15, y + 7), 21, "V"); } return out(g); })();
const COBBLE = (() => { const g = grid(20, 4), [P, H] = pen(g); H(1, 5, 0, "G"); H(8, 13, 0, "G"); H(15, 18, 0, "G"); H(0, 6, 1, "z"); H(7, 14, 1, "z"); H(15, 19, 1, "z"); H(3, 9, 2, "G"); H(12, 17, 2, "G"); H(2, 10, 3, "z"); H(11, 18, 3, "z"); return out(g); })();
const LAMP = ["..a..", ".aaa.", "ayyya", "ayWya", "ayyya", ".aaa."];
// marks: a chain's rattle on the stones, a teasing rhyme at a mouth (no words), breath, water, prints in the snow
const RATTLE = [["k...k...k", ".k..k..k.", "..k.k.k..", ".........", "cc.cc.cc."]];
const SPEECH = [["..k...", "k..k..", ".k..k.", ".k..k.", "k..k..", "..k..."]];
const BREATH = [[".gggg.", "gnnnng", "gnnnng", ".gggg."]];
const WATER = [["uu..........", "guuu........", "..guuu......", "....guu.....", ".....guu....", "......uuu...", ".....u.u.u..", "....u..u..u."], ["uu..........", "uugu........", "..uugu......", "....ugu.....", ".....ugu....", "......ugu...", "....u..u..u.", ".....u.u.u.."]];
const PRINTS = [["FF......FF....", "FF..gggg..gggg"]];
// the dust of a stamp, and what stands ready in the shade: a cup of water, a clay jug
const DUST = [["..ttt...", ".tTttt..", "ttttTtt.", ".tt.ttt."]];
const CUP = (() => { const g = grid(3, 3), [, H] = pen(g); cupAt(H, 0, 0); return out(g); })(), JUG = (() => { const g = grid(6, 7), [P, H] = pen(g); jugAt(P, H, 1, 0); return out(g); })();
// the narrow card's one tiger: head and shoulders
const bust = (f) => tigerFrame("A", f, { chain: null }).slice(3, 22);
const THING_DEFS = {
  wallMask: art([0, 1, 2].map((i) => wallMask(i))), wallChip: art([wallMask(2, true)]), half: art([HALF]), giant: art([giantFrame(0)]), giantWet: art([1, 2, 3].map(giantFrame), { pal: WET_PAL }),
  tiles: over([TILES]), window: over([WINDOW]), lane: over([LANE]), door: art(DOOR, { ring: false }), bench: art([BENCH]), stool: art([STOOL]), chair: art([CHAIR]), cat: art(CAT), step: art([STEP], { ring: false }),
  arch: over([ARCH]), pillar: over([PILLAR]), maize: art([MAIZE]), hills: over([HILLS]), cobble: over([COBBLE]), lamp: art([LAMP]),
  rattle: over(RATTLE), speech: over(SPEECH), breath: over(BREATH), water: over(WATER), prints: over(PRINTS),
  dog: art(["stand", "w1", "w2", "sniff"].map(dogFrame)), dogFog: art(["stand", "w1", "w2", "sniff"].map(dogFrame), { pal: FOG_PAL }),
  dust: over(DUST), cup: art([CUP]), jug: art([JUG]),
  father: art([0, 1, 2, 3, 4, 5, 6, 7, 8].map(fatherFrame)), mother: art([0, 1, 2, 3, 4, 5].map(motherFrame)), bust: art([bust(0), bust(5)]),
};
// who sits, walks home or sleeps, by how wet and how cold it is (rain leaves a cloth dark also when its wearer sits)
const REST = { plain: {}, cold: { stout: true }, wet: { wet: true }, wetcold: { wet: true, stout: true } };
for (const [key, o] of Object.entries(REST)) {
  const pal = o.wet ? WET_PAL : TG_PAL, add = (name, frames) => { THING_DEFS[`${name}_${key}`] = art(frames, { pal }); };
  for (const k of ["A", "B", "D"]) add(`sit${k}`, sitSheet(k, o));
  for (const k of ["B", "C", "D"]) add(`home${k}`, homeSheet(k, o));
  add("straw", [strawFrame(0, o), strawFrame(1, o)]);
  add("masked", tiger("F", { ...o, chain: null }));
  add("bare", kidFrames(o));
  add("asleep", [0, 1, 2, 3, 4].map((f) => asleepFrame(f, o)));
}
THING_DEFS.sitB_hot = art(sitSheet("B", { jug: true }));
const restOf = (P) => (P.wet ? (P.cold ? "wetcold" : "wet") : P.cold ? "cold" : "plain");
const sprites = lazyArt(THING_DEFS);
const ART = Object.assign({}, THING_DEFS, ...Object.values(WEAR_DEFS), ...Object.values(FOLK_DEFS));

// ---- the story's choices (pure; the unit tests check it)
const SCENES = {
  small: ["masks-on-wall"], dawn: ["dressing"], morning: ["gathering", "parade", "teasing"],
  afternoon: ["parade", "teasing", "masks-off"], dusk: ["home"], night: ["masks-on-wall"],
};
const phaseKey = (ctx) => (smallHours(ctx) ? "small" : ctx.phase);
const sceneOf = (ctx) => SCENES[phaseKey(ctx)] || SCENES.morning;
// the n-th sequence of this part of the day: the morning gathers once, then parade and teasing take turns
const sceneAt = (ctx, n) => {
  const list = sceneOf(ctx);
  if (list[0] === "gathering") return n ? list[1 + ((n - 1) % 2)] : "gathering";
  return list[n % list.length];
};
function planOf(ctx) {
  const f = ctx.family, t = ctx.temperature, num = Number.isFinite(t);
  const wet = f === "rain" || f === "storm", snow = f === "snow", wind = windOf(ctx) === 2;
  const cold = snow || (num ? t < 8 : ctx.band === "freezing" || ctx.band === "cold");
  const hot = !wet && !snow && (num ? t >= 28 : ctx.band === "hot");
  return { rain: f === "rain", storm: f === "storm", wet, snow, wind, cold, hot, fog: f === "fog", night: ctx.phase === "night", chip: !smallHours(ctx), lamp: lampsLit(ctx) };
}
// the tigers' sheet for the weather, for a figure facing d (the wind blows one way, to the right)
const wearOf = (P, d, fogged) => (fogged ? "fog" : P.snow ? "snow" : P.wet ? (P.cold ? "wetcold" : "wet") : P.cold ? "cold" : P.wind ? (d < 0 ? "wind" : "windF") : "plain");
const folkWearOf = (P, who) => (P.snow ? "snow" : P.storm || (P.rain && who.startsWith("kid")) ? "hood" : P.cold ? "coat" : "plain");
// how a card of w px plays: "wide" (the street and its people, six tigers), "mid" (two tigers, two children), null
const stageKind = (w) => (w >= 260 ? "wide" : w >= 180 ? "mid" : null);
// What stands on a card w px wide, px from its left, nothing before anything else: the maker's house, the left side
// street, the houses between, the right side street with the maize at its end, the corner of the last house. By day
// (the afternoon) and in a storm an arcade stands there, a building of its own; on a small card it takes it all.
const HOUSE = 100;
function streetPlan(w, o = {}) {
  if (o.afternoon && w < 340) return { house: null, left: null, inner: [], arcade: [0, w], right: null, corner: null, step: [0, w] };
  if (o.afternoon) return { house: [0, HOUSE], left: [HOUSE, 148], inner: [], arcade: [148, w - 34], right: [w - 34, w], corner: null, step: [150, w - 8] };
  const lane = w < 226 ? 26 : 32, a = HOUSE + lane, b = w - 14 - lane, one = b - a < 104;
  return { house: [0, HOUSE], left: [HOUSE, a], inner: o.storm ? [] : one ? [[a, b]] : [[a, a + 40], [b - 40, b]], arcade: o.storm ? [a, b] : null, right: [b, w - 14], corner: [w - 14, w], step: null };
}
// Who stands where on the wide street (px from the card's left): the maker on his doorstep, the onlookers on the
// pavement before the wall, the road for the line (head first, then every sp px). The parents and their baby come
// only where the road stays long enough, the baby nearest to the road.
// dogs: where the two dog figures wait while the line prowls: ahead of it, or before the carver's stool; never in it;
// sniff: whose shoes they go to.
function streetOf(w) {
  const folk = { maker: 46, gran: 68, girl: 88 }, parents = w >= 340;
  if (parents) { folk.dad = 108; folk.mum = 130; }
  const end = w - 14, sp = Math.min(38, (end - (parents ? 195 : 132)) / 5), road = Math.min(end - 5 * sp, parents ? 236 : 170);
  const dogs = !parents ? [road >= 160 ? 122 : 58, 16] : road >= 234 ? [road - 38, road - 74] : [164, 16];
  return { folk, road, end, sp, dogs, sniff: parents ? [120, 78] : [78, 56] };
}
const BACK = 8; // px: how much higher on the picture the pavement is than the road
// The maker nods when nobody stands before him: xs: the middles of whoever walks by, door: his, all going left at `speed`.
const CLEAR = 32;
const mayNod = (xs, door, speed, ms = 750) => xs.every((x) => x < door - CLEAR || x > door + CLEAR + (speed * ms) / 1000);
// The chase on a card w px wide, px from its left. The tigers wait in the road with their backs to the children, who come
// up behind them from the right: a dog figure (where there is room), the very small one, the biggest last, nearest to the
// children. They run off past the card's right end, the tigers one bound behind, round the houses, and back in the same
// order; the children stop in the free road beyond the last onlooker, the tiger GAP px short of them. So no tiger is ever
// nearer to an onlooker than where the line starts (AIR, a whole figure's width between them) and the children always
// stand between them at the end. bold: px nearer each time.
const GAP = 46, AIR = 58, RUN_V = 92, KID_SP = 20;
function chaseOf(w, wide, bold = 0) {
  const n = wide && w >= 340 ? 3 : 2, last = wide ? (w >= 340 ? 130 : 88) : -10, sp = n > 2 ? KID_SP : 18;
  const ends = Array.from({ length: n }, (_, i) => last + (n > 2 ? 31 : 28) + (n - 1 - i) * sp), stop = ends[0] + GAP + 2;
  const kinds = wide && w >= 430 ? ["A", "D", "F"] : ["A", "F"], m = kinds.length, places = kinds.map((_, j) => stop + 10 + j * 33);
  const dogs = wide ? Math.max(0, Math.min(2, Math.floor((w - 14 - places[m - 1]) / 33))) : 0;
  const first = last + AIR + (dogs ? 12 : 0), tigers = kinds.map((_, j) => first + (m - 1 - j) * 33);
  const near = Math.max(GAP + 2, Math.min(60, w - 12 - tigers[0] - (n - 1) * sp) - Math.min(12, bold)), kids = Array.from({ length: n }, (_, i) => tigers[0] + near + i * sp);
  // (one dog figure is there from the start; the other joins on the way round)
  return { kinds, tigers, kids, ends, stop, places, last, dogs: dogs ? [last + 34] : [], dogPlaces: Array.from({ length: dogs }, (_, i) => places[m - 1] + 33 + i * 33) };
}
// Who runs when (ms) and from where to where: out past the right end, and back in. Everybody at RUN_V, so that the gaps hold.
function chaseRuns(Q, w) {
  const far = w + 34, n = Q.kids.length, t = (px) => (px / RUN_V) * 1000;
  const out = [...Q.kids.map((x, i) => ({ who: "kid", i, t: 0, x0: x, x1: far })), ...Q.tigers.map((x, j) => ({ who: "tiger", i: j, t: 300, x0: x, x1: far })), ...Q.dogs.map((x, i) => ({ who: "dog", i, t: 300, x0: x, x1: far }))];
  const lead = (n - 1) * t(KID_SP + 2), m = Q.tigers.length, back = [...Q.kids.map((_, i) => ({ who: "kid", i, t: (n - 1 - i) * t(KID_SP + 2), x0: far, x1: Q.ends[i] })),
    ...Q.tigers.map((_, j) => ({ who: "tiger", i: j, t: lead + t(GAP + 8 + j * 40), x0: far, x1: j ? Q.places[j] : Q.stop })), ...Q.dogPlaces.map((x, i) => ({ who: "dog", i, t: lead + t(GAP + 8 + (m + i) * 40), x0: far, x1: x }))];
  return { out, back };
}
const TIGERS = ["A", "B", "C", "D", "E", "F"];
// Where the gathering stands: mask to mask in the middle of the road, every one clear of the house corners they came
// round (lo, hi: the free road between them), the dog figures last; where the road is short, one of them before the
// carver's wall at the other end (early). → px of the left three, the right three, the dogs
function gatherOf(lo, hi, wide) {
  const k = wide ? 3 : 1, room = hi - lo, dogs = !wide ? 0 : room >= 212 ? 2 : room >= 180 ? 1 : 0;
  const need = 36 + (k - 1) * 62 + dogs * 31, u = Math.min(1.15, room / need), a = lo + (k - 1) * 32 * u + Math.max(0, room - need * u) / 2;
  const left = Array.from({ length: k }, (_, i) => a - i * 32 * u), right = Array.from({ length: k }, (_, i) => a + (36 + i * 30) * u);
  return { left, right, dogs: Array.from({ length: dogs }, (_, i) => right[k - 1] + (i + 1) * 31 * u), early: dogs === 1 && lo >= 70 ? [lo - 46] : [] };
}

// ---- the street on a card (a decoration: it stays from one sequence to the next, with the people in it)
const put = (sp, x, h, o = {}) => frameHtml(sp, o.f || 0, Math.round(x), h - sp.h - (o.up || 0), { attrs: o.attrs, style: o.style });
const band = (sp, x0, x1, top, height, o = {}) => `<div${o.attrs ? ` ${o.attrs}` : ""} style="position:absolute;left:${Math.round(x0)}px;top:${Math.round(top)}px;width:${Math.round(x1 - x0)}px;height:${height}px;background:url(${sp.url}) repeat-x left top/${sp.w}px ${sp.h}px;image-rendering:pixelated;${o.style || ""}"></div>`;
// a house front from x0 to x1, its tiled roof `tall` px up, its wall down to the back of the pavement
function facade(S, h, [x0, x1], tall, o = {}) {
  const w = x1 - x0;
  if (w < 4) return "";
  let html = `<div${o.attrs ? ` ${o.attrs}` : ""} style="position:absolute;left:${Math.round(x0)}px;top:${h - tall}px;width:${Math.round(w)}px;height:${tall - BACK}px;background:${o.wall || "#e6d3a8"};opacity:.62;box-shadow:inset 2px 0 #a8a08c,inset -2px 0 #a8a08c"></div>` + band(S.tiles, x0, x1, h - tall, S.tiles.h);
  if (o.windows) for (let x = x0 + (w - S.window.w) / 2, k = Math.max(1, Math.floor(w / 46)), i = 0; i < k; i++) html += put(S.window, x0 + (w * (i + 0.5)) / k - S.window.w / 2, h, { up: BACK + 20 });
  return html;
}
// a side street between two houses: its paving, and behind it the hills or the maize of the fields
function laneHtml(S, h, [x0, x1], P, maize) {
  const mid = (x0 + x1) / 2;
  return (maize ? `<div style="position:absolute;left:${Math.round(x0)}px;top:${h - 72}px;width:${Math.round(x1 - x0)}px;height:${72 - BACK - 8}px;overflow:hidden">${frameHtml(S.maize, 0, Math.round((x1 - x0 - S.maize.w) / 2), 72 - BACK - 4 - S.maize.h, { attrs: `data-tg="maize" data-green="${P.rain ? 1 : 0}"`, style: P.rain ? "filter:saturate(1.7) brightness(.85)" : "opacity:.85" })}</div>` : "")
    + put(S.lane, mid - S.lane.w / 2, h, { up: BACK - 2, attrs: 'data-tg="lane"' });
}
const ground = (S, w, h) => band(S.step, 0, w, h - BACK - 4, 8, { attrs: 'data-tg="pavement"', style: "opacity:.9;" }) + band(S.cobble, 0, w, h - BACK + 3, 8) + band(S.cobble, 0, w, h - 3, 7, { attrs: 'data-tg="cobbles"', style: "background-position:10px 0;" });
function streetHtml(s, w, h, P) {
  const S = sprites(), L = streetPlan(w, s.plan), foot = (sp, x, o) => put(sp, x, h, o), built = [L.house, ...L.inner, L.arcade, L.right, L.corner].filter(Boolean).sort((a, b) => a[0] - b[0]);
  // the mountains only where no wall stands before them
  let x = 0, hills = "";
  for (const [a, b] of [...built, [w, w]]) { if (a - x > 4) hills += `<div style="position:absolute;left:${Math.round(x)}px;top:0;width:${Math.round(a - x)}px;height:${S.hills.h}px;background:url(${S.hills.url}) repeat-x ${-Math.round(x)}px 0/${S.hills.w}px ${S.hills.h}px;image-rendering:pixelated"></div>`; x = Math.max(x, b); }
  let html = `<div data-tg="hills" style="position:absolute;left:0;top:${h - BACK - S.hills.h}px;opacity:.6">${hills}</div>`;
  if (L.left) html += laneHtml(S, h, L.left, P, false);
  if (L.right) html += laneHtml(S, h, L.right, P, true);
  html += ground(S, w, h);
  L.inner.forEach((a, i) => { html += facade(S, h, a, 62 + (i % 2) * 4, { windows: true, wall: i % 2 ? "#d9b48a" : "#d8c9b4", attrs: 'data-tg="house"' }); });
  if (L.corner) html += facade(S, h, L.corner, 70, { attrs: 'data-tg="house"' });
  if (L.arcade) {
    const [a, b] = L.arcade, n = Math.max(1, Math.ceil((b - a - 8) / 58)), pitch = (b - a - 8) / n;
    html += `<div style="position:absolute;left:${Math.round(a + 2)}px;top:${h - S.arch.h - BACK + 8}px;width:${Math.round(b - a - 4)}px;height:${S.arch.h - 8}px;background:#3a3350;opacity:.5"></div>`;
    for (let i = 0; i < n; i++) html += `<div data-tg="arch" style="position:absolute;left:${Math.round(a + i * pitch)}px;top:${h - S.arch.h - BACK}px;width:${Math.ceil(pitch)}px;height:${S.arch.h}px;overflow:hidden">${frameHtml(S.arch, 0, 0, 0, { style: `width:${Math.ceil(pitch)}px;` })}</div>`;
    html += put(S.pillar, b - 8, h, { up: BACK, attrs: 'data-tg="pillar"' });
  }
  if (L.house) {
    html += facade(S, h, L.house, 80, { attrs: 'data-tg="house"' });
    html += foot(S.door, 32, { up: BACK, f: s.open || (!s.night && s.maker) ? 0 : 1, attrs: 'data-tg="door"' });
    // the finished masks on their nails: one is always there
    for (let i = 0; i < s.masks; i++) { const chip = i === 2 && s.chip; html += foot(chip ? S.wallChip : S.wallMask, i * 33, { f: chip ? 0 : i, up: 46, attrs: `data-tg="mask" data-chip="${chip ? 1 : 0}"` }); }
    html += foot(s.night ? S.bench : S.stool, 2, { up: BACK - 2, attrs: 'data-tg="bench"' }) + foot(S.half, 3, { up: BACK + 12, attrs: 'data-tg="half"' });
    if (s.lamp) html += steadyGlowHtml(50, 74, h - 40, { opacity: 0.85 }) + foot(S.lamp, 67, { up: 32 });
  }
  if (s.night && L.house) html += foot(S.chair, 102, { up: 2, attrs: 'data-tg="chair"' }) + foot(S.cat, 30 - (s.lean ? 4 : 0), { up: BACK + 12, attrs: `data-tg="cat" data-lean="${s.lean || 0}"` });
  if (L.step) html += band(S.step, L.step[0], L.step[1], h - S.step.h, S.step.h, { attrs: 'data-tg="step"' });
  for (const [who, f] of Object.entries(s.folk)) {
    const sp = FOLK_ART[folkWearOf(P, who)]()[`${who}_${folkWearOf(P, who)}`], at_ = s.at[who];
    // the people on the left look right, at the road
    if (at_ != null) html += put(sp, at_ - sp.w / 2, h, { f, up: BACK + (who === "maker" ? 1 : 0) - 2, attrs: `data-tg-folk="${who}" data-f="${f}"` });
  }
  return html;
}
// a card beside the street's, at the same height: the other group comes down a side street there; the road goes on to
// that card's far end, past more houses, maize and two neighbours on the pavement
function sideHtml(s, w, h, P, right) {
  const S = sprites(), m = ([a, b]) => (right ? [a, b] : [w - b, w - a]), parts = [], green = [];
  let x = 112;
  for (let i = 0; w - x > 20; i++) { const gap = Math.min(w - x, i % 2 ? 30 : 44); green.push([x, x + gap]); x += gap; if (w - x > 20) { const b = w - x < 84 ? w : x + 58; parts.push([x, b]); x = b; } }
  let html = `<div data-tg="hills" style="position:absolute;left:0;top:${h - BACK - S.hills.h}px;opacity:.6">${[[40, 72], ...green].map(m).map(([a, b]) => `<div style="position:absolute;left:${Math.round(a)}px;top:0;width:${Math.round(b - a)}px;height:${S.hills.h}px;background:url(${S.hills.url}) repeat-x ${-Math.round(a)}px 0/${S.hills.w}px ${S.hills.h}px;image-rendering:pixelated"></div>`).join("")}</div>`;
  html += laneHtml(S, h, m([40, 72]), P, false) + green.filter((_, i) => i % 2).map((g) => { const [a, b] = m(g); return put(S.maize, (a + b - S.maize.w) / 2, h, { up: BACK, attrs: 'data-tg="maize"', style: P.rain ? "filter:saturate(1.7) brightness(.85)" : "opacity:.85" }); }).join("") + ground(S, w, h);
  [[0, 40], [72, 112], ...parts].forEach((p, i) => { html += facade(S, h, m(p), 60 + (i % 3) * 4, { windows: true, wall: ["#e6d3a8", "#d9b48a", "#d8c9b4"][i % 3], attrs: 'data-tg="house"' }); });
  for (const [who, at_] of [["lad", 130], ["aunt", 158]]) if (at_ < w - 12) { const wear = folkWearOf(P, who), sp = FOLK_ART[wear]()[`${who}_${wear}`]; html += put(sp, (right ? at_ : w - at_) - sp.w / 2, h, { f: P.wet ? PF.brolly : s[who] || 0, up: BACK - 2, attrs: `data-tg-side="${who}"`, style: right ? "transform:scaleX(-1)" : "" }); }
  return html;
}
function sideFor(run, card, cards, P) {
  const c = cards.find((o) => o.el !== card.el && Math.abs(o.top - card.top) <= 6 && o.room >= 56 && o.width >= 130 && [o.l - (card.l + card.width), card.l - (o.l + o.width)].some((g) => g >= 0 && g <= 44));
  if (!c) return null;
  const right = c.l > card.l, x0 = c.l + (right ? 0 : c.width - 112);
  // where a second small card carries on the same edge (two tiles under one wide card), the street goes on over it to its end
  const next = cards.find((o) => o.el !== c.el && o.el !== card.el && Math.abs(o.top - c.top) <= 2 && (right ? o.l - (c.l + c.width) : c.l - (o.l + o.width)) >= 0 && (right ? o.l - (c.l + c.width) : c.l - (o.l + o.width)) <= 20);
  const more = next ? (right ? next.l + next.width - (c.l + c.width) : c.l - next.l) : 0;
  run.tgSide = run.tgSide && !run.tgSide.dead ? run.tgSide : run.decorate({ id: "tg-side", zone: "top", h: 76, inset: 0, sink: 2, data: {}, pick: (cs) => cs.filter((o) => o.el === c.el), draw: (box) => { box.el.innerHTML = `<div style="position:absolute;left:${right ? 0 : -more}px;top:0;width:${box.w + more}px;height:${box.h}px">${sideHtml(box.data, box.w + more, box.h, P, right)}</div>`; }, grow: (box) => fadeIn(box, 600), leave: fadeOut });
  return { c, right, lane: [x0 + 40, x0 + 72], y: c.top - (c.cap ? 2 : 0), edge: right ? c.l + 16 : c.l + c.width - 16 };
}
// the two neighbours on that card wave now and then, for as long as the show plays there
function neighbours(X) {
  const d = X.run.tgSide;
  let n = 0;
  const tick = () => {
    if (X.C.halted || X.run.dead || X.over || !d || d.dead) return;
    const k = n++ % 6;
    Object.assign(d.data, { lad: k === 1 || k === 2 ? PF.wave : k === 4 ? PF.nod : 0, aunt: k === 2 || k === 3 ? PF.wave : 0 });
    DECOR.redraw(d);
    X.run.later(900, tick);
  };
  if (d && !d.dead && !X.P.wet) tick();
}
function streetFor(run, card, P, plan) {
  let d = run.tg && run.tg.d;
  if (d && !d.dead && run.tg.el === card.el) return d;
  const data = { plan, maker: false, open: false, night: P.night, masks: 3, chip: false, lamp: P.lamp, folk: {}, at: streetOf(card.width).folk };
  d = run.decorate({
    id: "tg-street", zone: "top", h: 86, inset: 0, sink: 2, data,
    pick: (cards) => cards.filter((c) => c.el === card.el),
    draw: (box) => { box.el.innerHTML = streetHtml(box.data, box.w, box.h, P); },
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  });
  run.tg = { d, el: card.el };
  return d;
}
const street = (X, o) => { if (X.d && !X.d.dead) { Object.assign(X.d.data, o); DECOR.redraw(X.d); } };
const pose = (X, who, f) => { if (X.d && !X.d.dead && X.d.data.folk[who] != null && X.d.data.folk[who] !== f) { X.d.data.folk = { ...X.d.data.folk, [who]: f }; DECOR.redraw(X.d); } };

// ---- people on the move
const fade = (X, a, from, to, ms, delay = 0) => { if (!X.C.halted && !X.run.dead) X.run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: ms, delay: Math.max(0, delay), fill: "both" }); };
const at = (X, x) => X.left + x;
function put2(X, a, x, d, f, y = X.y) { X.C.place(a, x, y, d); X.C.pose(a, f, d); return a; }
// what lies outside [lo, hi] (screen px) stays out of sight for whoever walks behind this curtain: it stands still and
// the walkers move in it, so the cut stays at the house's corner or at the card's end
function curtain(X, [lo, hi]) {
  const key = `${Math.round(lo)},${Math.round(hi)}`;
  if (!X.curtains[key]) {
    const el = X.curtains[key] = document.createElement("div"), [l, r] = key.split(",");
    el.dataset.tg = "curtain";
    el.style.cssText = `position:absolute;left:0;top:0;width:0;height:0;clip-path:polygon(${l}px -999px,${r}px -999px,${r}px 9999px,${l}px 9999px)`;
    X.run.stage.insertBefore(el, X.air.nextSibling);
    X.marks.push(el);
  }
  return X.curtains[key];
}
const behind = (X, a, clip) => { const to = clip ? curtain(X, clip) : X.run.stage; if (a.el.parentNode !== to) to.appendChild(a.el); };
// walk to x (screen px) at `speed`, the frames from..from+3, then stand in `end`; out: fade away as it gets there.
// clip [lo, hi]: what is left of lo or right of hi stays out of sight, so that it comes out from behind a house's
// corner or past the card's end and goes off the same way; y: the feet at the end
async function go(X, a, x, speed, from, end, o = {}) {
  const C = X.C, x0 = a.x, y0 = a.y, d = Math.sign(x - x0) || a.d, ms = Math.max(1, (Math.abs(x - x0) / speed) * 1000), y1 = o.y != null ? o.y : y0;
  if (a.tiger) dressFor(X, a, d);
  behind(X, a, o.clip);
  C.cycle(a, from, a.steps || 4, o.cycle || 640, d);
  a.x = x; a.y = y1; a.moving = true;
  if (o.out) fade(X, a, 1, 0, Math.min(700, ms), ms - 700);
  if (o.clip && !C.halted && !X.run.dead) a.el.style.opacity = "1";
  if (X.P.snow) printsFor(X, x0, x, ms);
  const ok = await C.move(a.el, [C.at(a, x0, y0), C.at(a, x, y1)], ms);
  a.moving = false;
  if (ok) C.pose(a, end, d);
  return ok;
}
// in from beyond: placed at x0 unseen, fading in as it walks
const enter = (X, a, x0, x, speed, from, end, o = {}) => { X.C.place(a, x0, o.y != null ? o.y : X.y, Math.sign(x - x0) || 1); fade(X, a, 0, 1, 600); return go(X, a, x, speed, from, end, o); };
// in past the card's end or from behind a corner: cut there, never faded
const comeIn = (X, a, x0, x, speed, from, end, o) => { X.C.place(a, x0, o.y0 != null ? o.y0 : X.y, Math.sign(x - x0) || 1); return go(X, a, x, speed, from, end, o); };
// off past the card's end at the side of d, and gone
const ends = (X) => [X.left, X.left + X.W];
async function goOff(X, a, d, speed, from, end, o = {}) {
  const ok = await go(X, a, d < 0 ? X.left - 34 : X.left + X.W + 34, speed, from, end, { ...o, clip: ends(X) });
  a.el.style.opacity = "0";
  if (ok) a.el.remove();
  return ok;
}
const all = (list) => Promise.all(list).then((r) => r.every(Boolean));
const after = (X, ms, fn) => X.C.wait(ms).then((ok) => ok && fn());
function dressFor(X, a, d) {
  const wear = wearOf(X.P, d, a.fogged), key = `${a.tiger}_${wear}`;
  if (a.key !== key) { a.key = key; X.C.swap(a, WEAR_ART[wear]()[key]); }
}
// a tiger: its chain in its hand ("t"), or wound on its shoulder ("g"); mouth: where its breath comes from
function tigerActor(X, k, o = {}) {
  const pre = o.carry ? "g" : "t", wear = wearOf(X.P, -1), tag = `${pre}${k}`, key = `${tag}_${wear}`;
  const a = X.C.actor(WEAR_ART[wear]()[key], "tiger", { name: "tiger" });
  a.tiger = tag; a.key = key; a.kind = k; a.steps = o.carry ? 2 : 4; a.half = 20;
  a.el.dataset.k = k; a.el.dataset.chain = o.carry ? "shoulder" : "hand";
  a.el.style.opacity = "0";
  if (X.P.cold) breathes(X, a, TG_KINDS[k].leg > 6 ? 15 : 11, TH * 2 - (TG_KINDS[k].leg + TG_KINDS[k].torso) * 2 - 6);
  return a;
}
function folkActor(X, who) {
  const wear = folkWearOf(X.P, who), a = X.C.actor(FOLK_ART[wear]()[`${who}_${wear}`], who);
  a.el.style.opacity = "0"; a.steps = 2;
  if (X.P.cold) breathes(X, a, 10, a.h - (FOLK[who].leg + FOLK[who].torso) * 2 - 6);
  return a;
}
function dogActor(X) { const a = X.C.actor(X.S.dog, "dog"); a.el.style.opacity = "0"; a.steps = 2; a.dog = true; return a; }
// a puff now and then, from the mouth, ahead of the face
function breathes(X, a, dx, top) {
  const puffOne = () => {
    if (X.C.halted || X.run.dead || !a.el.isConnected) return;
    const p = shown(a.el) && actorAt(a.el);
    if (p) rise(X.run, X.air, X.S.breath, p.x + p.d * (dx + 5), p.top + top + 6, { dx: p.d * (a.moving ? 44 : 14), up: 8, ms: 1100, clear: true });
    X.run.later(1500 + Math.random() * 500, puffOne);
  };
  X.run.later(700 + Math.random() * 700, puffOne);
}
// paw prints and the chain's line in the snow, behind whoever walks
function printsFor(X, x0, x1, ms) {
  const n = Math.floor(Math.abs(x1 - x0) / 34);
  for (let i = 0; i < n; i++) X.run.later((ms * (i + 0.7)) / (n + 0.5), () => {
    if (X.C.halted || X.run.dead) return;
    const sp = X.S.prints, x = x0 + ((x1 - x0) * (i + 0.2)) / (n + 0.5);
    if (X.stamped.some((s) => Math.abs(s - x) < 24)) return;
    X.stamped.push(x);
    const el = frameEl(sp, 0, x - sp.w / 2, X.y - sp.h + 4, {});
    if (!X.L.c) el.dataset.sfFixed = ""; else el.dataset.sfTied = "";
    X.run.stage.appendChild(el);
    X.marks.push(el);
  });
}
const rattle = (X, x, ms = 900) => rise(X.run, X.run.stage, X.S.rattle, x, X.y - 2, { dx: 0, up: 8, ms, cls: "tg-rattle" });
// in bounds to x at RUN_V, one even run in one go, so that nobody behind or before it is ever caught up with. The figure
// itself leaves the ground inside its frames, its chain's end does not
async function bounds(X, a, x) {
  const { C } = X, x0 = a.x, d = Math.sign(x - x0) || a.d, ms = (Math.abs(x - x0) / RUN_V) * 1000, n = Math.max(1, Math.round(Math.abs(x - x0) / 44)), id = a.run_ = (a.run_ || 0) + 1;
  const show = (t, f) => X.run.later(t, () => { if (a.run_ === id && !C.halted && !X.run.dead) C.pose(a, f, d); });
  dressFor(X, a, d);
  C.pose(a, TG_F.leapLow, d);
  for (let i = 0; i < n; i++) for (const [u, f] of [[0, TG_F.leapLow], [0.2, TG_F.leap], [0.66, TG_F.leapLow], [0.86, TG_F.walk]]) if (i + u) show((ms * (i + u)) / n, f);
  a.x = x; a.moving = true;
  const ok = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms);
  a.moving = false; a.run_++;
  return ok;
}
// the foot comes down: dust to both sides of it
const dust = (X, x) => { for (const [dx, t] of [[-9, 0], [10, 60], [2, 140]]) rise(X.run, X.run.stage, X.S.dust, x + dx, X.y + 1, { dx: dx * 1.6, up: 9, ms: 1000, delay: t, hold: 0.5, cls: "tg-dust" }); };
// rattle marks for as long as the tigers walk
function rattling(X, M) {
  let n = 0;
  const tick = () => {
    if (X.C.halted || X.run.dead || !X.loud) return;
    const walking = M.filter((a) => a.moving && a.tiger);
    if (walking.length) { const a = walking[n++ % walking.length], p = actorAt(a.el); if (p && shown(a.el)) rattle(X, p.x - p.d * 20); }
    X.run.later(420, tick);
  };
  X.loud = true;
  tick();
}
// in fog: the sound first, then a pale shape with dull mirrors, then the yellow, which stays
function comeClear(X, M, wait = 1500) {
  if (!X.P.fog) return;
  const wear = (a) => (a.dog ? X.C.swap(a, a.fogged ? X.S.dogFog : X.S.dog) : dressFor(X, a, a.d));
  M.forEach((a, i) => { a.fogged = true; wear(a); X.run.later(wait + i * 250, () => { if (!X.C.halted && !X.run.dead && a.el.isConnected) { a.fogged = false; wear(a); } }); });
}

// ---- the scenes on a card or along the bottom
// the onlookers: the maker out of his door, the others walking in from the left end; then the street keeps them
async function onlookers(X) {
  const d = X.d;
  if (!d || d.data.maker || !streetPlan(X.W, X.plan).house) return true;
  const who = Object.keys(d.data.at).filter((w) => w !== "maker"), lead = Math.max(...who.map((w) => d.data.at[w]));
  street(X, { maker: true, folk: { maker: PF.stand } });
  await Promise.all(who.map((w) => { const a = folkActor(X, w); a.el.dataset.n = w; return comeIn(X, a, at(X, d.data.at[w] - lead - 20), at(X, d.data.at[w]), 52, X.P.rain ? PF.b1 : PF.w1, X.P.rain ? PF.brolly : PF.stand, { y0: X.y - BACK + 2, clip: ends(X) }).then((ok) => { if (ok) { street(X, { folk: { ...d.data.folk, [w]: X.P.rain ? PF.brolly : PF.stand } }); a.el.remove(); } return ok; }); }));
  return !X.C.halted;
}
// the line, head (leftmost) first: the six, the very small one last, each at its place; and the two dog figures, who trot
// along the same road ahead of it
function lineUp(X) {
  const st = X.st, M = TIGERS.map((k) => tigerActor(X, k)), dogs = [dogActor(X), dogActor(X)];
  dogs.forEach((a) => { a.el.style.zIndex = "2"; });
  return { M, dogs, xs: TIGERS.map((_, i) => at(X, st.road + i * st.sp)) };
}
const tigersOf = (M) => M.filter((a) => a.tiger);
// a hop for a row of people without a chain, each a beat behind the one before
function hops(X, M, n, px_ = 9) {
  M.forEach((a, i) => X.run.fx(a.el.sq, Array.from({ length: n * 2 + 1 }, (_, k) => ({ transform: `translateY(${k % 2 ? -px_ : 0}px)` })), { duration: n * 520, delay: i * 70, easing: "ease-in-out" }));
}
// beat 3: the prance: a hop, a turn on the spot; in rain every mask goes up and the dance is on the spot
// (the hop is in the frames: a tiger's feet leave the ground, its chain's end stays there)
async function prance(X, M, dogs = []) {
  const { C, P } = X, T = tigersOf(M);
  if (P.rain) {
    X.run.stage.dataset.tgBeat = "up";
    T.forEach((a) => C.pose(a, TG_F.up, -1));
    X.cheering = true;
    for (const w of ["gran", "mum", "dad", "girl"]) pose(X, w, PF.cheer);
    await $(C.wait(1600));
    hops(X, dogs, 5);
    for (let i = 0; i < 12; i++) { T.forEach((a, k) => C.pose(a, TG_F.upPrance + ((i + k) % 2), -1)); if (i % 2) rattle(X, T[(i >> 1) % T.length].x + 14, 700); await $(C.wait(250)); }
    T.forEach((a) => C.pose(a, TG_F.up, -1));
    await $(C.wait(700));
    for (const w of ["gran", "mum", "dad", "girl"]) pose(X, w, PF.brolly);
    X.run.stage.dataset.tgBeat = "";
    return true;
  }
  X.run.stage.dataset.tgBeat = "prance";
  hops(X, dogs, 3);
  for (let i = 0; i < 10; i++) {
    const turned = i >= 3 && i < 7;
    T.forEach((a, k) => { dressFor(X, a, turned ? 1 : -1); C.pose(a, TG_F.prance + ((i + k) % 2), turned ? 1 : -1); });
    if (i % 2) rattle(X, T[(i >> 1) % T.length].x + 14, 700);
    await $(C.wait(240));
  }
  T.forEach((a) => { dressFor(X, a, -1); C.pose(a, TG_F.stand, -1); });
  // one stops and tips its whole head up at the sky
  C.pose(T[1], TG_F.up, -1);
  await $(C.wait(1500));
  C.pose(T[1], TG_F.stand, -1);
  X.run.stage.dataset.tgBeat = "";
  return true;
}
// beats 4 and 5: the grandmother's heart, the dogs at the onlookers' shoes, and the baby, who flinches and gets a slow
// bow from a clear step away
async function byTheKerb(X, M, dogs) {
  const { C, P } = X;
  pose(X, "gran", P.rain ? PF.actB : PF.act);
  const sniffing = Promise.all(dogs.map(async (a, i) => { if (await go(X, a, at(X, X.st.sniff[i]), 78, 1, 0)) C.pose(a, 3, -1); }));
  if (X.d && X.d.data.folk.mum != null && !P.wet) {
    await $(C.wait(500));
    pose(X, "mum", PF.act); // the baby hides its face
    await $(C.wait(600));
    dressFor(X, M[0], 1); C.pose(M[0], TG_F.turn, 1); // the tiger looks away from it
    await $(C.wait(700));
    dressFor(X, M[0], -1); C.pose(M[0], TG_F.bow, -1);
    await $(C.wait(1700));
    pose(X, "mum", PF.stand);
    C.pose(M[0], TG_F.stand, -1);
    await $(C.wait(300));
  } else await $(C.wait(3000));
  await sniffing;
  dogs.forEach((a) => C.pose(a, 0, -1));
  pose(X, "gran", P.rain ? PF.brolly : PF.stand);
  return !C.halted;
}
// the maker nods each time somebody has gone by his door and nobody is before him for as long as the nod takes
function nodding(X, walkers, speed) {
  const door = at(X, X.st.folk.maker);
  let covered = false;
  X.nods = true;
  const tick = () => {
    if (X.C.halted || X.run.dead || !X.nods) return;
    const xs = walkers().filter((a) => shown(a.el)).flatMap((a) => { const p = actorAt(a.el); return p ? (a.half > 24 ? [p.x - a.half + 20, p.x, p.x + a.half - 20] : [p.x]) : []; });
    if (xs.some((x) => Math.abs(x - door) < CLEAR)) covered = true;
    else if (covered && mayNod(xs, door, speed)) {
      covered = false;
      pose(X, "maker", PF.nod);
      X.run.later(750, () => pose(X, "maker", PF.stand));
    }
    X.run.later(80, tick);
  };
  tick();
}
// beat 6: the giant mask, upright between two tigers, each with both gloves on a pole of its frame, their chains
// round their shoulders; it stops by the girl, then goes the way of the line, past the maker's door
const CARRY = POLE + 16; // px from the mask's middle to each carrier
const tiltOf = (P) => (P.wind ? 5 : P.storm ? 4 : 0);
function giantActors(X) {
  const { C, S, P } = X, g = C.actor(P.wet ? S.giantWet : S.giant, "giant"), a = tigerActor(X, "A", { carry: true }), b = tigerActor(X, "B", { carry: true }), tilt = tiltOf(P);
  g.el.style.opacity = "0";
  g.half = 40;
  if (P.wet) C.cycle(g, 0, 3, 600, 1); // the rain runs down it
  if (tilt) { g.el.dataset.sfReach = "6"; g.el.sq.style.transformOrigin = "50% 60%"; g.el.sq.style.transform = `rotate(${tilt}deg)`; }
  // (they look ahead, to the left: the one before holds the pole behind it, the other the pole before it)
  return [[g, 0, 0, 0], [a, -CARRY, TG_F.carryB, TG_F.carryBStand], [b, CARRY, TG_F.carry, TG_F.carryStand]];
}
function giantWalk(X, G, from, to, speed, clip) {
  const { C } = X, ms = (Math.abs(to - from) / speed) * 1000;
  return all(G.map(([t, dx, walk, stand]) => {
    C.place(t, from + dx, X.y, t.tiger ? -1 : 1);
    if (t.tiger) { dressFor(X, t, -1); C.cycle(t, walk, 2, 640, -1); }
    t.x = to + dx; t.moving = true;
    behind(X, t, clip);
    t.el.style.opacity = "1";
    return C.move(t.el, [C.at(t, from + dx, X.y), C.at(t, to + dx, X.y)], ms).then((ok) => { t.moving = false; if (ok && t.tiger) C.pose(t, stand, -1); return ok; });
  }));
}
async function giant(X) {
  const { C, P } = X, speed = P.storm ? 40 : 54, mid = at(X, X.st.folk.mum != null ? 224 : 176), G = giantActors(X);
  X.giantG = G.map(([t]) => t);
  X.run.stage.dataset.tgBeat = "giant";
  await $(giantWalk(X, G, X.left + X.W + CARRY + 34, mid, speed, ends(X)));
  pose(X, "girl", P.rain ? PF.cheer : PF.act);
  await $(C.wait(2400));
  X.run.later(1500, () => pose(X, "girl", P.rain ? PF.brolly : PF.stand));
  await $(giantWalk(X, G, mid, X.left - CARRY - 34, speed, ends(X)));
  G.forEach(([t]) => { t.el.style.opacity = "0"; t.el.remove(); });
  return true;
}
// how the street is built: an arcade all afternoon (its shade and step) and all through a storm, so that it never
// comes and goes between two turns
const planKey = (ctx, P) => ({ afternoon: ctx.phase === "afternoon", storm: P.storm });
// the parade on a wide card: in at the right end, past the onlookers and the maker's door, and off at the left end
async function parade(X) {
  const { C, P } = X, speed = P.storm ? 34 : 48, end = X.left + X.W, far = end + 34;
  await $(onlookers(X));
  for (let i = 0; i < 3; i++) { rattle(X, end - 24 - i * 34, 900); await $(C.wait(350)); }
  const { M, dogs, xs } = lineUp(X), walkD = { y0: X.y + 1, y: X.y + 1, clip: ends(X) }, spots = X.st.dogs.map((x) => at(X, x));
  comeClear(X, [...dogs, ...M]);
  rattling(X, M);
  // (the dogs first, the one that goes farthest before the other)
  const lead = 1500;
  await $(all([...M.map((a, i) => after(X, lead + ((xs[i] - xs[0]) / speed) * 1000, () => comeIn(X, a, far, xs[i], speed, TG_F.walk, TG_F.stand, { clip: ends(X) }))),
    ...dogs.map((a, i) => after(X, i ? 0 : 700, () => comeIn(X, a, far, spots[i], speed + 14, 1, 0, walkD)))]));
  // beat 2: the whole line in sight, prowling on the spot, the heads swinging
  X.run.stage.dataset.tgBeat = "line";
  M.forEach((a, k) => C.cycle(a, TG_F.walk, 4, 900 + k * 20, -1));
  await $(C.wait(P.storm ? 3800 : 2400));
  M.forEach((a) => C.pose(a, TG_F.stand, -1));
  await $(prance(X, M, dogs));
  X.run.stage.dataset.tgBeat = "kerb";
  await $(byTheKerb(X, M, dogs));
  // and on, past everybody and the door, two and two, with room between the pairs; the dogs trot off ahead of them
  X.run.stage.dataset.tgBeat = "past";
  const later = (i) => ((i >> 1) * 92 + (i % 2) * 8) / speed * 1000, dogsGo = [350, 0];
  nodding(X, () => [...M, ...dogs, ...(X.giantG || [])], speed);
  const gone = all([...M.map((a, i) => after(X, 900 + later(i), () => goOff(X, a, -1, speed, TG_F.walk, TG_F.stand))), ...dogs.map((a, i) => after(X, dogsGo[i], () => goOff(X, a, -1, speed + 14, 1, 0)))]);
  // near its end, the giant mask, as the very small one goes by the onlookers
  await $(C.wait(((xs[5] - at(X, 110)) / speed) * 1000 + later(5)));
  await $(giant(X));
  await $(gone);
  X.nods = false; X.giantG = null;
  X.run.stage.dataset.tgBeat = "";
  return true;
}
// speech marks at a mouth, no words
const speak = (X, a) => rise(X.run, X.run.stage, X.S.speech, a.x + a.d * 17, X.y - 22, { dx: a.d * 8, up: 10, ms: 900 });
// The teasing and the chase (chaseOf, chaseRuns): the tigers prowl along with their backs to the children, who have come up
// behind them; the nearest one turns, they run off round the houses and back, the tigers bounding behind; it stops short,
// stamps and turns away. Nobody is caught, held or touched, and no tiger comes near an onlooker.
async function teasing(X) {
  const { C, run } = X, W = X.W, wide = X.kind === "wide" && !!(X.d && X.d.data.at && streetPlan(W, X.plan).house);
  if (wide) await $(onlookers(X));
  const Q = chaseOf(W, wide, Math.min(3, X.D.st.tease || 0) * 4), runs = chaseRuns(Q, W), end = X.left + W, far = end + 34, V = (v) => at(X, v), edge = { clip: ends(X) };
  const names = Q.kids.length > 2 ? ["kid1", "kid2", "kid3"] : ["kid1", "kid3"], kids = names.map((n) => folkActor(X, n)), dogs = Q.dogPlaces.map(() => dogActor(X)), T = Q.kinds.map((k) => tigerActor(X, k));
  const who = { kid: kids, tiger: T, dog: dogs };
  run.stage.dataset.tgBeat = "kerb";
  rattle(X, end - 24, 1000);
  await $(C.wait(700));
  comeClear(X, [...dogs, ...T], 1600);
  rattling(X, T);
  // down the road: the dog figure, the very small one, the big one last
  const walkIn = [...Q.dogs.map((x, i) => [dogs[i], x, 1, 0]), ...Q.tigers.map((x, j) => [T[j], x, TG_F.walk, TG_F.stand]).reverse()];
  await $(all([...walkIn.map(([a, x, from, f], i) => after(X, i * 700, () => comeIn(X, a, far, V(x), 52, from, f, edge))),
    ...kids.map((a, i) => after(X, walkIn.length * 700 + 900 + i * 380, () => comeIn(X, a, far, V(Q.kids[i]), 62, KF.w1, KF.stand, { ...edge, cycle: 460 })))]));
  const cup = async (d) => {
    run.stage.dataset.tgBeat = "tease";
    kids.forEach((a) => C.pose(a, KF.cup, d));
    for (let i = 0; i < 4; i++) { kids.forEach((a, k) => { if (k === i % kids.length) speak(X, a); }); await $(C.wait(450)); }
    return true;
  };
  await $(cup(-1));
  // the head turns slowly towards them; the mirrors look
  C.pose(T[0], TG_F.shake, -1);
  await $(C.wait(500));
  dressFor(X, T[0], 1); C.pose(T[0], TG_F.turn, 1);
  speak(X, kids[0]);
  await $(C.wait(600));
  for (const a of T.slice(1)) { dressFor(X, a, 1); C.pose(a, TG_F.turn, 1); }
  dogs.slice(0, Q.dogs.length).forEach((a) => C.pose(a, 0, 1));
  await $(C.wait(700));
  // they run; the tigers bound after them, one bound behind, the dog figure last
  run.stage.dataset.tgBeat = "chase";
  const play = (list) => all(list.map((r) => {
    const a = who[r.who][r.i], back = r.x0 > r.x1;
    return after(X, r.t, async () => {
      if (back) { C.place(a, V(r.x0), X.y, -1); a.el.style.opacity = "1"; }
      behind(X, a, ends(X));
      const ok = r.who === "tiger" ? await bounds(X, a, V(r.x1)) : await go(X, a, V(r.x1), RUN_V, r.who === "kid" ? KF.run1 : 1, r.who === "kid" ? KF.pant : 0, { ...edge, cycle: r.who === "kid" ? 300 : 340 });
      if (ok && !back) a.el.style.opacity = "0";
      if (ok && back && r.who === "tiger") C.pose(a, TG_F.stand, -1);
      return ok;
    });
  }));
  await $(play(runs.out));
  await $(C.wait(350));
  await $(play(runs.back));
  // it stops short of them: one knee up, the foot down in a puff of dust; the children jump and laugh
  run.stage.dataset.tgBeat = "stamp";
  C.pose(T[0], TG_F.stampUp, -1);
  kids.forEach((a) => C.pose(a, KF.stand, 1));
  await $(C.wait(750));
  C.pose(T[0], TG_F.stamp, -1); dust(X, T[0].x - 8); rattle(X, T[0].x + 20);
  kids.forEach((a) => C.pose(a, KF.laugh, 1));
  hops(X, kids, 3, 10); hops(X, dogs, 2, 6);
  await $(C.wait(1000));
  for (let i = 0; i < 4; i++) { C.pose(T[0], TG_F.shake + (i % 2), -1); await $(C.wait(240)); }
  // and it turns away, back to its place in the line
  run.stage.dataset.tgBeat = "panting";
  kids.forEach((a) => C.pose(a, KF.pant, 1));
  for (const a of T.slice(1).reverse()) { dressFor(X, a, 1); C.pose(a, TG_F.turn, 1); }
  dogs.forEach((a) => C.pose(a, 0, 1));
  await $(go(X, T[0], V(Q.places[0]), 40, TG_F.walk, TG_F.stand, edge));
  await $(C.wait(500));
  // the children creep after it and cup their hands again
  run.stage.dataset.tgBeat = "creep";
  await $(all(kids.map((a) => go(X, a, a.x + 8, 24, KF.w1, KF.stand, { ...edge, cycle: 560 }))));
  await $(cup(1));
  diaryMark(X.D, "tease", (X.D.st.tease || 0) + 1);
  // they all go on up the road, the dogs first; the children laugh and go after
  run.stage.dataset.tgBeat = "off";
  kids.forEach((a) => C.pose(a, KF.laugh, 1));
  const order = [...dogs.slice().reverse(), ...T.slice().reverse()];
  await $(all([...order.map((a, i) => after(X, i * 350, () => goOff(X, a, 1, 54, a.tiger ? TG_F.walk : 1, a.tiger ? TG_F.stand : 0))), ...kids.map((a, i) => after(X, order.length * 350 + 1300 + i * 250, () => goOff(X, a, 1, 62, KF.w1, KF.stand, { cycle: 460 })))]));
  run.stage.dataset.tgBeat = "";
  return true;
}
// a card of 180 to 260 px: two tigers and two children, who run ahead of them past the door
async function midParade(X) {
  const { C, run } = X, W = X.W, end = X.left + W, far = end + 34, edge = { clip: ends(X) };
  const kids = ["kid1", "kid3"].map((n) => folkActor(X, n)), kxs = [at(X, W - 130), at(X, W - 152)];
  await $(all(kids.map((a, i) => after(X, (1 - i) * 350, () => comeIn(X, a, far, kxs[i], 60, KF.w1, KF.stand, edge)))));
  kids.forEach((a) => C.pose(a, KF.stand, 1));
  rattle(X, end - 24, 1000);
  await $(C.wait(700));
  const T = ["A", "F"].map((k) => tigerActor(X, k)), xs = [at(X, W - 66), at(X, W - 28)];
  comeClear(X, T, 1400);
  rattling(X, T);
  await $(all(T.map((a, i) => after(X, i * 900, () => comeIn(X, a, far, xs[i], 42, TG_F.walk, TG_F.stand, edge)))));
  run.stage.dataset.tgBeat = "line";
  T.forEach((a, k) => C.cycle(a, TG_F.walk, 4, 900 + k * 60, -1));
  await $(C.wait(1800));
  await $(prance(X, T));
  kids.forEach((a) => C.pose(a, KF.laugh, 1));
  await $(C.wait(900));
  run.stage.dataset.tgBeat = "past";
  await $(all([...kids.map((a, i) => after(X, (1 - i) * 150, () => goOff(X, a, -1, 80, KF.run1, KF.stand, { cycle: 340 }))), ...T.map((a, i) => after(X, 500 + i * 150, () => goOff(X, a, -1, 46, TG_F.walk, TG_F.stand)))]));
  run.stage.dataset.tgBeat = "";
  return true;
}
// gathering: three out of the left side street, three and the dogs out of the right one (or out of the one on the card
// beside this, where there is one); mask to mask, then one line
async function gathering(X) {
  const { C, P } = X, wide = X.kind === "wide", W = X.W, L = streetPlan(W, X.plan), side = sideFor(X.run, X.L.c, X.cards, P);
  const lk = wide ? ["A", "B", "C"] : ["A"], rk = wide ? ["D", "E", "F"] : ["F"], lo = (L.left ? L.left[0] : 0) + 24, hi = Math.min(W - 18, side && side.right ? W : L.right ? L.right[1] - 22 : W);
  const spots = gatherOf(lo, hi, wide), m = spots.dogs.length, left = lk.map((k) => tigerActor(X, k)), right = rk.map((k) => tigerActor(X, k)), pups = [...spots.dogs, ...spots.early].map(() => dogActor(X));
  const lx = spots.left.map((x) => at(X, x)), rx = spots.right.map((x) => at(X, x)), dx = [...spots.dogs, ...spots.early].map((x) => at(X, x));
  comeClear(X, [...left, ...right, ...pups], 1900);
  // the side street each group comes out of: where its near corner is, and which way out
  const gate = (s) => {
    const other = side && side.right === (s > 0), lane = other ? side.lane : (s > 0 ? L.right : L.left).map((v) => at(X, v)), corner = s > 0 ? lane[1] : lane[0];
    return { other, x0: corner + s * 18, y0: (other ? side.y : X.y) - BACK + 1, clip: s > 0 ? [-9999, corner] : [corner, 9999], mouth: (lane[0] + lane[1]) / 2 };
  };
  const G = { "-1": gate(-1), 1: gate(1) };
  // the sound first
  for (let i = 0; i < 3; i++) { for (const s of [-1, 1]) rise(X.run, X.run.stage, X.S.rattle, G[s].mouth + i * s * -6, G[s].y0 + 2, { dx: 0, up: 10, ms: 1000, cls: "tg-rattle" }); await $(C.wait(430)); }
  rattling(X, [...left, ...right]);
  const come = async (a, s, x, y) => {
    const g = G[s], f = a.tiger ? [TG_F.walk, TG_F.stand] : [1, 0];
    if (!g.other) return comeIn(X, a, g.x0, x, 48, ...f, { y0: g.y0, y, clip: g.clip });
    // down the other card's street to its end, one low bound across, and on
    const e = side.edge, in_ = s > 0 ? X.left + W - 16 : X.left + 16;
    return (await comeIn(X, a, g.x0, e, 52, ...f, { y0: g.y0, y: side.y, clip: g.clip })) && (a.y = y, behind(X, a, null), a.tiger ? await bounds(X, a, in_) : await go(X, a, in_, 92, ...f)) && go(X, a, x, 48, ...f, { y });
  };
  await $(all([...left.map((a, i) => after(X, i * 900, () => come(a, -1, lx[i], X.y))), ...right.map((a, i) => after(X, i * 900, () => come(a, 1, rx[i], X.y))), ...pups.map((a, i) => after(X, 2700 + i * 550, () => (i < m ? come(a, 1, dx[i], X.y + 1) : comeIn(X, a, X.left - 30, dx[i], 48, 1, 0, { y0: X.y + 1, y: X.y + 1, clip: ends(X) }))))]));
  // they look each other over, mask to mask
  X.run.stage.dataset.tgBeat = "meet";
  left.forEach((a) => C.pose(a, TG_F.turn, 1)); right.forEach((a) => C.pose(a, TG_F.turn, -1));
  await $(C.wait(900));
  C.pose(left[0], TG_F.shake, 1); C.pose(right[0], TG_F.up, -1);
  await $(C.wait(800));
  C.pose(left[0], TG_F.up, 1); C.pose(right[0], TG_F.shake + 1, -1);
  await $(C.wait(800));
  // and fall into one line, all facing the way of the parade
  X.run.stage.dataset.tgBeat = "line";
  left.forEach((a) => C.pose(a, TG_F.prance, 1)); right.forEach((a) => C.pose(a, TG_F.prance, -1)); hops(X, pups, 1, 7);
  await $(C.wait(300));
  [...left, ...right].forEach((a) => { dressFor(X, a, -1); C.pose(a, TG_F.stand, -1); });
  pups.forEach((a) => C.pose(a, 0, -1));
  await $(C.wait(900));
  const line_ = [...left].reverse().concat(right);
  await $(all([...line_.map((a, i) => after(X, i * 160, () => goOff(X, a, -1, 52, TG_F.walk, TG_F.stand))), ...pups.map((a, i) => after(X, i < m ? 900 + i * 200 : 0, () => goOff(X, a, -1, 52, 1, 0)))]));
  X.run.stage.dataset.tgBeat = "";
  return true;
}
// dawn in a yard: the mother zips, the father lowers the mask, the small one looks about; the teenager practises
const MUM = 16, DAD = 12; // px from the child to the middle of the father's sheet, his hands over its head
async function dressing(X) {
  const { C, S, P } = X, W = X.W, bx = at(X, Math.round(W * 0.38)), edge = { clip: ends(X) }, far = X.left + W + 34;
  const rest = restOf(P), kid = C.actor(S[`bare_${rest}`], "child"); kid.el.style.opacity = "0";
  const mum = C.actor(S.mother, "mother"), dad = C.actor(S.father, "father");
  mum.el.style.opacity = dad.el.style.opacity = "0";
  const teen = tigerActor(X, "D"), tx = at(X, W - 40);
  // in on foot: the small one and its mother from the left, the father and after him the teenager from the right
  const come = (a, x0, x, from, end, n, wait) => { a.steps = n; return after(X, wait, () => comeIn(X, a, x0, x, 46, from, end, { ...edge, cycle: 520 })); };
  await $(all([come(kid, X.left - 30, bx, 1, 0, 2, 0), come(mum, X.left - 34, bx - MUM, 3, 5, 2, 620), come(dad, far + 10, bx + DAD + 20, 4, 3, 2, 0), come(teen, far, tx, TG_F.walk, TG_F.stand, 4, 1300)]));
  C.pose(dad, 3, -1); C.pose(kid, 0, 1); C.pose(mum, 5, 1);
  await $(C.wait(1200));
  X.run.stage.dataset.tgBeat = "zip";
  for (let i = 0; i < 6; i++) { C.pose(mum, i % 3, 1); await $(C.wait(420)); }
  C.pose(mum, 5, 1);
  X.run.stage.dataset.tgBeat = "mask";
  await $(go(X, dad, bx + DAD, 40, 4, 0, { ...edge, cycle: 520 })); // a step up to the small one
  await $(C.wait(500));
  C.pose(dad, 1, -1);
  await $(C.wait(1300));
  C.pose(dad, 2, -1);
  await $(C.wait(900));
  // on: the child's sheet takes the mask as the father's hands leave it
  // (no chain for it yet)
  const masked = C.actor(S[`masked_${rest}`], "tiger"); masked.el.dataset.k = "F";
  if (P.cold) breathes(X, masked, 11, 42);
  C.place(masked, bx, X.y, 1); C.pose(masked, TG_F.stand, 1); masked.el.style.opacity = "1";
  kid.el.remove(); C.pose(dad, 6, -1);
  X.run.stage.dataset.tgBeat = "look";
  await $(C.wait(900));
  // it turns its whole body to look at anything
  for (const d of [-1, 1, -1, 1]) { C.pose(masked, TG_F.turn, d); X.run.fx(masked.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${d * 6}deg)` }, { transform: "rotate(0deg)" }], { duration: 500 }); await $(C.wait(750)); }
  // the teenager tries a prowl, and the chain on the ground
  X.run.stage.dataset.tgBeat = "prowl";
  rattling(X, [teen]);
  await $(go(X, teen, tx - 30, 20, TG_F.walk, TG_F.stand));
  rattle(X, teen.x + 22, 1100);
  await $(C.wait(700));
  await $(go(X, teen, tx, 20, TG_F.walk, TG_F.stand));
  C.pose(teen, TG_F.prance, -1); rattle(X, teen.x + 16);
  await $(C.wait(600));
  C.pose(teen, TG_F.stand, -1);
  await $(C.wait(1200));
  // off to the parade, the one nearest the way out first, each a step behind the other
  const leave = (a, from, endF, n, wait) => { a.steps = n; return after(X, wait, () => goOff(X, a, 1, 55, from, endF, { cycle: 460 })); };
  await $(all([leave(teen, TG_F.walk, TG_F.stand, 4, 0), leave(dad, 7, 6, 2, 0), leave(masked, TG_F.walk, TG_F.stand, 4, 700), leave(mum, 3, 5, 2, 900)]));
  return true;
}
// sweat: two or three small drops that fall from a bare brow, now and then (x: the head's middle, y: its brow)
function sweats(X, heads) {
  let n = 0;
  const drop = () => {
    if (X.C.halted || X.run.dead || !X.hotHeads) return;
    const [x, y, on] = heads[n++ % heads.length];
    if (on()) for (let i = 0; i < 2; i++) {
      const el = document.createElement("div");
      el.dataset.tg = "sweat";
      el.style.cssText = "position:absolute;left:0;top:0;width:2px;height:4px;background:#3f8fd0;opacity:0";
      if (X.L.c) el.dataset.sfTied = ""; else el.dataset.sfFixed = "";
      X.run.stage.appendChild(el);
      const dx = i ? 9 : -9, k = (v, o, at_) => ({ transform: `translate(${Math.round(x + dx)}px,${Math.round(y + v)}px)`, opacity: o, ...(at_ != null ? { offset: at_ } : {}) });
      X.run.fx(el, [k(0, 0), k(1, 1, 0.15), k(3, 1, 0.5), k(20, 1, 0.92), k(22, 0)], { duration: 1100, delay: i * 350, easing: "linear", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
    }
    X.run.later(620, drop);
  };
  X.hotHeads = true;
  drop();
}
// shade under the arcade: three sit with their masks off, the very small one keeps its own and drinks through a straw
async function masksOff(X) {
  const { C, S, P, run } = X, W = X.W, L = streetPlan(W, X.plan), a0 = L.arcade ? L.arcade[0] : 0, b0 = L.step ? L.step[1] : W - 8;
  const first = a0 + (W < 360 ? 44 : 48), sp = Math.min(56, (b0 - (W < 360 ? 44 : 52) - first) / 2), seats = [0, 1, 2].map((i) => at(X, first + i * sp)), tx = seats[2] + Math.min(38, at(X, b0) - (W < 360 ? 10 : 14) - seats[2]);
  if (L.house) await $(onlookers(X));
  const far = X.left + W + 34, edge = { clip: ends(X) };
  const kinds = ["A", "B", "D"], T = kinds.map((k) => tigerActor(X, k)), small = tigerActor(X, "F");
  // what there is to drink stands ready in the shade: a cup by each place, on a hot day a jug
  const set = [...seats.map((x) => [S.cup, x + 23]), ...(P.hot ? [[S.jug, seats[1] - 9]] : [])].map(([sp, x]) => { const a = C.actor(sp, "cup"); C.place(a, x, X.y, 1); a.el.style.opacity = "0"; fade(X, a, 0, 1, 500); return a; });
  rattling(X, [...T, small]);
  await $(all([...T, small].map((a, i) => after(X, i * 750, () => comeIn(X, a, far, i < 3 ? seats[i] : tx, 55, TG_F.walk, TG_F.stand, edge)))));
  X.loud = false;
  // each lays its chain down on the stones, and they sit on the step, masked; then each lifts its mask off and stands it on the step beside
  const rest = restOf(P);
  [...T, small].forEach((a) => C.pose(a, TG_F.pick, 1));
  await $(C.wait(450));
  const sit = kinds.map((k, i) => { const a = C.actor(S[k === "B" && P.hot ? "sitB_hot" : `sit${k}_${rest}`], "sitter"); a.el.dataset.k = k; a.el.style.zIndex = String(3 - i); C.place(a, seats[i] - 6, X.y, 1); C.pose(a, 0, 1); return a; }); // (a mask beside one never covers the one before)
  T.forEach((a) => { a.el.style.opacity = "0"; a.el.remove(); });
  const straw = C.actor(S[`straw_${rest}`], "small"); straw.el.style.zIndex = "4"; C.place(straw, tx, X.y, 1); C.pose(straw, 0, 1); small.el.style.opacity = "0"; small.el.remove();
  set.forEach((a) => fade(X, a, 1, 0, 1)); // (from here on they are in the sitters' own frames)
  await $(C.wait(900));
  const bare = [false, false, false];
  sweats(X, seats.map((x, i) => [x, X.y - (STEP_UP + TG_KINDS[kinds[i]].torso + 7) * 2, () => bare[i]]));
  for (const [i, a] of sit.entries()) { C.pose(a, 1, 1); await $(C.wait(700)); C.pose(a, 7, 1); bare[i] = true; await $(C.wait(300)); }
  run.stage.dataset.tgBeat = "drink";
  C.pose(straw, 1, 1);
  for (const a of sit) { C.pose(a, 2, 1); await $(C.wait(200)); }
  for (let i = 0; i < 7; i++) { sit.forEach((a, k) => C.pose(a, (i + k) % 3 === 0 ? 3 : 2, 1)); await $(C.wait(700)); }
  if (P.hot) { // water over a bare head, and the mask back on wet
    run.stage.dataset.tgBeat = "water";
    const w = C.actor(S.water, "water"); w.el.style.zIndex = "5";
    C.pose(sit[1], 7, 1);
    await $(C.wait(450));
    C.pose(sit[1], 6, 1);
    C.place(w, seats[1] + 40, X.y - 30, 1); C.cycle(w, 0, 2, 300, 1);
    C.pose(sit[2], 5, 1);
    await $(C.wait(1500));
    w.el.style.opacity = "0"; w.el.remove();
    C.pose(sit[1], 7, 1); C.pose(sit[2], 7, 1);
    await $(C.wait(600));
    C.pose(sit[2], 1, 1); bare[2] = false;
    await $(C.wait(700));
    C.pose(sit[2], 0, 1);
    await $(C.wait(700));
  }
  run.stage.dataset.tgBeat = "on";
  sit.forEach((a, i) => { if (!(P.hot && i === 2)) C.pose(a, 7, 1); }); // the cups down
  await $(C.wait(450));
  for (const [i, a] of sit.entries()) { if (P.hot && i === 2) continue; bare[i] = false; C.pose(a, 1, 1); await $(C.wait(600)); C.pose(a, 0, 1); }
  X.hotHeads = false;
  C.pose(straw, 0, 1);
  await $(C.wait(800));
  // up, and off up the road, the rightmost first
  const up = kinds.map((k, i) => put2(X, tigerActor(X, k), seats[i], 1, TG_F.pick)), baby = put2(X, tigerActor(X, "F"), tx, 1, TG_F.pick); // the chain in hand again
  [...up, baby].forEach((a) => { dressFor(X, a, 1); a.el.style.opacity = "1"; });
  set.forEach((a) => fade(X, a, 0, 1, 1));
  [...sit, straw].forEach((a) => { a.el.style.opacity = "0"; a.el.remove(); });
  await $(C.wait(450));
  [...up, baby].forEach((a) => C.pose(a, TG_F.stand, 1));
  rattling(X, [...up, baby]);
  await $(C.wait(500));
  await $(all([...up, baby].map((a, i) => after(X, (3 - i) * 200, () => goOff(X, a, 1, 55, TG_F.walk, TG_F.stand)))));
  set.forEach((a) => fade(X, a, 1, 0, 500));
  await $(C.wait(500));
  return true;
}
// dusk: home in ones and twos, masks under their arms; the father hangs the big ones back on their nails, goes up the
// street with empty hands and comes back with the small one asleep against his shoulder
async function home(X) {
  const { C, S, P, run } = X, W = X.W, rest = restOf(P), house = !!X.d, edge = { clip: ends(X) }, far = X.left + W + 44, door = at(X, 56);
  street(X, { masks: 1 });
  const H = (k, name) => { const a = C.actor(S[`home${k}_${rest}`], name); a.el.dataset.k = k; a.el.style.opacity = "0"; a.steps = 4; if (P.cold) breathes(X, a, 12, 20); return a; };
  const walk = (a, x, empty, endF) => go(X, a, x, 50, empty ? 8 : 1, endF != null ? endF : empty ? 7 : 0, { cycle: 640 });
  const come = (a, x) => comeIn(X, a, far, x, 50, 1, 0, { ...edge, cycle: 640 });
  // in at the door, which opens: up on the step and out of sight
  const indoors = async (a) => { street(X, { open: true }); if (!(await C.wait(350))) return false; fade(X, a, 1, 0, 450, 250); if (!(await C.move(a.el, [C.at(a, a.x, X.y), C.at(a, a.x - 6, X.y - BACK)], 700))) return false; a.el.remove(); street(X, { open: false }); return true; };
  const dad = H("C", "father"), w = H("B", "woman"), nail = (i) => at(X, 17 + i * 33) + 21; // (a mask in his raised hands is 21 px ahead of him)
  if (house) {
    await $(come(dad, nail(1)));
    run.stage.dataset.tgBeat = "hang";
    await $(C.wait(250));
    C.pose(dad, 5, -1);
    await $(C.wait(800));
    street(X, { masks: 2 }); C.pose(dad, 7, -1);
    await $(C.wait(300));
    // a young woman comes; she holds hers out, he takes it, both hands on it for a moment
    const meet = nail(2) + 56;
    await $(all([come(w, meet), after(X, 900, () => walk(dad, nail(2), true))]));
    C.pose(dad, 7, 1); C.pose(w, 6, -1);
    await $(C.wait(700));
    C.pose(dad, 6, 1);
    await $(C.wait(450));
    C.pose(w, 7, -1);
    await $(C.wait(450));
    C.pose(dad, 5, -1);
    await $(C.wait(800));
    street(X, { masks: 3 }); C.pose(dad, 7, -1);
    await $(C.wait(500));
  } else { // no wall to hang them on
    await $(all([come(dad, at(X, W * 0.3)), after(X, 1500, () => come(w, at(X, W * 0.6)))]));
    await $(C.wait(700));
  }
  // both go on up the side street; the teenager comes down it, in at the door
  const teen = H("D", "teen"), off = (a, wait) => after(X, wait, () => goOff(X, a, 1, 54, house ? 8 : 1, house ? 7 : 0, { cycle: 640 }));
  await $(all([off(w, 0), off(dad, 500)]));
  run.stage.dataset.tgBeat = "asleep";
  const m = C.actor(S[`asleep_${rest}`], "asleep"); m.el.style.opacity = "0"; m.steps = 4;
  // (with no door in sight they walk off the screen's edge)
  const homeward = async (a) => (house ? (await go(X, a, door, 48, 1, 0, { cycle: 640 })) && indoors(a) : goOff(X, a, -1, 48, 1, 0, { cycle: 640 }));
  const stop = (a) => comeIn(X, a, far, at(X, W * 0.62), 50, 1, 0, { ...edge, cycle: 640 });
  await $(all([(async () => (await stop(teen)) && homeward(teen))(), after(X, 2600, async () => (await stop(m)) && (await C.wait(600)) && homeward(m))]));
  await $(C.wait(600));
  return true;
}
// night at the mask maker's door: the masks on their nails, an overall over a chair, a cat face to face with the
// half-carved one
async function masksOnWall(X) {
  const { C, S } = X;
  if (X.d) {
    await $(C.wait(3600));
    street(X, { lean: 1 }); // the cat leans in at the half-carved face and does not blink first
    await $(C.wait(4000));
    street(X, { lean: 0 });
    await $(C.wait(1400));
    return true;
  }
  const things = [[S.bench, 20, 0], [S.half, 12, 14], [S.cat, 46, 14], [S.chair, 100, 0]].map(([sp, x, up]) => { const a = C.actor(sp, sp === S.cat ? "cat" : "thing"); C.place(a, at(X, x), X.y - up, sp === S.cat ? -1 : 1); a.el.style.opacity = "0"; fade(X, a, 0, 1, 700); return a; });
  await $(C.wait(8000));
  things.forEach((a) => fade(X, a, 1, 0, 600));
  await $(C.wait(700));
  return true;
}
// no wide card: along the bottom of the screen in line, the children running ahead from side to side, the giant mask
async function march(X) {
  const { C, S, P, run } = X, w = innerWidth, speed = P.storm ? 44 : 54;
  const narrow = X.cards.find((c) => c.width >= 64 && c.width < 180 && c.room >= 40);
  if (narrow) { // one tiger's head and shoulders on a narrow card, turning, its mirrors catching the light
    const b = C.actor(S.bust, "bust");
    C.place(b, narrow.l + narrow.width / 2, narrow.top, 1); b.el.style.opacity = "0"; fade(X, b, 0, 1, 700);
    const turn = (i) => { if (C.halted || run.dead || !b.el.isConnected) return; C.pose(b, i % 2, i % 4 > 1 ? -1 : 1); run.later(1300, () => turn(i + 1)); };
    turn(0);
  }
  const M = TIGERS.map((k) => tigerActor(X, k)), dogs = [dogActor(X), dogActor(X)], x0 = w + 50, xs = [...M.map((_, i) => x0 + i * 42), x0 + 5 * 42 + 38, x0 + 5 * 42 + 72]; // (the dog figures trot behind the last)
  const x = x0 + 5 * 42 + 112, all_ = [...M, ...dogs], line0 = X.y - 4;
  dogs.forEach((a) => { a.el.style.zIndex = "2"; });
  const kids = ["kid1", "kid3", "kid2"].map((n) => folkActor(X, n));
  rattling(X, M);
  comeClear(X, [...M, ...dogs], 2600);
  const dist = x + 60;
  all_.forEach((a, i) => { C.place(a, xs[i], a.tiger ? line0 : X.y, -1); a.el.style.opacity = "1"; });
  const leg = (to) => Promise.all(all_.map((a, i) => go(X, a, to(i), speed, a.tiger ? TG_F.walk : 1, a.tiger ? TG_F.stand : 0))).then((r) => r.every(Boolean));
  const line_ = (async () => {
    if (P.rain) { // the whole line stops once in the middle of the screen, every mask to the sky, and prances
      const half = xs[0] - w * 0.25;
      if (!(await leg((i) => xs[i] - half))) return false;
      tigersOf(M).forEach((a) => C.pose(a, TG_F.up, -1));
      if (!(await C.wait(1200))) return false;
      for (let k = 0; k < 8; k++) { tigersOf(M).forEach((a, i) => C.pose(a, TG_F.upPrance + ((i + k) % 2), -1)); if (!(await C.wait(250))) return false; }
      return leg((i) => xs[i] - dist);
    }
    return leg((i) => xs[i] - dist);
  })();
  // the children ahead of them, dashing from side to side
  const dart = async (a, i) => {
    C.place(a, w + 30 - i * 28, X.y, -1); a.el.style.opacity = "0"; fade(X, a, 0, 1, 500);
    const head = () => { const p = actorAt(M[0].el); return p ? p.x : w; };
    if (!(await C.wait(i * 60))) return false;
    for (const [u, f] of [[0.28, KF.laugh], [0.55, KF.cup], [0.12, KF.laugh], [0.34, KF.cup]]) {
      // far enough ahead that the line has not caught up when they have stood their moment
      const to = Math.max(-40 - i * 28, Math.min(w * u + (2 - i) * 28, head() - speed * 2.8 - 48 - i * 28));
      if (!(await go(X, a, to, 100, KF.run1, f, { cycle: 300 }))) return false;
      C.pose(a, f, 1);
      if (f === KF.cup) speak(X, a);
      if (!(await C.wait(1100))) return false;
    }
    return go(X, a, -40 - i * 28, 110, KF.run1, KF.stand, { cycle: 300 });
  };
  const ran = Promise.all(kids.map(dart));
  if (!(await line_)) throw STOP;
  await $(ran.then((r) => r.every(Boolean)));
  all_.forEach((a) => a.el.remove());
  const G = giantActors(X);
  rattle(X, w - 30);
  await $(giantWalk(X, G, w + CARRY + 40, -CARRY - 40, speed, [-400, w + 400]));
  G.forEach(([t]) => t.el.remove());
  return true;
}
const RUNS = { "masks-on-wall": masksOnWall, dressing, gathering, parade, teasing, "masks-off": masksOff, home };
// The card for the street: wide ones first, the one that holds it kept.
function pickStage(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 56 && c.width >= 180 && c.top < innerHeight - 4);
  const held = run.tg && cards.find((c) => c.el === run.tg.el);
  if (held) return held;
  const wide = cards.filter((c) => c.width >= 260);
  return blankFirst((wide.length ? wide : cards).slice().sort((a, b) => b.width - a.width), { w: 180, up: 60 })[0] || null;
}

async function tigrada(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "tgDate"), key = `n_${phaseKey(ctx)}`, n = D.st[key] || 0, scene = sceneAt(ctx, n);
  const card = pickStage(run), S = sprites(), cards = DECOR.forPass(run.owner);
  const W = card ? Math.round(card.width) : innerWidth, left = card ? card.l : 0;
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const L = { c: card, x0: left, x1: left + W, y };
  const kind = card ? stageKind(W) : null;
  const plan = planKey(ctx, P), d = card ? streetFor(run, card, P, plan) : null;
  const marks = [];
  const ok = await castPass(run, { legs: card ? [L] : null, speed: 44 }, async (C) => {
    const X = { run, ctx, P, S, C, D, L, plan, cards, left, W, y, kind: kind || (W >= 260 ? "wide" : "mid"), st: streetOf(W), d, stamped: [], marks, loud: false, curtains: {} };
    // breath goes under the figures: it comes from beside a mouth and never lies over anybody's face
    X.air = document.createElement("div");
    run.stage.prepend(X.air);
    marks.push(X.air);
    run.stage.dataset.tgScene = scene;
    run.stage.dataset.tgBeat = "";
    run.stage.dataset.tgTurn = n;
    try {
      // what another part of the day left on the street
      if (d) street(X, { plan, open: false, night: P.night, lamp: P.lamp, chip: scene === "masks-on-wall" && P.chip, ...(scene === "masks-on-wall" ? { lamp: true, night: true, masks: 3, maker: false, folk: {} } : {}) });
      neighbours(X);
      if (!card && (scene === "parade" || scene === "teasing" || scene === "gathering")) await march(X);
      else if (scene === "parade" && X.kind === "mid") await midParade(X);
      else await RUNS[scene](X);
    } finally {
      X.loud = X.nods = false; X.over = true;
      for (const el of marks) el.remove();
    }
    return true;
  });
  for (const el of marks) el.remove();
  if (ok) diaryMark(D, key, n + 1);
}

defineSeason({
  id: "tigrada-mx",
  name: "La Tigrada",
  since: "0.3.7",
  aka: ["desfile de Tigres"],
  cultures: ["mexico"],
  date: DATE.fixed(8, 15),
  region: ["Guerrero"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: tigrada,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a tiger in its carved mask", select: '[data-sf-actor="tiger"]' },
    decor: { name: "the street", id: "tg-street", min: 1 },
  },
  internals: { ART, TG_PAL, TG_KINDS, TG_F, TG_POSE, TG_MASKS, TIGERS, FOLK, tiger, tigerFrame, folkFrame, giantFrame, sceneOf, sceneAt, planOf, wearOf, folkWearOf, stageKind, restOf, streetOf, streetPlan, chaseOf, chaseRuns, gatherOf, mayNod, GAP, AIR, CLEAR, RUN_V, BACK, CARRY, WET_PAL, FOG_PAL, dogFrame, sitFrame, homeFrame, asleepFrame, sprites },
});
