// duzijanca-rs: Dužijanca, 15 August in northern Bačka (a young couple hold out the loaf of new wheat; her little brother lays the cloth, guards the loaf, and sends his untidy straw ornament through the town on the slowest horse)
//
// The harvest couple are never comic and their dress is only what one source
// has; the loaf is never eaten, cut or dropped; nobody receives it. The boy,
// the slow horse, the days before, the hours and the weather are the show's
// own. No umbrellas: capes and coats are drawn here.

// ---------------------------------------------------------------- art
const DU_PAL = {
  ...PAL,
  s: "#f0c39a", k: "#1c1a1a", m: "#a0524a", h: "#6b4226", d: "#33241c", y: "#e8c25e", G: "#b4b8c2",
  W: "#fbf9f2", w: "#d6d3c8", B: "#5a7fb5", b: "#3f5f8c", g: "#d9a516", V: "#332d42", L: "#e4e0d2", l: "#b9b4a2",
  T: "#454452", D: "#4a3d63", a: "#6d5c8c", A: "#9296a4", J: "#39405a", j: "#262b3f", E: "#2f6b47", e: "#1f4a31",
  M: "#7b808c", n: "#f4f8fd", u: "#93a9c4", S: "#ffd230", z: "#c08f10", C: "#7a4c2b", c: "#4c2e18",
  N: "#3d3a4a", F: "#c3c9d3", f: "#a3aab7", H: "#b3b7c0", I: "#8a8e99", i: "#585c66", X: "#93603a", x: "#6a4326",
  Y: "#dd9a38", Z: "#f7c76e", q: "#a8681b", O: "#ee8422", Q: "#b75a0c", P: "#66493a", p: "#4a3329", R: "#b34436",
  v: "#6e9a4a", t: "#c9a45c", K: "#ffe58a", U: "#5c5462",
};
const PW = 28, PH = 36, BASE = 35, MID = 13; // a person's grid, facing right
// who: torso and leg rows, skirt or trousers, hair
const WHO = {
  bride: { t: 8, l: 9, skirt: "W", hair: "h", arm: "w", shoe: "k", bun: true },
  sister: { t: 8, l: 9, skirt: "B", hair: "h", arm: "b", shoe: "k", bun: true },
  bandas: { t: 8, l: 9, top: "L", over: "V", legs: "T", hair: "d", arm: "l", shoe: "k" },
  boy: { t: 5, l: 5, top: "W", legs: "T", hair: "y", arm: "w", shoe: "k", boy: true },
  boyb: { t: 5, l: 5, top: "W", legs: "T", hair: "y", arm: "w", shoe: "s", boy: true },
  gran: { t: 6, l: 7, skirt: "D", hair: "G", arm: "a", shoe: "k", knot: true },
  granf: { t: 6, l: 7, skirt: "D", hair: "G", arm: "a", shoe: "k", knot: true, collar: true },
  driver: { t: 8, l: 8, top: "J", legs: "T", hair: "G", arm: "j", shoe: "k", old: true },
  young: { t: 8, l: 8, top: "J", legs: "T", hair: "d", arm: "j", shoe: "k" },
  gw: { t: 8, l: 8, skirt: "E", hair: "d", arm: "e", shoe: "k", bun: true },
  gm: { t: 8, l: 9, top: "M", legs: "i", hair: "h", arm: "i", shoe: "k" },
};
// The poses. Hands [x, y] from each shoulder in a grown-up's px (far, near); x forwards (right).
const POSES = {};
const pose = (n, o = {}) => { POSES[n] = { legs: "st", L: [0, 7], R: [0, 7], ...o }; };
const pair = (n, o) => { pose(`${n}1`, { ...o, legs: o.bent ? "bA" : "a" }); pose(`${n}2`, { ...o, legs: o.bent ? "bB" : "c" }); };
pose("w0", { legs: "a", L: [2, 6], R: [-2, 6] }); pose("w1", { legs: "b" }); pose("w2", { legs: "c", L: [-2, 6], R: [2, 6] }); pose("w3", { legs: "b" });
pose("st"); pose("look", { hd: [0, -1], up: true }); pose("turn", { front: true, face: true, L: [0, 7], R: [0, 7] });
pose("cs", { L: [5, 4], R: [6, 4] }); pair("c", { L: [5, 4], R: [6, 4] });
pose("ps", { L: [5, 2], R: [6, 2] }); pair("p", { L: [5, 2], R: [6, 2] }); pair("pb", { L: [5, 6], R: [6, 6] }); pair("pk", { L: [7, 5], R: [7, 5], bent: true, lean: 2 });
pose("pks", { legs: "bent", L: [7, 5], R: [7, 5], lean: 2 });
pose("rf", { L: [1, 7], R: [8, 2] }); pose("rb", { L: [7, 2], R: [8, 3] }); pose("rl", { lean: 2, L: [6, 6], R: [7, 7] });
pose("low", { lean: 1, L: [5, 8], R: [6, 8] }); pose("point", { lean: 2, L: [0, 7], R: [9, 3], finger: true });
pose("hb", { L: [4, 5], R: [-7, 4] }); pose("up", { L: [2, -2], R: [4, -3] }); pose("hold", { L: [0, 7], R: [6, -3] });
pose("both", { L: [6, 3], R: [10, 2] }); pose("press1", { L: [4, -1], R: [10, -1] }); pose("press2", { L: [4, 1], R: [10, 1] });
pose("tie", { L: [8, 0], R: [9, -1] }); pose("pock", { L: [0, 7], R: [1, 6] }); pose("under", { L: [1, 0], R: [5, -1] });
pose("peer", { lean: 1, hd: [1, 1] }); pose("lie", { legs: "bent", lean: 4, hd: [1, 2], L: [9, 3], R: [10, 4] });
pose("stroke1", { L: [0, 7], R: [8, -3] }); pose("stroke2", { L: [0, 7], R: [11, -2] });
pose("chin", { legs: "bent", lean: 3, hd: [1, 2], L: [-1, 7], R: [-1, 7] }); pose("reach", { legs: "bent", lean: 3, hd: [0, 1], L: [-5, 6], R: [10, -2], finger: true });
pose("pl1", { L: [5, 5], R: [6, 3], hd: [0, 1] }); pose("pl2", { L: [4, 3], R: [7, 5], hd: [0, 1] }); pose("tongue", { L: [5, 3], R: [6, 5], hd: [0, 1], tongue: true });
pose("pin1", { L: [6, 2], R: [8, 3] }); pose("pin2", { L: [7, 3], R: [7, 2] });
pose("bow", { legs: "bent", lean: 3, hd: [0, 1], L: [1, 7], R: [2, 7] });
pose("sit", { legs: "sit", L: [3, 6], R: [4, 6] }); pose("sith", { legs: "sit", L: [-1, 8], R: [1, 8] });
pose("sitp1", { legs: "sit", L: [5, 5], R: [6, 3], hd: [0, 1] }); pose("sitp2", { legs: "sit", L: [4, 3], R: [7, 5], hd: [0, 1] });
pose("sitr", { legs: "sit", L: [4, 5], R: [7, 1] }); pose("sitb", { legs: "sit", lean: 4, hd: [1, 1], L: [-1, 8], R: [0, 8], o: true });
pose("kneel", { legs: "kneel", noArms: true }); pose("sleep", { legs: "sit", lean: 2, hd: [3, 4], noArms: true, shut: true });
pose("ride", { legs: "none", L: [3, 5], R: [5, 5] }); pose("nodd", { legs: "none", L: [3, 5], R: [5, 5], hd: [1, 2], shut: true });
pose("rwave1", { legs: "none", L: [1, 5], R: [4, -7] }); pose("rwave2", { legs: "none", L: [1, 5], R: [7, -5] });
pose("rpull", { legs: "none", L: [3, 5], R: [10, -5] }); pose("swave0", { L: [1, 6], R: [3, 6] }); pose("swave1", { L: [1, 5], R: [4, -7] }); pose("swave2", { L: [1, 5], R: [7, -5] }); pose("rsleep", { legs: "none", lean: -2, hd: [-2, 2], L: [2, 5], R: [3, 5], shut: true });
pose("astride", { legs: "none", lean: 3, hd: [2, 2], L: [4, 4], R: [6, 5], shut: true });
pose("lean", { hd: [2, 0], lean: 1, shut: true }); pose("hand", { L: [0, 7], R: [9, 4] }); pose("hail", { L: [0, 7], R: [8, -8] });
pose("wipe1", { lean: 2, L: [0, 7], R: [6, 6] }); pose("wipe2", { lean: 3, L: [0, 7], R: [8, 7] });
pose("armin", { L: [1, 7], R: [5, 3] }); pair("ar", { L: [1, 7], R: [5, 3] });
pose("hw", { L: [0, 7], R: [5, -7] }); pair("hw", { L: [0, 7], R: [5, -7] });
pose("fan1", { L: [0, 7], R: [7, -1] }); pose("fan2", { L: [0, 7], R: [8, 2] });
pose("rfan1", { legs: "none", L: [3, 5], R: [7, -1] }); pose("rfan2", { legs: "none", L: [3, 5], R: [8, 2] });
// towards us: the couple with the loaf between them
pose("fs", { front: true, L: [-1, 7], R: [1, 7] }); pose("fhw", { front: true, L: [-1, 7], R: [2, -7] });
for (const [n, L, R, elbow] of [["fr", [10, 2], [5, 2], 0], ["fl", [-5, 2], [-10, 2], 1], ["frl", [10, 8], [5, 8], 0], ["fll", [-5, 8], [-10, 8], 1]]) { pose(n, { front: true, L, R, elbow }); pair(n, { front: true, L, R, elbow }); }
// the ring: a hand out to each side, up, level or down; 3: that hand goes back behind the body (the ring's far side)
const DY = [-3, 2, 5], RING = [...DY, null];
RING.forEach((l, i) => RING.forEach((r, j) => { for (const [k, legs] of [["", "st"], ["a", "a"], ["c", "c"], ["j", "tuck"]]) pose(`r${i}${j}${k}`, { front: true, legs, L: l == null ? [2, 5] : [-6, l], R: r == null ? [-2, 5] : [6, r], straight: true, hideL: l == null, hideR: r == null }); }));
const NAMES = Object.keys(POSES);
const FR = Object.fromEntries(NAMES.map((n, i) => [n, i]));

// Where a pose's parts are, in the grid (pure).
function geo(who, name) {
  const w = WHO[who], p = POSES[name], k = w.t / 8, lean = p.lean || 0, hd = p.hd || [0, 0];
  const hip = p.legs === "sit" ? BASE - 4 : p.legs === "kneel" ? BASE - 9 : p.legs === "bent" || p.legs === "bA" || p.legs === "bB" ? BASE - w.l + (w.boy ? 2 : 4) : p.legs === "none" ? BASE + 1 : p.legs === "tuck" ? BASE - w.l - 1 : BASE - w.l + 1;
  const top = hip - w.t, sy = top + 1, ux = Math.round(lean * 0.8);
  const shL = p.front ? MID - (w.boy ? 3 : 4) : MID - 1 + ux, shR = p.front ? MID + (w.boy ? 3 : 4) : MID + 1 + ux;
  const at = (sx, h) => [sx + Math.round(h[0] * (w.boy ? 0.75 : 1)), sy + Math.round(h[1] * k)];
  const hx = MID - 3 + lean + hd[0], hy = top - 6 + hd[1];
  const hands = [at(shL, p.L), at(shR, p.R)];
  return { hip, top, sy, shL, shR, hx, hy, hands, head: [hx + 3, hy], mouth: [hx + (p.front ? 3 : 5), hy + 5], chest: [MID + ux + (p.front ? 1 : 2), sy + 2], neck: [MID + ux, sy], mid: [Math.round((hands[0][0] + hands[1][0]) / 2), Math.round((hands[0][1] + hands[1][1]) / 2)], pocket: [MID + 1, hip - 1] };
}

// raincoats, knee long, and the shade of each
const COATS = { boy: "R", gran: "B", gm: "v", gw: "O", driver: "M", young: "b", sister: "v" };
const SHADE = { R: "m", B: "b", v: "E", O: "Q", M: "i", b: "j" };
// the boy asleep: sitting on the bench, his back bent down to the table top, the cheek lying on his arm there.
// Rows 0..29 are at or above the table's top; left of column 11 he is beside the table.
function dozer(w, wx) {
  const g = grid(PW, PH), [P, H, V] = pen(g), coat = wx === "rain" || wx === "snow" || wx === "cold";
  const c = coat ? COATS.boy : w.top, d = coat ? SHADE[COATS.boy] : "w";
  H(3, 9, 30, w.legs); H(3, 10, 31, w.legs); for (let y = 32; y <= 34; y++) H(9, 10, y, w.legs); H(9, 11, 35, w.shoe);
  for (let x = 4; x <= 15; x++) { const top = 29 - Math.round((x - 3) * 0.55); for (let y = top; y <= Math.min(x < 11 ? top + 4 : 29, top + 5); y++) P(x, y, y === top ? d : c); }
  // the head on its side, crown to the right, the closed eyes one above the other
  H(16, 20, 22, w.hair); H(15, 21, 23, w.hair); for (let y = 24; y <= 27; y++) { H(15, 18, y, "s"); H(19, 22, y, w.hair); }
  H(17, 18, 24, "C"); H(17, 18, 26, "C"); P(15, 25, "m"); P(18, 23, w.hair);
  if (wx === "rain") { for (let y = 21; y <= 27; y++) H(20, 23, y, "B"); V(19, 21, 27, "b"); H(17, 19, 21, "B"); }
  // his arm on the table, bent round what lies there
  H(13, 26, 28, c); H(13, 26, 29, coat ? d : "l"); V(25, 26, 27, c); H(26, 27, 28, "s"); H(26, 27, 29, "s");
  if (wx === "snow") H(6, 9, 26, "n");
  return out(g);
}

