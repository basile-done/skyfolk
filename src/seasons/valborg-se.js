// valborg-se: Valborg (Sweden, 30 April: all day the neighbours pile up the brush of the spring clearing; at dusk it is lit, a choir sings to the spring, and everybody finds that a fire warms only one side of you)
//
// The pile is one ember fire on a card, a third of the way along. The
// neighbours stand on its short side, the choir on its long side; in a wind
// all of them stand on the side the wind comes from (the right), and the
// flames lean left. Only brush burns and nothing stands on the pile. No
// umbrellas: in rain everybody wears a rain coat with the hood up, the two
// young singers their caps over the hoods. The fire is lit with a burning
// twig, and the piling up, the boy's twig and the embers are the show's own.

// ---- art
const VB_PAL = {
  ...PAL, ...EMBER,
  x: "#4d5261", G: "#b9bcc2", q: "#ac7650", m: "#7d3b34", R: "#d96a2b", z: "#2b3a66", Y: "#e8c45a", j: "#3f6f4a",
  c: "#8a6238", p: "#8c8780", h: "#c25a3a", i: "#e9edf3", f: "#d9c29a", t: "#6f8f4a", N: "#dbe7f7", J: "#a9bddc", L: "#ff9a2e",
};
const W = 18, H = 20, MID = 8;
// h hair, c coat, a sleeve, s skin, v scarf, l trousers, g hands, rc rain coat
const PEOPLE = {
  bass: { h: "k", c: "x", a: "k", s: "s", v: "r", l: "k", g: "s", rc: "u", ra: "z", beard: true, stout: true },
  alto: { h: "G", c: "u", a: "z", s: "s", v: "y", l: "x", g: "s", rc: "j", ra: "e", tall: true, long: true },
  red: { h: "R", c: "j", a: "e", s: "s", v: "v", l: "k", g: "s", rc: "x", ra: "k", young: true },
  curls: { h: "k", c: "d", a: "m", s: "q", v: "y", l: "z", g: "q", rc: "h", ra: "d", curls: true, young: true },
  old: { h: "i", c: "b", a: "a", s: "s", v: "p", l: "k", g: "a", rc: "c", ra: "b", tache: true },
  mother: { h: "a", c: "j", a: "e", s: "s", v: "h", l: "x", g: "s", rc: "t", ra: "j", long: true },
  boy: { h: "c", c: "y", a: "l", s: "s", v: "r", l: "u", g: "s", rc: "v", ra: "u", kid: true },
  lighter: { h: "Y", c: "z", a: "u", s: "s", v: "p", l: "k", g: "s", rc: "u", ra: "z", plait: true },
};
const POSES = ["STAND", "W1", "W2", "W3", "W4", "REACH", "BEHIND", "SH1", "SH2", "CLAP1", "CLAP2", "POINT", "BEND", "DRAG1", "DRAG2",
  "LAY", "CARRY1", "CARRY2", "HIGH", "NOD", "HOLD", "HOLDW", "HOLDNOD", "CAPUP", "CAPSET", "SLEEP", "FRONT", "SING", "LINK", "LINKSING", "FCLAP1", "FCLAP2"];
