// santoader-ro: Sântoader, the first Saturday of the Easter fast, Orthodox Easter -43 (the Friday before: a girl digs the herb root and steeps it, owners groom their horses; the Saturday: she washes her long hair in the yard while a horse is led past, three horses parade, her younger sister's hair is parted, the finest horse gets a red rosette, the sisters stand at the fence at night)
//
// The saint is not drawn, and nothing of the church's side of the day is
// acted. The horses of the belief are real, groomed horses: led, never
// ridden, no race. Two sisters and their mother carry the hair customs. No
// umbrellas: hoods in rain and storm. The stages are scenes of actors on one
// card (castPass); without a card wide enough, an owner leads the brown horse
// along the bottom of the screen with the elder sister behind. The date's
// record (diaryOf) counts the sequences of each part of the day, so that
// scenes take turns.

// ---- art
const SA_PAL = {
  ...PAL,
  s: "#f0bd94", h: "#33231d", H: "#57403a", m: "#a5544a", k: "#2a2424",
  W: "#f4efe2", V: "#c9c0ad", // blouse and its shade
  B: "#3d5f96", b: "#2c4673", A: "#ecdcae", a: "#8a6a3c", // elder: blue skirt, apron, shoes
  G: "#4f8152", g: "#39603c", O: "#d9a441", // younger
  P: "#70558a", p: "#553f6a", F: "#b0453f", // mother: skirt, headscarf
  C: "#6b5138", c: "#4b3826", J: "#47597a", j: "#33425c", T: "#3a3a44", K: "#22222a", // owners
  Y: "#7d8a55", // hood / rain cape
  R: "#d63a33", q: "#8e2320",
  E: "#9ed3b0", e: "#4f9a86", // herb water
  t: "#c4723c", u: "#9a5528", // clay
  L: "#4f9a46", M: "#2f6f38", Z: "#eadbb4", z: "#c2a877", // leaves, pale root
  x: "#b98a52", y: "#8b5f34", X: "#6a4524", // wood
  U: "#e9e2d0", Q: "#a34a3a", D: "#2b2320", // wall, roof, dark doorway
  n: "#ffffff", N: "#b9c9da", // snow, its edge
  "1": "#b9bfc9", "2": "#666d7a", "3": "#8d949f", // the grey horse
  "6": "#c4854a", "7": "#6e4526", // the brown horse in the stable
};
const saG = (w, h) => grid(w, h);
// a thick line: n px wide (to the right) from (x0, y0) to (x1, y1)
function saThick(g, x0, y0, x1, y1, ch, n = 2) {
  for (let i = 0; i < n; i++) line(g, x0 + i, y0, x1 + i, y1, ch);
}
function saBox(g, x0, y0, x1, y1, ch) {
  for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch);
}
// an arm: sleeve to the elbow, bare forearm, a hand of 2 × 2
function saArm(g, sh, hand, o) {
  const el = o.elbow || [Math.round((sh[0] + hand[0]) / 2), Math.round((sh[1] + hand[1]) / 2) + 1];
  line(g, sh[0], sh[1] + 1, el[0], el[1] + 1, o.shade);
  saThick(g, sh[0], sh[1], el[0], el[1], o.sleeve);
  if (o.long) {
    line(g, el[0], el[1] + 1, hand[0], hand[1] + 1, o.shade);
    saThick(g, el[0], el[1], hand[0], hand[1], o.sleeve);
  } else saThick(g, el[0], el[1], hand[0], hand[1], "s");
  saBox(g, hand[0], hand[1], hand[0] + 1, hand[1] + 1, "s");
}
// the things a hand holds (x, y: the hand)
const SA_JUG = [".tt..", ".tt..", "tttt.", "tZttu", "tttuu", ".tuu."];
const SA_JUG_TIP = ["..ttt.", ".ttttt", "uttZttE", "uutttE.", ".uuu..."].map((r) => r.padEnd(7, ".").slice(0, 7));
const SA_ROOT = ["L.L.L", "LMLML", ".LML.", "..Z..", "..Z..", ".zZz.", ".Z.Z.", ".z..Z"];
const SA_SPADE = ["..y..", "..y..", "..y..", "..y..", ".NNN.", ".NNN.", "..N.."];
const SA_COMB = ["xxxxxx", "x.x.x.", "x.x.x."];
const SA_BRUSH = ["xxxx", "yyyy", "Z.Z."];
const SA_ROSE = [".RR.", "RqRR", "RRqR", ".RR."];
const SA_TASSEL = ["RR", "RR", ".R"];
const SA_CLOTH = ["AAAAA", "AaAAa", "A.A.A"]; // the one that ends up on the jug
function saPut(g, rows, x, y) {
  rows.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && px(g, x + i, y + j, ch)));
}