// One figure. wx: dry, hot, rain, snow, cold; blow: -1 / 1 cloth to the grid's left / right, 0 still.
function figure(who, name, wx, blow) {
  const w = WHO[who], p = POSES[name], q = geo(who, name), g = grid(PW, PH), [P, H, V] = pen(g);
  if (name === "sleep" && w.boy) return dozer(w, wx);
  const coat = wx === "rain" || wx === "snow" || wx === "cold", couple = who === "bride" || who === "sister" || who === "bandas";
  const coatC = coat && !couple ? COATS[who.replace(/f$|b$/, "")] : null;
  const topC = wx === "hot" && w.top === "J" ? "L" : wx === "hot" && who === "gm" ? "L" : w.top;
  const armC = coatC ? SHADE[coatC] : coat ? "N" : wx === "hot" && (w.top === "J" || who === "gm") ? "l" : w.arm;
  const slim = w.boy ? 0 : 1;
  const ux = (y) => (p.lean ? Math.round(p.lean * Math.max(0, Math.min(1, (q.hip - y) / w.t))) : 0);
  const hand = ([x, y]) => { H(x - 1, x, y, "s"); H(x - 1, x, y + 1, "s"); };
  const arm = (i) => {
    if (p.noArms) return;
    const sx = i ? q.shR : q.shL, [x, y] = q.hands[i], c = i ? armC : coat ? armC : w.arm;
    const to = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, c); line(g, x0 + (i ? -1 : 1), y0, x1 + (i ? -1 : 1), y1, c); };
    if (p.elbow === i) { const ex = Math.round(sx + (x - sx) * 0.3), ey = q.sy + 4; to(sx, q.sy, ex, ey); to(ex, ey, x, y); }
    else to(sx, q.sy, x, y);
    hand([x, y]);
    if (p.finger && i) H(x + 1, x + 2, y, "s");
  };
  if (!p.front && !p.straight) arm(0);
  if (p.hideL) arm(0);
  if (p.hideR) arm(1);
  // legs
  const leg = (x0, y0, x1, y1, c) => { line(g, x0, y0, x1, y1, c); line(g, x0 + 1, y0, x1 + 1, y1, c); };
  const shoe = (x, y) => H(x, x + (w.boy ? 2 : 2), y, w.shoe);
  const legC = w.skirt ? "s" : w.legs;
  if (p.legs === "sit") {
    H(MID - 2, MID + 5, q.hip, w.skirt || legC); H(MID - 2, MID + 5, q.hip + 1, w.skirt || legC);
    leg(MID + 4, q.hip + 1, MID + 4, BASE - 1, w.skirt ? w.skirt : w.boy ? "s" : legC);
    if (w.skirt) { for (let y = q.hip + 2; y < BASE - 1; y++) H(MID + 2, MID + 6, y, w.skirt); }
    shoe(MID + 4, BASE);
  } else if (p.legs === "kneel") {
    H(MID - 2, MID + 3, q.hip, legC); H(MID - 2, MID + 3, q.hip + 1, legC); H(MID - 5, MID + 2, q.hip + 2, legC); H(MID - 6, MID - 5, q.hip + 2, w.shoe);
  } else if (p.legs !== "none") {
    const y0 = q.hip, h = BASE - y0, st = (w.boy && { bent: [-3, 1], bA: [-3, 2], bB: [1, -2] }[p.legs]) || { a: [-4, 3], c: [3, -4], b: [-1, 0], st: [-3, 1], bent: [-4, 2], bA: [-5, 3], bB: [2, -4], tuck: [-4, 2] }[p.legs];
    const foot = p.legs === "tuck" ? BASE - 5 : BASE;
    st.forEach((dx) => {
      const x = MID + dx;
      if (p.legs[0] === "b" && p.legs !== "b") { leg(MID - 1, y0, x + 3, y0 + (h >> 1), legC); leg(x + 3, y0 + (h >> 1), x, foot - 1, legC); }
      else leg(MID + (dx < 0 ? -2 : 1), y0, x, foot - 1, legC);
      if (w.boy) { for (let y = y0; y < y0 + 3; y++) { const a = MID + Math.round((dx < 0 ? -2 : 1) + ((dx - (dx < 0 ? -2 : 1)) * (y - y0)) / h); H(a, a + 1, y, w.legs); } }
      shoe(x, foot);
    });
  }
  // dress
  if (w.skirt && p.legs !== "none" && p.legs !== "kneel" && p.legs !== "sit") {
    const end = coatC ? q.hip + (w.l > 7 ? 4 : 3) : who === "gran" || who === "granf" || who === "gw" ? BASE - 2 : BASE - 1, sway = p.legs === "a" ? 1 : p.legs === "c" ? -1 : 0;
    for (let y = q.hip; y <= end; y++) {
      const t = (y - q.hip) / Math.max(1, end - q.hip), a = MID - 3 - Math.round(t * 2), b = MID + 2 + Math.round(t * 2);
      H(a + (y > end - 2 ? sway : 0), b + (y > end - 2 ? sway : 0), y, w.skirt);
      if (who === "bride" && y === end - 1) H(a, b, y, "g");
      if (blow && t > 0.5) H(blow < 0 ? a - Math.abs(blow) - 1 : b + 1, blow < 0 ? a - 1 : b + Math.abs(blow) + 1, y, w.skirt);
    }
  }
  // torso
  const bodyC = w.skirt || topC;
  for (let y = q.top; y < q.hip; y++) {
    const o = ux(y), a = MID - 3 + o + (w.boy ? 1 : 0) - (p.front && slim ? 1 : 0), b = MID + 2 + o - (w.boy ? 0 : 0) + (p.front && slim ? 1 : 0);
    H(a, b, y, bodyC);
    if (w.over) { H(a, a + 1, y, w.over); H(b - (p.front ? 1 : 2), b, y, w.over); if (y > q.top + 4) H(a, b, y, w.over); }
    if (who === "gm" && wx !== "hot") V(MID + 1 + o, y, y, "W");
  }
  if (who === "bride") { for (const dx of [-2, 0, 2]) P(MID + dx + ux(q.sy) + (p.front ? 0 : 1), q.sy + 1, "g"); P(MID + ux(q.sy) + 1, q.sy, "g"); }
  if (w.collar && !coat) { H(MID - 2 + ux(q.top), MID + 2 + ux(q.top), q.top, "W"); H(MID - 1 + ux(q.sy), MID + 1 + ux(q.sy), q.sy, "W"); }
  if (w.boy && p.legs !== "none") H(MID - 2 + ux(q.hip - 1), MID + 2 + ux(q.hip - 1), q.hip - 1, w.legs);
  if (coat) {
    const end = p.legs === "none" || p.legs === "sit" || p.legs === "kneel" ? q.hip - 1 : Math.min(BASE - 3, q.hip + (w.boy ? 1 : w.legs ? 3 : 2));
    for (let y = q.top; y <= end; y++) {
      const o = ux(y), t = Math.max(0, y - q.hip), a = MID - (w.boy ? 3 : 4) + o - Math.round(t / 3), b = MID + (w.boy ? 2 : 3) + o + Math.round(t / 3);
      if (couple) { H(a - 1, a + 1, y, "N"); H(p.front ? b - 1 : b, b + 1, y, "N"); }
      else { H(a, b, y, coatC); if (y > q.sy && (y - q.sy) % 2) P(MID + o + 1, y, "W"); }
      if (blow && y > end - 2) H(blow < 0 ? a - 1 - Math.abs(blow) : b + 1, blow < 0 ? a - 1 : b + 1 + Math.abs(blow), y, couple ? "N" : coatC);
    }
  }
  // head
  const x = q.hx, y = q.hy, front = p.front, hair = w.hair;
  H(x + 1, x + 4, y, hair); H(x, x + 5, y + 1, hair);
  for (let r = 2; r <= 5; r++) H(x + (front ? 0 : 1), x + (r > 4 ? 4 : 5), y + r, "s");
  if (front) { V(x, y + 2, y + 3, hair); V(x + 5, y + 2, y + 3, hair); H(x + 1, x + 4, y + 2, "s"); P(x, y + 5, "."); P(x + 5, y + 5, "."); }
  else { V(x, y + 2, y + 4, hair); P(x + 1, y + 2, hair); }
  const e = front ? [1, 4] : [2, 4], ey = y + 3 - (p.up ? 1 : 0);
  if (p.shut) { if (front) { P(x + 1, ey, "C"); P(x + 4, ey, "C"); } else { H(x + 1, x + 2, ey, "C"); P(x + 4, ey, "C"); } }
  else { P(x + e[0], ey, "k"); P(x + e[1], ey, "k"); }
  if (p.o) { P(x + 4, y + 5, "k"); P(x + 5, y + 5, "m"); } else P(x + (front ? 2 : 3), y + 5, "m");
  if (front && !p.o) P(x + 3, y + 5, "m");
  if (p.tongue) { P(x + 4, y + 5, "R"); P(x + 4, y + 6, "R"); }
  if (w.bun) { H(x - 2, x, y + 2, hair); H(x - 2, x, y + 3, hair); P(x - 1, y + 4, hair); }
  if (w.knot) { H(x + 1, x + 3, y - 1, hair); H(x + 1, x + 3, y - 2, hair); }
  if (w.boy) { P(x + 1, y - 1, hair); P(x + 3, y - 1, hair); P(x + 5, y, hair); P(x + 3, y - 2, hair); }
  if (w.old) { H(x + 2, x + 5, y + 4, "G"); V(x + 2, y + 5, y + 6, "G"); V(x + 5, y + 5, y + 6, "G"); P(x + 4, y + 5, "m"); }
  if (blow && (w.skirt || who === "boy") && !(wx === "rain" && !couple)) {
    const strands = Math.abs(blow) > 1 ? [[0, 2], [1, 3], [2, 3], [0, 4], [1, 5], [2, 6]] : [[0, 1], [1, 2], [2, 2], [0, 3], [1, 4], [2, 4]];
    for (const [dx, dy] of strands) P(blow < 0 ? x - 1 - dx : x + 6 + dx, y + dy, hair);
  }
  if (wx === "rain" && !couple) { // a headscarf that leaves the hair seen, or a rain hat over all of it
    if (w.skirt) { const c = who === "gw" ? "v" : "R"; H(x + 1, x + 4, y - (w.knot ? 2 : 1), c); H(x, x + 5, y - (w.knot ? 1 : 0), c); if (w.knot) H(x, x + 5, y, c); P(x - 1, y + 1, c); }
    else if (who !== "driver") { const c = w.boy ? "B" : SHADE[coatC]; H(x + 1, x + 4, y - 2, c); H(x, x + 5, y - 1, c); H(x - 1, x + 6, y, c); }
  }
  if (coat && !couple && wx !== "rain") { const o = ux(q.top); H(MID - 3 + o, MID + 3 + o, q.top, "t"); const t = blow > 0 ? MID + 4 + o : MID - 4 + o;  V(t, q.top, q.top + 3, "t"); if (blow) H(blow < 0 ? t - 2 : t + 1, blow < 0 ? t - 1 : t + 2, q.top + 1, "t"); }
  if ((p.front || p.straight) && !p.hideL) arm(0);
  if (!p.hideR) arm(1);
  if (wx === "snow") {
    if (!w.bun && who !== "bandas") { H(x + 1, x + 4, y - (w.knot ? 2 : 1), "n"); }
    else if (who !== "bandas") H(x + 1, x + 4, y, "n");
    const o = ux(q.top); H(MID - 4 + o, MID - 3 + o, q.top, "n"); H(MID + 3 + o, MID + 4 + o, q.top, "n"); P(MID - 4 + o, q.top + 1, "u"); P(MID + 4 + o, q.top + 1, "u");
    if (w.bun || w.knot) H(x - 1, x + 1, y + (w.knot ? -2 : 1), "n");
  }
  return out(g);
}
const WXS = ["dry", "hot", "rain", "snow", "cold"], BLOWS = { "": 0, L: -1, R: 1, L2: -2, R2: 2 };
const PERSON_DEFS = {};
for (const who of Object.keys(WHO)) for (const wx of WXS) for (const [b, v] of Object.entries(BLOWS)) {
  let made = null;
  PERSON_DEFS[`${who}_${wx}${b}`] = { pal: DU_PAL, get frames() { return made || (made = NAMES.map((n) => figure(who, n, wx, v))); } };
}
const PEOPLE = Object.fromEntries(Object.entries(PERSON_DEFS).map(([k, d]) => [k, lazyArt({ s: d })]));
const personArt = (k) => PEOPLE[k]().s;

