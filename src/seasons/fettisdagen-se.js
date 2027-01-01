// fettisdagen-se: Fettisdagen (Shrove Tuesday, Sweden): a baker fills semlor in a lit bakery window and hands them out at the door, everybody gets cream on the nose, and an old woman eats hers in warm milk
//
// The bakery, the eaves and the looks up at them, and the cream on the nose are
// the show's own; the eaves show the day's weather as three old farm sayings
// read it (icicles, drops, a clear sky). No umbrellas: the eaves give shelter.
// Nothing is written on the bakery, and nobody eats more than one bun.

// ---- art
const FD_PAL = {
  ...PAL,
  1: "#e9cf92", 2: "#8e3b30", 3: "#66281f", 4: "#c4461f", 5: "#f8dc8c", 6: "#2b3f6e", 7: "#8657a8", 8: "#5f3a7c",
  9: "#8d5a3b", m: "#8a3b34", G: "#3f8f4a", c: "#d9d8cc", P: "#9fb0bd", i: "#e8f6ff", I: "#8fb9d8", j: "#4b7aa8",
  h: "#3b2a1e", C: "#8a5a34", D: "#633f22", q: "#a9743f", Q: "#6e4a26", M: "#f4efd9", R: "#cc3b34", z: "#1d2a4c", Y: "#f2c443", y: "#c99a2a",
  U: "#b9d6f2", // the milk in the old woman's plate
  W: "#eef4fa", Z: "#7f93ad", // a breath and its edge
};
const FW = 22, FH = 26; // a figure's grid, facing right; its feet on the last row

// Each frame: head offset [dx, dy], look ("up", "shut", "cross", "left"), front hand, back hand (null: hangs),
// the bun's foot (where a held bun stands), legs ("walk" + step, "sit").
const HOLD = [17, 18];
const POSE = [
  ...[0, 1, 2, 3].map((s) => ({ walk: s })),                                     // 0-3 walking, arms down
  ...[0, 1, 2, 3].map((s) => ({ walk: s, f: [15, 17], bun: HOLD })),             // 4-7 walking with a bun
  {},                                                                            // 8 standing
  { f: [15, 17], bun: HOLD },                                                    // 9 holding
  { f: [17, 17], bun: [18, 17] },                                                // 10 handing over / taking
  { head: [-1, 0], look: "up", f: [15, 17], bun: HOLD },                         // 11 looking up
  { f: [15, 17], bun: HOLD, shade: true },              // 12 looking up, the eyes shaded
  { f: [15, 17], bun: HOLD, b: [15, 9], lid: [17, 10] },                          // 13 the lid lifted and dipped
  { head: [1, 1], f: [16, 13], bun: [18, 13] },                                  // 14 the big bite
  { f: [15, 17], bun: HOLD, b: [8, 6], far: true },                              // 15 wiping the wrong side
  { f: [15, 7], point: true },                                                   // 16 pointing at the own nose
  { bun: [17, 21], b: [15, 21], f: [15, 10], roof: true },                        // 17 a hand over the bun like a roof
  { look: "shut" },                                                              // 18 content
  { f: [15, 17], bun: HOLD, b: [5, 11] },                                        // 19 holding the door, a bun in the other hand
  { head: [1, 0], f: [15, 17], bun: HOLD, b: [13, 9], lid: [16, 9] },            // 20 the lid at the mouth
  { f: [16, 19], bun: [18, 19] },                                                // 21 handing down to a child
  { look: "cross", f: [18, 17], bun: [20, 17] },                                 // 22 looking at the own nose
  { f: [12, 0], top: true, b: [14, 19], bun: [17, 19] },                                                     // 23 a hand flat on the own head
  { f: [17, 8], reach: true, head: [-1, 0], look: "up", b: [14, 19], bun: [17, 19] },                                     // 24 reaching up to compare
  ...[0, 1, 2, 3].map((s) => ({ walk: s, f: [15, 19], b: [13, 19], bun: [17, 20] })), // 25-28 carrying a plate
  { f: [15, 19], b: [13, 19], bun: [17, 20] },                                   // 29 standing with a plate
  { head: [1, 1], f: [17, 14], b: [15, 14], bun: [19, 14] },                     // 30 setting it down
  { sit: true, f: [15, 14], b: [13, 15] },                                       // 31 sitting
  { sit: true, head: [1, 1], look: "shut", f: [17, 8], spoon: "down", b: [13, 15] }, // 32 the spoon in the plate
  { sit: true, look: "shut", f: [16, 9], spoon: "up", b: [13, 15] },             // 33 the spoon at the mouth
  { sit: true, look: "left", f: [15, 14], b: [13, 15] },                         // 34 looking round behind
  { sit: true, f: [15, 14], b: [13, 15] },                                       // 35 looking ahead
  { sit: true, head: [1, 0], look: "shut", f: [16, 11], b: [14, 11], bun: [19, 12] }, // 36 drinking from the plate's edge
  { f: [15, 7], point: true, b: [5, 11] },                                         // 37 pointing, the door still held
];
const F = { walk: 0, carry: 4, stand: 8, hold: 9, give: 10, up: 11, shade: 12, lid: 13, bite: 14, wipe: 15, point: 16, roof: 17, content: 18, door: 19, taste: 20, down: 21, cross: 22, top: 23, reach: 24, plateWalk: 25, plate: 29, set: 30, sit: 31, spoon: 32, sip: 33, left: 34, right: 35, drink: 36, doorPoint: 37 };
const STEP = [[-2, 2], [0, 0], [2, -2], [0, 0]];

// The casts. s: skin, hair, coat and its shade, legs; kid: a child; short: rows shorter.
const WHO = {
  baker: { s: "9", hair: "h", coat: "j", arm: "j", legs: "h", baker: true },
  man: { s: "s", hair: "4", coat: "6", arm: "z", legs: "k", beard: true },
  mother: { s: "s", hair: "a", coat: "C", arm: "D", legs: "h", woman: true, short: 1 },
  girl: { s: "s", hair: "l", coat: "Y", arm: "y", legs: "Y", kid: true },
  old: { s: "s", hair: "n", coat: "7", arm: "8", legs: "h", old: true, woman: true, short: 2 },
};

function headOn(g, o, x, y, p) {
  const [P, H] = pen(g), s = o.s, up = p.look === "up";
  const skew = (r) => (up ? [-2, -1, -1, 0, 0][r] : 0);
  if (p.look === "cross") { // the face to the front, both eyes turned in to the nose
    H(x + 1, x + 6, y, o.hair); H(x, x + 7, y + 1, o.hair);
    for (let r = 2; r < 7; r++) H(x, x + 7, y + r, s);
    H(x + 1, x + 2, y + 1, "n"); H(x + 5, x + 6, y + 1, "n"); H(x + 1, x + 2, y + 2, "n"); H(x + 5, x + 6, y + 2, "n");
    P(x + 2, y + 2, "k"); P(x + 5, y + 2, "k"); H(x + 1, x + 2, y, "k"); H(x + 5, x + 6, y, "k");
    H(x + 3, x + 4, y + 6, "m");
    return;
  }
  const flip = p.look === "left";
  const X = (c) => (flip ? x + 7 - c : x + c);
  const at = (c, r, ch) => P(X(c) + (r >= 2 ? skew(r - 2) : 0), y + r, ch);
  const row = (a, b, r, ch) => { for (let c = a; c <= b; c++) at(c, r, ch); };
  row(2, 5, 0, o.hair); row(1, 6, 1, o.hair);
  for (let r = 2; r < 7; r++) { row(2, 6, r, s); at(1, r, o.hair); }
  row(3, 4, 7, s);
  if (p.look === "shut") { at(3, 3, "h"); at(4, 3, "h"); at(6, 3, "h"); } else { at(4, 3, "k"); at(6, 3, "k"); }
  at(7, 4, s); // the nose
  if (p.look === "shut") { at(4, 5, "m"); at(5, 6, "m"); at(6, 5, "m"); } else { at(5, 5, "m"); at(6, 5, "m"); }
  if (o.woman) for (let r = 2; r < 7; r++) at(0, r, o.hair);
  if (o.old) { row(0, 1, 1, o.hair); at(0, 0, o.hair); at(1, 0, o.hair); at(-1, 1, o.hair); at(0, 2, o.hair); }
  if (o.baker) { row(2, 5, 0, "G"); row(1, 6, 1, "G"); row(1, 3, 2, "G"); at(0, 2, "G"); at(0, 3, "G"); at(-1, 3, "G"); }
  if (o.beard) {
    row(2, 7, 6, "4"); row(1, 7, 7, "4"); row(2, 7, 8, "4"); row(3, 5, 9, "4"); at(3, 5, "4"); at(2, 5, "4");
    at(5, 6, "m"); at(6, 6, "m"); row(5, 7, 5, "4"); at(5, 5, s);
  }
}

