// bele-poklade-rs: Bele poklade, the last Sunday before the Easter fast (three masked children go from gate to gate with their dog, who gets a disguise too; a swing, a father's plea, a straw fire, a row of eggs)
//
// Nobody is blackened, nobody carries a weapon, no child goes near the fire.
// The dog, the mouse, the family and the single straw are the show's own.

const BP_PAL = {
  ...PAL, f: "#efe0bd", F: "#b7a070", c: "#f08c6a", t: "#fffdf0", i: "#5a2a20",
  Y: "#f2c62c", y: "#b98d12", G: "#43b45a", g: "#237a38", R: "#e4463a", r: "#9c231b",
  B: "#8a5a36", q: "#5f3b22", U: "#3f6fc4", V: "#284a8c", J: "#c0622c", j: "#85401a",
  E: "#3f8f55", L: "#e9e5da", l: "#b9b3a4", M: "#8c8f98", m: "#63666f", D: "#4a4652",
  P: "#8fc995", p: "#4f8f5c", h: "#9a9a9e", H: "#2a2420", Z: "#f4f4ee", z: "#8f8f88",
  W: "#c9a36a", w: "#8c6a3e", S: "#ffd23a", O: "#f28c1e", X: "#d8452a", n: "#ffffff", N: "#c9d6e8",
};

// ---- people
// One grid for every person; feet on the last row, facing right.
const GW = 30, GH = 36, CX = 14, FOOT = GH - 1;
const WHO = {
  little: { h: 19, coat: "Y", shade: "y", hw: 4, flare: 3, long: true, sleeves: 3, hair: "kid", hc: "B", mo: "q", gap: true },
  brother: { h: 22, coat: "G", shade: "g", hw: 4, flare: 3, long: true, hair: "short", hc: "H", mo: "Z" },
  sister: { h: 25, coat: "R", shade: "r", hw: 4, flare: 3, long: true, hair: "plait", hc: "B", mo: "H" },
  neighbour: { h: 27, coat: "B", shade: "q", hw: 5, flare: 2, skirt: true, apron: true, hair: "bun", hc: "h" },
  father: { h: 30, coat: "L", shade: "l", vest: "M", over: "D", hw: 4, flare: 0, hair: "short", hc: "H", hat: true },
  grandpa: { h: 29, coat: "B", shade: "q", hw: 4, flare: 0, hair: "bald", hc: "h", beard: true },
  mother: { h: 28, coat: "U", shade: "V", hw: 4, flare: 2, skirt: true, hair: "plait", hc: "H" },
  lad: { h: 29, coat: "J", shade: "j", hw: 4, flare: 0, hair: "curls", hc: "H" },
  lass: { h: 27, coat: "E", shade: "g", hw: 4, flare: 0, hair: "plait", hc: "S" },
  plain: { h: 19, coat: "P", shade: "p", hw: 3, flare: 1, skirt: true, hair: "kid", hc: "B" },
};
// ra: the near hand, la: the far one, from its shoulder, on a grown-up (x: the way faced).
const REST = { ra: [2, 9], la: [-2, 9] };
const POSE = {
  w0: { legs: 0, ra: [4, 8], la: [-1, 9] }, w1: { legs: 1, ...REST }, w2: { legs: 2, ra: [0, 9], la: [-4, 8] }, w3: { legs: 3, ...REST },
  stand: REST,
  ready: { ra: [5, 6], la: [-5, 6] },
  droop: { ra: [1, 10], la: [-1, 10] },
  hop: { legs: "tuck", ra: [6, -2], la: [-6, -2] },
  up: { ra: [4, -9], la: [-4, -9] },
  reach: { ra: [9, 2], la: [-2, 9], free: true },
  push: { ra: [9, 1], la: [6, 3], bend: 2 },
  cheeks: { ra: [1, -4], la: [-2, -4], elbow: 3, o: true },
  laugh: { bend: -1, ra: [1, 6], la: [-1, 6], elbow: 4, laugh: true }, laugh2: { bend: -2, ra: [1, 6], la: [-1, 6], elbow: 4, laugh: true },
  pull: { ra: [8, -5], la: [-2, 9] },
  toss1: { ra: [4, 3], la: [-2, 9], plait: "front", free: true }, toss2: { ra: [2, 9], la: [-7, -6], plait: "up" },
  run0: { legs: 0, ra: [-8, 2], la: [-9, -2] }, run1: { legs: 2, ra: [-8, -1], la: [-9, 1] },
  carry0: { legs: 3, ra: [8, -1], la: [-2, 8], free: true }, carry1: { legs: 0, ra: [8, -1], la: [-2, 8], free: true },
  take: { ra: [8, -2], la: [-2, 8], free: true },
  lift: { ra: [6, -6], la: [11, -6], mids: [[5, -1], [6, 2]], free: true }, lift2: { ra: [6, -8], la: [11, -8], mids: [[5, -2], [6, 1]], free: true },
  momLift: { ra: [8, -4], la: [9, -2] },
  catch: { ra: [9, 3], la: [9, 6] },
  kiss: { bend: 8, drop: 7, ra: [1, -1], la: [-6, 3], elbow: -4 },
  sitHead: { legs: "sit", ra: [8, 0], la: [12, -8] },
  sitPull: { legs: "sit", bend: 2, ra: [6, 8], la: [1, 7] }, sitPull2: { legs: "sit", ra: [12, 8], la: [1, 7] },
  bend: { bend: 4, drop: 3, ra: [1, -2], la: [-2, 8] },
  shake: { bend: 4, drop: 3, ra: [1, -2], la: [-2, 8], turn: true },
  bow: { bend: 6, drop: 6, ra: [6, 8], la: [1, 9] },
  low: { bend: 5, drop: 5, ra: [7, 10], la: [0, 9] },
  hips: { ra: [1, 8], la: [-1, 8], mids: [[9, 3], [-9, 3]], free: true },
  look: { ra: [2, 9], la: [-2, 9], turn: true },
  give: { ra: [8, 4], la: [-2, 9], free: true },
  offer: { ra: [7, 2], la: [6, 4] },
  cross: { ra: [-6, 4], la: [6, 4], mids: [[3, 6], [-3, 6]], free: true },
  no: { ra: [2, 9], la: [-2, 9], turn: true },
  clap: { ra: [6, 1], la: [9, 1] },
  clapo: { ra: [9, -1], la: [5, 3] },
  scratch: { ra: [2, -10], la: [-2, 9], elbow: 4 },
  fan: { ra: [5, -7], la: [-2, 9], free: true }, fan2: { ra: [9, -1], la: [-2, 9], free: true },
  dance1: { ra: [8, 2], la: [-8, 2] }, dance2: { ra: [8, 0], la: [-8, 4], legs: 0 },
  sit: { legs: "sit", ra: [4, 7], la: [1, 7] },
  sitLook: { legs: "sit", ra: [4, 7], la: [1, 7], turn: true },
  sitGive: { legs: "sit", ra: [8, 0], la: [1, 7] },
  sitBack: { legs: "sit", bend: -3, ra: [0, 10], la: [-4, 10] },
  sitPoint: { legs: "sit", ra: [9, 3], la: [1, 7] },
  nohead: { ra: [2, 9], la: [-2, 9], headless: true },
};
const WALK4 = ["w0", "w1", "w2", "w3"];
const KID = [...WALK4, "stand", "ready", "droop", "hop", "up", "reach", "hips", "low", "push", "dance1", "dance2", "fan", "fan2", "sit", "nohead", "give", "cross", "run0", "run1", "carry0", "carry1", "take", "lift", "lift2", "pull"];
const POSES = {
  little: KID, brother: KID, sister: KID, plain: KID,
  neighbour: [...WALK4, "stand", "cheeks", "bend", "shake", "hips", "give", "low", "reach", "look", "bow", "laugh", "laugh2", "feed"],
  father: [...WALK4, "stand", "ready", "no", "low", "give", "bow", "reach", "sit", "sitBack", "sitLook", "clap", "clapo", "hips", "offer", "up", "catch", "kiss"],
  grandpa: [...WALK4, "stand", "sit", "sitLook", "sitGive", "sitHead", "sitBack", "sitPull", "sitPull2"],
  mother: [...WALK4, "stand", "offer", "give", "reach", "low", "look", "momLift"],
  lad: [...WALK4, "stand", "hop", "up", "reach", "push", "scratch", "low", "sit", "look", "give", "dance1"],
  lass: [...WALK4, "stand", "hop", "up", "reach", "push", "scratch", "sit", "point", "give", "dance1", "shove", "toss1", "toss2"],
};
// her hand at the height of the sitting dog's mouth
POSE.feed = { bend: 4, drop: 4, ra: [9, 9], la: [0, 9] };
POSE.point = { ra: [9, 3], la: [-2, 9] };
POSE.shove = { bend: 4, drop: 3, ra: [9, 5], la: [6, 6] };
const headH = (o) => (o.h < 26 ? 7 : 8);
// Where the parts of figure `who` are in pose `name` (grid cells).
function geo(who, name) {
  const o = WHO[who], p = POSE[name], s = o.h / 29, hh = headH(o);
  const leg = Math.round(o.h * 0.3), sit = p.legs === "sit", tuck = p.legs === "tuck";
  const sink = sit ? Math.max(2, leg - 5) : 0;
  const bend = p.bend || 0, drop = Math.round((p.drop || 0) * s);
  const top = GH - o.h + sink + drop, neck = top + hh, hip = FOOT + 1 - leg + sink;
  const lean = Math.round(bend * s);
  const hx = CX + lean + (p.turn ? -1 : 0);
  const sr = [CX + lean + o.hw - 2, neck + 1], sl = [CX + lean - o.hw + 2, neck + 1];
  const hand = (sh, v) => [sh[0] + Math.round(v[0] * s), sh[1] + Math.round(v[1] * s)];
  return { o, p, s, hh, leg, sit, tuck, top, neck, hip, lean, hx, sr, sl, hr: hand(sr, p.ra), hl: hand(sl, p.la) };
}
function drawHead(H, P, G, st) {
  const { o, p, hx, top, hh } = G, t = !!p.turn, d = t ? -1 : 1, mask = st.mask;
  const x0 = hx - 3, x1 = hx + 3, hc = o.hc;
  // face and hair
  for (let y = 1; y < hh; y++) H(x0 + (y === hh - 1 ? 1 : 0), x1 - (y === hh - 1 ? 1 : 0), top + y, "s");
  H(x0, x1, top + 1, o.hair === "bald" ? "s" : hc);
  H(x0 + 1, x1 - 1, top, o.hair === "bald" ? "s" : hc);
  const back = t ? x1 : x0;
  if (o.hair === "bald") { P(x0, top + 3, hc); P(x0, top + 4, hc); P(x1, top + 3, hc); P(x1, top + 4, hc); P(x0 + 1, top + 3, hc); }
  else { for (let y = 2; y < hh - 2; y++) P(back, top + y, hc); }
  if (o.hair === "curls") { H(x0 - 1, x1, top + 1, hc); for (let x = x0; x <= x1; x += 2) P(x, top - 1, hc); P(back - d, top + 3, hc); P(x1, top + 2, hc); }
  if (o.hair === "bun") { H(back - d * 2, back - d, top + 1, hc); H(back - d * 2, back - d, top + 2, hc); }
  if (o.hair === "plait") {
    if (p.plait === "front") for (let y = hh - 2; y < hh + 9; y++) { P(x1, top + y, hc); P(x1 + 1, top + y, y % 2 ? hc : "k"); }
    else if (p.plait === "up") for (let i = 0; i < 8; i++) { H(x0 - 1 - i, x0 - i, top + 4 - i, hc); if (i % 2) P(x0 - 2 - i, top + 4 - i, hc); }
    else for (let y = 3; y < hh + 6; y++) { P(back - d, top + y, hc); if (y % 2) P(back - d * 2, top + y, hc); }
  }
  if (o.hair === "kid") { for (let y = 2; y < hh; y++) P(back - d, top + y, hc); P(x1, top + 2, hc); }
  const ex = t ? hx - 2 : hx;
  P(ex, top + 3, "k"); P(ex + 2, top + 3, "k");
  if (o.beard) { H(ex - 1, ex + 3, top + 5, "Z"); P(ex - 2, top + 6, "Z"); P(ex + 4, top + 6, "Z"); H(ex, ex + 1, top + 6, "i"); }
  else { H(ex, ex + 1, top + (hh > 7 ? 6 : 5), "i"); if (p.o) H(ex, ex + 1, top + (hh > 7 ? 5 : 4), "i"); }
  if (p.laugh) { H(ex - 1, ex + 3, top + hh - 3, "i"); H(ex, ex + 2, top + hh - 3, "t"); H(ex - 1, ex + 3, top + hh - 2, "i"); H(ex, ex + 2, top + hh - 1, "i"); }
  if (o.hat && !st.bare) { H(x0, x1, top - 1, "D"); H(x0 + 1, x1 - 1, top - 2, "D"); H(x0 - 2, x1 + 2, top, "D"); }
  if (st.wet && !mask) {
    const c = st.hood;
    H(x0, x1, top - 1, c); H(x0 - 1, x1 + 1, top, c); H(x0 - 1, x1 + 1, top + 1, c);
    for (let y = 2; y <= hh; y++) { P(x0 - 1, top + y, c); P(x1 + 1, top + y, c); }
    H(x0, x1, top + hh, c);
  }
  if (!mask) return;
  // the paper mask: half again the face, two round eyes, thick teeth, a wool moustache
  const up = mask === "up", my = up ? top - 7 : top - 1, m = hx + (up ? 0 : d > 0 ? 1 : -1);
  const rows = up ? 8 : 10, half = [3, 4, 5, 5, 5, 5, 5, 4, 4, 2];
  if (st.wet) { const c = "U"; for (let y = 0; y < (up ? 6 : 9); y++) { P(m - 6, top + y, c); P(m + 6, top + y, c); if (!up) { P(m - 5, top + y - 1, c); P(m + 5, top + y - 1, c); } } H(m - 3, m + 3, up ? top + 7 : top + 9, c); H(m - 2, m + 2, up ? top + 8 : top + 10, c); }
  for (let y = 0; y < rows; y++) {
    const w = half[y];
    H(m - w, m + w, my + y, "f"); P(m - w, my + y, "F"); P(m + w, my + y, "F");
  }
  H(m - 3, m + 3, my, "F");
  for (const x of [m - 3, m + 2]) { H(x, x + 1, my + 2, "k"); H(x, x + 1, my + 3, "k"); }
  H(m - 4, m - 3, my + 4, "c"); H(m + 3, m + 4, my + 4, "c");
  H(m - 4, m + 4, my + rows - (up ? 2 : 3), "i");
  H(m - 4, m + 4, my + rows - (up ? 1 : 2), "i");
  const tr = my + rows - (up ? 2 : 3);
  for (const [x, k] of [[m - 4, 0], [m - 1, 1], [m + 2, 2]]) if (!(o.gap && k === 1)) { P(x, tr, "t"); P(x + 1, tr, "t"); P(x, tr + 1, "t"); P(x + 1, tr + 1, "t"); P(x + 2, tr, "i"); }
  const mo = o.mo, ry = my + (up ? 4 : 5);
  H(m - 3, m + 3, ry, mo); P(m, ry - 1, mo);
  H(m - 7, m - 3, ry, mo); H(m + 3, m + 7, ry, mo); P(m - 7, ry + 1, mo); P(m + 7, ry + 1, mo); P(m - 6, ry + 1, mo); P(m + 6, ry + 1, mo);
  if (st.short) { for (const x of [m + 5, m + 6, m + 7]) { P(x, ry, "."); P(x, ry + 1, "."); } }
}
// st: { mask: "on" | "up" | "", wet, hot, cold, short, pushed, bare }
function person(who, name, st = {}) {
  const G = geo(who, name), { o, p, s, top, neck, hip, lean, sit, tuck } = G;
  const g = grid(GW, GH), [P, H, V] = pen(g);
  const coat = st.wet && o.hood ? o.hood : st.over && o.over ? o.over : o.coat;
  const wetGrown = st.wet && !o.long;
  const main = wetGrown ? "M" : st.over && o.over ? o.over : st.cold && (who === "lad" || who === "lass" || who === "neighbour") ? "m" : o.coat;
  const dark = main === o.coat ? o.shade : main === "M" ? "m" : "D";
  const legC = o.skirt ? "s" : "D";
  const long = o.long || (st.wet && !sit);
  // legs
  const fy = FOOT;
  if (sit) {
    H(CX - 2, CX + 6, hip - 1, o.skirt || o.long ? main : legC); H(CX - 2, CX + 6, hip, o.skirt || o.long ? main : legC);
    for (let y = hip + 1; y < fy; y++) { H(CX + 4, CX + 5, y, o.long ? main : legC); H(CX + 2, CX + 3, y, o.long ? dark : legC); }
    H(CX + 4, CX + 7, fy, "H"); H(CX + 2, CX + 3, fy, "H");
  } else if (tuck) {
    H(CX - 3, CX + 5, hip, o.long ? main : legC); H(CX - 2, CX + 6, hip + 1, o.long ? dark : legC);
    V(CX + 6, hip + 1, hip + 3, legC); V(CX - 2, hip + 1, hip + 3, legC); H(CX + 6, CX + 8, hip + 4, "H"); H(CX - 3, CX - 1, hip + 4, "H");
  } else {
    const [a, b] = [[-3, 3], [-1, 1], [3, -3], [0, 0]][typeof p.legs === "number" ? p.legs : 3];
    const still = typeof p.legs !== "number" || p.legs === 3;
    for (const [off, k] of [[-2, still ? 0 : a], [1, still ? 0 : b]]) {
      for (let y = hip; y <= fy; y++) { const x = CX + off + Math.round((k * (y - hip)) / Math.max(1, fy - hip)); H(x, x + 1, y, y >= fy - 1 ? "H" : legC); }
      P(CX + off + k + 2, fy, "H");
    }
  }
  // the body
  const hem = sit ? hip - 1 : tuck ? hip : long ? fy - 2 : o.skirt ? hip + Math.round((fy - hip) * 0.55) : hip;
  for (let y = neck; y <= hem; y++) {
    const k = y >= hip ? 0 : (hip - y) / Math.max(1, hip - neck), dx = Math.round(lean * k);
    const fl = long || o.skirt ? Math.round((o.flare + (st.wet && !o.long ? 1 : 0)) * Math.max(0, (y - neck) / Math.max(1, hem - neck))) : 0;
    const w = o.hw + fl - (y === neck ? 1 : 0);
    H(CX + dx - w, CX + dx + w, y, main);
    P(CX + dx - w, y, dark);
    if (o.long && y > neck + 1) P(CX + dx + 1, y, dark);
    if (o.long && (y - neck) % 3 === 2 && y < hem) P(CX + dx + 2, y, "S");
  }
  if (o.vest && !wetGrown && !(st.over && o.over)) for (let y = neck + 1; y <= hip - 1; y++) { const dx = Math.round((lean * (hip - y)) / Math.max(1, hip - neck)); H(CX + dx - 3, CX + dx - 1, y, o.vest); H(CX + dx + 2, CX + dx + 3, y, o.vest); }
  if (o.apron) for (let y = neck + 4; y <= Math.min(hem - 1, fy); y++) { const dx = y >= hip ? 0 : Math.round((lean * (hip - y)) / Math.max(1, hip - neck)); H(CX + dx - 2, CX + dx + 4, y, "Z"); if (y === neck + 4) H(CX + dx - 4, CX + dx + 5, y, "z"); if (y === neck + 7) H(CX + dx + 1, CX + dx + 3, y, "z"); }
  // head
  if (!p.headless) drawHead(H, P, G, { ...st, wet: st.wet, hood: o.long ? "U" : "M" });
  else { H(CX - 2, CX + 2, neck - 1, o.shade); H(CX - 3, CX + 3, neck, o.shade); }
  // arms: a sleeve of two, the hand at its end, a dark edge round both
  const sleeve = st.hot && !o.long ? "Z" : main;
  const edge = main === "Y" ? "q" : "H";
  const arm = (sh, h, far, mid0) => {
    const [x0, y0] = sh, [x1, y1] = h;
    const c = sleeve === main ? dark : far ? "l" : "Z";
    const cells = new Map();
    const put1 = (x, y, ch) => cells.set(`${x},${y}`, [x, y, ch]);
    const run = (ax, ay, bx, by, ch) => {
      const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) || 1;
      for (let i = 0; i <= n; i++) { const x = Math.round(ax + ((bx - ax) * i) / n), y = Math.round(ay + ((by - ay) * i) / n); put1(x, y, ch); put1(x, y + 1, ch); put1(x + 1, y, ch); }
    };
    const mid = mid0 ? [x0 + Math.round(mid0[0] * s), y0 + Math.round(mid0[1] * s)] : p.elbow ? [Math.round((x0 + x1) / 2) + (far ? -p.elbow : p.elbow), Math.round((y0 + y1) / 2)] : null;
    if (mid) { run(x0, y0, mid[0], mid[1], c); run(mid[0], mid[1], x1, y1, c); } else run(x0, y0, x1, y1, c);
    if (st.hot && !o.long) { const [fx0, fy0] = mid || [Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2)]; run(fx0, fy0, x1, y1, "s"); }
    const hc = st.cold ? "X" : "s";
    const handAt = (hx0, hy0, ch) => { for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) put1(hx0 + dx, hy0 + dy, ch); };
    if (o.sleeves && !st.pushed && !p.free) {
      const n = Math.hypot(x1 - x0, y1 - y0) || 1, ex = Math.round(x1 + ((x1 - x0) / n) * 2.5), ey = Math.round(y1 + ((y1 - y0) / n) * 2.5);
      run(x1, y1, ex, Math.min(fy - 2, ey), c); put1(ex, Math.min(fy - 1, ey + 1), "S"); put1(ex + 1, Math.min(fy - 1, ey + 1), "S");
    } else handAt(x1, y1, hc);
    for (const [x, y] of [...cells.values()]) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ax = x + dx, ay = y + dy;
      if (!cells.has(`${ax},${ay}`) && Math.hypot(ax - x0, ay - y0) > 2.5 && g[ay] && g[ay][ax] && g[ay][ax] !== ".") g[ay][ax] = edge;
    }
    for (const [x, y, ch] of cells.values()) P(x, y, ch);
  };
  arm(G.sl, G.hl, true, p.mids && p.mids[1]);
  arm(G.sr, G.hr, false, p.mids && p.mids[0]);
  return out(g);
}
// Overlays on the same frame grid: snow on head and shoulders, and what the wind takes.
function snowOn(who, name, mask) {
  const G = geo(who, name), g = grid(GW, GH), [, H] = pen(g);
  if (name !== "nohead") {
    const y = mask === "up" ? G.top - 9 : mask === "on" ? G.top - 2 : WHO[who].hat ? G.top - 3 : G.top - 1;
    H(G.hx - 2, G.hx + 3, y, "n"); H(G.hx - 3, G.hx + 4, y + 1, "N");
  }
  H(G.hx - 6, G.hx - 4, G.neck + 1, "n"); H(G.hx + 4, G.hx + 6, G.neck + 1, "n");
  return out(g);
}
function windOn(who, name, dir, mask) {
  const G = geo(who, name), g = grid(GW, GH), [P, H] = pen(g), o = WHO[who];
  if (mask) { const y = mask === "up" ? G.top - 3 : G.top + 5; H(Math.min(G.hx + dir * 7, G.hx + dir * 10), Math.max(G.hx + dir * 7, G.hx + dir * 10), y, o.mo); }
  else if (o.hair === "plait" && dir < 0) for (let i = 0; i < 5; i++) P(G.hx + dir * (4 + i), G.top + 5 - (i >> 1), o.hc);
  if (o.long) { const x = CX + dir * (o.hw + o.flare + 1); H(Math.min(x, x + dir), Math.max(x, x + dir), FOOT - 4, o.coat); H(Math.min(x, x + dir), Math.max(x, x + dir), FOOT - 3, o.shade); }
  return out(g);
}