const F = Object.fromEntries(POSES.map((n, i) => [n, i]));
const LEGS = {
  stand: [[6, 6], [9, 9]], a: [[5, 3], [10, 12]], b: [[7, 8], [8, 7]], c: [[6, 4], [9, 11]], d: [[8, 7], [8, 9]],
};
const walkOf = { W1: "a", W2: "b", W3: "c", W4: "d", DRAG1: "a", DRAG2: "c", CARRY1: "a", CARRY2: "c", HOLDW: "a" };
// a student cap, its crown's top at row y, centred on column cx: white, a black band, and the black peak
// sticking out of the band (dir 1 ahead, -1 behind, 0 to the viewer)
function capOn(P, Hl, cx, y, dir) {
  Hl(cx - 2, cx + 2, y, "n");
  Hl(cx - 3, cx + 3, y + 1, "n");
  Hl(cx - 2, cx + 2, y + 2, "k");
  if (dir) Hl(Math.min(cx + dir * 3, cx + dir * 5), Math.max(cx + dir * 3, cx + dir * 5), y + 2, "k");
}
// One frame. o: cap "none" | "on" | "back" | "turn"; wear "coat" | "rain" | "hot"; tail -1 | 0 | 1 (the scarf in a wind); twig (the lighter's)
function figure(who, pose, o) {
  const p = PEOPLE[who], g = grid(W, H), [P, Hl, V] = pen(g), kid = !!p.kid;
  const front = POSES.indexOf(pose) >= F.FRONT, rain = o.wear === "rain", hot = o.wear === "hot";
  const coat = rain ? p.rc : hot ? "w" : p.c, sleeve = rain ? p.ra : hot ? "g" : p.a;
  const bend = pose === "BEND", nod = pose === "NOD" || pose === "HOLDNOD", sleep = pose === "SLEEP";
  const top = kid ? 6 : p.tall ? 0 : 1;
  const neck = top + 6, foot = H - 1, hip = kid ? 16 : 14;
  // legs and boots
  const legs = LEGS[walkOf[pose]] || LEGS.stand;
  legs.forEach(([x0, x1], i) => {
    for (let y = hip; y < foot; y++) {
      const x = Math.round(x0 + ((x1 - x0) * (y - hip)) / Math.max(1, foot - 1 - hip));
      Hl(x, x + 1, y, p.l);
    }
    Hl(x1, x1 + (front ? 1 : 2), foot, "k");
    if (front && i === 0) { P(x1 - 1, foot, "k"); P(x1 + 1, foot, "k"); }
  });
  // coat
  const lean = bend ? (kid ? 2 : 3) : sleep ? 1 : 0, drop = bend ? (kid ? 1 : 3) : 0;
  const shiv = pose === "SH1" ? 1 : pose === "SH2" ? -1 : 0;
  const wide = p.stout ? 1 : 0, l = (front ? 6 : 6) - wide, r = (front ? 10 : 10) + wide;
  for (let y = neck + 1 + drop; y <= hip - 1; y++) {
    const s = bend ? Math.max(0, lean - Math.floor((y - neck - 1 - drop) / 1.5)) : 0;
    Hl(l + s, r + s, y, coat);
    if (front && y > neck + 1) P(MID, y, hot ? "g" : sleeve);
  }
  if (!front && !hot) Hl(l, r, hip - 1, coat);
  // scarf (none in the heat)
  if (!hot) {
    const s = bend ? lean - 1 : 0;
    Hl(MID - 2 + s, MID + 2 + s, neck + drop, p.v);
    // a short end of the scarf, lifted by the wind and hanging again
    if (o.tail) { const t = o.tail, x = MID + t * 3; P(x, neck + drop, p.v); P(x, neck + drop + 1, p.v); P(x + t, neck + drop + 1, p.v); P(x + t, neck + drop + 2, p.v); }
    else if (front) V(MID + 1, neck + 1, neck + 3, p.v);
  }
  // head
  const hx = lean + (nod ? 2 : 0) + (sleep ? 1 : 0), hy = top + drop + (nod ? 2 : 0) + (sleep ? 1 : 0) + (pose === "SH1" || pose === "SH2" ? 1 : 0);
  const face = hy + 2, cx = MID + hx;
  Hl(cx - 2, cx + 2, hy, p.h); Hl(cx - 2, cx + 2, hy + 1, p.h);
  for (let y = face; y <= face + 3; y++) Hl(cx - 2, cx + 2, y, p.s);
  if (front) {
    V(cx - 3, hy + 1, face + 1, p.h); V(cx + 3, hy + 1, face + 1, p.h);
    P(cx - 1, face + 1, "k"); P(cx + 1, face + 1, "k");
    if (pose === "SING" || pose === "LINKSING") V(cx, face + 2, face + 3, "d");
    else P(cx, face + 3, "m");
    if (p.beard) { V(cx - 2, face + 2, face + 3, p.h); V(cx + 2, face + 2, face + 3, p.h); Hl(cx - 2, cx + 2, face + 4, p.h); }
    if (p.tache) { Hl(cx - 1, cx + 1, face + 2, "n"); }
    if (p.long) { V(cx - 3, face, neck + 1, p.h); V(cx + 3, face, neck + 1, p.h); }
    if (p.curls) { V(cx - 3, hy, face + 2, p.h); V(cx + 3, hy, face + 2, p.h); P(cx - 4, hy + 2, p.h); P(cx + 4, hy + 2, p.h); P(cx - 4, face + 2, p.h); P(cx + 4, face + 2, p.h); Hl(cx - 1, cx + 1, hy - 1, p.h); }
  } else {
    V(cx - 2, face, face + 1, p.h); V(cx - 3, hy + 1, face + 1, p.h);
    if (sleep) Hl(cx, cx + 1, face + 1, "a"); else P(cx + 1, face + 1, "k");
    P(cx + 3, face + 1, p.s);
    P(cx + 1, face + 3, "m"); P(cx + 2, face + 3, "m");
    if (p.beard) { Hl(cx - 2, cx + 3, face + 4, p.h); Hl(cx - 2, cx, face + 3, p.h); P(cx + 3, face + 3, p.h); }
    if (p.tache) Hl(cx + 1, cx + 3, face + 2, "n");
    if (p.long) V(cx - 3, face, neck + 1, p.h);
    if (p.curls) { V(cx - 3, hy, face + 3, p.h); V(cx - 4, hy + 1, face + 2, p.h); Hl(cx - 1, cx + 1, hy - 1, p.h); }
    if (p.plait && !rain) { V(cx - 3, face, neck, p.h); P(cx - 4, neck + 1, p.h); P(cx - 4, neck + 2, p.h); P(cx - 4, neck + 3, "r"); }
    if (p.plait && rain) { V(cx - 2, neck, neck + 3, p.h); }
  }
  if (rain) {
    Hl(cx - 2, cx + 2, hy - 1, coat); Hl(cx - 3, cx + 3, hy, coat); Hl(cx - 3, cx + (front ? 3 : 2), hy + 1, coat);
    V(cx - 3, hy + 1, neck, coat);
    // the child's hood has a point
    if (kid) { const t = front ? cx : cx - 2; P(t, hy - 2, coat); P(t - 1, hy - 2, coat); P(t - 1, hy - 3, coat); }
    if (front) V(cx + 3, hy + 1, neck, coat);
    else V(cx - 4, face, neck, coat);
  }
  if (o.cap && o.cap !== "none") capOn(P, Hl, cx, Math.max(0, hy - 1), front ? 0 : o.cap === "back" ? -1 : o.cap === "turn" ? 0 : 1);
  // arms
  const sh = neck + 2 + drop, sx = MID + (bend ? 2 : 0);
  const hand = (x, y) => { Hl(x, x + 1, y, p.g); Hl(x, x + 1, y + 1, p.g); };
  const arm = (x, y, x0 = sx) => { line(g, x0, sh, x, y, sleeve); line(g, x0, sh + 1, x, y + 1, sleeve); hand(x, y); };
  let at = null;
  if (front) {
    if (pose === "LINK" || pose === "LINKSING") { for (const d of [-1, 1]) { line(g, MID + d * (3 + wide), sh, MID + d * 6, sh + 4, sleeve); line(g, MID + d * 6, sh + 4, MID + d * 4, sh + 4, sleeve); P(MID + d * 4, sh + 4, p.g); } }
    else if (pose === "FCLAP1") { line(g, l - 1, sh, MID - 5, sh + 1, sleeve); hand(MID - 5, sh - 1); line(g, r + 1, sh, MID + 5, sh + 1, sleeve); hand(MID + 4, sh - 1); }
    else if (pose === "FCLAP2") { line(g, l - 1, sh, MID - 2, sh + 2, sleeve); line(g, r + 1, sh, MID + 2, sh + 2, sleeve); hand(MID - 1, sh + 1); P(MID + 1, sh + 1, p.g); P(MID + 1, sh + 2, p.g); }
    else { for (const x of [l - 1, r + 1]) { V(x, sh - 1, hip - 2, sleeve); P(x, hip - 1, p.g); P(x, hip, p.g); } }
    if (hot) { Hl(r + 1, r + 4, sh + 2, p.c); for (let y = sh + 3; y <= sh + 5; y++) Hl(r + 2, r + 4, y, p.c); P(r + 3, sh + 6, p.c); }
    return out(g);
  }
  switch (pose) {
    case "REACH": at = [15, sh]; arm(14, sh - 2, sx - 1); arm(15, sh); break;
    case "BEHIND": arm(4, hip - 2, MID - 1); break;
    case "SH1": case "SH2": line(g, MID - 1, sh, MID + 4, sh + 2, sleeve); line(g, MID - 1, sh + 1, MID + 4, sh + 3, sleeve); hand(MID + 3 + shiv, sh); P(MID - 3, sh + 1 + shiv, sleeve); break;
    case "CLAP1": arm(13, sh - 3); arm(13, sh + 2); break;
    case "CLAP2": arm(13, sh - 1); break;
    case "POINT": arm(14, top - 1 > 0 ? top - 1 : 0); P(16, top - 1 > 0 ? top - 1 : 0, p.g); break;
    case "BEND": arm(14, hip + 1, sx + 1); at = [15, hip + 1]; break;
    case "DRAG1": case "DRAG2": arm(2, hip - 3, MID - 1); break;
    case "LAY": arm(14, sh - 2); arm(15, sh + 1); break;
    case "CARRY1": case "CARRY2": arm(MID + 4, neck, MID); break;
    case "HIGH": arm(15, kid ? sh - 1 : top + 2); break;
    case "HOLD": case "HOLDW": case "HOLDNOD": arm(MID + 3, sh + 3); capOn(P, Hl, MID + 6, sh + 1, 1); hand(MID + 3, sh + 3); break;
    case "CAPUP": arm(MID + 4, face + 3); capOn(P, Hl, MID + 5, face - 1, 1); break;
    case "CAPSET": arm(MID + 4, hy + 1); break;
    case "SLEEP": V(MID - 1, sh, hip - 2, sleeve); P(MID - 1, hip - 1, p.g); break;
    default: {
      const swing = pose === "W1" ? 2 : pose === "W3" ? -2 : 0;
      line(g, MID - 1, sh, MID - 1 + swing, hip - 1, sleeve); line(g, MID, sh, MID + swing, hip - 1, sleeve);
      P(MID - 1 + swing, hip, p.g); P(MID + swing, hip, p.g);
      at = [MID + swing + 1, hip];
    }
  }
  if (hot && !/HOLD|CAP|CLAP|BEND|DRAG/.test(pose)) { Hl(MID + 1, MID + 4, sh + 3, p.c); for (let y = sh + 4; y <= sh + 6; y++) Hl(MID + 2, MID + 4, y, p.c); }
  // the lighter's burning twig, held low ahead of her
  if (o.twig) {
    const [hx2, hy2] = at && pose !== "REACH" ? at : [MID + 3, hip - 1];
    if (!at) arm(hx2, hy2);
    const ex = Math.min(W - 2, hx2 + 3), ey = Math.min(H - 3, hy2 + 2);
    line(g, hx2, hy2 + 1, ex, ey, "c"); P(ex, ey - 1, "F"); P(ex + 1, ey - 1, "E"); P(ex, ey - 2, "E"); P(ex + 1, ey, "E"); P(ex, ey, "F");
  }
  return out(g);
}
const sheetRows = (who, o) => POSES.map((pose) => figure(who, pose, o));
// The mother with the boy asleep on her shoulder, facing right: his head on her shoulder, his legs hanging.
function carryRows(wear) {
  const g = sheetRows("mother", { wear })[F.STAND].map((row) => row.split("")), [P, Hl, V] = pen(g), k = PEOPLE.boy, c = wear === "rain" ? k.rc : wear === "hot" ? "w" : k.c;
  for (let y = 11; y <= 14; y++) Hl(11, 14, y, c);
  // his head laid on her shoulder: hair on top, the closed eye a line, a small mouth
  Hl(11, 14, 7, k.h); Hl(10, 15, 8, k.h);
  for (let y = 9; y <= 11; y++) { Hl(10, 13, y, k.s); Hl(14, 15, y, k.h); }
  Hl(10, 11, 10, "a"); P(11, 11, "m");
  V(12, 15, 16, k.l); V(14, 15, 16, k.l); Hl(12, 13, 17, "k"); P(15, 17, "k");
  Hl(9, 11, 13, PEOPLE.mother.a); Hl(12, 14, 14, PEOPLE.mother.a); Hl(14, 15, 14, "s");
  return g.map((row) => row.join(""));
}
// snow on the head, and a little on both shoulders beside it (row: the shoulders')
const snowOn = (frames, row) => snowTop(frames.map((f) => f), { rel: true, thick: 2 }).map((f, i) => f.map((r, y) => [...r].map((c, x) => {
  // the overlay has a clear ring round the frame: one px in from each side
  const at = frames[i][y - 1]?.[x - 1], shoulder = (y === row + 1 || y === row + 2) && ((x >= 5 && x <= 7) || (x >= 11 && x <= 13));
  return shoulder && at && at !== "." && at !== "o" ? "N" : c;
}).join("").replace(/n/g, "N")));
// the fire's light on the side of a figure that is towards it (side 1: the frame's right, -1: its left)
const litBy = (frames, side) => frames.map((f) => ["".padEnd(f[0].length, "."), ...f, "".padEnd(f[0].length, ".")].map((r) => {
  const c = [...r], out = c.map(() => ".");
  for (let i = 0, n = 0; i < c.length && n < 2; i++) {
    const x = side > 0 ? c.length - 1 - i : i;
    if (c[x] !== "." && c[x] !== "o") { out[x] = "L"; n++; }
  }
  return `.${out.join("")}.`;
}));
const shoulderRow = (who) => (PEOPLE[who].kid ? 6 : PEOPLE[who].tall ? 0 : 1) + 7;
// ---- the pile and the fire. 48 x 46, the foot on the last row, centred on 24.
const PW = 48, PH = 46, PC = 24, GY = PH - 1;
const seeded = (s) => () => ((s = (s * 48271) % 2147483647) / 2147483647);
// half width and height of the pile at each stage: three branches, four, knee, hip, a grown-up, full
const STAGE = [[13, 3], [13, 4], [10, 7], [12, 11], [14, 19], [15, 24]];
function branchOn(g, x0, y0, x1, y1, ch) {
  line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, "a");
  const mx = Math.round((x0 + x1) / 2), my = Math.round((y0 + y1) / 2), d = x1 > x0 ? 1 : -1;
  line(g, mx, my, mx + d * 3, my - 3, ch);
}
function heapGrid(stage) {
  const g = grid(PW, PH), [hw, h] = STAGE[stage];
  if (stage < 2) {
    branchOn(g, PC - 13, GY - 1, PC + 6, GY - 1, "c");
    branchOn(g, PC + 13, GY - 1, PC - 5, GY - 3, "p");
    branchOn(g, PC - 8, GY - 3, PC + 10, GY - 2, "b");
    if (stage === 1) branchOn(g, PC - 11, GY - 2, PC + 11, GY - 4, "c");
    return g;
  }
  const rnd = seeded(7 + stage);
  for (let y = 0; y < h * 0.6; y++) {
    const w = Math.round(hw * (1 - y / h) * 0.8);
    for (let x = PC - w; x <= PC + w; x++) px(g, x, GY - y, (x * 7 + y * 5) % 9 < 4 ? "a" : (x + y * 3) % 5 === 0 ? "b" : ".");
  }
  for (let i = 0; i < 6 + h; i++) {
    const side = i % 2 ? 1 : -1, foot = PC + side * Math.round(hw * (0.35 + 0.65 * rnd()));
    const tx = PC - side * Math.round(rnd() * 4), ty = GY - Math.round(h * (0.65 + 0.35 * rnd()));
    line(g, foot, GY, tx, ty, ["b", "c", "b", "p", "c"][i % 5]);
    if (i % 3 === 0) { const mx = Math.round((foot + tx) / 2), my = Math.round((GY + ty) / 2); line(g, mx, my, mx + side * 4, my - 2, "c"); }
  }
  for (let i = 0; i < 2 + Math.floor(h / 6); i++) {
    const x = PC + Math.round((rnd() - 0.5) * hw * 1.3), y = GY - Math.round(rnd() * h * 0.55) - 1;
    px(g, x, y, "t"); px(g, x + 1, y, "t"); px(g, x, y - 1, "t"); px(g, x + 1, y + 1, "e");
  }
  // the boy's twig, pale, at the very front
  if (stage >= 4) { line(g, PC - 7, GY, PC - 10, GY - 5, "f"); px(g, PC - 9, GY - 5, "f"); px(g, PC - 8, GY - 4, "f"); }
  return g;
}
const heapRows = (stage) => out(heapGrid(stage));
const snowed = (rows) => rows.map((row, y) => [...row].map((c, x) => {
  if (c === "." || c === "o") return c;
  let top = 0;
  while (top < PH && (!rows[top] || rows[top][x] === "." || rows[top][x] === "o")) top++;
  return y - top < 2 ? (y - top ? "N" : "n") : c;
}).join(""));
function tongue(g, cx, base, height, width, lean, sway) {
  for (let j = 0; j < height; j++) {
    const t = j / Math.max(1, height - 1), half = Math.round((width / 2) * Math.pow(1 - t, 0.75));
    const mid = Math.round(cx + lean * Math.pow((j + GY - base) / 40, 1.5) + (t > 0.45 ? sway * Math.round(Math.sin(j / 3)) : 0)), y = base - j;
    for (let dx = -half; dx <= half; dx++) {
      const x = mid + dx;
      if (y < 0 || y >= PH || x < 0 || x >= PW) continue;
      const rim = half - Math.abs(dx), ch = rim === 0 || j >= height - 2 ? "h" : rim <= 2 || t > 0.45 ? "E" : "F", old = g[y][x];
      if (old === "F" || (old === "E" && ch === "h")) continue;
      g[y][x] = ch;
    }
  }
}
// [dx, up, height, width]
const TONGUES = [[0, 4, 40, 17], [-8, 2, 26, 11], [8, 2, 30, 11], [-13, 0, 14, 7], [13, 0, 16, 7]];
function fireRows(size, wide, lean, sway, stage = 5) {
  const g = heapGrid(stage).map((row) => row.slice());
  for (const [dx, up, h, w] of TONGUES) tongue(g, PC + Math.round(dx * wide), GY - Math.round(up * size), Math.max(4, Math.round(h * size)), Math.max(4, Math.round(w * wide)), lean, sway);
  const rnd = seeded(31), hw = STAGE[stage][0];
  for (let i = 0; i < 16; i++) {
    const up = rnd() * STAGE[stage][1] * 0.35, x = PC - hw * 0.8 + rnd() * hw * 1.6, d = rnd() < 0.5 ? -1 : 1;
    line(g, Math.round(x), GY - Math.round(up), Math.round(x + d * 4), GY - Math.round(up + 3), i % 3 ? "a" : "b");
  }
  return out(g);
}
function embersRows(shift) {
  const g = grid(PW, PH), rnd = seeded(5);
  for (let x = PC - 14; x <= PC + 14; x++) {
    const t = Math.round(7 * (1 - Math.pow((x - PC) / 15, 2)));
    for (let y = 0; y <= t; y++) px(g, x, GY - y, rnd() < 0.5 ? ((x + y + shift) % 7 === 0 ? "F" : (x + y) % 3 ? "h" : "E") : (x * 3 + y) % 4 ? "a" : "d");
  }
  for (const [x, y] of [[13, 3], [28, 6], [20, 7]]) line(g, x, GY - y, x + 6, GY - y + 2, "k");
  return out(g);
}
const PILE_NAMES = ["b3", "b4", "knee", "hip", "grown", "full", "b3n", "b4n", "kneen", "hipn", "grownn", "fulln", "low", "low_", "mid", "mid_", "blaze", "blaze_", "flat", "flat_", "embers", "embers_", "slow", "slow_"];
function pileFrames(lean) {
  const bare = [0, 1, 2, 3, 4, 5].map(heapRows);
  const two = (size, wide, stage, more = 0) => [0, 1].map((s) => fireRows(size, wide, lean + more, s ? 1 : -1, stage));
  return [...bare, ...bare.map(snowed), ...two(0.38, 0.8), ...two(0.7, 0.9), ...two(1, 1), ...two(0.42, 1.25, 5, lean ? -6 : -8), embersRows(0), embersRows(3), ...two(0.42, 0.7, 3)];
}
const STATES = Object.fromEntries(PILE_NAMES.map((n, i) => [n, i]));
for (const n of ["low", "mid", "blaze", "flat", "embers", "slow"]) { STATES[n] = [STATES[n], 2]; delete STATES[`${n}_`]; }
const burning = (f) => f >= 12;

