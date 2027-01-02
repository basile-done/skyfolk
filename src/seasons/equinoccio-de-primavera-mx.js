// equinoccio-de-primavera-mx: 20 and 21 March at Teotihuacan (people in white walk in the half dark to the foot of a great plain stepped pyramid, some lift their arms as the light comes, sit on white cloths, shelter under sunshades, and walk home at dusk)
//
// A modern custom at an ancient monument: ordinary white clothes, no costume,
// no drum or feather, nobody on the pyramid, nothing that glows but the small
// steady lights people carry. The pyramid is a see-through shape with a clear
// outline, so the card above it stays readable.

// ---- art (all figures on one drawing function)
const EQ_PAL = {
  ...PAL,
  w: "#fbfaf4", h: "#cfd4dd", q: "#a9b0bd", s: "#b87d52", t: "#935f3c", k: "#2e2420", m: "#7c4334", e: "#6b4330",
  a: "#2b2220", b: "#5c3b27", G: "#b7b1aa", J: "#3d6b8f", K: "#7a4b32", L: "#54606e", M: "#9a3f4c", N: "#6d7a42",
  U: "#55708f", V: "#333b4c", B: "#4f8058", C: "#6d5140", X: "#2f79b5", Y: "#d9b25a", y: "#b98c36", Z: "#f0d38a",
  P: "#a9d4ef", p: "#7fb3da", Q: "#d8eef3", R: "#a8cdd8", D: "#5aa0e0", c: "#efe3c2", F: "#e9802f", H: "#b06a2c", I: "#d39a52",
  1: "#cf4a3c", 2: "#8f2f28", T: "#2f8f8a", E: "#d3bd94", n: "#eaf2fb", v: "#4f97dd",
};
const dimHex = (hex) => "#" + [1, 3, 5].map((i, k) => Math.round(parseInt(hex.slice(i, i + 2), 16) * [0.74, 0.78, 0.92][k]).toString(16).padStart(2, "0")).join("");
const EQ_DIM = Object.fromEntries(Object.entries(EQ_PAL).map(([k, v]) => [k, dimHex(v)]));

// One person on grid g, its middle at column c, its feet on row `foot`.
// o: view back|side|front, dir (side: 1 right, -1 left), kid, legs (0-3 walk, "stand", "sit", "cross"), arms,
// hair, long, skirt, shoe, shirt, pants, hat (straw|cap), cape (hood|clear), coat, shawl, wind, shut, open, tilt.
function person(g, c, foot, o) {
  const [P, H, V] = pen(g), view = o.view || "back", d = o.dir || 1, kid = !!o.kid;
  const th = kid ? 5 : 7, lh = kid ? 4 : 6, hh = 6;
  const sit = o.legs === "sit" || o.legs === "cross";
  const hipY = sit ? foot - 2 : foot - lh + 1, shY = hipY - th, T = shY - hh + (o.nod ? 1 : 0);
  const X = (dx) => (d > 0 ? c + dx : c - 1 - dx); // columns by the way it looks: dx -5..4
  const R = (dx0, dx1, y, ch) => H(Math.min(X(dx0), X(dx1)), Math.max(X(dx0), X(dx1)), y, ch);
  const D = (dx, y, ch) => P(X(dx), y, ch);
  const L = (x0, y0, x1, y1, ch) => { line(g, X(x0), y0, X(x1), y1, ch); };
  const shirt = o.shirt || "w", pants = o.pants || "w", shade = shirt === "w" ? "h" : shirt;
  const bw = view === "side" ? 3 : kid ? 3 : 4; // half the body's width
  // ---- legs
  if (o.legs === "sit") {
    R(-3, 4, foot - 1, pants); R(-3, 5, foot, pants); D(6, foot, o.shoe); D(6, foot - 1, o.shoe); D(5, foot - 1, pants); D(2, foot - 1, "h");
  } else if (o.legs === "none") {
    // sitting on somebody's shoulders: the legs are drawn by the one who carries
  } else if (o.legs === "cross") {
    R(-5, 4, foot - 1, pants); R(-6, 5, foot, pants); D(-6, foot, o.shoe); D(5, foot, o.shoe); R(-2, 1, foot, "h");
  } else {
    const walk = typeof o.legs === "number" ? [[-2, 2], [0, 0], [2, -2], [0, 0]][o.legs] : [0, 0];
    for (let i = 0; i < lh; i++) {
      const k = (i + 1) / lh, y = hipY + i, last = i === lh - 1;
      for (const [x, off, col] of view === "side" ? [[-2, walk[0], "h"], [0, walk[1], pants]] : [[-3, walk[0] ? -1 : 0, pants], [1, walk[0] ? 1 : 0, pants]]) {
        const a = Math.round(x + off * k), skinLeg = o.skirt && i >= 3;
        R(a, a + 1, y, last ? o.shoe : skinLeg ? "s" : col === "h" && pants !== "w" ? pants : col);
        if (last && view === "side") D(a + 2, y, o.shoe);
      }
    }
    if (o.skirt) for (let i = 0; i < 4; i++) { R(-bw - (i >> 1), bw - 1 + (i >> 1), hipY + i - 1, pants); D(-1, hipY + i - 1, "h"); }
  }
  // ---- body
  for (let y = shY; y < hipY; y++) R(-bw, bw - 1, y, shirt);
  R(-bw, bw - 1, hipY - 1, o.skirt ? "h" : "q");
  if (view !== "side") { V(X(-bw), shY + 1, hipY - 1, shade); V(X(bw - 1), shY + 1, hipY - 1, shade); }
  if (o.coat) { const cc = o.coatCol || "w", low = o.legs === "none" ? -1 : sit ? 0 : 3; for (let y = shY; y < hipY + low; y++) R(-bw, bw - 1, y, cc); V(X(view === "side" ? 1 : 0), shY + 1, hipY + low - 1, o.coatEdge || "q"); R(-bw, bw - 1, shY, o.coatEdge || "h"); }
  if (o.shawl) { for (let y = shY; y < shY + 4; y++) R(-bw - 1 + (y === shY ? 1 : 0), bw - (y === shY ? 1 : 0), y, o.shawl); R(-bw, bw - 1, shY + 4, "y"); }
  if (o.cape === "clear") {
    for (let y = shY; y < hipY + 2; y++) { const more = y > shY + 2 ? 1 : 0; D(-bw - 1 - more, y, "D"); D(bw + more, y, "D"); }
    R(-bw - 1, bw, hipY + 2, "D"); D(1 - bw, shY + 2, "Q"); D(1 - bw, shY + 3, "Q"); D(bw - 2, hipY - 1, "Q");
  } else if (o.cape) {
    const main = o.capeCol || "P", line_ = o.capeEdge || "p";
    for (let y = shY; y < hipY + (o.legs === "none" ? -1 : sit ? 0 : 2); y++) { const more = y > shY + 2 ? 1 : 0; R(-bw - more, bw - 1 + more, y, main); D(-bw - more, y, line_); D(bw - 1 + more, y, line_); D(1, y, line_); }
  }
  // the wind comes from one side: cloth and hair stream to the other, whichever way the person looks.
  // (back: the sheet for a figure the stage shows mirrored)
  const lee = o.back ? 1 : -1;
  const S_ = (n, y, ch) => P(lee < 0 ? c - n : c - 1 + n, y, ch);
  if (o.wind && !sit && o.legs !== "none") {
    const cc = o.coat ? o.coatCol || "w" : shirt, a = o.cape ? "p" : cc, e = o.cape ? "P" : cc === "w" ? "h" : cc;
    [[hipY - 3, 2], [hipY - 2, 4], [hipY - 1, 5], [hipY, 3]].forEach(([y, n], j) => { for (let k = 1; k <= n; k++) S_(bw + k, y, j > 1 || k === n ? e : a); });
  }
  // ---- head
  const hair = o.hair || "a", hx = o.tilt || 0;
  const HR = (a, b, y, ch) => R(a + hx, b + hx, y, ch), HD = (a, y, ch) => D(a + hx, y, ch);
  if (view === "back") {
    for (let y = T; y < T + hh; y++) HR(-3, 2, y, hair);
    HR(-2, 1, T, hair); HD(-3, T, "."); HD(2, T, ".");
    HD(2, T + 3, "s"); HD(2, T + 4, "s"); // an ear and a cheek: looking a little to the right
    HR(-2, 1, T + hh - 1, o.long ? hair : "s");
    if (o.long) { HR(-3, 2, T + hh, hair); HR(-3, 2, T + hh + 1, hair); }
  } else if (view === "side") {
    for (let y = T; y < T + hh; y++) HR(-3, 2, y, "s");
    HR(-3, 2, T, hair); HR(-3, 2, T + 1, hair);
    for (let y = T + 2; y < T + (o.long ? hh + 2 : 4); y++) HR(-3, -2, y, hair);
    HD(-3, T, "."); HD(-3, T + hh - 1, o.long ? hair : ".");
    const up = o.lookUp ? 1 : 0;
    if (up) { HR(0, 2, T, "s"); HR(0, 2, T + 1, "s"); HD(3, T + 1, "s"); }
    if (o.shut) { HD(0, T + 3, "e"); HD(1, T + 3, "e"); } else HD(1, T + 2 - up, "k");
    if (o.open) { HD(1, T + 4, "k"); HD(0, T + 4, "k"); } else HD(1, T + 4 - up, "m");
  } else {
    for (let y = T; y < T + hh; y++) HR(-3, 2, y, "s");
    HR(-3, 2, T, hair); HD(-3, T + 1, hair); HD(2, T + 1, hair);
    for (let y = T + 2; y < T + (o.long ? hh + 2 : 3); y++) { HD(-4, y, hair); HD(3, y, hair); }
    HR(-2, 1, T - 1, hair);
    if (o.shut) { HD(-3, T + 2, "e"); HD(-2, T + 2, "e"); HD(1, T + 2, "e"); HD(2, T + 2, "e"); } else { HD(-2, T + 2, "k"); HD(1, T + 2, "k"); }
    HR(-1, 0, T + 4, "m");
  }
  if (o.wind) {
    for (const [n, y] of [[4, T], [5, T], [4, T + 1], [5, T + 1], [6, T + 1], [6, T + 2], [7, T + 2]]) S_(n, y, hair);
    if (o.long) for (const [n, y] of [[4, T + 3], [5, T + 4], [6, T + 4], [7, T + 5], [5, T + 6], [6, T + 6]]) S_(n, y, hair);
  }
  if (o.cape === "clear") { HR(-3, 2, T - 1, "D"); for (let y = T; y < T + hh + 1; y++) { HD(-4, y, "D"); if (view !== "side") HD(3, y, "D"); } HD(-2, T, "Q"); HD(-2, T + 1, "Q"); }
  else if (o.cape) { const m = o.capeCol || "P", e = o.capeEdge || "p"; HR(-3, 2, T - 1, m); HR(-3, 2, T, m); for (let y = T + 1; y < T + hh; y++) { HD(-3, y, m); HD(-4, y, e); if (view !== "side") { HD(2, y, m); HD(3, y, e); } } if (view === "back") { for (let y = T; y < T + hh; y++) HR(-3, 2, y, m); HR(-3, 2, T + hh - 1, e); } }
  if (o.hat === "straw") { HR(-3, 2, T - 1, "Y"); HR(-3, 2, T, "Y"); HR(-3, 2, T + 1, "y"); HR(-5, 4, T + 1, "Y"); }
  if (o.hat === "cap" && o.lookUp) { const q = o.capCol || "V"; HR(-4, 0, T - 1, q); HR(-4, -1, T, q); HR(-4, -2, T + 1, q); HD(1, T - 1, q); HD(2, T - 1, q); } // tipped back with the head
  else if (o.hat === "cap") { HR(-3, 2, T - 1, o.capCol || "V"); HR(-3, 2, T, o.capCol || "V"); HR(-3, 2, T + 1, o.capCol || "V"); if (view === "side") HR(3, 4, T + 1, o.capCol || "V"); if (view === "front") HR(-3, 2, T + 1, "k"); }
  // ---- arms (sleeves to the elbow, then skin)
  const sleeve = o.cape === "hood" ? o.capeCol || "P" : o.coat ? o.coatCol || "w" : shirt, edge = o.cape === "clear" ? "D" : sleeve === "w" ? "h" : sleeve;
  const short = !o.coat && !o.cape;
  const arm = (pts, hand = true) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const ch = i && short ? "s" : i ? sleeve : edge;
      L(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], ch);
    }
    const [x, y] = pts[pts.length - 1];
    if (hand) { D(x, y, "s"); D(x + (x < 0 ? -1 : 1), y, "s"); }
    return [x, y];
  };
  const both = (f) => { f(-1); f(1); };
  const sx = (s, n) => (s < 0 ? -bw - n : bw - 1 + n); // a column n px outside the body on side s
  const a = o.arms || "down";
  if (view !== "side") {
    const one = (s, kind) => {
      if (kind === "down") arm([[sx(s, 1), shY + 1], [sx(s, 1), shY + 3], [sx(s, 1), hipY]]);
      else if (kind === "up") {
        const lean = o.wind ? lee * d : 0, ex = sx(s, 3), top = T - (kid ? 2 : 3);
        arm([[sx(s, 0), shY + 1], [ex, shY - 1], [sx(s, 3) + lean, top + 2]], false);
        const h0 = sx(s, 3) + lean;
        for (let y = top - 1; y <= top + 1; y++) { D(h0, y, "s"); D(h0 + s, y, "s"); }
        D(h0 - s, top + 1, "s"); // an open palm, the thumb in
        if (o.wet) { D(ex, shY - 2, "v"); D(h0 + s, top + 3, "v"); }
      } else if (kind === "half") arm([[sx(s, 0), shY + 1], [sx(s, 3), shY + 3], [sx(s, 3), shY - 1]]);
      else if (kind === "knee") arm([[sx(s, 0), shY + 1], [sx(s, 1), shY + 4], [sx(s, 2), foot - 2]]);
      else if (kind === "behind") arm([[sx(s, 1), shY + 1], [sx(s, 1), shY + 3], [sx(s, 0), shY + 5]], false);
      else if (kind === "far") arm([[sx(s, 0), shY + 1], [sx(s, 3), shY + 2], [sx(s, 6), shY - 1]]);
      else if (kind === "hat") { // a straw hat lifted high, seen from behind
        arm([[sx(s, 0), shY + 1], [sx(s, 2), shY - 2], [sx(s, 2), T]]);
        const h = sx(s, 2);
        R(h - 1, h + 1, T - 4, "Y"); R(h - 1, h + 1, T - 3, "y"); R(h - 3, h + 3, T - 2, "Y");
      } else if (kind === "shrug") arm([[sx(s, 1), shY - 1], [sx(s, 2), shY + 3], [sx(s, 4), shY + 2]]);
    };
    both((s) => one(s, typeof a === "string" ? a : a[s < 0 ? 0 : 1]));
  } else {
    const el = [-1, shY + 4];
    if (a === "down") arm([[-1, shY + 1], [-1, shY + 3], [typeof o.legs === "number" && o.legs === 0 ? 1 : typeof o.legs === "number" && o.legs === 2 ? -3 : -1, hipY]]);
    else if (a === "fwd") arm([[-1, shY + 1], el, [3, shY + 5]]);
    else if (a === "lap") arm([[-1, shY + 1], el, [2, hipY - 1]]);
    else if (a === "out") arm([[-1, shY + 1], [1, shY + 3], [5, shY + 2]]);
    else if (a === "hold") arm([[-1, shY + 1], el, [3, shY + 3]]); // an umbrella's or a light's hand
    else if (a === "head") arm([[-1, shY + 1], [3, shY], [2, T + 1]]);
    else if (a === "camera") arm([[-1, shY + 1], [4, shY], [7, T + 2]]); // held out in front, at eye height
    else if (a === "up" || a === "half") {
      // seen from the side, an arm on each side of the head, palms open
      const lean = o.wind ? lee * d : 0, top = a === "up" ? T - 2 : T + 3;
      for (const [x0, x1, s] of [[2, 5, 1], [-3, -6, -1]]) {
        arm([[x0, shY + 1], [x1, shY - (a === "up" ? 1 : -2)], [x1 + lean, top + 2]], false);
        for (let y = top; y <= top + 2; y++) { D(x1 + lean, y, "s"); D(x1 + lean + s, y, "s"); }
        if (o.wet) D(x1 + lean + s, top + 3, "v");
      }
    } else if (a === "waveb") arm([[-2, shY + 1], [-6, shY + 2], [-6, T + 2]]); // the other arm is at a pole
    else if (a === "take") arm([[-1, shY + 1], [3, shY], [kid ? 4 : 5, foot - 9]]);
    else if (a === "drink") arm([[-1, shY + 1], [4, shY + 2], [4, T + 5]]);
    else if (a === "shrug") arm([[-1, shY + 1], [1, shY + 4], [5, shY + 2]]);
    else if (a === "wave") arm([[-1, shY + 1], [3, shY + 2], [4, T + 2]]);
    else if (a === "point") arm([[-1, shY + 1], [2, shY + 3], [5, shY + 6]]);
    else if (a === "show") arm([[-1, shY + 1], [3, shY + 2], [6, shY]]);
    else if (a === "around") arm([[-1, shY + 1], [2, shY + 4], [7, shY + 2]]);
    else if (a === "pour") arm([[-1, shY + 1], [3, shY - 1], [5, shY - 1]]);
  }
  return { T, shY, hipY };
}

