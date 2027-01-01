// iordanitul-ro: Iordănitul, Saint John's day, 7 January, in Oltenia and Muntenia (the day only: a band of four lads goes from gate to gate with a drum, lifts each Ion three times, sprinkles him with a sprig of basil from a small pail; at dusk a round dance in a yard)
//
// Lads in ordinary winter clothes, no robe, stole or tall hat; the water is a
// few drops from a basil sprig, the pail is never tipped, nobody drinks and no
// woman is lifted. The lifting is one picture of the whole group (so that the
// hands really hold), shown exactly where the walking lads stand. No
// umbrellas: hoods and turned-up collars (each Ion keeps his fur cap). Without a card wide enough the band
// crosses the bottom of the screen.

// ---- art: figures are 24 × 30, facing right, the ground row 29
const IO_PAL = {
  ...PAL,
  s: "#efba92", k: "#33231d", m: "#a5544a", h: "#453027", H: "#d8d5cd", // skin, eyes, mouth, hair, white hair
  B: "#3f5f93", b: "#2c446d", G: "#4f7d4a", g: "#375a34", R: "#9a4438", q: "#6e2f27", Y: "#6d7078", y: "#4d5058", // lads' coats
  I: "#7a5a3a", i: "#573f28", J: "#8f897a", j: "#6b665a", // Ions' coats
  P: "#6f4a72", p: "#503554", T: "#2f6f73", t: "#215054", // wife, girl
  A: "#b0453f", a: "#d9a441", E: "#c9603a", L: "#e9e2d0", l: "#bdb4a0", // scarves, shawl, linen
  C: "#31415a", c: "#6a3b35", D: "#37503a", d: "#4a4048", F: "#5b4331", f: "#3f2e22", // wool caps, fur cap
  K: "#3a3a44", z: "#26262d", x: "#a87a48", X: "#6d4a2a", v: "#86633c", // trousers, boots, wood
  M: "#aab4bd", N: "#6e7883", n: "#ffffff", w: "#b9c9da", // metal, snow and its edge
  U: "#8a9a72", u: "#62734f", r: "#c93a32", // basil and its red thread
  Z: "#e8b24c", Q: "#b9772b", V: "#f5d98a", // sweet bread
  W: "#f4efe2", S: "#d8cfbb", e: "#7fc4f0",
};
const IO_W = 24, IO_H = 30, IO_CX = 11;
const ioBox = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
const ioPut = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && px(g, x + i, y + j, ch)));
const ioThick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0 + 1, y0, x1 + 1, y1, ch); };
// an outline round one figure's rows, so that two that meet stay two
const ioRing = (rows) => rows.map((r, y) => [...r].map((ch, x) => {
  if (ch !== ".") return ch;
  const on = (j, i) => rows[j] && rows[j][i] && rows[j][i] !== "." && rows[j][i] !== "o";
  return on(y - 1, x) || on(y + 1, x) || on(y, x - 1) || on(y, x + 1) ? "o" : ".";
}).join(""));
// snow on shoulders only, never on a cap or a head: the top pixel of a column
// below the row `from` when it is a coat, on the overlay's grid
const IO_COATS = "BbGgRqYyIiJjPpTtSlLN";
const ioSnow = (frames, from, to) => frames.map((f) => {
  // the overlay keeps the frame's own size: it steps through the frames with it
  const g = grid(f[0].length, f.length);
  for (let x = 0; x < f[0].length; x++) {
    const y = f.findIndex((r) => r[x] !== "." && r[x] !== "o");
    if (y >= from && y < to && IO_COATS.includes(f[y][x])) px(g, x, y, "n");
  }
  return out(g);
});
// things
const IO_BASIL = [".U.u.U", "UuUUUu", ".UuUU.", "..uU..", "..rr..", "..u..."];
const IO_SHAKE = ["...UuUU.", "urUuUUUu", "..uUuUU.", "....U.u."];
// a slice of the sweet bread lying flat: dark crust, golden crumb, a swirl
const IO_SLICE = [".XXXXX.", "XZQQQZX", ".XXXXX."];
const IO_CAP = ["..FFFF..", ".FfFFfF.", "FFFfFFFF", "ffffffff"];
const IO_CAPG = [".FFFF.", "FfFFfF", "ffffff"]; // off the head
const IO_PAIL = [".NNNNN.", "N.....N", "N.....N", "MMMMMMM", "MnMMMMN", "MnMMMMN", ".MMMMN.", ".NNNNN."];
const IO_LOAF = [".QQQQQ.", "QZZZZZQ", "QZVZZZQ", "QZZQZZQ", "QZZQZZQ", "QZZQZZQ", "QZZQZZQ", "QQQQQQQ"];
// who wears what
const IO_WHO = {
  pail: { coat: "B", shade: "b", cap: "c", scarf: "a" },
  knock: { coat: "G", shade: "g", cap: "C", scarf: "E" },
  lad: { coat: "R", shade: "q", cap: "D", scarf: "L" },
  drum: { coat: "Y", shade: "y", cap: "d", scarf: "A" },
  ion1: { coat: "I", shade: "i", cap: "fur", scarf: "l", stout: 1, ion: true, legs: "N" },
  ion2: { coat: "N", shade: "y", cap: "fur", scarf: "q", ion: true, old: true, legs: "v" },
  wife: { coat: "P", shade: "p", scarf: "E", woman: true, kerchief: "W", hem: "r" },
  girl: { coat: "T", shade: "t", scarf: "t", woman: true, kerchief: "e", hem: "B", young: true },
};
const IO_MODES = ["coat", "open", "hood", "shirt"];
// the sleeve and coat colours for a mode: in the heat, a shirt in linen (Ion's
// in green, so that he and the lads under him stay two)
const ioCloth = (who, mode) => (mode === "shirt" && !who.woman ? (who.ion ? { coat: "U", shade: "u" } : { coat: "L", shade: "l" }) : { coat: who.coat, shade: who.shade });
// an arm from the shoulder to the hand, the elbow hanging a little; the hand 2 × 2
function ioArm(g, sh, hand, sleeve, shade, elbow) {
  const el = elbow || [Math.round((sh[0] + hand[0]) / 2), Math.round((sh[1] + hand[1]) / 2) + 2];
  line(g, sh[0], sh[1] + 1, el[0], el[1] + 1, shade);
  line(g, el[0], el[1] + 1, hand[0], hand[1] + 1, shade);
  ioThick(g, sh[0], sh[1], el[0], el[1], sleeve);
  ioThick(g, el[0], el[1], hand[0], hand[1], sleeve);
  ioBox(g, hand[0], hand[1], hand[0] + 1, hand[1] + 1, "s");
}
// the head at (cx, cy = eye row)
function ioHead(g, who, cx, cy, o) {
  const rows = [[-2, 2], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-2, 2]];
  rows.forEach(([a, b], i) => hl(g, cx + a, cx + b, cy - 3 + i, "s"));
  const hair = who.old ? "H" : "h";
  ioBox(g, cx - 3, cy - 2, cx - 2, cy + 1, hair); hl(g, cx - 2, cx + 2, cy - 3, hair);
  // shut eyes: two short soft-brown lines
  if (o.eyes === "shut") { hl(g, cx - 1, cx, cy, "X"); hl(g, cx + 2, cx + 3, cy, "X"); }
  else if (o.eyes === "up") { px(g, cx, cy - 1, "k"); px(g, cx + 2, cy - 1, "k"); }
  else { px(g, cx, cy, "k"); px(g, cx + 2, cy, "k"); }
  px(g, cx + 1, cy + 2, "m");
  if (o.laugh) { px(g, cx, cy + 2, "m"); px(g, cx + 1, cy + 3, "q"); }
  // the moustaches that tell the two Ions apart
  if (who.ion && !o.laugh) hl(g, cx, cx + 2, cy + 1, who.old ? "H" : "h");
  if (who.ion && who.old) { hl(g, cx - 1, cx + 2, cy + 3, "H"); hl(g, cx - 1, cx + 1, cy + 4, "H"); }
  if (who.woman) {
    // a light headscarf with a coloured hem, knotted under the chin
    const K = who.kerchief, E = who.hem;
    ioBox(g, cx - 3, cy - 4, cx + 2, cy - 3, K); hl(g, cx - 2, cx + 1, cy - 5, K);
    hl(g, cx - 3, cx + 3, cy - 2, E); ioBox(g, cx - 3, cy - 1, cx - 2, cy + 2, K); line(g, cx - 4, cy - 2, cx - 4, cy + 1, E);
    if (who.young) {
      // the girl's: the whole face free, a small knot below the chin
      px(g, cx - 2, cy + 3, K); hl(g, cx - 1, cx + 1, cy + 4, K); px(g, cx - 1, cy + 5, K); px(g, cx + 1, cy + 5, K); px(g, cx, cy + 4, E);
    } else { hl(g, cx - 2, cx, cy + 3, K); ioBox(g, cx + 1, cy + 3, cx + 2, cy + 4, K); px(g, cx + 3, cy + 5, K); px(g, cx, cy + 5, K); px(g, cx + 2, cy + 4, E); }
  } else if (o.hood && !who.ion) {
    const c = who.coat;
    ioBox(g, cx - 3, cy - 5, cx + 2, cy - 2, c); hl(g, cx - 2, cx + 1, cy - 6, c);
    ioBox(g, cx - 5, cy - 3, cx - 3, cy + 4, c); px(g, cx + 3, cy - 2, c); hl(g, cx - 2, cx + 2, cy - 2, who.shade);
  } else if (o.bare) {
    hl(g, cx - 2, cx + 1, cy - 4, hair); hl(g, cx - 3, cx + 2, cy - 3, hair); hl(g, cx - 3, cx - 1, cy - 2, hair);
  } else if (who.cap === "fur") ioPut(g, IO_CAP, cx - 4, cy - 6);
  else {
    ioBox(g, cx - 3, cy - 4, cx + 3, cy - 3, who.cap); hl(g, cx - 2, cx + 2, cy - 5, who.cap); hl(g, cx - 1, cx + 1, cy - 6, who.cap);
    hl(g, cx - 3, cx + 3, cy - 2, who.cap);
  }
}
const IO_STEPS = [[[-4, 0], [4, 0]], [[-1, 1], [1, 0]], [[3, 0], [-4, 0]], [[1, 0], [-1, 1]]];
// legs from the hip row down to the ground; dy > 0: bent knees
function ioLegs(g, who, hip, legs) {
  const cx = IO_CX;
  const feet = typeof legs === "number" ? IO_STEPS[legs] : legs === "stamp" ? [[-2, 2], [2, 0]] : [[-2, 0], [2, 0]];
  if (who.woman) {
    for (let y = hip; y <= 26; y++) { const w = Math.floor((y - hip) / 4); hl(g, cx - 3 - w, cx + 3 + w, y, who.coat); px(g, cx - 1, y, who.shade); }
    for (const [dx, up] of feet) ioBox(g, cx + Math.round(dx / 2), 27 - up, cx + Math.round(dx / 2) + 2, 29 - up, "z");
    return;
  }
  const bent = hip > 22, near = who.legs || "K", off = who.legs || "z";
  feet.forEach(([dx, up], i) => {
    const x0 = cx - 2 + i * 2, knee = bent ? [x0 + 4, Math.min(27, hip + 2)] : null;
    if (knee) { ioThick(g, x0, hip, knee[0], knee[1], i ? near : off); ioThick(g, knee[0], knee[1], cx + dx, 27, i ? near : off); }
    else { ioThick(g, x0, hip, cx + dx, 27 - up, i ? near : off); px(g, x0 + 2, hip, i ? near : off); }
    hl(g, cx + dx, cx + dx + 3, 28 - up, "z"); hl(g, cx + dx, cx + dx + 3, 29 - up, "X");
  });
}
// The drum at the hip: a round skin, the red hoops; in rain a cloth tied over.
function ioDrum(g, x, y, mode) {
  const rows = ["..rrrr..", ".rLLLLr.", "rLLLLLLr", "rLLLLLlr", "rLLLLLlr", "rLLLLllr", ".rLllLr.", "..rrrr.."];
  ioPut(g, rows, x, y);
  // in rain a flat cloth lies on top: the rim and both hoops stay in sight
  if (mode === "hood") ioPut(g, ["TTTTTTTT", "tttttttt"], x, y - 2);
}
// One figure. o: legs, drop (rows the body sinks: a bend), hand, far (the
// other hand), elbow, head [dx, dy], eyes, laugh, bare, item (at the near
// hand), noArm, drum (the stick), stick (tucked), slot (a slice on the drum)
function ioFig(role, o = {}, mode = "coat", wind = 0, want) {
  const who = IO_WHO[role], g = grid(IO_W, IO_H), cx = IO_CX, drop = o.drop || 0, lean = drop ? 2 : 0;
  const { coat, shade } = ioCloth(who, mode);
  const sh = [cx - 1 + lean, 14 + drop], hip = 21 + Math.round(drop * 0.6);
  const hand = o.hand || [cx, 21 + drop];
  if (o.far) ioArm(g, [sh[0] + 1, sh[1]], o.far, shade, shade, o.farElbow);
  ioLegs(g, who, hip, o.legs);
  // the stout Ion is broad, the old one thin
  const wide = who.stout ? 5 : who.old ? 2 : 3;
  for (let y = 13 + drop; y <= hip; y++) {
    const x = cx + (drop ? Math.round(lean * (hip - y) / Math.max(1, hip - 13 - drop)) : 0), w = who.stout ? (y > 15 + drop ? 5 : 4) : wide;
    hl(g, x - w, x + wide, y, coat); px(g, x - w, y, shade);
    if (mode === "open" && !who.woman && y > 13 + drop) { px(g, x + 2, y, "L"); px(g, x + 1, y, shade); }
  }
  if (!who.woman) hl(g, cx - 3, cx + wide, hip, shade);
  else { hl(g, cx - 4 + lean, cx + 3 + lean, 14 + drop, who.scarf); hl(g, cx - 4 + lean, cx + 2 + lean, 15 + drop, who.scarf); hl(g, cx - 3 + lean, cx + lean, 16 + drop, who.scarf); }
  const hx = cx + lean + ((o.head && o.head[0]) || 0), hy = 8 + drop + ((o.head && o.head[1]) || 0);
  const low = !!(o.head && o.head[1] > 0); // a bowed head lies over the scarf
  const head = () => ioHead(g, who, hx, hy, { ...o, hood: mode === "hood" });
  if (!low) head();
  if (!who.woman) {
    hl(g, cx - 2 + lean, cx + 2 + lean, 12 + drop, who.scarf);
    if (mode === "hood") { ioBox(g, cx - 3 + lean, 11 + drop, cx - 2 + lean, 13 + drop, coat); px(g, cx + 3 + lean, 12 + drop, coat); }
    else if (wind) { const at = (x) => (wind === 2 ? 2 * cx - x : x) + lean; for (const [x, y] of [[-3, 12], [-4, 12], [-5, 12], [-5, 11], [-6, 11], [-7, 11], [-3, 13], [-4, 13], [-7, 12], [-8, 12]]) px(g, at(cx + x), y + drop, who.scarf); }
    else ioBox(g, cx + 2 + lean, 13 + drop, cx + 3 + lean, 16 + drop, who.scarf);
  } else if (wind) { const at = (x) => (wind === 2 ? 2 * cx - x : x); for (const [x, y] of [[-4, 5], [-5, 5], [-6, 4], [-7, 4], [-8, 5], [-5, 6], [-4, 6]]) px(g, at(cx + x), hy + y, who.kerchief); }
  if (low) head();
  if (role === "drum") {
    line(g, cx - 3, 13 + drop, cx + 5, 18 + drop, "X");
    ioDrum(g, cx + 2, 17 + drop, mode);
    if (o.slot) ioPut(g, IO_SLICE, cx + 2, 14 + drop - (mode === "hood" ? 1 : 0));
    if (o.tucked) line(g, cx - 6, 20, cx + 1, 15, "x");
  }
  if (o.pail && o.slice) {
    ioArm(g, [sh[0] + 1, sh[1]], [o.pail[0] + 2, o.pail[1] - 1], shade, shade);
    ioPut(g, IO_PAIL, o.pail[0], o.pail[1]);
    ioPut(g, IO_BASIL.slice(0, 4), o.pail[0] + 1, o.pail[1] - 1);
    ioPut(g, ["MMMMMMM"], o.pail[0], o.pail[1] + 3);
    ioArm(g, sh, o.slice, coat, shade, o.elbow);
    ioPut(g, IO_SLICE, o.slice[0] - 2, o.slice[1] - 3);
    return ioRing(out(g));
  }
  if (o.pail && o.shake) {
    // the pail hangs in the far hand while the near one shakes the basil
    ioArm(g, [sh[0] + 1, sh[1]], [o.pail[0] + 2, o.pail[1] - 1], shade, shade);
    ioPut(g, IO_PAIL, o.pail[0], o.pail[1]);
    ioArm(g, sh, o.shake, coat, shade, o.elbow);
    ioPut(g, IO_SHAKE, o.shake[0] + o.at, o.shake[1] - 2 + o.at - 1);
    return ioRing(out(g));
  }
  if (o.pail) {
    ioArm(g, [sh[0] + 1, sh[1]], [o.pail[0] + 6, o.pail[1] + 2], shade, shade);
    ioPut(g, IO_PAIL, o.pail[0], o.pail[1]);
    if (!o.empty) ioPut(g, IO_BASIL.slice(0, 4), o.pail[0] + 1, o.pail[1] - 1);
    ioPut(g, ["MMMMMMM"], o.pail[0], o.pail[1] + 3);
    ioArm(g, sh, [o.pail[0] - 1, o.pail[1] + 2], coat, shade);
    return ioRing(out(g));
  }
  if (!o.noArm) ioArm(g, sh, hand, coat, shade, o.elbow);
  if (o.farSlice) ioPut(g, IO_SLICE, o.far[0] - 2, o.far[1] - 3);
  const [x, y] = hand;
  if (o.item === "basil") ioPut(g, IO_BASIL, x - 1, y - 5);
  if (o.item === "shake") ioPut(g, IO_SHAKE, x + 1, y - 2);
  if (o.item === "shake2") ioPut(g, IO_SHAKE, x + 2, y - 1);
  if (o.item === "slice") ioPut(g, IO_SLICE, x - 2, y - 3);
  if (o.item === "cap") ioPut(g, IO_CAPG, x - 2, y - 1);
  if (o.item === "coins") { px(g, x, y - 1, "y"); px(g, x + 2, y - 1, "y"); px(g, x, y - 2, "a"); px(g, x + 2, y - 2, "a"); }
  if (o.item === "stick") { line(g, x + 1, y, x + 4, y + (o.stickUp ? -3 : 2), "x"); px(g, x + 4, y + (o.stickUp ? -4 : 2), "X"); px(g, x + 5, y + (o.stickUp ? -3 : 3), "X"); }
  if (o.item === "board") {
    // the board at both hands, the loaf on it, slices already cut lying beside
    const n = o.slices == null ? 3 : o.slices;
    hl(g, x - 6, x + 6, y - 1, "v"); hl(g, x - 5, x + 5, y, "X");
    ioPut(g, IO_LOAF, x - 5, y - 9);
    for (let k = 0; k < n; k++) ioPut(g, ["XXXXX", "XZQZX"], x + 1, y - 3 - k * 2);
    ioBox(g, x - 5, y, x - 4, y + 1, "s"); ioBox(g, x, y, x + 1, y + 1, "s");
  }
  return ioRing(out(g));
}
// the poses of a lad, by name: [name, what is drawn]
const IO_P = (() => {
  const C = IO_CX, walkHand = [[C - 4, 20], [C, 21], [C + 3, 20], [C, 21]];
  const list = [["stand", {}]];
  for (let k = 0; k < 4; k++) list.push([`w${k}`, { legs: k, hand: walkHand[k] }]);
  const item = (name, hand, it, more = {}) => {
    list.push([name, { hand, item: it, ...more }]);
    for (let k = 0; k < 4; k++) list.push([`${name}W${k}`, { hand, item: it, ...more, legs: k }]);
  };
  item("pail", [C, 18], null, { pail: [C + 2, 15] });
  item("basil", [C + 5, 17], "basil");
  item("slice", [C + 5, 17], "slice");
  item("cap", [C + 5, 17], "cap");
  list.push(
    ["bend", { drop: 6, hand: [C + 9, 26] }], ["bendPail", { drop: 5, pail: [C + 5, 21] }], ["bendCap", { drop: 6, hand: [C + 8, 26], item: "cap" }],
    ["bendBasil", { drop: 3, hand: [C + 8, 23], item: "shake" }],
    ["knock", { hand: [C + 9, 15] }], ["knock2", { hand: [C + 7, 16] }],
    ["reach", { hand: [C + 9, 17] }], ["give", { hand: [C + 9, 17], item: "slice" }], ["giveCap", { hand: [C + 9, 16], item: "cap" }],
    ["giveBasil", { hand: [C + 8, 18], item: "basil" }],
    ["shake", { hand: [C + 5, 2], elbow: [C + 6, 11], item: "shake" }], ["shake2", { hand: [C + 6, 3], elbow: [C + 6, 12], item: "shake2" }],
    ["coins", { hand: [C + 8, 18], item: "coins" }], ["palm", { hand: [C + 8, 18] }],
    ["eat", { hand: [C + 7, 13], elbow: [C + 3, 18], item: "slice" }],
    ["blow", { hand: [C + 7, 12], elbow: [C + 4, 18], far: [C + 8, 20], farSlice: true }],
    // clapping at chest height, apart and together
    ["clap", { hand: [C + 9, 15], elbow: [C + 4, 19], far: [C + 7, 20], farElbow: [C + 3, 21] }], ["clap2", { hand: [C + 8, 17], elbow: [C + 4, 20], far: [C + 8, 17], farElbow: [C + 4, 20] }],
    // bending for the pail with the slice kept in the other hand
    ["bendSlice", { drop: 5, pail: [C + 5, 21], slice: [C + 8, 20] }],
    ["stamp", { legs: "stamp", hand: [C + 5, 17], item: "slice" }],
    ["pailE", { hand: [C, 18], pail: [C + 2, 15], empty: true }],
    ["pailShake", { pail: [0, 19], shake: [C + 5, 2], elbow: [C + 6, 11], at: 1 }],
    ["pailShake2", { pail: [0, 19], shake: [C + 6, 3], elbow: [C + 6, 12], at: 2 }],
    ["pailSlice", { pail: [0, 19], slice: [C + 6, 18] }],
  );
  for (let k = 0; k < 4; k++) list.push([`pailSliceW${k}`, { pail: [0, 19], slice: [C + 6, 18], legs: k }]);
  for (let k = 0; k < 4; k++) list.push([`pailEW${k}`, { hand: [C, 18], pail: [C + 2, 15], empty: true, legs: k }]);
  return list;
})();
const IO_ION = (() => {
  const C = IO_CX;
  const list = [["stand", {}]];
  for (let k = 0; k < 4; k++) list.push([`w${k}`, { legs: k }]);
  list.push(
    // surprised and glad: open hands at the waist
    ["up", { laugh: true, hand: [C + 9, 19], elbow: [C + 4, 20], far: [C - 9, 19], farElbow: [C - 4, 20] }],
    ["bare", { bare: true }], ["bareShut", { bare: true, eyes: "shut", laugh: true, head: [1, 1] }],
    ["bareCap", { bare: true, hand: [C + 2, 20], item: "cap" }], ["bareCapShut", { bare: true, eyes: "shut", laugh: true, head: [1, 1], hand: [C + 3, 20], item: "cap" }],
    ["takeCap", { bare: true, hand: [C + 9, 16] }], ["haveCap", { bare: true, hand: [C + 9, 16], item: "cap" }],
    ["shakeCapA", { bare: true, hand: [C + 7, 17], item: "cap" }], ["shakeCapB", { bare: true, hand: [C + 7, 13], item: "cap" }],
    ["bow", { bare: true, eyes: "shut", laugh: true, head: [2, 2], hand: [C + 1, 21] }],
    ["lookUp", { eyes: "up", head: [-1, -1] }],
    ["shrug", { laugh: true, hand: [C + 8, 16], elbow: [C + 5, 19], far: [C - 8, 16], farElbow: [C - 5, 19] }],
    ["give", { hand: [C + 9, 18], item: "coins" }], ["reach", { hand: [C + 9, 17] }], ["slice", { hand: [C + 9, 17], item: "slice" }],
    ["reachShut", { laugh: true }],
  );
  return list;
})();
const IO_WIFE = (() => {
  const C = IO_CX, list = [["stand", {}]];
  for (let k = 0; k < 4; k++) list.push([`w${k}`, { legs: k }]);
  for (let n = 3; n >= 0; n--) {
    list.push([`board${n}`, { hand: [C + 8, 21], item: "board", slices: n }]);
    for (let k = 0; k < 4; k++) list.push([`board${n}W${k}`, { legs: k, hand: [C + 8, 21], item: "board", slices: n }]);
  }
  list.push(
    ["bow", { eyes: "shut", head: [3, 2] }], ["laugh", { eyes: "shut", laugh: true }],
  );
  return list;
})();
const ioPoses = (role) => (IO_WHO[role].ion ? IO_ION : IO_WHO[role].woman ? IO_WIFE : role === "drum" ? IO_DRUM : IO_P);
const IO_DRUM = (() => {
  const C = IO_CX, hand = [C - 1, 18];
  const up = { hand: [C + 3, 16], item: "stick", stickUp: true, elbow: [C - 2, 19] }, dn = { hand: [C + 1, 17], item: "stick", elbow: [C - 3, 19] };
  const list = [["stand", dn]];
  for (let k = 0; k < 4; k++) list.push([`w${k}`, { legs: k, ...(k % 2 ? dn : up) }]);
  list.push(["up", up], ["down", dn], ["slice", { slot: true, tucked: true, hand }]);
  for (let k = 0; k < 4; k++) list.push([`sliceW${k}`, { slot: true, tucked: true, hand, legs: k }]);
  list.push(["eat", { tucked: true, hand: [C + 7, 13], elbow: [C + 3, 18], item: "slice" }], ["reach", { hand: [C + 9, 17] }], ["blow", { tucked: true, slot: true, hand: [C + 7, 12], elbow: [C + 4, 18] }], ["stamp", { tucked: true, slot: true, hand, legs: "stamp" }]);
  return list;
})();

