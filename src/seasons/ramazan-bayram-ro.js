// ramazan-bayram-ro: Ramazan Bayram in Dobrogea (1-3 Shawwal: children go from door to door and take baklava from an old woman's tray, the son's family calls and kisses the elders' hands, the family sits at the table, the grandparents call on a neighbour, the family leaves on the third dusk)
//
// The home feast only: visits, the hand kiss and a tray of baklava. No place
// of worship, no clergy, nothing written, no drink but coffee. Scenes by day
// and time of day (sceneOf; the unit tests pin them):
//            small   dawn  morning  afternoon      dusk      night
//   day 1    window  tray  round    round, kiss    visit     window
//   day 2    window  tray  kiss     visit, call    visit     window
//   day 3    window  tray  call     visit, kiss    farewell  window
// With no card wide enough a walk along the bottom of the screen takes the
// scene's turn. The date's record keeps the tray's gaps, which door comes
// next, the turn of two scenes and whether the small box was given.

// ---- art: the people
const RM_PAL = {
  ...PAL,
  m: "#8a3f36", // a mouth
  B: "#d99a34", q: "#f8d878", t: "#9c5a18", // baklava, its shine, its cuts
  z: "#cfd5dc", Z: "#7d858f", // the tray's metal
  W: "#f4f1e8", H: "#cdc6b4", // cloth, its shade
  V: "#e8c48a", // crescents and rolls
  J: "#b0567a", j: "#7d3a56", // the gift box's paper, its string
  T: "#8a5a34", F: "#5e3d22", // wood
  1: "#8a5ab0", 2: "#e86a8a", 3: "#3a2414", // the small child in arms: coat, dress, hair
  4: "#b8682c", 5: "#6e3a16", // the copper coffee pot, its edge
  9: "#f4e7a8", // the light rim of a raincoat hood
};
// A figure's own colours: N hair, P top, p its shade, U lower, A shoes,
// C coat, c its shade, K cap, M mittens, Q headscarf, G its shade.
const COL = (o) => ({ ...RM_PAL, N: "#3a281c", P: "#6a4a8a", p: "#4e356a", U: "#41414f", A: "#2a211c", C: "#5a6478", c: "#434b5c", K: "#a84a3a", M: "#c8503c", Q: "#d8ccb4", G: "#a89a80", ...o });
const WHO = {
  gran: { pal: COL({ N: "#a8a8a8", P: "#8a4050", p: "#682c3a", U: "#3e5468", Q: "#6f9ab0", G: "#4a6e84", C: "#8a4050", c: "#682c3a" }), dress: 1, scarf: 1 },
  pa: { pal: COL({ N: "#b4b4b4", P: "#5a6a4a", p: "#414e35", U: "#3f3a36", K: "#3c3c44", C: "#4f7050", c: "#38523a" }), cap: 1 },
  son: { pal: COL({ N: "#2e2018", P: "#2f4a74", p: "#213655", U: "#2c3040", C: "#3c4254", c: "#2b303e" }) },
  wife: { pal: COL({ N: "#4a2c18", P: "#2e8a7c", p: "#1f6459", U: "#2e8a7c", C: "#7a4668", c: "#5a3150" }), dress: 1, long: 1 },
  neighbour: { pal: COL({ N: "#2a1c14", P: "#b86a38", p: "#8a4c26", U: "#5a4a70", C: "#4a6a58", c: "#354c3f" }), dress: 1, long: 1 },
  eldest: { pal: COL({ N: "#3a2414", P: "#d84a32", U: "#2e4a7a", p: "#a83220", C: "#3a7ab0", c: "#2a5a84" }), kid: [6, 5, 5] },
  middle: { pal: COL({ N: "#5a3418", P: "#f0b428", p: "#bc8a14", U: "#7a3a6a", C: "#c04878", c: "#90325a", K: "#3a8a5a", M: "#3a6ab0" }), kid: [6, 4, 4], dress: 1 },
  small: { pal: COL({ N: "#2a1a10", P: "#3aa05a", p: "#2a7a42", U: "#4a4a6a", C: "#e07828", c: "#a8561a", K: "#3a5ab0", M: "#2f56c8" }), kid: [6, 3, 2] },
  baby: { pal: COL({ N: "#3a2414", P: "#e86a8a", p: "#b84a68", U: "#8a5ab0", C: "#8a5ab0", c: "#68408a", K: "#f0c040" }), kid: [6, 3, 2], dress: 1 },
};
const GW = 30, CX = 14; // every figure's grid width and its middle column
// A head seen a little from the front, facing right: two eyes, a mouth.
function headOn(g, w, o, x, y, wear) {
  const [P, H, V] = pen(g), kid = !!w.kid;
  if (w.scarf) { // the plain headscarf, tied under the chin
    H(x + 1, x + 5, y, "Q"); H(x, x + 6, y + 1, "Q"); V(x, y + 2, y + 5, "Q"); V(x + 1, y + 2, y + 6, "Q");
    P(x, y + 6, "G");
    for (let r = 2; r <= 5; r++) H(x + 2, x + (r === 5 ? 5 : 6), y + r, "s");
    P(x + 6, y + 2, "N"); P(x + 2, y + 2, "N");
    H(x + 2, x + 4, y + 6, "s"); P(x + 2, y + 7, "Q"); P(x + 3, y + 8, "G"); P(x + 2, y + 9, "Q"); P(x + 4, y + 9, "Q");
  } else {
    H(x + 1, x + 5, y, "N"); H(x, x + 6, y + 1, "N"); V(x, y + 2, y + 4, "N");
    for (let r = 2; r <= 5; r++) H(x + 1, x + (r === 5 ? 5 : 6), y + r, "s");
    P(x + 1, y + 2, "N");
    if (w.long) { V(x, y + 2, y + 7, "N"); V(x + 1, y + 2, y + 6, "N"); }
    if (w === WHO.middle || w === WHO.baby) { P(x - 1, y + 4, "N"); V(x, y + 2, y + 6, "N"); }
  }
  P(x + 3, y + 3, "k"); P(x + 5, y + 3, "k");
  H(x + 4, x + (o.open ? 4 : 5), y + 5, "m");
  if (o.open) P(x + 4, y + 4, "m");
  if (wear === "h") { // a short raincoat hood: a light rim, the hair and face clear of it
    const high = !w.scarf && !w.cap; // dark hair: the rim higher, so that skin shows between the fringe and the eyes
    H(x + 1, x + 4, y - 1, "C"); H(x, x + 6, y, "C"); H(x - 1, x + 1, y + 1, "C"); H(x + 2, x + 7, y + (high ? 0 : 1), "9");
    V(x - 1, y + 1, y + 4, "C"); V(x, y + 2, y + 4, "C"); P(x + 1, y + 3, "9"); P(x + 1, y + 4, "9"); P(x + 1, y + 2, "9");
    if (high) { H(x + 2, x + 5, y + 1, "N"); H(x + 6, x + 7, y + 1, "9"); }
    if (!w.scarf) { if (!high) H(x + 2, x + 4, y + 2, "N"); if (w.long || w === WHO.middle || w === WHO.baby) { V(x, y + 5, y + 7, "N"); V(x + 1, y + 5, y + 6, "N"); } else P(x, y + 5, "N"); }
  } else if (w.cap) { H(x + 1, x + 5, y, "K"); H(x, x + 7, y + 1, "K"); P(x + 8, y + 1, "K"); }
  else if (wear === "w" && !w.scarf) { H(x + 1, x + 5, y - 1, "K"); H(x, x + 6, y, "K"); H(x, x + 6, y + 1, "K"); P(x + 3, y - 2, "K"); H(x, x + 6, y + 1, "n"); }
  void kid;
}
// One frame. o: legs [a, b], arm / far (points from the shoulder, the hand at
// the last), lean, drop (a bow), open (a mouth), sit, item(g, hand, sh), both
// (the far arm in front too), mitten (in the teeth), twist.
function figure(key, o, wear) {
  const w = WHO[key], kid = w.kid, [hh, th, lh] = kid || [7, 8, 8], H0 = hh + th + lh, top = 3, g = grid(GW, H0 + top);
  if (o.front) return front(g, w, o, wear);
  const [P, H, V] = pen(g), lean = o.lean || 0, drop = o.drop || 0, sit = o.sit ? lh - (kid ? 2 : 4) : 0;
  const coat = wear !== "p", ty = top + hh + drop + sit, hip = top + hh + th + sit, body = coat ? "C" : "P", shade = coat ? "c" : "p";
  const bx = CX - (kid ? 2 : 3), bw = kid ? 5 : 7;
  const sh = [bx + 2 + Math.round(lean * 0.7), ty + 1];
  const hand = (pts) => (pts ? [sh[0] + pts[pts.length - 1][0], sh[1] + pts[pts.length - 1][1]] : null);
  const limb = (pts, ch) => {
    let [x, y] = sh;
    for (const [dx, dy] of pts) {
      const x1 = sh[0] + dx, y1 = sh[1] + dy;
      line(g, x, y, x1, y1, ch); if (!kid) line(g, x, y + 1, x1, y1 + 1, ch);
      x = x1; y = y1;
    }
    const s = wear === "w" && !o.bare ? "M" : "s";
    H(x, x + 1, y, s); H(x, x + 1, y + 1, s);
  };
  if (o.only) { // the reaching arm alone, to lay over the table
    if (o.arm) { if (o.item) o.item(g, hand(o.arm), sh); limb(o.arm, body); if (o.over) o.over(g, hand(o.arm), sh); }
    return out(g);
  }
  if (o.far && !o.both) limb(o.far, shade);
  // legs and feet
  if (sit) {
    for (let y = hip - 1; y <= hip + 1; y++) H(bx, bx + bw + 3, y, w.dress ? "U" : "U");
    for (let y = hip + 2; y < top + H0 - 1; y++) H(bx + bw + 1, bx + bw + 3, y, w.dress ? "A" : "U");
    H(bx + bw + 1, bx + bw + 4, top + H0 - 1, "A");
    H(bx - 2, bx + 3, hip + 2, "T"); for (let y = hip + 3; y < top + H0; y++) { P(bx - 2, y, "F"); P(bx + 3, y, "F"); }
    for (let y = ty - 1; y <= hip + 1; y++) P(bx - 2, y, "F");
  } else {
    const [a, b] = o.legs || [0, 0], n = top + H0 - hip;
    for (let i = 0; i < n; i++) {
      const k = n > 1 ? i / (n - 1) : 1, A = Math.round(a * k), B = Math.round(b * k), ch = i === n - 1 ? "A" : w.dress ? "A" : "U";
      H(bx + A, bx + 1 + A + (i === n - 1 ? 1 : 0), hip + i, ch);
      H(bx + bw - 2 + B, bx + bw - 1 + B + (i === n - 1 ? 1 : 0), hip + i, ch);
    }
    if (w.dress) {
      const hem = kid ? 1 : Math.max(2, n - 2);
      for (let i = 0; i < hem; i++) { const f = i >= hem / 2 ? 1 : 0; H(bx - f, bx + bw - 1 + f, hip + i, "U"); }
    }
  }
  // body
  for (let y = ty; y < hip; y++) {
    const s = Math.round((lean * (hip - y)) / Math.max(1, hip - ty));
    H(bx + s, bx + bw - 1 + s, y, body); P(bx + s, y, shade);
    if (w.scarf && !coat && y > ty) { P(bx + bw - 1 + s, y, "p"); P(bx + bw - 2 + s, y, "p"); } // the cardigan's edge
  }
  if (coat && !w.dress && !sit) H(bx - 0, bx + bw - 1, hip, body);
  if ((wear === "h" || wear === "d") && !kid && !sit) { H(bx, bx + bw - 1, hip - 1, shade); V(bx + bw - 3 + Math.round(lean / 2), ty + 2, hip - 2, shade); } // the raincoat's hem and zip
  headOn(g, w, o, bx + (kid ? 0 : 1) + lean, top + drop + sit, wear);
  if (o.item) o.item(g, hand(o.arm), sh, wear === "d" ? "h" : wear);
  if (o.arm) limb(o.arm, o.arm.same ? body : shade === "c" ? "c" : "p");
  if (o.far && o.both) limb(o.far, shade);
  if (o.over) o.over(g, hand(o.arm), sh, wear === "d" ? "h" : wear);
  if (o.flat) { const [x, y] = hand(o.far); H(x - 1, x + 2, y + 1, wear === "w" ? "M" : "s"); H(x, x + 1, y, wear === "w" ? "M" : "s"); }
  if (o.teeth) { const x = bx + 4 + lean, y = top + drop + sit + 6; H(x, x + 2, y, "M"); H(x, x + 2, y + 1, "M"); H(x + 1, x + 2, y + 2, "M"); P(x + 3, y, "M"); }
  return out(g);
}
// The old woman and the neighbour seen from the front: a tray is held before
// them with a hand at each edge (the hands are the tray's own picture). o:
// drop (a little bow), up (the tray lifted), step (the foot off the ground).
function front(g, w, o, wear) {
  const [P, H, V] = pen(g), drop = o.drop || 0, coat = wear !== "p", body = coat ? "C" : "P", shade = coat ? "c" : "p";
  const y = 3 + drop, ty = 10 + drop, hip = 18;
  // skirt and feet
  for (let r = hip; r < 24; r++) { const f = r > hip + 2 ? 1 : 0; H(11 - f, 17 + f, r, "U"); }
  H(11, 12, 24, "A"); H(16, 17, 24, "A");
  if (o.step !== 1) H(10, 12, 25, "A");
  if (o.step !== 2) H(16, 18, 25, "A");
  // body, the cardigan open or the coat closed
  for (let r = ty; r < hip; r++) { H(11, 17, r, body); P(11, r, shade); P(17, r, shade); if (r > ty) P(14, r, coat ? "c" : "p"); }
  // arms out to the two edges
  const hy = o.up ? ty + 5 : ty + 7, my = o.up ? ty + 2 : ty + 3;
  for (const [sx, mx, hx] of [[11, 4, 3], [17, 24, 25]]) {
    line(g, sx, ty + 1, mx, my, shade); line(g, sx, ty + 2, mx, my + 1, body); line(g, mx, my, hx, hy, shade); line(g, mx, my + 1, hx, hy + 1, body);
  }
  // head
  if (w.scarf) {
    H(12, 16, y, "Q"); H(11, 17, y + 1, "Q"); V(11, y + 2, y + 5, "Q"); V(17, y + 2, y + 5, "Q"); V(10, y + 3, y + 6, "Q"); V(18, y + 3, y + 6, "Q");
    for (let r = 2; r <= 6; r++) H(r === 6 ? 13 : 12, r === 6 ? 15 : 16, y + r, "s");
    P(12, y + 2, "N"); P(16, y + 2, "N"); P(14, y + 8, "G"); P(13, y + 9, "Q"); P(15, y + 9, "Q"); P(11, y + 6, "G"); P(17, y + 6, "G");
  } else {
    H(12, 16, y, "N"); H(11, 17, y + 1, "N"); V(11, y + 2, y + 7, "N"); V(17, y + 2, y + 7, "N"); V(10, y + 3, y + 6, "N"); V(18, y + 3, y + 6, "N");
    for (let r = 2; r <= 6; r++) H(r === 6 ? 13 : 12, r === 6 ? 15 : 16, y + r, "s");
  }
  P(13, y + 3, "k"); P(15, y + 3, "k"); P(14, y + 5, "m");
  if (wear === "h") { H(12, 16, y - 1, "C"); H(11, 17, y, "C"); H(11, 17, y + 1, "9"); V(10, y + 1, y + 4, "C"); V(18, y + 1, y + 4, "C"); P(11, y + 2, "9"); P(17, y + 2, "9"); }
  if (wear === "w" && !w.scarf) { H(12, 16, y - 1, "K"); H(11, 17, y, "K"); H(11, 17, y + 1, "n"); P(14, y - 2, "K"); }
  return out(g);
}
// What a hand holds.
const piece = (g, h) => { const [P, H] = pen(g); H(h[0] + 1, h[0] + 2, h[1] - 1, "q"); H(h[0], h[0] + 1, h[1], "B"); P(h[0] + 2, h[1], "t"); };
const crumb = (g, h) => { const [P] = pen(g); P(h[0] + 1, h[1] - 1, "q"); P(h[0] + 1, h[1], "B"); };
const knife = (g, h) => { const [P] = pen(g), [x, y] = h; P(x + 1, y + 1, "F"); P(x + 2, y + 1, "F"); P(x + 2, y + 2, "F"); for (const [dx, dy] of [[3, 2], [3, 3], [4, 3], [4, 4]]) P(x + dx, y + dy, "z"); P(x + 5, y + 4, "Z"); };
const covered = (g, h) => { const [, H] = pen(g), x = h[0] - 1, y = h[1]; H(x + 2, x + 5, y - 3, "W"); H(x + 1, x + 6, y - 2, "W"); H(x, x + 7, y - 1, "W"); H(x, x + 7, y, "H"); H(x - 1, x + 8, y + 1, "Z"); };
// under the coat: its front bulges over the plate, only the rim and a corner of the cloth peep out below
const tucked = (g) => { const [P, H] = pen(g); H(17, 19, 12, "C"); H(16, 20, 13, "C"); H(16, 21, 14, "C"); H(16, 22, 15, "C"); H(16, 22, 16, "C"); H(16, 21, 17, "c"); P(20, 12, "c"); P(21, 13, "c"); P(22, 14, "c"); P(23, 15, "c"); P(23, 16, "c"); H(19, 21, 18, "W"); H(17, 24, 19, "Z"); };
const giftBox = (g, h) => { const [P, H, V] = pen(g), x = h[0], y = h[1] - 3; for (let r = 0; r < 4; r++) H(x, x + 6, y + r, "J"); H(x, x + 6, y + 1, "j"); V(x + 3, y, y + 3, "j"); P(x + 2, y - 1, "j"); P(x + 4, y - 1, "j"); };
const twist = (g, h) => { const [P, H] = pen(g), x = h[0] + 1, y = h[1] - 2; P(x + 1, y - 2, "W"); P(x + 3, y - 2, "W"); H(x + 1, x + 3, y - 1, "H"); H(x, x + 3, y, "W"); H(x, x + 3, y + 1, "B"); H(x + 1, x + 2, y + 2, "W"); };
// the small copper coffee pot: a long dark handle, a wide foot, a narrow neck
// and a lip; tip: how far the lip leans forward to pour.
const pot = (g, h, tip = 0) => {
  const [P, H] = pen(g), x = h[0] + 1, y = h[1];
  H(x, x + 3, y, "F");
  [[5, 9, "5"], [6, 7, "4"], [6, 7, "4"], [4, 10, "4"], [4, 10, "4"], [5, 9, "5"]].forEach(([a, b, ch], r) => { const d = tip ? Math.max(0, 3 - r) : 0; H(x + a + d - 1, x + b + d - 1, y - 3 + r, ch); });
  P(x + 4, y, "q");
};
const pouring = (g, h) => pot(g, h, 1); // the stream itself is drawn by the room, thin, over the table
// The small child in the son's arms: at [x, y] its head's top left.
const babyAt = (x, y) => (g, h, sh, wear) => {
  const [P, H] = pen(g), coat = wear === "p" ? "2" : "1";
  H(x + 1, x + 4, y, "3"); H(x, x + 5, y + 1, "3"); P(x, y + 2, "3");
  for (let r = 2; r <= 4; r++) H(x + 1, x + 5, y + r, "s");
  P(x + 3, y + 3, "k"); P(x + 5, y + 3, "k"); P(x + 5, y + 4, "m");
  if (wear === "h") { H(x, x + 4, y - 1, "1"); H(x - 1, x + 2, y, "1"); H(x + 3, x + 5, y, "9"); for (let r = 1; r <= 4; r++) P(x - 1, y + r, "1"); }
  for (let r = 5; r <= 7; r++) H(x, x + 4, y + r, coat);
  for (const lx of [x, x + 3]) { H(lx, lx + 1, y + 8, "s"); H(lx, lx + 1, y + 9, "s"); H(lx, lx + 1, y + 10, "W"); H(lx, lx + 1, y + 11, "r"); } // two legs hanging, socks and red shoes
  H(x - 1, x + 1, y + 7, "s"); // the hand it sits on
};
const W4 = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const walkers = (o) => W4.map((legs) => ({ ...o, legs }));
const ADULT = {
  walk: walkers({ arm: [[1, 3], [1, 5]] }),
  stand: { arm: [[1, 3], [1, 5]] }, open: { arm: [[1, 3], [1, 5]], open: 1 },
  wave: { arm: [[5, -1], [7, -8]] }, wave2: { arm: [[5, -1], [10, -5]] },
  hold: { front: 1 }, holdLow: { front: 1, drop: 1 }, lift: { front: 1, up: 1 },
  holdWalk: [1, 0, 2, 0].map((step) => ({ front: 1, step })),
  // bent over a narrower tray, the back to the wind, a hand under each end
  shield: { lean: 4, drop: 2, arm: [[2, 4], [5, 4]], far: [[6, 4], [11, 3]], both: 1 },
  low: { arm: [[3, 4], [7, 6]], lean: 3, drop: 2 },
  pat: { arm: [[4, 1], [8, 4]] },
  cut: { arm: [[3, 0], [6, -3]], drop: 2, over: knife },
  cut2: { arm: [[4, 0], [8, -3]], lean: 1, drop: 2, over: knife },
  cut3: { arm: [[5, 0], [10, -3]], lean: 2, drop: 2, over: knife },
  // the hand kiss. The elder: the hand held out at the chest, raised to the
  // lips, then to the forehead; the other hand laid open on the bent head.
  give: { arm: [[3, 2], [7, 2]] }, kissed: { arm: [[4, 1], [9, 0]] }, browed: { arm: [[5, -1], [9, -3]] },
  bless: { arm: [[1, 3], [1, 5]], far: [[8, -1], [13, -4]], both: 1, flat: 1 },
  // the younger one: takes it in the fingers, bends to it, lifts it to the brow, stays bowed
  takeHand: { lean: 2, drop: 1, arm: [[4, 3], [9, 2]], far: [[4, 2], [8, 2]], both: 1 },
  kiss: { lean: 4, drop: 3, arm: [[3, 0], [5, -1]], far: [[4, 0], [7, -1]], both: 1 },
  kiss2: { lean: 4, drop: 4, arm: [[4, -2], [5, -5]], far: [[6, -2], [7, -5]], both: 1 },
  bowed: { lean: 3, drop: 5, arm: [[1, 3], [2, 5]] },
  hood: { arm: [[4, -2], [1, -7]] },
  box: { arm: [[2, 3], [4, 3]], over: giftBox }, boxWalk: walkers({ arm: [[2, 3], [4, 3]], over: giftBox }),
  boxOut: { arm: [[3, 2], [6, 2]], over: giftBox },
  take: { arm: [[3, 2], [7, 2]] },
  plate: { arm: [[2, 4], [3, 4]], over: covered }, plateWalk: walkers({ arm: [[2, 4], [3, 4]], over: covered }),
  plateOut: { arm: [[3, 3], [6, 3]], over: covered },
  tuck: { arm: [[0, 5], [6, 8]], over: tucked }, tuckWalk: walkers({ arm: [[0, 5], [6, 8]], over: tucked }),
  twistOut: { arm: [[3, 4], [7, 5]], lean: 2, over: twist },
  grab: { arm: [[3, 5], [6, 9]], far: [[4, 5], [7, 9]], lean: 3, drop: 3, over: babyAt(CX + 6, 14) },
  up: { arm: [[3, 3], [5, 2]], far: [[4, 3], [6, 2]], over: babyAt(CX + 3, 6), both: 1 },
  cheek: { arm: [[4, 1], [8, 0]], far: [[4, 2], [8, 1]], lean: 1, over: babyAt(CX + 6, 4), both: 1 },
  upWalk: walkers({ arm: [[3, 3], [5, 2]], far: [[4, 3], [6, 2]], over: babyAt(CX + 3, 6), both: 1 }),
  sit: { sit: 1, arm: [[2, 4], [4, 4]] }, sitTake: { sit: 1, arm: [[5, 1], [11, -4]], lean: 2 },
  sitGot: { sit: 1, arm: [[5, 1], [11, -4]], lean: 2, over: piece }, sitPraise: { sit: 1, arm: [[-1, 4], [2, 2]], far: [[3, 1], [5, -2]], open: 1, over: piece },
  sitChest: { sit: 1, arm: [[-2, 3], [1, 2]], open: 1 },
  sitSip: { sit: 1, arm: [[3, 2], [5, -2]], over: (g, h) => { const [, H] = pen(g); H(h[0] + 1, h[0] + 3, h[1] - 1, "W"); H(h[0] + 1, h[0] + 2, h[1], "W"); } },
  pour: { arm: [[2, 1], [3, 0]], over: pot }, pour2: { arm: [[2, 1], [3, 0]], lean: 1, over: pouring },
};
const KID = {
  walk: walkers({ arm: [[0, 2], [1, 3]] }),
  stand: { arm: [[0, 2], [1, 3]] }, open: { arm: [[0, 2], [1, 3]], open: 1 },
  knock: { arm: [[3, 0], [5, -2]] },
  lean: { arm: [[1, 2], [2, 3]], lean: 2 },
  wave: { arm: [[4, -2], [6, -7]], open: 1 }, wave2: { arm: [[4, -1], [8, -4]], open: 1 },
  waveWalk: walkers({ arm: [[4, -2], [6, -7]], open: 1 }),
  reach: { arm: [[4, 0], [7, -2]] }, got: { arm: [[4, 0], [7, -2]], over: piece },
  eat: { arm: [[2, 1], [3, -2]], over: piece }, bite: { arm: [[2, 1], [3, -2]], over: crumb, open: 1 },
  lick: { arm: [[2, 1], [3, -1]], open: 1 }, lick2: { arm: [[3, 1], [5, -2]], open: 1 },
  up: { arm: [[3, 0], [8, -3]], far: [[3, -1], [7, -4]], both: 1 },
  upGot: { arm: [[3, 0], [8, -3]], far: [[3, -1], [7, -4]], both: 1, over: piece },
  pull: { arm: [[2, 1], [4, -1]], far: [[3, 2], [5, -1]], teeth: 1, both: 1 },
  upTeeth: { arm: [[3, 0], [8, -3]], far: [[3, -1], [7, -4]], both: 1, teeth: 1, bare: 1 },
  upTeethGot: { arm: [[3, 0], [8, -3]], far: [[3, -1], [7, -4]], both: 1, teeth: 1, bare: 1, over: piece },
  twist: { arm: [[2, 2], [3, 1]], over: twist }, twistTake: { arm: [[3, 0], [5, -1]] }, twistWalk: walkers({ arm: [[2, 2], [3, 1]], over: twist }),
  twistWave: { arm: [[2, 2], [3, 1]], far: [[0, -3], [-1, -7]], over: twist, open: 1 },
  sit: { sit: 1, arm: [[1, 2], [3, 2]] }, creep: { sit: 1, arm: [[3, 0], [6, -2]], lean: 1 },
  creep2: { sit: 1, arm: [[3, -1], [8, -3]], lean: 2 }, sitGot: { sit: 1, arm: [[3, -1], [8, -3]], lean: 2, over: piece },
  sitEat: { sit: 1, arm: [[2, 1], [3, -2]], open: 1, over: piece },
};
// The pose names of a table, flattened (walk poses are four frames), and the frame numbers.
const flat = (t) => { const list = [], at = {}; for (const [k, v] of Object.entries(t)) { at[k] = list.length; list.push(...(Array.isArray(v) ? v : [v])); } return { list, at }; };
const AP = flat(ADULT), KP = flat(KID), AF = AP.at, KF = KP.at;
const WEARS = ["p", "c", "h", "w"];
const framesOf = (key, wear) => (WHO[key].kid ? KP : AP).list.map((o) => figure(key, o, wear));
const PEOPLE_ART = {};
// Raincoats: a light colour each, so that nobody in the rain is dark from head to foot.
const RAIN = { gran: ["#8f9a3e", "#6c7530", "#c6cf74"], pa: ["#5f9a62", "#46774a", "#98c89a"], son: ["#4c8fd0", "#376ea6", "#94c2ee"], wife: ["#d8663c", "#ac4a26", "#f29c74"], neighbour: ["#3fa69a", "#2c7e74", "#84d4c8"], eldest: ["#3a90d0", "#2a6ca0", "#86c4ee"], middle: ["#d04c80", "#a03660", "#ee8cb0"], small: ["#e88a28", "#b8661a", "#f8c070"], baby: ["#9a66c4", "#75489c", "#c29ae2"] };
for (const key of Object.keys(WHO)) for (const wear of WEARS) {
  const frames = framesOf(key, wear), base = WHO[key].pal;
  const pal = wear === "h" ? { ...base, C: RAIN[key][0], c: RAIN[key][1], 9: RAIN[key][2] } : base;
  PEOPLE_ART[key + "_" + wear] = { frames, pal };
  if (wear === "w" || wear === "h") PEOPLE_ART[key + "_" + wear + "Snow"] = { frames: snowTop(frames, { rel: true, maxRow: 2, thick: 2 }), pal: { ...RM_PAL, n: "#eaf2ff" }, ring: false };
}
// The son in the rain with the hood pushed back: the raincoat stays on.
PEOPLE_ART.son_d = { frames: framesOf("son", "d"), pal: PEOPLE_ART.son_h.pal };
// The arms alone of those who reach or pour across the table.
for (const key of ["gran", "son", "baby"]) PEOPLE_ART[key + "_a"] = { frames: (WHO[key].kid ? KP : AP).list.map((o) => figure(key, { ...o, only: 1 }, "p")), pal: WHO[key].pal };

