// calennig-gb: Calennig, 1 January in Wales, dawn and morning only (at dawn three children set out with an apple on three legs; in the morning they sing at a blue or a green door for a coin or bread and cheese; every third time they share the bread on a wall)
//
// The calennig is a red apple on three little sticks, stuck with hazelnuts, a
// green sprig on top. The smallest child carries it in both hands and never
// drops it. No umbrella: the apple needs two hands, and in rain the children
// put their hoods up. The calls are over by midday, so nothing plays after
// the morning.
//
// Scenes: setout (dawn), round (morning, the doors in turn) and share (every
// third morning sequence). A card of 240 px or more has a stone cottage; one
// of 170 to 240 px only a door frame, the sister and the smallest; without a
// card the three walk in file along the bottom of the screen.

// ---- art
const CAL_PAL = {
  ...PAL,
  R: "#b3262e", // the hood and coat shade, red
  U: "#23477f", V: "#2f6b3a", E: "#245c2e", // blue, green coat, dark green
  O: "#f08a24", Y: "#c9971f", // the orange hat, the yellow scarf shade
  t: "#a7a39a", T: "#8d897f", // stone and its shade
  q: "#5b6676", Q: "#434c5b", // slate
  h: "#8c8a88", H: "#6d6b69", // grey jumper
  c: "#b8733a", C: "#f0b77a", // copper
  L: "#b9a6d6", M: "#9582b8", // the dressing gown
  P: "#cfe2f5", // pyjamas
  i: "#dcdcd6", // white hair
  f: "#fff0b8", // lamp light
  m: "#8a3a35", // a mouth
  F: "#e3c795", // inside the open door
};
const SNOW_PAL = { ...CAL_PAL, n: "#dde9f6" };
const CLOUD_PAL = { w: "#f4f8fc", o: "#8296ad" };

// The calennig, 9 × 12: a sprig upright, the round red apple with two
// hazelnuts pressed into it, three sticks spread as a tripod.
const APPLE_BODY = [".rrr.rrr.", "rwwrrrrrr", "rwraarrrr", "rrrabraar", "rrrrrrabr", ".rrr.rrr."];
const LEGS = ["..l.l.l..", ".l..l..l.", "l...l...l"];
const APPLE_ROWS = Object.fromEntries(Object.entries({
  plain: ["....e....", "...eEe...", "..e.E.e..", "...eEe...", "....E...."],
  snow: ["...nnn...", "..nnnnn..", "..e.E.e..", "...eEe...", "....E...."],
  wind: [".......e.", ".....eeE.", "....eE.e.", "....Ee...", "....E...."],
  windB: [".e.......", ".Eee.....", ".e.Ee....", "...eE....", "....E...."],
}).map(([k, sprig]) => [k, [...sprig, ...APPLE_BODY, ...LEGS]]));
// The apple with its own dark edge, for drawing over a coat (the sticks none).
const APPLE_IN = Object.fromEntries(Object.entries(APPLE_ROWS).map(([k, rows]) => {
  const at = (x, y) => y < 11 && rows[y] && rows[y][x] && rows[y][x] !== ".";
  const g = grid(11, 16);
  for (let y = -1; y <= 11; y++) for (let x = -1; x <= 9; x++) {
    if (at(x, y)) px(g, x + 1, y + 1, rows[y][x]);
    else if (y < 11 && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1))) px(g, x + 1, y + 1, "o");
  }
  for (const y of [11, 12, 13]) [...rows[y]].forEach((ch, x) => { if (ch !== ".") px(g, x + 1, y + 1, ch); });
  return [k, out(g)];
}));

// ---- the figures, facing right. Every frame of a sheet has the same size.
const KID_W = 32, KID_H = 26, BIG_W = 44, BIG_H = 32;
const F = { stand: 5, sing: 6, high: 7, low: 8, knock: 9, knock2: 10, reach: 11, pocket: 12, wave: 13, wave2: 14, sit: 15, sitReach: 16, sitHold: 17, blow: 18, mid: 19, turn: 20, take: 21, takeNear: 22, eat: 23 };
const BF = { stand: 5, listen: 6, beatA: 7, beatB: 8, pocket: 9, give: 10, bend: 11, wave: 12, wave2: 13, yawn: 14, sing: 15, set: 16, carry: 17, tray: 18, lean1: 19, lean2: 20, lean3: 21 };

// The gift over the smallest's head: the grown-up's hand [dx, dy] from the
// middle and the shoulder row, frame by frame, with the elbow and the lean.
const TRAY = [8, -3];
const LEANS = [
  { lean: 3, elbow: [7, -2], hand: [10, -3] },
  { lean: 6, elbow: [10, -6], hand: [15, -6] },
  { lean: 8, elbow: [13, -7], hand: [19, -4] },
];
// The taker's raised hand: dx (less where the three stand close), its row.
const TAKE = { dx: 8, near: 6, row: 7 };

// Who is who. coat/shade, legs, shoes, hair, hat; L legs' rows, T torso's.
const KIDS = {
  sister: { L: 5, T: 6, coat: "r", shade: "R", legs: "a", shoes: "k", hair: "a", long: true, hat: "w", bag: true },
  brother: { L: 5, T: 5, coat: "u", shade: "U", legs: "H", shoes: "a", hair: "b", freckles: true, scarf: "y" },
  smallest: { L: 3, T: 4, coat: "V", shade: "E", legs: "b", shoes: "k", hair: "l", hat: "O", bobble: true, big: true, apple: true },
};
const BIGS = {
  farmer: { L: 8, T: 8, coat: "b", shade: "a", legs: "H", shoes: "d", hair: "i", moustache: true, shirt: "l" },
  woman: { L: 8, T: 8, coat: "L", shade: "M", legs: "P", shoes: "M", hair: "a", curly: true, gown: true },
  mother: { L: 8, T: 8, coat: "h", shade: "H", legs: "U", shoes: "k", hair: "a", long: true },
};