// ---- things
const draw = (w, h, fn) => { const g = grid(w, h), [P, H, V] = pen(g); fn(g, P, H, V); return out(g); };
const oval = (g, cx, cy, rx, ry, ch) => { for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) px(g, x, y, ch); };
const loafF = draw(12, 7, (g, P, H) => { oval(g, 5.5, 5, 6, 5.2, "Y"); oval(g, 4.5, 2.6, 3.4, 2, "Z"); H(1, 10, 6, "q"); });
// the second cloth over the loaf in rain, its long end hanging to the left
const coverF = draw(24, 11, (g, P, H, V) => { oval(g, 17.5, 5, 6.5, 5.2, "W"); for (let y = 5; y <= 8; y++) H(11, 23, y, "W"); H(12, 22, 8, "w"); line(g, 12, 6, 2, 9, "W"); line(g, 12, 7, 2, 10, "W"); line(g, 12, 8, 4, 10, "w"); V(15, 5, 8, "w"); V(20, 4, 8, "w"); });
// a loaf in a folded cloth, its ends up over it
const wrapF = draw(16, 9, (g, P, H) => { oval(g, 7.5, 6, 6, 5, "Y"); oval(g, 7, 3.5, 3, 1.6, "Z"); for (let y = 5; y <= 8; y++) H(1, 14, y, "W"); line(g, 1, 5, 5, 2, "W"); line(g, 2, 5, 6, 3, "W"); line(g, 14, 5, 10, 2, "W"); line(g, 13, 5, 9, 3, "W"); H(1, 14, 8, "w"); });
// the folded cloth, still and with a corner lifted by the wind
const foldF = [0, -1, 1].map((k) => draw(13, 6, (g, P, H) => { H(2, 10, 2, "W"); H(2, 10, 3, "W"); H(2, 10, 4, "w"); H(2, 10, 5, "W"); if (k < 0) { H(0, 2, 1, "W"); H(0, 1, 0, "w"); P(1, 2, "W"); } if (k > 0) { H(10, 12, 1, "W"); H(11, 12, 0, "w"); P(11, 2, "W"); } }));
// folded over a forearm, the lower edge slanting; the gust lifts its hanging end to one side
const onArmF = [0, -1, 1].map((k) => draw(9, 5, (g, P, H) => { [7, 7, 6, 4, 2].forEach((n, y) => { const o = 1 + (y > 2 ? k : 0); H(o, o + n - 1, y, "W"); }); H(2, 6, 1, "w"); }));
const palmF = draw(2, 2, (g, P, H) => { H(0, 1, 0, "s"); H(0, 1, 1, "s"); });
// a cloth filling with wind: a flat dome with a hem that lifts
const billowF = draw(28, 10, (g, P, H, V) => { for (let y = 0; y <= 7; y++) { const h = Math.round(Math.sqrt(1 - ((7 - y) / 8) ** 2) * 13); H(13 - h, 13 + h, y, "W"); } H(0, 26, 8, "w"); H(22, 27, 9, "W"); line(g, 8, 2, 5, 7, "w"); line(g, 16, 1, 19, 7, "w"); });
// the end of the table's cloth, flapping
const flapF = [0, 1].map((k) => draw(8, 7, (g, P, H) => { for (let y = 0; y < 6; y++) { const w = k ? 2 + Math.min(4, y) : 2, x = k ? y >> 1 : 0; H(8 - x - w, 7 - x, y, y === 5 ? "w" : "W"); } }));
const neatF = draw(5, 5, (g, P, H) => { for (const [x, y] of [[0, 0], [2, 0], [4, 0], [0, 4], [2, 4], [4, 4]]) P(x, y, "S"); H(1, 3, 1, "S"); H(0, 4, 2, "S"); H(1, 3, 3, "S"); P(2, 2, "z"); });
const wildF = draw(8, 6, (g, P) => { line(g, 1, 0, 6, 5, "S"); line(g, 6, 0, 0, 4, "S"); line(g, 4, 0, 3, 5, "S"); line(g, 0, 2, 7, 3, "S"); P(4, 3, "z"); P(3, 2, "z"); });
const wildBackF = draw(8, 6, (g) => { stamp(wildF, [], 0, 0).forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") px(g, 7 - x, y, c === "S" ? "z" : "S"); })); });
const basketF = draw(11, 6, (g, P, H) => { for (const x of [1, 4, 7]) { H(x, x + 2, 1, "S"); P(x + 1, 0, "S"); P(x + 1, 2, "S"); } H(0, 10, 2, "C"); for (let y = 3; y <= 5; y++) H(y - 2, 12 - y, y, y % 2 ? "t" : "C"); });
const boardF = draw(14, 2, (g, P, H) => { H(0, 13, 0, "t"); H(0, 13, 1, "C"); });
const pumpkinF = draw(9, 8, (g, P, H, V) => { oval(g, 4, 4.5, 4.6, 3.6, "O"); V(2, 2, 7, "Q"); V(6, 2, 7, "Q"); V(4, 0, 1, "v"); P(5, 0, "v"); });
// the wreath: a slim ring of ears, some standing off
const wreathF = [false, true].map((full) => draw(11, 7, (g, P) => {
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, x = Math.round(5 + Math.cos(a) * 4.4), y = Math.round(3.6 + Math.sin(a) * 2); if (full || Math.sin(a) >= 0) P(x, y, i % 2 ? "z" : "S"); }
  for (const [x, y] of full ? [[0, 1], [3, 0], [7, 0], [10, 2], [2, 6], [8, 6]] : [[0, 2], [2, 6], [8, 6]]) P(x, y, "S");
}));
// slid down: the back of the ring is behind the head, only the sides by the ears and the front show
wreathF.push(draw(11, 9, (g, P, H) => {
  for (let y = 1; y <= 6; y++) { P(0, y, y % 2 ? "S" : "z"); P(10, y, y % 2 ? "z" : "S"); }
  for (let x = 1; x <= 9; x++) P(x, x < 2 || x > 8 ? 7 : 8, x % 2 ? "S" : "z");
  P(0, 0, "S"); P(10, 0, "S");
}));
const hatF = [0, 1, 2, 3, 4].map((n) => draw(13, 7, (g, P, H) => {
  const k = n > 2 ? n - 2 : n, g1 = n > 2 ? 1 : 0;
  H(4, 8, 0, "U"); H(3, 9, 1, "U"); H(3, 9, 2, "U"); H(3, 9, 3, "U"); H(3, 9, 4, "U"); H(0, 12, 5, "U"); H(1, 11, 6, "k");
  if (k) { for (let x = 2; x <= 10; x++) P(x, 3 + (x % 2), "S"); for (const [x, y] of [[1, 2], [2, 1], [5, 2], [8, 2], [10, 1], [11, 2]]) P(x - g1, y, "S"); P(4, 4, "z"); P(8, 3, "z"); }
  if (k === 2) { H(4, 8, 0, "n"); H(1, 3, 5, "n"); H(9, 11, 5, "n"); P(2, 2, "n"); P(10, 2, "n"); }
}));
const capF = draw(10, 3, (g, P, H) => { H(2, 6, 0, "i"); H(1, 7, 1, "i"); H(1, 7, 2, "i"); H(8, 9, 2, "T"); });
const earF = [9, 8, 7, 6].map((n) => draw(3, 9, (g, P, H, V) => { V(1, 9 - n, 8, "t"); for (let y = 9 - n; y < 12 - n; y++) { P(0, y, "S"); P(2, y, "S"); P(1, y, "z"); } }));
const sheafF = draw(5, 9, (g, P, H) => { for (const x of [0, 2, 4]) { line(g, 2, 6, x, 2, "t"); P(x, 0, "S"); P(x, 1, "S"); } line(g, 2, 6, 1, 8, "t"); line(g, 2, 6, 3, 8, "t"); H(1, 3, 6, "z"); });
const brushF = draw(6, 3, (g, P, H) => { H(0, 5, 0, "c"); H(0, 5, 1, "t"); for (let x = 0; x < 6; x += 2) P(x, 2, "t"); });
const brushUpF = draw(3, 6, (g, P, H, V) => { V(0, 0, 5, "c"); V(1, 0, 5, "t"); for (let y = 0; y < 6; y += 2) P(2, y, "t"); });
// the brush in the pocket: its top sticks out over the flap
const brushOutF = draw(5, 5, (g, P, H) => { H(1, 2, 0, "c"); H(1, 2, 1, "t"); P(3, 0, "t"); P(3, 2, "t"); H(1, 2, 2, "t"); H(0, 4, 3, "k"); H(0, 4, 4, "J"); });
const printF = draw(4, 4, (g, P, H) => { H(0, 2, 3, "u"); });
const stubbleOf = (w) => draw(w, 4, (g, P, H, V) => { for (let x = 1; x < w - 1; x += 3) { V(x, 1 + (x % 2), 3, "t"); P(x + 1, 3, "z"); } });
const shawlF = draw(12, 5, (g, P, H) => { H(3, 8, 0, "A"); H(1, 10, 1, "A"); H(0, 11, 2, "A"); H(2, 9, 2, "G"); H(0, 3, 3, "A"); H(8, 11, 3, "A"); for (const x of [0, 2, 9, 11]) P(x, 4, "G"); });
const lampF = draw(7, 24, (g, P, H, V) => { H(1, 5, 0, "k"); H(1, 5, 1, "K"); H(1, 5, 2, "S"); H(1, 5, 3, "K"); H(1, 5, 4, "k"); V(1, 1, 3, "k"); V(5, 1, 3, "k"); V(3, 5, 23, "c"); H(1, 5, 23, "c"); });
const ringArmOf = (c, d) => draw(22, 14, (g, P, H) => { // the boy's two sleeves round the loaf, hands nearly meeting in front
  for (const m of [0, 1]) {
    const X = (x) => (m ? 21 - x : x), side = (x0, x1, y, ch) => H(Math.min(X(x0), X(x1)), Math.max(X(x0), X(x1)), y, ch);
    for (const [a, b, cc, e] of [[5, 2, 1, 4], [1, 4, 0, 7], [0, 7, 3, 11], [3, 11, 6, 12]]) for (const k of [0, 1, 2]) line(g, X(a + k), b, X(cc + k), e, k === 2 ? d : c);
    side(7, 9, 11, "s"); side(7, 9, 12, "s"); side(7, 8, 13, "s");
  }
});
const ringArmF = ringArmOf("W", "w"), ringArmRF = ringArmOf("R", "m");
// the shawl laid along a bent back
const drapeF = draw(11, 10, (g, P, H) => { for (let x = 0; x < 11; x++) { const top = 6 - Math.round(x * 0.55); for (let y = top; y < top + 4; y++) P(x, y, y === top + 2 ? "G" : "A"); if (x % 3 === 0) P(x, top + 4, "G"); } });
const strawF = draw(16, 6, (g) => { for (let i = 0; i < 10; i++) line(g, i + 3, 5 - (i % 2), 3 + ((i * 7) % 10), 2 + (i % 3), i % 3 ? "t" : "K"); });
// the table: bare, the cloth half laid, laid with a corner turned under, smooth
const table = (w) => [0, 1, 2, 3].map((k) => draw(w, 6, (g, P, H, V) => {
  H(0, w - 1, 0, "t"); H(0, w - 1, 1, "C"); for (const x of [2, w - 4]) { V(x, 2, 5, "C"); V(x + 1, 2, 5, "c"); }
  if (!k) return;
  const to = k === 1 ? w >> 1 : w - 1;
  for (let y = 0; y <= 2; y++) H(0, to, y, "W");
  H(0, to, 3, "w"); for (let x = 7; x < to; x += 9) V(x, 1, 3, "w");
  if (k === 1) V(to, 0, 4, "w");
  if (k === 2) { for (let y = 1; y <= 3; y++) H(0, 7 - y * 2, y, "."); line(g, 7, 1, 2, 3, "w"); line(g, 8, 1, 4, 3, "w"); H(0, 4, 2, "C"); V(2, 2, 3, "C"); }
}));
const benchF = (w, h = 6) => draw(w, h, (g, P, H, V) => { H(0, w - 1, 0, "t"); H(0, w - 1, 1, "c"); for (const x of [1, w - 3]) { V(x, 2, h - 1, "c"); V(x + 1, 2, h - 1, "c"); } });
const houseF = [0, 1].map((open) => draw(36, 34, (g, P, H, V) => {
  for (let y = 0; y < 7; y++) H(Math.max(0, 5 - y), Math.min(35, 30 + y), y, y % 3 === 2 ? "x" : "m");
  for (let y = 7; y < 34; y++) H(2, 33, y, "W");
  H(2, 33, 7, "w"); H(2, 33, 33, "l"); H(2, 33, 32, "l"); V(2, 7, 33, "w"); V(33, 7, 33, "w");
  for (let y = 14; y <= 33; y++) H(6, 15, y, open ? "d" : "E"); V(5, 13, 33, "c"); V(16, 13, 33, "c"); H(5, 16, 13, "c");
  if (!open) { P(13, 24, "g"); V(10, 15, 32, "e"); }
  for (let y = 16; y <= 23; y++) H(22, 29, y, "b"); H(21, 30, 15, "C"); H(21, 30, 24, "C"); V(25, 16, 23, "C"); V(21, 15, 24, "C"); V(30, 15, 24, "C");
}));
const treeF = (fog) => draw(24, 40, (g, P, H, V) => { for (let y = 20; y < 40; y++) H(11, 13, y, fog ? "f" : "c"); const c = fog ? ["F", "f"] : ["E", "e"]; oval(g, 12, 12, 11, 11, c[0]); oval(g, 7, 17, 6, 6, c[0]); oval(g, 17, 16, 6, 7, c[0]); for (let i = 0; i < 24; i++) P(4 + ((i * 7) % 17), 5 + ((i * 5) % 15), c[1]); });
const shelterF = (w) => draw(w, 38, (g, P, H, V) => { H(0, w - 1, 0, "t"); H(0, w - 1, 1, "C"); H(0, w - 1, 2, "c"); for (let x = 5; x < w; x += 7) V(x, 0, 1, "c"); for (const x of [1, w - 3]) { V(x, 3, 37, "C"); V(x + 1, 3, 37, "c"); } });
// stooks: sheaves leaning together on stubble; plain, dark (wet), with snow, grey (fog)
const stookF = ["t", "x", "t", "f"].map((c, k) => draw(22, 28, (g, P, H, V) => {
  const head = k === 1 ? "z" : k === 3 ? "F" : "S", stalk = ["z", "c", "z", "M"][k];
  for (let y = 9; y < 28; y++) { const h = Math.round(4 + ((y - 9) / 18) * 6); H(11 - h, 11 + h, y, c); }
  for (const [x0, x1] of [[2, 8], [6, 10], [19, 14], [15, 12], [11, 11]]) line(g, x0, 27, x1, 10, stalk);
  // the ears, each on its own straw
  for (const [x, y] of [[3, 7], [6, 3], [9, 5], [12, 1], [15, 4], [18, 7]]) { line(g, x, y + 4, 11 + Math.round((x - 11) / 2), 11, c); V(x, y, y + 3, head); P(x - 1, y + 1, head); P(x + 1, y + 2, head); }
  H(7, 15, 14, k === 3 ? "f" : "z"); H(7, 15, 15, k === 3 ? "f" : "C");
  if (k === 2) { for (const [x, y] of [[3, 7], [6, 3], [9, 5], [12, 1], [15, 4], [18, 7]]) P(x, y - 1, "n"); H(8, 14, 10, "n"); H(9, 13, 9, "u"); }
}));
// the horse, facing right. frames: 0-3 walk, 4 stand, 5 head to us, 6 head back, 7 asleep, 8 the ear turned, 9 nose in hair, 10 squint, 11 lips out.
// orn: the untidy ornament on the cheek strap; blow: 1, 2 the mane and tail in the wind
const horse = (coat, snow, orn, blow) => Array.from({ length: 12 }, (_, f) => draw(36, 30, (g, P, H, V) => {
  const [c, s, m] = coat === "X" ? ["X", "x", "c"] : ["H", "I", "i"];
  const st = [[-2, 2, 2, -2], [0, 0, 0, 0], [2, -2, -2, 2], [0, 0, 0, 0]][f < 4 ? f : 1];
  [[8, 0], [11, 1], [20, 2], [23, 3]].forEach(([x, i]) => {
    const d = st[i], tip = f === 7 && i === 0, col = i % 2 ? c : s, end = tip ? 27 : 28;
    for (let o = 0; o < 2; o++) line(g, x + o, 17, x + o + d, end, col);
    H(x + d - (tip ? -1 : 0), x + d + 2, end + (tip ? 0 : 1), "k"); if (tip) P(x + 2, 28, "k");
  });
  oval(g, 15.5, 15, 10.5, 5.6, c); oval(g, 9, 14, 5, 5.4, c); H(9, 20, 20, s);
  for (let i = 0; i < 3; i++) line(g, 5 - i, 12 + i, blow ? i : 2 + (f % 2), blow ? 13 + i * 3 + blow * 2 : 23, m);
  // neck and head
  const H0 = { 7: [29, 16], 8: [29, 16], 9: [31, 13], 10: [29, 8], 11: [29, 8], 5: [27, 6], 6: [21, 5] }[f] || [28, 6];
  const [hx, hy] = H0, nx = f === 6 ? 23 : hx - 2;
  for (let o = 0; o < 6; o++) line(g, 20 + o, 13 + (o >> 1), nx - 3 + o, hy + 1, c);
  for (let o = 0; o < 2; o++) line(g, 19 + o, 11, nx - 4 + o, hy - 1, m);
  if (blow) for (let i = 0; i < 3; i++) { const t = i / 2, x = Math.round(19 + (nx - 23) * t), y = Math.round(10 + (hy - 11) * t); line(g, x, y, x - 2 - blow, y - 2 + (i % 2) * (blow - 1), m); }
  const knot = (cx, cy) => { V(cx, cy - 5, cy - 3, "c"); line(g, cx - 3, cy - 3, cx + 3, cy + 3, "S"); line(g, cx + 3, cy - 3, cx - 3, cy + 3, "S"); H(cx - 3, cx + 3, cy, "S"); V(cx, cy - 3, cy + 3, "S"); P(cx, cy, "z"); };
  if (f === 5) { oval(g, hx, hy + 3, 3.2, 5, c); H(hx - 2, hx + 2, hy + 7, s); P(hx - 2, hy + 2, "k"); P(hx + 2, hy + 2, "k"); P(hx - 1, hy + 7, "k"); P(hx + 1, hy + 7, "k"); V(hx - 3, hy - 3, hy - 1, c); V(hx + 3, hy - 3, hy - 1, c); V(hx, hy - 1, hy + 2, m); H(hx - 3, hx + 3, hy + 4, "c"); if (orn) knot(hx - 4, hy + 8); return; }
  const dir = f === 6 ? -1 : 1, X = (d) => hx + d * dir;
  oval(g, X(0), hy + 1, 3, 3, c);
  const drop = f === 7 || f === 8 ? 1 : f === 9 ? 0.4 : 0.6;
  for (let d = 1; d <= (f === 11 ? 5 : 4); d++) V(X(d), hy + Math.round(d * drop), hy + Math.round(d * drop) + (d > 3 ? 2 : 3), d > 2 ? s : c);
  P(X(3), hy + Math.round(3 * drop) + 1, "k");
  if (f === 11) { H(X(4), X(5), hy + 6, s); H(X(2), X(4), hy + 7, s); }
  if (f === 7 || f === 8) H(X(0), X(1), hy + 1, "k"); else if (f !== 10 && f !== 11) P(X(0), hy + 1, "k");
  if (f === 8) { H(X(-4), X(-2), hy - 2, c); P(X(-2), hy - 1, c); } else { V(X(-1), hy - 4, hy - 2, c); P(X(-2), hy - 3, s); }
  line(g, X(1), hy - 1, X(2), hy + 4, "c"); line(g, X(-2), hy + 1, X(2), hy + 3, "c"); // the bridle
  // the squint: white in the eye, the pupil down and back, towards the straws
  if (f === 10 || f === 11) { H(X(0), X(1), hy, "W"); P(X(0), hy + 1, "k"); }
  if (orn) knot(X(f === 11 ? -4 : -2), hy + 6);
  if (snow) { H(8, 19, 9, "n"); H(9, 18, 10, "n"); P(8, 10, "u"); P(20, 10, "u"); H(nx - 5, nx - 3, hy - 2, "n"); }
}));
// the light open carriage, wheels turning (4 frames); 4: shafts on the ground. A curved side, a high seat back, a step
const carriage = (lamps) => [0, 1, 2, 3, 4].map((f) => draw(44, 24, (g, P, H, V) => {
  // the top of the side, x 3..30
  const TOP = [6, 7, 8, 9, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 10, 10, 10, 10, 9, 9, 9, 8, 7, 7, 6];
  TOP.forEach((t, i) => { const x = i + 3, end = i < 3 ? 12 + i : i > 23 ? 38 - i : 15; for (let y = t; y <= end; y++) P(x, y, y === t ? "t" : y === t + 1 || y === end ? "C" : "c"); });
  P(2, 6, "t"); P(2, 5, "t"); P(3, 5, "t"); H(16, 22, 13, "C");
  V(18, 16, 20, "k"); H(16, 20, 20, "t");
  if (f === 4) line(g, 30, 14, 43, 23, "c"); else H(29, 43, 14, "C");
  for (const [cx, cy, r] of [[9, 16, 7], [28, 18, 5]]) {
    for (let a = 0; a < 48; a++) { const t = (a / 48) * Math.PI * 2; P(Math.round(cx + Math.cos(t) * r), Math.round(cy + Math.sin(t) * r), "k"); }
    for (let i = 0; i < 6; i++) { const t = ((i + (f % 4) / 4) / 6) * Math.PI * 2; line(g, cx, cy, Math.round(cx + Math.cos(t) * (r - 1)), Math.round(cy + Math.sin(t) * (r - 1)), "t"); }
    P(cx, cy, "k");
  }
  if (lamps) for (const [x, y] of [[1, 1], [37, 8]]) { H(x, x + 3, y, "k"); H(x, x + 3, y + 1, "K"); H(x, x + 3, y + 2, "K"); H(x, x + 3, y + 3, "S"); H(x, x + 3, y + 4, "k"); }
}));
const reinsF = draw(26, 10, (g) => { for (let x = 0; x < 26; x++) { const t = x / 25; px(g, x, Math.round(3 - t * 2 + Math.sin(t * Math.PI) * 6), "c"); } });
const leadF = draw(12, 7, (g) => { for (let x = 0; x < 12; x++) px(g, x, Math.round(1 + Math.sin((x / 11) * Math.PI) * 4), "c"); });
const hareF = [0, 1, 2].map((f) => draw(14, 14, (g, P, H, V) => {
  V(7, 0, 5, "X"); V(8, 1, 5, "t"); V(10, 0, 5, "X"); V(11, 1, 4, "t"); oval(g, 9, 7, 2.8, 2.6, "X"); P(10, 7, "k");
  if (f === 2) return;
  if (f) { oval(g, 7, 10, 3, 4, "X"); H(8, 10, 13, "x"); oval(g, 5, 11, 2.5, 3, "X"); P(2, 11, "W"); P(3, 11, "W"); }
  else { oval(g, 6, 11, 5, 2.8, "X"); H(3, 5, 13, "x"); H(9, 11, 13, "x"); P(0, 10, "W"); P(1, 10, "W"); }
}));
const sparrowF = [0, 1, 2].map((f) => draw(9, 8, (g, P, H) => {
  oval(g, 4, 4.5, 3, 2.3, "X"); H(3, 5, 6, "t"); oval(g, 6, f === 1 ? 2.6 : 2, 1.8, 1.8, "x"); P(6, f === 1 ? 3 : 2, "k"); P(8, f === 1 ? 1 : 2, "g"); H(0, 1, 3, "x");
  if (f === 2) { line(g, 4, 4, 1, 0, "x"); line(g, 5, 4, 3, 0, "x"); } else { P(3, 7, "k"); P(5, 7, "k"); }
}));
const noteF = draw(5, 7, (g, P, H, V) => { V(3, 0, 5, "d"); H(3, 4, 1, "d"); H(1, 3, 5, "d"); H(1, 2, 6, "d"); });
const breathF = draw(5, 3, (g, P, H) => { H(1, 3, 0, "n"); H(0, 4, 1, "n"); H(1, 3, 2, "n"); });
const cloudF = draw(9, 5, (g) => { oval(g, 4, 2, 4.4, 2.4, "n"); oval(g, 6, 2, 3, 2.4, "n"); });
const steamF = draw(4, 7, (g, P) => { for (const [x, y] of [[1, 0], [2, 1], [2, 2], [1, 3], [1, 4], [2, 5], [2, 6]]) { P(x, y, "n"); P(x + 1, y, "u"); } });
const shadeF = draw(70, 4, (g) => oval(g, 34.5, 1.5, 35, 2.2, "i"));
const mistF = draw(48, 30, (g, P, H) => { for (let y = 0; y < 30; y++) H(0, 47, y, "F"); });

const art = (frames, o) => ({ frames, pal: DU_PAL, ...o });
// what is worn in a hand or on a head in more than one look: a picture each (name0, name1, …)
const each = (name, frames) => Object.fromEntries(frames.map((f, i) => [`${name}${i}`, art([f])]));
const THINGS = {
  wild0: art([wildF], { ring: false }), wild1: art([wildBackF], { ring: false }), ...each("wreath", wreathF), ...each("hat", hatF), ...each("ear", earF),
  loaf: art([loafF]), cover: art([coverF]), wrap: art([wrapF]), billow: art([billowF]),
  ...each("fold", foldF), ...each("onArm", onArmF), ...each("flap", flapF),
  neat: art([neatF], { ring: false }), brushUp: art([brushUpF]), brushOut: art([brushOutF]), print: art([printF], { ring: false }), stubble: art([stubbleOf(108)]), stubbleS: art([stubbleOf(74)]), basket: art([basketF]), board: art([boardF]), pumpkin: art([pumpkinF]),
  cap: art([capF]), sheaf: art([sheafF]), brush: art([brushF]), shawl: art([shawlF]),
  lamp: art([lampF]), ringArm: art([ringArmF]), ringArmR: art([ringArmRF]), palm: art([palmF]), drape: art([drapeF]), straw: art([strawF]),
  table: art(table(36)), tableSmall: art(table(28)), bench: art([benchF(34)]), benchLong: art([benchF(46)]), benchLow: art([benchF(46, 4)]), house: art(houseF),
  tree: art([treeF(false), treeF(true)]), shelter: art([shelterF(78)]), stook: art(stookF),
  // horse, brown; Snow; O: with the ornament; w, W: the two beats of the wind
  ...Object.fromEntries([["horse", "H"], ["brown", "X"]].flatMap(([n, c]) => ["", "Snow"].flatMap((sn) => ["", "O"].flatMap((o) => ["", "w", "W"].map((w, b) => [`${n}${sn}${o}${w}`, art(horse(c, !!sn, !!o, b))]))))),
  carriage: art(carriage(false)), carriageLamps: art(carriage(true)), reins: art([reinsF], { ring: false }), lead: art([leadF], { ring: false }),
  hare: art(hareF), sparrow: art(sparrowF), note: art([noteF], { ring: false }), breath: art([breathF], { pal: { ...DU_PAL, o: "#7f96b3" } }),
  cloud: art([cloudF], { pal: { ...DU_PAL, o: "#7f96b3" } }), steam: art([steamF], { ring: false }), mist: art([mistF], { ring: false }), shade: art([shadeF], { ring: false }),
};
const sprites = lazyArt(THINGS);

// ---------------------------------------------------------------- the story's choices (pure; the unit tests check it)
const SCENES = ["stooks", "straw", "pumpkin", "bake", "guard", "plait", "watch", "stable", "brush", "hat", "pins", "procession", "loaf", "late", "kolo", "home"];
const TABLE = {
  "lead0": { small: "stooks", dawn: "stooks", morning: "straw", afternoon: ["straw", "pumpkin"], dusk: "pumpkin", night: "stooks" },
  "lead1": { small: "stooks", dawn: "stooks", morning: "bake", afternoon: "guard", dusk: "plait", night: "watch" },
  "day": { small: "stable", dawn: "brush", morning: "hat", afternoon: ["pins", "procession"], dusk: ["loaf", "late"], night: ["kolo", "home", "loaf"] },
};
const cellKey = (ctx) => (ctx.phase === "night" && ctx.rising === true ? "small" : ctx.phase || "afternoon");
const rowOf = (ctx) => (ctx.part === "day" ? "day" : ctx.dayIndex > 0 ? "lead1" : "lead0");
const lastDusk = (ctx) => ctx.phase === "dusk" && ctx.lastPhase === "dusk";
// The scenes of this part of the day, the opening one first.
function sceneOf(ctx) {
  const row = TABLE[rowOf(ctx)], k = cellKey(ctx);
  if (lastDusk(ctx)) return ctx.part === "day" ? ["loaf", "kolo", "home"] : [row.dusk, row.night];
  return [].concat(row[k] || row.afternoon);
}
// The n-th sequence (from 0) of it.
function sceneAt(ctx, n) {
  const list = sceneOf(ctx);
  if (ctx.part === "day" && lastDusk(ctx)) return n < 3 ? list[n] : ["loaf", "kolo"][(n - 3) % 2];
  if (ctx.part === "day" && cellKey(ctx) === "night") return n === 0 ? "kolo" : ["home", "loaf"][(n - 1) % 2];
  return list[Math.min(n, list.length - 1)];
}
function planOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const freezing = ctx.band === "freezing", hot = Number.isFinite(t) ? t >= 25 : ctx.band === "hot";
  return {
    storm, rain, snow, freezing, hot, fog: f === "fog", wind: windOf(ctx) >= 2,
    wx: rain ? "rain" : snow ? "snow" : freezing ? "cold" : hot ? "hot" : "dry",
    lamps: lampsLit(ctx), lanterns: ctx.phase === "dusk" || ctx.phase === "night",
    day: ctx.part === "day", barefoot: hot && ctx.part !== "day",
  };
}