// ---- art: things
// The round tray, 22 × 11: golden pastry cut in 12 diamonds. Frames 0…12:
// that many taken (bare bright metal in its shape); 13 the last row not yet
// cut; 14 under a white cloth; 15…18 the last row a third and two thirds
// cut, from the left and from the right.
const DIAMONDS = [...[0, 1, 2, 3, 4, 5].map((i) => [4 + 3 * i, 3]), ...[0, 1, 2, 3, 4, 5].map((i) => [3 + 3 * i, 6])];
const TAKE_ORDER = [5, 11, 4, 10, 3, 9, 2, 8, 1, 7, 0, 6];
const TRAY_ROWS = [[5, 16], [2, 19], [1, 20], [0, 21], [0, 21], [0, 21], [0, 21], [1, 20], [2, 19], [5, 16]];
function trayFrame(f) {
  const g = grid(22, 11), [P, H] = pen(g);
  TRAY_ROWS.forEach(([a, b], y) => H(a, b, y, y < 8 ? "z" : "Z"));
  if (f === 14) { // a cloth over it: a low mound, its corners hanging over the rim
    const h = (y, a, b, ch) => H(a, b, y, ch);
    const q = grid(22, 11), [Q, R] = pen(q);
    for (const [y, a, b] of [[0, 8, 13], [1, 5, 16], [2, 3, 18], [3, 2, 19], [4, 1, 20], [5, 1, 20]]) R(a, b, y, "W");
    R(0, 21, 6, "z"); R(1, 20, 7, "Z");
    for (const x of [3, 15]) { R(x, x + 3, 6, "W"); R(x, x + 3, 7, "W"); R(x + 1, x + 2, 8, "W"); Q(x + 1, 9, "H"); }
    for (const [x, y] of [[6, 2], [5, 3], [4, 4], [4, 5], [12, 1], [13, 2], [14, 3], [15, 4], [16, 5]]) Q(x, y, "H");
    for (const x of [5, 9, 13, 17]) Q(x, 5, "J");
    void h;
    return out(q);
  }
  TRAY_ROWS.slice(1, 8).forEach(([a, b], y) => H(a + 1, b - 1, y + 1, "t"));
  DIAMONDS.forEach(([x, y], i) => {
    const gone = f <= 12 && TAKE_ORDER.indexOf(i) < f, col = i % 6;
    const uncut = y === 6 && (f === 13 || (f === 15 && col > 1) || (f === 16 && col > 3) || (f === 17 && col < 4) || (f === 18 && col < 2));
    if (uncut) { H(x - 1, x + 1, y - 1, "B"); H(x - 1, x + 1, y, "B"); H(x - 1, x + 1, y + 1, "B"); return; }
    const ch = gone ? "z" : "B";
    P(x, y - 1, gone ? "Z" : "q"); H(x - 1, x + 1, y, ch); P(x, y + 1, ch);
    if (!gone) P(x, y, "q");
  });
  return out(g);
}
// A thing held out in front in both hands: the picture with a hand closed over
// each end of its rim, the fingers on the metal.
function held(rows, y, hand) {
  const w = rows[0].length, g = grid(w + 4, rows.length), [P, H] = pen(g);
  rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") P(i + 2, j, c); }));
  for (const [a, d] of [[0, 1], [w + 3, -1]]) {
    const run = (y1, n) => H(Math.min(a, a + d * (n - 1)), Math.max(a, a + d * (n - 1)), y1, hand);
    run(y - 1, 3); run(y, 5); run(y + 1, 3); run(y + 2, 4);
    P(a + d * 3, y + 1, "t"); P(a + d * 4, y + 1, "t");
  }
  return out(g);
}
// The narrower tray of the wind: pieces on top, a hand under each end.
function sideFrame(f) {
  const g = grid(17, 8), [P, H] = pen(g), gone = f <= 12 ? Math.ceil(f / 3) : 0;
  [1, 4, 7, 10, 13].forEach((x, i) => { if (f === 14) return; if (i >= 5 - gone) return; P(x + 1, 0, "q"); H(x, x + 2, 1, "B"); P(x + 1, 1, "q"); H(x, x + 2, 2, "B"); P(x + 1, 2, "t"); });
  if (f === 14) { H(4, 12, 0, "W"); H(2, 14, 1, "W"); H(1, 15, 2, "W"); }
  H(0, 16, 3, "z"); H(1, 15, 4, "Z");
  H(1, 3, 5, "s"); H(2, 3, 4, "s"); H(12, 14, 5, "s"); H(12, 13, 4, "s");
  return out(g);
}
// The plate of pale crescents and small rolls; frame n: n taken.
function plateFrame(n) {
  const g = grid(18, 8), [P, H] = pen(g);
  H(2, 15, 4, "z"); H(0, 17, 5, "z"); H(3, 14, 6, "Z");
  [[1, 3], [5, 1], [9, 1], [13, 3], [5, 3], [9, 3]].forEach(([x, y], i) => {
    if (i < n) return;
    if (i % 2) { H(x, x + 3, y, "V"); H(x, x + 3, y + 1, "l"); P(x + 1, y, "t"); }
    else { H(x + 1, x + 2, y, "V"); P(x, y + 1, "V"); P(x + 3, y + 1, "V"); P(x + 1, y + 1, "l"); }
  });
  return out(g);
}
// The stool; frame 1: the knife lying on it.
function stoolFrame(k) {
  const g = grid(14, 11), [P, H, V] = pen(g);
  H(0, 13, 1, "T"); H(0, 13, 2, "F"); V(2, 3, 10, "T"); V(11, 3, 10, "T"); H(3, 10, 7, "F");
  if (k) { H(6, 9, 0, "z"); H(10, 12, 0, "F"); P(5, 0, "Z"); }
  return out(g);
}
// The house front with a porch roof over the door, 38 × 23 at three px: the
// shared door (houseFront). Frames: 0 shut, 1 open; 2, 3 the same with snow.
const DOOR_A = { ...RM_PAL, ...DOOR_PAL.portaVerde, X: "#b4553c", x: "#8a3c2a", h: "#eee6d4", t: "#9a968e", v: "#9fc4d8", k: "#2e2620" };
const DOOR_B = { ...RM_PAL, ...DOOR_PAL.portaAzul, X: "#9a6a44", x: "#76492c", h: "#f0ead8", t: "#9a968e", v: "#9fc4d8", k: "#2e2620" };
function doorFrame(f) {
  const open = f % 2, snow = f > 1, base = houseFront(open ? 1 : 0).map((r) => [...r]);
  if (open) for (let y = 5; y <= 18; y++) for (let x = 6; x <= 13; x++) base[y][x] = x <= 7 ? "D" : "k";
  const g = grid(38, 23), [P, H] = pen(g);
  base.forEach((r, y) => r.forEach((c, x) => { if (c !== ".") P(x + 9, y + 2, c); }));
  H(6, 31, 1, "X"); H(2, 35, 2, "X"); for (let x = 0; x < 38; x++) P(x, 3, x % 2 ? "x" : "X");
  P(2, 4, "F"); P(35, 4, "F"); P(3, 5, "F"); P(34, 5, "F"); P(4, 6, "F"); P(33, 6, "F");
  if (snow) { H(7, 30, 0, "n"); H(3, 34, 1, "n"); H(1, 5, 2, "n"); H(32, 36, 2, "n"); H(14, 23, 21, "n"); }
  return out(g);
}
// The window at night, 40 × 30: 0 the tray on the table; 1 the old woman
// with the cloth held over it; 2 the cloth laid, a hand on it; 3 the hand
// drawn across; 4 the cloth laid, nobody.
function windowFrame(f) {
  const g = grid(40, 30), [P, H, V] = pen(g);
  H(3, 36, 0, "T"); H(1, 38, 1, "T"); for (let x = 0; x < 40; x++) P(x, 2, x % 2 ? "F" : "T");
  for (let y = 3; y < 30; y++) H(2, 37, y, "H");
  H(5, 34, 5, "F"); H(5, 34, 27, "F"); V(5, 5, 27, "F"); V(34, 5, 27, "F"); H(4, 35, 28, "T");
  for (let y = 6; y <= 26; y++) H(6, 33, y, "a");
  for (let y = 6; y <= 25; y++) H(7, 32, y, "2");
  V(7, 6, 25, "W"); V(8, 6, 20, "W"); V(32, 6, 25, "W"); V(31, 6, 20, "W");
  if (f >= 1 && f <= 3) {
    const x = 9, y = 7, hx = f === 3 ? 6 : 0;
    H(x + 2, x + 6, y, "Q"); H(x + 1, x + 7, y + 1, "Q"); V(x + 1, y + 2, y + 6, "Q"); V(x + 2, y + 2, y + 6, "Q");
    for (let r = 2; r <= 6; r++) H(x + 3, x + (r === 6 ? 6 : 7), y + r, "s");
    P(x + 5, y + 3, "k"); P(x + 7, y + 3, "k"); H(x + 5, x + 6, y + 5, "m");
    for (let r = 7; r <= 18; r++) H(x, x + 8, y + r, "R");
    H(x + 4, x + 5, y + 7, "s"); P(x + 2, y + 7, "Q"); P(x + 2, y + 8, "Q"); P(x + 3, y + 9, "Q"); P(x + 2, y + 10, "Q");
    if (f === 1) { line(g, x + 7, y + 8, x + 10, y + 7, "R"); for (let r = 7; r <= 9; r++) H(x + 11, x + 21, y + r, "W"); H(x + 11, x + 21, y + 10, "H"); H(x + 11, x + 12, y + 7, "s"); H(x + 11, x + 12, y + 8, "s"); }
    else { line(g, x + 7, y + 8, x + 10 + hx, y + 12, "R"); H(x + 10 + hx, x + 11 + hx, y + 12, "s"); H(x + 10 + hx, x + 11 + hx, y + 13, "s"); }
  }
  // the table and the tray
  H(10, 31, 22, "T"); H(10, 31, 23, "F"); V(12, 24, 26, "F"); V(29, 24, 26, "F");
  H(15, 27, 21, "Z"); H(14, 28, 20, "z");
  if (f <= 1) { H(16, 26, 19, "B"); H(18, 24, 18, "B"); for (let x = 17; x < 26; x += 2) { P(x, 19, "t"); P(x + 1, 18, "q"); } }
  else {
    H(17, 25, 17, "W"); H(15, 27, 18, "W"); H(14, 28, 19, "W"); H(13, 29, 20, "W"); H(14, 28, 21, "H");
    if (f === 2) { H(19, 20, 17, "s"); H(19, 20, 18, "s"); line(g, 18, 17, 16, 17, "R"); }
    if (f === 3) { H(24, 25, 17, "s"); H(24, 25, 18, "s"); line(g, 23, 17, 17, 16, "R"); }
  }
  return out(g);
}
const WIN_PAL = { ...RM_PAL, 2: "#ffd98a", R: "#8a4050", Q: "#6f9ab0" };
// The room's window, 16 × 20: sky × weather (frames: day, dusk, night, each
// clear, rain, snow, fog), then the same again with the curtain moved.
function paneFrame(f) {
  const g = grid(16, 20), [P, H, V] = pen(g), moved = f >= 12, sky = Math.floor((f % 12) / 4), wx = f % 4;
  for (let y = 0; y < 20; y++) H(0, 15, y, "F");
  for (let y = 1; y < 19; y++) H(1, 14, y, wx === 3 ? "4" : ["1", "3", "5"][sky]);
  if (wx === 0 && sky === 2) for (const [x, y] of [[4, 4], [11, 7], [6, 12]]) P(x, y, "n");
  if (wx === 0 && sky === 0) { H(10, 12, 3, "y"); H(10, 12, 4, "y"); }
  if (wx === 1) for (let i = 0; i < 14; i++) { const x = 2 + ((i * 5) % 12), y = 2 + ((i * 7) % 14); P(x, y, "g"); P(x, y + 1, "v"); }
  if (wx === 2) for (let i = 0; i < 16; i++) P(2 + ((i * 7) % 12), 2 + ((i * 5) % 16), "n");
  V(7, 1, 18, "T"); H(1, 14, 9, "T");
  for (let y = 1; y < 18; y++) { const s = moved ? Math.round((y * y) / 45) : 0; H(1 + s, 3 + s - (y > 9 ? 1 : 0), y, "W"); P(2 + s, y, "H"); }
  return out(g);
}
const PANE_PAL = { ...RM_PAL, 1: "#9fd0f4", 3: "#e89a6a", 4: "#c3c8ce", 5: "#26345c" };
// The table with a white cloth, 40 × 12 (its foot on the floor).
function tableFrame() {
  const g = grid(74, 12), [, H, V] = pen(g);
  H(0, 73, 0, "n"); H(0, 73, 1, "W"); H(0, 73, 2, "W"); for (let x = 0; x < 74; x += 4) H(x, x + 1, 3, "H");
  V(5, 3, 11, "F"); V(6, 3, 11, "T"); V(67, 3, 11, "T"); V(68, 3, 11, "F");
  return out(g);
}
// Three small cups, and the pot with its long handle as it stands on the table.
function cupsFrame() {
  const g = grid(10, 7), [, H] = pen(g);
  for (const x of [1, 4, 7]) { H(x, x + 1, 4, "a"); H(x, x + 1, 5, "W"); H(x, x + 1, 6, "H"); }
  return out(g);
}
function potFrame() {
  const g = grid(11, 7), [P, H] = pen(g);
  H(6, 8, 2, "F"); H(2, 6, 1, "5"); for (let y = 2; y <= 5; y++) H(2, 6, y, "4"); H(3, 5, 6, "5"); P(4, 3, "q"); P(1, 1, "5");
  return out(g);
}
const giftFrame = () => { const g = grid(8, 5), [P, H, V] = pen(g); for (let y = 1; y < 5; y++) H(0, 7, y, "J"); H(0, 7, 2, "j"); V(3, 1, 4, "j"); P(2, 0, "j"); P(4, 0, "j"); return out(g); };
// The room's open door in the heat.
const openDoor = (sky) => { const g = grid(12, 26), [, H, V] = pen(g); for (let y = 0; y < 26; y++) H(0, 11, y, sky); V(0, 0, 25, "F"); V(11, 0, 25, "F"); H(0, 11, 0, "F"); for (let y = 1; y < 26; y++) H(1, 3, y, "T"); H(1, 11, 24, "e"); H(1, 11, 25, "e"); return out(g); };
const marksFrame = () => ["n....", ".n...", ".....", "..nnn", ".....", ".n...", "n...."];
const bitFrame = () => ["qq.", "BBt"];
// A breath in the cold, a wisp of steam: white with a blue-grey edge.
const cloudFrame = () => [".ggg.", "gnnng", ".ggg."];