// One figure. p: legs (0-3 walk, 4 jump, 5 stand, 6 sit), near / far (the
// hand, [dx, dy] from the shoulder), lean (px forward at the shoulders), drop
// (rows lower), head [dx, dy], mouth, eyes, tilt, apple ([col, row]).
function figure(k, W, H, dress, p) {
  const g = grid(W, H), [P, Hr] = pen(g), cx = W / 2, ground = H - 1, sit = p.legs === 6;
  const seat = sit ? ground - 5 : ground - k.L, lean = p.lean || 0, drop = p.drop || 0;
  const top = seat - k.T + 1 + drop, sy = top + 1;
  const hot = dress === "hot", hood = dress === "hood", wind = dress === "wind" ? 1 : dress === "windB" ? -1 : 0;
  const coat = hot && k.shirt ? k.shirt : hot && !k.gown && k.hair !== "i" && W === KID_W ? "w" : k.coat;
  const shade = hot && k.shirt ? "c" : coat === "w" ? "g" : k.shade;
  // legs and feet
  const foot = (x, y, l = k.legs) => { Hr(x, x + 1, y, k.shoes); P(x + 2, y, k.shoes); };
  const leg = (x0, x1, y1 = ground) => { for (let y = seat + 1; y < y1; y++) { const x = Math.round(x0 + (x1 - x0) * ((y - seat) / (y1 - seat))); Hr(x, x + 1, y, k.legs); } foot(x1, y1); };
  if (sit) {
    Hr(cx - 1, cx + 4, seat + 1, k.legs);
    Hr(cx - 1, cx + 5, seat + 2, k.legs);
    const y1 = Math.min(ground, seat + k.L + 1);
    for (let y = seat + 3; y < y1; y++) Hr(cx + 4, cx + 5, y, k.legs);
    foot(cx + 4, y1);
  } else if (p.legs === 0) { leg(cx - 2, cx - 4); leg(cx + 1, cx + 2); }
  else if (p.legs === 2) { leg(cx - 2, cx - 1); leg(cx + 1, cx - 3, ground - 1); leg(cx - 1, cx + 2); }
  else if (p.legs === 4) { leg(cx - 2, cx - 4, ground - 1); leg(cx + 1, cx + 3, ground - 1); }
  else if (p.legs === 1 || p.legs === 3) { leg(cx - 1, cx - 1); leg(cx, cx + (p.legs === 1 ? 0 : 1)); }
  else { leg(cx - 3, cx - 3); leg(cx + 1, cx + 1); }
  // the far arm, behind the body
  const arm = (x0, y0, to, ch, finger, elbow) => {
    const x1 = cx + to[0], y1 = sy + to[1];
    const pts = [[x0, y0], ...(elbow ? [[cx + elbow[0], sy + elbow[1]]] : []), [x1, y1]];
    for (let i = 1; i < pts.length; i++) for (const d of [0, 1]) line(g, pts[i - 1][0], pts[i - 1][1] + d, pts[i][0], pts[i][1] + d, ch);
    Hr(x1, x1 + 1, y1, "s"); Hr(x1, x1 + 1, y1 + 1, "s");
    if (finger) Hr(x1 + 2, x1 + 3, y1 + 1, "s");
  };
  if (p.far) arm(cx + 1 + lean, sy, p.far, shade);
  // the torso (a coat too big reaches wider and lower)
  const bottom = seat + (k.big && !hot ? 1 : 0) + (k.gown ? 4 : 0);
  for (let y = top; y <= (sit ? seat : bottom); y++) {
    const t = Math.min(1, Math.max(0, (seat + drop - y) / Math.max(1, k.T - 1))), x = cx + Math.round(lean * t), wide = (k.big && !hot && y > top + 1) || (W === BIG_W && y > top) ? 1 : 0;
    Hr(x - 3 - wide, x + 2 + wide, y, coat);
    P(x - 3 - wide, y, shade);
  }
  const nx = cx + lean;
  if (k.shirt && !hot) for (let y = top; y <= top + 4; y++) P(nx + 1, y, k.shirt);
  if (k.gown) { Hr(cx - 3, cx + 3, seat - 2, "M"); P(cx + 3, seat - 1, "M"); P(cx + 3, seat, "M"); Hr(nx, nx + 1, top, "P"); P(nx + 1, top + 1, "P"); }
  if (hot && W === KID_W) { // the coat tied round the waist
    Hr(cx - 4, cx + 3, seat - 1, k.coat); Hr(cx - 4, cx + 3, seat, k.coat);
    P(cx + 2, seat + 1, k.shade); P(cx + 3, seat + 1, k.coat); P(cx + 3, seat + 2, k.coat); P(cx - 4, seat + 1, k.coat); P(cx - 4, seat + 2, k.coat);
  }
  if (k.bag) { // a cloth bag on a strap, at her back hip
    line(g, nx + 1, top, cx - 4, seat - 2, "a");
    for (let y = seat - 2; y <= seat + 1; y++) Hr(cx - 6, cx - 3, y, y === seat - 2 ? "l" : "i");
    P(cx - 6, seat + 1, "l"); P(cx - 3, seat + 1, "l");
  }
  const nearArm = () => arm(p.from != null ? cx + p.from : cx + (p.apple ? 1 : -2) + lean, sy + (p.apple ? 1 : 0), p.near, shade, p.finger, p.elbow);
  if (p.under) nearArm();
  // the head
  const [hx, hy] = p.head || [0, 0], x = cx + lean + hx, y = top - 6 + hy;
  Hr(x - 2, x + 2, y, "s"); for (let r = 1; r <= 4; r++) Hr(x - 3, x + 3, y + r, "s"); Hr(x - 2, x + 2, y + 5, "s");
  // hair
  if (k.hair === "i") { Hr(x - 3, x - 2, y + 1, "i"); Hr(x - 3, x - 2, y + 2, "i"); P(x - 3, y + 3, "i"); Hr(x - 1, x + 1, y, "s"); }
  else {
    Hr(x - 2, x + 2, y - 1, k.hair); Hr(x - 3, x + 3, y, k.hair); Hr(x - 3, x - 1, y + 1, k.hair);
    for (let r = 2; r <= 4; r++) P(x - 3, y + r, k.hair);
    P(x - 2, y + 2, k.hair);
    if (k.long) for (let r = 2; r <= 9; r++) { Hr(x - 4, x - (r < 6 ? 2 : 3), y + r, k.hair); }
    if (k.curly) for (const [a, b] of [[-4, 0], [-4, 2], [-5, 3], [-4, 4], [-5, 5], [-4, 6], [-2, -2], [0, -2], [2, -2], [4, 0], [4, 1], [-3, 5], [-3, 6]]) { P(x + a, y + b, k.hair); P(x + a + 1, y + b, k.hair); }
  }
  // the face
  const ey = y + 2;
  if (p.eyes === "shut") { Hr(x - 1, x, ey, "a"); Hr(x + 2, x + 3, ey, "a"); }
  else { P(x, ey + (p.tilt ? -1 : 0), "k"); P(x + 2, ey + (p.tilt ? 1 : 0), "k"); }
  if (k.freckles) { P(x - 1, ey + 1, "b"); P(x + 3, ey + 1, "b"); }
  if (k.big) { P(x - 1, ey + 1, "r"); P(x + 3, ey + 1, "r"); }
  if (k.moustache) { Hr(x - 1, x + 3, y + 3, "n"); P(x - 2, y + 4, "n"); P(x + 4, y + 4, "n"); P(x + 1, y + 5, p.mouth ? "k" : "m"); P(x - 1, ey - 1, "i"); P(x + 2, ey - 1, "i"); }
  else if (p.mouth === "open") { Hr(x + 1, x + 2, y + 3, "m"); Hr(x + 1, x + 2, y + 4, "k"); }
  else if (p.mouth === "o") { P(x + 3, y + 4, "k"); P(x + 4, y + 4, "s"); }
  else Hr(x + 1, x + 2, y + 4, "m");
  // the hat, the hood
  if (hood) {
    Hr(x - 2, x + 2, y - 2, k.coat); Hr(x - 3, x + 3, y - 1, k.coat); Hr(x - 4, x + 3, y, k.coat); P(x + 4, y, k.shade);
    for (let r = 1; r <= 5; r++) { Hr(x - 4, x - 2, y + r, k.coat); P(x - 2, y + r, k.shade); }
  } else if (!hot && k.hat) {
    Hr(x - 2, x + 2, y - 2, k.hat); Hr(x - 3, x + 3, y - 1, k.hat); Hr(x - 3, x + 3, y, k.hat);
    for (let a = x - 3; a <= x + 3; a += 2) P(a, y, k.hat === "w" ? "g" : "Y");
    if (k.bobble) Hr(x - 3, x + 3, y - 1, k.hat);
    const b = x + wind;
    if (k.bobble) { Hr(x - 3, x + 3, y, "n"); Hr(b - 1, b + 1, y - 5, k.hat); Hr(b - 2, b + 2, y - 4, k.hat); P(b, y - 3, "Y"); } else P(b, y - 3, k.hat);
  }
  if (wind) { // hair and scarf to the same side
    // blown forward: a short wisp off the fringe, above the eyes; blown back:
    // a lock behind the shoulder
    if (k.long && !hood) {
      if (wind > 0) { P(x + 4, y + 1, k.hair); P(x + 5, y, k.hair); }
      else for (let i = 0; i < 4; i++) { P(x - 4 - i, y + 4 + (i > 1), k.hair); P(x - 4 - i, y + 5 + (i > 1), k.hair); }
    }
  }
  if (k.scarf && !hot) {
    Hr(nx - 3, nx + 2, top, k.scarf); Hr(nx - 2, nx + 2, top + 1, "Y");
    if (wind) [[0, 1], [1, 1], [1, 2]].forEach(([i, j]) => P(nx + (wind > 0 ? 3 + i : -4 - i), top + j, k.scarf));
    else { Hr(nx + 1, nx + 2, top + 2, k.scarf); Hr(nx + 1, nx + 2, top + 3, "Y"); }
  }
  // the apple, then the near arm and the hands that hold it
  if (p.apple) stamp2(g, APPLE_IN[p.apple[2]], cx + p.apple[0] - 1, p.apple[1] - 1);
  if (p.near && !p.under) nearArm();
  if (p.apple && p.far) { const hx1 = cx + p.far[0], hy1 = sy + p.far[1]; Hr(hx1, hx1 + 1, hy1, "s"); Hr(hx1, hx1 + 1, hy1 + 1, "s"); }
  if (k.big && p.near && !hot) { const x1 = cx + p.near[0], y1 = sy + p.near[1]; P(x1 - 1, y1, "l"); P(x1 - 1, y1 + 1, "l"); } // a sleeve turned up
  return out(g);
}
function stamp2(g, rows, ox, oy) {
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, ox + x, oy + y, ch); }));
}