// Things. The branch: trailing from a hand, over a shoulder, lying; facing right.
function branchRows(kind) {
  const g = grid(24, 16);
  if (kind === 0) { branchOn(g, 0, 14, 19, 9, "c"); line(g, 6, 12, 2, 9, "c"); line(g, 13, 11, 9, 14, "b"); line(g, 19, 9, 22, 9, "c"); }
  else if (kind === 1) { branchOn(g, 1, 10, 22, 2, "c"); line(g, 5, 8, 1, 5, "c"); line(g, 16, 4, 18, 0, "b"); }
  else { branchOn(g, 1, 13, 21, 12, "c"); line(g, 6, 12, 3, 8, "b"); line(g, 15, 12, 19, 8, "c"); }
  return out(g);
}
const BRANCH = [0, 1, 2].map(branchRows);
const TWIG = [["f.....", ".f..f.", "..ff..", "...ff.", ".....f"]];
// the cap as a figure facing us wears it (capOn)
const CAPS_ART = [[".nnnnn.", "nnnnnnn", ".kkkkk."]];
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."]];
const SPARK = [["F.", "E."], ["E.", "h."]];
const FLAME = [[".E.", ".F.", "EFE", "hEh"], ["E..", ".F.", "EFE", "hEh"]];
const PUFF = [[".JJJ.", "JiiiJ", ".JJJ."]];
const SMOKE = [["..pppp..", ".pHHHHp.", "pHHHHHHp", "pHHHHHHp", ".pHHHHp.", "..pppp.."]];