// One frame of a figure. o: the cast entry with the weather's dress: rain (a rain coat with the hood up), hot (short sleeves), dress (indoors).
function figure(o, i) {
  const p = POSE[i], g = grid(FW, FH), [P, H, V] = pen(g);
  const [hx, hy] = p.head || [0, 0];
  const sit = !!p.sit, short = o.kid ? 9 : o.short || 0;
  const top = 1 + short, neck = top + 8, hip = o.kid ? 21 : sit ? 19 : 17;
  const coat = o.coat, sleeve = o.arm;
  // legs
  if (sit) {
    H(9, 15, hip, o.legs); H(9, 15, hip + 1, o.legs);
    for (let y = hip + 2; y < FH; y++) H(14, 15, y, o.legs);
    H(14, 17, FH - 1, "k");
  } else {
    const [a, b] = p.walk != null ? STEP[p.walk] : [0, 0];
    const n = FH - hip - 1;
    for (let k = 0; k < n; k++) {
      const t = n > 1 ? k / (n - 1) : 1, xa = Math.round(8 + a * t), xb = Math.round(11 + b * t);
      H(xa, xa + 1, hip + 1 + k, o.legs); H(xb, xb + 1, hip + 1 + k, o.legs);
      if (k === n - 1) { H(xa, xa + 2, hip + 1 + k, "k"); H(xb, xb + 2, hip + 1 + k, "k"); }
    }
  }
  // the back arm when it hangs, behind the body
  if (!p.b) { line(g, 7, neck + 2, 6, hip - 1, sleeve); if (o.hot) line(g, 6, neck + 5, 6, hip - 1, o.s); P(6, hip, o.s); }
  // the body
  for (let y = neck + 1; y <= hip; y++) H(8, 13, y, coat);
  H(9, 12, neck, coat);
  if (o.woman && !sit) { H(7, 14, hip, coat); H(7, 14, hip + 1, coat); }
  if (o.old && o.dress) { H(7, 14, hip, coat); if (!sit) { H(6, 15, hip + 2, coat); H(7, 14, hip + 1, coat); P(11, neck + 1, "n"); P(10, neck + 1, "n"); } }
  if (o.baker) { for (let y = neck + 2; y <= hip + 3; y++) H(10, 14, y, "n"); P(10, neck + 1, "n"); P(13, neck + 1, "n"); H(8, 13, neck + 4, "c"); }
  if (o.kid && !o.hot) { H(8, 13, neck + 1, "y"); V(11, neck + 1, hip, "y"); }
  // the head
  headOn(g, o, 7 + hx, top + hy, p);
  if (o.kid && !o.hot) { // the snowsuit's hood
    const x = 7 + hx, y = top + hy;
    H(x + 1, x + 6, y - 1, coat); H(x, x + 7, y, coat); H(x, x + 1, y + 1, coat);
    if (p.look !== "cross") for (let r = 1; r < 8; r++) { P(x, y + r, coat); P(x + 1, y + r, coat); }
    else { for (let r = 1; r < 8; r++) { P(x - 1, y + r, coat); P(x + 8, y + r, coat); } H(x, x + 7, y + 7, coat); }
    P(x + 3, y - 2, "n"); P(x + 4, y - 2, "n");
  } else if (o.rain) {
    const x = 7 + hx, y = top + hy;
    H(x + 1, x + 5, y - 1, coat); H(x, x + 6, y, coat); H(x, x + 7, y + 1, coat);
    for (let r = 2; r < 8; r++) { P(x, y + r, coat); P(x + 1, y + r, coat); }
    H(x + 1, x + 4, y + 8, coat);
    if (p.look === "cross") for (let r = 2; r < 8; r++) P(x + 8, y + r, coat);
  }
  // arms in front
  const arm = (sx, sy, [ex, ey], mx, my) => {
    if (mx == null) line(g, sx, sy, ex, ey, sleeve);
    else { line(g, sx, sy, mx, my, sleeve); line(g, mx, my, ex, ey, o.hot || o.baker ? o.s : sleeve); }
    P(ex, ey, o.s); P(ex + 1, ey, o.s);
  };
  const sy = neck + 2, lift = o.kid ? 6 : short;
  const Y = (y) => (sit ? y + (o.short || 0) - 1 : y + lift);
  const hand = (h) => [h[0] + (o.kid && h === p.f && !p.top && !p.reach && p.bun ? 3 : 0), o.kid ? (p.reach && h === p.f ? top - 1 : Math.min(FH - 4, Math.max(sy - 6, h[1] + 6))) : Y(h[1])];
  if (p.f) {
    const h = p.top ? [11 + hx, top - 1 + (o.kid && !o.hot ? -2 : 0)] : hand(p.f);
    if (p.top) { line(g, 13, sy, 16, sy - 3, sleeve); line(g, 16, sy - 3, 14, h[1], sleeve); H(10 + hx, 13 + hx, h[1], o.s); }
    else if (p.shade) { line(g, 11, sy, 17, sy, sleeve); line(g, 17, sy, 17, top + 3, sleeve); H(12, 18, top + 2, o.s); }
    else if (p.point) arm(11, sy, [15 + hx, top + 4], 16, sy + 2);
    else if (p.roof) { arm(11, sy, h, 14, sy + 1); H(h[0] - 1, h[0] + 4, h[1], o.s); H(h[0], h[0] + 4, h[1] + 1, o.s); }
    else arm(11, sy, h, 11, Math.min(h[1] + 1, sy + 3));
  }
  if (p.shade) arm(10, sy, [15, hand(p.bun)[1]], 11, sy + 4);
  else if (p.b) {
    const h = hand(p.b);
    if (p.far) { line(g, 8, sy, 5, sy + 1, sleeve); line(g, 5, sy + 1, 7 + hx, top + 5, sleeve); P(7 + hx, top + 4, o.s); P(8 + hx, top + 4, o.s); }
    else arm(8, sy, h, Math.round((8 + h[0]) / 2), Math.max(h[1], sy) + 2);
  }
  if (p.spoon) { const [ex, ey] = hand(p.f); if (p.spoon === "down") { line(g, ex + 1, ey, ex + 3, ey + 2, "P"); H(ex + 2, ex + 3, ey + 2, "P"); } else { line(g, ex, ey, ex - 1, ey - 2, "P"); P(ex - 2, ey - 2, "M"); P(ex - 2, ey - 3, "P"); } }
  return out(g);
}
const sheetOf = (o) => POSE.map((_, i) => figure(o, i));
// Where a held bun stands, in the figure's own px (null: nothing held in that frame).
function handAt(who, i, key = "bun") {
  const o = WHO[who], p = POSE[i], v = p[key];
  if (!v) return null;
  const y = o.kid ? Math.min(FH - 3, v[1] + 6) : p.sit ? v[1] + (o.short || 0) - 1 : v[1] + (o.short || 0);
  return [(v[0] + (o.kid && key === "bun" ? 3 : 1)) * 2 - (o.kid ? 0 : 0), (y + 1) * 2];
}
// Cream on the nose (the young man: on beard, nose and one eyebrow), per frame on the outlined grid.
const creamSheet = (who) => {
  const o = WHO[who], short = o.kid ? 9 : o.short || 0;
  return POSE.map((p) => {
    const g = grid(FW + 2, FH + 2), [, H] = pen(g), [hx, hy] = p.head || [0, 0];
    const x = 7 + hx + 1, y = 1 + short + hy + 1, up = p.look === "up" ? 1 : 0;
    const blob = (bx, by, w) => { H(bx, bx + w - 1, by, "n"); H(bx, bx + w - 1, by + 1, "n"); };
    if (p.look === "cross") blob(x + 3, y + 4, 2);
    else {
      blob(x + 7 - up, y + 3 - up, 2);
      if (o.beard) { blob(x + 3, y + 7, 2); H(x + 3 - up, x + 4 - up, y + 2 - up, "n"); }
    }
    return out(g);
  });
};
// Snow on the head and shoulders, per frame on the outlined grid.
const headSnow = (frames) => snowTop(frames, { rel: true, maxRow: 2, thick: 2 });
// A red scarf streaming to one side: side -1 behind the figure, 1 before it.
const scarfSheet = (who, side) => {
  const o = WHO[who], short = o.kid ? 9 : o.short || 0;
  return POSE.map(() => {
    const g = grid(FW + 2, FH + 2), [, H] = pen(g), y = 1 + short + 8 + 1;
    H(9, 13, y, "R");
    if (side < 0) { H(5, 8, y, "R"); H(2, 6, y + 1, "R"); H(1, 3, y, "R"); }
    else { H(14, 17, y + 1, "R"); H(17, 20, y, "R"); H(19, 22, y + 1, "R"); }
    return out(g);
  });
};