const THINGS_ART = {
  tray: { frames: Array.from({ length: 19 }, (_, f) => trayFrame(f)), pal: RM_PAL },
  held: { frames: Array.from({ length: 15 }, (_, f) => held(trayFrame(f), 5, "s")), pal: RM_PAL },
  heldMitt: { frames: Array.from({ length: 15 }, (_, f) => held(trayFrame(f), 5, "M")), pal: { ...RM_PAL, M: "#c8503c" } },
  heldPlate: { frames: [0, 1, 2, 3, 4, 5, 6].map((n) => held(plateFrame(n), 4, "s")), pal: RM_PAL },
  heldPlateMitt: { frames: [0, 1, 2, 3, 4, 5, 6].map((n) => held(plateFrame(n), 4, "M")), pal: { ...RM_PAL, M: "#c8503c" } },
  side: { frames: Array.from({ length: 15 }, (_, f) => sideFrame(f)), pal: RM_PAL },
  plate: { frames: [0, 1, 2, 3, 4, 5, 6].map(plateFrame), pal: RM_PAL },
  stool: { frames: [0, 1].map(stoolFrame), pal: RM_PAL },
  doorA: { frames: [0, 1, 2, 3].map(doorFrame), pal: DOOR_A, scale: 3 },
  doorB: { frames: [0, 1, 2, 3].map(doorFrame), pal: DOOR_B, scale: 3 },
  window: { frames: [0, 1, 2, 3, 4].map(windowFrame), pal: WIN_PAL },
  pane: { frames: Array.from({ length: 24 }, (_, f) => paneFrame(f)), pal: PANE_PAL },
  table: { frames: [tableFrame()], pal: RM_PAL },
  cups: { frames: [cupsFrame()], pal: RM_PAL },
  potDown: { frames: [potFrame()], pal: RM_PAL },
  gift: { frames: [giftFrame()], pal: RM_PAL },
  openDoor: { frames: ["1", "3", "5"].map(openDoor), pal: { ...PANE_PAL, e: "#5f8a4a" }, ring: false },
  marks: { frames: [marksFrame()], pal: RM_PAL },
  bit: { frames: [bitFrame()], pal: RM_PAL },
  cloud: { frames: [cloudFrame()], pal: { ...RM_PAL, g: "#8fa6c0" }, ring: false },
};
const ART = { ...PEOPLE_ART, ...THINGS_ART };
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const TABLE = [
  ["window", "tray", "round", ["round", "kiss"], "visit", "window"],
  ["window", "tray", "kiss", ["visit", "call"], "visit", "window"],
  ["window", "tray", "call", ["visit", "kiss"], "farewell", "window"],
];
const dayOf = (ctx) => Math.min(2, Math.max(0, ctx.dayIndex | 0));
// The scenes of this part of the day, in their order (the first opens; two take turns).
const sceneOf = (ctx) => [].concat(TABLE[dayOf(ctx)][cell(ctx)]);
const PIECES = 12;
// What the sky and the warmth put on people.
function wearOf(ctx) {
  const f = ctx.family, hot = ctx.temperature >= 25;
  if (f === "rain" || f === "storm" || f === "exceptional") return "h";
  if (!hot && (f === "snow" || ctx.band === "freezing")) return "w";
  return !hot && ctx.band === "cold" ? "c" : "p";
}
// One sequence's plan from the context and the date's record st.
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), turn = (st.turn || {})[cell(ctx)] || 0, scene = list[turn % list.length], day = dayOf(ctx);
  const at = cell(ctx), f = ctx.family;
  return {
    scene, day, turn, wear: wearOf(ctx),
    gaps: Math.min(3 * (st.helpings || 0), PIECES / 2),
    door: (st.rounds || 0) % 2 ? "B" : "A",
    box: scene === "kiss" && day === 0 && !st.boxGiven,
    boxOnTable: day > 0 || at >= 4 || at === 0,
    wind: ctx.condition === "windy" || ctx.condition === "windy-variant",
    rain: f === "rain" || f === "storm" || f === "exceptional", storm: f === "storm" || f === "exceptional",
    snow: f === "snow", hot: ctx.temperature >= 25, teeth: wearOf(ctx) === "w",
    walk: at === 4 || (day > 0 && at >= 2 && at <= 3) ? "family" : day === 0 && (at === 2 || at === 3) ? "round" : "tray",
  };
}
// The widths a card needs for a scene; under 200 px the round has two children.
const NEED = { window: 100, tray: 160, round: 160, kiss: 160, visit: 240, call: 160, farewell: 160 };