// ---------------------------------------------------------------- the stage
const TT = 12; // a table's top above the ground, px
function stageOf(X) {
  const { C, run, P, S } = X;
  X.all = [];
  // a picture standing on the stage: its foot at (x, y)
  const thing = (name, x, y, o = {}) => {
    const sp = S[S[name] ? name : `${name}${o.f || 0}`];
    const a = C.actor(sp, o.name || `du-${name}`, { speed: o.speed || 30, cycle: 600 });
    a.still = 0;
    C.place(a, x, y, o.d || 1);
    if (o.f && sp.n > 1) { a.still = o.f; C.pose(a, o.f, o.d || 1); }
    if (!o.now) { a.el.style.opacity = "0"; C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500); }
    X.all.push(a);
    return a;
  };
  const gone = (a, ms = 400) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms).then((ok) => { if (ok) a.el.remove(); return ok; });
  const front = (a) => a.el.parentNode && a.el.parentNode.appendChild(a.el);
  // what the wind moves: each beat of it calls these
  X.sways = [];
  X.sway = (fn) => { if (P.wind) X.sways.push(fn); };
  // a person
  function man(who, x, o = {}) {
    if (who === "gran" && P.day) who = "granf";
    if (who === "boy" && P.barefoot) who = "boyb";
    let beat = "";
    const sprite = (d) => personArt(`${who}_${P.wx}${P.wind ? (d > 0 ? "L" : "R") + beat : ""}`);
    const d0 = o.d || 1, y = o.y != null ? o.y : X.gy;
    const a = C.actor(sprite(d0), o.name || who.replace(/f$|b$/, ""), { speed: o.speed || 34, cycle: o.cycle || 560 });
    const m = { a, who, name: "st", items: new Map(), side: d0 };
    const where = (anchor, name = m.name) => { const q = geo(who, name), p = anchor === "hr" ? q.hands[1] : anchor === "hl" ? q.hands[0] : q[anchor]; return [(p[0] + 1) * 2, (p[1] + 1) * 2]; };
    const put = (it, name) => { const [px0, py0] = where(it.anchor, name); it.el.style.left = `${Math.round(px0 - it.sp.w / 2 + it.dx)}px`; it.el.style.top = `${Math.round(py0 - it.sp.h / 2 + it.dy)}px`; };
    const place = (name) => m.items.forEach((it) => put(it, name));
    const turn = (d) => { if (P.wind && d !== m.side) { m.side = d; C.swap(a, sprite(d)); } m.side = d; };
    X.sway((k) => {
      if (!a.el.isConnected) return;
      beat = k ? "2" : "";
      C.swap(a, sprite(m.side));
      m.items.forEach((it) => {
        if (it.thing === "fold" || it.thing === "onArm") m.frame(it.key, k ? (m.side > 0 ? 1 : 2) : 0);
        else if (it.thing === "hat" && it.f) m.frame(it.key, (it.f > 2 ? it.f - 2 : it.f) + (k ? 2 : 0));
        else if (it.thing === "ear" || it.thing === "sheaf" || it.thing === "wreath") it.el.style.transform = `skewX(${(k ? 14 : 4) * m.side}deg)`;
      });
    });
    const plain = (n) => (P.wind && who === "bandas" ? { st: "hw", fs: "fhw" }[n] || n : n);
    m.set = (name, d = a.d) => { name = plain(name); turn(d); m.name = name; a.el.dataset.pose = name; C.pose(a, FR[name], d); place(name); return m; };
    // wear(key, thing, anchor, {dx, dy, f})
    m.wear = (key, thingName, anchor, w = {}) => {
      const sp = S[S[thingName] ? thingName : `${thingName}${w.f || 0}`], el = run.wear(a.el, sp, 0, 0, key);
      const low = anchor === "chest" && /^boy/.test(who) ? 2 : 0;
      const star = thingName === "wild" && anchor === "chest" && /^boy/.test(who);
      const it = { el, sp, anchor, dx: w.dx || 0, dy: star ? 0 : (w.dy || 0) + low, thing: thingName, f: w.f || 0, key };
      m.items.set(key, it); put(it);
      return m;
    };
    m.frame = (key, f) => { const it = m.items.get(key); if (it) { it.f = f; it.sp = S[`${it.thing}${f}`]; it.el.src = it.sp.url; } return m; };
    m.shift = (key, o2) => { const it = m.items.get(key); if (it) { Object.assign(it, o2); put(it); } return m; };
    m.drop = (key) => { const it = m.items.get(key); if (it) { it.el.remove(); m.items.delete(key); } return m; };
    // the screen point of an anchor
    m.pt = (anchor = "mid") => onActor(a, where(anchor));
    // walk to x; o.carry: a pose pair's name ("c" → c1, c2), o.end: the pose on arrival
    m.walk = async (x1, w = {}) => {
      const d = w.back ? a.d : Math.sign(x1 - a.x) || a.d;
      let carry = w.carry || (P.wind && who === "bandas" ? "hw" : null);
      turn(d);
      a.carry = carry ? FR[`${carry}1`] : null;
      if (w.still) a.still = FR[w.still]; else a.still = null;
      a.speed = w.speed || o.speed || 34;
      m.name = w.still || (carry ? `${carry}1` : "w1"); a.el.dataset.pose = m.name; place(m.name);
      a.d = d;
      const going = C.walk(a, X.leg, x1);
      // stepping backwards: the figure keeps its face (C.walk turns it the way it goes)
      if (w.back) C.pose(a, -1, d);
      const ok = await going;
      if (ok) m.set(w.end || w.still || "st", d);
      return ok;
    };
    C.place(a, x, y, d0);
    m.set(o.pose || "st", d0);
    if (!o.now) { a.el.style.opacity = "0"; C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 450); }
    X.all.push(a);
    X.folk.push(m);
    if (who === "driver" && !o.nocap) m.wear("cap", "cap", "head", { dy: -2, dx: 1 });
    if (/^gran/.test(who) && !P.hot && P.wx === "dry") m.wear("shawl", "shawl", "neck", { dy: 5 });
    if (who === "bandas" && !o.bare) m.wear("hat", "hat", "head", { f: P.snow ? 2 : 1, dx: 0, dy: -6 });
    return m;
  }
  // a thing from one hand to another, or from a hand to the ground
  const give = (from, to, key, anchor = "hr", w = {}) => { const it = from.items.get(key); if (!it) return; from.drop(key); to.wear(key, it.thing, anchor, { f: it.f, ...w }); };
  const down = (m, key, x, y, o = {}) => { const it = m.items.get(key); if (!it) return null; const t = thing(it.thing, x, y, { now: true, f: it.f, ...o }); m.drop(key); return t; };
  const take = (m, key, t, anchor = "hr", w = {}) => { m.wear(key, w.thing || t.el.dataset.sfActor.slice(3), anchor, w); t.el.remove(); };
  const wait = (ms) => $(C.wait(ms));
  const go = (...p) => Promise.all(p).then((r) => { if (r.some((v) => v === false)) throw STOP; });
  // again and again until the scene ends
  const every = (ms, fn) => { let i = 0; const tick = () => { if (C.halted || C.done || run.dead || X.over) return; fn(i++); run.later(ms, tick); }; run.later(ms, tick); };
  const up = (sp, x, y, o) => rise(run, run.stage, S[sp], x, y, o);
  Object.assign(X, { thing, gone, front, man, give, down, take, wait, go, every, up });
  if (P.wind) every(450, (i) => X.sways.forEach((f) => f(i % 2)));
  // footprints in the snow, only behind those who have walked on
  if (P.snow) {
    const was = new Map();
    every(220, () => {
      for (const a of [...X.folk.map((m) => m.a), ...X.horses]) {
        if (!shown(a.el)) continue;
        const pos = actorAt(a.el);
        if (!pos || Math.abs(pos.y - X.gy) > 4) continue;
        const last = was.get(a);
        if (last == null) was.set(a, pos.x);
        else if (Math.abs(pos.x - last) >= 16) {
          const pr = thing("print", last, X.gy + 1, { now: true });
          pr.el.parentNode.insertBefore(pr.el, pr.el.parentNode.firstChild);
          was.set(a, pos.x);
        }
      }
    });
  }
  // breath in the cold, beside every mouth on the side its owner looks to
  const stood = new Map();
  if (P.freezing) every(1500, () => {
    for (const m of X.folk) {
      if (!m.a.el.isConnected || !shown(m.a.el)) continue;
      const pos = actorAt(m.a.el);
      if (!pos) continue;
      const q = geo(m.who, m.name), front = POSES[m.name].front, at = onActor(pos, [(q.mouth[0] + 1) * 2 + (front ? 14 : 10), (q.mouth[1] + 1) * 2 + 2]);
      // a walker's breath goes along with the face, so that nobody walks into it
      const last = stood.get(m), v = last == null ? 0 : pos.x - last;
      stood.set(m, pos.x);
      const going = Math.abs(v) > 6 ? Math.sign(v) * (m.a.speed || 30) : 0;
      up("breath", at.x + (going * pos.d > 0 ? 6 * pos.d : 0), at.y + 8, { dx: going * 1.1 + 9 * pos.d, up: 2, ms: 1100 });
    }
    for (const h of X.horses) { if (!shown(h.el)) continue; const pos = actorAt(h.el); if (pos) up("cloud", pos.x + pos.d * 46, pos.y - 34, { dx: 14 * pos.d, up: 6, ms: 1300 }); }
  });
}