// A thing in a side figure's hand: at (dx from the middle, y).
const THINGS = {
  bread: [".II.", "IHHI", ".HH."], fruit: [".e.", "FFF", "FFF"], flask: [".k.", "TTT", "TnT", "TTT", "TTT"], bottle: ["X", "D", "D", "D"],
};
const thing = (g, name, x, y) => THINGS[name].forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));

// The frames every group's sheet has.
const F = { walk: 0, side: 4, face: 5, up: 6, half: 7, a: 8, b: 9, sit: 10, reach: 11, eat: 12, look: 13, shrug: 14, c: 15,
  // along the bottom of the screen they face the pyramid's side; then the waves (to the right, to the left) and the shared water
  sideUp: 16, sideHalf: 17, sideShrug: 18, waveR: 19, waveL: 20, take: 21, drink: 22, hold: 23, standEat: 24, cL: 25 };
const N_FRAMES = 26;

// Visitors: the look of each person (ordinary white clothes; shoes and bags any colour).
const WHO = {
  man: { hair: "a", shoe: "K" },
  mum: { hair: "a", long: true, shoe: "M", skirt: true },
  girl: { hair: "b", long: true, shoe: "X", kid: true },
  boy: { hair: "a", shoe: "M", kid: true },
  gran: { hair: "G", long: true, shoe: "V", skirt: true, shirt: "w" },
  grandpa: { hair: "G", shoe: "k" },
  ana: { hair: "b", long: true, shoe: "N" },
  beto: { hair: "a", shoe: "J" },
  lone: { hair: "a", long: true, shoe: "L" },
};
// dress: "" | "rain" | "cold" | "snow"; wind; hat.
const look = (who, v) => {
  const o = { ...WHO[who], wind: v.wind, back: v.back };
  if (v.rain) { if (["man", "girl", "boy"].includes(who)) o.cape = "hood"; if (who === "man") { o.capeCol = "p"; o.capeEdge = "X"; } if (who === "boy") { o.capeCol = "1"; o.capeEdge = "2"; } if (["ana", "beto", "lone"].includes(who)) { o.cape = "clear"; o.wet = true; } }
  if (v.cold) { o.coat = true; if (who === "gran" || who === "grandpa" || who === "girl") o.shawl = "c"; }
  if (v.hat) o.hat = who === "boy" || who === "girl" || who === "beto" ? "cap" : "straw", o.capCol = who === "girl" ? "M" : "J";
  return o;
};
// The pose of one person in frame f (role: can lift its arms).
function poseOf(f, o, raiser) {
  if (f < 4) return { view: "side", legs: f };
  switch (f) {
    case F.side: return { view: "side" };
    case F.up: return { view: "back", arms: raiser ? "up" : "down" };
    case F.half: return { view: "back", arms: raiser ? "half" : "down" };
    case F.sit: return { view: "side", legs: "sit", arms: "lap" };
    case F.reach: return { view: "side", legs: "sit", arms: "fwd" };
    case F.eat: return { view: "side", legs: "sit", arms: "hold" };
    case F.shrug: return { view: "back", arms: "shrug", nod: true };
    case F.look: return { view: "side" };
    case F.b: return { view: "side" };
    case F.sideUp: return { view: "side", arms: raiser ? "up" : "down" };
    case F.sideHalf: return { view: "side", arms: raiser ? "half" : "down" };
    case F.sideShrug: return { view: "side", arms: "shrug", nod: true };
    case F.standEat: return { view: "side", arms: "hold" };
    case F.c: case F.cL: return { view: "side", arms: "wave" };
    case F.waveR: case F.waveL: return { view: "side", legs: "sit", arms: "lap" };
    case F.take: case F.drink: case F.hold: return { view: "side", legs: "sit", arms: "hold" };
    default: return { view: "back" };
  }
}
const seatedIn = (f) => (f >= F.sit && f <= F.eat) || (f >= F.waveR && f <= F.hold);
// Umbrellas: who of a group holds the shaft, and the column it stands in, beside the head; middle: the cloth's.
// In the rain the old couple hold one together, and the mother holds hers on her own side (the girl has a hood).
function poleOf(kind, rain, seated) {
  if (kind === "old") return { col: 12, by: rain ? ["grandpa", "gran"] : ["gran"], middle: 12 };
  if (kind === "friends") return rain ? null : { col: 20, by: ["beto"], middle: 18 };
  if (kind === "mum") return rain ? { col: 1, by: ["mum"], middle: 4 } : { col: 11, by: ["mum"], middle: 11 };
  if (kind === "mumS") return rain || seated ? { col: 4, by: ["mum"], middle: 7 } : { col: 14, by: ["mum"], middle: 17 };
  if ((kind === "lone" || kind === "one") && !rain) return { col: 4, by: ["lone", "beto"], middle: 7 };
  return null;
}
// The arm to the shaft: the figure's other arm, its fist round the shaft (the shaft itself is worn over the sheet).
function poleArm(g, c, shY, col, sleeve) {
  const [P, H] = pen(g), s = Math.sign(col - c), x = s > 0 ? c + 3 : c - 4;
  P(x, shY + 1, sleeve); P(x, shY + 2, sleeve); P(x + s, shY + 2, sleeve); P(x, shY + 3, sleeve);
  H(col - 1, col + 1, shY + 3, "s"); H(col - 1, col + 1, shY + 4, "t");
}
const FOOD = ["bread", "fruit", "flask"];
// Snow settles on the shoulders, never on a head.
const snowOn = (g, c, T) => { for (const dx of [-4, -3, 2, 3]) px(g, c + dx, T + 6, "n"); };
// A white cloth in a figure's hands, hanging in folds from them (wave: shaken up), or folded small.
function cloth(g, c, y, wave) {
  const [P, H, V] = pen(g), x = c + 2;
  for (let i = 0; i < 9; i++) {
    const top = y + (wave && i > 2 ? -((i - 2) >> 1) : 0), len = [5, 6, 8, 7, 6, 8, 7, 6, 5][i];
    V(x + i, top, top + len, i === 2 || i === 5 ? "h" : "w");
    P(x + i, top + len, "q");
  }
  H(x - 1, x, y, "s"); P(x + 8, y - (wave ? 3 : 0), "s");
}
function foldedCloth(g, c, y) { const [P, H] = pen(g); H(c + 2, c + 7, y, "w"); H(c + 2, c + 7, y + 1, "h"); H(c + 2, c + 7, y + 2, "w"); H(c + 2, c + 7, y + 3, "q"); H(c + 2, c + 3, y - 1, "s"); }
function bag(g, c, foot, ch) { const [P, H] = pen(g); H(c - 6, c - 4, foot - 2, ch); H(c - 6, c - 3, foot - 1, ch); H(c - 6, c - 3, foot, ch); P(c - 5, foot - 3, "k"); }
// On the way home the white clothes are a little dusty, from the hem up.
function dusty(g) {
  for (let y = g.length - 9; y < g.length; y++) g[y].forEach((ch, x) => {
    const n = ((x >> 1) * 37 + (y >> 1) * 61 + x * y) % 10; // uneven patches, thicker at the hem
    if ((ch === "w" || ch === "h") && n < (y > g.length - 6 ? 6 : 2)) g[y][x] = "E";
  });
}
// The lamp is carried in an outer hand: of the old couple, hers.
const lampOf = (members) => (members.length === 2 && members[1][0] === "gran" ? 1 : 0);
// A sheet of one or two people side by side. members: [[who, middle column, raiser]].
function groupSheet(W, H, members, v, kind) {
  const couple = members.length === 2 && members[1][0] === "gran", lamp = lampOf(members);
  return Array.from({ length: N_FRAMES }, (_, f) => {
    const g = grid(W, H), foot = H - 1, seated = seatedIn(f) && kind !== "mum", put = {};
    const pole = v.pole || v.rain ? poleOf(kind, v.rain, seated) : null;
    const taker = couple ? null : members[members.length === 2 && members[1][0] === "girl" ? 1 : 0][0];
    members.forEach(([who, c, raiser], i) => {
      const standsUp = kind === "mum" && f >= F.waveR && f <= F.hold; // mother and girl take the water on their feet
      const o = look(who, v), pose = { ...poseOf(f, o, raiser), ...o }, walkish = f <= F.side;
      if (standsUp) { pose.legs = "stand"; pose.arms = "down"; }
      const holder = !!pole && pole.by.includes(who), waver = pole ? holder : i === members.length - 1;
      let dir = (f === F.look && i % 2) || f === F.waveL || f === F.cL || (who === "ana" && (f === F.take || f === F.drink)) ? -1 : 1;
      if (couple && f === F.a) { Object.assign(pose, i ? { view: "back", arms: "none", nod: true, wind: false } : { view: "side", arms: "none", shut: true }); } // the embrace: she leans on his shoulder
      if (f === F.a && (who === "ana" || who === "beto")) { Object.assign(pose, kind === "friends" ? { view: "side", arms: who === "ana" ? "camera" : "down", tilt: who === "ana" ? 0 : 1 } : { view: "front", arms: "down" }); if (kind === "friends") { dir = -1; if (!v.back) pose.wind = false; } } // the photograph
      if (f === F.a && who === "lone") Object.assign(pose, { view: "front", legs: "cross", arms: "knee", shut: true });
      if (f === F.b && who === "grandpa") Object.assign(pose, { view: "back", arms: ["hat", "down"], hat: null }); // he alone turns, to the pyramid
      if (who === "grandpa" && v.leaving && f !== F.b) pose.hat = "straw";
      const at = couple && f === F.a ? c + (i ? -3 : 2) : couple && (walkish || f === F.b) ? c + (i ? -1 : 1) : kind === "friends" && f === F.a ? c + (i ? -4 : 1) : c, side = holder ? Math.sign(pole.col - at) : 0;
      // one of a group waves; whoever holds the shaft waves with the other arm
      if (f === F.c || f === F.cL || f === F.waveR || f === F.waveL) pose.arms = waver || (!pole && f === F.c && v.leaving) ? (side === dir ? "waveb" : "wave") : seated ? "lap" : "down";
      const holds = v.leaving && i === 0 && !couple;
      const lights = v.torch && i === lamp && walkish;
      if (lights || (holds && (walkish || f === F.b || f === F.c))) Object.assign(pose, { view: "side", arms: "fwd" });
      const linked = couple && walkish && !pole;
      if (linked) pose.arms = "none";
      if (who === taker && f === F.take) pose.arms = "take";
      if (who === taker && f === F.drink) pose.arms = "drink";
      if (who === taker && f === F.hold) pose.arms = "hold";
      if (holder && pose.view !== "side") { const q = typeof pose.arms === "string" ? [pose.arms, pose.arms] : [...(pose.arms || ["down", "down"])]; q[side < 0 ? 0 : 1] = "none"; pose.arms = q; }
      const p = person(g, at, foot, { ...pose, dir });
      put[i] = { at, shY: p.shY };
      if (v.snow) snowOn(g, at, p.T);
      if (holds && walkish) foldedCloth(g, at, p.shY + 4);
      if (holds && (f === F.b || f === F.c)) cloth(g, at, p.shY + 2, f === F.c);
      if (seated) bag(g, at, foot, ["C", "J", "M"][i % 3]);
      if (holder) poleArm(g, at, p.shY, pole.col, pose.coat ? "w" : "h");
      const X_ = (dx) => (dir > 0 ? at + dx : at - 1 - dx), kid = !!o.kid;
      if (who === taker && f === F.take) thing(g, "bottle", X_(kid ? 5 : 6), foot - 11);
      if (who === taker && f === F.drink) ["X", "D", "D", "D"].forEach((ch, k) => px(g, X_(3 + k), p.T + 4 - (k + 1 >> 1), ch));
      if (who === taker && f === F.hold) thing(g, "bottle", X_(4), p.shY);
      else if ((f === F.eat && seated || (f === F.hold && seated)) && !v.rain) thing(g, FOOD[(i + c) % 3], at + 3, p.shY + 1);
      else if (f === F.standEat) ["II", "HI"].forEach((row, j) => [...row].forEach((ch, k) => px(g, at + (side > 0 ? 2 : 3) + k, p.shY + 1 + j, ch)));
      else if (v.pole && !standsUp && (f === F.take || f === F.drink || f === F.waveR || f === F.waveL)) thing(g, "bread", at + (dir > 0 ? 1 : -3), foot - 4); // put down in the lap
    });
    if (v.leaving) dusty(g);
    // hands joined: a mother and her girl; the old couple arm in arm, his elbow round hers
    if (members.length === 2 && members[1][0] === "girl" && !pole && f < F.sit) {
      const a = members[0][1], b = members[1][1], y = foot - 8;
      line(g, a + (f < 5 ? 0 : 4), y - 1, a + 5, y + 1, "t"); line(g, a + 5, y + 1, b - 3, y + 1, "s");
    }
    if (couple && f <= F.side && !pole) {
      const a = put[0].at, b = put[1].at, y = put[0].shY;
      line(g, a - 1, y + 1, a + 1, y + 4, "q"); line(g, a + 1, y + 4, b - 3, y + 4, v.cold ? "h" : "s"); // his arm, bent, through hers
      line(g, b - 2, y + 1, b - 4, y + 3, "q"); line(g, b - 4, y + 3, b - 4, y + 5, "q"); px(g, b - 5, y + 5, "s"); px(g, b - 4, y + 5, "s"); // her hand on his arm
    }
    // his arm lies round her back, and hers reaches round him
    if (couple && f === F.a) {
      const b = put[1].at, y = put[0].shY;
      line(g, b - 5, y + 2, b - 3, y + 3, "q"); line(g, b - 5, y + 3, b, y + 4, "q"); line(g, b - 4, y + 4, b - 1, y + 5, v.cold ? "h" : "s"); hl(g, b, b + 1, y + 5, "s"); px(g, b, y + 4, "s");
      hl(g, put[0].at - 4, put[0].at - 3, y + 4, "s");
    }
    // the photograph of themselves: the camera before their faces at the end of her arm, its lens towards them
    if (f === F.a && kind === "friends") { const x = put[0].at - 12, y = put[0].shY - 6; for (let j = 0; j < 4; j++) hl(g, x, x + 3, y + j, "V"); hl(g, x, x + 1, y - 1, "V"); px(g, x + 4, y + 1, "q"); px(g, x + 4, y + 2, "n"); }
    return out(g);
  });
}
// The boy on his father's shoulders, much smaller than a grown-up: foot of the father at row 33, his head at 15 to 20.
// From behind he sits before the father's head with a leg down each side of it; from the side he sits behind the head.
function rider(g, c, { side, arms, asleep, v, hat }) {
  const [P, H, V] = pen(g), main = v.rain ? "1" : "w", edge = v.rain ? "2" : "h", lee = v.back ? 1 : -1;
  const reach = (pts, hand) => { for (let i = 0; i + 1 < pts.length; i++) line(g, ...pts[i], ...pts[i + 1], i && !v.rain && !v.cold ? "s" : edge); hand.forEach(([x, y]) => P(x, y, "s")); };
  const low = arms === "half" ? 3 : 0, sway = v.wind && arms === "up" ? lee : 0;
  if (side) {
    const x = asleep ? c - 5 : c - 6, y = asleep ? 10 : 9; // his head's left column and top row
    for (let k = 14; k <= 20; k++) H(c - 6, c - 4, k, main);
    V(c - 6, 15, 20, edge); H(c - 6, c - 4, 21, "q");
    if (v.cold) V(c - 5, 15, 20, "q");
    // the leg over the shoulder and down the father's chest, his hand round the ankle
    H(c - 4, c + 1, 21, "w"); H(c - 3, c, 22, "q"); for (let k = 22; k <= 25; k++) { P(c, k, "q"); H(c + 1, c + 2, k, "w"); }
    H(c + 1, c + 3, 26, "M"); line(g, c - 2, 23, c, 25, "q"); H(c, c + 1, 25, "s");
    for (let k = y; k < y + 5; k++) H(x, x + 4, k, "s");
    if (v.rain) { H(x, x + 3, y - 1, main); H(x, x + 4, y, main); for (let k = y; k < y + 5; k++) { P(x - 1, k, edge); H(x, x + 1, k, main); } P(x, y + 4, edge); } else {
      H(x, x + 3, y - 1, "a"); H(x, x + 4, y, "a"); for (let k = y + 1; k < y + 3; k++) P(x, k, "a");
      if (hat) { H(x, x + 4, y - 1, "J"); H(x, x + 6, y, "J"); }
    }
    if (asleep) H(x + 3, x + 4, y + 2, "e"); else P(x + 3, y + 1, "k");
    P(x + 3, y + 3, "m");
    if (v.wind && !v.rain) for (const [n, k] of [[1, 0], [2, 0], [2, 1], [3, 1]]) P(lee < 0 ? x - n : x + 4 + n, y + k, "a");
    if (arms === "up" || low) {
      const t = 7 + low;
      reach([[c - 4, 15], [c, 14], [c + sway, t + 2]], [[c + sway, t], [c + sway, t + 1], [c + sway + 1, t], [c + sway + 1, t + 1]]);
      reach([[c - 6, 15], [c - 8, 14], [c - 8 + sway, t + 2]], [[c - 8 + sway, t], [c - 8 + sway, t + 1]]);
    } else if (arms === "wave") reach([[c - 4, 15], [c, 14], [c + 1, 11]], [[c + 1, 9], [c + 1, 10], [c + 2, 9], [c + 2, 10]]);
    else if (arms === "hold") { reach([[c - 4, 16], [c - 2, 15]], [[c - 1, 14], [c, 14]]); H(c, c + 1, 12, "I"); H(c, c + 1, 13, "H"); } else reach([[c - 4, 16], [c - 3, 15]], [[c - 2, 15], [c - 1, 15]]);
    if (v.snow) H(c - 6, c - 5, 14, "n");
    return;
  }
  const y = asleep ? 8 : 7, x = asleep ? c - 1 : c - 2;
  H(c - 2, c + 1, 20, v.rain ? "X" : "s"); // the father's nape, or his hood's hem
  for (let k = 12; k <= 15; k++) H(c - 2, c + 1, k, main);
  V(c - 3, 13, 15, edge); V(c + 2, 13, 15, edge); H(c - 2, c + 1, 15, v.rain ? "2" : "q"); // his arms, or the cape's sides
  if (v.rain) P(c, 14, edge), P(c, 15, edge);
  if (v.cold) H(c - 2, c + 1, 12, "q");
  if (v.rain) { H(x, x + 3, y - 1, main); for (let k = y; k < y + 4; k++) { H(x - 1, x + 4, k, main); P(x + 4, k, edge); } H(x, x + 3, y + 4, edge); } else {
    for (let k = y; k < y + 4; k++) H(x, x + 3, k, "a");
    H(x + 1, x + 2, y - 1, "a"); H(x + 1, x + 2, y + 4, "s"); P(x - 1, y + 2, "s"); P(x + 4, y + 2, "s");
    if (hat) { H(x, x + 3, y - 1, "J"); H(x, x + 3, y, "J"); }
    if (v.wind) for (const [n, k] of [[1, 0], [2, 0], [2, 1], [3, 1]]) P(lee < 0 ? x - n : x + 3 + n, y + k, "a");
  }
  // the legs, the shoes on the father's chest side, his hands at the ankles
  for (const s of [-1, 1]) {
    const q = (n) => (s < 0 ? c - n : c - 1 + n); // the n-th column out from the middle
    for (let k = 16; k <= 20; k++) { P(q(4), k, "h"); P(q(5), k, "w"); }
    P(q(4), 21, "M"); P(q(5), 21, "M"); P(q(4), 22, "M"); P(q(5), 22, "M");
    P(q(6), 20, "s"); P(q(6), 21, "s"); P(q(6), 22, v.rain ? "p" : "h"); P(q(5), 23, v.rain ? "p" : "h"); P(q(6), 23, v.rain ? "p" : "h");
    if (arms === "up" || low) { const t = 5 + low; reach([[q(3), 13], [q(5), 12], [q(5) + sway, t + 2]], [[q(5) + sway, t], [q(5) + sway, t + 1], [q(6) + sway, t], [q(6) + sway, t + 1]]); }
    if (v.snow) P(q(3), 12, "n");
  }
}
// The father with the boy on his shoulders: asleep, awake (a), arms up, coming down (half).
const dadSide = (f) => f <= F.side || f === F.b || f >= F.c;
function dadSheet(v) {
  return Array.from({ length: N_FRAMES }, (_, f) => {
    const W = 18, H = 34, g = grid(W, H), c = 9, o = look("man", v), walking = f < 4, side = dadSide(f);
    person(g, c, H - 1, { ...o, view: side ? "side" : "back", legs: walking ? f : "stand", arms: "none", hat: v.hat ? "straw" : null });
    const arms = f === F.up || f === F.sideUp ? "up" : f === F.half || f === F.sideHalf ? "half" : f === F.standEat ? "hold" : f === F.c || f === F.cL ? "wave" : "down";
    rider(g, c, { side, arms, asleep: walking || f === F.side || f === F.face, v, hat: v.hat });
    if (v.leaving) dusty(g);
    return out(g);
  });
}
// Father and boy on the ground, for the water: 0 as they stand, 1 the father reaches to the left, 2 turned with the
// bottle, 3 pours, 4 the boy shrieks, 5 both sit, 6 the bottle is in the father's hand, 7 he passes it to the boy
// (both hands on it), 8 the boy drinks, 9 both sit under a sunshade in the father's hand, the bottle with the boy.
const POUR_POLE = 13;
const pourSheet = (v) => Array.from({ length: 10 }, (_, f) => {
  const W = 26, H = 24, g = grid(W, H), foot = H - 1;
  const man = look("man", v), boy = look("boy", { ...v, hat: false });
  if (f === 5 || f === 9) {
    const p = person(g, 8, foot, { ...man, view: "side", legs: "sit", arms: "lap" }), q = person(g, 19, foot, { ...boy, view: "side", legs: "sit", arms: f === 9 ? "hold" : "lap" });
    if (f === 9) { poleArm(g, 8, p.shY, POUR_POLE, "h"); thing(g, "bottle", 22, q.shY); }
    return out(g);
  }
  const left = f === 1 || f === 6;
  const p = person(g, 10, foot, { ...man, view: "side", dir: left ? -1 : 1, arms: left || f === 7 ? "take" : f === 2 ? "fwd" : f === 3 || f === 4 ? "pour" : v.wind && v.hat ? "head" : "down" });
  const q = person(g, 19, foot, f === 8 ? { ...boy, view: "side", arms: "drink", wet: true } : { ...boy, view: "front", arms: f === 4 ? "up" : f === 7 ? ["none", "down"] : "down", shut: f === 4, wet: f >= 3 });
  if (f === 2) thing(g, "bottle", 14, p.shY + 3);
  if (f === 6) thing(g, "bottle", 3, foot - 11);
  if (f === 7) { thing(g, "bottle", 15, foot - 11); hl(g, 15, 16, foot - 7, "s"); px(g, 16, foot - 6, "h"); }
  if (f === 8) ["X", "D", "D", "D"].forEach((ch, k) => px(g, 22 + k, q.T + 4 - (k + 1 >> 1), ch));
  if (f === 3 || f === 4) { const y = p.shY - 2; hl(g, 13, 16, y, "D"); hl(g, 14, 15, y + 1, "D"); px(g, 16, y, "X"); for (const [x, dy] of [[17, 0], [18, 2], [17, 4], [19, 3], [20, 5]]) { px(g, x, y + dy, "v"); px(g, x, y + dy + 1, "v"); } }
  return out(g);
});
// A child alone: 0-3 walk, 4 stand, 5 looks up the stair, 6 nods, 7 sits.
const childSheet = (who, v) => Array.from({ length: 8 }, (_, f) => {
  const g = grid(14, 20), o = look(who, v);
  person(g, 7, 19, { ...o, view: "side", legs: f < 4 ? f : f === 7 ? "sit" : "stand", arms: f === 7 ? "lap" : "down", tilt: f === 5 ? -1 : f === 6 ? 1 : 0, nod: f === 6, lookUp: f === 5 });
  return out(g);
});
// The guard: 0-3 walk with the lantern, 4 stand side, 5 front, hands behind his back, 6 points at the rope,
// 7 shows the view, 8 looks up (lantern), 9 stands with the lantern, 10-13 walk without it.
const guardSheet = (v) => Array.from({ length: 14 }, (_, f) => {
  const g = grid(18, 24), o = { hair: "a", shoe: "k", shirt: "U", pants: "V", hat: "cap", capCol: "V", coat: v.cold, coatCol: "J", coatEdge: "V", cape: v.rain ? "hood" : null, wind: v.wind, back: v.back };
  const walking = f < 4 || f >= 10, lamp = f < 4 || f === 8 || f === 9;
  const arms = lamp ? "fwd" : f === 6 ? "point" : f === 7 ? "show" : f === 5 ? "behind" : "down";
  const p = person(g, 8, 23, { ...o, view: f === 5 ? "front" : "side", legs: walking ? f % 4 : "stand", arms, tilt: f === 8 ? -1 : 0, lookUp: f === 8 });
  if (lamp) { const x = 11, y = p.shY + 6, [, H] = pen(g); H(x, x + 2, y, "k"); H(x, x + 2, y + 1, "Z"); H(x, x + 2, y + 2, "Z"); H(x, x + 2, y + 3, "Z"); H(x, x + 2, y + 4, "k"); }
  if (v.snow) snowOn(g, 8, p.T);
  return out(g);
});
// The water seller, plain clothes, a cool box on a strap: 0-3 walk, 4 stand, 5 holds out a bottle, 6 sits, the box empty.
const sellerSheet = (v) => Array.from({ length: 7 }, (_, f) => {
  const g = grid(20, 24), o = { hair: "a", shoe: "K", shirt: "B", pants: "C", hat: "cap", capCol: "N", cape: v.rain ? "hood" : null, coat: v.cold, coatCol: "C", coatEdge: "e", wind: v.wind, back: v.back };
  const p = person(g, 8, 23, { ...o, view: "side", legs: f < 4 ? f : f === 6 ? "sit" : "stand", arms: f === 5 ? "out" : f === 6 ? "lap" : "down" });
  const [P, H] = pen(g), x = f === 6 ? 0 : 1, y = f === 6 ? 19 : p.hipY - 3;
  if (f !== 6) line(g, 10, p.shY, 4, y, "k");
  for (let j = 0; j < 5; j++) H(x, x + 5, y + j, j ? "X" : "n");
  if (f === 6) { H(x, x + 5, y - 1, "."); H(x + 1, x + 4, y, "V"); H(x, x, y - 3, "n"); H(x, x, y - 2, "n"); H(x, x, y - 1, "n"); }
  if (f === 5) thing(g, "bottle", 14, p.shY + 1);
  else if (f !== 6) { P(x + 2, y - 1, "D"); P(x + 4, y - 1, "D"); }
  return out(g);
});
// An umbrella's cloth, n px wide (odd); its thin shaft is a picture of its own.
const shadeRows = (col, edge, n = 21) => {
  const g = grid(n, 6), [P, H] = pen(g), m = n >> 1;
  [0.2, 0.5, 0.72, 0.88, 1].forEach((k, i) => { const a = Math.round(m * k); H(m - a, m + a, i, col); });
  for (let j = -2; j <= 2; j++) P(m + Math.round((j * m) / 2), 5, edge);
  P(m, 0, edge);
  for (let i = 1; i < 5; i++) { const a = Math.round((m * i) / 5); P(m - a, i, edge); P(m + a, i, edge); }
  return out(g);
};
const SHADES = [["r", "d"], ["Y", "y"], ["T", "V"], ["M", "V"]];