const WEARS = ["coat", "rain", "hot"];
const capsOf = (who) => (PEOPLE[who].young ? ["none", "on", "back", "turn"] : ["none"]);
const sheetKey = (who, cap = "none", wear = "coat", tail = 0) => `${who}-${cap}-${wear}${tail ? (tail > 0 ? "R" : "L") : ""}`;
const VB = (frames, o = {}) => ({ frames, pal: VB_PAL, ...o });
const SHEETS = {};
for (const who of Object.keys(PEOPLE)) for (const cap of capsOf(who)) for (const wear of WEARS) for (const tail of wear === "hot" ? [0] : [0, -1, 1]) {
  const rows = sheetRows(who, { cap, wear, tail });
  SHEETS[sheetKey(who, cap, wear, tail)] = VB(rows);
  if (!tail && wear === "coat") SHEETS[`${sheetKey(who, cap)}-snow`] = VB(snowOn(rows, shoulderRow(who)), { ring: false });
  if (!tail) for (const [n, side] of [["litF", 1], ["litB", -1]]) SHEETS[`${sheetKey(who, cap, wear)}-${n}`] = VB(litBy(rows, side), { ring: false });
}
for (const wear of WEARS) {
  for (const who of ["lighter", "old"]) SHEETS[sheetKey(who, "twig", wear)] = VB(sheetRows(who, { wear, twig: true }));
  SHEETS[`carry-${wear}`] = VB([carryRows(wear)]);
}
const ART = {
  ...SHEETS,
  pile: VB(pileFrames(0)), pileL: VB(pileFrames(-9)),
  branch: VB(BRANCH), twig: VB(TWIG), cap: VB(CAPS_ART), note: VB(NOTE, { pal: { ...VB_PAL, o: "#dbe7f7" } }), spark: VB(SPARK, { ring: false }), flame: VB(FLAME), puff: VB(PUFF, { ring: false }), smoke: VB(SMOKE, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- pure story choices
const WIDE = 330, NARROW = 200;
// the last light of a date that has no dusk
const lastLight = (ctx) => !!ctx.lastPhase && ctx.phase === ctx.lastPhase && ctx.phase !== "dusk" && ctx.phase !== "night";
const LEVEL = ["b3", "knee", "hip", "grown", "full", "full"];
// st: what the date has seen: lit, aft (afternoon sequences), dusk, last, night, embers
function planOf(ctx, st = {}) {
  st = st || {};
  const c = cell(ctx);
  if (lastLight(ctx) && c !== 0) {
    const n = st.last || 0;
    return n === 0 ? { scene: "pile", from: "grown", to: "full", lit: !!st.lit } : { scene: n === 1 ? "light" : "fire", to: "full", lit: n > 1 || !!st.lit };
  }
  if (c === 0) return { scene: "walk", from: "b3", to: "b4", lit: false };
  if (c === 1 || c === 2) return { scene: "pile", from: LEVEL[c - 1], to: LEVEL[c], lit: !!st.lit };
  if (c === 3) return (st.aft || 0) % 2 ? { scene: "pile", from: "hip", to: "grown", lit: !!st.lit } : { scene: "caps", to: "grown", lit: !!st.lit };
  if (c === 4) return (st.dusk || 0) === 0 ? { scene: "light", to: "full", lit: !!st.lit } : { scene: "fire", to: "full", lit: true };
  const done = st.embers || (st.night || 0) >= 3;
  return { scene: done ? "embers" : "fire", to: done ? "embers" : "full", lit: true };
}
function sceneOf(ctx, st) {
  if (st) return planOf(ctx, st).scene;
  const c = cell(ctx);
  if (c !== 0 && lastLight(ctx)) return ["pile", "light", "fire"];
  return c === 0 ? "walk" : c === 3 ? ["caps", "pile"] : c === 4 ? ["light", "fire"] : c === 5 ? ["fire", "embers"] : "pile";
}
function weatherOf(ctx) {
  const t = ctx.temperature, wind = windOf(ctx), storm = ctx.family === "storm" || ctx.family === "exceptional";
  const hot = typeof t === "number" && t >= 25;
  const rain = ctx.family === "rain" || storm;
  return {
    storm, rain, hot, snow: ctx.family === "snow" && !hot, fog: ctx.family === "fog", freezing: ctx.band === "freezing",
    windy: wind >= 2, wear: rain ? "rain" : hot ? "hot" : "coat",
  };
}
// the frame the pile shows: a level of the unlit pile, or the fire's height in this weather
function pileState(level, lit, w, small) {
  if (lit) {
    if (level === "embers") return "embers";
    if (small) return w.storm ? "flat" : "slow";
    return w.storm ? "flat" : w.rain ? "mid" : "blaze";
  }
  const l = small && (level === "grown" || level === "full") ? "hip" : level;
  return w.snow ? `${l}n` : l;
}
// Where everybody stands: px from the pile's middle, + on the card's right.
// side: the neighbours' (-1: the short side); wind: everybody upwind, on the right.
// A body is 16 px wide. From the flames to the nearest outline: one body on a
// small card, one and a half from 330 px, two from 400 px on; in a storm one
// more. The neighbours stand half behind one another.
const BODY = 16, HALF = 8, HUDDLE = 15;
const FLAMES = { blaze: 36, flat: 44, slow: 26 }; // px the fire reaches from its middle
function spotsOf(width, w, small) {
  const clear = small ? BODY : width >= 400 ? 2 * BODY : 1.5 * BODY;
  const near = w.storm ? FLAMES.flat + HALF + clear + BODY : (small ? FLAMES.slow : FLAMES.blaze) + HALF + clear;
  if (small) {
    if (w.windy || w.storm) return { side: 1, old: near, boy: near + HUDDLE, red: near + 34, curls: near + 52, lighter: near, mother: null, alto: null, bass: null };
    return { side: -1, old: -near, boy: -near - HUDDLE, red: near + 5, curls: near + 25, lighter: -near, mother: null, alto: null, bass: null };
  }
  const line = { old: near, boy: near + HUDDLE, mother: near + 2 * HUDDLE };
  if (w.windy || w.storm) {
    const first = near + 74, room = width * 0.73 - 10, gap = Math.min(22, Math.floor((room - first) / 3));
    return { side: 1, ...line, lighter: near + 52, curls: first, alto: first + gap, red: first + 2 * gap, bass: first + 3 * gap };
  }
  const first = Math.max(94, near + 22), long = width - pileAt(width, w) - 14, gap = Math.max(20, Math.min(26, Math.floor((long - first) / 3)));
  return { side: -1, old: -line.old, boy: -line.boy, mother: -line.mother, lighter: near, curls: first, alto: first + gap, red: first + 2 * gap, bass: first + 3 * gap };
}
// the pile's middle, px from the card's left edge
const pileAt = (width, w) => (w.windy || w.storm ? Math.round(width * 0.27) : width < WIDE ? Math.round(width / 2) : Math.round(Math.max(128, width * 0.34)));

// ---- the pile on its card
function dressPile(run, box) {
  const ctx = run.ctx(), w = weatherOf(ctx), wrap = box.el.querySelector(".ember-w"), glow = box.el.querySelector(".ember-g .glow");
  if (glow) { glow.style.animation = "none"; glow.style.opacity = "0.75"; }
  if (w.fog && burning(box.data.f)) {
    // a wide soft light
    wrap.style.filter = "blur(2px) saturate(.8) brightness(1.15)";
    const gw = Math.round(190 * box.data.scale);
    wrap.insertAdjacentHTML("beforebegin", `<div data-k="fog" style="position:absolute;left:${Math.round((box.w - gw) / 2)}px;top:${box.h - 74}px;width:${gw}px;height:74px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,196,110,.9),rgba(255,170,85,.55) 55%,rgba(255,160,75,0))"></div>`);
  }
}
function pickPile(run, D) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= NARROW), kept = all.find((c) => c.el === D.el);
  if (kept) return kept;
  const own = ownCard(run), wide = upperCards(all, WIDE), upper = upperCards(all, NARROW);
  const card = pickCard(wide, WIDE, { room: 100, own }) || pickCard(upper, NARROW, { room: 90, own })
    || blankFirst(all.slice().sort((p, q) => (q.width >= WIDE) - (p.width >= WIDE) || q.room - p.room), { w: 100, up: 96 })[0] || null;
  if (card) D.el = card.el;
  return card;
}
function layPile(X) {
  const { run, p, D, S } = X, card = pickPile(run, D);
  if (!card) return false;
  const w = weatherOf(X.ctx), small = card.width < WIDE, scale = Math.max(0.6, Math.min(1, ((card.room || 120) - 4) / 96));
  const lit = p.lit && p.scene !== "light", state = pileState(lit ? p.to : p.from || p.to, lit, w, small);
  let d = propLive(run.vbPile);
  if (!d) {
    d = run.vbPile = emberFire(run, card, {
      id: "valborg", sprite: w.windy || w.storm ? S.pileL : S.pile, frames: STATES, lit: burning, state, at: pileAt(card.width, w) / card.width,
      w: Math.round(104 * scale), h: Math.round(96 * scale), scale, step: 420, glow: 130, glowMax: 130, glowAt: [50, PH * 2 - 30], smokeAt: [50, 16],
      smoke: !(w.snow || w.fog), lean: () => (w.windy || w.storm ? -24 : 3), grow: fadeIn, leave: (g) => fadeOut(g, 1200), drawn: (box) => dressPile(run, box),
    });
    d.slide = false;
    DECOR.redraw(d);
  } else if (lit || d.data.f !== STATES[pileState(p.to, false, w, small)]) emberSet(run, d, state, 1600);
  const box = firstBox(d);
  if (!box) return false;
  const cx = box.x + box.w / 2, at = cx - card.left;
  const spots = spotsOf(card.width, w, small);
  const y = card.top - (card.cap ? 2 : 0);
  X.g = {
    card, d, cx, scale, small, spots, y, left: card.left + 16, right: card.left + card.width - 16, at,
    L: { c: card, x0: card.left + 16, x1: card.left + card.width - 16, y },
  };
  return true;
}
// a spot's x, kept on the card
const xOf = (X, off) => Math.max(X.g.left - 4, Math.min(X.g.right + 4, X.g.cx + off));