// ---- the lifting, one picture: 70 × 44, the ground row 43, Ion's place at
// column 32. Two lads carry him. Ion lies back in the arms, head at the left: his shoulders on one
// lad's forearms, his knees bent over the other's. Frames: [0] he stands and
// they take hold; then the height under him (0 low, 1 chest, 2 shoulder),
// with his cap, without, and arms wide.
const IO_LW = 70, IO_LH = 44, IO_LX = 32, IO_LL = 8, IO_LR = 55;
const IO_UNDER = [35, 32, 29]; // the row under his hips
const IO_LF = { grab: 0, low: 1, chest: 2, high: 3, lowBare: 4, chestBare: 5, highBare: 6, highWide: 7, chestWide: 8, feet: 9 };
const ioStamp = (g, rows, X, flip) => {
  const r = flip ? mirror(rows) : rows, x0 = X - (flip ? IO_W - 1 - IO_CX : IO_CX), y0 = IO_LH - IO_H;
  r.forEach((row, j) => [...row].forEach((ch, i) => ch !== "." && px(g, x0 + i, y0 + j, ch)));
};
// one part of him on its own grid, outlined, laid over what is there
const ioLayer = (g, draw) => {
  const l = grid(IO_LW, IO_LH);
  draw(l);
  ioRing(out(l)).forEach((row, y) => [...row].forEach((ch, x) => ch !== "." && px(g, x, y, ch)));
};
// his face as he lies back: the crown to the left, the face up and towards us
const IO_LAID = ["..HHH..", ".HHHss.", "HHHsssx", "HHssXXs", "HXXssms", ".sssmm.", "..sss.."];
function ioLaidHead(g, who, x, y, o) {
  const hair = who.old ? "H" : "h";
  const rows = IO_LAID.map((r) => [...r].map((ch) => (ch === "H" ? hair : ch === "x" ? "s" : ch)).join(""));
  if (!o.shut) { rows[3] = rows[3].replace("XX", "sk"); rows[4] = rows[4].replace("XX", "sk"); }
  ioPut(g, rows, x, y);
  if (who.old) { px(g, x + 3, y + 5, "H"); hl(g, x + 2, x + 4, y + 6, "H"); }
  if (o.bare) return;
  // the cap on the crown, at the far end
  ioPut(g, ["..FFF.", ".FfFF.", "FFFf..", "FfF...", "ff....", ".f...."], x - 1, y - 1);
}
function ioSupine(g, who, u, o, mode) {
  const { coat, shade } = ioCloth(who, mode), t = who.stout ? 6 : 5;
  const su = u - 3, ku = u - 4; // under the shoulders, under the knees
  // the far arm, bent, flung up behind him
  ioLayer(g, (l) => (o.wide ? ioArm(l, [27, su - t + 2], [22, su - t - 7], shade, shade, [29, su - t - 5]) : ioArm(l, [27, su - t + 2], [31, su - t - 5], shade, shade, [27, su - t - 3])));
  // the far leg, behind
  ioLayer(g, (l) => { const far = who.old ? "X" : "y";
    for (let i = 0; i < 3; i++) { line(l, 37, u - 5 + i, 46, ku - 6 + i, far); line(l, 46 + i, ku - 6, 50 + i, ku + 1, far); } ioBox(l, 49, ku + 2, 53, ku + 4, "z"); });
  // the body: sagging from the shoulders to the hips, round at both ends
  ioLayer(g, (l) => {
    for (let x = 21; x <= 39; x++) {
      const k = Math.min(1, Math.max(0, (x - 23) / 12)), bottom = Math.round(su + (u - su) * k), top = bottom - t + (x > 35 ? 1 : 0);
      const end = x === 21 || x === 39 ? 2 : x === 22 || x === 38 ? 1 : 0;
      ioBox(l, x, top + end, x, bottom - end, coat);
      px(l, x, bottom - end, shade);
      if (mode === "open" && !end) px(l, x, top + 2, "L");
    }
    line(l, 34, u - 4, 34, u - 1, shade);
  });
  ioLayer(g, (l) => ioBox(l, 22, su - t + 1, 23, su - t + 4, who.scarf));
  // the near leg: the thigh up to the knee, the shin hanging over his arms
  ioLayer(g, (l) => {
    for (let i = 0; i < 4; i++) line(l, 36, u - 5 + i, 43, ku - 4 + i, who.legs);
    for (let i = 0; i < 3; i++) line(l, 43 + i, ku - 4, 46 + i, ku + 4, who.legs);
    ioBox(l, 46, ku + 5, 50, ku + 6, "z"); hl(l, 46, 50, ku + 7, "X");
  });
  // the head, a little back
  ioLayer(g, (l) => ioLaidHead(l, who, 15, su - t - 3, { bare: o.bare, shut: o.wide }));
  // the near arm, bent loosely: flung out and down, never over his face
  ioLayer(g, (l) => (o.wide ? ioArm(l, [29, su - t + 3], [36, su + 6], coat, shade, [31, su + 3]) : ioArm(l, [29, su - t + 2], [36, su - t - 2], coat, shade, [32, su - t - 2])));
}
function ioLiftFrame(ionRole, k, mode, wind) {
  const g = grid(IO_LW, IO_LH), who = IO_WHO[ionRole];
  const lad = (role, o, turned) => ioFig(role, { noArm: true, ...o }, mode, wind && turned ? 2 : wind);
  const arms = (role, x, shy, hand, elbow) => { const c = ioCloth(IO_WHO[role], mode); ioLayer(g, (l) => ioArm(l, [x, shy], hand, c.coat, c.shade, elbow)); };
  const Y = IO_LH - IO_H;
  if (k === IO_LF.grab || k === IO_LF.feet) {
    const ion = ioFig(ionRole, k === IO_LF.feet ? { bare: true, laugh: true } : { laugh: true }, mode, wind);
    ioStamp(g, ion, IO_LX);
    ioStamp(g, lad("pail", {}), 16);
    ioStamp(g, lad("lad", {}, true), 49, true);
    arms("pail", 16, Y + 15, [27, Y + 17], [22, Y + 20]);
    arms("lad", 48, Y + 15, [36, Y + 17], [42, Y + 20]);
    return out(g);
  }
  const bare = k >= 4, wide = k === IO_LF.highWide || k === IO_LF.chestWide;
  const h = wide ? (k === IO_LF.highWide ? 2 : 1) : (k - 1) % 3, u = IO_UNDER[h];
  // the lads stand upright and bend only their knees to take him
  const drop = [3, 1, 0][h], shy = Y + 15 + drop;
  ioSupine(g, who, u, { bare, wide }, mode);
  ioStamp(g, lad("pail", { drop }), IO_LL);
  ioStamp(g, lad("lad", { drop }, true), IO_LR, true);
  arms("pail", IO_LL + 1 + (drop ? 2 : 0), shy, [22, u - 3], [17, Math.max(u, shy + 3)]);
  arms("lad", IO_LR - 1 - (drop ? 2 : 0), shy, [41, u - 4], [48, Math.max(u - 1, shy + 3)]);
  return out(g);
}

