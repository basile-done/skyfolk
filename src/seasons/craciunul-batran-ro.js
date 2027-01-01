// craciunul-batran-ro: Crăciun pe rit vechi (6 and 7 January: the Ukrainian villages' Christmas by the old calendar, children carolling at gates on the eve and given apples, bread and nuts)
//
// A community's own feast, drawn plainly: winter coats, a cloth bag and
// nothing else carried; no star, no folk dress, no church. The dishes of the
// eve's table are plain bowls, none named, and no meat is on it. Scenes by
// part and time of day (sceneOf; the unit tests pin them):
//          small  dawn  morning  afternoon    dusk          night
//   eve    home   home  lay      lay          carol         carol, supper
//   day    home   home  feast    feast, visit elders-carol  elders-carol, home
// With no card for a scene a walk along the bottom of the screen takes its
// turn. The date's record keeps the turn of two scenes, how often the table
// was laid and how often the children have carolled.

// ---- art: the palette and the people
const CB_PAL = {
  ...PAL,
  m: "#8a4a40", // a mouth
  e: "#6a4a3a", // a shut eye
  R: "#c02c28", r: "#f07a62", // an apple, its shine
  B: "#c8893f", b: "#8e5a26", q: "#e8bc72", // bread
  t: "#7a4a24", u: "#a8743c", // nuts
  L: "#c9b48a", l: "#94805a", J: "#5a4a30", // the cloth bag
  W: "#f6f3ea", H: "#c9c3b2", // the white cloth
  Y: "#a6a655", y: "#6f7636", // hay, dull green-yellow
  T: "#8a5a34", F: "#5c3c22", // wood
  n: "#eef4fb", z: "#aebbd0", // snow, its edge
  S: "#d9dde2", Z: "#6f7780", // metal
  Q: "#d8cdb6", G: "#a8987a", // a scarf and its shade
  D: "#8a9a5a", a: "#b8d4e8", // a green bowl, glass
};
const OUT = { N: "#3a281c", P: "#6b5a70", U: "#3c3a44", A: "#2a1e16", C: "#55606e", c: "#3f4854", K: "#6a4a36", M: "#6a4030", Q: "#d8cdb6", G: "#a8987a" };
const COL = (o) => ({ ...CB_PAL, ...OUT, ...o });
// kid: [head, body, legs] rows; h: where the hands meet a gift (art px above the ground)
const WHO = {
  eldest: { pal: COL({ N: "#4a2e18", C: "#3f6b4a", c: "#2c4e36", K: "#6e4a30", Q: "#e4d8bc", G: "#b4a482", M: "#7a3a30" }), size: [6, 6, 5], h: 9 },
  middle: { pal: COL({ N: "#7a4a20", C: "#a4502e", c: "#7c381e", K: "#55555e", Q: "#5f8a5a", G: "#42663e", M: "#3f5a3a" }), size: [6, 5, 4], h: 7, dress: 1 },
  small: { pal: COL({ N: "#2e1e12", C: "#7a4a78", c: "#5a3258", K: "#b03a32", Q: "#d89a4a", G: "#a87030", M: "#c08a50" }), size: [6, 4, 3], h: 5 },
  woman: { pal: COL({ N: "#5a4030", C: "#9a5c6a", c: "#74404e", P: "#9a5c6a", U: "#4a3a4c", Q: "#d4cabc", G: "#a89c90" }), size: [7, 8, 7], dress: 1, shawl: 1 },
  oldman: { pal: COL({ N: "#b8b4ac", C: "#474a52", c: "#32353c", K: "#3a2a1e", U: "#2e2c30", Q: "#8a8478", G: "#66604e" }), size: [7, 8, 7], fur: 1, beard: 1 },
  man1: { pal: COL({ N: "#3a2618", C: "#6a4a34", c: "#4c3424", K: "#3c3c44", Q: "#9a3e36", G: "#702a24" }), size: [7, 8, 7] },
  man2: { pal: COL({ N: "#241a14", C: "#3e5a56", c: "#2c423e", K: "#5a3e2a", Q: "#d8cdb6", G: "#a8987a" }), size: [7, 8, 7] },
  lady: { pal: COL({ N: "#4a2a1a", C: "#7c3a46", c: "#5a2832", K: "#4a4a54", U: "#3a3a44", Q: "#c8bca4", G: "#98886c" }), size: [7, 8, 7], dress: 1 },
  gran: { pal: COL({ N: "#a8a4a0", C: "#5a4660", c: "#403044", P: "#5a4660", p: "#403044", U: "#382c3c", Q: "#8a5a60", G: "#663e44" }), size: [7, 8, 7], dress: 1, scarf: 1 },
  pa: { pal: COL({ N: "#2e2018", C: "#4a5a3c", c: "#34422a", P: "#4a5a3c", p: "#34422a", K: "#4a3a30" }), size: [7, 8, 7] },
  ma: { pal: COL({ N: "#5a3418", C: "#9a4a42", c: "#74322c", P: "#9a4a42", p: "#74322c", U: "#4a3a3a", Q: "#d8cdb6" }), size: [7, 8, 7], dress: 1, long: 1 },
  child: { pal: COL({ N: "#6a4420", C: "#c8bca0", c: "#9c8e70", P: "#c8bca0", p: "#9c8e70", U: "#7a5a44", K: "#7a4a78" }), size: [6, 6, 5], h: 8, dress: 1 },
};
const GW = 32, CX = 15, TOP = 5;
const highOf = (who) => TOP + WHO[who].size.reduce((a, b) => a + b, 0);
const isKid = (who) => WHO[who].size[1] < 7;

// ---- art: things in a hand. (X, U): the front column and the height above the ground.
const put = (rows, fx, up) => (g, X, Y) => rows.forEach((row, j) => [...row].forEach((c, i) => { if (c !== ".") px(g, X(fx + i), Y(up + rows.length - 1 - j), c); }));
const APPLE = [".F.", "RrR", "RRR", ".R."];
const LOAF = [".bqb.", "bqqqb", "bBBBb", ".bbb."];
const NUTS = ["tut", "utu"];
const apple = (up, fx = 5) => put(APPLE, fx, up);
const loaf = (up, fx = 4) => put(LOAF, fx, up);
const nuts = (up, fx = 5) => put(NUTS, fx, up);
const stream = (g, X, Y) => { for (const [x, u, c] of [[5, 12, "t"], [7, 11, "u"], [5, 10, "u"], [6, 9, "t"], [7, 13, "u"]]) { px(g, X(x), Y(u), c); px(g, X(x + 1), Y(u), c === "t" ? "u" : "t"); } };
// four plain dishes, flat bowls and plates with food heaped in them, from the side:
// the same picture in a hand and on the table
const DISHES = [[".uu.", "HHHH"], [".qt.", "qqqt", "bbbb"], [".uq.", "DDDD"], [".DD.", "uDuD", "HHHH"]];
const dish = (up, k, fx = 4) => put(DISHES[k % 4], fx, up);
const spoon = (up, fx) => put(["SS.", "..Z"], fx, up);
const hay = (up, fx) => put(["Y.y.Y", ".YyY.", "y.y.y"], fx, up);
const knife = (up, fx) => put(["FFSSSS", "....ZZ"], fx, up);
const PLATE = ["WWWWWWWW", ".ZZZZZZ."], SLICE = ["..tuut..", "WWWWWWWW", ".ZZZZZZ."];
const plate = (up, fx = 3) => put(PLATE, fx, up);
const slice = (up, fx = 3) => put(SLICE, fx, up);
const CAPS = { fur: ["..KKK..", ".KKKKK.", "KKKKKKK", "KKKKKKK"], wool: [".KKKKK.", "KKKKKKK"] };
const capAt = (kind, up, fx) => put(kind === "fur" ? ["..kkk..", ".kKKKk.", "kKKKKKk", "kkkkkkk"] : CAPS[kind], fx, up);
const basket = (g, X, Y, up, fx) => {
  put([".TTTTT.", "T.....T"], fx, up + 3)(g, X, Y);
  put([".Rr.qB.", "TRRtBBT"], fx, up + 1)(g, X, Y);
  put(["FTFTFTF", ".TFTFT."], fx, up - 1)(g, X, Y);
};
// The bag: on the back (a strap over the shoulder), or held open in front.
function bagBack(g, X, Y, lvl, sh) {
  const w = 4 + lvl, h = 5 + lvl, [P, H] = pen(g), x = X(-4) - w + 1, y = Y(sh - 1);
  for (let r = 0; r < h; r++) H(x + (r === 0 || r === h - 1 ? 1 : 0), x + w - (r === 0 ? 2 : r === h - 1 ? 2 : 1), y + r, r === h - 1 ? "l" : "L");
  H(x + 2, x + w - 3, y - 1, "J"); H(x + 1, x + w - 2, y - 2, "L"); P(x + 1, y - 2, "l");
  P(x, y + h - 2, "l"); P(x + 1, y + 2, "l"); V_(g, x + Math.floor(w / 2), y + 2, y + h - 2, "l");
  line(g, x + w - 2, y - 1, X(0), Y(sh + 1), "l");
}
function V_(g, x, y0, y1, c) { for (let y = y0; y <= y1; y++) px(g, x, y, c); }
function bagFront(g, X, Y, lvl) {
  const h = 5 + Math.min(2, lvl), w = 5 + Math.min(2, lvl), [, H] = pen(g), x = X(4), y = Y(8);
  H(x, x + w - 1, y, "J"); H(x, x + w - 1, y + 1, "J");
  for (let r = 2; r < h; r++) H(x + (r === h - 1 ? 1 : 0), x + w - (r === h - 1 ? 2 : 1), y + r, r === h - 1 ? "l" : "L");
  px(g, x, y - 1, "L"); px(g, x + w - 1, y - 1, "L"); px(g, x + 1, y + 3, "l");
}