// ---- people
const wind = (X) => (X.w.windy || X.w.storm ? -1 : 0);
// the sheet of a figure facing d: the scarf flies to the left of the screen in a wind
const sheetFor = (X, a, d = a.d) => X.S[sheetKey(a.who2, a.cap, a.wear2, a.wear2 === "hot" ? 0 : wind(X) * d)] || X.S[sheetKey(a.who2, a.cap, a.wear2)];
function person(X, C, who, o = {}) {
  const { run, S } = X, w = X.w, wear = w.wear, cap = o.cap || "none";
  const sp = o.sheet ? S[o.sheet] : S[sheetKey(who, cap, wear)];
  const a = C.actor(sp, o.name || who, {
    speed: o.speed || 44, cycle: PEOPLE[who].kid ? 460 : 560,
    dress: (el) => {
      if (w.snow && !o.sheet) run.wear(el, S[`${sheetKey(who, cap)}-snow`], null, null, "snow");
      if (w.freezing) follow(run, el, breather(run, [13, PEOPLE[who].kid ? 22 : 12], { every: 1500, fx: (r, x, y) => rise(r, r.stage, S.puff, x, y + 6, { up: 8, dx: (wind(X) || 0) * 10 + (Math.random() - 0.5) * 4, ms: 1100, clear: true }) }), 150);
    },
  });
  a.who2 = who; a.cap = cap; a.wear2 = wear; a.own = !o.sheet;
  if (X.g?.d && !o.noLamp) a.lamps = ["litF", "litB"].map((n) => C.wear(a, S[`${sheetKey(who, cap, wear)}-${n}`], n));
  if (a.lamps) a.lamps.forEach((img) => { img.style.visibility = "hidden"; img.style.filter = "opacity(.6)"; });
  // what it wears and does, for the tests
  Object.assign(a.el.dataset, { cap, wear });
  a.el.style.opacity = "0";
  return a;
}
// the fire's light: on the side of a figure that is towards the pile
function lamp(X, a, d = a.d) {
  if (!a.lamps) return;
  const front = (Math.sign(X.g.cx - a.x) || 1) * d > 0;
  a.lamps.forEach((img, i) => { img.style.visibility = X.lit && front === !i ? "visible" : "hidden"; });
  a.el.dataset.lit = X.lit ? (front ? "front" : "back") : "";
}
// face d and take pose f, the scarf flying the right way
function turn(X, C, a, f, d = a.d) {
  a.el.dataset.pose = POSES[f];
  if (a.own && wind(X)) C.swap(a, sheetFor(X, a, f >= F.FRONT ? 1 : d));
  C.pose(a, f, d);
  lamp(X, a, d);
}
// the cap: the same figure on another sheet
function capTo(X, C, a, cap) {
  a.cap = cap;
  a.el.dataset.cap = cap;
  C.swap(a, sheetFor(X, a));
  if (X.w.snow) { a.el.querySelectorAll('[data-look="snow"]').forEach((e) => e.remove()); X.run.wear(a.el, X.S[`${sheetKey(a.who2, cap)}-snow`], null, null, "snow"); }
}
const fade = (C, a, from, to, ms = 700) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], ms);
async function standIn(X, C, a, x, d, f = F.STAND, ms = 700) {
  C.place(a, x, X.g.y, d); turn(X, C, a, f, d);
  return $(fade(C, a, 0, 1, ms));
}
const vanish = async (C, ...list) => $(Promise.all(list.filter(Boolean).map((a) => fade(C, a, 1, 0, 700))).then((r) => r.every(Boolean)));
const wait = async (C, ms) => $(C.wait(ms));
const begun = (p) => { p.catch(() => {}); return p; };
// walk a figure (and what it holds) to x, facing the way it goes unless d says
async function go(X, C, a, x, o = {}) {
  const from = a.x, ms = Math.max(300, (Math.abs(x - from) / (o.speed || a.speed)) * 1000), d = o.d || (x > from ? 1 : -1);
  if (o.frames) C.cycle(a, o.frames[0], 2, 560, d); else C.cycle(a, F.W1, 4, a.cycle || 560, d);
  const moves = [[a, from, x]];
  for (const h of o.held || []) { C.pose(h.a, h.f, h.d || d); moves.push([h.a, x === from ? h.a.x : from + h.dx * d, x + h.dx * d]); h.a.x = x + h.dx * d; }
  await $(Promise.all(moves.map(([m, x0, x1]) => C.move(m.el, [C.at(m, x0, m.y), C.at(m, x1, m.y)], ms))).then((r) => r.every(Boolean)));
  a.x = x;
  a.el.dataset.pose = POSES[o.stand != null ? o.stand : F.STAND];
  C.pose(a, o.stand != null ? o.stand : F.STAND, d);
  lamp(X, a, d);
}
const lift = async (C, a, x, y, ms) => { const from = C.at(a, a.x, a.y); a.x = x; a.y = y; return $(C.move(a.el, [from, C.at(a, x, y)], ms)); };
const far = (from, to, secs, least = 40) => Math.max(least, Math.abs(to - from) / secs);
const thing = (C, sp, name) => { const a = C.actor(sp, name); a.el.style.opacity = "0"; return a; };
const scene = (X, script) => castPass(X.run, { side: 1, legs: [X.g.L] }, (C) => script(C, X.g));

