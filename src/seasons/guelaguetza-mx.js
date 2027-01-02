// guelaguetza-mx: Guelaguetza, Oaxaca, the first Monday after 16 July (delegations dance on a hill stage and then throw bread, bananas and chocolate to the stands)
//
// Dancers are small and far off, in plain colours; no community and no town's
// dress is drawn, nothing is written, nobody drinks. The woman who presides is
// a young woman, not a deity. The whole stage is one canvas redrawn a few
// times a second: compose() says what stands where, paint() draws it.

const GG_PAL = {
  ...PAL,
  o: "#1d1714", s: "#b97a50", S: "#9a6240", h: "#2b1b14", H: "#b9b4ac", m: "#7a3a30", k: "#1f1613",
  "!": "#8e2a26", "@": "#a0571a", "#": "#a8881f", "$": "#2f6a2b", "^": "#12625e", "&": "#274488", "*": "#583279", "+": "#963f68",
  1: "#d6453e", 2: "#ee8a2a", 3: "#f1c93b", 4: "#4fa04a", 5: "#1f9a94", 6: "#3d6fd0", 7: "#8a51b8", 8: "#e0619a",
  W: "#f6f2e8", w: "#d3cab6", y: "#e6c66a", Y: "#a8832f", b: "#8a5a34", B: "#5f3d24", n: "#d9a55b", N: "#a56b2f", C: "#5a3220", c: "#8a5230",
  F: "#e5557f", E: "#5a9a4c", "%": "#2f6fb0", G: "#c9a227", g: "#8a7018", t: "#fbfbfb", v: "#c4d8ee", D: "#8c9aa8", d: "#5f6c7a", L: "#6b7a4a", l: "#46532f",
};
const BRIGHT = ["1", "5", "8", "3", "6", "7", "2", "4"];
const DARK = { 1: "!", 2: "@", 3: "#", 4: "$", 5: "^", 6: "&", 7: "*", 8: "+" };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const beat = (t, ms) => Math.floor(t / ms) % 2;
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const mix = (a, b, u) => a + (b - a) * u;
const ease = (u) => u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
const gArm = (g, a, b, c, ch) => { line(g, a[0], a[1], b[0], b[1], ch); line(g, b[0], b[1], c[0], c[1], ch); };

// ---- small figures on the stage: 32 × 34, feet on row 30, centre 16
const FX = 16, FY = 30;
// o: kind "w" | "m" | "sw" (sweeper), c skirt or trousers, c2 blouse or shirt,
// shawl, arms, spread (0 to 2), leg (0, 1), lean, bow, crouch, basket,
// hat (a man's straw hat on his head), held (hat in hand), face ("l", "r", "f"),
// wind, back (seen from behind)
function smallRows(o) {
  const g = grid(32, 34), [D, H] = pen(g), cx = FX, F = FY, crouch = o.crouch || 0, bow = o.bow || 0;
  const look = o.face === "l" ? -1 : o.face === "r" ? 1 : 0, hx = cx + look, lean = o.lean || 0, w = o.kind === "w";
  const top = F - 13 + crouch + bow * 2, sh = top + 4, waist = F - 5 + crouch;
  if (w) {
    const hw = 3 + (o.spread || 0) * 1.5;
    for (let y = waist; y < F; y++) { const u = (y - waist) / (F - 1 - waist || 1), x = Math.round(2 + (hw - 2) * u), s = Math.round(lean * u); H(cx - x + s, cx + x + s, y, o.wet ? DARK[o.c] || o.c : o.c) }
    D(cx - 2, F, "k"); D(cx + 2, F, "k"); D(cx - 1, F, "k"); D(cx + 1, F, "k");
  } else {
    const a = o.leg ? 2 : 1;
    line(g, cx - 1, waist, cx - 1 - a, F - 1, o.c); line(g, cx + 1, waist, cx + 1 + a, F - 1, o.c);
    line(g, cx, waist, cx - a, F - 1, o.c); line(g, cx, waist, cx + a, F - 1, o.c);
    H(cx - a - 2, cx - a, F, "k"); H(cx + a, cx + a + 2, F, "k");
  }
  for (let y = sh; y <= waist; y++) H(cx - 2, cx + 2, y, o.c2);
  if (o.belt) H(cx - 2, cx + 2, waist, "W");
  if (o.wet && w) for (let y = sh; y < waist; y++) H(cx - 2, cx + 2, y, DARK[o.c2] || o.c2);
  if (o.shawl) { H(cx - 3, cx + 3, sh, o.shawl); H(cx - 3, cx - 2, sh + 1, o.shawl); H(cx + 2, cx + 3, sh + 1, o.shawl); D(cx, sh + 1, o.shawl); }
  else if (!w) D(cx, sh, "1");
  // head, plain: two eyes and a mouth
  for (let y = top; y <= top + 3; y++) H(cx - 2 + look, cx + 2 + look, y, "s");
  H(cx - 2 + look, cx + 2 + look, top, "h");
  if (w) { D(cx - 2 + look, top + 1, "h"); D(cx + 2 + look, top + 1, "h"); if (!o.basket) H(cx - 1 + look, cx + 1 + look, top - 1, "h"); }
  // two eyes with skin between and beside them, also on a turned head; in a
  // bow the crown of the head comes forward and the eyes look at the floor
  if (o.back) for (let y = top; y <= top + 2; y++) H(cx - 2, cx + 2, y, "h");
  else if (bow) { H(hx - 2, hx + 2, top + 1, "h"); D(hx - 1, top + 3, "k"); D(hx + 1, top + 3, "k"); }
  else { D(hx - 1, top + 2, "k"); D(hx + 1, top + 2, "k"); D(hx + look, top + 3, "m"); }
  if (o.hat) { H(cx - 4 + look, cx + 4 + look, top, "y"); H(cx - 2 + look, cx + 2 + look, top - 1, "y"); H(cx - 1 + look, cx + 1 + look, top - 2, "Y"); }
  if (o.basket) {
    const y = top - 3;
    H(cx - 4, cx + 4, y + 1, "b"); H(cx - 3, cx + 3, y + 2, "B");
    for (let i = -4; i <= 4; i++) { D(cx + i, y, BRIGHT[(i + 12) % 8]); if (i % 2 && Math.abs(i) < 4) D(cx + i, y - 1, BRIGHT[(i + 15) % 8]); }
    D(cx, y - 1, "t"); D(cx - 2, y - 2, "F"); D(cx + 2, y - 2, "3"); D(cx - 1, y - 1, "E");
  }
  if (o.grey) { H(cx - 2 + look, cx + 2 + look, top, "H"); if (w) { D(cx - 2 + look, top + 1, "H"); D(cx + 2 + look, top + 1, "H"); H(cx - 1 + look, cx + 1 + look, top - 1, "H"); } }
  // arms, from the shoulders
  const L = [cx - 3, sh], R = [cx + 3, sh], skin = (p) => { D(p[0], p[1], "s"); D(p[0], p[1] + (p[1] < sh ? -1 : 1), "s"); };
  const arm = (from, el, hand) => { gArm(g, from, el, hand, o.shawl && w ? o.shawl : o.c2); skin(hand); };
  const a = o.arms || "down", hs = 3 + (o.spread || 0) * 1.5;
  if (a === "skirt" || a === "one" || a === "two") {
    if (a === "two") arm(L, [cx - 7, sh - 2], [cx - 4, top - 2]); else arm(L, [cx - 5, sh + 2], [cx - Math.round(hs), waist + 2]);
    if (a === "skirt") arm(R, [cx + 5, sh + 2], [cx + Math.round(hs), waist + 2]); else arm(R, [cx + 7, sh - 2], [cx + 4, top - 2]);
  } else if (a === "out") { arm(L, [cx - 6, sh + 1], [cx - 9, sh - 2]); arm(R, [cx + 6, sh + 1], [cx + 9, sh - 2]); }
  else if (a === "raise") { arm(L, [cx - 6, sh - 1], [cx - 5, top - 2]); arm(R, [cx + 6, sh - 1], [cx + 5, top - 2]); }
  else if (a === "greet") { arm(L, [cx - 4, sh + 2], [cx - 4, sh + 5]); arm(R, [cx + 7, sh - 1], [cx + 5, top - 3]); }
  else if (a === "reach") { arm(L, [cx - 5, sh + 3], [cx - 3, waist + 2]); arm(R, [cx + 5, sh + 3], [cx + 3, waist + 2]); }
  else if (a === "low") { arm(L, [cx - 4, sh + 4], [cx - 2, waist + 5]); arm(R, [cx + 4, sh + 4], [cx + 2, waist + 5]); }
  else if (a === "eat") { arm(L, [cx - 4, sh + 3], [cx - 4, waist + 1]); arm(R, [cx + 6, sh + 1], [cx + 4, top + 4]); }
  else if (a === "umb") { arm(L, [cx - 4, sh + 3], [cx - 4, waist + 1]); arm(R, [cx + 5, sh + 3], [cx + 6, sh]); }
  else if (a === "carry") { arm(L, [cx - 5, sh + 2], [cx - 2, sh + 3]); arm(R, [cx + 5, sh + 2], [cx + 2, sh + 3]); }
  else if (a === "hat") {
    arm(L, [cx - 4, sh + 2], [cx - 4, waist + 1]); arm(R, [cx + 6, sh + 2], [cx + 6, waist - 1]);
    H(cx + 4, cx + 10, waist, "y"); H(cx + 5, cx + 9, waist - 1, "Y"); H(cx + 5, cx + 9, waist - 2, "y"); H(cx + 6, cx + 8, waist - 3, "y");
  } else if (a === "broom") {
    line(g, cx + 2, sh + 1, cx + 9, F - 2, "b"); H(cx + 7, cx + 12, F - 1, "Y"); H(cx + 7, cx + 12, F, "y");
    arm(L, [cx - 2, sh + 3], [cx + 3, sh + 2]); arm(R, [cx + 5, sh + 2], [cx + 5, sh + 4]);
  } else if (a === "play") { arm(L, [cx - 5, sh + 2], [cx, sh + 3]); arm(R, [cx + 5, sh + 2], [cx + 3, sh + 2]); }
  else { arm(L, [cx - 4, sh + 3], [cx - 4, waist + 1]); arm(R, [cx + 4, sh + 3], [cx + 4, waist + 1]); }
  return o.flip ? out(g).map((r) => [...r].reverse().join("")) : out(g);
}
// a feather dancer's body from the side, looking to the right: one eye, a
// nose, one arm held out to the man opposite and one behind
function sideBody(o) {
  const g = grid(32, 34), [D, H] = pen(g), cx = FX, F = FY, c = o.crouch || 0, top = F - 13 + c, sh = top + 4, waist = F - 5 + c, a = o.leg ? 3 : 1, c2 = o.shawl || "W";
  for (const k of [0, 1]) { line(g, cx - k, waist, cx - a - k, F - 1, "W"); line(g, cx + k, waist, cx + a + k, F - 1, "W"); }
  H(cx - a - 1, cx - a + 1, F, "k"); H(cx + a, cx + a + 2, F, "k");
  for (let y = sh; y <= waist; y++) H(cx - 1, cx + 2, y, c2);
  for (let y = top; y <= top + 3; y++) { H(cx - 2, cx + 2, y, "s"); D(cx - 2, y, "h"); }
  H(cx - 2, cx + 2, top, "h"); D(cx - 1, top + 1, "h"); D(cx + 1, top + 2, "k"); D(cx + 3, top + 2, "s"); D(cx + 2, top + 3, "m");
  const two = o.arms === "carry";
  gArm(g, [cx + 1, sh + 1], [cx + 4, sh + 2], [cx + 7, two ? sh + 2 : sh], c2); D(cx + 8, two ? sh + 2 : sh, "s"); D(cx + 8, two ? sh + 3 : sh - 1, "s");
  if (!two) { gArm(g, [cx - 1, sh + 1], [cx - 4, sh + 3], [cx - 6, sh + 2], c2); D(cx - 7, sh + 2, "s"); D(cx - 7, sh + 1, "s"); }
  return out(g);
}
// feather dancer: the crest is a fan of many colours, upright, as wide as the
// arms. view: "f" towards us, "q" half turned, "s" from the side (the fan is
// narrow), "b" from behind; face says to which side
const FAN = { f: 1, q: 0.7, s: 0.42, b: 1 };
function crestRows(o) {
  if (o.down) return crestBow(o.tilt || 0, o.shawl || "W");
  const view = o.view || "f";
  if (view === "s" && o.face === "l") return crestRows({ ...o, face: "r", tilt: -(o.tilt || 0) }).map((r) => [...r].reverse().slice(-1).concat([...r].reverse().slice(0, -1)).join(""));
  const body = (view === "s" ? sideBody(o) : smallRows({ kind: "m", c: "W", c2: o.shawl || "W", arms: o.arms || "out", leg: o.leg, crouch: o.crouch, face: view === "b" ? "f" : o.face, back: view === "b" })).map((r) => [...r]);
  const g = grid(32, 34), [D] = pen(g), fan = FAN[view], cx = FX + (view === "s" ? -1 : view === "b" ? 0 : o.face === "l" ? -1 : o.face === "r" ? 1 : 0), top = FY - 13 + (o.crouch || 0);
  const R = 10, cy = top - 2 + (o.dip || 0) * 3, sx = o.tilt || 0, squash = o.dip ? 0.75 : 1;
  for (let y = -R; y <= 3; y++) for (let x = -R; x <= R; x++) {
    const r = Math.hypot(x / fan, y);
    if (r > R + 0.3 || r < 2) continue;
    const ang = Math.atan2(-y, x / fan), sector = Math.floor((ang + 0.6) / 0.42 + 20);
    D(cx + x + Math.round(sx * -y / R), cy + Math.round(y * squash), r > R - 1.2 ? BRIGHT[(sector + 3) % 8] : BRIGHT[sector % 8]);
  }
  for (const [x, y] of [[-5, -3], [0, -7], [5, -3]]) D(cx + Math.round(x * fan) + Math.round(sx * -y / R), cy + Math.round(y * squash), "t");
  const at = (x, y) => body[y] && body[y][x] && body[y][x] !== ".";
  for (let y = 0; y < 34; y++) for (let x = 0; x < 32; x++) {
    if (at(x, y)) g[y][x] = body[y][x];
    else if (g[y][x] !== "." && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1))) g[y][x] = "o";
  }
  return out(g);
}
// the deep bow: bent at the hip, the back level, the crest tipped over until
// its feathers lie on the floor; tilt sweeps them from side to side
function crestBow(tilt, back) {
  const g = grid(32, 34), [D, H] = pen(g), cx = FX, F = FY, hub = F - 10, R = 10;
  for (const s of [-1, 1]) { line(g, cx + s, F - 6, cx + s * 2, F - 1, "W"); line(g, cx + s * 2, F - 6, cx + s * 3, F - 1, "W"); }
  for (let y = 0; y <= R; y++) for (let x = -R; x <= R; x++) {
    const r = Math.hypot(x, y); if (r > R + 0.3 || r < 2) continue;
    const sector = Math.floor((Math.atan2(y, x) + 0.6) / 0.42 + 20);
    D(cx + x + Math.round((tilt * y) / R), hub + y, r > R - 1.2 ? BRIGHT[(sector + 3) % 8] : BRIGHT[sector % 8]);
  }
  for (const [x, y] of [[-5, 4], [0, 7], [5, 4]]) D(cx + x + Math.round((tilt * y) / R), hub + y, "t");
  H(cx - 3, cx + 3, hub - 4, back); for (let y = hub - 3; y < hub; y++) H(cx - 4, cx + 4, y, back);
  H(cx - 2, cx + 2, hub - 1, "h"); H(cx - 2, cx + 2, hub, "h"); H(cx - 1, cx + 1, hub + 1, "h");
  for (const s of [-1, 1]) { line(g, cx + s * 5, hub - 3, cx + s * 8, hub - 1, "W"); D(cx + s * 9, hub - 1, "s"); D(cx + s * 9, hub, "s"); }
  return out(g);
}
// a crest set down on the floor, tipped
function restRows() {
  const g = grid(32, 34), [D] = pen(g);
  for (let y = -7; y <= 0; y++) for (let x = -8; x <= 8; x++) { const r = Math.hypot(x, y); if (r <= 8 && r >= 2) D(FX + x, FY + y, BRIGHT[Math.floor((Math.atan2(-y, x) + 0.4) / 0.42 + 16) % 8]); }
  D(FX - 3, FY - 4, "t"); D(FX + 3, FY - 4, "t");
  return out(g);
}
// a musician: a small man with his instrument
function bandRows(o) {
  const g = smallRows({ kind: "m", c: o.c, c2: o.c2, hat: true, arms: "play", leg: o.leg }).map((r) => [...r]);
  const [D, H, V] = pen(g), cx = FX, sh = FY - 9;
  if (o.horn === "tuba") {
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = Math.hypot(x, y); if (r <= 4.4) D(cx + 6 + x, sh - 4 + y, r > 2.4 ? "G" : "g"); }
    V(cx + 5, sh, sh + 4, "G"); H(cx + 1, cx + 5, sh + 4, "G"); D(cx + 5, sh + 3, "s");
  } else if (o.horn === "trumpet") { H(cx + 1, cx + 7, sh + 2, "G"); V(cx + 8, sh + 1, sh + 3, "G"); H(cx + 2, cx + 4, sh + 3, "g"); D(cx + 2, sh + 2, "s"); }
  else if (o.horn === "clar") { line(g, cx + 1, sh, cx + 5, sh + 6, "k"); D(cx + 5, sh + 7, "k"); D(cx + 2, sh + 2, "s"); D(cx + 4, sh + 4, "s"); }
  else { H(cx - 4, cx + 4, sh + 2, "1"); H(cx - 4, cx + 4, sh + 5, "1"); for (let y = sh + 3; y <= sh + 4; y++) H(cx - 4, cx + 4, y, "W"); D(cx - 5, sh, "b"); D(cx + 5, sh, "b"); D(cx - 5, sh + 1, "s"); D(cx + 5, sh + 1, "s"); }
  return out(g);
}