// ---- the ring in the yard: six seen from the front, hand in hand
const IO_RING = ["pail", "knock", "ion2", "wife", "ion1", "lad"];
const IO_GAP = 13, IO_RW = IO_GAP * 5 + 20;
function ioFront(role, step, mode, wind) {
  const who = IO_WHO[role], g = grid(20, IO_H), cx = 9, { coat, shade } = ioCloth(who, mode);
  const feet = step === 0 ? [[0, 0], [0, 0]] : step === 1 ? [[-1, 1], [0, 0]] : [[0, 0], [1, 1]];
  if (who.woman) {
    for (let y = 21; y <= 26; y++) hl(g, cx - 3 - ((y - 21) >> 1), cx + 4 + ((y - 21) >> 1), y, who.coat);
    feet.forEach(([dx, up], i) => ioBox(g, cx - 2 + i * 4 + dx, 27 - up, cx - 1 + i * 4 + dx, 29 - up, "z"));
  } else feet.forEach(([dx, up], i) => { ioBox(g, cx - 2 + i * 4 + dx, 21, cx - 1 + i * 4 + dx, 27 - up, who.legs || "K"); ioBox(g, cx - 3 + i * 5 + dx, 28 - up, cx - 1 + i * 5 + dx, 29 - up, "z"); });
  const wl = who.stout ? 5 : who.old ? 2 : 3;
  ioBox(g, cx - wl, 13, cx + 1 + wl, 21, coat); hl(g, cx - wl, cx + 1 + wl, 21, shade);
  if (mode === "open" && !who.woman) ioBox(g, cx, 13, cx + 1, 20, "L");
  ioBox(g, cx - 2, 6, cx + 3, 11, "s"); hl(g, cx - 1, cx + 2, 12, "s");
  px(g, cx - 1, 8, "k"); px(g, cx + 2, 8, "k"); hl(g, cx, cx + 1, 10, "m");
  hl(g, cx - 2, cx + 3, 13, who.scarf);
  if (!who.woman) ioBox(g, cx, 14, cx + 1, 16, who.scarf); else hl(g, cx - 3, cx + 4, 14, who.scarf);
  const hair = who.old ? "H" : "h";
  if (who.ion) { hl(g, cx - 1, cx + 2, 10, hair); hl(g, cx, cx + 1, 11, "m"); if (who.old) ioBox(g, cx - 1, 11, cx + 2, 12, "H"); }
  if (who.woman) {
    ioBox(g, cx - 2, 4, cx + 3, 5, who.kerchief); hl(g, cx - 1, cx + 2, 3, who.kerchief); hl(g, cx - 3, cx + 4, 6, who.hem);
    ioBox(g, cx - 3, 7, cx - 3, 11, who.kerchief); ioBox(g, cx + 4, 7, cx + 4, 11, who.kerchief); hl(g, cx - 2, cx + 3, 12, who.kerchief); ioBox(g, cx, 12, cx + 1, 13, who.hem);
  } else if (mode === "hood" && !who.ion) {
    ioBox(g, cx - 3, 3, cx + 4, 5, coat); hl(g, cx - 2, cx + 3, 2, coat); ioBox(g, cx - 4, 5, cx - 3, 12, coat); ioBox(g, cx + 4, 5, cx + 5, 12, coat);
  } else if (who.cap === "fur") { ioPut(g, IO_CAP, cx - 3, 2); ioBox(g, cx - 3, 6, cx - 3, 9, hair); ioBox(g, cx + 4, 6, cx + 4, 9, hair); }
  else { ioBox(g, cx - 2, 4, cx + 3, 6, who.cap); hl(g, cx - 1, cx + 2, 3, who.cap); }
  return ioRing(out(g));
}
// frames: step 0, 1, 2 with all six, then without the first (he is at the gate)
function ioRingFrame(k, mode, wind) {
  const g = grid(IO_RW, IO_H), step = k % 3, first = k < 3 ? 0 : 1;
  const figs = [];
  for (let i = first; i < 6; i++) figs.push([i, ioFront(IO_RING[i], step, mode, wind)]);
  for (const [i, rows] of figs) ioPut(g, rows, i * IO_GAP, 0);
  // the arms: from each shoulder down to the hand held between two
  for (const [i] of figs) {
    const c = ioCloth(IO_WHO[IO_RING[i]], mode), x = i * IO_GAP + 9;
    for (const s of [-1, 1]) {
      const joined = i + s >= first && i + s < 6;
      const sx = x + (s > 0 ? 3 : -2), hx = joined ? x + (s > 0 ? 7 : -6) : x + (s > 0 ? 5 : -4), hy = joined ? 18 : 20;
      ioThick(g, sx, 14, hx - (s > 0 ? 1 : 0), hy, c.coat);
      ioBox(g, hx, hy, hx + (joined ? 0 : 1), hy + 1, "s");
    }
    // both Ions: one small water drop left on the cap's edge, well above the eyes
    if (IO_WHO[IO_RING[i]].ion) px(g, x + 4, 5, "e");
  }
  return out(g);
}