// ---- playing
const RM_GRAN = { name: "grandmother" }, RM_PA = { name: "grandfather" }, RM_SON = { name: "son" }, RM_WIFE = { name: "wife" }, RM_CHILD = { name: "child" }, RM_NEIGHBOUR = { name: "neighbour" };
// data-sf-actor
const NAMED = { gran: RM_GRAN, pa: RM_PA, son: RM_SON, wife: RM_WIFE, neighbour: RM_NEIGHBOUR, eldest: RM_CHILD, middle: RM_CHILD, small: RM_CHILD, baby: RM_CHILD };
const sheetOf = (S, who, wear) => S[who + "_" + wear];
function person(X, who, speed) {
  const { C, S, run, ctx, P, look } = X, kid = !!WHO[who].kid, sp = sheetOf(S, who, P.wear);
  const dress = (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, strips: { snow: S[who + "_" + P.wear + "Snow"] }, glow: kid ? 46 : 64, sweat: false });
    // breath beside the mouth, drifting away from the face
    let next = 0;
    if (look.breath) follow(run, el, (pos) => {
      const now = performance.now();
      if (now < next || !shown(el)) return;
      next = now + 1300 + Math.random() * 600;
      rise(run, run.stage, S.cloud, pos.x + pos.d * 13, pos.top + 22, { dx: pos.d * 7, up: 5, ms: 900, hold: 0.6 });
    }, 150);
    if (P.hot && !P.rain && !P.snow) follow(run, el, breather(run, [3, kid ? 8 : 12], { every: 1500, fx: sweat }), 150);
  };
  const k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(sp, NAMED[who].name, { speed: (speed || (kid ? 62 : 56)) * k, cycle: (kid ? 420 : 500) / k, dress });
  a.who = who;
  return a;
}
const F = (a) => (WHO[a.who].kid ? KF : AF);
const pose = (X, a, name, d) => X.C.pose(a, F(a)[name], d);
// Walk to x on the leg, with the walk (or a carrying) cycle.
async function go(X, a, x, carry) {
  a.carry = carry ? [F(a)[carry], F(a)[carry] + 1, F(a)[carry] + 2, F(a)[carry] + 3] : null;
  const c = a.carry;
  a.carry = null;
  if (!c) return $(X.C.walk(a, X.L, x));
  // a carried thing stays in the hands all the way: the walk cycle is the carrying one
  const sp = a.sp, from = c[0];
  if (Math.abs(x - a.x) < 1) return true;
  const d = Math.sign(x - a.x), ms = (Math.abs(x - a.x) / a.speed) * 1000;
  X.C.cycle(a, from, 4, a.cycle, d);
  const x0 = a.x;
  a.x = x; a.d = d;
  void sp;
  return $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms, "linear"));
}
// A small step to x, the pose and the facing kept.
const shuffle = (X, a, x) => { const x0 = a.x; a.x = x; return $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], 300)); };
const at = (X, a, x, f, d, ms = 700) => routeStepIn(X, a, x, d, ms, X.L.y, F(a)[f]);
const fadeAway = (X, a, ms = 600) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms));
// In at the card's end, standing, then on to x.
async function arrive(X, a, x, d, carry) {
  await at(X, a, X.end(-d), carry ? carry : "stand", d, 500);
  return go(X, a, x, carry);
}
const depart = async (X, a, d, carry) => { await go(X, a, X.end(d), carry); return fadeAway(X, a, 500); };
const later = (X, ms, f) => X.C.wait(ms).then((ok) => (ok ? safe(f) : false));
const all = (...p) => $(Promise.all(p).then((r) => r.every((x) => x !== false)));
const say = (X, a) => { const q = onActor(a, [a.w / 2 + 14, WHO[a.who].kid ? 14 : 16]); rise(X.run, X.run.stage, X.S.marks, q.x, q.y + 8, { dx: a.d * 4, up: 6, ms: 1500, hold: 0.8 }); };