// A child's sheet: apple "plain" | "snow" | "wind" | "windB" | null (empty
// arms, or a child who carries none).
function kidSheet(who, dress, apple) {
  const k = KIDS[who], W = KID_W, H = KID_H, small = !!k.apple, sy = H - 1 - k.L - k.T + 2;
  const hang = [-3, 5];
  const f = (p) => figure(k, W, H, dress, p);
  // where the smallest holds the apple: [col from the middle, top row]
  const chest = [4, sy - 9], high = [6, sy - 15], low = [5, H - 14], mid = [5, sy - 11];
  const hold = (at, p, lo) => (apple ? { ...p, apple: [...at, apple], near: [at[0] - 1, at[1] + 7 - sy], far: [at[0] + 9, at[1] + 7 - sy] } : { near: lo || hang, ...p });
  const walk = (i) => f(small ? hold(chest, { legs: i }) : { legs: i, near: [i === 0 ? 0 : i === 2 ? -5 : -3, 5] });
  return [
    walk(0), walk(1), walk(2), walk(3), walk(4),
    f(small ? hold(chest, { legs: 5 }) : { legs: 5, near: hang }),
    f(small ? hold(chest, { legs: 5, mouth: "open", head: [-1, -1] }) : { legs: 5, near: [-4, 4], mouth: "open", head: [-1, -1] }),
    f(small ? hold(high, { legs: 5, mouth: "open", head: [-1, 0] }, [4, -3]) : { legs: 5, near: hang, mouth: "open", head: [-1, -1] }),
    f(small ? hold(low, { legs: 5, lean: 2, drop: 2 }, [5, 4]) : { legs: 5, lean: 2, drop: 2, near: [6, 4] }),
    f({ legs: 5, lean: 1, near: [7, 1] }), f({ legs: 5, near: [4, 2] }),
    f(small ? hold(chest, { legs: 5 }) : { legs: 5, lean: 1, near: [7, -1], far: [7, 1] }),
    f({ legs: 5, near: [-4, 4] }),
    f({ legs: 5, near: [-6, -5], mouth: "open" }), f({ legs: 5, near: [-8, -2], mouth: "open" }),
    f({ legs: 6, near: [1, 4] }),
    f({ legs: 6, lean: 1, near: [7, 1] }),
    f({ legs: 6, near: [4, 2], far: [7, 2] }),
    f(small ? hold(chest, { legs: 5, lean: 2, mouth: "o", head: [1, 1], eyes: "shut" }) : { legs: 5, near: hang, mouth: "o" }),
    f(small ? hold(mid, { legs: 5 }, [5, 0]) : { legs: 5, near: hang }),
    f(small ? hold(chest, { legs: 5, lean: -1, head: [-1, 0], eyes: "shut" }) : { legs: 5, near: hang }),
    // the hand up and back over the smallest's back, for the gift
    ...[TAKE.dx, TAKE.near].map((dx) => f(small ? hold(chest, { legs: 5 }) : { legs: 5, near: [dx, TAKE.row - sy], from: 2 })),
    f({ legs: 6, near: [3, -3], mouth: "open" }),
  ];
}
function bigSheet(who, dress) {
  const k = BIGS[who], W = BIG_W, H = BIG_H, sy = H - 1 - k.L - k.T + 2;
  const f = (p) => figure(k, W, H, dress === "hot" ? "hot" : "", p);
  const hang = [-3, 7];
  const apple = (x, row, p) => ({ ...p, apple: [x, row, "plain"], near: [x - 1, row + 7 - sy], far: [x + 9, row + 7 - sy] });
  return [
    ...[0, 1, 2, 3, 4].map((i) => f({ legs: i, near: [i === 0 ? 0 : i === 2 ? -5 : -3, 7] })),
    f({ legs: 5, near: hang }),
    f({ legs: 5, near: hang, tilt: true, head: [-3, 1] }),
    f({ legs: 5, near: [8, -5], tilt: true, head: [-3, 1] }),
    f({ legs: 5, near: [8, 0], tilt: true, head: [-3, 1] }),
    f({ legs: 5, near: [1, 3], head: [0, 1] }),
    f({ legs: 5, lean: 2, near: [9, 5] }),
    f({ legs: 5, lean: 4, drop: 2, near: [9, -3], head: [1, 1], finger: true }),
    f({ legs: 5, near: [6, -8] }), f({ legs: 5, near: [9, -5] }),
    f({ legs: 5, near: [4, -3], far: [-8, -9], head: [-2, -1], eyes: "shut", mouth: "open" }),
    f({ legs: 5, near: hang, head: [-1, -1], mouth: "open" }),
    f(apple(7, H - 14, { legs: 5, lean: 4, drop: 5, head: [0, 1] })),
    f(apple(5, sy - 5, { legs: 5 })),
    f({ legs: 5, near: TRAY, far: [TRAY[0] + 1, TRAY[1] + 1] }),
    ...LEANS.map((l) => f({ legs: 5, lean: l.lean, near: l.hand, elbow: l.elbow, under: true })),
  ];
}

// ---- the things
const NOTE = ["...kk", "...k.k", "...k..", "...k..", ".kkk..", "kkkk..", ".kk..."];
const CLOUD = [".www.", "wwwww", ".www."];
const COIN = [".c.", "cCc", ".c."];
// bread with a piece of yellow cheese on it, on a blue-edged cloth
const BREAD = ["....yyy..", "...yyyy..", ".bbyyybb.", "blllllllb", "bllllllbb", "gnnnnnnng", ".uuuuuuu."];
const BIT = [".yyy.", "byyyb", "lllll", "bbbbb"];
const BIT2 = [".yy..", "llll.", "bbbb."];
const CRUMB = ["yl", "ll"];
// a drop of rain off the sprig
const DROP = [".u.", "uuu", "uPu", ".u."];
// a sparrow: standing, pecking, two wing beats, with the crumb in its beak
const SPARROW = [
  ["....aa..", "...aaks.", "a.bbaall", ".abbball", "..bbllll", "...k.k.."],
  ["........", "a.......", ".abbaa..", "..bbbaak", "...bllaks", "...k.k.."],
  ["..bb....", "..bbbaa.", "a.abaaks", ".aabbll.", "...lll..", "........"],
  ["........", "....aa..", "a..aaaks", ".abbbll.", "..bbbl..", "..bb...."],
  ["....aa..", "...aakyl", "a.bbaall", ".abbball", "..bbllll", "...k.k.."],
].map((r) => padTo(r, 9));
const LAMP = ["..k..", ".kkk.", "kfyfk", "kfyfk", ".kkk."];