// The groups: their sheet's width and height (art px) and who stands in them.
const GROUPS = {
  dad: { W: 18, H: 34, people: 2 },
  mum: { W: 22, H: 24, members: [["mum", 6, false], ["girl", 16, false]] },
  old: { W: 24, H: 24, members: [["grandpa", 7, false], ["gran", 17, false]] },
  friends: { W: 34, H: 24, members: [["ana", 12, true], ["beto", 25, true]] },
  lone: { W: 18, H: 24, members: [["lone", 9, true]] },
  one: { W: 18, H: 24, members: [["beto", 9, true]] },
  mumS: { W: 18, H: 24, members: [["mum", 9, false]] },
  manS: { W: 18, H: 24, members: [["man", 9, false]] },
};
const people = (k) => (k === "dad" ? 2 : GROUPS[k].members.length);
const VARS = { "": {}, w: { wind: true }, r: { rain: true }, c: { cold: true }, s: { cold: true, snow: true }, cw: { cold: true, wind: true }, wm: { wind: true, back: true }, cwm: { cold: true, wind: true, back: true } };
const sheetOf = (k, v) => (k === "dad" ? dadSheet(v) : k === "pour" ? pourSheet(v) : k === "girl" || k === "boy" ? childSheet(k, v) : k === "guard" ? guardSheet(v) : k === "seller" ? sellerSheet(v) : groupSheet(GROUPS[k].W, GROUPS[k].H, GROUPS[k].members, v, k));
const art = (frames, pal = EQ_PAL, o) => ({ frames, pal, ...o });
const KINDS = [...Object.keys(GROUPS), "pour", "girl", "boy", "guard", "seller"];
// A sheet's name: kind, weather variant, "H" hats, "L" leaving (the old man's hat), "D" in half light.
const ART = {};
for (const k of KINDS) for (const [v, o] of Object.entries(VARS)) {
  for (const [m, more] of [["", {}], ["H", { hat: true }], ["L", { leaving: true }], ["T", { torch: true }], ["P", { pole: true }], ["Q", { pole: true, hat: true }]]) {
    if (m && m !== "H" && !GROUPS[k]) continue;
    if (m === "H" && (k === "guard" || k === "seller")) continue;
    let made = null;
    const frames = () => (made = made || sheetOf(k, { ...o, ...more }));
    for (const [D, pal] of [["", EQ_PAL], ["D", EQ_DIM]]) ART[k + v + m + D] = { get frames() { return frames(); }, pal };
  }
}
SHADES.forEach(([c, e], i) => { ART["shade" + i] = art([shadeRows(c, e)]); });
ART.shadeBig = art([shadeRows("Y", "y", 33)]);
ART.shadeRain = art([shadeRows("D", "J")]);
ART.pole = art([Array(12).fill("b.")], EQ_PAL, { ring: false });
// Each sheet is painted when it is first asked for: an evening needs a handful of them.
const SHEETS = {};
for (const [k, d] of Object.entries(ART)) { const one = lazyArt({ [k]: d }); Object.defineProperty(SHEETS, k, { enumerable: true, get: () => one()[k] }); }
const sprites = () => SHEETS;