// ---- the things
// the gate: a low gate of pickets between two posts, a piece of fence on both
// sides and a lantern on the right post; all see-through, so that the words
// behind stay readable. Frames: 0 shut, 1 open, 2 a dog's nose under it, 3 its
// head out, 4 yawning; then 5–9 the same with a sprig of basil behind the
// latch. roof: the little roof over it, for rain.
function ioGate(k, snow, coats, roof) {
  const W = 44, H = 36, g = grid(W, H), state = k % 5, sprig = k >= 5;
  // pickets with clear air between them: no outline round them
  const picket = (x, top) => { line(g, x, top, x, 35, "x"); line(g, x + 1, top + 1, x + 1, 35, "X"); };
  for (const x of [0, 4, 38, 42]) picket(x, 21);
  for (const y of [25, 31]) { hl(g, 0, 8, y, "X"); hl(g, 35, W - 1, y, "X"); }
  if (state === 1) {
    // the leaf swung in on the left: its pickets close together
    for (const x of [12, 14, 16]) picket(x, 19);
    hl(g, 12, 17, 22, "X"); hl(g, 12, 17, 30, "X");
  } else {
    for (const x of [13, 17, 21, 25, 29]) picket(x, x === 13 || x === 29 ? 20 : 18);
    hl(g, 12, 31, 22, "X"); hl(g, 12, 31, 30, "X"); hl(g, 27, 31, 24, "z");
  }
  // posts, the lantern and the roof, outlined
  const solid = grid(W, H);
  for (const x of [9, 32]) { ioBox(solid, x, roof ? 5 : 16, x + 2, 35, "v"); hl(solid, x - 1, x + 3, roof ? 5 : 15, "X"); }
  ioBox(solid, 31, 10, 35, 14, "z"); ioBox(solid, 32, 11, 34, 13, "V"); hl(solid, 32, 34, 9, "z");
  if (roof) for (let y = 0; y < 5; y++) hl(solid, 12 - y * 2, 31 + y * 2, y, y % 2 ? "X" : "v");
  const over = (l) => ioRing(out(l)).forEach((row, y) => [...row].forEach((ch, x) => ch !== "." && px(g, x, y, ch)));
  over(solid);
  if (state >= 2) {
    // the dog looks out under the gate: a nose first, then its head
    const dog = grid(W, H);
    if (state === 2) { ioBox(dog, 19, 33, 23, 35, "S"); hl(dog, 20, 22, 33, "k"); }
    else {
      hl(dog, 19, 23, 27, "F"); ioBox(dog, 18, 28, 24, 34, "F");
      ioBox(dog, 16, 28, 17, 32, "f"); ioBox(dog, 25, 28, 26, 32, "f"); px(dog, 17, 27, "f"); px(dog, 25, 27, "f");
      px(dog, 19, 30, "k"); px(dog, 23, 30, "k"); ioBox(dog, 19, 32, 23, 35, "S"); hl(dog, 20, 22, 32, "k");
      if (state === 4) { hl(dog, 18, 20, 30, "f"); hl(dog, 22, 24, 30, "f"); ioBox(dog, 19, 33, 23, 35, "z"); hl(dog, 20, 22, 35, "E"); }
    }
    over(dog);
  }
  if (sprig) ioPut(g, IO_BASIL, 24, 20);
  // in the heat two coats thrown over the fence, clear of the opening
  if (coats) for (const [x, c, d] of [[0, "B", "b"], [36, "R", "q"]]) { ioBox(g, x, 23, x + 7, 24, c); ioBox(g, x + 1, 25, x + 3, 31, c); ioBox(g, x + 5, 25, x + 6, 29, d); }
  if (snow) {
    for (const x of [8, 31]) if (!roof) hl(g, x, x + 4, 14, "n");
    for (const x of [0, 4, 38, 42]) px(g, x, 20, "n");
    if (roof) hl(g, 12, 31, 0, "n");
  }
  return out(g);
}
// the bench by the gate: the tray, the jug, four cups each on its own
function ioBench(snow) {
  const g = grid(26, 22);
  hl(g, 0, 25, 13, "x"); hl(g, 0, 25, 14, "X"); for (const x of [1, 2, 23, 24]) ioBox(g, x, 15, x, 21, "X");
  hl(g, 1, 24, 12, "M");
  ioPut(g, ["..cc..", "..tc..", ".tttt.", "tttttc", "ttttt.", ".ttt.."].map((r) => r.replace(/t/g, "E").replace(/c/g, "q")), 1, 6);
  for (const x of [8, 13, 18, 22]) ioPut(g, ["WW", "BB", "BB"], x, 9);
  if (snow) hl(g, 0, 25, 13, "n");
  return ioRing(out(g));
}
// the pail on the ground: 0 the basil in it, 1 without; 2, 3 the same with ice
function ioPailPic(k) {
  const g = grid(11, 14), basil = k % 2 === 0;
  ioPut(g, IO_PAIL, 2, 6);
  if (basil) { ioPut(g, IO_BASIL.slice(0, 5), 2, 4); ioPut(g, ["MMMMMMM"], 2, 9); ioPut(g, ["N.....N"], 2, 7); }
  if (k >= 2) { hl(g, 3, 7, 9, "n"); px(g, 4, 9, "w"); px(g, 6, 9, "w"); }
  return ioRing(out(g));
}
// the drops, the note, the breath, steam; the trodden patch; the dog walking
const IO_DROP = ["e.", "B."];
const IO_NOTE = ["..kkk", "..k.k", "..k..", "..k..", "kkk..", "kkk.."];
const IO_PUFF = [".nn..", "nnnnn", ".nnn."];
const IO_BIG = ["....nn.....", ".nn.nnnn...", "nnnnnnnn.nn", ".nnnnnnnnnn", "..nnnnnnnn.", "....nn.nn.."];
const IO_STEAM = [".nn..", "nnnn.", ".nnnn", "..nn."];
const IO_PATCH = [".wwww.wwwwwww.wwwwwwwww.wwwww.", "wwNwwwwwNNwwwwwwwNNwwwwwNwwww."];
function ioDog(k) {
  const g = grid(24, 16);
  ioBox(g, 5, 6, 16, 10, "x"); hl(g, 6, 15, 11, "S");
  ioBox(g, 14, 2, 19, 7, "x"); ioBox(g, 19, 5, 22, 7, "S"); px(g, 22, 5, "k"); px(g, 18, 4, "k"); ioBox(g, 14, 1, 15, 5, "X"); hl(g, 19, 21, 7, "m");
  line(g, 5, 6, 2, 3, "x"); line(g, 5, 7, 2, 4, "x");
  const f = [[[-2, 0], [2, 0], [-2, 0], [2, 0]], [[0, 1], [0, 0], [0, 0], [0, 1]], [[2, 0], [-2, 0], [2, 0], [-2, 0]], [[0, 0], [0, 1], [0, 1], [0, 0]]][k];
  [6, 8, 13, 15].forEach((x, i) => { const [dx, up] = f[i]; ioThick(g, x, 11, x + dx, 14 - up, i % 2 ? "x" : "X"); hl(g, x + dx, x + dx + 2, 15 - up, "X"); });
  return ioRing(out(g));
}