// ---- scenery
const small = (X) => (X.narrow ? "tableSmall" : "table");
// 25 degrees and more: while the horse stands, the driver fans it with his cap
async function fanCap(X, dr, a, b, rest) {
  if (!X.P.hot) return;
  dr.shift("cap", { anchor: "hr", dy: 0 });
  for (let i = 0; i < 6; i++) { dr.set(i % 2 ? b : a, 1); await X.wait(320); }
  dr.shift("cap", { anchor: "head", dy: 0 });
  dr.set(rest, 1);
}
// whole on its card, never out of the screen
const onCard = (X, x, half) => (X.card ? Math.max(X.card.l + half, Math.min(X.card.r - half, x)) : x);
function shelterOn(X, x) { return X.P.rain ? X.thing("shelter", onCard(X, x, 80), X.gy) : null; }
// a sheaf-stook leans with the wind
function stookOn(X, x, f) {
  const a = X.thing("stook", x, X.gy, { f });
  a.el.sq.style.transformOrigin = "50% 100%";
  X.sway((k) => { a.el.sq.style.transform = k ? "skewX(7deg)" : "skewX(2deg)"; });
  return a;
}
// the cloth's end over the table's right edge, flapping in wind
function flapOn(X, tx) {
  if (!X.P.wind) return;
  const a = X.thing("flap0", tx - (X.narrow ? 34 : 42), X.gy);
  X.C.place(a, a.x, X.gy - 1, 1);
  X.sway((k) => { a.el.querySelector("img.st").src = X.S[`flap${k}`].url; });
}
function yard(X, o = {}) {
  const { P, thing, gy, card } = X;
  const house = o.house === false || !card ? null : thing("house", Math.min(card.r - 40, o.house || card.r - 44), gy);
  return house;
}
function square(X, tx) {
  const { P, thing, gy, card, narrow, run, S } = X;
  if (!narrow) for (const dx of [-70, 74]) thing("tree", onCard(X, tx + dx, 30), gy - 2, { f: P.fog ? 1 : 0 });
  if (P.hot) thing("shade", onCard(X, tx, 71), gy + 3).el.style.opacity = ".3";
  if (P.lanterns || P.fog) for (const dx of narrow ? [-80] : [-128, 128]) {
    const x = Math.max(card.l + 10, Math.min(card.r - 10, tx + dx)), a = thing("lamp", x, gy);
    run.glow(a.el, 34, S.lamp.w / 2, 7);
  }
}
const loafOn = (X, x) => X.thing("loaf", x, X.gy - TT);
const steam = (X, t, ms = 900) => X.every(X.P.freezing ? 350 : ms, (i) => X.up("steam", t.x - 6 + (i % 3) * 6, t.y - t.h + 6, { dx: -6, up: 18, ms: 1500 }));

const headOf = (X, h, f) => X.C.pose(h, f, 1);
// the ornament fastened to a horse's bridle (the sheet with it fades in)
function tie(X, h) { h.orn = true; h.el.dataset.pose = "orn"; X.C.swap(h, X.S[h.sheet()]); }

