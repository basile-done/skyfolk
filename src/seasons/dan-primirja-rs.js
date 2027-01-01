// dan-primirja-rs: Dan primirja, 11 November (a quiet show: a rock plant that has dried out turns green when a girl gives it water and comes into flower, and the same flower is on every coat)
//
// Natalie's ramonda and the badge with its flower are the day's own. The
// family, the way to the rock, the flask, the drawing, the bird and the
// weather are the show's own. The plant is drawn larger than it is and stands
// in flower on this day as the emblem: in nature it flowers from April to June.
// No soldier, uniform, weapon, grave, wreath, candle or flag, and no joke.

// ---- colours
const DP_PAL = {
  ...PAL,
  J: "#d9a520", S: "#a9780f", L: "#f3ce55", G: "#5b606b", g: "#3d414a", M: "#356049", m: "#244535",
  B: "#7d5439", b: "#5c3c28", Y: "#31497c", y: "#223458", T: "#34353f", h: "#241f22", a: "#6b4a2c",
  W: "#eeece6", C: "#8c7150", K: "#6d6a70", I: "#efdfc0", Z: "#aab0bb", U: "#9a9da3", u: "#74777e",
  P: "#a43be0", Q: "#ecd0ff", E: "#2c5b34", e: "#63a35a", R: "#8a5a2b", r: "#bd8a55", x: "#bca890", X: "#8a7360",
  F: "#b8c4d0", f: "#6f7f91", V: "#3f7c86", v: "#9fd0ff", w: "#f6f4ee",
  1: "#9ba1aa", 2: "#7b818c", 3: "#5f6570", 4: "#6d8a4a", 5: "#c3c8cf", 6: "#e8eef6", 7: "#b9cbe0",
  8: "#8a5b3a", 9: "#5f3c24", 0: "#b07c50", q: "#ffd23a", c: "#c8402f",
};
// The same colours, the rock pale in the heat.
const PALE_PAL = { ...DP_PAL, 1: "#c9c6bd", 2: "#b1aea6", 3: "#98958e", 4: "#9aa36b", 5: "#e6e3da" };
const W_ = 34, H_ = 36, CX = 15;

// ---- people
// who: legs, torso, coat and its shade, widths at shoulder and hem, how far the
// coat hangs under the hip, a standing stoop, the hair.
const BODY = {
  girl: { L: 6, T: 7, coat: "J", shade: "S", w0: 6, w1: 8, hem: 2, lean: 0, hair: "h", bob: true, legs: "T", arm: 3.5 },
  gp: { L: 9, T: 11, coat: "G", shade: "g", w0: 7, w1: 9, hem: 6, lean: 2, hair: "W", beard: true, cap: true, legs: "T", arm: 5 },
  mom: { L: 9, T: 10, coat: "M", shade: "m", w0: 6, w1: 8, hem: 4, lean: 0, hair: "h", short: true, legs: "T", arm: 4.5 },
  oldw: { L: 7, T: 9, coat: "B", shade: "b", w0: 7, w1: 9, hem: 4, lean: 3, hair: "Z", bun: true, legs: "T", arm: 4, stick: true },
  young: { L: 9, T: 10, coat: "Y", shade: "y", w0: 7, w1: 7, hem: 1, lean: 0, hair: "a", short: true, legs: "T", arm: 4.5 },
};
// The head, its top left at (x, y); face: side, down, up, front, back (turned to look behind).
function headOn(g, who, x, y, face, o, wind) {
  const [P] = pen(g), B = BODY[who], h = B.hair;
  const flip = face === "back", Q = (c, r, ch) => P(x + (flip ? 6 - c : c), y + r, ch);
  const span = (a, b, r, ch) => { for (let c = a; c <= b; c++) Q(c, r, ch); };
  const dn = face === "down" ? 1 : face === "up" ? -1 : 0;
  span(1, 4, 0, h); span(0, 5, 1, h);
  if (face === "front") {
    for (let r = 2; r <= 5; r++) span(1, 5, r, "s");
    span(0, 6, 1, h); span(2, 4, 6, "s");
    for (let r = 2; r <= (B.bob ? 6 : 3); r++) { Q(0, r, h); Q(6, r, h); }
    Q(2, 3, "k"); Q(4, 3, "k"); Q(3, 5, "d");
  } else {
    span(1, 5, 2, "s"); span(1, 6, 3, "s"); span(1, 6, 4, "s"); span(1, 5, 5, "s"); span(2, 4, 6, "s");
    Q(6, 4, "s");
    for (let r = 2; r <= (B.bob ? 6 : B.beard ? 5 : 3); r++) { const s = B.bob && r >= 5 ? wind : 0; Q(0 + s, r, h); Q(1 + s, r, h); }
    Q(2, 2, h);
    if (B.bob && dn >= 0 && !o.hood) { span(2, 5, 2, h); }
    if (dn > 0) { if (!o.hood) { span(2, 5, 2, h); span(2, 3, 3, h); } Q(3, 4, "k"); Q(5, 4, "k"); Q(4, 6, "d"); }
    else if (dn < 0) { Q(3, 2, "k"); Q(5, 2, "k"); Q(5, 4, "d"); } // a skin row between eyes and mouth
    else { Q(3, 3, "k"); Q(5, 3, "k"); Q(4, 5, "d"); }
  }
  if (B.bun) { Q(0, 0, h); Q(-1, 1, h); Q(0, 2, h); Q(-1, 2, h); }
  if (B.beard) {
    const r = 5 + dn;
    if (face === "front") { span(1, 5, r - 1, "W"); span(0, 6, r, "W"); span(1, 5, r + 1, "W"); span(2, 4, r + 2, "W"); Q(3, r, "a"); Q(1, r - 1, "s"); Q(5, r - 1, "s"); }
    else { Q(1, r - 1, "W"); Q(2, r - 1, "W"); span(4, 6, r - 1, "W"); span(1, 6, r, "W"); span(2, 6, r + 1, "W"); span(3, 5, r + 2, "W"); Q(5, r, "a"); }
  }
  if (o.hood) {
    const c = B.coat;
    span(1, 4, -1, c); span(0, 5, 0, c); span(-1, 6, 1, c);
    if (face === "front") for (let r = 2; r <= 6; r++) { Q(0, r, c); Q(6, r, c); Q(-1, r, c); }
    else { for (let r = 2; r <= 6; r++) { Q(-1, r, c); Q(0, r, c); Q(1, r, c); } Q(2, 2, c); }
  }
}
const capOn = (g, x, y) => { const [, H] = pen(g); H(x + 1, x + 4, y - 1, "C"); H(x, x + 5, y, "C"); H(x, x + 7, y + 1, "a"); };
const capFront = (g, x, y) => { const [, H] = pen(g); H(x + 1, x + 5, y - 1, "C"); H(x, x + 6, y, "C"); H(x + 1, x + 5, y + 1, "a"); };
// A flat cap held in a hand at (x, y).
// held by its top: the round crown under the fingers, the peak sticking out
const capHeld = (g, x, y) => { const [, H] = pen(g); H(x - 1, x + 2, y, "C"); H(x - 2, x + 3, y + 1, "C"); H(x - 3, x + 3, y + 2, "C"); H(x - 3, x + 6, y + 3, "a"); };
const FLOWER = [".P.P.", "PPPPP", ".PQP.", "PPPPP", ".P.P."];
const HELD = {
  flower: (g, x, y) => stampOn(g, FLOWER, x - 1, y - 3),
  flask: (g, x, y) => stampOn(g, [".kk.", "FFFf", "FwFf", "FFFf", "FFFf"], x - 1, y - 3),
  flaskLow: (g, x, y) => stampOn(g, [".kk.", "FFFf"], x - 1, y - 1),
  flaskCap: (g, x, y) => stampOn(g, ["FFFf", "FwFf", "FFFf", "FFFf"], x - 1, y - 2),
  flaskPour: (g, x, y) => stampOn(g, ["FF....", "FFFF..", ".FwFF.", "..fFkk"], x - 2, y - 2),
  flaskUp: (g, x, y) => stampOn(g, ["FFFf", "FFFf", "FwFf", "FFFf", ".kk."], x - 1, y - 2),
  cup: (g, x, y) => stampOn(g, ["wwww", "FFFF", ".FF."], x - 1, y - 2),
  thermos: (g, x, y) => stampOn(g, [".kk.", "VVVV", "VwVV", "VVVV", "VVVV", "VVVV"], x - 1, y - 4),
  thermosCapped: (g, x, y) => stampOn(g, ["wwww", "FFFF", "VVVV", "VwVV", "VVVV", "VVVV", "VVVV"], x - 1, y - 5),
  thermosPour: (g, x, y) => stampOn(g, ["VV.....", "VVVV...", ".VwVV..", "..VVVkk"], x - 2, y - 2),
  thermosTop: (g, x, y) => stampOn(g, [".kk.", "VVVV"], x - 1, y - 1),
  pencil: (g, x, y) => { line(g, x - 1, y - 2, x + 2, y + 1, "q"); pen(g)[0](x + 3, y + 2, "k"); },
};
function stampOn(g, rows, x, y) {
  const [P] = pen(g);
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); }));
}
// Where the parts of a pose are (grid cells), for the drawing and the overlays.
function geom(who, p) {
  const B = BODY[who], legs = p.legs || "stand";
  const hip = legs === "squat" ? H_ - 4 : legs === "sit" ? H_ - 6 : H_ - 1 - B.L;
  const T = legs === "squat" ? B.T - 1 : B.T, sy = hip - T + 1 + (p.drop || 0), lean = B.lean + (p.lean || 0);
  const shift = (r) => Math.round((lean * Math.max(0, hip - r)) / T);
  const s = shift(sy + 1);
  const arm = (def, sh) => { const a = def; return { sh, el: [sh[0] + a[0][0], sh[1] + a[0][1]], hand: [sh[0] + a[1][0], sh[1] + a[1][1]] }; };
  const A = B.arm, f = arm(p.f || [[1, A], [1, A * 2 - 1]].map((q) => q.map(Math.round)), [CX + 1 + s, sy + 1]);
  const b = arm(p.b || [[-2, A], [-3, A * 2 - 1]].map((q) => q.map(Math.round)), [CX - 2 + s, sy + 1]);
  return { B, legs, hip, sy, shift, f, b, hx: CX - 3 + shift(sy) + (p.hdx || 0), hy: sy - 7 + (p.hdy || 0) };
}
function armOn(g, a, ch) {
  for (const o of [0, 1]) { line(g, a.sh[0] + o, a.sh[1], a.el[0] + o, a.el[1], ch); line(g, a.el[0] + o, a.el[1], a.hand[0] + o, a.hand[1], ch); }
  const [, H] = pen(g);
  H(a.hand[0], a.hand[0] + 1, a.hand[1], "s"); H(a.hand[0], a.hand[0] + 1, a.hand[1] + 1, "s");
}
function legsOnG(g, G) {
  const [P, H] = pen(g), { B, hip, legs } = G, c = B.legs;
  if (legs === "squat") {
    for (const r of [hip, hip + 1]) H(CX - 2, CX + 5, r, c);
    H(CX + 4, CX + 5, hip + 2, c); H(CX - 2, CX - 1, hip + 2, c);
    H(CX + 3, CX + 6, H_ - 1, "k"); H(CX - 3, CX - 1, H_ - 1, "k");
  } else if (legs === "sit") {
    for (const r of [hip, hip + 1]) H(CX - 2, CX + 6, r, c);
    for (let r = hip + 2; r < H_ - 1; r++) H(CX + 5, CX + 6, r, c);
    H(CX + 5, CX + 8, H_ - 1, "k");
  } else if (legs[0] === "w") {
    const [a, b] = [[-3, 3], [-1, 1], [3, -3], [1, -1]][+legs[1]], up = legs === "w1" ? 0 : legs === "w3" ? 1 : -1;
    [a, b].forEach((d, i) => {
      const y = H_ - (up === i ? 3 : 2);
      line(g, CX - 2, hip, CX - 2 + d, y, c); line(g, CX - 1, hip, CX - 1 + d, y, c);
      H(CX - 2 + d, CX + d, y + 1, "k");
    });
  } else {
    for (const x of [CX - 3, CX + 1]) { for (let r = hip + 1; r < H_ - 1; r++) H(x, x + 1, r, c); H(x, x + 2, H_ - 1, "k"); }
  }
}
// One frame. o: hood, open (the coat), wind (-1, 0, 1: to which side of the grid cloth blows), cap (where the
// grandfather's is unless the pose says: head, hand, none).
function figure(who, p, o = {}) {
  const g = grid(W_, H_), [P, H] = pen(g), G = geom(who, p), B = G.B, wind = o.wind || 0;
  const cap = B.cap ? p.cap || o.cap || "head" : "none";
  if (!p.bFront) armOn(g, G.b, B.shade);
  legsOnG(g, G);
  const low = G.legs === "squat" || G.legs === "sit";
  const end = Math.min(G.hip + (low ? 0 : B.hem), H_ - 3);
  for (let r = G.sy; r <= end; r++) {
    const k = (r - G.sy) / Math.max(1, end - G.sy), w = Math.round(B.w0 + (B.w1 - B.w0) * k) + (o.open && k > 0.5 ? 1 : 0);
    const blow = wind * (r >= end - 1 ? 2 : r > G.hip - 2 ? 1 : 0);
    const x = CX - Math.floor(w / 2) + G.shift(r) + Math.min(0, blow), x1 = x + w - 1 + Math.abs(blow);
    H(x, x1, r, B.coat);
    if (o.open) { P(x1 - 2, r, "U"); P(x1 - 3, r, "U"); }
    else if (r > G.sy + 1 && who !== "young") P(x1 - 1, r, B.shade);
    if (who === "girl" && r <= G.sy + 3) H(x1 - 2 - (r - G.sy < 2 ? 1 : 0), x1 - 1, r, "L");
  }
  headOn(g, who, G.hx, G.hy, p.head || "side", o, wind);
  if (cap === "head") (p.head === "front" ? capFront : capOn)(g, G.hx, G.hy);
  if (B.stick && !p.noStick) line(g, G.f.hand[0] + 1, G.f.hand[1], G.f.hand[0] + 3, H_ - 1, "9");
  if (p.bFront) armOn(g, G.b, B.shade);
  armOn(g, G.f, B.shade);
  if (p.onCap) H(G.f.hand[0] - 2, G.f.hand[0] + 1, G.f.hand[1], "s"); // the fingers flat on the crown
  if (cap === "hand" && p.flatCap) { const [x, y] = G.f.hand; H(x - 4, x, y, "C"); H(x - 4, x + 1, y + 1, "a"); }
  else if (cap === "hand") { const h = p.capAt === "b" ? G.b : p.capAt === "f" || p.cap === "hand" ? G.f : G.b; capHeld(g, h.hand[0], h.hand[1] + 1); }
  if (cap === "pocket") H(CX - 1, CX + 2, G.hip, "C");
  for (const [what, at, dx = 0, dy = 0] of p.held || []) { const h = at === "b" ? G.b : G.f; HELD[what](g, h.hand[0] + dx, h.hand[1] + dy); }
  if (p.water) {
    const [x, y] = [G.f.hand[0] + 4, G.f.hand[1] + 2], s = p.water - 1;
    for (let r = y; r <= H_ - 4; r++) { const dx = r - y < 2 ? r - y : 2; P(x + dx, r, (r + s) % 3 ? "v" : "n"); P(x + dx + 1, r, (r + s) % 3 ? "n" : "v"); P(x + dx + 2, r, "v"); }
  }
  return out(g);
}