// ---- spectators, big, seen from behind (or turned round): 36 × 36, seat on row 35, centre 18
const SX = 18, SY = 35;
// o: c shirt, hair, hat, kid, slim, front (turned to us), L / R arm ("up" |
// "mid" | "reach" | "hold", or { x, y }: the hand's place from the seat),
// cape (with its hood), blanket, snow
function specRows(o) {
  const g = grid(36, 36), [D, H, V] = pen(g), cx = SX, kid = o.kid ? 1 : 0;
  const ht = SY - (kid ? 17 : 20) - (o.stand || 0), sh = ht + 8, hw = kid ? 3 : 4, bw = kid || o.slim ? 5 : 6, body = o.cape || o.c;
  for (let y = sh; y <= SY; y++) { const w = y === sh ? bw - 1 : y === sh + 1 ? bw : bw + (o.cape ? 1 : 0); H(cx - w, cx + w, y, body); D(cx - w, y, o.cape ? "d" : "o"); }
  for (let y = ht; y <= ht + 7; y++) { const w = y === ht || y === ht + 7 ? hw - 1 : hw; H(cx - w, cx + w, y, "s"); }
  if (o.front) {
    H(cx - hw, cx + hw, ht, o.hair); H(cx - hw, cx + hw, ht + 1, o.hair); V(cx - hw, ht + 2, ht + (o.long ? 8 : 3), o.hair); V(cx + hw, ht + 2, ht + (o.long ? 8 : 3), o.hair);
    D(cx - 2, ht + 4, "k"); D(cx + 2, ht + 4, "k");
    if (o.look === "down") { D(cx - 2, ht + 5, "k"); D(cx + 2, ht + 5, "k"); D(cx - 2, ht + 4, "s"); D(cx + 2, ht + 4, "s"); }
    H(cx - 1, cx + 1, ht + 6, "m");
  } else {
    for (let y = ht; y <= ht + 5; y++) H(cx - hw, cx + hw, y, o.hair);
    H(cx - hw + 1, cx + hw - 1, ht + 6, o.hair);
    if (o.long) for (let y = ht + 6; y <= ht + 10; y++) H(cx - 2, cx + 2, y, o.hair);
  }
  if (o.cape) {
    // the hood: round, from behind closed all over with a pale seam down the
    // back; from the front it frames the face
    H(cx - hw + 1, cx + hw - 1, ht - 2, o.cape); H(cx - hw, cx + hw, ht - 1, o.cape);
    if (o.front) { H(cx - hw - 1, cx + hw + 1, ht, o.cape); V(cx - hw - 1, ht, ht + 7, o.cape); V(cx + hw + 1, ht, ht + 7, o.cape); }
    else {
      for (let y = ht; y <= ht + 6; y++) H(cx - hw - 1, cx + hw + 1, y, o.cape);
      H(cx - hw, cx + hw, ht + 7, DARK[o.cape]); V(cx, ht - 1, ht + 6, "v"); V(cx, sh + 1, SY, DARK[o.cape]);
    }
  }
  else if (o.hat) { H(cx - hw - 2, cx + hw + 2, ht + 1, "y"); H(cx - hw, cx + hw, ht, "y"); H(cx - 3, cx + 3, ht - 1, "y"); H(cx - 3, cx + 3, ht - 2, "Y"); H(cx - 2, cx + 2, ht - 3, "y"); }
  if (o.blanket) { for (let y = sh - 1; y <= sh + 6; y++) { const w = Math.min(bw + 1, 3 + (y - sh + 1) * 2); H(cx - w, cx + w, y, o.blanket); } }
  if (o.snow) { H(cx - bw, cx - hw, sh, "v"); H(cx + hw, cx + bw, sh, "v"); H(cx - bw - 1, cx - bw + 2, sh + 1, "t"); H(cx + bw - 2, cx + bw + 1, sh + 1, "t"); }
  // arms: from the shoulder, bent at the elbow
  const arm = (side, mode) => {
    const s = [cx + side * (bw - 1), sh + 1], sl = o.blanket || body;
    let el, hand;
    if (mode === "up") { el = [cx + side * (bw + 3), sh]; hand = [cx + side * (bw + 1), ht - 2]; }
    else if (mode === "mid") { el = [cx + side * (bw + 3), sh + 4]; hand = [cx + side * (bw + 3), ht + 3]; }
    else if (mode === "reach") { el = [cx + side * (bw + 2), sh + 4]; hand = [cx + side * (bw + 6), sh + 3]; }
    else if (mode === "hold") { el = [cx + side * (bw + 1), sh + 7]; hand = [cx + side * 3, sh + 4]; }
    else if (mode && mode.y != null) {
      hand = [cx + mode.x, SY + mode.y];
      const low = hand[1] > sh + 2; el = [Math.round((s[0] + hand[0]) / 2) + side * (Math.abs(hand[0] - s[0]) > 6 ? 0 : 3), Math.round((s[1] + hand[1]) / 2) + (low ? 2 : 1)];
    } else return;
    gArm(g, s, el, hand, sl); gArm(g, [s[0], s[1] + 1], [el[0], el[1] + 1], hand, sl);
    const [x, y] = hand; for (const [i, j] of [[0, 0], [side > 0 ? -1 : 1, 0], [0, -1], [side > 0 ? -1 : 1, -1]]) D(x + i, y + j, "s");
  };
  arm(-1, o.L); arm(1, o.R);
  return out(g);
}

// ---- things (one drawing each, used in the air and in hands)
const THINGS = {
  loaf: ["..nnn..", ".nyynn.", "nnNnNnn", "nnnnnnn", ".NNNNN."],
  loafS: [".nn.", "nNnn", ".NN."],
  half: [".nn.", "nyyn", "nnNN", ".NN."],
  banana: ["......g", ".....33", "3....3.", "33..33.", ".3333.."],
  bananaS: ["...3", "3..3", ".333"],
  skin: ["..33..", ".3333.", "3.33.3", "3....3"],
  choc: [".CCC.", "CcccC", "CCCCC", ".CCC."],
  chocS: ["CC", "cC"],
  hand: ["....g....", "..33333..", ".33Y3Y33.", "33Y33Y33Y", "33.33.33.", ".3..3..3."],
  handS: [".3g3.", "33333", "3.3.3"],
  basket: ["...bb...", ".bb..bb.", "nyn1n33n", "bbbbbbbb", ".BBBBBB.", "..BBBB.."],
  basketB: ["..bbbb..", ".b.cc.b.", "n3ncnn1n", "bBbBbBbB", "BbBbBbBb", ".bbbbbb."],
  wrap: ["..nn..", ".nNnn.", "ttnntt", "tvttvt", ".vvvv."],
  napkin: ["...nnn..", "..nNnnn.", "ttnnnntt", "tttttttt", ".tvvvvt."],
  flower: [".F.F.", "FF3FF", ".FFF.", "..E.."],
  flower2: [".2.2.", "22122", ".222.", "..E.."],
  feather: ["..55.", ".555.", "555..", "b...."],
  hat: ["..yyy..", ".yYYYy.", "yyyyyyy"],
  hatBig: ["....yyyyy....", "...YYYYYYY...", "...yyyyyyy...", "..yyyyyyyyy..", "yyyyyyyyyyyyy"],
  hatUp: ["yyyyyyyyyyyyy", "..BBBBBBBBB..", "..yyyyyyyyy..", "...YYYYYYY...", "....yyyyy...."],
  big: ["...bbbbbbb...", "..b.......b..", "..bnn33cc1b..", ".nnn3n3nccnn.", "bBbBbBbBbBbBb", "BbBbBbBbBbBbB", "bBbBbBbBbBbBb", ".bbbbbbbbbbb."],
  tray: ["..%...%...%..", ".vvv.vvv.vvv.", ".vtv.vtv.vtv.", ".vvv.vvv.vvv.", "YYYYYYYYYYYYY"],
  leaf: ["..EEE..", ".EyEyE.", "EyEyEyE", "EyEyEyE", ".EyEyE.", "..EEE..", "...B...", "...B..."],
  leafL: ["EEE....", "EyEyE..", "EyEyEE.", ".EyEyE.", ".EEyEE.", "...EEB.", ".....BB", "......B"],
  cushion: ["1111111", "1111111", "5555555", "5555555"],
  bench: ["bbbbbbbbbbbbbbbbb", "BBBBBBBBBBBBBBBBB", "BB.............BB", "BB.............BB"],
  roll: [".nn.", "nNNn", ".nn."],
  roll2: [".nn", "nNn", "nn."],
  roll3: ["nn", "nN"],
};
// a dog, facing left: standing, nose down, lying
const DOG = [
  ["..cc..........", ".cccc.......c.", "kccccc.....cc.", ".ccCcccccccc..", "...cccccccccc.", "...cccccccccc.", "...cc.....cc..", "...c.c....c.c."],
  ["..............", "............c.", "...........cc.", ".....cccccccc.", "...cccccccccc.", "..cccccccccc..", ".CCcc.....cc..", "kccc......c.c."],
  ["..cc..........", ".cccc.........", "kccccc........", ".ccCcc........", "...cccccccc...", "...ccccccccc..", "..cccccccccccc", ".cccc..ccc...."],
];
const NOTE = (c) => ["...nn", "...n.n", "...n..", "nnn...", "nnn..."].map((r) => r.replace(/n/g, c).padEnd(6, "."));
const NOTES = ["F", "%", "E"].map((c) => NOTE(c));
const GG_ART = {
  note: { frames: NOTES, ring: false, pal: GG_PAL, scale: 2 },
  ...Object.fromEntries(Object.entries(THINGS).map(([n, rows]) => [n, { frames: [padRows(rows)], pal: GG_PAL }])),
  dog: { frames: DOG, pal: GG_PAL },
  dancers: { frames: [smallRows({ kind: "w", c: "1", c2: "W", shawl: "5", arms: "one", basket: true }), smallRows({ kind: "m", c: "W", c2: "W", hat: true, arms: "hat" }), crestRows({}), bandRows({ c: "W", c2: "W", horn: "tuba" })], ring: false, pal: GG_PAL },
  spectators: { frames: [specRows({ c: "W", hair: "h", hat: true, L: "up", R: "up" }), specRows({ c: "5", hair: "h", front: true, L: "hold", R: "hold" })], ring: false, pal: GG_PAL },
};
function padRows(rows) { const w = Math.max(...rows.map((r) => r.length)); return rows.map((r) => r + ".".repeat(w - r.length)); }
const sprites = lazyArt({ note: GG_ART.note }); // the rest is drawn on the stage's canvas

// ---- the weather as the show sees it
function weatherOf(ctx) {
  const fam = ctx.family, t = ctx.temperature, storm = fam === "storm", rain = fam === "rain" || storm;
  const snow = fam === "snow", cold = snow || (typeof t === "number" && t < 8) || ctx.band === "freezing";
  return {
    rain, storm, snow, cold, fog: fam === "fog", wind: windOf(ctx) >= 2,
    hot: !rain && !cold && (ctx.band === "hot" || (typeof t === "number" && t >= 28)),
    warm: !rain && !cold && fam !== "fog" && windOf(ctx) < 2 && (ctx.band === "warm" || ctx.band === "hot" || (typeof t === "number" && t >= 22)),
    night: ctx.phase === "night", dusk: ctx.phase === "dusk",
  };
}

// ---- what plays when
function sceneOf(ctx) {
  const p = ctx.phase;
  if (p === "night") return ctx.rising ? ["hill-dark"] : ["stage-empty"];
  if (p === "dawn") return ["climb"];
  if (p === "dusk") return ["going-down"];
  if (p === "afternoon") return ["giving", "delegation", "crests", "line"];
  return ["opening", "baskets", "giving", "crests", "line"];
}
// the n-th sequence of this part of the day (from 0)
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx);
  if (ctx.phase === "morning") return n < 2 ? list[n] : list[2 + ((n - 2) % 3)];
  return list[n % list.length];
}
const LEN = { "hill-dark": 8000, climb: 14000, opening: 12000, baskets: 18000, giving: 22000, crests: 22000, line: 16000, delegation: 21000, "going-down": 12000, "stage-empty": 8000 };
// in the heat the feather dancers stay a while to sit in the shade
const lenOf = (name, env) => LEN[name] + (name === "crests" && env.hot ? 5000 : 0);
const GROUP_OF = { baskets: "city", crests: "crest", line: "line", delegation: "deleg" };
const LAP = ["loaf", "hand", "choc"];
// what the n-th sequence takes over from the one before it: who gives, which
// of the two bands plays and which played last, which couples dance, and what
// lies on the floor or falls onto it now
function turnOf(ctx, n) {
  const name = planOf(ctx, n), am = ctx.phase === "morning", pm = ctx.phase === "afternoon";
  const bandAt = (m) => { for (; m >= 0; m--) { const s = planOf(ctx, m); if (s !== "giving") return s === "crests" || s === "delegation" ? 1 : 0; } return 0; };
  return {
    name, next: planOf(ctx, n + 1), again: n > 0,
    group: name === "giving" ? (n ? GROUP_OF[planOf(ctx, n - 1)] : pm ? "deleg" : "city") : GROUP_OF[name],
    band: bandAt(n), bandWas: n ? bandAt(n - 1) : bandAt(n),
    set: name === "delegation" && (n >> 2) % 2 === 0 ? 1 : 0,
    flowers: pm || (am && n > 2), flowersFall: am && n === 2, hatFalls: pm && n === 0,
  };
}

