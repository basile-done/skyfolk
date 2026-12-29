// Skyfolk 0.3.4, show file "dia-di-rincon-nl": built from src/seasons/dia-di-rincon-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "dia-di-rincon-nl";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, breath, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, fadeFrame, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, hl, imgHtml, lampsLit, lazyArt, line, out, pen, puff, px, quietX, rise, safe, shown, steadyGlowHtml, sweat, wearFrame, windOf } = K;
{ // the show's own code
// dia-di-rincon-nl: Dia di Rincon on Bonaire, 30 April: a plain pennant goes up, a stall gives pastechi and juice, a band plays on low boards, and two rows of dancers step down the street
//
// Drawn from the written scenario. Dress, dance steps and instruments are not
// described by any source read, so: plain bright clothes, plain steps, a drum
// and a guitar as any band has them, and a plain yellow pennant where the
// village raises its own flag. No hats, no headscarves, no patterned cloth, no
// tools. Nobody carries an umbrella: rain means light capes. The small hours,
// the dawn and everything about the weather are the show's own.

// ---- art
const RIN_PAL = {
  ...PAL, 1: "#8d5524", 2: "#a9673c", 3: "#6b4226", 4: "#c68642", 5: "#b07a52",
  H: "#221811", h: "#4a2f1f", R: "#e0453a", P: "#e8559a", B: "#2f7fd0", T: "#14a392", G: "#4caf50", Y: "#f6c830",
  O: "#f28a2a", V: "#8e5bc4", W: "#f6f4ee", L: "#3b4a66", Q: "#b07a45", q: "#6e4724", C: "#f1e3b4", M: "#8a4a24",
  X: "#efb23c", x: "#b56f22", Z: "#a8871c", J: "#b49470", j: "#97a386", N: "#8c332c", D: "#15151d", F: "#cfe8f6", f: "#9ac9e6", I: "#6f8aa3",
};
const RPW = 16, RPH = 22; // a person's grid, facing right
// The hands of each pose [x, y] on the grid: f the front hand, b the back one; k what the face does.
const RIN_POSE = {
  stand: { f: [11, 14], b: [5, 14] }, walkA: { f: [11, 14], b: [5, 14], legs: "a" }, walkB: { f: [12, 13], b: [4, 13], legs: "b" },
  stepA: { f: [14, 10], b: [2, 12], legs: "a", swing: -1 }, stepB: { f: [13, 12], b: [2, 10], legs: "b", swing: 1 },
  clapA: { f: [11, 10], b: [11, 10], big: true }, clapB: { f: [12, 7], b: [11, 13], big: true },
  clapFA: { f: [8, 9], b: [7, 9], clasp: true, view: "front" }, clapFB: { f: [13, 8], b: [1, 8], big: true, view: "front" },
  front: { f: [13, 13], b: [2, 13], view: "front" }, back: { f: [13, 13], b: [2, 13], view: "back" },
  hold: { f: [13, 12], b: [12, 12] }, holdA: { f: [13, 12], b: [12, 12], legs: "a" }, holdB: { f: [13, 12], b: [12, 12], legs: "b" },
  low: { f: [13, 14], b: [11, 14] }, reach: { f: [15, 11], b: [5, 14], palm: true },
  stoop: { f: [13, 18], b: [11, 18], down: 4 },
  pullA: { f: [13, 5], b: [13, 11] }, pullB: { f: [13, 11], b: [13, 5] },
  drink: { f: [10, 7], b: [5, 14] }, drinkA: { f: [10, 7], b: [5, 14], legs: "a" }, drinkB: { f: [10, 7], b: [5, 14], legs: "b" },
  fanA: { f: [14, 2], b: [5, 14], palm: true }, fanB: { f: [15, 6], b: [5, 14], palm: true },
  lift: { f: [13, 8], b: [5, 14] }, liftA: { f: [13, 8], b: [5, 14], legs: "a" }, liftB: { f: [13, 8], b: [5, 14], legs: "b" },
  pour: { f: [15, 1], b: [5, 14], palm: true },
  // carried in front of her in both hands, at the table's height
  carry: { f: [13, 11], b: [2, 11], view: "front" }, carryLow: { f: [13, 11], b: [2, 11], view: "front" },
  wipeA: { f: [12, 14], b: [5, 14] }, wipeB: { f: [15, 14], b: [5, 14] },
  arm: { f: [13, 11], b: [5, 14] }, armA: { f: [13, 11], b: [5, 14], legs: "a" }, armB: { f: [13, 11], b: [5, 14], legs: "b" },
  pocket: { f: [9, 14], b: [5, 14] },
};
const RIN_NAMES = Object.keys(RIN_POSE);
const RIN_IX = Object.fromEntries(RIN_NAMES.map((n, i) => [n, i]));
// One figure. o: skin, hair, style ("short", "bun", "long", "curly"), woman, top, low (skirt or trousers),
// apron, cape (a rain cape's colour), shawl, jacket, blow (1 or -1: the skirt blown to the grid's right or left).
function rinFigure(g, o, p) {
  const down = p.down || 0, view = p.view || "side";
  const put = (x, y, c) => px(g, x, y, c);
  const row = (x0, x1, y, c) => { for (let x = x0; x <= x1; x++) put(x, y, c); };
  const sleeve = o.cape || o.jacket || o.top;
  const arm = (sx, to) => { line(g, sx, 9 + down, to[0], to[1], sleeve); put(to[0], to[1], o.skin); put(to[0] + (to[0] < 8 ? -1 : 1) * (p.big ? 0 : 0), to[1] + 1, o.skin); };
  if (view !== "front") arm(6, p.b);
  // legs and lower body
  if (o.woman) {
    for (let y = 18; y <= 20; y++) { const a = p.legs === "a" ? -1 : p.legs === "b" ? 1 : 0; put(6 + (y > 18 ? a : 0), y, o.skin); put(9 + (y > 18 ? -a : 0), y, o.skin); }
    row(5 + (p.legs === "a" ? -1 : p.legs === "b" ? 1 : 0), 7 + (p.legs === "a" ? -1 : p.legs === "b" ? 1 : 0), 21, "k");
    row(9 + (p.legs === "a" ? 1 : p.legs === "b" ? -1 : 0), 11 + (p.legs === "a" ? 1 : p.legs === "b" ? -1 : 0), 21, "k");
  } else {
    const [a, b] = p.legs === "a" ? [-2, 2] : p.legs === "b" ? [1, -1] : [0, 0];
    for (let y = 15; y <= 20; y++) {
      const k = (y - 15) / 5, xa = Math.round(6 + a * k), xb = Math.round(9 + b * k);
      row(xa, xa + 1, y, o.low); row(xb, xb + 1, y, o.low);
    }
    row(Math.round(6 + a), Math.round(8 + a), 21, "k"); row(Math.round(9 + b), Math.round(11 + b), 21, "k");
  }
  // body
  const top = 8 + down;
  if (o.woman) {
    for (let y = top; y <= 13 + down && y < 19; y++) row(6, 9, y, o.jacket || o.top);
    for (let y = 13 + Math.min(down, 3); y <= 19; y++) {
      const w = Math.min(4, Math.floor((y - 12 - Math.min(down, 3)) * 0.8));
      const shift = o.blow && y >= 14 ? o.blow * Math.min(3, y - 14) : y >= 16 ? p.swing || 0 : 0;
      row(6 - w + shift, 9 + w + shift, y, o.low);
    }
    if (o.apron) for (let y = 12 + down; y <= Math.min(19, 18 + down); y++) row(8, 10 + (y > 15 ? 1 : 0), y, "W");
  } else {
    for (let y = top; y <= Math.min(17, 14 + down); y++) row(5, 10, y, o.jacket || o.top);
    if (o.jacket) for (let y = top; y <= Math.min(17, 14 + down); y++) put(8, y, o.top);
  }
  if (o.cape) { // a light rain cape from the shoulders to the hips
    for (let y = top; y <= Math.min(20, top + 8); y++) { const w = Math.min(3, Math.floor((y - top) / 2)); row(5 - w, 10 + w, y, o.cape); }
    row(5 - 3, 10 + 3, Math.min(20, top + 8), "F");
  }
  if (o.shawl) { row(4, 11, top, o.shawl); row(4, 11, top + 1, o.shawl); row(5, 10, top + 2, o.shawl); row(7, 8, top + 3, o.shawl); }
  // head
  const y0 = 1 + down;
  const hrow = (x0, x1, y, c) => row(x0, x1, y0 + y, c);
  if (view === "back") {
    hrow(6, 9, 0, o.hair); for (let y = 1; y <= 5; y++) hrow(5, 10, y, o.hair); hrow(7, 8, 6, o.skin);
    if (o.style === "long") for (let y = 6; y <= 8; y++) hrow(5, 10, y, o.hair);
    if (o.style === "bun") hrow(6, 9, 0, o.hair);
  } else {
    hrow(6, 9, 0, o.hair); hrow(5, 10, 1, o.hair);
    for (let y = 2; y <= 5; y++) hrow(6, 10, y, o.skin);
    hrow(7, 9, 6, o.skin);
    if (view === "front") {
      for (let y = 2; y <= 3; y++) { put(5, y0 + y, o.hair); put(10, y0 + y, o.hair); }
      put(6, y0 + 3, "k"); put(9, y0 + 3, "k"); hrow(7, 8, 5, "N");
    } else {
      for (let y = 2; y <= 5; y++) put(5, y0 + y, o.hair);
      put(6, y0 + 2, o.hair); put(9, y0 + 3, "k"); hrow(8, 9, 5, "N");
    }
    if (o.style === "long") for (let y = 2; y <= 8; y++) { put(4, y0 + y, o.hair); put(5, y0 + y, o.hair); }
    if (o.style === "bun") { put(4, y0 + 1, o.hair); put(3, y0 + 1, o.hair); put(3, y0 + 2, o.hair); put(4, y0 + 2, o.hair); put(4, y0, o.hair); }
    if (o.style === "curly") { for (const [x, y] of [[4, 1], [4, 2], [5, -1], [7, -1], [9, -1], [11, 1]]) put(x, y0 + y, o.hair); }
  }
  if (view === "front" && !p.clasp) arm(6, p.b);
  if (!p.clasp) arm(10, p.f);
  if (p.palm) { const x = Math.min(p.f[0], RPW - 2); for (const i of [0, 1]) for (const j of [0, 1]) put(x + i, p.f[1] + j, o.skin); } // the open hand
  if (p.clasp) { // palms together at the chest, the elbows out: two arms that meet, not a band of skin
    for (const [a, e, h] of [[6, 3, 7], [9, 12, 8]]) { line(g, a, 9 + down, e, 12 + down, sleeve); line(g, e, 12 + down, h, 11 + down, sleeve); }
    for (let y = 10; y <= 11; y++) { put(7, y + down, o.skin); put(8, y + down, o.skin); }
  }
  if (p.big) { arm(6, p.b); arm(10, p.f); for (const [x, y] of [p.f, p.b]) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) put(x + i, y + j, o.skin); }
}
const rinFrame = (o, p) => { const g = grid(RPW, RPH); rinFigure(g, o, p); return out(g); };
const rinSheet = (o) => RIN_NAMES.map((n) => rinFrame(o, RIN_POSE[n]));
// In the wind a woman's sheet holds every pose twice: the skirt to the grid's right, then to its left, so
// that on screen it blows to the right (with the pennant and the awning) whichever way she faces.
const rinSheetBlown = (o) => [...rinSheet({ ...o, blow: 1 }), ...rinSheet({ ...o, blow: -1 })];
// The two players, with their instrument in every frame: 0 1 playing (standing), 2 3 playing as they walk, 4 resting.
const PLAY_POSE = {
  drum: [{ f: [13, 10], b: [9, 12] }, { f: [13, 12], b: [9, 10] }, { f: [13, 10], b: [9, 12], legs: "a" }, { f: [13, 12], b: [9, 10], legs: "b" }, { f: [13, 12], b: [9, 12] }],
  guitar: [{ f: [14, 10], b: [8, 13] }, { f: [14, 10], b: [8, 11] }, { f: [14, 10], b: [8, 13], legs: "a" }, { f: [14, 10], b: [8, 11], legs: "b" }, { f: [14, 10], b: [8, 12] }],
};
function rinPlayer(o, kind, p) {
  const g = grid(RPW, RPH);
  rinFigure(g, o, p);
  const put = (x, y, c) => px(g, x, y, c), row = (x0, x1, y, c) => { for (let x = x0; x <= x1; x++) put(x, y, c); };
  if (kind === "drum") {
    line(g, 6, 8, 10, 13, "q"); // the strap
    row(9, 14, 12, "W"); for (let y = 13; y <= 16; y++) row(9, 14, y, y === 16 ? "q" : "R");
    for (const x of [10, 12]) { put(x, 13, "Y"); put(x + 1, 14, "Y"); put(x, 15, "Y"); }
  } else {
    line(g, 6, 8, 11, 12, "D"); // the strap
    for (let y = 11; y <= 16; y++) row(y === 11 || y === 16 ? 7 : 6, y === 11 || y === 16 ? 9 : 10, y, "Q");
    put(8, 13, "q"); put(8, 14, "q"); put(9, 13, "q");
    line(g, 10, 12, 15, 9, "q"); put(15, 8, "q"); put(14, 8, "q");
  }
  for (const [x, y] of [p.f, p.b]) { put(x, y, o.skin); put(x + 1, y, o.skin); }
  return out(g);
}
const WOMAN = (skin, hair, style, top, low) => ({ woman: true, skin, hair, style, top, low });
const MAN = (skin, hair, style, top, low = "L") => ({ skin, hair, style, top, low });
const RIN_PEOPLE = {
  d0: WOMAN("1", "H", "bun", "Y", "R"), d1: MAN("3", "H", "curly", "G"), d2: WOMAN("4", "h", "long", "W", "B"),
  d3: MAN("2", "h", "short", "O"), d4: WOMAN("3", "H", "curly", "P", "T"), d5: MAN("5", "H", "short", "V"),
  seller: { ...WOMAN("2", "H", "bun", "T", "T"), apron: true },
  vman: MAN("1", "h", "short", "f", "Q"), vwoman: WOMAN("5", "h", "long", "C", "f"),
};
const BAND = { drummer: MAN("2", "H", "short", "W"), guitarist: MAN("4", "h", "curly", "W") };
const CAPE = { d0: "Y", d1: "G", d2: "B", d3: "O", d4: "P", d5: "V", seller: "T", vman: "f", vwoman: "R", drummer: "F", guitarist: "F", child: "Y" };
const SHAWL = { d0: "V", d2: "O", d4: "Y", seller: "R", vwoman: "B" };
const JACKET = { d1: "B", d3: "R", d5: "T", vman: "q", drummer: "L", guitarist: "q" };
// The variants of a figure: W rain cape, C shawl or jacket, B skirt blown (women).
const variants = (o) => ["", "W", "C", "WC", ...(o.woman ? ["B", "WB", "CB", "WCB"] : [])];
const dressed = (k, o, v) => ({ ...o, cape: v.includes("W") ? CAPE[k] : null, shawl: v.includes("C") && SHAWL[k] ? SHAWL[k] : null, jacket: v.includes("C") && JACKET[k] ? JACKET[k] : null });
// The child: 0 standing, 1 2 walking, 3 4 clapping, 5 both hands out, 6 7 8 a cup or a pastry at the mouth (standing, walking),
// 9 reaching, 10 11 walking with both hands out,
// 12 reaching high, to a grown-up's hand. o.cold: a jacket and long trousers.
function rinKid(f, o = {}) {
  const g = grid(12, 17), [P, H] = pen(g), sleeve = o.cape || (o.cold ? "V" : "O");
  H(4, 7, 0, "H"); H(3, 8, 1, "H"); for (let y = 2; y <= 5; y++) { H(4, 8, y, "4"); P(3, y, "H"); } P(7, 3, "k"); H(6, 7, 5, "N");
  for (let y = 6; y <= 11; y++) H(4, 7, y, "O");
  for (let y = 10; y <= 12; y++) H(3, 8, y, "B");
  if (o.cold) { for (let y = 6; y <= 12; y++) H(3, 8, y, "V"); H(3, 8, 6, "Y"); H(3, 4, 7, "Y"); }
  if (o.cape) for (let y = 6; y <= 11; y++) H(Math.max(1, 4 - Math.floor((y - 6) / 2)), Math.min(10, 7 + Math.floor((y - 6) / 2)), y, o.cape);
  const [a, b] = f === 1 || f === 7 || f === 10 ? [-1, 1] : f === 2 || f === 8 || f === 11 ? [1, -1] : [0, 0];
  for (let y = 13; y <= 15; y++) { const c = o.cold ? "L" : "4"; H(4 + (y > 13 ? a : 0), 4 + (y > 13 ? a : 0) + (o.cold ? 1 : 0), y, c); H(7 + (y > 13 ? b : 0) - (o.cold ? 1 : 0), 7 + (y > 13 ? b : 0), y, c); }
  H(3 + a, 5 + a, 16, "k"); H(7 + b, 9 + b, 16, "k");
  const hand = f === 3 ? [[9, 8]] : f === 4 ? [[10, 6], [9, 11]] : f === 5 || f >= 10 ? [[10, 9]] : f >= 6 && f <= 8 ? [[9, 6]] : f === 9 ? [[11, 8]] : f === 12 ? [[11, 6]] : [[9, 11]];
  if (f === 5 || f >= 10 && f <= 11) line(g, 4, 7, 9, 10, sleeve); // the other arm, round to what it holds
  for (const [x, y] of hand) { line(g, 7, 7, x, y, sleeve); P(x, y, "4"); P(x + 1, y, "4"); }
  return out(g);
}
const KIDF = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
// Snow on a head, shades on the eyes: overlays on the body's frame grid (one larger each way, as painted).
const shadesStrip = () => RIN_NAMES.map((n) => {
  const g = grid(RPW + 2, RPH + 2), p = RIN_POSE[n], y = 4 + (p.down || 0) + 1;
  if (p.view !== "back") {
    for (const x of p.view === "front" ? [6, 7, 9, 10] : [8, 9, 10]) { px(g, x + 1, y, "D"); px(g, x + 1, y + 1, "D"); }
    hl(g, 7, 11, y, "D");
  }
  return g.map((r) => r.join(""));
});
// Snow on a head: one solid cap over the top of the hair, the same in every pose.
const capStrip = (downs, w = RPW, h = RPH, x0 = 5) => downs.map((d) => {
  const g = grid(w + 2, h + 2), y = (w < RPW ? 0 : 1) + d;
  hl(g, x0 + 3, x0 + 4, y, "n"); hl(g, x0 + 2, x0 + 5, y + 1, "n");
  return g.map((r) => r.join(""));
});
// Things carried and things on the table.
const PASTRY = [".XX.", "XXXX", "xxxx"];
const CUP = ["IMMI", "IwwI", "IwwI", ".II."];
// The same things with the hands on them, as they are carried: the stallholder's ("2") on the tray's
// ends, on the jug's handle and on the cup's side; the child's ("4") round its cup and its pastry.
const TRAY_HELD = ["...XX.XX.X...", "22XXXXXXXXX22", "22xxxxxxxxx22", "22qqqqqqqqq22"];
const CUP_HELD = ["..IMMI", "22IwwI", "22IwwI", "...II."];
const CUP_BOTH = ["..IMMI..", "22IwwI22", "22IwwI22", "...II..."];
// Her arm reaching out from behind the table with a cup in its hand (the sleeve's colour: "@").
const CUP_ARM = ["IMMI........", "IwwI22@@@@@@", "IwwI22@@@@@@", ".II........."];
const cupArm = (c) => bare([out(pad1(CUP_ARM.map((r) => r.replace(/@/g, c))))]);
const CUP_KID = ["4IMMI4", "4IwwI4", "4IwwI4", ".4II4."];
const PASTRY_KID = ["4.XX.4", "4XXXX4", "4xxxx4"];
// A glass jug: a spout, a narrow neck, a round belly of brown juice, a handle; its own blue-grey outline.
const JUG = ["II.......", ".IIIIII..", "..IFFI...", "..IFFIII.", ".IFFFFI.I", "IMMMMMMII", "IMMMMMMI.", "IMMMMMMI.", ".IIIIII.."];
const TRAY = [".XX.XX.X.", "XXXXXXXXX", "xxxxxxxxx", "qqqqqqqqq"];
// The cleaning cloth, plain, held on the table top: her sleeve ("T") from the shoulder, her hand, the cloth.
const CLOTH = ["TTTTT........", "..TTTTT22WWWW", ".......22WWWW"];
const rinCrate = () => {
  const g = grid(9, 9), [, H, V] = pen(g);
  for (let y = 0; y < 9; y++) H(0, 8, y, y % 3 === 0 ? "q" : "Q");
  V(0, 0, 8, "q"); V(8, 0, 8, "q"); V(4, 0, 8, "q");
  return out(g);
};
// The table (28 × 18, its top at row 9; its end on the right stays clear for hand to hand) with what stands on it: bit 0 the tray, bit 1 the jug, then 0 1 2 cups.
const tableState = (s) => (s.tray ? 1 : 0) + (s.jug ? 2 : 0) + 4 * (s.cups || 0);
const AT_TRAY = [18, 5], AT_JUG = [0, 0], AT_CUP = [[14, 5], [10, 5]];
function rinTable(i) {
  // one pixel of margin, outlined here so that the jug and the cups keep their own light outlines
  const g = grid(30, 20), [P] = pen(g);
  const H = (x0, x1, y, c) => { for (let x = x0; x <= x1; x++) P(x + 1, y + 1, c); }, V = (x, y0, y1, c) => { for (let y = y0; y <= y1; y++) P(x + 1, y + 1, c); };
  H(0, 27, 9, "Q"); H(0, 27, 10, "q");
  for (let y = 11; y <= 13; y++) H(1, 26, y, "C");
  V(2, 11, 17, "q"); V(3, 11, 17, "Q"); V(24, 11, 17, "Q"); V(25, 11, 17, "q");
  const put = (rows, [x, y]) => rows.forEach((r, j) => [...r].forEach((c, k) => { if (c !== ".") P(x + k + 1, y + j + 1, c); }));
  if (i & 1) put(TRAY, AT_TRAY);
  const body = g.map((r) => [...r]), at = (x, y) => (body[y] && body[y][x]) || ".";
  body.forEach((r, y) => r.forEach((c, x) => { if (c === "." && (at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1)) !== "....") P(x, y, "o"); }));
  for (let c = 0; c < i >> 2; c++) put(CUP, AT_CUP[c]); // the glass things with their own light outlines
  if (i & 2) put(JUG, AT_JUG);
  return out(g);
}
// The pennant: one plain colour, a long triangle. Flying (two waves), taut in wind, hanging in rain, folded.
const pennantRows = (wave, col, shade) => {
  const g = grid(30, 11);
  for (let x = 0; x < 30; x++) {
    const half = 4.4 * (1 - x / 30), mid = 5 + (wave == null ? 0 : Math.round(Math.sin(x / 4 + wave) * Math.min(1, x / 8)));
    for (let y = Math.round(mid - half + 0.3); y <= Math.round(mid + half - 0.3); y++) px(g, x, y, y >= mid + half - 1.3 && x < 22 ? shade : col);
  }
  return out(g);
};
const hangRows = () => {
  const g = grid(6, 24);
  for (let y = 0; y < 24; y++) for (let x = 0; x < Math.max(1, Math.round(6 * (1 - y / 26))); x++) px(g, x, y, x > 2 ? "q" : "Z");
  return out(g);
};
// The pennant gathered up: cloth bunched at the hoist, folds, and its tail hanging down; folded over an
// arm it is the shorter, on the rope its long tail hangs free.
const FOLDED = ["YY......", "YYYY....", "YYYYYY..", "YZYYYYY.", "YZYYZYY.", "YZYYZYY.", "YZYYZY..", "YYZYZY..", ".YZYYY..", ".YZYZY..", "..YYZY..", "..YY...."];
const BUNDLE = [...FOLDED.slice(0, 11), "..YZY...", "..YZY...", "...YY...", "...YY...", "....Y..."];
const hillRows = () => {
  const g = grid(60, 20);
  const hump = (cx, w, h, c) => { for (let x = 0; x < 60; x++) { const d = Math.abs(x - cx) / w; if (d < 1) for (let y = 19; y >= 19 - Math.round(h * (1 - d * d)); y--) px(g, x, y, c); } };
  hump(19, 22, 18, "J"); hump(42, 20, 13, "j");
  for (const [x, y] of [[13, 9], [22, 6], [17, 13], [40, 12], [47, 15], [34, 16]]) px(g, x, y, "j");
  return g.map((r) => r.join(""));
};
const NOTE = ["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kkk.."];
const pad1 = (rows) => [".".repeat(rows[0].length + 2), ...rows.map((r) => `.${r}.`), ".".repeat(rows[0].length + 2)].map((r) => [...r]);
const rart = (frames, o) => ({ frames, pal: RIN_PAL, ...o });
const bare = (frames) => rart(frames, { ring: false });
const RIN_ART = {
  ...Object.fromEntries(Object.entries(RIN_PEOPLE).flatMap(([k, o]) => variants(o).map((v) => [k + v, rart((v.includes("B") ? rinSheetBlown : rinSheet)(dressed(k, o, v)))]))),
  ...Object.fromEntries(Object.entries(BAND).flatMap(([k, o]) => ["", "W", "C", "WC"].map((v) => [k + v, rart(PLAY_POSE[k === "drummer" ? "drum" : "guitar"].map((p) => rinPlayer(dressed(k, o, v), k === "drummer" ? "drum" : "guitar", p)))]))),
  ...Object.fromEntries(["", "W", "C", "WC"].map((v) => [`kid${v}`, rart(KIDF.map((f) => rinKid(f, { cape: v.includes("W") ? "Y" : null, cold: v.includes("C") })))])),
  ...Object.fromEntries(Object.keys(RIN_PEOPLE).map((k) => [`snow-${k}`, bare(capStrip(RIN_NAMES.map((n) => RIN_POSE[n].down || 0)))])),
  ...Object.fromEntries(Object.keys(BAND).map((k) => [`snow-${k}`, bare(capStrip(PLAY_POSE.drum.map(() => 0)))])),
  "snow-kid": bare(capStrip(KIDF.map(() => 0), 12, 17, 3)),
  shades: bare([...shadesStrip(), ...shadesStrip()]), // twice, as the blown sheets are
  pastry: rart([out(PASTRY.map((r) => [...r]))]), cup: rart([out(CUP.map((r) => [...r]))]), jug: bare([out(pad1(JUG))]),
  tray: rart([out(TRAY.map((r) => [...r]))]), trayHeld: rart([out(TRAY_HELD.map((r) => [...r]))]),
  jugHeld: bare([out(pad1(JUG.map((r, i) => (i === 4 || i === 5 ? r.slice(0, 7) + "22" : r))))]),
  jugHeldM: bare([out(pad1(JUG.map((r, i) => (i === 4 || i === 5 ? r.slice(0, 7) + "22" : r)).map((r) => [...r].reverse().join(""))))]), // for a figure facing left
  cupHeld: bare([out(pad1(CUP_HELD))]), cupBoth: bare([out(pad1(CUP_BOTH))]), cupArm: cupArm("T"), cupKid: bare([out(pad1(CUP_KID))]), pastryKid: rart([out(PASTRY_KID.map((r) => [...r]))]), cloth: bare([out(pad1(CLOTH))]), crate: rart([rinCrate()]),
  table: rart(Array.from({ length: 12 }, (_, i) => rinTable(i))),
  fly: rart([pennantRows(0, "Y", "Y"), pennantRows(2.6, "Y", "Y")]), taut: rart([pennantRows(null, "Y", "Y")]), hang: rart([hangRows()]),
  bundle: rart([out(BUNDLE.map((r) => [...r]))]), folded: rart([out(FOLDED.map((r) => [...r]))]),
  hills: bare([hillRows()]),
  note: bare([NOTE]), noteW: rart([out(NOTE.map((r) => [...r].map((c) => (c === "k" ? "Y" : c))))]),
};
const rinSprites = lazyArt(RIN_ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of each part of the day: 0 the small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night.
const RIN_TABLE = [["setup"], ["tray"], ["pennant", "stall", "parade"], ["parade", "stage"], ["parade", "stage"], ["stage", "stall"]];
const SCENES = ["setup", "tray", "pennant", "stall", "parade", "stage"];
const sceneOf = (ctx) => RIN_TABLE[cell(ctx)];
// cellPlan(ctx, st) → the scene of this sequence, what stands on the cards, and the weather's choices.
function cellPlan(ctx, st = {}) {
  const c = cell(ctx);
  let list = RIN_TABLE[c], scene;
  if (c === 2 && !st.pennant) scene = "pennant";
  else {
    if (c === 2) list = list.slice(1);
    scene = list[(st[`n${c}`] || 0) % list.length];
  }
  const f = ctx.family, wet = f === "rain" || f === "storm", storm = f === "storm", windy = windOf(ctx) >= 2;
  const cold = ctx.band === "freezing", hot = ctx.band === "hot";
  return {
    cell: c, scene, wet, storm, windy, cold, hot, snow: f === "snow", fog: f === "fog",
    variant: (wet ? "W" : "") + (cold ? "C" : "") + (ctx.condition === "windy" || ctx.condition === "windy-variant" || storm ? "B" : ""),
    flies: c >= 3 || (c === 2 && !!st.pennant), // the pennant at the top of the pole
    pennant: wet && !storm ? "hang" : storm ? "hang" : windy ? "taut" : "fly",
    laid: c >= 1, // tray, jug and cups on the table from the first light
    lamps: lampsLit(ctx) && c !== 0, // the stage's and (with the small hours' one lamp) the stall's
    stallLamp: lampsLit(ctx),
    players: storm ? ["drummer"] : ["drummer", "guitarist"],
    couples: storm ? 1 : 2,
  };
}
// The parade's line on a card w px wide (pure): each member's px behind the drummer and its lift.
// Two rows from 260 px; under it the drummer and one row; null under 200.
function paradeLine(w) {
  if (w < 200) return null;
  const row1 = [["d0", 74], ["d1", 112], ["d2", 150]].map(([k, back]) => ({ k, back, lift: 0, row: 1 }));
  if (w < 260) return [{ k: "drummer", back: 0, lift: 0, row: 0 }, ...row1.map((m) => ({ ...m, back: m.back - 34 }))];
  const row2 = [["d3", 93], ["d4", 131], ["d5", 169]].map(([k, back]) => ({ k, back, lift: 16, row: 2 }));
  return [{ k: "drummer", back: 0, lift: 0, row: 0 }, { k: "guitarist", back: 34, lift: 0, row: 0 }, ...row1, ...row2];
}

// ---- what stands on the cards: the stage, the stall, the pole
const RIN_W = { stage: 196, stall: 120, pole: 60 };
const RIN_IDS = { stage: { id: "rin-stage" }, stall: { id: "rin-stall" }, pole: { id: "rin-pole" } };
const DRUMMER = { name: "drummer" };
const rinBar = (x, y, w, h, c, k = "") => `<div${k ? ` data-rin="${k}"` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(w)}px;height:${h}px;background:${c}"></div>`;
const rinHills = (w, base) => { const sp = rinSprites().hills; return imgHtml(sp, (w - sp.w) / 2, base - sp.h, { attrs: 'data-rin="hills"', style: `opacity:.7;width:${sp.w}px` }); };
// A small steady lamp at (x, y); in fog with a wide soft halo.
const rinLamp = (x, y, s) => (s.lit ? steadyGlowHtml(s.fog ? 34 : 18, x, y, { opacity: s.fog ? 0.95 : 0.9, bg: s.fog ? "radial-gradient(closest-side,rgba(255,224,140,.85),rgba(255,224,140,.4) 55%,rgba(255,224,140,0))" : null }) : "")
  + rinBar(x - 3, y - 3, 6, 6, "#2b2b33") + rinBar(x - 2, y - 2, 4, 5, s.lit ? "#ffe27a" : "#b9bfc8", s.lit ? "lamp-lit" : "lamp");
function drawStage(box) {
  const s = box.data.s, base = box.h - 2, w = RIN_W.stage;
  let h = rinHills(150, base);
  for (const x of [3, 81]) h += rinBar(x, base - 66, 4, 66, "#6e4724", "post") + (s.snow ? rinBar(x - 1, base - 69, 6, 4, "#eef4fa", "snow") : "");
  const sag = (i) => base - 62 + Math.round(Math.sin((Math.PI * i) / 6) * 7);
  for (let i = 0; i < 6; i++) h += rinBar(5 + i * 13, Math.round((sag(i) + sag(i + 1)) / 2) - 1, 14, 1, "#3a3a44");
  for (let i = 1; i <= 5; i++) h += rinLamp(5 + i * 13, sag(i) + 3, s);
  h += rinBar(0, base - 12, 88, 4, "#c89058", "boards") + rinBar(0, base - 8, 88, 8, "#8a5c30");
  for (let x = 14; x < 88; x += 22) h += rinBar(x, base - 8, 2, 8, "#6e4724");
  if (s.snow) h += rinBar(0, base - 14, 88, 3, "#eef4fa", "snow");
  box.el.innerHTML = h;
}
function drawStall(run, box) {
  const S = rinSprites(), s = box.data.s, base = box.h - 2;
  let h = s.hills ? rinHills(RIN_W.stall, base) : "";
  const top = base - 66;
  for (const x of [13, 89]) h += rinBar(x, top + 8, 3, 58, "#6e4724", "pole");
  const lean = s.windy ? 7 : 0;
  h += rinBar(9, top, 87, 9, "repeating-linear-gradient(90deg,#e0453a 0 10px,#f6f4ee 10px 20px)", "awning");
  for (let i = 0; i < 9; i++) h += `<div data-rin="valance" style="position:absolute;left:${9 + i * 10 - (i === 8 ? 3 : 0)}px;top:${top + 9}px;width:10px;height:6px;background:${i % 2 ? "#f6f4ee" : "#e0453a"};border-radius:0 0 5px 5px;${lean ? `transform:translateX(${lean}px) skewX(-35deg)` : ""}"></div>`;
  if (s.snow) h += rinBar(9, top - 4, 87, 5, "#eef4fa", "snow");
  h += rinBar(21, top + 14, 1, 6, "#3a3a44") + rinLamp(21, top + 23, { lit: s.lamp, fog: s.fog });
  h += frameHtml(S.table, s.state, 26, base + 2 - S.table.h, { attrs: 'data-rin="table"' });
  if (s.crate) h += imgHtml(S.crate, 2, base + 2 - S.crate.h, { attrs: 'data-rin="crate"' });
  if (s.wet) for (let i = 0; i < 6; i++) h += `<div data-rin="drop" style="position:absolute;left:${12 + i * 16}px;top:${top + 15}px;width:2px;height:5px;border-radius:1px;background:#8fc4ea;opacity:0"></div>`;
  box.el.innerHTML = h;
  box.el.querySelectorAll('[data-rin="drop"]').forEach((el, i) => run.fx(el, [{ transform: "translateY(0px)", opacity: 1 }, { transform: "translateY(34px)", opacity: 0.3 }], { duration: 700, delay: (i * 260) % 700, iterations: Infinity }));
}
function drawPole(run, box) {
  const S = rinSprites(), s = box.data.s, base = box.h - 2, H = box.data.H, top = base - H;
  let h = rinBar(8, top, 6, H, "#3a3a44") + rinBar(9, top, 4, H, "#f6f4ee", "pole") + rinBar(7, top - 5, 8, 6, "#f6f4ee", "knob") + rinBar(14, top + 2, 1, H - 22, "#8a7a62", "rope");
  if (s.snow) h += rinBar(6, top - 8, 10, 4, "#eef4fa", "snow");
  if (s.flies) {
    const sp = S[s.pennant];
    h += frameHtml(sp, 0, 12, top + 1, { attrs: `data-rin="pennant" data-kind="${s.pennant}"` });
  }
  box.el.innerHTML = h;
  const img = box.el.querySelector('[data-rin="pennant"] img');
  if (img && s.pennant === "fly") run.loop(img, S.fly.w, 900, 2);
}
// The cards: one each for the stage, the stall and the pole, in that order where only a few fit; the
// scene's own thing first. → { stage, stall, pole } (decorations; null where no card holds it).
function rinScenery(run, P) {
  const st = run.rin || (run.rin = { el: {}, d: {} });
  const all = DECOR.forPass(run.owner).filter((c) => c.top < innerHeight - 20);
  const need = { stage: 74, stall: 74, pole: 112 };
  const fits = (kind, c) => c.width >= 200 && c.room >= need[kind];
  const wanted = { setup: "stall", tray: "stall", pennant: "pole", stall: "stall", stage: "stage" }[P.scene];
  const order = [...new Set([wanted, "stage", "stall", "pole"].filter(Boolean))];
  const taken = new Set(), at = {};
  // a card kept from the sequences before stays where it can
  for (const kind of order) {
    const c = all.find((c) => c.el === st.el[kind] && fits(kind, c) && !taken.has(c.el));
    if (c) { at[kind] = c; taken.add(c.el); }
  }
  for (const kind of order) {
    if (at[kind]) continue;
    // the card with the least drawn above it, the higher one when alike
    const cost = (c) => quietX(c, c.l + (c.width - RIN_W[kind]) / 2, RIN_W[kind], need[kind], c.l + 2, c.l + c.width - 2 - RIN_W[kind]).cost;
    const list = byTop(all, (c) => fits(kind, c) && !taken.has(c.el)).map((c) => ({ c, n: cost(c) }));
    let c = list.reduce((best, x) => (!best || x.n < best.n - 0.5 ? x : best), null)?.c;
    // the scene's own thing takes a card from one that can wait
    if (!c && kind === wanted) c = all.find((c) => fits(kind, c));
    if (c) { at[kind] = c; taken.add(c.el); }
  }
  // fewer cards than things: the rest stand beside one of them, where a card is wide enough for both
  const busy = (c) => Object.keys(at).reduce((w, k) => w + (at[k].el === c.el ? RIN_W[k] + 8 : 0), 0);
  for (const kind of order) {
    if (at[kind]) continue;
    const c = byTop(all, (c) => fits(kind, c) && c.width >= busy(c) + RIN_W[kind] + 4).pop();
    if (c) at[kind] = c;
  }
  const out = {};
  for (const kind of ["stage", "stall", "pole"]) {
    const c = at[kind];
    let d = st.d[kind];
    if (d && (d.dead || d.leaving || !c || st.el[kind] !== c.el)) { if (!d.dead) DECOR.retire(d); d = null; }
    st.el[kind] = c ? c.el : null;
    if (!c) { st.d[kind] = null; continue; }
    const H = kind === "pole" ? Math.min(132, c.room - 10) : 70;
    const s = rinState(kind, P, d, !at.stage); // the hills stand behind the stage, else behind the stall
    if (!d) {
      d = run.decorate({
        ...RIN_IDS[kind], zone: "centre-top", at: 0.5, w: RIN_W[kind], h: kind === "pole" ? H + 10 : 72, inset: 2, sink: 2,
        data: { el: c.el, s, H, kind }, reach: kind === "stall" ? { r: 8 } : undefined,
        pick: (cs, d) => cs.filter((x) => x.el === d.data.el),
        draw: (box) => (kind === "stage" ? drawStage(box) : kind === "stall" ? drawStall(run, box) : drawPole(run, box)),
        grow: (box) => fadeIn(box, 500), leave: fadeOut,
      });
    } else if (JSON.stringify(d.data.s) !== JSON.stringify(s)) fadeFrame(run, d, s, 600, "s");
    out[kind] = st.d[kind] = d;
  }
  return out;
}
// What a decoration shows as a sequence starts.
function rinState(kind, P, d, hills) {
  if (kind === "stage") return { lit: P.lamps, fog: P.fog, snow: P.snow };
  if (kind === "pole") return { flies: P.flies, pennant: P.pennant, snow: P.snow };
  const laid = P.laid && P.scene !== "tray";
  const seen = P.scene === "tray" && P.trayDone;
  const left = d && d.data.s.state; // as the last sequence left it: nothing appears on it by itself
  return { hills, state: laid || seen ? left || tableState({ tray: true, jug: true, cups: 2 }) : 0, crate: P.cell === 0 && !!(d && d.data.s.crate), lamp: P.stallLamp, fog: P.fog, snow: P.snow, windy: P.windy, wet: P.wet };
}
// Change the stall now (under a figure or a picture that covers the change).
const rinSet = (d, patch) => { if (!d || d.dead) return; d.data.s = { ...d.data.s, ...patch }; DECOR.redraw(d); };

// ---- figures
function rinPerson(X, kind, name, o = {}) {
  const { C, S, run, P, look } = X;
  const band = !!BAND[kind];
  const v = P.variant;
  const key = band ? kind + v.replace("B", "") : kind + (RIN_PEOPLE[kind].woman ? v : v.replace("B", ""));
  const a = C.actor(S[key], name, {
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, strips: { snow: S[`snow-${kind}`], ...(o.shades ? { shades: S.shades } : {}) }, sweat: false }),
  });
  a.blown = !band && key.includes("B");
  if (look.sweat && !(o.shades && look.acc === "shades")) rinSweat(X, a, [7, 6]);
  // where the breath starts, just ahead of the face (px in the figure's box); none from behind
  if (look.breath) rinBreathe(X, a, () => (/^(front|back|clapF)/.test(a.el.dataset.pose || "") ? (a.el.dataset.pose === "back" ? null : [21, 16]) : [24, 15]));
  a.kind = kind;
  a.el.dataset.kind = kind;
  a.el.dataset.v = key.slice(kind.length);
  if (o.shades && look.acc === "shades") a.el.dataset.shades = "";
  if (band) C.pose(a, 4, 1); else rinPose(X, a, "stand", 1);
  return a;
}
function rinChild(X) {
  const { C, S, run, P, look } = X;
  const v = P.variant.replace("B", "");
  const a = C.actor(S[`kid${v}`], "child", { dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, strips: { snow: S["snow-kid"] }, sweat: false }) });
  a.el.dataset.v = v;
  C.pose(a, 0, 1);
  if (look.sweat) rinSweat(X, a, [4, 8]);
  if (look.breath) rinBreathe(X, a, () => [20, 13]);
  return a;
}
function rinPose(X, a, name, dir = a.d) { a.el.dataset.pose = name; X.C.pose(a, RIN_IX[name] + (a.blown && dir < 0 ? RIN_NAMES.length : 0), dir); }
// Breath in the cold: now and then a puff of 10 × 6 px with a blue-grey edge, out of the mouth and up.
function rinBreathe(X, a, mouth) {
  let next = performance.now() + Math.random() * 400;
  follow(X.run, a.el, () => {
    const m = shown(a.el) && performance.now() >= next && mouth();
    if (!m) return;
    next = performance.now() + 1200 + Math.random() * 400;
    const p = document.createElement("div"), at = (x, y) => `translate(${m[0] + x}px,${m[1] + y}px)`;
    p.dataset.rinBreath = "";
    p.style.cssText = "position:absolute;left:0;top:0;width:8px;height:4px;border:1px solid #6f8aa3;border-radius:3px;background:#fff;opacity:0";
    a.el.fl.appendChild(p);
    X.run.fx(p, [{ transform: `${at(0, 0)}`, opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.7 }, { transform: `${at(6, -2)}`, opacity: 0 }], { duration: 1100, easing: "ease-out", fill: "both" })
      .finished.then(() => p.remove(), () => p.remove());
  }, 100);
}
// A drop of sweat behind the head, now and then.
function rinSweat(X, a, [x, y]) {
  let next = performance.now() + Math.random() * 900;
  follow(X.run, a.el, () => {
    if (!shown(a.el) || performance.now() < next) return;
    next = performance.now() + 1400 + Math.random() * 600;
    const p = document.createElement("div");
    p.dataset.rinSweat = "";
    p.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:3px;height:5px;border-radius:2px;background:#9ad0ff;opacity:0`;
    a.el.fl.appendChild(p);
    X.run.fx(p, [{ transform: "translate(0,0)", opacity: 0.95 }, { transform: "translate(-3px,11px)", opacity: 0 }], { duration: 700, easing: "ease-in", fill: "both" })
      .finished.then(() => p.remove(), () => p.remove());
  }, 150);
}
const fadeTo = (X, a, from, to, ms = 400) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
const gone = (X, list, ms = 450) => rinAll(list.filter(Boolean).map((a) => fadeTo(X, a, 1, 0, ms)));
const rinAll = async (list) => { if ((await Promise.all(list)).some((v) => !v)) throw STOP; };
// Walk a figure to x (and y) with the two frames of a gait, then take `end`.
async function rinGo(X, a, x, o = {}) {
  x = onCard(X, x);
  const { C } = X, gait = o.gait || ["walkA", "walkB"], end = o.end || "stand", y = o.y != null ? o.y : a.y;
  const dir = o.dir || (x < a.x ? -1 : 1), ms = o.ms || (Math.hypot(x - a.x, y - a.y) / (o.speed || 46)) * 1000;
  const pose = (n) => (typeof n === "number" ? C.pose(a, n, dir) : rinPose(X, a, n, dir));
  let on = true;
  const stepping = safe(async () => { for (let i = 0; on; i++) { pose(gait[i % 2]); if (!(await C.wait(230))) return; } });
  const ok = await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x, y)], Math.max(1, ms));
  on = false;
  if (!ok) throw STOP;
  C.place(a, x, y, dir);
  pose(end);
  await stepping;
}
// People come and go on foot, and no foot leaves the card: a walk starts and ends with the whole body
// inside it, fading in or out there as they walk (side 1 the right end, -1 the left).
const HALF = 18, FADE = 400; // half a figure's box, px
const span = (card, width = innerWidth) => (card ? { lo: card.l + HALF, hi: card.r - HALF } : { lo: HALF, hi: width - HALF });
const onCard = (X, x) => Math.min(X.hi, Math.max(X.lo, x));
// Several from one end (pure): who is bound farthest goes first, the next 0.8 s behind, all at one pace
// that brings the farthest in within 3.5 s. → [{ to, after (ms), speed }] in the order of `xs`.
function entries(at, side, xs) {
  const edge = side > 0 ? at.hi : at.lo, to = xs.map((x) => Math.min(at.hi, Math.max(at.lo, x)));
  const far = to.map((x) => Math.abs(edge - x)), speed = Math.max(60, Math.max(...far) / 3.5);
  const order = far.map((_, i) => i).sort((a, b) => far[b] - far[a]);
  return to.map((x, i) => ({ to: x, after: order.indexOf(i) * 800, speed }));
}
// The stage's places on a card (pure): the players on the boards, the dancers and the child below.
const stagePlaces = (x0, couples) => ({
  players: [22, 62].map((v) => x0 + v),
  dancers: (couples === 2 ? [94, 116, 142, 164] : [94, 116]).map((v) => x0 + v),
  child: x0 + (couples === 2 ? 198 : 148),
});
const edgeOf = (X, side) => (side > 0 ? X.hi : X.lo);
async function rinIn(X, a, x, o = {}) {
  const side = o.side || 1, y = o.y != null ? o.y : X.y;
  X.C.place(a, edgeOf(X, side), y, -side);
  if (o.pin) o.pin();
  if (o.after) { a.el.style.opacity = "0"; if (!(await X.C.wait(o.after))) throw STOP; a.el.style.opacity = ""; }
  fadeIn(a, FADE);
  await rinGo(X, a, x, { speed: 80, ...o, y, dir: -side });
}
async function rinOut(X, a, o = {}) {
  const side = o.side || 1, to = edgeOf(X, side), speed = o.speed || 80;
  X.run.later(Math.max(0, (Math.abs(to - a.x) / speed) * 1000 - FADE), () => X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: FADE, fill: "forwards" }));
  await rinGo(X, a, to, { ...o, speed, dir: side });
  a.el.style.opacity = "0";
}
// Pin a picture so that its box's left top is at the screen point (gx, gy), on either facing.
function rinPin(X, a, sp, gx, gy, name) {
  const left = a.x - a.w / 2, top = a.y - a.h + 2;
  return rinWear(a, sp, a.d > 0 ? gx - left : left + a.w - gx - sp.w, gy - top, name);
}
// At (x, y) in the figure's box. A thing already there under that name is moved, not taken off and put
// on again (which would show it twice, faded).
function rinWear(a, sp, x, y, name) {
  const held = a.el.querySelector(`[data-look="${name}"]:not([data-sf-leaving])`);
  if (!held) return wearFrame(a.el, sp, x, y, name);
  Object.assign(held.style, { left: `${Math.round(x)}px`, top: `${Math.round(y)}px`, visibility: "" });
  return held;
}
// In the hand of a pose (the front one): the picture's middle dx, its top dy from the hand.
function rinHand(X, a, sp, pose, name, dx = 0, dy = -4) {
  const p = RIN_POSE[pose], x = (p.f[0] + 1) * 2 + 1, y = (p.f[1] + 1) * 2 + 1;
  return rinWear(a, sp, x - sp.w / 2 + dx, y + dy, name);
}
const rinOff = (a, name) => a.el.querySelectorAll(`[data-look="${name}"]`).forEach((e) => e.remove());
// Out of the hand and onto the table, where the same picture already stands: no fading copy.
const rinDrop = (a, name) => a.el.querySelectorAll(`[data-look="${name}"]`).forEach((e) => { e.style.visibility = "hidden"; e.remove(); });
// Notes over the players while `on`.
function rinMusic(X, players) {
  const M = { on: true };
  M.done = safe(async () => {
    for (let i = 0; M.on; i++) {
      const a = players[i % players.length];
      if (a.seen !== false) rise(X.run, X.run.stage, i % 3 ? X.S.note : X.S.noteW, a.x + 4, a.y - a.h - 2, { up: 26, dx: (i % 2 ? 1 : -1) * 8, ms: 1500, clear: true });
      if (!(await X.C.wait(440))) return;
    }
  });
  return M;
}
// The stallholder fans herself with one hand in the heat, else stands.
// (facing the table's clear end, so that the hand waves beside her face, clear of the jug)
async function rinIdle(X, a, ms, dir = a.d) {
  if (X.P.hot) ms = Math.max(ms, 1600);
  if (!X.P.hot) { rinPose(X, a, "stand", dir); if (!(await X.C.wait(ms))) throw STOP; return; }
  for (let t = 0, i = 0; t < ms; t += 250, i++) { rinPose(X, a, i % 2 ? "fanB" : "fanA", 1); if (!(await X.C.wait(250))) throw STOP; }
}