// ---- the day
// a branch onto the pile: it goes where the hand takes it, down until it lies on the heap
async function layOn(X, C, a, b, d, from, level) {
  const g = X.g, heap = STAGE[["b3", "b4", "knee", "hip", "grown", "full"].indexOf(from)][1] * 2;
  const rest = Math.round(Math.max(-2, heap - 8) * g.scale);
  turn(X, C, a, F.LAY, d);
  C.pose(b, 2, d);
  C.place(b, a.x + d * 24, g.y - 12, d);
  await wait(C, 500);
  if (rest < 12) turn(X, C, a, F.BEND, d); // a low heap: he stoops with it
  await lift(C, b, g.cx - d * 4, g.y - rest, 900);
  await wait(C, 500);
  turn(X, C, a, F.STAND, d);
  await wait(C, 800);
  const grown = emberSet(X.run, g.d, pileState(level, false, X.w, g.small), 1500);
  await vanish(C, b);
  await $(grown);
}
const walkScene = (X) => scene(X, async (C, g) => {
  const a = person(X, C, "old"), b = thing(C, X.S.branch, "branch");
  const x0 = g.left, x1 = g.cx - 32 * g.scale;
  C.place(a, x0, g.y, 1); C.place(b, x0, g.y, 1); C.pose(b, 1, 1); C.pose(a, F.CARRY1, 1);
  b.el.style.zIndex = "1";
  a.el.style.zIndex = "2";
  await $(Promise.all([fade(C, a, 0, 1), fade(C, b, 0, 1)]).then((r) => r.every(Boolean)));
  await go(X, C, a, x1, { frames: [F.CARRY1], speed: far(x0, x1, 5, 26), held: [{ a: b, f: 1, dx: 0 }], stand: F.CARRY1 });
  await wait(C, 500);
  await layOn(X, C, a, b, 1, X.p.from, X.p.to);
  await wait(C, 500);
  turn(X, C, a, F.BEHIND, 1);
  await wait(C, 1500);
  turn(X, C, a, F.NOD, 1); await wait(C, 700);
  turn(X, C, a, F.BEHIND, 1); await wait(C, 1200);
  await go(X, C, a, x0, { speed: far(x1, x0, 5, 34) });
  await vanish(C, a);
});
const pileScene = (X) => scene(X, async (C, g) => {
  const { S } = X, small = g.small;
  const big = person(X, C, small ? "old" : "mother", { speed: 36 }), branch = thing(C, S.branch, "branch");
  // hers from the card's long side, the boy's from the short side: they never cross
  const s = small ? -1 : 1, end = s > 0 ? g.right : g.left, x1 = g.cx + s * 46 * g.scale;
  const pull = async () => {
    C.place(big, end - s * 30, g.y, -s); C.place(branch, end - s * 8, g.y, -s); C.pose(branch, 0, -s); C.pose(big, F.DRAG1, -s);
    await $(Promise.all([fade(C, big, 0, 1), fade(C, branch, 0, 1)]).then((r) => r.every(Boolean)));
    await go(X, C, big, x1, { frames: [F.DRAG1], speed: far(end, x1, 7, 18), held: [{ a: branch, f: 0, dx: -22 }], stand: F.DRAG1 });
    await wait(C, 800);
    await layOn(X, C, big, branch, -s, X.p.from, X.p.to);
    turn(X, C, big, F.STAND, s);
    await go(X, C, big, small ? x1 - 24 : g.cx + 96, { speed: 30, d: s, stand: F.STAND });
    turn(X, C, big, F.BEHIND, -s);
  };
  const boy = small ? null : person(X, C, "boy", { speed: 34 }), twig = boy ? thing(C, S.twig, "twig") : null;
  const x0 = g.left;
  const little = async () => {
    await wait(C, 4000);
    C.place(boy, x0 + 4, g.y, 1); C.place(twig, x0 - 8, g.y, 1); C.pose(twig, 0, 1); C.pose(boy, F.DRAG1, 1);
    await $(Promise.all([fade(C, boy, 0, 1), fade(C, twig, 0, 1)]).then((r) => r.every(Boolean)));
    // the same bent effort, then round the pile to find the place
    const round = g.cx + 24; // beside her, not in her outline
    await go(X, C, boy, round, { frames: [F.DRAG1], speed: far(x0, round, 6, 26), held: [{ a: twig, f: 0, dx: -12 }], stand: F.DRAG1 });
    turn(X, C, boy, F.STAND, -1); C.place(twig, boy.x - 9, g.y - 8, -1);
    await wait(C, 1100);
    const front = g.cx + 2;
    await go(X, C, boy, front, { d: -1, speed: 30, held: [{ a: twig, f: 0, dx: 9 }] });
    turn(X, C, boy, F.BEND, -1);
    await lift(C, twig, g.cx - Math.round(14 * g.scale), g.y, 900);
    await wait(C, 900);
    turn(X, C, boy, F.STAND, -1);
    await wait(C, 800);
  };
  await $(Promise.all([begun(pull()), boy ? begun(little()) : true]).then(() => true));
  await wait(C, 800);
  const out = async () => { await go(X, C, big, end, { speed: far(big.x, end, 4, 34) }); await vanish(C, big); };
  const after = async () => { await go(X, C, boy, x0, { speed: far(boy.x, x0, 4, 34) }); await vanish(C, boy, twig); };
  await $(Promise.all([begun(out()), boy ? begun(after()) : true]).then(() => true));
});
const capsScene = (X) => scene(X, async (C, g) => {
  const red = person(X, C, "red", { speed: 46 }), she = person(X, C, "curls", { speed: 46 });
  // they stand on the pile's long side, facing each other
  const hisX = Math.min(g.right - 30, g.cx + (g.small ? 56 : 108)), herX = hisX - 34;
  const x1 = g.right;
  const come = async (a, x, lag) => {
    await wait(C, lag);
    C.place(a, x1, g.y, -1); turn(X, C, a, F.HOLDW, -1);
    await $(fade(C, a, 0, 1));
    await go(X, C, a, x, { frames: [F.HOLD], speed: far(x1, x, 4, 24), stand: F.HOLD });
  };
  await $(Promise.all([begun(come(she, herX, 0)), begun(come(red, hisX, 1100))]).then(() => true));
  turn(X, C, she, F.HOLD, 1); turn(X, C, red, F.HOLD, -1);
  await wait(C, 1200);
  turn(X, C, she, F.HOLDNOD, 1); turn(X, C, red, F.HOLDNOD, -1); await wait(C, 700);
  turn(X, C, she, F.HOLD, 1); turn(X, C, red, F.HOLD, -1); await wait(C, 700);
  turn(X, C, she, F.CAPUP, 1); turn(X, C, red, F.CAPUP, -1); await wait(C, 900);
  capTo(X, C, she, "on"); capTo(X, C, red, "back");
  turn(X, C, she, F.CAPSET, 1); turn(X, C, red, F.CAPSET, -1); await wait(C, 1000);
  turn(X, C, she, F.STAND, 1); turn(X, C, red, F.STAND, -1); await wait(C, 400);
  await $(Promise.all([she, red].map((a) => C.move(a.el, [C.at(a, a.x, g.y), C.at(a, a.x, g.y - 8), C.at(a, a.x, g.y)], 500))).then((r) => r.every(Boolean)));
  await wait(C, 1500);
  // she sees it, steps up, reaches and turns it round for him
  await go(X, C, she, hisX - 22, { speed: 26 });
  turn(X, C, she, F.HIGH, 1);
  await wait(C, 900);
  capTo(X, C, red, "turn"); await wait(C, 800);
  capTo(X, C, red, "on"); await wait(C, 900);
  turn(X, C, she, F.STAND, 1);
  turn(X, C, red, F.NOD, -1); await wait(C, 800);
  turn(X, C, red, F.STAND, -1); await wait(C, 1200);
  turn(X, C, she, F.STAND, 1);
  const off = async (a, lag) => { await wait(C, lag); await go(X, C, a, x1, { speed: far(a.x, x1, 3.5, 40) }); await vanish(C, a); };
  await $(Promise.all([begun(off(red, 0)), begun(off(she, 700))]).then(() => true));
});