// ---- the dog: white, one brown ear, a tail curled up. 20 x 17, facing right.
const DOG = ["w0", "w1", "stand", "sit", "sit2", "up", "noseUp", "lie", "lieUp"];
function dog(name, st) {
  const g = grid(22, 20), [P, H, V] = pen(g);
  const head = (x, y, nose) => {
    H(x, x + 5, y, "Z"); for (let i = 1; i <= 4; i++) H(x - 1, x + 6, y + i, "Z"); H(x, x + 5, y + 5, "Z");
    H(x - 1, x, y - 1, "B"); H(x - 2, x - 1, y, "B"); H(x - 2, x - 1, y + 1, "B"); P(x - 2, y + 2, "B");
    H(x + 5, x + 6, y - 1, "Z"); P(x + 6, y - 2, "Z");
    P(x + 1, y + 2, "k"); P(x + 4, y + 2, "k");
    if (nose) { upHead(x, y); return; }
    H(x + 2, x + 3, y + 3, "k");
    if (st.scarf) { H(x, x + 5, y - 1, "U"); H(x - 1, x + 6, y, "U"); H(x - 2, x + 7, y + 1, "U"); P(x - 2, y + 2, "B"); for (let i = 2; i <= 5; i++) { P(x - 1, y + i, "U"); P(x + 6, y + i, "U"); } H(x + 1, x + 4, y + 6, "U"); H(x + 2, x + 3, y + 7, "V"); P(x - 1, y - 1, "B"); P(x - 2, y - 1, "B"); if (st.wind === 2) { H(x + 8, x + 10, y + 1, "U"); H(x + 9, x + 10, y + 2, "U"); P(x + 10, y + 3, "V"); }
      else if (st.wind) { H(x - 7, x - 3, y + 1, "U"); H(x - 8, x - 4, y + 2, "U"); H(x - 8, x - 6, y + 3, "V"); } }
    if (st.mo) { const L2 = st.yolk ? "S" : "n"; H(x - 1, x + 2, y + 4, "n"); H(x + 3, x + 7, y + 4, L2); P(x - 2, y + 5, "n"); P(x + 8, y + 5, L2); H(x - 1, x + 2, y + 5, "m"); H(x + 3, x + 7, y + 5, st.yolk ? "O" : "m"); if (st.yolk) { H(x + 3, x + 7, y + 3, "S"); } }
    if (st.tongue) { H(x + 2, x + 3, y + 5, "c"); H(x + 2, x + 3, y + 6, "c"); P(x + 2, y + 7, "c"); }
  };
  // the head thrown back, seen from the side: the muzzle to the ceiling, the
  // moustache across it under the nose
  const upHead = (x, y) => {
    for (let i = 0; i <= 5; i++) H(x - (i && i < 5 ? 1 : 0), x + 5 + (i > 2 && i < 5 ? 1 : 0), y + i, "Z");
    for (let j = 0; j <= 7; j++) H(x + 3 + Math.round(j * 0.7), x + 5 + Math.round(j * 0.7), y - j, "Z");
    H(x + 8, x + 10, y - 7, "k"); H(x + 8, x + 10, y - 8, "k");
    H(x + 2, x + 4, y + 2, "k"); P(x + 2, y + 1, "k");
    line(g, x + 7, y + 1, x + 9, y - 2, "z");
    if (st.scarf) { H(x - 1, x + 3, y - 1, "U"); H(x - 2, x + 2, y, "U"); H(x - 2, x, y + 1, "U"); for (let i = 2; i <= 4; i++) P(x - 2, y + i, "U"); H(x, x + 3, y + 6, "U"); H(x + 1, x + 2, y + 7, "V"); }
    H(x - 3, x - 2, y + 1, "B"); H(x - 3, x - 2, y + 2, "B"); P(x - 3, y + 3, "B");
    if (st.mo) for (let k = -4; k <= 4; k++) {
      const ax = x + 7 + k, ay = y - 4 + Math.round(k * 0.7) + (Math.abs(k) === 4 ? 1 : 0), yellow = st.yolk && k > 0;
      P(ax, ay, yellow ? "S" : "n"); P(ax, ay + 1, yellow ? "O" : "m");
    }
  };
  const tail = (x, y, wag) => { V(x, y - 2, y, "Z"); P(x - (wag ? 1 : 0), y - 3, "Z"); P(x - (wag ? 2 : 0), y - 4, "Z"); P(x + 1 - (wag ? 2 : 0), y - 5, "Z"); P(x + 2 - (wag ? 2 : 0), y - 4, "Z"); P(x + 1, y - 2, "z"); };
  if (name === "up") {
    for (let y = 8; y <= 15; y++) H(8, 13, y, "Z");
    V(8, 16, 19, "Z"); V(9, 16, 19, "Z"); V(12, 16, 19, "Z"); V(13, 16, 19, "Z"); H(9, 10, 19, "z"); H(13, 14, 19, "z");
    H(14, 17, 10, "Z"); H(14, 17, 11, "Z"); H(14, 16, 13, "Z"); P(18, 11, "z");
    tail(6, 14, 0);
    head(9, 3);
  } else if (name === "sit" || name === "sit2" || name === "noseUp") {
    for (let y = 11; y <= 19; y++) H(6 - (y > 14 ? 1 : 0), 13, y, "Z");
    V(12, 14, 19, "Z"); V(13, 14, 19, "z"); H(4, 8, 19, "Z"); H(12, 15, 19, "Z"); V(9, 15, 18, "z");
    tail(3, 17, name === "sit2");
    head(9, name === "noseUp" ? 8 : 5, name === "noseUp");
  } else if (name === "lie" || name === "lieUp") {
    for (let y = 14; y <= 18; y++) H(3, 13, y, "Z"); H(3, 19, 19, "Z"); H(4, 9, 17, "z");
    tail(2, 17, 0);
    head(10, name === "lie" ? 12 : 6);
  } else {
    for (let y = 10; y <= 15; y++) H(4, 13, y, "Z");
    const d = name === "w0" ? 2 : name === "w1" ? -1 : 0;
    for (const [x, k] of [[4, -d], [7, d], [10, -d], [13, d]]) { V(x, 16, 17, "Z"); V(x + Math.sign(k), 18, 19, "Z"); P(x + Math.sign(k) + 1, 19, "z"); }
    tail(3, 12, name === "w1");
    head(11, 4);
  }
  return out(g);
}