// ---- the layout: W is in art pixels (a card's width / 2), H 76
const H = 76, FLOOR = 46;
const layoutOf = (W, band) => (band ? "band" : W >= 150 ? "full" : W >= 100 ? "mid" : "fam");
const PEOPLE = {
  girl: { c: "8", kid: true, long: true, hair: "h", fam: true }, gran: { c: "7", hair: "H", fam: true }, stranger: { c: "3", hair: "h", hat: true },
  oldman: { c: "w", hair: "H", hat: true }, brother: { c: "6", kid: true, hair: "h", hat: true, fam: true }, mother: { c: "5", long: true, hair: "h", fam: true },
  father: { c: "1", hair: "h", hat: true, fam: true }, n1: { c: "2", hair: "h", hat: true }, n2: { c: "4", hair: "h", hat: true }, n3: { c: "3", hair: "h", hat: true },
  w1: { c: "W", hair: "h", long: true, slim: true }, w2: { c: "4", hair: "h", long: true, slim: true },
};
// how far the second woman steps aside to spread the shawl
const SPREAD = (W) => clamp(Math.round(W * 0.215), 31, 42) - clamp(Math.round(W * 0.108), 16, 23);
// the spectators: k, x, row (0 back, 1 front), what they are
function crowdOf(W, mode, storm) {
  const at = (k, x, row = 1) => ({ k, x: Math.round(x), row, ...PEOPLE[k] });
  if (mode === "fam" || mode === "mid") {
    const gx = Math.round(W * 0.42), d = mode === "fam" ? 18 : 22;
    return [at("gran", gx - d), at("girl", gx), at("brother", mode === "fam" ? gx + d : gx + 42), ...(mode === "mid" ? [at("stranger", gx + d)] : [])].filter((p) => p.x >= 8 && p.x <= W - 8);
  }
  if (mode === "band") {
    // in a storm a place stays free at the end, for whoever brings the gifts
    const order = ["n1", "oldman", "gran", "girl", "stranger", "brother", "mother", "father", "n2"], n = order.length + (storm ? 1 : 0);
    return order.map((k, i) => at(k, ((i + 0.5) * W) / n));
  }
  const g = clamp(Math.round(W * 0.108), 16, 23), x0 = Math.round((W - 6 * g - SPREAD(W)) / 2);
  return [
    at("father", Math.max(15, x0 - g * 0.5), 0), at("n1", x0 + g * 0.5, 0), at("n2", x0 + g * 2.5, 0), at("mother", x0 + g * 4.5, 0), at("n3", Math.min(W - 15, x0 + 7 * g + SPREAD(W)), 0),
    ...["oldman", "gran", "girl", "stranger", "brother", "w1", "w2"].map((k, i) => at(k, x0 + g * i)),
  ];
}

// ---- the groups on the stage
// everybody of a group keeps the same distance to the others, also while they
// walk on or off: one shift for all, until the last is past the card's edge
const shiftOf = (S, xs) => S.W + 16 - Math.min(...xs);
const standAt = (S) => (S.env.storm ? 40 : FLOOR);
// the canopy over the back of the stage: its cloth's top, and where its posts
// stand; on a clear day there is none
function canopyOf(S) {
  const { env, mode, W } = S;
  if (!env.rain && !env.hot) return null;
  const y = mode === "band" ? 14 : mode === "fam" ? 8 : 2, foot = mode === "band" ? standAt(S) - 1 : env.storm ? 41 : mode === "fam" ? 42 : 34;
  return { y, foot, w: mode === "full" ? Math.min(W - 4, 150) : W - 4 };
}
// how the feather dancers look at a moment u of their dance: open to us, then
// the two lines turn and face each other, change places, turn round, open to
// us, face each other, go back, turn once about themselves and open again.
// own: the side the other line stands on at the start
const CREST_VIEWS = [[0.1, "f", 1], [0.13, "q", 1], [0.46, "s", 1], [0.485, "b", 1], [0.56, "s", -1], [0.585, "q", -1], [0.655, "f", -1], [0.68, "q", -1], [0.86, "s", -1], [0.885, "b", 1], [0.915, "s", 1], [0.94, "q", 1], [9, "f", 1]];
function crestView(u, left) {
  const [, view, dir] = CREST_VIEWS.find((v) => u < v[0]);
  return { view, face: (dir > 0) === left ? "r" : "l" };
}
// o: u (0 to 1 of the dance, or null: they stand), t, D (the dance's length),
// walk ("on" | "off"), w (0 to 1 of that walk), set
function groupItems(group, S, o = {}) {
  const { W, mode, env } = S, cx = Math.round(W / 2), fam = mode === "fam", few = mode === "mid", t = o.t || 0;
  const y = standAt(S), lean = env.wind ? 2 : 0, wet = env.rain, list = [], u = o.u, dance = u != null && u > 0 && u < 1, sh = env.cold ? "d" : null;
  const put = (k, i, x, yy, type, p) => list.push({ k, i, x, y: yy, sp: [type, p], group, op: 1 });
  if (group === "city") {
    const n = fam ? 3 : few ? 4 : 6, td = (u || 0) * (o.D || 0);
    for (let i = 0; i < n; i++) {
      const ph = (td / 1700 + i * 0.5 * (i % 2 ? 1 : -1) + 4) % 2, turn = dance && u > 0.06 && u < 0.93 && td % 6000 > 1300;
      const open = turn && ph < 1.2, face = turn ? (ph < 0.6 ? (i % 2 ? "l" : "r") : ph < 1.2 ? "f" : i % 2 ? "r" : "l") : "f";
      put("city", i, cx + (i - (n - 1) / 2) * 14, y, "small", { kind: "w", c: BRIGHT[i], c2: "W", shawl: sh || BRIGHT[(i + 3) % 8], basket: true, arms: env.wind ? "two" : "one", spread: open ? 2 : turn ? 1 : 0, face, lean, wet });
    }
  } else if (group === "line") {
    // one body: forward and back, a turn to the side, a wheel, a sway
    const n = fam ? 3 : few ? 6 : 8, v = dance ? u : 0, fwd = Math.round(Math.sin(span(v, 0, 0.3) * 4 * Math.PI) * 3), wheel = Math.sin(span(v, 0.42, 0.85) * 2 * Math.PI) * 0.9;
    const sway = dance && ((v > 0.3 && v < 0.42) || (v > 0.85 && v < 0.97)) ? (beat(t, 600) ? 1 : -1) : 0;
    for (let i = 0; i < n; i++) {
      const d = (i - (n - 1) / 2) * (8 + 6 * (o.open || 0));
      put("line", i, cx + d * Math.cos(wheel) + sway, y - 2 + fwd + d * Math.sin(wheel) * 0.25, "small", { kind: "w", c: BRIGHT[i % 8], c2: BRIGHT[i % 8], shawl: sh, arms: "down", spread: 0.4, face: v > 0.3 && v < 0.42 ? "l" : "f", lean: lean || sway, wet });
    }
  } else if (group === "deleg") {
    const flat = fam || mode === "band", pairs = fam ? 1 : few ? 2 : 3, gap = few ? 32 : 37, turns = Math.max(1, Math.round((o.D || 0) / 4600)), set = o.set == null ? S.set || 0 : o.set;
    for (let p = 0; p < pairs; p++) for (let s = 0; s < 2; s++) {
      // on a shallow floor they stay longer side by side and pass each other quickly
      const a0 = (u || 0) * turns * 2 * Math.PI + s * Math.PI, a = flat ? a0 - 0.36 * Math.sin(2 * a0) : a0, woman = s === 0, face = Math.cos(a) > 0 ? "l" : "r";
      put("deleg", p * 2 + s, cx + (p - (pairs - 1) / 2) * gap + Math.cos(a) * 11, y - (flat ? 2 : 4) + Math.sin(a) * (flat ? 3 : 6), "small", woman
        ? { kind: "w", c: DELEG[set][p][0], c2: "W", shawl: sh || DELEG[set][p][1], arms: "skirt", spread: dance ? 2 : 1, face, lean, wet }
        : { kind: "m", c: set ? "n" : "W", c2: "W", arms: "hat", shawl: sh, leg: dance && beat(t, 260) ? 1 : 0, face, lean });
    }
  } else if (group === "crest") {
    const n = fam ? 2 : few ? 4 : 5, xs = fam ? [-17, 17] : few ? [-34, -14, 14, 34] : [-50, -31, -12, 24, 44], left = fam ? 1 : few ? 2 : 3;
    // the two lines change places, and later change back
    const go = ease(span(u || 0, 0.26, 0.46)), back = ease(span(u || 0, 0.68, 0.86)), swap = go - back, arc = Math.sin((swap > 0 && swap < 1 ? swap : 0) * Math.PI);
    for (let i = 0; i < n; i++) {
      const L = i < left, to = L ? xs[i] + (xs[n - 1] - xs[left - 1]) : xs[i] - (xs[left] - xs[0]);
      const ph = dance ? Math.floor((t + (L ? 0 : 450)) / 450) % 4 : 1, crouch = ph === 2 ? 3 : 0;
      put("crest", i, cx + mix(xs[i], to, swap), y - 1 + (env.storm ? (L ? -8 : 1) : L ? -6 : 4) * arc - (dance && ph === 0 ? 3 : 0), "crest", { arms: "out", shawl: sh, crouch, dip: crouch ? 1 : 0, tilt: lean, ...crestView(dance ? u : 0, L), leg: swap > 0 && swap < 1 ? beat(t + i * 90, 200) : ph === 0 ? 1 : 0 });
    }
  }
  const walk = o.walk && o.w != null, off = walk ? shiftOf(S, list.map((i) => i.x)) * (o.walk === "on" ? 1 - o.w : o.w) : 0, going = walk && o.w > 0 && o.w < 1;
  for (const d of list) {
    d.x = Math.round(d.x + off); d.y = d.z = Math.round(d.y);
    if (going) {
      const p = d.sp[1]; p.leg = beat(t + d.i * 90, 200); p.face = o.walk === "off" ? "r" : "l";
      if (d.k === "line") p.lean = lean;
      if (d.k === "crest") p.view = "s";
    }
  }
  return list.filter((d) => d.x < W + 15);
}
// the couples of the two delegations: skirt and shawl, all plain
const DELEG = [[["2", "5"], ["8", "3"], ["5", "1"]], [["7", "3"], ["4", "2"], ["6", "8"]]];
// the hands a dancer throws from: raised beside the head, or held out
const handsOf = (list) => list.filter((i) => i.sp[0] === "small").flatMap((i) => [[-6, -17], [6, -17], [-10, -12], [10, -12]].map(([dx, dy]) => ({ x: i.x + dx, y: i.y + dy })));
// the eyes and the mouth of somebody small, as a box, with a little room
const faceBox = (i) => { const p = i.sp[1], t = i.y - 13 + (p.crouch || 0); return [i.x - 1.5, t + 1.5, i.x + 1.5, t + 4]; };
// The way of each gift from a hand on the stage to its catcher: the longest one
// that passes over nobody's face. Found once for a scene and then kept.
const WAYS = new WeakMap();
// wide: it may come down a little beside the middle of a hat or the shawl.
function wayOf(S, i, gift, b, g, list, wide) {
  if (!WAYS.has(S)) WAYS.set(S, {});
  const known = WAYS.get(S); if (known[i]) return known[i];
  const faces = [...g, ...list.filter((q) => ["band", "presiding", "helper"].includes(q.k))].map(faceBox), rows = THINGS[gift] || THINGS.loaf, hw = rows[0].length / 2 + 0.2, hh = rows.length / 2 + 0.7;
  const bend = S.env.wind && /banana|hand/.test(gift) ? 10 : 0, y1 = b.y;
  let best = null, score = -1e9;
  handsOf(g).forEach((from, n) => {
    for (const off of wide ? [0, 4, -4] : [0]) for (const side of bend ? [10, 7, 13, 4] : [0, 7, -7]) for (const late of [1, 1.6, 2.4, 3.6]) for (let arc = 31; arc > 5; arc -= 5) {
      const x1 = b.x + off, way = (u) => [mix(from.x, x1, 1 - (1 - u) ** late) + side * Math.sin(Math.PI * u), mix(from.y, y1, u) - arc * 4 * u * (1 - u)];
      // no face first; then a high arc, a catcher some way off, another thrower each time
      let v = arc * 0.6 - Math.abs(Math.abs(from.x - x1) - 24) * 0.25 - (late - 1) * 2 - Math.abs(off) - (bend ? 0 : Math.abs(side) * 0.4) - (((n >> 2) + i) % 3) * 2;
      for (let k = 0; k <= 50 && v > score; k++) { const [x, y] = way(k / 50); if (y < 4) v -= 4; if (faces.some((f) => x + hw > f[0] && x - hw < f[2] && y + hh > f[1] && y - hh < f[3])) v -= 100; }
      if (v > score) { score = v; best = way; best.off = off; }
    }
  });
  return (known[i] = best || ((u) => [b.x, mix(20, y1, u)]));
}
// where the helpers stand with their baskets: beside the group and a step
// further back, so that they hide nobody and no sunshade is before their faces
const besideOf = (g) => { const xs = g.map((d) => d.x); return [Math.min(...xs) - 14, Math.max(...xs) + 13]; };
const helperItems = (S, i, x, y, moving, face, t) => [
  { k: "helper", i, x, y, z: y, sp: ["small", { kind: "m", c: "&", c2: "W", arms: "carry", leg: moving ? beat(t, 170) : 0, face, shawl: S.env.cold ? "d" : null }], op: 1 },
  thing("hbasket", "basket", x, y - 4, y + 0.5, { i }),
];