// ---- the poses (each figure's list is its sheet; the walk comes first)
const walk = (arm, extra = {}) => [0, 1, 2, 3].map((i) => [`w${i}`, { legs: `w${i}`, f: [[i === 0 ? -1 : 1, arm], [[-2, 1, 3, 1][i], arm * 2 - 1]], b: [[-1, arm], [[2, -1, -4, -2][i], arm * 2 - 1]], ...extra }]);
// Hand in hand: the one ahead trails the back hand, the one behind reaches forward.
const holding = (arm) => [0, 1, 2, 3].map((i) => [`h${i}`, { legs: `w${i}`, ...arm }]);
// The same walk with the flower in the front hand, all the way.
const carry = (arm) => walk(4).map(([, p], i) => [`c${i}`, { ...p, ...arm, held: [["flower", "f"]] }]);
const GIRL_POSES = [
  ...walk(4),
  ["stand", {}],
  ...holding({ f: [[3, 2], [7, 2]] }),
  ["hold", { f: [[3, 2], [7, 2]] }],
  ["lookBack", { head: "back" }],
  ["lapel", { f: [[3, 2], [3, 3]], b: [[1, 4], [5, 4]], bFront: true }],
  ["chin", { head: "down", hdx: 1, hdy: 1 }],
  ["look", { head: "up" }],
  ["wave", { head: "back", f: [[-3, 2], [-6, -1]] }],
  ["squat", { legs: "squat", lean: 1, f: [[2, 2], [3, 3]], b: [[3, 2], [5, 3]], bFront: true }],
  ["squatDown", { legs: "squat", lean: 2, head: "down", f: [[2, 2], [3, 3]], b: [[3, 2], [5, 3]], bFront: true }],
  ["shakeFront", { legs: "squat", lean: 1, head: "front", f: [[2, 2], [3, 3]], b: [[3, 2], [5, 3]], bFront: true }],
  ["shakeBack", { legs: "squat", lean: 1, head: "back", f: [[2, 2], [3, 3]], b: [[3, 2], [5, 3]], bFront: true }],
  ["reach", { legs: "squat", lean: 3, head: "down", f: [[4, 2], [8, 5]] }],
  ["pocket", { legs: "squat", lean: 1, f: [[-1, 3], [1, 6]], held: [["flaskLow", "f"]] }],
  ["out", { legs: "squat", lean: 1, f: [[2, 3], [5, 4]], held: [["flask", "f"]] }],
  ["unscrew", { legs: "squat", lean: 1, head: "down", f: [[3, 3], [6, 3]], b: [[3, 2], [8, 0]], bFront: true, held: [["flask", "f"]] }],
  ["ask", { legs: "squat", head: "up", f: [[3, 3], [6, 3]], b: [[3, 3], [7, 3]], bFront: true, held: [["flaskCap", "f"]] }],
  ["pour", { legs: "squat", lean: 2, head: "down", f: [[4, 1], [8, -1]], held: [["flaskPour", "f"]], water: 1 }],
  ["pour2", { legs: "squat", lean: 2, head: "down", f: [[4, 1], [8, -1]], held: [["flaskPour", "f"]], water: 2 }],
  ["upside", { legs: "squat", lean: 2, head: "down", f: [[4, 1], [8, 0]], held: [["flaskUp", "f"]] }],
  ["catch", { legs: "squat", lean: 1, head: "up", f: [[3, 1], [6, -2]], held: [["flaskCap", "f"]] }],
  ["wait", { legs: "squat", lean: 1, head: "down", f: [[3, 3], [6, 3]], b: [[3, 3], [7, 3]], bFront: true, held: [["flask", "f"]] }],
  ["pointFlask", { legs: "squat", lean: 1, head: "down", f: [[2, 1], [5, 0]], b: [[-1, 3], [2, 5]], held: [["flask", "b"]] }],
  // on a narrow card: the arm bent, the hand before her own chest
  ["pointFlaskS", { legs: "squat", lean: 1, head: "down", f: [[0, 3], [2, 0]], b: [[-1, 3], [2, 5]], held: [["flask", "b"]] }],
  ["pointLapelS", { legs: "squat", lean: 1, f: [[0, 3], [2, 0]], b: [[1, 4], [4, 2]], bFront: true }],
  ["holdLapel", { legs: "squat", head: "down", hdx: 1, f: [[3, 3], [3, 1]] }],
  ["pointLapel", { legs: "squat", lean: 1, f: [[2, 1], [5, 0]], b: [[1, 4], [4, 2]], bFront: true }],
  ["sit", { legs: "sit", f: [[2, 3], [5, 4]] }],
  ["sitTake", { legs: "sit", head: "back", f: [[2, 3], [5, 4]], b: [[-3, 2], [-7, 1]] }],
  ["sitTakeCup", { legs: "sit", head: "back", f: [[2, 3], [5, 4]], b: [[-3, 2], [-7, 1]], held: [["cup", "b"]] }],
  ["sitCup", { legs: "sit", f: [[3, 3], [6, 2]], held: [["cup", "f"]] }],
  ["sitDrink", { legs: "sit", f: [[4, 2], [7, -1]], held: [["cup", "f"]] }],
  ["sitGive", { legs: "sit", f: [[2, 3], [5, 4]], b: [[-3, 2], [-7, 1]], held: [["cup", "b"]] }],
  ["sitBackArm", { legs: "sit", f: [[2, 3], [5, 4]], b: [[-3, 2], [-7, 1]] }],
  ["draw", { legs: "sit", lean: 1, head: "down", f: [[4, 2], [8, 2]], b: [[2, 4], [5, 4]], held: [["pencil", "f"]] }],
  ["draw2", { legs: "sit", lean: 1, head: "down", f: [[4, 1], [8, 0]], b: [[2, 4], [5, 4]], held: [["pencil", "f"]] }],
  ["pencilDown", { legs: "sit", lean: 2, f: [[3, 3], [6, 3]] }],
  ["coatLook", { legs: "sit", head: "back", f: [[2, 3], [5, 4]] }],
  ["liftLow", { legs: "sit", f: [[2, 4], [4, 4]], b: [[4, 4], [6, 4]], bFront: true }],
  ["liftHigh", { legs: "sit", hdy: -1, f: [[2, 3], [4, 2]], b: [[4, 3], [6, 2]], bFront: true }],
  ["stretch", { legs: "sit", lean: 2, f: [[5, 0], [9, -1]] }],
];
const GP_POSES = [
  ...walk(5),
  ...carry({ f: [[3, 4], [7, 2]] }),
  ["stand", {}],
  ...holding({ b: [[-4, 4], [-7, 7]] }),
  ["hold", { b: [[-4, 4], [-7, 7]] }],
  ["point", { lean: 1, head: "down", f: [[5, 2], [9, 5]] }],
  ["rock", { lean: 5, drop: 5, head: "down", f: [[3, 4], [5, 9]] }],
  ["knee", { lean: 5, drop: 3, head: "down", f: [[2, 5], [0, 9]] }],
  ["nod", { head: "down", hdx: 1, hdy: 2 }],
  ["capTouch", { head: "front", onCap: true, f: [[7, 3], [-1, -10]] }],
  ["capLift", { f: [[4, 4], [7, -3]], cap: "hand" }],
  ["capChest", { f: [[2, 4], [8, 3]], cap: "hand", head: "down" }],
  ["capChestS", { f: [[0, 5], [1, 5]], cap: "hand", flatCap: true, head: "down" }], // flat against his coat
  ["shelf", { f: [[5, -2], [6, -8]], head: "up" }],
  ["shelfHold", { f: [[5, -2], [6, -8]], head: "up", held: [["flower", "f"]] }],
  ["bring", { f: [[3, 4], [7, 2]], held: [["flower", "f"]] }],
  ["bendPin", { lean: 5, drop: 5, head: "down", f: [[4, 1], [7, 1]], b: [[5, 2], [8, 3]], bFront: true, held: [["flower", "f"]] }],
  ["bendPat", { lean: 5, drop: 5, head: "down", f: [[4, 1], [7, 1]], b: [[5, 2], [8, 3]], bFront: true }],
  ["pinSelf", { head: "down", f: [[3, 4], [2, 2]], b: [[1, 4], [4, 3]], bFront: true, held: [["flower", "f"]] }],
  ["sit", { legs: "sit", f: [[2, 4], [6, 5]] }],
  ["sitPocket", { legs: "sit", f: [[-2, 5], [0, 9]], held: [["thermosTop", "f"]] }],
  ["sitThermos", { legs: "sit", f: [[3, 4], [7, 3]], held: [["thermosCapped", "f"]] }],
  ["sitPour", { legs: "sit", head: "down", f: [[3, 2], [5, 2]], b: [[3, 5], [10, 6]], bFront: true, held: [["thermosPour", "f"], ["cup", "b"]] }],
  ["sitGive", { legs: "sit", f: [[3, 3], [7, 1]], b: [[-1, 4], [0, 8]], held: [["cup", "f"], ["thermos", "b"]] }],
  ["sitGiven", { legs: "sit", f: [[3, 3], [7, 1]], held: [["thermos", "b"]] }],
  ["sitRest", { legs: "sit", f: [[2, 4], [6, 5]], held: [["thermos", "f"]] }],
  ["sitTaken", { legs: "sit", f: [[3, 3], [7, 1]], b: [[-1, 4], [0, 8]], held: [["cup", "f"], ["thermos", "b"]] }],
  ["sitCap", { legs: "sit", f: [[3, 4], [6, 4]], b: [[2, 5], [5, 5]], bFront: true, held: [["thermosCapped", "f"]] }],
];
const ADULT_POSES = [
  ...walk(4),
  ...carry({ f: [[3, 3], [6, 1]] }),
  ["stand", {}],
  ["shelf", { f: [[4, -2], [5, -8]], head: "up" }],
  ["shelfHold", { f: [[4, -2], [5, -8]], head: "up", held: [["flower", "f"]] }],
  ["bring", { f: [[3, 3], [6, 1]], held: [["flower", "f"]] }],
  ["pin", { lean: 1, f: [[4, 2], [8, 1]], b: [[5, 3], [8, 3]], bFront: true, held: [["flower", "f"]] }],
  ["pinned", { lean: 1, f: [[4, 2], [8, 1]], b: [[5, 3], [8, 3]], bFront: true }],
  ["pinSelf", { head: "down", f: [[3, 4], [2, 2]], b: [[1, 4], [4, 3]], bFront: true, held: [["flower", "f"]] }],
  ["bow", { lean: 3, drop: 1, head: "down", hdx: 1, hdy: 2, f: [[1, 4], [2, 8]] }],
  // the old woman: head and shoulders only, upright on her feet, both hands folded on her stick
  ["bowFold", { lean: 1, drop: 1, head: "down", hdx: 1, hdy: 2, f: [[1, 3], [3, 5]], b: [[3, 4], [6, 5]], bFront: true }],
];
// At home, without her coat: a plain grey jumper.
BODY.jumper = { ...BODY.girl, coat: "U", shade: "u", hem: 1, w1: 7 };
const POSES = { jumper: GIRL_POSES, girl: GIRL_POSES, gp: GP_POSES, mom: ADULT_POSES, oldw: ADULT_POSES, young: ADULT_POSES };
const IX = Object.fromEntries(Object.entries(POSES).map(([who, list]) => [who, Object.fromEntries(list.map(([n], i) => [n, i]))]));