// ---- the stall: setup, tray, stall
// Its places on the screen: x0 the box's left, T the table's left, base the card's line.
function stallAt(X) {
  const b = firstBox(X.d.stall);
  if (!b) throw STOP;
  return { x0: b.x, T: b.x + 26, base: b.y + b.h - 2 };
}
// The table again, over whoever stands behind it.
function counter(X, at, state) {
  const { C, S } = X;
  const a = C.actor(S.table, "counter");
  C.place(a, at.T + a.w / 2, at.base, 1);
  C.pose(a, state, 1);
  fadeIn(a, 250);
  return a;
}
// Change what is on the table, on the card and in the picture over the stallholder.
function laid(X, c, o) {
  const state = tableState(o);
  X.C.pose(c, state, 1);
  rinSet(X.d.stall, { state });
}
const itemAt = (X, at, [gx, gy]) => [at.T + 2 * gx, at.base + 2 - X.S.table.h + 2 * gy];
async function setup(X) {
  const { C, S, D } = X, at = stallAt(X), had = X.d.stall.data.s.crate;
  const w = rinPerson(X, "seller", "seller");
  const stand = at.x0 - 8;
  const pin = had ? null : () => rinPin(X, w, S.crate, w.x + 10, w.y - 26, "crate");
  await rinIn(X, w, stand, { side: -1, pin, ...(had ? {} : { gait: ["holdA", "holdB"], end: "hold", speed: 50 }) });
  const c = counter(X, at, 0);
  if (!had) {
    await $(C.wait(500));
    rinPose(X, w, "stoop", 1);
    rinOff(w, "crate");
    rinPin(X, w, S.crate, at.x0 + 2, at.base + 2 - S.crate.h, "crate");
    await $(C.wait(600));
    rinSet(X.d.stall, { crate: true });
    rinOff(w, "crate");
  }
  await $(C.wait(300));
  c.el.parentNode.appendChild(c.el);
  await rinGo(X, w, at.T + 16, { dir: 1 });
  c.el.parentNode.appendChild(c.el);
  rinPose(X, w, "stoop", 1);
  await $(C.wait(450));
  // the cloth, out of the apron: drawn over the table with the arm that holds it, wiped to and fro in small steps
  rinPose(X, w, "wipeA", 1);
  const cl = C.actor(S.cloth, "cloth");
  const x = w.x - 2 + cl.w / 2, y = at.base - 22;
  C.place(cl, x, y, 1);
  fadeIn(cl, 300);
  await $(C.wait(300));
  for (let i = 0; i < 20; i++) {
    C.place(cl, x + [0, 3, 6, 3][i % 4], y, 1);
    rinPose(X, w, i % 4 < 2 ? "wipeA" : "wipeB", 1);
    await $(C.wait(170));
  }
  rinPose(X, w, "pocket", 1);
  await rinAll([fadeTo(X, cl, 1, 0, 250)]);
  cl.el.remove();
  await rinIdle(X, w, 700, 1);
  await rinOut(X, w);
  await gone(X, [c]);
  return !!D;
}
// A pastry in the hand of a figure in `pose` (a bite: at the mouth).
function rinSnack(X, a, pose, dx = 0, dy = -9) {
  rinPose(X, a, pose, a.d);
  return rinHand(X, a, X.S.pastry, pose, "pastry", dx, dy);
}
// The pastry held below the chin; now and then a bite.
async function rinBite(X, a) {
  rinSnack(X, a, "drink", -1, -5);
  await $(X.C.wait(420));
  rinSnack(X, a, "arm");
}
// A pastry from the stallholder's hand into the other's: out of the tray, a step to the table's clear
// end so that her whole arm shows past it, both hands on the pastry, and the other draws it in.
async function giveCrumb(X, w, to) {
  const { C, S } = X;
  rinPose(X, w, "low", -1);
  await $(C.wait(600));
  // (behind the tray only her head shows: the pastry is seen once her arm is past the table's end)
  await rinGo(X, w, w.x + 10, { dir: 1, speed: 40 });
  rinPose(X, w, "reach", 1);
  rinSnack(X, w, "reach", 3);
  await $(C.wait(600));
  if (to.kind) rinPose(X, to, "reach", -1);
  else C.pose(to, 12, -1);
  await $(C.wait(800));
  rinOff(w, "pastry");
  if (to.kind) rinSnack(X, to, "reach", 3);
  else wearFrame(to.el, S.pastryKid, 28 - S.pastryKid.w / 2, 7, "pastry"); // the same spot, both its hands round it
  await $(C.wait(600));
}
// A cup from under the table to its place (i), held low in front of her with the arm seen all the way.
async function setCup(X, w, c, at, i) {
  const { C, S } = X, sp = S.cupArm;
  const [cx, cy] = itemAt(X, at, AT_CUP[i]), mid = cx + S.cup.w / 2, stand = mid + 18;
  await rinGo(X, w, stand + 16, { speed: 40 });
  rinPose(X, w, "stoop", -1);
  await $(C.wait(300));
  rinPose(X, w, "hold", -1);
  // drawn over the table, so that neither the arm nor the cup is hidden by it; its box's left is the cup's
  const arm = C.actor(sp, "arm");
  const pos = (x, dy) => [x - 6 + sp.w / 2, cy + dy + sp.h - 2];
  C.place(arm, ...pos(w.x - 18, -2), 1);
  fadeIn(arm, 200);
  const to = pos(mid, -2);
  await rinAll([rinGo(X, w, stand, { dir: -1, gait: ["hold", "hold"], end: "hold", speed: 24 }).then(() => true), C.move(arm.el, [C.at(arm, arm.x, arm.y), C.at(arm, ...to)], (16 / 24) * 1000)]);
  C.place(arm, ...to, 1);
  await $(C.wait(350));
  await $(C.move(arm.el, [C.at(arm, ...to), C.at(arm, ...pos(mid, 0))], 300));
  C.place(arm, ...pos(mid, 0), 1);
  await $(C.wait(350));
  laid(X, c, { tray: true, jug: true, cups: i + 1 });
  arm.el.remove();
}
async function tray(X) {
  const { C, S, D } = X, at = stallAt(X);
  const done = !!X.P.trayDone;
  const w = rinPerson(X, "seller", "seller");
  const full = { tray: true, jug: true, cups: 2 };
  const c = counter(X, at, done ? tableState(full) : 0);
  const [tx, ty] = itemAt(X, at, AT_TRAY);
  c.el.parentNode.insertBefore(w.el, c.el);
  if (!done) {
    // the tray, in front of her in both hands, from the card's edge to its place
    await rinIn(X, w, tx + S.tray.w / 2, { pin: () => rinPin(X, w, S.trayHeld, w.x - S.trayHeld.w / 2, ty + 4, "tray"), gait: ["carry", "carry"], end: "carry", speed: 45 });
    await $(C.wait(300));
    rinPose(X, w, "carryLow", 1);
    rinPin(X, w, S.trayHeld, tx - 4, ty, "tray");
    await $(C.wait(700));
    diaryMark(D, "tray");
    laid(X, c, { tray: true });
    rinDrop(w, "tray");
    // the jug up from under the table by its handle, and set down
    const [jx, jy] = itemAt(X, at, AT_JUG);
    await rinGo(X, w, jx + 30, { speed: 40 });
    rinPose(X, w, "stoop", -1);
    await $(C.wait(450));
    rinPose(X, w, "lift", -1);
    for (const dy of [14, 6, -4]) { rinPin(X, w, S.jugHeldM, jx, jy + dy, "jug"); await $(C.wait(170)); }
    await $(C.wait(350));
    rinPin(X, w, S.jugHeldM, jx, jy, "jug");
    await $(C.wait(550));
    laid(X, c, { tray: true, jug: true });
    rinDrop(w, "jug");
    // then the two cups, each in her hand until it stands
    for (let i = 0; i < 2; i++) await setCup(X, w, c, at, i);
  } else await rinIn(X, w, at.T + 46);
  const gx = at.T + 46;
  await rinGo(X, w, gx, { speed: 40, end: "stand", dir: 1 });
  const k = rinChild(X);
  await rinIn(X, k, gx + 42, { gait: [1, 2], end: 0, speed: 60 });
  await $(C.wait(600));
  await giveCrumb(X, w, k);
  // both hands round it, below the chin
  C.pose(k, 5, -1);
  rinWear(k, S.pastryKid, 23 - S.pastryKid.w / 2, 14, "pastry");
  rinPose(X, w, "stand", 1);
  await $(C.wait(700));
  await rinOut(X, k, { gait: [10, 11], end: 5, speed: 45 });
  await rinIdle(X, w, 600, 1);
  await rinOut(X, w);
  await gone(X, [c]);
  return true;
}
async function stall(X) {
  const { C, S } = X, at = stallAt(X);
  const full = { tray: true, jug: true, cups: 2 };
  const short = X.d.stall.data.s.state === tableState({ tray: true, jug: true, cups: 1 }); // a cup was given away before
  const c = counter(X, at, short ? X.d.stall.data.s.state : tableState(full));
  const sx = at.T + 46;
  const w = rinPerson(X, "seller", "seller");
  c.el.parentNode.insertBefore(w.el, c.el);
  await rinIn(X, w, sx);
  if (short) await setCup(X, w, c, at, 1);
  if (short) await rinGo(X, w, sx, { speed: 40 });
  if (X.P.hot) await rinIdle(X, w, 2000, 1);
  const v = rinPerson(X, "vwoman", "buyer");
  await rinIn(X, v, sx + 46);
  await rinIdle(X, w, 500, 1);
  await giveCrumb(X, w, v);
  rinPose(X, w, "stand", 1);
  rinSnack(X, v, "arm"); // in her hand, below the chin
  await $(C.wait(600));
  await rinGo(X, w, sx, { dir: -1, speed: 40 });
  // she goes off eating, then the child comes: nobody walks in front of anybody
  await rinOut(X, v, { gait: ["armA", "armB"], end: "arm", speed: 60 });
  const k = rinChild(X);
  await rinIn(X, k, sx + 42, { gait: [1, 2], end: 0, speed: 70 });
  // the juice: she takes the jug by its handle, carries it along to the cup and tips it, beside her face
  const [jx, jy] = itemAt(X, at, AT_JUG), [cx, cy] = itemAt(X, at, AT_CUP[1]);
  const grab = jx + 30, pourAt = cx + 6 + 31, high = at.base - 54;
  await rinGo(X, w, grab, { dir: -1, speed: 50 });
  rinPose(X, w, "lift", -1);
  rinPin(X, w, S.jugHeldM, jx, jy, "jug");
  await $(C.wait(300));
  laid(X, c, { tray: true, cups: 2 });
  // the jug as a figure of its own, where it moves against her; in her hand, where it goes with her
  const jug = C.actor(S.jugHeld, "jug");
  jug.el.style.display = "none";
  const pt = (x, y) => [x + jug.w / 2, y + jug.h - 2];
  const glide = async (from, to, turn, ms) => {
    w.el.querySelectorAll('[data-look="jug"]').forEach((e) => (e.style.visibility = "hidden"));
    jug.el.style.display = "";
    C.place(jug, ...from, 1);
    await rinAll([C.move(jug.el, [C.at(jug, ...from), C.at(jug, ...to)], ms), turn ? C.move(jug.el.sq, [{ transform: `rotate(${turn[0]}deg)` }, { transform: `rotate(${turn[1]}deg)` }], ms) : true]);
    C.place(jug, ...to, 1);
    if (turn) jug.el.sq.style.transform = turn[1] ? `rotate(${turn[1]}deg)` : "";
  };
  const inHandNow = (x, y) => { jug.el.style.display = "none"; rinPin(X, w, S.jugHeldM, x, y, "jug"); };
  rinPose(X, w, "pour", -1);
  inHandNow(grab - 32, high);
  await rinGo(X, w, pourAt, { dir: -1, gait: ["pour", "pour"], end: "pour", speed: 45 });
  await glide(pt(pourAt - 32, high), pt(pourAt - 24, high + 2), [0, -40], 450);
  // the stream, from the spout into the cup
  const drip = C.actor(S.cup, "juice");
  drip.el.fr.style.visibility = "hidden";
  // (the tipped spout is 31 px left of her and 39 px up; the stream falls from it into the cup)
  const from = [pourAt - 31, at.base - 39], into = [cx + 6, cy + 3], run = from[0] - into[0], drop = into[1] - from[1];
  drip.el.fl.insertAdjacentHTML("beforeend", `<div data-rin="stream" style="position:absolute;left:0;top:0;width:3px;height:${Math.round(Math.hypot(run, drop))}px;background:#8a4a24;border:1px solid #5a2c12;border-radius:2px;transform-origin:50% 0;transform:rotate(${Math.round((Math.atan2(run, drop) * 180) / Math.PI)}deg)"></div>`);
  C.place(drip, from[0] - 2 + drip.w / 2, from[1] + drip.h - 2, 1);
  const bite = safe(() => rinBite(X, v));
  await $(C.wait(1800));
  await bite;
  drip.el.remove();
  await glide(pt(pourAt - 24, high + 2), pt(pourAt - 32, high), [-40, 0], 400);
  inHandNow(pourAt - 32, high);
  await rinGo(X, w, grab, { dir: -1, gait: ["pour", "pour"], end: "pour", speed: 45 });
  rinPose(X, w, "lift", -1);
  rinPin(X, w, S.jugHeldM, jx, jy, "jug");
  await $(C.wait(450));
  laid(X, c, full);
  rinDrop(w, "jug");
  jug.el.remove();
  // the cup: she takes it from the table and puts it into both of the child's hands
  await rinGo(X, w, cx + 24, { dir: -1, speed: 40 });
  const carry = () => { rinHand(X, w, S.cupHeld, "reach", "cup", 3, -5); };
  rinPose(X, w, "reach", -1);
  carry();
  await $(C.wait(300));
  laid(X, c, { tray: true, jug: true, cups: 1 });
  await $(C.wait(100));
  await rinGo(X, w, sx + 10, { dir: 1, gait: ["reach", "reach"], end: "reach", speed: 40 });
  C.pose(k, 12, -1);
  await $(C.wait(500));
  // into both its hands, and down to its chest
  rinOff(w, "cup");
  wearFrame(k.el, S.cupKid, 18, 8, "cup");
  await $(C.wait(700));
  C.pose(k, 5, -1);
  rinWear(k, S.cupKid, 14, 16, "cup");
  await $(C.wait(900));
  rinPose(X, w, "stand", 1);
  await rinOut(X, k, { gait: [10, 11], end: 5, speed: 45 });
  await rinGo(X, w, sx, { dir: -1, speed: 40 });
  await rinIdle(X, w, 700, 1);
  await rinOut(X, w);
  await gone(X, [c]);
  return true;
}