// ---------------------------------------------------------------- the scenes (on a card)
const ACT = {};
ACT.stooks = async (X) => {
  const { C, P, thing, gy, mid, wait, narrow } = X, f = P.snow ? 2 : P.rain ? 1 : P.fog ? 0 : 0;
  const xs = narrow ? [-46, 4, 54] : [-84, 0, 84];
  const hare = thing("hare", mid + xs[1], gy - 22, { f: 2, now: true, speed: 60 });
  hare.el.style.opacity = "0";
  xs.forEach((dx, i) => stookOn(X, mid + dx, P.fog && i === 2 ? 3 : f));
  thing(narrow ? "stubbleS" : "stubble", mid + (narrow ? 4 : 0), gy + 1);
  await wait(1200);
  await $(C.move(hare.el, [{ ...C.at(hare, hare.x, gy - 22), opacity: 1 }, { ...C.at(hare, hare.x, gy - 34), opacity: 1 }], 700));
  hare.y = gy - 34;
  C.pose(hare, 0, 1);
  await wait(1200);
  await $(C.jump(hare, mid + xs[1] + 34, gy, 12, 0, 500));
  await wait(500);
  for (const d of [1, -1, 1, -1]) { C.pose(hare, 1, d); await wait(800); }
  C.pose(hare, 0, 1);
  await $(C.jump(hare, mid + xs[1] + 50, gy, 14, 0, 420));
  await $(C.jump(hare, mid + xs[2], gy, 16, 0, 520));
  await wait(1500);
};
ACT.straw = async (X) => {
  const { P, man, thing, mid, gy, wait, give, narrow, front } = X;
  yard(X);
  const sis = man("sister", mid - 22, { pose: "pl1" }), gran = man("gran", mid + 18), boy = man("boy", mid + 42, { d: -1, pose: "tongue" });
  gran.set("pl2");
  const t = thing("table", mid, gy);
  shelterOn(X, mid);
  const straw = thing("straw", mid - 2, gy - TT);
  for (let i = 0; i < 7; i++) {
    await wait(520);
    sis.set(i % 2 ? "pl1" : "pl2"); gran.set(i % 2 ? "pl2" : "pl1"); boy.set(i % 3 ? "tongue" : "pl2");
  }
  sis.wear("o", "neat", "hr"); await wait(700);
  sis.set("rl"); await wait(400); const n1 = X.down(sis, "o", mid - 28, gy - TT); sis.set("pl1");
  gran.wear("o", "neat", "hr"); await wait(700);
  gran.set("rl"); await wait(400); X.down(gran, "o", mid + 22, gy - TT); gran.set("st", 1);
  boy.wear("wild", "wild", "hr", { dy: -4 }); boy.set("hold"); await wait(1800);
  gran.set("rf", 1); boy.set("rf", -1);
  await wait(500); give(boy, gran, "wild", "hr", { dy: -2 }); boy.set("st");
  await wait(700); gran.set("cs"); gran.shift("wild", { anchor: "mid", dy: -6 });
  await wait(900); gran.frame("wild", 1); await wait(1300); gran.frame("wild", 0); await wait(600);
  gran.set("pin1"); gran.shift("wild", { anchor: "hr", dy: 0 });
  await wait(500); gran.set("pin2"); await wait(400); gran.set("pin1");
  give(gran, boy, "wild", "chest", { dy: 1 });
  await wait(400); gran.set("st"); boy.set("look"); sis.set("st"); await wait(2500);
};
ACT.pumpkin = async (X) => {
  const { man, thing, card, gy, wait, run, narrow } = X;
  const house = yard(X, { house: card.r - 40 });
  const bx = card.l + (narrow ? 44 : 60), end = house ? card.r - (narrow ? 86 : 96) : card.r - 30;
  thing("bench", bx, gy);
  const pk = thing("pumpkin", bx + 10, gy - 12);
  const boy = man("boy", bx - 12, { cycle: 900 });
  boy.wear("wild", "wild", "chest", { dy: 1 });
  await wait(900);
  boy.set("rl"); await wait(600);
  boy.shift("wild", { anchor: "neck", dx: -6, dy: 0 });
  pk.el.remove(); boy.wear("pk", "pumpkin", "mid", { dy: -4 }); boy.set("ps"); await wait(1400);
  const step = (end - boy.a.x) / 4;
  await $(boy.walk(boy.a.x + step, { carry: "p", speed: 18, end: "ps" }));
  boy.set("c1"); await $(boy.walk(boy.a.x + step, { carry: "c", speed: 18, end: "cs" }));
  await $(boy.walk(boy.a.x + step, { carry: "pb", speed: 16, end: "low" }));
  boy.set("pks"); await wait(900);
  await $(boy.walk(end, { carry: "pk", speed: 13, end: "pks" }));
  await wait(500);
  const p2 = X.down(boy, "pk", end + 14, gy);
  boy.shift("wild", { anchor: "chest", dx: 0, dy: -2 });
  boy.set("st"); await wait(700);
  await $(boy.walk(end + 14 - 6, { speed: 30, end: "st" }));
  boy.set("sit", -1); X.front(boy.a);
  await $(X.C.move(boy.a.el, [X.C.at(boy.a, boy.a.x, gy), X.C.at(boy.a, boy.a.x, gy - 8)], 250));
  boy.a.y = gy - 8;
  for (let i = 0; i < 4; i++) { boy.a.el.sq.style.transform = i % 2 ? "" : "scale(1.04,.95)"; await wait(550); }
  await $(X.C.jump(boy.a, end - 8, gy, 8, FR.st, 350));
  boy.set("st", 1);
  await wait(400);
  for (let i = 0; i < 8; i++) { boy.set(i % 2 ? "wipe2" : "wipe1"); await wait(330); }
  boy.set("st"); await wait(1600);
};
ACT.bake = async (X) => {
  const { P, man, thing, card, gy, wait, narrow, front, C } = X;
  const hx = card.r - 40, house = yard(X, { house: hx }), tx = narrow ? card.l + card.width * 0.4 : card.l + card.width * 0.42;
  const sis = man("sister", tx + 6, { d: -1 }), boy = man("boy", tx - 46);
  boy.wear("wild", "wild", "chest", { dy: 1 });
  sis.wear("cloth", "onArm", "hr", { dy: -2 });
  sis.set("cs");
  const t = thing(small(X), tx, gy);
  shelterOn(X, tx);
  await wait(1500);
  house && C.pose(house, 1);
  const gran = man("gran", Math.min(card.r - 12, hx - 22), { d: -1 });
  gran.wear("board", "board", "mid", { dy: -2 }); gran.wear("loaf", "loaf", "mid", { dy: -10 }); gran.set("cs");
  X.front(t);
  const held = { x: 0, y: 0 };
  X.every(P.freezing ? 300 : 700, (i) => { const it = gran.items.get("loaf"); if (!it) return; const p = onActor(actorAt(gran.a.el) || gran.a, [parseFloat(it.el.style.left) + 12, parseFloat(it.el.style.top)]); X.up("steam", p.x - 4 + (i % 3) * 5, p.y + 2, { up: 16, ms: 1400 }); });
  await wait(700); house && C.pose(house, 0);
  sis.set("rl"); await wait(700); sis.drop("cloth"); C.pose(t, 1); await wait(700); C.pose(t, 3); sis.set("st", 1);
  await $(gran.walk(tx + (narrow ? 22 : 30), { carry: "c", speed: 30, end: "cs" }));
  sis.set("st", -1);
  gran.set("low"); await wait(700);
  // slid from the board on to the cloth
  const p = gran.pt("mid"), lf = thing("loaf", p.x, p.y + 2, { now: true });
  gran.drop("loaf");
  const lx = tx - 3;
  await $(C.move(lf.el, [C.at(lf, lf.x, lf.y), C.at(lf, lx, gy - TT)], 1100, "ease-in-out"));
  Object.assign(lf, { x: lx, y: gy - TT });
  steam(X, { x: lx - 8, y: lf.y, h: lf.h }, 500);
  await wait(500);
  gran.drop("board"); gran.set("under", 1); gran.wear("under", "board", "mid", { dy: 6, dx: -2 });
  await $(sis.walk(tx + 2, { end: "st" }));
  front(boy.a); boy.set("chin"); await wait(3200);
  boy.set("reach"); await wait(2200);
  gran.set("peer", -1); await wait(1500);
  boy.set("hb"); await wait(2400);
  gran.set("under", -1); await wait(1200);
};
ACT.guard = async (X) => {
  const { P, C, man, thing, card, gy, mid, wait, narrow, front } = X;
  yard(X);
  thing("bench", mid - 2, gy);
  const boy = man("boy", mid - 18, { y: gy - 8, pose: "sith" });
  boy.wear("wild", "wild", "chest", { dy: 5 });
  const t = thing(small(X), mid, gy, { f: 3 });
  shelterOn(X, mid);
  const lf = loafOn(X, mid - 6);
  flapOn(X, mid);
  await wait(3000);
  const bird = thing("sparrow", mid + 70, gy - 60, { f: 2, now: true });
  bird.el.style.opacity = "0";
  if (!P.storm) {
    const cx = mid + (narrow ? 25 : 30);
    await $(C.move(bird.el, [{ ...C.at(bird, mid + 70, gy - 60), opacity: 0 }, { ...C.at(bird, cx, gy - TT), opacity: 1 }], 1300, "ease-out"));
    Object.assign(bird, { x: cx, y: gy - TT }); C.pose(bird, 0, -1);
    await wait(1700);
    boy.set("sitb"); await wait(600);
    for (let i = 0; i < 3; i++) { const q = boy.pt("mouth"); X.up("cloud", q.x + 14 + i * 5, q.y + 6, { dx: 16, up: 1, ms: 700 }); await wait(350); }
    await $(C.jump(bird, cx + (narrow ? 5 : 7), gy - TT, 10, 2, 350)); C.pose(bird, 0, -1);
    await wait(1100); boy.set("sith");
    await wait(900);
  } else await wait(1500);
  await $(C.move(boy.a.el, [C.at(boy.a, boy.a.x, gy - 8), C.at(boy.a, mid - 6, gy)], 700, "ease-in-out"));
  boy.a.x = mid - 6; boy.a.y = gy;
  boy.set("kneel");
  const ring = thing(P.rain ? "ringArmR" : "ringArm", mid - 6, gy - TT + 6, { now: true });
  front(ring); front(bird);
  await wait(2600);
  if (!P.storm) {
    C.pose(bird, 1, -1); await wait(2000);
    C.pose(bird, 2, 1);
    await $(C.move(bird.el, [{ ...C.at(bird, bird.x, bird.y), opacity: 1 }, { ...C.at(bird, bird.x + 60, bird.y - 60), opacity: 0 }], 1000, "ease-in"));
  } else for (let i = 0; i < 4; i++) { boy.a.el.sq.style.transform = i % 2 ? "" : "rotate(3deg)"; await wait(900); }
  await wait(4000);
};
ACT.plait = async (X) => {
  const { P, C, man, thing, card, gy, mid, wait, give, narrow, front } = X;
  yard(X);
  const sx = mid - (narrow ? 44 : 54);
  stookOn(X, card.l + 24, P.snow ? 2 : P.rain ? 1 : P.fog ? 3 : 0);
  thing("benchLong", sx + 24, gy);
  const sis = man("sister", sx, { pose: "sit" });
  sis.wear("wr", "wreath", "mid", { f: 0 });
  const t = thing(small(X), mid + 18, gy, { f: 3 });
  flapOn(X, mid + 18);
  const boy = man("boy", sx + 32, { d: -1 });
  shelterOn(X, mid);
  loafOn(X, mid + 30);
  boy.wear("wild", "wild", "chest", { dy: 1 }); boy.wear("sheaf", "sheaf", "hl", { dx: -6, dy: -2 });
  await wait(1000);
  for (let i = 0; i < 4; i++) {
    boy.set("rf"); boy.wear("ear", "ear", "hr", { f: i, dy: -6 });
    await wait(450); sis.set("sitr"); await wait(450);
    give(boy, sis, "ear", "hr", { dy: -6 }); boy.set("st");
    sis.set("sitp1"); await wait(500); sis.drop("ear"); sis.set("sitp2"); await wait(450); sis.set("sitp1"); await wait(350);
  }
  sis.frame("wr", 1); sis.set("sit"); await wait(1300);
  boy.drop("sheaf"); thing("sheaf", sx + 44, gy, { now: true });
  sis.set("sitr");
  give(sis, boy, "wr", "head", { dy: -1 });
  await wait(1100);
  boy.frame("wr", 2); boy.shift("wr", { dy: 10 }); boy.set("look"); await wait(2400);
  sis.set("sitr"); await wait(300); boy.frame("wr", 1); give(boy, sis, "wr", "mid"); boy.set("st"); sis.set("sitp1"); await wait(900);
  sis.wear("ear", "ear", "hr", { f: 2, dy: -8 }); sis.set("sitr"); await wait(1000); sis.drop("ear");
  sis.set("sitp2"); await wait(600); sis.set("sitp1"); await wait(600); sis.set("sit"); await wait(1600);
};
ACT.watch = async (X) => {
  const { P, C, man, thing, card, gy, mid, wait, give, narrow, front, run, S } = X;
  yard(X);
  const lamp = thing("lamp", mid - (narrow ? 62 : 80), gy);
  run.glow(lamp.el, 46, S.lamp.w / 2, 7);
  thing("benchLow", mid - 30, gy);
  thing(small(X), mid, gy, { f: 3 });
  const boy = man("boy", mid - 30, { pose: "sleep", name: "boy" });
  shelterOn(X, mid);
  thing("wrap", mid + 12, gy - TT);
  front(boy.a);
  await wait(2200);
  const gran = man("gran", Math.min(card.r - 14, mid + 90), { d: -1 });
  await $(gran.walk(mid - (P.hot ? 48 : 54), { speed: 40 }));
  gran.set("st", 1);
  await wait(600);
  if (P.hot) { front(gran.a); for (let i = 0; i < 10; i++) { gran.set(i % 2 ? "stroke2" : "stroke1", 1); await wait(550); } }
  else {
    gran.set("cs", 1);
    if (gran.items.has("shawl")) gran.shift("shawl", { anchor: "mid", dy: 0 }); else gran.wear("shawl", "shawl", "mid");
    await wait(900); gran.set("rl", 1); await wait(700);
    gran.drop("shawl"); boy.wear("shawl", "drape", "neck", { dx: -11, dy: 2 });
    await wait(700);
  }
  gran.set("st", 1); await wait(3000);
};
const horseName = (P, brown) => (brown ? "brown" : "horse") + (P.snow ? "Snow" : "");
function horseOn(X, x, o = {}) {
  let beat = X.P.wind ? "w" : "";
  const name = (h) => horseName(X.P, o.brown) + (h.orn ? "O" : "") + beat;
  const h = X.thing(horseName(X.P, o.brown) + (o.orn ? "O" : "") + beat, x, X.gy, { f: o.f != null ? o.f : 4, name: o.brown ? "du-brown" : "du-horse", now: o.now, speed: o.speed });
  h.orn = !!o.orn;
  if (o.orn) h.el.dataset.pose = "orn";
  h.sheet = () => name(h);
  X.sway((k) => { if (!h.el.isConnected) return; beat = k ? "W" : "w"; X.C.swap(h, X.S[h.sheet()]); });
  X.horses.push(h);
  return h;
}
ACT.stable = async (X) => {
  const { C, card, gy, mid, wait, narrow, thing } = X;
  yard(X);
  if (!narrow) thing("carriage", card.l + 52, gy, { f: 4 });
  const h = horseOn(X, narrow ? mid - 20 : card.l + 150, { f: 7 });
  await wait(4000); C.pose(h, 8); await wait(1100); C.pose(h, 7); await wait(6000);
};
ACT.brush = async (X) => {
  const { P, C, man, card, gy, mid, wait, give, narrow, front } = X;
  yard(X);
  const hx = narrow ? card.l + 52 : mid - 30, h = horseOn(X, hx);
  const dr = man("driver", hx - 8, { pose: "rf" });
  dr.wear("brush", "brush", "hr", { dy: 2 });
  for (let i = 0; i < 6; i++) { dr.set(i % 2 ? "rl" : "rf", 1); await wait(450); }
  dr.drop("brush"); dr.wear("brush", "brushUp", "hr", { dx: 2, dy: 7 });
  const boy = man("boy", Math.min(card.r - 14, hx + 110), { d: -1 });
  boy.wear("wild", "wild", "chest", { dy: 1 });
  await X.go(boy.walk(hx + 84, { speed: 36 }), dr.walk(hx + 56, { speed: 30 }));
  dr.set("st", 1);
  await wait(400);
  boy.set("pin1"); await wait(500);
  boy.shift("wild", { anchor: "hr", dy: -3 }); boy.set("hold"); await wait(1400);
  // the brush goes into the pocket, its top sticking out
  dr.drop("brush"); dr.wear("brush", "brushUp", "hr", { dy: -2 }); dr.set("pock", 1); await wait(900);
  dr.drop("brush"); dr.wear("pocket", "brushOut", "pocket", { dy: -3, dx: 1 }); await wait(700);
  dr.set("rf", 1); boy.set("rf", -1); await wait(500);
  give(boy, dr, "wild", "hr"); boy.set("st");
  await wait(600);
  await $(dr.walk(hx + 33, { speed: 24 }));
  dr.set("tie", -1); await wait(900);
  const q = dr.pt("hr"), orn = X.thing("wild", q.x, q.y + 9, { now: true, name: "du-wild" });
  dr.drop("wild");
  await $(C.move(orn.el, [C.at(orn, orn.x, orn.y), C.at(orn, hx + 16, gy - 27)], 500));
  tie(X, h);
  await $(X.C.move(orn.el, [{ ...C.at(orn, hx + 16, gy - 27), opacity: 1 }, { ...C.at(orn, hx + 16, gy - 27), opacity: 0 }], 400));
  orn.el.remove();
  await wait(700); dr.set("st", -1); await wait(300);
  await $(dr.walk(Math.min(card.r - 12, hx + 120), { speed: 34 }));
  dr.set("st", -1);
  boy.set("look", -1);
  await wait(600);
  headOf(X, h, 10); await wait(1800);
  for (let i = 0; i < 4; i++) { headOf(X, h, 11); await wait(700); headOf(X, h, 10); await wait(450); }
  await wait(1200); headOf(X, h, 4); await wait(1000);
};
ACT.hat = async (X) => {
  const { P, C, man, thing, card, gy, mid, wait, give, narrow, front } = X;
  yard(X, { house: card.r - 30 });
  const x0 = narrow ? card.l + 30 : mid - 62, tx = x0 + (narrow ? 84 : 94);
  const gran = man("gran", tx + 14, { d: -1 });
  thing(small(X), tx, gy);
  const he = man("bandas", x0, { bare: true, pose: "cs" });
  const she = man("bride", x0 + 36, { d: -1, pose: "cs" });
  const boy = narrow ? null : man("boy", tx + 46, { d: -1, pose: "look" });
  shelterOn(X, tx - 4);
  const o1 = thing("neat", tx - 18, gy - TT), o2 = thing("neat", tx - 4, gy - TT);
  he.wear("hat", "hat", "head", { f: 0, dy: -6 });
  she.wear("wr", "wreath", "mid", { f: 1, dy: -3 });
  await wait(2000);
  // the hat held out in both hands; she presses the wreath down on both sides of its crown
  he.set("both"); he.shift("hat", { anchor: "mid", dy: -8 }); await wait(1800);
  await $(she.walk(x0 + 28, { speed: 20 }));
  she.set("press1", -1); she.shift("wr", { anchor: "mid", dy: -2 }); await wait(900);
  she.drop("wr"); he.frame("hat", P.snow ? 2 : 1); await wait(400);
  for (let i = 0; i < 8; i++) { she.set(i % 2 ? "press1" : "press2"); await wait(360); }
  she.set("st"); await wait(300);
  await $(she.walk(x0 + 40, { speed: 20, back: true }));
  he.set("up"); he.shift("hat", { anchor: "mid", dy: -6 }); await wait(700);
  he.shift("hat", { anchor: "head", dy: -6 }); await wait(500); he.set("st"); await wait(800);
  await $(she.walk(tx - 30, { speed: 30 }));
  she.set("rl", 1); await wait(500); take(she, "straw", o1); await wait(400);
  she.set("st"); await $(she.walk(x0 + 24, { speed: 30 }));
  she.set("pin1", -1); await wait(600); she.set("pin2"); await wait(500);
  give(she, he, "straw", "chest"); await wait(500); she.set("st");
  function take(m, key, t) { m.wear(key, "neat", "hr"); t.el.remove(); }
  await wait(900);
  gran.set("rl", -1); await wait(600); take(gran, "straw", o2); await wait(500);
  await $(gran.walk(x0 + 52, { speed: 34 }));
  gran.set("up", -1); gran.shift("straw", { anchor: "hr" }); await wait(1000);
  give(gran, she, "straw", "head", { dx: -9, dy: 4 });
  await wait(600); gran.set("st"); await $(gran.walk(narrow ? card.r - 14 : tx + 14, { speed: 34 })); gran.set("st", -1);
  boy && boy.set("look");
  await wait(2600);
};
ACT.pins = async (X) => {
  const { P, C, man, thing, card, gy, mid, wait, give, narrow } = X;
  yard(X, { house: card.r - 34 });
  const c = narrow ? card.l + card.width * 0.45 : mid;
  const wm = narrow ? null : man("gw", c - 52);
  const sis = man("bride", c - (narrow ? 34 : 18), { d: 1 });
  const boy = man("boy", c + 12, { d: -1, pose: "cs" });
  const gm = man("gm", c + 54, { d: -1 });
  boy.wear("basket", "basket", "mid", { dy: -3 });
  sis.wear("straw", "neat", "head", { dx: -9, dy: 4 });
  shelterOn(X, c);
  await wait(1500);
  if (wm) {
    sis.set("rf", 1); await wait(700); sis.wear("o", "neat", "hr"); await wait(500);
    sis.set("st", -1); await wait(400); await $(sis.walk(c - 34, { speed: 24 }));
    sis.set("pin1", -1); await wait(600); sis.set("pin2"); await wait(500);
    give(sis, wm, "o", "chest"); await wait(500); sis.set("st"); await wait(1200);
    await $(sis.walk(c - 14, { speed: 24 }));
  }
  boy.set("rf"); sis.set("rf", 1); await wait(900);
  give(boy, sis, "basket", "mid", { dy: -3 }); sis.set("cs"); await wait(700);
  boy.set("rf"); await wait(600); boy.wear("o", "neat", "hr"); await wait(700);
  boy.set("st", 1); await wait(500);
  await $(boy.walk(c + 24, { speed: 24 }));
  gm.set("bow"); await wait(1200);
  boy.set("pin1", 1);
  for (let i = 0; i < 6; i++) { boy.set(i % 2 ? "pin1" : "pin2"); await wait(450); }
  give(boy, gm, "o", "chest", { dx: 3, dy: 3 });
  await wait(500); boy.set("st"); await wait(800);
  gm.set("st"); await wait(700);
  gm.set("chin"); gm.set("st"); gm.a.el.sq.style.transform = ""; gm.set("pl1"); await wait(2200);
  gm.set("st"); boy.set("look"); await wait(2000);
};
// A horse and carriage as one: the carriage's middle at x. people: [who, dx, o]
function rig(X, x, o = {}) {
  const { thing, man, gy, P, run, S } = X;
  const behind = (o.riders || []).map(([who, dx, w]) => { const m = man(who, x + dx, { y: gy - (who === "boy" ? 24 : 20), pose: "ride", name: who === "boy" ? "boy" : undefined, ...w }); return { m, dx }; });
  const car = thing(P.lamps ? "carriageLamps" : "carriage", x, gy, { name: "du-carriage" });
  if (P.lamps) for (const gx of [3, 39]) run.glow(car.el, 28, gx * 2, 10);
  const dr = man(o.driver || "driver", x + 22, { y: gy - 26, pose: "ride", name: "driver" });
  const reins = thing("reins", x + 54, gy - 24);
  const h = horseOn(X, x + 74, { brown: o.brown, orn: o.orn });
  const parts = [...behind.map((b) => ({ a: b.m.a, dx: b.dx, still: "ride" })), { a: car, dx: 0 }, { a: dr.m || dr.a, dx: 22, still: "ride" }, { a: reins, dx: 54 }, { a: h, dx: 74 }];
  const R = { h, car, dr, behind: behind.map((b) => b.m), x };
  R.go = async (x1, speed = 34) => {
    if (X.C.halted) return false;
    const ps = parts.map((p) => {
      p.a.speed = speed; p.a.cycle = 640;
      if (p.still) { p.a.still = FR[p.still]; p.a.carry = null; } else if (p.a === car || p.a === h) { p.a.still = null; p.a.carry = null; } else p.a.still = 0;
      p.a.d = 1;
      return X.C.walk(p.a, null, x1 + p.dx);
    });
    const ok = (await Promise.all(ps)).every(Boolean);
    if (ok) { R.x = x1; X.C.pose(h, 4, 1); X.C.pose(car, 0, 1); }
    return ok;
  };
  R.fade = () => Promise.all(parts.map((p) => X.gone(p.a, 600)));
  return R;
}
// the closed round, for each who stands there: [who, x from its middle, y from the ground, left hand, right
// hand]; a hand 0 up, 1 level, 2 down, 3 behind the back
const KOLO_AT = {
  wide: [["boy", -28, 0, 1, 0], ["she", 12, 0, 2, 2], ["bandas", 56, 0, 2, 3], ["gran", -64, -3, 3, 2], ["gw", -10, -3, 3, 2], ["gm", 34, -3, 2, 2]],
  narrow: [["she", -36, 0, 3, 2], ["boy", 0, 0, 0, 0], ["bandas", 36, 0, 2, 3]],
};
const RIG_L = 48, RIG_R = 110; // how far a rig reaches left and right of its carriage's middle
const speedFor = (dist, secs, min = 32) => Math.max(min, Math.abs(dist) / secs);
// A driver leading the horse by a short rein (no carriage): the horse at x.
function led(X, x, o = {}) {
  const { man, thing, gy, C } = X;
  const h = horseOn(X, x, { brown: o.brown, orn: o.orn });
  const lead = thing("lead", x + 46, gy - 24);
  const dr = man("driver", x + 62);
  const rider = o.rider ? man("boy", x - 6, { y: gy - 36, pose: "astride", now: false }) : null;
  const parts = [[h, 0], [lead, 46], [dr.a, 62], ...(rider ? [[rider.a, -6]] : [])];
  const go = async (x1, speed = 34) => {
    const ps = parts.map(([a, dx]) => { a.speed = speed; a.d = 1; a.carry = null; a.still = a === dr.a || a === h ? null : a === lead ? 0 : FR.astride; return C.walk(a, null, x1 + dx); });
    const ok = (await Promise.all(ps)).every(Boolean);
    if (ok) { C.pose(h, 4, 1); dr.set("st", 1); }
    return ok;
  };
  return { h, dr, lead, go, fade: () => Promise.all(parts.map(([a]) => X.gone(a, 600))) };
}
function coupleArm(X, x) {
  const { man } = X;
  const she = man("bride", x - 8, { y: X.gy - 2, pose: "armin" }), he = man("bandas", x + 12, { pose: "st" });
  she.wear("straw", "neat", "head", { dx: -9, dy: 4 }); he.wear("straw", "neat", "chest");
  const go = (x1, speed) => Promise.all([she.walk(x1 - 8, { carry: "ar", speed, end: "armin" }), he.walk(x1 + 12, { speed, carry: X.P.wind ? "hw" : "ar" })]).then((r) => r.every(Boolean));
  return { she, he, go, fade: () => Promise.all([X.gone(she.a), X.gone(he.a)]) };
}
const guests = (X) => [["gw", -22, {}], ["gm", -2, {}]];
function worn(X, list) { for (const m of list) m.wear("straw", "neat", "chest", m.who === "gm" ? { dx: 3, dy: 3 } : {}); }
ACT.procession = async (X) => {
  const { P, C, card, gy, mid, wait, narrow, gone, thing, run } = X;
  if (P.fog) X.mist = thing("mist", card.r - 48, gy + 2);
  if (X.mist) { const img = X.mist.el.querySelector("img"); img.style.opacity = ".65"; img.style.maskImage = img.style.webkitMaskImage = "radial-gradient(ellipse 100% 100% at 100% 100%, #000 35%, transparent 90%)"; }
  const a = card.l + 24, b = card.r - 22, n = narrow;
  const cp = coupleArm(X, a + 10);
  const s1 = speedFor(b - a, 9, 34);
  const first = cp.go(b - 12, s1).then((ok) => { if (ok) cp.fade(); return ok; });
  if (!n) {
    await wait((175 / s1) * 1000);
    const x0 = card.l + RIG_L, x1 = Math.max(x0 + 20, card.r - RIG_R);
    const br = rig(X, x0, { brown: true, driver: "young", riders: guests(X) });
    worn(X, br.behind);
    await X.go(first, br.go(x1, 30));
    await wait(1400);
    await $(br.fade());
  } else await $(first);
  await wait(1500);
  if (n) {
    const g = led(X, card.l + 30, { orn: true }), stop = card.l + (card.width - 100) / 2 + 10, end = Math.max(stop, card.r - 76);
    await $(g.go(stop, 30));
    g.dr.set("st", 1); await fanCap(X, g.dr, "fan1", "fan2", "st");
    headOf(X, g.h, 5); await wait(1600); headOf(X, g.h, 4); await wait(600); headOf(X, g.h, 5); await wait(1000); headOf(X, g.h, 4); await wait(900);
    await $(g.go(end, 30));
    await $(g.fade());
    return;
  }
  const x0 = card.l + RIG_L, x2 = Math.max(x0 + 40, card.r - RIG_R), x1 = (x0 + x2) / 2;
  const gr = rig(X, x0, { riders: [["gran", -24, {}], ["boy", 0, {}]], orn: true });
  const [gran, boy] = gr.behind;
  worn(X, [gran]);
  await $(gr.go(x1, speedFor(x1 - x0, 5)));
  await wait(700);
  await fanCap(X, gr.dr, "rfan1", "rfan2", "ride");
  headOf(X, gr.h, 5); await wait(1800); headOf(X, gr.h, 6); await wait(1800); headOf(X, gr.h, 4); await wait(900);
  await $(gr.go(x2, speedFor(x2 - x1, 5)));
  // he stands up in the carriage: his legs are behind its side, and her arm reaches him in front
  gran.a.el.parentNode.insertBefore(boy.a.el, gran.a.el);
  const rise1 = (from, to) => $(C.move(boy.a.el, [C.at(boy.a, boy.a.x, from), C.at(boy.a, boy.a.x, to)], 500)).then(() => { boy.a.y = to; });
  boy.a.y = gy - 14; C.place(boy.a, boy.a.x, gy - 14, 1); boy.set("swave0", 1);
  await rise1(gy - 14, gy - 24);
  for (let i = 0; i < 6; i++) { boy.set(i % 2 ? "swave2" : "swave1"); await wait(400); }
  gran.set("rpull"); boy.set("swave0"); await wait(1200);
  await rise1(gy - 24, gy - 14);
  boy.a.y = gy - 24; C.place(boy.a, boy.a.x, gy - 24, 1); boy.set("ride"); await wait(400); gran.set("ride"); await wait(1200);
  await $(gr.fade());
};
ACT.loaf = async (X) => {
  const { P, C, man, thing, card, gy, mid, wait, give, gone, narrow, front, every, up } = X;
  const tx = narrow ? card.l + card.width * 0.48 : mid, tn = small(X);
  square(X, tx);
  const xb = tx - (narrow ? 44 : 52);
  const boy = man("boy", Math.max(card.l + 10, tx - 150), { speed: 30, cycle: 900 });
  boy.wear("cloth", "fold", "mid", { dy: -3 }); boy.set("cs");
  const t = thing(tn, tx, gy);
  shelterOn(X, tx);
  await wait(500);
  await $(boy.walk(xb, { carry: "c", speed: Math.max(20, (xb - boy.a.x) / 5), end: "cs" }));
  boy.set("rl"); await wait(600); boy.drop("cloth"); C.pose(t, 1); await wait(900);
  if (P.storm) {
    const bl = thing("billow", tx - 14, gy - TT + 4, { now: true });
    bl.el.sq.style.transformOrigin = "50% 100%";
    await $(C.move(bl.el.sq, [{ transform: "scaleY(.3)" }, { transform: "scaleY(1.5)" }, { transform: "scaleY(1.1)" }, { transform: "scaleY(1.5)" }], 1600));
    // he lies on it with both arms until it is flat
    await $(boy.walk(tx - 40, { speed: 40, end: "st" }));
    boy.set("lie", 1); front(boy.a);
    await $(C.move(bl.el.sq, [{ transform: "scaleY(1.2)" }, { transform: "scaleY(.25)" }], 1800, "ease-in-out"));
    bl.el.sq.style.transform = "scaleY(.25)";
    await wait(700);
    C.pose(t, 2); await $(gone(bl, 300));
    boy.set("st"); await $(boy.walk(xb, { speed: 24, back: true, end: "st" }));
  }
  C.pose(t, 2); flapOn(X, tx); await wait(500); boy.set("st"); await wait(700);
  boy.set("look"); await wait(600);
  boy.set("rl"); await wait(500); boy.set("low"); await wait(400); C.pose(t, 3); boy.set("rl"); await wait(700);
  boy.set("st"); await $(boy.walk(xb - 6, { back: true, speed: 16 }));
  await wait(400);
  // the couple with the loaf between them
  const from = Math.min(card.r - 36, tx + 130), G = 22;
  const she = man("bride", from - G, { pose: "fr" }), he = man("bandas", from + G, { pose: "fl" });
  she.wear("straw", "neat", "head", { dx: -9, dy: 4 }); he.wear("straw", "neat", "chest", { dx: 4 });
  const hy = gy - 31;
  const lf = thing("loaf", from, hy, { speed: 28 });
  const cov = P.rain ? thing("cover", from - 12, hy + 6, { speed: 28 }) : null;
  front(t); front(lf); cov && front(cov);
  const speed = 28;
  lf.speed = speed; if (cov) cov.speed = speed;
  const walk = (x) => [she.walk(x - G, { carry: "fr", speed, back: true, end: "fr" }), he.walk(x + G, { carry: "fl", speed, back: true, end: "fl" }),
    C.walk(lf, null, x).then((ok) => (ok && C.pose(lf, 0, 1), ok)), ...(cov ? [C.move(cov.el, [C.at(cov, cov.x, cov.y), C.at(cov, x - 12, cov.y)], (Math.abs(cov.x - x + 12) / speed) * 1000).then((ok) => { if (ok) cov.x = x - 12; return ok; })] : [])];
  await X.go(...walk(tx));
  boy.set("st", 1);
  if (cov) {
    await wait(700);
    boy.set("rf"); await wait(900);
    await $(C.move(cov.el, [{ ...C.at(cov, cov.x, cov.y), opacity: 1 }, { ...C.at(cov, cov.x - 22, cov.y + 4), opacity: 1 }], 900, "ease-in-out"));
    cov.el.remove(); boy.wear("cloth", "onArm", "hr", { dy: -2 }); boy.set("cs");
  }
  await wait(3800); // held out towards us, high
  she.set("frl"); he.set("fll");
  await $(C.move(lf.el, [C.at(lf, tx, hy), C.at(lf, tx, gy - TT)], 900, "ease-in-out"));
  lf.y = gy - TT;
  await wait(900);
  she.set("fs"); he.set("fs"); boy.set("st");
  await wait(1800);
  await $(she.walk(xb - 6 + 14, { speed: 20 }));
  front(boy.a);
  she.set("hand", -1);
  await wait(1200);
  boy.wear("palm", "palm", "neck", { dx: -5, dy: 2 }); boy.set("lean");
  await wait(5000);
};
ACT.late = async (X) => {
  const { P, C, man, thing, card, gy, mid, wait, narrow, front } = X;
  const tx = narrow ? card.r - 40 : Math.max(mid, card.r - 60);
  square(X, tx);
  const t = thing(small(X), tx, gy, { f: 3 });
  shelterOn(X, tx);
  loafOn(X, tx + 4);
  flapOn(X, tx);
  const bx = tx - (narrow ? 38 : 48);
  const boy = man("boy", bx, { d: -1 });
  boy.wear("straw", "neat", "chest");
  await wait(2500);
  const hx = bx - 34;
  const R = narrow ? led(X, card.l + 30, { orn: true }) : rig(X, card.l + RIG_L, { orn: true });
  front(boy.a);
  // still far off, at the card's end: here, his hand says
  await wait(1200);
  boy.set("hail"); await wait(2000); boy.set("st");
  if (narrow) {
    await $(C.move(R.lead.el, [{ opacity: 1 }, { opacity: 0 }], 400));
    R.lead.el.style.opacity = "0";
    front(R.dr.a);
    await $(R.dr.walk(card.l + 16, { speed: 24, end: "st" }));
    R.dr.set("st", 1);
    R.h.speed = 18;
    await $(C.walk(R.h, null, Math.max(R.h.x, hx)));
    C.pose(R.h, 4, 1);
  } else {
    const to = Math.max(card.l + RIG_L, hx - 74);
    await $(R.go(to, speedFor(to - card.l - RIG_L, 6, 20)));
    for (let i = 0; i < 2; i++) { R.dr.set("nodd"); await wait(700); R.dr.set("ride"); await wait(500); }
  }
  await $(C.move(R.h.el, [C.at(R.h, R.h.x, R.h.y), C.at(R.h, R.h.x + 6, R.h.y)], 700, "ease-in-out"));
  R.h.x += 6;
  front(R.h);
  if (narrow) front(R.dr.a);
  await wait(900); boy.set("lean"); await wait(900);
  if (!narrow) R.dr.set("nodd");
  await wait(4500);
};
ACT.kolo = async (X) => {
  const { P, C, man, thing, card, gy, mid, wait, narrow, front, up } = X;
  const c = P.storm && !narrow ? mid - 16 : mid;
  square(X, narrow ? card.l + card.width / 2 : c);
  shelterOn(X, P.storm && !narrow ? c - 40 : c + 140 < card.r ? c + 130 : card.r - 56);
  const names = narrow ? ["bandas", "boy"] : ["bandas", "gw", "gm", "gran", "boy"];
  // everybody on one ground line; the place at the front before the bandaš is free
  const open = narrow ? [4, 36] : [-50, -14, 22, 58, 90];
  const lead = narrow ? -32 : -86;
  const M = names.map((n, i) => man(n, c + open[i], { y: gy }));
  // each hand goes to the height of its neighbour's
  const handY = (m, k) => geo(m.who, `r${k}${k}`).hands[0][1];
  const meet = (m, o) => {
    let best = [1, 1], cost = 1e9;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const k = Math.abs(handY(m, i) - handY(o, j)) * 4 + Math.abs(handY(m, i) - 22) + Math.abs(handY(o, j) - 22); if (k < cost) { cost = k; best = [i, j]; } }
    return best[0];
  };
  // chain: the ring in order; back: the pair whose joined hands are on its far side
  const pose = (chain, back, k = "", who = chain) => {
    for (const m of who) {
      const i = chain.indexOf(m), n = chain.length;
      let L = chain[i - 1], R = chain[i + 1], l, r;
      if (back) {
        L = chain[(i + n - 1) % n]; R = chain[(i + 1) % n];
        if (m === back[0]) L = null;
        if (m === back[1]) R = null;
      }
      l = L ? meet(m, L) : back ? 3 : 1;
      r = R ? meet(m, R) : back ? 3 : 1;
      m.set(`r${l}${r}${k}`, 1);
    }
  };
  const boy = M[M.length - 1];
  boy.wear("straw", "neat", "chest");
  for (const m of M) if (m.who !== "boy" && m.who !== "boyb") m.wear("straw", "neat", "chest", m.who === "gm" ? { dx: 3, dy: 3 } : m.who === "bandas" ? { dx: -3 } : {});
  pose(M, null);
  await wait(2000);
  const she = man("bride", Math.max(card.l + 10, c + lead - 24), { y: gy });
  she.wear("straw", "neat", "head", { dx: -9, dy: 4 });
  await $(she.walk(c + lead, { speed: 30 }));
  const chain = [she, ...M];
  front(she.a);
  pose(chain, null);
  await wait(800);
  // plain steps to one side and back; the boy a step behind, both feet off the ground at the turn
  const notes = () => X.every(700, (i) => { const m = chain[i % chain.length]; up("note", m.a.x + 10, m.a.y - m.a.h, { dx: 8, up: 22, ms: 1500 }); });
  notes();
  const step = async (dx, k) => {
    const s = k % 2 ? "a" : "c";
    for (const m of chain) if (m !== boy) { m.a.still = null; }
    pose(chain, null, s, chain.filter((m) => m !== boy));
    const moves = chain.filter((m) => m !== boy).map((m) => { const x0 = m.a.x; m.a.x = x0 + dx; return C.move(m.a.el, [C.at(m.a, x0, m.a.y), C.at(m.a, x0 + dx, m.a.y)], 550); });
    const x0 = boy.a.x;
    moves.push(C.wait(250).then((ok) => { if (!ok) return false; pose(chain, null, s, [boy]); boy.a.x = x0 + dx; return C.move(boy.a.el, [C.at(boy.a, x0, gy), C.at(boy.a, x0 + dx, gy)], 450); }));
    await X.go(...moves);
    pose(chain, null);
  };
  const hop = async () => {
    pose(chain, null, "j", [boy]);
    await $(C.move(boy.a.el, [C.at(boy.a, boy.a.x, gy), C.at(boy.a, boy.a.x, gy - 14)], 350, "ease-out"));
    await wait(500);
    await $(C.move(boy.a.el, [C.at(boy.a, boy.a.x, gy - 14), C.at(boy.a, boy.a.x, gy)], 300, "ease-in"));
    pose(chain, null, "", [boy]);
  };
  for (let r = 0; r < 2; r++) {
    for (let k = 0; k < 3; k++) await step(5, k);
    await hop();
    for (let k = 0; k < 3; k++) await step(-5, k);
    await hop();
  }
  // she leads the ring round until it closes: the couple and the brother in front, the others a hair behind,
  // in the gaps and beside him, everybody's feet on one ground line
  const at = { boy, she, bandas: M[0], gw: M[1], gm: M[2], gran: M[3] };
  const spots = KOLO_AT[narrow ? "narrow" : "wide"];
  spots.filter(([, , dy]) => dy).forEach(([n]) => front(at[n].a));
  spots.filter(([, , dy]) => !dy).forEach(([n]) => front(at[n].a));
  const moves = spots.map(([n, dx, dy]) => {
    const m = at[n], x0 = m.a.x;
    m.a.x = c + dx; m.a.y = gy + dy;
    return C.move(m.a.el, [C.at(m.a, x0, gy), C.at(m.a, c + dx, gy + dy)], 2400, "ease-in-out");
  });
  for (let j = 0; j < 5; j++) { pose(chain, null, j % 2 ? "a" : "c"); await wait(480); }
  await X.go(...moves);
  const join = (k) => spots.forEach(([n, , , l, r]) => at[n].set(`r${l}${r}${k}`, 1));
  join("");
  await wait(900);
  for (let j = 0; j < 10; j++) {
    const d = j % 4 < 2 ? 4 : -4;
    join(j % 2 ? "a" : "c");
    for (const m of chain) { const x0 = m.a.x; m.a.x += d; C.move(m.a.el, [C.at(m.a, x0, m.a.y), C.at(m.a, x0 + d, m.a.y)], 500); }
    await wait(620);
  }
  join("");
  await wait(1200);
};
ACT.home = async (X) => {
  const { P, C, card, gy, wait, narrow, gone } = X;
  if (narrow) {
    const g = led(X, card.l + 30, { rider: true, orn: true });
    await wait(1200);
    await $(g.go(Math.max(card.l + 40, card.r - 76), speedFor(card.width - 106, 11, 14)));
    await wait(800); await $(g.fade()); return;
  }
  const x0 = card.l + RIG_L, x1 = Math.max(x0 + 60, card.r - RIG_R);
  const R = rig(X, x0, { riders: [["gran", -22, {}], ["boy", -2, { pose: "rsleep" }]], orn: true });
  const [gran, boy] = R.behind;
  worn(X, [gran]);
  // he sleeps on her lap, higher than the carriage's side
  C.place(boy.a, boy.a.x, gy - 32, 1);
  boy.a.still = FR.rsleep; boy.set("rsleep");
  if (!P.hot) { if (gran.items.has("shawl")) gran.drop("shawl"); boy.wear("shawl", "shawl", "neck", { dy: 9 }); }
  await wait(1500);
  const speed = speedFor(x1 - x0, 12, 12);
  // the boy sleeps all the way
  boy.set("rsleep");
  const ride = R.go(x1, speed);
  boy.a.still = FR.rsleep; X.C.pose(boy.a, FR.rsleep, 1); gran.a.still = FR.ride;
  await $(ride);
  boy.set("rsleep");
  await wait(1200);
  await $(R.fade());
};