// ---- the door on a card
// The decoration's box is 130 px wide, the door in its middle; the stool
// stands dir px to one side, with the tray (f: -1 none) and the knife.
const BOXW = 140, BOXH = 70;
function setDoor(X, card, atFrac, which, extra = {}) {
  const { run, S, P } = X, sp = which === "A" ? S.doorA : S.doorB;
  const D = run.decorate({
    id: which === "A" ? "ramazan-door" : "ramazan-neighbour", zone: "centre-top", at: atFrac, w: BOXW, h: BOXH, inset: 2, sink: 2, slide: false,
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { open: 0, stool: 0, tray: -1, kind: "tray", knife: 0, ...extra },
    draw: (box) => {
      const d = box.data, sx = BOXW / 2 + (d.stool || 1) * 34 - 14;
      box.el.innerHTML = frameHtml(sp, d.open + (P.snow ? 2 : 0), (BOXW - sp.w) / 2, BOXH - sp.h)
        + (d.stool ? frameHtml(S.stool, d.knife, sx, BOXH - S.stool.h) : "")
        + (d.stool && d.tray >= 0 ? frameHtml(S[d.kind], d.tray, sx + 14 - S[d.kind].w / 2, BOXH - S.stool.h - S[d.kind].h + 12) : "");
    },
  });
  return D;
}
const open = (X, D, v) => fadeFrame(X.run, D, v, 350, "open");
// What a figure holds out in front, in both hands. The tray and the plate are
// held before a figure seen from the front; in the wind a narrower tray is held
// low by one bent over it.
function holdTray(X, a, kind, f) {
  const side = X.P.wind && kind === "tray" && X.shield;
  const name = side ? "side" : kind === "plate" ? (X.P.wear === "w" ? "heldPlateMitt" : "heldPlate") : X.P.wear === "w" ? "heldMitt" : "held", sp = X.S[name];
  const el = side ? wearFrame(a.el, sp, a.w / 2 + 10, a.h - 27, "prop", f) : wearFrame(a.el, sp, a.w / 2 - sp.w / 2 - 1, a.h - (kind === "plate" ? 25 : 26), "prop", f);
  el.rm = name;
  return el;
}
const traySet = (X, el, f) => setFrame(el, X.S[el.rm], f);
const raise = (el, dy) => { el.style.top = parseFloat(el.style.top) + dy + "px"; };
// ---- the round at a door
// Where the children stand, in px from the door (d: toward the far side): the
// eldest takes first, the next steps up to the same place; the smallest waits
// at the tray's other edge. In the wind all three are on the side she faces.
const SPOTS = [36, 66], SMALL = -34, LEE = [-60, -86, -112];
async function roundAt(X, host, tray, kind, kids) {
  const { C, P, d, G, run, D } = X, [E, M, S] = [kids.eldest, kids.middle, kids.small];
  const list = [E, M, S].filter(Boolean);
  const face = (a) => (a.x > G ? -1 : 1);
  const hold = X.shield ? "shield" : "hold";
  let taken = kind === "tray" ? P.gaps : 0;
  const takeOne = () => { traySet(X, tray.el, ++taken); };
  // one after another from the front place, the eldest first
  const queue = X.shield ? list.slice() : list.filter((a) => a !== S);
  const spot = (i) => G + d * (X.shield ? LEE[i] : SPOTS[i]);
  const step = async () => { queue.push(queue.shift()); await all(...queue.map((a, i) => go(X, a, spot(i)))); for (const a of queue) pose(X, a, "bite", face(a)); };
  const takes = async (a) => {
    a.el.style.zIndex = "2";
    pose(X, a, "reach", face(a)); await $(C.wait(700));
    takeOne(); pose(X, a, "got", face(a)); await $(C.wait(800));
    pose(X, a, "eat", face(a));
  };
  pose(X, host, hold, -d);
  if (E) await takes(E);
  if (M) { await step(); await takes(M); }
  if (X.shield) await step();
  // the smallest, with both hands (a mitten pulled off with the teeth in the cold): the tray held low for it
  if (!X.shield) { pose(X, host, "holdLow", -d); raise(tray.el, 2); }
  if (P.teeth) { pose(X, S, "pull", face(S)); await $(C.wait(1200)); }
  S.el.style.zIndex = "2";
  pose(X, S, P.teeth ? "upTeeth" : "up", face(S)); await $(C.wait(1500));
  takeOne(); pose(X, S, P.teeth ? "upTeethGot" : "upGot", face(S)); await $(C.wait(1400));
  pose(X, S, "eat", face(S));
  for (const a of list) pose(X, a, "bite", face(a));
  await $(C.wait(700));
  // the tray to the stool, a pat on the smallest's head; in the wind she keeps it sheltered
  if (D && !X.shield) {
    const others = list.filter((a) => a !== S);
    await all(...others.map((a) => go(X, a, G + d * (a === queue[0] ? 60 : 75))));
    for (const a of others) pose(X, a, "bite", face(a));
    pose(X, host, "low", d);
    await $(C.wait(500));
    D.data.stool = d; D.data.tray = taken; D.data.kind = kind; DECOR.redraw(D);
    tray.el.remove();
    await $(C.wait(400));
    host.el.style.zIndex = "3";
    await go(X, host, G - d * 20);
    pose(X, host, "pat", -d);
  }
  for (const a of list) pose(X, a, a === S ? "lick" : "bite", face(a));
  for (let i = 0; i < 4; i++) {
    pose(X, S, i % 2 ? "lick" : "lick2", face(S));
    bob(run, host, [0, 2, 0], 500);
    await $(C.wait(600));
  }
  if (!X.shield) {
    if (D) { await go(X, host, G); host.el.style.zIndex = ""; }
    pose(X, host, "stand", -d);
  }
  await $(C.hold([...list.map((a) => [a, [F(a).wave, F(a).wave2], face(a)])], 1500, 320));
}