// The sheets of one figure in one look: v = { hood, open, wind, cap }. With wind, the frames a second time with
// the cloth blowing to the other side, for the figure turned round.
const sides = (v) => (v.wind ? [1, -1] : [0]);
const bodyFrames = (who, v) => sides(v).flatMap((w) => POSES[who].map(([, p]) => figure(who, p, { ...v, wind: w })));
// The flower on the coat, on the side of the chest we see: overlays on the outlined grid.
const badgeAt = (who, p) => { const G = geom(who, p); return [CX + G.shift(G.sy + 2) + 1, G.sy + 3]; };
const badgeFrames = (who, v) => sides(v).flatMap(() => POSES[who].map(([, p]) => {
  const g = grid(W_ + 2, H_ + 2), [x, y] = badgeAt(who, p);
  stampOn(g, FLOWER, x - 2 + 1, y - 2 + 1);
  return out(g);
}));
// Snow on hoods, caps and shoulders, with a pale blue edge.
const snowOn = (frames, head) => frames.map((f, i) => {
  const g = grid(W_ + 2, H_ + 2), [P] = pen(g);
  const [x0, x1, low] = head(i); // never an arm, a flask or a cup
  for (let x = Math.max(0, x0); x <= Math.min(W_ - 1, x1); x++) {
    let y = 0;
    while (y < H_ && f[y][x] === ".") y++;
    if (y <= low && y < H_) { P(x + 1, y + 1, "n"); P(x + 1, y, "7"); }
  }
  return out(g);
});
const LOOK_KEYS = [];
for (const hood of [false, true]) for (const open of [false, true]) for (const wind of [false, true]) LOOK_KEYS.push({ hood, open, wind });
const lookKey = (who, v) => `${who}${v.hood ? "H" : ""}${v.open ? "O" : ""}${v.wind ? "W" : ""}${who === "gp" && v.cap && v.cap !== "head" ? v.cap : ""}`;

// The drawing: on the table, half lifted, held up, set against the pane (the girl sits facing right).
// Held, its top edge is under her eyes; lying, it is part of the table's picture (flatRows), under her hand.
const PAPER_AT = { low: [CX + 5, H_ - 14], high: [CX + 5, H_ - 15] };
function paperRows(what) {
  const g = grid(15, 11), [P, H] = pen(g);
  for (let y = 0; y < 11; y++) H(0, 14, y, "w");
  H(0, 14, 0, "7"); H(0, 14, 10, "7");
  const leaf = (x0, y0, x1, y1, c) => { line(g, x0, y0, x1, y1, c); line(g, x0, y0 - 1, x1, y1 - 1, c); };
  if (what === "curl" || what === "curlHalf") {
    // thick brown leaves curled in on themselves
    const hook = (x, y, d) => { line(g, 7, 8, x, y, "9"); line(g, 7, 9, x, y + 1, "9"); line(g, x, y, x, y - 3, "R"); line(g, x, y - 3, x - 2 * d, y - 3, "R"); P(x - 2 * d, y - 2, "R"); };
    hook(2, 7, -1);
    if (what === "curl") { hook(12, 7, 1); hook(6, 5, -1); hook(10, 4, 1); }
  }
  if (what !== "blank" && what !== "curl" && what !== "curlHalf") {
    leaf(7, 9, 1, 8, "E"); leaf(7, 9, 13, 8, "E"); leaf(7, 9, 3, 7, "E"); leaf(7, 9, 11, 7, "E"); line(g, 2, 8, 6, 9, "e"); line(g, 8, 9, 12, 8, "e");
    if (what !== "green") { line(g, 7, 8, 7, 5, "E"); stampOn(g, what === "greenHalf" ? [".P.P.", "PPPPP", ".PQ.."] : FLOWER, 5, 1); }
  }
  return out(g);
}
const PAPERS = ["blank", "curlHalf", "curl", "green", "greenHalf", "greenFlower"];
const paperFrames = (what) => ["table", "low", "high"].map((k) => {
  const g = grid(W_ + 2, H_ + 2), [, H] = pen(g), at = PAPER_AT[k];
  if (at) {
    const [x, y] = [at[0] + 1, at[1] + 1];
    stamp1(g, paperRows(what), x, y);
    for (const r of [y + 7, y + 8]) { H(x - 1, x, r, "s"); H(x + 14, x + 15, r, "s"); } // a hand at each lower corner
  }
  return out(g);
});
// The sheet lying on the table: seen at a slant, six rows deep.
const flatRows = (what) => {
  const src = paperRows(what), g = grid(17, 6);
  [1, 2, 3, 6, 8, 9].forEach((r, i) => stampOn(g, [src[r]], (5 - i) >> 1, i));
  return out(g);
};
const stamp1 = (g, rows, x, y) => stampOn(g, rows, x, y);

// ---- the plant: seven leaves round its middle, in the order they open (the outer one on the girl's side first)
const PW = 25, PH = 11, PC = 12;
const LEAVES = [[11, -1], [-11, -1], [9, -3], [-9, -3], [4, -4], [-4, -4], [0, -5]];
function leafOn(g, i, state) {
  const [dx, dy] = LEAVES[i], base = PH - 1, [P] = pen(g), s = Math.sign(dx) || 1;
  if (state === "open") {
    const x = PC + dx, y = base + dy;
    line(g, PC, base, x, y, "E"); line(g, PC, base - 1, x, y - 1, "E");
    line(g, PC + Math.round(dx * 0.35), base - 2 + Math.round(dy * 0.35), PC + Math.round(dx * 0.85), y - 1 + Math.round(dy * 0.1), "E");
    line(g, PC + Math.round(dx * 0.3), base - 1 + Math.round(dy * 0.3), PC + Math.round(dx * 0.75), base - 1 + Math.round(dy * 0.75), "e");
    return;
  }
  if (state === "lift") {
    const x = PC + Math.round(dx * 0.8), y = base - 6;
    line(g, PC, base, x, y, "E"); line(g, PC, base - 1, x, y - 1, "e");
    return;
  }
  // dried: its share of the low heap
  DRIED.forEach((row, y) => [...row].forEach((ch, c) => { if (ch !== "." && driedLeaf(c, y) === i) P(PC - 7 + c, base - 3 + y, ch); }));
}
// The dried plant: a low, lopsided heap of long pointed leaves of unequal length lying out on the stone, solid
// brown in the middle (x light, X shaded, 9 between two leaves), one tip curled up on each side at its own height.
const DRIED = [
  ".x.............",
  ".xx.....xx.....",
  "99Xxx..xX9xxxxx",
  "xx99XxxX99XXXX.",
];
// Which of the seven leaves a pixel is: 0 1 the side ones, 2 3 the lower, 4 5 the upper, 6 the middle (even: the girl's side).
const driedLeaf = (c, y) => {
  const dx = c - 7, left = dx < 0 ? 1 : 0;
  if (Math.abs(dx) <= 1) return 6;
  return (y < 2 ? 4 : Math.abs(dx) > 4 ? 0 : 2) + left;
};
const stems = (g, n) => {
  const [, H] = pen(g);
  [[2, 5], [10, 0], [18, 5]].forEach(([x, y], i) => {
    const cx = x + 2;
    line(g, cx, PH - 3, cx, y + 3, "e");
    if (i < n) stampOn(g, [".P.P.", "PPPPP", ".PQP.", "PPPPP"], x, y);
    else if (n >= 0) { H(cx - 1, cx, y + 2, "P"); H(cx - 1, cx, y + 3, "P"); H(cx - 1, cx + 1, y + 4, "E"); }
  });
};
// Frames: 0-7 that many leaves open, the rest dried; 8-14 that and one more lifting; 15 buds; 16 17 one and two
// flowers open; 18 all three.
function plantFrame(f, o = {}) {
  const g = grid(PW, PH), open = f <= 7 ? f : f <= 14 ? f - 8 : 7, lift = f >= 8 && f <= 14 ? open : -1;
  for (let i = 6; i >= 0; i--) if (i >= open) leafOn(g, i, i === lift ? "lift" : "dried");
  for (let i = open - 1; i >= 0; i--) leafOn(g, i, "open");
  if (o.tight && f === 0) { const t = grid(PW, PH); for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) if (g[y][x] !== ".") t[y][PC + Math.round((x - PC) * 0.8)] = g[y][x]; return plantOut(t, o); }
  if (f >= 15) stems(g, f - 15);
  return plantOut(g, o);
}
function plantOut(g, o) {
  if (o.rime) for (const [x, y] of [[PC - 6, PH - 4], [PC - 7, PH - 1], [PC + 7, PH - 2]]) if (g[y][x] === "x") g[y][x] = "6"; // on the outer tips only
  return out(g);
}
const plantSheet = (o) => Array.from({ length: 19 }, (_, f) => plantFrame(f, o));