// A stone cottage, 38 × 40: the slate roof and chimney, the walls of stones,
// the door in the middle. Frame 0 shut, 1 open and dim, 2 open and lamp-lit.
const HOUSE_W = 38, HOUSE_H = 40, DOOR_X = 11, DOOR_W = 16, DOOR_Y = 12;
function doorway(g, x0, y0, f, col, shade) {
  const [P, H] = pen(g), x1 = x0 + DOOR_W - 1, y1 = y0 + HOUSE_H - DOOR_Y - 1;
  for (let y = y0; y <= y1; y++) { P(x0 - 1, y, "Q"); P(x1 + 1, y, "Q"); }
  H(x0 - 2, x1 + 2, y0 - 2, "t"); H(x0 - 1, x1 + 1, y0 - 1, "T");
  for (let y = y0; y <= y1; y++) H(x0, x1, y, f === 0 ? col : f === 1 ? "F" : "y");
  if (f === 0) {
    for (let x = x0 + 3; x < x1; x += 4) for (let y = y0; y <= y1; y++) P(x, y, shade);
    H(x0, x1, y0 + 6, shade); H(x0, x1, y1 - 6, shade);
    P(x1 - 2, y0 + 14, "y"); P(x1 - 2, y0 + 15, "y");
  } else {
    for (let y = y0; y <= y1; y++) { P(x0, y, col); P(x0 + 1, y, shade); }
    if (f === 2) for (let y = y0; y <= y1; y++) H(x0 + 4, x1 - 2, y, "f");
  }
  H(x0 - 2, x1 + 2, y1, "T");
}
function cottage(f, col, shade) {
  const g = grid(HOUSE_W, HOUSE_H), [P, H] = pen(g);
  for (let y = 1; y <= 6; y++) H(29, 33, y, y === 1 ? "q" : "T");
  for (let y = 2; y <= 9; y++) { const i = 9 - y; H(i, HOUSE_W - 1 - i, y, y % 2 ? "q" : "Q"); if (y % 2) for (let x = i + 2 + (y % 4); x < HOUSE_W - 1 - i; x += 5) P(x, y, "Q"); }
  for (let y = 10; y < HOUSE_H; y++) for (let x = 1; x < HOUSE_W - 1; x++) P(x, y, y % 4 === 1 || (x + (Math.floor((y + 2) / 4) % 2) * 3) % 7 === 0 ? "T" : "t");
  doorway(g, DOOR_X, DOOR_Y, f, col, shade);
  return out(g);
}
// The door frame alone, for a narrow card.
function frameOnly(f, col, shade) {
  const g = grid(DOOR_W + 6, HOUSE_H - DOOR_Y + 3), [P, H] = pen(g);
  for (let y = 1; y < g.length; y++) { H(0, 2, y, y % 4 ? "t" : "T"); H(DOOR_W + 3, DOOR_W + 5, y, y % 4 ? "t" : "T"); }
  doorway(g, 3, 3, f, col, shade);
  H(0, DOOR_W + 5, 0, "q"); H(0, DOOR_W + 5, 1, "Q");
  return out(g);
}
const DOORS = { blue: ["u", "U"], green: ["e", "E"], home: ["b", "a"] };
// Snow or frost on the slates (an overlay on the cottage's outlined grid).
function roofCover(frost) {
  const g = grid(HOUSE_W + 2, HOUSE_H + 2), [P, H] = pen(g);
  if (frost) for (let y = 3; y <= 10; y++) for (let x = 10 - y; x < HOUSE_W - (10 - y); x++) { if ((x * 3 + y * 7) % 11 === 0) P(x + 1, y, "g"); }
  else { for (let y = 3; y <= 4; y++) H(9 - y, HOUSE_W - (7 - y), y, "n"); H(4, HOUSE_W - 3, 5, "g"); H(2, HOUSE_W - 1, 10, "n"); H(30, 34, 1, "n"); }
  return out(g);
}
// The next house in the fog: a grey shape.
const GHOST = (() => { const g = grid(28, 30), [, H] = pen(g); for (let y = 0; y < 9; y++) H(9 - y, 18 + y, y + 2, "t"); for (let y = 11; y < 30; y++) H(2, 25, y, "t"); H(20, 22, 0, "t"); H(20, 22, 1, "t"); H(20, 22, 2, "t"); return out(g); })();
// A low dry stone wall, 62 × 6.
const WALL = (snow) => { const g = grid(62, 6), [P, H] = pen(g); for (let y = 0; y < 6; y++) for (let x = 0; x < 62; x++) P(x, y, y === 0 ? "t" : (y === 3) || (x + (y > 3 ? 4 : 0)) % 8 === 0 ? "Q" : (x * 5 + y) % 7 < 2 ? "T" : "t"); if (snow) { H(0, 61, 0, "n"); for (let x = 2; x < 62; x += 5) H(x, x + 1, 1, "n"); } return out(g); };

// ---- the sheets
const DRESS = ["", "hood", "hot", "wind", "windB"];
const APPLES = ["plain", "snow", "wind", "windB", "none"];
const sheetName = (who, dress, apple) => who + (dress ? `_${dress}` : "") + (apple ? `_${apple}` : "");
const art = (frames, o) => ({ frames, pal: CAL_PAL, ...o });
// painted on first use: the frames of a sheet are made when it is asked for
const lazyFrames = (make) => { let v = null; return { get frames() { return v || (v = make()); }, pal: CAL_PAL }; };
const snowOf = (make) => { let v = null; return { get frames() { return v || (v = snowTop(make(), { rel: true, maxRow: 2 })); }, pal: SNOW_PAL, ring: false }; };
const ART = {};
for (const who of Object.keys(KIDS)) {
  for (const dress of DRESS) {
    for (const apple of who === "smallest" ? APPLES : [null]) ART[sheetName(who, dress, apple)] = lazyFrames(() => kidSheet(who, dress, apple === "none" ? null : apple));
    ART[`${sheetName(who, dress)}_cap`] = snowOf(() => kidSheet(who, dress, null));
  }
}
for (const who of Object.keys(BIGS)) for (const dress of ["", "hot"]) ART[sheetName(who, dress)] = lazyFrames(() => bigSheet(who, dress));
for (const [name, [col, shade]] of Object.entries(DOORS)) {
  ART[`house_${name}`] = art([0, 1, 2].map((f) => cottage(f, col, shade)));
  ART[`frame_${name}`] = art([0, 1, 2].map((f) => frameOnly(f, col, shade)));
}
Object.assign(ART, {
  apple: art(["plain", "snow", "wind", "windB"].map((k) => APPLE_ROWS[k])),
  note: { frames: [padTo(NOTE, 6)], pal: { ...CAL_PAL, o: "#ffffff" } }, cloud: { frames: [CLOUD], pal: CLOUD_PAL },
  coin: art([COIN]), bread: art([BREAD]), bit: art([BIT]), bit2: art([BIT2]), crumb: art([CRUMB]), drop: art([DROP], { ring: false }),
  sparrow: art(SPARROW), lamp: art([LAMP]),
  snowRoof: { frames: [roofCover(false)], pal: SNOW_PAL, ring: false }, frost: { frames: [roofCover(true)], pal: CAL_PAL, ring: false },
  ghost: art([GHOST], { ring: false }),
  wall: art([WALL(false), WALL(true)]),
});
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = { dawn: ["setout"], morning: ["round", "share"] };
const sceneOf = (ctx) => SCENES[ctx.phase] || [];
// The scene of this sequence, from what the date has seen: n morning
// sequences begun, doors rounds begun.
function turnOf(phase, st = {}) {
  if (phase === "dawn") return { scene: "setout", door: "home" };
  if (phase !== "morning") return { scene: null, door: null };
  const n = st.n || 0, doors = st.doors || 0;
  return n % 3 === 2 ? { scene: "share", door: null } : { scene: "round", door: doors % 2 ? "green" : "blue" };
}
function planOf(ctx, st) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", wet = f === "rain" || storm;
  const hot = !wet && f !== "snow" && ctx.temperature >= 25;
  const windy = storm || ctx.condition === "windy" || ctx.condition === "windy-variant";
  return {
    ...turnOf(ctx.phase, st),
    dress: wet ? "hood" : hot ? "hot" : windy ? "wind" : "",
    apple: f === "snow" ? "snow" : windy || storm ? "wind" : "plain",
    wet, storm, hot, windy, snow: f === "snow", fog: f === "fog", freezing: ctx.band === "freezing",
    gap: storm ? 22 : 26,
  };
}
// The stage on a card of w px: none, a door frame, or the cottage.
const stageOf = (w) => (w >= 240 ? "house" : w >= 170 ? "frame" : null);

// Test switch (the browser tests set it before the card starts): the marks
// the date has, so a later sequence plays first.
const FORCE = { st: null };

// the smallest's actor name, written out for the self-test's conformance check
const SMALLEST = { name: "smallest" };

// ---- little helpers on the page
const KID_PX = KID_W + 2, BIG_PX = BIG_W + 2; // a figure's middle in its box
// the screen point of an art pixel (col, row) of a figure's frame
// a point of a figure's art where it is now, also halfway through a walk
const spot = (a, col, row) => {
  const now = a.who ? actorAt(a.el) : null;
  return onActor(now ? { ...a, x: now.x, y: now.y } : a, [(col + 1) * 2 + 1, (row + 1) * 2 - 1]);
};
// how far ahead of a figure's middle the hand of a pose is, and how high its row
const HAND = { sprig: { dx: 10, up: 14 } };
// The shoulder row of a figure, standing or sitting.
const shoulder = (k, H, sit) => (sit ? H - 6 : H - 1 - k.L) - k.T + 2;
// The middle of a hand [dx, dy] in a figure's box, px.
const handAt = (W, sy, [dx, dy]) => [W + 2 + 2 * dx + 2, 2 * (sy + dy + 2)];
// Put a worn coin or bread into that hand: the bread sits on it.
function inPalm(el, sp, [x, y], bread, out = 1) {
  el.style.left = `${Math.round(x - sp.w / 2 + (bread ? out : 0))}px`;
  el.style.top = `${Math.round(y - (bread ? sp.h - 4 : sp.h / 2))}px`;
}