// A sheet: its frames made when first asked for. Every figure by weather
// (mode) and wind; each pair has its own lazy art, painted when first used.
const ioSheet = (make, o = {}) => { let f = null; return { get frames() { return f || (f = make()); }, ring: false, pal: IO_PAL, ...o }; };
const IO_ART = {}, IO_LOOKS = {};
for (const mode of IO_MODES) for (const wind of [0, 1]) {
  const key = `${mode}${wind}`, defs = {};
  for (const role of Object.keys(IO_WHO)) {
    // in wind every pose twice: facing right, then facing left
    const frames = () => (wind ? [1, 2] : [0]).flatMap((w) => ioPoses(role).map(([, o]) => ioFig(role, o, mode, w)));
    defs[role] = ioSheet(frames);
    defs[`${role}Snow`] = ioSheet(() => ioSnow(defs[role].frames, 12, 20));
  }
  for (const ion of ["ion1", "ion2"]) {
    defs[`lift2${ion}`] = ioSheet(() => Object.values(IO_LF).map((k) => ioLiftFrame(ion, k, mode, wind)));
    defs[`lift2${ion}Snow`] = ioSheet(() => ioSnow(defs[`lift2${ion}`].frames, 27, IO_LH - 10));
  }
  defs.ring = ioSheet(() => [0, 1, 2, 3, 4, 5].map((k) => ioRingFrame(k, mode, wind)));
  defs.ringSnow = ioSheet(() => ioSnow(defs.ring.frames, 12, 18));
  IO_LOOKS[key] = lazyArt(defs);
  for (const [k, d] of Object.entries(defs)) IO_ART[`${k}_${key}`] = d;
}
const IO_THINGS = {
  cap: ioSheet(() => [ioRing(padTo([...IO_CAPG, "......"], 6)), ioRing([".nnnn.", "FfnnfF", "ffffff", "......"])]),
  pail: ioSheet(() => [0, 1, 2, 3].map(ioPailPic)),
  drop: ioSheet(() => [IO_DROP]),
  note: ioSheet(() => [IO_NOTE], { ring: true, pal: { ...IO_PAL, o: "#ffffff" } }),
  breath: ioSheet(() => [IO_PUFF], { ring: true, pal: { ...IO_PAL, o: "#7d93ad", n: "#eef3fb" } }),
  cloud: ioSheet(() => [IO_BIG], { ring: true, pal: { ...IO_PAL, o: "#7d93ad", n: "#eef3fb" } }),
  steam: ioSheet(() => [IO_STEAM], { ring: true, pal: { ...IO_PAL, o: "#8aa0b8" } }),
  patch: ioSheet(() => [IO_PATCH]),
  dog: ioSheet(() => [0, 1, 2, 3].map(ioDog)),
};
for (const snow of [false, true]) {
  const s = snow ? "Snow" : "";
  const gates = (coats, roof) => ioSheet(() => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ioGate(k, snow, coats, roof)));
  IO_THINGS[`gate${s}`] = gates(false, false);
  IO_THINGS[`gate${s}Coats`] = gates(true, false);
  IO_THINGS[`gate${s}Roof`] = gates(false, true);
  IO_THINGS[`bench${s}`] = ioSheet(() => [ioBench(snow)]);
}
const ioThings = lazyArt(IO_THINGS);
Object.assign(IO_ART, IO_THINGS);

// ---- the story
function ioSceneOf(ctx) {
  if (smallHours(ctx)) return ["still"];
  return { dawn: ["gather"], morning: ["lift"], afternoon: ["lift", "girl", "thanks"], dusk: ["dance"], night: ["still"] }[ctx.phase || "morning"];
}
const ioPlanOf = (ctx, n = 0) => { const list = ioSceneOf(ctx); return list[n % list.length]; };
// the walk of the bottom edge: who is on it
const ioWalkOf = (ctx) => (smallHours(ctx) || ctx.phase === "night" ? "dog" : ctx.phase === "dawn" ? "cross" : "lift");
// what the weather does to everybody
function ioLooks(ctx) {
  const look = LOOKS.of(ctx), storm = ctx.family === "storm" || ctx.family === "exceptional", rain = ctx.family === "rain" || storm;
  const t = ctx.temperature == null ? 2 : ctx.temperature, hot = t >= 25;
  const windy = windOf(ctx) >= 2 || /^windy/.test(ctx.condition || "");
  const mode = rain ? "hood" : hot ? "shirt" : t >= 8 ? "open" : "coat";
  return { look, rain, storm, windy, hot, mode, snow: ctx.family === "snow", frost: ctx.band === "freezing", mild: t >= 8, fog: ctx.family === "fog", key: `${mode}${windy ? 1 : 0}` };
}
// Which Ion: the stout one in the morning, the old one from the afternoon.
const ioIonOf = (ctx) => (ctx.phase === "afternoon" ? "ion2" : "ion1");
// The height of the lift: the old one to the chest, and everybody in a storm,
// on a narrow card or under a low band.
const ioHighOf = (ctx, n, room) => ioIonOf(ctx) === "ion1" && !ioLooks(ctx).storm && n === 3 && room >= 88;
// The least card width of each scene; the lifting's full form from IO_FULL.
const IO_NEED = { still: 100, gather: 180, lift: 180, girl: 210, thanks: 180, dance: 180 };
const IO_FULL = { lift: 310, thanks: 240, dance: 250 };

function ioCard(run, w, not) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.el !== not && c.width >= w && c.room >= 74 && c.top < innerHeight - 20);
  let best = null, cost = 0;
  for (const c of cards) {
    const k = blankCost(c, { w, up: 70 }) + (c.top > innerHeight * 0.8 ? 1e6 : 0) + (c.room < 88 ? 5e5 : 0);
    if (!best || k < cost) { best = c; cost = k; }
  }
  return best;
}