// ---- the rock: an uneven ledge with a cleft, a lean mass of rock rising behind the plant and a slab jutting out
// from its top like a small roof. The plant's column is the middle.
function poly(g, pts, ch) {
  for (let y = 0; y < g.length; y++) {
    const xs = [];
    pts.forEach(([x0, y0], i) => {
      const [x1, y1] = pts[(i + 1) % pts.length];
      if ((y0 <= y + 0.5) !== (y1 <= y + 0.5)) xs.push(x0 + ((y + 0.5 - y0) * (x1 - x0)) / (y1 - y0));
    });
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) hl(g, Math.round(xs[i]), Math.round(xs[i + 1]) - 1, y, ch);
  }
}
function rockRows(w, o = {}) {
  const g = grid(w, 20), [P] = pen(g), c = w >> 1;
  poly(g, [[3, 18], [6, 12], [3, 9], [5, 5], [9, 3], [c - 5, 3], [c - 9, 7], [c - 11, 10], [c - 10, 14], [c - 14, 18]], "3");
  poly(g, [[3, 5], [5, 2], [10, 0], [16, 2], [c + 3, 0], [c + 8, 1], [c + 14, 4], [c + 10, 6], [c + 7, 4], [c + 1, 5], [c - 5, 4], [9, 5], [6, 7]], "2");
  poly(g, [[0, 20], [1, 18], [6, 16], [c - 12, 18], [c - 6, 17], [c + 5, 18], [c + 11, 16], [w - 6, 18], [w - 2, 17], [w, 20]], "1");
  // light on every top edge, cracks, moss in clumps
  for (let x = 0; x < w; x++) for (let y = 0; y < 20; y++) if (g[y][x] !== "." && (y === 0 || g[y - 1][x] === ".")) g[y][x] = "5";
  line(g, 7, 8, 9, 13, "2"); line(g, c + 2, 1, c, 4, "3"); line(g, c + 9, 18, c + 7, 19, "3"); line(g, 8, 18, 11, 19, "2");
  for (const [x, y] of [[8, 1], [9, 1], [10, 1], [9, 2], [c + 4, 1], [c + 5, 1], [4, 10], [4, 11], [5, 11], [3, 18], [4, 17], [5, 17], [w - 7, 18], [w - 8, 19]]) if (g[y] && g[y][x] !== ".") P(x, y, "4");
  if (o.snow) {
    for (let x = 0; x < w; x++) for (let y = 1; y < 20; y++) if (g[y][x] === "5" && g[y - 1][x] === "." && (y < 10 || x < c - 12 || x > c + 12)) { P(x, y, "n"); P(x, y - 1, "n"); if (x % 3) P(x, y + 1, "6"); P(x, y - 2, "7"); }
  }
  if (o.rime) for (let x = 1; x < w; x += 2) for (let y = 0; y < 20; y += 1) if (g[y][x] !== "." && (x * 5 + y * 3) % 7 < 3 && (y < 5 || y > 15)) P(x, y, "6");
  return out(g);
}
// The wet spot on the ledge round the plant: 0 none, 1 2 3 wider.
const spotRows = (f) => {
  const g = grid(30, 3), [, H] = pen(g), w = [0, 16, 22, 26][f];
  if (w) { H(15 - (w >> 1) + 2, 15 + (w >> 1) - 2, 0, "3"); H(15 - (w >> 1), 15 + (w >> 1), 1, "3"); H(15 - (w >> 1) + 3, 15 + (w >> 1) - 1, 2, "3"); }
  return out(g);
};
function stoneRows(snow) {
  const g = grid(28, 5), [P, H] = pen(g);
  H(3, 23, 0, "5"); H(1, 26, 1, "1"); H(0, 27, 2, "1"); H(0, 27, 3, "2"); H(2, 25, 4, "2");
  P(4, 1, "4"); P(5, 1, "4"); P(20, 3, "4"); P(12, 2, "2"); P(17, 2, "2");
  if (snow) { H(3, 23, 0, "n"); H(2, 5, 1, "n"); H(23, 26, 1, "n"); H(9, 19, 1, "7"); }
  return out(g);
}
// The small brown bird: 0 1 hopping (wings down, up), 2 sitting round, 3 looking down at the plant.
const BIRD = [
  ["..........", ".....bbb..", "....bbkbyy", "b..bbbbb..", "bbbbbblll.", "..bbbllll.", "....lll...", "....k.k..."],
  ["..bb......", "..bbb.bbb.", "...bbbbkby", "b..bbbbb..", "bbbbbblll.", "..bbbllll.", "....lll...", ".........."],
  ["..........", ".....bbb..", "....bbkbbyy".slice(0, 10), "..bbbbbbb.", "bbbbbbllll", ".abbbbllll", "..abblllll", "....k..k.."],
  ["..........", "..........", "....bbbb..", "..bbbbkbb.", "bbbbbbbbby", ".abbbbllly", "..abblllll", "....k..k.."],
].map((f) => f.map((r) => r.replace(/b/g, "B").replace(/l/g, "r").replace(/a/g, "b").replace(/y/g, "q"))); // brown
const PUFF = [["..7777...", ".7nnnn77.", "7nnnnnnn7", ".77nnn77.", "...777..."]];
const DROP = [["vv", "vv"]]; // a small round drop
const WISP = [["7.", ".7", ".7", "7.", "7.", ".7"]]; // one thin thread of steam

// ---- the door (shut, open), the shelf (3, 2, 1, 0 flowers)
function doorRows(open) {
  const g = grid(20, 33), [P, H, V] = pen(g);
  V(0, 0, 32, "9"); V(1, 0, 32, "9"); V(18, 0, 32, "9"); V(19, 0, 32, "9"); H(0, 19, 0, "9"); H(0, 19, 1, "9");
  if (!open) {
    for (let y = 2; y < 33; y++) H(2, 17, y, "8");
    for (const [y0, y1] of [[5, 14], [18, 29]]) { H(5, 14, y0, "9"); H(5, 14, y1, "0"); V(5, y0, y1, "9"); V(14, y0, y1, "0"); }
    H(13, 14, 16, "q");
  } else {
    for (let y = 2; y < 33; y++) H(14, 17, y, "0");
    V(14, 2, 32, "9"); P(15, 16, "q");
  }
  return out(g);
}
const shelfRows = (n) => {
  const g = grid(25, 9), [, H] = pen(g);
  H(0, 24, 6, "0"); H(0, 24, 7, "9"); H(3, 4, 8, "9"); H(20, 21, 8, "9");
  for (let i = 3 - n; i < 3; i++) stampOn(g, FLOWER, 1 + i * 8 + (i ? 1 : 0), 1);
  return out(g);
};
// ---- the room at the window: the table with a lamp, the chair, the coat with its flower over the chair
function tableRows() {
  const g = grid(34, 14), [P, H, V] = pen(g);
  H(0, 33, 7, "0"); H(0, 33, 8, "9"); V(2, 9, 13, "9"); V(3, 9, 13, "9"); V(30, 9, 13, "9"); V(31, 9, 13, "9");
  H(25, 30, 0, "q"); H(24, 31, 1, "q"); H(23, 32, 2, "q"); V(27, 3, 5, "9"); V(28, 3, 5, "9"); H(25, 30, 6, "9"); P(25, 2, "w"); P(26, 1, "w");
  return out(g);
}
function chairRows(coat) {
  const g = grid(12, 20), [P, H, V] = pen(g);
  V(1, 0, 19, "9"); V(2, 0, 19, "8"); H(1, 9, 14, "0"); H(1, 9, 15, "9"); V(9, 16, 19, "9");
  if (coat) {
    H(0, 5, 0, "J"); H(0, 6, 1, "J"); for (let y = 2; y <= 12; y++) H(0, 6 + (y > 7 ? 1 : 0), y, "J"); V(4, 2, 11, "L"); V(1, 5, 12, "S");
    stampOn(g, FLOWER, 2, 3);
  } else { H(1, 2, 0, "9"); H(1, 2, 6, "9"); }
  return out(g);
}
// ---- the street: a low wall of uneven stones, one bare tree (its twigs to the side in the wind)
function wallRows(w, snow) {
  const g = grid(w, 11), [P, H] = pen(g);
  for (let y = 1; y < 11; y++) for (let x = 0; x < w; x++) {
    const row = (y - 1) >> 1, cut = (x + row * 5) % 11 === 0;
    P(x, y, cut || (y % 2 === 0 && y < 10) ? "2" : "1");
  }
  for (let x = 0; x < w; x++) if ((x * 13) % 17 < 5) P(x, 0, "1");
  if (snow) for (let x = 0; x < w; x++) { P(x, g[0][x] === "." ? 1 : 0, "n"); if (x % 4) P(x, 1, "6"); }
  else for (let x = 3; x < w; x += 23) { P(x, 1, "4"); P(x + 1, 1, "4"); }
  return out(g);
}
// Six pieces of one long wall, each narrow enough for a sprite, outline already on so no seam shows.
const wallPieces = (snow) => { const f = wallRows(702, snow); return Array.from({ length: 6 }, (_, i) => f.map((r) => r.slice(i * 117, (i + 1) * 117))); };
function treeRows(wind) {
  const g = grid(30, 30), s = wind ? 3 : 0;
  for (const x of [13, 14, 15]) line(g, x, 29, x, 14, "9");
  for (const [x0, y0, x1, y1] of [[14, 20, 5, 11], [14, 16, 23, 7], [14, 15, 13, 2], [9, 15, 3, 15], [19, 11, 26, 13], [9, 15, 10, 7], [13, 7, 7, 3], [13, 9, 19, 2], [20, 10, 22, 2], [5, 11, 2, 7], [23, 7, 27, 5]]) {
    const k = (y) => (wind && y < 12 ? s : wind ? 1 : 0);
    line(g, x0 + k(y0), y0, x1 + k(y1), y1, "9");
  }
  return out(g);
}