// ---- the evening
const CHOIR = ["curls", "alto", "red", "bass"];
const NEAR = ["old", "boy", "mother"];
const DEPTH = { mother: 1, old: 2, boy: 3 };
function company(X, C, names, caps = true) {
  return names.filter((n) => X.g.spots[n] != null).map((n) => {
    const a = person(X, C, n, { cap: PEOPLE[n].young && caps ? "on" : "none" });
    if (DEPTH[n]) a.el.style.zIndex = String(DEPTH[n]);
    return a;
  });
}
// the way a figure faces to look at the fire
const toFire = (X, a) => (a.x < X.g.cx ? 1 : -1);
const choirPose = (X, open) => (X.w.storm ? (open ? F.LINKSING : F.LINK) : open ? F.SING : F.FRONT);
// the choir's mouths together, for ms, a note now and then
async function sing(X, C, M, ms) {
  const { run, S } = X, end = performance.now() + ms;
  for (let i = 0; performance.now() < end; i++) {
    const open = i % 3 !== 2;
    for (const a of M) C.pose(a, choirPose(X, open), 1);
    if (open && i % 3 === 0 && M.length) {
      const a = M[(i / 3) % M.length | 0];
      rise(run, run.stage, S.note, a.x + 8, a.y - 40, { up: 28, dx: wind(X) * 20 + 6, ms: 2200, clear: true });
    }
    await wait(C, 600);
  }
  return true;
}
async function sparks(X, C, ms) {
  const { run, S } = X, g = X.g, end = performance.now() + ms;
  while (performance.now() < end) {
    if (DECOR.state === "shown") rise(run, run.stage, S.spark, g.cx + (Math.random() - 0.5) * 30, g.y - (50 + Math.random() * 20) * g.scale, { up: 30, dx: wind(X) * 18 + (Math.random() - 0.5) * 10, ms: 3000, frame: Math.random() < 0.5 ? 0 : 1, clear: true });
    await wait(C, 700);
  }
  return true;
}
// thick smoke in the rain and the wind, from the flames' tips: more of it in rain, to one side in a wind
async function smoke(X, C) {
  const { run, S, w } = X, g = X.g;
  while ((w.rain || w.windy) && !w.snow && !w.fog) {
    const top = (g.small ? 46 : w.storm ? 40 : w.rain ? 58 : 76) * g.scale, lee = wind(X);
    if (DECOR.state === "shown") rise(run, run.stage, S.smoke, g.cx + lee * 6 - 8 + (Math.random() - 0.5) * 12, g.y - top, { up: lee ? 24 : 40, dx: lee ? lee * 46 : (Math.random() - 0.5) * 14, ms: 2400, clear: true });
    await wait(C, w.rain ? 450 : 650);
  }
  return true;
}
// the choir comes to stand; in fog the two white caps first
async function choirUp(X, C, M) {
  if (X.w.fog) {
    const caps = M.filter((a) => a.cap === "on").map((a) => {
      const c = thing(C, X.S.cap, "cap");
      // where the figure's own cap is: the top row of its frame, its middle column
      C.place(c, xOf(X, X.g.spots[a.who2]) - 1, X.g.y - 34, 1);
      c.el.style.zIndex = "4";
      return c;
    });
    // faint figures under the two white caps, from the start
    for (const a of M) { C.place(a, xOf(X, X.g.spots[a.who2]), X.g.y, 1); turn(X, C, a, choirPose(X, false), 1); }
    await $(Promise.all([...caps.map((c) => fade(C, c, 0, 1)), ...M.map((a) => fade(C, a, 0, 0.35))]).then((r) => r.every(Boolean)));
    await wait(C, 2200);
    await $(Promise.all([...M.map((a) => fade(C, a, 0.35, 1, 1400)), ...caps.map((c) => fade(C, c, 1, 0, 1400))]).then((r) => r.every(Boolean)));
    return;
  }
  await $(Promise.all(M.map((a) => standIn(X, C, a, xOf(X, X.g.spots[a.who2]), 1, choirPose(X, false)))).then(() => true));
}
const lightScene = (X) => scene(X, async (C, g) => {
  const { run, S, D, w } = X;
  const choir = company(X, C, CHOIR), near = company(X, C, NEAR);
  const boy = near.find((a) => a.who2 === "boy"), mother = near.find((a) => a.who2 === "mother"), old = near.find((a) => a.who2 === "old");
  const by = g.small ? "old" : "lighter", edge = g.small ? 30 : 34;
  const lighter = g.small ? old : person(X, C, "lighter", { sheet: sheetKey("lighter", "twig", w.wear), name: "lighter" });
  lighter.el.style.zIndex = "4";
  // on a small card the old neighbour fetches the twig: it is in his hand as he comes to stand
  if (g.small) { old.own = false; C.swap(old, S[sheetKey("old", "twig", w.wear)]); }
  const home = xOf(X, g.spots[by]), side = home < g.cx ? -1 : 1;
  const rest = g.small ? near.filter((a) => a !== old) : near;
  await $(Promise.all([choirUp(X, C, choir), ...rest.map((a) => standIn(X, C, a, xOf(X, g.spots[a.who2]), g.spots.side < 0 ? 1 : -1)), standIn(X, C, lighter, home, -side)]).then(() => true));
  await wait(C, 700);
  const at = g.cx + side * edge * g.scale;
  await go(X, C, lighter, at, { speed: 30 });
  turn(X, C, lighter, F.BEND, -side);
  await wait(C, 1400);
  diaryMark(D, "lit");
  const low = emberSet(run, g.d, w.storm ? "flat" : g.small ? "slow" : "low", 1400);
  await wait(C, 900);
  lighter.own = g.small;
  C.swap(lighter, S[sheetKey(g.small ? "old" : "lighter", "none", w.wear)]);
  X.lit = true;
  for (const a of [...choir, ...near, lighter]) lamp(X, a);
  await wait(C, 700);
  turn(X, C, lighter, F.STAND, -side);
  await go(X, C, lighter, home, { d: -side, speed: 40 });
  await $(low);
  const more = begun(smoke(X, C));
  await wait(C, 1000);
  await $(emberSet(run, g.d, pileState("full", true, w, g.small), 2000));
  await wait(C, 500);
  // the boy looks for his twig at the front, and sees it catch
  if (boy) {
    const d = toFire(X, boy);
    turn(X, C, boy, F.NOD, d); await wait(C, 900);
    turn(X, C, boy, F.STAND, d); await wait(C, 500);
    turn(X, C, boy, F.NOD, d);
    const catching = thing(C, S.flame, "twigflame");
    C.place(catching, g.cx - 20 * g.scale, g.y - 9 * g.scale, 1); C.pose(catching, 0, 1);
    C.cycle(catching, 0, 2, 500, 1);
    await $(fade(C, catching, 0, 1, 900));
    await wait(C, 900);
    turn(X, C, boy, F.REACH, d); await wait(C, 1200);
    if (mother) {
      const md = mother.x > boy.x ? 1 : -1;
      for (let i = 0; i < 3; i++) {
        turn(X, C, boy, F.HIGH, md); await wait(C, 500);
        turn(X, C, boy, F.REACH, md); await wait(C, 400);
      }
      turn(X, C, boy, F.HIGH, md);
      turn(X, C, mother, F.NOD, -md);
      await wait(C, 900);
      turn(X, C, mother, F.STAND, toFire(X, mother));
      turn(X, C, boy, F.STAND, d);
    }
    await vanish(C, catching);
  }
  await wait(C, 1000);
  await vanish(C, ...new Set([...choir, ...near, lighter]));
  more.catch(() => {});
});
// round with the back to the fire: by way of facing us
async function about(X, C, a, away) {
  turn(X, C, a, F.FRONT, 1);
  await wait(C, 500);
  turn(X, C, a, away ? F.BEHIND : F.STAND, away ? -toFire(X, a) : toFire(X, a));
}
async function shiver(X, C, a, ms) {
  for (let t = 0; t < ms; t += 220) { turn(X, C, a, t % 440 ? F.SH1 : F.SH2, toFire(X, a)); await wait(C, 220); }
}
const fireScene = (X) => scene(X, async (C, g) => {
  const { run, w } = X;
  const choir = company(X, C, CHOIR), near = company(X, C, NEAR);
  const by = (n) => near.find((a) => a.who2 === n);
  const old = by("old"), boy = by("boy"), mother = by("mother");
  X.lit = true;
  await $(Promise.all([choirUp(X, C, choir), ...near.map((a) => standIn(X, C, a, xOf(X, g.spots[a.who2]), g.spots.side < 0 ? 1 : -1))]).then(() => true));
  const rising = begun(sing(X, C, choir, w.fog ? 19000 : 21000));
  const more = begun(smoke(X, C));
  await wait(C, 2500);
  turn(X, C, old, F.REACH, toFire(X, old));
  await wait(C, 3000);
  if (w.hot) {
    await wait(C, 3000);
    near.forEach((a) => turn(X, C, a, F.STAND, toFire(X, a)));
    // too warm: one step back, all together
    await $(Promise.all(near.map((a) => go(X, C, a, Math.max(g.left - 6, Math.min(g.right + 6, a.x - toFire(X, a) * 9)), { d: toFire(X, a), speed: 14 }))).then((r) => true));
    await wait(C, 8500);
  } else {
    const round = async (quick) => {
      await shiver(X, C, old, quick ? 900 : 1800);
      await about(X, C, old, true);
      for (const a of [boy, mother].filter(Boolean)) {
        await wait(C, quick ? 500 : 1300);
        // a look round at him
        turn(X, C, a, F.STAND, old.x > a.x ? 1 : -1);
        await wait(C, quick ? 400 : 900);
        await shiver(X, C, a, quick ? 440 : 900);
        await about(X, C, a, true);
      }
      await wait(C, quick ? 1400 : 2800);
    };
    if (w.freezing) {
      await round(true);
      await $(Promise.all(near.map((a) => about(X, C, a, false))).then(() => true));
      turn(X, C, old, F.REACH, toFire(X, old));
      await wait(C, 1500);
      await round(true);
    } else await round(false);
  }
  await $(rising);
  // the last note
  for (const a of choir) C.pose(a, choirPose(X, true), 1);
  await wait(C, 1600);
  for (const a of choir) C.pose(a, choirPose(X, false), 1);
  if (!w.hot) await $(Promise.all(near.map((a) => about(X, C, a, false))).then(() => true));
  else near.forEach((a) => turn(X, C, a, F.STAND, toFire(X, a)));
  const up = begun(sparks(X, C, 3000));
  for (let i = 0; i < 8; i++) {
    for (const a of near) if (a !== boy || i < 4) turn(X, C, a, i % 2 ? F.CLAP2 : F.CLAP1, toFire(X, a));
    if (i === 4 && boy) turn(X, C, boy, F.POINT, toFire(X, boy));
    await wait(C, 300);
  }
  for (const a of near) if (a !== boy) turn(X, C, a, F.STAND, toFire(X, a));
  await $(up);
  await vanish(C, ...choir, ...near);
  more.catch(() => {});
});
const embersScene = (X) => scene(X, async (C, g) => {
  const { w, S } = X, small = g.small, s = g.spots.side;
  const away = s;
  const old = person(X, C, "old");
  const oldX = xOf(X, s * (small ? 54 : 68));
  let other, boy = null;
  if (small) {
    boy = person(X, C, "boy");
    other = boy;
    await $(Promise.all([standIn(X, C, old, oldX, away, F.BEHIND), standIn(X, C, boy, oldX + away * 16, -away, F.SLEEP)]).then(() => true));
  } else {
    other = person(X, C, "mother", { sheet: `carry-${w.wear}`, name: "mother", noLamp: true });
    C.place(other, oldX + away * 34, g.y, -away);
    C.place(old, oldX, g.y, away); turn(X, C, old, F.BEHIND, away);
    await $(Promise.all([fade(C, old, 0, 1), fade(C, other, 0, 1)]).then((r) => r.every(Boolean)));
    C.pose(other, 0, -away);
  }
  await wait(C, 4500);
  turn(X, C, old, F.NOD, away); await wait(C, 900);
  turn(X, C, old, F.BEHIND, away); await wait(C, 700);
  turn(X, C, old, F.NOD, away); await wait(C, 900);
  turn(X, C, old, F.BEHIND, away);
  await wait(C, 10000);
  await vanish(C, old, other);
});