// ---- art: one figure
// o: legs [a, b], lean, drop (bent), open (1 singing, 2 wide), shut, up (the
// face lifted), hn / hf [fx, up] (the near and far hand), item, under (drawn
// before the near arm), bag ("front"), basket, cap ("hand" | "none"), fold,
// kidOn (a child asleep on the shoulder), lift (a foot off the ground).
function head(g, w, o, x, y, wear, kid) {
  const [P, H, V] = pen(g), hood = wear === "h", bare = o.cap === "none" || o.cap === "hand";
  const shawlUp = w.shawl && hood;
  H(x + 1, x + 5, y, "N"); H(x, x + 6, y + 1, "N"); V(x, y + 2, y + 4, "N");
  for (let r = 2; r <= 5; r++) H(x + 1, x + (r === 5 ? 5 : 6), y + r, "s");
  P(x + 1, y + 2, "N");
  if (w.long || w.dress) { V(x, y + 2, y + 6, "N"); V(x + 1, y + 2, y + 4, "N"); }
  const e = 3;
  if (o.shut) { H(x + 2, x + 3, y + e, "e"); H(x + 5, x + 6, y + e, "e"); } else { P(x + 3, y + e, "k"); P(x + 5, y + e, "k"); }
  if (o.open === 2) { H(x + 3, x + 4, y + 4, "m"); H(x + 3, x + 4, y + 5, "m"); }
  else if (o.open) { P(x + 4, y + 4, "m"); P(x + 4, y + 5, "m"); }
  else if (o.smile) { H(x + 3, x + 4, y + 5, "m"); P(x + 5, y + 4, "m"); P(x + 2, y + 4, "m"); }
  else P(x + 4, y + 4, "m");
  if (w.beard && !o.open) { H(x + 2, x + 5, y + 6, "n"); P(x + 2, y + 5, "n"); P(x + 3, y + 5, "n"); }
  else if (w.beard) H(x + 2, x + 5, y + 6, "n");
  const snow = wear === "s";
  if (w.scarf) { H(x + 1, x + 5, y, "Q"); H(x, x + 6, y + 1, "Q"); V(x, y + 2, y + 6, "Q"); V(x + 1, y + 2, y + 6, "G"); P(x + 2, y + 2, "Q"); P(x + 2, y + 6, "Q"); }
  else if (shawlUp) { H(x + 1, x + 5, y - 1, "Q"); H(x, x + 6, y, "Q"); H(x - 1, x + 7, y + 1, "Q"); V(x - 1, y + 2, y + 7, "Q"); V(x, y + 2, y + 7, "G"); P(x + 1, y + 6, "Q"); }
  else if (hood && !w.fur) { H(x + 1, x + 4, y - 1, "C"); H(x, x + 6, y, "C"); H(x - 1, x + 1, y + 1, "C"); H(x + 2, x + 7, y, "c"); V(x - 1, y + 1, y + 5, "C"); V(x, y + 2, y + 5, "C"); V(x + 1, y + 3, y + 5, "c"); H(x + 2, x + 5, y + 1, "N"); }
  else if (w.fur) {
    if (!bare) CAPS.fur.forEach((row, j) => [...row].forEach((c, i) => { if (c !== ".") P(x + i, y - 2 + j, c); }));
  } else if (!bare && wear !== "o" && wear !== "i") {
    H(x + 1, x + 5, y - 1, "K"); H(x, x + 6, y, "K"); H(x, x + 6, y + 1, "K"); P(x + 3, y - 2, "K");
    if (kid) H(x, x + 6, y + 1, "Q");
  }
}
function figure(who, o, wear, lvl = 0) {
  const w = WHO[who], [hh, th, lh] = w.size, kid = isKid(who), Hh = highOf(who), g = grid(GW, Hh);
  const X = (fx) => CX + fx, Y = (up) => Hh - 1 - up, [P, H, V] = pen(g);
  const drop = o.drop || 0, lean = o.lean || 0, sh = lh + th - 2 - drop;
  const coat = wear !== "i", open = wear === "m" || wear === "o", body = coat ? "C" : "P", shade = coat ? "c" : "p";
  const bx = X(kid ? -3 : -4), bw = kid ? 6 : 8, hip = Hh - lh, ty = TOP + hh + drop;
  const glove = (wear === "c" || wear === "s" || wear === "h") && coat && !o.bare ? "M" : "s";
  const sx = CX + Math.round(lean * 0.7);
  const limb = (to, ch, back) => {
    const x0 = back ? sx - 1 : sx + 1, y0 = ty + 1, x1 = X(to[0]), y1 = Y(to[1]);
    const mx = Math.round((x0 + x1) / 2) - (Math.abs(x1 - x0) < 4 ? 1 : 0), my = Math.round((y0 + y1) / 2) + 1;
    for (const [a, b, c, d] of [[x0, y0, mx, my], [mx, my, x1, y1]]) { line(g, a, b, c, d, ch); line(g, a, b + 1, c, d + 1, ch); }
    H(x1, x1 + 1, y1, glove); H(x1, x1 + 1, y1 + 1, glove);
  };
  if (o.bag !== "front" && who === "eldest" && wear !== "h" && lvl >= 0) bagBack(g, X, Y, lvl, sh);
  if (o.hf && !o.both) limb(o.hf, shade, true);
  // legs, then the skirt or the coat's hem
  const [a, b] = o.legs || [0, 0];
  for (let i = 0; i < lh; i++) {
    const k = lh > 1 ? i / (lh - 1) : 1, A = Math.round(a * k), B = Math.round(b * k), foot = i === lh - 1, ch = foot ? "A" : w.dress ? "A" : "U";
    // stamping: one foot drawn well up, knee forward, then the other
    const up = lh - 2; // the row the raised foot is on
    if (o.lift !== 1) H(bx + 1 + A, bx + 2 + A + (foot ? 1 : 0), hip + i, ch);
    else if (i < up) H(bx - 1, bx + 2, hip + i, i === up - 1 ? "A" : "U");
    if (o.lift !== 2) H(bx + bw - 3 + B, bx + bw - 2 + B + (foot ? 1 : 0), hip + i, ch);
    else if (i < up) H(bx + bw - 3, bx + bw, hip + i, i === up - 1 ? "A" : "U");
  }
  if (w.dress) { const n = Math.max(1, lh - 3); for (let i = 0; i < n; i++) { const f = i >= n / 2 ? 1 : 0; H(bx - f, bx + bw - 1 + f, hip + i, coat ? "c" : "U"); } }
  else if (coat) H(bx, bx + bw - 1, hip, body);
  for (let y = ty; y < hip; y++) {
    const s = Math.round((lean * (hip - y)) / Math.max(1, hip - ty));
    H(bx + s, bx + bw - 1 + s, y, body); P(bx + s, y, shade); P(bx + 1 + s, y, shade);
    if (open) { P(bx + bw - 3 + s, y, "Q"); P(bx + bw - 2 + s, y, "Q"); }
  }
  if (wear === "h" && who === "eldest" && o.bag !== "front" && lvl >= 0) { // the bag under the coat: a bulge, a corner of it showing
    const y = Y(sh - 1), n = 6 + Math.min(2, lvl); for (let r = 0; r < n; r++) H(bx - (r === 0 || r === n - 1 ? 2 : 3 + (lvl > 1 ? 1 : 0)), bx, y + r, r === n - 1 ? "c" : "C");
    H(bx - 3, bx, y + n, "L"); H(bx - 2, bx, y + n + 1, "l");
  }
  head(g, w, o, X(-3) + lean, TOP + drop, wear, kid);
  // scarf or shawl
  if (coat && (wear === "c" || wear === "s")) {
    const y = ty;
    if (w.shawl) { H(bx - 1 + lean, bx + bw + lean, y, "Q"); H(bx - 1 + lean, bx + bw + lean, y + 1, "Q"); H(bx + lean, bx + bw - 1 + lean, y + 2, "G"); H(bx + 2 + lean, bx + bw - 3 + lean, y + 3, "Q"); }
    else if (!w.beard) { H(bx + 1 + lean, bx + bw - 1 + lean, y, "Q"); P(bx + bw - 2 + lean, y + 1, "Q"); P(bx + bw - 2 + lean, y + 2, "G"); }
  } else if (w.shawl && coat) { H(bx - 1 + lean, bx + bw + lean, ty + 1, "Q"); H(bx + lean, bx + bw - 1 + lean, ty + 2, "G"); }
  // snow lies on the outer shoulders only, well under the chin
  if (wear === "s") for (const x of [bx - 1, bx + bw - 1]) { H(x + lean, x + 1 + lean, ty + 1, "n"); H(x + lean, x + 1 + lean, ty + 2, "z"); }
  if (o.basket) { // on the arm: a sleeve down to its handle
    const [fx, up] = o.basket;
    line(g, sx - 1, ty + 1, X(fx + 3), Y(up + 4), shade); line(g, sx, ty + 1, X(fx + 4), Y(up + 4), shade);
    basket(g, X, Y, up, fx);
  }
  if (o.bag === "front" && wear === "h") { // in the rain: the coat held open, the bag's mouth inside it
    const x = X(3), y = Y(9); for (let r = 0; r < 6; r++) H(x, x + 5 - (r > 3 ? r - 3 : 0), y + r, r === 0 ? "J" : r === 1 ? "L" : "C"); H(x + 1, x + 4, y + 2, "c");
  } else if (o.bag === "front") bagFront(g, X, Y, lvl);
  if (o.under) o.under(g, X, Y);
  if (o.hf && o.both) limb(o.hf, shade, true);
  if (o.hn) limb(o.hn, body === "C" ? "c" : "p", false);
  else { const x = bx + (kid ? 1 : 2) + lean, y = ty + 1; for (let r = 0; r < Math.max(3, th - 2); r++) H(x, x + 1, y + r, shade); if (!open) H(x, x + 1, y + Math.max(3, th - 2), glove); }
  if (o.clasp) { H(X(3), X(6), Y(13), "s"); H(X(3), X(6), Y(12), "s"); P(X(3), Y(12), "e"); P(X(5), Y(12), "e"); H(X(3), X(6), Y(11), "s"); }
  if (o.rubHands) { // the child's two mittens held between the host's hands, which slide to and fro
    const d = o.rubHands === 1 ? 0 : 3;
    for (const u of [5, 6, 7]) H(X(5), X(8), Y(u), "u");
    V_(g, X(6), Y(7), Y(5), "t");
    for (const [x, u] of [[3 + d, 8], [6 - d, 3]]) { H(X(x), X(x + 3), Y(u + 1), "s"); H(X(x), X(x + 3), Y(u), "s"); }
  }
  if (o.item) o.item(g, X, Y);
  if (o.kidOn) { // a small child asleep on the shoulder, in the father's arm
    const x = X(-9), y = TOP + 1;
    for (let r = 7; r < 13; r++) H(x + 2, x + 6, y + r, "R");
    for (let r = 13; r < 15; r++) { H(x + 3, x + 4, y + r, "U"); } H(x + 3, x + 5, y + 15, "A");
    H(x + 2, x + 6, y + 1, "B"); H(x + 1, x + 7, y + 2, "B"); for (let r = 3; r <= 6; r++) H(x + 2, x + 6, y + r, "s"); V(x + 1, y + 3, y + 5, "B");
    H(x + 2, x + 3, y + 4, "e"); H(x + 5, x + 6, y + 4, "e");
    line(g, sx, ty + 5, x + 4, y + 11, "c"); H(x + 3, x + 4, y + 11, "s"); H(x + 3, x + 4, y + 12, "s");
  }
  return out(g);
}