// ---- the parts every day scene shares
// the two bands: white shirts and brown trousers, or sand and grey
const BANDS = [{ c: "d", c2: "w" }, { c: "B", c2: "W" }], SWAP = 4200;
function bandItems(t, S) {
  const { W, mode } = S, cx = Math.round(W / 2);
  if (mode === "fam") return [];
  const horns = mode === "mid" ? ["tuba"] : mode === "band" ? (W >= 185 ? ["trumpet", "tuba"] : ["tuba"]) : ["trumpet", "clar", "tuba", "drum", "trumpet"];
  const place = (i) => (mode === "mid" ? cx + 33 : mode === "band" ? W - 13 - (horns.length - 1 - i) * 17 : cx - 36 + i * 18), y = mode === "band" ? standAt(S) - 1 : mode === "mid" ? 32 : S.env.storm ? 26 : 27;
  const row = (no, off, moving) => horns.map((horn, i) => ({ k: "band", no, i, x: Math.round(place(i) + off), y: y - (beat(t + (S.idle || 0) + i * 150, moving ? 200 : 600) ? 1 : 0), z: mode === "band" ? y - 1 : 20, sp: ["band", { ...BANDS[no], horn, leg: moving ? beat(t + i * 90, 200) : 0 }], op: 1, horn, moving })).filter((b) => b.x > -14 && b.x < W + 14);
  if (S.bandWas === S.band || S.bandWas == null || t >= SWAP) return row(S.band || 0, 0, false);
  // one band walks off on the left while the other walks on from the right
  const u = t / SWAP, far = W + 30;
  return [...row(S.bandWas, -far * u, true), ...row(S.band, far * (1 - u), true)];
}
// notes rise from the wind instruments, and only while their players stand
function noteItems(t, band, from, to, every) {
  const horns = band.filter((b) => !b.moving && b.horn !== "drum"), res = [];
  if (!horns.length) return res;
  for (let u = from, i = 0; u < to; u += every, i++) {
    const a = (t - u) / 1500; if (a < 0 || a >= 1) continue;
    const b = horns[i % horns.length];
    res.push({ k: "note", i, x: Math.round(b.x + (b.horn === "tuba" ? 6 : b.horn === "clar" ? 5 : 9) + (i % 2 ? 4 : -4) * a), y: Math.round(b.y - (b.horn === "tuba" ? 15 : 10) - 9 * a), z: 21, sp: ["note", i % 3], op: a < 0.2 ? a * 5 : 1 - (a - 0.2) / 0.8, from: b.horn });
  }
  return res;
}
// her seat at the stage's side, where she stays all day
function presidingItems(t, S, opening) {
  const { W, mode, env } = S, fam = mode === "fam";
  if (fam && !opening) return [];
  // (under the canopy where there is one)
  const cx = Math.round(W / 2), roof = canopyOf(S), seat = fam ? { x: -14, y: 44 } : mode === "band" ? { x: Math.round(W / 9), y: standAt(S) - 2 } : roof ? { x: Math.max(14, cx - 64), y: 32 } : { x: Math.max(10, cx - (mode === "mid" ? 52 : 66)), y: 33 };
  let x = seat.x, y = seat.y, arms = "down", moving = false, sit = !fam, face = "f";
  if (opening) {
    const go = span(t, 800, 3200), back = span(t, 8400, 11000), fy = standAt(S);
    x = mix(seat.x, cx, go - back); y = mix(seat.y, fy, go - back);
    moving = (go > 0 && go < 1) || (back > 0 && back < 1); sit = !fam && (t < 800 || back >= 1); face = moving ? (back ? "l" : "r") : "f";
    if (t > 3600 && t < 7800) arms = "greet";
  }
  const res = [{ k: "presiding", x: Math.round(x), y: Math.round(y), z: Math.round(y), sp: ["small", { kind: "w", c: "5", c2: "5", shawl: env.cold ? "d" : "W", arms, leg: moving ? beat(t, 250) : 0, spread: 0, crouch: sit ? 3 : 0, face }], op: 1, arms }];
  if (!fam) res.unshift({ k: "bench", x: seat.x, y: seat.y - 2, z: seat.y - 2, sp: ["thing", "bench"], op: 1 });
  return res;
}
// flower heads, the dropped feather and a hat on the stage's floor: they stay
// where they fell; a = ms since they began to fall (null: they lie there)
const FALLEN = [[-46, 40, "flower"], [-14, 42, "flower2"], [14, 42, "flower"], [42, 43, "flower2"]];
// in a storm all of it lies further back, clear of the stands' roof
const lieAt = (S, y) => (S.env.storm ? Math.round(31 + (y - 40) * 0.9) : y);
function floorItems(S, t) {
  const { W, marks } = S, res = [], cx = Math.round(W / 2);
  const lay = (k, i, x, y0, name, t0, from) => {
    const y = lieAt(S, y0);
    if (x < 6 || x > W - 6) return;
    if (t0 == null) { res.push({ k, i, x, y, z: 1, sp: ["thing", name], op: 1 }); return; }
    const u = (t - t0) / 1100; if (u < 0) return;
    const v = Math.min(1, u);
    res.push({ k, i, x: Math.round(mix(from.x, x, v) + (k === "dropped" ? Math.sin(v * 9) * 3 * (1 - v) : 0)), y: Math.round(mix(from.y, y, k === "dropped" ? v : v * v)), z: v < 1 ? 48 : 1, sp: ["thing", name], op: 1, falls: v < 1 });
  };
  FALLEN.forEach(([at, y, n], i) => {
    // (from the baskets' edges, so that none falls over a face)
    const dx = S.mode === "fam" ? [-27, -8, 8, 23][i] : S.mode === "mid" ? Math.min(at, 28) : S.mode === "band" && W < 185 ? Math.max(at, -28) : at;
    if (marks.flowers) lay("fallen", i, cx + dx, y, n);
    else if (S.flowersFall) lay("fallen", i, cx + dx, y, n, 5400 + i * 500, { x: cx + (S.mode === "fam" ? clamp(dx, -21, 21) : S.mode === "mid" ? clamp(dx, -27, 27) : clamp(dx, -42, 42)), y: standAt(S) - 17 });
  });
  const fx = cx - (S.mode === "mid" || S.mode === "fam" ? 0 : 6);
  if (marks.feather) lay("dropped", 0, fx, 41, "feather"); else if (S.featherFalls) lay("dropped", 0, fx, 41, "feather", S.featherFalls, { x: fx + 1, y: 24 });
  if (marks.hat) lay("stagehat", 0, cx + 60, 40, "hat");
  return res;
}

// ---- the stands
// who has a sunshade: a few on a warm day, all over the stands in the heat.
// held: the side of the hand that holds its pole, for those who need only the
// other one later; planted: the side where it stands in the ground beside them
function shadesOf(S) {
  const { env, mode } = S, hot = env.hot;
  if (!env.warm && !hot) return { held: {}, planted: {} };
  if (mode === "full") return { held: { father: -1, n3: 1, ...(hot ? { stranger: 1 } : {}) }, planted: hot ? { gran: 1, w2: 1 } : {} };
  if (mode === "band") return { held: { father: 1, stranger: 1, ...(hot ? { gran: -1 } : {}) }, planted: {} };
  return { held: { gran: -1, ...(hot && mode === "mid" ? { stranger: 1 } : {}) }, planted: {} };
}
const FANNERS = { full: ["oldman", "n2", "w2"], band: ["oldman", "mother", "n2"], mid: ["brother"], fam: ["brother"] };
// where the hand with an umbrella is: lower before the middle of the stage
const umbrellaHand = (S, p) => { const h = handAt(p, umbrellaSide(p.who), "mid"); if (Math.abs(p.x - S.W / 2) < 62) h.y = Math.max(h.y, 61); return h; };
const umbrellaSide = (who) => (who === "brother" || who === "father" || who === "n1" ? -1 : 1);
const CAPES = { girl: "3", gran: "6", oldman: "4", stranger: "6", w1: "3", w2: "4", n1: "3", n2: "4", mother: "6", n3: "6" };
const CAPED = ["girl", "w1", "w2", "gran", "oldman", "stranger", "n1"];
// (in two rows an umbrella from the back row would sit on a hood of the front
// one, so that there only those with a free place beside them have one)
const inCape = (S, who) => (S.env.storm ? who !== "brother" && who !== "father" : S.env.rain && (CAPED.includes(who) || (S.mode === "full" && (who === "n2" || who === "mother"))));
// the people in the stands, in the weather's clothes; how[k] = { L, R, front, look, stand, dx, noHat }
function crowdItems(S, how = {}) {
  const { W, mode, env, marks } = S, shades = shadesOf(S);
  return crowdOf(W, mode, env.storm).map((p) => {
    const h = how[p.k] || {};
    const o = { c: p.c, hair: p.hair, kid: p.kid, slim: p.slim, long: p.long, hat: p.hat && !h.noHat && !(p.k === "n3" && marks.hat), front: h.front, look: h.look, L: h.L, R: h.R, stand: h.stand };
    if (inCape(S, p.k)) { o.cape = CAPES[p.k]; o.hat = o.long = false; }
    if (env.cold) o.blanket = ["L", "d", "B", "D"][(p.x + p.row) % 4];
    if (env.snow) o.snow = true;
    return { k: "spec", who: p.k, x: p.x + Math.round(h.dx || 0), y: H - (p.row ? 0 : env.storm ? 4 : 6), z: p.row ? 80 : 70, sp: ["spec", o], op: 1, row: p.row, shade: shades.held[p.k] || 0, planted: shades.planted[p.k] || 0, home: p.x };
  });
}
// heights of a spectator's head top and hands, in layout coordinates
const headTop = (p) => p.y - (p.sp[1].kid ? 17 : 20) - (p.sp[1].stand || 0);
const handAt = (p, side, mode = "up") => {
  const o = p.sp[1], bw = o.kid || o.slim ? 5 : 6, ht = headTop(p), sh = ht + 8;
  return mode === "up" ? { x: p.x + side * (bw + 2), y: ht - 2 } : mode === "reach" ? { x: p.x + side * (bw + 6), y: sh + 3 } : mode === "hold" ? { x: p.x + side * 3, y: sh + 4 } : mode === "lap" ? { x: p.x + side * 4, y: sh + 11 } : mode === "hat" ? { x: p.x + side * (bw + 2), y: ht + 1 } : { x: p.x + side * (bw + 3), y: ht + 3 };
};
const setHand = (p, side, x, y) => { p.sp[1][side < 0 ? "L" : "R"] = { x: Math.round(x - p.x), y: Math.round(y - p.y) }; };
// a hand on its way from the lap (u 0, hidden before the body) to a place (u 1)
function lift(p, side, u, mode = "up") {
  const a = handAt(p, side, "lap"), b = typeof mode === "string" ? handAt(p, side, mode) : mode, v = ease(u), pos = { x: mix(a.x, b.x, Math.min(1, v * 1.6)) + side * 5 * Math.sin(Math.PI * v), y: mix(a.y, b.y, v) };
  if (Math.abs(pos.x - p.x) > 6 || pos.y < headTop(p) + 1) setHand(p, side, pos.x, pos.y);
  return pos;
}
const thing = (k, n, x, y, z = 90, more = {}) => ({ k, thing: n, x: Math.round(x), y: Math.round(y), z, sp: ["thing", n], op: 1, ...more });
// behind its holder while it comes up from the lap or goes down into it
const zOf = (p, u) => (u >= 1 ? p.z + 2 : p.z - 0.5);

// One thing going along a row of people from hand to hand, each STEP ms:
// taken at the giver's side, over the head in both hands, to the next one's
// side, where both hold it a moment. The last one keeps it over the head, or
// (hat) has it on. start: where the first one takes it. Returns its place.
function passAlong(row, f, start, hat) {
  if (f < 0) return null;
  const n = row.length, j = Math.min(n - 1, Math.floor(f)), v = Math.min(1, f - j), p = row[j], next = row[j + 1], prev = row[j - 1];
  const between = (a, b) => ({ x: (a.x + b.x) / 2, y: (headTop(a) + headTop(b)) / 2 + 3 });
  const A = prev ? between(prev, p) : start, top = headTop(p) - (hat ? 8 : 6), Z = next ? between(p, next) : { x: p.x, y: hat ? headTop(p) - 1 : top };
  const w = ease(span(v, 0.16, 0.84)), mid = (A.y + Z.y) / 2, x = mix(A.x, Z.x, w), y = mix(A.y, Z.y, w) - (next ? Math.max(0, mid - top) * 4 * w * (1 - w) : 0);
  const sIn = Math.sign(A.x - p.x) || 1, sOut = -sIn;
  if (w < 0.72 || !next) setHand(p, sIn, x + sIn * 3, y + 1);
  if (w > 0.3) setHand(p, sOut, x + sOut * 3, y + 1);
  if (prev && v < 0.16) setHand(prev, sOut, x - sOut * 3, y + 1);
  if (next && v > 0.5) setHand(next, sIn, Z.x + sOut * 3, Z.y + 1);
  return { x, y, who: p.who, done: f >= n };
}

// strong wind: a hat leaves a head, is caught further along and goes back from
// hand to hand to the one it belongs to
function hatRun(S, people, t) {
  const row = people.filter((p) => p.row === 1).sort((a, b) => a.x - b.x), i = row.findIndex((p) => p.sp[1].hat), c = Math.min(row.length - 1, i + 5);
  const a = t - 2200, fly = 1500, step = 620;
  if (i < 0 || c <= i || a < 0 || a >= fly + step * (c - i + 1)) return [];
  const own = row[i], far = row[c], from = { x: own.x, y: headTop(own) - 1 }, to = { x: far.x - 8, y: headTop(far) - 4 };
  own.sp[1].hat = false;
  if (a < fly) {
    const u = a / fly;
    if (u < 0.35) setHand(own, 1, own.x + 8, headTop(own) - 3);
    if (u > 0.45) setHand(far, -1, to.x, to.y + 1);
    return [thing("blown", "hatBig", mix(from.x, to.x, u), mix(from.y, to.y, u) - 8 * 4 * u * (1 - u) * (1 - 0.4 * u), 95, { air: true })];
  }
  const r = passAlong(row.slice(i, c + 1).reverse(), (a - fly) / step, to, true);
  return [thing("blown", "hatBig", r.x, r.y, 95, { hand: r.who })];
}