// The hand kiss, slowly: the hand held out, taken in the fingers, to the lips,
// to the forehead, then the elder's open hand on the bent head. The elder is
// drawn in front, so that the hand lies over the face it touches.
async function handKiss(X, elder, son) {
  const { C, d } = X;
  elder.el.style.zIndex = "2";
  pose(X, elder, "give", -d); await $(C.wait(700));
  pose(X, son, "takeHand", d); await $(C.wait(900));
  pose(X, elder, "kissed", -d); pose(X, son, "kiss", d); await $(C.wait(1800));
  pose(X, elder, "browed", -d); pose(X, son, "kiss2", d); await $(C.wait(1600));
  pose(X, son, "bowed", d); pose(X, elder, "bless", -d); await $(C.wait(1800));
  pose(X, son, "stand", d); pose(X, elder, "stand", -d); await $(C.wait(400));
  elder.el.style.zIndex = "";
}

const SCENES = {
  async round(X) {
    const { C, S, P, d, G, D, narrow } = X, A = P.door === "A";
    const kids = { eldest: person(X, "eldest"), middle: narrow ? null : person(X, "middle"), small: person(X, "small") };
    const { eldest: E, middle: M, small: T } = kids;
    const lee = (X.shield = P.wind);
    await all(arrive(X, E, G + d * (lee ? LEE[0] : SPOTS[0]), d), later(X, 700, () => arrive(X, M || T, G + d * (lee ? LEE[1] : M ? SPOTS[1] : SMALL), d)), M && later(X, 1400, () => arrive(X, T, G + d * (lee ? LEE[2] : SMALL), d)));
    const face = (a) => (a.x > G ? -1 : 1);
    for (const a of [E, M, T]) a && pose(X, a, "stand", face(a));
    // the knock, by whoever stands nearest the door
    const K = lee ? E : T;
    if (lee) await go(X, E, G - d * 30);
    for (let i = 0; i < 2; i++) { pose(X, K, "knock", face(K)); await $(C.wait(300)); pose(X, K, "stand", face(K)); await $(C.wait(220)); }
    await open(X, D, 1);
    const host = (X.host = person(X, A ? "gran" : "neighbour"));
    await at(X, host, G, "stand", -d);
    const list = [E, M, T].filter(Boolean);
    if (lee) await go(X, E, G + d * LEE[0]);
    for (const a of list) pose(X, a, "open", face(a));
    for (const a of list) say(X, a);
    await $(C.wait(1500));
    // she goes in for the tray and comes back with it in both hands
    await fadeAway(X, host, 500);
    await $(C.wait(600));
    const kind = A ? "tray" : "plate";
    // in the wind she turns her back to it at once and stays bent over the tray
    const hold = lee ? "shield" : "hold";
    pose(X, host, hold, -d);
    const tray = { el: holdTray(X, host, kind, A ? P.gaps : 0) };
    await at(X, host, G, hold, -d);
    if (lee) await $(C.wait(1200));
    if (P.rain) for (const a of list) pose(X, a, "lean", face(a));
    await roundAt(X, host, tray, kind, kids);
    await fadeAway(X, host);
    await open(X, D, 0);
    await all(depart(X, E, d), later(X, 500, () => depart(X, T, d)), M && later(X, 1100, () => depart(X, M, d)));
  },

  async tray(X) {
    const { C, P, d, G, D, run } = X;
    D.data.stool = d; D.data.tray = 13; DECOR.redraw(D);
    await open(X, D, 1);
    const host = (X.host = person(X, "gran"));
    await at(X, host, G, "stand", d);
    // the last row, cut a piece or two at a stroke, the knife moving along it
    const marks = d > 0 ? [15, 16, 0] : [17, 18, 0];
    for (const [i, name] of ["cut", "cut2", "cut3"].entries()) {
      pose(X, host, name, d);
      if (i) await shuffle(X, host, G + d * 7 * i);
      for (let k = 0; k < 2; k++) { pose(X, host, name, d); await $(C.wait(380)); bob(run, host, [0, 2, 0], 300); await $(C.wait(340)); }
      await fadeFrame(run, D, marks[i], 250, "tray");
    }
    pose(X, host, "low", d); D.data.knife = 1; DECOR.redraw(D);
    await $(C.wait(900));
    await shuffle(X, host, G);
    pose(X, host, "hold", d);
    const worn = holdTray(X, host, "tray", 0);
    D.data.tray = -1; DECOR.redraw(D);
    await $(C.wait(900));
    pose(X, host, "lift", d); raise(worn, -4);
    await $(C.wait(1800));
    pose(X, host, "hold", d); raise(worn, 4);
    await $(C.wait(700));
    await fadeAway(X, host, 900);
    await open(X, D, 0);
    await $(C.wait(1500));
  },

  async kiss(X) {
    const { C, S, P, d, G, D, st } = X;
    await open(X, D, 1);
    const gran = (X.host = person(X, "gran")), pa = person(X, "pa");
    await all(at(X, gran, G, "stand", -d), at(X, pa, G + d * 24, "stand", -d));
    const son = person(X, "son"), baby = person(X, "baby", 56), wife = person(X, "wife");
    if (P.box) pose(X, wife, "box", d);
    await all(arrive(X, son, G - d * 32, d), later(X, 500, () => arrive(X, baby, G - d * 51, d)), later(X, 1000, () => arrive(X, wife, G - d * 70, d, P.box ? "boxWalk" : null)));
    if (P.box) pose(X, wife, "box", d);
    // the hood back before he bows
    if (P.wear === "h") { pose(X, son, "hood", d); await $(C.wait(450)); C.swap(son, S.son_d); await $(C.wait(450)); pose(X, son, "stand", d); await $(C.wait(300)); }
    const kissHand = (elder) => handKiss(X, elder, son);
    await kissHand(gran);
    await fadeAway(X, gran);
    await go(X, pa, G);
    pose(X, pa, "stand", -d);
    await kissHand(pa);
    if (P.box) {
      // the box: from her hands, through his, into the old man's
      pose(X, son, "take", -d); await $(C.wait(500));
      pose(X, wife, "boxOut", d); await $(C.wait(600));
      pose(X, son, "boxOut", -d); pose(X, wife, "take", d); await $(C.wait(700));
      pose(X, wife, "stand", d);
      pose(X, pa, "take", -d); pose(X, son, "boxOut", d); await $(C.wait(800));
      pose(X, pa, "box", -d); pose(X, son, "stand", d); await $(C.wait(500));
      st.boxGiven = true;
    }
    await go(X, pa, G + d * 24, P.box ? "boxWalk" : null);
    pose(X, pa, P.box ? "box" : "stand", -d);
    await at(X, gran, G, "stand", -d);
    // the small child, lifted to her cheek
    pose(X, son, "grab", -d); await fadeAway(X, baby, 250); await $(C.wait(500));
    pose(X, son, "up", -d); await $(C.wait(500));
    pose(X, son, "up", d); await $(C.wait(500));
    pose(X, son, "cheek", d); await $(C.wait(2200));
    // all go in
    await fadeAway(X, gran);
    await go(X, pa, G, P.box ? "boxWalk" : null); await fadeAway(X, pa);
    pose(X, son, "up", d);
    await $(C.wait(300));
    await go(X, son, G, "upWalk"); await fadeAway(X, son);
    await go(X, wife, G); await fadeAway(X, wife);
    await open(X, D, 0);
  },

  async farewell(X) {
    const { C, P, d, G, D } = X;
    await open(X, D, 1);
    const gran = (X.host = person(X, "gran")), pa = person(X, "pa");
    await all(at(X, gran, G, "stand", -d), at(X, pa, G + d * 24, "stand", -d));
    const son = person(X, "son");
    await at(X, son, G - d * 32, "stand", d);
    await handKiss(X, gran, son);
    await go(X, son, G - d * 76);
    pose(X, son, "stand", d);
    const baby = person(X, "baby", 56);
    await at(X, baby, G - d * 24, "twistTake", d);
    pose(X, gran, "twistOut", -d); await $(C.wait(1400));
    pose(X, baby, "twist", d); pose(X, gran, "stand", -d); await $(C.wait(600));
    await go(X, baby, G - d * 56, "twistWalk");
    pose(X, baby, "twist", d);
    const wife = person(X, "wife");
    await at(X, wife, G - d * 30, "stand", -d);
    const off = [son, baby, wife];
    await all(go(X, son, G - d * 96), go(X, baby, G - d * 72, "twistWalk"), go(X, wife, G - d * 46));
    // they turn to wave
    pose(X, gran, "wave", -d); pose(X, pa, "wave", -d);
    await $(C.hold([[son, [AF.wave, AF.wave2], d], [wife, [AF.wave, AF.wave2], d], [baby, KF.twistWave, d], [gran, [AF.wave, AF.wave2], -d]], 2600, 350));
    await all(...off.map((a, i) => later(X, i * 200, () => depart(X, a, -d, a === baby ? "twistWalk" : null))));
    await fadeAway(X, gran); await fadeAway(X, pa);
    await open(X, D, 0);
  },

  async call(X) {
    const { C, P, d, G, D } = X;
    const pa = person(X, "pa", 50), gran = (X.host = person(X, "gran", 50));
    const hold = P.storm ? "tuck" : "plate";
    await all(arrive(X, pa, G - d * 32, d, hold + "Walk"), later(X, 700, () => arrive(X, gran, G - d * 58, d)));
    pose(X, pa, hold, d);
    await $(C.wait(500));
    await open(X, D, 1);
    const n = person(X, "neighbour");
    await at(X, n, G, "stand", -d);
    pose(X, n, "open", -d); pose(X, gran, "open", d); say(X, n); say(X, gran);
    await $(C.wait(1600));
    pose(X, n, "stand", -d); pose(X, gran, "stand", d);
    // she takes the covered plate: both hands on it, then his let go
    pose(X, pa, "plateOut", d); await $(C.wait(600));
    pose(X, n, "take", -d); await $(C.wait(700));
    pose(X, n, "plate", -d); pose(X, pa, "stand", d); await $(C.wait(1400));
    bob(X.run, gran, [0, 3, 0], 600); bob(X.run, pa, [0, 3, 0], 600);
    await $(C.wait(800));
    await fadeAway(X, n);
    await go(X, pa, G); await fadeAway(X, pa);
    await go(X, gran, G); await fadeAway(X, gran);
    await open(X, D, 0);
  },
};