// ---- the story's choices (pure; the unit tests check it)
const SCENES = { small: ["walk-in"], dawn: ["sunrise"], morning: ["after-sun", "shade"], afternoon: ["shade", "plaza"], dusk: ["leaving"], night: ["pyramid-night"] };
const cellOf = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "small" : "night") : SCENES[ctx.phase] ? ctx.phase : "afternoon");
function sceneOf(ctx) { return SCENES[cellOf(ctx)]; }
// "A then B": the first, then the other; "in turn": A, B, A, B.
const pickScene = (cell, n) => { const list = SCENES[cell]; return list[cell === "afternoon" ? n % list.length : Math.min(n, list.length - 1)]; };
function planOf(ctx) {
  const t = ctx.temperature, fam = ctx.family;
  const storm = fam === "storm" || fam === "exceptional", rain = fam === "rain";
  const snow = fam === "snow", cold = snow || ctx.band === "freezing" || (Number.isFinite(t) && t < 6);
  const hot = !cold && (Number.isFinite(t) ? t >= 28 : ctx.band === "hot");
  const wind = windOf(ctx) >= 2 && !storm, fog = fam === "fog", cloud = fam === "cloudy" || fog;
  const v = rain ? "r" : snow ? "s" : cold ? (wind ? "cw" : "c") : wind ? "w" : "";
  return {
    v, rain, storm, snow, cold, hot, wind, fog, cloud,
    warm: !cloud && !rain && !storm && !snow, // the warm line on the pyramid
    sunshade: !cloud && !rain && !storm && !cold,
    water: !rain && !storm && !cold,
    frost: cold,
  };
}
// The sky's sun stands at about a quarter of the screen's width up to noon, at about three quarters after it (fractions).
const SUN_X = { rising: 0.26, falling: 0.74 };
// On which side of the screen column x the sun stands: 1 right, -1 left.
const sunSide = (rising, x, vw) => (vw * (rising ? SUN_X.rising : SUN_X.falling) > x ? 1 : -1);
// Which way a stage faces on a screen vw px wide. L: its layout, left: the stage's left edge. → { flip: the people look to
// the left and everything stands the other way round, lit: the pyramid's edge in the sun (1 right, -1 left) }.
// Until noon the crowd looks to where the sky's sun stands from the card; along the bottom of the screen always to the
// left, the small pyramid at that end. After noon only the lit edge follows the sun.
function facing(cell, L, left, vw) {
  const rising = cell === "small" || cell === "dawn" || cell === "morning", [pl, pw] = L.pyr;
  const band = L.mode === "band", flip = rising && (band || sunSide(true, left + L.w / 2, vw) < 0);
  // along the bottom the pyramid is small and all look past it: the light comes onto its far edge, before their eyes
  return { flip, lit: band && rising ? -1 : sunSide(rising, left + (flip ? L.w - pl - pw / 2 : pl + pw / 2), vw) };
}
// Who stands where on a stage w px wide: → { mode, tiers, groups: [[kind, centre x]], guard, rope, pyr: [left, width] }.
// mode: "wide" (300 px and more: nine), "mid" (200: four), "narrow" (150: three), "band" (the bottom of the screen: nine).
const modeOf = (w) => (w >= 300 ? "wide" : w >= 200 ? "mid" : w >= 150 ? "narrow" : "band");
const CAST = {
  mid: { "walk-in": ["dad", "old"], sunrise: ["dad", "one", "lone"], "after-sun": ["mum", "one", "lone"], shade: ["mum", "dad"], plaza: ["mumS", "lone"], leaving: ["dad", "old"], "pyramid-night": [] },
  narrow: { "walk-in": ["mum", "lone"], sunrise: ["mum", "lone"], "after-sun": ["mum", "lone"], shade: ["mum", "lone"], plaza: ["lone"], leaving: ["mum", "lone"], "pyramid-night": [] },
};
// With the boy on his shoulders the father stands outside the pyramid's foot, at the end of the row away from the
// stair, so that nobody can look as if he stood on a step: FREE px are kept for the two of them beside the pyramid.
const FREE = 36, PAIR_X = 17;
const carried = (scene, wet) => (scene !== "after-sun" && scene !== "shade") || !!wet;
function layout(w, scene, band, wet) {
  // in the morning scenes the father and the boy stand side by side on the ground, and take more room
  const mode = band ? "band" : modeOf(w), up = carried(scene, wet), half = (k) => (k === "dad" ? (up ? 15 : 23) : k === "lone" || k === "one" || k === "mumS" ? 13 : k === "mum" ? 20 : k === "old" ? 22 : 27);
  const guard = mode === "wide" || (mode === "mid" && (w >= 240 || scene === "after-sun" || scene === "pyramid-night")) || (mode === "narrow" && (scene === "after-sun" || scene === "pyramid-night"));
  const free = mode === "wide" || mode === "mid" ? FREE : 8;
  let pw = Math.round(Math.min(w - free - 8, mode === "wide" ? 340 : 260)), left = Math.max(free, Math.round((w - pw) / 2)), rope = left + Math.round(pw / 2), guardX = rope + stairOf(pw) + 16, groups;
  if (mode === "wide") {
    const at = (list, from, dir) => { let x = from; return list.map((k) => { const c = x + dir * half(k); x += dir * (2 * half(k) + 3); return [k, Math.round(c)]; }); };
    const front = at(["friends", "lone"], guardX + 19, 1), over = front[1][1] + 13 - (w - 2);
    if (over > 0) front.forEach((g) => (g[1] -= over));
    const pair = left - FREE + PAIR_X; // just outside the pyramid's foot
    // the girl walks from her mother to the stair, so after sunrise her mother is the one nearest to it
    if (scene === "after-sun") groups = [...at(up ? ["mum", "old"] : ["mum", "dad", "old"], rope - stairOf(pw) - 9, -1).reverse(), ...front];
    else groups = [["mum", pair + (wet ? 47 : 38)], // (in the rain her umbrella stays off the boy's head)
      ["old", rope - stairOf(pw) - 9 - 22], ...front];
    if (up) groups.unshift(["dad", pair]);
    if (scene === "shade") {
      // room is left for the water seller: after the mother, at the stair's foot, and before the woman alone
      const from = Math.max(0, rope - 190), to = Math.min(w, rope + 190), room = Math.max(0, to - from - 238);
      const mum = from + 65, dad = mum + 46 + Math.round(room * 0.22), lone = to - 46, friends = Math.max(dad + 53, Math.min(lone - 68, dad + 53 + Math.round(room * 0.52)));
      groups = [...(up ? [["dad", pair], ["old", pair + 42], ["mum", pair + 87]] : [["old", from + 23], ["mum", mum], ["dad", dad]]), ["friends", friends], ["lone", lone]];
      guardX = to - 11; // the guard stands at the far end, out of the seller's way and clear of her sunshade
    }
    // on the way home the old couple walk last, so that nobody passes the old man as he turns
    if (scene === "leaving") { const at = (list) => { let x = 2; return list.map((k) => { const c = x + half(k); x += 2 * half(k) + (x + 2 * half(k) > rope - 50 && x < rope ? 30 : wet && k === "dad" ? 13 : 5); return [k, Math.round(c)]; }); }; groups = at(["dad", "mum", "friends", "lone", "old"]); const over = groups[4][1] + 22 - w; if (over > 0) groups.forEach((g, i) => (g[1] -= Math.round((over * i) / 4))); }
  } else if (mode === "band") {
    const row = scene === "leaving" ? ["mum", "dad", "friends", "lone", "old"] : ["old", "mum", "dad", "friends", "lone"], gap = Math.max(2, Math.min(12, Math.floor((w - 70 - row.reduce((s, k) => s + 2 * half(k), 0)) / 5)));
    let x = 2;
    groups = row.map((k) => { const c = x + half(k); x += 2 * half(k) + gap; return [k, c]; });
    pw = Math.max(56, Math.min(110, w - x - 6));
    left = w - pw - 4;
    rope = left + Math.round(pw / 2);
  } else {
    const list = CAST[mode][scene], total = list.reduce((s, k) => s + 2 * half(k), 0);
    // the stair's foot stays free: the groups stand on the left and right of the rope
    const pair = list[0] === "dad";
    let x = pair ? 2 : mode === "mid" ? 8 : 4;
    groups = [];
    list.forEach((k, i) => {
      if (((i && pair) || x + 2 * half(k) > rope - 20) && x < rope + (guard ? 40 : 22)) x = rope + (guard ? 40 : 22);
      groups.push([k, Math.round(Math.min(w - half(k), x + half(k)))]);
      x += 2 * half(k) + (total < w - 90 ? 8 : 2);
    });
    if (x > w + 4) { const s = (w - 4) / x; groups.forEach((g) => (g[1] = Math.round(g[1] * s))); }
    if (scene === "shade") {
      // on a smaller card one group stands on each side of the stair, and the water seller walks between them
      groups = mode === "mid" ? up ? [["dad", PAIR_X], ["mum", Math.min(rope + 32, guard ? w - 74 : w - 50)]] : [["mum", 22], ["dad", guard ? w - 50 : w - 30]] : [["mum", 22], ["lone", w - 20]];
      if (guard) guardX = w - 11;
    }
  }
  return { mode, w, groups, guard: guard ? guardX : null, rope, pyr: [left, pw] };
}
// How many tiers over a card with `up` px free above it, and how high each (px): twice as high as a grown-up
// wherever there is room; where there is less, the top tiers are left out and the others keep their size.
const tiersFor = (up, mode) => {
  const few = mode === "mid" || mode === "narrow", n = Math.max(2, Math.min(few ? 3 : 5, Math.floor((up - 8) / 16)));
  return { n, th: Math.max(12, Math.min(few ? 26 : 20, Math.floor((up - 8) / n))) };
};
// The px above card c's top, between l and l + w, free of text, buttons and sliders (an empty card's edge does not count).
function clearUp(c, l, w, cards = []) {
  if (!Array.isArray(c.ink)) return c.free != null ? c.free : 128;
  const edge = (q) => q.b - q.t <= 6 && cards.some((o) => Math.abs(o.top + 3 - q.b) < 0.1);
  return c.ink.reduce((m, q) => (q.k > 0.9 && Math.min(l + w, q.r) - Math.max(l, q.l) > 2 && !edge(q) ? Math.min(m, c.top - q.b) : m), 128);
}