// The semla: a brown bun, a thick white ring of cream, a small wedge of a lid with white dust.
const SEMLA = [
  "...lll...",
  ".llnllnl.",
  "..bbbbb..",
  ".nnnnnnn.",
  "nnnnnnnnn",
  "cncncncnc",
  ".lllllll.",
  "..bbbbb..",
];
const OPEN = [".........", ".........", "...nnn...", ".nnnnnnn.", "nnnnnnnnn", "cncncncnc", ".lllllll.", "..bbbbb.."];
const HALF = [".........", ".........", ".........", ".nnn.....", "nnnnn....", "cncnc.nn.", ".llllllll", "..bbbbbb."];
// Hot: the cream leans and the lid slides with it.
const LEAN = [".........", ".....lll.", "...llnlln", "..nnnbbbb", ".nnnnnnnn", "cncncnnnn", ".lllllll.", "..bbbbb.."];
const PAPER = ["nnnnnnnnnnn"];
const PAPERW = ["........nnnn", "nnnnnnnnnnn."];
const onPaper = (bun, paper) => {
  const g = blank(12, 10);
  return stamp(stamp(g, paper, 0, paper.length > 1 ? 7 : 8), bun || [], 1, 0);
};
const BUNS = {};
for (const [k, rows] of [["whole", SEMLA], ["open", OPEN], ["half", HALF], ["lean", LEAN], ["paper", null]]) {
  BUNS[k] = [onPaper(rows, PAPER)];
  BUNS[`${k}W`] = [onPaper(rows, PAPERW)];
}
const LID = [["..lll..", "llnllnl", "bbbbbbb", ".nnnnn.", "..nnn.."]];
const DOLLOP = [["..lll..", "llnllnl", "bbbbbbb"]];
const SMALL = [".lnll.", "nnnnnn", "cncncn", "llllll", ".bbbb."];
// The old woman's deep plate, seen a little from above: a pool of milk inside
// the rim and the bun in it, smaller each time; the last frame empty.
const DEEP = [
  "....nnnnnnnnnnn....", "..nnUUUUUUUUUUUnn..", "nnUUUUUUUUUUUUUUUnn", "nUUUUUUUUUUUUUUUUUn",
  "cnnnUUUUUUUUUUUnnnc", ".cccnnnnnnnnnnnccc.", "...ccccccccccccc...", ".....PPPPPPPPP.....",
];
const plateFrame = (size) => {
  const g = grid(19, 12);
  const put = (rows, x, y) => stamp(g.map((r) => r.join("")), rows, x, y).forEach((r, i) => { g[i] = [...r]; });
  put(size < 4 ? DEEP : DEEP.map((r) => r.replaceAll("U", "c")), 0, 4);
  if (size === 0) put(["...lll...", ".llnllnl.", "..bbbbb..", ".nnnnnnn.", "nnnnnnnnn", "cncncncnc", ".lllllll.", "..bbbbb.."], 5, 1);
  else if (size === 1) put(["...nnn...", ".nnnnnnn.", "cncncncnc", ".lllllll.", "..bbbbb.."], 5, 4);
  else if (size === 2) put([".nn..", "llll.", ".bbb."], 7, 6);
  return out(g);
};
const PLATE = [0, 1, 2, 3, 4].map(plateFrame);
const TILTED = [["nn.........", "nnnn.......", ".nUUn......", "..nUUnn....", "...cnUUnn..", ".....ccnnnn", "........PPP"]];
// Snow heaped on the window sill, uneven; a breath, 10 by 6 px with its edge.
const heap = (w) => {
  const g = grid(w, 3), [P, H] = pen(g);
  H(0, w - 1, 2, "n");
  for (let x = 1; x < w - 4; x += 9) { H(x, x + 4, 1, "n"); H(x + 1, x + 2, 0, "n"); H(x + 6, x + 7, 1, "n"); }
  return out(g);
};
const BREATH = [[".ZZZ.", "ZWWWZ", ".ZZZ."]];