// ---- a figure seen from the side, facing right: 32 × 28, the ground row 27
// o: who, legs ("stand", 0…3, "kneel"), sh, hip, head, arms, hair, eyes,
// open (a small open mouth), thing (drawn last)
const SA_WHO = {
  elder: { top: "W", shade: "V", skirt: "B", fold: "b", apron: "A", shoe: "a" },
  young: { top: "W", shade: "V", skirt: "G", fold: "g", apron: "O", shoe: "a" },
  owner: { top: "C", shade: "c", trousers: "T", shoe: "K", long: true },
  owner2: { top: "J", shade: "j", trousers: "T", shoe: "K", long: true },
};
function saLegs(g, who, hip, legs) {
  const W = SA_WHO[who], [hx, hy] = hip;
  if (who === "elder" || who === "young") {
    if (legs === "kneel") {
      saBox(g, hx - 2, hy, hx + 3, 24, W.skirt);
      saBox(g, hx - 6, 23, hx + 5, 27, W.skirt);
      hl(g, hx - 5, hx + 4, 27, W.fold);
      line(g, hx - 1, 21, hx - 2, 26, W.fold);
      saBox(g, hx + 2, hy, hx + 4, 24, W.apron);
      hl(g, hx - 8, hx - 7, 27, W.shoe);
      return;
    }
    const step = typeof legs === "number" ? legs : -1;
    for (let y = hy; y <= 25; y++) {
      const t = (y - hy) / Math.max(1, 25 - hy), back = Math.round(t * 2), front = Math.round(t * 1);
      hl(g, hx - 2 - back, hx + 3 + front, y, W.skirt);
      if (y > hy) hl(g, hx + 2, hx + 3 + front, y, y < 24 ? W.apron : W.skirt);
      px(g, hx - 1 - (back >> 1), y, W.fold);
    }
    const feet = step < 0 ? [[-2, 0], [2, 0]] : [[[-4, 0], [4, 0]], [[-1, 1], [1, 0]], [[3, 0], [-3, 0]], [[1, 0], [-1, 1]]][step];
    for (const [dx, up] of feet) { px(g, hx + dx, 26 - up, "s"); hl(g, hx + dx, hx + dx + 2, 27 - up, W.shoe); }
    return;
  }
  const feet = typeof legs === "number" ? [[[-5, 0], [4, 0]], [[-1, 1], [1, 0]], [[3, 0], [-4, 0]], [[1, 0], [-1, 1]]][legs] : [[-2, 0], [2, 0]];
  feet.forEach(([dx, up], i) => {
    saThick(g, hx - 1 + i * 2, hy, hx + dx, 25 - up, i ? "T" : "K", 3);
    hl(g, hx + dx, hx + dx + 3, 26 - up, W.shoe);
    hl(g, hx + dx, hx + dx + 3, 27 - up, W.shoe);
  });
}
function saHead(g, who, [cx, cy], o) {
  const rows = [[-2, 2], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-2, 2]];
  rows.forEach(([a, b], i) => hl(g, cx + a, cx + b, cy - 3 + i, "s"));
  // hair: the crown and the back of the head
  hl(g, cx - 2, cx + 2, cy - 3, "h"); hl(g, cx - 3, cx + 3, cy - 2, "h");
  saBox(g, cx - 3, cy - 1, cx - 2, cy + 2, "h");
  px(g, cx - 1, cy - 1, "h"); px(g, cx - 1, cy - 3, "H"); px(g, cx, cy - 3, "H");
  const ey = cy;
  if (o.eyes === "shut") { hl(g, cx, cx, ey + 1, "k"); px(g, cx + 2, ey + 1, "k"); }
  else { px(g, cx, ey, "k"); px(g, cx + 2, ey, "k"); }
  px(g, cx + 1, cy + 2, "m");
  if (o.open) { px(g, cx + 1, cy + 3, "q"); }
  if (who === "owner" || who === "owner2") {
    const cap = who === "owner" ? "c" : "j";
    saBox(g, cx - 3, cy - 4, cx + 2, cy - 2, cap); hl(g, cx + 3, cx + 5, cy - 2, "K");
  }
  if (o.hood) {
    saBox(g, cx - 4, cy - 4, cx + 3, cy - 2, "Y"); saBox(g, cx - 4, cy - 1, cx - 2, cy + 5, "Y");
    px(g, cx + 4, cy - 2, "Y"); px(g, cx - 4, cy - 4, ".");
  }
  if (o.wrap) {
    saBox(g, cx - 3, cy - 6, cx + 1, cy - 4, "R"); saBox(g, cx - 4, cy - 3, cx + 3, cy - 2, "R");
    saBox(g, cx - 4, cy - 1, cx - 2, cy + 2, "R"); hl(g, cx - 3, cx + 1, cy - 4, "q"); px(g, cx - 2, cy - 7, "R"); px(g, cx - 1, cy - 7, "R");
  }
}
// the hair's fall, by mode; wind streams it back
function saHair(g, [cx, cy], o) {
  const mode = o.hair, w = o.wind;
  if (mode === "loose") {
    const end = 20;
    for (let y = cy; y <= end; y++) {
      const t = (y - cy) / (end - cy), back = Math.round(t * (w ? 7 : 1));
      const yy = w ? Math.round(cy + (y - cy) * 0.65) : y;
      hl(g, cx - 5 - back, cx - 2 - back, yy, "h");
      if (y % 3 === 0) px(g, cx - 4 - back, yy, "H");
    }
  } else if (mode === "short") {
    for (let y = cy; y <= cy + 6; y++) { hl(g, cx - 4 - (w && y > cy + 3 ? 2 : 0), cx - 2, y, "h"); }
  } else if (mode === "plaits") {
    for (let y = cy + 2; y <= cy + 10; y++) { const c = y % 2 ? "h" : "H"; hl(g, cx - 4, cx - 3, y, c); }
    px(g, cx - 4, cy + 11, "R");
  }
}
function saFig(o) {
  const g = saG(32, 28), who = o.who, W = SA_WHO[who];
  const hip = o.hip || [13, 18], sh = o.sh || [13, 12], head = o.head || [14, 7];
  const armO = { sleeve: W.top, shade: W.shade, long: W.long };
  if (o.far) saArm(g, [sh[0] + 1, sh[1]], o.far, { ...armO, sleeve: W.shade, elbow: o.farElbow });
  if (o.hood && who !== "elder") { /* the coat's hood is drawn with the head */ }
  if (o.hair && !o.hang) saHair(g, head, o);
  saLegs(g, who, hip, o.legs === undefined ? "stand" : o.legs);
  // torso
  const n = Math.max(1, Math.abs(hip[1] - sh[1]), Math.abs(hip[0] - sh[0]));
  for (let i = 0; i <= n; i++) {
    const x = Math.round(sh[0] + ((hip[0] - sh[0]) * i) / n), y = Math.round(sh[1] + ((hip[1] - sh[1]) * i) / n);
    hl(g, x - 2, x + 3, y, W.top); px(g, x - 2, y, W.shade);
    if (o.hood && i < 4) hl(g, x - 3, x + 3, y, "Y");
  }
  if (who === "elder" || who === "young") hl(g, hip[0] - 2, hip[0] + 3, hip[1], "a");
  else px(g, sh[0] + 2, sh[1], "W");
  if (!o.hang) { saBox(g, head[0] - 1, head[1] + 4, head[0], head[1] + 4, "s"); }
  saHead(g, who, head, o);
  if (who === "young" && o.hair === "short") { // loose over the brow
    for (const dx of [-1, 1, 3]) px(g, head[0] + dx, head[1] - 1, "h"); // strands, the eyes stay clear
  }
  if (who === "young" && o.hair === "plaits") { px(g, head[0] + 1, head[1] - 3, "s"); px(g, head[0] + 1, head[1] - 2, "s"); }
  if (o.under) o.under(g);
  if (o.near) saArm(g, sh, o.near, { ...armO, elbow: o.nearElbow });
  if (o.thing) o.thing(g);
  return out(g);
}
// the bench by the yard's wall: a stool with the basin, the jug beside it.
// It lies at the figure's columns 15…31 and rows 14…27.
const SA_BX = 15, SA_BY = 14;
const SA_JUG_AT = [26, 14];
function saBench(jug, water) {
  const g = saG(17, 14), X = (c) => c - SA_BX, Y = (r) => r - SA_BY;
  hl(g, X(16), X(31), Y(21), "x"); hl(g, X(16), X(31), Y(22), "y");
  for (const c of [17, 18, 28, 29]) saBox(g, X(c), Y(23), X(c), Y(27), "X");
  hl(g, X(18), X(28), Y(25), "y");
  hl(g, X(15), X(25), Y(17), "n"); hl(g, X(16), X(24), Y(17), water ? "E" : "v");
  hl(g, X(15), X(25), Y(18), "x"); hl(g, X(16), X(24), Y(19), "x"); hl(g, X(17), X(23), Y(20), "y");
  px(g, X(15), Y(18), "y"); px(g, X(25), Y(18), "y");
  if (jug) saPut(g, SA_JUG, X(SA_JUG_AT[0]), Y(SA_JUG_AT[1]) + 1);
  return out(g);
}
// the pouring: water from the jug's lip into the hair
function saStream(g, x, y0, y1, k) {
  for (let y = y0; y <= y1; y++) { const c = (y + k) % 3 ? "E" : "n"; px(g, x, y, c); px(g, x + 1, y, "e"); }
}
// hair hanging from the bent head into the basin
function saHang(g, [cx, cy], k = 0) {
  for (let y = cy - 1; y <= 19; y++) {
    const s = y > cy + 2 && (y + k) % 2 ? 1 : 0;
    hl(g, cx + 3 + s - (y > cy + 2 ? 1 : 0), cx + 5 + s - (y > cy + 2 ? 1 : 0), y, "h");
    if (y % 3 === 0) px(g, cx + 4, y, "H");
  }
  hl(g, cx, cx + 3, cy - 3, "h");
}
const saBent = { hip: [10, 18], sh: [14, 13], head: [18, 11], hair: "loose", hang: true, eyes: "shut" };
// the elder sister's frames for the yard and the road
const SA_E = { stand: 0, walk: 1, reach: 5, lift: 6, pour: 7, pour2: 8, wring: 9, wring2: 10, throw: 11, hold: 12, comb: 13, comb2: 14, wrap: 15, wrapped: 16, laugh: 17, look: 18, measure: 19, lookOn: 20, holdDown: 21 };
function saElder(wind, wet) {
  const base = { who: "elder", hair: "loose", wind };
  const F = (o) => saFig({ ...base, ...o });
  const bent = (o) => saFig({ who: "elder", ...saBent, ...o });
  const jugHand = [19, 5];
  const pour = (k) => bent({
    under: (g) => { saHang(g, saBent.head, k); },
    near: [15, 18], far: jugHand, farElbow: [13, 7],
    thing: (g) => { saPut(g, SA_JUG_TIP, jugHand[0], jugHand[1] - 2); saStream(g, 25, 7, 17, k); px(g, 23 - k, 19, "n"); px(g, 26 + k, 16, "E"); },
  });
  const wring = (k) => bent({
    under: (g) => { saHang(g, saBent.head, k); },
    near: [19 + k, 15], far: [21 - k, 17], nearElbow: [16, 17],
    thing: (g) => { px(g, 22, 16, "H"); px(g, 21, 16, "s"); px(g, 24, 20, "g"); px(g, 22, 21, "g"); },
  });
  const rows = [
    F({ near: [14, 17], far: [17, 17] }),
    ...[0, 1, 2, 3].map((k) => F({ legs: k, near: [[11, 16], [13, 17], [16, 16], [13, 17]][k], sh: [13, 12 + (k % 2 ? 0 : 1)] })),
    // reaching for the jug on the bench
    saFig({ ...base, hip: [12, 18], sh: [17, 12], head: [19, 8], near: [SA_JUG_AT[0] - 1, 17], nearElbow: [21, 16], thing: (g) => { saPut(g, SA_JUG, SA_JUG_AT[0], SA_JUG_AT[1] + 1); px(g, 26, 17, "s"); px(g, 26, 18, "s"); } }),
    F({ near: [18, 14], nearElbow: [15, 17], thing: (g) => { saPut(g, SA_JUG, 19, 11); px(g, 19, 14, "s"); } }),
    pour(0), pour(1), wring(0), wring(1),
    // thrown back: the head up, the hair in an arc behind
    saFig({ who: "elder", sh: [12, 12], head: [12, 7], eyes: "shut", near: [15, 8], far: [17, 9], under: (g) => {
      for (const [x, y, w] of [[8, 3, 4], [6, 2, 4], [4, 2, 3], [2, 3, 3], [1, 5, 3], [0, 7, 3], [0, 9, 3], [1, 11, 2], [1, 13, 1], [9, 4, 2]]) hl(g, x, x + w, y, "h");
      px(g, 5, 2, "H"); px(g, 2, 5, "H");
    } }),
    // the hair's end held out
    F({ hair: "", near: [21, 12], nearElbow: [16, 16], under: (g) => {
      saBox(g, 9, 8, 11, 11, "h"); saThick(g, 10, 10, 14, 11, "h", 3); hl(g, 14, 21, 11, "h"); hl(g, 15, 21, 12, "h");
    }, thing: (g) => { saBox(g, 22, 11, 23, 16, "h"); px(g, 22, 13, "H"); px(g, 24, 16, "h"); px(g, 21, 12, "s"); px(g, 22, 12, "s"); } }),
    ...[0, 1].map((k) => F({ near: [9, 12 + k * 4], nearElbow: [13, 17], thing: (g) => { px(g, 8, 13 + k * 4, "s"); px(g, 10, 14 + k * 4, "h"); } })),
    F({ hair: "", wrap: true, near: [16, 3], far: [8, 3], nearElbow: [18, 9], farElbow: [6, 9], under: (g) => saBox(g, 8, 8, 10, 14, "h") }),
    F({ hair: "", wrap: true, near: [14, 17] }),
    saFig({ who: "elder", hair: "loose", wind, sh: [12, 12], head: [13, 6], eyes: "shut", open: true, near: [17, 14], far: [6, 14] }),
    // looking down at the end of her hair, then measuring it with a hand
    F({ hair: "", head: [14, 8], eyes: "shut", near: [19, 16], nearElbow: [15, 17], under: (g) => { saBox(g, 9, 9, 11, 12, "h"); saThick(g, 11, 12, 18, 17, "h", 3); }, thing: (g) => { saBox(g, 20, 18, 21, 20, "h"); px(g, 19, 16, "s"); px(g, 20, 17, "s"); } }),
    F({ hair: "", head: [14, 8], eyes: "shut", near: [19, 17], far: [14, 11], nearElbow: [15, 18], farElbow: [18, 14], under: (g) => { saBox(g, 9, 9, 11, 12, "h"); saThick(g, 11, 12, 18, 17, "h", 3); }, thing: (g) => { saBox(g, 20, 18, 21, 20, "h"); px(g, 19, 17, "s"); px(g, 14, 11, "s"); px(g, 15, 11, "s"); } }),
    F({ near: [15, 16], head: [15, 7] }),
    // the end still held out, the head bent to it
    F({ hair: "", head: [15, 9], eyes: "shut", near: [21, 12], nearElbow: [16, 16], under: (g) => {
      // from the back of the head, below the chin: her face stays clear of it
      saBox(g, 10, 10, 11, 13, "h"); saThick(g, 10, 13, 12, 14, "h"); hl(g, 12, 21, 14, "h"); hl(g, 13, 21, 15, "h");
    }, thing: (g) => { saBox(g, 22, 11, 23, 16, "h"); px(g, 22, 13, "H"); px(g, 24, 16, "h"); px(g, 21, 12, "s"); px(g, 22, 12, "s"); } }),
  ];
  return wet ? rows.map((r) => r.map((s) => s.replace(/H/g, "v"))) : rows;
}
// the elder sister on the Friday: the digging and the steeping
const SA_D = { stand: 0, spadeWalk: 1, spadeUp: 5, spadeDown: 6, grab: 7, lift: 8, shake: 9, tuck: 10, sky: 11, rootWalk: 12, take: 16, over: 17, empty: 18, cloth: 19, lay: 20 };
const SA_TUFT = [20, 22];
function saDigger(hood) {
  const base = { who: "elder", hair: "loose", hood };
  const F = (o) => saFig({ ...base, ...o });
  const K = (o) => saFig({ ...base, legs: "kneel", hip: [10, 20], sh: [13, 15], head: [15, 11], ...o });
  const spadeStuck = (g) => saPut(g, SA_SPADE, 25, 21);
  const rootAt = (g, x, y) => saPut(g, SA_ROOT, x, y);
  const inApron = (g) => { saPut(g, ["L.L.L", "LMLML", ".LML."], 14, 16); hl(g, 14, 18, 19, "A"); hl(g, 14, 18, 20, "a"); };
  return [
    F({ near: [14, 17], under: inApron }),
    ...[0, 1, 2, 3].map((k) => F({ legs: k, near: [17, 17], thing: (g) => saPut(g, SA_SPADE, 16, 18) })),
    K({ near: [19, 16], far: [20, 14], thing: (g) => saPut(g, SA_SPADE, 18, 14) }),
    K({ sh: [14, 16], head: [16, 12], near: [20, 19], far: [21, 17], thing: (g) => { saPut(g, SA_SPADE, 19, 18); hl(g, 17, 23, 27, "X"); px(g, 17, 25, "X"); px(g, 23, 24, "X"); } }),
    K({ sh: [15, 16], head: [17, 12], near: [SA_TUFT[0], 21], thing: (g) => { spadeStuck(g); rootAt(g, SA_TUFT[0] - 1, SA_TUFT[1]); saBox(g, 20, 21, 21, 22, "s"); hl(g, 17, 23, 27, "X"); } }),
    K({ near: [21, 12], nearElbow: [17, 17], thing: (g) => { spadeStuck(g); rootAt(g, 20, 13); px(g, 20, 17, "X"); px(g, 24, 19, "X"); saBox(g, 21, 12, 22, 13, "s"); } }),
    K({ near: [22, 13], nearElbow: [18, 17], thing: (g) => { spadeStuck(g); rootAt(g, 22, 14); px(g, 19, 20, "X"); px(g, 26, 18, "X"); px(g, 21, 23, "X"); px(g, 27, 22, "X"); saBox(g, 22, 13, 23, 14, "s"); } }),
    K({ near: [15, 19], nearElbow: [12, 19], thing: (g) => { spadeStuck(g); saPut(g, SA_ROOT.slice(0, 5), 13, 18); saBox(g, 13, 23, 18, 23, "a"); saBox(g, 13, 22, 18, 22, "A"); } }),
    K({ head: [14, 9], sh: [13, 14], near: [16, 20], thing: (g) => { spadeStuck(g); saPut(g, ["L.L", "LML"], 14, 20); } }),
    ...[0, 1, 2, 3].map((k) => F({ legs: k, sh: [14, 12], head: [16, 7], near: [17, 17], far: [18, 16], under: inApron, thing: (g) => saPut(g, SA_SPADE, 18, 17) })),
    // the root from the apron, over the jug, the cloth
    F({ near: [17, 15], nearElbow: [14, 17], thing: (g) => { rootAt(g, 16, 14); saBox(g, 17, 15, 18, 16, "s"); } }),
    F({ near: [21, 10], nearElbow: [17, 15], thing: (g) => { rootAt(g, 20, 11); saBox(g, 21, 10, 22, 11, "s"); } }),
    F({ near: [21, 12], nearElbow: [17, 15] }),
    F({ near: [19, 13], nearElbow: [15, 17], thing: (g) => { saPut(g, SA_CLOTH, 18, 12); px(g, 19, 12, "s"); } }),
    F({ sh: [15, 12], head: [17, 7], near: [22, 15], nearElbow: [19, 15] }),
  ];
}
// the younger sister
const SA_Y = { stand: 0, walk: 1, peek: 5, recoil: 6 };
function saYoung(hood, hair) {
  const F = (o) => saFig({ who: "young", hair, hood, ...o });
  return [
    F({ near: [14, 17] }),
    ...[0, 1, 2, 3].map((k) => F({ legs: k, near: [[11, 16], [13, 17], [16, 16], [13, 17]][k] })),
    F({ sh: [16, 13], head: [19, 10], near: [17, 18], far: [20, 17] }),
    F({ sh: [11, 12], head: [9, 7], eyes: "shut", open: true, near: [17, 13], nearElbow: [13, 16], thing: (g) => { px(g, 20, 11, "N"); px(g, 21, 10, "N"); px(g, 20, 8, "N"); px(g, 21, 7, "N"); } }),
  ];
}
// the owners
const SA_O = { stand: 0, walk: 1, lead: 5, leadStand: 9, brush: 10, brush2: 11, brush3: 12, plait: 13, plait2: 14, tassel: 15, chin: 16, chinWalk: 17, pin: 21, after: 22, pat: 23, pat2: 24 };
function saOwner(who, hood) {
  const F = (o) => saFig({ who, hood, ...o });
  // the lead rope: from the hand back to the horse's muzzle
  const rope = (g) => { line(g, 7, 16, 0, 12, "Z"); line(g, 7, 17, 0, 13, "y"); };
  const brush = (x, y) => F({ near: [x, y], nearElbow: [x - 4, y + 3], thing: (g) => saPut(g, SA_BRUSH, x, y - 1) });
  const chin = (o) => F({ ...o, near: [18, 11], nearElbow: [17, 16], thing: (g) => { saBox(g, 16, 11, 17, 11, "s"); } });
  return [
    F({ near: [14, 17] }),
    ...[0, 1, 2, 3].map((k) => F({ legs: k, near: [[11, 16], [13, 17], [16, 16], [13, 17]][k] })),
    ...[0, 1, 2, 3].map((k) => F({ legs: k, near: [7, 16], nearElbow: [10, 17], thing: rope })),
    F({ near: [7, 16], nearElbow: [10, 17], thing: rope }),
    brush(22, 13), brush(19, 16), brush(21, 19),
    F({ near: [21, 10], far: [23, 12], nearElbow: [17, 14] }),
    F({ near: [22, 12], far: [21, 9], nearElbow: [18, 15] }),
    F({ near: [23, 9], nearElbow: [18, 13], thing: (g) => saPut(g, SA_TASSEL, 24, 9) }),
    chin({}),
    ...[0, 1, 2, 3].map((k) => chin({ legs: k })),
    F({ near: [23, 11], nearElbow: [18, 15], thing: (g) => saPut(g, SA_ROSE, 23, 9) }),
    F({ near: [18, 16] }),
    F({ near: [22, 12], nearElbow: [17, 14] }),
    F({ near: [21, 15], nearElbow: [17, 15] }),
  ];
}
// snow resting on a figure's frames
const saSnow = (frames) => ({ frames: snowTop(frames, { rel: true, maxRow: 2 }), ring: false, pal: SA_PAL });