// What a child wears and holds, on the figure too.
function wears(a, dress, apple) {
  a.dress = a.el.dataset.dress = dress;
  a.apple = apple;
  if (apple) a.el.dataset.apple = apple;
}
function kid(X, who, o = {}) {
  const { C, S, run, P, look } = X;
  const dress = P.dress, apple = who === "smallest" ? o.apple || P.apple : null;
  const a = C.actor(S[sheetName(who, dress, apple)], who, {
    speed: X.speed, cycle: 520,
    dress: (el) => {
      LOOKS.dress(run, el, look, {});
      if (P.snow) run.wear(el, S[`${sheetName(who, dress)}_cap`], null, null, "snow");
    },
  });
  a.who = who;
  wears(a, dress, apple);
  return a;
}
// Which way a figure faces also says which way its hair, scarf and sprig
// stream: one wind, to the screen's right.
function turn(X, a, dir, frame) {
  const { C, S, P } = X;
  if (P.dress === "wind" || (a.apple && P.apple === "wind" && a.apple !== "none")) {
    const dress = a.dress === "wind" || a.dress === "windB" ? (dir > 0 ? "wind" : "windB") : a.dress;
    wears(a, dress, a.apple && a.apple !== "none" ? (dir > 0 ? "wind" : "windB") : a.apple);
    C.swap(a, S[sheetName(a.who, a.dress, a.apple)]);
  }
  C.pose(a, frame, dir);
}
function hasApple(X, a, apple) {
  wears(a, a.dress, apple);
  X.C.swap(a, X.S[sheetName(a.who, a.dress, apple)]);
}
// Fade in standing, or out.
function fade(X, a, on, ms = 550) {
  const at = X.C.at(a, a.x, a.y);
  return X.C.move(a.el, [{ ...at, opacity: on ? 0 : 1 }, { ...at, opacity: on ? 1 : 0 }], ms);
}
async function enter(X, a, x, y, d = 1, frame = F.stand) {
  a.el.style.opacity = "0";
  X.C.place(a, x, y, d);
  turn(X, a, d, frame);
  return $(fade(X, a, true));
}
async function walk(X, a, x, frame = F.stand, dir) {
  const d = Math.sign(x - a.x) || a.d;
  turn(X, a, d, -1);
  await $(X.C.walk(a, X.leg, x));
  turn(X, a, dir || d, frame);
  return true;
}
const hold = (X, a, frame, ms, dir) => $(X.C.hold([[a, frame, dir == null ? a.d : dir]], ms));
const unmount = (el) => el && el.remove();

// ---- breath, notes, drops
function puffAt(X, a, row) {
  const p = spot(a, (a.who in KIDS ? KID_W : BIG_W) / 2 + 6, row);
  rise(X.run, X.run.stage, X.S.cloud, p.x + a.d * 3, p.y + 5, { clear: true, up: 3, dx: a.d * 9, ms: 1200, cls: "cal-breath", hold: 0.6 });
}
const mouthRow = (a) => (a.who === "smallest" ? 17 : a.who === "sister" ? 13 : a.who === "brother" ? 14 : 9);
function breathe(X, list) {
  if (X.P.freezing) for (const a of list) if (a.el.isConnected && a.el.style.opacity !== "0") puffAt(X, a, mouthRow(a));
}
function note(X, a, delay) {
  const p = spot(a, KID_W / 2 + 4, a.who === "smallest" ? 8 : 4);
  rise(X.run, X.run.stage, X.S.note, p.x, p.y, { clear: true, up: 24, dx: 6, ms: 1500, delay, cls: "cal-note" });
}
// Where the apple's left column and top row are in a frame of the smallest.
const appleAt = (frame) => (frame === F.high ? [6, 5] : frame === F.low ? [5, 12] : frame === F.mid ? [5, 9] : [4, 11]);
// The frame a figure shows now.
const frameNow = (a) => {
  const img = a.el.querySelector(".fr img"), t = img && getComputedStyle(img).transform;
  return t && t !== "none" ? Math.round(-new DOMMatrixReadOnly(t).m41 / a.el.offsetWidth) : 0;
};
// Rain: drops running off the sprig's leaves, on both sides, while the scene
// lasts. at: the apple's corner in a's art, now.
function dripping(X, a, at = () => (a.apple && a.apple !== "none" ? appleAt(frameNow(a)) : null)) {
  if (!X.P.wet) return;
  safe(async () => {
    for (let i = 0; ; i++) {
      await $(X.C.wait(230));
      if (!a.el.isConnected) return true;
      const c = at();
      if (!c || a.el.style.opacity === "0") continue;
      // a kid's apple is placed from the figure's middle column
      const p = spot(a, (a.who ? KID_W / 2 : 0) + c[0] + (i % 2 ? 6 : 1), c[1] + 1);
      const el = frameEl(X.S.drop, 0, p.x - X.S.drop.w / 2, p.y, { cls: "cal-drop" });
      X.run.stage.appendChild(el);
      el.style.zIndex = "6";
      const dx = i % 2 ? 6 : -4;
      X.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: `translate(${dx}px,2px)`, opacity: 1, offset: 0.4 }, { transform: `translate(${dx * 2}px,20px)`, opacity: 0.8 }],
        { duration: 800, easing: "ease-in", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
    }
  });
}
function idleBreath(X, list) {
  if (!X.P.freezing) return;
  safe(async () => { while (!X.C.done) { await $(X.C.wait(2400)); breathe(X, list()); } return true; });
}

// ---- the cards' things
const HOUSE_DECOR = { id: "cal-house" }, WALL_DECOR = { id: "cal-wall" };
function houseDecor(X, card, stage, door, centre, frame) {
  const { run, S } = X, sp = S[`${stage}_${door}`];
  const d = run.decorate({
    id: HOUSE_DECOR.id, zone: "centre-top", at: (centre - card.l) / card.width, slide: false,
    w: sp.w, h: sp.h, sink: 2, pick: onCardEl(card.el), data: { f: frame },
    draw: (box) => {
      const c = box.ctx || {}, f = box.data.f;
      let html = "";
      if (c.family === "fog" && stage === "house") html += frameHtml(S.ghost, 0, -S.ghost.w + 8, box.h - S.ghost.h, { style: "opacity:.55", attrs: 'data-cal="next"' });
      if (f === 2) html += glowHtml(70, sp.w / 2, sp.h * 0.62);
      html += frameHtml(sp, f, 0, 0, { attrs: `data-cal="door" data-door="${door}" data-open="${f}"` });
      if (stage === "house" && c.family === "snow") html += frameHtml(S.snowRoof, 0, 0, 0, { attrs: 'data-cal="snow"' });
      else if (stage === "house" && c.band === "freezing") html += frameHtml(S.frost, 0, 0, 0, { attrs: 'data-cal="frost"' });
      if (c.family === "fog") {
        const top = stage === "house" ? DOOR_Y * 2 - 8 : -6;
        html += glowHtml(34, sp.w / 2, top + 6) + frameHtml(S.lamp, 0, sp.w / 2 - S.lamp.w / 2, top, { attrs: 'data-cal="lamp"' });
      }
      box.el.innerHTML = html;
    },
    grow: fadeIn, leave: fadeOut,
  });
  return d;
}
const openDoor = (X, d, f) => $(fadeFrame(X.run, d, f, 700));
async function closeHouse(X, d) {
  const box = firstBox(d);
  if (box && box.el) await $(X.C.move(box.el, [{ opacity: 1 }, { opacity: 0 }], 900));
  return true;
}

