// alla-helgons-dag-se: Alla helgons dag, the Saturday from 31 October (visitors bring a small candle to a plain churchyard, stand a moment and go; the lights stay and gather until evening)
//
// A quiet day for the dead: no names, letters or crosses on a stone, nothing
// of Halloween, no smile and no tears. The order of the visitors, the woman at
// the gate, the candle's white base and the weather are the show's own.

// ---- art
const AH_PAL = {
  ...PAL,
  // coats (old man, old woman, the couple, father, child) and their arms
  1: "#6d4c33", 2: "#7a2630", 3: "#2f4f8c", 4: "#3d6a43", 5: "#6b6e76", 6: "#e6bb2e",
  A: "#8a6445", B: "#99343f", C: "#4268ad", D: "#528757", E: "#878b94", F: "#f4d254",
  s: "#f3c39c", M: "#9a6440", Z: "#ecebe6", L: "#171310", H: "#d9b36a", J: "#4a3426", N: "#a8a8ae", b: "#8b5a2e",
  K: "#1d1a1c", q: "#8a4a44", t: "#33333b", Y: "#2a2422", T: "#77787f", P: "#3f3a36", G: "#4a4f63", R: "#8f8aa8",
  I: "#dcd6c6", // a shirt under an open coat
  k: "#94876f", // the flat cap
  g: "#9a7058", // the thin frame of his spectacles
  7: "#35767c", 8: "#4f9298", // the old man's rain coat and its sleeves
  // the candle, the flowers, the stick
  w: "#f4f2ea", y: "#ffe27a", O: "#ff9a2a", e: "#4f8a4a", p: "#efb7c8", c: "#f7f0d8", m: "#7a5534",
  // stones, wall, birch, leaves, snow
  h: "#9a9c9f", i: "#b9bbbd", j: "#74767b", x: "#57595d", W: "#e9e7e0", X: "#46403c", z: "#d8a62c",
  Q: "#f6f9fd", S: "#8ea3c0", v: "#bcd6ea",
};
const CHURCH_PAL = { ...AH_PAL, U: "#c3bfc0", V: "#8a6f72", K: "#46434f", L: "#ffd36b", C: "#4a4450", n: "#f4f7fb", o: "#514c58" };

const CANDLE = ["..y..", ".yOy.", ".www.", ".www."];
// A bunch lying on its side, the blooms at one end and the stems at the other.
const FLOWERS = ["cpc....", "pcpeee.", ".cp..ee"];

// ---- the people: 31 x 31, the body's middle in column 15, the feet on row 30; u forward, v up
const W = 31, HT = 31, MID = 15;
const WHO = {
  om: { coat: "1", arm: "A", hair: "Z", skin: "s", hat: "cap", glasses: true, big: true },
  ow: { coat: "2", arm: "B", hair: "Z", skin: "s", hat: "hat", bun: true, big: true, skirt: true, stick: true },
  cw: { coat: "3", arm: "C", hair: "L", skin: "M", big: true, long: true },
  cm: { coat: "4", arm: "D", hair: "H", skin: "s", big: true, beard: true },
  fa: { coat: "5", arm: "E", hair: "J", skin: "s", big: true, temples: true },
  ch: { coat: "6", arm: "F", hair: "b", skin: "s", big: false, child: true },
};
function person(who, v, o) {
  const k = WHO[who], g = grid(W, HT), [P] = pen(g);
  const set = (u, h, ch) => P(MID + u, HT - 1 - h, ch);
  const row = (u0, u1, h, ch) => { for (let u = u0; u <= u1; u++) set(u, h, ch); };
  const seg = (a, b, ch) => line(g, MID + a[0], HT - 1 - a[1], MID + b[0], HT - 1 - b[1], ch);
  const paste = (rows, u, h) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") set(u - (r.length >> 1) + i, h + rows.length - 1 - j, ch); }));
  const rain = v.includes("Rain"), cold = v.includes("Cold"), hot = v === "Hot", wind = v.includes("Wind");
  const oilskin = rain && who === "om"; // a plain rain coat, neither brown nor black
  const coat = oilskin ? "7" : k.coat, sleeve = oilskin ? "8" : k.arm;
  const bent = o.bent || 0;
  const hip = (k.big ? 8 : 4) - bent, sh = (k.big ? 15 : 9) - bent - (o.bent ? 1 : 0), neck = sh + 1;
  const lean = o.lean || 0;
  const skin = k.skin, glove = cold ? "G" : skin;
  const hand = (p) => { row(p[0], p[0] + 1, p[1], glove); row(p[0], p[0] + 1, p[1] - 1, glove); };
  const limb = (to, ch) => {
    const from = [lean, sh - 1];
    const el = [Math.round((from[0] + to[0]) / 2) - (to[1] < sh - 3 ? 1 : 0), Math.round((from[1] + to[1]) / 2) - 1];
    for (const dv of [0, -1]) { seg([from[0], from[1] + dv], [el[0], el[1] + dv], ch); seg([el[0], el[1] + dv], [to[0], to[1] + dv], ch); }
  };
  const rest = [k.big ? 3 : 2, hip + 1];
  const bh = o.b || [-rest[0] - 1, rest[1]], fh = o.h || rest.slice();
  if (!k.child && o.stick) { for (let y = 0; y <= o.stick[1]; y++) set(o.stick[0], y, "m"); set(o.stick[0] + 1, o.stick[1], "m"); }
  limb(bh, sleeve);
  hand(bh);
  // legs and shoes
  const leg = (u, up = 0) => { for (let y = 1 + up; y <= hip; y++) row(u, u + 1, y, k.skirt || k.child ? "P" : "t"); row(u, u + 2, up, "Y"); };
  if (bent) { row(-2, 2, hip, "t"); row(2, 3, hip - 1, "t"); for (let y = 1; y < hip - 1; y++) { row(1, 2, y, "t"); row(-3, -2, y, "t"); } row(-3, -1, 0, "Y"); row(1, 4, 0, "Y"); }
  else {
    const step = { w0: [2, -4], w1: [0, -2], w2: [-4, 2], w3: [-2, 0] }[o.legs] || [0, -3];
    leg(step[1], o.legs === "w1" ? 1 : 0); leg(step[0], o.legs === "w3" ? 1 : 0);
  }
  // the coat
  const hem = hip - (k.big ? 3 : 1);
  for (let y = Math.max(1, hem); y <= sh; y++) {
    const t = (sh - y) / Math.max(1, sh - hem), half = (k.big ? 3 : 2) + (t > 0.6 && (k.skirt || k.child) ? 1 : 0), s = Math.round(lean * Math.max(0, y - hip) / Math.max(1, sh - hip));
    row(-half + s, half + s - (y === sh ? 1 : 0), y, coat);
    if (hot) row(s + half - 2, s + half - 1, y, "I");
    if (wind && y < hem + 4) { const n = 4 - (y - hem); if (o.flare > 0) row(half + s, half + s + n, y, coat); else row(-half + s - n, -half + s, y, coat); }
  }
  if (!hot) { set(lean + 1, sh - 2, sleeve); set(lean + 1, sh - 5 > hem ? sh - 5 : sh - 3, sleeve); }
  // the head
  const hu = lean + (o.head ? o.head[0] : 0), hv = neck + 1 + (o.head ? o.head[1] : 0), turn = o.turn ? -1 : 1;
  const R = k.big ? [[-2, 2], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-2, 2]] : [[-2, 2], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-2, 2]];
  const top = R.length - 1;
  const hs = (du, y, ch) => set(hu + du * turn, hv + y, ch);
  const hr = (a, b, y, ch) => { for (let u = a; u <= b; u++) hs(u, y, ch); };
  if (cold) { row(lean - 2, lean + 2, neck, "R"); row(lean - 2, lean + 2, sh, "R"); for (let y = sh - 4; y < sh; y++) row(lean + 1, lean + 2, y, "R"); }
  R.forEach(([a, b], y) => hr(a, b, y, skin));
  row(lean - 1, lean + 1, neck, skin);
  hr(-2, 2, top, k.hair); hr(-3, 2, top - 1, k.hair);
  for (let y = 2; y < top - 1; y++) hr(-3, -2, y, k.hair);
  if (k.temples) { hs(-1, top - 3, "N"); hs(-2, top - 3, "N"); hs(-2, top - 2, "N"); }
  if (k.long) for (let y = -1; y < top; y++) hr(-4, -2, y, k.hair);
  if (k.bun) { hr(-5, -4, 3, k.hair); hr(-5, -4, 2, k.hair); }
  if (k.child) { hr(-4, -3, 1, k.hair); hr(-4, -3, 2, k.hair); hr(1, 2, top - 1, k.hair); }
  const eye = (k.big ? 3 : 2) - (o.down ? 1 : 0);
  hs(0, eye, "K"); hs(2, eye, "K"); hs(1, 1, "q");
  // thin frames beside and between the eyes; skin shows all round them
  if (k.glasses) { if (!rain) hs(-2, eye, "g"); hs(-1, eye, "g"); hs(1, eye, "g"); }
  if (k.beard) { hr(-1, 3, 0, "H"); hs(-2, 1, "H"); hs(-1, 1, "H"); hs(0, 1, "H"); hs(2, 1, "H"); hs(3, 1, "H"); hr(0, 2, -1, "H"); }
  if (rain) { // the hood, up and well back: the whole face stays open
    hr(-2, 2, top - 1, who === "om" ? skin : k.hair);
    for (let y = 0; y < top; y++) hr(-2, -2, y, y < 2 ? skin : k.long || k.child ? k.hair : skin);
    hr(-3, 2, top + 1, coat); hr(-4, 3, top, coat); hr(-4, -3, top - 1, coat);
    for (let y = 0; y < top - 1; y++) hr(-4, -3, y, coat);
    row(lean - 3, lean - 1, neck, coat);
  } else if (k.child) { hr(-5, -4, 0, k.coat); hr(-5, -3, -1, k.coat); } // the hood lies on her back
  // a hat or cap on the head
  const capAt = (u, h) => { row(u - 3, u + 3, h, "k"); row(u - 2, u + 1, h + 1, "k"); set(u + 4 * turn, h, "k"); };
  if (!rain && !hot && o.cap !== "off") {
    if (k.hat === "cap") capAt(hu, hv + top);
    if (k.hat === "hat") { row(hu - 4, hu + 4, hv + top, "T"); row(hu - 2, hu + 2, hv + top + 1, "T"); row(hu - 2, hu + 2, hv + top + 2, "T"); row(hu - 2, hu + 2, hv + top + 1, "j"); }
  }
  // things, then the near arm over them
  if (o.candle) paste(CANDLE, o.candle[0], o.candle[1]);
  if (o.flowers) paste(FLOWERS, o.flowers[0], o.flowers[1]);
  if (o.elbow) { // the arm raised to the cap: elbow out and low, the forearm straight up
    for (const dv of [0, -1]) seg([lean, sh - 1 + dv], [o.elbow[0], o.elbow[1] + dv], sleeve);
    for (const du of [0, -1]) seg([o.elbow[0] + du, o.elbow[1]], [fh[0] + 1 + du, fh[1] - 1], sleeve);
  } else limb(fh, sleeve);
  hand(fh);
  if (o.b2) hand(o.b2);
  if (o.flowers && o.fover) paste(FLOWERS, o.flowers[0], o.flowers[1]);
  if (o.capHeld && k.hat === "cap" && !rain && !hot) { const [u, h] = o.capHeld; row(u - 2, u + 4, h, "k"); row(u - 1, u + 3, h + 1, "k"); row(u, u + 2, h + 2, "k"); hand([u - 2, h]); }
  return out(g);
}