// ---- the sisters at night, seen from the front, the side and the back
// frames: 0 front, 1 side (looks right), 2 back, 3 side (left)
function saSister(who, hood) {
  const skirt = who === "elder" ? "B" : "G", fold = who === "elder" ? "b" : "g", apron = who === "elder" ? "A" : "O";
  const h = who === "elder" ? 28 : 28, top = who === "elder" ? 2 : 5, len = who === "elder" ? 11 : 7;
  const frame = (view) => {
    const g = saG(18, h), cx = 8, cy = top + 4;
    for (let y = 18; y <= 25; y++) { const w = Math.round((y - 18) / 3); hl(g, cx - 3 - w, cx + 4 + w, y, skirt); px(g, cx - 1, y, fold); px(g, cx + 3, y, fold); }
    saBox(g, cx - 2, 26, cx - 1, 27, "a"); saBox(g, cx + 2, 26, cx + 3, 27, "a");
    saBox(g, cx - 3, cy + 5, cx + 4, 17, "W"); hl(g, cx - 3, cx + 4, 17, "a");
    for (const x of [cx - 4, cx + 5]) { saBox(g, x, cy + 6, x, 15, "V"); saBox(g, x, 16, x, 17, "s"); }
    if (view !== 2) saBox(g, view === 3 ? cx - 2 : view === 1 ? cx + 1 : cx - 1, 18, view === 3 ? cx - 1 : view === 1 ? cx + 3 : cx + 2, 23, apron);
    saBox(g, cx - 3, cy - 3, cx + 4, cy + 3, "s"); hl(g, cx - 2, cx + 3, cy + 4, "s"); hl(g, cx - 2, cx + 3, cy - 4, "h");
    hl(g, cx - 3, cx + 4, cy - 3, "h"); hl(g, cx - 3, cx + 4, cy - 2, "h");
    if (view === 0) {
      saBox(g, cx - 3, cy - 1, cx - 3, cy + 1, "h"); saBox(g, cx + 4, cy - 1, cx + 4, cy + 1, "h");
      px(g, cx, cy - 3, "s"); px(g, cx, cy - 2, "s");
      px(g, cx - 1, cy, "k"); px(g, cx + 2, cy, "k"); hl(g, cx, cx + 1, cy + 3, "m");
    } else if (view === 2) {
      saBox(g, cx - 3, cy - 1, cx + 4, cy + 3, "h"); for (let y = cy - 4; y <= cy + 3; y++) px(g, cx, y, "H");
    } else {
      const d = view === 1 ? 1 : -1, back = view === 1 ? cx - 3 : cx + 2;
      saBox(g, back, cy - 1, back + 2, cy + 2, "h");
      px(g, cx + 1 + d, cy, "k"); px(g, cx + 1 + d * 3, cy, "k"); px(g, cx + 1 + d * 2, cy + 3, "m");
    }
    const xs = view === 0 || view === 2 ? [cx - 4, cx + 4] : view === 1 ? [cx - 3, cx - 1] : [cx + 2, cx + 4];
    for (const x of xs) {
      for (let y = cy + 2; y <= cy + 2 + len; y++) { const c = y % 2 ? "h" : "H"; px(g, x + (y % 2), y, c); px(g, x + 1, y, c); }
      hl(g, x, x + 1, cy + 3 + len, "R");
    }
    if (hood) { saBox(g, cx - 4, cy - 4, cx + 5, cy - 2, "Y"); saBox(g, cx - 4, cy - 1, cx - 4, cy + 4, "Y"); saBox(g, cx + 5, cy - 1, cx + 5, cy + 4, "Y"); }
    return out(g);
  };
  return [0, 1, 2, 3].map(frame);
}