// ---- things
const PIC = (rows) => [rows];
const EGG = [["..kk..", ".ttttk", "ttnttt", "tttttt", ".tttt."], [".WWW..", "WWtWWw", "WtWWWw", "WWWWWw", ".wwww."]].map((r) => r.map((x) => x.replace(/k/g, ".")));
const BEAN = [".WWW....", "WfWWWW..", "WfWwwWW.", "WWwWWwWW", ".WWW.WWW", "......W."];
const MOUSE = [
  ["..........h...", ".........hch..", "....hhhhhhhh..", "..hhhhhhhhhkh.", ".hhhhhhhhhhhhc", "hhhhhhhhhhhh..", "c..hh....hh...", ".cc..........."],
  ["..........h...", ".........hch..", "....hhhhhhhh..", "..hhhhhhhhhkh.", ".hhhhhhhhhhhhc", "hhhhhhhhhhhh..", "c.h..h..h..h..", ".cc..........."],
];
const basket = (f) => {
  const g = grid(14, 12), [P, H, V] = pen(g);
  if (f === 3) { H(2, 11, 3, "w"); for (let y = 4; y <= 9; y++) H(3 - (y > 6 ? 1 : 0), 10 + (y > 6 ? 1 : 0), y, y % 2 ? "W" : "w"); H(1, 12, 10, "w"); return out(g); }
  H(4, 9, 0, "w"); P(3, 1, "w"); P(10, 1, "w"); V(2, 2, 5, "w"); V(11, 2, 5, "w");
  if (f === 1) { H(3, 5, 4, "t"); H(3, 5, 5, "t"); H(7, 9, 5, "W"); }
  if (f === 2) { H(3, 5, 3, "t"); H(3, 5, 4, "t"); H(5, 7, 2, "W"); H(5, 7, 3, "W"); H(8, 10, 3, "t"); H(7, 10, 4, "t"); H(3, 10, 5, "W"); }
  H(1, 12, 6, "w"); for (let y = 7; y <= 11; y++) for (let x = 2; x <= 11; x++) P(x, y, (x + y) % 2 ? "W" : "w");
  return out(g);
};
const HATS = [["....DDDDD....", "...DDDDDDD...", "...DDMMMDD...", "DDDDDDDDDDDDD", ".DDDDDDDDDDD."], [".....DDDD....", "....DDDDDD...", "..DDDDMMDD...", ".DDDDDDDDDDD.", "DDDDDDDD....."]];
const TUFT = ["...nn..nn...", ".nnnnzznnnn.", "nnnzz..zznnn", "nz........zn"];
const CLOTH = [".UUUUUU.", "UUUUUUUU", ".UUVVUU.", "..U..U.."];
const CHEESE = ["..yyy", "yySSy", "ySSSy", "yyyyy"];
const STRAW = ["SSSSSSSSSSSSSSS", "yyyyyyyyyyyyyyy"];
const BLANKET = ["..UUUUUUUUUUUUUU..", ".UUVVUUUUVVUUUUUU.", "UUUUUUUUUUUUUUUUUU", "UUVVUUUUUUUVVUUUUU", "VVVVVVVVVVVVVVVVVV"];
const ARMFUL = ["..S..W.S..", ".SWSSSWSS.", "SSSWSSSSWS", ".WSSSWSSS.", "..S..S..W."];
const coatHeld = () => {
  const g = grid(14, 18), [P, H, V] = pen(g);
  for (let y = 0; y < 17; y++) { const w = 3 + Math.round(y / 5); H(7 - w, 6 + w, y, "Y"); P(7 - w, y, "y"); }
  H(5, 8, 0, "y"); V(7, 1, 16, "y"); for (let y = 3; y < 16; y += 3) P(8, y, "S");
  V(1, 1, 12, "y"); V(12, 1, 12, "y"); V(0, 2, 13, "Y"); V(13, 2, 13, "Y");
  return out(g);
};
// a mask on the table or on its peg: faces us, round cheeks, a wool moustache
const flatMask = (mo, gap) => {
  const g = grid(19, 14), [P, H] = pen(g), m = 9;
  [3, 5, 6, 7, 7, 7, 7, 7, 7, 6, 5, 3].forEach((w, y) => { H(m - w, m + w, y + 1, "f"); P(m - w, y + 1, "F"); P(m + w, y + 1, "F"); });
  H(6, 12, 1, "F");
  for (const x of [m - 4, m + 3]) { H(x, x + 1, 3, "k"); H(x, x + 1, 4, "k"); }
  for (const x of [2, 14]) { H(x, x + 2, 5, "c"); H(x, x + 2, 6, "c"); }
  P(m, 5, "F"); P(m, 6, "F");
  H(m - 5, m + 5, 9, "i"); H(m - 5, m + 5, 10, "i");
  for (const [x, k] of [[m - 4, 0], [m - 1, 1], [m + 2, 2]]) if (!(gap && k === 1)) for (let y = 9; y <= 10; y++) H(x, x + 2, y, "t");
  H(m - 5, m + 5, 7, mo); H(m - 3, m + 3, 8, mo); H(0, 3, 8, mo); H(15, 18, 8, mo); P(0, 9, mo); P(1, 9, mo); P(17, 9, mo); P(18, 9, mo);
  return out(g);
};
const table = (laid) => {
  const g = grid(62, 16), [P, H, V] = pen(g);
  H(0, 61, 3, "W"); H(0, 61, 4, "W"); H(0, 61, 5, "w"); for (const x of [3, 4, 57, 58]) V(x, 6, 15, "w");
  if (laid) { H(0, 61, 3, "Z"); H(0, 61, 4, "Z"); H(0, 61, 5, "Z"); H(1, 60, 6, "z"); }
  return out(g);
};
const JUG = ["..zzzz...", "..ZZZZ...", ".ZZZZZZz.", ".ZZnZZZ.z", "ZZZnZZZzz", "ZZZZZZZz.", ".ZZZZZZ..", "..zzzz..."];
const ROUND_CHEESE = ["...nnnnnn...", ".nnZZZZZZnn.", "nZZZZZzZZZZn", "zZZZZZZZZZZz", ".zzzzzzzzzz."];
const chair = () => { const g = grid(11, 22), [P, H, V] = pen(g); V(1, 0, 21, "q"); V(2, 0, 21, "B"); H(1, 4, 1, "B"); H(1, 4, 5, "B"); H(1, 10, 17, "B"); H(1, 10, 18, "q"); V(9, 19, 21, "q"); return out(g); };
const bench = () => { const g = grid(34, 8), [P, H, V] = pen(g); H(0, 33, 0, "B"); H(0, 33, 1, "q"); for (const x of [2, 3, 30, 31]) V(x, 2, 7, "q"); return out(g); };
const door = () => { const g = grid(20, 36), [P, H, V] = pen(g); V(0, 0, 35, "q"); V(1, 0, 35, "B"); V(18, 0, 35, "B"); V(19, 0, 35, "q"); H(0, 19, 0, "q"); H(0, 19, 1, "B"); for (let y = 2; y < 36; y++) H(2, 17, y, y % 2 ? "U" : "V"); return out(g); };
const pegs = () => { const g = grid(82, 5), [P, H, V] = pen(g); H(0, 81, 0, "q"); H(0, 81, 1, "B"); for (const x of [3, 18, 40, 62, 78]) { V(x, 2, 4, "q"); P(x + 1, 4, "q"); } return out(g); };
// the one sleeping: on her side on the bench, the yellow coat, head to the right
const sleeper = () => {
  const g = grid(30, 12), [P, H, V] = pen(g);
  for (let y = 5; y <= 11; y++) H(y > 9 ? 1 : 3, 20, y, "Y"); H(4, 18, 4, "Y"); H(6, 19, 11, "y"); H(8, 17, 7, "y"); H(0, 1, 10, "H"); H(0, 1, 11, "H");
  for (let y = 3; y <= 9; y++) H(21, 27, y, "s"); H(21, 28, 2, "B"); H(22, 28, 3, "B"); V(28, 4, 8, "B"); V(29, 5, 8, "B");
  H(22, 23, 6, "k"); H(25, 26, 6, "k"); H(23, 24, 8, "i"); H(17, 20, 9, "Y"); H(18, 20, 10, "y");
  return out(g);
};
// the fence, a piece of 16, and the one gate: shut and open
const fence = (snow) => { const g = grid(16, 14), [P, H, V] = pen(g); H(0, 15, 5, "p"); H(0, 15, 10, "p"); for (const x of [1, 5, 9, 13]) { V(x, 2, 13, "P"); V(x + 1, 2, 13, "P"); P(x, 1, "P"); if (snow) { H(x, x + 1, 0, "n"); H(x, x + 1, 1, "N"); } } return out(g); };
const gate = (open, snow) => {
  const g = grid(22, 18), [P, H, V] = pen(g);
  for (const x of [0, 20]) { V(x, 1, 17, "q"); V(x + 1, 1, 17, "B"); H(x, x + 1, 0, snow ? "n" : "q"); }
  if (!open) { for (const x of [3, 6, 9, 12, 15, 18]) { V(x, 4, 17, "P"); V(x + 1, 4, 17, "p"); if (snow) H(x, x + 1, 3, "n"); } H(2, 19, 7, "P"); H(2, 19, 14, "P"); }
  else { V(3, 3, 17, "P"); V(4, 3, 17, "p"); V(5, 5, 17, "P"); H(2, 5, 8, "P"); H(2, 5, 14, "P"); }
  return out(g);
};
// the straw fire: 36 x 30; lvl 0 low (knee), 1 middling, 2 high (chest)
function fireArt(lvl, lean = 0) {
  const g = grid(36, 30), [P, H] = pen(g), tall = [7, 13, 22][lvl], wide = [11, 13, 14][lvl];
  for (let y = 0; y < tall; y++) {
    const k = y / tall, w = Math.max(0, Math.round(wide * (1 - k * k) * (1 - 0.15 * Math.sin(y * 1.3)))), dx = Math.round(lean * k * 6);
    const row = 26 - y;
    H(18 + dx - w, 18 + dx + w, row, "X"); if (w > 2) H(18 + dx - w + 2, 18 + dx + w - 2, row, "O"); if (w > 5 && k < 0.65) H(18 + dx - w + 5, 18 + dx + w - 5, row, "S");
  }
  // the heap of loose straw, stalks sticking out every way
  for (const [y, w] of [[29, 16], [28, 14], [27, 10]]) for (let x = 18 - w; x <= 18 + w; x++) if ((x * 5 + y * 3) % 7) P(x, y, (x * 3 + y) % 5 ? "W" : "w");
  for (const [x0, x1, y] of [[0, 6, 25], [3, 9, 24], [35, 29, 25], [32, 26, 24], [8, 13, 25], [28, 23, 26], [1, 8, 28], [34, 27, 28]]) line(g, x0, y, x1, 28, "S");
  return out(g);
}
const LOOSE = ["..w.......w.....w.", "w..w..W..w...W.w..", ".Ww.wWw.wwW.wwW.wW"];
// the swing: two posts and a crossbar, the bar bent or not
const swingFrame = (bent, h) => {
  const g = grid(30, h), [P, H, V] = pen(g);
  for (const x of [1, 27]) { V(x, 1, h - 1, "q"); V(x + 1, 1, h - 1, "B"); }
  for (let x = 1; x <= 28; x++) { const dy = bent ? Math.round(6 * Math.sin((Math.PI * (x - 1)) / 27)) : 0; P(x, 1 + dy, "B"); P(x, 2 + dy, "q"); }
  return out(g);
};
// Ropes and board, with its sitter drawn over. The ropes hang from two fixed
// points of the crossbar; deg swings the board (positive: to the left).
const PAD = 18;
const ANGLES = [-35, -30, -25, -20, -15, -10, -5, 0, 5, 10, 15, 20];
const rider = (who, h, sunk, st = {}, deg = 0) => {
  const W = GW + 2 * PAD, g = grid(W, h), [P, H, V] = pen(g);
  const len = h - 13, a = (deg * Math.PI) / 180;
  const seat = sunk ? h - 3 : 2 + Math.round(len * Math.cos(a)), dx = sunk ? 0 : -Math.round(len * Math.sin(a));
  const top = sunk ? 6 : 2, X0 = PAD, over = sunk ? 0 : seat - (h - 11);
  line(g, X0 + 7, top, X0 + 9 + dx, seat, "w"); line(g, X0 + 23, top, X0 + 21 + dx, seat, "w");
  H(X0 + 7 + dx, X0 + 23 + dx, seat, "B"); H(X0 + 7 + dx, X0 + 23 + dx, seat + 1, "q");
  if (who && !sunk) person(who, "sit", st).forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") P(X0 + dx + x - 1, y - (GH - h) - 4 + over, c); }));
  if (who && sunk) {
    const o = WHO[who], C0 = X0 + CX, coat = st.wet ? "M" : o.coat;
    for (let y = seat - 9; y < seat; y++) H(C0 - 4, C0 + 2, y, coat);
    const head = person(who, "stand", st);
    for (let y = 0; y < 10; y++) for (let x = CX - 5; x <= CX + 5; x++) { const c = head[GH - o.h - 2 + y] && head[GH - o.h - 2 + y][x]; if (c && c !== ".") P(X0 + x - 1, seat - 17 + y, c); }
    // knees up at his ears
    for (const [kx, fx] of [[C0 - 9, C0 - 6], [C0 + 6, C0 + 9]]) {
      line(g, C0 - 1, seat - 1, kx, seat - 15, "D"); line(g, C0, seat - 1, kx + 1, seat - 15, "D"); line(g, C0 + 1, seat - 1, kx + 2, seat - 15, "D");
      line(g, kx, seat - 15, fx, seat + 1, "D"); line(g, kx + 1, seat - 15, fx + 1, seat + 1, "D"); H(fx - 1, fx + 2, seat + 2, "H");
    }
    const sl = st.wet ? "m" : o.shade;
    line(g, C0 - 3, seat - 8, C0 - 7, seat - 3, sl); line(g, C0 + 2, seat - 8, C0 + 7, seat - 3, sl); H(C0 - 8, C0 - 7, seat - 3, "s"); H(C0 + 7, C0 + 8, seat - 3, "s");
  }
  return out(g);
};
const fogBank = () => { const g = grid(56, 30), [P] = pen(g); for (const [cx, cy, rx, ry] of [[14, 20, 16, 11], [30, 16, 17, 13], [42, 22, 15, 9]]) for (let y = 0; y < 30; y++) for (let x = 0; x < 56; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 0.6 || (d <= 1 && (x + y) % 2)) P(x, y, "N"); } return out(g); };