// ---- the round
// The grown-up in the doorway: fades in, listens or yawns, gives, bends to
// the sprig.
async function roundScene(X, card, stage) {
  const { C, S, run, P, door } = X, narrow = stage === "frame";
  const w = card.width, y = X.leg.y;
  // s: where the smallest sings; the door's middle is 40 px on
  const s = narrow ? card.l + Math.max(68, Math.min(w * 0.55, w - 66)) : card.l + Math.max(84, Math.min(w * 0.55, w - 82));
  const centre = s + 40, gap = P.gap;
  X.speed = Math.max(52, (s - card.l) / 5) * (P.storm ? 1.3 : 1);
  const d = houseDecor(X, card, stage, door, centre, 0);
  const green = door === "green";
  const names = narrow ? ["sister"] : green ? ["brother", "sister"] : ["sister", "brother"];
  const small = kid(X, SMALLEST.name);
  const others = Object.fromEntries(names.map((n) => [n, kid(X, n)]));
  const taker = narrow ? others.sister : others[green ? "sister" : "brother"];
  const third = narrow ? null : others[green ? "brother" : "sister"];
  const knocker = others.brother || others.sister;
  const all = [small, ...Object.values(others)];
  const X2 = s - gap, X3 = s - 2 * gap - 12, back2 = s - gap - 10, start = card.l + 14;
  idleBreath(X, () => all);
  dripping(X, small);
  // in at the card's end, one after another; the knocker first
  const come = async (a, to, lag) => {
    if (lag) await $(C.wait(lag));
    await enter(X, a, start, y);
    return walk(X, a, to);
  };
  const rest = all.filter((a) => a !== knocker && a !== small).concat(small);
  const coming = safe(() => come(knocker, s + 2, 0));
  // the others stop short until he has knocked
  const waits = rest.map((a, i) => safe(() => come(a, Math.max(start, a === small ? s - 34 : s - 68), 900 * (i + 1) + (a === small ? 500 : 0))));
  await $(coming);
  await $(C.wait(250));
  for (let i = 0; i < 3; i++) { await hold(X, knocker, F.knock, 220, 1); await hold(X, knocker, F.knock2, 180, 1); }
  C.pose(knocker, F.stand, 1);
  for (const p of waits) await $(p);
  // he steps back into the row, the smallest goes to the front (walking past,
  // the smallest in front of the others)
  small.el.style.zIndex = "3";
  const back = knocker === taker ? X2 : X3;
  await Promise.all([
    walk(X, knocker, back, F.stand, 1),
    walk(X, small, s),
    ...all.filter((a) => a !== knocker && a !== small).map((a) => walk(X, a, a === taker ? X2 : X3, F.stand, 1)),
  ]);
  // beat 2: the song
  X.beat("sing");
  const bigs = all.filter((a) => a !== small);
  await hold(X, small, F.mid, 250, 1);
  C.pose(small, F.high);
  const lean = (on) => { if (P.storm) for (const a of bigs) a.el.sq.style.cssText = on ? "transform:rotate(-9deg);transform-origin:50% 100%" : ""; };
  lean(true);
  const sing = async (lines) => {
    for (let i = 0; i < lines; i++) {
      bigs.forEach((a, j) => note(X, a, j * 260));
      note(X, small, 520);
      breathe(X, all);
      await $(C.hold([...bigs.map((a) => [a, [F.sing, F.stand], 1]), [small, F.high, 1]], 1300, 560));
    }
    return true;
  };
  await sing(P.storm ? 3 : 4);
  lean(false);
  bigs.forEach((a) => C.pose(a, F.stand));
  if (P.storm) { await hold(X, small, F.mid, 200); C.pose(small, F.stand); }
  // beat 3: the door opens
  const who = green ? "woman" : "farmer";
  await openDoor(X, d, 1);
  const giver = C.actor(S[sheetName(who, P.hot ? "hot" : "")], who, { speed: 40, cycle: 560 });
  giver.who = who;
  giver.el.style.zIndex = "1";
  small.el.style.zIndex = "3";
  const gx = centre - 2;
  giver.el.style.opacity = "0";
  C.place(giver, gx, y, -1);
  C.pose(giver, BF.stand, -1);
  await $(fade(X, giver, true));
  X.beat("open");
  if (P.snow) {
    // the smallest blows the snow off the sprig
    await hold(X, small, F.stand, 500);
    await hold(X, small, F.blow, 600);
    const p = spot(small, KID_W / 2 + 8, 13);
    puff(run, p.x, p.y, { n: 8, spread: 18, dx: 10 });
    hasApple(X, small, "plain");
    await hold(X, small, F.blow, 400);
    C.pose(small, F.stand);
  } else C.pose(small, P.storm ? F.stand : F.mid);
  if (green) {
    await hold(X, giver, BF.yawn, 1900);
    for (let i = 0; i < 2; i++) {
      bigs.forEach((a, j) => note(X, a, j * 300));
      breathe(X, [...all, giver]);
      await $(C.hold([...bigs.map((a) => [a, [F.sing, F.stand], 1]), [giver, [BF.sing, BF.stand], -1]], 1300, 560));
    }
  } else {
    await hold(X, giver, BF.listen, 700);
    for (let i = 0; i < 2; i++) {
      bigs.forEach((a, j) => note(X, a, j * 300));
      breathe(X, all);
      await $(C.hold([...bigs.map((a) => [a, [F.sing, F.stand], 1]), [giver, [BF.beatA, BF.beatB, BF.beatA, BF.beatB], -1]], 1300, 320));
    }
  }
  bigs.forEach((a) => C.pose(a, F.stand));
  C.pose(small, F.stand);
  // beat 4: the gift. The three keep their places; the giver leans over the
  // smallest's head to the second in the row, with the gift in the hand.
  const gAt = s + 32, sp = green ? S.bread : S.coin, look4 = green ? "bread" : "coin";
  const sy = shoulder(BIGS[who], BIG_H), tk = KIDS[taker.who], tsy = shoulder(tk, KID_H);
  const theirs = (hand) => handAt(BIG_W, sy, hand);
  const hold4 = (a, W, at) => { const el = wearFrame(a.el, sp, 0, 0, look4); inPalm(el, sp, at, green, a === giver ? 7 : 1); return el; };
  let thing;
  if (green) {
    // back inside for it, and out again holding it in both hands
    await $(fade(X, giver, false, 400));
    C.place(giver, gAt, y, -1);
    C.pose(giver, BF.tray, -1);
    thing = hold4(giver, BIG_W, theirs(TRAY));
    await $(C.wait(500));
    await $(fade(X, giver, true));
    await $(C.wait(700));
  } else {
    await $(C.walk(giver, null, gAt, 30));
    C.pose(giver, BF.pocket, -1);
    await $(C.wait(500));
    thing = hold4(giver, BIG_W, theirs([1, 3]));
    await $(C.wait(900));
  }
  const takeFrame = P.storm ? F.takeNear : F.take;
  taker.el.style.zIndex = "4";
  for (let i = 0; i < LEANS.length; i++) {
    C.pose(giver, BF.lean1 + i, -1);
    inPalm(thing, sp, theirs(LEANS[i].hand), green, 7);
    if (i < LEANS.length - 1) await $(C.wait(380));
  }
  X.beat("gift");
  // held out to be seen first; then the child's hand comes up for it
  await $(C.wait(900));
  C.pose(taker, takeFrame, 1);
  const mine = hold4(taker, KID_W, handAt(KID_W, tsy, [P.storm ? TAKE.near : TAKE.dx, TAKE.row - tsy]));
  unmount(thing);
  await $(C.wait(900));
  for (let i = LEANS.length - 2; i >= 0; i--) { C.pose(giver, BF.lean1 + i, -1); await $(C.wait(250)); }
  C.pose(giver, BF.stand, -1);
  // down with the hand, into the pocket, into the bag
  C.pose(taker, F.reach, 1);
  inPalm(mine, sp, handAt(KID_W, tsy, [7, -1]), green);
  await $(C.wait(450));
  C.pose(taker, F.pocket);
  inPalm(mine, sp, handAt(KID_W, tsy, [-4, 4]), green);
  X.beat("away");
  await $(C.wait(900));
  unmount(mine);
  await $(C.wait(300));
  C.pose(taker, F.stand, 1);
  taker.el.style.zIndex = "";
  // beat 5: the giver bends to the sprig
  await $(C.walk(giver, null, s + 17 + 2 * HAND.sprig.dx + 2, 30));
  giver.el.style.zIndex = "4";
  C.pose(giver, BF.bend, -1);
  X.beat("touch");
  await $(C.wait(2200));
  C.pose(giver, BF.stand, -1);
  giver.el.style.zIndex = "1";
  await $(C.walk(giver, null, gx, 30));
  C.pose(giver, BF.stand, -1);
  // beat 6: a wave, and on; the door shuts
  X.beat("wave");
  await $(C.hold(bigs.map((a) => [a, [F.wave, F.wave2], 1]), 1400, 300));
  bigs.forEach((a) => C.pose(a, F.stand));
  C.pose(giver, BF.wave, -1);
  await $(C.wait(500));
  await $(fade(X, giver, false));
  giver.el.remove();
  await openDoor(X, d, 0);
  await walkOff(X, [small, ...[taker, third].filter(Boolean)], card.r - 16);
  await closeHouse(X, d);
  return true;
}
// Off at the other end, the front one first: each walks there and fades.
async function walkOff(X, list, end) {
  const { C } = X, dir = Math.sign(end - list[0].x) || 1;
  const speed = Math.max(X.speed, Math.abs(end - list[list.length - 1].x) / 6);
  await Promise.all(list.map(async (a, i) => {
    // the apple needs more room behind the one in front of it
    await $(C.wait(i * 500 + (i && list.findIndex((q) => q.apple) <= i && list.some((q) => q.apple) ? 700 : 0)));
    a.speed = speed;
    const x = dir > 0 ? Math.max(a.x, end) : Math.min(a.x, end);
    await walk(X, a, x, F.stand);
    await $(fade(X, a, false, 450));
    a.el.remove();
  }));
  return true;
}