const art = (frames, o) => ({ frames, pal: DP_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const FIGS = (() => {
  const a = {};
  for (const who of Object.keys(BODY).filter((k) => k !== "jumper")) for (const v of LOOK_KEYS) for (const cap of who === "gp" ? ["head", "hand", "pocket"] : ["head"]) {
    if (who === "gp" && cap !== "head" && !v.open) continue;
    const key = lookKey(who, { ...v, cap }), f = bodyFrames(who, { ...v, cap });
    a[key] = art(f);
    a[`${key}Badge`] = over(badgeFrames(who, v));
    if (v.hood || who === "gp") a[`${key}Snow`] = over(snowOn(f, (i) => {
      const G = geom(who, POSES[who][i % POSES[who].length][1]), m = Math.floor(i / POSES[who].length) ? -1 : 0;
      return [G.hx - 1 + m, G.hx + 6 - m, G.hy + 1];
    }));
  }
  return a;
})();
const ART = {
  ...FIGS,
  jumper: art(bodyFrames("jumper", {})), pencil: over([["kqqqqq", "......"]]),
  ...Object.fromEntries(PAPERS.map((k) => [`paper_${k}`, over(paperFrames(k))])),
  plant: art(plantSheet()), plantRime: art(plantSheet({ rime: true })), plantTight: art(plantSheet({ tight: true })),
  rock: art([rockRows(44)]), rockSmall: art([rockRows(36)]), rockSnow: art([rockRows(44, { snow: true })]), rockSmallSnow: art([rockRows(36, { snow: true })]),
  rockRime: art([rockRows(44, { rime: true })]), rockSmallRime: art([rockRows(36, { rime: true })]),
  rockPale: art([rockRows(44)], { pal: PALE_PAL }), rockSmallPale: art([rockRows(36)], { pal: PALE_PAL }),
  spot: art([0, 1, 2, 3].map(spotRows), { ring: false }),
  stone: art([stoneRows(false)]), stoneSnow: art([stoneRows(true)]),
  bird: art(BIRD), puff: art(PUFF, { ring: false }), drop: over(DROP), wisp: over(WISP),
  door: art([doorRows(false), doorRows(true)]), shelf: art([3, 2, 1, 0].map(shelfRows)),
  table: art([tableRows()]), chair: art([chairRows(false)]), chairCoat: art([chairRows(true)]),
  paperProp: art(PAPERS.map(paperRows)), paperFlat: over(PAPERS.map(flatRows)),
  tree: art([treeRows(false), treeRows(true)]), wall: over(wallPieces()), wallSnow: over(wallPieces(true)),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
const eve = (ctx) => ctx.part === "lead";
// The scenes of this time of day in their order: the first opens, the last plays every later time.
function sceneOf(ctx) {
  const c = cell(ctx), first = eve(ctx), noNight = ctx.lastPhase === "dusk";
  if (c <= 1) return ["ledge"];
  if (c === 2) return first ? ["pin"] : ["water", "wait"];
  if (c === 3) return first ? ["find"] : ["green", "street"];
  if (c === 4) return first ? (noNight ? ["lamp", "ledge"] : ["lamp"]) : noNight ? ["down", "lamp"] : ["down"];
  return ["lamp", "ledge"];
}
const SEEN = (ctx) => `n${cell(ctx)}`;
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), f = ctx.family, rain = f === "rain" || f === "storm" || f === "exceptional";
  const storm = f === "storm" || f === "exceptional", snow = f === "snow", wind = windOf(ctx) >= 2;
  const hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  const freezing = ctx.band === "freezing";
  return {
    scene: list[Math.min(st[SEEN(ctx)] || 0, list.length - 1)], eve: eve(ctx), rain, storm, snow, wind: wind || storm, hot, freezing,
    fog: f === "fog", hood: rain || snow, night: ctx.phase === "night", small: cell(ctx) === 0, dusk: ctx.phase === "dusk",
  };
}
// The plant at the start of a scene: a frame of its sheet.
function plantState(ctx, scene, waits = 0) {
  const c = cell(ctx);
  if (eve(ctx) || c <= 1 || scene === "water") return 0;
  if (scene === "wait") return Math.min(5, 3 + waits);
  return scene === "green" ? 15 : 18;
}
// The stage on a card w px wide (pure), x from the card's right end.
function stageOn(w) {
  const small = w < 240;
  return small
    ? { small, plant: -56, girl: -16, gp: -90, stone: -114, sitGp: -130, sitGirl: -98, rock: 36 }
    : { small, plant: -70, girl: -22, gp: -114, stone: -134, sitGp: -150, sitGirl: -118, rock: 44 };
}

// ---- figures on the stage
const VARIANT = (P, indoor, cap) => ({ hood: P.hood && !indoor, open: P.hot, wind: P.wind && !indoor, cap });
const keyOf = (who, v) => {
  const u = who === "gp" ? { ...v, hood: false, cap: v.open ? v.cap || "hand" : "head" } : v;
  return { key: lookKey(who, u), v: u };
};
const GIRL = { name: "girl" }; // written out for the self-test's conformance check
// One figure of the cast. o: badge, indoor, cap (the grandfather's in the heat), name.
function person(X, who, o = {}) {
  const { C, S, run, P } = X, indoor = !!o.indoor, { key, v } = keyOf(who, VARIANT(P, indoor, o.cap));
  const a = C.actor(S[key], o.name || (who === "girl" ? GIRL.name : who), { cycle: who === "oldw" ? 760 : 560 });
  Object.assign(a, { who, v, key, wind: v.wind, N: POSES[who].length, ix: IX[who].stand });
  if (o.badge !== false) badge(X, a);
  if (P.snow && !indoor && S[`${key}Snow`]) { C.wear(a, S[`${key}Snow`], "snowcap"); }
  if (P.freezing && !indoor) follow(run, a.el, breathing(X, a), 150);
  LOOKS.dress(run, a.el, X.look, { umbrella: null, sweat: false });
  if (who === "gp" && a.wind && !P.hot) follow(run, a.el, gusts(X, a), 150);
  return a;
}
// In a wind he lays his hand on the crown of his cap for a moment, when it is free, and takes it down again.
function gusts(X, a) {
  let next = performance.now() + 2500, until = 0;
  return () => {
    const now = performance.now();
    if (until && now > until) { until = 0; if (a.pose === "capTouch") set(X, a, "stand"); }
    else if (now > next && a.pose === "stand") { next = now + 5000; until = now + 800; set(X, a, "capTouch"); }
  };
}
const badge = (X, a) => X.C.wear(a, X.S[`${a.key}Badge`], "badge");
const frameIx = (a, name) => IX[a.who][name] + (a.wind && a.d < 0 ? a.N : 0);
function set(X, a, name, d = a.d) {
  a.d = d;
  a.ix = IX[a.who][name];
  a.pose = name;
  X.C.pose(a, frameIx(a, name), d);
}
// Walk to x with the walk's frames (hand: hand in hand), then stand so.
async function go(X, a, x, o = {}) {
  const { C } = X, d = Math.sign(x - a.x) || a.d, speed = o.speed || X.speed;
  a.d = d;
  a.pose = "w0";
  C.cycle(a, frameIx(a, o.hand ? "h0" : o.carry ? "c0" : "w0"), 4, o.cycle || a.cycle, d);
  const from = a.x, ms = (Math.abs(x - from) / speed) * 1000;
  a.x = x;
  if (!(await C.move(a.el, [C.at(a, from, a.y), C.at(a, x, a.y)], ms))) return false;
  set(X, a, o.then || "stand", d);
  return true;
}
const fade = (X, el, from, to, ms = 700) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
// Standing on the card's edge at x, seen by and by (out of the fog: slowly).
function comeUpOne(X, a, x, d, y = X.y) {
  X.C.place(a, x, y, d);
  set(X, a, a.pose || "stand", d);
  a.el.style.opacity = "0";
  return fade(X, a.el, 0, 1, X.P.fog ? 1800 : 600);
}
const vanish = (X, a) => fade(X, a.el, 1, 0, X.P.fog ? 1600 : 500);
// Walk to x and fade out on the way's last stretch.
async function goOut(X, a, x, o = {}) {
  const ms = (Math.abs(x - a.x) / (o.speed || X.speed)) * 1000, out = X.P.fog ? 1600 : 500;
  X.run.later(Math.max(0, ms - out), () => { fade(X, a.el, 1, 0, out); });
  return go(X, a, x, o);
}
// A small picture on the stage at (x, y): its bottom centre.
function thing(X, sp, x, y, f = 0, name = "thing") {
  const a = X.C.actor(sp, name);
  X.C.place(a, x, y, 1);
  X.C.pose(a, f, 1);
  return a;
}
// A breath beside the mouth, drifting away from the face.
function puffAt(X, x, y, d) {
  const sp = X.S.puff, el = frameEl(sp, 0, 0, 0, { attrs: 'data-dp="breath"' });
  X.run.stage.appendChild(el);
  const at = (dx, dy, k) => `translate(${Math.round(x + d * dx - sp.w / 2)}px,${Math.round(y + dy - sp.h / 2)}px) scale(${k})`;
  X.run.fx(el, [{ transform: at(0, 0, 0.6), opacity: 0 }, { transform: at(5, 0, 1), opacity: 1, offset: 0.3 }, { transform: at(14, -4, 1.25), opacity: 0 }], { duration: 1100, fill: "both" })
    .finished.then(() => el.remove(), () => el.remove());
}
// Two thin wisps going straight up from a cup whose top is at (x, y); the cup stays in sight.
function steamAt(X, x, y) {
  const sp = X.S.wisp;
  [-3, 3].forEach((dx, i) => {
    const el = frameEl(sp, 0, 0, 0, { attrs: 'data-dp="steam"' });
    X.run.stage.appendChild(el);
    const at = (up) => `translate(${Math.round(x + dx - sp.w / 2)}px,${Math.round(y - sp.h - up)}px)`;
    X.run.fx(el, [{ transform: at(0), opacity: 0 }, { transform: at(3), opacity: 0.85, offset: 0.3 }, { transform: at(11), opacity: 0 }], { duration: 1300, delay: i * 250, fill: "both" })
      .finished.then(() => el.remove(), () => el.remove());
  });
}
// Where the mouth of a figure is now.
function mouthOf(a) {
  const pos = actorAt(a.el);
  if (!pos) return null;
  const p = POSES[a.who][a.ix][1], G = geom(a.who, p), face = p.head || "side", d = pos.d * (face === "back" ? -1 : 1);
  return { x: pos.x + pos.d * 2 * (G.hx + 3 - CX) + d * 10, y: pos.y - 2 * (H_ - G.hy - 6), d };
}
function breathing(X, a) {
  let next = 0;
  return () => {
    const now = performance.now();
    if (now < next || !shown(a.el)) return;
    next = now + 1500 + Math.random() * 500;
    const m = mouthOf(a);
    if (m) puffAt(X, m.x, m.y, m.d);
  };
}

// ---- the decorations
const NEED = { ledge: 42, find: 56, water: 56, wait: 54, green: 56, down: 54, pin: 74, lamp: 60, street: 62 };
function cardFor(run, scene) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= NEED[scene]);
  let pool = upperCards(cards, 240, 0.92);
  if (!pool.length) pool = upperCards(cards, 180, 0.92);
  if (!pool.length) return null;
  const kept = pool.find((c) => c.el === run.dpEl);
  const low = pool.filter((c) => c.room >= 100);
  const card = kept || blankFirst(low.length ? low : pool, { w: 150, up: NEED[scene] })[0];
  run.dpEl = card.el;
  return card;
}
// A low bank of fog: many soft patches of uneven size that run into each other.
// Behind the rock the grey stands higher than a person.
const MIST = (x) => [[-96, 96, 64], [-44, 130, 84], [20, 110, 70], [58, 90, 56]].map(([dx, w, h]) =>
  `<div data-dp="fog" style="position:absolute;left:${Math.round(x + dx - w / 2)}px;bottom:-10px;width:${w}px;height:${h}px;background:radial-gradient(closest-side,rgba(166,174,188,.62),rgba(166,174,188,.4) 55%,rgba(166,174,188,0))"></div>`).join("");