// The baker behind the lit window: w × 23, the counter at row 16; the bun she builds at bx.
const BAKE = { empty: 0, plain: 1, cut: 2, lidOff: 3, pipe: 4, ring: 5, lidUp: 6, lidOn: 7, turn: 8, turn2: 9, askew: 10, straight: 11, sugar: 12, sugar2: 13, done: 14, carry: 15, set: 16, slip: 17, turnF: 18 };
function bakeFrame(w, k) {
  const g = grid(w, 23), [P, H, V] = pen(g), bx = w - 14, cx = w > 30 ? 6 : 1;
  for (let y = 0; y < 23; y++) H(0, w - 1, y, "5");
  const head = () => {
    const x = cx + 1, y = 1;
    H(x + 2, x + 5, y, "G"); H(x + 1, x + 6, y + 1, "G"); H(x + 1, x + 3, y + 2, "G"); P(x, y + 2, "G"); P(x, y + 3, "G");
    for (let r = 2; r < 7; r++) H(x + 2 + (r === 2 ? 2 : 0), x + 6, y + r, "9");
    V(x + 1, y + 3, y + 6, "h"); H(x + 3, x + 4, y + 7, "9");
    P(x + 4, y + 3, "k"); P(x + 6, y + 3, "k"); P(x + 7, y + 4, "9"); H(x + 4, x + 6, y + 5, "m");
    for (let r = 9; r < 16; r++) H(cx + 1, cx + 9, r, "j");
    for (let r = 11; r < 16; r++) H(cx + 3, cx + 8, r, "n");
    V(cx + 3, 9, 10, "n"); V(cx + 8, 9, 10, "n");
    if (k >= BAKE.sugar2 && k !== BAKE.turnF) { P(x + 2, y, "n"); P(x + 4, y + 1, "n"); P(x + 5, y, "n"); }
  };
  const bun = (rows, x, y) => stamp(g.map((r) => r.join("")), rows, x, y).forEach((r, i) => { g[i] = [...r]; });
  const arm = (sx, sy, ex, ey) => { const mx = Math.round((sx + ex) / 2), my = Math.min(15, Math.max(sy, ey) + 2); line(g, sx, sy, mx, my, "j"); line(g, sx, sy + 1, mx, my + 1, "j"); line(g, sx + 1, sy, mx + 1, my, "j"); line(g, mx, my, ex, ey, "9"); line(g, mx, my + 1, ex, ey + 1, "9"); line(g, mx + 1, my, ex + 1, ey, "9"); H(ex, ex + 1, ey, "9"); H(ex, ex + 1, ey + 1, "9"); };
  if (k !== BAKE.empty) head();
  H(0, w - 1, 16, "q"); H(0, w - 1, 17, "Q");
  for (let y = 18; y < 23; y++) H(0, w - 1, y, "Q");
  if (k === BAKE.empty) return g.map((r) => r.join(""));
  const L = cx + 2, R = cx + 8, foot = 16 - 10;
  const uncut = ["...........", "...........", "...........", "...lllll...", "..lllllll..", ".lllllllll.", "lllllllllll", ".lllllllll.", ".lllllllll.", "..bbbbbbb.."];
  const lidCut = LID[0].slice(0, 3), lid = (x, y) => bun(lidCut, x, y);
  const base = ["...........", "...........", "...........", "...........", "...........", "...........", ".bbbbbbbbb.", ".lllllllll.", ".lllllllll.", "..bbbbbbb.."];
  const ring = ["...........", "...........", "...........", "..nnnnnnn..", ".nnnnnnnnn.", "nnnnnnnnnnn", "cncncncncnc", ".lllllllll.", ".lllllllll.", "..bbbbbbb.."];
  if (k === BAKE.plain) { bun(uncut, bx, foot); arm(L, 10, bx - 2, 13); arm(R, 10, R + 1, 13); }
  else if (k === BAKE.cut) { bun(uncut, bx, foot); H(bx - 1, bx + 7, foot + 5, "c"); H(bx - 1, bx + 6, foot + 6, "P"); arm(R, 10, bx - 3, foot + 4); H(bx - 3, bx - 2, foot + 5, "h"); arm(L, 10, L - 1, 13); }
  else if (k === BAKE.lidOff) { bun(base, bx, foot); lid(bx - 3, 3); arm(R, 10, bx - 2, 6); arm(L, 10, L - 1, 13); }
  else if (k === BAKE.pipe || k === BAKE.ring) {
    bun(k === BAKE.ring ? ring : base, bx, foot);
    if (k === BAKE.pipe) { bun(["..nnnn..", ".nnnnnn.", "nnnnnnnn"], bx + 1, foot + 4); }
    const ty = k === BAKE.ring ? 1 : 3;
    H(bx + 2, bx + 8, ty, "c"); H(bx + 3, bx + 7, ty + 1, "n"); H(bx + 4, bx + 6, ty + 2, "n"); P(bx + 5, ty + 3, "g"); if (k === BAKE.pipe) V(bx + 5, ty + 4, foot + 4, "n");
    arm(R, 10, bx + 1, ty + 1); lid(bx, 13);
  }
  else if (k === BAKE.lidUp) { bun(ring, bx, foot); lid(bx + 2, 3); arm(R, 10, bx, 4); arm(L, 10, L - 1, 13); }
  else if (k === BAKE.lidOn || k === BAKE.straight) { bun(ring, bx, foot); lid(bx + 2, foot + 1); if (k === BAKE.lidOn) arm(R, 10, bx, foot + 2); else { arm(R, 10, R + 1, 13); } arm(L, 10, L - 1, 13); }
  else if (k === BAKE.turn || k === BAKE.turn2 || k === BAKE.turnF) {
    // turned in her hands, the arms behind it: the lid's high end to the left, the front, the right
    const left = ["ll.....", "llll...", "lnllll.", "bbbbbbb"];
    arm(R, 10, bx - 2, foot + 8); arm(L, 10, bx + 11, foot + 8);
    bun(ring, bx, foot);
    bun(k === BAKE.turnF ? lidCut : k === BAKE.turn ? left : left.map((r) => [...r].reverse().join("")), bx + 2, foot + (k === BAKE.turnF ? 1 : 0));
    const spot = k === BAKE.turn ? 2 : k === BAKE.turn2 ? 7 : 5;
    H(bx + spot - 1, bx + spot, foot + 7, "b"); H(bx + spot - 1, bx + spot, foot + 8, "b");
    for (const x of [bx - 1, bx + 10]) { H(x, x + 1, foot + 6, "h"); H(x, x + 1, foot + 7, "9"); H(x, x + 1, foot + 8, "9"); H(x, x + 1, foot + 9, "h"); }
  }
  else if (k === BAKE.askew) { bun(ring, bx, foot); bun(["....lll", "..llnll", "llnllbb", "bbbbb.."], bx + 2, foot); arm(R, 10, bx, foot + 1); arm(L, 10, L - 1, 13); }
  else if (k === BAKE.sugar || k === BAKE.sugar2) {
    bun(ring, bx, foot); lid(bx + 2, foot + 1);
    const sx = bx + (k === BAKE.sugar ? 1 : 2);
    H(sx, sx + 8, 0, "Q"); H(sx, sx + 8, 1, "q"); for (let i = 0; i < 7; i++) { P(sx + 1 + i, 2, i % 2 ? "P" : "n"); if (i > 0 && i < 6) P(sx + 1 + i, 3, i % 2 ? "n" : "P"); } H(sx + 3, sx + 5, 4, "P");
    for (const [a, b] of k === BAKE.sugar ? [[2, 4], [5, 5], [7, 4], [4, 6]] : [[3, 5], [6, 4], [1, 6], [8, 6]]) P(sx + a, b, "n");
    arm(R, 10, sx - 2, 1);
    arm(L, 10, L - 1, 13);
  }
  else if (k === BAKE.done) { bun(ring, bx, foot); lid(bx + 2, foot + 1); P(bx + 4, foot + 1, "n"); P(bx + 7, foot + 2, "n"); arm(R, 10, R + 1, 13); arm(L, 10, L - 1, 13); }
  else {
    const y = k === BAKE.carry ? foot + 3 : 13;
    const slip = k === BAKE.slip ? 2 : 0;
    bun(ring, bx, y); lid(bx + 2, y + 1 + slip); P(bx + 4, y + 1 + slip, "n"); P(bx + 7, y + 2 + slip, "n");
    if (k === BAKE.carry) { arm(R, 10, bx - 2, y + 7); arm(L, 10, bx + 11, y + 7); }
    else { arm(R, 10, R + 1, 13); arm(L, 10, L - 1, 13); }
  }
  return g.map((r) => r.join(""));
}

// The bakery's front: a house a head taller than a grown-up, door at one end, the window beside the wall.
const BW = { wide: 112, narrow: 92 }, BH = 40, EAVE = 10;
const WIN = { wide: { x: 72, w: 36 }, narrow: { x: 64, w: 26 } };
function frontArt(narrow, snow) {
  const W = BW[narrow ? "narrow" : "wide"], g = grid(W, BH), [P, H, V] = pen(g), win = WIN[narrow ? "narrow" : "wide"];
  for (let y = 0; y < EAVE - 1; y++) H(Math.max(1, 9 - y), W - 1 - Math.max(1, 9 - y), y, y % 3 === 2 ? "3" : "2");
  H(0, W - 1, EAVE - 1, "q"); H(0, W - 1, EAVE, "Q");
  for (let y = EAVE + 1; y < BH; y++) H(2, W - 3, y, "1");
  V(2, EAVE + 1, BH - 1, "q"); V(W - 3, EAVE + 1, BH - 1, "q"); H(2, W - 3, BH - 1, "q");
  // door frame
  H(3, 22, 12, "n"); V(3, 12, BH - 1, "n"); V(22, 12, BH - 1, "n");
  // window frame and sill
  H(win.x - 2, win.x + win.w + 1, 12, "n"); V(win.x - 1, 13, 36, "n"); V(win.x + win.w, 13, 36, "n"); H(win.x - 2, win.x + win.w + 1, 36, "n"); H(win.x - 2, win.x + win.w + 1, 37, "c");
  for (let y = 13; y < 36; y++) H(win.x, win.x + win.w - 1, y, "5");
  if (snow) { H(9, W - 10, 0, "n"); H(8, W - 9, 1, "n"); H(1, W - 2, EAVE - 2, "n"); H(0, W - 1, EAVE - 1, "n"); H(win.x - 2, win.x + win.w + 1, 36, "n"); H(win.x - 1, win.x + win.w, 35, "n"); }
  return out(g);
}
// The door's opening, 18 × 27: shut, or open with the lit room and the leaf swung in.
const doorFrame = (open) => {
  const g = grid(18, 27), [P, H, V] = pen(g);
  if (!open) { for (let y = 0; y < 27; y++) H(0, 17, y, "q"); for (const x of [4, 9, 13]) V(x, 1, 26, "Q"); H(0, 17, 0, "Q"); for (let y = 4; y < 11; y++) H(5, 12, y, "5"); V(8, 4, 10, "Q"); P(15, 15, "y"); P(15, 16, "y"); }
  else { for (let y = 0; y < 27; y++) H(0, 17, y, "5"); for (let y = 0; y < 27; y++) H(0, 3, y, "q"); V(3, 0, 26, "Q"); P(2, 15, "y"); H(4, 17, 26, "Q"); }
  return g.map((r) => r.join(""));
};
const icicle = (n) => {
  const g = grid(3, n), [P, , V] = pen(g);
  V(1, 0, n - 1, "i"); V(0, 0, Math.max(0, Math.round(n * 0.6) - 1), "I"); V(2, 0, Math.max(0, Math.round(n * 0.3) - 1), "i");
  P(1, n - 1, "I");
  return out(g);
};
// Where the icicles hang (art px from the house's left) and their lengths; the longest over the girl's place.
const ICE = { wide: [[25, 4], [36, 3], [59, 11], [68, 7], [95, 5]], narrow: [[24, 4], [35, 3], [57, 11], [62, 6], [77, 5]] };
const DROP = [[".v.", ".u.", ".u."]];
const WET = [["..vvvvv..", "vvvvvvvvv"]];
// The table indoors: a chair, the table, a lamp. 40 × 24; the seat 6 rows up, the top 10 rows up.
const tableArt = () => {
  const g = grid(40, 24), [P, H, V] = pen(g);
  V(3, 8, 23, "Q"); V(4, 8, 23, "q"); H(3, 12, 17, "q"); H(3, 12, 18, "Q"); V(11, 19, 23, "Q"); H(4, 8, 9, "q");
  H(18, 38, 14, "n"); H(18, 38, 15, "c"); V(20, 16, 23, "q"); V(36, 16, 23, "q"); V(21, 16, 23, "Q"); V(35, 16, 23, "Q");
  V(34, 6, 13, "Q"); H(32, 36, 13, "Q"); H(32, 36, 1, "Y"); H(31, 37, 2, "Y"); H(30, 38, 3, "Y"); H(30, 38, 4, "y"); H(33, 35, 5, "n");
  return out(g);
};