// ---- the pennant
async function pennant(X) {
  const { C, S, D, P, run } = X, d = X.d.pole, b = firstBox(d);
  if (!b) throw STOP;
  const px0 = b.x + 8, H = d.data.H, base = b.y + b.h - 2, top = base - H;
  const right = !X.card || px0 + 100 <= X.card.r;
  const side = right ? 1 : -1;
  const spot = right ? [px0 + 32, px0 + 54, px0 + 84] : [px0 - 36, px0 - 58, px0 - 88];
  const m = rinPerson(X, "vman", "puller"), w = rinPerson(X, "vwoman", "bystander"), k = rinChild(X), dr = rinPerson(X, "drummer", DRUMMER.name);
  const mx = px0 - 6;
  const way = entries(X, side, spot);
  const others = rinAll([
    rinIn(X, w, way[0].to, { side, ...way[0] }).then(() => true),
    rinIn(X, k, way[1].to, { side, ...way[1], gait: [1, 2], end: 0 }).then(() => true),
    rinIn(X, dr, way[2].to, { side, ...way[2], gait: [2, 3], end: 4 }).then(() => true),
  ]);
  await rinIn(X, m, mx, { side: -side, pin: () => rinPin(X, m, S.folded, m.x + (side > 0 ? 3 : -3 - S.folded.w), m.y - 27, "bundle"), gait: ["armA", "armB"], end: "arm", speed: 60 });
  await others;
  C.pose(k, 0, -side); C.pose(dr, 4, -side);
  await $(C.wait(900));
  // he ties it on
  rinPose(X, m, "pullB", 1);
  const bundle = C.actor(S.bundle, "pennant");
  const low = base - 22;
  C.place(bundle, px0 + 3 + bundle.w / 2, low, 1); fadeIn(bundle, 250);
  rinOff(m, "bundle");
  for (let i = 0; i < 4; i++) { rinPose(X, m, i % 2 ? "pullB" : "hold", 1); await $(C.wait(380)); }
  // hand over hand
  diaryMark(D, "pennant");
  const goal = top + bundle.h, N = 12;
  for (let i = 1; i <= N; i++) {
    rinPose(X, m, i % 2 ? "pullA" : "pullB", 1);
    const ny = low + ((goal - low) * i) / N;
    await $(C.move(bundle.el, [C.at(bundle, bundle.x, bundle.y), C.at(bundle, bundle.x, ny)], 420));
    C.place(bundle, bundle.x, ny, 1);
    await $(C.wait(90));
  }
  // it opens
  const sp = S[P.pennant], open = C.actor(sp, "pennant-open");
  C.place(open, px0 + 4 + sp.w / 2, top + 1 + sp.h - 2, 1); fadeIn(open, 500);
  await rinAll([fadeTo(X, bundle, 1, 0, 500), C.wait(500)]);
  rinSet(d, { flies: true });
  open.el.remove();
  bundle.el.remove();
  rinPose(X, m, "stand", 1);
  // the drum, and they clap
  const M = rinMusic(X, [dr]);
  for (let i = 0; i < 12; i++) {
    C.pose(dr, i % 2, -side);
    rinPose(X, w, i % 2 ? "clapB" : "clapA", -side); C.pose(k, 3 + (i % 2), -side);
    rinPose(X, m, i > 3 ? (i % 2 ? "clapB" : "clapA") : "stand", 1);
    await $(C.wait(280));
  }
  M.on = false;
  await M.done;
  await rinAll([
    rinOut(X, m, { side: -side }).then(() => true),
    rinOut(X, w, { side }).then(() => true),
    rinOut(X, k, { side, gait: [1, 2], end: 0 }).then(() => true),
    rinOut(X, dr, { side, gait: [2, 3], end: 4 }).then(() => true),
  ]);
  return !!run;
}