// the weather's extras over a day scene: the canopies, sunshades, fans, a
// water seller on the steps, umbrellas, a hat in the wind, breath
// o: len, giving, band
function extras(S, t, crowd, o) {
  const { W, mode, env } = S, res = [], cx = Math.round(W / 2);
  const over = canopyOf(S);
  if (over) res.push({ k: "roof", x: cx, y: over.y, z: 17, sp: ["roof", { w: over.w, h: over.foot - over.y + 1 }], op: 1 });
  if (env.storm) res.push({ k: "rearRoof", x: cx, y: 42, z: 66, sp: ["roof", { w: W, h: 27, solid: true }], op: 1 });
  const fanU = o.giving || env.wind ? 0 : Math.min(span(t, 500, 1100), 1 - span(t, o.len - 1200, o.len - 600));
  crowd.forEach((p, i) => {
    const q = p.sp[1];
    if (p.planted) res.push({ k: "sunshade", who: p.who, x: p.home + (p.who === "w2" ? Math.round(SPREAD(W) / 2) : p.planted * 10), y: 59, z: 74, sp: ["umbrella", { c: ["8", "5", "2", "7"][(i + 1) % 4], how: "open", pole: 17 }], op: 1, in: "ground" });
    if (env.rain && !q.cape && !env.storm) {
      const side = umbrellaSide(p.who), h = umbrellaHand(S, p), how = o.giving ? turnedAt(t, i) : "open";
      setHand(p, side, h.x, h.y);
      res.push({ k: "umbrella", who: p.who, x: h.x, y: h.y, z: p.z + 1, sp: ["umbrella", { c: { father: "6", brother: "1", n3: "7", n2: "4" }[p.who] || "5", how }], op: 1, turned: how === "up" });
    } else if (p.shade) {
      // on its pole, in one hand, beside the head
      const h = handAt(p, p.shade, "mid");
      setHand(p, p.shade, h.x, h.y);
      res.push({ k: "sunshade", who: p.who, x: h.x, y: h.y, z: p.row ? 74 : p.z - 0.2, sp: ["umbrella", { c: ["8", "5", "2", "7"][i % 4], how: "open", pole: 4 }], op: 1, in: "hand" });
    } else if (env.hot && fanU > 0 && FANNERS[mode].includes(p.who)) {
      const h = lift(p, 1, fanU, "mid"), sw = beat(t + i * 130, 280);
      res.push({ k: "fan", who: p.who, x: Math.round(h.x + (sw ? -2 : 1)), y: Math.round(h.y - 4), z: zOf(p, fanU), sp: ["thing", sw ? "leafL" : "leaf"], op: 1 });
    }
  });
  if (env.hot && !o.giving && o.water !== 0) {
    // he comes along the steps between the rows, head and shoulders over the
    // front one, a tray of water on one hand (not at the opening, where he would
    // pass before her who presides); gone before bread is handed down
    const u = span(t, 1000, o.water || o.len - 1000), x = mix(W + 16, -22, u);
    if (u > 0 && u < 1) {
      const p = { k: "water", x: Math.round(x), y: 74 - beat(t, 260), z: 75, sp: ["spec", { stand: 10, c: "t", hair: "h", hat: true, front: true, L: null, R: null }], op: 1, row: 0 };
      setHand(p, 1, p.x + 11, p.y - 24); res.push(p, thing("tray", "tray", p.x + 13, p.y - 28, 75.5));
    }
  }
  if (env.wind && !env.rain && !o.giving) res.push(...hatRun(S, crowd, t));
  if (env.cold) for (const b of o.band || []) if (b.horn === "tuba" && !b.moving && beat(t, 900)) res.push({ k: "breath", x: b.x + 12, y: b.y - 15, z: 96, sp: ["puff", {}], op: 0.9 });
  return res;
}
// an umbrella turns over in steps: pulled in, then a bowl; and back at the end
function turnedAt(t, i) {
  const a = t - 4700 - (i % 5) * 200, b = t - 19400 - (i % 5) * 200;
  return b > 360 ? "open" : b > 0 ? "half" : a > 360 ? "up" : a > 0 ? "half" : "open";
}
// while a dance goes on they watch, and some clap
function clapping(S, crowd, t, len) {
  if (t < 1500 || t > len - 1500 || S.env.wind) return;
  const p = crowd.find((q) => q.who === (S.mode === "full" ? "w1" : S.mode === "fam" ? "girl" : "girl"));
  if (!p || p.sp[1].L || p.sp[1].R || t % 5200 > 2600) return;
  const in2 = beat(t, 260) ? 1 : 5; setHand(p, -1, p.x - in2, headTop(p) - 5); setHand(p, 1, p.x + in2, headTop(p) - 5);
}

// ---- the dances
// when things happen in a dance: enter, dance, bow, hand down, leave
function danceTimes(name, S) {
  const { env } = S, len = lenOf(name, env), on = env.snow ? 1500 : 0, start = on + 3600, gift = name === "crests" || name === "delegation", hot = name === "crests" && env.hot;
  const bow = name === "crests" ? (hot ? 10800 : 12700) : 12000, leave = S.next === "giving" && !gift ? null : len - 3400;
  return { len, on, start, end: gift ? bow - 200 : leave ? leave - 300 : len - 400, bow: gift ? bow : null, give: gift ? bow + (name === "crests" ? 1900 : 1500) : null, leave, hot };
}
function danceScene(S, t, name) {
  const { W, env } = S, T = danceTimes(name, S), group = GROUP_OF[name], band = bandItems(t, S), cx = Math.round(W / 2);
  if (name === "crests" && !S.marks.feather) S = { ...S, featherFalls: Math.round(T.start + 0.53 * (T.end - T.start)) };
  const list = [...band, ...presidingItems(t, S), ...floorItems(S, t)], crowd = crowdItems(S), D = T.end - T.start;
  clapping(S, crowd, t, T.give ? T.give - 1500 : T.len);
  {
    let g;
    if (t < T.start) g = groupItems(group, S, { t, walk: "on", w: span(t, T.on, T.start) });
    else if (T.leave && t >= T.leave) g = groupItems(group, S, { t, walk: "off", w: span(t, T.leave, T.len - 200) });
    else g = groupItems(group, S, { t, u: span(t, T.start, T.end), D });
    if (T.bow && t > T.bow && t < T.bow + 1800) for (const d of g) {
      const a = t - T.bow, p = d.sp[1];
      if (d.sp[0] === "crest") { if (a < 300 || a > 1500) { p.dip = 2; p.crouch = 1; } else d.sp[1] = { down: true, shawl: p.shawl, tilt: [-3, 0, 3, 0][Math.floor((a - 300) / 260) % 4] }; }
      else if (a > 150 && a < 1250) { p.bow = 1; p.arms = p.kind === "m" ? "hat" : "skirt"; }
    }
    if (T.give) list.push(...handDown(S, t, g, crowd, T));
    if (T.hot && t > T.give + 3900) list.push(...restInShade(t, g, T, cx, S.mode === "fam"));
    for (const d of g) d.z = d.y;
    list.push(...g);
  }
  // in snow somebody sweeps the floor before the dancers come on
  if (env.snow) { const x = W + 18 - t * 0.048; if (x > -16 && x < W + 15) list.push({ k: "sweeper", x: Math.round(x), y: 47, z: 47, sp: ["small", { kind: "m", c: "B", c2: "5", arms: "broom", leg: beat(t, 260), shawl: "d", face: "r", flip: true }], op: 1 }); }
  list.push(...crowd, ...extras(S, t, crowd, { len: T.len, band, water: T.bow && T.bow - 200 }), ...noteItems(t, band, S.band === S.bandWas ? 900 : SWAP + 200, T.len - 1600, 1300));
  return { list };
}
// A dance is finished only when something has been given: after the bow a
// helper comes with a basket, two of the dancers take bread from it, go to the
// stage's edge and hand it down to two of the spectators.
const GIVE_TO = { fam: [["gran", 1], ["brother", 1]], full: [["stranger", -1], ["w1", 1]], mid: [["gran", 1], ["stranger", -1]], band: [["gran", 1], ["stranger", -1]] };
function handDown(S, t, g, crowd, T) {
  const res = [], a = t - T.give, to = GIVE_TO[S.mode].map(([k, side]) => ({ p: crowd.find((q) => q.who === k), side })).filter((q) => q.p), y = standAt(S) + 3;
  if (a < -1900 || !to.length) return res;
  // in the storm the bread goes along the row under the stands' roof
  if (S.env.storm) {
    alongRow(S, t, crowd, res, to.map((q, n) => [q.p.who, T.give + 600 + n * 1100, "loaf"]).sort((q, r) => q[1] - r[1]), [T.give - 700, T.give + 500, T.give + 3000, T.give + 4500]);
    if (a > 0 && a < 3600) for (const d of g) if (d.sp[0] === "crest" || d.sp[1].kind === "w") d.sp[1].arms = "out";
    return res;
  }
  // he stands in a gap between two dancers, the nearest one that is wide enough
  const mid = to.reduce((s, q) => s + q.p.x + q.side * 9, 0) / to.length, xs = g.map((d) => d.x).sort((p, q) => p - q);
  const gaps = xs.slice(1).map((x, i) => ({ x: (x + xs[i]) / 2, w: x - xs[i] })), wide = gaps.filter((q) => q.w >= 20);
  const spot = (wide.length ? wide : gaps).sort((p, q) => Math.abs(p.x - mid) - Math.abs(q.x - mid))[0], hx = Math.round(S.mode === "fam" && g.length === 2 && spot.w < 30 ? xs[1] + 22 : spot ? spot.x : mid), far = S.W + 16 - hx, out0 = T.hot ? T.give + 4200 : T.leave, out1 = span(t, out0, out0 + 3200), in1 = span(a, -1900, -100);
  const x = Math.round(hx + far * (1 - in1) + far * out1), going = (in1 > 0 && in1 < 1) || out1 > 0;
  if (x < S.W + 15) res.push(...helperItems(S, 0, x, y - 6, going, going ? (out1 ? "r" : "l") : "f", t));
  const taken = [];
  to.forEach(({ p, side }, n) => {
    const d = g.filter((q) => !taken.includes(q) && (q.sp[0] === "crest" || q.sp[1].kind === "w")).sort((q, r) => Math.abs(q.x - p.x - side * 9) - Math.abs(r.x - p.x - side * 9))[0];
    if (!d || a < 0 || t >= (T.leave || Infinity)) return;
    taken.push(d);
    const home = { x: d.x, y: d.y }, at = { x: hx + (n ? 9 : -9), y: y - 2 }, edge = { x: p.x + side * 9, y }, go = span(a, 0, 700), on = span(a, 1000, 1800), back = span(a, 3000, 3800);
    const w = back ? [edge, home, back] : on ? [at, edge, on] : [home, at, go], q = d.sp[1], moving = [go, on, back].some((u) => u > 0 && u < 1);
    if (a < 3800) {
      d.x = Math.round(mix(w[0].x, w[1].x, w[2])); d.y = Math.round(mix(w[0].y, w[1].y, w[2]));
      q.leg = moving ? beat(t, 180) : 0; q.spread = 0; q.face = moving ? (w[1].x < w[0].x ? "l" : "r") : "f"; q.view = moving ? "s" : "f"; q.crouch = 0; q.dip = 0;
      const bend = a > 1900 && a < 2900; if (bend) q.crouch = 3;
      q.arms = bend ? "low" : a < 700 || a > 2900 ? "down" : a < 1000 ? "reach" : "carry";
    }
    // the bread: in the dancer's hands, in both, then down into the lap
    const loaf = S.env.rain ? "wrap" : "loaf", low = { x: edge.x, y: edge.y + 2 }, up = ease(span(a, 1500, 1900));
    if (a >= 800 && a < 2600) res.push(thing("down", loaf, a < 1900 ? d.x : low.x, a < 1900 ? d.y - 6 : mix(d.y - 2, low.y, span(a, 1900, 2150)), 84, { i: n, held: a > 2200 ? "both" : "giver" }));
    if (a > 1500 && a < 2600) lift(p, side, up, { x: low.x, y: low.y + 2 });
    else if (a >= 2600 && a < 3400) { const u = 1 - span(a, 2700, 3400), h = lift(p, side, u, { x: low.x, y: low.y + 2 }); res.push(thing("down", loaf, h.x, h.y - 2, zOf(p, u), { i: n, held: p.who })); }
  });
  return res;
}
// in the heat the feather dancers go into the canopy's shade, take the crests
// off and sit down in steps, and get up again the same way
function restInShade(t, g, T, cx, fam) {
  const res = [], a = t - T.give - 3900, z = T.leave - t, n = g.length, famY = fam ? 41 : 35;
  g.forEach((d, i) => {
    const x = Math.round(cx + (i - (n - 1) / 2) * 22 - 4), y = famY, late = i * 90;
    if (t >= T.leave) { const w = (t - T.leave) / (T.len - 200 - T.leave); d.y = y; d.x = Math.round(x + w * (2 * cx + 20 - (cx - ((n - 1) / 2) * 22 - 4))); return; }
    const go = span(a, 0, 1200), s = go < 1 ? 0 : Math.min(3, Math.floor((a - 1200 - late) / 260) + 1, Math.floor((z - 250 - late) / 260) + 1);
    d.x = Math.round(mix(d.x, x, go)); d.y = Math.round(mix(d.y, y, go));
    if (s <= 0) { d.sp[1].leg = go < 1 ? beat(t, 220) : 0; d.sp[1].face = go < 1 ? "l" : "f"; d.sp[1].view = go < 1 ? "s" : "f"; return; }
    // 1: the crest lifted off in both hands; 2: set down beside, knees bent; 3: seated
    d.sp = ["small", { kind: "m", c: "W", c2: d.sp[1].shawl || "W", arms: s === 1 ? "carry" : s === 2 ? "reach" : "down", crouch: s === 1 ? 0 : s === 2 ? 2 : 4 }]; d.sitting = s === 3;
    res.push({ k: "resting", i, x: d.x + (s === 1 ? 7 : 10), y: y - (s === 1 ? 5 : 0), z: y - 1, sp: ["rest", {}], op: 1, step: s });
  });
  return res;
}

function openingScene(S, t) {
  const band = bandItems(t, S), list = [...band, ...presidingItems(t, S, true), ...floorItems(S, t)], crowd = crowdItems(S), len = LEN.opening;
  clapping(S, crowd, t > 7800 ? t : 0, len);
  list.push(...crowd, ...extras(S, t, crowd, { len, band, water: 0 }), ...noteItems(t, band, 3800, 8000, 420));
  return { list };
}

// in the storm: somebody comes along the front row with a basket (way: he
// comes from, is there, leaves, is gone), and each gift goes from hand to hand
// as far as the one who keeps it. gifts: who, when the first one takes it, what,
// and until when it stays up in his hands (without: he lowers it into his lap)
function alongRow(S, t, crowd, items, gifts, way) {
  const { W, env } = S, row = crowd.filter((p) => p.row === 1).sort((a, b) => b.x - a.x), step = 550, hx = row[0].x + 20;
  const gone = span(t, way[2], way[3]), x = Math.round(hx + (W + 20 - hx) * (1 - span(t, way[0], way[1]) + gone));
  let bearer = null;
  if (t > way[0] && gone < 1) {
    const moving = t < way[1] || gone > 0;
    bearer = { k: "bearer", x, y: H - (moving ? beat(t, 220) : 0), z: 81, sp: ["spec", { c: "W", hair: "h", front: true, blanket: env.cold ? "d" : null }], op: 1, row: 2 };
    setHand(bearer, 1, x + 5, H - 5); setHand(bearer, -1, x - 5, H - 5); crowd.push(bearer); items.push(thing("rowbasket", "big", x, H - 6, 82));
  }
  const meet = { x: (hx + row[0].x) / 2, y: headTop(row[0]) + 4 };
  for (const [k, t0, name, until] of gifts) {
    const j = row.findIndex((p) => p.who === k); if (j < 0 || t < t0 - 600 || t >= (until || Infinity)) continue;
    const n = env.rain && name === "loaf" ? "wrap" : name, id = `gift-${k}`;
    if (t < t0) { const u = ease(span(t, t0 - 600, t0 - 100)), px0 = mix(hx - 7, meet.x, u), y = mix(H - 10, meet.y, u); if (bearer) setHand(bearer, -1, px0 + 3, y + 1); if (u > 0.5) setHand(row[0], 1, meet.x - 3, meet.y + 1); items.push(thing(id, n, px0, y, 92, { gift: n, hand: "bearer" })); continue; }
    const r = passAlong(row.slice(0, j + 1), (t - t0) / step, meet), p = row[j], end = t0 + step * (j + 1);
    if (bearer && t - t0 < 0.16 * step) setHand(bearer, -1, meet.x + 3, meet.y + 1);
    if (until || !r.done) { items.push(thing(id, n, r.x, r.y, 92, r.done ? { gift: n, held: k, hand: k } : { gift: n, hand: r.who })); continue; }
    // down before him, out of our sight behind his back
    const y = mix(headTop(p) - 6, headTop(p) + 14, ease(span(t, end + 200, end + 1100)));
    p.sp[1].L = p.sp[1].R = null;
    if (y < headTop(p) + 14) { if (y < headTop(p) + 2) for (const q of [-1, 1]) setHand(p, q, p.x + q * 4, y + 1); items.push(thing(id, n, p.x, y, y > headTop(p) - 6 ? p.z - 0.5 : 92, { held: k })); }
  }
}