// ---- the parting: the mother behind, the younger sister on a stool
// frames: 0 loose over the brow, 1 the comb at the middle, 2 the comb drawn
// down, 3 fallen to both sides, 4 one plait, 5 two plaits, 6 the ribbon in
// the mother's hands, 7 tied, 8 a finger at the parting, 9 sitting taller
function saParting(n, hood) {
  const D = 2; // the girl and the stool: D rows down, so the mother's face stays above her
  const g = saG(30, 34 + D), up = n >= 9 ? 2 : 0;
  // the mother
  saBox(g, 7, 13, 22, 24, "P"); hl(g, 9, 20, 12, "P"); saBox(g, 9, 24, 20, 31 + D, "P"); for (const x of [11, 15, 18]) saBox(g, x, 25, x, 31 + D, "p");
  for (const y of [32 + D, 33 + D]) { hl(g, 10, 13, y, "a"); hl(g, 16, 19, y, "a"); }
  saBox(g, 9, 11, 20, 23, "N"); // her blouse: light behind the girl's dark hair
  saBox(g, 12, 4, 17, 10, "s"); saBox(g, 11, 2, 18, 3, "F"); hl(g, 12, 17, 1, "F"); hl(g, 12, 17, 4, "h"); saBox(g, 11, 4, 11, 8, "F"); saBox(g, 18, 4, 18, 8, "F"); px(g, 19, 8, "F"); px(g, 20, 9, "F"); px(g, 19, 10, "F"); hl(g, 13, 16, 11, "s");
  px(g, 13, 7, "k"); px(g, 16, 7, "k"); hl(g, 14, 15, 9, "m");
  // the stool
  saBox(g, 9, 27 + D, 21, 28 + D, "x"); for (const x of [9, 10, 20, 21]) saBox(g, x, 29 + D, x, 33 + D, "X");
  // the girl, seated
  const t = 17 + D - up;
  saBox(g, 10, t + 7, 19, 26 + D, "o"); saBox(g, 11, t + 7, 18, 26 + D, "W"); hl(g, 11, 18, 26 + D, "a");
  saBox(g, 10, 27 + D, 19, 29 + D, "G"); saBox(g, 11, 30 + D, 18, 31 + D, "G"); saBox(g, 13, 27 + D, 16, 30 + D, "O");
  saBox(g, 12, 32 + D, 13, 33 + D, "a"); saBox(g, 16, 32 + D, 17, 33 + D, "a");
  saBox(g, 11, t - 2, 18, t + 4, "s"); hl(g, 12, 17, t + 5, "s"); hl(g, 13, 16, t + 6, "s");
  px(g, 13, t + 2, "k"); px(g, 16, t + 2, "k"); hl(g, 14, 15, t + 4, "m");
  // her hair: a closed dark crown with its own edge against the mother
  hl(g, 12, 17, t - 5, "o"); for (const [x, y] of [[11, -4], [10, -3], [9, -2], [10, -1], [10, 0], [10, 1]]) { px(g, x, t + y, "o"); px(g, 29 - x, t + y, "o"); }
  hl(g, 12, 17, t - 4, "h"); hl(g, 11, 18, t - 3, "h"); hl(g, 10, 19, t - 2, "h");
  if (n === 0 || n === 1) {
    saBox(g, 11, t - 2, 18, t, "h"); for (const x of [12, 14, 17]) px(g, x, t + 1, "h");
    saBox(g, 9, t - 1, 11, t + 8, "h"); saBox(g, 18, t - 1, 20, t + 8, "h");
  } else {
    hl(g, 11, 13, t - 1, "h"); hl(g, 15, 18, t - 1, "h"); hl(g, 11, 12, t, "h"); hl(g, 17, 18, t, "h");
    for (let y = t - 3; y <= t - 1; y++) px(g, 14, y, "s"); // the parting, one pixel wide
    const loose = (x) => saBox(g, x, t - 1, x + 2, t + 8, "h");
    const plait = (x) => { saBox(g, x, t - 1, x + 2, t + 2, "h"); for (let y = t + 3; y <= t + 9; y++) { const s = y % 2; hl(g, x - s, x - s + 2, y, s ? "H" : "h"); } };
    if (n <= 3 || n === 2) { loose(8 + (n === 2 ? 1 : 0)); loose(19 - (n === 2 ? 1 : 0)); }
    else if (n === 4) { plait(8); loose(19); }
    else { plait(8); plait(20); }
    if (n >= 7) { hl(g, 19, 24, t + 10, "R"); px(g, 19, t + 11, "R"); px(g, 24, t + 11, "R"); px(g, 19, t + 9, "R"); px(g, 24, t + 9, "R"); px(g, 20, t + 12, "R"); px(g, 23, t + 12, "R"); }
  }
  // her hands in her lap, or a finger at the parting
  if (n >= 8 && n < 9) { // a white sleeve up beside the hair and a small hand on the crown, one
    // finger on the parting: a bare arm there reads as a bald patch
    saThick(g, 18, t + 8, 21, t + 2, "W"); saThick(g, 21, t + 2, 18, t - 3, "W");
    saBox(g, 16, t - 4, 17, t - 3, "s"); px(g, 15, t - 3, "s");
    saBox(g, 12, 26 + D, 13, 27 + D, "s"); }
  else { saBox(g, 12, 26 + D, 13, 27 + D, "s"); saBox(g, 16, 26 + D, 17, 27 + D, "s"); }
  // the mother's arms and hands, in front
  const arm = (sx, hx, hy, ex) => { const ey = Math.round((15 + hy) / 2) + 2; saThick(g, sx, 14, ex, ey, "N"); saThick(g, ex, ey, hx, hy, "s"); saBox(g, hx, hy, hx + 1, hy + 1, "s"); };
  const comb = (x, y) => saPut(g, SA_COMB, x, y);
  if (n === 1) { arm(9, 9, t - 2, 7); arm(19, 18, t - 6, 22); comb(12, t - 6); }
  else if (n === 2) { arm(9, 9, t - 1, 7); arm(19, 18, t - 3, 22); comb(12, t - 3); }
  else if (n === 3) { arm(9, 7, t + 3, 6); arm(19, 21, t + 3, 22); comb(21, t + 1); }
  else if (n === 4) { arm(9, 8, t + 6, 5); arm(19, 10, t + 3, 22); }
  else if (n === 5) { arm(9, 18, t + 3, 6); arm(19, 20, t + 6, 24); }
  else if (n === 6) { arm(9, 17, t + 9, 6); arm(19, 22, t + 9, 25); hl(g, 17, 23, t + 8, "R"); px(g, 23, t + 11, "R"); }
  else { arm(7, 5, 23 + D, 4); arm(21, 23, 23 + D, 25); }
  if (n >= 4) saPut(g, SA_COMB.slice(0, 2), 7, 25 + D); // the comb, tucked at her hip
  if (hood) { hl(g, 11, 18, 0, "Y"); }
  return out(g);
}

// ---- horses, seen from the side, facing right
// frames: 0…3 walk, 4 stands, 5 stamps a fore hoof, 6 swishes its tail,
// 7 shakes its mane, 8 head lowered to be groomed
const SA_HORSE = {
  brown: { w: 36, h: 30, bx: 15, by: 17, rx: 10, ry: 4.6, legs: [7, 10, 20, 23], neck: [23, 15], head: [28, 6], coat: "b", mane: "D", far: "X", wet: "X", shine: "x" },
  grey: { w: 36, h: 30, bx: 15, by: 17, rx: 10, ry: 4.6, legs: [7, 10, 20, 23], neck: [23, 15], head: [28, 6], coat: "1", mane: "2", far: "3", wet: "3", shine: "N" },
  pony: { w: 28, h: 22, bx: 11, by: 12, rx: 8, ry: 4, legs: [5, 8, 14, 17], neck: [17, 11], head: [20, 5], coat: "4", mane: "Z", far: "5", wet: "5", shine: "4" },
};
const SA_HPAL = { ...SA_PAL, b: "#8b5a2e", "4": "#d2a35f", "5": "#a57c42" };
// where the head is, by frame and style (dy, dx from its usual place)
const saHeadAt = (f, style) => (style === "storm" ? [7, 2] : f === 8 ? [4, 1] : f === 7 ? [-1, -1] : f === 1 || f === 3 ? [1, 0] : [0, 0]);
function saHorseFrame(K, f, style, bare) {
  const H = SA_HORSE[K], g = saG(H.w, H.h), ground = H.h - 1, wet = style === "wet" || style === "storm", wind = style === "wind" || style === "storm";
  const coat = wet ? H.wet : H.coat, far = wet ? (K === "brown" ? "D" : H.far) : H.far;
  const [dy, dx] = saHeadAt(f, style), hx = H.head[0] + dx, hy = H.head[1] + dy;
  // the tail, long to the ground
  const rx = H.bx - H.rx + 1, ty = H.by - 3;
  for (let y = ty; y <= ground - 1; y++) {
    const t = (y - ty) / (ground - 1 - ty);
    let x = rx - 1 - Math.round(Math.sin(t * 1.6) * 2), yy = y;
    if (wind) { x = rx - 1 - Math.round(t * (rx - 1)); yy = Math.round(ty + (y - ty) * 0.6); }
    if (f === 6) { x = rx - 1 - Math.round(t * (rx - 1)); yy = Math.round(ty + (y - ty) * 0.35); }
    hl(g, x - 2, x + (t < 0.2 ? 1 : 0), yy, H.mane);
    if ((wind || f === 6) && y % 2) hl(g, x - 2, x, yy + 1, H.mane);
  }
  // legs: the far two first
  const off = [[-2, 2, 2, -2], [0, 0, 1, -1], [2, -2, -2, 2], [1, -1, 0, 0]][f] || [0, 0, 0, 0];
  const lift = f === 1 ? [0, 1, 0, 0] : f === 3 ? [1, 0, 0, 0] : f === 5 ? [0, 0, 0, 3] : [0, 0, 0, 0];
  [0, 2, 1, 3].forEach((i) => {
    const near = i % 2, x = H.legs[i], c = near ? coat : far, foot = ground - 1 - lift[i] * 1;
    const kx = x + Math.round(off[i] / 2) + (lift[i] > 2 ? 2 : 0), ky = Math.round((H.by + ground) / 2) + 1;
    saThick(g, x, H.by + 1, kx, ky, c, 3);
    saThick(g, kx, ky, x + off[i], foot, c, 2);
    hl(g, x + off[i], x + off[i] + 2, foot + 1, "K");
  });
  // the body
  for (let y = 0; y < H.h; y++) for (let x = 0; x < H.w; x++) {
    const u = (x - H.bx) / H.rx, v = (y - H.by) / H.ry;
    if (u * u * (Math.abs(u) > 0.6 ? 0.92 : 0.6) + v * v <= 1.05) px(g, x, y, coat);
  }
  // the neck
  const [nx, ny] = H.neck;
  for (let i = -3; i <= 3; i++) line(g, nx + i - 1, ny + Math.round(i / 2), hx - 1 + Math.round(i / 2), hy + 2 + Math.round(i / 2), coat);
  for (let i = -2; i <= 2; i++) line(g, nx + i - 1, ny + 1, hx + Math.round(i / 2) - 1, hy + 3, coat);
  // the plaited mane along the crest
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, x = Math.round(nx - 6 + (hx - 2 - (nx - 6)) * t), y = Math.round(ny - 3 + (hy - (ny - 3)) * t);
    saBox(g, x, y, x + 1, y + 1, i % 2 ? H.mane : far);
    if (wind) { hl(g, x - 5, x, y - 1 + (i % 2), H.mane); }
    if (f === 7) { px(g, x - 2, y - 2, H.mane); px(g, x - 3, y - 1 + (i % 2) * 2, H.mane); px(g, x - 1, y - 3, H.mane); }
  }
  // the head
  saBox(g, hx - 1, hy, hx + 3, hy + 4, coat); saBox(g, hx + 3, hy + 2, hx + 5, hy + 6, coat); hl(g, hx + 3, hx + 5, hy + 7, far);
  px(g, hx, hy - 1, coat); px(g, hx, hy - 2, coat); px(g, hx + 2, hy - 1, far); px(g, hx + 2, hy - 2, far);
  px(g, hx + 2, hy + 2, "k"); px(g, hx + 5, hy + 5, "k");
  // the bridle and the red tassel at the brow
  line(g, hx, hy + 1, hx + 3, hy + 5, "K"); hl(g, hx + 3, hx + 5, hy + 4, "K");
  if (!bare) saPut(g, SA_TASSEL, hx + 2, hy - 1);
  if (wet) for (const [x, y] of [[-6, -3], [-3, -4], [0, -4], [3, -3], [5, -2], [-7, -1]]) px(g, H.bx + x, H.by + y, H.shine);
  if (K === "grey") for (const [x, y] of [[-5, -1], [-2, 1], [3, -1], [5, 1], [-6, 2]]) px(g, H.bx + x, H.by + y, "3");
  return out(g);
}
const saHorse = (K, style, bare) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => saHorseFrame(K, f, style, bare));
// an overlay on a horse's outlined grid: the rosette or the tassel alone
function saOnHorse(K, style, rows, ox, oy) {
  const H = SA_HORSE[K];
  return [0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => {
    const [dy, dx] = saHeadAt(f, style), g = saG(H.w + 2, H.h + 2);
    saPut(g, rows, H.head[0] + dx + ox + 1, H.head[1] + dy + oy + 1);
    return out(g);
  });
}
const SA_STYLES = ["dry", "wind", "wet", "storm"];
const SA_HFR = { stand: 4, stamp: 5, swish: 6, shake: 7, low: 8 };