// ---- the stage
async function stage(X) {
  const { C, P } = X, d = X.d.stage, b = firstBox(d);
  if (!b) throw STOP;
  const base = b.y + b.h - 2, x0 = b.x;
  const at = stagePlaces(x0, P.couples);
  // the players are on the boards from the start, and fade in as the stage does
  const players = P.players.map((kind, i) => {
    const a = rinPerson(X, kind, kind);
    C.place(a, at.players[i], base - 12, 1);
    fadeIn(a, 500);
    return a;
  });
  const M = rinMusic(X, players);
  // two couples (one in a storm), facing each other; the child beyond them
  const kinds = P.couples === 2 ? ["d0", "d1", "d2", "d3"] : ["d0", "d1"];
  const pairs = kinds.map((kind, i) => ({ a: rinPerson(X, kind, "dancer", { shades: P.hot && (kind === "d1" || kind === "d2") }), dir: i % 2 ? -1 : 1 }));
  const k = rinChild(X);
  const way = entries(X, 1, [...at.dancers, at.child]);
  pairs.forEach((q, i) => (q.x = way[i].to));
  const kidX = way[pairs.length].to;
  await rinAll([
    ...pairs.map((q, i) => rinIn(X, q.a, q.x, way[i]).then(() => true)),
    rinIn(X, k, kidX, { ...way[pairs.length], gait: [1, 2], end: 0 }).then(() => true),
  ]);
  const dance = async (beats) => {
    for (let i = 0; i < beats; i++) {
      players.forEach((a) => C.pose(a, i % 2, 1));
      const shift = [0, 6, 0, -6][i % 4];
      const moves = pairs.map((q) => {
        rinPose(X, q.a, i % 2 ? "stepB" : "stepA", q.dir);
        const from = q.a.x, to = q.x + shift;
        q.a.x = to;
        return C.move(q.a.el, [C.at(q.a, from, X.y), C.at(q.a, to, X.y)], 420).then((ok) => { if (ok) C.place(q.a, to, X.y, q.dir); return ok; });
      });
      const hop = i % 2 === 0;
      C.pose(k, hop ? 5 : 0, -1);
      moves.push(C.move(k.el, [C.at(k, kidX, X.y), C.at(k, kidX, X.y - (hop ? 9 : 0)), C.at(k, kidX, X.y)], 420));
      await rinAll(moves);
    }
  };
  await dance(28);
  // they clap towards the boards
  for (let i = 0; i < 10; i++) {
    players.forEach((a) => C.pose(a, i % 2, 1));
    pairs.forEach((q) => rinPose(X, q.a, i % 2 ? "clapB" : "clapA", -1));
    C.pose(k, 3 + (i % 2), -1);
    await $(C.wait(280));
  }
  M.on = false;
  await M.done;
  const going = (a, o) => rinOut(X, a, { speed: 90, ...o }).then(() => true);
  await rinAll([
    gone(X, players, 500).then(() => true),
    C.wait(700).then((ok) => ok && rinAll(pairs.map((q) => going(q.a, {}))).then(() => true)),
    going(k, { gait: [1, 2], end: 0 }),
  ]);
  return true;
}