// ---- art: the poses. Each is (w) => o, w the person.
const W4 = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const walk = (o) => W4.map((legs) => (w) => ({ ...o(w), legs }));
const hands = (fx, up, o = {}) => ({ hn: [fx, up], hf: [fx, up + 2], both: 1, ...o });
// the hands under a gift that lies between two figures 13 art px apart
const under = (up, item, o = {}) => hands(5, up - 1, { item, ...o });
const sh = (w) => w.size[1] + w.size[2] - 2;
const low = (w) => Math.max(3, sh(w) - 5);
const OUTDOOR = {
  stand: () => ({}),
  walk: walk(() => ({})),
  // singing, the hands at the sides
  sing: () => ({ open: 1, up: 1 }), sing2: () => ({ open: 2, up: 1 }), sing0: () => ({ up: 1 }),
  stamp: () => ({ lift: 1 }), stamp2: () => ({ lift: 2 }),
  bow: () => ({ lean: 3, drop: 2, shut: 1 }),
  // a child: hands out, then each thing in them
  ready: (w) => under(w.h || 9, null),
  apple: (w) => under(w.h || 9, apple(w.h || 9)),
  loafIn: (w) => under(w.h || 9, loaf(w.h || 9)),
  cup: () => ({ hn: [6, 8], hf: [4, 8], both: 1 }),
  cupSome: () => ({ hn: [6, 8], hf: [4, 8], both: 1, item: nuts(9) }),
  cupNuts: () => ({ hn: [6, 8], hf: [4, 8], both: 1, item: put([".tut.", "tutut", "ututu"], 4, 9) }),
  // over the bag that the eldest holds open (the thing sinks behind it)
  dropApple: () => under(9, apple(9)), dropApple2: () => under(7, apple(7)),
  dropLoaf: () => under(9, loaf(9)), dropLoaf2: () => under(7, loaf(7)),
  drop0: () => under(9, null),
  // the eldest: the bag held open in front, and its own nuts into it
  bag: () => ({ bag: "front", hn: [3, 7], hf: [7, 8], both: 1 }),
  bagNuts: () => ({ bag: "front", hn: [5, 10], hf: [7, 10], both: 1, item: nuts(11) }),
  bagIn: () => ({ bag: "front", hn: [5, 8], hf: [7, 8], both: 1 }),
  pick: () => ({ drop: 3, lean: 2, hn: [6, 0] }),
  picked: () => ({ drop: 3, lean: 2, hn: [6, 1], item: put(["tu"], 6, 2) }),
  rubbed: () => ({ hn: [7, 5], hf: [7, 7], both: 1 }),
  // a host, the basket on the arm: at the hip behind, and before her when she folds her hands
  hostStand: () => ({ basket: [-7, 4] }),
  hostWalk: walk(() => ({ basket: [-7, 4] })),
  fold: () => ({ hn: [4, 12], hf: [3, 11], both: 1, basket: [-1, 5], clasp: 1 }),
  take: () => ({ hn: [-5, 8], basket: [-7, 4] }),
  takeA: () => ({ hn: [-4, 10], item: apple(9, -6), basket: [-7, 4] }),
  takeL: () => ({ hn: [-4, 10], item: loaf(9, -7), basket: [-7, 4] }),
  takeN: () => ({ hn: [-4, 10], item: nuts(9, -6), basket: [-7, 4] }),
  giveA: () => ({ hn: [4, 5], drop: 1, lean: 1, item: apple(5), basket: [-7, 4] }),
  giveA0: () => ({ hn: [4, 4], drop: 1, lean: 1, basket: [-7, 4] }),
  giveL: () => ({ ...hands(4, 6, { item: loaf(7) }), lean: 1, basket: [-7, 4] }),
  giveL0: () => ({ ...hands(4, 6), lean: 1, basket: [-7, 4] }),
  bagL: () => ({ ...hands(4, 8, { item: loaf(9) }), basket: [-7, 4] }),
  bagL2: () => ({ ...hands(4, 6, { item: loaf(7) }), lean: 1, basket: [-7, 4] }),
  pourFull: () => ({ hn: [5, 12], hf: [3, 13], both: 1, item: nuts(13, 4), basket: [-7, 4] }),
  pour: () => ({ hn: [4, 13], hf: [2, 14], both: 1, item: stream, basket: [-7, 4] }),
  pour0: () => ({ hn: [5, 12], hf: [3, 13], both: 1, basket: [-7, 4] }),
  rub: () => ({ hn: [4, 8], hf: [5, 4], bare: 1, both: 1, drop: 1, lean: 2, rubHands: 1, basket: [-7, 4] }),
  rub2: () => ({ hn: [6, 8], hf: [3, 4], bare: 1, both: 1, drop: 1, lean: 2, rubHands: 2, basket: [-7, 4] }),
  // the old man: the cap held at his chest, lifted with a bent elbow, and back on
  capHeld: () => ({ cap: "hand", hn: [5, 10], item: capAt("fur", 10, 1), basket: [-10, 2] }),
  capUp: () => ({ cap: "hand", hn: [5, 13], item: capAt("fur", 14, 3), basket: [-10, 2] }),
  adultGive: () => ({ hn: [4, 10], item: apple(11), basket: [-7, 4] }),
  adultGive0: () => ({ hn: [4, 10], basket: [-7, 4] }),
  // grown carollers
  recv: () => under(11, null),
  got: () => under(11, apple(11)),
  pocket: () => ({ hn: [1, 7], item: apple(7, 0) }),
  // the guest and the father: a loaf under the arm, and both hands shaken
  loafArm: () => ({ hf: [-1, 10], under: loaf(8, -8), hn: [2, 8] }),
  loafWalk: walk(() => ({ under: loaf(8, -8), hn: [-3, 9] })),
  shakeLoaf: () => ({ hn: [6, 10], hf: [6, 13], both: 1, bare: 1, under: loaf(8, -8) }),
  shakeLoaf2: () => ({ hn: [6, 11], hf: [6, 14], both: 1, bare: 1, under: loaf(8, -8) }),
  shake: () => ({ hn: [6, 9], hf: [6, 12], both: 1, bare: 1 }), shake2: () => ({ hn: [6, 10], hf: [6, 13], both: 1, bare: 1 }),
  // lifting the cap in greeting
  doff: () => ({ cap: "none", hn: [6, 13], hf: [-1, 9], under: loaf(7, -8), item: capAt("fur", 13, 5) }),
  carry: walk(() => ({ kidOn: 1 })),
  carryStand: () => ({ kidOn: 1 }),
  // the walk before dusk: a stack of small dishes, the folded cloth
  dishWalk: walk(() => under(10, put([...DISHES[0], ...DISHES[2]], 4, 10))),
  clothWalk: walk(() => under(8, put(["WWWWW", "HHHHH", "WWWWW"], 3, 7))),
};
// the finger that counts: a hand over the dishes, one finger down from it,
// held well out to one side of the face
const POINT = 9;
const finger = (fx, up) => ({ hn: [fx, up], item: put(["s", "s"], fx, up - 2) });
const held = (w) => (w.h ? 8 : 10); // a dish is carried at the belly
const INDOOR = {
  stand: () => ({}),
  up: () => ({ up: 1 }),
  hay: () => ({ hn: [6, 12], item: hay(12, 5) }),
  hayDown: () => ({ hn: [7, 10], lean: 2, drop: 1, item: hay(10, 6) }),
  hay0: () => ({ hn: [7, 10], lean: 2, drop: 1 }),
  // the cloth's end in both hands, never above the table top by more than a little
  clothLow: () => ({ hn: [8, 5], hf: [9, 5], both: 1 }),
  clothHigh: () => ({ hn: [8, 8], hf: [9, 8], both: 1 }),
  clothDown: () => ({ hn: [8, 7], hf: [9, 7], both: 1, lean: 1 }),
  ready: (w) => under(held(w), null),
  ...Object.fromEntries(DISHES.flatMap((_, k) => [
    [`dish${k}`, (w) => under(held(w), dish(held(w), k))],
    [`set${k}`, (w) => under(held(w) - 1, dish(held(w) - 1, k))],
    // a spoon into the dish, and up again with a heap in it
    [`taste${k}`, (w) => ({ hf: [5, held(w) - 2], hn: [8, held(w) + 4], under: dish(held(w) - 1, k), item: spoon(held(w) + 3, 5) })],
    [`tasteUp${k}`, (w) => ({ hf: [5, held(w) - 2], hn: [9, held(w) + 5], under: dish(held(w) - 1, k), item: put(["uu..", "SSS.", "...Z"], 6, held(w) + 6) })],
  ])),
  set0up: (w) => under(held(w) + 1, null),
  p3: () => ({ hn: [6, 12] }),
  walkTap: () => finger(POINT, 11), walkLift: () => finger(POINT, 14),
  // a step to one side or the other
  go0: () => ({ legs: [-2, 2] }), go1: () => ({ legs: [2, -2] }),
  f1: () => ({ hn: [6, 9], item: put(["s"], 6, 11) }),
  f2: () => ({ hn: [6, 9], item: put(["s.", "s.", "..", ".."], 6, 10) }),
  f3: () => ({ hn: [6, 9], item: put(["s.s", "s.s"], 5, 11) }),
  f4: () => ({ hn: [6, 9], item: put(["s.s.s", "s.s.s"], 4, 11) }),
  pleased: () => ({ smile: 1, hn: [5, 8], hf: [-5, 8] }),
  carve: () => ({ hn: [6, 12], hf: [4, 10], both: 1, item: knife(12, 7) }),
  carve2: () => ({ hn: [7, 10], hf: [4, 10], both: 1, item: knife(10, 8) }),
  serve: () => ({ hn: [7, 12], item: put(["tuut"], 6, 12) }),
  ask: (w) => under(held(w), plate(held(w))),
  askSlice: (w) => under(held(w), slice(held(w))),
  // held out before it with both hands, beside the face, not over it
  askUp: () => ({ hn: [6, 12], hf: [9, 12], both: 1, item: slice(13, 5) }),
};
// ---- art: the sheets. A person's poses are those of their part in the story.
const words = (s) => s.split(" ");
const KID_POSES = words("stand walk sing0 sing sing2 stamp stamp2 bow ready rubbed apple loafIn cup cupSome cupNuts dropApple dropApple2 dropLoaf dropLoaf2 drop0");
const HOST_POSES = words("stand hostStand hostWalk fold take takeA takeL takeN giveA giveA0 giveL giveL0 bagL bagL2 pourFull pour pour0 rub rub2 capHeld capUp adultGive adultGive0");
const ELDER_POSES = words("stand walk sing0 sing sing2 recv got pocket bow");
const FAMILY_POSES = words("stand walk dishWalk clothWalk shake shake2 loafArm loafWalk shakeLoaf shakeLoaf2 doff carry carryStand bow");
const ROLE = {
  eldest: [...KID_POSES, "bag", "bagNuts", "bagIn", "pick", "picked"], middle: KID_POSES, small: KID_POSES,
  woman: HOST_POSES, oldman: [...HOST_POSES, "walk", "loafArm", "loafWalk", "shakeLoaf", "shakeLoaf2", "doff"],
  man1: ELDER_POSES, man2: ELDER_POSES, lady: ELDER_POSES,
  gran: FAMILY_POSES, pa: FAMILY_POSES, ma: FAMILY_POSES, child: FAMILY_POSES,
};
const flat = (table, keys) => { const list = [], at = {}; for (const k of keys) { at[k] = list.length; list.push(...[].concat(table[k])); } return { list, at }; };
const OUT_AT = Object.fromEntries(Object.entries(ROLE).map(([who, keys]) => [who, flat(OUTDOOR, keys)]));
const IN_P = flat(INDOOR, Object.keys(INDOOR)), IF = IN_P.at;
const IN_PEOPLE = ["gran", "pa", "ma", "child"];
const WEARS = ["c", "s", "m", "o", "h"];
const art = (who, frames) => ({ frames, pal: WHO[who].pal });
const PEOPLE_ART = {}, SHEET = {};
const addSheet = (name, def) => { PEOPLE_ART[name] = def; const get = lazyArt({ [name]: def }); SHEET[name] = () => get()[name]; };
for (const who of Object.keys(ROLE)) for (const wear of WEARS) for (let lvl = who === "eldest" ? -1 : 0; lvl < (who === "eldest" ? 4 : 1); lvl++) {
  addSheet(`${who}_${wear}${lvl}`, art(who, OUT_AT[who].list.map((f) => figure(who, f(WHO[who]), wear, lvl))));
}
for (const who of IN_PEOPLE) addSheet(`${who}_in`, art(who, IN_P.list.map((f) => figure(who, f(WHO[who]), "i", 0))));