// ---------------------------------------------------------------- no card: along the bottom of the screen
async function march(X, scene) {
  const { P, C, man, thing, gy, wait, go, every, up } = X, w = innerWidth;
  const list = []; // [actor, dx, walk options]
  const add = (m, dx, o = {}) => (list.push([m, dx, o]), m);
  const key = scene === "stooks" || scene === "watch" || scene === "stable" ? "hare" : scene;
  if (key === "hare" || (X.ctx.part !== "day" && (X.ctx.phase === "night" || X.ctx.phase === "dawn"))) {
    const h = thing("hare", -30, gy, { speed: 70 });
    for (let x = 20; x < w + 30; x += 34) { C.pose(h, 0, 1); await $(C.jump(h, x, gy, 14, 0, 420)); if (Math.round(x / 34) % 4 === 0) { C.pose(h, 1, 1); await wait(900); } }
    return;
  }
  let rig0 = null;
  if (X.ctx.part !== "day" && X.ctx.dayIndex === 0) {
    const boy = add(man("boy", 0, { cycle: 800 }), 0, { carry: "c", end: "cs" });
    boy.wear("wild", "wild", "neck", { dx: -6 }); boy.wear("pk", "pumpkin", "mid", { dy: -6 });
  } else if (X.ctx.part !== "day") {
    const gran = add(man("gran", 0), 60, { carry: "c", end: "cs" });
    gran.wear("cloth", "fold", "mid"); gran.wear("loaf", "loaf", "mid", { dy: -10 });
    const boy = add(man("boy", 0), 26, { carry: "p", end: "ps" });
    boy.wear("wild", "wild", "neck", { dx: -6 });
  } else {
    const ev = X.ctx.phase, dusk = ev === "dusk" || scene === "loaf" || scene === "kolo";
    const night = ev === "night" && scene !== "loaf";
    if (ev === "dawn" || scene === "brush" || scene === "stable") rig0 = led(X, -90, { orn: true });
    else if (night) rig0 = led(X, -90, { orn: true, rider: true });
    else if (dusk) {
      const boy = add(man("boy", 0), 130, { carry: "c", end: "cs" });
      boy.wear("cloth", "fold", "mid", { dy: -3 }); boy.wear("straw", "neat", "chest");
      const she = add(man("bride", 0), 40, { carry: "fr", end: "fr" }), he = add(man("bandas", 0), 84, { carry: "fl", end: "fl" });
      she.wear("straw", "neat", "head", { dx: -9, dy: 4 }); he.wear("straw", "neat", "chest", { dx: -4 });
      const lf = thing("loaf", 0, gy - 27);
      list.push([{ a: lf, walk: (x, o) => { lf.speed = o.speed; return C.walk(lf, null, x); } }, 62, {}]);
    } else {
      const she = add(man("bride", 0), 0, { carry: "ar", end: "armin" }), he = add(man("bandas", 0), 20, {});
      she.wear("straw", "neat", "head", { dx: -9, dy: 4 }); he.wear("straw", "neat", "chest");
    }
  }
  const speed = Math.max(40, (w + 220) / 14);
  if (rig0) await $(rig0.go(w + 40, speed));
  if (list.length) {
    const len = Math.max(...list.map((l) => l[1]));
    for (const [m, dx] of list) C.place(m.a, dx - len - 30, m.a.y, 1);
    await go(...list.map(([m, dx, o]) => m.walk(w + 30 + dx, { speed, ...o })));
  }
  if (X.ctx.part === "day" && X.ctx.phase === "afternoon") { const g = led(X, -90, { orn: true }); await $(g.go(w + 40, speed)); }
}