const FOG = (w) => Array.from({ length: Math.ceil(w / 34) + 1 }, (_, i) => {
  const r = 70 + ((i * 37) % 60), h = 20 + ((i * 23) % 22);
  return `<div data-dp="fog" style="position:absolute;left:${i * 34 - (r >> 1)}px;bottom:${-8 + ((i * 7) % 9)}px;width:${r}px;height:${h}px;background:radial-gradient(closest-side,rgba(176,184,196,.42),rgba(176,184,196,.24) 55%,rgba(176,184,196,0))"></div>`;
}).join("");
function deco(run, card, id, h, draw, data) {
  return run.decorate({
    id, zone: "top", h, inset: 0, sink: 2, data,
    pick: onCardEl(card.el),
    draw: (box) => { box.el.innerHTML = draw(box, box.data, sprites()); },
    grow: fadeIn, leave: fadeOut,
  });
}
// The ledge, its plant and wet spot; x from the box's right end.
function rockHtml(S, P, data, cx, gy) {
  const rock = S[`rock${data.small ? "Small" : ""}${P.snow ? "Snow" : P.freezing ? "Rime" : P.hot ? "Pale" : ""}`];
  const plant = S[P.freezing && data.p < 15 ? "plantRime" : P.hot && data.p === 0 ? "plantTight" : "plant"];
  let html = frameHtml(rock, 0, cx - rock.w / 2, gy - rock.h + 2, { attrs: 'data-dp="rock"' });
  html += frameHtml(S.spot, data.spot || 0, cx - S.spot.w / 2, gy - 6, { attrs: `data-dp="spot" data-f="${data.spot || 0}"` });
  html += frameHtml(plant, data.p, cx - plant.w / 2, gy - 4 - plant.h, { attrs: `data-dp="plant" data-f="${data.p}"` });
  return html;
}
function ledgeDeco(X, card, st, p, spot = 0) {
  const P = X.P;
  return deco(X.run, card, "dp-ledge", 44, (box, d, S) => {
    const gy = box.h - 2, cx = box.w + st.plant;
    let html = P.fog ? MIST(cx) + FOG(box.w) : "";
    html += rockHtml(S, P, d, cx, gy);
    if (d.stone) html += frameHtml(S[P.snow ? "stoneSnow" : "stone"], 0, box.w + st.stone - S.stone.w / 2, gy - S.stone.h + 2, { attrs: 'data-dp="stone"' });
    return html;
  }, { p, spot, small: st.small, stone: X.P.scene === "wait" || (X.P.scene === "ledge" && !X.P.storm) });
}
// Rain off the slab's edge, on the girl's side, clear of the leaves.
function drips(X, x) {
  const sp = X.S.drop, fall = () => {
    const el = frameEl(sp, 0, 0, 0, { attrs: 'data-dp="drip"' });
    X.run.stage.appendChild(el);
    const at = (y) => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y)}px)`;
    X.run.fx(el, [{ transform: at(X.y - 32), opacity: 1 }, { transform: at(X.y - sp.h), opacity: 1, offset: 0.9 }, { transform: at(X.y - sp.h + 2), opacity: 0 }], { duration: 700, easing: "ease-in", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  };
  let on = true;
  const loop = () => { if (!on) return; fall(); X.run.later(620, loop); };
  X.run.later(800, loop); // not before the slab is there
  return () => { on = false; };
}

// ---- the scenes at the rock
const enterX = (card) => card.l + 22;
// The two come up from the far end, the girl first, one body width apart.
async function comeUp(X, card, girl, gp, xGirl, xGp) {
  const { C } = X, x0 = enterX(card);
  X.speed = Math.max(34, Math.min(110, (xGirl - x0) / 9));
  const a = (async () => { await $(comeUpOne(X, girl, x0, 1)); await $(go(X, girl, xGirl)); return true; })();
  const b = (async () => { await $(C.wait((56 / X.speed) * 1000 + (X.P.fog ? 1800 : 0))); await $(comeUpOne(X, gp, x0, 1)); await $(go(X, gp, xGp)); return true; })();
  await Promise.all([a, b]);
}
const goHome = async (X, card, girl, gp) => {
  const x = enterX(card), capLater = (56 / X.speed) * 1000;
  await Promise.all([goOut(X, gp, x), X.C.wait(capLater).then((ok) => ok && goOut(X, girl, x))]);
};

async function ledgeScene(X, card, st) {
  const { C, S } = X, x = card.r + st.plant;
  const d = ledgeDeco(X, card, st, plantState(X.ctx, "ledge"));
  const wait = C.wait(900);
  await $(wait);
  const bx = X.P.storm ? x + 32 : card.r + st.stone, top = X.y - (X.P.storm ? 6 : 10), d1 = X.P.storm ? -1 : 1; // on the open stone; in a storm under the open end of the slab, facing the plant
  const bird = thing(X, S.bird, bx - 40 * d1, top - 22, 1, "bird");
  C.pose(bird, 1, d1);
  bird.el.style.opacity = "0";
  fade(X, bird.el, 0, 1, 400);
  await $(C.jump(bird, bx, top, 12, d1, 900));
  C.pose(bird, 0, d1);
  await $(C.wait(500));
  await $(C.jump(bird, bx + 4 * d1, top, 6, d1, 300));
  C.pose(bird, 2, d1);
  if (X.P.freezing) follow(X.run, bird.el, (() => { let n = 0; return () => { if (performance.now() < n) return; n = performance.now() + 1800; puffAt(X, bx + 16 * d1, top - 12, d1); }; })(), 200);
  await $(C.wait(1500));
  C.pose(bird, 3, d1);
  await $(C.wait(1800));
  C.pose(bird, 2, d1);
  await $(C.wait(3800));
  await $(vanish(X, bird));
  await C.wait(500);
  DECOR.retire(d);
}

async function findScene(X, card, st) {
  const { C } = X, R = card.r, d = ledgeDeco(X, card, st, 0);
  const girl = person(X, "girl"), gp = person(X, "gp");
  const stop = X.P.rain ? drips(X, R + st.plant + 26) : null;
  await $(C.wait(500));
  await comeUp(X, card, girl, gp, R + st.girl, R + st.gp);
  set(X, girl, "lookBack", -1);
  await $(C.wait(700));
  set(X, girl, "look", -1);
  await $(C.wait(700));
  set(X, girl, "stand", -1);
  set(X, gp, "point", 1);
  await $(C.wait(2200));
  set(X, girl, "squat", -1);
  await $(C.wait(600));
  set(X, gp, "stand", 1);
  await $(C.wait(1600));
  set(X, girl, "squatDown", -1); // the flower on her coat
  await $(C.wait(1500));
  set(X, girl, "squat", -1); // the plant
  await $(C.wait(1200));
  for (const p of ["shakeFront", "shakeBack", "shakeFront", "shakeBack", "shakeFront"]) { set(X, girl, p, -1); await $(C.wait(380)); }
  set(X, girl, "squatDown", -1);
  await $(C.wait(900));
  set(X, gp, "rock", 1);
  await $(C.wait(1300));
  set(X, girl, "reach", -1);
  await $(C.wait(4200));
  set(X, girl, "squat", -1);
  set(X, gp, "stand", 1);
  await $(C.wait(700));
  set(X, girl, "stand", -1);
  await $(C.wait(500));
  await goHome(X, card, girl, gp);
  if (stop) stop();
  DECOR.retire(d);
}

async function waterScene(X, card, st) {
  const { C, run, P, D } = X, R = card.r, d = ledgeDeco(X, card, st, 0);
  const plantX = R + st.plant;
  const girl = person(X, "girl"), gp = person(X, "gp", { cap: "hand" });
  const stop = P.rain ? drips(X, plantX + 26) : null;
  await $(C.wait(400));
  await comeUp(X, card, girl, gp, R + st.girl, R + st.gp);
  set(X, girl, "squat", -1);
  set(X, gp, "stand", 1);
  await $(C.wait(800));
  set(X, girl, "pocket", -1);
  await $(C.wait(500));
  set(X, girl, "out", -1);
  await $(C.wait(600));
  set(X, girl, "unscrew", -1);
  await $(C.wait(1000));
  if (P.freezing) {
    for (let i = 0; i < 4; i++) run.later(i * 700, () => puffAt(X, girl.x - 16, X.y - 30, -1));
  }
  if (P.rain) {
    set(X, girl, "catch", -1); // the flask is empty: under the dripping edge with it
    await $(C.wait(3200));
  }
  set(X, girl, "ask", -1);
  await $(C.wait(900));
  set(X, gp, "nod", 1);
  await $(C.wait(450));
  set(X, gp, "stand", 1);
  await $(C.wait(300));
  set(X, gp, "nod", 1);
  await $(C.wait(450));
  set(X, gp, "stand", 1);
  await $(C.wait(400));
  // the water
  for (let i = 0; i < 16; i++) {
    set(X, girl, i % 2 ? "pour2" : "pour", -1);
    if (i === 3) fadeFrame(run, d, 1, 700, "spot");
    if (i === 7) fadeFrame(run, d, 2, 700, "spot");
    if (i === 11) fadeFrame(run, d, 3, 700, "spot");
    if (P.freezing && i % 5 === 0) puffAt(X, girl.x - 22, X.y - 24, -1);
    await $(C.wait(300));
  }
  set(X, girl, "upside", -1);
  const last = thing(X, X.S.drop, plantX + 18, X.y - 16, 0, "drop");
  await $(C.move(last.el, [C.at(last, plantX + 18, X.y - 16), C.at(last, plantX + 17, X.y - 4)], 600, "ease-in"));
  last.el.remove();
  await $(C.wait(800));
  set(X, girl, "wait", -1); // nothing
  await $(C.wait(3200));
  await $(fadeFrame(run, d, 8, 1100, "p")); // the outermost leaf lifts
  await $(C.wait(300));
  await $(fadeFrame(run, d, 1, 1100, "p")); // and turns outward, green
  diaryMark(D, "leaf");
  await $(C.wait(900));
  set(X, girl, st.small ? "pointFlaskS" : "pointFlask", -1);
  await $(C.wait(700));
  if (!P.hot) {
    set(X, gp, "capTouch", 1);
    await $(C.wait(600));
    if (!st.small) { set(X, gp, "capLift", 1); await $(C.wait(500)); }
  }
  set(X, gp, st.small ? "capChestS" : "capChest", 1);
  await $(C.wait(3600));
  set(X, girl, "wait", -1);
  await $(C.wait(500));
  set(X, girl, "out", -1);
  await $(C.wait(500));
  set(X, girl, "pocket", -1);
  await $(C.wait(600));
  set(X, girl, "squat", -1);
  if (!P.hot) {
    if (!st.small) { set(X, gp, "capLift", 1); await $(C.wait(450)); }
    set(X, gp, "capTouch", 1);
    await $(C.wait(450));
  }
  set(X, gp, "stand", 1);
  await $(C.wait(600));
  set(X, girl, "stand", -1);
  await $(C.wait(400));
  await goHome(X, card, girl, gp);
  if (stop) stop();
  DECOR.retire(d);
}

async function waitScene(X, card, st) {
  const { C, run, P, D } = X, R = card.r, waits = D.st.waits || 0, open = plantState(X.ctx, "wait", waits);
  const d = ledgeDeco(X, card, st, open, P.hot ? 3 : 0);
  const girl = person(X, "girl"), gp = person(X, "gp", { cap: "pocket" });
  const stop = P.rain ? drips(X, R + st.plant + 26) : null;
  girl.pose = gp.pose = "sit";
  await $(C.wait(300));
  await Promise.all([comeUpOne(X, gp, R + st.sitGp, 1), comeUpOne(X, girl, R + st.sitGirl, 1)]);
  await $(C.wait(1200));
  const steam = () => {
    const h = geom("girl", POSES.girl[IX.girl.sitDrink][1]).f.hand;
    for (let i = 0; i < 3; i++) run.later(i * 600, () => steamAt(X, girl.x + 2 * (h[0] + 1 - CX), X.y - 2 * (H_ - h[1] + 2)));
  };
  set(X, gp, "sitPocket", 1);
  await $(C.wait(700));
  set(X, gp, "sitThermos", 1);
  await $(C.wait(900));
  set(X, gp, "sitPour", 1);
  await $(C.wait(1600));
  if (P.hot) run.later(600, () => fadeFrame(run, d, 2, 1500, "spot"));
  set(X, girl, "sitTake", 1);
  set(X, gp, "sitGive", 1);
  await $(C.wait(800));
  set(X, girl, "sitTakeCup", 1); // both hands on the cup
  await $(C.wait(700));
  set(X, gp, "sitGiven", 1);
  await $(C.wait(300));
  set(X, girl, "sitCup", 1);
  set(X, gp, "sitRest", 1);
  await $(C.wait(700));
  set(X, girl, "sitDrink", 1); // she looks at the plant over its rim
  steam();
  await $(C.wait(2000));
  if (open < 5) {
    await $(fadeFrame(run, d, 8 + open, 1000, "p"));
    await $(C.wait(200));
    await $(fadeFrame(run, d, open + 1, 1000, "p"));
  } else {
    const x = R + st.plant + 20, drop = thing(X, X.S.drop, x, X.y - 12, 0, "drop");
    await $(C.move(drop.el, [C.at(drop, x, X.y - 12), C.at(drop, x + 3, X.y - 2)], 900, "ease-in"));
    drop.el.remove();
    await $(C.wait(1100));
  }
  diaryMark(D, "waits", waits + 1);
  if (P.hot) run.later(100, () => fadeFrame(run, d, 1, 1500, "spot"));
  await $(C.wait(1500));
  set(X, girl, "sitGive", 1); // the cup held out behind her, her face still to the plant
  await $(C.wait(900));
  set(X, gp, "sitTaken", 1);
  await $(C.wait(600));
  set(X, girl, "sitBackArm", 1);
  await $(C.wait(500));
  set(X, girl, "sit", 1);
  set(X, gp, "sitCap", 1);
  await $(C.wait(1200));
  set(X, gp, "sitPocket", 1);
  await $(C.wait(700));
  set(X, gp, "sit", 1);
  await $(C.wait(1500));
  await Promise.all([vanish(X, girl), vanish(X, gp)]);
  if (stop) stop();
  DECOR.retire(d);
}

async function greenScene(X, card, st) {
  const { C, run, P } = X, R = card.r, d = ledgeDeco(X, card, st, 15);
  const girl = person(X, "girl"), gp = person(X, "gp", { cap: "hand" });
  const stop = P.rain ? drips(X, R + st.plant + 26) : null;
  await $(C.wait(400));
  await comeUp(X, card, girl, gp, R + st.girl, R + st.gp);
  set(X, girl, "squat", -1);
  set(X, gp, "stand", 1);
  await $(C.wait(2000));
  for (const f of [16, 17, 18]) { await $(fadeFrame(run, d, f, 1100, "p")); await $(C.wait(500)); }
  await $(C.wait(1200));
  set(X, girl, "holdLapel", -1);
  await $(C.wait(1800));
  set(X, girl, st.small ? "pointLapelS" : "pointLapel", -1);
  await $(C.wait(2800));
  set(X, gp, "knee", 1);
  await $(C.wait(1200));
  set(X, girl, "squat", -1);
  await $(C.wait(4500));
  set(X, gp, "stand", 1);
  await $(C.wait(700));
  set(X, girl, "stand", -1);
  await $(C.wait(400));
  await goHome(X, card, girl, gp);
  if (stop) stop();
  DECOR.retire(d);
}

async function downScene(X, card, st) {
  const { C, P } = X, R = card.r, d = ledgeDeco(X, card, st, 18);
  const girl = person(X, "girl"), gp = st.small ? null : person(X, "gp", { cap: "hand" });
  const stop = P.rain ? drips(X, R + st.plant + 26) : null;
  const x0 = enterX(card), from = R + st.plant - 56, turn = st.small ? Math.max(x0 + 50, from - 24) : Math.max(x0 + 100, from - 40); // both stand clear of the plant
  X.speed = Math.max(30, Math.min(90, (from - x0) / 9));
  await $(C.wait(300));
  await Promise.all([...(gp ? [comeUpOne(X, gp, from - 30, -1)] : []), comeUpOne(X, girl, from, -1)]);
  await $(C.wait(1200));
  const gpWalk = gp && go(X, gp, Math.max(x0 + 24, turn - 88), { then: "stand" });
  await $(C.wait(700));
  await $(go(X, girl, turn));
  set(X, girl, "lookBack", -1); // she turns her head to the plant
  await $(C.wait(1400));
  set(X, girl, "stand", 1);
  await $(C.wait(700));
  set(X, girl, "wave", -1);
  await $(C.wait(2200));
  set(X, girl, "stand", -1);
  if (gp) {
    await $(gpWalk);
    set(X, gp, "hold", -1);
    await $(go(X, girl, gp.x + 28, { speed: X.speed * 1.8, cycle: 360, then: "hold" }));
    await $(C.wait(800));
    const way = Math.max(0, gp.x - x0);
    await Promise.all([goOut(X, gp, x0, { hand: true, then: "hold" }), goOut(X, girl, girl.x - way, { hand: true, then: "hold" })]);
  } else await $(goOut(X, girl, x0));
  if (stop) stop();
  DECOR.retire(d);
}

// ---- the front door
async function pinScene(X, card) {
  const { C, S, run, P } = X, R = card.r, small = card.width < 240;
  const girlX = R - 66, D = R - 26, f1 = girlX - 58, f = [f1 - 16, f1, f1 + 16];
  const d = deco(run, card, "dp-door", 74, (box, data, S) => {
    const gy = box.h - 2, rel = (x) => box.w - (R - x);
    let html = `<div style="position:absolute;left:6px;top:2px;width:${box.w - 12}px;height:${gy - 2}px;background:rgba(168,132,96,.3);border-top:3px solid rgba(95,60,36,.45)"></div>`;
    if (data.door) {
      const dx = rel(D) - 16, sky = P.night ? "#2c3550" : P.fog || P.rain ? "#aab3bd" : P.snow ? "#dfe8f3" : "#bcd8ef";
      html += `<div data-dp="outside" style="position:absolute;left:${Math.round(dx)}px;top:${gy - 62}px;width:32px;height:62px;overflow:hidden;background:${sky}">`;
      if (P.rain || P.snow) for (let i = 0; i < 12; i++) html += `<div style="position:absolute;left:${(i * 11) % 30}px;top:${(i * 23) % 56}px;width:2px;height:${P.snow ? 3 : 8}px;background:${P.snow ? "#fff" : "#4d6f9c"}"></div>`;
      html += "</div>";
    }
    html += frameHtml(S.door, data.door, rel(D) - S.door.w / 2, gy - S.door.h + 2, { attrs: `data-dp="door" data-f="${data.door}"` });
    html += frameHtml(S.shelf, data.taken, rel(f1) - S.shelf.w / 2, gy - 70, { attrs: `data-dp="shelf" data-left="${3 - data.taken}"` });
    return html;
  }, { door: 0, taken: 0 });
  const take = (n) => { d.data.taken = n; DECOR.redraw(d); };
  const girl = person(X, "girl", { badge: false, indoor: true }), gp = person(X, "gp", { badge: false, indoor: true, cap: "pocket" });
  const mom = small ? null : person(X, "mom", { badge: false, indoor: true });
  const gpX = f1 + 26; // beside the shelf, not under it
  X.speed = 34;
  await $(C.wait(500));
  await Promise.all([comeUpOne(X, girl, girlX, -1), comeUpOne(X, gp, gpX, small ? -1 : 1), ...(mom ? [comeUpOne(X, mom, f[0] - 12, 1)] : [])]);
  await $(C.wait(1400));
  if (mom) {
    set(X, mom, "shelf", 1);
    await $(C.wait(600));
    take(1);
    set(X, mom, "shelfHold", 1);
    await $(C.wait(600));
    set(X, gp, "stand", -1);
    set(X, mom, "bring", 1);
    await $(C.wait(300));
    // to the grandfather, her hands at his chest
    await $(go(X, mom, gpX - 24, { then: "bring", carry: true }));
    set(X, mom, "pin", 1);
    await $(C.wait(1700));
    badge(X, gp);
    set(X, mom, "pinned", 1);
    await $(C.wait(900));
    await $(go(X, mom, f[0] - 12));
    set(X, mom, "stand", 1);
  } else {
    set(X, gp, "shelf", -1);
    await $(C.wait(600));
    take(1);
    set(X, gp, "shelfHold", -1);
    await $(C.wait(600));
    set(X, gp, "pinSelf", -1);
    await $(C.wait(1500));
    badge(X, gp);
    set(X, gp, "stand", -1);
    await $(C.wait(500));
  }
  // the girl holds out her lapel; the grandfather takes the second flower and bends to her
  set(X, girl, "lapel", -1);
  set(X, gp, "shelf", -1);
  await $(C.wait(700));
  take(2);
  set(X, gp, "shelfHold", -1);
  await $(C.wait(700));
  set(X, gp, "bring", 1);
  await $(C.wait(300));
  await $(go(X, gp, girlX - 30, { then: "bring", carry: true }));
  set(X, gp, "bendPin", 1);
  await $(C.wait(3200));
  badge(X, girl);
  set(X, gp, "bendPat", 1);
  await $(C.wait(900));
  set(X, gp, "stand", 1);
  set(X, girl, "chin", -1);
  await $(C.wait(2000));
  set(X, girl, "look", -1);
  await $(C.wait(2200));
  if (mom) {
    // the third flower, for herself
    set(X, mom, "shelf", 1);
    if (mom.x !== f[2] - 12) await $(go(X, mom, f[2] - 12, { then: "shelf" }));
    await $(C.wait(400));
    take(3);
    set(X, mom, "shelfHold", 1);
    await $(C.wait(600));
    set(X, mom, "pinSelf", 1);
    await $(C.wait(1500));
    badge(X, mom);
    set(X, mom, "stand", 1);
    await $(C.wait(700));
  }
  // out of the door: the girl first; hoods go up on the way
  d.data.door = 1;
  DECOR.redraw(d);
  await $(C.wait(500));
  const hoodUp = (a) => {
    if (!P.hood || a.who === "gp") return;
    const key = lookKey(a.who, { ...a.v, hood: true });
    C.swap(a, S[key]);
    a.strips = a.el.querySelectorAll("img.st");
    const b = a.el.querySelector('[data-look="badge"]');
    if (b) b.src = S[`${key}Badge`].url;
    if (P.snow) C.wear(a, S[`${key}Snow`], "snowcap");
    a.key = key;
  };
  const out = async (a, delay) => {
    await $(C.wait(delay));
    set(X, a, "stand", 1);
    hoodUp(a);
    await $(C.wait(500));
    await $(goOut(X, a, D, { speed: 34 }));
    return true;
  };
  await Promise.all([out(girl, 0), out(gp, 1300), ...(mom ? [out(mom, 2600)] : [])]);
  d.data.door = 0;
  DECOR.redraw(d);
  await $(C.wait(900));
  DECOR.retire(d);
}