// The stage of a scene: actors on one card, or on the screen's bottom edge.
function ioStage(run, C, ctx, y) {
  const W = ioLooks(ctx), S = IO_LOOKS[W.key](), X = ioThings();
  let alive = true, hushed = false;
  const people = []; // everybody drawn, so that no breath goes onto a neighbour
  const T = {
    S, X, W, y,
    stop: () => { alive = false; },
    // no more breath or steam: the picture is about to go
    hush: () => { hushed = true; },
    quiet: () => hushed,
    fast: W.storm ? LOOKS.HURRY : 1,
    add(name, sp, o = {}) {
      const a = C.actor(sp, name);
      a.el.style.opacity = "0";
      if (o.y != null) a.ground = o.y;
      return a;
    },
    // a person or a group: snow on it, the lantern's glow at night and in fog
    person(name, role, o = {}) {
      const a = T.add(name, S[role], o);
      a.role = role;
      a.names = (role in IO_WHO ? ioPoses(role).map((p) => p[0]) : null);
      LOOKS.dress(run, a.el, { ...W.look, acc: W.snow ? "snow" : null }, { strips: W.snow ? { snow: S[`${role}Snow`] } : {}, glow: 80, sweat: false });
      a.strips = a.el.querySelectorAll("img.st");
      people.push(a);
      if (role in IO_WHO && !o.quiet) T.breathe(a);
      return a;
    },
    frame: (a, f, d) => (typeof f === "number" ? f : a.names.indexOf(f) + (W.windy && d < 0 ? a.names.length : 0)),
    pose(a, f, d = a.d) { if (d !== a.d || /^bend/.test(a.now)) a.turned = performance.now(); a.now = f; C.pose(a, T.frame(a, f, d), d); },
    place(a, x, d, f) {
      C.place(a, x, a.ground != null ? a.ground : y, d);
      if (f != null) T.pose(a, f, d);
    },
    put(a, x, d = 1, f = 0) { T.place(a, x, d, f); a.el.style.opacity = "1"; },
    async show(a, x, d = 1, f = 0, ms = 500) {
      T.place(a, x, d, f);
      return C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
    },
    off: (a) => { a.el.style.opacity = "0"; },
    hideAll: (ms = 600) => Promise.all(C.actors.filter((a) => a.el.style.opacity !== "0").map((a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms))).then((r) => r.every(Boolean)),
    // walk to x1: the four steps of `walk` (a prefix: "", "pail", …), then `stand`
    async go(a, x1, speed, walk = "", stand = "stand") {
      const x0 = a.x, d = Math.sign(x1 - x0) || a.d, ms = (Math.abs(x1 - x0) / speed) * 1000;
      if (ms > 30) {
        const from = a.names ? T.frame(a, walk ? `${walk}W0` : "w0", d) : 0;
        C.cycle(a, from, 4, Math.round(Math.min(900, 26000 / speed)), d);
        a.x = x1;
        a.pace = speed;
        const done = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms);
        a.pace = 0;
        if (!done) return false;
      }
      T.pose(a, stand, d);
      return true;
    },
    // walk in from the card's end at x0, fading in on the way
    async come(a, x0, x1, speed, walk = "", stand = "stand", wait = 0) {
      if (wait && !(await C.wait(wait))) return false;
      T.place(a, x0, Math.sign(x1 - x0) || 1, walk ? `${walk}W0` : "w0");
      const r = await Promise.all([C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500), T.go(a, x1, speed, walk, stand)]);
      return r.every(Boolean);
    },
    // walk off to x1 and fade there
    async leave(a, x1, speed, walk = "", wait = 0) {
      if (wait && !(await C.wait(wait))) return false;
      const ms = (Math.abs(x1 - a.x) / speed) * 1000;
      const r = await Promise.all([T.go(a, x1, speed, walk, walk ? walk : "stand"), C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 450, "linear", Math.max(0, ms - 450))]);
      return r.every(Boolean);
    },
    rise(key, x, yy, o = {}) { rise(run, run.stage, X[key], x, yy, { up: 14, ms: 1300, dx: 6, hold: 0.6, ...o }); },
    every(ms, fn, first = 0) {
      (async () => {
        if (first && !(await C.wait(first))) return;
        while (alive) {
          fn();
          if (!(await C.wait(ms + Math.random() * 300))) return;
        }
      })().catch(() => {});
    },
    // a breath from the mouth into free air: none from one who walks or has
    // just turned, and none where somebody stands on that side
    breathe(a) {
      if (!W.frost) return;
      T.every(1700, () => {
        const p = actorAt(a.el);
        if (hushed || a.pace || /^bend/.test(a.now) || performance.now() - (a.turned || 0) < 600 || !p || !shown(a.el)) return;
        const near = people.some((b) => { const q = b !== a && shown(b.el) && actorAt(b.el); return q && (q.x - p.x) * p.d > 4 && Math.abs(q.x - p.x) < q.w / 2 + 30 && Math.abs(q.y - p.y) < 40; });
        if (!near) T.rise("breath", p.x + p.d * 15, p.top + 22, { up: 9, ms: 1000, dx: p.d * 5 });
      }, 500 + Math.random() * 900);
    },
    steam(x, yy) {
      if (W.frost) T.every(420, () => { if (!hushed) T.rise("steam", x - 3 + Math.random() * 5, yy, { up: 14 }); });
      else T.every(W.mild ? 2200 : 900, () => { if (!hushed) T.rise("steam", x, yy, { up: 8, op: W.mild ? 0.7 : 1 }); });
    },
    // the drummer's beat: the stick comes down, a note goes up
    async beat(d, note = true) {
      T.pose(d, "up");
      if (!(await C.wait(130))) return false;
      T.pose(d, "down");
      if (note && !hushed) T.rise("note", d.x + d.d * 20, y - 40, { up: 14, ms: 900 });
      return C.wait(170);
    },
    drum(d) {
      let on = true;
      (async () => { while (on && alive) { if (!(await T.beat(d, false))) return; if (!(await C.wait(300))) return; } })().catch(() => {});
      return () => { on = false; };
    },
    // a few small drops falling from the leaves onto the crown
    drops(x, from, to) {
      for (let k = 0; k < 3; k++) C.toss(X.drop, 0, { x: x + k * 5, y: from + (k % 2) * 2 }, { x: x + k * 5, y: to + (k % 2) * 2 }, 0, 520, { wait: k * 120 }).catch(() => {});
    },
  };
  return T;
}

// ---- the lifting
async function ioLiftScene(T, C, c, run, ctx) {
  // The third lad stands at the side. Under 350 px there is no room for him and
  // the drummer both: the drummer then takes the next card, and where there is
  // none he stays and the third lad is left out.
  const wide = c.width >= 350, other = wide ? null : ioCard(run, 60, c.el);
  const onCard = wide || (!other && c.width >= IO_FULL.lift);
  const { W, X } = T, full = wide || (c.width >= IO_FULL.lift && !!other), n = full ? 3 : 2, ion = ioIonOf(ctx), high = ioHighOf(ctx, n, c.room);
  const L = Math.round(Math.max(c.l, Math.min((c.l + c.r) / 2 - 190, c.r - (wide ? 350 : 312))));
  const tray = c.width >= 220, gc = L + (full ? 84 : tray ? 78 : 46), gx = gc + (full ? 128 : tray ? 100 : 88), y = T.y, speed = 58 * T.fast;
  const pailX = gx - (full || tray ? 88 : 76) - (W.windy ? 8 : 0);
  const knockX = gc - (tray ? 32 : 24);
  const gate = T.add("gate", X[`gate${W.snow ? "Snow" : ""}${W.rain ? "Roof" : W.hot ? "Coats" : ""}`]);
  const bench = T.add("bench", X[W.snow ? "benchSnow" : "bench"]);
  await $(Promise.all([T.show(gate, gc, 1, 0), tray ? T.show(bench, L + 22, 1, 0) : Promise.resolve(true)]));
  if (tray) T.steam(L + 2, y - 34);
  const P = T.person("pail-lad", "pail"), B = full ? T.person("knocker", "knock") : null, Lad = T.person("lad", "lad");
  const D = onCard || other ? T.person("drummer", "drum", onCard ? {} : { y: other.top }) : null;
  const end = c.r - 16;
  const dx = onCard ? Math.min(c.r - 14, gx + 124) : other ? other.r - 24 : 0;
  // 1: the band comes to the gate, the drum beating
  let drumming = null;
  const band = [T.come(P, end, pailX + 18, speed, "pail", "pail")];
  // the third lad's place is at the side, clear of the lift: he comes after the
  // one who stands nearer, so that nobody walks through anybody
  band.push(T.come(Lad, end, gx + (full ? 50 : 48), speed, "", "stand", (full ? 700 : 800) / T.fast));
  if (B) band.push(T.come(B, end, gx + 84, speed, "", "stand", 1400 / T.fast));
  if (D) band.push(onCard ? T.come(D, end, dx, speed, "", "stand", 2100 / T.fast) : T.come(D, other.r - 16, dx - 20, speed));
  if (D) { T.every(560, () => { if (!T.quiet() && (D.pace || D.beating)) T.rise("note", D.x - 18, D.ground != null ? D.ground - 40 : y - 40, { up: 14, ms: 900 }); }, 400); }
  await $(Promise.all(band).then((r) => r.every(Boolean)));
  if (D) T.pose(D, "down", -1);
  // the pail is set down at the side
  const pail = T.add("pail", X.pail);
  T.pose(P, "bendPail", -1);
  await $(C.wait(350));
  T.put(pail, pailX, 1, W.frost ? 2 : 0);
  T.pose(P, "bend", -1);
  await $(C.wait(450));
  // 2: a knock at the gate (the pail lad goes round to its far post)
  await $(T.go(P, knockX, speed * 1.4));
  T.pose(P, "stand", 1);
  for (let k = 0; k < 3; k++) { T.pose(P, "knock"); await $(C.wait(220)); T.pose(P, "knock2"); await $(C.wait(200)); }
  T.pose(P, "knock");
  C.pose(gate, 1);
  await $(C.wait(250));
  T.pose(P, "stand");
  // out of the gate, walking
  const Ion = T.person("ion", ion);
  T.place(Ion, gc + 4, 1, "w0");
  await $(Promise.all([C.move(Ion.el, [{ opacity: 0 }, { opacity: 1 }], 450), T.go(Ion, gc + 70, 40)]).then((r) => r.every(Boolean)));
  T.pose(Ion, "up");
  await $(C.wait(1500));
  T.pose(Ion, "stand");
  await $(T.go(Ion, gx, 46));
  // 3: they take hold of him
  await $(Promise.all([T.go(P, gx - 32, speed), T.go(Lad, gx + (full ? 50 : 46), speed)]));
  const lift = T.person("lifting", `lift2${ion}`, { quiet: true });
  const patch = W.snow ? T.add("patch", X.patch) : null;
  if (patch) T.show(patch, gx, 1, 0, 2500).catch(() => {});
  C.pose(gate, 0);
  T.put(lift, gx, 1, IO_LF.grab);
  for (const a of [P, Lad, Ion]) T.off(a);
  await $(C.wait(700));
  // 4: three lifts, a drum beat at each
  const quick = W.storm ? 0.6 : ion === "ion2" ? 1.5 : 1;
  const F = IO_LF, mouth = () => ({ x: gx - 26, y: y - (high ? 46 : 40) });
  const pose = async (f, ms) => { C.pose(lift, f); return C.wait(ms * quick); };
  const cap = T.add("cap", X.cap);
  // where his cap is in the picture, and where it comes down beside them
  const capX = gx - 30, capY = y - (high ? 50 : 44), landX = gx - 66;
  let flight = null, cheering = !!B;
  (async () => { for (let k = 0; cheering; k++) { T.pose(B, k % 2 ? "clap2" : "clap", -1); if (!(await C.wait(260))) return; } })().catch(() => {});
  for (let k = 0; k < 3; k++) {
    const top = k === 2 ? (high ? F.highWide : F.chestWide) : high ? F.high : F.chest;
    await $(pose(F.low, 260));
    if (high) await $(pose(F.chest, 220));
    C.pose(lift, top);
    // the cap hops off at the third, in one small arc to the ground
    if (k === 2) {
      C.place(cap, capX, capY, 1);
      cap.el.style.opacity = "1";
      cap.x = landX; cap.y = y;
      flight = C.move(cap.el, arcFrames({ x: capX, y: capY }, { x: landX, y }, 40, (ax, ay) => C.at(cap, ax, ay)), 750, "linear");
      flight.catch(() => {});
    }
    if (D) await $(T.beat(D));
    if (W.frost) T.rise("cloud", mouth().x, mouth().y - 14, { up: 16, ms: 1200, dx: -8 });
    await $(C.wait((k === 2 ? 900 : 650) * quick));
    if (k === 2) {
      await $(flight);
      C.place(cap, landX, y, 1);
      if (W.snow) C.pose(cap, 1);
    }
    if (high) await $(pose(k === 2 ? F.chestBare : F.chest, 220));
    await $(pose(k === 2 ? F.lowBare : F.low, 260));
  }
  // down onto his feet, and the band stands round him again
  await $(pose(F.feet, 500));
  T.put(P, gx - 32, 1, "stand");
  cheering = false;
  if (B) T.pose(B, "stand", -1);
  T.put(Lad, gx + (full ? 50 : 48), -1, "stand");
  T.put(Ion, gx, 1, "bare");
  T.off(lift);
  // 5: a roll of the drum; the cap is picked up and handed back
  const roll = D ? (async () => { for (let k = 0; k < 7; k++) if (!(await T.beat(D, k % 3 === 0))) return false; return true; })() : Promise.resolve(true);
  roll.catch(() => {});
  await $(T.go(P, landX + 18, speed * 0.8));
  T.pose(P, "bend", -1);
  await $(C.wait(450));
  T.pose(P, "bendCap", -1);
  T.off(cap);
  await $(C.wait(450));
  T.pose(P, "cap", -1);
  await $(C.wait(300));
  await $(T.go(P, gx - 34, speed * 0.7, "cap", "cap"));
  T.pose(P, "giveCap", 1);
  T.pose(Ion, "takeCap", -1);
  await $(C.wait(550));
  T.pose(Ion, "haveCap", -1);
  T.pose(P, "reach", 1);
  await $(C.wait(400));
  T.pose(P, "stand", 1);
  if (W.snow) for (let k = 0; k < 6; k++) { T.pose(Ion, k % 2 ? "shakeCapB" : "shakeCapA"); if (k % 2) puff(run, Ion.x - 16, y - 30, { n: 5, spread: 14, colour: "#dfeaf6" }); await $(C.wait(240)); }
  T.pose(Ion, "bareCap");
  await $(roll);
  if (D) T.pose(D, "down", -1);
  // 6: the basil, twice over his bare head
  await $(T.go(P, pailX + 18, speed));
  T.pose(P, "bend", -1);
  await $(C.wait(400));
  if (W.frost) {
    for (let k = 0; k < 2; k++) { T.pose(P, "bendBasil", -1); C.pose(pail, 3); await $(C.wait(300)); T.pose(P, "bend", -1); await $(C.wait(250)); }
  }
  C.pose(pail, W.frost ? 3 : 1);
  T.pose(P, "bendBasil", -1);
  await $(C.wait(400));
  T.pose(P, "basil", -1);
  await $(C.wait(300));
  await $(T.go(P, gx - 28, speed * 0.7, "basil", "basil"));
  T.pose(P, "basil", 1);
  const shake = async () => {
    T.pose(P, "shake", 1);
    await $(C.wait(320));
    for (let k = 0; k < 2; k++) {
      T.pose(P, "shake2");
      T.drops(gx - 7, y - 55, y - 47);
      await $(C.wait(520));
      T.pose(P, "shake");
      await $(C.wait(420));
    }
    return true;
  };
  T.pose(Ion, "bareCapShut", -1);
  await $(shake());
  if (W.hot) {
    T.pose(Ion, "bow");
    await $(C.wait(900));
    await $(shake());
  }
  T.pose(P, "basil", 1);
  await $(C.wait(300));
  T.pose(Ion, "stand", -1); // the cap back on
  await $(T.go(P, pailX + 18, speed * 0.8, "basil", "basil"));
  T.pose(P, "bendBasil", -1);
  await $(C.wait(400));
  C.pose(pail, W.frost ? 2 : 0);
  T.pose(P, "bend", -1);
  await $(C.wait(300));
  await $(T.go(P, gx - 34, speed));
  T.pose(P, "stand", 1);
  if (W.rain) {
    T.pose(Ion, "lookUp");
    await $(C.wait(900));
    T.pose(Ion, "stand", -1);
    await $(C.wait(600));
    T.pose(Ion, "shrug", -1);
    await $(C.wait(1100));
    T.pose(Ion, "stand");
  }
  // 7: the coins, from Ion's hand into the pail lad's free hand
  T.pose(P, "palm", 1);
  T.pose(Ion, "give", -1);
  await $(C.wait(900));
  T.pose(Ion, "reach", -1);
  T.pose(P, "coins", 1);
  await $(C.wait(1100));
  T.pose(Ion, "stand", -1);
  T.pose(P, "stand", 1);
  // the wife comes out with the sweet bread and holds it to each in turn, who
  // takes a slice off the board for himself; in rain she stays under the roof
  // and they all close up to her
  const takers = [P, Ion, Lad, B, D && onCard ? D : null].filter(Boolean);
  if (W.rain) {
    // to where the pail is taken up, so that nobody crosses Ion afterwards
    const by = P.x - (pailX + 18);
    await $(Promise.all(takers.map((a) => T.go(a, a.x - by, 40))).then((r) => r.every(Boolean)));
    for (const a of takers) T.pose(a, "stand", -1);
  }
  const wife = T.person("wife", "wife");
  C.pose(gate, 1);
  T.place(wife, gc, 1, "board3W0");
  await $(C.move(wife.el, [{ opacity: 0 }, { opacity: 1 }], 450));
  let left = 3;
  for (const a of takers.filter((t) => t !== Ion)) {
    await $(T.go(wife, a.x - 34, 44, `board${left}`, `board${left}`));
    T.pose(wife, `board${left}`, 1);
    T.pose(a, "reach", -1);
    await $(C.wait(600));
    left = Math.max(0, left - 1);
    T.pose(wife, `board${left}`);
    T.pose(a, "slice", -1);
    await $(C.wait(700));
  }
  // 8: she goes back in, Ion stays at his gate, and the band goes on
  await $(T.go(wife, gc + 4, 44, `board${left}`, `board${left}`));
  await $(T.leave(wife, gc - 10, 30, `board${left}`));
  C.pose(gate, 0);
  // the pail is taken up; P keeps his slice in the other hand
  await $(T.go(P, pailX + 18, speed, "slice", "slice"));
  T.pose(P, "slice", -1);
  await $(C.wait(150));
  T.off(pail);
  T.pose(P, "bendSlice", -1);
  await $(C.wait(350));
  T.pose(P, "pailSlice", 1);
  await $(C.wait(200));
  T.hush();
  await $(C.wait(700));
  // all walk on at one pace, and the whole picture goes with them
  const going = [Lad, B, D && onCard ? D : null].filter(Boolean).map((a) => T.go(a, a.x + 60, 34, "slice", "slice"));
  // in rain Ion stands just ahead of the pail lad: he waits with him
  if (!W.rain) going.push(T.go(P, P.x + 40, 24, "pailSlice", "pailSlice"));
  going.push(C.wait(500).then((ok) => ok && T.hideAll(1100)));
  return (await Promise.all(going)).every(Boolean);
}