async function duzijanca(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "duzDate", { seen: {}, card: null });
  const slot = `${ctx.part}${ctx.dayIndex}${lastDusk(ctx) ? "last" : cellKey(ctx)}`, n = D.seen[slot] || 0, scene = sceneAt(ctx, n);
  const cards = DECOR.forPass(run.owner);
  let card = cards.find((c) => c.el === D.card && c.room >= 76 && c.width >= 180);
  if (!card) {
    const spot = { w: 200, up: 78 };
    card = pickCard(cards, 300, { room: 80, spot }) || pickCard(cards, 180, { room: 76, spot }) || null;
    D.card = card && card.el;
  }
  const leg = card ? cardLeg(card, 1, 12) : null;
  return castPass(run, { legs: leg ? [leg] : null, speed: 34 }, async (C) => {
    const gy = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 4;
    const X = { run, ctx, P, S, C, card, leg, gy, narrow: !!card && card.width < 300, mid: card ? card.l + card.width * 0.47 : innerWidth / 2, folk: [], horses: [] };
    stageOf(X);
    D.seen = { ...D.seen, [slot]: n + 1 };
    try {
      if (card) await ACT[scene](X);
      else await march(X, scene);
      X.over = true;
      await Promise.all(X.all.filter((a) => a.el.isConnected && +getComputedStyle(a.el).opacity > 0).map((a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600)));
    } finally { X.over = true; }
    return true;
  });
}

defineSeason({
  id: "duzijanca-rs",
  name: "Dužijanca",
  since: "0.3.4",
  version: 2,
  aka: ["Дужијанца", "Dan Dužijance"],
  cultures: ["serbia"],
  date: DATE.fixed(8, 15),
  region: ["Northern Bačka"],
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: duzijanca,
  art: { ...THINGS, ...PERSON_DEFS },
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the little brother with the cloth", select: '[data-sf-actor="boy"]' },
  },
  internals: { KOLO_AT, DU_PAL, SCENES, sceneOf, sceneAt, planOf, cellKey, POSES, FR, WHO, geo, figure, THINGS, PERSON_DEFS },
});