// No card for it: the four singers along the bottom of the screen, and no fire.
function bottom(X) {
  const { run } = X;
  return castPass(run, { side: X.side, legs: null }, async (C) => {
    const L = edgeLeg(X.side, 30), d = Math.sign(L.x1 - L.x0), mid = innerWidth / 2;
    const M = CHOIR.map((n) => person(X, C, n, { cap: PEOPLE[n].young ? "on" : "none" }));
    const each = async (a, i) => {
      await wait(C, i * 900);
      const stop = mid + d * (42 - i * 28);
      C.place(a, L.x0, L.y, d);
      a.el.style.opacity = "1";
      await go(X, C, a, stop, { speed: far(L.x0, stop, 7, 40), stand: F.FRONT });
    };
    await $(Promise.all(M.map((a, i) => begun(each(a, i)))).then(() => true));
    await sing(X, C, M, 9000);
    await wait(C, 700);
    const off = async (a, i) => { await wait(C, i * 900); await go(X, C, a, L.x1, { speed: far(a.x, L.x1, 7, 40) }); a.el.style.opacity = "0"; };
    // the one in front leaves first
    await $(Promise.all(M.map((a, i) => begun(off(a, i)))).then(() => true));
  });
}

const SCENES = { walk: walkScene, pile: pileScene, caps: capsScene, light: lightScene, fire: fireScene, embers: embersScene };
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "vbDate", { el: null }), p = planOf(ctx, D.st);
  const X = { run, ctx, p, D, S: sprites(), w: weatherOf(ctx), side: 1, lit: false };
  if (!layPile(X)) await bottom(X);
  else {
    // counted as it starts: a scroll does not hold the evening back
    const c = cell(ctx);
    if (c !== 0 && lastLight(ctx)) diaryMark(D, "last", (D.st.last || 0) + 1);
    else if (c === 3) diaryMark(D, "aft", (D.st.aft || 0) + 1);
    else if (c === 4) diaryMark(D, "dusk", (D.st.dusk || 0) + 1);
    else if (c === 5) { if (p.scene === "embers") diaryMark(D, "embers"); else diaryMark(D, "night", (D.st.night || 0) + 1); }
    await SCENES[p.scene](X);
  }
  await run.sleep(900);
}

defineSeason({
  id: "valborg-se",
  name: "Valborg",
  aka: ["Valborgsmässoafton", "Sista april"],
  since: "0.3.7",
  cultures: ["sweden"],
  region: "nationwide",
  date: DATE.fixed(4, 30),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    decor: { name: "the majbrasa", id: "valborg", min: 1 },
  },
  internals: { ART, PEOPLE, POSES, F, STATES, STAGE, planOf, sceneOf, weatherOf, pileState, spotsOf, pileAt },
});