// The poses of each, by name. Every figure has every name.
function poses(who) {
  const k = WHO[who], big = k.big;
  const hip = big ? 8 : 4;
  const stickAt = (u) => (k.stick ? [u, 10] : null);
  const back = k.stick ? [-6, 10] : null; // the hand on the stick
  const P = {};
  const swing = [[3, -5], [2, -4], [-1, -2], [1, -4]];
  const carryH = big ? [5, 10] : [4, 6], carryC = big ? [8, 10] : [7, 6];
  const bunchH = big ? [-7, 8] : [-5, 5], bunch = big ? [-7, 5] : [-5, 2];
  const set1 = (extra) => ({ bent: big ? 2 : 1, lean: 2, head: [1, -1], down: true, h: big ? [6, 5] : [4, 3], candle: big ? [8, 3] : [5, 2], ...extra });
  const things = {
    "": (i) => ({ h: k.stick ? [3, hip + 1] : [swing[i][0], hip + 1], b: back || [swing[i][1], hip + 1], stick: stickAt(-6) }),
    c: () => ({ h: carryH, candle: carryC, b: back || undefined, stick: stickAt(-6) }),
    cf: () => ({ h: carryH, candle: carryC, b: bunchH, flowers: bunch, stick: stickAt(-6) }),
    f: () => ({ b: bunchH, flowers: bunch }),
    // in a storm: bent into the wind, a shoulder to it, the candle held close
    s: () => ({ lean: big ? 4 : 2, head: [1, -2], down: true, h: big ? [4, 10] : [2, 6], candle: big ? [7, 11] : [5, 7], b: back || [3, hip + 2], stick: stickAt(-6) }),
    sf: () => ({ ...things.s(), b: bunchH, flowers: bunch }),
    jf: (i) => ({ h: [6, 8], b: [swing[i][1], hip + 1] }), // hand in hand, the near hand held
    jb: (i) => ({ b: [-6, 8], h: [swing[i][0], hip + 1] }),
  };
  for (const [name, f] of Object.entries(things)) {
    for (let i = 0; i < 4; i++) P[`${name}w${i}`] = { legs: `w${i}`, ...f(i) };
    P[`${name}st`] = { ...f(2), legs: "s" };
  }
  P.jfst = { h: [6, 8] };
  P.jbst = { b: [-6, 8] };
  P.look = { b: [-6, 8], turn: true };
  P.lookf = { h: [6, 8], turn: true };
  P.bow = { lean: 1, head: [2, -2], down: true, b: back || undefined, stick: stickAt(-6), h: [2, hip + 1] };
  P.jfbow = { lean: 1, head: [2, -2], down: true, h: [6, 8] };
  P.jbbow = { lean: 1, head: [2, -2], down: true, b: [-6, 8], h: [2, hip + 1] };
  // no place left: the head bowed, the candle still in the hand
  P.cbow = { ...P.bow, h: carryH, candle: carryC };
  P.sbow = { ...things.s(), head: [2, -2], h: big ? [4, 9] : [2, 4], candle: big ? [7, 10] : [5, 5] };
  // setting the candle down: stooping, the candle down on the ground, the hand still beside it
  const gu = big ? 8 : 5, low = big ? { bent: 4, lean: 4, head: [2, -2], down: true } : { bent: 1, lean: 3, head: [1, -2], down: true };
  const keep = back ? { b: [-3, 6], stick: [-3, 7] } : {};
  P.set1 = set1({ ...keep });
  P.set2 = { ...low, ...keep, h: [gu - 2, 3], candle: [gu, 0] };
  P.beside = { ...low, ...keep, h: big ? [gu - 4, 4] : [gu - 2, 3] };
  P.set1f = set1({ b: big ? [-4, 9] : [-3, 6], flowers: big ? [-6, 7] : [-5, 3] });
  P.set2f = { ...P.set2, b: [-3, 5], flowers: [-6, 3] };
  P.besidef = { ...P.beside, b: [-3, 5], flowers: [-6, 3] };
  P.nudge = { ...low, h: [gu, 3] };
  // the flowers, in the near hand, down to the foot of the stone
  P.lay1 = { lean: 2, head: [1, -1], down: true, h: [7, 9], flowers: [8, 6], fover: true };
  P.lay2 = { ...low, h: [6, 3], flowers: [8, 0], fover: true };
  P.laid = { ...low, h: [5, 5] };
  // the old man's cap
  P.cap1 = { h: [5, 22], elbow: [7, 15] };
  P.cap2 = { cap: "off", h: [5, 12], capHeld: [7, 12] };
  P.capbow = { cap: "off", lean: 1, head: [1, -2], down: true, h: [5, 10], b: [2, 9], capHeld: [8, 10] };
  // with the candle still with him: the other hand holds it at the chest
  const held = { b: [3, 10], b2: [4, 10], candle: [6, 11] };
  P.hold = { ...held, h: [6, 9] };
  P.hcap1 = { ...held, h: [5, 22], elbow: [7, 15] };
  P.hcap2 = { ...held, cap: "off", h: [3, 7], capHeld: [5, 7] };
  P.hcapbow = { ...held, cap: "off", lean: 1, head: [1, -2], down: true, h: [3, 5], capHeld: [6, 5] };
  if (who !== "om") P.cap1 = P.cap2 = P.capbow = P.hold = P.hcap1 = P.hcap2 = P.hcapbow = { ...P.st }; // only he has a cap to take off
  P.wall = { lean: 2, h: [9, 10], b: [-4, 9] };
  P.wallb = { lean: 2, head: [1, -1], down: true, h: [9, 10], b: [-4, 9] };
  // the old woman at the gate, both hands on her stick
  const two = { h: [5, 12], b2: [4, 9], b: [3, 9], stick: [6, 12] };
  P.hs = { ...two };
  P.look0 = { ...two, lean: 2, head: [2, -2], down: true };
  P.look1 = { ...two, head: [0, 0] };
  P.look2 = { ...two, lean: -1, head: [-2, 1] };
  P.nod = { ...two, lean: 2, head: [3, -3], down: true };
  if (who !== "ow") for (const n of ["hs", "look0", "look1", "look2", "nod"]) P[n] = { ...P.st }; // only she stands at the gate
  return P;
}
const VARIANTS = ["", "Rain", "Cold", "RainCold", "Snow", "SnowCold", "Hot", "Wind", "WindCold"];
const BASE_NAMES = Object.keys(poses("om"));
const NAMES = [...BASE_NAMES, ...BASE_NAMES.map((n) => `${n}<`)]; // "<": the coat blown forward (facing into the wind's way)
const framesOf = (who, v) => {
  const Po = poses(who), base = BASE_NAMES.map((n) => person(who, v, { ...Po[n], flare: -1 }));
  return [...base, ...(v.includes("Wind") ? BASE_NAMES.map((n) => person(who, v, { ...Po[n], flare: 1 })) : base)];
};
const FRAMES = Object.fromEntries(Object.keys(WHO).flatMap((who) => VARIANTS.map((v) => [`${who}${v}`, framesOf(who, v)])));
// Snow on hats and shoulders: white, with a pale blue-grey rim above it.
const rimmed = (frames) => snowTop(frames, { rel: true, maxRow: 9, skip: "sMKqgvT" }).map((f) => f.map((r, y) => [...r].map((ch, x) => (ch === "." && (f[y + 1] || "")[x] === "n" ? "S" : ch)).join("")));