// ---- the parade
const BEAT = 340;
async function parade(X) {
  const { C, P, run } = X;
  const { lo, hi } = X;
  const line = paradeLine(X.card ? X.card.width : Math.max(390, innerWidth));
  // the second row first, so that the first is drawn over it
  const M = [...line].sort((a, b) => b.lift - a.lift).map((m) => {
    const a = rinPerson(X, m.k, m.row ? "dancer" : m.k, { shades: P.hot && (m.k === "d1" || m.k === "d4") });
    a.el.dataset.row = m.row;
    // (in the storm's quicker parade the two rows take turns, so that each comes on a body behind the last)
    const back = P.storm && m.row ? 74 + 76 * (Number(m.k[1]) % 3) + (m.row === 2 ? 38 : 0) : m.back;
    return { ...m, back, a, seen: false, left: false };
  });
  const back = Math.max(...M.map((m) => m.back)), rows = M.filter((m) => m.row);
  const mid = (Math.min(...rows.map((m) => m.back)) + Math.max(...rows.map((m) => m.back))) / 2;
  const P1 = hi + back + 4, stopAt = Math.min(Math.round((lo + hi) / 2 + mid), Math.round(hi) - 20);
  // two steps on, one back: a beat's step is tied to the way to go, so a long street takes no longer
  const triples = Math.round(Math.min(30, Math.max(18, (P1 - lo - 14) / 24)) * (P.storm ? 0.66 : 1));
  const step = (P1 - lo - 14) / triples, P0 = lo + (P.storm ? step + 2 : 14);
  let pos = P0;
  M.forEach((m) => { C.place(m.a, pos - m.back, X.y - m.lift, 1); m.a.el.style.opacity = "0"; });
  const show = () => M.forEach((m) => {
    const x = pos - m.back;
    if (!m.seen && !m.left && x >= lo + (P.storm ? step : 0) && x < hi) { m.seen = m.a.seen = true; run.fx(m.a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: FADE, fill: "forwards" }); }
  });
  // where a member walks to in this beat: one who reaches the end stops there, fading as they walk
  const bound = (m, to) => {
    const x = to - m.back;
    if (m.seen && x >= hi) { m.seen = m.a.seen = false; m.left = true; run.fx(m.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: BEAT, fill: "forwards" }); }
    return m.left ? hi : m.seen ? Math.max(lo, x) : x;
  };
  M.forEach((m) => { m.a.seen = false; });
  show();
  const players = M.filter((m) => !m.row).map((m) => m.a);
  const music = rinMusic(X, players);
  const pose = (m, i, name) => (m.row ? rinPose(X, m.a, name, 1) : C.pose(m.a, 2 + (i % 2), 1));
  let stopped = false;
  for (let i = 0; pos < P1 - 0.5; i++) {
    let d = i % 3 === 2 ? -step : step;
    if (!stopped && d > 0 && pos + d >= stopAt) d = stopAt - pos;
    const to = pos + d;
    await rinAll(M.map((m) => {
      pose(m, i, i % 2 ? "stepB" : "stepA");
      const x = bound(m, to);
      return C.move(m.a.el, [C.at(m.a, m.a.x, m.a.y), C.at(m.a, x, m.a.y)], BEAT).then((ok) => { if (ok) C.place(m.a, x, m.a.y, 1); return ok; });
    }));
    pos = to;
    show();
    if (!stopped && pos >= stopAt - 0.5) {
      stopped = true;
      // once round on the spot, then two claps
      const dancers = M.filter((m) => m.row);
      for (const [name, dir] of [["front", 1], ["stand", -1], ["back", 1], ["stand", 1]]) {
        dancers.forEach((m) => rinPose(X, m.a, name, dir));
        players.forEach((a) => C.pose(a, (a.n = (a.n || 0) + 1) % 2, 1));
        await $(C.wait(420));
      }
      for (let c = 0; c < 4; c++) {
        dancers.forEach((m) => rinPose(X, m.a, c % 2 ? "clapFA" : "clapFB", 1));
        await $(C.wait(c % 2 ? 750 : 450));
        players.forEach((a) => C.pose(a, c % 2, 1));
      }
      i = -1;
    }
  }
  music.on = false;
  await music.done;
  return true;
}
// No card: in the small hours and at dawn the woman walks by with a crate.
async function crateWalk(X) {
  const { C, S } = X;
  const w = rinPerson(X, "seller", "seller");
  X.lo += 10 + S.crate.w; // the crate, ahead of her, stays on the screen too
  C.place(w, X.hi, X.y, -1);
  rinPin(X, w, S.crate, w.x - 10 - S.crate.w, w.y - 26, "crate");
  fadeIn(w, FADE);
  await rinOut(X, w, { side: -1, gait: ["holdA", "holdB"], end: "hold", speed: Math.max(40, (X.hi - X.lo) / 18) });
  return true;
}