// ---- giving: bow, helpers, the throw, the catches, the girl, the old man
// how far a gift held at the chest has sunk into the lap of somebody who turns
// back to the stage at the moment end
const sinkOf = (t, end) => ease(span(t, end - 1100, end - 200)) * 14;
const FLIGHT = 1500;
// what flies when, and to whom (the last four fall into laps in the back row)
const FLIGHTS = [["father", 5200, "loaf"], ["shawl", 5400, "choc"], ["n1", 5650, "banana"], ["n3", 5900, "hand"], ["lap1", 6050, "loaf"], ["shawl", 6250, "loaf"], ["mother", 6450, "banana"], ["n2", 6650, "choc"], ["girl", 6900, null], ["lap2", 7150, "banana"], ["shawl", 7350, "banana"], ["lap3", 7550, "choc"], ["brother", 7700, "banana"], ["lap4", 8000, "loaf"]];
function givingScene(S, t) {
  const { W, mode, env } = S, cx = Math.round(W / 2), len = LEN.giving, storm = env.storm, off = len - 3400, lap = LAP[(S.gifts || 0) % 3], wrap = (n) => (env.rain && n === "loaf" ? "wrap" : n);
  const band = bandItems(t, S), list = [...band, ...presidingItems(t, S), ...floorItems(S, t)], items = [];
  // the dancers: bow, reach into the baskets, throw, and leave
  let g = [], left = 0;
  {
    // (the close line opens for the giving: everybody needs her arms)
    const open = storm ? 0 : ease(span(t, 1700, 2700)) - ease(span(t, 17000, 18100));
    g = groupItems(S.group, S, t > off ? { t, walk: "off", w: span(t, off, len - 200) } : { t, open });
    for (const d of g) {
      const p = d.sp[1];
      if (t > 500 && t < 1600) { p.bow = 1; if (d.k === "deleg" && p.kind === "m") p.arms = "hat"; }
      else if (t > 3400 && t < 5000) p.arms = d.i % 2 ? "reach" : "carry";
      else if (!storm && t >= 5000 && t < 9800) { p.arms = (t + d.i * 170) % 900 < 260 && t < 8600 ? "raise" : "out"; p.spread = p.kind === "w" ? 1 : 0; }
    }
    // a man of the couples who needs his hands puts his hat on
    for (const d of g) if (d.k === "deleg" && d.sp[1].kind === "m" && d.sp[1].arms !== "hat") d.sp[1].hat = true;
    // helpers run on with baskets from both sides, and go again with them
    const beside = besideOf(groupItems(S.group, S, { open: storm ? 0 : 1 }));
    left = Math.max(beside[0], mode === "band" ? W / 9 + 16 : 9);
    for (const i of [0, 1]) {
      if (i === 0 && (mode === "mid" || mode === "fam")) continue;
      const x = clamp(beside[i], mode === "band" ? W / 9 + 16 : 9, W - 9), side = i ? 1 : -1, away = storm ? 5200 : i ? 9800 : 11800, far = i ? W + 16 - x : x + 16, u = t < away ? 1 - span(t, 2200, 3600) : span(t, away, away + 1800), y = standAt(S) - 3;
      if (u < 1) list.push(...helperItems(S, i, Math.round(x + side * far * u), y, u > 0, u > 0 ? ((t < away) === (i === 1) ? "l" : "r") : "f", t));
    }
  }
  // the stands: first how everybody sits or stands, then the hands
  const how = {}, dx = ease(span(t, 2900, 4500)) * (1 - ease(span(t, 18800, 20300))) * (storm ? 0 : SPREAD(W)), up3 = (a, b, n) => Math.round(Math.min(span(t, a, a + 500), 1 - span(t, b, b + 500)) * n);
  const landed = storm ? 11600 : 8400, seenAt = landed + 500; // she lowers it before her, then turns round with it
  how.w2 = { dx };
  how.girl = { stand: t < landed ? up3(5300, 99999, 1) : up3(landed - 400, 19300, 3) || 0, front: t >= seenAt && t < 19700, look: t < 13200 ? "down" : null };
  how.gran = { front: t > 13300 && t < 19900 };
  how.stranger = { front: t > 16200 && t < 20100 };
  how.brother = { front: t > (storm ? 12300 : 8900) && t < 20300 };
  how.oldman = { stand: up3(13400, 19400, 1), front: t > 16000 && t < 19800, noHat: t > 16100 && t < 18900 };
  const crowd = crowdItems(S, how), at = (k) => crowd.find((p) => p.who === k);
  const girl = at("girl"), gran = at("gran"), str = at("stranger"), bro = at("brother"), old = at("oldman"), w1 = at("w1"), w2 = at("w2");
  const low = (i) => 18500 + i * 130;
  const bowl = {}; // where each gift of the air comes down: a place, and what lies over it
  if (!storm) {
    // both hands up; the one with a gift in it stays up with it
    crowd.forEach((p, i) => {
      if (["girl", "w1", "w2", ...(env.rain ? [] : ["n1", "n2"])].includes(p.who)) return;
      const u0 = span(t, 5100 + (i % 4) * 130, 5600 + (i % 4) * 130), fl = FLIGHTS.find((q) => q[0] === p.who), umb = env.rain && !p.sp[1].cape, free = p.shade ? -p.shade : p.who === "brother" ? 1 : 0;
      if (umb) { const h = umbrellaHand(S, p); bowl[p.who] = { x: h.x, y: h.y - 12, z: p.z + 0.5, gone: low(i) }; return; }
      const end = fl ? low(i) : p.who === "oldman" ? 10600 : 11000, down = fl ? 1000 : 600;
      const u = Math.min(u0, 1 - span(t, end, end + down)), one = Math.min(u0, 1 - span(t, fl ? fl[1] + FLIGHT + 200 : end, (fl ? fl[1] + FLIGHT + 200 : end) + 500));
      if (p.who === "brother" && t > 8800) return;
      const keep = free || 1;
      if (one > 0 && !p.shade) lift(p, -keep, one);
      if (u > 0) { const h = lift(p, keep, u); bowl[p.who] = { x: h.x, y: h.y - 2, z: zOf(p, u), gone: end + down }; }
    });
    // two hats come off the heads and are held out upside down
    for (const k of ["n1", "n2"]) {
      const p = at(k); if (!p || env.rain) continue;
      // in both hands, over the head
      const d = k === "n1" ? 0 : 300, top = headTop(p), a = t - 4700 - d, z = t - 18500 - d, hands = (y) => { if (y < top + 2) for (const q of [-1, 1]) setHand(p, q, p.x + q * 7, y); };
      if (a < 0 || z > 2200) continue;
      p.sp[1].hat = false;
      if (a < 450) { const y = mix(top - 1, top - 4, a / 450); hands(y + 2); items.push(thing("hat", "hatBig", p.x, y, p.z + 2, { held: k })); }
      else if (z < 1000) { const y = mix(top - 4, top + 17, ease(span(z, 0, 1000))); hands(y + 1); bowl[k] = { x: p.x, y: y - 3, z: z < 0 ? p.z + 1.9 : p.z - 0.6, gone: 99999 }; items.push(thing("hatUp", "hatUp", p.x, y, z < 0 ? p.z + 2 : p.z - 0.5, { held: k })); }
      else if (z > 1200) { const u = ease(span(z, 1200, 2100)), y = mix(top + 21, top - 1, u); hands(y + 2); items.push(thing("hat", "hatBig", p.x, y, p.z - 0.5 + (u > 0.95 ? 3 : 0), { held: k })); }
    }
    // the shawl comes up from the lap between the two women, the second steps
    // aside with her end, and it goes back the same way with what fell in
    if (w1 && w2) {
      const u = Math.min(span(t, 2300, 2900), 1 - span(t, 20300, 21300));
      if (u > 0) {
        const top = headTop(w1) + 1 + Math.round((1 - ease(u)) * 24), a = w1.x + 9, b = w2.x - 9, w = b - a + 1;
        setHand(w1, 1, a, top + 1); setHand(w2, -1, b, top + 1); if (u < 0.3) { w1.sp[1].R = null; w2.sp[1].L = null; }
        const sag = Math.round(2 + Math.min(4, w / 8));
        items.push({ k: "shawl", x: a, y: top, z: 78, x2: b, sp: ["shawl", { w, sag }], op: 1, open: dx > 15 });
        bowl.shawl = { x: (a + b) / 2, y: top + sag - 2, z: 77, w, gone: 21300 };
      }
    }
    crowd.filter((p) => p.row === 0 || mode === "mid" || mode === "fam").forEach((p, i) => { bowl[`lap${i + 1}`] = { x: p.x + (i % 2 ? 4 : -4), y: 68, z: 60, gone: 0 }; });
  }
  // the first dancer takes a small basket from the helper's big one, steps to
  // the stage's edge, hands it down (both hold it a moment) and goes back
  const hd = g.find((d) => d.i === 0 && d.sp[0] === "small");
  if (!storm && old && hd && t > 10000 && t < 18600) {
    const home = { x: hd.x, y: hd.y }, helper = { x: left + 9, y: FLOOR }, there = { x: Math.max(9, old.x + 1), y: FLOOR + 3 }, go = span(t, 10000, 10900), on = span(t, 11500, 12900), back = span(t, 16300, 18100);
    const w = back ? [there, home, back] : on ? [helper, there, on] : [home, helper, go], q = hd.sp[1], moving = [go, on, back].some((u) => u > 0 && u < 1), bend = t > 13600 && t < 15600;
    hd.x = Math.round(mix(w[0].x, w[1].x, w[2])); hd.y = hd.z = Math.round(mix(w[0].y, w[1].y, w[2]));
    q.spread = 0; q.leg = moving ? beat(t, 200) : 0; q.face = moving ? (back ? "r" : "l") : "f"; q.crouch = bend ? 2 : 0;
    q.arms = t >= 15600 ? (q.basket ? "one" : "down") : bend ? "low" : t < 10900 ? (q.basket ? "one" : "down") : t < 11300 ? "reach" : "carry";
    if (t >= 11200 && t < 15300) items.push(thing("obasket", "basketB", hd.x, mix(hd.y - 4, hd.y, ease(span(t, 13600, 14300))), 88, { held: t > 14700 ? "both" : "giver" }));
  }
  if (old && !(storm && t < 11600)) {
    // he takes it in both hands over his head, lowers it before him (we see
    // his back), and turns round with it at his chest
    const over = storm ? headTop(old) - 5 : FLOOR + 3, chest = handAt(old, 1, "hold").y + 2;
    if (storm || (hd && t > 14000)) {
      const a = span(t, 15300, 15900), front = t > 16000, y = front ? chest + sinkOf(t, 19800) : mix(over, chest, ease(a)), x = old.x;
      if (!storm && t < 14700) { const u = span(t, 14000, 14600); lift(old, -1, u, { x: x - 4, y: y + 2 }); lift(old, 1, u, { x: x + 4, y: y + 2 }); }
      else if (t < 19800 && (front || y < headTop(old) + 2)) for (const q of [-1, 1]) setHand(old, q, x + q * 4, Math.min(H - 2, y + 2));
      if ((storm || t >= 15300) && t < 19800) items.push(thing("obasket", "basketB", x, y - 1, a > 0 && !front ? old.z - 0.5 : 88, { held: "oldman" }));
      // his hat in thanks (under a hood: his open hand)
      if (t > 16100 && t < 18900) {
        const u = Math.min(ease(span(t, 16100, 16600)), 1 - ease(span(t, 18400, 18900))), hx = mix(old.x, old.x + 9, u), hy = mix(headTop(old) - 1, headTop(old) - 7, u);
        if (old.sp[1].cape) lift(old, 1, u); else { setHand(old, 1, hx + 3, hy + 3); items.push(thing("oldhat", "hatBig", hx, hy, 86)); }
      }
    }
  }
  // the girl's gift goes down before her, behind her back as we see it
  if (girl && t >= landed && t < seenAt) { const u = ease(span(t, landed, seenAt)), y = mix(headTop(girl) - (storm ? 6 : 3), headTop(girl) + 12, u); if (y < headTop(girl) + 2) for (const q of [-1, 1]) setHand(girl, q, girl.x + q * 4, y + 1); items.push(thing("girls", wrap(lap), girl.x, y, girl.z - 0.5, { held: "girl" })); }
  // what is thrown, and where it lies once it is caught
  if (!storm) {
    if (girl && t < 8400) { const u = span(t, 5300, 5800); lift(girl, -1, u); lift(girl, 1, u); bowl.girl = { x: girl.x, y: headTop(girl) - 3, z: 92 }; if (t > 7900) { setHand(girl, -1, girl.x - 4, headTop(girl) - 2); setHand(girl, 1, girl.x + 4, headTop(girl) - 2); } }
    if (bro) bowl.brother = { x: bro.x, y: headTop(bro) - 4, z: 92 };
    FLIGHTS.forEach(([to, ta, name], i) => {
      const b = bowl[to], gift = name || lap; if (t < ta || (!b && to !== "girl" && to !== "brother")) return;
      const u = (t - ta) / FLIGHT, slot = to === "shawl" ? [-0.2, 0.05, 0.26][[1, 5, 10].indexOf(i)] : 0;
      if (u < 1) {
        if (!b) return;
        const small = u < 0.5, [x, y] = wayOf(S, i, gift, { ...b, x: b.x + slot * (b.w || 0) }, g, list, /^n\d|shawl/.test(to))(u);
        items.push(thing(`gift${i}`, small ? (gift === "loaf" && env.rain ? "wrap" : gift + "S") : wrap(gift), x, y, to.startsWith("lap") && u > 0.6 ? 60 : 93, { air: true, gift: wrap(gift), to, op: env.fog ? clamp((u - 0.35) * 2.5, 0, 1) : 1 }));
        if (env.snow && gift === "loaf" && u > 0.8) items.push({ k: "steam", x: Math.round(x), y: Math.round(y - 6), z: 96, sp: ["puff", {}], op: 0.8 });
      } else if (b && to !== "girl" && to !== "brother" && t < b.gone) items.push(thing(`got-${to}`, wrap(gift), b.x + slot * (b.w || 0) + ((WAYS.get(S) || {})[i]?.off || 0), b.y, b.z, { held: to }));
      // in the snow the bread steams, also once it is caught
      if (env.snow && gift === "loaf" && u >= 1 && b && to === "shawl" && t < Math.min(b.gone, 18400)) { const a = (t % 1400) / 1400; items.push({ k: "steam", i, x: Math.round(b.x + slot * (b.w || 0) + (a < 0.5 ? 0 : 1)), y: Math.round(b.y - 5 - 5 * a), z: 96, sp: ["puff", {}], op: 0.9 * (1 - a) }); }
    });
  } else {
    // in the storm somebody comes along the front row with a basket, and each
    // gift goes from hand to hand as far as the one who keeps it
    const first = crowd.filter((p) => p.row === 1).sort((p, q) => q.x - p.x)[0].who;
    alongRow(S, t, crowd, items, [["oldman", 7200, "basketB", 11600], ["girl", 8300, lap, landed], ["brother", 9400, "banana", 12300], ...(first === "brother" ? [] : [[first, 10500, "choc"]])], [5600, 6900, 12300, 13800]);
  }
  // the brother: a banana on the head, then in his hand
  if (bro && !storm && t >= 7700 + FLIGHT && t < 20300) {
    const u = span(t, 10300, 10800), h = handAt(bro, 1, "mid"), sink = sinkOf(t, 20300) * 1.3;
    if (t > 10000) lift(bro, 1, span(t, 10000, 10300), u < 1 ? { x: mix(bro.x + 3, h.x, u), y: mix(headTop(bro) - 3, h.y, u) } : { x: h.x, y: Math.min(H - 2, h.y + sink) });
    items.push(thing("bro", "banana", mix(bro.x, h.x, u), mix(headTop(bro) - 4, h.y - 1, u) + sink, 92, { held: u ? "brother" : "head" }));
  } else if (bro && storm && t >= 12300 && t < 20300) {
    const u = ease(span(t, 12300, 12900)), h = handAt(bro, 1, "mid"), down = sinkOf(t, 20300) * 1.3, x = mix(bro.x, h.x, Math.min(1, u * 1.6)), y = mix(headTop(bro) - 6, h.y - 1, u) + down;
    setHand(bro, 1, x + 1, Math.min(H - 2, y + 1)); items.push(thing("bro", "banana", x, y, 92, { held: "brother" }));
  }
  // the girl stares at her gift, breaks it, gives a half to the grandmother
  // and a piece to the stranger
  if (girl && t >= seenAt && t < 19700) {
    const L = handAt(girl, -1, "hold"), R = handAt(girl, 1, "hold"), half = lap === "loaf" ? "half" : lap === "hand" ? "banana" : "chocS", y = L.y, sink = sinkOf(t, 19700);
    if (t < 13400) { setHand(girl, -1, girl.x - 4, y); setHand(girl, 1, girl.x + 4, y); items.push(thing("lap", wrap(lap) === "wrap" && t < 12600 ? "wrap" : lap, girl.x, y - 1, 92, { held: "girl" })); }
    else {
      const mine = { x: girl.x, y }; // what is left stays in the middle
      const share = (k, p, side, t0) => {
        if (!p || t < t0) return;
        const meet = { x: (girl.x + p.x) / 2, y: p.y - 9 }, a = ease(span(t, t0, t0 + 900)), b = ease(span(t, t0 + 1300, t0 + 2000)), keep = { x: p.x - side * 2, y: handAt(p, 1, "hold").y + sinkOf(t, p.who === "gran" ? 19900 : 20100) };
        const x = b ? mix(meet.x, keep.x, b) : mix(girl.x + side * 3, meet.x, a), yy = b ? mix(meet.y, keep.y, b) : mix(y, meet.y, a);
        if (t < t0 + 1300) setHand(girl, side, x - side * 2, yy + 1);
        if (p.sp[1].front) { if (t > t0 + 500) setHand(p, -side, x + side * 2, Math.min(H - 2, yy + 1)); items.push(thing(k, half, x, yy - 1, 92, { held: b ? p.who : "girl" })); }
      };
      setHand(girl, 1, mine.x + 3, Math.min(H - 2, y + sink)); setHand(girl, -1, mine.x - 3, Math.min(H - 2, y + sink));
      items.push(thing("mine", lap === "loaf" ? "half" : lap === "hand" ? "banana" : "choc", mine.x, mine.y - 1 + sink, 91.5, { held: "girl" }));
      share("halfG", gran, -1, 13500); share("halfS", str, 1, 16300);
    }
  }
  // on the afternoon's first feast one hat is thrown up onto the stage
  const n3 = at("n3");
  if (S.hatFalls && n3 && n3.sp[1].hat) {
    const hs = n3.shade ? -n3.shade : -1, a = t - 12000, u = a / 1300, to = { x: cx + 60, y: 40 };
    if (a > -500 && u < 1) setHand(n3, hs, n3.x + hs * 7, headTop(n3) - (a < 0 ? 1 : 5));
    if (a > 0) { n3.sp[1].hat = false; list.push(u < 1 ? thing("stagehat", u < 0.55 ? "hatBig" : "hat", mix(n3.x + hs * 6, to.x, u), mix(headTop(n3) - 5, to.y, u) - 14 * 4 * u * (1 - u), 90, { i: 0 }) : thing("stagehat", "hat", to.x, to.y, 1, { i: 0 })); }
  }
  for (const d of g) d.z = d.y;
  list.push(...g, ...extras(S, t, crowd, { len, giving: true, band }), ...crowd, ...items, ...noteItems(t, band, 600, len - 1600, 1700));
  return { list };
}