// ---- the place
const stoneRows = (w, h, wet, snow) => {
  const g = grid(w, h);
  for (let y = 0; y < h; y++) {
    const cut = y === 0 ? 2 : y === 1 ? 1 : 0;
    for (let x = cut; x < w - cut; x++) px(g, x, y, wet ? (x === w - 1 - cut || y === h - 1 ? "x" : "j") : x === w - 1 - cut || y === h - 1 ? "j" : x === cut || y === 0 ? "i" : "h");
  }
  if (wet) for (const [x, y] of [[2, 2], [w - 3, 3], [3, h - 3]]) px(g, x, y, "v");
  if (snow) { hl(g, 2, w - 3, 0, "Q"); hl(g, 1, w - 2, 1, "Q"); }
  return out(g);
};
const STONES = [[9, 7], [8, 9], [10, 6], [8, 8]]; // art px: width, height
// A tile of the low wall, its top row the coping.
const wallTile = (snow) => {
  const g = grid(16, 10), [, H] = pen(g);
  H(0, 15, 0, snow ? "Q" : "x"); H(0, 15, 1, snow ? "Q" : "i"); H(0, 15, 2, "x");
  for (let y = 3; y < 10; y++) H(0, 15, y, "h");
  H(0, 15, 5, "j"); H(0, 15, 8, "j");
  for (const [x, y] of [[4, 3], [4, 4], [11, 6], [11, 7], [2, 6], [2, 7], [13, 3], [13, 4], [7, 9]]) px(g, x, y, "j");
  H(6, 8, 3, "i"); H(13, 15, 6, "i");
  return out(g);
};
const postRows = (snow) => {
  const g = grid(5, 15), [, H] = pen(g);
  H(0, 4, 0, snow ? "Q" : "."); H(0, 4, 1, snow ? "Q" : "i"); H(0, 4, 2, "i");
  for (let y = 3; y < 15; y++) H(0, 4, y, y % 4 === 0 ? "j" : "h");
  return out(g);
};
const BW = 26, BH = 46;
// One bare birch: a white trunk with short dark marks, thin bare twigs; lean px at the top.
const birchRows = (lean, snow) => {
  const g = grid(BW, BH), at = (x, y) => [x - Math.round(lean * ((BH - 1 - y) / (BH - 1)) ** 2), y];
  const L = (x0, y0, x1, y1, ch) => line(g, ...at(x0, y0), ...at(x1, y1), ch);
  for (const [x0, y0, x1, y1] of [[13, 30, 6, 22], [6, 22, 4, 14], [8, 24, 3, 22], [13, 24, 20, 16], [20, 16, 23, 9], [18, 18, 23, 18], [13, 17, 8, 10], [8, 10, 7, 4], [13, 12, 18, 6], [18, 6, 19, 2], [13, 8, 11, 1], [5, 17, 2, 16], [21, 13, 18, 9]]) L(x0, y0, x1, y1, "X");
  for (let y = 6; y < BH; y++) { const [x, yy] = at(12, y); px(g, x + 1, yy, "W"); if (y > 14) px(g, x + 2, yy, "W"); if (y > 30) px(g, x, yy, "W"); }
  for (const [x, y, n] of [[13, 41, 2], [12, 35, 1], [14, 29, 1], [13, 23, 2], [14, 18, 1], [12, 44, 1], [13, 13, 1]]) for (let i = 0; i < n; i++) { const [a, b] = at(x + i, y); px(g, a, b, "X"); }
  if (snow) for (let x = 0; x < BW; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < 24) px(g, x, y, "Q"); }
  return out(g);
};
const churchArt = (lit, fog, snow) => {
  let rows = churchRows(30, 22, { nave: 6 });
  if (lit || fog) rows = rows.map((r) => r.replace(/K/g, "L"));
  if (snow) rows = roofSnow(rows, "V", 3);
  if (fog) rows = rows.map((r) => r.replace(/[^L]/g, "."));
  return rows;
};
const LEAF = ["zz.", ".zz"];
const TWIGS = ["mm......zz...........zz......", "..mmm...zzz..mm.....zz..mm...", ".....mm........mmmm.......mmm"];
const BREATH = [".QQQ.", "QQQQQ", ".QQQ."];