// ---- art: the house with its door, the window, the gate
const HOUSE = { w: 110, h: 56 };
const NX = 72; // the window's inside width
const DOOR_X = 17, PANE_X = 34; // the door's middle and the window's left, in the house
// The lit window: the room behind, and in front of whoever passes there the table.
function backRows(hot) {
  const g = grid(NX, 30), [, H, V] = pen(g);
  for (let y = 0; y < 30; y++) H(0, NX - 1, y, "w");
  H(0, NX - 1, 29, "T");
  if (hot) V(0, 0, 28, "F");
  return out(g);
}
// On the eve twelve plain dishes; on Christmas Day the roast among them.
function tableFrontRows(roast) {
  const g = grid(NX, 30), [P, H, V] = pen(g);
  const dishAt = (i) => DISHES[i % 4].forEach((row, j, a) => [...row].forEach((c, k) => { if (c !== ".") P(6 + i * 5 + k, 16 - a.length + j, c); }));
  for (let i = 0; i < 12; i++) if (!roast || i < 3 || i > 8) dishAt(i);
  if (roast) {
    H(27, 45, 15, "S"); for (let r = 0; r < 4; r++) H(31 + (r === 0 ? 2 : r === 1 ? 1 : 0), 41 - (r === 0 ? 2 : r === 1 ? 1 : 0), 11 + r, r < 2 ? "u" : "t"); H(34, 36, 12, "q");
  }
  H(3, NX - 4, 16, "Z"); H(3, NX - 4, 17, "W"); for (let y = 18; y <= 21; y++) { H(4, NX - 5, y, "W"); P(4, y, "Z"); P(NX - 5, y, "Z"); }
  for (let x = 14; x < NX - 8; x += 11) V(x, 18, 21, "H");
  H(4, NX - 5, 22, "Z");
  for (const [x, n] of [[10, 5], [33, 3], [55, 4]]) for (let i = 0; i < n; i++) { V(x + i * 2, 22, 23 + (i % 2), i % 2 ? "y" : "Y"); P(x + i * 2 + 1, 24, "y"); }
  for (const x of [7, NX - 10]) for (let y = 22; y < 29; y++) H(x, x + 2, y, "F");
  return out(g);
}
function houseRows(snow, open) {
  const W = HOUSE.w, g = grid(W, HOUSE.h), [P, H, V] = pen(g);
  for (let i = 0; i < 9; i++) H(8 - i, W - 9 + i, i + 1, i % 3 === 2 ? "F" : "T");
  H(0, W - 1, 10, "F");
  V(2, 11, HOUSE.h - 1, "F"); V(W - 3, 11, HOUSE.h - 1, "F");
  H(2, W - 3, 13, "T"); H(2, W - 3, 46, "F"); H(2, W - 3, 47, "T"); H(2, W - 3, HOUSE.h - 2, "T"); H(2, W - 3, HOUSE.h - 1, "F");
  for (let y = 14; y <= 45; y++) { P(3, y, "F"); P(W - 4, y, "F"); }
  // the doorway: a frame, a plank door, or open on the warm dark inside
  for (let y = 12; y < HOUSE.h; y++) { H(5, 29, y, "F"); H(7, 27, y, open ? "J" : "T"); }
  H(5, 29, 11, "F");
  if (open) { for (let y = 14; y < HOUSE.h; y++) H(7, 10, y, y % 9 === 0 ? "F" : "u"); H(11, 27, HOUSE.h - 2, "y"); H(11, 27, HOUSE.h - 1, "y"); }
  else { for (let x = 12; x < 27; x += 5) V(x, 13, HOUSE.h - 2, "F"); H(23, 24, 34, "Z"); H(23, 24, 35, "Z"); }
  if (snow) { H(6, W - 7, 0, "z"); H(8, W - 9, 1, "n"); H(4, W - 5, 4, "n"); H(1, W - 2, 10, "n"); H(31, W - 4, 46, "n"); }
  return out(g);
}
const GATE_PAL = { ...CB_PAL, 2: "#8a7660", 3: "#c0aa88" };
const HOUSE_PAL = { ...CB_PAL, w: "#ffd583", D: "#8a9a5a", g: "#8a5a60", v: "#5a4660" };
// the gate: 0 ajar (a leaf with a clear gap beside it), 1 swung right back, the way open
function gateRows(f, snow) {
  const g = grid(20, 11), [P, H, V] = pen(g);
  for (const x of [0, 18]) { V(x, 0, 10, "2"); V(x + 1, 0, 10, "3"); }
  if (!f) { for (const x of [3, 6, 9]) { V(x, 2, 9, "3"); V(x + 1, 2, 9, "2"); } H(2, 10, 4, "2"); H(2, 10, 8, "2"); }
  else { V(2, 1, 10, "3"); V(3, 2, 9, "2"); P(4, 3, "2"); P(4, 7, "2"); }
  if (snow) { H(0, 1, 0, "n"); H(18, 19, 0, "n"); if (!f) for (const x of [3, 6, 9]) H(x, x + 1, 2, "n"); }
  return out(g);
}
// The grandmother behind the pane with a glass lamp (she walks to the left).
function lampRows() {
  const g = grid(22, 24), [P, H, V] = pen(g);
  H(11, 17, 1, "g"); H(10, 18, 2, "g"); V(10, 3, 9, "g"); V(18, 3, 9, "g"); V(19, 5, 10, "g");
  for (let y = 3; y <= 8; y++) H(12, 17, y, "s"); P(13, 5, "k"); P(15, 5, "k"); H(13, 14, 7, "m");
  for (let y = 9; y < 24; y++) H(y < 11 ? 11 : 9, y < 11 ? 18 : 19, y, "v");
  // the lamp: a metal foot, a glass, a yellow flame in it
  H(2, 6, 12, "Z"); H(3, 5, 11, "Z"); for (let y = 5; y <= 10; y++) { P(2, y, "a"); P(6, y, "a"); H(3, 5, y, "n"); }
  H(3, 5, 4, "a"); V(4, 6, 9, "Y"); H(3, 5, 8, "Y"); P(4, 7, "R");
  line(g, 9, 12, 6, 13, "v"); line(g, 9, 13, 6, 14, "v"); H(3, 6, 13, "s"); H(3, 6, 14, "s");
  return out(g);
}
const PORCH_W = 84;
function porchRows() {
  const g = grid(PORCH_W, 35), [, H, V] = pen(g);
  for (let i = 0; i < 4; i++) H(4 - i, PORCH_W - 5 + i, i, i % 2 ? "F" : "T");
  H(0, PORCH_W - 1, 4, "F");
  for (const x of [1, PORCH_W - 3]) V(x, 5, 34, "T");
  return out(g);
}
// ---- art: the room
const TW = 64, TH = 14, TTOP = 6;
function tableRows(cloth, hayOn, dishes, roast, gone, set, plates) {
  const g = grid(TW, TH), [P, H, V] = pen(g), top = TTOP;
  if (cloth) { H(0, TW - 1, top, "W"); H(0, TW - 1, top + 1, "H"); H(1, TW - 2, top + 2, "W"); H(1, TW - 2, top + 3, "H"); for (let x = 6; x < TW - 4; x += 9) V(x, top + 2, top + 2, "H"); }
  else { H(0, TW - 1, top, "u"); H(0, TW - 1, top + 1, "T"); H(2, TW - 3, top + 2, "F"); }
  for (const x of [3, TW - 5]) for (let y = top + (cloth ? 4 : 3); y < TH; y++) H(x, x + 1, y, "F");
  // hay: short dull stalks, in three uneven tufts
  if (hayOn) for (const [x, n] of [[8, 5], [27, 3], [47, 4]]) for (let i = 0; i < n; i++) {
    const sx = x + i * 2, c = i % 2 ? "y" : "Y";
    if (cloth) { P(sx, top + 4, c); P(sx + (i % 3 === 0 ? -1 : 0), top + 5, c); if (i % 2) P(sx + 1, top + 6, "y"); }
    else { P(sx, top - 1, c); P(sx + 1, top - 2, c); if (i % 2) P(sx - 1, top - 1, "y"); }
  }
  const one = (i) => DISHES[i % 4].forEach((row, j, a) => [...row].forEach((c, k) => { if (c !== ".") P(2 + i * 5 + k, top - a.length + j, c); }));
  if (roast) {
    H(23, 41, top - 1, "S"); H(25, 39, top, "Z");
    for (let r = 0; r < 5; r++) H(27 + (r === 0 ? 2 : r === 1 ? 1 : 0), 37 - (r === 0 ? 2 : r === 1 ? 1 : 0), top - 6 + r, r < 2 ? "u" : "t");
    H(30, 33, top - 5, "q"); H(37, 39, top - 3, "t"); H(40, 40, top - 4, "W");
    H(15, 17, top - 4, "S"); H(15, 17, top - 3, "a"); H(15, 17, top - 2, "a"); H(15, 17, top - 1, "a"); // a low jug of water
    // the plates at their places: 0 not there, 1 empty, 2 with a slice
    (plates || []).forEach((v, i) => { if (v) (v > 1 ? SLICE : PLATE).forEach((row, j, all) => [...row].forEach((c, k) => { if (c !== ".") P([3, 45, 56][i] + k, top - all.length + j, c); })); });
  } else for (let i = 0; i < 12; i++) if (set ? set.includes(i) : i < dishes && i !== gone) one(i);
  return out(g);
}
// the cloth in the air, its two ends level in the hands: it billows between them
const CLOTH_W = 67;
function clothRows(f) {
  const g = grid(CLOTH_W, 10);
  for (let x = 0; x < CLOTH_W; x++) {
    const y = 3 + Math.round(1.4 * Math.sin((x / (CLOTH_W - 1)) * Math.PI * 3) * (f ? -1 : 1));
    for (let r = 0; r < 4; r++) px(g, x, y + r, r === 3 ? "H" : "W");
  }
  return out(g);
}
// three carollers going by outside: woollen caps, faces, shoulders down to the sill
function passerRows() {
  const g = grid(25, 13);
  [["R", "b", 0], ["D", "y", 1], ["B", "J", 0]].forEach(([cap, coat, low], i) => {
    const rows = ["..CCC..", ".CCCCC.", ".sssss.", ".sksks.", ".sssss.", ".ssmss.", ".QQQQQ.", "OOOOOOO", "OOOOOOO", "OOOOOOO", "OOOOOOO", "OOOOOOO"];
    rows.forEach((row, j) => [...row].forEach((c, k) => { if (c !== ".") px(g, i * 9 + k, j + low, c === "C" ? cap : c === "O" ? coat : c); }));
  });
  return out(g);
}
// the room's window: sky by time and weather; one upright bar (drawn again
// before whoever passes outside)
function roomWinRows(sky, open, wx) {
  const g = grid(18, 16), [P, H, V] = pen(g), c = ["1", "3", "5"][sky];
  for (let y = 1; y < 15; y++) H(1, 16, y, c);
  if (wx) for (const [x, y] of [[3, 2], [6, 5], [11, 3], [14, 6], [4, 9], [12, 10], [9, 12], [15, 12], [2, 13]]) { P(x, y, wx === 2 ? "n" : "Z"); if (wx === 1) P(x, y + 1, "Z"); }
  H(0, 17, 0, "F"); H(0, 17, 15, "F"); V(0, 0, 15, "F"); V(17, 0, 15, "F");
  if (open) { V(2, 1, 14, "F"); V(3, 1, 14, "T"); } else V(8, 1, 14, "F");
  return out(g);
}
const ROOM_PAL = { ...CB_PAL, 1: "#a8d4f4", 3: "#e89a72", 5: "#27365e", D: "#8a9a5a" };
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."], ["...kkk", "...k.k", "...k..", "...k..", ".kkk..", "kkkk..", ".kk..."]];
const noteRows = (big) => out(blankNote(NOTE[big]));
function blankNote(rows) { const g = grid(rows[0].length + 2, rows.length + 2); rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") px(g, i + 1, j + 1, "j"); })); return g; }
const puffRows = () => ["...999...", ".99nnn99.", "9nnnnnnn9", ".9nnnn99.", "..9999..."];
const THING_PAL = { ...CB_PAL, j: "#fff0bc", 9: "#8fa3c4" };
const nutRows = () => ["tu", "tt"];
const holeRows = () => ["z......z", ".zZZZZz.", "..zzzz.."];
const printRows = () => ["zzzz.........", "zzzz.........", ".......zzzz..", ".......zzzz.."];

// ---- art: the things
const TAIL = [["QQ...", "GQQ..", "..GQQ", "...GQ"], ["...QQ", "..QQG", "QQG..", "QG..."]];
const thing = (frames, o = {}) => ({ frames, pal: CB_PAL, scale: 2, ...o });
const THINGS_ART = {
  house: thing([houseRows(false, false), houseRows(true, false), houseRows(false, true), houseRows(true, true)], { pal: HOUSE_PAL, scale: 1, ring: false }),
  paneBack: thing([backRows(false), backRows(true)], { pal: HOUSE_PAL, scale: 1, ring: false }),
  paneTable: thing([tableFrontRows(false), tableFrontRows(true)], { pal: HOUSE_PAL, scale: 1, ring: false }),
  lamp: thing([lampRows()], { pal: HOUSE_PAL, scale: 1, ring: false }),
  // a scarf's end fluttering from the neck, in each one's own colours
  ...Object.fromEntries(Object.keys(WHO).map((who) => [`tail_${who}`, thing(TAIL, { pal: WHO[who].pal })])),
  sackHood: thing([["..LLLLL..", ".LLLLLLL.", "LLlLLLLLL", "LLl......", "LLl......", "LLl......", "LLl......", "lLL......", "lJl......"]]),
  casement: thing([out((() => { const g = grid(8, 34), [, H, V] = pen(g); V(0, 0, 33, "F"); V(7, 2, 31, "F"); H(0, 7, 2, "F"); H(0, 7, 31, "F"); for (let y = 3; y < 31; y++) H(1, 6, y, "a"); return g; })())], { scale: 1, ring: false }),
  gate: thing([0, 1, 0, 1].map((f, i) => gateRows(f, i > 1)), { pal: GATE_PAL }),
  porch: thing([porchRows()]),
  cloth: thing([clothRows(0), clothRows(1)]),
  roomWin: thing([0, 1, 2].flatMap((sky) => [0, 1, 2].map((wx) => roomWinRows(sky, false, wx))), { pal: ROOM_PAL }),
  roomWinOpen: thing([0, 1, 2].flatMap((sky) => [0, 1, 2].map((wx) => roomWinRows(sky, true, wx))), { pal: ROOM_PAL }),
  notes: thing([noteRows(0)], { pal: THING_PAL, scale: 2 }),
  bigNote: thing([noteRows(1)], { pal: THING_PAL, scale: 2 }),
  breath: thing([puffRows()], { pal: THING_PAL, scale: 2, ring: false }),
  nut: thing([nutRows()], { pal: CB_PAL }),
  finger: thing([["ss", "ss", ".s", ".s", ".s"]]),
  passers: thing([passerRows()], { pal: ROOM_PAL, ring: false }),
  hole: thing([holeRows()], { pal: { ...CB_PAL, z: "#7f93b8", Z: "#4d5f85" }, ring: false }),
  print: thing([printRows()], { pal: { ...CB_PAL, z: "#7f93b8" }, scale: 1, ring: false }),
  steam: thing([["..n9..", ".nn9..", "nn9...", "nn9...", ".nn9..", "..nn9.", "..nn9.", ".nn9..", ".n9..."]], { pal: THING_PAL, ring: false }),
};
const thingArt = lazyArt(THINGS_ART);
const ART = { ...PEOPLE_ART, ...THINGS_ART };

// ---- the story's choices (pure; unit-tested)
const TABLE_OF = {
  lead: ["home", "home", "lay", "lay", "carol", ["carol", "supper"]],
  day: ["home", "home", "feast", ["feast", "visit"], "elders-carol", ["elders-carol", "home"]],
};
// The scenes of this part of the day, in their order (the first opens; two take turns).
const sceneOf = (ctx) => [].concat((TABLE_OF[ctx.part] || TABLE_OF.day)[cell(ctx)]);
const wet = (f) => f === "rain" || f === "storm" || f === "exceptional";
// What the sky and the warmth put on people: a rain hood, then the warmth.
function wearOf(ctx) {
  if (wet(ctx.family)) return "h";
  if (ctx.temperature >= 25) return "o";
  if (ctx.family === "snow") return "s";
  return ctx.temperature >= 8 ? "m" : "c";
}
// The walk along the bottom of the screen that takes a scene's turn.
function walkOf(ctx) {
  const late = cell(ctx) === 4 || cell(ctx) === 5 || cell(ctx) === 0;
  if (ctx.part === "lead") return late ? "carol" : "carry";
  return cell(ctx) === 4 || cell(ctx) === 5 ? "elders-carol" : "visit";
}
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), at = cell(ctx), turn = (st.turn || {})[at] || 0, scene = list[turn % list.length], f = ctx.family;
  const lays = st.lays || 0, carols = st.carols || 0, freezing = ctx.band === "freezing";
  return {
    scene, turn, wear: wearOf(ctx), walk: walkOf(ctx),
    // the row of dishes at the end of this laying, and the bag's step
    lay: lays, dishes: Math.min(12, 4 * (lays + 1)), bag: Math.min(3, carols), gate: carols % 2 ? "oldman" : "woman",
    snow: f === "snow", rain: wet(f), storm: f === "storm" || f === "exceptional", freezing,
    wind: ctx.condition === "windy" || ctx.condition === "windy-variant" || f === "storm", hot: ctx.temperature >= 25,
  };
}
// A card's width for each scene; a carol fits a narrow card in a smaller form.
const NEED = { home: 120, lay: 280, supper: 280, feast: 280, visit: 180, carol: 170, "elders-carol": 220 };
// Where the row of a carol stands on a card of this width: p the first one's
// place, s the step to the next, gate the gate's middle (all from the box's left).
// The host stands 26 px before whoever is given something.
function rowOf(scene, width, storm) {
  const w = width - 4;
  if (scene === "carol" && width < 220) return { house: false, narrow: true, p: 78, s: 50, gate: 28, w: Math.min(170, w) };
  if (width < 320) return { house: true, p: 114, s: Math.min(46, Math.floor((w - 122) / 2)), gate: 20, w };
  if (scene === "carol") return { house: true, p: 170, s: 60, gate: storm && w >= 356 ? 334 : 126, w: storm && w >= 356 ? 356 : 312 };
  return { house: true, watch: true, p: 164, s: 48, gate: 118, w: Math.min(350, w) };
}