const art = (frames, o) => ({ frames, pal: BP_PAL, ...o });
const loose = (frames) => art(frames, { ring: false });
const ST = { mask: ["", "on", "up"] };
const sheets = {};
const add = (key, who, st) => { sheets[key] = art(POSES[who].map((n) => person(who, n, st))); };
const keyOf = (who, st) => `${who}|${st.mask || ""}|${[st.wet && "wet", st.hot && "hot", st.cold && "cold", st.over && "over", st.short && "short", st.pushed && "pushed", st.bare && "bare"].filter(Boolean).join(".")}`;
for (const who of Object.keys(POSES)) {
  const kid = ["little", "brother", "sister"].includes(who);
  const masks = kid ? ST.mask : [""];
  const list = [];
  for (const mask of masks) for (const wet of [false, true]) {
    list.push({ mask, wet });
    if (kid && !wet) { list.push({ mask, cold: true }); if (who === "brother") list.push({ mask, cold: true, short: true }); if (who === "little") list.push({ mask, cold: true, pushed: true }); }
    if (who === "brother") list.push({ mask, wet, short: true });
    if (who === "little") list.push({ mask, wet, pushed: true });
  }
  if (who === "father") list.push({ over: true }, { over: true, cold: true }, { hot: true }, { bare: true }, { bare: true, over: true });
  if (["neighbour", "mother", "grandpa", "lad", "lass"].includes(who)) list.push({ hot: true }, { cold: true });
  for (const st of list) add(keyOf(who, st), who, st);
  sheets[`${who}:snow:`] = art(POSES[who].map((n) => snowOn(who, n, "")));
  for (const mask of masks) {
    sheets[`${who}:snow:${mask}`] = art(POSES[who].map((n) => snowOn(who, n, mask)));
    for (const d of [-1, 1]) sheets[`${who}:wind${d}:${mask}`] = art(POSES[who].map((n) => windOn(who, n, d, mask)));
  }
}
const DOGS = { bare: {}, dressed: { scarf: true, mo: true }, scarf: { scarf: true }, yolk: { scarf: true, mo: true, yolk: true }, dressedW: { scarf: true, mo: true, wind: true }, scarfW: { scarf: true, wind: true }, dressedV: { scarf: true, mo: true, wind: 2 }, scarfV: { scarf: true, wind: 2 } };
for (const [k, st] of Object.entries(DOGS)) for (const tongue of [false, true]) sheets[`dog|${k}|${tongue ? "t" : ""}`] = art(DOG.map((n) => dog(n, { ...st, tongue })));
const FIRE_KEYS = [0, 1, 2];
for (const l of FIRE_KEYS) for (const lean of [0, 1]) sheets[`fire${l}${lean}`] = art([fireArt(l, -lean)]);
const SW = { big: 40, small: 34 };
for (const [k, h] of Object.entries(SW)) {
  sheets[`swing-${k}`] = art([swingFrame(false, h), swingFrame(true, h)]);
  sheets[`ropes-${k}`] = art([rider(null, h, false), rider(null, h, true)]);
  for (const [w, st] of [["", {}], ["-wet", { wet: true }], ["-hot", { hot: true }], ["-cold", { cold: true }]]) {
    sheets[`onLass-${k}${w}`] = art(ANGLES.map((d) => rider("lass", h, false, st, d)));
    sheets[`onLad-${k}${w}`] = art([rider("lad", h, false, st), rider("lad", h, true, st)]);
  }
}
const ART = {
  ...sheets,
  egg: art(EGG, {}), bean: art(PIC(BEAN)), mouse: art(MOUSE), basket: art([0, 1, 2, 3].map(basket)), hat: art(HATS), tuft: art(PIC(TUFT)),
  cloth: art(PIC(CLOTH)), cheese: art(PIC(CHEESE)), straw: art(PIC(STRAW)), blanket: art(PIC(BLANKET)), armful: art(PIC(ARMFUL)), coatHeld: art([coatHeld()]),
  maskBrown: art([flatMask("q", false), flatMask("q", true)]), maskWhite: art([flatMask("Z", false)]), maskBlack: art([flatMask("H", false)]),
  table: art([table(false), table(true)]), jug: art(PIC(JUG)), cheeseRound: art(PIC(ROUND_CHEESE)), chair: art([chair()]), bench: art([bench()]), door: art([door()]), pegs: art([pegs()]),
  sleeper: art([sleeper()]), fence: art([fence(false), fence(true)]), gate: art([gate(false, false), gate(true, false), gate(false, true), gate(true, true)]),
  loose: art(PIC(LOOSE)), fog: loose([fogBank()]), dot: loose([["..", ".."]]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const CELL = (ctx) => (ctx.phase === "night" || !["dawn", "morning", "afternoon", "dusk"].includes(ctx.phase) ? (ctx.rising === true ? "small" : "night") : ctx.phase);
const LIST = { small: ["mouse"], dawn: ["dress"], morning: ["gate"], afternoon: ["disguise", "swing", "forgive"], dusk: ["fire", "little"], night: ["eggs", "asleep"] };
const sceneOf = (ctx) => LIST[CELL(ctx)];
// The n-th sequence of this part of the day (0 the first).
function turnOf(cell, n) {
  const l = LIST[cell];
  if (cell === "afternoon") return n === 0 ? l[0] : l[1 + ((n - 1) % 2)];
  if (cell === "night") return n === 0 ? l[0] : l[1];
  return l[n % l.length];
}
function planOf(ctx, n = 0) {
  const f = ctx.family, cell = CELL(ctx), wet = f === "rain" || f === "storm" || f === "exceptional";
  const wind = f === "storm" || f === "exceptional" || windOf(ctx) >= 2;
  const freezing = ctx.band === "freezing";
  return {
    cell, scene: turnOf(cell, n), wet, wind, storm: f === "storm" || f === "exceptional",
    snow: f === "snow", freezing, fog: f === "fog",
    hot: Number.isFinite(ctx.temperature) && ctx.temperature >= 25 && !wet && f !== "snow",
    speed: 46,
  };
}
// The cast on a card w px wide: full (300 px or more), small (180 to 299), or none.
const sizeOf = (w) => (w >= 300 ? "full" : w >= 180 ? "small" : null);
// The fire's and the children's places on a card (px from its left): the young
// come from the right end, the children stand at the left, the fire between.
function fireStage(w) {
  const full = w >= 300;
  const fire = full ? Math.round(w * 0.56) : Math.round(w * 0.5);
  return { fire, kids: full ? [24, 46, 68] : [], lad: fire + 62, lass: fire + 92, from: w - 18, land: fire - 64 };
}
// `little`: the fire at the card's left end, the father two body widths from it,
// the straw beyond him, the child's run from the far end.
const BODY = 26;
function littleStage(w) {
  const fire = w >= 300 ? 36 : 6, father = fire + 34 + 2 * BODY;
  return { fire, father, straw: father + 50, start: w - 20, takeoff: father + 80 };
}

// ---- the scene's helpers
const PX = (c) => (c + 1) * 2; // a grid cell in the actor's box, px
// The point of actor a at grid cell (x, y): on the screen.
const spotOn = (a, x, y) => onActor(a, [PX(x), PX(y)]);
const boxAt = (a, x, y) => [PX(x), PX(y)];
const handOf = (a, pose) => { const G = geo(a.who, pose || a.pose); return [G.hr[0] + 1, G.hr[1] + 1]; };
const variant = (X, who, a) => {
  const P = X.P, st = {};
  if (a.mask) st.mask = a.mask;
  if (P.wet) st.wet = true;
  if (P.freezing && !P.wet && !X.indoor && (who === "little" || who === "brother" || who === "sister")) st.cold = true;
  if (who === "father") { if (X.indoor || P.hot) st.bare = !!a.bare; if (!X.indoor) { if (P.hot) st.hot = true; else { st.over = true; if (P.freezing) st.cold = true; } } if (a.bare) { st.bare = true; delete st.over; if (!X.indoor && !P.hot) st.over = true; delete st.hot; delete st.cold; delete st.wet; } }
  else if (["neighbour", "mother", "grandpa", "lad", "lass"].includes(who) && !X.indoor) { if (P.hot) st.hot = true; else if (P.freezing) st.cold = true; }
  if (who === "brother" && a.short) st.short = true;
  if (who === "little" && a.pushed) st.pushed = true;
  if (X.indoor) delete st.wet;
  if (st.wet) { delete st.cold; delete st.over; delete st.hot; delete st.bare; }
  return X.S[keyOf(who, st)] || X.S[keyOf(who, { mask: st.mask })];
};
// The overlays of the weather, matched to the mask and the way it faces.
function weatherOn(X, a) {
  if (X.indoor || a.who === "plain") return;
  const P = X.P, S = X.S, m = a.mask || "";
  if (P.snow) wearSheet(X, a, `${a.who}:snow:${m}`, "snowcap");
  if (P.wind) wearSheet(X, a, `${a.who}:wind${a.d > 0 ? -1 : 1}:${m}`, "wind");
}
function wearSheet(X, a, key, look) {
  const sp = X.S[key], old = a.el.fr.querySelector(`img[data-look="${look}"]`);
  if (old && old.src === sp.url) return;
  if (old) { a.strips = [...a.strips].filter((i) => i !== old); old.remove(); }
  X.C.wear(a, sp, look);
}
function put(X, a, name, dir = a.d) {
  a.pose = name === "walk" ? "stand" : name;
  a.el.dataset.f = name;
  const turned = dir !== a.d;
  X.C.pose(a, name === "walk" ? -1 : POSES[a.who].indexOf(name), dir);
  if (turned) weatherOn(X, a);
}
function redress(X, a, o) {
  Object.assign(a, o);
  a.el.dataset.mask = a.mask || "";
  X.C.swap(a, variant(X, a.who, a));
  weatherOn(X, a);
}
const fadeTo = (X, el, to, ms = 500) => X.C.move(el, [{ opacity: +getComputedStyle(el).opacity }, { opacity: to }], ms);
function person_(X, who, x, y, d, o = {}) {
  const a = { who, mask: "", ...o };
  const sp = variant(X, who, a);
  const act = X.C.actor(sp, o.name || who, {
    speed: o.speed || X.P.speed, cycle: who === "little" ? 440 : 560, n: 4,
    dress: (el) => {
      if (X.indoor) return;
      const mouth = [17, PX(GH - WHO[who].h + 5)]; // clear of the mask
      LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false });
      // greyer than the shared breath, which is lost on a white card
      if (X.look.breath) follow(X.run, el, breather(X.run, mouth, { every: 1200, fx: (r, x, y) => breath(r, x, y, { n: 5, spread: 9, colour: "#8fa4c2", ms: 900 }) }), 150);
    },
  });
  Object.assign(act, { who, mask: a.mask, bare: a.bare, short: a.short, pushed: a.pushed, pose: "stand" });
  act.el.dataset.who = who;
  act.el.dataset.mask = a.mask;
  act.el.style.zIndex = String(o.z || 5);
  act.el.style.opacity = o.hidden === false ? "1" : "0";
  X.C.place(act, x, y, d);
  put(X, act, o.pose || "stand", d);
  weatherOn(X, act);
  return act;
}
const enter = (X, a, ms = 400) => fadeTo(X, a.el, 1, ms);
const leaveOne = (X, a, ms = 400) => fadeTo(X, a.el, 0, ms);
async function walk(X, a, x, y = a.y, end = "stand") {
  const d = x >= a.x ? 1 : -1;
  if (Math.abs(x - a.x) < 1 && y === a.y) { put(X, a, end, a.d); return true; }
  put(X, a, "walk", d);
  const ms = (Math.hypot(x - a.x, y - a.y) / a.speed) * 1000, from = X.C.at(a, a.x, a.y);
  const x0 = a.x;
  a.x = x; a.y = y;
  if (X.P.snow && !X.indoor && a.who && WHO[a.who].long && Math.abs(x - x0) > 30) track(X, x0, x, y, ms);
  const ok = await X.C.move(a.el, [from, X.C.at(a, x, y)], ms);
  if (ok) put(X, a, end, d);
  return ok;
}
// What a long coat sweeps through the snow, from x0 as far as x.
function track(X, x0, x, y, ms) {
  const w = Math.abs(x - x0), t = panel(X, (x + x0) / 2, y + 3, w, 7, `background:rgba(112,138,180,.6);border-radius:4px;transform-origin:${x > x0 ? 0 : 100}% 50%;transform:scaleX(0)`, 2);
  t.el.dataset.track = "1";
  t.el.style.opacity = "1";
  X.run.fx(t.box, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: ms, fill: "forwards" });
}
// A thing on the stage: frame f of sp, bottom centre at (x, y).
function thing(X, name, x, y, o = {}) {
  const a = X.C.actor(X.S[name], o.name || name, {});
  a.el.style.zIndex = String(o.z || 4);
  a.el.style.opacity = o.hidden ? "0" : "1";
  a.el.dataset.f = String(o.f || 0);
  X.C.place(a, x, y, o.d || 1);
  X.C.pose(a, o.f || 0, o.d || 1);
  return a;
}
const frameTo = (X, a, f) => { a.el.dataset.f = String(f); X.C.pose(a, f, a.d); };
// Steps by turns in two poses while the figure slides to (x, y), facing d.
async function stride(X, a, x, y, one, two, speed, d) {
  const n = Math.max(1, Math.round((Math.abs(x - a.x) / speed) * 1000 / 160)), x0 = a.x, y0 = a.y;
  for (let i = 1; i <= n; i++) {
    put(X, a, i % 2 ? one : two, d);
    if (!(await slide(X, a, x0 + ((x - x0) * i) / n, y0 + ((y - y0) * i) / n, 160, "linear"))) return false;
  }
  return true;
}
const slide = (X, a, x, y, ms, ease = "ease-in-out", delay = 0) => {
  const from = X.C.at(a, a.x, a.y);
  a.x = x; a.y = y;
  return X.C.move(a.el, [from, X.C.at(a, x, y)], ms, ease, delay);
};
// A thing worn in a's near hand (bottom centre of the picture `dy` px under it).
function hold(X, a, name, look, o = {}) {
  const sp = X.S[name], [hx, hy] = o.at || handOf(a, o.pose);
  const el = wearFrame(a.el, sp, PX(hx) - sp.w / 2 + (o.dx || 0), PX(hy) - sp.h / 2 + (o.dy || 0), look, o.f || 0);
  el.style.zIndex = "3";
  return el;
}
const unhold = (a, look) => a.el.fl.querySelectorAll(`[data-look="${look}"]`).forEach((e) => { if (!e.dataset.sfLeaving) e.remove(); });
// where the hand of a in `pose` is, on the screen
const hand = (a, pose) => { const [x, y] = handOf(a, pose); return spotOn(a, x, y); };
const headOf = (a) => { const G = geo(a.who, a.pose); return spotOn(a, G.hx + 1, G.top); };
const wait = (X, ms) => X.C.wait(ms);
const zz = (X, a, dy = 0) => { X.run.fx(a.el.sq, [0, -3, 0, -3, 0].map((v) => ({ transform: `translateY(${v + dy}px)` })), { duration: 900 }); };
const shake = (X, el, ms = 900) => X.run.fx(el, [0, -3, 3, -3, 3, 0].map((v) => ({ transform: `translateX(${v}px)` })), { duration: ms });
// A plain div hung on an actor's element (a wall, a floor, a track of snow).
function panel(X, x, y, w, h, css, z = 1) {
  const a = thing(X, "dot", x, y, { z, hidden: true, name: "panel" });
  const d = document.createElement("div");
  d.style.cssText = `position:absolute;left:${a.w / 2 - w / 2}px;top:${a.h - 2 - h}px;width:${w}px;height:${h}px;${css}`;
  a.el.appendChild(d);
  a.box = d;
  return a;
}
async function show(X, list, ms = 500) { return (await Promise.all(list.map((a) => fadeTo(X, a.el, 1, ms)))).every(Boolean); }
async function hide(X, ms = 600) { return (await Promise.all(X.C.actors.filter((a) => a.el.isConnected).map((a) => fadeTo(X, a.el, 0, ms)))).every(Boolean); }