// ---- things that stand
// the cart: two frames of a turning wheel; the shafts reach to the grey
function saCart(k) {
  const g = saG(26, 16);
  hl(g, 1, 17, 4, "y"); saBox(g, 2, 5, 16, 9, "v"); hl(g, 2, 16, 7, "n"); hl(g, 1, 17, 9, "y");
  line(g, 17, 8, 25, 6, "y"); line(g, 17, 9, 25, 7, "X");
  for (let y = 7; y <= 15; y++) for (let x = 4; x <= 13; x++) {
    const r = Math.hypot(x - 8.5, y - 11);
    if (r <= 4.6 && r >= 3.2) px(g, x, y, "X");
  }
  if (k) { line(g, 6, 9, 11, 13, "x"); line(g, 11, 9, 6, 13, "x"); }
  else { line(g, 8, 8, 8, 14, "x"); line(g, 5, 11, 12, 11, "x"); }
  saBox(g, 8, 10, 9, 11, "K");
  return out(g);
}
// the house wall with its eaves over the basin
// (up: higher eaves, for the mother who stands under them)
function saWall(snow, up = 0) {
  const g = saG(58, 37 + up);
  saBox(g, 0, 8, 13, 36 + up, "U"); for (const y of [34, 35, 36]) hl(g, 0, 13, y + up, "z");
  saBox(g, 3, 15 + up, 9, 22 + up, "X"); saBox(g, 4, 16 + up, 8, 21 + up, "g"); line(g, 6, 16 + up, 6, 21 + up, "X"); line(g, 4, 18 + up, 8, 18 + up, "X");
  for (let y = 2; y <= 7; y++) hl(g, 0, 50 + y, y, y % 2 ? "Q" : "q");
  hl(g, 0, 57, 8, "X"); line(g, 14, 17, 22, 9, "X"); line(g, 14, 18, 23, 9, "y");
  if (snow) { hl(g, 0, 51, 0, "n"); hl(g, 0, 52, 1, "n"); hl(g, 0, 52, 2, "N"); }
  return out(g);
}
// the low rail fence, by its width in art px
function saFence(w, snow) {
  const g = saG(w, 12);
  hl(g, 0, w - 1, 4, "y"); hl(g, 0, w - 1, 9, "y");
  for (let x = 0; x + 1 < w; x += 11) { // rails and posts: the legs and tail show through
    saBox(g, x, 2, x + 1, 11, "x"); px(g, x, 1, "x");
    if (snow) { hl(g, x, x + 1, 0, "n"); px(g, x + 1, 1, "n"); px(g, x, 1, "N"); }
  }
  return out(g);
}
const SA_FENCE_W = [24, 48, 90];
// the herb jug for steeping, on its stool: 0 water only, 1 the root in,
// 2 covered with a cloth
function saSteep(n) {
  const g = saG(14, 22);
  saBox(g, 1, 14, 12, 15, "x"); for (const x of [2, 3, 10, 11]) saBox(g, x, 16, x, 21, "X");
  saBox(g, 4, 7, 9, 8, "t"); saBox(g, 3, 9, 10, 12, "t"); saBox(g, 4, 13, 9, 13, "u"); saBox(g, 9, 9, 10, 12, "u"); hl(g, 4, 9, 7, "u"); hl(g, 5, 8, 7, "E"); px(g, 4, 10, "Z");
  if (n >= 1) saPut(g, ["L.L.L", "LMLML", ".LML."], 4, 4);
  if (n === 2) { saBox(g, 3, 3, 10, 7, "A"); hl(g, 4, 9, 2, "A"); saBox(g, 2, 7, 3, 9, "A"); saBox(g, 10, 7, 11, 9, "A"); hl(g, 3, 10, 5, "a"); }
  return out(g);
}
// the herb in the ground and the field's edge
function saHerb(root) {
  const g = saG(20, 7);
  hl(g, 2, 17, 6, "X"); hl(g, 5, 14, 5, "y");
  for (const x of [0, 2, 16, 18]) { line(g, x, 5, x, 3, "M"); px(g, x + 1, 4, "L"); }
  if (root) saPut(g, SA_ROOT.slice(0, 3), 8, 2);
  return out(g);
}
// the stable front with its half door: two heads over it, or none (the door
// open and dark, for the storm). 0 quiet, 1 the brown shakes its mane,
// 2 with the rosette on the brown (3: the same, a shake)
function saStable(n, open, snow) {
  const g = saG(46, 36);
  saBox(g, 2, 9, 43, 35, "x"); for (let x = 2; x <= 43; x += 6) line(g, x, 9, x, 35, "y");
  for (let y = 0; y < 9; y++) hl(g, Math.max(0, 9 - y), Math.min(45, 36 + y), y + 1, y % 2 ? "Q" : "q");
  if (snow) { hl(g, 9, 36, 0, "n"); hl(g, 9, 36, 1, "n"); hl(g, 0, 45, 10, "N"); }
  saBox(g, 8, 13, 37, 35, "D");
  if (!open) {
    saBox(g, 8, 25, 37, 35, "y"); hl(g, 8, 37, 25, "X"); hl(g, 8, 37, 26, "x"); line(g, 9, 27, 21, 34, "X"); line(g, 24, 27, 36, 34, "X"); line(g, 22, 26, 22, 35, "X");
    // a horse's own head and neck, cut from its standing frame
    const head = (x, K, shake, rose) => {
      const rows = saHorseFrame(K, shake ? 7 : 4, "dry").slice(1, 17).map((r) => r.slice(21, 36));
      const lit = rows.map((r) => r.replace(/K/g, "Z")); // a pale bridle: a black one is lost in the dark doorway
      saPut(g, K === "brown" ? lit.map((r) => r.replace(/b/g, "6").replace(/D/g, "7")) : lit, x, 10);
      if (rose) saPut(g, SA_ROSE, x + 8, 17);
    };
    head(8, "brown", n % 2 === 1, n >= 2);
    head(23, "grey", false, false);
  }
  return out(g);
}
const SA_DROP = [".v.", "vgv", "vvv", ".v."];
const SA_NOTE = ["..kkk", "..k.k", "..k..", "..k..", "kkk..", "kkk.."];
const SA_STEAM = [".nn..", "nnnn.", ".nnnn", "..nn."];
const SA_PUFF = [".nn..", "nnnnn", ".nnn."];

const SA_ART = {};
const saDef = (name, frames, pal = SA_PAL, ring = true) => { SA_ART[name] = { frames, pal, ring }; };
for (const [id, wind, wet] of [["elder", 0, false], ["elderWind", 1, false], ["elderWet", 0, true]]) saDef(id, saElder(wind, wet));
saDef("digger", saDigger(false)); saDef("diggerHood", saDigger(true));
saDef("young", saYoung(false, "short")); saDef("youngHood", saYoung(true, "short"));
for (const who of ["owner", "owner2"]) { saDef(who, saOwner(who, false)); saDef(`${who}Hood`, saOwner(who, true)); }
for (const who of ["elder", "young"]) { saDef(`sis_${who}`, saSister(who, false)); saDef(`sis_${who}Hood`, saSister(who, true)); }
for (const k of Object.keys(SA_ART)) SA_ART[`${k}Snow`] = saSnow(SA_ART[k].frames);
saDef("parting", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => saParting(n, false)));
for (const K of ["brown", "grey", "pony"]) for (const st of SA_STYLES) {
  saDef(`${K}_${st}`, saHorse(K, st, false), SA_HPAL);
  SA_ART[`${K}_${st}Snow`] = { ...saSnow(SA_ART[`${K}_${st}`].frames), pal: SA_HPAL };
}
for (const st of SA_STYLES) {
  saDef(`grey_${st}Bare`, saHorse("grey", st, true), SA_HPAL);
  saDef(`tassel_${st}`, saOnHorse("grey", st, SA_TASSEL, 2, -1), SA_HPAL, false);
  saDef(`rose_${st}`, saOnHorse("brown", st, [".oo.", ...SA_ROSE], 1, 1), SA_HPAL, false);
}
saDef("cart", [saCart(0), saCart(1)]);
saDef("bench", [saBench(true, false), saBench(false, false), saBench(true, true), saBench(false, true)]);
saDef("wall", [saWall(false)]); saDef("wallSnow", [saWall(true)]);
saDef("wallHigh", [saWall(false, 9)]); saDef("wallHighSnow", [saWall(true, 9)]);
SA_FENCE_W.forEach((w, i) => { saDef(`fence${i}`, [saFence(w, false)]); saDef(`fence${i}Snow`, [saFence(w, true)]); });
saDef("steep", [0, 1, 2].map(saSteep));
saDef("herb", [saHerb(true), saHerb(false)]);
for (const [id, open, snow] of [["stable", false, false], ["stableSnow", false, true], ["stableOpen", true, false], ["stableOpenSnow", true, true]]) saDef(id, [0, 1, 2, 3].map((n) => saStable(n, open, snow)));
saDef("drop", [SA_DROP]);
saDef("note", [SA_NOTE], { ...SA_PAL, o: "#ffffff" });
saDef("steam", [SA_STEAM], { ...SA_PAL, o: "#8aa0b8" });
saDef("breath", [SA_PUFF], { ...SA_PAL, o: "#7d93ad", n: "#eef3fb" });
const saArt = lazyArt(SA_ART);

