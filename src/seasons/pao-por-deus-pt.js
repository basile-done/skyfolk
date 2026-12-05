// pao-por-deus-pt: Pão-por-Deus, 31 Oct – 1 Nov (the eve: honey cakes kneaded, shaped on fig leaves and baked, the cloth bags hung ready; 1 Nov from dawn to the end of the afternoon: three children go from door to door with cloth bags for cakes, pomegranates and nuts; nothing at dusk or at night, nothing on 2 Nov)
//
// On the morning of All Saints' Day Portuguese children go from door to
// door in small groups with cloth bags, asking for "Pão-por-Deus", and are
// given small cakes, broas, pomegranates, walnuts, chestnuts and figs. A
// house that gives is praised in rhyme; a house that gives nothing gets a
// cheeky one. The cakes are baked the day before. From late afternoon the
// round ends: the day part plays at dawn, in the morning and in the
// afternoon only, and there is no afterglow.
//
// The eve: a table (bowl, honey jar, fennel, the baking board) and a domed
// bread oven (the shared ember fire, a steady glow) on one card, a peg rack
// for the bags on another; the grandmother kneads, shapes and bakes, a child
// helps or tastes, and at dusk the three children hang their bags ready.
// The day: house fronts with coloured doors (cardSpots) on the cards; the
// three children walk a route through them (groupPass) and stop at each
// door: a knock, the chant, the door opens, a gift into each bag. The rhyme
// is drawn as small pictures (no text). In everyday clothes: no costume, no
// lantern, nothing of the night.

// ---- art
const PPD_PAL = {
  ...PAL, ...EMBER,
  c: "#e9dfc6", C: "#c4b48c", // unbleached linen and its shade
  m: "#e2b24a", M: "#a9702c", // raw dough, broa gold / baked cake brown
  f: "#4f7f3a", // fig leaf, fennel
  R: "#b3262e", p: "#e8706f", // pomegranate and its highlight
  h: "#f4f0e6", W: "#d6cfbf", // whitewash and its shade
  t: "#8b9099", // stone
  x: "#7c4a2c", X: "#ab6c46", // fired clay
  i: "#bdbab4", I: "#8f8c87", // grey hair and its shade
};
// The doors: one frame list, three paints (D door, G its frame, B the wall
// band, Q the neighbour's dress, q her hair).
const DOOR_PAL = {
  portaAzul: { D: "#2f5fa8", G: "#4f7fc4", B: "#2f5fa8", Q: "#7d8fa8", q: "#9a9a9a" },
  portaVerde: { D: "#3f6b4a", G: "#5c8a66", B: "#d6a12a", Q: "#8a4a4a", q: "#5b3a22" },
  portaCastanha: { D: "#7a4a2a", G: "#9a6a44", B: "#8b9099", Q: "#4f6a8a", q: "#2a2a2a" },
};
const DOORS = Object.keys(DOOR_PAL);
const pen = (g) => [(x, y, c) => px(g, x, y, c), (x0, x1, y, c) => hl(g, x0, x1, y, c)];

// The children, 12 × 16, facing right: 0-3 walk, 4 jump, 5 slip, then KF.
const KF = { stand: 6, chant: 7, fist: 8, cheer: 9, reach: 10, eat: 11 };
const KID_LEGS = [
  ["...LL..LL...", "..LL....LL..", ".FFF....FFF."], ["....LLLL....", "....LLLL....", "....FFFFF..."],
  ["...LL..LL...", "...LL...LL..", "..FFF...FFF."], ["....LLLL....", "....LL.LL...", "....FFFFF..."],
  ["...LL.LL....", "..LL....LL..", "..FF.....FF."], [".LL......LL.", "LL........LL", "FF........FF"],
  ["...LL..LL...", "...LL..LL...", "..FFF..FFF.."],
];
// k: y0 (top of the head), hair(P, H, y), body(P, H) (collar, top, skirt or
// trousers), sh (shoulder row), top (the top's colour at the arm), L, F.
const KIDS = {
  menina: {
    y0: 0, sh: 6, top: "r", L: "n", F: "k",
    hair: (P, H, y) => { H(4, 7, y, "a"); H(3, 8, y + 1, "a"); for (let r = 2; r <= 5; r++) P(r < 4 ? 3 : 2, y + r, "a"); P(2, y + 6, "r"); },
    body: (P, H) => { H(4, 7, 5, "n"); for (let y = 6; y <= 10; y++) { H(3, 8, y, "r"); P(3, y, "d"); } H(3, 8, 11, "u"); H(2, 9, 12, "u"); },
  },
  menino: {
    y0: 0, sh: 6, top: "u", L: "b", F: "k",
    hair: (P, H, y) => { H(4, 7, y, "k"); H(3, 8, y + 1, "k"); P(3, y + 2, "k"); },
    body: (P, H) => { H(4, 7, 5, "n"); for (let y = 6; y <= 10; y++) H(3, 8, y, y % 2 ? "n" : "u"); H(3, 8, 11, "b"); H(3, 8, 12, "b"); },
  },
  pequeno: {
    y0: 3, sh: 8, top: "m", L: "s", F: "k", small: true,
    hair: (P, H, y) => { H(4, 8, y, "l"); H(3, 8, y + 1, "l"); P(3, y + 2, "l"); P(9, y + 1, "l"); },
    body: (P, H) => { for (let y = 8; y <= 11; y++) { H(3, 8, y, "m"); P(3, y, "M"); } H(3, 8, 12, "v"); },
  },
};
// Arms: [x, dy from the shoulder, colour] ("T" the top's colour).
const ARMS = {
  down: [[9, 0, "T"], [9, 1, "T"], [9, 2, "s"]], hold: [[9, 0, "T"], [10, 1, "s"]],
  stand: [[9, 0, "T"], [10, 1, "T"], [10, 2, "s"]], chant: [[9, 0, "T"], [9, 1, "T"], [9, 2, "s"], [2, 0, "T"], [1, -1, "T"], [1, -2, "s"]],
  fist: [[9, 0, "T"], [10, -1, "T"], [10, -2, "s"], [10, -3, "s"]],
  cheer: [[9, -1, "T"], [10, -2, "T"], [10, -3, "s"], [2, -1, "T"], [1, -2, "T"], [1, -3, "s"]],
  reach: [[9, 0, "T"], [10, -1, "T"], [11, -2, "s"]], eat: [[9, 0, "T"], [9, -1, "T"], [8, -2, "s"]],
  slip: [[9, 0, "T"], [10, 0, "T"], [11, 0, "s"], [2, 0, "T"], [1, 0, "T"], [0, 0, "s"]],
};
function kidFrame(k, arm, legs, tilt) {
  const g = grid(12, 16), [P, H] = pen(g), y = k.y0;
  for (let r = 2; r <= 4; r++) H(4, r === 4 ? 7 : 8, y + r, "s");
  k.hair(P, H, y);
  P(7, y + (tilt ? 2 : 3), "k");
  if (tilt) P(7, y + 4, "k");
  k.body(P, H);
  for (const [x, dy, c] of ARMS[k.small && arm === "down" ? "hold" : arm]) P(x, k.sh + dy, c === "T" ? k.top : c);
  KID_LEGS[legs].forEach((row, i) => { [...row].forEach((c, x) => { if (c !== ".") P(x, 13 + i, c === "L" ? k.L : k.F); }); });
  return out(g);
}
const kidFrames = (k) => [
  ...[0, 1, 2, 3, 4].map((l) => kidFrame(k, "down", l)), kidFrame(k, "slip", 5), kidFrame(k, "down", 6),
  kidFrame(k, "chant", 6, true), kidFrame(k, "fist", 6), kidFrame(k, "cheer", 4), kidFrame(k, "reach", 6), kidFrame(k, "eat", 6),
];
const KID = Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [n, kidFrames(k)]));