const art = (frames, o) => ({ frames, pal: AH_PAL, ...o });
const bare = (rows) => art([rows], { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(FRAMES).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.keys(WHO).flatMap((who) => ["Snow", "SnowCold"].map((v) => [`${who}${v}Top`, art(rimmed(FRAMES[`${who}${v}`]), { ring: false })]))),
  ...Object.fromEntries(STONES.flatMap(([w, h], i) => ["", "Wet", "Snow"].map((m) => [`stone${i}${m}`, art([stoneRows(w, h, m === "Wet", m === "Snow")])]))),
  candle: art([CANDLE]), flowers: art([FLOWERS]), flowersL: art([FLOWERS.map((r) => [...r].reverse().join(""))]),
  wall: bare(wallTile(false)), wallSnow: bare(wallTile(true)),
  post: art([postRows(false)]), postSnow: art([postRows(true)]),
  birch: art([birchRows(0, false)]), birchSnow: art([birchRows(0, true)]), birchWind: art([birchRows(4, false)]), birchStorm: art([birchRows(8, false)]),
  ...Object.fromEntries([["church", false, false, false], ["churchLit", true, false, false], ["churchSnow", false, false, true], ["churchSnowLit", true, false, true], ["churchFog", true, true, false]].map(([n, l, f, s]) => [n, { frames: [churchArt(l, f, s)], pal: CHURCH_PAL, ring: !f }])),
  leaf: art([LEAF]), twigs: bare(TWIGS), breath: art([BREATH], { pal: { ...AH_PAL, o: "#7f93ad" } }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
function sceneOf(ctx) {
  if (smallHours(ctx)) return ["empty"];
  return ctx.phase === "night" ? ["glow", "visit"] : ["visit"];
}
// The lights a part of the day starts with, on a full card and on a small one.
const BASE_LIGHTS = { small: [0, 0], dawn: [0, 0], morning: [1, 1], afternoon: [3, 2], dusk: [5, 3], night: [7, 4] };
const partOf = (ctx) => (smallHours(ctx) ? "small" : ctx.phase);
const CAP = [9, 5]; // the places: a full card, a small one
// The record's lights (keys: a place, "t" the child's beside it) filled up to n in the places' fixed order.
function fill(lights = [], n, cap = 9) {
  const list = lights.slice();
  for (let i = 0; list.length < Math.min(n, cap) && i < cap; i++) if (!list.includes(`${i}`)) list.push(`${i}`);
  return list;
}
const freePlace = (lights, cap) => { for (let i = 0; i < cap; i++) if (!lights.includes(`${i}`)) return i; return -1; };
const VISITORS = ["oldman", "couple", "father", "oldwoman"];
function planOf(ctx, st = {}, narrow = false) {
  const part = partOf(ctx), f = ctx.family, rain = f === "rain" || f === "storm", snow = f === "snow";
  const hot = !rain && !snow && ctx.temperature != null && ctx.temperature >= 25, cold = ctx.band === "freezing" && !hot;
  const wind = !rain && !snow && !hot && windOf(ctx) >= 2;
  const variant = hot ? "Hot" : wind ? `Wind${cold ? "Cold" : ""}` : `${rain ? "Rain" : snow ? "Snow" : ""}${cold ? "Cold" : ""}`;
  const scenes = sceneOf(ctx);
  const scene = scenes[(st.turn || 0) % scenes.length];
  const n = narrow ? 1 : 0;
  const lights = fill(st.lights, BASE_LIGHTS[part][n], CAP[n]);
  const flowers = (st.flowers || []).slice();
  if (["afternoon", "dusk", "night"].includes(part) && !flowers.length) flowers.push("base");
  return {
    part, scene, scenes, visitor: VISITORS[(st.n || 0) % VISITORS.length], lights, flowers, variant,
    rain, snow, hot, cold, storm: f === "storm", fog: f === "fog", wind: f === "storm" ? 2 : wind || windOf(ctx) >= 2 ? 1 : 0,
    lit: part !== "small" && (ctx.phase === "dusk" || ctx.phase === "night"), glow: ctx.phase === "night" ? 0.95 : ctx.phase === "dusk" ? 0.8 : 0.4,
  };
}
// The churchyard on a card w px wide (pure), px from its left: the gateway at
// the left end, the stones, the places of the lights; null under 200 px.
function stageOn(w) {
  if (w < 200) return null;
  const narrow = w < 260, span = w - 54;
  const stones = (narrow ? [0.28, 0.64] : [0.14, 0.36, 0.58, 0.8]).map((t) => Math.round(50 + span * t));
  // how far from its stone a candle stands: room for the flowers between them
  const off = Math.max(17, Math.min(25, Math.round((stones[1] - stones[0]) / 2) - 9));
  const at = narrow ? [[0, -1], [1, -1], [0, 1], [1, 1]] : [[1, -1], [2, -1], [0, 1], [3, -1], [1, 1], [2, 1], [0, -1], [3, 1]];
  const places = at.map(([s, side]) => ({ stone: s, side, x: stones[s] + off * side }));
  const [a, b] = narrow ? [0, 1] : [1, 2];
  places.push({ stone: a, side: 1, x: Math.round((stones[a] + stones[b]) / 2) });
  return { narrow, w, gate: 2, wall: 46, ix: 30, stones, places, birch: Math.round((stones[a] + stones[b]) / 2) + 3, church: narrow ? w - 34 : Math.round(w * 0.74) };
}
const lightX = (at, key) => { const p = at.places[parseInt(key, 10)]; return p.x + (key.endsWith("t") ? 10 * p.side : 0); };
// Flowers lie on the ground at a stone's foot, beside it, never on its face.
// f: "stone:side:facing" of who laid them, or "base" (there before the visitors).
const flowerKey = (at, f) => (f === "base" ? [at.narrow ? 0 : 1, -1, 1] : f.split(":").map(Number));
const flowerX = (at, f) => { const [i, side] = flowerKey(at, f); return at.stones[i] + side * (STONES[i][0] + 5); };

// ---- the decoration
const YARD = { id: "ah-yard" };
const UP = 98, SINK = 8; // the box: px above the card's edge (the birch), and into it (reflections)
// The things standing on the ground: what people walk behind.
function ground(s, at) {
  const S = sprites(), m = s.rain ? "Wet" : s.snow ? "Snow" : "";
  return [
    ...at.stones.map((x, i) => ({ id: `stone${i}`, sp: S[`stone${i}${m}`], x })),
    ...s.flowers.map((f, i) => ({ id: `flowers${i}`, kind: "flowers", sp: flowerKey(at, f)[2] < 0 ? S.flowersL : S.flowers, x: flowerX(at, f) })),
    ...s.lights.map((key) => ({ id: `light${key}`, kind: "light", sp: S.candle, x: lightX(at, key) })),
  ];
}
const stateOf = (P, leaf) => JSON.stringify({ lights: P.lights, flowers: P.flowers, rain: P.rain, snow: P.snow, fog: P.fog, wind: P.wind, lit: P.lit, glow: P.glow, leaf: !!leaf });
function drawYard(box) {
  const S = sprites(), c = box.card, s = JSON.parse(box.data.s), at = stageOn(c.width);
  if (!at) return void (box.el.innerHTML = "");
  const x0 = c.l - box.x, floor = box.h - SINK - (c.cap ? 2 : 0) + 2;
  const put = (sp, x, attrs, up = 0, style = "") => frameHtml(sp, 0, x0 + x - sp.w / 2, floor - sp.h - up, { attrs, style });
  const church = s.fog ? S.churchFog : S[`church${s.snow ? "Snow" : ""}${s.lit ? "Lit" : ""}`];
  const birch = s.wind > 1 ? S.birchStorm : s.wind ? S.birchWind : s.snow ? S.birchSnow : S.birch;
  let html = put(church, at.church, `data-church="${s.fog ? "windows" : "whole"}"${s.lit ? " data-lit" : ""}`, 16);
  html += put(birch, at.birch, `data-birch${s.wind > 1 ? '="storm"' : s.wind ? '="wind"' : ""}`, 0, s.fog ? "opacity:.45;" : "");
  const wall = s.snow ? S.wallSnow : S.wall;
  let run = "";
  for (let x = at.wall; x < c.width - 2; x += wall.w) run += `<div style="position:absolute;left:${x0 + x}px;top:${floor - wall.h}px;width:${Math.min(wall.w, c.width - 2 - x)}px;height:${wall.h}px;overflow:hidden"><img alt="" src="${wall.url}" width="${wall.w}" height="${wall.h}" style="${PIXEL_IMG}"></div>`;
  const post = s.snow ? S.postSnow : S.post;
  html += `<div data-wall style="position:absolute;inset:0;${s.fog ? "opacity:.6;" : ""}">${run}${put(post, at.gate + 7, "data-post")}${put(post, at.wall + 4, "data-post")}</div>`;
  if (s.wind) html += put(S.twigs, Math.round(c.width * 0.45), "data-twigs") + put(S.twigs, Math.round(c.width * 0.8), "data-twigs");
  for (const g of ground(s, at)) {
    if (g.kind === "light") {
      const cx = x0 + g.x;
      if (s.snow) html += `<div data-ring style="position:absolute;left:${cx - 10}px;top:${floor - 5}px;width:20px;height:7px;border-radius:50%;background:rgba(62,60,66,.75)"></div>`;
      if (s.rain) html += `<div data-reflect style="position:absolute;left:${cx - 3}px;top:${floor - 1}px;width:6px;height:7px;background:linear-gradient(rgba(255,190,80,.9),rgba(255,190,80,0))"></div>`;
      if (s.fog) html += `<div data-disc style="position:absolute;left:${cx - 13}px;top:${floor - 20}px;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle,rgba(255,206,110,.8) 0,rgba(255,206,110,.45) 55%,rgba(255,206,110,0) 74%)"></div>`;
      html += steadyGlowHtml(30, cx, floor - 9, { opacity: s.glow, bg: "radial-gradient(circle,rgba(255,200,90,.95) 0,rgba(255,170,60,.45) 35%,rgba(255,150,40,0) 70%)" });
    }
  }
  for (const g of ground(s, at)) html += put(g.sp, g.x, `data-thing="${g.id}"${g.kind ? ` data-${g.kind}` : ""}`);
  if (s.leaf) html += put(S.leaf, at.birch - 16, "data-fallen");
  box.el.innerHTML = html;
}
function yardFor(run, make) {
  const st = run.ah || (run.ah = {});
  if (!st.d || st.d.dead) {
    const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 80), spot = { w: 260, up: 70 };
    let pool = upperCards(cards, 260, 0.9);
    if (!pool.length) pool = upperCards(cards, 200, 0.9);
    const under = (c) => inkCost(c, c.l, c.width, 40) / c.width;
    pool = blankFirst([...pool].sort((a, b) => under(a) - under(b)), spot);
    if (!pool.length) return null;
    const chosen = pool.find((c) => c.el === st.el) || pool[0], el = chosen.el;
    st.el = el;
    st.d = run.decorate({
      id: YARD.id, zone: "top", h: UP + SINK, inset: 0, sink: SINK,
      data: { s: make(chosen.width < 260), el },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: drawYard, grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  }
  return st.d;
}
// Change what stands on the ground in the moment the hand does it.
function change(X, o) {
  const d = X.d;
  if (!d || d.dead) return;
  d.data.s = JSON.stringify({ ...JSON.parse(d.data.s), ...o });
  DECOR.redraw(d);
}

// ---- the figures
const FR = (name) => NAMES.indexOf(name);
// every person is a "visitor" (written out for the self-test conformance check)
const VISITOR = { name: "visitor" };
// Whether this pose's coat is the one blown forward: the wind blows to the left of the screen.
const nameFor = (X, name, d) => (X.P.wind && d < 0 ? `${name}<` : name);
function fig(X, who) {
  const { C, S, run, P, look } = X, sheet = `${who}${P.variant}`;
  const a = C.actor(S[sheet], VISITOR.name, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false, strips: S[`${sheet}Top`] ? { snow: S[`${sheet}Top`] } : {} });
  } });
  a.who = who;
  Object.assign(a.el.dataset, { who, variant: P.variant });
  a.el.style.opacity = "0";
  if (P.cold) breathe(X, a);
  return a;
}
// A quiet breath at the mouth every two seconds, while the figure is seen.
function breathe(X, a) {
  const { run, S, C } = X;
  const tick = () => {
    if (run.dead || C.halted || C.done) return;
    if (!a.hush && a.el.isConnected && shown(a.el) && +getComputedStyle(a.el).opacity > 0.9) {
      const p = actorAt(a.el);
      if (p) {
        const sp = S.breath, el = document.createElement("img");
        Object.assign(el, { alt: "", src: sp.url, width: sp.w, height: sp.h });
        el.dataset.breath = "";
        a.puff = el;
        el.style.cssText = `position:absolute;left:0;top:0;${PIXEL_IMG};opacity:0`;
        run.stage.appendChild(el);
        const low = a.el.dataset.pose === "look0"; // the head forward and down: the puff goes with it
        const up = (a.who === "ch" ? 26 : 40) - (a.el.dataset.low ? 10 : 0) - (low ? 4 : 0), ahead = low ? 22 : 14;
        const at = `translate(${Math.round(p.x + p.d * ahead - sp.w / 2)}px,${Math.round(p.y - up)}px)`;
        run.fx(el, [{ transform: at, opacity: 0 }, { transform: at, opacity: 0.95, offset: 0.25 }, { transform: `${at} translate(${p.d * 5}px,-3px) scale(1.3)`, opacity: 0 }], { duration: 1200, fill: "both" });
        run.later(1200, () => el.remove());
      }
    }
    run.later(2000, tick);
  };
  run.later(900, tick);
}
function pose(X, a, name, d = a.d) {
  a.el.dataset.pose = name;
  if (/^(set|beside|nudge|lay|laid)/.test(name)) a.el.dataset.low = "1"; else delete a.el.dataset.low;
  X.C.pose(a, FR(nameFor(X, name, d)), d);
}
const fade = (X, a, from, to, ms = 600) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// Walk to x with what the hands hold ("", "c", "cf", "f", "s", "jf", "jb"), then stand so.
async function walk(X, a, x, how = "", after = `${how}st`) {
  const d = x > a.x + 0.5 ? 1 : x < a.x - 0.5 ? -1 : a.d;
  if (Math.abs(x - a.x) > 1) {
    a.el.dataset.pose = `${how}walk`;
    delete a.el.dataset.low;
    X.C.pose(a, { from: FR(nameFor(X, `${how}w0`, d)), n: 4, ms: a.cycle }, d);
    const x0 = a.x;
    a.x = x;
    if (!(await X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], (Math.abs(x - x0) / a.speed) * 1000))) return false;
  }
  pose(X, a, after, d);
  return true;
}
// In at the gateway: fades in standing on the card's edge, then walks.
async function enter(X, a, x, how, delay = 0) {
  if (!(await X.C.wait(delay))) return false;
  X.C.place(a, X.in, X.y, 1);
  pose(X, a, `${how}st`, 1);
  if (!(await fade(X, a, 0, 1))) return false;
  a.el.style.opacity = "1";
  return walk(X, a, x, how);
}
// Out the way they came: to the gateway, and fade there.
async function goOut(X, a, how = "", delay = 0, out = X.in) {
  if (!(await X.C.wait(delay))) return false;
  // no more breath once the way home starts: the last puff ends before the turn, so it never lies on a face
  a.hush = true;
  if (a.puff && a.puff.isConnected && !(await X.C.wait(1200))) return false;
  if (!(await walk(X, a, out, how))) return false;
  if (!(await fade(X, a, 1, 0))) return false;
  a.el.style.opacity = "0";
  return true;
}
const all = async (list) => { if ((await Promise.all(list)).some((v) => !v)) throw STOP; };
const step = async (X, a, name, ms, d) => { pose(X, a, name, d); return X.C.wait(ms); };
const gap = (X) => (34 / X.speed) * 1000; // one body width later