// ---- the story
// The scenes of a part of the day, in their order. Morning and afternoon of
// the Saturday take turns; at dusk the first is followed by the second.
function saSceneOf(ctx) {
  if (smallHours(ctx)) return ["stable"];
  const p = ctx.phase || "morning";
  if (ctx.part === "lead") return [{ dawn: "dig", morning: "steep", afternoon: "groom", dusk: "groom", night: "stable" }[p]];
  return { dawn: ["groom"], morning: ["wash", "parade"], afternoon: ["parade", "parting"], dusk: ["wash", "best-horse"], night: ["plaits"] }[p];
}
// The n-th sequence (from 0) of that part of the day.
function saPlanOf(ctx, n = 0) {
  const list = saSceneOf(ctx);
  return ctx.phase === "dusk" && ctx.part !== "lead" ? list[Math.min(n, list.length - 1)] : list[n % list.length];
}
// What the weather does to everybody.
function saLooks(ctx) {
  const look = LOOKS.of(ctx), storm = ctx.family === "storm" || ctx.family === "exceptional", rain = ctx.family === "rain" || storm;
  const windy = windOf(ctx) >= 2 || /^windy/.test(ctx.condition || "");
  return {
    look, rain, storm, windy, snow: ctx.family === "snow", frost: ctx.band === "freezing",
    hot: (ctx.temperature || 0) >= 25, hood: rain, fog: ctx.family === "fog",
    horse: storm ? "storm" : rain ? "wet" : windy ? "wind" : "dry",
  };
}
// the walk of the road also shows the elder sister
const saWithSister = (ctx) => ctx.part === "day" && ["morning", "afternoon", "dusk"].includes(ctx.phase || "morning");
// The least card width each scene needs, the widest form first.
const SA_NEED = { stable: [200], dig: [200], steep: [200], groom: [200], wash: [360, 240, 170], parting: [200], "best-horse": [340, 240], plaits: [200], parade: [340] };

// The card with the least text and controls in the band above the scene (the
// higher one when two are alike).
const saEmptiest = (cards, w) => cards.reduce((best, c) => (!best || blankCost(c, { w, up: 66 }) < blankCost(best, { w, up: 66 }) ? c : best), null);
// A card for a scene: → { c, need } or null.
function saCard(run, scene) {
  const cards = DECOR.forPass(run.owner);
  for (const need of SA_NEED[scene]) {
    const c = saEmptiest(cards.filter((c) => c.width >= need && c.room >= 74 && c.top < innerHeight * 0.8), need) || pickCard(cards, need, { room: 74 });
    if (c) return { c, need };
  }
  return null;
}
// The widest row of cards, as one stretch to walk (the road of the parade).
function saRow(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 64 && c.top < innerHeight - 8);
  let best = null;
  for (const c of cards) {
    const row = cards.filter((o) => Math.abs(o.top - c.top) < 9);
    const l = Math.min(...row.map((o) => o.l)), r = Math.max(...row.map((o) => o.r));
    const cost = row.reduce((sum, o) => sum + blankCost(o, { w: o.width, up: 62 }), 0);
    if (r - l >= SA_NEED.parade[0] && (!best || cost < best.cost)) best = { c, l, r, cost };
  }
  return best;
}

// The stage of a scene: actors on one card (or the screen's bottom edge).
function saStage(run, C, ctx, y) {
  const S = saArt(), W = saLooks(ctx);
  let alive = true;
  const T = {
    S, W, y,
    stop: () => { alive = false; },
    // an actor: hidden until shown; who: its snow strip
    add(name, key, o = {}) {
      const a = C.actor(S[key], name);
      a.el.style.opacity = "0";
      a.key = key;
      if (o.person) {
        const snow = S[`${key}Snow`];
        LOOKS.dress(run, a.el, { ...W.look, acc: W.snow ? "snow" : null }, { strips: snow ? { snow } : {}, glow: 80, sweat: false });
        a.strips = a.el.querySelectorAll("img.st");
      }
      return a;
    },
    async show(a, x, d = 1, frame = 0, ms = 500) {
      C.place(a, x, y, d);
      C.pose(a, frame, d);
      // in fog a horse comes out of it head first: a soft edge running back
      // to the tail (on the flipped layers, so the head leads either way).
      // Only its picture is revealed: a mask over its lantern glow would cut
      // the round light square, so the glow comes up as a whole
      if (W.fog && a.horse && a.el.style.opacity === "0") {
        const st = a.el.fr.style, glow = a.el.fl.querySelector(".glow");
        st.maskImage = "linear-gradient(90deg, transparent 33%, #000 67%)";
        st.maskSize = "300% 100%";
        st.maskRepeat = "no-repeat";
        st.maskPosition = "0% 0";
        a.el.style.opacity = "1";
        if (glow) C.move(glow, [{ opacity: 0 }, { opacity: 0.85 }], 2200).catch(() => {});
        return C.move(a.el.fr, [{ maskPosition: "0% 0" }, { maskPosition: "100% 0" }], 2200).then((ok) => { st.maskImage = ""; return ok; });
      }
      return C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
    },
    hide: (a, ms = 500) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms),
    hideAll: (ms = 600) => Promise.all(C.actors.filter((a) => a.el.style.opacity !== "0").map((a) => T.hide(a, ms))).then((r) => r.every(Boolean)),
    // walk to x1 in the four frames from `from`, then stand in `stand`
    async go(a, x1, speed, from, stand) {
      const x0 = a.x, d = Math.sign(x1 - x0) || a.d, ms = (Math.abs(x1 - x0) / speed) * 1000;
      if (ms > 30) {
        C.cycle(a, from, 4, Math.round(Math.min(900, 30000 / speed)), d);
        a.x = x1;
        a.pace = speed;
        const done = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms);
        a.pace = 0;
        if (!done) return false;
      }
      C.pose(a, stand, d);
      return true;
    },
    // something small that rises and fades: a note, steam
    up(key, x, yy, o = {}) {
      rise(run, run.stage, S[key], x, yy, { up: 14, ms: 1300, dx: 6, hold: 0.6, ...o });
    },
    // repeat fn every ms (plus a little) until the scene ends
    every(ms, fn, first = 0) {
      (async () => {
        if (first && !(await C.wait(first))) return;
        while (alive) {
          fn();
          if (!(await C.wait(ms + Math.random() * 250))) return;
        }
      })().catch(() => {});
    },
    // a breath at the mouth (or nostrils) of a while it is shown
    breathe(a, dx, dy, up = 5) {
      if (!W.frost) return;
      T.every(1500, () => {
        const p = actorAt(a.el);
        // walking, it would be walked into: it travels ahead at that pace
        if (p && shown(a.el)) T.up("breath", p.x + p.d * (dx + 5), p.top + dy + 14, { up, ms: 1100, dx: p.d * Math.min(60, 9 + (a.pace || 0) * 1.1) });
      }, 700);
    },
    // sweat in the heat
    heat(a, dx, dy) {
      if (!W.hot) return;
      T.every(2200, () => {
        const p = actorAt(a.el);
        if (p && shown(a.el)) sweat(run, p.x + p.d * dx, p.top + dy);
      }, 900);
    },
    person(name, key, o) {
      const a = T.add(name, key, { person: true, ...o });
      T.breathe(a, 8, 13);
      T.heat(a, 6, 10);
      return a;
    },
    horse(name, K, bare) {
      const a = T.add(name, `${K}_${W.horse}${bare ? "Bare" : ""}`);
      if (W.snow) {
        run.wear(a.el, S[`${K}_${W.horse}Snow`], null, null, "snow");
        a.strips = a.el.querySelectorAll("img.st");
      }
      if (W.look.glow) run.glow(a.el.fl, 110, a.w / 2, a.h / 2);
      a.horse = true;
      // just under the nostrils and level: higher, it drifts into the face of
      // whoever leads the horse
      T.breathe(a, K === "pony" ? 24 : 32, (K === "pony" ? 15 : 24) + (W.storm ? 12 : 0), 1);
      return a;
    },
    // hot: the tail swishes now and then
    swish(a, rest = SA_HFR.stand) {
      if (!W.hot) return;
      (async () => {
        while (alive && (await C.wait(1300))) {
          C.pose(a, SA_HFR.swish);
          if (!(await C.wait(350))) return;
          C.pose(a, rest);
        }
      })().catch(() => {});
    },
  };
  return T;
}
const SA_CART_X = 52; // the cart's centre behind the grey's
const saOwnerKey = (W, who = "owner") => who + (W.hood ? "Hood" : "");