// ---- the night
function darkScene(S, t) {
  const { W, mode, env } = S, u = t / LEN["hill-dark"];
  return { list: [...floorItems(S, t), { k: "sweeper", x: Math.round(mix(-16, W + 14, u)), y: FLOOR - 2 + (mode === "fam" ? 6 : 0), z: 50, sp: ["small", { kind: "m", c: "B", c2: env.cold ? "d" : "w", hat: true, arms: "broom", leg: beat(t, 400), face: "r", shawl: env.cold ? "d" : null }], op: 1 }] };
}
function emptyScene(S, t) {
  const { W, mode } = S, cx = Math.round(W / 2), y = mode === "fam" ? 51 : FLOOR;
  const list = [thing("hat", "hat", cx - 12, y - 1, 30), thing("banana", "banana", cx + 20, y + 1, 31), thing("fl1", "flower", cx - 30, y - 6, 20), thing("fl2", "flower2", cx + 30, y - 3, 21), thing("fl3", "flower", cx + 2, y - 10, 19)];
  // the dog: three sniffs, then down beside the hat; when the scene comes
  // again it gets up from there, makes its round and lies down again
  let x = cx + 3, dy = y + 1, f = 2;
  const A = [cx + 40, y], B = [cx + 22, y + 1], C = [cx + 6, y + 1], Z = [cx + 2, y];
  const legs = S.again ? [[1200, 2500, Z, A], [3000, 3800, A, B], [4300, 5200, B, C], [5700, 6200, C, Z]] : [[0, 1500, [W + 14, y], A], [2000, 2800, A, B], [3400, 4400, B, C], [5000, 5600, C, Z]];
  const sniffs = legs.slice(0, 3).map((l, i) => [l[1], legs[i + 1][0]]);
  const leg = legs.find((l) => t >= l[0] && t < l[1]), s = sniffs.findIndex((q) => t >= q[0] && t < q[1]);
  if (leg) { const u = (t - leg[0]) / (leg[1] - leg[0]); x = mix(leg[2][0], leg[3][0], u); dy = mix(leg[2][1], leg[3][1], u); f = 0; }
  else if (s >= 0) { [x, dy] = legs[s][3]; f = 1; }
  else [x, dy] = Z;
  list.push({ k: "dog", x: Math.round(x), y: Math.round(dy), z: 40, sp: ["dog", { f, r: !!leg && leg[3][0] > leg[2][0] }], op: 1, pose: f });
  return { list };
}

// ---- the hill path (dawn climb, dusk way down)
const pathY = (W, x) => 66 - (clamp(x, 0, W) / W) * 26;
const stallsOf = (W) => [Math.round(W * 0.3), Math.round(W * 0.74)];
// everybody comes in at one edge of the card and walks out at the other
function pathItems(S, t, dusk) {
  const { W, mode, env } = S, list = [], len = dusk ? LEN["going-down"] : LEN.climb, dir = dusk ? -1 : 1;
  stallsOf(W).forEach((x, i) => {
    const y = Math.round(pathY(W, x)) - 9;
    list.push({ k: "stall", i, x, y, z: 5, sp: ["stall", { c: i ? "5" : "1" }], op: 1 }, { k: "seller", i, x: x + 3, y: y - 3, z: 4, sp: ["small", { kind: i ? "w" : "m", c: "B", c2: "W", arms: dusk ? "down" : beat(t + i * 500, 900) ? "carry" : "reach", shawl: env.cold ? "d" : null }], op: 1 }, thing(`goods${i}`, i ? "basketB" : "loaf", x - 5, y - (i ? 12 : 11), 7));
  });
  // the family, one body width apart; the grandmother last with the cushions
  const fam = [["girl", "w", "8", "8", 1], ["brother", "m", "B", "6", 1], ...(mode !== "fam" || dusk ? [["mother", "w", "5", "5", 0]] : []), ...(mode !== "fam" ? [["father", "m", "d", "1", 0]] : []), ...(mode !== "fam" || !dusk ? [["gran", "w", "7", "7", 0]] : [])];
  const gap = clamp(Math.round(W / 9), 13, 17), ahead = dusk ? 0 : 1.5 * gap, tail = (fam.length - 1) * gap + (dusk ? 0 : 1.5 * gap), go = mix(-14 - ahead, W + 14 + tail, t / len);
  const xAt = (i) => Math.round(dusk ? W - (go - i * gap) : go - i * gap), yAt = (x) => Math.round(pathY(W, x)) + 2;
  // three bites of the sweet roll, each time a smaller one
  const bite = [0.26, 0.42, 0.58].map((q) => q * len), eating = bite.findIndex((b) => t >= b && t < b + 900), eaten = bite.filter((b) => t >= b + 600).length;
  const skinAt = 6000;
  fam.forEach(([who, kind, c, c2, kid], i) => {
    const x = xAt(i), y = yAt(x); if (x < -15 || x > W + 15) return;
    const p = { kind, c, c2, leg: beat(t + i * 110, 300), face: dusk ? "l" : "r", arms: "down", shawl: env.cold ? "d" : env.rain && (who === "girl" || who === "gran") ? "3" : null, hat: who === "father" || who === "brother" };
    if (who === "gran") { p.grey = true; if (!dusk) p.arms = "carry"; }
    if (who === "girl" && dusk) p.arms = "carry";
    if (who === "brother" && !dusk) p.arms = eaten > 2 ? "down" : eating >= 0 ? "eat" : "carry";
    if (who === "mother" && dusk) p.arms = t < skinAt ? "down" : t < skinAt + 1100 ? "greet" : "carry";
    const drop = kid ? 3 : 0, umb = env.rain && who !== "girl" && who !== "gran" && p.arms === "down";
    if (umb) { p.arms = "umb"; list.push({ k: "umbrella", who, x: x + 6, y: y - 8, z: y + 1, sp: ["umbrella", { c: ["6", "1", "4", "7", "5"][i], how: "open" }], op: 1 }); }
    list.push({ k: "family", who, x, y, z: y, sp: [kid ? "kid" : "small", p], op: 1, drop });
    if (who === "gran") list.push(thing("cushions", "cushion", x + 3 * dir, y - 4, y + 1));
    if (who === "girl" && dusk) list.push(thing("napkin", "napkin", x - 3, y - 4, y + 1, { held: "girl" }));
    if (who === "brother" && !dusk && eaten < 3) list.push(thing("roll", ["roll", "roll2", "roll3"][eaten], x + 4, eating >= 0 ? y - 7 : y - 4, y + 1, { held: "brother", mouth: eating >= 0 }));
    if (who === "brother" && dusk) {
      const m = xAt(2), my = yAt(m), u = ease(span(t, skinAt + 400, skinAt + 1200));
      list.push(thing("skin", "skin", mix(x, m, u), mix(y - 13 + drop, my - 5, u), Math.max(y, my) + 2, { held: u ? "mother" : "hat" }));
    }
    if (env.cold && beat(t + i * 200, 800)) list.push({ k: "breath", i, x: x + 8 * dir, y: y - 9 + drop, z: 99, sp: ["puff", {}], op: 0.9 });
  });
  // others on the way up, one ahead and one behind
  if (!dusk) [["x1", "4", -1.5], ["x2", "2", fam.length + 0.5]].forEach(([k, c, i], n) => {
    const x = Math.round(go - i * gap), y = yAt(x);
    if (x > -15 && x < W + 15) list.push({ k, x, y, z: y - 1, sp: ["small", { kind: n ? "m" : "w", c, c2: "W", hat: !!n, leg: beat(t + n * 150, 300), face: "r", shawl: env.cold ? "d" : null }], op: 1 });
  });
  return list;
}
function climbScene(S, t) {
  const list = pathItems(S, t, false);
  // the dawn song, somewhere above: a few notes over the hilltop
  for (let u = 800, i = 0; u < 12000; u += 1100, i++) { const a = (t - u) / 1500; if (a >= 0 && a < 1) list.push({ k: "note", i, x: Math.round(S.W - 9 - (i % 3) * 7 - 7 * a), y: Math.round(25 - 12 * a), z: 3, sp: ["note", i % 3], op: (a < 0.2 ? a * 5 : 1 - (a - 0.2) / 0.8) * 0.8, from: "hilltop" }); }
  return { list };
}
const downScene = (S, t) => ({ list: pathItems(S, t, true) });

// one moment of a scene. S: { W, mode, env, marks, gifts, and turnOf()'s answer }
function compose(name, S, t) {
  if (name === "climb") return climbScene(S, t);
  if (name === "going-down") return downScene(S, t);
  if (name === "hill-dark") return darkScene(S, t);
  if (name === "stage-empty") return emptyScene(S, t);
  if (name === "opening") return openingScene(S, t);
  if (name === "giving") return givingScene(S, t);
  return danceScene(S, t, name);
}

