// udatoriul-ro: Udătoriul, Easter Monday at Șurdești, Maramureș (the first ploughman hides a coin in a log, the lads split logs until it drops out, take him to the stream in a small decked cart and splash him; he splashes back)
//
// The man who was first out to plough is the guest of honour all through: he
// is caught by the arms, sat in the cart and laughs; he is never tied, never
// spread, and no mark of office is on anybody. Nobody drinks. The hiding at
// dawn, the children decking the cart, the clothes, the hats and the hen are
// the show's own.

// ---- art
const UD_PAL = {
  ...PAL,
  s: "#f3c59c", h: "#5a3a20", k: "#2a2020", m: "#a04a3c",
  W: "#f6f3ea", w: "#cdc8bc", V: "#34385a", U: "#543a28", T: "#3d3734", c: "#2b2a36", o: PAL.o,
  y: "#e8c766", Y: "#b08a34", i: "#a9c6de", I: "#e4f3ff", n: "#ffffff",
  G: "#68bd45", F: "#2c7a31", R: "#d4473c", P: "#f2c443", B: "#3f76c9",
  q: "#c99659", Q: "#875e32", x: "#ecd09a", a: "#644226", M: "#aab3bc", N: "#5b646e", S: "#dfe5ee",
  1: "#3f8fd8", 2: "#86c4f8", 3: "#eefaff", 4: "#28609c",
  D: "#c0487a", E: "#4d8a62", J: "#d9712f", L: "#7a4fa0", z: "#b85038", Z: "#e9b184",
};
const FW = 26, FH = 30, CX = 13;
const draw = (w, h, fn) => { const g = grid(w, h); fn(g, ...pen(g)); return out(g); };
const blob = (g, cx, cy, rx, ry, ch) => {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1.05) px(g, x, y, ch);
};
// who wears what: t torso (waistcoat or dress), sl sleeves, leg; child; dress (a skirt); hat; kerchief; apron; mous
const WHO = {
  man: { t: "V", sl: "W", leg: "c", hat: 1, mous: 1 },
  manShirt: { t: "W", sl: "W", leg: "c", hat: 1, mous: 1 },
  manWet: { t: "V", sl: "i", leg: "c", hat: 2, mous: 1, wet: 1 },
  manWrap: { t: "V", sl: "i", leg: "c", hat: 2, mous: 1, wet: 1, wrap: 1 },
  manDryWrap: { t: "V", sl: "W", leg: "c", hat: 1, mous: 1, wrap: 1 },
  lad: { t: "U", sl: "W", leg: "T", hat: 1 },
  wife: { t: "E", sl: "F", leg: "E", dress: 1, kerchief: "R", apron: 1 },
  girl: { t: "D", sl: "D", leg: "D", dress: 1, child: 1, kerchief: "" },
  boy: { t: "B", sl: "B", leg: "T", child: 1 },
};
// One figure facing right. P: the pose; v: the weather look; o: who.
function figure(who, Po = {}, v = {}) {
  const o = WHO[who], g = grid(FW, FH), [D, H, Vl] = pen(g), P = Po;
  const kid = !!o.child, wade = !!P.wade, sit = P.legs === "sit";
  const dy = P.dy || 0, bow = P.bow || 0;
  const torY = (kid ? 20 : 15) + dy, hx = CX + bow, sx = CX + Math.round(bow / 2), headY = torY - 6;
  const hipY = kid ? 25 : 22, floor = FH - 1;
  // legs
  const leg = (x, dx) => {
    const top = Math.min(hipY, floor - 2);
    line(g, x, top, x + dx, floor - 1, o.leg === "D" ? "s" : o.leg); line(g, x + 1, top, x + 1 + dx, floor - 1, o.leg === "D" ? "s" : o.leg);
    H(x + dx, x + 2 + dx, floor, "k");
  };
  if (sit) {
    const end = kid ? floor - 1 : floor;
    H(CX - 1, CX + 5, hipY, o.leg); H(CX - 1, CX + 6, hipY + 1, o.leg);
    for (let y = hipY + 2; y < end; y++) H(CX + 5, CX + 6, y, o.dress ? "s" : o.leg);
    H(CX + 5, CX + 7, end, "k");
  } else if (P.legs === "a") { leg(CX - 2, -2); leg(CX + 1, 2); }
  else if (P.legs === "b") { leg(CX - 2, 1); leg(CX + 1, -1); }
  else if (P.legs === "run") { leg(CX - 2, -4); leg(CX + 1, 4); }
  else { leg(CX - 2, 0); leg(CX + 1, 0); }
  // torso
  for (let y = torY; y < hipY; y++) {
    const x = y < torY + 3 ? sx : CX + Math.round(bow / 4);
    H(x - (kid ? 2 : 3), x + (kid ? 2 : 3), y, o.t);
    if (!o.dress && o.t !== "W") { D(x, y, y < torY + 3 ? "W" : o.t); if (y === torY) H(x - 1, x + 1, y, "W"); }
  }
  if (!o.dress && !sit) H(CX - (kid ? 2 : 3), CX + (kid ? 2 : 3), hipY, o.leg);
  if (o.dress) {
    if (sit) H(CX - 3, CX + 5, hipY - 1, o.t);
    else { const n = floor - 2 - hipY; for (let i = 0; i <= n; i++) { const r = (kid ? 2 : 3) + Math.min(2, Math.ceil(i / 2)); H(CX - r, CX + r, hipY + i, o.t); } }
    if (o.apron) for (let y = torY + 4; y < (sit ? hipY + 2 : floor - 2); y++) H(CX - 1, CX + 3, y, "W");
  }
  // head
  const w = kid ? 2 : 2, top = headY;
  for (let y = top + 1; y <= top + 5; y++) H(hx - w, hx + w, y, "s");
  H(hx - w + 1, hx + w - 1, top + 6, "s");
  H(hx - w, hx + w, top, "h"); H(hx - w, hx + w, top + 1, "h"); Vl(hx - w, top + 1, top + 4, "h");
  const ex = P.eyes || 0;
  if (P.shut) { D(hx + ex, top + 3, "a"); D(hx + 2 + ex, top + 3, "a"); }
  else { D(hx + ex, top + 3, "k"); D(hx + 2 + ex, top + 3, "k"); }
  if (o.mous) H(hx, hx + 2, top + 5, "h");
  const my = top + (o.mous ? 6 : 5);
  if (P.mouth === 2) { D(hx + 2, my, "k"); D(hx + 3, my, "k"); } else if (P.mouth) { H(hx, hx + 2, my, "m"); D(hx + 1, my, "W"); } else H(hx + 1, hx + 2, my, "m");
  if (o.kerchief) {
    H(hx - 2, hx + 2, top - 1, o.kerchief); H(hx - 3, hx + 2, top, o.kerchief); H(hx - 3, hx - 1, top + 1, o.kerchief); Vl(hx - 3, top + 1, top + 6, o.kerchief); Vl(hx - 2, top + 2, top + 5, o.kerchief);
  } else if (o.dress) { Vl(hx - 3, top + 1, top + 7, "h"); D(hx - 4, top + 7, "R"); D(hx - 3, top + 8, "R"); }
  // rain: a shawl over wife and children; the others turn their collars up
  if (v.rain && (o.dress || o.child)) {
    const c = "L";
    H(hx - 2, hx + 2, top - 1, c); H(hx - 3, hx + 3, top, c); H(hx - 3, hx + 3, top + 1, c); Vl(hx - 3, top + 2, torY + 3, c); Vl(hx + 3, top + 2, torY + 3, c); H(sx - 4, sx + 4, torY, c); H(sx - 4, sx - 1, torY + 1, c); H(sx + 1, sx + 4, torY + 1, c); H(sx - 3, sx - 2, torY + 2, c); H(sx + 2, sx + 3, torY + 2, c);
  } else if (v.rain) { D(hx - 3, torY - 1, "N"); D(hx - 3, torY, "N"); D(hx + 3, torY - 1, "N"); D(hx + 3, torY, "N"); H(sx - 3, sx - 2, torY, "N"); H(sx + 2, sx + 3, torY, "N"); }
  // cold: a scarf, its end in the one wind
  if (v.cold) { H(hx - 2, hx + 2, torY - 0, "z"); H(hx - 2, hx + 2, torY - 1 + 1, "z"); H(sx - 3, sx - 2, torY + 1, "z"); H(sx - 3, sx - 2, torY + 2, "z"); }
  if (v.wind && (v.cold || o.kerchief)) { const c = v.cold ? "z" : o.kerchief; H(hx - 6, hx - 3, torY - 1, c); H(hx - 7, hx - 5, torY, c); }
  // the blanket round him
  if (o.wrap) {
    for (let y = torY; y < hipY + 1; y++) H(sx - 5, sx + 4, y, (y - torY) % 3 === 1 ? "P" : "z");
    H(sx - 4, sx - 3, torY - 1, "z"); H(sx + 2, sx + 3, torY - 1, "z");
  }
  // the small straw hat; wet: limp, its brim hanging
  const hat = (cx, cy, limp) => {
    if (limp) { H(cx - 2, cx + 2, cy - 2, "Y"); H(cx - 3, cx + 2, cy - 1, "y"); H(cx - 4, cx + 3, cy, "y"); D(cx - 5, cy + 1, "Y"); D(cx - 4, cy + 1, "y"); D(cx + 4, cy + 1, "y"); D(cx + 4, cy + 2, "Y"); H(cx - 2, cx + 2, cy - 1, "Y"); }
    else { H(cx - 2, cx + 2, cy - 3, "y"); H(cx - 2, cx + 2, cy - 2, "y"); H(cx - 2, cx + 2, cy - 1, "Y"); H(cx - 4, cx + 4, cy, "y"); }
  };
  const hatOn = o.hat && !P.nohat;
  if (hatOn) hat(hx + (P.tip || 0), top + 1, o.hat === 2);
  if (v.snow) { H(sx - 4, sx - 3, torY - 1, "n"); H(sx + 3, sx + 4, torY - 1, "n"); D(sx - 5, torY, "i"); D(sx + 5, torY, "i"); }
  if (o.wet || v.rain) { D(hx - 4, top + 4, "2"); D(sx + 5, torY + 3, "2"); D(sx - 5, torY + 5, "2"); D(CX + 4, hipY + 3, "2"); }
  // arms: from the shoulder to the hand
  const shL = [sx - (kid ? 2 : 3), torY + 1], shR = [sx + (kid ? 2 : 3), torY + 1];
  const def = kid ? 4 : 6;
  const L = P.L ? [P.L[0], torY + P.L[1]] : [sx - (kid ? 3 : 4), torY + def], R = P.R ? [P.R[0], torY + P.R[1]] : [sx + (kid ? 3 : 4), torY + def];
  const arm = (a, b, d, e, hand) => {
    const part = (p, q) => { line(g, p[0], p[1], q[0], q[1], o.sl); line(g, p[0] + d, p[1], q[0] + d, q[1], o.sl); };
    if (e) { const m = [e[0], torY + e[1]]; part(a, m); part(m, b); } else part(a, b);
    if (v.warm) line(g, Math.round((a[0] + b[0]) / 2), Math.round((a[1] + b[1]) / 2), b[0], b[1], "s");
    if (hand) { H(b[0] - (d < 0 ? 1 : 0), b[0] + (d < 0 ? 0 : 1), b[1], "s"); H(b[0] - (d < 0 ? 1 : 0), b[0] + (d < 0 ? 0 : 1), b[1] + 1, "s"); }
  };
  // what is carried goes under the hands
  const prop = P.prop;
  const coin = (x, y) => { H(x, x + 1, y - 1, "N"); for (const j of [0, 1]) { D(x - 1, y + j, "N"); H(x, x + 1, y + j, "S"); D(x + 2, y + j, "N"); } H(x, x + 1, y + 2, "N"); };
  if (prop === "log" || prop === "logCoin") { const h = prop === "logCoin" || P.from ? [(P.from ? P.from[0] : P.L[0]) + 3, torY + (P.from ? P.from[1] : P.L[1])] : R, x = h[0] - 3, y = h[1] - 4; for (let j = 1; j < 8; j++) H(x, x + 5, y + j, j % 3 ? "a" : "Q"); H(x, x + 5, y + 1, "x"); H(x + 1, x + 4, y, "x"); D(x + 3, y + 1, "a"); }
  if (prop === "blanket") for (let j = 0; j < 5; j++) H(L[0], R[0] + 1, R[1] - 2 + j, j % 3 === 1 ? "P" : "z");
  if (prop === "dish") { H(L[0] - 1, R[0] + 2, R[1] - 1, "n"); H(L[0], R[0] + 1, R[1], "M"); H(L[0] + 1, R[0] - 1, R[1] - 2, "J"); H(L[0] + 2, R[0] - 2, R[1] - 3, "q"); }
  arm(shL, L, -1, P.eL, !P.hidden); arm(shR, R, 1, P.eR, !P.hidden);
  if (prop === "axe") { const [x, y] = R, [bx, by] = P.blade; line(g, x, y, bx, torY + by, "q"); line(g, x, y + 1, bx, torY + by + 1, "Q"); H(bx - 2, bx + 1, torY + by - 1, "M"); H(bx - 2, bx + 2, torY + by, "M"); H(bx - 1, bx + 2, torY + by + 1, "N"); H(x, x + 1, y, "s"); H(L[0] - 1, L[0], L[1], "s"); }
  if (prop === "logCoin") coin(R[0] - 1, R[1] - 2);
  if (prop === "coin") coin(R[0], R[1] - 3);
  if (prop === "splash") { H(R[0] - 1, R[0] + 2, R[1] - 1, "2"); H(R[0], R[0] + 1, R[1] - 2, "3"); D(R[0] + 3, R[1] - 2, "2"); }
  if (prop === "hat") hat(R[0] + 1, R[1], o.hat === 2);
  if (prop === "branch") { line(g, R[0], R[1] + 2, R[0] + 2, R[1] - 6, "Q"); blob(g, R[0] + 2, R[1] - 7, 3, 2.6, "G"); blob(g, R[0] + 3, R[1] - 4, 2, 1.6, "F"); D(R[0] + 1, R[1] - 8, "F"); H(R[0], R[0] + 1, R[1], "s"); }
  if (prop === "ribbon") { Vl(R[0] + 1, R[1] + 1, R[1] + 6, "R"); Vl(R[0] + 2, R[1] + 2, R[1] + 7, "P"); Vl(R[0], R[1] + 1, R[1] + 4, "B"); }
  if (prop === "pocket") { H(CX + 2, CX + 6, hipY - 1, "n"); H(CX + 3, CX + 7, hipY, "n"); H(CX + 3, CX + 7, hipY + 1, "n"); H(CX + 4, CX + 6, hipY + 2, "n"); H(CX + 4, CX + 5, hipY + 3, "I"); H(R[0], R[0] + 1, R[1], "s"); H(R[0], R[0] + 1, R[1] + 1, "s"); }
  if (prop === "fiddle") { const y = torY + 1; blob(g, sx + 4, y + 1, 2.8, 2.4, "x"); blob(g, sx + 8, y + 2, 2.4, 2, "x"); line(g, sx + 1, y, sx + 11, y + 3, "a"); D(sx + 11, y + 2, "a"); const b = P.bow2 || 0; line(g, sx + 3, y + 7 - b, sx + 11, y - 3 + b, "n"); H(sx + 3, sx + 4, y + 7 - b, "s"); }
  // wading: the legs end at the water, broken foam round them
  const rows = out(g);
  if (!wade) return rows;
  const cut = P.wade > 1 ? 23 : 26, foam = { [cut - 1]: [6, 7, 10, 16, 19, 20], [cut - 2]: [8, 18] };
  return rows.map((row, y) => (y >= cut ? ".".repeat(row.length) : foam[y] ? [...row].map((c, x) => (foam[y].includes(x) ? (x % 3 ? "3" : "2") : c)).join("") : row));
}
// hands: [x, y from the shoulder row], the grid's columns
const POSES = {
  w0: { legs: "a" }, w1: {}, w2: { legs: "b" }, w3: {}, stand: {},
  look: { eyes: -1, bow: -1 }, peer: { bow: 3, eyes: 1, L: [9, 5], R: [19, 5] },
  laugh: { mouth: 1, L: [9, 4], eL: [7, 3], R: [17, 4], eR: [19, 3] },
  behind: { L: [12, 6], R: [14, 6], eL: [9, 4], eR: [17, 4], hidden: 1 },
  whistle: { L: [12, 6], R: [14, 6], eL: [9, 4], eR: [17, 4], hidden: 1, mouth: 2, bow: 1 },
  shrug: { L: [6, 1], eL: [8, 5], R: [20, 1], eR: [18, 5], dy: 0, bow: 1, eyes: 0 },
  slap: { eR: [21, 1], R: [16, -4], shut: true, bow: -1, mouth: 1 },
  run0: { legs: "run", bow: 2, L: [6, 2], eL: [7, 4], R: [21, 3], eR: [17, 4], eyes: 1, mouth: 1 },
  run1: { legs: "w", bow: 2, L: [20, 4], eL: [11, 5], R: [9, 3], eR: [18, 4], eyes: 1, mouth: 1 },
  held: { mouth: 1, L: [7, 6], R: [19, 6] }, heldA: { mouth: 1, L: [7, 6], R: [19, 6], legs: "a" }, heldB: { mouth: 1, L: [7, 6], R: [19, 6], legs: "b" },
  // arm in arm: his friends' near arm, low and bent
  link: { mouth: 1, R: [20, 5], eR: [18, 6] }, linkA: { mouth: 1, R: [20, 5], eR: [18, 6], legs: "a" }, linkB: { mouth: 1, R: [20, 5], eR: [18, 6], legs: "b" },
  linkL: { mouth: 1, L: [6, 5], eL: [8, 6] }, linkLA: { mouth: 1, L: [6, 5], eL: [8, 6], legs: "a" }, linkLB: { mouth: 1, L: [6, 5], eL: [8, 6], legs: "b" },
  flip: { R: [21, 3], eR: [19, 5], eyes: 1, mouth: 1 },
  fold: { eL: [9, 5], L: [17, 3], eR: [18, 5], R: [9, 3] }, foldLaugh: { eL: [9, 5], L: [17, 3], eR: [18, 5], R: [9, 3], mouth: 1 },
  holdR: { R: [23, 3] }, holdL: { L: [3, 3] }, holdRa: { R: [23, 3], legs: "a" }, holdRb: { R: [23, 3], legs: "b" },
  bend: { bow: 3, dy: 3, R: [18, 5], L: [14, 5], eyes: 1 }, pick: { bow: 3, dy: 3, R: [18, 10], eyes: 1 },
  carry: { L: [15, 8], R: [20, 8], prop: "log" }, carryA: { L: [15, 8], R: [20, 8], prop: "log", legs: "a" }, carryB: { L: [15, 8], R: [20, 8], prop: "log", legs: "b" },
  put: { bow: 2, L: [18, 4], R: [23, 4], eyes: 1 },
  grab: { R: [16, 1], eyes: 1 }, axeHi: { R: [21, -7], eR: [20, 1], L: [19, -6], eL: [19, 2], prop: "axe", blade: [14, -12], eyes: 1 },
  axeLo: { R: [20, 3], L: [17, 3], prop: "axe", blade: [23, 6], bow: 2, dy: 1, eyes: 1, mouth: 1 },
  coinUp: { R: [21, 1], eR: [19, 7], prop: "coin", mouth: 1 },
  cheer: { nohat: 1, R: [20, -8], eR: [20, -2], prop: "hat", L: [7, -2], eL: [7, 2], mouth: 1 }, cheer2: { nohat: 1, R: [22, -6], eR: [20, 0], prop: "hat", L: [8, -4], eL: [6, 0], mouth: 1, legs: "a" },
  thumb: { L: [17, 8], R: [22, 1], eR: [20, 4], prop: "logCoin", eyes: 1 }, thumb2: { L: [17, 8], R: [20, 4], eR: [20, 6], prop: "log", from: [17, 8], eyes: 1, bow: 1 },
  holdLog: { L: [17, 8], R: [21, 8], prop: "log", eyes: 1 },
  sit: { legs: "sit", L: [9, 6], R: [18, 6] }, sitFold: { legs: "sit", eL: [9, 5], L: [17, 3], eR: [18, 5], R: [9, 3] },
  sitLaugh: { legs: "sit", mouth: 1, L: [9, 5], R: [18, 5] },
  sitDuck: { legs: "sit", dy: 3, bow: -2, tip: 2, shut: true, L: [10, 4], R: [19, 4], eR: [20, 1], mouth: 1 },
  sitShrug: { legs: "sit", L: [3, 2], eL: [7, 5], R: [23, 2], eR: [19, 5], mouth: 1 },
  sitWave: { legs: "sit", nohat: 1, R: [22, -6], eR: [20, -1], prop: "hat", L: [9, 6], mouth: 1 },
  sitWave2: { legs: "sit", nohat: 1, R: [24, -4], eR: [20, 0], prop: "hat", L: [9, 6], mouth: 1 },
  pull0: { L: [4, 4], legs: "a", bow: 2 }, pull1: { L: [4, 4], legs: "b", bow: 2 }, pull: { L: [4, 4], bow: 1 },
  push0: { R: [20, 4], L: [19, 5], legs: "a", bow: 2 }, push1: { R: [20, 4], L: [19, 5], legs: "b", bow: 2 }, push: { R: [20, 4], L: [19, 5], bow: 1 },
  wStand: { wade: 1 }, wLaugh: { wade: 1, mouth: 1, eL: [7, 3], L: [9, 4], eR: [19, 3], R: [17, 4] },
  wScoop: { wade: 1, dy: 4, bow: 1, L: [17, 5], R: [20, 5], eyes: 1 },
  wThrow: { wade: 1, bow: 1, R: [21, 4], eR: [19, 6], prop: "splash", mouth: 1, eyes: 1 },
  wThrow2: { wade: 1, bow: 2, dy: 1, L: [18, 5], R: [21, 4], prop: "splash", mouth: 1, eyes: 1 },
  wFlick: { wade: 1, R: [21, 3], eR: [19, 5], eyes: 1, mouth: 1 },
  wHit: { wade: 1, bow: -3, shut: true, mouth: 1, L: [7, 3], eL: [7, 5], R: [19, 3], eR: [19, 5] },
  wDrip: { wade: 1, shut: true, L: [8, 7], R: [18, 7], mouth: 1 },
  wShake: { wade: 1, nohat: 1, R: [19, 5], eR: [20, 5], prop: "hat", eyes: 1 }, wShake2: { wade: 1, nohat: 1, R: [21, 7], eR: [19, 6], prop: "hat", eyes: 1 },
  wPutOn: { wade: 1, nohat: 1, R: [14, -9], eR: [21, -3], prop: "hat", mouth: 1 },
  // the handshake, pumped twice, at the waist
  wHand: { wade: 1, mouth: 1, R: [22, 6], eR: [19, 6] }, wHand2: { wade: 1, mouth: 1, R: [22, 4], eR: [19, 6] },
  wSit: { wade: 1, dy: 5, mouth: 1, L: [8, 3], R: [20, 3] },
  reach: { R: [22, -5], L: [18, -3], eyes: 1 }, reachLow: { R: [23, 2], L: [19, 3], eyes: 1 },
  branch: { R: [19, 3], prop: "branch" }, branchA: { R: [19, 3], prop: "branch", legs: "a" }, branchB: { R: [19, 3], prop: "branch", legs: "b" },
  tie: { R: [22, -2], prop: "branch", L: [18, 2], eyes: 1 }, ribbon: { R: [19, 2], prop: "ribbon" }, ribbonA: { R: [19, 2], prop: "ribbon", legs: "a" }, ribbonB: { R: [19, 2], prop: "ribbon", legs: "b" },
  tieLow: { R: [23, 3], L: [19, 3], prop: "ribbon", eyes: 1, bow: 2, dy: 1 },
  blanket: { L: [14, 4], R: [19, 4], prop: "blanket" }, blanketA: { L: [14, 4], R: [19, 4], prop: "blanket", legs: "a" }, blanketB: { L: [14, 4], R: [19, 4], prop: "blanket", legs: "b" },
  dish: { L: [11, 3], R: [17, 3], prop: "dish" }, dishA: { L: [11, 3], R: [17, 3], prop: "dish", legs: "a" }, dishB: { L: [11, 3], R: [17, 3], prop: "dish", legs: "b" },
  pocket: { R: [20, 6], eR: [20, 3], prop: "pocket", shrugged: 1, L: [6, 3], eL: [8, 5], mouth: 1 },
  play0: { L: [22, 3], eL: [16, 5], R: [15, 6], prop: "fiddle", bow2: 0 }, play1: { L: [22, 3], eL: [16, 5], R: [15, 5], prop: "fiddle", bow2: 2 },
  playA: { L: [22, 3], eL: [16, 5], R: [15, 6], prop: "fiddle", bow2: 0, legs: "a" }, playB: { L: [22, 3], eL: [16, 5], R: [15, 5], prop: "fiddle", bow2: 2, legs: "b" },
  dance0: { L: [7, 5], R: [19, 5], legs: "a", mouth: 1 }, dance1: { L: [7, 4], R: [19, 4], mouth: 1 }, dance2: { L: [7, 5], R: [19, 5], legs: "b", mouth: 1 },
  shriek: { L: [6, -6], eL: [6, 0], R: [20, -6], eR: [20, 0], mouth: 1, legs: "a" },
};
POSES.run1.legs = "b";
const NAMES = ["w0", "w1", "w2", "w3", "stand", ...Object.keys(POSES).filter((k) => !/^(w[0-3]|stand)$/.test(k))];
const F = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const VIEWS = { plain: {}, wind: { wind: 1 }, rain: { rain: 1 }, rainwind: { rain: 1, wind: 1 }, cold: { cold: 1 }, coldwind: { cold: 1, wind: 1 }, snow: { cold: 1, snow: 1 }, snowwind: { cold: 1, snow: 1, wind: 1 }, warm: { warm: 1 }, warmwind: { warm: 1, wind: 1 } };
// one set of sheets a weather look, painted on first use
const SHEETS = {};
for (const [k, v] of Object.entries(VIEWS)) {
  const defs = {};
  for (const who of Object.keys(WHO)) { let f = null; defs[who] = { get frames() { return f || (f = NAMES.map((n) => figure(who, POSES[n], v))); }, pal: UD_PAL }; }
  SHEETS[k] = lazyArt(defs);
}