// ---- the yard: the wash
async function saWash(T, C, c, need) {
  const { W, S } = T, full = need >= 360, yard = need >= 240;
  const L = yard ? c.l + 4 : Math.round((c.l + c.r) / 2) - 62;
  const gx = L + (yard ? 62 : 46);
  if (yard) {
    const wall = T.add("wall", W.snow ? "wallSnow" : "wall");
    await $(T.show(wall, L + wall.w / 2, 1, 0, 300));
  }
  let horse = null, owner = null, fence = null;
  if (full) {
    horse = T.horse("horse", "brown");
    owner = T.person("owner", saOwnerKey(W));
  }
  if (yard) {
    const i = c.r - L - 120 >= 184 ? 2 : c.r - L - 120 >= 100 ? 1 : 0;
    fence = T.add("fence", `fence${i}${W.snow || W.frost ? "Snow" : ""}`);
  }
  const key = W.rain ? "elderWet" : W.windy ? "elderWind" : "elder";
  const girl = T.person("girl", key);
  const bench = T.add("basin", "bench");
  const benchX = gx + 2 * (SA_BX + 17 / 2 - 16);
  await $(Promise.all([
    fence ? T.show(fence, L + 116 + fence.w / 2) : Promise.resolve(true),
    T.show(girl, gx, 1, SA_E.stand),
    T.show(bench, benchX, 1, 0),
  ]));
  // beat 2: the horse comes into view behind the fence
  let led = Promise.resolve(true);
  const stopX = L + 214;
  if (full) {
    led = (async () => {
      await $(Promise.all([T.show(horse, L + 154, 1, SA_HFR.stand), T.show(owner, L + 206, 1, SA_O.leadStand)]));
      await $(Promise.all([T.go(horse, stopX, 14, 0, SA_HFR.stand), T.go(owner, stopX + 52, 14, SA_O.lead, SA_O.leadStand)]));
      T.swish(horse);
      return true;
    })();
    led.catch(() => {});
  }
  if (W.frost) {
    T.every(520, () => T.up("steam", benchX - 8 + Math.random() * 10, T.y - 24, { up: 22 }));
    T.every(700, () => T.up("steam", benchX + 10, T.y - 30, { up: 18 }), 300);
  }
  const pose = async (f, ms) => { C.pose(girl, f); return C.wait(ms); };
  await $(pose(SA_E.stand, 900));
  C.pose(girl, SA_E.reach); C.pose(bench, 1);
  await $(C.wait(600));
  await $(pose(SA_E.lift, 650));
  for (let k = 0; k < 12; k++) {
    C.pose(girl, k % 2 ? SA_E.pour2 : SA_E.pour);
    if (k === 1) C.pose(bench, 3);
    await $(C.wait(420));
  }
  await $(pose(SA_E.lift, 500));
  C.pose(girl, SA_E.reach);
  await $(C.wait(500));
  C.pose(bench, 2); C.pose(girl, SA_E.stand);
  // beat 3: she wrings it, straightens and throws it back
  await $(C.wait(150));
  for (let k = 0; k < 6; k++) await $(pose(k % 2 ? SA_E.wring2 : SA_E.wring, 380));
  C.pose(girl, SA_E.throw);
  for (let i = 0; i < 9; i++) {
    // low and close to her hair: the eaves are above
    const a = Math.PI * (0.12 + 0.095 * i), from = { x: gx - 10, y: T.y - 38 };
    C.toss(S.drop, 0, from, { x: gx - 18 - Math.cos(a) * 22, y: T.y - 20 - Math.sin(a) * 22 }, 6, 950 + i * 50).catch(() => {});
  }
  await $(C.wait(1500));
  // beat 4: she looks to the road, holds the end out and wishes
  if (W.rain) {
    await $(T.go(girl, L + 122, 40, SA_E.walk, SA_E.stand));
    T.every(260, () => T.up("drop", girl.x - 8 + Math.random() * 14, T.y - 52, { up: -10, ms: 500, dx: 0 }));
    await $(pose(SA_E.laugh, 1400));
  } else await $(pose(SA_E.stand, 500));
  await $(led);
  // from the horse's tail to her own hair and back
  for (let k = 0; k < 4; k++) {
    C.pose(girl, k % 2 ? SA_E.holdDown : SA_E.hold);
    T.up("note", girl.x + 14 + (k % 2) * 6, T.y - 40, { up: 18, dx: 10 });
    await $(C.wait(1000));
  }
  // beat 5: she combs it with her fingers, or wraps it in a cloth
  if (W.frost || W.snow) {
    await $(pose(SA_E.wrap, 1500));
    await $(pose(SA_E.wrapped, 1800));
  } else {
    for (let k = 0; k < 5; k++) await $(pose(k % 2 ? SA_E.comb2 : SA_E.comb, 460));
    await $(pose(SA_E.stand, 500));
  }
  if (full) {
    const end = Math.min(c.r - 72, stopX + 90);
    await $(Promise.all([T.go(horse, end, 30, 0, SA_HFR.stand), T.go(owner, end + 52, 30, SA_O.lead, SA_O.leadStand)]));
  }
  await $(C.wait(500));
  return T.hideAll();
}

// ---- the parade along the widest row of cards
async function saParade(T, C, row) {
  const { W } = T, close = W.storm ? 16 : 0;
  const horse = T.horse("horse", "brown"), grey = T.horse("grey", "grey"), pony = T.horse("pony", "pony");
  const cart = T.add("cart", "cart");
  const o1 = T.person("owner", saOwnerKey(W)), o2 = T.person("owner2", saOwnerKey(W, "owner2"));
  // two groups, each coming on together at the row's end: the first owner
  // with the brown; then the second with the grey, the cart and the pony.
  // [actor, place behind the leading owner, group, walking frames, standing]
  const file = [
    [o1, 0, 0, SA_O.lead, SA_O.leadStand],
    [horse, -52, 0, 0, SA_HFR.stand],
    [o2, -124 + close, 1, SA_O.lead, SA_O.leadStand],
    [grey, -176 + close, 1, 0, SA_HFR.stand],
    [cart, -176 - SA_CART_X + close, 1, 0, 0],
    [pony, -176 - SA_CART_X - 46 + close, 1, 0, SA_HFR.stand],
  ];
  const back = -file[5][1];
  const end = Math.round(Math.max(row.l + 24 + back, row.r - 34));
  const speed = Math.max(44, (row.r - row.l) / 11);
  // where the leading owner's place is when each group comes on: the brown
  // and the pony then stand at the row's left end
  const start = [row.l + 90, row.l + 24 + back];
  const wait = [0, Math.max(0, (start[1] + file[2][1] - (start[0] - 52) + 70) / speed) * 1000];
  await $(Promise.all(file.map(async ([a, off, group, from, stand]) => {
    const x0 = start[group] + off, x1 = end + off;
    if (!(await C.wait(wait[group]))) return false;
    if (a === cart) {
      C.place(a, x0, T.y, 1); C.cycle(a, 0, 2, 260);
      a.x = Math.max(x0, x1);
      if (!(await Promise.all([C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500), C.move(a.el, [C.at(a, x0, T.y), C.at(a, a.x, T.y)], ((a.x - x0) / speed) * 1000)])).every(Boolean)) return false;
      C.pose(a, 0);
      return true;
    }
    const fadeIn = T.show(a, x0, 1, stand, 500);
    const walked = x1 > x0 ? T.go(a, x1, speed, from, stand) : Promise.resolve(true);
    return (await Promise.all([fadeIn, walked])).every(Boolean);
  })));
  // the owners turn to their horses and stand them square
  C.pose(o1, SA_O.stand, -1); C.pose(o2, SA_O.stand, -1);
  T.swish(horse); T.swish(grey); T.swish(pony);
  await $(C.wait(2600));
  C.pose(horse, SA_HFR.shake);
  await $(C.wait(500));
  C.pose(horse, SA_HFR.stand);
  C.pose(pony, SA_HFR.stamp);
  await $(C.wait(600));
  C.pose(pony, SA_HFR.stand);
  await $(C.wait(1200));
  return T.hideAll(900);
}

// ---- the choosing
async function saBest(T, C, c, need) {
  const { W, S } = T, three = need >= 340, L = c.l + 2;
  const bx = L + (three ? 252 : 146), gx = bx - (W.storm ? 72 : 82), cx = gx - SA_CART_X, px0 = three ? cx - 40 : 0;
  const lx = bx + 40;
  if (W.storm) {
    const door = T.add("door", W.snow ? "stableOpenSnow" : "stableOpen");
    await $(T.show(door, three ? gx : bx - 40, 1, 0, 300));
  }
  const horses = [];
  const cart = three ? T.add("cart", "cart") : null;
  const pony = three ? T.horse("pony", "pony") : null;
  const grey = T.horse("grey", "grey"), horse = T.horse("horse", "brown");
  if (pony) horses.push([pony, px0]);
  horses.push([grey, gx], [horse, bx]);
  if (cart) horses.push([cart, cx]);
  await $(Promise.all(horses.map(([a, x]) => T.show(a, x, 1, a === cart ? 0 : SA_HFR.stand))));
  const owner = T.person("owner", saOwnerKey(W));
  await $(T.show(owner, L + 14, 1, SA_O.chin));
  T.swish(grey);
  await $(T.go(owner, gx, 40, SA_O.chinWalk, SA_O.chin));
  await $(C.wait(800));
  await $(T.go(owner, lx, 40, SA_O.chinWalk, SA_O.chin));
  C.pose(owner, SA_O.chin, -1);
  await $(C.wait(1200));
  C.pose(horse, SA_HFR.low);
  C.pose(owner, SA_O.pin, -1);
  await $(C.wait(900));
  const rose = C.wear(horse, S[`rose_${W.horse}`], "rosette");
  if (!rose) return false;
  await $(C.wait(900));
  C.pose(owner, SA_O.after, -1);
  await $(C.wait(700));
  C.pose(horse, SA_HFR.stand);
  if (pony) {
    C.pose(pony, SA_HFR.stamp);
    await $(C.wait(500));
    C.pose(pony, SA_HFR.stand);
    await $(C.wait(300));
    C.pose(pony, SA_HFR.stamp);
    await $(T.go(owner, px0 + 40, 90, SA_O.walk, SA_O.stand));
    C.pose(pony, SA_HFR.stand);
    for (let k = 0; k < 6; k++) { C.pose(owner, k % 2 ? SA_O.pat2 : SA_O.pat, -1); await $(C.wait(360)); }
  } else await $(C.wait(1800));
  await $(C.wait(700));
  return T.hideAll();
}

// ---- the grooming
async function saGroom(T, C, c) {
  const { W, S } = T, L = Math.round((c.l + c.r) / 2) - 100;
  const horse = T.horse("horse", "brown"), grey = T.horse("grey", "grey", true);
  const o1 = T.person("owner", saOwnerKey(W)), o2 = T.person("owner2", saOwnerKey(W, "owner2"));
  const bx = L + 52, gx = L + 130;
  await $(Promise.all([
    T.show(horse, bx, 1, SA_HFR.stand), T.show(grey, gx, 1, SA_HFR.low),
    T.show(o1, bx - 24, 1, SA_O.brush), T.show(o2, gx + 40, -1, SA_O.plait),
  ]));
  T.swish(horse);
  const brushing = (async () => {
    for (let k = 0; k < 30; k++) {
      C.pose(o1, [SA_O.brush, SA_O.brush2, SA_O.brush3][k % 3]);
      if (!(await C.wait(400))) return false;
    }
    return true;
  })();
  brushing.catch(() => {});
  for (let k = 0; k < 12; k++) { C.pose(o2, k % 2 ? SA_O.plait2 : SA_O.plait); await $(C.wait(450)); }
  C.pose(o2, SA_O.tassel);
  await $(C.wait(1200));
  C.wear(grey, S[`tassel_${W.horse}`], "tassel");
  await $(C.wait(800));
  C.pose(o2, SA_O.after);
  await $(C.wait(700));
  C.pose(grey, SA_HFR.shake);
  await $(C.wait(600));
  C.pose(grey, SA_HFR.stand);
  await $(brushing);
  await $(C.wait(600));
  return T.hideAll();
}