// ---- the pyramid, the plaza, the cloths and the shelter (drawn as one picture on the card)
// The tiers' outlines, bottom first, in a box pw wide, the ground at y = H.
function tiersOf(pw, n, th = 16) {
  const B = pw / 2, T = B * 0.26, step = (B - T) / 5;
  return Array.from({ length: n }, (_, i) => {
    const b = B - i * step, t = b - step * 0.55;
    return { b: Math.round(b), t: Math.round(t), y0: -i * th, y1: -(i + 1) * th };
  });
}
// Half the stair's width at its foot.
const stairOf = (pw) => Math.max(10, Math.round(pw * 0.055));
function pyramidSvg(o) {
  const { pw, n, th, H, cx, night, lit, pale, snow, fog, ink, shelter, ground, rope, side = 1 } = o; // side: the edge in the sun
  const fill = night ? "#2b2940" : "#a08c70", edge = night ? "#a59dbd" : "#5b4c3c", alpha = ink ? 0.3 : 0.45;
  const Y = (y) => H - 3 + y, T = tiersOf(pw, n, th), p = (pts) => pts.map(([x, y]) => `${x},${y}`).join(" ");
  let s = "";
  T.forEach((t, i) => {
    // in fog the upper tiers come clear first
    const op = fog == null ? 1 : i >= n - fog ? 0.9 : 0.35;
    s += `<g opacity="${op}" data-tier="${i}"><polygon points="${p([[cx - t.b, Y(t.y0)], [cx - t.t, Y(t.y1)], [cx + t.t, Y(t.y1)], [cx + t.b, Y(t.y0)]])}" fill="${fill}" fill-opacity="${alpha}" stroke="${edge}" stroke-width="2"/>`
      + `<path d="M${cx - t.t} ${Y(t.y1) + 2}H${cx + t.t}" stroke="${night ? "#4a4660" : "#e4d6bc"}" stroke-width="2" stroke-opacity=".8" fill="none"/>`
      + (i >= n - lit ? `<path data-lit d="M${cx + side * (t.b - 1)} ${Y(t.y0) - 1}L${cx + side * (t.t - 1)} ${Y(t.y1) + 1}h${-side * Math.round(t.t * 0.3)}" stroke="${pale ? "#fff2cf" : "#ffd488"}" stroke-width="${pale ? 2 : 3}" fill="none"/>` : "") + "</g>";
  });
  // snow lies along the whole top edge of every step
  if (snow) T.forEach((t, i) => { s += `<path data-snow d="M${cx - t.t - 1} ${Y(t.y1) + 1}H${cx + t.t + 1}" stroke="#9db2cc" stroke-width="2" fill="none"/><path d="M${cx - t.t - 1} ${Y(t.y1) - 1}H${cx + t.t + 1}" stroke="#f7faff" stroke-width="4" fill="none"/>`; });
  // one straight stair up the middle of the front
  const topY = Y(-n * th), sw = stairOf(pw), st = Math.max(6, Math.round(sw * 0.6));
  s += `<g data-stair opacity="${fog == null || fog >= n ? 1 : 0.4}"><polygon points="${p([[cx - sw, Y(0)], [cx - st, topY], [cx + st, topY], [cx + sw, Y(0)]])}" fill="${night ? "#4b4763" : "#d9c8a6"}" fill-opacity="${alpha + 0.15}" stroke="${edge}" stroke-width="2"/>`;
  for (let y = Y(0) - 4; y > topY; y -= 4) { const w = sw - ((sw - st) * (Y(0) - y)) / (n * th); s += `<path d="M${Math.round(cx - w)} ${y}h${Math.round(2 * w)}" stroke="${edge}" stroke-width="1" stroke-opacity=".7"/>`; }
  s += "</g>";
  if (rope != null) {
    const a = rope - sw - 5, b = rope + sw + 5; // from post to post, right before the stair
    s += `<g data-rope><path d="M${a} ${Y(-10)}Q${rope} ${Y(-3)} ${b} ${Y(-10)}" stroke="#9c3b27" stroke-width="2" fill="none"/><path d="M${a} ${Y(0)}v-13M${b} ${Y(0)}v-13" stroke="#3d3128" stroke-width="3"/></g>`;
  }
  if (ground) s += ground;
  if (shelter) {
    const [a, b] = shelter, y = H - 74;
    s += `<g data-shelter><path d="M${a + 2} ${H - 3}V${y}M${b - 2} ${H - 3}V${y}" stroke="#6b4a2e" stroke-width="4"/><rect x="${a}" y="${y - 7}" width="${b - a}" height="7" fill="#8a6238" stroke="#3e2a18" stroke-width="2"/></g>`;
  }
  return s;
}
// The ground: pale earth along the card, low stone platforms, a warm light on it once the sun has reached it.
function groundSvg(w, H, o) {
  let s = `<rect data-ground x="0" y="${H - 4}" width="${w}" height="3" fill="${o.frost ? "#e3eef8" : o.night ? "#6d6478" : "#d9c49a"}" stroke="${o.frost ? "#8ea4bd" : "#9c8560"}" stroke-width="1"/>`;
  for (const [x, pw] of o.platforms) s += `<rect data-platform x="${x}" y="${H - 11}" width="${pw}" height="8" fill="${o.night ? "#55506a" : "#bda98a"}" stroke="${o.night ? "#2c2940" : "#6e5d47"}" stroke-width="1"/><path d="M${x + 1} ${H - 10}h${pw - 2}" stroke="${o.night ? "#7b7592" : "#e2d4b8"}" stroke-width="1"/>`;
  // the first light lies along the ground on the eastern side, and thins out towards the middle
  if (o.light) s += `<g data-ground-light>${[0.2, 0.45, 0.7, 1].map((k, i) => [k, Math.round(w * (0.4 + i * 0.12)), Math.round(w * (i < 3 ? 0.12 : 0.24))]).map(([k, x, n]) => `<rect x="${o.side < 0 ? w - x - n : x}" y="${H - 4}" width="${n}" height="3" fill="#ffd488" fill-opacity="${k}"/>`).join("")}</g>`;
  for (const [c, cw] of o.cloths) {
    const a = Math.max(3, Math.round(c - cw / 2)), b = Math.min(w - 5, Math.round(c + cw / 2)), y = H - 7;
    // in the wind the end of the cloth lifts and ripples
    s += `<path data-cloth d="M${a} ${y}H${b}l2 5H${a - 2}z" fill="#fdfcf6" stroke="#8d93a3" stroke-width="1"/>`;
    if (o.wind) s += `<path data-flap d="M${a + 9} ${y}C${a + 4} ${y} ${a + 4} ${y - 7} ${a - 1} ${y - 6}S${a - 6} ${y - 9} ${a - 9} ${y - 7}V${y - 2}C${a - 6} ${y - 4} ${a - 5} ${y - 1} ${a - 1} ${y - 1}S${a + 3} ${y + 5} ${a + 9} ${y + 5}z" fill="#fdfcf6" stroke="#8d93a3" stroke-width="1"/><path d="M${a - 5} ${y - 7}v5M${a + 2} ${y - 4}l-2 4" stroke="#c9ccd6" stroke-width="1" fill="none"/>`;
  }
  return s;
}
const platformsOf = (L) => (L.mode === "band" || L.w < 200 ? [] : [[Math.round(L.w * 0.24), 22], [Math.round(L.w * 0.62), 24], [Math.round(L.w * 0.86), 22]]);