// ---- one sequence
async function play(run, ctx) {
  if (!(await run.settle(800))) return;
  const S = rinSprites(), D = diaryOf(run, "rinDate", {}), P = cellPlan(ctx, D.st);
  P.trayDone = !!D.st.tray;
  const things = rinScenery(run, P);
  const cards = DECOR.forPass(run.owner).filter((c) => c.top < innerHeight - 20);
  const wide = (w) => byTop(cards, (c) => c.width >= w && c.room >= 64);
  const used = run.rin.el;
  // the parade takes a card of its own where there is one
  // (of those, the one the line covers least above, the higher one when alike)
  const clear = (list) => list.map((c) => ({ c, n: quietX(c, c.l + 2, c.width - 4, 56, c.l + 2, c.l + 2).cost })).reduce((best, x) => (!best || x.n < best.n - 0.5 ? x : best), null)?.c;
  const pick = (list) => clear(list.filter((c) => c.el !== used.stage && c.el !== used.stall && c.el !== used.pole)) || list.find((c) => c.el === used.pole) || list[0];
  let scene = P.scene;
  const need = { setup: "stall", tray: "stall", stall: "stall", pennant: "pole", stage: "stage" }[scene];
  if (need && !things[need]) scene = P.cell < 2 ? "crate" : "parade";
  let card = null;
  if (scene === "parade") card = pick(wide(260)) || pick(wide(200)) || null;
  else if (need && scene === P.scene) card = cards.find((c) => c.el === used[need]) || null;
  if (need && scene === P.scene && !card) scene = P.cell < 2 ? "crate" : "parade";
  const L = card ? cardLeg(card, 1, 14) : edgeLeg(1, 40);
  const played = await castPass(run, { legs: card ? [L] : null, speed: 46, cycle: 460 }, async (C) => {
    const y = card ? card.top - (card.cap ? 2 : 0) : L.y;
    const X = { run, ctx, C, P, D, S, d: things, card, y, look: LOOKS.of(ctx), ...span(card) };
    // (the stage's players come with the stage; the others once their thing stands)
    if (need && scene === P.scene && !(await C.wait(scene === "stage" ? 60 : 550))) return false;
    if (scene === "parade") await parade(X);
    else if (scene === "crate") await crateWalk(X);
    else await { setup, tray, stall, pennant, stage }[scene](X);
    return true;
  });
  // the turns: counted once a sequence has played
  if (played !== false && !run.dead && !(P.cell === 2 && P.scene === "pennant")) diaryMark(D, `n${P.cell}`, (D.st[`n${P.cell}`] || 0) + 1);
}

defineSeason({
  id: "dia-di-rincon-nl",
  name: "Dia di Rincon",
  aka: ["Rincon Day"],
  since: "0.3.4",
  version: 2,
  cultures: ["netherlands"],
  region: "Bonaire",
  date: DATE.fixed(4, 30),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: RIN_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the drummer", select: '[data-sf-actor="drummer"]' },
    decor: { name: "the small stage", id: "rin-stage", min: 1 },
  },
  internals: { ART: RIN_ART, RIN_PAL, POSE: RIN_POSE, PEOPLE: RIN_PEOPLE, BAND, SCENES, TABLE: RIN_TABLE, sceneOf, cellPlan, paradeLine, span, entries, stagePlaces },
});
} // end of the show's own code
}