const art = (frames, o) => ({ frames, pal: FD_PAL, ...o });
const bare = (frames) => art(frames, { ring: false });
// The dress of the weather: "" (dry), R (rain coat, hood up), H (hot), D (indoors, the old woman).
const DRESS = { "": {}, R: { rain: true }, H: { hot: true }, D: { dress: true } };
const SHEETS = {};
for (const who of Object.keys(WHO)) for (const [k, more] of Object.entries(DRESS)) {
  if (k === "D" && who !== "old") continue;
  SHEETS[who + k] = sheetOf({ ...WHO[who], ...more });
}
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [`${n}Snow`, bare(headSnow(f))])),
  ...Object.fromEntries(Object.keys(WHO).flatMap((w) => [[`${w}Cream`, bare(creamSheet(w))], [`${w}ScarfB`, bare(scarfSheet(w, -1))], [`${w}ScarfF`, bare(scarfSheet(w, 1))]])),
  ...Object.fromEntries(Object.entries(BUNS).map(([n, f]) => [`bun_${n}`, art(f)])),
  front: art([frontArt(false, false)]), frontSnow: art([frontArt(false, true)]), frontSmall: art([frontArt(true, false)]), frontSmallSnow: art([frontArt(true, true)]),
  sill: art([heap(WIN.wide.w)]), sillSmall: art([heap(WIN.narrow.w)]), breath: bare(BREATH),
  lid: art(LID), dollop: art(DOLLOP), small: art([SMALL]), plate: art(PLATE), plateHeld: art([PLATE[0]]), tilted: art(TILTED),
  bake: bare(Object.values(BAKE).map((k) => bakeFrame(36, k))), bakeSmall: bare(Object.values(BAKE).map((k) => bakeFrame(26, k))),
  door: bare([doorFrame(false), doorFrame(true)]),
  ...Object.fromEntries([3, 4, 5, 6, 7, 11].map((n) => [`ice${n}`, art([icicle(n)], { ring: false })])),
  drop: bare(DROP), wet: bare(WET), table: art([tableArt()]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const TURNS = [["bake"], ["bake"], ["bake", "buy"], ["buy"], ["buy", "milk"], ["milk"]]; // by cell: small hours … night
const START = [1, 2, 4, 6, 3, 2]; // buns in the window as each part begins
const CUSTOMERS = ["man", "mother", "old"];
const sceneOf = (ctx) => TURNS[cell(ctx)];
function planOf(ctx) {
  const f = ctx.family, t = Number.isFinite(ctx.temperature) ? ctx.temperature : ({ freezing: -5, cold: 3, cool: 10, mild: 17, warm: 23, hot: 33 })[ctx.band];
  const storm = f === "storm", rain = f === "rain" || storm, snow = f === "snow";
  const wind = !rain && windOf(ctx) >= 2;
  const freezing = t < 0, hot = t >= 25;
  const thaw = !rain && !wind && !snow && f !== "clear" && t >= 0 && t <= 6;
  const clear = !rain && !wind && !snow && f === "clear";
  return { cell: cell(ctx), scenes: sceneOf(ctx), rain, storm, wind, snow, freezing, hot, thaw, clear, fog: f === "fog", pace: hot ? 0.65 : 1 };
}
// The bakery on a card w px wide (pure), or null when it is too narrow.
// In a storm: where they stand in the open door (art px of the house).
const DOORWAY = { baker: 7, one: 18, mother: 14, girl: 19 };
const stageOn = (w) => (w < 200 ? null : { narrow: w < 240, w: 2 * (BW[w < 240 ? "narrow" : "wide"] + 2), table: w >= 360 });
const clampBuns = (n) => Math.max(1, Math.min(6, n));
const bunsAt = (cellNo, delta) => clampBuns(START[cellNo] + delta);
const dressOf = (who, P) => who + (P.rain || P.snow ? "R" : P.hot ? "H" : "");

// ---- the bakery
const BAKERY = { id: "fd-bakery" }, TABLE = { id: "fd-table" };
const dropsOf = (P, narrow) => (P.rain ? [9, 22, 33, 47, 59, 70, 82, 90] : P.thaw ? (narrow ? [23, 45, 57] : [25, 47, 66]) : []);
function drawBakery(run, box) {
  const S = sprites(), D = box.data, sp = S[`front${D.narrow ? "Small" : ""}${D.snow ? "Snow" : ""}`], x0 = 0, y0 = box.h - sp.h;
  const at = (x, y) => [x0 + 2 * (x + 1), y0 + 2 * (y + 1)], win = WIN[D.narrow ? "narrow" : "wide"], bake = S[D.narrow ? "bakeSmall" : "bake"];
  const [wx, wy] = at(win.x, 13);
  let html = steadyGlowHtml(D.fog ? 110 : 64, wx + win.w, wy + 22, { opacity: D.lamps ? 1 : 0.55 });
  html += frameHtml(sp, 0, x0, y0, { attrs: 'data-spot' });
  // the lit window: the baker, the counter, the buns in front
  let w = frameHtml(bake, D.w, 0, 0, { attrs: 'data-k="w"' });
  const spots = D.narrow ? 3 : 6, gap = D.narrow ? 8 : 6;
  for (let i = 0; i < Math.min(D.n, spots); i++) w += imgHtml(S.small, 2 * (i * gap), 2 * 16, { attrs: `data-bun="${i}"` });
  html += `<div data-window="${D.fog ? "soft" : "clear"}" style="position:absolute;left:${wx}px;top:${wy}px;width:${2 * win.w}px;height:46px;${D.fog ? "filter:blur(1.6px);box-shadow:0 0 10px 5px #f8dc8c;" : ""}">${w}</div>`;
  if (D.snow) { const heaped = S[D.narrow ? "sillSmall" : "sill"]; html += imgHtml(heaped, wx - 2, at(0, 39)[1] - heaped.h, { attrs: "data-sill" }); }
  const [dx, dy] = at(4, 13);
  html += frameHtml(S.door, D.door, dx, dy, { attrs: `data-k="door" data-open="${D.door}"` });
  // the eaves: icicles, drops and wet spots
  if (D.ice) ICE[D.narrow ? "narrow" : "wide"].forEach(([x, n]) => { const s = S[`ice${n}`], [ix, iy] = at(x, EAVE + 1); html += imgHtml(s, ix - s.w / 2, iy - 2, { attrs: `data-ice="${n}"` }); });
  dropsOf(D, D.narrow).forEach((x) => {
    const [ix] = at(x, 0), [, gy] = at(0, BH - 1);
    html += imgHtml(S.wet, ix - S.wet.w / 2, gy - 2, { attrs: "data-wet" }) + imgHtml(S.drop, ix - S.drop.w / 2, y0 + 2 * (EAVE + 2), { attrs: "data-drop" });
  });
  box.el.innerHTML = html;
  const fall = 2 * (BH - EAVE - 4), ms = D.rain ? 650 : 2600;
  box.el.querySelectorAll("[data-drop]").forEach((el, i) => run.fx(el, [{ transform: "translateY(0px)", opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: `translateY(${D.rain ? fall : fall * 0.1}px)`, opacity: 1, offset: D.rain ? 0.8 : 0.6 }, { transform: `translateY(${fall}px)`, opacity: D.rain ? 0 : 1, offset: D.rain ? 1 : 0.9 }, { transform: `translateY(${fall}px)`, opacity: 0 }], { duration: ms, delay: -((i * 0.37) % 1) * ms, iterations: Infinity, easing: "ease-in" }));
}
// The one bakery of this window: on a card of 240 px or more, else of 200.
function bakeryFor(run) {
  const st = run.fd || (run.fd = { el: null });
  if (st.d && !st.d.dead) return st.d;
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 60);
  let pool = upperCards(cards, 240, 0.92);
  if (!pool.length) pool = upperCards(cards, 200, 0.92);
  if (!pool.length) return null;
  const wide = pool.filter((c) => c.width >= 360);
  const from = blankFirst(wide.length ? wide : pool, { w: 228, up: 78 });
  const card = from.find((c) => c.el === st.el) || from.find((c) => c.room >= 90) || from[0];
  st.el = card.el;
  const narrow = card.width < 240, sw = 2 * (BW[narrow ? "narrow" : "wide"] + 2);
  st.d = run.decorate({
    id: BAKERY.id, zone: "top-left", w: sw, h: 2 * (BH + 2), inset: 2, sink: 2,
    data: { narrow, w: 0, door: 0, n: 1, ice: false, rain: false, thaw: false, snow: false, fog: false, lamps: false },
    pick: (cs) => cs.filter((c) => c.el === st.el),
    draw: (box) => drawBakery(run, box),
    grow: fadeIn, leave: fadeOut,
  });
  st.narrow = narrow;
  return st.d;
}
// A frame of the window or the door, changed where it stands.
function setPart(d, key, f) {
  if (!d || d.dead) return;
  d.data[key] = f;
  const S = sprites(), sp = key === "door" ? S.door : S[d.data.narrow ? "bakeSmall" : "bake"];
  for (const box of boxesOf(d)) { const el = box.el.querySelector(`[data-k="${key}"]`); if (el) { setFrame(el, sp, f); if (key === "door") el.dataset.open = f; } }
}
function setBakery(d, o) { if (d && !d.dead && Object.keys(o).some((k) => d.data[k] !== o[k])) { Object.assign(d.data, o); DECOR.redraw(d); } }
const boxX = (d) => { const b = d && firstBox(d); return b ? b.x : null; };

