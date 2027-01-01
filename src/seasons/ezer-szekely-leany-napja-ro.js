// ezer-szekely-leany-napja-ro: Ezer Székely Leány Napja, the first Saturday of July (girls and lads in the dress of their villages dance a ring in the square, walk two by two up a green path with a horse cart behind, dance in groups in the saddle between two hills, stand in one long line and for a photograph; at dawn a plait is tied, at night a hare sniffs a forgotten ribbon)
//
// The dress is kept plain: white blouses and shirts, dark waistcoats, plain
// dark and red stripes, felt hats for the lads, no pattern. No flag, banner,
// cross or building in the saddle. The hill, the dawn plait and the resting
// girls are the show's own.

// ---- art
const EZ_PAL = {
  ...PAL, k: "#2a2230", s: "#f0c29a", d: "#a8655a", h: "#6b4226", j: "#a26e42", W: "#f6f3ea", G: "#cdc6ba", K: "#322b38",
  D: "#332c3a", R: "#b8392f", E: "#7c2527", B: "#b02a22", b: "#262229", H: "#453630", I: "#b8392f", S: "#4b4547", M: "#4a3a44", m: "#6e5a66",
  L: "#57505c", U: "#8f6b44", N: "#eef3ff", n: "#93a6c8", o: "#96603a", O: "#6c4124", a: "#33241b", x: "#a9763f", X: "#6f4a27",
  y: "#b59a74", Y: "#86704f", z: "#bd6d22", Z: "#7c4312", r: "#a98a6c", q: "#7d6048", v: "#efe3d0",
};
const PW = 18, PH = 24; // a person's grid, centre between columns 8 and 9, facing right
const FR = { walk: 0, stand: 4, ring: 5, line: 6, slapL: 7, slapR: 8, twirl: 9, bow: 10, shade: 11, sit: 12, clap: 13, clap2: 14, up: 15, reach: 16, tie: 17, hold: 18, fall: 19, lifted: 20, fan: 21, fan2: 22, swing: 23, play: 24, play2: 25, under: 26, ringF: 27, ringB: 28, under2: 29, lead: 30, toss1: 31, toss2: 32, sitoff: 33, sitclap: 34, sitclap2: 35 };
const FRAMES = 36;
// o: who (girl, girl2, lad, small, mother, fiddler, bass), f, wind (1 back, -1 front), shawl, rain, snow, mud, hat ("on", "hand", "off"), plait (0 loose, 1 half, 2 braided, 3 with its ribbon)
function person(g, ox, oy, o) {
  const [P0, H0] = pen(g);
  const P = (x, y, c) => P0(x + ox, y + oy, c), H = (x0, x1, y, c) => H0(x0 + ox, x1 + ox, y + oy, c);
  const L = (pts, c) => { for (let i = 0; i + 1 < pts.length; i++) line(g, pts[i][0] + ox, pts[i][1] + oy, pts[i + 1][0] + ox, pts[i + 1][1] + oy, c); };
  const f = o.f, who = o.who, kid = who === "small", girl = who === "girl" || who === "girl2" || kid, mother = who === "mother", man = !girl && !mother;
  const clapSit = f === FR.sitclap || f === FR.sitclap2, bare = f === FR.sitoff || clapSit; // boots off
  const w = o.wind || 0, sit = f === FR.sit || f === FR.fall || bare, walk = f < 4 ? f : -1, bow = f === FR.bow ? 2 : 0;
  const slap = f === FR.slapL ? 1 : f === FR.slapR ? -1 : 0;
  const drop = sit ? (kid ? 3 : 6) : 0;
  const hy = (kid ? 7 : 1) + drop + bow, hx = bow ? 2 : slap ? 1 : 0;
  const ty = (kid ? 15 : 9) + drop + (bow ? 1 : 0), hip = (kid ? 18 : 14) + (sit ? drop : 0);
  const red = who === "girl2" ? "E" : "R";
  const swing = walk === 0 ? -1 : walk === 2 ? 1 : 0;
  // legs and skirt
  const boot = girl ? "B" : "b";
  if (sit) {
    const end = f === FR.fall ? 19 : 22;
    if (girl || mother) {
      for (let y = hip; y <= 23; y++) { const r = Math.min(15, 11 + (y - hip) * 2); for (let x = kid ? 5 : 3; x <= r - (kid ? 1 : 0); x++) P(x, y, mother ? "M" : x % 2 ? "D" : red); }
      L([[14, 22], [15, end]], "W"); H(15, 17, end, bare ? "W" : boot); H(15, 17, end + 1, bare ? "G" : boot);
    } else { H(8, 15, 22, "W"); H(8, 15, 23, "W"); H(15, 17, 22, "b"); H(15, 17, 23, "b"); }
  } else if (girl || mother) {
    const short = f === FR.lifted ? 2 : 0, wide = f === FR.twirl || f === FR.swing || f === FR.under || f === FR.under2 ? 4 : 0;
    const stride = [[-2, 2], [0, 0], [2, -2], [1, -1]][walk] || [0, 0];
    [[6, stride[0], walk === 3 ? 1 : 0], [9, stride[1], walk === 1 ? 1 : 0]].forEach(([x, dx, l]) => {
      for (let y = 21; y <= 23 - l - short; y++) H(x + dx, x + dx + 1, y - short, boot);
      P(x + dx + 2, 23 - l - short * 2, boot);
    });
    const end = 20 - short - (wide ? 1 : 0);
    for (let y = hip; y <= end; y++) {
      const t = y - hip, flare = Math.min(wide, Math.max(0, t - 1));
      let l = (t < 1 ? 6 : t < 3 ? 5 : 4) - flare, r = (t < 1 ? 10 : t < 3 ? 11 : 12) + flare;
      if (kid) { l = Math.max(l, 5 - flare); r = Math.min(r, 11 + flare); }
      if (t >= 2) { if (w > 0) l -= 2; else if (w < 0) r += 2; else { l += swing === 1 ? 1 : 0; r += swing === 1 ? 1 : 0; } }
      for (let x = l; x <= r; x++) P(x, y, mother ? "M" : x % 2 ? "D" : red);
      if (!mother && y <= end - 2) for (let x = 8; x <= Math.min(r - 1, 11); x++) P(x, y, x % 2 ? red : "D");
      if (mother && y <= end - 2) H(8, 10, y, "m");
    }
    if (!mother) { H(8, 11, end - 1, "k"); for (let y = hip + 1; y < end - 1; y++) P(7, y, "k"); } else H(8, 10, end - 1, "k");
  } else {
    const dark = who === "fiddler" || who === "bass", cloth = dark ? "L" : "W", seam = "L";
    const sw = [[-2, 2], [0, 0], [2, -2], [0, 0]][walk] || (f === FR.twirl ? [-1, 1] : [0, 0]);
    [[6, sw[0], 0], [9, sw[1], 1]].forEach(([x, dx, front]) => {
      const raised = (slap === 1 && front) || (slap === -1 && !front);
      if (raised) {
        const s = slap === 1 ? 1 : -1, kx = slap === 1 ? 14 : 2;
        L([[x, hip], [kx, hip + 2]], "W"); L([[x, hip + 1], [kx, hip + 3]], "W"); H(Math.min(kx, kx - s), Math.max(kx, kx - s), hip + 4, "W");
        for (let y = hip + 4; y <= hip + 7; y++) H(Math.min(kx, kx - s * 2), Math.max(kx, kx - s * 2), y, "b");
        return;
      }
      for (let y = hip; y <= 20; y++) {
        const xx = x + Math.round((dx * (y - hip)) / 6);
        H(xx, xx + 1, y, o.mud && y === 20 ? "U" : cloth);
        if (front) P(xx + 1, y, o.mud && y === 20 ? "U" : seam);
      }
      for (let y = 21; y <= 23; y++) H(x + dx, x + dx + 1, y, "b");
      P(x + dx + 2, 23, "b");
    });
    H(6, 10, hip, cloth);
  }
  // torso: a white blouse or shirt under a dark waistcoat
  const coat = mother ? "M" : "K";
  for (let y = ty; y < hip; y++) H(6 + (bow ? 1 : 0), 10 + (bow ? 1 : 0), y, coat);
  if (!mother) { H(8 + hx, 9 + hx, ty, "W"); P(9 + hx, ty + 1, "W"); }
  // head: brown hair, a flat face, a row of skin over the eyes
  H(7 + hx, 11 + hx, hy, "h"); H(6 + hx, 11 + hx, hy + 1, "h");
  for (let y = 2; y <= 7; y++) H(7 + hx, 11 + hx, hy + y, "s");
  for (let y = 2; y <= 5; y++) { P(6 + hx, hy + y, "h"); if (y < 4) P(7 + hx, hy + y, "h"); }
  P(8 + hx, hy + 4, "k"); P(10 + hx, hy + 4, "k"); P(10 + hx, hy + 6, "d");
  if (mother) { H(4, 5, hy + 5, "h"); H(4, 5, hy + 6, "h"); }
  // the plait down the back with its ribbon: two pixels wide, clear of the back
  if (girl) {
    const st = o.plait == null ? 3 : o.plait, len = kid ? 4 : 9, y0 = hy + 5;
    if (f !== FR.hold) {
      P(5, y0 - 1, "h");
      let x = 3, y = y0;
      for (let i = 0; i < len; i++) {
        if (w > 0) x = 4 - Math.ceil(i / 2); else if (w < 0) x = 3 + (i > 3 ? i - 3 : 0); else x = 3 - (i > len / 2 ? swing : 0);
        y = y0 + (w ? Math.min(i, 3 + Math.floor(i / 3)) : i);
        const braided = st >= 2 || (st === 1 && i < len / 2);
        if (braided) { P(x, y, i % 2 ? "j" : "h"); P(x + 1, y, i % 2 ? "h" : "j"); }
        else H(x - 1, x + 2, y, i % 3 ? "h" : "j");
      }
      if (st === 3) { H(x, x + 1, y + 1, "I"); P(x - 1, y + 2, "I"); P(x + 2, y + 2, "I"); }
    }
  }
  // hats, shawls
  if (man && o.hat !== "hand" && o.hat !== "off") { H(7 + hx, 11 + hx, hy - 1, "H"); H(7 + hx, 11 + hx, hy, "H"); H(5 + hx, 13 + hx, hy + 1, "H"); }
  if (o.rain && (girl || mother)) { H(7 + hx, 11 + hx, hy - 1, "S"); H(5 + hx, 12 + hx, hy, "S"); H(5 + hx, 12 + hx, hy + 1, "S"); for (let y = 2; y <= 7; y++) H(4 + hx, 6 + hx, hy + y, "S"); P(12 + hx, hy + 2, "S"); }
  if ((o.shawl || o.rain) && (girl || mother)) { H(5, 11, ty, "S"); H(5, 11, ty + 1, "S"); H(6, 10, ty + 2, "S"); H(7, 8, ty + 3, "S"); }
  if (o.snow) { H(5, 7, ty - (o.shawl ? 1 : 0), "N"); H(10, 12, ty, "N"); P(5, ty + 1, "G"); P(12, ty + 1, "G"); }
  // arms: white sleeves from the shoulder over the elbow, a small hand
  const slv = mother ? "m" : "W";
  const hand = (p) => { H(p[0], p[0] + 1, p[1], "s"); P(p[0], p[1] + 1, "s"); };
  const arm = (pts) => { L(pts, slv); L(pts.map(([x, y]) => [x + 1, y]), slv); hand(pts[pts.length - 1]); };
  const A = 9, Bk = 6, t = ty + 1, low = kid ? 4 : 5;
  const down = (x, dx = 0) => arm([[x, t], [x + dx, t + 2], [x + dx, t + low - 1]]);
  const hatAt = (x, y) => { H(x + 1, x + 2, y, "H"); H(x + 1, x + 2, y + 1, "H"); H(x, x + 4, y + 2, "H"); };
  if (who === "fiddler") {
    H(11, 14, ty, "z"); H(10, 14, ty + 1, "z"); H(11, 13, ty + 2, "Z"); L([[14, ty], [17, ty - 2]], "X");
    arm([[Bk, t], [9, t + 3], [15, ty - 1]]);
    const d = f === FR.play2 ? 3 : 0; L([[9 + d, ty + 5], [15 + d, ty - 3]], "X"); arm([[A, t], [13, t + 3], [10 + d, ty + 4 - d]]);
    return;
  }
  if (who === "bass") {
    const d = f === FR.play2 ? 2 : 0;
    L([[13, 3], [13, 11]], "X"); H(12, 14, 2, "X");
    for (let y = 10; y <= 22; y++) { const hw = [1, 2, 3, 3, 2, 2, 3, 4, 4, 4, 4, 3, 1][y - 10]; H(13 - hw, 13 + hw, y, y % 12 === 0 ? "Z" : "z"); }
    L([[13, 11], [13, 19]], "k"); P(13, 23, "k");
    arm([[Bk, t], [9, t], [12, 5]]); arm([[A, t], [9, t + 5], [10 + d, 16]]); L([[9 + d, 17], [17 + d, 15]], "X");
    return;
  }
  // the ring: both hands at one height (row 14), so that neighbours' hands lie on each other; at the
  // ring's four corners the outer (back) arm goes up or down to the one behind or before
  const ring = (y) => [[A, t], [13, t + 2], [15, y]];
  if (f === FR.ring || f === FR.swing) { arm([[Bk, t], [3, Math.min(t + 2, 15)], [1, 14]]); arm(ring(14)); }
  else if (f === FR.ringF) { arm(kid ? [[Bk, t], [3, 15], [1, 14]] : [[Bk, t], [2, t + 3], [4, 10]]); arm(ring(14)); }
  else if (f === FR.ringB) { arm([[Bk, t], [3, t + (kid ? 2 : 5)], [0, 19]]); arm(ring(14)); }
  else if (f === FR.lifted) { arm([[Bk, t], [3, t + 2], [1, 19]]); arm(ring(19)); }
  else if (f === FR.line) { /* the line's arms are one picture over all nine (lineArms) */ }
  else if (slap === 1) { arm([[Bk, t], [3, t], [3, t - 4]]); arm([[A, t], [14, t + 3], [14, hip + 2]]); }
  else if (slap === -1) { arm([[A, t], [13, t], [14, t - 4]]); arm([[Bk, t], [2, t + 3], [1, hip + 2]]); }
  else if (f === FR.twirl) { arm([[Bk, t], [3, t + 2], [6, hip - 1]]); arm([[A, t], [12, t + 2], [9, hip - 1]]); }
  else if (f === FR.shade) { down(Bk); arm([[A, t], [14, t], [12, hy + 2]]); H(10, 13, hy + 2, "s"); }
  else if (clapSit) { const d = f === FR.sitclap2 ? 2 : 0; arm([[Bk, t], [9, t + 3], [13 - d, t + 1 + d]]); arm([[A, t], [13, t + 2], [14 + d, t - d]]); }
  else if (f === FR.sit || f === FR.fall || f === FR.sitoff) { arm([[Bk, t], [7, t + 3], [10, t + 3]]); arm([[A, t], [12, t + 2], [11, t + 3]]); }
  else if (f === FR.clap || f === FR.clap2) { const d = f === FR.clap2 ? 2 : 0; arm([[Bk, t], [9, t + 3], [13 - d, t + 1 + d]]); arm([[A, t], [13, t + 2], [14 + d, t - d]]); }
  else if (f === FR.up) { down(Bk); arm([[A, t], [16, t - 2], [14, Math.max(0, hy)]]); }
  // turning under joined hands: the raised arms are one picture over both (joinedArms); the other arm is on the far side
  else if (f === FR.under) down(Bk);
  else if (f === FR.under2) down(A);
  else if (f === FR.lead) down(Bk);
  else if (f === FR.toss1) { down(Bk); hatAt(11, t); arm([[A, t], [13, t + 3], [13, t + 3]]); }
  else if (f === FR.toss2) { down(Bk); arm([[A, t], [13, t + 3], [15, t]]); }
  else if (f === FR.reach) { down(Bk); arm([[A, t], [12, t + 2], [15, t + 2]]); }
  else if (f === FR.tie) { arm([[Bk, t], [10, t + 4], [14, t + 3]]); arm([[A, t], [13, t + 2], [15, t + 1]]); }
  else if (f === FR.hold) { down(Bk); for (let i = 0; i < 6; i++) { H(10 + i, 10 + i, hy + 8 + (i > 2 ? 1 : 0), i % 2 ? "j" : "h"); P(10 + i, hy + 9 + (i > 2 ? 1 : 0), i % 2 ? "h" : "j"); } H(16, 16, hy + 9, "I"); H(16, 17, hy + 10, "I"); arm([[A, t], [12, t + 3], [13, hy + 11]]); }
  else if (f === FR.fan || f === FR.fan2) { const d = f === FR.fan2 ? 2 : 0; down(Bk); arm([[A, t], [12, t + 2], [14, t - d]]); hatAt(13, t - 5 - d); }
  else { down(Bk + 1, -swing); arm([[A, t], [11 + swing, t + 2], [11 + swing * 2, t + low - 1]]); if (man && o.hat === "hand") hatAt(10 + swing * 2, t + low); }
}
// One long line, hands on shoulders: the arms of all nine in one picture, so the hands lie where they
// should and move as one. Members stand LINE_STEP art pixels apart; the first (leftmost) is the small girl.
const LINE_STEP = 12, LINE_W = LINE_STEP * 8 + PW;
function armsPen(g) {
  const [, H] = pen(g);
  return (pts) => {
    for (let i = 0; i + 1 < pts.length; i++) for (let d = 0; d < 2; d++) line(g, pts[i][0] + d, pts[i][1], pts[i + 1][0] + d, pts[i + 1][1], "W");
    const [x, y] = pts[pts.length - 1];
    H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s");
  };
}
function lineArms() {
  const g = grid(LINE_W, PH), arm = armsPen(g);
  arm([[6, 16], [4, 17], [4, 19]]); // the small girl's free arm
  arm([[LINE_STEP + 6, 11], [14, 16], [10, 17]]); // her neighbour's hand on her shoulder
  for (let i = 1; i < 8; i++) { const x = i * LINE_STEP; arm([[x + 9, 11], [x + 14, 12], [x + 17, 9]]); }
  arm([[8 * LINE_STEP + 10, 10], [8 * LINE_STEP + 12, 12], [8 * LINE_STEP + 11, 13]]); // the head of the line
  return out(g);
}
// A couple turning under joined hands: both raised arms, the girl at the left, the lad JOIN art pixels on.
const JOIN = 15, JOIN_H = PH + 4;
function joinedArms() {
  const g = grid(JOIN + PW, JOIN_H), arm = armsPen(g);
  arm([[JOIN + 7, 14], [18, 13], [13, 2]]);
  arm([[10, 14], [13, 10], [10, 2]]);
  return out(g);
}
const painted = (o) => Array.from({ length: FRAMES }, (_, f) => { const g = grid(PW, PH); person(g, 0, 0, { ...o, f }); return out(g); });
// A variant's letters: s shawl, r rain, w wind from behind, v wind from ahead, x snow, m mud, c the hat carried, b no hat, p0-p2 the plait's stage.
const opts = (who, v) => ({ who, shawl: v.includes("s"), rain: v.includes("r"), wind: v.includes("w") ? 1 : v.includes("v") ? -1 : 0, snow: v.includes("x"), mud: v.includes("m") || v.includes("r"), hat: v.includes("c") ? "hand" : v.includes("b") || v.includes("m") ? "off" : "on", plait: v[0] === "p" ? +v[1] : 3 });
const VARIANTS = { girl: ["", "s", "r", "w", "sw", "v", "sv", "x", "sx", "p0", "p1", "p2"], girl2: ["", "s", "r", "w", "sw", "v", "sv", "x", "sx"], lad: ["", "r", "m", "x", "c", "cx", "b"], small: ["", "s", "r", "w", "sw", "x", "sx"], mother: ["", "s", "r"], fiddler: ["", "x"], bass: ["", "x"] };
// A girl and a lad side by side, two by two: walk, stand, and turned to look back (frame 5).
const PAIR_V = ["", "s", "r", "w", "sw", "x", "sx"];
function pairFrames(girl, v) {
  const lv = v.includes("r") ? "r" : v.includes("x") ? "cx" : "c";
  return [0, 1, 2, 3, FR.stand, FR.shade].map((f, i) => {
    const g = grid(28, PH), turned = i === 5;
    person(g, 11, 0, { ...opts("lad", lv), f: turned ? FR.stand : f });
    const o = opts(girl, turned ? v.replace("w", "v") : v);
    person(g, 0, 0, { ...o, f });
    return out(g);
  });
}
// The plain farm cart, its three on the bench (the carter with the reins, the small girl, the fiddler behind) and the brown horse.
function cartFrame(f, o = {}) {
  const g = grid(64, 31), [P, H] = pen(g), free = o.free;
  if (!free) {
    const v = o.rain ? "r" : o.snow ? "x" : "";
    person(g, -1, 2, { ...opts("fiddler", o.snow ? "x" : ""), f: f % 2 ? FR.play2 : FR.play });
    person(g, 11, -2, { ...opts("small", v), f: FR.stand });
    person(g, 22, 2, { ...opts("lad", v), f: FR.reach });
    for (let y = 18; y < 31; y++) H(0, 38, y, ".");
  }
  H(1, 34, 17, "X"); for (let y = 18; y <= 22; y++) H(2, 33, y, y === 20 ? "X" : "x");
  for (const x of [2, 13, 23, 33]) for (let y = 17; y <= 22; y++) P(x, y, "X");
  for (const cx of [8, 28]) {
    for (let a = 0; a < 40; a++) { const t = (a / 40) * Math.PI * 2; P(cx + Math.round(5 * Math.cos(t)), 25 + Math.round(5 * Math.sin(t)), "a"); }
    const s = f % 2 ? [[-3, -3], [3, 3], [-3, 3], [3, -3]] : [[-4, 0], [4, 0], [0, -4], [0, 4]];
    for (const [dx, dy] of s) line(g, cx, 25, cx + dx, 25 + dy, "X");
    P(cx, 25, "a");
  }
  if (free) { line(g, 34, 21, 46, 30, "X"); line(g, 34, 20, 46, 29, "X"); return out(g); }
  if (o.rain) { for (let x = 1; x <= 35; x++) { H(x, x, 0, "y"); H(x, x, 1, "y"); P(x, 2, x % 4 ? "Y" : "."); } line(g, 1, 2, 1, 17, "X"); line(g, 35, 2, 35, 17, "X"); }
  // the horse
  line(g, 34, 20, 46, 19, "X");
  const step = [[2, -2, -2, 2], [0, 0, 0, 0], [-2, 2, 2, -2], [0, 0, 0, 0]][f % 4];
  [43, 46, 53, 56].forEach((x, i) => { const up = f % 2 && i % 2 === (f >> 1) ? 2 : 0; line(g, x, 21, x + step[i], 30 - up, i % 2 ? "O" : "o"); line(g, x + 1, 21, x + 1 + step[i], 30 - up, i % 2 ? "O" : "o"); H(x + step[i], x + 1 + step[i], 30 - up, "a"); });
  for (let y = 15; y <= 22; y++) H(y === 15 || y === 22 ? 44 : 42, y === 15 || y === 22 ? 55 : 57, y, "o");
  for (let i = 0; i <= 6; i++) { H(52 + Math.round(i * 0.6), 57 + Math.round(i * 0.6), 15 - i, "o"); P(52 + Math.round(i * 0.6), 15 - i, "a"); P(51 + Math.round(i * 0.6), 15 - i, "a"); }
  H(56, 61, 8, "o"); H(56, 62, 9, "o"); H(57, 63, 10, "o"); H(59, 63, 11, "o"); H(60, 63, 12, "O"); P(58, 10, "k"); P(57, 6, "o"); P(57, 7, "o"); P(58, 7, "o");
  line(g, 42, 16, 39, 23, "a"); line(g, 41, 17, 38, 23, "a");
  line(g, 34, 15, 60, 12, "X");
  return out(g);
}
const HARE = [
  ["..............", "..............", "..........qq..", ".........qq...", "........rrr...", "...rrrrrrkrr..", "..rrrrrrrrrr..", ".vrrrrrrrvv...", "..rrrrrrr.....", "..qq...qq.....", "..............", "..............", "..............", ".............."].slice(0, 10),
  [".........qq...", "........qq....", ".......rrr....", "...rrrrrrkrr..", "..rrrrrrrrrr..", ".vrrrrrrrrv...", ".qrrrr..rr....", "qq......qqq...", "..............", ".............."],
  [".......q.q....", ".......q.q....", ".......qqq....", "......rrkrr...", "......rrrrr...", ".....rrvv.....", "....rrrvv.....", "...rrrrvrr....", "..vrrrr.r.....", "....qqqqq....."],
];
// stretched up to smell
const HARE_UP = ["......q.q.....", "......q.q.....", "......qqq..k..", ".....rrkrrrr..", ".....rrrrrr...", ".....rrvv.....", ".....rrvv.....", ".....rrvv.qq..", "....rrrvv.....", "....rrrrv.....", "...rrrrrr.....", "..vrrrr.r.....", "....qqqq......"];
const CAMERA = [".kkkkkkk....", "kkkkkkkk....", "kYYkkkkk....", "kYYkkkkk....", "kYYkkkkk....", ".kkkkkkk....", "....XX......", "...XXXX.....", "...X.XX.....", "..X..X.X....", "..X..X.X....", ".X...X..X...", ".X...X..X...", "X....X...X..", "X....X...X.."];
const HAT = ["..HHHH..", "..HHHH..", "HHHHHHHH"];
const BOOTS = ["BB..BB", "BB..BB", "BB..BB", "BBB.BBB"].map((r) => r.padEnd(7, "."));
const RIBBON = ["III", "I.I"];
const NOTE = ["..kk", "..k.", "..k.", "kkk.", "kkk."];
const PUFF = [".nnn.", "nWWWn", ".nnn."];
const SHEET = [".".repeat(2) + "y".repeat(56) + "..", "y".repeat(60), "yyyyyyyY".repeat(8).slice(0, 60), "Y...".repeat(15)];
const art = (frames, o) => ({ frames, pal: EZ_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(VARIANTS).flatMap(([who, vs]) => vs.map((v) => [`${who}_${v}`, art(painted(opts(who, v)))]))),
  ...Object.fromEntries(["girl", "girl2"].flatMap((g) => PAIR_V.map((v) => [`pair_${g}_${v}`, art(pairFrames(g, v))]))),
  cart_: art([0, 1, 2, 3].map((f) => cartFrame(f))), cart_r: art([0, 1, 2, 3].map((f) => cartFrame(f, { rain: true }))), cart_x: art([0, 1, 2, 3].map((f) => cartFrame(f, { snow: true }))),
  cartFree: art([cartFrame(0, { free: true }).map((r) => r.slice(0, 48))]),
  hare: art([...HARE, HARE_UP.slice(-13)].map((r) => [...Array(13 - r.length).fill(".............."), ...r])),
  arms: art([lineArms()]), joined: art([joinedArms()]), camera: art([CAMERA]), hat: art([HAT]), boots: art([BOOTS]), ribbon: art([RIBBON]), note: art([NOTE], { ring: false }), breath: art([PUFF], { ring: false }), sheet: art([SHEET]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
// The scenes of each time of day (cell: small hours, dawn, morning, afternoon, dusk, night).
const SCENES = [["hill"], ["plaits"], ["square", "walk"], ["groups", "watch"], ["together", "picture", "hill"], ["hill"]];
const sceneOf = (ctx) => SCENES[cell(ctx)];
// The n-th sequence (from 0): the afternoon's two in turn, else "then" the last.
function planOf(ctx, n = 0) {
  const c = cell(ctx), list = SCENES[c];
  const scene = c === 3 ? list[n % list.length] : list[Math.min(n, list.length - 1)];
  const fam = ctx.family, t = Number.isFinite(ctx.temperature) ? ctx.temperature : ctx.band === "hot" ? 31 : ["freezing", "cold"].includes(ctx.band) ? 0 : 18;
  const storm = fam === "storm" || fam === "exceptional";
  return {
    scene, cell: c, storm, rain: fam === "rain", wet: storm || fam === "rain", wind: !storm && windOf(ctx) >= 2, snow: fam === "snow", fog: fam === "fog",
    cold: t < 10, hot: t >= 25, frost: ctx.band === "freezing", trodden: c >= 4,
  };
}
// The variant of a figure's sheet. walking: the column's way (shawls and hats on in the wet); else in the saddle, bare-headed.
function lookOf(who, p, walking, turned) {
  const girl = who === "girl" || who === "girl2" || who === "small";
  if (who === "lad") return walking ? (p.wet ? "r" : p.snow ? "x" : "") : p.wet ? "m" : p.snow ? "x" : "";
  if (who === "fiddler" || who === "bass") return p.snow ? "x" : "";
  if (walking && p.wet) return "r";
  if (!girl) return p.cold ? "s" : "";
  const v = (p.cold ? "s" : "") + (p.wind || (p.storm && !walking) ? (turned ? "v" : "w") : p.snow ? "x" : "");
  return VARIANTS[who].includes(v) ? v : v.replace(/[wvx]$/, "");
}
// What the dashboard's cards can carry: "saddle" 300 px up, "square" 280, "small" 180, else the walk along the bottom.
const modeOf = (width) => (width >= 300 ? "saddle" : width >= 280 ? "square" : width >= 180 ? "small" : "road");
function formOf(scene, mode) {
  if (mode === "road") return "road";
  if (scene === "hill" || scene === "plaits" || scene === "walk") return scene;
  if (mode === "saddle" || (mode === "square" && scene === "square")) return scene;
  return scene === "square" || scene === "groups" ? "pairs" : "road";
}
const NEED = 72; // room over a card: a person on the rising path
function cardFor(run) {
  const ok = upperCards(DECOR.forPass(run.owner), 180, 0.96).filter((c) => c.room == null || c.room >= NEED);
  if (!ok.length) return null;
  const best = Math.max(...ok.map((c) => c.width));
  return blankFirst(ok.filter((c) => c.width >= Math.min(best, 340) - 2), { w: 200, up: NEED })[0] || null;
}

// ---- the scenery (pictures on the card)
const svg = (w, h, body) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;bottom:0;overflow:visible">${body}</svg>`;
// Two rounded green hills with a dip between, see-through, on a base line.
function hills(x, w, base, high) {
  const hill = (a, b, top) => `<path d="M${a} ${base} C${a + (b - a) * 0.2} ${base - top * 1.3} ${a + (b - a) * 0.8} ${base - top * 1.3} ${b} ${base}Z" fill="#4f9a47" fill-opacity=".42" stroke="#2f6b33" stroke-width="2"/>`;
  return `<g data-ez="hills">${hill(x, x + w * 0.54, high)}${hill(x + w * 0.46, x + w, high * 0.86)}</g>`;
}
const tufts = (w, base, n = 12) => Array.from({ length: n }, (_, i) => `<path data-tuft="" d="M${Math.round((i + 0.5) * (w / n))} ${base}l-3 -6M${Math.round((i + 0.5) * (w / n))} ${base}l0 -8M${Math.round((i + 0.5) * (w / n))} ${base}l3 -6" stroke="#3f7f35" stroke-width="2" fill="none"/>`).join("");
const grass = (w, h) => `<rect data-ez="grass" x="0" y="${h - 5}" width="${w}" height="5" fill="#6aac4c" fill-opacity=".85"/>${tufts(w, h - 4)}`;
const rope = (w, h, x0, x1, ribbon) => {
  const xs = [0, 1, 2, 3].map((i) => Math.round(x0 + ((x1 - x0) * i) / 3));
  return `<g data-ez="rope">${xs.map((x) => `<rect x="${x - 2}" y="${h - 24}" width="4" height="20" fill="#8a5f34" stroke="#4d331b"/>`).join("")}<path d="M${xs[0]} ${h - 22}${xs.slice(1).map((x, i) => `Q${(x + xs[i]) / 2} ${h - 16} ${x} ${h - 22}`).join("")}" fill="none" stroke="#b08a55" stroke-width="2"/></g>`
    + (ribbon ? `<path data-ez="ribbon" d="M${xs[2]} ${h - 23}q7 3 5 9t4 10M${xs[2]} ${h - 23}q2 6 -2 10" fill="none" stroke="#b8392f" stroke-width="3"/>` : "");
};
const trodden = (w, h, ry = 6) => `<ellipse data-ez="ground" cx="${w / 2}" cy="${h - ry + 3}" rx="${Math.min(w / 2 - 8, 190)}" ry="${ry}" fill="#b79a62" fill-opacity=".8"/>`;
const saddle = (p, w, h, high = 44) => (p.fog ? "" : hills(w * 0.08, w * 0.84, h - 3, high)) + grass(w, h);
// (the ring: flat ground seen a little from above, x0…x1, for its back row to stand on)
const paving = (w, h, x0 = 0, x1 = w) => `<g data-ez="paving">${x1 - x0 < w ? `<path d="M${x0} ${h - 7}L${x0 + 16} ${h - 30}H${x1 - 16}L${x1} ${h - 7}Z" fill="#b9b4ac" fill-opacity=".45" stroke="#7d786f"/>` : ""}<rect x="0" y="${h - 7}" width="${w}" height="7" fill="#b9b4ac" stroke="#7d786f"/>${Array.from({ length: Math.ceil(w / 18) }, (_, i) => `<path d="M${i * 18 + 9} ${h - 7}v7" stroke="#8d887f"/>`).join("")}</g>`;
const lamp = (x, h) => `<g data-ez="lamp"><rect x="${x - 2}" y="${h - 60}" width="4" height="58" fill="#3d4148"/><rect x="${x - 6}" y="${h - 70}" width="12" height="11" rx="2" fill="#f4dc94" stroke="#3d4148" stroke-width="2"/><rect x="${x - 5}" y="${h - 5}" width="10" height="4" fill="#3d4148"/></g>`;
// The rising path of the walk: up from the left end to the saddle's level at two thirds.
const RISE = 18;
const climb = (rel, w) => 3 + (RISE - 3) * Math.max(0, Math.min(1, rel / (w * 0.62)));
const slope = (p, w, h) => (p.fog ? "" : hills(w * 0.5, w * 0.5, h - RISE + 2, 40))
  + `<path data-ez="path" d="M0 ${h}V${h - 3}L${w * 0.62} ${h - RISE}H${w}V${h}Z" fill="#69ad4b" fill-opacity=".5" stroke="#3c7a33" stroke-width="2"/><path d="M0 ${h - 2}L${w * 0.62} ${h - RISE + 2}H${w}" fill="none" stroke="#b99a63" stroke-width="3"/>`;
function scenery(X, h, body) {
  const d = X.run.decorate({
    id: "ez-scene", zone: "top", h, inset: 0, sink: 0, data: {},
    pick: onCardEl(X.card.el),
    draw: (box) => {
      box.el.innerHTML = svg(box.w, h, body(box.w, h));
      box.el.querySelectorAll("[data-tuft]").forEach((el, i) => { el.style.transformOrigin = "50% 100%"; el.style.transformBox = "fill-box"; X.run.fx(el, [{ transform: "rotate(-9deg)" }, { transform: "rotate(9deg)" }], { duration: X.p.wind || X.p.storm ? 420 : 1300 + (i % 3) * 200, direction: "alternate", iterations: Infinity }); });
    },
    grow: (box) => fadeIn(box, 600), leave: (g) => fadeOut(g, 700),
  });
  X.decor.push(d);
  return d;
}

// ---- the figures
const NAMES = { girl2: "girl" };
function fig(X, who, o = {}) {
  const v = o.v != null ? o.v : lookOf(who, X.p, !!o.walking);
  const a = X.C.actor(o.sp || X.S[`${who}_${v}`], o.name || NAMES[who] || who, { dress: (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, glow: 56, sweat: false }) });
  a.el.dataset.who = who;
  a.el.style.opacity = "0";
  a.kind = who;
  a.kid = who === "small";
  a.v = v;
  air(X, a, MOUTH[o.name] || (/^cart/.test(o.name || "") ? MOUTH.cart : [[2, who === "small" ? 19 : 31]]));
  return a;
}
// A thing of the scene that is no person.
function thing(X, sp, name, x, y, op = 1) {
  const a = X.C.actor(sp, name);
  X.C.place(a, x, y, 1);
  a.el.style.opacity = String(op);
  return a;
}
// Where the mouths are, css px from an actor's middle (facing right) and above its feet.
const MOUTH = { pair: [[-7, 31], [15, 31]], cart: [[-45, 41], [-21, 37, 14], [1, 41]] };
// Breath in the frost and sweat in the heat, while shown: at every mouth, in front of it. The puff is
// the breather's own, so it goes where he goes and he never walks into it.
function air(X, a, mouths) {
  const { run, p } = X;
  if (!p.frost && !p.hot) return;
  let next = performance.now() + 400 + Math.random() * 900;
  follow(run, a.el, (pos) => {
    if (performance.now() < next || !shown(a.el)) return;
    next = performance.now() + 1500 + Math.random() * 600;
    for (const [x, up, high] of mouths) {
      if (p.frost) rise(run, a.el, X.S.breath, pos.w / 2 + pos.d * (x + 9), pos.h - 2 - up + 3, { up: high || 5, dx: pos.d * 3, ms: 900, clear: false });
      else sweat(run, pos.x + pos.d * (x + 5), pos.y - up - 5);
    }
  }, 150).catch(() => {});
}
const at = (X, a, x, y, op) => ({ ...X.C.at(a, x, y), opacity: op });
const pose = (X, list, f, d) => list.forEach((a) => X.C.pose(a, f, d != null ? d : a.d));
// Walk from (x0, y0) to (x1, y1); o.enter fades in over the first steps, o.leave out over the last.
async function walkTo(X, a, x1, y1 = a.y, o = {}) {
  const { C } = X, x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
  if (dist < 2) return;
  const d = Math.sign(x1 - x0) || a.d, ms = (dist / (o.speed || X.speed)) * 1000, q = Math.min(0.45, 30 / dist);
  const pt = (t, op) => ({ ...at(X, a, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, op), offset: t });
  C.pose(a, -1, o.d || d);
  a.x = x1;
  a.y = y1;
  await $(C.move(a.el, [pt(0, o.enter ? 0 : 1), pt(q, 1), pt(1 - q, 1), pt(1, o.leave ? 0 : 1)], ms));
  C.pose(a, o.stand != null ? o.stand : FR.stand, o.end || a.d);
}
// In at a card's end (x0), walking to (x, y).
async function enter(X, a, x0, x, y = X.y, o = {}) {
  X.C.place(a, x0, X.y, Math.sign(x - x0) || 1);
  await walkTo(X, a, x, y, { ...o, enter: true });
}
const pause = (X, ms) => $(X.C.wait(ms));
// Everything of the picture fades at once.
async function done(X) {
  const all = X.C.actors.filter((a) => +getComputedStyle(a.el).opacity > 0.05);
  X.decor.forEach((d) => DECOR.retire(d));
  await $(Promise.all(all.map((a) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600))).then(() => !X.C.halted));
  await pause(X, 200);
}
function notes(X, list, ms) {
  const { run } = X;
  for (let i = 0, t = 300; t < ms; i++, t += 700) {
    const a = list[i % list.length];
    run.later(t, () => { if (!X.C.halted && shown(a.el)) rise(run, run.stage, X.S.note, a.x + 16, a.y - 42, { up: 26, ms: 1600 }); });
  }
}
// A column that moves as one: member m stands m.off px behind the head; each fades in at the left end and out at the right, walking.
async function column(X, M, from, to, ms) {
  const { C } = X, N = Math.max(8, Math.ceil(ms / 120)), clamp = (v) => Math.max(0, Math.min(1, v));
  M.forEach((m) => C.pose(m.a, -1, 1));
  await $(Promise.all(M.map((m) => {
    const kf = Array.from({ length: N + 1 }, (_, i) => {
      const u = from + ((to - from) * i) / N - m.off, x = X.left + u;
      return at(X, m.a, x, X.yAt(u) + (m.dy || 0), clamp((u - (m.edge || 2)) / 28) * clamp((X.wide - (m.edge || 2) - u) / 28));
    });
    m.a.x = X.left + to - m.off;
    m.a.y = X.yAt(to - m.off) + (m.dy || 0);
    return C.move(m.a.el, kf, ms);
  })).then((r) => r.every(Boolean)));
  M.forEach((m) => C.pose(m.a, m.stand != null ? m.stand : FR.stand, 1));
}