// ---- the room
function room(X, o = {}) {
  const { L, R, y, W } = X, H = 76, list = [];
  const tint = o.night ? "rgba(70,55,90,.34)" : "rgba(160,120,70,.26)";
  list.push(panel(X, L + W / 2, y, W - 4, H, `background:${tint};border-bottom:3px solid rgba(95,59,34,.8);border-radius:6px 6px 0 0;box-sizing:border-box`, 0));
  const full = W >= 300;
  if (full) list.push(thing(X, "door", L + 24, y, { z: 1, hidden: true }));
  list.push(thing(X, "pegs", X.pegs = full ? R - 100 : R - 70, y - 62, { z: 1, hidden: true }));
  if (o.lamp) {
    const l = panel(X, X.pegs - 30, y, 150, H, `background:radial-gradient(ellipse at 50% 30%,rgba(255,200,90,${o.lamp}),rgba(255,200,90,0) 70%)`, 1);
    list.push(l);
  }
  return list;
}
const MASKS = ["maskBrown", "maskWhite", "maskBlack"];
const pegMasks = (X, gap = 1) => MASKS.map((n, i) => thing(X, n, X.pegs - 44 + i * 44, X.y - 36, { z: 5, f: i ? 0 : gap, hidden: true }));

// ---- the scenes
// The mouse takes a bean out of the little one's mask.
async function mouse(X) {
  const { L, R, y, W } = X, full = W >= 300, tx = full ? L + W * 0.55 : L + W / 2;
  const list = room(X, { night: true });
  const tb = thing(X, "table", tx, y, { z: 3, hidden: true });
  const ms = MASKS.map((n, i) => thing(X, n, tx + (i - 1) * 40, y - 24, { z: 4, hidden: true }));
  await $(show(X, [...list, tb, ...ms]));
  const mx = tx - 40, m = thing(X, "mouse", tx - 78, y, { z: 6, hidden: true });
  await $(wait(X, 900));
  await $(fadeTo(X, m.el, 1, 300));
  X.C.cycle(m, 0, 2, 200, 1);
  await $(slide(X, m, tx - 68, y - 26, 1300));
  await $(slide(X, m, mx - 10, y - 25, 1100));
  X.C.pose(m, 0, 1);
  await $(wait(X, 500));
  for (let i = 0; i < 2; i++) { await $(slide(X, m, mx - 6, y - 28, 300)); await $(slide(X, m, mx - 10, y - 25, 300)); }
  const bean = thing(X, "bean", mx, y - 27, { z: 7, hidden: true });
  await $(fadeTo(X, bean.el, 1, 150));
  frameTo(X, ms[0], 1);
  await $(Promise.all([slide(X, m, mx - 26, y - 25, 700), slide(X, bean, mx - 14, y - 25, 700)]).then((r) => r.every(Boolean)));
  X.C.pose(m, 0, -1);
  bean.x = m.x - 14; X.C.place(bean, m.x - 14, y - 28, 1);
  await $(wait(X, 1000));
  X.C.cycle(m, 0, 2, 200, -1);
  const go = (x, yy, t) => Promise.all([slide(X, m, x, yy, t), slide(X, bean, x - 14, yy - 3, t)]).then((r) => r.every(Boolean));
  await $(go(tx - 72, y - 26, 1400));
  await $(go(tx - 84, y, 1300));
  await $(go(L + 16, y, 1800));
  await $(Promise.all([fadeTo(X, m.el, 0, 400), fadeTo(X, bean.el, 0, 400)]).then((r) => r.every(Boolean)));
  await $(wait(X, 900));
}
// Dawn: the yellow coat, the mask, a few steps of a round dance.
async function dress(X) {
  const { L, R, y, W } = X, full = W >= 300;
  const list = room(X, { lamp: 0.25 });
  const tx = full ? L + W * 0.72 : L + W * 0.76;
  const tb = thing(X, "table", tx, y, { z: 3, hidden: true });
  const mk = thing(X, "maskBrown", tx - 34, y - 24, { z: 4, f: 1, hidden: true });
  const lx = full ? L + W * 0.38 : L + W * 0.2;
  const little = person_(X, "plain", lx, y, 1, { name: "little" });
  const mum = person_(X, "mother", lx + 40, y, -1, {});
  const kids = full ? [["brother", lx - 50], ["sister", lx - 88]].map(([w, x]) => person_(X, w, x, y, 1, { mask: "on" })) : [];
  const bk = full ? hold(X, kids[1], "basket", "basket", { at: [CX + 8, GH - 13], f: 0 }) : null;
  const dg = dogAt(X, full ? lx - 26 : lx - 34, y, "bare", "sit", 1);
  await $(show(X, [...list, tb, mk, little, mum, ...kids, ...(full ? [dg] : [])]));
  // the mother lifts the coat over the child, both hands on it
  const coat = thing(X, "coatHeld", lx + 22, y - 6, { z: 6, hidden: true });
  const gripAt = (pose) => { put(X, mum, pose, -1); const h = hand(mum, pose); X.C.place(coat, h.x - 11, Math.min(y, h.y + 30), 1); };
  gripAt("offer");
  await $(fadeTo(X, coat.el, 1, 500));
  await $(wait(X, 1400));
  gripAt("momLift");
  await $(wait(X, 500));
  // she steps up to the child with it and lets it down over her head
  const up = hand(mum, "momLift"), step = lx + 11 - (up.x - mum.x) - mum.x;
  await $(Promise.all([slide(X, mum, mum.x + step, y, 700), slide(X, coat, coat.x + step, coat.y, 700)]).then((r) => r.every(Boolean)));
  gripAt("offer");
  await $(wait(X, 500));
  gripAt("low");
  await $(wait(X, 600));
  little.who = "little";
  little.el.dataset.who = "little";
  little.mask = "";
  X.C.swap(little, variant(X, "little", little));
  put(X, little, "nohead", 1);
  await $(fadeTo(X, coat.el, 0, 400));
  put(X, mum, "stand", -1);
  await $(slide(X, mum, lx + 40, y, 600));
  await $(wait(X, 700));
  put(X, little, "stand", 1);
  await $(wait(X, 2200));
  // the mask with the gap, from the table to her face, in the mother's hand
  await $(walk(X, mum, tx - 44, y, "give"));
  put(X, mum, "give", 1);
  await $(wait(X, 500));
  const h1 = hand(mum, "give");
  await $(slide(X, mk, h1.x, h1.y + 8, 500));
  put(X, mum, "walk", -1);
  await $(Promise.all([walk(X, mum, lx + 30, y, "give"), slide(X, mk, lx + 14, h1.y + 8, ((tx - 44 - lx - 30) / mum.speed) * 1000, "linear")]).then((r) => r.every(Boolean)));
  await $(slide(X, mk, lx + 2, y - 12, 900));
  await $(wait(X, 700));
  redress(X, little, { mask: "on" });
  await $(fadeTo(X, mk.el, 0, 300));
  put(X, mum, "stand", -1);
  await $(wait(X, 1200));
  // the round dance: sleeves held, a few steps to either side
  const row = full ? [kids[1], kids[0], little] : [little];
  if (full) {
    await $(Promise.all([walk(X, kids[1], lx - 68), walk(X, kids[0], lx - 34)]).then((r) => r.every(Boolean)));
    dogPose(X, dg, "up", 1);
    dg.x = lx - 100; await $(fadeTo(X, dg.el, 0, 200)); X.C.place(dg, lx - 100, y, 1); await $(fadeTo(X, dg.el, 1, 300));
  }
  const xs = row.map((a) => a.x);
  for (let k = 0; k < 8; k++) {
    const dx = [6, 12, 6, 0, -6, -12, -6, 0][k];
    row.forEach((a, i) => { put(X, a, k % 2 ? "dance2" : "dance1", k < 4 ? 1 : -1); });
    await $(Promise.all(row.map((a, i) => slide(X, a, xs[i] + dx, y - (k % 2 ? 3 : 0), 520))).then((r) => r.every(Boolean)));
  }
  row.forEach((a, i) => { put(X, a, "stand", 1); slide(X, a, xs[i], y, 200).catch(() => {}); });
  await $(wait(X, 1800));
  await $(hide(X, 700));
}
function dogAt(X, x, y, kind, pose, d) {
  const key = (k, dir) => X.S[`dog|${k}${X.P.wind && !X.indoor && (k === "dressed" || k === "scarf") ? (dir < 0 ? "V" : "W") : ""}|${X.P.hot && !X.indoor ? "t" : ""}`];
  const a = X.C.actor(key(kind, d), "dog", { speed: X.P.speed, n: 2, cycle: 360 });
  Object.assign(a, { kind, dogKey: key });
  a.el.dataset.kind = kind;
  a.el.style.zIndex = "6";
  a.el.style.opacity = "0";
  X.C.place(a, x, y, d);
  dogPose(X, a, pose, d);
  if (!X.indoor) {
    LOOKS.dress(X.run, a.el, X.look, { umbrella: null, sweat: false });
    if (X.look.breath) follow(X.run, a.el, breather(X.run, [20, 14], { every: 1500, fx: (r, x, y) => breath(r, x, y, { n: 5, spread: 9, colour: "#8fa4c2", ms: 900 }) }), 150);
  }
  return a;
}
function dogPose(X, a, pose, d = a.d) {
  a.el.dataset.f = pose;
  if (X.P.wind && !X.indoor && d !== a.blown) { a.blown = d; X.C.swap(a, a.dogKey(a.kind, d)); }
  if (pose === "walk") X.C.pose(a, -1, d); else X.C.pose(a, DOG.indexOf(pose), d);
}
const dogSwap = (X, a, kind) => { a.kind = kind; a.el.dataset.kind = kind; X.C.swap(a, a.dogKey(kind, a.d)); };
async function dogWalk(X, a, x, end = "stand") {
  const d = x >= a.x ? 1 : -1;
  dogPose(X, a, "walk", d);
  const ok = await slide(X, a, x, a.y, (Math.abs(x - a.x) / a.speed) * 1000, "linear");
  if (ok) dogPose(X, a, end, d);
  return ok;
}
const wag = async (X, a, ms) => { for (let t = 0; t < ms; t += 280) { dogPose(X, a, (t / 280) % 2 ? "sit2" : "sit"); if (!(await wait(X, 280))) return false; } return true; };