// ---- the window at night
async function windowScene(X, card) {
  const { run, S } = X;
  const D = run.decorate({
    id: "ramazan-window", zone: "centre-top", at: 0.62, w: S.window.w, h: S.window.h, inset: 4, sink: 2,
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { f: 0 },
    draw: (box) => { box.el.innerHTML = steadyGlowHtml(96, S.window.w / 2, S.window.h / 2, { opacity: 0.6 }) + frameHtml(S.window, box.data.f); },
  });
  X.decor.push(D);
  const step = async (f, wait, ms = 700) => { await fadeFrame(run, D, f, ms); return run.sleep(wait); };
  if (!(await run.sleep(1500)) || !(await step(1, 1700)) || !(await step(2, 900, 500)) || !(await step(3, 700, 350)) || !(await step(2, 700, 350)) || !(await step(3, 900, 350))) return;
  await step(4, 3500);
}

// ---- indoors: the family at the table
const ROOM = { w: 236, h: 64 };
async function visitScene(X, card) {
  const { run, S, P, ctx, st } = X;
  const sky = cell(ctx) === 4 ? 1 : cell(ctx) === 0 || cell(ctx) === 5 ? 2 : 0;
  const wx = P.rain ? 1 : P.snow ? 2 : ctx.family === "fog" ? 3 : 0, pane = sky * 4 + wx;
  const D = run.decorate({
    id: "ramazan-room", zone: "centre-top", at: 0.5, w: ROOM.w, h: ROOM.h, inset: 2, sink: 2, slide: false,
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { gran: AF.stand, gx: 0, pa: AF.sit, son: AF.sit, wife: AF.sit, baby: KF.sit, tray: P.gaps, pot: 0, curtain: 0 },
    draw: (box) => {
      const d = box.data, H = ROOM.h;
      const fig = (who, f, x, flip, up = 0, cls = "rm-" + who, sheet = "_p") => { const sp = S[who + sheet]; return frameHtml(sp, f, x - sp.w / 2, H - sp.h - up, { flip, cls }); };
      const tableTop = H - S.table.h;
      // whoever reaches or pours: that arm again, over the table
      const arms = (d.son === AF.sitTake || d.son === AF.sitGot || d.son === AF.sitPraise ? fig("son", d.son, 76, false, 0, "rm-arm", "_a") : "")
        + (d.baby === KF.creep || d.baby === KF.creep2 || d.baby === KF.sitGot || d.baby === KF.sitEat ? fig("baby", d.baby, 152, true, 14, "rm-arm", "_a") : "")
        + (d.pot ? fig("gran", d.gran, 220 + d.gx, true, 0, "rm-arm", "_a") : "");
      box.el.innerHTML = `<div style="position:absolute;left:0;top:0;width:${ROOM.w}px;height:${H}px;background:rgba(217,185,138,.4)"></div><div style="position:absolute;left:0;top:${H - 4}px;width:${ROOM.w}px;height:4px;background:rgba(138,90,52,.45)"></div>`
        + (P.hot ? frameHtml(S.openDoor, sky, ROOM.w - 26, H - S.openDoor.h) : "")
        + frameHtml(S.pane, pane + (d.curtain ? 12 : 0), 2, 4)
        + (ctx.phase === "dusk" || ctx.phase === "night" ? steadyGlowHtml(70, 118, 14, { opacity: 0.45 }) : "")
        + fig("pa", d.pa, 46, false) + fig("son", d.son, 76, false)
        + `<div style="position:absolute;left:142px;top:${H - 14}px;width:20px;height:14px;background:#8a5a34"></div>`
        + fig("baby", d.baby, 152, true, 14) + fig("wife", d.wife, 174, true) + fig("gran", d.gran, 220 + d.gx, true)
        + frameHtml(S.table, 0, 56, tableTop)
        + frameHtml(S.tray, d.tray, 112 - S.tray.w / 2, tableTop - S.tray.h + 8)
        + frameHtml(S.cups, 0, 174, tableTop - S.cups.h + 6)
        + (d.pot ? "" : frameHtml(S.potDown, 0, 190, tableTop - S.potDown.h + 6))
        + (P.boxOnTable ? frameHtml(S.gift, 0, 58, tableTop - S.gift.h + 4) : "")
        + arms
        // the coffee: a thin stream from the lip down into the third cup
        + (d.gran === AF.pour2 ? `<div class="rm-stream" style="position:absolute;left:${190 + d.gx}px;top:${tableTop - 10}px;width:2px;height:10px;background:#a8601f"></div>` : "");
    },
  });
  X.decor.push(D);
  const set = async (o, wait) => { if (D.dead) return false; Object.assign(D.data, o); DECOR.redraw(D); return run.sleep(wait); };
  const steam = () => { const b = firstBox(D); if (b) for (const x of [178, 190]) rise(run, run.stage, S.cloud, b.x + x, b.y + ROOM.h - 22, { dx: 2, up: 12, ms: 1300 }); };
  const drip = () => { const b = firstBox(D); if (b && P.hot) for (const x of [40, 70, 174]) sweat(run, b.x + x, b.y + 20); };
  const sway = () => P.hot && run.later(600, function swing() { if (!D.dead) { D.data.curtain ^= 1; DECOR.redraw(D); run.later(900, swing); } });
  sway();
  if (!(await run.sleep(1800))) return;
  // she pours, the cups steam
  if (!(await set({ gran: AF.pour, pot: 1 }, 900)) || !(await set({ gran: AF.pour2 }, 2200))) return;
  drip();
  if (!(await set({ gran: AF.pour }, 500)) || !(await set({ gran: AF.stand, pot: 0 }, 600))) return;
  steam();
  // the son takes a piece and praises it, a hand to his chest
  const taken = P.gaps;
  if (!(await set({ son: AF.sitTake }, 800)) || !(await set({ son: AF.sitGot, tray: taken + 1 }, 800)) || !(await set({ son: AF.sitPraise }, 1800))) return;
  if (!(await set({ son: AF.sitChest }, 1200))) return;
  steam(); drip();
  // the child's hand creeps onto the tray and takes one
  if (!(await set({ son: AF.sit, baby: KF.creep, wife: AF.sitSip }, 900)) || !(await set({ baby: KF.creep2 }, 1500))) return;
  if (!(await set({ baby: KF.sitGot, tray: taken + 2 }, 1200)) || !(await set({ baby: KF.sitEat, wife: AF.sit, pa: AF.sitSip }, 1600))) return;
  steam();
  await set({ pa: AF.sit, baby: KF.sit }, 1500);
  void st;
}