// ---- setting out (dawn)
async function setoutScene(X, card, stage) {
  const { C, S, run, P } = X, narrow = stage === "frame", y = X.leg.y;
  const centre = card.l + (narrow ? 30 : 42);
  X.speed = Math.max(48, card.width / 8) * (P.storm ? 1.3 : 1);
  const d = houseDecor(X, card, stage, "home", centre, 0);
  await openDoor(X, d, 2);
  X.beat("light");
  const mum = C.actor(S.mother, "mother", { speed: 36, cycle: 560 });
  mum.who = "mother";
  mum.el.style.zIndex = "1";
  mum.el.style.opacity = "0";
  C.place(mum, centre, y, 1);
  C.pose(mum, BF.stand, 1);
  const step = centre + (narrow ? 44 : 50); // where the apple stands
  const sis = kid(X, "sister"), bro = narrow ? null : kid(X, "brother"), small = kid(X, "smallest", { apple: "none" });
  const bigs = [bro, sis].filter(Boolean);
  const places = narrow ? [step + 40] : [step + 40, step + 66];
  idleBreath(X, () => [...bigs, small]);
  // the sister and the brother come out
  const outs = [...bigs].reverse(); // the sister first, to the far place
  for (let i = 0; i < outs.length; i++) {
    const a = outs[i];
    await enter(X, a, centre, y);
    await walk(X, a, places[places.length - 1 - i], F.stand, -1);
  }
  // the mother sets the apple on the step
  C.place(mum, centre + 4, y, 1);
  C.pose(mum, BF.carry, 1);
  await $(fade(X, mum, true));
  await $(C.wait(500));
  await $(C.walk(mum, null, step - 21, 36));
  C.pose(mum, BF.set, 1);
  X.beat("set");
  await $(C.wait(900));
  const apple = C.actor(S.apple, "calennig");
  apple.el.style.zIndex = "2";
  C.pose(apple, ["plain", "snow", "wind"].indexOf(P.apple), 1);
  C.place(apple, step, y, 1);
  C.pose(mum, BF.stand, 1);
  await $(C.wait(300));
  await walk(X, mum, centre, BF.stand, 1);
  X.beat("stands");
  await $(C.wait(700));
  // the smallest comes out, past his mother, walks once round the apple
  await walk(X, mum, centre - (narrow ? 14 : 20), BF.stand, 1);
  small.el.style.zIndex = "3";
  await enter(X, small, centre + 2, y);
  small.speed = 30;
  X.beat("round");
  await walk(X, small, step - 20);
  small.el.style.zIndex = "1";
  await walk(X, small, step + 14); // behind it
  small.el.style.zIndex = "3";
  await $(C.wait(400));
  await walk(X, small, step - 18, F.stand, 1); // and in front, back again
  // picks it up with both hands
  turn(X, small, 1, F.low);
  await $(C.wait(500));
  apple.el.remove();
  hasApple(X, small, P.apple);
  await $(C.wait(700));
  turn(X, small, 1, F.stand);
  dripping(X, small);
  X.beat("picked");
  if (P.snow) {
    await hold(X, small, F.blow, 700);
    const p = spot(small, KID_W / 2 + 8, 13);
    puff(run, p.x, p.y, { n: 8, spread: 18, dx: 10 });
    hasApple(X, small, "plain");
    await hold(X, small, F.blow, 300);
  }
  // the sister holds out a hand for it; he turns away
  await $(C.wait(300));
  const first = bigs.reduce((a, b) => (a.x < b.x ? a : b));
  turn(X, first, -1, F.reach);
  await $(C.wait(700));
  turn(X, small, -1, F.turn);
  X.beat("mine");
  await $(C.wait(1200));
  turn(X, first, -1, F.stand);
  turn(X, small, 1, F.stand);
  await $(C.wait(400));
  // they go; she waves
  C.pose(mum, BF.wave, 1);
  X.beat("go");
  const going = [...bigs].sort((a, b) => b.x - a.x).concat(small);
  const gone = safe(() => walkOff(X, going, card.r - 16));
  for (let i = 0; i < 6; i++) await hold(X, mum, i % 2 ? BF.wave2 : BF.wave, 350);
  await $(gone);
  C.pose(mum, BF.stand, 1);
  await walk(X, mum, centre, BF.stand, 1);
  await $(fade(X, mum, false, 700));
  await openDoor(X, d, 0);
  X.beat("shut");
  await $(C.wait(900));
  await closeHouse(X, d);
  return true;
}