// The grandmother, 14 × 20, facing right: 0-3 walk, 4 jump, 5 slip, then AF.
const AF = { stand: 6, kneadA: 7, kneadB: 8, carry: 9, wag: 10, hips: 11, wipe: 12 };
const AVO_LEGS = [
  ["....aa..aa....", "...aa....aa...", "..kkk....kkk.."], [".....aaaa.....", ".....aaaa.....", ".....kkkkk...."],
  ["....aa..aa....", "....aa...aa...", "...kkk...kkk.."], [".....aaaa.....", ".....aa.aa....", ".....kkkkk...."],
  ["....aa.aa.....", "...aa....aa...", "...kk.....kk.."], ["..aa......aa..", ".aa........aa.", "kk..........kk"],
  ["....aa..aa....", "....aa..aa....", "...kkk..kkk..."],
];
const AVO_ARMS = {
  down: [[11, 7, "u"], [11, 8, "u"], [11, 9, "u"], [11, 10, "u"], [11, 11, "s"]],
  kneadA: [[11, 7, "u"], [11, 8, "u"], [12, 9, "u"], [12, 10, "u"], [13, 11, "s"]],
  kneadB: [[11, 8, "u"], [11, 9, "u"], [12, 10, "u"], [12, 11, "u"], [13, 12, "s"]],
  carry: [[11, 7, "u"], [11, 8, "u"], [12, 9, "u"], [13, 9, "s"]],
  wag: [[11, 7, "u"], [12, 6, "u"], [12, 5, "u"], [12, 4, "s"], [12, 3, "s"]],
  hips: [[11, 8, "u"], [12, 9, "u"], [11, 10, "s"], [3, 8, "u"], [2, 9, "u"], [3, 10, "s"]],
  wipe: [[11, 7, "u"], [12, 6, "u"], [12, 5, "u"], [12, 4, "u"], [11, 3, "s"], [11, 2, "s"]],
  slip: [[11, 8, "u"], [12, 8, "u"], [13, 8, "s"], [3, 8, "u"], [2, 8, "u"], [1, 8, "s"]],
};
function avoFrame(arm, legs, dip) {
  const g = grid(14, 20), [P, H] = pen(g), d = dip ? 1 : 0;
  H(6, 9, d, "i"); H(4, 10, 1 + d, "i"); H(2, 3, 1 + d, "I"); H(2, 3, 2 + d, "i");
  for (let y = 2; y <= 5; y++) H(6, 10, y + d, "s");
  P(5, 2 + d, "i"); P(5, 3 + d, "I"); P(9, 3 + d, "k");
  H(5, 9, 6, "u");
  for (let y = 7; y <= 16; y++) H(y === 16 ? 3 : 4, y === 16 ? 11 : 10, y, "u");
  for (let y = 9; y <= 16; y++) { H(8, 10, y, "c"); if (y >= 12) P(9, y, "C"); }
  P(3, 9, "c"); P(2, 10, "c");
  for (const [x, y, c] of AVO_ARMS[arm]) P(x, y, c);
  AVO_LEGS[legs].forEach((row, i) => { [...row].forEach((c, x) => { if (c !== ".") P(x, 17 + i, c); }); });
  return out(g);
}
const AVO = [
  ...[0, 1, 2, 3, 4].map((l) => avoFrame("down", l)), avoFrame("slip", 5), avoFrame("down", 6),
  avoFrame("kneadA", 6), avoFrame("kneadB", 6, true), avoFrame("carry", 6), avoFrame("wag", 6), avoFrame("hips", 6), avoFrame("wipe", 6),
];