// ---- the things
// The small cart, its shaft to the left: 46 x 24, ground under row 23.
const CART_W = 46, CART_H = 24;
function cartArt(st, spin) {
  return draw(CART_W, CART_H, (g, P, H, V) => {
    const wind = st.wind ? 1 : 0, droop = st.droop;
    // a branch: a thin stem and a leafy head, upright; tired ones hang
    const branch = (x, top, dark) => {
      if (droop) { V(x, 10, 13, "Q"); line(g, x, 10, x - 3, 8, "Q"); line(g, x - 3, 8, x - 5, 10, "Q"); blob(g, x - 5 - wind, 13, 1.8, 3, dark ? "F" : "G"); blob(g, x - 4 - wind, 16, 1, 1.6, "F"); return; }
      V(x, top + 2, 13, "Q"); blob(g, x - wind * 2, top + 2, 2.8, 2.8, dark ? "F" : "G"); blob(g, x - wind * 4, top + 1, 1.6, 1.4, dark ? "F" : "G"); D2(x - 1 - wind * 2, top + 1, "F"); D2(x + 1 - wind * 2, top + 3, dark ? "G" : "F");
      for (const [dx, dy] of [[0, -2], [-1, -1], [3, 0], [-4, 2], [4, 3], [-3, 5], [2, 6]]) D2(x + dx - wind * 2, top + dy, dark ? "F" : "G");
    };
    const D2 = (x, y, c) => px(g, x, y, c);
    if (st.deck >= 2) { branch(28, 6, true); branch(35, 6, true); }
    // the bed and the board seat
    H(24, 39, 14, "x"); H(24, 39, 15, "q"); H(25, 38, 16, "Q");
    // the one shaft: held up, or its end resting on the ground
    if (st.rest) { line(g, 25, 15, 3, 22, "q"); line(g, 25, 16, 3, 23, "Q"); }
    else { H(2, 24, 14, "q"); H(2, 24, 15, "Q"); }
    // the wheel, knee high
    blob(g, 31, 19, 4.4, 4.4, "a"); blob(g, 31, 19, 3, 3, "x");
    if (spin) { line(g, 29, 17, 33, 21, "Q"); line(g, 29, 21, 33, 17, "Q"); } else { V(31, 16, 22, "Q"); H(28, 34, 19, "Q"); }
    blob(g, 31, 19, 1, 1, "a");
    if (st.deck >= 1) branch(25, 3, false);
    if (st.deck >= 2) branch(39, 3, false);
    if (st.rib) for (const [x, c] of [[6, "R"], [12, "P"], [18, "B"]]) {
      const y = st.rest ? Math.round(15 + ((25 - x) * 7) / 22) : 15;
      if (wind) { H(x - 5, x, y, c); H(x - 6, x - 3, y + 1, c); H(x - 5, x - 1, y + 2, c); }
      else { V(x, y, Math.min(22, y + (droop ? 4 : 6)), c); V(x + 1, y, Math.min(21, y + (droop ? 3 : 5)), c); }
    }
    if (st.wet) { if (st.rest) { H(24, 39, 23, "1"); H(27, 36, 22, "2"); } for (const [x, y] of [[25, 17], [38, 17], [36, 21]]) { px(g, x, y, "3"); px(g, x, y + 1, "2"); } }
    if (st.blanket) { H(27, 36, 12, "z"); H(26, 37, 13, "z"); H(28, 35, 13, "P"); V(37, 14, 17, "z"); V(38, 14, 16, "P"); }
    if (st.snow) { H(25, 38, 13, "n"); if (!st.rest) H(4, 22, 13, "I"); }
  });
}
const CARTS = new Map();
const cartSheet = (st) => {
  const key = ["deck", "rib", "droop", "wet", "blanket", "wind", "rest", "snow"].map((k) => +st[k] || 0).join("");
  if (!CARTS.has(key)) { let f = null; CARTS.set(key, lazyArt({ cart: { get frames() { return f || (f = [cartArt(st, 0), cartArt(st, 1)]); }, pal: UD_PAL } })); }
  return CARTS.get(key)().cart;
};
const logRows = (crack) => draw(7, 8, (g, P, H) => { for (let y = 1; y < 8; y++) H(0, 6, y, "a"); for (const x of [1, 4]) for (let y = 3; y < 8; y++) px(g, x, y, "Q"); H(0, 6, 1, "x"); H(1, 5, 0, "x"); H(1, 5, 2, "q"); px(g, 3, 1, "Q"); if (crack) { px(g, 3, 0, "a"); px(g, 2, 1, "a"); } });
const halfRows = (left) => { const f = draw(5, 8, (g, P, H) => { for (let y = 0; y < 8; y++) { H(1, 3, y, "x"); px(g, 0, y, "a"); } for (let y = 1; y < 8; y += 2) px(g, 2, y, "q"); px(g, 1, 0, "a"); }); return left ? f : mirror(f); };
const lying = draw(8, 4, (g, P, H) => { H(0, 7, 0, "x"); H(0, 7, 1, "x"); H(1, 6, 1, "q"); H(0, 7, 2, "a"); H(1, 6, 3, "a"); });
const BLOCK = draw(12, 6, (g, P, H) => { for (let y = 1; y < 6; y++) H(1, 10, y, "Q"); H(2, 9, 0, "x"); H(1, 10, 1, "x"); H(4, 7, 1, "q"); for (const x of [3, 7, 9]) for (let y = 3; y < 6; y++) px(g, x, y, "a"); H(0, 11, 5, "a"); });
// the splitting axe, its head sunk in the block, the handle up to the right
const AXE = draw(10, 10, (g, P, H) => { line(g, 2, 7, 8, 1, "q"); line(g, 3, 7, 9, 1, "Q"); H(1, 3, 6, "M"); H(0, 3, 7, "M"); H(0, 3, 8, "N"); H(1, 2, 9, "N"); });
// round, turning, edge on, turning: the flip
const COIN = [[".NNN.", "NSSSN", "NSSSN", "NSSSN", ".NNN."], [".NN..", "NSSN.", "NSSN.", "NSSN.", ".NN.."], ["..N..", "..N..", "..N..", "..N..", "..N.."], ["..NN.", ".NSSN", ".NSSN", ".NSSN", "..NN."]];
const shed = (w) => draw(w, 33, (g, P, H, V) => {
  for (const x of [2, w - 4]) { V(x, 4, 32, "Q"); V(x + 1, 4, 32, "q"); }
  H(2, w - 3, 0, "a"); H(1, w - 2, 1, "Q"); H(0, w - 1, 2, "q"); H(0, w - 1, 3, "a");
  for (let x = 3; x < w - 2; x += 5) { px(g, x, 1, "a"); px(g, x + 2, 2, "Q"); }
});
const SHEDS = { small: shed(48), wide: shed(118) };
// closed, half open, open: the leaf swings to the left post
const DOOR = [11, 5, 1].map((leaf) => draw(15, 31, (g, P, H, V) => {
  H(0, 14, 0, "a"); H(0, 14, 1, "q"); H(0, 14, 2, "Q"); for (const x of [0, 13]) { V(x, 3, 30, "Q"); V(x + 1, 3, 30, "q"); } H(1, 13, 30, "a");
  for (let x = 0; x < leaf; x++) V(2 + x, 3, 29, leaf > 1 && x % 4 === 3 ? "a" : x % 2 ? "Q" : "q");
  if (leaf > 1) px(g, leaf, 17, "P");
}));
const GATE = draw(14, 12, (g, P, H, V) => { for (let x = 1; x < 13; x += 3) { V(x, 2, 11, "q"); px(g, x, 1, "Q"); } H(0, 13, 4, "Q"); H(0, 13, 8, "Q"); });
const TABLE = draw(26, 16, (g, P, H, V) => {
  H(0, 25, 7, "x"); H(0, 25, 8, "q"); for (const x of [2, 22]) { V(x, 9, 15, "Q"); V(x + 1, 9, 15, "a"); }
  // the loaf, brown all over; the dish; the jug standing
  blob(g, 5, 5, 3.4, 2, "Q"); H(3, 7, 4, "a");
  H(10, 16, 6, "n"); H(11, 15, 5, "M");
  H(20, 22, 0, "z"); H(20, 22, 1, "z"); for (let y = 2; y < 7; y++) H(19, 23, y, "z"); px(g, 24, 2, "z"); px(g, 24, 3, "z"); px(g, 24, 4, "z"); px(g, 20, 3, "Z");
});
const FOODED = dots(TABLE, [[11, 4, "Q"], [12, 4, "q"], [13, 4, "Q"], [14, 4, "q"], [12, 3, "Q"], [13, 3, "Q"]]);
const BRANCHES = draw(18, 7, (g) => { for (const [x, y] of [[3, 4], [8, 3], [13, 4]]) { blob(g, x, y, 3, 2.4, "G"); px(g, x, y, "F"); px(g, x + 2, y + 1, "F"); } line(g, 2, 6, 16, 5, "Q"); });
const henRows = (o) => draw(11, 10, (g, P, H) => {
  const sit = o === "sit"; blob(g, 5, sit ? 7 : 5, 3.6, 2.4, "n"); H(1, 2, sit ? 5 : 3, "n"); px(g, 1, sit ? 4 : 2, "n");
  blob(g, 8, sit ? 4 : 2, 1.6, 1.8, "n"); px(g, 8, sit ? 2 : 0, "R"); px(g, 9, sit ? 4 : 2, "k"); px(g, 10, sit ? 5 : 3, "P");
  H(3, 6, sit ? 7 : 5, "w");
  if (!sit) { const s = o === "w" ? 1 : 0; line(g, 4, 8, 4 - s, 9, "J"); line(g, 6, 8, 6 + s, 9, "J"); }
});
const DROPS = [".11.", "1321", "1221", ".11."];
const NOTE = ["..BB.", "..B.B", "..B..", "BBB..", "BBB.."];
const PUFF = [".iiii.", "iwwwwi", ".iiii."];
const water = (k, ice) => Array.from({ length: 6 }, (_, y) => Array.from({ length: 8 }, (_, x) =>
  y === 0 ? (ice && (x + k) % 8 < 5 ? "I" : (x + k * 2) % 8 < 3 ? "3" : "2") : ice && y === 1 && (x + k * 3) % 8 < 3 ? "I" : y === 5 ? "4" : (x + y * 3 + k * 4) % 8 < 2 ? "3" : y < 3 ? "2" : "1").join(""));