const PLAZA = "eq-plaza";
function drawPlaza(box) {
  const d = box.data, w = Math.round(box.w), H = box.h, L = layout(w, d.scene);
  const [l, pw] = d.storm ? [Math.round(w - Math.min(180, w * 0.5)), Math.min(178, Math.round(w * 0.5))] : L.pyr, left = d.flip ? w - l - pw : l;
  const roof = Math.round(w * 0.7);
  const cx = left + Math.round(pw / 2), n = d.tiers, th = d.th;
  const ink = inkCost(box.card, box.card.left + left, pw, n * th) > 0;
  const ground = groundSvg(w, H, { ...d, platforms: platformsOf(L) });
  box.el.innerHTML = `<svg data-pyramid data-tiers="${n}" data-lit="${d.lit}" data-night="${d.night ? 1 : 0}" width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" style="left:0;top:0;filter:none">${pyramidSvg({ pw, n, th, H, cx, night: d.night, lit: d.lit, snow: d.snow, pale: d.pale, fog: d.fog, ink, rope: cx, ground, side: d.side, shelter: d.storm ? (d.flip ? [w - roof, w - 4] : [4, roof]) : null })}</svg>`;
}
// The card the plaza stands on: wide enough, with room, and the emptiest band above it.
function chooseCard(cards, need = 150) {
  const fit = cards.filter((c) => c.width >= need && c.room >= 60 && c.top < innerHeight * 0.95);
  if (!fit.length) return null;
  const size = (c) => (c.width >= 300 ? 0 : c.width >= 200 ? 1 : 2), best = Math.min(...fit.map(size));
  // the widest kind of card first; among those the one where the pyramid can stand highest, clear of text and controls
  const most = best ? 86 : 108, high = (c) => Math.min(most, upOn(c, cards));
  const score = (c) => -1e4 * high(c) + inkCost(c, c.left, c.width, most) / c.width;
  return blankFirst(fit.filter((c) => size(c) === best).sort((a, b) => score(a) - score(b) || a.top - b.top), { w: need, up: most })[0];
}
// How high the pyramid may reach over card c: under the weather strip, under what is written or pressed.
const upOn = (c, cards) => { const w = Math.round(c.width), [l, pw] = layout(w, "sunrise").pyr, e = Math.min(l, w - l - pw); return Math.min(c.room, clearUp(c, c.left + e, w - 2 * e, cards)); }; // either way round