// The stones, flowers and lights once more, over the people: they walk behind them.
function front(X, item) {
  const a = X.C.actor(item.sp, "front");
  a.el.dataset.thing = item.id;
  X.C.place(a, X.x(item.x), X.y, 1);
  return a;
}
const yard = (X) => (X.d && !X.d.dead ? JSON.parse(X.d.data.s) : { lights: [], flowers: [] });
function fronts(X) {
  if (X.d && !X.d.dead) for (const g of ground(yard(X), X.at)) front(X, g);
}
function addLight(X, key, seen = true) {
  const lights = [...(X.D.st.lights || []).filter((k) => k !== key), key];
  diaryMark(X.D, "lights", lights);
  if (seen) change(X, { lights: [...new Set([...yard(X).lights, key])] });
}
function addFlowers(X, key) {
  const flowers = [...new Set([...yard(X).flowers, key])];
  diaryMark(X.D, "flowers", flowers);
  change(X, { flowers });
}

// ---- the scenes on the churchyard's card
const carry = (X, flowers) => (X.P.storm ? (flowers ? "sf" : "s") : flowers ? "cf" : "c");
// Stoop, set the candle on its place, keep a hand by it. with: flowers in the other hand.
async function setDown(X, a, key, d, withFlowers) {
  const f = withFlowers ? "f" : "";
  await $(step(X, a, `set1${f}`, 800, d));
  await $(step(X, a, `set2${f}`, 900, d));
  addLight(X, key);
  front(X, { id: `light${key}`, sp: X.S.candle, x: lightX(X.at, key) });
  return step(X, a, `beside${f}`, 1200, d);
}
// The flowers from the near hand down to the foot of the stone, facing d.
async function lay(X, a, stone, side, d) {
  const key = `${stone}:${side}:${d}`;
  await $(step(X, a, "lay1", 700, d));
  await $(step(X, a, "lay2", 1000, d));
  addFlowers(X, key);
  front(X, { id: "flowers", sp: d < 0 ? X.S.flowersL : X.S.flowers, x: flowerX(X.at, key) });
  return step(X, a, "laid", 700, d);
}
// Stand with bowed head, the candle still in the hand (no place was left).
async function stay(X, a, how, d) {
  if (a.who === "om" && !X.P.rain && !X.P.hot) {
    await $(step(X, a, "hold", 500, d));
    await $(step(X, a, "hcap1", 500, d));
    await $(step(X, a, "hcap2", 500, d));
    await $(step(X, a, "hcapbow", 4500, d));
    await $(step(X, a, "hcap2", 400, d));
    await $(step(X, a, "hcap1", 400, d));
    await $(step(X, a, "hold", 400, d));
  } else await $(step(X, a, `${how}bow`, 5000, d));
  return step(X, a, `${how}st`, 400, d);
}
async function visit(X) {
  const { at, x, P, C } = X, cap = CAP[at.narrow ? 1 : 0];
  const who = P.visitor, have = yard(X).lights, i = freePlace(have, cap);
  diaryMark(X.D, "n", (X.D.st.n || 0) + 1);
  const full = i < 0 || have.length >= cap;
  const place = at.places[full ? 0 : i];
  if (who === "father") return pair(X, full ? -1 : i, cap - have.length);
  const single = who === "couple" && at.narrow;
  const two = who === "couple" && !single;
  const flowers = !full && (who === "oldman" || single);
  const a = fig(X, who === "oldman" ? "om" : who === "oldwoman" ? "ow" : "cw");
  const b = two ? fig(X, "cm") : null;
  fronts(X);
  // beside the stone, on the far side of the candle from it
  const s = place.side, d = -s, inside = (v) => Math.max(24, Math.min(at.w - 10, v));
  const stand = x(inside(place.x + 16 * s));
  const how = carry(X, flowers);
  // the man takes the flowers to the other side of the stone
  const bhow = full ? "" : "f", foot = two ? flowerX(at, `${place.stone}:${-s}:${s}`) : 0;
  const bx = two ? x(inside(foot - 16 * s)) : 0;
  if (two) await all([enter(X, b, bx, bhow, bx > stand ? 0 : gap(X) * 1.2), enter(X, a, stand, how, bx > stand ? gap(X) * 1.2 : 0)]);
  else await $(enter(X, a, stand, how));
  pose(X, a, `${how}st`, d);
  if (two) pose(X, b, `${bhow}st`, s);
  await $(C.wait(500));
  if (!full) {
    await $(setDown(X, a, `${i}`, d, flowers));
    pose(X, a, flowers ? "fst" : "st", d);
    if (two) {
      await $(C.wait(300));
      await $(lay(X, b, place.stone, -s, s));
      pose(X, b, "st", s);
    } else if (flowers) {
      // a step nearer, to reach past the candle to the stone's foot
      await $(walk(X, a, x(flowerX(at, `${place.stone}:${s}:${d}`) + 16 * s), "f"));
      pose(X, a, "fst", d);
      await $(lay(X, a, place.stone, s, d));
      pose(X, a, "st", d);
    }
  }
  // they stand, heads a little bowed
  const after = full ? how : "";
  if (full) {
    if (two) pose(X, b, "bow", s);
    await $(stay(X, a, how, d));
    if (two) pose(X, b, "st", s);
  } else if (who === "oldman" && !P.rain && !P.hot) {
    await $(step(X, a, "cap1", 500, d));
    await $(step(X, a, "cap2", 500, d));
    await $(step(X, a, "capbow", 5000, d));
    await $(step(X, a, "cap2", 400, d));
    await $(step(X, a, "cap1", 400, d));
    await $(step(X, a, "st", 300, d));
  } else {
    if (two) pose(X, b, "bow", s);
    await $(step(X, a, "bow", 5000, d));
    pose(X, a, "st", d);
    if (two) pose(X, b, "st", s);
    await $(C.wait(400));
  }
  if (two) await all([goOut(X, a, after), goOut(X, b, "", gap(X))]);
  else await $(goOut(X, a, after));
  await $(C.wait(800));
}
// The father and the child. i: his place (-1: none left); free: the places left.
async function pair(X, i, free) {
  const { at, x, C, P } = X, hers = i >= 0 && free >= 2;
  const place = at.places[Math.max(0, i)], s = place.side, d = -s;
  const key = `${Math.max(0, i)}`, p = place.x;
  const inside = (v) => Math.max(24, Math.min(at.w - 16, v));
  // he stands beside the stone; her place is at his side, towards it
  const fx = x(inside(p + 16 * s)), side = fx + 24 * d;
  const cx = hers ? x(inside(p + 36 * s)) : side;
  const fa = fig(X, "fa"), ch = fig(X, "ch");
  fronts(X);
  const fhow = i >= 0 ? carry(X) : "", chow = hers ? carry(X) : "";
  const childFirst = cx > fx;
  await all([
    enter(X, childFirst ? ch : fa, childFirst ? cx : fx, childFirst ? chow : fhow, 0),
    enter(X, childFirst ? fa : ch, childFirst ? fx : cx, childFirst ? fhow : chow, gap(X) * 1.3),
  ]);
  pose(X, fa, `${fhow}st`, d);
  pose(X, ch, `${chow}st`, d);
  await $(C.wait(500));
  if (i >= 0) {
    await $(setDown(X, fa, key, d, false));
    pose(X, fa, "st", d);
    await $(C.wait(300));
  }
  if (hers) {
    // she sets hers down a little off, then moves it nearer to his
    const tw = `${key}t`, end = lightX(at, tw);
    await $(walk(X, ch, x(end + 10 * s), chow));
    await $(step(X, ch, "set1", 800, d));
    await $(step(X, ch, "set2", 800, d));
    addLight(X, tw, false);
    const light = front(X, { id: `light${tw}`, sp: X.S.candle, x: end });
    const from = x(end + 4 * s);
    C.place(light, from, X.y, 1);
    await $(step(X, ch, "beside", 700, d));
    pose(X, ch, "nudge", d);
    await $(C.move(light.el, [C.at(light, from, X.y), C.at(light, x(end), X.y)], 800));
    C.place(light, x(end), X.y, 1);
    change(X, { lights: [...new Set([...yard(X).lights, tw])] });
    await $(C.wait(700));
    pose(X, ch, "st", d);
  }
  // she comes to his side and takes his hand, turned to the lights as he is
  await $(walk(X, ch, side));
  pose(X, fa, "jfst", d);
  pose(X, ch, "jbst", d);
  await $(C.wait(1200));
  pose(X, fa, "jfbow", d);
  pose(X, ch, "jbbow", d);
  await $(C.wait(3600));
  // hand in hand out the way they came; she looks back once
  const left = -1, faHow = d < 0 ? "jf" : "jb", chHow = d < 0 ? "jb" : "jf";
  const off = side - fx;
  pose(X, fa, `${faHow}st`, left);
  pose(X, ch, `${chHow}st`, left);
  await $(C.wait(300));
  const stop = Math.max(X.in + 24, fx - 56);
  if (stop < fx) await all([walk(X, fa, stop, faHow), walk(X, ch, stop + off, chHow)]);
  pose(X, ch, chHow === "jb" ? "look" : "lookf", left);
  ch.el.dataset.looked = "1";
  await $(C.wait(1400));
  pose(X, ch, `${chHow}st`, left);
  const end = X.in + Math.max(0, -off);
  await all([goOut(X, fa, faHow, 0, end), goOut(X, ch, chHow, 0, end + off)]);
  await $(C.wait(800));
}
// The old woman at the gate looks over all the lights, nods, and goes.
async function glow(X) {
  const { C } = X, a = fig(X, "ow");
  fronts(X);
  a.hush = true; // no breath on the way in: she would walk or bow into it
  await $(enter(X, a, X.x(58), ""));
  await $(step(X, a, "hs", 1500, 1));
  a.hush = false; // from here on her head is where the puff is made for
  await $(step(X, a, "look0", 4000, 1));
  await $(step(X, a, "look1", 4000, 1));
  await $(step(X, a, "look2", 4000, 1));
  a.hush = true; // the last puff is gone before her head comes down to nod
  await $(step(X, a, "hs", 1200, 1));
  await $(step(X, a, "nod", 1400, 1));
  await $(step(X, a, "hs", 1200, 1));
  await $(goOut(X, a));
  await $(C.wait(800));
}
// The dark churchyard: a leaf comes down, the old man passes outside the wall.
async function empty(X) {
  const { at, x, C, S } = X;
  const a = fig(X, "om");
  // what of him is below the wall's top is behind the wall
  a.el.style.clipPath = `inset(-30px -30px ${S.wall.h}px -30px)`;
  a.el.dataset.outside = "1";
  const birch = front(X, { id: "birch", sp: X.P.wind > 1 ? S.birchStorm : X.P.wind ? S.birchWind : X.P.snow ? S.birchSnow : S.birch, x: at.birch });
  if (X.P.fog) birch.el.style.opacity = ".45";
  if (!yard(X).leaf) {
    const leaf = C.actor(S.leaf, "leaf"), tx = x(at.birch - 16);
    C.place(leaf, tx + 8, X.y - 66, 1);
    leaf.el.style.opacity = "0";
    await $(C.wait(1000));
    await $(C.move(leaf.el, [{ opacity: 0 }, { opacity: 1 }], 400));
    leaf.el.style.opacity = "1";
    const path = [[8, -66], [-6, -52], [8, -38], [-7, -24], [5, -10], [0, 0]];
    await $(C.move(leaf.el, path.map(([dx, dy]) => C.at(leaf, tx + dx, X.y + dy)), 3600));
    change(X, { leaf: true });
    diaryMark(X.D, "leaf");
    leaf.el.remove();
  } else await $(C.wait(3000));
  C.place(a, x(at.w - 18), X.y, -1);
  pose(X, a, "st", -1);
  await $(fade(X, a, 0, 1, 700));
  a.el.style.opacity = "1";
  await $(walk(X, a, x(at.birch + 44)));
  await $(step(X, a, "wall", 1500, -1));
  await $(step(X, a, "wallb", 2200, -1));
  await $(step(X, a, "st", 300, -1));
  await $(walk(X, a, x(Math.max(64, at.birch - 70))));
  await $(fade(X, a, 1, 0, 700));
  a.el.style.opacity = "0";
  await $(C.wait(800));
}
const SCENES = { visit, glow, empty };
// No card for it: one visitor walks slowly along the bottom of the screen.
async function along(X) {
  const { P, C } = X;
  const who = P.scene === "empty" ? "om" : P.scene === "glow" ? "ow" : { oldman: "om", couple: "cw", father: "fa", oldwoman: "ow" }[P.visitor];
  if (P.scene === "visit") diaryMark(X.D, "n", (X.D.st.n || 0) + 1);
  const how = P.scene === "visit" ? carry(X) : "";
  const a = fig(X, who), mid = Math.round(innerWidth * 0.5);
  C.place(a, -40, X.y, 1);
  a.el.style.opacity = "1";
  await $(walk(X, a, mid, how));
  await $(C.wait(700));
  // the head bowed, the candle still in the hand
  await $(step(X, a, `${how}bow`, 3500, 1));
  await $(walk(X, a, innerWidth + 40, how));
  return true;
}
// In a wind, loose leaves blow past, all to the left.
async function drift(X, leaf, i) {
  const { C } = X, w = X.at.w;
  for (let n = i; !C.done && !C.halted; n++) {
    const from = X.x(w - 14 - ((n * 67) % 90)), to = X.x(60 + ((n * 41) % 80)), y = X.y - 14 - ((n * 23) % 44);
    C.place(leaf, from, y, 1);
    if (!(await C.move(leaf.el, [{ ...C.at(leaf, from, y), opacity: 0 }, { ...C.at(leaf, (from + to) / 2, y - 6), opacity: 1 }, { ...C.at(leaf, to, y + 12), opacity: 0 }], 3200))) return;
    leaf.el.style.opacity = "0";
    if (!(await C.wait(900))) return;
  }
}
// A halt: each figure and thing fades where it is, without a hop.
function haltFade(C) {
  for (const a of C.actors) {
    if (!a.el.isConnected) continue;
    const op = +getComputedStyle(a.el).opacity;
    if (!(op > 0)) continue;
    const ghost = a.el.cloneNode(true);
    ghost.removeAttribute("data-sf-actor");
    ghost.dataset.ahGhost = "";
    ghost.style.transform = getComputedStyle(a.el).transform;
    a.el.parentNode.appendChild(ghost);
    a.el.style.opacity = "0";
    C.run.fx(ghost, [{ opacity: op }, { opacity: 0 }], { duration: 350, fill: "forwards" });
    C.run.later(360, () => ghost.remove());
  }
}