// ---- the window
async function lampScene(X, card) {
  const { C, S, run, P } = X, R = card.r, eveOf = P.eve;
  // her chair's middle, from the card's right end
  const gx = -Math.min(Math.round(card.width * 0.5), 190);
  const d = deco(run, card, "dp-window", 64, (box, data, S) => {
    const gy = box.h - 2, cx = box.w + gx;
    const sky = P.night ? "rgba(28,38,72,.45)" : P.fog ? "rgba(178,186,198,.45)" : P.snow ? "rgba(190,204,226,.45)" : P.rain ? "rgba(90,104,130,.45)" : "rgba(214,120,90,.4)";
    let html = `<div data-dp="window" style="position:absolute;left:6px;top:0;width:${box.w - 18}px;height:${gy - 14}px;background:${sky};border:3px solid #7a5236"></div>`;
    for (let i = 1; i < 3; i++) html += `<div style="position:absolute;left:${Math.round((box.w * i) / 3)}px;top:0;width:3px;height:${gy - 11}px;background:#7a5236"></div>`;
    if (P.rain || P.snow) for (let i = 0; i < box.w / 14; i++) html += `<div data-dp="sky" style="position:absolute;left:${10 + ((i * 47) % (box.w - 30))}px;top:${6 + ((i * 19) % (gy - 30))}px;width:${P.snow ? 3 : 2}px;height:${P.snow ? 3 : 9}px;background:${P.snow ? "#fff" : "#5b7fb4"}"></div>`;
    const chair = S[eveOf ? "chair" : "chairCoat"];
    html += frameHtml(chair, 0, cx - 24, gy - chair.h + 2, { attrs: `data-dp="chair" data-coat="${eveOf ? 0 : 1}"` });
    html += glowHtml(70, cx + 66, gy - 26);
    html += frameHtml(S.table, 0, cx + 10, gy - S.table.h + 2, { attrs: 'data-dp="table"' });
    if (data.sheet != null) html += frameHtml(S.paperFlat, data.sheet, cx + 14, gy - 12 - S.paperFlat.h, { attrs: `data-dp="sheet" data-f="${data.sheet}"` });
    if (data.pane != null) html += frameHtml(S.paperProp, data.pane, cx + 4, gy - 42, { attrs: `data-dp="pane" data-f="${data.pane}"` });
    return html;
  }, { pane: null, sheet: null });
  const girl = C.actor(S.jumper, "girl");
  Object.assign(girl, { who: "jumper", v: {}, key: "jumper", wind: false, N: POSES.girl.length, ix: IX.girl.sit });
  let paper = null, what = null;
  const write = (k) => {
    what = k;
    const old = paper;
    paper = C.wear(girl, S[`paper_${k}`], "paper");
    paper.dataset.what = k;
    paper.sfAt = old ? old.sfAt : 0;
    paperAt(paper.sfAt);
    if (old) X.run.later(260, () => old.remove());
  };
  // the sheet lies on the table, is half lifted, or held high: its frame goes with her hands
  const paperAt = (i) => {
    paper.sfAt = i;
    paper.classList.remove("st");
    paper.style.transform = `translateX(${-i * girl.w}px)`;
    girl.strips = girl.el.querySelectorAll("img.st");
    const lying = i ? null : PAPERS.indexOf(what);
    if (d.data.sheet !== lying) { d.data.sheet = lying; DECOR.redraw(d); }
  };
  const pose = (name) => set(X, girl, name, 1);
  girl.pose = "sit";
  await $(comeUpOne(X, girl, R + gx - 2, 1));
  write(eveOf ? "blank" : "green");
  pose("sit");
  await $(C.wait(1200));
  const drawIt = async (n) => { for (let i = 0; i < n; i++) { pose(i % 2 ? "draw2" : "draw"); await $(C.wait(350)); } };
  if (eveOf) {
    await drawIt(5);
    write("curlHalf");
    await drawIt(5);
    write("curl");
    await drawIt(3);
  } else {
    await $(C.wait(800));
    pose("coatLook"); // the flower on her coat over the chair
    await $(C.wait(2000));
    await drawIt(4);
    write("greenHalf");
    await drawIt(5);
    write("greenFlower");
    await drawIt(3);
  }
  pose("pencilDown");
  const pencil = thing(X, S.pencil, R + gx + 22, X.y - 13, 0, "pencil"); // where her hand laid it
  girl.el.before(pencil.el); // behind her hand and the sheet
  await $(C.wait(700));
  pose("liftLow");
  paperAt(1);
  await $(C.wait(500));
  if (eveOf) {
    pose("liftHigh");
    paperAt(2);
    await $(C.wait(3800)); // she looks out over its edge
    pose("liftLow");
    paperAt(1);
    await $(C.wait(700));
    pose("pencilDown");
    paperAt(0);
    await $(C.wait(700));
    pose("sit");
  } else {
    pose("stretch"); // and stands it against the pane
    paperAt(2);
    await $(C.wait(700));
    d.data.pane = PAPERS.indexOf(what);
    DECOR.redraw(d);
    paper.remove();
    await $(C.wait(700));
    pose("sit");
  }
  await $(C.wait(2600));
  await $(vanish(X, girl));
  pencil.el.remove();
  await C.wait(300);
  DECOR.retire(d);
}