// ---- playing: the people
const CB_CHILD = { name: "child" }, CB_HOST = { name: "host" }, CB_CAROL = { name: "caroller" }, CB_FAMILY = { name: "family" };
const NAMED = { eldest: CB_CHILD, middle: CB_CHILD, small: CB_CHILD, woman: CB_HOST, oldman: CB_HOST, man1: CB_CAROL, man2: CB_CAROL, lady: CB_CAROL, gran: CB_FAMILY, pa: CB_FAMILY, ma: CB_FAMILY, child: CB_FAMILY };
const FLOOR_LIFT = 2;
function person(X, who, speed, lvl = 0) {
  const { C, S, run, look, P } = X, kid = isKid(who), key = (l) => `${who}_${P.wear}${l}`;
  const dress = (el) => { LOOKS.dress(run, el, look, { umbrella: null, glow: kid ? 46 : 60, sweat: false }); };
  const a = C.actor(SHEET[key(lvl)](), NAMED[who].name, { speed: speed * (look.hurry ? LOOKS.HURRY : 1), cycle: kid ? 420 : 520, dress });
  a.who = who; a.kid = kid; a.at = OUT_AT[who].at; a.lvl = lvl;
  a.el.dataset.cb = who;
  a.el.style.zIndex = kid ? "3" : "2";
  X.people.push(a);
  // in a wind every scarf end streams the same way, from the neck
  const scarfed = !["gran", "pa", "ma", "child"].includes(who);
  if (P.wind && scarfed && P.wear !== "o" && (P.wear !== "h" || P.storm)) {
    const y = (TOP + WHO[who].size[0]) * 2 - 2;
    const tail = S[`tail_${who}`];
    a.tails = [wearFrame(a.el, tail, (CX + 2) * 2, y, "tail", 0), wearFrame(a.el, tail, (CX - 3) * 2 - tail.w + 4, y, "tail", 1)];
    for (const t of a.tails) t.style.zIndex = "-1";
    // they blow to the right: none while somebody stands close there
    follow(run, a.el, (pos) => {
      a.px = pos.x;
      const close = X.people.some((b) => b !== a && shown(b.el) && (b.px ?? b.x) - pos.x > -4 && (b.px ?? b.x) - pos.x < 36);
      for (const t of a.tails) t.style.opacity = close ? "0" : "";
    }, 100);
  }
  // breath before the mouth, carried ahead of a walker; none with somebody close before the face
  if (P.freezing) {
    let next = 0, last = null;
    follow(run, a.el, (pos) => {
      const now = performance.now(), moving = last != null && Math.abs(pos.x - last) > 1;
      last = pos.x;
      if (now < next || !shown(a.el)) return;
      next = now + 1200 + Math.random() * 500;
      const near = !moving && X.people.some((b) => b !== a && b.el.style.visibility !== "hidden" && (b.x - a.x) * pos.d > 0 && Math.abs(b.x - a.x) < 34);
      if (!near) rise(run, run.stage, S.breath, pos.x + pos.d * 15, pos.top + 30, { dx: pos.d * (moving ? 55 : 6), up: 6, ms: 1000, hold: 0.6 });
    }, 150);
  }
  pose(X, a, "stand", 1);
  return a;
}
function pose(X, a, name, d = a.d) {
  if (a.at[name] == null) name = "stand";
  a.poseName = name;
  a.el.dataset.pose = name;
  X.C.pose(a, a.at[name], d);
  if (a.tails) { a.tails[0].style.visibility = d > 0 ? "" : "hidden"; a.tails[1].style.visibility = d > 0 ? "hidden" : ""; }
}
const level = (X, a, lvl) => { if (a.lvl !== lvl) { a.lvl = lvl; X.C.swap(a, SHEET[`${a.who}_${X.P.wear}${lvl}`]()); a.el.dataset.bag = lvl; } };
const all = (...p) => $(Promise.all(p).then((r) => r.every((x) => x !== false)));
const wait = (X, ms) => $(X.C.wait(ms));
const later = (X, ms, f) => X.C.wait(ms).then((ok) => (ok ? safe(f) : false));
// Walk to x, the walking pose stepping (or one of its own: a loaf, a child on the shoulder).
async function go(X, a, x, name = null, speed = a.speed) {
  if (Math.abs(x - a.x) < 2) return true;
  const d = Math.sign(x - a.x), kind = name || (a.at.hostWalk != null && (a.who === "woman" || a.who === "oldman") && !a.bare ? "hostWalk" : "walk");
  const x0 = a.x, ms = (Math.abs(x - a.x) / speed) * 1000;
  a.el.dataset.pose = kind; a.poseName = kind;
  X.C.cycle(a, a.at[kind], 4, a.cycle, d);
  if (a.tails) { a.tails[0].style.visibility = d > 0 ? "" : "hidden"; a.tails[1].style.visibility = d > 0 ? "hidden" : ""; }
  a.x = x; a.d = d;
  if (X.prints && a.kid) X.prints(a, x0, x, ms);
  await $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms));
  pose(X, a, name === "carry" ? "carryStand" : name === "loafWalk" ? "loafArm" : kind === "hostWalk" ? "hostStand" : "stand", d);
  return true;
}
const fade = (X, a, from, to, ms, delay = 0, fill = "both") => X.run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: ms, delay, fill });
// Appears at x0 (a card's end, or in the open door) already walking, and walks to x.
async function enter(X, a, x0, x, name, speed, lane = 0) {
  a.el.style.visibility = "";
  X.C.place(a, x0, X.y + lane, Math.sign(x - x0) || 1);
  pose(X, a, "stand", Math.sign(x - x0) || 1);
  const pace = Math.min(speed || a.speed, Math.max(12, Math.abs(x - x0) / 0.8));
  fade(X, a, 0, 1, Math.min(500, (Math.abs(x - x0) / pace) * 1000));
  return go(X, a, x, name, pace);
}
// Walks to x and fades as it goes, at the card's end or in at the door.
async function goOut(X, a, x, name, speed) {
  const pace = Math.min(speed || a.speed, Math.max(12, Math.abs(x - a.x) / 0.8)), ms = (Math.abs(x - a.x) / pace) * 1000;
  fade(X, a, 1, 0, Math.min(600, ms), Math.max(0, ms - 600), "forwards");
  await go(X, a, x, name, pace);
  a.el.style.visibility = "hidden";
  return true;
}
const mouthOf = (a) => ({ x: a.x + a.d * 7, y: a.y - a.h + 22 });
// Notes rise beside the head, on the side away from whoever listens.
function note(X, a, big) {
  const { run, S, P } = X, sp = big ? S.bigNote : S.notes;
  rise(run, run.stage, sp, a.x - a.d * 15, a.y - a.h + (a.kid ? 28 : 24), { dx: P.wind ? 26 : -a.d * 5, up: a.kid ? 30 : 36, ms: a.kid ? 1600 : 2600, hold: 0.7 });
}
// They sing: mouths open and shut, notes from each; in frost they stamp between verses.
async function sing(X, people, ms, big) {
  const t0 = performance.now(), slow = !people[0].kid;
  for (let i = 0; performance.now() - t0 < ms; i++) {
    people.forEach((a) => pose(X, a, i % 2 ? "sing0" : a === big ? "sing2" : "sing", a.d));
    if (i % 2 === 0) people.forEach((a, k) => { if (!slow || (i / 2 + k) % 2 === 0) note(X, a, a === big || slow); });
    await wait(X, slow ? 800 : 450);
    if (X.P.freezing && i === 5) for (let j = 0; j < 8; j++) { people.forEach((a) => pose(X, a, j % 2 ? "stamp2" : "stamp", a.d)); await wait(X, 300); }
  }
  people.forEach((a) => pose(X, a, "stand", a.d));
}

// ---- the gate and the house on a card
function setHouse(X, card, o = {}) {
  const { run, S, P } = X, w = o.w, gx = o.gx, h = 72;
  const D = run.decorate({
    id: o.id || "batran-gate", zone: "centre-top", at: o.at != null ? o.at : 0, w, h, inset: 2, sink: 2, slide: false,
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { open: 0, door: 0, porch: 0 },
    draw: (box) => {
      const d = box.data, snow = P.snow ? 1 : 0, gate = S.gate, house = S.house, top = h - house.h;
      const soft = X.ctx.phase === "night" || X.ctx.phase === "dusk" || X.ctx.family === "fog";
      box.el.innerHTML = (o.house ? (soft ? steadyGlowHtml(110, PANE_X + 36, h - 28, { opacity: 0.55 }) : "")
          + `<div class="cb-wall" style="position:absolute;left:2px;top:${top + 11}px;width:${HOUSE.w - 4}px;height:${HOUSE.h - 11}px;background:rgba(206,180,128,0.45)"></div>`
          + frameHtml(house, snow + 2 * d.door, 0, top, { cls: "cb-house", attrs: `data-door="${d.door}"` })
          + frameHtml(S.paneBack, P.hot ? 1 : 0, PANE_X, top + 14, { cls: "cb-pane" })
          + `<div class="cb-lamp" style="position:absolute;left:${PANE_X}px;top:${top + 14}px;width:72px;height:30px;overflow:hidden"></div>`
          + frameHtml(S.paneTable, o.roast ? 1 : 0, PANE_X, top + 14, { cls: "cb-pane-table" })
          + (P.hot ? frameHtml(S.casement, 0, PANE_X + 68, top + 12, { cls: "cb-casement" }) : "") : "")
        + (gx != null ? frameHtml(gate, d.open + 2 * snow, gx - gate.w / 2, h - gate.h, { cls: "cb-gate", attrs: `data-open="${d.open}"` }) : "")
        + (d.porch && o.porch != null ? frameHtml(S.porch, 0, o.porch, h - S.porch.h, { cls: "cb-porch" }) : "");
    },
  });
  X.decor.push(D);
  return D;
}
const gate = (D, open) => { if (D && !D.dead) { D.data.open = open; DECOR.redraw(D); } };
const door = (D, open) => { if (D && !D.dead) { D.data.door = open; DECOR.redraw(D); } };
// the grandmother passes behind the table with her lamp
function passLamp(X, D, ms) {
  const b = firstBox(D), hole = b && b.el.querySelector(".cb-lamp");
  if (!hole) return;
  hole.innerHTML = imgHtml(X.S.lamp, 0, 0);
  const img = hole.firstChild;
  img.style.top = "0px";
  X.run.fx(img, [{ transform: "translateX(72px)" }, { transform: `translateX(${-X.S.lamp.w}px)` }], { duration: ms, fill: "both" });
}
// small footprints in the snow on the card's top edge, none on its face: each
// child's own line, only where it has walked
function setPrints(X, card) {
  const { run, S, P } = X;
  if (!P.snow) return null;
  const D = run.decorate({
    id: "batran-prints", zone: "top", h: 26, inset: 0, sink: 23, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { list: [] },
    draw: (box) => { box.el.innerHTML = box.data.list.map(([x, row]) => imgHtml(S.print, x - box.x, row, { cls: "cb-print" })).join(""); },
  });
  X.decor.push(D);
  const add = (x, row) => {
    const b = card.el.getBoundingClientRect();
    if (!D.dead && x >= b.left && x + S.print.w <= b.right) { D.data.list.push([Math.round(x), row]); DECOR.redraw(D); }
  };
  X.prints = (a, x0, x1, ms) => {
    const row = ["small", "eldest", "middle"].indexOf(a.who), n = Math.floor((Math.abs(x1 - x0) + 8) / 38);
    for (let i = 0; i < n; i++) run.later((ms * (i + 0.6)) / (n + 1), () => add(x0 + Math.sign(x1 - x0) * (38 * i + 16 + row * 9), row));
  };
  return D;
}