// ---- the digging, before sunrise
async function saDig(T, C, c) {
  const run = C.run;
  const { W } = T, mid = Math.round((c.l + c.r) / 2), gx = mid - 4;
  // the herb's leaves stand where her hand will take them
  const herb = T.add("herb", "herb"), girl = T.person("girl", W.rain || W.snow ? "diggerHood" : "digger");
  const hx = gx + 2 * (SA_TUFT[0] - 1 + 2.5 - 16);
  await $(T.show(herb, hx, 1, 0));
  await $(T.show(girl, c.l + 34, 1, SA_D.spadeWalk));
  await $(T.go(girl, gx, 42, SA_D.spadeWalk, SA_D.spadeUp));
  for (let k = 0; k < 8; k++) {
    C.pose(girl, k % 2 ? SA_D.spadeDown : SA_D.spadeUp);
    if (k % 2) puff(run, hx + 4, T.y - 4, { n: 4, spread: 14, colour: "#6a4524" });
    await $(C.wait(480));
  }
  C.pose(girl, SA_D.grab); C.pose(herb, 1);
  await $(C.wait(800));
  C.pose(girl, SA_D.lift);
  await $(C.wait(1800));
  for (let k = 0; k < 6; k++) {
    C.pose(girl, k % 2 ? SA_D.shake : SA_D.lift);
    if (k % 2) puff(run, gx + 16, T.y - 16, { n: 4, spread: 12, colour: "#6a4524" });
    await $(C.wait(300));
  }
  C.pose(girl, SA_D.tuck);
  await $(C.wait(1300));
  C.pose(girl, SA_D.sky);
  await $(C.wait(1800));
  await $(T.go(girl, c.r - 34, 80, SA_D.rootWalk, SA_D.stand));
  return T.hideAll();
}

// ---- the steeping
async function saSteeping(T, C, c) {
  const { W, S } = T, mid = Math.round((c.l + c.r) / 2);
  const wall = T.add("wall", W.snow ? "wallSnow" : "wall");
  const jug = T.add("jug", "steep");
  const jx = mid + 6, gx = jx - 22;
  await $(Promise.all([T.show(wall, jx - 20, 1, 0), T.show(jug, jx, 1, 0)]));
  const girl = T.person("girl", W.rain || W.snow ? "diggerHood" : "digger");
  await $(T.show(girl, c.l + 34, 1, SA_D.stand));
  await $(T.go(girl, gx, 40, SA_D.rootWalk, SA_D.stand));
  C.pose(girl, SA_D.take);
  await $(C.wait(1000));
  C.pose(girl, SA_D.over);
  await $(C.wait(900));
  C.pose(girl, SA_D.empty); C.pose(jug, 1);
  if (W.frost) T.every(600, () => T.up("steam", jx, T.y - 36, { up: 16 }));
  const young = T.person("young", W.rain || W.snow ? "youngHood" : "young");
  await $(T.show(young, Math.min(c.r - 30, jx + 74), -1, SA_Y.stand));
  await $(T.go(young, jx + 30, 40, SA_Y.walk, SA_Y.stand));
  C.pose(young, SA_Y.peek);
  await $(C.wait(1100));
  C.pose(young, SA_Y.recoil);
  await $(C.wait(1400));
  C.pose(young, SA_Y.stand);
  C.pose(girl, SA_D.cloth);
  await $(C.wait(800));
  C.pose(girl, SA_D.lay);
  C.pose(jug, 2);
  await $(C.wait(700));
  C.pose(girl, SA_D.empty);
  await $(C.wait(1300));
  return T.hideAll();
}

// ---- the parting
async function saPart(T, C, c) {
  const run = C.run;
  const { W } = T, mid = Math.round((c.l + c.r) / 2);
  if (W.rain || W.snow) {
    const wall = T.add("wall", W.snow ? "wallHighSnow" : "wallHigh");
    await $(T.show(wall, mid - 10, 1, 0, 300));
  }
  const two = T.add("parting", "parting");
  if (W.look.glow) { LOOKS.dress(run, two.el, W.look, { glow: 110, sweat: false }); }
  await $(T.show(two, mid, 1, 0));
  T.breathe(two, 9, 6); // the mother, beside her mouth
  T.breathe(two, 9, 34); // the girl
  for (const [f, ms] of [[0, 1600], [1, 1100], [2, 1100], [1, 700], [2, 900], [3, 1300], [4, 1600], [5, 1600], [6, 1500], [7, 1200], [8, 1600], [9, 2000]]) {
    C.pose(two, f);
    await $(C.wait(ms));
  }
  return T.hideAll();
}

// ---- the stable at night
async function saStableScene(T, C, c) {
  const run = C.run;
  const { W } = T, mid = Math.round((c.l + c.r) / 2);
  const stable = T.add("stable", W.snow ? "stableSnow" : "stable");
  const s = T.S.stable;
  if (W.look.glow) run.glow(stable.el.fl, 100, s.w / 2, s.h / 2);
  await $(T.show(stable, mid, 1, 0, 800));
  if (W.frost) T.every(1400, () => { T.up("breath", mid - 4, T.y - 28, { up: 8 }); T.up("breath", mid + 26, T.y - 28, { up: 8 }); });
  await $(C.wait(3000));
  for (let j = 0; j < 2; j++) {
    for (let k = 0; k < 6; k++) { C.pose(stable, k % 2); await $(C.wait(260)); }
    C.pose(stable, 0);
    await $(C.wait(2600));
  }
  return T.hideAll(900);
}

// ---- the sisters at the fence
async function saPlaits(T, C, c) {
  const run = C.run;
  const { W } = T, L = Math.round((c.l + c.r) / 2) - 100;
  const fence = T.add("fence", `fence1${W.snow || W.frost ? "Snow" : ""}`);
  const stable = T.add("stable", W.snow ? "stableSnow" : "stable");
  if (W.look.glow) run.glow(stable.el.fl, 90, stable.w / 2, stable.h / 2);
  const hood = W.rain || W.snow ? "Hood" : "";
  const a = T.person("girl", `sis_elder${hood}`), b = T.person("young", `sis_young${hood}`);
  await $(Promise.all([T.show(fence, L + 52, 1, 0), T.show(stable, L + 152, 1, 2), T.show(a, L + 30, 1, 0), T.show(b, L + 70, 1, 0)]));
  await $(C.wait(2800));
  for (const f of [1, 2, 3, 0]) { C.pose(a, f); C.pose(b, f); await $(C.wait(620)); }
  await $(C.wait(1000));
  C.pose(a, 1); C.pose(b, 1);
  await $(C.wait(800));
  for (let k = 0; k < 6; k++) { C.pose(stable, 2 + (k % 2)); await $(C.wait(260)); }
  C.pose(stable, 2);
  await $(C.wait(3000));
  return T.hideAll(900);
}

// ---- the walk along the bottom of the screen
async function saRoad(T, C, ctx) {
  const { W } = T, vw = innerWidth, sister = saWithSister(ctx);
  const horse = T.horse("horse", "brown"), owner = T.person("owner", saOwnerKey(W));
  const girl = sister ? T.person("girl", W.rain ? "elderWet" : W.windy ? "elderWind" : "elder") : null;
  const back = sister ? 62 : 0, speed = Math.max(40, (vw + 160) / 13);
  const x0 = -90, stop = sister ? Math.round(Math.min(vw - 100, vw / 2 + 20)) : null;
  const file = [[horse, 0, 0, SA_HFR.stand], [owner, 52, SA_O.lead, SA_O.leadStand]];
  if (girl) file.push([girl, -back, SA_E.walk, SA_E.stand]);
  const leg = async (to) => (await Promise.all(file.map(([a, off, from, stand]) => T.go(a, to + off, speed, from, stand)))).every(Boolean);
  await $(Promise.all(file.map(([a, off, , stand]) => T.show(a, x0 + off, 1, stand, 100))));
  if (sister) {
    await $(leg(stop));
    T.swish(horse);
    C.pose(girl, SA_E.lookOn);
    await $(C.wait(1500));
    C.pose(girl, SA_E.look);
    await $(C.wait(1500));
    for (let k = 0; k < 5; k++) { C.pose(girl, k % 2 ? SA_E.look : SA_E.measure); await $(C.wait(620)); }
    C.pose(girl, SA_E.stand);
  }
  return leg(vw + 90 + back);
}

const SA_SCENES = { wash: saWash, "best-horse": saBest, groom: saGroom, dig: saDig, steep: saSteeping, parting: saPart, stable: saStableScene, plaits: saPlaits };

async function saPlay(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "sfSantoaderDate");
  const mark = `n-${ctx.part}-${smallHours(ctx) ? "small" : ctx.phase}`, n = D.st[mark] || 0;
  const scene = saPlanOf(ctx, n);
  diaryMark(D, mark, n + 1);
  const row = scene === "parade" ? saRow(run) : null;
  const spot = scene === "parade" ? (row && { c: row.c }) : saCard(run, scene);
  const c = spot ? spot.c : null;
  const y = c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2;
  const leg = c ? [{ c, x0: c.l, x1: c.r, y }] : null;
  await castPass(run, { legs: leg }, async (C) => {
    const T = saStage(run, C, ctx, y);
    try {
      if (!c) await saRoad(T, C, ctx);
      else if (scene === "parade") await saParade(T, C, row);
      else if (scene === "steep" || scene === "parting" || scene === "stable") await SA_SCENES[scene](T, C, c, run);
      else await SA_SCENES[scene](T, C, c, spot.need);
    } finally { T.stop(); }
  });
}

defineSeason({
  id: "santoader-ro",
  name: "Sântoader",
  aka: ["Sâmbăta colivelor", "Sâmbăta Cailor", "Sân' Toader"],
  since: "0.3.7",
  date: DATE.orthodoxEaster(-43),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  cultures: ["romania"],
  region: "nationwide",
  art: SA_ART,
  selftest: { part: "day", weather: { condition: "sunny" }, actor: { name: "girl", select: '[data-sf-actor="girl"]' } },
  internals: { sceneOf: saSceneOf, planOf: saPlanOf, looksOf: saLooks, withSister: saWithSister, need: SA_NEED, sprites: saArt },
  play: saPlay,
});