// ---- drawing on the one canvas
const CANVAS = new Map(); // sprite → its drawing
function rowsCanvas(rows, k) {
  const c = document.createElement("canvas"); c.width = rows[0].length + 2; c.height = rows.length + 2;
  const g = c.getContext("2d"), ch = (x, y) => (rows[y] && rows[y][x] && rows[y][x] !== "." ? rows[y][x] : ".");
  for (let y = -1; y <= rows.length; y++) for (let x = -1; x <= rows[0].length; x++) {
    let v = ch(x, y);
    if (v === "." && k && (ch(x - 1, y) + ch(x + 1, y) + ch(x, y - 1) + ch(x, y + 1)) !== "....") v = k;
    if (v === ".") continue;
    g.fillStyle = GG_PAL[v] || PAL[v] || "#000"; g.fillRect(x + 1, y + 1, 1, 1);
  }
  return c;
}
// an umbrella: its cloth, and a thin shaft without an outline; how: "open",
// "half" (pulled in) or "up" (turned over, a bowl); pole: how far the shaft
// goes on below the hand
function umbrellaCanvas(c, how, pole = 0) {
  const g = grid(13, 15 + pole), [D, Hh] = pen(g);
  if (how === "up") { D(0, 1, c); D(12, 1, c); Hh(0, 12, 2, DARK[c] || "w"); [0, 1, 3, 5].forEach((cut, y) => Hh(cut, 12 - cut, y + 3, c)); }
  else if (how === "half") for (let y = 0; y < 8; y++) Hh(6 - (y >> 2) - 1, 6 + (y >> 2) + 1, y, c);
  else for (let y = 0; y < 4; y++) { const r = Math.min(6, 2 + y * 2); Hh(6 - r, 6 + r, y, c); }
  const cv = rowsCanvas(out(g), "o"), k = cv.getContext("2d"), y0 = how === "up" ? 8 : how === "half" ? 9 : 5;
  k.fillStyle = GG_PAL.B; k.fillRect(7, y0, 1, 16 + pole - y0);
  return cv;
}
// anchors: [x, y] of the item's point inside its drawing
function drawingOf(sp) {
  const [type, p] = sp, key = type + JSON.stringify(p);
  let d = CANVAS.get(key);
  if (d) return d;
  if (CANVAS.size > 1200) CANVAS.clear();
  if (type === "small" || type === "kid") {
    let rows = smallRows(p);
    if (type === "kid") rows = rows.filter((r, i) => i !== FY - 2 && i !== FY - 3 && i !== FY - 7); // three rows shorter
    d = { cv: rowsCanvas(rows, "o"), ax: FX + 1, ay: FY + 1 - (type === "kid" ? 3 : 0) };
  } else if (type === "crest") d = { cv: rowsCanvas(crestRows(p), "o"), ax: FX + 1, ay: FY + 1 };
  else if (type === "rest") d = { cv: rowsCanvas(restRows(), "o"), ax: FX + 1, ay: FY + 1 };
  else if (type === "band") d = { cv: rowsCanvas(bandRows(p), "o"), ax: FX + 1, ay: FY + 1 };
  else if (type === "spec") d = { cv: rowsCanvas(specRows(p), "o"), ax: SX + 1, ay: SY + 1 };
  else if (type === "thing") { const cv = rowsCanvas(padRows(THINGS[p]), "o"); d = { cv, ax: Math.floor(cv.width / 2), ay: Math.floor(cv.height / 2) }; }
  else if (type === "dog") { const cv = rowsCanvas(p.r ? DOG[p.f].map((r) => [...r].reverse().join("")) : DOG[p.f], "o"); d = { cv, ax: 8, ay: cv.height - 1 }; }
  else if (type === "umbrella") { d = { cv: umbrellaCanvas(p.c, p.how, p.pole), ax: 7, ay: 15 }; }
  else if (type === "puff") d = { cv: rowsCanvas([".tt..", "ttttt", ".ttt."], "D"), ax: 3, ay: 2 };
  else if (type === "roof") {
    const w = p.w, g = grid(w, p.h), [D, Hh, V] = pen(g);
    Hh(3, w - 4, 0, "2"); Hh(1, w - 2, 1, "2"); Hh(0, w - 1, 2, "1"); for (let x = 0; x < w; x += 6) { D(x, 3, "1"); D(x + 1, 3, "1"); }
    for (const x of [2, w - 3]) V(x, 3, g.length - 1, "B");
    d = { cv: rowsCanvas(out(g), "o"), ax: Math.floor(w / 2) + 1, ay: 1 };
  } else if (type === "stall") {
    const g = grid(24, 22), [, Hh, V] = pen(g);
    for (let y = 0; y < 4; y++) Hh(2 - Math.min(2, y), 21 + Math.min(2, y), y, p.c);
    for (let x = 0; x < 24; x += 4) Hh(x, x + 1, 4, p.c);
    // posts down to the grass, and a counter with a plain front
    V(1, 4, 21, "B"); V(22, 4, 21, "B"); Hh(1, 22, 14, "b"); for (let y = 15; y <= 19; y++) Hh(2, 21, y, y === 15 ? "B" : "n");
    d = { cv: rowsCanvas(out(g), "o"), ax: 13, ay: 23 };
  } else { // the shawl
    // a wide cloth held by its two upper corners: it hangs in a belly, with
    // folds that run to the hands and a pale fringe
    const w = Math.max(6, Math.round(p.w)), g = grid(w, 20), [D] = pen(g);
    for (let x = 0; x < w; x++) {
      const u = x / (w - 1), sag = Math.round(Math.sin(u * Math.PI) * p.sag), deep = 8 + Math.round(Math.sin(u * Math.PI) * 3);
      for (let y = 0; y < deep; y++) D(x, sag + y, y === 0 ? "+" : (x + (x < w / 2 ? y : -y) + 40) % 9 === 0 ? "+" : "8");
      if (x % 2 === 0) { D(x, sag + deep, "W"); D(x, sag + deep + 1, "W"); }
    }
    d = { cv: rowsCanvas(out(g), "o"), ax: 1, ay: 1 };
  }
  CANVAS.set(key, d);
  return d;
}

// the place behind: hills and the valley, the stage's round floor, the stands' curves
function backdrop(g, W, mode, env, scene) {
  g.clearRect(0, 0, W, H);
  if (mode === "band" && !["climb", "going-down"].includes(scene)) {
    g.globalAlpha = 0.55; g.fillStyle = "#d9d2c0"; g.fillRect(4, 30, W - 8, 18);
    g.globalAlpha = 1; g.strokeStyle = "#6f6454"; g.lineWidth = 1; g.strokeRect(4.5, 30.5, W - 9, 17);
    return;
  }
  const dark = env.night || env.dusk, path = scene === "climb" || scene === "going-down", band = mode === "band";
  const poly = (pts, fill, a) => { g.globalAlpha = a; g.fillStyle = fill; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const [x, y] of pts.slice(1)) g.lineTo(x, y); g.closePath(); g.fill(); };
  if (!env.fog && !band) {
    // the far hills and the valley
    poly([[0, 24], [0, 16], [W * 0.2, 8], [W * 0.38, 17], [W * 0.62, 6], [W * 0.82, 15], [W, 10], [W, 24]], dark ? "#3c4a78" : "#7d9bc0", 0.45);
    // (on the path the valley goes on down to the slope in front)
    poly([...(path ? [[W, 26], [0, 52]] : [[W, 30], [0, 30]]), [0, 22], [W * 0.28, 17], [W * 0.5, 23], [W * 0.76, 18], [W, 23]], dark ? "#2d4a4a" : "#79a878", path && dark ? 0.7 : 0.45);
    if (dark || scene === "stage-empty" || scene === "hill-dark") {
      if (!path) { g.globalAlpha = 0.4; g.fillStyle = "#1c2440"; g.fillRect(0, 20, W, 10); }
      g.globalAlpha = 1;
      for (let i = 0, n = Math.floor(W / 3); i < n; i++) {
        g.fillStyle = i % 4 ? "#ffd56a" : "#fff3c4";
        const x = (i * 53) % W, y = path ? 25 + ((i * 11) % Math.max(3, Math.round(24 - (x / W) * 26))) : 21 + ((i * 11) % 8);
        if (path && y > 49 - (x / W) * 26) continue;
        if (scene !== "going-down" || i / n < 0.2 + (S_TIME.t / LEN["going-down"])) g.fillRect(x, y, 2, 2);
      }
    }
  }
  if (path) {
    // the hill with its stepped path, trees either side
    poly([[0, H], [0, 52], [W, 26], [W, H]], dark ? "#41562f" : "#86a85c", 0.5);
    g.globalAlpha = 1;
    for (let x = 0; x < W; x += 8) { const y = Math.round(pathY(W, x + 4)) + 2; g.fillStyle = "#d8ccb0"; g.fillRect(x, y, 8, 3); g.fillStyle = "#6f6454"; g.fillRect(x, y + 3, 8, 1); g.fillRect(x, y, 1, 4); }
    for (let x = 12; x < W; x += 37) { if (stallsOf(W).some((q) => Math.abs(q - x) < 19)) continue; const y = Math.round(pathY(W, x)) - 12; g.fillStyle = "#3f6b34"; g.fillRect(x - 4, y - 6, 9, 7); g.fillRect(x - 2, y - 8, 5, 2); g.fillStyle = "#5f3d24"; g.fillRect(x, y + 1, 2, 5); }
    return;
  }
  const cx = W / 2, rx = Math.min(cx - 3, 92), cy = mode === "fam" ? 46 : 37, ry = 12;
  // the hillside, the floor cut into it, its rim
  if (env.fog) { g.fillStyle = "#93ad62"; for (let y = 22; y < H; y++) { g.globalAlpha = 0.38 * clamp((y - 21) / 22, 0, 1); g.fillRect(0, y, W, 1); } }
  else poly([[0, H], [0, 25], [cx - rx, 24], [cx + rx, 24], [W, 25], [W, H]], dark ? "#3e4f2d" : "#93ad62", 0.38);
  g.globalAlpha = 0.62; g.fillStyle = env.rain ? "#b9b6b0" : env.snow ? "#eef3fa" : dark ? "#a9a398" : "#e4dcc6";
  g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 0.9; g.strokeStyle = "#75694f"; g.lineWidth = 1; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.stroke();
  g.globalAlpha = 0.35; g.beginPath(); g.ellipse(cx, cy, rx * 0.72, ry * 0.7, 0, 0, Math.PI * 2); g.stroke();
  // the stands' curved rows
  g.globalAlpha = 0.7;
  for (const r of [16, 23]) { g.beginPath(); g.ellipse(cx, cy - 1, rx + r * 1.5, ry + r, 0, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke(); }
}
const S_TIME = { t: 0 };
function paintScene(cv, name, S, r, t) {
  const g = cv.getContext("2d");
  g.imageSmoothingEnabled = false;
  S_TIME.t = t;
  g.globalAlpha = 1;
  backdrop(g, S.W, S.mode, S.env, name);
  for (const it of [...r.list].sort((a, b) => a.z - b.z)) {
    if (it.k === "note") { // (one picture with the three colours side by side)
      const im = S.notes; if (im && im.complete && im.naturalWidth) { g.globalAlpha = clamp(it.op, 0, 1); g.drawImage(im, it.sp[1] * 6, 0, 6, 5, it.x - 3, it.y - 5, 6, 5); }
      continue;
    }
    const d = drawingOf(it.sp), cloth = it.k === "roof"; // the stands' roof is solid
    g.globalAlpha = clamp(it.op == null ? 1 : it.op, 0, 1) * (cloth ? 0.75 : 1);
    g.drawImage(d.cv, Math.round(it.x) - d.ax, Math.round(it.y) - d.ay);
  }
  g.globalAlpha = 1;
  cv.sfState = { scene: name, t, mode: S.mode, group: S.group, list: r.list };
}

// ---- where it plays
function placeOf(run) {
  const cards = DECOR.forDecor(run.owner), list = cards.standIn ? [] : [...cards];
  const fits = list.filter((c) => c.width >= 170 && c.top < innerHeight - 40);
  if (!fits.length) return null;
  const whole = fits.filter((c) => c.top + c.height <= innerHeight + 2), pool = whole.length ? whole : fits;
  const most = Math.max(...pool.map((c) => c.width));
  const widest = pool.filter((c) => c.width >= most - 8), tall = widest.filter((c) => c.height >= 100);
  const low = [...(tall.length ? tall : widest)].sort((a, b) => b.top + b.height - (a.top + a.height));
  return blankFirst(low, { w: low[0].width - 6, up: 2 })[0];
}
const sizeCanvas = (cv, W) => { cv.width = W; cv.height = H; cv.style.cssText = `position:absolute;left:0;bottom:0;width:${W * 2}px;height:${H * 2}px;image-rendering:pixelated;pointer-events:none`; };

async function play(run, ctx) {
  const env = weatherOf(ctx), D = diaryOf(run, "ggDate", { n: {}, gifts: 0, marks: {} });
  const key = ctx.phase === "night" ? `night${ctx.rising}` : ctx.phase;
  const n = D.n[key] || 0, turn = turnOf(ctx, n), name = turn.name;
  if (!(await run.settle(1500))) return;
  const card = placeOf(run);
  D.n[key] = n + 1;
  const S = { env, gifts: D.gifts, ...turn, marks: { ...D.marks, flowers: turn.flowers } };
  run.stage.dataset.ggScene = name;
  run.ggCanvas = null;
  S.notes = new Image(); S.notes.src = sprites().note.url;
  let cv, d = null;
  const make = (W, mode) => { S.W = W; S.mode = mode; cv = document.createElement("canvas"); sizeCanvas(cv, W); };
  if (!card) {
    const W = Math.floor(innerWidth / 2);
    make(W, "band");
    let band = run.ggBand && run.ggBand.isConnected ? run.ggBand : null; // it stays from scene to scene
    if (band) band.replaceChildren(cv);
    else {
    band = run.ggBand = document.createElement("div");
    band.dataset.sfFixed = "1"; band.dataset.ggBand = "1";
    band.style.cssText = `position:fixed;left:0;bottom:0;width:${W * 2}px;height:${H * 2}px;pointer-events:none;opacity:0`;
    band.appendChild(cv); run.stage.appendChild(band);
    run.fx(band, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
    }
  } else {
    if (run.ggBand) { run.ggBand.remove(); run.ggBand = null; }
    const W = Math.floor(card.width / 2);
    make(W, layoutOf(W));
    d = run.xx && propLive(run.xx);
    if (!d) d = run.xx = run.decorate({
      id: "gg-stage", zone: "bottom", w: W * 2, h: H * 2, sink: H * 2 - 2, inset: 0,
      pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { cv: null },
      draw: (box) => { box.el.innerHTML = ""; box.el.style.overflow = "hidden"; if (box.data.cv) box.el.appendChild(box.data.cv); },
    });
    d.data.cv = cv;
    const b = boxesOf(d)[0];
    if (b) { b.el.innerHTML = ""; b.el.appendChild(cv); }
  }
  // what this scene leaves behind for the next ones of the day
  if (name === "giving") D.gifts++;
  if (name === "crests") D.marks.feather = true;
  if (turn.hatFalls && S.mode === "full" && !env.storm) D.marks.hat = true;
  const len = lenOf(name, env);
  const t0 = performance.now();
  for (;;) {
    const t = Math.min(performance.now() - t0, len - 1);
    const r = compose(name, S, t);
    paintScene(cv, name, S, r, t);
    if (t >= len - 1) break;
    if (!(await run.sleep(110))) return;
  }
  // until the next scene the players go on and everybody else stays
  run.ggCanvas = cv;
  const end = performance.now(), idle = () => {
    if (run.ggCanvas !== cv || !cv.isConnected) return;
    S.idle = performance.now() - end;
    paintScene(cv, name, S, compose(name, S, len - 1), len - 1);
    run.later(200, idle);
  };
  run.later(200, idle);
}

defineSeason({
  id: "guelaguetza-mx",
  name: "Guelaguetza",
  aka: ["Lunes del Cerro"],
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.weekdayOnOrAfter(7, 17, 1, 1),
  region: "Oaxaca",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: GG_ART,
  selftest: { part: "day", decor: { name: "the stage", id: "gg-stage", min: 1 } },
  internals: { sceneOf, planOf, turnOf, compose, weatherOf, crowdOf, layoutOf, lenOf, LEN, GG_ART, smallRows, crestRows, specRows, paintScene, canopyOf, shadesOf },
});