// ---- the gate
function gateScene(X) {
  const { L, R, y, W } = X, full = W >= 300, list = [];
  const gx = full ? R - 40 : R - 26, fy = y - 9;
  for (let x = L + 18; x < gx - 30; x += 32) list.push(thing(X, "fence", x, fy, { z: 1, f: X.P.snow ? 1 : 0, hidden: true }));
  const gt = thing(X, "gate", gx, fy, { z: 1, f: X.P.snow ? 2 : 0, hidden: true });
  list.push(gt);
  const bank = X.P.fog ? thing(X, "fog", L + 44, y + 2, { z: 2, hidden: true }) : null;
  if (bank) list.push(bank);
  const sx = full ? R - 70 : 0;
  // places along the road: sister by the gate, brother, little one, dog
  const spots = full ? { sister: sx, brother: sx - 54, little: sx - 108, dog: sx - 148 } : { little: R - 74, dog: R - 112 };
  // she stands a little left of each gap's middle, so that her bent head is in it
  const gaps = full ? [sx - 33, sx - 87, sx - 135] : [R - 46];
  return { list, bank, gx, gt, fy, spots, gaps, look: full ? 1 : -1, dogGap: spots.dog - 30 > L + 12 ? spots.dog - 28 : L + 14 };
}
// Everybody in from the open end, one behind another.
async function file(X, group, from, y) {
  const slow = X.P.fog ? 1600 : 450;
  return (await Promise.all(group.map(async ([a, x], i) => {
    const gap = 34 / a.speed * 1000;
    if (!(await wait(X, i * gap + 10))) return false;
    enter(X, a, slow);
    return a.who ? walk(X, a, x, y) : dogWalk(X, a, x, "stand");
  }))).every(Boolean);
}
async function knock(X, nb, G) {
  const y = G.fy;
  frameTo(X, G.gt, X.P.snow ? 3 : 1);
  X.C.place(nb, G.gx, y, -1);
  await $(enter(X, nb, 500));
  return true;
}
// In the heat the children fan themselves with their sleeves.
async function fanning(X, kids) {
  if (!X.P.hot) return true;
  for (let i = 0; i < 6; i++) { kids.forEach((k) => put(X, k, i % 2 ? "fan2" : "fan", k.d)); if (!(await wait(X, 300))) return false; }
  kids.forEach((k) => put(X, k, "stand", k.d));
  return true;
}
// The neighbour bends down to each in turn, from the gap behind.
async function inspect(X, nb, G, xs, shakes) {
  for (const gap of xs) {
    await $(walk(X, nb, gap, G.fy, "stand"));
    const d = G.look;
    put(X, nb, "stand", d);
    await $(wait(X, 200));
    put(X, nb, "bend", d);
    await $(wait(X, 900));
    if (shakes) for (let i = 0; i < 4; i++) { put(X, nb, i % 2 ? "bend" : "shake", d); await $(wait(X, 280)); }
    else await $(wait(X, 500));
    put(X, nb, "stand", d);
  }
  return true;
}
// Eggs from her apron pocket into the basket.
async function eggs(X, nb, G, sis, bk, into) {
  await $(walk(X, nb, sis.x + 34, G.fy, "stand"));
  put(X, nb, "stand", -1);
  const to = () => { const r = bk.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  for (let i = 0; i < 3; i++) {
    put(X, nb, "low", -1);
    await $(wait(X, 350));
    const egg = hold(X, nb, "egg", "egg", { f: i % 2, dy: -4 });
    put(X, nb, "low", -1);
    await $(wait(X, 350));
    put(X, nb, "give", -1);
    egg.style.left = `${PX(handOf(nb, "give")[0]) - X.S.egg.w / 2}px`;
    egg.style.top = `${PX(handOf(nb, "give")[1]) - 10}px`;
    await $(wait(X, 450));
    const h = hand(nb, "give");
    unhold(nb, "egg");
    await $(X.C.toss(X.S.egg, i % 2, { x: h.x, y: h.y + 4 }, to(), 8, 500));
    if (i === 1 || i === 2) setFrame(bk, X.S.basket, into === 2 ? (i === 2 ? 2 : 1) : 1);
    put(X, nb, "stand", -1);
  }
  return true;
}
// The sister's basket: worn on her front arm.
const basketOn = (X, a, f) => hold(X, a, "basket", "basket", { at: a.who === "little" ? [CX + 11, GH - 4] : [CX + 8, GH - 13], f });
async function gate_(X) {
  const { L, R, y, W } = X, full = W >= 300, G = gateScene(X);
  const names = full ? ["sister", "brother", "little"] : ["little"];
  const kids = Object.fromEntries(names.map((n) => [n, person_(X, n, L + 14, y, 1, { mask: "on" })]));
  const carrier = full ? kids.sister : kids.little;
  const bk = basketOn(X, carrier, 0);
  const dg = dogAt(X, L + 14, y, "bare", "stand", 1);
  const nb = person_(X, "neighbour", G.gx, G.fy, -1, { z: 3 });
  await $(show(X, G.list));
  await $(file(X, names.map((n) => [kids[n], G.spots[n]]), L + 14, y));
  if (G.bank) fadeTo(X, G.bank.el, 0, 900);
  names.forEach((n) => put(X, kids[n], "ready", 1));
  await $(wait(X, 500));
  await $(fanning(X, names.map((n) => kids[n])));
  await $(knock(X, nb, G));
  put(X, nb, "cheeks", -1);
  zz(X, nb);
  await $(wait(X, 1800));
  await $(inspect(X, nb, G, G.gaps, false));
  // and then the dog
  enter(X, dg, 400);
  await $(dogWalk(X, dg, G.spots.dog, "sit"));
  await $(wag(X, dg, 1400));
  await $(walk(X, nb, G.dogGap + (full ? 0 : 0), G.fy));
  put(X, nb, "bend", 1);
  const wagging = safe(() => wag(X, dg, 4200));
  await $(wait(X, 1100));
  put(X, nb, "look", 1);
  await $(wait(X, 500));
  for (let i = 0; i < 8; i++) { put(X, nb, i % 2 ? "laugh2" : "laugh", 1); zz(X, nb); await $(wait(X, 260)); }
  put(X, nb, "hips", 1);
  names.forEach((n) => put(X, kids[n], "droop", 1));
  await $(wait(X, 1800));
  await wagging;
  await $(eggs(X, nb, G, carrier, bk, 1));
  await $(wait(X, 400));
  await $(walk(X, nb, G.gx, G.fy));
  put(X, nb, "stand", -1);
  await $(passOn(X, names.map((n) => kids[n]), dg));
  await $(hide(X, 600));
}
// The file goes on past the gate, the dog last, fading at the card's end.
async function passOn(X, kids, dg, hop) {
  const end = X.R - 14, group = [...kids, dg];
  return (await Promise.all(group.map(async (a, i) => {
    if (!(await wait(X, i * 550 + 10))) return false;
    const ms = (Math.max(0, end - a.x) / a.speed) * 1000;
    X.run.later(Math.max(0, ms - 500), () => { if (!X.C.halted) fadeTo(X, a.el, 0, 500); });
    if (hop && a.who === "little") X.run.fx(a.el.sq, Array.from({ length: 13 }, (_, k) => ({ transform: `translateY(${k % 2 ? -10 : 0}px)` })), { duration: ms });
    return a.who ? walk(X, a, end, a.y) : dogWalk(X, a, end);
  }))).every(Boolean);
}
async function disguise(X) {
  const { L, R, y, W } = X, full = W >= 300, G = gateScene(X);
  const names = full ? ["sister", "brother", "little"] : ["little"];
  const start = full ? { sister: L + 66, brother: L + 30, little: L + 160, dog: L + 112 } : { little: L + 30, dog: L + 66 };
  const kids = Object.fromEntries(names.map((n) => [n, person_(X, n, start[n], y, 1, { mask: "on" })]));
  const tier = full ? kids.sister : kids.little, giver = full ? kids.brother : kids.little;
  let bk = basketOn(X, tier, 1);
  const dg = dogAt(X, start.dog, y, "bare", "sit", full ? 1 : -1);
  const nb = person_(X, "neighbour", G.gx, G.fy, -1, { z: 3 });
  await $(show(X, [...G.list, ...names.map((n) => kids[n]), dg]));
  // 1: hands on hips, a look at the dog
  put(X, kids.little, "hips", full ? -1 : 1);
  zz(X, kids.little);
  await $(wait(X, 2200));
  // 2: the basket down, a headscarf out of the pocket
  put(X, tier, "low", full ? -1 : 1);
  unhold(tier, "basket");
  const ground = thing(X, "basket", tier.x + (full ? 18 : -18), y, { z: 4, f: 1 });
  await $(wait(X, 500));
  const dhead = { x: dg.x + dg.d * 6, y: y - 34 };
  await $(walk(X, tier, dg.x - 32, y, "stand"));
  const toDog = dg.x > tier.x ? 1 : -1;
  put(X, tier, "droop", toDog);
  await $(wait(X, 300));
  let cl = hold(X, tier, "cloth", "cloth", { pose: "droop" });
  await $(wait(X, 500));
  unhold(tier, "cloth");
  put(X, tier, "give", toDog);
  cl = hold(X, tier, "cloth", "cloth", { pose: "give" });
  await $(wait(X, 800));
  put(X, tier, "low", toDog);
  unhold(tier, "cloth");
  cl = hold(X, tier, "cloth", "cloth", { pose: "low" });
  await $(wait(X, 700));
  unhold(tier, "cloth");
  dogSwap(X, dg, "scarf");
  await $(wait(X, 700));
  put(X, tier, "stand", toDog);
  if (full) {
    await $(walk(X, tier, L + 18, y, "stand"));
    put(X, tier, "stand", 1);
    await $(walk(X, giver, dg.x - 32, y, "stand"));
  }
  // the brother's piece of wool moustache
  const bd = dg.x > giver.x ? 1 : -1;
  put(X, giver, "pull", bd);
  await $(wait(X, 900));
  redress(X, giver, { short: true });
  put(X, giver, "give", bd);
  hold(X, giver, "tuft", "tuft", { pose: "give" });
  await $(wait(X, 700));
  put(X, giver, "low", bd);
  unhold(giver, "tuft");
  hold(X, giver, "tuft", "tuft", { pose: "low" });
  await $(wait(X, 700));
  unhold(giver, "tuft");
  dogSwap(X, dg, "dressed");
  await $(wait(X, 500));
  put(X, giver, "stand", bd);
  if (full) await $(walk(X, giver, L + 52, y, "stand"));
  dogPose(X, dg, "sit", dg.d);
  await $(wait(X, 1800));
  // 3: the basket up again, and to the gate
  if (full) await $(walk(X, tier, ground.x - 16, y, "stand")); else await $(walk(X, tier, ground.x + 14, y, "stand"));
  put(X, tier, "low", ground.x > tier.x ? 1 : -1);
  await $(wait(X, 400));
  bk = basketOn(X, tier, 1);
  await $(fadeTo(X, ground.el, 0, 200));
  put(X, tier, "stand", 1);
  await $(Promise.all([...names.map((n) => walk(X, kids[n], G.spots[n], y)), dogWalk(X, dg, G.spots.dog, "sit")]).then((r) => r.every(Boolean)));
  if (G.bank) fadeTo(X, G.bank.el, 0, 900);
  names.forEach((n) => put(X, kids[n], "stand", 1));
  await $(fanning(X, names.map((n) => kids[n])));
  await $(knock(X, nb, G));
  await $(inspect(X, nb, G, G.gaps, true));
  // 4: the dog
  // near enough for her hand to reach its mouth
  await $(walk(X, nb, Math.max(L + 14, dg.x - 34), G.fy));
  put(X, nb, "stand", 1);
  await $(wait(X, 300));
  put(X, nb, "bend", 1);
  dogPose(X, dg, "sit", -1);
  await $(wait(X, 1800));
  await $(wag(X, dg, 2400));
  // 5: she bows to it, a piece of cheese
  put(X, nb, "bow", 1);
  await $(wait(X, 1100));
  // out of the apron pocket, and in her hand down to its mouth
  put(X, nb, "stand", 1);
  const crumb = hold(X, nb, "cheese", "cheese", { pose: "stand" });
  X.run.fx(crumb, [{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
  await $(wait(X, 900));
  unhold(nb, "cheese");
  put(X, nb, "give", 1);
  hold(X, nb, "cheese", "cheese", { pose: "give" });
  await $(wait(X, 800));
  unhold(nb, "cheese");
  nb.el.style.zIndex = "7";
  put(X, nb, "feed", 1);
  hold(X, nb, "cheese", "cheese", { pose: "feed" });
  await $(wait(X, 900));
  // the dog has it: both at it, then she lets go
  const at = hand(nb, "feed");
  const piece = thing(X, "cheese", at.x, at.y + 4, { z: 8 });
  await $(wait(X, 350));
  unhold(nb, "cheese");
  put(X, nb, "stand", 1);
  zz(X, dg);
  await $(wait(X, 900));
  await $(fadeTo(X, piece.el, 0, 400));
  nb.el.style.zIndex = "3";
  await $(wag(X, dg, 900));
  await $(eggs(X, nb, G, tier, bk, 2));
  await $(walk(X, nb, G.gx, G.fy));
  put(X, nb, "stand", -1);
  await $(passOn(X, names.map((n) => kids[n]), dg, true));
  await $(hide(X, 600));
}

// ---- the swing
async function swing(X) {
  const { L, R, y, W, card } = X, size = (card.room == null || card.room >= 84) ? "big" : "small", h = SW[size];
  const sx = W >= 300 ? L + W * 0.58 : L + W * 0.58;
  const fr_ = thing(X, `swing-${size}`, sx, y, { z: 2, hidden: true });
  const rope = thing(X, `ropes-${size}`, sx, y - 2, { z: 3, hidden: true });
  const wx = X.P.wet ? "-wet" : X.P.hot ? "-hot" : X.P.freezing ? "-cold" : "";
  const Z = ANGLES.indexOf(0);
  const lass = thing(X, `onLass-${size}${wx}`, sx, y - 2, { z: 4, hidden: true, name: "lass", f: Z });
  const lad = person_(X, "lad", sx - 44, y, 1, { z: 5 });
  await $(show(X, [fr_, lass, lad]));
  const swingTo = async (a, deg, ms) => {
    const from = a.angle || 0, n = Math.max(1, Math.round(Math.abs(deg - from) / 5));
    a.angle = deg;
    for (let i = 1; i <= n; i++) {
      const v = from + ((deg - from) * (1 - Math.cos((Math.PI * i) / n))) / 2;
      frameTo(X, a, ANGLES.indexOf(Math.max(-35, Math.min(20, Math.round(v / 5) * 5))));
      if (!(await wait(X, ms / n))) return false;
    }
    return true;
  };
  const half = X.P.storm ? 0.5 : 1;
  for (const deg of [10, 18, 26, 34]) {
    put(X, lad, "push", 1);
    await $(swingTo(lass, -deg * half, 650)); // toward the right and up
    put(X, lad, "stand", 1);
    await $(swingTo(lass, deg * half * 0.6, 650));
  }
  await $(swingTo(lass, -14 * half, 600));
  await $(swingTo(lass, 0, 500));
  // she gets off and points: his turn
  const girl = person_(X, "lass", sx + 6, y, -1, { z: 6 });
  await $(Promise.all([fadeTo(X, lass.el, 0, 350), enter(X, girl, 350), fadeTo(X, rope.el, 1, 350)]).then((r) => r.every(Boolean)));
  await $(walk(X, girl, sx + 40, y));
  put(X, girl, "point", -1);
  await $(wait(X, 1400));
  put(X, girl, "stand", -1);
  await $(walk(X, lad, sx - 4, y));
  const him = thing(X, `onLad-${size}${wx}`, sx, y - 2, { z: 4, hidden: true, name: "lad" });
  await $(Promise.all([fadeTo(X, lad.el, 0, 350), fadeTo(X, him.el, 1, 350), fadeTo(X, rope.el, 0, 350)]).then((r) => r.every(Boolean)));
  await $(wait(X, 900));
  // the bar bends, the board sinks to the ground, his knees at his ears
  frameTo(X, fr_, 1);
  await $(slide(X, him, sx, y + 2, 700, "ease-in"));
  frameTo(X, him, 1);
  him.el.dataset.sunk = "1";
  X.C.place(him, sx, y + 1, 1);
  await $(wait(X, 1800));
  await $(walk(X, girl, sx + 44, y));
  for (let i = 0; i < 4; i++) {
    put(X, girl, "shove", -1);
    await $(slide(X, girl, sx + 38, y, 700));
    X.run.fx(girl.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(-14deg)" }, { transform: "rotate(-14deg)" }, { transform: "rotate(0deg)" }], { duration: 900 });
    await $(wait(X, 700));
    await $(slide(X, girl, sx + 44, y, 300));
  }
  await $(wait(X, 800));
  await $(hide(X, 700));
}

// ---- the father's plea
async function forgive(X) {
  const { L, R, y, W } = X, full = W >= 300;
  X.indoor = true;
  const list = room(X, { lamp: 0.2 });
  const tx = full ? L + W * 0.76 : L + W * 0.77;
  const tb = thing(X, "table", tx, y, { z: 3, hidden: true });
  const gx = tx - 46;
  const chairG = thing(X, "chair", gx + (full ? 0 : 0) - 3, y, { z: 4, hidden: true, name: "chairG" });
  const chairF = thing(X, "chair", gx - 26, y, { z: 4, hidden: true, name: "chairF" });
  chairF.el.dataset.f = "0";
  const gp = person_(X, "grandpa", gx, y, 1, { pose: "sit", z: 6 });
  const dx = full ? L + 26 : L + 22;
  const dad = person_(X, "father", dx, y, 1, { bare: true, z: 7 });
  const hat = () => hold(X, dad, "hat", "hat", { at: [CX + 7, GH - 14] });
  hat();
  put(X, dad, "offer", 1);
  await $(show(X, [...list, tb, chairG, chairF, gp, dad]));
  for (let i = 0; i < 6; i++) { setFrame(dad.el.fl.querySelector('[data-look="hat"]'), X.S.hat, i % 2); await $(wait(X, 420)); }
  // 2: two steps in, stop, and out again
  put(X, dad, "offer", 1);
  await $(walk(X, dad, dx + 34, y, "offer"));
  await $(wait(X, 1000));
  put(X, dad, "offer", -1);
  await $(wait(X, 400));
  await $(walk(X, dad, dx - 4, y, "stand"));
  await $(leaveOne(X, dad, 300));
  put(X, gp, "sitLook", 1);
  await $(wait(X, 1300));
  put(X, gp, "sit", 1);
  await $(wait(X, 600));
  // 3: in again, all the way, pushed by the little one
  const kid = person_(X, "little", dx, y, 1, { mask: "up", z: 7, speed: X.P.speed * 0.8 });
  dad.speed = X.P.speed * 0.8;
  put(X, dad, "offer", 1);
  X.C.place(dad, dx + 24, y, 1);
  await $(Promise.all([enter(X, dad), enter(X, kid)]).then((r) => r.every(Boolean)));
  const stop = gx - 40;
  const push = (async () => {
    put(X, kid, "walk", 1);
    const ms = ((stop - (dx + 24)) / kid.speed) * 1000;
    const ok = await slide(X, kid, stop - 26, y, ms, "linear");
    if (ok) put(X, kid, "push", 1);
    return ok;
  });
  put(X, kid, "push", 1);
  await $(Promise.all([walk(X, dad, stop, y, "offer"), (async () => { const ms = ((stop - (dx + 24)) / kid.speed) * 1000; return slide(X, kid, stop - 26, y, ms, "linear"); })()]).then((r) => r.every(Boolean)));
  await $(wait(X, 900));
  put(X, kid, "stand", 1);
  // 4: the hat in one hand, bent over the old man's hand
  put(X, gp, "sitGive", -1);
  await $(wait(X, 600));
  const h = hand(gp, "sitGive");
  unhold(dad, "hat");
  put(X, dad, "kiss", 1);
  const farHat = () => { const G = geo("father", "kiss"); hold(X, dad, "hat", "hat", { at: [G.hl[0] + 1, G.hl[1] + 1] }); };
  farHat();
  // his hand under the old man's, his mouth on it
  const reach = hand(dad, "kiss");
  await $(slide(X, dad, dad.x + (h.x - reach.x), y, 500));
  await $(wait(X, 1800));
  gp.el.style.zIndex = "8";
  put(X, gp, "sitHead", -1);
  await $(wait(X, 3000));
  gp.el.style.zIndex = "6";
  // 5: the chair drawn out, the hat on the table, down and back
  put(X, gp, "sit", -1);
  unhold(dad, "hat");
  put(X, dad, "stand", 1);
  hold(X, dad, "hat", "hat", { pose: "stand" });
  await $(Promise.all([walk(X, kid, gx - 94, y), walk(X, dad, gx - 62, y, "stand")]).then((r) => r.every(Boolean)));
  put(X, dad, "stand", 1);
  await $(wait(X, 300));
  // the old man takes the chair's seat and draws it out
  put(X, gp, "sitPull", -1);
  const p1 = hand(gp, "sitPull");
  await $(slide(X, chairF, p1.x - 9, y, 500));
  await $(wait(X, 600));
  put(X, gp, "sitPull2", -1);
  const p2 = hand(gp, "sitPull2");
  await $(slide(X, chairF, p2.x - 9, y, 400));
  await $(wait(X, 600));
  put(X, gp, "sit", -1);
  const cx_ = chairF.x;
  await $(walk(X, dad, cx_ + 2, y, "stand"));
  unhold(dad, "hat");
  put(X, dad, "give", 1);
  hold(X, dad, "hat", "hat", { pose: "give" });
  await $(wait(X, 500));
  const th = hand(dad, "give");
  unhold(dad, "hat");
  const onTable = thing(X, "hat", th.x, th.y + 5, { z: 8 });
  await $(slide(X, onTable, tx - 24, y - 24, 500));
  put(X, dad, "sitBack", 1);
  dad.el.style.zIndex = "6";
  await $(walk(X, kid, cx_ - 20, y));
  await $(wait(X, 800));
  // 6: onto both their knees at once
  kid.el.style.zIndex = "9";
  put(X, kid, "hop", 1);
  await $(X.C.jump(kid, (cx_ + gx) / 2, y - 9, 22, POSES.little.indexOf("hop"), 700));
  put(X, kid, "sit", 1);
  await $(wait(X, 3200));
  await $(hide(X, 700));
  X.indoor = false;
}

// ---- the straw fire
function fireOn(X, x, lvl) {
  const lean = X.P.wind ? 1 : 0, a = thing(X, `fire${lvl}${lean}`, x, X.y + 2, { z: 4, hidden: true, name: "fire" });
  a.lvl = lvl;
  a.el.dataset.lvl = lvl;
  const g = document.createElement("div");
  g.style.cssText = `position:absolute;left:${a.w / 2 - 36}px;top:${a.h - 56}px;width:72px;height:56px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,160,40,.32),rgba(255,160,40,0) 70%);pointer-events:none`;
  a.el.prepend(g);
  X.run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.02,.95)" }, { transform: "scale(1,1)" }], { duration: 1800, iterations: Infinity });
  return a;
}
const burn = (X, a, lvl) => { a.lvl = lvl; a.el.dataset.lvl = lvl; X.C.swap(a, X.S[`fire${lvl}${X.P.wind ? 1 : 0}`]); };
function smoke(X, f) {
  if (!X.P.wet) return;
  safe(async () => { while (!X.C.done && !X.C.halted) { puff(X.run, f.x + (X.P.wind ? -6 : 0), f.y - 22, { n: 2, spread: 10, colour: "#8d8d92", ms: 1300 }); if (!(await wait(X, 450))) return; } });
}
async function fire(X) {
  const { L, R, y, W } = X, full = W >= 300, G = fireStage(W), D = X.D;
  const later = !!D.st.burnt, low = X.P.wet ? 1 : 2;
  const f = fireOn(X, L + G.fire, later ? 0 : low);
  const kids = full ? ["sister", "brother", "little"].map((n, i) => person_(X, n, L + 26 + i * 26, y, 1, { mask: "up" })) : [];
  const lad = person_(X, "lad", L + G.lad, y, -1, {}), lass = person_(X, "lass", L + G.lass, y, -1, {});
  if (!full) { lad.x = L + G.fire + 46; lass.x = L + Math.min(W - 14, G.fire + 74); X.C.place(lad, lad.x, y, -1); X.C.place(lass, lass.x, y, -1); }
  await $(show(X, [f, lad, lass, ...kids], 700));
  smoke(X, f);
  let fans = X.P.hot;
  if (fans) for (const [n, k] of kids.entries()) safe(async () => { for (let i = n; fans && !X.C.done && !X.C.halted; i++) { put(X, k, i % 2 ? "fan2" : "fan", k.d); if (!(await wait(X, 320))) return; } });
  if (later) {
    await $(wait(X, 800));
    put(X, lad, "give", -1);
    const st = hold(X, lad, "armful", "armful", { pose: "give" });
    await $(walk(X, lad, f.x + 34, y, "give"));
    put(X, lad, "low", -1);
    unhold(lad, "armful");
    await $(X.C.toss(X.S.armful, 0, hand(lad, "low"), { x: f.x + 4, y: f.y - 6 }, 8, 500));
    await $(walk(X, lad, L + Math.min(G.lad, W - 40), y));
    put(X, lad, "stand", -1);
    burn(X, f, 1);
    await $(wait(X, 900));
    burn(X, f, low);
    await $(wait(X, 1200));
  }
  D.st.burnt = true;
  // 1: it burns high, then sinks to the knee
  await $(wait(X, 3600));
  burn(X, f, 1);
  await $(wait(X, 1600));
  burn(X, f, 0);
  await $(wait(X, 1800));
  const near = f.x + 54, far = f.x - 82;
  const leap = async (a, lift, to) => {
    const d = to > a.x ? 1 : -1;
    put(X, a, "walk", d);
    await $(slide(X, a, a.x + d * 4, y, 80));
    put(X, a, "hop", d);
    a.el.dataset.air = "1";
    const ok = await X.C.jump(a, to, y, lift, POSES[a.who].indexOf("hop"), 1150);
    delete a.el.dataset.air;
    put(X, a, "stand", d);
    return ok;
  };
  // 2: he runs up and is over it
  await $(walk(X, lad, near + 14, y));
  put(X, lad, "low", -1);
  await $(wait(X, 350));
  await $(walk(X, lad, near, y, "hop"));
  await $(leap(lad, 34, far));
  put(X, lad, "stand", 1);
  await $(wait(X, 900));
  // 3: her plait over her shoulder, and higher
  put(X, lass, "toss1", -1);
  await $(wait(X, 900));
  put(X, lass, "toss2", -1);
  await $(wait(X, 600));
  put(X, lass, "stand", -1);
  await $(walk(X, lass, near, y));
  await $(leap(lass, 52, far + 28));
  await $(walk(X, lad, far - 4, y));
  put(X, lass, "stand", -1);
  put(X, lad, "scratch", 1);
  zz(X, lad);
  await $(wait(X, 1800));
  // 4: hand in hand, back over it
  await $(walk(X, lad, far - 2, y));
  await $(walk(X, lass, far + 28, y));
  put(X, lad, "give", 1); put(X, lass, "give", 1);
  await $(wait(X, 700));
  fans = false;
  await $(wait(X, 340));
  kids.forEach((k) => put(X, k, "up", 1));
  await $(Promise.all([leap(lad, 42, near), leap(lass, 42, near + 28)]).then((r) => r.every(Boolean)));
  put(X, lad, "give", -1); put(X, lass, "give", 1);
  kids.forEach((k) => put(X, k, "up", 1));
  for (let i = 0; i < 4; i++) { kids.forEach((k) => zz(X, k)); await $(wait(X, 500)); }
  await $(wait(X, 1000));
  await $(hide(X, 700));
}
async function little_(X) {
  const { L, R, y, W } = X, G = littleStage(W);
  const f = fireOn(X, L + G.fire, 0);
  const dad = person_(X, "father", L + G.father, y, 1, {});
  const strawX = L + G.straw;
  const kid = person_(X, "little", L + G.straw + 34, y, -1, { mask: "up" });
  const dg = dogAt(X, Math.min(R - 16, L + G.straw + 68), y, "dressed", "sit", -1);
  const heap = thing(X, "loose", strawX, y + 2, { z: 2, hidden: true, name: "loose" });
  await $(show(X, [f, dad, kid, dg, heap], 700));
  smoke(X, f);
  // she makes for the fire, he stands in the way and shakes his head
  put(X, kid, "ready", -1);
  await $(walk(X, kid, L + G.father + 28, y, "ready"));
  put(X, dad, "reach", 1);
  await $(wait(X, 700));
  for (let i = 0; i < 4; i++) { put(X, dad, i % 2 ? "stand" : "no", 1); await $(wait(X, 330)); }
  put(X, kid, "cross", -1);
  await $(wait(X, 1600));
  // one straw from the ground, laid before her
  await $(walk(X, kid, strawX + 30, y, "cross"));
  await $(walk(X, dad, strawX - 24, y));
  put(X, dad, "low", 1);
  await $(wait(X, 600));
  const one = thing(X, "straw", strawX - 4, y - 4, { z: 10, hidden: true });
  const inHand = (pose) => { put(X, dad, pose, 1); const h = hand(dad, pose); X.C.place(one, h.x + 13, h.y + 3, 1); };
  inHand("low");
  await $(fadeTo(X, one.el, 1, 250));
  await $(wait(X, 400));
  inHand("give");
  await $(wait(X, 1100));
  if (X.P.snow) {
    const bare = panel(X, strawX, y + 3, 44, 6, "background:rgba(122,104,82,.95);border-radius:50%", 3);
    fadeTo(X, bare.el, 1, 500);
  }
  inHand("low");
  await $(wait(X, 400));
  await $(slide(X, one, strawX, y + 2, 400));
  await $(fadeTo(X, heap.el, 0, 500));
  put(X, dad, "stand", 1);
  await $(walk(X, dad, L + G.father, y));
  put(X, dad, "stand", 1);
  // she looks, walks back to the far end, runs and jumps
  put(X, kid, "low", -1);
  await $(wait(X, 1200));
  put(X, kid, "stand", -1);
  await $(walk(X, kid, L + G.start, y));
  put(X, kid, "stand", -1);
  await $(wait(X, 700));
  put(X, dad, "ready", 1);
  await $(stride(X, kid, L + G.takeoff, y, "run0", "run1", 110, -1));
  kid.el.dataset.air = "1";
  kid.el.style.zIndex = "8";
  dad.el.style.zIndex = "9";
  put(X, dad, "catch", 1);
  await $(X.C.jump(kid, L + G.father + 24, y - 14, 56, POSES.little.indexOf("hop"), 1400));
  delete kid.el.dataset.air;
  kid.el.dataset.caught = "1";
  await $(wait(X, 1600));
  put(X, dad, "low", 1);
  await $(slide(X, kid, L + G.father + 24, y, 600));
  put(X, kid, "stand", -1);
  delete kid.el.dataset.caught;
  put(X, dad, "stand", 1);
  await $(walk(X, dad, L + G.father - 8, y));
  put(X, kid, "up", -1);
  for (let i = 0; i < 6; i++) { put(X, dad, i % 2 ? "clapo" : "clap", 1); await $(wait(X, 260)); }
  put(X, dad, "stand", 1);
  put(X, kid, "stand", 1);
  // the dog walks up, looks, steps over
  await $(dogWalk(X, dg, strawX + 26, "stand"));
  dg.el.style.zIndex = "8";
  await $(wait(X, 1300));
  dogPose(X, dg, "walk", -1);
  await $(X.C.jump(dg, strawX - 8, y, 14, DOG.indexOf("w0"), 900));
  dogPose(X, dg, "stand", -1);
  await $(wait(X, 1500));
  await $(hide(X, 700));
}

// ---- eggs and asleep
const eggsRoom = (X) => {
  const { L, W, y } = X, full = W >= 300, tx = full ? L + W * 0.52 : L + W * 0.46;
  return { tx, full };
};
async function eggRow(X) {
  const { L, R, y, W } = X, { tx, full } = eggsRoom(X);
  X.indoor = true;
  const list = room(X, { night: true, lamp: 0.55 });
  const tb = thing(X, "table", tx, y, { z: 3, f: 1, hidden: true });
  const jug = thing(X, "jug", tx + 60, y - 22, { z: 3, hidden: true });
  const ch = thing(X, "cheeseRound", tx + 47, y - 22, { z: 4, hidden: true });
  const masks = pegMasks(X, 1);
  const bk = thing(X, "basket", tx - 56, y - 22, { z: 5, f: 2, hidden: true });
  const kid = person_(X, "little", tx - 76, y, 1, { pushed: true, z: 6 });
  const mum = person_(X, "mother", tx + 70 > R - 14 ? R - 16 : tx + 70, y, -1, { z: 6 });
  const dg = dogAt(X, full ? tx - 108 : L + 16, y, "dressed", "sit", 1);
  await $(show(X, [...list, tb, jug, ch, bk, ...masks, kid, mum, dg]));
  // six hollows along the table: five eggs, and the last stays empty
  // filled from the far end, so that the little one stands before bare places only
  const slot = (i) => tx - 36 + (5 - i) * 13;
  const hollows = Array.from({ length: 6 }, (_, i) => panel(X, slot(i), y - 20, 10, 4, "background:#6b4a2c;border-radius:50%", 4));
  await $(show(X, hollows, 300));
  const row = [], base = kid.x;
  for (let i = 0; i < 5; i++) {
    await $(stride(X, kid, base, y, "carry0", "carry1", 60, 1));
    put(X, kid, "take", 1);
    await $(wait(X, 350));
    hold(X, kid, "egg", "egg", { f: i % 2, pose: "carry0", dy: -2 });
    if (i === 2) frameTo(X, bk, 1);
    put(X, kid, "carry0", 1);
    const h = hand(kid, "carry0");
    await $(stride(X, kid, kid.x + slot(i) - h.x, y, "carry1", "carry0", 60, 1));
    put(X, kid, "carry0", 1);
    await $(wait(X, 250));
    const at = hand(kid, "carry0");
    unhold(kid, "egg");
    // behind whoever stands before the table
    const egg = thing(X, "egg", at.x, at.y + 4, { z: 4, f: i % 2 });
    await $(slide(X, egg, slot(i), y - 22, 220));
    row.push(egg);
    put(X, mum, "reach", -1);
  }
  await $(stride(X, kid, base, y, "carry0", "carry1", 60, 1));
  frameTo(X, bk, 0);
  put(X, kid, "stand", 1);
  // the mother's finger along the row, and the last place
  for (let i = 0; i < 6; i++) {
    put(X, mum, "reach", -1);
    const h = hand(mum, "reach");
    await $(walk(X, mum, mum.x + (slot(i) - h.x), y, "reach"));
    put(X, mum, "reach", -1);
    await $(wait(X, 420));
  }
  // she steps back from the row, so that the empty place is seen
  await $(walk(X, mum, tx + 70 > R - 14 ? R - 16 : tx + 70, y));
  put(X, mum, "stand", -1);
  await $(wait(X, 900));
  // upside down in both hands: nothing
  put(X, kid, "take", 1);
  await $(wait(X, 300));
  await $(fadeTo(X, bk.el, 0, 200));
  const above = (pose) => { put(X, kid, pose, 1); unhold(kid, "basket"); const G = geo("little", pose); hold(X, kid, "basket", "basket", { at: [Math.round((G.hr[0] + G.hl[0]) / 2) + 1, G.hr[1]], f: 3, dy: -4 }); };
  above("lift");
  await $(wait(X, 600));
  for (let i = 0; i < 6; i++) { above(i % 2 ? "lift" : "lift2"); await $(wait(X, 220)); }
  await $(wait(X, 700));
  unhold(kid, "basket");
  put(X, kid, "take", 1);
  await $(fadeTo(X, bk.el, 1, 200));
  put(X, kid, "hips", -1);
  put(X, mum, "stand", -1);
  await $(wait(X, 900));
  await $(wait(X, 600));
  dogSwap(X, dg, "yolk");
  dogPose(X, dg, "noseUp", 1);
  await $(wait(X, 4500));
  await $(hide(X, 700));
  X.indoor = false;
}
async function asleep(X) {
  const { L, R, y, W } = X, { tx, full } = eggsRoom(X), D = X.D;
  X.indoor = true;
  const list = room(X, { night: true, lamp: 0.3 });
  const masks = pegMasks(X, 1);
  const hung = !!D.st.hung;
  const bx = full ? L + 66 : L + 40;
  const bn = thing(X, "bench", bx, y, { z: 3, hidden: true });
  const kid = thing(X, "sleeper", bx - 4, y - 14, { z: 5, hidden: true, name: "little" });
  const dg = dogAt(X, bx + 44, y, "dressed", "lie", -1);
  if (hung) dogSwap(X, dg, "scarf");
  const men = [];
  if (full) {
    const tb = thing(X, "table", tx + 40, y, { z: 3, hidden: true });
    const c1 = thing(X, "chair", tx + 6, y, { z: 4, hidden: true }), c2 = thing(X, "chair", tx + 74, y, { z: 4, hidden: true, d: -1 });
    men.push(tb, c1, c2, person_(X, "father", tx + 10, y, 1, { pose: "sit", bare: true, z: 6 }), person_(X, "grandpa", tx + 70, y, -1, { pose: "sit", z: 6 }));
  }
  const mum = person_(X, "mother", full ? tx - 24 : R - 22, y, -1, { z: 5 });
  const tuftAt = { x: X.pegs + (full ? 74 : -76), y: y - 58 };
  let tuft = hung ? thing(X, "tuft", tuftAt.x, tuftAt.y, { z: 6, hidden: true }) : null;
  await $(show(X, [...list, ...masks, bn, kid, dg, mum, ...men, ...(tuft ? [tuft] : [])]));
  await $(wait(X, 2500));
  if (!hung) {
    await $(walk(X, mum, bx + 74, y));
    put(X, mum, "low", -1);
    await $(wait(X, 700));
    dogSwap(X, dg, "scarf");
    hold(X, mum, "tuft", "tuft", { pose: "low" });
    await $(wait(X, 700));
    unhold(mum, "tuft");
    put(X, mum, "give", -1);
    hold(X, mum, "tuft", "tuft", { pose: "give" });
    await $(wait(X, 500));
    const face = tuftAt.x > mum.x ? 1 : -1, to = tuftAt.x - face * 18;
    mum.el.style.zIndex = "8";
    put(X, mum, "give", face);
    await $(walk(X, mum, to, y, "give"));
    const h = hand(mum, "give");
    unhold(mum, "tuft");
    tuft = thing(X, "tuft", h.x, h.y + 3, { z: 9 });
    put(X, mum, "momLift", face);
    const up = hand(mum, "momLift");
    X.C.place(tuft, up.x, up.y + 4, 1);
    await $(wait(X, 300));
    await $(slide(X, tuft, tuftAt.x, tuftAt.y, 600));
    await $(wait(X, 500));
    D.st.hung = true;
  } else {
    put(X, mum, "give", -1);
    const bl = hold(X, mum, "blanket", "blanket", { pose: "give" });
    await $(walk(X, mum, bx + 34, y, "give"));
    put(X, mum, "low", -1);
    unhold(mum, "blanket");
    const h = hand(mum, "low");
    const cover = thing(X, "blanket", h.x, h.y + 5, { z: 7 });
    await $(slide(X, cover, bx - 8, y - 12, 900));
  }
  put(X, mum, "stand", mum.d);
  await $(wait(X, 1200));
  dogPose(X, dg, "lieUp", 1);
  await $(wait(X, 2600));
  dogPose(X, dg, "lie", dg.d);
  await $(wait(X, 3000));
  await $(hide(X, 700));
  X.indoor = false;
}

// ---- no card: along the bottom edge of the screen
async function along(X) {
  const { C, S, P } = X, cell = P.cell, dir = 1, vw = innerWidth, vh = innerHeight, yy = vh - 2;
  const list = [];
  const pc = (who, mask) => person_(X, who, -60, yy, dir, { mask });
  if (cell === "small") {
    const m = thing(X, "mouse", -30, yy, { z: 6 }), b = thing(X, "bean", -16, yy - 4, { z: 7 });
    X.C.cycle(m, 0, 2, 180, 1);
    const ms = ((vw + 80) / 70) * 1000;
    await $(Promise.all([slide(X, m, vw + 30, yy, ms, "linear"), slide(X, b, vw + 44, yy - 4, ms, "linear")]).then((r) => r.every(Boolean)));
    return;
  }
  if (cell === "night") {
    const dad = person_(X, "father", -30, yy, 1, {});
    put(X, dad, "offer", 1);
    const kid = thing(X, "sleeper", -18, yy - 24, { z: 7, hidden: false, name: "little" });
    const dg = dogAt(X, -80, yy, "dressed", "stand", 1);
    dg.el.style.opacity = "1"; dad.el.style.opacity = "1";
    const ms = ((vw + 150) / 46) * 1000;
    put(X, dad, "walk", 1);
    dogPose(X, dg, "walk", 1);
    await $(Promise.all([slide(X, dad, vw + 120, yy, ms, "linear"), slide(X, kid, vw + 132, yy - 24, ms, "linear"), slide(X, dg, vw + 70, yy, ms, "linear")]).then((r) => r.every(Boolean)));
    return;
  }
  const mask = cell === "dusk" ? "up" : "on";
  const who = ["sister", "brother", "little"].map((n) => pc(n, mask));
  if (cell !== "dusk") basketOn(X, who[0], 1);
  const dg = cell === "dusk" ? null : dogAt(X, -200, yy, cell === "afternoon" ? "dressed" : "bare", "stand", 1);
  const group = [...who, ...(dg ? [dg] : [])], speed = 46, total = vw + 200;
  await $(Promise.all(group.map((a, i) => {
    const x0 = -30 - i * 36, ms = (total / speed) * 1000;
    a.el.style.opacity = "1";
    X.C.place(a, x0, yy, 1);
    if (a.who) put(X, a, "walk", 1); else dogPose(X, a, "walk", 1);
    if (cell === "dusk" && a.who === "little") X.run.fx(a.el.sq, [0, -10, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 560, iterations: Infinity });
    return slide(X, a, x0 + total, yy, ms, "linear");
  })).then((r) => r.every(Boolean)));
}

// ---- the sequence
const SCENE = { mouse, dress, gate: gate_, disguise, swing, forgive, fire, little: little_, eggs: eggRow, asleep };
const MINW = 180;
function cardFor(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => (c.room == null || c.room >= 72) && c.width >= MINW);
  const kept = cards.find((c) => c.el === run.bpCard);
  const c = kept || pickCard(cards, 300, { room: 80, own: ownCard(run), rnd: () => 0 }) || pickCard(cards, MINW, { room: 80, own: ownCard(run), rnd: () => 0 }) || null;
  if (c) run.bpCard = c.el;
  return c;
}
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "bpDate", { n: {} });
  const cell = CELL(ctx), n = D.n[cell] || 0, P = planOf(ctx, n), S = sprites();
  D.n[cell] = n + 1;
  const card = cardFor(run), look = LOOKS.of(ctx);
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  await castPass(run, { legs: card ? [{ c: card, x0: card.l + 14, x1: card.r - 14, y }] : null, speed: P.speed }, async (C) => {
    const X = { run, C, S, P, look, D, card, y, indoor: false };
    if (!card) return along(X);
    Object.assign(X, { L: card.l, R: card.r, W: card.width });
    X.C.cycle = (a, from, num, ms, dir) => {
      C.pose(a, from, dir);
      a.walk.push(run.loop(a.strips[0], a.w, ms, num, from));
    };
    await SCENE[P.scene](X);
  });
}

defineSeason({
  id: "bele-poklade-rs",
  name: "Bele poklade",
  aka: ["Proštene poklade", "Proćke", "Bela nedelja"],
  since: "0.3.4",
  version: 3,
  cultures: ["serbia"],
  region: "nationwide",
  date: DATE.orthodoxEaster(-49),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  art: ART,
  play,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the sister", select: '[data-sf-actor="sister"]' },
  },
  internals: { ART, BP_PAL, POSE, POSES, WHO, DOG, DOGS, person, geo, dog, flatMask, fireArt, sceneOf, planOf, turnOf, sizeOf, fireStage, littleStage, BODY, keyOf, rider, ANGLES },
});
const SISTER = { name: "sister" };