// ---- no card wide enough: a walk along the bottom of the screen
function stroll(X0) {
  const { run, P, side } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const L = edgeLeg(side, -24), d = legDir(L), w = Math.abs(L.x1 - L.x0);
    const X = { ...X0, C, L, d, end: (s) => (s === d ? L.x1 : L.x0) };
    const speed = Math.max(56, w / 9);
    if (P.walk === "tray") {
      const gran = person(X, "gran", speed);
      holdTray(X, gran, "tray", 14);
      await arrive(X, gran, X.end(d), d, "holdWalk");
      await fadeAway(X, gran);
    } else if (P.walk === "family") {
      const son = person(X, "son", speed), baby = person(X, "baby", speed), wife = person(X, "wife", speed);
      const x0 = X.end(-d);
      const cross = async (a, carry, ms) => { if (!(await C.wait(ms))) return false; await at(X, a, x0, carry ? carry : "stand", d, 400); await go(X, a, X.end(d), carry); return fadeAway(X, a, 400); };
      await all(safe(() => cross(son, null, 0)), safe(() => cross(baby, "waveWalk", 900)), safe(() => cross(wife, null, 1800)));
    } else {
      // the children's round: the tray held out, the smallest back for a second piece
      const fit = (x) => Math.max(74, Math.min(innerWidth - 78, x));
      const G = fit(innerWidth / 2 + d * 6);
      const E = person(X, "eldest", speed), M = innerWidth >= 240 ? person(X, "middle", speed) : null, T = person(X, "small", speed);
      await all(arrive(X, E, G + d * SPOTS[0], d), later(X, 700, () => arrive(X, M || T, G + d * (M ? 66 : SMALL), d)), M && later(X, 1400, () => arrive(X, T, G + d * SMALL, d)));
      pose(X, E, "stand", -d);
      const gran = (X.host = person(X, "gran"));
      const tray = { el: holdTray(X, gran, "tray", P.gaps) };
      await at(X, gran, G, "hold", d);
      let taken = P.gaps;
      const takes = async (a, up, got, dir) => { a.el.style.zIndex = "2"; pose(X, a, up, dir); await $(C.wait(700)); traySet(X, tray.el, ++taken); pose(X, a, got, dir); await $(C.wait(800)); pose(X, a, "eat", dir); };
      await takes(E, "reach", "got", -d);
      if (M) { await all(go(X, E, G + d * 66), go(X, M, G + d * SPOTS[0])); pose(X, E, "eat", -d); await takes(M, "reach", "got", -d); }
      pose(X, gran, "holdLow", d);
      await takes(T, "up", "upGot", d);
      await $(C.wait(600));
      await go(X, T, G - d * 64);
      await $(C.wait(400));
      await go(X, T, G + d * SMALL);
      await takes(T, "up", "upGot", d);
      await $(C.hold([[T, [KF.wave, KF.wave2], d], M && [M, [KF.wave, KF.wave2], -d], [E, [KF.wave, KF.wave2], -d]].filter(Boolean), 1400, 320));
      await fadeAway(X, gran);
      await all(depart(X, E, d), later(X, 400, () => depart(X, T, d)), M && later(X, 900, () => depart(X, M, d)));
    }
  });
}

// ---- one sequence
// Cards the scene fits on, the best first: room above, not the card itself.
function cardsFor(run, need, h) {
  const own = ownCard(run), cards = DECOR.forDecor(run.owner);
  const fit = byTop(cards, (c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.85);
  const roomy = fit.filter((c) => (c.room != null ? c.room : c.top - KEEP.y) >= h);
  const cost = (c) => blankCost(c, { w: need, up: h, inset: 2, l: 0, r: 0 });
  // the card whose band above holds the least text (ties: the top one)
  return blankFirst(roomy.length ? roomy : fit, { w: need, up: h }).sort((a, b) => cost(a) - cost(b));
}
async function show(run, ctx) {
  const S = sprites(), D = diaryOf(run, "sfRamazan"), st = D.st;
  const P = planOf(ctx, st), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  // the turn of two scenes, the tray's helpings, the doors: marked as the scene starts
  const mark = () => {
    diaryMark(D, "turn", { ...D.st.turn, [cell(ctx)]: P.turn + 1 });
    if (P.scene === "round" || P.scene === "visit") diaryMark(D, "helpings", (D.st.helpings || 0) + 1);
    if (P.scene === "round") diaryMark(D, "rounds", (D.st.rounds || 0) + 1);
  };
  run.rm = run.rm || { seq: 0 };
  const side = run.rm.seq++ % 2 ? -1 : 1, decor = [];
  const h = P.scene === "window" ? S.window.h : P.scene === "visit" ? ROOM.h : BOXH;
  const cards = cardsFor(run, NEED[P.scene], h);
  const own = st;
  const X = { run, S, ctx, P, st: own, look, side, decor };
  mark();
  const card = cards[0];
  try {
    if (!card) await stroll(X);
    else if (P.scene === "window") await windowScene(X, card);
    else if (P.scene === "visit") await visitScene(X, card);
    else {
      // the door stands with room for the family before it and one more past it
      const d = side, W = card.width, far = 82, g = d > 0 ? W - far : far;
      const frac = Math.min(1, Math.max(0, (g - BOXW / 2 - 2) / Math.max(1, W - BOXW - 4)));
      const which = P.scene === "call" || (P.scene === "round" && P.door === "B") ? "B" : "A";
      const other = card.width >= 200 && cards[1] && setDoor(X, cards[1], 0.5, which === "A" ? "B" : "A");
      const door = setDoor(X, card, frac, which);
      decor.push(door, other);
      if (!(await run.sleep(500))) return;
      const narrow = W < 200;
      await castPass(run, { side: d, legs: [{ c: card, x0: d > 0 ? card.l + 14 : card.r - 14, x1: d > 0 ? card.r - 14 : card.l + 14, y: card.top - (card.cap ? 2 : 0) }] }, async (C, legs) => {
        if (!legs) return;
        const L = legs[0], box = firstBox(door), Gx = box ? box.x + BOXW / 2 : (card.l + card.r) / 2;
        const Y = { ...X, C, L, d, D: door, G: Gx, narrow, end: (s) => (s === d ? L.x1 : L.x0) };
        await SCENES[P.scene](Y);
      });
    }
    await run.sleep(1200);
  } finally {
    for (const e of decor) if (e && !e.dead) DECOR.retire(e);
  }
}

defineSeason({
  id: "ramazan-bayram-ro",
  name: "Ramazan Bayram",
  aka: ["Ramazan Bairam", "Şeker Bayram"],
  since: "0.3.7",
  cultures: ["romania"],
  date: DATE.islamic(10, 1, 3),
  region: "Dobrogea",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "a child on the round", select: '[data-sf-actor="child"]' },
    decor: { name: "the door", id: "ramazan-door", min: 1 },
  },
  internals: { ART, sprites, TABLE, sceneOf, planOf, wearOf, NEED, AF, KF, SCENES, PIECES, DIAMONDS, TAKE_ORDER },
});