// ---- the scenes
// The saddle at night and in the small hours, and the hare.
async function hill(X) {
  const { p, S, C } = X, w = X.wide, x0 = X.left;
  scenery(X, 62, (bw, h) => saddle(p, bw, h) + (p.trodden ? trodden(bw, h) + rope(bw, h, bw * 0.24, bw * 0.76, true) : ""));
  await pause(X, 900);
  const a = thing(X, S.hare, "hare", x0 + 6, X.y, 0);
  LOOKS.dress(X.run, a.el, X.look, { umbrella: null, glow: 40, sweat: false });
  const hop = async (x1, leave, enterIt) => {
    const from = a.x, n = Math.max(2, Math.ceil(Math.abs(x1 - from) / 34));
    C.pose(a, { from: 0, n: 2, ms: 380 }, Math.sign(x1 - from));
    const kf = [];
    for (let i = 0; i <= n * 2; i++) {
      const t = i / (n * 2);
      kf.push(at(X, a, from + (x1 - from) * t, X.y - (i % 2 ? 9 : 0), (enterIt && i === 0) || (leave && i === n * 2) ? 0 : 1));
    }
    a.x = x1;
    await $(C.move(a.el, kf, n * 380));
    C.pose(a, 0);
  };
  await hop(x0 + w * 0.3, false, true);
  C.pose(a, 2, 1);
  await pause(X, 1900);
  if (p.trodden) {
    const peg = x0 + w * (0.24 + (0.52 * 2) / 3);
    await hop(peg - 14);
    C.pose(a, 3, 1);
    X.run.fx(a.el.sq, [0, -2, 0, -2, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 700, iterations: 4 });
    await pause(X, 3200);
    C.pose(a, 0, 1);
  }
  await hop(x0 + w - 8, true);
  await done(X);
}
// At a house door a mother plaits a girl's hair; the small girl looks at her own plait.
async function plaits(X) {
  const { p, S, C } = X, w = X.wide, gx = X.left + Math.max(78, w * 0.4), door = gx - 52 - X.left;
  scenery(X, 70, (bw, h) => `<g data-ez="house"><rect x="${door - 28}" y="${h - 64}" width="56" height="64" fill="#d9c7a4" fill-opacity=".45" stroke="#7a5b39" stroke-width="2"/><path d="M${door - 33} ${h - 63}L${door} ${h - 69}L${door + 33} ${h - 63}Z" fill="#a5533c" fill-opacity=".7"/><rect x="${door - 11}" y="${h - 52}" width="22" height="52" fill="#33241b" fill-opacity=".85"/><rect data-ez="door" x="${door - 11}" y="${h - 52}" width="22" height="52" fill="#8a5f34" stroke="#4d331b" stroke-width="2" style="transform-box:fill-box;transform-origin:0 50%"/></g>`);
  // the door swings open before anyone comes out
  await pause(X, 700);
  const leaf = () => document.querySelector('#skyfolk-decor [data-ez="door"]');
  if (leaf()) X.run.fx(leaf(), [{ transform: "scaleX(1)" }, { transform: "scaleX(.15)" }], { duration: 500, fill: "forwards" });
  await pause(X, 600);
  const girl = fig(X, "girl", { v: "p0" }), mum = fig(X, "mother"), small = fig(X, "small");
  const from = X.left + door;
  const go = async (a, x, delay, d) => { await pause(X, delay); C.place(a, from, X.y, 1); await walkTo(X, a, x, X.y, { enter: true, speed: 55, end: d }); };
  await Promise.all([go(small, gx + 36, 0, -1), go(girl, gx + 1, 500, 1), go(mum, gx - 25, 1400, 1)]);
  const ribbon = X.run.wear(mum.el, S.ribbon, 28, 24, "ribbon");
  C.pose(small, FR.hold, -1);
  for (let k = 1; k <= 3; k++) {
    await $(C.hold([[mum, [FR.tie, FR.reach]]], 1600, 320));
    if (k < 3) C.swap(girl, S[`girl_p${k}`] );
  }
  C.pose(mum, FR.tie, 1);
  ribbon.remove();
  C.swap(girl, S[`girl_${lookOf("girl", p, false)}`]);
  await pause(X, 1500);
  C.pose(mum, FR.stand, 1);
  C.pose(girl, FR.stand, 1);
  await pause(X, 1500);
  await done(X);
}
// The square: fiddle and bass at the left end, the ring of nine.
// (five before, four behind; close enough that hand lies on hand)
const RING = [[-56, 0], [-28, 2], [0, 3], [28, 2], [56, 0], [45, -17], [15, -20], [-15, -20], [-45, -17]];
const ringPose = (spot) => (spot === 0 || spot === 4 ? FR.ringF : spot === 5 || spot === 8 ? FR.ringB : FR.ring);
const WHOS = ["lad", "girl", "lad", "small", "girl2", "lad", "girl", "lad", "girl2"];
async function square(X) {
  const { p, S, C } = X, w = X.wide, cx = X.left + Math.max(184, w / 2 + 30), y = X.y;
  scenery(X, 72, (bw, h) => paving(bw, h, cx - X.left - 110, cx - X.left + 110) + lamp(bw - 9, h));
  await pause(X, 400);
  const fiddler = fig(X, "fiddler", { name: "fiddler" }), bass = fig(X, "bass");
  const right = X.left + w - 12;
  await Promise.all([[bass, X.left + 60], [fiddler, X.left + 26]].map(async ([a, x]) => { await enter(X, a, X.left + 4, x, y, { speed: 60, stand: FR.play, end: 1 }); }));
  C.pose(fiddler, { from: FR.play, n: 2, ms: 500 }, 1);
  C.pose(bass, { from: FR.play, n: 2, ms: 900 }, 1);
  notes(X, [fiddler, bass], 17000);
  const R = RING.map((_, i) => fig(X, WHOS[i]));
  const face = (i) => (RING[i][0] <= 0 ? 1 : -1);
  const order = [7, 8, 6, 5, 0, 1, 2, 3, 4];
  await Promise.all(order.map(async (i, k) => {
    await pause(X, k * 520);
    const a = R[i];
    a.el.style.zIndex = RING[i][1] < -5 ? "1" : "2";
    // along the card's edge, then a few steps back into the ring
    await enter(X, a, right, cx + RING[i][0], y, { speed: 90 });
    await walkTo(X, a, cx + RING[i][0], y + RING[i][1], { speed: 60, stand: ringPose(i), end: face(i) });
  }));
  await pause(X, 600);
  let spot = R.map((_, i) => i);
  const turn = async (dir) => {
    for (let s = 0; s < 4; s++) {
      await $(Promise.all(R.map((a, k) => {
        const i = spot[k], j = (i + dir + 9) % 9;
        const u = (v) => [cx + RING[i][0] + (RING[j][0] - RING[i][0]) * v, y + RING[i][1] + (RING[j][1] - RING[i][1]) * v];
        const lift = a.kid ? 10 : 0, A = u(s / 4), B = u((s + 1) / 4);
        C.pose(a, a.kid && s > 0 && s < 3 ? FR.lifted : s === 0 ? ringPose(i) : s % 2 ? FR.swing : FR.ring, s === 0 ? face(i) : face(j));
        a.el.style.zIndex = B[1] < y - 5 ? "1" : "2";
        const h = (n) => (n > 0 && n < 4 ? lift : 0);
        a.x = B[0];
        a.y = B[1] - h(s + 1);
        return C.move(a.el, [C.at(a, A[0], A[1] - h(s)), C.at(a, B[0], B[1] - h(s + 1))], 420);
      })).then((r) => r.every(Boolean)));
    }
    spot = spot.map((i) => (i + dir + 9) % 9);
  };
  const join = () => R.forEach((a, k) => C.pose(a, ringPose(spot[k]), face(spot[k])));
  await turn(1);
  await turn(-1);
  if (p.wind) await hatBlows(X, R[spot.indexOf(0)], R);
  else { await turn(1); }
  join();
  if (p.hot) { await fans(X, R); join(); }
  await pause(X, 600);
  await done(X);
}
// The wind takes a lad's hat: it rolls downwind, he runs it down and puts it on again.
async function hatBlows(X, a, all) {
  const { C, S } = X;
  if (a.kind !== "lad" || bareHead(a)) a = all.find((k) => k.kind === "lad" && !bareHead(k));
  if (!a) return;
  const x = a.x, y = a.y, to = Math.max(X.left + 96, x - 56);
  a.el.style.zIndex = "3";
  C.swap(a, S.lad_b);
  const hat = thing(X, S.hat, "hat", x, y - 42);
  hat.el.style.zIndex = "3";
  X.run.fx(hat.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(-1080deg)" }], { duration: 1500 });
  hat.x = to;
  await $(C.move(hat.el, [C.at(hat, x, y - 42), C.at(hat, x - 14, y - 52), C.at(hat, x - 30, y - 5), C.at(hat, to, y - 5)], 1500));
  await walkTo(X, a, to + 10, y, { speed: 70, stand: FR.bow, end: -1 });
  await pause(X, 400);
  hat.el.remove();
  C.swap(a, S[`lad_${a.v}`]);
  C.pose(a, FR.stand, 1);
  await walkTo(X, a, x, y, { speed: 70, stand: FR.ring });
}
// A lad who came without his hat (the saddle in the rain) has none to lose or to fan with.
const bareHead = (a) => a.v === "m" || a.v === "b";
// In the heat the lads take their hats off and fan themselves.
async function fans(X, list) {
  const lads = list.filter((a) => a.kind === "lad" && !bareHead(a));
  lads.forEach((a) => X.C.swap(a, X.S.lad_b));
  await $(X.C.hold(lads.map((a) => [a, [FR.fan, FR.fan2]]), 1600, 220));
  lads.forEach((a) => { X.C.swap(a, X.S[`lad_${a.v}`]); X.C.pose(a, FR.stand); });
}
// Two couples: [lad, girl, girl, lad] about cx.
const COUPLE = [-64, -26, 26, 64];
const couples = (X, skirt) => [fig(X, "lad"), fig(X, skirt), fig(X, skirt), fig(X, "lad")];
async function couplesIn(X, K, cx, from) {
  const ends = from || [X.left + 6, X.left + 6, X.left + X.wide - 6, X.left + X.wide - 6];
  await Promise.all(K.map(async (a, i) => { await pause(X, i === 0 || i === 3 ? 450 : 0); await enter(X, a, ends[i], cx + COUPLE[i], X.y, { speed: 80, end: i < 2 ? 1 : -1 }); }));
}
// The lads slap their boot tops left and right; the girls turn, the skirts out. Then they bow.
async function figures(X, K, ms) {
  const { C } = X, t0 = performance.now();
  for (let k = 0; performance.now() - t0 < ms; k++) {
    K.forEach((a, i) => {
      if (a.kind === "lad") C.pose(a, [FR.slapL, FR.stand, FR.slapR, FR.stand][k % 4], i < 2 ? 1 : -1);
      else C.pose(a, k % 4 === 3 ? FR.stand : FR.twirl, k % 2 ? -1 : 1);
    });
    await pause(X, 430);
  }
  K.forEach((a, i) => C.pose(a, FR.bow, i < 2 ? 1 : -1));
  await pause(X, 900);
  K.forEach((a, i) => C.pose(a, FR.stand, i < 2 ? 1 : -1));
}
const couplesOut = (X, K, ends) => Promise.all(K.map(async (a, i) => { await pause(X, i === 1 || i === 2 ? 300 : 0); await walkTo(X, a, ends[i], X.y, { speed: 85, leave: true }); }));
// In the saddle: the groups dance in turn; the cart rests at the edge; watchers on the grass.
async function groups(X) {
  const { p, S, C } = X, w = X.wide, l = X.left, r = l + w, y = X.y;
  const cartX = p.storm ? r - 50 : l + 50;
  scenery(X, 66, (bw, h) => saddle(p, bw, h) + trodden(bw, h) + rope(bw, h, bw * 0.25, bw * 0.78));
  thing(X, S.cartFree, "cart", cartX, y);
  await pause(X, 500);
  if (p.storm) return stormDance(X, cartX);
  const cx = l + Math.max(176, w / 2 + 6), ends = [l + 8, l + 8, r - 8, r - 8];
  const watcher = fig(X, "girl", { name: "watcher", v: p.wet ? "r" : lookOf("girl", p, false) });
  await enter(X, watcher, r - 4, Math.max(cx + 106, r - 26), y, { speed: 60, stand: FR.sit, end: -1 });
  for (const [k, skirt] of ["girl", "girl2"].entries()) {
    const K = couples(X, skirt);
    await couplesIn(X, K, cx, ends);
    await figures(X, K, 3400);
    if (p.hot) await fans(X, K);
    if (p.wind && k === 0) await hatBlows(X, K[0], K);
    if (k === 0) await couplesOut(X, K, ends);
  }
  await done(X);
}
// A storm: one couple dances in the lee of the cart, the others stand under a sheet held over them, the fiddler among them.
async function stormDance(X, cartX) {
  const { p, S, C } = X, l = X.left, y = X.y;
  const u = [fig(X, "lad"), fig(X, "girl2", { v: "r" }), fig(X, "fiddler"), fig(X, "lad")], ux = [l + 24, l + 52, l + 82, l + 120];
  await Promise.all(u.map(async (a, i) => { await enter(X, a, l + 4, ux[i], y, { speed: 80, end: 1 }); }));
  const sheet = thing(X, S.sheet, "sheet", l + 72, y - 46, 0);
  sheet.el.style.zIndex = "3";
  C.pose(u[0], FR.up, 1);
  C.pose(u[3], FR.up, -1);
  await $(C.move(sheet.el, [at(X, sheet, l + 72, y - 38, 0), at(X, sheet, l + 72, y - 47, 1)], 500));
  sheet.y = y - 47;
  C.pose(u[2], { from: FR.play, n: 2, ms: 500 }, 1);
  notes(X, [u[2]], 12000);
  const end = Math.min(cartX - 16, l + X.wide - 6);
  for (const skirt of ["girl", "girl2"]) {
    const K = [fig(X, "lad"), fig(X, skirt)], x = [cartX - 104, cartX - 66];
    await Promise.all(K.map(async (a, i) => { await enter(X, a, end, x[i], y, { speed: 70, end: i ? -1 : 1 }); }));
    const t0 = performance.now();
    for (let k = 0; performance.now() - t0 < 3600; k++) {
      C.pose(K[0], [FR.slapL, FR.stand, FR.slapR, FR.stand][k % 4], 1);
      C.pose(K[1], k % 4 === 3 ? FR.stand : FR.twirl, k % 2 ? -1 : 1);
      await pause(X, 430);
    }
    if (skirt === "girl") await Promise.all(K.map(async (a) => { await walkTo(X, a, end, y, { speed: 80, leave: true }); }));
  }
  await done(X);
}
// A card too narrow for the saddle: two couples dancing.
async function pairs(X) {
  const { p } = X, cx = X.left + X.wide / 2, l = X.left, r = l + X.wide;
  scenery(X, 62, (bw, h) => (p.cell === 2 ? paving(bw, h) : saddle(p, bw, h)));
  await pause(X, 300);
  const K = couples(X, "girl");
  await couplesIn(X, K, cx, [l + 4, l + 4, r - 4, r - 4]);
  await figures(X, K, 7000);
  await couplesOut(X, K, [l + 4, l + 4, r - 4, r - 4]);
  await done(X);
}
// Two girls rest with their boots off; the small girl tries the slapping step and falls on her seat; they clap.
async function watch(X) {
  const { p, S, C } = X, w = X.wide, l = X.left, r = l + w, y = X.y;
  const base = p.hot ? r - 262 : l;
  scenery(X, 62, (bw, h) => saddle(p, bw, h) + (p.hot ? `<ellipse data-ez="shade" cx="${bw - 160}" cy="${h - 3}" rx="105" ry="6" fill="#2d3b2a" fill-opacity=".45"/>` : ""));
  if (p.hot) thing(X, S.cartFree, "cart", r - 50, y);
  await pause(X, 400);
  const v = p.wet ? "r" : null;
  const girls = [fig(X, "girl", { v }), fig(X, "girl2", { v })], kid = fig(X, "small", { v });
  const gx = [base + 40, base + 96];
  await Promise.all([1, 0].map(async (i) => { await enter(X, girls[i], l + 4, gx[i], y, { speed: 75, end: 1 }); }));
  pose(X, girls, FR.bow, 1);
  await pause(X, 500);
  const boots = girls.map((a, i) => thing(X, S.boots, "boots", a.x + 6, y, 0));
  // they sit, and the boots stand on the grass beside them, and stay there
  pose(X, girls, FR.sitoff, 1);
  boots.forEach((b, i) => { b.x = gx[i] - 20; b.y = y; Object.assign(b.el.style, C.at(b, b.x, y)); b.el.style.zIndex = "3"; });
  await $(Promise.all(boots.map((b) => C.move(b.el, [{ opacity: 0 }, { opacity: 1 }].map((k) => ({ ...C.at(b, b.x, y), ...k })), 300))).then((a) => a.every(Boolean)));
  boots.forEach((b) => { b.el.style.opacity = "1"; });
  await enter(X, kid, l + w - 4, base + (p.hot ? 138 : 160), y, { speed: 90, end: -1 });
  for (let n = 0; n < 2; n++) {
    await $(C.hold([[kid, [FR.slapL, FR.stand, FR.slapR, FR.stand], -1]], 1700, 340));
    C.pose(kid, FR.fall, -1);
    X.run.fx(kid.el.sq, [{ transform: "translateY(-9px)" }, { transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }], { duration: 420 });
    await pause(X, 500);
    await $(C.hold(girls.map((a) => [a, [FR.sitclap, FR.sitclap2], 1]), 1600, 220));
    pose(X, girls, FR.sitoff, 1);
    C.pose(kid, FR.stand, -1);
  }
  if (p.hot) { C.pose(kid, FR.sit, -1); await pause(X, 2000); }
  await done(X);
}
// One long line, hands on shoulders, steps across the saddle and back.
const LINE = ["small", "girl", "lad", "girl2", "lad", "girl", "lad", "girl2", "lad"];
async function together(X) {
  const { p, C } = X, w = X.wide, l = X.left, y = X.y;
  scenery(X, 66, (bw, h) => saddle(p, bw, h) + trodden(bw, h));
  await pause(X, 300);
  const gap = LINE_STEP * 2;
  const M = LINE.map((who, i) => ({ a: fig(X, who), off: (LINE.length - 1 - i) * gap }));
  const head = Math.round(w / 2 + 4 * gap - 22);
  await column(X, M, 0, head, (head / 75) * 1000);
  await pause(X, 400);
  pose(X, M.map((m) => m.a), FR.line, 1);
  const arms = thing(X, X.S.arms, "arms", M[4].a.x, y);
  arms.el.style.zIndex = "3";
  LOOKS.dress(X.run, arms.el, X.look, { umbrella: null, glow: 0, sweat: false });
  await pause(X, 300);
  for (const dx of [44, -8, 44, 0]) {
    await $(Promise.all([...M, { a: arms, off: 4 * gap }].map((m, i) => {
      const x0 = m.a.x, x1 = l + head + dx - m.off, n = 6;
      if (i < M.length) C.pose(m.a, FR.line, 1);
      const kf = Array.from({ length: n + 1 }, (_, k) => at(X, m.a, x0 + ((x1 - x0) * k) / n, y - (k % 2 ? 5 : 0), 1));
      m.a.x = x1;
      return C.move(m.a.el, kf, 1700);
    })).then((r) => r.every(Boolean)));
    await pause(X, 300);
  }
  await pause(X, 800);
  await done(X);
}
// The row, tall at the back; a lad sets the camera box on its stand and runs to his place; then the hats go up.
async function picture(X) {
  const { p, S, C } = X, w = X.wide, l = X.left, r = l + w, y = X.y;
  scenery(X, 70, (bw, h) => saddle(p, bw, h) + trodden(bw, h, 12));
  await pause(X, 300);
  const camX = l + Math.max(282, Math.min(w - 20, 330));
  const hatted = { v: p.wet ? "r" : lookOf("lad", p, false) }; // hats on, in the rain too
  const back = [30, 66, 102].map((u) => ({ a: fig(X, "lad", hatted), off: 138 - u, dy: -13, u }));
  const front = ["girl", "girl2", "small", "girl", "girl2"].map((who, i) => ({ a: fig(X, who), off: 188 - (28 + i * 34), u: 28 + i * 34 }));
  back.forEach((m) => { m.off = 188 - (m.u + 14); m.a.el.style.zIndex = "1"; });
  front.forEach((m) => { m.a.el.style.zIndex = "2"; m.edge = 0.1; });
  await column(X, [...front, ...back], 0, 188, 2400);
  const man = fig(X, "lad", hatted);
  man.el.style.zIndex = "2";
  const box = X.run.wear(man.el, S.camera, 22, 20, "camera");
  await enter(X, man, r - 6, camX + 20, y, { speed: 70, stand: FR.reach, end: -1 });
  await pause(X, 300);
  C.pose(man, FR.tie, -1);
  await pause(X, 400);
  const cam = thing(X, S.camera, "camera", camX, y, 0);
  box.remove();
  await $(C.move(cam.el, [at(X, cam, camX, y - 6, 1), at(X, cam, camX, y, 1)], 350));
  cam.el.style.opacity = "1";
  man.el.style.zIndex = "1";
  const place = l + 152;
  await walkTo(X, man, place, y - 13, { speed: 170, end: 1 });
  const lads = [...back.map((m) => m.a), man];
  let sheet = null;
  if (p.storm) {
    sheet = thing(X, S.sheet, "sheet", l + 88, y - 60, 0);
    sheet.el.style.zIndex = "3";
    await $(C.move(sheet.el, [at(X, sheet, l + 88, y - 52, 0), at(X, sheet, l + 88, y - 62, 1)], 500));
    sheet.y = y - 62;
    pose(X, [lads[0], man], FR.up);
  }
  await pause(X, 3000);
  if (!p.storm) {
    // each takes his hat to his chest and tosses it up with a bent elbow, one after another
    await $(Promise.all(lads.map(async (a, i) => {
      await pause(X, i * 230);
      C.swap(a, S.lad_b);
      C.pose(a, FR.toss1, 1);
      await pause(X, 400);
      const x = a.x, y0 = a.y, hat = thing(X, S.hat, "hat", x + 9, y0 - 22);
      hat.el.style.zIndex = "1";
      C.pose(a, FR.toss2, 1);
      const up = C.move(hat.el, [[9, 22], [15, 54], [8, 76], [1, 66], [1, 42]].map(([dx, h]) => C.at(hat, x + dx, y0 - h)), 1300);
      await pause(X, 350);
      C.pose(a, FR.stand, 1);
      const ok = await up;
      C.swap(a, S[`lad_${a.v}`]);
      hat.el.remove();
      return ok;
    })).then((k) => k.every(Boolean)));
    await $(C.hold(front.map((m) => [m.a, [FR.clap, FR.clap2], 1]), 1500, 240));
  }
  await done(X);
}
// The walk: the column two by two up the path, the cart last; at the top the first couple looks back.
async function walk(X) {
  const { p, S, C } = X, narrow = X.wide < 280, w = X.wide;
  scenery(X, 68, (bw, h) => slope(p, bw, h));
  X.yAt = (u) => X.y - climb(u, w);
  await pause(X, 300);
  const v = lookOf("girl", p, true), v2 = lookOf("girl2", p, true), gap = 62;
  const M = (narrow ? [0, 1] : [0, 1, 2, 3]).map((k) => ({ a: fig(X, "girl", { sp: S[`pair_${k % 2 ? "girl2" : "girl"}_${k % 2 ? v2 : v}`], name: "pair" }), off: k * gap }));
  if (!narrow) {
    const cart = fig(X, "lad", { sp: S[`cart_${p.wet ? "r" : p.snow ? "x" : ""}`], name: "cart" });
    M.push({ a: cart, off: 3 * gap + 96, edge: 10, stand: 0 });
  }
  const top = w - 28, end = w + M[M.length - 1].off + 40, speed = Math.max(40, (end + 20) / 17) * (p.storm ? 1.5 : 1);
  await column(X, M, 0, top, (top / speed) * 1000);
  C.pose(M[0].a, 5, -1);
  await pause(X, 2800);
  C.pose(M[0].a, FR.stand, 1);
  await pause(X, 300);
  await column(X, M, top, end, ((end - top) / speed) * 1000);
  await done(X);
}
// No card wide enough: along the bottom of the screen.
async function road(X) {
  const { p, S, C, run } = X, vw = innerWidth, y = innerHeight - 2;
  X.left = 0;
  X.wide = vw;
  X.y = y;
  X.yAt = () => y;
  if (p.cell === 0 || p.cell === 5) {
    const a = thing(X, S.hare, "hare", -20, y);
    C.pose(a, { from: 0, n: 2, ms: 380 }, 1);
    const n = Math.ceil((vw + 40) / 34) * 2;
    await $(C.move(a.el, Array.from({ length: n + 1 }, (_, i) => C.at(a, -20 + ((vw + 40) * i) / n, y - (i % 2 ? 9 : 0))), n * 190));
    return;
  }
  if (p.cell === 1) {
    const mum = fig(X, "mother"), kid = fig(X, "small");
    X.run.wear(mum.el, S.ribbon, 24, 34, "ribbon");
    await column(X, [{ a: kid, off: 0 }, { a: mum, off: 30 }], 0, vw + 40, (vw + 40) * 20);
    return;
  }
  if (p.cell >= 3) {
    const fiddler = fig(X, "fiddler"), K = [fig(X, "lad"), fig(X, "girl"), fig(X, "lad"), fig(X, "girl2")];
    const M = [{ a: K[0], off: 0 }, { a: K[1], off: 32 }, { a: K[2], off: 74 }, { a: K[3], off: 106 }, { a: fiddler, off: 146 }];
    const end = vw + 180, ms = Math.max(12000, end * 22);
    notes(X, [fiddler], ms);
    const step = end / 8;
    for (let k = 0; k < 8; k++) {
      await column(X, M, k * step, (k + 0.5) * step, ms / 16);
      K.forEach((a, i) => C.pose(a, i % 2 ? FR.twirl : FR.slapL, k % 2 ? -1 : 1));
      C.pose(fiddler, FR.play2, 1);
      await pause(X, 250);
      await column(X, M, (k + 0.5) * step, (k + 1) * step, ms / 16);
    }
    return;
  }
  // the morning's column: the first couple, the others two by two, the fiddler walking and playing
  const lad = fig(X, "lad", { walking: true }), girl = fig(X, "girl", { walking: true }), fiddler = fig(X, "fiddler");
  const M = [{ a: lad, off: 0 }, { a: girl, off: 30 }, ...[1, 2].map((k) => ({ a: fig(X, "girl", { sp: S[`pair_${k % 2 ? "girl2" : "girl"}_${lookOf("girl", p, true)}`], name: "pair" }), off: 30 + k * 60 })), { a: fiddler, off: 196 }];
  fiddler.still = null;
  // (the turn comes when the last of them, the fiddler, is wholly on the screen)
  const mid = Math.max(vw / 2 + 24, M[M.length - 1].off + 32), end = vw + 230, per = p.storm ? 14 : 22;
  notes(X, [fiddler], end * per + 3000);
  await column(X, M, 0, mid, mid * per);
  // the girl turns under their joined hands, which stay where they are
  const joined = thing(X, S.joined, "joined", girl.x + JOIN, y);
  joined.el.style.zIndex = "3";
  C.pose(lad, FR.lead, -1);
  for (let k = 0; k < 6; k++) { C.pose(girl, k % 2 ? FR.under2 : FR.under, k % 2 ? -1 : 1); await pause(X, 400); }
  joined.el.remove();
  C.pose(lad, FR.stand, 1);
  C.pose(girl, FR.stand, 1);
  await column(X, M, mid, end, (end - mid) * per);
}
const ACTS = { hill, plaits, square, groups, watch, together, picture, walk, pairs, road };

async function play(run, ctx) {
  const D = diaryOf(run, "ezDiary", { n: {} });
  const c = cell(ctx), n = D.n[c] || 0;
  D.n[c] = n + 1;
  if (!(await run.settle(1500))) return;
  const S = sprites(), p = planOf(ctx, n);
  const card = cardFor(run), form = formOf(p.scene, modeOf(card ? card.width : 0));
  const X = { run, ctx, p, S, card, decor: [], look: LOOKS.of(ctx), speed: 60 };
  if (card && form !== "road") { X.left = card.l; X.wide = card.r - card.l; X.y = card.top - (card.cap ? 2 : 0); X.yAt = () => X.y; }
  try {
    await castPass(run, { legs: form === "road" ? null : [], stand: FR.stand }, async (C) => {
      X.C = C;
      await ACTS[form](X);
    });
  } finally {
    X.decor.forEach((d) => DECOR.retire(d));
  }
}

defineSeason({
  id: "ezer-szekely-leany-napja-ro",
  name: "Ezer Székely Leány Napja",
  since: "0.3.7",
  cultures: ["romania"],
  region: "Transilvania",
  date: DATE.nthWeekday(7, 6, 1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", weather: { condition: "sunny", phase: "morning" }, actor: { name: "the fiddler", select: '[data-sf-actor="fiddler"]' } },
  internals: { ART, EZ_PAL, SCENES, sceneOf, planOf, lookOf, modeOf, formOf, FR, VARIANTS, RING, climb },
});