// ---- the people
// the customers' actor name, written out for the self-test's conformance check
const CUSTOMER = { name: "customer" };
// A breath starts before the face and drifts away from it: out px from the
// figure's middle, y from its top. None towards a face close in front.
const MOUTH = { out: 15, y: 18, kid: 35 };
const breathRoom = (me, d, others) => !others.some((o) => { const gap = (o.x - me.x) * d; return gap > 0 && gap < 48 && Math.abs(o.top - me.top) < 16; });
// Where a figure's face is: the girl's is lower than a grown-up's on the same grid.
const faceOf = (el) => { const a = actorAt(el); return a && { x: a.x, d: a.d, top: a.top + (el.dataset.who === "girl" ? MOUTH.kid - MOUTH.y : 0) }; };
function breathOut(run, el, x, y) {
  const me = actorAt(el);
  const f = +el.dataset.frame; // a walker would step into its own breath
  if (!me || f < F.stand || (f >= F.plateWalk && f < F.plate)) return;
  const others = [...run.stage.querySelectorAll("[data-sf-actor][data-who]")].filter((o) => o !== el && shown(o)).map(faceOf).filter(Boolean);
  if (breathRoom(faceOf(el), me.d, others)) rise(run, run.stage, sprites().breath, x, y + 3, { up: 2, ms: 1100, dx: me.d * 9, clear: true });
}
// A figure of the cast, dressed for the weather; put(), pose() keep what it holds in its hands.
function person(X, who, o = {}) {
  const { C, S, run, P, look } = X, sheet = o.indoor ? "oldD" : dressOf(who, P), sp = S[sheet], h = WHO[who];
  const a = C.actor(sp, who === "baker" ? "baker" : CUSTOMER.name, { dress: (el) => {
    el.dataset.who = who;
    el.dataset.dress = sheet;
    LOOKS.dress(run, el, o.indoor ? LOOKS.of(X.ctx, { indoor: true }) : look, { umbrella: null, strips: { snow: S[`${sheet}Snow`] }, brow: [8, h.kid ? 26 : 8 + 2 * (h.short || 0)] });
  } });
  a.still = F.stand;
  if (look.breath && !o.indoor) follow(run, a.el, breather(run, [MOUTH.out, h.kid ? MOUTH.kid : MOUTH.y + 2 * (h.short || 0)], { every: 1300, fx: (r, x, y) => breathOut(r, a.el, x, y) }), 150);
  const f = { a, who, frame: F.stand, dir: 1, held: {}, indoor: !!o.indoor, scarf: null };
  return f;
}
function place(X, f) {
  for (const [key, it] of Object.entries(f.held)) {
    const at = handAt(f.who, f.frame, key === "lid" ? "lid" : "bun") || handAt(f.who, F.hold);
    it.img.style.left = `${Math.round(at[0] - it.sp.w / 2)}px`;
    it.img.style.top = `${Math.round(at[1] - it.sp.h + 2)}px`;
  }
}
// The scarf streams to the screen's left whichever way the figure faces.
function scarf(X, f) {
  if (!X.P.wind || f.indoor) return;
  const side = f.dir > 0 ? "B" : "F";
  if (f.scarf === side) return;
  if (f.scarfImg) f.scarfImg.remove();
  f.scarf = side;
  f.scarfImg = X.C.wear(f.a, X.S[`${f.who}Scarf${side}`], "scarf");
}
function pose(X, f, frame, dir = f.dir) {
  f.frame = frame;
  f.dir = dir;
  scarf(X, f);
  X.C.pose(f.a, frame, dir);
  f.a.el.dataset.frame = frame;
  place(X, f);
}
function put(X, f, key, sp, name) {
  const old = f.held[key];
  if (old && old.sp === sp) return;
  const img = X.run.wear(f.a.el, sp, 0, 0, name || key);
  img.dataset.kind = Object.keys(X.S).find((k) => X.S[k] === sp);
  f.held[key] = { img, sp };
  place(X, f);
  if (old) old.img.remove();
}
function letGo(f, key) { const it = f.held[key]; if (it) { delete f.held[key]; it.img.remove(); } }
const bunSp = (X, k) => X.S[`bun_${k === "whole" && X.P.hot ? "lean" : k}${X.P.wind ? "W" : ""}`];
const holds = (X, f, k) => put(X, f, "bun", bunSp(X, k), "bun");
function cream(X, f) { if (!f.creamed) { f.creamed = true; const img = X.C.wear(f.a, X.S[`${f.who}Cream`], "cream"); img.style.transform = `translateX(${-f.frame * f.a.w}px)`; } }
// Walk to x, legs going (from: the first of four walk frames); ends standing in `then`.
async function go(X, f, x, from, then) {
  const a = f.a, C = X.C;
  if (Math.abs(x - a.x) >= 2) {
    const d = Math.sign(x - a.x), x0 = a.x;
    pose(X, f, from, d);
    C.pose(a, { from, n: 4, ms: 480 / X.hurry }, d);
    a.x = x;
    await $(C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], (Math.abs(x - x0) / a.speed) * 1000));
  }
  pose(X, f, then, f.dir);
  return true;
}
// Fade in standing where it is / fade out.
const fade = (X, f, from, to, ms = 500) => { f.a.el.style.opacity = String(from); return X.C.move(f.a.el, [{ opacity: from }, { opacity: to }], ms); };
const wait = (X, ms) => $(X.C.wait(ms * X.P.pace));