// ---- the bread on the wall
async function shareScene(X, card) {
  const { C, S, run, P } = X, narrow = card.width < 240, y = X.leg.y;
  const wall = S.wall, mid = card.l + Math.max(wall.w / 2 + 8, Math.min(card.width * 0.55, card.width - wall.w / 2 - 20)), left = mid - wall.w / 2;
  X.speed = Math.max(52, (mid - card.l) / 5);
  const d = run.decorate({
    id: WALL_DECOR.id, zone: "centre-top", at: (mid - card.l) / card.width, slide: false, w: wall.w, h: wall.h, sink: 2, pick: onCardEl(card.el),
    draw: (box) => { box.el.innerHTML = frameHtml(wall, box.ctx && box.ctx.family === "snow" ? 1 : 0, 0, 0, { attrs: 'data-cal="wall"' }); },
    grow: fadeIn, leave: fadeOut,
  });
  const bro = narrow ? null : kid(X, "brother"), sis = kid(X, "sister"), small = kid(X, "smallest");
  const seats = { brother: left + 14, sister: left + 46, smallest: left + 78 };
  const appleX = left + 110, all = [bro, sis, small].filter(Boolean);
  const start = card.l + 14, seatY = y;
  dripping(X, small);
  idleBreath(X, () => all);
  // the smallest first: he goes farthest
  const order = [small, sis, bro].filter(Boolean);
  await Promise.all(order.map(async (a, i) => {
    await $(C.wait(i * 1100));
    await enter(X, a, start, y);
    await walk(X, a, a === small ? appleX - 16 : seats[a.who]);
    if (a !== small) { C.place(a, a.x, seatY, 1); turn(X, a, 1, F.sit); }
    return true;
  }));
  // the apple goes onto the wall out of his hands, and he sits beside it
  const top = y - wall.h + 6;
  turn(X, small, 1, F.stand);
  await $(C.wait(300));
  const apple = C.actor(S.apple, "calennig");
  apple.el.style.zIndex = "2";
  C.pose(apple, ["plain", "snow", "wind"].indexOf(P.apple), 1);
  apple.el.style.opacity = "0";
  C.place(apple, small.x + 17, y - 2, 1);
  apple.el.style.opacity = "1";
  hasApple(X, small, "none");
  turn(X, small, 1, F.sitReach);
  await $(C.move(apple.el, [C.at(apple, apple.x, apple.y), C.at(apple, appleX, top)], 700));
  C.place(apple, appleX, top, 1);
  dripping(X, apple, () => (apple.el.style.opacity === "0" ? null : [0, 0]));
  turn(X, small, 1, F.stand);
  await walk(X, small, seats.smallest);
  turn(X, small, 1, F.sit);
  X.beat("seated");
  await $(C.wait(700));
  // the sister takes the bread out of her bag and breaks it in three
  turn(X, sis, 1, F.pocket);
  await $(C.wait(500));
  turn(X, sis, 1, F.sitHold);
  const lap = [KID_PX + 8, KID_H * 2 - 14];
  const loaf = wearFrame(sis.el, S.bread, lap[0] - S.bread.w / 2 + 4, lap[1] - 8, "bread");
  X.beat("bread");
  await $(C.wait(1500));
  unmount(loaf);
  const mine = wearFrame(sis.el, S.bit2, lap[0] - 8, lap[1] - 6, "bit");
  const his = wearFrame(sis.el, S.bit, lap[0] + 6, lap[1] - 8, "bit-big");
  const other = bro ? wearFrame(sis.el, S.bit2, lap[0] - 2, lap[1] - 2, "bit") : null;
  await $(C.wait(1100));
  // the biggest piece of cheese to the smallest
  turn(X, sis, 1, F.sitReach);
  turn(X, small, -1, F.sitReach);
  const meet = (seats.sister + seats.smallest) / 2;
  his.style.left = `${Math.round(KID_PX + (meet - sis.x) - S.bit.w / 2)}px`;
  his.style.top = `${KID_H * 2 - 18}px`;
  await $(C.wait(600));
  const got = wearFrame(small.el, S.bit, KID_PX + (small.x - meet) - S.bit.w / 2, KID_H * 2 - 18, "bit-big");
  unmount(his);
  await $(C.wait(300));
  turn(X, small, 1, F.sitHold);
  got.style.left = `${lap[0] - 4}px`;
  got.style.top = `${lap[1] - 6}px`;
  if (bro) {
    turn(X, sis, -1, F.sitReach);
    turn(X, bro, 1, F.sitReach);
    const m2 = (seats.sister + seats.brother) / 2;
    other.style.left = `${Math.round(KID_PX + (sis.x - m2) - 5)}px`;
    other.style.top = `${KID_H * 2 - 17}px`;
    await $(C.wait(600));
    const b = wearFrame(bro.el, S.bit2, KID_PX + (m2 - bro.x) - 5, KID_H * 2 - 17, "bit");
    unmount(other);
    await $(C.wait(300));
    turn(X, bro, 1, F.sitHold);
    b.style.left = `${lap[0] - 4}px`;
    b.style.top = `${lap[1] - 6}px`;
  }
  turn(X, sis, 1, F.sitHold);
  await $(C.wait(700));
  // a crumb, laid before the apple
  const crumbX = appleX - 13;
  turn(X, small, 1, F.sitReach);
  const bit = wearFrame(small.el, S.crumb, KID_PX + 16, KID_H * 2 - 24, "crumb");
  await $(C.wait(700));
  const crumb = C.actor(S.crumb, "crumb");
  crumb.el.style.zIndex = "4";
  C.place(crumb, small.x + 18, y - 17, 1);
  unmount(bit);
  await $(C.move(crumb.el, [C.at(crumb, crumb.x, crumb.y), C.at(crumb, crumbX, top)], 600));
  C.place(crumb, crumbX, top, 1);
  turn(X, small, 1, F.sitHold);
  X.beat("crumb");
  await $(C.wait(500));
  // a sparrow comes for it
  const bird = C.actor(S.sparrow, "sparrow");
  bird.el.style.zIndex = "5";
  const birdX = crumbX - 1, from = { x: card.r - 16, y: y - 56 };
  C.place(bird, from.x, from.y, -1);
  C.pose(bird, { from: 2, n: 2, ms: 240 }, -1);
  await $(C.move(bird.el, [{ ...C.at(bird, from.x, from.y), opacity: 0 }, { ...C.at(bird, (from.x + birdX) / 2, top - 30), opacity: 1 }, { ...C.at(bird, birdX + 8, top), opacity: 1 }], 1300, "ease-out"));
  C.place(bird, birdX + 8, top, -1);
  C.pose(bird, 0);
  X.beat("sparrow");
  await $(C.wait(600));
  for (let i = 0; i < 2; i++) { C.pose(bird, 1); await $(C.wait(300)); C.pose(bird, 0); await $(C.wait(300)); }
  crumb.el.remove();
  C.pose(bird, 4);
  X.beat("taken");
  await $(C.wait(900));
  C.pose(bird, { from: 2, n: 2, ms: 240 }, 1);
  await $(C.move(bird.el, [{ ...C.at(bird, birdX + 8, top), opacity: 1 }, { ...C.at(bird, birdX + 40, top - 40), opacity: 1, offset: 0.6 }, { ...C.at(bird, birdX + 80, top - 56), opacity: 0 }], 1100));
  bird.el.remove();
  await $(C.wait(700));
  // they eat it up: each piece to the mouth, then chewed
  const pieces = all.map((a) => [a, a.el.fl.querySelector('[data-look^="bit"]')]).filter(([, el]) => el);
  for (const [a, el] of pieces) {
    turn(X, a, 1, F.eat);
    inPalm(el, S.bit2, handAt(KID_W, shoulder(KIDS[a.who], KID_H, true), [3, -3]));
  }
  X.beat("eat");
  await $(C.wait(800));
  for (const [, el] of pieces) el.remove();
  for (let i = 0; i < 4; i++) {
    for (const [a] of pieces) turn(X, a, 1, i % 2 ? F.eat : F.sit);
    await $(C.wait(300));
  }
  // down again, the apple back into both hands, and on
  turn(X, small, 1, F.stand);
  await walk(X, small, appleX - 16);
  turn(X, small, 1, F.sitReach);
  await $(C.move(apple.el, [C.at(apple, appleX, top), C.at(apple, small.x + 17, y - 2)], 700));
  apple.el.remove();
  hasApple(X, small, P.apple);
  turn(X, small, 1, F.stand);
  for (const a of [bro, sis].filter(Boolean)) turn(X, a, 1, F.stand);
  await $(C.wait(300));
  await walkOff(X, [small, sis, bro].filter(Boolean), card.r - 16);
  const box = firstBox(d);
  if (box && box.el) await $(C.move(box.el, [{ opacity: 1 }, { opacity: 0 }], 800));
  return true;
}

// ---- no card: in file along the bottom of the screen
async function fileScene(X) {
  const { C, P } = X, y = innerHeight - 2, mid = innerWidth / 2;
  X.speed = Math.max(56, innerWidth / 12) * (P.storm ? 1.3 : 1);
  const order = ["sister", "smallest", "brother"].map((n) => kid(X, n));
  const small = order[1];
  idleBreath(X, () => order);
  dripping(X, small);
  // the smallest in the middle, with room ahead of him for the apple
  const back = [0, P.gap + 26, 2 * P.gap + 26];
  order.forEach((a, i) => { C.place(a, -30 - back[i], y, 1); });
  const to = (i) => mid + 34 - back[i];
  await Promise.all(order.map((a, i) => walk(X, a, to(i))));
  X.beat("sing");
  C.pose(small, F.high);
  const bigs = [order[0], order[2]];
  for (let i = 0; i < 3; i++) {
    order.forEach((a, j) => note(X, a, j * 260));
    breathe(X, order);
    await $(C.hold([...bigs.map((a) => [a, [F.sing, F.stand], 1]), [small, F.high, 1]], 1300, 560));
  }
  C.pose(small, F.stand);
  await Promise.all(order.map((a, i) => walk(X, a, innerWidth + 110 - back[i])));
  return true;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "calDate", FORCE.st ? { st: { ...FORCE.st } } : {}), P = planOf(ctx, D.st);
  if (!P.scene) return run.sleep(2000);
  if (!(await run.settle(1500))) return;
  const cards = DECOR.forPass(run.owner);
  const wide = (min) => pickCard(cards, min, { room: 84 }) || upperCards(cards, min)[0] || null;
  const card = wide(240) || wide(P.scene === "share" ? 200 : 170);
  const look = LOOKS.of(ctx), X = { run, ctx, P, S, look, door: P.door, speed: 60 };
  X.beat = (name) => { run.stage.dataset.calBeat = name; };
  X.leg = card ? cardLeg(card, 1, 14) : null;
  if (card && P.scene === "share" && card.width < 200) X.leg = null;
  // what the date has seen, marked as the scene begins
  if (ctx.phase === "morning") {
    diaryMark(D, "n", (D.st.n || 0) + 1);
    if (P.scene === "round") diaryMark(D, "doors", (D.st.doors || 0) + 1);
  }
  run.stage.dataset.calScene = P.scene;
  await castPass(run, { legs: X.leg ? [X.leg] : null }, async (C) => {
    X.C = C;
    if (!X.leg) return fileScene(X);
    const stage = stageOf(card.width);
    if (P.scene === "setout") return setoutScene(X, card, stage);
    if (P.scene === "share") return shareScene(X, card);
    return roundScene(X, card, stage);
  });
  await run.sleep(900);
}

defineSeason({
  id: "calennig-gb",
  name: "Calennig",
  aka: ["Hel Calennig"],
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.fixed(1, 1),
  region: "Wales",
  // the calls are over by midday: dawn and morning only
  parts: { lead: { days: 0 }, day: { phases: ["dawn", "morning"] }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the smallest with the apple", select: '[data-sf-actor="smallest"]' },
    decor: { name: "the cottage door", id: "cal-house", min: 1 },
  },
  internals: { ART, sprites, KIDS, BIGS, F, BF, LEANS, TAKE, appleAt, shoulder, handAt, APPLE_ROWS, FORCE, kidSheet, bigSheet, planOf, sceneOf, turnOf, stageOf },
});