// The cloth bag, 6 × 8: frame = style × 3 + fill. Styles: 0 a blue stripe,
// 1 patchwork, 2 red tassels; fill: 0 empty (a limp strip), 1 half, 2 full.
function saco(style, fill) {
  const g = grid(6, 8), [P, H] = pen(g);
  P(2, 0, "C"); P(3, 0, "C");
  const rows = [[2, 3], [2, 3], ...(fill === 0 ? [[2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [3, 3]]
    : fill === 1 ? [[2, 3], [2, 3], [1, 4], [0, 4], [0, 4], [1, 3]] : [[1, 4], [0, 5], [0, 5], [0, 5], [0, 5], [1, 4]])];
  rows.forEach(([a, b], y) => { if (y) H(a, b, y, "c"); });
  const body = rows.slice(2), y0 = 2, mid = y0 + (fill ? 3 : 2);
  if (style === 0) H(rows[mid][0], rows[mid][1], mid, "u");
  if (style === 1) for (let y = y0; y < 8; y++) for (let x = rows[y][0]; x <= rows[y][1]; x++) P(x, y, "rucc"[((x >> 1) + (y >> 1)) % 4]);
  if (style === 2) { P(body[5][0], 7, "R"); P(body[5][1], 7, "R"); }
  if (fill === 2) P(2, 2, "M");
  return out(g);
}
const SACO = [0, 1, 2].flatMap((s) => [0, 1, 2].map((f) => saco(s, f)));

// The gifts, 6 × 6: 0 bolinho on its fig leaf, 1 broa, 2 pomegranate, 3
// walnut, 4 chestnut, 5 dried fig, 6 a wrapped sweet, 7 a coin.
const DADIVA = [
  ["......", "..MM..", ".MmMM.", "fMMMMf", ".ffff.", "......"],
  ["......", ".mmmm.", "mMmmMm", "mmmmmm", ".mmmm.", "......"],
  ["..d.d.", "..RRR.", ".RRRRR", ".RpRRR", ".RRRRR", "..RRR."],
  ["......", ".lall.", "llalll", "llalll", ".lall.", "......"],
  ["...b..", "..bbb.", ".bbbbb", ".bbbbb", ".lllll", "......"],
  ["...b..", "..aa..", ".abba.", "abbbba", ".aaaa.", "......"],
  ["......", "v.nn.v", "vvnnvv", "v.nn.v", "......", "......"],
  ["......", ".yyyy.", "yywyyy", "yyyyyy", ".yyyy.", "......"],
];
// One gift: frames 0-5 five times in six (the cake twice as likely), else a sweet or a coin.
function giftOf(rnd = Math.random) {
  const u = rnd();
  if (!(u < 5 / 6)) return u < 11 / 12 ? 6 : 7;
  const k = Math.floor(u * 1.2 * 7);
  return k < 2 ? 0 : Math.min(5, k - 1);
}
// The rhyme as pictures, 7 × 8: the asking (a loaf), the praise (a warm
// broa), and for the shut door a garlic bulb and a scarecrow.
const RIMA = [
  [".......", ".......", "..lll..", ".llbll.", "lllllll", "llblbll", ".lllll.", "......."],
  ["..n..n.", ".n..n..", "..mmm..", ".mMmMm.", "mmmmmmm", "mmmmmmm", ".mmmmm.", "......."],
  ["...C...", "...C...", "..nnn..", ".ngngn.", "ngnnngn", "ngnngnn", ".nnnnn.", "..n.n.."],
  ["..aaa..", ".aaaaa.", "..mmm..", "..mkm..", "bbbbbbb", "...b...", "...b...", "...b..."],
];
const RIMAS = ["rimaPao", "rimaBroa", "rimaAlho", "rimaEspantalho"];
const VAPOR = [".n.", "n..", ".n.", "..n", ".n."];
const FOLHA = ["f.f.", "ffff", ".ff."];
const PA = ["........bbbb", "llllllllbbbb", "........bbbb"];
// The baking board, 14 × 5: 0 six fig leaves, 1 three raw cakes, 2 six raw,
// 3 six baked, 4 five baked, 5 under its linen cloth.
const CAKE_AT = [[0, 2], [4, 2], [2, 1], [8, 2], [12, 2], [10, 1]];
function tabuleiro(n, c) {
  const g = grid(14, 5), [P, H] = pen(g);
  H(0, 13, 3, "l"); H(0, 13, 4, "b");
  if (c === "cloth") { H(1, 12, 0, "c"); H(0, 13, 1, "c"); H(0, 13, 2, "c"); P(4, 1, "C"); P(9, 1, "C"); P(6, 2, "C"); return out(g); }
  CAKE_AT.forEach(([x, y], k) => { const ch = k < n ? c : "f"; P(x, y, ch); P(x + 1, y, ch); if (k < n && c === "M") P(x, y, "m"); });
  return out(g);
}
const TABULEIRO = [tabuleiro(0, "f"), tabuleiro(3, "m"), tabuleiro(6, "m"), tabuleiro(6, "M"), tabuleiro(5, "M"), tabuleiro(0, "cloth")];

// A house front, 18 × 20: 0 shut, 1 ajar, 2 open (the neighbour with a tray
// of cakes), 3 her near arm out, the tray on the other, 4 a wave.
function porta(f) {
  const g = grid(18, 20), [P, H] = pen(g);
  H(0, 17, 0, "X");
  for (let x = 0; x < 18; x++) P(x, 1, x % 2 ? "x" : "X");
  for (let y = 2; y < 20; y++) { H(0, 17, y, y >= 17 ? "B" : "h"); P(17, y, y >= 17 ? "B" : "W"); }
  H(4, 13, 3, "G");
  for (let y = 4; y <= 17; y++) { P(4, y, "G"); P(13, y, "G"); H(5, 12, y, f ? "k" : "D"); }
  if (f === 0) { P(11, 11, "y"); H(8, 9, 6, "v"); H(8, 9, 7, "v"); }
  if (f === 1) { H(8, 12, 4, "D"); for (let y = 4; y <= 17; y++) H(8, 12, y, "D"); P(11, 11, "y"); }
  if (f >= 2) {
    for (let y = 4; y <= 17; y++) P(5, y, "D");
    H(8, 10, 5, "q"); H(7, 11, 6, "q"); P(7, 7, "q"); P(11, 7, "q"); H(8, 10, 7, "s"); H(8, 10, 8, "s"); P(8, 8, "k"); P(10, 8, "k");
    for (let y = 9; y <= 17; y++) H(7, 11, y, "Q");
    for (let y = 11; y <= 16; y++) H(8, 10, y, "c");
    if (f === 2) { H(9, 13, 12, "l"); H(10, 12, 13, "b"); P(10, 11, "M"); P(12, 11, "M"); }
    else {
      H(4, 7, 12, "l"); H(5, 6, 13, "b"); P(5, 11, "M"); P(7, 11, "M");
      if (f === 3) { P(12, 11, "Q"); P(13, 12, "Q"); P(14, 12, "s"); } else { P(12, 9, "Q"); P(12, 8, "Q"); P(12, 7, "s"); }
    }
  }
  H(4, 13, 18, "t"); H(4, 13, 19, "t");
  return out(g);
}
const PORTA = [0, 1, 2, 3, 4].map(porta);

// The bread oven, 20 × 16: 0 cold, 1 low embers, 2 hot (the ember colours,
// E and F, appear in this sprite only).
const OVEN = { cold: 0, low: 1, hot: 2 };
function forno(f) {
  const g = grid(20, 16), [P, H] = pen(g);
  for (let y = 2; y <= 12; y++) for (let x = 0; x < 20; x++) {
    const e = ((x - 9.5) / 9.6) ** 2 + ((y - 12.5) / 10.5) ** 2;
    if (e <= 1) P(x, y, e > 0.8 || x >= 15 ? "W" : "h");
  }
  H(13, 14, 0, "t"); H(13, 14, 1, "t"); H(13, 14, 2, "t");
  for (let y = 13; y <= 15; y++) H(0, 15, y, "t");
  const br = f === 2 ? "X" : "x";
  H(7, 12, 7, br); for (let y = 8; y <= 12; y++) { P(6, y, br); P(13, y, br); H(7, 12, y, "k"); }
  P(7, 8, br); P(12, 8, br);
  if (f === 1) for (const x of [8, 10, 11]) P(x, 12, "E");
  if (f === 2) { H(7, 12, 12, "E"); P(9, 12, "F"); P(10, 11, "F"); P(8, 11, "E"); P(11, 11, "E"); }
  if (f < 2) { H(16, 19, 13, "b"); H(16, 19, 14, "a"); H(16, 19, 15, "b"); }
  return out(g);
}
const FORNO = [0, 1, 2].map(forno);
// The table, 26 × 12 (seen from the side): 0 the bowl with flour, 1 with a
// ball of dough, 2 empty; the jar of honey and the fennel; its right 14 px
// are free for the board.
function mesa(f) {
  const g = grid(26, 12), [P, H] = pen(g);
  H(0, 25, 7, "l"); H(0, 25, 8, "b");
  for (let y = 9; y <= 11; y++) { P(2, y, "b"); P(23, y, "b"); }
  H(0, 6, 4, "X"); H(1, 5, 5, "X"); H(2, 4, 6, "X");
  if (f === 0) { H(2, 4, 3, "n"); P(3, 2, "n"); }
  if (f === 1) { H(1, 5, 3, "m"); H(2, 4, 2, "m"); }
  for (let y = 3; y <= 6; y++) H(9, 11, y, "x");
  H(9, 11, 2, "c"); P(10, 1, "c"); P(9, 4, "m");
  P(7, 6, "f"); P(7, 5, "f"); P(7, 4, "f"); P(6, 3, "f"); P(8, 3, "f");
  return out(g);
}
const MESA = [0, 1, 2].map(mesa);
// The peg rack for the bags, 16 × 12, standing on a card.
const RACK = (() => { const g = grid(16, 12), [P, H] = pen(g); H(0, 15, 1, "b"); for (let y = 0; y < 12; y++) { P(0, y, "b"); P(15, y, "b"); } for (const x of [4, 8, 12]) P(x, 2, "a"); H(0, 1, 11, "a"); H(14, 15, 11, "a"); return out(g); })();
const PEGS = [4, 8, 12];

const art = (frames, o) => ({ frames, pal: PPD_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const ART = {
  menina: art(KID.menina), menino: art(KID.menino), pequeno: art(KID.pequeno), avo: art(AVO),
  meninaSnow: over(snowOf(KID.menina)), meninoSnow: over(snowOf(KID.menino)), pequenoSnow: over(snowOf(KID.pequeno)), avoSnow: over(snowOf(AVO)),
  saco: art(SACO), dadiva: art(DADIVA), vapor: art([VAPOR]), folha: art([FOLHA]), pa: art([PA]), tabuleiro: art(TABULEIRO),
  ...Object.fromEntries(RIMAS.map((n, i) => [n, art([RIMA[i]])])),
  ...Object.fromEntries(DOORS.map((n) => [n, art(PORTA, { pal: { ...PPD_PAL, ...DOOR_PAL[n] } })])),
  portaSnow: over(snowTop([PORTA[0]], { maxRow: 1 })),
  forno: art(FORNO), fornoSnow: over(snowTop([FORNO[0]], { maxRow: 3 })), mesa: art(MESA), sacos: art([RACK]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const PH = ["dawn", "morning", "afternoon", "dusk", "night"];
const smallHours = (ctx) => ctx.phase === "night" && ctx.rising === true;
const LEAD = { small: "dough", dawn: "leaves", morning: "shape", afternoon: "bake", dusk: "hang", night: "ready" };
const DAY = { dawn: "setout", morning: "round", afternoon: "home" };
// The eve's things at the start and end of each scene: [oven, bowl, tray, hung]
// (bowl, tray and hung as [from, to]; tray null: not on the table yet).
const LEAD_STATE = {
  dough: [0, [0, 1], [null, null], [0, 0]], leaves: [0, [1, 1], [null, 0], [0, 0]], shape: [1, [1, 2], [0, 2], [0, 0]],
  bake: [2, [2, 2], [2, 4], [0, 0]], hang: [1, [2, 2], [3, 5], [0, 3]], ready: [1, [2, 2], [5, 5], [3, 3]],
};
const BAGS = { setout: [0, 0], round: [0, 1], home: [1, 2] };
const WILD = (f) => f === "storm" || f === "exceptional";
function plan(ctx) {
  const f = ctx.family, wild = WILD(f), wet = f === "rain" || wild, lead = ctx.part === "lead";
  const scene = lead ? LEAD[smallHours(ctx) ? "small" : PH.includes(ctx.phase) ? ctx.phase : "night"] : DAY[ctx.phase] || "none";
  const [oven, bowl, tray, hung] = LEAD_STATE[scene] || [0, [2, 2], [null, null], [0, 0]];
  const glow = Math.round((oven === 2 ? 50 : oven === 1 ? (scene === "ready" ? 28 : 36) : 0) * (f === "fog" ? 1.3 : 1));
  return {
    scene, oven, bowl, tray, hung, glow,
    doors: 3, stops: wild || scene !== "round" ? 1 : 3,
    stingy: scene === "round" && !wet && ctx.band !== "freezing",
    hurry: wild, picture: !wild, chant: f === "rain" ? 800 : 1300,
    steam: ctx.band === "freezing" || ctx.band === "cold",
    cover: f === "rain" || f === "snow" || wild,
    ajar: ctx.band === "hot", lamp: f === "fog",
    bags: BAGS[scene] || [0, 0],
    wisps: f === "rain" || wild ? 0 : ctx.band === "cold" ? 3 : 2,
    brow: ctx.band === "hot" ? 2 : ctx.band === "warm" ? 1 : 0, back: ctx.band === "hot" ? 12 : 0,
    gap: f === "rain" ? 20 : 22,
  };
}
// Test switches (the browser tests set them before the card starts).
const FORCE = { stingy: null, leader: null };

// ---- small helpers
const STOP = {}, $ = async (p) => { if (!(await p)) throw STOP; return true; };
const safe = (fn) => fn().catch((e) => { if (e !== STOP) throw e; return false; });
// A point on an actor from a point in its unmirrored box (viewport px).
const onActor = (a, p) => ({ x: a.d > 0 ? a.x - a.w / 2 + p[0] : a.x + a.w / 2 - p[0], y: a.y - a.h + 2 + p[1] });
const setDecor = (d, k, v) => { if (d && !d.dead && d.data[k] !== v) { d.data[k] = v; DECOR.redraw(d); } };
const onCard = (el) => (cards) => cards.filter((c) => c.el === el);
const BAG_AT = { menina: [14, 16], menino: [14, 16], pequeno: [14, 18] }, BAG_BACK = [-2, 16], STYLE = { menina: 1, menino: 0, pequeno: 2 };
const KID_UMB = [4, -12], AVO_UMB = [6, -12];
// A picture that floats up over an actor (the rhyme, steam), kept under the strip.
function riseFrom(X, name, p, o = {}) {
  const sp = X.S[name], up = o.up || 20, y = Math.max(KEEP.y + sp.h + up + 4, p.y);
  rise(X.run, X.run.stage, sp, p.x, y, { up, ms: o.ms || 1700, delay: o.delay || 0, dx: o.dx != null ? o.dx : 0, cls: o.cls });
}
const rhyme = (X, a, k, delay) => riseFrom(X, RIMAS[k], { x: a.x, y: a.y - a.h - 2 }, { cls: `ppd-rima r${k}`, delay, up: 22 });
// A picture thrown in a low arc on the stage.
async function toss(X, sp, f, from, to, lift, ms) {
  const at = (x, y) => ({ transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h / 2)}px)` });
  const el = frameEl(sp, f, 0, 0);
  Object.assign(el.style, at(from.x, from.y));
  X.run.stage.appendChild(el);
  X.air.add(el);
  try { return await X.C.move(el, arcFrames(from, to, lift, at), ms, "linear"); } finally { el.remove(); X.air.delete(el); }
}

// ---- the children
function kidMember(X, kind, o = {}) {
  const { C, S, run, look } = X;
  const a = C.actor(S[kind], kind, { dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: o.umbrella === false ? null : KID_UMB, strips: { snow: S[`${kind}Snow`] }, glow: 64, mouth: kind === "pequeno" ? [6, 14] : [6, 9],
  }) });
  const m = { kind, a, style: STYLE[kind], fill: o.fill || 0, at: BAG_AT[kind] };
  if (o.bag !== false) m.bag = wearFrame(a.el, S.saco, m.at[0], m.at[1], "saco", m.style * 3 + m.fill);
  if (X.P.windy && m.bag) m.bag.style.transform = "translateX(-1px)";
  return m;
}
function setBag(X, m, fill) {
  m.fill = fill;
  if (m.bag) setFrame(m.bag, X.S.saco, m.style * 3 + fill);
}
const bagMouth = (m) => onActor(m.a, [m.at[0] + 8, m.at[1] + 6]);

// ---- the doors (the day)
// the decoration and actor names, written out for the self-test's conformance check
const DOOR_DECOR = { id: "portas" }, LEADER = { name: "menina" };
const spotOfBox = (box) => box.data.spots.find((k) => k.el === box.card.el) || {};
function doorsFor(X) {
  const { run, S, st, P } = X, base = P.ajar ? 1 : 0;
  if (!st.doors || st.doors.dead) {
    st.doorEls = st.doorEls || new Set();
    const list = keepChoice(upperCards(DECOR.forDecor(run.owner), 120), st.doorEls, innerWidth < 600 ? 2 : P.doors);
    if (!list.length) return null;
    const v0 = Math.floor(Math.random() * 3), sp = S.portaAzul;
    st.doors = cardSpots(run, DOOR_DECOR.id, list.map((c, i) => ({ el: c.el, frac: 0.72, frame: base, v: (v0 + i) % 3 })), {
      h: sp.h, sink: 2, sprite: (box) => S[DOORS[spotOfBox(box).v || 0]],
      drawn: (box, s) => {
        const c = box.ctx || {}, left = s.x0 - box.x, top = box.h - sp.h;
        if (c.family === "fog") box.el.insertAdjacentHTML("afterbegin", glowHtml(40, left + sp.w / 2, top + sp.h * 0.45));
        if (c.family === "snow") box.el.insertAdjacentHTML("beforeend", frameHtml(S.portaSnow, 0, left, top, { attrs: "data-snow" }));
      },
    });
  } else for (const s of st.doors.data.spots) if (s.frame !== base) spotFrame(st.doors, s, base);
  return st.doors;
}
// A knock: the door nudges a pixel and back.
async function knock(X, s) {
  const el = spotFrame(X.st.doors, s, s.frame);
  if (el) X.run.fx(el, [{ transform: "translateX(0)" }, { transform: "translateX(1px)" }, { transform: "translateX(0)" }], { duration: 240 });
  return $(X.C.wait(320));
}
// A gift from the neighbour's tray into a bag (or a hand).
async function giveTo(X, s, m, f, face, hand) {
  const { C, S, run, P } = X, g = C.actor(S.dadiva, "dadiva");
  C.pose(g, f);
  C.place(g, s.cx - face * 6, s.y0 + 30, 1);
  const to = hand ? onActor(m.a, [21, 20]) : bagMouth(m);
  const ok = await C.lob(g, to.x, to.y + 8, 16, { up: 300, down: 340 });
  g.el.remove();
  if (!ok) throw STOP;
  if (X.ctx.family === "snow") puff(run, to.x, to.y, { n: 4, spread: 10 });
  if (P.steam) riseFrom(X, "vapor", to, { up: 14, ms: 1300 });
  return $(C.hold([[m.a, KF.cheer]], 300));
}
// A door that gives: the knock, the chant, the door opens, a gift for each, a wave.
async function giving(X, s, o) {
  const { C, M, P, st, run } = X, d = st.doors, face = Math.sign(s.cx - M[0].a.x) || 1;
  M.forEach((m) => { m.a.speed = X.speed; C.pose(m.a, KF.stand, face); });
  await $(C.wait(300));
  await knock(X, s);
  if (!P.hurry) {
    await knock(X, s);
    if (P.picture) rhyme(X, M[0].a, 0);
    await $(C.hold(M.map((m) => [m.a, [KF.chant, KF.stand]]), P.chant, 400));
  }
  for (const [f, ms] of P.hurry ? [[2, 300], [3, 200]] : [[1, 250], [2, 450], [3, 0]]) { spotFrame(d, s, f); if (ms) await $(C.wait(ms)); }
  for (const m of M) {
    const hand = o.hand && o.hand(m);
    await giveTo(X, s, m, o.gift(m), face, hand);
    C.pose(m.a, KF.stand, face);
    if (o.filled) o.filled(m, hand);
    await $(C.wait(P.hurry ? 80 : 200));
  }
  spotFrame(d, s, 4);
  if (!P.hurry) {
    await Promise.all(M.map((m) => C.jump(m.a, m.a.x, m.a.y, 6, KF.cheer, 320)));
    if (P.picture && Math.random() < 0.5) rhyme(X, M[0].a, 1);
  }
  await $(C.wait(P.hurry ? 300 : 500));
  M.forEach((m) => C.pose(m.a, KF.stand, face));
  run.later(1800, () => spotFrame(d, s, 1));
  run.later(2400, () => spotFrame(d, s, P.ajar ? 1 : 0));
  return true;
}
// The door that stays shut: knock, chant, nothing; a fist, the garlic and
// the scarecrow, a laugh, and off at a trot.
async function shut(X, s) {
  const { C, M, P, legs } = X, face = Math.sign(s.cx - M[0].a.x) || 1, peq = M.find((m) => m.kind === "pequeno"), other = M[2];
  M.forEach((m) => C.pose(m.a, KF.stand, face));
  await $(C.wait(300));
  await knock(X, s);
  await knock(X, s);
  rhyme(X, M[0].a, 0);
  await $(C.hold(M.map((m) => [m.a, [KF.chant, KF.stand]]), P.chant, 400));
  await $(C.wait(900));
  await $(C.walk(peq.a, legs[s.leg], peq.a.x + face * 8));
  C.pose(peq.a, KF.stand, face);
  await knock(X, s);
  await $(C.wait(400));
  rhyme(X, M[0].a, 2);
  rhyme(X, other.a, 3, 400);
  await $(C.hold([[M[0].a, KF.fist]], 700));
  await $(C.hold(M.map((m) => [m.a, KF.cheer, -face]), 450));
  M.forEach((m) => { m.a.speed = X.speed * 1.4; });
  return true;
}

// ---- the day: the round
async function dayScene(X) {
  const { run, P, st } = X;
  const doors = doorsFor(X), side = (st.side = -(st.side || 1)), want = new Set(doors ? doors.data.spots.map((s) => s.el) : []);
  const k = X.look.hurry ? LOOKS.HURRY : 1, air = new Set();
  const legs = routeVia(run, { side, want, room: 44, max: want.size ? 4 : 3 });
  X.speed = 64 * k;
  return castPass(run, { side, legs, pad: 26, speed: X.speed, cycle: 460 / k, stand: KF.stand, halt: () => air.forEach((e) => e.remove()) }, async (C, legs) => {
    Object.assign(X, { C, legs, air });
    const lead = FORCE.leader || (Math.random() < 2 / 3 ? LEADER.name : "menino");
    const kinds = [lead, "pequeno", lead === "menina" ? "menino" : "menina"];
    const M = (X.M = kinds.map((kind) => kidMember(X, kind, { fill: P.bags[0], umbrella: kind !== "pequeno" })));
    let stops = [];
    if (!legs) stops = [{ leg: 0, x: innerWidth / 2, action: () => safe(() => shareCake(X)) }];
    else {
      const at = [];
      legs.forEach((L, g) => { const s = doors && L.c && doors.data.spots.find((q) => q.el === L.c.el && q.cx != null); if (s) at.push({ g, s, x: onLeg(L, s.cx - legDir(L) * 30) }); });
      const stop = (e, act) => ({ leg: e.g, x: e.x, action: () => safe(() => act(e.s)) });
      if (P.scene === "round" && !P.hurry) {
        const list = at.slice(0, P.stops), use = FORCE.stingy != null ? FORCE.stingy : Math.random() < 0.5;
        const mean = P.stingy && use && list.length >= 2 ? 1 + Math.floor(Math.random() * (list.length - 1)) : -1;
        let given = 0;
        const need = Math.min(2, list.length - (mean >= 0 ? 1 : 0));
        stops = list.map((e, i) => (i === mean ? stop(e, (s) => shut(X, s)) : stop(e, (s) => giving(X, s, {
          gift: () => giftOf(), filled: (m) => { if (m === M[2] && ++given === need) M.forEach((q) => setBag(X, q, P.bags[1])); },
        }))));
      } else if (at.length) {
        const e = P.scene === "setout" || P.scene === "home" ? at[at.length - 1] : at[0];
        if (P.scene === "setout" && at.length >= 2) {
          const peq = M[1], f = at[0];
          stops.push({ leg: f.g, x: f.x, who: (m) => m === peq, action: () => C.hold([[peq.a, KF.stand, Math.sign(f.s.cx - peq.a.x) || 1]], 500) });
        }
        stops.push(stop(e, (s) => giving(X, s, P.scene === "home" ? homeGifts(X) : { gift: () => (P.scene === "setout" ? 0 : giftOf()) })));
      }
    }
    if (!legs && doors) standInWaves(X, doors);
    await groupPass(C, legs, M, {
      side, gap: P.gap, formation: "line", beat: "all", stops, stand: KF.stand,
      slip: X.look.slip && { who: (m) => m.kind !== "pequeno", min: 90 },
      legStart: (m, g) => { if (g && P.steam && P.scene === "home" && m === M[0] && X.homeward) run.later(600, () => { const p = actorAt(m.a.el); if (p) riseFrom(X, "vapor", { x: p.x, y: p.y - 10 }, { up: 14 }); }); },
    });
  });
}
// The afternoon's last door: a pomegranate for each, the bags full, the
// little one's in his hand; the girl carries his bag home for him.
function homeGifts(X) {
  const { M, S, C } = X, peq = M[1];
  return {
    gift: () => 2, hand: (m) => m === peq,
    filled: (m, hand) => {
      if (!hand) { setBag(X, m, 2); return; }
      setBag(X, m, 2);
      m.bag.remove();
      m.bag = null;
      wearFrame(m.a.el, S.dadiva, 13, 10, "roma", 2);
      const girl = M.find((q) => q.kind === "menina");
      girl.bag2 = wearFrame(girl.a.el, S.saco, BAG_BACK[0], BAG_BACK[1], "saco", STYLE.pequeno * 3 + 2);
      X.homeward = true;
      M.forEach((q) => { q.after = true; });
      C.wait(2200).then((ok) => ok && M.forEach((q) => { q.a.speed = 52 * (X.look.hurry ? LOOKS.HURRY : 1); }));
    },
  };
}
// No cards: along the bottom edge; the girl hands the little one a cake.
async function shareCake(X) {
  const { C, M, S } = X, girl = M.find((m) => m.kind === "menina"), peq = M[1];
  const g = C.actor(S.dadiva, "dadiva"), p = bagMouth(girl), q = onActor(peq.a, [21, 20]);
  C.pose(g, 0);
  C.place(g, p.x, p.y + 4, 1);
  await $(C.hold([[girl.a, KF.reach, Math.sign(peq.a.x - girl.a.x) || 1]], 400));
  const ok = await C.lob(g, q.x, q.y + 8, 14, { up: 300, down: 320 });
  g.el.remove();
  if (!ok) return false;
  return $(C.hold([[peq.a, KF.cheer], [girl.a, KF.stand]], 700));
}
// One row of cards under the strip: the doors stand on them, and each in
// turn opens and waves while the children pass along the bottom edge.
async function standInWaves(X, d) {
  const { run } = X;
  for (const s of d.data.spots) {
    if (!(await run.sleep(1500)) || d.dead) return;
    spotFrame(d, s, 4);
    if (!(await run.sleep(2000))) return;
    spotFrame(d, s, X.P.ajar ? 1 : 0);
  }
}

// ---- the eve: the table, the oven, the rack
const TRAY_AT = [24, 4];
function leadDecor(X) {
  const { run, S, st, P, ctx } = X, shown = (f) => (f != null && P.cover && P.scene !== "dough" ? 5 : f);
  if (!st.mesa || st.mesa.dead) {
    const own = ownCard(run), list = upperCards(DECOR.forDecor(run.owner), 150).filter((c) => c.el !== own);
    const c1 = list[0], c2 = list[1] || null;
    if (!c1) return false;
    st.mesaEl = c1.el;
    st.mesa = run.decorate({
      id: "mesa", zone: "centre-top", at: 0.3, w: S.mesa.w, h: S.mesa.h, inset: 6, sink: 2, pick: onCard(c1.el),
      data: { bowl: P.bowl[0], tray: shown(P.tray[0]) },
      draw: (box) => { const d = box.data; box.el.innerHTML = frameHtml(S.mesa, d.bowl, 0, 0) + (d.tray != null ? frameHtml(S.tabuleiro, d.tray, TRAY_AT[0], TRAY_AT[1], { attrs: "data-tray" }) : ""); },
    });
    const fc = c1.width >= 260 || !c2 ? c1 : c2;
    st.fornoEl = fc.el;
    st.forno = emberFire(run, fc, {
      id: "forno", sprite: S.forno, frames: OVEN, lit: FORNO, state: P.oven, glow: P.glow, at: fc === c1 ? 0.8 : 0.3,
      glowAt: [21, 23], smokeAt: [29, 4], lean: (c) => EMBER_LEAN[windOf(c)],
      more: (box) => (box.ctx && box.ctx.family === "snow" ? frameHtml(S.fornoSnow, 0, 0, box.h - S.forno.h, { attrs: "data-snow" }) : ""),
    });
    const rc = c2 || c1, sp = S.sacos;
    st.railEl = rc.el;
    st.sacos = run.decorate({
      id: "sacos", zone: rc === c1 ? "top-left" : "top-right", w: sp.w, h: sp.h, inset: 10, sink: 2, pick: onCard(rc.el), data: { hung: P.hung[0] },
      draw: (box) => {
        let html = frameHtml(sp, 0, 0, 0);
        for (let i = 0; i < box.data.hung; i++) html += frameHtml(S.saco, [0, 1, 2][i] * 3, (PEGS[i] + 1) * 2 + 1 - 7, 4, { attrs: `data-bag="${i}"` });
        box.el.innerHTML = html;
        box.el.querySelectorAll("[data-bag]").forEach((el) => sway(el, windOf(box.ctx || ctx), { origin: "50% 2px", k: 1.5 }));
      },
    });
    return true;
  }
  setDecor(st.mesa, "bowl", P.bowl[0]);
  setDecor(st.mesa, "tray", shown(P.tray[0]));
  setDecor(st.sacos, "hung", P.hung[0]);
  if (st.forno.data.glow !== P.glow) { st.forno.data.glow = P.glow; DECOR.redraw(st.forno); }
  emberSet(run, st.forno, P.oven);
  return true;
}
// A member of the eve's cast.
function member(X, kind, o = {}) {
  const { C, S, run, look } = X;
  if (kind !== "avo") return { ...kidMember(X, kind, { bag: !!o.bag }), leg: -1 };
  const a = C.actor(S.avo, "avo", { dress: (el) => LOOKS.dress(run, el, look, { umbrella: AVO_UMB, strips: { snow: S.avoSnow }, glow: 70, mouth: [8, 10] }) });
  return { kind, a, leg: -1 };
}
async function enter(X, m, lag) {
  const { C, legs } = X;
  if (lag) await $(C.wait(lag));
  await $(C.drop(m.a, legs[0], legs[0].x0, legDir(legs[0])));
  m.leg = 0;
  return true;
}
// Walk on along the route to x on card el (its leg; none on the route: where it is).
async function goTo(X, m, el, x) {
  const { C, legs } = X, k = legOnCard(legs, el), to = k < 0 ? m.leg : Math.max(k, m.leg);
  for (let g = m.leg; g <= to; g++) {
    const L = legs[g];
    if (g > m.leg) { await $(C.jump(m.a, L.x0, L.y, 30 + Math.abs(L.x0 - m.a.x) * 0.15)); C.land(m.a, L); }
    const end = g === to && k >= 0 ? onLeg(L, x) : g === to ? m.a.x : L.x1;
    if (X.look.slip && !X.slipped && Math.abs(end - m.a.x) > 90) {
      X.slipped = true;
      const d = Math.sign(end - m.a.x);
      await $(C.walk(m.a, L, m.a.x + d * 40));
      C.pose(m.a, 5, d);
      await $(C.move(m.a.el, [C.at(m.a, m.a.x, m.a.y), C.at(m.a, m.a.x + d * 30, m.a.y)], 650, "ease-out"));
      m.a.x += d * 30;
      await $(C.wait(200));
    }
    await $(C.walk(m.a, L, end));
  }
  m.leg = Math.max(m.leg, to);
  return true;
}
const leave = (X, m) => X.C.exit(m.a, legDir(X.legs[Math.max(0, m.leg)]));
// Where to stand at a decoration: beside it, on the side towards `from`, facing it.
function beside(box, from, gap = 12) {
  const cx = box.x + box.w / 2, d = Math.sign(cx - from) || 1;
  return { x: cx - d * (box.w / 2 + gap), face: d };
}
const trayPt = (box) => ({ x: box.x + TRAY_AT[0] + 16, y: box.y + TRAY_AT[1] + 6 });
const T = (X, ms) => (X.P.hurry ? ms / 2 : ms);

// The eve's scenes: async (X) on the cast's route.
const LEAD_SCENES = {
  // The small hours: the dough kneaded by lamplight; the oven still cold.
  async dough(X) {
    const { C, st } = X, avo = member(X, "avo");
    await atTable(X, avo);
    await $(C.hold([[avo.a, [AF.kneadA, AF.kneadB]]], T(X, 2500), 380));
    setDecor(st.mesa, "bowl", 1);
    await $(C.hold([[avo.a, [AF.kneadA, AF.kneadB]]], T(X, 2500), 380));
    await $(C.hold([[avo.a, AF.wipe]], 800));
    const ob = firstBox(st.forno);
    await $(C.hold([[avo.a, AF.hips, ob ? Math.sign(ob.x + ob.w / 2 - avo.a.x) || 1 : avo.a.d]], 900));
    return leave(X, avo);
  },
  // Dawn: kneading; a child lays the fig leaves on the board.
  async leaves(X) {
    const { C, st, S } = X, avo = member(X, "avo"), kid = member(X, Math.random() < 0.5 ? "menina" : "menino");
    const kidGo = (async () => {
      await enter(X, kid, 1400);
      await atFarSide(X, kid);
      for (let i = 0; i < 3; i++) {
        const b = firstBox(st.mesa);
        C.pose(kid.a, KF.reach);
        if (b) await $(toss(X, S.folha, 0, onActor(kid.a, [24, 12]), trayPt(b), 10, 420));
        if (i === 0) setDecor(st.mesa, "tray", 0);
        C.pose(kid.a, KF.stand);
        await $(C.wait(300));
      }
      await $(C.wait(600));
      return leave(X, kid);
    })();
    await atTable(X, avo);
    await $(C.hold([[avo.a, [AF.kneadA, AF.kneadB]]], T(X, 3000), 380));
    C.pose(avo.a, AF.stand);
    await kidGo;
    return leave(X, avo);
  },
  // Morning: the cakes shaped on the leaves; a small hand stopped.
  async shape(X) {
    const { C, st } = X, avo = member(X, "avo"), peq = member(X, "pequeno"), wagFirst = Math.random() < 0.5;
    const peqGo = (async () => {
      await enter(X, peq, 1800);
      await atFarSide(X, peq);
      await $(C.wait(1200));
      if (wagFirst) await $(C.hold([[avo.a, AF.wag]], 700));
      await $(C.hold([[peq.a, KF.reach]], 800));
      if (!wagFirst) await $(C.hold([[avo.a, AF.wag]], 900));
      C.pose(peq.a, KF.stand);
      C.pose(avo.a, AF.stand);
      await $(C.wait(600));
      return leave(X, peq);
    })();
    await atTable(X, avo);
    setDecor(st.mesa, "tray", 0);
    for (let i = 0; i < 3; i++) {
      await $(C.hold([[avo.a, AF.kneadB]], T(X, 500)));
      C.pose(avo.a, AF.stand);
      if (i !== 1) setDecor(st.mesa, "tray", i ? 2 : 1);
      await $(C.wait(T(X, 400)));
    }
    if (X.P.cover) setDecor(st.mesa, "tray", 5);
    await peqGo;
    return leave(X, avo);
  },
  // Afternoon: into the oven and out; one cake tasted.
  async bake(X) {
    const { C, st, S, P } = X, avo = member(X, "avo");
    await atTable(X, avo);
    setDecor(st.mesa, "tray", null);
    C.pose(avo.a, AF.carry);
    const pins = [wearFrame(avo.a.el, S.pa, 10, 18, "pa"), wearFrame(avo.a.el, S.tabuleiro, 12, 8, "tray", 2)];
    const ob = firstBox(st.forno), same = st.fornoEl === st.mesaEl && legOnCard(X.legs, st.mesaEl) >= 0;
    let toTable = null;
    if (ob && same) {
      const tb = firstBox(st.mesa), o = beside(ob, tb ? tb.x + tb.w / 2 : avo.a.x, 12 + P.back);
      toTable = avo.a.x;
      await $(C.walk(avo.a, X.legs[avo.leg], onLeg(X.legs[avo.leg], o.x)));
      C.pose(avo.a, AF.carry, o.face);
    }
    await $(C.wait(500));
    pins.forEach((p) => p.remove());
    const rest = P.brow ? AF.wipe : AF.hips;
    await $(C.hold([[avo.a, [rest, AF.stand, ...(P.brow > 1 ? [AF.wipe, AF.stand] : [])]]], 2500, P.brow > 1 ? 625 : 1250));
    const back = [wearFrame(avo.a.el, S.pa, 10, 18, "pa"), wearFrame(avo.a.el, S.tabuleiro, 12, 8, "tray", 3)];
    C.pose(avo.a, AF.carry);
    if (toTable != null) await $(C.walk(avo.a, X.legs[avo.leg], toTable));
    const tb = firstBox(st.mesa);
    if (tb) C.pose(avo.a, AF.stand, Math.sign(tb.x + tb.w / 2 - avo.a.x) || 1);
    back.forEach((p) => p.remove());
    setDecor(st.mesa, "tray", 3);
    if (tb) for (let i = 0; i < P.wisps; i++) riseFrom(X, "vapor", { x: trayPt(tb).x - 8 + i * 8, y: trayPt(tb).y - 4 }, { delay: i * 300, up: 16, ms: 1600 });
    const peq = member(X, "pequeno");
    await enter(X, peq, 300);
    await atFarSide(X, peq);
    await $(C.hold([[peq.a, KF.reach]], 700));
    const cake = wearFrame(peq.a.el, S.dadiva, 16, 6, "cake", 0);
    setDecor(st.mesa, "tray", 4);
    C.pose(peq.a, KF.stand);
    await $(C.hold([[avo.a, AF.wag]], 700));
    await $(C.hold([[avo.a, AF.hips]], 600));
    cake.remove();
    await $(C.hold([[peq.a, KF.eat]], 800));
    await $(C.hold([[peq.a, KF.cheer]], 500));
    if (P.cover) setDecor(st.mesa, "tray", 5);
    await Promise.all([leave(X, peq), C.wait(400).then((ok) => ok && leave(X, avo))]);
    return true;
  },
  // Dusk: the cloth over the cakes; the three bags hung on the rack.
  async hang(X) {
    const { C, st, P } = X, avo = member(X, "avo");
    const kids = ["menina", "pequeno", "menino"].map((k) => member(X, k, { bag: true }));
    const kidsGo = kids.map(async (m, i) => {
      await enter(X, m, 900 + i * 700);
      const rb = firstBox(st.sacos);
      if (!rb) return leave(X, m);
      await goTo(X, m, st.railEl, rb.x + rb.w / 2 + (1 - i) * 16 * legDir(X.legs[Math.max(0, legOnCard(X.legs, st.railEl))]));
      C.pose(m.a, KF.stand, Math.sign(rb.x + rb.w / 2 - m.a.x) || m.a.d);
      return true;
    });
    const avoGo = (async () => {
      await atTable(X, avo);
      await $(C.hold([[avo.a, AF.kneadB]], 600));
      setDecor(st.mesa, "tray", 5);
      C.pose(avo.a, AF.stand);
      await $(C.wait(800));
      return true;
    })();
    await Promise.all(kidsGo);
    for (const m of kids) {
      await $(C.hold([[m.a, KF.reach]], P.hurry ? 300 : 600));
      if (m.bag) { m.bag.remove(); m.bag = null; }
      setDecor(st.sacos, "hung", Math.min(3, st.sacos.data.hung + 1));
      C.pose(m.a, KF.stand);
      if (!P.hurry) await $(C.wait(300));
    }
    await avoGo;
    await Promise.all([...kids.map((m, i) => C.wait(i * 250).then((ok) => ok && leave(X, m))), leave(X, avo)]);
    return true;
  },
  // Evening: all ready; she lifts the cloth, nods; the little one looks up at his bag.
  async ready(X) {
    const { C, st } = X, avo = member(X, "avo"), peq = member(X, "pequeno");
    const peqGo = (async () => {
      await enter(X, peq, 2000);
      const rb = firstBox(st.sacos);
      if (rb) {
        await goTo(X, peq, st.railEl, rb.x + rb.w / 2);
        await $(C.hold([[peq.a, KF.reach]], 800));
      }
      return leave(X, peq);
    })();
    await atTable(X, avo);
    setDecor(st.mesa, "tray", 4);
    await $(C.hold([[avo.a, AF.stand]], 1200));
    setDecor(st.mesa, "tray", 5);
    await $(C.hold([[avo.a, AF.hips]], 800));
    await Promise.all([peqGo, leave(X, avo)]);
    return true;
  },
};
const tableLeg = (X) => X.legs[Math.max(0, legOnCard(X.legs, X.st.mesaEl))];
// The grandmother to her side of the table.
async function atTable(X, avo) {
  await enter(X, avo, 0);
  const b = firstBox(X.st.mesa);
  if (!b) return true;
  const o = beside(b, tableLeg(X).x0);
  await goTo(X, avo, X.st.mesaEl, o.x);
  X.C.pose(avo.a, AF.stand, Math.sign(b.x + b.w / 2 - avo.a.x) || o.face);
  return true;
}
// A child to the far side of the table, facing it.
async function atFarSide(X, m) {
  const b = firstBox(X.st.mesa);
  if (!b) return true;
  const o = beside(b, tableLeg(X).x0);
  await goTo(X, m, X.st.mesaEl, o.x + o.face * (b.w + 24));
  X.C.pose(m.a, KF.stand, Math.sign(b.x + b.w / 2 - m.a.x) || -o.face);
  return true;
}
async function leadScene(X) {
  const { run, st, P } = X;
  const k = X.look.hurry ? LOOKS.HURRY : 1, air = new Set(), side = (st.side = -(st.side || 1));
  let legs = null;
  if (leadDecor(X)) {
    legs = routeVia(run, { side, want: new Set([st.mesaEl, st.railEl]), max: 3, room: 50 });
    if (legOnCard(legs, st.mesaEl) < 0) { const c = DECOR.forPass(run.owner).find((q) => q.el === st.mesaEl); legs = c ? [cardLeg(c, side)] : null; }
  }
  return castPass(run, { side, legs, speed: 58 * k, cycle: 480 / k, stand: 6, halt: () => air.forEach((e) => e.remove()) }, async (C, legs) => {
    Object.assign(X, { C, legs, air });
    if (!legs) { // no cards: she carries the covered board along the bottom edge, the little one after her
      const avo = member(X, "avo"), peq = member(X, "pequeno", { bag: P.scene === "hang" });
      wearFrame(avo.a.el, X.S.tabuleiro, 12, 8, "tray", 5);
      return Promise.all([C.stroll(avo.a, side, 10000), C.wait(900).then((ok) => ok && C.stroll(peq.a, side, 9000))]);
    }
    return safe(() => LEAD_SCENES[P.scene](X));
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.ppd || (run.ppd = {}), P = plan(ctx);
  P.windy = windOf(ctx) === 2;
  if (P.scene === "none") return run.sleep(2000);
  if (!(await run.settle(1500))) return;
  const X = { run, ctx, P, S, st, look: LOOKS.of(ctx) };
  await (ctx.part === "lead" ? leadScene(X) : dayScene(X));
  await run.sleep(1200);
}

defineSeason({
  id: "pao-por-deus-pt",
  name: "Pão-por-Deus",
  cultures: ["portugal"],
  date: DATE.fixed(11, 1),
  region: "nationwide",
  // the cakes are baked the day before; the round ends when the bells begin, before dusk
  parts: { lead: { days: 1 }, day: { phases: ["dawn", "morning", "afternoon"] }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the girl with her cloth bag", select: '[data-sf-actor="menina"]' },
    decor: { name: "the doors", id: "portas", min: 1 },
  },
  internals: {
    ART, sprites, KID, AVO, KF, AF, SACO, DADIVA, RIMA, RIMAS, PORTA, FORNO, MESA, TABULEIRO, DOORS, DOOR_PAL, OVEN, LEAD_STATE, FORCE,
    plan, giftOf, sceneOf: (ctx) => plan(ctx).scene,
  },
});