// ---- bake: seen through the window
const STEPS_BAKE = [["plain", 2200], ["cut", 1800], ["lidOff", 1600], ["pipe", 1800], ["ring", 2000], ["lidUp", 1200], ["lidOn", 1300], ["turn", 900], ["turnF", 600], ["turn2", 900], ["turnF", 600], ["askew", 1200], ["straight", 900], ["sugar", 700], ["sugar2", 700], ["sugar", 700], ["sugar2", 700], ["done", 1400], ["carry", 900], ["set", 1500], ["slip", 2200]];
async function bake(run, X, d, D, cellNo) {
  const n = bunsAt(cellNo, D.st[`n${cellNo}`] || 0);
  setBakery(d, { n, door: 0 });
  await $(run.sleep(600));
  if (d.dead) return;
  await $(fadeFrame(run, d, 1, 500, "w"));
  for (const [k, ms] of STEPS_BAKE) {
    setPart(d, "w", BAKE[k]);
    await $(run.sleep(ms));
  }
  // the bun is one of the window's now
  diaryMark(D, `n${cellNo}`, clampBuns(n + 1) - START[cellNo]);
  setBakery(d, { n: clampBuns(n + 1) });
  await $(fadeFrame(run, d, 0, 700, "w"));
  await $(run.sleep(900));
}

// ---- buy: at the door
async function buy(run, X, d, D, card, cellNo) {
  const { C, P, S } = X;
  const turn = D.st.cust || 0, who = CUSTOMERS[turn % 3];
  diaryMark(D, "cust", turn + 1);
  const n = bunsAt(cellNo, D.st[`n${cellNo}`] || 0), takes = who === "mother" ? 2 : 1;
  setBakery(d, { n, door: 0, w: 0 });
  const y = card.top - (card.cap ? 2 : 0), bx = boxX(d);
  const at = (u) => bx + 2 * (u + 1); // art px of the house → screen px
  const win = WIN[d.data.narrow ? "narrow" : "wide"];
  const far = Math.max(at(win.x - 6), Math.min(card.r - 14, innerWidth - 14)), near = Math.max(card.l + 14, 12);
  const speed = Math.max(55, (far - at(12)) / 5) * X.hurry;
  const two = who === "mother";
  const c = person(X, who), g = two ? person(X, "girl") : null, all = two ? [c, g] : [c];
  all.forEach((f) => { f.a.speed = speed; f.a.el.style.opacity = "0"; C.place(f.a, far, y, -1); pose(X, f, F.stand, -1); });
  // 1. in from the card's end, to look into the window
  const lookAt = two ? [at(win.x - 21), at(win.x - 6)] : [at(win.x - 7)];
  await Promise.all(all.map(async (f, i) => {
    if (i) await wait(X, (36 / speed) * 1000 + 250);
    await $(fade(X, f, 0, 1));
    await go(X, f, lookAt[i], F.walk, F.stand);
    pose(X, f, F.stand, 1);
  }));
  await wait(X, 1600);
  // the baker comes to the door with a semla on a paper
  setPart(d, "door", 1);
  const b = person(X, "baker");
  b.a.el.style.opacity = "0";
  C.place(b.a, at(12), y, 1);
  pose(X, b, F.hold, 1);
  holds(X, b, "whole");
  await $(fade(X, b, 0, 1, 600));
  diaryMark(D, `n${cellNo}`, clampBuns(n - takes) - START[cellNo]);
  setBakery(d, { n: clampBuns(n - takes) });
  const spot = at(27);
  await Promise.all(all.map((f, i) => go(X, f, spot + i * 32, F.walk, F.stand).then(() => pose(X, f, F.stand, -1))));
  // hands meet on the paper, and it goes over
  const hand = async (to) => {
    pose(X, b, F.give, 1);
    pose(X, to, F.give, -1);
    await wait(X, 800);
    letGo(b, "bun");
    holds(X, to, "whole");
    await wait(X, 600);
    pose(X, b, F.stand, 1);
    pose(X, to, F.hold, -1);
  };
  await hand(c);
  if (two) {
    await wait(X, 500);
    pose(X, c, F.down, 1); // the first one down to the girl
    pose(X, g, F.give, -1);
    await wait(X, 800);
    letGo(c, "bun");
    holds(X, g, "whole");
    await wait(X, 600);
    pose(X, c, F.stand, -1);
    pose(X, g, F.hold, -1);
    pose(X, b, F.hold, 1);
    holds(X, b, "whole");
    await wait(X, 800);
    await hand(c);
  }
  await wait(X, 700);
  // 2. to the wall, and a look up at the eaves (storm: in the doorway beside the baker)
  const wall = P.storm ? (two ? [at(DOORWAY.mother), at(DOORWAY.girl)] : [at(DOORWAY.one)]) : two ? [at(37), at(54)] : [at(41)];
  if (P.storm) { // the baker steps back in the doorway and holds the door; the customer comes in beside her
    all.forEach((f) => { f.a.el.style.zIndex = "2"; });
    if (two) g.a.el.style.zIndex = "3";
    await go(X, b, at(DOORWAY.baker), F.walk, F.stand);
    pose(X, b, F.door, 1);
  }
  if (two) await go(X, g, wall[1], F.carry, F.hold);
  await go(X, c, wall[0], F.carry, F.hold);
  all.forEach((f) => pose(X, f, F.hold, -1));
  const covered = P.snow || P.wind;
  if (P.freezing && two) { // the girl measures herself against the longest icicle
    pose(X, g, F.hold, 1);
    await wait(X, 300);
  }
  const up = P.clear ? F.shade : F.up;
  all.forEach((f) => pose(X, f, up, f.dir));
  await wait(X, 2600);
  if (P.freezing && two) {
    const kept = g.held.bun.sp;
    for (let k = 0; k < 2; k++) {
      put(X, g, "bun", kept, "bun");
      pose(X, g, F.top, 1);
      await wait(X, 1100);
      pose(X, g, F.reach, 1);
      await wait(X, 1100);
    }
    pose(X, g, F.hold, -1);
  }
  all.forEach((f) => pose(X, f, F.hold, -1));
  if (covered) { all.forEach((f) => pose(X, f, F.roof, -1)); await wait(X, 2200); }
  await wait(X, 400);
  // 3. the lid first, dipped in the cream; then a big bite
  all.forEach((f) => { holds(X, f, "open"); pose(X, f, F.lid, -1); put(X, f, "lid", S.lid, "lid"); });
  await wait(X, 1600);
  all.forEach((f) => { put(X, f, "lid", S.dollop, "lid"); pose(X, f, F.taste, -1); });
  await wait(X, 900);
  all.forEach((f) => { letGo(f, "lid"); pose(X, f, F.hold, -1); });
  await wait(X, 800);
  all.forEach((f) => pose(X, f, F.bite, -1));
  await wait(X, 800);
  all.forEach((f) => { holds(X, f, "half"); cream(X, f); });
  await wait(X, 500);
  all.forEach((f) => pose(X, f, covered ? F.roof : F.hold, -1));
  await wait(X, 1600);
  // 4. the baker points to her own nose; the wrong side; again; the girl looks at hers, crossed
  pose(X, b, P.storm ? F.doorPoint : F.point, 1);
  await wait(X, 1500);
  pose(X, c, F.wipe, -1);
  if (two) pose(X, g, F.cross, -1);
  await wait(X, 1600);
  pose(X, b, P.storm ? F.door : F.stand, 1);
  pose(X, c, F.hold, -1);
  await wait(X, 500);
  pose(X, b, P.storm ? F.doorPoint : F.point, 1);
  await wait(X, 2600);
  pose(X, b, P.storm ? F.door : F.stand, 1);
  all.forEach((f) => pose(X, f, F.bite, -1));
  await wait(X, 900);
  all.forEach((f) => holds(X, f, "paper"));
  await wait(X, 500);
  all.forEach((f) => { letGo(f, "bun"); pose(X, f, F.content, -1); }); // the paper into the pocket
  const shutDoor = async () => {
    await $(fade(X, b, 1, 0, 600));
    b.a.el.remove();
    setPart(d, "door", 0);
  };
  if (!P.storm) await shutDoor();
  await wait(X, 800);
  // 5. on, content, to the card's other end
  await Promise.all(all.map(async (f, i) => {
    if (i) await wait(X, 300);
    await go(X, f, near + i * 0, F.walk, F.stand);
    await $(fade(X, f, 1, 0));
  }));
  if (P.storm) await shutDoor();
}