const WATER = [water(0, false), water(1, false), water(0, true), water(1, true)];
// an uneven bank of fog, thin at its edges
const FOG = draw(40, 24, (g) => { for (let y = 0; y < 24; y++) for (let x = 0; x < 40; x++) { const a = ((x - 14) / 14) ** 2 + ((y - 14) / 8) ** 2, b = ((x - 27) / 12) ** 2 + ((y - 11) / 9) ** 2, m = Math.min(a, b); if (m < 0.55 || (m < 1 && (x * 7 + y * 3) % 5 < 3) || (m < 1.35 && (x * 5 + y * 11) % 13 < 2)) px(g, x, y, "f"); } });
const art = (frames, o) => ({ frames, pal: UD_PAL, ...o });
const ART = {
  log: art([logRows(false), logRows(true)]), halfL: art([halfRows(true)]), halfR: art([halfRows(false)]), lying: art([lying]),
  block: art([BLOCK]), axe: art([AXE]), coin: art(COIN), shedSmall: art([SHEDS.small]), shedWide: art([SHEDS.wide]), door: art(DOOR), gate: art([GATE]),
  table: art([TABLE, FOODED]), branches: art([BRANCHES]), hen: art(["sit", "s", "w"].map(henRows)), drop: art([DROPS], { ring: false }), note: art([NOTE]), puff: art([PUFF], { ring: false }),
  water: art(WATER, { ring: false }), fog: art([FOG], { ring: false, pal: { ...UD_PAL, f: "#c9d6e6" } }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
const SCENES = ["yard", "hide", "deck-cart", "coin", "run", "stream", "ride", "feast"];
const ROWS = [["yard"], ["hide"], ["deck-cart"], ["coin", "run", "stream"], ["feast"], ["feast", "yard"]];
// the sequence of a part of the day's turn n: "A then B", then in turn
function sceneAt(c, n) {
  if (c === 3) return n < 3 ? ROWS[3][n] : (n - 3) % 2 ? "stream" : "ride";
  if (c === 5) return n ? "yard" : "feast";
  return ROWS[c][0];
}
const sceneOf = (ctx) => (cell(ctx) === 3 ? ["coin", "run", "stream", "ride"] : [...ROWS[cell(ctx)]]);
// → { scene, next, walk (the narrow walk), the weather, wetMan, split, cart }. st: the date's record.
function planOf(ctx, st = {}, turn = 0) {
  const c = cell(ctx), f = ctx.family, t = ctx.temperature;
  const storm = f === "storm" || f === "exceptional", rain = storm || f === "rain", snow = f === "snow", frost = ctx.band === "freezing";
  const cold = snow || frost, wind = windOf(ctx) >= 2;
  const evening_ = c === 4 || c === 5;
  const view = (rain ? "rain" : snow ? "snow" : cold ? "cold" : Number.isFinite(t) ? (t >= 22 ? "warm" : "plain") : ctx.band === "warm" || ctx.band === "hot" ? "warm" : "plain") + (wind ? "wind" : "");
  return {
    scene: sceneAt(c, turn), next: turn + 1, cell: c,
    walk: c === 3 || c === 4 ? "ride" : c === 2 ? "children" : c === 1 ? "alone" : "hen",
    rain, storm, snow, frost, cold, wind, fog: f === "fog", hot: Number.isFinite(t) ? t >= 25 : ctx.band === "hot",
    view: view === "plain" + "wind" ? "wind" : view,
    wetMan: !!st.wet || evening_, split: evening_ || c === 3,
  };
}
// Where things stand on a card w px wide (pure): "wide" from 280, "narrow" from 180, else null.
// At the stream (px from the card's left end): the cart at cu, clear of the man
// at mu; the lads left of him, 20 px and more between any two people; the
// children on the bank where there is room for three lads.
function stageOn(w) {
  if (w < 180) return null;
  const three = w >= 340;
  const cu = three ? Math.min(w - 62, 304) : Math.min(w - 42, 200), mu = three ? cu - 76 : Math.max(86, cu - 72);
  const lads = three ? [mu - 120, mu - 80, mu - 40] : [Math.max(10, mu - 92), Math.max(46, mu - 52)];
  const x = Math.max(0, lads[0] - 18);
  return { wide: w >= 280, three, cu, mu, lads, kids: three ? [10, 46] : [], water: { x, w: cu - 38 - x } };
}

// ---- on the cards
const WATER_ID = "ud-water";
function waterOn(run, P, card) {
  const W = run.ud, w = stageOn(card.width).water;
  if (W.water && !W.water.dead && W.water.data.el === card.el) { setDecor(W.water, "ice", P.cold); return W.water; }
  if (W.water && !W.water.dead) return W.water;
  W.water = run.decorate({
    id: WATER_ID, zone: "top", h: 12, inset: 0, sink: 2,
    data: { el: card.el, x: w.x, w: w.w, ice: P.cold },
    pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
    draw: (box) => {
      const sp = sprites().water, k = box.data.ice ? 2 : 0;
      box.el.innerHTML = tilesHtml(sp, k, box.data.w, box.data.x, 0, { attrs: `data-water data-ice="${box.data.ice ? 1 : 0}"` });
      cycleTiles(box.el.firstChild, sp, k, 2, 1400);
    },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return W.water;
}

// ---- the figures and things on the stage
const fade = (X, a, to, ms = 400, delay = 0) => { const from = a.el.style.opacity === "" ? 1 : +a.el.style.opacity; return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms, "linear", delay).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; }); };
// a thing at u px from the card's left end, h px over its edge
function thing(X, sp, name, u, h = 0, f = 0, d = 1, o = {}) {
  const a = X.C.actor(sp, name, { n: o.n || 1, cycle: o.cycle });
  X.C.place(a, X.l + u, X.y - h, d);
  X.C.pose(a, f, d);
  a.el.style.opacity = "0";
  X.all.push(a);
  if (!o.hidden) fade(X, a, 1);
  return a;
}
const sheetOf = (X, who) => X.sheets[who];
const HERO = { name: "udator" }; // written out for the self-test's conformance check
function person(X, who, u, d = 1, o = {}) {
  const name = /^man/.test(who) ? HERO.name : who;
  const a = X.C.actor(sheetOf(X, who), o.name || name, { speed: X.speed, cycle: 460, dress: (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false, glow: 60 }) });
  a.who = who;
  X.C.place(a, X.l + u, X.y, d);
  X.C.pose(a, F[o.pose || "stand"], d);
  a.el.dataset.pose = o.pose || "stand";
  a.el.dataset.who = who;
  a.el.style.opacity = "0";
  X.all.push(a);
  if (X.P.frost) breathes(X, a);
  if (!o.hidden) fade(X, a, 1);
  return a;
}
function pose(X, a, name, d = a.d) { X.C.pose(a, F[name], d); a.el.dataset.pose = name; }
const wear = (X, a, who) => { a.who = who; a.el.dataset.who = who; X.C.swap(a, sheetOf(X, who)); };
const wait = (X, ms) => $(X.C.wait(ms));
const act = async (X, a, name, ms, d = a.d) => { pose(X, a, name, d); await wait(X, ms); };
// walk to u; carry: two frames of a walk with something in the hands
async function go(X, a, u, carry, speed = a.speed) {
  const x = X.l + u;
  if (Math.abs(x - a.x) < 2) return true;
  a.carry = carry ? F[carry] : 0;
  a.el.dataset.pose = carry ? "walkCarry" : "walk";
  const ok = await X.C.walk(a, null, x, speed);
  a.carry = 0;
  if (ok) a.el.dataset.pose = "stand";
  return ok;
}
// a thing moved in an arc to (u, h)
async function arc(X, a, u, h, lift, ms, turn = 0) {
  const to = { x: X.l + u, y: X.y - h }, from = { x: a.x, y: a.y };
  if (turn) X.run.fx(a.el.fr, [{ transform: "rotate(0deg)" }, { transform: `rotate(${turn}deg)` }], { duration: ms });
  const ok = await X.C.move(a.el, arcFrames(from, to, lift, (x, y) => X.C.at(a, x, y)), ms);
  if (ok) X.C.place(a, to.x, to.y, a.d);
  return ok;
}
// a breath in the frost, beside the mouth, drifting the way the person looks
function breathes(X, a) {
  let next = 0, last = null;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    if (now < next || !shown(a.el)) return;
    next = now + 1500 + Math.random() * 500;
    const pace = was && now > was.now ? Math.min(60, (Math.abs(pos.x - was.x) / (now - was.now)) * 1100) : 0;
    const kid = /girl|boy/.test(a.who);
    rise(X.run, X.run.stage, X.S.puff, pos.x + pos.d * 12, pos.y - (kid ? 20 : 30), { dx: pos.d * (10 + pace), up: 7, ms: 1100, clear: true });
  }, 200);
}
// Water thrown: a fan of drops from hand to where they land; the wind bends it back.
function fan(X, from, to, n = 6) {
  const { run, P } = X, bend = P.wind ? -18 : 0;
  for (let i = 0; i < n; i++) {
    const el = frameEl(X.S.drop, 0, 0, 0, { attrs: "data-drop" }), k = (i - (n - 1) / 2);
    const end = { x: to.x + k * 4 + bend, y: to.y + ((i * 13) % 9) - 4 };
    run.stage.appendChild(el);
    const kf = arcFrames(from, end, 7 + k + (P.wind ? 6 : 0), (x, y) => ({ transform: `translate(${Math.round(x - 4)}px,${Math.round(y - 4)}px)` }));
    kf.forEach((f, j) => { f.opacity = j < kf.length - 2 ? 1 : j < kf.length - 1 ? 0.7 : 0; });
    run.fx(el, kf, { duration: 620, delay: i * 55, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  }
}
const at = (X, u, h) => ({ x: X.l + u, y: X.y - h });
const note = (X, x, y, dx = 10) => rise(X.run, X.run.stage, X.S.note, x, y, { dx, up: 44, ms: 1100, clear: true });
// from the fiddle, where the fiddler is now; pace: how far he walks while the note rises
const noteFrom = (X, a, pace = 0) => { const p = shown(a.el) && actorAt(a.el); if (p && p.x > X.l + 12 && p.x < X.l + X.w - 12) note(X, p.x + p.d * 14, p.y - 26, p.d * pace); };
function ring(X, x, y) {
  const el = document.createElement("div");
  el.dataset.ud = "ring";
  Object.assign(el.style, { position: "absolute", left: "0", top: "0", width: "18px", height: "8px", border: "2px solid #5b646e", borderRadius: "50%", boxShadow: "0 0 0 1px #ffffff" });
  X.run.stage.appendChild(el);
  const k = (s, op) => ({ transform: `translate(${Math.round(x - 11)}px,${Math.round(y - 6)}px) scale(${s})`, opacity: op });
  X.run.fx(el, [k(0.4, 1), k(2, 0)], { duration: 800, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}

// ---- the cart and those who draw it
// The cart's picture by what it has: state kept on the actor.
function cartOn(X, u, st, hidden) {
  const s = { deck: 2, rib: 1, wind: X.P.wind, snow: X.P.snow, ...st };
  const a = thing(X, cartSheet(s), "cart", u, 0, 0, 1, { hidden, n: 2, cycle: 360 });
  a.st = s;
  a.el.dataset.cart = stateText(s);
  return a;
}
const stateText = (s) => ["deck", "rib", "droop", "wet", "blanket", "rest"].map((k) => `${k}:${+s[k] || 0}`).join(" ");
function cartSet(X, a, o) {
  Object.assign(a.st, o);
  a.el.dataset.cart = stateText(a.st);
  X.C.swap(a, cartSheet(a.st));
}
// who sits in the cart: where, and how high
const seatU = (u) => u + 16;
const SEAT = 8;
// A train walking left: cart at u0 to u1. list: [actor, offset from the cart, walk { carry } or frames, height, pose after]
async function train(X, cart, list, u0, u1, speed, o = {}) {
  const { C, run } = X, D = u0 - u1, ms = (Math.abs(D) / speed) * 1000, lo = o.lo, hi = o.hi, waits = [];
  const all = [[cart, 0], ...list], dims = [];
  for (const [a, off, walkPose, h = 0] of all) {
    const x0 = X.l + u0 + off, x1 = X.l + u1 + off;
    C.place(a, x0, X.y - h, a.d);
    if (a === cart) C.pose(a, { from: 0, n: 2, ms: 300 }, 1);
    else if (Array.isArray(walkPose)) { C.pose(a, { from: F[walkPose[0]], n: 2, ms: 440 }, a.d); a.el.dataset.pose = walkPose[0]; }
    else if (walkPose === "walk") { C.pose(a, -1, a.d); a.el.dataset.pose = "walk"; }
    if (lo != null) {
      // only between the card's ends is anybody seen: they come and go there
      const op = (x) => Math.max(0, Math.min(1, Math.min(x - (X.l + lo), X.l + hi - x) / 14));
      a.el.style.opacity = String(op(x0));
      dims.push([a.el, op(x1), run.fx(a.el, Array.from({ length: 41 }, (_, i) => ({ opacity: op(x0 + ((x1 - x0) * i) / 40) })), { duration: ms, fill: "forwards" })]);
    }
    a.x = x1;
    waits.push(C.move(a.el, [C.at(a, x0, X.y - h), C.at(a, x1, X.y - h)], ms));
  }
  const ok = (await Promise.all(waits)).every(Boolean);
  if (!ok) return false;
  for (const [el, v, an] of dims) { el.style.opacity = String(v); an.cancel(); }
  C.pose(cart, 0, 1);
  for (const [a, , walkPose, , after] of list) if (walkPose) pose(X, a, after || "stand");
  return true;
}
// Two pull at the shaft, one pushes: → the three
const drawers = (X, u, n = 3) => [-58, -32, 46].slice(0, n).map((du) => person(X, "lad", u + du, -1, { hidden: true }));
const drawList = (three) => [[three[0], -58, ["pull0"], 0, "pull"], [three[1], -32, ["pull0"], 0, "pull"], ...(three[2] ? [[three[2], 46, ["push0"], 0, "push"]] : [])];
const manWho = (P, wet) => (P.cold ? (wet ? "manWrap" : "manDryWrap") : wet ? "manWet" : "man");
// in front of what comes through it, thinning as the cart comes out
const fogAt = (X, u) => { if (!X.P.fog) return; for (const [du, h] of [[-18, -6], [22, 6]]) { const f = thing(X, X.S.fog, "fog", u + du, h, 0, 1, { hidden: true }); f.el.style.zIndex = "3"; fade(X, f, 0.85); X.run.later(1800, () => { if (!X.C.halted) fade(X, f, 0, 2200); }); } };

// ---- the set of a yard: the shed, the logs, the block
const LOG_U = (k, i) => k.block - 30 - i * 15;
// a roof on two posts from u; wide (a storm): a second roof beside it, over everybody
function shedOn(X, u, wide) {
  const sp = wide ? X.S.shedWide : X.S.shedSmall;
  thing(X, sp, "shed", u + sp.w / 2, 0);
  if (wide) thing(X, X.S.shedSmall, "shed", u + sp.w - 16 + X.S.shedSmall.w / 2, 0);
}
// the halves lying round the block
function split(X, k, n) {
  const spots = [-24, -18, -38, -50, -62, -72, -84, -12];
  for (let i = 0; i < n * 2; i++) thing(X, X.S.lying, "half", k.block + spots[i % spots.length] + (i > 7 ? 5 : 0), i % 5 === 4 ? 6 : 0);
}
const logsRow = (X, k, n = 5, from = 0) => Array.from({ length: n - from }, (_, i) => thing(X, X.S.log, "log", LOG_U(k, i + from), 0));
const yardSpots = (X) => (X.wide ? { man: 20, block: 130 } : { man: 14, block: 116 });

// ---- the door: it opens first; who is inside is behind the leaf until it does
async function swing(X, door, frames) {
  for (const f of frames) { X.C.pose(door, f, 1); door.el.dataset.door = String(f); await wait(X, 170); }
}
const doorOn = (X, u) => { const d = thing(X, X.S.door, "door", u, 0); d.el.dataset.door = "0"; return d; };
async function comeOut(X, door, who, u, d, o = {}) {
  door.el.style.zIndex = "2";
  const a = person(X, who, u, d, { ...o, hidden: true });
  a.el.style.opacity = "1";
  await swing(X, door, [1, 2]);
  door.el.style.zIndex = "";
  return a;
}
async function goIn(X, door, a) {
  door.el.style.zIndex = "2";
  await swing(X, door, [1, 0]);
  a.el.style.opacity = "0";
}

// ---- the scenes
async function yard(X) {
  const { P } = X, k = yardSpots(X), W = X.w;
  shedOn(X, k.block - 62, false);
  thing(X, X.S.block, "block", k.block);
  thing(X, X.S.axe, "axe", k.block + 5, 10);
  const after = P.cell === 5 || P.cell === 4;
  if (after) { split(X, k, 4); logsRow(X, k, 5, 4); } else logsRow(X, k);
  const cu = W - 52;
  thing(X, X.S.gate, "gate", W - 14);
  cartOn(X, cu, after ? { droop: 1, wet: 1, rest: 1 } : { deck: 0, rib: 0, rest: 1 });
  const hen = thing(X, X.S.hen, "hen", seatU(cu), 20, 0, -1);
  if (X.look.glow) X.run.glow(hen.el, 60, hen.w / 2, hen.h / 2);
  await wait(X, 3500);
  X.C.pose(hen, 1, -1); await wait(X, 1200);
  for (const [d, f] of [[1, 2], [1, 1], [-1, 2], [-1, 1]]) { X.C.pose(hen, f, d); await wait(X, 500); }
  await wait(X, 600);
  X.C.pose(hen, 0, -1);
  await wait(X, 2800);
}

async function hide(X) {
  const { S, C, wide } = X, k = yardSpots(X), W = X.w, du = W - 24;
  shedOn(X, k.block - 62, false);
  thing(X, S.block, "block", k.block);
  thing(X, S.axe, "axe", k.block + 5, 10);
  const logs = logsRow(X, k);
  const door = doorOn(X, du);
  cartOn(X, du - 66, { deck: 0, rib: 0, rest: 1 });
  await wait(X, 500);
  const man = await comeOut(X, door, "manShirt", du, -1);
  const lu = LOG_U(k, 0), stand = k.block + 20;
  await $(go(X, man, wide ? stand + 24 : stand, null));
  await swing(X, door, [1, 0]);
  const wife = await comeOut(X, door, "wife", du, -1, { pose: "fold" });
  // over both shoulders
  await act(X, man, "look", 800, 1);
  await act(X, man, "stand", 300, -1);
  await act(X, man, "look", 800, -1);
  await $(go(X, man, lu + 10));
  await act(X, man, "bend", 500, -1);
  logs[0].el.style.opacity = "0";
  await act(X, man, "holdLog", 700, -1);
  await act(X, man, "thumb", 1200);
  note(X, man.x - 24, X.y - 34, -10);
  await act(X, man, "thumb2", 900);
  await act(X, man, "thumb", 400);
  await act(X, man, "thumb2", 700);
  await act(X, man, "bend", 450);
  logs[0].el.style.opacity = "1";
  C.pose(logs[0], 1, 1);
  await wait(X, 400);
  // the logs shuffled like cups
  await $(go(X, man, LOG_U(k, 1) + 14));
  const pos = [0, 1, 2].map((i) => LOG_U(k, i));
  const order = [0, 1, 2];
  for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) {
    pose(X, man, "pick", -1);
    const i = order.indexOf(a), j = order.indexOf(b);
    await $(Promise.all([arc(X, logs[i], pos[b], 0, 10, 600), arc(X, logs[j], pos[a], 0, 0, 600)]).then((r) => r.every(Boolean)));
    order[i] = b; order[j] = a;
  }
  await act(X, man, "laugh", 900, 1);
  await act(X, man, "stand", 500, 1);
  await goIn(X, door, wife);
  await wait(X, 300);
}

async function deckCart(X) {
  const { S, C } = X, W = X.w, cu = X.wide ? W - 92 : W - 70;
  thing(X, S.gate, "gate", W - 14);
  const cart = cartOn(X, cu, { deck: 0, rib: 0, rest: 1 });
  const pile = cu - (X.wide ? 100 : 82);
  thing(X, S.branches, "branches", pile, 0);
  const kids = [person(X, "girl", pile - 40, 1), person(X, "boy", pile - 20, 1)];
  await wait(X, 500);
  const bring = async (a, u, deck) => {
    await $(go(X, a, pile - 12, null));
    await act(X, a, "bend", 400, 1);
    await act(X, a, "branch", 300, 1);
    await $(go(X, a, u, "branchA"));
    await act(X, a, "tie", 900, 1);
    cartSet(X, cart, { deck });
    await act(X, a, "reach", 300);
  };
  // the boy to the shaft's end of the seat, the girl behind the cart for the far end
  await bring(kids[1], cu - 16, 1);
  await $(go(X, kids[1], pile - 40));
  await bring(kids[0], cu + 16, 2);
  await $(go(X, kids[0], cu + 46));
  await act(X, kids[1], "bend", 300, 1);
  pose(X, kids[1], "ribbon", 1);
  await $(go(X, kids[1], cu - 50, "ribbonA"));
  await act(X, kids[1], "tieLow", 1100, 1);
  cartSet(X, cart, { rib: 1 });
  await act(X, kids[1], "laugh", 400);
  // she tries the seat
  const girl = kids[0];
  await $(go(X, girl, seatU(cu)));
  pose(X, girl, "sit", -1);
  await $(arc(X, girl, seatU(cu), 14, 14, 500));
  pose(X, girl, "sitLaugh", -1);
  await wait(X, 900);
  const wife = person(X, "wife", W - 16, -1);
  await $(go(X, wife, seatU(cu) + 22));
  await act(X, wife, "holdR", 600, -1);
  pose(X, girl, "laugh", -1);
  await $(arc(X, girl, seatU(cu) + 2, 16, 8, 500));
  pose(X, wife, "reachLow", -1);
  // she carries her down: both move together, so her hands stay on the child
  const to = cu - 20;
  await $(Promise.all([arc(X, girl, to, 0, 6, 900), arc(X, wife, to + (wife.x - girl.x), 0, 0, 900)]).then((r) => r.every(Boolean)));
  await act(X, wife, "laugh", 300, -1);
  await act(X, girl, "laugh", 900, 1);
}

// The lads come in at the gate, split logs until the coin drops out.
async function coin(X) {
  const { S, C, P, run, wide } = X, W = X.w, k = yardSpots(X);
  shedOn(X, P.storm ? 4 : k.block - 62, P.storm && wide);
  thing(X, S.block, "block", k.block);
  const axe = thing(X, S.axe, "axe", k.block + 5, 10);
  const logs = logsRow(X, k);
  thing(X, S.gate, "gate", W - 14);
  if (wide) cartOn(X, W - 46, { rest: 1 });
  const man = person(X, X.P.wetMan ? manWho(P, true) : "man", k.man, 1, { pose: "behind" });
  const spots = wide ? [204, 232, 260, 288] : [182];
  const end = W - 12;
  const chopper = person(X, "lad", end, -1);
  await wait(X, 500);
  const walks = [go(X, chopper, k.block + 20, null, 62)];
  const others = [];
  for (let i = 0; i < spots.length; i++) {
    await wait(X, 450);
    const a = person(X, "lad", end, -1);
    others.push(a);
    walks.push(go(X, a, spots[wide ? i : 0], null, 56));
  }
  await $(Promise.all(walks).then((r) => r.every(Boolean)));
  await wait(X, 300);
  for (let n = 0; n < 4; n++) {
    const log = logs[n], lu = LOG_U(k, n);
    await $(go(X, chopper, lu + 10, null, 80));
    await act(X, chopper, "bend", 300, -1);
    log.el.style.opacity = "0";
    pose(X, chopper, "carry", -1);
    await wait(X, 200);
    await $(go(X, chopper, k.block + 20, "carryA", 80));
    await act(X, chopper, "put", 300, -1);
    C.place(log, X.l + k.block, X.y - 12);
    log.el.style.opacity = "1";
    await wait(X, 250);
    await act(X, chopper, "grab", 300, -1);
    axe.el.style.opacity = "0";
    await act(X, chopper, "axeHi", 550, -1);
    await act(X, chopper, "axeLo", 150, -1);
    log.el.style.opacity = "0";
    const halves = [thing(X, S.halfL, "half", k.block - 3, 12, 0, 1, { hidden: true }), thing(X, S.halfR, "half", k.block + 3, 12, 0, 1, { hidden: true })];
    // each half flies off, turning, drops on the floor, bounces once and stays
    [[halves[0], LOG_U(k, n), 12, -90], [halves[1], k.block + 34 + n * 11, 20, 90]].forEach(([h, u, lift, turn]) => {
      h.el.style.opacity = "1";
      arc(X, h, u, 0, lift, 450, turn).then((ok) => {
        if (!ok) return;
        h.el.style.opacity = "0";
        const flat = thing(X, S.lying, "half", u, 0, 0, 1, { hidden: true });
        flat.el.style.opacity = "1";
        arc(X, flat, u, 0, 5, 220);
      });
    });
    puff(run, X.l + k.block, X.y - 16, { n: 6, spread: 22, colour: "#ecd09a" });
    const c = n === 3 ? thing(X, S.coin, "coin", k.block, 14, 0, 1, { hidden: true }) : null;
    if (c) { c.el.style.opacity = "1"; arc(X, c, k.block + 6, 0, 22, 600).then((ok) => { if (ok) ring(X, c.x, X.y - 2); }); }
    await wait(X, 450);
    // the axe back into the block
    await act(X, chopper, "grab", 250, -1);
    axe.el.style.opacity = "1";
    pose(X, chopper, "stand", -1);
    if (n < 3) {
      if (n === 2) { pose(X, man, "whistle", 1); note(X, man.x + 20, X.y - 34); run.later(500, () => { if (!C.halted) note(X, man.x + 22, X.y - 36); }); }
      else pose(X, man, "shrug", 1);
      await wait(X, 900);
      if (n < 2) pose(X, man, "behind", 1);
    } else {
      await wait(X, 250);
      await act(X, chopper, "pick", 400, -1);
      // flipped up, turning, and caught
      pose(X, chopper, "flip", -1);
      const hand = k.block + 20 - 17;
      C.place(c, X.l + hand, X.y - 24);
      C.pose(c, { from: 0, n: 4, ms: 360 }, 1);
      await $(arc(X, c, hand, 24, 30, 900));
      c.el.style.opacity = "0";
      pose(X, chopper, "coinUp", -1);
      pose(X, man, "look", 1);
      for (let i = 0; i < 6; i++) {
        others.forEach((a) => pose(X, a, i % 2 ? "cheer2" : "cheer", -1));
        await wait(X, 380);
      }
      // beat 5: a hand to his forehead
      await act(X, man, "slap", 1500, 1);
      await act(X, man, "laugh", 700, 1);
    }
  }
  X.D && diaryMark(X.D, "split");
}

// He bolts for the gate and is caught by the arms in three steps.
async function run_(X) {
  const { S, C, P, wide } = X, W = X.w, k = yardSpots(X), cu = W - 60, mu = wide ? 140 : 66;
  shedOn(X, k.block - 62, false);
  thing(X, S.block, "block", k.block);
  thing(X, S.axe, "axe", k.block + 5, 10);
  split(X, { block: k.block }, wide ? 4 : 1);
  thing(X, S.gate, "gate", W - 14);
  const cart = cartOn(X, cu, { rest: 1 });
  const man = person(X, "man", mu, -1);
  const back = person(X, "lad", mu - 40, 1), front = person(X, "lad", mu + 112, -1);
  const third = wide ? person(X, "lad", 44, 1) : null;
  await wait(X, 900);
  await act(X, man, "look", 800, 1);
  // the bolt: three steps, and a friend steps into his way
  man.el.dataset.pose = "run";
  C.pose(man, { from: F.run0, n: 2, ms: 280 }, 1);
  await $(Promise.all([
    C.move(man.el, [C.at(man, man.x, X.y), C.at(man, X.l + mu + 60, X.y)], 1200).then((ok) => { if (ok) C.place(man, X.l + mu + 60, X.y); return ok; }),
    go(X, front, mu + 96, null, 30),
  ]).then((r) => r.every(Boolean)));
  pose(X, front, "laugh", -1);
  await act(X, man, "laugh", 600, 1);
  // he turns back: the other is there, face to face; they take him by the arms
  pose(X, man, "laugh", -1);
  await $(go(X, back, mu + 34, null, 70));
  pose(X, back, "link", 1);
  await $(go(X, front, mu + 86, null, 30));
  pose(X, front, "link", -1);
  await act(X, man, "held", 900, -1);
  if (third) pose(X, third, "laugh", 1);
  // all three walk to the cart, arm in arm
  const su = seatU(cu);
  await $(Promise.all([go(X, front, su + 26, "linkLA", 46), go(X, man, su, "heldA", 46), go(X, back, su - 26, "linkA", 46)]).then((r) => r.every(Boolean)));
  pose(X, back, "link", 1);
  pose(X, front, "link", -1);
  pose(X, man, "held", -1);
  await wait(X, 700);
  pose(X, man, "sitLaugh", -1);
  await $(arc(X, man, su, SEAT, 12, 700));
  await wait(X, 700);
  pose(X, back, "stand", 1);
  pose(X, front, "stand", -1);
  await $(Promise.all([go(X, back, su - 44), go(X, front, Math.min(W - 10, su + 30))]).then((r) => r.every(Boolean)));
  pose(X, back, "laugh", 1);
  if (P.cold) {
    // a blanket round him, laid by a lad
    pose(X, front, "blanket", -1);
    await wait(X, 500);
    await $(go(X, front, su + 20, "blanketA"));
    await act(X, front, "reachLow", 450, -1);
    wear(X, man, "manDryWrap");
    pose(X, front, "holdR", -1);
    await wait(X, 600);
    pose(X, front, "laugh", -1);
  }
  await act(X, man, "sitFold", 1400, -1);
  await act(X, man, "sitLaugh", 1800, -1);
}

// At the stream: the cart stops at the water's edge, the lads splash him, he climbs down and splashes back.
async function stream(X) {
  const { C, P, run, wide, D } = X, W = X.w, at_ = X.stage;
  const { cu, mu, three: roomy_ } = at_, su = seatU(cu), shift = 90;
  const wetStart = P.wetMan;
  const cart = cartOn(X, cu + shift, {}, true);
  const man = person(X, manWho(P, wetStart), su + shift, -1, { hidden: true, pose: "sit" });
  const three = drawers(X, cu + shift, roomy_ ? 3 : 2);
  const lead = roomy_ ? person(X, "lad", cu - 96 + shift, -1, { hidden: true }) : null;
  const kids = at_.kids.map((u, i) => person(X, i ? "boy" : "girl", u, 1));
  fogAt(X, cu);
  await wait(X, 500);
  // in from the card's right end
  await $(train(X, cart, [[man, 16, null, SEAT], ...drawList(three), ...(lead ? [[lead, -96, "walk"]] : [])], cu + shift, cu, 44 * (P.storm ? LOOKS.HURRY : 1), { lo: -60, hi: W + 4 }));
  cartSet(X, cart, { rest: 1 });
  // beat 1: three lads (two on a narrow card) step into the stream
  const lads = roomy_ ? [lead, three[0], three[1]] : [three[0], three[1]];
  await $(Promise.all([...lads.map((a, i) => go(X, a, at_.lads[i], null, 40)), ...(three[2] ? [go(X, three[2], Math.min(cu + 54, W - 10), null, 30)] : [])]).then((r) => r.every(Boolean)));
  lads.forEach((a) => pose(X, a, "wStand", 1));
  if (three[2]) pose(X, three[2], "stand", -1);
  await wait(X, 900);
  // beat 2: they scoop and throw; he ducks under his hat
  const flick = P.cold, n = flick ? 3 : 6, throwOf = (i) => (flick ? "wFlick" : i % 2 ? "wThrow2" : "wThrow");
  const handOf = (a) => ({ x: a.x + a.d * 20, y: X.y - 20 });
  const chest = (a) => ({ x: a.x + a.d * 4, y: a.y - 22 });
  const answer = P.rain ? "sitShrug" : P.hot ? "sitLaugh" : "sitDuck";
  // a low swing, the water leaves the hand, the arm is down again
  const toss = async (a, to, i, count, after = "wLaugh") => {
    await wait(X, i * 130);
    pose(X, a, throwOf(i), a.d);
    fan(X, handOf(a), to(), count);
    await wait(X, 330);
    pose(X, a, after, a.d);
  };
  const all = (list) => Promise.all(list);
  const volley = async (times) => {
    for (let t = 0; t < times; t++) {
      lads.forEach((a) => pose(X, a, "wScoop", 1));
      await wait(X, 600);
      // he is sitting on the seat, well above the water
      const tosses = all(lads.map((a, i) => toss(a, () => ({ x: man.x - 4, y: man.y - 22 }), i, n)));
      await wait(X, 450);
      pose(X, man, answer, -1);
      await tosses;
      if (!wetStart && !t) { wear(X, man, manWho(P, true)); if (D) diaryMark(D, "wet"); }
      await wait(X, 500);
    }
  };
  await volley(flick ? 3 : 1);
  cartSet(X, cart, { wet: 1 });
  await wait(X, 700);
  pose(X, man, "sitLaugh", -1);
  await wait(X, 600);
  // beat 3: up, down into the water, and back at them
  if (P.cold) { cartSet(X, cart, { blanket: 1 }); wear(X, man, "manWet"); }
  pose(X, man, "stand", -1);
  await $(arc(X, man, su, 20, 4, 300));
  await wait(X, 300);
  man.el.dataset.pose = "stepping";
  await $(arc(X, man, mu, 0, 24, 600));
  pose(X, man, "wStand", -1);
  await wait(X, 400);
  pose(X, man, "wScoop", -1);
  await wait(X, 700);
  const first = lads[lads.length - 1];
  const back = toss(man, () => chest(first), 1, n + 2);
  await wait(X, 550);
  pose(X, first, "wHit", 1);
  await back;
  await wait(X, 400);
  lads.forEach((a) => pose(X, a, "wLaugh", 1));
  kids.forEach((a) => pose(X, a, "laugh", 1));
  await wait(X, 700);
  // beat 4: both ways, three throws each (one in a storm)
  const times = P.storm ? 1 : 3;
  for (let t = 0; t < times; t++) {
    pose(X, man, "wScoop", -1);
    lads.forEach((a) => pose(X, a, "wScoop", 1));
    await wait(X, 450);
    // one lad after another, and he back at one of them
    const tosses = all([...lads.map((a, i) => toss(a, () => chest(man), (i + t) % lads.length, n - 2)), toss(man, () => chest(lads[(t + 1) % lads.length]), 1, n)]);
    // the children get a share
    if (kids.length) run.later(300, () => { if (!C.halted) fan(X, at(X, at_.water.x + 16, 20), { x: kids[1].x + 4, y: X.y - 16 }, flick ? 2 : 4); });
    await tosses;
    await wait(X, 300);
    kids.forEach((a) => pose(X, a, "shriek", 1));
    await wait(X, 450);
    kids.forEach((a) => pose(X, a, "laugh", 1));
  }
  await wait(X, 300);
  if (P.hot) { await act(X, man, "wSit", 1600, -1); }
  // beat 5: all dripping; the hat shaken out and put on; a handshake
  lads.forEach((a) => pose(X, a, "wDrip", 1));
  await act(X, man, "wDrip", 900, -1);
  for (let i = 0; i < 6; i++) {
    pose(X, man, i % 2 ? "wShake2" : "wShake", -1);
    if (i % 2) fan(X, { x: man.x - 18, y: X.y - 20 }, { x: man.x - 30, y: X.y - 8 }, 3);
    await wait(X, 330);
  }
  await act(X, man, "wPutOn", 800, -1);
  await act(X, man, "wStand", 300, -1);
  // he wades up to shake hands
  const x = X.l + mu - 38;
  pose(X, first, "wStand", 1);
  await $(C.move(first.el, [C.at(first, first.x, X.y), C.at(first, x, X.y)], Math.max(200, Math.abs(x - first.x) * 30)));
  C.place(first, x, X.y);
  lads.forEach((a) => { if (a !== first) pose(X, a, "wLaugh", 1); });
  for (let i = 0; i < 5; i++) {
    pose(X, first, i % 2 ? "wHand2" : "wHand", 1);
    pose(X, man, i % 2 ? "wHand2" : "wHand", -1);
    await wait(X, 260);
  }
  await wait(X, 300);
  pose(X, first, "wLaugh", 1);
  await act(X, man, "wLaugh", 1200, -1);
}

// The cart goes round the village: pulled, pushed, the fiddlers behind, the children alongside.
async function ride(X, o = {}) {
  const { P, L } = X, W = X.w;
  const children = o.kind === "children";
  const speed = Math.max(40, (W + 240) / 15) * (P.storm ? LOOKS.HURRY : 1);
  const cart = cartOn(X, -300, children ? { deck: 1, rib: 0 } : { wet: !o.bare }, true);
  const list = [];
  if (children) {
    const a = person(X, "girl", -300, -1, { hidden: true }), b = person(X, "boy", -300, -1, { hidden: true });
    list.push([a, -54, ["pull0"], 0, "pull"], [b, -30, ["pull0"], 0, "pull"]);
  } else {
    const man = person(X, manWho(P, true), -300, -1, { hidden: true, pose: L ? "sit" : "sitLaugh" });
    const three = drawers(X, -300);
    const fid = [person(X, "lad", -300, -1, { hidden: true, name: "fiddler", pose: "play0" }), person(X, "lad", -300, -1, { hidden: true, name: "fiddler", pose: "play1" })];
    list.push([man, 16, null, SEAT], ...drawList(three), [fid[0], 74, ["playA"], 0, "play0"], [fid[1], 100, ["playA"], 0, "play1"]);
    if (!o.bare) {
      const kids = [person(X, "girl", -300, -1, { hidden: true }), person(X, "boy", -300, -1, { hidden: true })];
      list.push([kids[0], -84, ["w0"], 0], [kids[1], -108, ["w0"], 0]);
    }
    X.run.later(900, async () => {
      for (let i = 0; !X.C.halted && !X.run.dead && man.el.isConnected; i++) {
        if (o.wave) pose(X, man, i % 2 ? "sitWave2" : "sitWave", -1);
        if (i % 2 === 0 && !X.over) noteFrom(X, fid[i % 4 ? 1 : 0], Math.min(60, speed * 1.1));
        if (!(await X.C.wait(450))) return;
      }
    });
  }
  const back = children ? 20 : 112, front = children ? -66 : -118;
  fogAt(X, W - 40);
  await $(train(X, cart, list, W - front - 16, -back + 16, speed, { lo: 0, hi: W }));
  X.over = true;
}

// The yard at dusk: the table, the empty pocket, the ring.
async function feast(X) {
  const { S, C, P, run, wide } = X, W = X.w;
  const du = W - 20, tu = wide ? W - 92 : W - 76, mu = tu - (wide ? 44 : 38);
  if (P.storm) shedOn(X, wide ? mu - 190 : tu - 60, wide);
  const door = doorOn(X, du);
  const table = thing(X, S.table, "table", tu, 0, 0);
  const man = person(X, manWho(P, true).replace(/Wrap|DryWrap/, "Wet"), mu, -1);
  const fid = wide ? [person(X, "lad", 16, 1, { name: "fiddler", pose: "play0" }), person(X, "lad", 42, 1, { name: "fiddler", pose: "play1" })] : [person(X, "lad", 14, 1, { name: "fiddler", pose: "play0" })];
  const who = wide ? ["lad", "girl", "lad", "boy"] : ["girl", "boy"];
  const u0 = wide ? 78 : 40;
  const ring_ = who.map((w, i) => person(X, w, u0 + i * 24, 1));
  await wait(X, 800);
  const wife = await comeOut(X, door, "wife", du, -1, { pose: "dish" });
  await $(go(X, wife, tu + 36, "dishA", 40));
  await act(X, wife, "dish", 400, -1);
  await act(X, wife, "put", 400, -1);
  C.pose(table, 1, 1);
  await act(X, wife, "stand", 300, -1);
  await act(X, man, "pocket", 2400, -1);
  pose(X, man, "laugh", -1);
  pose(X, wife, "laugh", -1);
  ring_.forEach((a) => pose(X, a, "laugh", 1));
  await wait(X, 800);
  // four steps each way
  const playing = async () => {
    for (let i = 0; i < 22 && !C.halted && !run.dead; i++) {
      fid.forEach((a, j) => pose(X, a, (i + j) % 2 ? "play1" : "play0", 1));
      if (i % 3 === 0 && !X.over) noteFrom(X, fid[0]);
      if (!(await C.wait(380))) return;
    }
  };
  playing();
  for (const dir of [1, -1, 1, -1]) {
    for (let s = 1; s <= 4; s++) {
      ring_.forEach((a) => {
        pose(X, a, ["dance0", "dance1", "dance2", "dance1"][s - 1], 1);
        const to = a.x + dir * 6;
        C.move(a.el, [C.at(a, a.x, X.y), C.at(a, (a.x + to) / 2, X.y - 4), C.at(a, to, X.y)], 340);
        a.x = to;
      });
      await wait(X, 380);
    }
  }
  pose(X, man, "laugh", -1);
  X.over = true;
  // and in she goes again
  await $(go(X, wife, du, null, 50));
  await act(X, wife, "stand", 100, -1);
  await goIn(X, door, wife);
  await wait(X, 300);
}

// Nothing wide enough: along the bottom of the screen.
async function along(X) {
  const { C, P, S } = X, W = X.w;
  if (P.walk === "ride") return ride(X, { wave: true, bare: true });
  if (P.walk === "children") return ride(X, { kind: "children" });
  const speed = Math.max(40, W / 14);
  if (P.walk === "alone") {
    const man = person(X, "manShirt", 12, 1);
    man.speed = speed;
    await $(go(X, man, W * 0.4));
    for (const d of [-1, 1, -1]) await act(X, man, "look", 800, d);
    await act(X, man, "laugh", 500, 1);
    await $(go(X, man, W - 14));
  } else {
    const hen = thing(X, S.hen, "hen", 12, 0, 1, 1, { n: 2 });
    if (X.look.glow) X.run.glow(hen.el, 60, hen.w / 2, hen.h / 2);
    const leg = async (u) => { C.pose(hen, { from: 1, n: 2, ms: 300 }, 1); const x = X.l + u; const ok = await C.move(hen.el, [C.at(hen, hen.x, X.y), C.at(hen, x, X.y)], (Math.abs(x - hen.x) / speed) * 1000); hen.x = x; C.pose(hen, 1, 1); return ok; };
    await $(leg(W * 0.45));
    await wait(X, 900);
    await $(leg(W - 12));
  }
  for (const a of X.all) fade(X, a, 0, 500);
  await wait(X, 550);
}

// ---- the cards of a sequence
const roomy = (run) => DECOR.forPass(run.owner).filter((c) => c.room >= 60);
function cardsFor(run, scene) {
  const all = roomy(run), W = run.ud, spot = { w: 160, up: 66 };
  const pickFrom = (min, not) => blankFirst(upperCards(all, min, 0.9).filter((c) => c.el !== not), spot)[0] || null;
  let home = all.find((c) => c.el === W.yard);
  if (!home) { home = pickFrom(280) || pickFrom(180); W.yard = home && home.el; }
  if (!home) return null;
  let river = all.find((c) => c.el === W.river);
  if (!river) {
    // the stream where least is drawn above it
    const cost = (c) => inkCost(c, c.l + 10, Math.min(c.width - 20, 260), 46);
    const wideOnes = upperCards(all, 280, 0.9).filter((c) => c.el !== home.el).sort((a, b) => cost(a) - cost(b));
    river = wideOnes[0] || (home.width >= 280 ? home : pickFrom(180, home.el) || home);
    W.river = river.el;
  }
  return { home, river, card: scene === "stream" || scene === "ride" ? river : home };
}
const PLAY = { yard, hide, "deck-cart": deckCart, coin, run: run_, stream, ride, feast };

async function udatorsDay(run, ctx) {
  if (!(await run.settle(800))) return;
  const W = run.ud || (run.ud = {}), D = diaryOf(run, "udDate", { turn: {} });
  const c = cell(ctx), P = planOf(ctx, D.st, D.turn[c] || 0), S = sprites(), look = LOOKS.of(ctx);
  const on = cardsFor(run, P.scene);
  D.turn[c] = P.next;
  // the stream stands all day; on the yard's own card only while he is at it
  if (on && (on.river !== on.home || P.scene === "stream")) waterOn(run, P, on.river);
  const own = on && on.river === on.home && P.scene === "stream";
  const y = on ? on.card.top - (on.card.cap ? 2 : 0) : innerHeight - 4;
  const leg = on ? cardLeg(on.card, 1, 8) : { ...edgeLeg(1, 40), y };
  const ok = await castPass(run, { legs: on ? [leg] : null, speed: 44 * (P.storm ? LOOKS.HURRY : 1), cycle: 460, stand: F.stand }, async (C) => {
    const X = { run, ctx, P, S, C, D, look, y, all: [], speed: 44 * (P.storm ? LOOKS.HURRY : 1), sheets: SHEETS[P.view](), l: on ? on.card.l : 0, w: on ? on.card.width : innerWidth };
    X.stage = on ? stageOn(X.w) : null;
    X.wide = !!(X.stage && X.stage.wide);
    X.L = !!on;
    if (!(await C.wait(200))) return false;
    run.stage.dataset.udScene = on ? P.scene : `walk-${P.walk}`;
    if (!on) { await along(X); return true; }
    if (P.scene === "ride") await ride(X); else await PLAY[P.scene](X);
    // the whole picture goes at once
    await $(Promise.all(X.all.filter((a) => a.el.style.opacity !== "0").map((a) => fade(X, a, 0, 600))).then((r) => r.every(Boolean)));
    return true;
  });
  if (own && W.water && !W.water.dead) { const d = W.water; W.water = null; DECOR.retire(d); }
  return ok;
}

defineSeason({
  id: "udatoriul-ro",
  name: "Udătoriul",
  since: "0.3.7",
  cultures: ["romania"],
  date: DATE.orthodoxEaster(1),
  region: "Maramureș",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: udatorsDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the Udător", select: '[data-sf-actor="udator"]' },
    decor: { name: "the stream", id: "ud-water", min: 1 },
  },
  internals: { ART, UD_PAL, SHEETS, VIEWS, WHO, POSES, NAMES, F, figure, cartArt, SCENES, sceneAt, sceneOf, planOf, stageOn },
});