// ---- the carol
const LANE = 3; // the host walks and stands a little before the row
// A gift from the host's hand into a child's two hands, then into the bag.
async function carol(X) {
  const { P, D, x0, narrow, row } = X;
  const at = (i) => x0 + row.p + i * row.s, spot = (i) => at(i) - 26;
  const speed = Math.max(62, (X.end - x0) / 5.5);
  const S1 = person(X, "small", speed), E = person(X, "eldest", speed, P.bag), M = narrow ? null : person(X, "middle", speed);
  const kids = [S1, E, M].filter(Boolean);
  E.el.style.zIndex = "4";
  const storm = D && D.data.porch && row.gate > row.p;
  // 1: they walk in from the card's end, the one who goes furthest first
  if (storm) gate(D, 1);
  await all(...kids.map((a, i) => later(X, i * 900, () => enter(X, a, X.end + 8, at(i), null, speed))));
  if (storm) gate(D, 0);
  kids.forEach((a) => pose(X, a, "stand", -1));
  X.prints = null; // the lines are made on the way in
  await wait(X, 400);
  // 2 and 3: they sing; the host comes out of the door, through the gate, and listens
  const host = person(X, P.gate, 44);
  host.el.style.zIndex = "5";
  host.el.style.visibility = "hidden";
  const home_ = x0 + (narrow ? 8 : DOOR_X), thru = !storm;
  const out_ = async () => {
    await wait(X, 2000);
    if (X.street) await enter(X, host, X.far, spot(0), null, Math.max(60, (spot(0) - X.far) / 2), LANE);
    else {
      door(D, 1); if (thru) gate(D, 1);
      await wait(X, 300);
      await enter(X, host, home_, spot(0), null, 40, LANE);
      door(D, 0); if (thru) gate(D, 0);
    }
    pose(X, host, "fold", 1);
  };
  await all(safe(() => sing(X, kids, 7800, S1)), safe(out_));
  await wait(X, 600);
  pose(X, host, "fold", 1);
  await wait(X, 500);
  // 4: the gifts
  const take = async (thing_) => { pose(X, host, "take", 1); await wait(X, 450); pose(X, host, thing_, 1); await wait(X, 450); };
  const step = (i) => go(X, host, spot(i), "hostWalk", 56).then(() => { pose(X, host, "hostStand", 1); return true; });
  if (P.freezing) { // the smallest one's mittens rubbed warm between the host's hands
    pose(X, S1, "rubbed", -1);
    for (let i = 0; i < 10; i++) { pose(X, host, i % 2 ? "rub2" : "rub", 1); await wait(X, 300); }
    pose(X, host, "hostStand", 1); await wait(X, 300);
  }
  await take("takeA");
  pose(X, S1, "ready", -1); pose(X, host, "giveA", 1); await wait(X, 1100);
  pose(X, host, "giveA0", 1); pose(X, S1, "apple", -1); await wait(X, 900);
  pose(X, host, "hostStand", 1);
  // the apple into the eldest's bag
  pose(X, E, "bag", -1);
  await go(X, S1, at(1) - 26);
  pose(X, S1, "dropApple", 1); await wait(X, 800);
  pose(X, S1, "dropApple2", 1); await wait(X, 500);
  pose(X, S1, "drop0", 1); level(X, E, Math.min(3, P.bag + 1)); await wait(X, 400);
  await go(X, S1, at(0));
  pose(X, S1, "stand", -1); pose(X, E, "stand", -1);
  if (narrow) { // the loaf straight into the eldest's bag
    await step(1);
    await take("takeL");
    pose(X, E, "bag", -1); pose(X, host, "bagL", 1); await wait(X, 1100);
    pose(X, host, "bagL2", 1); await wait(X, 700);
    pose(X, host, "hostStand", 1); level(X, E, Math.min(3, P.bag + 2)); pose(X, E, "bagIn", -1); await wait(X, 600);
    pose(X, E, "stand", -1);
  } else {
    // the round loaf to the middle one (the eldest turns its bag out of the way)
    pose(X, E, "stand", 1);
    await step(2);
    await take("takeL");
    pose(X, M, "ready", -1); pose(X, host, "giveL", 1); await wait(X, 1100);
    pose(X, host, "giveL0", 1); pose(X, M, "loafIn", -1); await wait(X, 800);
    // nuts from the host's two hands into the eldest's cupped mittens
    await step(1);
    pose(X, E, "stand", -1);
    await take("takeN");
    pose(X, E, "cup", -1); pose(X, host, "pourFull", 1); await wait(X, 900);
    pose(X, host, "pour", 1); pose(X, E, "cupSome", -1); await wait(X, 900);
    pose(X, host, "pour0", 1); pose(X, E, "cupNuts", -1);
    await $(dropNut(X, E));
    // into the eldest's own bag, then the loaf too
    pose(X, host, "hostStand", 1);
    pose(X, E, "bagNuts", 1); await wait(X, 900);
    pose(X, E, "bagIn", 1); level(X, E, Math.min(3, P.bag + 2)); await wait(X, 500);
    await go(X, M, at(1) + 26, null, 40);
    pose(X, M, "dropLoaf", -1); await wait(X, 800);
    pose(X, M, "dropLoaf2", -1); await wait(X, 500);
    pose(X, M, "drop0", -1); level(X, E, Math.min(3, P.bag + 3)); await wait(X, 400);
    pose(X, E, "stand", -1);
    await go(X, M, at(2), null, 40);
    pose(X, M, "stand", -1);
  }
  await step(0);
  pose(X, E, "stand", -1); pose(X, host, "fold", 1);
  kids.forEach((a) => pose(X, a, "bow", a === S1 ? -1 : a.d)); await wait(X, 900);
  kids.forEach((a) => pose(X, a, "stand", a.d)); await wait(X, 300);
  const goHost = async () => {
    if (X.street) return goOut(X, host, X.far, "hostWalk", 100);
    door(D, 1); if (thru) gate(D, 1);
    await goOut(X, host, home_, "hostWalk", 44);
    door(D, 0); if (thru) gate(D, 0);
    return true;
  };
  // on to the next gate: the one nearest the way out first
  if (storm) gate(D, 1);
  const order = X.street ? kids : kids.slice().reverse(), to = X.street ? X.far : X.end + 8;
  await all(safe(goHost), ...order.map((a, i) => later(X, (X.street ? 2000 : 500) + i * 900, () => goOut(X, a, to, null, speed))));
  if (storm) gate(D, 0);
}
// One nut falls and is picked up (in snow it makes a hole, goes in, and is dug out).
async function dropNut(X, a) {
  const { C, S, P, run } = X;
  // the child turns its full mittens away from the host: the nut falls into free snow
  pose(X, a, "cupNuts", 1);
  const from = { x: a.x + 17, y: a.y - 16 }, to = { x: a.x + 20, y: a.y };
  await $(C.wait(300));
  const nut = await $(C.toss(S.nut, 0, from, to, 4, 650, { keep: true, attrs: "data-cb-nut" }));
  let hole = null;
  if (P.snow) {
    hole = frameEl(S.hole, 0, to.x - S.hole.w / 2, to.y - 4, { attrs: "data-cb-hole" });
    run.stage.appendChild(hole);
    run.fx(nut, [{ translate: "0 0", opacity: 1 }, { translate: "0 5px", opacity: 0 }], { duration: 500, fill: "forwards" });
    await $(C.wait(1100));
  } else await $(C.wait(500));
  for (let i = 0; i < (P.snow ? 2 : 1); i++) { pose(X, a, "pick", a.d); await $(C.wait(450)); pose(X, a, "picked", a.d); await $(C.wait(450)); }
  nut.remove();
  await $(C.wait(300));
  if (hole) run.fx(hole, [{ opacity: 1 }, { opacity: 0 }], { duration: 2500, delay: 1500, fill: "forwards" }).finished.then(() => hole.remove(), () => hole.remove());
  pose(X, a, "cupNuts", a.d);
  await $(C.wait(300));
  return true;
}

// ---- the grown-ups' carol at the second gate, the children watching
async function elders(X) {
  const { S, D, x0, row } = X, at = (i) => x0 + row.p + i * row.s, spot = (i) => at(i) - 26;
  const speed = Math.max(60, (X.end - x0) / 6);
  const A = person(X, "man1", speed), B = person(X, "lady", speed), Cc = person(X, "man2", speed);
  const singers = [A, B, Cc];
  const kids = X.watch ? ["small", "eldest", "middle"].map((w) => person(X, w, speed, w === "eldest" ? -1 : 0)) : [];
  if (kids.length) wearFrame(kids[0].el, S.sackHood, (CX - 4) * 2, (TOP - 2) * 2, "sack", 0);
  for (const a of kids) a.el.style.visibility = "hidden";
  const end = X.end + 8;
  // the singers walk in first, the watching children behind them
  const come = all(
    ...singers.map((a, i) => later(X, i * 900, () => enter(X, a, end, at(i), null, speed))),
    ...kids.map((a, i) => later(X, 2700 + i * 700, () => enter(X, a, end, at(0) + 2 * row.s + 32 + i * 22, null, speed))),
  );
  await come;
  X.prints = null; // the lines are made on the way in
  singers.forEach((a) => pose(X, a, "stand", -1));
  kids.forEach((a) => pose(X, a, "stand", -1));
  await wait(X, 300);
  const host = person(X, "oldman", 44);
  host.el.style.zIndex = "5";
  host.el.style.visibility = "hidden";
  const home_ = x0 + DOOR_X;
  const comeOut = async () => {
    await wait(X, 1000);
    if (X.street) await enter(X, host, X.far, spot(0), "hostWalk", 120, LANE);
    else {
      door(D, 1); gate(D, 1);
      await wait(X, 300);
      await enter(X, host, home_, spot(0), "hostWalk", 44, LANE);
      door(D, 0); gate(D, 0);
    }
    pose(X, host, "capUp", 1); await wait(X, 500);
    pose(X, host, "capHeld", 1);
  };
  await all(safe(() => sing(X, singers, 8000, null)), safe(comeOut));
  await wait(X, 1200);
  pose(X, host, "capUp", 1); await wait(X, 500);
  pose(X, host, "hostStand", 1); await wait(X, 500);
  const give = async (a, i) => {
    if (i) await go(X, host, spot(i), "hostWalk", 56);
    pose(X, host, "take", 1); await wait(X, 500);
    pose(X, a, "recv", -1); pose(X, host, "adultGive", 1); await wait(X, 900);
    pose(X, host, "adultGive0", 1); pose(X, a, "got", -1); await wait(X, 800);
    pose(X, host, "hostStand", 1); pose(X, a, "pocket", -1); await wait(X, 600);
    pose(X, a, "stand", -1);
  };
  for (const [i, a] of singers.entries()) await give(a, i);
  await wait(X, 300);
  const leaveHost = async () => {
    if (X.street) return goOut(X, host, X.far, "hostWalk", 110);
    door(D, 1); gate(D, 1);
    await goOut(X, host, home_, "hostWalk", 60);
    door(D, 0); gate(D, 0);
    return true;
  };
  // the watchers first, then the singers from the one nearest the way out
  const off = [...kids.slice().reverse(), Cc, B, A];
  await all(safe(leaveHost), ...off.map((a, i) => later(X, i * 900, () => goOut(X, a, end, null, speed))));
}