// ---- the four meet before the round
async function ioGather(T, C, c) {
  const { X, W } = T, mid = Math.round((c.l + c.r) / 2), speed = 46 * T.fast;
  const L = mid - 74;
  const P = T.person("pail-lad", "pail"), B = T.person("knocker", "knock"), Lad = T.person("lad", "lad"), D = T.person("drummer", "drum");
  const end = c.r - 16, start = c.l + 16;
  await $(Promise.all([
    T.come(P, start, L + 30, speed, "pailE", "pailE"),
    T.come(B, end, L + 64, speed, "basil", "basil", 600),
    T.come(Lad, end, L + 98, speed, "", "stand", 1700),
    T.come(D, end, L + 134, speed, "", "stand", 2800),
  ]).then((r) => r.every(Boolean)));
  T.pose(B, "basil", -1); T.pose(P, "pailE", 1);
  await $(C.wait(900));
  T.pose(B, "giveBasil", -1);
  await $(C.wait(1300));
  T.pose(P, "pail", 1);
  T.pose(B, "reach", -1);
  await $(C.wait(900));
  T.pose(B, "stand", -1);
  await $(C.wait(300));
  T.pose(D, "down", -1);
  for (let k = 0; k < 2; k++) { await $(T.beat(D)); await $(C.wait(400)); }
  await $(C.wait(900));
  // they set off in file, the drum first
  const off = c.r - 14;
  await $(Promise.all([
    T.leave(D, off, speed, ""),
    T.leave(Lad, off, speed, "", 500),
    T.leave(B, off, speed, "", 1000),
    T.leave(P, off, speed, "pail", 1500),
  ]).then((r) => r.every(Boolean)));
  return T.hideAll();
}

// ---- the girl met on the road
async function ioGirl(T, C, c) {
  const { W } = T, mid = Math.round((c.l + c.r) / 2), speed = 46 * T.fast, y = T.y;
  const girl = T.person("girl", "girl"), P = T.person("pail-lad", "pail"), B = T.person("knocker", "knock"), Lad = T.person("lad", "lad"), D = c.width >= 300 ? T.person("drummer", "drum") : null;
  const start = c.l + 16, gx = Math.max(Math.min(c.r - 50, mid + 60), c.l + (D ? 160 : 130));
  // she walks the same way, ahead of them
  await $(T.come(girl, start, gx, 70 * T.fast));
  await $(Promise.all([
    T.come(P, start, gx - 34, speed, "pail", "pail"),
    T.come(B, start, gx - 68, speed, "", "stand", 800),
    T.come(Lad, start, gx - 100, speed, "", "stand", 1500),
    D ? T.come(D, start, gx - 132, speed, "", "stand", 2200) : Promise.resolve(true),
  ]).then((r) => r.every(Boolean)));
  T.pose(girl, "stand", -1);
  await $(C.wait(500));
  T.pose(girl, "bow", -1);
  await $(C.wait(700));
  T.pose(P, "pailShake", 1);
  await $(C.wait(350));
  T.pose(P, "pailShake2", 1);
  T.drops(gx - 13, y - 54, y - 46);
  await $(C.wait(900));
  T.pose(P, "pailShake", 1);
  await $(C.wait(500));
  T.pose(P, "pail", 1);
  T.pose(girl, "laugh", -1);
  await $(C.wait(1500));
  T.hush();
  await $(T.leave(girl, c.r - 14, speed));
  const off = c.r - 14;
  await $(Promise.all([
    T.leave(P, off, speed, "pail"),
    T.leave(B, off, speed, ""),
    T.leave(Lad, off, speed, ""),
    D ? T.leave(D, off, speed, "") : Promise.resolve(true),
  ]).then((r) => r.every(Boolean)));
  return T.hideAll();
}

// ---- the second gate: the band with its slices
async function ioThanks(T, C, c, run) {
  const { X, W } = T, full = c.width >= IO_FULL.thanks, y = T.y, speed = 50 * T.fast;
  const L = Math.round(Math.max(c.l, Math.min((c.l + c.r) / 2 - 130, c.r - 250)));
  const gate = T.add("gate", X[`gate${W.snow ? "Snow" : ""}${W.rain ? "Roof" : W.hot ? "Coats" : ""}`]);
  const bench = T.add("bench", X[W.snow ? "benchSnow" : "bench"]);
  await $(Promise.all([T.show(gate, L + 68, 1, 0), T.show(bench, L + 24, 1, 0)]));
  T.steam(L + 4, y - 34);
  const other = full ? null : ioCard(run, 60, c.el);
  const P = T.person("pail-lad", "pail"), B = T.person("knocker", "knock"), Lad = T.person("lad", "lad");
  const D = full || other ? T.person("drummer", "drum", full ? {} : { y: other.top }) : null;
  const end = c.r - 16;
  await $(Promise.all([
    T.come(P, end, L + 104, speed, "slice", "slice"),
    T.come(B, end, L + 140, speed, "slice", "slice", 700),
    T.come(Lad, end, L + 176, speed, "slice", "slice", 1400),
    D ? T.come(D, full ? end : other.r - 16, full ? L + 214 : other.r - 44, speed, "slice", "slice", full ? 2100 : 0) : Promise.resolve(true),
  ]).then((r) => r.every(Boolean)));
  T.pose(P, "slice", -1); T.pose(B, "slice", -1); T.pose(Lad, "slice", -1);
  if (D) T.pose(D, "slice", -1);
  await $(C.wait(700));
  for (let k = 0; k < 5; k++) {
    T.pose(P, k % 2 ? "slice" : "eat");
    T.pose(B, k % 2 ? "eat" : "slice");
    if (W.frost) {
      T.pose(Lad, k % 2 ? "blow" : "stamp");
      if (D) T.pose(D, k % 2 ? "stamp" : "blow");
    } else T.pose(Lad, k % 3 === 1 ? "eat" : "slice");
    await $(C.wait(800));
  }
  T.pose(P, "slice"); T.pose(B, "slice"); T.pose(Lad, "slice");
  if (D) T.pose(D, "slice");
  await $(C.wait(500));
  T.hush();
  await $(Promise.all([
    T.leave(Lad, end, speed, "slice"),
    T.leave(B, end, speed, "slice", 500),
    T.leave(P, end, speed, "slice", 1000),
    D && full ? T.leave(D, end, speed, "slice") : Promise.resolve(true),
  ]).then((r) => r.every(Boolean)));
  return T.hideAll();
}