async function allaHelgon(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "ahDay"), S = sprites(), now = run.ctx();
  // drawn from the start with the lights its card has room for
  const d = yardFor(run, (narrow) => stateOf(planOf(now, D.st, narrow), D.st.leaf));
  const card = d && DECOR.forPass(run.owner).find((c) => c.el === d.data.el);
  const at = card && stageOn(card.width);
  const P = planOf(now, D.st, !!(at && at.narrow));
  // the part's lights and flowers are now seen
  diaryMark(D, "lights", P.lights);
  diaryMark(D, "flowers", P.flowers);
  if (at) {
    const next = stateOf(P, D.st.leaf);
    if (next !== d.data.s && !(await fadeFrame(run, d, next, 1500, "s"))) return;
  }
  if (P.scenes.length > 1) diaryMark(D, "turn", (D.st.turn || 0) + 1);
  const L = at ? cardLeg(card, 1, 14) : edgeLeg(1, 40);
  const y = at ? card.top - (card.cap ? 2 : 0) : L.y;
  // half the usual pace; on a long way a little quicker, so no crossing takes long
  const speed = at ? Math.max(32, card.width / 14) : Math.max(32, (innerWidth + 100) / 45);
  return castPass(run, { legs: at ? [L] : null, speed, cycle: 960, halt: haltFade }, async (C) => {
    const X = { run, ctx, P, S, C, L, D, d, at, y, speed, look: LOOKS.of(ctx) };
    if (!at) return along(X);
    X.x = (v) => Math.round(card.l + v);
    X.in = X.x(at.ix);
    if (P.wind) [0, 1].forEach((i) => {
      const leaf = C.actor(S.leaf, "leaf");
      leaf.el.style.opacity = "0";
      drift(X, leaf, i * 3).catch(() => {});
    });
    await SCENES[P.scene](X);
    return true;
  });
}

defineSeason({
  id: "alla-helgons-dag-se",
  name: "Alla helgons dag",
  since: "0.3.7",
  aka: ["Allhelgona"],
  cultures: ["sweden"],
  date: DATE.weekdayOnOrAfter(10, 31, 6),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: allaHelgon,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a visitor", select: '[data-sf-actor="visitor"]' },
    decor: { name: "the churchyard", id: "ah-yard", min: 1 },
  },
  internals: { ART, AH_PAL, FRAMES, NAMES, VARIANTS, WHO, STONES, BASE_LIGHTS, CAP, VISITORS, planOf, sceneOf, stageOn, lightX, fill, freePlace, sprites },
});