// ---- the scenes
const FADE = 600;
const sheet = (X, kind, mode = "", dim = X.dim, back = false) => X.S[kind + X.P.v + (back && X.P.wind ? "m" : "") + (mode === "H" && (kind === "guard" || kind === "seller") ? "" : mode) + (dim ? "D" : "")];
// A stage that faces left stands the other way round: at: from the scene's px to the screen's, off: back again.
const at = (X, x) => X.x0 + (X.flip ? X.w - x : x);
const off = (X, x) => (X.flip ? X.w - (x - X.x0) : x - X.x0);
function actor(X, kind, x, o = {}) {
  const { C, y } = X;
  const a = C.actor(sheet(X, kind, o.mode), o.name || (kind === "guard" ? "guard" : kind === "seller" ? "seller" : "visitor"), { speed: o.speed, cycle: 520 });
  a.el.dataset.g = kind;
  a.kind = kind;
  a.mode = o.mode || "";
  C.place(a, at(X, x), y - (o.up || 0), X.s);
  C.pose(a, o.frame != null ? o.frame : F.face, (o.dir || 1) * X.s);
  a.el.style.opacity = "0";
  X.all.push(a);
  return a;
}
const relight = (X, dim) => { X.dim = dim; X.all.forEach((a) => X.C.swap(a, sheet(X, a.kind, a.mode, dim, a.back))); };
const remode = (X, a, mode) => { a.mode = mode; X.C.swap(a, sheet(X, a.kind, mode, X.dim, a.back)); };
// A turned figure takes the sheet for its side, so that everything keeps streaming the same way.
function windward(X) {
  if (!X.P.wind || X.over || X.C.halted) return;
  for (const a of X.all) {
    const back = /scaleX\(-1\)/.test(a.el.fl.style.transform);
    if (back !== !!a.back) { a.back = back; X.C.swap(a, sheet(X, a.kind, a.mode, X.dim, back)); }
  }
  X.run.later(80, () => windward(X));
}
const fadeUp = (X, list = X.all, ms = FADE) => Promise.all(list.map((a) => X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms)));
const vanish = (X, list = X.all, ms = FADE) => Promise.all(list.map((a) => X.C.move(a.el, [{ opacity: +a.el.style.opacity }, { opacity: 0 }], ms)));
// dir: 1 the way the stage faces, -1 the other way.
const pose = (X, a, f, dir) => { if (a) { a.f = f; X.C.pose(a, f, dir != null ? dir * X.s : a.d); } };
const setPlaza = (X, o) => {
  if (X.band) { Object.assign(X.band.data, o); return drawBand(X, 500); }
  const d = X.d;
  if (!d || d.dead) return;
  Object.assign(d.data, o);
  DECOR.redraw(d);
};
// With no card wide enough: the small stepped shape at the far side of the screen's bottom edge, the cloths, and in
// a storm the shelter. What changes fades over from the picture before.
const BAND_H = 5 * 14 + 8;
function drawBand(X, ms = 0) {
  const { el, data: d } = X.band, [l, pw] = X.L.pyr, w = X.w, left = X.flip ? w - l - pw : l, H = BAND_H, old = el.firstElementChild, mid = left + Math.round(pw / 2);
  const ground = groundSvg(w, H, { ...d, platforms: [], light: false });
  el.insertAdjacentHTML("afterbegin", `<svg data-pyramid data-small data-night="${d.night ? 1 : 0}" width="${w}" height="${H}" style="position:absolute;left:0;top:0;overflow:visible">${pyramidSvg({ ...d, pw, n: 5, th: 14, H, cx: mid, ink: false, rope: mid, ground, shelter: d.storm ? (X.flip ? [left + pw + 4, w - 3] : [3, left - 4]) : null })}</svg>`);
  if (!old) return;
  if (!ms) return old.remove();
  X.run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" });
  X.run.later(ms, () => old.remove());
}
const lightUp = (X, lit, ms = 500) => (X.band ? (setPlaza(X, { lit }), X.C.wait(ms)) : X.d && !X.d.dead ? fadeFrame(X.run, X.d, lit, ms, "lit") : X.C.wait(ms));
// A walker fades in at the card's end while already walking, and walks on to x.
function enter(X, a, from, to, delay) {
  const { C, run, y } = X;
  from = at(X, from);
  to = at(X, to);
  C.place(a, from, y, Math.sign(to - from) || 1);
  return C.wait(delay).then((go) => {
    if (!go) return false;
    run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
    a.el.style.opacity = "1";
    return C.walk(a, X.g, to);
  });
}
function walkOff(X, a, to, delay) {
  const { C, run } = X;
  to = at(X, to);
  return C.wait(delay).then((go) => {
    if (!go) return false;
    const ms = (Math.abs(to - a.x) / a.speed) * 1000;
    // gone for good once it has faded (the scene's own fade starts from what the style says)
    run.later(Math.max(0, ms - 800), () => {
      const f = run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" });
      f.finished.then(() => { a.el.style.opacity = "0"; f.cancel(); }, () => {});
    });
    return C.walk(a, X.g, to);
  });
}
// A mark or a thing on the stage of this scene.
function stageEl(X, html) {
  const e = document.createElement("div");
  e.style.cssText = "position:absolute;left:0;top:0";
  e.innerHTML = html;
  X.run.stage.appendChild(e);
  X.extra.push(e);
  return e;
}
// Breath in the cold: a small soft puff beside the mouth, on the side the person looks to, only from a face that is seen.
// Where each person's mouth is in its group's sheet: [column of its middle, row].
const MOUTHS = { dad: [[9, 20], [6, 13]], mum: [[6, 10], [16, 13]], old: [[7, 10], [17, 10]], friends: [[12, 10], [25, 10]], lone: [[9, 10]], one: [[9, 10]], mumS: [[9, 10]], manS: [[9, 10]], guard: [[8, 10]], seller: [[8, 10]], girl: [[7, 9]], boy: [[7, 9]], pour: [[8, 10], [19, 13]] };
// Whether the faces of a sheet are seen in frame f.
const faceIn = (kind, f) => (kind === "dad" ? dadSide(f) : !GROUPS[kind] || ![F.face, F.up, F.half, F.shrug, ...(kind === "friends" ? [F.look] : []), ...(["mum", "mumS", "manS", "old", "friends"].includes(kind) ? [F.a] : [])].includes(f));
const frameOf = (a) => Math.round(-(parseFloat((/translateX\((-?[\d.]+)/.exec(a.strips[0].style.transform) || [])[1]) || 0) / a.w);
function breaths(X, list) {
  const puffAt = (a, m, from) => {
    const at = actorAt(a.el);
    if (X.over || X.C.halted || !at || !shown(a.el) || !faceIn(a.kind, frameOf(a))) return;
    // whoever walks takes the puff along at his own pace, so that he never walks into it
    const gone = Math.max(-60, Math.min(60, ((at.x - from.x) / 90) * 1300)), low = (a.kind === "pour" ? a.f === 5 : a.f >= F.sit && a.f <= F.eat) ? 6 : 0;
    const x = at.x + at.d * (m[0] * 2 - at.w / 2 + 12) - 3, y = at.y - at.h + m[1] * 2 + low;
    const e = stageEl(X, `<div data-breath style="width:6px;height:4px;border-radius:3px;background:#e9f1fb;box-shadow:0 0 3px 1px rgba(104,130,168,.75)"></div>`);
    X.run.fx(e, [{ transform: `translate(${x}px,${y}px)`, opacity: 0.9 }, { transform: `translate(${x + gone * 0.5 + at.d * 2}px,${y - 3}px)`, opacity: 0.65, offset: 0.5 }, { transform: `translate(${x + gone + at.d * 4}px,${y - 7}px)`, opacity: 0 }], { duration: 1300, fill: "forwards" });
    X.run.later(1350, () => takeOff(X, e));
  };
  const go = () => {
    if (X.C.halted || X.over) return;
    list.forEach((a, i) => (MOUTHS[a.kind] || []).forEach((m, j) => X.run.later(i * 300 + j * 500, () => {
      const from = !X.over && !X.C.halted && a.el.isConnected && actorAt(a.el);
      if (from) X.run.later(90, () => puffAt(a, m, from));
    })));
    X.run.later(2600, go);
  };
  if (X.P.cold) go();
}
const takeOff = (X, e) => { e.remove(); const i = X.extra.indexOf(e); if (i >= 0) X.extra.splice(i, 1); };
// Dust low across the plaza, all to one side.
function dust(X) {
  if (!X.P.wind) return;
  const all = stageEl(X, "");
  for (let i = 0; i < 14; i++) {
    const e = document.createElement("div"), y = X.y - 5 - (i % 4) * 4, n = 12 + (i % 3) * 5;
    e.dataset.dust = "";
    e.style.cssText = `position:absolute;left:0;top:0;opacity:0;width:${n}px;height:3px;border-radius:2px;background:#c2a26d;box-shadow:${n - 6}px 3px 0 -1px #a8875a,-6px -3px 0 -1px #dcc59a`;
    all.appendChild(e);
    X.run.fx(e, [{ transform: `translate(${X.x0 + X.w - 20}px,${y}px)`, opacity: 0 }, { opacity: 0.95, offset: 0.15 }, { opacity: 0.95, offset: 0.8 }, { transform: `translate(${X.x0 + 6}px,${y + 3}px)`, opacity: 0 }], { duration: 2400 + (i % 5) * 300, delay: i * 230, iterations: Infinity });
  }
}
// An open umbrella over a group: the thin shaft stands in the fist its sheet draws, the cloth on top of it.
function umbrella(X, a, cloth, look_, seated, wide) {
  const q = a.kind === "pour" ? { col: POUR_POLE, middle: POUR_POLE } : poleOf(a.kind, X.P.rain, seated), hand = seated ? 17 : 14;
  if (!q) return null;
  X.run.wear(a.el, X.S.pole, (q.col + 1) * 2, (hand - 11) * 2, "pole");
  return (a.cloth = X.run.wear(a.el, X.S[cloth], (q.middle - (wide ? 16 : 10)) * 2, (hand - 16) * 2, look_));
}
// In the rain: the mother's, and one the old couple hold together.
const rainGear = (X, a) => { if (X.P.rain && poleOf(a.kind, true)) umbrella(X, a, "shadeRain", "umbrella", false); };
// A sunshade goes up over a group; the arm goes to the shaft with it.
function sunshade(X, a, i, o = {}) {
  if (a.kind !== "pour") remode(X, a, a.mode === "H" ? "Q" : "P");
  return umbrella(X, a, o.wide ? "shadeBig" : "shade" + (i % 4), "sunshade", !o.stand, o.wide);
}
// Everybody at their places, in the pose given.
function crowd(X, o = {}) {
  X.by = {};
  for (const [kind, x] of X.L.groups) {
    const a = actor(X, kind, x, { frame: o.frame, mode: o.mode, name: "visitor" });
    rainGear(X, a);
    X.by[kind] = a;
  }
  if (X.L.guard != null) X.guard = actor(X, "guard", X.L.guard, { frame: 5 });
  if (X.P.wind) Object.values(X.by).forEach((a) => lean(a));
  return Object.values(X.by);
}
const lean = (a) => { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "skewX(5deg)"; };
const raisers = (X) => [X.by.friends, X.by.lone, X.by.one].filter(Boolean);
// On a card the father comes and goes at its very end, slowly: his place is the first one there.
const edgeFor = (X, a) => (X.L.mode === "band" ? 14 : ((a.speed = off(X, a.x) < 30 ? 20 : a.speed), 7));
const $w = (X, ms) => $(X.C.wait(ms));

async function walkIn(X) {
  const { w } = X;
  X.dim = true;
  const list = [];
  X.by = {};
  X.L.groups.forEach(([kind, x]) => { X.by[kind] = actor(X, kind, x, { frame: F.side, mode: GROUPS[kind] && !X.P.storm ? "T" : "" }); list.push(X.by[kind]); });
  const back = [...list].reverse(); // the one whose place is farthest leads
  const speed = Math.max(34, Math.round(w / 8.5));
  back.forEach((a) => { a.speed = speed; rainGear(X, a); });
  // a small steady light held low in front of each group (the father's hands hold the boy)
  const glows = back.filter((a) => a.mode === "T" && GROUPS[a.kind].members).map((a) => {
    const m = GROUPS[a.kind].members, c = m[lampOf(m)][1] - (a.kind === "old" ? 1 : 0);
    a.el.fl.insertAdjacentHTML("beforeend", `<div data-light style="position:absolute;left:${(c + 6) * 2 - 7}px;top:${(a.h / 2 - 9) * 2 - 8}px;width:16px;height:16px;background:radial-gradient(circle,#fff3b8 0 1.6px,rgba(255,226,140,.45) 2.2px,rgba(255,226,140,0) 7.5px)"></div>`);
    return a;
  });
  breaths(X, back);
  let delay = 0;
  const walks = back.map((a) => { const d = delay, to = off(X, a.x); delay += ((a.w + 6) / speed) * 1000; return enter(X, a, a.kind === "dad" ? edgeFor(X, a) : 14, to, d); });
  await Promise.all(walks.map((p) => $(p)));
  await $w(X, 900);
  // lights put away, and they stand facing east
  glows.forEach((a) => { remode(X, a, ""); a.el.fl.querySelectorAll("[data-light]").forEach((e) => X.run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" })); });
  await $w(X, 500);
  list.forEach((a) => pose(X, a, F.face, 1));
  await $w(X, 1600);
}

async function sunrise(X) {
  const { P } = X;
  X.dim = true;
  setPlaza(X, { lit: 0 });
  const list = crowd(X);
  const dad = X.by.dad, up = raisers(X), band = X.L.mode === "band";
  // on a card they are seen from behind; along the bottom of the screen they face the side where the pyramid stands
  const Q = band ? { still: F.side, up: F.sideUp, half: F.sideHalf, shrug: F.sideShrug, awake: F.b } : { still: F.face, up: F.up, half: F.half, shrug: F.shrug, awake: F.a };
  if (band) {
    // along the bottom of the screen they come walking, and stop in their row
    const back = [...list].reverse(), speed = Math.max(40, Math.round(X.w / 5));
    let delay = 0;
    await Promise.all(back.map((a) => {
      const d = delay, to = off(X, a.x);
      delay += ((a.w + 6) / speed) * 1000;
      a.speed = speed;
      pose(X, a, F.side, 1);
      return $(enter(X, a, 14, to, d));
    }));
    back.forEach((a) => pose(X, a, Q.still, 1));
  } else await fadeUp(X, X.all, 900);
  breaths(X, X.all);
  dust(X);
  await $w(X, 3000); // nobody moves
  await $w(X, 600);
  // the warm line, tier by tier from the top down
  for (let i = 1; i <= X.tiers; i++) {
    if (P.warm) await lightUp(X, i, 550);
    else await $w(X, 550);
    if (X.C.halted) throw STOP;
  }
  await $w(X, 500);
  const lift = (a) => pose(X, a, Q.up);
  const lone = X.by.lone;
  if (P.cloud) {
    lone && lift(lone);
    await $w(X, 1200);
    const others = list.filter((a) => a !== lone);
    others.forEach((a) => a !== dad && pose(X, a, F.look)); // they look at each other
    await $w(X, 1600);
    others.forEach((a) => a !== dad && pose(X, a, Q.shrug));
    await $w(X, 1100);
    others.forEach((a) => a !== dad && pose(X, a, F.look)); // and smile
    await $w(X, 900);
    others.forEach((a) => a !== dad && pose(X, a, Q.still));
    up.filter((a) => a !== lone).forEach(lift); // some follow
  } else {
    lone && lift(lone);
    await $w(X, 900);
    up.filter((a) => a !== lone).forEach(lift);
  }
  await $w(X, 1700);
  if (dad) {
    pose(X, dad, Q.awake); // the boy wakes
    await $w(X, 1200); // and sees
    pose(X, dad, Q.up); // a moment late
  }
  await $w(X, 2800);
  // the light reaches the ground
  relight(X, false);
  setPlaza(X, { night: false });
  if (P.warm) { setPlaza(X, { light: true }); }
  await $w(X, 1200);
  [...up, dad].filter(Boolean).forEach((a) => pose(X, a, Q.half));
  await $w(X, 900);
  up.forEach((a) => pose(X, a, Q.still));
  dad && pose(X, dad, Q.awake);
  // the warm line pales into daylight
  if (P.warm) { if (X.band) setPlaza(X, { pale: true }); else if (X.d && !X.d.dead) { X.d.data.light = false; fadeFrame(X.run, X.d, true, 1800, "pale"); } }
  await $w(X, 600);
  const old = X.by.old, friends = X.by.friends;
  old && pose(X, old, F.a); // the old couple embrace
  friends && pose(X, friends, F.a); // the friends take a photograph of themselves
  await $w(X, 4200);
}

// Sit down where they stand: a crouch, then on the cloth.
async function sitDown(X, list) {
  list.forEach((a) => { pose(X, a, F.side); X.run.fx(a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(7px)" }], { duration: 500, easing: "ease-in" }); });
  await $w(X, 450);
  list.forEach((a) => pose(X, a, F.sit));
}
const clothsFor = (X, list) => list.map((a) => [Math.round(a.x - X.x0), a.w + 2]);

async function afterSun(X) {
  const { P, C } = X;
  setPlaza(X, { lit: P.warm ? X.tiers : 0, frost: false });
  crowd(X);
  const mum = X.by.mum;
  // the girl on her own, so that she can walk to the stair
  let girl = null, mother = null;
  if (mum && !P.rain) {
    const mx = off(X, mum.x);
    mum.el.remove();
    X.all.splice(X.all.indexOf(mum), 1);
    mother = actor(X, "mumS", mx - 9);
    girl = actor(X, "girl", mx + 11, { frame: 4, name: "girl" });
    X.by.mum = mother;
  }
  if (X.guard) pose(X, X.guard, 4, -1);
  const dad = !P.rain && !P.storm && X.by.dad;
  let pair = null;
  if (dad) {
    const from = off(X, dad.x);
    dad.el.remove();
    X.all.splice(X.all.indexOf(dad), 1);
    pair = X.by.dad = actor(X, "pour", from - 2, { frame: 0 });
  }
  const sitters = X.all.filter((a) => a !== X.guard && a !== girl && a !== pair);
  await fadeUp(X);
  dust(X);
  breaths(X, X.all);
  await $w(X, 700);
  if (!P.rain && !P.storm) {
    setPlaza(X, { cloths: clothsFor(X, pair ? [...sitters, pair] : sitters) });
    await $w(X, 300);
    if (pair) X.run.later(450, () => pose(X, pair, 5));
    await sitDown(X, sitters);
    if (girl) pose(X, girl, 4);
    await $w(X, 700);
    sitters.forEach((a) => pose(X, a, F.reach)); // into the bags
    await $w(X, 700);
  }
  if (P.sunshade && P.hot) sitters.forEach((a, i) => sunshade(X, a, i));
  // in the rain and under the shelter breakfast is eaten on their feet
  sitters.forEach((a) => pose(X, a, P.rain || P.storm ? F.standEat : F.eat));
  // the girl walks to the stair's foot and looks up it; the guard tells her kindly
  if (girl && X.guard) {
    const home = girl.x, foot = at(X, X.L.rope + 2);
    girl.speed = Math.max(34, Math.abs(foot - home) / 2.2);
    girl.el.parentNode.appendChild(girl.el);
    // (under the shelter she goes to the guard, and he points out at the rope in the rain)
    await $(C.walk(girl, X.g, P.storm ? X.guard.x - 24 * X.s : foot));
    pose(X, girl, 5, 1);
    await $w(X, 900);
    pose(X, X.guard, 6, P.storm ? 1 : -1); // the rope
    await $w(X, 1300);
    pose(X, X.guard, 7, 1); // the view from where she stands
    pose(X, girl, 4, 1);
    await $w(X, 1300);
    pose(X, X.guard, 4, -1);
    for (let i = 0; i < 2; i++) { pose(X, girl, 6); await $w(X, 300); pose(X, girl, 4); await $w(X, 250); }
    await $(C.walk(girl, X.g, home));
    pose(X, girl, P.storm ? 4 : 7, 1);
    await $w(X, 1200);
  } else await $w(X, 7000);
}
async function shade(X) {
  const { P, C, w, s } = X;
  setPlaza(X, { lit: P.warm ? X.tiers : 0, frost: false });
  const dry = !P.rain && !P.storm;
  const list = crowd(X);
  const dad = X.by.dad, mum = X.by.mum;
  // the father and the boy stand on the ground now
  let pair = null;
  if (dad && dry) {
    const from = off(X, dad.x);
    dad.el.remove();
    X.all.splice(X.all.indexOf(dad), 1);
    pair = actor(X, "pour", from + 2, { frame: 0 });
    X.by.dad = pair;
  }
  const sitters = list.filter((a) => a !== mum && a !== dad && a !== X.guard), lone = X.by.lone, band = X.L.mode === "band";
  if (lone && !band) lone.d = -s; // she looks towards the others, and the seller
  if (dry) {
    sitters.forEach((a) => pose(X, a, F.sit));
    setPlaza(X, { cloths: clothsFor(X, pair ? [...sitters, pair] : sitters) });
  }
  // the water seller, a thing's reach from whoever he serves: [the place right of a group, or left of it]
  const near = { mum: 30, dad: -28, friends: -32, lone: -22 };
  const seller = !band && mum && actor(X, "seller", off(X, mum.x) + (P.storm ? 34 : near.mum), { frame: 4, dir: -1, speed: Math.max(44, Math.round(w / 8)) });
  if (seller) X.all[0].el.parentNode.insertBefore(seller.el, X.all[0].el); // he passes behind whoever sits, and serves in front
  if (mum) pose(X, mum, F.side);
  if (lone && !dry) pose(X, lone, F.side);
  await fadeUp(X);
  dust(X);
  await $w(X, 600);
  if (P.sunshade) {
    sitters.forEach((a, i) => { sunshade(X, a, i); pose(X, a, F.eat); });
    if (mum) sunshade(X, mum, 1, { stand: true });
    await $w(X, 800);
    // hats go on
    [...sitters, mum].filter(Boolean).forEach((a) => remode(X, a, "Q"));
    if (pair) remode(X, pair, "H");
  }
  if (P.wind) sitters.forEach(lean);
  await $w(X, 700);
  if (!seller) {
    if (!dry) return $w(X, 6000);
    // along the bottom of the screen nobody sells: one after the other they reach into their bags, and eat
    for (let i = 0; i < 6; i++) { const a = sitters[i % sitters.length]; pose(X, a, F.reach); await $w(X, 700); pose(X, a, F.eat); await $w(X, 400); }
    return;
  }
  // how each group waves him down, and how it stands or sits after that
  const served = new Set(), sits = (a) => dry && a !== mum && a !== dad;
  const rest = (a) => pose(X, a, served.has(a) ? F.hold : sits(a) ? (P.sunshade ? F.eat : F.sit) : F.side);
  const wave = async (...who) => {
    const list = who.filter(Boolean), left = (a) => (a.x - seller.x) * s > 0 && a !== lone && a !== dad;
    for (const a of list) pose(X, a, sits(a) ? (left(a) ? F.waveL : F.waveR) : left(a) ? F.cL : F.c, a === lone || a === dad ? Math.sign(seller.x - a.x) * s || 1 : 1);
    await $w(X, 1200);
    list.forEach((a) => (a === dad ? pose(X, a, F.side, 1) : rest(a)));
  };
  // he holds out a bottle, a hand closes round it, and only then does he let go
  const serve = async (a) => {
    pose(X, seller, 5, Math.sign(a.x - seller.x) * s);
    await $w(X, 700);
    pose(X, a, F.take);
    pose(X, seller, 4);
    await $w(X, 700);
    pose(X, a, F.drink);
    await $w(X, 1000);
    served.add(a);
    rest(a);
  };
  const front = (on) => { seller.el.style.zIndex = on ? "1" : ""; };
  const to = (x) => { front(false); return $(C.walk(seller, X.g, x)).then(() => { front(true); pose(X, seller, 4); }); };
  front(true);
  if (P.storm) {
    // under the shelter everybody is within a few steps: he turns to one side and to the other
    await wave(dad, X.by.old, mum);
    pose(X, seller, 4, 1);
    await wave(X.by.friends, lone);
    return $w(X, 3000);
  }
  await wave(X.by.old, mum);
  if (dry) await serve(mum);
  const father = pair || dad;
  if (pair) {
    await to(pair.x + near.dad * s);
    pose(X, seller, 4, 1);
  } else if (father) {
    // in the rain the father stands at the row's far end: on a small card the seller goes over to him
    if (X.L.mode === "mid") await to(father.x + 32 * s);
    pose(X, seller, 4, -1);
    await wave(dad);
  }
  if (pair && P.water) {
    // the father takes a bottle, turns, pours a little over the boy's head, and the boy has the rest
    pose(X, pair, 1, 1);
    await $w(X, 500);
    pose(X, seller, 5, 1);
    await $w(X, 700);
    pose(X, pair, 6);
    pose(X, seller, 4);
    await $w(X, 600);
    pose(X, pair, 2);
    await $w(X, 600);
    pose(X, pair, 3);
    await $w(X, 500);
    pose(X, pair, 4); // the boy shrieks
    const m = stageEl(X, `<div data-shriek style="font:bold 18px sans-serif;color:#d63a33;text-shadow:1px 1px 0 #fff,-1px -1px 0 #fff">!</div>`);
    const up = (dy) => `translate(${pair.x + (s > 0 ? 24 : -30)}px,${pair.y - 50 - dy}px)`;
    X.run.fx(m, [{ transform: up(0), opacity: 1 }, { transform: up(6), opacity: 1, offset: 0.7 }, { transform: up(12), opacity: 0 }], { duration: 1400, fill: "forwards" });
    X.run.later(1420, () => takeOff(X, m));
    await $w(X, 1500);
    pose(X, pair, 7);
    await $w(X, 700);
    pose(X, pair, 8);
    await $w(X, 1000);
    pose(X, pair, 9);
    if (P.sunshade) sunshade(X, pair, 2);
    await $w(X, 500);
  }
  for (const a of [X.by.friends, lone].filter(Boolean)) {
    await to(a.x + near[a.kind] * s);
    pose(X, seller, 4, 1);
    await wave(a);
    if (dry) await serve(a);
  }
  if (P.hot && P.sunshade) {
    // the box is empty: he sits down where he is, and the sunshade beside him is moved over him too
    const host = lone || pair, by = host === lone ? 14 : -20;
    if (host === pair) { await to(pair.x - 31 * s); pose(X, seller, 4, 1); }
    pose(X, seller, 6, 1);
    const c = host && host.cloth;
    if (c) { X.run.fx(c, [{ transform: "translateX(0px)" }, { transform: `translateX(${by}px)` }], { duration: 600, easing: "ease-in-out", fill: "forwards" }); }
    await $w(X, 3200);
  } else await $w(X, 1200);
}

async function plaza(X) {
  const { P, C, x0, w } = X;
  setPlaza(X, { lit: P.warm ? X.tiers : 0, frost: false });
  X.by = {};
  const wide = X.L.mode === "wide" || X.L.mode === "band", dry = !P.rain && !P.storm;
  // the family at the left round its sunshade, the woman alone at the right end, the low platforms between them;
  // along the bottom of the screen she sits before the small pyramid, in a storm all are under the shelter's roof
  const band = X.L.mode === "band", guards = X.L.guard != null && !P.storm && !band, lx = band ? Math.min(w - 20, X.L.pyr[0] - 20) : P.storm ? Math.round(w * 0.7) - 20 : guards ? w - 46 : w - 20, px_ = wide ? 86 : 20;
  const lone = actor(X, "lone", lx, { frame: dry ? F.a : F.face });
  let father = null;
  if (wide) {
    X.by.old = actor(X, "old", 23, { frame: dry ? F.sit : F.side });
    rainGear(X, X.by.old);
    father = actor(X, "manS", 60, { frame: dry ? F.sit : F.side });
  }
  const mother = actor(X, "mumS", px_, { frame: F.side });
  rainGear(X, mother);
  // the guard stands at the card's end, where the children never run
  if (guards) X.guard = actor(X, "guard", w - 11, { frame: 5 });
  const from = band ? 160 : P.storm ? Math.round(px_ + (lx - px_) * 0.42) : wide ? X.L.rope + 36 : px_ + 66, toX = Math.max(from + 44, Math.round(lx - 26));
  const girl = actor(X, "girl", from, { frame: 4, name: "girl" });
  const boy = actor(X, "boy", from + 28, { frame: 4, name: "boy" });
  [girl, boy].forEach((a) => { a.el.parentNode.insertBefore(a.el, lone.el); }); // they play behind her
  // the family's cloth reaches as far as the children will sit, clear of the stair
  setPlaza(X, { cloths: dry ? [...clothsFor(X, [lone, X.by.old].filter(Boolean)), wide ? [px_ + 7, 104] : [px_ + 20, 84]] : [] });
  await fadeUp(X);
  dust(X);
  if (P.sunshade) { sunshade(X, mother, 1, { stand: true, wide: true }); await $w(X, 500); remode(X, mother, "Q"); }
  girl.speed = boy.speed = Math.max(60, (toX - from) / 1.4);
  // tag between the low platforms
  for (let i = 0; i < 2; i++) {
    const a = from + (i ? 8 : 0);
    await Promise.all([$(C.walk(boy, X.g, x0 + toX)), $(C.wait(240).then(() => C.walk(girl, X.g, x0 + toX - 28)))]);
    await Promise.all([$(C.walk(girl, X.g, x0 + a)), $(C.wait(240).then(() => C.walk(boy, X.g, x0 + a + 28)))]);
  }
  pose(X, mother, F.c, 1); // called back to the umbrella
  await $w(X, 900);
  await Promise.all([$(C.walk(girl, X.g, x0 + px_ + 23)), $(C.walk(boy, X.g, x0 + px_ + 42))]);
  pose(X, mother, F.side, 1);
  [girl, boy].forEach((a) => pose(X, a, dry ? 7 : 4, -1));
  await $w(X, 3000);
}

async function leaving(X) {
  const { P, C, w } = X;
  X.dim = false;
  const dry = !P.rain && !P.storm;
  setPlaza(X, { lit: 0, frost: false });
  X.by = {};
  const list = X.L.groups.map(([kind, x]) => { const a = actor(X, kind, x, { frame: F.side, dir: -1, mode: dry && GROUPS[kind] ? "L" : "" }); X.by[kind] = a; rainGear(X, a); return a; });
  await fadeUp(X);
  dust(X);
  breaths(X, list);
  await $w(X, 600);
  // shaken and folded: each cloth up in the hands, then small; they look the way they will go, and nobody changes places
  const shakers = dry ? list.filter((a) => a.kind !== "dad" && a.kind !== "old") : [];
  setPlaza(X, { cloths: [] });
  for (let i = 0; i < 6; i++) { shakers.forEach((a) => pose(X, a, i % 2 ? F.c : F.b)); await $w(X, 450); }
  shakers.forEach((a) => pose(X, a, F.side));
  await $w(X, 900);
  // the route back, white clothes a little dusty
  list.forEach((a) => { a.speed = Math.max(34, Math.round(w / 8)); pose(X, a, F.side, -1); });
  const walks = [];
  const old = X.by.old;
  list.forEach((a, i) => { if (a !== old) walks.push(walkOff(X, a, a.kind === "dad" ? edgeFor(X, a) : 14, i * 200)); });
  if (old) {
    // the old man stops once, turns and lifts his hat to the pyramid
    const spot = Math.min(old.x - 16, X.x0 + Math.max(40, Math.round(w * 0.3)));
    walks.push((async () => {
      if (!(await C.wait(900)) || !(await C.walk(old, X.g, spot))) return false;
      pose(X, old, F.b, -1); // she stays as she is: only he turns round, in the sheet
      old.el.dataset.hat = "up";
      if (!(await C.wait(2200))) return false;
      delete old.el.dataset.hat;
      pose(X, old, F.side, -1);
      return walkOff(X, old, 14, 200);
    })());
  }
  await Promise.all(walks.map((p) => $(p)));
}

async function pyramidNight(X) {
  const { P, C, w } = X;
  X.dim = true;
  setPlaza(X, { lit: 0, light: false, night: true, frost: P.cold });
  const g = actor(X, "guard", 14, { frame: 9, speed: Math.max(36, Math.round(w / 8)), dim: true });
  const glow = () => g.el.fl.insertAdjacentHTML("beforeend", `<div data-light style="position:absolute;left:20px;top:35px;width:12px;height:12px;border-radius:6px;background:rgba(255,214,120,.35)"></div>`);
  glow();
  if (P.storm) {
    C.place(g, X.x0 + Math.round(w * 0.3), X.y, 1);
    await fadeUp(X);
    await $w(X, 2000);
    pose(X, g, 8, 1);
    await $w(X, 3000);
    pose(X, g, 9, 1);
    await $w(X, 2500);
    return;
  }
  breaths(X, [g]);
  dust(X);
  const stair = Math.max(40, X.L.rope - 26);
  await $(enter(X, g, 12, stair, 0));
  pose(X, g, 9, 1);
  await $w(X, 700);
  pose(X, g, 8, 1); // looks up at the stair
  await $w(X, 2200);
  pose(X, g, 9, 1);
  await $w(X, 500);
  await $(walkOff(X, g, w - 14, 0));
}
const PLAY = { "walk-in": walkIn, sunrise, "after-sun": afterSun, shade, plaza, leaving, "pyramid-night": pyramidNight };

async function equinoccio(run, ctx) {
  const P = planOf(ctx), cell = cellOf(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites();
  const D = diaryOf(run, "eqDate"), n = D.st[cell] || 0, scene = pickScene(cell, n);
  const st = run.eq || (run.eq = { el: null, d: null });
  const cards = DECOR.forPass(run.owner);
  let card = cards.find((c) => c.el === st.el && c.room >= 60) || chooseCard(cards);
  const w = card ? Math.round(card.width) : innerWidth;
  const night = cell === "night" || cell === "small", dawnLike = cell === "dawn" || cell === "small";
  const fog = P.fog ? { small: 0, dawn: 0, morning: scene === "shade" ? 4 : 2, afternoon: 5, dusk: 5, night: 2 }[cell] : null;
  const L = layout(w, scene, !card, P.rain || P.storm), { flip, lit: side } = facing(cell, L, card ? card.left : 0, innerWidth);
  let tiers = 5;
  if (card) {
    const T = tiersFor(upOn(card, cards), modeOf(w)), high = Math.max(T.n * T.th + 8, P.storm ? 84 : 0); // the box; its picture stands on the bottom of it
    tiers = T.n;
    st.el = card.el;
    const data = { scene, flip, side, tiers, th: T.th, pale: scene !== "sunrise", storm: P.storm, snow: P.snow, fog, night: night || cell === "dawn", lit: 0, light: false, frost: P.frost && dawnLike, cloths: [], wind: P.wind };
    if (!st.d || st.d.dead) {
      st.d = run.decorate({
        id: "eq-plaza", zone: "top", h: high, inset: 0, sink: 3, data,
        pick: (cs) => cs.filter((c) => c.el === st.el),
        draw: drawPlaza, grow: (box) => fadeIn(box, 700), leave: fadeOut,
      });
    } else { Object.assign(st.d.data, data); DECOR.redraw(st.d); }
  }
  D.st = { ...D.st, [cell]: n + 1 };
  const g = card ? cardLeg(card, -1, 4) : null;
  return castPass(run, { legs: g ? [g] : null, cycle: 520 }, async (C) => {
    const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 1, x0 = card ? card.left : 0;
    const X = { run, ctx, P, S, C, g, y, x0, w, scene, d: card ? st.d : null, tiers, L, flip, s: flip ? -1 : 1, all: [], extra: [], dim: night, over: false, guard: null, by: {} };
    // in a storm everybody is under the shelter's long roof at the plaza's edge
    if (P.storm && card) {
      const half = { dad: 14, mum: 19, old: 21, friends: 24, lone: 12, one: 12, mumS: 12 };
      // the mother and the girl stand next to the guard at breakfast; the water seller gets a place beside them at noon
      if (scene === "after-sun") X.L.groups.sort((a, b) => (a[0] === "mum") - (b[0] === "mum"));
      X.L.groups.sort((a, b) => (b[0] === "dad") - (a[0] === "dad")); // the father at the far end from the pyramid
      const gap = scene === "shade" ? 30 : 0, room = w * 0.7 - 12 - gap - (X.L.guard != null ? 20 : 0);
      const need = X.L.groups.reduce((sum, q) => sum + 2 * half[q[0]], 0), squeeze = Math.min(1, room / (need || 1));
      let at = 6;
      X.L = { ...X.L, guard: X.L.guard != null ? Math.round(w * 0.7) - 16 : null, groups: X.L.groups.map(([kind]) => { const c = at + half[kind] * squeeze; at += 2 * half[kind] * squeeze + (kind === "mum" ? gap : 0); return [kind, Math.round(c)]; }) };
    }
    // no card wide enough: the small stepped shape at the far side of the bottom edge
    if (!card) {
      const el = stageEl(X, "");
      el.dataset.eqBand = "";
      el.style.transform = `translate(0px,${y - BAND_H + 3}px)`;
      X.band = { el, data: { lit: 0, side, pale: scene !== "sunrise", night: night || cell === "dawn", snow: P.snow, fog, storm: P.storm, frost: P.frost && dawnLike, cloths: [], wind: P.wind } };
      drawBand(X);
      X.tiers = 5;
      run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    }
    try {
      X.run.later(0, () => windward(X));
      await PLAY[scene](X);
      const last = vanish(X);
      for (const e of X.extra) run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: FADE, fill: "forwards" });
      await $(last);
      if (X.d) setPlaza(X, { cloths: [] });
      await $w(X, 500);
    } finally {
      X.over = true;
      for (const e of X.extra) e.remove();
    }
    return true;
  });
}

defineSeason({
  id: "equinoccio-de-primavera-mx",
  name: "Equinoccio de primavera",
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.fixed(3, 20, 3, 21),
  region: "Estado de México",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: equinoccio,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "people in white", select: '[data-sf-actor="visitor"]' },
    decor: { name: "the pyramid", id: PLAZA, min: 1 },
  },
  internals: { ART, EQ_PAL, F, GROUPS, SCENES, sceneOf, pickScene, planOf, sunSide, facing, layout, stairOf, faceIn, modeOf, tiersFor, tiersOf, pyramidSvg, groundSvg, clearUp, poleOf, people, sprites },
});