// ---- the street
async function streetScene(X, card) {
  const { C, S, run, P } = X, narrow = card.width < 240, mid = (card.l + card.r) / 2;
  const d = deco(run, card, "dp-street", 62, (box, data, S) => {
    const gy = box.h - 2, wall = S[P.snow ? "wallSnow" : "wall"], wide = wall.w * 6;
    let html = P.fog ? FOG(box.w) : "";
    if (!narrow) html += frameHtml(S.tree, P.wind ? 1 : 0, Math.round(box.w * 0.68), gy - S.tree.h + 2, { attrs: 'data-dp="tree"' });
    html += `<div style="position:absolute;left:10px;top:${gy - wall.h + 2}px;width:${Math.min(wide, box.w - 20)}px;height:${wall.h}px;overflow:hidden" data-dp="wall">`;
    for (let i = 0; i < 6; i++) html += frameHtml(wall, i, i * wall.w, 0);
    html += "</div>";
    return html;
  }, {});
  const old = person(X, "oldw", { name: "oldwoman" }), man = person(X, "young", { name: "youngman" });
  const x0 = card.l + 20, x1 = card.r - 20;
  X.speed = Math.max(26, card.width / 20);
  await $(C.wait(700));
  await Promise.all([comeUpOne(X, man, x1, -1, X.y - 4), comeUpOne(X, old, x0, 1)]);
  await Promise.all([go(X, old, mid - 20), go(X, man, mid + 20)]);
  await $(C.wait(700));
  set(X, old, "bowFold", 1);
  set(X, man, "bow", -1);
  await $(C.wait(1800));
  set(X, old, "stand", 1);
  set(X, man, "stand", -1);
  await $(C.wait(700));
  await Promise.all([goOut(X, old, x1), goOut(X, man, x0)]);
  DECOR.retire(d);
}

// ---- no card for it: along the bottom edge of the screen
async function bottom(X) {
  const { C, S, P } = X, w = innerWidth, scene = P.scene;
  X.y = innerHeight - 2;
  const y = X.y;
  if (P.small || (scene === "ledge" && !P.night && !P.dusk)) {
    const bird = thing(X, S.bird, -14, y, 0, "bird");
    for (let x = -14, i = 0; x < w + 20; x += 34, i++) {
      await $(C.jump(bird, x + 34, y, 12, 1, 420));
      C.pose(bird, i % 3 === 2 ? 3 : 2, 1);
      await $(C.wait(i % 3 === 2 ? 900 : 250));
    }
    return;
  }
  const rockAndPlant = (p) => {
    const rock = thing(X, S[P.snow ? "rockSmallSnow" : "rockSmall"], Math.round(w * 0.5), y, 0, "ledge");
    const plant = thing(X, S.plant, Math.round(w * 0.5), y - 4, p, "plant");
    return { rock, plant };
  };
  if (!P.eve && !P.night && !P.dusk) {
    // the ledge at the bottom edge
    const px = Math.round(w * 0.5), water = P.scene === "water" || P.scene === "wait";
    const L = rockAndPlant(water ? 0 : 18);
    const girl = person(X, "girl"), gp = person(X, "gp", { cap: "hand" });
    X.speed = Math.max(44, (px + 60) / 8);
    await Promise.all([fade(X, L.rock.el, 0, 1), fade(X, L.plant.el, 0, 1)]);
    await comeUp(X, { l: 0 }, girl, gp, px + 42, px - 44);
    set(X, girl, "squat", -1);
    if (water) {
      set(X, girl, "out", -1);
      await $(C.wait(700));
      for (let i = 0; i < 14; i++) { set(X, girl, i % 2 ? "pour2" : "pour", -1); await $(C.wait(300)); }
      set(X, girl, "wait", -1);
      await $(C.wait(1500));
      C.pose(L.plant, 1, 1);
      set(X, girl, "pointFlask", -1);
      await $(C.wait(3000));
      set(X, girl, "pocket", -1);
      await $(C.wait(600));
    } else {
      await $(C.wait(1200));
      set(X, girl, "pointLapel", -1);
      await $(C.wait(5000));
    }
    set(X, girl, "stand", -1);
    await goHome(X, { l: 0 }, girl, gp);
    await Promise.all([fade(X, L.rock.el, 1, 0), fade(X, L.plant.el, 1, 0)]);
    return;
  }
  // hand in hand: to the rock by day on the eve, home otherwise
  const d = P.eve && !P.night && !P.dusk ? 1 : -1, slow = P.eve && d < 0;
  const gp = person(X, "gp", { cap: "hand" }), girl = person(X, "girl");
  X.speed = Math.max(slow ? 22 : 34, (w + 60) / (slow ? 28 : 18));
  const a = d > 0 ? 30 : w - 30, b = d > 0 ? w + 30 : -30;
  gp.pose = girl.pose = "hold";
  await $(Promise.all([comeUpOne(X, gp, a + d * 28, d), comeUpOne(X, girl, a, d)]).then((r) => r.every(Boolean)));
  await Promise.all([go(X, gp, b + d * 28, { hand: true }), go(X, girl, b, { hand: true })]);
}

async function danPrimirja(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "dpDate"), P = planOf(ctx, D.st), S = sprites();
  const card = cardFor(run, P.scene);
  const X = { run, ctx, P, S, D, look: LOOKS.of(ctx), y: card ? card.top - (card.cap ? 2 : 0) : 0, speed: 50 };
  return castPass(run, { legs: card ? [{ c: card, x0: card.l, x1: card.r, y: card.top }] : null }, async (C) => {
    X.C = C;
    diaryMark(D, SEEN(ctx), (D.st[SEEN(ctx)] || 0) + 1);
    if (!card) await bottom(X);
    else {
      const st = stageOn(card.width);
      const scene = { ledge: ledgeScene, find: findScene, water: waterScene, wait: waitScene, green: greenScene, down: downScene, pin: pinScene, lamp: lampScene, street: streetScene }[P.scene];
      await scene(X, card, st);
    }
    return true;
  });
}

defineSeason({
  id: "dan-primirja-rs",
  name: "Dan primirja",
  since: "0.3.4",
  version: 2,
  aka: ["Дан примирја", "Dan primirja u Prvom svetskom ratu"],
  cultures: ["serbia"],
  date: DATE.fixed(11, 11),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: danPrimirja,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the girl with the flower on her coat", select: '[data-sf-actor="girl"]' },
    decor: { name: "the ledge with the plant", id: "dp-ledge", min: 1 },
  },
  internals: { ART, DP_PAL, POSES, IX, BODY, FLOWER, sceneOf, planOf, plantState, stageOn, figure, badgeAt, geom, sprites },
});