// ---- Christmas day: the old man walks in at the open gate
async function visit(X) {
  const { D, x0, street } = X, yard = x0 + 66;
  const speed = Math.max(48, (X.end - x0 - 130) / 4);
  const guest = person(X, "oldman", speed), pa = person(X, "pa", 30);
  guest.bare = true;
  if (street) { // he crosses with his loaf and lifts his cap to whoever looks
    await enter(X, guest, X.end, innerWidth / 2, "loafWalk", Math.max(60, innerWidth / 12));
    pose(X, guest, "doff", -1); await wait(X, 600);
    pose(X, guest, "loafArm", -1); await wait(X, 400);
    await goOut(X, guest, X.far, "loafWalk", Math.max(60, innerWidth / 12));
    return;
  }
  pa.el.style.visibility = "hidden";
  gate(D, 1);
  const meetHim = later(X, 1500, async () => { door(D, 1); await wait(X, 300); return enter(X, pa, x0 + DOOR_X, yard, null, 30); });
  await all(enter(X, guest, X.end + 8, yard + 26, "loafWalk", speed), meetHim);
  gate(D, 0);
  pose(X, guest, "loafArm", -1); pose(X, pa, "stand", 1); await wait(X, 400);
  for (let i = 0; i < 6; i++) { pose(X, guest, i % 2 ? "shakeLoaf2" : "shakeLoaf", -1); pose(X, pa, i % 2 ? "shake2" : "shake", 1); await wait(X, 420); }
  pose(X, guest, "loafArm", -1); pose(X, pa, "stand", 1); await wait(X, 500);
  await all(goOut(X, pa, x0 + DOOR_X, null, 30), later(X, 900, () => goOut(X, guest, x0 + DOOR_X, "loafWalk", 34)));
  door(D, 0);
}

// ---- the walk before dusk on the eve: dishes and the folded cloth go by
async function carry(X) {
  const speed = Math.max(60, innerWidth / 11);
  const gran = person(X, "gran", speed), child = person(X, "child", speed);
  child.el.style.visibility = "hidden";
  // each walks the whole way without stopping, and fades walking
  const cross = async (a, name) => {
    a.el.style.visibility = "";
    const ms = ((X.end - X.far) / speed) * 1000;
    X.C.place(a, X.end, X.y, -1);
    pose(X, a, "stand", -1);
    X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1, offset: 500 / ms }, { opacity: 1, offset: 1 - 600 / ms }, { opacity: 0 }], { duration: ms, fill: "both" });
    await go(X, a, X.far, name, speed);
    a.el.style.visibility = "hidden";
    return true;
  };
  await all(safe(() => cross(gran, "dishWalk")), later(X, 900, () => cross(child, "clothWalk")));
}

// ---- the family comes home (Christmas day, the small hours and dawn)
async function family(X) {
  const { D, x0 } = X, speed = Math.max(40, (X.end - x0 - DOOR_X) / 6);
  const gran = person(X, "gran", speed), ma = person(X, "ma", speed), pa = person(X, "pa", speed);
  for (const a of [ma, pa]) a.el.style.visibility = "hidden";
  gate(D, 1); door(D, 1);
  const walkIn = (a, name) => {
    const ms = ((X.end + 8 - x0 - DOOR_X) / speed) * 1000;
    a.el.style.visibility = "";
    X.C.place(a, X.end + 8, X.y, -1);
    pose(X, a, "stand", -1);
    X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1, offset: 500 / ms }, { opacity: 1, offset: 1 - 600 / ms }, { opacity: 0 }], { duration: ms, fill: "both" });
    return go(X, a, x0 + DOOR_X, name, speed).then(() => { a.el.style.visibility = "hidden"; return true; });
  };
  await all(safe(() => walkIn(gran, null)), later(X, 1300, () => walkIn(ma, null)), later(X, 2700, () => walkIn(pa, "carry")));
  gate(D, 0); door(D, 0);
}

// ---- indoors
const ROOM = { w: 240, h: 64, table: 28 };
// x of each person behind or beside the table
function setRoom(X, card, figs, table) {
  const { run, S, P, ctx } = X, c = cell(ctx), sky = c === 4 ? 1 : c === 5 || c === 0 ? 2 : 0, wx = P.rain ? 1 : P.snow ? 2 : 0;
  const D = run.decorate({
    id: "batran-room", zone: "centre-top", at: 0.5, w: ROOM.w, h: ROOM.h, inset: 2, sink: 2, slide: false,
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { figs, table, cloth: null, heads: null },
    draw: (box) => {
      const d = box.data, H = ROOM.h, t = d.table, win = P.hot ? S.roomWinOpen : S.roomWin;
      const fig = ([who, pose_, x, dir]) => { const sp = SHEET[`${who}_in`](); return frameHtml(sp, IF[pose_], x - sp.w / 2, H - sp.h - (who === "child" ? 2 : 0), { flip: dir < 0, cls: `cb-${who}`, attrs: `data-pose="${pose_}" data-x="${x}"` }); };
      const tbl = tableSprite(t), nDishes = t.roast ? 0 : t.set ? t.set.length : t.dishes - (t.gone != null ? 1 : 0);
      // (the counting finger is drawn in front of the dishes it comes down on)
      const touch = ([, p, x, dir]) => {
        if (p !== "walkTap" && p !== "walkLift") return "";
        return frameHtml(S.finger, 0, x + dir * (POINT * 2 + 1) - S.finger.w / 2, H - 2 * (p === "walkTap" ? 11 : 14) - 6, { cls: "cb-finger" });
      };
      // whoever passes outside, clipped by the frame, behind its bar
      const wl = ROOM.w - win.w - 3, bar = (left, w) => `<div style="position:absolute;left:${left}px;top:0;width:${w}px;height:28px;background:#5c3c22"></div>`;
      const outside = d.heads == null ? "" : `<div class="cb-outside" style="position:absolute;left:${wl + 4}px;top:14px;width:32px;height:28px;overflow:hidden">${imgHtml(S.passers, d.heads, 4, { cls: "cb-passers" })}${P.hot ? bar(2, 4) : bar(14, 2)}</div>`;
      // while the cloth is in the air, the two who hold it are drawn over its ends
      const holds = ([who]) => d.cloth && (who === "gran" || who === "ma");
      box.el.innerHTML = `<div style="position:absolute;left:0;top:6px;width:${ROOM.w}px;height:${H - 6}px;background:rgba(214,176,128,.26)"></div><div style="position:absolute;left:0;top:${H - 3}px;width:${ROOM.w}px;height:3px;background:rgba(138,90,52,.55)"></div>`
        + frameHtml(win, sky * 3 + wx, wl, 10, { cls: "cb-window" }) + outside
        + (ctx.phase === "dusk" || ctx.phase === "night" ? steadyGlowHtml(90, 92, 20, { opacity: 0.45 }) : "")
        + Object.values(d.figs).filter((f) => !holds(f)).map(fig).join("")
        + frameHtml(tbl, 0, ROOM.table, H - tbl.h, { cls: "cb-table", attrs: `data-cloth="${t.cloth ? 1 : 0}" data-hay="${t.hay ? 1 : 0}" data-dishes="${nDishes}" data-roast="${t.roast ? 1 : 0}"` })
        + (d.cloth ? frameHtml(S.cloth, d.cloth[0], ROOM.table + 4, d.cloth[1], { cls: "cb-cloth" }) : "")
        + Object.values(d.figs).filter(holds).map(fig).join("")
        + Object.values(d.figs).map(touch).join("");
    },
  });
  X.decor.push(D);
  return D;
}
const tableCache = new Map();
function tableSprite(t) {
  const key = JSON.stringify(t);
  if (!tableCache.has(key)) tableCache.set(key, paint([tableRows(t.cloth, t.hay, t.dishes, t.roast, t.gone, t.set, t.plates)], 2, true, CB_PAL));
  return tableCache.get(key);
}
// set one thing or person of the room and wait
async function room(X, D, change, ms) {
  if (D.dead) throw STOP;
  Object.assign(D.data, change);
  DECOR.redraw(D);
  if (!(await X.run.sleep(ms))) throw STOP;
}
const slotX = (i) => ROOM.table + 10 + 10 * i; // the middle of the i-th dish
const BESIDE = POINT * 2; // the counting child stands so far past the dish
// The child walks the row behind the table and touches each of the twelve.
async function countAlong(X, D, walk, f) {
  await walk(slotX(0) + BESIDE, "stand");
  for (let i = 0; i < 12; i++) {
    const at = slotX(i) + BESIDE;
    await walk(at, "walkLift", -1);
    await room(X, D, f("child", "walkTap", at, -1), 320);
    await room(X, D, f("child", "walkLift", at, -1), 150);
  }
  await room(X, D, f("child", "pleased", slotX(11) + BESIDE, -1), 1500);
}
const dishSet = (n) => ({ cloth: 1, hay: 1, dishes: n });

// Laying the table: the hay, the cloth, the dishes.
async function lay(X, card) {
  const { P } = X, n = P.lay, have = Math.min(12, 4 * n), want = P.dishes;
  const gran = ["gran", "stand", 14, 1], ma = ["ma", "stand", 188, -1], child = ["child", "stand", 130, 1];
  const figs = { gran, ma, child };
  const D = setRoom(X, card, figs, n === 0 ? { cloth: 0, hay: 0, dishes: 0 } : dishSet(have));
  const f = (who, ...v) => ({ figs: (D.data.figs = { ...D.data.figs, [who]: [who, ...v] }) });
  await room(X, D, {}, 900);
  if (n === 0) {
    await room(X, D, f("gran", "hay", 14, 1), 1100);
    await room(X, D, f("gran", "hayDown", 24, 1), 900);
    await room(X, D, { ...f("gran", "hay0", 24, 1), table: { cloth: 0, hay: 1, dishes: 0 } }, 900);
    // shaken out before the table's front edge, then lifted just over its top
    const both = (p, gx, mx) => ({ ...f("gran", p, gx, 1), ...f("ma", p, mx, -1) });
    await room(X, D, { ...both("clothLow", 14, 188), cloth: [0, 40] }, 20);
    const el = firstBox(D)?.el.querySelector(".cb-cloth");
    if (el) X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 320 });
    await room(X, D, {}, 600);
    for (const k of [1, 0, 1]) await room(X, D, { cloth: [k, 40] }, 380);
    await room(X, D, { ...both("clothHigh", 14, 188), cloth: [0, 34] }, 450);
    for (const k of [1, 0, 1]) await room(X, D, { cloth: [k, 34] }, 380);
    await room(X, D, { ...both("clothDown", 14, 188), cloth: [0, 36] }, 500);
    await room(X, D, { ...both("stand", 14, 188), cloth: null, table: dishSet(0) }, 900);
  }
  let x = 130;
  const walk = async (to, pose_, dir) => { while (Math.abs(to - x) > 0) { x += Math.sign(to - x) * Math.min(5, Math.abs(to - x)); await room(X, D, f("child", pose_, x, dir || (to > x ? 1 : -1)), 70); } };
  if (n < 3) {
    for (let i = have; i < want; i++) {
      // from the mother's two hands into the child's, then onto the cloth
      const k = i % 4;
      await walk(162, "stand");
      await room(X, D, { ...f("child", "ready", 162, 1), ...f("ma", `dish${k}`, 188, -1) }, 500);
      await room(X, D, { ...f("child", `dish${k}`, 162, 1), ...f("ma", "ready", 188, -1) }, 400);
      await room(X, D, f("ma", "stand", 188, -1), 60);
      await walk(slotX(i) + 13, `dish${k}`);
      await room(X, D, f("child", `set${k}`, slotX(i) + 13, -1), 420);
      x = slotX(i) + 13;
      await room(X, D, { ...f("child", "set0up", x, -1), table: dishSet(i + 1) }, 250);
    }
    await walk(130, "stand");
    // and counts them on its fingers
    for (let i = 1; i <= 4; i++) await room(X, D, f("child", `f${i}`, x, -1), 520);
    await room(X, D, f("child", "pleased", x, 1), 1200);
  } else {
    await countAlong(X, D, walk, f);
    x = slotX(11) + BESIDE;
  }
  await room(X, D, f("child", "stand", x, -1), 900);
}