// ---- the round dance in the yard
async function ioDance(T, C, c, run) {
  const { X, W } = T, full = c.width >= IO_FULL.dance, y = T.y, speed = 52 * T.fast;
  const L = Math.round(Math.max(c.l, Math.min((c.l + c.r) / 2 - 150, c.r - 270)));
  const gc = L + 44;
  // the ring's picture: its places, left to right
  const rc = gc + 104, slot = (i) => rc - IO_RW + (i * IO_GAP + 9) * 2 + 1;
  const gate = T.add("gate", X[`gate${W.snow ? "Snow" : ""}${W.rain ? "Roof" : W.hot ? "Coats" : ""}`]);
  const pail = T.add("pail", X.pail);
  await $(Promise.all([T.show(gate, gc, 1, 0), T.show(pail, gc + 34, 1, W.frost ? 2 : 0)]));
  const other = full ? null : ioCard(run, 60, c.el);
  const D = full || other ? T.person("drummer", "drum", full ? {} : { y: other.top }) : null;
  const end = c.r - 16;
  const people = [["knocker", "knock"], ["old-ion", "ion2"], ["wife", "wife"], ["ion", "ion1"], ["lad", "lad"]].map(([name, role]) => T.person(name, role));
  const P = T.person("pail-lad", "pail");
  const coming = people.map((a, i) => T.come(a, end, slot(i + 1), speed * 1.25, "", "stand", i * 520));
  if (D) coming.push(T.come(D, full ? end : other.r - 16, full ? Math.min(c.r - 20, slot(5) + 52) : other.r - 44, speed * 1.25, "", "stand", full ? 5 * 520 : 0));
  await $(Promise.all(coming).then((r) => r.every(Boolean)));
  if (D) T.pose(D, "down", -1);
  // the pail lad tucks a sprig behind the latch, then joins
  await $(T.come(P, c.l + 16, gc + 26, speed, "basil", "basil"));
  T.pose(P, "giveBasil", -1);
  await $(C.wait(700));
  C.pose(gate, 5);
  T.pose(P, "reach", -1);
  await $(C.wait(600));
  await $(T.go(P, slot(0), 36));
  const ring = T.person("ring", "ring", { quiet: true });
  T.put(ring, rc, 1, 0);
  for (const a of [P, ...people]) T.off(a);
  // only the two at the ends have free air beside them
  let going = true;
  if (W.frost) T.every(1500, () => { const p = going && actorAt(ring.el); if (p) for (const [i, d] of [[0, -1], [5, 1]]) T.rise("breath", p.x - IO_RW + (i * IO_GAP + 9) * 2 + d * 13, y - 40, { up: 9, ms: 900, dx: d * 5 }); }, 300);
  const stop = D ? T.drum(D) : () => {};
  const steps = W.storm ? 2 : 4, step = W.storm ? 5 : 7;
  let x = rc;
  const walk = async (d, n) => {
    for (let k = 0; k < n; k++) {
      C.pose(ring, k % 2 ? 2 : 1);
      const nx = x + d * step;
      await $(C.move(ring.el, [C.at(ring, x, y), C.at(ring, nx, y)], 430));
      ring.x = x = nx;
      C.pose(ring, 0);
      await $(C.wait(140));
    }
    return true;
  };
  await $(C.wait(700));
  for (let r = 0; r < 2; r++) {
    await $(walk(-1, steps));
    await $(walk(1, steps));
  }
  stop();
  going = false;
  T.hush();
  await $(C.wait(1500));
  return T.hideAll(900);
}

// ---- the gate in the night, and the dog
async function ioStill(T, C, c, run, ctx) {
  const { X, W } = T, mid = Math.round((c.l + c.r) / 2), base = smallHours(ctx) ? 0 : 5;
  const gate = T.add("gate", X[W.snow ? "gateSnow" : "gate"]);
  if (W.look.glow) run.glow(gate.el.fl, 90, gate.w / 2, gate.h - 14);
  await $(T.show(gate, mid, 1, base, 900));
  await $(C.wait(1800));
  for (const [f, ms] of [[2, 900], [3, 1700], [4, 1500], [3, 900], [2, 700], [0, 1500]]) {
    C.pose(gate, base + f);
    if (f === 3 && W.frost) T.rise("breath", mid + 12, T.y - 10, { up: 8 });
    await $(C.wait(ms));
  }
  return T.hideAll(900);
}

// ---- the walk along the bottom of the screen
async function ioRoad(T, C, ctx) {
  const { X, W } = T, vw = innerWidth, y = T.y, what = ioWalkOf(ctx);
  const speed = Math.max(46, (vw + 160) / 11) * T.fast, x0 = -20, x1 = vw + 20;
  if (what === "dog") {
    const dog = T.add("dog", X.dog);
    if (W.look.glow) LOOKS.dress(C.run, dog.el, W.look, { glow: 60, sweat: false });
    C.place(dog, -30, y, 1);
    dog.el.style.opacity = "1";
    C.cycle(dog, 0, 4, 420, 1);
    return C.move(dog.el, [C.at(dog, -30, y), C.at(dog, vw + 30, y)], ((vw + 60) / speed) * 1000);
  }
  const D = T.person("drummer", "drum"), P = T.person("pail-lad", "pail"), B = T.person("knocker", "knock"), Lad = T.person("lad", "lad");
  const pass = async (a, walk, wait) => {
    if (!(await C.wait(wait))) return false;
    a.el.style.opacity = "1";
    T.place(a, -30, 1, walk ? `${walk}W0` : "w0");
    return T.go(a, vw + 30, speed, walk, walk || "stand");
  };
  const gap = (34 / speed) * 1000;
  if (what === "cross") {
    return (await Promise.all([pass(D, "", 0), pass(P, "pail", gap), pass(B, "", gap * 2), pass(Lad, "", gap * 3)])).every(Boolean);
  }
  // nobody passes anybody: the band stops in file, the drum at its tail; Ion
  // and one lad come the other way and stop on the far side
  const ion = ioIonOf(ctx), gx = Math.round(vw / 2);
  await $(Promise.all([
    T.come(P, x0, gx - 34, speed, "basil", "basil"),
    C.wait(gap).then((ok) => ok && T.come(B, x0, gx - 80, speed, "pailE", "pailE")),
    C.wait(gap * 2).then((ok) => ok && T.come(D, x0, gx - 122, speed)),
  ]).then((r) => r.every(Boolean)));
  const Ion = T.person("ion", ion), end = Math.min(x1 - 24, vw - 14);
  await $(Promise.all([
    T.come(Ion, end, gx, speed),
    C.wait(gap * 1.2).then((ok) => ok && T.come(Lad, end, gx + 46, speed)),
  ]).then((r) => r.every(Boolean)));
  T.pose(Ion, "up", -1);
  T.pose(Lad, "stand", -1);
  await $(C.wait(900));
  const lift = T.person("lifting", `lift2${ion}`, { quiet: true });
  T.put(lift, gx, 1, IO_LF.grab);
  for (const a of [P, Lad, Ion]) T.off(a);
  await $(C.wait(500));
  C.pose(lift, IO_LF.low);
  await $(C.wait(300));
  C.pose(lift, IO_LF.chest);
  await $(T.beat(D, false));
  await $(C.wait(1500));
  C.pose(lift, IO_LF.low);
  await $(C.wait(300));
  C.pose(lift, IO_LF.grab);
  await $(C.wait(500));
  T.put(Ion, gx, 1, "bare");
  T.put(Lad, gx + 46, -1, "stand");
  T.put(P, gx - 34, 1, "basil");
  T.off(lift);
  T.pose(Ion, "bareShut", -1);
  await $(C.wait(300));
  T.pose(P, "shake", 1);
  await $(C.wait(350));
  for (let k = 0; k < 2; k++) {
    T.pose(P, "shake2");
    T.drops(gx - 11, y - 55, y - 47);
    await $(C.wait(550));
    T.pose(P, "shake");
    await $(C.wait(450));
  }
  T.pose(P, "basil");
  T.pose(Ion, "shrug", -1);
  await $(C.wait(1500));
  T.hush();
  await $(C.wait(800));
  return T.hideAll(900);
}

const IO_SCENES = { still: ioStill, gather: ioGather, lift: ioLiftScene, girl: ioGirl, thanks: ioThanks, dance: ioDance };

async function ioPlay(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "sfIordanitulDate");
  const mark = `n-${smallHours(ctx) ? "small" : ctx.phase}`, n = D.st[mark] || 0;
  const scene = ioPlanOf(ctx, n);
  diaryMark(D, mark, n + 1);
  const c = ioCard(run, IO_NEED[scene]);
  const y = c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2;
  const leg = c ? [{ c, x0: c.l, x1: c.r, y }] : null;
  await castPass(run, { legs: leg }, async (C) => {
    const T = ioStage(run, C, ctx, y);
    try {
      if (!c) await ioRoad(T, C, ctx);
      else await IO_SCENES[scene](T, C, c, run, ctx);
    } finally { T.stop(); }
  });
}

defineSeason({
  id: "iordanitul-ro",
  name: "Iordănitul",
  aka: ["Mersul cu Iordanul"],
  since: "0.3.7",
  date: DATE.fixed(1, 7),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  cultures: ["romania"],
  region: ["Oltenia", "Muntenia"],
  art: IO_ART,
  selftest: { part: "day", weather: { condition: "sunny" }, actor: { name: "pail-lad", select: '[data-sf-actor="pail-lad"]' } },
  internals: { sceneOf: ioSceneOf, planOf: ioPlanOf, walkOf: ioWalkOf, looksOf: ioLooks, ionOf: ioIonOf, highOf: ioHighOf, need: IO_NEED, full: IO_FULL, sprites: ioThings },
  play: ioPlay,
});