// No card for the bakery: the young man along the bottom of the screen with his semla.
async function stroll(X, L) {
  const { C, S } = X, c = person(X, "man"), y = L.y, w = innerWidth;
  c.a.speed = Math.max(60, w / 9) * X.hurry;
  C.place(c.a, w + 20, y, -1);
  pose(X, c, F.hold, -1);
  holds(X, c, "whole");
  await go(X, c, Math.round(w * 0.55), F.carry, F.hold);
  await wait(X, 1200);
  holds(X, c, "open");
  pose(X, c, F.lid, -1);
  put(X, c, "lid", S.lid, "lid");
  await wait(X, 1500);
  put(X, c, "lid", S.dollop, "lid");
  pose(X, c, F.taste, -1);
  await wait(X, 1200);
  letGo(c, "lid");
  cream(X, c);
  pose(X, c, F.hold, -1);
  await wait(X, 1500);
  await go(X, c, -24, F.carry, F.hold);
}

// ---- milk: the old woman at her table
const PLATE_AT = 26; // the plate's left end in the table's box, at her edge of the table
function tableFor(run, card, flip) {
  const st = run.fd;
  st.gone = false;
  st.table = run.decorate({
    id: TABLE.id, zone: flip ? "top-left" : "top-right", w: 84, h: 52, inset: 4, sink: 2, slide: false,
    data: { plate: null },
    pick: (cs) => cs.filter((c) => c.el === card.el),
    draw: (box) => {
      const S = sprites(), y0 = box.h - S.table.h, x = (v, w) => (flip ? 84 - v - w : v);
      let html = steadyGlowHtml(46, x(70, 0), y0 + 12, { opacity: 0.9 }) + frameHtml(S.table, 0, 0, y0, { flip, attrs: `data-table="${flip ? "left" : "right"}"` });
      if (box.data.plate != null) html += frameHtml(S.plate, box.data.plate, x(PLATE_AT, S.plate.w), y0 + 30 - S.plate.h, { flip, attrs: `data-plate="${box.data.plate}"` });
      box.el.innerHTML = html;
    },
    keep: () => !st.gone,
    grow: fadeIn, leave: fadeOut,
  });
  return st.table;
}
// Where the table can stand: at the far end of the bakery's card (360 px or more, the end away from the house), else on another card of 160 px.
function tableCard(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 56), mine = run.fd && run.fd.el;
  const own = cards.find((c) => c.el === mine), house = run.fd && firstBox(run.fd.d);
  if (own && own.width >= 360 && house) {
    const left = house.x - own.l, right = own.r - house.x - house.w;
    if (Math.max(left, right) >= 90) return { card: own, flip: left > right };
  }
  const other = upperCards(cards.filter((c) => c.el !== mine), 160, 0.95);
  return other.length ? { card: blankFirst(other, { w: 84, up: 52 })[0], flip: false } : null;
}
async function milk(run, X, T) {
  const { C, S } = X, card = T.card, y = card.top - (card.cap ? 2 : 0);
  const d = tableFor(run, card, T.flip), dir = T.flip ? -1 : 1;
  await $(run.sleep(700));
  const bx = boxX(d);
  if (bx == null) return;
  const chair = bx + (T.flip ? 62 : 22), start = T.flip ? Math.min(card.r - 14, innerWidth - 14) : Math.max(card.l + 14, 12);
  const o = person(X, "old", { indoor: true });
  o.a.speed = Math.max(40, (chair - start) / 7);
  o.a.el.style.opacity = "0";
  C.place(o.a, start, y, dir);
  pose(X, o, F.plate, dir);
  put(X, o, "bun", S.plateHeld, "plate");
  await $(fade(X, o, 0, 1));
  // to the place she sets it down from: the plate in her hands comes over where it will stand
  const setAt = chair + dir * (PLATE_AT - 17);
  await go(X, o, setAt, F.plateWalk, F.plate);
  await wait(X, 600);
  // set down, both hands going with it
  pose(X, o, F.set, dir);
  await wait(X, 800);
  o.held.bun.img.remove();
  delete o.held.bun;
  setDecor(d, "plate", 0);
  await wait(X, 500);
  await go(X, o, chair, F.walk, F.stand); // back to her chair
  pose(X, o, F.sit, dir);
  await wait(X, 1200);
  for (let i = 0; i < 9; i++) {
    pose(X, o, F.spoon, dir);
    await wait(X, 800);
    pose(X, o, F.sip, dir);
    if (i % 3 === 2) setDecor(d, "plate", 1 + Math.floor(i / 3));
    await wait(X, 800);
  }
  pose(X, o, F.sit, dir);
  await wait(X, 600);
  // left and right, then the last milk from the plate's edge
  pose(X, o, F.left, dir);
  await wait(X, 1200);
  pose(X, o, F.right, dir);
  await wait(X, 1000);
  setDecor(d, "plate", null);
  pose(X, o, F.drink, dir);
  put(X, o, "bun", S.tilted, "plate");
  // up from the table to her mouth, and back down
  const lift = [{ transform: `translate(${PLATE_AT - 17}px,10px)` }, { transform: "translate(0px,0px)" }];
  await $(C.move(o.held.bun.img, lift, 600));
  await wait(X, 2000);
  await $(C.move(o.held.bun.img, [lift[1], lift[0]], 600));
  letGo(o, "bun");
  pose(X, o, F.sit, dir);
  setDecor(d, "plate", 4);
  await wait(X, 1400);
  pose(X, o, F.content, dir);
  await wait(X, 700);
  await go(X, o, start, F.walk, F.stand);
  await $(fade(X, o, 1, 0));
}

async function fettisdagen(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "fdDate"), c = P.cell;
  const turn = D.st[`s${c}`] || 0;
  let scene = P.scenes[turn % P.scenes.length];
  const d = bakeryFor(run);
  const card = d && DECOR.forPass(run.owner).find((k) => k.el === run.fd.el);
  if (card && scene === "milk" && !boxX(d)) await run.sleep(300);
  const T = card && scene === "milk" ? tableCard(run) : null;
  if (card && scene === "milk" && !T) scene = "buy";
  diaryMark(D, `s${c}`, turn + 1);
  if (card) setBakery(d, { ice: P.freezing, rain: P.rain, thaw: P.thaw, snow: P.snow, fog: P.fog, lamps: lampsLit(ctx), n: bunsAt(c, D.st[`n${c}`] || 0), door: 0, w: 0 });
  const L = card ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  await castPass(run, { legs: card ? [L] : null }, async (C) => {
    const X = { run, ctx, P, S, C, look: LOOKS.of(ctx), hurry: P.storm ? LOOKS.HURRY : 1 };
    if (!card) return void (await stroll(X, L));
    run.stage.dataset.sfScene = scene;
    try {
      // the bakery is measured a moment after it is put up
      if (boxX(d) == null) await $(C.wait(300));
      if (boxX(d) == null) return;
      if (scene === "bake") await bake(run, X, d, D, c);
      else if (scene === "milk") await milk(run, X, T);
      else await buy(run, X, d, D, card, c);
    } finally {
      if (run.fd.table) { run.fd.gone = true; run.fd.table = null; }
      if (!run.dead) { setPart(d, "door", 0); setPart(d, "w", 0); }
    }
  });
  await run.sleep(800);
}

defineSeason({
  id: "fettisdagen-se",
  name: "Fettisdagen",
  since: "0.3.7",
  aka: ["Semmeldagen", "Fastlagstisdagen"],
  cultures: ["sweden"],
  date: DATE.westernEaster(-47),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: fettisdagen,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a customer with a semla", select: '[data-sf-actor="customer"]' },
    decor: { name: "the bakery", id: "fd-bakery", min: 1 },
  },
  internals: { ART, FD_PAL, POSE, F, WHO, BAKE, BW, WIN, ICE, TURNS, START, CUSTOMERS, sceneOf, planOf, stageOn, bunsAt, handAt, dropsOf, sprites, PLATE, DOORWAY, MOUTH, breathRoom },
});