// The supper of the eve: the family behind the table of twelve.
async function supper(X, card) {
  const at = { gran: 42, ma: 72, child: 102, pa: 132 };
  const F_ = (who, p, d) => [who, p, at[who], d];
  const figs = { gran: F_("gran", "stand", 1), ma: F_("ma", "stand", -1), child: F_("child", "stand", 1), pa: F_("pa", "stand", -1) };
  const D = setRoom(X, card, figs, dishSet(12));
  const set = (list, ms, table) => { const f = { ...D.data.figs }; for (const [who, p, d] of list) f[who] = F_(who, p, d); return room(X, D, table ? { figs: f, table } : { figs: f }, ms); };
  await room(X, D, {}, 1200);
  // the grandmother lifts the first dish and passes it along; each takes a spoonful
  await set([["gran", "set0", 1]], 500);
  await set([["gran", "dish0", 1]], 700, { cloth: 1, hay: 1, dishes: 12, gone: 0 });
  const line_ = ["gran", "ma", "child", "pa"];
  for (let i = 0; i < 4; i++) {
    const a = line_[i];
    for (let k = 0; k < 2; k++) { await set([[a, "taste0", 1]], 350); await set([[a, "tasteUp0", 1]], 450); }
    await set([[a, "dish0", 1]], 300);
    if (i === 3) break;
    const b = line_[i + 1];
    await set([[b, "ready", -1]], 500);
    await set([[a, "ready", 1], [b, "dish0", -1]], 450);
    await set([[a, "stand", 1], [b, "dish0", 1]], 200);
  }
  // and back to its place, hand to hand
  for (let i = 3; i > 0; i--) {
    const a = line_[i], b = line_[i - 1];
    await set([[a, "dish0", -1], [b, "ready", 1]], 350);
    await set([[a, "ready", -1], [b, "dish0", 1]], 300);
    await set([[a, "stand", -1]], 60);
  }
  await set([["gran", "set0", 1]], 400);
  await set([["gran", "stand", 1]], 400, dishSet(12));
  // the grown-ups make room: two to the left end, the father to the right
  const where = { ...at }, step = (who, p, x, d) => ({ figs: (D.data.figs = { ...D.data.figs, [who]: [who, p, x, d] }) });
  const move = async (to, face) => {
    for (let k = 0, on = true; on; k++) {
      on = false;
      const figs_ = { ...D.data.figs };
      for (const who of Object.keys(to)) {
        const gap = to[who] - where[who], d = Math.sign(gap);
        where[who] += d * Math.min(5, Math.abs(gap));
        if (where[who] !== to[who]) on = true;
        figs_[who] = where[who] === to[who] ? [who, "stand", where[who], face[who]] : [who, `go${k % 2}`, where[who], d];
      }
      await room(X, D, { figs: figs_ }, 90);
    }
  };
  await move({ gran: 8, ma: 26, child: slotX(0) + BESIDE, pa: 188 }, { gran: 1, ma: 1, child: -1, pa: -1 });
  // the child counts to twelve with a finger; outside, three carollers go by
  let x = where.child;
  const walk = async (to, p) => { while (x !== to) { x += Math.sign(to - x) * Math.min(5, Math.abs(to - x)); await room(X, D, step("child", p, x, -1), 70); } };
  const passing = async () => {
    const wide = X.S.passers.w;
    for (let px_ = 32; px_ >= -wide; px_ -= 2) {
      if (D.dead) throw STOP;
      D.data.heads = px_;
      const el = firstBox(D)?.el.querySelector(".cb-passers");
      if (el) el.style.left = `${px_}px`; else DECOR.redraw(D);
      if (!(await X.run.sleep(110))) throw STOP;
    }
    await room(X, D, { heads: null }, 10);
  };
  await all(safe(() => countAlong(X, D, walk, step)), safe(() => X.run.sleep(2000).then((ok) => ok && passing())));
  await room(X, D, step("child", "stand", x, -1), 900);
}

// Christmas day: the roast in the middle, steam rising.
async function feast(X, card) {
  const { run, S } = X, at = { child: 34, pa: 60, gran: 122, ma: 148 };
  const F_ = (who, p, d) => [who, p, at[who], d];
  const figs = { child: F_("child", "stand", 1), pa: F_("pa", "stand", 1), gran: F_("gran", "stand", 1), ma: F_("ma", "stand", -1) };
  const plates = [1, 1, 1]; // the child's, the grandmother's, the mother's
  const tbl = () => ({ cloth: 1, hay: 1, dishes: 0, roast: 1, plates: plates.slice() });
  const D = setRoom(X, card, figs, tbl());
  const set = (list, ms, change) => {
    const f = { ...D.data.figs };
    for (const [who, p, d] of list) f[who] = F_(who, p, d);
    for (const [i, v] of change || []) plates[i] = v;
    return room(X, D, { figs: f, table: tbl() }, ms);
  };
  const steam = async () => { for (let i = 0; i < 18; i++) { const b = firstBox(D); if (b) rise(run, run.stage, S.steam, b.x + ROOM.table + 64 + (i % 3) * 8 - 8, b.y + ROOM.h - 26, { dx: 3, up: 22, ms: 1500, hold: 0.6 }); if (!(await run.sleep(900))) return false; } return true; };
  const carve = async (n) => { for (let i = 0; i < n; i++) await set([["pa", i % 2 ? "carve2" : "carve", 1]], 330); };
  const meal = async () => {
    await room(X, D, {}, 900);
    await carve(8);
    // the child takes its plate from the table, the father lays a slice on it
    await set([["child", "ask", 1]], 700, [[0, 0]]);
    await set([["pa", "serve", -1]], 700);
    await set([["pa", "stand", -1], ["child", "askSlice", 1]], 400);
    await set([["child", "askUp", -1]], 1600);
    await carve(4);
    await set([["child", "stand", 1]], 500, [[0, 2]]);
    // the mother's plate goes to the grandmother, who puts it down and gives hers
    await set([["ma", "ask", -1]], 500, [[2, 0]]);
    await set([["gran", "ready", 1]], 400);
    await set([["gran", "ask", 1], ["ma", "ready", -1]], 500);
    await set([["ma", "stand", -1]], 300);
    await carve(4);
    await set([["pa", "serve", 1], ["gran", "ask", -1]], 700);
    await set([["pa", "stand", 1], ["gran", "askSlice", 1]], 800);
    await set([["ma", "ready", -1]], 400);
    await set([["gran", "ready", 1], ["ma", "askSlice", -1]], 500);
    await set([["gran", "stand", 1]], 400);
    await set([["ma", "stand", -1]], 500, [[2, 2]]);
    await set([["child", "askUp", -1]], 1600, [[0, 0]]);
    await set([["child", "stand", 1]], 500, [[0, 2]]);
  };
  await all(safe(meal), safe(steam));
}

// ---- the house at rest: the grandmother passes behind the pane with a lamp
async function home(X) {
  const { run, D } = X;
  if (!(await run.sleep(1800))) return;
  passLamp(X, D, 6000);
  await run.sleep(7500);
}

// ---- one sequence
// Cards a scene fits on, the best first: room above, not the card itself.
function cardsFor(run, need, h) {
  const own = ownCard(run), cards = DECOR.forDecor(run.owner);
  const fit = byTop(cards, (c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.85);
  const roomy = fit.filter((c) => (c.room != null ? c.room : c.top - KEEP.y) >= h);
  const cost = (c) => blankCost(c, { w: Math.min(need, c.width), up: h, inset: 2, l: 0, r: 0 });
  return blankFirst(roomy.length ? roomy : fit, { w: need, up: h }).sort((a, b) => cost(a) - cost(b));
}
// A scene of walking figures: on a card (with its gate) or, with no card, along the bottom of the screen.
async function stage(X0, card, D, fn, o = {}) {
  const { run } = X0;
  if (card) {
    if (!(await run.settle(2500))) return false; // a dialog or a scroll since the scene began: no new pass
    const y = card.top - (card.cap ? 2 : 0);
    return castPass(run, { side: -1, legs: [{ c: card, x0: card.r - 14, x1: card.l + 14, y }] }, async (C, legs) => {
      if (!legs) return;
      const b = firstBox(D), x0 = b ? b.x : card.l;
      await fn({ ...X0, ...o, C, D, x0, y, end: card.r - 14, far: card.l + 14, street: false });
    });
  }
  return castPass(run, { side: -1, legs: null }, async (C) => {
    const row = { p: 100, s: 52 }, x0 = Math.round(innerWidth / 2 - 150);
    await fn({ ...X0, ...o, C, D: null, x0, row, y: innerHeight - FLOOR_LIFT, end: innerWidth - 18, far: 18, street: true, narrow: false, watch: false });
  });
}

async function show(run, ctx) {
  const S = thingArt(), diary = diaryOf(run, "sfBatran"), P = planOf(ctx, diary.st), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  // (the family coming home needs room for the gate beside the house)
  const back = P.scene === "home" && ctx.part === "day" && cell(ctx) < 2, need = back ? 160 : NEED[P.scene], h = P.scene === "lay" || P.scene === "supper" || P.scene === "feast" ? ROOM.h : 72;
  const cards = cardsFor(run, need, h);
  let card = cards[0] || null;
  diaryMark(diary, "turn", { ...diary.st.turn, [cell(ctx)]: P.turn + 1 });
  if (P.scene === "lay") diaryMark(diary, "lays", (diary.st.lays || 0) + 1);
  if (P.scene === "carol") diaryMark(diary, "carols", (diary.st.carols || 0) + 1);
  const decor = [], X = { run, S, ctx, P, look, decor, prints: null, people: [] };
  const roast = ctx.part === "day";
  run.stage.dataset.cbScene = card ? P.scene : "walk-" + P.walk;
  try {
    if (!card) {
      const fn = { carol, "elders-carol": elders, visit, carry }[P.walk];
      await stage(X, null, null, fn);
    } else if (P.scene === "lay" || P.scene === "supper" || P.scene === "feast") {
      await safe(() => ({ lay, supper, feast }[P.scene])(X, card));
      await run.sleep(600);
    } else if (P.scene === "home") {
      // (the gate stands beside the house from 160 px; a narrower card has the house alone)
      const beside = card.width >= 160, coming = back && beside;
      const D = setHouse(X, card, { w: beside ? 156 : 112, gx: beside ? 132 : null, house: true, roast, at: coming ? 0 : 0.4 });
      if (!(await run.sleep(900))) return;
      if (coming) { await stage(X, card, D, family); await run.sleep(3000); }
      else await home({ ...X, D });
    } else if (P.scene === "visit") {
      const D = setHouse(X, card, { w: 156, gx: 132, house: true, roast });
      if (!(await run.sleep(900))) return;
      await stage(X, card, D, visit);
      await run.sleep(600);
    } else {
      // two gates: the carols take them in turn
      // (a second card only where its band holds no words)
      const clear = (c) => blankCost(c, { w: Math.min(216, c.width), up: 64, inset: 2, l: 0, r: 0 }) === 0;
      const second = cards.find((c, i) => i > 0 && c.width >= need && c.el !== card.el && clear(c)) || null;
      let other = second;
      if (P.scene === "carol" && P.gate === "oldman" && second) { other = card; card = second; }
      else if (P.scene === "elders-carol" && second) { other = card; card = second; }
      const carolling = P.scene === "carol", row = rowOf(P.scene, card.width, P.storm), narrow = !!row.narrow;
      const porch = P.storm && row.house ? Math.min(row.w - PORCH_W * 2 - 4, row.p - 32) : null;
      const D = setHouse(X, card, { w: row.w, gx: row.gate, house: row.house, porch, roast });
      if (other && other.width >= 110) setHouse(X, other, { w: other.width >= 160 ? 156 : 112, gx: other.width >= 160 ? 132 : null, house: true, roast, at: 0.5, id: "batran-gate2" });
      if (porch != null) { D.data.porch = 1; DECOR.redraw(D); }
      setPrints(X, card);
      if (!(await run.sleep(900))) return;
      await stage(X, card, D, carolling ? carol : elders, { narrow, row, watch: !!row.watch });
      await run.sleep(600);
    }
  } finally {
    for (const e of decor) if (e && !e.dead) DECOR.retire(e);
    for (const e of run.stage.querySelectorAll("[data-cb-hole]")) e.remove();
  }
}

defineSeason({
  id: "craciunul-batran-ro",
  name: "Crăciun pe rit vechi",
  aka: ["Crăciunul bătrân", "Crăciunul pe stil vechi"],
  since: "0.3.7",
  cultures: ["romania"],
  date: DATE.fixed(1, 7),
  region: ["Maramureș", "Dobrogea"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    actor: { name: "a caroller", select: '[data-sf-actor="caroller"]' },
    decor: { name: "the gate", id: "batran-gate", min: 1 },
  },
  internals: { ART, thingArt, SHEET, OUT_AT, IF, TABLE_OF, sceneOf, planOf, wearOf, walkOf, rowOf, NEED, WHO },
});
